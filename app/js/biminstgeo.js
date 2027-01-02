/*RA:d7d19e33a80f2c191097fceb5b5267be:3a39abc8060ddf3151a1a6a0796739f8*/
(function (a) {
"use strict";
function b(Kc, Lc) {
if (a[Kc]) return a[Kc];
if (typeof require === "function") { try { return require(Lc); } catch (Mc) {} }
return null;
}
function c() { return b("HidGeoDados", "./biminstgeodados.js") || { tubos: {}, conexoes: {}, pecas: {}, fontes: {} }; }
function d() { return b("HidProdutoDados", "./biminstprodutodados.js") || { joelho: {}, linha: {} }; }
var e = { pvc_esgoto: "Tigre", pvc_serie_r: "Amanco Wavin", ppr: "Amanco Wavin", cpvc: "Amanco Wavin" };
var f = {};
function g(Kc, Lc, Mc, Nc, Oc) {
var Pc = Oc || e[Lc] || "", Qc = Kc + "|" + Lc + "|" + Mc + "|" + Nc + "|" + Pc;
if (f[Qc]) return f[Qc];
var Rc = b("HidPecas", "./hidpecas.js"); if (!Rc || !Rc.todas) return Pc.toUpperCase();
var Sc = [], Tc = { classe: Kc, material: Lc };
if (Mc) Tc.tipo = Mc;
Rc.todas(Tc).forEach(function (Vc) { if (Vc.dn === Nc && !Sc.length) Sc = ((Vc.comercial || {}).fabricante || []).map(function (Wc) { return String(Wc.fabricante); }); });
var Uc = !Sc.length || Sc.indexOf(Pc) >= 0 ? Pc : Sc[0];
return (f[Qc] = Uc.toUpperCase());
}
function h() { return b("HidGeoReal", "./biminstgeoreal.js"); }
function i(Kc, Lc) { var Mc = Number(Kc); return isFinite(Mc) ? Mc : Lc; }
var j = 0.001;
function k(Kc, Lc, Mc) { return [Kc, Lc, Mc]; }
function l(Kc, Lc) { return [Kc[0] + Lc[0], Kc[1] + Lc[1], Kc[2] + Lc[2]]; }
function m(Kc, Lc) { return [Kc[0] - Lc[0], Kc[1] - Lc[1], Kc[2] - Lc[2]]; }
function n(Kc, Lc) { return [Kc[0] * Lc, Kc[1] * Lc, Kc[2] * Lc]; }
function o(Kc, Lc) { return Kc[0] * Lc[0] + Kc[1] * Lc[1] + Kc[2] * Lc[2]; }
function p(Kc, Lc) { return [Kc[1] * Lc[2] - Kc[2] * Lc[1], Kc[2] * Lc[0] - Kc[0] * Lc[2], Kc[0] * Lc[1] - Kc[1] * Lc[0]]; }
function q(Kc) { return Math.sqrt(o(Kc, Kc)); }
function r(Kc) { var Lc = q(Kc); return Lc > 1e-12 ? [Kc[0] / Lc, Kc[1] / Lc, Kc[2] / Lc] : [0, 0, 0]; }
function s(Kc) { return Array.isArray(Kc) ? Kc : [i(Kc.x, 0), i(Kc.y, 0), i(Kc.z, 0)]; }
function t(Kc) { var Lc = Math.abs(Kc[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]; return r(p(Lc, Kc)); }
function u() { this.pos = []; this.nrm = []; this.idx = []; this.cascas = []; }
u.prototype.v = function (Kc, Lc) { this.pos.push(Kc[0], Kc[1], Kc[2]); this.nrm.push(Lc[0], Lc[1], Lc[2]); return this.pos.length / 3 - 1; };
u.prototype.t = function (Kc, Lc, Mc) { this.idx.push(Kc, Lc, Mc); };
u.prototype.abrir = function () { this._i0 = this.idx.length; };
u.prototype.fechar = function () { if (this.idx.length > this._i0) this.cascas.push([this._i0, this.idx.length]); };
u.prototype.tri = function () { return this.idx.length / 3; };
function v(Kc, Lc) {
var Mc = t(Lc), Nc = p(Lc, Mc);
return { estacoes: [], em: function (Oc) { return { p: l(Kc, n(Lc, Oc)), t: Lc, u: Mc, v: Nc }; } };
}
function w(Kc, Lc, Mc, Nc, Oc, Pc, Qc) {
var Rc = n(Lc, -1), Sc = Math.max(-1, Math.min(1, o(Rc, Mc))), Tc = Math.acos(Sc);
if (Tc < 1e-4) { var Uc = v(l(Kc, n(Lc, Nc)), Rc); Uc.L = Nc + Oc; return Uc; }
var Vc = r(p(Rc, Mc));
if (q(Vc) < 0.5) Vc = t(Lc);
var Wc = Pc * Math.tan(Tc / 2), Xc = 0.92 * Math.min(Nc, Oc);
if (Wc > Xc) { Wc = Xc; Pc = Wc / Math.tan(Tc / 2); }
var Yc = Nc - Wc, Zc = Pc * Tc, _c = Oc - Wc, $c = l(Kc, n(Lc, Nc)), ad = l(Kc, n(Lc, Wc));
var bd = r(l(Lc, Mc)), cd = l(Kc, n(bd, Pc / Math.cos(Tc / 2))), dd = m(ad, cd);
var ed = [], fd = Math.max(2, Math.ceil(Tc / (Qc || Math.PI / 12)));
for (var gd = 0; gd <= fd; gd++) ed.push(Yc + Zc * gd / fd);
function hd(id, jd) {
var kd = Math.cos(jd), ld = Math.sin(jd);
return l(l(n(id, kd), n(p(Vc, id), ld)), n(Vc, o(Vc, id) * (1 - kd)));
}
return { L: Yc + Zc + _c, Rb: Pc, estacoes: ed, em: function (id) {
var jd, kd;
if (id <= Yc) { jd = l($c, n(Rc, id)); kd = Rc; }
else if (id >= Yc + Zc) { jd = l(l(Kc, n(Mc, Wc)), n(Mc, id - Yc - Zc)); kd = Mc; }
else { var ld = (id - Yc) / Pc, md = hd(dd, ld); jd = l(cd, md); kd = r(p(Vc, md)); }
return { p: jd, t: kd, u: Vc, v: p(kd, Vc) };
} };
}
var x = {};
function y(Kc) {
var Lc = x[Kc]; if (Lc) return Lc;
Lc = { c: new Float64Array(Kc), s: new Float64Array(Kc) };
for (var Mc = 0; Mc < Kc; Mc++) { var Nc = 2 * Math.PI * Mc / Kc; Lc.c[Mc] = Math.cos(Nc); Lc.s[Mc] = Math.sin(Nc); }
return (x[Kc] = Lc);
}
var z = 0;
function A(Kc, Lc, Mc, Nc, Oc) {
if (z) { var Pc = b("HidPecaMotor", "./hidpecamotor.js"); if (Pc) Mc = Pc.arredondar(Mc, Oc, z === 2); }
var Qc = Nc > 0 && Nc < 4096 && Nc === Math.floor(Nc) ? y(Nc) : null; if (!Qc) return F(Kc, Lc, Mc, Nc, Oc);
var Rc = Mc.length, Sc = Oc ? Rc : Rc - 1, Tc = Kc.pos, Uc = Kc.nrm, Vc = Kc.idx, Wc = Qc.c, Xc = Qc.s;
Kc.abrir();
for (var Yc = 0; Yc < Sc; Yc++) {
var Zc = Mc[Yc], _c = Mc[(Yc + 1) % Rc];
var $c = _c[0] - Zc[0], ad = _c[1] - Zc[1], bd = Math.sqrt($c * $c + ad * ad); if (bd < 1e-9) continue;
var cd = -ad / bd, dd = $c / bd, ed = Lc.estacoes, fd = [Zc[0]], gd, hd, id = cd, jd = dd, kd = Zc.length > 2 || _c.length > 2, ld = Zc.length > 2 ? Zc[2] : cd, md = Zc.length > 2 ? Zc[3] : dd, nd = _c.length > 2 ? _c[2] : cd, od = _c.length > 2 ? _c[3] : dd;
for (gd = 0; gd < ed.length; gd++) if ((ed[gd] - Zc[0]) * (ed[gd] - _c[0]) < -1e-12) fd.push(ed[gd]);
fd.push(_c[0]);
if (fd.length > 2) { var pd = _c[0] > Zc[0]; fd = [Zc[0]].concat(fd.slice(1, -1).sort(function (Zd, _d) { return pd ? Zd - _d : _d - Zd; })).concat([_c[0]]); }
var qd = -1, rd = false;
for (hd = 0; hd < fd.length; hd++) {
var sd = fd[hd], td = fd.length === 2 ? hd : (Math.abs($c) > 1e-12 ? (sd - Zc[0]) / $c : hd / (fd.length - 1));
var ud = Zc[1] + ad * td, vd = Lc.em(sd), wd = Lc.desloc ? Lc.desloc(sd) : null, xd = wd ? l(vd.p, wd) : vd.p;
if (kd) { cd = ld + (nd - ld) * td; dd = md + (od - md) * td; var yd = Math.sqrt(cd * cd + dd * dd) || 1; cd /= yd; dd /= yd; } else { cd = id; dd = jd; }
var zd = Tc.length / 3, Ad = ud < 1e-9, Bd = vd.t, Cd = Bd[0] * cd, Dd = Bd[1] * cd, Ed = Bd[2] * cd, Fd, Gd;
if (Ad) { Tc.push(xd[0], xd[1], xd[2]); Uc.push(Cd + 0, Dd + 0, Ed + 0); }
else {
var Hd = vd.u, Id = vd.v, Jd = Hd[0], Kd = Hd[1], Ld = Hd[2], Md = Id[0], Nd = Id[1], Od = Id[2], Pd = xd[0], Qd = xd[1], Rd = xd[2];
for (Fd = 0; Fd < Nc; Fd++) {
var Sd = Wc[Fd], Td = Xc[Fd], Ud = Jd * Sd + Md * Td, Vd = Kd * Sd + Nd * Td, Wd = Ld * Sd + Od * Td;
Tc.push(Pd + Ud * ud, Qd + Vd * ud, Rd + Wd * ud);
Uc.push(Cd + Ud * dd, Dd + Vd * dd, Ed + Wd * dd);
}
}
fd[hd] = zd * 2 + (Ad ? 1 : 0);
}
for (hd = 0; hd < fd.length; hd++) {
var Xd = Math.floor(fd[hd] / 2), Yd = fd[hd] % 2 === 1;
if (hd) for (Fd = 0; Fd < Nc; Fd++) {
Gd = (Fd + 1) % Nc;
if (!rd && !Yd) Vc.push(qd + Fd, qd + Gd, Xd + Fd, qd + Gd, Xd + Gd, Xd + Fd);
else if (!Yd) Vc.push(qd, Xd + Gd, Xd + Fd);
else if (!rd) Vc.push(qd + Fd, qd + Gd, Xd);
}
qd = Xd; rd = Yd;
}
}
Kc.fechar();
}
function B(Kc, Lc, Mc, Nc, Oc, Pc) { var Qc = z ? b("HidPecaMotor", "./hidpecamotor.js") : null; if (Qc) Qc.nervura(Kc, Lc, Mc, Nc, Oc, Pc); return !!Qc; }
function C(Kc, Lc, Mc, Nc, Oc, Pc) {
var Qc = z ? b("HidPecaMotor", "./hidpecamotor.js") : null, Rc = Pc === "perto" || Pc === "icone", Sc = Kc[0][0], Tc = null, Uc = null, Vc = [null, null];
if (Qc && Nc) Tc = Qc.bolsa(Kc.map(function (Yc) { return [Yc[0] - Sc, Yc[1]]; }), { prof: Nc.prof, rTubo: Nc.rTubo, parede: Nc.parede, furo: Mc, fino: Rc });
if (Qc && Oc) Uc = Qc.bolsa(Kc.slice().reverse().map(function (Yc) { return [Lc - Yc[0], Yc[1]]; }), { prof: Oc.prof, rTubo: Oc.rTubo, parede: Oc.parede, furo: Mc, fino: Rc });
if (Tc && Uc && Nc.prof + Oc.prof > Lc - Sc - 1.2) [Tc, Uc].forEach(function (Yc) { var Zc = Yc.pts.length, _c = (Nc.prof + Oc.prof - (Lc - Sc - 1.2)) / 2; if (Zc > 2 && Yc.pts[Zc - 1][1] !== Yc.pts[Zc - 2][1]) { Yc.pts[Zc - 1][0] -= _c; Yc.pts[Zc - 2][0] -= _c; } });
var Wc = Tc ? Tc.pts.slice().reverse().map(function (Yc) { return [Sc + Yc[0], Yc[1]]; }) : [[Sc, Mc]], Xc = Uc ? Uc.pts.map(function (Yc) { return [Lc - Yc[0], Yc[1]]; }) : [[Lc, Mc]];
if (Tc) Vc[0] = Tc.aloj; if (Uc) Vc[1] = Uc.aloj; return { loop: Wc.concat(Kc, Xc), aloj: Vc };
}
function D(Kc) { for (var Lc = 1; Lc < Kc.length; Lc++) if (Math.abs(Kc[Lc][1] - Kc[0][1]) > 0.25) return Kc[Lc - 1][0]; return Kc[Kc.length - 1][0]; }
function E(Kc, Lc, Mc, Nc, Oc, Pc, Qc, Rc, Sc, Tc, Uc, Vc, Wc, Xc) {
var Yc = z ? b("HidPecaMotor", "./hidpecamotor.js") : null; if (!Yc) return;
Yc.filete(Kc, Lc, Mc, Nc, Oc * j, Pc * j, { arco: Xc ? Xc.ang : 0, desde: Xc ? Xc.desde * j : 0, rFim: Xc ? Xc.rFim * j : 0, nasce: Wc > 0 ? Wc * j : 0, bolsas: Vc ? { rL: Vc.rL * j, rR: Vc.rR * j, de: Vc.de * j, atRamal: Vc.atRamal * j, atA: Vc.atA * j, atB: Vc.atB * j } : null, T: Math.max(1.2, (Uc || (Pc > 0.98 * Oc ? 0.04 : 0.075)) * 2 * Pc) * j, atRamal: Qc * j, atA: Rc * j, atB: Sc * j, n: z === 2 ? Tc : Math.max(16, Math.round(Tc / 2)), passos: z === 2 ? 5 : 2 });
}
function F(Kc, Lc, Mc, Nc, Oc) {
var Pc = Mc.length, Qc = Oc ? Pc : Pc - 1;
Kc.abrir();
for (var Rc = 0; Rc < Qc; Rc++) {
var Sc = Mc[Rc], Tc = Mc[(Rc + 1) % Pc];
var Uc = Tc[0] - Sc[0], Vc = Tc[1] - Sc[1], Wc = Math.sqrt(Uc * Uc + Vc * Vc); if (Wc < 1e-9) continue;
var Xc = -Vc / Wc, Yc = Uc / Wc;
var Zc = [Sc[0]];
Lc.estacoes.forEach(function (fd) { if ((fd - Sc[0]) * (fd - Tc[0]) < -1e-12) Zc.push(fd); });
Zc.push(Tc[0]);
if (Zc.length > 2) { var _c = Tc[0] > Sc[0]; Zc = [Sc[0]].concat(Zc.slice(1, -1).sort(function (fd, gd) { return _c ? fd - gd : gd - fd; })).concat([Tc[0]]); }
var $c = Zc.map(function (fd, gd) {
var hd = Zc.length === 2 ? gd : (Math.abs(Uc) > 1e-12 ? (fd - Sc[0]) / Uc : gd / (Zc.length - 1));
var id = Sc[1] + Vc * hd, jd = Lc.em(fd), kd = Lc.desloc ? Lc.desloc(fd) : null, ld = kd ? l(jd.p, kd) : jd.p;
if (id < 1e-9) return { c: Kc.v(ld, l(n(jd.t, Xc), [0, 0, 0])) };
var md = [];
for (var nd = 0; nd < Nc; nd++) {
var od = 2 * Math.PI * nd / Nc, pd = l(n(jd.u, Math.cos(od)), n(jd.v, Math.sin(od)));
md.push(Kc.v(l(ld, n(pd, id)), l(n(jd.t, Xc), n(pd, Yc))));
}
return { a: md };
});
for (var ad = 0; ad < $c.length - 1; ad++) {
var bd = $c[ad], cd = $c[ad + 1];
for (var dd = 0; dd < Nc; dd++) {
var ed = (dd + 1) % Nc;
if (bd.a && cd.a) { Kc.t(bd.a[dd], bd.a[ed], cd.a[dd]); Kc.t(bd.a[ed], cd.a[ed], cd.a[dd]); }
else if (cd.a) Kc.t(bd.c, cd.a[ed], cd.a[dd]);
else if (bd.a) Kc.t(bd.a[dd], bd.a[ed], cd.c);
}
}
}
Kc.fechar();
}
function G(Kc, Lc, Mc, Nc, Oc, Pc, Qc) {
var Rc = t(Mc), Sc = p(Mc, Rc), Tc = [];
Kc.abrir();
for (var Uc = 0; Uc < Pc; Uc++) {
var Vc = 2 * Math.PI * Uc / Pc, Wc = l(n(Rc, Math.cos(Vc)), n(Sc, Math.sin(Vc))), Xc = l(Lc, n(Wc, Nc)), Yc = [];
for (var Zc = 0; Zc < Qc; Zc++) { var _c = 2 * Math.PI * Zc / Qc, $c = l(n(Wc, Math.cos(_c)), n(Mc, Math.sin(_c))); Yc.push(Kc.v(l(Xc, n($c, Oc)), $c)); }
Tc.push(Yc);
}
for (var ad = 0; ad < Pc; ad++) for (var bd = 0; bd < Qc; bd++) {
var cd = Tc[ad], dd = Tc[(ad + 1) % Pc], ed = (bd + 1) % Qc;
Kc.t(cd[bd], dd[bd], cd[ed]); Kc.t(cd[ed], dd[bd], dd[ed]);
}
Kc.fechar();
}
var H = { pvc_descarga: "anel", pvc_soldavel: "soldavel", cpvc: "soldavel", pvc_esgoto: "anel", pvc_serie_r: "anel", pvc_esgoto_enterrado: "anel", ppr: "termo", pead: "termo",
cobre: "capilar", cobre_frigorigeno: "capilar", aco_galvanizado: "rosca", aco_preto: "rosca", aco_carbono: "rosca", inox: "rosca",
elet_roscavel: "eletro", elet_soldavel: "eletro", elet_corrugado: "eletro", elet_corrugado_ref: "eletro", elet_aco: "eletro", elet_pead: "eletro", elet_pvc_enterrado: "eletro" };
var I = {
pb: function (Kc) { return 0.5 * Kc + 6; },
od: function (Kc, Lc) { return Lc === "anel" ? 1.13 * Kc + 4 : (Lc === "capilar" ? 1.06 * Kc + 2.4 : (Lc === "rosca" ? 1.28 * Kc + 6 : 1.22 * Kc + 3)); },
z90: function (Kc, Lc) { return Lc + 0.45 * Kc + 2; },
z45: function (Kc, Lc) { return Lc + 0.2 * Kc + 2; },
e: function (Kc) { return Math.max(0.6, 0.06 * Kc); },
raioCurvaEletro: function (Kc) { return 3 * Kc; }
};
function J(Kc, Lc) { var Mc = c().fontes || {}; return (Mc[Kc] || Kc || "") + (Lc ? ", pág. " + Lc : ""); }
function K(Kc, Lc, Mc) {
var Nc = (c().tubos || {})[Kc], Oc = Nc && Nc.dns ? Nc.dns[String(Lc)] : null, Pc = H[Kc] || "soldavel";
if (Kc === "pvc_esgoto") { var Qc = b("HidCatalogoSN", "./hidcatalogosn.js"); if (Qc && i(Lc, 0) > 0 && Qc.DADOS.luva.A[String(i(Lc, 0))] != null) Pc = Qc.junta(Lc); }
var Rc = { material: Kc, dn: i(Lc, 0), junta: Pc, barra: Nc ? Nc.barra_m : null, origem: {}, fontes: [], aConferir: false };
if (Oc && Oc.de) { Rc.de = Oc.de; Rc.origem.de = "norma"; Rc.fontes.push(J(Oc.f)); }
else { Rc.de = i(Lc, 20); Rc.origem.de = "proporcao"; Rc.aConferir = true; }
var Sc = Oc && Oc.classes && Mc && Oc.classes[Mc] != null ? Oc.classes[Mc] : null;
if (Sc != null) { Rc.e = Sc; Rc.origem.e = "norma"; }
else if (Oc && Oc.e) { Rc.e = Oc.e; Rc.origem.e = "norma"; }
else { Rc.e = I.e(Rc.de); Rc.origem.e = "proporcao"; Rc.aConferir = true; }
if (Oc && Oc.pn) Rc.pn = Oc.pn;
if (Oc && Oc.classes) Rc.classe = Sc != null ? Mc : "E";
if (Oc && Oc.pag) Rc.fontes[Rc.fontes.length - 1] += ", pág. " + Oc.pag;
if (Oc && Oc.pb) { Rc.pb = Oc.pb; Rc.origem.pb = Oc.fpb && Oc.fpb !== Oc.f ? "catalogo" : "norma"; if (Oc.fpb && Oc.fpb !== Oc.f) Rc.fontes.push(J(Oc.fpb)); Rc.pbMin = Oc.pbMin || null; }
else { Rc.pb = I.pb(Rc.de); Rc.origem.pb = "proporcao"; Rc.aConferir = true; }
return Rc;
}
var L = { "100x75": "26357470" };
var M = { "100x75": "26752205" };
var N = { "75x75": { cod: "26277299", A: 172.5, B: 44, C: 150.6, F: 39, G: 51.1 }, "100x50": { cod: "26277469", A: 179, B: 50, C: 175.5, F: 39, G: 54.6 }, "100x75": { cod: "26277477", A: 218, B: 50, C: 175.5, F: 44, G: 55.4 }, "150x100": { cod: "26277540", A: 296, B: 60, C: 284.8, F: 50, G: 63.5 } };
var O = { "40x40": { cod: "27690408", A1: 21, C1: 21, B1: 18, C: 21, chan: 0, B2: 18, anel: 22.8 }, "50x50": { cod: "26366941", A1: 26.1, C1: 26.1, B1: 40, C: 38.1, chan: 1.3, B2: 40, anel: 31.7 } };
function P(Kc, Lc, Mc, Nc, Oc, Pc) { return Kc === "pvc_esgoto" && Lc === "te" && !Nc && !Pc ? O[String(i(Mc, 0)) + "x" + String(i(Oc || Mc, 0))] || null : null; }
function Q(Kc, Lc, Mc, Nc, Oc, Pc) {
var Qc = K(Kc, Mc), Rc = Qc.junta, Sc = ((c().conexoes || {})[Kc]) || {};
var Tc = Nc ? Mc + "x" + Nc : String(Mc), Uc = Sc[Lc] && Sc[Lc][Tc];
var Vc = Sc.luva && Sc.luva[String(Mc)];
var Wc = { tipo: Lc, material: Kc, dn: i(Mc, 0), dn2: i(Nc, 0), junta: Rc, de: Qc.de, e: Qc.e, origem: {}, fontes: [], aConferir: false };
if (Uc && Uc.pb) { Wc.pb = Uc.pb; Wc.origem.pb = "catalogo"; }
else if (Vc && Vc.pb) { Wc.pb = Vc.pb; Wc.origem.pb = "catalogo"; }
else if (Rc === "soldavel" && Qc.origem.pb === "norma") { Wc.pb = Qc.pb; Wc.origem.pb = "norma"; }
else { Wc.pb = I.pb(Qc.de); Wc.origem.pb = "proporcao"; Wc.aConferir = true; }
var Xc = Uc && Uc.od ? Uc.od : (Vc && Vc.od ? Vc.od : (Sc.joelho90 && Sc.joelho90[String(Mc)] ? Sc.joelho90[String(Mc)].od : null));
if (Xc) { Wc.od = Xc; Wc.origem.od = "catalogo"; } else { Wc.od = I.od(Qc.de, Rc); Wc.origem.od = "proporcao"; Wc.aConferir = true; }
function Yc(yd) { yd.forEach(function (zd) { if (Uc[zd] != null) { Wc[zd] = Uc[zd]; Wc.origem[zd] = "catalogo"; } }); Wc.fontes.push(J(Uc.f, Uc.pag)); if (Uc.interpretacao) { Wc.aConferir = true; Wc.interpretacao = true; } }
if (Uc) Yc(Object.keys(Uc).filter(function (yd) { return ["f", "pag", "interpretacao", "pb", "od"].indexOf(yd) < 0; }));
var Zc = Kc === "pvc_esgoto" ? d() : null;
if (Zc && (Lc === "joelho90" || Lc === "joelho45") && Zc.joelho && Zc.joelho[String(Mc)]) {
var _c = Zc.joelho[String(Mc)], $c = Lc === "joelho90" ? Math.PI / 2 : Math.PI / 4;
var ad = Math.round((_c.rCentral * Math.tan($c / 2) + (_c.ajuste || 0) + _c.b1 + _c.c1 + _c.b2 + _c.b3) * 100) / 100;
if (Wc.z != null && Math.abs(Wc.z - ad) > 1) Wc.divergencia = "perna do produto " + ad + " mm × " + Wc.z + " mm da ficha";
Wc.z = ad; Wc.zp = ad; Wc.pb = _c.b1; Wc.od = 2 * _c.raioBolsa; Wc.rCentral = _c.rCentral; Wc.deCorpo = Wc.de + (_c.deCorpo - _c.de1);
Wc.origem.z = Wc.origem.zp = Wc.origem.pb = Wc.origem.od = "produto"; Wc.produto = true;
}
if (Zc && (Lc === "curva90" || Lc === "curva45") && Zc.curva && Zc.curva[String(Mc)]) {
var bd = Zc.curva[String(Mc)], cd = Lc === "curva90" ? Math.PI / 2 : Math.PI / 4, dd = bd.rCentral * Math.tan(cd / 2) + (bd.ajuste || 0);
Wc.R = bd.rCentral; Wc.rCentral = bd.rCentral; Wc.z = Math.round((dd + bd.b1 + bd.c1 + bd.c2 + bd.c3 + bd.b3) * 100) / 100; Wc.zp = Math.round((dd + bd.b1) * 100) / 100;
Wc.pb = bd.b1; Wc.od = 2 * bd.raioBolsa; Wc.deCorpo = Wc.de + (bd.deCorpo - bd.de1); Wc.ponta = Math.round(Math.min(Wc.zp - bd.rCentral * Math.tan(cd / 2) - 2, bd.b1 + 6) * 100) / 100;
["R", "z", "zp", "pb", "od", "ponta"].forEach(function (yd) { Wc.origem[yd] = "produto"; }); Wc.produto = true;
}
var ed = Zc || (Kc === "pvc_serie_r" && Nc && M[String(Mc) + "x" + String(Nc)] ? d() : null);
if (ed && Lc === "reducao" && ed.reducao && Nc && ed.reducao[String(Mc) + "x" + String(Nc)]) {
var fd = ed.reducao[String(Mc) + "x" + String(Nc)];
if (ed === Zc && Kc === "pvc_esgoto" && L[String(Mc) + "x" + String(Nc)]) { Wc.tigre = L[String(Mc) + "x" + String(Nc)]; Wc.fontes.push("Tigre cód. " + Wc.tigre + " (redução excêntrica série normal; cotas A/C/anéis/desnível da tabela do produto)"); }
if (ed !== Zc) { Wc.tigre = M[String(Mc) + "x" + String(Nc)]; Wc.fontes.push("Tigre cód. " + Wc.tigre + " (redução excêntrica série reforçada; cotas A/C/anéis/desnível da tabela do produto)"); }
Wc.L = fd.a; Wc.zg = fd.c; Wc.zq = Math.round((fd.a - fd.c) * 100) / 100; Wc.excentrica = true; Wc.ponta = Math.round(fd.c * 0.45 * 100) / 100;
Wc.odPeq = 2 * fd.raioAnel2; Wc.origem.L = Wc.origem.zg = Wc.origem.zq = "produto"; Wc.produto = true;
}
if (Zc && (Lc === "te" || Lc === "te_reducao" || Lc === "juncao") && Zc.linha) {
var gd = String(Mc) + "x" + String(Nc || Oc || Mc), hd = Zc.linha[gd];
if (hd) {
var id = Wc.zb;
if (Lc === "juncao") { Wc.zp = hd.le1 + hd.chan1; Wc.zr = hd.ld1 + hd.chan1 + hd.b1; Wc.zb = hd.e + hd.chan2 + hd.b2; }
else { Wc.zp = hd.a1 + hd.chan1; Wc.zr = hd.c1 + hd.chan1 + hd.b1; Wc.zb = hd.c + hd.chan2 + hd.b2; }
["zp", "zr", "zb"].forEach(function (yd) { Wc[yd] = Math.round(Wc[yd] * 100) / 100; Wc.origem[yd] = "produto"; });
Wc.pb = hd.b1; Wc.od = 2 * hd.raioAnel1; Wc.origem.pb = Wc.origem.od = "produto"; Wc.produto = true;
if (id != null && Math.abs(id - Wc.zb) > 1) Wc.divergencia = "ramal a " + Wc.zb + " mm (produto) × " + id + " mm (ficha)";
}
}
var jd = P(Kc, Lc, Mc, Nc, Oc, Pc);
if (jd) {
Wc.zp = Wc.zr = Math.round((jd.A1 + jd.B1) * 100) / 100; Wc.zb = Math.round((jd.C + jd.chan + jd.B2) * 100) / 100; Wc.pb = jd.B1; Wc.od = 2 * jd.anel;
delete Wc.ponta; delete Wc.origem.ponta; delete Wc.faceLuva; delete Wc.luvaIni; delete Wc.divergencia;
["zp", "zr", "zb", "pb", "od"].forEach(function (yd) { Wc.origem[yd] = "catalogo Tigre (cód. " + jd.cod + ")"; });
Wc.produto = true; Wc.tigre = jd.cod; Wc.aConferir = false; Wc.fontes.push("Tigre, tê curto SN " + String(Mc) + " × " + String(Oc || Mc) + " (cód. " + jd.cod + "): bolsa × bolsa, A1 " + jd.A1 + " = C1 " + jd.C1 + ", B1 " + jd.B1 + ", C " + jd.C + ", chanfro " + jd.chan + " mm");
}
function kd(yd, zd) { if (Wc[yd] == null) { Wc[yd] = zd; Wc.origem[yd] = "proporcao"; Wc.aConferir = true; } }
if (Lc === "joelho90") kd("z", I.z90(Wc.de, Wc.pb));
else if (Lc === "joelho45") kd("z", I.z45(Wc.de, Wc.pb));
else if (Lc === "te" || Lc === "te_reducao" || Lc === "cruzeta") {
var ld = Sc.joelho90 && Sc.joelho90[String(Mc)];
kd("zr", ld ? ld.z : I.z90(Wc.de, Wc.pb)); kd("zb", Wc.zr);
if (Lc === "te_reducao" && Nc) { var md = K(Kc, Nc); Wc.deb = md.de; kd("odb", I.od(md.de, Rc)); Wc.pbb = Q(Kc, "luva", Nc).pb; }
} else if (Lc === "juncao") kd("L", 2 * I.z90(Wc.de, Wc.pb));
else if (Lc === "luva" || Lc === "luva_correr") kd("L", 2 * Wc.pb + 2);
else if (Lc === "uniao") { kd("L", 2 * Wc.pb + 0.55 * Wc.de + 6); kd("odPorca", Wc.od * 1.3); }
else if (Lc === "te_inspecao") {
var nd = Sc.te && Sc.te[String(Mc)];
if (Wc.ponta == null && nd && nd.ponta) { Wc.ponta = nd.ponta; Wc.origem.ponta = "catalogo"; Wc.fontes.push(J(nd.f, nd.pag)); }
if (Wc.ponta == null && Rc === "anel") { Wc.ponta = Math.max(20, 0.5 * Wc.de); Wc.origem.ponta = "proporcao"; Wc.aConferir = true; }
kd("L", 2 * Wc.pb + 1.4 * Wc.de); kd("odTampa", 0.85 * Wc.de); kd("faceTampa", 0.8 * Wc.de);
}
else if (Lc === "cap") kd("L", Wc.pb + 0.15 * Wc.de + 3);
else if (Lc === "curva90" || Lc === "curva45") kd("R", Rc === "eletro" ? I.raioCurvaEletro(Wc.de) : 2 * Wc.de);
else if (Lc === "reducao" || Lc === "luva_reducao") { var od = K(Kc, Nc); Wc.de2 = od.de; Wc.pb2 = Q(Kc, "luva", Nc).pb; Wc.od2 = Q(Kc, "luva", Nc).od; kd("L", Wc.pb + Wc.pb2 + 0.3 * (Wc.de - od.de) + 8); }
else if (Lc === "bucha") { var pd = K(Kc, Nc); Wc.de2 = pd.de; Wc.pb2 = Q(Kc, "luva", Nc).pb; kd("L", Wc.pb2 + 2); }
if (Rc === "eletro" && (Lc === "joelho90" || Lc === "joelho45")) { Wc.R = I.raioCurvaEletro(Wc.de); Wc.origem.R = "proporcao"; Wc.aConferir = true; }
if (Kc === "pvc_esgoto" && Lc === "juncao" && Rc === "anel") {
var qd = String(Mc) + "x" + String(Nc || Oc || Mc), rd = N[qd];
if (rd) {
var sd = Number(qd.split("x")[1]), td = Q(Kc, "luva", sd), ud = (td.od || td.de) / 2, vd = Math.SQRT1_2;
Wc.L = rd.A; Wc.zp = rd.G; Wc.zr = Math.round((rd.A - rd.G) * 100) / 100; Wc.pb = rd.B; Wc.ponta = Math.round(Math.min(Wc.ponta != null ? Wc.ponta : rd.G, rd.G - 2) * 100) / 100;
Wc.zb = Math.round(((rd.C - Wc.de / 2 - ud * vd) / vd) * 100) / 100;
["L", "zp", "zr", "pb", "ponta", "zb"].forEach(function (yd) { Wc.origem[yd] = "catalogo Tigre (cód. " + rd.cod + ")"; });
Wc.produto = true; Wc.tigre = rd.cod; delete Wc.divergencia; Wc.aConferir = false; Wc.fontes.push("Tigre, junção simples 45° esgoto série normal " + qd + " (cód. " + rd.cod + "): A " + rd.A + ", B " + rd.B + ", C " + rd.C + ", G " + rd.G + ", F " + rd.F + " mm");
}
}
R(Wc, Kc, Lc, Mc, Oc, Pc);
if (Kc === "pvc_esgoto" && Lc === "juncao" && i(Mc, 0) === 40 && i(Nc || Oc || Mc, 0) === 40) {
var wd = b("HidCatalogoSN", "./hidcatalogosn.js"), xd = wd && wd.DADOS && wd.DADOS.juncao && wd.DADOS.juncao.cotas;
if (xd && xd.A["40"] != null) {
Wc.L = xd.A["40"]; Wc.zp = xd.C["40"]; Wc.zr = Math.round((xd.A["40"] - xd.C["40"]) * 100) / 100; Wc.pb = xd.B["40"]; Wc.duasBolsas = true; Wc.tigre = "27710409";
delete Wc.ponta; delete Wc.origem.ponta; delete Wc.faceLuva; delete Wc.luvaIni; delete Wc.divergencia;
["L", "zp", "zr", "pb"].forEach(function (yd) { Wc.origem[yd] = "catalogo Tigre (cód. 27710409)"; });
Wc.produto = true; Wc.aConferir = false; Wc.fontes.push("Tigre, junção simples 40 × 40 (cód. 27710409), FT Esgoto Série Normal p.7: A " + xd.A["40"] + ", B " + xd.B["40"] + ", C " + xd.C["40"] + " mm; três bolsas soldáveis");
}
}
return Wc;
}
function R(Kc, Lc, Mc, Nc, Oc, Pc) {
var Qc = Za(Lc, Mc, Nc); if (!Qc) return;
if (Lc === "pvc_esgoto" && Mc === "juncao" && N[String(Nc) + "x" + String(Oc || Nc)]) return;
if (P(Lc, Mc, Nc, 0, Oc, Pc)) return;
var Rc = [];
function Sc(ed, fd, gd) { fd = Math.round(fd * 100) / 100; if (Kc[ed] != null && Math.abs(Kc[ed] - fd) >= 0.5) Rc.push(gd + " " + fd + " mm (peça medida) × " + Kc[ed] + " mm (antes)"); Kc[ed] = fd; Kc.origem[ed] = "produto (perfil medido)"; }
function Tc(ed) { var fd = ed.ext || []; return fd.length ? 2 * fd[fd.length - 1][1] : 0; }
var Uc = Qc.pernas, Vc = Uc.filter(function (ed) { return ed.luva; })[0] || null;
if (Qc.tipo === "cotovelo") {
var Wc = (Qc.angulo || 90) * Math.PI / 180, Xc = /90/.test(Mc) ? Math.PI / 2 : (/45/.test(Mc) ? Math.PI / 4 : Wc);
var Yc = function (ed) { return ed - (Qc.rCentral || 0) * Math.tan(Wc / 2) + (Qc.rCentral || 0) * Math.tan(Xc / 2); };
var Zc = Uc.filter(function (ed) { return ed !== Vc; })[0] || Uc[0];
Sc("z", Yc(Zc.face), "face da bolsa"); Sc("pb", Zc.face - Zc.conector, "bolsa"); Sc("od", Tc(Zc), "externo da bolsa");
if (Vc && Vc.luvaIni > 0) { Sc("zp", Yc(Qa(Vc)), "ponta"); Sc("ponta", Qa(Vc) - Vc.luvaIni, "comprimento da ponta"); Kc.faceLuva = Math.round(Yc(Vc.face) * 100) / 100; Kc.luvaIni = Math.round(Yc(Vc.luvaIni) * 100) / 100; }
else Sc("zp", Yc(Zc.face), "face");
if (Qc.rCentral) { Kc.rCentral = Qc.rCentral; Kc.R = Qc.rCentral; }
} else if (Qc.tipo === "derivacao") {
var _c = Uc.filter(function (ed) { return !Uc.some(function (fd) { return fd !== ed && ed.d[0] * fd.d[0] + ed.d[1] * fd.d[1] + ed.d[2] * fd.d[2] < -0.99; }); })[0];
if (Qc.ramalForaDoCatalogo || !_c || !(_c.ext || []).length || Math.abs((Oc || Nc) - _c.dn) > 0.5) return;
var $c = Uc.filter(function (ed) { return Uc.some(function (fd) { return fd !== ed && ed.d[0] * fd.d[0] + ed.d[1] * fd.d[1] + ed.d[2] * fd.d[2] < -0.99; }); });
var ad = $c.filter(function (ed) { return ed.luva; })[0] || $c[0], bd = $c.filter(function (ed) { return ed !== ad; })[0], cd = Uc.filter(function (ed) { return $c.indexOf(ed) < 0; })[0];
if (!ad || !bd || !cd) return;
if (ad.luva && ad.luvaIni > 0) { Sc("zp", Qa(ad), "ponta"); Sc("ponta", Qa(ad) - ad.luvaIni, "comprimento da ponta"); Kc.faceLuva = ad.face; Kc.luvaIni = ad.luvaIni; }
else Sc("zp", ad.face, "face da linha"); Sc("zr", bd.face, "face da linha"); Sc("pb", bd.face - bd.conector, "bolsa"); Sc("od", Tc(bd), "externo da bolsa");
if (!Qc.ramalForaDoCatalogo && (cd.ext || []).length && Math.abs((Oc || Nc) - cd.dn) < 0.5) Sc("zb", cd.face, "face do ramal");
} else if (Qc.tipo === "reta") {
var dd = Uc.filter(function (ed) { return ed.face > 1; });
if (dd.length === 1) { Sc("L", dd[0].face, "comprimento"); Sc("pb", Math.abs(dd[0].conector), "bolsa"); if (Kc.pb2 == null && Qc.lote) { Kc.pb2 = Math.round((dd[0].face - Math.abs(dd[0].conector)) * 100) / 100; Kc.origem.pb2 = "produto (perfil medido)"; } }
else if (dd.length >= 2) { Sc("L", dd[0].face + dd[1].face, "comprimento"); Sc("pb", dd[0].face - dd[0].conector, "bolsa"); Sc("od", Tc(dd[0]), "externo"); if (Qc.lote && Math.abs((dd[1].face - dd[1].conector) - Kc.pb) >= 0.5) { Kc.pb2 = Math.round((dd[1].face - dd[1].conector) * 100) / 100; Kc.origem.pb2 = "produto (perfil medido)"; } }
}
if (Qc.tipo === "cotovelo" && !Uc.some(function (ed) { return ed.luva; }) && Kc.ponta != null) { delete Kc.ponta; if (Kc.origem) delete Kc.origem.ponta; Rc.push("sem ponta: o perfil medido tem bolsa em todas as pernas (a ponta do catálogo não existe nesta peça)"); }
Kc.produto = true; Kc.perfilMedido = Qc.familia; Kc.aConferir = false;
if (Rc.length) Kc.divergencia = (Kc.divergencia ? Kc.divergencia + "; " : "") + Rc.join("; ");
}
var S = {
pvc_soldavel: { cor: "#81705F", rug: 0.5, met: 0, verniz: 0, env: 0.5, nome: "PVC soldável marrom",
fonteCor: "mediana dos pixels marrons das fotos: catálogo predial (soldável, págs. 12-13) #885D36 e ficha de água fria soldável (joelho, pág. 19) #8F7664; 06/11/2026: o render ao lado da foto do catálogo saía alaranjado (cobre) — tom menos saturado, entre as duas fotos, levemente brilhante (rug 0,5). 26/12/2026: ainda saía alaranjado ao lado da foto Amanco (#887360; o #8A5E37 aparecia como #956332) — trocado pelo tom que, iluminado, fica como a foto" },
pvc_esgoto: { cor: "#E2E2DE", rug: 0.42, met: 0, verniz: 0, env: 0.5, nome: "PVC esgoto série normal branco",
fonteCor: "foto do catálogo Tigre Predial 2025 (esgoto série normal, págs. 22-23): mediana #E7E7E7 sob a luz da foto — branco frio, nunca o branco puro (antes: ficha Amanco, junção pág. 18, #E6DECC)" },
pvc_serie_r: { cor: "#9DA39C", rug: 0.42, met: 0, verniz: 0, env: 0.5, nome: "PVC série reforçada cinza",
fonteCor: "foto do catálogo Tigre Predial 2025 (esgoto série reforçada, pág. 24): mediana #A8ADA7 em 12 peças — cinza levemente esverdeado; NBR 5688:2018: série R cinza" },
pvc_descarga: { cor: "#E6E6E1", rug: 0.45, met: 0, verniz: 0, env: 0.5, nome: "PVC branco (tubo de descida da válvula)", fonteCor: "tubo branco da peça de catálogo 'tubo de descida com joelho azul' (aecweb TVDV 120798; Krona acessórios 01/2023); tom a conferir com a foto do produto" },
pvc_esgoto_enterrado: { cor: "#BF7638", rug: 0.58, met: 0, verniz: 0, env: 0.45, nome: "PVC ocre enterrado", fonteCor: "NBR 7362:2025, tubo ocre (tom a conferir com foto do produto)" },
ppr: { cor: "#1FA374", rug: 0.55, met: 0, verniz: 0, env: 0.5, nome: "PPR verde", fonteCor: "verde das fotos das fichas Amanco PPR (26/12/2026)" },
cpvc: { cor: "#E0D2AA", rug: 0.55, met: 0, verniz: 0, env: 0.5, nome: "CPVC creme", fonteCor: "bege/creme da linha CPVC (tom a conferir com foto da ficha)" },
cobre: { cor: "#B9733F", rug: 0.3, met: 1, verniz: 0, nome: "cobre" },
cobre_frigorigeno: { cor: "#2E2F31", rug: 0.85, met: 0, verniz: 0, nome: "cobre isolado (espuma elastomérica)" },
aco_galvanizado: { cor: "#AAB0B4", rug: 0.45, met: 0.85, verniz: 0, nome: "aço galvanizado" },
aco_preto: { cor: "#3C3D40", rug: 0.5, met: 0.7, verniz: 0, nome: "aço preto" },
aco_carbono: { cor: "#4A4C50", rug: 0.5, met: 0.7, verniz: 0, nome: "aço carbono" },
inox: { cor: "#C9CDD0", rug: 0.22, met: 1, verniz: 0, nome: "aço inox" },
pead: { cor: "#232427", rug: 0.6, met: 0, verniz: 0, env: 0.5, nome: "PEAD preto" },
elet_corrugado: { cor: "#E5C21F", rug: 0.6, met: 0, verniz: 0, env: 0.5, nome: "eletroduto corrugado amarelo" },
elet_corrugado_ref: { cor: "#E0782A", rug: 0.6, met: 0, verniz: 0, env: 0.5, nome: "eletroduto corrugado reforçado laranja" },
elet_roscavel: { cor: "#3E3F42", rug: 0.55, met: 0, verniz: 0, env: 0.5, nome: "eletroduto rígido preto" },
elet_pvc_enterrado: { cor: "#3F4042", rug: 0.55, met: 0, verniz: 0, env: 0.5, nome: "eletroduto rígido preto (rede enterrada)" },
elet_pead: { cor: "#31353D", rug: 0.3, met: 0, verniz: 0, env: 1.1, nome: "eletroduto corrugado de PEAD (rede enterrada)" },
elet_soldavel: { cor: "#9EA3A7", rug: 0.55, met: 0, verniz: 0, env: 0.5, nome: "eletroduto rígido cinza" },
elet_aco: { cor: "#B4B9BD", rug: 0.42, met: 0.8, verniz: 0, nome: "eletroduto de aço galvanizado" },
duto_chapa: { cor: "#B7BCC0", rug: 0.4, met: 0.8, verniz: 0, nome: "chapa galvanizada" },
duto_flex: { cor: "#CDD0D2", rug: 0.5, met: 0.9, verniz: 0, nome: "alumínio flexível" },
eletrocalha: { cor: "#B4B9BD", rug: 0.42, met: 0.8, verniz: 0, nome: "eletrocalha galvanizada" },
alvenaria: { cor: "#9C9890", rug: 0.92, met: 0, verniz: 0, env: 0.35, nome: "alvenaria revestida (argamassa)" },
concreto: { cor: "#B3B1AB", rug: 0.88, met: 0, verniz: 0, env: 0.35, nome: "concreto pré-moldado" }
};
var T = {
corpoCreme: { cor: "#E3DCCA", rug: 0.42, met: 0, verniz: 0, env: 0.5, nome: "PVC série reforçada creme (Amanco)", fonteCor: "mediana das fotos das fichas Amanco da série reforçada (#E1DAC8)" },
latao: { cor: "#C9A44C", rug: 0.3, met: 1, verniz: 0, nome: "latão" },
bronze: { cor: "#8A5634", rug: 0.8, met: 0.45, verniz: 0, nome: "bronze fundido (corpo da base Deca, superfície áspera)" },
latao_fundido: { cor: "#94703E", rug: 0.6, met: 0.75, verniz: 0, nome: "latão fundido (corpo do registro, superfície jateada)" },
volantePreto: { cor: "#1B1C1E", rug: 0.32, met: 0, verniz: 0.5, env: 0.7, nome: "volante preto do registro de pressão (Docol)" },
porca: { cor: "#3B3632", rug: 0.6, met: 0.3, verniz: 0, nome: "porca do castelo (escura)" },
cromado: { cor: "#F2F4F6", rug: 0.3, met: 0.85, verniz: 0, nome: "cromado" },
cromadoAcetinado: { cor: "#DADBDA", rug: 0.46, met: 0.7, verniz: 0, nome: "cromado acetinado (volante do acabamento DocolBase)" },
alavanca: { cor: "#E0482A", rug: 0.42, met: 0, verniz: 0.35, env: 0.7, acabamento: "plastico", nome: "alavanca vermelho-alaranjada do registro de esfera (PVC)" },
corpoRegistro: { cor: "#7E6456", rug: 0.34, met: 0, verniz: 0.55, env: 0.55, acabamento: "plastico", nome: "PVC marrom polido (corpo do registro monobloco)" },
esferaPvc: { cor: "#D9D6CF", rug: 0.3, met: 0, verniz: 0.4, env: 0.7, nome: "esfera de PVC do registro" },
vedacao: { cor: "#F2F0EA", rug: 0.5, met: 0, verniz: 0, env: 0.5, nome: "anel de vedação do registro" },
vedacaoVermelha: { cor: "#6E1F1A", rug: 0.7, met: 0, verniz: 0, env: 0.4, nome: "junta de vedação vermelha da válvula de retenção (Docol)" },
corpoBranco: { cor: "#EDEEEC", rug: 0.36, met: 0, verniz: 0.2, env: 0.6, acabamento: "plastico", nome: "PVC branco do registro soldável (Docol BaseTec)" },
volanteAmarelo: { cor: "#F0B90B", rug: 0.38, met: 0, verniz: 0.3, env: 0.6, nome: "volante de alumínio pintado de amarelo (Docol)" },
adaptador: { cor: "#81705F", rug: 0.5, met: 0, verniz: 0, env: 0.5, nome: "adaptador curto soldável × rosca (PVC marrom)" },
volante: { cor: "#8E2B2B", rug: 0.5, met: 0.2, verniz: 0, env: 0.6, nome: "volante pintado" },
azulDescarga: { cor: "#2F7FC8", rug: 0.45, met: 0, verniz: 0, env: 0.5, nome: "joelho azul do tubo de descida da válvula (com anéis)" },
azul: { cor: "#2A8FD9", rug: 0.52, met: 0, verniz: 0, env: 0.5, nome: "conexão com bucha de latão (azul)" },
grelha: { cor: "#DADDE0", rug: 0.2, met: 1, verniz: 0, nome: "grelha inox" },
pintura_incendio: { cor: "#B3201F", rug: 0.45, met: 0.1, verniz: 0.15, nome: "aço pintado de vermelho (IT 17 5.16.5)" },
anel: { cor: "#1F2023", rug: 0.85, met: 0, verniz: 0, nome: "anel de borracha" },
fenda: { cor: "#2B2D30", rug: 0.9, met: 0, verniz: 0, nome: "fenda da grelha (vão escuro)" },
marcador: { cor: "#E0262B", rug: 0.5, met: 0, verniz: 0, nome: "marcador de problema", emissivo: 0.35 },
marca: { cor: "#E2E2DE", rug: 0.42, met: 0, verniz: 0, env: 0.5, nome: "marcação do fabricante (textura sobre a peça)" },
ligacao: { cor: "#5B6B7A", rug: 0.5, met: 0, verniz: 0, nome: "ponto de ligação", emissivo: 0.2 },
ferro: { cor: "#35383C", rug: 0.6, met: 0.7, verniz: 0, nome: "tampão de ferro fundido" },
tijolo: { cor: "#A5603F", rug: 0.92, met: 0, verniz: 0, env: 0.35, nome: "tijolo maciço cerâmico" },
tampaConcreto: { cor: "#BDBBB5", rug: 0.9, met: 0, verniz: 0, env: 0.35, nome: "tampa de concreto" }
};
function U(Kc, Lc, Mc) {
if (Mc && Mc !== "corpo" && T[Mc]) return V(T[Mc], Mc);
if (Lc === "incendio" && /^aco_/.test(Kc || "")) return V(T.pintura_incendio, "pintura_incendio");
var Nc = S[Kc]; return Nc ? V(Nc, Kc) : V({ cor: "#9AA0A6", rug: 0.55, met: 0, verniz: 0, env: 0.5, nome: "genérico" }, "generico");
}
function V(Kc, Lc) { var Mc = { chave: Lc }; Object.keys(Kc).forEach(function (Nc) { Mc[Nc] = Kc[Nc]; }); return Mc; }
var W = 1.012;
function X(Kc, Lc) { return Lc === "anel" ? Kc / 2 + Math.max(1.4, 0.035 * Kc) : Kc / 2 * W; }
function Y(Kc) { return Math.max(2, 0.05 * Kc.de); }
function Z(Kc, Lc, Mc) { var Nc = Mc.de / 2, Oc = Math.min(1.5, Mc.e * 0.7), Pc = Math.max(Nc * 0.6, Nc - Math.max(Mc.e, 1.2)); Kc.push([Math.min(Lc * 0.8, 0.5 * Mc.de), 0], [0, Pc], [0, Nc - Oc], [Oc * 3.7, Nc], [Lc, Nc]); }
function _(Kc, Lc, Mc, Nc, Oc) {
var Pc = ha(Lc), Qc = Mc / Math.max(0.3, Nc), Rc = Oc - Lc.pb - fa(Lc);
var Sc = [[0, 0]];
var Tc = Math.min(Pc * 1.1, Mc * 1.1), Uc = Qc * 0.8, Vc = Math.min(Qc + 0.22 * Lc.de, Rc - 0.5);
if (Kc === "juncao" && Vc > Uc + 2 && Tc > Pc + 0.2) {
Sc.push([0, Tc]);
for (var Wc = 0; Wc <= 6; Wc++) { var Xc = Wc / 6; Sc.push([Uc + (Vc - Uc) * Xc, Pc + (Tc - Pc) * (0.5 + 0.5 * Math.cos(Math.PI * Xc))]); }
} else Sc.push([0, Pc]);
Sc.push([Rc, Pc]);
return Sc;
}
var $ = {};
function aa(Kc) {
if (!Kc || !Oa.ligado || (Kc.material !== "pvc_esgoto" && Kc.material !== "pvc_serie_r")) return null;
var Lc = Kc.material + ":" + Kc.dn; if ($[Lc] !== undefined) return $[Lc];
var Mc = Za(Kc.material, "luva", i(Kc.dn, 0)), Nc = null;
if (Mc && Mc.pernas && Mc.pernas.length === 2) {
var Oc = Mc.pernas.filter(function (Vc) { return Vc.face === 0; })[0], Pc = [];
Mc.pernas.forEach(function (Vc) {
var Wc = Vc.ext || []; if (Wc.length < 3) return;
Pc.push(Oc && Vc !== Oc ? Wc.map(function (Xc) { return [Xc[0], Xc[1]]; }) : Wc.map(function (Xc) { return [Vc.face - Xc[0], Xc[1]]; }).reverse());
});
var Qc = function (Vc) { return Math.max.apply(null, Vc.map(function (Wc) { return Wc[1]; })) - Math.min.apply(null, Vc.map(function (Wc) { return Wc[1]; })); };
Pc.sort(function (Vc, Wc) { return Qc(Wc) - Qc(Vc); });
var Rc = Pc[0];
if (Rc && Qc(Rc) > 0.5) {
var Sc = Rc.filter(function (Vc) { return Vc[0] > 1; }).reduce(function (Vc, Wc) { return Math.min(Vc, Wc[1]); }, 1e9), Tc = -1;
Rc.forEach(function (Vc, Wc) { if (Vc[0] < 0.6 * Rc[Rc.length - 1][0] && Vc[1] > Sc + 0.3) Tc = Wc; });
var Uc = Rc.slice(0, Tc + 2).map(function (Vc) { return [Math.max(0, Vc[0]), Vc[1]]; });
if (Tc >= 0 && Uc.length > 1) Nc = { pts: Uc, rB: Uc[Uc.length - 1][1], rLabio: Uc[0][1] };
}
}
$[Lc] = Nc; return Nc;
}
function ba(Kc) {
var Lc = aa(Kc); if (!Lc) return Kc;
var Mc = Math.round(2 * Lc.rLabio * 100) / 100;
if (Kc.od != null && Math.abs(Kc.od - Mc) >= 0.5) Kc.divergencia = (Kc.divergencia ? Kc.divergencia + "; " : "") + "externo da boca " + Mc + " mm (bolsa medida) × " + Kc.od + " mm (ficha)";
Kc.od = Mc; Kc.origem.od = "produto (bolsa medida da luva)"; if (!Kc.perfilMedido) Kc.perfilMedido = "bolsa da luva simples (bocas)";
return Kc;
}
function ca(Kc, Lc, Mc, Nc) {
if (aa(Lc)) { Kc.push([Kc[Kc.length - 1][0] + 0.4, Nc || ha(Lc)]); return; }
var Oc = Kc[Kc.length - 1][0], Pc = Nc || ha(Lc), Qc = Math.max(0.8, 0.013 * Lc.de), Rc = fa(Lc), Sc = Math.max(1.6, 0.025 * Lc.de);
Kc.push([Oc + 0.4, Pc + Qc], [Oc + 0.4 + Sc, Pc + Qc], [Oc + 0.8 + Sc, Pc], [Oc + (Mc ? 1.5 + Sc : Math.max(Rc, 1.2 + Sc)), Pc]);
}
function da(Kc, Lc, Mc, Nc, Oc, Pc) {
if (!Kc || Oc.junta !== "anel") return;
if (Oc.aloj) {
var Qc = Oc.aloj, Rc = Mc + Nc * (Qc.a + 0.4), Sc = Mc + Nc * (Qc.b - 0.4), Tc = Math.min(Rc, Sc), Uc = Math.max(Rc, Sc), Vc = Oc.de / 2 + 0.45, Wc = (Vc + Qc.r) / 2, Xc = (Uc - Tc) * 0.3;
if (z === 1) { A(Kc, Lc, ia([[Uc, Qc.r - 0.15], [Uc - Xc, Vc], [Tc + Xc, Vc], [Tc, Qc.r - 0.15]]), Math.min(Pc, 24), false); return; }
A(Kc, Lc, ia([[Tc, Wc], [Tc, Qc.r - 0.15], [Uc, Qc.r - 0.15], [Uc, Wc], [Uc - Xc, Vc], [Tc + Xc, Vc]]), Pc, true); return;
}
var Yc = Y(Oc), Zc = Mc + Nc * 2.5, _c = Mc + Nc * (2.5 + Yc), $c = Math.min(Zc, _c), ad = Math.max(Zc, _c);
var bd = aa(Oc), cd = Math.min(X(Oc.de, "anel") - 0.35, Oc.rMaxAnel || (bd ? bd.rLabio - 1 : Infinity)); if (!(cd > Oc.de / 2 + 0.6)) cd = Oc.de / 2 + 0.6;
var dd = bd ? Math.min(Pc, 24) : Pc, ed = bd ? (Oc.de / 2 + 0.3) / Math.cos(Math.PI / dd) + 0.1 : Oc.de / 2 + 0.45; if (cd < ed + 0.4) cd = ed + 0.4;
A(Kc, Lc, ia([[$c, ed], [$c, cd], [ad, cd], [ad, ed]]), dd, true);
}
function ea(Kc, Lc, Mc, Nc) {
var Oc = [];
ga(Oc, 0, +1, Lc);
Oc.push([Lc.pb + fa(Lc), Nc]);
Oc.push([Kc - Mc.pb - fa(Mc), Nc]);
var Pc = []; ga(Pc, Kc, -1, Mc); Pc.reverse();
return Oc.concat(Pc);
}
function fa(Kc) { if (aa(Kc)) return Math.max(1.5, 0.02 * Kc.de); return Kc.junta === "anel" ? Math.max(4, 0.15 * Kc.de) : Math.max(1.5, 0.05 * Kc.de); }
function ga(Kc, Lc, Mc, Nc) {
var Oc = Nc.od / 2, Pc = X(Nc.de, Nc.junta), Qc = Math.min(Nc.pb * 0.85, Math.max(4, 0.55 * Nc.de)), Rc, Sc = aa(Nc);
if (Sc) {
Pc = Nc.de / 2 + 0.3;
Kc.push([Lc + Mc * Qc, 0], [Lc + Mc * Qc, Pc], [Lc, Pc]);
if (Nc.lisa) Kc.push([Lc, Sc.rLabio]); else Sc.pts.forEach(function (ad) { if (ad[0] < Nc.pb - 1) Kc.push([Lc + Mc * ad[0], ad[1]]); });
Kc.push([Lc + Mc * Nc.pb, Nc.lisa ? Sc.rLabio : Sc.rB]);
return;
}
if (Nc.junta === "anel") { Qc = Math.max(Qc, Math.min(Nc.pb * 0.9, Y(Nc) + 6)); Kc.push([Lc + Mc * Qc, 0], [Lc + Mc * Qc, Pc], [Lc, Pc]); }
else Kc.push([Lc + Mc * Qc, 0], [Lc, Pc]);
var Tc = Math.min(1.2, 0.35 + 0.01 * Nc.de);
if (Nc.junta === "anel") {
var Uc = Oc, Vc = Math.max(Pc + Nc.e * 1.4, Oc - (Oc - Pc) * 0.45), Wc = Math.max(0.7, 0.011 * Nc.de);
var Xc = Math.max(2.4, 0.045 * Nc.de), Yc = Math.max(1.2, 0.018 * Nc.de);
Rc = Math.max(Xc + Yc + 2, Math.min(Nc.pb * 0.42, 0.35 * Nc.de + 6));
Kc.push([Lc, Uc - Tc], [Lc + Mc * Tc, Uc], [Lc + Mc * Xc, Uc], [Lc + Mc * (Xc + 0.5), Uc - Wc], [Lc + Mc * (Xc + 0.5 + Yc), Uc - Wc],
[Lc + Mc * (Xc + 1 + Yc), Uc - 0.3 * Wc], [Lc + Mc * Rc, Uc - 0.3 * Wc], [Lc + Mc * Math.min(Nc.pb - 1, Rc + Math.max(3, 0.08 * Nc.de)), Vc], [Lc + Mc * Nc.pb, Vc]);
} else if (Nc.junta === "rosca") {
Rc = Math.max(2.5, 0.12 * Nc.de);
Kc.push([Lc, Oc], [Lc + Mc * Rc, Oc], [Lc + Mc * Rc, Oc * 0.95], [Lc + Mc * Nc.pb, Oc * 0.95]);
} else if (Nc.material === "cpvc" || Nc.material === "ppr") {
Kc.push([Lc, Oc - Tc], [Lc + Mc * Tc, Oc], [Lc + Mc * Nc.pb, Oc]);
} else {
Rc = Math.max(1.6, 0.07 * Nc.de);
var Zc = Oc * 0.955, _c = Oc * 0.972, $c = Math.max(Rc + 2.5, Nc.pb - 1.4);
Kc.push([Lc, Oc - Tc], [Lc + Mc * Tc, Oc], [Lc + Mc * Rc, Oc], [Lc + Mc * (Rc + 0.6), Zc], [Lc + Mc * ($c - 0.5), Zc], [Lc + Mc * $c, _c], [Lc + Mc * Nc.pb, _c]);
}
}
function ha(Kc) {
if (aa(Kc)) return Kc.de / 2;
if (Kc.material === "cpvc" || Kc.material === "ppr") return Kc.od / 2;
if (Kc.junta === "anel") return Math.max(Kc.de / 2 + Kc.e * 1.6, Kc.de / 2 + 1.5);
if (Kc.junta === "capilar") return Kc.de / 2 + Math.max(0.8, Kc.e * 1.5);
return Kc.od / 2 * 0.94;
}
function ia(Kc) { return Kc.map(function (Lc) { return Lc.length > 2 ? [Lc[0] * j, Lc[1] * j, Lc[2], Lc[3]] : [Lc[0] * j, Lc[1] * j]; }); }
function ja(Kc, Lc) { return { papel: Lc || "corpo", malha: Kc }; }
function ka(Kc, Lc, Mc) { if (Kc === "icone") return 48; if (Kc === "longe") return 8; if (Lc >= 70) return 24; if (Mc >= 4) return 16; if (Mc === 3) return 18; return 20; }
function la(Kc, Lc) { return Lc ? (Kc >= 70 ? 4800 : 3200) : (Kc >= 70 ? 2800 : 2000); }
function ma(Kc, Lc, Mc, Nc) {
if (Nc === "longe" || Nc === "icone") return Kc;
var Oc = Math.floor(la(Mc, true) / (2 * Math.max(1, Lc)) / 4) * 4;
return Math.max(16, Math.min(Kc, Oc));
}
function na(Kc, Lc) {
Lc = Lc || {};
var Mc = K(Kc.material, Kc.dn, Kc.classe), Nc = s(Kc.p1), Oc = s(Kc.p2);
if (Lc.desloc1) Nc = l(Nc, s(Lc.desloc1)); if (Lc.desloc2) Oc = l(Oc, s(Lc.desloc2));
var Pc = r(m(Oc, Nc)), Qc = q(m(Oc, Nc));
var Rc = Math.max(0, i(Lc.recuo1, 0)), Sc = Math.max(0, i(Lc.recuo2, 0));
if (Rc + Sc > Qc - 0.002) { var Tc = (Qc - 0.002) / Math.max(1e-9, Rc + Sc); Rc *= Math.max(0, Tc); Sc *= Math.max(0, Tc); }
var Uc = l(Nc, n(Pc, Rc)), Vc = (Qc - Rc - Sc) / j, Wc = Mc.de / 2, Xc = Wc - Mc.e, Yc = ka(Lc.lod, Mc.de);
var Zc = new u(), _c = new u(), $c = Math.min(Mc.e * 0.6, 2.5), ad = $c / Math.tan(15 * Math.PI / 180);
if (ad > Vc / 3) { ad = Vc / 3; $c = ad * Math.tan(15 * Math.PI / 180); }
var bd = [[0, Xc]];
if (Lc.livre1) bd.push([0, Wc - $c], [ad, Wc]); else bd.push([0, Wc]);
if (Lc.livre2) bd.push([Vc - ad, Wc], [Vc, Wc - $c]); else bd.push([Vc, Wc]);
bd.push([Vc, Xc]);
A(Zc, v(Uc, Pc), ia(bd), Yc, true);
if (Lc.bolsaIntegral2 && Mc.junta === "anel" && Lc.bolsaAtras2 == null) { Lc = va(Lc, []); var cd = Q(Kc.material, "luva", Kc.dn); Lc.bolsaAtras2 = (Mc.pb + fa({ material: Kc.material, dn: Kc.dn, de: Mc.de, e: Mc.e, pb: Mc.pb, od: cd.od, junta: Mc.junta })) * j; }
[[Lc.bolsaAtras1, Uc, Pc], [Lc.bolsaAtras2, l(Uc, n(Pc, Vc * j)), n(Pc, -1)]].forEach(function (Dd) {
if (Dd[0] == null || Mc.junta !== "anel") return;
var Ed = Q(Kc.material, "luva", Kc.dn), Fd = { material: Kc.material, dn: Kc.dn, de: Mc.de, e: Mc.e, pb: Mc.pb, od: Ed.od, junta: Mc.junta }, Gd = [];
ga(Gd, 0, +1, Fd);
Gd.push([Mc.pb + fa(Fd), Wc * 0.999], [Mc.pb + fa(Fd) + 1, Wc * 0.999], [Mc.pb + fa(Fd) + 1, 0]);
var Hd = v(l(Dd[1], n(Dd[2], -Dd[0])), Dd[2]);
A(Zc, Hd, ia(Gd), Yc, false); da(_c, Hd, 0, +1, Fd, Yc);
});
if (Lc.bolsaIntegral2 && Kc.material === "pvc_soldavel" && Mc.pb > 0) {
var dd = l(Uc, n(Pc, Vc * j)), ed = Math.max(1.5 * Mc.e, 0.12 * Mc.de), fd = Math.min(0.6, Mc.e * 0.3), gd = Wc + Mc.e;
A(Zc, v(dd, Pc), ia([[0, Wc], [ed, gd], [ed + Mc.pb - fd, gd], [ed + Mc.pb, gd - fd], [ed + Mc.pb, Wc + 0.03]]), Yc, true);
}
var hd = [];
if (Mc.barra && Qc / j > Mc.barra * 1000 + 1) {
var id = Q(Kc.material, "luva", Kc.dn);
for (var jd = Mc.barra; jd < Qc - 0.05; jd += Mc.barra) {
var kd = l(Nc, n(Pc, jd));
if (jd < Rc + 0.05 || jd > Qc - Sc - 0.05) continue;
if (Kc.emenda === "luva" && (Mc.junta === "soldavel" || Mc.junta === "anel")) {
var ld = id.L / 2;
A(Zc, v(l(kd, n(Pc, -ld * j)), Pc), ia(ea(id.L, id, id, ha(id))), Yc, false);
} else if (Mc.junta === "soldavel") {
var md = Math.max(1.5 * Mc.e, 0.12 * Mc.de), nd = Math.min(0.6, Mc.e * 0.3), od = Wc + Mc.e;
A(Zc, v(l(kd, n(Pc, -Mc.pb * j)), Pc), ia([[0, 0], [0, Wc + 0.03], [0, od - nd], [nd, od], [Mc.pb, od], [Mc.pb + md, Wc], [Mc.pb + md, 0], [0, 0]]), Yc, false);
} else {
var pd = { material: Kc.material, dn: Kc.dn, de: Mc.de, e: Mc.e, pb: Mc.pb, od: id.od, junta: Mc.junta }, qd = [];
ga(qd, 0, +1, pd);
qd.push([Mc.pb + fa(pd), Wc * 0.999], [Mc.pb + fa(pd) + 1, Wc * 0.999], [Mc.pb + fa(pd) + 1, 0]);
var rd = v(l(kd, n(Pc, -Mc.pb * j)), Pc);
A(Zc, rd, ia(qd), Yc, false); da(_c, rd, 0, +1, pd, Yc);
}
hd.push({ s: jd, tipo: Kc.emenda === "luva" ? "luva" : "bolsa" });
}
}
var sd = [ja(Zc)]; if (_c.idx.length) sd.push(ja(_c, "anel"));
var td = h();
var ud = { pvc_esgoto: "TIGRE", pvc_serie_r: "TIGRE", ppr: "AMANCO WAVIN", cpvc: "AMANCO WAVIN", cobre: "" };
if (td && (Lc.lod === "perto" || Lc.marcaIcone) && ud[Kc.material] != null && Vc > 4 * Mc.de) {
var vd = Math.min(16, Math.max(5, 0.16 * Mc.de)), wd = Math.max(8, Math.floor(Math.min(Vc * 0.6, 520) / vd / 8) * 8), ld = wd * vd, xd = (Vc - ld) / 2, yd = r([1, 0.72, 1.18]), zd = m(yd, n(Pc, o(yd, Pc)));
zd = q(zd) > 0.2 ? r(zd) : t(Pc);
var Ad = td.faixa(Uc, Pc, zd, (Wc + Math.max(0.3, 0.004 * Wc)) * j, xd * j, (xd + ld) * j, vd / Wc, 8, 1), Bd = new u();
Bd.pos = Ad.pos; Bd.nrm = Ad.nrm; Bd.idx = Ad.idx; Bd.uv = Ad.uv; Bd.cascas = [];
sd.push({ papel: "marca", malha: Bd, texto: td.textoMarca(Kc.material === "cobre" ? "" : g("tubo", Kc.material, null, Kc.dn), Kc.material, Kc.dn, false, Mc), aspecto: wd, cor: (S[Kc.material] || {}).cor, impressa: true });
}
if ((Lc.marcacao || Lc.marcaIcone) && Kc.material === "pvc_soldavel" && Lc.lod !== "longe") { var Cd = b("HidGeoRealAgua", "./biminstgeoreal-agua.js"), Bd = Cd && Cd.marcaTubo ? Cd.marcaTubo(Jc, Kc, Uc, l(Uc, n(Pc, Vc * j)), Mc.de) : null; if (Bd) sd.push(Bd); }
return { partes: sd, cotas: Mc, juntas: hd, inicio: Uc, fim: l(Uc, n(Pc, Vc * j)), aConferir: Mc.aConferir };
}
function oa() {
var Kc = 0; try { Kc = (typeof performance !== "undefined" && performance.memory && performance.memory.jsHeapSizeLimit) || 0; } catch (Mc) { Kc = 0; }
var Lc = 1048576; if (!Kc) return 128 * Lc;
return Math.max(64 * Lc, Math.min(192 * Lc, Math.floor(Kc * 0.04)));
}
var pa = { m: new Map(), b: new Map(), bytes: 0, teto: oa(), ligado: true, acertos: 0, faltas: 0, despejos: 0, MAX: 6000 };
function qa(Kc) { return Array.isArray(Kc) ? 8 * Kc.length + 32 : 0; }
function ra(Kc) {
var Lc = 256;
(Kc.partes || []).forEach(function (Mc) {
Lc += 200; var Nc = Mc && Mc.malha; if (!Nc) return;
Object.keys(Nc).forEach(function (Oc) { var Pc = Nc[Oc]; if (Oc === "cascas") (Pc || []).forEach(function (Qc) { Lc += qa(Qc); }); else Lc += qa(Pc); });
});
Lc += 160 * ((Kc.portas || []).length + (Kc.juntas || []).length);
return Lc;
}
function sa() { pa.m.clear(); pa.b.clear(); pa.bytes = 0; }
function ta(Kc) { return typeof Kc === "number" ? Math.round(Kc * 1e6) / 1e6 : Kc; }
function ua(Kc) { return JSON.stringify(Kc, function (Lc, Mc) { return typeof Mc === "number" ? ta(Mc) : (typeof Mc === "function" ? "fn" : Mc); }); }
function va(Kc, Lc) { var Mc = {}; Object.keys(Kc || {}).forEach(function (Nc) { if (Lc.indexOf(Nc) < 0) Mc[Nc] = Kc[Nc]; }); return Mc; }
function wa(Kc, Lc, Mc) {
var Nc = Object.create(u.prototype);
Object.keys(Kc).forEach(function (Rc) { if (Rc === "pos" || Rc === "cascas") { Nc[Rc] = null; return; } var Sc = Kc[Rc]; Nc[Rc] = Array.isArray(Sc) ? Sc.slice() : Sc; });
var Oc = Kc.pos, Pc = new Array(Oc.length);
for (var Qc = 0; Qc < Oc.length; Qc += 3) { Pc[Qc] = Oc[Qc] + Lc[0]; Pc[Qc + 1] = Oc[Qc + 1] + Lc[1]; Pc[Qc + 2] = Oc[Qc + 2] + Lc[2]; }
Nc.pos = Pc; Nc.cascas = (Kc.cascas || []).map(function (Rc) { return Rc.slice(); });
if (!Mc) Object.defineProperty(Nc, "_base", { value: { ml: Kc, T: Lc } });
return Nc;
}
var xa = false;
function ya(Kc, Lc, Mc) { return (Kc || []).map(function (Nc) { var Oc = {}; Object.keys(Nc).forEach(function (Pc) { Oc[Pc] = Nc[Pc]; }); if (Nc.malha) Oc.malha = wa(Nc.malha, Lc, Mc); return Oc; }); }
function za(Kc) { return (Kc || []).map(function (Lc) { var Mc = {}; Object.keys(Lc).forEach(function (Nc) { if (Nc !== "malha") Mc[Nc] = Lc[Nc]; }); return Mc; }); }
function Aa(Kc, Lc) {
var Mc = ra(Lc), Nc = pa.b.get(Kc); if (Nc != null) pa.bytes -= Nc;
pa.m.set(Kc, Lc); pa.b.set(Kc, Mc); pa.bytes += Mc;
while ((pa.bytes > pa.teto || pa.m.size > pa.MAX) && pa.m.size) {
var Oc = pa.m.keys().next().value; pa.bytes -= pa.b.get(Oc) || 0; pa.m.delete(Oc); pa.b.delete(Oc); pa.despejos++;
}
}
function Ba(Kc) { var Lc = pa.m.get(Kc); if (Lc) { pa.m.delete(Kc); pa.m.set(Kc, Lc); } return Lc; }
function Ca(Kc, Lc) {
if (Kc && Kc.p1 && Kc.p2 && a.EleGeo && /^elet_/.test(Kc.material || "")) { var Mc = null; try { Mc = a.EleGeo.tubo(Kc, Lc); } catch (Vc) { Mc = null; } if (Mc) return Mc; }
if (!pa.ligado || !Kc || !Kc.p1 || !Kc.p2) return na(Kc, Lc);
var Nc = s(Kc.p1), Oc = s(Kc.p2), Pc = "t" + ua({ t: va(Kc, ["p1", "p2", "id", "avisos", "comprimento", "comprimentoH", "desnivel", "inclinacao"]), d: m(Oc, Nc), o: Lc || {} });
var Qc = Ba(Pc);
if (Qc) {
pa.acertos++;
var Rc = {}; Object.keys(Qc).forEach(function (Vc) { Rc[Vc] = Qc[Vc]; });
Rc.partes = ya(Qc.partes, Nc); Rc.inicio = l(Qc.inicio, Nc); Rc.fim = l(Qc.fim, Nc); Rc.juntas = (Qc.juntas || []).map(function (Vc) { return { s: Vc.s, tipo: Vc.tipo }; });
return Rc;
}
pa.faltas++;
var Sc = na(Kc, Lc); if (!Sc) return Sc;
var Tc = n(Nc, -1), Uc = {}; Object.keys(Sc).forEach(function (Vc) { Uc[Vc] = Sc[Vc]; });
Uc.partes = ya(Sc.partes, Tc, true); Uc.inicio = l(Sc.inicio, Tc); Uc.fim = l(Sc.fim, Tc);
Aa(Pc, Uc);
return Sc;
}
var Da = { 50: 102.3, 75: 106 };
function Ea(Kc, Lc, Mc, Nc) {
var Oc = i(Kc.dn2, 0), Pc = (Lc || []).filter(function (dd) { return dd && dd.dir; }); if (!Oc || Pc.length !== 2) return [];
var Qc = La(Pc) || Pc[0], Rc = n(Qc.dir, -1), Sc = Q(Kc.material, "luva", Oc), Tc = Q(Kc.material, "joelho90", Kc.dn);
var Uc = { material: Kc.material, dn: Oc, de: Sc.de, od: Sc.od, pb: Sc.pb, e: Sc.e, junta: Sc.junta }, Vc = Nc || Da[Oc] || (Tc.z || 100), Wc = [], Xc = (Mc || {}).lod;
var Yc = new u(), Zc = new u(), _c = new u(), $c = v(s(Kc), Rc), ad = ka(Xc, Sc.de);
if (!Nc) {
ga(Wc, Vc, -1, Uc); Wc.reverse();
A(Yc, $c, ia(_("te", Uc, ha(Tc), 1, Vc).concat(Wc)), ad, false);
da(Zc, $c, Vc, -1, Uc, ad);
}
var bd = Sc.de / 2, cd = Math.min(Sc.od / 2, bd + 3);
A(_c, $c, ia([[Vc - Sc.pb * 0.6, 0], [Vc - Sc.pb * 0.6, bd], [Vc + 1, bd], [Vc + 1, cd], [Vc + 5, cd], [Vc + 5, 0]]), ad, false);
return (Nc ? [] : [ja(Yc)]).concat(Zc.idx.length ? [ja(Zc, "anel")] : []).concat([ja(_c)]);
}
function Fa(Kc, Lc, Mc) {
if (Kc && a.EleGeo && a.EleGeo.conexao && /^elet_/.test(Kc.material || "")) { var Nc = null; try { Nc = a.EleGeo.conexao(Kc, Lc, Mc); } catch (Qc) { Nc = null; } if (Nc) return Nc; }
var Oc = Ha(Kc, Lc, Mc);
if (Oc && Kc && Kc.tipo === "joelho90_visita" && Oc.partes) { var Pc = {}; Object.keys(Oc).forEach(function (Qc) { Pc[Qc] = Oc[Qc]; }); Pc.partes = Oc.partes.concat(Ea(Kc, Lc, Mc, Oc.faces && Oc.faces.V)); Oc = Pc; }
if (Oc && Kc && Kc.material === "pvc_descarga" && Oc.partes) Oc.partes = Oc.partes.map(function (Qc) {
if (Qc.papel && Qc.papel !== "corpo") return Qc;
var Rc = {}; Object.keys(Qc).forEach(function (Sc) { Rc[Sc] = Qc[Sc]; }); Rc.papel = "azulDescarga"; return Rc;
});
return Oc;
}
function Ga(Kc, Lc, Mc) {
var Nc = Mc && Mc.lod, Oc = z, Pc; z = xa || Nc === "longe" || (Mc && Mc.semPele) ? 0 : (Nc === "icone" || (Mc && Mc.fino) ? 2 : 1);
try { Pc = jb(Kc, Lc, Mc); } finally { var Qc = z; z = Oc; }
if (Pc && Qc && Pc.partes) { var Rc = b("HidPecaMotor", "./hidpecamotor.js"); if (Rc) Rc.interior(Pc.partes, Pc.portas, s(Kc), Number(Pc.cotas && (Pc.cotas.rCentral || Pc.cotas.R)) * j || 0); }
return Pc;
}
function Ha(Kc, Lc, Mc) {
if (!pa.ligado || !Kc || !Lc) return Ga(Kc, Lc, Mc);
var Nc = Mc || {}, Oc = Nc.trechos || null;
var Pc = s(Kc), Qc = Lc.map(function (Xc) { var Yc = Oc && Oc[Xc.trecho]; return { l: Xc.lado, d: Xc.dir, dn: Xc.dn, m: Xc.material, p: !!Xc.passante, x: Yc && Yc.excentrica ? Yc.excentrica : null }; });
var Rc = "c" + ua({ c: va(Kc, ["x", "y", "z", "id", "ramos", "juntaDe", "nome", "sinapi", "codigo"]), e: Qc, o: va(Nc, ["trechos"]) });
var Sc = Ba(Rc) || (xa ? Ba("m" + Rc) : null);
if (Sc) {
pa.acertos++;
var Tc = {}; Object.keys(Sc).forEach(function (Xc) { Tc[Xc] = Sc[Xc]; });
Tc.partes = xa ? Sc.partes : ya(Sc.partes, Pc);
Tc.portas = Sc.portas.map(function (Xc) { var Yc = {}; Object.keys(Xc).forEach(function (_c) { Yc[_c] = Xc[_c]; }); var Zc = Lc[Xc._eixo]; if (Zc) { Yc.trecho = Zc.trecho; Yc.lado = Zc.lado; } delete Yc._eixo; return Yc; });
return Tc;
}
pa.faltas++;
var Uc = Ga(Kc, Lc, Mc); if (!Uc) return Uc;
var Vc = (Uc.portas || []).map(function (Xc) {
var Yc = {}; Object.keys(Xc).forEach(function (_c) { Yc[_c] = Xc[_c]; });
for (var Zc = 0; Zc < Lc.length; Zc++) if (Lc[Zc].trecho === Xc.trecho && Lc[Zc].lado === Xc.lado) { Yc._eixo = Zc; break; }
return Yc;
});
if (Vc.some(function (Xc) { return Xc._eixo == null; })) return Uc;
var Wc = {}; Object.keys(Uc).forEach(function (Xc) { Wc[Xc] = Uc[Xc]; });
Wc.partes = xa ? za(Uc.partes) : ya(Uc.partes, n(Pc, -1), true); Wc.portas = Vc;
Aa(xa ? "m" + Rc : Rc, Wc);
return Uc;
}
function Ia(Kc, Lc, Mc, Nc) {
var Oc = s(Kc), Pc = [], Qc = Nc || 0.02;
(Lc || []).forEach(function (Rc) {
var Sc = Mc[Rc]; if (!Sc) return;
var Tc = s(Sc.p1), Uc = s(Sc.p2);
if (q(m(Tc, Oc)) <= Qc) Pc.push({ trecho: Rc, lado: 0, dir: r(m(Uc, Tc)), dn: Sc.dn, material: Sc.material, sistema: Sc.sistema });
else if (q(m(Uc, Oc)) <= Qc) Pc.push({ trecho: Rc, lado: 1, dir: r(m(Tc, Uc)), dn: Sc.dn, material: Sc.material, sistema: Sc.sistema });
else { var Vc = r(m(Uc, Tc)); Pc.push({ trecho: Rc, lado: -1, dir: Vc, dn: Sc.dn, material: Sc.material, sistema: Sc.sistema, passante: true }, { trecho: Rc, lado: -1, dir: n(Vc, -1), dn: Sc.dn, material: Sc.material, sistema: Sc.sistema, passante: true }); }
});
return Pc;
}
var Ja = 1e-4;
var Ka = 0;
function La(Kc) {
var Lc = Kc.filter(function (Pc) { return Pc && !Pc.passante && Pc.dir; });
if (!Ka && Lc.length >= 2 && Lc.every(function (Pc) { return Pc.sistema === "esgoto"; })) {
var Mc = Lc.slice().sort(function (Pc, Qc) { return Pc.dir[1] - Qc.dir[1]; });
if (Mc[0].dir[1] < -Ja && Mc[1].dir[1] > Mc[0].dir[1] + Ja) return Mc[0];
}
var Nc = Kc.filter(function (Pc) { return Pc && !Pc.passante && Pc.lado === 0; }), Oc = Kc.filter(function (Pc) { return Pc && !Pc.passante && Pc.lado === 1; }); return Nc.length === 1 && Oc.length >= 1 ? Nc[0] : null;
}
function Ma(Kc, Lc) { return Math.acos(Math.max(-1, Math.min(1, -o(Kc, Lc)))) * 180 / Math.PI; }
var Na = { pvc_esgoto: { joelho90: "esg-joelho", joelho45: "esg-joelho", curva90: "esg-curva", curva45: "esg-curva", juncao: "esg-juncao", te: "esg-te", te_reducao: "esg-te", luva: "esg-luva",
curva90_curta: "esg-curvacurta", juncao_dupla: "esg-juncaodupla", cruzeta: "esg-cruzeta", luva_correr: "esg-luvacorrer", cap: "esg-cap", joelho90_anel_labial: "esg-joelhoanel" },
pvc_serie_r: { joelho90: "esgr-joelho", joelho45: "esgr-joelho", curva90: "esgr-curva", curva45: "esgr-curva", curva90_curta: "esgr-curvacurta", juncao: "esgr-juncao",
juncao_dupla: "esgr-juncaodupla", te: "esgr-te", te_reducao: "esgr-te", te_inspecao: "esgr-teinsp", luva: "esgr-luva", luva_correr: "esgr-luvacorrer", cap: "esgr-cap" },
pvc_soldavel: { joelho90: "af-joelho", joelho45: "af-joelho", te: "af-te", te_reducao: "af-te", luva: "af-luva", joelho_bucha: "af-joelhoazul" } };
var Oa = { ligado: true };
function Pa(Kc, Lc) { if (Kc === "longe") return 8; if (Kc === "icone") return 64; return Lc >= 100 ? 40 : (Lc >= 75 ? 32 : (Lc >= 40 ? 24 : 20)); }
function Qa(Kc) { return Kc.conector - Kc.luvaIni >= 10 ? Kc.conector : Kc.luvaIni + (Kc.face - Kc.luvaIni) / 2; }
function Ra(Kc, Lc, Mc, Nc, Oc) {
var Pc = Za(Kc, Lc, Mc), Qc = Za(Kc, Nc, Oc); if (!Pc || !Qc) return null;
var Rc = (Pc.pernas || []).filter(function (Yc) { return Number(Yc.id) === 3; })[0]; if (!Rc) return null;
var Sc = (Qc.pernas || []).filter(function (Yc) { return !Yc.luva; }).map(function (Yc) { return Number(Yc.face) || 0; }), Tc = (Qc.pernas || []).map(function (Yc) { return Number(Yc.face) || 0; });
var Uc = Sc.length ? Math.min.apply(null, Sc) : Math.max.apply(null, Tc.concat([0]));
var Vc = /45$/.test(String(Nc)) ? 45 : 90, Wc = (Number(Qc.angulo) || 90) * Math.PI / 180, Xc = Number(Qc.rCentral) || 0;
if (Xc > 0 && Vc !== Number(Qc.angulo || 90)) Uc = Uc - Xc * Math.tan(Wc / 2) + Xc * Math.tan(Vc * Math.PI / 180 / 2);
return (Number(Rc.face) + Uc) * j;
}
function Sa(Kc, Lc, Mc, Nc, Oc) {
var Pc = Za(Kc, Lc, Mc); if (!Pc) return null;
var Qc = Pc.pernas || [], Rc = null;
if (Nc === "derivacao") Rc = Qc.filter(function (Uc) { return Number(Uc.id) === 3; })[0];
else if (Nc === "luva") Rc = Qc.filter(function (Uc) { return Uc.luva; })[0] || Qc.slice().sort(function (Uc, Vc) { return Vc.face - Uc.face; })[0];
else Rc = Qc.filter(function (Uc) { return !Uc.luva; }).sort(function (Uc, Vc) { return Uc.face - Vc.face; })[0] || Qc[0];
if (!Rc) return null;
var Sc = Number(Rc.face) || 0, Tc = Number(Pc.rCentral) || 0;
if (Pc.tipo === "cotovelo" && Tc > 0 && Oc != null) Sc = Sc - Tc * Math.tan((Number(Pc.angulo) || 90) * Math.PI / 360) + Tc * Math.tan(Number(Oc) * Math.PI / 360);
return Sc * j;
}
var Ta = { m: {}, n: 0, t: 0 };
function Ua(Kc, Lc) {
var Mc = Date.now(), Nc; if (Mc - Ta.t > 60000 || Ta.n > 3000) { Ta.m = {}; Ta.n = 0; } Ta.t = Mc;
try { Nc = JSON.stringify([Kc, Lc]); } catch (Pc) { return Va(Kc, Lc); }
var Oc = Ta.m[Nc]; if (Oc === undefined) { Oc = Va(Kc, Lc); Ta.m[Nc] = Oc; Ta.n++; }
return Oc && Oc.slice ? Oc.slice() : Oc;
}
function Va(Kc, Lc) {
var Mc = {}, Nc = [];
Lc.forEach(function (Qc, Rc) {
var Sc = "s" + Rc, Tc = r(s(Qc.d)), Uc = 1, Vc, Wc;
if (Qc.passante) { Vc = [-Tc[0] * Uc, -Tc[1] * Uc, -Tc[2] * Uc]; Wc = [Tc[0] * Uc, Tc[1] * Uc, Tc[2] * Uc]; }
else if (Qc.chega) { Vc = [Tc[0] * Uc, Tc[1] * Uc, Tc[2] * Uc]; Wc = [0, 0, 0]; }
else { Vc = [0, 0, 0]; Wc = [Tc[0] * Uc, Tc[1] * Uc, Tc[2] * Uc]; }
Mc[Sc] = { id: Sc, p1: { x: Vc[0], y: Vc[1], z: Vc[2] }, p2: { x: Wc[0], y: Wc[1], z: Wc[2] }, dn: Qc.dn, material: Kc.material, sistema: Kc.sistema || "esgoto" }; Nc.push(Sc);
});
var Oc = {}; Object.keys(Kc).forEach(function (Qc) { Oc[Qc] = Kc[Qc]; }); Oc.x = 0; Oc.y = 0; Oc.z = 0; Oc.ramos = Nc;
var Pc = null; Ka++; try { Pc = ob([Oc], Mc, { tol: 1e-6 }); } catch (Qc) { Pc = null; } finally { Ka--; }
return Nc.map(function (Qc, Rc) { if (!Pc) return null; var Sc = Lc[Rc].passante ? null : (Pc.faces || {})[Qc + ":" + (Lc[Rc].chega ? 1 : 0)]; return Sc == null ? null : Sc; });
}
var Wa = null, Xa = 23;
function Ya(Kc) {
if (Wa && Wa.orig === Kc) return Wa.novo;
var Lc = b("HidCatalogoSN", "./hidcatalogosn.js"), Mc = Lc && Lc.DADOS && Lc.DADOS.joelho90; if (!Mc || Mc.A["40"] == null) return Kc;
var Nc = JSON.parse(JSON.stringify(Kc));
Nc.pernas.forEach(function (Oc) { var Pc = Oc.ext[Oc.ext.length - 1][1]; Oc.face = Mc.A["40"]; Oc.conector = Math.round((Mc.A["40"] - Mc.B["40"]) * 100) / 100; Oc.ext = [[Oc.sIni, Pc], [Oc.face - 5, Pc], [Oc.face - 4, Xa], [Oc.face, Xa]]; });
Nc.fichaSN = "Tigre FT Esgoto Série Normal, p.7 (A 39, B 18, C 21)";
Wa = { orig: Kc, novo: Nc }; return Nc;
}
function Za(Kc, Lc, Mc) {
var Nc = d(), Oc = (Na[Kc] || {})[Lc]; if (!Oc || !Nc || !Nc.perfis) return null;
var Pc = Nc.perfis[Oc + "-" + Mc] || null;
if (Pc && Oa.ligado && Kc === "pvc_esgoto" && Oc === "esg-joelho" && Number(Mc) === 40) Pc = Ya(Pc);
return Pc && Pc.lote && !Oa.ligado ? null : Pc;
}
function _a(Kc) {
var Lc = (Kc.ext || []).map(function (Mc) { return [Mc[0], Mc[1]]; });
if (Lc.length && Kc.face > Lc[Lc.length - 1][0] + 1e-6) Lc.push([Kc.face, Lc[Lc.length - 1][1]]);
return Lc;
}
function $a(Kc, Lc) {
var Mc = _a(Kc), Nc = -1;
for (var Oc = 0; Oc < Mc.length; Oc++) if (Mc[Oc][1] > Lc + 0.5) { Nc = Oc; break; }
if (Nc < 0) return null;
return Mc.slice(Math.max(0, Nc - 1));
}
function ab(Kc, Lc, Mc, Nc) {
if (!Oa.ligado || !(Kc.material === "pvc_esgoto" || Kc.material === "pvc_serie_r") || !/^(te|te_reducao|juncao)$/.test(Kc.tipo) || Lc.length !== 3) return null;
var Oc = s(Kc), Pc = Mc.lod, Qc = new u(), Rc = new u(), Sc = [], Tc = Pa(Pc, Kc.dn);
var Uc = null, Vc = 1e9;
for (var Wc = 0; Wc < 3; Wc++) for (var Xc = Wc + 1; Xc < 3; Xc++) { var Yc = Ma(Lc[Wc].dir, Lc[Xc].dir); if (Yc < Vc) { Vc = Yc; Uc = [Wc, Xc]; } }
var Zc = Lc[Uc[0]], _c = Lc[Uc[1]], $c = Lc.filter(function (ke, le) { return le !== Uc[0] && le !== Uc[1]; })[0];
var ad = gb(Q(Kc.material, Kc.tipo, Kc.dn, Kc.tipo === "te_reducao" ? (Kc.dn2 || $c.dn) : 0, $c.dn), Kc, $c.dn);
var bd = ad.ponta && ad.zp ? La([Zc, _c]) : null, cd = !bd;
if (bd && bd !== Zc) { var dd = Zc; Zc = _c; _c = dd; }
var ed = Nc.pernas.filter(function (ke) { return !ke.tampa && Nc.pernas.some(function (le) { return le !== ke && o(ke.d, le.d) < -0.99; }); });
var fd = function (ke) { return ke.slice().sort(function (le, me) { return (le.face - le.conector) - (me.face - me.conector); })[0]; };
var gd = ed.filter(function (ke) { return ke.luva; })[0], hd = fd(ed.filter(function (ke) { return ke !== gd; })); if (!hd || (!cd && (!gd || !(gd.luvaIni > 0)))) return null;
var id = Za(Kc.material, Kc.tipo === "juncao" ? "juncao" : "te", $c.dn) || Za(Kc.material, "juncao", $c.dn) || Za(Kc.material, "te", $c.dn); if (!id) return null;
var jd = function (ke) { var le = _a(ke), me = 0, ne = 0; le.forEach(function (oe) { if (oe[1] >= me) { me = oe[1]; ne = oe[0]; } }); return ke.face - ne <= 20; };
var kd = id.pernas.filter(function (ke) { return !ke.tampa && !ke.luva && id.pernas.some(function (le) { return le !== ke && o(ke.d, le.d) < -0.99; }); });
var ld = fd(kd.filter(jd)) || fd(kd); if (!ld) return null;
var md = ad.zp, nd = ad.zr, od = ad.zb, pd = ad.ponta, qd = K(Kc.material, Kc.dn), rd = qd.de / 2;
if (cd) {
if (Kc.tipo === "juncao") { var sd = o($c.dir, Zc.dir) > o($c.dir, _c.dir); md = ad.L * (sd ? 0.6 : 0.4); nd = ad.L - md; od = ad.L * 0.6; }
else { md = nd = ad.zr; od = ad.zb; }
pd = 0;
}
if (!(md > pd + 2) || !(nd > 0) || !(od > 0)) return null;
var td = _a(cd ? hd : gd)[0][1], ud = $a(hd, _a(hd)[0][1]), vd = _a(ld)[0][1], wd = $a(ld, vd);
if (!ud || !wd) return null;
var xd = md + nd, yd = Math.min(1.5, qd.e * 0.7), zd = cd ? [] : [[0, rd - yd], [yd * 3.7, rd], [pd, rd], [pd + 0.3, td]];
var Ad = function (ke) { return xd - (hd.face - ke); }, Bd = Ad(ud[0][0]);
if (cd) { ud.slice().reverse().forEach(function (ke) { zd.push([hd.face - ke[0], ke[1]]); }); pd = hd.face - ud[0][0]; }
if (!(Bd > pd + 1)) return null;
zd.push([Bd, td]); ud.forEach(function (ke) { zd.push([Ad(ke[0]), ke[1]]); });
zd = zd.filter(function (ke, le) { return le === 0 || ke[0] >= zd[le - 1][0] - 1e-6; });
var Cd = Math.min((gd && gd.furo) || rd - qd.e, hd.furo || rd - qd.e, rd - qd.e);
Tc = ma(Tc, zd.length + wd.length + 8, qd.de, Pc);
var Dd = function (ke, le) { var me = K(Kc.material, le); return { prof: ke.face - ke.conector, rTubo: me.de / 2, parede: me.e }; };
var Ed = C(zd, xd, Cd, cd ? Dd(hd, Kc.dn) : null, Dd(hd, Kc.dn), Pc);
A(Qc, v(l(Oc, n(Zc.dir, md * j)), n(Zc.dir, -1)), ia(Ed.loop), Tc, true);
var Fd = function (ke) { return od - (ld.face - ke); }, Gd = Fd(wd[0][0]), Hd = Math.max(1, td * 0.5);
if (!(Gd > Hd + 1)) return null;
var Id = 0, Jd = 0; wd.forEach(function (ke, le) { var me = wd[le + 1]; if (me && Math.abs(me[1] - ke[1]) < 0.3 && ke[1] < wd[0][1] * 1.045 && me[0] - ke[0] > Jd) { Jd = me[0] - ke[0]; Id = le; } }); if (Id) { wd = wd.slice(Id); Gd = Fd(wd[0][0]); }
var Kd = Math.max(vd, wd[0][1]), Ld = wd[0][1];
if (Kd > td * 0.985 && Kd < td * 1.03) { Kd = td - 0.15; wd = wd.map(function (ke) { return Math.abs(ke[1] - Ld) < 0.3 ? [ke[0], Kd] : ke; }); }
var Md = [[Hd, Kd, 0, 1], [Gd, Kd]], Nd = Pc === "icone" ? Math.floor((Gd - Hd) / (0.22 * td)) : 0; for (var Od = 1; Od < Nd; Od++) Md.splice(Od, 0, [Hd + (Gd - Hd) * Od / Nd, Kd, 0, 1]); if (Nd > 1) Md.splice(1, 0, [Hd + 0.6, Kd, 0, 1]);
wd.forEach(function (ke) { Md.push([Fd(ke[0]), ke[1]]); });
var Pd = Math.min(ld.furo || vd * 0.9, K(Kc.material, $c.dn).de / 2 - K(Kc.material, $c.dn).e);
var Qd = C(Md, od, Pd, null, Dd(ld, $c.dn), Pc);
A(Qc, v(Oc, $c.dir), ia(Qd.loop), Tc, true);
E(Qc, Oc, Zc.dir, $c.dir, td, Kd, D(Md), cd ? md - pd : md - pd - 0.3, Bd - md, Tc, 0, null, Kd > 0.98 * td ? Hd : 0);
var Rd = $c.dn < Kc.dn - 0.5 ? Q(Kc.material, "luva", $c.dn).pb : ad.pb;
if (!Zc.passante && cd) Sc.push({ trecho: Zc.trecho, lado: Zc.lado, dir: Zc.dir, recuo: Math.max(0, md - ad.pb) * j, z: md * j, pb: ad.pb * j, dn: Zc.dn, ramal: false });
else if (!Zc.passante) Sc.push({ trecho: Zc.trecho, lado: Zc.lado, dir: Zc.dir, recuo: md * j, z: md * j, pb: 0, dn: Zc.dn, ponta: pd * j, bolsaAtras: Math.max(0, pd - 1) * j });
if (!_c.passante) Sc.push({ trecho: _c.trecho, lado: _c.lado, dir: _c.dir, recuo: Math.max(0, nd - ad.pb) * j, z: nd * j, pb: ad.pb * j, dn: _c.dn, ramal: false });
if (!$c.passante) Sc.push({ trecho: $c.trecho, lado: $c.lado, dir: $c.dir, recuo: Math.max(0, od - Rd) * j, z: od * j, pb: Rd * j, dn: $c.dn, ramal: true });
[[_c, nd, Kc.dn, ud[ud.length - 1][1], Ed.aloj[1]], [$c, od, $c.dn, wd[wd.length - 1][1], Qd.aloj[1]]].concat(cd ? [[Zc, md, Kc.dn, ud[ud.length - 1][1], Ed.aloj[0]]] : []).forEach(function (ke) {
da(Rc, v(l(Oc, n(ke[0].dir, ke[1] * j)), n(ke[0].dir, -1)), 0, +1, { de: K(Kc.material, ke[2]).de, junta: "anel", rMaxAnel: ke[3] - 1.0, aloj: ke[4] }, Tc);
});
var Sd = [ja(Qc)]; if (Rc.idx.length) Sd.push(ja(Rc, "anel"));
var Td = h();
if (Td && (Pc === "perto" || Pc === "icone")) {
var Ud = null; for (var Vd = 0; Vd + 1 < ud.length; Vd++) { var Wd = ud[Vd + 1][0] - ud[Vd][0]; if (Wd > 0 && Math.abs(ud[Vd + 1][1] - ud[Vd][1]) <= 0.12 && (!Ud || Wd > Ud.L)) Ud = { a: Ad(ud[Vd][0]), b: Ad(ud[Vd + 1][0]), r: Math.max(ud[Vd][1], ud[Vd + 1][1]), L: Wd }; }
if (Ud && Ud.L >= Math.max(8, 0.18 * qd.de)) {
var Xd = Td.textoMarca(g("conexao", Kc.material, Kc.tipo, Kc.dn), Kc.material, Kc.dn, true), Yd = Math.max(1, 0.08 * Ud.L), Zd = Math.min(14, Math.max(3, 0.12 * qd.de)), _d = Ud.L - 2 * Yd, $d = 0.37 * Xd.length;
var ae = Math.min(_d, Zd * 1.3), be = Math.min(2.2, $d * ae / 0.94 / Ud.r), ce = n(Zc.dir, -1), de = l(Oc, n(Zc.dir, md * j)), ee = r([1, 0.72, 1.18]), fe = m(ee, n(ce, o(ee, ce)));
fe = q(fe) > 0.2 ? r(fe) : t(ce);
var ge = Td.faixa(de, ce, fe, (Ud.r + Math.max(0.3, 0.004 * Ud.r)) * j, (Ud.a + Yd + (_d - ae) / 2) * j, (Ud.b - Yd - (_d - ae) / 2) * j, be, 28, 1, null, true), he = new u();
he.pos = ge.pos; he.nrm = ge.nrm; he.idx = ge.idx; he.uv = ge.uv; he.cascas = [];
Sd.push({ papel: "marca", malha: he, texto: Xd, aspecto: be * Ud.r / ae, cor: (S[Kc.material] || {}).cor });
}
}
ad.formaMedida = Nc.familia + " (bocas) — faces da tabela do produto/ficha" + (cd ? " (duas bolsas)" : ""); ad.perfilMedido = Nc.familia + " (bocas)";
var ie = hd.face - Math.min(ad.pb * 0.5, 3), je = 0; ud.forEach(function (ke, le) { if (ke[0] >= ie - 1e-6) je = Math.max(je, 2 * ke[1]); var me = ud[le + 1]; if (me && ke[0] < ie && me[0] > ie) je = Math.max(je, 2 * (ke[1] + (me[1] - ke[1]) * (ie - ke[0]) / (me[0] - ke[0]))); });
if (je > 0) { if (ad.od != null && Math.abs(ad.od - je) >= 0.5) ad.divergencia = (ad.divergencia ? ad.divergencia + "; " : "") + "externo da boca " + Math.round(je * 100) / 100 + " mm (bolsa medida) × " + ad.od + " mm (ficha)"; ad.od = Math.round(je * 100) / 100; ad.origem.od = "produto (bolsa medida)"; }
return { partes: Sd, portas: Sc, cotas: ad, aConferir: !!ad.aConferir };
}
function bb(Kc, Lc, Mc, Nc) {
var Oc = s(Kc), Pc = Mc.lod, Qc = new u(), Rc = [], Sc = Pa(Pc, Kc.dn);
var Tc = Nc.pernas.slice(), Uc = Tc.filter(function (Pf) { return Pf.luva; })[0] || null;
function Vc(Pf, Qf, Rf, Sf) { if (Pf.passante) return; var Tf = { trecho: Pf.trecho, lado: Pf.lado, dir: Pf.dir, recuo: Rf * j, z: Qf * j, pb: (Qf - Rf) * j, dn: Pf.dn }; for (var Uf in (Sf || {})) Tf[Uf] = Sf[Uf]; Rc.push(Tf); }
function Wc(Pf, Qf) { return Pf && Pf.dn ? Pf.dn : Qf.dn; }
function Xc(Pf, Qf) { if (!Pf || Pf.tampa || !(Pf.face > Pf.conector)) return null; var Rf = K(Kc.material, Qf); return { prof: Pf.face - Pf.conector, rTubo: Rf.de / 2, parede: Rf.e }; }
var Yc = [null, null], Zc = [], _c = K(Kc.material, Kc.dn).de / 2, $c = 0, ad = null;
function bd(Pf) { var Qf = (Pf && Pf.ext) || []; return Qf.length ? Qf[Qf.length - 1][1] : null; }
function cd(Pf) {
var Qf = _a(Pf); if (!Pf.luva || !(Pf.luvaIni > 0)) return Qf;
return Qf.filter(function (Rf) { return Rf[0] < Pf.luvaIni - 1e-6; }).concat([[Pf.luvaIni, Qf[0][1]], [Pf.luvaIni + 0.3, _c], [Qa(Pf), _c]]);
}
function dd(Pf, Qf, Rf, Sf) {
if (!Pf.luva || !(Pf.luvaIni > 0)) return;
var Tf = _a(Pf)[0][1], Uf = Tf + 0.3, Vf = _a(Pf).filter(function (Zf) { return Zf[0] >= Pf.luvaIni - 1e-6 && Zf[1] > Uf; });
if (Vf.length < 2) return;
var Wf = new u(), Xf = [[Pf.luvaIni + Rf, Uf]].concat(Vf.map(function (Zf) { return [Zf[0] + Rf, Zf[1]]; })).concat([[Pf.face + Rf, Uf]]);
A(Wf, v(Oc, Qf), ia(Xf), Sc, true);
var Yf = ja(Wf); Yf.luvaEixo = Sf; Zc.push(Yf);
}
function ed(Pf, Qf, Rf, Sf, Tf) { if (Pf.passante) return; var Uf = Math.max(0, Rf - Sf);
Rc.push({ trecho: Pf.trecho, lado: Pf.lado, dir: Pf.dir, recuo: Rf * j, z: Qf * j, pb: (Qf - Rf) * j, dn: Pf.dn, ponta: Uf * j, bolsaAtras: Math.max(0, Uf - 1) * j, faceProduto: Qf * j, produto: true, rBoca: Tf }); }
if (Nc.tipo === "cotovelo") {
if (Lc.length < 2) return null;
var fd = La(Lc) || Lc[0], gd = fd === Lc[0] ? Lc[1] : Lc[0];
var hd = Uc || (Mc.pernaJus != null ? Tc.filter(function (Pf) { return String(Pf.id) === String(Mc.pernaJus); })[0] : null) || Tc[0], id = Tc.filter(function (Pf) { return Pf !== hd; })[0] || hd;
var jd = Nc.rCentral || 0, kd = (Nc.angulo || 90) * Math.PI / 180, ld = Ma(fd.dir, gd.dir) * Math.PI / 180;
var md = jd * Math.tan(kd / 2), nd = jd * Math.tan(ld / 2);
var od = function (Pf) { return Pf - md + nd; };
var pd = cd(hd), qd = _a(id), rd = od(pd[pd.length - 1][0]), sd = od(id.face);
var td = Nc.rArco || Math.min(pd[0][1], qd[0][1]), ud = Math.min(hd.furo || td * 0.9, id.furo || td * 0.9);
var vd = Nc.rcArco || jd;
var wd = Math.max(1, vd + td), xd = Math.max(8, Math.min(48, Math.ceil(ld / (2 * Math.acos(Math.max(-1, 1 - 0.08 / wd))))));
if (/curva/.test(Kc.tipo)) xd = Math.max(xd, 24);
xd = Pc === "icone" ? 40 : Math.min(xd, 32);
var yd = w(Oc, fd.dir, gd.dir, rd * j, sd * j, Math.max(1, vd) * j, Mc.passoArco || (Pc === "longe" ? Math.PI / 4 : ld / xd * 1.0001));
var zd = yd.L / j, Ad = (yd.Rb / j) * Math.tan(ld / 2), Bd = rd - Ad, Cd = zd - Bd - (sd - Ad);
var Dd = [];
pd.slice().reverse().forEach(function (Pf) { Dd.push([rd - od(Pf[0]), Pf[1]]); });
if (Nc.arco && Nc.arco.length) {
Nc.arco.forEach(function (Pf) { var Qf = hd.id === Nc.arcoDe ? Pf[0] : 1 - Pf[0]; Dd.push([Bd + Cd * Qf, Pf[1]]); });
} else Dd.push([Bd, td], [Bd + Cd, td]);
qd.forEach(function (Pf) { Dd.push([zd - (sd - od(Pf[0])), Pf[1]]); });
Dd = Dd.filter(function (Pf) { return Pf[0] >= -1e-6 && Pf[0] <= zd + 1e-6; }).sort(function (Pf, Qf) { return Pf[0] - Qf[0]; });
var Ed = C(Dd, zd, ud, hd.luva ? null : Xc(hd, Wc(fd, Kc)), Xc(id, Wc(gd, Kc)), Pc), Fd = Ed.loop;
if (!hd.luva && Ed.aloj[0]) Yc[0] = Ed.aloj[0]; if (Ed.aloj[1]) Yc[1] = Ed.aloj[1];
Sc = ma(Sc, Fd.length + yd.estacoes.length, K(Kc.material, Kc.dn).de, Pc);
A(Qc, yd, ia(Fd), Sc, true);
var Gd = la(K(Kc.material, Kc.dn).de, true), Hd = Qc.idx.length / 3;
if (Pc !== "icone" && Pc !== "longe" && Hd > Gd && Sc > 16) { Sc = Math.max(16, Math.floor(Sc * Gd / Hd / 4) * 4); Qc = new u(); A(Qc, yd, ia(Fd), Sc, true); }
ad = { pts: qd, C: l(Oc, n(gd.dir, (nd - md) * j)), d: gd.dir, ref: p(gd.dir, fd.dir) };
if (hd.luva && hd.luvaIni > 0) { dd(hd, fd.dir, nd - md, Lc.indexOf(fd)); ed(fd, od(hd.face), od(Qa(hd)), od(hd.luvaIni), bd(hd)); }
else Vc(fd, rd, od(hd.conector), { rBoca: bd(hd), alojamento: Yc[0] });
Vc(gd, sd, od(id.conector), { rBoca: bd(id), alojamento: Yc[1] });
} else if (Nc.tipo === "derivacao") {
var Id = Tc.filter(function (Pf) { return Pf.tampa; }), Jd = Tc.filter(function (Pf) { return !Pf.tampa; });
if (Lc.length < Math.max(2, Jd.length) || (!Id.length && Lc.length < 3)) return null;
var Kd = null, Ld = 1e9;
for (var Md = 0; Md < Lc.length; Md++) for (var Nd = Md + 1; Nd < Lc.length; Nd++) { var Od = Ma(Lc[Md].dir, Lc[Nd].dir); if (Od < Ld) { Ld = Od; Kd = [Md, Nd]; } }
var Pd = Lc[Kd[0]], Qd = Lc[Kd[1]], Rd = Lc.filter(function (Pf, Qf) { return Qf !== Kd[0] && Qf !== Kd[1]; });
var Sd = La([Pd, Qd]); if (Sd && Sd !== Pd) { var Td = Pd; Pd = Qd; Qd = Td; }
var Ud = Jd.filter(function (Pf) { return Jd.some(function (Qf) { return Qf !== Pf && o(Pf.d, Qf.d) < -0.99; }); });
if (Ud.length > 2) { var Vd = Ud.filter(function (Pf) { return Pf.luva; })[0] || Ud.slice().sort(function (Pf, Qf) { return Qf.face - Pf.face; })[0]; Ud = [Vd].concat(Ud.filter(function (Pf) { return Pf !== Vd && o(Vd.d, Pf.d) < -0.99; })); }
var Wd = Ud.filter(function (Pf) { return Pf.luva; })[0] || Ud[0], Xd = Ud.filter(function (Pf) { return Pf !== Wd; })[0], Yd = Jd.filter(function (Pf) { return Ud.indexOf(Pf) < 0; });
if (!Wd || !Xd || Yd.length !== Rd.length) return null;
if (Nc.ramalForaDoCatalogo) return null;
var Zd = [], _d = [];
for (var $d = 0; $d < Rd.length; $d++) {
var ae = Rd[$d], be = o(ae.dir, Pd.dir), ce = null, de = 1e9;
for (var ee = 0; ee < Yd.length; ee++) { var fe = Yd[ee]; if (Zd.indexOf(fe) >= 0 || !(fe.ext || []).length || Math.abs((ae.dn || Kc.dn) - fe.dn) > 0.5) continue; var ge = Math.abs(o(fe.d, Wd.d) - be); if (ge < de) { de = ge; ce = fe; } }
if (!ce) return ab(Kc, Lc, Mc, Nc);
Zd.push(ce); _d.push([ae, ce]);
}
var he = cd(Wd), ie = _a(Xd), je = he[he.length - 1][0], ke = Xd.face, le = je + ke;
var me = [];
he.slice().reverse().forEach(function (Pf) { me.push([je - Pf[0], Pf[1]]); });
me.push([je - he[0][0], he[0][1]], [je + ie[0][0], ie[0][1]]);
ie.forEach(function (Pf) { me.push([je + Pf[0], Pf[1]]); });
me.sort(function (Pf, Qf) { return Pf[0] - Qf[0]; });
var ne = Math.min(Wd.furo || he[0][1] * 0.9, Xd.furo || ie[0][1] * 0.9), oe = 0;
Tc.forEach(function (Pf) { if (Pf !== Wd && Pf !== Xd) oe += (Pf.ext || []).length + 4; });
Sc = ma(Sc, me.length + 2 + oe, K(Kc.material, Kc.dn).de, Pc);
var pe = C(me, le, ne, Wd.luva ? null : Xc(Wd, Wc(Pd, Kc)), Xc(Xd, Wc(Qd, Kc)), Pc);
A(Qc, v(l(Oc, n(Pd.dir, je * j)), n(Pd.dir, -1)), ia(pe.loop), Sc, true);
var qe = Math.max(1, Math.min(he[0][1], ie[0][1]) * 0.5);
_d.forEach(function (Pf) {
var Qf = _a(Pf[1]), Rf = [[qe, Qf[0][1]], [Qf[0][0], Qf[0][1]]].concat(Qf), Sf = Pf[1].furo || Qf[0][1] * 0.9;
var Tf = C(Rf, Pf[1].face, Sf, null, Xc(Pf[1], Wc(Pf[0], Kc)), Pc); Pf[2] = Tf.aloj[1];
A(Qc, v(Oc, Pf[0].dir), ia(Tf.loop), Sc, true);
E(Qc, Oc, Pd.dir, Pf[0].dir, Math.min(he[0][1], ie[0][1]), Qf[0][1], D(Qf), D(he), D(ie), Sc);
});
if (Id.length) {
var re = Wd.d, se = _d.length ? _d[0][1].d : Id[0].d, te = r(m(se, n(re, o(se, re)))), ue = p(re, te);
var ve = Pd.dir, we = _d.length ? _d[0][0].dir : (Mc.lado ? s(Mc.lado) : t(ve)), xe = r(m(we, n(ve, o(we, ve)))); if (q(xe) < 0.5) xe = t(ve);
var ye = p(ve, xe);
Id.forEach(function (Pf) {
var Qf = r(l(l(n(ve, o(Pf.d, re)), n(xe, o(Pf.d, te))), n(ye, o(Pf.d, ue)))), Rf = _a(Pf); if (!Rf.length) return;
A(Qc, v(Oc, Qf), ia([[qe, 0], [qe, Rf[0][1]]].concat(Rf).concat([[Pf.face, 0]])), Sc, true);
if (Pc === "perto" || Pc === "icone") { var Sf = Rf[Rf.length - 1][1], Tf = r(t(Qf)); yb(Qc, l(Oc, n(Qf, (Pf.face + 2.5) * j)), [Qf, Tf, p(Qf, Tf)], [2.5 * j, Sf * 0.62 * j, Math.max(2.5, Sf * 0.09) * j]); }
});
}
if (Wd.luva && Wd.luvaIni > 0) { dd(Wd, Pd.dir, 0, Lc.indexOf(Pd)); ed(Pd, Wd.face, Qa(Wd), Wd.luvaIni, bd(Wd)); }
else Vc(Pd, je, Wd.conector, { rBoca: bd(Wd), alojamento: pe.aloj[0] });
Vc(Qd, ke, Xd.conector, { rBoca: bd(Xd), alojamento: pe.aloj[1] });
_d.forEach(function (Pf) { Vc(Pf[0], Pf[1].face, Pf[1].conector, { ramal: true, rBoca: bd(Pf[1]), alojamento: Pf[2] }); });
ad = { pts: ie, C: Oc, d: Qd.dir, ref: _d.length ? p(Qd.dir, _d[0][0].dir) : t(Qd.dir) };
} else if (Nc.tipo === "reta" && (Kc.material === "pvc_esgoto" || Kc.material === "pvc_serie_r") && Oa.ligado) {
if (Lc.length < 2) return null;
var ze = Lc[0], Ae = Lc[1], Be = Q(Kc.material, Kc.tipo === "luva_correr" ? "luva_correr" : "luva", Kc.dn);
var Ce = Be.pb2 && Be.pb2 !== Be.pb ? Be.pb2 : Be.pb, De = Be.L * Be.pb / (Be.pb + Ce), Ee = Be.L - De;
var Fe = Tc[0], Ge = Tc[1] || Tc[0], He = _a(Fe), Ie = _a(Ge), Je = [];
He.slice().reverse().forEach(function (Pf) { Je.push([Fe.face - Pf[0], Pf[1]]); });
Ie.forEach(function (Pf) { Je.push([Fe.face + Pf[0], Pf[1]]); });
Je.sort(function (Pf, Qf) { return Pf[0] - Qf[0]; });
var Ke = Je.length ? Je[Je.length - 1][0] - Je[0][0] : 0, Le = Je.length ? Je[0][0] : 0;
if (!(Ke > 1)) return null;
var Me = (De + Ee) / Ke;
Je = Je.map(function (Pf) { return [(Pf[0] - Le) * Me, Pf[1]]; });
var Ne = Math.min(Fe.furo || Je[0][1] * 0.9, Ge.furo || Je[0][1] * 0.9, K(Kc.material, Kc.dn).de / 2 + 0.3);
var Oe = l(Oc, n(ze.dir, De * j));
ad = { pts: Je, C: Oe, d: n(ze.dir, -1), ref: t(ze.dir) };
var Pe = De + Ee - Be.pb - Ce, Qe = Pe > 0.5 && Kc.tipo !== "luva_correr" ? Math.min(Ne, (K(Kc.material, Kc.dn).de / 2) - K(Kc.material, Kc.dn).e * 0.6) : Ne;
var Re = K(Kc.material, Kc.dn), Se = C(Je, De + Ee, z ? Qe : Ne, { prof: Be.pb, rTubo: Re.de / 2, parede: Re.e }, { prof: Ce, rTubo: Re.de / 2, parede: Re.e }, Pc);
A(Qc, v(Oe, n(ze.dir, -1)), ia(Se.loop), Sc, true);
var Te = Math.min(Be.pb * 0.5, 3) * j;
for (var Ue = 0; Ue < Qc.pos.length; Ue += 3) { var Ve = m([Qc.pos[Ue], Qc.pos[Ue + 1], Qc.pos[Ue + 2]], Oe), We = -o(Ve, ze.dir); if (We < -1e-7 || We > Te + 1e-7) continue; var Xe = q(m(Ve, n(ze.dir, -We))) / j; if (2 * Xe > $c) $c = 2 * Xe; }
if (!ze.passante) Rc.push({ trecho: ze.trecho, lado: ze.lado, dir: ze.dir, recuo: Math.max(0, De - Be.pb) * j, z: De * j, pb: Be.pb * j, dn: ze.dn, ramal: false, rBoca: Je[0][1], alojamento: Se.aloj[0] });
if (!Ae.passante) Rc.push({ trecho: Ae.trecho, lado: Ae.lado, dir: Ae.dir, recuo: Math.max(0, Ee - Ce) * j, z: Ee * j, pb: Ce * j, dn: Ae.dn, ramal: false, rBoca: Je[Je.length - 1][1], alojamento: Se.aloj[1] });
} else if (Nc.tipo === "tampa") {
if (Lc.length < 1) return null;
var Ye = Lc[0], Ze = Tc[0], _e = _a(Ze); if (_e.length < 2) return null;
var $e = l(Oc, n(Ye.dir, -Ze.conector * j)), af = Ze.fundo != null ? Ze.fundo : _e[0][0], bf = K(Kc.material, Ye.dn || Kc.dn).de / 2 + 0.3;
var cf = [[af, 0]].concat(_e.filter(function (Pf) { return Pf[0] > af; })).concat([[Ze.face, bf], [Ze.conector, bf], [Ze.conector, 0]]);
if (z) cf = C([[af, 0]].concat(_e.filter(function (Pf) { return Pf[0] > af; })), Ze.face, 0, null, Xc(Ze, Ye.dn || Kc.dn), Pc).loop;
A(Qc, v($e, Ye.dir), ia(cf), Sc, true);
ad = { pts: _e, C: $e, d: Ye.dir, ref: t(Ye.dir) };
} else if (Nc.tipo === "reta" && Kc.material !== "pvc_esgoto") {
if (Lc.length < 2) return null;
var df = La(Lc) || Lc[0], ef = df === Lc[0] ? Lc[1] : Lc[0];
var ff = Tc[0], gf = Tc[1] || Tc[0], hf = _a(ff), jf = _a(gf), kf = ff.face, lf = gf.face, mf = [];
hf.slice().reverse().forEach(function (Pf) { mf.push([kf - Pf[0], Pf[1]]); });
jf.forEach(function (Pf) { mf.push([kf + Pf[0], Pf[1]]); });
mf.sort(function (Pf, Qf) { return Pf[0] - Qf[0]; });
var nf = Math.min(ff.furo || hf[0][1] * 0.9, gf.furo || jf[0][1] * 0.9);
A(Qc, v(l(Oc, n(df.dir, kf * j)), n(df.dir, -1)), ia([[0, nf]].concat(mf).concat([[kf + lf, nf]])), Sc, true);
Vc(df, kf, ff.conector, { rBoca: bd(ff) }); Vc(ef, lf, gf.conector, { rBoca: bd(gf) });
} else return null;
var pf = [], qf = K(Kc.material, Kc.dn);
if (qf.junta === "anel") Rc.forEach(function (Pf) {
var Qf = Lc.filter(function (Uf) { return Uf.trecho === Pf.trecho && Uf.lado === Pf.lado; })[0]; if (!Qf) return;
var Rf = { de: K(Kc.material, Qf.dn || Kc.dn).de, junta: "anel", rMaxAnel: Pf.rBoca ? Pf.rBoca - 1.0 : null, aloj: Pf.alojamento || null }, Sf = new u();
da(Sf, v(l(Oc, n(Pf.dir, Pf.z)), n(Pf.dir, -1)), 0, +1, Rf, Sc);
if (!Sf.idx.length) return;
var Tf = ja(Sf, "anel"); if (Pf.produto && Zc.some(function (Uf) { return Uf.luvaEixo === Lc.indexOf(Qf); })) Tf.luvaEixo = Lc.indexOf(Qf);
pf.push(Tf);
});
var rf = [], sf = h();
if (sf && ad && (Pc === "perto" || Pc === "icone") && (Kc.material === "pvc_esgoto" || Kc.material === "pvc_serie_r")) {
var tf = ad.pts || [], uf = null;
for (var vf = 0; vf + 1 < tf.length; vf++) { var Cd = tf[vf + 1][0] - tf[vf][0]; if (Cd > 0 && Math.abs(tf[vf + 1][1] - tf[vf][1]) <= 0.12 && (!uf || Cd > uf.L)) uf = { a: tf[vf][0], b: tf[vf + 1][0], r: Math.max(tf[vf][1], tf[vf + 1][1]), L: Cd }; }
var wf = K(Kc.material, Kc.dn).de;
if (uf && uf.L >= Math.max(8, 0.18 * wf)) {
var xf = Math.max(1, 0.08 * uf.L), yf = Math.min(14, Math.max(3, 0.12 * wf)), zf = (uf.r + Math.max(0.3, 0.004 * uf.r)) * j, Af = sf.textoMarca(g("conexao", Kc.material, Kc.tipo, Kc.dn), Kc.material, Kc.dn, true);
var Bf = r([1, 0.72, 1.18]), Cf = m(Bf, n(ad.d, o(Bf, ad.d)));
Cf = q(Cf) > 0.2 ? r(Cf) : (q(ad.ref) > 1e-6 ? r(ad.ref) : t(ad.d));
var Df = uf.L - 2 * xf, Ef = 0.37 * Af.length, Ff = Math.min(1, Df * 0.94 / (Ef * yf)) * yf, Gf = Math.min(Df, yf * 1.3), Hf = uf.r * 2.2, If = Math.min(1, Hf * 0.94 / (Ef * Gf)) * Gf;
var Jf = If > Ff * 1.1, Kf = Jf ? Math.min(2.2, Ef * Gf / 0.94 / uf.r) : yf / uf.r;
var Lf = sf.faixa(ad.C, ad.d, Cf, zf, (uf.a + xf + (Jf ? (Df - Gf) / 2 : 0)) * j, (uf.b - xf - (Jf ? (Df - Gf) / 2 : 0)) * j, Kf, Jf ? 28 : 8, 1, null, Jf), Mf = new u();
Mf.pos = Lf.pos; Mf.nrm = Lf.nrm; Mf.idx = Lf.idx; Mf.uv = Lf.uv; Mf.cascas = [];
rf.push({ papel: "marca", malha: Mf, texto: Af, aspecto: Jf ? Kf * uf.r / Gf : Df / yf, cor: (S[Kc.material] || {}).cor });
}
}
var Nf = 0; if (Nc.tipo === "derivacao") Lc.forEach(function (Pf) { if (Rc.some(function (Qf) { return Qf.ramal && Qf.trecho === Pf.trecho && Qf.lado === Pf.lado; })) Nf = Pf.dn; });
var Of = Q(Kc.material, Kc.tipo, Kc.dn, Kc.dn2 || 0, Nf || undefined); Of.chave = Nc.familia; Of.aConferir = false;
if (Nc.tipo === "reta" && $c > 0) { if (Of.od != null && Math.abs(Of.od - $c) >= 0.5) Of.divergencia = (Of.divergencia ? Of.divergencia + "; " : "") + "externo da boca " + Math.round($c * 100) / 100 + " mm (peça medida) × " + Of.od + " mm (ficha)"; Of.od = Math.round($c * 100) / 100; Of.origem.od = "produto (perfil medido)"; }
return { partes: [ja(Qc)].concat(Zc).concat(pf).concat(rf), portas: Rc, cotas: Of, aConferir: false };
}
function cb(Kc, Lc, Mc, Nc, Oc, Pc) {
var Qc = Za(Kc, "luva", Lc); if (!Qc) return null;
var Rc = Qc.pernas.filter(function (Yc) { return Yc.face > 1; })[0]; if (!Rc) return null;
var Sc = Rc.face, Tc = Math.abs(Rc.conector), Uc = Oc - Tc, Vc = new u(), Wc = Pa(Pc, Lc);
var Xc = _a(Rc); if (Xc[0][0] > 0) Xc.unshift([0, Xc[0][1]]);
A(Vc, v(l(s(Mc), n(Nc, Uc * j)), Nc), ia([[0, Rc.furo || Xc[0][1] * 0.9]].concat(Xc).concat([[Sc, Rc.furo || Xc[0][1] * 0.9]])), Wc, true);
return { partes: [ja(Vc)], recuo: Oc * j, cotas: { produto: true, chave: Qc.familia }, aConferir: false };
}
var db = { juncao_reducao: "juncao", juncao_dupla: "juncao", juncao_invertida: "juncao", curva90_curta: "joelho90", curva45_curta: "joelho45", curva_pe_coluna: "curva90",
joelho90_reducao: "joelho90", joelho90_bolsa_curta: "joelho90", joelho90_anel_labial: "joelho90", joelho90_az_anel: "joelho90", joelho90_visita: "joelho90",
joelho45_misto: "joelho45", te_bucha: "te_reducao", te_rosca: "te_reducao", te_transicao: "te_reducao", uniao_mista: "uniao", uniao_flangeada: "uniao",
plug: "cap", luva_correr: "luva", luva_reducao: "reducao", bucha_longa: "bucha" };
function eb(Kc) { return db[Kc] || Kc; }
function fb(Kc, Lc) { return Kc === "pvc_serie_r" && Lc === "curva_pe_coluna"; }
function gb(Kc, Lc, Mc) {
var Nc = Lc.tipoOrig || Lc.tipo, Oc = i(Lc.dn, 0), Pc = Lc.tipo === "te_reducao" ? i(Lc.dn2 || Mc, 0) : i(Mc, 0);
if (Nc === "juncao_dupla" || Nc === "juncao_invertida") return Kc;
if (Lc.tipo === "juncao") return hb(Kc, Lc.material, Pc < Oc ? "juncao_reducao" : "juncao", Pc < Oc ? Oc + "x" + Pc : String(Oc));
if (Lc.tipo === "te_reducao") return hb(Kc, Lc.material, "te_reducao", Oc + "x" + Pc);
if (Lc.tipo === "te" && Pc === Oc) return hb(Kc, Lc.material, "te", String(Oc));
return Kc;
}
function hb(Kc, Lc, Mc, Nc) {
var Oc = ((((c().desenho || {})[Lc] || {})[Mc]) || {})[Nc];
if (!Kc || !Oc || Kc.produto) return Kc;
Object.keys(Oc).forEach(function (Pc) { if (["f", "pag", "interpretacao", "codigo"].indexOf(Pc) < 0) { Kc[Pc] = Oc[Pc]; Kc.origem[Pc] = "catalogo"; } });
Kc.desenho = Oc.codigo; Kc.fontes = (Kc.fontes || []).concat([J(Oc.f, Oc.pag)]);
delete Kc.origem.divisao; delete Kc.odb; delete Kc.origem.odb;
Kc.interpretacao = !!Oc.interpretacao;
Kc.aConferir = Kc.interpretacao || Object.keys(Kc.origem).some(function (Pc) { return Kc.origem[Pc] === "proporcao" && Pc !== "odb"; });
return Kc;
}
var ib = { "32x20": 1, "40x25": 1, "50x32": 1, "50x25": 1, "60x25": 1, "60x32": 1, "75x50": 1, "85x60": 1 };
function jb(Kc, Lc, Mc) {
Mc = Mc || {};
var Nc = Kc && Kc.tipo;
var Oc = Kc && (Kc.material === "pvc_soldavel" || (Oa.ligado && (Kc.material === "pvc_esgoto" || Kc.material === "pvc_serie_r"))) && !Mc.semReal ? b("HidGeoRealLinhas", "./biminstgeoreal-linhas.js") : null;
if (Oc && Oc.conexao) { var Pc = Oc.conexao(Jc, Kc, Lc, Mc); if (Pc) return Pc; }
if (Kc && Kc.material === "pvc_soldavel" && Kc.tipo === "bucha" && Lc && Lc.length === 2) {
var Qc = Math.max(i(Lc[0].dn, 0), i(Lc[1].dn, 0)), Rc = Math.min(i(Lc[0].dn, 0), i(Lc[1].dn, 0));
if (ib[Qc + "x" + Rc]) { var Sc = {}; Object.keys(Kc).forEach(function (vg) { Sc[vg] = Kc[vg]; }); Sc.tipo = "bucha_longa"; Kc = Sc; }
}
var Tc = Kc && Kc.material === "pvc_soldavel" && !Mc.semReal ? b("HidGeoRealAgua", "./biminstgeoreal-agua.js") : null;
if (Tc && Tc.conexao) { var Uc = Tc.conexao(Jc, Kc, Lc, Mc); if (Uc) return Uc; }
var Vc = Kc && (Kc.material === "cpvc" || Kc.material === "ppr") && !Mc.semReal ? b("HidGeoRealQuente", "./biminstgeoreal-quente.js") : null;
if (Vc && Vc.conexao) { var Wc = Vc.conexao(Jc, Kc, Lc, Mc); if (Wc) return Wc; }
if (Kc && db[Kc.tipo]) { var Xc = {}; Object.keys(Kc).forEach(function (vg) { Xc[vg] = Kc[vg]; }); Xc.tipo = db[Kc.tipo]; Xc.tipoOrig = Kc.tipo; Kc = Xc; }
if (Kc && /^(joelho|curva)/.test(Kc.tipo) && Lc && Lc.length >= 2 && Ma(Lc[0].dir, Lc[1].dir) > 179) return null;
var Yc = null, Zc = Kc;
if (Kc && Nc !== Kc.tipo && Za(Kc.material, Nc, Kc.dn)) { Zc = {}; Object.keys(Kc).forEach(function (vg) { Zc[vg] = Kc[vg]; }); Zc.tipo = Nc; }
var _c = !!(Kc && Kc.material === "pvc_esgoto" && Kc.tipo === "luva" && Nc !== "luva_correr" && i(Kc.dn, 0) === 40);
var $c = !!(Kc && fb(Kc.material, Nc));
if (Kc && Nc !== "plug" && !_c && !$c) Yc = Za(Zc.material, Zc.tipo, Zc.dn);
if (Yc && Kc && Kc.material === "pvc_esgoto" && Kc.tipo === "juncao" && Lc && Lc.length === 3 && N[String(i(Kc.dn, 0)) + "x" + Math.min.apply(null, Lc.map(function (vg) { return vg.dn; }))]) Yc = null;
if (Yc && Kc && Kc.tipo === "te" && Lc && Lc.length === 3 && P(Kc.material, "te", i(Kc.dn, 0), 0, Math.min.apply(null, Lc.map(function (vg) { return vg.dn; })))) Yc = null;
if (Yc && Lc && Lc.length) { var ad = bb(Zc, Lc, Mc, Yc); if (ad) return ad; }
var bd = s(Kc), cd = Kc.tipo, dd = Kc.material, ed = H[dd];
if (!ed || !Lc || !Lc.length) return null;
var fd = Mc.lod, gd = new u(), hd = new u(), id = [], jd;
function kd(vg, wg, xg) { if (!vg.passante) id.push({ trecho: vg.trecho, lado: vg.lado, dir: vg.dir, recuo: wg * j, z: wg * j, pb: 0, dn: vg.dn, ponta: xg * j, bolsaAtras: Math.max(0, xg - 1) * j }); }
function ld(vg, wg, xg, yg) { if (!vg.passante) id.push({ trecho: vg.trecho, lado: vg.lado, dir: vg.dir, recuo: Math.max(0, (wg - xg)) * j, z: wg * j, pb: xg * j, dn: vg.dn, ramal: !!yg }); }
if (cd === "joelho90" || cd === "joelho45" || cd === "curva90" || cd === "curva45") {
if (Lc.length < 2) return null;
var md = Lc[0], nd = Lc[1];
jd = hb(Q(dd, $c ? Nc : cd, Kc.dn), dd, Nc, String(i(Kc.dn, 0)));
var od = jd.de, pd, qd;
if (jd.R != null && !jd.produto) { var rd = Ma(md.dir, nd.dir) * Math.PI / 180; qd = jd.R; pd = qd * Math.tan(rd / 2) + jd.pb + 2; }
else if (jd.R != null) { pd = jd.z; qd = jd.R; }
else { pd = jd.z; qd = Math.max(jd.od / 2 * 1.05, (pd - jd.pb) * 0.9); }
var sd = jd.ponta ? La([md, nd]) : null;
if (sd) {
var td = sd === md ? nd : md, ud = jd.zp || pd, vd = jd.z || pd;
var wd = Ma(sd.dir, td.dir) * Math.PI / 180, xd = jd.deCorpo ? jd.deCorpo / 2 : ha(jd);
qd = jd.rCentral || ha(jd) * 0.8;
var yd = qd * Math.tan(wd / 2);
if (ud < jd.ponta + yd + 1) { ud = jd.ponta + yd + 1; jd.aConferir = true; jd.origem.zp = "proporcao"; }
if (vd < jd.pb + yd + 1) { vd = jd.pb + yd + 1; jd.aConferir = true; }
var zd = fd === "longe" ? Math.PI / 4 : (/^curva/.test(cd) ? Math.PI / 48 : Math.PI / 8);
var Ad = w(bd, sd.dir, td.dir, ud * j, vd * j, qd * j, zd), Bd = Ad.L / j, Cd = [], Dd = [];
Z(Cd, jd.ponta, jd);
if (Ad.estacoes.length && jd.ponta + 5 < Ad.estacoes[0] / j) ca(Cd, jd, true, xd); else Cd.push([jd.ponta + fa(jd), xd]);
Cd.push([Bd - jd.pb - fa(jd), xd]);
ga(Dd, Bd, -1, jd); Dd.reverse();
A(gd, Ad, ia(Cd.concat(Dd)), ka(fd, od), false);
da(hd, Ad, Bd, -1, jd, ka(fd, od));
kd(sd, ud, jd.ponta); ld(td, vd, jd.pb);
} else {
var Ed = w(bd, md.dir, nd.dir, pd * j, pd * j, qd * j, fd === "longe" ? Math.PI / 4 : (/^curva/.test(cd) ? Math.PI / 48 : Math.PI / 8));
var Fd = Ed.L / j;
A(gd, Ed, ia(ea(Fd, jd, jd, ha(jd))), ka(fd, od), false);
da(hd, Ed, 0, +1, jd, ka(fd, od)); da(hd, Ed, Fd, -1, jd, ka(fd, od));
ld(md, pd, jd.pb); ld(nd, pd, jd.pb);
}
} else if (cd === "te" || cd === "te_reducao" || cd === "juncao" || cd === "cruzeta") {
if (Lc.length < 3) return null;
var Gd = null, Hd = 1e9, Id, Jd;
for (Id = 0; Id < Lc.length; Id++) for (Jd = Id + 1; Jd < Lc.length; Jd++) { var Kd = Ma(Lc[Id].dir, Lc[Jd].dir); if (Kd < Hd) { Hd = Kd; Gd = [Id, Jd]; } }
var Ld = Lc[Gd[0]], Md = Lc[Gd[1]], Nd = Lc.filter(function (vg, wg) { return wg !== Gd[0] && wg !== Gd[1]; });
var Od = Math.min.apply(null, Nd.map(function (vg) { return vg.dn; }));
jd = Q(dd, cd === "cruzeta" ? "te" : cd, Kc.dn, cd === "te_reducao" ? (Kc.dn2 || Od) : 0, Od, cd === "cruzeta");
if (Nd.length === 1) jd = gb(jd, Kc, Od);
jd = ba(jd);
var Pd = jd.ponta && jd.zp ? La([Ld, Md]) : null;
if (Pd && Pd !== Ld) { var Qd = Ld; Ld = Md; Md = Qd; }
var Rd = r(m(Md.dir, Ld.dir)), Sd, Td, Ud;
if (Pd) { Sd = jd.zp; Td = jd.zr; Ud = jd.zb; }
else if (cd === "juncao") {
var Vd = Nd[0], Wd = o(Vd.dir, Ld.dir) > o(Vd.dir, Md.dir);
Sd = jd.L * (Wd ? 0.6 : 0.4); Td = jd.L - Sd; Ud = jd.L * 0.6; jd.aConferir = true; jd.origem.divisao = "proporcao";
} else { Sd = Td = jd.zr; Ud = jd.zb; }
if (!Pd && jd.duasBolsas) { var Xd = o(Nd[0].dir, Ld.dir) > o(Nd[0].dir, Md.dir); Sd = Xd ? jd.zr : jd.zp; Td = Xd ? jd.zp : jd.zr; Ud = jd.zb; jd.aConferir = false; delete jd.origem.divisao; }
var Yd = l(bd, n(Rd, -Sd * j));
var Zd = jd, _d = aa(jd) && fd !== "longe" ? ma(Math.max(32, Pa(fd, Kc.dn)), 34, jd.de, fd) : ka(fd, jd.de, Lc.length);
var $d = v(Yd, Rd);
if (Pd) {
var ae = [], be = [], ce = Sd + Td;
Z(ae, jd.ponta, Zd); ca(ae, Zd); ae.push([ce - Zd.pb - fa(Zd), ha(Zd)]);
ga(be, ce, -1, Zd); be.reverse();
A(gd, $d, ia(ae.concat(be)), _d, false);
da(hd, $d, ce, -1, Zd, _d);
kd(Ld, Sd, jd.ponta); ld(Md, Td, Zd.pb);
} else {
A(gd, $d, ia(ea(Sd + Td, Zd, Zd, ha(Zd))), _d, false);
da(hd, $d, 0, +1, Zd, _d); da(hd, $d, Sd + Td, -1, Zd, _d);
ld(Ld, Sd, Zd.pb); ld(Md, Td, Zd.pb);
}
Nd.forEach(function (vg) {
var wg = { material: dd, dn: Kc.dn, de: jd.de, od: jd.od, pb: jd.pb, e: jd.e, junta: jd.junta || ed };
if (vg.dn < Kc.dn - 0.5) { var xg = Q(dd, "luva", vg.dn); wg = { material: dd, dn: vg.dn, de: xg.de, od: cd === "te_reducao" && jd.odb ? jd.odb : xg.od, pb: xg.pb, e: xg.e, junta: xg.junta || ed }; }
var yg = ha(wg), zg = []; ga(zg, Ud, -1, wg); zg.reverse();
var Ag = _(cd, wg, ha(Zd), q(p(vg.dir, Rd)), Ud);
var Bg = v(bd, vg.dir);
A(gd, Bg, ia(Ag.concat(zg)), _d, false); da(hd, Bg, Ud, -1, wg, _d);
ld(vg, Ud, wg.pb, true);
});
} else if (cd === "reducao" && Lc.length === 1) {
var de = Lc[0], ee = Math.abs(de.dn - Kc.dn) < 0.5 ? Kc.dn2 : Kc.dn;
var fe = Q(dd, "luva", de.dn), ge = Q(dd, "luva", ee);
jd = Q(dd, ed === "anel" ? "reducao" : "luva_reducao", Kc.dn, Kc.dn2);
var he = Math.max(jd.L, fe.pb + ge.pb + 6), ie = [], je = [];
ga(ie, 0, +1, ge); ie.push([ge.pb + fa(ge), ha(ge)], [he - fe.pb - fa(fe), ha(fe)]);
ga(je, he, -1, fe); je.reverse();
var ke = v(bd, de.dir);
A(gd, ke, ia(ie.concat(je)), ka(fd, Math.max(fe.de, ge.de)), false); da(hd, ke, he, -1, fe, 12);
ld(de, he, fe.pb);
} else if (cd === "uniao") {
if (Lc.length < 2) return null;
var le = Lc[0], me = Lc[1];
jd = Q(dd, "uniao", Kc.dn);
var ne = Math.max(jd.L, 2 * jd.pb + 4), oe = ne / 2, pe = Math.max(jd.odPorca / 2, jd.od / 2 + 1), qe = ka(fd, jd.de);
var re = v(l(bd, n(le.dir, oe * j)), me.dir);
A(gd, re, ia(ea(ne, jd, jd, ha(jd))), qe, false);
var se = Math.min(jd.pb * 0.75, oe * 0.8), te = ne - se, ue = Math.min(2.5, (te - se) * 0.1);
A(gd, v(l(bd, n(le.dir, (oe - se) * j)), me.dir), ia([[0, 0], [0, pe - ue], [ue, pe], [te - se - ue, pe], [te - se, pe - ue], [te - se, 0]]), qe, false);
if (fd !== "longe") [0.32, 0.68].forEach(function (vg) {
A(gd, v(l(bd, n(le.dir, (oe - se - vg * (te - se) + 1.2) * j)), me.dir), ia([[0, 0], [0, pe + 1.2], [2.4, pe + 1.2], [2.4, 0]]), qe, false);
});
ld(le, oe, jd.pb); ld(me, oe, jd.pb);
} else if (cd === "curva_transposicao") {
if (Lc.length < 2) return null;
var ve = Lc[0], we = Lc[1];
jd = Q(dd, "curva_transposicao", Kc.dn);
var xe = Math.max(jd.L || 2 * jd.A || 0, 2 * jd.pb + 8), ye = (jd.R != null ? jd.R : jd.de) + jd.de / 2, ze = jd.pb, Ae = ka(fd, jd.de);
var Be = r(m(we.dir, ve.dir)), Ce = Math.abs(Be[1]) < 0.9 ? [0, 1, 0] : t(Be), De;
if (Kc.cima) { var Ee = Kc.cima, Fe = m(Ee, n(Be, o(Ee, Be))); if (Math.sqrt(o(Fe, Fe)) > 0.5) Ce = r(Fe); }
De = r(p(Be, Ce));
var Ge = l(bd, n(ve.dir, (xe / 2) * j)), He = ze * j, Ie = (xe - ze) * j, Je = [], Ke = fd === "longe" ? 4 : 16;
for (var Le = 0; Le <= Ke; Le++) Je.push(He + (Ie - He) * Le / Ke);
var Me = { estacoes: Je, em: function (vg) {
var wg = vg <= He ? 0 : (vg >= Ie ? 1 : (vg - He) / (Ie - He)), xg = ye * j * (1 - Math.cos(2 * Math.PI * wg)) / 2, yg = wg <= 0 || wg >= 1 ? 0 : ye * j * Math.PI * Math.sin(2 * Math.PI * wg) / (Ie - He);
var zg = r(l(Be, n(Ce, yg)));
return { p: l(l(Ge, n(Be, vg)), n(Ce, xg)), t: zg, u: De, v: p(zg, De) };
} };
A(gd, Me, ia(ea(xe, jd, jd, ha(jd))), Ae, false);
ld(ve, xe / 2, jd.pb); ld(we, xe / 2, jd.pb);
} else if (cd === "te_inspecao") {
if (Lc.length < 2) return null;
jd = hb(Q(dd, "te_inspecao", Kc.dn), dd, "te_inspecao", String(i(Kc.dn, 0)));
var Ne = jd.ponta != null ? La(Lc.slice(0, 2)) : null, Oe = Ne || Lc[0], Pe = Oe === Lc[0] ? Lc[1] : Lc[0];
var Qe = Math.max(jd.L, jd.pb + (jd.ponta || jd.pb) + 10), Re = Qe / 2, Se = r(m(Pe.dir, Oe.dir)), Te = ka(fd, jd.de, 3);
var Ue = v(l(bd, n(Oe.dir, Re * j)), Se);
if (Ne) {
var Ve = [], We = [];
Z(Ve, jd.ponta, jd); ca(Ve, jd); Ve.push([Qe - jd.pb - fa(jd), ha(jd)]);
ga(We, Qe, -1, jd); We.reverse();
A(gd, Ue, ia(Ve.concat(We)), Te, false);
da(hd, Ue, Qe, -1, jd, Te);
kd(Oe, Re, jd.ponta); ld(Pe, Re, jd.pb);
} else {
A(gd, Ue, ia(ea(Qe, jd, jd, ha(jd))), Te, false);
da(hd, Ue, 0, +1, jd, Te); da(hd, Ue, Qe, -1, jd, Te);
ld(Oe, Re, jd.pb); ld(Pe, Re, jd.pb);
}
var Xe = Mc.lado ? r(s(Mc.lado)) : t(Se); Xe = r(m(Xe, n(Se, o(Xe, Se)))); if (q(Xe) < 0.5) Xe = t(Se);
var Ye = jd.odTampa / 2, Ze = Math.max(jd.faceTampa, ha(jd) + 6), _e = l(bd, n(Se, ((jd.ponta || jd.pb) - jd.pb) / 2 * j));
A(gd, v(_e, Xe), ia([[0, 0], [0, Ye * 0.82], [Ze - 9, Ye * 0.82], [Ze - 9, Ye], [Ze - 2, Ye], [Ze, Ye * 0.9], [Ze, 0]]), Te, false);
if (fd !== "longe") yb(gd, l(_e, n(Xe, (Ze + 2) * j)), [Xe, Se, p(Xe, Se)], [2 * j, Ye * 0.55 * j, 2.5 * j]);
} else if (cd === "luva" || cd === "reducao") {
if (Lc.length < 2) return null;
var $e = Lc[0], af = Lc[1];
if (cd === "luva") {
jd = Q(dd, "luva", Kc.dn);
if (dd === "pvc_esgoto" && i(Kc.dn, 0) === 40) { var bf = b("HidCatalogoSN", "./hidcatalogosn.js"), cf = bf && bf.luva(40); if (cf) { var df = {}; Object.keys(jd).forEach(function (vg) { df[vg] = jd[vg]; }); df.junta = bf.junta(40); df.L = cf.A; df.pb = cf.B; df.pb2 = cf.B; df.origem = { L: "catalogo", pb: "catalogo", od: jd.origem && jd.origem.od, junta: "catalogo" }; df.fontes = [cf.fonte]; df.produto = false; df.aConferir = false; jd = df; } }
jd = ba(jd);
var ef = jd.pb2 && jd.pb2 !== jd.pb ? { material: dd, dn: Kc.dn, lisa: true, de: jd.de, od: jd.od, pb: jd.pb2, e: jd.e, junta: ed } : jd, ff = jd.L * jd.pb / (jd.pb + ef.pb), gf = jd.L - ff;
var hf = v(l(bd, n($e.dir, ff * j)), af.dir);
var jf = aa(jd), kf = jf && fd !== "longe" ? ma(Math.max(32, Pa(fd, Kc.dn)), 16, jd.de, fd) : ka(fd, jd.de);
A(gd, hf, ia(ea(jd.L, jd, ef, jf ? jf.rB : ha(jd))), kf, false);
da(hd, hf, 0, +1, jd, ka(fd, jd.de)); da(hd, hf, jd.L, -1, ef, ka(fd, jd.de));
ld($e, ff, jd.pb); ld(af, gf, ef.pb);
} else if (ed === "anel" && (function () { var vg = Q(dd, "reducao", Kc.dn, Kc.dn2); return vg.excentrica; })()) {
var lf = $e.dn >= af.dn ? $e : af, mf = lf === $e ? af : $e;
jd = Q(dd, "reducao", Kc.dn, Kc.dn2);
var nf = Q(dd, "luva", lf.dn), pf = Q(dd, "luva", mf.dn), qf = jd.L, rf = jd.zg, sf = jd.zq;
var tf = { material: dd, dn: mf.dn, de: pf.de, od: jd.odPeq || pf.od, pb: Math.min(pf.pb, sf - 3), e: pf.e, junta: ed };
var uf = jd.tigre ? nf.de / 2 + 0.4 : nf.de / 2 + Math.max(1.2, nf.e * 1.6), vf = jd.tigre ? 0 : Math.max(0.8, 0.013 * nf.de), wf = ha(tf), xf = jd.ponta;
var yf = Mc.trechos && Mc.trechos[lf.trecho], zf = yf && yf.excentrica === "inferior" ? -1 : 1;
var Af = lf.dir, Bf = m([0, zf, 0], n(Af, o([0, zf, 0], Af))), Cf = q(Bf) > 0.5;
Bf = Cf ? r(Bf) : [0, 0, 0];
var Df = (nf.de - pf.de) / 2, Ef = tf.pb + fa(tf), Ff = qf - xf - 6;
var Gf = []; ga(Gf, 0, +1, tf); Gf.push([Ef, wf], [Ff, uf]);
var Hf = [], Ye = nf.de / 2, If = Math.min(1.5, nf.e * 0.7), Jf = Math.max(Ye * 0.6, Ye - Math.max(nf.e, 1.2));
Gf.push([qf - xf - 1.5, uf + vf], [qf - xf, uf + vf], [qf - xf + 0.6, Ye], [qf - If * 3.7, Ye], [qf, Ye - If], [qf, Jf], [qf - Math.min(xf * 0.8, 0.5 * nf.de), 0]);
var Kf = v(l(bd, n(mf.dir, sf * j)), Af);
Kf.desloc = function (vg) { var wg = vg / j, xg = wg <= Ef ? 1 : (wg >= Ff ? 0 : (Ff - wg) / (Ff - Ef)); return n(Bf, Df * xg * j); };
if (z) {
var Lf = qf * (1 - (dd === "pvc_serie_r" ? 0.375 : 0.445)), Mf = pf.de / 2, Nf = Math.min(Ye * 0.8, Math.abs(2 * Mf - Ye)), Of = Math.min(Math.max(Ef + 0.4, Lf - 0.63 * (Ye - Nf)), Lf - 2), Pf = [], Qf = [[Of, 0]];
ga(Pf, 0, +1, tf); Pf.push([Ef, Mf], [Lf + 1.5, Mf], [Lf + 1.5, 0]);
if (Nf > 0.5) Qf.push([Of, Nf]); Qf.push([Lf, Ye], [qf - If * 3.7, Ye], [qf, Ye - If], [qf, Jf], [qf - Math.min(xf * 0.8, 0.5 * nf.de), 0]);
A(gd, v(l(l(bd, n(mf.dir, sf * j)), n(Bf, Df * j)), Af), ia(Pf), ka(fd, nf.de), false); A(gd, v(l(bd, n(mf.dir, sf * j)), Af), ia(Qf), ka(fd, nf.de), false);
} else A(gd, Kf, ia(Gf), ka(fd, nf.de), false);
var Rf = v(l(l(bd, n(mf.dir, sf * j)), n(Bf, Df * j)), Af); da(hd, Rf, 0, +1, tf, ka(fd, nf.de));
kd(lf, rf, xf);
ld(mf, sf, tf.pb);
if (id.length) id[id.length - 1].desloc = n(Bf, Df * j);
} else {
var Sf = $e.dn >= af.dn ? $e : af, Tf = Sf === $e ? af : $e;
jd = ba(Q(dd, ed === "anel" ? "reducao" : "luva_reducao", Kc.dn, Kc.dn2));
if (jd.de2 == null) { var Uf = K(dd, Kc.dn2); jd.de2 = Uf.de; jd.pb2 = Q(dd, "luva", Kc.dn2).pb; jd.od2 = Q(dd, "luva", Kc.dn2).od; }
var Vf = { material: dd, dn: Sf.dn, de: jd.de, od: jd.od, pb: jd.pb, e: jd.e, junta: ed }, Wf = { material: dd, dn: Tf.dn, de: jd.de2, od: jd.od2, pb: jd.pb2, e: jd.e, junta: ed };
var Xf = Math.max(jd.L, jd.pb + jd.pb2 + 6), Yf = Math.max(Xf / 2, jd.pb + 3), vd = Math.max(Xf - Yf, jd.pb2 + 3);
Xf = Yf + vd;
var Zf = l(bd, n(Sf.dir, Yf * j));
var _f = [], $f = [];
ga(_f, 0, +1, Vf); _f.push([jd.pb + fa(Vf), ha(Vf)], [Xf - jd.pb2 - fa(Wf), ha(Wf)]);
ga($f, Xf, -1, Wf); $f.reverse();
var ag = v(Zf, Tf.dir);
A(gd, ag, ia(_f.concat($f)), ka(fd, jd.de), false);
da(hd, ag, 0, +1, Vf, ka(fd, jd.de)); da(hd, ag, Xf, -1, Wf, ka(fd, jd.de));
ld(Sf, Yf, jd.pb); ld(Tf, vd, jd.pb2);
}
} else if (cd === "cap" && Nc !== "plug" && Lc.length === 1) {
var bg = Lc[0];
jd = hb(Q(dd, "cap", Kc.dn), dd, "cap", String(i(Kc.dn, 0)));
var cg = Math.max(jd.L, jd.pb + 4), dg = [], eg = l(bd, n(bg.dir, jd.pb * j)), fg = v(eg, n(bg.dir, -1)), gg = ka(fd, jd.de);
var hg = ha(jd);
ga(dg, 0, +1, jd); dg.push([Math.max(cg - 3, jd.pb + 0.5), hg], [cg, hg * 0.85], [cg, 0]);
A(gd, fg, ia(dg), gg, false); da(hd, fg, 0, +1, jd, gg);
ld(bg, jd.pb, jd.pb);
} else if (cd === "cap" && Nc === "plug" && Lc.length === 1) {
var ig = Lc[0];
jd = Q(dd, "cap", Kc.dn);
var jg = jd.pb * 0.8, kg = jd.od * 0.95;
jd = hb({ tipo: "plug", material: dd, dn: jd.dn, de: jd.de, pb: jd.pb, od: jd.od, C: jg, odAba: kg, L: jg + 0.25 * jd.od, origem: { C: "proporcao", odAba: "proporcao", L: "proporcao" }, fontes: [], aConferir: true }, dd, "plug", String(i(Kc.dn, 0)));
var lg = jd.de / 2, mg = jd.odAba / 2, ng = Math.max(jd.L - jd.C, 6), og = Math.min(4, ng * 0.35), pg = v(l(bd, n(ig.dir, jd.C * j)), n(ig.dir, -1)), qg = jd.C;
A(gd, pg, ia([[2, lg - 3], [0, lg - 1.5], [0, lg - 0.5], [1.5, lg], [qg, lg], [qg, mg], [qg + og, mg], [qg + og, mg * 0.38], [qg + ng - og, mg * 0.38], [qg + ng - og, mg * 0.6], [qg + ng, mg * 0.6], [qg + ng, 0]]), ka(fd, jd.de), false);
ld(ig, 0, 0);
} else if (cd === "bucha" && Lc.length === 2) {
var rg = Lc[0].dn >= Lc[1].dn ? Lc[0] : Lc[1], sg = rg === Lc[0] ? Lc[1] : Lc[0];
var tg = kb(dd, rg.dn, sg.dn, bd, sg.dir, 0, fd);
ld(rg, 0, 0); ld(sg, 0, 0);
return { partes: tg.partes, portas: id, cotas: tg.cotas, aConferir: true };
} else return null;
var ug = [ja(gd)]; if (hd.idx.length) ug.push(ja(hd, "anel"));
return { partes: ug, portas: id, cotas: jd, aConferir: !!(jd && jd.aConferir) };
}
function kb(Kc, Lc, Mc, Nc, Oc, Pc, Qc) {
var Rc = Q(Kc, "luva", Lc), Sc = Q(Kc, "bucha", Lc, Mc), Tc = K(Kc, Mc);
var Uc = new u(), Vc = X(Tc.de), Wc = Rc.de / 2 * 0.999, Xc = 1.2, Yc = Math.min(Sc.pb2 || Sc.pb, Rc.pb * 0.95);
var Zc = Math.min(Yc * 0.85, Math.max(4, 0.55 * Tc.de));
var _c = [[Rc.pb * 0.95, 0], [Rc.pb * 0.95, Wc], [-Xc + 0.6, Wc], [-Xc, Wc - 0.6], [-Xc, Vc], [-Xc + Zc, Vc], [-Xc + Zc, 0]];
_c = _c.map(function ($c) { return [Pc - $c[0], $c[1]]; });
A(Uc, v(s(Nc), Oc), ia(_c), ka(Qc, Tc.de), false);
return { partes: [ja(Uc)], recuo: (Pc + Xc - Yc) * j, cotas: Sc, aConferir: true };
}
var lb = { ligada: true };
var mb = { m: {}, n: 0, t: 0 };
function nb(Kc, Lc, Mc) {
var Nc = Date.now(), Oc = null; if (Nc - mb.t > 60000 || mb.n > 5000) { mb.m = {}; mb.n = 0; } mb.t = Nc;
try {
var Pc = {}; (Kc || []).forEach(function (Sc) { (Sc.ramos || []).forEach(function (Tc) { var Uc = Tc !== null && typeof Tc === "object" ? Tc.trecho : Tc; if (Uc != null && Lc && Lc[Uc] && !Pc[Uc]) Pc[Uc] = Lc[Uc]; }); });
Oc = JSON.stringify([Kc, Pc, Mc || null, pa.ligado]);
} catch (Sc) { return pb(Kc, Lc, Mc); }
var Qc = mb.m[Oc]; if (Qc !== undefined) return Qc.r;
var Rc = ob(Kc, Lc, Mc); mb.m[Oc] = { r: Rc }; mb.n++; return Rc;
}
function ob(Kc, Lc, Mc) {
var Nc, Oc = xa; xa = true;
try { Nc = pb(Kc, Lc, Mc); } finally { xa = Oc; }
if (Nc) Nc.pecas = Nc.pecas.map(function (Pc) { return { id: Pc.id, aConferir: Pc.aConferir, cotas: Pc.cotas }; });
return Nc;
}
function pb(Kc, Lc, Mc) {
Mc = Mc || {};
if (!Kc || !Kc.length) return null;
var Nc = Kc[0], Oc = [Nc.x, Nc.y, Nc.z], Pc = [];
Kc.forEach(function (_c) { (_c.ramos || []).forEach(function ($c) { if (Pc.indexOf($c) < 0) Pc.push($c); }); });
var Qc = Ia(Oc, Pc, Lc, Mc.tol), Rc = { pecas: [], recuos: {}, bolsas: {}, recuosPorta: {} };
var Sc = Kc.filter(function (_c) { return _c.tipo !== "reducao" && !_c.juntaDe; })[0], Tc = Kc.filter(function (_c) { return _c.tipo === "reducao"; });
var Uc = Kc.filter(function (_c) { return _c.juntaDe != null; }), Vc = null;
function Wc(_c) { var $c = _c.trecho + ":" + _c.lado; Rc.recuos[$c] = Math.max(Rc.recuos[$c] || 0, _c.recuo); if (_c.z != null) { Rc.faces = Rc.faces || {}; Rc.faces[$c] = Math.max(Rc.faces[$c] || 0, _c.z); } if (_c.bolsaAtras != null) Rc.bolsas[$c] = _c.bolsaAtras; if (_c.desloc) { Rc.deslocs = Rc.deslocs || {}; Rc.deslocs[$c] = _c.desloc; } }
var Xc = {}; Object.keys(Mc).forEach(function (_c) { Xc[_c] = Mc[_c]; }); Xc.trechos = Lc;
if (Sc) {
var Yc = Fa(Sc, Qc, Xc);
if (!Yc) return null;
Vc = Yc;
Rc.pecas.push({ id: Sc.id, partes: Yc.partes.filter(function (_c) { return _c.luvaEixo == null; }), aConferir: Yc.aConferir, cotas: Yc.cotas });
Yc.portas.forEach(function (_c) {
var $c = Qc.filter(function (gd) { return gd.trecho === _c.trecho && gd.lado === _c.lado; })[0];
var ad = Tc.filter(function (gd) { return $c && $c.dn < Sc.dn - 0.5 && Math.abs(gd.dn2 - $c.dn) < 0.5; })[0];
var bd = _c.ponta != null ? Uc.filter(function (gd) { return String(gd.juntaDe) === String(_c.trecho); })[0] : null;
var cd = Qc.indexOf($c), dd = Yc.partes.filter(function (gd) { return gd.luvaEixo != null && gd.luvaEixo === cd; });
if (bd) {
var ed = dd.length ? { partes: bd.invertida && !xa ? qb(dd, Oc, _c.dir) : dd, recuo: _c.recuo, cotas: Q(Sc.material, "luva", $c ? $c.dn : Sc.dn), aConferir: false }
: (_c.produto && cb(Sc.material, $c ? $c.dn : Sc.dn, Oc, _c.dir, _c.z / j, Mc.lod)) || rb(Sc.material, $c ? $c.dn : Sc.dn, Oc, _c.dir, _c.z / j, !!bd.invertida, Mc.lod);
Rc.pecas.push({ id: bd.id, partes: ed.partes, aConferir: ed.aConferir, cotas: ed.cotas });
Wc({ trecho: _c.trecho, lado: _c.lado, recuo: ed.recuo, z: Math.max(i(_c.z, 0), ed.recuo) });
} else if (ad && !(Sc.tipo === "te_reducao" && _c.ramal)) {
var fd = kb(Sc.material, Sc.dn, $c.dn, Oc, _c.dir, _c.z / j, Mc.lod);
Rc.pecas.push({ id: ad.id, partes: fd.partes, aConferir: true, cotas: fd.cotas });
Wc({ trecho: _c.trecho, lado: _c.lado, recuo: fd.recuo, z: Math.max(i(_c.z, 0), fd.recuo) });
} else { Rc.recuosPorta[_c.trecho + ":" + _c.lado] = _c.recuo; Wc(_c); }
});
Uc.forEach(function (_c) {
if (Rc.pecas.some(function (dd) { return dd.id === _c.id; })) return;
var $c = Yc.portas.filter(function (dd) { return String(dd.trecho) === String(_c.juntaDe); })[0]; if (!$c) return;
if ($c.ponta == null) Rc.recuosPorta[$c.trecho + ":" + $c.lado] = $c.recuo;
var ad = Qc.filter(function (dd) { return dd.trecho === $c.trecho && dd.lado === $c.lado; })[0], bd = ad ? ad.dn : Sc.dn;
var cd = rb(Sc.material, bd, Oc, $c.dir, $c.z / j, !!_c.invertida, Mc.lod);
Rc.pecas.push({ id: _c.id, partes: cd.partes, aConferir: true, cotas: cd.cotas });
Wc({ trecho: $c.trecho, lado: $c.lado, recuo: cd.recuo, z: Math.max(i($c.z, 0), cd.recuo) });
});
} else if (Tc.length) {
var Zc = Fa(Tc[0], Qc, Xc); if (!Zc) return null;
Rc.pecas.push({ id: Tc[0].id, partes: Zc.partes, aConferir: Zc.aConferir, cotas: Zc.cotas });
Zc.portas.forEach(function (_c) {
var $c = _c.ponta ? Uc.filter(function (bd) { return String(bd.juntaDe) === String(_c.trecho); })[0] : null;
if ($c) { var ad = rb(Tc[0].material, _c.dn, Oc, _c.dir, _c.z / j, !!$c.invertida, Mc.lod); Rc.pecas.push({ id: $c.id, partes: ad.partes, aConferir: ad.aConferir, cotas: ad.cotas }); Wc({ trecho: _c.trecho, lado: _c.lado, recuo: ad.recuo }); }
else Wc(_c);
});
}
Rc.semPeca = [];
Kc.forEach(function (_c) {
if (_c.soQto || _c.juntaDe != null || Rc.pecas.some(function (ed) { return ed.id === _c.id; })) return;
if (!lb.ligada) { Rc.semPeca.push(_c.id); return; }
var $c = null;
try {
if (_c.tipo === "reducao") {
var ad = Sc ? Qc.filter(function (ed) { return ed.dn < Sc.dn - 0.5 && Math.abs((_c.dn2 || ed.dn) - ed.dn) < 0.5; })[0] : null;
if (ad) {
var bd = Vc && Vc.portas && Vc.portas.length ? Vc.portas[0].z / j : Q(Sc.material, "luva", Sc.dn).pb;
var cd = kb(Sc.material, Sc.dn, ad.dn, Oc, ad.dir, bd, Mc.lod);
$c = { id: _c.id, partes: cd.partes, aConferir: true, cotas: cd.cotas };
if (!ad.passante) Wc({ trecho: ad.trecho, lado: ad.lado, recuo: cd.recuo, z: Math.max(0, cd.recuo) });
}
} else if (_c.tipo !== "luva") {
var dd = Fa(_c, Qc, Xc);
if (dd && dd.partes && dd.partes.length) { $c = { id: _c.id, partes: dd.partes, aConferir: true, cotas: dd.cotas }; dd.portas.forEach(function (ed) { Wc(ed); }); }
}
} catch (ed) { $c = null; }
if ($c) Rc.pecas.push($c); else Rc.semPeca.push(_c.id);
});
return Rc;
}
function qb(Kc, Lc, Mc) {
var Nc = Infinity, Oc = -Infinity, Pc = s(Lc);
Kc.forEach(function (Rc) { var Sc = Rc.malha.pos; for (var Tc = 0; Tc < Sc.length; Tc += 3) { var Uc = (Sc[Tc] - Pc[0]) * Mc[0] + (Sc[Tc + 1] - Pc[1]) * Mc[1] + (Sc[Tc + 2] - Pc[2]) * Mc[2]; if (Uc < Nc) Nc = Uc; if (Uc > Oc) Oc = Uc; } });
var Qc = (Nc + Oc) / 2;
return Kc.map(function (Rc) {
var Sc = Rc.malha.pos, Tc = new Array(Sc.length), Uc = Rc.malha.idx, Vc = new Array(Uc.length);
for (var Wc = 0; Wc < Sc.length; Wc += 3) { var Xc = (Sc[Wc] - Pc[0]) * Mc[0] + (Sc[Wc + 1] - Pc[1]) * Mc[1] + (Sc[Wc + 2] - Pc[2]) * Mc[2], Yc = 2 * (Xc - Qc); Tc[Wc] = Sc[Wc] - Yc * Mc[0]; Tc[Wc + 1] = Sc[Wc + 1] - Yc * Mc[1]; Tc[Wc + 2] = Sc[Wc + 2] - Yc * Mc[2]; }
for (var Zc = 0; Zc < Uc.length; Zc += 3) { Vc[Zc] = Uc[Zc]; Vc[Zc + 1] = Uc[Zc + 2]; Vc[Zc + 2] = Uc[Zc + 1]; }
var _c = Rc.malha.nrm, $c = _c ? new Array(_c.length) : null;
if (_c) for (var ad = 0; ad < _c.length; ad += 3) { var bd = _c[ad] * Mc[0] + _c[ad + 1] * Mc[1] + _c[ad + 2] * Mc[2]; $c[ad] = _c[ad] - 2 * bd * Mc[0]; $c[ad + 1] = _c[ad + 1] - 2 * bd * Mc[1]; $c[ad + 2] = _c[ad + 2] - 2 * bd * Mc[2]; }
var cd = {}; Object.keys(Rc.malha).forEach(function (ed) { cd[ed] = Rc.malha[ed]; }); cd.pos = Tc; cd.idx = Vc; if ($c) cd.nrm = $c;
var dd = {}; Object.keys(Rc).forEach(function (ed) { dd[ed] = Rc[ed]; }); dd.malha = cd; return dd;
});
}
function rb(Kc, Lc, Mc, Nc, Oc, Pc, Qc) {
var Rc = Q(Kc, "luva", Lc), Sc = Rc.junta, Tc = new u(), Uc = new u();
var Vc = { material: Kc, dn: Lc, de: Rc.de, od: Rc.od, pb: Rc.pb, e: Rc.e, junta: Sc }, Wc = { material: Kc, dn: Lc, lisa: i(Rc.pb2, 0) > 0 && Math.abs(Rc.pb2 - Rc.pb) > 0.5, de: Rc.de, od: Rc.od, pb: Rc.pb2 || Rc.pb, e: Rc.e, junta: Sc };
var Xc = Pc ? Wc : Vc, Yc = Pc ? Vc : Wc, Zc = Math.max(Rc.L, Xc.pb + Yc.pb + 2);
var _c = Oc - Xc.pb, $c = ka(Qc, Rc.de), ad = v(l(s(Mc), n(Nc, _c * j)), Nc);
A(Tc, ad, ia(ea(Zc, Xc, Yc, ha(Rc))), $c, false);
da(Uc, ad, 0, +1, Xc, $c); da(Uc, ad, Zc, -1, Yc, $c);
var bd = [ja(Tc)]; if (Uc.idx.length) bd.push(ja(Uc, "anel"));
return { partes: bd, recuo: (_c + Zc - Yc.pb) * j, faceMontante: _c * j, faceJusante: (_c + Zc) * j, bolsaMontante: Xc.pb, bolsaJusante: Yc.pb, cotas: Rc, aConferir: !!Rc.aConferir };
}
function sb(Kc, Lc, Mc) {
if (fb(Kc, Lc)) return false;
Lc = eb(Lc);
if (H[Kc] !== "anel") return false;
if (Lc === "reducao") { var Nc = Kc === "pvc_esgoto" || (Kc === "pvc_serie_r" && String(Mc) === "100") ? d() : null; return !!(Nc && Nc.reducao && Object.keys(Nc.reducao).some(function (Oc) { return Oc.split("x")[0] === String(Mc); })); }
try { return Q(Kc, Lc, Mc).ponta != null; } catch (Oc) { return false; }
}
function tb(Kc) {
var Lc = (c().pecas || {})[Kc.peca] || {}, Mc = Lc[String(Kc.dn)], Nc = { aConf: false, fontes: [] };
if (Mc) { Nc.alt = Mc.alt; Nc.diam = Mc.diam; Nc.topo = Mc.topo || null; Nc.dnS = Mc.dnSaida; Nc.dnE = Mc.dnEntrada || Mc.dnSaida; Nc.nE = Mc.entradas || 0; Nc.hS = Mc.hSaida || null; Nc.fontes.push(J(Mc.f, Mc.pag)); if (Mc.interpretacao) Nc.aConf = true; }
else {
var Oc = String(Kc.dn || "").split("x").map(Number); if (!(Oc[0] > 0)) return null;
Nc.diam = Oc[0]; Nc.alt = Oc.length > 2 ? Oc[1] : 100; Nc.dnS = Oc[Oc.length - 1]; Nc.dnE = 40; Nc.nE = Kc.peca === "caixa_sifonada" ? 3 : 0; Nc.aConf = true;
}
return Nc;
}
var ub = 5;
var vb = 12;
function wb(Kc, Lc) {
var Mc = tb(Kc); if (!Mc) return null;
var Nc = i(Kc.y, 0), Oc = Mc.alt, Pc = Nc - Oc * j, Qc = Pc, Rc = null;
var Sc = Q("pvc_esgoto", "luva", Mc.dnS), Tc = Sc && Sc.od ? Sc.od : Mc.dnS;
(Lc || []).forEach(function (Wc) {
var Xc = s(Wc.dir), Yc = s(Wc.ponto), Zc;
if (Math.abs(Xc[1]) > 0.9) { if (Xc[1] < 0) Zc = Yc[1]; else return; }
else {
var _c = Mc.hS != null ? Mc.hS : Tc / 2 + 2;
if ((Yc[1] - Pc) / j >= _c - ub) return;
Zc = Yc[1] - _c * j;
}
if (Zc < Qc - 1e-6) { Qc = Zc; Rc = Wc.trecho; }
});
var Uc = Math.max(0, i(Kc.rebaixo, 0)); if (Uc > 0 && Pc - Uc < Qc - 1e-6) { Qc = Pc - Uc; Rc = Rc || "rebaixo"; }
var Vc = Math.max(0, Pc - Qc);
return { top: Nc, base: Qc, baseCatalogo: Pc, desce: Vc, prolongador: Vc > 1e-4 ? Vc : 0, porTrecho: Rc, cotas: Mc, diam: Mc.diam };
}
function xb(Kc, Lc, Mc) {
Mc = Mc || {};
var Nc = tb(Kc); if (!Nc) return null;
var Oc = Nc.aConf, Pc = Nc.fontes, Qc = Nc.alt, Rc = Nc.diam, Sc = Nc.topo, Tc = Nc.dnS, Uc = Nc.dnE, Vc = Nc.nE, Wc = Nc.hS;
if (Mc.bocasFicha && Mc.bocasFicha.length && Mc.diam > 0) Rc = Mc.diam;
var Xc = "pvc_esgoto", Yc = Mc.lod === "longe" ? 12 : 24, Zc = [i(Kc.x, 0), i(Kc.y, 0), i(Kc.z, 0)], _c = [0, 1, 0];
var $c = new u(), ad = new u(), bd = new u(), cd = new u(), dd = new u(), ed = new u(), fd = Qc, gd = Rc / 2, hd = Math.max(gd + 4, (Sc || Rc) / 2 + 2), id = vb;
var jd = Mc.semDescer ? null : wb(Kc, Lc), kd = jd ? jd.desce : 0;
var ld = m(Zc, [0, fd * j + kd, 0]);
var md = m(Zc, [0, fd * j, 0]);
var nd = Kc.peca === "caixa_sifonada", od = i(Kc.rotY, 0), pd = [Math.cos(od), 0, -Math.sin(od)], qd = [Math.sin(od), 0, Math.cos(od)];
var rd = nd ? gd * 0.94 : gd * 0.78;
if (nd && Rc >= 240) {
A($c, v(ld, _c), ia([[0, 0], [0, rd], [4, gd * 0.97], [fd - id, gd], [fd - id, 0]]), Yc, false);
A($c, v(md, _c), ia([[fd - id, 0], [fd - id, gd + 3], [fd - 2, gd + 3], [fd, gd + 1], [fd, 0]]), Math.max(Yc, Mc.lod === "longe" ? Yc : 32), false);
} else if (nd) {
A($c, v(ld, _c), ia([[0, 0], [0, rd], [4, gd * 0.97], [fd - id, gd], [fd - id, 0]]), Yc, false);
var sd = hd;
yb($c, l(md, [0, (fd - id / 2 - 0.75) * j, 0]), [pd, _c, qd], [sd * j, (id / 2 - 0.75) * j, sd * j]);
zb(bd, dd, l(md, [0, (fd - 1.5) * j, 0]), pd, qd, sd - 7, null, Mc.lod);
} else {
A($c, v(ld, _c), ia([[0, 0], [0, rd], [4, rd + (gd - rd) * 4 / Math.max(8, fd - id)], [fd - id, gd]].concat(kd > 0 ? [[fd - id, 0]] : [[fd - id, hd], [fd - 1, hd], [fd, hd - 1], [fd, hd - 7], [fd - 5, hd - 7], [fd - 5, 0]])), Yc, false);
if (kd > 0) A($c, v(md, _c), ia([[fd - id, gd], [fd - id, hd], [fd - 1, hd], [fd, hd - 1], [fd, hd - 7], [fd - 5, hd - 7], [fd - 5, gd * 0.9]]), Yc, false);
zb(bd, dd, l(md, [0, (fd - 5) * j, 0]), pd, qd, hd - 7.5, hd - 7.5, Mc.lod);
}
if (kd > 0) {
var td = 2, ud = (fd - id) * j;
A(ed, v(l(ld, [0, ud, 0]), _c), ia([[0, gd - td], [0, gd + 0.5], [kd / j, gd + 0.5], [kd / j, gd - td]]), Yc, true);
}
var vd = [], wd = [], xd = [];
var yd = (Lc || []).map(function (Pd) { return Pd; });
var zd = Q(Xc, "luva", Tc), Ad = Q(Xc, "luva", Uc);
function Bd(Pd, Qd, Rd, Sd, Td, Ud, Vd) {
var Wd = r([Pd[0], 0, Pd[2]]); if (q(Wd) < 0.5) return null;
var Xd = Ud ? Qd : Math.max(Rd.od / 2 + 2, Math.min(fd - id - Rd.od / 2 - (Sd ? 2 : 0), Qd));
var Yd = l(ld, [0, Xd * j, 0]), Zd = gd + Rd.pb + 8;
if (Td) Yd = [Td[0] - Wd[0] * gd * j, Yd[1], Td[1] - Wd[2] * gd * j];
var _d = [[0, 0], [0, ha(Rd)], [Zd - Rd.pb - fa(Rd), ha(Rd)]], $d = [];
if (Sd) { var ae = Rd.de / 2 + Math.max(1.2, Rd.e), be = Rd.de / 2 - Math.max(0.6, Rd.e * 0.5), ce = gd + Math.max(10, 0.4 * Rd.de); Zd = ce;
_d = [[ce - 9, 0], [ce - 9, be], [ce, be], [ce, ae + 0.9], [ce - 1.6, ae + 0.9], [ce - 2.2, ae], [gd * 0.5, ae], [gd * 0.5, 0]].reverse();
if (Vd && ce - 10 > gd) _d = [[ce - 9, 0], [ce - 9, be], [ce, be], [ce, ae + 3.2], [ce - 7, ae + 3.2], [ce - 8.5, ae], [gd * 0.5, ae], [gd * 0.5, 0]].reverse(); }
else { ga($d, Zd, -1, Rd); $d.reverse(); _d = _d.concat($d); }
var de = v(Yd, Wd);
A(ad, de, ia(_d), Mc.lod === "longe" ? 8 : 24, false);
if (!Sd) da(cd, de, Zd, -1, Rd, 14);
return { face: Zd, y: Xd, dir: Wd };
}
yd.forEach(function (Pd, Qd) {
var Rd = s(Pd.dir), Sd = Math.abs(Rd[1]) > 0.9, Td = Pd.dn >= Tc - 0.5 && !wd.some(function (Xd) { return Xd === "s"; }) && (Pd.saida || Qd === 0 && yd.length === 1) ? zd : (Math.abs(Pd.dn - Tc) < 0.5 ? zd : Ad);
if (Sd) {
if (Rd[1] < 0) { A(ad, v(ld, [0, -1, 0]), ia([[0, 0], [0, ha(Td)], [Td.pb, ha(Td)]].concat((function () { var Xd = []; ga(Xd, Td.pb + 8, -1, Td); Xd.reverse(); return Xd; })())), Math.max(10, Yc - 8), false); vd.push({ trecho: Pd.trecho, lado: Pd.lado, recuoAbs: l(ld, [0, -(8) * j, 0]) }); }
return;
}
var Ud = s(Pd.ponto), Vd = (Ud[1] - ld[1]) / j;
var Wd = Bd(Rd, Vd, Td, false); if (!Wd) return;
xd.push({ trecho: Pd.trecho, yTubo: Ud[1], yBoca: Math.round((ld[1] + Wd.y * j) * 10000) / 10000 });
wd.push(Td === zd ? "s" : "e");
vd.push({ trecho: Pd.trecho, lado: Pd.lado, raio: (Wd.face - Td.pb) * j, centro: Zc });
});
var Cd = Math.max(0, Vc - wd.filter(function (Pd) { return Pd === "e"; }).length);
var Dd = wd.indexOf("s") >= 0 || (yd.some(function (Pd) { return s(Pd.dir)[1] < -0.9; }));
var Ed = [], Fd = 0, Gd = yd.filter(function (Pd) { return Math.abs(s(Pd.dir)[1]) < 0.9; })[0];
if (Gd) Fd = Math.atan2(s(Gd.dir)[2], s(Gd.dir)[0]);
for (var Hd = 0; Hd < Cd; Hd++) Ed.push(Fd + 2 * Math.PI * (Hd + 1) / (Cd + 1));
var Id = Mc.bocasFicha && Mc.bocasFicha.some(function (Pd) { return Pd.papel === "entrada"; }), Jd = Mc.bocasFicha && Mc.bocasFicha.some(function (Pd) { return Pd.papel === "saida"; });
if (Mc.bocasFicha) Mc.bocasFicha.forEach(function (Pd) {
var Qd; try { Qd = Q(Xc, "luva", Pd.dn > 0 ? Pd.dn : Uc); } catch (Rd) { Qd = null; }
Bd(s(Pd.dir), (i(Kc.y, 0) + Pd.pos[1] - ld[1]) / j, Qd || Ad, true, [Zc[0] + Pd.pos[0], Zc[2] + Pd.pos[2]], true, Pd.papel === "saida");
});
if (Mc.entradasFicha && Mc.entradasFicha.length) { if (!Id) Mc.entradasFicha.forEach(function (Pd) { Bd(s(Pd.dir), (i(Kc.y, 0) + Pd.y - ld[1]) / j, Ad, true); }); }
else if (!Id) Ed.forEach(function (Pd) { Bd([Math.cos(Pd), 0, Math.sin(Pd)], fd - id - Ad.od / 2 - 6, Ad, true); });
if (!Dd && Kc.peca === "caixa_sifonada" && !Jd) Bd([1, 0, 0], Wc || fd * 0.5, zd, true, null, false, true);
if (Wc == null) Oc = true;
var Kd = [ja($c), ja(ad), ja(bd, "grelha")]; if (cd.idx.length) Kd.push(ja(cd, "anel"));
if (nd) {
var Ld = new u(), Md = fd - id - 2, Nd = Wc != null ? Math.max(fd * 0.12, (Wc - Tc / 2) * 0.6) : fd * 0.25, Od = gd * 0.55;
A(Ld, v(l(ld, [0, Nd * j, 0]), _c), ia([[0, Od - 1.6], [0, Od], [Md - Nd, Od], [Md - Nd, Od - 1.6]]), Yc, true);
A(Ld, v(l(ld, [0, (Md - 2) * j, 0]), _c), ia([[0, Od], [0, gd * 0.92], [2, gd * 0.92], [2, Od]]), Yc, true);
Kd.push(ja(Ld, "sifao"));
}
if (dd.idx.length) Kd.push(ja(dd, "fenda"));
if (ed.idx.length) Kd.push(ja(ed, "prolongador"));
return { partes: Kd, portas: vd, aConferir: Oc, fontes: Pc, cotas: { alt: Qc, diam: Rc, dnSaida: Tc, dnEntrada: Uc, entradas: Vc, hSaida: Wc }, corpo: jd, bocas: xd };
}
function yb(Kc, Lc, Mc, Nc) {
Kc.abrir();
for (var Oc = 0; Oc < 3; Oc++) for (var Pc = -1; Pc <= 1; Pc += 2) {
var Qc = (Oc + 1) % 3, Rc = (Oc + 2) % 3, Sc = n(Mc[Oc], Pc), Tc = l(Lc, n(Sc, Nc[Oc])), Uc = [];
[[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (Vc) { Uc.push(Kc.v(l(l(Tc, n(Mc[Qc], Vc[0] * Nc[Qc])), n(Mc[Rc], Vc[1] * Nc[Rc])), Sc)); });
if (Pc > 0) { Kc.t(Uc[0], Uc[1], Uc[2]); Kc.t(Uc[0], Uc[2], Uc[3]); } else { Kc.t(Uc[0], Uc[2], Uc[1]); Kc.t(Uc[0], Uc[3], Uc[2]); }
}
Kc.fechar();
}
function zb(Kc, Lc, Mc, Nc, Oc, Pc, Qc, Rc) {
var Sc = [0, 1, 0], Tc = Rc === "longe" ? 5 : 9, Uc = 2 * Pc / (Tc + 0.6), Vc = Math.max(1.4, Uc * 0.24), Wc = Uc * 0.26;
if (Qc != null) A(Kc, v(Mc, Sc), ia([[0, 0], [0, Qc], [1.2, Qc], [1.2, 0]]), Rc === "longe" ? 12 : 32, false);
else yb(Kc, l(Mc, [0, 0.6 * j, 0]), [Nc, Sc, Oc], [Pc * j, 0.6 * j, Pc * j]);
var Xc = Rc === "longe" ? 4 : 8;
for (var Yc = 0; Yc < Tc; Yc++) {
var Zc = -Pc + Uc * (0.8 + Yc), _c = Qc != null ? Math.sqrt(Math.max(0, Qc * Qc - Zc * Zc)) - 4 : Pc - 4;
if (_c < 4) continue;
var $c = [];
for (var ad = 0; ad <= Xc; ad++) { var bd = -1 + 2 * ad / Xc; $c.push([Zc + Wc * Math.sin(Math.PI * bd * 0.85) + 0.25 * Uc * bd, bd * _c * 0.86]); }
for (var cd = 0; cd < Xc; cd++) {
var dd = $c[cd], ed = $c[cd + 1], fd = ed[0] - dd[0], gd = ed[1] - dd[1], hd = Math.sqrt(fd * fd + gd * gd); if (hd < 0.2) continue;
var id = r(l(n(Nc, fd / hd), n(Oc, gd / hd))), jd = r(p(id, Sc)), kd = l(l(Mc, n(Nc, (dd[0] + ed[0]) / 2 * j)), n(Oc, (dd[1] + ed[1]) / 2 * j));
yb(Lc, l(kd, [0, 1.35 * j, 0]), [id, Sc, jd], [(hd / 2 + Vc * 0.3) * j, 0.18 * j, Vc / 2 * j]);
}
}
}
function Ab(Kc, Lc, Mc) {
var Nc = Lc - 2.2, Oc = Lc - 4.6, Pc = [[Oc, 0], [Oc, Kc], [Nc, Kc]];
for (var Qc = Mc; Qc >= 1; Qc--) {
var Rc = Kc * Qc / Mc, Sc = Kc * (Qc - 0.45) / Mc;
if (Qc < Mc) Pc.push([Nc, Rc]);
Pc.push([Nc - 1.2, Rc - 0.4], [Nc - 1.2, Sc + 0.4], [Nc, Sc]);
}
Pc.push([Nc, 0]);
return Pc;
}
function Bb(Kc) {
var Lc = Kc.map(function ($c, ad) { return ad; }), Mc = [], Nc = 0;
function Oc($c, ad, bd) { return (ad[0] - $c[0]) * (bd[1] - $c[1]) - (ad[1] - $c[1]) * (bd[0] - $c[0]); }
function Pc($c, ad, bd, cd) { return Oc(ad, bd, $c) >= 0 && Oc(bd, cd, $c) >= 0 && Oc(cd, ad, $c) >= 0; }
while (Lc.length > 3 && Nc++ < 20000) {
var Qc = false;
for (var Rc = 0; Rc < Lc.length; Rc++) {
var Sc = Lc[(Rc + Lc.length - 1) % Lc.length], Tc = Lc[Rc], Uc = Lc[(Rc + 1) % Lc.length], Vc = Kc[Sc], Wc = Kc[Tc], Xc = Kc[Uc];
if (Oc(Vc, Wc, Xc) <= 1e-12) continue;
var Yc = true; for (var Zc = 0; Zc < Lc.length && Yc; Zc++) { var _c = Lc[Zc]; if (_c !== Sc && _c !== Tc && _c !== Uc && Pc(Kc[_c], Vc, Wc, Xc)) Yc = false; }
if (!Yc) continue;
Mc.push([Sc, Tc, Uc]); Lc.splice(Rc, 1); Qc = true; break;
}
if (!Qc) break;
}
if (Lc.length === 3) Mc.push([Lc[0], Lc[1], Lc[2]]);
return Mc;
}
function Cb(Kc, Lc, Mc, Nc, Oc) {
var Pc = Lc.length; if (Pc < 3) return;
var Qc = Bb(Nc), Rc = Oc || Lc.map(function (bd) { return l(bd, Mc); });
var Sc = r(Mc), Tc = n(Sc, -1);
Kc.abrir();
Qc.forEach(function (bd) {
var cd = Kc.v(Lc[bd[0]], Tc), dd = Kc.v(Lc[bd[1]], Tc), ed = Kc.v(Lc[bd[2]], Tc); Kc.t(cd, ed, dd);
var fd = Kc.v(Rc[bd[0]], Sc), gd = Kc.v(Rc[bd[1]], Sc), hd = Kc.v(Rc[bd[2]], Sc); Kc.t(fd, gd, hd);
});
for (var Uc = 0; Uc < Pc; Uc++) {
var Vc = (Uc + 1) % Pc, Wc = Lc[Uc], Xc = Lc[Vc], Yc = r(p(m(Xc, Wc), Sc));
var Zc = Kc.v(Wc, Yc), _c = Kc.v(Xc, Yc), $c = Kc.v(Rc[Vc], Yc), ad = Kc.v(Rc[Uc], Yc);
Kc.t(Zc, _c, $c); Kc.t(Zc, $c, ad);
}
Kc.fechar();
}
function Db(Kc, Lc, Mc, Nc, Oc) {
var Pc = d(), Qc = Pc && Pc.registros && Pc.registros[Kc.acessorio + ":" + Kc.variante], Rc = Qc && Qc[String(Kc.dn)];
if (!Rc && Pc && Pc.registros && Kc.acessorio === "registro_pressao" && Kc.variante === "bruto" && !/^(aco|inox|cobre)/.test(Kc.material || "")) {
var Sc = (Pc.registros["registro_pressao:acabamento"] || {})[String(Kc.dn)], Tc = (Pc.registros["registro_gaveta:bruto"] || {})[String(Kc.dn)];
var Uc = (((c().pecas || {}).registro || {}).registro_pressao || {})[String(Kc.dn)];
if (Sc && Tc && Uc && Uc.altura && Uc.corpo && Tc.castelo && Tc.castelo.ext && Sc.castelo && Sc.castelo.ext) {
var Vc = Tc.castelo.ext, Wc = Vc[0][0], Xc = Vc[Vc.length - 1][0], Yc = Sc.castelo.ext[0][0], Zc = Uc.altura - Uc.corpo / 2, _c = (Zc - Yc) / (Xc - Wc);
Rc = {}; Object.keys(Sc).forEach(function (Id) { Rc[Id] = Sc[Id]; });
Rc.castelo = { xc: Sc.castelo.xc, zc: Sc.castelo.zc, ext: Vc.map(function (Id) { return [Math.round((Yc + (Id[0] - Wc) * _c) * 100) / 100, Id[1]]; }), hex: [] };
Rc.tipo = (Sc.tipo || "") + " — base sem acabamento"; Rc.baseDe = "castelo da base medida (" + Tc.familia + ") no topo da ficha Deca de pressão (" + Uc.altura + " mm)";
}
}
if (!Rc) return null;
var $c = p(Nc, Oc), ad = Lc.lod === "longe" ? 10 : 32, bd = Rc.conectores.length >= 2 ? (Rc.conectores[0].x + Rc.conectores[1].x) / 2 : 0;
function cd(Id, Jd, Kd) { return l(Mc, l(n(Nc, (Id - bd) * j), l(n(Oc, Jd * j), n($c, Kd * j)))); }
var dd = new u(), ed = new u(), fd = new u();
function gd(Id, Jd, Kd, Ld) {
if (!Jd || Jd.length < 2) return;
var Md = Jd[0][0], Nd = Jd[Jd.length - 1][0] - Md, Od = [[0, 0]].concat(Jd.map(function (Pd) { return [Pd[0] - Md, Pd[1]]; })).concat([[Nd, 0]]);
A(Id, v(Kd(Md), Ld), ia(Od), ad, false);
}
function hd(Id, Jd, Kd, Ld, Md, Nd) {
(Jd || []).forEach(function (Od) {
var Pd = Od.fase * Math.PI / 180, Qd = [], Rd = [];
for (var Sd = 0; Sd < 6; Sd++) { var Td = Pd + Sd * Math.PI / 3, Ud = Math.cos(Td) * Od.rc, Vd = Math.sin(Td) * Od.rc; Rd.push([Ud, Vd]); Qd.push(l(Kd(Od.s0), l(n(Ld, Ud * j), n(Md, Vd * j)))); }
if (o(p(Ld, Md), Nd) < 0) { Qd.reverse(); Rd.reverse(); }
Cb(Id, Qd, n(Nd, (Od.s1 - Od.s0) * j), Rd);
});
}
var id = function (Id) { return cd(Id, 0, 0); };
gd(dd, Rc.corpo.ext, id, Nc); hd(dd, Rc.corpo.hex, id, Oc, $c, Nc);
var jd = Rc.castelo || {}, kd = function (Id) { return cd(jd.xc || 0, Id, jd.zc || 0); };
var ld = /acabamento/.test(Kc.variante) ? ed : dd;
var md = jd.ext, nd = null;
if (/acabamento/.test(Kc.variante) && jd.ext && jd.ext.length > 4) {
var od = -1; for (var pd = 1; pd < jd.ext.length; pd++) if (jd.ext[pd][1] > jd.ext[pd - 1][1] + 4 && jd.ext[pd][0] > (jd.ext[0][0] + jd.ext[jd.ext.length - 1][0]) / 2) { od = pd; break; }
if (od > 0) { nd = { s0: jd.ext[od][0], s1: jd.ext[jd.ext.length - 1][0], r: Math.max(jd.ext[od][1], 16) }; md = jd.ext.slice(0, od).concat([[jd.ext[od][0], jd.ext[od - 1][1] * 0.6]]); }
}
gd(ld, md, kd, Oc); hd(ld, jd.hex, kd, $c, Nc, Oc);
var qd = new u();
if (nd) {
var rd = nd.s0, sd = nd.s1, td = sd - rd, ud = Math.max(nd.r * 0.62, 11), vd = Math.max(nd.r * 1.55, 30), wd = 5.5;
A(ed, v(kd(rd), Oc), ia([[0, 0], [0, ud * 0.8], [td * 0.15, ud], [td * 0.78, ud], [td * 0.9, ud * 0.86], [td * 0.9, 0]]), ad, false);
var xd = $c, yd = Nc;
[0, 1, 2, 3].forEach(function (Id) {
var Jd = Math.PI / 4 + Id * Math.PI / 2, Kd = l(n(xd, Math.cos(Jd)), n(yd, Math.sin(Jd))), Ld = kd(rd + td * 0.5);
A(ed, v(Ld, Kd), ia([[0, 0], [0, wd], [vd * 0.82, wd * 1.15], [vd * 0.93, wd * 1.05], [vd, wd * 0.55], [vd, 0]]), Lc.lod === "longe" ? 8 : 14, false);
});
A(qd, v(kd(rd + td * 0.9), Oc), ia([[0, 0], [0, ud * 0.7], [td * 0.06, ud * 0.66], [td * 0.1, ud * 0.4], [td * 0.1, 0]]), ad, false);
}
(nd ? [] : (Rc.placas || [])).forEach(function (Id) {
if (!Id.contorno || Id.contorno.length < 3) return;
var Jd = Id.eixo, Kd = [Nc, Oc, $c], Ld = (Jd + 1) % 3, Md = (Jd + 2) % 3, Nd = Id.contorno.map(function (Vd) { return [Vd[0], Vd[1]]; });
var Od = 0; for (var Pd = 0; Pd < Nd.length; Pd++) { var Qd = (Pd + 1) % Nd.length; Od += Nd[Pd][0] * Nd[Qd][1] - Nd[Qd][0] * Nd[Pd][1]; }
if (Od < 0) Nd.reverse();
var Rd = Id.contorno.map(function (Vd) { return Vd; }); if (Od < 0) Rd.reverse();
var Sd = function (Vd, Wd) { var Xd = [0, 0, 0]; Xd[Jd] = Vd.length > 3 ? Vd[Wd ? 3 : 2] : (Wd ? Id.e1 : Id.e0); Xd[Ld] = Vd[0]; Xd[Md] = Vd[1]; return cd(Xd[0], Xd[1], Xd[2]); };
var Td = Rd.map(function (Vd) { return Sd(Vd, 0); }), Ud = Rd.map(function (Vd) { return Sd(Vd, 1); });
if (o(p(Kd[Ld], Kd[Md]), Kd[Jd]) < 0) { Td.reverse(); Ud.reverse(); Nd.reverse(); }
Cb(fd, Td, n(Kd[Jd], (Id.e1 - Id.e0) * j), Nd, Ud);
});
var zd = /bruto|acabamento/.test(Kc.variante), Ad = [ja(dd, zd ? "latao" : "corpo")];
if (ed.idx.length) Ad.push(ja(ed, "cromado"));
if (fd.idx.length) Ad.push(ja(fd, zd ? "latao" : (Kc.acessorio === "registro_esfera" ? "alavanca" : "corpo")));
if (qd.idx.length) Ad.push(ja(qd, "azul"));
var Bd = Rc.conectores.length >= 2 ? Math.abs(Rc.conectores[1].x - Rc.conectores[0].x) : 0;
var Cd = 0; (Rc.corpo.ext || []).forEach(function (Id) { if (Math.abs(Id[0] - bd) <= 20) Cd = Math.max(Cd, Id[1]); });
var Dd = (jd.ext && jd.ext.length) ? jd.ext[jd.ext.length - 1][0] : Cd;
(Rc.placas || []).forEach(function (Id) { (Id.contorno || []).forEach(function (Jd) { var Kd = Id.eixo === 1 ? (Jd.length > 3 ? Jd[3] : Id.e1) : ((Id.eixo + 1) % 3 === 1 ? Jd[0] : Jd[1]); if (Kd > Dd) Dd = Kd; }); });
var Ed = { origem: "produto (família medida)", familia: Rc.familia, tipo: Rc.tipo, faceAFace: Bd, corpo: Math.round(2 * Cd * 10) / 10, altura: Math.round((Dd + Cd) * 10) / 10, topoHaste: Math.round(Dd * 10) / 10, aConferir: false };
var Fd = ((c().pecas || {}).registro || {})[Kc.acessorio === "registro_pressao" ? "registro_pressao" : "registro_gaveta"] || {}, Gd = Fd[String(Kc.dn)];
if (Gd && Kc.acessorio !== "registro_esfera") {
var Hd = [];
if (Gd.corpo && Math.abs(Gd.corpo - Ed.corpo) >= 0.5) Hd.push("corpo ø" + Ed.corpo + " (família) × ø" + Gd.corpo + " (ficha)");
if (Gd.altura && Math.abs(Gd.altura - Ed.altura) >= 0.5) Hd.push("altura " + Ed.altura + " (família) × " + Gd.altura + " mm (ficha)");
if (Hd.length) Ed.divergencia = Hd.join("; ");
}
return { partes: Ad, frente: Oc, aConferir: false, comprimento: Bd * j, cotas: Ed, medida: true };
}
function Eb(Kc, Lc, Mc, Nc, Oc) {
var Pc = b("HidPecaFoto", "./hidpecafoto.js"), Qc = i(Kc.dn, 25); if (!Pc) return null;
var Rc = Pc.monobloco(Kc.variante === "soldavel" ? "soldavel" : "borboleta", Qc, { lod: Lc.lod, detalhe: Lc.detalhe }); if (!Rc) return null;
var Sc = p(Nc, Oc), Tc = Rc.partes.map(function (Wc) { var Xc = Wc.papel === "corpoRegistro"; return { papel: Xc ? "corpo" : Wc.papel, acab: Xc ? "corpoRegistro" : Wc.papel, malha: Pc.por(Wc.malha, Mc, Nc, Oc, Sc) }; });
var Uc = i(Kc.comprimento, 0) / 2, Vc = Rc.cotas.A / 2 * j;
if (!Kc.base && Uc > Vc + 0.0005) [1, -1].forEach(function (Wc) {
var Xc = new u(), Yc = Rc.medidas, Zc = Math.max(1.5, Qc * 0.06), _c = Vc - Yc.pb * j * 0.9;
A(Xc, v(l(Mc, n(Nc, Wc * _c)), n(Nc, Wc)), [[0, Qc / 2 * j], [Uc - _c, Qc / 2 * j], [Uc - _c, (Qc / 2 - Zc) * j], [0, (Qc / 2 - Zc) * j]], Lc.lod === "longe" ? 8 : 20, true);
Tc.push(ja(Xc));
});
return { partes: Tc, frente: Oc, aConferir: !!Rc.cotas.aConferir, comprimento: Rc.cotas.A * j, cotas: Rc.cotas };
}
function Fb(Kc, Lc) {
Lc = Lc || {};
var Mc = s(Kc.centro), Nc = r(s(Kc.dir)), Oc = i(Kc.comprimento, 0.06) / j, Pc = K(Kc.material || "pvc_soldavel", Kc.dn).de;
var Qc = Lc.frente ? r(s(Lc.frente)) : null;
if (!Qc || Math.abs(o(Qc, Nc)) > 0.5) Qc = Math.abs(Nc[1]) > 0.9 ? [0, 0, 1] : r(p([0, 1, 0], Nc));
Qc = r(m(Qc, n(Nc, o(Qc, Nc))));
if (Kc.acessorio === "registro_esfera" && !/^(aco|inox|cobre)/.test(Kc.material || "")) { var Rc = Lc.semProduto ? null : Eb(Kc, Lc, Mc, Nc, Qc) || Db(Kc, Lc, Mc, Nc, Qc); return Rc || Bc(Kc, Lc, Mc, Nc, Qc, Pc); }
if (Kc.acessorio === "registro_gaveta" && Kc.variante === "bruto" && !Kc.base && !Lc.semProduto && !/^(aco|inox|cobre)/.test(Kc.material || "")) return Mb(Kc, Lc, Mc, Nc, Qc, Pc);
if ((Kc.acessorio === "registro_gaveta" || Kc.acessorio === "registro_pressao") && Kc.variante === "bruto" && !Lc.semProduto && !/^(aco|inox|cobre)/.test(Kc.material || ""))
return sc(Kc.acessorio === "registro_gaveta" ? "gaveta_base" : (Kc.base ? "pressao_base" : "pressao_volante"), Kc, Lc, Mc, Nc, Qc);
var Sc = (Kc.acessorio === "registro_gaveta" || Kc.acessorio === "registro_pressao") && Kc.variante === "acabamento" && !Lc.semProduto && !/^(aco|inox|cobre)/.test(Kc.material || "");
var Tc = Lc.semProduto ? null : Db(Kc, Lc, Mc, Nc, Qc); if (Tc) return Sc ? qc(Tc, Kc, Lc, Mc, Nc, Qc) : Tc;
if (Kc.acessorio === "valvula_retencao" && Kc.variante !== "pvc" && !Lc.semProduto && !/^(aco|inox|cobre)/.test(Kc.material || "")) return xc(Kc, Lc, Mc, Nc, Qc);
var Uc = /latao|bronze/.test(Kc.varMaterial || "") || Kc.variante === "bruto" || Kc.variante === "acabamento" || Kc.acessorio === "registro_gaveta" || Kc.acessorio === "valvula_retencao";
var Vc = Kc.material || "pvc_soldavel", Wc = Kc.varMaterial || ({ bruto: "latao", acabamento: "latao", bronze: "bronze", pe_crivo: "bronze" })[Kc.variante] || "pvc_soldavel";
var Xc = /^pvc/.test(Wc) && !/^(aco|inox|cobre)/.test(Vc);
if (/^pvc/.test(Wc) && /^(aco|inox|cobre)/.test(Vc)) Uc = true;
if (Xc && !Lc.semProduto && Vc === "pvc_soldavel" && (Kc.acessorio === "registro_pressao" && Kc.variante === "soldavel" || Kc.acessorio === "registro_gaveta" && Kc.variante === "pvc")) return Ec(Kc, Lc, Mc, Nc, Qc);
if (Xc) return Fc(Kc, Lc, Mc, Nc, Pc, Vc);
var Yc = Lc.lod === "longe" ? 8 : 16, Zc = new u(), _c = new u(), $c = new u();
var ad = Pc * 0.62 + 4, bd = Math.min(Pc * 0.78 + 6, Pc * 0.6 + 9), cd = Oc / 2;
var dd = ((c().pecas || {}).registro || {})[Kc.acessorio === "registro_pressao" ? "registro_pressao" : "registro_gaveta"] || {}, ed = dd[String(Kc.dn)] || null;
if (ed) { bd = ed.corpo / 2; ad = Math.min(bd * 0.92, Math.max(Pc / 2 + 3, ad)); }
var fd = [[0, 0], [0, ad * 0.82], [Math.min(cd * 0.32, 10), ad * 0.82]];
fd.push([Math.min(cd * 0.32, 10), bd * 0.8], [cd * 0.65, bd], [Oc - cd * 0.65, bd], [Oc - Math.min(cd * 0.32, 10), bd * 0.8], [Oc - Math.min(cd * 0.32, 10), ad * 0.82], [Oc, ad * 0.82], [Oc, 0]);
A(Zc, v(l(Mc, n(Nc, -cd * j)), Nc), ia(fd), Yc, false);
var gd = [[0, 0], [0, ad], [Math.min(cd * 0.3, 9), ad], [Math.min(cd * 0.3, 9), 0]];
A(Zc, v(l(Mc, n(Nc, -cd * j)), Nc), ia(gd), 6, false);
A(Zc, v(l(Mc, n(Nc, (cd - Math.min(cd * 0.3, 9)) * j)), Nc), ia(gd), 6, false);
if (Kc.acessorio === "valvula_retencao" && Kc.variante !== "pe_crivo") {
var hd = bd + 16, id = bd * 0.82, jd = Qc;
if (Math.abs(Nc[1]) < 0.9) Qc = [0, 1, 0];
A(Zc, v(Mc, Qc), ia([[0, 0], [0, id * 0.9], [hd - 6, id * 0.9], [hd - 6, 0]]), Yc, false);
A(Zc, v(l(Mc, n(Qc, (hd - 6) * j)), Qc), ia([[0, 0], [0, id * 1.08], [7, id * 1.08], [7, 0]]), 6, false);
A(Zc, v(l(Mc, n(Qc, (hd + 1) * j)), Qc), ia([[0, 0], [0, id * 0.5], [2.5, id * 0.45], [3, 0]]), Yc, false);
return { partes: [ja(Zc, "latao")], frente: jd, aConferir: true, cotas: { origem: "desenho", aConferir: "retenção de portinhola: corpo e tampa em proporção do DE (sem ficha cotada da de bronze)" } };
}
var kd = ed ? ed.altura - ed.corpo / 2 : Pc * 1.1 + 22, ld = ed ? bd * 0.8 : Pc * 0.42 + 6;
if (ed) {
A(Zc, v(Mc, Qc), ia([[0, 0], [0, ld], [kd * 0.42, ld], [kd * 0.42, bd * 0.95], [kd * 0.56, bd * 0.95], [kd * 0.56, ld * 0.62], [kd * 0.7, ld * 0.62], [kd * 0.7, 5.5], [kd, 5.5], [kd, 0]]), Yc, false);
A(Zc, v(l(Mc, n(Qc, kd * 0.42 * j)), Qc), ia([[0, 0], [0, bd], [kd * 0.14, bd], [kd * 0.14, 0]]), 6, false);
} else
A(Zc, v(Mc, Qc), ia([[0, 0], [0, ld], [kd * 0.55, ld], [kd * 0.55, ld * 1.18], [kd * 0.75, ld * 1.18], [kd * 0.75, ld * 0.62], [kd, ld * 0.62], [kd, 0]]), Yc, false);
var md = Kc.variante === "acabamento";
if (md) {
var nd = Math.max(kd * 0.55, kd - 32), od = Nb[Kc.acessorio === "registro_gaveta" ? "gaveta_base" : "pressao_base"], pd = Object.keys(od).filter(function (Fd) { return +Fd >= Kc.dn - 0.5; })[0], qd = lc(Kc.dn);
if (Lc.canopla > 0) nd = Lc.canopla; else if (pd) nd = Math.max(nd, od[pd].H - (qd.T - kc.sobraHaste));
md = pc(Mc, Nc, Qc, nd, Kc.dn, Lc.lod);
} else {
var rd = Pc * 0.75 + 16, sd = l(Mc, n(Qc, (kd + 4) * j));
G(_c, sd, Qc, rd * j, 2.6 * j, Lc.lod === "longe" ? 12 : 24, 8);
var td = t(Qc), ud = p(Qc, td);
[0, 1, 2].forEach(function (Fd) { var Gd = Fd * 2 * Math.PI / 3, Hd = l(n(td, Math.cos(Gd)), n(ud, Math.sin(Gd))); A(_c, v(sd, Hd), ia([[0, 0], [0, 2], [rd, 2], [rd, 0]]), 8, false); });
A(_c, v(l(sd, n(Qc, -6 * j)), Qc), ia([[0, 0], [0, 7], [12, 7], [12, 0]]), 12, false);
}
var vd = Uc && !Xc ? "latao" : "corpo";
var wd = [ja(Zc, vd)];
var xd = h();
if (md && xd && (Lc.lod === "perto" || Lc.lod === "icone" || !Lc.lod)) {
var yd = Oc - 2 * cd * 0.65, zd = Math.max(4, Math.min(yd * 0.9, bd * 0.55)), Ad = "DOCOL", Bd = Math.min(2.2, 0.37 * Ad.length * zd / 0.94 / bd);
var Cd = xd.faixa(Mc, Nc, Qc, (bd + Math.max(0.3, 0.004 * bd)) * j, -zd / 2 * j, zd / 2 * j, Bd, 28, 1, null, true), Dd = new u();
Dd.pos = Cd.pos; Dd.nrm = Cd.nrm; Dd.idx = Cd.idx; Dd.uv = Cd.uv; Dd.cascas = [];
wd.push({ papel: "marca", malha: Dd, texto: Ad, aspecto: Bd * bd / zd, cor: (S.latao || {}).cor || "#C9A44C" });
}
if (_c.idx.length) wd.push(ja(_c, Uc ? "volante" : "corpo"));
if (md) wd = wd.concat(md);
var Ed = { partes: wd, frente: Qc, aConferir: true, cotas: ed ? { corpo: ed.corpo, altura: ed.altura, origem: "catalogo", fonte: J(ed.f, ed.pag), aConferir: "degraus do castelo (não cotados na ficha da base) e a distância da canopla ao eixo do tubo (depende da parede)" } : null };
if (md) Ed.cotas = mc(Ed.cotas || {}, Kc.dn, nd);
return Sc ? qc(Ed, Kc, Lc, Mc, Nc, Qc) : Ed;
}
var Gb = {
registro_gaveta: { L: 52, topo: 100, aneis: [36, 46], rEnd: 17, rCorpo: 14, rCast: 21, rColar: 22.4, cone: [47, 58], nut: [58, 67], rNut: 13, rosca: [67, 87], rHaste: 7.2, ponta: [87, 100], rPonta: 5.6, femeaMacho: false, ficha: "Deca 4509.202 (base de registro de gaveta 3/4\")" },
registro_pressao: { L: 56, topo: 96, aneis: [30, 40], rEnd: 17.5, rCorpo: 15, rCast: 22, rColar: 22, cone: [52, 55], nut: [55, 63], rNut: 13, rosca: [63, 83], rHaste: 7.2, ponta: [83, 96], rPonta: 5.6, femeaMacho: true, ficha: "Deca base de registro de pressão DN 20 (ficha: 56 × 96, castelo Ø 44)" }
};
function Hb(Kc, Lc, Mc, Nc, Oc, Pc, Qc, Rc) {
function Sc(fd, gd, hd, id, jd, kd) { A(fd, v(l(Nc, n(Oc, gd * j)), Oc), ia([[0, 0], [0, id], [hd - gd, jd == null ? id : jd], [hd - gd, 0]]), kd || Rc, false); }
var Tc = Pc.aneis[0], Uc = Pc.aneis[1];
Sc(Kc, Qc, Tc - 0.6, Pc.rCast);
Sc(Lc, Tc - 0.6, Tc + 0.6, Pc.rCast + 0.5);
Sc(Kc, Tc + 0.6, Uc - 0.5, Pc.rColar);
Sc(Mc, Uc - 0.5, Uc + 0.5, Pc.rColar + 0.4);
Sc(Kc, Uc + 0.5, Pc.cone[0], Pc.rColar * 0.96);
Sc(Kc, Pc.cone[0], Pc.cone[1], Pc.rColar * 0.96, Pc.rNut * 1.02);
Sc(Lc, Pc.nut[0], Pc.nut[1], Pc.rNut, null, 6);
Sc(Lc, Pc.nut[1], Pc.nut[1] + 1.2, Pc.rNut * 0.82, Pc.rNut * 0.7);
var Vc = [[0, 0], [0, Pc.rHaste]], Wc = Pc.rosca[1] - Pc.rosca[0], Xc = Math.round(Wc / 1.2);
for (var Yc = 0; Yc < Xc; Yc++) Vc.push([Wc * (Yc + 0.5) / Xc, Pc.rHaste * 0.9], [Wc * (Yc + 1) / Xc, Pc.rHaste]);
Vc.push([Wc, 0]); A(Mc, v(l(Nc, n(Oc, Pc.rosca[0] * j)), Oc), ia(Vc), Rc, false);
var Zc = Pc.ponta[1] - Pc.ponta[0];
Sc(Mc, Pc.ponta[0], Pc.ponta[0] + Zc * 0.35, Pc.rPonta * 1.08);
Sc(Mc, Pc.ponta[0] + Zc * 0.35, Pc.ponta[1] - 0.8, Pc.rPonta);
Sc(Mc, Pc.ponta[1] - 0.8, Pc.ponta[1], Pc.rPonta, Pc.rPonta * 0.8);
var _c = t(Oc), $c = p(_c, Oc), ad = 16;
for (var bd = 0; bd < ad; bd++) {
var cd = bd * 2 * Math.PI / ad, dd = l(n(_c, Math.cos(cd)), n($c, Math.sin(cd))), ed = p(dd, Oc);
yb(Mc, l(Nc, l(n(dd, Pc.rPonta * j), n(Oc, (Pc.ponta[0] + Zc * 0.67) * j))), [dd, Oc, ed], [0.35 * j, Zc * 0.28 * j, 0.45 * j]);
}
}
var Ib = {
20: { A: 47, B: 44, C: 84, D: 43, H: 70.1 }, 25: { A: 47, B: 47, C: 96, D: 50, H: 79.7 }, 32: { A: 61, B: 58, C: 117, D: 66, H: 95 },
40: { A: 70.4, B: 66.2, C: 136.5, D: 80.7, H: 109.8 }, 50: { A: 70.4, B: 66, C: 145, D: 90, H: 115 }, 60: { A: 70.4, B: 77, C: 172.9, D: 111, H: 136.9 }
};
var Jb = { 20: 9.4, 25: 12, 32: 15.1, 40: 19.5, 50: 22.4, 60: 28.2 };
function Kb(Kc, Lc, Mc, Nc, Oc) {
for (var Pc = Lc; Pc < Kc.pos.length; Pc += 3) {
var Qc = (Kc.pos[Pc] - Mc[0]) * Nc[0] + (Kc.pos[Pc + 1] - Mc[1]) * Nc[1] + (Kc.pos[Pc + 2] - Mc[2]) * Nc[2], Rc = [Kc.nrm[Pc], Kc.nrm[Pc + 1], Kc.nrm[Pc + 2]], Sc = o(Rc, Nc), Tc;
for (Tc = 0; Tc < 3; Tc++) { Kc.pos[Pc + Tc] += Nc[Tc] * Qc * (Oc - 1); Rc[Tc] += Nc[Tc] * Sc * (1 / Oc - 1); }
Rc = r(Rc); Kc.nrm[Pc] = Rc[0]; Kc.nrm[Pc + 1] = Rc[1]; Kc.nrm[Pc + 2] = Rc[2];
}
}
function Lb(Kc, Lc, Mc, Nc, Oc, Pc, Qc, Rc, Sc, Tc) {
Sc = Sc || 0.055; Tc = Tc || 1;
var Uc = t(Mc), Vc = p(Mc, Uc), Wc = [];
Kc.abrir();
for (var Xc = 0; Xc < Pc; Xc++) {
var Yc = 2 * Math.PI * Xc / Pc, Zc = l(n(Uc, Math.cos(Yc)), n(Vc, Math.sin(Yc))), _c = Nc * (1 - Sc * (1 - Math.cos(Rc * Yc)) / 2), $c = l(Lc, n(Zc, _c)), ad = [];
for (var bd = 0; bd < Qc; bd++) { var cd = 2 * Math.PI * bd / Qc, dd = Math.cos(cd), ed = Math.sin(cd); ad.push(Kc.v(l($c, l(n(Zc, dd * Oc), n(Mc, ed * Oc * Tc))), r(l(n(Zc, dd), n(Mc, ed / Tc))))); }
Wc.push(ad);
}
for (var fd = 0; fd < Pc; fd++) for (var gd = 0; gd < Qc; gd++) { var hd = Wc[fd], id = Wc[(fd + 1) % Pc], jd = (gd + 1) % Qc; Kc.t(hd[gd], id[gd], hd[jd]); Kc.t(hd[jd], id[gd], id[jd]); }
Kc.fechar();
}
function Mb(Kc, Lc, Mc, Nc, Oc, Pc) {
var Qc = +Kc.dn || 25, Rc = null, Sc, Tc = 1, Uc;
Object.keys(Ib).forEach(function (Ld) { if (Rc == null && +Ld >= Qc - 0.5) Rc = +Ld; });
if (Rc == null) { Rc = 60; Tc = Qc / 60; }
Sc = {}; for (Uc in Ib[Rc]) Sc[Uc] = Ib[Rc][Uc] * Tc;
var Vc = Lc.lod === "longe", Wc = Vc ? 10 : Lc.lod === "icone" ? 44 : Lc.lod === "medio" ? 18 : 24, Xc = new u(), Yc = new u(), Zc = new u(), _c = new u(), $c = p(Nc, Oc);
var ad = i(Kc.comprimento, 0) > 0 ? i(Kc.comprimento, 0) / j : Sc.B, bd = Math.min(Sc.B, ad), cd = bd / 2, dd = Sc.C - Sc.H, ed = bd * 0.15, fd = Sc.D - dd, gd = Sc.H - fd, hd;
function id(Ld) { return l(Mc, n(Oc, Ld * j)); }
function jd(Ld, Md, Nd, Od) { A(Ld, v(id(Md), Oc), ia(Nd), Od || Wc, false); }
var kd = Xb.gaveta, ld = fd + dd * 0.96, md = $b(Xc, Mc, Nc, Oc, { rE: dd, h: cd, L0: ed, L1: ed, topo: fd, H: ld, rc: bd * kd.colar }, kd, Lc.lod); if (md) ec(Xc, Mc, Oc, fd, ld * kd.colarH, bd * kd.colar, Wc);
[1, -1].forEach(function (Ld) {
var Md = l(Mc, n(Nc, Ld * cd * j)), Nd = n(Nc, -Ld);
Tb(Xc, Yc, Md, Nd, dd, ed, (Sc.rI || Jb[Rc] * Tc), Wc, Vc, 8, Math.max(ed, Math.min(cd * 0.7, Nb.gaveta_base[Rc] ? Nb.gaveta_base[Rc].E * 1.4 * Tc : 0)), Lc.lod === "icone"); if (md) return;
A(Xc, v(l(Md, n(Nd, (ed - 0.3) * j)), Nd), ia([[0, 0], [0, dd * 0.93], [cd * 0.5, dd * 0.86], [cd - ed, dd * 0.84], [cd - ed, 0]]), Wc, false);
});
var nd = bd * 0.36, od = bd * 0.393, pd = -dd * 0.96;
hd = Xc.pos.length;
if (!md) jd(Xc, pd, [[0, 0], [0, nd * 0.55], [dd * 0.12, nd * 0.86], [dd * 0.35, nd], [fd - pd - Sc.D * 0.22, nd], [fd - pd - Sc.D * 0.16, od], [fd - pd - 0.8, od], [fd - pd, od * 0.97], [fd - pd, 0]]);
jd(Xc, fd - 0.2, [[0, 0], [0, od * 0.94], [gd * 0.045, od * 0.94], [gd * 0.06, od * 0.88], [gd * 0.06, 0]]);
Kb(Xc, hd, Mc, $c, Math.max(1, Math.min(1.3, dd * 1.04 / nd)));
var qd = function (Ld) { return fd + gd * Ld; };
var rd = Xb.volante_gaveta, sd = 0.06, td = sd + rd.tampaH, ud = td + rd.golaH, vd = ud + rd.porcaH, wd = Vc ? 0 : 0.5;
Ob(Xc, id(qd(sd) - 0.2), Oc, [[0, 0], [0, bd * rd.tampa], [gd * rd.tampaH * 0.8, bd * rd.tampa], [gd * rd.tampaH, bd * rd.tampa * 0.88], [gd * rd.tampaH, 0]], 6, 0, wd, Lc.lod === "icone");
jd(Xc, qd(td) - 0.2, [[0, 0], [0, bd * rd.gola * 1.12], [gd * rd.golaH * 0.45, bd * rd.gola * 0.95], [gd * rd.golaH + 0.4, bd * rd.gola * 0.88], [gd * rd.golaH + 0.4, 0]]);
Ob(Yc, id(qd(ud)), Oc, [[0, 0], [0, bd * rd.porca * 0.9], [gd * rd.porcaH * 0.1, bd * rd.porca], [gd * rd.porcaH * 0.88, bd * rd.porca], [gd * rd.porcaH, bd * rd.porca * 0.86], [gd * rd.porcaH, 0]], 6, 0, wd, Lc.lod === "icone");
jd(Yc, qd(vd - 0.005), [[0, 0], [0, bd * rd.haste], [gd * (rd.cuboZ - vd + 0.025), bd * rd.haste], [gd * (rd.cuboZ - vd + 0.025), 0]], Vc ? 8 : 14);
var xd = Sc.A * rd.aro, yd = Sc.A / 2 - xd, zd = Sc.H - xd, Ad = qd(rd.cuboZ), Bd = gd * rd.cuboH, Cd = bd * rd.cubo;
jd(Zc, Ad, [[0, 0], [0, Cd * 0.76], [Bd * 0.15, Cd * 0.91], [Bd * 0.77, Cd], [Bd, Cd * 0.88], [Bd, 0]], Vc ? 8 : 18);
Lb(Zc, id(zd), Oc, yd * j, xd * j, Vc ? 16 : 64, Vc ? 5 : 8, 8, rd.onda);
for (var Dd = 0; Dd < 6; Dd++) {
var Ed = Math.PI * Dd / 3, Fd = l(n(Nc, Math.cos(Ed)), n($c, Math.sin(Ed))), Gd = l(id(Ad + Bd * 0.73), n(Fd, Cd * 0.59 * j)), Hd = l(id(zd - xd * 0.2), n(Fd, yd * 0.86 * j)), Id = m(Hd, Gd), Jd = Math.sqrt(o(Id, Id)) / j;
A(Zc, v(Gd, r(Id)), ia([[0, 0], [0, xd * 1.05], [Jd * 0.6, xd * 0.72], [Jd, xd * 0.85], [Jd, 0]]), Vc ? 5 : 8, false);
}
Ob(Yc, id(Ad + Bd * 0.98), Oc, [[0, 0], [0, bd * 0.1], [gd * 0.05, bd * 0.1], [gd * 0.06, bd * 0.08], [gd * 0.06, 0]], 6, 0, wd, Lc.lod === "icone");
if (Kc.material === "pvc_soldavel") ic(_c, Mc, Nc, Kc.dn, cd, ad / 2, dd, Wc);
else rc(Yc, Mc, Nc, cd, ad / 2, Jb[Rc] * Tc, Wc);
var Kd = [ja(Xc, "latao_fundido"), ja(Yc, "latao"), ja(Zc, "volanteAmarelo")];
if (_c.idx.length) Kd.push(ja(_c, "adaptador"));
return { partes: Kd, frente: Oc, aConferir: Tc !== 1, comprimento: ad * j,
cotas: { origem: "catalogo", fonte: "Docol, Catálogo Geral, pág. 237 — Registro de Gaveta ABNT", faceAFace: Sc.B, topoHaste: Sc.H, volante: Sc.A, corpo: 2 * dd, altura: Sc.C,
aConferir: Tc !== 1 ? "DN fora da ficha: proporção do DN 60" : "degraus do castelo e volante em proporção do desenho da ficha" } };
}
var Nb = {
pressao_volante: { 20: { A: 50, B: 52, C: 91.4, D: 37.4, E: 12, F: 12, H: 76.5, rI: 9.4 }, 25: { A: 50, B: 52, C: 91.4, D: 37.4, E: 12, F: 12, H: 76.5, rI: 12 }, pag: 240, nome: "Registro de Pressão 1.403" },
pressao_base: { 20: { B: 61, C: 106.1, D: 52.1, E: 12, F: 12, H: 91, J: 88.5, rI: 9.4 }, 25: { B: 62, C: 107.7, D: 53.7, E: 13, F: 13, H: 90, J: 87.5, rI: 12 }, pag: 226, nome: "Registro de Pressão DocolBase" },
gaveta_base: { 20: { B: 48, C: 103, D: 49, E: 9, F: 8.2, H: 88, J: 86, rI: 9.4 }, 25: { B: 47, C: 105, D: 50, E: 10, F: 8.2, H: 88, J: 84, rI: 12 }, 32: { B: 58, C: 122, D: 66, E: 11, F: 9, H: 100, J: 96, rI: 15.1 },
40: { B: 64, C: 141, D: 84, E: 16, F: 10, H: 114, J: 110, rI: 19.5 }, 50: { B: 69, C: 151, D: 90, E: 14, F: 13, H: 121, J: 117, rI: 22.4 }, pag: 225, nome: "Registro de Gaveta DocolBase" }
};
function Ob(Kc, Lc, Mc, Nc, Oc, Pc, Qc, Rc) {
var Sc = t(Mc), Tc = p(Mc, Sc), Uc, Vc;
if (Qc > 0) { Pb(Kc, Lc, Mc, Sc, Tc, Nc, Oc, Pc || 0, Qc, Rc ? 2 : 1); return; }
function Wc(ed, fd) { var gd = (Pc || 0) + 2 * Math.PI * (fd % Oc) / Oc; return l(Lc, l(n(Mc, ed[0] * j), l(n(Sc, Math.cos(gd) * ed[1] * j), n(Tc, Math.sin(gd) * ed[1] * j)))); }
Kc.abrir();
for (Uc = 0; Uc < Nc.length - 1; Uc++) {
var Xc = Nc[Uc], Yc = Nc[Uc + 1]; if (Xc[1] === 0 && Yc[1] === 0) continue;
for (Vc = 0; Vc < Oc; Vc++) {
var Zc = Wc(Xc, Vc), _c = Wc(Xc, Vc + 1), $c = Wc(Yc, Vc + 1), ad = Wc(Yc, Vc), bd = r(Xc[1] === 0 ? p(m($c, Zc), m(ad, Zc)) : p(m(_c, Zc), m(Yc[1] === 0 ? $c : ad, Zc))), cd = Kc.v(Zc, bd);
if (Xc[1] === 0) Kc.t(cd, Kc.v($c, bd), Kc.v(ad, bd));
else if (Yc[1] === 0) Kc.t(cd, Kc.v(_c, bd), Kc.v($c, bd));
else { var dd = Kc.v($c, bd); Kc.t(cd, Kc.v(_c, bd), dd); Kc.t(cd, dd, Kc.v(ad, bd)); }
}
}
Kc.fechar();
}
function Pb(Kc, Lc, Mc, Nc, Oc, Pc, Qc, Rc, Sc, Tc) {
var Uc = Math.cos(Math.PI / Qc), Vc = 1 - (1 - Uc) * Sc, Wc = Math.acos(Uc / Vc), Xc = [], Yc, Zc, _c, $c = Math.PI / Qc;
for (Zc = 0; Zc < Qc; Zc++) { var ad = Rc + (2 * Zc + 1) * $c; Xc.push([{ a: ad - Wc, r: Vc, n: ad }, { a: ad + Wc, r: Vc, n: ad }]); for (_c = 0; _c < Tc; _c++) { var bd = ad + Wc + (2 * $c - 2 * Wc) * _c / Tc, cd = ad + Wc + (2 * $c - 2 * Wc) * (_c + 1) / Tc; Xc.push([{ a: bd, r: Vc, n: bd }, { a: cd, r: Vc, n: cd }]); } }
Kc.abrir();
for (Yc = 0; Yc < Pc.length - 1; Yc++) {
var dd = Pc[Yc], ed = Pc[Yc + 1], fd = ed[0] - dd[0], gd = ed[1] - dd[1], hd = Math.sqrt(fd * fd + gd * gd); if (hd < 1e-6 || (dd[1] === 0 && ed[1] === 0)) continue;
Xc.forEach(function (id) {
var jd = [[dd, id[0]], [dd, id[1]], [ed, id[1]], [ed, id[0]]].map(function (kd) { var ld = Math.cos(kd[1].a) * kd[1].r * kd[0][1] * j, md = Math.sin(kd[1].a) * kd[1].r * kd[0][1] * j, nd = fd / hd, od = -gd / hd; return Kc.v(l(Lc, l(n(Mc, kd[0][0] * j), l(n(Nc, ld), n(Oc, md)))), r(l(n(Mc, od), l(n(Nc, Math.cos(kd[1].n) * nd), n(Oc, Math.sin(kd[1].n) * nd))))); });
if (dd[1] !== 0) Kc.t(jd[0], jd[1], jd[2]); if (ed[1] !== 0) Kc.t(jd[0], jd[2], jd[3]);
});
}
Kc.fechar();
}
function Qb(Kc, Lc, Mc) { var Nc = t(Kc), Oc = p(Kc, Nc); return Math.atan2(o(Lc, Oc), o(Lc, Nc)) + Math.PI / Mc; }
function Rb(Kc) { return Kc < 13.5 ? 1.814 : 2.309; }
function Sb(Kc, Lc, Mc, Nc, Oc, Pc) {
var Qc = Math.max(1, Math.round(Math.abs(Mc - Lc) / Pc)), Rc = (Mc - Lc) / Qc;
for (var Sc = 0; Sc < Qc; Sc++) Kc.push([Lc + Rc * Sc, Nc], [Lc + Rc * (Sc + 0.5), Nc - Oc]);
Kc.push([Mc, Nc]);
}
function Tb(Kc, Lc, Mc, Nc, Oc, Pc, Qc, Rc, Sc, Tc, Uc, Vc, Wc, Xc, Yc) {
if (!Vc) Uc = 0;
var Zc = Math.min(Qc, Oc * 0.84), _c = (Uc || Pc) * 0.97, $c = [], ad = Xb.ponta, bd = Oc * ad.quina, cd = Pc * ad.aro, dd = _c > cd, ed = Tc || 8, fd = Math.max(1.09, 1.01 / Math.cos(Math.PI / ed));
Ob(Kc, Mc, Nc, (dd ? [[cd, Zc * fd]] : [[_c, 0], [_c, Zc * fd]]).concat([[0, Zc * fd]], Vc || Sc ? [[0, bd * 0.93], [cd * 0.08, bd * 0.985], [cd * 0.16, bd], [cd * 0.86, bd], [cd * 0.95, bd * 0.985], [cd, bd * 0.93]] : [[0, bd * 0.95], [cd * 0.12, bd], [cd * 0.9, bd], [cd, bd * 0.95]], [ [cd, dd ? Zc * fd : 0]]), ed, Wc == null ? Math.PI / ed : Wc, Sc ? 0 : Xc == null ? ad.corte : Xc, Vc);
if (Yc && !Sc) Ob(Lc, Mc, Nc, [[0.5, Zc * fd * 1.01], [-0.04, Zc * fd * 1.01], [-0.04, bd * 0.9], [0.5, bd * 0.915], [0.5, Zc * fd * 1.01]], ed, Wc == null ? Math.PI / ed : Wc, Xc == null ? ad.corte : Xc, Vc);
$c.push([_c - 0.15, 0]); if (Sc) $c.push([_c - 0.15, Zc], [0.25, Zc]); else Sb($c, _c - 0.15, 0.25, Zc, -0.6 * Math.max(1, Zc / 12), Vc ? Rb(Qc) : Math.max(2, _c / 5));
var gd = Uc ? Zc + 0.6 * Math.max(1, Zc / 12) + 0.35 : Zc * 1.1; $c.push([0.25, gd], [_c - 0.05, gd], [_c - 0.05, 0]); var hd = Lc.pos.length / 3, id;
A(Lc, v(Mc, Nc), ia($c), Rc, false);
if (Yc && Vc) for (id = Lc.pos.length / 3; hd < id; hd++) { var jd = m([Lc.pos[hd * 3], Lc.pos[hd * 3 + 1], Lc.pos[hd * 3 + 2]], Mc), kd = o(jd, Nc) / j; if (o([Lc.nrm[hd * 3], Lc.nrm[hd * 3 + 1], Lc.nrm[hd * 3 + 2]], Nc) < -0.8 && kd > _c - 0.4) Ub(Lc, hd, 0.93); }
}
function Ub(Kc, Lc, Mc) { (Kc.sombra = Kc.sombra || {})[Lc] = Mc; }
function Vb(Kc) { if (!Kc.sombra) return; var Lc = Kc.pos.length / 3, Mc; Kc.esc = []; for (Mc = 0; Mc < Lc; Mc++) Kc.esc.push(Kc.sombra[Mc] || 0); Kc.escFixa = true; delete Kc.sombra; }
function Wb(Kc, Lc, Mc, Nc, Oc, Pc, Qc, Rc, Sc, Tc, Uc, Vc) {
var Wc = Pc.C - Pc.H, Xc = Qc / 2, Yc = Wc * 0.8, Zc, _c, $c = Xb.ponta.aro;
[1, -1].forEach(function (md) {
var nd = l(Mc, n(Nc, md * Xc * j)), od = n(Nc, -md);
if (Sc && md < 0) {
var pd = Pc.rI * 1.09, qd = [[0, 0], [0, pd * 0.9]]; if (Uc) qd.push([1, pd], [Pc.F, pd]); else Sb(qd, 0.9, Pc.F, pd, 1, Vc === "icone" ? Rb(Pc.rI) : Math.max(2, Pc.F / 6));
qd.push([Pc.F + 0.6, 0]); A(Lc, v(nd, od), ia(qd), Tc, false);
} else Tb(Kc, Lc, nd, od, Wc, Pc.E, Pc.rI, Tc, Uc, Sc ? 6 : 8, 0, Vc === "icone");
});
var ad; if ((ad = bc(Kc, Mc, Nc, Oc, { rE: Wc, e0: Xc - Pc.E * $c + 0.8, e1: Xc - (Sc ? Pc.F : Pc.E * $c) + 0.8, topo: Rc.z }, Sc ? Xb.pressao_base : Xb.pressao, Uc ? "longe" : Vc))) return ad;
var bd = -(Xc - (Sc ? Pc.F : Pc.E) * 0.97), cd = Xc - Pc.E * 0.97, dd = [[bd, 0]], ed = Uc ? 5 : 10;
for (_c = 0; _c <= ed; _c++) { Zc = bd + (cd - bd) * _c / ed; dd.push([Zc, Math.max(Yc, Math.sqrt(Math.max(0, Wc * Wc - Zc * Zc)))]); }
dd.push([cd, 0]); A(Kc, v(Mc, Nc), ia(dd), Tc, false);
var fd = Rc.r, gd = Rc.z;
var hd = [[0, 0], [0, Wc * 0.9]], id = Wc * 0.45, jd = Math.min(Wc * 1.3, gd - 2), kd = Uc ? 2 : 7, ld;
for (_c = 0; _c <= kd; _c++) { ld = 1 - _c / kd; hd.push([id + (jd - id) * _c / kd, fd + (Wc * 0.9 - fd) * ld * ld]); }
hd.push([gd - 0.8, fd], [gd, fd * 0.96], [gd, 0]); A(Kc, v(Mc, Oc), ia(hd), Tc, false);
}
var Xb = {
pressao: { pescoco: 0.82, torre: 0.84, gola: 1.018, golaH: 0.103, raiz: 0.42, pino: 0.17 },
pressao_base: { pescoco: 0.955, torre: 0.88, gola: 0.955, golaH: 0.5, raiz: 0.25 },
volante_gaveta: { tampa: 0.274, tampaH: 0.131, gola: 0.181, golaH: 0.081, porca: 0.207, porcaH: 0.22, haste: 0.077, cubo: 0.178, cuboZ: 0.662, cuboH: 0.261, aro: 0.085, onda: 0.138 },
volante_pressao: { sext: 0.898, sextH: 0.204, cone: 0.865, coneH: 0.154, porca: 0.798, porcaH: 0.064, haste: 0.394, cubo: 0.635, cuboZ: 0.674, aroH: 0.074, aro: 0.073, onda: 0.17 },
castelo_gaveta: { rosca: 1.111, zFim: 0.383, porca: 0.665, porcaH: 0.084, haste: 0.429, ponta: 0.319, pontaH: 0.158, tampa: 1.3, tampaH: 0.13, passo: 1.25 },
castelo_pressao: { rosca: 1.111, zFim: 0.27, porca: 0.599, porcaH: 0.089, haste: 0.445, ponta: 0.291, pontaH: 0.187, tampa: 1.263, tampaH: 0.2, passo: 0.95 },
ponta: { quina: 1.04, aro: 1.08, corte: 0.5 },
gaveta: { pescoco: 0.83, torreX: 0.55, torreZ: 0.66, quina: 0.24, raiz: 0.24, fundo: 0.769, colar: 0.362, colarH: 0.206 },
gaveta_base: { pescoco: 0.86, torreX: 0.5, torreZ: 0.8, quina: 0.2, raiz: 0.22, fundo: 0.7, colar: 0.401, colarH: 0.179 }
};
var Yb = 0.26, Zb = 0.34;
function _b(Kc, Lc, Mc, Nc) { return Kc === "icone" ? { esconde: function (Oc, Pc, Qc) { return (Oc > Lc - 0.3 || Oc < 0.3 - Mc) && Pc * Pc + Qc * Qc < Nc * Nc * 0.8; } } : null; }
function $b(Kc, Lc, Mc, Nc, Oc, Pc, Qc) {
var Rc = b("HidPecaMotor", "./hidpecamotor.js"); if (!Rc || Qc === "longe") return false;
var Sc = p(Mc, Nc), Tc = Oc.rE, Uc = Oc.h, Vc = Tc * Pc.pescoco, Wc = Uc * Pc.torreX, Xc = Tc * Pc.torreZ, Yc = -Tc * Pc.fundo, Zc = Oc.topo - Oc.H * Pc.colarH * 0.5, _c = Math.min(Wc, Xc) * Pc.quina, $c = Tc * Pc.raiz, ad = Uc - Oc.L0 + 0.8, bd = Uc - Oc.L1 + 0.8;
function cd(ed, fd, gd) { return Rc.junta(Rc.cilindro(ed - (ad - bd) / 2, Math.sqrt(fd * fd + gd * gd), (ad + bd) / 2, Vc, 0.4), Rc.caixaArr(ed, fd - (Yc + Zc) / 2, gd, Wc, (Zc - Yc) / 2, Xc, _c), $c); }
var dd = Rc.fundido(cd, [-bd - 2, Math.min(Yc, -Vc) - 2 - $c / 3, -Math.max(Vc, Xc) - 3 - $c / 3, ad + 2, Zc + 2, Math.max(Vc, Xc) + 3 + $c / 3], Tc * (Qc === "icone" ? 0.075 : Qc === "embutido" || Qc === "medio" ? Zb : Yb), _b(Qc, ad, bd, Tc));
ac(Kc, dd, Lc, Mc, Nc, Sc); return { conta: cd, zMax: Math.max(Vc, Xc) + 4, yFace: (Yc + Zc) / 2, meia: Math.min(Wc, ad) };
}
function ac(Kc, Lc, Mc, Nc, Oc, Pc) {
var Qc, Rc, Sc, Tc = Kc.pos.length / 3; Kc.abrir(); for (Qc = 0; Qc < Lc.pos.length; Qc += 3) { Rc = l(Mc, l(l(n(Nc, Lc.pos[Qc] * j), n(Oc, Lc.pos[Qc + 1] * j)), n(Pc, Lc.pos[Qc + 2] * j))); Sc = l(l(n(Nc, Lc.nrm[Qc]), n(Oc, Lc.nrm[Qc + 1])), n(Pc, Lc.nrm[Qc + 2])); Kc.v(Rc, Sc); }
for (Qc = 0; Qc < Lc.idx.length; Qc += 3) Kc.t(Lc.idx[Qc] + Tc, Lc.idx[Qc + 1] + Tc, Lc.idx[Qc + 2] + Tc); Kc.fechar();
}
function bc(Kc, Lc, Mc, Nc, Oc, Pc, Qc) {
var Rc = b("HidPecaMotor", "./hidpecamotor.js"); if (!Rc || Qc === "longe") return false;
var Sc = p(Mc, Nc), Tc = Oc.rE, Uc = Tc * Pc.pescoco, Vc = Tc * Pc.torre, Wc = Vc * Pc.gola, Xc = Oc.topo, Yc = Oc.topo - Tc * Pc.golaH, Zc = Tc * Pc.raiz, _c = -Tc * 0.3, $c = Xc - 0.4, ad = Qc === "icone" ? 1.3 : Uc * 0.22;
function bd(ed, fd, gd) {
var hd = Math.sqrt(ed * ed + gd * gd), id = Rc.cilindro(ed - (Oc.e0 - Oc.e1) / 2, Math.sqrt(fd * fd + gd * gd), (Oc.e0 + Oc.e1) / 2, Uc, ad);
var jd = Rc.junta(id, Rc.junta(Rc.cilindro(fd - (_c + Yc) / 2, hd, (Yc - _c) / 2, Vc, 0.8), Rc.cilindro(fd - (_c + $c) / 2, hd, ($c - _c) / 2, Wc, 0.5), 0.8), Zc);
if (Pc.pino) { var kd = ed - Vc * 1.02, ld = fd - (Xc - Tc * 0.3); jd = Rc.junta(jd, Rc.cilindro(gd + Vc * 0.12, Math.sqrt(kd * kd + ld * ld), Vc * 0.36, Tc * Pc.pino, 0.5), Tc * 0.12); }
return jd;
}
var cd = Math.max(Uc, Vc) + 3 + Zc / 3, dd = Rc.fundido(bd, [-Math.max(Oc.e1, cd) - 2, -Uc - 3 - Zc / 3, -cd, Math.max(Oc.e0, cd) + 2, Xc + 2, cd], Tc * (Qc === "icone" ? 0.075 : Qc === "embutido" || Qc === "medio" ? Zb : Yb), _b(Qc, Oc.e0, Oc.e1, Tc));
ac(Kc, dd, Lc, Mc, Nc, Sc); return { conta: bd, zMax: cd + 1, yTorre: (Uc + Yc) / 2, rP: Uc, rT: Vc };
}
var cc = { 20: "1/2", 25: "3/4", 32: "1", 40: "1 1/4", 50: "1 1/2", 60: "2" };
function dc(Kc, Lc, Mc, Nc, Oc, Pc) {
var Qc = b("HidPecaMotor", "./hidpecamotor.js"), Rc = p(Oc, Pc), Sc = [], Tc = 0;
Mc.forEach(function (Vc) { var Wc = Vc.linhas ? Vc.linhas : Vc.t ? Qc.palavra(Vc.t, Vc.h) : Vc.b ? Qc.bitola(Vc.b, Vc.h) : [[[-Vc.seta / 2, 0], [Vc.seta / 2, 0]], [[Vc.seta / 2 - Vc.h * 0.75, Vc.h * 0.3], [Vc.seta / 2, 0], [Vc.seta / 2 - Vc.h * 0.75, -Vc.h * 0.3], [Vc.seta / 2 - Vc.h * 0.75, Vc.h * 0.3]]]; Tc = Math.max(Tc, Vc.h); Wc.forEach(function (Xc) { Sc.push(Xc.map(function (Yc) { return [Yc[0] + Vc.u, Yc[1] + Vc.v]; })); }); });
var Uc = Qc.relevo(function (Vc, Wc, Xc) { return Lc.conta(-Vc, Wc, -Xc); }, Sc, Lc.zMax, { larg: Tc * 0.2, alt: Tc * 0.11, passo: Tc * 0.45 }); if (Uc.idx.length) ac(Kc, Uc, Nc, n(Oc, -1), Pc, n(Rc, -1));
}
function ec(Kc, Lc, Mc, Nc, Oc, Pc, Qc) {
A(Kc, v(l(Lc, n(Mc, (Nc - Oc) * j)), Mc), ia(Qc > 30 ? [[0, 0], [0, Pc * 0.9], [Oc * 0.1, Pc * 0.97], [Oc * 0.36, Pc * 0.97], [Oc * 0.4, Pc * 0.92], [Oc * 0.47, Pc * 0.92], [Oc * 0.51, Pc], [Oc * 0.86, Pc], [Oc, Pc * 0.93], [Oc, 0]]
: [[0, 0], [0, Pc * 0.95], [Oc * 0.4, Pc * 0.95], [Oc * 0.48, Pc], [Oc * 0.88, Pc], [Oc, Pc * 0.94], [Oc, 0]]), Qc, false);
}
function fc(Kc, Lc, Mc, Nc, Oc, Pc, Qc, Rc, Sc, Tc, Uc) {
var Vc = p(Nc, Oc), Wc = Qc / 2, Xc = Pc.C - Pc.H, Yc, Zc = Qc * 0.345, _c = Qc * 0.375, $c = -Xc * 0.96, ad = Rc - $c, bd = Xb.gaveta_base;
var cd = $b(Kc, Mc, Nc, Oc, { rE: Xc, h: Wc, L0: Pc.E, L1: Pc.F, topo: Rc, H: ad, rc: Qc * bd.colar }, bd, Tc ? "longe" : Uc);
if (cd) ec(Kc, Mc, Oc, Rc, ad * bd.colarH, Qc * bd.colar, Sc);
[1, -1].forEach(function (dd) {
var ed = l(Mc, n(Nc, dd * Wc * j)), fd = n(Nc, -dd), gd = dd > 0 ? Pc.E : Pc.F;
Tb(Kc, Lc, ed, fd, Xc, gd, Pc.rI, Sc, Tc, 8, 0, Uc === "icone");
if (cd) return;
A(Kc, v(l(ed, n(fd, (gd - 0.3) * j)), fd), ia([[0, 0], [0, Xc * 0.93], [Wc * 0.4, Xc * 0.86], [Wc - gd + 0.3, Xc * 0.84], [Wc - gd + 0.3, 0]]), Sc, false);
});
if (cd) return cd; Yc = Kc.pos.length;
A(Kc, v(l(Mc, n(Oc, $c * j)), Oc), ia([[0, 0], [0, Zc * 0.55], [Xc * 0.12, Zc * 0.86], [Xc * 0.35, Zc], [ad * 0.8, Zc], [ad * 0.85, _c * 0.98], [ad * 0.87, _c], [ad * 0.94, _c], [ad * 0.985, _c * 0.95], [ad, _c * 0.86], [ad, 0]]), Sc, false);
Kb(Kc, Yc, Mc, Vc, Math.max(1, Math.min(1.3, Xc * 1.04 / Zc)));
}
function gc(Kc, Lc, Mc, Nc, Oc, Pc, Qc, Rc, Sc, Tc, Uc, Vc) {
var Wc = Oc - Nc, Xc = Pc / 11, Yc = Pc * Uc.rosca, Zc = [[0, 0], [0, Yc * 0.93]];
function _c(kd) { return l(Lc, n(Mc, kd * j)); }
var $c = Nc + Wc * 0.02, ad = Nc + Wc * Uc.zFim, bd, cd = [], dd = [], ed = t(Mc), fd = p(Mc, ed);
if (Sc) Zc.push([0.4, Yc], [ad - $c, Yc]); else Sb(Zc, 0.4, ad - $c, Yc, (Vc === "icone" ? 0.5 * Uc.passo : 0.8) * Xc, (Vc === "icone" ? Uc.passo : 1.6) * Xc);
Zc.push([ad - $c + 0.6, Yc * 0.86], [ad - $c + Wc * 0.035, Yc * 0.8], [ad - $c + Wc * 0.035, 0]);
A(Kc, v(_c($c), Mc), ia(Zc), Rc, false);
if (Tc) return;
var gd = ad + Wc * 0.03;
if (Qc) { Ob(Kc, _c(gd), Mc, [[0, 0], [0, Pc * Uc.porca], [Wc * Uc.porcaH * 0.85, Pc * Uc.porca], [Wc * Uc.porcaH, Pc * Uc.porca * 0.9], [Wc * Uc.porcaH, 0]], 6, 0, Sc ? 0 : 0.5, Vc === "icone"); gd += Wc * Uc.porcaH * 0.95; }
var hd = Oc - Wc * Uc.pontaH;
A(Kc, v(_c(gd - 0.2), Mc), ia([[0, 0], [0, Pc * Uc.haste], [hd - gd - 0.4, Pc * Uc.haste], [hd - gd + 0.2, Pc * Uc.haste * 0.88], [hd - gd + 0.2, 0]]), Rc, false);
if (Sc) { A(Kc, v(_c(hd - 0.1), Mc), ia([[0, 0], [0, Pc * Uc.ponta * 0.97], [Oc - hd + 0.1, Pc * Uc.ponta * 0.97], [Oc - hd + 0.1, 0]]), Rc, false); return; }
for (bd = 0; bd < 32; bd++) { var id = Math.PI * bd / 16, jd = Pc * Uc.ponta * (bd % 2 ? 0.86 : 1); cd.push([Math.cos(id) * jd, Math.sin(id) * jd]); dd.push(l(_c(hd - 0.1), l(n(ed, cd[bd][0] * j), n(fd, cd[bd][1] * j)))); }
Cb(Kc, dd, n(Mc, (Oc - hd + 0.1) * j), cd);
}
function hc(Kc, Lc, Mc, Nc, Oc, Pc, Qc, Rc, Sc, Tc, Uc) {
var Vc = p(Oc, Nc), Wc = Pc * Uc.aroH, Xc = Pc * Uc.aro, Yc = Pc / 2 - Xc, Zc = Qc - Wc, _c;
function $c(gd) { return l(Mc, n(Nc, gd * j)); }
Lb(Kc, $c(Zc), Nc, Yc * j, Xc * j, Tc ? 16 : 64, Tc ? 5 : 10, 8, Uc.onda, Wc / Xc);
A(Kc, v($c(Rc), Nc), ia([[0, 0], [0, Sc * 0.92], [1, Sc], [(Zc - Rc) * 0.62, Sc * 1.06], [(Zc - Rc) * 0.78, Sc * 1.3], [(Zc - Rc) * 1.02, Sc * 1.3], [(Zc - Rc) * 1.02, 0]]), Tc ? 8 : 24, false);
for (_c = 0; _c < 4; _c++) {
var ad = Math.PI * (_c / 2 + 0.25), bd = l(n(Oc, Math.cos(ad)), n(Vc, Math.sin(ad))), cd = l($c(Rc + (Zc - Rc) * 0.86), n(bd, Sc * j)), dd = l($c(Zc), n(bd, Yc * j)), ed = m(dd, cd), fd = Math.sqrt(o(ed, ed)) / j;
yb(Kc, l(cd, n(ed, 0.46)), [r(ed), r(p(p(ed, Nc), ed)), r(p(ed, Nc))], [fd * 0.44 * j, Wc * 0.55 * j, Sc * 0.42 * j]);
}
Ob(Lc, $c(Zc - Wc * 0.2), Nc, [[0, 0], [0, Pc * 0.088], [Wc * 1.15, Pc * 0.088], [Wc * 1.3, Pc * 0.078], [Wc * 1.3, 0]], 6, 0, Tc ? 0 : 0.5, false);
}
function ic(Kc, Lc, Mc, Nc, Oc, Pc, Qc, Rc) {
var Sc = Q("pvc_soldavel", "luva", Nc), Tc = Sc.od / 2, Uc = Math.min(Sc.pb, 30), Vc = Pc - Oc, Wc = Math.min(Tc * 1.12, Qc * 0.97);
[1, -1].forEach(function (Xc) {
var Yc = l(Lc, n(Mc, Xc * (Oc - 0.4) * j)), Zc = Math.max(3, Math.min(7, Uc * 0.25));
A(Kc, v(Yc, n(Mc, Xc)), ia([[0, 0], [0, Wc], [Zc, Wc], [Zc + 0.6, Tc * 0.97], [Vc + Uc - 3.4, Tc * 0.97], [Vc + Uc - 2.8, Tc], [Vc + Uc - 0.6, Tc], [Vc + Uc, Tc * 0.97], [Vc + Uc, 0]]), Rc, false);
});
}
var jc = [
{ dns: [20, 25, 32], cod: "00501906", D: 58, H: 40, T: 64.9, V: 57, saia: [[4.7, 28.5], [8, 26.1], [11.5, 23.8], [18.2, 19.9], [26.6, 15.7], [33, 12.9], [38.6, 10.6]], emenda: 46.3, parafuso: 49.3 },
{ dns: [40, 50], cod: "00502106", D: 68, H: 40, T: 67.6, V: 57, saia: [[4.6, 33.5], [8, 30.6], [11.8, 27.9], [18.4, 23.6], [26.7, 18.4], [33, 14.4], [38.7, 10.9]], emenda: 49.1, parafuso: 52.1 }];
var kc = { aba: 3.4, pino: 6.65, espVolante: 10, pontaMeia: 3.65, ventre: 8.4, quina: 1.5, furo: 8.6, rebaixo: 5, sobraHaste: 16.3, giro: 0.36 };
function lc(Kc) { var Lc; for (Lc = 0; Lc < jc.length; Lc++) if (jc[Lc].dns.indexOf(+Kc) >= 0) return jc[Lc]; return jc[+Kc > 32 ? 1 : 0]; }
function mc(Kc, Lc, Mc) {
var Nc = lc(Lc), Oc = Nc.dns.indexOf(+Lc) < 0;
Kc.acabamento = { codigo: Nc.cod, canopla: Nc.D, alturaCanopla: Nc.H, projecao: Nc.T, volante: Nc.V, fonte: "Docol, Catálogo Geral, pág. 44 — Acabamento para registro DocolBase" }; if (Oc) Kc.acabamento.aConferir = "o acabamento da ficha vai até 1 1/2\"";
Kc.canopla = Mc; Kc.topoHaste = Math.round((Mc + Nc.T) * 10) / 10; if (Kc.corpo) Kc.altura = Math.round((Mc + Nc.T + Kc.corpo / 2) * 10) / 10; if (Kc.divergencia) delete Kc.divergencia;
return Kc;
}
function nc(Kc, Lc, Mc, Nc) {
var Oc = Math.PI / 3 - Math.atan2(Lc, Kc), Pc = Math.sqrt(Kc * Kc + Lc * Lc), Qc = Pc * Math.cos(Oc), Rc = Pc * Math.sin(Oc), Sc = Qc - Mc, Tc = (Rc * Rc + Sc * Sc) / (2 * Sc), Uc = Mc + Tc, Vc = Math.asin(Math.min(1, Rc / Tc)), Wc = [], Xc, Yc;
for (Xc = 0; Xc < 3; Xc++) { var Zc = Math.PI / 3 + Xc * 2 * Math.PI / 3, _c = Math.cos(Zc), $c = Math.sin(Zc); for (Yc = 0; Yc <= Nc; Yc++) { var ad = -Vc + 2 * Vc * Yc / Nc, bd = Uc - Tc * Math.cos(ad), cd = Tc * Math.sin(ad); Wc.push([bd * _c - cd * $c, bd * $c + cd * _c]); } }
return Wc;
}
function oc(Kc, Lc, Mc, Nc, Oc, Pc, Qc, Rc, Sc, Tc) {
var Uc = Pc.length, Vc = [], Wc, Xc, Yc, Zc = [];
function _c(ld, md) { var nd = Math.sqrt(ld * ld + md * md) || 1; return [ld / nd, md / nd]; }
var $c = Pc.map(function (ld, md) { var nd = Pc[(md + 1) % Uc]; return _c(nd[1] - ld[1], ld[0] - nd[0]); });
for (Wc = 0; Wc < Uc; Wc++) { var ad = $c[(Wc + Uc - 1) % Uc], bd = $c[Wc], cd = _c(ad[0] + bd[0], ad[1] + bd[1]), dd = Math.max(0.5, cd[0] * ad[0] + cd[1] * ad[1]); Vc.push({ d: [cd[0] / dd, cd[1] / dd], a: ad, b: bd, v: ad[0] * bd[0] + ad[1] * bd[1] < Tc, m: cd }); }
for (Yc = 0; Yc <= Sc; Yc++) { var ed = Math.PI / 2 * Yc / Sc; Zc.push([Rc * (1 - Math.cos(ed)), Rc * (1 - Math.sin(ed)), -Math.cos(ed), Math.sin(ed)]); }
for (Yc = Sc; Yc >= 0; Yc--) Zc.push([Qc - Zc[Yc][0], Zc[Yc][1], -Zc[Yc][2], Zc[Yc][3]]);
function fd(ld, md) { return l(Lc, l(n(Oc, md * j), l(n(Mc, ld[0] * j), n(Nc, ld[1] * j)))); }
function gd(ld, md, nd) { return l(n(Oc, md), n(l(n(Mc, ld[0]), n(Nc, ld[1])), nd)); }
Kc.abrir();
var hd = Zc.map(function (ld) { return Vc.map(function (md, nd) { var od = fd([Pc[nd][0] - md.d[0] * ld[1], Pc[nd][1] - md.d[1] * ld[1]], ld[0]); return md.v ? [Kc.v(od, gd(md.a, ld[2], ld[3])), Kc.v(od, gd(md.b, ld[2], ld[3]))] : (od = Kc.v(od, gd(md.m, ld[2], ld[3])), [od, od]); }); });
for (Yc = 0; Yc + 1 < hd.length; Yc++) for (Wc = 0; Wc < Uc; Wc++) { Xc = (Wc + 1) % Uc; Kc.t(hd[Yc][Wc][1], hd[Yc][Xc][0], hd[Yc + 1][Xc][0]); Kc.t(hd[Yc][Wc][1], hd[Yc + 1][Xc][0], hd[Yc + 1][Wc][1]); }
var id = Kc.v(Lc, n(Oc, -1)), jd = Kc.v(l(Lc, n(Oc, Qc * j)), Oc), kd = hd.length - 1;
for (Wc = 0; Wc < Uc; Wc++) { Xc = (Wc + 1) % Uc; Kc.t(id, hd[0][Xc][0], hd[0][Wc][1]); Kc.t(jd, hd[kd][Wc][1], hd[kd][Xc][0]); }
Kc.fechar();
}
function pc(Kc, Lc, Mc, Nc, Oc, Pc) {
var Qc = lc(Oc), Rc = kc, Sc = Pc === "longe", Tc = Pc === "medio", Uc = Pc === "icone", Vc = new u(), Wc = new u(), Xc = new u(), Yc = Sc ? 14 : Tc ? 20 : Uc ? 64 : 28, Zc = Sc ? 8 : Uc ? 32 : 18;
var _c = l(Kc, n(Mc, Nc * j)), $c = Qc.D / 2, ad = Uc ? Qc.saia : Qc.saia.filter(function (pd, qd) { return qd % 2 === 0; }), bd = Qc.T - Rc.espVolante, cd = r(p(Lc, Mc)), dd = ad[ad.length - 1], ed = Rc.pino;
function fd(pd) { return l(_c, n(Mc, pd * j)); }
var gd = [[0, $c - 1.3], [0, $c], [Rc.aba, $c], [Rc.aba + 0.55, $c - 0.14]].concat(ad, [[Qc.H - 0.5, dd[1] - 0.75], [Qc.H, dd[1] - 1.7], [Qc.H, Rc.furo], [Qc.H - Rc.rebaixo, Rc.furo]]);
gd = gd.map(function (pd, qd) {
if (qd < 5 || qd > 2 + ad.length) return pd;
var rd = gd[qd - 1], sd = gd[qd + 1], td = -(pd[1] - rd[1]), ud = pd[0] - rd[0], vd = Math.sqrt(td * td + ud * ud), wd = -(sd[1] - pd[1]), xd = sd[0] - pd[0], yd = Math.sqrt(wd * wd + xd * xd), zd = td / vd + wd / yd, Ad = ud / vd + xd / yd, Bd = Math.sqrt(zd * zd + Ad * Ad);
return [pd[0], pd[1], zd / Bd, Ad / Bd];
});
A(Vc, v(_c, Mc), ia(gd.concat([[Qc.H - Rc.rebaixo, ed * 0.7], [Qc.H - Rc.rebaixo - 1.2, ed * 0.7], [Rc.aba + 1, $c - 2.2]])), Yc, true);
var hd = Qc.H - Rc.rebaixo + 0.1; A(Wc, v(fd(hd), Mc), ia([[0, 0], [0, ed], [Qc.emenda - hd - 0.35, ed], [Qc.emenda - hd, ed - 0.35], [Qc.emenda - hd + 0.35, ed], [bd - hd + 0.3, ed * 1.015], [bd - hd + 0.3, 0]]), Zc, false);
if (!Sc) A(Xc, v(l(fd(Qc.parafuso), n(cd, -(ed - 0.7) * j)), n(cd, -1)), ia([[0, 0], [0, 2.1], [0.75, 2.1], [0.75, 0]]), 12, false);
var id = Math.sqrt(Qc.V * Qc.V / 4 - Rc.pontaMeia * Rc.pontaMeia), jd = nc(id, Rc.pontaMeia, Rc.ventre, Sc ? 5 : Tc ? 8 : Uc ? 20 : 12), kd = Math.cos(Rc.giro), ld = Math.sin(Rc.giro);
var md = l(n(Lc, kd), n(cd, ld)), nd = p(Mc, md); oc(Wc, fd(bd), md, nd, Mc, jd, Rc.espVolante, Rc.quina, Sc ? 1 : Uc ? 4 : 2, 0.8);
if (!Sc) [Vc, Wc].forEach(function (pd, qd) { for (var rd = 0; rd < pd.pos.length / 3; rd++) { var sd = m([pd.pos[rd * 3], pd.pos[rd * 3 + 1], pd.pos[rd * 3 + 2]], _c), td = o(sd, Mc) / j, ud = Math.sqrt(Math.max(0, o(sd, sd) / j / j - td * td)), vd = [pd.nrm[rd * 3], pd.nrm[rd * 3 + 1], pd.nrm[rd * 3 + 2]], wd = o(vd, sd) - o(vd, Mc) * td * j;
if (qd) Ub(pd, rd, td < hd + 0.2 ? 0.5 : Math.abs(td - Qc.emenda) < 0.1 && ud < ed - 0.2 ? 0.7 : 0);
else Ub(pd, rd, td > 1 && td < Qc.H - Rc.rebaixo - 0.5 ? (wd < -1e-9 ? 1 : 0) : td > 1 && td < Qc.H - Rc.rebaixo + 0.2 && ud < Rc.furo + 0.1 ? 0.6 : 0); } });
Vb(Wc);
Vb(Vc);
var od = [ja(Vc, "cromado"), ja(Wc, "cromadoAcetinado")]; if (Xc.idx.length) od.push(ja(Xc, "fenda")); return od;
}
function qc(Kc, Lc, Mc, Nc, Oc, Pc) {
var Qc = sc(Lc.acessorio === "registro_gaveta" ? "gaveta_base" : "pressao_base", Lc, { lod: Mc.lod, coberto: true }, Nc, Oc, Pc);
var Rc = Kc.partes.filter(function (Vc) { return Vc.papel !== "latao" && Vc.papel !== "marca"; });
if (Kc.medida) { var Sc = (((c().pecas || {}).registro || {})[Lc.acessorio] || {})[String(Lc.dn)], Tc = Sc ? Sc.altura - Sc.corpo / 2 : Qc.cotas.topoHaste, Uc = Mc.canopla > 0 ? Mc.canopla : Math.max(Tc * 0.55, Tc - 32); Rc = pc(Nc, Oc, Pc, Uc, Lc.dn, Mc.lod); Kc.cotas = mc(Kc.cotas || {}, Lc.dn, Uc); }
Kc.partes = Qc.partes.concat(Rc);
if (Kc.cotas) { Kc.cotas.corpo = Qc.cotas.corpo; Kc.cotas.fonteCorpo = Qc.cotas.fonte; }
return Kc;
}
function rc(Kc, Lc, Mc, Nc, Oc, Pc, Qc) {
if (Oc - Nc < 0.5) return;
[1, -1].forEach(function (Rc) { A(Kc, v(l(Lc, n(Mc, Rc * (Nc - 1) * j)), n(Mc, Rc)), ia([[0, 0], [0, Pc * 1.04], [Oc - Nc + 1, Pc * 1.04], [Oc - Nc + 1, 0]]), Qc, false); });
}
function sc(Kc, Lc, Mc, Nc, Oc, Pc) {
var Qc = Nb[Kc], Rc = +Lc.dn || 25, Sc = null, Tc = 1, Uc = {}, Vc;
Object.keys(Qc).forEach(function (Kd) { if (+Kd > 0 && (Sc == null ? +Kd >= Rc - 0.5 : false)) Sc = +Kd; });
if (Sc == null) { Object.keys(Qc).forEach(function (Kd) { if (+Kd > 0) Sc = +Kd; }); Tc = Math.max(1, Rc / Sc); }
for (Vc in Qc[Sc]) Uc[Vc] = Qc[Sc][Vc] * Tc;
var Wc = Mc.lod === "longe", Xc = Wc ? 10 : Mc.lod === "icone" ? 44 : Mc.lod === "medio" ? 18 : 22, Yc = new u(), Zc = new u(), _c = new u(), $c = new u();
var ad = i(Lc.comprimento, 0) > 0 ? i(Lc.comprimento, 0) / j : Uc.B, bd = Math.min(Uc.B, ad), cd = Uc.C - Uc.H, dd = Uc.D - cd, ed, fd = null, gd = Lc.variante === "acabamento" && Mc.lod !== "icone" ? "embutido" : Mc.lod;
function hd(Kd) { return l(Nc, n(Pc, Kd * j)); }
if (Kc === "gaveta_base") {
fd = fc(Yc, Zc, Nc, Oc, Pc, Uc, bd, dd, Xc, Wc, gd);
var id = 11 * Math.max(1, Uc.B / 48), jd = Uc.J - dd;
var kd = Xb.castelo_gaveta, ld = jd * kd.tampaH; Ob(Yc, hd(dd - 0.3), Pc, [[0, 0], [0, id * kd.tampa], [ld * 0.7, id * kd.tampa * 0.96], [ld, id * kd.tampa * 0.82], [ld, 0]], 6, 0, Wc ? 0 : 0.5, Mc.lod === "icone");
gc(Zc, Nc, Pc, dd + ld * 0.85, Uc.J, id, true, Xc, Wc || Mc.coberto, Mc.coberto, kd, Mc.lod); ed = Uc.J;
} else if (Kc === "pressao_base") {
fd = Wb(Yc, Zc, Nc, Oc, Pc, Uc, bd, { r: 12.9 * Tc, z: dd }, true, Xc, Wc, gd);
var md = Uc.J - dd;
var nd = Xb.castelo_pressao, od = 11 * Tc * nd.tampa, pd = md * nd.tampaH; Ob(Zc, hd(dd - 0.3), Pc, [[0, 0], [0, od * 0.95], [0.5, od], [pd * 0.95, od], [pd, od * 0.95], [pd, 0]], 6, 0, Wc ? 0 : 0.5, Mc.lod === "icone");
gc(Zc, Nc, Pc, dd + pd, Uc.J, 11 * Tc, false, Xc, Wc || Mc.coberto, Mc.coberto, nd, Mc.lod); ed = Uc.J;
} else {
fd = Wb(Yc, Zc, Nc, Oc, Pc, Uc, bd, { r: 11.5 * Tc, z: dd - 1.8 * Tc }, false, Xc, Wc, Mc.lod);
var qd = Uc.H - dd, rd = function (Kd) { return dd + qd * Kd; }, sd = Xb.volante_pressao, td = 11 * Tc, ud = rd(sd.cuboZ), vd = 0.025, wd = vd + sd.sextH - 0.015, xd = wd + sd.coneH - 0.01, yd = xd + 0.04, zd = Wc ? 0 : 0.5;
A(Zc, v(hd(dd - 2 * Tc), Pc), ia([[0, 0], [0, 12.4 * Tc], [0.5, 12.8 * Tc], [2.9 * Tc, 12.8 * Tc], [3.4 * Tc, 12.2 * Tc], [3.4 * Tc, 0]]), Xc, false);
Ob(Yc, hd(rd(vd)), Pc, [[0, 0], [0, td * sd.sext], [qd * sd.sextH * 0.9, td * sd.sext], [qd * sd.sextH, td * sd.sext * 0.9], [qd * sd.sextH, 0]], 6, 0, zd, Mc.lod === "icone");
A(Yc, v(hd(rd(wd)), Pc), ia([[0, 0], [0, td * sd.cone], [qd * sd.coneH * 0.9, td * sd.cone * 0.925], [qd * sd.coneH, td * sd.cone * 0.83], [qd * sd.coneH, 0]]), Xc, false);
A(Zc, v(hd(rd(xd)), Pc), ia([[0, 0], [0, td * sd.porca * 0.82], [qd * 0.045, td * sd.porca * 0.82], [qd * 0.045, 0]]), Xc, false);
Ob(Zc, hd(rd(yd)), Pc, [[0, 0], [0, td * sd.porca * 0.94], [0.5, td * sd.porca], [qd * sd.porcaH * 0.85, td * sd.porca], [qd * sd.porcaH, td * sd.porca * 0.92], [qd * sd.porcaH, 0]], 6, 0, zd, Mc.lod === "icone");
A(Zc, v(hd(rd(yd + sd.porcaH * 0.9)), Pc), ia([[0, 0], [0, td * sd.haste], [Uc.H - rd(yd + sd.porcaH * 0.9) - 1, td * sd.haste], [Uc.H - rd(yd + sd.porcaH * 0.9) - 1, 0]]), Wc ? 8 : 18, false);
hc(_c, Zc, Nc, Pc, Oc, Uc.A, Uc.H, ud, td * sd.cubo, Wc, sd); ed = Uc.H;
}
if (Lc.material === "pvc_soldavel" && !Lc.base) ic($c, Nc, Oc, Lc.dn, bd / 2, ad / 2, cd, Xc);
else if (!Lc.base) rc(Zc, Nc, Oc, bd / 2, ad / 2, Uc.rI, Xc);
var Ad = [ja(Yc, "latao_fundido"), ja(Zc, "latao")];
var Bd = h();
if (fd && (Mc.lod === "perto" || Mc.lod === "icone") && !Mc.coberto) {
var Cd = cc[Sc] && Tc === 1 ? cc[Sc] : null, Dd = cd * 0.29, Ed = [];
if (Kc === "gaveta_base") { Ed.push({ t: "DOCOL", h: Dd, u: 0, v: -cd * 0.02 }); if (Cd) Ed.push({ b: Cd, h: Dd * 1.5, u: 0, v: cd * 0.75 }); }
else if (Kc === "pressao_base") { Ed.push({ seta: cd * 1.3, h: Dd * 1.1, u: 0, v: -cd * 0.02 }); if (Cd) Ed.push({ b: Cd, h: Dd * 1.9, u: 0, v: cd * 0.86 }); }
else Ed.push({ t: "DOCOL", h: Dd * 0.8, u: 0, v: cd * 0.3 }, { t: "BRAZIL", h: Dd * 0.8, u: 0, v: -cd * 0.12 });
dc(Yc, fd, Ed, Nc, Oc, Pc); Ad[0] = ja(Yc, "latao_fundido");
} else if (!fd && Bd && !Wc && Mc.lod !== "medio") {
var Fd = cd * 0.42, Gd = Fd * 3, Hd = p(Oc, Pc), Id, Jd = new u();
if (Kc === "gaveta_base") Id = Bd.faixa(hd(cd * 0.1), Pc, Hd, (Math.max(bd * 0.345, cd * 1.04) + 0.35) * j, -Fd / 2 * j, Fd / 2 * j, Gd / cd, 12, 1, null, true);
else Id = Bd.faixa(Nc, Oc, Hd, cd * j, -Gd / 2 * j, Gd / 2 * j, Fd / cd, 6, 10, function (Kd) { var Ld = Kd / j; return (Math.max(cd * 0.8, Math.sqrt(Math.max(0, cd * cd - Ld * Ld))) + 0.35) * j; });
Jd.pos = Id.pos; Jd.nrm = Id.nrm; Jd.idx = Id.idx; Jd.uv = Id.uv; Jd.cascas = [];
Ad.push({ papel: "marca", malha: Jd, texto: "DOCOL", aspecto: Gd / Fd, cor: "#B58D55" });
}
if (_c.idx.length) Ad.push(ja(_c, "volantePreto"));
if ($c.idx.length) Ad.push(ja($c, "adaptador"));
return { partes: Ad, frente: Pc, aConferir: Tc !== 1, comprimento: ad * j,
cotas: { origem: "catalogo", fonte: "Docol, Catálogo Geral, pág. " + Qc.pag + " — " + Qc.nome, faceAFace: Uc.B, topoHaste: ed, volante: Uc.A || null, corpo: 2 * cd, altura: cd + ed,
aConferir: Tc !== 1 ? "DN fora da ficha: proporção do DN " + Sc : "degraus do castelo, filetes e gomos em proporção da foto (a ficha cota face a face, alturas e volante)" } };
}
var tc = {
horizontal: { 20: { A: 27, B: 64, C: 57, D: 33 }, 25: { A: 32, B: 68, C: 63, D: 39 }, 32: { A: 41, B: 87, C: 79, D: 44 }, 40: { A: 51, B: 97, C: 94, D: 52 }, 50: { A: 60, B: 110, C: 109, D: 58 },
60: { A: 70, B: 130, C: 125, D: 79 }, 75: { A: 86, B: 155, C: 154, D: 100 }, 85: { A: 100, B: 176, C: 169, D: 118 }, 110: { A: 128, B: 210, C: 198, D: 139 }, pag: 247, nome: "Válvula de Retenção Horizontal" },
vertical: { 25: { A: 34, B: 54, C: 30 }, 32: { A: 43, B: 67, C: 38 }, 40: { A: 56, B: 74, C: 48 }, 50: { A: 65, B: 80, C: 54 }, 60: { A: 80, B: 110, C: 68 }, 75: { A: 102, B: 106, C: 86 },
85: { A: 122, B: 118, C: 98 }, 110: { A: 156, B: 154, C: 122 }, pag: 248, nome: "Válvula de Retenção Vertical" },
pe_crivo: { 25: { A: 34, B: 66, C: 30 }, 32: { A: 43, B: 86, C: 38 }, 40: { A: 56, B: 96, C: 48 }, 50: { A: 65, B: 107, C: 54 }, 60: { A: 80, B: 125, C: 68 }, 75: { A: 102, B: 142, C: 86 },
85: { A: 122, B: 174, C: 98 }, 110: { A: 156, B: 220, C: 122 }, pag: 249, nome: "Válvula de Sucção (de pé com crivo)" }
};
var uc = {
horizontal: { ponta: 0.2, ventre: 0.271, pescoco: 0.86, torre: 0.93, raiz: 0.29, disco0: 0.535, disco1: 0.645, disco2: 0.665, disco3: 0.772, sext0: 0.795, sext: 0.829, eixoX: 0.2254, eixoY: 0.385, eixoR: 0.08, eixoPino: 0.064 },
vertical: { oit: 0.2, bojo0: 0.29, bojo1: 0.46, cinta0: 0.575, cinta1: 0.672, junta: 0.694, oit2: 0.724, cinta: 0.98 },
pe_crivo: { oit: 0.155, bojo0: 0.24, bojo1: 0.353, cinta0: 0.443, cinta1: 0.511, junta: 0.527, aba: 0.555, abaR: 0.93, cesto0: 0.58, cestoR: 0.767, cinta: 0.99, linhas: 5, colunas: 5, janela0: 0.629, passo: 0.074, janelaH: 0.044, janelaA: 31 }
};
function vc(Kc, Lc, Mc, Nc, Oc, Pc, Qc, Rc, Sc, Tc) {
var Uc = Kc.pos.length / 3, Vc = r(m(Nc, n(Mc, o(Nc, Mc)))), Wc = p(Mc, Vc), Xc = [Qc], Yc, Zc, _c, $c = Sc.meia * Math.PI / 180, ad = [], bd = [], cd = 2 * Math.PI / Sc.colunas, dd = Math.max(1, Math.round(Tc / Sc.colunas / 2)), ed = Oc - Pc, fd = Rc - Pc;
for (Yc = 0; Yc < Sc.linhas; Yc++) Xc.push(Sc.z[Yc] - Sc.h / 2, Sc.z[Yc] + Sc.h / 2); Xc.push(fd);
var gd = Sc.h * 0.42 / Oc;
for (Zc = 0; Zc < Sc.colunas; Zc++) { var hd = (Zc + 0.5) * cd; ad.push([hd - $c, true, 0.3]); for (_c = 0; _c < dd; _c++) ad.push([hd - $c + gd + 2 * ($c - gd) * _c / Math.max(1, dd - 1), true, 1]); ad.push([hd + $c, false, 0.3]); ad.push([hd + cd / 2, false, 1]); }
var id = ad.length, jd = Xc.length;
function kd(Pd, Qd) { var Rd = ad[(Pd + id) % id][2], Sd = Xc[Qd]; if (Rd === 1 || Qd < 1 || Qd > jd - 2) return Sd; var Td = Sc.z[(Qd - 1) >> 1]; return Td + (Sd - Td) * Rd; }
function ld(Pd, Qd, Rd) { return l(Lc, l(n(Mc, Rd * j), l(n(Vc, Math.cos(Pd) * Qd * j), n(Wc, Math.sin(Pd) * Qd * j)))); }
function md(Pd, Qd) { return l(n(Vc, Math.cos(Pd) * Qd), n(Wc, Math.sin(Pd) * Qd)); }
function nd(Pd, Qd, Rd, Sd, Td, Ud, Vd, Wd) { var Xd = Kc.v(Pd, Td), Yd = Kc.v(Qd, Ud), Zd = Kc.v(Rd, Vd), _d = Kc.v(Sd, Wd); Kc.t(Xd, Yd, Zd); Kc.t(Xd, Zd, _d); }
function od(Pd, Qd) { return Qd > 0 && Qd < jd - 2 && Qd % 2 === 1 && ad[(Pd + id) % id][1]; }
Kc.abrir();
for (Zc = 0; Zc < id; Zc++) {
var pd = ad[Zc][0], qd = Zc + 1 < id ? ad[Zc + 1][0] : ad[0][0] + 2 * Math.PI, rd = md(pd, 1), sd = md(qd, 1), td = md(pd, -1), ud = md(qd, -1), vd = md((pd + qd) / 2, 1);
for (Yc = 0; Yc < jd - 1; Yc++) {
var wd = kd(Zc, Yc), xd = kd(Zc, Yc + 1), yd = kd(Zc + 1, Yc), zd = kd(Zc + 1, Yc + 1); if (od(Zc, Yc)) {
if (!od(Zc - 1, Yc)) { var Ad = md(pd + Math.PI / 2, 1); nd(ld(pd, Oc, wd), ld(pd, ed, wd), ld(pd, ed, xd), ld(pd, Oc, xd), Ad, Ad, Ad, Ad); }
if (!od(Zc + 1, Yc)) { var Bd = md(qd - Math.PI / 2, 1); nd(ld(qd, ed, yd), ld(qd, Oc, yd), ld(qd, Oc, zd), ld(qd, ed, zd), Bd, Bd, Bd, Bd); }
var Cd = n(Mc, -1); nd(ld(pd, ed, wd), ld(pd, Oc, wd), ld(qd, Oc, yd), ld(qd, ed, yd), Mc, Mc, Mc, Mc); nd(ld(pd, Oc, xd), ld(pd, ed, xd), ld(qd, ed, zd), ld(qd, Oc, zd), Cd, Cd, Cd, Cd);
continue;
}
nd(ld(pd, Oc, wd), ld(qd, Oc, yd), ld(qd, Oc, zd), ld(pd, Oc, xd), rd, sd, sd, rd); nd(ld(qd, ed, yd), ld(pd, ed, wd), ld(pd, ed, xd), ld(qd, ed, zd), ud, td, td, ud);
}
var Dd = Rc - Pc * 0.45, Ed = Oc - Pc * 0.45, Fd = r(l(vd, Mc)); nd(ld(pd, Oc, fd), ld(qd, Oc, fd), ld(qd, Oc, Dd), ld(pd, Oc, Dd), rd, sd, sd, rd); nd(ld(pd, Oc, Dd), ld(qd, Oc, Dd), ld(qd, Ed, Rc), ld(pd, Ed, Rc), Fd, Fd, Fd, Fd);
var Gd = Kc.v(ld(0, 0, Rc), Mc); Kc.t(Gd, Kc.v(ld(pd, Ed, Rc), Mc), Kc.v(ld(qd, Ed, Rc), Mc)); var Hd = n(Mc, -1), Id = Kc.v(ld(0, 0, fd), Hd); Kc.t(Id, Kc.v(ld(qd, ed, fd), Hd), Kc.v(ld(pd, ed, fd), Hd));
nd(ld(pd, ed, Qc), ld(qd, ed, Qc), ld(qd, Oc, Qc), ld(pd, Oc, Qc), Hd, Hd, Hd, Hd);
}
Kc.fechar();
var Jd = [], Kd = Kc.pos.length / 3; for (Yc = Uc; Yc < Kd; Yc++) { var Ld = [Kc.pos[Yc * 3] - Lc[0], Kc.pos[Yc * 3 + 1] - Lc[1], Kc.pos[Yc * 3 + 2] - Lc[2]], Md = o(Ld, Mc), Nd = m(Ld, n(Mc, Md)), Od = [Kc.nrm[Yc * 3], Kc.nrm[Yc * 3 + 1], Kc.nrm[Yc * 3 + 2]]; if (o(Nd, Od) < -1e-6 || (o(Od, Mc) < -0.9 && o(Nd, Nd) < ed * ed * j * j * 1.001 && Md > (Rc - Pc * 1.5) * j)) Jd.push([Yc, 1]);
else if (Md > (Qc + 1) * j && Md < (fd - 0.5) * j && o(Nd, Od) < 0.3 * Math.sqrt(o(Nd, Nd))) Jd.push([Yc, 0.88]); }
return Jd;
}
function wc(Kc, Lc) {
var Mc = Object.keys(Kc).filter(function (Rc) { return +Rc > 0; }).map(Number).sort(function (Rc, Sc) { return Rc - Sc; }), Nc = Mc.filter(function (Rc) { return Rc >= Lc - 0.5; })[0] || Mc[Mc.length - 1], Oc = Kc[Lc] ? 1 : Lc / Nc, Pc = {}, Qc;
for (Qc in Kc[Nc]) Pc[Qc] = Kc[Nc][Qc] * Oc; return { K: Pc, e: Oc, k: Nc };
}
function xc(Kc, Lc, Mc, Nc, Oc) {
var Pc = +Kc.dn || 25, Qc = Kc.variante === "pe_crivo" ? "pe_crivo" : Math.abs(Nc[1]) > 0.9 ? "vertical" : "horizontal", Rc = tc[Qc], Sc = wc(Rc, Pc), Tc = Sc.K, Uc = uc[Qc], Vc = b("HidPecaMotor", "./hidpecamotor.js");
var Wc = Lc.lod === "longe" || !Vc, Xc = Lc.lod === "icone", Yc = Wc ? 10 : Xc ? 48 : Lc.lod === "medio" ? 18 : 24, Zc = new u(), _c = new u(), $c = new u(), ad = new u(), bd = Wc ? 0 : 0.5;
var cd = i(Kc.comprimento, 0) > 0 ? i(Kc.comprimento, 0) / j : Tc.B, dd = Tc.B, ed = dd / 2, fd, gd, hd, id, jd = null;
function kd(pe, qe, re) { return l(pe, n(re, qe * j)); }
if (Qc === "horizontal") {
if (Math.abs(Nc[1]) < 0.9) Oc = r(m([0, 1, 0], n(Nc, Nc[1])));
var ld = p(Nc, Oc), md = Tc.A / 2, nd = md * Uc.pescoco, od = Math.max(Tc.C * Uc.ventre, nd * 1.03), pd = Tc.C - Math.max(od, md), qd = Tc.D / 2 * Uc.torre, rd = dd * Uc.ponta, sd = -dd * Uc.eixoX, td = pd * Uc.eixoY, ud = dd * Uc.eixoR, vd = ed - rd + 0.8; hd = pd; gd = Math.min(Jb[Pc] || md * 0.84, md * 0.86);
var wd = md * Uc.raiz, xd = Tc.D / 2 * 1.0, yd = (vd * vd + (od - nd) * (od - nd)) / (2 * (od - nd));
var zd = function (pe, qe, re) {
var se = Math.sqrt(qe * qe + re * re), te = Math.min(Math.abs(pe), vd), ue = od - yd + Math.sqrt(Math.max(0, yd * yd - te * te)), ve = Math.max(se - ue, Math.abs(pe) - vd), we = Vc.cilindro(qe - pd * Uc.disco0 / 2 - 0.4, Math.sqrt(pe * pe + re * re), pd * Uc.disco0 / 2 + 0.4, qd, 0.4);
var xe = Vc.junta(ve, we, wd), ye = pe - sd, ze = qe - td; return Vc.junta(xe, Vc.cilindro(re + xd / 2, Math.sqrt(ye * ye + ze * ze), xd / 2, ud, 0.6), wd * 0.5);
};
if (!Wc) {
var Ad = md * (Xc ? 0.075 : Lc.lod === "medio" ? Zb : Yb), Bd = Math.max(3, Ad * 0.8), Cd = Math.max(od, qd, xd) + Bd, Dd = Vc.fundido(zd, [-vd - Bd, -od - Bd, -Cd, vd + Bd, pd * Uc.disco0 + Bd, Cd], Ad, _b(Xc ? "icone" : "", vd, vd, md)); ac(Zc, Dd, Mc, Nc, Oc, ld);
} else { A(Zc, v(kd(Mc, -vd, Nc), Nc), ia([[0, 0], [0, nd], [vd, od], [2 * vd, nd], [2 * vd, 0]]), Yc, false); A(Zc, v(Mc, Oc), ia([[0, 0], [0, qd], [pd * Uc.disco0, qd], [pd * Uc.disco0, 0]]), Yc, false); }
[1, -1].forEach(function (pe) { Tb(Zc, _c, kd(Mc, pe * ed, Nc), n(Nc, -pe), md / Math.cos(Math.PI / 6) / Xb.ponta.quina, rd / Xb.ponta.aro, gd, Yc, Wc, 6, Xc ? rd * 1.7 : 0, Xc, Qb(n(Nc, -pe), Oc, 6), 0.16, true); });
var Ed = pd * Uc.disco0, Fd = pd * Uc.disco1, Gd = pd * Uc.disco2, Hd = pd * Uc.disco3, Id = pd * Uc.sext0, Jd = Tc.D / 2;
A(_c, v(kd(Mc, Ed - 0.3, Oc), Oc), ia([[0, 0], [0, Jd * 0.985], [0.5, Jd], [Fd - Ed + 0.1, Jd], [Fd - Ed + 0.3, Jd * 0.99], [Fd - Ed + 0.3, 0]]), Yc, false);
A($c, v(kd(Mc, Fd - 0.1, Oc), Oc), ia([[0, 0], [0, Jd * 0.93], [Gd - Fd + 0.2, Jd * 0.93], [Gd - Fd + 0.2, 0]]), Yc, false);
A(_c, v(kd(Mc, Gd, Oc), Oc), ia([[0, 0], [0, Jd], [(Hd - Gd) * 0.45, Jd], [(Hd - Gd) * 0.45, 0]]), Yc, false);
A(Zc, v(kd(Mc, Gd + (Hd - Gd) * 0.43, Oc), Oc), ia([[0, 0], [0, Jd * 0.998], [(Hd - Gd) * 0.32, Jd * 0.99], [(Hd - Gd) * 0.52, Jd * 0.94], [(Hd - Gd) * 0.6, Jd * 0.86], [Id - Gd - (Hd - Gd) * 0.4, Jd * Uc.sext * 0.92], [Id - Gd - (Hd - Gd) * 0.4, 0]]), Yc, false);
Ob(Zc, kd(Mc, Hd + (Id - Hd) * 0.3, Oc), Oc, [[0, 0], [0, Jd * Uc.sext], [(pd - Id) * 0.94, Jd * Uc.sext * 0.97], [pd - Hd - (Id - Hd) * 0.3, Jd * Uc.sext * 0.88], [pd - Hd - (Id - Hd) * 0.3, 0]], 6, Qb(Oc, Nc, 6), bd * 0.35, Xc);
var Kd = l(l(kd(Mc, sd, Nc), n(Oc, td * j)), n(ld, -xd * j)), Ld = n(ld, -1); A(_c, v(kd(Kd, -0.6, Ld), Ld), ia([[0, 0], [0, ud * 0.98], [1.1, ud * 0.98], [1.4, ud * 0.9], [1.4, 0]]), Wc ? 8 : Yc, false);
Ob(_c, kd(Kd, 0.8, Ld), Ld, [[0, 0], [0, dd * Uc.eixoPino], [dd * 0.05, dd * Uc.eixoPino], [dd * 0.062, dd * Uc.eixoPino * 0.86], [dd * 0.062, 0]], 6, Qb(Ld, Oc, 6), bd, Xc);
if (!Wc && (Xc || Lc.lod === "perto") && Sc.e === 1) {
var Md = md * 0.44, Nd = [{ linhas: zc(md * 1.15, md * 0.4), h: Md, u: 0, v: md * 0.12 }]; if (cc[Pc]) Nd.push({ b: cc[Pc], h: md * 0.72, u: 0, v: Math.min(td, pd * 0.36) }); dc(Zc, { conta: zd, zMax: Cd }, Nd, Mc, Nc, Oc);
}
} else {
var Od = n(Nc, -1), Pd = Qc === "pe_crivo" ? kd(Mc, cd / 2, Nc) : kd(Mc, ed, Nc), Qd = Tc.A / 2, Rd = Tc.C / 2, Sd = Rd / Math.cos(Math.PI / 8), Td = dd * Uc.oit; hd = Qd; gd = Math.min(Jb[Pc] || Rd * 0.86, Rd * 0.88);
var Ud = Wc ? 0 : Td * 1.5, Vd = gd + 0.6 * Math.max(1, gd / 12) + 0.45, Wd = Wc ? [[Td * 0.7, 0], [Td * 0.7, Rd * 0.9], [Td * 0.92, Rd]] : [[Ud + 0.3, 0], [Ud + 0.3, Vd], [Td * 0.7, Vd], [Td * 0.7, Math.max(Vd + 0.2, Rd * 0.96)], [Td * 0.92, Rd]], Xd = Wc ? 2 : Xc ? 8 : 4, Yd = dd * Uc.bojo0, Zd = dd * Uc.bojo1, _d = dd * Uc.cinta0, $d = dd * Uc.cinta1, ae = Rd * Uc.cinta, be;
for (id = 1; id <= Xd; id++) { be = id / Xd; Wd.push([Td * 0.92 + (Yd - Td * 0.92) * (1 - Math.cos(be * Math.PI / 2)) * 0.6 + (Yd - Td * 0.92) * 0.4 * be, Rd + (Qd - Rd) * Math.sin(be * Math.PI / 2)]); }
for (id = 0; id <= Xd; id++) { be = id / Xd; Wd.push([Zd + (_d - Zd) * (0.75 * be + 0.25 * be * be), Qd - (Qd - ae) * (1 - Math.cos(be * Math.PI / 2))]); }
Wd.push([$d, ae], [$d, 0]);
A(Zc, v(Pd, Od), ia(Wd), Yc + 6, false);
Tb(Zc, _c, Pd, Od, Sd / Xb.ponta.quina, Td / Xb.ponta.aro, gd, Yc, Wc, 8, Ud, Xc, Qb(Od, Oc, 8) + Math.PI / 8, 0.2, true);
var ce = Qc === "vertical" ? ae * 1.03 : (ae + Qd * Uc.abaR) / 2; A($c, v(kd(Pd, $d - 0.1, Od), Od), ia([[0, 0], [0, ce], [dd * Uc.junta - $d + 0.2, ce], [dd * Uc.junta - $d + 0.2, 0]]), Yc, false);
if (Qc === "vertical") {
var de = dd * Uc.junta, ee = dd * Uc.oit2; A(Zc, v(kd(Pd, de, Od), Od), ia([[0, 0], [0, ae * 0.985], [(ee - de) * 0.5, ae * 0.97], [ee - de + 0.4, Rd * 0.985], [ee - de + 0.4, 0]]), Yc, false);
Tb(Zc, _c, kd(Pd, dd, Od), Nc, Sd / Xb.ponta.quina, (dd - ee) / Xb.ponta.aro, gd, Yc, Wc, 8, 0, Xc, Qb(Nc, Oc, 8) + Math.PI / 8, 0.2, true);
} else {
var fe = Qd * Uc.abaR, ge = Qd * Uc.cestoR, he = dd * Uc.junta, ie = dd * Uc.aba, je = dd * Uc.cesto0, ke = []; A(Zc, v(kd(Pd, he, Od), Od), ia([[0, 0], [0, fe * 0.985], [0.4, fe], [ie - he, fe], [je - he + 0.5, ge * 1.02], [je - he + 0.5, 0]]), Yc, false);
for (id = 0; id < Uc.linhas; id++) ke.push(dd * (Uc.janela0 + Uc.passo * id));
if (Wc) A(Zc, v(kd(Pd, je, Od), Od), ia([[0, 0], [0, ge], [dd - je, ge], [dd - je, 0]]), Yc, false); else jd = vc(Zc, Pd, Od, Oc, ge, Math.max(1.6, ge * 0.13), je + 0.2, dd, { linhas: Uc.linhas, colunas: Uc.colunas, z: ke, h: dd * Uc.janelaH, meia: Uc.janelaA }, Xc ? 60 : Lc.lod === "medio" ? 20 : 30);
}
if (!Wc && (Xc || Lc.lod === "perto") && Sc.e === 1) {
var le = dd * (Uc.bojo0 + Uc.bojo1) / 2 - dd * 0.004, me = p(Nc, Oc), ne = Qd * 0.29;
var oe = Vc.relevo(function (pe, qe, re) { return Math.sqrt(pe * pe + re * re) - yc(Wd, le - qe); }, Vc.palavra("DOCOL", ne), Qd + 4, { larg: ne * 0.2, alt: ne * 0.11, passo: ne * 0.45 });
if (oe.idx.length) ac(Zc, oe, kd(Pd, le, Od), me, Nc, Oc);
}
}
if (Qc !== "pe_crivo") { if (Kc.material === "pvc_soldavel" && !Kc.base) ic(ad, Mc, Nc, Kc.dn, ed, cd / 2, (Qc === "horizontal" ? Tc.A : Tc.C) / 2, Yc); else if (!Kc.base) rc(_c, Mc, Nc, ed, cd / 2, gd, Yc); }
if (jd) jd.forEach(function (pe) { Ub(Zc, pe[0], pe[1]); }); Vb(Zc); Vb(_c);
fd = [ja(Zc, "latao_fundido"), ja(_c, "latao")]; if ($c.idx.length) fd.push(ja($c, Qc === "horizontal" ? "anel" : "vedacaoVermelha")); if (ad.idx.length) fd.push(ja(ad, "adaptador"));
return { partes: fd, frente: Oc, aConferir: Sc.e !== 1, comprimento: cd * j,
cotas: { origem: "catalogo", fonte: "Docol, Catálogo Geral, pág. " + Rc.pag + " — " + Rc.nome, faceAFace: Tc.B, corpo: Qc === "horizontal" ? Tc.A : Tc.A, altura: Qc === "horizontal" ? Tc.C : Tc.A, topoHaste: hd, sextavado: Qc === "horizontal" ? Tc.A : Tc.C,
aConferir: Sc.e !== 1 ? "DN " + Pc + " fora da ficha: proporção do DN " + Sc.k : "discos, bojo, parafuso do eixo e janelas do crivo lidos no desenho da ficha (ela cota comprimento, altura, bojo e faces)" } };
}
function yc(Kc, Lc) { for (var Mc = 1; Mc < Kc.length; Mc++) if (Kc[Mc][0] >= Lc && Kc[Mc][0] > Kc[Mc - 1][0]) { var Nc = (Lc - Kc[Mc - 1][0]) / (Kc[Mc][0] - Kc[Mc - 1][0]); return Kc[Mc - 1][1] + (Kc[Mc][1] - Kc[Mc - 1][1]) * Math.max(0, Nc); } return 0; }
function zc(Kc, Lc) { var Mc = -Kc / 2, Nc = Kc / 2, Oc = Mc + Lc * 0.95, Pc = Lc * 0.2; return [[[Mc, 0], [Oc, Lc / 2], [Oc, Pc], [Nc, Pc], [Nc, -Pc], [Oc, -Pc], [Oc, -Lc / 2], [Mc, 0]]]; }
var Ac = { "25": { A: 86.5, B: 65.5, cod: "98934" }, "32": { A: 96, B: 73.7, cod: "98935" } };
function Bc(Kc, Lc, Mc, Nc, Oc, Pc) {
var Qc = Lc.lod === "longe" ? 8 : 20, Rc = new u(), Sc = new u(), Tc = new u(), Uc = p(Nc, Oc);
var Vc = Q("pvc_soldavel", "luva", Kc.dn), Wc = Vc.od, Xc = Wc / 2 * 1.55;
var Yc = i(Kc.comprimento, 0) > 0 ? i(Kc.comprimento, 0) / j : Xc * 3.7, Zc = Yc / 2;
var _c = Math.min(Vc.pb + 4, Yc * 0.3), $c = Xc * 1.12, ad = Math.min(Math.max(Xc * 0.6, 8), Yc * 0.17);
var bd = l(Mc, n(Nc, -Zc * j));
[1, -1].forEach(function (od) {
var pd = l(Mc, n(Nc, od * Zc * j)), qd = n(Nc, -od), rd = [];
ga(rd, 0, +1, Vc); rd.push([Vc.pb + fa(Vc), Wc / 2 * 0.98], [_c, Wc / 2 * 0.98], [_c, 0]);
A(Rc, v(pd, qd), ia(rd), Qc, false);
A(Rc, v(l(pd, n(qd, (_c - 0.5) * j)), qd), ia([[0, 0], [0, $c * 0.96], [$c * 0.06, $c], [ad - $c * 0.06, $c], [ad, $c * 0.96], [ad, 0]]), Lc.lod === "longe" ? 8 : 16, false);
A(Rc, v(l(pd, n(qd, (_c + ad - 0.5) * j)), qd), ia([[0, 0], [0, $c * 0.9], [Xc * 0.18, $c * 0.9], [Xc * 0.18, 0]]), Qc, false);
});
var cd = _c + ad + Xc * 0.18, dd = Yc - 2 * cd;
A(Rc, v(l(bd, n(Nc, cd * j)), Nc), ia([[0, 0], [0, Xc * 0.86], [dd * 0.08, Xc], [dd * 0.92, Xc], [dd, Xc * 0.86], [dd, 0]]), Qc + 6, false);
var ed = Xc * 0.4, fd = Xc * 0.34, gd = Xc * 0.46, hd = Xc * 0.42, id = Xc * 0.95;
A(Rc, v(Mc, Oc), ia([[0, 0], [0, fd * 1.15], [id, fd * 1.15], [id + ed, fd], [id + ed, 0]]), Qc, false);
A(Sc, v(l(Mc, n(Oc, (id + ed * 0.6) * j)), Oc), ia([[0, 0], [0, gd], [hd, gd], [hd, 0]]), Qc + 4, false);
var jd = id + ed * 0.6, kd = Xc * 0.95, ld = Xc * 0.55, md = Xc * 0.42, nd = Xc * 0.5;
[1, -1].forEach(function (od) {
var pd = [[0, 0], [gd * 0.9, 0], [gd + kd, ld], [gd + kd, ld + md], [gd * 0.9, hd]].map(function (ud) { return [ud[0] * od, ud[1]]; });
var qd = 0, rd, sd; for (rd = 0; rd < pd.length; rd++) { sd = (rd + 1) % pd.length; qd += pd[rd][0] * pd[sd][1] - pd[sd][0] * pd[rd][1]; }
var td = pd.map(function (ud) { return l(l(Mc, n(Oc, (jd + ud[1]) * j)), l(n(Nc, ud[0] * j), n(Uc, -nd / 2 * j))); });
if (qd < 0) { td.reverse(); pd.reverse(); }
if (o(p(Nc, Oc), Uc) < 0) { td.reverse(); pd.reverse(); }
Cb(Tc, td, n(Uc, nd * j), pd);
});
return { partes: [ja(Rc, "corpo"), ja(Sc, "alavanca"), ja(Tc, "alavanca")], frente: Oc, aConferir: true, comprimento: Yc * j,
cotas: { corpo: Xc * 2, altura: id + ed + hd + ld + md, bolsa: Vc.pb, origem: "proporcao", fonte: null, aConferir: "registro de esfera sem família medida neste DN: corpo, porcas e borboleta em proporção do desenho do produto; confira no catálogo" } };
}
var Cc = {
registro_pressao: { B: 88, S: 85, J: 95, rb: 16, pag: 232, cod: "00494700", nome: "Registro BaseTec PVC cerâmico 1/2 volta", haste: 4.8, ponta: 3.9, z0: 69, rosca: [53.6, 68.6, 11.7],
meio: 14.3,
corpo: [[-14.6, 9, 6], [-14.2, 13, 9], [-12.6, 16.4, 12], [-9.6, 19.2, 14.8], [-5.6, 21.3, 16.8], [-1, 22.6, 17.9], [3, 23.4, 18.3], [10, 24.6, 18.4], [15.5, 24.2, 18.5], [18, 22.6, 18.6], [21, 20.9, 18.8], [25, 19.8, 19.1], [29, 19.4, 19.3], [31, 19.4, 19.4]],
torno: [[30.5, 19.4], [31.5, 19.5], [42, 19.5], [42.8, 19.2], [43, 18.7], [43, 18.2], [45.4, 18.2], [46, 17.6], [46, 0]], sext: [45.8, 53.8, 14], marca: [22, 19.2, 0.9] },
registro_gaveta: { B: 84, S: 86.5, J: 99, rb: 17.6, pag: 235, cod: "00536100", nome: "Registro tipo gaveta BaseTec PVC 1/4 de volta", haste: 4.9, ponta: 4, z0: 74.5, rosca: null,
corpo: [[-23.6, 20, 19.5], [-23.5, 21.5, 21], [-22.6, 22.6, 22.2], [-20, 23.2, 22.9], [-17, 24.3, 23.2], [-14, 25.6, 23.4], [-8, 26.4, 23.6], [0, 26.6, 23.7], [8, 26.4, 23.8], [14, 25.7, 23.9], [18, 24.9, 24], [23, 24.5, 24.2], [28, 24.6, 24.6]],
torno: [[27.5, 24.6], [29.4, 24.9], [30.4, 24.6], [30.6, 24], [51.6, 24], [53, 23.4], [53.8, 22], [54, 20], [54, 13.4], [54.4, 12.9], [58, 12.4], [73, 12.2], [74.3, 11.6], [74.8, 10.4], [74.8, 0]], sext: null, marca: [21, 24.4, 0.75] }
};
function Dc(Kc, Lc, Mc, Nc, Oc, Pc) {
var Qc = p(Nc, Mc), Rc = Oc.length, Sc = -1, Tc, Uc, Vc;
function Wc(dd) { var ed = Math.sqrt(dd[0] * dd[0] + dd[1] * dd[1] + dd[2] * dd[2]) || 1; return [dd[0] / ed, dd[1] / ed, dd[2] / ed]; }
var Xc = Oc.map(function (dd, ed) { var fd = ed ? Wc([dd[0] - Oc[ed - 1][0], dd[1] - Oc[ed - 1][1], dd[2] - Oc[ed - 1][2]]) : null, gd = ed < Rc - 1 ? Wc([Oc[ed + 1][0] - dd[0], Oc[ed + 1][1] - dd[1], Oc[ed + 1][2] - dd[2]]) : fd; fd = fd || gd; return [fd[0] + gd[0], fd[1] + gd[1], fd[2] + gd[2]]; });
Kc.abrir();
var Yc = Kc.v(l(Lc, n(Nc, Oc[0][0] * j)), n(Nc, -1));
for (Tc = 0; Tc < Rc; Tc++) {
var Zc = Oc[Tc], _c = Kc.pos.length / 3;
for (Uc = 0; Uc < Pc; Uc++) { Vc = 2 * Math.PI * Uc / Pc; var $c = Math.cos(Vc), ad = Math.sin(Vc); Kc.v(l(Lc, l(n(Nc, Zc[0] * j), l(n(Mc, Zc[1] * $c * j), n(Qc, Zc[2] * ad * j)))), r(l(l(n(Mc, Zc[2] * $c * Xc[Tc][0]), n(Qc, Zc[1] * ad * Xc[Tc][0])), n(Nc, -(Xc[Tc][1] * Zc[2] * $c * $c + Xc[Tc][2] * Zc[1] * ad * ad))))); }
for (Uc = 0; Uc < Pc; Uc++) { var bd = (Uc + 1) % Pc; if (!Tc) Kc.t(Yc, _c + bd, _c + Uc); else { Kc.t(Sc + Uc, Sc + bd, _c + bd); Kc.t(Sc + Uc, _c + bd, _c + Uc); } }
Sc = _c;
}
var cd = Kc.v(l(Lc, n(Nc, Oc[Rc - 1][0] * j)), Nc); for (Uc = 0; Uc < Pc; Uc++) Kc.t(cd, Sc + Uc, Sc + (Uc + 1) % Pc);
Kc.fechar();
}
function Ec(Kc, Lc, Mc, Nc, Oc) {
var Pc = Cc[Kc.acessorio], Qc = i(Kc.dn, 25) / 25, Rc = Lc.lod === "longe", Sc = Lc.lod === "icone", Tc = Rc ? 12 : Sc ? 48 : Lc.lod === "medio" ? 20 : 28, Uc = new u(), Vc = new u(), Wc = Pc.B / 2, Xc, Yc = [], Zc = [];
var _c = i(Kc.comprimento, 0) > 0 ? i(Kc.comprimento, 0) / j : Pc.B * Qc, $c = p(Nc, Oc);
function ad(wd) { return wd.map(function (xd) { return xd.map(function (yd) { return yd * Qc; }); }); }
function bd(wd) { return l(Mc, n(Oc, wd * Qc * j)); }
Dc(Uc, Mc, Nc, Oc, ad(Rc ? Pc.corpo.filter(function (wd, xd) { return xd % 2 === 0 || xd === Pc.corpo.length - 1; }) : Pc.corpo), Tc);
var cd = Wc - 20, dd = Uc.pos.length / 3;
[1, -1].forEach(function (wd) {
A(Uc, v(l(Mc, n(Nc, wd * cd * Qc * j)), n(Nc, wd)), ia(ad([[0, 0], [0, Pc.rb - 0.5], [19.2, Pc.rb - 0.1], [19.8, Pc.rb - 0.4], [20, Pc.rb - 0.9], [20, 13.3], [19.4, 12.6], [1.5, 12.5], [1.5, 0]])), Tc, false);
});
if (Pc.meio) A(Uc, v(l(Mc, n(Nc, -(cd + 0.5) * Qc * j)), Nc), ia(ad([[0, 0], [0, Pc.meio], [2 * cd + 1, Pc.meio], [2 * cd + 1, 0]])), Tc, false);
if (!Rc) for (Xc = dd; Xc < Uc.pos.length / 3; Xc++) { var ed = m([Uc.pos[Xc * 3], Uc.pos[Xc * 3 + 1], Uc.pos[Xc * 3 + 2]], Mc), fd = Math.abs(o(ed, Nc)) / j / Qc, gd = l(ed, n(Nc, -o(ed, Nc))), hd = Math.sqrt(o(gd, gd)) / j / Qc; if (hd < 12.7 && fd < Wc - 0.3) Ub(Uc, Xc, fd < Wc - 17 ? 0.45 : 0.22); }
A(Uc, v(Mc, Oc), ia([[Pc.torno[0][0] * Qc, 0]].concat(ad(Pc.torno))), Tc, false);
if (Pc.sext) Ob(Uc, bd(Pc.sext[0]), Oc, ad([[0, 0], [0, Pc.sext[2]], [Pc.sext[1] - Pc.sext[0] - 0.8, Pc.sext[2]], [Pc.sext[1] - Pc.sext[0], Pc.sext[2] * 0.93], [Pc.sext[1] - Pc.sext[0], 0]]), 6, 0, Rc ? 0 : 0.5, Sc);
if (Pc.rosca) {
var id = Pc.rosca, jd = [[0, 0], [0, id[2] * 0.92]]; if (Rc) jd.push([0.4, id[2]], [id[1] - id[0], id[2]]); else Sb(jd, 0.4, id[1] - id[0], id[2], 0.8, 1.6);
jd.push([id[1] - id[0] + 0.5, id[2] * 0.9], [id[1] - id[0] + 1, id[2] * 0.86], [id[1] - id[0] + 1, 0]); A(Uc, v(bd(id[0]), Oc), ia(ad(jd)), Tc, false);
}
A(Vc, v(bd(Pc.z0), Oc), ia(ad([[0, 0], [0, Pc.haste], [Pc.S - Pc.z0 - 0.5, Pc.haste], [Pc.S - Pc.z0, Pc.haste * 0.9], [Pc.S - Pc.z0 + 1.2, Pc.ponta * 0.84], [Pc.S - Pc.z0 + 1.2, 0]])), Rc ? 8 : 24, false);
if (Rc) A(Vc, v(bd(Pc.S + 1), Oc), ia(ad([[0, 0], [0, Pc.ponta], [Pc.J - Pc.S - 1, Pc.ponta], [Pc.J - Pc.S - 1, 0]])), 8, false);
else {
var kd = t(Oc), ld = p(Oc, kd); for (Xc = 0; Xc < 32; Xc++) { var md = Math.PI * Xc / 16, nd = Pc.ponta * Qc * (Xc % 2 ? 0.86 : 1); Yc.push([Math.cos(md) * nd, Math.sin(md) * nd]); Zc.push(l(bd(Pc.S + 1), l(n(kd, Yc[Xc][0] * j), n(ld, Yc[Xc][1] * j)))); }
Cb(Vc, Zc, n(Oc, (Pc.J - Pc.S - 1) * Qc * j), Yc);
}
Vb(Uc);
var od = [ja(Uc, "corpoBranco"), ja(Vc, "latao")], pd = h();
if (pd && !Rc && Lc.lod !== "medio") {
var qd = 4.4 * Qc, rd = qd * 3.1, sd = Pc.marca[1] * Qc, td = pd.faixa(bd(Pc.marca[0]), Oc, $c, (sd + 0.25) * j, -qd / 2 * j, qd / 2 * j, rd / sd, 12, 1, null, true), ud = new u();
ud.pos = td.pos; ud.nrm = td.nrm; ud.idx = td.idx; ud.uv = td.uv; ud.cascas = []; od.push({ papel: "marca", malha: ud, texto: "DOCOL", aspecto: rd / qd, cor: "#CFD1CF" });
}
if (!Kc.base && _c > Pc.B * Qc + 0.5) {
var vd = new u(); [1, -1].forEach(function (wd) { A(vd, v(l(Mc, n(Nc, wd * (Wc - 17) * Qc * j)), n(Nc, wd)), [[0, 0], [0, 12.45 * Qc * j], [(_c / 2 - (Wc - 17) * Qc) * j, 12.45 * Qc * j], [(_c / 2 - (Wc - 17) * Qc) * j, 0]], Rc ? 8 : 20, false); }); od.push(ja(vd));
}
return { partes: od, frente: Oc, aConferir: Qc !== 1, comprimento: _c * j,
cotas: { corpo: 2 * Pc.rb * Qc, altura: (Pc.rb + Pc.J) * Qc, topoHaste: Pc.J * Qc, bolsa: 18.5 * Qc, faceAFace: Pc.B * Qc, origem: "catalogo", fonte: "Docol, Catálogo Geral, pág. " + Pc.pag + " — " + Pc.nome + " (" + Pc.cod + ")", aConferir: Qc !== 1 ? "a ficha só tem o de 25 mm: proporção do DE" : "curvas do corpo lidas no desenho da ficha" } };
}
function Fc(Kc, Lc, Mc, Nc, Oc, Pc) {
var Qc = Lc.frente ? r(s(Lc.frente)) : null;
if (!Qc || Math.abs(o(Qc, Nc)) > 0.5) Qc = Math.abs(Nc[1]) > 0.9 ? [0, 0, 1] : r(p([0, 1, 0], Nc));
Qc = r(m(Qc, n(Nc, o(Qc, Nc))));
var Rc = Lc.lod === "longe" ? 8 : 20, Sc = new u(), Tc = new u();
var Uc = H[Pc] === "soldavel" ? Pc : "pvc_soldavel", Vc = Q(Uc, "luva", Kc.dn);
var Wc = ((c().pecas || {}).registro || {})[Kc.acessorio === "registro_pressao" ? "registro_pressao" : "registro_gaveta"] || {}, Xc = Wc[String(Kc.dn)] || null;
var Yc = Xc ? Xc.corpo / 2 : Vc.od / 2 * 1.2, Zc = Xc ? Xc.altura - Xc.corpo / 2 : Oc * 1.1 + 22;
var _c = i(Kc.comprimento, 0) > 0 ? i(Kc.comprimento, 0) / j : 2 * (Vc.pb + 5 + 0.22 * Vc.od) + Yc * 1.5, $c = _c / 2;
var ad = Math.min(Vc.pb + 5, _c * 0.3), bd = Math.min(Math.max(6, 0.22 * Vc.od), _c * 0.1);
[1, -1].forEach(function (Cd) {
var Dd = l(Mc, n(Nc, Cd * $c * j)), Ed = n(Nc, -Cd), Fd = [];
ga(Fd, 0, +1, Vc); Fd.push([Vc.pb + fa(Vc), Vc.od / 2 * 0.94], [ad, Vc.od / 2 * 0.94], [ad, 0]);
A(Sc, v(Dd, Ed), ia(Fd), Rc, false);
A(Sc, v(l(Dd, n(Ed, (ad - 0.5) * j)), Ed), ia([[0, 0], [0, Vc.od / 2 * 1.12], [bd, Vc.od / 2 * 1.12], [bd, 0]]), 6, false);
});
var cd = _c - 2 * (ad + bd) + 2;
A(Sc, v(l(Mc, n(Nc, -cd / 2 * j)), Nc), ia([[0, 0], [0, Yc * 0.8], [cd * 0.18, Yc], [cd * 0.82, Yc], [cd, Yc * 0.8], [cd, 0]]), Rc, false);
var dd = Kc.acessorio === "valvula_retencao" ? Ac[String(Kc.dn)] : null;
if (dd) {
var ed = dd.B / 2, fd = ed * 0.83, gd = Vc.od / 2 * 1.1, hd = _c, id = [], jd;
var kd = [[0, 0], [0, gd], [hd * 0.1, gd], [hd * 0.1, fd], [hd * 0.14, ed * 0.9]];
for (jd = 0; jd < 7; jd++) { var ld = hd * (0.17 + jd * 0.055); kd.push([ld, ed], [ld + hd * 0.03, ed], [ld + hd * 0.03, ed * 0.955], [ld + hd * 0.055, ed * 0.955]); }
kd.push([hd * 0.56, ed], [hd * 0.6, fd], [hd * 0.78, fd * 0.97], [hd * 0.86, gd * 1.04], [hd * 0.9, gd], [hd, gd], [hd, 0]);
A(Sc, v(l(Mc, n(Nc, -$c * j)), Nc), ia(kd), Rc + 8, false);
return { partes: [ja(Sc, "corpo")], frente: Qc, comprimento: _c * j, aConferir: Math.abs(_c - dd.A) > 1 ? "o face a face da peça (" + _c.toFixed(1) + " mm) não é o da ficha (" + dd.A + " mm)" : false,
cotas: { corpo: dd.B, comprimento: dd.A, origem: "catalogo", fonte: "Amanco Wavin FTC000021, pág. 4, cód. " + dd.cod } };
}
if (Kc.acessorio === "valvula_retencao") {
A(Sc, v(Mc, Qc), ia([[0, 0], [0, Yc * 0.75], [Yc * 1.25, Yc * 0.75], [Yc * 1.25, 0]]), 6, false);
return { partes: [ja(Sc, "corpo")], frente: Qc, aConferir: true, comprimento: _c * j, cotas: { corpo: Yc * 2, altura: Yc * 2.25, bolsa: Vc.pb, origem: "proporcao", fonte: null, aConferir: "retenção de PVC: tampa em proporção declarada" } };
}
var md = Kc.acessorio !== "registro_pressao" || Kc.variante === "acabamento";
if (md) A(Sc, v(Mc, Qc), ia([[0, 0], [0, Yc * 0.9], [Zc * 0.3, Yc * 0.9], [Zc * 0.3, 0]]), 6, false);
if (md) A(Sc, v(l(Mc, n(Qc, Zc * 0.3 * j)), Qc), ia([[0, 0], [0, Yc * 1.05], [Zc * 0.03, Yc * 1.15], [Zc * 0.1, Yc * 1.15], [Zc * 0.13, Yc * 0.95], [Zc * 0.13, Yc * 0.68],
[Zc * 0.48, Yc * 0.68], [Zc * 0.51, Yc * 0.5], [Zc * 0.56, Yc * 0.5], [Zc * 0.56, Yc * 0.3], [Zc * 0.6, Yc * 0.3], [Zc * 0.6, 0]]), Rc, false);
var nd = Kc.variante === "acabamento";
if (!nd && Kc.acessorio === "registro_pressao") {
var od = new u(), pd = new u(), qd = Gb.registro_pressao, rd = (Yc * 2) / (qd.rCast * 2), sd = {};
Object.keys(qd).forEach(function (Cd) { var Dd = qd[Cd]; sd[Cd] = typeof Dd === "number" ? Dd * rd : (Array.isArray(Dd) ? Dd.map(function (Ed) { return Ed * rd; }) : Dd); });
Hb(Sc, od, pd, Mc, Qc, sd, Yc * 0.7, Rc);
var td = [ja(Sc, "corpo"), ja(od, "porca"), ja(pd, "latao")];
return { partes: td, frente: Qc, aConferir: true, comprimento: _c * j,
cotas: { corpo: Yc * 2, altura: sd.topo + Yc, bolsa: Vc.pb, origem: Xc ? "catalogo" : "proporcao", fonte: Xc ? J(Xc.f, Xc.pag) : null, aConferir: "castelo na forma da base Deca de pressão, na escala do corpo de PVC" } };
} else if (!nd) {
var ud = t(Qc), vd = p(ud, Qc);
yb(Sc, l(Mc, n(Qc, Zc * 0.88 * j)), [ud, Qc, vd], [Yc * 0.62 * j, Zc * 0.12 * j, Yc * 0.13 * j]);
} else {
var wd = Oc * 0.6 + 22, xd = Zc * 0.6;
A(Tc, v(l(Mc, n(Qc, xd * j)), Qc), ia([[0, 0], [0, wd], [2.5, wd], [8, wd * 0.72], [14, Yc * 0.6], [14, 0]]), Rc + 8, false);
var yd = l(Mc, n(Qc, (xd + 14) * j));
A(Tc, v(yd, Qc), ia([[0, 0], [0, 7], [18, 6], [24, 0]]), Rc, false);
var zd = t(Qc), Ad = p(Qc, zd);
[zd, n(zd, -1), Ad, n(Ad, -1)].forEach(function (Cd) { A(Tc, v(l(yd, n(Qc, 14 * j)), Cd), ia([[0, 0], [0, 3.2], [17, 3.2], [19, 2.2], [19, 0]]), 8, false); });
}
var Bd = [ja(Sc, "corpo")]; if (Tc.idx.length) Bd.push(ja(Tc, "cromado"));
return { partes: Bd, frente: Qc, aConferir: true, comprimento: _c * j,
cotas: { corpo: Yc * 2, altura: Zc + Yc, bolsa: Vc.pb, origem: Xc ? "catalogo" : "proporcao", fonte: Xc ? J(Xc.f, Xc.pag) : null, aConferir: "castelo, porcas e chave em proporção declarada" } };
}
function Gc(Kc, Lc, Mc, Nc, Oc, Pc) {
var Qc = Pc && Pc.lod, Rc = z, Sc; z = xa || Qc === "longe" || (Pc && Pc.semPele) ? 0 : (Qc === "icone" || (Pc && Pc.fino) ? 2 : 1);
try { Sc = Hc(Kc, Lc, Mc, Nc, Oc, Pc); } finally { var Tc = z; z = Rc; }
var Uc = Sc && Sc.cotas, Vc = Uc && Number(Uc.L), Wc = Uc && Number(Uc.pb);
if (Tc && Sc && Sc.partes && Vc > 0 && Wc > 0 && Kc !== "joelho_bucha" && Kc !== "adaptador_caixa") {
var Xc = b("HidPecaMotor", "./hidpecamotor.js"), Yc = r(s(Oc)), Zc = Vc / 2 * j, _c = { dir: n(Yc, -1), z: Zc, pb: Wc * j, dn: Mc, rBoca: Uc.od / 2 };
if (Xc) Xc.interior(Sc.partes, Kc === "cap" ? [_c] : [_c, { dir: Yc, z: Zc, pb: Math.min(Wc, Vc - Wc) * j, dn: Mc, rBoca: Uc.od / 2 }], l(s(Nc), n(Yc, Zc)), 0);
}
return Sc;
}
function Hc(Kc, Lc, Mc, Nc, Oc, Pc) {
Pc = Pc || {};
var Qc = Lc === "pvc_soldavel" && !Pc.semReal ? b("HidGeoRealAgua", "./biminstgeoreal-agua.js") : null;
if (Qc && Qc.simples) { var Rc = Qc.simples(Jc, Kc, Lc, Mc, Nc, Oc, Pc); if (Rc) return Rc; }
var Sc = r(s(Oc)), Tc = s(Nc), Uc = new u(), Vc = new u(), Wc, Xc = ka(Pc.lod, 20), Yc = [];
if (Kc === "cap") {
Wc = Q(Lc, "cap", Mc); var Zc = [], _c = Wc.L;
ga(Zc, 0, +1, Wc);
if (Lc === "cpvc" || Lc === "ppr") {
var $c = Wc.od / 2, ad = Math.max(Wc.pb + 0.5, _c - $c * 0.4), bd = _c - ad;
Zc.push([ad, $c], [ad + bd * 0.5, $c * 0.92], [ad + bd * 0.82, $c * 0.72], [ad + bd * 0.96, $c * 0.42], [_c, 0]);
} else Zc.push([_c - 3, Wc.od / 2 * 0.975], [_c, Wc.od / 2 * 0.8], [_c, 0]);
A(Uc, v(Tc, Sc), ia(Zc), ka(Pc.lod, Wc.de), false); Yc.push(ja(Uc));
} else if (Kc === "luva_correr") {
Wc = Q(Lc, "luva_correr", Mc);
A(Uc, v(Tc, Sc), ia(ea(Wc.L, Wc, Wc, Wc.od / 2 * 0.96)), ka(Pc.lod, Wc.de), false); Yc.push(ja(Uc));
} else if (Kc === "adaptador" || Kc === "joelho_bucha" || Kc === "luva_bucha") {
var cd = (c().conexoes || {})[Lc] || {}, dd = Object.keys(cd[Kc] || {}).filter(function (Ld) { return Ld.split("x")[0] === String(Mc); })[0];
var ed = dd ? cd[Kc][dd] : null, fd = Q(Lc, "luva", Mc);
Wc = { de: fd.de, e: fd.e, pb: fd.pb, od: ed ? ed.od : fd.od, junta: "soldavel", origem: { od: ed ? "catalogo" : "proporcao" }, aConferir: !ed, rosca: ed ? ed.rosca : null };
if (Kc === "luva_bucha") {
var gd = fd.pb * 2 + 6, hd = l(Tc, n(Sc, gd * j)), id = X(Wc.de, "soldavel"), jd = Math.min(Wc.pb * 0.85, Math.max(4, 0.55 * Wc.de)), kd = Math.min(id - 2, 20.9 / 2 * 0.86);
A(Uc, v(Tc, Sc), ia(ea(gd, Wc, Wc, Wc.od / 2 * 0.96)), Xc, false);
A(Vc, v(hd, n(Sc, -1)), ia([[jd - 5, kd], [jd - 5, id - 0.12], [jd - 0.3, id - 0.12], [jd - 0.3, kd]]), Xc, true);
Yc.push(ja(Uc, "azul")); Yc.push(ja(Vc, "latao"));
Wc.aConferir = true; Wc.L = gd;
} else if (Kc === "adaptador") {
var ld = ed ? ed.L : fd.pb * 2 + 6, md = [];
ga(md, 0, +1, Wc); md.push([Wc.pb + 2, Wc.od / 2 * 0.975], [Wc.pb + 2, Wc.od / 2 * 1.08], [Wc.pb + 8, Wc.od / 2 * 1.08], [Wc.pb + 8, Wc.de / 2 * 0.98], [ld, Wc.de / 2 * 0.98], [ld, 0]);
A(Uc, v(Tc, Sc), ia(md), Xc, false); Yc.push(ja(Uc));
} else if (Za(Lc, "joelho_bucha", Mc) && !Pc.semPerfil) {
var nd = Za(Lc, "joelho_bucha", Mc), od = nd.pernas.filter(function (Ld) { return String(Ld.id) !== "2"; })[0] || nd.pernas[0], pd = nd.pernas.filter(function (Ld) { return String(Ld.id) === "2"; })[0] || nd.pernas[1];
var qd = Pc.saida ? r(s(Pc.saida)) : t(Sc), rd = l(Tc, n(Sc, od.face * j));
var sd = bb({ tipo: "joelho_bucha", material: Lc, dn: Mc, x: rd[0], y: rd[1], z: rd[2] },
[{ trecho: "r", lado: 0, dir: qd, dn: pd.dn }, { trecho: "s", lado: 1, dir: n(Sc, -1), dn: Mc }], { lod: Pc.lod, pernaJus: pd.id }, nd);
if (sd) {
var td = l(rd, n(qd, pd.face * j)), ud = K(Lc, pd.dn).de, vd = X(ud, "soldavel"), wd = Math.min((pd.face - pd.conector) * 0.85, Math.max(4, 0.55 * ud));
var xd = Math.min(vd - 2, (ed && ed.rosca === "3/4" ? 26.4 : 20.9) / 2 * 0.86);
A(Vc, v(td, n(qd, -1)), ia([[wd - 5, xd], [wd - 5, vd - 0.12], [wd - 0.3, vd - 0.12], [wd - 0.3, xd]]), Xc, true);
Yc.push({ papel: "azul", malha: sd.partes[0].malha }); Yc.push(ja(Vc, "latao"));
Wc.aConferir = false; Wc.origem.od = "produto (perfil medido)"; Wc.perfilMedido = nd.familia;
} else return Hc(Kc, Lc, Mc, Nc, Oc, Object.assign({}, Pc, { semPerfil: true }));
} else {
var yd = ed ? ed.z : I.z90(Wc.de, Wc.pb), zd = ed ? Math.max(ed.zr, yd) : yd, Ad = Pc.saida ? r(s(Pc.saida)) : t(Sc);
var Bd = l(Tc, n(Sc, yd * j));
var Cd = w(Bd, n(Sc, -1), Ad, yd * j, zd * j, Wc.od / 2 * 0.8 * j);
A(Uc, Cd, ia(ea(Cd.L / j, Wc, Wc, Wc.od / 2 * 0.94)), Xc, false);
var Dd = l(Bd, n(Ad, zd * j)), Ed = X(Wc.de, "soldavel"), Fd = Math.min(Wc.pb * 0.85, Math.max(4, 0.55 * Wc.de));
var Gd = Math.min(Ed - 2, (ed && ed.rosca === "3/4" ? 26.4 : 20.9) / 2 * 0.86);
A(Vc, v(Dd, n(Ad, -1)), ia([[Fd - 5, Gd], [Fd - 5, Ed - 0.12], [Fd - 0.3, Ed - 0.12], [Fd - 0.3, Gd]]), Xc, true);
Yc.push(ja(Uc, "azul")); Yc.push(ja(Vc, "latao"));
}
} else if (Kc === "til") {
Wc = Q(Lc, "luva", Mc); var Hd = Wc.de * 3;
A(Uc, v(Tc, Sc), ia(ea(Hd, Wc, Wc, ha(Wc))), Xc, false);
var Id = l(Tc, n(Sc, Hd / 2 * j));
var Jd = [[0, 0], [0, ha(Wc)]], Kd = []; ga(Kd, Wc.de * 2.2, -1, Wc); Kd.reverse();
Jd.push([Wc.de * 2.2 - Wc.pb - fa(Wc), ha(Wc)]);
A(Uc, v(Id, [0, 1, 0]), ia(Jd.concat(Kd)), Xc, false); Yc.push(ja(Uc));
Wc.aConferir = true;
} else return null;
return { partes: Yc, cotas: Wc, aConferir: !!(Wc && Wc.aConferir) };
}
function Ic(Kc, Lc, Mc, Nc) {
var Oc = new u(), Pc = Lc ? r(s(Lc)) : [0, 1, 0]; if (q(Pc) < 0.5) Pc = [0, 1, 0];
var Qc = Math.max(0.01, Mc * 1.25 + 0.005);
G(Oc, s(Kc), Pc, Qc, Math.max(0.0018, Qc * 0.09), (Nc && Nc.lod === "longe") ? 12 : 20, 6);
return { partes: [ja(Oc, "marcador")] };
}
var Jc = {
cache: { get ligado() { return pa.ligado; }, set ligado(Kc) { pa.ligado = !!Kc; }, get acertos() { return pa.acertos; }, get faltas() { return pa.faltas; },
get tamanho() { return pa.m.size; }, get bytes() { return pa.bytes; }, get teto() { return pa.teto; }, set teto(Kc) { pa.teto = Kc > 0 ? +Kc : oa(); }, get despejos() { return pa.despejos; }, limpar: function () { sa(); pa.acertos = 0; pa.faltas = 0; pa.despejos = 0; } },
get garantiaPeca() { return lb.ligada; }, set garantiaPeca(Kc) { lb.ligada = !!Kc; sa(); },
get perfisNovos() { return Oa.ligado; }, set perfisNovos(Kc) { Oa.ligado = !!Kc; sa(); },
VERSAO: 1, PROP: I, JUNTA: H, APAR: S, PAPEL: T, FORMA_REG: Xb, FORMA_RET: uc, RETENCAO_DOCOL: tc, FOLGA: W,
Malha: u, varrer: A, filete: E, nervura: B, _boca: { daLuva: aa, comMiolo: C, anel: da }, _varrerLento: F, reta: v, cotovelo: w, toro: G, caixaM: yb,
cotasTubo: K, cotasConexao: Q, aparencia: U,
conexaoBruta: jb, tipoBaseGeo: eb, dados: c,
tubo: Ca, eixosDoNo: Ia, conexao: Fa, conexaoProduto: bb, perfilProduto: Za, luvaProduto: cb, bucha: kb, no: pb, noMemo: nb, medirNo: ob, luvaNaPonta: rb, temPonta: sb, peca: xb, corpoPeca: wb, cotasPeca: tb, alcanceDerivacao: Ra, faceProduto: Sa, facesNo: Ua, registro: Fb, pecaSimples: Gc, marcador: Ic, perfilRamal: _,
TETO_CONEXAO: 2000, TETO_CONEXAO_GRANDE: 2800, tetoConexao: la, TETO_PRODUTO: 3200, TETO_PRODUTO_GRANDE: 4800, TETO_ANEL: 200, TETO_TUBO: 400, TETO_PECA: 4200, TETO_REGISTRO: 5400
};
a.HidGeo = Jc;
if (typeof module !== "undefined" && module.exports) module.exports = Jc;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
