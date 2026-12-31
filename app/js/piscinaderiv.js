/*RA:127e0916bf84c0b8bbd7c39f909fac70:685ed92ca70f4f1ef4a12b491dcf407d*/
(function (a) {
"use strict";
var b = "ra-piscina-splash-tradicional", c = "ra-casa-maquinas-dry-pump";
var d = 0.12;
var e = -0.66, f = -0.72, g = -0.30, h = -0.05;
var i = 0.08;
var j = "PVC branco", k = "PVC marrom";
function l(B, C) { if (a[B]) return a[B]; if (typeof require === "function") { try { return require(C); } catch (D) {} } return null; }
function m(B) { return Array.isArray(B) ? B : []; }
function n(B) { return Math.round(B * 10000) / 10000; }
var o = {};
function p(B) {
if (o[B]) return o[B];
var C = l("FamiliasPiscina", "./familiaspiscina.js"), D = C && C.obter ? C.obter(B) : null;
if (D) o[B] = D;
return D;
}
function q(B, C, D) {
var E = p(B), F = {}; if (!E) return F;
m(E.parametros).forEach(function (I) { if (!I.formula && I.valor !== undefined) F[I.nome] = I.valor; });
var G = m(E.tipos).filter(function (I) { return I.id === C; })[0] || m(E.tipos)[0];
if (G && G.valores) Object.keys(G.valores).forEach(function (I) { F[I] = G.valores[I]; });
var H = D || {};
if (H.$tipo) Object.keys(H.$tipo).forEach(function (I) { F[I] = H.$tipo[I]; });
Object.keys(H).forEach(function (I) { if (I !== "$tipo") F[I] = H[I]; });
return F;
}
function r(B, C) {
var D = Math.cos(B.rotY || 0), E = Math.sin(B.rotY || 0);
return [n(B.x + C.x * D + C.z * E), n((B.y || 0) + C.y), n(B.z - C.x * E + C.z * D)];
}
function s(B, C, D) {
var E = Math.cos(B.rotY || 0), F = Math.sin(B.rotY || 0), G = C - B.x, H = D - B.z;
return { x: n(G * E - H * F), z: n(G * F + H * E) };
}
function t(B, C, D) {
return [[-C, -D], [C, -D], [C, D], [-C, D]].map(function (E) { var F = r(B, { x: E[0], y: 0, z: E[1] }); return [F[0], -F[2]]; });
}
function u(B) {
var C = { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity };
B.forEach(function (D) { C.x0 = Math.min(C.x0, D[0]); C.x1 = Math.max(C.x1, D[0]); C.y0 = Math.min(C.y0, D[1]); C.y1 = Math.max(C.y1, D[1]); });
return C;
}
function v(B, C) {
var D = B.receita;
if (!D || D.forma !== "extrusao" || !m(D.contorno).length) return false;
var E = D.plano; if (E && (!E.u || !E.v || E.u[0] !== 1 || E.v[2] !== -1)) return false;
var F = u(D.contorno), G = u(C);
if (G.x0 >= F.x1 || G.x1 <= F.x0 || G.y0 >= F.y1 || G.y1 <= F.y0) return false;
D.furos = m(D.furos).concat([C]);
return true;
}
function w(B, C) { this.hx = B; this.hz = C; this.per = 4 * (B + C); }
w.prototype.s = function (B) {
var C = this.hx, D = this.hz;
if (Math.abs(B.x - C) < 1e-3) return B.z + D;
if (Math.abs(B.z - D) < 1e-3) return 2 * D + (C - B.x);
if (Math.abs(B.x + C) < 1e-3) return 2 * D + 2 * C + (D - B.z);
return 4 * D + 2 * C + (B.x + C);
};
w.prototype.cantos = function () {
var B = this.hx, C = this.hz;
return [{ x: B, z: C, s: 2 * C }, { x: -B, z: C, s: 2 * C + 2 * B }, { x: -B, z: -C, s: 4 * C + 2 * B }, { x: B, z: -C, s: this.per }];
};
w.prototype.projeta = function (B) {
var C = this.hx, D = this.hz, E = Math.max(-C, Math.min(C, B.x)), F = Math.max(-D, Math.min(D, B.z));
if (Math.abs(B.x) <= C && Math.abs(B.z) <= D) {
if (C - Math.abs(B.x) < D - Math.abs(B.z)) E = B.x >= 0 ? C : -C; else F = B.z >= 0 ? D : -D;
} else if (Math.abs(E) < C && Math.abs(F) < D) {
E = B.x >= 0 ? C : -C;
}
return { x: E, z: F };
};
w.prototype.caminho = function (B, C) {
var D = this.s(B), E = this.s(C), F = this.per, G = ((E - D) % F + F) % F, H = F - G;
var I = [B], J = this.cantos(), K = G <= H ? 1 : -1, L = Math.min(G, H);
var M = [];
J.forEach(function (N) {
var O = K > 0 ? ((N.s - D) % F + F) % F : ((D - N.s) % F + F) % F;
if (O > 1e-3 && O < L - 1e-3) M.push({ d: O, x: N.x, z: N.z });
});
M.sort(function (N, O) { return N.d - O.d; });
M.forEach(function (N) { I.push({ x: N.x, z: N.z }); });
I.push(C);
return I;
};
function x(B) { var C = 0; for (var D = 1; D < B.length; D++) C += Math.sqrt(Math.pow(B[D][0] - B[D - 1][0], 2) + Math.pow(B[D][1] - B[D - 1][1], 2) + Math.pow(B[D][2] - B[D - 1][2], 2)); return C; }
function y(B, C, D, E) {
var F = l("PiscinaGeo", "./piscinageo.js"); if (!F) return [];
var G = F.portasPiscina(D), H = F.portasDryPump(E);
var I = new w(D.Comprimento / 2 + d, D.Largura / 2 + d), J = new w(I.hx + i, I.hz + i);
function K(ga) {
var ha = r(C, ga), ia = s(B, ha[0], ha[2]);
return { x: ia.x, y: ha[1] - (B.y || 0), z: ia.z };
}
function L(ga, ha) { return ga.map(function (ia) { return { x: ia.x, y: ha, z: ia.z }; }); }
function M(ga) {
var ha = ga.slice(), ia = true;
while (ia) {
ia = false;
for (var ja = 1; ja < ha.length; ja++) {
var ka = ha[ja - 1], la = ha[ja], ma = ha[ja + 1];
var na = la.x - ka.x, oa = la.y - ka.y, pa = la.z - ka.z;
if (Math.abs(na) + Math.abs(oa) + Math.abs(pa) < 2e-3) { ha.splice(ja, 1); ia = true; break; }
if (!ma) continue;
var qa = ma.x - la.x, ra = ma.y - la.y, sa = ma.z - la.z, ta = na * qa + oa * ra + pa * sa;
var ua = oa * sa - pa * ra, va = pa * qa - na * sa, wa = na * ra - oa * qa;
if (ta < 0 && Math.abs(ua) + Math.abs(va) + Math.abs(wa) < 1e-3) { ha.splice(ja, 1); ia = true; break; }
}
}
return ha;
}
function N(ga) { return M(ga).map(function (ha) { return r(B, ha); }); }
function O(ga, ha, ia) {
var ja = K(ga), ka = ia.projeta(ja), la = [{ x: ja.x, y: ja.y, z: ja.z }, { x: ja.x, y: ha, z: ja.z }];
if (Math.abs(ka.x - ja.x) > 1e-6 && Math.abs(ka.z - ja.z) > 1e-6) la.push({ x: ka.x, y: ha, z: ja.z });
la.push({ x: ka.x, y: ha, z: ka.z });
return { trecho: la, E: ka };
}
var P = G.lado || -1, Q = P * I.hz, R = [];
function S(ga, ha, ia, ja, ka) { R.push({ id: ga, nome: ha, material: ia, dn: ja, caminho: N(ka) }); }
var T = D.DN_succao || 0.04, U = D.DN_retorno || 0.025;
var V = O(H.succao, e, I), W = { x: G.skimmer.x, z: Q };
var X = V.trecho.concat(L(I.caminho(V.E, W).slice(1), e));
X.push({ x: G.skimmer.x, y: e, z: G.skimmer.z }, { x: G.skimmer.x, y: G.skimmer.y, z: G.skimmer.z });
S("succao", "Piscina: sucção DN 40 (skimmer)", j, T, X);
var Y = { x: G.ralo.x, z: Q }, Z = I.caminho(Y, W);
S("ralo", "Piscina: sucção DN 40 (ralo de fundo)", j, T,
[{ x: G.ralo.x, y: G.ralo.y, z: 0 }, { x: G.ralo.x, y: G.ralo.y - 0.06, z: 0 }, { x: G.ralo.x, y: G.ralo.y - 0.06, z: Q }].concat(L(Z, e)));
var _ = { x: G.aspiracao.x, z: Q };
S("aspiracao", "Piscina: aspiração DN 40", j, T, [{ x: G.aspiracao.x, y: G.aspiracao.y, z: G.aspiracao.z }, { x: G.aspiracao.x, y: G.aspiracao.y, z: Q }, { x: G.aspiracao.x, y: e, z: Q }]);
var $ = O(H.retorno, f, J), aa = P * J.hz, ba = m(G.retornos).map(function (ga) { return { b: ga, q: { x: ga.x, z: aa } }; });
ba.sort(function (ga, ha) { return Math.abs(J.s(ga.q) - J.s($.E)) - Math.abs(J.s(ha.q) - J.s($.E)); });
var ca = $.trecho.slice(), da = $.E;
ba.forEach(function (ga) { ca = ca.concat(L(J.caminho(da, ga.q).slice(1), f)); da = ga.q; });
S("retorno", "Piscina: retorno DN 25", k, U, ca);
ba.forEach(function (ga, ha) { S("retorno-" + (ha + 1), "Piscina: bocal de retorno " + (ha + 1), k, U, [{ x: ga.q.x, y: f, z: aa }, { x: ga.q.x, y: ga.b.y, z: aa }, { x: ga.q.x, y: ga.b.y, z: ga.b.z }]); });
var ea = K(H.drenagem);
S("drenagem", "Piscina: drenagem DN 25 (ligar na rede pluvial)", k, U, [{ x: ea.x, y: ea.y, z: ea.z }, { x: ea.x, y: g, z: ea.z }, { x: ea.x + 0.3, y: g, z: ea.z }]);
var fa = K(H.hidroterapia);
S("hidroterapia", "Piscina: hidroterapia tampada", k, U, [{ x: fa.x, y: fa.y, z: fa.z }, { x: fa.x, y: h, z: fa.z }]);
return R;
}
var z = {
FAM_PISCINA: b, FAM_CASA: c, valores: q, Vala: w, tubosDe: y,
ehDerivado: function (B) { return /^psc-tubo:/.test(String(B)); },
aplicar: function (B) {
var C = m(B && B.familias), D = C.filter(function (K) { return K.famId === b; }), E = C.filter(function (K) { return K.famId === c; });
var F = B && B.instalacoes; if (F && Array.isArray(F.trechos)) F.trechos = F.trechos.filter(function (K) { return !K || !z.ehDerivado(K.id); });
if (!D.length && !E.length) return;
var G = m(B.volumes), H = l("PiscinaGeo", "./piscinageo.js");
if (H) D.forEach(function (K) {
var L = q(K.famId, K.tipoId, K.inst), M = H.recortePiscina(L), N = t(K, M.hC, M.hL);
G.forEach(function (O) { if (O.recortavel) v(O, N); });
});
var I = l("BimVolume", "./bimvolume.js"), J = l("BimInst", "./biminst.js");
if (!H || !I || !I.perfilCirculo) return;
E.forEach(function (K) {
var L = null, M = Infinity;
D.forEach(function (O) { var P = Math.pow(O.x - K.x, 2) + Math.pow(O.z - K.z, 2); if (P < M) { M = P; L = O; } });
if (!L) return;
var N = q(L.famId, L.tipoId, L.inst);
if (N.Com_tubulacao === false) return;
y(L, K, N, q(K.famId, K.tipoId, K.inst)).forEach(function (O) {
if (J && J.normTrecho && B.instalacoes && Array.isArray(B.instalacoes.trechos)) {
var P = O.caminho, Q = P.length - 1;
for (var R = 0; R < Q; R++) {
var S = J.normTrecho({ id: "psc-tubo:" + K.id + ":" + O.id + ":" + R, sistema: "piscina", material: "pvc_soldavel", dn: Math.round(O.dn * 1000),
p1: { x: P[R][0], y: P[R][1], z: P[R][2] }, p2: { x: P[R + 1][0], y: P[R + 1][1], z: P[R + 1][2] },
continua: Q === 1 ? "ambos" : (R === 0 ? "p1" : (R === Q - 1 ? "p2" : undefined)) });
if (S) { S.derivado = true; S.nomeLinha = O.nome; B.instalacoes.trechos.push(S); }
}
return;
}
B.volumes.push({ id: "psc-tubo:" + K.id + ":" + O.id, tipo: "volume", categoria: "generico", ifc: "IFCPIPESEGMENT", material: O.material, derivado: true,
nome: O.nome + " (L = " + (Math.round(x(O.caminho) * 100) / 100).toFixed(2).replace(".", ",") + " m)",
receita: { forma: "varredura", perfil: I.perfilCirculo(O.dn, 10), caminho: O.caminho } });
});
});
}
};
function A() {
var B = a.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (C) { return null; } })() : null);
if (B && B.estender) B.estender({ nome: "piscinaDeriv", valida: function () { return undefined; }, aplicar: function () { return false; }, fim: function (C, D) { z.aplicar(D); } });
return !!B;
}
A();
z.registrar = A;
a.PiscinaDeriv = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
