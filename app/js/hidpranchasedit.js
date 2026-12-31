/*RA:706b4a400d27ef06185bd2ce4cc20891:742604b72bd2a023bed65b3a654f1746*/
(function (a) {
"use strict";
function b(ra) { return Array.isArray(ra) ? ra : []; }
function c(ra) { return ra == null ? "" : String(ra); }
function d(ra) { return typeof ra === "number" && isFinite(ra); }
function e(ra, sa) { var ta = Number(ra); return ra != null && ra !== "" && isFinite(ta) ? ta : sa; }
function f(ra) { return ra == null ? ra : JSON.parse(JSON.stringify(ra)); }
function g(ra, sa) { var ta = Math.pow(10, sa == null ? 3 : sa); return Math.round(ra * ta) / ta; }
function h(ra) { return c(ra).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function i(ra) { return c(ra).normalize ? c(ra).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") : c(ra).toLowerCase().replace(/[^a-z0-9]+/g, "-"); }
var j = "orcapro:hid:pranchas:ajustes:";
var k = ["SE", "SO", "NE", "NO"];
var l = ["cam", "crop", "oculto", "vp", "rot", "moldura", "titulos"];
var m = { kMin: 0.2, kMax: 5, dMax: 2000, azMax: 360, moldMin: 10, minTinta: 3, minTraco: 15, minTextos: 2, margemCol: 5, tolCelula: 2, tolMold: 0.01, snap: 1.5, passo: 0.5, cel: 3, celMin: 4, tolAnc: 2 };
function n() { return { versao: 1, vistas: {} }; }
function o(ra) { var sa = [], ta = {}; b(ra).forEach(function (ua) { ua = c(ua); if (ua && !ta[ua]) { ta[ua] = 1; sa.push(ua); } }); return sa; }
function p(ra) {
if (!ra || typeof ra !== "object") return null;
var sa = {}, ta = c(ra.vista).toUpperCase();
if (k.indexOf(ta) >= 0) sa.vista = ta;
if (d(+ra.az) && ra.az !== null && ra.az !== "") { var ua = ((+ra.az % m.azMax) + m.azMax) % m.azMax; sa.az = g(ua, 1); delete sa.vista; }
if (ra.travada) sa.travada = true;
return sa.vista != null || sa.az != null ? sa : null;
}
function q(ra) {
if (!ra || typeof ra !== "object") return null;
var sa = {}, ta = false;
["x0", "x1", "z0", "z1", "y0", "y1"].forEach(function (ua) { if (ra[ua] !== null && ra[ua] !== "" && ra[ua] !== undefined && d(+ra[ua])) { sa[ua] = g(+ra[ua], 3); ta = true; } });
if (!ta) return null;
if (sa.x0 != null && sa.x1 != null && !(sa.x1 > sa.x0)) return null;
if (sa.z0 != null && sa.z1 != null && !(sa.z1 > sa.z0)) return null;
if (sa.y0 != null && sa.y1 != null && !(sa.y1 > sa.y0)) return null;
return sa;
}
function r(ra) {
if (!ra || typeof ra !== "object") return null;
var sa = { cats: o(ra.cats), discs: o(ra.discs), camadas: o(ra.camadas), uids: o(ra.uids) };
return sa.cats.length || sa.discs.length || sa.camadas.length || sa.uids.length ? sa : null;
}
function s(ra) {
if (!ra || typeof ra !== "object") return null;
var sa = Math.max(-m.dMax, Math.min(m.dMax, e(ra.dx, 0))), ta = Math.max(-m.dMax, Math.min(m.dMax, e(ra.dy, 0))), ua = Math.max(m.kMin, Math.min(m.kMax, e(ra.k, 1)));
sa = g(sa, 2); ta = g(ta, 2); ua = g(ua, 3);
if (sa === 0 && ta === 0 && ua === 1) return null;
var va = { dx: sa, dy: ta, k: ua };
if (ra.em && ra.em.length === 4 && [0, 1, 2, 3].every(function (wa) { return d(+ra.em[wa]); })) va.em = [0, 1, 2, 3].map(function (wa) { return g(+ra.em[wa], 2); });
return va;
}
function t(ra) {
if (!ra || typeof ra !== "object") return null;
var sa = {}, ta = 0;
Object.keys(ra).forEach(function (ua) {
var va = ra[ua]; if (!va || typeof va !== "object") return;
var wa = g(Math.max(-m.dMax, Math.min(m.dMax, e(va.dx, 0))), 2), xa = g(Math.max(-m.dMax, Math.min(m.dMax, e(va.dy, 0))), 2);
if (wa === 0 && xa === 0) return; sa[ua] = { dx: wa, dy: xa }; ta++;
});
return ta ? sa : null;
}
function u(ra) {
if (!ra || typeof ra !== "object") return null;
var sa = { rx0: e(ra.rx0, NaN), ry0: e(ra.ry0, NaN), rx1: e(ra.rx1, NaN), ry1: e(ra.ry1, NaN) };
if (!d(sa.rx0) || !d(sa.ry0) || !d(sa.rx1) || !d(sa.ry1)) return null;
["rx0", "ry0", "rx1", "ry1"].forEach(function (ta) { sa[ta] = g(sa[ta], 2); });
if (sa.rx1 - sa.rx0 < m.moldMin || sa.ry1 - sa.ry0 < m.moldMin) return null;
return sa;
}
var v = { cam: p, crop: q, oculto: r, vp: s, rot: t, moldura: u, titulos: t };
function w(ra) {
var sa = {}, ta = 0; if (!ra || typeof ra !== "object") return null;
l.forEach(function (ua) { var va = v[ua](ra[ua]); if (va) { sa[ua] = va; ta++; } });
return ta ? sa : null;
}
function x(ra) {
var sa = n(); if (!ra || typeof ra !== "object") return sa;
Object.keys(ra.vistas || {}).forEach(function (ta) { var ua = w(ra.vistas[ta]); if (ua && c(ta)) sa.vistas[ta] = ua; });
return sa;
}
function y(ra) { return j + (c(ra) || "geral"); }
function z(ra, sa) {
var ta = sa || (a.localStorage || null), ua = null;
try { ua = ta ? JSON.parse(ta.getItem(y(ra)) || "null") : null; } catch (va) { ua = null; }
return x(ua);
}
function A(ra, sa, ta) {
var ua = ta || (a.localStorage || null);
try { if (ua) { var va = x(sa); if (Object.keys(va.vistas).length) ua.setItem(y(ra), JSON.stringify(va)); else ua.removeItem(y(ra)); } return !!ua; } catch (wa) { return false; }
}
function B(ra, sa) { var ta = ra && ra.vistas ? ra.vistas[c(sa)] : null; return ta ? f(ta) : null; }
function C(ra, sa, ta, ua) {
var va = x(ra), wa = c(sa);
if (!wa || l.indexOf(ta) < 0) return va;
var xa = va.vistas[wa] ? f(va.vistas[wa]) : {};
var ya = ua == null ? null : v[ta](ua);
if (ya) xa[ta] = ya; else delete xa[ta];
var za = w(xa); if (za) va.vistas[wa] = za; else delete va.vistas[wa];
return va;
}
function D(ra, sa, ta) {
var ua = x(ra), va = c(sa); if (!ua.vistas[va]) return ua;
var wa = b(ta).length ? ta : l, xa = f(ua.vistas[va]);
wa.forEach(function (za) { delete xa[za]; });
var ya = w(xa); if (ya) ua.vistas[va] = ya; else delete ua.vistas[va];
return ua;
}
function E(ra) {
if (!ra) return false;
var sa = ra.oculto || {};
return !!(ra.cam || ra.crop || b(sa.cats).length || b(sa.discs).length || b(sa.uids).length);
}
function F(ra, sa) {
var ta = e(ra && ra[0], 0) - e(sa && sa[0], 0), ua = e(ra && ra[2], 0) - e(sa && sa[2], 0);
if (Math.abs(ta) < 1e-9 && Math.abs(ua) < 1e-9) return 0;
var va = Math.atan2(ta - ua, ta + ua) * 180 / Math.PI;
return g(((va % 360) + 360) % 360, 1);
}
var G = { SE: 0, SO: 90, NO: 180, NE: 270 };
function H(ra) { if (!ra) return null; if (d(ra.az)) return ra.az; return G[ra.vista] != null ? G[ra.vista] : null; }
function I(ra) { var sa = null, ta = 1e9; Object.keys(G).forEach(function (ua) { var va = Math.abs(((ra - G[ua] + 540) % 360) - 180); if (va < ta) { ta = va; sa = ua; } }); return sa; }
function J(ra) {
var sa = {}, ta = /([A-Za-z_:][-A-Za-z0-9_:.]*)="([^"]*)"/g, ua;
while ((ua = ta.exec(ra))) sa[ua[1]] = ua[2];
return sa;
}
function K(ra) {
var sa = c(ra), ta = /<g\b[^>]*>|<\/g>/g, ua, va = [], wa = [];
while ((ua = ta.exec(sa))) {
if (ua[0].charAt(1) === "/") { var xa = va.pop(); if (xa && xa.bloco) { xa.fim = ua.index + ua[0].length; xa.corpoFim = ua.index; wa.push(xa); } continue; }
if (/\/>$/.test(ua[0])) continue;
var ya = J(ua[0]), za = ya["data-bloco"] != null;
va.push({ bloco: za, ini: ua.index, abertura: ua[0], corpoIni: ua.index + ua[0].length, attrs: ya });
}
wa.sort(function (Aa, Ba) { return Aa.ini - Ba.ini; });
wa.forEach(function (Aa) {
Aa.tipo = c(Aa.attrs["data-bloco"]).replace(/-\d+$/, ""); Aa.x = e(Aa.attrs["data-x"], 0); Aa.y = e(Aa.attrs["data-y"], 0); Aa.w = e(Aa.attrs["data-w"], 0); Aa.h = e(Aa.attrs["data-h"], 0);
Aa.escala = c(Aa.attrs["data-escala"]); Aa.chave = c(Aa.attrs["data-chave"]) || c(Aa.attrs["data-bloco"]);
});
return wa;
}
function L(ra) {
var sa = [], ta = /<text\b([^>]*)>([\s\S]*?)<\/text>/g, ua, va = {};
while ((ua = ta.exec(ra))) {
var wa = c(ua[2]).replace(/<[^>]*>/g, ""), xa = va[wa] = (va[wa] || 0) + 1, ya = J("<text " + ua[1] + ">");
sa.push({ ini: ua.index, fim: ua.index + ua[0].length, texto: wa, id: wa + "#" + xa, x: e(ya.x, 0), y: e(ya.y, 0), balao: ya["data-detalhe"] != null, tam: e(ya["font-size"], 2) });
}
return sa;
}
function M(ra) {
var sa = {}, ta = /\sdata-cam="([^"]*)"/g, ua; while ((ua = ta.exec(ra))) sa[ua[1]] = (sa[ua[1]] || 0) + 1;
return Object.keys(sa).sort().map(function (va) { return { id: va, n: sa[va] }; });
}
function N(ra) {
var sa = c(ra);
return K(sa).map(function (ta) {
var ua = sa.slice(ta.corpoIni, ta.corpoFim), va = L(ua);
return { chave: ta.chave, tipo: ta.tipo, x: ta.x, y: ta.y, w: ta.w, h: ta.h, escala: ta.escala, camadas: M(ua), rotulos: va.filter(function (wa) { return wa.texto.length > 0; }).map(function (wa) { return { id: wa.id, texto: wa.texto, x: wa.x, y: wa.y, balao: wa.balao }; }) };
});
}
function O(ra, sa) {
var ta = L(ra), ua = [], va = 0, wa = 0;
ta.forEach(function (xa) {
var ya = sa[xa.id]; if (!ya) return;
var za = xa.ini;
if (xa.balao) { var Aa = ra.slice(va, za), Ba = /<circle\b[^>]*\/>\s*$/.exec(Aa); if (Ba) za = va + Ba.index; }
if (za < va) return;
ua.push(ra.slice(va, za));
ua.push('<line x1="' + g(xa.x, 3) + '" y1="' + g(xa.y, 3) + '" x2="' + g(xa.x + ya.dx, 3) + '" y2="' + g(xa.y + ya.dy, 3) + '" stroke="#7a7a7a" stroke-width="0.12" stroke-dasharray="0.8 0.8" data-aj="rot-guia"/>');
ua.push('<g transform="translate(' + g(ya.dx, 3) + " " + g(ya.dy, 3) + ')" data-aj="rot">' + ra.slice(za, xa.fim) + "</g>");
va = xa.fim; wa++;
});
ua.push(ra.slice(va));
return { corpo: ua.join(""), n: wa };
}
function P(ra, sa) {
if (!sa.length) return ra;
var ta = {}; sa.forEach(function (ua) { ta[ua] = 1; });
return ra.replace(/(<[A-Za-z]+\b[^>]*?)(\sdata-cam="([^"]*)")/g, function (ua, va, wa, xa) { return ta[xa] ? va + wa + ' display="none"' : ua; });
}
var Q = new RegExp("(?:<line\\b[^>]*data-cam=\"HID-SIMBOLO\"[^>]*/>\\s*)?(?:<circle\\b[^>]*/>\\s*<text\\b[^>]*data-detalhe=\"[^\"]*\"[^>]*>[^<]*</text>\\s*)?<text\\b[^>]*data-titulo=\"1\"[^>]*>[^<]*</text>(?:\\s*<line\\b[^>]*data-cam=\"HID-TITULO-FINO\"[^>]*/>)?(?:\\s*<text\\b[^>]*data-esc-titulo=\"[^\"]*\"[^>]*>[^<]*</text>(?:\\s*<text\\b[^>]*data-esc-linha=\"1\"[^>]*>[^<]*</text>)*)?");
function R(ra) {
var sa = [], ta = ra, ua = 0;
for (;;) {
var va = new RegExp(Q.source), wa = va.exec(ta.slice(ua)); if (!wa) break;
var xa = ua + wa.index, ya = wa[0];
if (/^<line/.test(ya)) { var za = /^\s*<text\b(?![^>]*data-)[^>]*>[^<]*<\/text>/.exec(ta.slice(xa + ya.length)); if (za) ya += za[0]; }
var Aa = J(/<text\b[^>]*data-titulo="1"[^>]*>/.exec(ya)[0]);
sa.push({ titulo: ya, cx: e(Aa.x, 0), cy: e(Aa.y, 0) });
ta = ta.slice(0, xa) + ta.slice(xa + ya.length); ua = xa;
}
return sa.length ? { corpo: ta, itens: sa } : null;
}
function S(ra, sa, ta) {
var ua = a.SvgPdf; if (!ua && typeof require === "function") { try { ua = require("./svgpdf.js"); } catch (wa) { ua = null; } }
var va = ra.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"');
return ua && ua.largura ? ua.largura(va, sa, !!ta) : va.length * sa * 0.6;
}
function T(ra) {
var sa = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 };
function ta(Da, Ea, Fa, Ga) { sa.x0 = Math.min(sa.x0, Da); sa.y0 = Math.min(sa.y0, Ea); sa.x1 = Math.max(sa.x1, Fa); sa.y1 = Math.max(sa.y1, Ga); }
var ua = /<(line|circle|text)\b([^>]*)>([^<]*)/g, va;
while ((va = ua.exec(ra))) {
var wa = J("<" + va[1] + " " + va[2] + ">");
if (va[1] === "line") ta(Math.min(e(wa.x1, 0), e(wa.x2, 0)), Math.min(e(wa.y1, 0), e(wa.y2, 0)), Math.max(e(wa.x1, 0), e(wa.x2, 0)), Math.max(e(wa.y1, 0), e(wa.y2, 0)));
else if (va[1] === "circle") ta(e(wa.cx, 0) - e(wa.r, 0), e(wa.cy, 0) - e(wa.r, 0), e(wa.cx, 0) + e(wa.r, 0), e(wa.cy, 0) + e(wa.r, 0));
else { var xa = e(wa["font-size"], 2.5), ya = S(va[3], xa, /bold|[6-9]00/.test(wa["font-weight"] || "")), za = e(wa.x, 0), Aa = e(wa.y, 0), Ba = wa["text-anchor"], Ca = Ba === "middle" ? za - ya / 2 : (Ba === "end" ? za - ya : za); ta(Ca, Aa - xa * 0.8, Ca + ya, Aa + xa * 0.2); }
}
return sa;
}
function U(ra, sa) {
function ta(za) { var Aa = []; za.slice().sort(function (Ba, Ca) { return Ba - Ca; }).forEach(function (Ba) { if (!Aa.length || Ba - Aa[Aa.length - 1] > m.tolCelula) Aa.push(Ba); }); return Aa; }
var ua = ta(ra.map(function (za) { return za.x0; })), va = ta(ra.map(function (za) { return za.y0; })), wa = ta(ra.map(function (za) { return za.y1; }));
var xa = (Math.min.apply(null, ra.map(function (za) { return za.y0; })) - sa.y) > (va.length > 1 ? (va[1] - va[0]) / 2 : sa.h / 2);
var ya = ra.map(function (za) { var Aa = 0; ua.forEach(function (Ba, Ca) { if (za.x0 - Ba > -m.tolCelula) Aa = Ca; }); return Aa; });
return ra.map(function (za, Aa) {
var Ba = ya[Aa], Ca = Ba === 0 ? sa.x : ua[Ba] - m.margemCol, Da = Ba + 1 < ua.length ? ua[Ba + 1] - m.margemCol : sa.x + sa.w, Ea, Fa;
var Ga = ra.filter(function (Ia, Ja) { return ya[Ja] === Ba; }).sort(function (Ia, Ja) { return Ia.y0 - Ja.y0; }), Ha = Ga.indexOf(za);
if (!xa) { Ea = Ha === 0 ? sa.y : za.y0; Fa = Ha + 1 < Ga.length ? Ga[Ha + 1].y0 : sa.y + sa.h; }
else { Ea = Ha === 0 ? sa.y : Ga[Ha - 1].y1; Fa = za.y1; }
return { x0: Ca, y0: Ea, x1: Da, y1: Fa };
});
}
function V(ra, sa, ta, ua, va) {
var wa = ta - ra, xa = ua - sa, ya = 0, za = 1, Aa = [-wa, wa, -xa, xa], Ba = [ra - va.x0, va.x1 - ra, sa - va.y0, va.y1 - sa];
for (var Ca = 0; Ca < 4; Ca++) {
if (Aa[Ca] === 0) { if (Ba[Ca] < 0) return 0; } else { var Da = Ba[Ca] / Aa[Ca]; if (Aa[Ca] < 0) { if (Da > za) return 0; if (Da > ya) ya = Da; } else { if (Da < ya) return 0; if (Da < za) za = Da; } }
}
return (za - ya) * Math.sqrt(wa * wa + xa * xa);
}
function W(ra, sa) {
var ta = sa, ua = (sa.x1 - sa.x0 >= m.moldMin && sa.y1 - sa.y0 >= m.moldMin) ? sa : { x0: 0, y0: 0, x1: -1, y1: -1 };
var va = /<g\b[^>]*>|<\/g>|<(line|text|circle|rect|polyline|polygon|path|ellipse)\b[^>]*>([^<]*)/g, wa, xa = [{ k: 1, tx: 0, ty: 0 }], ya = { centros: 0, traco: 0, textos: 0 };
function za(Ya, Za) { return Ya >= ta.x0 && Ya <= ta.x1 && Za >= ta.y0 && Za <= ta.y1; }
while ((wa = va.exec(ra))) {
var Aa = wa[0], Ba = xa[xa.length - 1];
if (Aa.slice(0, 2) === "</") { if (xa.length > 1) xa.pop(); continue; }
if (Aa.slice(0, 2) === "<g") {
if (/\/>$/.test(Aa)) continue;
var Ca = { k: Ba.k, tx: Ba.tx, ty: Ba.ty }, Da = J(Aa).transform || "", Ea, Fa = /(translate|scale)\(([^)]*)\)/g;
while ((Ea = Fa.exec(Da))) { var Ga = Ea[2].split(/[\s,]+/).map(Number); if (Ea[1] === "translate") { Ca.tx += Ca.k * (Ga[0] || 0); Ca.ty += Ca.k * (Ga[1] || 0); } else Ca.k *= (Ga[0] || 1); }
xa.push(Ca); continue;
}
var Ha = J(Aa), Ia = [], Ja = [], Ka = [], La = function (Ya) { return Ba.tx + Ba.k * Ya; }, Ma = function (Ya) { return Ba.ty + Ba.k * Ya; };
if (Ha.display === "none") continue;
var Na = Ha.stroke && Ha.stroke !== "none";
if (wa[1] === "line") { Ia = [e(Ha.x1, 0), e(Ha.x2, 0)]; Ja = [e(Ha.y1, 0), e(Ha.y2, 0)]; Ka = [[La(Ia[0]), Ma(Ja[0])], [La(Ia[1]), Ma(Ja[1])]]; }
else if (wa[1] === "text") {
Ia = [e(Ha.x, 0)]; Ja = [e(Ha.y, 0)];
var Oa = e(Ha["font-size"], 2.5) * Ba.k, Pa = S(wa[2] || "", Oa, /bold|[6-9]00/.test(Ha["font-weight"] || "")), Qa = La(Ia[0]), Ra = Ma(Ja[0]), Sa = Ha["text-anchor"], Ta = Sa === "middle" ? Qa - Pa / 2 : (Sa === "end" ? Qa - Pa : Qa);
if (ua.x1 > ua.x0 && Math.min(Ta + Pa, ua.x1) - Math.max(Ta, ua.x0) >= Math.min(0.5 * Pa, 5) && Ra - Oa * 0.8 < ua.y1 && Ra + Oa * 0.2 > ua.y0) ya.textos++;
}
else if (wa[1] === "circle" || wa[1] === "ellipse") { Ia = [e(Ha.cx, 0)]; Ja = [e(Ha.cy, 0)]; }
else if (wa[1] === "rect") {
Ia = [e(Ha.x, 0), e(Ha.x, 0) + e(Ha.width, 0)]; Ja = [e(Ha.y, 0), e(Ha.y, 0) + e(Ha.height, 0)];
if (Na) Ka = [[La(Ia[0]), Ma(Ja[0])], [La(Ia[1]), Ma(Ja[0])], [La(Ia[1]), Ma(Ja[1])], [La(Ia[0]), Ma(Ja[1])], [La(Ia[0]), Ma(Ja[0])]];
} else {
var Ua = (Ha.points || Ha.d || "").match(/-?\d+(?:\.\d+)?/g) || []; for (var Va = 0; Va + 1 < Ua.length; Va += 2) { Ia.push(+Ua[Va]); Ja.push(+Ua[Va + 1]); }
if (Na || !Ha.stroke) for (var Wa = 0; Wa < Ia.length; Wa++) Ka.push([La(Ia[Wa]), Ma(Ja[Wa])]);
}
if (!Ia.length) continue;
if (za(La((Math.min.apply(null, Ia) + Math.max.apply(null, Ia)) / 2), Ma((Math.min.apply(null, Ja) + Math.max.apply(null, Ja)) / 2))) ya.centros++;
for (var Xa = 0; Xa + 1 < Ka.length; Xa++) ya.traco += (ua.x1 > ua.x0 ? V(Ka[Xa][0], Ka[Xa][1], Ka[Xa + 1][0], Ka[Xa + 1][1], ua) : 0);
}
return ya;
}
function X(ra, sa, ta, ua) {
var va = sa || { x0: ra.x, y0: ra.y, x1: ra.x + ra.w, y1: ra.y + ra.h }, wa = ua.itens, xa = wa.map(function (Ca) { return T(Ca.titulo); });
var ya = wa.length > 1 ? U(xa, ra) : null, za = ya && sa, Aa = {}, Ba = [];
wa.forEach(function (Ca, Da) {
var Ea = (/data-titulo="1"[^>]*>([^<]*)</.exec(Ca.titulo) || [])[1] || "", Fa = Aa[Ea] = (Aa[Ea] || 0) + 1, Ga, Ha, Ia = xa[Da];
if (ya) {
Ga = ya[Da]; Ha = { x0: Math.max(Ga.x0, va.x0), y0: Math.max(Ga.y0, va.y0), x1: Math.min(Ga.x1, va.x1), y1: Math.min(Ga.y1, va.y1) };
if (!(Ha.x1 > Ha.x0 && Ha.y1 > Ha.y0)) return;
if (za) { var Ja = W(ua.corpo, Ha); if (Ja.centros < m.minTinta && Ja.traco < m.minTraco && Ja.textos < m.minTextos) return; }
} else { Ga = { x0: ra.x, y0: ra.y, x1: ra.x + ra.w, y1: ra.y + ra.h }; Ha = va; }
var Ka = (Ia.y0 + Ia.y1) / 2 > (Ga.y0 + Ga.y1) / 2, La = Ha.x0 - Ga.x0, Ma = Ka ? Ha.y1 - Ga.y1 : Ha.y0 - Ga.y0, Na = ta && ta[Ea + "#" + Fa];
Ba.push({ id: Ea + "#" + Fa, item: Ca, dx: La + (Na ? Na.dx : 0), dy: Ma + (Na ? Na.dy : 0), base: { dx: La, dy: Ma }, caixa: Ia });
});
return Ba;
}
function Y(ra) {
return ra.map(function (sa) { return '<g data-aj="titulo"' + (sa.dx !== 0 || sa.dy !== 0 ? ' transform="translate(' + g(sa.dx, 3) + " " + g(sa.dy, 3) + ')"' : "") + ">" + sa.item.titulo + "</g>"; }).join("");
}
function Z(ra, sa) {
ra = ra.replace(/(<text\b[^>]*>)((?:ESC|ESCALA)\s+)1:(\d+)(<\/text>)/g, function (ta, ua, va, wa, xa) { return ua + va + "1:" + Math.max(1, Math.round(+wa / sa)) + xa; });
ra = ra.replace(/(<text\b[^>]*data-esc-titulo="[^"]*"[^>]*>)1 : (\d+)(<\/text>)/g, function (ta, ua, va, wa) { return ua.replace(/ESC 1:\d+/, "ESC 1:" + Math.max(1, Math.round(+va / sa))) + "1 : " + Math.max(1, Math.round(+va / sa)) + wa; });
ra = ra.replace(/ font-size="([\d.]+)"/g, function (ta, ua) { return " font-size=\"" + g(+ua / sa, 3) + "\""; })
.replace(/ stroke-width="([\d.]+)"/g, function (ta, ua) { return " stroke-width=\"" + g(+ua / sa, 4) + "\""; })
.replace(/<circle\b([^>]*?) r="([\d.]+)"([^>]*data-cam="HID-TITULO-FINO"[^>]*)>/g, function (ta, ua, va, wa) { return "<circle" + ua + " r=\"" + g(+va / sa, 3) + "\"" + wa + ">"; });
return ra;
}
function _(ra, sa, ta) {
var ua = c(ra), va = x(sa), wa = K(ua).filter(function (Ca) { return Ca.chave === ta; })[0]; if (!wa) return [];
var xa = va.vistas[ta] || {}, ya = xa.vp || { dx: 0, dy: 0, k: 1 }, za = ua.slice(wa.corpoIni, wa.corpoFim);
if (xa.vp && /^1:\d+$/.test(wa.escala) && ya.k !== 1) za = Z(za, ya.k);
var Aa = R(za); if (!Aa) return [];
var Ba = ya.k;
return X(wa, ka(wa, xa.moldura), xa.titulos, Aa).map(function (Ca) {
var Da = Ca.caixa;
return { id: Ca.id, x: wa.x + ya.dx + ya.k * (Da.x0 + Ca.dx - wa.x), y: wa.y + ya.dy + ya.k * (Da.y0 + Ca.dy - wa.y), w: (Da.x1 - Da.x0) * Ba, h: (Da.y1 - Da.y0) * Ba, k: ya.k };
});
}
function $(ra) {
var sa = c(ra), ta = m.cel, ua = {}, va = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 }, wa = {}, xa;
var ya = /<clipPath id="([^"]*)">\s*<rect\b([^>]*)>\s*<\/clipPath>/g;
while ((xa = ya.exec(sa))) { var za = J("<rect " + xa[2] + ">"); wa[xa[1]] = { x0: e(za.x, 0), y0: e(za.y, 0), x1: e(za.x, 0) + e(za.width, 0), y1: e(za.y, 0) + e(za.height, 0) }; }
sa = sa.replace(/<(clipPath|defs)\b[\s\S]*?<\/\1>/g, "");
var Aa = /<g\b[^>]*>|<\/g>|<(line|text|circle|rect|polyline|polygon|path|ellipse|image)\b[^>]*>([^<]*)/g, Ba = [{ k: 1, tx: 0, ty: 0, c: null }];
while ((xa = Aa.exec(sa))) {
var Ca = xa[0], Da = Ba[Ba.length - 1];
if (Ca.slice(0, 2) === "</") { if (Ba.length > 1) Ba.pop(); continue; }
if (Ca.slice(0, 2) === "<g") {
if (/\/>$/.test(Ca)) continue;
var Ea = J(Ca), Fa = { k: Da.k, tx: Da.tx, ty: Da.ty, c: Da.c, some: Da.some || Ea.display === "none" }, Ga, Ha = /(translate|scale)\(([^)]*)\)/g;
while ((Ga = Ha.exec(Ea.transform || ""))) { var Ia = Ga[2].split(/[\s,]+/).map(Number); if (Ga[1] === "translate") { Fa.tx += Fa.k * (Ia[0] || 0); Fa.ty += Fa.k * (Ia[1] || 0); } else Fa.k *= (Ia[0] || 1); }
var Ja = /url\(#([^)]*)\)/.exec(Ea["clip-path"] || ""), Ka = Ja && wa[Ja[1]];
if (Ka) Fa.c = { x0: Fa.tx + Fa.k * Ka.x0, y0: Fa.ty + Fa.k * Ka.y0, x1: Fa.tx + Fa.k * Ka.x1, y1: Fa.ty + Fa.k * Ka.y1 };
Ba.push(Fa); continue;
}
var La = J(Ca);
if (Da.some || La.display === "none") continue;
aa(xa[1], La, xa[2] || "", Da, ta, ua, va);
}
return { cel: ua, caixa: va.x1 >= va.x0 ? va : null };
}
function aa(ra, sa, ta, ua, va, wa, xa) {
var ya = /rotate\(\s*(-?[\d.]+)(?:[\s,]+(-?[\d.]+)[\s,]+(-?[\d.]+))?/.exec(sa.transform || ""), za = /translate\(\s*(-?[\d.]+)(?:[\s,]+(-?[\d.]+))?/.exec(sa.transform || "");
var Aa = sa.fill != null && sa.fill !== "none" && !/^(#fff(fff)?|white)$/i.test(sa.fill), Ba = sa.stroke != null && sa.stroke !== "none";
function Ca(Ua, Va) {
if (ya) { var Wa = +ya[1] * Math.PI / 180, Xa = +(ya[2] || 0), Ya = +(ya[3] || 0), Za = Ua - Xa, _a = Va - Ya; Ua = Xa + Za * Math.cos(Wa) - _a * Math.sin(Wa); Va = Ya + Za * Math.sin(Wa) + _a * Math.cos(Wa); }
if (za) { Ua += +za[1]; Va += +(za[2] || 0); }
return [ua.tx + ua.k * Ua, ua.ty + ua.k * Va];
}
function Da(Ua) {
var Va = Ua[0], Wa = Ua[1], Xa = ua.c;
if (!isFinite(Va) || !isFinite(Wa) || (Xa && (Va < Xa.x0 || Va > Xa.x1 || Wa < Xa.y0 || Wa > Xa.y1))) return;
wa[Math.floor(Va / va) + ":" + Math.floor(Wa / va)] = 1;
if (Va < xa.x0) xa.x0 = Va; if (Va > xa.x1) xa.x1 = Va; if (Wa < xa.y0) xa.y0 = Wa; if (Wa > xa.y1) xa.y1 = Wa;
}
function Ea(Ua, Va) { var Wa = Math.sqrt((Va[0] - Ua[0]) * (Va[0] - Ua[0]) + (Va[1] - Ua[1]) * (Va[1] - Ua[1])), Xa = Math.max(1, Math.ceil(Wa / (va / 2))); for (var Ya = 0; Ya <= Xa; Ya++) Da([Ua[0] + (Va[0] - Ua[0]) * Ya / Xa, Ua[1] + (Va[1] - Ua[1]) * Ya / Xa]); }
function Fa(Ua) { for (var Va = 0; Va + 1 < Ua.length; Va++) Ea(Ca(Ua[Va][0], Ua[Va][1]), Ca(Ua[Va + 1][0], Ua[Va + 1][1])); }
function Ga(Ua, Va, Wa, Xa) { var Ya = Math.max(1, Math.ceil((Xa - Va) * ua.k / (va / 2))); for (var Za = 0; Za <= Ya; Za++) { var _a = Va + (Xa - Va) * Za / Ya; Ea(Ca(Ua, _a), Ca(Wa, _a)); } }
var Ha = e(sa.x, 0), Ia = e(sa.y, 0), Ja, Ka, La = [], Ma;
if (ra === "line") Fa([[e(sa.x1, 0), e(sa.y1, 0)], [e(sa.x2, 0), e(sa.y2, 0)]]);
else if (ra === "text") {
if (!ta.replace(/\s/g, "")) return;
var Na = e(sa["font-size"], 2.5); Ja = S(ta, Na, /bold|[6-9]00/.test(sa["font-weight"] || "")); var Oa = sa["text-anchor"] === "middle" ? Ha - Ja / 2 : (sa["text-anchor"] === "end" ? Ha - Ja : Ha);
Ga(Oa, Ia - Na * 0.72, Oa + Ja, Ia);
} else if (ra === "rect" || ra === "image") {
Ja = e(sa.width, 0); Ka = e(sa.height, 0);
if (ra === "image" || Aa) Ga(Ha, Ia, Ha + Ja, Ia + Ka); else if (Ba) Fa([[Ha, Ia], [Ha + Ja, Ia], [Ha + Ja, Ia + Ka], [Ha, Ia + Ka], [Ha, Ia]]);
} else if (ra === "circle" || ra === "ellipse") {
var Pa = e(sa.cx, 0), Qa = e(sa.cy, 0), Ra = e(sa.r != null ? sa.r : sa.rx, 0), Sa = e(sa.r != null ? sa.r : sa.ry, 0);
if (!Aa && !Ba) return;
for (Ma = 0; Ma <= 24; Ma++) La.push([Pa + Ra * Math.cos(Ma * Math.PI / 12), Qa + Sa * Math.sin(Ma * Math.PI / 12)]);
Fa(La); if (Aa) Ga(Pa - Ra * 0.7, Qa - Sa * 0.7, Pa + Ra * 0.7, Qa + Sa * 0.7);
} else if (Aa || Ba) {
if (ra === "path") ba(sa.d || "").forEach(Fa);
else { var Ta = (sa.points || "").match(/-?\d*\.?\d+(?:e-?\d+)?/g) || []; for (Ma = 0; Ma + 1 < Ta.length; Ma += 2) La.push([+Ta[Ma], +Ta[Ma + 1]]); if (ra === "polygon" && La.length) La.push(La[0]); Fa(La); }
}
}
function ba(ra) {
var sa = /([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/gi, ta, ua = [], va = null, wa = 0, xa = 0, ya = 0, za = 0, Aa = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7 };
while ((ta = sa.exec(ra))) {
var Ba = ta[1].toUpperCase(), Ca = ta[1] !== Ba, Da = (ta[2].match(/-?\d*\.?\d+(?:e-?\d+)?/g) || []).map(Number), Ea = Aa[Ba];
if (Ba === "Z") { if (va) va.push([ya, za]); wa = ya; xa = za; continue; }
for (var Fa = 0; Ea && Fa + Ea <= Da.length; Fa += Ea) {
if (Ba === "H") wa = Ca ? wa + Da[Fa] : Da[Fa];
else if (Ba === "V") xa = Ca ? xa + Da[Fa] : Da[Fa];
else { wa = Ca ? wa + Da[Fa + Ea - 2] : Da[Fa + Ea - 2]; xa = Ca ? xa + Da[Fa + Ea - 1] : Da[Fa + Ea - 1]; }
if (Ba === "M" && Fa === 0) { va = [[wa, xa]]; ua.push(va); ya = wa; za = xa; } else if (va) va.push([wa, xa]);
}
}
return ua;
}
function ca(ra, sa) { var ta = 0, ua; for (ua in ra) if (sa[ua]) ta++; return ta; }
function da(ra, sa) {
var ta = L(ra).filter(function (ua) { return ua.texto.replace(/[\d\s:.]/g, "").length > 2; }).sort(function (ua, va) { return va.tam - ua.tam || va.texto.length - ua.texto.length; });
return ta.length ? ta[0].texto : sa;
}
function ea(ra, sa) { var ta = sa && sa.em; return !!ta && [ra.x, ra.y, ra.w, ra.h].every(function (ua, va) { return Math.abs(ua - ta[va]) <= m.tolAnc; }); }
var fa = null;
function ga(ra, sa) {
var ta = c(ra), ua = x(sa), va = JSON.stringify(ua);
if (fa && fa.s === ta && fa.a === va) return f(fa.r);
var wa = ha(ta, ua); fa = { s: ta, a: va, r: f(wa) }; return wa;
}
function ha(ra, sa) {
var ta = [], ua = [], va = K(ra);
if (!va.some(function (Fa) { return sa.vistas[Fa.chave] && sa.vistas[Fa.chave].vp; })) return { aj: sa, recusados: ta, cruzando: ua };
function wa(Fa) { return da(ra.slice(va[Fa].corpoIni, va[Fa].corpoFim), va[Fa].chave); }
function xa(Fa, Ga) { return Fa !== Ga && ca(Aa[Fa], Aa[Ga]) >= m.celMin && ca(ya[Fa], ya[Ga]) < m.celMin; }
var ya = va.map(function (Fa) { return $(ra.slice(Fa.ini, Fa.fim)).cel; });
function za(Fa) { var Ga = sa.vistas[Fa.chave], Ha = Ga ? ja(ra, Fa, Ga, 0) : null; return $(Ha ? Ha + "</g>" : ra.slice(Fa.ini, Fa.fim)).cel; }
var Aa = va.map(za), Ba = true;
while (Ba) {
Ba = false;
for (var Ca = 0; Ca < va.length && !Ba; Ca++) {
var Da = sa.vistas[va[Ca].chave]; if (!Da || !Da.vp || ea(va[Ca], Da.vp)) continue;
for (var Ea = 0; Ea < va.length && !Ba; Ea++) {
if (!xa(Ca, Ea)) continue;
ta.push({ chave: va[Ca].chave, nome: wa(Ca), com: wa(Ea) });
delete Da.vp; if (!Object.keys(Da).length) delete sa.vistas[va[Ca].chave];
Aa[Ca] = za(va[Ca]); Ba = true;
}
}
}
va.forEach(function (Fa, Ga) {
var Ha = sa.vistas[Fa.chave]; if (!Ha || !Ha.vp) return;
for (var Ia = 0; Ia < va.length; Ia++) if (xa(Ga, Ia)) { ua.push({ chave: Fa.chave, nome: wa(Ga), com: wa(Ia) }); return; }
});
return { aj: sa, recusados: ta, cruzando: ua };
}
function ia(ra, sa, ta, ua) {
var va = c(ra), wa = ga(va, sa), xa = wa.aj, ya = K(va), za = false;
if (ta) wa.recusados.forEach(function (Ea) { ta.push(Ea); });
if (ua) wa.cruzando.forEach(function (Ea) { ua.push(Ea); });
if (!Object.keys(xa.vistas).length || !ya.length) return va;
for (var Aa = ya.length - 1; Aa >= 0; Aa--) {
var Ba = ya[Aa], Ca = xa.vistas[Ba.chave]; if (!Ca) continue;
var Da = ja(va, Ba, Ca, Aa); if (Da == null) continue;
va = va.slice(0, Ba.ini) + Da + va.slice(Ba.corpoFim); za = true;
}
return za ? va : va;
}
function ja(ra, sa, ta, ua) {
if (Object.keys(ta).length === 1 && ta.moldura && !ka(sa, ta.moldura)) return null;
var va = ra.slice(sa.corpoIni, sa.corpoFim), wa = sa.abertura;
if (ta.rot) va = O(va, ta.rot).corpo;
if (ta.oculto && ta.oculto.camadas.length) va = P(va, ta.oculto.camadas);
if (ta.vp) {
var xa = ta.vp.k, ya = sa.x + ta.vp.dx - xa * sa.x, za = sa.y + ta.vp.dy - xa * sa.y;
wa = wa.replace(/>$/, ' transform="translate(' + g(ya, 3) + " " + g(za, 3) + ") scale(" + g(xa, 4) + ')" data-aj="vp">');
wa = wa.replace(/data-x="[^"]*"/, 'data-x="' + g(sa.x + ta.vp.dx, 3) + '"').replace(/data-y="[^"]*"/, 'data-y="' + g(sa.y + ta.vp.dy, 3) + '"')
.replace(/data-w="[^"]*"/, 'data-w="' + g(sa.w * xa, 3) + '"').replace(/data-h="[^"]*"/, 'data-h="' + g(sa.h * xa, 3) + '"');
var Aa = /^1:(\d+)$/.exec(sa.escala);
if (Aa && xa !== 1) {
var Ba = Math.max(1, Math.round(+Aa[1] / xa));
wa = wa.replace(/data-escala="[^"]*"/, 'data-escala="1:' + Ba + '"');
va = Z(va, xa);
}
}
var Ca = ka(sa, ta.moldura);
if (Ca || ta.titulos) {
var Da = ta.vp ? ta.vp.k : 1, Ea = sa.x + (ta.vp ? ta.vp.dx : 0), Fa = sa.y + (ta.vp ? ta.vp.dy : 0), Ga = "", Ha = R(va);
if (Ha) { va = Ha.corpo; Ga = Y(X(sa, Ca, ta.titulos, Ha)); }
if (Ca) {
var Ia = "hid-mold-" + (i(sa.chave) || "v") + "-" + ua;
wa = wa.replace(/data-x="[^"]*"/, 'data-x="' + g(Ea + Da * (Ca.x0 - sa.x), 3) + '"').replace(/data-y="[^"]*"/, 'data-y="' + g(Fa + Da * (Ca.y0 - sa.y), 3) + '"')
.replace(/data-w="[^"]*"/, 'data-w="' + g(Da * (Ca.x1 - Ca.x0), 3) + '"').replace(/data-h="[^"]*"/, 'data-h="' + g(Da * (Ca.y1 - Ca.y0), 3) + '"');
va = '<clipPath id="' + Ia + '"><rect x="' + g(Ca.x0, 3) + '" y="' + g(Ca.y0, 3) + '" width="' + g(Ca.x1 - Ca.x0, 3) + '" height="' + g(Ca.y1 - Ca.y0, 3) + '"/></clipPath><g clip-path="url(#' + Ia + ')" data-aj="moldura">' + va + "</g>" + Ga;
} else va += Ga;
}
if (wa.indexOf('data-aj="') < 0) wa = wa.replace(/>$/, ' data-aj="1">');
return wa + va;
}
function ka(ra, sa) {
if (!sa || !ra || !(ra.w > 0 && ra.h > 0)) return null;
var ta = { x0: Math.max(ra.x, ra.x + sa.rx0), y0: Math.max(ra.y, ra.y + sa.ry0), x1: Math.min(ra.x + ra.w, ra.x + sa.rx1), y1: Math.min(ra.y + ra.h, ra.y + sa.ry1) }, ua = Math.min(m.moldMin, ra.w, ra.h);
if (ta.x1 - ta.x0 < ua - m.tolMold || ta.y1 - ta.y0 < ua - m.tolMold) return null;
if (ta.x0 <= ra.x + m.tolMold && ta.y0 <= ra.y + m.tolMold && ta.x1 >= ra.x + ra.w - m.tolMold && ta.y1 >= ra.y + ra.h - m.tolMold) return null;
return ta;
}
function la(ra, sa) {
var ta = sa && sa.vp ? sa.vp : { dx: 0, dy: 0, k: 1 }, ua = ta.k, va = ra.x + ta.dx, wa = ra.y + ta.dy, xa = ka(ra, sa && sa.moldura);
var ya = xa || { x0: ra.x, y0: ra.y, x1: ra.x + ra.w, y1: ra.y + ra.h };
return { x: va + ua * (ya.x0 - ra.x), y: wa + ua * (ya.y0 - ra.y), w: ua * (ya.x1 - ya.x0), h: ua * (ya.y1 - ya.y0), k: ua, ox: va, oy: wa, mold: xa };
}
function ma(ra, sa, ta, ua) {
var va = ka(ra, sa) || { x0: ra.x, y0: ra.y, x1: ra.x + ra.w, y1: ra.y + ra.h }, wa = Math.min(m.moldMin, ra.w, ra.h), xa = { x0: va.x0, y0: va.y0, x1: va.x1, y1: va.y1 };
function ya(Fa, Ga, Ha) { var Ia = Math.round(Fa / m.passo) * m.passo; if (Math.abs(Ia - Ga) <= m.snap) Ia = Ga; else if (Math.abs(Ia - Ha) <= m.snap) Ia = Ha; return Ia; }
var za = ra.x, Aa = ra.x + ra.w, Ba = ra.y, Ca = ra.y + ra.h, Da = e(ua && ua.dx, 0), Ea = e(ua && ua.dy, 0);
if (ta.indexOf("w") >= 0) xa.x0 = Math.min(Math.max(za, ya(va.x0 + Da, za, Aa)), va.x1 - wa);
if (ta.indexOf("e") >= 0) xa.x1 = Math.max(Math.min(Aa, ya(va.x1 + Da, za, Aa)), va.x0 + wa);
if (ta.indexOf("n") >= 0) xa.y0 = Math.min(Math.max(Ba, ya(va.y0 + Ea, Ba, Ca)), va.y1 - wa);
if (ta.indexOf("s") >= 0) xa.y1 = Math.max(Math.min(Ca, ya(va.y1 + Ea, Ba, Ca)), va.y0 + wa);
return { rx0: g(xa.x0 - ra.x, 2), ry0: g(xa.y0 - ra.y, 2), rx1: g(xa.x1 - ra.x, 2), ry1: g(xa.y1 - ra.y, 2) };
}
function na(ra, sa, ta, ua) {
var va = c(ra && (ra.ambienteBim || ra.nomeBase || ra.nome || ra.id)), wa = c(sa && (sa.id != null ? sa.id : sa)), xa = c(ta && (ta.nome != null ? ta.nome : ta));
return [ua || "persp", i(va) || "-", i(wa) || "-", i(xa) || "-"].join("|");
}
function oa(ra) { return "iso|" + (i(ra) || "-"); }
function pa(ra, sa, ta) { return [i(ra) || "bloco", i(sa) || "-"].join("|") + "#" + (ta || 1); }
var qa = { VERSAO: 1, K: m, PARTES: l, VISTAS: k, vazio: n, normalizar: x, ler: z, gravar: A, chaveObra: y, ajusteDe: B, definir: C, voltarAutomatico: D,
rasterMuda: E, moldoEfetivo: ka, retanguloVista: la, moverBorda: ma, titulosDoBloco: _, azDeCamera: F, anguloDe: H, quadranteDe: I, aplicarSvg: ia, semSobreposicao: ga, blocosDoSvg: N, chaveVista: na, chaveIso: oa, chaveBloco: pa, slug: i,
_int: { tintaDaVista: $, emComum: ca, celulasDosTitulos: U, acharBlocos: K, textosDe: L, caixaTitulo: T, tintaNaCelula: W, titulosDoBloco: _, tirarTitulos: R, camadasDe: M, moverRotulos: O, ocultarCamadas: P, atributos: J } };
a.HidPranchasEdit = qa;
if (typeof module !== "undefined" && module.exports) module.exports = qa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
