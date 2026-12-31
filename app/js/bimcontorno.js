/*RA:a8efa7ec329d0c5a0ff307e887cc4a49:29c6761eb0243c610229e269317094f2*/
(function (a) {
"use strict";
function b(ja, ka) {
if (a[ja]) return a[ja];
if (typeof require === "function") { try { return require(ka); } catch (la) {} }
return null;
}
function c(ja) { return typeof ja === "number" && isFinite(ja); }
function d(ja, ka) { if (ja == null || ja === "") return ka; var la = Number(ja); return isFinite(la) ? la : ka; }
function e(ja) { return Array.isArray(ja) ? ja : []; }
function f(ja) { return Math.round(ja * 1e6) / 1e6; }
function g() { return b("BimForro", "./bimforro.js"); }
function h() { return b("BimPlanta", "./bimplanta.js"); }
var i = 0.01;
var j = [{ id: "externa", rotulo: "Face externa" }, { id: "eixo", rotulo: "Eixo da parede" }, { id: "interna", rotulo: "Face interna" }];
function k(ja) { return e(ja).map(function (ka) { return Array.isArray(ka) ? [Number(ka[0]), Number(ka[1])] : [Number(ka && ka.x), Number(ka && ka.z)]; }); }
function l(ja) { return ja.map(function (ka) { return { x: f(ka[0]), z: f(ka[1]) }; }); }
function m(ja) { var ka = 0; for (var la = 0, ma = ja.length; la < ma; la++) { var na = ja[la], oa = ja[(la + 1) % ma]; ka += na[0] * oa[1] - oa[0] * na[1]; } return ka / 2; }
function n(ja) { var ka = 0; for (var la = 0, ma = ja.length; la < ma; la++) { var na = ja[la], oa = ja[(la + 1) % ma]; ka += Math.sqrt(Math.pow(oa[0] - na[0], 2) + Math.pow(oa[1] - na[1], 2)); } return ka; }
function o(ja, ka) { return Math.sqrt(Math.pow(ka[0] - ja[0], 2) + Math.pow(ka[1] - ja[1], 2)); }
function p(ja, ka, la) { return (ka[0] - ja[0]) * (la[1] - ja[1]) - (ka[1] - ja[1]) * (la[0] - ja[0]); }
function q(ja, ka, la) {
if (Math.abs(p(ka, la, ja)) > 1e-9 * Math.max(1, o(ka, la))) return false;
return ja[0] >= Math.min(ka[0], la[0]) - 1e-9 && ja[0] <= Math.max(ka[0], la[0]) + 1e-9 && ja[1] >= Math.min(ka[1], la[1]) - 1e-9 && ja[1] <= Math.max(ka[1], la[1]) + 1e-9;
}
function r(ja, ka, la, ma) {
var na = p(ja, ka, la), oa = p(ja, ka, ma), pa = p(la, ma, ja), qa = p(la, ma, ka);
if (((na > 1e-12 && oa < -1e-12) || (na < -1e-12 && oa > 1e-12)) && ((pa > 1e-12 && qa < -1e-12) || (pa < -1e-12 && qa > 1e-12))) return true;
return q(la, ja, ka) || q(ma, ja, ka) || q(ja, la, ma) || q(ka, la, ma);
}
function s(ja) {
var ka = ja.length;
for (var la = 0; la < ka; la++) {
for (var ma = la + 1; ma < ka; ma++) {
if (ma === la || (ma + 1) % ka === la || (la + 1) % ka === ma) continue;
if (r(ja[la], ja[(la + 1) % ka], ja[ma], ja[(ma + 1) % ka])) return true;
}
}
return false;
}
function t(ja) {
var ka = ja.length;
for (var la = 0; la < ka; la++) {
var ma = ja[(la + ka - 1) % ka], na = ja[la], oa = ja[(la + 1) % ka];
if (Math.abs(p(ma, na, oa)) < 1e-9 && ((na[0] - ma[0]) * (oa[0] - na[0]) + (na[1] - ma[1]) * (oa[1] - na[1])) < 0) return true;
}
return false;
}
function u(ja) {
var ka = k(ja), la;
if (ka.some(function (oa) { return !c(oa[0]) || !c(oa[1]); })) return { ok: false, motivo: "Há ponto inválido no contorno.", corrigir: "Refaça o contorno clicando os cantos na planta." };
if (ka.length > 1 && o(ka[0], ka[ka.length - 1]) < 1e-6) ka.pop();
if (ka.length < 3) return { ok: false, motivo: "O contorno precisa de pelo menos 3 pontos (tem " + ka.length + ").", corrigir: "Clique mais cantos, ou use \"Retângulo\" para a forma simples." };
for (la = 0; la < ka.length; la++) {
var ma = o(ka[la], ka[(la + 1) % ka.length]);
if (ma < i) return { ok: false, motivo: "A aresta " + (la + 1) + " tem " + (Math.round(ma * 1000) / 10).toString().replace(".", ",") + " cm: menor que 1 cm.", corrigir: "Apague o vértice colado em outro (Editar contorno › Delete no vértice) ou clique mais longe do ponto anterior." };
}
if (s(ka) || t(ka)) return { ok: false, motivo: "O contorno cruza a si mesmo.", corrigir: "Arraste o vértice que fez o cruzamento para o outro lado, ou apague-o, e feche o contorno sem atravessar as arestas." };
var na = Math.abs(m(ka));
if (na < 0.01) return { ok: false, motivo: "O contorno não fecha área (pontos alinhados ou muito próximos).", corrigir: "Afaste os pontos: o contorno precisa de largura." };
return { ok: true, pts: l(ka), area: na, perimetro: n(ka) };
}
function v(ja) { var ka = u(l(ja)); if (!ka.ok) ka.bruto = l(ja); return ka; }
function w(ja, ka, la) {
var ma = k(ja); ka = Math.round(d(ka, -1));
if (ka < 0 || ka >= ma.length) return { ok: false, motivo: "Vértice inexistente.", corrigir: "Clique em um vértice do contorno." };
var na = k([la])[0]; if (!c(na[0]) || !c(na[1])) return { ok: false, motivo: "Ponto inválido.", corrigir: "Solte o vértice dentro da planta." };
ma[ka] = na; return v(ma);
}
function x(ja, ka, la, ma) {
var na = k(ja); ka = Math.round(d(ka, -1));
if (ka < 0 || ka >= na.length) return { ok: false, motivo: "Aresta inexistente.", corrigir: "Clique em cima de uma aresta do contorno." };
var oa = na[ka], pa = na[(ka + 1) % na.length], qa = k([la])[0];
if (ma !== false) {
var ra = pa[0] - oa[0], sa = pa[1] - oa[1], ta = ra * ra + sa * sa, ua = ta > 0 ? ((qa[0] - oa[0]) * ra + (qa[1] - oa[1]) * sa) / ta : 0.5;
ua = Math.max(0, Math.min(1, ua)); qa = [oa[0] + ua * ra, oa[1] + ua * sa];
}
na.splice(ka + 1, 0, qa); return v(na);
}
function y(ja, ka) {
var la = k(ja); ka = Math.round(d(ka, -1));
if (ka < 0 || ka >= la.length) return { ok: false, motivo: "Vértice inexistente.", corrigir: "Clique em um vértice do contorno." };
if (la.length <= 3) return { ok: false, motivo: "Um contorno precisa de pelo menos 3 vértices.", corrigir: "Apague a peça inteira, ou arraste os vértices." };
la.splice(ka, 1); return v(la);
}
function z(ja, ka, la, ma) {
var na = ka[0] * ma[1] - ka[1] * ma[0];
if (Math.abs(na) < 1e-12) return null;
var oa = ((la[0] - ja[0]) * ma[1] - (la[1] - ja[1]) * ma[0]) / na;
return [ja[0] + ka[0] * oa, ja[1] + ka[1] * oa];
}
function A(ja, ka, la) {
var ma = k(ja), na = ma.length; ka = Math.round(d(ka, -1));
if (ka < 0 || ka >= na) return { ok: false, motivo: "Aresta inexistente.", corrigir: "Clique em cima de uma aresta do contorno." };
var oa = ka, pa = (ka + 1) % na, qa = ma[oa], ra = ma[pa], sa = [ra[0] - qa[0], ra[1] - qa[1]], ta = Math.sqrt(sa[0] * sa[0] + sa[1] * sa[1]);
if (!(ta > 1e-9)) return { ok: false, motivo: "A aresta não tem comprimento.", corrigir: "Apague um dos vértices dela." };
var ua = k([la])[0], va = [-sa[1] / ta, sa[0] / ta], wa = (ua[0] - qa[0]) * va[0] + (ua[1] - qa[1]) * va[1];
var xa = [qa[0] + va[0] * wa, qa[1] + va[1] * wa], ya = [ra[0] + va[0] * wa, ra[1] + va[1] * wa];
var za = ma[(oa + na - 1) % na], Aa = ma[(pa + 1) % na];
var Ba = z(za, [qa[0] - za[0], qa[1] - za[1]], xa, sa), Ca = z(Aa, [ra[0] - Aa[0], ra[1] - Aa[1]], xa, sa);
ma[oa] = Ba || xa; ma[pa] = Ca || ya;
return v(ma);
}
function B(ja, ka) {
var la, ma = e(ja).map(function (ta) { return { d: ta && ta.d, i: ta && ta.i, pr: ta && ta.pr, pf: ta && ta.pf, po: ta && ta.po }; }), na = ma.length;
function oa(ta) { if (na && ma[((ta % na) + na) % na]) { var ua = ma[((ta % na) + na) % na]; ua.pr = null; ua.pf = null; ua.po = null; } }
if (!ka) return { ok: false, motivo: "Edição vazia.", corrigir: "Arraste um vértice ou uma aresta." };
if (ka.tipo === "mover") { la = w(ja, ka.i, ka.p); if (la.ok || la.bruto) { oa(Math.round(ka.i) - 1); oa(Math.round(ka.i)); } }
else if (ka.tipo === "inserir") { la = x(ja, ka.i, ka.p); if (la.ok || la.bruto) ma.splice(Math.round(ka.i) + 1, 0, { d: ma[Math.round(ka.i)].d, i: ma[Math.round(ka.i)].i, pr: ma[Math.round(ka.i)].pr, pf: ma[Math.round(ka.i)].pf, po: ma[Math.round(ka.i)].po }); }
else if (ka.tipo === "remover") {
la = y(ja, ka.i);
if (la.ok || la.bruto) {
var pa = Math.round(ka.i), qa = ma[(pa + na - 1) % na], ra = ma[pa];
var sa = qa && ra && qa.pr != null && qa.pr !== "" && String(qa.pr) === String(ra.pr) && qa.pf === ra.pf;
ma.splice(pa, 1);
if (!sa) oa(pa > 0 ? pa - 1 : ma.length - 1);
}
}
else if (ka.tipo === "aresta") { la = A(ja, ka.i, ka.p); if (la.ok || la.bruto) oa(Math.round(ka.i)); }
else return { ok: false, motivo: "Edição desconhecida.", corrigir: "Arraste um vértice ou uma aresta." };
e(la.ok ? la.pts : la.bruto).forEach(function (ta, ua) {
var va = ma[ua]; if (!va) return;
if (va.d === false) ta.d = false;
if (va.i != null && c(Number(va.i))) ta.i = Number(va.i);
if (va.pr != null && va.pr !== "") { ta.pr = va.pr; if (va.pf) ta.pf = va.pf; if (va.po != null) ta.po = va.po; }
});
return la;
}
function C(ja) { return !!ja && ja.tipo === "parede" && d(ja.comprimento, 0) > 0.01 && d(ja.espessura, 0) > 0; }
function D(ja) {
var ka = g(); if (!ka || !ka.retangulo) return null;
var la = ka.retangulo(ja), ma = la.map(function (oa) { return oa[0]; }), na = la.map(function (oa) { return oa[1]; });
return { id: ja.id, c: ja, rect: la, minx: Math.min.apply(null, ma), maxx: Math.max.apply(null, ma), minz: Math.min.apply(null, na), maxz: Math.max.apply(null, na) };
}
function E(ja, ka) {
if (ja.minx > ka.maxx + 0.05 || ka.minx > ja.maxx + 0.05 || ja.minz > ka.maxz + 0.05 || ka.minz > ja.maxz + 0.05) return 9;
var la = 9, ma, na;
for (ma = 0; ma < 4; ma++) for (na = 0; na < 4; na++) {
var oa = ja.rect[ma], pa = ja.rect[(ma + 1) % 4], qa = ka.rect[na], ra = ka.rect[(na + 1) % 4];
if (r(oa, pa, qa, ra)) return 0;
}
function sa(ua, va) { for (var wa = 0; wa < 4; wa++) if (p(va[wa], va[(wa + 1) % 4], ua) < -1e-9) return false; return true; }
if (sa(ja.rect[0], ka.rect) || sa(ka.rect[0], ja.rect)) return 0;
function ta(ua, va, wa) { var xa = wa[0] - va[0], ya = wa[1] - va[1], za = xa * xa + ya * ya, Aa = za > 0 ? ((ua[0] - va[0]) * xa + (ua[1] - va[1]) * ya) / za : 0; Aa = Math.max(0, Math.min(1, Aa)); return o(ua, [va[0] + Aa * xa, va[1] + Aa * ya]); }
for (ma = 0; ma < 4; ma++) for (na = 0; na < 4; na++) { la = Math.min(la, ta(ja.rect[ma], ka.rect[na], ka.rect[(na + 1) % 4]), ta(ka.rect[na], ja.rect[ma], ja.rect[(ma + 1) % 4])); }
return la;
}
function F(ja) {
var ka = 0.015, la = ja.map(function (ra) { return [ra[0], ra[1]]; }), ma = true, na;
while (ma && la.length > 3) {
ma = false;
for (na = 0; na < la.length && la.length > 3; na++) {
var oa = la[(na + la.length - 1) % la.length], pa = la[na], qa = la[(na + 1) % la.length];
if (o(oa, pa) < ka || G(pa, oa, qa) < ka) { la.splice(na, 1); ma = true; na--; }
}
}
return la;
}
function G(ja, ka, la) {
var ma = la[0] - ka[0], na = la[1] - ka[1], oa = ma * ma + na * na, pa = oa > 0 ? ((ja[0] - ka[0]) * ma + (ja[1] - ka[1]) * na) / oa : 0;
pa = Math.max(0, Math.min(1, pa)); return o(ja, [ka[0] + pa * ma, ka[1] + pa * na]);
}
function H(ja) {
var ka = g();
if (!ka || !ka.montarLacos) return { ok: false, motivo: "O motor do forro (js/bimforro.js) não carregou.", corrigir: "Recarregue o aplicativo." };
if (!ja.length) return { ok: false, motivo: "Não há paredes para o contorno.", corrigir: "Modele as paredes do nível primeiro, ou desenhe o contorno clicando os cantos." };
var la = ka.montarLacos(ja);
if (!la.ok) return { ok: false, motivo: la.motivo || "As paredes não fecham um contorno.", corrigir: "Feche o contorno das paredes ou desenhe-o clicando os cantos." };
var ma = [], na = [];
la.lacos.forEach(function (oa) {
if (!(oa.area > 1e-9)) return;
var pa = ka.semColineares(oa.pts), qa = F(pa); if (qa.length < 3) return;
var ra = 0, sa = -1, ta;
for (ta = 0; ta < pa.length; ta++) { var ua = o(pa[ta], pa[(ta + 1) % pa.length]); if (ua > sa) { sa = ua; ra = ta; } }
var va = pa[ra], wa = pa[(ra + 1) % pa.length], xa = wa[0] - va[0], ya = wa[1] - va[1], za = Math.sqrt(xa * xa + ya * ya);
if (!(za > 1e-9)) return;
var Aa = [(va[0] + wa[0]) / 2 - ya / za * 1e-4, (va[1] + wa[1]) / 2 + xa / za * 1e-4];
(la.naUniao(Aa) ? ma : na).push({ pts: qa, area: Math.abs(m(qa)) });
});
ma.sort(function (oa, pa) { return pa.area - oa.area; });
na.sort(function (oa, pa) { return pa.area - oa.area; });
return { ok: true, externos: ma, ambientes: na, curva: !!la.temCurva };
}
function I(ja, ka) {
var la = ja.length, ma = [], na;
var oa = ja.map(function (sa, ta) {
var ua = ja[(ta + 1) % la], va = ua[0] - sa[0], wa = ua[1] - sa[1], xa = Math.sqrt(va * va + wa * wa) || 1, ya = -wa / xa, za = va / xa;
return { p: [sa[0] + ya * ka[ta], sa[1] + za * ka[ta]], d: [va, wa], n: [ya, za], dk: ka[ta] };
});
for (na = 0; na < la; na++) {
var pa = oa[(na + la - 1) % la], qa = oa[na], ra = z(pa.p, pa.d, qa.p, qa.d);
ma.push(ra || [ja[na][0] + qa.n[0] * qa.dk, ja[na][1] + qa.n[1] * qa.dk]);
}
return ma;
}
function J(ja, ka, la) {
var ma = [(ja[0] + ka[0]) / 2, (ja[1] + ka[1]) / 2], na = null, oa = 9;
la.forEach(function (pa) {
var qa = pa.rect, ra, sa = 9;
for (ra = 0; ra < 4; ra++) {
var ta = qa[ra], ua = qa[(ra + 1) % 4], va = ua[0] - ta[0], wa = ua[1] - ta[1], xa = va * va + wa * wa, ya = xa > 0 ? ((ma[0] - ta[0]) * va + (ma[1] - ta[1]) * wa) / xa : 0;
ya = Math.max(0, Math.min(1, ya)); sa = Math.min(sa, o(ma, [ta[0] + ya * va, ta[1] + ya * wa]));
}
if (sa < oa) { oa = sa; na = pa; }
});
return na ? d(na.c.espessura, 0.15) : 0.15;
}
function K(ja, ka, la) {
var ma = m(ja) < 0 ? ja.slice().reverse() : ja.slice();
if (ka === "externa" || !ka) return ma;
var na = ma.length, oa = ka === "eixo" ? 0.5 : 1;
var pa = ma.map(function (qa, ra) { return J(qa, ma[(ra + 1) % na], la) * oa; });
return I(ma, pa);
}
function L(ja, ka) {
ka = ka || {};
var la = ka.cota;
return e(ja).filter(function (ma) {
if (!C(ma) || ma.delimitaAmbiente === false) return false;
if (ka.nivelId != null && ma.nivelId != null && String(ma.nivelId) !== String(ka.nivelId)) return false;
if (c(la)) {
var na = d(ma.cy, 0) - d(ma.altura, 0) / 2, oa = d(ma.cy, 0) + d(ma.altura, 0) / 2;
if (!(na <= la + 0.05 && oa >= la - 0.05)) return false;
}
return true;
});
}
function M(ja, ka, la, ma) {
var na = ja.map(function (pa) {
var qa = u(l(pa.map(function (ra) { return [Math.round(ra[0] * 1e4) / 1e4, Math.round(ra[1] * 1e4) / 1e4]; })));
return qa.ok ? { pts: qa.pts, area: qa.area, perimetro: qa.perimetro } : null;
}).filter(Boolean);
if (!na.length) return { ok: false, motivo: "O contorno achado nas paredes não é válido.", corrigir: "Confira se as paredes fecham sem se cruzar, ou desenhe o contorno clicando os cantos." };
var oa = { ok: true, alinhar: ka, contornos: na, contorno: na[0].pts };
if (ma) Object.keys(ma).forEach(function (pa) { oa[pa] = ma[pa]; });
return oa;
}
function N(ja, ka, la) {
la = la || {};
var ma = la.alinhar || "externa", na = {};
e(ka).forEach(function (ra) { na[String(ra)] = 1; });
var oa = e(ja).filter(function (ra) { return C(ra) && na[String(ra.id)]; }).map(D).filter(Boolean);
if (!oa.length) return { ok: false, motivo: "Nenhuma parede escolhida.", corrigir: "Clique nas paredes (Tab pega a cadeia) e confirme com Enter." };
var pa = H(oa.map(function (ra) { return ra.c; }));
if (!pa.ok) return pa;
if (!pa.ambientes.length && !pa.externos.length) return { ok: false, motivo: "As paredes escolhidas não formam contorno.", corrigir: "Escolha as paredes que fecham o recinto." };
if (!pa.ambientes.length) return { ok: false, motivo: "As paredes escolhidas não fecham um contorno (a cadeia está aberta).", corrigir: "Escolha também as paredes que faltam para fechar, ou use \"Desenhar contorno\"." };
if (ma === "interna" && (la.porAmbiente !== false || pa.ambientes.length === 1)) {
var qa = pa.ambientes.map(function (ra) { return ra.pts; });
return M(qa, ma, oa, { paredes: oa.length });
}
return M([K(pa.externos[0].pts, ma, oa)], ma, oa, { paredes: oa.length });
}
function O(ja, ka) {
ka = ka || {};
var la = ka.alinhar || "externa";
var ma = L(ja, ka).map(D).filter(Boolean);
if (!ma.length) return { ok: false, motivo: "Não há paredes que delimitam ambiente neste nível.", corrigir: "Modele as paredes do nível, ou desenhe o contorno clicando os cantos." };
var na = H(ma.map(function (ya) { return ya.c; }));
if (!na.ok) return na;
var oa = ma, pa = 0, qa = h();
if (na.ambientes.length && qa && qa.paredesDaEdificacao) {
var ra = qa.paredesDaEdificacao(ma.map(function (ya) { return { id: ya.id, minx: ya.minx, maxx: ya.maxx, minz: ya.minz, maxz: ya.maxz }; }), na.ambientes.map(function (ya) { return { pts: l(ya.pts) }; }), 0.3);
var sa = {}; ra.paredes.forEach(function (ya) { sa[String(ya.id)] = 1; });
var ta = ma.filter(function (ya) { return sa[String(ya.id)]; });
var ua = {}; ta.forEach(function (ya) { ua[String(ya.id)] = 1; });
for (var va = 0; va < ta.length; va++) {
ma.forEach(function (ya) { if (!ua[String(ya.id)] && E(ta[va], ya) <= 0.02) { ua[String(ya.id)] = 1; ta.push(ya); } });
}
oa = ma.filter(function (ya) { return ua[String(ya.id)]; });
pa = ma.length - oa.length;
if (pa && oa.length) { var wa = H(oa.map(function (ya) { return ya.c; })); if (wa.ok) na = wa; }
}
if (!na.externos.length) return { ok: false, motivo: "Não achei o contorno externo das paredes.", corrigir: "Desenhe o contorno clicando os cantos." };
var xa = { paredes: oa.length, ignoradas: pa, ambientes: na.ambientes.length };
if (la === "interna" && ka.porAmbiente !== false) {
if (!na.ambientes.length) return { ok: false, motivo: "Não há ambiente fechado por paredes.", corrigir: "Feche as paredes dos ambientes, ou escolha \"Face externa\"." };
return M(na.ambientes.map(function (ya) { return ya.pts; }), la, oa, xa);
}
return M([K(na.externos[0].pts, la, oa)], la, oa, xa);
}
function P(ja, ka) {
var la = e(ja).filter(C).map(D).filter(Boolean), ma = {}, na = {}, oa = [];
la.forEach(function (qa) { ma[String(qa.id)] = qa; });
if (!ma[String(ka)]) return [];
oa.push(ma[String(ka)]); na[String(ka)] = 1;
while (oa.length) {
var pa = oa.shift();
la.forEach(function (qa) { if (!na[String(qa.id)] && E(pa, qa) <= 0.02) { na[String(qa.id)] = 1; oa.push(qa); } });
}
return Object.keys(na);
}
var Q = { externa: 1, eixo: 1, interna: 1 };
function R(ja) {
if (!ja || ja.tipo !== "parede" || !(d(ja.comprimento, 0) > 0.01) || !(d(ja.espessura, 0) > 0)) return null;
var ka = d(ja.rotY, 0), la = Math.cos(ka), ma = Math.sin(ka);
return { id: String(ja.id), c: [d(ja.cx, 0), d(ja.cz, 0)], u: [la, -ma], n: [ma, la], t: d(ja.espessura, 0) / 2, L: d(ja.comprimento, 0) / 2 };
}
function S(ja) { return e(ja).some(function (ka) { return ka && ka.pr != null && ka.pr !== ""; }); }
function T(ja) {
var ka = ja.length, la = m(ja) < 0;
return ja.map(function (ma, na) {
var oa = ja[(na + 1) % ka], pa = oa[0] - ma[0], qa = oa[1] - ma[1], ra = Math.sqrt(pa * pa + qa * qa) || 1;
var sa = qa / ra, ta = -pa / ra;
return la ? [-sa, -ta] : [sa, ta];
});
}
function U(ja, ka, la, ma) {
var na = (ja.n[0] * ka[0] + ja.n[1] * ka[1]) >= 0 ? 1 : -1, oa = [ja.n[0] * na, ja.n[1] * na];
var pa = la === "eixo" ? 0 : (la === "interna" ? -ja.t : ja.t);
pa += d(ma, 0);
return { p: [ja.c[0] + oa[0] * pa, ja.c[1] + oa[1] * pa], d: ja.u };
}
function V(ja, ka, la) {
var ma = e(ka), na = ma.length, oa = (la && la.de) || "do telhado", pa = (la && la.rot) || "O telhado", qa = pa.toLowerCase();
if (ma.some(function (Ta) { return Ta && Ta.m; })) return { contorno: ma, mudou: false, ligadas: 0, avisos: [], problemas: [], usouGravado: true };
var ra = { contorno: ma, mudou: false, ligadas: 0, avisos: [], problemas: [], usouGravado: false };
if (na < 3 || !S(ma)) return ra;
var sa = {};
e(ja).forEach(function (Ta) { var Ua = R(Ta); if (Ua) sa[Ua.id] = Ua; });
var ta = ma.map(function (Ta) { return [d(Ta.x, 0), d(Ta.z, 0)]; }), ua = T(ta), va = [], wa = [], xa;
for (xa = 0; xa < na; xa++) {
var ya = ma[xa], za = ta[xa], Aa = ta[(xa + 1) % na], Ba = Aa[0] - za[0], Ca = Aa[1] - za[1], Da = Math.sqrt(Ba * Ba + Ca * Ca) || 1;
var Ea = { p: za, d: [Ba / Da, Ca / Da] }, Fa = false;
if (ya.pr != null && ya.pr !== "") {
var Ga = sa[String(ya.pr)], Ha = Q[ya.pf] ? ya.pf : "externa";
if (!Ga) {
ra.avisos.push("A parede da aresta " + (xa + 1) + " " + oa + " não existe mais: a aresta ficou onde estava.");
ra.problemas.push({ motivo: "A parede da aresta " + (xa + 1) + " " + oa + " foi apagada.", corrigir: "Use \"Ajustar às paredes agora\" para ligar a aresta a outra parede, ou arraste a aresta (Editar contorno)." });
} else if (Math.abs(Ga.u[0] * (Ba / Da) + Ga.u[1] * (Ca / Da)) < 0.7) {
ra.avisos.push("A parede da aresta " + (xa + 1) + " girou demais em relação ao " + (la && la.rot ? qa : "telhado") + ": a aresta ficou onde estava.");
ra.problemas.push({ motivo: "A parede da aresta " + (xa + 1) + " " + oa + " girou mais de 45° em relação a ela.", corrigir: "Use \"Ajustar às paredes agora\" ou arraste a aresta (Editar contorno)." });
} else { Ea = U(Ga, ua[xa], Ha, ya.po); Fa = true; }
}
va.push(Ea); wa.push(Fa);
}
if (!wa.some(Boolean)) { ra.usouGravado = true; return ra; }
var Ia = [];
for (xa = 0; xa < na; xa++) {
var Ja = va[(xa + na - 1) % na], Ka = va[xa], La = Ja.d[0] * Ka.d[1] - Ja.d[1] * Ka.d[0], Ma;
if (Math.abs(La) < Math.sin(Math.PI / 180)) {
var Na = wa[(xa + na - 1) % na] ? Ja : (wa[xa] ? Ka : null);
if (!Na) Ma = [ta[xa][0], ta[xa][1]];
else { var Oa = (ta[xa][0] - Na.p[0]) * Na.d[0] + (ta[xa][1] - Na.p[1]) * Na.d[1]; Ma = [Na.p[0] + Na.d[0] * Oa, Na.p[1] + Na.d[1] * Oa]; }
} else Ma = z(Ja.p, Ja.d, Ka.p, Ka.d) || [ta[xa][0], ta[xa][1]];
Ia.push(Ma);
}
var Pa = Ia.some(function (Ta, Ua) { return o(Ta, ta[Ua]) > 50; });
var Qa = Pa ? { ok: false, motivo: pa + " ficaria a mais de 50 m do desenho.", corrigir: "Confira a parede ligada." } : u(l(Ia));
if (!Qa.ok) {
ra.usouGravado = true;
ra.avisos.push(pa + " não pôde seguir as paredes: " + Qa.motivo + " Ficou como estava gravado. " + (Qa.corrigir || ""));
ra.problemas.push({ motivo: "Uma parede ligada " + (oa === "do telhado" ? "ao telhado" : (oa === "do forro" ? "ao forro" : "à laje")) + " mudou demais: " + Qa.motivo, corrigir: "Use \"Editar contorno\" para arrumar " + (oa === "do telhado" ? "o telhado" : (oa === "do forro" ? "o forro" : "a laje")) + ", ou \"Seguir as paredes: Não\" para soltar todas as arestas." });
return ra;
}
var Ra = false;
var Sa = Ia.map(function (Ta, Ua) {
var Va = ma[Ua], Wa = { x: f(Ta[0]), z: f(Ta[1]) };
if (Va.d === false) Wa.d = false;
if (Va.i != null && c(Number(Va.i))) Wa.i = Number(Va.i);
if (Va.pr != null && Va.pr !== "") { Wa.pr = Va.pr; if (Va.pf) Wa.pf = Va.pf; if (Va.po != null) Wa.po = Va.po; }
if (Math.abs(Wa.x - d(Va.x, 0)) > 1e-6 || Math.abs(Wa.z - d(Va.z, 0)) > 1e-6) Ra = true;
return Wa;
});
ra.contorno = Sa; ra.mudou = Ra; ra.ligadas = wa.filter(Boolean).length;
return ra;
}
function W(ja, ka, la, ma, na, oa) {
var pa = ka.length, qa = ka[ma], ra = ka[(ma + 1) % pa], sa = ra[0] - qa[0], ta = ra[1] - qa[1], ua = Math.sqrt(sa * sa + ta * ta), va = null;
if (!(ua > 1e-6)) return null;
var wa = [sa / ua, ta / ua];
ja.forEach(function (xa) {
var ya = Math.abs(xa.u[0] * wa[0] + xa.u[1] * wa[1]);
if (ya < Math.cos(2 * Math.PI / 180)) return;
var za = na === "auto" ? ["externa", "interna"] : [na];
za.forEach(function (Aa) {
var Ba = U(xa, la[ma], Aa, 0), Ca = [(qa[0] + ra[0]) / 2, (qa[1] + ra[1]) / 2];
var Da = (Ca[0] - Ba.p[0]) * la[ma][0] + (Ca[1] - Ba.p[1]) * la[ma][1], Ea = Math.abs(Da);
if (Ea > oa + 1e-9) return;
var Fa = (xa.c[0] - qa[0]) * wa[0] + (xa.c[1] - qa[1]) * wa[1], Ga = Math.max(0, Fa - xa.L), Ha = Math.min(ua, Fa + xa.L);
if (Ha - Ga < 0.05) return;
if (!va || Ea < va.dd - 1e-9 || (Math.abs(Ea - va.dd) <= 1e-9 && Ha - Ga > va.ov)) va = { w: xa, pf: Aa, dd: Ea, s: Da, ov: Ha - Ga, nf: la[ma] };
});
});
return va;
}
function X(ja, ka, la, ma) {
ma = ma || {};
var na = e(ka), oa = na.length;
if (oa < 3 || la < 0 || la >= oa) return null;
var pa = e(ja).filter(function (sa) { return sa && sa.delimitaAmbiente !== false; }).map(R).filter(Boolean);
var qa = na.map(function (sa) { return [d(sa.x, 0), d(sa.z, 0)]; }), ra = W(pa, qa, T(qa), la, ma.alinhar || "auto", c(ma.tol) ? ma.tol : 1.5);
return ra ? { pr: ra.w.id, pf: ra.pf, dd: ra.dd, s: ra.s, nf: ra.nf } : null;
}
function Y(ja, ka, la) {
la = la || {};
var ma = la.nome || "telhado", na = la.de || "do telhado", oa = la.rot || "O telhado";
var pa = e(ka), qa = pa.length, ra = c(la.tol) ? la.tol : 1.5, sa = Q[la.alinhar] || la.alinhar === "auto" ? la.alinhar : "externa";
if (qa < 3) return { ok: false, motivo: (ma === "telhado" ? "Telhado" : (ma === "forro" ? "Forro" : "Laje")) + " sem contorno.", corrigir: "Selecione " + (ma === "telhado" ? "um telhado por perímetro" : (ma === "forro" ? "um forro por contorno" : "uma laje por contorno")) + "." };
if (pa.some(function (Ka) { return Ka && Ka.m; })) return { ok: false, motivo: "O contorno tem aresta em arco: ele não segue paredes.", corrigir: "Só o contorno reto segue as paredes." };
var ta = e(ja).filter(function (Ka) { return Ka && Ka.delimitaAmbiente !== false; }).map(R).filter(Boolean), ua = {};
ta.forEach(function (Ka) { ua[Ka.id] = Ka; });
var va = pa.map(function (Ka) { return [d(Ka.x, 0), d(Ka.z, 0)]; }), wa = T(va), xa = [], ya = [];
var za = pa.map(function (Ka) { var La = { x: d(Ka.x, 0), z: d(Ka.z, 0) }; if (Ka.d === false) La.d = false; if (Ka.i != null && c(Number(Ka.i))) La.i = Number(Ka.i); return La; });
for (var Aa = 0; Aa < qa; Aa++) {
var Ba = pa[Aa];
if (Ba.pr != null && Ba.pr !== "" && ua[String(Ba.pr)]) { za[Aa].pr = Ba.pr; if (Ba.pf) za[Aa].pf = Ba.pf; if (Ba.po != null) za[Aa].po = Ba.po; xa.push(Aa); continue; }
var Ca = va[Aa], Da = va[(Aa + 1) % qa], Ea = Da[0] - Ca[0], Fa = Da[1] - Ca[1], Ga = Math.sqrt(Ea * Ea + Fa * Fa);
if (!(Ga > 1e-6)) { ya.push({ i: Aa, motivo: "não tem comprimento" }); continue; }
var Ha = W(ta, va, wa, Aa, sa, ra);
if (!Ha) { ya.push({ i: Aa, motivo: "não tem parede paralela perto" }); continue; }
za[Aa].pr = Ha.w.id; za[Aa].pf = Ha.pf; za[Aa].po = 0; xa.push(Aa);
}
if (!xa.length) return { ok: false, motivo: "Nenhuma aresta tem parede paralela a menos de " + String(ra).replace(".", ",") + " m.", corrigir: "Chegue " + (ma === "telhado" ? "o telhado" : (ma === "forro" ? "o forro" : "a laje")) + " perto das paredes ou use \"Editar contorno\".", contorno: za, ligadas: [], naoLigadas: ya };
var Ia = V(ja, za, { de: na, rot: oa });
if (Ia.usouGravado) return { ok: false, motivo: "Ligar às paredes deixaria " + (ma === "telhado" ? "o telhado" : (ma === "forro" ? "o forro" : "a laje")) + " inválid" + (ma === "laje" ? "a" : "o") + ": " + (Ia.problemas[0] ? Ia.problemas[0].motivo : "contorno cruzado") + ".", corrigir: "Ajuste o contorno com \"Editar contorno\" e tente de novo.", contorno: za, ligadas: xa, naoLigadas: ya };
var Ja = xa.length + " de " + qa + " arestas seguem paredes" + (ya.length ? "; " + ya.map(function (Ka) { return "a aresta " + (Ka.i + 1) + " " + Ka.motivo; }).join("; ") : "") + ".";
return { ok: true, contorno: Ia.contorno, ligadas: xa, naoLigadas: ya, resumo: Ja, mudou: Ia.mudou };
}
function Z(ja) {
return e(ja).map(function (ka) { var la = { x: f(d(ka.x, 0)), z: f(d(ka.z, 0)) }; if (ka.d === false) la.d = false; if (ka.i != null && c(Number(ka.i))) la.i = Number(ka.i); return la; });
}
function _(ja) {
var ka = e(ja), la = ka.filter(function (ma) { return ma && ma.pr != null && ma.pr !== ""; }).length;
return { total: ka.length, ligadas: la, seguindo: la > 0 };
}
var $ = {
telhado: { nome: "telhado", de: "do telhado", rot: "O telhado", alinhar: "externa" },
forro: { nome: "forro", de: "do forro", rot: "O forro", alinhar: "interna" },
laje: { nome: "laje", de: "da laje", rot: "A laje", alinhar: "externa" }
};
function aa(ja) {
var ka = ja && ja.tipoLaje ? (String(ja.tipoLaje.id || "") + " " + String(ja.tipoLaje.rotulo || "")) : "";
return /piso|contrapiso/i.test(ka) ? "interna" : "externa";
}
function ba(ja) { return !!ja && ja.tipo === "laje" && e(ja.contorno).length >= 3 && S(ja.contorno); }
function ca(ja) {
if (!ja) return ja;
e(ja.caixas).forEach(function (ka) {
if (!ba(ka)) return;
var la = V(ja.caixas, ka.contorno, $.laje);
if (!la.usouGravado) ka.contorno = la.contorno;
ka.segueParedes = { ligadas: la.ligadas, total: e(ka.contorno).length, mudou: !!la.mudou, usouGravado: !!la.usouGravado, avisos: la.avisos.slice(), problemas: la.problemas.slice() };
});
return ja;
}
function da(ja) {
if (!ja) return ja;
e(ja.caixas).forEach(function (ka) {
if (!ka || !ka.segueParedes) return;
var la = ka.segueParedes;
if (e(la.avisos).length) ka.avisos = e(ka.avisos).concat(la.avisos);
if (e(la.problemas).length) ka.problemas = e(ka.problemas).concat(la.problemas);
delete la.avisos; delete la.problemas;
});
return ja;
}
function ea(ja, ka) {
ka = ka || {};
var la = e(ja && ja.caixas), ma = [], na = [], oa = 0, pa = 0, qa = 0, ra = [], sa = c(ka.tol) ? ka.tol : 1.5;
function ta(ya) { return ka.nivelId == null || ya.nivelId == null || String(ya.nivelId) === String(ka.nivelId); }
function ua(ya, za, Aa, Ba, Ca) {
var Da = $[ya], Ea = Y(la, Aa, { alinhar: Ba, tol: sa, nome: Da.nome, de: Da.de, rot: Da.rot });
var Fa = (ya === "telhado" ? "Telhado " : (ya === "forro" ? "Forro " : (Ba === "interna" ? "Piso " : "Laje "))) + za.id;
var Ga = { tipo: ya, id: za.id, rotulo: Fa, total: Aa.length, ligadas: 0, naoLigadas: [] };
pa += Aa.length;
if (!Ea.ok) { Ga.motivo = Ea.motivo; ra.push(Fa + ": " + (Ea.motivo || "não ligou")); na.push(Ga); return; }
Ga.ligadas = Ea.ligadas.length; Ga.naoLigadas = Ea.naoLigadas;
oa += Ea.ligadas.length; qa++;
Ea.naoLigadas.forEach(function (Ha) { ra.push(Fa + ": a aresta " + (Ha.i + 1) + " " + Ha.motivo); });
if (JSON.stringify(Ea.contorno) !== JSON.stringify(Aa)) { ma.push(Ca(Ea.contorno)); Ga.mudou = true; }
na.push(Ga);
}
e(ja && ja.telhados).forEach(function (ya) {
if (!ya || ya.modo === "extrusao" || e(ya.contorno).length < 3 || !ta(ya)) return;
var za = ka.contornoTelhado ? ka.contornoTelhado(ya) : JSON.parse(JSON.stringify(ya.contorno));
ua("telhado", ya, za, "externa", function (Aa) { return { op: "telhado", id: ya.id, contorno: Aa }; });
});
e(ja && ja.forros).forEach(function (ya) {
if (!ya || ya.modo !== "contorno" || !ya.ok || e(ya.contorno).length < 3 || !ta(ya)) return;
if (ya.contorno.some(function (za) { return za && za.m; })) return;
ua("forro", ya, JSON.parse(JSON.stringify(ya.contorno)), "interna", function (za) { return { op: "forro", id: ya.id, contorno: za.map(function (Aa) { var Ba = { x: Aa.x, z: Aa.z }; if (Aa.pr != null && Aa.pr !== "") { Ba.pr = Aa.pr; if (Aa.pf) Ba.pf = Aa.pf; if (Aa.po != null) Ba.po = Aa.po; } return Ba; }) }; });
});
la.forEach(function (ya) {
if (!ya || ya.tipo !== "laje" || e(ya.contorno).length < 3 || !ta(ya) || ya.contorno.some(function (za) { return za && za.m; })) return;
ua("laje", ya, JSON.parse(JSON.stringify(ya.contorno)), aa(ya), function (za) { return { op: "ajustar", id: ya.id, campos: { contorno: za.map(function (Aa) { var Ba = { x: Aa.x, z: Aa.z }; if (Aa.pr != null && Aa.pr !== "") { Ba.pr = Aa.pr; if (Aa.pf) Ba.pf = Aa.pf; if (Aa.po != null) Ba.po = Aa.po; } return Ba; }) } }; });
});
var va = b("BimIma", "./bimima.js");
if (va && va.ajustarTudo) {
var wa = va.ajustarTudo(ja, { nivelId: ka.nivelId, tol: ka.tolEstrutura });
if (wa && wa.ok) {
wa.ops.forEach(function (ya) { ma.push(ya); });
wa.pecas.forEach(function (ya) { na.push(ya); });
qa += wa.nPecas; oa += wa.nLigadas; pa += wa.nPossiveis;
wa.naoLigou.forEach(function (ya) { ra.push(ya); });
}
}
var xa = qa + " peça" + (qa === 1 ? "" : "s") + ", " + oa + " de " + pa + " arestas ligadas às paredes" + (ra.length ? ". Não ligou: " + ra.join("; ") : "") + ".";
return { ok: true, ops: ma, pecas: na, resumo: xa, nPecas: qa, nLigadas: oa, nArestas: pa, naoLigou: ra };
}
function fa(ja, ka, la) {
var ma = k(ja), na = ma.length, oa = l(ma);
if (na < 3) return oa;
var pa = ma.map(function (ya, za) { return o(ya, ma[(za + 1) % na]); }), qa = 0, ra;
for (ra = 1; ra < na; ra++) if (pa[ra] > pa[qa] + 1e-9) qa = ra;
var sa = {};
if (ka === "uma") sa[c(la) && la >= 0 && la < na ? Math.round(la) : qa] = 1;
else if (ka === "duas") {
sa[qa] = 1;
var ta = [ma[(qa + 1) % na][0] - ma[qa][0], ma[(qa + 1) % na][1] - ma[qa][1]], ua = -1, va = -1;
for (ra = 0; ra < na; ra++) {
if (ra === qa) continue;
var wa = [ma[(ra + 1) % na][0] - ma[ra][0], ma[(ra + 1) % na][1] - ma[ra][1]], xa = (ta[0] * wa[0] + ta[1] * wa[1]) / (pa[qa] * pa[ra] || 1);
if (xa < -0.97 && pa[ra] > va) { va = pa[ra]; ua = ra; }
}
if (ua < 0) { for (ra = 0; ra < na; ra++) if (ra !== qa && pa[ra] > va) { va = pa[ra]; ua = ra; } }
if (ua >= 0) sa[ua] = 1;
} else { for (ra = 0; ra < na; ra++) sa[ra] = 1; }
oa.forEach(function (ya, za) { if (!sa[za]) ya.d = false; });
return oa;
}
function ga(ja, ka) {
var la = k(ja), ma = k([ka])[0], na = la.length, oa = -1, pa = 1e9;
for (var qa = 0; qa < na; qa++) {
var ra = la[qa], sa = la[(qa + 1) % na], ta = sa[0] - ra[0], ua = sa[1] - ra[1], va = ta * ta + ua * ua, wa = va > 0 ? ((ma[0] - ra[0]) * ta + (ma[1] - ra[1]) * ua) / va : 0;
wa = Math.max(0, Math.min(1, wa));
var xa = o(ma, [ra[0] + wa * ta, ra[1] + wa * ua]);
if (xa < pa) { pa = xa; oa = qa; }
}
return oa;
}
function ha(ja, ka, la) {
var ma = k(ja), na = k([ka])[0], oa = -1, pa = la == null ? 1e9 : la;
ma.forEach(function (qa, ra) { var sa = o(qa, na); if (sa <= pa) { pa = sa; oa = ra; } });
return oa;
}
var ia = {
ALINHAMENTOS: j, ARESTA_MIN: i, _analisar: H, _caixaParede: D,
validar: u, areaSinal: m, perimetro: n,
editar: B, moverVertice: w, inserirVertice: x, removerVertice: y, moverAresta: A,
contornoDeParedes: N, contornoDaEdificacao: O, cadeiaDeParedes: P,
resolverVinculos: V, vincularArestas: Y, lajesAntes: ca, lajesDepois: da, ajustarTudo: ea, alinharDaLaje: aa, ROT_PECA: $, faceDaAresta: X, desvincular: Z, resumoVinculo: _, temVinculo: S,
_paredeReta: R, _retaDaFace: U, _normaisFora: T, _acharFace: W, _interReta: z, _FACES: Q,
aguasContorno: fa, arestaMaisPerto: ga, verticeMaisPerto: ha,
alinharPadrao: function (ja) { return ja === "piso" || ja === "forro" ? "interna" : "externa"; }
};
a.BimContorno = ia;
if (typeof module !== "undefined" && module.exports) module.exports = ia;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
