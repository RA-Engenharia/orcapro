/*RA:678cc574099b63d2656f7130d109be49:89d96c4781b55afe54e9ccd4666a5bef*/
(function (a) {
"use strict";
function b(D, E) { return a[D] || (typeof require === "function" ? require("./" + E) : null); }
var c = b("MadT3", "madt3.js"), d = c._util, e = d.D, f = d.rd, g = d.linspace, h = d.ext, i = d.norm, j = d.mescla, k = d.copia, l = d.br, m = d.subdiv, n = d.hyp;
var o = c.FOLGA, p = "MLC GL24h (EN 14080) — pinus/eucalipto, cola PUR/MUF classe de serviço 3", q = "aço inox AISI 316 (A4)", r = "aço ASTM A36 galvanizado a fogo (NBR 6323)";
var s = 0.30;
var t = h({}, c.PADRAO, { a: 12, b: 6, c: 10, bb: 5, nome: "Telhado de 4 águas em L" });
function u(D) {
var E = j(t, D || {}), F = E.beiral;
if (F && typeof F === "object") {
var G = [F.frente, F.fundo, F.esq, F.dir].filter(function (H) { return H != null; });
if (!G.length) F = 0.8; else { if (G.some(function (H) { return Math.abs(H - G[0]) > 1e-9; })) throw new Error("madt3l: o espigão e o rincão a 45° exigem o MESMO beiral nos 6 lados (informado: " + G.join("; ") + ")"); F = G[0]; }
}
E.assento = Math.max(s, Number(E.assento) || 0); E.beiral = Number(F); E.a = Number(E.a); E.b = Number(E.b); E.c = Number(E.c); E.bb = Number(E.bb);
if (!(E.beiral >= 0 && E.beiral <= 2.5)) throw new Error("madt3l: beiral fora de 0 a 2,5 m");
if (!(E.incl > 0.05)) throw new Error("madt3l: inclinação mínima de 5 % (telha)");
if (!(E.b >= 3 && E.bb >= 3)) throw new Error("madt3l: vão mínimo de 3 m em cada asa");
if (E.bb > E.b + 1e-9) throw new Error("madt3l: a asa A (ao longo de X) é a LARGA: bb ≤ b (informado b = " + l(E.b) + " e bb = " + l(E.bb) + "); gire/espelhe a planta");
if (E.b - E.bb > 1e-6 && E.b - E.bb < 0.5) throw new Error("madt3l: b − bb = " + l(E.b - E.bb) + " m (entre 0 e 0,5 m): use asas de larguras IGUAIS ou afaste-as de pelo menos 0,5 m");
if (E.a < Math.max(E.b + 0.5, E.bb + E.assento + E.b / 2) - 1e-9) throw new Error("madt3l: comprimento a = " + l(E.a) + " m curto: exige a ≥ " + l(Math.max(E.b + 0.5, E.bb + E.assento + E.b / 2)) + " m (cumeeira A de pelo menos 0,5 m e a primeira tesoura da asa A com parede dos dois lados)");
if (E.c < E.b + E.assento + E.bb / 2 - 1e-9) throw new Error("madt3l: comprimento c = " + l(E.c) + " m curto: exige c ≥ b + assento + bb/2 = " + l(E.b + E.assento + E.bb / 2) + " m (a asa B precisa de pelo menos a tesoura da boca e a de extremidade)");
if (E.tesoura.tipo !== "pratt" && E.tesoura.tipo !== "howe") throw new Error("madt3l: tesoura.tipo deve ser \"pratt\" ou \"howe\"");
E._t3l = true; E.planta = "L"; return E;
}
function v(D) {
var E = [], F, G, H = null;
for (F = 0; F + 1 < D.length; F++) { G = D[F + 1] - D[F]; if (G >= 0.8 - 1e-9) E.push([D[F], D[F + 1]]); if (!H || G > H[1] - H[0]) H = [D[F], D[F + 1]]; }
var I = !E.length ? [H] : (E.length > 1 ? [E[0], E[E.length - 1]] : [E[0]]);
I.curto = !E.length; return I;
}
function w(D) {
var E = D && D._t3l ? D : u(D), F = E.a, G = E.b, H = E.c, I = E.bb, J = E.peDireito + E.baseZ, K = E.incl, L = Math.sqrt(1 + K * K), M = E.beiral, N = E.cobertura, O = M * L, P = E.tesoura.tipo === "howe", Q = [], R, S;
var T = Math.max(2, Math.ceil((G / 2) * L / N.sTercaMax - 1e-9)), U = (G / 2) / T, V = U * L, W = Math.abs(G - I) < 1e-6;
var X = Math.ceil(I / 2 / U - 1e-9) - 1; if (X > 1 && I / 2 - X * U < 0.3 * U) X--; if (X < 1) X = 1;
var Y = [0], Z = [0]; for (S = 1; S <= T; S++) Y.push(S * U); for (S = 1; S <= X; S++) Z.push(S * U); Z.push(I / 2);
var _ = Z.length - 1, $ = Math.max(G / 2, I + E.assento), aa = G + E.assento, ba = F - G / 2, ca = H - I / 2, da = function (cb) { return J + K * cb; };
var ea = ba - $ < 1e-6 ? [ba] : g($, ba, Math.max(1, Math.ceil((ba - $) / E.tesoura.sTes - 1e-9)) + 1);
var fa = ca - aa < 1e-6 ? [aa] : g(aa, ca, Math.max(1, Math.ceil((ca - aa) / E.tesoura.sTes - 1e-9)) + 1);
var ga = function (cb) { return cb < 0 ? J + K * cb : (cb > G ? J + K * (G - cb) : J + K * Math.min(cb, G - cb)); };
var ha = function (cb) { return cb < 0 ? J + K * cb : (cb > I ? J + K * (I - cb) : J + K * Math.min(cb, I - cb)); };
var ia = function (cb, db, eb) { return [cb, db, eb]; }, ja = da(G / 2), ka = ia(I / 2, G - I / 2, da(I / 2)), la = ia(G / 2, G / 2, ja);
function ma(cb) { cb.p0 = cb.p0.map(function (db) { return f(db, 4); }); cb.p1 = cb.p1.map(function (db) { return f(db, 4); }); if (cb.nos) cb.nos = cb.nos.map(function (db) { return db.map(function (eb) { return f(eb, 4); }); }); Q.push(cb); return cb; }
var na = [
{ id: "S", p0: [0, 0], p1: [F, 0], t: "x", face: "esquerda", br: [0, F].concat(ea) },
{ id: "Q", p0: [I, G], p1: [F, G], t: "x", face: "direita", br: [I, F].concat(ea) },
{ id: "L", p0: [F, 0], p1: [F, G], t: "z", face: "fundo", br: [0, G / 2, G] },
{ id: "W", p0: [0, 0], p1: [0, H], t: "z", face: "frente", br: [0, G / 2, H].concat(fa) },
{ id: "I", p0: [I, G], p1: [I, H], t: "z", face: "fundo", br: [G, H].concat(fa) },
{ id: "N", p0: [0, H], p1: [I, H], t: "x", face: "direita", br: [0, I / 2, I] }];
var oa = {}, pa = [];
na.forEach(function (cb) {
var db = cb.t === "x" ? cb.p0[0] : cb.p0[1], eb = cb.t === "x" ? cb.p1[0] : cb.p1[1], fb = cb.br.filter(function (gb) { return gb >= db - 1e-9 && gb <= eb + 1e-9; }).sort(function (gb, hb) { return gb - hb; }).filter(function (gb, hb, ib) { return !hb || gb - ib[hb - 1] > 1e-6; });
cb.S = m(fb, E.vMaxPilar);
cb.S.forEach(function (gb, hb) {
var ib = cb.t === "x" ? [gb, cb.p0[1]] : [cb.p0[0], gb], jb = Math.round(ib[0] * 1e4) + "," + Math.round(ib[1] * 1e4), kb = ((hb > 0 ? gb - cb.S[hb - 1] : 0) + (hb < cb.S.length - 1 ? cb.S[hb + 1] - gb : 0)) / 2;
if (!oa[jb]) { oa[jb] = { pt: ib, partes: [], vertice: (hb === 0 || hb === cb.S.length - 1), emX: false }; pa.push(jb); }
oa[jb].partes.push([cb.face, gb, kb]); if (cb.t === "x" || hb === 0 || hb === cb.S.length - 1) oa[jb].emX = true;
});
});
var qa = 0, ra = 0;
pa.forEach(function (cb) { var db = oa[cb], eb = db.emX ? "P" : "PO"; ma({ id: eb + (eb === "P" ? ++qa : ++ra), g: eb, p0: ia(db.pt[0], db.pt[1], E.baseZ), p1: ia(db.pt[0], db.pt[1], J), partes: db.partes, pinJ: true }); });
function sa(cb, db, eb, fb, gb, hb, ib, jb) {
var kb = function (qb, rb) { return cb === "A" ? ia(db, qb, rb) : ia(qb, db, rb); }, lb = gb.length - 1, mb = cb === "A" ? "" : "b", nb = fb / 2, ob = cb;
var pb = []; for (R = 1; R < lb; R++) pb.push(kb(gb[R], J)); pb.push(kb(nb, J)); for (R = lb - 1; R >= 1; R--) pb.push(kb(fb - gb[R], J));
ma({ id: "BI" + mb + eb, g: "BI", tes: eb, asa: cb, plano: ib, p0: kb(0, J), p1: kb(fb, J), nos: pb, pinI: true, pinJ: true });
[[cb === "A" ? "F" : "W", -1, true], [cb === "A" ? "B" : "I", 1, jb]].forEach(function (qb) {
var rb = qb[0], sb = qb[1], tb = qb[2], ub = function (xb) { return sb < 0 ? gb[xb] : fb - gb[xb]; }, vb = tb ? (sb < 0 ? -O / L : fb + O / L) : (sb < 0 ? 0 : fb), wb = (tb && O > 0) ? [kb(sb < 0 ? 0 : fb, J)] : [];
for (R = 1; R < lb; R++) wb.push(kb(ub(R), da(gb[R])));
ma({ id: "BS" + rb + mb + eb, g: "BS", tes: eb, asa: cb, plano: ib, agua: rb, p0: kb(vb, tb ? hb(vb) : J), p1: kb(nb, hb(nb)), nos: wb });
for (R = 1; R <= lb; R++) {
if (R < lb || sb < 0) ma({ id: "PD" + rb + R + "_" + mb + eb, g: "PD", tes: eb, asa: cb, plano: ib, p0: kb(ub(R), J), p1: kb(ub(R), da(gb[R])), pinI: true, pinJ: true });
if (R >= 2) ma({ id: "DG" + rb + R + "_" + mb + eb, g: "DG", tes: eb, asa: cb, plano: ib, agua: rb, p0: P ? kb(ub(R - 1), da(gb[R - 1])) : kb(ub(R - 1), J), p1: P ? kb(ub(R), J) : kb(ub(R), da(gb[R])), pinI: true, pinJ: true });
}
});
}
ea.forEach(function (cb, db) { sa("A", cb, db, G, Y, ga, "z", cb >= I + M - 1e-9); });
fa.forEach(function (cb, db) { sa("B", cb, db, I, Z, ha, "x", cb >= G + M - 1e-9); });
function ta(cb, db, eb, fb) {
var gb = eb.length - 1, hb = eb[gb], ib = M > 0 ? [db(0, J)] : [];
for (R = 1; R < gb; R++) ib.push(db(eb[R], da(eb[R])));
ma({ id: "MS" + cb, g: "MS", plano: fb, agua: cb, pinJ: true, p0: db(-M, da(-M)), p1: db(hb, da(hb)), nos: ib });
var jb = []; for (R = 1; R < gb; R++) jb.push(db(eb[R], J));
ma({ id: "MI" + cb, g: "MI", plano: fb, agua: cb, p0: db(0, J), p1: db(hb, J), nos: jb, pinI: true, pinJ: true });
for (R = 1; R < gb; R++) ma({ id: "MP" + cb + R, g: "MP", plano: fb, agua: cb, p0: db(eb[R], J), p1: db(eb[R], da(eb[R])), pinI: true, pinJ: true });
for (R = 2; R <= gb; R++) ma({ id: "MG" + cb + R, g: "MG", plano: fb, agua: cb, p0: P ? db(eb[R - 1], da(eb[R - 1])) : db(eb[R - 1], J), p1: P ? db(eb[R], J) : db(eb[R], da(eb[R])), pinI: true, pinJ: true });
}
ta("E", function (cb, db) { return ia(F - cb, G / 2, db); }, Y, "x");
ta("N", function (cb, db) { return ia(I / 2, H - cb, db); }, Z, "z");
var ua = M > 0 ? [ia(0, G / 2, J)] : [], va = []; for (S = 1; S < T; S++) va.push(S * U);
var wa = va.concat([I / 2]).filter(function (cb, db, eb) { return eb.indexOf(cb) === db; }).sort(function (cb, db) { return cb - db; }); wa.forEach(function (cb) { if (cb > 1e-6 && cb < G / 2 - 1e-6) ua.push(ia(cb, G / 2, da(cb))); });
ma({ id: "CBW", g: "CB", agua: "W", pinJ: true, p0: ia(-M, G / 2, da(-M)), p1: la, nos: ua, pe: ia(0, G / 2, J) });
var xa = [["E1", 0, 0, 1, 1, G / 2], ["E2", F, 0, -1, 1, G / 2], ["E3", F, G, -1, -1, G / 2], ["E4", 0, H, 1, -1, I / 2], ["E5", I, H, -1, -1, I / 2]];
xa.forEach(function (cb) {
var db = cb[1], eb = cb[2], fb = cb[3], gb = cb[4], hb = cb[5], ib = [], jb = (hb === G / 2) ? Y : Z, kb;
if (M > 0) ib.push(ia(db, eb, J));
for (kb = 1; kb < jb.length - 1; kb++) ib.push(ia(db + fb * jb[kb], eb + gb * jb[kb], da(jb[kb])));
if (cb[0] === "E1") ib.push(ia(I / 2, I / 2, da(I / 2)));
ma({ id: cb[0], g: "E", p0: ia(db - fb * M, eb - gb * M, da(-M)), p1: ia(db + fb * hb, eb + gb * hb, da(hb)), nos: ib, canto: [db, eb], sx: fb, sz: gb, pinJ: true, tip: M > 0 ? ia(db, eb, J) : null });
});
if (!W) {
var ya = []; for (S = 1; S < T; S++) if (S * U > I / 2 + 1e-6 && S * U < G / 2 - 1e-6) ya.push(ia(S * U, G - S * U, da(S * U)));
ma({ id: "E6", g: "E", p0: ka, p1: la, nos: ya, canto: null, interior: true, sx: 1, sz: -1, pinJ: true, tip: null });
}
var za = []; if (M > 0) za.push(ia(I, G, J)); for (S = 1; S <= X; S++) za.push(ia(I - S * U, G - S * U, da(S * U)));
ma({ id: "RC", g: "RC", p0: ia(I + M, G + M, da(-M)), p1: ka, nos: za, canto: [I, G], sx: 1, sz: 1, pinJ: true, tip: M > 0 ? ia(I, G, J) : null, concavo: true });
var Aa = function (cb) { return cb >= I / 2 - 1e-9 ? cb : I - cb; };
var Ba = {
F: { sl: "F", top: G / 2, ridge: true, apex: false, Lp: function (cb) { return F - 2 * cb; }, ends: function (cb) { return [[cb, cb], [F - cb, cb]]; }, sup: function (cb, db, eb) { return ea.filter(function (fb) { return fb > cb + 1e-6; }).map(function (fb) { return ia(fb, cb, db); }); }, fr: "FR1" },
Q: { sl: "B", top: G / 2, ridge: true, apex: false, Lp: function (cb) { return F - cb - Aa(cb); }, ends: function (cb) { return [[Aa(cb), G - cb], [F - cb, G - cb]]; }, sup: function (cb, db) { return ea.filter(function (eb) { return eb > Aa(cb) + 1e-6; }).map(function (eb) { return ia(eb, G - cb, db); }); }, fr: "FR2" },
L: { sl: "E", top: G / 2, ridge: false, apex: true, Lp: function (cb) { return G - 2 * cb; }, ends: function (cb) { return [[F - cb, cb], [F - cb, G - cb]]; }, sup: function (cb, db) { return [ia(F - cb, G / 2, db)]; }, fr: "FR4" },
W: { sl: "W", top: G / 2, ridge: false, apex: true, Lp: function (cb) { return cb < I / 2 - 1e-9 ? H - 2 * cb : G - 2 * cb; }, ends: function (cb) { return [[cb, cb], [cb, cb < I / 2 - 1e-9 ? H - cb : G - cb]]; },
sup: function (cb, db) { var eb = [ia(cb, G / 2, db)]; if (cb < I / 2 - 1e-9) fa.forEach(function (fb) { eb.push(ia(cb, fb, db)); }); return eb; }, fr: "FR3" },
I: { sl: "E", top: I / 2, ridge: true, apex: false, Lp: function (cb) { return H - G; }, ends: function (cb) { return [[I - cb, G - cb], [I - cb, H - cb]]; }, sup: function (cb, db) { return fa.filter(function (eb) { return eb > G - cb + 1e-6; }).map(function (eb) { return ia(I - cb, eb, db); }); }, fr: "FR5" },
N: { sl: "B", top: I / 2, ridge: false, apex: true, Lp: function (cb) { return I - 2 * cb; }, ends: function (cb) { return [[cb, H - cb], [I - cb, H - cb]]; }, sup: function (cb, db) { return [ia(I / 2, H - cb, db)]; }, fr: "FR6" } };
var Ca = function (cb) { var db = []; for (S = 1; S <= cb; S++) db.push(S * U); return db; };
var Da = { F: Ca(T - 1), Q: Ca(T - 1), L: Ca(T - 1), I: Ca(X), N: Ca(X), W: Ca(T - 1).filter(function (cb) { return cb > I / 2 + 1e-6 || (cb < I / 2 - 1e-6 && cb <= X * U + 1e-6); }) };
function Ea(cb, db, eb) { var fb = [db, eb]; if (cb === "W" || cb === "Q") { var gb = I / 2; if (gb > db + 1e-9 && gb < eb - 1e-9) fb = [db, gb, eb]; } var hb = 0, ib; for (ib = 0; ib + 1 < fb.length; ib++) hb += (fb[ib + 1] - fb[ib]) * Ba[cb].Lp((fb[ib] + fb[ib + 1]) / 2); return hb * L; }
var Fa = { planos: {}, areaPlanos: {} }, Ga = {};
Object.keys(Ba).forEach(function (cb) {
var db = Ba[cb], eb = (M > 0 ? [{ d: -M, nome: "tip" }] : []).concat([{ d: 0, nome: "fr" }]).concat(Da[cb].map(function (jb) { return { d: jb, nome: "t" }; }));
if (cb === "W") { eb.push({ d: I / 2, nome: "cm" }); eb.sort(function (jb, kb) { return jb.d - kb.d; }); }
var fb = eb[eb.length - 1].d, gb = db.ridge ? fb + (db.top - fb) / 2 : db.top;
if (cb === "W" && Math.abs(fb - db.top) < 1e-9) gb = db.top;
Fa.areaPlanos[cb] = Ea(cb, -M, db.top);
eb.forEach(function (jb, kb) {
var lb = kb === 0 ? jb.d : (eb[kb - 1].d + jb.d) / 2, mb = kb === eb.length - 1 ? gb : (jb.d + eb[kb + 1].d) / 2, nb = Ea(cb, lb, mb);
if (jb.nome === "cm") { Ga.W = { ar: nb, lo: lb, hi: mb }; return; }
var ob = db.ends(jb.d), pb = n(ob[1][0] - ob[0][0], ob[1][1] - ob[0][1]), qb = nb / pb, rb = jb.nome === "tip" ? 0 : (jb.nome === "fr" ? Ea(cb, 0, mb) / pb : qb), sb = da(jb.d), tb, ub = ia(ob[0][0], ob[0][1], sb), vb = ia(ob[1][0], ob[1][1], sb);
if (jb.nome === "fr") tb = ma({ id: db.fr, g: "FR", pinI: true, pinJ: true, p0: ia(ub[0], ub[1], J), p1: ia(vb[0], vb[1], J), nos: [] });
else tb = ma({ id: "T" + cb + (jb.nome === "tip" ? 0 : Math.round(jb.d / U)), g: "T", agua: db.sl, aguaId: cb, p0: ub, p1: vb, nos: db.sup(jb.d, sb), artic: true, ends: true });
tb.faces = [{ sl: db.sl, ws: qb, wsIn: rb }]; tb.ws = qb; tb.wp = qb / L; tb.d = jb.d; tb.linha = jb.d;
});
if (db.ridge) { var hb = eb[eb.length - 1].d, ib = hb + (db.top - hb) / 2; Ga[cb] = { ar: Ea(cb, ib, db.top), lo: ib, hi: db.top }; }
});
var Ha = F - G, Ia = Ga.F.ar / Ha, Ja = Ga.Q.ar / Ha;
ma({ id: "CMA", g: "CM", agua: "R", p0: la, p1: ia(F - G / 2, G / 2, ja), nos: ea.map(function (cb) { return ia(cb, G / 2, ja); }), faces: [{ sl: "F", ws: Ia, wsIn: Ia }, { sl: "B", ws: Ja, wsIn: Ja }], artic: true, ends: true, ws: Ia + Ja, wp: (Ia + Ja) / L, d: G / 2, linha: G / 2 });
var Ka = H - I, La = Ga.I.ar / Ka, Ma = Ga.W.ar / Ka, Na = da(I / 2), Oa = fa.map(function (cb) { return ia(I / 2, cb, Na); });
if (!W) Oa.push(ka); Oa.push(ia(I / 2, G / 2, Na));
ma({ id: "CMB", g: "CM", agua: "R", p0: ia(I / 2, I / 2, Na), p1: ia(I / 2, ca, Na), nos: Oa, faces: [{ sl: "E", ws: La, wsIn: La }, { sl: "W", ws: Ma, wsIn: Ma }], artic: true, ends: true, ws: La + Ma, wp: (La + Ma) / L, d: I / 2, linha: I / 2 });
var Pa = []; var Qa = []; for (R = 1; R < 2 * _; R++) if (R !== _) Qa.push(R <= _ ? Z[R] : I - Z[2 * _ - R]);
Qa.forEach(function (cb) { if (cb < ea[0] - 1e-6) Pa.push(ia(cb, G / 2, J)); });
ma({ id: "MIW", g: "MI", plano: "x", agua: "W", p0: ia(0, G / 2, J), p1: ia(ea[0], G / 2, J), nos: Pa, pinI: true, pinJ: true });
for (R = 1; R < 2 * T; R++) {
var Ra = R * U;
if (R === T) { if (ea.length >= 2) ma({ id: "LB" + R, g: "LB", uni: true, asa: "A", p0: ia(ea[0], Ra, J), p1: ia(ea[ea.length - 1], Ra, J), nos: ea.slice(1, ea.length - 1).map(function (cb) { return ia(cb, Ra, J); }), linha: Ra }); }
else ma({ id: "LB" + R, g: "LB", uni: true, asa: "A", p0: ia(ea[0], Ra, J), p1: ia(F, Ra, J), nos: ea.slice(1).map(function (cb) { return ia(cb, Ra, J); }), linha: Ra });
}
for (R = 1; R < 2 * _; R++) {
var Sa = R <= _ ? Z[R] : I - Z[2 * _ - R];
if (R === _) { if (fa.length >= 2) ma({ id: "LBb" + R, g: "LB", uni: true, asa: "B", p0: ia(Sa, fa[0], J), p1: ia(Sa, fa[fa.length - 1], J), nos: fa.slice(1, fa.length - 1).map(function (cb) { return ia(Sa, cb, J); }), linha: Sa }); }
else ma({ id: "LBb" + R, g: "LB", uni: true, asa: "B", p0: ia(Sa, 0, J), p1: ia(Sa, H, J), nos: fa.map(function (cb) { return ia(Sa, cb, J); }).concat([ia(Sa, G / 2, J)]), linha: Sa });
}
var Ta = 0, Ua = 0, Va = [], Wa = [], Xa = [], Ya = [], Za = e().MT.T2;
for (S = 0; S < ea.length - 1; S++) Xa.push([ea[S], ea[S + 1]]); for (S = 0; S < fa.length - 1; S++) Ya.push([fa[S], fa[S + 1]]);
Va = Xa.length < 2 ? Xa : Za.baiasContraventadas(Xa).map(function (cb) { return Xa[cb]; }); Wa = Ya.length < 2 ? Ya : Za.baiasContraventadas(Ya).map(function (cb) { return Ya[cb]; });
Va.forEach(function (cb) {
[["F", 0, 1], ["B", G, -1]].forEach(function (eb) {
var fb = [eb[1]], gb; for (gb = 1; gb <= T; gb++) fb.push(eb[1] + eb[2] * Y[gb]);
fb.slice(0, fb.length - 1).forEach(function (hb, ib) { var jb = fb[ib + 1]; [[cb[0], cb[1]], [cb[1], cb[0]]].forEach(function (kb) { ma({ id: "DX" + (++Ta), g: "DX", agua: eb[0], asa: "A", p0: ia(kb[0], hb, ga(hb)), p1: ia(kb[1], jb, ga(jb)), tracao: true, mad: true }); }); });
});
for (S = 1; S < 2 * T; S++) { var db = S * U; [[cb[0], cb[1]], [cb[1], cb[0]]].forEach(function (eb) { ma({ id: "DV" + (++Ua), g: "DV", asa: "A", p0: ia(eb[0], db, J), p1: ia(eb[1], db, ga(db)), tracao: true, mad: true }); }); }
});
Wa.forEach(function (cb) {
[["W", 0, 1], ["I", I, -1]].forEach(function (eb) {
var fb = [eb[1]], gb; for (gb = 1; gb <= _; gb++) fb.push(eb[1] + eb[2] * Z[gb]);
fb.slice(0, fb.length - 1).forEach(function (hb, ib) { var jb = fb[ib + 1]; [[cb[0], cb[1]], [cb[1], cb[0]]].forEach(function (kb) { ma({ id: "DX" + (++Ta), g: "DX", agua: eb[0], asa: "B", p0: ia(hb, kb[0], ha(hb)), p1: ia(jb, kb[1], ha(jb)), tracao: true, mad: true }); }); });
});
for (S = 1; S < 2 * _; S++) { var db = S <= _ ? Z[S] : I - Z[2 * _ - S]; [[cb[0], cb[1]], [cb[1], cb[0]]].forEach(function (eb) { ma({ id: "DV" + (++Ua), g: "DV", asa: "B", p0: ia(db, eb[0], J), p1: ia(db, eb[1], ha(db)), tracao: true, mad: true }); }); }
});
var _a = [];
if (!E.vedacaoRigida) {
var $a = 0;
na.forEach(function (cb) {
var db = v(cb.S); if (db.curto) _a.push(cb.id);
db.forEach(function (eb) { [[eb[0], eb[1]], [eb[1], eb[0]]].forEach(function (fb) { $a++; var gb = cb.t === "x" ? ia(fb[0], cb.p0[1], E.baseZ) : ia(cb.p0[0], fb[0], E.baseZ), hb = cb.t === "x" ? ia(fb[1], cb.p0[1], J) : ia(cb.p0[0], fb[1], J); ma({ id: "DP" + $a, g: "DP", p0: gb, p1: hb, tracao: true, mad: true }); }); });
});
}
var ab = []; Q.forEach(function (cb) { if (cb.tracao) return; ab.push(cb.p0); ab.push(cb.p1); (cb.nos || []).forEach(function (db) { ab.push(db); }); });
Q.forEach(function (cb) {
if (!/^(FR|E|RC|CM|CB|MI|MS|T|LB)$/.test(cb.g)) return;
var db = [cb.p1[0] - cb.p0[0], cb.p1[1] - cb.p0[1], cb.p1[2] - cb.p0[2]], eb = db[0] * db[0] + db[1] * db[1] + db[2] * db[2], fb = {};
(cb.nos || []).concat([cb.p0, cb.p1]).forEach(function (gb) { fb[gb.map(function (hb) { return Math.round(hb * 1e3); }).join(",")] = 1; });
ab.forEach(function (gb) {
var hb = ((gb[0] - cb.p0[0]) * db[0] + (gb[1] - cb.p0[1]) * db[1] + (gb[2] - cb.p0[2]) * db[2]) / eb; if (hb < 1e-6 || hb > 1 - 1e-6) return;
var ib = [cb.p0[0] + db[0] * hb, cb.p0[1] + db[1] * hb, cb.p0[2] + db[2] * hb]; if (i(ib, gb) > 2e-3) return; var jb = gb.map(function (kb) { return Math.round(kb * 1e3); }).join(","); if (fb[jb]) return; fb[jb] = 1; (cb.nos = cb.nos || []).push(gb.slice());
});
});
var bb = { p: E, membros: Q, info: h(Fa, { dpCurto: _a, assento: E.assento, tipologia: "T3L", tesouraTipo: P ? "howe" : "pratt", xs: ea, zs: fa, nH: T, nHB: _, kB: X, dz: U, lp: V, sc: L, Hp: J, a: F, b: G, c: H, bb: I, incl: K, beiral: M, tipE: O, yD: da, yT: ga, yTB: ha, dlA: Y, dlB: Z, igual: W, V: ka, ATOP: la,
hA: ja, hB: da(I / 2), reflexo: [I, G], La: F - G, Lb: H - I, xf: $, zm: aa, pir: false, baias: Va, baiasB: Wa, edges: na.map(function (cb) { return { id: cb.id, p0: cb.p0, p1: cb.p1, S: cb.S, t: cb.t }; }), areaPlano: 0 }) };
bb.info.areaTotal = 0; Object.keys(Fa.areaPlanos).forEach(function (cb) { bb.info.areaTotal += Fa.areaPlanos[cb]; });
bb.info.areaPlantaL = F * G + I * (H - G); bb.info.areaEsperada = (bb.info.areaPlantaL + 2 * (F + H) * M + 4 * M * M) * L;
return bb;
}
function x() {
var D = [];
return { pecas: D, add: function (E) {
if (E.qtd == null) E.qtd = 1; if (!E.unidade) E.unidade = "peça";
if (E.p0 && E.p1) { var F = i(E.p0, E.p1); E.comprimento_m = f(F, 3); var G = E.secao; if (G) { var H = G.tipo === "ret" ? G.b * G.h : G.tipo === "circ" ? Math.PI * G.d * G.d / 4 : (G.area_media || 0); E.volume_m3 = f(H * F * E.qtd, 4); } }
E.p0 = E.p0 ? E.p0.map(function (I) { return f(I, 4); }) : null; E.p1 = E.p1 ? E.p1.map(function (I) { return f(I, 4); }) : null; if (E.secao === undefined) E.secao = null; D.push(E); return E;
} };
}
function y(D) { return f(D * 100, 0); }
var z = { P: ["Telhado em L — pilares", "Pilar do perímetro"], PO: ["Telhado em L — pilares", "Pilar intermediário de parede"], FR: ["Telhado em L — frechal (anel de 6 lados)", "Frechal em anel (viga de respaldo; cinta nos cantos convexos, sela no côncavo)"],
BS: ["Tesouras principais", "Banzo superior da tesoura"], BI: ["Tesouras principais", "Banzo inferior (tirante) da tesoura"], PD: ["Tesouras principais", "Montante da tesoura"], DG: ["Tesouras principais", "Diagonal da tesoura"],
MS: ["Meias-tesouras (cabeceiras)", "Banzo superior da meia-tesoura"], MI: ["Meias-tesouras (cabeceiras)", "Banzo inferior (tirante) da meia-tesoura"], MP: ["Meias-tesouras (cabeceiras)", "Montante da meia-tesoura"], MG: ["Meias-tesouras (cabeceiras)", "Diagonal da meia-tesoura"],
CB: ["Caibro de meio (cabeceira oeste)", "Caibro de meio da água oeste (do pilar de meio de parede ao topo da cumeeira A)"],
E: ["Espigões", "Espigão (viga inclinada na aresta saliente)"], RC: ["Rincão (aresta reentrante, com calha)", "Rincão: viga inclinada do canto côncavo à cumeeira B; recebe as terças das duas águas e a CALHA"],
T: ["Cobertura — terças", "Terça (pontas em bisel contra o espigão ou o rincão)"], CM: ["Cobertura — cumeeiras", "Viga de cumeeira"],
LB: ["Contraventamento — linhas do banzo inferior", "Linha longitudinal do banzo inferior (6.6.4)"], DX: ["Contraventamento — águas (madeira)", "Diagonal de madeira em X no plano das águas (6.6.2 e 6.6.4)"],
DV: ["Contraventamento — vertical (madeira)", "Diagonal de madeira em X nos planos verticais entre tesouras (6.6.4, Figura 5)"], DP: ["Contraventamento — paredes (madeira)", "Diagonal de madeira em X nos painéis das paredes (pilar → frechal)"] };
var A = { T: 1, CM: 1, FR: 1, LB: 1, E: 1, RC: 1, CB: 1 };
function B(D, E, F, G) {
F = F || {}; var H = w(D), I = x(), J = H.membros, K = H.info, L = {}, M = [], N = {};
var O = String(F.classe || "mlc:GL24h").split(":")[1] || "GL24h";
function P(_) { ["material", "especificacao", "descricao"].forEach(function ($) { if (typeof _[$] === "string") _[$] = _[$].replace(/GL24h/g, O); }); return I.add(_); }
if (G) J = G.membros;
J.forEach(function (_) {
if (!z[_.g]) return;
var $ = E[_.g === "DV" ? "DX" : _.g] || {}, aa = i(_.p0, _.p1), ba = !!A[_.g], ca = [_.g, f(aa, 3), ba ? _.id : "", JSON.stringify($), _.bisel ? 1 : 0].join("|");
if (!L[ca]) { L[ca] = { m: _, qtd: 0, sec: $ }; M.push(ca); }
L[ca].qtd++;
});
M.forEach(function (_) {
var $ = L[_], aa = $.m, ba = z[aa.g], ca = $.sec, da = !!A[aa.g], ea = ca.forma === "circular" ? { tipo: "circ", d: ca.d } : { tipo: "ret", b: ca.b, h: ca.h }, fa = c.upDe(aa);
N[aa.g] = (N[aa.g] || 0) + 1;
var ga = ba[1]; if (K.tesouraTipo === "howe" && (aa.g === "DG" || aa.g === "MG")) ga = "Diagonal da " + (aa.g === "MG" ? "meia-tesoura" : "tesoura") + " Howe (comprimida sob gravidade)"; if (K.tesouraTipo === "howe" && (aa.g === "PD" || aa.g === "MP")) ga = "Montante da " + (aa.g === "MP" ? "meia-tesoura" : "tesoura") + " Howe (tracionado sob gravidade)";
var ha = { id: da ? aa.id : aa.g + N[aa.g], marca: aa.g, grupo: ba[0], descricao: ga, material: p, especificacao: "MLC GL24h " + (ca.forma === "circular" ? "Ø" + y(ca.d) : y(ca.b) + "×" + y(ca.h)) + " cm", secao: ea, p0: aa.p0, p1: aa.p1, up: fa, qtd: $.qtd };
if (aa.bisel) { ha.bisel = aa.bisel; ha.especificacao += "; pontas em bisel (folga ≥ 10 mm, carga só por chapa + pinos)"; }
if (aa.g === "T") ha.especificacao += "; extremidades em bisel de 45° em planta (assentam no espigão / no rincão)";
if (aa.g === "RC") ha.especificacao += "; face superior com canal para a CALHA do rincão";
P(ha);
});
var Q = J.filter(function (_) { return _.g === "BI"; }).length, R = J.filter(function (_) { return _.g === "MI"; }).length, S = J.filter(function (_) { return _.g === "E"; }).length, T = J.filter(function (_) { return _.g === "RC"; }).length, U = J.filter(function (_) { return _.g === "DX" || _.g === "DV" || _.g === "DP"; }).length, V = J.filter(function (_) { return _.g === "CB"; }).length;
var W = K.nH, X = K.nHB;
var Y = J.filter(function (_) { return _.g === "BI"; }).reduce(function (_, $) { return _ + ($.asa === "B" ? 2 * X * 2 + 2 : 2 * W * 2 + 2); }, 0);
if (Q) P({ id: "LIG-TES", grupo: "Ligações — tesouras", descricao: "Nós das tesouras principais (asa A e asa B): chapa interna de aço + pinos (grupos dimensionados pela NBR 7190-1)", material: q, especificacao: "chapa t = 8 mm + pinos inox, por nó", secao: null, qtd: Y });
if (R) P({ id: "LIG-MTS", grupo: "Ligações — meias-tesouras", descricao: "Nós das meias-tesouras (leste e norte), tirante oeste e ligação meia-tesoura × tesoura de extremidade: chapa interna + pinos inox", material: q, especificacao: "chapa t = 8 mm + pinos inox, por nó", secao: null, qtd: 2 * (2 * W + 2) + (2 * X + 2) + 2 });
if (S) P({ id: "LIG-ESP", grupo: "Ligações — espigões", descricao: "Espigão × cumeeira (ponta) e espigão × canto (frechal + pilar + cinta): chapa interna + pinos inox + cinta de aço", material: q, especificacao: "chapa t = 8 mm + pinos inox; cinta de aço galvanizado no canto", secao: null, qtd: S * 2 });
if (T) P({ id: "LIG-RC", grupo: "Ligações — rincão", descricao: "Rincão × cumeeira B/espigão (ápice, em V) e rincão × canto côncavo (sela de aço sobre o frechal e o pilar do canto, com a calha): chapa interna + pinos inox", material: q, especificacao: "chapa t = 8 mm + pinos inox; sela de aço inox no canto côncavo", secao: null, qtd: 2 * T * 2 });
if (V) P({ id: "LIG-CB", grupo: "Ligações — caibro de meio", descricao: "Caibro de meio da cabeceira oeste: pé sobre o pilar de meio de parede (sela) e topo na cumeeira A (chapa interna + pinos) e tirante até a primeira tesoura", material: q, especificacao: "chapa t = 8 mm + pinos inox", secao: null, qtd: 4 });
if (U) P({ id: "LIG-DX", grupo: "Ligações — contraventamento", descricao: "Pontas das diagonais de madeira do contraventamento: chapa interna de aço + pinos inox (NBR 7190-1:2022, cap. 7)", material: q, especificacao: "chapa t = 8 mm + pinos inox, por ponta de diagonal", secao: null, qtd: U * 2 });
var Z = J.filter(function (_) { return _.g === "RC"; })[0];
if (Z) P({ id: "CALHA-RC", grupo: "Cobertura — calha do rincão", descricao: "Calha metálica do rincão (chapa galvanizada, 2 abas sobre as telhas; desenvolvimento ≥ 0,60 m)", material: "chapa de aço galvanizada pré-pintada", especificacao: "calha em V sobre o rincão; trecho do beiral lança para a calha do perímetro", secao: null, p0: Z.p0, p1: Z.p1, qtd: 1, unidade: "m", comprimento_m: f(i(Z.p0, Z.p1), 3) });
return { pecas: I.pecas, membros: J, info: K };
}
var C = { PADRAO: t, parametros: u, geometria: w, fonte: B, upDe: c.upDe, FOLGA: o, NOMES: z, volumePorMaterial: c.volumePorMaterial, _util: d, T3: c, paineisDP: v };
if (typeof module !== "undefined" && module.exports) module.exports = C;
else a.MadT3L = C;
})(typeof window !== "undefined" ? window : this);
