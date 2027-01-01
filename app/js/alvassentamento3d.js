/*RA:1230f1fb532ede8f375584d75137ddde:d02a5ab469a7357938b8bc6c8e6895eb*/
(function (a) {
"use strict";
function b(N, O) { if (N == null || N === "") return O; var P = Number(N); return isFinite(P) ? P : O; }
function c(N) { return Array.isArray(N) ? N : []; }
function d() { return a.AlvUnidades || null; }
function e() { return a.AlvAssentamento || null; }
function f(N, O) { if (a[N]) return a[N]; if (typeof require === "function") { try { return require(O); } catch (P) {} } return null; }
function g() { return a.AlvTipos || null; }
var h = {
ceramico_vedacao: 0xb4613d, ceramico_vedacao_v: 0xb4613d, ceramico_estrutural: 0xa8593a, tijolo_macico: 0xb5683f,
tela: 0xb0127b, concreto: 0x85837e, argamassa: 0xbfb7a8, graute: 0x6f6c66, verga: 0xa7a49d, viga: 0xa7a49d,
concreto_celular: 0xe7e4dc, gesso: 0xf2f0ea, solo_cimento: 0xb9845a, vidro: 0xcfe3e6, cobogo_ceramico: 0xb4613d, cobogo_concreto: 0x9c9a95
};
function i(N) {
var O = N && N.tipoParede; if (!O) return null;
return c(O.camadas).filter(function (P) { return P.face === "nucleo"; })[0] || null;
}
function j(N) {
var O = N && N.tipoParede; if (!O) return false;
if (/^blk-/.test(String(O.id || ""))) return true;
var P = i(N); return !!(P && /^blocok_/.test(String(P.id || "")));
}
function k(N, O) {
if (!N || N.tipo !== "parede" || j(N)) return null;
if (N.tipoParede && N.tipoParede.fech) return null;
if (N.alvFamilia && d() && d().familia(N.alvFamilia)) return String(N.alvFamilia);
var P = N.tipoParede && N.tipoParede.alv;
if (P && P.familia && d() && d().familia(P.familia)) return String(P.familia);
var Q = g(), R = i(N);
if (R && Q && Q.NUCLEOS[R.id]) {
var S = Q.NUCLEOS[R.id];
if (S.alv) return S.alv;
if (S.alvPorFuncao) {
var T = Q.TIPOS[String(N.tipoParede.id || "")], U = N.tipoParede.funcao || (T && T.funcao) || "vedacao";
return S.alvPorFuncao[U] || S.alvPorFuncao.vedacao || null;
}
return null;
}
if (!O) return null;
if (R && R.material && /concreto|drywall|seco/i.test(String(R.material))) return null;
var V = b(R ? R.e : N.espessura, 0);
if (!(V > 0.05)) return null;
return V <= 0.105 ? "cv-8f-9" : (V <= 0.13 ? "cv-8f-11" : (V <= 0.165 ? "cv-9f-14" : (V <= 0.21 ? "cv-9f-19" : null)));
}
function l(N) {
var O = N && N.tipoParede; if (!O) return false;
return !c(O.camadas).some(function (P) { return P.face !== "nucleo"; });
}
function m(N) {
var O = a.ParedeCamadas; if (!O || !O.ehCamadas(N) || N.arco) return null;
var P = O.layout(N), Q = P.camadas[P.nucleo]; if (!Q) return null;
return { wN: (Q.w0 + Q.w1) / 2 * P.sgn, mat3d: Q.mat3d };
}
function n(N, O) {
var P = a.AlvEstrutural;
if (!P && typeof require === "function") { try { P = require("./alvestrutural.js"); } catch (Q) { P = null; } }
return P && P.apoiosDaLaje ? P.apoiosDaLaje(N, O) : [];
}
function o(N, O, P, Q, R, S) {
var T = d(), U = [];
c(N && N.caixas).forEach(function (V) {
if (!V || V.tipo !== "parede") return;
var W = !P && !l(V) && S ? m(V) : null;
if (!P && !l(V) && !W) return;
var X = k(V, P); if (!X) return;
var Y = T.familia(X); if (!Y) return;
var Z = Q(V), _ = R(Z, -Z.L / 2, 0), $ = R(Z, Z.L / 2, 0);
var aa = O[V.id] || {}, ba = aa.aceitos || [];
var ca = T.unidade(Y.pecas.inteiro), da = f("AlvVergaConc", "./alvvergaconc.js"), ea = da && V.graute && V.graute.vergas ? da.lerEscolhas(V.graute.vergas) : {};
var fa = V.tipoParede && V.tipoParede.alv && Number(V.tipoParede.alv.junta) > 0 ? Number(V.tipoParede.alv.junta) / 1000 : null;
U.push({ c: V, f: Z, fam: X, l: ca.l, id: String(V.id), p1: { x: _[0], y: _[1] }, p2: { x: $[0], y: $[1] }, wN: W ? W.wN : 0, soNucleo: W ? W.mat3d : null, junta: fa,
entrada: { id: String(V.id), L: Z.L, H: Z.H, familia: X, ini: { tipo: "livre" }, fim: { tipo: "livre" }, interrupcoes: [], fixas: [],
vaos: ba.map(function (ga) { return { tipo: b(ga.y0, 0) < 0.05 ? "porta" : "janela", x0: b(ga.x0, 0) + Z.L / 2, x1: b(ga.x1, 0) + Z.L / 2, y0: b(ga.y0, 0), y1: b(ga.y1, 0), concreto: ga.id != null && ea[ga.id] ? ea[ga.id] : null }; }),
apoios: Y.funcao === "estrutural" ? n(N, V) : [] } });
});
r(U);
return U;
}
var p = { chaves: [], v: {} };
function q(N) {
function O(T) { return Math.round(T.x * 200) + "_" + Math.round(T.y * 200); }
function P(T) { return N.entrada.vaos.map(function (U) { return [T ? N.entrada.L - U.x1 : U.x0, T ? N.entrada.L - U.x0 : U.x1, U.y0, U.y1].map(function (V) { return Math.round(V * 200); }).join("_"); }).sort().join(","); }
var Q = O(N.p1), R = O(N.p2), S = Q > R;
return [S ? R : Q, S ? Q : R, N.fam, N.junta || "", Math.round(b(N.f.H, 0) * 200), P(S)].join(";");
}
function r(N) {
var O = a.AlvPaginador || (typeof require === "function" ? require("./alvpaginador.js") : null), P = d(), Q = e();
if (!O || N.length < 2) return;
var R = {}, S = false;
var T = N.map(function (Y) {
var Z = P.familia(Y.fam), _ = P.unidade(Z.pecas["amarracao-t"] || Z.pecas.inteiro); R[Y.id] = Y; if (Z.funcao === "estrutural") S = true;
return { id: Y.id, p1: Y.p1, p2: Y.p2, l: Y.l, T: _ ? _.c : 0.39, junta: Y.junta || P.JUNTA, solto: Y.c && Y.c.vinculoSolto ? { p1: !!Y.c.vinculoSolto.a, p2: !!Y.c.vinculoSolto.b } : null,
chave: q(Y), info: { est: Z.funcao === "estrutural", a: P.unidade(Z.pecas.inteiro).a, y0: b(Y.f.y0, 0), H: b(Y.f.H, 0) } };
});
var U = O.nos(T); if (!U.length) return;
var V = a.AlvTela || (typeof require === "function" ? require("./alvtela.js") : null), W = {}; T.forEach(function (Y) { W[Y.id] = Y.info; });
if (V && S) V.marcar(U, function (Y) { return W[Y]; });
U.forEach(function (Y) {
var Z = Y.linhas[0], _ = Y.linhas[1];
Y.v = Y.tipo === "T" ? 1 : (Y.tipo === "L" && String(Z.a.w.id) > String(_.a.w.id) ? 1 : 0);
});
if (!S || !Q || !Q.custo) { O.aplicar(U, R); return; }
var X = N.map(function (Y) { return [Y.id, Y.fam, Y.junta, Y.p1.x.toFixed(4), Y.p1.y.toFixed(4), Y.p2.x.toFixed(4), Y.p2.y.toFixed(4), b(Y.f.y0, 0).toFixed(3), b(Y.f.H, 0).toFixed(3), Y.c && Y.c.vinculoSolto ? (Y.c.vinculoSolto.a ? "a" : "") + (Y.c.vinculoSolto.b ? "b" : "") : "", Y.entrada.vaos.map(function (Z) { return Z.x0.toFixed(4) + "_" + Z.x1.toFixed(4); }).join(",")].join(";"); }).join("|");
if (p.v[X]) { U.forEach(function (Y, Z) { Y.v = p.v[X][Z]; }); O.aplicar(U, R); return; }
O.acertarParidades(U, R, function (Y) { return Q.custo(Y, { junta: R[Y.id].junta }); });
p.v[X] = U.map(function (Y) { return Y.v; }); p.chaves.push(X);
if (p.chaves.length > 12) delete p.v[p.chaves.shift()];
}
function s(N, O, P, Q, R, S, T) {
var U = P + "|" + Math.round(Q * 1000) + "|" + Math.round(R * 1000) + (S ? "|s" : "") + (T ? "|i" : "");
if (O[U]) return O[U];
var V = d(), W = V.unidade(P);
var X = V.geometria(W, { c: Q, a: R, simples: S, inv: T });
var Y = [], Z = [];
function _(aa, ba, ca, da, ea) {
[aa, ba, ca, aa, ca, da].forEach(function (fa) { Y.push(fa[0], fa[1], fa[2]); Z.push(ea[0], ea[1], ea[2]); });
}
X.caixas.forEach(function (aa) {
var ba = aa.x, ca = aa.x + aa.w, da = aa.y, ea = aa.y + aa.h, fa = aa.z, ga = aa.z + aa.d;
_([ba, da, ga], [ca, da, ga], [ca, ea, ga], [ba, ea, ga], [0, 0, 1]);
_([ca, da, fa], [ba, da, fa], [ba, ea, fa], [ca, ea, fa], [0, 0, -1]);
_([ca, da, ga], [ca, da, fa], [ca, ea, fa], [ca, ea, ga], [1, 0, 0]);
_([ba, da, fa], [ba, da, ga], [ba, ea, ga], [ba, ea, fa], [-1, 0, 0]);
_([ba, ea, ga], [ca, ea, ga], [ca, ea, fa], [ba, ea, fa], [0, 1, 0]);
_([ba, da, fa], [ca, da, fa], [ca, da, ga], [ba, da, ga], [0, -1, 0]);
});
var $ = new N.BufferGeometry();
$.setAttribute("position", new N.Float32BufferAttribute(Y, 3));
$.setAttribute("normal", new N.Float32BufferAttribute(Z, 3));
$.userData = { tri: Y.length / 9 };
O[U] = $;
return $;
}
var t = { ligado: false, api: null, grupos: [], cache: {}, escondidas: [], ultimo: null, quadro: 0, resumo: null, mats: null };
function u(N) {
if (t.mats) return t.mats;
var O = {};
Object.keys(h).forEach(function (P) {
O[P] = new N.MeshStandardMaterial({ color: h[P], roughness: P === "graute" ? 0.95 : (P === "vidro" ? 0.15 : 0.88), metalness: 0, transparent: P === "vidro", opacity: P === "vidro" ? 0.55 : 1 });
});
t.mats = O;
if (t.opViga < 1) { O.viga.opacity = t.opViga; O.viga.transparent = true; O.viga.depthWrite = false; }
return O;
}
function v(N) {
Object.keys(t.cache).forEach(function (O) { var P = t.cache[O]; if (N[P.uuid]) return; try { P.dispose(); } catch (Q) {} delete t.cache[O]; });
}
function w() {
t.grupos.forEach(function (N) {
if (N.grupo.parent) N.grupo.parent.remove(N.grupo);
var O = []; N.grupo.traverse(function (P) { if (P.isInstancedMesh) O.push(P); });
O.forEach(function (P) { try { P.dispose(); } catch (Q) {} });
});
t.grupos = [];
t.escondidas.forEach(function (N) { N.visible = !(N.userData && N.userData._p10oculta); if (N.userData) N.userData._alvOculta = false; }); t.escondidas = [];
}
function x(N, O, P) {
var Q = 0.03, R = [], S = { argamassa: [], juntas: [], graute: [] };
c(N).forEach(function (T) {
if (!T.graute && !/canaleta/.test(T.papel)) return;
var U = P.geometria(T.u, { c: T.c, a: T.a }); if (!U || !U.furos.some(function (V) { return V.canal; })) return;
R.push({ p: T, g: U, z: T.lado === -1 ? -1 : 1 });
});
R.sort(function (T, U) { return T.p.y - U.p.y || T.p.x - U.p.x; });
R.forEach(function (T, U) {
var V = T.p, W = R[U + 1], X = W && Math.abs(W.p.y - V.y) < 1e-4 && W.p.x - (V.x + V.c) <= Q ? W.p.x : null;
T.g.furos.forEach(function (Y) {
if (!Y.canal) return;
var Z = T.z * (Y.z + Y.d / 2);
S.graute.push({ x0: V.x, x1: X != null ? Math.max(X, V.x + V.c) : V.x + V.c, y0: V.y + Y.y, y1: V.y + Y.y + Y.h - 0.01, z: Z, d: Y.d });
});
if (X != null && X - (V.x + V.c) > 0.001) T.g.caixas.forEach(function (Y) {
S.juntas.push({ x0: V.x + V.c, x1: X, y0: V.y + Y.y, y1: V.y + Y.y + Y.h, z: T.z * (Y.z + Y.d / 2), d: Y.d });
});
});
c(O).forEach(function (T) {
var U = false, V = false; c(N).forEach(function (_) { if (!(_.y > T.y0 - 1e-4 && _.y < T.y1 - 0.02)) return; if (Math.abs(_.x - T.x0) < 1e-3) U = true; if (Math.abs(_.x + _.c - T.x1) < 1e-3) V = true; });
if (T.x1 - T.x0 > 0.03) T = { x0: T.x0 + (U ? 0.005 : 0), x1: T.x1 - (V ? 0.005 : 0), y0: T.y0, y1: T.y1 };
var W = [];
R.forEach(function (_) {
var $ = _.p; if (!($.y > T.y0 - 1e-4 && $.y < T.y1 - 0.02) || $.x + $.c < T.x0 + 1e-4 || $.x > T.x1 - 1e-4) return;
W.push({ x0: Math.max(T.x0, $.x), x1: Math.min(T.x1, $.x + $.c), y: $.y });
});
W.sort(function (_, $) { return _.x0 - $.x0; });
var X = [];
W.forEach(function (_) { var $ = X[X.length - 1]; if ($ && _.x0 - $.x1 <= Q) { $.x1 = Math.max($.x1, _.x1); $.y = Math.min($.y, _.y); } else X.push({ x0: _.x0, x1: _.x1, y: _.y }); });
var Y = T.x0;
function Z(_, $) { if ($ - _ > 0.001) S.argamassa.push({ x0: _, x1: $, y0: T.y0, y1: T.y1 }); }
X.forEach(function (_) {
Z(Y, _.x0);
if (_.y - T.y0 > 0.001) S.argamassa.push({ x0: _.x0, x1: _.x1, y0: T.y0, y1: _.y });
Y = _.x1;
});
Z(Y, T.x1);
});
return S;
}
function y() {
var N = t.realce; if (!N) return; t.realce = null;
if (N.grupo.parent) N.grupo.parent.remove(N.grupo);
}
function z() { try { return (a.BIM.selecao().uids || []).slice().sort().join("|"); } catch (N) { return ""; } }
function A(N, O) {
y();
var P = t.api, Q = e(); if (!P || !P.THREE || !Q || !a.BimArq || !BimArq.frameDe) return 0;
var R = P.THREE, S = P.S, T = (S && S.modelRoot) || P.scene || (S && S.scene), U = {}, V = {}, W = 0;
c(O).forEach(function (_) { U[String(_)] = 1; });
try { V = P.vaos ? P.vaos(N) : {}; } catch (_) { V = {}; }
var X = t.unit || (t.unit = new R.BoxGeometry(1, 1, 1)), Y = new R.Group(); Y.name = "alv-telas-realce";
var Z = t.matRealce || (t.matRealce = new R.MeshBasicMaterial({ color: h.tela, depthTest: false, depthWrite: false, transparent: true, opacity: 0.9 }));
o(N, V, true, BimArq.frameDe, BimArq.aMundo, false).forEach(function (_) {
if (!U[_.id] || !c(_.entrada.telas).length) return;
var $ = Q.paginar(_.entrada, _.junta ? { junta: _.junta } : null), aa = _.f; if (!$ || !$.ok) return;
c($.telas).forEach(function (ba) {
var ca = (ba.x0 + ba.x1) / 2 - aa.L / 2, da = _.wN || 0, ea = new R.Mesh(X, Z);
ea.position.set(aa.cx + ca * aa.co + da * aa.si, aa.y0 + ba.y, aa.cz - ca * aa.si + da * aa.co); ea.rotation.y = Math.atan2(aa.si, aa.co);
ea.scale.set(Math.max(1e-4, ba.x1 - ba.x0), 0.02, ba.larg); ea.renderOrder = 990; ea.raycast = function () {}; ea.userData = { unitBox: true, alvTela: true };
Y.add(ea); W++;
});
});
if (!W || !T) return 0;
T.add(Y); t.realce = { grupo: Y, sel: z(), n: W };
return W;
}
function B(N) {
var O = t.api; if (!O || !O.THREE) return null;
var P = O.THREE, Q = O.S, R = d(), S = e();
w(); y();
if (!R || !S || !a.BimArq || !BimArq.frameDe) return null;
var T = {};
try { T = O.vaos ? O.vaos(N) : {}; } catch (ea) { T = {}; }
var U = !!(Q && Q._cxMain && Q._cxMain.on); t.corte = U;
var V = o(N, T, t.ligado, BimArq.frameDe, BimArq.aMundo, U);
if (!V.length) { v({}); t.resumo = { paredes: 0, pecas: 0, triangulos: 0 }; return t.resumo; }
var W = u(P), X = t.unit || (t.unit = new P.BoxGeometry(1, 1, 1));
var Y = V.map(function (ea) { return S.paginar(ea.entrada, ea.junta ? { junta: ea.junta } : null); });
var Z = 0, _ = 0;
Y.forEach(function (ea) { if (ea && ea.ok) { Z += ea.triangulos; _ += ea.pecas.length; } });
var $ = Z > S.TETO.triangulosCena || _ > S.TETO.pecasCena;
var aa = (Q && Q.modelRoot) || O.scene || (Q && Q.scene);
var ba = 0, ca = [], da = {};
V.forEach(function (ea, fa) {
var ga = Y[fa]; if (!ga || !ga.ok) { if (ga && ga.motivo) ca.push(ea.id + ": " + ga.motivo); return; }
var ha = ea.f, ia = R.familia(ea.fam);
var ja = ha.co, ka = ha.si;
var la = new P.Matrix4().set(ja, 0, ka, ha.cx, 0, 1, 0, ha.y0, -ka, 0, ja, ha.cz, 0, 0, 0, 1);
var ma = new P.Group(); ma.name = "alv-assentada-" + ea.id; ma.userData = { alvParede: ea.id };
var na = {};
ga.pecas.forEach(function (ra) {
var sa = s(P, t.cache, ra.u, ra.c, ra.a, $, ra.inv);
var ta = sa.uuid; da[ta] = 1;
var ua = ra.lado === -1 ? new P.Matrix4().makeRotationY(Math.PI).setPosition(ra.x + ra.c - ha.L / 2, ra.y, ea.wN || 0) : new P.Matrix4().makeTranslation(ra.x - ha.L / 2, ra.y, ea.wN || 0);
(na[ta] = na[ta] || { geo: sa, grupoCor: R.unidade(ra.u).grupo, ms: [] }).ms.push(ua.premultiply(la));
});
Object.keys(na).forEach(function (ra) {
var sa = na[ra], ta = new P.InstancedMesh(sa.geo, W[sa.grupoCor] || W.ceramico_vedacao, sa.ms.length);
sa.ms.forEach(function (ua, va) { ta.setMatrixAt(va, ua); });
ta.instanceMatrix.needsUpdate = true; ta.raycast = function () {}; ta.userData = { alvPecas: true };
ta.computeBoundingSphere && ta.computeBoundingSphere();
ma.add(ta); ba += sa.geo.userData.tri * sa.ms.length;
});
var oa = ga.espessura - 2 * S.RECUO_JUNTA;
function pa(ra, sa, ta) {
if (!ra.length) return;
var ua = new P.InstancedMesh(X, sa, ra.length);
ra.forEach(function (va, wa) {
var xa = new P.Matrix4().compose(new P.Vector3((va.x0 + va.x1) / 2 - ha.L / 2, (va.y0 + va.y1) / 2, (ea.wN || 0) + (va.z || 0)), new P.Quaternion(), new P.Vector3(Math.max(1e-4, va.x1 - va.x0), Math.max(1e-4, va.y1 - va.y0), va.d || ta));
ua.setMatrixAt(wa, xa.premultiply(la));
});
ua.instanceMatrix.needsUpdate = true; ua.raycast = function () {}; ua.userData = { unitBox: true };
ma.add(ua); ba += 12 * ra.length;
}
var qa = x(ga.pecas, ga.argamassa, R);
pa(qa.argamassa, W.argamassa, oa);
pa(qa.juntas, W.argamassa);
pa(ga.vergas.filter(function (ra) { return ra.modo !== "canaleta" && ra.modo !== "concreto"; }), W.verga, ga.espessura);
pa(ga.vergas.filter(function (ra) { return ra.modo === "concreto"; }), W.viga, ga.espessura);
pa(ga.enchimentos || [], W.verga, ga.espessura);
pa(qa.graute, W.graute);
if ((ga.telas || []).length) { W.tela.depthTest = !t.ligado; W.tela.transparent = !!t.ligado; W.tela.needsUpdate = true; ga.telas.forEach(function (ra) { pa([{ x0: ra.x0, x1: ra.x1, y0: ra.y - 0.002, y1: ra.y + 0.002 }], W.tela, ra.larg); }); }
aa.add(ma);
t.grupos.push({ id: ea.id, grupo: ma, centro: new P.Vector3(ha.cx, ha.y0 + ha.H / 2, ha.cz), raio: Math.max(ha.L, ha.H) / 2, res: ga, soNucleo: ea.soNucleo });
});
v(da);
t.resumo = { paredes: t.grupos.length, pecas: _, triangulos: ba, simples: $, avisos: ca,
porParede: t.grupos.map(function (ea) { return { id: ea.id, familia: ea.res.familia, pecas: ea.res.pecas.length, porPapel: ea.res.porPapel, avisos: ea.res.avisos, triangulos: ea.res.triangulos }; }) };
if ($) ca.push("Cena grande: as peças saem em caixa simples (teto de " + S.TETO.triangulosCena + " triângulos).");
I(true);
return t.resumo;
}
var C = "orcapro:bim:alv:blocos", D = null;
function E() {
if (D == null) { try { D = a.localStorage.getItem(C); } catch (N) {} if (D !== "sempre" && D !== "nunca") D = "estilo"; }
return D;
}
function F() {
var N = E(), O = t.api && t.api.S; if (N !== "estilo") return N === "sempre";
return !(O && O._estiloClaro && O._estiloClaro());
}
function G() { var N = t.api && t.api.S; if (N) N._cenaMudouEm = a.performance ? a.performance.now() : 0; }
var H = null;
function I(N) {
var O = t.api; if (!O || !t.grupos.length) return;
var P = O.S, Q = O.THREE, R = P && P.camera; if (!R) return;
var S = !R.isPerspectiveCamera || (P.planta && P.planta.on) || (P.corteL && P.corteL.on) || !F();
var T = e().TETO.distanciaDetalhe;
H = H || new Q.Vector3();
t.grupos.forEach(function (U) {
H.copy(U.centro); if (P.modelRoot) { P.modelRoot.updateMatrixWorld(); H.applyMatrix4(P.modelRoot.matrixWorld); }
var V = !S && (H.distanceTo(R.position) - U.raio) < T;
var W = !!(t.modos && t.modos[U.id] === "oculta"), X = V && !W;
if (U.grupo.visible !== X || N) {
U.grupo.visible = X;
K(U.id, !V && !W, U.soNucleo);
}
});
J();
}
function J() {
var N = t.api, O = N && N.S; if (!O || !O.modelRoot) return;
var P = {}, Q = false;
t.grupos.forEach(function (R) { if (R.grupo.visible) { P[String(R.id)] = R; Q = true; } });
if (!Q) return;
O.modelRoot.traverse(function (R) {
if (!R.isMesh || !R.visible) return; var S = R.userData || {}, T = S.mid === "edit" ? P[String(S.expressID)] : null;
if (!T || (T.soNucleo && S.pcCamada !== T.soNucleo)) return;
R.visible = false; R.userData._alvOculta = true; if (t.escondidas.indexOf(R) < 0) t.escondidas.push(R);
});
}
function K(N, O, P) {
var Q = t.api, R = Q && Q.S; if (!R || !R.modelRoot) return;
R.modelRoot.traverse(function (S) {
if (!S.isMesh) return; var T = S.userData || {};
if (T.mid === "edit" && String(T.expressID) === String(N) && (!P || T.pcCamada === P)) {
if (!O) { if (S.visible) { S.visible = false; S.userData._alvOculta = true; t.escondidas.push(S); } }
else if (!S.visible && t.escondidas.indexOf(S) >= 0) { S.visible = !(S.userData && S.userData._p10oculta); S.userData._alvOculta = false; t.escondidas.splice(t.escondidas.indexOf(S), 1); }
}
});
}
var L = null;
var M = {
familiaDe: k, ehCrua: l, paredesDoEstado: o, apoiosDaLaje: n, preenchimento: x,
paginacaoDe: function (N, O) {
var P = e(), Q = t.api; if (!P || !d() || !a.BimArq || !BimArq.frameDe) return null;
var R = {};
try { R = Q && Q.vaos ? Q.vaos(N) : {}; } catch (U) { R = {}; }
var S = o(N, R, true, BimArq.frameDe, BimArq.aMundo, false).filter(function (U) { return U.id === String(O); })[0];
if (!S) return null;
var T = P.paginar(S.entrada, S.junta ? { junta: S.junta } : null);
return T && T.ok ? { res: T, familia: S.fam, entrada: S.entrada } : (T || null);
},
realcarTelas: function (N, O) { return A(N || t.ultimo, O); },
telasEmDestaque: function () { return t.realce ? t.realce.n : 0; },
montar3d: function (N) {
t.api = N || null;
try {
if (N && N.S && N.S._tickExtra) N.S._tickExtra.push(function () {
if (t.realce && t.realce.sel !== z()) y();
if (++t.quadro % 15) return;
var O = !!(N.S._cxMain && N.S._cxMain.on);
if (t.ultimo && O !== !!t.corte) { try { B(t.ultimo); } catch (P) {} return; }
I(false);
});
} catch (O) {}
return {
aposRebuild: function (O) {
t.ultimo = O || null;
clearTimeout(L);
L = setTimeout(function () { try { B(t.ultimo); } catch (P) { try { console.warn("[alvenaria assentada]", P); } catch (Q) {} } }, 250);
}
};
},
alternar: function (N) {
t.ligado = N == null ? !t.ligado : !!N;
var O = t.ultimo;
if (!O) { try { var P = a.BIM && BIM.editarEstado ? BIM.editarEstado() : null; O = P && P.estado ? P.estado : null; } catch (R) {} }
var Q = B(O);
return { ligado: t.ligado, resumo: Q };
},
ligado: function () { return t.ligado; },
blocos: function (N) {
if (N === "estilo" || N === "sempre" || N === "nunca") { D = N; try { a.localStorage.setItem(C, N); } catch (O) {} I(true); G(); }
return E();
},
blocosNoEstilo: F,
aoEstilo: function () { I(true); G(); },
redesenhar: function () { return B(t.ultimo); },
resumo: function () { return t.resumo; },
_camera: function (N, O, P) {
var Q = t.api && t.api.S; if (!Q || !Q.camera || !Q.orbit) return false;
var R = t.api.THREE, S = new R.Vector3(N[0], N[1], N[2]), T = new R.Vector3(O[0], O[1], O[2]);
if (Q.modelRoot && !P) { Q.modelRoot.updateMatrixWorld(true); S.applyMatrix4(Q.modelRoot.matrixWorld); T.applyMatrix4(Q.modelRoot.matrixWorld); }
Q.camera.position.copy(S); Q.orbit.target.copy(T); Q.orbit.update(); I(true); return true;
},
_naTela: function (N, O) {
var P = t.api && t.api.S; if (!P || !P.camera) return null;
var Q = t.api.THREE, R = { x0: 9, x1: -9, y0: 9, y1: -9, atras: 0 }, S, T;
P.camera.updateMatrixWorld(true);
for (S = 0; S < 8; S++) {
T = new Q.Vector3(S & 1 ? O[0] : N[0], S & 2 ? O[1] : N[1], S & 4 ? O[2] : N[2]);
if (T.clone().applyMatrix4(P.camera.matrixWorldInverse).z > 0) { R.atras++; continue; }
T.project(P.camera);
R.x0 = Math.min(R.x0, T.x); R.x1 = Math.max(R.x1, T.x); R.y0 = Math.min(R.y0, T.y); R.y1 = Math.max(R.y1, T.y);
}
return R;
},
paraDesenho: function (N) {
var O = [];
t.grupos.forEach(function (Q) { if (Q.grupo && Q.grupo.visible !== false) { O.push([Q.grupo, Q.grupo.visible]); Q.grupo.visible = false; } });
t.escondidas.forEach(function (Q) { if (Q && Q.visible === false && Q.userData && Q.userData._alvOculta === true && !Q.userData._p10oculta) { O.push([Q, false]); Q.visible = true; } });
try { return N(); } finally { for (var P = O.length - 1; P >= 0; P--) O[P][0].visible = O[P][1]; }
},
verFerro: function (N) {
t.opViga = N == null ? 1 : N; if (!t.mats) return;
var O = t.mats.viga, P = t.opViga < 1; if (O.opacity === t.opViga && O.transparent === P) return;
O.opacity = t.opViga; O.transparent = P; O.depthWrite = !P; O.needsUpdate = true;
},
modos: function (N) {
t.modos = N || {};
t.grupos.forEach(function (O) {
var P = t.modos[O.id], Q = P === "transparente" ? 0.22 : P === "fantasma" ? 0.1 : 0;
O.grupo.traverse(function (R) {
if (!R.isMesh) return;
if (R.userData._matCheio) { if (R.material !== R.userData._matCheio && R.material.dispose) R.material.dispose(); R.material = R.userData._matCheio; delete R.userData._matCheio; }
if (!Q || Array.isArray(R.material)) return;
var S = R.material.clone(); S.transparent = true; S.depthWrite = false; S.opacity = Q;
R.userData._matCheio = R.material; R.material = S;
});
});
I(true);
},
paraArquivo: function (N) {
if (!t.grupos.length || E() === "nunca") return N();
t.grupos.forEach(function (O) {
if (t.modos && t.modos[O.id] === "oculta") return;
O.grupo.visible = true; K(O.id, false, O.soNucleo);
});
try { return N(); } finally { I(true); }
},
reocultar: J,
gruposVisiveis: function () { return t.grupos.filter(function (N) { return N.grupo.visible; }).length; },
forcarDetalhe: function (N) { t.grupos.forEach(function (O) { O.grupo.visible = !!N; K(O.id, !N, O.soNucleo); }); }
};
a.AlvAssentamento3D = M;
if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
