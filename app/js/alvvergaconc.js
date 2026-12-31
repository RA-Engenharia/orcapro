/*RA:03beda0fc468ed084dc6e92855499dcf:d58c58b0e5e9e8bc1f9c8d4058ebeb59*/
(function (a) {
"use strict";
function b(u, v) { if (a[u]) return a[u]; if (typeof require === "function") { try { return require(v); } catch (w) {} } return null; }
function c(u) { return Array.isArray(u) ? u : []; }
function d(u, v) { var w = Number(u); return u != null && u !== "" && isFinite(w) ? w : v; }
function e(u) { return Math.round(u * 1000) / 1000; }
function f(u, v) { return Number(u).toFixed(v == null ? 2 : v).replace(".", ","); }
function g(u) { return String(u).replace(".", ","); }
var h = [20, 17.5, 15, 12.5, 10, 7.5];
var i = { residencial: "residencial", escritorio: "comercial", loja: "comercial", deposito: "deposito" };
var j = { residencial: [0.4, 0.3], comercial: [0.6, 0.4], deposito: [0.7, 0.6] };
var k = 8;
function l(u) { return JSON.parse(JSON.stringify(u)); }
function m(u) {
var v = b("ConcViga", "./concviga.js"), w = b("ConcDetalhe", "./concdetalhe.js"); if (!v || !w) return { ok: false, motivo: "o motor de viga de concreto não carregou" };
var x = u.a, y = u.t, z = u.h, A = u.ap, B = d(u.fck, 25), C = d(u.caa, 2), D = { ok: false, h: z, ap: A, t: y, a: x, fck: B, caa: C };
if (y < 0.12 - 1e-6) { D.motivo = "parede de " + f(y * 100, 1) + " cm: viga de concreto pede 12 cm de largura no mínimo"; return D; }
if (!(A >= 0.15 - 1e-6)) { D.motivo = "não há apoio para a viga"; return D; }
if (x / z < 2) { D.motivo = "vão menor que duas alturas: é viga-parede, calcular à parte"; return D; }
var E = Math.min(A, Math.max(z, 0.30)), F = x + E, G = F / x, H = j[i[u.uso] || "residencial"], I = u.esforcos;
function J(oa, pa) {
return I(F, c(u.dist).map(function (qa) { return { a: qa.a * G, b: qa.b * G, w: (oa * qa.g + pa * qa.q) / (qa.local ? G : 1) }; }),
c(u.conc).map(function (qa) { return { x: qa.x * G, P: (oa * qa.g + pa * qa.q) * (qa.ponto ? 1 : G) }; }));
}
var K = J(d(u.gg, 1.4), d(u.gq, 1.4)), L = J(1, H[1]), M = J(1, H[0]), N = x + A, O = 8 * L.M / (F * F), P = (typeof u.sobreApoio === "function" ? Math.max(0, d(u.sobreApoio(A), 0)) : 0) + d(u.gg, 1.4) * 25 * y * z * A, Q = K.V + P;
D.L = N; D.Lef = F; D.Md = K.M; D.Vd = K.V; D.Rd = Q; D.comprimento = x + 2 * A;
var R = v.dimensionarTramo({ id: u.nome || "VC", L: N, bw: y, h: z, fck: B, caa: C, Mpos: K.M, MnegEsq: 0, MnegDir: 0, Vesq: K.V, Vdir: K.V, Vmeio: K.V / 2, MqpVao: L.M, MfreqVao: M.M,
caso: { tipo: "biapoiada", p: O }, limiteFlecha: u.sobAlvenaria ? "alvenaria" : "visual", apoios: { esq: { tipo: "extremo", larg: A }, dir: { tipo: "extremo", larg: A } } }, {});
D.tramo = R; if (!R.ok || !R.atende) { D.motivo = R.motivo || ("não atende: " + String(R.governa || "").toLowerCase()); return D; }
var S = (K.V / (y * E) + P / (y * A)) / 1000, T = d(u.fd, 0), U = d(u.fdG, T);
D.contato = { sigma: S, comprimento: E, reacao: K.V, sobre: P, fd: S <= T ? T : U, fdVazio: T, fdGrauteado: U, graute: S > T };
if (U > 0 && S > U + 1e-9) { D.motivo = "a parede esmaga embaixo do apoio (" + f(S, 2) + " MPa contra " + f(U, 2) + ")"; return D; }
var V = [], W = [], X = [], Y; for (Y = 0; Y <= 20; Y++) { var Z = Y / 20; V.push(N * Z); W.push(4 * K.M * Z * (1 - Z)); X.push(K.V * Math.abs(1 - 2 * Z)); }
var _ = w.detalharTramo(R, { elemento: "viga " + (u.nome || "VC"), diag: { x: V, Mpos: W, Mneg: W.map(function () { return 0; }), V: X } }); if (!_.ok) { D.motivo = _.motivo; return D; }
var $ = R.entrada.cobrimento, aa = N * 100, ba = A * 50 - $, ca = R.cisalhamento, da = Math.min(ca.esq.estribo.s, ca.meio.estribo.s, ca.dir.estribo.s), ea = ca.meio.estribo.phi, fa = h.filter(function (oa) { return oa <= da + 1e-9; })[0] || Math.floor(da), ga = aa + 2 * ba, ha = Math.ceil((ga - 1) / fa - 1e-9) + 1;
var ia = _.posicoes.filter(function (oa) { return oa.tipo !== "estribo" && oa.tipo !== "porta-estribo"; }).map(l), ja = Math.round(ga);
var ka = ia.filter(function (oa) { return oa.tipo === "positiva-corrida"; })[0];
ia = ia.filter(function (oa) { if (!/^positiva/.test(oa.tipo) || oa === ka || !ka || oa.phi !== ka.phi) return true; ka.qtd += oa.qtd; return false; });
ia.forEach(function (oa) { if (!/^positiva/.test(oa.tipo)) return; if (oa !== ka && ka) oa.ganchos = l(c(ka.ganchos)); oa.trecho = [-ba, aa + ba]; oa.comprimentoCm = ja + c(oa.ganchos).reduce(function (pa, qa) { return pa + d(qa.pontaCm, 0); }, 0); });
if (!ia.some(function (oa) { return oa.tipo === "armadura-comprimida"; })) ia.push({ elemento: "viga", tipo: "porta-estribo", nome: "Ferro de cima", phi: k, aco: "CA-50", qtd: 2, comprimentoCm: ja, ganchos: [], trecho: [-ba, aa + ba] });
var la = Math.round(w.comprimentoEstribo(y * 100, z * 100, $, ea, 135)), ma = w.ganchoEstribo(ea, 135);
ia.push({ elemento: "viga", tipo: "estribo", nome: "Estribo", phi: ea, aco: ea <= 5 ? "CA-60" : "CA-50", qtd: ha, comprimentoCm: la, s: fa, zonas: [{ nome: "viga inteira", x0: -ba, len: ga, n: ha }], ganchos: [{ angulo: 135, pontaCm: ma }, { angulo: 135, pontaCm: ma }] });
ia.forEach(function (oa, pa) { oa.id = "N" + (pa + 1); oa.elemento = "viga " + (u.nome || "VC"); oa.totalM = oa.qtd * oa.comprimentoCm / 100; oa.kg = oa.totalM * w.massaLinear(oa.phi); });
var na = R.trechos.positivo.barras;
D.ok = true; D.posicoes = ia; D.d = R.trechos.positivo.d / 100; D.barras = { n: na.n, fi: na.phi, area: na.AsEf, texto: na.n + "φ" + g(na.phi) }; D.estribo = { fi: ea, s: fa / 100, texto: "φ" + g(ea) + " c/" + g(fa), n: ha };
D.aproveitamento = R.aproveitamento; D.governa = R.governa; D.concreto = y * z * D.comprimento; D.forma = (2 * z * D.comprimento) + y * x; D.aco = ia.reduce(function (oa, pa) { return oa + pa.kg; }, 0);
D.v = { nome: u.nome || "VC", b: y * 100, h: z * 100, L: aa, cob: $, larg: { esq: A * 100, dir: A * 100 }, posicoes: ia, entrada: { phiEstribo: ea }, tipoApoio: { esq: "extremo", dir: "extremo" } };
D.arm = q(D.v, aa / 2);
return D;
}
function n(u, v, w) {
var x = null, y, z;
for (y = 0; y < c(v).length; y++) for (z = 0; z < c(w).length; z++) {
var A = l({ a: u.a, t: u.t, gg: u.gg, gq: u.gq, uso: u.uso, fck: u.fck, caa: u.caa, sobAlvenaria: u.sobAlvenaria, fd: u.fd, fdG: u.fdG, nome: u.nome }); A.esforcos = u.esforcos; A.sobreApoio = u.sobreApoio; A.h = v[y]; A.ap = w[z];
A.dist = u.dist.concat([{ a: 0, b: u.a, g: (25 * u.t + d(u.revest, 0) - d(u.gm, 0)) * v[y], q: 0 }]); A.conc = u.conc;
var B = m(A); if (B.ok) return B; x = B;
}
return x || { ok: false, motivo: "não há apoio nem altura para uma viga" };
}
function o(u, v, w) { var x = 0.45 * v; return 0.8 * u * x * w * 1000 * (v - 0.4 * x); }
var p = { "porta-estribo": 1, negativa: 1, "armadura-comprimida": 1, superior: 1 };
function q(u, v) {
var w = b("BimArmadura", "./bimarmadura.js"); if (!w) return ""; var x = [], y = u.b * 10, z = u.h * 10, A = u.cob * 10, B = u.posicoes.filter(function (F) { return F.tipo === "estribo"; }), C = B.length ? B[0].phi : 0, D = y - 2 * (A + C);
function E(F, G) {
var H = [], I = 0; F.forEach(function (N) { I = Math.max(I, N.phi); for (var O = 0; O < N.qtd; O++) H.push(N); }); if (!H.length) return;
var J = Math.max(2, Math.floor((D - I) / (I + 20)) + 1), K = 0;
while (H.length) {
var L = H.splice(0, J), M = A + C + I / 2 + K * (I + 20);
L.forEach(function (N, O) {
var P = L.length > 1 ? -D / 2 + N.phi / 2 + (D - N.phi) * O / (L.length - 1) : 0, Q = G ? z - M : M, R = (N.trecho[0] - v) * 10, S = (N.trecho[1] - v) * 10, T = [[R, Q, P], [S, Q, P]];
c(N.ganchos).forEach(function (U) { var V = (U.pontaCm || 0) * 10 * (G ? -1 : 1); if (U.lado === "esq") T.unshift([R, Q + V, P]); else if (U.lado === "dir") T.push([S, Q + V, P]); });
x.push(w.item(N.phi, G ? "S" : "L", T));
}); K++;
}
}
E(u.posicoes.filter(function (F) { return /^positiva|^inferior/.test(F.tipo); }), false); E(u.posicoes.filter(function (F) { return p[F.tipo]; }), true);
u.posicoes.forEach(function (F) {
if (F.tipo !== "pele") return; var G = Math.max(1, F.qtd / 2), H = (z - 2 * A) / (G + 1);
x.push(w.item(F.phi, "P", [[(F.trecho[0] - v) * 10, A + H, -D / 2 + F.phi / 2], [(F.trecho[1] - v) * 10, A + H, -D / 2 + F.phi / 2]], [[G, 0, H, 0], [2, 0, 0, D - F.phi]]));
});
B.forEach(function (F) { c(F.zonas).forEach(function (G) { var H = G.n > 1 ? G.len * 10 / (G.n - 1) : 0; x.push(w.estribo(F.phi, (G.x0 - v) * 10, y - 2 * A - F.phi, z - 2 * A - F.phi, A + F.phi / 2, 0, [[G.n, H, 0, 0]], (c(F.ganchos)[0] || {}).pontaCm * 10)); }); });
return w.juntar(x);
}
function r(u) {
var v = {}; if (!u) return v; try { v = typeof u === "string" ? JSON.parse(u) : u; } catch (x) { return {}; }
var w = {}; Object.keys(v || {}).forEach(function (x) { var y = v[x]; if (y && d(y.h, 0) >= 0.10 && d(y.ap, 0) >= 0.10) w[x] = { h: e(d(y.h, 0)), ap: e(d(y.ap, 0)), w: e(d(y.w, 0)), arm: String(y.arm || "") }; }); return w;
}
function s(u) { var v = Object.keys(u || {}); return v.length ? JSON.stringify(u) : null; }
var t = { dimensionar: m, propor: n, limiteCanaleta: o, armadura: q, lerEscolhas: r, gravarEscolhas: s };
a.AlvVergaConc = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
