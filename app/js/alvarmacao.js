/* =====================================================================
 * alvarmacao.js — A ARMAÇÃO EM DESENHO TÉCNICO, no caderno e no memorial da alvenaria estrutural (27/12/2026, pedido do Rogério: "mostrando toda
 * a armação em desenho técnico, aquela mesma configuração que a gente já tem").
 *
 * As vigas saem pelo MESMO desenho da viga de concreto do sistema (ConcPranchas._i.blocoViga: elevação com as barras desdobradas, corte, estribo
 * aberto). Aqui fica o que ele não tinha: o bloco sobre estacas (planta, corte e barras abertas), a malha do radier e a montagem das folhas.
 * Nada é calculado: fundação vem do js/alvfundacaodet.js; verga e viga de concreto, do resultado do js/alvestrutural.js.
 *
 *   vergas(d) → [v]        as vergas, contravergas e vigas de concreto do caderno, iguais juntas (VG1, CV1, VC1…); marca cada verga da paginação (.marca)
 *   folhas(d, det) → [{ id, titulo, novoD, fn(c) }]   as folhas para AlvCaderno.folhasDe
 *   svg(peca, op) → '<svg…>'   uma peça sozinha, para o memorial (largura em mm em op.w)
 *   tabela(elems) → html       lista de ferros e resumo por bitola, para o memorial
 * Teste: node tools/test-alvarmacao.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(n, a) { if (global[n]) return global[n]; if (typeof require === "function") { try { return require(a); } catch (e) {} } return null; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }
  function br(v, c) { return Number(v).toFixed(c == null ? 2 : c).replace(".", ","); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function natural(a, b) { return String(a).localeCompare(String(b), "pt-BR", { numeric: true }); }
  function CP() { var c = dep("ConcPranchas", "./concpranchas.js"); return c && c._i; }
  function DET() { return dep("AlvFundacaoDet", "./alvfundacaodet.js"); }
  function CD() { return dep("ConcDetalhe", "./concdetalhe.js"); }
  function fi(f) { return String(Math.round(f * 100) / 100).replace(".", ","); }
  var LARGO = 900;   /* cm: viga mais comprida que isso sai em 1:75 na folha do memorial */

  /* ---------------------------------------------------------------- VERGAS */
  function pos(lista, elem) { var D = CD(); lista.forEach(function (p, i) { p.id = "N" + (i + 1); p.elemento = elem; p.totalM = p.qtd * p.comprimentoCm / 100; p.kg = p.totalM * D.massaLinear(p.phi); }); return lista; }
  function vergas(d) {
    var C = dep("AlvCaderno", "./alvcaderno.js"), g = {}, o = [], n = { VG: 0, CV: 0, VC: 0 }; if (!C || !CD()) return o;
    arr(d && d.pavs).forEach(function (p) {
      p.paredes.slice().sort(function (a, b) { return natural(a.nome, b.nome); }).forEach(function (w) {
        arr(w.pag.vergas).forEach(function (v) {
          v.marca = null; var conc = v.modo === "concreto"; if (v.modo !== "canaleta" && !conc) return;
          var r = v.tipo === "verga" ? C.vergaDe(d, p, w, v) : null; if (conc && (!r || !r.viga)) return; if (r && !r.ok) return;   /* a que não passa não se detalha: o desenho mandaria executar o que o cálculo reprovou */
          var vao = arr(w.entrada.vaos)[v.vao] || v, L = Math.round((v.x1 - v.x0) * 100), a0 = Math.round((vao.x0 - v.x0) * 100), a1 = Math.round((v.x1 - vao.x1) * 100), nf = r && r.fiadas ? r.fiadas : 1, k = conc ? "VC" : (v.tipo === "verga" ? "VG" : "CV");
          var ch = [k, w.familia, L, a0, a1, conc ? r.viga.arm : [nf, r && r.barras ? r.barras.texto : "", r && r.estribo ? r.estribo.texto : ""].join()].join("|"), q = g[ch];
          if (!q) { q = g[ch] = conc ? deConcreto(r, a0, a1) : deCanaleta(w, v, r, nf, L, a0, a1); q.nome = k + (++n[k]); q.onde = []; q.vezes = 0; q.grupo = k; pos(q.posicoes, "verga " + q.nome); o.push(q); }
          q.vezes++; var rot = w.nome + (d.pavs.length > 1 ? " (" + p.nome + ")" : ""); if (q.onde.indexOf(rot) < 0) q.onde.push(rot); v.marca = q.nome;
        });
      });
    });
    var ord = { VC: 0, VG: 1, CV: 2 }; o.sort(function (a, b) { return ord[a.grupo] - ord[b.grupo] || natural(a.nome, b.nome); });
    o.forEach(function (q) { q.legenda = "(" + q.vezes + "x) " + q.onde.slice(0, 5).join(", ") + (q.onde.length > 5 ? " +" + (q.onde.length - 5) : ""); });
    return o;
  }
  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function deConcreto(r, a0, a1) {
    var v = clone(r.viga.v), e = v.larg.esq / 2, f = v.L + v.larg.dir / 2; v.contorno = { x0: -e, x1: f }; v.apoiosMeio = [{ x: 0, larg: v.larg.esq, nome: "" }, { x: v.L, larg: v.larg.dir, nome: "" }]; v.cotas = [-e, e, v.L - v.larg.dir / 2, f]; v.b = Math.round(v.b * 10) / 10; v.cortes = [["A", e + (v.L - v.larg.esq / 2 - v.larg.dir / 2) * 0.25]]; v.esc = 25; v.fck = r.viga.fck; v.titulo = "Viga de concreto"; void a0; void a1; return v;
  }
  function deCanaleta(w, v, r, nf, L, a0, a1) {
    var b = Math.round(w.l * 1000) / 10, h = 20 * nf - 1, B = r && r.barras ? r.barras : { n: 2, fi: 8 }, ps = [{ tipo: "positiva-corrida", nome: "Ferro da canaleta", phi: B.fi, aco: "CA-50", qtd: B.n, comprimentoCm: L - 4, trecho: [2, L - 2], ganchos: [] }], E = r && r.estribo;
    /* apoio curto: a barra reta não ancora e sobe com dobra de 90° nas duas pontas (NBR 16868-1, 12.7.3 e 12.9; a conta é do js/alvestrutural.js) */
    if (r && r.ancoragem && r.ancoragem.dobra) { var pt = Math.max(5, Math.min(Math.ceil(0.85 * B.fi), h - 7)); ps[0].comprimentoCm = L - 4 + 2 * pt; ps[0].ganchos = [{ angulo: 90, pontaCm: pt }, { angulo: 90, pontaCm: pt }]; }
    if (r && r.pele && r.pele.n > 0) ps.push({ tipo: "pele", nome: "Ferro do meio da altura", phi: r.pele.fi, aco: "CA-50", qtd: r.pele.n, comprimentoCm: L - 4, trecho: [2, L - 2], ganchos: [] });
    if (E) { var s = Math.round(E.s * 1000) / 10, ne = Math.floor((L - 10) / s + 1e-6) + 1; ps.push({ tipo: "estribo", nome: "Estribo de um ramo", phi: E.fi, aco: E.fi <= 5 ? "CA-60" : "CA-50", qtd: ne, comprimentoCm: 20 * nf + 5, s: s, zonas: [{ nome: "verga inteira", x0: 5, len: (ne - 1) * s, n: ne }], ganchos: [{ angulo: 90, pontaCm: 5 }, { angulo: 90, pontaCm: 5 }] }); }
    var verga = v.tipo === "verga"; return { b: b, h: h, L: L, cob: 3, larg: { esq: 0, dir: 0 }, posicoes: ps, entrada: { phiEstribo: E ? E.fi : 5 }, forma: "umRamo", contorno: { x0: 0, x1: L }, apoiosMeio: verga ? [{ x: a0 / 2, larg: a0, nome: "" }, { x: L - a1 / 2, larg: a1, nome: "" }] : [], cotas: [0, a0, L - a1, L], cortes: [["A", a0 + (L - a0 - a1) * 0.25]], esc: 25, fiadas: nf, titulo: verga ? "Verga em canaleta" : "Contraverga em canaleta" };
  }

  /* ---------------------------------------------------------------- BLOCO: planta e corte em 1:20, barras abertas ao lado */
  var KB = 0.5;   /* mm por cm (1:20) */
  function blocoEst(D, b, x0, y0) {
    var I = CP(), T = D.E.T, k = KB, A = b.A * k, B = b.B * k, h = b.h * k, c = b.cob * k, x = x0 + 4, y = y0 + 5, nomes = b.nomes.length > 1 ? "BLOCOS " + b.nomes.join(", ") : "BLOCO " + b.nome, P = b.posicoes, ls = [], at = "";
    nomes.split(" ").forEach(function (t) { if ((at + " " + t).length > 46) { ls.push(at); at = t; } else at = at ? at + " " + t : t; }); ls.push(at);
    ls.forEach(function (t, i) { D.texto(x0, y + i * 5.4, t, 4, { peso: 0.18, attr: i ? "" : ' data-bloco-nome="' + b.nome + '"' }); }); y += ls.length * 5.4 - 1;
    D.texto(x0, y, "(" + b.nomes.length + "x) " + Math.round(b.A) + " x " + Math.round(b.B) + " x " + Math.round(b.h) + " cm, " + b.estacas + (b.estacas > 1 ? " estacas Ø" + Math.round(b.dE) + " a cada " + Math.round(b.e) : " estaca Ø" + Math.round(b.dE)) + " · ESC 1:20", T.barra); y += 12;
    var X0 = x + 8, est = b.estacas > 1 ? [-b.e / 2, b.e / 2] : [0], pr = P.filter(function (p) { return p.tipo === "principal"; })[0], su = P.filter(function (p) { return p.tipo === "superior"; })[0], de = P.filter(function (p) { return p.tipo === "deitado"; })[0], ep = P.filter(function (p) { return p.tipo === "empe"; })[0], e2 = P.filter(function (p) { return p.tipo === "empe2"; })[0], i, q, yy, FE = b.ferroEstaca, pe = FE ? 15 : 7;   /* quanto da estaca aparece abaixo do bloco (mm) */
    /* planta */
    D.abreBloco(b.nome + "-PLANTA", 20, X0 - 8, y - 8, A + 20, B + 14);
    D.ret(X0, y, A, B, "EST-ARM-CONTORNO"); est.forEach(function (e) { D.circ(X0 + A / 2 + e * k, y + B / 2, b.dE / 2 * k, "EST-OCULTA"); if (FE) D.bit(FE.phi); if (FE) for (i = 0; i < FE.n; i++) { q = dep("EstacaGaiola", "./estacagaiola.js").ini(FE.n) + 2 * Math.PI * i / FE.n; D.ponto(X0 + A / 2 + (e + Math.cos(q) * FE.raio) * k, y + B / 2 + Math.sin(q) * FE.raio * k, 0.6); } D.bit(); }); D.bit(de && de.phi); D.ret(X0 + c, y + c, A - 2 * c, B - 2 * c, "EST-ARM-ESTRIBO");
    if (pr) { D.bit(pr.phi); var fx = Math.min(b.dE, b.B - 2 * b.cob - 2) * k; for (i = 0; i < pr.qtd; i++) { yy = y + B / 2 - fx / 2 + (pr.qtd > 1 ? fx * i / (pr.qtd - 1) : fx / 2); D.linha(X0 + c + 0.5, yy, X0 + A - c - 0.5, yy, "EST-ARM-LONG-ELEV"); } }
    else { D.bit(ep.phi); for (i = 1; i < ep.qtd - 1; i++) { q = X0 + c + (A - 2 * c) * i / (ep.qtd - 1); D.linha(q, y + c, q, y + B - c, "EST-ARM-ESTRIBO"); } for (i = 1; i < e2.qtd - 1; i++) { q = y + c + (B - 2 * c) * i / (e2.qtd - 1); D.linha(X0 + c, q, X0 + A - c, q, "EST-ARM-ESTRIBO"); } }
    D.bit(); D.cota(X0, y + B, X0 + A, y + B, -5, String(Math.round(b.A))); D.cota(X0 + A, y, X0 + A, y + B, 5, String(Math.round(b.B))); if (b.estacas > 1) D.cota(X0 + A / 2 - b.e / 2 * k, y, X0 + A / 2 + b.e / 2 * k, y, 4, String(Math.round(b.e)));
    D.fechaBloco(); D.texto(X0 + A / 2, y + B + 11, "PLANTA", T.barra, { al: "C", cam: "EST-TITULO" }); y += B + 18;
    /* corte ao longo do bloco */
    D.abreBloco(b.nome + "-CORTE", 20, X0 - 8, y - 4, A + 20, h + 9 + pe);
    est.forEach(function (e) { var xe = X0 + A / 2 + (e - b.dE / 2) * k; D.poli([[xe, y + h + pe], [xe, y + h - (b.h - b.d) * k * 0.6], [xe + b.dE * k, y + h - (b.h - b.d) * k * 0.6], [xe + b.dE * k, y + h + pe]], "EST-FORMA-VISTA", false);
      if (FE) { q = FE.raio * k * (FE.n === 4 ? 0.7071 : 1); D.bit(FE.phi); [-q, q].forEach(function (dx) { var xb = X0 + A / 2 + e * k + dx; D.linha(xb, y + h - FE.sobe * k, xb, y + h + pe, "EST-ARM-LONG"); }); if (FE.diam) { D.bit(FE.phiE); q = FE.diam / 2 * k; for (var u = 0; u * FE.s * k < pe - 1; u++) D.linha(X0 + A / 2 + e * k - q, y + h + 0.8 + u * FE.s * k, X0 + A / 2 + e * k + q, y + h + 0.8 + (u + (FE.gaiola === "espiral" ? 0.5 : 0)) * FE.s * k, "EST-ARM-ESTRIBO"); } D.bit(); } });
    D.ret(X0, y, A, h, "EST-ARM-CONTORNO");
    D.bit(ep.phi); for (i = 0; i < ep.qtd; i++) { q = X0 + c + (A - 2 * c) * i / (ep.qtd - 1); D.linha(q, y + c, q, y + h - c, "EST-ARM-ESTRIBO"); }
    D.bit(de.phi); for (i = 0; i < de.qtd; i++) { q = y + c + 1.2 + (h - 2 * c - 2.4) * (de.qtd > 1 ? i / (de.qtd - 1) : 0.5); D.linha(X0 + c, q, X0 + A - c, q, "EST-ARM-ESTRIBO"); }
    D.bit(pr ? pr.phi : ep.phi); if (pr) { yy = y + b.d * k; var sb = pr.ganchos[0].pontaCm * k; D.poli([[X0 + c + 0.7, yy - sb], [X0 + c + 0.7, yy], [X0 + A - c - 0.7, yy], [X0 + A - c - 0.7, yy - sb]], "EST-ARM-LONG", false); } else D.linha(X0 + c, y + h - c, X0 + A - c, y + h - c, "EST-ARM-ESTRIBO"); if (su) { D.bit(su.phi); D.linha(X0 + c + 0.7, y + c + 0.6, X0 + A - c - 0.7, y + c + 0.6, "EST-ARM-LONG-ELEV"); } D.bit();
    D.cota(X0 + A, y, X0 + A, y + h, 5, String(Math.round(b.h))); D.fechaBloco(); if (FE) D.texto(X0 + A / 2, y + h + pe + 3.4, "O ferro desce " + Math.round(FE.desce) + " cm na estaca", T.estriboTrecho, { al: "C", cam: "EST-COTA" }); D.texto(X0 + A / 2, y + h + pe + (FE ? 8 : 5), "CORTE", T.barra, { al: "C", cam: "EST-TITULO" }); var yF = y + h + pe + (FE ? 12 : 9);
    /* barras abertas */
    var xb = X0 + A + 17, wb = 0, yb = y0 + 5 + ls.length * 5.4 + 7;
    P.forEach(function (p) {
      var rot = Math.round(p.qtd) + " Ø " + I.fmtG(p.phi) + " N" + p.id.replace(/^N/, "") + (p.s ? " C/" + I.fmtG(p.s) : "") + " C=" + Math.round(p.comprimentoCm), wr = I.larguraRotulo(D.E, rot, T.barra), kk = 0.3, w, a = ' data-pos="' + p.id + '" data-elem="' + esc(p.elemento) + '" data-qtd="' + p.qtd + '" data-phi="' + I.fmtG(p.phi) + '" data-c="' + Math.round(p.comprimentoCm) + '"';
      D.texto(xb, yb, p.nome, T.estriboTrecho); D.texto(xb, yb + 3.8, rot, T.barra, { attr: a }); yb += 6.4; D.bit(p.phi);
      if (p.dim) { w = p.dim[0] * kk; var hh = p.dim[1] * kk; D.poli([[xb + 3, yb + 3], [xb, yb], [xb + w, yb], [xb + w, yb + hh], [xb, yb + hh], [xb, yb]], "EST-ARM-ESTRIBO", false); D.texto(xb + w / 2, yb + hh + 3, I.fmtG(Math.round(p.dim[0])), T.estriboTrecho, { al: "C", cam: "EST-COTA" }); D.texto(xb + w + 1.4, yb + hh / 2 + 0.8, I.fmtG(Math.round(p.dim[1])), T.estriboTrecho, { cam: "EST-COTA" }); yb += hh + 8; w += 8; }
      else if (p.diam) { w = p.diam * kk; D.circ(xb + w / 2, yb + w / 2, w / 2, "EST-ARM-ESTRIBO"); D.texto(xb + w + 1.4, yb + w / 2 + 0.8, "Ø" + I.fmtG(Math.round(p.diam)), T.estriboTrecho, { cam: "EST-COTA" }); yb += w + 6; w += 10; }
      else { w = Math.min(p.reto * kk, 42); var g = p.ganchos.length ? p.ganchos[0].pontaCm * kk : 0; D.poli(g ? [[xb, yb], [xb, yb + g], [xb + w, yb + g], [xb + w, yb]] : [[xb, yb], [xb + w, yb]], "EST-ARM-LONG", false); D.texto(xb + w / 2, yb + g + 3, I.fmtG(Math.round(p.reto)), T.estriboTrecho, { al: "C", cam: "EST-COTA" }); if (g) D.texto(xb + w + 1.4, yb + g / 2 + 0.8, I.fmtG(p.ganchos[0].pontaCm), T.estriboTrecho, { cam: "EST-COTA" }); yb += g + 8; w += 8; }
      D.bit(); wb = Math.max(wb, w, wr, I.larguraRotulo(D.E, p.nome, T.estriboTrecho));
    });
    var wt = Math.max.apply(null, ls.map(function (t) { return I.larguraRotulo(D.E, t, 4); })); return { w: Math.max(xb + wb + 4 - x0, wt + 4), h: Math.max(yF, yb) - y0 };
  }

  /* ---------------------------------------------------------------- RADIER: as barras de baixo e as de cima, em planta */
  function radierPl(D, r, x0, y0, W, H, emb) {
    var I = CP(), T = D.E.T, C = r.contorno, X = C.map(function (p) { return p[0]; }), Z = C.map(function (p) { return p[1]; }), a = Math.min.apply(null, X), b = Math.min.apply(null, Z), w = Math.max.apply(null, X) - a, h = Math.max.apply(null, Z) - b, es = [20, 25, 50, 75, 100, 125, 150, 200, 250].filter(function (e) { return w * 1000 / e <= W - 34 && h * 1000 / e <= H - 40; })[0] || 300, k = 1000 / es, ox = x0 + 10, oy = y0 + 18, g = r.giro * Math.PI / 180, co = Math.cos(g), si = Math.sin(g);
    function P(u, v) { return [ox + ((u * co - v * si) / 100 - a) * k, oy + ((u * si + v * co) / 100 - b) * k]; }   /* cm no sentido da malha → folha */
    D.texto(x0, y0 + 5, emb ? "RADIER: FERRO DE BAIXO" : "RADIER: FERRO DE CIMA", 5, { peso: 0.18 }); D.texto(x0, y0 + 9.5, "ESC 1:" + es, T.estriboTrecho);
    D.abreBloco("RADIER-" + (emb ? "INF" : "SUP"), es, ox - 6, oy - 6, w * k + 20, h * k + 20); D.poli(C.map(function (p) { return [ox + (p[0] - a) * k, oy + (p[1] - b) * k]; }), "EST-ARM-CONTORNO", true);
    var fx = r.faixas.filter(function (f) { return (f.camada.charAt(0) === "i") === !!emb; }).sort(function (p, q) { return q.n * q.C - p.n * p.C; });
    fx.slice(0, 16).forEach(function (f) {
      var u = f.k ? 0.36 : 0.68,  v = f.v0 + (f.v1 - f.v0) * u, m = f.s[0] + (f.s[1] - f.s[0]) * (f.k ? 0.30 : 0.62), p = f.k ? P(f.s[0], v) : P(v, f.s[0]), q = f.k ? P(f.s[1], v) : P(v, f.s[1]), e0 = f.k ? P(m, f.v0) : P(f.v0, m), e1 = f.k ? P(m, f.v1) : P(f.v1, m), ang = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI, l = Math.sqrt(Math.pow(q[0] - p[0], 2) + Math.pow(q[1] - p[1], 2)) || 1, nx = (q[1] - p[1]) / l, ny = -(q[0] - p[0]) / l;
      if (ang > 90.01 || ang < -89.99) { ang += ang > 0 ? -180 : 180; nx = -nx; ny = -ny; }
      D.bit(f.phi); D.linha(p[0], p[1], q[0], q[1], "EST-ARM-LONG"); D.bit(); if (f.n > 1) { D.linha(e0[0], e0[1], e1[0], e1[1], "EST-COTA"); [e0, e1].forEach(function (z) { D.ponto(z[0], z[1], 0.5); }); }
      var rt = f.n * f.partes + " Ø " + I.fmtG(f.phi) + " N" + (f.pos ? f.pos.id.replace(/^N/, "") : "") + " C/" + I.fmtG(f.pos ? f.pos.s : 0) + " C=" + f.C + (f.partes > 1 ? " (" + f.partes + " peças, emenda de " + f.l0 + ")" : ""), t = (f.k ? 0.49 : 0.80), cx = p[0] + (q[0] - p[0]) * t + nx * 1.2, cy = p[1] + (q[1] - p[1]) * t + ny * 1.2; if (I.larguraRotulo(D.E, rt, T.barra) < l * 0.75) D.texto(cx, cy, rt, T.barra, { al: "C", rot: ang });
    });
    var pe = r.posicoes.filter(function (p) { return p.tipo === "arranque"; }); if (!emb && pe.length) {
      D.bit(pe[0].phi); arr(r.esperas).forEach(function (q) { D.circ(ox + (q[0] - a) * k, oy + (q[1] - b) * k, 0.9, "EST-ARM-LONG"); });
      D.circ(ox + 1.5, oy + h * k + 14, 0.9, "EST-ARM-LONG"); D.bit(); D.texto(ox + 5, oy + h * k + 14.8, "Espera do graute, no furo da 1ª fiada: " + pe.map(function (p) { return p.qtd + " Ø " + I.fmtG(p.phi) + " " + p.id + " C=" + p.comprimentoCm; }).join("; "), T.estriboTrecho);
    }
    D.cota(ox, oy + h * k, ox + w * k, oy + h * k, -7, String(Math.round(w * 100))); D.cota(ox + w * k, oy, ox + w * k, oy + h * k, 7, String(Math.round(h * 100))); D.fechaBloco();
    return { w: w * k + 34, h: h * k + 40 };
  }

  /* as esperas de cada parede do térreo: os furos com graute da 1ª fiada, com o ferro que sobe neles */
  function esperas(d) {
    var o = {}; arr(d && d.pavs).forEach(function (p) { if (p.i !== 0) return; p.paredes.forEach(function (w) { var g = w.g && w.g.cfg; o[w.id] = arr(w.pts).filter(function (q) { return !(q.q && q.q.semFerro) && !arr(w.entrada.vaos).some(function (v) { return num(v.y0, 0) < 0.05 && q.s > v.x0 && q.s < v.x1; }); }).map(function (q) { return { s: q.s, ch: q.q ? Math.round(q.q.x * 50) + "|" + Math.round(q.q.z * 50) : null, n: (q.q && q.q.n) || (g && g.barras) || 1, fi: (q.q && q.q.fi) || (g && g.bitola) || 10 }; }); }); });
    /* o furo do encontro sai nas duas paredes, com a mesma chave (ch): quem escolhe a peça é o js/alvfundacaodet.js */
    return o;
  }

  /* ---------------------------------------------------------------- FOLHAS */
  function desenha(D, p, x, y) { return p.tipoPeca === "estaca" ? dep("EstacaGaiola", "./estacagaiola.js").desenha(D, p, x, y, { fmtG: CP().fmtG, larguraRotulo: CP().larguraRotulo, esc: esc }) : p.tipoPeca === "bloco" ? blocoEst(D, p, x, y) : CP().blocoViga(D, null, p, x, y); }
  function itemPeca(E, p) { var m = desenha(CP().novoD(E, null), p, 0, 0); return { w: m.w, h: m.h, des: function (D, x, y) { desenha(D, p, x, y); } }; }
  function itensTabela(E, elems) {
    var I = CP(), o = [], cur = [], n = 0, tot = I.tabelaDe(elems, null), T = E.T; function poe(l, tit) { var t = I.tabelaDe(l, null), m = I.novoD(E, null).tabela(0, 0, t.cols, t.linhas, {}); o.push({ w: m.w, h: m.h + 7, des: function (D, x, y) { D.texto(x, y + 4, tit, T.tabelaCab, { peso: 0.14 }); D.tabela(x, y + 6, t.cols, t.linhas, {}); } }); }
    elems.forEach(function (e) { var l = e.posicoes.length + 1; if (n + l > 62 && cur.length) { poe(cur, "LISTA DE FERROS"); cur = []; n = 0; } cur.push(e); n += l; }); if (cur.length) poe(cur, "LISTA DE FERROS" + (o.length ? " (CONTINUAÇÃO)" : ""));
    var mr = I.novoD(E, null).tabela(0, 0, tot.resumoCols, tot.resumoLinhas, {}), wT = Math.max(mr.w, 62); o.push({ w: wT, h: mr.h + 22, des: function (D, x, y) { D.texto(x, y + 4, "RESUMO DE AÇO", T.tabelaCab, { peso: 0.14 }); D.tabela(x, y + 6, tot.resumoCols, tot.resumoLinhas, {}); D.texto(x, y + mr.h + 11, "Aço: " + Math.round(tot.totalKg) + " kg, sem perda", T.tabela); if (tot.volM3 > 0) D.texto(x, y + mr.h + 15.5, "Concreto: " + br(tot.volM3, 2) + " m³", T.tabela); } });
    return o;
  }
  /* as peças vão enchendo a folha; no fim, a lista de ferros delas */
  function montar(id, titulo, pecas, elems, nota, fmt) {
    var I = CP(); if (!I || !pecas.length) return []; var E = I.estilo(null), P = dep("Prancha", "./prancha.js"), ar = P.geometria(fmt || "A1", "paisagem", "RA").area, its = pecas.map(function (p) { return itemPeca(E, p); }).concat(itensTabela(E, elems)), area = { w: ar.w - 8, h: ar.h - 24 }, fs = I.distribuir(its, area, 12);
    return fs.map(function (f, i) {
      return { id: id + (i ? "-" + (i + 1) : ""), titulo: titulo, novoD: function (dep) { return I.novoD(I.estilo(null), dep ? [] : null); }, fn: function (c) {
        var D = c.D; D.texto(c.geo.area.x + 4, c.geo.area.y + 7, titulo + (fs.length > 1 ? " (" + (i + 1) + "/" + fs.length + ")" : ""), D.E.T.titulo, { peso: 0.2, cam: "EST-TITULO" }); if (nota) D.texto(c.geo.area.x + 4, c.geo.area.y + 12, nota, 2.5);
        f.itens.forEach(function (q) { q.it.des(D, c.geo.area.x + 4 + q.x, c.geo.area.y + 20 + q.y); }); I.legendaBitolas(D, c.geo.area.x + 4, c.geo.area.y + 16.6, c.geo.area.w - 8); return { escala: "INDICADA" }; } };
    });
  }
  function folhasFundacao(det, fmt) {
    if (!det || !det.ok || !CP()) return []; var X = DET(), el = X.elementos(det), o = [], cob = "Medidas em centímetros. Cobrimento de " + br((det.vigas[0] || det.sapatas[0] || det.radier).cob, 0) + " cm.";
    if (det.radier) { var I = CP(), its = itensTabela(I.estilo(null), el); return [{ id: "arm-radier", titulo: "ARMAÇÃO DO RADIER", novoD: function (d) { return I.novoD(I.estilo(null), d ? [] : null); }, fn: function (c) { var ar = c.geo.area, D = c.D, wT = Math.max.apply(null, its.map(function (t) { return t.w; })) + 6, W = (ar.w - wT - 8) / 2, y = ar.y + 6; radierPl(D, det.radier, ar.x + 4, ar.y + 4, W, ar.h - 8, true); radierPl(D, det.radier, ar.x + 4 + W, ar.y + 4, W, ar.h - 8, false); its.forEach(function (t) { t.des(D, ar.x + ar.w - wT, y); y += t.h + 8; }); I.legendaBitolas(D, ar.x + ar.w - wT, y, wT - 4); return { escala: "INDICADA" }; } }]; }
    /* vigas e blocos na mesma folha quando cabem: a folha só de blocos saía com um desenho e o resto em branco */
    if (det.vigas.length && det.blocos.length) { var nv = cob + " A barra que passa de 12 m vai emendada onde o desenho mostra. No bloco e na estaca, as quantidades do desenho são de um; na lista, de todos os iguais.", jt = montar("arm-vb", "ARMAÇÃO DAS VIGAS BALDRAMES, BLOCOS E ESTACAS", det.vigas.concat(det.blocos, arr(det.estacas)), el, nv, fmt); if (jt.length === 1) return jt; }
    if (det.vigas.length) o = o.concat(montar("arm-vb", "ARMAÇÃO DAS VIGAS BALDRAMES", det.vigas, el.filter(function (e) { return !/^(BLOCOS|ESTACAS)/.test(e.titulo); }), cob + " A barra que passa de 12 m vai emendada onde o desenho mostra.", fmt));
    if (det.sapatas.length) o = o.concat(montar("arm-sc", "ARMAÇÃO DAS SAPATAS CORRIDAS", det.sapatas, el, cob + " Nos cantos, o ferro corrido entra 45 diâmetros na sapata que cruza.", fmt));
    if (det.blocos.length) o = o.concat(montar("arm-bl", "ARMAÇÃO DOS BLOCOS E DAS ESTACAS", det.blocos.concat(arr(det.estacas)), el.filter(function (e) { return /^(BLOCOS|ESTACAS)/.test(e.titulo); }), cob + " As quantidades no desenho são de um bloco ou de uma estaca; na lista, de todos os iguais.", fmt));
    return o;
  }
  function pesoFund(det) { return DET().peso(det); }
  function elemVergas(vs) { return vs.map(function (v) { return { titulo: v.nome + " " + String(v.b).replace(".", ",") + "/" + v.h + " (" + v.vezes + "x)", posicoes: v.posicoes.map(function (p) { var q = clone(p); q.qtd *= v.vezes; q.totalM *= v.vezes; q.kg *= v.vezes; return q; }), vol: v.grupo === "VC" ? v.b * v.h * (v.contorno.x1 - v.contorno.x0) / 1e6 * v.vezes : 0, ref: v.nome }; }); }
  function folhasVergas(vs, fmt) { return montar("arm-vg", vs.some(function (v) { return v.grupo === "VC"; }) ? "VERGAS, CONTRAVERGAS E VIGAS DE CONCRETO" : "VERGAS E CONTRAVERGAS", vs, elemVergas(vs), "Medidas em centímetros. As quantidades no desenho são de uma peça; na lista, de todas as iguais. O volume de concreto é só o das vigas de concreto.", fmt); }

  /* ---------------------------------------------------------------- MEMORIAL */
  function svg(p, op) {
    var I = CP(); if (!I) return ""; op = op || {}; var E = I.estilo(null), D = I.novoD(E, []), q = p; if (p.tipoPeca !== "bloco" && p.tipoPeca !== "estaca") { q = {}; Object.keys(p).forEach(function (k) { q[k] = p[k]; }); q.compacto = true; q.legenda = null; if (!q.esc && q.L > LARGO) q.esc = 75; }
    var m = desenha(D, q, 4, 4), W = m.w + 8, H = m.h + 8; if (op.caixas) op.caixas.push(D.caixas);
    /* corta o branco de baixo: toda figura termina num texto (o nome do corte ou da barra). Com ele, a segunda viga ia para outra página e a folha saía pela metade */
    var yf = 0; arr(D.caixas).forEach(function (c) { arr(c.p).forEach(function (k) { if (k[1] > yf) yf = k[1]; }); }); if (yf > 20 && yf + 2 < H) H = yf + 2;
    W = Math.max(W, 72); H += I.legendaBitolas(D, 8, H + 4, W - 12) + 3;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + br(W, 1).replace(",", ".") + " " + br(H, 1).replace(",", ".") + '" style="width:' + Math.round(W) + 'mm;max-width:100%;height:auto;display:block" font-family="Arial,Helvetica,sans-serif" role="img" aria-label="Armação de ' + esc(p.nome) + '"><rect width="' + Math.ceil(W) + '" height="' + Math.ceil(H) + '" fill="#fff"/>' + D.svg() + "</svg>";
  }
  function svgRadier(r, emb) { var I = CP(); if (!I) return ""; var D = I.novoD(I.estilo(null), null), m = radierPl(D, r, 4, 2, 250, 210, emb), W = m.w + 6, H = m.h + 4; H += I.legendaBitolas(D, 6, H, W - 12) + 1; return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + Math.ceil(W) + " " + Math.ceil(H) + '" style="width:100%;height:auto;display:block" font-family="Arial,Helvetica,sans-serif" role="img" aria-label="Ferro ' + (emb ? "de baixo" : "de cima") + ' do radier"><rect width="' + Math.ceil(W) + '" height="' + Math.ceil(H) + '" fill="#fff"/>' + D.svg() + "</svg>"; }
  function tabela(elems, H) {
    var I = CP(); if (!I || !elems.length) return ""; var t = I.tabelaDe(elems, null), ln = []; elems.forEach(function (e) { e.posicoes.forEach(function (p, i) { ln.push([i ? "" : "<b>" + H.esc(e.titulo) + "</b>", p.id, H.esc(p.nome || ""), "Ø " + fi(p.phi), String(p.qtd), String(Math.round(p.comprimentoCm)), H.f(p.totalM, 1), H.f(p.kg, 1)]); }); });
    return H.tab(["Peça", "Pos.", "Ferro", "Bitola (mm)", "Qtd.", "Comprimento (cm)", "Total (m)", "Peso (kg)"], ln, [4, 5, 6, 7]) + H.tab(["Resumo por bitola", "Aço", "Comprimento (m)", "Peso (kg)"], arr(t.tabelaAco.resumo).map(function (r) { return ["Ø " + fi(r.phi) + " mm", H.esc(r.aco), H.f(r.comprimentoM, 1), H.f(r.kg, 1)]; }).concat([["<b>Total, sem perda</b>", "", "", "<b>" + H.f(t.totalKg, 1) + "</b>"]]), [2, 3]);
  }

  var X = { itensTabela: itensTabela, vergas: vergas, esperas: esperas, elemVergas: elemVergas, folhasFundacao: folhasFundacao, pesoFund: pesoFund, folhasVergas: folhasVergas, svg: svg, svgRadier: svgRadier, tabela: tabela, bloco: blocoEst };
  global.AlvArmacao = X;
  if (typeof module !== "undefined" && module.exports) module.exports = X;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
