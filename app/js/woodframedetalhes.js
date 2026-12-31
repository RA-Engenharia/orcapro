/*RA:fe2cf90725dfd1aa5d5ca74e97788bd3:5210a1ec4cfdddf3c4b8331bfc912419*/
(function (a) {
"use strict";
function b(N, O) { if (a[N]) return a[N]; if (typeof require === "function") { try { return require(O); } catch (P) { } } return null; }
function c(N) { return Array.isArray(N) ? N : []; }
function d(N, O) { if (N == null || N === "") return O; var P = Number(N); return isFinite(P) ? P : O; }
var e = b("WoodFrameQuadro", "./woodframequadro.js");
function f() { return b("MadEngPranchas", "./madengpranchas.js"); }
function g() { var N = f(); return N && N._p; }
function h() { var N = g(); return N && N.I; }
function i() { return b("WoodFramePranchas", "./woodframepranchas.js"); }
function j() { return b("BimArq", "./bimarq.js"); }
var k = 2;
var l = 1000 / k;
var m = { osb: [1.0, "MAD-HACHURA"], la: [3.4, "MAD-HACHURA"], cimenticia: [2.0, "MAD-HACHURA"], vapor: [0, null], gesso: [0, null], ripa: [0, null], solido: [0, null], imper: [0, null], membrana: [0, null] };
function n(N, O, P, Q, R, S, T) {
return { id: N, tipo: "parede", b2: 1, cx: O, cy: S / 2, cz: P, rotY: Q, comprimento: R, altura: S, espessura: T.espessura, tipoParede: T,
uniao: { ini: null, fim: null, cruz: [], abut: [], juntas: [] }, nivelBase: "wfd" };
}
function o(N) {
var O = j(); if (!O || !O.juntas) throw new Error("BimArq (js/bimarq.js) não carregou: sem a união dos cantos.");
var P = O.juntas(N); N.forEach(function (Q) { Q.uniao = P[Q.id] || Q.uniao; Q.juntas = Q.uniao.juntas; }); return N;
}
var p = 0;
function q(N, O, P, Q) {
var R = ++p, S = Math.PI / 2, T, U, V, W = {};
if (N === "L") { T = n("wfd" + R + "A", 0, 0, 0, 1.2, Q, O); U = n("wfd" + R + "B", 0.6, 0.6, -S, 1.2, Q, P || O); V = o([T, U]); }
else if (N === "T") { T = n("wfd" + R + "A", 0, 0, 0, 1.6, Q, O); U = n("wfd" + R + "B", 0, 0.6, -S, 1.2, Q, P || O); V = o([T, U]); }
else if (N === "reta") { T = n("wfd" + R + "A", 0, 0, 0, 3.6, Q, O); V = [T]; }
else { T = n("wfd" + R + "A", 0, 0, 0, 2.4, Q, O); V = [T]; W[T.id] = [{ id: "janela", x0: -0.5, x1: 0.5, y0: 0.9, y1: 2.1 }]; }
return { A: T, B: U || null, vaos: W };
}
function r(N, O, P) {
var Q = h();
if (/^osb/.test(String(N)) && P != null) return "OSB " + Q.br(Math.round(P * 10000) / 10, 1) + " mm";
return O || N;
}
function s(N) { var O = N.map(function (Q) { return Q[0]; }), P = N.map(function (Q) { return Q[1]; }); return { x0: Math.min.apply(null, O), x1: Math.max.apply(null, O), z0: Math.min.apply(null, P), z1: Math.max.apply(null, P) }; }
function t(N, O) {
var P = 1e-6, Q = Math.max(N.x0, O.x0), R = Math.min(N.x1, O.x1), S = Math.max(N.z0, O.z0), T = Math.min(N.z1, O.z1);
if (R - Q < 1e-5 || T - S < 1e-5) return null;
return { x0: Q, x1: R, z0: S, z1: T, cL: N.x0 < O.x0 - P, cR: N.x1 > O.x1 + P, cT: N.z0 < O.z0 - P, cB: N.z1 > O.z1 + P };
}
function u(N, O, P, Q, R, S, T, U, V, W) {
if (!U) N.linha(O, P, Q, P, S); if (!W) N.linha(O, R, Q, R, S);
if (!T) N.linha(O, P, O, R, S); if (!V) N.linha(Q, P, Q, R, S);
}
function v(N, O, P) {
var Q = { camadas: [], studs: [], linhas: [] };
function R(U) { return P.ox + U * P.s; } function S(U) { return P.oz + U * P.s; }
c(O).forEach(function (U) {
if (U.k !== "montante") return;
var V = t(s(U.pts), P.jan); if (!V) return;
Q.studs.push({ x0: R(V.x0), y0: S(V.z0), x1: R(V.x1), y1: S(V.z1), tipo: U.tipo, inteiro: !(V.cL || V.cR || V.cT || V.cB) });
});
var T = Q.studs.map(function (U) { return [U.x0, U.y0, U.x1, U.y1]; });
c(O).forEach(function (U) {
if (U.k === "linha") {
var V = U.a, W = U.b, X = Math.max(Math.min(V[0], W[0]), P.jan.x0), Y = Math.min(Math.max(V[0], W[0]), P.jan.x1), Z = Math.max(Math.min(V[1], W[1]), P.jan.z0), _ = Math.min(Math.max(V[1], W[1]), P.jan.z1);
if (Y - X >= 0 && _ - Z >= 0 && (Y - X > 1e-5 || _ - Z > 1e-5)) { N.linha(R(X), S(Z), R(Y), S(_), "MAD-PRINCIPAL"); Q.linhas.push({ id: U.camada, x: R(X), y: S(Z), x1: R(Y), y1: S(_) }); }
return;
}
if (U.k !== "camada") return;
var $ = t(s(U.pts), P.jan); if (!$) return;
var aa = [$];
if (P.gapOsb && /^osb/.test(U.camada)) {
var ba = P.gapOsb.x - P.gapOsb.g / 2, ca = P.gapOsb.x + P.gapOsb.g / 2;
if ($.x0 < ba && $.x1 > ca) aa = [{ x0: $.x0, x1: ba, z0: $.z0, z1: $.z1, cL: $.cL, cR: false, cT: $.cT, cB: $.cB }, { x0: ca, x1: $.x1, z0: $.z0, z1: $.z1, cL: false, cR: $.cR, cT: $.cT, cB: $.cB }];
}
var da = m[U.hach] || m.solido;
aa.forEach(function (ea) {
var fa = R(ea.x0), ga = S(ea.z0), ha = R(ea.x1), ia = S(ea.z1);
if (da[0] > 0 && ha - fa > 0.4 && ia - ga > 0.4) N.hachura(fa, ga, ha - fa, ia - ga, da[0], da[1], T);
u(N, fa, ga, ha, ia, U.hach === "la" ? "MAD-FINA" : "MAD-PECA", ea.cL, ea.cT, ea.cR, ea.cB);
});
Q.camadas.push({ id: U.camada, rotulo: U.rotulo, hach: U.hach, e: U.e, x0: R($.x0), x1: R($.x1), y0: S($.z0), y1: S($.z1), cL: $.cL, cR: $.cR, cT: $.cT, cB: $.cB });
if (P.rastro && U.e != null && (!P.vertical)) P.rastro(U, ($.z1 - $.z0) * P.s, ($.x1 - $.x0) * P.s);
});
Q.studs.forEach(function (U) {
var V = U.x1 - U.x0, W = U.y1 - U.y0;
if (U.inteiro && V > 2.2 && W > 2.2) N.secaoMadeira(U.x0, U.y0, V, W, { cam: "MAD-CORTE" });
else u(N, U.x0, U.y0, U.x1, U.y1, "MAD-CORTE", false, false, false, false);
});
return Q;
}
function w(N, O, P, Q, R, S, T) {
var U = N.E.T, V = U.nota, W = {}, X = [];
c(S).forEach(function (Z) {
if (Math.abs(Z.y1 - Z.y) > 0.01 || W[Z.id]) return; W[Z.id] = 1;
var _ = c(T).filter(function ($) { return $.id === Z.id; })[0] || {};
X.push({ y: Z.y, x: Math.max(Z.x, R) + 2.0, t: r(Z.id, _.rotulo, _.e) });
});
O.forEach(function (Z) {
if (W[Z.id]) return; W[Z.id] = 1;
var _ = (Z.y0 + Z.y1) / 2; X.push({ y: _, x: R != null ? R : (Q ? Z.x1 - 1.0 : Z.x0 + 1.0), t: r(Z.id, Z.rotulo, Z.e) });
});
X.sort(function (Z, _) { return Z.y - _.y; });
var Y = null;
X.forEach(function (Z) { var _ = Y == null ? Z.y : Math.max(Z.y, Y + V * 1.9); Z.yt = _; Y = _; });
X.forEach(function (Z) {
N.texto(P, Z.yt, Z.t, V, { al: Q ? "D" : "E", meio: true });
var _ = Q ? P + 1.0 : P - 1.0;
N.linha(_, Z.yt, Z.x, Z.y, "MAD-FINA"); N.ponto(Z.x, Z.y, 0.4);
});
}
function x(N, O) {
var P = i(); if (!P || !O.camadas.length) return;
function Q(S) { var T = O.camadas.filter(function (U) { return U[S]; }); if (!T.length) return null; return { x0: Math.min.apply(null, T.map(function (U) { return U.x0; })), x1: Math.max.apply(null, T.map(function (U) { return U.x1; })), y0: Math.min.apply(null, T.map(function (U) { return U.y0; })), y1: Math.max.apply(null, T.map(function (U) { return U.y1; })) }; }
var R;
if ((R = Q("cL"))) P._i.tracoRuptura(N, R.x0, R.y0, R.y1, true);
if ((R = Q("cR"))) P._i.tracoRuptura(N, R.x1, R.y0, R.y1, true);
if ((R = Q("cB"))) P._i.tracoRuptura(N, R.y1, R.x0, R.x1, false);
if ((R = Q("cT"))) P._i.tracoRuptura(N, R.y0, R.x0, R.x1, false);
}
function y(N, O, P, Q, R, S) { var T = i(); return T ? T._i.rotular(N, O, P, Q, R, S || 60) : false; }
function z(N, O, P) { return null; }
function A(N, O, P, Q, R, S) {
return function (T) {
var U = T.D, V = U.E.T, W = h(), X = O.x, Y = O.y, Z = O.w, _ = O.h;
var $ = 2.7, aa = q(N, P, N === "T" ? Q : P, $), ba = N === "esquadria" ? 1.5 : 1.0, ca = P.espessura, da, ea, fa, ga = 64, ha = [];
var ia = P.wf || {}, ja = B(ia.montante, 0, 38) / 1000, ka = B(ia.montante, 1, 89) / 1000;
if (N === "L") { da = { x0: 0.60 + ca / 2 - 0.40, x1: 0.60 + ca / 2 + 0.03, z0: -ca / 2 - 0.03, z1: 0.30 }; ea = "CANTO EM L (PLANTA, CORTE A 1,00 m)"; fa = S[0]; }
else if (N === "T") { da = { x0: -0.22, x1: 0.22, z0: -ca / 2 - 0.03, z1: 0.30 }; ea = "ENCONTRO EM T (PLANTA, CORTE A 1,00 m)"; fa = S[1]; }
else if (N === "reta") { da = { x0: -0.80, x1: -0.40, z0: -ca / 2 - 0.03, z1: ca / 2 + 0.05 }; ea = "JUNTA DO OSB SOBRE O MONTANTE (PLANTA)"; fa = S[2]; }
else { da = { x0: -0.74, x1: -0.30, z0: -ca / 2 - 0.03, z1: ca / 2 + 0.05 }; ea = "ESQUADRIA COM FITA E SELANTE (PLANTA, CORTE A 1,50 m)"; fa = S[3]; }
var la = W.tituloVista(U, X + 1, Y + 1, ea, "ESC. 1:" + k + "  -  TIPO: " + String(P.rotulo || P.id).toUpperCase(), fa);
var ma = { s: l, ox: X + ga - da.x0 * l, oz: Y + la + 8 - da.z0 * l, jan: da, det: d, vertical: false,
rastro: function (Qa, Ra, Sa) { R.rastro.push({ detalhe: fa, camada: Qa.camada, e_mm: Math.round(Qa.e * 1e4) / 10, pap_mm: Math.round(Ra * 1000) / 1000, pap_larg_mm: Math.round(Sa * 1000) / 1000, esc: k, modo: N }); } };
var na = e.planta(aa.A, c(aa.vaos[aa.A.id]).length ? aa.vaos[aa.A.id] : [], ba), oa = na ? na.itens.slice() : [];
var pa = e.paraParede(aa.A, c(aa.vaos[aa.A.id])), qa = null;
if (N === "reta") {
var ra = -1.8 + 1.2, sa = 1e9;
oa.forEach(function (Qa) { if (Qa.k === "montante" && /^montante$/.test(Qa.tipo)) { var Ra = s(Qa.pts), Sa = (Ra.x0 + Ra.x1) / 2; if (Math.abs(Sa - ra) < sa) { sa = Math.abs(Sa - ra); qa = Sa; } } });
if (qa != null) ma.gapOsb = { x: qa, g: 0.003 };
ma.jan = da = { x0: (qa == null ? ra : qa) - 0.20, x1: (qa == null ? ra : qa) + 0.20, z0: da.z0, z1: da.z1 };
ma.ox = X + ga - da.x0 * l;
}
var ta = v(U, oa, ma), ua = null;
if (aa.B) { var va = e.planta(aa.B, [], ba), wa = {}; Object.keys(ma).forEach(function (Qa) { wa[Qa] = ma[Qa]; }); wa.rastro = null; if (va) ua = v(U, va.itens, wa); }
var xa = ta.camadas.filter(function (Qa) { return true; });
var ya = ma.ox + da.x0 * l;
w(U, xa, ya - 8, true, ya + 2.4, ta.linhas, P.camadas);
x(U, ta); if (ua) x(U, ua);
if (N === "esquadria") E(U, ma, ta, da, P, aa, V, X, Y, Z, _);
var za = ta.camadas, Aa = {}, Ba = [];
var Ca = e.posCamadas(P.camadas, ca);
var Da = ma.ox + da.x1 * l + 7;
var Ea = ma.oz + (-ca / 2) * l, Fa = ma.oz + (ca / 2) * l, Ga = null; Ca.forEach(function (Qa) { if (Qa.face === "nucleo") Ga = Qa; });
if (N !== "T" || true) {
var Ha = [[Da, Ea]]; if (Ga) { Ha.push([Da, ma.oz + Ga.w0 * l]); Ha.push([Da, ma.oz + Ga.w1 * l]); } Ha.push([Da, Fa]);
var Ia = []; for (var Ja = 0; Ja + 1 < Ha.length; Ja++) Ia.push(C((Ha[Ja + 1][1] - Ha[Ja][1]) / l));
if (Ha.length > 2) U.cadeia(Ha, 6, Ia);
U.cadeia([[Da, Ea], [Da, Fa]], Ha.length > 2 ? 17 : 6, [C(ca)]);
}
var Ka = [];
if (N === "L") {
Ka = ["Canto em L: " + (ia.canto === "bloco" ? "2 montantes 38×" + (ka * 1000) + " com bloco espaçador entre eles" : "3 montantes 38×" + (ka * 1000) + " lado a lado") + " na parede que passa; a que encosta leva 1 montante de ponta.", "Arranjo simplificado (canto californiano/em C: fase 2)."];
D(U, ta, "montante-canto", "montantes de canto", X, Y, Z, _);
if (ua) D(U, ua, "montante-extremo", "montante de ponta", X, Y, Z, _);
} else if (N === "T") {
Ka = ["Encontro em T: 2 montantes ladeando a parede que chega, com blocos de pregação a cada " + (B([ia.espBlocoEncontro], 0, 600)) + " mm (ver a elevação).", "A parede que chega para na face da que passa."];
D(U, ta, "montante-encontro", "montantes de encontro", X, Y, Z, _);
if (ua) D(U, ua, "montante-extremo", "montante de ponta", X, Y, Z, _);
} else if (N === "reta") {
Ka = ["Junta vertical do OSB sempre sobre o EIXO de um montante (módulo " + (B(ia.osbModulo, 0, 1200)) + " mm a partir da ponta de origem).", "Folga de 3 mm entre as chapas: critério usual, a confirmar no projeto.", "Fixação do OSB: borda a " + (B([ia.espOsbBorda], 0, 150)) + " mm, campo a " + (B([ia.espOsbCampo], 0, 300)) + " mm (parâmetros do tipo)."];
if (qa != null) {
var La = ma.ox + qa * l, Ma = Ga ? ma.oz + (Ca.filter(function (Qa) { return /^osb/.test(Qa.id); })[0] || { w0: -ca / 2 }).w0 * l : Y + 30;
U.linha(La, ma.oz + (-ca / 2) * l - 9, La, ma.oz + (ca / 2) * l + 4, "MAD-EIXO");
U.texto(La, ma.oz + (-ca / 2) * l - 10.6, "EIXO DO MONTANTE = JUNTA", V.nota, { al: "C" });
var Na = Ca.filter(function (Qa) { return /^osb/.test(Qa.id); })[0];
if (Na) { var Oa = ma.oz + (Na.w0 + Na.w1) / 2 * l; [-1, 1].forEach(function (Qa) { var Ra = La + Qa * 9.5 * l / 1000; U.linha(Ra, Oa - 1.6, Ra, ma.oz + (Na.w1 + 0.012) * l, "MAD-FERRAGEM"); U.linha(Ra - 0.9, Oa - 1.6, Ra + 0.9, Oa - 1.6, "MAD-FERRAGEM"); }); }
}
}
var Pa = Y + _ - 4 - Ka.length * 4.6;
Ka.forEach(function (Qa, Ra) { var Sa = W.quebrar(Qa, V.nota, Z - 6); Sa.forEach(function (Ta, Ua) { U.texto(X + 3, Pa + (Ra * 1.0 + Ua) * 4.4 + 4.6 * 0, Ta, V.nota); }); Pa += (W.quebrar(Qa, V.nota, Z - 6).length - 1) * 4.4; });
return {};
};
}
function B(N, O, P) { var Q = Array.isArray(N) ? N : [N]; var R = Number(Q[O]); return isFinite(R) && R > 0 ? R : P; }
function C(N) { var O = Math.round(N * 10000) / 10; return String(Math.abs(O - Math.round(O)) < 1e-6 ? Math.round(O) : (Math.round(O * 10) / 10)).replace(".", ","); }
function D(N, O, P, Q, R, S, T, U) {
var V = O.studs.filter(function (X) { return X.tipo === P; })[0]; if (!V) return false;
var W = [R + 4, S + 22, R + T - 4, S + U - 20];
return y(N, (V.x0 + V.x1) / 2, (V.y0 + V.y1) / 2, Q, W, 70);
}
function E(N, O, P, Q, R, S, T, U, V, W, X) {
var Y = e.posCamadas(R.camadas, R.espessura), Z = null, _ = null, $ = null;
Y.forEach(function (xa) { if (xa.face === "nucleo") Z = xa; if (/^osb/.test(xa.id)) _ = xa; if (/^membrana/.test(xa.id)) $ = xa; });
var aa = -0.5, ba = B((R.wf || {}).montante, 0, 38) / 1000, ca = function (xa) { return O.ox + xa * l; }, da = function (xa) { return O.oz + xa * l; };
var ea = 0.012, fa = 0.030, ga = (Z ? (Z.w1 - Z.w0) : 0.089) * 0.55;
var ha = aa + ea, ia = ha + fa, ja = _ ? _.w0 + 0.0 : -0.0301, ka = ja - 0, la = (Z ? Z.w0 : -0.03) + 0.004;
var ma = (Z ? Z.w0 : -0.03) + 0.004, na = ma + ga;
N.ret(ca(ha), da(ma), fa * l, ga * l, "MAD-FERRAGEM"); N.hachura(ca(ha), da(ma), fa * l, ga * l, 1.1, "MAD-FERRAGEM");
var oa = ca(aa), pa = ca(ha);
N.hachura(oa, da(ma), pa - oa, ga * l, 0.9, "MAD-HACHURA");
var qa = ($ ? $.w1 : -0.0412), ra = aa - 0.045;
var sa = [[ca(ra), da(qa) - 0.4], [ca(aa), da(qa) - 0.4], [ca(aa) + 0.0, da(ma)], [ca(ha) + 0.6, da(ma)]];
N.poli(sa, "MAD-PRINCIPAL", false);
var ta = ca(ha), ua = da(ma) - 0.6; N.circ(ta, ua, 1.1, "MAD-PRINCIPAL"); N.ponto(ta, ua, 0.6);
var va = [ca(Q.x0) + 2, V + 28, ca(Q.x1) - 2, V + X - 12];
y(N, ca(ha) + fa * l / 2, da(ma) + ga * l / 2, "esquadria (esquema: perfil e folga do fabricante)", [ca(aa) + 4, da(na) + 2, ca(Q.x1) - 2, V + X - 12], 58);
y(N, (oa + pa) / 2, da(ma) + ga * l * 0.5, "espuma expansiva", [ca(aa) + 4, da(na) + 2, ca(Q.x1) - 2, V + X - 12], 52);
y(N, ta, ua, "selante", [ca(aa) + 2, V + 24, ca(Q.x1) - 2, da(ma) - 2], 40);
y(N, ca(ra + 0.02), da(qa) - 0.4, "fita de vedação sobre o OSB e o jack", [ca(Q.x0) + 2, V + 18, ca(Q.x1) + 30, da(qa) - 6], 46);
var wa = P.studs.filter(function (xa) { return /ombreira/.test(xa.tipo); });
wa.forEach(function (xa, ya) { y(N, (xa.x0 + xa.x1) / 2, (xa.y0 + xa.y1) / 2, /-rei$/.test(xa.tipo) ? "ombreira rei (king)" : "ombreira jack (trimmer)", [ca(Q.x0) + 1, da(na) + 3, ca(Q.x1) - 1, V + X - 12], 50); });
}
function F(N, O, P, Q, R, S, T) {
var U = e.posCamadas(P.camadas, P.espessura), V = T.xo, W = { wp: U, X: function (X) { return V + (X - U[0].w0) * l; }, nuc: null };
U.forEach(function (X) { if (X.face === "nucleo") W.nuc = X; });
return W;
}
function G(N, O) { return N.yF - O * l; }
function H(N, O, P, Q) {
return function (R) {
var S = R.D, T = S.E.T, U = h(), V = N.x, W = N.y, X = N.w, Y = N.h, Z = O.wf || {}, _ = B(Z.montante, 0, 38) / 1000;
var $ = U.tituloVista(S, V + 1, W + 1, "BASE: GUIA SOBRE A FUNDAÇÃO, CHUMBADOR E RUFO (CORTE)", "ESC. 1:" + k + "  -  TIPO: " + String(O.rotulo || O.id).toUpperCase(), Q);
var aa = 0.34, ba = e.posCamadas(O.camadas, O.espessura), ca = null; ba.forEach(function (Fa) { if (Fa.face === "nucleo") ca = Fa; });
var da = W + $ + 42 + aa * l, ea = V + 10 + 0.03 * l, fa = { yF: da }; function ga(Fa) { return ea + (Fa - ba[0].w0) * l; } function ha(Fa) { return da - Fa * l; }
var ia = ba[0].w0, ja = ba[ba.length - 1].w1, ka = 0.038;
var la = ga(ia - 0.03), ma = ga(ja + 0.03), na = 0.16;
S.hachura(la, ha(0), ma - la, na * l, 2.4, "MAD-HACHURA");
S.linha(la, ha(0), ma, ha(0), "MAD-CORTE"); S.linha(la, ha(0), la, ha(-na), "MAD-CORTE"); S.linha(ma, ha(0), ma, ha(-na), "MAD-CORTE");
i()._i.tracoRuptura(S, ha(-na), la, ma, false);
var oa = { "cimenticia": 0.05, "ripa": 0.05, "solido": 0.0, "membrana": 0.0, "vapor": 0.012, "gesso": 0.012, "osb": 0.0, "imper": 0.012, "la": 0.038 };
var pa = {};
ba.forEach(function (Fa) {
if (Fa.face === "nucleo") return;
var Ga = oa[Fa.hach] != null ? oa[Fa.hach] : 0, Ha = ga(Fa.w0), Ia = ga(Fa.w1), Ja = m[Fa.hach] || m.solido;
pa[Fa.id] = { x0: Ha, x1: Ia, y0: ha(aa), y1: ha(Ga), k: Fa };
if (Fa.e < 0.001 || Fa.hach === "membrana" || Fa.hach === "vapor") { S.linha((Ha + Ia) / 2, ha(Ga), (Ha + Ia) / 2, ha(aa), "MAD-PRINCIPAL"); P.rastro.push({ detalhe: Q, camada: Fa.id, e_mm: Math.round(Fa.e * 1e4) / 10, pap_mm: Math.round((Ia - Ha) * 1000) / 1000, esc: k, modo: "base", linha: true }); return; }
if (Ja[0] > 0) S.hachura(Ha, ha(aa), Ia - Ha, (aa - Ga) * l, Ja[0], Ja[1]);
u(S, Ha, ha(aa), Ia, ha(Ga), "MAD-PECA", false, true, false, false);
P.rastro.push({ detalhe: Q, camada: Fa.id, e_mm: Math.round(Fa.e * 1e4) / 10, pap_mm: Math.round((Ia - Ha) * 1000) / 1000, esc: k, modo: "base" });
});
var qa = ga(ca.w0), ra = ga(ca.w1), sa = (qa + ra) / 2;
S.hachura(qa, ha(aa), ra - qa, (aa - ka) * l, m.la[0], "MAD-HACHURA");
S.linha(qa, ha(aa), qa, ha(ka), "MAD-FINA"); S.linha(ra, ha(aa), ra, ha(ka), "MAD-FINA");
S.secaoMadeira(qa, ha(ka), ra - qa, ka * l, { cam: "MAD-CORTE" });
S.cheio([[qa - 1.2, ha(0)], [ra + 1.2, ha(0)], [ra + 1.2, ha(0) - 0.9], [qa - 1.2, ha(0) - 0.9]]);
S.linha(sa, ha(ka) - 7.5, sa, ha(-0.13), "MAD-FERRAGEM");
S.ret(sa - 5, ha(ka) - 1.4, 10, 1.4, "MAD-FERRAGEM"); S.ret(sa - 3.4, ha(ka) - 5.2, 6.8, 3.8, "MAD-FERRAGEM");
var ta = pa.membrana_hidrofuga ? pa.membrana_hidrofuga.x0 : ga(ia + 0.03), ua = la - 2.2;
var va = [[ta - 0.8, ha(0.14)], [ta - 0.8, ha(0.022)], [ua, ha(0.012)], [ua, ha(-0.03)]];
S.poli(va, "MAD-PRINCIPAL", false); S.poli([[ta - 1.6, ha(0.14)], [ta - 1.6, ha(0.0235)], [ua - 0.8, ha(0.0135)], [ua - 0.8, ha(-0.03)]], "MAD-PRINCIPAL", false);
var wa = [[ga(ia), ha(aa) - 8], [ga(ca.w0), ha(aa) - 8], [ga(ca.w1), ha(aa) - 8], [ga(ja), ha(aa) - 8]], xa = [];
for (var ya = 0; ya + 1 < wa.length; ya++) xa.push(C((wa[ya + 1][0] - wa[ya][0]) / l));
S.cadeia(wa, 4, xa); S.cadeia([wa[0], wa[3]], 15, [C(O.espessura)]);
S.cadeia([[ma + 8, ha(ka)], [ma + 8, ha(0)]], -8, [String(Math.round(ka * 1000))]);
var za = V + 128, Aa = [];
function Ba(Fa, Ga, Ha) { Aa.push({ x: Fa, y: Ga, t: Ha }); }
Aa.push({ x: ga(ja) - 0.4, y: ha(0.30), t: "gesso acartonado interno" });
var Ca = {}; ba.forEach(function (Fa) { Ca[Fa.id] = Fa.rotulo || Fa.id; });
Aa = [];
ba.forEach(function (Fa) { if (Fa.face === "nucleo") return; var Ga = pa[Fa.id]; var Ha = ha(0.34 - 0.02 * Aa.length); Aa.push({ x: (Ga.x0 + Ga.x1) / 2, y: ha(0.30 - 0.04 * Aa.length), t: r(Fa.id, Fa.rotulo, Fa.e) }); });
Aa.push({ x: ra - 3, y: ha(0.25), t: "lã no núcleo; montante 38×" + Math.round(B(Z.montante, 1, 89)) + " ao fundo (tracejado)" });
Aa.push({ x: sa + 6, y: ha(ka / 2), t: "guia inferior 38×" + Math.round(B(Z.montante, 1, 89)) + " sobre a fundação" });
Aa.push({ x: sa - 6, y: ha(0), t: "membrana de base (barreira de umidade) sob a guia" });
Aa.push({ x: ma - 1, y: ha(0) - 0.0, t: "nível +0,00 = topo da fundação e base da guia" });
Aa.push({ x: sa, y: ha(-0.08), t: "chumbador na fundação (a cada 1,20 m; Ø e classe pelo cálculo)" });
Aa.push({ x: ua - 0.4, y: ha(0.0), t: "rufo de base com pingadeira (esquema)" });
Aa.sort(function (Fa, Ga) { return Fa.y - Ga.y; });
var Da = null, Ea = T.nota;
Aa.forEach(function (Fa) {
var Ga = U.quebrar(Fa.t, Ea, 76), Ha = Ga.length * Ea * 1.3; var Ia = Da == null ? Fa.y - 4 : Math.max(Fa.y - 4, Da + 2); Fa.yt = Ia; Da = Ia + Ha;
Ga.forEach(function (Ka, La) { S.texto(za, Ia + Ea * 0.8 + La * Ea * 1.3, Ka, Ea); });
var Ja = Ia + Ea * 0.6; S.linha(za - 1.0, Ja, Fa.x, Fa.y, "MAD-FINA"); S.ponto(Fa.x, Fa.y, 0.4);
});
S.texto(V + 3, W + Y - 12, "Posição do rufo, afastamentos e perfil: esquema (definir no projeto).", T.nota * 0.92);
S.texto(V + 3, W + Y - 7.6, "Chumbador: diâmetro, classe e passo pelo cálculo (quantitativo: a cada 1,20 m e junto às portas).", T.nota * 0.92);
return {};
};
}
function I(N, O, P, Q) {
return function (R) {
var S = R.D, T = S.E.T, U = h(), V = N.x, W = N.y, X = N.w, Y = N.h, Z = O.wf || {}, _ = B(Z.montante, 0, 38) / 1000, $ = _;
var aa = U.tituloVista(S, V + 1, W + 1, "PÉ DO MONTANTE DE PONTA: HOLD-DOWN (ELEVAÇÃO)", "ESC. 1:" + k + "  -  ESQUEMA: MODELO E CAPACIDADE PELO CÁLCULO", Q);
var ba = 0.34, ca = W + aa + 42 + ba * l, da = V + 26;
function ea(sa) { return ca - sa * l; }
var fa = 0.10;
var ga = da - 4, ha = da + (_ + fa) * l + 4;
S.hachura(ga - 6, ea(0), ha - ga + 12, 0.16 * l, 2.4, "MAD-HACHURA"); S.linha(ga - 6, ea(0), ha + 6, ea(0), "MAD-CORTE");
S.linha(ga - 6, ea(0), ga - 6, ea(-0.16), "MAD-CORTE"); S.linha(ha + 6, ea(0), ha + 6, ea(-0.16), "MAD-CORTE");
i()._i.tracoRuptura(S, ea(-0.16), ga - 6, ha + 6, false);
S.cheio([[ga, ea(0)], [ha, ea(0)], [ha, ea(0) - 0.9], [ga, ea(0) - 0.9]]);
S.ret(ga, ea($) , ha - ga, $ * l - 0.9, "MAD-PECA");
S.ret(da, ea(ba), _ * l, (ba - $) * l, "MAD-PECA");
i()._i.tracoRuptura(S, ea(ba), da, da + _ * l, false);
var ia = da + _ * l;
var ja = da - 5.2, ka = 5.2, la = ea(0.30), ma = ea($);
S.ret(ja, la, ka, ma - la, "MAD-FERRAGEM"); S.hachura(ja, la, ka, ma - la, 1.2, "MAD-FERRAGEM");
S.ret(ja - 4, ma - 1.8, ka + 4, 1.8, "MAD-FERRAGEM");
var na = ja + ka / 2 - 2; S.linha(na, ma, na, ea(-0.13), "MAD-FERRAGEM");
[0.22, 0.12].forEach(function (sa) { S.linha(da, ea(sa), da + _ * l, ea(sa), "MAD-FINA"); });
S.linha(da + _ * l / 2, ea(ba) - 4, da + _ * l / 2, ea(0) + 2, "MAD-EIXO");
S.cadeia([[da, ea(0.0)], [da + _ * l, ea(0.0)]], -(0.16 * l + 8), [C(_)], { semExt: false });
S.cadeia([[ha + 12, ea($)], [ha + 12, ea(0)]], -9, [C($)]);
var oa = [{ x: da + _ * l / 2, y: ea(0.34), t: "montante de ponta 38×" + Math.round(B(Z.montante, 1, 89)) }, { x: ja + ka / 2, y: ea(0.20), t: "hold-down na face do montante (esquema; modelo e capacidade pelo cálculo)" },
{ x: na, y: ea(-0.08), t: "tirante ancorado na fundação (Ø e comprimento pelo cálculo)" }, { x: (ga + ha) / 2, y: ea($ / 2), t: "guia inferior sobre a fundação" }];
oa.sort(function (sa, ta) { return sa.y - ta.y; });
var pa = V + 118, qa = null, ra = T.nota;
oa.forEach(function (sa) { var ta = U.quebrar(sa.t, ra, 86), ua = qa == null ? sa.y - 4 : Math.max(sa.y - 4, qa + 2); qa = ua + ta.length * ra * 1.3; ta.forEach(function (va, wa) { S.texto(pa, ua + ra * 0.8 + wa * ra * 1.3, va, ra); }); S.linha(pa - 1.0, ua + ra * 0.6, sa.x, sa.y, "MAD-FINA"); S.ponto(sa.x, sa.y, 0.4); });
S.texto(V + 3, W + Y - 12, "Hold-down nas pontas livres e nos cantos (canto compartilhado conta 0,5 por parede);", T.nota * 0.92);
S.texto(V + 3, W + Y - 7.6, "pé de T não leva (a parede de apoio ancora). Cotas em mm.", T.nota * 0.92);
return {};
};
}
function J(N, O, P, Q, R, S, T) {
return function (U) {
var V = U.D, W = V.E.T, X = h(), Y = N.x, Z = N.y, _ = N.w, $ = N.h, aa = O.wf || {}, ba = B(aa.montante, 0, 38) / 1000, ca = B(aa.montante, 1, 89) / 1000, da = ba;
var ea = X.tituloVista(V, Y + 1, Z + 1, "TOPO COM VERGA E LIGAÇÃO AO TELHADO (CORTE)", "ESC. 1:" + k + "  -  TIPO: " + String(O.rotulo || O.id).toUpperCase(), Q);
var fa = e.posCamadas(O.camadas, O.espessura), ga = null; fa.forEach(function (Ua) { if (Ua.face === "nucleo") ga = Ua; });
var ha = R.x1 - R.x0, ia = e.vergaDe(ha), ja = ia.secao[1] / 1000, ka = S - 2 * da, la = Math.max(0.12, ka - (R.y1 + ja));
var ma = 0.0, na = ja, oa = na + Math.min(la, 0.40), pa = oa + 2 * da, qa = pa + 0.13;
var ra = Z + ea + 44 + (qa + 0.09) * l, sa = Y + 30;
function ta(Ua) { return sa + (Ua - fa[0].w0) * l; } function ua(Ua) { return ra - Ua * l; }
var va = fa[0].w0, wa = fa[fa.length - 1].w1, xa = ta(ga.w0), ya = ta(ga.w1);
var za = -0.09, Aa = pa, Ba = {};
fa.forEach(function (Ua) {
if (Ua.face === "nucleo") return;
var Va = ta(Ua.w0), Wa = ta(Ua.w1), Xa = m[Ua.hach] || m.solido, Ya = (/^osb/.test(Ua.id) || /gesso/.test(Ua.id)) ? Aa : Aa - 0.02;
Ba[Ua.id] = { x0: Va, x1: Wa, k: Ua };
if (Ua.e < 0.001 || Ua.hach === "membrana" || Ua.hach === "vapor") { V.linha((Va + Wa) / 2, ua(za), (Va + Wa) / 2, ua(Ya), "MAD-PRINCIPAL"); P.rastro.push({ detalhe: Q, camada: Ua.id, e_mm: Math.round(Ua.e * 1e4) / 10, pap_mm: Math.round((Wa - Va) * 1000) / 1000, esc: k, modo: "topo", linha: true }); return; }
if (Xa[0] > 0) V.hachura(Va, ua(Ya), Wa - Va, (Ya - za) * l, Xa[0], Xa[1]);
u(V, Va, ua(Ya), Wa, ua(za), "MAD-PECA", false, false, false, true);
V.linha(Va, ua(Ya), Wa, ua(Ya), "MAD-PECA");
P.rastro.push({ detalhe: Q, camada: Ua.id, e_mm: Math.round(Ua.e * 1e4) / 10, pap_mm: Math.round((Wa - Va) * 1000) / 1000, esc: k, modo: "topo" });
});
var Ca = ta(ga.w0), Da = ta(ga.w0 + ba), Ea = ta(ga.w1 - ba), Fa = ta(ga.w1);
V.secaoMadeira(Ca, ua(na), Da - Ca, ja * l, { cam: "MAD-CORTE" }); V.secaoMadeira(Ea, ua(na), Fa - Ea, ja * l, { cam: "MAD-CORTE" });
if (Ea - Da > 0.2) { V.ret(Da, ua(na), Ea - Da, ja * l, "MAD-FINA"); V.hachura(Da, ua(na), Ea - Da, ja * l, 1.0, "MAD-HACHURA"); }
V.fibraMadeira(xa, ua(oa), ya - xa, (oa - na) * l, { vertical: true, cam: "MAD-CORTE" });
V.secaoMadeira(xa, ua(oa + da), ya - xa, da * l, { cam: "MAD-CORTE" }); V.secaoMadeira(xa, ua(pa), ya - xa, da * l, { cam: "MAD-CORTE" });
var Ga = -0.014, Ha = -0.056;
V.ret(xa + 2, ua(Ga), ya - xa - 4, (Ga - Ha) * l, "MAD-FERRAGEM"); V.hachura(xa + 2, ua(Ga), ya - xa - 4, (Ga - Ha) * l, 1.1, "MAD-FERRAGEM");
V.hachura(xa + 2, ua(0), ya - xa - 4, -Ga * l, 0.9, "MAD-HACHURA");
var Ia = Ba.membrana_hidrofuga ? Ba.membrana_hidrofuga.x1 : xa;
V.poli([[Ia, ua(0.05)], [Ia, ua(0)], [xa + 6, ua(0)], [xa + 6, ua(Ga)]], "MAD-PRINCIPAL", false);
V.circ(xa + 1.2, ua(Ha) - 0.5, 1.1, "MAD-PRINCIPAL"); V.ponto(xa + 1.2, ua(Ha) - 0.5, 0.6);
var Ja = xa - 1, Ka = ya + 1, La = ua(pa), Ma = ua(pa + 0.10);
V.secaoMadeira(Ja, Ma, Ka - Ja, La - Ma, { cam: "MAD-CORTE" });
V.poli([[ya + 1.5, Ma + 1], [ya + 1.5, La + 8], [ya + 7, La + 8]], "MAD-FERRAGEM", false); V.poli([[ya + 3.2, Ma + 1], [ya + 3.2, La + 9.6], [ya + 7, La + 9.6]], "MAD-FERRAGEM", false);
V.cadeia([[sa - 3 + (va - va) * l, ua(0)], [sa - 3, ua(na)]], 9, [C(ja)]);
V.cadeia([[sa - 3, ua(na)], [sa - 3, ua(pa)]], 9, [C(pa - na)]);
V.cadeia([[sa - 3, ua(0)], [sa - 3, ua(pa)]], 21, [C(pa)]);
var Na = [[ta(va), ua(pa + 0.10) - 7], [ta(ga.w0), ua(pa + 0.10) - 7], [ta(ga.w1), ua(pa + 0.10) - 7], [ta(wa), ua(pa + 0.10) - 7]], Oa = [];
for (var Pa = 0; Pa + 1 < Na.length; Pa++) Oa.push(C((Na[Pa + 1][0] - Na[Pa][0]) / l));
V.cadeia(Na, 4, Oa);
var Qa = Y + 118, Ra = [
{ x: (Ca + Da) / 2, y: ua(ja / 2), t: "verga dupla 2 × " + ia.secao[0] + "×" + ia.secao[1] + " (compra " + ia.compra.replace("x", "×") + "), vão livre " + C(ha) + " mm" },
{ x: (Da + Ea) / 2, y: ua(ja * 0.8), t: "espaçador (OSB/compensado) fecha os " + Math.round(ca * 1000) + " mm" },
{ x: (xa + ya) / 2, y: ua((na + oa) / 2), t: "cripple sobre a verga" },
{ x: (xa + ya) / 2, y: ua(oa + da * 1.5), t: "guia superior dupla (2 × 38)" },
{ x: (Ja + Ka) / 2, y: Ma + (La - Ma) / 2, t: "estrutura do telhado ou do forro (seção pelo projeto do telhado)" },
{ x: ya + 6, y: La + 9, t: "cantoneira ou fita de ligação (modelo pelo cálculo)" },
{ x: (xa + ya) / 2, y: ua(Ha + 0.02), t: "esquadria (esquema), espuma, fita e selante no cabeçote" } ];
fa.forEach(function (Ua) { if (Ua.face === "nucleo") return; if (/^(gesso|osb|cimenticia)/.test(Ua.id)) Ra.push({ x: (Ba[Ua.id].x0 + Ba[Ua.id].x1) / 2, y: ua(Aa - 0.04 - 0.0 * Ra.length) - 0, t: r(Ua.id, Ua.rotulo, Ua.e) }); });
Ra.sort(function (Ua, Va) { return Ua.y - Va.y; });
var Sa = null, Ta = W.nota;
Ra.forEach(function (Ua) { var Va = X.quebrar(Ua.t, Ta, 86), Wa = Sa == null ? Ua.y - 4 : Math.max(Ua.y - 4, Sa + 2); Sa = Wa + Va.length * Ta * 1.3; Va.forEach(function (Xa, Ya) { V.texto(Qa, Wa + Ta * 0.8 + Ya * Ta * 1.3, Xa, Ta); }); V.linha(Qa - 1.0, Wa + Ta * 0.6, Ua.x, Ua.y, "MAD-FINA"); V.ponto(Ua.x, Ua.y, 0.4); });
if (T) V.texto(Y + 3, Z + $ - 18, "VÃO DE EXEMPLO (0,90 × 2,10 m) - O TIPO NÃO TEM VÃO NO MODELO", W.nota * 1.1, { cor: "#c00000", peso: 0.07 });
V.texto(Y + 3, Z + $ - 12, "Verga: pré-dimensionamento (tabela RA, a confirmar no cálculo: NBR 7190-1:2022 e SINAT 005).", W.nota * 0.92);
V.texto(Y + 3, Z + $ - 7.6, "Ligação ao telhado/forro: esquema; seção da peça e fixador pelo projeto do telhado. Cotas em mm.", W.nota * 0.92);
return {};
};
}
function K(N) { return c(N.camadas).some(function (O) { return /^osb/.test(O.id); }); }
function L(N, O, P) {
var Q = [], R = [], S = {}, T = [], U = { rastro: [], tipos: [], detalhes: [] };
c(O).forEach(function (X) { var Y = X.c && X.c.tipoParede; if (Y && Y.id && !S[Y.id]) { S[Y.id] = 1; R.push({ t: Y, P: X }); } });
var V = R.filter(function (X) { return K(X.t); }), W = R.filter(function (X) { return !K(X.t); });
if (!V.length) V = R.slice(0, 1);
if (V.length > 3) { Q.push("Detalhes típicos: " + V.length + " tipos externos; só os 3 primeiros têm folha de detalhe."); V = V.slice(0, 3); }
V.forEach(function (X, Y) {
var Z = X.t, _ = (W[0] && W[0].t) || Z, $ = V.length > 1 ? " - " + String(Z.rotulo || Z.id).toUpperCase() : "";
var aa = null, ba = 2.7, ca = false;
c(O).forEach(function (ga) { if (!aa && ga.c.tipoParede && ga.c.tipoParede.id === Z.id && ga.res.vaos.length) { aa = ga.res.vaos[0]; ba = ga.res.H; } });
if (!aa) { aa = { x0: 0, x1: 0.9, y0: 0, y1: 2.1 }; ca = true; U.vaoExemplo = true; Q.push("Detalhe de topo: o modelo não tem vão nessa parede; usado um vão de exemplo de 0,90 m (porta de 2,10 m)."); }
U.tipos.push({ id: Z.id, camadas: c(Z.camadas).map(function (ga) { return { id: ga.id, e_mm: Math.round(d(ga.e, 0) * 1e4) / 10 }; }), vao: { largura: aa.x1 - aa.x0, topo: aa.y1 }, H: ba });
var da = Y * 6, ea = ["D" + (da + 1), "D" + (da + 2), "D" + (da + 3), "D" + (da + 4), "D" + (da + 5), "D" + (da + 6), "D" + (da + 7)];
function fa(ga, ha, ia, ja, ka) {
var la = ga.geo.area, ma = (la.w - 2) / ia - 1, na = ka === 2 ? [0.62, 0.38] : [1], oa = la.h - 2, pa = oa * na[ja] - 1, qa = la.y + 1; if (ja) qa += oa * na[0];
return { x: la.x + 1 + ha * (ma + 1), y: qa, w: ma, h: pa };
}
T.push(["detalhes-planta-" + (Y + 1), function (ga) {
var ha = [fa(ga, 0, 2, 0, 2), fa(ga, 1, 2, 0, 2), fa(ga, 0, 2, 1, 2), fa(ga, 1, 2, 1, 2)], ia = ga.D;
[["L", 0], ["T", 1], ["reta", 2], ["esquadria", 3]].forEach(function (ja, ka) {
var la = ha[ka]; ia.ret(la.x, la.y, la.w, la.h, "MAD-FINA");
A(ja[0], la, Z, _, U, ea)(ga);
U.detalhes.push({ id: ea[ka], modo: ja[0], tipo: Z.id });
});
return { escala: "1:" + k };
}, "DETALHES TÍPICOS 1/2" + $ + " - CANTO L, ENCONTRO T, JUNTA DO OSB E ESQUADRIA (PLANTA)"]);
T.push(["detalhes-corte-" + (Y + 1), function (ga) {
var ha = [fa(ga, 0, 3, 0, 1), fa(ga, 1, 3, 0, 1), fa(ga, 2, 3, 0, 1)], ia = ga.D;
ha.forEach(function (ja) { ia.ret(ja.x, ja.y, ja.w, ja.h, "MAD-FINA"); });
H(ha[0], Z, U, ea[4])(ga); I(ha[1], Z, U, ea[5])(ga); J(ha[2], Z, U, ea[6], aa, ba, ca)(ga);
U.detalhes.push({ id: ea[4], modo: "base", tipo: Z.id }, { id: ea[5], modo: "hold-down", tipo: Z.id }, { id: ea[6], modo: "topo", tipo: Z.id });
return { escala: "1:" + k };
}, "DETALHES TÍPICOS 2/2" + $ + " - BASE (CHUMBADOR, HOLD-DOWN, MEMBRANA E RUFO) E TOPO (VERGA E LIGAÇÃO COM O TELHADO OU O FORRO)"]);
});
return { defs: T, avisos: Q, info: U };
}
var M = { defs: L, ESC: k, _i: { sintese: q, desenharItens: v } };
if (typeof module !== "undefined" && module.exports) module.exports = M; else a.WoodFrameDetalhes = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
