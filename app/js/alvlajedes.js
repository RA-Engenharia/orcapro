/* =====================================================================
 * alvlajedes.js (AlvLajeDes) — AS FOLHAS DE ARMAÇÃO DA LAJE no caderno da alvenaria estrutural (27/12/2026).
 *
 * Pedido do Rogério: "gerar a prancha nas folhas A1, A0, A2, tanto da alvenaria estrutural quanto da parte de fundação dela e de laje também. Tudo
 * detalhado na prancha certinho". Quem reparte e dimensiona é o js/alvlaje.js; o traço da barra é o MESMO da laje de concreto do sistema
 * (ConcPranchas._i.barraLaje). Aqui ficam a planta com as paredes, a divisão em folhas, a planta de montagem das vigotas e o pavimento repetido.
 *
 *   folhas(R, fmt) → [def] no formato do js/alvcaderno.js (R = AlvLaje.calcular)      grupos(R) → pavimentos iguais numa folha só
 * ⚠ Pavimento igual sai UMA vez, com a quantidade da lista vezes o número de andares: a mesma folha repetida cinco vezes é a que ninguém confere.
 * ⚠ O painel que não fechou sai marcado em vermelho, sem ferro: desenhar o que o cálculo reprovou é mandar executar.
 * Teste: node tools/test-alvlaje.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(n, a) { if (global[n]) return global[n]; if (typeof require === "function") { try { return require(a); } catch (e) {} } return null; }
  function CP() { var c = dep("ConcPranchas", "./concpranchas.js"); return c && c._i; }
  function AR() { return dep("AlvArmacao", "./alvarmacao.js"); }
  function PR() { return dep("Prancha", "./prancha.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function br(v, n) { return Number(v).toFixed(n == null ? 2 : n).replace(".", ","); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var ESCALAS = [25, 50, 75, 100, 125, 150, 200, 250], M = { e: 22, d: 12, c: 26, b: 12 };   /* margens da planta: cotas à esquerda e em cima */
  var VERM = "#c00000", TS = [0, 0.12, -0.12, 0.24, -0.24, 0.36, -0.36, 0.45, -0.45, 0.6, -0.6, 0.75, -0.75, 0.9, -0.9];   /* a negativa é mais curta que o texto dela: ele precisa deslizar para fora da parede */
  function neg(p) { return /negativ/.test(p.tipo); }

  /* ---------------------------------------------------------------- pavimentos iguais */
  function assina(P) {
    function r(x) { return Math.round(x * 100); }
    return P.grupos.map(function (g) {
      var G = g.G; return [r(G.giro), g.vigota ? 1 : 0, G.C.map(function (p) { return r(p.u) + "," + r(p.v); }).join(" "), G.F.map(function (F) { return F.map(function (p) { return r(p.u) + "," + r(p.v); }).join(" "); }).join("/"),
        G.H.concat(G.Vt).map(function (w) { return [r(w.em), r(w.a), r(w.b), r(w.t)].join(","); }).sort().join(" "),
        g.paineis.map(function (p) { return [r(p.u0), r(p.u1), r(p.v0), r(p.v1), r(p.h), p.classe, p.falha || "", p.hSugerido || "", p.serie ? p.serie.nome + "/" + p.serie.reforco : "", arr(p.det && p.det.posicoes).map(function (q) { return [q.tipo, q.borda || q.dir, q.phi, q.s, q.qtd, Math.round(q.comprimentoCm)].join(":"); }).join(";")].join("|"); }).join("#")].join("@");
    }).join("&");
  }
  function grupos(R) {
    var o = [], m = {}; arr(R && R.pavs).forEach(function (P) { var k = assina(P); if (m[k]) { m[k].pavs.push(P); return; } m[k] = { P: P, pavs: [P] }; o.push(m[k]); });
    o.forEach(function (g) { g.n = g.pavs.length; g.nome = g.n === 1 ? g.P.nome : (g.n === 2 ? g.pavs[0].nome + " e " + g.pavs[1].nome : g.pavs.slice(0, -1).map(function (p) { return p.nome; }).join(", ") + " e " + g.pavs[g.n - 1].nome); if (g.nome.length > 60) g.nome = g.n + " pavimentos iguais: " + g.pavs[0].nome + " a " + g.pavs[g.n - 1].nome; });
    return o;
  }

  /* ---------------------------------------------------------------- medidas da planta (m) e o tamanho no papel */
  function caixaDe(gs) { var b = [1e9, 1e9, -1e9, -1e9]; gs.forEach(function (g) { g.G.C.forEach(function (p) { b[0] = Math.min(b[0], p.u); b[1] = Math.min(b[1], p.v); b[2] = Math.max(b[2], p.u); b[3] = Math.max(b[3], p.v); }); g.G.H.forEach(function (w) { b[0] = Math.min(b[0], w.a); b[2] = Math.max(b[2], w.b); }); g.G.Vt.forEach(function (w) { b[1] = Math.min(b[1], w.a); b[3] = Math.max(b[3], w.b); }); }); return { u0: b[0], v0: b[1], w: b[2] - b[0], h: b[3] - b[1] }; }
  function papel(B, e) { return { w: B.w * 1000 / e + M.e + M.d, h: B.h * 1000 / e + M.c + M.b }; }
  /* ⚠ cada laje tem o sentido dela: duas lajes giradas diferente no mesmo pavimento não dividem a mesma planta */
  function porGiro(gs) { var o = []; gs.forEach(function (g) { var q = o.filter(function (x) { return Math.abs(x[0].G.giro - g.G.giro) < 0.002; })[0]; if (q) q.push(g); else o.push([g]); }); return o; }

  /* ---------------------------------------------------------------- a planta: paredes, contorno, painéis e cotas */
  function fundo(D, gs, B, e, x0, y0) {
    var s = 1000 / e, ox = x0 + M.e, oy = y0 + M.c, f = function (u, v) { return [ox + (u - B.u0) * s, oy + (v - B.v0) * s]; };
    gs.forEach(function (g) {
      var G = g.G; G.H.forEach(function (w) { var p = f(w.a, w.em - w.t / 2); D.ret(p[0], p[1], (w.b - w.a) * s, w.t * s, "EST-OCULTA"); }); G.Vt.forEach(function (w) { var p = f(w.em - w.t / 2, w.a); D.ret(p[0], p[1], w.t * s, (w.b - w.a) * s, "EST-OCULTA"); });
      D.poli(G.C.map(function (p) { return f(p.u, p.v); }), "EST-ARM-CONTORNO", true);
      G.F.forEach(function (F) { var q = F.map(function (p) { return f(p.u, p.v); }); D.poli(q, "EST-ARM-CONTORNO", true); if (q.length === 4) { D.linha(q[0][0], q[0][1], q[2][0], q[2][1], "EST-LINHA-FINA"); D.linha(q[1][0], q[1][1], q[3][0], q[3][1], "EST-LINHA-FINA"); } });
      /* o corte entre duas faixas do mesmo ambiente não é parede: linha fina, para o armador saber onde uma acaba */
      g.paineis.forEach(function (p) { ["u1", "v1"].forEach(function (n) { if (p.S[n].tem || p.solto[n] > 0.5) return; var a = n === "u1" ? f(p.u1, p.v0) : f(p.u0, p.v1), b = f(p.u1, p.v1); D.linha(a[0], a[1], b[0], b[1], "EST-LINHA-FINA"); }); });
    });
    cotas(D, gs, B, f); return f;
  }
  function cotas(D, gs, B, f) {
    function eixo(k, fim) { var l = []; gs.forEach(function (g) { var ws = k === "u" ? g.G.Vt : g.G.H; ws.forEach(function (w) { l.push(w.em); }); }); l.sort(function (a, b) { return a - b; }); var o = []; l.forEach(function (x) { if (!o.length || x - o[o.length - 1] > 0.25) o.push(x); }); void fim; return o; }
    var U = eixo("u"), V = eixo("v"), cm = function (l) { return l.slice(1).map(function (x, i) { return String(Math.round((x - l[i]) * 100)); }); }, pu = function (u) { return f(u, B.v0); }, pv = function (v) { return f(B.u0, v); };
    if (U.length > 1) D.cadeia(U.map(pu), 6, cm(U), {}); var a = pu(B.u0), b = pu(B.u0 + B.w); D.cota(a[0], a[1], b[0], b[1], 13, String(Math.round(B.w * 100)));
    if (V.length > 1) D.cadeia(V.map(pv).reverse(), 6, cm(V).reverse(), {}); a = pv(B.v0); b = pv(B.v0 + B.h); D.cota(b[0], b[1], a[0], a[1], 13, String(Math.round(B.h * 100)));
  }
  function nomeia(D, I, p, f, extra) {
    var c = f((p.u0 + p.u1) / 2, (p.v0 + p.v1) / 2), t = p.nome + "  h=" + br(p.h * 100, p.h * 100 % 1 > 0.01 ? 1 : 0), ruim = p.classe === "pendente" || p.falha;
    I.colocarTexto(D, c[0], c[1], t, D.E.T.pilar, 0, 0, -1, { cor: ruim ? VERM : null, attr: ' data-laje="' + esc(p.nome) + '"' }); if (extra) I.colocarTexto(D, c[0], c[1] + 4, extra, D.E.T.barra, 0, 0, 1, { cor: ruim ? VERM : null });
  }
  /* primeiro todos os traços, depois os textos: assim o rótulo de uma barra enxerga a barra do vizinho e não cai em cima dela */
  function duasPassadas(D, fn) {
    var tx = D.texto, li = D.linha, se = D.seta, lq = D.livreQ; D.texto = function () {}; D.livreQ = function () { return true; }; try { fn(); } finally { D.texto = tx; D.livreQ = lq; }
    D.linha = function () {}; D.seta = function () {}; try { fn(); } finally { D.linha = li; D.seta = se; }
  }
  function plantaMacica(D, gs, B, e, x0, y0, modo, id) {
    var I = CP(), t = papel(B, e), f, ehNeg = modo === "neg"; D.abreBloco("LAJE-" + id + "-" + modo.toUpperCase(), e, x0, y0, t.w, t.h); f = fundo(D, gs, B, e, x0, y0); var ps = []; gs.forEach(function (g) { ps = ps.concat(g.paineis); });
    ps.forEach(function (p) { if (p.classe !== "pendente") return; var a = f(p.u0, p.v0), b = f(p.u1, p.v1); D.hachura(a[0], a[1], b[0] - a[0], b[1] - a[1], 3, "EST-HACHURA"); });
    var com = ps.filter(function (p) { return p.det && !p.falha; });
    duasPassadas(D, function () { com.forEach(function (p) { var l = { nome: p.nome, lm: p.lm, h: p.h * 100 }, G = I.lajeGeom(l); p.det.posicoes.filter(function (q) { return neg(q) === ehNeg; }).forEach(function (q0) {
      var q = {}; Object.keys(q0).forEach(function (z) { q[z] = q0[z]; }); var c0 = f(p.u0, p.v0), c1 = f(p.u1, p.v1), t0 = f(B.u0, B.v0), t1 = f(B.u0 + B.w, B.v0 + B.h), dois = q.tipo === "negativa" || q.tipo === "negativa-balanco" || (q.trecho && p.classe === "balanco");
      if (/borda/.test(q.tipo)) q.tsTexto = TS; q.areaTexto = dois ? [t0[0], t0[1], t1[0], t1[1]] : [c0[0], c0[1], c1[0], c1[1]]; if (q.pecas) { q.qtd = q.nFaixa; q.nota = "(" + q.pecas + " peças, emenda de " + q.l0 + ")"; }
      if (ehNeg) q.faixaEm = 0.24; I.barraLaje(D, null, l, G, q, f, e, 10 / e); }); }); });
    D.bit(); ps.forEach(function (p) { nomeia(D, I, p, f, p.classe === "pendente" ? "sem armação: ver aviso" : (p.falha ? "não passa" + (p.hSugerido ? ": usar h=" + p.hSugerido : "") : "")); }); D.fechaBloco(); return t;
  }
  function plantaVigota(D, gs, B, e, x0, y0, id) {
    var I = CP(), t = papel(B, e), f; D.abreBloco("LAJE-" + id + "-VIGOTAS", e, x0, y0, t.w, t.h); f = fundo(D, gs, B, e, x0, y0); var ps = []; gs.forEach(function (g) { ps = ps.concat(g.paineis); });
    ps.forEach(function (p) {
      if (!p.serie) return; var k, i = p.serie.intereixo / 100, W = p.x === "u" ? p.v1 - p.v0 : p.u1 - p.u0, n = p.nVig, ini = (W - (n - 1) * i) / 2; if (ini < 0) { i = W / n; ini = i / 2; }
      for (k = 0; k < n; k++) { var c = (p.x === "u" ? p.v0 : p.u0) + ini + k * i, a = p.x === "u" ? f(p.u0, c) : f(c, p.v0), b = p.x === "u" ? f(p.u1, c) : f(c, p.v1); D.linha(a[0], a[1], b[0], b[1], "EST-LINHA-FINA"); }
      var m = p.x === "u" ? p.v0 + W * 0.28 : p.u0 + W * 0.28, q0 = p.x === "u" ? f(p.u0 + 0.15, m) : f(m, p.v0 + 0.15), q1 = p.x === "u" ? f(p.u1 - 0.15, m) : f(m, p.v1 - 0.15), d = Math.sqrt(Math.pow(q1[0] - q0[0], 2) + Math.pow(q1[1] - q0[1], 2)) || 1, ux = (q1[0] - q0[0]) / d, uy = (q1[1] - q0[1]) / d;
      D.linha(q0[0], q0[1], q1[0], q1[1], "EST-ARM-CONTORNO"); D.seta(q0[0], q0[1], ux, uy, 2.4); D.seta(q1[0], q1[1], -ux, -uy, 2.4);
    });
    ps.forEach(function (p) { nomeia(D, I, p, f, p.serie ? p.nVig + " vigotas C=" + Math.round(p.compVig * 100) : (p.falha || "sem laje pronta: ver aviso")); }); D.fechaBloco(); return t;
  }

  /* ---------------------------------------------------------------- listas */
  function elems(P, modo, vezes) {
    var o = []; P.paineis.forEach(function (p) {
      if (!p.det || p.falha || p.vigota) return; var l = p.det.posicoes.filter(function (q) { return modo === "tudo" || neg(q) === (modo === "neg"); }).map(function (q) { var c = {}; Object.keys(q).forEach(function (k) { c[k] = q[k]; }); c.qtd *= vezes; c.totalM = c.qtd * c.comprimentoCm / 100; c.kg = q.kg * vezes; return c; });
      if (l.length) o.push({ titulo: p.nome + " h=" + br(p.h * 100, 0), posicoes: l, vol: modo === "neg" ? 0 : p.du * p.dv * p.h * vezes, ref: p.nome });
    }); return o;
  }
  function colunas(its, H) { var c = [], a = null; its.forEach(function (t) { if (!a || a.h + t.h + 6 > H) { a = { w: 0, h: 0, l: [] }; c.push(a); } a.l.push(t); a.w = Math.max(a.w, t.w); a.h += t.h + 6; }); c.w = c.reduce(function (s, q) { return s + q.w + 6; }, 0); return c; }
  function poeColunas(D, cs, xd, y0) { var x = xd - cs.w; cs.forEach(function (c) { var y = y0; c.l.forEach(function (t) { t.des(D, x, y); y += t.h + 6; }); x += c.w + 6; }); return xd - cs.w; }
  function notaDe(R, modo, n) {
    var o = R.opcoes, cob = null; R.pavs.forEach(function (P) { P.paineis.forEach(function (p) { if (!cob && p.r && p.r.ok) cob = p.r.entrada; }); });
    return "Medidas em centímetros. Concreto fck " + br(o.fck, 0) + " MPa." + (cob ? " Cobrimento de " + br(cob.cobrimentoPos, 1) + " cm." : "") + " Uma barra por faixa; a seta dupla marca onde ela se repete." + (modo !== "pos" ? " A negativa fica sobre espaçadores, para não descer na concretagem." : "") + (n > 1 ? " A lista já soma os " + n + " pavimentos." : "");
  }
  function cab(D, ar, tit, nota) { D.texto(ar.x + 4, ar.y + 7, tit, D.E.T.titulo, { peso: 0.2, cam: "EST-TITULO" }); if (nota) D.texto(ar.x + 4, ar.y + 12, nota, 2.5); }

  /* ---------------------------------------------------------------- as folhas de um grupo de lajes maciças */
  function defsMacica(R, g, gs, k, fmt) {
    var I = CP(), A = AR(), id = "p" + g.P.i + (k ? "-" + (k + 1) : ""), B = caixaDe(gs), Pq = { paineis: [] }, tit = "ARMAÇÃO DA LAJE DE TETO - " + g.nome.toUpperCase(); gs.forEach(function (q) { Pq.paineis = Pq.paineis.concat(q.paineis); });
    function novoD() { return I.novoD(I.estilo(null), []); } function lista(modo) { return A.itensTabela(I.estilo(null), elems(Pq, modo, g.n)); }
    /* cabe tudo numa folha em 1:25 ou 1:50? lado a lado ou uma em cima da outra, com a lista na direita */
    function arranjo(ar) { var c = colunas(lista("tudo"), ar.h - 26), W = ar.w - 8 - c.w, H = ar.h - 26, r = null; [25, 50].forEach(function (e) { var p = papel(B, e); if (r) return; if (2 * p.w + 8 <= W && p.h + 8 <= H) r = { lado: true, c: c, p: p, e: e }; else if (p.w <= W && 2 * (p.h + 10) <= H) r = { lado: false, c: c, p: p, e: e }; }); return r; }
    var geo = PR().geometria(fmt, "paisagem", "RA").area;
    if (arranjo(geo)) return [{ id: "lj-" + id, titulo: tit, novoD: novoD, fn: function (c) {
      var ar = c.geo.area, D = c.D, a = arranjo(ar), x = ar.x + 4, y = ar.y + 24; if (!a) return grande(c, ar, "tudo"); cab(D, ar, tit, notaDe(R, "tudo", g.n));
      ["pos", "neg"].forEach(function (m, i) { var px = x + (a.lado && i ? a.p.w + 8 : 0), py = y + (!a.lado && i ? a.p.h + 10 : 0); D.texto(px, py, m === "pos" ? "FERRO DE BAIXO (POSITIVA)" : "FERRO DE CIMA (NEGATIVA)", 3.5, { peso: 0.18, cam: "EST-TITULO" }); D.texto(px, py + 4, "ESC 1:" + a.e, D.E.T.barra); plantaMacica(D, gs, B, a.e, px, py + 2, m, id); });
      poeColunas(D, a.c, ar.x + ar.w - 2, ar.y + 20); I.legendaBitolas(D, x, ar.y + 16.6, ar.w - 8 - a.c.w); return { escala: "1:" + a.e }; } }];
    function escalaDe(ar, W) { return ESCALAS.filter(function (e) { var p = papel(B, e); return p.w <= W && p.h <= ar.h - 26; })[0] || 300; }
    function grande(c, ar, modo) {
      var D = c.D, l = lista(modo), cs = colunas(l, ar.h - 26), so = cs.w > 0.42 * ar.w, e = escalaDe(ar, ar.w - 8 - (so ? 0 : cs.w)); cab(D, ar, tit + (modo === "pos" ? " - FERRO DE BAIXO (POSITIVA)" : modo === "neg" ? " - FERRO DE CIMA (NEGATIVA)" : ""), notaDe(R, modo, g.n)); plantaMacica(D, gs, B, e, ar.x + 4, ar.y + 22, modo === "tudo" ? "pos" : modo, id);
      if (!so) poeColunas(D, cs, ar.x + ar.w - 2, ar.y + 20); I.legendaBitolas(D, ar.x + 4, ar.y + 16.6, ar.w - 8 - (so ? 0 : cs.w)); return { escala: "1:" + e };
    }
    var o = []; ["pos", "neg"].forEach(function (m) {
      if (m === "neg" && !elems(Pq, m, 1).length) return; o.push({ id: "lj-" + id + "-" + m, titulo: tit + (m === "pos" ? " - POSITIVA" : " - NEGATIVA"), novoD: novoD, fn: function (c) { return grande(c, c.geo.area, m); } });
      /* a lista que tomaria quase metade da folha ganha folha própria: a planta fica na escala que se lê */
      if (colunas(lista(m), geo.h - 26).w > 0.42 * geo.w) o.push({ id: "lj-" + id + "-" + m + "-lista", titulo: tit + (m === "pos" ? " - LISTA DA POSITIVA" : " - LISTA DA NEGATIVA"), novoD: novoD, fn: function (c) { var ar = c.geo.area, cs = colunas(lista(m), ar.h - 26); cab(c.D, ar, tit + (m === "pos" ? " - LISTA DA POSITIVA" : " - LISTA DA NEGATIVA"), ""); poeColunas(c.D, cs, ar.x + 4 + cs.w, ar.y + 18); return { escala: "INDICADA" }; } });
    }); return o;
  }
  function defsVigota(R, g, gs, k) {
    var I = CP(), id = "v" + g.P.i + (k ? "-" + (k + 1) : ""), B = caixaDe(gs), ps = [], tit = "MONTAGEM DA LAJE DE VIGOTAS, TETO - " + g.nome.toUpperCase(); gs.forEach(function (q) { ps = ps.concat(q.paineis); }); if (!ps.some(function (p) { return p.serie; })) return [];
    var ln = ps.filter(function (p) { return p.serie; }).map(function (p) { return [p.nome, String(Math.round(p.vao * 100)), p.serie.nome, br(p.serie.h, 0), br(p.serie.intereixo, 0), String(p.nVig * g.n), String(Math.round(p.compVig * 100)), /informad/.test(p.serie.reforco) ? "conforme o fabricante" : p.serie.reforco, p.falha ? "NÃO PASSA" : "ok"]; }), cols = [{ t: "LAJE" }, { t: ["VÃO", "(cm)"] }, { t: "SÉRIE" }, { t: ["ALTURA", "(cm)"] }, { t: ["ENTRE", "EIXOS (cm)"] }, { t: "VIGOTAS" }, { t: ["COMPR", "(cm)"] }, { t: "REFORÇO" }, { t: "SITUAÇÃO" }];
    return [{ id: "lj-" + id, titulo: tit, novoD: function () { return I.novoD(I.estilo(null), []); }, fn: function (c) {
      var ar = c.geo.area, D = c.D, m = I.novoD(I.estilo(null), null).tabela(0, 0, cols, ln, {}), e = ESCALAS.filter(function (x) { var p = papel(B, x); return p.w + m.w + 14 <= ar.w && p.h <= ar.h - 26; })[0], baixo = false; if (!e) { baixo = true; e = ESCALAS.filter(function (x) { var p = papel(B, x); return p.w <= ar.w - 8 && p.h + m.h + 24 <= ar.h - 26; })[0] || 300; }
      cab(D, ar, tit, "Medidas em centímetros. A seta mostra o sentido das vigotas. A malha da capa e a negativa sobre as paredes seguem o projeto do fabricante da laje." + (g.n > 1 ? " A tabela já soma os " + g.n + " pavimentos." : "")); var t = plantaVigota(D, gs, B, e, ar.x + 4, ar.y + 18, id), x = baixo ? ar.x + 4 : ar.x + ar.w - m.w - 4, y = baixo ? ar.y + 24 + t.h : ar.y + 24;
      D.texto(x, y, "VIGOTAS", D.E.T.tabelaCab, { peso: 0.14 }); D.tabela(x, y + 2, cols, ln, {}); var fs = {}; ps.forEach(function (p) { if (p.serie) fs[p.serie.fonte] = 1; }); D.texto(x, y + m.h + 7, "Vão de catálogo: " + Object.keys(fs).join("; ").slice(0, 150), 2); return { escala: "1:" + e }; } }];
  }
  function folhas(R, fmt) {
    if (!R || !R.pavs || !CP() || !AR() || !PR()) return []; var o = []; fmt = fmt || "A1";
    grupos(R).forEach(function (g) {
      var mac = g.P.grupos.filter(function (q) { return !q.vigota; }), vig = g.P.grupos.filter(function (q) { return q.vigota; });
      porGiro(mac).forEach(function (gs, k) { if (gs.length) o = o.concat(defsMacica(R, g, gs, k, fmt)); }); porGiro(vig).forEach(function (gs, k) { if (gs.length) o = o.concat(defsVigota(R, g, gs, k)); });
    }); return o;
  }
  /* peso de aço e concreto de tudo, com os andares repetidos */
  function peso(R) { var I = CP(), l = [], v = 0; grupos(R).forEach(function (g) { l = l.concat(elems(g.P, "tudo", g.n)); }); if (!I || !l.length) return { kg: 0, m3: 0 }; var t = I.tabelaDe(l, null); v = t.volM3; return { kg: t.totalKg, m3: v, resumo: t.tabelaAco.resumo }; }

  var X = { folhas: folhas, grupos: grupos, elems: elems, peso: peso };
  global.AlvLajeDes = X;
  if (typeof module !== "undefined" && module.exports) module.exports = X;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
