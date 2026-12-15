/* =====================================================================
 * infmapa.js — "TERRENO PELO MAPA" (NativBIM Infra, 05/12/2026), motor PURO (ES5, Node-testável). A tela é js/infmapaui.js; o servidor local
 * que baixa o relevo é server/mapa-local.js (rota /__mapa/relevo).
 * NÃO é um segundo motor de terreno nem uma segunda geografia: a superfície nasce pela op `topossolido` do js/bimterreno.js (que a INF-1,
 * js/infsuperficie.js, triangula) e toda conta de lat/lon ↔ UTM é do js/icargeo.js.
 *
 * 1. MAPA: Web Mercator (pixel do mundo ↔ lat/lon) e a lista de tiles que cobrem a janela.
 * 2. ÁREA: retângulo e polígono desenhados em lat/lon; área em hectares pela projeção UTM do centro.
 * 3. SUPERFÍCIE: o relevo que o servidor devolve (centros dos pixels ORIGINAIS da fonte, em UTM SIRGAS 2000) vira {pontos, limite, geo}:
 *    x = Este − e0, z = −(Norte − n0), y = cota; (e0, n0) = a origem (0, 0) do modelo. O contorno desenhado vira o `limite` da superfície.
 *    Nada é reamostrado: o espaçamento da fonte (~30 m) fica gravado em `geo` junto com a fonte, a data e o AVISO.
 * 4. IMAGEM: UV da imagem de satélite sobre os vértices da superfície (mesma conta do mapa, por vértice).
 * 5. CORREÇÃO DE VEGETAÇÃO (05/12/2026, js/infrelevomata.js): o GLO-30 mede o topo das copas; `paraSuperficie` tira os pontos sob mata (máscara ESA WorldCover do servidor +
 *    marcas manuais), reinterpola o chão e força o leito dos cursos d'água. LIGADA por padrão (opc.corrigir !== false); cada ponto guarda a origem (`o`: r = reinterpolado, l = leito).
 * ⚠ O aviso do relevo de satélite é texto fixo (AVISO) e aparece na janela, na superfície (geo.aviso) e no memorial.
 * Teste: node tools/test-infmapa.js
 * ===================================================================== */
(function (global) {
  "use strict";

  var RAD = Math.PI / 180, TILE = 256;
  var AVISO_RELEVO = "modelo de satélite: inclui copa de árvores e construções (exceto ANADEM); erro vertical de metros; serve para estudo; projeto executivo exige levantamento (drone ou GNSS RTK) — use Pontos do levantamento — este relevo NÃO é levantamento topográfico nos termos da NBR 13133:2021 (métodos de levantamento dos itens 5.2.12 e 5.2.13, nivelamento do item 5.5 e inspeção da Seção 6) e não atende ao levantamento planialtimétrico exigido pela NBR 9649 item 4.1.2 (escala mínima 1:2000, curvas de nível de metro em metro); valor conferido no texto da norma (exemplar de consulta, não licenciado à RA; a cópia da 9649 é a de 1986); conferir a edição vigente antes de assinar; sob mata (correção de vegetação) o terreno é ESTIMADO, com incerteza vertical maior";
  var LIM = { pontos: 5000, ladoM: 5000 };
  function RMT() { return global.InfRelevoMata || (typeof require === "function" ? require("./infrelevomata.js") : null); }
  function IG() { return global.IcarGeo || (typeof require === "function" ? require("./icargeo.js") : null); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function r2(v) { return Math.round(v * 100) / 100; }

  /* ---------- 1. Web Mercator ---------- */
  function mundo(lat, lon, z) {   // pixel global (256 px por tile) no zoom z
    var n = TILE * Math.pow(2, z), la = Math.max(-85.05112878, Math.min(85.05112878, lat)) * RAD;
    return { x: (lon + 180) / 360 * n, y: (1 - Math.log(Math.tan(la) + 1 / Math.cos(la)) / Math.PI) / 2 * n };
  }
  function deMundo(x, y, z) {
    var n = TILE * Math.pow(2, z);
    return { lat: Math.atan(Math.sinh(Math.PI * (1 - 2 * y / n))) / RAD, lon: x / n * 360 - 180 };
  }
  /* os tiles que cobrem a janela w × h (px) centrada em (lat, lon, z): { z, x0, y0, x1, y1, ox, oy } — (ox, oy) = onde cai o canto do tile (x0, y0) na janela */
  function tilesDaVista(v) {
    var c = mundo(v.lat, v.lon, v.z), px0 = c.x - v.w / 2, py0 = c.y - v.h / 2, n = Math.pow(2, v.z);
    var x0 = Math.floor(px0 / TILE), y0 = Math.max(0, Math.floor(py0 / TILE)), x1 = Math.floor((px0 + v.w - 0.001) / TILE), y1 = Math.min(n - 1, Math.floor((py0 + v.h - 0.001) / TILE));
    var lista = [];
    for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) lista.push({ z: v.z, x: ((x % n) + n) % n, y: y, gx: x, gy: y, dx: Math.round(x * TILE - px0), dy: Math.round(y * TILE - py0) });
    return { z: v.z, tiles: lista, px0: px0, py0: py0 };
  }
  function resolucao(lat, z) { return 156543.03392 * Math.cos(lat * RAD) / Math.pow(2, z); }

  /* ---------- 2. a área ---------- */
  /* dois cantos opostos → retângulo (4 vértices, no sentido horário a partir do noroeste) */
  function retangulo(a, b) {
    var s = Math.min(a.lat, b.lat), n = Math.max(a.lat, b.lat), w = Math.min(a.lon, b.lon), e = Math.max(a.lon, b.lon);
    return [{ lat: n, lon: w }, { lat: n, lon: e }, { lat: s, lon: e }, { lat: s, lon: w }];
  }
  function caixa(P) {
    var s = 90, n = -90, w = 180, e = -180;
    P.forEach(function (q) { s = Math.min(s, q.lat); n = Math.max(n, q.lat); w = Math.min(w, q.lon); e = Math.max(e, q.lon); });
    return { sul: s, norte: n, oeste: w, leste: e, lat: (s + n) / 2, lon: (w + e) / 2 };
  }
  function paraUtm(P, fuso) { var G = IG(); return P.map(function (q) { var u = G.utm(q.lat, q.lon, fuso); return { e: u.e, n: u.n }; }); }
  /* área em m² e em hectares (fórmula do agrimensor sobre as coordenadas UTM do fuso do centro) */
  function area(P) {
    if (!P || P.length < 3) return { m2: 0, ha: 0, fuso: null, ladoM: 0 };
    var G = IG(), b = caixa(P), fuso = G.fusoDe(b.lon), U = paraUtm(P, fuso), a = 0, i;
    for (i = 0; i < U.length; i++) { var p = U[i], q = U[(i + 1) % U.length]; a += p.e * q.n - q.e * p.n; }
    var xs = U.map(function (u) { return u.e; }), ys = U.map(function (u) { return u.n; });
    var lado = Math.max(Math.max.apply(null, xs) - Math.min.apply(null, xs), Math.max.apply(null, ys) - Math.min.apply(null, ys));
    return { m2: Math.abs(a) / 2, ha: Math.round(Math.abs(a) / 2 / 100) / 100, fuso: fuso, ladoM: lado };
  }
  /* o polígono se cruza? (laço de borboleta) — a malha com contorno assim sai errada */
  function seCruza(P) {
    function o(a, b, c) { return (b.lon - a.lon) * (c.lat - a.lat) - (b.lat - a.lat) * (c.lon - a.lon); }
    var n = P.length;
    for (var i = 0; i < n; i++) for (var j = i + 1; j < n; j++) {
      if (Math.abs(i - j) === 1 || (i === 0 && j === n - 1)) continue;
      var a = P[i], b = P[(i + 1) % n], c = P[j], d = P[(j + 1) % n];
      if (o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0) return true;
    }
    return false;
  }
  function validarArea(P) {
    if (!P || P.length < 3) return { ok: false, motivo: "Desenhe a área no mapa (retângulo ou polígono com 3 pontos ou mais)." };
    if (P.length > 500) return { ok: false, motivo: "Polígono com vértices demais (o limite é 500)." };
    if (seCruza(P)) return { ok: false, motivo: "O contorno se cruza: redesenhe sem cruzar as linhas." };
    var a = area(P);
    if (a.m2 < 100) return { ok: false, motivo: "Área pequena demais (menos de 100 m²)." };
    if (a.ladoM > LIM.ladoM) return { ok: false, motivo: "Área grande demais (" + Math.round(a.ladoM) + " m de lado; o limite é " + LIM.ladoM + " m): desenhe só a parte que interessa." };
    return { ok: true, area: a };
  }

  /* ---------- 3. o relevo do servidor → superfície ---------- */
  /* convergência: o ângulo do norte verdadeiro em relação ao +Y da quadrícula UTM (anti-horário, a convenção de anguloNorte) */
  function anguloNorteUtm(lat, lon, fuso) {
    var G = IG(), a = G.utm(lat, lon, fuso), b = G.utm(lat + 0.001, lon, fuso);
    return G.norteDeTrueNorth(b.e - a.e, b.n - a.n);
  }
  /* resp = o que o /__mapa/relevo devolveu; P = o polígono desenhado; opc.implantacao = { lat, lon, anguloNorte } da obra, se já houver.
     Devolve { ok, pontos:[{x,z,y}], limite:[{x,z}], geo, nome, origem:{e,n,fuso,sul}, implantacao?, avisos:[] } */
  function paraSuperficie(resp, P, opc) {
    opc = opc || {};
    var G = IG(), avisos = [];
    if (!resp || !resp.ok || !resp.pts || resp.pts.length < 3) return { ok: false, motivo: "O servidor não devolveu pontos de relevo." };
    var fuso = resp.fuso, sul = !!resp.sul, e0, n0, impl = opc.implantacao, rotG = 0, cotaBase = 0;
    if (impl && fin(+impl.lat) && fin(+impl.lon) && impl.lat !== null && impl.lat !== "" && impl.lon !== null && impl.lon !== "") {
      var u0 = G.utm(+impl.lat, +impl.lon, fuso); e0 = u0.e; n0 = u0.n;
      var cvg = anguloNorteUtm(+impl.lat, +impl.lon, fuso);
      /* NORTE DO PROJETO ≠ NORTE VERDADEIRO: o desenho fica com os eixos dele (paredes em x/z retos) e o RELEVO é que gira para cair no lugar.
         A quadrícula UTM está a `cvg` do norte verdadeiro; a obra está a `anguloNorte`; o relevo gira (anguloNorte − cvg), mesma conta do IcarGeo.paraMotor. */
      rotG = (((+impl.anguloNorte || 0) - cvg) * Math.PI) / 180;
      if (impl.elevacao !== null && impl.elevacao !== "" && impl.elevacao != null && fin(+impl.elevacao)) cotaBase = +impl.elevacao;
      var dist = Math.sqrt(Math.pow((resp.origem.e - e0), 2) + Math.pow((resp.origem.n - n0), 2));
      if (dist > 20000) return { ok: false, motivo: "A área escolhida fica a " + Math.round(dist / 1000) + " km da origem da implantação desta obra: use uma obra nova para este terreno." };
    } else { e0 = resp.origem.e; n0 = resp.origem.n; }
    /* (leste, norte) da quadrícula → (x, z) do projeto: gira por rotG; a cota sai relativa à elevação da origem (0 do modelo = elevação da implantação) */
    var cR = Math.cos(rotG), sR = Math.sin(rotG);
    function gp(de, dn) { return { x: r3(de * cR - dn * sR), z: r3(-(de * sR + dn * cR)) }; }
    var pontos = resp.pts.map(function (p) { var q = gp(p[0] - e0, p[1] - n0); return { x: q.x, z: q.z, y: r2(p[2] - cotaBase) }; });
    var brutos = pontos, corr = null, cursosUsados = 0, nConstr = 0;
    function xz(q) { var u = G.utm(q.lat, q.lon, fuso); return gp(u.e - e0, u.n - n0); }
    /* CORREÇÃO DE VEGETAÇÃO (padrão: ligada). Sem máscara (servidor sem rede para a WorldCover) só valem as marcas e os cursos manuais — e o recado diz que a automática falhou */
    if (opc.corrigir !== false && RMT()) {
      var mt = resp.mata, flags = null, mk = opc.marcas || {}, cs = [];
      if (mt && mt.ok && mt.flags && mt.flags.length === pontos.length) {
        flags = mt.flags.map(function (v) { return !!v; });
        /* flags: 1 = árvore, 2 = área construída (WorldCover classe 50: o DSM mede o TELHADO) — as duas saem do relevo; construção grande vira aviso */
        nConstr = 0; mt.flags.forEach(function (v) { if (v === 2) nConstr++; });
        if (nConstr && nConstr / pontos.length > 0.1) avisos.push("Área construída grande (" + Math.round(100 * nConstr / pontos.length) + " % dos pontos): o chão sob telhados e galpões foi estimado a partir do chão aberto em volta, com incerteza maior.");
      }
      else if (mt) avisos.push("Não consegui a máscara de vegetação da ESA WorldCover" + (mt && mt.motivo ? " (" + String(mt.motivo).slice(0, 120) + ")" : "") + ": o relevo NÃO foi corrigido automaticamente — as copas continuam nas cotas. Use Marcar mata onde houver árvores.");
      if (opc.usarOsm !== false && resp.cursos && resp.cursos.ok) (resp.cursos.lista || []).forEach(function (c) { cs.push({ pts: c.pts.map(xz), sentido: 1, conferir: true, trocarSeContra: true, silencioso: true, nome: c.nome || c.tipo }); });
      (opc.cursos || []).forEach(function (c) { if (c && c.pts && c.pts.length >= 2) cs.push({ pts: c.pts.map(xz), sentido: c.sentido === -1 ? -1 : c.sentido === 1 ? 1 : 0, nome: "marcado por você" }); });
      if (flags || (mk.mata && mk.mata.length) || cs.length) {
        corr = RMT().corrigir(pontos, { remover: flags, marcas: { mata: (mk.mata || []).map(function (P) { return P.map(xz); }), desmarca: (mk.desmarca || []).map(function (P) { return P.map(xz); }) },
          cursos: cs, profLeito: opc.profLeito, largMargem: opc.largMargem });
        pontos = corr.pontos; cursosUsados = corr.stats.nCursos; corr.stats.avisos.forEach(function (a) { avisos.push(a); });
      }
    }
    if (pontos.length > LIM.pontos) return { ok: false, motivo: "Pontos demais (" + pontos.length + ") para uma superfície (o limite é " + LIM.pontos + ")." };
    var limite = (P || []).map(xz);
    var ll = G.deUtm(e0, n0, fuso, sul);
    var geo = {
      fonteId: String(resp.fonteId || ""), fonte: String(resp.fonte || ""), resolucao_m: +resp.resolucao_m || 0, espacamento_m: +resp.espacamento_m || 0,
      espacamentoLeste_m: +resp.espacamentoLeste_m || 0, espacamentoNorte_m: +resp.espacamentoNorte_m || 0, passo: +resp.passo || 1, data: String(resp.data || ""),
      datum: String(resp.datum || ""), licenca: String(resp.licenca || ""), atribuicao: String(resp.atribuicao || ""), aviso: String(resp.aviso || AVISO_RELEVO),
      fuso: fuso, sul: sul, epsg: +resp.epsg || 0, sistema: String(resp.sistema || ""), e0: r3(e0), n0: r3(n0), lat0: Math.round(ll.lat * 1e8) / 1e8, lon0: Math.round(ll.lon * 1e8) / 1e8,
      areaHa: +resp.areaHa || 0, nPontos: pontos.length, giroNorte: Math.round(rotG * 180 / Math.PI * 1e4) / 1e4, cotaBase: r2(cotaBase)
    };
    if (resp.naoComercial) { geo.naoComercial = true; geo.licencaUrl = String(resp.licencaUrl || ""); geo.avisoLicenca = String(resp.avisoLicenca || ""); }   // ⚠ FABDEM: CC BY-NC-SA — o memorial e as pranchas repetem a licença
    if (corr) {
      var st = corr.stats, wc = resp.mata && resp.mata.ok;
      geo.vegCorrigida = true; geo.nSobMata = st.nMascara; geo.nConstruido = nConstr; geo.nReinterp = st.nReinterpolados; geo.nLeito = st.nLeito; geo.nMargem = st.nMargem; geo.nCursos = st.nCursos;
      geo.folgaMata_m = wc ? +resp.mata.folgaM || 0 : 0; geo.mataFonte = wc ? String(resp.mata.nome || "ESA WorldCover") : "só marcas manuais";
      if (st.nCursos) { geo.profLeito_m = r2(+opc.profLeito >= 0 && opc.profLeito != null ? +opc.profLeito : RMT().PADRAO.profLeito); geo.largMargem_m = r2(opc.largMargem != null && +opc.largMargem >= 0 ? +opc.largMargem : RMT().PADRAO.largMargem); }
      geo.atribuicao = (geo.atribuicao + (wc ? " | " + String(resp.mata.atribuicao || "") : "") + (st.nCursos && resp.cursos && resp.cursos.ok && opc.usarOsm !== false ? " | " + String(resp.cursos.atribuicao || "© OpenStreetMap contributors") : "")).slice(0, 790);
    } else geo.vegCorrigida = false;
    if (resp.fallback) avisos.push("A fonte pedida não respondeu e entrou a reserva (" + String(resp.fonte || "") + "): " + String(resp.fallback.motivo || "").slice(0, 200));
    var recado = corr ? "relevo corrigido: " + corr.stats.nReinterpolados + " pontos sob mata reinterpolados; incerteza maior nessas áreas" + (corr.stats.nLeito ? " (" + corr.stats.nLeito + " pontos do leito de " + corr.stats.nCursos + " curso(s) d'água forçados, com a profundidade e a faixa de margem informadas como premissa)" : "") : null;
    var out = { ok: true, pontos: pontos, brutos: brutos, correcao: corr ? corr.stats : null, recado: recado, limite: limite, geo: geo, avisos: avisos, origem: { e: e0, n: n0, fuso: fuso, sul: sul },
      nome: ("Terreno pelo mapa (" + (geo.fonte || "relevo") + ")").slice(0, 80) };
    if (!impl || impl.lat === null || impl.lat === "" || impl.lat == null) {
      out.implantacao = { lat: geo.lat0, lon: geo.lon0, anguloNorte: Math.round(anguloNorteUtm(ll.lat, ll.lon, fuso) * 1e4) / 1e4, local: ("Terreno pelo mapa — origem em " + geo.sistema + " E " + Math.round(e0) + " N " + Math.round(n0)).slice(0, 200) };
    }
    return out;
  }

  /* textos: o mesmo aviso na janela, na superfície e no memorial */
  function resumo(geo) {
    if (!geo) return "";
    var esp = geo.espacamentoLeste_m && geo.espacamentoNorte_m ? String(geo.espacamentoLeste_m).replace(".", ",") + " × " + String(geo.espacamentoNorte_m).replace(".", ",") + " m (leste-oeste × norte-sul)" : (geo.espacamento_m ? String(geo.espacamento_m).replace(".", ",") + " m" : "—");
    return geo.fonte + " — resolução de ~" + geo.resolucao_m + " m, pontos da grade original a cada " + esp + (geo.passo > 1 ? " (1 pixel a cada " + geo.passo + ")" : "") + ", baixado em " + geo.data + ". " + geo.sistema + ", origem em E " + Math.round(geo.e0) + " m, N " + Math.round(geo.n0) + " m." + (geo.vegCorrigida ? " Vegetação: " + geo.nReinterp + " pontos sob mata reinterpolados (" + geo.mataFonte + ", folga de " + geo.folgaMata_m + " m)" + (geo.nCursos ? "; leito de " + geo.nCursos + " curso(s) d'água forçado (" + geo.nLeito + " pontos, profundidade " + String(geo.profLeito_m).replace(".", ",") + " m e faixa de margem de " + String(geo.largMargem_m).replace(".", ",") + " m: PREMISSAS)" : "") + "; a incerteza vertical nessas áreas é maior." : "");
  }
  function paragrafosMemorial(geos) {
    var out = [];
    (geos || []).forEach(function (g) {
      if (!g) return;
      out.push({ titulo: g.nome || "Superfície", fonte: g.fonte, resumo: resumo(g) + (g.avisoLicenca ? " " + g.avisoLicenca + "." : ""), datum: g.datum, licenca: g.licenca, atribuicao: g.atribuicao, aviso: g.aviso || AVISO_RELEVO });
    });
    return out;
  }

  /* ---------- 4. a imagem de satélite sobre a superfície ---------- */
  /* ctx = { z, px0, py0, w, h (px da imagem), fuso, sul, e0, n0 } → UV (0..1; v = 0 embaixo, como o three) de um ponto (x, z) do modelo */
  function uvDe(x, zm, ctx) {
    var G = IG(), ll = G.deUtm(ctx.e0 + x, ctx.n0 - zm, ctx.fuso, ctx.sul), m = mundo(ll.lat, ll.lon, ctx.z);
    return { u: (m.x - ctx.px0) / ctx.w, v: 1 - (m.y - ctx.py0) / ctx.h };
  }
  /* o zoom e a caixa de tiles para cobrir a caixa lat/lon com uma imagem de no máximo `maxPx` de lado (e no máximo `maxTiles` tiles) */
  function planoDeImagem(cx, maxPx, maxTiles) {
    maxPx = maxPx || 2048; maxTiles = maxTiles || 49;
    for (var z = 19; z >= 3; z--) {
      var a = mundo(cx.norte, cx.oeste, z), b = mundo(cx.sul, cx.leste, z);
      var x0 = Math.floor(a.x / TILE), x1 = Math.floor(b.x / TILE), y0 = Math.floor(a.y / TILE), y1 = Math.floor(b.y / TILE);
      var nx = x1 - x0 + 1, ny = y1 - y0 + 1;
      if (nx * TILE <= maxPx && ny * TILE <= maxPx && nx * ny <= maxTiles) {
        var t = []; for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) t.push({ z: z, x: x, y: y });
        return { z: z, x0: x0, y0: y0, nx: nx, ny: ny, w: nx * TILE, h: ny * TILE, px0: x0 * TILE, py0: y0 * TILE, tiles: t };
      }
    }
    return null;
  }
  /* a caixa da superfície (lat/lon dos 4 cantos do contorno, com folga) para pedir a imagem */
  function caixaDaSuperficie(pontos, ctx0) {
    var G = IG(), x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
    pontos.forEach(function (p) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); z0 = Math.min(z0, p.z); z1 = Math.max(z1, p.z); });
    var cs = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(function (c) { return G.deUtm(ctx0.e0 + c[0], ctx0.n0 - c[1], ctx0.fuso, ctx0.sul); });
    return caixa(cs);
  }

  var InfMapa = {
    AVISO: AVISO_RELEVO, LIM: LIM, mundo: mundo, deMundo: deMundo, tilesDaVista: tilesDaVista, resolucao: resolucao,
    retangulo: retangulo, caixa: caixa, area: area, seCruza: seCruza, validarArea: validarArea,
    anguloNorteUtm: anguloNorteUtm, paraSuperficie: paraSuperficie, resumo: resumo, paragrafosMemorial: paragrafosMemorial,
    uvDe: uvDe, planoDeImagem: planoDeImagem, caixaDaSuperficie: caixaDaSuperficie
  };
  global.InfMapa = InfMapa;
  if (typeof module !== "undefined" && module.exports) module.exports = InfMapa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
