/*RA:045dc82ef16c95e80ebd191178080f90:960e3943573bafe65cd2e2f5f460d1f5*/
(function (a) {
"use strict";
var b = a.document, c = "./img/ferramao/";
var d = 180;
var e = [30, 120, 280, 600];
var f = null, g = { n: 0, soma: 0, max: 0, ult: [] };
function h() { return a.Ferramao; }
function i() { return a.FerramaoUI; }
function j(Y) { return ((a.FerramaoAtlas || {}).obra || {})[Y] || null; }
function k() { return a.performance && performance.now ? performance.now() : +new Date(); }
function l() { try { return !!(a.matchMedia && a.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (Y) { return false; } }
function m() { return i()._p(); }
function n(Y, Z) { var _ = b.createElement("div"); _.style.cssText = Y; for (var $ in Z || {}) if (Z.hasOwnProperty($)) _.setAttribute($, Z[$]); return _; }
function o() {
var Y = f.S, Z = Y.edit || {}, _ = {}, $ = a.BimAnot2DUI, aa = a.BimFolhaUI, ba = Y.medir;
_.anot = $ && $._f ? $._f.cmd : null;
_.folha = aa && aa._ferr ? aa._ferr.qual : null;
if (ba && ba.on) return _;
_.ang = !!(Y.ang && Y.ang.on);
_.corte = !_.ang && !(Y.area && Y.area.on) && !!(Y._medidaAtiva && Y._medidaAtiva());
_.sub = Z.on ? Z.sub || null : null;
if (_.sub === "inst") { var ca = (a.BimInstUI || {}).cfg, da = (a.BimInst || {}).SISTEMAS || {}; _.inst = ca ? { ferramenta: ca.ferramenta, grupo: (da[ca.sistema] || {}).grupo } : null; }
if (_.sub === "cota3d" && Y._cot && Y._cot.estado) _.cota3d = (Y._cot.estado() || {}).modo;
return _;
}
function p(Y, Z) {
if (Z.tipo === "folha") return { folha: Y.folha };
if (Z.tipo === "3d") return { ang: Y.ang, corte: Y.corte, sub: Y.sub, inst: Y.inst, cota3d: Y.cota3d };
if (Y.anot) return { anot: Y.anot };
if (Z.planta || !Y.sub) return { sub: Y.sub, inst: Y.inst };
var _ = a.BimVistaModelar; return Y.sub === "inst" || (_ && _.ocupado && _.ocupado(Z.id, Y.sub)) ? { sub: Y.sub, inst: Y.inst } : {};
}
function q(Y) { var Z = m(), _ = h(); return !!(_.naMao({ folha: Y.folha }, Z) || _.naMao({ anot: Y.anot }, Z) || _.naMao({ ang: Y.ang, corte: Y.corte, sub: Y.sub, inst: Y.inst, cota3d: Y.cota3d }, Z)); }
function r(Y) {
if (!Y || !Y.closest) return null;
var Z = f.S, _; if (Y === (Z._cvVivo || Z.renderer.domElement)) return { tipo: "3d", host: Z.host, ref: Y };
if (Y.closest("button,input,select,textarea,label,a")) return null;
if ((_ = Y.closest(".d2-vista-tela"))) { var $ = t(_); return { tipo: "2d", host: _, ref: _, id: $.id, planta: $.planta, peca: i()._tinta(Y) }; }
if ((_ = Y.closest(".pv-tela"))) { var aa = Y.closest(".pv-papel"); if (!aa && f.tocando && f.v && f.v.ref === _) return f.v; return aa && _.parentNode ? { tipo: "folha", host: _.parentNode, ref: _, peca: s(Y, aa) } : null; }
return null;
}
function s(Y, Z) { return Y.ownerSVGElement ? i()._tinta(Y) : !(Y === Z || Y.classList.contains("folha") || Y.hasAttribute("data-pv-bloco") || /^svg$/i.test(Y.tagName)); }
function t(Y) {
if (f.pl && f.pl.h === Y) return f.pl;
var Z = a.Bim2D, _ = Z && Z._cache || {}, $ = { h: Y, id: null, planta: false }; for (var aa in _) if (_.hasOwnProperty(aa) && _[aa] && _[aa].tela && (_[aa].tela === Y || Y.contains(_[aa].tela) || _[aa].tela.contains(Y))) { var ba = Z.def && Z.def(aa); $.id = aa; $.planta = !!(ba && ba.tipo === "planta"); break; }
return (f.pl = $);
}
function u(Y) {
if (!f.camada) {
f.camada = n("position:absolute;pointer-events:none;z-index:4;overflow:hidden;contain:strict", { "data-bim": "ferramao-geral", "aria-hidden": "true" });
f.fx = n("position:absolute;left:0;top:0;pointer-events:none", { "data-fm": "efeito" });
f.mao = n("position:absolute;left:0;top:0;pointer-events:none;will-change:transform,opacity;opacity:0", { "data-fm": "mao" });
f.foto = n("position:absolute;left:0;top:0;pointer-events:none;background-repeat:no-repeat", { "data-fm": "foto" });
f.mao.appendChild(f.foto); f.camada.appendChild(f.fx); f.camada.appendChild(f.mao);
}
if (f.camada.parentNode !== Y.host || f.ref !== Y.ref) { Y.host.appendChild(f.camada); f.ref = Y.ref; f.lado = null; v(Y); }
}
function v(Y) {
var Z = Y.host.getBoundingClientRect(), _ = Y.ref.getBoundingClientRect(), $ = f.camada.style;
f.x0 = _.left; f.y0 = _.top; f.w = Y.ref.clientWidth || Math.round(_.width); f.h = Y.ref.clientHeight || Math.round(_.height);
$.left = (_.left - Z.left - (Y.host.clientLeft || 0)) + "px"; $.top = (_.top - Z.top - (Y.host.clientTop || 0)) + "px"; $.width = f.w + "px"; $.height = f.h + "px";
}
function w() { if (f.ouve) return; f.ouve = true; var Y = { passive: true, capture: true }; b.addEventListener("pointermove", C, Y); b.addEventListener("pointerdown", I, Y); b.addEventListener("pointerup", J, Y); b.addEventListener("pointercancel", E, Y); b.documentElement.addEventListener("pointerleave", E, { passive: true }); a.addEventListener("resize", y); }
function x() { if (!f.ouve) return; f.ouve = false; var Y = { capture: true }; b.removeEventListener("pointermove", C, Y); b.removeEventListener("pointerdown", I, Y); b.removeEventListener("pointerup", J, Y); b.removeEventListener("pointercancel", E, Y); b.documentElement.removeEventListener("pointerleave", E); a.removeEventListener("resize", y); }
function y() { if (f.v && f.camada && f.camada.parentNode) { v(f.v); O(); } }
function z() {
if (!f || !h() || !i()) return;
if (q(o())) { w(); if (f.dentro && f.v) D(f.v); return; }
A();
}
function A() {
clearTimeout(f.tf); if (f.id && (f.confere || k() < f.segura)) { f.tf = setTimeout(z, f.confere ? 60 : f.segura - k() + 10); return; }
x(); B(); if (f.camada && f.camada.parentNode) f.camada.parentNode.removeChild(f.camada); f.v = f.ref = null; f.id = null; f.sn = null; f.dentro = false; clearTimeout(f.tm); clearTimeout(f.ts); f.ts = 0;
}
function B() { f.vis = false; f.alfa = 0; if (f.mao) f.mao.style.opacity = "0"; if (f.fx) f.fx.textContent = ""; if (f.raf) { a.cancelAnimationFrame(f.raf); f.raf = 0; } }
function C(Y) {
if (Y.isPrimary === false) return;
var Z = r(Y.target); f.toque = Y.pointerType === "touch";
if (!Z || (f.toque && !f.tocando)) { E(); return; }
f.dentro = true; f.mx = Y.clientX; f.my = Y.clientY; f.mt = k(); f.v = Z; D(Z);
}
function D(Y) {
var Z = o(), _ = h().naMao(p(Z, Y), m());
if (!_ || !j(_)) { if (!f.confere && k() >= f.segura) { f.id = null; B(); if (!q(Z)) A(); } return; }
u(Y); if (_ !== f.id) { f.id = _; f.chave = ""; f.f = i()._foto(_); }
if (Y.tipo !== "3d") f.sobre = !!Y.peca; else H();
O();
}
function E() { if (!f) return; f.dentro = false; f.sn = null; if (!f.confere && k() >= f.segura) B(); }
var F = { grade: 1, livre: 1, extensao: 1, paralelo: 1, rastreamento: 1, aparente: 1, eixos: 1 };
function G() { return !!(f.sn && f.sn.tipo && !F[f.sn.tipo]); }
function H() {
if (G()) { f.sobre = true; return; } if (f.ts) return;
f.ts = setTimeout(function () { f.ts = 0; if (!f.dentro || !f.v || f.v.tipo !== "3d" || !f.S._pecaSob) return; var Y = true; try { Y = f.S._pecaSob(f.mx, f.my); } catch (Z) {} if (Y !== f.sobre) { f.sobre = Y; O(); } }, 90);
}
function I(Y) {
if (Y.isPrimary === false) return; f.tocando = true; f.toque = Y.pointerType === "touch"; if (Y.button > 0) return;
if (f.v && f.camada && f.camada.parentNode) v(f.v);
if (f.toque) C(Y); if (!f.id || !r(Y.target)) return;
f.px = Y.clientX; f.py = Y.clientY; f.marca = K(); f.clicou = true;
}
function J(Y) {
f.tocando = false; if (!f.clicou) { if (f.toque) E(); return; } f.clicou = false;
if (Math.abs(Y.clientX - f.px) + Math.abs(Y.clientY - f.py) > 12 && !(f.v && f.v.tipo === "folha")) { if (f.toque) E(); return; }
f.tc = k(); O(); L(0, f.marca, f.id);
}
function K() { var Y = f.S, Z = a.BimFolhaUI; return [Y.edit && Y.edit.rev || 0, Y.medir && Y.medir.regs ? Y.medir.regs.length : 0, Z && Z._nDesenhos || 0].join("|"); }
function L(Y, Z, _) {
f.confere = true; clearTimeout(f.tk);
f.tk = setTimeout(function () {
if (K() !== Z) { f.confere = false; S(_); f.segura = k() + d; setTimeout(function () { if (!f) return; if (f.toque || !f.dentro) E(); else z(); }, d + 20); return; }
if (Y + 1 < e.length) { L(Y + 1, Z, _); return; } f.confere = false; if (f.toque) E(); else z();
}, e[Y] - (Y ? e[Y - 1] : 0));
}
function M() {
var Y = f.v; if (!Y) return null;
if (Y.tipo === "3d") { var Z = f.sn; if (!Z || !Z.p || !Z.tipo || Z.tipo === "face" || Z.tipo === "livre") return null; var _ = f.v3.set(Z.p.x, Z.p.y, Z.p.z).project(f.S.camera); return _.z > 1 ? null : N((_.x + 1) / 2 * f.w, (1 - _.y) / 2 * f.h); }
if (Y.tipo === "2d") { var $ = Y.planta ? a.BimPlantaModelar : a.BimVistaModelar, aa = $ && $.cursorVivo ? $.cursorVivo() : null, ba = aa && aa.ima && aa.id === Y.id ? Y.ref.querySelector("svg") : null, ca = ba && ba.getScreenCTM ? ba.getScreenCTM() : null; if (ca) return N(aa.x * ca.a + aa.y * ca.c + ca.e - f.x0, aa.x * ca.b + aa.y * ca.d + ca.f - f.y0); }
return null;
}
function N(Y, Z) { return Math.abs(Y - (f.mx - f.x0)) + Math.abs(Z - (f.my - f.y0)) < 60 ? [Y, Z] : null; }
function O() { if (!f.raf) f.raf = a.requestAnimationFrame(function () { f.raf = 0; var Y = k(), Z = false; try { Z = P(Y); } catch ($) { if (a.console) console.error("Ferramenta na mão:", $); B(); } f.tq = Y; var _ = k() - Y; g.n++; g.soma += _; if (_ > g.max) g.max = _; g.ult.push(_); if (g.ult.length > 600) g.ult.shift(); if (Z) O(); }); }
function P(Y) {
var Z = h(), _ = f.S, $ = j(f.id); if (!$ || !f.f || !f.f.ok || !f.camada || !f.camada.parentNode) return false;
var aa = Math.max(1, Math.min(64, Y - (f.tq || Y - 16))), ba = l(), ca = m().tam, da = f.mx - f.x0, ea = f.my - f.y0, fa = M(), ga = false; if (fa) { da = fa[0]; ea = fa[1]; }
f.lado = Z.ladoLivre(da, ea, f.w, f.h, Z.alcance($, ca), f.lado, false);
var ha = Z.posicao($, f.lado, ca), ia = f.id + ha.pose + ca; if (ia !== f.chave) Q(ha, $, ia);
var ja = (fa ? 1 : 0) + ia, ka = da + ha.x + ha.ax, la = ea + ha.y + ha.ay; if (!f.vis || ba) f.off = [0, 0]; else if (ja !== f.reg) f.off = [f.ax - ka, f.ay - la]; f.reg = ja;
var ma = Math.exp(-aa / 26); f.off[0] *= ma; f.off[1] *= ma; if (Math.abs(f.off[0]) + Math.abs(f.off[1]) < 0.4) f.off = [0, 0]; else ga = true;
f.ax = ka + f.off[0]; f.ay = la + f.off[1]; f.q = ha; f.x = da; f.y = ea; f.vis = true;
f.mao.style.transform = "translate3d(" + Math.round(f.ax - ha.ax) + "px," + Math.round(f.ay - ha.ay) + "px,0)";
var na = Y - (f.mt || 0), oa = !!(_.lupa && _.lupa.on && f.v.tipo === "3d"), pa = Z.TRANSP[m().transp];
var qa = oa ? 0 : Z.alfaAlvo({ clique: Y - (f.tc || -1e9), sobre: f.sobre, parado: na }, m().transp); f.alfa = Z.alfaPasso(f.alfa || 0, qa, aa, ba); if (f.alfa !== qa) ga = true; f.mao.style.opacity = f.alfa.toFixed(3);
clearTimeout(f.tm); var ra = Y - (f.tc || -1e9) < Z.T_CLIQUE ? Z.T_CLIQUE - (Y - f.tc) : f.sobre && pa && pa.sobre !== pa.mira && na < Z.T_MIRA ? Z.T_MIRA - na : 0; if (ra && !ga) f.tm = setTimeout(O, ra + 8);
return ga;
}
function Q(Y, Z, _) {
var $ = f.foto.style; f.chave = _; $.width = Y.w + "px"; $.height = Y.h + "px"; f.mao.style.width = Y.w + "px"; f.mao.style.height = Y.h + "px";
$.backgroundImage = "url(" + c + f.id + ".webp)"; $.backgroundSize = Y.w * Object.keys(Z.poses).length + "px " + Y.h + "px"; $.backgroundPosition = -Y.pose * Y.w + "px 0";
}
function R(Y, Z, _, $) { var aa = n("position:absolute;pointer-events:none;" + Y); f.fx.appendChild(aa); var ba = aa.animate(Z, { duration: _ || d, easing: $ || "ease-out", fill: "both" }); ba.onfinish = ba.oncancel = function () { if (aa.parentNode) aa.parentNode.removeChild(aa); }; return aa; }
function S(Y) {
var Z = h().ferramenta(Y), _ = Z && Z.gesto, $ = f.q; if (!_ || !$ || !f.vis || f.id !== Y || l() || !f.foto.animate) return false;
var aa = h().FURO + 2, ba = f.x, ca = f.y, da = $.ux >= 0 ? 1 : -1, ea = f.lado.sy > 0 ? 1 : -1, fa = f.lado.sx, ga, ha = f.foto, ia = { duration: d, easing: "linear" };
f.fx.style.transform = "translate3d(" + Math.round(ba) + "px," + Math.round(ca) + "px,0)"; f.gestos = (f.gestos || 0) + 1; ha.style.transformOrigin = $.ax + "px " + $.ay + "px";
if (_ === "giro") ha.animate([{ transform: "rotate(0)" }, { transform: "rotate(" + (8 * fa * -ea) + "deg)", offset: 0.45, easing: "ease-in-out" }, { transform: "rotate(0)" }], ia);
else if (_ === "desliza") ha.animate([{ transform: "translate(0,0)", easing: "ease-in-out" }, { transform: "translate(" + 14 * fa + "px," + 8 * ea + "px)", offset: 0.5, easing: "ease-in-out" }, { transform: "translate(0,0)" }], ia);
else if (_ === "golpe") {
ha.style.transformOrigin = (fa > 0 ? $.larg : 0) + "px " + $.ay + "px";
ha.animate([{ transform: "rotate(0)", easing: "ease-out" }, { transform: "rotate(" + 20 * fa * -ea + "deg)", offset: 0.34, easing: "ease-in" }, { transform: "rotate(0)", offset: 0.6 }, { transform: "rotate(" + 4 * fa * -ea + "deg)", offset: 0.78 }, { transform: "rotate(0)" }], ia);
for (ga = 0; ga < 10; ga++) { var ja = (ga % 2 ? Math.PI : 0) + (ga - 4.5) * 0.17, ka = Math.cos(ja) * (aa + 6), la = Math.sin(ja) * (aa + 6), ma = 7 + (ga * 7) % 6; R("left:" + (ka - ma / 2) + "px;top:" + (la - ma / 2) + "px;width:" + ma + "px;height:" + ma + "px;border-radius:50%;background:radial-gradient(circle,rgba(122,110,94,.95),rgba(150,138,120,.55) 60%,rgba(150,138,120,0))", [{ transform: "translate(0,0) scale(.4)", opacity: 0, offset: 0 }, { transform: "translate(0,0) scale(.6)", opacity: 0, offset: 0.5 }, { opacity: 0.9, offset: 0.58 }, { transform: "translate(" + ka * 1.3 + "px," + la * 1.1 + "px) scale(1.7)", opacity: 0 }], d); }
} else if (_ === "bate") {
ha.animate([{ transform: "translate(0,0)", easing: "ease-out" }, { transform: "translate(" + $.ux * 11 + "px," + $.uy * 11 + "px)", offset: 0.4, easing: "ease-in" }, { transform: "translate(0,0)", offset: 0.66 }, { transform: "translate(0,0)" }], ia);
R("left:" + -(aa + 5) + "px;top:" + -(aa + 5) + "px;width:" + 2 * (aa + 5) + "px;height:" + 2 * (aa + 5) + "px;box-sizing:border-box;border:2.5px solid #b3131a;border-radius:50%", [{ transform: "scale(1)", opacity: 0, offset: 0 }, { transform: "scale(1)", opacity: 0, offset: 0.55 }, { opacity: 0.95, offset: 0.66 }, { transform: "scale(1.35)", opacity: 0 }]);
} else if (_ === "faixa") {
var na = Math.atan2($.uy, $.ux), oa = 22 * $.k; ha.animate([{ transform: "translate(0,0)", easing: "ease-in-out" }, { transform: "translate(" + $.ux * 20 + "px," + $.uy * 20 + "px)", offset: 0.55, easing: "ease-in-out" }, { transform: "translate(0,0)" }], ia);
R("left:0;top:" + -oa / 2 + "px;width:66px;height:" + oa + "px;transform-origin:0 50%;border-radius:2px 5px 5px 2px;background:linear-gradient(90deg,transparent " + aa + "px,#2fd27a " + (aa + 0.5) + "px,#2fd27a)", [{ transform: "rotate(" + na + "rad) scaleX(.3)", opacity: 0.9 }, { transform: "rotate(" + na + "rad) scaleX(1)", opacity: 0.85, offset: 0.55 }, { transform: "rotate(" + na + "rad) scaleX(1)", opacity: 0 }]);
} else if (_ === "faisca") {
for (ga = 0; ga < 11; ga++) { var pa = Math.atan2(-$.uy, -$.ux) + (ga / 10 - 0.5) * 3.4, qa = Math.cos(pa), ra = Math.sin(pa), sa = 9 + (ga * 5) % 8, ta = 22 + (ga * 13) % 28, ua = aa + 1; R("left:0;top:-1.5px;width:" + sa + "px;height:3px;border-radius:3px;transform-origin:0 50%;background:linear-gradient(90deg,#d9420b,#ff8a1a 45%,#ffe07a)", [{ transform: "translate(" + qa * ua + "px," + ra * ua + "px) rotate(" + pa + "rad)", opacity: 1 }, { transform: "translate(" + qa * (ua + ta) + "px," + ra * (ua + ta) + "px) rotate(" + pa + "rad) scaleX(.5)", opacity: 0 }], 110 + (ga * 23) % 70); }
R("left:" + -(aa + 9) + "px;top:" + -(aa + 9) + "px;width:" + 2 * (aa + 9) + "px;height:" + 2 * (aa + 9) + "px;border-radius:50%;background:radial-gradient(circle,transparent " + aa + "px,rgba(255,226,120,.95) " + (aa + 0.5) + "px,rgba(255,160,40,0) " + (aa + 9) + "px)", [{ opacity: 1 }, { opacity: 0 }], 120);
} else if (_ === "linha") {
[1, -1].forEach(function (va) { R("left:" + (va > 0 ? aa : -aa - 150) + "px;top:-3px;width:150px;height:6px;transform-origin:" + (va > 0 ? 0 : 100) + "% 50%;background:linear-gradient(rgba(255,45,30,0),#ff3b2a 40%,#ff3b2a 60%,rgba(255,45,30,0));-webkit-mask-image:linear-gradient(" + (va > 0 ? 90 : 270) + "deg,#000 40%,transparent);mask-image:linear-gradient(" + (va > 0 ? 90 : 270) + "deg,#000 40%,transparent)", [{ transform: "scaleX(.05)", opacity: 1 }, { transform: "scaleX(1)", opacity: 1, offset: 0.5 }, { transform: "scaleX(1)", opacity: 0 }]); });
}
return true;
}
function T(Y, Z) {
if (!h() || !b) return false; if (f) { f.confere = false; f.segura = 0; A(); }
f = { S: Y, v3: new Z.Vector3(), id: null, segura: 0, mx: -999, my: -999, off: [0, 0], alfa: 0 }; z(); return true;
}
function U(Y, Z) {
if (!f) return; if (Y === "mira") { f.sn = Z && Z.p ? Z : null; if (f.id && f.dentro && f.v && f.v.tipo === "3d") { H(); O(); } return; }
if (Y === "vista") { if (f.id && f.dentro && f.v && f.v.tipo === "2d") O(); return; }
if (Y === "comando" || Y === "medir") z();
}
function V(Y) {
var Z = f && f.S, _ = Z && Z.renderer.domElement, $ = _ && _.offsetParent ? _.getBoundingClientRect() : null, aa = $ && $.width > 0 && Z._caixaUids && Z._caixaUids((Y || []).map(function (ea) { return "edit:" + ea; })); if (!aa) return null;
var ba = f.v3.set((aa.min[0] + aa.max[0]) / 2, (aa.min[1] + aa.max[1]) / 2, (aa.min[2] + aa.max[2]) / 2).project(Z.camera), ca = (ba.x + 1) / 2 * $.width, da = (1 - ba.y) / 2 * $.height;
return ba.z < 1 && ca > 20 && da > 20 && ca < $.width - 20 && da < $.height - 20 ? { x: $.left + ca, y: $.top + da } : null;
}
function W(Y) {
if (!f || !Y || h().naMao({ sub: "apagar" }, m()) !== "marreta" || l() || !j("marreta")) return false;
var Z = i()._foto("marreta"), _ = f.S._cvVivo || f.S.renderer.domElement; if (!Z.ok) return false;
f.v = { tipo: "3d", host: f.S.host, ref: _ }; u(f.v); v(f.v); f.id = "marreta"; f.f = Z; f.chave = ""; f.sn = null; f.sobre = false; f.vis = false; f.dentro = false; f.mx = Y.x; f.my = Y.y; f.alfa = 1; f.tc = k(); f.confere = false; f.segura = k() + d + 160; P(k()); S("marreta"); A(); return true;
}
function X(Y, Z) { if (!Y.length) return 0; var _ = Y.slice().sort(function ($, aa) { return $ - aa; }); return +_[Math.min(_.length - 1, Math.floor(_.length * Z))].toFixed(3); }
a.FerramaoGeral = {
instalar: T, aviso: U, revisar: z, centro: V, golpe: W, DUR: d,
comando: function () { return f ? o() : null; },
naMao: function () { return f ? f.id : null; },
custo: function (Y) { var Z = { n: g.n, media: g.n ? +(g.soma / g.n).toFixed(3) : 0, p50: X(g.ult, 0.5), p95: X(g.ult, 0.95), max: +g.max.toFixed(3) }; if (Y) g = { n: 0, soma: 0, max: 0, ult: [] }; return Z; },
_g: function () { return f; }, _gesto: function (Y) { return S(Y || (f && f.id)); }
};
})(typeof window !== "undefined" ? window : this);
