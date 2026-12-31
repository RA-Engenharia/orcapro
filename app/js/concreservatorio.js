/*RA:40ffa8741724618c9ca27a89a6721da8:d4ccf6f0d052e9a9744dea7dd971e918*/
(function (a) {
"use strict";
function b(t, u) { if (a[t]) return a[t]; if (typeof require === "function") { try { return require(u); } catch (v) { } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d() { return b("ConcViga", "./concviga.js"); }
function e() { return b("FundPlaca", "./fundplaca.js"); }
function f(t, u) { if (t == null || t === "") return u; var v = Number(String(t).replace(",", ".")); return isFinite(v) ? v : u; }
function g(t, u) { return (Math.round(t * Math.pow(10, u)) / Math.pow(10, u)).toFixed(u).replace(".", ","); }
var h = Math.PI, i = [6.3, 8, 10, 12.5, 16], j = 20, k = 10, l = 1.4;
function m(t) { return h * t * t / 400; }
function n(t, u, v, w, x, y, z) {
var A = [], B, C, D = j + 1;
for (C = 0; C <= j; C++) for (B = 0; B <= j; B++) {
var E = null, F = [];
if (B === 0) F.push(["x", x.x0]); if (B === j) F.push(["x", x.x1]);
if (C === 0) F.push(["y", x.y0]); if (C === j) F.push(["y", x.y1]);
F.forEach(function (I) {
if (I[1] === "livre") return;
E = E || { no: C * D + B, rx: false, ry: false };
if (I[1] === "engaste") { E.rx = true; E.ry = true; }
else if (I[0] === "x") E.ry = true; else E.rx = true;
});
if (E) A.push(E);
}
var G = e().resolver({ A: t, B: u, nx: j, ny: j, E: w, nu: 0.2, h: v, kv: 0, q: y || 0, qf: z, semDescolar: true, fixos: A });
if (!G.ok) return null;
var H = { Mxp: 0, Mxn: 0, Myp: 0, Myn: 0, My0: 0, Mx0: 0, centroX: G.nos[(j / 2) * D + j / 2].Mx, centroY: G.nos[(j / 2) * D + j / 2].My, w: G.wMax, r: G };
G.nos.forEach(function (I) { H.Mxp = Math.max(H.Mxp, I.Mx); H.Mxn = Math.min(H.Mxn, I.Mx); H.Myp = Math.max(H.Myp, I.My); H.Myn = Math.min(H.Myn, I.My); });
for (B = 0; B <= j; B++) H.My0 = Math.min(H.My0, G.nos[B].My);
for (C = 0; C <= j; C++) H.Mx0 = Math.min(H.Mx0, G.nos[C * D].Mx);
return H;
}
function o(t, u, v, w, x, y, z) {
var A = null, B, C, D = z || i;
for (B = 0; B < D.length; B++) {
var E = D[B]; if (E / 10 > t.h / 8 + 1e-9) break;
for (C = 20; C >= 7; C -= 0.5) {
var F = 100 * m(E) / C; if (F < v - 1e-9) continue;
var G = p(t, u, F, E, C, w, x);
if (G > y + 1e-9) continue;
if (!A || F < A.As - 1e-9) A = { phi: E, s: C, As: F, wk: G };
break;
}
}
return A;
}
function p(t, u, v, w, x, y, z) {
var A = d(), B = A.estadioII(t, v, 0, u.alphaE), C = t.d - B.x / 3, D = t.d - t.h / 2;
var E = Math.abs(y) * 100 - z * D, F = E > 0 ? (E / C + z) / v : z / v;
if (!(F > 0)) return 0;
var G = w / 10, H = Math.min(t.h / 2, t.h - t.d + 7.5 * G), I = Math.min(x, 15 * G) * H;
return A.abertura(G, F, m(w) / I, u.fctm, u.Es).wk * 10;
}
function q(t, u, v, w, x, y, z) {
var A = w * (3 * t * t - 4 * x * x) / 24 + y * t * t / 8, B = (w * (t - x) + y * t) / 2, C = t <= u ? 0.6 * t : Math.min(0.2 * (t + 2 * u), 0.8 * u);
var D = l * A / C, E = Math.max(D / z.fyd, A / C / 20),
F = l * B, G = 0.10 * v * Math.min(t, u) * 100 * z.fcd, H = null, I, J;
[10, 12.5, 16, 20].some(function (K) { J = Math.max(4, 2 * Math.ceil(E / m(K) / 2 - 1e-9)); H = { n: J, phi: K, As: J * m(K) }; return J <= 8; });
return { L: t, h: u, M: A, R: B, z: C, T: D, As: E, arm: H, Vd: F, VRd: G, faixa: Math.min(0.25 * u - 0.05 * t, 0.2 * t) > 0.1 ? Math.min(0.25 * u - 0.05 * t, 0.2 * t) : 0.1 };
}
function r(t) {
var u = c(), v = d(); t = t || {};
var w = t.tipo === "apoiado" || t.tipo === "enterrado" ? t.tipo : "elevado";
var x = f(t.a, 0), y = f(t.b, 0), z = f(t.H, 0), A = f(t.hw, 0), B = f(t.t, 0), C = f(t.tf, 0), D = Math.max(0, f(t.tc, 0)), E = f(t.fck, 30), F = f(t.cob, 3), G = f(t.wk, 0.2);
var H = w === "elevado" && t.apoio !== "continuo";
var I = f(t.gs, 18), J = f(t.phi, 30), K = Math.max(0, f(t.qs, 0)), L = Math.max(0, f(t.terra, 0)), M = t.na == null || t.na === "" ? null : f(t.na, null);
if (!(x > 0 && y > 0 && z > 0)) return u.invalido("reservatorio", "Informe o comprimento, a largura e a altura internos.");
if (!(A > 0)) return u.invalido("reservatorio", "Informe a lâmina d'água.");
if (A > z + 1e-9) return u.invalido("reservatorio", "A lâmina d'água não pode passar da altura interna.");
if (!(B > 0 && C > 0)) return u.invalido("reservatorio", "Informe as espessuras da parede e do fundo.");
if (!(E >= 20 && E <= 50)) return u.invalido("reservatorio", "fck fora do intervalo do motor (C20 a C50).");
if (!(F >= 1.5 && B - F - 0.5 >= 5 && C - F - 0.5 >= 5 && (!D || D - F - 0.5 >= 4) && Math.min(B, C) - F >= 7)) return u.invalido("reservatorio", "Espessura pequena demais para o cobrimento.");
if (Math.max(x, y) / z > 4 || z / Math.min(x, y) > 4) return u.invalido("reservatorio", "Proporção fora do que este motor cobre (lados e altura com razão de no máximo 4).");
var N = v.material(E); if (!N.ok) return u.invalido("reservatorio", N.motivo);
var O = B / 100, P = C / 100, Q = D / 100, R = x + O, S = y + O, T = z + P / 2 + (D ? Q / 2 : 0), U = N.Ecs * 1e4;
var V = P / 2 + A, W = k * V, X = 1 - Math.sin(J * h / 180);
var Y = function (Wa, Xa) { return k * Math.max(0, V - Xa); };
var Z = function (Wa, Xa) {
var Ya = T + Q / 2 + L - Xa, Za = X * (I * Ya + K);
if (M != null && Ya > M) Za = X * (I * M + (I - k) * (Ya - M) + K) + k * (Ya - M);
return Math.max(0, Za);
};
var _ = { x0: "engaste", x1: "engaste", y0: "engaste", y1: D ? "apoio" : "livre" };
var $ = u.novo("reservatorio");
$.norma("ABNT NBR 6118 (17.3.3, 19)");
$.premissa("Água", "γ = 10 kN/m³, lâmina " + g(A, 2) + " m", "projetista");
$.premissa("Paredes", "placas engastadas no fundo e nas quinas, " + (D ? "apoiadas na tampa" : "livres no alto"), "modelo");
$.premissa("Materiais", "C" + E + ", CA-50, cobrimento " + g(F, 1) + " cm", "projetista");
$.premissa("Abertura de fissura admitida", g(G, 2) + " mm com o reservatório cheio", f(t.wk, null) == null ? "adotado para estanqueidade — não conferido na norma" : "projetista");
if (w === "enterrado") $.premissa("Solo", "γ = " + g(I, 1) + " kN/m³, φ = " + g(J, 0) + "°, K0 = 1 − sen φ = " + g(X, 3) + " (repouso, a parede não anda)" + (M != null ? ", água a " + g(M, 2) + " m" : ", sem lençol freático"), "projetista");
if (F < 3) $.ver("Cobrimento para peça em contato com água ou solo (pelo menos 3 cm)", 3, F, "cm", { soAviso: true, fonte: "adotado — conferir a classe de agressividade" });
var aa = [], ba = [];
function ca(Wa, Xa, Ya, Za, _a, $a) {
var ab = null, bb = false;
Za = Za.filter(function (cb, db) { return db === 0 || cb.M > 0 || cb.N > 0; });
i.forEach(function (cb) {
if (cb / 10 > _a / 8 + 1e-9) return;
var db = F + ($a || 0) / 10 + cb / 20, eb = { bw: 100, h: _a, d: _a - db, dl: db }, fb = v.asMin(eb, N).As, gb = fb, hb = Za[0], ib = -1, jb = false;
Za.forEach(function (qb) {
var rb = l * qb.M, sb = l * qb.N, tb = rb - sb * (eb.d - _a / 2) / 100, ub;
if (tb > 0) { var vb = v.flexao(eb, tb * 100, N); if (!vb.ok || vb.dupla) { jb = true; return; } ub = vb.As + sb / N.fyd; } else ub = sb / N.fyd;
if (ub > ib) { ib = ub; hb = qb; } gb = Math.max(gb, ub);
});
if (jb) return; bb = true;
var kb = null, lb = gb, mb, nb;
for (nb = 0; nb < 6; nb++) {
var ob = null; mb = 0;
Za.forEach(function (qb) { var rb = o(eb, N, lb, qb.agu ? qb.M : 0, qb.agu ? qb.N : 0, qb.agu ? G : 1e9, [cb]); if (!rb) { ob = false; return; } if (ob !== false && (!ob || rb.As > ob.As)) ob = rb; if (qb.agu) mb = Math.max(mb, rb.wk); });
if (!ob) { kb = null; break; }
var pb = kb && Math.abs(ob.As - kb.As) < 1e-9; kb = ob; lb = ob.As; if (pb) break;
}
if (!kb) return;
if (!ab || kb.As < ab.arm.As - 1e-9) ab = { face: Ya, M: hb.M, N: hb.N, As: gb, AsMin: fb, arm: kb, wk: Za.some(function (qb) { return qb.agu; }) ? mb : null, d: eb.d, eixo: db };
});
if (!ab) ba.push(Wa.nome + " (" + Ya + "): " + (bb ? "nenhuma barra atende o aço e a fissura — aumente a espessura" : "a espessura não resiste à flexão"));
Wa.faces[Xa] = ab || { face: Ya, M: Za[0].M, N: Za[0].N, As: null, arm: null };
return ab ? ab.arm.phi : 0;
}
var da = [];
function ea(Wa, Xa, Ya, Za) {
var _a = Wa.faces.filter(function (eb) { return eb && eb.arm; }); if (!_a.length) return;
var $a = Math.min.apply(null, _a.map(function (eb) { return eb.d; })), ab = Math.min.apply(null, _a.map(function (eb) { return eb.arm.As; }));
var bb = l * Xa * Ya / 2, cb = -l * Za / (100 * Wa.h);
var db = (0.25 * N.fctd * Math.max(1, 1.6 - $a / 100) * (1.2 + 40 * Math.min(0.02, ab / (100 * $a))) + 0.15 * cb) * 100 * $a;
Wa.V = { Vd: bb, VRd1: db }; da.push(Wa);
}
var fa = [["Parede de " + g(x, 2) + " m", R, y, "a"], ["Parede de " + g(y, 2) + " m", S, x, "b"]], ga = [], ha = [], ia = 0, ja;
for (ja = 0; ja < 2; ja++) {
var ka = fa[ja], la = n(ka[1], T, O, U, _, 0, Y), ma = w === "enterrado" ? n(ka[1], T, O, U, _, 0, Z) : null;
if (!la || (w === "enterrado" && !ma)) return u.invalido("reservatorio", "A placa da parede não fechou: confira as medidas.");
ga.push({ pw: ka, cheio: la, terra: ma }); ha.push(-la.My0);
if (ma) ia = Math.max(ia, -ma.My0);
}
var na = Math.max(ha[0], ha[1]);
var oa = x + 2 * O, pa = y + 2 * O, qa = 25 * O * 2 * (R + S) * (z + Q), ra = 25 * P * oa * pa, sa = 25 * Q * oa * pa, ta = L * I * oa * pa;
var ua = null, va = 0, wa = k * A + 25 * P + 1;
if (w === "elevado") {
ua = n(R, S, P, U, { x0: "engaste", x1: "engaste", y0: "engaste", y1: "engaste" }, wa);
va = Math.max(-ua.My0, -ua.Mx0, na);
}
ga.forEach(function (Wa) {
var Xa = Wa.cheio, Ya = Wa.terra || { Mxp: 0, Mxn: 0, Myp: 0, Myn: 0 };
var Za = W * Wa.pw[2] / 2;
var _a = { nome: Wa.pw[0], tipo: "parede", lado: Wa.pw[3], L: Wa.pw[1], H: T, h: B, N: Za, cheio: { Mxp: Xa.Mxp, Mxn: Xa.Mxn, Myp: Xa.Myp, Myn: Xa.Myn, My0: Xa.My0 },
mapa: { n: j, Mx: Xa.r.nos.map(function (db) { return db.Mx; }), My: Xa.r.nos.map(function (db) { return db.My; }) }, terra: Wa.terra ? { Mxp: Ya.Mxp, Mxn: Ya.Mxn, Myp: Ya.Myp, Myn: Ya.Myn } : null, faces: [] };
var $a = H ? wa * Math.min(R, S) / 2 : 0;
var ab = function (db, eb, fb) { return [{ M: db, N: eb, agu: true }].concat(Wa.terra ? [{ M: fb, N: 0, agu: false }] : []); };
var bb = ca(_a, 0, "horizontal, por dentro", ab(-Xa.Mxn, Za, Ya.Mxp), B), cb = ca(_a, 1, "horizontal, por fora", ab(Xa.Mxp, Za, -Ya.Mxn), B);
ca(_a, 2, "vertical, por dentro", ab(Math.max(-Xa.Myn, va), $a, Ya.Myp), B, bb); ca(_a, 3, "vertical, por fora", ab(Xa.Myp, $a, -Ya.Myn), B, cb);
ea(_a, Math.max(W, Wa.terra ? Z(0, 0) : 0), Math.min(T, Wa.pw[1]), Math.max(Za, $a));
if (H) _a.vp = q(Wa.pw[1], z + P, B, (wa + (D ? 25 * Q + 1.5 : 0)) * Math.min(R, S) / 2, Math.min(R, S) / 2, 25 * O * z, N);
aa.push(_a);
});
var xa = { nome: "Fundo", tipo: "fundo", L: R, B: S, h: C, faces: [] }, ya = W * T / 2;
var za = R <= S;
function Aa(Wa, Xa, Ya, Za, _a, $a, ab) {
var bb = 0, cb = [[Xa, Ya, ab[0]], [Za, _a, ab[1]]]; if (!za) cb.reverse();
cb.forEach(function (db) { bb = ca(Wa, db[1], db[2], db[0], $a, bb); });
}
var Ba = "direção do lado de " + g(x, 2) + " m, ", Ca = "direção do lado de " + g(y, 2) + " m, ";
if (w === "elevado") {
var Da = Math.max(0, -ua.My0 - ha[0]) / 2, Ea = Math.max(0, -ua.Mx0 - ha[1]) / 2;
xa.q = wa; xa.borda = va; xa.N = ya;
Aa(xa, [{ M: va, N: ya, agu: true }], 0, [{ M: va, N: ya, agu: true }], 2, C, [Ba + "em cima (junto às paredes)", Ca + "em cima (junto às paredes)"]);
Aa(xa, [{ M: ua.centroX + Ea, N: ya, agu: true }], 1, [{ M: ua.centroY + Da, N: ya, agu: true }], 3, C, [Ba + "embaixo (meio)", Ca + "embaixo (meio)"]);
} else {
var Fa = D ? (25 * Q + 0.5 + (w === "enterrado" ? I * L + K : 1)) * oa * pa : 0;
var Ga = M != null ? Math.max(0, k * (T + Q / 2 + P / 2 + L - M)) - 25 * P : 0, Ha = (qa + Fa) / (oa * pa), Ia = Math.max(Ha, Ga);
var Ja = n(R, S, P, U, { x0: "apoio", x1: "apoio", y0: "apoio", y1: "apoio" }, Ia), Ka = n(R, S, P, U, { x0: "engaste", x1: "engaste", y0: "engaste", y1: "engaste" }, Ia);
xa.q = Ia; xa.borda = na; xa.N = 0;
Aa(xa, [{ M: Math.max(Ja.centroX, na), N: ya, agu: true }], 0, [{ M: Math.max(Ja.centroY, na), N: ya, agu: true }], 2, C, [Ba + "em cima", Ca + "em cima"]);
Aa(xa, [{ M: Math.max(-Ka.Mx0, ia, na), N: 0, agu: false }], 1, [{ M: Math.max(-Ka.My0, ia, na), N: 0, agu: false }], 3, C, [Ba + "embaixo", Ca + "embaixo"]);
$.pendencia("Fundo no chão: conferir a tensão no terreno (" + g((qa + ra + Math.max(Fa, sa + ta)) / (oa * pa) + k * A, 1) + " kPa cheio) com a admissível da sondagem, e o recalque.");
}
ea(xa, xa.q, Math.min(R, S), ya);
aa.push(xa);
if (D) {
var La = w === "enterrado" ? I * L + K : 1, Ma = 25 * Q + 0.5 + La, Na = n(R, S, Q, U, { x0: "apoio", x1: "apoio", y0: "apoio", y1: "apoio" }, Ma);
var Oa = { nome: "Tampa", tipo: "tampa", L: R, B: S, h: D, q: Ma, faces: [] };
Aa(Oa, [{ M: Na.centroX, N: 0, agu: false }], 0, [{ M: Na.centroY, N: 0, agu: false }], 1, D, [Ba + "embaixo", Ca + "embaixo"]);
ea(Oa, Ma, Math.min(R, S), 0);
aa.push(Oa);
$.premissa("Carga na tampa", g(Ma, 2) + " kN/m² (peso próprio, 0,5 de revestimento e " + (w === "enterrado" ? "terra e sobrecarga informadas" : "1,0 de manutenção, NBR 6120 Tabela 10") + ")", "projetista");
$.pendencia("Tampa calculada apoiada nas paredes: prever em cima, junto a elas, a armadura mínima para a fissura da continuidade.");
$.pendencia("Abertura de inspeção na tampa: reforçar as bordas (não calculado).");
}
da.forEach(function (Wa) { $.ver(Wa.nome + ": cortante sem estribo", Wa.V.Vd, Wa.V.VRd1, "kN/m", { norma: "NBR 6118", item: "19.4.1", obs: Wa.V.Vd > Wa.V.VRd1 ? "aumente a espessura" : "" }); });
aa.forEach(function (Wa) {
if (!Wa.vp) return;
$.ver(Wa.nome + " como viga-parede: tirante no pé", Wa.vp.As, Wa.vp.arm.As, "cm²", { norma: "NBR 6118", item: "22.4", fonte: "As = Md/(z·fyd), z = " + g(Wa.vp.z, 2) + " m (CEB); até 200 MPa em serviço, pela fissura" });
$.ver(Wa.nome + " como viga-parede: compressão da biela", Wa.vp.Vd, Wa.vp.VRd, "kN", { fonte: "Vd ≤ 0,10·t·h·fcd, com h até o vão (CEB, adotado)" });
});
var Pa = 0, Qa = "";
aa.forEach(function (Wa) { Wa.faces.forEach(function (Xa) { if (Xa.wk != null && Xa.wk >= Pa) { Pa = Xa.wk; Qa = Wa.nome + ", " + Xa.face; } }); });
$.ver("Aço e espessura resolvem todas as faces", ba.length, 0, "", ba.length ? { obs: ba.join("; ") } : {});
$.ver("Maior abertura de fissura (" + Qa + ")", Pa, G, "mm", { norma: "NBR 6118", item: "17.3.3.2" });
$.ver("Parede com pelo menos 15 cm (para concretar e vedar)", 15, B, "cm", { soAviso: true, fonte: "adotado" });
var Ra = x * y * A, Sa = qa + ra + sa, Ta = { tipo: w, a: x, b: y, H: z, hw: A, t: B, tf: C, tc: D, fck: E, cob: F, wkLim: G, terra: L, na: M, volume: Ra, peso: Sa, agua: k * Ra, elementos: aa, wkMax: Pa, faltou: ba };
if (w !== "elevado" && M != null) {
var Ua = k * oa * pa * Math.max(0, T + Q / 2 + P / 2 + L - M), Va = Sa + ta;
Ta.empuxo = Ua;
$.ver("Flutuação com o reservatório vazio (peso ≥ 1,2 × subpressão)", 1.2 * Ua, Va, "kN", { fonte: "coeficiente adotado" });
}
Ta.apoio = w === "elevado" ? (H ? "cantos" : "continuo") : null;
if (w === "elevado") {
$.premissa("Apoio do reservatório", H ? "quatro pilares, um em cada canto: as paredes vencem o vão como viga-parede" : "viga ou parede por baixo de todo o contorno, que recebe a carga direto", "projetista");
$.pendencia("A estrutura de apoio recebe " + g(Sa + k * Ra, 0) + " kN (peso próprio e água)" + (H ? ", " + g((Sa + k * Ra) / 4, 0) + " kN por pilar" : "") + ". Pilares, vento e fundação não são calculados aqui.");
if (H) $.pendencia("Viga-parede: ancorar o tirante inteiro além da face do pilar (gancho ou laço) e conferir o esmagamento no topo do pilar; pilar fora do canto não é tratado.");
else $.pendencia("As vigas sob o contorno precisam ser calculadas com a carga das paredes, do fundo e da água; se forem só pilares, trocar o apoio.");
}
$.pendencia("Passagens de tubulação, juntas de concretagem, impermeabilização e retração não são calculadas.");
Ta.assinatura = u.assinatura(t);
return $.fechar(Ta);
}
var s = { calcular: r, placa: n, barras: o, vigaParede: q, abertura: p };
a.ConcReservatorio = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
