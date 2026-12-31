/*RA:2df2b24ea1f49796c3f012e25a2fed89:0e915aa7c19963eaa895627d2083ed8b*/
(function (a) {
"use strict";
function b() { return a.Planta3D || (typeof require === "function" ? require("./planta3d.js") : null); }
function c() { return a.CadSepara || (typeof require === "function" ? require("./cadsepara.js") : null); }
function d() { try { return a.ProjClass || (typeof require === "function" ? require("./projclass.js") : null); } catch (M) { return null; } }
function e(M, N) { M = +M; return isFinite(M) ? M : N; }
function f(M) { return Math.round(M * 1000) / 1000; }
function g(M) { var N = M.x2 - M.x1, O = M.y2 - M.y1; return Math.sqrt(N * N + O * O); }
function h(M) { var N = c(); return N ? N.norm(M) : String(M || "").toUpperCase(); }
var i = /PAREDE|ALVEN|WALL|REBOCO|REVEST|\bPAR\b|MURO/i;
var j = /ESQUAD|JANELA|VIDRO|WINDOW|CAIXILH|GLAZ|SOLEIRA|PORTA|DOOR/i;
var k = 12;
var l = 0.05;
var m = 0.42;
var n = 1.6;
function o(M, N) {
N = N || {};
var O = b(); if (!O) return { paredes: [], criterio: "sem detector", camadas: [], stats: {} };
var P = (M || []).filter(function (X) { return X && !X.bloco && !X.curva && isFinite(X.x1) && isFinite(X.y2) && g(X) > 1e-6; });
var Q = P.filter(function (X) { return i.test(String(X.layer || "")); });
var R = Q.length >= e(N.minSegs, k), S = R ? Q : P;
var T = O.filtrarFamilias(S), U = O.detectarParedes(T.segmentos);
var V = {}; Q.forEach(function (X) { V[X.layer] = 1; });
var W = [];
U.paredes.forEach(function (X) {
if (!(X.espessura >= 0.06 && X.espessura <= 0.40) || !(X.comprimento >= 0.3)) return;
if (!R && X.ligada === false) return;
if (X.provavelPilar && X.comprimento < 0.25) return;
W.push({ x1: f(X.x1), y1: f(X.y1), x2: f(X.x2), y2: f(X.y2), espessura: f(X.espessura), comprimento: f(X.comprimento), layer: X.layer || "" });
});
return { paredes: W, criterio: R ? "camada" : "geometria", camadas: Object.keys(V), stats: { linhas: P.length, naCamada: Q.length, familias: T.removidos || 0, pares: U.paredes.length } };
}
function p(M) {
var N = String(M == null ? "" : M).replace(/\\P/g, " ").replace(/\s+/g, " ").replace(/^ | $/g, "");
if (N.length < 2 || N.length > 32) return null;
var O = h(N), P = c();
if (!O || !/[A-Z]{2}/.test(O)) return null;
if (!/[A-ZÀ-Ý]/.test(N)) return null;
if (/^A ?=|M²|M2\b|\bM\b$/.test(N.toUpperCase()) || /^A\s*=/.test(N)) return null;
if (P && P.cotaDoTexto && P.cotaDoTexto(N) !== null) return null;
if (/^[A-Z]{1,3} ?-? ?\d{1,3}[A-Z]?$/.test(O)) return null;
if (/\d+[.,]\d+/.test(N) && !/[A-Za-z]{3}/.test(N)) return null;
if (P && P.classificar && P.classificar(N)) return null;
if (/^(SEC|SECC|SECAO|ELEVACAO|CORTE|ESC|ESCALA|SUBIR|SOBE|DESCE|DESCER|PROJ|PROJECAO|RUA|LOTE|QUADRA|AV|AVENIDA|NORTE|N|PROPRIETARIO|ENDERECO|DATA|FOLHA|PRANCHA|OBS|NOTA|ARQ|DES|RESP)\b/.test(O)) return null;
if (/\b(RESIDENCE|RESIDENCIAL|CONDOMINIO|LTDA|PROJETO|PROJETISTA|DESENHO)\b/.test(O)) return null;
return N;
}
function q(M) { var N = /A\s*=\s*(\d{1,4})[.,](\d{1,2})\s*m/i.exec(String(M || "")); return N ? parseFloat(N[1] + "." + N[2]) : null; }
function r(M, N, O, P, Q) {
this.cel = Q; this.x0 = M; this.y0 = N;
this.nx = Math.max(1, Math.ceil((O - M) / Q)); this.ny = Math.max(1, Math.ceil((P - N) / Q));
this.ob = new Uint8Array(this.nx * this.ny);
}
r.prototype.i = function (M, N) { var O = Math.floor((M - this.x0) / this.cel), P = Math.floor((N - this.y0) / this.cel); return O < 0 || P < 0 || O >= this.nx || P >= this.ny ? -1 : O + this.nx * P; };
r.prototype.linha = function (M, N, O, P) {
var Q = Math.sqrt((O - M) * (O - M) + (P - N) * (P - N)), R = Math.max(1, Math.ceil(Q / (this.cel * 0.4))), S, T, U;
for (S = 0; S <= R; S++) { T = S / R; U = this.i(M + (O - M) * T, N + (P - N) * T); if (U >= 0) this.ob[U] = 1; }
};
r.prototype.retangulo = function (M) {
var N = M.x2 - M.x1, O = M.y2 - M.y1, P = Math.sqrt(N * N + O * O); if (!(P > 0)) return;
var Q = -O / P, R = N / P, S = M.espessura / 2, T, U = Math.max(1, Math.ceil(M.espessura / (this.cel * 0.4)));
for (T = 0; T <= U; T++) { var V = -S + M.espessura * T / U; this.linha(M.x1 + Q * V, M.y1 + R * V, M.x2 + Q * V, M.y2 + R * V); }
};
r.prototype.distancias = function () {
var M = this.nx, N = this.ny, O = M * N, P = new Float32Array(O), Q, R, S, T = 1e9;
for (Q = 0; Q < O; Q++) P[Q] = this.ob[Q] ? 0 : T;
for (S = 0; S < N; S++) for (R = 0; R < M; R++) {
Q = R + M * S; if (!P[Q]) continue; var U = P[Q];
if (R > 0 && P[Q - 1] + 3 < U) U = P[Q - 1] + 3;
if (S > 0) { if (P[Q - M] + 3 < U) U = P[Q - M] + 3; if (R > 0 && P[Q - M - 1] + 4 < U) U = P[Q - M - 1] + 4; if (R < M - 1 && P[Q - M + 1] + 4 < U) U = P[Q - M + 1] + 4; }
P[Q] = U;
}
for (S = N - 1; S >= 0; S--) for (R = M - 1; R >= 0; R--) {
Q = R + M * S; if (!P[Q]) continue; var V = P[Q];
if (R < M - 1 && P[Q + 1] + 3 < V) V = P[Q + 1] + 3;
if (S < N - 1) { if (P[Q + M] + 3 < V) V = P[Q + M] + 3; if (R < M - 1 && P[Q + M + 1] + 4 < V) V = P[Q + M + 1] + 4; if (R > 0 && P[Q + M - 1] + 4 < V) V = P[Q + M - 1] + 4; }
P[Q] = V;
}
for (Q = 0; Q < O; Q++) P[Q] = P[Q] / 3 * this.cel;
return P;
};
function s(M, N, O) {
var P = M.nx, Q = M.ny, R = {}, S, T, U;
function V(Z, _) { return Z + (P + 1) * _; }
function W(Z, _) { (R[Z] || (R[Z] = [])).push(_); }
for (U = 0; U < Q; U++) for (T = 0; T < P; T++) {
S = T + P * U; if (N[S] !== O) continue;
if (U === 0 || N[S - P] !== O) W(V(T, U), V(T + 1, U));
if (T === P - 1 || N[S + 1] !== O) W(V(T + 1, U), V(T + 1, U + 1));
if (U === Q - 1 || N[S + P] !== O) W(V(T + 1, U + 1), V(T, U + 1));
if (T === 0 || N[S - 1] !== O) W(V(T, U + 1), V(T, U));
}
var X = null, Y = 0;
Object.keys(R).forEach(function (Z) {
while (R[Z] && R[Z].length) {
var _ = [], $ = +Z, aa = 0;
while (R[$] && R[$].length && aa++ < 1e6) { _.push($); var ba = R[$].pop(); if (!R[$].length) delete R[$]; $ = ba; if ($ === +Z) break; }
var ca = _.map(function (ea) { var fa = ea % (P + 1), ga = (ea - fa) / (P + 1); return [M.x0 + fa * M.cel, M.y0 + ga * M.cel]; });
var da = u(ca);
if (Math.abs(da) > Y) { Y = Math.abs(da); X = ca; }
}
});
return X ? v(X, M.cel * 1.2) : null;
}
function t(M) { var N = new Int32Array(M), O; for (O = 0; O < M; O++) N[O] = -1; return N; }
function u(M) { var N = 0, O, P; for (O = 0, P = M.length - 1; O < M.length; P = O++) N += (M[P][0] * M[O][1] - M[O][0] * M[P][1]); return N / 2; }
function v(M, N) {
if (M.length < 4) return M;
function O(V, W, X) {
var Y = M[V], Z = M[W], _ = Z[0] - Y[0], $ = Z[1] - Y[1], aa = Math.sqrt(_ * _ + $ * $) || 1e-9, ba = -1, ca = -1, da;
for (da = V + 1; da < W; da++) { var ea = Math.abs((M[da][0] - Y[0]) * $ - (M[da][1] - Y[1]) * _) / aa; if (ea > ba) { ba = ea; ca = da; } }
if (ba > N) { O(V, ca, X); O(ca, W, X); } else X.push(Z);
}
var P = 0, Q = -1, R;
for (R = 1; R < M.length; R++) { var S = (M[R][0] - M[0][0]) * (M[R][0] - M[0][0]) + (M[R][1] - M[0][1]) * (M[R][1] - M[0][1]); if (S > Q) { Q = S; P = R; } }
var T = M.concat([M[0]]), U = [M[0]];
M = T; O(0, P, U); O(P, T.length - 1, U);
U.pop();
return U.map(function (V) { return [f(V[0]), f(V[1])]; });
}
function w(M, N) {
var O = M[0], P = M[1], Q = false, R, S;
for (R = 0, S = N.length - 1; R < N.length; S = R++) { var T = N[R][0], U = N[R][1], V = N[S][0], W = N[S][1]; if (((U > P) !== (W > P)) && (O < (V - T) * (P - U) / (W - U) + T)) Q = !Q; }
return Q;
}
function x(M, N, O, P) {
P = P || {};
var Q = e(P.celula, l), R = e(P.raio, m), S = (O && O.paredes) || [];
if (!S.length) return { ambientes: [], abertos: [], semNome: 0, motivo: "nenhuma parede reconhecida no desenho deste nível" };
var T = O.criterio === "camada";
var U = (M || []).filter(function (Ka) {
if (!Ka) return false; var La = String(Ka.layer || "");
if (j.test(La)) return true;
return T && !Ka.bloco && !Ka.curva && i.test(La);
});
var V = Infinity, W = Infinity, X = -Infinity, Y = -Infinity;
S.forEach(function (Ka) { V = Math.min(V, Ka.x1, Ka.x2); X = Math.max(X, Ka.x1, Ka.x2); W = Math.min(W, Ka.y1, Ka.y2); Y = Math.max(Y, Ka.y1, Ka.y2); });
var Z = new r(V - n, W - n, X + n, Y + n, Q);
if (Z.nx * Z.ny > 6e6) return { ambientes: [], abertos: [], semNome: 0, motivo: "o desenho do nível é grande demais para achar os cômodos (" + Math.round(X - V) + " × " + Math.round(Y - W) + " m)" };
S.forEach(function (Ka) { Z.retangulo(Ka); });
U.forEach(function (Ka) { Z.linha(Ka.x1, Ka.y1, Ka.x2, Ka.y2); });
var _ = Z.distancias(), $ = Z.nx * Z.ny, aa = Z.nx, ba = Z.ny, ca;
function da(Ka, La) { var Ma = Ka % aa; if (Ma > 0) La(Ka - 1); if (Ma < aa - 1) La(Ka + 1); if (Ka >= aa) La(Ka - aa); if (Ka < $ - aa) La(Ka + aa); }
var ea = [], fa = [];
(N || []).forEach(function (Ka) { var La = q(Ka.txt); if (La !== null) ea.push({ x: Ka.x, y: Ka.y, a: La, usada: false }); });
(N || []).forEach(function (Ka) {
var La = p(Ka.txt); if (!La || !isFinite(Ka.x) || !isFinite(Ka.y)) return;
if (Ka.x < V - 0.5 || Ka.x > X + 0.5 || Ka.y < W - 0.5 || Ka.y > Y + 0.5) return;
var Ma = Z.i(Ka.x, Ka.y); if (Ma < 0) return;
fa.push({ nome: La, x: Ka.x, y: Ka.y, ic: Ma, cel: -1, k: fa.length });
});
var ga = t($), ha = [], ia = [], ja = [R, Math.min(R, 0.30), Math.min(R, 0.20)], ka = new Int32Array($);
ja.forEach(function (Ka, La) {
if (La && Ka >= ja[La - 1] - 1e-9) return;
var Ma = fa.filter(function (db) { return db.cel < 0 && !db.fim; }); if (!Ma.length) return;
var Na = new Uint8Array($); for (ca = 0; ca < $; ca++) Na[ca] = _[ca] >= Ka && ga[ca] < 0 ? 1 : 0;
var Oa = t($), Pa = 0, Qa = {};
for (ca = 0; ca < $; ca++) {
if (!Na[ca] || Oa[ca] >= 0) continue;
var Ra = [ca]; Oa[ca] = Pa;
while (Ra.length) {
var Sa = Ra.pop(), Ta = Sa % aa, Ua = (Sa - Ta) / aa;
if (Ta === 0 || Ua === 0 || Ta === aa - 1 || Ua === ba - 1) Qa[Pa] = 1;
da(Sa, function (db) { if (Na[db] && Oa[db] < 0) { Oa[db] = Pa; Ra.push(db); } });
}
Pa++;
}
var Va = Math.ceil(1.5 / Q), Wa = {};
Ma.forEach(function (db) {
if (Z.ob[db.ic] || ga[db.ic] >= 0) { if (ga[db.ic] >= 0) { db.dup = ga[db.ic]; db.fim = true; } return; }
var eb = [db.ic], fb = {}; fb[db.ic] = 0; var gb = -1;
while (eb.length && gb < 0) {
var hb = eb.shift(); if (Na[hb]) { gb = hb; break; }
if (fb[hb] >= Va) continue;
da(hb, function (ib) { if (fb[ib] == null && !Z.ob[ib] && ga[ib] < 0) { fb[ib] = fb[hb] + 1; eb.push(ib); } });
}
if (gb < 0) return;
if (Qa[Oa[gb]]) { db.fim = true; ha.push({ nome: db.nome, motivo: "o cômodo não fecha: tem saída para o lado de fora sem parede nem porta desenhada (vão de mais de " + (2 * Ka).toFixed(2).replace(".", ",") + " m)" }); return; }
db.cel = gb; ia.push(db);
});
var Xa = Ma.filter(function (db) { return db.cel >= 0; }), Ya = 0, Za = 0;
Xa.forEach(function (db) { if (ga[db.cel] < 0) { ga[db.cel] = db.k; ka[Za++] = db.cel; } else db.dup = ga[db.cel]; });
while (Ya < Za) { var _a = ka[Ya++]; da(_a, function (db) { if (Na[db] && ga[db] < 0) { ga[db] = ga[_a]; ka[Za++] = db; } }); }
var $a = new Int32Array($), ab = {}; Ya = 0; Za = 0;
Xa.forEach(function (db) { ab[db.k] = 1; });
for (ca = 0; ca < $; ca++) if (ga[ca] >= 0 && ab[ga[ca]]) ka[Za++] = ca;
var bb = Math.ceil(2 * Ka / Q) + 2;
while (Ya < Za) { var cb = ka[Ya++]; if ($a[cb] >= bb) continue; da(cb, function (db) { if (ga[db] < 0 && !Z.ob[db]) { ga[db] = ga[cb]; $a[db] = $a[cb] + 1; ka[Za++] = db; } }); }
});
fa.forEach(function (Ka) { if (Ka.cel < 0 && !Ka.fim) ha.push({ nome: Ka.nome, motivo: "o nome não está dentro de um cômodo fechado (caiu em parede, móvel grande ou num vão menor que " + Math.round(2 * ja[2] * 100) + " cm)" }); });
var la = {}; fa.forEach(function (Ka) { la[Ka.k] = Ka; });
var ma = {}; for (ca = 0; ca < $; ca++) { var na = ga[ca]; if (na < 0) continue; var oa = ca % aa, pa = (ca - oa) / aa, qa = ma[na] || (ma[na] = [oa, pa, oa, pa]); if (oa < qa[0]) qa[0] = oa; if (pa < qa[1]) qa[1] = pa; if (oa > qa[2]) qa[2] = oa; if (pa > qa[3]) qa[3] = pa; }
var ra = Math.round(0.9 / Q);
var sa = t($), ta = Math.round(6 / (Q * Q));
for (ca = 0; ca < $; ca++) {
if (ga[ca] >= 0 || Z.ob[ca] || sa[ca] >= 0) continue;
var ua = [ca], va = [], wa = false; sa[ca] = ca;
while (ua.length) { var xa = ua.pop(); va.push(xa); var ya = xa % aa, za = (xa - ya) / aa; if (ya === 0 || za === 0 || ya === aa - 1 || za === ba - 1) wa = true;
da(xa, function (Ka) { if (ga[Ka] < 0 && !Z.ob[Ka] && sa[Ka] < 0) { sa[Ka] = ca; ua.push(Ka); } }); }
if (wa || va.length > ta) continue;
var Aa = {};
va.forEach(function (Ka) { var La = Ka % aa, Ma = (Ka - La) / aa, Na, Oa; for (Oa = -3; Oa <= 3; Oa++) for (Na = -3; Na <= 3; Na++) { var Pa = La + Na, Qa = Ma + Oa; if (Pa < 0 || Qa < 0 || Pa >= aa || Qa >= ba) continue; var Ra = ga[Pa + aa * Qa]; if (Ra >= 0) Aa[Ra] = (Aa[Ra] || 0) + 1; } });
var Ba = -1, Ca = 0; Object.keys(Aa).forEach(function (Ka) { if (Aa[Ka] > Ca) { Ca = Aa[Ka]; Ba = +Ka; } });
var Da = ma[Ba], Ea = !!Da && va.every(function (Ka) { var La = Ka % aa, Ma = (Ka - La) / aa; return La >= Da[0] - ra && La <= Da[2] + ra && Ma >= Da[1] - ra && Ma <= Da[3] + ra; });
if (Ba >= 0 && Ea) va.forEach(function (Ka) { ga[Ka] = Ba; });
}
var Fa;
for (Fa = 0; Fa < 2; Fa++) for (ca = 0; ca < $; ca++) {
if (ga[ca] >= 0 || !Z.ob[ca]) continue;
var Ga = ca % aa, Ha = (ca - Ga) / aa, Ia;
for (Ia = 1; Ia <= 2 && ga[ca] < 0; Ia++) {
if (Ga - Ia >= 0 && Ga + Ia < aa && ga[ca - Ia] >= 0 && ga[ca - Ia] === ga[ca + Ia]) ga[ca] = ga[ca - Ia];
else if (Ha - Ia >= 0 && Ha + Ia < ba && ga[ca - Ia * aa] >= 0 && ga[ca - Ia * aa] === ga[ca + Ia * aa]) ga[ca] = ga[ca - Ia * aa];
}
}
var Ja = [];
fa.forEach(function (Ka) { if (Ka.dup != null) ha.push({ nome: Ka.nome, motivo: "está no mesmo cômodo que \"" + la[Ka.dup].nome + "\"" }); });
ia.forEach(function (Ka) {
if (Ka.dup != null) return;
var La = s(Z, ga, Ka.k); if (!La || La.length < 3) { ha.push({ nome: Ka.nome, motivo: "não consegui fechar o contorno" }); return; }
if (u(La) < 0) La.reverse();
var Ma = Math.abs(u(La));
var Na = w([Ka.x, Ka.y], La) ? [Ka.x, Ka.y] : [Z.x0 + ((Ka.cel % aa) + 0.5) * Q, Z.y0 + (Math.floor(Ka.cel / aa) + 0.5) * Q];
var Oa = null, Pa = 1.2;
ea.forEach(function (Qa) { if (Qa.usada) return; var Ra = Math.sqrt((Qa.x - Ka.x) * (Qa.x - Ka.x) + (Qa.y - Ka.y) * (Qa.y - Ka.y)); if (Ra < Pa && w([Qa.x, Qa.y], La)) { Pa = Ra; Oa = Qa; } });
if (Oa) Oa.usada = true;
Ja.push({ id: "a" + (Ja.length + 1), nome: Ka.nome, ponto: [f(Na[0]), f(Na[1])], poligono: La, area: Math.round(Ma * 100) / 100, areaDesenho: Oa ? Oa.a : null });
});
return { ambientes: Ja, abertos: ha, semNome: 0, stats: { celulas: $, paredes: S.length, obstaculos: U.length } };
}
var y = { bacia: "hid-bacia-caixa-acoplada", chuveiro: "hid-chuveiro", pia: "hid-pia-cozinha", tanque: "hid-tanque-lavar", lavatorio: "hid-lavatorio-suspenso", mictorio: null, bide: null, bebedouro: null };
var z = { bacia: "Bacia sanitária", chuveiro: "Chuveiro", pia: "Pia de cozinha", tanque: "Tanque", lavatorio: "Lavatório" };
var A = /BANH|BHO|WC|LAVABO|SANIT|COZ|GOURMET|SERV|LAVAND|AREA DE S|A S\b|CHURRAS|COPA/;
function B(M) { return /^\*|^A\$C[0-9A-F]+$/i.test(String(M || "")) || !/[A-Za-z]{3}/.test(String(M || "")); }
function C(M, N) { var O = null; (N || []).forEach(function (P) { if (!O && w(M, P.poligono)) O = P; }); return O; }
function D(M, N) {
var O = null;
(N || []).forEach(function (P, Q) {
var R = P.x2 - P.x1, S = P.y2 - P.y1, T = R * R + S * S; if (!(T > 0)) return;
var U = Math.max(0, Math.min(1, ((M[0] - P.x1) * R + (M[1] - P.y1) * S) / T)), V = P.x1 + R * U, W = P.y1 + S * U;
var X = Math.sqrt((M[0] - V) * (M[0] - V) + (M[1] - W) * (M[1] - W)) - P.espessura / 2;
if (!O || X < O.d) {
var Y = Math.sqrt(T), Z = -S / Y, _ = R / Y; if ((M[0] - V) * Z + (M[1] - W) * _ < 0) { Z = -Z; _ = -_; }
O = { k: Q, d: X, face: [V + Z * P.espessura / 2, W + _ * P.espessura / 2], n: [Z, _] };
}
});
return O;
}
var E = { pia: /COZ|GOURMET|COPA|CHURRAS/, tanque: /SERV|LAVAND/, bacia: /BANH|BHO|WC|LAVABO|SANIT/, chuveiro: /BANH|BHO|WC|SANIT|DUCHA/, lavatorio: /BANH|BHO|WC|LAVABO|SANIT/ };
function F(M, N) { var O = Infinity, P, Q; for (P = 0, Q = N.length - 1; P < N.length; Q = P++) { var R = N[Q][0], S = N[Q][1], T = N[P][0] - R, U = N[P][1] - S, V = T * T + U * U, W = V > 0 ? Math.max(0, Math.min(1, ((M[0] - R) * T + (M[1] - S) * U) / V)) : 0, X = R + T * W - M[0], Y = S + U * W - M[1], Z = Math.sqrt(X * X + Y * Y); if (Z < O) O = Z; } return O; }
function G(M, N, O, P) {
var Q = O && E[O]; if (!Q || (N && Q.test(h(N.nome)))) return N;
var R = null, S = 2.5;
(P || []).forEach(function (T) { if (!Q.test(h(T.nome))) return; var U = w(M, T.poligono) ? 0 : F(M, T.poligono); if (U < S) { S = U; R = T; } });
return R || N;
}
function H(M, N) {
var O = Math.min(M.w, M.h), P = Math.max(M.w, M.h), Q = N ? h(N.nome) : "", R = d(), S = "";
try { if (R && a.ProjClassDados) { var T = a.ProjClassDados.tamanhoLouca || []; T.forEach(function (U) { if (!S && O >= U.min[0] && P >= U.min[1] && O <= U.max[0] && P <= U.max[1]) S = U.sub; }); } } catch (U) {}
if (!S) {
if (/COZ|GOURMET|COPA/.test(Q) && P >= 0.4) S = "pia";
else if (/SERV|LAVAND/.test(Q) && P >= 0.4) S = "tanque";
else if (/BANH|BHO|WC|LAVABO|SANIT/.test(Q)) S = P <= 0.62 && O <= 0.35 ? "lavatorio" : (P <= 0.95 && O >= 0.5 ? "chuveiro" : "lavatorio");
}
return S;
}
function I(M, N, O, P) {
P = P || {};
var Q = (N && N.paredes) || [], R = d(), S = [], T = [], U = 0;
(M || []).forEach(function (V) {
if (!V || !isFinite(V.x) || !isFinite(V.y)) { U++; return; }
var W = e(V.w, 0), X = e(V.h, 0), Y = [V.x, V.y], Z = C(Y, O);
var _ = null; if (!B(V.nome) && R && R.classificarBloco) { try { _ = R.classificarBloco({ nome: String(V.nome), layer: V.layer || "", w: W, h: X, atribs: V.atribs }, {}, null); } catch (ea) { _ = null; } }
Z = G(Y, Z, _ && _.sub, O);
var $ = { nome: String(V.nome || ""), layer: V.layer || "", x: f(V.x), y: f(V.y), w: f(W), h: f(X), rot: e(V.rot, 0), espelhado: !!V.espelhado, ambiente: Z ? Z.nome : "", ambienteId: Z ? Z.id : null };
var aa = _;
var ba = D(Y, Q);
if (ba) $.parede = { k: ba.k, d: f(ba.d), face: [f(ba.face[0]), f(ba.face[1])], n: [f(ba.n[0]), f(ba.n[1])] };
if (aa && aa.classe === "louca" && aa.sub && y[aa.sub] && aa.fonte !== "camada+tamanho") {
$.sub = aa.sub; $.famId = y[aa.sub]; $.regra = aa.regra; $.confianca = "alta";
if (!ba || ba.d > 1.2) { $.motivo = "sem parede a menos de 1,2 m para encostar"; T.push($); return; }
S.push($); return;
}
if (aa && aa.classe && aa.classe !== "louca") { U++; return; }
var ca = Math.min(W, X), da = Math.max(W, X);
if (!(da >= 0.15 && da <= 1.3 && ca >= 0.08)) { U++; return; }
if (!Z || !A.test(h(Z.nome))) { U++; return; }
$.sub = ""; $.sugestao = H($, Z); $.famId = $.sugestao ? y[$.sugestao] : null; $.confianca = "baixa";
$.regra = "bloco sem nome (" + $.nome + "), " + ca.toFixed(2).replace(".", ",") + " × " + da.toFixed(2).replace(".", ",") + " m, em " + Z.nome + ($.sugestao ? ": parece " + z[$.sugestao].toLowerCase() + " pelo tamanho e pelo cômodo — confira" : ": não sei o que é");
T.push($);
});
return { auto: S, conferir: T, ignorados: U };
}
function J(M, N, O, P, Q, R) {
var S = M.parede; if (!S) return null;
var T = S.n, U = Math.atan2(T[0], T[1]), V = [Math.cos(U), -Math.sin(U)];
var W = R || { x0: 0, x1: 0, z0: 0 }, X = (e(W.x0, 0) + e(W.x1, 0)) / 2;
var Y = (M.x - S.face[0]) * V[0] + (M.y - S.face[1]) * V[1], Z = [S.face[0] + V[0] * Y, S.face[1] + V[1] * Y];
var _ = [Z[0] - T[0] * e(W.z0, 0) - V[0] * X, Z[1] - T[1] * e(W.z0, 0) - V[1] * X];
return { op: "familia", id: N, famId: O, tipoId: P, x: f(_[0]), y: f(Q), z: f(_[1]), rotY: Math.round(U * 1e4) / 1e4, inst: {}, cadBloco: String(M.nome).slice(0, 60) };
}
function K(M, N, O, P) {
var Q = [], R = P || [];
R.forEach(function (S) { if (String(S).indexOf(O) === 0) Q.push({ op: "apagar", id: String(S) }); });
(M || []).forEach(function (S, T) {
var U = S.poligono;
U.forEach(function (W, X) {
var Y = U[(X + 1) % U.length];
var Z = { op: "separador", id: O + "s" + (T + 1) + "-" + (X + 1), x0: W[0], z0: W[1], x1: Y[0], z1: Y[1], acompanhar: false };
if (N != null) Z.nivelId = N;
Q.push(Z);
});
var V = { op: "ambiente", id: O + "a" + (T + 1), ponto: { x: S.ponto[0], z: S.ponto[1] }, nome: String(S.nome).slice(0, 60) };
if (N != null) V.nivelId = N;
Q.push(V);
});
return Q;
}
var L = {
RX_PAREDE: i, RX_FECHA: j, CEL: l, RAIO_PORTA: m, FAM_DO_SUB: y, ROT_SUB: z,
paredes: o, nomeDeComodo: p, areaDoTexto: q, ambientes: x, loucas: I,
opLouca: J, opsAmbientes: K, pontoNoPol: w, areaPol: u, anonimo: B, paredeMaisPerto: D
};
a.CadAmbientes = L;
if (typeof module !== "undefined" && module.exports) module.exports = L;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
