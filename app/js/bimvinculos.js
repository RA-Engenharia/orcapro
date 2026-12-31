/*RA:15cd4c557494ce0cc68d66f93f5a333e:afd9c36e9f986081aa44504ee3b58ea9*/
(function (a) {
"use strict";
var b = 0.03;
var c = 0.01;
var d = 0.01;
var e = 0.17;
var f = 0.6;
var g = 0.005;
var h = 0.75;
var i = 0.002;
function j(ma, na) {
if (a[ma]) return a[ma];
if (typeof require === "function") { try { return require(na); } catch (oa) {} }
return null;
}
function k() { return j("BimPrecisao", "./bimprecisao.js"); }
function l() { return j("BimArq", "./bimarq.js"); }
function m() { return j("MetalCriar", "./metalcriar.js"); }
function n() { return j("BimMetal", "./metalpeca.js"); }
function o() { return j("AcoLigFundacao", "./acoligfundacao.js"); }
function p() { return j("BimEdit", "./bimedit.js"); }
function q() { return j("BimElevar", "./bimelevar.js"); }
function r(ma, na) { if (ma == null || ma === "") return na; var oa = Number(ma); return isFinite(oa) ? oa : na; }
function s(ma) { return typeof ma === "number" && isFinite(ma); }
function t(ma) { return Array.isArray(ma) ? ma : []; }
function u(ma) { return ma == null ? ma : JSON.parse(JSON.stringify(ma)); }
function v(ma) { return Math.round(ma * 10000) / 10000; }
function w(ma) { return Math.round(ma * 1e6) / 1e6; }
function x(ma, na) { return [ma[0] + na[0], ma[1] + na[1], ma[2] + na[2]]; }
function y(ma, na) { return [ma[0] - na[0], ma[1] - na[1], ma[2] - na[2]]; }
function z(ma, na) { return [ma[0] * na, ma[1] * na, ma[2] * na]; }
function A(ma, na) { return ma[0] * na[0] + ma[1] * na[1] + ma[2] * na[2]; }
function B(ma, na) { return [ma[1] * na[2] - ma[2] * na[1], ma[2] * na[0] - ma[0] * na[2], ma[0] * na[1] - ma[1] * na[0]]; }
function C(ma) { return Math.sqrt(A(ma, ma)); }
function D(ma) { var na = C(ma); return na > 1e-12 ? z(ma, 1 / na) : null; }
function E(ma, na) { return C(y(ma, na)); }
function F(ma, na) { return C(B(ma, na)); }
function G(ma) { return ma === "a" ? "b" : "a"; }
function H(ma, na) { na = na == null ? 2 : na; return (Math.round(ma * Math.pow(10, na)) / Math.pow(10, na)).toFixed(na).replace(".", ","); }
function I(ma) {
if (!ma || ma.id == null) return null;
var na = null;
if (ma.tipo === "parede") {
if (ma.arco) return null;
var oa = r(ma.comprimento, 0), pa = r(ma.espessura, 0), qa = r(ma.rotY, 0), ra = Math.cos(qa), sa = Math.sin(qa);
if (!(oa > 0.01) || !(pa > 0)) return null;
var ta = r(ma.cx, 0), ua = r(ma.cz, 0), va = r(ma.altura, 0);
na = { k: "parede", dim: 2, a: [ta - ra * oa / 2, 0, ua + sa * oa / 2], b: [ta + ra * oa / 2, 0, ua - sa * oa / 2], h: pa,
y0: r(ma.cy, 0) - va / 2, y1: r(ma.cy, 0) + va / 2 };
} else if ((ma.tipo === "pilar" || ma.tipo === "viga") && !ma.metal) {
var wa = r(ma.rotY, 0), xa = Math.cos(wa), ya = Math.sin(wa);
if (ma.tipo === "pilar") {
var za = r(ma.altura, 0), Aa = ma.basePilar != null ? r(ma.basePilar, 0) : r(ma.cy, 0) - za / 2, Ba = ma.estilo === "inclinado";
var Ca = [r(ma.cx, 0), Aa, r(ma.cz, 0)];
na = { k: "pilarE", dim: 3, a: Ca, b: [Ca[0] + (Ba ? r(ma.topoDx, 0) : 0), Aa + za, Ca[2] + (Ba ? r(ma.topoDz, 0) : 0)],
h: Math.max(r(ma.comprimento, 0.2), r(ma.espessura, 0.2)), papel: "Pilar" };
} else {
var Da = r(ma.comprimento, 0), Ea = ma.topoViga != null ? r(ma.topoViga, 0) : r(ma.cy, 0) + r(ma.altura, 0) / 2;
na = { k: "vigaE", dim: 3, a: [r(ma.cx, 0) - xa * Da / 2, Ea + r(ma.dIni, 0), r(ma.cz, 0) + ya * Da / 2],
b: [r(ma.cx, 0) + xa * Da / 2, Ea + r(ma.dFim, 0), r(ma.cz, 0) - ya * Da / 2],
h: Math.max(r(ma.altura, 0.4), r(ma.espessura, 0.14)), papel: "Viga" };
}
} else if (ma.tipo === "metal" && ma.metal && ma.metal.kind === "perfil" && !ma.metal.lig) {
var Fa = m(), Ga = n(); if (!Fa || !Ga) return null;
var Ha; try { Ha = Fa.linhaAtual(ma); } catch (Ka) { return null; }
if (!Ha || !Ha.a || !Ha.b) return null;
var Ia = {}; try { Ia = Ga.secao(ma.metal.perfil) || {}; } catch (Ka) { Ia = {}; }
na = { k: "barra", dim: 3, a: [r(Ha.a[0], 0), r(Ha.a[1], 0), r(Ha.a[2], 0)], b: [r(Ha.b[0], 0), r(Ha.b[1], 0), r(Ha.b[2], 0)],
h: Math.max(r(Ia.alt, 0.2), r(Ia.larg, 0.1)), papel: String(ma.metal.papel || "") };
}
if (!na) return null;
na.id = String(ma.id); na.el = ma;
var Ja = y(na.b, na.a); na.L = C(Ja); na.u = na.L > 1e-9 ? z(Ja, 1 / na.L) : null;
if (!na.u || !(na.L > 0.01)) return null;
if (na.y0 == null) { na.y0 = Math.min(na.a[1], na.b[1]); na.y1 = Math.max(na.a[1], na.b[1]); }
return na;
}
function J(ma, na) { return na === "b" ? ma.u : z(ma.u, -1); }
function K(ma, na) { return !!(ma && ma.vinculoSolto && ma.vinculoSolto[na]); }
function L(ma) { return ma.k === "barra" && /contravent|diagonal|tirante/i.test(ma.papel || ""); }
function M(ma) { return ma.k === "pilarE" || (ma.dim === 3 && (/pilar/i.test(ma.papel || "") || Math.abs(ma.u[1]) > Math.cos(15 * Math.PI / 180))); }
function N(ma, na) {
var oa = l(); if (!oa || !oa.geoUniao) return false;
try { return oa.geoUniao(ma.el, na.el).unida === false; } catch (pa) { return false; }
}
function O(ma, na) { var oa = y(na, ma.a), pa = A(oa, ma.u); return { s: pa, w: C(y(oa, z(ma.u, pa))) }; }
function P(ma, na, oa, pa, qa) {
var ra = A(na, pa), sa = 1 - ra * ra;
if (sa < Math.pow(qa == null ? e : qa, 2)) return null;
var ta = y(ma, oa), ua = A(na, ta), va = A(pa, ta);
var wa = (ra * va - ua) / sa, xa = (va - ra * ua) / sa;
var ya = x(ma, z(na, wa)), za = x(oa, z(pa, xa));
return { p: ya, q: za, s: wa, t: xa, gap: E(ya, za) };
}
function Q(ma) {
var na = [], oa = {};
function pa(wa, xa, ya, za, Aa, Ba) { var Ca = { b: wa.id, kb: xa, a: ya.id, ka: za, tipo: Aa }; if (Ba) Object.keys(Ba).forEach(function (Da) { Ca[Da] = Ba[Da]; }); na.push(Ca); }
var qa = ma.filter(function (wa) { return wa.k === "parede"; }), ra = ma.filter(function (wa) { return wa.dim === 3; });
var sa, ta;
for (sa = 0; sa < qa.length; sa++) for (ta = sa + 1; ta < qa.length; ta++) {
var ua = qa[sa], va = qa[ta];
if (!R(ua) || !R(va) || !S(ua, va) || N(ua, va)) continue;
["a", "b"].forEach(function (wa) {
["a", "b"].forEach(function (xa) {
if (K(ua.el, wa) || K(va.el, xa)) return;
var ya = ua[wa], za = va[xa], Aa = J(ua, wa), Ba = J(va, xa), Ca = F(Aa, Ba);
if (E(ya, za) <= b) {
if (Ca < 0.02) { if (A(Aa, Ba) < 0) { pa(va, xa, ua, wa, "I"); pa(ua, wa, va, xa, "I"); oa[va.id + xa] = oa[ua.id + wa] = 1; } return; }
pa(va, xa, ua, wa, "L"); pa(ua, wa, va, xa, "L"); oa[va.id + xa] = oa[ua.id + wa] = 1; return;
}
if (Ca < e) return;
var Da = P(ya, Aa, za, Ba); if (!Da) return;
if (Math.abs(Da.s) <= va.h / 2 / Ca + c && Math.abs(Da.t) <= ua.h / 2 / Ca + c) {
pa(va, xa, ua, wa, "L"); pa(ua, wa, va, xa, "L"); oa[va.id + xa] = oa[ua.id + wa] = 1;
}
});
});
}
qa.forEach(function (wa) {
if (!R(wa)) return;
["a", "b"].forEach(function (xa) {
if (oa[wa.id + xa] || K(wa.el, xa)) return;
var ya = wa[xa], za = wa[G(xa)];
for (var Aa = 0; Aa < qa.length; Aa++) {
var Ba = qa[Aa]; if (Ba === wa || !R(Ba) || !S(Ba, wa) || N(Ba, wa)) continue;
if (F(Ba.u, wa.u) < 0.2) continue;
var Ca = O(Ba, ya), Da = Math.max(0.03, wa.h / 2 + c);
if (Ca.w > Ba.h / 2 + Da || Ca.s < -b || Ca.s > Ba.L + b) continue;
if (O(Ba, za).w <= Ba.h / 2) continue;
pa(wa, xa, Ba, null, "T");
break;
}
});
});
ra.forEach(function (wa) {
["a", "b"].forEach(function (xa) {
if (K(wa.el, xa)) return;
var ya = wa[xa], za = J(wa, xa);
ra.forEach(function (Aa) {
if (Aa === wa) return;
var Ba = d + 0.5 * (Aa.h + wa.h), Ca = O(Aa, ya), Da = F(Aa.u, wa.u) < 0.02;
var Ea = Math.max(0, Math.min(Aa.L, Ca.s)), Fa = E(ya, x(Aa.a, z(Aa.u, Ea)));
var Ga = E(ya, Aa.a) <= Ba ? "a" : (E(ya, Aa.b) <= Ba ? "b" : null);
if (Ga && K(Aa.el, Ga)) return;
if (Fa <= Ba) {
if (Da) { if (Ga && A(J(Aa, Ga), za) < 0) pa(wa, xa, Aa, Ga, "I"); return; }
pa(wa, xa, Aa, Ga, Ga ? "no" : "meio");
return;
}
if (Da || !L(wa)) return;
var Ha = P(ya, za, Aa.a, Aa.u, 0.2); if (!Ha) return;
if (Ha.s > 0 && Ha.s <= f && Ha.gap <= Ba && Ha.t >= -Ba && Ha.t <= Aa.L + Ba) {
var Ia = E(Ha.q, Aa.a) <= Ba ? "a" : (E(Ha.q, Aa.b) <= Ba ? "b" : null);
if (Ia && K(Aa.el, Ia)) return;
pa(wa, xa, Aa, Ia, Ia ? "no" : "meio", { recuo: v(Ha.s) });
}
});
});
});
return na;
}
function R(ma) { return !!ma && !!ma.el && ma.el.unir !== false; }
function S(ma, na) { return Math.min(ma.y1, na.y1) - Math.max(ma.y0, na.y0) > 0.05; }
function T(ma, na, oa, pa, qa, ra) {
var sa = ma[na], ta = ma[G(na)], ua = D(y(sa, ta)), va;
if (!ua) return { erro: "curta", motivo: "a peça não tem comprimento" };
if (oa === "I") {
if (!pa) return { erro: "paralela", motivo: "é paralela à peça movida" };
var wa = ra[pa], xa = C(y(y(wa, ta), z(ua, A(y(wa, ta), ua))));
if (xa > 1e-3 || F(ra.u, ua) > 1e-3) return { erro: "paralela", motivo: "é paralela à peça movida (emenda na mesma reta) — puxada de lado, ela não tem como acompanhar sem girar" };
va = x(wa, z(ua, A(y(sa, qa[pa]), ua)));
} else {
var ya = P(ta, ua, qa.a, qa.u), za = P(ta, ua, ra.a, ra.u);
if (!ya || !za) return { erro: "paralela", motivo: "ficaria paralela (ou quase) à peça movida" };
if (ma.dim === 3 && za.gap > ya.gap + g) return { erro: "inviavel", motivo: "a linha dela não encontra o eixo novo (o movimento sai do plano dela) — acompanhar exigiria girá-la" };
va = x(za.p, z(ua, A(y(sa, ya.p), ua)));
if (oa === "T" || oa === "meio") {
var Aa = (ma.dim === 3 ? d + 0.5 * ma.h : b + ma.h / 2);
if (za.t < -Aa || za.t > ra.L + Aa) return { erro: "fora", motivo: "ficaria fora do comprimento da peça movida" };
}
}
if (A(y(va, ta), ua) < 0.05) return { erro: "curta", motivo: "ficaria com comprimento zero ou do avesso" };
return { p: va };
}
function U(ma, na, oa, pa) {
var qa = ma[oa], ra = na[G(oa)], sa = D(y(na[oa], ra)); if (!sa) return null;
var ta = J(ma, oa);
var ua = P(qa, ta, pa.a, pa.u), va = P(ra, sa, pa.a, pa.u);
if (!ua || !va) return null;
if (ma.dim === 3 && va.gap > ua.gap + g) return null;
var wa = x(va.p, z(sa, A(y(qa, ua.p), ta)));
if (A(y(wa, ra), sa) < 0.05) return null;
return wa;
}
var V = 0.02;
function W(ma, na) {
var oa = t(ma && ma.caixas), pa = null, qa = [];
oa.forEach(function (ra) { if (ra && String(ra.id) === String(na)) pa = I(ra); });
if (!pa || pa.k !== "parede") return qa;
oa.forEach(function (ra) {
if (!ra || String(ra.id) === String(na) || ra.fixo) return;
var sa = I(ra); if (!sa || sa.k !== "parede") return;
if (E(sa.a, pa.a) <= V && E(sa.b, pa.b) <= V) qa.push({ id: sa.id, inv: false });
else if (E(sa.a, pa.b) <= V && E(sa.b, pa.a) <= V) qa.push({ id: sa.id, inv: true });
});
return qa;
}
function X(ma) {
var na = t(ma && ma.caixas), oa = {}, pa = {}, qa = [];
na.forEach(function (ra) { if (ra && ra.id != null) oa[String(ra.id)] = ra; });
na.forEach(function (ra) { var sa = I(ra); if (sa) { pa[sa.id] = sa; qa.push(sa); } });
return { estado: ma, porId: oa, pecas: pa, lista: qa, L: Q(qa), metalLig: Y(na) };
}
function Y(ma) {
var na = {};
function oa(pa) { return na[pa] || (na[pa] = { lig: pa, pecas: [], membros: {}, info: [], soma: [0, 0, 0] }); }
ma.forEach(function (pa) {
if (!pa || pa.id == null) return;
var qa = pa.metal;
if (qa && qa.lig != null) {
var ra = oa(String(qa.lig)); ra.pecas.push(String(pa.id));
ra.soma = x(ra.soma, [r(pa.cx, 0), r(pa.cy, 0), r(pa.cz, 0)]);
if (qa.soldadaEm != null) ra.membros[String(qa.soldadaEm)] = 1;
if (pa.ligInfo) ra.info.push(String(pa.id));
}
t(pa.metalFuros).forEach(function (sa) {
if (!sa || sa.lig == null) return;
var ta = oa(String(sa.lig)); ta.membros[String(pa.id)] = 1;
var ua = n(), va = null; try { var wa = ua && ua.membro(pa); va = wa ? ua.furoMundo(wa, sa) : null; } catch (xa) { va = null; }
if (va && va.P) { ta.fsoma = x(ta.fsoma || [0, 0, 0], va.P); ta.nf = (ta.nf || 0) + 1; }
});
});
Object.keys(na).forEach(function (pa) {
var qa = na[pa]; qa.c = qa.pecas.length ? z(qa.soma, 1 / qa.pecas.length) : (qa.nf ? z(qa.fsoma, 1 / qa.nf) : null);
delete qa.soma; delete qa.fsoma; delete qa.nf;
});
return na;
}
function Z(ma, na, oa) {
oa = oa || {};
var pa = { ok: true, op: na, principal: na, ajustes: [], acompanharam: [], avisos: [], pendentes: [], linhas: {}, caixas: {}, presas: 0, ligacoes: [], fundacoes: [], resumo: "" };
if (!na || oa.solto) return da(pa);
var qa = k(); if (!qa) { pa.avisos.push("Vínculos: o motor de precisão (js/bimprecisao.js) não carregou — só a peça movida andou."); return da(pa); }
var ra = oa.prep && oa.prep.estado === ma ? oa.prep : X(ma);
var sa = ra.porId, ta = ra.pecas, ua = ra.L;
var va = typeof oa.nome === "function" ? oa.nome : ca;
var wa = {}, xa = {}, ya = [], za = {}, Aa = [];
function Ba(Va, Wa, Xa) { if (!Wa) return; Wa.id = sa[Va].id; wa[Va] = Wa; ya.push(Va); if (Xa) za[Va] = Xa; }
function Ca(Va, Wa) {
var Xa = {}; Va.forEach(function (_a) { Xa[String(_a)] = 1; });
var Ya = [];
Va.forEach(function (_a) { W(ma, _a).forEach(function ($a) { if (!Xa[$a.id] && !wa[$a.id]) { Xa[$a.id] = 1; Ya.push($a.id); } }); });
Ya.forEach(function (_a) { var $a = sa[_a]; if ($a && !$a.fixo) Ba(_a, qa.transformarEl("caixa", $a, Wa), Wa.tipo === "mover" ? [Wa.dx, 0, Wa.dz] : null); });
var Za = Ya.filter(function (_a) { return !!wa[_a]; });
if (Za.length) { Aa.push({ op: "transformar", ids: Za, T: Wa, copia: false }); pa.empilhadas = (pa.empilhadas || []).concat(Za); }
}
if (na.op === "transformar" && !na.copia && na.T && (na.T.tipo === "mover" || na.T.tipo === "girar") && qa.validaT(na.T) && Array.isArray(na.ids)) {
na.ids.forEach(function (Va) { var Wa = String(Va), Xa = sa[Wa]; if (Xa && !Xa.fixo) Ba(Wa, qa.transformarEl("caixa", Xa, na.T), na.T.tipo === "mover" ? [na.T.dx, 0, na.T.dz] : null); });
Ca(na.ids.map(String).filter(function (Va) { return !!wa[Va]; }), na.T);
} else if (na.op === "mover" && sa[String(na.id)] && s(na.cx) && s(na.cz)) {
var Da = sa[String(na.id)]; if (!Da.fixo && Da.cx != null) { var Ea = { tipo: "mover", dx: na.cx - r(Da.cx, 0), dz: na.cz - r(Da.cz, 0) }; Ba(String(na.id), qa.transformarEl("caixa", Da, Ea), [Ea.dx, 0, Ea.dz]); Ca([String(na.id)], Ea); }
} else if (na.op === "esticar" && sa[String(na.id)] && (na.ponta === "a" || na.ponta === "b")) {
var Fa = sa[String(na.id)];
if (!Fa.fixo) {
Ba(String(na.id), qa.esticarCaixa(Fa, na.ponta, { x: na.x, z: na.z })); xa[String(na.id)] = na.ponta;
W(ma, na.id).forEach(function (Va) {
var Wa = sa[Va.id], Xa = Va.inv ? G(na.ponta) : na.ponta; if (!Wa || Wa.fixo) return;
var Ya = qa.esticarCaixa(Wa, Xa, { x: na.x, z: na.z }); if (!Ya) return;
Ba(Va.id, Ya); xa[Va.id] = Xa; (pa.empilhadas = pa.empilhadas || []).push(Va.id);
Aa.push({ op: "esticar", id: Wa.id, ponta: Xa, x: na.x, z: na.z });
});
}
} else if (na.op === "metalAjustar" && sa[String(na.id)] && na.caixa) {
Ba(String(na.id), u(na.caixa));
} else if (na.op === "elevar" || (na.op === "lote" && na.origem === "elevar" && Array.isArray(na.ops))) {
var Ga = q();
(na.op === "lote" ? na.ops : [na]).forEach(function (Va) {
if (!Va) return;
if (Va.op === "elevar" && Ga && Array.isArray(Va.ids) && s(Va.dy)) Va.ids.forEach(function (Wa) {
var Xa = String(Wa), Ya = sa[Xa]; if (!Ya || Ya.fixo || wa[Xa]) return;
var Za = Ga.elevarEl("caixa", Ya, Va.dy, { so: Va.so }); if (Za && !Za.erro) Ba(Xa, Za, Va.so === "topo" ? null : [0, Va.dy, 0]);
});
else if (Va.op === "metalAjustar" && sa[String(Va.id)] && Va.caixa && !wa[String(Va.id)]) Ba(String(Va.id), u(Va.caixa));
});
} else return da(pa);
if (!ya.length) return da(pa);
var Ha = {};
ya.forEach(function (Va) { var Wa = I(wa[Va]); if (Wa) Ha[Va] = Wa; });
var Ia = {};
var Ja = ya.slice(), Ka = {}, La = {};
function Ma(Va, Wa, Xa) {
var Ya = Va + ":" + Wa; if (La[Ya]) return; La[Ya] = 1;
pa.pendentes.push({ id: Va, ponta: Wa, motivo: Xa });
pa.avisos.push(va(sa[Va]) + " não acompanhou: " + Xa + ". Ficou como estava.");
}
function Na(Va, Wa, Xa) { (Ia[Va] = Ia[Va] || {})[Wa] = Xa; }
function Oa(Va, Wa) {
var Xa = Wa || ta[Va], Ya = Ia[Va] || {};
var Za = Ya.a || Xa.a, _a = Ya.b || Xa.b, $a = y(_a, Za), ab = C($a);
var bb = {}; Object.keys(Xa).forEach(function (cb) { bb[cb] = Xa[cb]; });
bb.a = Za; bb.b = _a; bb.L = ab; bb.u = ab > 1e-9 ? z($a, 1 / ab) : Xa.u;
return bb;
}
while (Ja.length) {
var Pa = Ja.shift(); if (Ka[Pa]) continue; Ka[Pa] = 1;
var Qa = ta[Pa], Ra = Ha[Pa]; if (!Qa || !Ra) continue;
ua.forEach(function (Va) {
if (Va.a !== Pa || wa[Va.b]) return;
var Wa = ta[Va.b]; if (!Wa) return;
if (Ia[Va.b] && Ia[Va.b][Va.kb]) return;
var Xa = T(Wa, Va.kb, Va.tipo, Va.ka, Qa, Ra);
if (Xa.erro) { Ma(Va.b, Va.kb, Xa.motivo); return; }
if (E(Xa.p, Wa[Va.kb]) < 1e-4) return;
if (Wa.el.fixo) { Ma(Va.b, Va.kb, "está fixada (Desafixar solta a peça)"); return; }
if (Wa.k === "pilarE") { Ma(Va.b, Va.kb, "o pilar da aba Estrutura não estica por aqui (mude a base ou o topo nas Propriedades)"); return; }
Na(Va.b, Va.kb, Xa.p);
Ha[Va.b] = Oa(Va.b);
Ja.push(Va.b);
});
if (!wa[Pa]) continue;
ua.forEach(function (Va) {
if (Va.b !== Pa || Va.tipo === "I" || wa[Va.a] || xa[Pa] === Va.kb) return;
if (Ia[Pa] && Ia[Pa][Va.kb]) return;
var Wa = ta[Va.a], Xa = Ha[Va.a] || Wa; if (!Wa) return;
if (F(Xa.u, Wa.u) > 1e-6 || O(Wa, Xa.a).w > 1e-6) return;
var Ya = U(Qa, Ra, Va.kb, Wa);
if (!Ya || E(Ya, Ra[Va.kb]) < 1e-3) return;
Na(Pa, Va.kb, Ya);
Ha[Pa] = Oa(Pa, Ra);
pa.presas++;
});
}
Aa.forEach(function (Va) { pa.ajustes.push(Va); });
var Sa = ya.concat(Object.keys(Ia).filter(function (Va) { return !wa[Va]; }));
var Ta = m();
Sa.forEach(function (Va) {
var Wa = Ia[Va], Xa = wa[Va] || sa[Va], Ya = wa[Va] ? I(wa[Va]) : ta[Va];
if (Ya) pa.linhas[Va] = { a: (Wa && Wa.a) || Ya.a, b: (Wa && Wa.b) || Ya.b, k: Ya.k, h: Ya.h };
if (!wa[Va]) pa.acompanharam.push(Va);
if (!Wa) { pa.caixas[Va] = Xa; return; }
if (oa.previa && Ya && Ya.k === "barra") { pa.caixas[Va] = Xa; return; }
var Za = _(Xa, Ya, Wa, Ta, qa);
if (!Za) {
Ma(Va, Wa.a ? "a" : "b", "não foi possível refazer a peça com a ponta nova");
var _a = pa.acompanharam.indexOf(Va); if (_a >= 0) pa.acompanharam.splice(_a, 1);
delete pa.linhas[Va];
return;
}
Za.forEach(function ($a) { pa.ajustes.push($a.op); });
pa.caixas[Va] = Za.length ? Za[Za.length - 1].caixa : Xa;
});
$(pa, ma, ra, wa, za, ya, va);
aa(pa, ma, sa, wa, Ia, va);
if (!oa.previa) ba(pa, ra, wa, za, Ia, va, oa);
if (pa.ajustes.length) {
var Ua = typeof oa.novoId === "function" ? oa.novoId("l") : "l" + Date.now().toString(36);
if (na.op === "lote") pa.op = { op: "lote", id: na.id || Ua, origem: na.origem || "vinculos", pedido: ((na.pedido || "Elevar") + " (com os vínculos)").slice(0, 300), ops: na.ops.concat(pa.ajustes) };
else pa.op = { op: "lote", id: Ua, origem: "vinculos", pedido: "Mover com os vínculos", ops: [na].concat(pa.ajustes) };
}
return da(pa);
}
function _(ma, na, oa, pa, qa) {
var ra = [], sa = ma;
if (!na) return null;
if (na.k === "parede" || na.k === "vigaE") {
["a", "b"].forEach(function (wa) {
if (!oa[wa] || !sa) return;
var xa = qa.esticarCaixa(sa, wa, { x: oa[wa][0], z: oa[wa][2] }); if (!xa) { sa = null; return; }
xa.id = ma.id; sa = xa;
ra.push({ op: { op: "esticar", id: ma.id, ponta: wa, x: v(oa[wa][0]), z: v(oa[wa][2]) }, caixa: xa });
});
return sa ? ra : null;
}
if (na.k === "barra") {
if (!pa || typeof pa.editar !== "function") return null;
var ta = oa.a || na.a, ua = oa.b || na.b, va = pa.editar(sa, { a: [w(ta[0]), w(ta[1]), w(ta[2])], b: [w(ua[0]), w(ua[1]), w(ua[2])] });
if (!va || va.erro || !va.caixa) return null;
va.caixa.id = ma.id;
return [{ op: { op: "metalAjustar", id: ma.id, caixa: va.caixa }, caixa: va.caixa }];
}
return null;
}
function $(ma, na, oa, pa, qa, ra, sa) {
var ta = o(), ua = t(na && na.fundacoes); if (!ta || !ta.fundacaoSob || !ua.length) return;
var va = oa.lista.filter(M), wa = {};
ra.forEach(function (xa) {
var ya = oa.pecas[xa], za = ma.linhas[xa]; if (!ya || !M(ya) || !za) return;
var Aa = ya.a[1] <= ya.b[1] ? ya.a : ya.b, Ba = ya.a[1] <= ya.b[1] ? za.a : za.b;
var Ca = y(Ba, Aa); if (Math.abs(Ca[0]) + Math.abs(Ca[2]) < 1e-4) return;
var Da = null; try { Da = ta.fundacaoSob(Aa, ua); } catch (Ja) { Da = null; }
if (!Da || !Da.ok || !Da.fundacao) return;
var Ea = Da.fundacao.id, Fa = ua.filter(function (Ja) { return String(Ja.id) === Ea; })[0]; if (!Fa) return;
if (wa[Ea]) return;
var Ga = (Da.fundacao.rotulo || "A fundação") + " " + Ea;
var Ha = va.filter(function (Ja) {
if (Ja.id === xa) return false;
var Ka = Ja.a[1] <= Ja.b[1] ? Ja.a : Ja.b, La = null; try { La = ta.fundacaoSob(Ka, [Fa]); } catch (Na) { La = null; }
if (!La || !La.ok) return false;
var Ma = qa[Ja.id]; return !(Ma && Math.abs(Ma[0] - Ca[0]) < 1e-4 && Math.abs(Ma[2] - Ca[2]) < 1e-4);
});
if ((Fa.tipoFundacao === "sapata" || Fa.tipoFundacao === "bloco") && !Ha.length) {
wa[Ea] = 1;
ma.ajustes.push({ op: "mover", id: Fa.id, dx: w(Ca[0]), dz: w(Ca[2]) });
ma.fundacoes.push(Ea);
return;
}
var Ia = null; try { Ia = ta.fundacaoSob(Ba, [Fa]); } catch (Ja) { Ia = null; }
if (Ia && Ia.ok) return;
ma.avisos.push(Ga + " ficou onde estava (" + (Ha.length ? "ela apoia também " + Ha.map(function (Ja) { return sa(Ja.el); }).join(", ") : "radier e baldrame não andam com o pilar") + "), e a base de " + sa(oa.porId[xa]) + " saiu de cima dela — confira a fundação.");
});
}
function aa(ma, na, oa, pa, qa, ra) {
var sa = p(); if (!sa) return;
t(na && na.familias).forEach(function (ta) {
if (!ta || !ta.host) return;
var ua = String(ta.host.id); if (!qa[ua]) return;
var va = oa[ua], wa = ma.caixas[ua]; if (!va || !wa || wa.tipo !== "parede") return;
var xa = sa.posicaoHospedada(pa[ua] || va, r(ta.host.t, 0)), ya = sa.tNaParede(wa, xa);
var za = r(ta.inst && ta.inst.largura, r(ta.largura, 0));
if (Math.abs(ya) + za / 2 > r(wa.comprimento, 0) / 2 + 1e-3) ma.avisos.push((ta.nome || "A porta/janela") + " ficou fora de " + ra(va).replace(/^A /, "a ") + " (a parede encurtou) — confira o vão.");
});
}
function ba(ma, na, oa, pa, qa, ra, sa) {
var ta = n(), ua = na.metalLig || {}, va = Object.keys(ua); if (!va.length) return;
var wa = {}; Object.keys(ma.linhas).forEach(function (za) { wa[za] = 1; });
var xa = [], ya = na.porId;
va.forEach(function (za) {
var Aa = ua[za], Ba = Object.keys(Aa.membros); if (!Aa.c) return;
if (!Ba.some(function (Ia) { return wa[Ia]; })) return;
if (Aa.pecas.some(function (Ia) { return oa[Ia]; })) return;
var Ca = [], Da = [], Ea = true;
Ba.forEach(function (Ia) {
var Ja = na.pecas[Ia]; if (!Ja) return;
var Ka = ma.linhas[Ia];
var La = E(Aa.c, Ja.a) <= h ? "a" : null, Ma = E(Aa.c, Ja.b) <= h ? "b" : null;
var Na = La && Ma ? (E(Aa.c, Ja.a) <= E(Aa.c, Ja.b) ? "a" : "b") : (La || Ma);
if (!Ka) { Da.push({ p: Ja, ponta: Na }); return; }
if (pa[Ia] && !(qa[Ia] && Na && qa[Ia][Na])) { Ca.push(pa[Ia]); return; }
if (Na) Ca.push(y(Ka[Na], Ja[Na]));
else if (pa[Ia]) Ca.push(pa[Ia]);
else Ca.push([0, 0, 0]);
});
if (!Ca.length) return;
var Fa = Ca[0];
Ca.forEach(function (Ia) { if (E(Ia, Fa) > i) Ea = false; });
Da.forEach(function (Ia) {
var Ja = C(y(Fa, z(Ia.p.u, A(Fa, Ia.p.u))));
if (Ja > i || (Ia.ponta && C(Fa) > i)) Ea = false;
});
var Ga = "A ligação " + za + (Aa.info.length && ya[Aa.info[0]] && ya[Aa.info[0]].ligInfo && ya[Aa.info[0]].ligInfo.nome ? " (" + ya[Aa.info[0]].ligInfo.nome + ")" : "");
var Ha = C(Fa) > 1e-4;
if (Ha && !(Ea && Math.abs(Fa[1]) <= 1e-3)) {
ma.avisos.push(Ga + " não acompanhou (" + (Ea ? "o nó subiu ou desceu" : "os membros não andam juntos") + "): refaça a ligação (Metálica › Ligação).");
} else {
if (Ha && Aa.pecas.length) { ma.ajustes.push({ op: "transformar", ids: Aa.pecas.slice(), T: { tipo: "mover", dx: w(Fa[0]), dz: w(Fa[2]) }, copia: false }); ma.ligacoes.push(za); }
if (ta && ta.membro) Ba.forEach(function (Ia) {
var Ja = ya[Ia], Ka = ma.caixas[Ia] || Ja; if (!Ja || !Ka || Ka === Ja) return;
var La = t(Ja.metalFuros).filter(function (Ra) { return String(Ra.lig) === za; }); if (!La.length) return;
var Ma = null, Na = null; try { Ma = ta.membro(Ja); Na = ta.membro(Ka); } catch (Ra) { Ma = Na = null; }
if (!Ma || !Na) return;
var Oa = A(y(Na.Pref, Ma.Pref), Ma.X), Pa = A(Fa, Ma.X), Qa = Pa - Oa;
if (Math.abs(Qa) < 1e-5) return;
ma.ajustes.push({ op: "metalFuros", id: Ja.id, lig: za, furos: La.map(function (Ra) { var Sa = u(Ra); Sa.x = w(r(Ra.x, 0) + Qa); delete Sa.lig; return Sa; }) });
});
}
Aa.info.forEach(function (Ia) { if (xa.indexOf(Ia) < 0) xa.push(Ia); });
});
if (xa.length) {
ma.ajustes.push({ op: "vinculoDesatualizar", ids: xa, motivo: "um membro mudou de lugar ou de comprimento (vínculos)", em: sa.em || new Date().toISOString() });
ma.avisos.push(xa.length + " ligação(ões) dimensionada(s) ficou(aram) DESATUALIZADA(S) — recalcule a estrutura e refaça a ligação.");
}
}
function ca(ma) {
if (!ma) return "A peça";
if (ma.tipo === "metal" && ma.metal) { var na = n(); try { return na ? na.nome(ma) : "A barra"; } catch (pa) { return "A barra"; } }
var oa = { parede: "A parede", viga: "A viga", pilar: "O pilar", laje: "A laje" }[ma.tipo] || "A peça";
return oa + (ma.marca ? " " + ma.marca : (ma.nome ? " " + ma.nome : ""));
}
function da(ma) {
var na = ma.acompanharam.length + ma.fundacoes.length;
var oa = ma.empilhadas && ma.empilhadas.length ? ma.empilhadas.length + (ma.empilhadas.length === 1 ? " parede empilhada junto" : " paredes empilhadas juntas") : "";
ma.resumo = na === 0 ? (ma.avisos.length ? "Nenhuma peça acompanhou" : "") : (na === 1 ? "1 peça acompanhou" : na + " peças acompanharam");
if (oa) ma.resumo += (ma.resumo ? " · " : "") + oa;
if (ma.presas) ma.resumo += (ma.resumo ? " · " : "") + ma.presas + (ma.presas === 1 ? " ponta presa no canto (Alt: solta)" : " pontas presas nos cantos (Alt: solta)");
if (ma.avisos.length) ma.resumo += (ma.resumo ? " · " : "") + ma.avisos.length + (ma.avisos.length === 1 ? " aviso" : " avisos");
return ma;
}
function ea(ma, na) {
var oa = [], pa = !!(na && na.paredes);
function qa(ua) { return Math.round(r(ua, 0) * 1000); }
t(ma && ma.caixas).forEach(function (ua) {
var va = I(ua); if (!va || (va.dim !== 3 && !(pa && va.k === "parede"))) return;
oa.push(va.id + ":" + [va.a, va.b].map(function (wa) { return wa.map(qa).join(","); }).join(";") + (va.k === "parede" ? ":" + [va.h, va.y0, va.y1].map(qa).join(",") : ""));
});
if (pa) t(ma && ma.familias).forEach(function (ua) { if (ua && ua.host) oa.push("V" + ua.id + ":" + ua.host.id + "," + qa(ua.host.t) + "," + String(ua.tipoId || "")); });
t(ma && ma.fundacoes).forEach(function (ua) {
if (!ua || ua.id == null) return;
oa.push("F" + ua.id + ":" + [ua.x, ua.z, ua.x1, ua.z1, ua.cotaTopo, ua.cotaFundo, ua.largura, ua.comprimento, ua.giro].map(function (va) { return va == null ? "" : Math.round(Number(va) * 1000); }).join(","));
});
oa.sort();
var ra = oa.join("|"), sa = 5381;
for (var ta = 0; ta < ra.length; ta++) sa = ((sa << 5) + sa + ra.charCodeAt(ta)) | 0;
return oa.length + ":" + (sa >>> 0).toString(36);
}
function fa(ma, na) {
if (!ma || !na || !na.caixas) return false;
if (ma.op === "vinculoPonta") {
var oa = na.caixas[ma.id]; if (!oa || (ma.ponta !== "a" && ma.ponta !== "b")) return false;
var pa = oa.vinculoSolto && typeof oa.vinculoSolto === "object" ? u(oa.vinculoSolto) : {};
if (ma.solto) pa[ma.ponta] = true; else delete pa[ma.ponta];
if (Object.keys(pa).length) oa.vinculoSolto = pa; else delete oa.vinculoSolto;
return true;
}
if (ma.op === "vinculoDesatualizar") {
var qa = 0;
t(ma.ids).forEach(function (ra) { var sa = na.caixas[ra]; if (!sa) return; sa.desatualizado = { motivo: String(ma.motivo || "o modelo mudou"), em: String(ma.em || "") }; qa++; });
return qa > 0;
}
return false;
}
function ga(ma) {
if (!ma || (ma.op !== "vinculoPonta" && ma.op !== "vinculoDesatualizar")) return undefined;
var na = p(); return !!(na && na.opVinculoValida && na.opVinculoValida(ma));
}
function ha(ma, na, oa, pa) {
var qa = t(ma && ma.caixas).filter(function (ra) { return ra && String(ra.id) === String(na); })[0];
if (!qa || !I(qa)) return { erro: "Desligar união: clique numa parede ou barra criada no OrçaPRO." };
if (oa !== "a" && oa !== "b") return { erro: "Ponta inválida." };
if (K(qa, oa) === !!pa) return { erro: pa ? "Essa ponta já está desligada." : "Essa ponta já está ligada." };
return { op: { op: "vinculoPonta", id: qa.id, ponta: oa, solto: !!pa } };
}
function ia(ma, na) {
var oa = [];
(ma && ma.L || []).forEach(function (pa) { if (pa.a === String(na)) oa.push({ id: pa.b, ponta: pa.kb, tipo: pa.tipo }); });
return oa;
}
function ja(ma) {
if (!ma || typeof ma.estender !== "function") return false;
ma.estender({ nome: "vinculos", aplicar: fa, valida: ga });
return true;
}
var ka = {
TOL_L: b, TOL_B: d, SEN_MIN: e, RECUO_DIAG: f,
pecaDe: I, ligacoes: function (ma) {
var na = Array.isArray(ma) ? ma : t(ma && ma.caixas).map(I).filter(Boolean);
return Q(na);
},
pilhaDe: W, TOL_PILHA: V,
preparar: X, propagar: Z, novaPonta: T, interLinhas: P, presasEm: ia,
assinatura: ea, ligacoesDesenhadas: Y,
aplicarOp: fa, validaOp: ga, opPonta: ha, solto: K, registrar: ja
};
var la = j("BimEdit", "./bimedit.js"); if (la) ja(la);
a.BimVinculos = ka;
if (typeof module !== "undefined" && module.exports) module.exports = ka;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
