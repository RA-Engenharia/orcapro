/* =====================================================================
 * arqcadplantas.js — AS FOLHAS DE PLANTA DO CADERNO EXECUTIVO (motor PURO, ES5, sem DOM, Node-testável) — Fase 2A, 20/12/2026.
 *
 *   ArqCadPlantas.planejarInicio(planejar)                 a PÁGINA INICIAL (índice · observações · legenda e símbolos)
 *   ArqCadPlantas.planejar(planejar, d, pavs)              as plantas: construir e demolir · construtiva · paginação de piso · luminotécnico · elétrico ·
 *                                                          forro · hidráulico · ar-condicionado (cada uma só quando o modelo TEM o que ela mostra)
 *   ArqCadPlantas.ehMeu(tipo) / .desenhar(c, D, p, F)      o desenho de uma folha (chamado por js/arqcaderno.js dentro de paginaDesenho)
 *   ArqCadPlantas.desenharInicio(c, D, indice, ctx)        a página inicial (página inteira, sem a coluna de notas)
 *
 * NADA É DESENHADO POR FORA DO MODELO: as folhas chamam as MESMAS plantas das pranchas (js/arqplantas.js) e põem por cima só o que o modelo dá:
 * a etiqueta do ambiente [piso | teto] · H · A · nível e o triângulo do revestimento de cada face (os códigos saem do js/bimcodacab.js, o motor que a
 * planta do BIM também usa), o quadro de revestimentos { código, especificação, área } e as legendas. O que o modelo não traz sai "informe" em VERMELHO.
 *
 * A escala é paramétrica: a maior que cabe na área que sobra depois do quadro (o desenho escreve "1 : 50" quando o caderno liga ES.escalaComEspaco).
 * Teste: node tools/test-arq-cadplantas.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function DS() { return dep("ArqDesenho", "./arqdesenho.js"); }
  function PL() { return dep("ArqPlantas", "./arqplantas.js"); }
  function QD() { return dep("ArqQuadros", "./arqquadros.js"); }
  function GEO() { return dep("ArqGeo", "./arqgeo.js"); }
  function ES() { return dep("ArqEstilo", "./arqestilo.js"); }
  function CA() { return dep("BimCodAcab", "./bimcodacab.js"); }
  function BP() { return dep("BimPaginacao", "./bimpaginacao.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function n(v) { return (typeof v === "number" && isFinite(v)) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  /* ⚠ número com zero à esquerda só até 2 dígitos e SEM cortar os maiores (revisão 20/12/2026): ("0" + k).slice(-2) guardava só os dois últimos dígitos — com 100 folhas a
     primeira saía "01/00" e a folha 100 virava "00". */
  function dois(k) { var s = String(k); return s.length < 2 ? "0" + s : s; }
  function br(v, c) { if (v == null || !isFinite(v)) return "-"; return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  function hip(x, y) { return Math.sqrt(x * x + y * y); }
  function maiusc(s) { return txt(s).toUpperCase(); }

  var VERMELHO = "#c00000";
  var COR = { cota: "#C50606", cinzasPiso: ["#D7D7D7", "#9A9A9A", "#555555"], rodape: "#FF8000", soleira: "#D0CA59", luz: "#D61B0A", fitaLed: "#E8B800", chave: "#2E8B2E", af: "#1F6FD0", aq: "#D61B0A", esgoto: "#8A8A8A", ar: "#1F6FD0" };
  var W_QUADRO = 96;           /* a coluna dos quadros à direita da planta (mm) */
  var ESCALAS = [25, 50, 75, 100, 125, 150, 200, 250, 300];   /* a série da casa: a MAIOR que cabe na área de desenho (25 a 100 nas plantas de casa) */
  var TIPOS = { "cp-inicio": 1, "cp-cd": 1, "cp-construtiva": 1, "cp-piso": 1, "cp-lumino": 1, "cp-eletrico": 1, "cp-forro": 1, "cp-hidro": 1, "cp-clima": 1 };
  var TITULO = { "cp-inicio": "ÍNDICE", "cp-cd": "PLANTA BAIXA - CONSTRUIR E DEMOLIR", "cp-construtiva": "PLANTA BAIXA - CONSTRUTIVA", "cp-piso": "PLANTA BAIXA - PAGINAÇÃO DE PISO",
    "cp-lumino": "PLANTA BAIXA - LUMINOTÉCNICO", "cp-eletrico": "MAPA DE INSTALAÇÕES ELÉTRICAS", "cp-forro": "PLANTA DE FORRO", "cp-hidro": "MAPA DE INSTALAÇÕES HIDRÁULICAS", "cp-clima": "MAPA DE AR-CONDICIONADO" };
  /* o tipo de notas da coluna da direita (js/arqpranchas.js blocosNotas) de cada folha */
  var NOTAS = { "cp-cd": "construtiva", "cp-construtiva": "construtiva", "cp-piso": "piso", "cp-lumino": "lumino", "cp-eletrico": "eletrico", "cp-forro": "forro", "cp-hidro": "hidro", "cp-clima": "clima" };

  function ehMeu(tipo) { return !!TIPOS[tipo]; }
  function tipoNotas(tipo) { return NOTAS[tipo] || "construtiva"; }

  /* ------------------------------------------------------------ o que o modelo tem (decide quais folhas saem) */
  var RE_AR = /ar.?condicionado|split|evaporadora|condensadora|cassete|fancoil/i;
  var RE_HID = /bacia|lavatorio|lavat[oó]rio|chuveiro|tanque|pia\b|torneira|ducha|vaso[ _-]?sanit|mictorio|bide|cuba/i;
  function vivos(L, pav) { return arr(L).filter(function (x) { return x && x.status !== "demolido" && (pav == null || x.pav == null || x.pav === pav); }); }
  function temParede(d, st) { return arr(d.paredes).some(function (w) { return !w.muro && w.status === st; }); }
  function ehAr(m) { return RE_AR.test(txt(m.famId) + " " + txt(m.nome) + " " + txt(m.categoria)); }
  function ehHid(m) { return RE_HID.test(txt(m.famId) + " " + txt(m.nome)); }
  function pecasInst(c, sistema, pav) {
    var est = c.estadoDepois || {}, out = [];
    arr(est.instalacoes && est.instalacoes.pecas).forEach(function (pc) { if (pc && pc.fase !== "demolido" && (sistema === "eletrica") === (pc.sistema === "eletrica")) out.push(pc); });
    return out;
  }

  /* o PLANO: a página inicial logo depois da capa */
  function planejarInicio(planejar) { planejar({ id: "cp-inicio", tipo: "cp-inicio", titulo: TITULO["cp-inicio"] }); }
  /* as plantas, uma por pavimento em que o modelo tem o conteúdo */
  /* peças hidráulicas LANÇADAS (instalações) no pavimento i: a peça tem cota absoluta, o pavimento sai da cota de piso (ArqCadPlantasInst.pavDaPeca) */
  function pecasHidDoPav(est, pavs, i) {
    var X = dep("ArqCadPlantasInst", "./arqcadplantasinst.js"); if (!X || !X.pavDaPeca) return [];
    return arr(est && est.instalacoes && est.instalacoes.pecas).filter(function (pc) { if (!pc || pc.fase === "demolido" || pc.sistema === "eletrica") return false; var r = X.pavDaPeca(pavs, pc); return !!r && r.pav === i; });
  }
  function planejar(planejar_, d, pavs, est) {
    var temDem = arr(d.paredes).some(function (w) { return w.status === "demolido"; }), temEx = temParede(d, "existente"), temNovo = temParede(d, "novo");
    function sufixo(pv) { return arr(pavs).length > 1 ? " - " + maiusc((pv && pv.nome) || "") : ""; }
    function porPav(tipo, tem) {
      arr(pavs).forEach(function (pv, i) { if (tem(i)) planejar_({ id: tipo + "-" + i, tipo: tipo, pav: i, titulo: TITULO[tipo] + sufixo(pv) }); });
    }
    function ambs(i) { return arr(d.ambientes).filter(function (a) { return a.pav === i && a.status !== "demolido"; }); }
    if (temDem || (temEx && temNovo)) porPav("cp-cd", function (i) { return arr(d.paredes).some(function (w) { return w.pav === i && !w.muro; }); });
    porPav("cp-construtiva", function (i) { return arr(d.paredes).some(function (w) { return w.pav === i && !w.muro && w.status !== "demolido"; }); });
    porPav("cp-piso", function (i) { return ambs(i).some(function (a) { return txt(a.piso).replace(/\s/g, ""); }); });
    porPav("cp-lumino", function (i) { return vivos(d.luminarias, i).length > 0; });
    porPav("cp-eletrico", function (i) { return vivos(d.eletricos, i).length > 0; });
    var XI = dep("ArqCadPlantasInst", "./arqcadplantasinst.js");
    porPav("cp-forro", function (i) { return arr(d.forros).some(function (f) { return f.status !== "demolido" && (XI && XI.pavDoForro ? XI.pavDoForro(f, d.ambientes) : (f.pav == null ? 0 : f.pav)) === i; }) || ambs(i).some(function (a) { return txt(a.forro).replace(/\s/g, ""); }); });
    /* a folha hidráulica sai com louça OU com peça hidráulica lançada no pavimento (revisão 20/12/2026: só a louça gerava a folha) */
    porPav("cp-hidro", function (i) { return vivos(d.moveis, i).some(ehHid) || pecasHidDoPav(est, d.pavimentos || pavs, i).length > 0; });
    porPav("cp-clima", function (i) { return vivos(d.moveis, i).some(ehAr); });
  }

  /* ------------------------------------------------------------ códigos de acabamento (o MESMO motor da planta do BIM) */
  function ladoDe(a, p, q, pe, vaos) {
    var L = hip(q[0] - p[0], q[1] - p[1]), area = L * pe, ux = L > 0 ? (q[0] - p[0]) / L : 0, uz = L > 0 ? (q[1] - p[1]) / L : 0, portas = 0;
    arr(vaos).forEach(function (v) {
      var dx = v.x - p[0], dz = v.z - p[1], s = dx * ux + dz * uz, dist = Math.abs(dx * uz - dz * ux);
      if (s < -0.05 || s > L + 0.05 || dist > 0.3) return;
      area -= Math.min(num(v.largura, 0), L) * Math.min(num(v.altura, pe), pe);
      if (v.tipo === "porta") portas += num(v.largura, 0);
    });
    return { tipo: "parede", x0: p[0], z0: p[1], x1: q[0], z1: q[1], comprimento: L, area: Math.max(0, area), _porta: portas };
  }
  /* o ambiente do ArqModelo → a entrada do BimCodAcab.montar (mesmos campos que a planta do BIM manda) */
  function adaptar(a, d, pavs) {
    var P = arr(a.pts), pe = num(a.pe, 0), vaos = arr(d.vaos).filter(function (v) { return v.status !== "demolido" && (v.pav == null || v.pav === a.pav); }), lados = [], per = 0, portas = 0, i;
    for (i = 0; i < P.length; i++) { var l = ladoDe(a, P[i], P[(i + 1) % P.length], pe, vaos); lados.push(l); per += l.comprimento; portas += l._porta; }
    var cota = num((arr(pavs)[a.pav] || {}).cota, 0);
    return { id: a.id, acabPiso: a.piso, acabParede: a.parede, acabForro: a.forro, acabBase: a.rodape, areaPiso: num(a.area, 0), areaTeto: num(a.area, 0), rodape: Math.max(0, per - portas),
      altura: pe, deslocBase: num(a.base, 0) - cota, contorno: P, lados: lados };
  }
  /* { r: montar de TODOS os ambientes (a numeração é global), fixos, adaptados } — uma vez por geração */
  function codigos(c) {
    if (c._cpCod) return c._cpCod;
    var B = CA(), d = c.dados, ambs = arr(c.depois && c.depois.ambientes).filter(function (a) { return a.status !== "demolido"; });
    if (!B) return (c._cpCod = { r: { porAmb: {}, quadro: [], de: function () { return ""; } }, fixos: {}, ad: [], sem: true });
    var ad = ambs.map(function (a) { return adaptar(a, d, d.pavimentos); }), r = B.montar(ad, {}), fixos = {};
    r.quadro.forEach(function (q) { fixos[q.chave] = q.codigo; });
    return (c._cpCod = { r: r, fixos: fixos, ad: ad, ambs: ambs, sem: false });
  }
  /* o quadro de UM pavimento, com os códigos globais */
  function quadroPav(c, pav) {
    var B = CA(), K = codigos(c); if (!B || K.sem) return [];
    var sub = K.ad.filter(function (x, i) { return K.ambs[i].pav === pav; });
    return B.montar(sub, { fixos: K.fixos }).quadro;
  }

  /* ------------------------------------------------------------ cotas vermelhas e escala "1 : n" só durante estas folhas */
  var MARGEM_COTAS = 18, MARGEM_LAYOUT = 40;   /* layout: as marcas de corte (círculo AA/BB) ficam a ~36 mm da parede, fora da cadeia de cotas */
  function comEstilo(fn, margem) {
    var E = ES(), c0 = E && E.corCota, e0 = E && E.escalaComEspaco;
    if (E) { E.corCota = COR.cota; E.escalaComEspaco = true; }
    /* ⚠ margem das cotas: sem muro nem lote a cadeia de cotas só precisa de 3 linhas (28 mm); os 44 mm do padrão (cadeias até as divisas)
       empurravam a planta de 8x6 m para 1:100, a 1/4 da folha. Restaurada no finally: o K é compartilhado com as outras pranchas. */
    var K0 = DS() && DS().K, m0 = K0 && K0.margemCotas, n0 = K0 && K0.norteAposEscala; if (K0) { K0.margemCotas = margem || MARGEM_COTAS; K0.norteAposEscala = true; }
    try { return fn(); } finally { if (E) { E.corCota = c0; E.escalaComEspaco = e0; } if (K0) { K0.margemCotas = m0; K0.norteAposEscala = n0; } }
  }

  /* ------------------------------------------------------------ encaixe paramétrico: a maior escala que cabe na área que sobra */
  function escalaQueCabe(cx, area, extra) {
    var mc = DS().K.margemCotas, e, i;
    for (i = 0; i < ESCALAS.length; i++) {
      e = ESCALAS[i]; var k = 1000 / e;
      if ((cx[2] - cx[0]) * k + 2 * mc + 8 <= area.w && (cx[3] - cx[1]) * k + 2 * mc + DS().K.topoPlanta + 24 + (extra || 0) <= area.h) return e;
    }
    return ESCALAS[ESCALAS.length - 1];
  }
  /* prepara c para a planta de uma folha: área reduzida (sobra a coluna dos quadros) e a escala que cabe. Devolve { area, esc, xQ, wQ, restaurar } */
  function preparar(c, o) {
    o = o || {};
    var A0 = c.A, p0 = c.plano, wQ = o.semQuadro ? 0 : (o.wQ || W_QUADRO), area = { x: A0.x, y: A0.y, w: A0.w - (wQ ? wQ + 4 : 0), h: A0.h };
    /* ⚠ a caixa é SÓ a edificação: o muro de divisa e o terreno ficam na situação e nas fachadas. Com o muro na caixa a planta de 8x6 m saía a 1:100,
       ocupando 1/4 da folha, e o muro aparecia como uma barra solta sob a planta (20/12/2026). plano.semMuros faz o ArqPlantas não desenhá-lo. */
    var AP0 = dep("ArqPranchas", "./arqpranchas.js"), cx0 = p0.caixa;
    try { if (AP0 && AP0._int && c.dados) cx0 = AP0._int.caixaPlano(c.dados, true) || p0.caixa; } catch (e) { cx0 = p0.caixa; }
    var esc = escalaQueCabe(cx0, area, o.extra), mc = DS().K.margemCotas;
    c.plano = { k: 1000 / esc, escala: esc, caixa: cx0, semMuros: true }; c.A = area;
    /* ⚠ o QUADRO fica logo à DIREITA do desenho (a referência, p09), não encostado na borda da folha: x = fim do desenho + cadeias de cota + folga, nunca além do que sobra de largura */
    var xQ = Math.min(A0.x + A0.w - wQ, A0.x + 4 + (cx0[2] - cx0[0]) * (1000 / esc) + 2 * mc + 14);
    return { area: area, esc: esc, xQ: wQ ? xQ : A0.x + A0.w, yQ: A0.y + 2, wQ: wQ, restaurar: function () { c.A = A0; c.plano = p0; } };
  }

  /* ------------------------------------------------------------ símbolos do padrão (em mm de papel) */
  /* a ETIQUETA DO AMBIENTE: NOME com traço por cima · caixa [piso | teto] · H = cm · A = m² · nível acabado.
     ⚠ ENCAIXE (21/12/2026, o HALL saiu "só o nome"): a etiqueta COMPLETA tenta caber em escalas decrescentes (100 %, 85 %, 72 %, 62 % das letras) no lugar livre mais perto do centro
     do ambiente ANTES de cair para "só o nome"; o código de piso/teto que o modelo não traz sai "informe" em VERMELHO dentro da caixa (nunca "—"). */
  function etiquetaAmbiente(D, M, a, cod) {
    var d = DS(), AP = dep("AcoPranchas", "./acopranchas.js"), tH = "H = " + (cod && cod.h ? cod.h : "-") + "cm", tA = "A = " + (cod && cod.a ? cod.a : br(a.area, 2)) + " m\u00b2", nome = maiusc(a.nome);
    var b = a.bbox, P0 = M.P(b[0], b[1]), P1 = M.P(b[2], b[3]), area = [P0[0] + 0.6, P0[1] + 0.6, P1[0] - 0.6, P1[1] - 0.6], pref = M.P(a.cx, a.cz), wA = area[2] - area[0], hA = area[3] - area[1];
    var fs0 = [1, 0.85, 0.72, 0.62], fi, cc = null, g = null;
    for (fi = 0; fi < fs0.length && !cc; fi++) {
      var f = fs0[fi], h1 = 2.4 * f, h2 = 1.9 * f, rh = 3.3 * f;
      var wb = Math.max(17 * f, d.largTexto(tH, h2) + 3 * f, d.largTexto(tA, h2) + 3 * f), ls = AP.quebrar(nome, h1, Math.max(wb, Math.min(wA - 1, 60))), wn = 0;
      ls.forEach(function (l) { wn = Math.max(wn, d.largTexto(l, h1)); });
      var hNome = 1.2 * f + ls.length * (h1 + 0.8 * f), wBloco = Math.max(wb, wn + 1) + 1, hBloco = hNome + 1.2 * f + 3 * rh + 3.4 * f + 1.4 * f;
      cc = (wA >= wBloco && hA >= hBloco) ? D.procura(pref, wBloco, hBloco, area, { passo: 1.0, folga: 0.5 * f }) : null;
      if (cc) g = { f: f, h1: h1, h2: h2, rh: rh, wb: wb, ls: ls, hNome: hNome, hBloco: hBloco };
    }
    if (!cc) {   /* sem lugar para o bloco: só o NOME, em letra cada vez menor, e só onde há lugar LIVRE (nunca por cima de outro desenho) */
      for (var hh = 2.4; hh >= 1.6; hh -= 0.4) {
        var ln2 = AP.quebrar(nome, hh, Math.max(10, wA - 1)), w2 = 0; ln2.forEach(function (l) { w2 = Math.max(w2, d.largTexto(l, hh)); });
        var h3 = ln2.length * (hh + 0.6) + 0.6, c2 = (wA >= w2 + 0.6 && hA >= h3) ? D.procura(pref, w2 + 0.6, h3, area, { passo: 0.8, folga: 0.3 }) : null;
        if (c2) { ln2.forEach(function (l, j) { D.texto(c2[0], c2[1] - h3 / 2 + 0.6 + hh + j * (hh + 0.6) - hh * 0.2, l, hh, { al: "C" }); }); return false; }
      }
      return null;
    }
    var x = cc[0], yTop = cc[1] - g.hBloco / 2, x0 = x - g.wb / 2, yc, rh2 = g.rh, wb2 = g.wb;
    g.ls.forEach(function (l, j) { D.texto(x, yTop + 1.2 * g.f + g.h1 + j * (g.h1 + 0.8 * g.f), l, g.h1, { al: "C" }); });
    var yN1 = yTop + 1.2 * g.f + g.h1; D.linha(x - d.largTexto(g.ls[0], g.h1) / 2, yN1 - g.h1 * 0.98, x + d.largTexto(g.ls[0], g.h1) / 2, yN1 - g.h1 * 0.98, "ARQ-FINA");
    yc = yTop + g.hNome + 1.2 * g.f;
    D.ret(x0, yc, wb2, 3 * rh2, "ARQ-FINA"); D.linha(x0, yc + rh2, x0 + wb2, yc + rh2, "ARQ-FINA"); D.linha(x0, yc + 2 * rh2, x0 + wb2, yc + 2 * rh2, "ARQ-FINA"); D.linha(x, yc, x, yc + rh2, "ARQ-FINA");
    function celula(cx0, t) {
      var vazio = !t, tt = vazio ? "informe" : t, hh2 = vazio ? Math.min(g.h2, 1.4 * g.f + 0.2) : g.h2;
      while (hh2 > 1.0 && d.largTexto(tt, hh2) > wb2 / 2 - 0.8) hh2 -= 0.1;
      D.texto(cx0, yc + rh2 / 2, tt, hh2, { al: "C", meio: true, cor: vazio ? VERMELHO : null });
    }
    celula(x - wb2 / 4, cod && cod.piso ? cod.piso : ""); celula(x + wb2 / 4, cod && cod.teto ? cod.teto : "");
    D.texto(x, yc + 1.5 * rh2, tH, g.h2, { al: "C", meio: true }); D.texto(x, yc + 2.5 * rh2, tA, g.h2, { al: "C", meio: true });
    simboloNivel(D, x - 5 * g.f, yc + 3 * rh2 + 3.2 * g.f, 1.4 * g.f, cod && cod.nivel ? cod.nivel : "0.00", g.f);
    return true;
  }
  /* o NÍVEL ACABADO em planta: círculo com os quadrantes opostos pretos, traço e a cota */
  function simboloNivel(D, cx, cy, r, valor, f) {
    f = f || 1;
    D.circ(cx, cy, r, "ARQ-FINA");
    D.add('<path d="M' + n(cx) + " " + n(cy) + "L" + n(cx + r) + " " + n(cy) + "A" + n(r) + " " + n(r) + " 0 0 0 " + n(cx) + " " + n(cy - r) + "ZM" + n(cx) + " " + n(cy) + "L" + n(cx - r) + " " + n(cy) + "A" + n(r) + " " + n(r) + " 0 0 0 " + n(cx) + " " + n(cy + r) + 'Z" fill="#111" stroke="none"/>');
    D.linha(cx + r * 1.3, cy, cx + r * 1.3 + 9 * f, cy, "ARQ-FINA");
    D.texto(cx + r * 1.3 + 0.8, cy - 0.5, valor, 1.6 * f, {});
  }
  /* o INDICADOR DE VISTA da planta (a referência): losango PRETO com círculo BRANCO no meio e os números 1, 2, 3 e 4 nas quatro pontas (1 em cima, 2 à direita, 3 embaixo, 4 à esquerda).
     (cx, cy) = centro; r = meia diagonal do losango. Devolve a CAIXA que ocupa (losango + números) para o encaixe. Com `num` (ex.: "403") o número da prancha vai dentro do círculo (planta de detalhe). */
  function simboloVista(D, cx, cy, r, num) {
    var h = Math.max(1.5, r * 0.62), off = r + h * 0.62 + 0.5;
    D.cheio([[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]], "#000");
    D.add('<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r * 0.58) + '" fill="#fff" stroke="none"/>');
    if (num) D.texto(cx, cy, num, Math.min(r * 0.7, 1.9), { al: "C", meio: true, semCaixa: true });
    D.texto(cx, cy - off, "1", h, { al: "C", meio: true }); D.texto(cx + off, cy, "2", h, { al: "C", meio: true });
    D.texto(cx, cy + off, "3", h, { al: "C", meio: true }); D.texto(cx - off, cy, "4", h, { al: "C", meio: true });
    return [cx - off - h, cy - off - h, cx + off + h, cy + off + h];
  }
  /* o NÍVEL ACABADO EM CORTE / VISTA: o mesmo círculo de quadrantes, a linha com a cota em cima e uma seta cheia para baixo sobre o piso */
  function simboloNivelCorte(D, cx, cy, r, valor) {
    D.circ(cx, cy, r, "ARQ-FINA");
    D.add('<path d="M' + n(cx) + " " + n(cy) + "L" + n(cx + r) + " " + n(cy) + "A" + n(r) + " " + n(r) + " 0 0 0 " + n(cx) + " " + n(cy - r) + "ZM" + n(cx) + " " + n(cy) + "L" + n(cx - r) + " " + n(cy) + "A" + n(r) + " " + n(r) + " 0 0 0 " + n(cx) + " " + n(cy + r) + 'Z" fill="#111" stroke="none"/>');
    D.linha(cx + r * 1.3, cy, cx + r * 1.3 + 14, cy, "ARQ-FINA"); D.texto(cx + r * 1.3 + 1, cy - 0.7, valor, 1.8, {});
    D.linha(cx, cy + r, cx, cy + r + 6, "ARQ-FINA"); D.cheio([[cx - 1.3, cy + r + 4.4], [cx + 1.3, cy + r + 4.4], [cx, cy + r + 6.4]], "#000"); D.linha(cx - 2.2, cy + r + 6.6, cx + 2.2, cy + r + 6.6, "ARQ-FINA");
  }

  /* o TRIÂNGULO DO REVESTIMENTO: ponta para o ambiente, base encostada na face, o código dentro; desliza pela face até achar lugar livre */
  function trianguloAcab(D, M, t) {
    var P = M.P(t.x, t.y), nx = t.nx, ny = t.ny, tx = -ny, ty = nx, w = 6.2, h = 5.4, g = 0.5, passo = 1.2, lim = Math.max(0, (num(t.len, 0) * M.k) / 2 - w / 2), k, sg, ok = false, ox = 0;
    function cantos(o) { var bx = P[0] + tx * o, by = P[1] + ty * o; return [[bx - tx * w / 2 + nx * g, by - ty * w / 2 + ny * g], [bx + tx * w / 2 + nx * g, by + ty * w / 2 + ny * g], [bx + nx * (g + h), by + ny * (g + h)]]; }
    function caixa(o) { var q = cantos(o), xs = q.map(function (p) { return p[0]; }), ys = q.map(function (p) { return p[1]; }); return [Math.min.apply(null, xs), Math.min.apply(null, ys), Math.max.apply(null, xs), Math.max.apply(null, ys)]; }
    if (D.livre(caixa(0), 0.3)) ok = true;
    for (k = 1; k * passo <= lim && !ok; k++) for (sg = -1; sg <= 1 && !ok; sg += 2) if (D.livre(caixa(sg * k * passo), 0.3)) { ox = sg * k * passo; ok = true; }
    if (!ok) return false;
    var q = cantos(ox), cx = (q[0][0] + q[1][0]) / 2 + nx * h * 0.36, cy = (q[0][1] + q[1][1]) / 2 + ny * h * 0.36;
    D.cheio(q, "#fff"); D.poli(q, "ARQ-FINA", true);
    D.texto(cx, cy, t.cod, 1.5, { al: "C", meio: true, semCaixa: true });
    return true;
  }
  /* as etiquetas e os triângulos de todos os ambientes do pavimento */
  function marcarAmbientes(c, D, M, pav, o) {
    o = o || {};
    var K = codigos(c), semLugar = [];
    if (K.sem) { c.avisos.push("Folha " + (c.def && c.def.numero) + ": o motor de códigos de acabamento (js/bimcodacab.js) não carregou: sem etiquetas nem triângulos."); return; }
    var ambs = K.ambs.filter(function (a) { return a.pav === pav; });
    ambs.forEach(function (a) { var r = etiquetaAmbiente(D, M, a, K.r.porAmb[a.id]); if (r === null) semLugar.push(a.nome + " (nome)"); else if (r === false) semLugar.push(a.nome + " (só o nome)"); });
    if (!o.semTriangulos) ambs.forEach(function (a) { arr((K.r.porAmb[a.id] || {}).triangulos).forEach(function (t) { if (!trianguloAcab(D, M, t)) semLugar.push(a.nome + " " + t.cod); }); });
    if (semLugar.length) c.avisos.push("Folha " + (c.def && c.def.numero) + ": sem lugar livre para a etiqueta completa ou o triângulo de: " + semLugar.join(", ") + ".");
  }

  /* ------------------------------------------------------------ quadros */
  function areaTxt(q) { return br(q.area, 2) + (q.un === "m" ? " m" : " m²"); }
  /* QUADRO DE REVESTIMENTOS: CÓDIGO | ESPECIFICAÇÃO | ÁREA */
  function quadroRevestimentos(D, x, y, w, quadro, titulo) {
    var L = arr(quadro).map(function (q) { return [q.codigo, maiusc(q.especificacao), areaTxt(q)]; });
    if (!L.length) L = [[{ t: "informe", cor: VERMELHO }, { t: "o modelo não traz acabamento nos ambientes", cor: VERMELHO }, ""]];
    return QD().tabela(D, x, y, w, titulo || "QUADRO DE REVESTIMENTOS", [{ t: "CÓDIGO", f: 1.15 }, { t: "ESPECIFICAÇÃO", f: 3.4, al: "E" }, { t: "ÁREA", f: 1.5, al: "D" }], L);
  }
  function notaAbaixo(c, D, x, y, w, linhas, cor) {
    var T = D.E.T, AP = dep("AcoPranchas", "./acopranchas.js"), A = c.A0 || c.A, yy = y;
    linhas.forEach(function (t0) { AP.quebrar(t0, T.nota, w).forEach(function (ln) { if (yy < A.y + A.h - 1) { D.texto(x, yy + T.nota * 0.8, ln, T.nota, { cor: cor || null }); yy += T.nota * 1.45; } }); });
    return yy;
  }

  /* ------------------------------------------------------------ cada folha */
  /* a planta base de uma folha de pavimento. o = { modo, esquadrias, cotas } → { res, prep } */
  function plantaBase(c, D, p, o) {
    var prep = preparar(c, o), res, dep0 = c.depois;
    c.def = c.def || {}; c.D = D;
    /* o.rotulosDepois: a folha põe os SEUS símbolos antes dos nomes dos ambientes (o nome é que desvia deles, não o contrário) */
    if (o.rotulosDepois) { var cp = {}; Object.keys(dep0).forEach(function (k) { cp[k] = dep0[k]; }); cp.ambientes = []; c.depois = cp; }
    try { res = PL().planta(c, { modo: o.modo || "layout", pav: p.pav, titulo: p.titulo, cotas: o.cotas !== false, cotasInt: false, completo: false, esquadrias: !!o.esquadrias, loucas: !!o.loucas, semEtiquetasVaos: !!o.semEtiquetasVaos }); }
    catch (e) { c.depois = dep0; prep.restaurar(); throw e; }
    c.depois = dep0;
    return { res: res, prep: prep };
  }
  /* os nomes dos ambientes, no lugar livre que sobrou depois dos símbolos da folha */
  function rotulosDepois(c, D, M, pav) {
    var sem = DS().rotulosAmbientes(D, M, arr(c.depois.ambientes).filter(function (a) { return a.pav === pav; }), { completo: false });
    if (sem.length) c.avisos.push("Folha " + (c.def && c.def.numero) + ": sem lugar livre para o nome de: " + sem.join(", ") + ".");
  }
  function folhaConstrutiva(c, D, p) {
    var b = plantaBase(c, D, p, { modo: "layout", esquadrias: true, loucas: true }), res = b.res, prep = b.prep;
    try {
      marcarAmbientes(c, D, res.M, p.pav);
      var q = quadroPav(c, p.pav), t = quadroRevestimentos(D, prep.xQ, prep.yQ, prep.wQ, q), y = prep.yQ + t.h + 4;
      notaAbaixo(c, D, prep.xQ, y, prep.wQ - 2, ["Área das faces de parede = comprimento x pé-direito, menos os vãos de porta e janela (conferir no local). Rodapé em metros."]);
    } finally { prep.restaurar(); }
    return { escala: res.escala };
  }

  /* ---- construir e demolir: a legenda das alvenarias e a hachura por categoria */
  var RE_DRY = /drywall|dry wall|gesso acartonado|acartonad/i, RE_MACICO = /maci[cç]o/i;
  function catParede(w) {
    var t = txt(w.tipoRotulo) + " " + txt(w.nucleo) + " " + txt(w.marca);
    if (w.status === "demolido") return "demolir";
    if (w.status === "existente") return "manter";
    if (w.seco || RE_DRY.test(t)) return "drywall";
    if (RE_MACICO.test(t)) return "macico";
    return "construir";
  }
  var CAT_ROT = { manter: "A SEREM MANTIDAS", construir: "A SEREM CONSTRUÍDAS", macico: "TIJOLO MAÇIÇO A CONSTRUIR", drywall: "DRYWALL A CONSTRUIR", demolir: "A SEREM DEMOLIDAS" };
  var CAT_ORDEM = ["manter", "construir", "macico", "drywall", "demolir"];
  /* ⚠ RECORTE EM JS (revisão 20/12/2026): a hachura saía com <clipPath><polygon/></clipPath>, mas o exportador do PDF (js/svgpdf.js) só registra recorte por
     RETÂNGULO: em parede diagonal os traços e pontos invadiam o ambiente no PDF mesmo com o SVG da tela certo. Aqui cada segmento é cortado pelo polígono
     (interseção segmento x arestas; trechos de dentro pelo ponto médio) ANTES de virar SVG — nada depende de clip-path. */
  function recortarSeg(P, x1, y1, x2, y2) {
    var G = GEO(), dx = x2 - x1, dy = y2 - y1, ts = [0, 1], out = [], i, m = arr(P).length;
    for (i = 0; i < m; i++) {
      var a = P[i], b = P[(i + 1) % m], ex = b[0] - a[0], ey = b[1] - a[1], den = dx * ey - dy * ex; if (Math.abs(den) < 1e-12) continue;
      var t = ((a[0] - x1) * ey - (a[1] - y1) * ex) / den, u = ((a[0] - x1) * dy - (a[1] - y1) * dx) / den;
      if (t > 0 && t < 1 && u >= 0 && u <= 1) ts.push(t);
    }
    ts.sort(function (p, q) { return p - q; });
    for (i = 0; i + 1 < ts.length; i++) {
      if (ts[i + 1] - ts[i] < 1e-9) continue;
      var tm = (ts[i] + ts[i + 1]) / 2; if (G.pontoEmPol([x1 + dx * tm, y1 + dy * tm], P)) out.push([x1 + dx * ts[i], y1 + dy * ts[i], x1 + dx * ts[i + 1], y1 + dy * ts[i + 1]]);
    }
    return out;
  }
  /* hachura de uma categoria dentro de um polígono (papel): linhas a 45° (densa ou larga) ou pontilhado, recortadas pelo polígono */
  function hachuraCat(D, c, P, cat, passoMul) {
    if (cat === "construir" || cat === "demolir") return;
    var G = GEO(), b = G.bbox(P), cor = cat === "manter" ? "#5a5a5a" : "#4a0000", s = "", passo = cat === "manter" ? 0.9 : (cat === "macico" ? 2.2 : 1.4), x, y;
    /* ⚠ o ponto só entra se o CÍRCULO INTEIRO couber na parede (revisão 20/12/2026): testar só o centro deixava o ponto de um vértice (raio 0,14 mm) metade para fora do poché.
       Centro dentro E a distância do centro a todas as arestas >= o raio. */
    function pontoCabe(x1, y1, r) {
      if (!G.pontoEmPol([x1, y1], P)) return false;
      var i; for (i = 0; i < P.length; i++) if (G.distPontoSeg([x1, y1], P[i], P[(i + 1) % P.length]) < r - 1e-9) return false;
      return true;
    }
    if (cat === "drywall") { for (y = b[1]; y <= b[3]; y += 1.1) for (x = b[0] + ((Math.round(y / 1.1) % 2) ? 0.55 : 0); x <= b[2]; x += 1.1) if (pontoCabe(x, y, 0.14)) s += '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="0.14" fill="' + cor + '"/>'; }
    else { var span = (b[2] - b[0]) + (b[3] - b[1]), x0; for (x0 = b[0] - (b[3] - b[1]); x0 <= b[2]; x0 += passo) recortarSeg(P, x0, b[3], x0 + (b[3] - b[1]), b[1]).forEach(function (q) { s += '<line x1="' + n(q[0]) + '" y1="' + n(q[1]) + '" x2="' + n(q[2]) + '" y2="' + n(q[3]) + '" stroke="' + cor + '" stroke-width="0.09"/>'; }); void span; }
    if (s) D.add('<g data-cam="ARQ-HACHURA">' + s + "</g>");
  }
  function amostraCat(D, x, y, cat) {
    var C = DS().conv(), w = 14, h = 5, fill = cat === "manter" ? C.existente.fill : (cat === "demolir" ? C.demolido.fill : C.novo.fill), P = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    D.fundo(x, y, w, h, fill); hachuraCat(D, { _cpClip: 1000 + CAT_ORDEM.indexOf(cat) }, P, cat);
    D.add('<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" fill="none"' + D.estilo(cat === "demolir" ? "ARQ-PAREDE-DEMOLIDO" : "ARQ-PAREDE") + "/>");
  }
  function folhaCD(c, D, p) {
    var b = plantaBase(c, D, p, { modo: "demolir", cotas: true }), res = b.res, prep = b.prep, M = res.M, usadas = {};
    try {
      arr(c.dados.paredes).forEach(function (w) {
        if (w.muro || w.pav !== p.pav) return;
        var cat = catParede(w); usadas[cat] = (usadas[cat] || 0) + 1;
        hachuraCat(D, c, arr(w.pts).map(function (q) { return M.Pp(q); }), cat);
      });
      var T = D.E.T, x = prep.xQ, y = prep.yQ, wq = prep.wQ, lin = 7;
      D.texto(x, y + 3.2, "LEGENDA ALVENARIAS", 3.4, { negrito: true }); D.linha(x, y + 5, x + DS().largTexto("LEGENDA ALVENARIAS", 3.4), y + 5, "MET-TITULO"); y += 9;
      CAT_ORDEM.forEach(function (cat) { if (!usadas[cat]) return; amostraCat(D, x, y, cat); D.texto(x + 18, y + 2.5, CAT_ROT[cat], T.tabela, { meio: true }); y += lin; });
      if (!Object.keys(usadas).length) D.texto(x, y + 2, "sem alvenaria no pavimento", T.tabela, { cor: VERMELHO });
      y += 4;
      var K = codigos(c); void K;
      notaAbaixo(c, D, x, y, wq - 2, ["Cores: construir em vermelho, demolir em amarelo tracejado, existente em cinza. Cotas também das paredes a demolir.", "Tipo da parede (tijolo maciço, drywall): o do tipo gravado na parede do modelo; sem ele, a parede nova sai como \"a ser construída\"."]);
    } finally { prep.restaurar(); }
    return { escala: res.escala };
  }

  /* ---- paginação de piso */
  /* ⚠ PISO PERMEÁVEL só por CLASSIFICAÇÃO EXPLÍCITA do acabamento de piso, em PALAVRA inteira — nunca por pedaço do nome do ambiente (revisão 20/12/2026): "terra" dentro de
     "Terraço" ou "terracota" fazia a folha inteira de piso sumir (140 polígonos → 0). Palavra = cercada por letra nenhuma (\b não serve: ç e acentos contam como fronteira). */
  var PERM_RE = /(^|[^a-zà-ÿ])(jardim|gramado|grama|permeavel|permeável|drenante|vegetacao|vegetação|terra)($|[^a-zà-ÿ])/i;
  function pisoPermeavel(a) { return PERM_RE.test(txt(a && a.piso)); }
  /* ⚠ SÓ A PAGINAÇÃO GRAVADA NO MODELO (revisão 20/12/2026). Antes, sem paginação aplicada o caderno escolhia uma com os parâmetros padrão (60 x 60 cm, junta de 2 mm)
     e desenhava peças, recortes e partida: o assentador recebia uma disposição que ninguém aprovou. Agora: aplicada e em dia → { res… }; ausente, desatualizada (o
     contorno do ambiente mudou depois de paginar) ou sem contorno → { pend: motivo } e a folha mostra o ambiente SEM peças e a pendência em vermelho. */
  var PEND_PAG_NAO = "paginação não aplicada no modelo", PEND_PAG_DESAT = "paginação desatualizada: repagine no modelo", PEND_PAG_SEMCONT = "paginação sem contorno válido no modelo";
  function pisoDoAmbiente(c, a) {
    var BPm = BP(), est = c.estadoDepois; if (!BPm || !est) return { pend: PEND_PAG_NAO };
    var am = arr(est.ambientes).filter(function (x) { return String(x.id) === String(a.id); })[0]; if (!am) return { pend: PEND_PAG_NAO };
    var ap = null; try { ap = BPm.pisoAplicado(est, am, {}); } catch (e0) { ap = null; }
    if (!ap) return { pend: PEND_PAG_NAO };
    if (ap.estado === "ok" && ap.res) return { res: ap.res, numeros: ap.numeros, rotulo: ap.rotulo, partida: ap.partida };
    return { pend: ap.estado === "desatualizada" ? PEND_PAG_DESAT : PEND_PAG_SEMCONT };
  }
  /* o caminho do rodapé: o contorno menos os vãos de porta; corre 1,6 mm para dentro do ambiente para aparecer ao lado da parede */
  function rodapeSegmentos(P, portasPapel) {
    var out = [], i, area = 0;
    for (i = 0; i < P.length; i++) { var a0 = P[i], b0 = P[(i + 1) % P.length]; area += a0[0] * b0[1] - b0[0] * a0[1]; }
    var sgn = area >= 0 ? 1 : -1;
    for (i = 0; i < P.length; i++) {
      var a = P[i], b = P[(i + 1) % P.length], dx = b[0] - a[0], dy = b[1] - a[1], L = hip(dx, dy); if (!(L > 1e-6)) continue;
      var ux = dx / L, uy = dy / L, ox = -uy * sgn * 1.6, oy = ux * sgn * 1.6, cortes = [];
      arr(portasPapel).forEach(function (q) {
        var s0 = (q[0] - a[0]) * ux + (q[1] - a[1]) * uy, s1 = (q[2] - a[0]) * ux + (q[3] - a[1]) * uy, d0 = Math.abs((q[0] - a[0]) * uy - (q[1] - a[1]) * ux), d1 = Math.abs((q[2] - a[0]) * uy - (q[3] - a[1]) * ux);
        if (d0 > 3 || d1 > 3) return;
        var lo = Math.max(0, Math.min(s0, s1)), hi = Math.min(L, Math.max(s0, s1)); if (hi - lo > 0.2) cortes.push([lo, hi]);
      });
      cortes.sort(function (u, v) { return u[0] - v[0]; });
      var cur = 0;
      cortes.concat([[L, L]]).forEach(function (cc) { if (cc[0] - cur > 0.2) out.push([a[0] + ox + ux * cur, a[1] + oy + uy * cur, a[0] + ox + ux * cc[0], a[1] + oy + uy * cc[0]]); cur = Math.max(cur, cc[1]); });
    }
    return out;
  }
  function folhaPiso(c, D, p) {
    var prep = preparar(c, { extra: 0 }), d = DS(), A = c.A, M = d.mapa(c.plano.caixa, A.x + 4 + d.K.margemCotas, A.y + d.K.topoPlanta + d.K.margemCotas, c.plano.k), Pl = PL(), K = codigos(c), T = D.E.T, esc = c.plano.escala, avisos = c.avisos;
    var res = { escala: "1:" + esc }, legendas = [], iPeca = 0, semPag = [], pendPag = [];
    try {
      d.titulo(D, A.x + 4, A.y + 2, p.titulo, "ESC 1:" + esc, 1);
      var Lc = { paredes: arr(c.dados.paredes).filter(function (w) { return w.pav === p.pav && !w.muro && w.status !== "demolido"; }), vaos: arr(c.dados.vaos).filter(function (v) { return v.pav === p.pav && v.status !== "demolido"; }) };
      var cinza = {}, ids = {}; Lc.paredes.forEach(function (w) { ids[w.id] = w; });
      var ambs = K.ambs ? K.ambs.filter(function (a) { return a.pav === p.pav; }) : arr(c.depois.ambientes).filter(function (a) { return a.pav === p.pav; });
      var portasPapel = Lc.vaos.filter(function (v) { return v.tipo === "porta"; }).map(function (v) { var w = ids[v.parede], ang = num(w ? w.rotY : v.rotY, 0), hw = num(v.largura, 0.8) / 2, ux = Math.cos(ang), uz = -Math.sin(ang); var a0 = M.P(v.x - ux * hw, v.z - uz * hw), b0 = M.P(v.x + ux * hw, v.z + uz * hw); return [a0[0], a0[1], b0[0], b0[1], v]; });
      ambs.forEach(function (a) {
        if (!txt(a.piso).replace(/\s/g, "")) return;
        var pg = pisoDoAmbiente(c, a), pend = !!pg.pend;
        if (pend && pisoPermeavel(a)) return;   /* paginação aplicada e em dia SEMPRE desenha; permeável só dispensa a pendência quando não há paginação */
        if (pend) pendPag.push({ nome: a.nome, msg: pg.pend });
        arr(pend ? [] : pg.res.pecas).forEach(function (pc) {
          if (!pc.poli || pc.poli.length < 3) return;
          var P = pc.poli.map(function (q) { return M.Pp(q); });
          if (pc.inteira) { D.add('<polygon points="' + d.pts(P) + '" fill="' + COR.cinzasPiso[(iPeca * 7 + (iPeca >> 2) * 5) % 3] + '"' + d.atr(D, "ARQ-PISO", 1) + "/>"); iPeca++; }
          else D.add('<polygon points="' + d.pts(P) + '" fill="none"' + d.atr(D, "ARQ-PISO", 1) + "/>");   /* recorte SEM cor (só o contorno na pena do piso) */
        });
        var cod = K.r.porAmb[a.id] || {}, base = txt(a.rodape).replace(/\s/g, "");
        if (base) rodapeSegmentos(arr(a.pts).map(function (q) { return M.Pp(q); }), portasPapel).forEach(function (sg) { D.add('<line x1="' + n(sg[0]) + '" y1="' + n(sg[1]) + '" x2="' + n(sg[2]) + '" y2="' + n(sg[3]) + '" stroke="' + COR.rodape + '" stroke-width="0.7" data-cam="ARQ-RODAPE"/>'); });
        if (!pend && pg.partida && isFinite(pg.partida[0])) {
          var q0 = M.P(pg.partida[0], pg.partida[1]), La = 7, ah = 1.4;
          D.add('<path d="M' + n(q0[0]) + " " + n(q0[1]) + "L" + n(q0[0] + La) + " " + n(q0[1]) + "M" + n(q0[0] + La - ah) + " " + n(q0[1] - ah * 0.6) + "L" + n(q0[0] + La) + " " + n(q0[1]) + "L" + n(q0[0] + La - ah) + " " + n(q0[1] + ah * 0.6) +
            "M" + n(q0[0]) + " " + n(q0[1]) + "L" + n(q0[0]) + " " + n(q0[1] + La) + "M" + n(q0[0] - ah * 0.6) + " " + n(q0[1] + La - ah) + "L" + n(q0[0]) + " " + n(q0[1] + La) + "L" + n(q0[0] + ah * 0.6) + " " + n(q0[1] + La - ah) + '" fill="none" stroke="#111" stroke-width="0.25"/><circle cx="' + n(q0[0]) + '" cy="' + n(q0[1]) + '" r="0.7" fill="#111"/>');
        }
        legendas.push({ a: a, cod: cod, pg: pg });
      });
      /* paredes e vãos POR CIMA das peças (as peças são o fundo), depois a soleira onde o piso muda */
      d.paredesPlanta(D, M, Lc.paredes, "fantasma", Lc.vaos); d.vaosPlanta(D, M, Lc.vaos, ids, "fantasma");
      soleiras(c, D, M, p.pav, Lc, ambs, portasPapel);
      legendas.forEach(function (L) {
        var a = L.a, b = a.bbox, P0 = M.P(b[0], b[1]), P1 = M.P(b[2], b[3]), js = [[{ t: maiusc(a.nome), h: 2.6 }, { t: L.cod.piso || "" }], [{ t: maiusc(a.nome), h: 2.4 }]];
        if (L.pg.pend) js = [[{ t: maiusc(a.nome), h: 2.6 }, { t: L.cod.piso || "" }, { t: L.pg.pend, cor: VERMELHO, h: 1.8 }], [{ t: maiusc(a.nome), h: 2.4 }, { t: "paginação pendente", cor: VERMELHO, h: 1.8 }], [{ t: maiusc(a.nome), h: 2.4 }]];
        var cc = d.rotuloBloco(D, M.P(a.cx, a.cz), null, [P0[0] + 0.5, P0[1] + 0.5, P1[0] - 0.5, P1[1] - 0.5], { jogos: js, fundo: true });
        if (!cc) semPag.push(a.nome);
      });
      var yb = M.oy + M.alt + d.K.margemCotas + 4;
      d.escalaGrafica(D, A.x + 6, yb + 4, c.plano.k, c.plano.k * 5 >= 12 ? 5 : 10); d.norte(D, A.x + Math.max(82, 18 + c.plano.k * (c.plano.k * 5 >= 12 ? 5 : 10)), yb + 2, c.dados.terreno.norte, 7);
      if (!legendas.length) D.texto(A.x + 10, A.y + 30, "SEM AMBIENTE PAGINÁVEL NO MODELO.", 3.2, { cor: VERMELHO });
      /* quadros: LEGENDA PISO (amostra + especificação + m²), LEGENDA RODAPÉ e a nota */
      var x = prep.xQ, y = prep.yQ, wq = prep.wQ, qp = quadroPav(c, p.pav), pisos = qp.filter(function (q) { return q.classe === "PS"; }), rps = qp.filter(function (q) { return q.classe === "RP"; });
      D.texto(x, y + 3.2, "LEGENDA PISO", 3.4, { negrito: true }); D.linha(x, y + 5, x + DS().largTexto("LEGENDA PISO", 3.4), y + 5, "MET-TITULO"); y += 8;
      pisos.forEach(function (q, i) {
        D.fundo(x, y, 8, 4.4, COR.cinzasPiso[i % 3]); D.ret(x, y, 8, 4.4, "ARQ-FINA");
        y += legendaTexto(D, x + 10, y + 2.2, wq - 12, q.codigo + " - " + maiusc(q.especificacao) + "  -  " + br(q.area, 2) + " m²", T.tabela);
      });
      if (!pisos.length) { D.texto(x, y + 2, "informe o piso nos ambientes", T.tabela, { cor: VERMELHO }); y += 6; }
      y += 2; D.texto(x, y + 3.2, "LEGENDA RODAPÉ", 3.4, { negrito: true }); D.linha(x, y + 5, x + DS().largTexto("LEGENDA RODAPÉ", 3.4), y + 5, "MET-TITULO"); y += 8;
      rps.forEach(function (q) { D.add('<line x1="' + n(x) + '" y1="' + n(y + 2.2) + '" x2="' + n(x + 8) + '" y2="' + n(y + 2.2) + '" stroke="' + COR.rodape + '" stroke-width="0.7"/>'); y += legendaTexto(D, x + 10, y + 2.2, wq - 12, q.codigo + " - " + maiusc(q.especificacao).replace(/^RODAP[ÉE] /, "RODAPÉ ").replace(/^(?!RODAPÉ)/, "RODAPÉ ") + "  -  " + br(q.area, 2) + " m", T.tabela); });
      if (!rps.length) { D.texto(x, y + 2, "informe o rodapé nos ambientes", T.tabela, { cor: VERMELHO }); y += 6; }
      D.add('<line x1="' + n(x) + '" y1="' + n(y + 2.2) + '" x2="' + n(x + 8) + '" y2="' + n(y + 2.2) + '" stroke="' + COR.soleira + '" stroke-width="0.9"/>'); y += legendaTexto(D, x + 10, y + 2.2, wq - 12, "PERFIL / SOLEIRA (troca de piso na porta)", T.tabela) + 1.6;
      y = notaAbaixo(c, D, x, y, wq - 2, ["OBS.: ADICIONAR PERCENTUAL DE PERDA NA SOMA DA COMPRA DE MATERIAL.", "Peça inteira em cinza; recorte sem cor, só o contorno. As duas setas e o ponto marcam o início da paginação."]);
      if (pendPag.length) {   /* a pendência SEMPRE na coluna (o rótulo dentro do ambiente pode não ter lugar): por ambiente, em vermelho */
        /* ⚠ sem a palavra PENDÊNCIA na folha (revisão Codex 21/12, item 9): o aviso abaixo vai para o CHECK-LIST (por ambiente, com a causa) */
        avisos.push("Folha " + (c.def && c.def.numero) + ": paginação do piso pendente em: " + pendPag.map(function (q) { return q.nome + " (" + q.msg + ")"; }).join("; ") + ". Aplique a paginação do piso no modelo; nada foi desenhado por padrão.");
      }
      if (semPag.length) avisos.push("Folha " + (c.def && c.def.numero) + ": sem paginação ou sem lugar para o rótulo de: " + semPag.join(", ") + ".");
    } finally { prep.restaurar(); }
    void Pl; return res;
  }
  /* linha de legenda que QUEBRA na largura da coluna (a coluna estreita não pode empurrar o texto para fora da folha); devolve a altura usada */
  function legendaTexto(D, x, yc, w, t0, h) {
    var AP = dep("AcoPranchas", "./acopranchas.js"), ls = AP.quebrar(t0, h, w), i;
    for (i = 0; i < ls.length; i++) D.texto(x, yc + i * h * 1.35, ls[i], h, { meio: true });
    return Math.max(6.4, ls.length * h * 1.35 + 2.4);
  }
  /* a soleira: na porta entre dois ambientes de pisos diferentes, uma barra #D0CA59 na largura do vão */
  function soleiras(c, D, M, pav, Lc, ambs, portas) {
    var G = GEO();
    portas.forEach(function (q) {
      var v = q[4], w = Lc.paredes.filter(function (x) { return x.id === v.parede; })[0]; if (!w) return;
      var ang = num(w.rotY, v.rotY), nx = Math.sin(ang), nz = Math.cos(ang), pisos = {};
      [[nx, nz], [-nx, -nz]].forEach(function (s, i) { var pt = [v.x + s[0] * (num(w.espessura, 0.15) / 2 + 0.25), v.z + s[1] * (num(w.espessura, 0.15) / 2 + 0.25)]; ambs.forEach(function (a) { if (G.pontoEmPol(pt, a.pts)) pisos[i] = CA() ? CA().chaveDe(a.piso) : txt(a.piso); }); });
      if (pisos[0] != null && pisos[1] != null && pisos[0] !== pisos[1]) D.add('<line x1="' + n(q[0]) + '" y1="' + n(q[1]) + '" x2="' + n(q[2]) + '" y2="' + n(q[3]) + '" stroke="' + COR.soleira + '" stroke-width="1.0" data-cam="ARQ-SOLEIRA"/>');
    });
  }

  /* ------------------------------------------------------------ a planta-baixa (layout) da série: encaixe, cotas vermelhas, indicadores de vista */
  /* o número da folha das VISTAS INTERNAS de um ambiente (a outra frente as numera por id "vistas-int-<ambiente>"); "" se o caderno não as tem */
  function numVistas(F, amb) {
    var m = (F && F.numMap) || {}, id = txt(amb.id);
    return m["id:vistas-int-" + id] || m["id:vistas-int-" + id + "-1"] || "";
  }
  /* INDICADOR DE VISTA (a referência): o losango preto com círculo branco e os números 1-2-3-4 nas pontas, em cada ambiente QUE TEM vistas internas no caderno. Nada de "VER PRANCHA
     CAD-31" solto (21/12/2026): o losango é o indicador, e o caderno liga ambiente → folha pelo índice. Sem lugar livre (dentro do ambiente, afastado do móvel), o losango ENCOLHE
     (r 3,2 → 2,6 → 2,0 → 1,6 mm) antes de desistir; só então vira aviso. */
  function indicadoresVista(c, D, M, pav, F) {
    var ambs = arr(c.depois.ambientes).filter(function (a) { return a.pav === pav && a.status !== "demolido" && numVistas(F, a); }), semLugar = [], i, j, rs = [3.2, 2.6, 2.0, 1.6];
    for (i = 0; i < ambs.length; i++) {
      var a = ambs[i], b = a.bbox, P0 = M.P(b[0], b[1]), P1 = M.P(b[2], b[3]), area = [P0[0] + 0.6, P0[1] + 0.6, P1[0] - 0.6, P1[1] - 0.6], cc = null, rr = 0;
      for (j = 0; j < rs.length && !cc; j++) {
        var r = rs[j], h = Math.max(1.5, r * 0.62), tam = 2 * (r + h * 0.62 + 0.5 + h) + 0.4;
        cc = (area[2] - area[0] >= tam && area[3] - area[1] >= tam) ? D.procura(M.P(a.cx, a.cz), tam, tam, area, { passo: 1.0, folga: 0.3 }) : null; rr = r;
      }
      if (!cc) { semLugar.push(a.nome); continue; }
      simboloVista(D, cc[0], cc[1], rr);
    }
    if (semLugar.length) c.avisos.push("Folha " + (c.def && c.def.numero) + ": sem lugar livre para o indicador de vista de: " + semLugar.join(", ") + ".");
  }
  /* a PLANTA-BAIXA da série no encaixe da casa: maior escala da série que cabe (sobra a coluna do quadro de áreas, que o motor põe ao lado), sem o muro de divisa */
  function layout(c, D, p, F, depois) {
    return comEstilo(function () {
      var A0 = c.A, p0 = c.plano, res, cx0 = p0.caixa, AP0 = dep("ArqPranchas", "./arqpranchas.js");
      try { if (AP0 && AP0._int && c.dados) cx0 = AP0._int.caixaPlano(c.dados, true) || p0.caixa; } catch (e) { cx0 = p0.caixa; }
      var esc = escalaQueCabe(cx0, { x: A0.x, y: A0.y, w: A0.w, h: A0.h }, 0);
      c.plano = { k: 1000 / esc, escala: esc, caixa: cx0, semMuros: true, semRotulosAmbiente: true };
      /* ⚠ a etiqueta do ambiente da planta de layout é a COMPLETA da referência (nome com traço, caixa piso|teto, H, A, nível), posta DEPOIS do mobiliário e das cotas: o desenho base
         sai sem os nomes (ambientes vazios, como nas folhas de instalação) e a etiqueta procura o lugar livre entre os móveis. */
      /* c.plano.semRotulosAmbiente (lido em arqplantas.planta): só suprime os NOMES; a lista de ambientes segue inteira para as cotas internas/externas e os níveis */
      res = F.desenharDef({ id: p.id, tipo: "layout", pav: p.pav, titulo: p.titulo, numero: p.numero }) || {};
      try { if (res.M) { marcarAmbientes(c, D, res.M, p.pav, { semTriangulos: true }); indicadoresVista(c, D, res.M, p.pav, F); } if (typeof depois === "function") depois(res); }
      finally { c.plano = p0; }
      return res;
    }, MARGEM_LAYOUT);
  }

  /* ------------------------------------------------------------ o despachante e a página inicial */
  function desenhar(c, D, p, F) {
    return comEstilo(function () {
      if (p.tipo === "cp-construtiva") return folhaConstrutiva(c, D, p);
      if (p.tipo === "cp-cd") return folhaCD(c, D, p);
      if (p.tipo === "cp-piso") return folhaPiso(c, D, p);
      var X = global.ArqCadPlantasInst || (typeof require === "function" ? (function () { try { return require("./arqcadplantasinst.js"); } catch (e) { return null; } })() : null);
      if (X && X.desenhar) return X.desenhar(c, D, p, { F: F, preparar: preparar, plantaBase: plantaBase, notaAbaixo: notaAbaixo, COR: COR, quadroPav: quadroPav, codigos: codigos, marcarAmbientes: marcarAmbientes, quadroRevestimentos: quadroRevestimentos, rotulosDepois: rotulosDepois });
      c.avisos.push("Folha " + p.numero + " (" + p.titulo + "): o motor das instalações (js/arqcadplantasinst.js) não carregou.");
      return { escala: "SEM ESCALA" };
    });
  }

  var OBSERVACOES = [
    "Todas as medidas devem ser conferidas no local da obra antes da execução; a conferência é de quem fornece e de quem executa.",
    "Havendo divergência entre cotas e desenho, prevalecem as cotas; entre desenhos de escalas diferentes, vale o desenho de MAIOR escala (maior detalhe, ex.: 1:20 sobre 1:100). Não se mede o desenho no papel.",
    "Cotas em centímetros; níveis em metros; áreas em metros quadrados, salvo indicação em contrário.",
    "As quantidades dos quadros são líquidas: somar o percentual de perda na compra dos materiais.",
    "Em caso de dúvida, consultar o autor do projeto antes de executar."
  ];
  /* ⚠ o QUADRO "LEGENDA E SÍMBOLOS" COMPLETO da referência (c06-legenda), em 2 colunas: em cima a ETIQUETA DO AMBIENTE com as chamadas (material de piso, nome do ambiente, pé-direito,
     área, material do teto); embaixo, à esquerda: indicação de corte, de elevação em detalhes, de elevação, nível acabado em planta e em corte/vista; à direita: material de parede
     (losango), revestimento de parede (triângulo), início de (duas setas), CD (código de equipamento/mobiliário), PX (tipologia da porta), JX (tipologia da janela) e, a mais que a
     referência, o indicador de vistas 1-2-3-4 que as plantas do OrçaPRO usam. Desenhado em mm de papel a partir de (x, y); devolve a altura. */
  function legendaSimbolos(D, x, y, w) {
    var d = DS(), hT = 2.4, topH = 46, rowL = 18, rowR = 17, xm = x + w / 2, i, hBox = topH + 5 * rowL + 22;
    D.ret(x, y, w, hBox, "ARQ-QUADRO"); D.linha(x, y + topH, x + w, y + topH, "ARQ-QUADRO-DIV"); D.linha(xm, y + topH, xm, y + hBox, "ARQ-QUADRO-DIV");
    /* etiqueta do ambiente com as chamadas */
    var bw = 34, bx = xm - bw / 2, by = y + 9, rh = 4.4;
    D.texto(xm, by - 1.4, "NOME DO AMBIENTE", 2.3, { al: "C" }); D.linha(xm - d.largTexto("NOME DO AMBIENTE", 2.3) / 2, by - 3.4, xm + d.largTexto("NOME DO AMBIENTE", 2.3) / 2, by - 3.4, "ARQ-FINA");
    D.ret(bx, by, bw, 3 * rh, "ARQ-FINA"); D.linha(bx, by + rh, bx + bw, by + rh, "ARQ-FINA"); D.linha(bx, by + 2 * rh, bx + bw, by + 2 * rh, "ARQ-FINA"); D.linha(xm, by, xm, by + rh, "ARQ-FINA");
    D.texto(xm - bw / 4, by + rh / 2, "X", 2.1, { al: "C", meio: true }); D.texto(xm + bw / 4, by + rh / 2, "Y", 2.1, { al: "C", meio: true });
    D.texto(xm, by + 1.5 * rh, "H = 000", 2.1, { al: "C", meio: true }); D.texto(xm, by + 2.5 * rh, "A = 0.00 m\u00b2", 2.1, { al: "C", meio: true });
    function chamada(lado, yy, t) {
      var xa = lado < 0 ? bx : bx + bw, xb = lado < 0 ? bx - 12 : bx + bw + 12;
      D.linha(xa, yy, xb, yy, "ARQ-FINA");
      if (lado < 0) D.texto(xb - 1.2, yy, t, hT, { al: "D", meio: true }); else D.texto(xb + 1.2, yy, t, hT, { al: "E", meio: true });
    }
    chamada(-1, by + rh / 2, "MATERIAL DO PISO"); chamada(-1, by + 1.5 * rh, "PÉ-DIREITO"); chamada(-1, by + 2.5 * rh, "ÁREA");
    chamada(1, by + rh / 2, "MATERIAL DO TETO");
    /* coluna esquerda */
    var xl = x + 14, yy = y + topH + 13, xt = x + 17, rotulo = function (xx, y0, t0, t1, t2) { var L = [t0, t1, t2].filter(function (q) { return q; }), k; for (k = 0; k < L.length; k++) D.texto(xx, y0 + (k - (L.length - 1) / 2) * 3.6, L[k], hT, { meio: true }); };
    /* 1 indicação de corte */
    D.linha(xl - 12, yy, xl + 12, yy, "ARQ-FINA"); D.circ(xl, yy, 4.4, "ARQ-FINA"); D.poli([[xl - 3.9, yy - 2.2], [xl, yy - 8.6], [xl + 3.9, yy - 2.2]], "ARQ-FINA", false);
    D.texto(xl, yy - 1.1, "A", 1.9, { al: "C", meio: true, semCaixa: true }); D.texto(xl, yy + 2.4, "000", 1.6, { al: "C", meio: true, semCaixa: true }); rotulo(xt + 17, yy, "INDICAÇÃO DE", "CORTE");
    yy += rowL;
    /* 2 indicação de elevação em detalhes */
    D.poli([[xl - 6.5, yy + 3.5], [xl, yy - 4.5], [xl + 6.5, yy + 3.5]], "ARQ-FINA", true); D.poli([[xl - 4.4, yy + 2.3], [xl, yy - 2.6], [xl + 4.4, yy + 2.3]], "ARQ-FINA", true);
    D.texto(xl, yy - 6.4, "X", 1.9, { al: "C", meio: true }); rotulo(xt + 17, yy, "INDICAÇÃO DE", "ELEVAÇÃO EM", "DETALHES");
    yy += rowL;
    /* 3 indicação de elevação */
    D.circ(xl, yy + 1.5, 4.4, "ARQ-FINA"); D.cheio([[xl - 2.4, yy - 2.1], [xl, yy - 5.4], [xl + 2.4, yy - 2.1]], "#000"); D.texto(xl, yy - 7.2, "B", 1.9, { al: "C", meio: true });
    D.texto(xl, yy + 1.7, "000", 1.6, { al: "C", meio: true, semCaixa: true }); rotulo(xt + 17, yy, "INDICAÇÃO DE", "ELEVAÇÃO");
    yy += rowL;
    /* 4 nível acabado em planta */
    simboloNivel(D, xl - 9, yy, 1.8, "0.00"); rotulo(xt + 17, yy, "NÍVEL ACABADO", "EM PLANTA");
    yy += rowL;
    /* 5 nível acabado em corte / vista */
    simboloNivelCorte(D, xl - 9, yy - 1.5, 1.8, "0.00"); rotulo(xt + 17, yy, "NÍVEL ACABADO EM", "CORTE / VISTA");
    /* coluna direita */
    var xr = xm + 14, xtr = xm + 28; yy = y + topH + 11;
    D.cheio([[xr, yy - 4.4], [xr + 4.4, yy], [xr, yy + 4.4], [xr - 4.4, yy]], "#fff"); D.poli([[xr, yy - 4.4], [xr + 4.4, yy], [xr, yy + 4.4], [xr - 4.4, yy]], "ARQ-FINA", true);
    D.texto(xr, yy, "Z", 2.0, { al: "C", meio: true, semCaixa: true }); D.linha(xr, yy + 4.4, xr, yy + 8.6, "ARQ-FINA"); rotulo(xtr, yy + 1.5, "MATERIAL DE PAREDE");
    yy += rowR + 1;
    D.poli([[xr - 4.6, yy - 3.4], [xr + 4.6, yy - 3.4], [xr, yy + 4.2]], "ARQ-FINA", true); D.texto(xr, yy - 1.2, "X", 2.0, { al: "C", meio: true, semCaixa: true }); rotulo(xtr, yy, "REVESTIMENTO DE PAREDE");
    yy += rowR - 1;
    D.linha(xr, yy + 3, xr, yy - 4, "ARQ-FINA"); D.cheio([[xr - 1.1, yy - 2.4], [xr + 1.1, yy - 2.4], [xr, yy - 4.6]], "#000"); D.linha(xr, yy + 3, xr + 8, yy + 3, "ARQ-FINA"); D.cheio([[xr + 6.4, yy + 1.9], [xr + 6.4, yy + 4.1], [xr + 8.6, yy + 3]], "#000"); D.add('<circle cx="' + n(xr) + '" cy="' + n(yy + 3) + '" r="0.8" fill="#111"/>'); rotulo(xtr, yy, "INÍCIO DE");
    yy += rowR - 3;
    D.texto(xr - 2, yy, "CD", 3, { negrito: true, meio: true }); rotulo(xtr, yy, "CÓDIGO DE ESPECIFICAÇÃO", "EQUIPAMENTO / MOBILIÁRIO"); yy += rowR - 3;
    D.texto(xr - 2, yy, "PX", 3, { negrito: true, meio: true }); rotulo(xtr, yy, "TIPOLOGIA DA PORTA"); yy += rowR - 5;
    D.texto(xr - 2, yy, "JX", 3, { negrito: true, meio: true }); rotulo(xtr, yy, "TIPOLOGIA DA JANELA"); yy += rowR - 2;
    simboloVista(D, xr + 1, yy + 1.5, 2.6); rotulo(xtr, yy + 1.5, "INDICAÇÃO DE VISTAS", "(1, 2, 3, 4)");
    void i; return hBox;
  }
  /* a PÁGINA INICIAL (prancha 002): ÍNDICE (PRANCHA | TÍTULO, na série), OBSERVAÇÕES e LEGENDA E SÍMBOLOS. O check-list é interno: não entra no índice. */
  function desenharInicio(c, D, indice, ctx) {
    var d = DS(), T = D.E.T, A = c.A, x0 = A.x + 8, y = A.y + 12, xMax = A.x + A.w - 6, yMax = A.y + A.h - 2, AP = dep("AcoPranchas", "./acopranchas.js");
    function titulo(x, yy, t) { D.texto(x, yy, t, 5, { negrito: true }); D.linha(x, yy + 1.8, x + d.largTexto(t, 5) + 1, yy + 1.8, "MET-TITULO"); }
    var lista = arr(indice).filter(function (it) { return it.tipo !== "checklist"; });
    titulo(x0, y, "ÍNDICE"); y += 8;
    var lin = 5.2, maxL = Math.max(8, Math.floor((yMax - y) / lin) - 1), nCol = Math.max(1, Math.ceil(lista.length / maxL)), wCol = nCol > 1 ? 74 : 100, colunas = [], ic;
    for (ic = 0; ic < nCol; ic++) colunas.push(lista.slice(ic * maxL, (ic + 1) * maxL));
    colunas.forEach(function (lst, ic2) {
      var xc = x0 + ic2 * (wCol + 3), yy = y, wP = 17;
      D.ret(xc, yy, wP, lin, "MET-TABELA"); D.ret(xc + wP, yy, wCol - wP, lin, "MET-TABELA");
      D.texto(xc + wP / 2, yy + lin / 2, "PRANCHA", T.tabelaCab * 0.8, { al: "C", meio: true }); D.texto(xc + wP + (wCol - wP) / 2, yy + lin / 2, "TÍTULO", T.tabelaCab * 0.8, { al: "C", meio: true }); yy += lin;
      lst.forEach(function (it) {
        D.ret(xc, yy, wP, lin, "MET-TABELA"); D.ret(xc + wP, yy, wCol - wP, lin, "MET-TABELA");
        D.texto(xc + wP / 2, yy + lin / 2, txt(it.numero), T.tabela, { al: "C", meio: true });
        var tt = maiusc(it.titulo), hh = T.tabela, w2 = wCol - wP - 2; while (d.largTexto(tt, hh) > w2 && hh > 1.5) hh -= 0.1;
        D.texto(xc + wP + 1, yy + lin / 2, tt, hh, { meio: true }); yy += lin;
      });
    });
    var xDir = x0 + nCol * (wCol + 3) + 12, wDir = xMax - xDir, yo = A.y + 12;
    titulo(xDir, yo, "OBSERVAÇÕES"); yo += 9;
    OBSERVACOES.forEach(function (t0, i) {
      AP.quebrar((i + 1) + ". " + maiusc(t0), T.nota, wDir).forEach(function (ln) { D.texto(xDir, yo + T.nota * 0.8, ln, T.nota); yo += T.nota * 1.5; }); yo += 2;
    });
    yo += 8; titulo(xDir, yo, "LEGENDA E SÍMBOLOS"); yo += 8;
    legendaSimbolos(D, xDir, yo, Math.min(wDir, 150));
    void ctx; return { escala: "SEM ESCALA" };
  }

  var ArqCadPlantas = { plantaBase: plantaBase, TIPOS: TIPOS, TITULO: TITULO, COR: COR, OBSERVACOES: OBSERVACOES, ehMeu: ehMeu, tipoNotas: tipoNotas, planejarInicio: planejarInicio, planejar: planejar, layout: layout, indicadoresVista: indicadoresVista, numVistas: numVistas, desenhar: desenhar, desenharInicio: desenharInicio,
    codigos: codigos, quadroPav: quadroPav, adaptar: adaptar, escalaQueCabe: escalaQueCabe, catParede: catParede, hachuraCat: hachuraCat, recortarSeg: recortarSeg, rodapeSegmentos: rodapeSegmentos, etiquetaAmbiente: etiquetaAmbiente, trianguloAcab: trianguloAcab, simboloVista: simboloVista, simboloNivel: simboloNivel, simboloNivelCorte: simboloNivelCorte, marcarAmbientes: marcarAmbientes };
  global.ArqCadPlantas = ArqCadPlantas;
  if (typeof module !== "undefined" && module.exports) module.exports = ArqCadPlantas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
