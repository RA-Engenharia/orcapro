/* =====================================================================
 * arqcadmarmoraria.js — MARMORARIA POR PEÇA no caderno executivo (20/12/2026, spec SPEC-CADERNO-EXECUTIVO "Marmoraria").
 * Motor ES5, sem DOM, Node-testável. Uma folha por bancada de pedra do modelo (B1, B2…; famílias "ra-marm-*", o MESMO que o executivo de marmoraria):
 * IMAGEM 3D (a foto da cena do BIM; sem o 3D aberto, aviso vermelho — nada desenhado por fora), PLANTA DA PEÇA e VISTA FRONTAL (1:20 se cabe),
 * DETALHE DA BORDA, quadro MARMORARIA (CÓD | LEGENDA | QTD | MATERIAL | AMBIENTE), LISTA DE PEÇAS e a nota "IMPRESCINDÍVEL A REALIZAÇÃO DE MEDIÇÃO IN LOCO".
 * NÃO REESCREVE o desenho: planta, vista frontal, borda e lista saem de js/marmorariapranchas.js (`desenhos`), sobre a bancada resolvida de js/marmoraria.js;
 * aqui só se arruma a folha, se põem as cotas em vermelho (#C50606) e se confere a sobreposição do desenho embutido (BlocokPranchas.sobreposicoes).
 * ⚠ Pendência declarada: a VISTA LATERAL (spec) não existe no motor de marmoraria — fica como aviso, não desenhada.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function DS() { return dep("ArqDesenho", "./arqdesenho.js"); }
  function AP() { return dep("AcoPranchas", "./acopranchas.js"); }
  function QD() { return dep("ArqQuadros", "./arqquadros.js"); }
  function GEO() { return dep("ArqGeo", "./arqgeo.js"); }
  function MM() { return dep("Marmoraria", "./marmoraria.js"); }
  function MP() { return dep("MarmorariaPranchas", "./marmorariapranchas.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { v = parseFloat(v); return isFinite(v) ? v : d; }
  function n(v) { return (Math.round(v * 1000) / 1000).toString(); }
  var VERMELHO = "#c00000", COTA = "#C50606", ESCALAS = [20, 15, 10, 25, 50];   /* 1:20 pela spec; 1:15 e 1:10 só quando as cotas do recorte não cabem em 1:20 (o motor de marmoraria faz igual) */

  /* as bancadas de pedra do modelo (uma por família ra-marm-*; B1, B2… na ordem do modelo) */
  function bancadas(dados) {
    var M = MM(), G = GEO(), out = [];
    if (!M || !MP() || !MP().desenhos) return out;
    arr(dados && dados.moveis).forEach(function (m) {
      if (m.status === "demolido" || !M.ehMarmoraria(m.famId) || !m.valores) return;
      var cozinha = /cozinha/.test(txt(m.famId)), def = null;
      try { def = M.montar(m.valores, { ambiente: cozinha ? "cozinha" : "banheiro" }); } catch (e) { def = null; }
      if (!def) return;
      var amb = "";
      arr(dados.ambientes).forEach(function (a) { if (!amb && a.status !== "demolido" && a.pav === m.pav && arr(a.pts).length >= 3 && G.pontoEmPol([m.x, m.z], a.pts)) amb = txt(a.nome).toUpperCase(); });
      var i = out.length + 1;
      out.push({ id: "marm-" + m.id, rotulo: "B" + i, m: m, def: def, ambiente: amb, nome: cozinha ? "BANCADA DE COZINHA" : "BANCADA DE BANHEIRO" });
    });
    return out;
  }

  /* as cotas do desenho embutido saem em vermelho: separa as entidades EST-COTA e repinta */
  /* a hachura do desenho de marmoraria usa clipPath: o PDF do caderno (js/svgpdf.js) não recorta e a hachura invadia a folha. Aqui ela vira LINHAS já recortadas
     no polígono (varredura a 45°: intersecção de cada reta com as arestas, pares dentro/fora). */
  function hachurasEmLinhas(D0) {
    var out = [];
    D0.e.forEach(function (o) {
      if (o.t !== "H") { out.push(o); return; }
      var P = o.pts, esp = +o.esp || 1, hs0 = Infinity, hs1 = -Infinity, kk, i;
      P.forEach(function (p) { hs0 = Math.min(hs0, p[0] + p[1]); hs1 = Math.max(hs1, p[0] + p[1]); });
      for (kk = Math.floor(hs0 / (esp * Math.SQRT2)); kk <= Math.ceil(hs1 / (esp * Math.SQRT2)); kk++) {
        var cc = kk * esp * Math.SQRT2, xs = [];
        for (i = 0; i < P.length; i++) {
          var a = P[i], b = P[(i + 1) % P.length], fa = a[0] + a[1] - cc, fb = b[0] + b[1] - cc;
          if ((fa < 0 && fb >= 0) || (fa >= 0 && fb < 0)) { var t = fa / (fa - fb); xs.push(a[0] + (b[0] - a[0]) * t); }
        }
        xs.sort(function (u, v) { return u - v; });
        for (i = 0; i + 1 < xs.length; i += 2) out.push({ t: "L", c: "EST-HACHURA", p: [Math.round(xs[i] * 1000) / 1000, Math.round((cc - xs[i]) * 1000) / 1000, Math.round(xs[i + 1] * 1000) / 1000, Math.round((cc - xs[i + 1]) * 1000) / 1000] });
      }
    });
    D0.e = out;
  }
  function svgDoDesenho(BP, D0) {
    hachurasEmLinhas(D0);
    var cotas = D0.e.filter(function (o) { return o.c === "EST-COTA"; }), resto = D0.e.filter(function (o) { return o.c !== "EST-COTA"; });
    var D1 = new BP.Desenho(D0.modelo); D1.e = cotas;
    D0.e = resto;
    var s1 = D1.svg().replace(/stroke="#000"/g, 'stroke="' + COTA + '"').replace(/fill="#000"/g, 'fill="' + COTA + '"');
    return D0.svg() + s1;
  }

  function desenhar(c, D, b, F) {
    var A = c.A, d = DS(), T = D.E.T, avisos = c.avisos, num0 = c.def && c.def.numero, MP0 = MP().desenhos, BP = MP0.BP, def = b.def, q = MM().quantitativo(def), M = BP.MODELOS.ra;
    var wl = Math.round(A.w * 0.56), x0 = A.x + 2, nRot = def.furos.length + (def.cubas.length ? 1 : 0) + 1, esc = ESCALAS[ESCALAS.length - 1], i, ok = false;
    /* escolhe a escala DESENHANDO num rascunho: a primeira em que planta + vista cabem na coluna da esquerda */
    var hPl = 0, hVf = 0;
    for (i = 0; i < ESCALAS.length && !ok; i++) {
      var S = new BP.Desenho(M), pp = MP0.planta(S, def, 0, 0, ESCALAS[i]), ff = MP0.frontal(S, def, 0, pp.base + 10, ESCALAS[i]);
      if (def.L * 1000 / ESCALAS[i] + nRot * 7 + 24 <= wl && pp.base + ff.h + 46 + nRot * 7 <= A.h - 40 && !BP.sobreposicoes({ caixasTexto: S.cx, segmentosCota: S.cs }).length) {   /* e nenhum número de cota cruzando outra cota nesta escala */ esc = ESCALAS[i]; ok = true; hPl = pp.base; hVf = ff.h; }
    }
    if (!ok) avisos.push("Página " + num0 + " (" + b.rotulo + "): a bancada não cabe em 1:20, 1:25 nem 1:50 nesta folha.");
    var escTxt = "1:" + esc, D0 = new BP.Desenho(M), y = A.y + 2;
    /* PLANTA (esquerda, em cima) e VISTA FRONTAL (esquerda, embaixo) */
    var hT = d.titulo(D, x0 + 2, y, "PLANTA DA PEÇA - " + b.rotulo, escTxt, 1), xP = x0 + 8 + nRot * 7, yP = y + hT + nRot * 7 + 6;
    var pl = MP0.planta(D0, def, xP, yP, esc), yV = pl.base + 10;
    var hT2 = d.titulo(D, x0 + 2, yV, "VISTA FRONTAL - " + b.rotulo, escTxt, 2); yV += hT2 + 4;
    var vf = MP0.frontal(D0, def, xP, yV, esc);
    /* IMAGEM 3D (direita, em cima) */
    var xR = A.x + wl + 4, wR = A.w - wl - 8, yI = A.y + 2, hI = Math.round(A.h * 0.27);
    var h3 = d.titulo(D, xR, yI, "IMAGEM ESQUEMÁTICA - " + b.rotulo, "SEM ESCALA", 3), yi = yI + h3 + 2, hF = hI - h3 - 2, foto = null;
    if (F && F.temFoto) {
      var bx = b.m.pts ? GEO().bbox(b.m.pts) : [b.m.x - 1, b.m.z - 1, b.m.x + 1, b.m.z + 1], bb = { x0: bx[0] - 0.4, z0: bx[1] - 0.4, x1: bx[2] + 0.4, z1: bx[3] + 0.4, y0: num(b.m.h0, 0) - 0.05, y1: num(b.m.h1, 1.2) + 0.4 };
      foto = F.fotoDe("marm-" + b.m.id, F.argsIso(bb, 45));
    }
    if (foto) {
      var wm = Math.min(wR, hF * foto.w / foto.h), hm = wm * foto.h / foto.w;
      D.add('<image data-im="' + foto.key + '" x="' + n(xR) + '" y="' + n(yi) + '" width="' + n(wm) + '" height="' + n(hm) + '" preserveAspectRatio="none" href="' + foto.href + '"/>'); D.ret(xR, yi, wm, hm, "ARQ-FINA");
    } else {
      D.ret(xR, yi, wR, hF, "ARQ-FINA");
      D.texto(xR + wR / 2, yi + hF / 2 - 1, "IMAGEM 3D DA BANCADA: ABRA O MODELO NO BIM PARA GERAR", T.nota, { al: "C", cor: VERMELHO });
      D.texto(xR + wR / 2, yi + hF / 2 + 3, "(A FOTO SAI DA PRÓPRIA CENA 3D; NADA É DESENHADO POR FORA)", T.nota * 0.9, { al: "C", cor: VERMELHO });
      avisos.push("Página " + num0 + " (" + b.rotulo + "): a imagem 3D da bancada não saiu — o 3D do BIM não está aberto.");
    }
    /* DETALHE DA BORDA (direita, no meio) */
    var yD = yI + hI + 6, hT3 = d.titulo(D, xR, yD, "DETALHE DA BORDA - " + b.rotulo, "1:2", 4), db = MP0.detalheBorda(D0, def, xR + 4, yD + hT3 + 4);
    /* QUADRO MARMORARIA + LISTA DE PEÇAS (direita, embaixo) */
    var yT = yD + hT3 + 4 + db.h + 4, Qd = QD(), mat = txt(def.pedra && def.pedra.nome) ? (txt(def.pedra.nome) + (def.pedra.tipo ? " (" + def.pedra.tipo + ")" : "")).toUpperCase() : { t: "informe", cor: VERMELHO };
    var t1 = Qd.tabela(D, xR, yT, wR, "MARMORARIA", [{ t: "CÓD", f: 0.8, al: "C" }, { t: "LEGENDA", f: 2.4, al: "E" }, { t: "QTD", f: 0.7, al: "C" }, { t: "MATERIAL", f: 2.4, al: "E" }, { t: "AMBIENTE", f: 1.6, al: "E" }],
      [[b.rotulo, b.nome, "01", mat, b.ambiente || { t: "informe", cor: VERMELHO }]]);
    var ls = MP0.lista(def, q), t2 = Qd.tabela(D, xR, yT + t1.h + 5, wR, "LISTA DE PEÇAS", [{ t: "PEÇA", f: 0.8, al: "C" }, { t: "DESCRIÇÃO", f: 2.2, al: "E" }, { t: "DIMENSÕES (MM)", f: 2.2, al: "C" }, { t: ["ÁREA", "(M²)"], f: 1, al: "D" }], ls.linhas.map(function (l) { return l.total ? { total: [l.total[0], l.total[1], "", l.total[3]] } : [l[0], l[1], l[2], l[3]]; }));
    var yN = yT + t1.h + 5 + t2.h + 6;
    D.texto(xR, yN + T.nota, "IMPRESCINDÍVEL A REALIZAÇÃO DE MEDIÇÃO IN LOCO", T.tabelaCab * 0.9, { peso: 0.2 });
    var yq = yN + T.nota * 3;
    ["Cotas em milímetros, a partir da borda esquerda e da frente da peça. Conferir o gabarito da cuba e da torneira na obra.", "Acrescentar o percentual de perda na soma da compra do material."].forEach(function (nt) {
      AP().quebrar(nt, T.nota * 0.9, wR).forEach(function (ln) { D.texto(xR, yq, ln, T.nota * 0.9); yq += T.nota * 1.4; });
    });
    var yp = yq + T.nota * 0.8;
    arr(def.avisos).concat(arr(def.pendencias)).slice(0, 3).forEach(function (s) { AP().quebrar("PENDÊNCIA: " + txt(s), T.nota * 0.9, wR).forEach(function (ln) { if (yp < A.y + A.h - 1) { D.texto(xR, yp, ln, T.nota * 0.9, { cor: VERMELHO }); yp += T.nota * 1.4; } }); });
    avisos.push("Página " + num0 + " (" + b.rotulo + "): a vista lateral da bancada não existe no motor de marmoraria (planta, vista frontal e detalhe da borda sim): informe se a obra pede.");
    /* o desenho embutido (planta, vista, borda) vai à folha com as cotas em vermelho; a sobreposição dele é conferida à parte */
    var sob = BP.sobreposicoes({ caixasTexto: D0.cx, segmentosCota: D0.cs });
    if (sob.length) avisos.push("Página " + num0 + " (" + b.rotulo + "): " + sob.length + " sobreposição(ões) no desenho da bancada (ex.: '" + sob[0].a + "' x '" + sob[0].b + "').");
    D.add(svgDoDesenho(BP, D0));
    return { escala: escTxt, sobreposicoes: sob.length };
  }

  var ArqCadMarmoraria = { VERSAO: 1, ESCALAS: ESCALAS, bancadas: bancadas, desenhar: desenhar };
  global.ArqCadMarmoraria = ArqCadMarmoraria;
  if (typeof module !== "undefined" && module.exports) module.exports = ArqCadMarmoraria;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
