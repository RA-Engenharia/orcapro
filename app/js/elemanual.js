/*RA:55a2f9a2b754974d5d464b72c3be4940:b15b1c72e25f472ac8e06aea19f2c44a*/
(function (a) {
"use strict";
function b(ja, ka) { if (a[ja]) return a[ja]; if (typeof require === "function") { try { return require(ka); } catch (la) {} } return null; }
function c(ja) { return Array.isArray(ja) ? ja : []; }
function d(ja, ka) { var la = Number(ja); return ja != null && ja !== "" && isFinite(la) ? la : ka; }
function e(ja) { return ja == null ? "" : String(ja); }
function f(ja) { return Math.round(ja * 10000) / 10000; }
function g(ja, ka) { var la = ja[0] - ka[0], ma = ja[1] - ka[1], na = ja[2] - ka[2]; return Math.sqrt(la * la + ma * ma + na * na); }
function h(ja) { return (Math.round(ja * 100) / 100).toFixed(2).replace(".", ","); }
function i(ja) { return !!(ja && ja.faseDemolida && ja.faseDemolida !== "Nenhum"); }
function j(ja) { return [d(ja && ja.x, 0), d(ja && ja.y, 0), d(ja && ja.z, 0)]; }
function k(ja) { return { x: f(ja[0]), y: f(ja[1]), z: f(ja[2]) }; }
function l(ja, ka) { var la = false; for (var ma = 0, na = ka.length - 1; ma < ka.length; na = ma++) if ((ka[ma][1] > ja[1]) !== (ka[na][1] > ja[1]) && ja[0] < (ka[na][0] - ka[ma][0]) * (ja[1] - ka[ma][1]) / (ka[na][1] - ka[ma][1]) + ka[ma][0]) la = !la; return la; }
var m = 0.60,
n = 40,
o = 0.10,
p = 0.05;
function q(ja) {
return c(ja && ja.caixas).filter(function (ka) { return ka && ka.tipo === "parede" && !i(ka); }).map(function (ka) {
var la = d(ka.rotY, 0), ma = d(ka.altura, 2.8), na = d(ka.cy, ma / 2) - ma / 2;
return { w: ka, id: e(ka.id), c: [d(ka.cx, 0), d(ka.cz, 0)], u: [Math.cos(la), -Math.sin(la)], n: [Math.sin(la), Math.cos(la)], h: d(ka.comprimento, 0) / 2, e: d(ka.espessura, 0.15) / 2, y0: na, y1: na + ma };
});
}
function r(ja, ka, la) { return (ka - ja.c[0]) * ja.u[0] + (la - ja.c[1]) * ja.u[1]; }
function s(ja, ka, la) { return (ka - ja.c[0]) * ja.n[0] + (la - ja.c[1]) * ja.n[1]; }
function t(ja, ka, la) { return [ja.c[0] + ja.u[0] * ka + ja.n[0] * la, ja.c[1] + ja.u[1] * ka + ja.n[1] * la]; }
function u(ja, ka) { for (var la = 0; la < ja.length; la++) if (ja[la].id === e(ka)) return ja[la]; return null; }
function v(ja) {
return c(ja && ja.ambientes).filter(function (ka) { return ka && ka.calc && c(ka.calc.contorno).length >= 3; }).map(function (ka) {
return { id: e(ka.id), base: d(ka.calc.base, 0), P: ka.calc.contorno.map(function (la) { return [d(la.x, 0), d(la.z, 0)]; }) };
});
}
function w(ja, ka, la, ma) { for (var na = 0; na < ja.length; na++) if (Math.abs(ja[na].base - ma) < 1.2 && l([ka, la], ja[na].P)) return ja[na]; return null; }
function x(ja, ka) { try { return typeof ja === "function" ? ja(ka.famId, ka.tipoId, ka.inst || {}) : null; } catch (la) { return null; } }
function y(ja, ka) {
var la = [];
c(ja && ja.familias).forEach(function (ma) {
if (!ma || !ma.host || i(ma)) return;
var na = x(ka, ma), oa = na && na.abertura; if (!oa || !(d(oa.largura, 0) > 0.05)) return;
var pa = e(na.categoria || ma.famId), qa = /porta/i.test(pa + " " + ma.famId) ? "porta" : (/janela/i.test(pa + " " + ma.famId) ? "janela" : "vao");
la.push({ id: e(ma.id), tipo: qa, parede: e(ma.host.id), t: d(ma.host.t, 0) + d(oa.deslocX, 0), largura: d(oa.largura, 0), peitoril: d(oa.peitoril, 0), altura: d(oa.altura, 2.1) });
});
return la;
}
function z(ja) { var ka = b("BimInst", "./biminst.js"); return ka && ka.PECAS ? ka.PECAS[ja] : null; }
function A(ja, ka) { return e((ka && ka.famBase) || (ja && ja.famId)); }
function B(ja, ka) {
if (!ja) return null;
if (ja.tipo === "peca") return /^caixa_4x/.test(e(ja.peca)) ? "caixa" : null;
var la = A(ja, ka), ma = ka && ka.mep && ka.mep.peca, na = e(ka && ka.valores && ka.valores.Instalacao), oa = ka && (ka.caixaObstaculo || ka.caixa);
if (na === "piso" || na === "solo") return null;
if (/^ele-caixa-4x/.test(la)) return "caixa";
if (/^(ra-quadro|ele-quadro)/.test(la) || ma === "quadro") return "quadro";
if (/^(ra-tomada|ra-interruptor|ele-placa-4x)/.test(la) || ma === "tomada" || ma === "interruptor") return "aparelho";
if (na === "parede" && oa && d(oa.y0, 0) > 0.05) return "aparelho";
return null;
}
function C(ja, ka, la) {
if (ja.tipo === "peca") { var ma = z(ja.peca) || {}; return -d(ma.d, 0.05) / 2; }
var na = (ka && ka.caixa) || {}, oa = d(na.z0, 0), pa = d(na.z1, 0);
if (la === "quadro") return e(ka && ka.valores && ka.valores.Instalacao) === "sobrepor" ? -oa : -pa;
if (oa >= -0.002) return -oa + 0.001;
if (pa <= 0.002) return -pa;
return 0.005;
}
function D(ja, ka) {
if (ja.tipo === "peca") { var la = z(ja.peca) || {}; return { hw: d(la.w, 0.1016) / 2, hh: d(la.hh, 0.0508), centro: null }; }
var ma = (ka && ka.caixa) || {};
return { hw: Math.max(Math.abs(d(ma.x0, -0.05)), Math.abs(d(ma.x1, 0.05))), hh: Math.max(0.03, (d(ma.y1, 0.05) - d(ma.y0, -0.05)) / 2), centro: isFinite(ma.y0) && isFinite(ma.y1) ? (ma.y0 + ma.y1) / 2 : null };
}
function E(ja, ka, la) {
var ma = [], na = (ja && ja.instalacoes) || {};
c(na.pecas).forEach(function (oa) {
if (!oa || !/^caixa_4x/.test(e(oa.peca)) || i(oa) || (la && la[e(oa.id)])) return;
var pa = z(oa.peca) || {};
ma.push({ id: e(oa.id), classe: "caixa", x: d(oa.x, 0), y: d(oa.y, 0), z: d(oa.z, 0), hw: d(pa.w, 0.1016) / 2, hh: d(pa.hh, 0.0508), rotY: d(oa.rotY, 0) });
});
c(ja && ja.familias).forEach(function (oa) {
if (!oa || oa.host || i(oa) || (la && la[e(oa.id)])) return;
var pa = x(ka, oa); if (!pa) return;
var qa = { tipo: "familia", famId: oa.famId }, ra = B(qa, pa); if (!ra) return;
var sa = D(qa, pa);
ma.push({ id: e(oa.id), classe: ra, x: d(oa.x, 0), y: d(oa.y, 0) + (sa.centro == null ? 0 : sa.centro), z: d(oa.z, 0), hw: sa.hw, hh: sa.hh, rotY: d(oa.rotY, 0) });
});
return ma;
}
function F(ja, ka, la) { var ma = s(ja, la.x, la.z) * ka, na = r(ja, la.x, la.z); return Math.abs(na) <= ja.h + 0.02 && ma <= ja.e + 0.06 && ma >= ja.e - Math.min(0.12, ja.e * 1.9); }
function G(ja, ka, la, ma, na, oa, pa, qa) {
var ra = [], sa = ja.estado;
ja.vaos.forEach(function (ua) {
if (ua.parede !== ka.id) return;
var va = ka.y0 + ua.peitoril, wa = va + ua.altura; if (!(ma + oa > va + 0.01 && ma - oa < wa - 0.01)) return;
var xa = Math.max(o, na + 0.02); ra.push({ a: ua.t - ua.largura / 2 - xa, b: ua.t + ua.largura / 2 + xa, porque: ua.tipo === "porta" ? "porta" : (ua.tipo === "janela" ? "janela" : "vão"), id: ua.id });
});
ja.ocupantes.forEach(function (ua) {
if (!F(ka, la, ua) || Math.abs(ua.y - ma) >= oa + ua.hh - 0.005) return;
var va = ja.ocupantes.some(function (xa) { return xa !== ua && (xa.classe === "caixa") !== (ua.classe === "caixa") && Math.abs(xa.x - ua.x) < 0.07 && Math.abs(xa.z - ua.z) < 0.07 && Math.abs(xa.y - ua.y) < 0.08; });
if ((ua.classe === "caixa") !== (pa === "caixa") && !va) return;
var wa = r(ka, ua.x, ua.z); ra.push({ a: wa - na - ua.hw, b: wa + na + ua.hw, porque: "caixa", id: ua.id });
});
function ta(ua, va, wa, xa) {
var ya = ua.map(function (Ea) { return r(ka, Ea[0], Ea[1]); }), za = ua.map(function (Ea) { return s(ka, Ea[0], Ea[1]) * la; });
var Aa = Math.min.apply(null, za), Ba = Math.max.apply(null, za); if (!(xa.some(function (Ea) { return Ea > Aa + 0.002 && Ea < Ba - 0.002; }))) return;
var Ca = Math.min.apply(null, ya), Da = Math.max.apply(null, ya); if (Da < -ka.h || Ca > ka.h) return;
ra.push({ a: Ca - na, b: Da + na, porque: va, id: wa });
}
ja.PW.forEach(function (ua) {
if (ua === ka || ma + oa < ua.y0 + 0.01 || ma - oa > ua.y1 - 0.01 || Math.abs(ua.u[0] * ka.u[0] + ua.u[1] * ka.u[1]) > 0.985) return;
ta([t(ua, -ua.h, -ua.e), t(ua, ua.h, -ua.e), t(ua, ua.h, ua.e), t(ua, -ua.h, ua.e)], "canto", ua.id, [ka.e + 0.012]);
});
c(sa && sa.caixas).forEach(function (ua) {
if (!ua || ua.tipo !== "pilar" || i(ua)) return;
var va = d(ua.altura, 3), wa = d(ua.cy, va / 2) - va / 2; if (ma + oa < wa || ma - oa > wa + va) return;
var xa = d(ua.rotY, 0), ya = Math.cos(xa), za = Math.sin(xa), Aa = d(ua.comprimento, 0.2) / 2, Ba = d(ua.espessura, 0.2) / 2;
ta([[-Aa, -Ba], [Aa, -Ba], [Aa, Ba], [-Aa, Ba]].map(function (Ca) { return [d(ua.cx, 0) + Ca[0] * ya + Ca[1] * za, d(ua.cz, 0) - Ca[0] * za + Ca[1] * ya]; }), "pilar", e(ua.id), [ka.e - 0.015, ka.e + 0.012]);
});
return ra;
}
function H(ja, ka, la) {
if (ka < 0) return null;
var ma = la.slice().sort(function (sa, ta) { return sa.a - ta.a; }), na = [];
ma.forEach(function (sa) { var ta = na[na.length - 1]; if (ta && sa.a <= ta.b + 1e-6) { if (sa.b > ta.b) { ta.b = sa.b; } ta.itens.push(sa); } else na.push({ a: sa.a, b: sa.b, itens: [sa] }); });
var oa = Math.max(-ka, Math.min(ka, ja)), pa = na.filter(function (sa) { return oa > sa.a + 1e-6 && oa < sa.b - 1e-6; })[0];
if (!pa) return { s: oa, porque: null };
var qa = [pa.a, pa.b].filter(function (sa) { return sa >= -ka - 1e-6 && sa <= ka + 1e-6; }); if (!qa.length) return null;
qa.sort(function (sa, ta) { return Math.abs(sa - oa) - Math.abs(ta - oa); });
var ra = pa.itens.filter(function (sa) { return oa > sa.a && oa < sa.b; })[0] || pa.itens[0];
return { s: qa[0], porque: ra.porque, id: ra.id };
}
function I(ja, ka, la, ma, na, oa) {
var pa = J(ja, ka, la, 1, ma), qa = J(ja, ka, la, -1, ma);
if (pa && !qa) return 1; if (qa && !pa) return -1;
if (na && Math.abs(s(ka, na.x, na.z)) > ka.e) return s(ka, na.x, na.z) >= 0 ? 1 : -1;
return oa >= 0 ? 1 : -1;
}
function J(ja, ka, la, ma, na) { var oa = t(ka, la, ma * (ka.e + 0.20)); return w(ja, oa[0], oa[1], na); }
function K(ja) {
var ka = ja.item, la = ja.av, ma = B(ka, la); if (!ma) return null;
var na = q(ja.estado); if (!na.length) return null;
var oa = d(ja.base, 0), pa = d(ja.altura, 0.30), qa = v(ja.estado), ra = ja.toque || null, sa = null, ta = 0, ua = 1, va = ja.p;
if (ja.alturaCursor != null && isFinite(ja.alturaCursor)) pa = Math.max(p, Math.round(ja.alturaCursor / p) * p);
if (ra && ra.parede != null) {
sa = u(na, ra.parede);
if (sa) { ta = r(sa, ra.x, ra.z); var wa = s(sa, ra.x, ra.z); ua = Math.abs(wa) > sa.e * 0.6 ? (wa >= 0 ? 1 : -1) : I(qa, sa, ta, oa, ja.camera, wa); }
}
if (!sa) {
var xa = [];
if (ra && ra.y > oa + 0.05) xa.push({ x: ra.x, z: ra.z, max: 0.15 });
if (va) xa.push({ x: va.x, z: va.z, max: m });
for (var ya = 0; ya < xa.length && !sa; ya++) {
var za = xa[ya], Aa = null;
na.forEach(function (Ta) {
if (oa + pa < Ta.y0 - 0.3 || oa + pa > Ta.y1 + 0.3) return;
var Ua = r(Ta, za.x, za.z), Va = s(Ta, za.x, za.z), Wa = Math.max(0, Math.abs(Ua) - Ta.h); if (Wa > 0.05) return;
var Xa = Math.max(0, Math.abs(Va) - Ta.e) + Wa; if (Xa > za.max) return;
if (!Aa || Xa < Aa.d - 1e-6 || (Math.abs(Xa - Aa.d) <= 1e-6 && Math.abs(Va) - Ta.e < Aa.folga)) Aa = { W: Ta, s: Ua, t: Va, d: Xa, folga: Math.abs(Va) - Ta.e };
});
if (Aa) { sa = Aa.W; ta = Aa.s; ua = Math.abs(Aa.t) > sa.e * 0.5 ? (Aa.t >= 0 ? 1 : -1) : I(qa, sa, ta, oa, ja.camera, Aa.t); }
}
}
if (!sa && ja.tela && ja.cursor) {
var Ba = null;
na.forEach(function (Ta) {
if (oa + pa < Ta.y0 || oa + pa > Ta.y1) return;
[1, -1].forEach(function (Ua) {
if (ja.camera && s(Ta, ja.camera.x, ja.camera.z) * Ua <= Ta.e) return;
var Va = t(Ta, -Ta.h, Ua * Ta.e), Wa = t(Ta, Ta.h, Ua * Ta.e), Xa = ja.tela(Va[0], oa + pa, Va[1]), Ya = ja.tela(Wa[0], oa + pa, Wa[1]); if (!Xa || !Ya) return;
var Za = Ya.x - Xa.x, _a = Ya.y - Xa.y, $a = Za * Za + _a * _a, ab = $a > 0 ? Math.max(0, Math.min(1, ((ja.cursor.x - Xa.x) * Za + (ja.cursor.y - Xa.y) * _a) / $a)) : 0.5;
var bb = Math.sqrt(Math.pow(Xa.x + Za * ab - ja.cursor.x, 2) + Math.pow(Xa.y + _a * ab - ja.cursor.y, 2));
if (bb <= n && (!Ba || bb < Ba.d)) Ba = { d: bb, W: Ta, lado: Ua, s: -Ta.h + 2 * Ta.h * ab };
});
});
if (Ba) { sa = Ba.W; ua = Ba.lado; ta = Ba.s; }
}
if (!sa) return null;
if (ja.trocar && ja.trocar[sa.id]) ua = -ua;
var Ca = D(ka, la), Da = oa + pa >= sa.y0 - 0.01 && oa + pa <= sa.y1 + 0.01 ? oa : sa.y0;
if (ja.alturaCursor != null) pa = Math.min(pa, Math.max(p, Math.floor((sa.y1 - Da - Ca.hh) / p) * p));
pa = f(pa);
var Ea = ka.tipo === "peca" ? Da + pa : Da + (Ca.centro == null ? pa : Ca.centro - d(la && la.valores && la.valores.Altura_montagem, pa) + pa);
var Fa = { estado: ja.estado, PW: na, vaos: y(ja.estado, ja.avaliar), ocupantes: E(ja.estado, ja.avaliar, ja.excluir) };
var Ga = null;
Fa.ocupantes.forEach(function (Ta) {
if (ma === "quadro" || (Ta.classe === "caixa") === (ma === "caixa") || !F(sa, ua, Ta) || Math.abs(Ta.y - Ea) > 0.10) return;
var Ua = Math.abs(r(sa, Ta.x, Ta.z) - ta); if (Ua > 0.12) return;
var Va = Fa.ocupantes.some(function (Wa) { return Wa !== Ta && (Wa.classe === "caixa") === (ma === "caixa") && Math.abs(Wa.x - Ta.x) < 0.07 && Math.abs(Wa.z - Ta.z) < 0.07 && Math.abs(Wa.y - Ta.y) < 0.08; });
if (!Va && (!Ga || Ua < Ga.d)) Ga = { d: Ua, oc: Ta };
});
var Ha = sa.h - Ca.hw, Ia;
if (Ga) { Ia = { s: r(sa, Ga.oc.x, Ga.oc.z), porque: null }; if (ja.alturaCursor == null && ka.tipo === "peca") { Ea = Ga.oc.y; pa = f(Ea - Da); } }
else Ia = H(ta, Ha, G(Fa, sa, ua, Ea, Ca.hw, Ca.hh, ma));
var Ja = "";
if (!Ia) { Ia = { s: Math.max(-Math.max(0, Ha), Math.min(Math.max(0, Ha), ta)), porque: null }; Ja = "Não há lugar livre nesta face na altura de " + h(pa) + " m: confira antes de colocar."; }
ta = Ia.s;
var Ka = C(ka, la, ma), La = [sa.n[0] * ua, sa.n[1] * ua], Ma = t(sa, ta, ua * sa.e);
if (ma === "quadro" && la && la.caixa && d(la.caixa.z1, 0) - d(la.caixa.z0, 0) > 2 * sa.e + 0.005) Ja = "O quadro é mais fundo (" + h(la.caixa.z1 - la.caixa.z0) + " m) que a parede (" + h(2 * sa.e) + " m).";
var Na = [-sa.h, sa.h];
G(Fa, sa, ua, Ea, 0, Ca.hh, ma).forEach(function (Ta) { if (Ta.porque === "canto") Na.push(Ta.a, Ta.b); });
var Oa = Math.max.apply(null, Na.filter(function (Ta) { return Ta <= ta + 1e-6; }).concat([-sa.h])), Pa = Math.min.apply(null, Na.filter(function (Ta) { return Ta >= ta - 1e-6; }).concat([sa.h]));
var Qa = ta - Oa <= Pa - ta ? Oa : Pa, Ra = t(sa, Qa, ua * sa.e);
var Sa = { x: f(Ma[0] + La[0] * Ka), y: f(ka.tipo === "peca" ? Da + pa : Da), z: f(Ma[1] + La[1] * Ka), rotY: f(Math.atan2(La[0], La[1])),
parede: sa.id, lado: ua, s: f(ta), altura: pa, alturaPiso: pa, classe: ma, encaixe: Ga ? "caixa" : "parede", noPar: Ga ? Ga.oc.id : null,
canto: f(Math.abs(ta - Qa)), cota: Math.abs(ta - Qa) > 0.02 ? { a: { x: f(Ma[0]), z: f(Ma[1]) }, b: { x: f(Ra[0]), z: f(Ra[1]) }, d: f(Math.abs(ta - Qa)) } : null,
motivo: Ia.porque, aviso: Ja };
Sa.texto = (Ga ? "Na caixa " + Ga.oc.id : "Na parede") + " · " + h(pa) + " m do piso · " + h(Sa.canto) + " m do canto" +
(Ia.porque ? " (desviou d" + (Ia.porque === "pilar" ? "o pilar" : (Ia.porque === "canto" ? "o canto" : (Ia.porque === "vão" ? "o vão" : "a " + Ia.porque))) + ")" : "") + (Ja ? ". " + Ja : "");
return Sa;
}
function L(ja, ka) {
var la = [], ma = (ja && ja.instalacoes) || {};
c(ma.pecas).forEach(function (na) {
if (!na || !/^caixa_(4x|octog)/.test(e(na.peca)) || (na.sistema && na.sistema !== "eletrica") || i(na)) return;
la.push({ id: e(na.id), tipo: /octog/.test(na.peca) ? "teto" : "caixa", p: [d(na.x, 0), d(na.y, 0), d(na.z, 0)], rotY: d(na.rotY, 0), fam: [] });
});
c(ja && ja.familias).forEach(function (na) {
if (!na || na.host || i(na)) return;
var oa = x(ka, na); if (!oa) return;
var pa = { tipo: "familia", famId: na.famId }, qa = B(pa, oa), ra = oa.caixa || {}, sa = d(na.rotY, 0), ta = [Math.sin(sa), Math.cos(sa)];
if (qa === "quadro") {
var ua = (d(ra.z0, 0) + d(ra.z1, 0)) / 2, va = d(na.y, 0) + d(ra.y0, 1.4), wa = d(na.y, 0) + d(ra.y1, 1.6);
la.push({ id: e(na.id), tipo: "quadro", p: [d(na.x, 0) + ta[0] * ua, (va + wa) / 2, d(na.z, 0) + ta[1] * ua], topo: wa, rotY: sa, largura: d(ra.x1, 0.2) - d(ra.x0, -0.2), altura: wa - va, fam: [e(na.id)] });
return;
}
if (qa !== "aparelho" && !(qa === "caixa")) return;
var xa = D(pa, oa), ya = d(na.y, 0) + (xa.centro == null ? 0 : xa.centro), za = [d(na.x, 0) - ta[0] * (C(pa, oa, qa) + 0.025), ya, d(na.z, 0) - ta[1] * (C(pa, oa, qa) + 0.025)];
var Aa = la.filter(function (Ba) { return Ba.tipo === "caixa" && Math.sqrt(Math.pow(Ba.p[0] - za[0], 2) + Math.pow(Ba.p[2] - za[2], 2)) <= 0.07 && Math.abs(Ba.p[1] - za[1]) <= 0.10; })[0];
if (Aa) { Aa.fam.push(e(na.id)); return; }
la.push({ id: "f:" + e(na.id), tipo: "caixa", p: [f(za[0]), f(za[1]), f(za[2])], rotY: sa, fam: [e(na.id)], semCaixa: true });
});
return la;
}
function M(ja, ka, la) {
if (!ka) return null;
var ma = e(ka.famInst || ka.id);
if (ma) { var na = ja.filter(function (qa) { return qa.id === ma || qa.fam.indexOf(ma) >= 0; })[0]; if (na) return na; }
var oa = null, pa = d(la, 0.12);
ja.forEach(function (qa) {
var ra = Math.sqrt(Math.pow(qa.p[0] - d(ka.x, 1e9), 2) + Math.pow(qa.p[2] - d(ka.z, 1e9), 2)); if (ra > pa) return;
if (ka.y != null && qa.tipo !== "quadro" && Math.abs(qa.p[1] - ka.y) > 0.25) return;
var sa = ra + (ka.y != null ? Math.abs(qa.p[1] - ka.y) : 0); if (!oa || sa < oa.sc) oa = { sc: sa, q: qa };
});
return oa ? oa.q : null;
}
function N(ja, ka) {
var la = null, ma = [Math.sin(ka.rotY), Math.cos(ka.rotY)];
if (ka.tipo === "teto") return null;
ja.forEach(function (na) {
if (ka.p[1] < na.y0 - 0.05 || ka.p[1] > na.y1 + 0.05) return;
var oa = Math.max(0, Math.abs(r(na, ka.p[0], ka.p[2])) - na.h), pa = Math.max(0, Math.abs(s(na, ka.p[0], ka.p[2])) - na.e), qa = Math.sqrt(oa * oa + pa * pa); if (qa > 0.06) return;
var ra = qa + (Math.abs(na.n[0] * ma[0] + na.n[1] * ma[1]) > 0.7 ? 0 : 0.05);
if (!la || ra < la.d) la = { W: na, d: ra };
});
return la ? la.W : null;
}
function O(ja, ka) { return Math.abs(ja[1] - ka[1]) > 0.9 * g(ja, ka); }
function P(ja, ka, la) {
var ma = b("EleTracado", "./eletracado.js"), na = q(ja), oa = y(ja, ka).slice(), pa = ma.tubosDe(ja), qa = ma.barreiras(ja);
na.forEach(function (wa) {
qa.forEach(function (xa) {
if (xa.tipo !== "pilar" || !xa.o) return;
var ya = xa.o, za = Math.cos(ya.r), Aa = Math.sin(ya.r), Ba = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (Ga) { var Ha = Ga[0] * ya.h[0], Ia = Ga[1] * ya.h[2]; return [ya.c.x + Ha * za + Ia * Aa, ya.c.z - Ha * Aa + Ia * za]; });
var Ca = Ba.map(function (Ga) { return r(wa, Ga[0], Ga[1]); }), Da = Ba.map(function (Ga) { return s(wa, Ga[0], Ga[1]); }), Ea = Math.min.apply(null, Ca), Fa = Math.max.apply(null, Ca);
if (Math.max.apply(null, Da) < -wa.e + 0.01 || Math.min.apply(null, Da) > wa.e - 0.01 || Fa < -wa.h || Ea > wa.h || xa.y1 < wa.y0 + 0.05 || xa.y0 > wa.y1 - 0.05) return;
oa.push({ id: xa.id, tipo: "pilar", parede: wa.id, t: (Ea + Fa) / 2, largura: Fa - Ea, peitoril: xa.y0 - wa.y0, altura: xa.y1 - xa.y0 });
});
pa.forEach(function (xa) {
if (!O(xa.a, xa.b) || Math.abs(s(wa, xa.a[0], xa.a[2])) > wa.e || Math.abs(r(wa, xa.a[0], xa.a[2])) > wa.h) return;
oa.push({ id: xa.id, tipo: "tubo", parede: wa.id, t: r(wa, xa.a[0], xa.a[2]), largura: Math.max(0.005, 2 * xa.r), peitoril: Math.min(xa.a[1], xa.b[1]) - wa.y0, altura: Math.abs(xa.a[1] - xa.b[1]) });
});
});
function ra(wa, xa, ya, za, Aa) {
var Ba = Math.min(ya, za), Ca = Math.max(ya, za), Da = Aa == null ? 0.05 : Aa, Ea = e(wa.w.id);
return oa.filter(function (Fa) { if (Fa.parede !== Ea) return false; var Ga = wa.y0 + d(Fa.peitoril, 0); return Math.abs(xa - d(Fa.t, 0)) < d(Fa.largura, 0) / 2 + Da && Ca > Ga + 0.01 && Ba < Ga + d(Fa.altura, 0) - 0.01; })[0] || null;
}
var sa = {}; c(ja && ja.caixas).forEach(function (wa) { if (wa && wa.tipo === "parede") sa[e(wa.id)] = wa; });
var ta = c(ja && ja.instalacoes && ja.instalacoes.trechos).filter(function (wa) { return wa && wa.sistema === "eletrica" && wa.p1 && wa.p2 && !(la && la[e(wa.id)]); });
var ua = L(ja, ka), va = ua.filter(function (wa) { return wa.tipo === "quadro"; })[0] || null;
return {
PW: na, lista: ua, barreiras: qa,
X: { PW: na, caixaDe: function (wa) { return sa[e(wa)] || null; }, vaoCruza: ra, tubos: pa,
caixas: ua.filter(function (wa) { return wa.tipo !== "quadro"; }).map(function (wa) { return { id: wa.id, p: wa.p }; }),
quadro: va ? { p: va.p, u: [Math.cos(va.rotY), -Math.sin(va.rotY)], largura: va.largura, altura: va.altura } : null,
rasgos: ta.filter(function (wa) { return wa.aplicacao === "parede" && Math.abs(wa.p1.x - wa.p2.x) + Math.abs(wa.p1.z - wa.p2.z) > 0.05; }).map(function (wa) { return { p: j(wa.p1), q: j(wa.p2) }; }),
postos: ta.map(function (wa) { return [j(wa.p1), j(wa.p2)]; }) }
};
}
function Q(ja, ka, la) {
var ma = b("EleParede", "./eleparede.js");
if (ka.tipo === "quadro" || la.tipo === "quadro") return { ok: false, tipo: "quadro", motivo: "o eletroduto do quadro sai por cima dele" };
if (ka.tipo === "teto" || la.tipo === "teto") return { ok: false, tipo: "teto", motivo: "a caixa do teto não está em parede" };
var na = N(ja.PW, ka), oa = N(ja.PW, la);
if (!na || !oa) return { ok: false, tipo: "sem parede", motivo: "a caixa " + (!na ? ka.id : la.id).replace(/^f:/, "") + " não está em parede" };
var pa = ma.corrida(ja.X, { id: ka.id, p: ka.p, W: na }, { id: la.id, p: la.p, W: oa });
if (pa.motivo) return { ok: false, tipo: pa.tipo, motivo: pa.motivo };
return { ok: true, P: pa.P, ap: pa.P.slice(1).map(function () { return "parede"; }), semRasgo: pa.semRasgo };
}
function R(ja, ka, la, ma, na) {
var oa = ma.tipo === "teto" ? null : N(ja.PW, ma), pa = b("EleParede", "./eleparede.js");
var qa = ma.p[0], ra = ma.p[2], sa = ma.tipo === "quadro" ? ma.topo : (ma.tipo === "teto" ? ma.p[1] : ma.p[1] + 0.026), ta = [[qa, sa, ra]];
function ua(Ja, Ka) {
var La = ka.corre(Ja, Ka, na); if (La != null) return La;
var Ma = w(la, Ja, Ka, na), Na = Ma ? ka.dominante({ id: Ma.id, pts: Ma.P }, na) : null, Oa = Na ? ka.estende(Na, Ja, Ka) : null;
return Oa ? ka.yTubo(Oa, Ja, Ka) : null;
}
if (ma.tipo === "teto") return { P: [], x: qa, z: ra, y: sa, topo: [qa, sa, ra] };
if (ma.tipo === "quadro" && oa) { var va = Math.max(-oa.e + 0.02, Math.min(oa.e - 0.02, s(oa, qa, ra))), wa = t(oa, r(oa, qa, ra), va); ta = [[wa[0], sa, wa[1]]]; qa = wa[0]; ra = wa[1]; }
var xa = ua(qa, ra), ya = false;
if (xa == null && oa) { var za = ma.rotY != null && (Math.sin(ma.rotY) * oa.n[0] + Math.cos(ma.rotY) * oa.n[1]) < 0 ? -1 : 1, Aa = t(oa, r(oa, qa, ra), za * (oa.e + 0.25)); xa = ua(Aa[0], Aa[1]); }
if (xa == null) { xa = oa ? oa.y1 : na + 2.6; ya = true; }
if (oa) {
var Ba = r(oa, qa, ra), Ca = ja.X.vaoCruza(oa, Ba, sa, xa, 0.02);
if (Ca) {
var Da = ja.X.caixaDe(oa.id);
if (pa.estrutural(Da)) return { motivo: "no prumo da caixa há " + S(Ca) + " e a parede é estrutural (não se corta na horizontal)" };
var Ea = s(oa, qa, ra), Fa = [Ca.t - Ca.largura / 2 - o, Ca.t + Ca.largura / 2 + o].filter(function (Ja) { return Math.abs(Ja) <= oa.h - 0.03 && !ja.X.vaoCruza(oa, Ja, sa, xa, 0.02) && !ja.X.vaoCruza(oa, (Ba + Ja) / 2, ma.p[1] - 0.005, ma.p[1] + 0.005, -0.05); }).sort(function (Ja, Ka) { return Math.abs(Ja - Ba) - Math.abs(Ka - Ba); });
if (!Fa.length) return { motivo: S(Ca) + " está no prumo da caixa e não há parede ao lado para subir" };
var Ga = Fa[0], Ha = t(oa, Ga, Ea), Ia = Ga > Ba ? 1 : -1;
ta = [[qa + oa.u[0] * Ia * 0.04, ma.p[1], ra + oa.u[1] * Ia * 0.04], [Ha[0], ma.p[1], Ha[1]]]; qa = Ha[0]; ra = Ha[1];
}
}
return { P: ta, x: qa, z: ra, y: xa, semTeto: ya };
}
function S(ja) { return ja.tipo === "pilar" ? "o pilar " + ja.id : (ja.tipo === "tubo" ? "o tubo " + ja.id : (ja.tipo === "janela" ? "a janela " : (ja.tipo === "porta" ? "a porta " : "o vão ")) + ja.id); }
function T(ja, ka, la, ma) {
var na = b("EleTracado", "./eletracado.js"), oa = na.tetos(ka), pa = v(ka);
var qa = V(ja, la, ma), ra = R(ja, oa, pa, la, qa), sa = R(ja, oa, pa, ma, qa);
if (ra.motivo || sa.motivo) return { ok: false, tipo: "vão", motivo: ra.motivo || sa.motivo };
function ta(Ca, Da) { return ja.PW.some(function (Ea) { return Math.abs(r(Ea, Ca, Da)) <= Ea.h && Math.abs(s(Ea, Ca, Da)) <= Ea.e; }); }
function ua(Ca, Da) { var Ea = w(pa, Ca, Da, qa), Fa = Ea ? oa.dominante({ id: Ea.id, pts: Ea.P }, qa) : null, Ga = Fa ? oa.estende(Fa, Ca, Da) : null; if (Ga) return { id: Ga.id, S: Ga }; return { id: Ea ? Ea.id : "sem", y: Math.min(ra.y, sa.y) }; }
var va = oa.drapear([[ra.x, ra.z], [sa.x, sa.z]], qa, Math.max(ra.y, sa.y), { fallback: ua, neutro: ta });
var wa = va.P.slice(), xa = va.sup.map(function (Ca) { return Ca === "degrau" ? "parede" : (Ca && Ca.tipo === "laje" ? "laje" : (Ca && Ca.tipo && Ca.tipo !== "ambiente" ? "forro" : (U(ka, qa) ? "forro" : "laje"))); });
if (wa.length < 2) wa = [[ra.x, Math.max(ra.y, sa.y), ra.z], [sa.x, Math.max(ra.y, sa.y), sa.z]], xa = ["laje"];
var ya = [], za = [];
function Aa(Ca, Da) { var Ea = ya[ya.length - 1]; if (Ea && g(Ea, Ca) < 0.005) return; if (Ea) za.push(Da); ya.push(Ca.slice()); }
ra.P.forEach(function (Ca) { Aa(Ca, "parede"); });
wa.forEach(function (Ca, Da) { Aa(Ca, Da ? xa[Da - 1] : "parede"); });
sa.P.slice().reverse().forEach(function (Ca) { Aa(Ca, "parede"); });
var Ba = [];
if (va.semTeto || ra.semTeto || sa.semTeto) Ba.push("sem forro, laje nem telhado no modelo ali: o eletroduto foi a " + h(Math.max(ra.y, sa.y) - qa) + " m do piso; modele o teto para ele acompanhar");
na.batidas(wa, ja.barreiras).forEach(function (Ca) { Ba.push("cruza " + (Ca.tipo === "pilar" ? "o pilar " : (Ca.tipo === "abertura" ? "a abertura " : "")) + Ca.id + " no teto: confira"); });
return { ok: true, P: ya, ap: za, avisos: Ba };
}
function U(ja, ka) { return c(ja && ja.forros).some(function (la) { return la && !i(la) && d(la.cota, 0) > ka + 1.5 && d(la.cota, 0) < ka + 5; }); }
function V(ja, ka, la) {
var ma = [ka, la].map(function (na) { var oa = N(ja.PW, na); return oa ? oa.y0 : null; }).filter(function (na) { return na != null; });
return ma.length ? Math.min.apply(null, ma) : Math.min(ka.p[1], la.p[1]) - 2.6;
}
function W(ja) {
var ka = b("EleTracado", "./eletracado.js"), la = P(ja.estado, ja.avaliar, ja.fora), ma = ja.de, na = ja.para;
if (!ma || !na) return { ok: false, tipo: "ponta", motivo: "clique numa caixa, tomada ou interruptor nas duas pontas" };
if (ma.id === na.id) return { ok: false, tipo: "ponta", motivo: "as duas pontas são a mesma caixa" };
var oa = ja.caminho === "parede" ? Q(la, ma, na) : T(la, ja.estado, ma, na);
if (!oa.ok) return { ok: false, tipo: oa.tipo, motivo: oa.motivo, porCima: ja.caminho === "parede" && T(la, ja.estado, ma, na).ok };
var pa = [], qa = [], ra = c(ja.ids).slice(), sa = 0, ta = e(ja.prefixo || ("elm-" + Date.now().toString(36))), ua = 0;
[ma, na].forEach(function (za, Aa) {
if (!za.semCaixa) return;
pa.push({ op: "peca", id: ta + "-cx" + Aa, peca: "caixa_4x2", sistema: "eletrica", material: "pvc", x: f(za.p[0]), y: f(za.p[1]), z: f(za.p[2]), rotY: f(za.rotY), alturaPiso: f(za.p[1] - V(la, za, za)) });
});
for (var va = 1; va < oa.P.length; va++) {
if (g(oa.P[va - 1], oa.P[va]) < 0.005) continue;
var wa = oa.ap[va - 1], xa = ra.length ? ra.shift() : ta + "-" + (++sa);
var ya = ja.material && !/corrugado/.test(ja.material) ? ja.material : (wa === "laje" || wa === "piso" ? "elet_corrugado_ref" : "elet_corrugado");
pa.push({ op: "trecho", id: xa, sistema: "eletrica", material: ya, dn: d(ja.dn, 20), p1: k(oa.P[va - 1]), p2: k(oa.P[va]), aplicacao: wa, curvaDN: ka.curvaDN() });
qa.push(xa); ua += g(oa.P[va - 1], oa.P[va]);
}
return { ok: true, ops: pa, trechos: qa, sobram: ra, pontos: oa.P, ap: oa.ap, comprimento: f(ua), curvas: Math.max(0, oa.P.length - 2), avisos: oa.avisos || [] };
}
function X(ja, ka) {
var la = x(ja, ka); if (!la) return null;
var ma = { tipo: "familia", famId: ka.famId }; if (B(ma, la) !== "aparelho") return null;
var na = D(ma, la), oa = d(ka.rotY, 0), pa = C(ma, la, "aparelho") + 0.025;
return { x: d(ka.x, 0) - Math.sin(oa) * pa, y: d(ka.y, 0) + (na.centro == null ? 0 : na.centro), z: d(ka.z, 0) - Math.cos(oa) * pa, rotY: oa };
}
function Y(ja, ka) { return /^caixa_4x/.test(e(ja && ja.peca)) && !i(ja) && Math.sqrt(Math.pow(d(ja.x, 0) - ka.x, 2) + Math.pow(d(ja.z, 0) - ka.z, 2)) <= 0.07 && Math.abs(d(ja.y, 0) - ka.y) <= 0.10; }
function Z(ja) {
var ka = ja.op; if (!ka || ka.host) return null;
var la = X(ja.avaliar, ka); if (!la) return null;
var ma = [la.x, la.y, la.z], na = la.rotY, oa = [Math.sin(na), Math.cos(na)], pa = q(ja.estado);
var qa = pa.filter(function (sa) { return ma[1] > sa.y0 && ma[1] < sa.y1 && Math.abs(r(sa, ma[0], ma[2])) <= sa.h && Math.abs(s(sa, ma[0], ma[2])) <= sa.e + 0.005 && Math.abs(sa.n[0] * oa[0] + sa.n[1] * oa[1]) > 0.9; })[0];
if (!qa) return null;
var ra = c(ja.estado.instalacoes && ja.estado.instalacoes.pecas).concat(c(ja.ops).filter(function (sa) { return sa && sa.op === "peca"; })).some(function (sa) { return Y(sa, la); });
if (ra) return null;
return { op: "peca", id: e(ka.id) + "-cx", peca: "caixa_4x2", sistema: "eletrica", material: "pvc", x: f(ma[0]), y: f(ma[1]), z: f(ma[2]), rotY: f(na), alturaPiso: f(ma[1] - qa.y0) };
}
var _ = /^(.*)-cx\d*$/;
function $(ja, ka, la, ma) {
return c(ja && ja.familias).some(function (na) {
if (!na || na.host || (ma && ma[e(na.id)]) || Math.abs(d(na.x, 0) - d(la.x, 0)) > 0.3 || Math.abs(d(na.z, 0) - d(la.z, 0)) > 0.3) return false;
var oa = X(ka, na); return !!oa && Y(la, oa);
});
}
function aa(ja, ka) { ka = ka || []; if (ja && ja.op === "lote") c(ja.ops).forEach(function (la) { aa(la, ka); }); else if (ja) ka.push(ja); return ka; }
function ba(ja, ka) {
return c(ja && ja.instalacoes && ja.instalacoes.trechos).some(function (la) { return la && la.sistema === "eletrica" && la.p1 && la.p2 && (g(j(la.p1), j(ka)) <= 0.12 || g(j(la.p2), j(ka)) <= 0.12); });
}
function ca(ja) {
var ka = b("BimEdit", "./bimedit.js"), la = ja && ja.estado; if (!ka || !la || !ja.op) return null;
var ma = {}, na = [];
aa(ja.op).forEach(function (Ba) {
if (Ba.id != null) ma[e(Ba.id)] = 1;
c(Ba.ids).forEach(function (Da) { ma[e(Da)] = 1; });
var Ca = Ba.op === "matriz" ? c(Ba.novos) : (Ba.op === "transformar" && Ba.copia && Ba.novos ? [Ba.novos] : []);
Ca.forEach(function (Da) { Object.keys(Da || {}).forEach(function (Ea) { na.push([e(Ea), e(Da[Ea])]); }); });
});
if (!Object.keys(ma).length) return null;
var oa = {}; c(la.familias).forEach(function (Ba) { if (Ba) oa[e(Ba.id)] = Ba; });
var pa = c(la.instalacoes && la.instalacoes.pecas), qa = {}, ra = [];
Object.keys(ma).forEach(function (Ba) {
var Ca = oa[Ba]; if (!Ca || Ca.host) return;
var Da = X(ja.avaliar, Ca); if (!Da) return;
var Ea = pa.filter(function (Fa) { return Y(Fa, Da); });
if (Ea.length) qa[Ba] = { f: Ca, e: Da, ali: Ea, dela: Ea.filter(function (Fa) { var Ga = _.exec(e(Fa.id)); return !!Ga && (Ga[1] === Ba || (/^f\d+$/.test(Ga[1]) && !oa[Ga[1]])); }) };
});
na.forEach(function (Ba) { var Ca = oa[Ba[0]], Da = Ca && !Ca.host ? X(ja.avaliar, Ca) : null; if (!Da) return; var Ea = pa.filter(function (Fa) { return Y(Fa, Da); })[0]; if (Ea) ra.push({ novo: Ba[1], e: Da, caixa: Ea }); });
if (!Object.keys(qa).length && !ra.length) return null;
var sa; try { sa = ka.aplicar(JSON.parse(JSON.stringify(c(ja.ops).concat([ja.op])))); } catch (Ba) { return null; }
var ta = {}; c(sa.familias).forEach(function (Ba) { if (Ba) ta[e(Ba.id)] = Ba; });
var ua = [], va = [], wa = {};
function xa(Ba) { if (va.indexOf(Ba) < 0) va.push(Ba); }
Object.keys(qa).forEach(function (Ba) {
var Ca = qa[Ba], Da = ta[Ba], Ea = Da ? X(ja.avaliar, Da) : null;
if (Da && (!Ea || (Math.abs(d(Da.x, 0) - d(Ca.f.x, 0)) < 1e-4 && Math.abs(d(Da.z, 0) - d(Ca.f.z, 0)) < 1e-4 && Math.abs(Ea.y - Ca.e.y) < 1e-4 && Math.abs(Math.sin((Ea.rotY - Ca.e.rotY) / 2)) < 1e-4))) return;
var Fa = Ca.dela.filter(function (Ga) { return !ma[e(Ga.id)] && !wa[e(Ga.id)]; });
if (Da && !Ca.dela.length && !Ca.ali.some(function (Ga) { return ma[e(Ga.id)]; })) xa("A caixa ficou na parede: ela já existia ou é de outra peça.");
Fa.forEach(function (Ga) {
var Ha = {}; Ha[Ba] = 1;
if ($(sa, ja.avaliar, Ga, Ha)) { if (Da) xa("A caixa ficou na parede: ela serve outra peça."); return; }
wa[e(Ga.id)] = 1;
if (!Da) { ua.push({ op: "apagar", id: Ga.id }); if (ba(sa, Ga)) xa("A caixa saiu junto: confira o eletroduto que chegava nela."); return; }
var Ia = Ea.rotY - Ca.e.rotY, Ja = Math.cos(Ia), Ka = Math.sin(Ia), La = d(Ga.x, 0) - Ca.e.x, Ma = d(Ga.z, 0) - Ca.e.z, Na = JSON.parse(JSON.stringify(Ga));
Na.op = "peca"; Na.x = f(Ea.x + La * Ja + Ma * Ka); Na.z = f(Ea.z - La * Ka + Ma * Ja); Na.y = f(Ea.y + d(Ga.y, 0) - Ca.e.y); Na.rotY = f(d(Ga.rotY, 0) + Ia);
if (Ga.alturaPiso != null) Na.alturaPiso = f(d(Ga.alturaPiso, 0) + (Ea.y - Ca.e.y));
if (Da.nivelId && Da.nivelId !== Ca.f.nivelId) Na.nivelId = Da.nivelId;
ua.push(Na);
if (ba(sa, Ga) && !ba(sa, Na)) xa("O eletroduto ligado na caixa ficou no lugar antigo: confira (arrastar a peça leva o eletroduto).");
});
});
var ya = {}; c(sa.instalacoes && sa.instalacoes.pecas).forEach(function (Ba) { ya[e(Ba.id)] = 1; });
ra.forEach(function (Ba) {
var Ca = ta[Ba.novo], Da = Ca && !Ca.host ? X(ja.avaliar, Ca) : null; if (!Da) return;
if (c(sa.instalacoes && sa.instalacoes.pecas).concat(ua.filter(function (Ha) { return Ha.op === "peca"; })).some(function (Ha) { return Y(Ha, Da); })) return;
var Ea = JSON.parse(JSON.stringify(Ba.caixa)), Fa = Ba.novo + "-cx", Ga = 1; while (ya[Fa]) Fa = Ba.novo + "-cx" + (++Ga); ya[Fa] = 1;
delete Ea.nivelId; delete Ea.fixo; if (Ca.nivelId) Ea.nivelId = Ca.nivelId;
Ea.op = "peca"; Ea.id = Fa; Ea.x = f(Da.x); Ea.y = f(Da.y + d(Ba.caixa.y, 0) - Ba.e.y); Ea.z = f(Da.z); Ea.rotY = f(Da.rotY);
if (Ba.caixa.alturaPiso != null) Ea.alturaPiso = f(d(Ba.caixa.alturaPiso, 0) + (Da.y - Ba.e.y));
ua.push(Ea);
});
if (!ua.length) return va.length ? { op: ja.op, avisos: va } : null;
var za = {};
if (ja.op.op === "lote") { Object.keys(ja.op).forEach(function (Ba) { za[Ba] = ja.op[Ba]; }); za.ops = c(ja.op.ops).concat(ua); }
else { za = { op: "lote", id: "cxa-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), origem: "ele-manual", ops: [ja.op].concat(ua) }; if (ja.op.vistaMuda) za.vistaMuda = ja.op.vistaMuda; if (ja.op.nivelMover) za.nivelMover = ja.op.nivelMover; }
var Aa = ka.sanear([za])[0];
return Aa ? { op: Aa, avisos: va } : null;
}
function da(ja, ka, la, ma) {
var na = b("EleTracado", "./eletracado.js"), oa = e(la), pa = (ja && ja.instalacoes) || {};
var qa = c(pa.trechos).filter(function (wa) { return wa && e(wa.id) === oa && wa.sistema === "eletrica"; })[0];
if (!qa) return { ok: false, motivo: "selecione um eletroduto" };
ma = ma || {}; var ra = ma.lista || (ma.lista = L(ja, ka)), sa = ma.porQ || (ma.porQ = {}), ta = ra.filter(function (wa) { return wa.tipo === "quadro"; });
var ua = null;
(ta.length ? ta : [null]).forEach(function (wa) {
if (ua && ua.ok) return;
var xa = sa[wa ? wa.id : ""]; if (!xa) {
var ya = na.grafo(ja, wa ? { id: wa.id, p: wa.p, raio: 0.5, u: [Math.cos(wa.rotY), -Math.sin(wa.rotY)], dir: [Math.sin(wa.rotY), Math.cos(wa.rotY)], largura: wa.largura, altura: wa.altura } : null, []);
xa = sa[wa ? wa.id : ""] = na.caminhos({ estado: ja, analise: { ok: true, grafo: ya, pontos: [], eletrodutos: {} } }); }
var za = xa.caminhos.filter(function (Ka) { return Ka.trechos.indexOf(oa) >= 0; });
var Aa = za.filter(function (Ka) { return va(Ka.de) && va(Ka.para) && va(Ka.de) !== va(Ka.para); });
if (!Aa.length) { ua = ua || { ok: false, motivo: "este eletroduto não vai de uma caixa a outra (tem ponta solta ou deriva de outro eletroduto)" }; return; }
if (Aa.length > 1) { ua = { ok: false, motivo: "este trecho é tronco de " + Aa.length + " caminhos: selecione um trecho que seja de um caminho só" }; return; }
var Ba = Aa[0], Ca = {}; xa.caminhos.forEach(function (Ka) { if (Ka !== Ba) Ka.trechos.forEach(function (La) { Ca[La] = 1; }); });
var Da = Ba.trechos.filter(function (Ka) { return Ca[Ka]; }), Ea = Ba.trechos.filter(function (Ka) { return !Ca[Ka]; });
var Fa = va(Ba.de), Ga = va(Ba.para), Ha = {}; c(pa.trechos).forEach(function (Ka) { Ha[e(Ka.id)] = Ka; });
Ea = Ea.filter(function (Ka) {
var La = j(Ha[Ka].p1), Ma = j(Ha[Ka].p2);
var Na = c(pa.trechos).some(function (Oa) {
if (!Oa || Oa.sistema !== "eletrica" || Ba.trechos.indexOf(e(Oa.id)) >= 0 || !Oa.p1 || !Oa.p2) return false;
return [j(Oa.p1), j(Oa.p2)].some(function (Pa) { return ea(Pa, La, Ma) <= 0.03 && g(Pa, La) > 0.03 && g(Pa, Ma) > 0.03; });
});
if (Na) Da.push(Ka); return !Na;
});
if (!Ea.length) { ua = { ok: false, motivo: "este caminho é todo compartilhado com outros eletrodutos: mude os ramais primeiro" }; return; }
var Ia = c(Ba.passagem).map(function (Ka) { return Ka.id; }).filter(function (Ka) { return /^elecp-/.test(Ka); });
var Ja = Ia.filter(function (Ka) {
var La = c(pa.pecas).filter(function (Ma) { return Ma && e(Ma.id) === Ka; })[0]; if (!La) return false;
return !c(pa.trechos).some(function (Ma) { return Ma && Ma.sistema === "eletrica" && Ma.p1 && Ma.p2 && Ea.indexOf(e(Ma.id)) < 0 && [j(Ma.p1), j(Ma.p2)].some(function (Na) { return g(Na, j(La)) <= 0.12; }); });
});
ua = { ok: true, de: Fa, para: Ga, trechos: Ba.trechos.slice(), tirar: Ea, ficam: Da, caixas: Ja, onde: Ba.onde === "teto" ? "teto" : (Ba.onde === "parede" ? "parede" : Ba.onde), dn: Ba.dn,
avisos: Da.length ? ["o trecho " + Da.join(", ") + " também serve a outro caminho e ficou"] : [] };
});
return ua;
function va(wa) { if (!wa || wa.tipo === "solta" || wa.tipo === "derivacao" || wa.id == null) return null; return ra.filter(function (xa) { return xa.id === e(wa.id); })[0] || null; }
}
function ea(ja, ka, la) { var ma = [la[0] - ka[0], la[1] - ka[1], la[2] - ka[2]], na = ma[0] * ma[0] + ma[1] * ma[1] + ma[2] * ma[2], oa = na > 0 ? Math.max(0, Math.min(1, ((ja[0] - ka[0]) * ma[0] + (ja[1] - ka[1]) * ma[1] + (ja[2] - ka[2]) * ma[2]) / na)) : 0; return g(ja, [ka[0] + ma[0] * oa, ka[1] + ma[1] * oa, ka[2] + ma[2] * oa]); }
function fa(ja) {
var ka = da(ja.estado, ja.avaliar, ja.trecho); if (!ka.ok) return ka;
var la = ja.estado.instalacoes, ma = {}; c(la.trechos).forEach(function (ya) { ma[e(ya.id)] = ya; });
var na = {}, oa = 0, pa = null; ka.tirar.forEach(function (ya) { na[ya] = 1; var za = ma[ya]; oa = Math.max(oa, d(za.dn, 0)); if (!/corrugado/.test(e(za.material))) pa = za.material; });
var qa = c(la.ligacoes).filter(function (ya) { return ya && ka.tirar.some(function (za) { return za.indexOf(e(ya.id) + "-") === 0; }); })[0];
var ra = e(ja.prefixo || ("elm-" + Date.now().toString(36))); if (qa) ra = e(qa.id) + "-" + ra;
var sa = W({ estado: ja.estado, avaliar: ja.avaliar, de: ka.de, para: ka.para, caminho: ja.caminho, dn: oa || 20, material: pa, fora: na, ids: ka.tirar, prefixo: ra });
if (!sa.ok) return sa;
var ta = {}; [e(ja.trecho)].concat(ka.tirar).forEach(function (ya) { var za = ma[ya]; if (za && na[ya]) ga.forEach(function (Aa) { if (ta[Aa] === undefined && za[Aa] !== undefined && za[Aa] !== null && za[Aa] !== "") ta[Aa] = za[Aa]; }); });
sa.ops.forEach(function (ya) { if (ya.op === "trecho") Object.keys(ta).forEach(function (za) { ya[za] = ta[za]; }); });
var ua = sa.ops.slice(), va = {}; sa.sobram.forEach(function (ya) { va[ya] = 1; });
ha(ja.estado, ka, sa, va, ua);
sa.sobram.forEach(function (ya) { ua.push({ op: "apagar", id: ya }); });
ka.caixas.forEach(function (ya) { ua.push({ op: "apagar", id: ya }); });
c(ja.estado.familias).forEach(function (ya) {
var za = ya && ya.inst && ya.inst.Projeto_eletrico; if (!za) return;
var Aa = null; try { Aa = JSON.parse(za); } catch (Ea) { return; }
var Ba = Aa && Aa.eletrodutos; if (!Ba) return;
var Ca = [], Da = false; ka.tirar.forEach(function (Ea) { if (Ba[Ea]) { Da = true; Ba[Ea].forEach(function (Fa) { if (Ca.indexOf(Fa) < 0) Ca.push(Fa); }); } });
if (!Da) return;
Ca.sort();
sa.sobram.forEach(function (Ea) { delete Ba[Ea]; }); sa.trechos.forEach(function (Ea) { Ba[Ea] = Ca.slice(); });
ua.push({ op: "instancia", id: e(ya.id), inst: { Projeto_eletrico: JSON.stringify(Aa) } });
});
var wa = [].concat(c(ja.estado.cotas), c(ja.estado.cotas3d)).filter(function (ya) { return ya && c(ya.refs).some(function (za) { return za && na[e(za.el)]; }); }).length;
var xa = ka.avisos.concat(sa.avisos);
if (wa) xa.push(wa + (wa > 1 ? " cotas estavam presas" : " cota estava presa") + " no caminho antigo: confira");
return { ok: true, ops: ua, trechos: sa.trechos, pontos: sa.pontos, comprimento: sa.comprimento, curvas: sa.curvas, de: ka.de.id, para: ka.para.id, tirados: ka.tirar, ficam: ka.ficam, avisos: xa };
}
var ga = ["cabo", "comentarios", "nome", "faseCriada", "faseDemolida", "nivelId"];
function ha(ja, ka, la, ma, na) {
var oa = ja.instalacoes || {}, pa = {}; ka.tirar.forEach(function (va) { pa[va] = 1; });
c(oa.ligacoes).forEach(function (va) {
var wa = va && va.fiacao; if (!wa) return;
var xa = {}, ya = false;
ka.tirar.forEach(function (Ba) {
if (!wa[Ba]) return; ya = true; var Ca = {};
e(wa[Ba].c).split(" ").forEach(function (Da) { if (Da) Ca[Da] = (Ca[Da] || 0) + 1; });
Object.keys(Ca).forEach(function (Da) { xa[Da] = Math.max(xa[Da] || 0, Ca[Da]); });
});
if (!ya) return;
var za = []; Object.keys(xa).forEach(function (Ba) { for (var Ca = 0; Ca < xa[Ba]; Ca++) za.push(Ba); });
var Aa = { op: "ligEletrica" }; Object.keys(va).forEach(function (Ba) { if (Ba !== "op") Aa[Ba] = va[Ba]; });
Aa.fiacao = {}; Object.keys(wa).forEach(function (Ba) { if (!pa[Ba]) Aa.fiacao[Ba] = wa[Ba]; });
la.trechos.forEach(function (Ba) { Aa.fiacao[Ba] = { n: za.length, c: za.join(" ") }; });
na.push(Aa);
});
var qa = oa.nomesSistema || {}, ra = "";
ka.tirar.forEach(function (va) { if (!ra && qa[va]) ra = qa[va]; });
if (ra) {
ka.tirar.forEach(function (va) { if (ma[va] && qa[va]) na.push({ op: "instSistema", id: va, nome: "" }); });
la.trechos.forEach(function (va) { na.push({ op: "instSistema", id: va, nome: ra }); });
}
Object.keys(oa.nomesPrumada || {}).forEach(function (va) {
if (!ma[va] || !la.trechos.length) return;
na.push({ op: "instPrumada", id: va, nome: "" }); na.push({ op: "instPrumada", id: la.trechos[0], nome: oa.nomesPrumada[va], ids: la.trechos.slice() });
});
var sa = null, ta = -1;
la.ops.forEach(function (va) { if (va.op !== "trecho") return; var wa = Math.sqrt(Math.pow(va.p2.x - va.p1.x, 2) + Math.pow(va.p2.z - va.p1.z, 2)); if (wa > ta) { ta = wa; sa = va.id; } });
var ua = {}; c(ja.identificadores).forEach(function (va) { if (va && !ma[va.alvo]) ua[va.vista + "|" + va.alvo] = 1; });
c(ja.identificadores).forEach(function (va) {
if (!va || !sa || !(ma[va.alvo] || c(va.cadeia).some(function (Ca) { return ma[Ca]; }))) return;
var wa = ma[va.alvo] ? sa : va.alvo, xa = {}; xa[va.alvo] = 1;
na.push({ op: "desidentificar", vista: va.vista, alvos: xa });
if (ma[va.alvo] && ua[va.vista + "|" + wa]) return;
ua[va.vista + "|" + wa] = 1;
var ya = {}; ya[wa] = va.param; var za = { op: "identificar", vista: va.vista, alvos: ya };
if (va.cadeia) { za.cadeias = {}; za.cadeias[wa] = la.trechos.slice(); }
na.push(za);
var Aa = {}; ["dx", "dy", "ch"].forEach(function (Ca) { if (va[Ca] != null) Aa[Ca] = va[Ca]; });
if (Object.keys(Aa).length) { var Ba = {}; Ba[wa] = Aa; na.push({ op: "identificarAjustar", vista: va.vista, alvos: Ba }); }
});
}
var ia = { ALCANCE: m, paredes: q, vaos: y, classeDe: B, recuo: C, medidas: D, ocupantes: E, pose: K,
pontas: L, pontaDe: M, embutir: Z, caixaDaPeca: X, serveOutra: $, acompanhar: ca, plano: W, caminhoDe: da, refazer: fa };
a.EleManual = ia;
if (typeof module !== "undefined" && module.exports) module.exports = ia;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
