/* =====================================================================
 * blocokfabrica.js — PEÇAS DE FÁBRICA do sistema Blocok (motor PURO, ES5, sem DOM, Node-testável).
 *
 *   BlocokFabrica.gerar(resultado, { eletrica }) → lista numerada das peças especiais da obra
 *   BlocokFabrica.eletricaDoModelo(estado, paredes) → { pontos, trechos, avisos } do projeto elétrico do modelador
 *   BlocokFabrica.TIPOS                              → legenda (id, nome, cor) idêntica nas pranchas, no manual e no orçamento
 *
 * POR QUE ESTE ARQUIVO EXISTE (20/12/2026, pedido do Rogério para a apresentação à franquia Blocok)
 * Hoje o EPS é retirado NA OBRA (soprador/maçarico) onde passa pilarete, verga, contraverga e cinta: tempo, perda
 * de material e fumaça. Aqui a peça sai da FÁBRICA já com o recorte do EPS e, no lugar do EPS, uma FÔRMA
 * REMOVÍVEL com desmoldante: na obra a fôrma é sacada, a armadura entra e o concreto é lançado — as duas faces
 * da peça continuam sendo a fôrma. Cada peça assim é uma "peça F" (F-PIL, F-VER, F-CVE, F-CIN, F-ENC), numerada
 * (F001, F002…) e com cor de legenda. Quando há projeto elétrico, a peça que leva caixa 4x2/4x4 e eletroduto
 * embutido é a "peça E" (E001…), com as pontas MACHO e FÊMEA do eletroduto já nas bordas da peça.
 *
 * O QUE É DADO DO MOTOR E O QUE É PREMISSA (nada inventado)
 *  · Onde a peça é cortada: interseção da peça com as faixas de reforço do BlocokExec (pilaretes, vergas,
 *    contravergas, cintas — as MESMAS que a prancha de paginação desenha). Profundidade do recorte = núcleo de EPS
 *    do catálogo (EPS inteiro retirado; as faces de microconcreto ficam e viram fôrma do concreto).
 *  · Volume de EPS = área do recorte × núcleo. A fôrma tem as dimensões do recorte (largura × altura × núcleo);
 *    o MATERIAL da fôrma e do desmoldante é escolha da fábrica (não publicada): fica "a definir pela fábrica".
 *  · Caixa 4x2 / 4x4: dimensão NOMINAL em polegadas (4 pol = 101,6 mm; 2 pol = 50,8 mm). Conferir no catálogo
 *    do fabricante da caixa.
 *  · MACHO/FÊMEA (premissa RA, para o eletroduto de uma peça entrar na vizinha): a montagem é de baixo para cima e
 *    da esquerda para a direita; a peça já assentada oferece o MACHO na borda de CIMA ou da DIREITA e a peça que
 *    chega traz a FÊMEA na borda de BAIXO ou da ESQUERDA. Assim o eletroduto acompanha a ordem de assentamento.
 *  · Numeração: F e E têm sequências próprias (F001… e E001…), na ordem parede → peça (a ordem da paginação).
 *    Entrar um projeto elétrico depois NÃO renumera as peças F. Peça com recorte E eletroduto fica F (com marca de
 *    elétrica); peça só elétrica é E.
 *
 * Teste: node tools/test-blocokfabrica.js
 * ===================================================================== */
(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) module.exports = factory(require("./blocokexec.js"));
  else root.BlocokFabrica = factory(root.BlocokExec);
})(typeof self !== "undefined" ? self : this, function (Exec) {
  "use strict";

  var TOL = 1e-6;
  function num(v, d) { var n = +v; return isFinite(n) ? n : (d == null ? 0 : d); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function r4(n) { return Math.round((+n || 0) * 10000) / 10000; }
  function r3(n) { return Math.round((+n || 0) * 1000) / 1000; }
  function pad3(n) { return (n < 10 ? "00" : (n < 100 ? "0" : "")) + n; }

  /* LEGENDA — a mesma nas pranchas, no manual e no orçamento. cor = preenchimento da peça; forte = faixa do recorte */
  var TIPOS = [
    { id: "comum", letra: "", curto: "Comum", nome: "Peça comum (inteira 90 x 90, sem recorte)", cor: "#F1F3F5", forte: "#B8C0C8" },
    { id: "recortada", letra: "R", curto: "Recortada", nome: "Peça recortada no tamanho (meia, recorte ou L), sem EPS retirado", cor: "#FFF1B8", forte: "#D9A800" },
    { id: "F-PIL", letra: "F", curto: "F pilarete", nome: "Peça F de PILARETE: EPS retirado, fôrma removível no lugar", cor: "#C3E6C3", forte: "#2F9E44" },
    { id: "F-VER", letra: "F", curto: "F verga", nome: "Peça F de VERGA: EPS retirado, fôrma removível no lugar", cor: "#FBD5A8", forte: "#E8590C" },
    { id: "F-CVE", letra: "F", curto: "F contraverga", nome: "Peça F de CONTRAVERGA: EPS retirado, fôrma removível no lugar", cor: "#F7C6DE", forte: "#C2255C" },
    { id: "F-CIN", letra: "F", curto: "F cinta", nome: "Peça F de CINTA: EPS retirado, fôrma removível no lugar", cor: "#D8CCF4", forte: "#6741D9" },
    { id: "F-ENC", letra: "F", curto: "F enchimento", nome: "Peça F de ENCHIMENTO da cinta sob o telhado (ponta sem peça)", cor: "#BDE9E9", forte: "#0C8599" },
    { id: "E", letra: "E", curto: "E elétrica", nome: "Peça E: caixa 4x2/4x4 e eletroduto embutidos, pontas macho/fêmea", cor: "#BCD8F8", forte: "#1971C2" }
  ];
  var PRIO = ["F-PIL", "F-VER", "F-CVE", "F-CIN"];                 // ordem de prioridade do tipo principal
  var NOMEREF = { "F-PIL": "pilarete", "F-VER": "verga", "F-CVE": "contraverga", "F-CIN": "cinta", "F-ENC": "enchimento" };
  var CAIXAS = {   // dimensão NOMINAL em polegadas (4 pol = 0,1016 m): conferir com o fabricante da caixa
    "4x2": { w: 0.0508, h: 0.1016, nome: "caixa 4x2 (nominal 4 x 2 pol, 10,2 x 5,1 cm), na vertical" },
    "4x4": { w: 0.1016, h: 0.1016, nome: "caixa 4x4 (nominal 4 x 4 pol, 10,2 x 10,2 cm)" }
  };
  function tipoDe(id) { for (var i = 0; i < TIPOS.length; i++) if (TIPOS[i].id === id) return TIPOS[i]; return TIPOS[0]; }

  /* ------------------------------------------------------------ geometria (polígonos, metros) */
  function poliRet(r) { return [[r.x, r.y], [r.x + r.w, r.y], [r.x + r.w, r.y + r.h], [r.x, r.y + r.h]]; }
  function areaAss(p) { var s = 0; for (var i = 0; i < p.length; i++) { var q = p[(i + 1) % p.length]; s += p[i][0] * q[1] - q[0] * p[i][1]; } return s / 2; }
  function ccw(p) { return areaAss(p) < 0 ? p.slice().reverse() : p; }
  /* Sutherland–Hodgman: subj recortado por clip (CONVEXO) */
  function clipConvexo(subj, clip) {
    var out = subj.slice(), c = ccw(clip), i;
    for (i = 0; i < c.length && out.length; i++) {
      var a = c[i], b = c[(i + 1) % c.length], inp = out; out = [];
      var lado = function (p) { return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); };
      for (var j = 0; j < inp.length; j++) {
        var cur = inp[j], prev = inp[(j + inp.length - 1) % inp.length], dc = lado(cur), dp = lado(prev);
        if (dc >= -1e-12) {
          if (dp < -1e-12) out.push(inter(prev, cur, dp, dc));
          out.push(cur);
        } else if (dp >= -1e-12) out.push(inter(prev, cur, dp, dc));
      }
    }
    return out;
  }
  function inter(p, q, dp, dq) { var t = dp / (dp - dq); return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; }
  function bbox(p) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    p.forEach(function (q) { x0 = Math.min(x0, q[0]); y0 = Math.min(y0, q[1]); x1 = Math.max(x1, q[0]); y1 = Math.max(y1, q[1]); });
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }
  function pt4(p) { return [r4(p[0]), r4(p[1])]; }

  /* retângulos de uma peça: o contorno (retângulo ou polígono do topo inclinado) menos os furos (peça em L) */
  function regioesDaPeca(p) {
    if (p.pts && p.pts.length >= 3) return [p.pts.map(function (q) { return [q[0], q[1]]; })];
    var R = Exec._ret, rs = [{ x: p.x, y: p.y, w: p.w, h: p.h }];
    arr(p.furos).forEach(function (f) { var nx = []; rs.forEach(function (r) { nx = nx.concat(R.subtrair(r, f)); }); rs = nx; });
    return rs.map(poliRet);
  }

  /* ------------------------------------------------------------ reforços da parede */
  function reforcosDe(pag) {
    var R = pag.reforcos || {}, l = [];
    function add(tipo, lista) { arr(lista).forEach(function (r) { l.push({ tipo: tipo, id: r.id, x: r.x, y: r.y, w: r.w, h: r.h, pts: r.pts || null }); }); }
    add("F-PIL", R.pilaretes); add("F-VER", R.vergas); add("F-CVE", R.contravergas); add("F-CIN", R.cintas);
    return l;
  }
  function janelasDaPeca(p, refs, nucleo) {
    var regs = regioesDaPeca(p), jan = [];
    refs.forEach(function (rf) {
      var rp = rf.pts ? rf.pts.map(function (q) { return [q[0], q[1]]; }) : poliRet(rf);
      regs.forEach(function (rg) {
        var w = clipConvexo(rp, rg);
        if (w.length < 3) return;
        var ar = Math.abs(areaAss(w)), bb = bbox(w);
        if (ar < 2e-4 || bb.w < 0.01 || bb.h < 0.01) return;           // sliver de junta
        jan.push({ tipo: rf.tipo, ref: rf.id, pts: w.map(pt4), x: r4(bb.x), y: r4(bb.y), w: r4(bb.w), h: r4(bb.h), area: r4(ar), retangular: !rf.pts && !(p.pts && p.pts.length) });
      });
    });
    /* sobreposição entre janelas retangulares da mesma peça (ex.: pilarete cruzando a cinta): a de baixo prioridade perde a parte comum */
    var out = [];
    jan.forEach(function (j) {
      var pedacos = [{ x: j.x, y: j.y, w: j.w, h: j.h }];
      if (j.retangular) out.forEach(function (o) { if (!o.retangular) return; var nx = []; pedacos.forEach(function (pd) { nx = nx.concat(Exec._ret.subtrair(pd, o)); }); pedacos = nx; });
      if (!j.retangular) { out.push(j); return; }
      pedacos.forEach(function (pd) {
        if (pd.w < 0.01 || pd.h < 0.01) return;
        out.push({ tipo: j.tipo, ref: j.ref, pts: poliRet(pd).map(pt4), x: r4(pd.x), y: r4(pd.y), w: r4(pd.w), h: r4(pd.h), area: r4(pd.w * pd.h), retangular: true });
      });
    });
    out.forEach(function (j) {
      j.profundidade = nucleo; j.volumeEpsM3 = r4(j.area * nucleo);
      j.forma = { largura: j.w, altura: j.h, profundidade: nucleo, tipo: "fôrma removível com desmoldante" };
    });
    return out;
  }

  /* ------------------------------------------------------------ elétrica */
  function normalizarEletrica(el) {
    var pontos = [], trechos = [], av = [];
    el = el || {};
    arr(el.pontos).forEach(function (p, i) {
      if (!p || p.parede == null || !isFinite(+p.x) || !isFinite(+p.y)) { av.push("Ponto elétrico " + (i + 1) + " ignorado: faltam parede, x ou y."); return; }
      var t = String(p.tipo || "").toLowerCase(), k = /4\s*x\s*4/.test(t) ? "4x4" : (/4\s*x\s*2/.test(t) ? "4x2" : t);
      pontos.push({ id: p.id != null ? String(p.id) : "PT" + (i + 1), parede: String(p.parede), x: +p.x, y: +p.y, tipo: k || "4x2", rotulo: p.rotulo || "" });
    });
    arr(el.trechos).forEach(function (t, i) {
      var a = t && (t.p1 || t.a), b = t && (t.p2 || t.b);
      function xy(q) { return q ? (Array.isArray(q) ? [+q[0], +q[1]] : [+q.x, +q.y]) : null; }
      a = xy(a); b = xy(b);
      if (!t || t.parede == null || !a || !b || !isFinite(a[0]) || !isFinite(a[1]) || !isFinite(b[0]) || !isFinite(b[1])) { av.push("Eletroduto " + (i + 1) + " ignorado: faltam parede ou pontas."); return; }
      trechos.push({ id: t.id != null ? String(t.id) : "ED" + (i + 1), parede: String(t.parede), p1: a, p2: b, dn: t.dn != null && isFinite(+t.dn) ? +t.dn : null });
    });
    return { pontos: pontos, trechos: trechos, avisos: av };
  }
  /* segmento (a→b) recortado pelo retângulo r (Liang–Barsky): { t0, t1 } ou null */
  function recorteSeg(a, b, r) {
    var dx = b[0] - a[0], dy = b[1] - a[1], t0 = 0, t1 = 1, ok = true;
    function lim(p, q) { if (Math.abs(p) < 1e-12) { if (q < -1e-9) ok = false; return; } var t = q / p; if (p < 0) { if (t > t1) ok = false; else if (t > t0) t0 = t; } else { if (t < t0) ok = false; else if (t < t1) t1 = t; } }
    lim(-dx, a[0] - r.x); lim(dx, r.x + r.w - a[0]); lim(-dy, a[1] - r.y); lim(dy, r.y + r.h - a[1]);
    return ok && t1 - t0 > 1e-9 ? { t0: t0, t1: t1 } : null;
  }
  function distSeg(p, a, b) {
    var dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy, t = l2 > 1e-12 ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l2)) : 0;
    return Math.sqrt(Math.pow(p[0] - a[0] - t * dx, 2) + Math.pow(p[1] - a[1] - t * dy, 2));
  }
  /* qual borda da peça um ponto (já sobre o retângulo) toca: topo/dir (macho) ou base/esq (fêmea) */
  function bordaDe(p, rc) {
    var e = 0.004, topo = Math.abs(p[1] - (rc.y + rc.h)) < e, dir = Math.abs(p[0] - (rc.x + rc.w)) < e, base = Math.abs(p[1] - rc.y) < e, esq = Math.abs(p[0] - rc.x) < e;
    if (topo) return "topo"; if (dir) return "direita"; if (base) return "base"; if (esq) return "esquerda";
    return null;
  }
  function ponta(borda) {
    if (borda === "topo" || borda === "direita") return "macho";
    if (borda === "base" || borda === "esquerda") return "fêmea";
    return null;
  }

  /* ------------------------------------------------------------ GERAR */
  function gerar(res, op) {
    op = op || {};
    var avisos = [], pecasF = [], pecasE = [], porParede = {}, nF = 0, nE = 0, resumo = { paredes: 0, pecasTotal: 0, comuns: 0, recortadas: 0, F: { "F-PIL": 0, "F-VER": 0, "F-CVE": 0, "F-CIN": 0, "F-ENC": 0 }, totalF: 0, totalE: 0, janelas: 0, volumeEpsM3: 0, areaFormaM2: 0, eletrodutoM: 0, caixas: 0 };
    if (!res || !arr(res.paredes).length) return { ok: false, pecas: [], eletricas: [], todas: [], porParede: {}, resumo: resumo, legenda: TIPOS, eletrica: { estado: "aguardando", pontos: [], trechos: [] }, avisos: ["Resultado do Blocok vazio."] };
    var el = normalizarEletrica(op.eletrica), temEl = el.pontos.length > 0 || el.trechos.length > 0;
    el.avisos.forEach(function (a) { avisos.push(a); });
    var todasInfo = [];
    res.paredes.forEach(function (w) {
      var pag = w && w.pag; if (!pag || !arr(pag.pecas).length) return;
      var id = String(pag.id != null ? pag.id : w.id), cat = pag.catalogo || Exec.catalogo(pag.espessura), nuc = cat && cat.nucleo ? cat.nucleo : 0.12;
      var refs = reforcosDe(pag), mapa = {}, lista = [];
      resumo.paredes++;
      arr(pag.pecas).forEach(function (p) {
        var jan = janelasDaPeca(p, refs, nuc), tipos = [];
        jan.forEach(function (j) { if (tipos.indexOf(j.tipo) < 0) tipos.push(j.tipo); });
        tipos.sort(function (a, b) { return PRIO.indexOf(a) - PRIO.indexOf(b); });
        var info = {
          parede: id, cod: p.cod, fiada: p.fiada, x: p.x, y: p.y, w: p.w, h: p.h, tipoPeca: p.tipo, peso: p.peso,
          corteTopo: p.corteTopo ? { hEsq: p.corteTopo.hEsq, hDir: p.corteTopo.hDir } : null,
          janelas: jan, tipos: tipos, tipo: tipos.length ? tipos[0] : (p.tipo !== "inteira" ? "recortada" : "comum"), categoria: tipos.length ? "F" : "comum", codigo: null, num: null,
          eletrica: null, areaRecorteM2: r4(jan.reduce(function (s, j) { return s + j.area; }, 0)), volumeEpsM3: r4(jan.reduce(function (s, j) { return s + j.volumeEpsM3; }, 0)), nucleo: nuc
        };
        if (tipos.length) { info.categoria = "F"; info.num = ++nF; info.codigo = "F" + pad3(nF); }
        mapa[p.cod] = info; lista.push(info); resumo.pecasTotal++;
      });
      /* enchimentos da cinta sob o telhado: pontas finas demais para virar peça */
      arr(pag.enchimentos).forEach(function (en) {
        var pts = arr(en.pts).map(function (q) { return [q[0], q[1]]; }), ar = pts.length >= 3 ? Math.abs(areaAss(pts)) : num(en.area), bb = pts.length >= 3 ? bbox(pts) : { x: en.x, y: en.y, w: en.w, h: en.hMax };
        nF++;
        var info = {
          parede: id, cod: null, fiada: en.fiada, x: r4(bb.x), y: r4(bb.y), w: r4(bb.w), h: r4(bb.h), tipoPeca: "enchimento", peso: null, corteTopo: null, semPeca: true,
          janelas: [{ tipo: "F-ENC", ref: "enchimento", pts: pts.map(pt4), x: r4(bb.x), y: r4(bb.y), w: r4(bb.w), h: r4(bb.h), area: r4(ar), retangular: false, profundidade: nuc, volumeEpsM3: r4(ar * nuc), forma: { largura: r4(bb.w), altura: r4(bb.h), profundidade: nuc, tipo: "fôrma removível com desmoldante" } }],
          tipos: ["F-ENC"], tipo: "F-ENC", categoria: "F", num: nF, codigo: "F" + pad3(nF), eletrica: null, areaRecorteM2: r4(ar), volumeEpsM3: r4(ar * nuc), nucleo: nuc
        };
        lista.push(info);
      });
      porParede[id] = { id: id, nome: w.nome || pag.nome || "", pecas: lista, mapa: mapa, nucleo: nuc };
      /* elétrica desta parede */
      if (temEl) {
        var pts = el.pontos.filter(function (q) { return q.parede === id; }), trs = el.trechos.filter(function (q) { return q.parede === id; });
        var recs = lista.filter(function (i0) { return !i0.semPeca; });
        function pecaEm(x, y) {
          for (var i = 0; i < recs.length; i++) { var r = recs[i]; if (x >= r.x - 1e-3 && x <= r.x + r.w + 1e-3 && y >= r.y - 1e-3 && y <= r.y + r.h + 1e-3) return r; }
          return null;
        }
        function eletDe(r) { return r.eletrica || (r.eletrica = { caixas: [], eletrodutos: [] }); }
        pts.forEach(function (q) {
          var r = pecaEm(q.x, q.y);
          if (!r) { avisos.push("Parede " + id + ": ponto elétrico " + q.id + " (" + r4(q.x) + "; " + r4(q.y) + ") cai fora das peças (junta, vão ou fora da parede): mover."); return; }
          var cx = CAIXAS[q.tipo] || null;
          eletDe(r).caixas.push({ id: q.id, tipo: q.tipo, rotulo: q.rotulo, x: r4(q.x), y: r4(q.y), lx: r4(q.x - r.x), ly: r4(q.y - r.y), nicho: cx ? { w: cx.w, h: cx.h, descricao: cx.nome } : null });
          r.janelas.forEach(function (j) { if (q.x >= j.x - 1e-3 && q.x <= j.x + j.w + 1e-3 && q.y >= j.y - 1e-3 && q.y <= j.y + j.h + 1e-3) avisos.push("Parede " + id + ": caixa " + q.id + " cai dentro da faixa de reforço " + j.ref + ": mover."); });
        });
        trs.forEach(function (t) {
          recs.forEach(function (r) {
            var c = recorteSeg(t.p1, t.p2, r); if (!c) return;
            var a = [t.p1[0] + (t.p2[0] - t.p1[0]) * c.t0, t.p1[1] + (t.p2[1] - t.p1[1]) * c.t0], b = [t.p1[0] + (t.p2[0] - t.p1[0]) * c.t1, t.p1[1] + (t.p2[1] - t.p1[1]) * c.t1];
            var comp = Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2)); if (comp < 0.005) return;
            function fim(t0, ponto, verdadeiro) {
              var br = bordaDe(ponto, r);
              if (!verdadeiro && br) return { tipo: ponta(br), borda: br };           // atravessa a borda da peça: encaixe com a vizinha
              if (!verdadeiro) return { tipo: "espera", borda: null };
              var cx = pts.filter(function (q) { return Math.sqrt(Math.pow(q.x - ponto[0], 2) + Math.pow(q.y - ponto[1], 2)) <= 0.12; })[0];
              if (cx) return { tipo: "caixa", borda: br, caixa: cx.id };
              return br ? { tipo: ponta(br), borda: br, extremidade: true } : { tipo: "espera", borda: null };
            }
            var e0 = fim(c.t0, a, c.t0 <= 1e-9), e1 = fim(c.t1, b, c.t1 >= 1 - 1e-9);
            eletDe(r).eletrodutos.push({ id: t.id, dn: t.dn, x0: r4(a[0]), y0: r4(a[1]), x1: r4(b[0]), y1: r4(b[1]), lx0: r4(a[0] - r.x), ly0: r4(a[1] - r.y), lx1: r4(b[0] - r.x), ly1: r4(b[1] - r.y), comprimento: r4(comp),
              ponta0: e0.tipo, borda0: e0.borda, ponta1: e1.tipo, borda1: e1.borda });
            r.janelas.forEach(function (j) { if (recorteSeg(a, b, j)) avisos.push("Parede " + id + ": eletroduto " + t.id + " cruza a faixa de reforço " + j.ref + " na peça " + r.cod + ": conferir o traçado."); });
          });
        });
        recs.forEach(function (r) { if (r.eletrica && !r.eletrica.caixas.length && !r.eletrica.eletrodutos.length) r.eletrica = null; });
      }
    });
    /* E-only recebe número depois de todas as F: entrar o projeto elétrico não renumera as F */
    res.paredes.forEach(function (w) {
      var pg = w && w.pag; if (!pg) return; var P = porParede[String(pg.id != null ? pg.id : w.id)]; if (!P) return;
      P.pecas.forEach(function (i0) { if (i0.eletrica && i0.categoria !== "F") { i0.categoria = "E"; i0.tipo = "E"; i0.tipos = ["E"]; i0.num = ++nE; i0.codigo = "E" + pad3(nE); } });
    });
    /* listas ordenadas e resumo */
    res.paredes.forEach(function (w) {
      var pg = w && w.pag; if (!pg) return; var P = porParede[String(pg.id != null ? pg.id : w.id)]; if (!P) return;
      P.pecas.forEach(function (i0) {
        todasInfo.push(i0);
        if (i0.categoria === "comum") resumo.comuns++;
        else if (i0.categoria === "F") {
          pecasF.push(i0); resumo.totalF++; resumo.F[i0.tipo] = (resumo.F[i0.tipo] || 0) + 1;
          i0.janelas.forEach(function (j) { resumo.janelas++; resumo.areaFormaM2 += j.area; });
          resumo.volumeEpsM3 += i0.volumeEpsM3;
          if (i0.tipoPeca !== "inteira" && i0.cod) resumo.recortadas += 0;
        } else if (i0.categoria === "E") { pecasE.push(i0); resumo.totalE++; }
        if (i0.categoria === "comum" && i0.tipo === "recortada") { resumo.recortadas++; resumo.comuns--; }
        if (i0.eletrica) { resumo.caixas += i0.eletrica.caixas.length; i0.eletrica.eletrodutos.forEach(function (e) { resumo.eletrodutoM += e.comprimento; }); }
      });
    });
    resumo.volumeEpsM3 = r4(resumo.volumeEpsM3); resumo.areaFormaM2 = r4(resumo.areaFormaM2); resumo.eletrodutoM = r3(resumo.eletrodutoM);
    var eletrica = { estado: temEl ? "projetada" : "aguardando", pontos: el.pontos, trechos: el.trechos,
      mensagem: temEl ? (resumo.totalE + " peça(s) E e " + resumo.caixas + " caixa(s) no total (as peças F com eletroduto contam nas caixas)") : "Aguardando projeto elétrico — as peças E serão geradas automaticamente quando o projeto elétrico for feito no sistema." };
    return { ok: true, pecas: pecasF, eletricas: pecasE, todas: todasInfo, porParede: porParede, resumo: resumo, legenda: TIPOS, eletrica: eletrica, avisos: avisos,
      infoPeca: function (parede, cod) { var P = porParede[String(parede)]; return P ? (P.mapa[cod] || null) : null; } };
  }

  /* ------------------------------------------------------------ elétrica do MODELADOR
     estado.instalacoes.pecas = [{ id, peca:"caixa_4x2|caixa_4x4|…", sistema:"eletrica", x, y, z }]   (y para cima)
     estado.instalacoes.trechos = [{ id, sistema:"eletrica", p1:{x,y,z}, p2:{x,y,z}, dn? }]
     paredes = obra.paredes do BlocokModelo.obra: { id, planta:{p1:[x,z], p2:[x,z]}, espessura (cm), base (m), altura }
     (a mesma convenção de js/eletracado.js, js/blocokmodelo.js e js/blocokexecui.js: plano = x e z do mundo).
     Só entram caixas de parede (4x2, 4x4) e eletrodutos com AS DUAS pontas dentro da laje da parede (descidas e
     trechos horizontais embutidos); o que corre no teto/laje e o que só encosta na parede fica de fora (avisa). */
  function eletricaDoModelo(estado, paredes) {
    var inst = (estado && estado.instalacoes) || {}, pontos = [], trechos = [], avisos = [], ws = [];
    arr(paredes).forEach(function (w) {
      var P = w && w.planta; if (!P || !P.p1 || !P.p2) return;
      var dx = P.p2[0] - P.p1[0], dz = P.p2[1] - P.p1[1], L = Math.sqrt(dx * dx + dz * dz); if (L < 0.1) return;
      ws.push({ id: String(w.id), p1: P.p1, ux: dx / L, uz: dz / L, L: L, meia: num(w.espessura, 15) / 200 + 0.03, base: num(w.base, 0), alt: num(w.altura, 3) });
    });
    function proj(p, w) { var rx = p.x - w.p1[0], rz = p.z - w.p1[1], s = rx * w.ux + rz * w.uz, perp = Math.abs(rx * w.uz - rz * w.ux); return { s: s, perp: perp, y: p.y - w.base }; }
    function dentro(p, w) { var q = proj(p, w); return q.perp <= w.meia && q.s >= -0.05 && q.s <= w.L + 0.05 && q.y >= -0.05 && q.y <= w.alt + 0.3 ? q : null; }
    arr(inst.pecas).forEach(function (k) {
      if (!k || k.sistema !== "eletrica" || !/^caixa_4x[24]$/.test(String(k.peca))) return;
      for (var i = 0; i < ws.length; i++) {
        var q = dentro({ x: num(k.x), y: num(k.y), z: num(k.z) }, ws[i]);
        if (q) { pontos.push({ id: String(k.id), parede: ws[i].id, x: r4(q.s), y: r4(q.y), tipo: String(k.peca).replace("caixa_", "") }); return; }
      }
    });
    var fora = 0;
    arr(inst.trechos).forEach(function (t) {
      if (!t || t.sistema !== "eletrica" || !t.p1 || !t.p2) return;
      for (var i = 0; i < ws.length; i++) {
        var a = dentro({ x: num(t.p1.x), y: num(t.p1.y), z: num(t.p1.z) }, ws[i]), b = dentro({ x: num(t.p2.x), y: num(t.p2.y), z: num(t.p2.z) }, ws[i]);
        if (a && b) { trechos.push({ id: String(t.id), parede: ws[i].id, p1: [r4(a.s), r4(a.y)], p2: [r4(b.s), r4(b.y)], dn: t.dn != null && isFinite(+t.dn) ? +t.dn : null }); return; }
        if (a || b) { fora++; return; }
      }
    });
    if (fora) avisos.push(fora + " eletroduto(s) entram ou saem da parede por uma ponta só (descida do teto, saída para o quadro): só o que está inteiro dentro da parede vira peça E; conferir as esperas na laje.");
    return { pontos: pontos, trechos: trechos, avisos: avisos };
  }

  return { TIPOS: TIPOS, CAIXAS: CAIXAS, NOMEREF: NOMEREF, tipoDe: tipoDe, gerar: gerar, eletricaDoModelo: eletricaDoModelo, normalizarEletrica: normalizarEletrica,
    _clipConvexo: clipConvexo, _recorteSeg: recorteSeg };
});
