/*RA:c16764f7fb2d5e75461f1952dd7e811c:c08c4ab03c35755b955996c0d80ab31c*/
(function (a) {
"use strict";
function b(aa, ba) {
if (a[aa]) return a[aa];
if (typeof require === "function") { try { return require(ba); } catch (ca) { } }
return null;
}
function c() { return b("BimDxf", "./bimdxf.js"); }
function d() { return b("AcoPranchas", "./acopranchas.js"); }
function e() { return b("ArqEstilo", "./arqestilo.js"); }
function f(aa) { return aa == null ? "" : String(aa); }
var g = "000000ff0000ffff0000ff0000ffff0000ffff00ffffffff808080c0c0c0ff0000ff7f7fa50000a552527f00007f3f3f4c00004c2626260000261313ff3f00ff9f7fa52900a567527f1f007f4f3f4c13004c2f26260900261713ff7f00ffbf7fa55200a57c527f3f007f5f3f4c26004c3926261300261c13ffbf00ffdf7fa57c00a591527f5f007f6f3f4c39004c4226261c00262113ffff00ffff7fa5a500a5a5527f7f007f7f3f4c4c004c4c26262600262613bfff00dfff7f7ca50091a5525f7f006f7f3f394c00424c261c26002126137fff00bfff7f52a5007ca5523f7f005f7f3f264c00394c261326001c26133fff009fff7f29a50067a5521f7f004f7f3f134c002f4c2609260017261300ff007fff7f00a50052a552007f003f7f3f004c00264c2600260013261300ff3f7fff9f00a52952a567007f1f3f7f4f004c13264c2f00260913581700ff7f7fffbf00a55252a57c007f3f3f7f5f004c26264c3900261313581c00ffbf7fffdf00a57c52a591007f5f3f7f6f004c39264c4200261c13585800ffff7fffff00a5a552a5a5007f7f3f7f7f004c4c264c4c00262613585800bfff7fdfff007ca55291a5005f7f3f6f7f00394c26427e001c26135858007fff7fbfff0052a5527ca5003f7f3f5f7f00264c26397e001326131c58003fff7f9fff0029a55267a5001f7f3f4f7f00134c262f7e0009261317580000ff7f7fff0000a55252a500007f3f3f7f00004c26267e0000261313583f00ff9f7fff2900a56752a51f007f4f3f7f13004c2f267e0900261713587f00ffbf7fff5200a57c52a53f007f5f3f7f26004c39267e1300261c1358bf00ffdf7fff7c00a59152a55f007f6f3f7f39004c42264c1c0026581358ff00ffff7fffa500a5a552a57f007f7f3f7f4c004c4c264c260026581358ff00bfff7fdfa5007ca552917f005f7f3f6f4c00394c264226001c581358ff007fff7fbfa50052a5527c7f003f7f3f5f4c00264c263926001358131cff003fff7f9fa50029a552677f001f7f3f4f4c00134c262f260009581317333333505050696969828282bebebeffffff";
function h(aa) { var ba = g.substr(aa * 6, 6); return [parseInt(ba.substr(0, 2), 16), parseInt(ba.substr(2, 2), 16), parseInt(ba.substr(4, 2), 16)]; }
function i(aa) {
var ba = f(aa).trim().toLowerCase(), ca;
if ((ca = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(ba))) return [parseInt(ca[1] + ca[1], 16), parseInt(ca[2] + ca[2], 16), parseInt(ca[3] + ca[3], 16)];
if ((ca = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/.exec(ba))) return [parseInt(ca[1], 16), parseInt(ca[2], 16), parseInt(ca[3], 16)];
if (ba === "black") return [0, 0, 0];
return null;
}
function j(aa) { return [0, 1, 2].map(function (ba) { var ca = aa[ba].toString(16); return ca.length < 2 ? "0" + ca : ca; }).join(""); }
function k(aa) { var ba = f(aa).trim().toLowerCase(); return ba === "#fff" || ba === "#ffffff" || ba === "white"; }
var l = "0.14", m = "https://ftp.gnu.org/gnu/libredwg/libredwg-0.14.tar.xz";
var n = [0, 5, 9, 13, 15, 18, 20, 25, 30, 35, 40, 50, 53, 60, 70, 80, 90, 100, 106, 120, 140, 158, 200, 211];
var o = [0, 0.05, 0.09, 0.10, 0.13, 0.15, 0.18, 0.20, 0.25, 0.30, 0.35, 0.40, 0.45, 0.50, 0.53, 0.60, 0.65, 0.70, 0.80, 0.90, 1.00, 1.06, 1.20, 1.40, 1.58, 2.00, 2.11];
function p(aa) {
var ba = Math.round((+aa || 0) * 100), ca = n[0];
n.forEach(function (da) { var ea = Math.abs(da - ba), fa = Math.abs(ca - ba); if (ea < fa || (ea === fa && da > ca)) ca = da; });
return ca;
}
function q(aa) { for (var ba = 0; ba < o.length; ba++) if (Math.round(o[ba] * 100) === aa) return ba; return 0; }
function r(aa) {
var ba = f(aa); if (ba.normalize) ba = ba.normalize("NFD").replace(/[̀-ͯ]/g, "");
return ba.replace(/[\r\n]+/g, " ").replace(/"/g, "'").replace(/[^\x20-\x7e]/g, "?");
}
function s(aa) { return (Math.round(aa * 100) / 100).toFixed(2); }
function t(aa) { var ba = a.DxfRaster; return !!(ba && ba.faixaLogo && ba.faixaLogo(aa)); }
function u(aa, ba) {
var ca = {}; (aa || []).forEach(function (ia) { ca[ia.aci] = ia; });
var da = ['description="' + r(ba), "aci_table_available=TRUE", "scale_factor=1.0", "apply_factor=FALSE", "custom_lineweight_display_units=0", "aci_table{"], ea;
for (ea = 0; ea < 255; ea++) da.push(" " + ea + '="Color_' + (ea + 1));
da.push("}"); da.push("plot_style{");
for (ea = 0; ea < 255; ea++) {
var fa = ca[ea + 1], ga = fa ? fa.rgb : (t(ea + 1) ? h(ea + 1) : [0, 0, 0]), ha = ((0xC3 << 24) | (ga[0] << 16) | (ga[1] << 8) | ga[2]) | 0;
da.push(" " + ea + "{", '  name="Color_' + (ea + 1), '  localized_name="Color_' + (ea + 1), '  description="', "  color=" + ha, "  mode_color=" + ha, "  color_policy=5",
"  physical_pen_number=0", "  virtual_pen_number=0", "  screen=100", "  linepattern_size=0.5", "  linetype=31", "  adaptive_linetype=TRUE",
"  lineweight=" + (fa ? q(fa.lw) : 0), "  fill_style=73", "  end_style=4", "  join_style=5", " }");
}
da.push("}"); da.push("custom_lineweight_table{");
o.forEach(function (ia, ja) { da.push(" " + ja + "=" + s(ia)); });
da.push("}");
return da.join("\n") + "\n\u0000";
}
function v(aa) { var ba = 1, ca = 0, da; for (da = 0; da < aa.length; da++) { ba = (ba + aa[da]) % 65521; ca = (ca + ba) % 65521; } return ((ca << 16) | ba) >>> 0; }
function w(aa) {
var ba = aa.length, ca = Math.max(1, Math.ceil(ba / 65535)), da = new Uint8Array(2 + ba + ca * 5 + 4), ea = 0, fa, ga;
da[ea++] = 0x78; da[ea++] = 0x01;
for (ga = 0; ga < ca; ga++) {
var ha = ga * 65535, ia = Math.min(65535, ba - ha);
da[ea++] = ga === ca - 1 ? 1 : 0; da[ea++] = ia & 255; da[ea++] = ia >> 8; da[ea++] = (~ia) & 255; da[ea++] = ((~ia) >> 8) & 255;
for (fa = 0; fa < ia; fa++) da[ea++] = aa[ha + fa];
}
var ja = v(aa); da[ea++] = (ja >>> 24) & 255; da[ea++] = (ja >>> 16) & 255; da[ea++] = (ja >>> 8) & 255; da[ea++] = ja & 255;
return da;
}
var x = "PIAFILEVERSION_2.0,CTBVER1,compress\r\npmzlibcodec";
function y(aa) {
var ba = new Uint8Array(aa.length), ca; for (ca = 0; ca < aa.length; ca++) ba[ca] = aa.charCodeAt(ca) & 255;
var da = w(ba), ea = x.length, fa = new Uint8Array(ea + 12 + da.length);
for (ca = 0; ca < ea; ca++) fa[ca] = x.charCodeAt(ca);
function ga(ha, ia) { fa[ha] = ia & 255; fa[ha + 1] = (ia >>> 8) & 255; fa[ha + 2] = (ia >>> 16) & 255; fa[ha + 3] = (ia >>> 24) & 255; }
ga(ea, v(da)); ga(ea + 4, ba.length); ga(ea + 8, da.length);
fa.set(da, ea + 12);
return fa;
}
function z(aa) {
var ba = f(aa), ca = { descricao: "", lineweights: [], estilos: [] }, da = /^description="([^\n]*)/.exec(ba);
if (da) ca.descricao = da[1];
var ea = ba.indexOf("plot_style{"), fa = ba.indexOf("custom_lineweight_table{");
var ga = ba.slice(fa).split("\n"), ha;
for (ha = 1; ha < ga.length; ha++) { var ia = /^ (\d+)=([\d.]+)$/.exec(ga[ha]); if (ia) ca.lineweights[+ia[1]] = parseFloat(ia[2]); }
var ja = / (\d+)\{\n  name="Color_(\d+)\n[\s\S]*?  color=(-?\d+)\n[\s\S]*?  lineweight=(\d+)\n/g, ka;
var la = ba.slice(ea, fa);
while ((ka = ja.exec(la))) ca.estilos.push({ aci: +ka[2], cor: +ka[3], lw: +ka[4], lwMm: ca.lineweights[+ka[4]] });
return ca;
}
var A = [["A0", 1189, 841], ["A1", 841, 594], ["A2", 594, 420], ["A3", 420, 297], ["A4", 297, 210]];
function B(aa, ba) {
for (var ca = 0; ca < A.length; ca++) {
var da = A[ca];
if ((Math.abs(aa - da[1]) < 1.5 && Math.abs(ba - da[2]) < 1.5) || (Math.abs(aa - da[2]) < 1.5 && Math.abs(ba - da[1]) < 1.5)) {
var ea = aa >= ba ? Math.max(da[1], da[2]) : Math.min(da[1], da[2]), fa = aa >= ba ? Math.min(da[1], da[2]) : Math.max(da[1], da[2]);
return "ISO_full_bleed_" + da[0] + "_(" + ea.toFixed(2) + "_x_" + fa.toFixed(2) + "_MM)";
}
}
return "RA_" + Math.round(aa) + "_x_" + Math.round(ba) + "_MM";
}
function C(aa) { var ba = {}, ca = /([\w:-]+)="([^"]*)"/g, da; while ((da = ca.exec(aa))) ba[da[1]] = da[2]; return ba; }
function D(aa) { return f(aa).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&amp;/g, "&"); }
function E(aa, ba) { var ca = d(); return ca && ca.largTexto ? ca.largTexto(aa, ba) : 0.6 * ba * aa.length; }
function F(aa) {
var ba = f(aa).match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g); if (!ba) return null;
var ca = [], da = 0, ea = "", fa = null, ga, ha = null;
function ia() { return parseFloat(ba[da++]); }
while (da < ba.length) {
if (/^[A-Za-z]$/.test(ba[da])) { ea = ba[da++]; if (!/^[MLQZmlqz]$/.test(ea)) return null; if (ea === "Z" || ea === "z") { fa = ha; continue; } }
else if (!ea) return null;
var ja = ea === ea.toLowerCase(), ka = ea.toUpperCase(), la = ja && fa ? fa[0] : 0, ma = ja && fa ? fa[1] : 0;
if (ka === "M" || ka === "L") { fa = [la + ia(), ma + ia()]; ca.push(fa); if (ka === "M" && !ha) ha = fa; ea = ja ? "l" : "L"; }
else if (ka === "Q" && fa) { var na = [la + ia(), ma + ia()], oa = [la + ia(), ma + ia()]; for (ga = 1; ga <= 8; ga++) { var pa = ga / 8; ca.push([(1 - pa) * (1 - pa) * fa[0] + 2 * (1 - pa) * pa * na[0] + pa * pa * oa[0], (1 - pa) * (1 - pa) * fa[1] + 2 * (1 - pa) * pa * na[1] + pa * pa * oa[1]]); } fa = oa; }
else return null;
}
if (ca.length < 2) return null;
for (ga = 0; ga < ca.length; ga++) if (!isFinite(ca[ga][0] + ca[ga][1])) return null;
return ca.map(function (qa) { return Math.round(qa[0] * 1000) / 1000 + "," + Math.round(qa[1] * 1000) / 1000; }).join(" ");
}
function G(aa) {
aa = f(aa); if (/[^MLZ\d\s.,eE+-]/.test(aa) || aa.split("M").length < 3) return null;
var ba = aa.split("M").slice(1).map(function (ca) { var da = ca.replace(/[LZ,]/g, " ").trim().split(/\s+/).map(Number), ea = []; for (var fa = 0; fa + 1 < da.length; fa += 2) ea.push([da[fa], da[fa + 1]]); return ea; }).filter(function (ca) { return ca.length > 1; });
return ba.length && ba.every(function (ca) { return ca.every(function (da) { return isFinite(da[0] + da[1]); }); }) ? ba : null;
}
function H(aa) {
var ba = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(aa) || [], ca = +ba[1] || 0, da = +ba[2] || 0;
var ea = /<(\/?)(g|line|polygon|polyline|rect|circle|text|path)\b([^>]*?)(\/?)>([^<]*)/g, fa, ga = [{ tx: 0, ty: 0, area: null, carimbo: false, bloco: null }], ha = [], ia = [], ja = 0;
while ((fa = ea.exec(aa))) {
var ka = fa[1] === "/", la = fa[2], ma = ka ? {} : C(fa[3]), na = fa[4] === "/", oa = ga[ga.length - 1];
if (la === "g") {
if (ka) { if (ga.length > 1) ga.pop(); continue; }
var pa = { tx: oa.tx, ty: oa.ty, area: oa.area, carimbo: oa.carimbo, bloco: oa.bloco };
var qa = /translate\(\s*([-\d.eE]+)[\s,]+([-\d.eE]+)\s*\)/.exec(ma.transform || ""); if (qa) { pa.tx += +qa[1]; pa.ty += +qa[2]; }
if (ma["data-corpo"]) pa.area = "corpo";
if (ma["data-folha-moldura"]) pa.area = "moldura";
if (ma["data-carimbo"]) pa.carimbo = true;
if (ma["data-bloco"] != null) {
var ra = /^1:(\d+)$/.exec(f(ma["data-escala"]));
var sa = { id: ma["data-bloco"], esc: ra ? +ra[1] : 0, x: +ma["data-x"], y: +ma["data-y"], w: +ma["data-w"], h: +ma["data-h"], prims: [] };
ia.push(sa); pa.bloco = sa;
}
if (!na) ga.push(pa);
continue;
}
if (ka) continue;
var ta = { tag: la, a: ma, s: la === "text" ? fa[5] : "", tx: oa.tx, ty: oa.ty, area: oa.area, carimbo: oa.carimbo, bloco: oa.bloco };
var ua = ma.fill, va = ma.stroke;
var wa = la === "path" ? G(ma.d) : null;
if (wa) {
if (ua && ua !== "none" && !k(ua)) { ta.tag = "polygon"; ma.lacos = wa; ma.points = wa.map(function (ya) { return ya.map(function (za) { return za.join(","); }).join(" "); }).join(" "); ha.push(ta); if (ta.bloco) ta.bloco.prims.push(ta); }
else if (va && va !== "none") wa.forEach(function (ya) { var za = {}, Aa; for (Aa in ma) if (Aa !== "d") za[Aa] = ma[Aa]; za.points = ya.map(function (Ca) { return Ca.join(","); }).join(" "); var Ba = { tag: "polyline", a: za, s: "", tx: ta.tx, ty: ta.ty, area: ta.area, carimbo: ta.carimbo, bloco: ta.bloco }; ha.push(Ba); if (Ba.bloco) Ba.bloco.prims.push(Ba); });
continue;
}
if (la === "path") { var xa = F(ma.d); if (!xa) { ja++; continue; } la = "polyline"; ma.points = xa; ta.tag = la; ta.a = ma; }
if (la !== "text" && (!va || va === "none") && (!ua || ua === "none" || k(ua))) continue;
if (la === "text" && !D(ta.s).trim()) continue;
ha.push(ta); if (ta.bloco) ta.bloco.prims.push(ta);
}
return { W: ca, H: da, prims: ha, blocos: ia, pathsDescartados: ja };
}
function I(aa) { return f(aa).trim().split(/[\s,]+/).filter(Boolean).map(Number); }
function J(aa) {
var ba = aa.a, ca, da, ea, fa, ga, ha;
if (aa.tag === "line") { ca = Math.min(+ba.x1, +ba.x2); ea = Math.max(+ba.x1, +ba.x2); da = Math.min(+ba.y1, +ba.y2); fa = Math.max(+ba.y1, +ba.y2); }
else if (aa.tag === "polygon" || aa.tag === "polyline") { ha = I(ba.points); ca = da = Infinity; ea = fa = -Infinity; for (ga = 0; ga + 1 < ha.length; ga += 2) { ca = Math.min(ca, ha[ga]); ea = Math.max(ea, ha[ga]); da = Math.min(da, ha[ga + 1]); fa = Math.max(fa, ha[ga + 1]); } }
else if (aa.tag === "rect") { ca = +ba.x; da = +ba.y; ea = ca + (+ba.width); fa = da + (+ba.height); }
else if (aa.tag === "circle") { ca = +ba.cx - (+ba.r); ea = +ba.cx + (+ba.r); da = +ba.cy - (+ba.r); fa = +ba.cy + (+ba.r); }
else {
var ia = D(aa.s), ja = +ba["font-size"] || 2.5, ka = E(ia, ja), la = +ba.x, ma = +ba.y, na = ba["text-anchor"];
var oa = na === "end" ? la - ka : na === "middle" ? la - ka / 2 : la;
if (/rotate/.test(ba.transform || "")) { ca = la - ka; ea = la + ka; da = ma - ka; fa = ma + ka; } else { ca = oa; ea = oa + ka; da = ma - ja * 0.75; fa = ma + ja * 0.25; }
}
if (!isFinite(ca + ea + da + fa)) return null;
return [ca + aa.tx, da + aa.ty, ea + aa.tx, fa + aa.ty];
}
function K(aa, ba) { if (!ba) return aa; if (!aa) return ba.slice(); return [Math.min(aa[0], ba[0]), Math.min(aa[1], ba[1]), Math.max(aa[2], ba[2]), Math.max(aa[3], ba[3])]; }
function L(aa, ba) { return 2 * Math.pow(aa[0] - ba[0], 2) + 4 * Math.pow(aa[1] - ba[1], 2) + 3 * Math.pow(aa[2] - ba[2], 2); }
function M(aa) { return aa[0] <= 40 && aa[1] <= 40 && aa[2] <= 40; }
function N(aa) {
if (aa._pf) return aa._pf;
var ba = [], ca = {}, da;
function ea(ia, ja) {
var ka = 0, la = Infinity;
for (var ma = 10; ma <= 255; ma++) {
if (ca[ma] || S[ma] || Q[ma]) continue;
if (ma >= 250 && !(ja && ma >= 252)) continue;
var na = L(h(ma), ia); if (na < la) { la = na; ka = ma; }
}
return ka;
}
function fa(ia, ja, ka, la) { var ma = { aci: ka, rgb: ia, lw: ja, nome: la || "", key: la + "|" + ja }; ca[ka] = 1; ba.push(ma); return ma; }
var ga = aa.pretaAci || P;
Object.keys(P).map(Number).sort(function (ia, ja) { return ia - ja; }).forEach(function (ia) { fa([0, 0, 0], ia, ga[ia] || P[ia], "preto"); });
fa([0, 0, 0], 0, 7, "preto");
(aa.pretasExtra || []).forEach(function (ia) { fa([0, 0, 0], ia.lw, ia.aci, "preto"); });
(aa.cinzas || []).forEach(function (ia) { fa(ia.rgb, ia.lw, ia.aci, "cinza"); });
(aa.neutros || []).forEach(function (ia) { fa(ia.rgb, 0, ia.aci, "neutro"); });
(aa.paleta || []).forEach(function (ia) { (ia.lws || []).forEach(function (ja) { fa(ia.rgb, ja, ea(ia.rgb, false), ia.nome); }); });
(aa.cheios || []).forEach(function (ia) { fa(ia.rgb, 0, ea(ia.rgb, true), ia.nome); });
var ha = {
id: aa.id, ctbNome: aa.ctbNome, dxfNome: aa.dxfNome || "CAD.dxf", titulo: aa.titulo || "PRANCHAS", descricao: aa.descricao || "RA Engenharia - plot style por disciplina", pens: ba,
snap: function (ia, ja, ka) {
var la, ma = null, na = Infinity, oa, pa = Math.max(ia[0], ia[1], ia[2]) - Math.min(ia[0], ia[1], ia[2]) < 25;
if (!ja) {
if (M(ia)) return ba.filter(function (ta) { return ta.aci === 7; })[0];
if (pa && aa.neutros && aa.neutros.length) {
if (ia[0] < 100) return ba.filter(function (ta) { return ta.aci === 7; })[0];
ba.forEach(function (ta) { if (ta.nome === "neutro") { var ua = Math.abs(ta.rgb[0] - ia[0]); if (ua < na) { na = ua; ma = ta; } } });
return ma;
}
la = ba.filter(function (ta) { return ta.lw === 0 && ta.aci !== 7 && ta.nome !== "neutro"; });
la.forEach(function (ta) { var ua = L(ta.rgb, ia); if (ua < na) { na = ua; ma = ta; } });
return ma || ba[0];
}
if (M(ia)) la = ba.filter(function (ta) { return ta.nome === "preto" && ta.lw > 0; });
else if (pa && aa.cinzas && aa.cinzas.length) la = ba.filter(function (ta) { return ta.nome === "cinza"; });
else {
var qa = ba.filter(function (ta) { return ta.lw > 0 && ta.nome !== "preto" && ta.nome !== "cinza"; }), ra = null;
qa.forEach(function (ta) { var ua = L(ta.rgb, ia); if (ua < na) { na = ua; ra = ta.nome; } });
la = qa.filter(function (ta) { return ta.nome === ra; });
}
na = Infinity;
for (oa = 0; oa < la.length; oa++) { var sa = Math.abs(la[oa].lw - ja); if (sa < na || (sa === na && la[oa].lw > ma.lw)) { na = sa; ma = la[oa]; } }
return ma || ba[0];
}
};
aa._pf = ha;
return ha;
}
function O(aa) { var ba = N(aa); return y(u(ba.pens, ba.descricao)); }
var P = { 5: 8, 9: 9, 13: 1, 18: 2, 25: 3, 35: 4, 50: 5, 70: 6 };
var Q = { 10: 1, 50: 1, 90: 1, 130: 1, 170: 1, 210: 1, 255: 1 };
var R = [30, 40, 60, 70, 80, 100, 110, 120, 140, 150, 160, 180, 190, 200, 220, 230, 240, 20, 25, 35, 45, 55];
var S = { 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1, 8: 1, 9: 1 };
var T = 5, U = 14;
function V(aa, ba) {
var ca = ba || {}, da = c(), ea = e();
if (!da || !aa || !aa.ok || !aa.folhas || !aa.folhas.length) return null;
var fa = ca.perfil ? N(ca.perfil) : null;
var ga = da.novoDoc({ unidade: "m" }), ha = [], ia = f(ca.ctbNome) || (fa ? fa.ctbNome : "RA_Arquitetura.ctb"), ja = f(ca.dxfNome) || (fa ? fa.dxfNome : "ARQ_CAD.dxf");
ga.escala = 1;
var ka = ea && ea.ALTURA_MAIUSCULA ? ea.ALTURA_MAIUSCULA : 0.727;
var la = [], ma = {}, na = {};
function oa(Ca, Da) {
var Ea = 0, Fa = Infinity, Ga;
for (Ga = 10; Ga <= 255; Ga++) {
if (na[Ga] || S[Ga] || Q[Ga]) continue;
if (Ga >= 250 && !(Da && Ga >= 252)) continue;
var Ha = h(Ga), Ia = 2 * Math.pow(Ha[0] - Ca[0], 2) + 4 * Math.pow(Ha[1] - Ca[1], 2) + 3 * Math.pow(Ha[2] - Ca[2], 2);
if (Ia < Fa) { Fa = Ia; Ea = Ga; }
}
return Ea;
}
function pa(Ca, Da, Ea) {
if (fa) { var Fa = fa.snap(Ca, Da, Ea); if (!ma[Fa.key]) { ma[Fa.key] = Fa; na[Fa.aci] = 1; } return Fa; }
var Ga = Ca[0] <= 40 && Ca[1] <= 40 && Ca[2] <= 40, Ha = (Ga ? "K" : j(Ca)) + "|" + Da;
if (ma[Ha]) return ma[Ha];
var Ia, Ja = Ga ? [0, 0, 0] : Ca;
if (Ga) {
if (Da === 0) Ia = 7;
else if (P[Da]) Ia = P[Da];
else { var Ka = 0; while (Ka < R.length && na[R[Ka]]) Ka++; Ia = Ka < R.length ? R[Ka] : oa(Ca, false); }
} else Ia = oa(Ca, !!Ea);
var La = { aci: Ia, rgb: Ja, lw: Da, key: Ha }; na[Ia] = 1; ma[Ha] = La; la.push(La);
return La;
}
var qa = {}, ra = {};
function sa(Ca, Da, Ea) {
var Fa = Ca + "|" + Da.aci;
if (qa[Fa]) return qa[Fa];
var Ga = ra[Ca] ? Ca + "-A" + Da.aci : Ca;
ra[Ca] = 1;
ga.camada(Ga, 0.18, null, Da.aci);
var Ha = ga.camadas[ga.camada(Ga)]; Ha.lw = Da.lw || 13; Ha.cor = Da.aci; if (Ea) Ha.noplot = true;
qa[Fa] = Ha.nome; return Ha.nome;
}
function ta(Ca) {
var Da = I(Ca["stroke-dasharray"]).filter(function (Fa) { return isFinite(Fa); });
if (!Da.length) return null;
if (Da.length % 2) Da = Da.concat(Da);
var Ea = "TR_" + Da.map(function (Fa) { return String(Math.round(Fa * 100) / 100).replace(".", "p"); }).join("_");
ga.ltype(Ea, Da.map(function (Fa, Ga) { return Ga % 2 ? -Fa : Fa; }));
return Ea;
}
var ua = aa.folhas.map(function (Ca) {
var Da = H(Ca.svg), Ea = Da.prims.filter(function (Ia) { return Ia.area === "corpo"; });
if (Da.pathsDescartados) ha.push(Ca.numero + ": " + Da.pathsDescartados + " traço(s) <path> com comando que o CAD não converte (A, C, S, T, H, V) ficaram de fora.");
var Fa = Da.blocos.slice();
if (!Fa.length && Ea.length) {
var Ga = /^1:(\d+)$/.exec(f(Ca.escala).trim());
if (Ga) { var Ha = { id: Ca.numero, esc: +Ga[1], x: 0, y: 0, w: Da.W, h: Da.H, prims: Ea }; Ea.forEach(function (Ia) { Ia.bloco = Ha; }); Fa.push(Ha); }
else ha.push(Ca.numero + ": escala da folha \"" + f(Ca.escala) + "\" não é uma só; o desenho ficou no layout, em mm de papel.");
}
Fa.forEach(function (Ia) { Ia.bb = null; if (Ia.esc) Ia.prims.forEach(function (Ja) { Ia.bb = K(Ia.bb, J(Ja)); }); });
return { f: Ca, W: Da.W, H: Da.H, prims: Da.prims, blocos: Fa };
});
var va = sa("DEFPOINTS", pa([120, 120, 255], 13), true), wa = va;
var xa = 0, ya = { layouts: [], quadros: [] };
ua.forEach(function (Ca) {
var Da = Ca.blocos.filter(function (Ga) { return Ga.esc && Ga.bb; }).sort(function (Ga, Ha) { return Math.abs(Ga.y - Ha.y) < 20 ? Ga.x - Ha.x : Ga.y - Ha.y; });
Ca.mods = Da;
if (!Da.length) return;
var Ea = 0, Fa = 0;
Da.forEach(function (Ga) {
var Ha = Ga.esc / 1000, Ia = [Ga.bb[0] - 0.5, Ga.bb[1] - 0.5, Ga.bb[2] + 0.5, Ga.bb[3] + 0.5], Ja = (Ia[2] - Ia[0]) * Ha, Ka = (Ia[3] - Ia[1]) * Ha;
Ga.k = Ha; Ga.bb = Ia; Ga.ox = Ea; Ga.oy = xa - Ka; Ga.Mw = Ja; Ga.Mh = Ka;
Ea += Ja + T; if (Ka > Fa) Fa = Ka;
});
ga.texto(wa, 0, xa + 6, 1.2, Ca.f.numero + " - " + f(Ca.f.titulo) + " (" + Ca.f.formato + ", " + f(Ca.f.escala) + ")", 0, false);
Da.forEach(function (Ga) {
var Ha = 0.5;
ga.poli(va, [[Ga.ox - Ha, Ga.oy - Ha], [Ga.ox + Ga.Mw + Ha, Ga.oy - Ha], [Ga.ox + Ga.Mw + Ha, Ga.oy + Ga.Mh + Ha], [Ga.ox - Ha, Ga.oy + Ga.Mh + Ha]], true);
ga.texto(wa, Ga.ox, Ga.oy + Ga.Mh + Ha + 0.3, Math.max(0.3, 4 * Ga.k), Ca.f.numero + " | " + Ga.id + " | 1:" + Ga.esc, 0, false);
ya.quadros.push({ folha: Ca.f.numero, id: Ga.id, esc: Ga.esc, x0: Ga.ox - Ha, y0: Ga.oy - Ha, x1: Ga.ox + Ga.Mw + Ha, y1: Ga.oy + Ga.Mh + Ha });
});
xa -= Fa + U;
});
function za(Ca, Da) {
var Ea = Ca.a, Fa = Ea["data-cam"] || "", Ga = i(Ea.stroke) || [0, 0, 0], Ha = Ea.stroke && Ea.stroke !== "none";
var Ia = parseFloat(Ea["stroke-width"]) || 0.18, Ja = p(Ia) || 5, Ka = Ea.fill && Ea.fill !== "none" && !k(Ea.fill) && i(Ea.fill);
function La(kb, lb) { if (kb && lb) { kb.lt = lb; if (Da.lts) kb.lts = Da.lts; } return kb; }
function Ma(kb, lb) { return Da.pt(kb + Ca.tx, lb + Ca.ty); }
if (Ca.tag === "text") {
var Na = D(Ca.s).trim(), Oa = +Ea["font-size"] || 2.5, Pa = i(Ea.fill) || [0, 0, 0];
var Qa = Ma(+Ea.x, +Ea.y), Ra = /rotate\(([-\d.eE]+)/.exec(Ea.transform || ""), Sa = Ea["text-anchor"];
var Ta = Ca.carimbo ? (/^#4/i.test(Ea.fill || "") ? "RA-CARIMBO-ROTULO" : "RA-CARIMBO-TEXTO") : (Ea["data-cam"] || (Ca.area === "moldura" ? "FOLHA-TEXTO" : "ARQ-TEXTO"));
if (!Ca.carimbo && Pa[0] > 150 && Pa[1] < 60 && Pa[2] < 60) Ta += "-PEND";
var Ua = sa(Ta, pa(Pa, 0));
var Va = ga.texto(Ua, Qa[0], Qa[1], Oa * ka * Da.s, Na, Ra ? -(+Ra[1]) : 0, Sa === "middle");
if (Va) { if (Sa === "end") { Va.direita = true; Va.centro = false; } Va.est = Ca.carimbo ? "RA-ARIAL" : "RA-VERDANA"; }
return;
}
var Wa = null, Xa;
if (Ca.tag === "polygon" || Ca.tag === "polyline") { var Ya = I(Ea.points); Wa = []; for (Xa = 0; Xa + 1 < Ya.length; Xa += 2) Wa.push(Ma(Ya[Xa], Ya[Xa + 1])); }
else if (Ca.tag === "rect") { var Za = +Ea.x, _a = +Ea.y, $a = +Ea.width, ab = +Ea.height; Wa = [Ma(Za, _a), Ma(Za + $a, _a), Ma(Za + $a, _a + ab), Ma(Za, _a + ab)]; }
else if (Ca.tag === "circle" && Ka && !Ha) { var bb = +Ea.cx, cb = +Ea.cy, db = +Ea.r; Wa = []; for (Xa = 0; Xa < 16; Xa++) Wa.push(Ma(bb + db * Math.cos(Xa * Math.PI / 8), cb + db * Math.sin(Xa * Math.PI / 8))); }
var eb = Fa || (Ca.area === "moldura" ? "FOLHA-LINHA" : "ARQ-SIMBOLO");
if (Ca.carimbo) eb = Ja >= 45 ? "RA-CARIMBO-MOLDURA" : "RA-CARIMBO-LINHA";
if (Ka && Wa && Wa.length >= 3) ga.hachura(sa((Ca.carimbo ? "RA-CARIMBO-FUNDO" : (Fa || "ARQ-FUNDO")) + "-CHEIO", pa(Ka, 0, true)), Ea.lacos ? Ea.lacos.map(function (kb) { return kb.map(function (lb) { return Ma(lb[0], lb[1]); }); }) : [Wa], 1, true);
if (!Ha) return;
var fb = sa(eb, pa(Ga, Ja)), gb = ta(Ea);
if (Ca.tag === "line") { var hb = Ma(+Ea.x1, +Ea.y1), ib = Ma(+Ea.x2, +Ea.y2); La(ga.linha(fb, hb[0], hb[1], ib[0], ib[1]), gb); }
else if (Ca.tag === "circle") { var jb = Ma(+Ea.cx, +Ea.cy); La(ga.circulo(fb, jb[0], jb[1], (+Ea.r) * Da.s), gb); }
else if (Wa) La(ga.poli(fb, Wa, Ca.tag !== "polyline"), gb);
}
ua.forEach(function (Ca) {
var Da = Ca.f, Ea = B(Ca.W, Ca.H), Fa = ga.layout(Da.numero, Ca.W, Ca.H, { papel: Ea, ctb: ia, camadaVp: "DEFPOINTS" });
var Ga = { nome: Da.numero, w: Ca.W, h: Ca.H, papel: Ea, viewports: [], formato: Da.formato };
Ca.prims.forEach(function (Ha) {
var Ia = Ha.bloco;
if (Ia && Ia.esc && Ia.bb) {
za(Ha, { pt: function (Ja, Ka) { return [Ia.ox + (Ja - Ia.bb[0]) * Ia.k, Ia.oy + (Ia.bb[3] - Ka) * Ia.k]; }, s: Ia.k, lts: Ia.k });
} else {
ga.paper(Fa, function () { za(Ha, { pt: function (Ja, Ka) { return [Ja, Ca.H - Ka]; }, s: 1, lts: 0 }); });
}
});
Ca.mods.forEach(function (Ha) {
var Ia = Math.max(0, Ha.bb[0]), Ja = Math.max(0, Ha.bb[1]), Ka = Math.min(Ca.W, Ha.bb[2]), La = Math.min(Ca.H, Ha.bb[3]);
if (Ka - Ia < 1 || La - Ja < 1) return;
var Ma = Ha.ox + ((Ia + Ka) / 2 - Ha.bb[0]) * Ha.k, Na = Ha.oy + (Ha.bb[3] - (Ja + La) / 2) * Ha.k, Oa = La - Ja;
var Pa = ga.viewport(Fa, (Ia + Ka) / 2, Ca.H - (Ja + La) / 2, Ka - Ia, Oa, Ma, Na, Oa * Ha.k, { travada: true });
Pa.id = Ga.viewports.length + 2;
Ga.viewports.push({ bloco: Ha.id, escala: Ha.esc, w: Ka - Ia, h: Oa, altura: Oa * Ha.k, mx: Ma, my: Na });
});
ya.layouts.push(Ga);
});
if (fa && ca.juntarLinhas !== false) { var Aa = ga.entidades.length, Ba = 0; ga.layouts.forEach(function (Ca) { Ba += Ca.ents.length; }); ga.entidades = W(ga.entidades); ga.layouts.forEach(function (Ca) { Ca.ents = W(Ca.ents); }); ya.entidades = { antes: Aa + Ba, depois: ga.entidades.length + ga.layouts.reduce(function (Ca, Da) { return Ca + Da.ents.length; }, 0) }; }
return X(ga, fa ? fa.pens.slice() : la, ya, ha, ca, { ctbNome: ia, dxfNome: ja, perfil: fa, titulo: fa ? fa.titulo : "PRANCHAS DE ARQUITETURA", desc: fa ? fa.descricao : "RA Engenharia - pranchas de arquitetura: cor ACI = pena (espessura e cor de saida). Preto = ACI 1-6, 8 e 9 pela espessura; 7 = texto e cheio preto." });
}
function W(aa) {
var ba = {}, ca = [], da;
for (da = 0; da < aa.length; da++) { var ea = aa[da]; if (ea.t === "LINE") { var fa = ea.camada + "|" + (ea.lt || "") + "|" + (ea.lts || 0); if (!ba[fa]) { ba[fa] = []; ca.push(fa); } ba[fa].push(da); } }
var ga = {}, ha = {};
function ia(ka, la) { return Math.round(ka * 1e4) + "," + Math.round(la * 1e4); }
ca.forEach(function (ka) {
var la = ba[ka]; if (la.length < 2) return;
var ma = la.map(function (wa) { return aa[wa]; }), na = {}, oa = [], pa;
ma.forEach(function (wa, xa) { var ya = ia(wa.p[0], wa.p[1]), za = ia(wa.p[2], wa.p[3]); (na[ya] = na[ya] || []).push(xa); (na[za] = na[za] || []).push(xa); });
function qa(wa, xa) { return ia(wa.p[0], wa.p[1]) === xa ? [wa.p[2], wa.p[3]] : [wa.p[0], wa.p[1]]; }
function ra(wa, xa) {
for (;;) {
var ya = xa ? wa[wa.length - 1] : wa[0], za = ia(ya[0], ya[1]), Aa = na[za];
if (!Aa || Aa.length !== 2) return;
var Ba = oa[Aa[0]] ? Aa[1] : Aa[0]; if (oa[Ba]) return;
oa[Ba] = true; var Ca = qa(ma[Ba], za);
if (xa) wa.push(Ca); else wa.unshift(Ca);
}
}
for (pa = 0; pa < ma.length; pa++) {
if (oa[pa]) continue;
oa[pa] = true; var sa = ma[pa], ta = [[sa.p[0], sa.p[1]], [sa.p[2], sa.p[3]]];
ra(ta, true); ra(ta, false);
if (ta.length === 2) { ga[la[pa]] = 3; continue; }
var ua = ta.length > 3 && ia(ta[0][0], ta[0][1]) === ia(ta[ta.length - 1][0], ta[ta.length - 1][1]); if (ua) ta.pop();
var va = { t: "LWPOLYLINE", camada: sa.camada, pts: ta, fechado: ua }; if (sa.lt) va.lt = sa.lt; if (sa.lts) va.lts = sa.lts;
ha[la[pa]] = va;
ga[la[pa]] = 2;
}
ma.forEach(function (wa, xa) { if (oa[xa] && !ga[la[xa]]) ga[la[xa]] = 1; });
});
var ja = [];
for (da = 0; da < aa.length; da++) { if (ga[da] === 1) continue; ja.push(ga[da] === 2 ? ha[da] : aa[da]); }
return ja;
}
function X(aa, ba, ca, da, ea, fa) {
var ga = c();
ba.sort(function (la, ma) { return la.aci - ma.aci; });
var ha = ga.escrever(aa);
var ia = ga.paraDwg ? ga.escrever(ga.paraDwg(aa, { hachuraGeometria: !!ea.hachuraGeometria })) : ha;
var ja = y(u(ba, fa.desc));
var ka = { dxf: ha, dxfDwg: ia, ctb: ja, ctbNome: fa.ctbNome, dxfNome: fa.dxfNome, dwgNome: f(ea.dwgNome), pens: ba, resumo: ca, avisos: da, doc: aa, titulo: fa.titulo, perfil: fa.perfil ? fa.perfil.id : "" };
ka.leiame = Y(ka);
return ka;
}
function Y(aa) {
var ba = [], ca = !!aa.dwgNome;
var da = aa.titulo || "PRANCHAS DE ARQUITETURA";
ba.push(ca ? da + " - ARQUIVO CAD UNICO (DWG)" : da + " - ARQUIVO CAD UNICO");
ba.push("");
if (ca) {
ba.push("Este pacote traz o DWG pronto. O OrcaPRO monta o DXF e converte com o dxf2dwg do LibreDWG " + l + " (programa separado, software livre GNU GPLv3).");
ba.push("Codigo-fonte desse programa: " + m);
ba.push("O DWG e R2000 (AC1015), nao foi gravado pelo AutoCAD: ao abrir, rode AUDIT e confira os layouts.");
} else ba.push("Para ter DWG: abra o DXF no AutoCAD e use Salvar como -> DWG.");
ba.push("");
ba.push("Arquivos");
if (ca) ba.push("  " + aa.dwgNome + "  DWG R2000 (AC1015): MODEL em escala real (metros) e um layout por folha.");
else ba.push("  " + aa.dxfNome + "  DXF R2010 (AC1024): MODEL em escala real (metros) e um layout por folha.");
ba.push("  " + aa.ctbNome + "  plot style (CTB) com as penas. O AutoCAD NAO le o CTB que esta ao lado do desenho: instale como abaixo (senao o layout mostra \"" + aa.ctbNome + " (missing)\").");
ba.push("");
ba.push("O que tem dentro");
ba.push("  - MODEL: cada desenho em escala 1:1 (unidade = metro), lado a lado, cada um dentro de um quadro (camada DEFPOINTS, que o CAD nunca plota).");
ba.push("  - " + aa.resumo.layouts.length + " layout(s), um por folha, com o codigo da folha no nome: " + aa.resumo.layouts.map(function (ea) { return ea.nome + " (" + ea.papel.replace(/^ISO_full_bleed_/, "").replace(/_/g, " ") + ")"; }).join("; ") + ".");
ba.push("  - Cada desenho aparece por uma viewport TRAVADA na escala dele; nao de zoom dentro dela (se destravar, a escala se perde).");
ba.push("  - Moldura, carimbo RA, coluna de notas e tabelas estao no layout, em mm de papel.");
ba.push("");
ba.push("COMO INSTALAR AS PENAS (o CTB) NO AUTOCAD");
ba.push("  - Copie o " + aa.ctbNome + " para %APPDATA%\\Autodesk\\AutoCAD <ano>\\<Rxx.x>\\<idioma>\\Plotters\\Plot Styles");
ba.push("    (ou digite STYLESMANAGER no AutoCAD e cole o arquivo na pasta que abrir). Depois feche e abra o DWG de novo.");
ba.push("  - No OrcaPRO instalado: tela de pranchas > botao \"Instalar penas RA no AutoCAD\" faz isso em todas as versoes do AutoCAD deste computador.");
ba.push("");
ba.push("Para plotar");
ba.push("  1. Com o " + aa.ctbNome + " ja instalado como acima, Cada layout ja vem com: impressora DWG To PDF.pc3, papel ISO full bleed do formato, mm, escala 1:1, area = layout, estilo = " + aa.ctbNome + ".");
ba.push("  2. Abra o layout da folha e mande plotar.");
ba.push("");
ba.push("Penas: cada cor ACI e uma pena. O CTB da a cada ACI a espessura e a cor de saida. A espessura tambem esta na camada (lineweight) como reserva;");
ba.push("a tela abre com LWDISPLAY = 0 (linhas finas na tela). Sem o CTB, a espessura da camada vale; a cor sai a da ACI.");
ba.push("");
ba.push("Tabela de penas (ACI | espessura mm | cor de saida RGB)");
aa.pens.forEach(function (ea) { ba.push("  " + ea.aci + " | " + (ea.lw / 100).toFixed(2) + " | " + ea.rgb.join("/")); });
ba.push("");
ba.push(ca ? "Limites: espessura 0,45 sobe para 0,50 (nao existe na tabela de espessuras do DWG)." : "Limites: o DWG so sai no app instalado (o DXF abre no AutoCAD). Espessura 0,45 sobe para 0,50 (nao existe no DXF).");
if (aa.avisos.length) { ba.push(""); ba.push("Avisos"); aa.avisos.forEach(function (ea) { ba.push("  - " + ea); }); }
return ba.join("\r\n") + "\r\n";
}
function Z(aa, ba) {
var ca = b("BimBcf", "./bimbcf.js"); if (!aa || !aa.dwgNome || !ba || !ca || !ca.zipEscrever) return null;
var da = {}; da[aa.dwgNome] = ba; da[aa.ctbNome] = aa.ctb; da["LEIA-ME.txt"] = aa.leiame;
return ca.zipEscrever(da);
}
function _(aa, ba) {
var ca = V(aa, ba), da = b("BimBcf", "./bimbcf.js"); if (!ca || !da || !da.zipEscrever) return null;
var ea = {}; ea[ca.dxfNome] = ca.dxf; ea[ca.ctbNome] = ca.ctb; ea["LEIA-ME.txt"] = ca.leiame;
return da.zipEscrever(ea);
}
var $ = { VERSAO: 3, paraCad: V, finalizar: X, perfilDe: N, ctbDoPerfil: O, ehPreto: M, distCor: L, hexRgb: i, rgbHex: j, zip: _, zipDwg: Z, LIBREDWG_VERSAO: l, LIBREDWG_FONTE: m, ctbTexto: u, ctbBytes: y, ctbParse: z, leiame: Y, juntarLinhas: W, lwSnap: p, LW_CTB: o, LW_DXF: n, aciRgb: h, papelNome: B, PRETA_ACI: P, ACI_GEMEA: Q, CTB_CABECALHO: x, _lerSvg: H, partesPath: G, _adler32: v };
a.ArqCad = $;
if (typeof module !== "undefined" && module.exports) module.exports = $;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
