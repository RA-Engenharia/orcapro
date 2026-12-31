/*RA:17b0776aa909574ae91f76d0d13f7351:6c01a5da62df95e6f29e0b9a0ef4ac98*/
(function (a) {
"use strict";
var b = 6378137, c = 1 / 298.257222101, d = c * (2 - c);
var e = Math.PI / 180;
function f(ba) { var ca = Math.sin(ba * e), da = Math.sqrt(1 - d * ca * ca); return { M: b * (1 - d) / (da * da * da), N: b / da }; }
function g(ba, ca, da, ea) { var fa = f(ba); return { lat: ba + ea / fa.M / e, lon: ca + da / (fa.N * Math.cos(ba * e)) / e }; }
function h(ba, ca, da, ea) { var fa = f(ba); return { e: (ea - ca) * e * fa.N * Math.cos(ba * e), n: (da - ba) * e * fa.M }; }
var i = c / (2 - c), j = i * i, k = j * i, l = k * i;
var m = b / (1 + i) * (1 + j / 4 + l / 64);
var n = [i / 2 - 2 * j / 3 + 5 * k / 16 + 41 * l / 180, 13 * j / 48 - 3 * k / 5 + 557 * l / 1440, 61 * k / 240 - 103 * l / 140, 49561 * l / 161280];
var o = [i / 2 - 2 * j / 3 + 37 * k / 96 - l / 360, j / 48 + k / 15 - 437 * l / 1440, 17 * k / 480 - 37 * l / 840, 4397 * l / 161280];
var p = [2 * i - 2 * j / 3 - 2 * k + 116 * l / 45, 7 * j / 3 - 8 * k / 5 - 227 * l / 45, 56 * k / 15 - 136 * l / 35, 4279 * l / 630];
var q = 0.9996;
function r(ba) { return 0.5 * Math.log((1 + ba) / (1 - ba)); }
function s(ba) { return (Math.exp(ba) - Math.exp(-ba)) / 2; }
function t(ba) { return (Math.exp(ba) + Math.exp(-ba)) / 2; }
function u(ba) { return Math.floor((ba + 180) / 6) + 1; }
function v(ba, ca, da) {
da = da || u(ca);
var ea = ((da - 1) * 6 - 180 + 3) * e, fa = ba * e, ga = ca * e - ea, ha = 2 * Math.sqrt(i) / (1 + i);
var ia = s(r(Math.sin(fa)) - ha * r(ha * Math.sin(fa))), ja = Math.atan(ia / Math.cos(ga)), ka = r(Math.sin(ga) / Math.sqrt(1 + ia * ia));
var la = ka, ma = ja;
for (var na = 1; na <= 4; na++) { la += n[na - 1] * Math.cos(2 * na * ja) * s(2 * na * ka); ma += n[na - 1] * Math.sin(2 * na * ja) * t(2 * na * ka); }
return { fuso: da, sul: ba < 0, e: 500000 + q * m * la, n: (ba < 0 ? 10000000 : 0) + q * m * ma };
}
function w(ba, ca, da, ea) {
var fa = (ca - (ea ? 10000000 : 0)) / (q * m), ga = (ba - 500000) / (q * m), ha = fa, ia = ga;
for (var ja = 1; ja <= 4; ja++) { ha -= o[ja - 1] * Math.sin(2 * ja * fa) * t(2 * ja * ga); ia -= o[ja - 1] * Math.cos(2 * ja * fa) * s(2 * ja * ga); }
var ka = Math.asin(Math.sin(ha) / t(ia)), la = ka;
for (var ma = 1; ma <= 4; ma++) la += p[ma - 1] * Math.sin(2 * ma * ka);
var na = ((da - 1) * 6 - 180 + 3) * e;
return { lat: la / e, lon: (na + Math.atan(s(ia) / Math.cos(ha))) / e };
}
function x(ba) {
var ca = +String(ba || "").replace(/[^0-9]/g, "");
if (ca >= 31978 && ca <= 31985) return { fuso: ca - 31960, sul: true, nome: "SIRGAS 2000 / UTM " + (ca - 31960) + "S" };
if (ca === 31977) return { fuso: 17, sul: true, nome: "SIRGAS 2000 / UTM 17S" };
if (ca >= 31965 && ca <= 31976) return { fuso: ca - 31954, sul: false, nome: "SIRGAS 2000 / UTM " + (ca - 31954) + "N" };
if (ca >= 32601 && ca <= 32660) return { fuso: ca - 32600, sul: false, nome: "WGS 84 / UTM " + (ca - 32600) + "N" };
if (ca >= 32701 && ca <= 32760) return { fuso: ca - 32700, sul: true, nome: "WGS 84 / UTM " + (ca - 32700) + "S" };
return null;
}
function y(ba, ca, da) { var ea = Math.pow(2, da), fa = ba * e; return { x: (ca + 180) / 360 * ea, y: (1 - Math.log(Math.tan(fa) + 1 / Math.cos(fa)) / Math.PI) / 2 * ea }; }
function z(ba, ca) { return 156543.03392 * Math.cos(ba * e) / Math.pow(2, ca); }
function A(ba) { return ba / 86400000 + 2440587.5; }
function B(ba) {
var ca = (ba - 2451545) / 36525;
var da = (280.46646 + ca * (36000.76983 + ca * 0.0003032)) % 360, ea = 357.52911 + ca * (35999.05029 - 0.0001537 * ca), fa = 0.016708634 - ca * (0.000042037 + 0.0000001267 * ca);
var ga = Math.sin(ea * e) * (1.914602 - ca * (0.004817 + 0.000014 * ca)) + Math.sin(2 * ea * e) * (0.019993 - 0.000101 * ca) + Math.sin(3 * ea * e) * 0.000289;
var ha = da + ga - 0.00569 - 0.00478 * Math.sin((125.04 - 1934.136 * ca) * e);
var ia = 23 + (26 + (21.448 - ca * (46.815 + ca * (0.00059 - ca * 0.001813))) / 60) / 60, ja = ia + 0.00256 * Math.cos((125.04 - 1934.136 * ca) * e);
var ka = Math.asin(Math.sin(ja * e) * Math.sin(ha * e)) / e;
var la = Math.tan(ja / 2 * e); la *= la;
var ma = 4 / e * (la * Math.sin(2 * da * e) - 2 * fa * Math.sin(ea * e) + 4 * fa * la * Math.sin(ea * e) * Math.cos(2 * da * e) - 0.5 * la * la * Math.sin(4 * da * e) - 1.25 * fa * fa * Math.sin(2 * ea * e));
return { dec: ka, eqt: ma };
}
function C(ba, ca, da) {
var ea = B(A(da)), fa = new Date(da), ga = fa.getUTCHours() * 60 + fa.getUTCMinutes() + fa.getUTCSeconds() / 60;
var ha = ga + ea.eqt + 4 * ca, ia = ha / 4 - 180;
var ja = Math.sin(ba * e) * Math.sin(ea.dec * e) + Math.cos(ba * e) * Math.cos(ea.dec * e) * Math.cos(ia * e);
ja = Math.max(-1, Math.min(1, ja));
var ka = Math.acos(ja) / e, la;
var ma = Math.cos(ba * e) * Math.sin(ka * e);
if (Math.abs(ma) < 1e-9) la = 0;
else { var na = (Math.sin(ba * e) * Math.cos(ka * e) - Math.sin(ea.dec * e)) / ma; na = Math.max(-1, Math.min(1, na)); la = Math.acos(na) / e; la = ia > 0 ? (la + 180) % 360 : (540 - la) % 360; }
return { elevacao: 90 - ka, azimute: la };
}
function D(ba, ca, da) {
var ea = Date.UTC(+da.slice(0, 4), +da.slice(5, 7) - 1, +da.slice(8, 10));
function fa(ha) {
var ia = ea + 12 * 3600000 - ca / 15 * 3600000;
for (var ja = 0; ja < 2; ja++) {
var ka = B(A(ia));
var la = Math.cos(90.833 * e) / (Math.cos(ba * e) * Math.cos(ka.dec * e)) - Math.tan(ba * e) * Math.tan(ka.dec * e);
if (la > 1 || la < -1) return null;
var ma = Math.acos(la) / e, na = 720 - 4 * (ca + ha * ma) - ka.eqt;
ia = ea + na * 60000;
}
return ia;
}
var ga = ea + (720 - 4 * ca - B(A(ea + 12 * 3600000)).eqt) * 60000;
return { nascer: fa(1), por: fa(-1), meioDia: ga };
}
var E = "23456789CFGHJMPQRVWX", F = 8000, G = 8000 * 3125, H = 8000 * 1024;
function I(ba) {
var ca = String(ba || "").toUpperCase(), da = ca.indexOf("+");
if (!ca || da < 0 || da !== ca.lastIndexOf("+") || da > 8 || da % 2 === 1) return false;
if (ca.length - da - 1 === 1) return false;
var ea = ca.indexOf("0");
if (ea >= 0) { if (da < 8 || ea === 0 || ea % 2 === 1 || ca.length > da + 1) return false; if (!/^[^0]*0+\+$/.test(ca)) return false; }
for (var fa = 0; fa < ca.length; fa++) { var ga = ca.charAt(fa); if (ga !== "+" && ga !== "0" && E.indexOf(ga) < 0) return false; }
return true;
}
function J(ba) { var ca = String(ba || "").toUpperCase(); if (!I(ca) || ca.indexOf("+") !== 8) return false; return E.indexOf(ca.charAt(0)) <= 8 && (E.indexOf(ca.charAt(1)) <= 17); }
function K(ba) { var ca = String(ba || "").toUpperCase(), da = ca.indexOf("+"); return I(ca) && da >= 0 && da < 8; }
function L(ba, ca, da) {
da = da || 10; if (da < 2 || (da < 10 && da % 2 === 1)) da = 10; if (da > 15) da = 15;
ba = Math.min(90, Math.max(-90, +ba)); ca = +ca; while (ca < -180) ca += 360; while (ca >= 180) ca -= 360;
if (ba === 90) ba -= Math.pow(20, 2 - Math.min(da, 10) / 2);
var ea = Math.floor(Math.round((ba + 90) * G * 1e6) / 1e6), fa = Math.floor(Math.round((ca + 180) * H * 1e6) / 1e6), ga = "", ha = "", ia;
if (da > 10) { for (ia = 0; ia < 5; ia++) { ga = E.charAt((ea % 5) * 4 + (fa % 4)) + ga; ea = Math.floor(ea / 5); fa = Math.floor(fa / 4); } }
else { ea = Math.floor(ea / 3125); fa = Math.floor(fa / 1024); }
for (ia = 0; ia < 5; ia++) { ha = E.charAt(ea % 20) + E.charAt(fa % 20) + ha; ea = Math.floor(ea / 20); fa = Math.floor(fa / 20); }
var ja = ""; for (ia = 0; ia < 10; ia += 2) ja += ha.charAt(ia) + ha.charAt(ia + 1);
var ka = ja + ga;
ka = ka.slice(0, 8) + "+" + ka.slice(8);
return da >= 8 ? ka.slice(0, da + 1) : ka.slice(0, da) + new Array(8 - da + 1).join("0") + "+";
}
function M(ba) {
var ca = String(ba || "").toUpperCase().replace("+", "").replace(/0+$/, "");
if (!J(String(ba).toUpperCase())) return null;
var da = -90 * F, ea = -180 * F, fa = 0, ga = 0, ha = Math.min(ca.length, 10), ia = 160000, ja;
for (ja = 0; ja < ha; ja += 2) { da += E.indexOf(ca.charAt(ja)) * ia; ea += E.indexOf(ca.charAt(ja + 1)) * ia; if (ja < ha - 2) ia /= 20; }
var ka = ia / F, la = ia / F;
if (ca.length > 10) {
var ma = 625, na = 256, oa = Math.min(ca.length, 15);
for (ja = 10; ja < oa; ja++) { var pa = E.indexOf(ca.charAt(ja)); fa += Math.floor(pa / 4) * ma; ga += (pa % 4) * na; if (ja < oa - 1) { ma /= 5; na /= 4; } }
ka = ma / G; la = na / H;
}
var qa = da / F + fa / G, ra = ea / F + ga / H;
return { sul: qa, oeste: ra, norte: qa + ka, leste: ra + la, lat: qa + ka / 2, lon: ra + la / 2, tamanho: ca.length };
}
function N(ba, ca, da) {
var ea = String(ba || "").toUpperCase();
if (!K(ea)) return null;
var fa = 8 - ea.indexOf("+"), ga = Math.pow(20, 2 - fa / 2), ha = ga / 2;
ca = Math.min(90, Math.max(-90, +ca)); da = +da;
var ia = M(L(ca, da).slice(0, fa) + ea);
if (!ia) return null;
var ja = ia.lat, ka = ia.lon;
if (ca + ha < ja && ja - ga >= -90) ja -= ga; else if (ca - ha > ja && ja + ga <= 90) ja += ga;
if (da + ha < ka) ka -= ga; else if (da - ha > ka) ka += ga;
var la = L(ja, ka, ia.tamanho), ma = M(la);
return { lat: ma.lat, lon: ma.lon, codigo: la };
}
function O(ba) {
var ca = String(ba || "").trim(), da = /(^|\s)([23456789CFGHJMPQRVWXcfghjmpqrvwx0]{2,8}\+[23456789CFGHJMPQRVWXcfghjmpqrvwx]{0,7})(?=$|[\s,;])/.exec(ca);
if (!da) return null;
var ea = da[2].toUpperCase(); if (!I(ea)) return null;
var fa = (ca.slice(0, da.index) + " " + ca.slice(da.index + da[0].length)).replace(/^[\s,;]+|[\s,;]+$/g, "").replace(/\s+/g, " ");
if (J(ea)) { var ga = M(ea); return ga ? { tipo: "completo", lat: ga.lat, lon: ga.lon, codigo: ea } : null; }
return K(ea) ? { tipo: "curto", codigo: ea, localidade: fa } : null;
}
function P(ba) {
var ca = String(ba || "").trim(), da;
if (!ca) return null;
if ((da = /!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/.exec(ca))) return Q(+da[1], +da[2], "link do Google Maps");
if ((da = /@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/.exec(ca))) return Q(+da[1], +da[2], "link do Google Maps");
if ((da = /[?&](?:q|query|ll|destination)=(-?\d+(?:\.\d+)?)(?:,|%2C)\s*(-?\d+(?:\.\d+)?)/i.exec(ca))) return Q(+da[1], +da[2], "link de mapa");
var ea = /(\d+)\s*[°º]\s*(\d+)\s*['′]\s*(\d+(?:[.,]\d+)?)\s*(?:"|″|'')?\s*([NSns])\W+(\d+)\s*[°º]\s*(\d+)\s*['′]\s*(\d+(?:[.,]\d+)?)\s*(?:"|″|'')?\s*([EWOLewol])/.exec(ca);
if (ea) {
var fa = (+ea[1] + +ea[2] / 60 + +ea[3].replace(",", ".") / 3600) * (/[Ss]/.test(ea[4]) ? -1 : 1);
var ga = (+ea[5] + +ea[6] / 60 + +ea[7].replace(",", ".") / 3600) * (/[WwOo]/.test(ea[8]) ? -1 : 1);
return Q(fa, ga, "graus, minutos e segundos");
}
if ((da = /^(-?\d+(?:[.,]\d+)?)\s*[;,\s]\s*(-?\d+(?:[.,]\d+)?)$/.exec(ca.replace(/\s+/g, " ")))) return Q(+da[1].replace(",", "."), +da[2].replace(",", "."), "coordenadas");
return null;
}
function Q(ba, ca, da) { return isFinite(ba) && isFinite(ca) && Math.abs(ba) <= 90 && Math.abs(ca) <= 180 ? { lat: ba, lon: ca, fonte: da } : null; }
function R(ba) {
if (!ba || !ba.length) return null;
var ca = +ba[0] || 0, da = +ba[1] || 0, ea = +ba[2] || 0, fa = +ba[3] || 0;
return ca + da / 60 + (ea + fa / 1e6) / 3600;
}
function S(ba, ca) { return Math.atan2(-(+ba || 0), +ca || 1) / e; }
function T(ba, ca, da) {
var ea = h(ba.lat, ba.lon, ca, da), fa = (+ba.norte || 0) * e, ga = Math.cos(fa), ha = Math.sin(fa);
return { x: (+ba.x0 || 0) + ea.e * ga - ea.n * ha, y: (+ba.y0 || 0) + ea.e * ha + ea.n * ga };
}
function U(ba, ca, da) {
var ea = (+ba.norte || 0) * e, fa = Math.cos(ea), ga = Math.sin(ea), ha = ca - (+ba.x0 || 0), ia = da - (+ba.y0 || 0);
var ja = ha * fa + ia * ga, ka = -ha * ga + ia * fa, la = g(ba.lat, ba.lon, ja, ka);
return la;
}
var V = 6378137, W = 1 / 298.257223563, X = W * (2 - W);
function Y(ba, ca, da) {
var ea = ba * e, fa = ca * e, ga = Math.sin(ea), ha = Math.cos(ea), ia = V / Math.sqrt(1 - X * ga * ga), ja = +da || 0;
return [(ia + ja) * ha * Math.cos(fa), (ia + ja) * ha * Math.sin(fa), (ia * (1 - X) + ja) * ga];
}
function Z(ba, ca) {
var da = ba.lat * e, ea = ba.lon * e, fa = Math.sin(da), ga = Math.cos(da), ha = Math.sin(ea), ia = Math.cos(ea);
var ja = [-ha, ia, 0], ka = [-fa * ia, -fa * ha, ga], la = [ga * ia, ga * ha, fa], ma = Y(ba.lat, ba.lon, 0);
var na = (+ba.norte || 0) * e, oa = Math.cos(na), pa = Math.sin(na);
var qa = [ja[0] * oa - ka[0] * pa, ja[1] * oa - ka[1] * pa, ja[2] * oa - ka[2] * pa], ra = [ja[0] * pa + ka[0] * oa, ja[1] * pa + ka[1] * oa, ja[2] * pa + ka[2] * oa], sa = la;
function ta(xa, ya) { return xa[0] * ya[0] + xa[1] * ya[1] + xa[2] * ya[2]; }
var ua = (+ba.x0 || 0) - ta(qa, ma), va = (+ba.y0 || 0) - ta(ra, ma), wa = (+ca || 0) - ta(sa, ma);
return [qa[0], ra[0], sa[0], 0, qa[1], ra[1], sa[1], 0, qa[2], ra[2], sa[2], 0, ua, va, wa, 1];
}
function _(ba, ca) { return [ba[0] * ca[0] + ba[4] * ca[1] + ba[8] * ca[2] + ba[12], ba[1] * ca[0] + ba[5] * ca[1] + ba[9] * ca[2] + ba[13], ba[2] * ca[0] + ba[6] * ca[1] + ba[10] * ca[2] + ba[14]]; }
function $(ba, ca) {
var da = x(ca); if (!da || !ba) return null;
var ea = +ba.Scale || 1, fa = +ba.XAxisAbscissa, ga = +ba.XAxisOrdinate;
if (!isFinite(fa) || !isFinite(ga) || (fa === 0 && ga === 0)) { fa = 1; ga = 0; }
var ha = Math.sqrt(fa * fa + ga * ga), ia = fa / ha, ja = ga / ha;
function ka(oa, pa) { return w(+ba.Eastings + ea * (oa * ia - pa * ja), +ba.Northings + ea * (oa * ja + pa * ia), da.fuso, da.sul); }
var la = ka(0, 0), ma = ka(0, 100), na = h(la.lat, la.lon, ma.lat, ma.lon);
return { lat: la.lat, lon: la.lon, x0: 0, y0: 0, norte: Math.atan2(na.e, na.n) / e, fonte: "IfcMapConversion (" + da.nome + ")", escala: ea };
}
var aa = { deslocar: g, enu: h, raios: f, utm: v, deUtm: w, fusoDe: u, fusoDoEpsg: x, tileDe: y, resolucao: z,
sol: C, nascerPor: D, lerCoordenada: P, anguloIfc: R, norteDeTrueNorth: S, paraMotor: T, deMotor: U,
geoDoMapConversion: $, olcValido: I, olcEncode: L, olcDecodifica: M, olcRecuperar: N, lerPlusCode: O, ecef: Y, matrizEcefMotor: Z, aplicarMatriz: _ };
a.IcarGeo = aa;
if (typeof module !== "undefined" && module.exports) module.exports = aa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
