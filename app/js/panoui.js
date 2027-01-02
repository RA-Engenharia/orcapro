/*RA:072d1622ba853f2b796469305bdab540:142d3ac84535e8782906ba91190fa8ab*/
(function (a) {
"use strict";
function b() { return a.PanoPeca; } function c() { return a.PanoTecidos; } function d() { return a.TecidoVivo; }
function e() { return a.BIM || null; }
var f = null;
function g(X) { return f && f.S._famPano ? f.S._famPano(X) : null; }
function h(X, Y) { var Z = e(); if (!Z || !Z.instanciaAlterar) return false; return Z.instanciaAlterar(X, { inst: Y }); }
function i() {
try { var X = JSON.parse(a.localStorage.getItem("orcapro:tela:tecido-mao:v1") || "null"); if (X && typeof X.ligado === "boolean") return X.ligado; } catch (Y) {}
return !(a.CONFIG && a.CONFIG.bimRecursos && a.CONFIG.bimRecursos.tecidoMao === false);
}
function j(X) { var Y = null; c().CORES.forEach(function (Z) { if (Z[1] === X) Y = Z[0]; }); return Y; }
var k = ["cortina", "voil", "edredom", "lencol", "travesseiro", "capa", "almofada", "colchao", "faixa", "cabeceira", "box", "tapete", "tapete2", "cupula", "persiana", "cobertura"];
function l(X) { var Y = {}, Z = c().lista(X).map(function (_) { Y[_.id] = 1; return { id: _.id, rotulo: _.nome, grupo: "Mais usados aqui" }; }); ["c", "e", "v"].forEach(function (_) { c().lista(_).forEach(function ($) { if (!Y[$.id]) { Y[$.id] = 1; Z.push({ id: $.id, rotulo: $.nome, grupo: "Outros tecidos" }); } }); }); return Z; }
function m(X) {
var Y = String((X && X.uid) || ""); if (Y.indexOf("edit:") !== 0 || !b() || !c()) return []; var Z = Y.slice(5), _ = g(Z); if (!_) return [];
var $ = [], aa = {}; _.r.papeis.slice().sort(function (ga, ha) { return k.indexOf(ga.papel) - k.indexOf(ha.papel); }).forEach(function (ga) {
if (ga.papel === "colchao" && _.r.por.lencol) return;
var ha = _.r.por[ga.papel], ia = "Pano_" + ga.papel, ja = c().CORES.map(function (la) { return { id: la[1], rotulo: la[0] }; }); aa[ga.papel] = 1; if (!j(ha.cor)) ja.unshift({ id: ha.cor, rotulo: "Cor atual (" + ha.cor + ")" });
function ka(la, ma) { var na = {}; na[ia] = la + "|" + ma; h(Z, na); }
$.push({ id: "pano:t:" + ga.papel, rotulo: ga.nome, tipo: "lista", valor: ha.t, aoMudar: function (la) { ka(la, ha.cor); }, opcoes: l(ga.uso) },
{ id: "pano:c:" + ga.papel, rotulo: ga.nome + ": cor", tipo: "lista", valor: ha.cor, opcoes: ja, aoMudar: function (la) { ka(ha.t, la); } }, { id: "pano:o:" + ga.papel, rotulo: ga.nome + ": outra cor", tipo: "cor", valor: ha.cor, aoMudar: function (la) { ka(ha.t, la); } });
});
if (!$.length) return [];
var ba = [], ca = i(); if (_.r.cama && !ca) ba.push({ id: "pano:arruma", rotulo: "Cama feita", tipo: "botao", rotuloBotao: "Esticar e arrumar", fn: function () { w(Z); } });
else if (_.r.cama) ba.push({ id: "pano:puxar", rotulo: "Mexer com a mão", tipo: "botao", rotuloBotao: f && f.id === Z ? "Parar de puxar" : "Puxar o tecido", fn: function () { if (f.id === Z) K(); else J(Z); } },
{ id: "pano:bagunca", rotulo: "Deixar usada", tipo: "botao", rotuloBotao: "Bagunçar", fn: function () { v(Z); } }, { id: "pano:arruma", rotulo: "Cama feita", tipo: "botao", rotuloBotao: "Esticar e arrumar", fn: function () { w(Z); } });
else if (aa.cortina) { var da = aa.voil ? [["cortina", "Cortina da frente"], ["voil", "Voil de trás"]] : [["cortina", "Cortina"]], ea = +((_.fi.inst || {}).Vento || 0), fa = [[0, "Desligado"], [1.5, "Aragem (1,5 m/s)"], [3, "Brisa leve (3 m/s)"], [5, "Brisa fraca (5 m/s)"], [7, "Brisa moderada (7 m/s)"], [10, "Brisa forte (10 m/s)"]];
da.forEach(function (ga) { ba.push({ id: "pano:abre:" + ga[0], rotulo: ga[1], tipo: "botao", rotuloBotao: "Abrir", fn: function () { H(Z, ga[0], 1); } }, { id: "pano:fecha:" + ga[0], rotulo: ga[1], tipo: "botao", rotuloBotao: "Fechar", fn: function () { H(Z, ga[0], 0); } }); });
if (!fa.some(function (ga) { return ga[0] === ea; })) fa.push([ea, String(ea).replace(".", ",") + " m/s"]);
ba.push({ id: "pano:vento", rotulo: "Vento lá fora", tipo: "lista", valor: String(ea), opcoes: fa.map(function (ga) { return { id: String(ga[0]), rotulo: ga[1] }; }), aoMudar: function (ga) { h(Z, { Vento: +ga }); } });
ba.push({ id: "pano:puxar", rotulo: "Mexer com a mão", tipo: "botao", rotuloBotao: f && f.id === Z ? "Parar de puxar" : "Puxar a cortina", fn: function () { if (f.id === Z) K(); else J(Z); } }); }
return [{ nome: "Tecido", topo: true, params: ba.concat($) }];
}
function n(X, Y) { var Z = []; f.S.modelos.forEach(function (_) { if (String(_.mid) !== "edit") return; _.grupo.children.forEach(function ($) { if ($.isMesh && String($.userData.expressID) === String(X) && (!Y || $.userData.pano === Y)) Z.push($); }); }); return Z; }
function o(X) { if (f && f.S._hint) f.S._hint(X); }
function p() { var X = f.S; if (X.selected) { if (X.prevMat) X.selected.material = X.prevMat; X.selected = null; X.prevMat = null; if (X._contornoSelecao) X._contornoSelecao(null); } }
function q(X) {
if (!X.userData._panoG) { var Y = X.geometry, Z = new f.THREE.BufferGeometry(), _; for (_ in Y.attributes) Z.setAttribute(_, new f.THREE.BufferAttribute(new Y.attributes[_].array.constructor(Y.attributes[_].array), Y.attributes[_].itemSize)); if (Y.index) Z.setIndex(Y.index.clone()); X.userData._panoG = Z; X.userData.famLod = null; X.geometry = Z; }
X.userData._solta = true; return X.userData._panoG;
}
function r(X, Y, Z) { var _ = Y.v, $ = X.attributes.hidEsc; if ($) { var aa = b().sulco(_, Y.f, Z); if (aa.length === $.array.length) { $.array.set(aa); $.needsUpdate = true; } } var ba = X.attributes.position; if (ba.array.length !== _.length) return false; ba.array.set(_); ba.needsUpdate = true; X.computeVertexNormals(); X.attributes.normal.needsUpdate = true; X.computeBoundingSphere(); X.boundingBox = null; return true; }
function s(X) {
var Y = X.r.cama.c, Z = [{ x: 0, y: Y.topo / 2, z: Y.zf / 2, a: Y.hw, h: Y.topo / 2, b: Y.zf / 2, r: Math.min(0.06, Y.topo / 3) }], _ = b().caixaDe;
X.av.solidos.forEach(function (aa) { if (!aa.v || !aa.v.length) return; var ba = b().papelDe(aa), ca = _(aa.v), da = 0.004; if (ba === "edredom" || ba === "lencol" || ba === "colchao" || ba === "travesseiro") return;
if (ba === "cabeceira" || ca[4] > Y.topo + 0.15) { if (ca[5] < Y.z0) Z.push($(ca, da)); return; } if (ca[4] - ca[1] > 0.1 && ca[4] <= Y.topo + 0.02) Z.push($(ca, da)); });
function $(aa, ba) { return { x: (aa[0] + aa[3]) / 2, y: (aa[1] + aa[4]) / 2, z: (aa[2] + aa[5]) / 2, a: (aa[3] - aa[0]) / 2 + ba, h: (aa[4] - aa[1]) / 2, b: (aa[5] - aa[2]) / 2 + ba, r: 0.012 }; }
return Z;
}
function t(X) {
var Y = g(X); if (!Y || !Y.r.cama) return null; var Z = Y.r.cama, _ = c().comManta(c().obter(Y.r.por.edredom.t).fis);
var $ = d().cria(Z.g, Z.x, _, { chao: 0, atrito: 1.2, grossura: 0.02, corpos: s(Y), sub: 8 }).vinca(c().obter(Y.r.por.edredom.t).amas, 7), aa = { id: X, tipo: "cama", t: $, q: Z, edr: n(X, "edredom"), len: n(X, "lencol"), parado: 0, n: 0 };
aa.edr.concat(aa.len).forEach(q); aa.desenha = function () { aa.edr.forEach(function (ba) { r(ba.userData._panoG, b().enche(Z.g, $.x, { grossura: b().GROSSO }), "edredom"); }); aa.len.forEach(function (ba) { r(ba.userData._panoG, b().dobraLencol(Z.g, $.x, { grossura: b().GROSSO, faixa: 0.27, x0: Z.x0 }), "lencol"); }); };
aa.fim = function () { var ba = true, ca; for (ca = 0; ca < $.x.length && ba; ca++) ba = isFinite($.x[ca]); if (!ba) { o("O tecido não coube aí: voltei à forma de antes."); h(X, { Pano_forma_edredom: Y.fi.inst && Y.fi.inst.Pano_forma_edredom || "" }); return; } h(X, { Pano_forma_edredom: d().guardaLeve($.x, Z.g.nu, Z.g.nv), Pano_medida_edredom: b().medida(Z.c) }); };
return aa;
}
var u = Date.now() % 8;
function v(X) {
if (!i()) return; var Y = t(X); if (!Y) return; M(); f.sim = Y; Y.roteiro = b().roteiroBagunca(Y.q.g, Y.t, b().SEMENTES[u++ % b().SEMENTES.length]);
o("Bagunçando a cama…");
}
function w(X) {
var Y = t(X); if (!Y) return; M(); f.sim = Y; var Z = 0, _ = Y.q.x0, $ = Y.t.x, aa = $.slice ? $.slice() : new Float64Array($);
Y.direto = function () { Z++; var ba = Math.min(1, Z / 28), ca, da = ba * ba * (3 - 2 * ba), ea = Math.sin(ba * 3.14) * 0.05; for (ca = 0; ca < $.length; ca++) $[ca] = aa[ca] + (_[ca] - aa[ca]) * da + (ca % 3 === 1 ? ea : 0); return ba < 1; };
Y.fim = function () { h(X, { Pano_forma_edredom: "", Pano_medida_edredom: "" }); o("Cama arrumada."); };
}
function x() { return a.CortinaViva; }
function y(X) {
var Y = X.inst || {}, Z = Math.max(0, Math.min(20, +(Y.Vento == null ? X.val.Vento : Y.Vento) || 0)), _ = String((Y.Janela == null ? X.val.Janela : Y.Janela) || "auto").toLowerCase(); if (!Z) return 0;
return Z * (/^aberta/.test(_) ? 1 : /^fechada/.test(_) ? 0 : f.S._janelaAtras ? Math.max(0, Math.min(1, +f.S._janelaAtras(X.id) || 0)) : 0);
}
function z(X, Y) {
var Z = g(X); if (!Z || !x()) return null; var _ = Z.av.valores || {}, $ = Z.fi.inst || {}, aa = {}, ba = {}, ca = [], da = +_.Folha_fechada || 1, ea = +_.Franzimento || 2;
Z.av.solidos.forEach(function (ga) { var ha = b().ladoDe(ga); if (ha && ha.pano && ga.v) ba[ha.camada + ha.lado] = b().caixaDe(ga.v); }); if (!Object.keys(ba).length) return null;
var fa = { folha: $.Aberto ? null : x().le($.Pano_trilho, Math.max(0, Math.min(1, +$.Abertura || 0))), voil: x().le($.Pano_trilho_voil, Math.max(0, Math.min(1, +$.Abertura_voil || 0))) };
Object.keys(ba).forEach(function (ga) {
var ha = ga.slice(0, 4) === "voil", ia = ga.slice(-1), ja = ba[ga], ka = Z.r.por[ha ? "voil" : "cortina"], la = c().obter(ka.t), ma = Math.round(+_[ha ? "Voil_pregas" : "Pregas"] || 8), na = fa[ha ? "voil" : "folha"], oa = na && na[ia], pa = oa ? oa[oa.length - 1] : ja[3] - ja[0];
var qa = x().folha({ n: oa ? oa.length - 1 : ma, fechada: da, min: da * (+_.Recolhida || 0.24) * (ha ? 0.8 : 1), larg: pa, H: ja[4] - ja[1], gsm: la.fis.gsm, op: la.op, franz: ha ? 2 : ea, p: oa }); qa.de = qa.p.slice(); qa.caixa = ja; qa.zc = (ja[2] + ja[5]) / 2; qa.topo = ja[4]; qa.s = ia === "e" ? 1 : -1; qa.x0 = qa.s > 0 ? ja[0] : ja[3];
var ra = Y && Y.F[ga]; if (ra && ra.n === qa.n) { ["bx", "ux", "bz", "uz", "cz", "wz"].forEach(function (sa) { qa[sa] = ra[sa]; }); if (ra.cmd != null) qa.cmd = ra.cmd; } aa[ga] = qa;
});
n(X).forEach(function (ga) { var ha = b().ladoDe({ id: ga.userData.famSolido || "" }), ia = ha && aa[ha.camada + ha.lado]; if (!ia) return; q(ga); ca.push({ m: ga, f: ia, v: new Float32Array(ga.geometry.attributes.position.array), L: { x0: ia.x0, s: ia.s, zc: ia.zc, topo: ia.topo, pano: ha.pano, por: ha.por } }); });
if (!ca.length) return null;
return (f.cort[X] = { id: X, inst: $, val: _, F: aa, ms: ca, t: Y ? Y.t : 0, mudou: Y ? Y.mudou : null, visita: Y ? Y.visita : 0, mao: Y ? Y.mao : null, sem: 0 });
}
function A(X) {
X.ms.forEach(function (Y) { var Z = Y.m.userData._panoG, _ = Z.attributes.position; x().posa(Y.f, Y.f.de, Y.v, _.array, Y.L); _.needsUpdate = true; if (Y.L.pano) { Z.computeVertexNormals(); Z.attributes.normal.needsUpdate = true; } Z.boundingSphere = null; Z.boundingBox = null; });
}
function B(X) {
if (!X.mudou) return false; var Y = {}; ["folha", "voil"].forEach(function (Z) { if (!X.mudou[Z]) return; var _ = {}, $ = 0, aa = 0; ["e", "d"].forEach(function (ca) { var da = X.F[Z + ca]; if (da) { _[ca] = da; $ += da.abertura(); aa++; } }); var ba = Math.round($ / aa * 1000) / 1000; Y[Z === "voil" ? "Abertura_voil" : "Abertura"] = ba; if (Z === "folha") Y.Aberto = false; Y[Z === "voil" ? "Pano_trilho_voil" : "Pano_trilho"] = x().escreve(ba, _); });
X.mudou = null; return h(X.id, Y);
}
function C(X, Y) {
if (n(X.id).indexOf(X.ms[0].m) < 0) { var Z = z(X.id, X); if (!Z) { delete f.cort[X.id]; return; } X = Z; }
if (D(X)) return;
X.t += Y; var _ = y(X), $ = _ > 0 || !!X.mao; ["voil", "folha"].forEach(function (aa) { ["e", "d"].forEach(function (ba) {
var ca = X.F[aa + ba]; if (!ca) return; var da = X.mao && X.mao.f === ca ? X.mao : null, ea = { vento: _, t: X.t, mao: da }; if (ca.cmd != null && !da) { ea.larg = ca.cmd; ea.segue = ca.segue; if (Math.abs(ca.larg - ca.cmd) < 1e-3) { ca.arrasta(ca.n, ca.cmd); ca.cmd = null; } else $ = true; } if (ca.passo(Y, ea)) $ = true;
}); });
["e", "d"].forEach(function (aa) { if (X.F["folha" + aa] && X.F["voil" + aa]) x().encosta(X.F["folha" + aa], X.F["voil" + aa]); });
A(X); X.sem = $ ? 0 : X.sem + 1;
if (!X.mao && X.mudou && !G(X) && (X.sem > 2 || _ > 0)) B(X); else if (X.sem > 2) { if (!X.visita) delete f.cort[X.id]; Object.keys(X.F).forEach(function (aa) { var ba = X.F[aa]; [ba.bx, ba.bz, ba.cz].forEach(function (ca) { ca.fill(0); }); }); A(X); }
}
function D(X) { return !!(X.visita && X.sem > 2 && !X.mao && !G(X) && !(y(X) > 0)); }
function E(X, Y) {
var Z = Y.inst || {}, _ = y(Y) > 0 ? Math.min(20, +(Z.Vento == null ? Y.val.Vento : Z.Vento)) : 0;
n(X).forEach(function ($) { if ($.userData.pano !== "cortina" && $.userData.pano !== "voil") return; if (_) $.userData.tecidoVento = { intensidade: _ }; else delete $.userData.tecidoVento; });
if ((f.marca[X] || 0) === _) return; f.marca[X] = _; try { if (a.BimTwinmotion && a.BimTwinmotion.aoReconstruir) a.BimTwinmotion.aoReconstruir(); } catch ($) {}
}
function F(X) {
var Y = (X && X.userData) || {}, Z = Y.expressID, _ = f && Y.tecidoVento ? g(Z) : null, $ = _ && _.r.solidos.filter(function (ha) { return String(ha.id) === String(Y.famSolido); })[0]; if (!$ || !$.v) return null;
var aa = f.cort[Z], ba = aa && aa.ms.filter(function (ha) { return ha.m === X; })[0], ca = Math.round(+(_.av.valores || {})[Y.pano === "voil" ? "Voil_pregas" : "Pregas"] || 8), da = $.v;
if (ba) { var ea = new Float64Array(ba.f.n + 1); da = x().posa({ n: ba.f.n, p: ba.f.p, H: ba.f.H, pano: ba.f.pano, bx: ea, bz: ea, cz: ea }, ba.f.de, $.v, $.v.slice(), ba.L); }
var fa = b().malhaVento({ v: da, f: $.f, uvm: $.uvm }, ca); if (!fa) return null; var ga = new f.THREE.BufferGeometry();
ga.setAttribute("position", new f.THREE.Float32BufferAttribute(fa.v, 3)); if (X.geometry.attributes.uv) ga.setAttribute("uv", new f.THREE.Float32BufferAttribute(fa.uvm, 2)); ga.setIndex(fa.f); ga.computeVertexNormals(); return ga;
}
function G(X) { return Object.keys(X.F).some(function (Y) { return X.F[Y].cmd != null; }); }
function H(X, Y, Z, _, $) {
if (!f) return false; $ = $ || {}; var aa = f.cort[X] || z(X); if (!aa) return false; var ba = false; aa.sem = 0; if ($.semGravar) aa.visita = 1; else aa.mudou = aa.mudou || {};
Object.keys(aa.F).forEach(function (ca) { var da = ca.slice(0, 4) === "voil"; if (Y === "voil" && !da || Y === "cortina" && da || _ && ca.slice(-1) !== _) return; var ea = aa.F[ca]; ea.cmd = ea.fechada + (ea.min - ea.fechada) * Math.max(0, Math.min(1, +Z || 0)); ea.segue = !!$.segue; if (!$.semGravar) aa.mudou[da ? "voil" : "folha"] = 1; if (ba === false) ba = ea.larg; }); return ba;
}
function I() {
Object.keys(f.cort).forEach(function (Y) { E(Y, f.cort[Y]); });
var X = {}; f.S.modelos.forEach(function (Y) { if (String(Y.mid) !== "edit") return; Y.grupo.children.forEach(function (Z) { var _ = Z.userData && Z.userData.expressID; if (!Z.isMesh || (Z.userData.pano !== "cortina" && Z.userData.pano !== "voil") || X[_] || f.cort[_]) return; X[_] = 1; var $ = f.semVento[_]; if ($ === Z.uuid) return;
var aa = g(_); if (!aa) return; var ba = aa.fi.inst || {}, ca = { id: _, inst: ba, val: aa.av.valores || {} }; if (!(+(ba.Vento == null ? ca.val.Vento : ba.Vento) > 0)) { f.semVento[_] = Z.uuid; E(_, ca); return; } E(_, ca); if (y(ca) > 0) z(_); }); });
}
function J(X) { if (!f) return false; var Y = g(X); if (!Y || (Y.r.cama && !i())) return false; M(); p(); f.id = X; f.semVento = {}; f.cv.style.cursor = "grab"; o(Y.r.cama ? "Segure o edredom e arraste. Solte para ele cair. Esc termina." : "Segure a cortina e arraste para abrir ou fechar. Esc termina."); L(); return true; }
function K() { if (!f) return; M(); f.id = null; f.mao = null; f.cv.style.cursor = ""; o("Tecido solto: o clique volta a selecionar."); L(); }
function L() { try { if (a.BimPropsUI && a.BimPropsUI.aoMudarModelo) a.BimPropsUI.aoMudarModelo(); } catch (X) {} }
function M() { if (f && f.mao && f.mao.C && f.cort[f.mao.C]) { f.cort[f.mao.C].mao = null; f.mao = null; } if (f && f.sim) { var X = f.sim; f.sim = null; f.mao = null; if (X.t && X.t.mao) X.t.solta(); X.fim(); } }
function N(X) { var Y = f.cv.getBoundingClientRect(); f.nd.set(((X.clientX - Y.left) / Y.width) * 2 - 1, -((X.clientY - Y.top) / Y.height) * 2 + 1); f.rc.setFromCamera(f.nd, f.S.camera); return f.rc; }
function O(X) { var Y = n(f.id).filter(function (_) { return _.userData.pano === "edredom" || _.userData.pano === "lencol" || _.userData.pano === "cortina" || _.userData.pano === "voil"; }), Z = N(X).intersectObjects(Y, false); return Z[0] || null; }
function P(X) { var Y = new f.THREE.Vector3(); return N(X).ray.intersectPlane(f.mao.plano, Y) ? Y : null; }
function Q(X) {
if (!f.id || X.button !== 0 || X.target !== f.cv) return; var Y = O(X); if (!Y) return; X.stopImmediatePropagation(); X.preventDefault(); M();
var Z = f.THREE, _ = Y.object.matrixWorld.clone().invert(), $ = new Z.Vector3(), aa = Y.point.clone().applyMatrix4(_), ba, ca, da, ea = 1e9; f.S.camera.getWorldDirection($);
f.mao = { pid: X.pointerId, inv: _, plano: new Z.Plane().setFromNormalAndCoplanarPoint($, Y.point), p0: aa };
if (Y.object.userData.pano === "cortina" || Y.object.userData.pano === "voil") {
var fa = f.cort[f.id] || z(f.id), ga = b().ladoDe({ id: Y.object.userData.famSolido || "" }), ha = fa && ga && fa.F[ga.camada + ga.lado]; if (!ha) { f.mao = null; return; }
var ia = (aa.x - ha.x0) * ha.s, ja = Math.max(0.05, Math.min(1, (ha.topo - aa.y) / ha.H)), X = ja * (0.45 + 0.55 * ja), ka = 1e9; for (ca = 1, da = 1; ca <= ha.n; ca++) if (Math.abs(ha.p[ca] + ha.bx[ca] * X - ia) < ka) { ka = Math.abs(ha.p[ca] + ha.bx[ca] * X - ia); da = ca; }
f.mao.dif = ha.p[da] + ha.bx[da] * X - ia; ha.cmd = null; fa.mao = { f: ha, k: da, y: ja, d: ia + f.mao.dif, z: ha.bz[da] * X, z0: ha.bz[da] * X }; fa.mudou = fa.mudou || {}; fa.mudou[ga.camada] = 1; f.mao.C = fa.id;
}
else { ba = t(f.id); if (!ba) { f.mao = null; return; } f.sim = ba; var la = ba.t.x; for (ca = da = 0; ca < la.length; ca += 3) { var ma = Math.pow(la[ca] - aa.x, 2) + Math.pow(la[ca + 1] - aa.y, 2) + Math.pow(la[ca + 2] - aa.z, 2); if (ma < ea) { ea = ma; da = ca / 3; } } ba.t.pega(da, 0.13); f.mao.c = ba.t.mao.c.slice(); }
try { f.cv.setPointerCapture(X.pointerId); } catch (na) {} f.cv.style.cursor = "grabbing";
}
function R(X) {
if (!f.id) return; var Y = f.mao; if (!Y || Y.pid !== X.pointerId || (!f.sim && !Y.C)) return; X.stopImmediatePropagation(); var Z = P(X); if (!Z) return; Z.applyMatrix4(Y.inv);
if (Y.C) { var _ = f.cort[Y.C] && f.cort[Y.C].mao; if (_) { _.d = (Z.x - _.f.x0) * _.f.s + Y.dif; _.z = Math.max(-0.05, _.z0 + Z.z - Y.p0.z); } } else if (f.sim.t.mao) f.sim.t.leva(Y.c[0] + Z.x - Y.p0.x, Y.c[1] + Z.y - Y.p0.y, Y.c[2] + Z.z - Y.p0.z);
}
function S(X) { var Y = f.mao; if (!f.id || !Y || Y.pid !== X.pointerId) return; X.stopImmediatePropagation(); f.mao = null; if (Y.C && f.cort[Y.C]) f.cort[Y.C].mao = null; if (f.sim && f.sim.t) f.sim.t.solta(); f.cv.style.cursor = "grab"; if (f.sim) f.sim.n = 0; }
function T(X) { if (f.id && X.key === "Escape") { X.stopImmediatePropagation(); K(); } }
function U(X) {
if (f && f.S.alive && x()) { var Y = Math.max(0.004, Math.min(0.12, +X || 1 / 60)), Z; if (!(f.nq++ % 30)) I(); for (Z in f.cort) C(f.cort[Z], Y); }
var _ = f && f.sim; if (!_) return; if (!f.S.alive) { f.sim = null; return; } var $;
if (_.direto) { $ = _.direto(); _.desenha(); } else { var aa = _.roteiro ? _.roteiro() : false; _.t.quadro(); _.desenha(); if (aa) _.n = 0; $ = aa || _.t.energia() > 4e-4 || _.n < 12; }
_.n++; if (!f.mao && (!$ || _.n > 150)) M();
}
function V(X, Y) {
if (f && f.dispor) f.dispor(); if (!X || !X.renderer) return null; var Z = X.renderer.domElement, _ = Z.parentNode || Z;
f = { S: X, THREE: Y, cv: Z, id: null, sim: null, mao: null, cort: {}, semVento: {}, marca: {}, nq: 0, rc: new Y.Raycaster(), nd: new Y.Vector2() }; f.rc.layers.enableAll();
_.addEventListener("pointerdown", Q, true); _.addEventListener("pointermove", R, true); _.addEventListener("pointerup", S, true); _.addEventListener("pointercancel", S, true); a.addEventListener("keydown", T, true); X._tickExtra.push(U);
f.dispor = function () { _.removeEventListener("pointerdown", Q, true); _.removeEventListener("pointermove", R, true); _.removeEventListener("pointerup", S, true); _.removeEventListener("pointercancel", S, true); a.removeEventListener("keydown", T, true); var $ = X._tickExtra.indexOf(U); if ($ >= 0) X._tickExtra.splice($, 1); f = null; };
return { dispor: f.dispor };
}
var W = { maoLigada: i, correr: H, malhaVento: F, _malhas: n, secoes: m, instalar: V, iniciar: J, parar: K, baguncar: v, arrumar: w, estado: function () { return f ? { id: f.id, mexendo: !!f.sim || Object.keys(f.cort).some(function (X) { var Y = f.cort[X]; return !D(Y) && !!(Y.mao || Y.mudou || !(y(Y) > 0)); }), mao: !!f.mao, vento: Object.keys(f.cort).some(function (X) { return !D(f.cort[X]); }) } : null; } };
a.PanoUI = W;
if (typeof module !== "undefined" && module.exports) module.exports = W;
})(typeof window !== "undefined" ? window : this);
