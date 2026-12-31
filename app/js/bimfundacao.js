/*RA:97d98ef22203d8bb5a98ea9e295632fa:de2df9bcba6e90a4e499c0da407aba50*/
(function (a) {
"use strict";
function b(H, I) {
if (a[H]) return a[H];
if (typeof require === "function") { try { return require(I); } catch (J) {} }
return null;
}
function c(H, I) { if (H == null || H === "") return I; var J = Number(H); return isFinite(J) ? J : I; }
function d(H) { return typeof H === "number" && isFinite(H); }
function e(H) { return Array.isArray(H) ? H : []; }
function f(H) { return H == null ? "" : String(H); }
function g(H) { return Math.round(H * 10000) / 10000; }
function h(H) { return Math.round(H * 1e6) / 1e6; }
function i(H) { return H == null ? H : JSON.parse(JSON.stringify(H)); }
function j(H, I) { return !!H && Object.prototype.hasOwnProperty.call(H, I); }
function k(H) { return !!H && typeof H === "object" && !Array.isArray(H); }
var l = {
sapata: { rotulo: "Sapata isolada", ifc: "IFCFOOTING", pre: "PAD_FOOTING" },
bloco: { rotulo: "Bloco sobre estacas", ifc: "IFCFOOTING", pre: "PILE_CAP" },
estaca: { rotulo: "Estaca", ifc: "IFCPILE", pre: "BORED" },
baldrame: { rotulo: "Baldrame (viga de fundação)", ifc: "IFCFOOTING", pre: "FOOTING_BEAM" },
corrida: { rotulo: "Sapata corrida", ifc: "IFCFOOTING", pre: "STRIP_FOOTING" },
radier: { rotulo: "Radier", ifc: "IFCSLAB", pre: "BASESLAB" },
tubulao: { rotulo: "Tubulão", ifc: "IFCPILE", pre: "BORED" }
};
var m = 0.05;
var n = { dim: [0.05, 50], altura: [0.05, 10], diametro: [0.1, 3], estaca: [0.3, 80], nEstacas: [1, 6], taxa: [0, 1000], lastro: [0, 0.5], folga: [0, 3], desloc: [-50, 50], terreno: [-50, 50], vertices: 200 };
function o(H) { return Array.isArray(H) ? [Number(H[0]), Number(H[1])] : (H ? [Number(H.x), Number(H.z)] : [NaN, NaN]); }
function p(H) { var I = 0; for (var J = 0, K = H.length; J < K; J++) { var L = H[J], M = H[(J + 1) % K]; I += L[0] * M[1] - M[0] * L[1]; } return I / 2; }
function q(H) { var I = 0; for (var J = 0, K = H.length; J < K; J++) { var L = H[J], M = H[(J + 1) % K]; I += Math.sqrt(Math.pow(M[0] - L[0], 2) + Math.pow(M[1] - L[1], 2)); } return I; }
function r(H) {
var I = {};
e(H).forEach(function (J) { if (J && J.id != null && J.elevacao != null && J.elevacao !== "" && d(Number(J.elevacao))) I[String(J.id)] = Number(J.elevacao); });
return I;
}
function s(H, I) {
var J = I / 2, K = I * Math.sqrt(3) / 6;
return ({
1: [[0, 0]],
2: [[-J, 0], [J, 0]],
3: [[-J, -K], [J, -K], [0, 2 * K]],
4: [[-J, -J], [J, -J], [J, J], [-J, J]],
5: [[-J, -J], [J, -J], [J, J], [-J, J], [0, 0]],
6: [[-I, -J], [0, -J], [I, -J], [-I, J], [0, J], [I, J]]
})[H] || [];
}
function t(H, I, J, K, L, M, N, O) {
N = Math.max(N, H); O = Math.min(O, I); if (!(O > N)) return 0;
function P(Q) { var R = (Q - H) / (I - H); return (J + (L - J) * R) * (K + (M - K) * R); }
return (O - N) / 6 * (P(N) + 4 * P((N + O) / 2) + P(O));
}
function u(H, I, J, K) { return Math.max(0, Math.min(I, K) - Math.max(H, J)); }
function v(H, I) {
if (!(I > 0)) return H.slice();
var J = H.length, K = [], L = p(H) > 0 ? 1 : -1;
for (var M = 0; M < J; M++) {
var N = H[M], O = H[(M + 1) % J], P = O[0] - N[0], Q = O[1] - N[1], R = Math.sqrt(P * P + Q * Q), S = [-Q / R * L, P / R * L];
K.push({ n: S, c: S[0] * N[0] + S[1] * N[1] - I });
}
var T = [];
for (var U = 0; U < J; U++) {
var V = K[(U + J - 1) % J], W = K[U], X = V.n[0] * W.n[1] - V.n[1] * W.n[0];
if (Math.abs(X) < 1e-12) return null;
T.push([(V.c * W.n[1] - V.n[1] * W.c) / X, (V.n[0] * W.c - V.c * W.n[0]) / X]);
}
return T;
}
function w(H) { return H === "baldrame" || H === "corrida"; }
var x = 0.2;
function y(H, I, J) {
var K = [], L;
for (L = 0; L < J; L++) { var M = 2 * Math.PI * (L + 0.5) / J, N = Math.cos(M), O = Math.sin(M); K.push([H / 2 * N + (N >= 0 ? I / 2 : -I / 2), H / 2 * O]); }
return K;
}
function z(H, I) {
var J = i(H), K = [], L = l[J.tipoFundacao] ? J.tipoFundacao : null;
J.tipo = "fundacao";
if (!L) { J.ok = false; J.avisos = ["Tipo de fundação desconhecido."]; A(J); return J; }
var M = l[L]; J.ifc = M.ifc; J.ifcPre = M.pre; J.rotuloTipo = M.rotulo;
var N = r(I), O;
if (J.nivelId != null && j(N, String(J.nivelId))) O = N[String(J.nivelId)];
else { O = c(J.base, 0); if (J.nivelId != null && e(I).length) K.push("O nível da fundação não existe mais na obra: ficou na cota em que nasceu."); }
var P = O + c(J.deslocTopo, 0), Q = O + c(J.terreno, 0);
var R = Math.max(0, c(J.folga, 0)), S = L === "estaca" || L === "tubulao" ? 0 : Math.max(0, c(J.lastro, m));
J.elevNivel = h(O); J.cotaTopo = h(P); J.cotaTerreno = h(Q); J.folgaEf = R; J.lastroEf = S;
var T = Number(c(J.giro, 0)) * Math.PI / 180, U = Math.cos(T), V = Math.sin(T);
var W = c(J.x, 0), X = c(J.z, 0);
function Y(fb, gb) { return [W + fb * U - gb * V, X + fb * V + gb * U]; }
A(J);
var Z = c(J.largura, 0), _ = c(J.comprimento, 0), $ = c(J.altura, 0);
var aa = null, ba = P, ca = 0, da = 0, ea = 0, fa = 0, ga = 0, ha = 0;
function ia(fb, gb, hb) {
if (!(fb > 0 && gb > 0 && hb > 0)) return false;
ba = P - hb; ca = fb * gb * hb; fa = fb * gb; ga = 2 * (fb + gb); ea = ga * hb;
da = fb * gb * u(ba, P, -Infinity, Q);
aa = [Y(-fb / 2, -gb / 2), Y(fb / 2, -gb / 2), Y(fb / 2, gb / 2), Y(-fb / 2, gb / 2)];
return true;
}
if (L === "sapata" && e(J.contorno).length >= 3) {
var ja = b("BimArq", "./bimarq.js"), ka = ja ? ja.validarPoligono(J.contorno) : { ok: true, pts: e(J.contorno).map(o) };
if (!ka.ok) { K.push("Sapata: " + (ka.motivo || "contorno inválido.")); return B(J, K); }
if (!($ > 0)) { K.push("Sapata: informe a altura."); return B(J, K); }
aa = ka.pts.map(function (fb) { return [fb[0], fb[1]]; });
fa = Math.abs(p(aa)); ga = q(aa);
ba = P - $; ca = fa * $; ea = ga * $; da = fa * u(ba, P, -Infinity, Q);
J.chanfrada = false; J.rotuloTipo = "Sapata trapezoidal";
} else if (L === "sapata") {
if (!(Z >= n.dim[0] && _ >= n.dim[0] && $ >= n.altura[0])) { K.push("Sapata: informe largura, comprimento e altura."); return B(J, K); }
var la = c(J.alturaBase, $), ma = c(J.larguraTopo, Z), na = c(J.comprimentoTopo, _);
if (la < $ - 1e-9 && (ma < Z - 1e-9 || na < _ - 1e-9)) {
if (!(la > 0 && ma > 0 && na > 0 && ma <= Z && na <= _)) { K.push("Sapata chanfrada: a altura do rodapé e o topo têm de caber na sapata."); return B(J, K); }
ba = P - $;
var oa = ba + la;
ca = Z * _ * la + t(oa, P, Z, _, ma, na, oa, P);
da = Z * _ * u(ba, oa, -Infinity, Q) + t(oa, P, Z, _, ma, na, -Infinity, Q);
fa = Z * _; ga = 2 * (Z + _); ea = ga * la;
aa = [Y(-Z / 2, -_ / 2), Y(Z / 2, -_ / 2), Y(Z / 2, _ / 2), Y(-Z / 2, _ / 2)];
J.chanfrada = true; J.alturaBaseEf = la; J.larguraTopoEf = ma; J.comprimentoTopoEf = na;
var pa = $ - la, qa = Math.sqrt(Math.pow((Z - ma) / 2, 2) + pa * pa), ra = Math.sqrt(Math.pow((_ - na) / 2, 2) + pa * pa);
J.areaChanfro = h((_ + na) * qa + (Z + ma) * ra);
} else {
ia(Z, _, $); J.chanfrada = false;
}
} else if (L === "bloco") {
if (!ia(Z, _, $)) { K.push("Bloco: informe largura, comprimento e altura."); return B(J, K); }
var sa = Math.round(c(J.nEstacas, 1)), ta = c(J.diametro, 0), ua = c(J.comprimentoEstaca, 0), va = c(J.espacamento, 3 * ta);
if (!(sa >= 1 && sa <= 6 && ta > 0 && ua > 0)) { K.push("Bloco: informe o número de estacas (1 a 6), o diâmetro e o comprimento."); return B(J, K); }
var wa = s(sa, va).map(function (fb) { var gb = Y(fb[0], fb[1]); return { x: h(gb[0]), z: h(gb[1]), u: fb[0], w: fb[1] }; });
var xa = wa.filter(function (fb) { return Math.abs(fb.u) + ta / 2 > Z / 2 + 1e-9 || Math.abs(fb.w) + ta / 2 > _ / 2 + 1e-9; }).length;
if (xa) K.push(xa + " estaca(s) sai(em) do bloco: aumente o bloco ou diminua o espaçamento.");
J.estacas = wa.map(function (fb) { return { x: fb.x, z: fb.z }; });
J.nEstacasEf = sa; J.diametroEf = ta; J.comprimentoEstacaEf = ua; J.espacamentoEf = va;
J.volumeEstacas = sa * Math.PI * ta * ta / 4 * ua; J.comprimentoEstacas = sa * ua;
J.cotaPontaEstacas = h(ba - ua);
} else if (L === "estaca") {
var ya = c(J.diametro, 0), za = c(J.comprimentoEstaca, 0);
if (!(ya > 0 && za > 0)) { K.push("Estaca: informe o diâmetro e o comprimento."); return B(J, K); }
ba = P - za; ca = Math.PI * ya * ya / 4 * za; fa = Math.PI * ya * ya / 4; ga = Math.PI * ya; ha = za;
J.diametroEf = ya; J.comprimentoEstacaEf = za; J.comprimentoEstacas = za; J.volumeEstacas = ca; J.nEstacasEf = 1;
aa = null;
} else if (L === "tubulao") {
var Aa = c(J.diametro, 0), Ba = c(J.comprimentoEstaca, 0), Ca = c(J.alturaBase, 0), Da = Ca > 0 ? c(J.comprimento, Aa) : Aa, Ea = Ca > 0 ? Math.max(0, c(J.largura, Da) - Da) : 0;
if (!(Aa > 0 && Ba > 0 && Da >= Aa - 1e-9 && Ca < Ba)) { K.push("Tubulão: informe o fuste, a profundidade e a base (maior que o fuste, mais baixa que a profundidade)."); return B(J, K); }
var Fa = Math.PI * Da * Da / 4 + Da * Ea, Ga = Math.PI * Aa * Aa / 4, Ha = Math.max(0, Ca - x), Ia = Ca - Ha;
ba = P - Ba; ca = Ca > 0 ? Fa * Ia + Ha / 3 * (Fa + Ga + Math.sqrt(Fa * Ga)) + Ga * (Ba - Ca) : Ga * Ba;
fa = Ca > 0 ? Fa : Ga; ga = Math.PI * Da + 2 * Ea; ha = Ba;
var Ja = function (fb) { var gb = Y(fb[0], fb[1]); return { x: h(gb[0]), z: h(gb[1]) }; };
J.diametroEf = Aa; J.comprimentoEstacaEf = Ba; J.alturaBaseEf = Ca; J.baseDiametroEf = Da; J.baseTrechoEf = Ea; J.rodapeEf = Ia;
J.aneisTubulao = { base: y(Da, Ea, 32).map(Ja), fuste: y(Aa, 0, 32).map(Ja) };
aa = y(Da, Ea, 32).map(function (fb) { return Y(fb[0], fb[1]); });
} else if (w(L)) {
var Ka = L === "corrida" ? "Sapata corrida" : "Baldrame", La = [W, X], Ma = [c(J.x1, NaN), c(J.z1, NaN)];
if (!d(Ma[0]) || !d(Ma[1])) { K.push(Ka + ": informe o ponto final."); return B(J, K); }
var Na = Ma[0] - La[0], Oa = Ma[1] - La[1], Pa = Math.sqrt(Na * Na + Oa * Oa);
if (!(Pa >= 0.1 && Z > 0 && $ > 0)) { K.push(Ka + ": comprimento mínimo de 10 cm, largura e altura."); return B(J, K); }
var Qa = Na / Pa, Ra = Oa / Pa, Sa = -Ra * Z / 2, Ta = Qa * Z / 2;
ba = P - $; ca = Z * $ * Pa; fa = Z * Pa; ga = 2 * (Z + Pa); ea = 2 * $ * Pa; ha = Pa;
da = Z * Pa * u(ba, P, -Infinity, Q);
aa = [[La[0] - Sa, La[1] - Ta], [Ma[0] - Sa, Ma[1] - Ta], [Ma[0] + Sa, Ma[1] + Ta], [La[0] + Sa, La[1] + Ta]];
J.giroEf = Math.atan2(Oa, Na) * 180 / Math.PI;
} else if (L === "radier") {
var Ua = b("BimArq", "./bimarq.js"), Va = Ua ? Ua.validarPoligono(J.contorno) : { ok: e(J.contorno).length >= 3, pts: e(J.contorno).map(o) };
if (!Va.ok) { K.push("Radier: " + (Va.motivo || "contorno inválido.")); return B(J, K); }
if (!($ > 0)) { K.push("Radier: informe a espessura."); return B(J, K); }
aa = Va.pts.map(function (fb) { return [fb[0], fb[1]]; });
fa = Math.abs(p(aa)); ga = q(aa);
ba = P - $; ca = fa * $; ea = ga * $;
da = fa * u(ba, P, -Infinity, Q);
}
J.ok = true;
J.cotaFundo = h(ba);
J.planta = aa ? aa.map(function (fb) { return { x: h(fb[0]), z: h(fb[1]) }; }) : null;
J.volume = ca; J.areaForma = ea; J.areaBase = fa; J.perimetro = ga; J.comprimentoPeca = ha;
var Wa = L === "estaca" ? 0 : fa, Xa = ba - S;
J.lastroArea = S > 0 ? Wa : 0; J.lastroVolume = Wa * S;
var Ya = Wa * u(Xa, ba, -Infinity, Q);
var Za = L === "estaca" ? 0 : Math.max(0, Q - Xa), _a = 0;
if (L === "tubulao") {
var $a = Math.PI * Math.pow(J.diametroEf, 2) / 4 * Math.max(0, Q - P);
J.profundidadeEscavacao = Za; J.areaEscavacao = fa; J.escavacao = ca + $a; J.reaterro = $a;
} else if (L !== "estaca" && aa) {
if (L === "radier" || (L === "sapata" && e(J.contorno).length >= 3)) { var ab = v(aa, R); _a = ab ? Math.abs(p(ab)) : fa + ga * R; }
else if (w(L)) _a = (Z + 2 * R) * (ha + 2 * R);
else _a = (Z + 2 * R) * (_ + 2 * R);
}
if (L !== "tubulao") {
J.profundidadeEscavacao = Za; J.areaEscavacao = _a;
J.escavacao = _a * Za;
J.reaterro = Math.max(0, J.escavacao - da - Ya);
}
if (L !== "tubulao" && J.escavacao > 0 && da + Ya > J.escavacao + 1e-9) K.push("A peça passa da escavação (confira a folga e a cota do terreno).");
if (!(Za > 0) && L !== "estaca") J.semEscavacao = true;
var bb = c(J.taxaAco, NaN), cb = c(J.taxaAcoEstaca, NaN);
J.aco = d(bb) && J.taxaAco !== null ? bb * (L === "estaca" ? J.volumeEstacas : ca) : null;
J.acoEstacas = L === "bloco" && d(cb) && J.taxaAcoEstaca !== null ? cb * J.volumeEstacas : null;
var db = [], eb = [];
(aa || [[W - c(J.diametroEf, 0) / 2, X - c(J.diametroEf, 0) / 2], [W + c(J.diametroEf, 0) / 2, X + c(J.diametroEf, 0) / 2]]).forEach(function (fb) { db.push(fb[0]); eb.push(fb[1]); });
J.cx = h((Math.min.apply(null, db) + Math.max.apply(null, db)) / 2); J.cz = h((Math.min.apply(null, eb) + Math.max.apply(null, eb)) / 2);
return B(J, K);
}
function A(H) {
H.volume = 0; H.areaForma = 0; H.areaBase = 0; H.perimetro = 0; H.comprimentoPeca = 0; H.lastroArea = 0; H.lastroVolume = 0;
H.escavacao = 0; H.reaterro = 0; H.aco = null; H.acoEstacas = null; H.volumeEstacas = 0; H.comprimentoEstacas = 0;
}
function B(H, I) {
if (H.ok !== true) H.ok = false;
if (I.length) H.avisos = I; else delete H.avisos;
return H;
}
function C(H) { return (typeof H === "string" && H.length > 0 && H.length <= 120) || d(H); }
var D = {
x: [-1e5, 1e5], z: [-1e5, 1e5], x1: [-1e5, 1e5], z1: [-1e5, 1e5], giro: [-3600, 3600], base: [-10000, 10000],
largura: n.dim, comprimento: n.dim, altura: n.altura, alturaBase: n.altura, larguraTopo: n.dim, comprimentoTopo: n.dim,
nEstacas: n.nEstacas, diametro: n.diametro, comprimentoEstaca: n.estaca, espacamento: [0.1, 20],
deslocTopo: n.desloc, taxaAco: n.taxa, taxaAcoEstaca: n.taxa, lastro: n.lastro, folga: n.folga, terreno: n.terreno,
fck: [10, 100],
conferencia: [1, 99]
};
function E(H) {
if (!H || H.op !== "fundacao" || !C(H.id)) return false;
var I = false;
if (H.tipoFundacao !== undefined) { if (!l[H.tipoFundacao]) return false; I = true; }
for (var J in D) {
if (!D.hasOwnProperty(J) || H[J] === undefined) continue;
if (H[J] !== null && !(d(H[J]) && H[J] >= D[J][0] && H[J] <= D[J][1])) return false;
if (J === "nEstacas" && H[J] !== null && Math.round(H[J]) !== H[J]) return false;
I = true;
}
if (H.nivelId !== undefined) { if (H.nivelId !== null && !C(H.nivelId)) return false; I = true; }
if (H.contorno !== undefined) {
if (H.contorno !== null && !(Array.isArray(H.contorno) && H.contorno.length >= 3 && H.contorno.length <= n.vertices && H.contorno.every(function (K) { return k(K) && d(K.x) && d(K.z); }))) return false;
I = true;
}
return I;
}
var F = ["tipoFundacao", "contorno", "nivelId"].concat(Object.keys(D));
var G = {
TIPOS: l, LIM: n, LASTRO_PADRAO: m, CAMPOS: F,
linear: w, arranjo: s, volumeTronco: t,
calcular: z,
opValida: E,
op: function (H, I) {
I = I || {};
var J = { op: "fundacao", id: H, tipoFundacao: I.tipoFundacao };
F.forEach(function (K) {
if (K === "tipoFundacao" || I[K] == null || I[K] === "") return;
if (K === "contorno") J.contorno = e(I.contorno).map(function (L) { var M = o(L); return { x: h(M[0]), z: h(M[1]) }; });
else if (K === "nivelId") J.nivelId = String(I.nivelId);
else if (d(Number(I[K]))) J[K] = K === "nEstacas" ? Math.round(Number(I[K])) : h(Number(I[K]));
});
return E(J) ? J : null;
},
aplicarOp: function (H, I) {
if (!H || !I) return false;
var J = I.fundacoes || (I.fundacoes = {}), K = I.ordemFu || (I.ordemFu = []), L = I.p3 || (I.p3 = {});
if (H.op === "fundacao") {
if (!E(H)) return false;
if (L[H.id] && L[H.id] !== "fundacao") return false;
var M = J[H.id];
if (!M) { if (!l[H.tipoFundacao]) return false; M = J[H.id] = { id: H.id, tipo: "fundacao" }; K.push(H.id); L[H.id] = "fundacao"; }
F.forEach(function (U) { if (!j(H, U)) return; if (H[U] === null) delete M[U]; else M[U] = i(H[U]); });
return true;
}
if (L[H.id] !== "fundacao" || !J[H.id]) return false;
var N = J[H.id];
if (H.op === "apagar") { delete J[H.id]; K.splice(K.indexOf(H.id), 1); delete L[H.id]; return true; }
if (H.op === "orcar") { var O = b("BimEdit", "./bimedit.js"); N.servicos = O && O.limparServicos ? O.limparServicos(H.servicos) : []; return true; }
if (H.op === "mover") {
var P = c(H.dx, NaN), Q = c(H.dz, NaN);
if (!(d(P) || d(Q))) {
if (!(d(Number(H.cx)) && d(Number(H.cz)))) return false;
var R;
if (N.tipoFundacao === "radier") { var S = e(N.contorno).map(function (U) { return Number(U.x); }), T = e(N.contorno).map(function (U) { return Number(U.z); }); R = [(Math.min.apply(null, S) + Math.max.apply(null, S)) / 2, (Math.min.apply(null, T) + Math.max.apply(null, T)) / 2]; }
else if (w(N.tipoFundacao)) R = [(c(N.x, 0) + c(N.x1, 0)) / 2, (c(N.z, 0) + c(N.z1, 0)) / 2];
else R = [c(N.x, 0), c(N.z, 0)];
P = Number(H.cx) - R[0]; Q = Number(H.cz) - R[1];
}
P = d(P) ? P : 0; Q = d(Q) ? Q : 0;
if (N.contorno) N.contorno = e(N.contorno).map(function (U) { return { x: h(Number(U.x) + P), z: h(Number(U.z) + Q) }; });
["x", "x1"].forEach(function (U) { if (d(Number(N[U]))) N[U] = h(Number(N[U]) + P); });
["z", "z1"].forEach(function (U) { if (d(Number(N[U]))) N[U] = h(Number(N[U]) + Q); });
return true;
}
return false;
},
fim: function (H, I, J) {
if (!H || !H.fundacoes || !I) return I;
I.fundacoes = e(H.ordemFu).map(function (K) { return z(H.fundacoes[K], J); });
return I;
},
medidas: function (H, I) {
var J = I ? function (L) { return L; } : g, K = {};
if (!H) return K;
K.un = 1; K.volume = J(c(H.volume, 0)); K.areaForma = J(c(H.areaForma, 0)); K.area = J(c(H.areaBase, 0)); K.areaBruta = K.area;
K.comprimento = J(c(H.tipoFundacao === "radier" ? H.perimetro : H.comprimentoPeca, 0));
K.escavacao = J(c(H.escavacao, 0)); K.reaterro = J(c(H.reaterro, 0));
if (H.tipoFundacao !== "estaca" && H.tipoFundacao !== "tubulao") { K.lastro = J(c(H.lastroVolume, 0)); K.lastroArea = J(c(H.lastroArea, 0)); }
if (H.aco != null) K.aco = J(c(H.aco, 0));
if (H.tipoFundacao === "bloco") { K.estacas = J(c(H.comprimentoEstacas, 0)); K.volumeEstacas = J(c(H.volumeEstacas, 0)); if (H.acoEstacas != null) K.acoEstacas = J(c(H.acoEstacas, 0)); }
return K;
}
};
a.BimFundacao = G;
if (typeof module !== "undefined" && module.exports) module.exports = G;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
