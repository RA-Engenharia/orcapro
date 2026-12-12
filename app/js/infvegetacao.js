/* =====================================================================
 * infvegetacao.js — VEGETAÇÃO 3D DA CENA AÉREA (NativBIM Infra, INF-R2 rodada 2, 06/12/2026). Motor PURO (ES5, Node-testável), sem DOM e sem three.js.
 * A montagem na cena (InstancedMesh, níveis de detalhe, sombra) é do js/infvegetacaocena.js; a fiação (dados do mapa, projeto, botão) é do js/infmapaui.js.
 *
 * O QUE DECIDE: ONDE NASCE ÁRVORE, de que tamanho e com que cor — e nada além. Nenhuma árvore é inventada em campo aberto:
 *   · NASCE só onde (a) a ESA WorldCover marcou COPA (classe 10, raster de 10 m que o servidor local devolve em `mata.raster10m`, SEM a folga de 30 m que o relevo usa e que invade o pasto),
 *     (b) a pessoa desenhou "Marcar mata", ou (c) o OpenStreetMap marca natural=wood / landuse=forest. Área construída (classe 50) só recebe árvore se a pessoa pedir (densidade50 > 0,
 *     padrão 0): a classe 50 é telhado e asfalto, e o pixel de 10 m não diz onde está o quintal — árvore sorteada ali cairia em cima de telhado.
 *   · NUNCA nasce (CONTROLE NEGATIVO do teste): fora dessas fontes; dentro de "Desmarcar mata"; dentro de via (eixo + meia largura + folga), de lote, de edificação, de corpo d'água ou de curso d'água.
 * ⚠ O TRONCO ASSENTA NO RELEVO CORRIGIDO. `cota(x, y)` é o campo do entorno DEPOIS da correção (js/infentornolivre.js corrigirResposta: copa e telhado já saíram do DSM); o motor nunca olha
 *   a copa. Com o DSM cru a árvore subiria 10–25 m no ar sobre o "morro" que a copa desenha — o defeito que o dono viu duas vezes.
 * ⚠ REPRODUTÍVEL: cada célula de 64 m sorteia com semente = hash(semente, i, j). A mesma semente dá as mesmas árvores, na ordem em que a câmera chegar às células (e a célula pode ser gerada
 *   de novo, descartada e gerada outra vez, sem mudar uma árvore).
 * ⚠ Objeto da CENA, não peça do projeto: a vegetação 3D não entra no BIM, no quantitativo nem no orçamento (mesma regra de js/infcena.js).
 *
 * Coordenadas: as do MOTOR do entorno (x leste, y norte, z cota em m). Polígonos: [[x, y], …]; linhas: { pts:[[x, y], …], larg } (larg = largura total).
 * Teste: node tools/test-infvegetacao.js
 * ===================================================================== */
(function (global) {
  "use strict";
  var VERSAO = 1;
  var CEL = 64;          // m — lado da célula de geração e de LOD
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function IG() { return global.IcarGeo || (typeof require === "function" ? (function () { try { return require("./icargeo.js"); } catch (e) { return null; } })() : null); }

  /* ------------------------------------------------------------ sorteio determinístico */
  function mix(h) { h = Math.imul(h ^ (h >>> 16), 2246822519) >>> 0; h = Math.imul(h ^ (h >>> 13), 3266489917) >>> 0; return (h ^ (h >>> 16)) >>> 0; }
  function semente3(s, i, j) { return mix((Math.imul(s | 0, 73856093) ^ Math.imul(i | 0, 19349663) ^ Math.imul(j | 0, 83492791) ^ 0x9e3779b9) >>> 0); }
  function rng(a) { return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  /* ruído de valor 2D suave (0…1) para as clareiras da mata: a mesma semente, a mesma clareira */
  function vn(s, x, y) {
    var ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
    function h(a, b) { return semente3(s, a, b) / 4294967296; }
    fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    return h(ix, iy) * (1 - fx) * (1 - fy) + h(ix + 1, iy) * fx * (1 - fy) + h(ix, iy + 1) * (1 - fx) * fy + h(ix + 1, iy + 1) * fx * fy;
  }

  /* ------------------------------------------------------------ qualidade: baixa / média / alta
     TRÊS níveis de desenho (rodada 3): dFull = árvore COMPLETA (galhos + cartões de folha, sem poupar); dLeve = árvore LEVE (galhos sem os gravetos, metade dos cartões); dMedio = IMPOSTOR (8 vistas assadas do próprio modelo);
     além disso fica SÓ a foto de satélite. maxFull / maxLeve / maxMedio = teto de instâncias de cada nível (as mais próximas ficam; a fronteira ENCOLHE quando o teto estoura, a cena nunca pula árvore no meio).
     sombra = mancha de sombra sob a árvore. dPerto/maxPerto continuam como o conjunto "sólido" (completa + leve) para quem lê o estado.
     Os números saíram da MEDIÇÃO de tools/e2e-infvegetacao.js (fps e ms por quadro na placa deste PC e na máquina fraca simulada), não de palpite — ver o relatório da rodada. */
  var PERFIS = {
    baixa: { id: "baixa", nome: "Baixa", dFull: 14, dLeve: 55,  dMedio: 280, maxFull: 24,  maxLeve: 260,  maxMedio: 2500,  sombra: false, densidadeEsc: 0.6 },
    media: { id: "media", nome: "Média", dFull: 24, dLeve: 85,  dMedio: 520, maxFull: 70,  maxLeve: 700,  maxMedio: 9000,  sombra: true,  densidadeEsc: 0.85 },
    alta:  { id: "alta",  nome: "Alta",  dFull: 38, dLeve: 130, dMedio: 850, maxFull: 160, maxLeve: 1300, maxMedio: 22000, sombra: true,  densidadeEsc: 1.0 }
  };
  Object.keys(PERFIS).forEach(function (k) { var p = PERFIS[k]; p.dPerto = p.dLeve; p.maxPerto = p.maxFull + p.maxLeve; });
  function perfil(nome) { return PERFIS[nome] || PERFIS.media; }
  /* 0 = completa, 1 = leve, 2 = impostor, 3 = só a foto (distância em m; a câmera aérea alta enxerga tudo pela mesma regra) */
  function lod(p, d) { return d < p.dFull ? 0 : (d < p.dLeve ? 1 : (d < p.dMedio ? 2 : 3)); }

  /* ------------------------------------------------------------ espécies do Triângulo Mineiro (índice = o da malha em js/infarvoresmodelo.js: a ORDEM não muda)
     h = altura natural em metros [mín, máx] (escala com alturaMedia/12); rn = raio de copa NORMALIZADO da malha (js/infarvoresmodelo.js: R; a cena escala por r/(rn + 0,05), então r = h·(rn + 0,05)
     faz a copa do modelo cair exatamente no raio que o motor decidiu — o teste confere rn contra a malha de verdade).
     ⚠ NÃO é botânica de herbário, é a silhueta/porte que se vê da estrada: pequi (Caryocar brasiliense) baixo e esgalhado; ipê-amarelo (Handroanthus) de copa aberta, sem folha na seca; jatobá-do-cerrado
     (Hymenaea stignocarpa) alto e largo; mata de galeria (copa densa e alta, ao longo d'água); eucalipto (talhão plantado, tronco reto e liso); cerrado (arbusto/árvore baixa tortuosa, o sentido restrito). */
  var ESPECIES = [
    { id: "pequi",     nome: "Pequi",              h: [5.5, 10.5], rn: 0.433 },
    { id: "ipe",       nome: "Ipê-amarelo",        h: [7.0, 13.0], rn: 0.508 },
    { id: "jatoba",    nome: "Jatobá",             h: [13.0, 21.0], rn: 0.483 },
    { id: "galeria",   nome: "Mata de galeria",    h: [14.0, 24.0], rn: 0.300 },
    { id: "eucalipto", nome: "Eucalipto (talhão)", h: [20.0, 29.0], rn: 0.102 },
    { id: "cerrado",   nome: "Árvore baixa de cerrado", h: [2.6, 5.4], rn: 0.467 }
  ];
  /* a mistura por CLASSE de mata (pesos na ordem acima): cerrado espaçado e baixo; mata seca densa e alta; mata ciliar (galeria) mais alta e mais densa */
  var CLASSES = [
    { id: "cerrado", nome: "Cerrado",     mult: 0.50, piso: 0.10, alt: 1.00, pesos: [0.26, 0.15, 0.05, 0.00, 0.00, 0.54] },
    { id: "mata",    nome: "Mata seca",   mult: 1.00, piso: 0.30, alt: 1.00, pesos: [0.07, 0.22, 0.40, 0.27, 0.00, 0.04] },
    { id: "ciliar",  nome: "Mata ciliar", mult: 1.30, piso: 0.90, alt: 1.14, pesos: [0.00, 0.12, 0.22, 0.66, 0.00, 0.00] },
    { id: "talhao",  nome: "Talhão de eucalipto", mult: 1.00, piso: 1.00, alt: 1.00, pesos: [0, 0, 0, 0, 1, 0] }
  ];
  var SUB_BOSQUE = 0.55;   // fração do sub-bosque da mata ciliar (árvore menor entre as do dossel) em relação à passada principal
  var FAIXA_CILIAR = 38;   // m — da margem para fora (a APP de córrego/rio de pequeno porte é de 30 m: Código Florestal, art. 4º; a mata de galeria real passa disso)
  function sorteiaEspecie(u, cls) { var P = CLASSES[cls].pesos, a = 0, i; for (i = 0; i < P.length; i++) { a += P[i]; if (u < a) return i; } for (i = P.length - 1; i >= 0; i--) if (P[i] > 0) return i; return 0; }

  /* ------------------------------------------------------------ geometria plana */
  function dentroPoli(P, x, y) {
    var c = false, i, j;
    for (i = 0, j = P.length - 1; i < P.length; j = i++) if (((P[i][1] > y) !== (P[j][1] > y)) && (x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0])) c = !c;
    return c;
  }
  function distSeg(px, py, a, b) {
    var dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy, t = l2 > 0 ? clamp(((px - a[0]) * dx + (py - a[1]) * dy) / l2, 0, 1) : 0, qx = a[0] + t * dx, qy = a[1] + t * dy;
    return Math.sqrt((px - qx) * (px - qx) + (py - qy) * (py - qy));
  }
  function distBorda(P, x, y) { var m = Infinity, i; for (i = 0; i < P.length; i++) { var d = distSeg(x, y, P[i], P[(i + 1) % P.length]); if (d < m) m = d; } return m; }
  function pts2(v) { return arr(v).map(function (p) { return Array.isArray(p) ? [num(p[0], 0), num(p[1], 0)] : [num(p && p.x, 0), num(p && (p.y != null ? p.y : p.z), 0)]; }); }
  function caixa(P, m) { var x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, i; for (i = 0; i < P.length; i++) { if (P[i][0] < x0) x0 = P[i][0]; if (P[i][0] > x1) x1 = P[i][0]; if (P[i][1] < y0) y0 = P[i][1]; if (P[i][1] > y1) y1 = P[i][1]; } return { x0: x0 - m, x1: x1 + m, y0: y0 - m, y1: y1 + m }; }

  /* ------------------------------------------------------------ índice de formas (polígonos e linhas) por grade de 32 m: consulta por ponto sem varrer tudo */
  var GRADE = 32;
  function indice(formas) {
    var H = {}, i;
    function poe(k, i2) { (H[k] || (H[k] = [])).push(i2); }
    formas.forEach(function (f, k) {
      var c = f.cx, a, b;
      for (a = Math.floor(c.x0 / GRADE); a <= Math.floor(c.x1 / GRADE); a++) for (b = Math.floor(c.y0 / GRADE); b <= Math.floor(c.y1 / GRADE); b++) poe(a + "," + b, k);
    });
    return { H: H, formas: formas, perto: function (x, y) { return H[Math.floor(x / GRADE) + "," + Math.floor(y / GRADE)] || []; } };
  }
  /* poligonos: [{ pts, folga }] — o ponto é barrado dentro OU a menos de `folga` da borda; linhas: [{ pts, larg }] — barrado a menos de larg/2 + folga do eixo */
  function montarExclusao(ex) {
    ex = ex || {};
    var formas = [];
    arr(ex.poligonos).forEach(function (p) { var P = pts2(p && p.pts ? p.pts : p); if (P.length >= 3) formas.push({ t: "p", P: P, folga: num(p && p.folga, 1.2), cx: caixa(P, num(p && p.folga, 1.2) + 1), rot: (p && p.rot) || "" }); });
    arr(ex.linhas).forEach(function (l) { var P = pts2(l && l.pts); if (P.length >= 2) { var raio = num(l.larg, 6) / 2 + num(l.folga, 1.2); formas.push({ t: "l", P: P, raio: raio, cx: caixa(P, raio + 1), rot: l.rot || "" }); } });
    var ind = indice(formas);
    /* devolve o rótulo do que barra (via, lote, edificação, água…) ou "" — o teste usa o rótulo; folgaExtra = raio da copa (a copa não pode cobrir a pista) */
    function barra(x, y, folgaExtra) {
      var lst = ind.perto(x, y), i, fe = folgaExtra || 0;
      for (i = 0; i < lst.length; i++) {
        var f = formas[lst[i]], c = f.cx;
        if (x < c.x0 - fe || x > c.x1 + fe || y < c.y0 - fe || y > c.y1 + fe) continue;
        if (f.t === "p") { if (dentroPoli(f.P, x, y) || distBorda(f.P, x, y) < f.folga + fe) return f.rot || "poligono"; }
        else { var m = Infinity, k; for (k = 0; k + 1 < f.P.length; k++) { var d = distSeg(x, y, f.P[k], f.P[k + 1]); if (d < m) m = d; } if (m < f.raio + fe) return f.rot || "linha"; }
      }
      return "";
    }
    return { barra: barra, n: formas.length };
  }

  /* ------------------------------------------------------------ máscara da WorldCover (raster de 10 m, 2 bits por pixel) */
  function b64Bytes(s) {
    if (typeof atob === "function") { var bin = atob(s), u = new Uint8Array(bin.length), i; for (i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
    var b = Buffer.from(s, "base64"); return new Uint8Array(b.buffer, b.byteOffset, b.length);
  }
  /* r = mata.raster10m do servidor; geo = { lat, lon, norte, x0, y0 } do entorno. Devolve { classe(x, y), nArvore, nConstruido, pixelM } ou null.
     classe: 0 = outra, 1 = árvore (classe 10), 2 = área construída (classe 50); fora do raster = 0 (nunca inventa árvore onde a máscara não chegou). */
  function mascaraDeRaster(r, geo) {
    var G = IG(); if (!r || !r.b64 || !(r.nc > 0) || !(r.nl > 0) || !G || !geo) return null;
    var by = b64Bytes(r.b64), n = r.nc * r.nl; if (by.length < Math.ceil(n / 4)) return null;
    var nA = 0, nC = 0, i;
    for (i = 0; i < n; i++) { var v = (by[i >> 2] >> ((i & 3) * 2)) & 3; if (v === 1) nA++; else if (v === 2) nC++; }
    function classe(x, y) {
      var ll = G.deMotor(geo, x, y), c = Math.floor((ll.lon - r.oeste) / r.dLon), l = Math.floor((r.norte - ll.lat) / r.dLat);
      if (c < 0 || l < 0 || c >= r.nc || l >= r.nl) return 0;
      var k = l * r.nc + c; return (by[k >> 2] >> ((k & 3) * 2)) & 3;
    }
    return { classe: classe, nArvore: nA, nConstruido: nC, nl: r.nl, nc: r.nc, pixelM: Math.round(r.dLon * 111320 * Math.cos(r.norte * Math.PI / 180) * 10) / 10 };
  }

  /* ------------------------------------------------------------ o motor
     opc = { semente, densidade (árv/ha na mata cheia, padrão 140), densidade50 (relativa, 0…1, padrão 0), alturaMedia (m, padrão 12), variacao (0…1, padrão 0,35), tamanho (escala da copa, padrão 1),
             mascara: fn(x, y)→0|1|2 | null, marcar: [polígonos], desmarcar: [polígonos], excluir: { poligonos, linhas }, area: { xmin, xmax, ymin, ymax }, cota: fn(x, y)→z,
             agua: { linhas: [{ pts, larg, plantar }], poligonos: [{ pts }|pts] } — rios, córregos, canais e espelhos d'água (OSM, relevo e os desenhados à mão): nada nasce dentro nem na faixa de terra da margem, e a
                   mata ciliar (galeria) é mais densa e mais alta até FAIXA_CILIAR da margem; `plantar:true` (rio DESENHADO pela pessoa) planta uma faixa de mata ciliar mesmo onde a WorldCover não marcou;
             talhoes: [polígonos] — talhão de eucalipto: fileiras regulares, mesma altura (nasce SÓ nesses polígonos) }
     ⚠ sem `cota` o motor não planta (árvore sem chão é árvore no ar). */
  function novo(opc) {
    opc = opc || {};
    var sem = (opc.semente | 0) || 20261206, dens = clamp(num(opc.densidade, 140), 5, 900), d50 = clamp(num(opc.densidade50, 0), 0, 1), hMed = clamp(num(opc.alturaMedia, 12), 3, 40),
      vari = clamp(num(opc.variacao, 0.35), 0, 0.8), tam = clamp(num(opc.tamanho, 1), 0.4, 2.5), cota = typeof opc.cota === "function" ? opc.cota : null, masc = typeof opc.mascara === "function" ? opc.mascara : null;
    var hEsc = hMed / 12;
    var area = opc.area && fin(opc.area.xmin) ? opc.area : null;
    var marcar = arr(opc.marcar).map(pts2).filter(function (P) { return P.length >= 3; }), desm = arr(opc.desmarcar).map(pts2).filter(function (P) { return P.length >= 3; });
    var marcarCx = marcar.map(function (P) { return caixa(P, 0); }), desmCx = desm.map(function (P) { return caixa(P, 0); });
    /* a água entra na exclusão com folga de 2,6 m (a faixa de terra/areia da margem que o rio desenha) e, à parte, no índice da mata ciliar */
    var ag = opc.agua || {}, exc = opc.excluir || {};
    var aguaLin = arr(ag.linhas).map(function (l) { return { pts: pts2(l && l.pts), larg: num(l && l.larg, 3), plantar: !!(l && l.plantar) }; }).filter(function (l) { return l.pts.length >= 2; });
    var aguaPol = arr(ag.poligonos).map(function (p) { return pts2(p && p.pts ? p.pts : p); }).filter(function (P) { return P.length >= 3; });
    var ex = montarExclusao({
      poligonos: arr(exc.poligonos).concat(aguaPol.map(function (P) { return { pts: P, folga: 2.6, rot: "água" }; })),
      linhas: arr(exc.linhas).concat(aguaLin.map(function (l) { return { pts: l.pts, larg: l.larg, folga: 2.6, rot: "água" }; }))
    });
    var aguaFormas = [];
    aguaLin.forEach(function (l) { aguaFormas.push({ t: "l", P: l.pts, larg: l.larg, plantar: l.plantar, cx: caixa(l.pts, FAIXA_CILIAR + l.larg) }); });
    aguaPol.forEach(function (P) { aguaFormas.push({ t: "p", P: P, plantar: false, cx: caixa(P, FAIXA_CILIAR + 2) }); });
    var aguaInd = indice(aguaFormas);
    /* distância até a BORDA da água mais próxima (m; 0 = dentro) e até a borda de rio desenhado à mão; Infinity se nada perto */
    function dAgua(x, y, soPlantar) {
      var lst = aguaInd.perto(x, y), m = Infinity, i;
      for (i = 0; i < lst.length; i++) {
        var f = aguaFormas[lst[i]], c = f.cx; if (soPlantar && !f.plantar) continue;
        if (x < c.x0 || x > c.x1 || y < c.y0 || y > c.y1) continue;
        var d;
        if (f.t === "p") d = dentroPoli(f.P, x, y) ? 0 : distBorda(f.P, x, y);
        else { d = Infinity; var k; for (k = 0; k + 1 < f.P.length; k++) { var dd = distSeg(x, y, f.P[k], f.P[k + 1]); if (dd < d) d = dd; } d = Math.max(0, d - f.larg / 2); }
        if (d < m) m = d;
      }
      return m;
    }
    /* talhões de eucalipto: o rótulo "talhão" vem do mapa (species=eucalyptus) ou da pessoa; fileiras alinhadas com a primeira aresta */
    var talh = arr(opc.talhoes).map(pts2).filter(function (P) { return P.length >= 3; }).map(function (P) {
      var a = Math.atan2(P[1][1] - P[0][1], P[1][0] - P[0][0]); return { P: P, cx: caixa(P, 0), c: Math.cos(a), s: Math.sin(a), o: P[0] };
    });
    var talhP = talh.map(function (t) { return t.P; }), talhCx = talh.map(function (t) { return t.cx; });
    var SX = 4.6, SY = 3.4;   // m — espaçamento entre fileiras e entre plantas do talhão (~640 árvores/ha)
    /* aceitação média da amostragem (clareiras): a malha leva em conta, para a densidade média ficar a pedida */
    var ACEITA = 0.78, passo = Math.sqrt(10000 / (dens / ACEITA)), nLado = Math.max(1, Math.round(CEL / passo)), pa = CEL / nLado;
    function emPoligonos(L, Cx, x, y) { var i; for (i = 0; i < L.length; i++) { var c = Cx[i]; if (x >= c.x0 && x <= c.x1 && y >= c.y0 && y <= c.y1 && dentroPoli(L[i], x, y)) return true; } return false; }
    /* de onde vem a vida neste ponto: 0 nada, 1 mata, 2 área construída; `fonte` diz qual (para o teste e para o recado) */
    function fonteDe(x, y) {
      if (emPoligonos(desm, desmCx, x, y)) return { rel: 0, fonte: "desmarcada" };
      if (emPoligonos(marcar, marcarCx, x, y)) return { rel: 1, fonte: "marcada" };
      var c = masc ? masc(x, y) : 0;
      if (c === 1) return { rel: 1, fonte: "worldcover" };
      if (c === 2 && d50 > 0) return { rel: d50, fonte: "construida" };
      if (aguaFormas.length && dAgua(x, y, true) < 22) return { rel: 0.78, fonte: "ciliar-desenhada" };   // rio que a pessoa desenhou: ela quer mata de beira de rio ali
      return { rel: 0, fonte: "" };
    }
    /* a classe da mata neste ponto: 0 cerrado, 1 mata seca, 2 mata ciliar (3 = talhão, que não passa por aqui). A mancha grande (260 m) decide mata × cerrado: é a "paisagem", não a árvore */
    function classeDe(x, y) {
      if (aguaFormas.length && dAgua(x, y, false) < FAIXA_CILIAR) return 2;
      return vn(sem + 7, x / 260, y / 260) > 0.55 ? 1 : 0;
    }
    /* a árvore nasce AQUI? (permitido, motivo) — a mesma regra de `celula`, exposta para o teste e para a ferramenta que mostra o porquê */
    function ondeNasce(x, y, raioCopa) {
      var f = fonteDe(x, y);
      if (f.rel <= 0) return { ok: false, motivo: f.fonte === "desmarcada" ? "desmarcada" : "fora da mata" };
      if (area && (x < area.xmin || x > area.xmax || y < area.ymin || y > area.ymax)) return { ok: false, motivo: "fora da área" };
      var b = ex.barra(x, y, raioCopa || 0); if (b) return { ok: false, motivo: b };
      return { ok: true, motivo: f.fonte };
    }
    function empurra(out, x, y, z, h, r, esp, tom, yaw, cls) { out.x.push(x); out.y.push(y); out.z.push(z); out.h.push(h); out.r.push(r); out.esp.push(esp); out.tom.push(tom); out.yaw.push(yaw); out.cls.push(cls); out.n++; }
    function raioDe(h, e, uy2) { return clamp(h * (ESPECIES[e].rn + 0.05) * (0.92 + 0.16 * uy2) * tam, 0.8, 16); }
    /* as árvores da célula (i, j): vetores paralelos. x, y, z (cota do relevo corrigido), h (m), r (raio da copa, m), esp (índice), tom (0…1), yaw (rad), cls (classe da mata 0…3) */
    function celula(ci, cj) {
      var out = { ci: ci, cj: cj, n: 0, x: [], y: [], z: [], h: [], r: [], esp: [], tom: [], yaw: [], cls: [] };
      if (!cota) return out;
      var rnd = rng(semente3(sem, ci, cj)), x0 = ci * CEL, y0 = cj * CEL, a, b;
      if (area && (x0 > area.xmax || x0 + CEL < area.xmin || y0 > area.ymax || y0 + CEL < area.ymin)) return out;
      for (a = 0; a < nLado; a++) for (b = 0; b < nLado; b++) {
        /* sorteios sempre na mesma ordem (sete por nó): descartar um nó não muda os outros */
        var ux = rnd(), uy = rnd(), ua = rnd(), ue = rnd(), uh = rnd(), ut = rnd(), uy2 = rnd();
        var x = x0 + (a + 0.5 + (ux - 0.5) * 0.9) * pa, y = y0 + (b + 0.5 + (uy - 0.5) * 0.9) * pa;
        var f = fonteDe(x, y); if (f.rel <= 0) continue;
        if (talh.length && emPoligonos(talhP, talhCx, x, y)) continue;   // dentro de talhão quem planta é a malha de fileiras
        var cls = classeDe(x, y), C = CLASSES[cls];
        var clar = clamp(0.30 + 1.15 * vn(sem, x / 38, y / 38), C.piso, 1);   // clareiras e adensamentos: a mata não é uma grade (a ciliar quase não tem clareira)
        if (ua > Math.min(1, f.rel * C.mult * clar)) continue;
        if (area && (x < area.xmin || x > area.xmax || y < area.ymin || y > area.ymax)) continue;
        var ei = sorteiaEspecie(ue, cls), e = ESPECIES[ei], h = hEsc * C.alt * (e.h[0] + (e.h[1] - e.h[0]) * uh) * (1 + (ut - 0.5) * 2 * vari * 0.5), r = raioDe(h, ei, uy2);
        if (ex.barra(x, y, r * 0.6)) continue;
        var z = cota(x, y); if (!fin(z)) continue;
        empurra(out, x, y, z, h, r, ei, ut, uy2 * 6.2832, cls);
      }
      /* SUB-BOSQUE da mata ciliar: uma segunda passada, deslocada meio passo, só onde a classe é ciliar — a mata de galeria fecha o dossel E tem árvore menor embaixo (a mata ciliar é a mais densa).
         Sorteio com a própria semente (sem tocar na sequência da passada principal): a mesma semente continua dando as mesmas árvores. */
      if (aguaFormas.length) {
        var rnd2 = rng(semente3(sem + 101, ci, cj));
        for (a = 0; a < nLado; a++) for (b = 0; b < nLado; b++) {
          var vx = rnd2(), vy = rnd2(), va = rnd2(), ve = rnd2(), vh = rnd2(), vt = rnd2(), vy2 = rnd2();
          var x2 = x0 + (a + 1 + (vx - 0.5) * 0.9) * pa, y2 = y0 + (b + 1 + (vy - 0.5) * 0.9) * pa;
          if (classeDe(x2, y2) !== 2) continue;
          var f2 = fonteDe(x2, y2); if (f2.rel <= 0 || (talh.length && emPoligonos(talhP, talhCx, x2, y2))) continue;
          var Cc = CLASSES[2], cl2 = clamp(0.30 + 1.15 * vn(sem, x2 / 38, y2 / 38), Cc.piso, 1);
          if (va > SUB_BOSQUE * Math.min(1, f2.rel * Cc.mult * cl2)) continue;
          if (area && (x2 < area.xmin || x2 > area.xmax || y2 < area.ymin || y2 > area.ymax)) continue;
          var ej = sorteiaEspecie(ve, 2), eb = ESPECIES[ej], hb = hEsc * 0.72 * (eb.h[0] + (eb.h[1] - eb.h[0]) * vh) * (1 + (vt - 0.5) * 2 * vari * 0.5), rb = raioDe(hb, ej, vy2);
          if (ex.barra(x2, y2, rb * 0.6)) continue;
          var zb = cota(x2, y2); if (!fin(zb)) continue;
          empurra(out, x2, y2, zb, hb, rb, ej, vt, vy2 * 6.2832, 2);
        }
      }
      /* talhões de eucalipto: malha regular alinhada com a primeira aresta do polígono (plantio de verdade é em linha), falhas esparsas de 4 % e altura quase igual (mesma idade) */
      talh.forEach(function (t, ti) {
        var c = t.cx, cx0 = Math.max(c.x0, x0), cx1 = Math.min(c.x1, x0 + CEL), cy0 = Math.max(c.y0, y0), cy1 = Math.min(c.y1, y0 + CEL); if (cx0 >= cx1 || cy0 >= cy1) return;
        var mn = Infinity, mx = -Infinity, nn = Infinity, nx = -Infinity;
        [[cx0, cy0], [cx1, cy0], [cx0, cy1], [cx1, cy1]].forEach(function (q) { var dx = q[0] - t.o[0], dy = q[1] - t.o[1], u = (dx * t.c + dy * t.s) / SX, v = (-dx * t.s + dy * t.c) / SY; if (u < mn) mn = u; if (u > mx) mx = u; if (v < nn) nn = v; if (v > nx) nx = v; });
        var m, n;
        for (m = Math.floor(mn) - 1; m <= Math.ceil(mx) + 1; m++) for (n = Math.floor(nn) - 1; n <= Math.ceil(nx) + 1; n++) {
          var hs = semente3(sem + 31 + ti, m, n), h1 = (hs & 1023) / 1023, h2 = ((hs >>> 10) & 1023) / 1023, h3 = ((hs >>> 20) & 1023) / 1023;
          var lu = m * SX + (h1 - 0.5) * 0.5, lv = n * SY + (h2 - 0.5) * 0.4, x = t.o[0] + lu * t.c - lv * t.s, y = t.o[1] + lu * t.s + lv * t.c;
          if (x < x0 || x >= x0 + CEL || y < y0 || y >= y0 + CEL) continue;
          if (h3 < 0.04 || !dentroPoli(t.P, x, y) || distBorda(t.P, x, y) < 2.2) continue;
          if (emPoligonos(desm, desmCx, x, y)) continue;
          if (area && (x < area.xmin || x > area.xmax || y < area.ymin || y > area.ymax)) continue;
          var e = ESPECIES[4], h = hEsc * (e.h[0] + (e.h[1] - e.h[0]) * (0.35 + 0.3 * h1)) * (0.97 + 0.06 * h2), r = raioDe(h, 4, h3);
          if (ex.barra(x, y, r * 0.6)) continue;
          var z = cota(x, y); if (!fin(z)) continue;
          empurra(out, x, y, z, h, r, 4, h2, h1 * 6.2832, 3);
        }
      });
      return out;
    }
    /* índices das células que tocam o círculo (cx, cy, R) */
    function celulasEm(cx, cy, R) {
      var l = [], i0 = Math.floor((cx - R) / CEL), i1 = Math.floor((cx + R) / CEL), j0 = Math.floor((cy - R) / CEL), j1 = Math.floor((cy + R) / CEL), i, j;
      for (i = i0; i <= i1; i++) for (j = j0; j <= j1; j++) {
        var mx = clamp(cx, i * CEL, (i + 1) * CEL), my = clamp(cy, j * CEL, (j + 1) * CEL); if ((mx - cx) * (mx - cx) + (my - cy) * (my - cy) <= R * R) l.push([i, j]);
      }
      return l;
    }
    /* tudo de uma vez (teste e cenas pequenas): todas as células da área, com teto */
    function tudo(a2, teto) {
      var A = a2 || area; if (!A) return [];
      var out = [], i, j, c, k;
      for (i = Math.floor(A.xmin / CEL); i <= Math.floor(A.xmax / CEL); i++) for (j = Math.floor(A.ymin / CEL); j <= Math.floor(A.ymax / CEL); j++) {
        c = celula(i, j);
        for (k = 0; k < c.n; k++) { out.push({ x: c.x[k], y: c.y[k], z: c.z[k], h: c.h[k], r: c.r[k], esp: c.esp[k], tom: c.tom[k], yaw: c.yaw[k], cls: c.cls[k] }); if (teto && out.length >= teto) return out; }
      }
      return out;
    }
    return { celula: celula, celulasEm: celulasEm, tudo: tudo, ondeNasce: ondeNasce, fonteDe: fonteDe, classeDe: classeDe, dAgua: dAgua, passo: pa, CEL: CEL, semente: sem, densidade: dens, nExcluidas: ex.n, nAgua: aguaFormas.length, nTalhoes: talh.length,
      config: { densidade: dens, densidade50: d50, alturaMedia: hMed, variacao: vari, tamanho: tam, semente: sem } };
  }

  /* ------------------------------------------------------------ o que o MAPA (OpenStreetMap) diz que NÃO é mata
     resp = a resposta do /ia/geo/entorno ({ elementos:[{ tags, g:[[lat, lon]…] }] }); geo como em mascaraDeRaster. Devolve
     { poligonos, linhas (para montarExclusao), matas (polígonos [x, y] de natural=wood / landuse=forest, para `marcar`), lagos (polígonos d'água fechados, para a lâmina 3D), nPredios, nVias, nAgua, nMatas }.
     ⚠ a largura da via vem da tag width; sem ela, de uma tabela por classe — rua de 6 m tira a árvore a 3 m do eixo MAIS a folga, não a 1 m. */
  var LARG_VIA = { motorway: 14, trunk: 12, primary: 10, secondary: 8.5, tertiary: 7.5, unclassified: 6, residential: 6.5, living_street: 5, service: 4, track: 3.5, path: 1.5, footway: 1.5, cycleway: 2, pedestrian: 4, steps: 1.5 };
  /* ⚠ PREMISSA (rodada 3): sem a tag `width`, o rio mede 8 m, o córrego 2 m e o canal 5 m (valores de projeto, não medição: o rio Douradinho e os córregos do Triângulo variam de 1,5 a 12 m). A pessoa corrige
     desenhando o curso com a largura certa. */
  var LARG_AGUA = { river: 8, canal: 5, stream: 2, brook: 2, drain: 1.5, ditch: 1.5 };
  /* ⚠ PREMISSA (rodada 4): no OSM do Triângulo Mineiro os rios saem etiquetados waterway=stream (o rio Douradinho, o rio das Pedras: `waterway=stream`, sem width). Sem width, o NOME manda: "Rio …" 8 m,
     "Ribeirão …" 4 m; "Córrego …" e o que não tem nome ficam com a largura da tabela acima. A tag width, quando existe, vale sempre. */
  function largDeAgua(t) {
    var w = num(String(t.width || "").replace(/[^0-9.,]/g, ""), 0); if (w > 0) return w;
    var base = LARG_AGUA[t.waterway], nome = String(t.name || "");
    if ((t.waterway === "stream" || t.waterway === "brook") && /^\s*rio(\s|$)/i.test(nome)) return LARG_AGUA.river;
    if ((t.waterway === "stream" || t.waterway === "brook") && /^\s*ribeir[aã]o(\s|$)/i.test(nome)) return 4;
    return base;
  }
  var NOME_AGUA = { river: "rio", canal: "canal", stream: "córrego", brook: "córrego", drain: "dreno", ditch: "vala" };
  function exclusaoDeOsm(resp, geo) {
    var G = IG(), out = { poligonos: [], linhas: [], matas: [], lagos: [], rios: [], riosPoligonos: [], talhoes: [], nPredios: 0, nVias: 0, nAgua: 0, nMatas: 0, nRios: 0, nTalhoes: 0 };
    if (!G || !geo || !resp) return out;
    arr(resp.elementos).forEach(function (e) {
      var t = (e && e.tags) || {}, g = arr(e && e.g); if (g.length < 2) return;
      var P = g.map(function (ll) { var q = G.paraMotor(geo, +ll[0], +ll[1]); return [q.x, q.y]; });
      var fechado = g.length >= 4 && g[0][0] === g[g.length - 1][0] && g[0][1] === g[g.length - 1][1], Pf = fechado ? P.slice(0, -1) : P;
      if (t.natural === "wood" || t.landuse === "forest") {
        if (fechado) {
          out.matas.push(Pf); out.nMatas++;
          if (/eucalyp/i.test(String(t.species || "") + " " + String(t.genus || "") + " " + String(t["species:en"] || "") + " " + String(t.plant || ""))) { out.talhoes.push(Pf); out.nTalhoes++; }   // talhão só quando o mapa diz que é eucalipto
        }
        return;
      }
      if (t.building) { if (fechado) { out.poligonos.push({ pts: Pf, folga: 1.8, rot: "edificação" }); out.nPredios++; } return; }
      if (t.natural === "water" || t.waterway === "riverbank" || t.landuse === "reservoir" || t.landuse === "basin") {
        if (fechado) {
          out.poligonos.push({ pts: Pf, folga: 2, rot: "água" }); out.nAgua++;
          if (t.waterway === "riverbank" || t.water === "river" || t.water === "stream" || t.water === "canal") out.riosPoligonos.push(Pf); else out.lagos.push(Pf);   // polígono de rio vira rio; o resto é lago
        }
        return;
      }
      if (t.waterway && LARG_AGUA[t.waterway]) {
        var lg = largDeAgua(t);
        out.linhas.push({ pts: P, larg: lg, folga: 1.5, rot: "água" }); out.rios.push({ pts: P, larg: lg, tipo: NOME_AGUA[t.waterway] || "curso", nome: t.name || "", larguraDaTag: !!t.width, osm: true }); out.nAgua++; out.nRios++; return;
      }
      if (t.highway && t.highway !== "proposed") { out.linhas.push({ pts: P, larg: num(String(t.width || "").replace(/[^0-9.,]/g, ""), LARG_VIA[t.highway] || 5), folga: 1.2, rot: "via" }); out.nVias++; }
    });
    return out;
  }

  /* ------------------------------------------------------------ o que o recado e o painel dizem */
  function resumo(info) {
    info = info || {}; var p = [];
    if (info.nArvoreHa > 0) p.push(info.nArvoreHa.toFixed(1).replace(".", ",") + " ha de copa na WorldCover");
    if (info.nMatasOsm) p.push(info.nMatasOsm + " mata(s) do mapa");
    if (info.nMarcadas) p.push(info.nMarcadas + " marcada(s) por você");
    if (info.nExcluidas) p.push(info.nExcluidas + " forma(s) barrando (via, lote, edificação, água)");
    return p.length ? "Vegetação 3D nasce em: " + p.join("; ") : "Vegetação 3D: não há mata marcada nesta área (sem WorldCover, sem mata do mapa e sem marcação sua).";
  }

  var InfVegetacao = { VERSAO: VERSAO, CEL: CEL, PERFIS: PERFIS, ESPECIES: ESPECIES, perfil: perfil, lod: lod, novo: novo, mascaraDeRaster: mascaraDeRaster, montarExclusao: montarExclusao, exclusaoDeOsm: exclusaoDeOsm, largDeAgua: largDeAgua, resumo: resumo, CLASSES: CLASSES, FAIXA_CILIAR: FAIXA_CILIAR, LARG_AGUA: LARG_AGUA, rng: rng, semente3: semente3, dentroPoli: dentroPoli };
  global.InfVegetacao = InfVegetacao;
  if (typeof module !== "undefined" && module.exports) module.exports = InfVegetacao;
})(typeof window !== "undefined" ? window : this);
