/*RA:9ea3b7101ce4d351dc6b7076fd2030df:de48d8a8d7e9223dec6ddaf7ba14b76a*/
(function (a) {
"use strict";
function b(A, B) { if (a[A]) return a[A]; if (typeof require === "function") { try { return require(B); } catch (C) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidGeo", "./biminstgeo.js"); }
function e() { return b("HidNormas", "./hidnormas.js"); }
function f(A) { return Array.isArray(A) ? A : []; }
function g(A, B) { var C = Number(A); return isFinite(C) ? C : B; }
var h = 10000;
function i(A) { return Math.round(A * h) / h; }
function j(A, B, C) { return { x: i(A), y: i(B), z: i(C) }; }
function k(A, B) { var C = A.x - B.x, D = A.y - B.y, E = A.z - B.z; return Math.sqrt(C * C + D * D + E * E); }
function l(A, B) { return { x: A.x - B.x, y: A.y - B.y, z: A.z - B.z }; }
function m(A) { var B = Math.sqrt(A.x * A.x + A.y * A.y + A.z * A.z); return B > 1e-12 ? { x: A.x / B, y: A.y / B, z: A.z / B } : { x: 0, y: 0, z: 0 }; }
function n(A) { return (Math.round(g(A, 0) * 100) / 100).toFixed(2).replace(".", ","); }
var o = 1e-6;
var p = {
tolCota: 0.002,
lateralMin: 0.002,
pontaMeio: 0.02,
folgaEncaixe: 0.003,
tolEncaixe: 0.001,
raioProlonga: 0.15,
alcanceProlonga: 3.0
};
function q(A, B, C, D, E, F) {
var G = d(); if (!G || !G.facesNo) return null;
var H = null; try { H = G.facesNo({ tipo: A, material: B, sistema: C, dn: D }, E)[F]; } catch (I) { H = null; }
return H == null ? null : H;
}
function r(A) { return [A.x, A.y, A.z]; }
function s(A) { return { x: -A.x, y: -A.y, z: -A.z }; }
function t(A, B) { var C = Math.max(-1, Math.min(1, A.x * B.x + A.y * B.y + A.z * B.z)); return Math.acos(C) * 180 / Math.PI; }
function u(A, B) {
if (A !== "esgoto") return 0;
var C = e(); if (!C || !C.tabela) return null;
var D = null;
try { var E = C.tabela("es.declividade_minima"), F = f(E && E.linhas).filter(function (G) { return G.dn_max === "*" || Number(B) <= g(G.dn_max, -1); })[0]; D = F ? g(F.declividade_pct, null) : null; } catch (G) { D = null; }
return D == null ? null : D / 100;
}
function v(A, B, C) {
var D = c(); if (!D || !D.opDoTrecho || !D.dividirTrecho) return { ok: false, erro: "O motor das instalações não está carregado.", ops: [] };
var E = D.TOL, F = f(A && A.instalacoes && A.instalacoes.trechos), G = {}; F.forEach(function (eb) { G[String(eb.id)] = eb; });
var H = G[String(B)], I = G[String(C)];
if (!H || !I || H === I) return { ok: false, erro: "Selecione dois tubos: o que vai ligar e, com Ctrl+clique, o de destino (a cota de referência é a dele).", ops: [] };
if (H.sistema !== I.sistema) return { ok: false, erro: "Os tubos são de sistemas diferentes (" + H.sistema + " × " + I.sistema + "): não se ligam.", ops: [] };
if (["p1", "p2"].some(function (eb) { return k(H[eb], I.p1) <= E || k(H[eb], I.p2) <= E; })) return { ok: false, erro: "Os dois tubos já estão ligados.", ops: [] };
var J = function (eb) { return !F.some(function (fb) { return fb.id !== H.id && (k(fb.p1, H[eb]) <= E || k(fb.p2, H[eb]) <= E); }); };
var K = ["p1", "p2"].filter(J); if (!K.length) return { ok: false, erro: "O 1º tubo não tem ponta livre: as duas já estão ligadas.", ops: [] };
var L = g(H.dn, 0), M = H.material, N = H.sistema, O = [];
var P = Math.abs(I.p1.x - I.p2.x) < o && Math.abs(I.p1.z - I.p2.z) < o;
function Q(eb) { var fb = H[eb], gb = H[eb === "p1" ? "p2" : "p1"], hb = m(l(fb, gb)), ib = { x: (I.p1.x + I.p2.x) / 2 - fb.x, y: 0, z: (I.p1.z + I.p2.z) / 2 - fb.z }; return hb.x * ib.x + hb.z * ib.z; }
var R = K.sort(function (eb, fb) { var gb = w(H[eb], I) - w(H[fb], I); return Math.abs(gb) > 0.01 ? gb : Q(fb) - Q(eb); })[0], S = H[R], T = H[R === "p1" ? "p2" : "p1"], U = m(l(S, T));
var V = Math.abs(U.y) > 1 - o, W = Math.abs(U.y) < 0.2;
var X, Y = null, Z;
if (P) {
var _ = Math.min(I.p1.y, I.p2.y), $ = Math.max(I.p1.y, I.p2.y), aa = Math.max(_, Math.min($, S.y));
X = { x: I.p1.x, y: aa, z: I.p1.z };
Y = (aa - I.p1.y) / (I.p2.y - I.p1.y);
} else {
var ba = I.p2.x - I.p1.x, ca = I.p2.z - I.p1.z, da = ba * ba + ca * ca, ea;
ea = null;
if (W) {
var fa = -U.x * ca + ba * U.z, ga = I.p1.x - S.x, ha = I.p1.z - S.z;
if (Math.abs(fa) > o) { var ia = (ga * -ca + ba * ha) / fa, ja = (U.x * ha - U.z * ga) / fa; if (ia > -o && ja >= 0 && ja <= 1) ea = ja; }
}
if (ea == null) ea = Math.max(0, Math.min(1, ((S.x - I.p1.x) * ba + (S.z - I.p1.z) * ca) / da));
if (ea < p.pontaMeio) ea = 0; else if (ea > 1 - p.pontaMeio) ea = 1;
Y = ea; X = { x: I.p1.x + ba * ea, y: I.p1.y + (I.p2.y - I.p1.y) * ea, z: I.p1.z + ca * ea };
}
var ka = Y > o && Y < 1 - o;
var la = i(X.y);
var ma = u(N, L); if (ma == null) { O.push("declividade mínima do esgoto sem tabela (HidNormas es.declividade_minima): os horizontais novos saíram sem queda"); ma = 0; }
var na = N === "esgoto" && !P && I.p1.y < I.p2.y - p.tolCota ? -1 : 1, oa = na > 0 ? m(l(I.p2, I.p1)) : m(l(I.p1, I.p2)), pa = N === "esgoto" && ka && !P;
if (N === "esgoto" && !P && !ka && (na > 0 ? Y >= 1 - o : Y <= o)) return { ok: false, erro: "Conectar pela altura: a ligação cairia na ponta de JUSANTE do " + I.id + " (a mais baixa) — no esgoto o ramal entra no meio do coletor (junção 45° a favor do escoamento) ou na ponta de montante dele.", ops: [] };
if (N === "esgoto" && P) {
var qa = Math.abs(X.x - S.x) + Math.abs(X.z - S.z), ra = i(S.y - qa * ma), sa = Math.min(I.p1.y, I.p2.y), ta = Math.max(I.p1.y, I.p2.y);
if (ra < sa + o || ra > ta - o) return { ok: false, erro: "Conectar pela altura: descendo com a declividade, o ramal chegaria a " + n(ra) + " m, fora do " + I.id + " (" + n(sa) + " a " + n(ta) + " m).", ops: [] };
X = { x: X.x, y: ra, z: X.z }; Y = (ra - I.p1.y) / (I.p2.y - I.p1.y); ka = Y > o && Y < 1 - o; la = ra;
}
function ua(eb, fb, gb) { var hb = g(I.dn, L); return q(eb, M, N, hb, [{ d: r(s(fb)), chega: true, dn: hb }, { d: r(fb), chega: false, dn: hb }, { d: r(gb), chega: true, dn: L }], 2); }
var va = X, wa = null;
if (pa) {
var xa = { x: -oa.z, y: 0, z: oa.x }; if ((S.x - X.x) * xa.x + (S.z - X.z) * xa.z < 0) xa = s(xa);
var ya = m({ x: xa.x - oa.x, y: 0, z: xa.z - oa.z }), za = ua("juncao", oa, ya);
var Aa = W && Math.abs(U.x * oa.x + U.z * oa.z) < 0.1 ? U : m({ x: -ya.x - oa.x * 0, y: 0, z: -ya.z });
var Ba = q("joelho45", M, N, L, [{ d: r(s(Aa)), chega: true, dn: L }, { d: r(s(ya)), chega: false, dn: L }], 1);
var Ca = (za != null ? za : 0) + (Ba != null ? Ba : 0) + p.folgaEncaixe;
var Da = Math.hypot(I.p2.x - I.p1.x, I.p2.z - I.p1.z), Ea = Ca * Math.SQRT1_2, Fa = W && Math.abs(U.x * oa.x + U.z * oa.z) < 0.1, Ga = Y + na * Ea / Da;
if (Fa && Ga > p.pontaMeio && Ga < 1 - p.pontaMeio) {
wa = { x: X.x + xa.x * Ea, y: X.y + Ca * ma, z: X.z + xa.z * Ea };
Y = Ga; X = { x: I.p1.x + (I.p2.x - I.p1.x) * Ga, y: I.p1.y + (I.p2.y - I.p1.y) * Ga, z: I.p1.z + (I.p2.z - I.p1.z) * Ga };
wa.y = X.y + Ca * ma;
} else wa = { x: X.x + ya.x * Ca, y: X.y + Ca * ma, z: X.z + ya.z * Ca };
va = wa; Z = "juncao45";
} else Z = ka ? "te" : "ponta";
var Ha = [S], Ia = Math.abs(va.x - S.x) + Math.abs(va.z - S.z), Ja = va.y + (N === "esgoto" ? Ia * ma : 0);
if (N === "esgoto" && Ja > S.y + p.tolCota) return { ok: false, erro: "Conectar pela altura: no esgoto o tubo não sobe — a ponta do " + H.id + " está a " + n(S.y) + " m e a ligação no " + I.id + " pede " + n(Ja) + " m (a cota dele + a declividade do caminho). Ligue num ponto mais baixo do coletor ou abaixe o ramal.", ops: [], rota: [S, va] };
if (Math.abs(S.y - Ja) > p.tolCota) Ha.push({ x: S.x, y: Ja, z: S.z });
var Ka = Ha[Ha.length - 1];
var La = va.x - Ka.x, Ma = va.z - Ka.z;
if (Math.abs(La) > p.lateralMin && Math.abs(Ma) > p.lateralMin) {
var Na = W ? Math.abs(U.x) >= Math.abs(U.z) : Math.abs(La) >= Math.abs(Ma);
var Oa = Na ? { x: va.x, z: Ka.z } : { x: Ka.x, z: va.z }, Pa = Math.abs(Oa.x - Ka.x) + Math.abs(Oa.z - Ka.z);
Ha.push({ x: Oa.x, y: Ka.y - (N === "esgoto" ? Pa * ma : 0), z: Oa.z });
}
Ha.push({ x: va.x, y: va.y, z: va.z });
if (wa) Ha.push({ x: X.x, y: X.y, z: X.z });
Ha = Ha.map(function (eb) { return j(eb.x, eb.y, eb.z); }).filter(function (eb, fb, gb) { return fb === 0 || k(eb, gb[fb - 1]) > o; });
if (Ha.length < 2) return { ok: false, erro: "Os dois tubos já se tocam.", ops: [] };
var Qa = []; for (var Ra = 0; Ra + 1 < Ha.length; Ra++) Qa.push({ a: Ha[Ra], b: Ha[Ra + 1], u: m(l(Ha[Ra + 1], Ha[Ra])), L: k(Ha[Ra], Ha[Ra + 1]) });
var Sa = Qa.length && t(U, Qa[0].u) < 1;
function Ta(eb, fb, gb) {
var hb = t(eb, fb); if (hb < 1) return 0;
if (hb > 136) return NaN;
var ib = hb <= 46 ? "joelho45" : "joelho90";
return q(ib, M, N, L, [{ d: r(s(eb)), chega: true, dn: L }, { d: r(fb), chega: false, dn: L }], gb === "chega" ? 0 : 1);
}
var Ua = 0, Va = null, Wa = false, Xa = null;
Qa.forEach(function (eb, fb) {
var gb = fb === 0 ? U : Qa[fb - 1].u, hb = fb === 0 && Sa ? 0 : Ta(gb, eb.u, "sai");
var ib;
if (fb === Qa.length - 1) ib = ka ? ua(Z === "juncao45" ? "juncao" : "te", oa, s(eb.u)) : Ta(eb.u, P ? m(l(I[Y <= o ? "p2" : "p1"], X)) : (Y <= o ? oa : s(oa)), "chega");
else ib = Ta(eb.u, Qa[fb + 1].u, "chega");
if ((typeof hb === "number" && isNaN(hb)) || (typeof ib === "number" && isNaN(ib))) { Xa = fb; return; }
if (hb == null || ib == null) { Wa = true; return; }
var jb = hb + ib + p.folgaEncaixe - eb.L; if (jb > Ua) { Ua = jb; Va = fb; }
});
if (Xa != null) return { ok: false, erro: "Conectar pela altura: o trecho " + (Xa + 1) + " voltaria por cima do anterior (ou por dentro do " + I.id + ") — ligue no meio do " + I.id + " ou afaste a ponta do " + H.id + ".", ops: [], rota: Ha };
if (Ua > p.tolEncaixe) return { ok: false, erro: "Conectar pela altura: o trecho " + (Va + 1) + " da ligação tem " + n(Qa[Va].L * 100) + " cm e as conexões das pontas pedem " + n((Qa[Va].L + Ua - p.folgaEncaixe) * 100) + " cm — as peças ficariam sobrepostas. Afaste a ponta do tubo (ou mude a cota dele) e conecte de novo.", ops: [], rota: Ha, falta: i(Ua) };
if (Wa) O.push("o encaixe das conexões não foi conferido: sem o perfil medido da peça no catálogo (" + M + ", DN " + L + ")");
var Ya = [];
if (ka) {
var Za = D.dividirTrecho(A, I.id, j(X.x, X.y, X.z));
if (!Za || Za.length !== 2) return { ok: false, erro: "Não deu para dividir o tubo de destino nesse ponto (perto demais da ponta).", ops: [] };
Ya = Ya.concat(Za); Ha[Ha.length - 1] = j(Za[0].p2.x, Za[0].p2.y, Za[0].p2.z);
}
var _a = D.opDoTrecho(H), $a = 0;
if (Sa) { _a[R] = Ha[1]; $a = 1; }
if (_a.continua === R) delete _a.continua; else if (_a.continua === "ambos") _a.continua = R === "p1" ? "p2" : "p1";
Ya.push(_a);
var ab = String(H.id) + "-con", bb = 0;
function cb() { var eb; do { eb = ab + (++bb); } while (G[eb]); return eb; }
for (var db = $a; db + 1 < Ha.length; db++) Ya.push({ op: "trecho", id: cb(), sistema: N, material: M, dn: L, p1: Ha[db], p2: Ha[db + 1] });
return { ok: true, ops: Ya, rota: Ha, cota: la, ligacao: Z, avisos: O, prolonga: Sa };
}
function w(A, B) { var C = B.p2.x - B.p1.x, D = B.p2.z - B.p1.z, E = C * C + D * D, F = E > 0 ? Math.max(0, Math.min(1, ((A.x - B.p1.x) * C + (A.z - B.p1.z) * D) / E)) : 0, G = B.p1.x + C * F - A.x, H = B.p1.z + D * F - A.z; return Math.sqrt(G * G + H * H); }
function x(A, B, C, D, E) {
D = D || p.raioProlonga; var F = null;
f(A).forEach(function (G) {
if (C && G.sistema !== C) return;
var H = G.p2.x - G.p1.x, I = G.p2.z - G.p1.z, J = Math.sqrt(H * H + I * I); if (!(J > o) || Math.abs(G.p2.y - G.p1.y) > J) return;
var K = H / J, L = I / J;
if (E && Math.abs(-(E.x - G.p1.x) * L + (E.z - G.p1.z) * K) <= 0.02) {
var M = B.x - E.x, N = B.z - E.z, O = Math.sqrt(M * M + N * N);
if (O > o && Math.abs(M * L - N * K) / O > 0.174) return;
}
var P = (B.x - G.p1.x) * K + (B.z - G.p1.z) * L, Q = Math.abs(-(B.x - G.p1.x) * L + (B.z - G.p1.z) * K);
var R = P > J ? P - J : (P < 0 ? -P : 0); if (!(R > 0) || R > p.alcanceProlonga || Q > D) return;
var S = P / J, T = { tipo: "prolongamento", x: i(G.p1.x + K * P), y: i(G.p1.y + (G.p2.y - G.p1.y) * S), z: i(G.p1.z + L * P), dn: G.dn, trecho: G.id, d: Q };
if (!F || Q < F.d) F = T;
});
return F;
}
function y(A, B, C, D, E) {
var F = Math.hypot(A.x, A.z), G = C.x - B.x, H = C.z - B.z, I = Math.hypot(G, H);
if (!(F > 1e-9) || !(I > 0.005)) return null;
var J = Math.abs((A.x * G + A.z * H) / (F * I));
if (!(J > 0.5 && J < 0.866)) return null;
var K = -A.z / F, L = A.x / F; if (K * G + L * H < 0) { K = -K; L = -L; }
var M = d(), N = null, O = null;
try { var P = M && M.cotasConexao ? M.cotasConexao(D, "te", E) : null, Q = M && M.cotasConexao ? M.cotasConexao(D, "joelho45", E) : null;
N = P ? g(P.zb != null ? P.zb : P.zr, null) : null; O = Q ? g(Q.z, null) : null; } catch (T) { N = O = null; }
var R = !(N > 0 && O > 0), S = R ? 0.10 : (N + O + 5) / 1000;
S = Math.round(S * 1000) / 1000;
return { toco: { x: B.x + K * S, z: B.z + L * S }, desl: { x: K * S, z: L * S }, L: S, semMedida: R };
}
var z = { VERSAO: 1, saida45Agua: y, GEO_CON: p, conectarRef: v, snapProlongamento: x };
a.BimInstConectar = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
