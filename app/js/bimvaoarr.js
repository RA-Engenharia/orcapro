/*RA:52296f9e0c65b6d439645c417b646465:c36ba81408aed4659ee9f0a05a6e3cdc*/
(function (a) {
"use strict";
function b(na, oa) { if (a[na]) return a[na]; if (typeof require === "function") { try { return require(oa); } catch (pa) {} } return null; }
function c() { return b("BimEdit", "./bimedit.js"); }
function d() { return b("BimArq", "./bimarq.js"); }
function e(na) { return Array.isArray(na) ? na : []; }
function f(na, oa) { var pa = Number(na); return isFinite(pa) ? pa : oa; }
function g(na) { return typeof na === "number" && isFinite(na); }
function h(na) { return Math.round(na * 10000) / 10000; }
function i(na) { return Math.round(na * 1e6) / 1e6; }
function j(na, oa) { return { x: na, z: oa }; }
function k(na, oa) { return j(na.x - oa.x, na.z - oa.z); }
function l(na, oa) { return na.x * oa.x + na.z * oa.z; }
function m(na) { return j(Math.cos(na), -Math.sin(na)); }
function n(na) { return j(Math.sin(na), Math.cos(na)); }
function o(na, oa) {
na = Math.round(na * 1e4) / 1e4;
if (oa == null) oa = Math.abs(na * 100 - Math.round(na * 100)) > 0.05 ? 3 : 2;
var pa = Math.pow(10, oa); return (Math.round(na * pa + (na >= 0 ? 1e-7 : -1e-7)) / pa).toFixed(oa).replace(".", ",");
}
var p = 1e-6;
var q = ["face", "nucleo", "eixo"];
var r = { face: "face da parede", nucleo: "face do núcleo", eixo: "eixo" };
function s(na) { return !!na && na.tipo === "parede" && g(na.cx) && g(na.cz) && na.comprimento > 0 && na.espessura > 0 && g(na.rotY) && !na.arco; }
function t(na) { var oa = f(na.altura, 0), pa = f(na.cy, 0); return [pa - oa / 2, pa + oa / 2]; }
function u(na, oa) { var pa = t(na), qa = t(oa); return Math.min(pa[1], qa[1]) - Math.max(pa[0], qa[0]) > 0.05; }
function v(na, oa) { var pa = e(na && na.caixas); for (var qa = 0; qa < pa.length; qa++) if (pa[qa] && pa[qa].id === oa) return pa[qa]; return null; }
function w(na, oa) { var pa = e(na && na.familias); for (var qa = 0; qa < pa.length; qa++) if (pa[qa] && pa[qa].id === oa) return pa[qa]; return null; }
function x(na) { var oa = d(); if (oa && oa.ladosParede) { try { return oa.ladosParede(na); } catch (pa) {} } return { fora: 0, nucleo: na.espessura, dentro: 0, t: na.espessura }; }
function y(na) {
var oa = x(na), pa = f(na.espessura, 0) / 2, qa = -pa + f(oa.fora, 0), ra = pa - f(oa.dentro, 0);
return na.inverterFaces ? [-ra, -qa] : [qa, ra];
}
function z(na, oa, pa) {
var qa = w(na, pa); if (!qa || !qa.host || qa.host.id == null) return null;
var ra = v(na, qa.host.id); if (!s(ra)) return null;
var sa = typeof oa === "function" ? oa(qa.famId, qa.tipoId, qa.inst) : null;
var ta = 0, ua = 0, va = 0, wa = 0, xa = false;
if (sa && sa.abertura && sa.abertura.largura > 0) {
ta = f(sa.abertura.largura, 0); ua = f(sa.abertura.altura, 0); va = f(sa.abertura.peitoril, 0); wa = f(sa.abertura.deslocX, 0); xa = true;
} else if (sa && sa.caixa && g(sa.caixa.x0) && g(sa.caixa.x1)) {
ta = sa.caixa.x1 - sa.caixa.x0; wa = (sa.caixa.x0 + sa.caixa.x1) / 2; va = f(sa.caixa.y0, 0); ua = f(sa.caixa.y1, 0) - va;
} else return null;
if (!(ta > 0)) return null;
var ya = !!(sa && sa.valores && g(sa.valores.Peitoril));
return { id: pa, f: qa, parede: ra, t: f(qa.host.t, 0), desl: wa, largura: ta, altura: ua, peitoril: va, vao: xa, peitorilEditavel: ya, fixo: !!qa.fixo, base: f(ra.cy, 0) - f(ra.altura, 0) / 2 };
}
function A(na, oa, pa, qa) {
var ra = typeof pa === "object" ? pa : v(na, pa);
if (!s(ra)) return null;
var sa = m(ra.rotY), ta = j(ra.cx, ra.cz), ua = ra.comprimento, va = ua / 2, wa = [];
e(na && na.caixas).forEach(function (za) {
if (!za || za.id === ra.id || !s(za) || !u(ra, za)) return;
var Aa = m(za.rotY), Ba = n(za.rotY), Ca = l(sa, Ba);
if (Math.abs(Ca) < 0.05) return;
var Da = j(za.cx, za.cz), Ea = l(k(ta, Da), Ba), Fa = za.espessura / 2;
function Ga(Pa) { return (Pa - Ea) / Ca; }
var Ha = Ga(0), Ia = j(ta.x + sa.x * Ha, ta.z + sa.z * Ha), Ja = l(k(Ia, Da), Aa);
if (Math.abs(Ja) > za.comprimento / 2 + Math.max(Fa, ra.espessura / 2) + 0.01) return;
var Ka = Math.min(Ga(-Fa), Ga(Fa)), La = Math.max(Ga(-Fa), Ga(Fa));
if (La < -va - 1e-3 || Ka > va + 1e-3) return;
var Ma = y(za), Na = Math.min(Ga(Ma[0]), Ga(Ma[1])), Oa = Math.max(Ga(Ma[0]), Ga(Ma[1]));
wa.push({ id: za.id, f0: i(Ka), f1: i(La), n0: i(Na), n1: i(Oa), eixo: i(Ha) });
});
var xa = [[-va, va]];
wa.forEach(function (za) {
var Aa = [];
xa.forEach(function (Ba) {
if (za.f1 <= Ba[0] + p || za.f0 >= Ba[1] - p) { Aa.push(Ba); return; }
if (za.f0 > Ba[0] + p) Aa.push([Ba[0], za.f0]);
if (za.f1 < Ba[1] - p) Aa.push([za.f1, Ba[1]]);
});
xa = Aa;
});
var ya = [];
e(na && na.familias).forEach(function (za) {
if (!za || za.id === qa || !za.host || za.host.id !== ra.id) return;
var Aa = z(na, oa, za.id); if (!Aa || !Aa.vao) return;
var Ba = Aa.t + Aa.desl; ya.push({ id: za.id, x0: i(Ba - Aa.largura / 2), x1: i(Ba + Aa.largura / 2), c: i(Ba) });
});
return { parede: ra, L: ua, cruz: wa, livres: xa.map(function (za) { return { a: i(za[0]), b: i(za[1]) }; }), vaos: ya };
}
function C(na, oa) {
var pa = na.L / 2, qa = [{ s: -pa, k: "ponta", id: null }, { s: pa, k: "ponta", id: null }];
na.cruz.forEach(function (ra) {
if (oa === "eixo") qa.push({ s: ra.eixo, k: "eixo", id: ra.id });
else if (oa === "nucleo") { qa.push({ s: ra.n0, k: "nucleo", id: ra.id }); qa.push({ s: ra.n1, k: "nucleo", id: ra.id }); }
else { qa.push({ s: ra.f0, k: "face", id: ra.id }); qa.push({ s: ra.f1, k: "face", id: ra.id }); }
});
na.vaos.forEach(function (ra) {
if (oa === "eixo") qa.push({ s: ra.c, k: "vao-eixo", id: ra.id });
else { qa.push({ s: ra.x0, k: "vao", id: ra.id }); qa.push({ s: ra.x1, k: "vao", id: ra.id }); }
});
return qa;
}
function D(na) { return q.indexOf(na) >= 0 ? na : "face"; }
function E(na, oa, pa, qa) {
qa = qa || {};
var ra = z(na, oa, pa); if (!ra) return null;
var sa = qa.paredeId != null && qa.paredeId !== ra.parede.id ? v(na, qa.paredeId) : ra.parede;
if (!s(sa)) return null;
var ta = g(qa.t) ? qa.t : (sa === ra.parede ? ra.t : 0), ua = ta + ra.desl, va = ua - ra.largura / 2, wa = ua + ra.largura / 2;
var xa = A(na, oa, sa, pa); if (!xa) return null;
var ya = qa.modos || {}, za = D(ya.esq), Aa = D(ya.dir), Ba = null, Ca = null;
C(xa, za).forEach(function (Ea) { if (Ea.s <= va + 1e-6 && (!Ba || Ea.s > Ba.s)) Ba = Ea; });
C(xa, Aa).forEach(function (Ea) { if (Ea.s >= wa - 1e-6 && (!Ca || Ea.s < Ca.s)) Ca = Ea; });
var Da = f(sa.cy, 0) - f(sa.altura, 0) / 2;
return {
id: pa, paredeId: sa.id, parede: sa, info: ra, t: i(ta), tVao: i(ua), x0: i(va), x1: i(wa), L: xa.L, refs: xa, base: Da,
esq: Ba ? { valor: i(va - Ba.s), s: Ba.s, k: Ba.k, ref: Ba.id, modo: za } : null,
dir: Ca ? { valor: i(Ca.s - wa), s: Ca.s, k: Ca.k, ref: Ca.id, modo: Aa } : null,
peitoril: { valor: i(ra.peitoril), editavel: ra.peitoril !== null && ra.peitorilEditavel, y0: Da, y1: Da + ra.peitoril }
};
}
function F(na, oa, pa, qa, ra, sa) {
var ta = z(na, oa, pa); if (!ta) return { ok: false, erro: "Não é uma abertura hospedada em parede reta." };
var ua = A(na, oa, qa, pa); if (!ua) return { ok: false, erro: "Parede não encontrada." };
var va = g(sa) && sa > 0 ? sa : ta.largura;
var wa = ra - va / 2, xa = ra + va / 2, ya = ua.L / 2;
if (wa < -ya - 1e-6 || xa > ya + 1e-6) return { ok: false, erro: "A abertura sairia da parede.", motivo: "fora" };
var za = ua.livres.some(function (Ba) { return wa >= Ba.a - 1e-6 && xa <= Ba.b + 1e-6; });
if (!za) return { ok: false, erro: "A abertura entraria na parede que cruza.", motivo: "cruza" };
if (ta.vao) {
var Aa = null;
ua.vaos.forEach(function (Ba) { if (!Aa && wa < Ba.x1 - 1e-6 && xa > Ba.x0 + 1e-6) Aa = Ba.id; });
if (Aa) return { ok: false, erro: "Sobreporia outra abertura (" + Aa + "): nada foi aplicado.", motivo: "sobrepoe", conflito: Aa };
}
return { ok: true };
}
function G(na, oa, pa) {
var qa = c(), ra = qa ? qa.posicaoHospedada(na, pa) : { x: na.cx, z: na.cz };
return { op: "mover", id: oa, cx: h(ra.x), cz: h(ra.z), host: { id: na.id, t: i(pa) } };
}
function H(na, oa, pa, qa, ra) {
var sa = z(na, oa, pa); if (!sa) return { ok: false, erro: "Não é uma abertura hospedada em parede reta." };
if (sa.fixo) return { ok: false, erro: "Elemento fixado: use Desafixar antes." };
var ta = v(na, qa); if (!s(ta)) return { ok: false, erro: "Parede não encontrada." };
var ua = F(na, oa, pa, qa, ra); if (!ua.ok) return ua;
return { ok: true, op: G(ta, pa, ra - sa.desl), t: i(ra - sa.desl), tVao: i(ra), paredeId: ta.id };
}
function I(na, oa, pa, qa, ra) {
var sa = z(na, oa, pa); if (!sa) return { ok: false, erro: "Não é uma abertura hospedada em parede reta." };
if (sa.fixo) return { ok: false, erro: "Elemento fixado: use Desafixar antes." };
var ta = m(sa.parede.rotY), ua = f(qa, 0) * ta.x + f(ra, 0) * ta.z;
if (Math.abs(ua) < 1e-6) return { ok: true, nada: true };
var va = H(na, oa, pa, sa.parede.id, sa.t + sa.desl + ua);
if (!va.ok || !va.op) return { ok: false, erro: va.erro || "Não deu para aplicar." };
return { ok: true, op: va.op, t: va.t };
}
function J(na) {
var oa = String(na == null ? "" : na).trim().toLowerCase().replace(/\s+/g, "");
var pa = /^(\d+(?:[.,]\d+)?)(mm|cm|m)?$/.exec(oa); if (!pa) return null;
var qa = parseFloat(pa[1].replace(",", ".")); if (!isFinite(qa)) return null;
if (pa[2] === "cm") return i(qa / 100);
if (pa[2] === "mm") return i(qa / 1000);
if (pa[2] === "m") return i(qa);
return /[.,]/.test(pa[1]) ? i(qa) : i(qa / 100);
}
function K(na, oa, pa, qa, ra, sa) {
if (!g(ra) || ra < 0) return { ok: false, erro: "Valor inválido para a cota." };
var ta = E(na, oa, pa, sa); if (!ta) return { ok: false, erro: "Não é uma abertura hospedada em parede reta." };
if (qa === "peitoril") return L(na, oa, pa, ra);
var ua = ta[qa]; if (!ua) return { ok: false, erro: "Sem referência deste lado." };
var va = ta.info, wa = qa === "esq" ? ua.s + ra + va.largura / 2 : ua.s - ra - va.largura / 2;
var xa = H(na, oa, pa, ta.paredeId, wa);
if (!xa.ok) return xa;
xa.valor = i(ra); xa.lado = qa;
return xa;
}
function L(na, oa, pa, qa) {
var ra = z(na, oa, pa); if (!ra) return { ok: false, erro: "Não é uma abertura hospedada." };
if (!ra.peitorilEditavel) return { ok: false, erro: "Esta família não tem o parâmetro Peitoril." };
if (ra.fixo) return { ok: false, erro: "Elemento fixado: use Desafixar antes." };
if (qa + ra.altura > f(ra.parede.altura, 0) + 1e-6) return { ok: false, erro: "Peitoril + altura do vão (" + o(qa + ra.altura) + " m) passam da altura da parede (" + o(ra.parede.altura) + " m)." };
var sa = ra.f, ta = function (ya) { var za = JSON.parse(JSON.stringify(sa.inst || {})); za.Peitoril = ya; var Aa = oa(sa.famId, sa.tipoId, za); return Aa && Aa.abertura ? f(Aa.abertura.peitoril, NaN) : (Aa && Aa.caixa ? f(Aa.caixa.y0, NaN) : NaN); };
var ua = qa, va = ta(qa);
if (g(va) && Math.abs(va - qa) > 1e-6) { var wa = ta(qa + 0.1), xa = (wa - va) / 0.1; if (g(xa) && Math.abs(xa) > 1e-6) ua = qa + (qa - va) / xa; }
return { ok: true, op: { op: "instancia", id: pa, inst: { Peitoril: i(ua) } }, valor: i(qa), lado: "peitoril" };
}
var M = 0.30;
function N(na, oa, pa) { var qa = JSON.parse(JSON.stringify(na || {})), ra = {}; if (pa) { qa.Largura = i(oa); return qa; } Object.keys(qa.$tipo || {}).forEach(function (sa) { ra[sa] = qa.$tipo[sa]; }); ra.Largura = i(oa); qa.$tipo = ra; return qa; }
function O(na) { return na && na.abertura && na.abertura.largura > 0 ? { w: f(na.abertura.largura, NaN), d: f(na.abertura.deslocX, 0) } : (na && na.caixa && g(na.caixa.x0) && g(na.caixa.x1) ? { w: na.caixa.x1 - na.caixa.x0, d: (na.caixa.x0 + na.caixa.x1) / 2 } : null); }
function P(na, oa, pa) {
var qa = z(na, oa, pa); if (!qa) return { ok: false, erro: "Não é uma abertura hospedada em parede reta." };
if (qa.fixo) return { ok: false, erro: "Elemento fixado: use Desafixar antes." };
if (qa.f.tipoNomeado != null) return { ok: false, erro: "Esta peça segue um tipo do projeto: mude a largura no tipo (Propriedades › Editar tipo)." };
var ra = typeof oa === "function" ? oa(qa.f.famId, qa.f.tipoId, qa.f.inst) : null;
if (!ra || !ra.valores || !g(ra.valores.Largura)) return { ok: false, erro: "Esta família não tem o parâmetro Largura." };
return { ok: true, I: qa, L: ra.valores.Largura, w: qa.largura };
}
function Q(na, oa, pa, qa, ra) {
if (!g(ra) || !(ra > 0)) return { ok: false, erro: "Largura inválida." };
if (ra < M - 1e-9) return { ok: false, erro: "Largura mínima do vão: " + o(M) + " m." };
var sa = P(na, oa, pa); if (!sa.ok) return sa;
var ta = sa.I, ua = ta.f;
var va = false;
function wa(Ja) { return O(oa(ua.famId, ua.tipoId, N(ua.inst, Ja, va))); }
var xa = wa(sa.L), ya = wa(sa.L + 0.1); if (!xa || !ya) return { ok: false, erro: "A família não respondeu à largura." };
var za = (ya.w - xa.w) / 0.1;
if (g(za) && Math.abs(za) < 1e-6) { va = true; xa = wa(sa.L); ya = wa(sa.L + 0.1); if (xa && ya) za = (ya.w - xa.w) / 0.1; }
if (!xa || !g(za) || Math.abs(za) < 1e-6) return { ok: false, erro: "O vão desta família não depende da Largura." };
var Aa = i(sa.L + (ra - xa.w) / za);
if (!(Aa > 0.05)) return { ok: false, erro: "Largura pequena demais para esta família." };
var Ba = wa(Aa); if (!Ba || Math.abs(Ba.w - ra) > 1e-4) return { ok: false, erro: "A família não chega a esta largura (fórmula não linear)." };
var Ca = ta.t + ta.desl, Da = Ca - ta.largura / 2, Ea = Ca + ta.largura / 2;
var Fa = qa === "esq" ? Ea - ra / 2 : (qa === "dir" ? Da + ra / 2 : Ca);
var Ga = F(na, oa, pa, ta.parede.id, Fa, ra); if (!Ga.ok) return Ga;
var Ha = [{ op: "instancia", id: pa, inst: va ? { Largura: Aa } : { $tipo: N(ua.inst, Aa).$tipo } }], Ia = i(Fa - Ba.d);
if (Math.abs(Ia - ta.t) > 1e-6) Ha.push(G(ta.parede, pa, Ia));
return { ok: true, ops: Ha, largura: i(ra), param: Aa, t: Ia, tVao: i(Fa), x0: i(Fa - ra / 2), x1: i(Fa + ra / 2), lado: qa };
}
function R(na, oa, pa, qa, ra, sa) {
sa = sa || {};
var ta = z(na, oa, pa); if (!ta || !ra) return { ok: false, erro: "Não é uma abertura hospedada em parede reta." };
var ua = ta.parede, va = l(k(j(ra.x, ra.z), j(ua.cx, ua.cz)), m(ua.rotY)), wa = ta.t + ta.desl;
var xa = qa === "esq" ? wa + ta.largura / 2 : wa - ta.largura / 2, ya = qa === "esq" ? xa - va : va - xa, za = f(sa.passo, 0.01);
if (za > 0) ya = Math.round(ya / za) * za;
ya = i(Math.max(M, ya));
var Aa = Q(na, oa, pa, qa, ya); Aa.largura = ya;
Aa.x0 = qa === "esq" ? i(xa - ya) : i(xa); Aa.x1 = qa === "esq" ? i(xa) : i(xa + ya);
return Aa;
}
function S(na, oa, pa) {
var qa = k(pa, oa), ra = l(qa, qa); if (ra < 1e-12) return Math.sqrt(l(k(na, oa), k(na, oa)));
var sa = Math.max(0, Math.min(1, l(k(na, oa), qa) / ra)), ta = j(oa.x + qa.x * sa, oa.z + qa.z * sa), ua = k(na, ta);
return Math.sqrt(l(ua, ua));
}
function T(na) { var oa = m(na.rotY), pa = na.comprimento / 2; return [j(na.cx - oa.x * pa, na.cz - oa.z * pa), j(na.cx + oa.x * pa, na.cz + oa.z * pa)]; }
function U(na, oa) {
var pa = m(oa.rotY), qa = n(oa.rotY), ra = T(oa), sa = [];
e(na && na.caixas).forEach(function (ta) {
if (!ta || ta.id === oa.id || !s(ta) || !u(oa, ta)) return;
var ua = m(ta.rotY), va = T(ta), wa = (oa.espessura + ta.espessura) / 2 + 0.02;
var xa = Math.abs(pa.x * ua.z - pa.z * ua.x) < 0.01;
if (xa) {
if (Math.abs(l(k(j(ta.cx, ta.cz), j(oa.cx, oa.cz)), qa)) > 0.02) return;
var ya = l(k(va[0], j(oa.cx, oa.cz)), pa), za = l(k(va[1], j(oa.cx, oa.cz)), pa), Aa = Math.min(ya, za), Ba = Math.max(ya, za);
if (Aa > oa.comprimento / 2 + wa || Ba < -oa.comprimento / 2 - wa) return;
sa.push({ parede: ta, colinear: true }); return;
}
var Ca = ra.some(function (Da) { return S(Da, va[0], va[1]) <= wa; }) || va.some(function (Da) { return S(Da, ra[0], ra[1]) <= wa; });
if (Ca) sa.push({ parede: ta, colinear: false });
});
return sa;
}
function V(na, oa) {
var pa = null, qa = Infinity;
na.livres.forEach(function (ra) { var sa = oa < ra.a ? ra.a - oa : oa > ra.b ? oa - ra.b : 0; if (sa < qa) { qa = sa; pa = ra; } });
return pa;
}
function W(na, oa, pa, qa, ra) {
ra = ra || {};
var sa = z(na, oa, pa); if (!sa) return { ok: false, erro: "Não é uma abertura hospedada em parede reta." };
if (sa.fixo) return { ok: false, erro: "Elemento fixado: use Desafixar antes." };
if (!qa || !g(qa.x) || !g(qa.z)) return { ok: false, erro: "Sem ponto." };
var ta = v(na, ra.paredeId != null ? ra.paredeId : sa.parede.id); if (!s(ta)) ta = sa.parede;
var ua = g(ra.captura) ? ra.captura : 0.25;
function va(La) { return { t: l(k(qa, j(La.cx, La.cz)), m(La.rotY)), w: l(k(qa, j(La.cx, La.cz)), n(La.rotY)) }; }
function wa(La, Ma) { return Math.abs(Ma.w) <= La.espessura / 2 + ua && Math.abs(Ma.t) <= La.comprimento / 2 + 1e-6; }
var xa = ta, ya = va(ta);
var za = ra.corte ? Math.abs(ya.t) <= ta.comprimento / 2 : wa(ta, ya);
if (!za) {
U(na, ta).some(function (La) {
if (ra.corte && !La.colinear) return false;
var Ma = va(La.parede);
if (ra.corte ? Math.abs(Ma.t) <= La.parede.comprimento / 2 : wa(La.parede, Ma)) { xa = La.parede; ya = Ma; return true; }
return false;
});
}
var Aa = ya.t + (xa.id === sa.parede.id && g(ra.agarre) ? ra.agarre : 0), Ba = sa.largura;
var Ca = A(na, oa, xa, pa), Da = null;
if (!ra.semEncaixe) {
var Ea = g(ra.tol) ? ra.tol : 0.05, Fa = [{ t: 0, k: "meio da parede" }];
var Ga = V(Ca, Aa); if (Ga) Fa.push({ t: (Ga.a + Ga.b) / 2, k: "meio do trecho livre" });
Ca.cruz.forEach(function (La) {
[[La.f0, "face"], [La.f1, "face"], [La.eixo, "eixo"]].forEach(function (Ma) {
Fa.push({ t: Ma[0] + Ba / 2, k: Ma[1] + " da parede " + La.id }); Fa.push({ t: Ma[0] - Ba / 2, k: Ma[1] + " da parede " + La.id });
});
});
Fa.forEach(function (La) { var Ma = Math.abs(La.t - Aa); if (Ma <= Ea && (!Da || Ma < Da.d)) Da = { t: La.t, k: La.k, d: Ma }; });
if (Da) Aa = Da.t;
}
var Ha = V(Ca, Aa);
if (!Ha || Ha.b - Ha.a < Ba - 1e-6) return { ok: false, erro: "A abertura não cabe neste trecho da parede.", paredeId: xa.id, tVao: i(Aa), t: i(Aa - sa.desl), motivo: "naoCabe" };
var Ia = Math.max(Ha.a + Ba / 2, Math.min(Ha.b - Ba / 2, Aa));
if (Math.abs(Ia - Aa) > 1e-9) Da = { t: Ia, k: "limite da parede", d: 0 };
Aa = Ia;
var Ja = F(na, oa, pa, xa.id, Aa);
var Ka = { ok: Ja.ok, erro: Ja.erro || null, conflito: Ja.conflito || null, paredeId: xa.id, trocou: xa.id !== sa.parede.id, tVao: i(Aa), t: i(Aa - sa.desl), snap: Da ? Da.k : null };
if (Ja.ok) Ka.op = G(xa, pa, Aa - sa.desl);
return Ka;
}
var X = "vao-novo";
function Y(na, oa, pa, qa, ra, sa) {
sa = sa || {};
var ta = qa && typeof qa === "object" ? qa : v(na, qa); if (!s(ta) || !pa || !ra) return null;
var ua = { caixas: e(na && na.caixas), familias: e(na && na.familias).concat([{ id: X, famId: pa.famId, tipoId: pa.tipoId, inst: pa.inst || {}, host: { id: ta.id, t: 0 } }]) };
var va = z(ua, oa, X); if (!va || !va.vao) return null;
var wa = A(ua, oa, ta, X), xa = va.largura, ya = wa.L / 2, za = sa.modos || {}, Aa = false, Ba = "", Ca = null;
var Da = Math.max(-ya, Math.min(ya, l(k(j(ra.x, ra.z), j(ta.cx, ta.cz)), m(ta.rotY)))), Ea = V(wa, Da);
function Fa(Ta, Ua) {
var Va = null, Wa = null;
C(wa, Ta).forEach(function (Xa) { if (Xa.s <= Da - xa / 2 + 6e-4 && (Va == null || Xa.s > Va)) Va = Xa.s; });
C(wa, Ua).forEach(function (Xa) { if (Xa.s >= Da + xa / 2 - 6e-4 && (Wa == null || Xa.s < Wa)) Wa = Xa.s; });
return { a: Va, b: Wa, esq: Va == null ? null : Da - xa / 2 - Va, dir: Wa == null ? null : Wa - Da - xa / 2 };
}
var Ga = null, Ha = Ea ? Ea.a : 0, Ia = Ea ? Ea.b : 0;
if (Ea) wa.vaos.forEach(function (Ta) { if (Da > Ta.x0 && Da < Ta.x1) Ga = Ta.id; else if (Ta.x1 <= Da) Ha = Math.max(Ha, Ta.x1); else Ia = Math.min(Ia, Ta.x0); });
if (!Ea || Ea.b - Ea.a < xa - 1e-6) Ba = "naoCabe";
else if (Ga || Ia - Ha < xa - 1e-6) { Ba = Ga ? "sobrepoe" : "naoCabe"; Da = Math.max(Ea.a + xa / 2, Math.min(Ea.b - xa / 2, Da)); }
else {
Da = Math.max(Ha + xa / 2, Math.min(Ia - xa / 2, Da));
Ca = F(ua, oa, X, ta.id, Da); if (!Ca.ok) Ba = Ca.motivo || "naoCabe";
else if (!sa.livre) {
var Ja = Fa("face", "face"), Ka = Ja.a != null && Ja.b != null ? (Ja.a + Ja.b) / 2 : null, La = f(sa.passo, 0);
if (Ka != null && Math.abs(Ka - Da) <= f(sa.tol, 0)) { Da = Ka; Aa = true; }
else if (La > 0) {
var Ma = Fa(D(za.esq), D(za.dir)), Na = Ma.esq != null && (Ma.dir == null || Ma.esq <= Ma.dir), Oa = Na ? Ma.esq : Ma.dir;
if (Oa != null) {
var Pa = Math.round(Oa / La) * La - Oa, Qa = Da + (Na ? Pa : -Pa);
if (F(ua, oa, X, ta.id, Qa).ok) Da = Qa;
}
}
}
}
var Ra = Math.round((Da - va.desl) * 1000) / 1000; Da = Ra + va.desl;
var Sa = Fa(D(za.esq), D(za.dir));
return { ok: !Ba, motivo: Ba, t: Ra, tVao: i(Da), x0: i(Da - xa / 2), x1: i(Da + xa / 2), largura: xa, meio: Aa, esq: Sa.esq == null ? null : i(Math.max(0, Sa.esq)), dir: Sa.dir == null ? null : i(Math.max(0, Sa.dir)),
erro: !Ba ? "" : Ba === "sobrepoe" ? "Já existe uma porta ou janela neste lugar da parede." : "O vão de " + o(xa) + " m não cabe neste trecho da parede." };
}
function Z(na) { var oa = 3 * f(na, 0); return oa <= 0.01 ? 0.01 : oa <= 0.05 ? 0.05 : 0.1; }
function _(na, oa, pa, qa) {
var ra = null;
e(na && na.familias).some(function (sa) {
var ta = sa && sa.host ? z(na, oa, sa.id) : null; if (!ta || !ta.vao) return false;
if (g(qa)) { var ua = t(ta.parede); if (qa < ua[0] - 1e-6 || qa > ua[1] + 1e-6) return false; }
var va = ta.parede, wa = k(pa, j(va.cx, va.cz)), xa = l(wa, m(va.rotY)), ya = l(wa, n(va.rotY)), za = ta.t + ta.desl;
if (Math.abs(xa - za) <= ta.largura / 2 && Math.abs(ya) <= va.espessura / 2 + 0.02) { ra = sa.id; return true; }
return false;
});
return ra;
}
function $() { return b("BimPrecisao", "./bimprecisao.js"); }
function aa() { return b("BimVinculos", "./bimvinculos.js"); }
function ba(na, oa, pa) {
if (oa === "eixo") return 0;
if (oa === "nucleo") { var qa = y(na); return pa > 0 ? qa[1] : qa[0]; }
return pa * na.espessura / 2;
}
function ca(na, oa, pa) {
pa = pa || {};
var qa = v(na, oa); if (!s(qa)) return null;
var ra = g(pa.dx) ? pa.dx : 0, sa = g(pa.dz) ? pa.dz : 0;
var ta = JSON.parse(JSON.stringify(qa)); ta.cx += ra; ta.cz += sa;
var ua = m(ta.rotY), va = n(ta.rotY), wa = j(ta.cx, ta.cz), xa = ta.comprimento / 2, ya = {};
e(na && na.caixas).forEach(function (Ba) {
if (!Ba || Ba.id === oa || !s(Ba) || !u(ta, Ba)) return;
var Ca = m(Ba.rotY); if (Math.abs(ua.x * Ca.z - ua.z * Ca.x) > 0.01) return;
var Da = l(k(j(Ba.cx, Ba.cz), wa), va); if (Math.abs(Da) < 1e-4) return;
var Ea = T(Ba), Fa = l(k(Ea[0], wa), ua), Ga = l(k(Ea[1], wa), ua), Ha = Math.max(-xa, Math.min(Fa, Ga)), Ia = Math.min(xa, Math.max(Fa, Ga));
if (Ia - Ha < 0.05) return;
var Ja = Da > 0 ? "n+" : "n-";
if (!ya[Ja] || Math.abs(Da) < Math.abs(ya[Ja].d)) ya[Ja] = { W: Ba, d: Da, lo: Ha, hi: Ia };
});
var za = pa.modos || {}, Aa = { id: oa, parede: ta, base: f(ta.cy, 0) - f(ta.altura, 0) / 2, lados: {} };
["n+", "n-"].forEach(function (Ba) {
var Ca = ya[Ba]; if (!Ca) return;
var Da = Ba === "n+" ? 1 : -1, Ea = D(za[Ba]), Fa = Ca.W, Ga = l(n(Fa.rotY), va) >= 0 ? 1 : -1;
var Ha = ba(ta, Ea, Da), Ia;
if (Ea === "eixo") Ia = Ca.d;
else {
var Ja = Ea === "nucleo" ? y(Fa) : [-Fa.espessura / 2, Fa.espessura / 2], Ka = Ja.map(function (La) { return Ca.d + Ga * La; });
Ia = Da > 0 ? Math.min(Ka[0], Ka[1]) : Math.max(Ka[0], Ka[1]);
}
Aa.lados[Ba] = { valor: i(Da * (Ia - Ha)), sP: i(Ha), sW: i(Ia), ref: Fa.id, modo: Ea, t: i((Ca.lo + Ca.hi) / 2), lo: i(Ca.lo), hi: i(Ca.hi), sg: Da };
});
return Aa;
}
function da(na, oa) {
var pa = {};
e(na && na.familias).forEach(function (sa) {
var ta = sa && sa.host ? z(na, oa, sa.id) : null; if (!ta || !ta.vao) return;
var ua = ta.t + ta.desl, va = ta.parede.comprimento / 2;
if (ua - ta.largura / 2 < -va - 1e-6 || ua + ta.largura / 2 > va + 1e-6) pa[sa.id] = "fora";
});
var qa = c(); if (qa && qa.vaosDasParedes) { try { var ra = qa.vaosDasParedes(na, oa); Object.keys(ra).forEach(function (sa) { e(ra[sa].conflitos).forEach(function (ta) { pa[ta] = "encavalada"; }); }); } catch (sa) {} }
return pa;
}
function ea(na, oa, pa, qa, ra, sa) {
sa = sa || {};
if (!g(ra) || ra < 0) return { ok: false, erro: "Valor inválido para a cota (metros, 0 ou mais)." };
var ta = ca(na, pa, sa); if (!ta) return { ok: false, erro: "Não é uma parede reta." };
var ua = ta.lados[qa]; if (!ua) return { ok: false, erro: "Não há parede paralela deste lado." };
var va = v(na, pa); if (va.fixo) return { ok: false, erro: "Parede fixada: use Desafixar antes." };
var wa = ua.sg * (ua.valor - ra), xa = n(va.rotY);
var ya = ta.lados[qa === "n+" ? "n-" : "n+"];
if (ya && ya.valor + ua.sg * wa < -1e-6) return { ok: false, erro: "A parede passaria por cima da parede " + ya.ref + " do outro lado: nada foi aplicado.", motivo: "sobrepoe" };
var za = { tipo: "mover", dx: i(xa.x * wa), dz: i(xa.z * wa) };
if (Math.abs(wa) < 1e-7) return { ok: true, op: null, T: za, valor: i(ra), nada: true };
var Aa = fa(na, oa, pa, za, sa); if (Aa.ok) Aa.valor = i(ra);
return Aa;
}
function fa(na, oa, pa, qa, ra) {
ra = ra || {};
var sa = v(na, pa); if (!s(sa)) return { ok: false, erro: "Não é uma parede reta." };
if (sa.fixo) return { ok: false, erro: "Parede fixada: use Desafixar antes." };
var ta = n(sa.rotY), ua = qa.dx * ta.x + qa.dz * ta.z, va = j(sa.cx, sa.cz), wa = j(sa.cx + qa.dx, sa.cz + qa.dz), xa = m(sa.rotY), ya = sa.comprimento / 2, za = null;
e(na && na.caixas).forEach(function (Ka) {
if (za || !Ka || Ka.id === pa || !s(Ka) || !u(sa, Ka)) return;
var La = m(Ka.rotY); if (Math.abs(xa.x * La.z - xa.z * La.x) > 0.01) return;
var Ma = T(Ka), Na = l(k(Ma[0], va), xa), Oa = l(k(Ma[1], va), xa), Pa = l(k(wa, va), xa);
if (Math.min(ya + Pa, Math.max(Na, Oa)) - Math.max(-ya + Pa, Math.min(Na, Oa)) < 0.05) return;
var Qa = l(k(j(Ka.cx, Ka.cz), va), ta), Ra = l(k(j(Ka.cx, Ka.cz), wa), ta), Sa = Math.abs(Ra) - (sa.espessura + Ka.espessura) / 2;
if (Math.abs(Qa) < 1e-4) return;
if ((Qa > 0) !== (Ra > 0) || Sa < -1e-6) za = Ka.id;
});
if (za) return { ok: false, erro: "A parede passaria por cima da parede " + za + ": nada foi aplicado.", motivo: "sobrepoe", conflito: za };
var Aa = $(); if (!Aa || !Aa.opTransformar) return { ok: false, erro: "O motor de precisão (js/bimprecisao.js) não carregou." };
var Ba = typeof ra.novoId === "function" ? ra.novoId : (function () { var Ka = 0; return function (La) { return (La || "v") + "cp" + (++Ka); }; })();
var Ca = Aa.opTransformar(na, [pa], qa, false, Ba); if (!Ca || Ca.erro) return { ok: false, erro: (Ca && Ca.erro) || "Não deu para mover." };
var Da = aa(), Ea = null; try { Ea = Da && Da.propagar ? Da.propagar(na, Ca.op, { novoId: Ba }) : null; } catch (Ka) { Ea = null; }
var Fa = Ea && Ea.op ? Ea.op : Ca.op, Ga = Ea ? e(Ea.avisos).slice() : [];
if (Array.isArray(ra.ops) && c()) {
var Ha = da(na, oa), Ia = null;
try { Ia = da(c().aplicar(ra.ops.concat([Fa])), oa); } catch (Ka) { Ia = null; }
if (Ia) { var Ja = Object.keys(Ia).filter(function (Ka) { return !Ha[Ka]; }); if (Ja.length) return { ok: false, erro: "A abertura " + Ja.join(", ") + " ficaria fora da parede (a vizinha encurta): nada foi aplicado.", motivo: "abertura", aberturas: Ja }; }
}
return { ok: true, op: Fa, T: qa, desl: i(ua), avisos: Ga, acompanharam: Ea ? e(Ea.acompanharam).slice() : [] };
}
function ga(na, oa, pa, qa, ra, sa) {
var ta = v(na, oa); if (!s(ta) || !qa || !qa.ok || !qa.geo || !g(sa) || sa < 0) return null;
var ua = e(pa), va = ua[ra], wa = ua[ra + 1]; if (!va || !wa) return null;
var xa = String(va.el) === String(oa), ya = String(wa.el) === String(oa); if (xa === ya) return null;
var za = xa ? ra : ra + 1, Aa = xa ? ra + 1 : ra, Ba = qa.geo.ts, Ca = qa.geo.n, Da = n(ta.rotY);
var Ea = Math.abs(Ba[za] - Ba[Aa]), Fa = Ba[za] - Ba[Aa] >= 0 ? 1 : -1, Ga = Da.x * Ca[0] + Da.z * Ca[1];
if (Math.abs(Ga) < 0.3) return null;
var Ha = Fa * (sa - Ea) / Ga;
return { desl: i(Ha), dx: i(Da.x * Ha), dz: i(Da.z * Ha), atual: i(Ea) };
}
var ha = {
VERSAO: 1, naPlanta: _,
cotasParede: ca, opDaCotaParede: ea, moverParede: fa, deslocPorCotaPermanente: ga, aberturasRuins: da, MODOS: q, ROT_MODO: r,
info: z, referencias: A, cotas: E, validar: F, posicionar: H, moverPorDelta: I,
opDaCota: K, opPeitoril: L, arrastar: W, colocar: Y, passoDaTela: Z, ligadas: U, lerCota: J, fmt: o,
larguraInfo: P, opLargura: Q, arrastarLargura: R, LARG_MIN: M
};
if (typeof document !== "undefined") {
var ia = "orcapro:bim:vao-ref:v1";
var ja = "orcapro:bim:parede-ref:v1";
var ka = "http://www.w3.org/2000/svg";
function B() { return a.BIM || null; }
function status(na) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(na); } catch (oa) {} }
function esc(na) { return String(na == null ? "" : na).replace(/[&<>"]/g, function (oa) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[oa]; }); }
function modelador() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (na) { return false; } }
var la = {
fora: '<svg xmlns="' + ka + '" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="pointer-events:none"><path d="M6 17V3M3 6l3-3 3 3M14 3v14M11 14l3 3 3-3"/></svg>',
mao: '<svg xmlns="' + ka + '" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="pointer-events:none"><path d="M3 6h14M14 3l3 3-3 3M17 14H3M6 11l-3 3 3 3"/></svg>'
};
var ma = {
_id: null, _a: null, _el: null, _laco: null, _cc: null, _idP: null, _ccP: null, _arrP: null,
modosParede: function (na) {
var oa = { "n+": "face", "n-": "face" };
try { var pa = JSON.parse(a.localStorage.getItem(ja) || "null"); if (pa) { oa["n+"] = D(pa["n+"]); oa["n-"] = D(pa["n-"]); } } catch (qa) {}
if (na) { if (na["n+"]) oa["n+"] = D(na["n+"]); if (na["n-"]) oa["n-"] = D(na["n-"]); try { a.localStorage.setItem(ja, JSON.stringify(oa)); } catch (qa) {} }
return oa;
},
_paredeSel: function (na, oa) { var pa = v(na, oa); return modelador() && s(pa) ? pa : null; },
_ccAtual: function () { return this._a ? this._a.cc : (this._cc || this._ccP); },
modos: function (na) {
var oa = { esq: "face", dir: "face" };
try { var pa = JSON.parse(a.localStorage.getItem(ia) || "null"); if (pa) { oa.esq = D(pa.esq); oa.dir = D(pa.dir); } } catch (qa) {}
if (na) { if (na.esq) oa.esq = D(na.esq); if (na.dir) oa.dir = D(na.dir); try { a.localStorage.setItem(ia, JSON.stringify(oa)); } catch (qa) {} }
return oa;
},
_est: function () { var na = B(); try { var oa = na && na.editarEstado ? na.editarEstado() : null; return oa ? oa.estado : null; } catch (pa) { return null; } },
_aval: function () { var na = B(); return function (oa, pa, qa) { return na && na.familiaAvaliar ? na.familiaAvaliar(oa, pa, qa) : null; }; },
cuida: function (na, oa) { if (!modelador()) return ""; if (z(na, this._aval(), oa)) return "vao"; return this._paredeSel(na, oa) ? "parede" : ""; },
pode: function (na) {
var oa = String(na || ""); if (!/^edit:/.test(oa) || !modelador()) return false;
var pa = this._est(); if (!pa) return false;
var qa = z(pa, this._aval(), oa.slice(5)); return !!(qa && !qa.fixo);
},
aoSelecionar: function (na) {
var oa = e(na).length === 1 ? String(na[0]) : null, pa = oa && /^edit:/.test(oa) ? this._est() : null;
this._id = pa && modelador() && z(pa, this._aval(), oa.slice(5)) ? oa.slice(5) : null;
this._idP = !this._id && pa && this._paredeSel(pa, oa.slice(5)) ? oa.slice(5) : null;
this._arrP = null;
this._fecharCampo(); this.atualizar();
},
aposRebuild: function () {
var na = this._est();
if (this._id && (!na || !z(na, this._aval(), this._id))) this._id = null;
if (this._idP && (!na || !this._paredeSel(na, this._idP))) this._idP = null;
this.atualizar();
},
atualizar: function () {
var na = this._id || this._idP ? this._est() : null;
this._cc = na && this._id ? E(na, this._aval(), this._id, { modos: this.modos() }) : null;
this._ccP = na && this._idP ? ca(na, this._idP, { modos: this.modosParede(), dx: this._arrP ? this._arrP.dx : 0, dz: this._arrP ? this._arrP.dz : 0 }) : null;
if (this._ccP && !Object.keys(this._ccP.lados).length && !this._perms(na).length) this._ccP = null;
this.desenhar();
},
arrasteParede: function (na, oa, pa) {
if (na == null || String(na) !== String(this._idP)) { if (this._arrP) { this._arrP = null; this.atualizar(); } return; }
this._arrP = { dx: f(oa, 0), dz: f(pa, 0) }; this.atualizar();
},
_perms: function (na) {
var oa = this._idP, pa = this._vista(), qa = a.BimAnotP7, ra = [];
if (!oa || !na || pa === "3d" || !qa || !qa.medirCota || this._arrP) return ra;
var sa = this._def(pa); if (!sa || sa.tipo !== "planta" || sa.p6 === "forro" || sa.p6base === "forro") return ra;
e(na.anot2d && na.anot2d.itens).forEach(function (ta) {
if (!ta || ta.tipo !== "cota" || ta.vista !== pa || !e(ta.refs).some(function (va) { return va && String(va.el) === String(oa); })) return;
if (ta.cota !== "linear" && ta.cota !== "alinhada") return;
var ua = null; try { ua = qa.medirCota(na, ta, { corte: false, vista: pa }); } catch (va) { ua = null; }
if (!ua || !ua.ok || !ua.segs) return;
ua.segs.forEach(function (va, wa) {
var xa = ga(na, oa, ta.refs, ua, wa, va.valor); if (!xa) return;
ra.push({ id: ta.id, i: wa, valor: va.valor, med: ua, refs: ta.refs });
});
});
return ra;
},
_vista: function () {
var na = document.querySelector('.bim-tela[data-ativa="1"]'), oa = na ? na.getAttribute("data-vista") : "3d";
return oa || "3d";
},
_def: function (na) { var oa = a.Bim2D; return oa && oa.def ? oa.def(na) : null; },
_svgDe: function (na) { var oa = a.Bim2D, pa = oa && oa._cache ? oa._cache[na] : null; return pa && (pa.svg || (pa.el && pa.el.querySelector ? pa.el.querySelector("svg") : null)); },
_noDesenho: function (na, oa) {
var pa = a.BimInstCon; if (pa && pa.noDesenho) return pa.noDesenho(na, oa);
if (na && na.tipo === "planta") return na.p6 === "forro" || na.p6base === "forro" ? { x: -oa.x, y: oa.z } : { x: oa.x, y: oa.z };
return null;
},
_projetor: function () {
var na = this._vista(), oa = B();
if (na !== "3d") {
var pa = this._svgDe(na), qa = this._def(na), ra = this;
if (!pa || !pa.getScreenCTM || !qa) return null;
var sa = pa.getScreenCTM(); if (!sa) return null;
var ta = pa.getBoundingClientRect(); if (!(ta.width > 0)) return null;
return { vista: na, tipo: qa.tipo === "planta" ? "planta" : "corte", rc: ta,
f: function (wa) { var xa = ra._noDesenho(qa, wa); if (!xa) return null; var ya = pa.createSVGPoint(); ya.x = xa.x; ya.y = xa.y; var za = ya.matrixTransform(sa); return { x: za.x, y: za.y }; } };
}
var ua = document.querySelector('canvas[data-bim-nav="1"]'), va = ua ? ua.getBoundingClientRect() : null;
if (!oa || !oa.telaDe || !va || !(va.width > 0)) return null;
return { vista: "3d", tipo: "3d", rc: va, f: function (wa) { var xa = oa.telaDe(wa.x, wa.y, wa.z); return xa && !xa.atras ? xa : null; } };
},
_ladoCam: function (na) {
try { var oa = B().renderFonte(), pa = oa && oa.camera ? oa.camera.position : null; if (pa) return l(k(j(pa.x, pa.z), j(na.cx, na.cz)), n(na.rotY)) >= 0 ? 1 : -1; } catch (qa) {}
return 1;
},
_geometria: function (na, oa, pa) {
var qa = na.parede, ra = m(qa.rotY), sa = n(qa.rotY), ta = j(qa.cx, qa.cz), ua = qa.espessura / 2, va = na.info;
var wa = na.base + va.peitoril, xa = wa + va.altura, ya = (wa + xa) / 2, za = oa === "3d" ? this._ladoCam(qa) : 1;
function Aa(Ga, Ha, Ia) { return { x: ta.x + ra.x * Ga + sa.x * Ha, y: Ia, z: ta.z + ra.z * Ga + sa.z * Ha }; }
var Ba = { linhas: [], rotulos: [], alcas: [], vao: [] }, Ca = oa === "planta" ? ua + 0.35 : za * (ua + 0.01), Da = oa === "planta" ? na.base : ya;
[["esq", na.esq, na.x0], ["dir", na.dir, na.x1]].forEach(function (Ga) {
var Ha = Ga[1]; if (!Ha) return;
Ba.linhas.push([Aa(Ha.s, Ca, Da), Aa(Ga[2], Ca, Da), "cota"]);
if (oa === "planta") { Ba.linhas.push([Aa(Ha.s, ua * 0.6, Da), Aa(Ha.s, Ca + 0.08, Da), "chamada"]); Ba.linhas.push([Aa(Ga[2], ua * 0.6, Da), Aa(Ga[2], Ca + 0.08, Da), "chamada"]); }
else { Ba.linhas.push([Aa(Ha.s, Ca, Da - 0.08), Aa(Ha.s, Ca, Da + 0.08), "chamada"]); Ba.linhas.push([Aa(Ga[2], Ca, Da - 0.08), Aa(Ga[2], Ca, Da + 0.08), "chamada"]); }
Ba.rotulos.push({ lado: Ga[0], p: Aa((Ha.s + Ga[2]) / 2, Ca, Da), valor: Ha.valor, a: Aa(Ha.s, Ca, Da), b: Aa(Ga[2], Ca, Da) });
Ba.alcas.push({ lado: Ga[0], p: Aa(Ha.s, Ca, Da), modo: Ha.modo });
});
if (oa !== "planta" && (va.peitoril > 0.005 || va.peitorilEditavel)) {
var Ea = na.x0 + Math.min(0.15, va.largura / 4);
Ba.linhas.push([Aa(Ea, Ca, na.base), Aa(Ea, Ca, wa), "cota"]);
Ba.linhas.push([Aa(Ea - 0.08, Ca, na.base), Aa(Ea + 0.08, Ca, na.base), "chamada"]);
Ba.rotulos.push({ lado: "peitoril", p: Aa(Ea, Ca, (na.base + wa) / 2), valor: va.peitoril });
}
Ba.setas = [];
if (!pa) {
var Fa = (na.x0 + na.x1) / 2;
if (oa === "planta") { Ba.setas.push({ id: "fora", p: Aa(na.x1 + 0.22, -(ua + 0.20), Da) }); Ba.setas.push({ id: "mao", p: Aa(Fa, ua + 0.35, Da) }); }
else { Ba.setas.push({ id: "fora", p: Aa(na.x1 + 0.22, Ca, wa + 0.30) }); Ba.setas.push({ id: "mao", p: Aa(Fa, Ca, xa + 0.16) }); }
Ba.eixo = { a: Aa(0, 0, Da), b: Aa(1, 0, Da) };
Ba.bordas = [{ lado: "esq", p: Aa(na.x0, oa === "planta" ? 0 : Ca, oa === "planta" ? Da : ya) }, { lado: "dir", p: Aa(na.x1, oa === "planta" ? 0 : Ca, oa === "planta" ? Da : ya) }];
}
if (pa) Ba.vao = oa === "planta" ? [Aa(na.x0, -ua, Da), Aa(na.x1, -ua, Da), Aa(na.x1, ua, Da), Aa(na.x0, ua, Da)] : [Aa(na.x0, Ca, wa), Aa(na.x1, Ca, wa), Aa(na.x1, Ca, xa), Aa(na.x0, Ca, xa)];
return Ba;
},
_camada: function () {
if (!this._el) {
var na = document.createElement("div"); na.className = "bim-vao-cotas"; na.setAttribute("data-bim-vao", "1");
na.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;z-index:40;pointer-events:none";
na.innerHTML = '<svg xmlns="' + ka + '" style="position:fixed;left:0;top:0;width:100vw;height:100vh;overflow:visible;pointer-events:none"></svg>';
document.body.appendChild(na); this._el = na; this._ligarEventos(na);
}
return this._el;
},
desenhar: function () {
var na = this._camada(), oa = this._ccAtual(), pa = !!(oa && oa.lados), qa = pa ? this._est() : null;
Array.prototype.slice.call(na.querySelectorAll("[data-vao-cota],[data-vao-alca],[data-vao-perm],[data-vao-inv],[data-vao-borda]")).forEach(function (ua) { if (!ua.querySelector("input")) ua.parentNode.removeChild(ua); });
if (!oa) { na.querySelector("svg").innerHTML = ""; na.style.display = "none"; this._pararLaco(); return; }
na.style.display = "";
var ra = this, sa = !!this._a;
(pa ? ["n+", "n-"] : ["esq", "dir", "peitoril"]).forEach(function (ua) {
if (na.querySelector('[data-vao-cota="' + ua + '"] input')) return;
var va = document.createElement("button"); va.type = "button"; va.setAttribute("data-vao-cota", ua);
va.style.cssText = "position:fixed;transform:translate(-50%,-50%);pointer-events:" + (sa ? "none" : "auto") + ";padding:1px 6px;border-radius:4px;border:1px solid var(--aco,#2d6a9c);background:var(--card-bg,#fff);color:var(--aco,#2d6a9c);font:600 12px/1.3 sans-serif;cursor:text;white-space:nowrap;display:none";
va.title = pa ? "Vão até a parede paralela — clique e digite em metros (2 = 2,00 m): a parede selecionada anda" : ua === "peitoril" ? "Peitoril — clique e digite (5 = 5 cm; 1,10 = 1,10 m)" : "Distância " + (ua === "esq" ? "à esquerda" : "à direita") + " — clique e digite (5 = 5 cm; 0,05 = 0,05 m)";
va.setAttribute("aria-label", va.title);
na.appendChild(va);
});
(pa ? ["n+", "n-"] : ["esq", "dir"]).forEach(function (ua) {
var va = document.createElement("button"); va.type = "button"; va.setAttribute("data-vao-alca", ua);
va.style.cssText = "position:fixed;transform:translate(-50%,-50%);pointer-events:" + (sa ? "none" : "auto") + ";width:16px;height:16px;padding:0;border-radius:50%;border:2px solid var(--aco,#2d6a9c);background:var(--card-bg,#fff);color:var(--aco,#2d6a9c);font:700 9px/12px sans-serif;cursor:pointer;display:none";
na.appendChild(va);
});
if (!pa && !sa && !this._b && this._larguraOk()) ["esq", "dir"].forEach(function (ua) {
var va = document.createElement("button"); va.type = "button"; va.setAttribute("data-vao-borda", ua);
va.style.cssText = "position:fixed;transform:translate(-50%,-50%);pointer-events:auto;width:12px;height:12px;padding:0;border-radius:2px;border:2px solid var(--aco,#2d6a9c);background:var(--card-bg,#fff);cursor:ew-resize;display:none;touch-action:none";
va.title = "Largura do vão — arraste a ombreira (a outra fica); clique para as opções ou para digitar a largura";
va.setAttribute("aria-label", "Ombreira " + (ua === "esq" ? "esquerda" : "direita") + ": arraste para mudar a largura");
na.appendChild(va);
});
if (!pa && !sa) this.acoes().forEach(function (ua) {
var va = document.createElement("button"); va.type = "button"; va.tabIndex = -1; va.setAttribute("data-vao-inv", ua.id); va.setAttribute("data-valor", ua.valor ? "1" : "0");
va.style.cssText = "position:fixed;transform:translate(-50%,-50%);pointer-events:auto;width:26px;height:26px;padding:0;border-radius:50%;border:2px solid var(--aco,#2d6a9c);background:var(--card-bg,#fff);color:var(--aco,#2d6a9c);cursor:pointer;display:none;box-shadow:0 1px 4px rgba(0,0,0,.25);line-height:0";
va.title = ua.rotulo + " — " + ua.dica + " (" + (ua.id === "fora" ? "espaço" : "Shift+espaço") + "; Ctrl+Z desfaz)";
va.setAttribute("aria-label", ua.rotulo);
va.innerHTML = la[ua.id];
na.appendChild(va);
});
if (pa && !sa) this._perms(qa).forEach(function (ua) {
var va = ua.id + "|" + ua.i; if (na.querySelector('[data-vao-perm="' + va.replace(/"/g, "") + '"] input')) return;
var wa = document.createElement("button"); wa.type = "button"; wa.setAttribute("data-vao-perm", va); wa.setAttribute("data-valor", String(ua.valor));
wa.style.cssText = "position:fixed;transform:translate(-50%,-50%);pointer-events:auto;padding:0 4px;border-radius:3px;border:1px dashed var(--aco,#2d6a9c);background:transparent;color:transparent;font:600 12px/1.3 sans-serif;cursor:text;white-space:nowrap;display:none";
wa.title = "Cota da parede selecionada — clique e digite em metros: a parede anda"; wa.setAttribute("aria-label", wa.title); wa.textContent = o(ua.valor);
na.appendChild(wa);
});
this.posicionar();
if (!this._laco && typeof requestAnimationFrame === "function") {
var ta = function () { if (!ra._ccAtual()) { ra._laco = null; return; } ra.posicionar(); ra._laco = requestAnimationFrame(ta); };
this._laco = requestAnimationFrame(ta);
}
},
_pararLaco: function () { if (this._laco && typeof cancelAnimationFrame === "function") cancelAnimationFrame(this._laco); this._laco = null; },
_ferramentaArmada: function () {
try { if (a.BimAnot2DUI && a.BimAnot2DUI._f) return true; } catch (qa) {}
try { if (a.BimPlantaModelar && a.BimPlantaModelar.ferramenta && a.BimPlantaModelar.ferramenta()) return true; } catch (qa) {}
try { var na = B() && B().precisao ? B().precisao() : null; if (na && na.ferramenta && na.ferramenta()) return true; } catch (qa) {}
try { var oa = B() && B().planta2d ? B().planta2d() : null, pa = oa && oa.traco ? oa.traco() : null; if (pa && pa.on && pa.sub) return true; } catch (qa) {}
return false;
},
posicionar: function () {
var na = this._el, oa = this._ccAtual(); if (!na || !oa) return;
var pa = this._ferramentaArmada() && !this._a ? null : this._projetor(), qa = na.querySelector("svg");
if (pa && oa.lados && pa.tipo === "3d") pa = null;
if (!pa) { qa.innerHTML = ""; Array.prototype.forEach.call(na.querySelectorAll("button"), function (Ma) { if (!Ma.querySelector("input")) Ma.style.display = "none"; }); return; }
var ra = oa.lados ? this._geometriaParede(oa, pa.tipo) : this._geometria(oa, pa.tipo, !!this._a), sa = pa.rc;
function ta(Ma) { return Ma && Ma.x >= sa.left - 2 && Ma.x <= sa.right + 2 && Ma.y >= sa.top - 2 && Ma.y <= sa.bottom + 2; }
var ua = "", va = this._a && this._a.res && !this._a.res.ok;
var wa = va ? "#dc2626" : "var(--aco,#2d6a9c)";
if (ra.vao.length) {
var xa = ra.vao.map(pa.f);
if (xa.every(function (Ma) { return !!Ma; })) ua += '<polygon data-vao-previa="' + (va ? "ruim" : "ok") + '" points="' + xa.map(function (Ma) { return Ma.x.toFixed(1) + "," + Ma.y.toFixed(1); }).join(" ") + '" fill="' + (va ? "rgba(220,38,38,.25)" : "rgba(56,189,248,.30)") + '" stroke="' + wa + '" stroke-width="2"/>';
}
ra.linhas.forEach(function (Ma) {
var Na = pa.f(Ma[0]), Oa = pa.f(Ma[1]); if (!Na || !Oa || (!ta(Na) && !ta(Oa))) return;
ua += '<line x1="' + Na.x.toFixed(1) + '" y1="' + Na.y.toFixed(1) + '" x2="' + Oa.x.toFixed(1) + '" y2="' + Oa.y.toFixed(1) + '" stroke="' + wa + '" stroke-width="' + (Ma[2] === "cota" ? 1.6 : 1) + '"' + (Ma[2] === "chamada" ? ' stroke-dasharray="3 2"' : "") + "/>";
});
qa.innerHTML = ua;
var ya = {}, za = {};
ra.rotulos.forEach(function (Ma) {
var Na = na.querySelector('[data-vao-cota="' + Ma.lado + '"]'); if (!Na) return; ya[Ma.lado] = 1;
var Oa = pa.f(Ma.p); if (!ta(Oa)) { if (!Na.querySelector("input")) Na.style.display = "none"; return; }
if (Ma.par) {
var Pa = pa.f(Ma.a), Qa = pa.f(Ma.b);
if (Pa && Qa) { var Ra = Pa.x - Qa.x, Sa = Pa.y - Qa.y, Ta = Math.sqrt(Ra * Ra + Sa * Sa); if (Ta < 44) { var Ua = Ta > 1e-3 ? -Sa / Ta : 1, Va = Ta > 1e-3 ? Ra / Ta : 0; Oa = { x: Oa.x + Ua * 46, y: Oa.y + Va * 46 }; } }
} else if (Ma.a && Ma.b) { var Wa = pa.f(Ma.a), Xa = pa.f(Ma.b); if (Wa && Xa) { var Ya = Wa.x - Xa.x, Za = Wa.y - Xa.y, _a = Math.sqrt(Ya * Ya + Za * Za); if (_a < 70) { var $a = _a > 1e-3 ? Ya / _a : -1, ab = _a > 1e-3 ? Za / _a : 0; Oa = { x: Wa.x + $a * 34, y: Wa.y + ab * 34 }; } } }
za[Ma.lado] = Oa;
Na.style.left = Oa.x + "px"; Na.style.top = Oa.y + "px"; Na.style.display = "";
if (!Na.querySelector("input")) { Na.textContent = o(Ma.valor); Na.setAttribute("data-valor", String(Ma.valor)); }
});
Array.prototype.forEach.call(na.querySelectorAll("[data-vao-cota]"), function (Ma) { if (!ya[Ma.getAttribute("data-vao-cota")] && !Ma.querySelector("input")) Ma.style.display = "none"; });
var Aa = {};
ra.alcas.forEach(function (Ma) {
var Na = na.querySelector('[data-vao-alca="' + Ma.lado + '"]'); if (!Na) return; Aa[Ma.lado] = 1;
var Oa = pa.f(Ma.p);
if (Ma.par && Oa) {
var Pa = za[Ma.lado], Qa = pa.f(Ma.c0), Ra = pa.f(Ma.ao);
if (Pa && Qa && Ra) { var Sa = Ra.x - Qa.x, Ta = Ra.y - Qa.y, Ua = Math.sqrt(Sa * Sa + Ta * Ta) || 1; Oa = { x: Pa.x + Sa / Ua * 32, y: Pa.y + Ta / Ua * 32 }; }
else Oa = null;
}
if (!ta(Oa) || this._a) { Na.style.display = "none"; return; }
Na.style.left = Oa.x + "px"; Na.style.top = Oa.y + "px"; Na.style.display = "";
Na.textContent = Ma.modo === "eixo" ? "E" : Ma.modo === "nucleo" ? "N" : "F";
Na.setAttribute("data-modo", Ma.modo);
Na.title = "Referência: " + r[Ma.modo] + " — clique para alternar (face → núcleo → eixo)";
Na.setAttribute("aria-label", Na.title);
}, this);
Array.prototype.forEach.call(na.querySelectorAll("[data-vao-alca]"), function (Ma) { if (!Aa[Ma.getAttribute("data-vao-alca")]) Ma.style.display = "none"; });
var Ba = {}, Ca = 0;
if (ra.eixo) { var Da = pa.f(ra.eixo.a), Ea = pa.f(ra.eixo.b); if (Da && Ea) { Ca = Math.atan2(Ea.y - Da.y, Ea.x - Da.x) * 180 / Math.PI; if (Ca > 90) Ca -= 180; if (Ca <= -90) Ca += 180; } }
(ra.setas || []).forEach(function (Ma) {
var Na = na.querySelector('[data-vao-inv="' + Ma.id + '"]'); if (!Na) return; Ba[Ma.id] = 1;
var Oa = pa.f(Ma.p);
if (!ta(Oa) || this._a) { Na.style.display = "none"; return; }
Na.style.left = Oa.x + "px"; Na.style.top = Oa.y + "px"; Na.style.display = "";
var Pa = Na.firstChild; if (Pa && Pa.style) Pa.style.transform = "rotate(" + Ca.toFixed(1) + "deg)";
}, this);
Array.prototype.forEach.call(na.querySelectorAll("[data-vao-inv]"), function (Ma) { if (!Ba[Ma.getAttribute("data-vao-inv")]) Ma.style.display = "none"; });
(ra.bordas || []).forEach(function (Ma) {
var Na = na.querySelector('[data-vao-borda="' + Ma.lado + '"]'); if (!Na) return;
var Oa = pa.f(Ma.p);
if (!ta(Oa) || this._a) { Na.style.display = "none"; return; }
Na.style.left = Oa.x + "px"; Na.style.top = Oa.y + "px"; Na.style.display = "";
}, this);
if (this._b && this._b.res && !oa.lados) {
var Fa = this._b.res, Ga = {}; Object.keys(oa).forEach(function (Ma) { Ga[Ma] = oa[Ma]; }); Ga.x0 = Fa.x0; Ga.x1 = Fa.x1;
var Ha = this._geometria(Ga, pa.tipo, true), Ia = Ha.vao.map(pa.f), Ja = !Fa.ok;
if (Ia.length && Ia.every(function (Ma) { return !!Ma; })) {
var Ka = 0, La = 0; Ia.forEach(function (Ma) { Ka += Ma.x / Ia.length; La += Ma.y / Ia.length; });
qa.insertAdjacentHTML("beforeend", '<polygon data-vao-larg-previa="' + (Ja ? "ruim" : "ok") + '" points="' + Ia.map(function (Ma) { return Ma.x.toFixed(1) + "," + Ma.y.toFixed(1); }).join(" ") + '" fill="' + (Ja ? "rgba(220,38,38,.22)" : "rgba(56,189,248,.28)") + '" stroke="' + (Ja ? "#dc2626" : "var(--aco,#2d6a9c)") + '" stroke-width="2" stroke-dasharray="5 3"/>' +
'<text x="' + Ka.toFixed(1) + '" y="' + (La - 10).toFixed(1) + '" text-anchor="middle" style="font:600 12px var(--rv-fonte,sans-serif);fill:' + (Ja ? "#dc2626" : "var(--aco,#2d6a9c)") + ';paint-order:stroke;stroke:var(--card-bg,#fff);stroke-width:3px">' + o(Fa.largura) + " m</text>");
}
}
Array.prototype.forEach.call(na.querySelectorAll("[data-vao-perm]"), function (Ma) {
if (Ma.querySelector("input")) return;
var Na = Ma.getAttribute("data-vao-perm").split("|"), Oa = pa.vista !== "3d" ? this._svgDe(pa.vista) : null;
var Pa = Oa ? Oa.querySelector('g[data-a7="' + Na[0].replace(/"/g, "") + '"] text[data-a7-seg="' + Na[1] + '"]') : null, Qa = Pa ? Pa.getBoundingClientRect() : null;
if (!Qa || !(Qa.width > 0) || !ta({ x: Qa.left + Qa.width / 2, y: Qa.top + Qa.height / 2 })) { Ma.style.display = "none"; return; }
Ma.style.left = (Qa.left + Qa.width / 2) + "px"; Ma.style.top = (Qa.top + Qa.height / 2) + "px"; Ma.style.minWidth = Math.max(30, Qa.width + 8) + "px"; Ma.style.display = "";
}, this);
},
_geometriaParede: function (na, oa) {
var pa = na.parede, qa = m(pa.rotY), ra = n(pa.rotY), sa = j(pa.cx, pa.cz);
var ta = oa === "planta" ? na.base : na.base + Math.min(1.0, f(pa.altura, 2) / 2);
function ua(wa, xa, ya) { return { x: sa.x + qa.x * wa + ra.x * xa, y: ya, z: sa.z + qa.z * wa + ra.z * xa }; }
var va = { linhas: [], rotulos: [], alcas: [], vao: [] };
["n+", "n-"].forEach(function (wa) {
var xa = na.lados[wa]; if (!xa) return;
var ya = xa.t, za = 0.08;
va.linhas.push([ua(ya, xa.sP, ta), ua(ya, xa.sW, ta), "cota"]);
va.linhas.push([ua(ya - za, xa.sP, ta), ua(ya + za, xa.sP, ta), "chamada"]); va.linhas.push([ua(ya - za, xa.sW, ta), ua(ya + za, xa.sW, ta), "chamada"]);
va.rotulos.push({ lado: wa, p: ua(ya, (xa.sP + xa.sW) / 2, ta), valor: xa.valor, a: ua(ya, xa.sP, ta), b: ua(ya, xa.sW, ta), par: true });
va.alcas.push({ lado: wa, p: ua(ya, xa.sW, ta), modo: xa.modo, par: true, ao: ua(ya + 1, (xa.sP + xa.sW) / 2, ta), c0: ua(ya, (xa.sP + xa.sW) / 2, ta) });
});
return va;
},
_ligarEventos: function (na) {
var oa = this;
if (!this._tkInv) { this._tkInv = function (pa) { oa._teclaInverter(pa); }; document.addEventListener("keydown", this._tkInv, true); }
na.addEventListener("pointerdown", function (pa) {
if (pa.target && pa.target.closest && pa.target.closest("button")) pa.stopPropagation();
var qa = pa.target && pa.target.closest ? pa.target.closest("[data-vao-borda]") : null;
if (qa && pa.button === 0) { pa.preventDefault(); oa.larguraIniciar(qa.getAttribute("data-vao-borda"), pa); }
});
na.addEventListener("wheel", function (pa) {
if (!pa.target || !pa.target.closest || !pa.target.closest("button") || pa.__vaoRepasse) return;
var qa = Array.prototype.slice.call(na.querySelectorAll("button")), ra = qa.map(function (ua) { return ua.style.pointerEvents; });
qa.forEach(function (ua) { ua.style.pointerEvents = "none"; });
var sa = null; try { sa = document.elementFromPoint(pa.clientX, pa.clientY); } catch (ua) {}
qa.forEach(function (ua, va) { ua.style.pointerEvents = ra[va]; });
if (!sa || sa === pa.target) return;
pa.preventDefault(); pa.stopPropagation();
var ta = new WheelEvent("wheel", { bubbles: true, cancelable: true, clientX: pa.clientX, clientY: pa.clientY, screenX: pa.screenX, screenY: pa.screenY, deltaX: pa.deltaX, deltaY: pa.deltaY, deltaZ: pa.deltaZ, deltaMode: pa.deltaMode, ctrlKey: pa.ctrlKey, shiftKey: pa.shiftKey, altKey: pa.altKey, metaKey: pa.metaKey });
ta.__vaoRepasse = true; sa.dispatchEvent(ta);
}, { passive: false });
na.addEventListener("click", function (pa) {
var qa = pa.target.closest ? pa.target.closest("[data-vao-alca]") : null;
if (qa) {
pa.preventDefault(); pa.stopPropagation();
var ra = qa.getAttribute("data-vao-alca"), sa = ra === "n+" || ra === "n-", ta = sa ? oa.modosParede() : oa.modos(), ua = q.indexOf(ta[ra]), va = q[(ua + 1) % q.length];
if (va === "nucleo" && (sa ? oa._nucleoIgualFaceP(ra) : (oa._cc && oa._nucleoIgualFace(oa._cc, ra)))) va = "eixo";
var wa = {}; wa[ra] = va; if (sa) oa.modosParede(wa); else oa.modos(wa); oa.atualizar();
status("Cota " + (sa ? "da parede" : ra === "esq" ? "esquerda" : "direita") + ": medida até a " + r[va] + ".");
return;
}
var xa = pa.target.closest ? pa.target.closest("[data-vao-inv]") : null;
if (xa) { pa.preventDefault(); pa.stopPropagation(); oa.inverter(xa.getAttribute("data-vao-inv")); return; }
var ya = pa.target.closest ? pa.target.closest("[data-vao-cota],[data-vao-perm]") : null;
if (!ya || ya.querySelector("input")) return;
pa.preventDefault(); pa.stopPropagation();
oa._abrirCampo(ya);
});
},
_nucleoIgualFaceP: function (na) {
var oa = this._est(); if (!oa || !this._idP) return true;
var pa = {}, qa = {}; pa[na] = "face"; qa[na] = "nucleo";
var ra = ca(oa, this._idP, { modos: pa }), sa = ca(oa, this._idP, { modos: qa });
return !(ra && sa && ra.lados[na] && sa.lados[na]) || Math.abs(ra.lados[na].valor - sa.lados[na].valor) < 1e-6;
},
_nucleoIgualFace: function (na, oa) {
var pa = na[oa]; if (!pa || !pa.ref) return true;
var qa = na.refs.cruz.filter(function (ra) { return ra.id === pa.ref; })[0];
return !qa || (Math.abs(qa.n0 - qa.f0) < 1e-6 && Math.abs(qa.n1 - qa.f1) < 1e-6);
},
_abrirCampo: function (na) {
var oa = this, pa = na.getAttribute("data-vao-perm"), qa = pa ? "perm:" + pa : na.getAttribute("data-vao-cota"), ra = f(na.getAttribute("data-valor"), 0);
var sa = !!pa || qa === "n+" || qa === "n-";
if (pa) { na.style.background = "var(--card-bg,#fff)"; na.style.color = "var(--aco,#2d6a9c)"; }
na.innerHTML = '<input data-vao-in="' + esc(qa) + '" type="text" inputmode="decimal" autocomplete="off" style="width:5.5em;font:600 12px sans-serif;border:0;background:transparent;color:inherit;text-align:center" value="' + esc(o(ra)) + '" aria-label="' + (sa ? "Novo vão em metros (2 = 2,00 m)" : "Nova distância (5 = 5 cm; 0,05 = 0,05 m)") + '">';
var ta = na.querySelector("input"); ta.focus(); ta.select();
ta.addEventListener("keydown", function (ua) {
ua.stopPropagation();
if (ua.key === "Escape") { ua.preventDefault(); oa._fecharCampo(); oa.atualizar(); return; }
if (ua.key !== "Enter") return;
ua.preventDefault();
var va = oa.aplicarCota(qa, ta.value);
if (!va.ok) { ta.style.color = "#dc2626"; ta.title = va.erro || ""; }
});
ta.addEventListener("blur", function () { setTimeout(function () { if (ta.parentNode && document.activeElement !== ta) { oa._fecharCampo(); oa.posicionar(); } }, 150); });
status(sa ? "Digite o vão em metros e Enter (2 = 2,00 m): a parede selecionada anda paralela. Esc cancela." : "Digite a distância e Enter (5 = 5 cm; 0,05 = 0,05 m). Esc cancela.");
},
_fecharCampo: function () {
if (!this._el) return;
Array.prototype.forEach.call(this._el.querySelectorAll("[data-vao-cota] input, [data-vao-perm] input"), function (na) { var oa = na.parentNode; oa.removeChild(na); oa.textContent = o(f(oa.getAttribute("data-valor"), 0)); if (oa.hasAttribute("data-vao-perm")) { oa.style.background = "transparent"; oa.style.color = "transparent"; } });
},
_larguraOk: function () { var na = this._id ? this._est() : null; return !!(na && P(na, this._aval(), this._id).ok); },
larguraIniciar: function (na, oa, pa) {
var qa = this._est(), ra = this; if (!qa || !this._id || this._a) return false;
var sa = z(qa, this._aval(), this._id); if (!sa) return false;
var ta = P(qa, this._aval(), this._id); if (!ta.ok) { status("Largura: " + ta.erro); return false; }
this._fecharCampo();
var ua = this._vista();
this._b = { lado: na, vista: ua, id: this._id, E: qa, par: sa.parede, paredeId: sa.parede.id, yRef: sa.base + sa.peitoril + sa.altura / 2, x0: oa.clientX, y0: oa.clientY, moveu: false, res: null, solto: !!(pa && pa.solto) };
if (!this._tkB) {
this._mvB = function (va) { ra.larguraMover(va); };
this._upB = function (va) { if (ra._b && ra._b.solto && va.type === "pointerup") return; ra.larguraSoltar(va); };
this._dnB = function (va) {
if (!ra._b || !ra._b.solto) return;
va.preventDefault(); va.stopPropagation();
var wa = function (xa) { xa.preventDefault(); xa.stopPropagation(); if (xa.type === "click") { document.removeEventListener("click", wa, true); document.removeEventListener("pointerup", wa, true); } };
document.addEventListener("pointerup", wa, true); document.addEventListener("click", wa, true);
setTimeout(function () { document.removeEventListener("click", wa, true); document.removeEventListener("pointerup", wa, true); }, 600);
if (va.button === 0) { ra._b.moveu = true; ra.larguraSoltar(va); } else ra.larguraCancelar();
};
this._tkB = function (va) { if (!ra._b) return; if (va.key === "Escape") { va.preventDefault(); va.stopPropagation(); ra.larguraCancelar(); } };
}
document.addEventListener("pointermove", this._mvB, true); document.addEventListener("pointerup", this._upB, true);
document.addEventListener("pointerdown", this._dnB, true); document.addEventListener("keydown", this._tkB, true);
status(this._b.solto ? "Largura: mova o mouse e clique onde a ombreira fica (a outra não sai do lugar); Esc cancela." : "Largura: arraste a ombreira (a outra fica); Shift = sem arredondar o centímetro; Esc cancela.");
this.desenhar();
return true;
},
_larguraFim: function () {
document.removeEventListener("pointermove", this._mvB, true); document.removeEventListener("pointerup", this._upB, true);
document.removeEventListener("pointerdown", this._dnB, true); document.removeEventListener("keydown", this._tkB, true);
var na = this._b; this._b = null; this.atualizar(); return na;
},
larguraMover: function (na) {
var oa = this._b; if (!oa) return false;
if (!oa.moveu && Math.abs(na.clientX - oa.x0) + Math.abs(na.clientY - oa.y0) < 4 && !oa.solto) return true;
oa.moveu = true;
var pa = this._ponto(na, oa); if (!pa) return true;
oa.res = R(oa.E, this._aval(), oa.id, oa.lado, pa, { passo: na.shiftKey ? 0.001 : 0.01 });
status("Largura do vão: " + o(oa.res.largura) + " m" + (oa.res.ok ? "" : " · ⚠ " + oa.res.erro) + " (solte para aplicar; Esc cancela).");
this.posicionar();
return true;
},
larguraSoltar: function (na) {
var oa = this._b; if (!oa) return false;
if (na && na.clientX != null && oa.moveu) this.larguraMover(na);
oa = this._larguraFim();
if (!oa.moveu) {
var pa = a.BimPaletaUI;
if (pa && pa.abrirVao && na && na.clientX != null && pa.abrirVao(this._id, oa.lado, na.clientX, na.clientY)) return true;
return this.abrirCampoLargura(oa.lado);
}
return this.aplicarLargura(oa.res);
},
larguraCancelar: function () { if (!this._b) return false; this._larguraFim(); status("Largura: cancelado, nada mudou."); return true; },
aplicarLargura: function (na) {
var oa = B(); if (!na || !oa) return false;
if (!na.ok || !na.ops) { status("Largura: " + (na.erro || "não deu para aplicar") + " Nada foi aplicado."); return false; }
var pa = na.ops.length === 1 && na.ops[0].op === "instancia" ? oa.instanciaAlterar(this._id, { inst: na.ops[0].inst })
: oa.editarLote({ op: "lote", id: "vao-larg-" + Date.now().toString(36), origem: "vao-largura", pedido: "Largura da abertura", ops: na.ops });
this.atualizar();
status(pa ? "Largura do vão: " + o(na.largura) + " m (a outra ombreira ficou; Ctrl+Z desfaz)." : "Não foi possível gravar a largura.");
return !!pa;
},
abrirCampoLargura: function (na) {
var oa = this, pa = this._est(); if (!pa || !this._id || !this._el) return false;
var qa = P(pa, this._aval(), this._id); if (!qa.ok) { status("Largura: " + qa.erro); return false; }
var ra = this._el.querySelector('[data-vao-borda="' + na + '"]'), sa = ra ? ra.getBoundingClientRect() : null;
var ta = this._el.querySelector("[data-vao-larg-campo]"); if (ta) ta.parentNode.removeChild(ta);
var ua = document.createElement("div"); ua.setAttribute("data-vao-larg-campo", na);
ua.style.cssText = "position:fixed;transform:translate(-50%,-130%);pointer-events:auto;padding:2px 4px;border-radius:4px;border:1px solid var(--aco,#2d6a9c);background:var(--card-bg,#fff);color:var(--aco,#2d6a9c);font:600 12px/1.3 var(--rv-fonte,sans-serif);white-space:nowrap;z-index:2";
ua.style.left = (sa ? sa.left + sa.width / 2 : 200) + "px"; ua.style.top = (sa ? sa.top : 200) + "px";
ua.innerHTML = 'Largura <input data-vao-larg-in type="text" inputmode="decimal" autocomplete="off" style="width:4.5em;font:600 12px var(--rv-fonte,sans-serif);border:0;background:transparent;color:inherit;text-align:center" value="' + esc(o(qa.w)) + '" aria-label="Largura do vão (0,90 = 0,90 m; 90 = 90 cm)"> m';
this._el.appendChild(ua);
var va = ua.querySelector("input"); va.focus(); va.select();
function wa() { if (ua.parentNode) ua.parentNode.removeChild(ua); }
va.addEventListener("keydown", function (xa) {
xa.stopPropagation();
if (xa.key === "Escape") { xa.preventDefault(); wa(); status("Largura: nada mudou."); return; }
if (xa.key !== "Enter") return;
xa.preventDefault();
var ya = J(va.value); if (ya == null) { va.style.color = "#dc2626"; status("Valor inválido: digite 0,90 (m) ou 90 (cm)."); return; }
var za = Q(oa._est(), oa._aval(), oa._id, na, ya);
if (!za.ok) { va.style.color = "#dc2626"; va.title = za.erro || ""; status("Largura: " + za.erro); return; }
wa(); oa.aplicarLargura(za);
});
va.addEventListener("blur", function () { setTimeout(function () { if (document.activeElement !== va) wa(); }, 150); });
status("Digite a largura do vão e Enter (0,90 = 0,90 m; 90 = 90 cm): a ombreira " + (na === "esq" ? "esquerda" : "direita") + " anda, a outra fica. Esc cancela.");
return true;
},
aplicarCota: function (na, oa) {
if (this._idP && (na === "n+" || na === "n-" || /^perm:/.test(na))) return this.aplicarCotaParede(na, oa);
var pa = this._est(), qa = B(); if (!pa || !this._id || !qa) return { ok: false, erro: "Nada selecionado." };
var ra = J(oa); if (ra == null) { status("Valor inválido: digite 5 (cm) ou 0,05 (m)."); return { ok: false, erro: "Valor inválido." }; }
var sa = K(pa, this._aval(), this._id, na, ra, { modos: this.modos() });
if (!sa.ok) { status("Cota: " + sa.erro); return sa; }
var ta = sa.op.op === "instancia" ? qa.instanciaAlterar(this._id, { inst: sa.op.inst }) : qa.b2Op(sa.op);
if (!ta) { status("Não foi possível gravar a cota."); return { ok: false, erro: "Não gravou." }; }
this._fecharCampo();
status((na === "peitoril" ? "Peitoril" : "Distância " + (na === "esq" ? "à esquerda" : "à direita")) + " agora é " + o(ra) + " m (Ctrl+Z desfaz).");
this.atualizar();
return sa;
},
aplicarCotaParede: function (na, oa) {
var pa = this._est(), qa = B(), ra = this._idP; if (!pa || !ra || !qa) return { ok: false, erro: "Nada selecionado." };
var sa = $(), ta = sa && sa.lerNumero ? sa.lerNumero(oa) : null;
if (ta == null || ta < 0) { status("Valor inválido: digite o vão em metros (2 ou 2,00)."); return { ok: false, erro: "Valor inválido." }; }
var ua = []; try { ua = qa.editarOps() || []; } catch (Ba) { ua = []; }
var va;
if (/^perm:/.test(na)) {
var wa = na.slice(5).split("|"), xa = this._perms(pa).filter(function (Ba) { return String(Ba.id) === wa[0] && String(Ba.i) === wa[1]; })[0];
var ya = xa ? ga(pa, ra, xa.refs, xa.med, xa.i, ta) : null;
if (!ya) { status("Esta cota não mede a parede selecionada na direção em que ela anda."); return { ok: false, erro: "Cota sem direção." }; }
va = fa(pa, this._aval(), ra, { tipo: "mover", dx: ya.dx, dz: ya.dz }, { ops: ua });
} else va = ea(pa, this._aval(), ra, na, ta, { modos: this.modosParede(), ops: ua });
if (!va.ok) { status("Cota da parede: " + va.erro); return va; }
if (va.nada) { this._fecharCampo(); status("A parede já está com " + o(ta) + " m."); return va; }
var za = qa.precisao ? qa.precisao() : null, Aa = za && za.mover ? za.mover(va.T.dx, va.T.dz) : null;
if (!Aa || !Aa.ok) { status("Não foi possível mover a parede" + (Aa && Aa.erro ? ": " + Aa.erro : ".")); return { ok: false, erro: "Não gravou." }; }
this._fecharCampo();
status("Vão agora é " + o(ta) + " m: a parede andou " + o(Math.abs(va.desl)) + " m" + (Aa.acompanharam && Aa.acompanharam.length ? "; " + Aa.acompanharam.length + " parede(s) ligada(s) acompanharam" : "") + " (Ctrl+Z desfaz).");
this.atualizar();
return va;
},
acoes: function (na) {
var oa = na != null ? na : this._id, pa = a.VaoInverter, qa = oa != null ? this._est() : null; if (!pa || !qa) return [];
var ra = w(qa, oa); if (!ra || !ra.host) return [];
var sa = this._aval()(ra.famId, ra.tipoId, ra.inst), ta = null;
try { ta = (a.FamiliaUI && a.FamiliaUI.obter ? a.FamiliaUI.obter(ra.famId) : null) || (a.FamiliasRA ? a.FamiliasRA.obter(ra.famId, true) : null); } catch (ua) {}
return ta && sa ? pa.acoes(ta, sa, ra.inst) : [];
},
inverter: function (na, oa) {
var pa = oa != null ? oa : this._id, qa = B(), ra = a.VaoInverter; if (pa == null || !qa || !ra) return { ok: false, erro: "Nada selecionado." };
var sa = this.acoes(pa).filter(function (ua) { return ua.id === na; })[0];
if (!sa) { status(na === "mao" ? "Esta peça não tem mão (espelhar)." : "Esta peça não tem lado (dentro/fora)."); return { ok: false, erro: "Sem esta ação." }; }
var ta = ra.op(pa, sa);
if (!qa.instanciaAlterar(pa, { inst: ta.inst })) { status("Não foi possível gravar."); return { ok: false, erro: "Não gravou." }; }
status(na === "fora" ? "Invertido: agora " + (ta.inst.Abre_para_fora ? "para fora" : "para dentro") + " (Ctrl+Z desfaz)." : "Espelhado: dobradiça à " + (ta.inst.Mao_direita ? "direita" : "esquerda") + " (Ctrl+Z desfaz).");
this.atualizar();
return { ok: true, op: ta };
},
_teclaInverter: function (na) {
if (!this._id || this._a || na.ctrlKey || na.metaKey || na.altKey) return false;
if (!(na.key === " " || na.code === "Space")) return false;
var oa = na.target, pa = oa && oa.tagName ? String(oa.tagName).toLowerCase() : "";
if (pa === "input" || pa === "textarea" || pa === "select" || (oa && oa.isContentEditable)) return false;
if (this._ferramentaArmada()) return false;
if (a.BimPaletaUI && a.BimPaletaUI.aberta && a.BimPaletaUI.aberta()) return false;
var qa = na.shiftKey ? "mao" : "fora";
if (!this.acoes().some(function (ra) { return ra.id === qa; })) return false;
na.preventDefault(); na.stopPropagation(); this.inverter(qa); return true;
},
_ponto: function (na, oa) {
var pa = oa || this._a, qa = B(); if (!pa || !na) return null;
if (pa.vista === "3d") {
var ra = v(pa.E, pa.paredeId) || pa.par, sa = n(ra.rotY);
var ta = qa && qa.pontoPlanoY ? qa.pontoPlanoY(na.clientX, na.clientY, pa.yRef) : null, ua = null;
if (qa && qa.pontoPlanoY) { ua = qa.pontoPlanoY(na.clientX, na.clientY, pa.yRef + 1); if (!ua) ua = qa.pontoPlanoY(na.clientX, na.clientY, pa.yRef - 1); }
if (ta && ua) {
var va = ua.x - ta.x, wa = ua.z - ta.z, xa = sa.x * va + sa.z * wa;
if (Math.abs(xa) > 1e-9) { var ya = (sa.x * (ra.cx - ta.x) + sa.z * (ra.cz - ta.z)) / xa; if (isFinite(ya) && Math.abs(ya) < 1e4) return { x: ta.x + va * ya, z: ta.z + wa * ya }; }
}
var za = qa && qa.pontoPlanoY ? qa.pontoPlanoY(na.clientX, na.clientY, pa.yRef) : null;
return za ? { x: za.x, z: za.z } : null;
}
var Aa = this._svgDe(pa.vista), Ba = this._def(pa.vista);
if (!Aa || !Aa.getScreenCTM || !Ba) return null;
var Ca = Aa.getScreenCTM(); if (!Ca) return null;
var Da = Aa.createSVGPoint(); Da.x = na.clientX; Da.y = na.clientY; var Ea = Da.matrixTransform(Ca.inverse());
if (Ba.tipo === "planta") return { x: (Ba.p6 === "forro" || Ba.p6base === "forro") ? -Ea.x : Ea.x, z: Ea.y };
var Fa = a.BimInstCon, Ga = Fa && Fa.doDesenho ? Fa.doDesenho(Ba, { x: Ea.x, y: Ea.y }) : null;
return Ga ? { x: Ga.x, z: Ga.z } : null;
},
_mPorPx: function () {
var na = this._a, oa = B(), pa = this._projetor(); if (!na || !pa) return 0.01;
var qa = v(na.E, na.paredeId) || na.par, ra = m(qa.rotY), sa = na.yRef;
var ta = pa.f({ x: qa.cx, y: sa, z: qa.cz }), ua = pa.f({ x: qa.cx + ra.x, y: sa, z: qa.cz + ra.z });
var va = ta && ua ? Math.sqrt(Math.pow(ua.x - ta.x, 2) + Math.pow(ua.y - ta.y, 2)) : 100;
return 1 / Math.max(va, 1);
},
iniciar: function (na, oa, pa, qa) {
var ra = B(); if (!ra || !this.pode(oa)) return false;
var sa = String(oa).slice(5), ta = this._est(); if (!ta) return false;
try { var ua = (ra.selecao().uids || []); if (ua.length !== 1 || ua[0] !== oa) ra.selecionar([oa], "trocar"); } catch (za) {}
var va = z(ta, this._aval(), sa); if (!va) return false;
if (va.fixo && !(qa && qa.copia) && a.BimPecaPresa && a.BimPecaPresa.avisar(oa, pa, ta, true)) { status("Elemento fixado: use Desafixar antes."); return false; }
this._fecharCampo();
this._id = sa;
this._a = { vista: na, uid: oa, id: sa, E: ta, par: va.parede, paredeId: va.parede.id, yRef: va.base + va.peitoril + va.altura / 2, res: null, cc: null, ev: null, agarre: 0, copia: !!(qa && qa.copia) };
var wa = this._ponto(pa);
if (!wa) { this._a = null; return false; }
this._a.p0 = wa;
var xa = m(va.parede.rotY), ya = l(k(wa, j(va.parede.cx, va.parede.cz)), xa);
this._a.agarre = (va.t + va.desl) - ya;
this._a.cc = E(ta, this._aval(), sa, { modos: this.modos() });
this._teclas(true);
status(this._a.copia ? "Copiando a abertura na parede — solte para criar a cópia (a original fica); Esc cancela." : "Arrastando a abertura na parede — solte para aplicar; Esc cancela. As cotas mostram as distâncias.");
this.desenhar();
return true;
},
mover: function (na) {
var oa = this._a; if (!oa) return false;
oa.ev = { clientX: na.clientX, clientY: na.clientY, shiftKey: !!na.shiftKey };
if (oa.raf) return true;
var pa = this;
oa.raf = (typeof requestAnimationFrame === "function" ? requestAnimationFrame : setTimeout)(function () { oa.raf = null; pa._calcular(); }, 16);
return true;
},
_calcular: function () {
var na = this._a; if (!na || !na.ev) return;
var oa = this._ponto(na.ev); if (!oa) return;
na.pFim = oa;
var pa = this._mPorPx(), qa = na.vista !== "3d" ? this._def(na.vista) : null;
var ra = W(na.E, this._aval(), na.id, oa, { paredeId: na.paredeId, agarre: na.agarre, tol: 10 * pa, captura: Math.max(0.1, 14 * pa), corte: !!(qa && qa.tipo !== "planta"), semEncaixe: na.ev.shiftKey });
na.res = ra;
if (ra.paredeId != null && ra.paredeId !== na.paredeId) { na.paredeId = ra.paredeId; }
if (g(ra.t)) na.cc = E(na.E, this._aval(), na.id, { modos: this.modos(), paredeId: ra.paredeId, t: ra.t }) || na.cc;
var sa = "Arrastando: " + (na.cc && na.cc.esq ? "← " + o(na.cc.esq.valor) + " m" : "") + (na.cc && na.cc.dir ? " · " + o(na.cc.dir.valor) + " m →" : "") + (ra.snap ? " · encaixe: " + ra.snap : "") + (ra.trocou ? " · na parede " + ra.paredeId : "");
if (!ra.ok) sa += " · ⚠ " + ra.erro;
status(sa + " (Esc cancela; Shift solta o encaixe).");
this.posicionar();
},
_teclas: function (na) {
var oa = this;
if (!this._tk) this._tk = function (pa) { if (!oa._a) return; if (pa.key === "Escape") { pa.preventDefault(); pa.stopPropagation(); oa.cancelar(); } };
if (na) document.addEventListener("keydown", this._tk, true); else document.removeEventListener("keydown", this._tk, true);
},
cancelar: function () {
var na = this._a; if (!na) return false;
this._a = null; this._teclas(false); this.atualizar();
status("Arraste cancelado: nada mudou.");
return true;
},
soltar: function (na) {
var oa = this._a, pa = B(); if (!oa) return false;
if (na && na.clientX != null) { oa.ev = { clientX: na.clientX, clientY: na.clientY, shiftKey: !!na.shiftKey }; this._calcular(); }
this._a = null; this._teclas(false);
var qa = oa.res;
this._ultimo = { vista: oa.vista, agarre: oa.agarre, inicio: oa.p0 || null, fim: oa.pFim || null, res: qa ? { ok: qa.ok, t: qa.t, paredeId: qa.paredeId, snap: qa.snap } : null };
if (!qa) { this.atualizar(); status("Nada foi movido."); return true; }
if (!qa.ok || !qa.op) { this.atualizar(); status("Arrastar: " + (qa.erro || "não deu para aplicar") + " Nada foi aplicado."); return true; }
var ra = z(oa.E, this._aval(), oa.id);
if (ra && qa.paredeId === ra.parede.id && Math.abs(qa.t - ra.t) < 1e-5) { this.atualizar(); status(oa.copia ? "Nada foi copiado." : "Nada foi movido."); return true; }
if (oa.copia) return this._soltarCopia(oa, qa);
var sa = pa.b2Op(qa.op);
this.atualizar();
status(sa ? "Abertura movida" + (qa.trocou ? " para a parede " + qa.paredeId : "") + (this._cc && this._cc.esq ? ": ← " + o(this._cc.esq.valor) + " m" : "") + (this._cc && this._cc.dir ? " · " + o(this._cc.dir.valor) + " m →" : "") + " (Ctrl+Z desfaz)." : "Não foi possível gravar o arraste.");
return true;
},
_soltarCopia: function (na, oa) {
var pa = B(), qa = "fc" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), ra = JSON.parse(JSON.stringify(oa.op)), sa = {};
ra.id = qa; sa[na.id] = qa;
var ta = pa.editarLote({ op: "lote", id: "vao-copia-" + qa, origem: "ctrl-copia", pedido: "Copiar abertura", ops: [{ op: "transformar", ids: [na.id], T: { tipo: "mover", dx: 0, dz: 0 }, copia: true, novos: sa }, ra] });
this.atualizar();
if (ta) { try { pa.selecionar(["edit:" + qa], "trocar"); } catch (ua) {} }
status(ta ? "Abertura copiada" + (oa.trocou ? " para a parede " + oa.paredeId : "") + " (a original fica; Ctrl+Z desfaz)." : "Não foi possível copiar a abertura.");
return true;
},
moverDelta: function (na, oa, pa) {
var qa = B(), ra = this._est(), sa = String(na || "").slice(5); if (!qa || !ra) return { ok: false, erro: "Sem editor." };
var ta = I(ra, this._aval(), sa, oa, pa);
if (!ta.ok || ta.nada) return ta;
var ua = qa.b2Op(ta.op);
return ua ? { ok: true, t: ta.t } : { ok: false, erro: "Não foi possível gravar o mover." };
},
arrastando: function () { return !!this._a; },
estado: function () {
var na = this._ccP;
if (na && !this._a) return { id: null, parede: this._idP, modos: this.modosParede(), arrastando: !!this._arrP,
lados: Object.keys(na.lados).map(function (pa) { var qa = na.lados[pa]; return { lado: pa, valor: qa.valor, ref: qa.ref, modo: qa.modo }; }),
perms: this._el ? Array.prototype.map.call(this._el.querySelectorAll("[data-vao-perm]"), function (pa) { return { k: pa.getAttribute("data-vao-perm"), valor: +pa.getAttribute("data-valor"), vis: pa.style.display !== "none" }; }) : [] };
var oa = this._a ? this._a.cc : this._cc;
return { id: this._id, arrastando: !!this._a, modos: this.modos(), largura: this._b ? { lado: this._b.lado, solto: this._b.solto, res: this._b.res ? { ok: this._b.res.ok, largura: this._b.res.largura, erro: this._b.res.erro || "" } : null } : null, res: this._a && this._a.res ? { ok: this._a.res.ok, erro: this._a.res.erro, paredeId: this._a.res.paredeId, t: this._a.res.t, snap: this._a.res.snap } : null,
cotas: oa ? { paredeId: oa.paredeId, t: oa.t, x0: oa.x0, x1: oa.x1, esq: oa.esq ? { valor: oa.esq.valor, k: oa.esq.k, modo: oa.esq.modo, ref: oa.esq.ref } : null, dir: oa.dir ? { valor: oa.dir.valor, k: oa.dir.k, modo: oa.dir.modo, ref: oa.dir.ref } : null, peitoril: oa.peitoril.valor } : null };
}
};
Object.keys(ma).forEach(function (na) { ha[na] = ma[na]; });
}
a.BimVaoArr = ha;
if (typeof module !== "undefined" && module.exports) module.exports = ha;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
