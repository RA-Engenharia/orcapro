/* =====================================================================
 * infmapaplanta.js — MAPA DE FUNDO NA PLANTA BAIXA (NativBIM Infra, 05/12/2026), motor PURO (ES5, Node-testável). A fiação (botão, rede, canvas,
 * <image> no SVG da planta) é do js/infmapaplantaui.js.
 *
 * PEDIDO DO DONO: "quando estiver na planta baixa, ver também o mapa", para traçar por cima a divisa, o limite do terreno e as cercas a partir da
 * referência real (vizinhos, cercas existentes). A planta (js/bim2dui.js) é um SVG em METROS DA OBRA: x do desenho = x do modelo, y do desenho = z do modelo
 * (z aponta para o sul na cena; o norte fica em cima da tela). A foto de satélite entra embaixo de tudo, na mesma escala e no mesmo norte.
 *
 * AS CONTAS (todas aqui, testadas em tools/test-infmapaplanta.js):
 *  1. tile Web Mercator (pixel global de 256 px por bloco) ↔ coordenada da obra: pixel → lat/lon → IcarGeo.paraMotor (origem e norte da obra) → (x, z = −y do motor);
 *  2. planejar(): para o RETÂNGULO que a tela mostra, o zoom (z16 a z19 conforme a escala da vista; só cai abaixo do z16 se a área não couber em 64 blocos),
 *     os blocos (≤ 64 por mosaico, em lotes de até 48 por pedido) e a MATRIZ AFIM (a b c d e f) que leva o pixel do mosaico às coordenadas do SVG;
 *  3. o erro da matriz: o Mercator é conforme, mas não é afim — o planejador mede a diferença no canto oposto e no centro e devolve `erroMax_m`.
 * ⚠ O NORTE GIRADO: a obra tem `anguloNorte` (implantação); a foto é sempre norte-em-cima, então ela entra GIRADA na planta. Ignorar o ângulo põe a foto errada
 *   — o teste reprova a conta com o norte zerado e com a origem trocada (controle negativo).
 * ⚠ SEM GEORREFERÊNCIA NÃO HÁ FOTO: `geoDaObra` devolve null e a tela diz onde localizar a obra (nunca se chuta uma origem).
 * Fonte da foto: Esri World Imagery (rota /ia/geo/imagem, licença ativa do OrçaPRO) — a atribuição é obrigatória e fica visível na planta.
 * Teste: node tools/test-infmapaplanta.js
 * ===================================================================== */
(function (global) {
  "use strict";
  var RAD = Math.PI / 180;
  var LIM = {
    zMin: 16, zMax: 19,       // níveis de nitidez pedidos pelo dono (z16 a z19)
    zPiso: 12,                // só desce abaixo do z16 quando a área não cabe em 64 blocos (aviso na tela)
    tilesMax: 64,             // blocos da ETAPA GROSSA (rápida: aparece primeiro) — o /ia/geo/imagem aceita 64 por chamada
    tilesTotal: 400,          // teto da ETAPA FINA (vários lotes de 64, por cima da grossa) — ⚠ antes o teto era 64 no total e a foto caía de z17 para z15 ("borrada com a vista afastada")
    ladoTilesMax: 20,         // 20 × 256 = 5120 px: o maior mosaico (um <image> só, sem emenda)
    lote: 64,                 // blocos por pedido
    margem: 0.15,             // folga em volta do que a tela mostra (fração do lado) — o pan curto não pede foto nova
    ladoMaxM: 6000            // m — acima disso a foto não é pedida (a planta de uma obra não tem esse tamanho)
  };
  var ATRIBUICAO = "Imagem: Esri, Maxar, Earthstar Geographics e a comunidade de usuários GIS";
  var MSG_SEM_GEO = "Sem local da obra: localize a obra no Terreno pelo mapa ou na aba Local para ligar o mapa de fundo.";
  function IG() { return global.IcarGeo || (typeof require === "function" ? require("./icargeo.js") : null); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function r6(v) { return Math.round(v * 1e6) / 1e6; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  /* ---------- 1. tile ↔ obra ---------- */
  /* pixel global Web Mercator (256 px por bloco) de lat/lon no zoom z */
  function pixelMerc(lat, lon, z) { var n = 256 * Math.pow(2, z), la = lat * RAD; return { x: (lon + 180) / 360 * n, y: (1 - Math.log(Math.tan(la) + 1 / Math.cos(la)) / Math.PI) / 2 * n }; }
  function latLonDePixel(px, py, z) {
    var n = 256 * Math.pow(2, z), t = Math.PI * (1 - 2 * py / n);
    return { lat: Math.atan((Math.exp(t) - Math.exp(-t)) / 2) / RAD, lon: px / n * 360 - 180 };
  }
  /* pixel global → coordenada do desenho da planta (x, z): o motor tem y = norte; o desenho tem z = −y (o sul para baixo) */
  function obraDePixel(geo, z, px, py) { var ll = latLonDePixel(px, py, z), m = IG().paraMotor(geo, ll.lat, ll.lon); return { x: m.x, z: -m.y }; }
  function pixelDeObra(geo, z, x, zz) { var ll = IG().deMotor(geo, x, -zz); return pixelMerc(ll.lat, ll.lon, z); }
  /* metros por pixel (no equador do mosaico, na latitude da obra) */
  function resolucao(lat, z) { return 156543.03392 * Math.cos(lat * RAD) / Math.pow(2, z); }

  /* a georreferência da obra: a implantação do terreno (origem lat/lon e norte), senão o local do Içamento. `estado` = estado do editor; `local` = BimTerrenoUI.localObra().
     Devolve { lat, lon, norte, x0: 0, y0: 0, fonte } ou null. O mesmo quadro de js/infmapaui.js (geoDoEnq): norte = anguloNorte da implantação. */
  function geoDaObra(estado, local) {
    var im = estado && estado.terreno ? estado.terreno.implantacao : null;
    if (im && im.lat != null && im.lat !== "" && im.lon != null && im.lon !== "" && fin(+im.lat) && fin(+im.lon) && Math.abs(+im.lat) <= 90 && Math.abs(+im.lon) <= 180)
      return { lat: +im.lat, lon: +im.lon, norte: fin(+im.anguloNorte) ? +im.anguloNorte : 0, x0: 0, y0: 0, fonte: "implantação do terreno" };
    if (local && fin(+local.lat) && fin(+local.lon) && Math.abs(+local.lat) <= 90 && Math.abs(+local.lon) <= 180)
      return { lat: +local.lat, lon: +local.lon, norte: fin(+local.anguloNorte) ? +local.anguloNorte : 0, x0: 0, y0: 0, fonte: "local da obra (Içamento)" };
    return null;
  }

  /* ---------- 2. o plano de um mosaico ---------- */
  /* o zoom que a escala da tela pede: o menor z cuja resolução é igual ou melhor que `mPorPx` (metros de obra por pixel de tela), dentro de z16–z19 */
  function zoomPara(lat, mPorPx, opc) {
    opc = opc || {};
    var zmin = opc.zMin != null ? opc.zMin : LIM.zMin, zmax = opc.zMax != null ? opc.zMax : LIM.zMax;
    if (!(mPorPx > 0)) return zmax;
    return clamp(Math.ceil(Math.log(156543.03392 * Math.cos(lat * RAD) / mPorPx) / Math.LN2 - 1e-9), zmin, zmax);
  }
  function aplicar(M, u, v) { return { x: M[0] * u + M[2] * v + M[4], z: M[1] * u + M[3] * v + M[5] }; }
  function cantosDe(c) { return [[c.x0, c.z0], [c.x1, c.z0], [c.x1, c.z1], [c.x0, c.z1]]; }
  /* os blocos que cobrem a caixa (obra) no zoom z: { z, x0, y0, nx, ny } */
  function blocosDe(geo, z, caixa) {
    var ps = cantosDe(caixa).map(function (c) { return pixelDeObra(geo, z, c[0], c[1]); }), fx = ps.map(function (p) { return p.x; }), fy = ps.map(function (p) { return p.y; });
    var x0 = Math.floor(Math.min.apply(null, fx) / 256), x1 = Math.floor(Math.max.apply(null, fx) / 256), y0 = Math.floor(Math.min.apply(null, fy) / 256), y1 = Math.floor(Math.max.apply(null, fy) / 256);
    return { z: z, x0: x0, y0: y0, nx: x1 - x0 + 1, ny: y1 - y0 + 1 };
  }
  /* caixa = { x0, z0, x1, z1 } (o que a tela mostra, m da obra); geo = geoDaObra; opc = { mPorPx, zMax, zMin, margem }
     Devolve { ok, z, resolucao_m, x0, y0, nx, ny, w, h, tiles:[{z,x,y}], lotes:[[…]], matriz:[a,b,c,d,e,f], erroMax_m, caixa (a ampliada), aviso? } */
  function planejar(caixa, geo, opc) {
    opc = opc || {};
    if (!geo || !fin(geo.lat) || !fin(geo.lon)) return { ok: false, motivo: MSG_SEM_GEO, semGeo: true };
    if (!caixa || !fin(caixa.x0) || !fin(caixa.x1) || !fin(caixa.z0) || !fin(caixa.z1) || !(caixa.x1 > caixa.x0) || !(caixa.z1 > caixa.z0)) return { ok: false, motivo: "A planta ainda não tem uma área desenhada para pôr o mapa." };
    var lado = Math.max(caixa.x1 - caixa.x0, caixa.z1 - caixa.z0);
    if (lado > LIM.ladoMaxM) return { ok: false, motivo: "A área da planta passa de " + (LIM.ladoMaxM / 1000) + " km: aproxime a vista para pedir a foto." };
    var mg = fin(opc.margem) ? opc.margem : LIM.margem, dx = (caixa.x1 - caixa.x0) * mg, dz = (caixa.z1 - caixa.z0) * mg;
    var cx = { x0: caixa.x0 - dx, x1: caixa.x1 + dx, z0: caixa.z0 - dz, z1: caixa.z1 + dz };
    var tetoT = opc.tilesMax || LIM.tilesMax, z = zoomPara(geo.lat, opc.mPorPx, opc), b = null, aviso = null;
    for (; z >= LIM.zPiso; z--) {
      b = blocosDe(geo, z, cx);
      if (b.nx * b.ny <= tetoT && b.nx <= LIM.ladoTilesMax && b.ny <= LIM.ladoTilesMax) break;
      b = null;
    }
    if (!b) return { ok: false, motivo: "Não consegui montar a foto desta área (blocos demais mesmo no zoom mínimo): aproxime a vista." };
    var pedido = zoomPara(geo.lat, opc.mPorPx, opc);
    if (z < LIM.zMin) aviso = "A área é grande demais para a nitidez z" + LIM.zMin + ": a foto saiu em z" + z + " (menos nítida). Aproxime a vista para ganhar detalhe.";
    else if (z < pedido) aviso = "Nitidez limitada a z" + z + " pelo teto de " + tetoT + " blocos; aproxime a vista para z" + pedido + ".";
    var w = b.nx * 256, h = b.ny * 256, px0 = b.x0 * 256, py0 = b.y0 * 256;
    var O = obraDePixel(geo, z, px0, py0), U = obraDePixel(geo, z, px0 + w, py0), V = obraDePixel(geo, z, px0, py0 + h);
    var M = [(U.x - O.x) / w, (U.z - O.z) / w, (V.x - O.x) / h, (V.z - O.z) / h, O.x, O.z];
    /* o erro da afim: o canto oposto e o centro contra a conta exata */
    var Q = obraDePixel(geo, z, px0 + w, py0 + h), Cq = obraDePixel(geo, z, px0 + w / 2, py0 + h / 2), A1 = aplicar(M, w, h), A2 = aplicar(M, w / 2, h / 2);
    var erro = Math.max(Math.sqrt(Math.pow(Q.x - A1.x, 2) + Math.pow(Q.z - A1.z, 2)), Math.sqrt(Math.pow(Cq.x - A2.x, 2) + Math.pow(Cq.z - A2.z, 2)));
    var tiles = []; for (var j = 0; j < b.ny; j++) for (var i = 0; i < b.nx; i++) tiles.push({ z: z, x: b.x0 + i, y: b.y0 + j });
    var lotes = []; for (var k = 0; k < tiles.length; k += LIM.lote) lotes.push(tiles.slice(k, k + LIM.lote));
    return { ok: true, z: z, resolucao_m: r2(resolucao(geo.lat, z)), x0: b.x0, y0: b.y0, nx: b.nx, ny: b.ny, w: w, h: h, tiles: tiles, lotes: lotes, matriz: M.map(r6), erroMax_m: r2(erro), caixa: cx, aviso: aviso, pedidoZ: pedido };
  }
  /* AS ETAPAS (progressivo): 1ª = o plano grosso de até 64 blocos (aparece logo); 2ª = o fino, de até 400 blocos em lotes de 64, que entra POR CIMA quando chega.
     A fina tenta o nível pedido com a margem; se não cabe, tenta só a área da tela (sem margem: a margem fica com a foto grossa); só depois desce de nível. O que a etapa
     grossa já baixou fica no cache e não é pedido de novo. Devolve { ok, etapas:[plano…] } ou o plano com ok:false (o motivo). */
  function planejarEtapas(caixa, geo, opc) {
    opc = opc || {};
    var grosso = planejar(caixa, geo, { mPorPx: opc.mPorPx, zMax: opc.zMax, zMin: opc.zMin, margem: opc.margem });
    if (!grosso.ok) return grosso;
    var o2 = { mPorPx: opc.mPorPx, zMax: opc.zMax, zMin: opc.zMin, tilesMax: LIM.tilesTotal }, fino = planejar(caixa, geo, o2);
    if (fino.ok && fino.z < fino.pedidoZ) { var f0 = planejar(caixa, geo, { mPorPx: opc.mPorPx, zMax: opc.zMax, zMin: opc.zMin, tilesMax: LIM.tilesTotal, margem: 0.03 }); if (f0.ok && f0.z > fino.z) fino = f0; }
    var etapas = [grosso];
    if (fino.ok && fino.z > grosso.z) etapas.push(fino);
    return { ok: true, etapas: etapas, z: etapas[etapas.length - 1].z, pedidoZ: grosso.pedidoZ };
  }
  /* o plano de agora ainda serve para a tela? (cobre a caixa e tem o zoom que a escala pede) — evita pedir foto a cada pan curto */
  function serve(plano, caixa, geo, opc) {
    if (!plano || !plano.ok || !caixa || !geo) return false;
    var z = zoomPara(geo.lat, (opc || {}).mPorPx, opc);
    if (z !== plano.pedidoZ) return false;
    var M = plano.matriz, det = M[0] * M[3] - M[1] * M[2]; if (!det) return false;
    return cantosDe(caixa).every(function (c) {
      var dx = c[0] - M[4], dz = c[1] - M[5], u = (M[3] * dx - M[2] * dz) / det, v = (-M[1] * dx + M[0] * dz) / det;
      return u >= 0 && u <= plano.w && v >= 0 && v <= plano.h;
    });
  }
  /* o atributo transform do <image> do SVG */
  function transformSvg(M) { return "matrix(" + M.map(function (v) { return String(Math.round(v * 1e9) / 1e9); }).join(" ") + ")"; }
  /* a caixa que o SVG mostra, de um viewBox { x, y, w, h } */
  function caixaDeViewBox(vb) { return vb ? { x0: vb.x, z0: vb.y, x1: vb.x + vb.w, z1: vb.y + vb.h } : null; }

  /* ---------- 3. o que fica gravado (por obra; só parâmetros — a foto NÃO é gravada: os termos de guarda da Esri não foram conferidos) ---------- */
  function estadoPadrao() { return { ligado: {}, opacidade: 0.75 }; }
  function normalizar(o) {
    var e = estadoPadrao();
    if (o && typeof o === "object") {
      if (o.ligado && typeof o.ligado === "object") Object.keys(o.ligado).forEach(function (k) { if (o.ligado[k] === true) e.ligado[String(k).slice(0, 80)] = true; });
      if (fin(+o.opacidade)) e.opacidade = clamp(+o.opacidade, 0.1, 1);
      if (o.folha === true || o.folha === false) e.folha = o.folha;   /* "incluir mapa de fundo" na folha/PDF: ausente = acompanha a vista */
    }
    return e;
  }

  /* ---------- 4. O MAPA NA FOLHA E NO PDF (NativBIM Infra, 06/12/2026) ----------
     A tela pede a foto pelo zoom do olho; a FOLHA pede pela ESCALA DO PAPEL: 1 mm de papel = `escala`/1000 m no terreno, então a resolução que o papel
     aproveita a `dpi` é escala × 0,0254 / dpi metros por pixel (1:500 a 200 dpi = 6,35 cm/px). Dois tetos honestos:
       · o NATIVO da fonte (z19 ≈ 0,30 m/px na linha do equador, menos ao sul): pedir mais fino que isso só estica a foto — não se pede;
       · o LADO MÁXIMO do raster (4096 px): uma planta de 300 m em 1:100 não vira uma imagem de 100 MB — a folha sai com o que cabe e diz o dpi real.
     ⚠ O raster sai ALINHADO AOS EIXOS DO DESENHO (norte da obra já aplicado) e sem `transform`: o PDF (js/folhapdf.js) reescreve só x/y/largura/altura da <image>
       e perde matrix/opacity — a foto girada pelo norte em <image transform=…> sairia errada no PDF. A transparência também é "assada" no raster (sobre o branco do papel). */
  var FOLHA = { dpi: 200, ladoMaxPx: 4096, mmRodape: 2.2 };
  function resolucaoFolha(vb, escala, lat, opc) {
    opc = opc || {};
    if (!vb || !(vb.w > 0) || !(vb.h > 0) || !(escala > 0)) return { ok: false, motivo: "A vista da folha não tem área ou escala." };
    var dpi = fin(opc.dpi) && opc.dpi > 0 ? opc.dpi : FOLHA.dpi, lado = fin(opc.ladoMaxPx) && opc.ladoMaxPx > 0 ? opc.ladoMaxPx : FOLHA.ladoMaxPx;
    var imp = escala * 0.0254 / dpi, nat = fin(lat) ? resolucao(lat, LIM.zMax) : 0, teto = Math.max(vb.w, vb.h) / lado, m = imp, por = "impressao";
    if (nat > m) { m = nat; por = "nativa"; }
    if (teto > m) { m = teto; por = "teto"; }
    return { ok: true, mPorPx: m, pxW: Math.max(1, Math.ceil(vb.w / m)), pxH: Math.max(1, Math.ceil(vb.h / m)), dpiEfetivo: Math.round(escala * 0.0254 / m), dpiPedido: dpi, limitadoPor: por };
  }
  /* a matriz do ctx.setTransform que leva o pixel do MOSAICO ao pixel do raster alinhado à `caixa` (plano.matriz: x = a·u + c·v + e, z = b·u + d·v + f) */
  function matrizParaRaster(M, caixa, mPorPx) {
    return [M[0] / mPorPx, M[1] / mPorPx, M[2] / mPorPx, M[3] / mPorPx, (M[4] - caixa.x0) / mPorPx, (M[5] - caixa.z0) / mPorPx].map(r6);
  }
  function escXml(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]; }); }
  /* a atribuição do rodapé da vista (obrigatória com a foto da Esri) */
  function rodapeFolha(z, dpiEfetivo) { return "Mapa de fundo: " + ATRIBUICAO + " · z" + z + (dpiEfetivo ? " · ~" + dpiEfetivo + " dpi" : ""); }
  /* injeta no SVG da vista (metros do desenho): a imagem logo DEPOIS do papel (embaixo de tudo) e a atribuição no pé do quadro. Sem o papel no SVG não mexe em nada. */
  function injetarNoSvg(svg, vb, uri, texto, escala) {
    svg = String(svg == null ? "" : svg);
    var re = /<rect\b[^>]*class="d2-papel"[^>]*\/>/, m = re.exec(svg); if (!m || !uri || !vb) return svg;
    var f = FOLHA.mmRodape * escala / 1000, g = '<g class="inf-mapa-fundo" data-inf-mapa-fundo="1" pointer-events="none"><image href="' + uri + '" x="' + r6(vb.x) + '" y="' + r6(vb.y) + '" width="' + r6(vb.w) + '" height="' + r6(vb.h) + '" preserveAspectRatio="none"/></g>';
    var rod = texto ? '<text class="inf-mapa-rodape" x="' + r6(vb.x + f * 0.6) + '" y="' + r6(vb.y + vb.h - f * 0.6) + '" font-size="' + r6(f) + '" fill="#222">' + escXml(texto) + "</text>" : "";
    var out = svg.slice(0, m.index + m[0].length) + g + svg.slice(m.index + m[0].length), fim = out.lastIndexOf("</svg>");
    return fim >= 0 ? out.slice(0, fim) + rod + out.slice(fim) : out + rod;
  }

  var InfMapaPlanta = { LIM: LIM, ATRIBUICAO: ATRIBUICAO, MSG_SEM_GEO: MSG_SEM_GEO, pixelMerc: pixelMerc, latLonDePixel: latLonDePixel, obraDePixel: obraDePixel, pixelDeObra: pixelDeObra,
    resolucao: resolucao, geoDaObra: geoDaObra, zoomPara: zoomPara, blocosDe: blocosDe, planejar: planejar, planejarEtapas: planejarEtapas, serve: serve, aplicar: aplicar, transformSvg: transformSvg,
    caixaDeViewBox: caixaDeViewBox, FOLHA: FOLHA, resolucaoFolha: resolucaoFolha, matrizParaRaster: matrizParaRaster, rodapeFolha: rodapeFolha, injetarNoSvg: injetarNoSvg, estadoPadrao: estadoPadrao, normalizar: normalizar };
  global.InfMapaPlanta = InfMapaPlanta;
  if (typeof module !== "undefined" && module.exports) module.exports = InfMapaPlanta;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
