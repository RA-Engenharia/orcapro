/* =====================================================================
 * infentornolivre.js — "ENTORNO 3D LIVRE" (NativBIM Infra, 05/12/2026), motor PURO (ES5, Node-testável). A fiação (pedidos de rede, canvas, janela, câmera,
 * chamada ao BIM) é do js/infmapaui.js; a cena three.js é do js/bim.js (BIM.icarEntornoLivre). Este arquivo só faz as CONTAS.
 *
 * POR QUE EXISTE: o "Entorno 3D (Google)" depende da conta de faturamento do Google Cloud da RA. Quando ela falha (403), a obra fica sem entorno. Aqui
 * o mesmo efeito — foto de satélite sobre o relevo, prédios em volume, árvores onde há mata — sai SÓ de fontes de uso comercial liberado que o app já usa:
 *   · relevo     Copernicus DEM GLO-30 (reserva terrarium) pelo servidor local /__mapa/relevo (server/mapa-local.js) — atribuição obrigatória;
 *   · foto       Esri World Imagery (rota /ia/geo/imagem, com a licença ativa do OrçaPRO), tiles Web Mercator;
 *   · prédios    OpenStreetMap (rota /ia/geo/entorno; js/icarentorno.js decide a altura: medida, por pavimentos ou premissa ESTIMADA — nunca inventada);
 *   · árvores    só onde o OSM marca natural=wood ou landuse=forest (nada de árvore inventada em campo aberto).
 *
 * O QUE ESTE ARQUIVO FAZ
 *  1. planejar(): os NÍVEIS de detalhe (perto fino, longe grosso): caixa de cada nível no motor, zoom dos tiles (≤ 64 por nível, mosaico ≤ 16 tiles de lado),
 *     passo da malha, e os pedidos de relevo (um só, ou dois quando a área é grande demais para o teto de pontos do servidor);
 *  2. construirCampo()/compor(): a grade do relevo (lat/lon, a ORIGINAL da fonte) vira uma função cota(lat, lon) bicúbica (Catmull-Rom) — sem degraus entre
 *     pixels de 30 m; o campo fino e o grosso se misturam numa faixa, sem costura de altura;
 *  3. malhaNivel(): a malha de cada nível — posição no motor, UV por Mercator EXATO (a foto cai no lugar certo, sem emenda entre tiles porque o mosaico é UMA
 *     textura), sombreado de relevo "assado" na cor do vértice (a foto de satélite não usa luz) e transparência nas bordas dos níveis finos;
 *  4. predios()/florestas(): volumes do OSM e posições de árvores, assentados na cota do relevo;
 *  5. atribuicoes(): os créditos que a tela TEM que mostrar.
 * ⚠ O quadro é o mesmo de js/infentorno.js (origem e norte da obra; motor x = leste, y = norte; cena três.js = x, cota, −y). A superfície extraída do projeto
 *   usa a MESMA origem — por isso `ajusteAltura` põe o relevo na cota dela (no Brasil a diferença entre fontes de altitude chega a metros).
 * ⚠ Sem "saia": a malha termina na borda, na cota do relevo; quem esconde o fim é a neblina leve do visualizador (js/bim.js).
 * Teste: node tools/test-infentornolivre.js
 * ===================================================================== */
(function (global) {
  "use strict";
  var RAD = Math.PI / 180;
  var LIM = {
    ladoMax: 4900,        // m — o servidor local recusa área acima de 5000 m de lado (server/mapa-local.js MAX_LADO_M): ficamos abaixo
    margemPadrao: 500,    // m — folga em volta da área (pedido do dono: 500 m, até ~3 km)
    margemMax: 3000,
    tilesPorNivel: 64,    // o limite do /ia/geo/imagem por chamada; um nível nunca passa disso (e o lote de pedido é menor)
    ladoTilesMax: 16,     // 16 × 256 = 4096 px: o maior mosaico (textura) que qualquer placa aceita
    lote: 48,             // tiles por chamada (≤ 64)
    vertMax: 240,         // vértices por lado de um nível (≤ 57.600 por nível)
    pontosRelevo: 4800,   // o teto de pontos do servidor local (MAX_PONTOS)
    pixelRelevo: 30       // m — o pixel da fonte
  };
  var ESPESSURA = [150, 500];   // m — folga do nível 0 (fino) e do nível 1; o último nível vai até a margem inteira
  var ZOOM_MAX = [18, 17, 16];  // zoom MÁXIMO por nível, do mais fino ao mais grosso (z18 ≈ 0,53 m/px aqui; o 19 a Esri não cobre o interior)
  var PASSO_M = [4, 10, 25];    // m — passo base da malha por nível
  function IG() { return global.IcarGeo || (typeof require === "function" ? require("./icargeo.js") : null); }
  function IRM() { return global.InfRelevoMata || (typeof require === "function" ? require("./infrelevomata.js") : null); }
  function IE() { return global.IcarEntorno || (typeof require === "function" ? require("./icarentorno.js") : null); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function suave(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }

  /* pixel global Web Mercator (256 px por tile) de lat/lon no zoom z */
  function pixelMerc(lat, lon, z) { var n = 256 * Math.pow(2, z), la = lat * RAD; return { x: (lon + 180) / 360 * n, y: (1 - Math.log(Math.tan(la) + 1 / Math.cos(la)) / Math.PI) / 2 * n }; }
  function expandir(c, e) { return { xmin: c.xmin - e, xmax: c.xmax + e, ymin: c.ymin - e, ymax: c.ymax + e }; }
  function cantos(geo, c) { var G = IG(); return [[c.xmin, c.ymax], [c.xmax, c.ymax], [c.xmax, c.ymin], [c.xmin, c.ymin]].map(function (p) { return G.deMotor(geo, p[0], p[1]); }); }

  /* ---------- 1. o plano: níveis, tiles, passo, pedidos de relevo ----------
     area = { xmin, xmax, ymin, ymax } (motor, m) da região desenhada SEM folga; margem em m; geo = { lat, lon, norte, x0, y0 }.
     Cada nível é uma caixa (área + folga) com a sua foto: o 0 é fino (perto da obra), o último grosso (até a margem toda). Níveis com a mesma caixa somem. */
  function planejar(area, margem, geo, opc) {
    opc = opc || {};
    var G = IG(), m = clamp(fin(+margem) ? +margem : LIM.margemPadrao, 0, LIM.margemMax);
    var lado = Math.max(area.xmax - area.xmin, area.ymax - area.ymin);
    if (lado > LIM.ladoMax) return { ok: false, motivo: "A área do entorno passa de " + (LIM.ladoMax / 1000).toString().replace(".", ",") + " km de lado: desenhe só a parte que interessa." };
    var mEf = Math.min(m, (LIM.ladoMax - lado) / 2), cortada = mEf < m - 1e-6;
    var exts = mEf <= ESPESSURA[0] ? [mEf] : mEf <= ESPESSURA[1] ? [ESPESSURA[0], mEf] : [ESPESSURA[0], ESPESSURA[1], mEf];
    var niveis = [], k;
    for (k = 0; k < exts.length; k++) {
      var box = expandir(area, exts[k]), cs = cantos(geo, box), z, ok = null;
      for (z = Math.min(ZOOM_MAX[k], opc.zoomMax || 99); z >= 12 && !ok; z--) {
        var ps = cs.map(function (c) { return pixelMerc(c.lat, c.lon, z); });
        var x0 = Math.floor(Math.min.apply(null, ps.map(function (p) { return p.x; })) / 256), x1 = Math.floor(Math.max.apply(null, ps.map(function (p) { return p.x; })) / 256);
        var y0 = Math.floor(Math.min.apply(null, ps.map(function (p) { return p.y; })) / 256), y1 = Math.floor(Math.max.apply(null, ps.map(function (p) { return p.y; })) / 256);
        var nx = x1 - x0 + 1, ny = y1 - y0 + 1;
        if (nx * ny <= LIM.tilesPorNivel && nx <= LIM.ladoTilesMax && ny <= LIM.ladoTilesMax) ok = { z: z, x0: x0, y0: y0, nx: nx, ny: ny };
      }
      if (!ok) return { ok: false, motivo: "Não consegui montar a foto de satélite desta área (tiles demais mesmo no zoom mínimo)." };
      var tiles = []; for (var j = 0; j < ok.ny; j++) for (var i = 0; i < ok.nx; i++) tiles.push({ z: ok.z, x: ok.x0 + i, y: ok.y0 + j });
      var lc = Math.max(box.xmax - box.xmin, box.ymax - box.ymin), base = PASSO_M[Math.min(k, PASSO_M.length - 1)];
      var passo = Math.max(base, lc / LIM.vertMax);
      niveis.push({ k: k, ext_m: r1(exts[k]), box: box, z: ok.z, x0: ok.x0, y0: ok.y0, nx: ok.nx, ny: ok.ny, w: ok.nx * 256, h: ok.ny * 256, tiles: tiles,
        resolucao_m: r2(G.resolucao(geo.lat, ok.z)), passo_m: r2(passo), nVx: Math.max(2, Math.ceil((box.xmax - box.xmin) / passo) + 1), nVy: Math.max(2, Math.ceil((box.ymax - box.ymin) / passo) + 1) });
    }
    /* níveis de mesma caixa e zoom (margem curta) viram um só */
    niveis = niveis.filter(function (n, i) { return i === 0 || Math.abs(n.ext_m - niveis[i - 1].ext_m) > 1; });
    niveis.forEach(function (n, i) { n.k = i; });
    var total = niveis[niveis.length - 1].box;
    return { ok: true, area: area, margem: r1(mEf), margemPedida: r1(m), cortada: cortada, niveis: niveis, total: total, lado_m: r1(Math.max(total.xmax - total.xmin, total.ymax - total.ymin)),
      nTiles: niveis.reduce(function (s, n) { return s + n.tiles.length; }, 0), pedidosRelevo: pedidosRelevo(area, mEf, total, geo) };
  }
  /* o servidor local devolve no máximo ~4800 pontos por pedido (decima com passo inteiro acima disso): a área grande vira DOIS pedidos —
     o total (grosso, a borda toda) e o fino (área + até 600 m, com o pixel original de 30 m), que se misturam em compor() */
  function pedidosRelevo(area, margem, total, geo) {
    var lado = Math.max(total.xmax - total.xmin, total.ymax - total.ymin) + 80, pix = lado / LIM.pixelRelevo, out = [];
    function polig(c) { return cantos(geo, expandir(c, 40)).map(function (q) { return { lat: Math.round(q.lat * 1e7) / 1e7, lon: Math.round(q.lon * 1e7) / 1e7 }; }); }
    out.push({ id: "total", caixa: total, poligono: polig(total), passo: Math.max(1, Math.ceil(Math.sqrt(pix * pix / LIM.pontosRelevo))) });
    if (out[0].passo > 1) { var fino = expandir(area, Math.min(margem, 600)); out.push({ id: "fino", caixa: fino, poligono: polig(fino), passo: 1 }); }
    return out;
  }

  /* ---------- 2. o relevo: grade → função cota(lat, lon) ---------- */
  function agrupar(v, tol) {
    var a = v.slice().sort(function (p, q) { return p - q; }), out = [], soma = 0, n = 0, ult = null;
    a.forEach(function (x) { if (ult !== null && x - ult > tol) { out.push(soma / n); soma = 0; n = 0; } soma += x; n++; ult = x; });
    if (n) out.push(soma / n); return out;
  }
  function achar(arr, v) { var lo = 0, hi = arr.length - 1; if (v <= arr[0]) return 0; if (v >= arr[hi]) return hi; while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (arr[mid] <= v) lo = mid; else hi = mid; } return (Math.abs(arr[lo] - v) <= Math.abs(arr[hi] - v)) ? lo : hi; }
  /* índice fracionário de v na lista ordenada */
  function frac(arr, v) {
    var n = arr.length; if (n < 2) return 0; if (v <= arr[0]) return 0; if (v >= arr[n - 1]) return n - 1;
    var lo = 0, hi = n - 1; while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (arr[mid] <= v) lo = mid; else hi = mid; }
    return lo + (v - arr[lo]) / (arr[hi] - arr[lo]);
  }
  function cubica(p0, p1, p2, p3, t) { return p1 + 0.5 * t * (p2 - p0 + t * (2 * p0 - 5 * p1 + 4 * p2 - p3 + t * (3 * (p1 - p2) + p3 - p0))); }
  /* resp = a resposta do /__mapa/relevo ({ pts:[[e, n, cota]], fuso, sul }) → { z(lat, lon), nLat, nLon, caixa } ou null.
     ⚠ Os pontos são os CENTROS DOS PIXELS da fonte: a grade é regular em lat/lon (e ~5 m torta em UTM por causa da convergência: por isso a grade se
       refaz em lat/lon, nunca em e/n). */
  function construirCampo(resp) {
    var G = IG(); if (!resp || !resp.pts || resp.pts.length < 4 || !G) return null;
    var P = resp.pts, ll = new Array(P.length), i;
    for (i = 0; i < P.length; i++) { var q = G.deUtm(P[i][0], P[i][1], resp.fuso, !!resp.sul); ll[i] = [q.lat, q.lon, P[i][2]]; }
    var lats = agrupar(ll.map(function (p) { return p[0]; }), 2e-5), lons = agrupar(ll.map(function (p) { return p[1]; }), 2e-5), nr = lats.length, nc = lons.length;
    if (nr < 2 || nc < 2) return null;
    var Z = new Float32Array(nr * nc); for (i = 0; i < Z.length; i++) Z[i] = NaN;
    for (i = 0; i < ll.length; i++) Z[achar(lats, ll[i][0]) * nc + achar(lons, ll[i][1])] = ll[i][2];
    /* buracos (pixel do tile vizinho que não veio): média dos vizinhos, até 4 passadas; o que sobrar vira a média geral */
    var vazios = 0; for (i = 0; i < Z.length; i++) if (isNaN(Z[i])) vazios++;
    for (var pass = 0; pass < 4 && vazios; pass++) {
      var cp = new Float32Array(Z);
      for (var r = 0; r < nr; r++) for (var c = 0; c < nc; c++) if (isNaN(Z[r * nc + c])) {
        var s = 0, n = 0, dd = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        dd.forEach(function (d) { var rr = r + d[0], cc = c + d[1]; if (rr >= 0 && rr < nr && cc >= 0 && cc < nc && !isNaN(Z[rr * nc + cc])) { s += Z[rr * nc + cc]; n++; } });
        if (n) { cp[r * nc + c] = s / n; vazios--; }
      }
      Z = cp;
    }
    if (vazios) { var med = 0, nn = 0; for (i = 0; i < Z.length; i++) if (!isNaN(Z[i])) { med += Z[i]; nn++; } med = nn ? med / nn : 0; for (i = 0; i < Z.length; i++) if (isNaN(Z[i])) Z[i] = med; }
    function el(r, c) { return Z[clamp(r, 0, nr - 1) * nc + clamp(c, 0, nc - 1)]; }
    function z(lat, lon) {
      var fj = frac(lats, lat), fi = frac(lons, lon), j0 = Math.floor(fj), i0 = Math.floor(fi), tj = fj - j0, ti = fi - i0, linhas = [], k;
      for (k = -1; k <= 2; k++) linhas.push(cubica(el(j0 + k, i0 - 1), el(j0 + k, i0), el(j0 + k, i0 + 1), el(j0 + k, i0 + 2), ti));
      return cubica(linhas[0], linhas[1], linhas[2], linhas[3], tj);
    }
    return { z: z, nLat: nr, nLon: nc, caixa: { sul: lats[0], norte: lats[nr - 1], oeste: lons[0], leste: lons[nc - 1] }, buracos: vazios, fonteId: resp.fonteId || "", fonte: resp.fonte || "", atribuicao: resp.atribuicao || "", correcao: resp.correcaoEntorno || null, passo: resp.passo || 1,
      espacamento_m: resp.espacamento_m || null, aviso: resp.aviso || "" };
  }

  /* ---------- 2b. a MESMA correção da extração (js/infrelevomata.js) no relevo do entorno ----------
     ⚠ O defeito (dono, 05/12/2026): o 3D do Entorno Livre mostrava um "morro" na sede da chácara. O entorno usava o Copernicus GLO-30 CRU, e ele é DSM: mede copa e TELHADO. A
     correção da 0.14.0 só rodava na extração da superfície. Agora o relevo do entorno passa pelo mesmo motor: máscara WorldCover (árvore, classe 10, E área construída, classe 50),
     marcas do dono, curso d'água (OSM e o desenhado) e, com o FABDEM liberado no servidor, a fonte já sem floresta e sem prédio (aí só o curso d'água).
     resp = a resposta do /__mapa/relevo; opc = { corrigir (padrão true), usarOsm, marcas:{mata,desmarca} (lat/lon), cursos:[{pts:[{lat,lon}], sentido}], profLeito, largMargem }.
     Devolve { resp (cópia com as cotas corrigidas), stats|null, avisos:[], texto } — sem máscara e sem curso, devolve a resposta como veio e o texto diz que NÃO corrigiu. */
  function corrigirResposta(resp, opc) {
    opc = opc || {}; var RM = IRM(), G = IG(), avisos = [];
    if (!resp || !resp.pts || !resp.pts.length) return { resp: resp, stats: null, avisos: avisos, texto: "" };
    var fab = resp.fonteId === "fabdem";
    if (opc.corrigir === false || !RM || !G || !resp.origem) return { resp: resp, stats: null, avisos: avisos, texto: opc.corrigir === false ? "correção de vegetação desligada: o relevo ainda mede copa e telhado" : "" };
    var e0 = resp.origem.e, n0 = resp.origem.n, fuso = resp.fuso;
    var pontos = resp.pts.map(function (p) { return { x: r2(p[0] - e0), z: r2(-(p[1] - n0)), y: p[2] }; });
    function xz(q) { var u = G.utm(q.lat, q.lon, fuso); return { x: r2(u.e - e0), z: r2(-(u.n - n0)) }; }
    var mt = resp.mata, flags = null, mk = opc.marcas || {}, cs = [], nArv = 0, nCon = 0, i;
    if (!fab && mt && mt.ok && mt.flags && mt.flags.length === pontos.length) { flags = mt.flags.map(function (v) { return !!v; }); mt.flags.forEach(function (v) { if (v === 1) nArv++; else if (v === 2) nCon++; }); }
    else if (!fab && mt && !mt.ok) avisos.push("Sem a máscara de vegetação e área construída da WorldCover" + (mt.motivo ? " (" + String(mt.motivo).slice(0, 100) + ")" : "") + ": o relevo do entorno ainda mede copa e telhado.");
    if (opc.usarOsm !== false && resp.cursos && resp.cursos.ok) (resp.cursos.lista || []).forEach(function (c) { if (c && c.pts && c.pts.length >= 2) cs.push({ pts: c.pts.map(xz), sentido: 1, conferir: true, trocarSeContra: true, silencioso: true, nome: c.nome || c.tipo }); });
    (opc.cursos || []).forEach(function (c) { if (c && c.pts && c.pts.length >= 2) cs.push({ pts: c.pts.map(xz), sentido: c.sentido === -1 ? -1 : c.sentido === 1 ? 1 : 0, nome: "marcado por você" }); });
    var marcaM = (mk.mata || []).map(function (P) { return P.map(xz); }), marcaD = (mk.desmarca || []).map(function (P) { return P.map(xz); });
    if (!flags && !marcaM.length && !cs.length) return { resp: resp, stats: null, avisos: avisos, texto: fab ? "FABDEM (já sem floresta e sem prédio)" : "relevo bruto: sem máscara nem curso d'água" };
    var corr = RM.corrigir(pontos, { remover: flags, marcas: { mata: marcaM, desmarca: marcaD }, cursos: cs, profLeito: opc.profLeito, largMargem: opc.largMargem });
    corr.stats.avisos.forEach(function (a) { avisos.push(a); });
    var nova = {}; Object.keys(resp).forEach(function (k) { nova[k] = resp[k]; });
    nova.pts = resp.pts.map(function (p, q) { return [p[0], p[1], corr.pontos[q].y]; });
    var st = corr.stats, frCon = resp.pts.length ? nCon / resp.pts.length : 0;
    st.nArvore = nArv; st.nConstruido = nCon; st.fracConstruida = frCon;
    if (nCon && frCon > 0.1) avisos.push("Área construída grande no entorno (" + Math.round(frCon * 100) + " % dos pontos): o chão sob as construções foi estimado a partir do chão aberto em volta, com incerteza maior.");
    var partes = []; if (nArv) partes.push(nArv + " pontos sob árvore"); if (nCon) partes.push(nCon + " sob área construída (telhado)"); if (st.nCursos) partes.push(st.nCursos + " curso(s) d'água");
    var texto = (fab ? "FABDEM, " : "") + "corrigido " + (partes.length ? "(" + partes.join(", ") + ")" : "(nada a corrigir)") + " — a mesma correção da extração";
    nova.correcaoEntorno = { nArvore: nArv, nConstruido: nCon, nReinterpolados: st.nReinterpolados, nCursos: st.nCursos, fracConstruida: frCon };
    return { resp: nova, stats: st, avisos: avisos, texto: texto };
  }

  /* mistura o campo FINO sobre o BASE: peso 0 na borda da caixa fina (motor), 1 a `banda` m para dentro (suave) */
  function compor(base, fino, geo, caixaFina, banda) {
    var G = IG(); if (!fino) return base; if (!base) return fino;
    banda = banda > 1 ? banda : 80;
    return { z: function (lat, lon) {
      var m = G.paraMotor(geo, lat, lon), d = Math.min(m.x - caixaFina.xmin, caixaFina.xmax - m.x, m.y - caixaFina.ymin, caixaFina.ymax - m.y);
      if (d <= 0) return base.z(lat, lon);
      var w = suave(d / banda), zf = fino.z(lat, lon);
      return w >= 1 ? zf : w * zf + (1 - w) * base.z(lat, lon);
    }, nLat: base.nLat, nLon: base.nLon, caixa: base.caixa, buracos: base.buracos + (fino.buracos || 0), fonteId: base.fonteId, fonte: base.fonte, atribuicao: base.atribuicao, correcao: base.correcao || null, passo: base.passo, espacamento_m: fino.espacamento_m || base.espacamento_m, aviso: base.aviso, composto: true };
  }
  /* a correção de altura: a cota da superfície do projeto (pontos {x, z, y}: motor x = x, y = −z, cota = y) menos a cota do relevo nos mesmos pontos
     (mediana das diferenças — o ponto fora do lugar não manda). Sem superfície, 0. */
  function ajusteAltura(pontos, campo, geo) {
    var G = IG(); if (!pontos || !pontos.length || !campo) return { dz: 0, n: 0, origem: "sem superfície" };
    var passo = Math.max(1, Math.floor(pontos.length / 400)), d = [];
    for (var i = 0; i < pontos.length; i += passo) {
      var p = pontos[i]; if (!fin(+p.x) || !fin(+p.z) || !fin(+p.y)) continue;
      var q = G.deMotor(geo, +p.x, -(+p.z)); d.push(+p.y - campo.z(q.lat, q.lon));
    }
    if (!d.length) return { dz: 0, n: 0, origem: "sem superfície" };
    d.sort(function (a, b) { return a - b; }); var m = Math.floor(d.length / 2);
    return { dz: r2(d.length % 2 ? d[m] : (d[m - 1] + d[m]) / 2), n: d.length, origem: "superfície do projeto" };
  }

  /* ---------- 3. a malha de um nível ---------- */
  var SOL = (function () { var v = [-0.45, 0.45, 0.77], l = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]); return [v[0] / l, v[1] / l, v[2] / l]; })();
  /* nv = um nível do plano; campoZ = campo.z; geo; opc = { dz (m, soma na cota), descida (m, afunda o nível), semFoto, feather (m) }
     Devolve { pos: Float32Array [x y z …] (motor), uv, cor: RGBA (sombra de relevo × tom; alfa = borda), idx, nVx, nVy, zmin, zmax }.
     ⚠ UV EXATO por Mercator de cada vértice (não pelos 4 cantos): a foto não "escorrega" no canto do mosaico.
     ⚠ A cor do vértice MULTIPLICA a foto: sem foto (semFoto) ela é o tom de terra/pasto do relevo. O alfa cai de 1 → 0 nos `feather` m da borda de TODOS os
       níveis: nos finos é o que faz a foto de 0,5 m/px derreter na de 2 m/px, sem linha; no último (borda larga, ~12% do lado, até 300 m) é o que faz a ponta da malha
       derreter na neblina/céu — a neblina é por PROFUNDIDADE (não por distância radial), então sem isso as laterais da malha apareciam como bordas duras. */
  function malhaNivel(nv, campoZ, geo, opc) {
    opc = opc || {};
    var G = IG(), nx = nv.nVx, ny = nv.nVy, n = nx * ny, pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), cor = new Float32Array(n * 4), Zs = new Float32Array(n);
    var b = nv.box, dx = (b.xmax - b.xmin) / (nx - 1), dy = (b.ymax - b.ymin) / (ny - 1), dz = (+opc.dz || 0) - (+opc.descida || 0);
    var px0 = nv.x0 * 256, py0 = nv.y0 * 256, mu = 0.5 / nv.w, mv = 0.5 / nv.h, zmin = Infinity, zmax = -Infinity, i, j, o;
    for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
      var x = b.xmin + i * dx, y = b.ymin + j * dy, ll = G.deMotor(geo, x, y), z = campoZ(ll.lat, ll.lon) + dz, mc = pixelMerc(ll.lat, ll.lon, nv.z); o = j * nx + i;
      pos[o * 3] = x; pos[o * 3 + 1] = y; pos[o * 3 + 2] = z; Zs[o] = z;
      uv[o * 2] = clamp((mc.x - px0) / nv.w, mu, 1 - mu); uv[o * 2 + 1] = clamp(1 - (mc.y - py0) / nv.h, mv, 1 - mv);
      if (z < zmin) zmin = z; if (z > zmax) zmax = z;
    }
    var ultimo = !!opc.ultimo, ladoMin = Math.min(b.xmax - b.xmin, b.ymax - b.ymin), fe = fin(+opc.feather) && +opc.feather > 0 ? +opc.feather : (ultimo ? Math.min(300, 0.12 * ladoMin) : Math.min(80, 0.15 * ladoMin));
    for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
      o = j * nx + i;
      var zl = Zs[j * nx + Math.max(0, i - 1)], zr = Zs[j * nx + Math.min(nx - 1, i + 1)], zd = Zs[Math.max(0, j - 1) * nx + i], zu = Zs[Math.min(ny - 1, j + 1) * nx + i];
      var gx = (zr - zl) / ((Math.min(nx - 1, i + 1) - Math.max(0, i - 1)) * dx), gy = (zu - zd) / ((Math.min(ny - 1, j + 1) - Math.max(0, j - 1)) * dy);
      var nl = Math.sqrt(gx * gx + gy * gy + 1), luz = (-gx * SOL[0] - gy * SOL[1] + SOL[2]) / nl;
      var sombra = clamp(0.93 + 1.1 * (luz - SOL[2]), 0.72, 1.0);
      var tom = opc.semFoto ? corTerra(Zs[o], opc.zmin != null ? opc.zmin : zmin, opc.zmax != null ? opc.zmax : zmax) : [1, 1, 1];
      cor[o * 4] = sombra * tom[0]; cor[o * 4 + 1] = sombra * tom[1]; cor[o * 4 + 2] = sombra * tom[2];
      var de = Math.min(i * dx, (nx - 1 - i) * dx, j * dy, (ny - 1 - j) * dy);
      cor[o * 4 + 3] = suave(de / fe);
    }
    var idx = new Uint32Array((nx - 1) * (ny - 1) * 6), t = 0;
    for (j = 0; j < ny - 1; j++) for (i = 0; i < nx - 1; i++) { var a0 = j * nx + i; idx[t++] = a0; idx[t++] = a0 + 1; idx[t++] = a0 + nx + 1; idx[t++] = a0; idx[t++] = a0 + nx + 1; idx[t++] = a0 + nx; }
    return { pos: pos, uv: uv, cor: cor, idx: idx, nVx: nx, nVy: ny, zmin: r2(zmin), zmax: r2(zmax) };
  }
  /* tom de terra para o relevo SEM foto: do verde-oliva (baixo) ao bege seco (alto) — só uma pista de altura, nunca uma foto */
  function corTerra(z, zmin, zmax) { var t = zmax > zmin ? clamp((z - zmin) / (zmax - zmin), 0, 1) : 0.5; return [0.50 + 0.28 * t, 0.58 + 0.12 * t, 0.36 + 0.14 * t]; }

  /* ---------- 4. prédios e árvores do OSM ---------- */
  function dentroDe(c, x, y) { return x >= c.xmin && x <= c.xmax && y >= c.ymin && y <= c.ymax; }
  function amostrasDe(P) {
    var out = P.slice(), n = P.length, i, j, x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n]; out.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]); x0 = Math.min(x0, a[0]); x1 = Math.max(x1, a[0]); y0 = Math.min(y0, a[1]); y1 = Math.max(y1, a[1]); }
    function dentroP(x, y) { var c = false, k, m; for (k = 0, m = n - 1; k < n; m = k++) if (((P[k][1] > y) !== (P[m][1] > y)) && (x < (P[m][0] - P[k][0]) * (y - P[k][1]) / (P[m][1] - P[k][1]) + P[k][0])) c = !c; return c; }
    for (i = 1; i <= 4; i++) for (j = 1; j <= 4; j++) { var x = x0 + (x1 - x0) * i / 5, y = y0 + (y1 - y0) * j / 5; if (dentroP(x, y)) out.push([x, y]); }
    return out;
  }
  /* resp = a resposta do /ia/geo/entorno; campoZ = campo.z; dz = o ajuste de altura.
     ⚠ A altura é a do js/icarentorno.js: tag height (medida) → building:levels × 3 m (ESTIMADA) → 3 m (premissa, ESTIMADA). Aqui só se repassa a marca. */
  function predios(resp, geo, campoZ, caixa, opc) {
    opc = opc || {}; var G = IG(), E = IE(); if (!E) return { ok: false, motivo: "falta js/icarentorno.js" };
    var r = E.propostas(resp, geo, { premissas: { maxPropostas: opc.max || 1500 } });
    if (!r || !r.ok) return { ok: false, motivo: (r && r.motivo) || "o mapa não devolveu prédios" };
    var out = [], fora = 0, est = 0;
    r.propostas.forEach(function (p) {
      if (p.tipo !== "edificacao" || !p.poligono || p.poligono.length < 3) return;
      if (!p.poligono.some(function (q) { return dentroDe(caixa, q[0], q[1]); })) { fora++; return; }
      /* a base = o MÍNIMO do terreno sob o polígono todo (vértices, meios dos lados e uma grade interna), não só nos cantos: sem flutuar nem enterrar */
      var zs = amostrasDe(p.poligono).map(function (q) { var ll = G.deMotor(geo, q[0], q[1]); return campoZ(ll.lat, ll.lon) + (+opc.dz || 0); });
      out.push({ p: p.poligono, z0: r2(Math.min.apply(null, zs)), z1: r2(Math.max.apply(null, zs)), h: p.altura, est: !!p.alturaEstimada, area: p.area, fonte: p.fonte });
      if (p.alturaEstimada) est++;
    });
    return { ok: true, lista: out, total: out.length, estimadas: est, medidas: out.length - est, fora: fora, cortadas: r.conta ? r.conta.cortadas : 0, atribuicao: r.atribuicao };
  }
  /* árvores SÓ nas matas do mapa (natural=wood, landuse=forest): `arvores` do icarentorno sorteia pontos dentro do polígono com semente fixa.
     Cada polígono vira { poligono:[[x, y]…] } no motor. */
  function florestas(resp, geo, campoZ, caixa, opc) {
    opc = opc || {}; var G = IG(), E = IE(); if (!E || !resp || !resp.elementos) return { ok: false, arvores: [], matas: 0, areaHa: 0 };
    var pols = [], area = 0;
    resp.elementos.forEach(function (e) {
      var t = e.tags || {}; if (!(t.natural === "wood" || t.landuse === "forest") || !e.g || e.g.length < 4) return;
      var g = e.g.map(function (ll) { var q = G.paraMotor(geo, +ll[0], +ll[1]); return [Math.round(q.x * 1000) / 1000, Math.round(q.y * 1000) / 1000]; });
      if (g[0][0] !== g[g.length - 1][0] || g[0][1] !== g[g.length - 1][1]) return;   // mata mapeada em linha aberta não vira área
      g = g.slice(0, -1); pols.push({ poligono: g });
    });
    var arv = E.arvores(pols, { premissas: { arvorePorM2: opc.porM2 || 90, maxArvores: opc.max || 1200 } }).filter(function (a) { return dentroDe(caixa, a.x, a.y); });
    pols.forEach(function (p) { var A = 0, g = p.poligono; for (var i = 0, j = g.length - 1; i < g.length; j = i++) A += g[j][0] * g[i][1] - g[i][0] * g[j][1]; area += Math.abs(A) / 2; });
    var out = arv.map(function (a) { var ll = G.deMotor(geo, a.x, a.y); return { x: a.x, y: a.y, z: r2(campoZ(ll.lat, ll.lon) + (+opc.dz || 0)), escala: a.escala }; });
    return { ok: true, arvores: out, matas: pols.length, areaHa: r2(area / 10000) };
  }

  /* ---------- 5. créditos que a tela tem que mostrar ---------- */
  var ATRIB = {
    sat: "Imagem: Esri, Maxar, Earthstar Geographics e a comunidade de usuários GIS",
    osm: "© OpenStreetMap contributors",
    relevoCurta: "Relevo: Copernicus DEM GLO-30 © DLR e.V. e © Airbus Defence and Space GmbH, fornecido pela União Europeia e ESA (produced using Copernicus WorldDEM-30)",
    relevoTerrarium: "Relevo: Terrain Tiles (SRTM/USGS e outras fontes, AWS)",
    relevoFab: "Relevo: FABDEM V1-2 © University of Bristol (CC BY-NC-SA 4.0; uso não comercial), derivado do Copernicus GLO-30 © DLR e © Airbus",
    mata: "Máscara de vegetação e área construída: © ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium"
  };
  /* usa = { sat: bool (a foto veio), osm: bool (o mapa respondeu), relevo: o campo }  →  lista de linhas (só o que está de fato na cena) */
  function atribuicoes(usa) {
    var l = [];
    if (usa && usa.sat) l.push(ATRIB.sat);
    if (usa && usa.relevo) { l.push(usa.relevo.fonteId === "terrarium" ? ATRIB.relevoTerrarium : usa.relevo.fonteId === "fabdem" ? ATRIB.relevoFab : ATRIB.relevoCurta); if (usa.relevo.correcao && (usa.relevo.correcao.nArvore || usa.relevo.correcao.nConstruido)) l.push(ATRIB.mata); }
    if (usa && usa.osm) l.push(ATRIB.osm);
    return l;
  }

  /* o motivo CURTO da recusa do Google (o visualizador guarda o texto do erro): vai na linha de recado da queda para o Livre */
  function motivoQueda(erro) {
    var t = String(erro || "");
    return /faturamento|billing/i.test(t) ? "conta de faturamento do Google da RA fechada" : /limite diário|quota/i.test(t) ? "limite diário do Google atingido" : /recusou a chave/.test(t) ? "chave do Google recusada" : "o Google recusou o pedido";
  }

  /* ---------- 6. o recado final (números que a pessoa confere) ---------- */
  function resumo(pl, est) {
    var p = [];
    p.push("área " + Math.round(pl.lado_m) + " m de lado (" + Math.round(pl.margem) + " m de folga)");
    p.push(pl.niveis.length + " nível(is) de foto (" + pl.niveis.map(function (n) { return "z" + n.z + " ≈ " + String(n.resolucao_m).replace(".", ",") + " m/px"; }).join(", ") + ")");
    if (est && est.predios != null) p.push(est.predios + " prédio(s) do mapa" + (est.estimadas ? " (" + est.estimadas + " com altura ESTIMADA)" : ""));
    if (est && est.relevoTexto) p.push("relevo " + est.relevoTexto);
    if (est && est.arvores) p.push(est.arvores + " árvore(s) em " + est.matas + " mata(s) do mapa");
    return p.join(" · ");
  }

  var InfEntornoLivre = { corrigirResposta: corrigirResposta, amostrasDe: amostrasDe, LIM: LIM, ATRIB: ATRIB, pixelMerc: pixelMerc, planejar: planejar, pedidosRelevo: pedidosRelevo, construirCampo: construirCampo, compor: compor, ajusteAltura: ajusteAltura,
    malhaNivel: malhaNivel, predios: predios, florestas: florestas, atribuicoes: atribuicoes, motivoQueda: motivoQueda, resumo: resumo, cubica: cubica, frac: frac, agrupar: agrupar };
  global.InfEntornoLivre = InfEntornoLivre;
  if (typeof module !== "undefined" && module.exports) module.exports = InfEntornoLivre;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
