/*RA:008bb7884a8b44d82cda1eb4af170cc5:755a4f3e92027c0a4325de9fff4625c8*/
(function (a) {
"use strict";
function b(ia, ja) {
if (a[ia]) return a[ia];
if (typeof require === "function") { try { return require(ja); } catch (ka) {} }
return null;
}
function c() { return b("BimMetal", "./metalpeca.js"); }
function d() { return b("BimMetalNorma", "./metalnorma.js"); }
function e() { return b("PerfisAco", "./perfisaco.js"); }
function f(ia, ja) { if (ia == null || ia === "") return ja; var ka = Number(ia); return isFinite(ka) ? ka : ja; }
function g(ia) { return Array.isArray(ia) ? ia : []; }
function h(ia) { return Math.round(ia * 10) / 10; }
function i(ia) { return Math.round(ia * 1e6) / 1e6; }
function j(ia) { return Math.ceil(ia / 5 - 1e-9) * 5; }
function k(ia) { return Math.floor(ia / 5 + 1e-9) * 5; }
function l(ia) { return ia == null ? ia : JSON.parse(JSON.stringify(ia)); }
function m() { return c().vet; }
function n(ia) {
ia = ia || {};
var ja = d(), ka = ja.parafuso(ia.parafuso || "M20") || ja.parafuso("M20"), la = ja.partida(ka.d, "laminada");
return { pf: ka, db: ka.d, id: ka.id, classe: ia.classe || (ka.sistema === "POL" ? "A325" : "8.8"), furo: ia.furo || "padrao",
eP: f(ia.borda, la.borda) / 1000,
eS: f(ia.bordaPonta, j(ja.bordaMin(ka.d, "serra").e)) / 1000,
passo: f(ia.passo, la.passo) / 1000 };
}
function o(ia, ja) { var ka = d().furo(ia.db, ja || ia.furo); return ka ? ka.d / 1000 : ia.db / 1000 + 0.0015; }
function p(ia, ja, ka, la) { var ma = m().sub(la, ia); return [m().dot(ma, ja), m().dot(ma, ka)]; }
function q(ia, ja) { var ka = []; for (var la = 0; la < 8; la++) { var ma = Math.PI / 8 + la * Math.PI / 4; ka.push([ia[0] + ja / Math.cos(Math.PI / 8) * Math.cos(ma), ia[1] + ja / Math.cos(Math.PI / 8) * Math.sin(ma)]); } return ka; }
function r(ia) {
var ja = ia.map(function (pa) { return [i(pa[0]), i(pa[1])]; }).sort(function (pa, qa) { return pa[0] - qa[0] || pa[1] - qa[1]; });
if (ja.length < 3) return ja;
function ka(pa, qa, ra) { return (qa[0] - pa[0]) * (ra[1] - pa[1]) - (qa[1] - pa[1]) * (ra[0] - pa[0]); }
var la = [], ma = [];
ja.forEach(function (pa) { while (la.length >= 2 && ka(la[la.length - 2], la[la.length - 1], pa) <= 1e-12) la.pop(); la.push(pa); });
for (var na = ja.length - 1; na >= 0; na--) { var oa = ja[na]; while (ma.length >= 2 && ka(ma[ma.length - 2], ma[ma.length - 1], oa) <= 1e-12) ma.pop(); ma.push(oa); }
ma.pop(); la.pop();
return la.concat(ma);
}
function s(ia, ja, ka) { var la = m().sub(ia, ja), ma = m().dot(la, ka); return m().len(m().sub(la, m().mul(ka, ma))); }
function t(ia) {
var ja = ia.xOff, ka = ia.xOff + ia.L;
return [{ qual: "ini", x: ja, P: c().membroPonto(ia, ja, 0, 0), sai: m().mul(ia.X, -1) }, { qual: "fim", x: ka, P: c().membroPonto(ia, ka, 0, 0), sai: ia.X }];
}
function u(ia, ja) {
var ka = t(ia);
var la = ka.map(function (oa) { return ja.X ? s(oa.P, ja.Pref, ja.X) : m().len(m().sub(oa.P, ja)); });
if (ja.X && Math.abs(la[0] - la[1]) < 1e-4) {
var ma = f(ja.xOff, 0), na = m().add(ja.Pref, m().mul(ja.X, ma));
la = ka.map(function (oa) { var pa = Math.max(0, Math.min(ja.L, m().dot(m().sub(oa.P, na), ja.X))); return m().len(m().sub(oa.P, m().add(na, m().mul(ja.X, pa)))); });
}
return la[0] <= la[1] ? ka[0] : ka[1];
}
function v(ia, ja, ka) {
if (Math.abs(ka) < 0.0005) return null;
var la = ia.caixa;
if (ia.origem === "arq" && la.tipo === "viga") {
var ma = ja === "fim" ? "extFim" : "extIni", na = { estrut: {} };
na.estrut[ma] = i(f(la[ma], 0) + ka);
var oa = l(la); oa[ma] = na.estrut[ma];
return w({ op: "ajustar", id: la.id, campos: na }, oa);
}
if (ia.origem === "metal") {
var pa = la.metal, qa = c().quadro(la), ra = ja === "ini" ? m().sub(qa.O, m().mul(qa.X, ka)) : qa.O;
var sa = c().perfil({ origem: ra, ex: qa.X, ey: qa.Y, perfil: pa.perfil, L: pa.L + ka, cortes: pa.cortes, furos: g(pa.furos), xRef: f(pa.xRef, 0) - (ja === "ini" ? ka : 0),
papel: pa.papel, aco: pa.aco, lig: pa.lig, soldadaEm: pa.soldadaEm, nome: pa.nome, ifc: la.ifc, solda: pa.solda });
if (sa.erro) return null;
["marca", "metalFuros"].forEach(function (va) { if (la[va] != null) sa[va] = l(la[va]); });
var ta = b("MetalCriar", "./metalcriar.js");
if (pa.cria && pa.cria.recuo && ta && ta.reancorar) { var ua = ta.reancorar(la, sa, ja, ka); if (ua) { sa.metal.cria = ua; if (pa.calc) sa.metal.calc = l(pa.calc); } }
sa.id = la.id;
return w({ op: "criar", id: la.id, caixa: sa }, sa);
}
return null;
}
function w(ia, ja) { try { Object.defineProperty(ia, "_apos", { value: ja, enumerable: false }); } catch (ka) {} return ia; }
function x(ia, ja, ka) {
ia.ajustes.push(ka);
var la = ka._apos ? c().membro(ka._apos) : null; if (!la) return ja;
la.id = ja.id;
for (var ma = 0; ma < ia.membros.length; ma++) if (ia.membros[ma] === ja) ia.membros[ma] = la;
return la;
}
function y(ia, ja, ka, la) {
ja.forEach(function (ma) {
if (!ma) return;
ia.forEach(function (na) {
c().furosDoEixo(ma, na.P, na.D, 0, na.aperto).forEach(function (oa) {
var pa = d().furo(ka.db, na.furo || ka.furo);
(la.furos[ma.id] = la.furos[ma.id] || []).push({ face: oa.face, x: oa.x, y: oa.y, db: ka.db, d: pa.d, l: pa.l, tipo: pa.tipo });
});
});
});
}
function z(ia, ja, ka) {
return ia.map(function (la) {
var ma = { origem: la.P, eixo: la.D, aperto: la.aperto, id: ja.id, classe: ja.classe, arrPorca: 1, lig: ka };
if (la.chumbador) { ma.chumbador = la.chumbador; ma.porcaNivel = la.porcaNivel !== false; }
return c().parafuso(ma);
}).filter(function (la) { return !la.erro; });
}
function A(ia, ja) {
var ka = ia.metal, la = c().pol.uv(ka.contorno).map(function (ma) { return [ma[0] * 1000, ma[1] * 1000]; });
return d().conferir({ nome: ka.papel, contorno: la, t: ka.t * 1000, borda: ja || ka.borda || "laminada", ignorarMaxEsp: ka.papel === "Placa de base",
furos: g(ka.furos).map(function (ma, na) { return { id: na + 1, x: ma.u * 1000, y: ma.v * 1000, db: ma.db }; }) });
}
function B(ia, ja, ka) {
var la = {}, ma = [], na = c().faces(ia.perfil);
g(ja).forEach(function (oa) { (la[oa.face] = la[oa.face] || []).push(oa); });
Object.keys(la).forEach(function (oa) {
var pa = na.filter(function (wa) { return wa.face === oa; })[0]; if (!pa) return;
var qa = la[oa].map(function (wa, xa) { return { id: oa + (xa + 1), x: wa.x * 1000, y: wa.y * 1000, db: wa.db }; });
var ra = ia.xOff * 1000, sa = (ia.xOff + ia.L) * 1000, ta = 1e6;
var ua = d().conferir({ nome: ka + " (face " + oa + ")", contorno: [[ra, -ta], [sa, -ta], [sa, ta], [ra, ta]], t: pa.t * 1000, borda: "serra", furos: qa, ignorarMaxBorda: true, ignorarMaxEsp: true });
ma = ma.concat(ua.avisos);
if (pa.n === "b" || ia.perfil.forma === "L") {
var va = d().conferir({ nome: ka + " (face " + oa + ", borda da aba)", contorno: [[-ta, 0], [ta, 0], [ta, pa.larg * 1000], [-ta, pa.larg * 1000]], t: pa.t * 1000, borda: "laminada",
furos: qa, ignorarMaxBorda: true, ignorarMaxEsp: true });
ma = ma.concat(va.avisos.filter(function (wa) { return wa.tipo !== "espMin" && wa.tipo !== "espPref"; }));
}
});
return ma;
}
function C(ia, ja) {
ia.pecas.forEach(function (ka) { if (ka.metal && ka.metal.kind === "chapa") ia.conferencia.push({ peca: ka.metal.papel, avisos: A(ka).avisos }); });
ia.membros.forEach(function (ka) {
if (!ka || !ia.furos[ka.id]) return;
var la = (ka.caixa.tipo === "metal" ? c().nome(ka.caixa) : (ka.caixa.tipo === "pilar" ? "Pilar " : "Viga ") + ka.id);
var ma = c().furosDe(ka.caixa).filter(function (na) { return na.lig !== ia.lig; }).concat(ia.furos[ka.id]);
ia.conferencia.push({ peca: la, avisos: B(ka, ma, la) });
});
ia.conferencia.forEach(function (ka) { ka.avisos.forEach(function (la) { ia.avisos.push(la.texto + " — NBR 8800 " + la.item); }); });
ia.ok = true;
delete ia.membros;
return ia;
}
function D(ia, ja, ka) {
return { ok: false, tipo: ia, lig: String(ja && ja.lig || ("lig-" + ia)), pecas: [], parafusos: [], furos: {}, ajustes: [], conferencia: [], avisos: [], soldas: [], membros: g(ka).slice() };
}
function E(ia) { return { ok: false, motivo: ia }; }
function F(ia, ja, ka, la) { return { tipo: "filete", perna: ia, lados: ja || "ambos", comprimento: i(ka || 0), campo: !!la }; }
function G(ia, ja) { return Math.max(d().soldaMin(Math.min(ia, ja) * 1000).perna, 5); }
function H(ia, ja) {
ja = ja || {};
var ka = c().membro(ia); if (!ka || ia.tipo === "viga") return E("Selecione um PILAR de aço (perfil).");
var la = n({ parafuso: ja.parafuso || "3/4\"", classe: ja.classe || "F1554-36", borda: ja.borda, furo: ja.furo || "alargado" });
var ma = D("placaBase", ja, [ka]);
var na = ka.s, oa = 0.075, pa = f(ja.B, Math.ceil((na.larg + 2 * oa) * 100 - 1e-9) / 100), qa = f(ja.N, Math.ceil((na.alt + 2 * oa) * 100 - 1e-9) / 100), ra = f(ja.t, 0.025);
var sa = ja.borda != null ? la.eP : Math.max(la.eP, j(d().bordaMin(la.db, "laminada").e) / 1000);
var ta = Math.round(f(ja.nChumb, 4)) === 6, ua = Math.round(f(ja.porLado, 2));
var va = ka.P0, wa = m().add(m().add(va, m().mul(ka.A, -pa / 2)), m().mul(ka.B, -qa / 2));
var xa = [[sa, sa], [pa - sa, sa], [pa - sa, qa - sa], [sa, qa - sa]];
if (ua > 2) {
xa = [];
[sa, qa - sa].forEach(function (Fa) { for (var Ga = 0; Ga < ua; Ga++) xa.push([sa + Ga * (pa - 2 * sa) / (ua - 1), Fa]); });
} else if (ta) xa.push([sa, qa / 2], [pa - sa, qa / 2]);
var ya = d().furo(la.db, la.furo);
var za = c().chapa({ origem: wa, ex: ka.A, ey: ka.B, t: ra, ret: { L: pa, B: qa }, papel: "Placa de base", aco: ja.aco || "ASTM A36", lig: ma.lig, soldadaEm: ia.id,
solda: F(G(ra, Math.min(f(ka.perfil.tf, ra), f(ka.perfil.tw, ra))), "contorno", 2 * (na.larg + na.alt), false),
furos: xa.map(function (Fa, Ga) { return { u: Fa[0], v: Fa[1], db: la.db, tipo: la.furo, id: "C" + (Ga + 1) }; }) });
if (za.erro) return E(za.erro);
ma.pecas.push(za);
var Aa = m().mul(ka.X, -1), Ba = f(ja.ancoragem, 0.4) + f(ja.graute, 0.025);
var Ca = xa.map(function (Fa) { return { P: m().add(m().add(wa, m().mul(ka.A, Fa[0])), m().mul(ka.B, Fa[1])), D: Aa, aperto: ra, chumbador: { ancoragem: Ba }, furo: la.furo }; });
ma.parafusos = z(Ca, la, ma.lig);
var Da = la.pf, Ea = Da.arr.d2 / 2000 + 0.005;
xa.forEach(function (Fa, Ga) {
var Ha = Math.max(0, Math.abs(Fa[0] - pa / 2) - na.larg / 2), Ia = Math.max(0, Math.abs(Fa[1] - qa / 2) - na.alt / 2), Ja = Math.sqrt(Ha * Ha + Ia * Ia);
if (Ja < Ea) ma.avisos.push("Chumbador C" + (Ga + 1) + ": a " + h(Ja * 1000) + " mm da seção do pilar — a arruela (Ø" + Da.arr.d2 + " mm) não cabe; aumente a placa");
});
ma.resumo = "Placa de base " + Math.round(pa * 1000) + " × " + Math.round(qa * 1000) + " × " + h(ra * 1000) + " mm, " + xa.length + " chumbadores " + Da.id + " (furo " + (ya.tipo === "alargado" ? "alargado " : "") + "Ø" + ya.d + " mm), solda de filete em volta do pilar";
return C(ma, la);
}
function I(ia, ja) {
ja = ja || {};
var ka = g(ia).map(function (Ma) { return c().membro(Ma); });
if (ka.length < 2 || ka.some(function (Ma) { return !Ma || Math.abs(Ma.X[1]) < 0.999; })) return E("Placa da coluna: selecione os montantes VERTICAIS da coluna (2 ou mais).");
var la = Math.min.apply(null, ka.map(function (Ma) { return Math.min(Ma.P0[1], Ma.P0[1] + Ma.X[1] * Ma.L); }));
if (ka.some(function (Ma) { return Math.abs(Math.min(Ma.P0[1], Ma.P0[1] + Ma.X[1] * Ma.L) - la) > 1e-4; })) return E("Placa da coluna: os montantes não nascem na mesma cota.");
var ma = n({ parafuso: ja.parafuso || "3/4\"", classe: ja.classe || "F1554-36", borda: ja.borda, furo: ja.furo || "alargado" });
var na = D("placaBase", ja, ka), oa = f(ja.t, 0.025), pa = f(ja.bal, 0.075);
var qa = ja.borda != null ? ma.eP : Math.max(ma.eP, j(d().bordaMin(ma.db, "laminada").e) / 1000);
var ra = ma.pf.arr.d2 / 2000 + 0.005;
var sa = ka.map(function (Ma) { var Na = Ma.X[1] > 0 ? Ma.P0 : m().add(Ma.P0, m().mul(Ma.X, Ma.L)); return { x: Na[0], z: Na[2], hx: Math.abs(Ma.A[0]) * Ma.s.larg / 2 + Math.abs(Ma.B[0]) * Ma.s.alt / 2, hz: Math.abs(Ma.A[2]) * Ma.s.larg / 2 + Math.abs(Ma.B[2]) * Ma.s.alt / 2 }; });
var ta = sa.reduce(function (Ma, Na) { return Ma + Na.x; }, 0) / sa.length, ua = sa.reduce(function (Ma, Na) { return Ma + Na.z; }, 0) / sa.length;
var va = sa.map(function (Ma) {
var Na = Ma.x - ta, Oa = Ma.z - ua, Pa = Math.sqrt(Na * Na + Oa * Oa); if (Pa < 1e-9) { Na = 1; Oa = 0; Pa = 1; }
Na /= Pa; Oa /= Pa;
var Qa = Math.abs(Na) * Ma.hx + Math.abs(Oa) * Ma.hz;
var Ra = Qa;
return [Ma.x + Na * (Ra + ra), Ma.z + Oa * (Ra + ra)];
});
var wa = [], xa = []; sa.forEach(function (Ma) { wa.push(Ma.x - Ma.hx - pa, Ma.x + Ma.hx + pa); xa.push(Ma.z - Ma.hz - pa, Ma.z + Ma.hz + pa); });
va.forEach(function (Ma) { wa.push(Ma[0] - qa, Ma[0] + qa); xa.push(Ma[1] - qa, Ma[1] + qa); });
var ya = Math.min.apply(null, wa), za = Math.max.apply(null, wa), Aa = Math.min.apply(null, xa), Ba = Math.max.apply(null, xa);
var Ca = Math.ceil((za - ya) * 100 - 1e-9) / 100, Da = Math.ceil((Ba - Aa) * 100 - 1e-9) / 100;
ya = (ya + za) / 2 - Ca / 2; Aa = (Aa + Ba) / 2 - Da / 2;
var Ea = [1, 0, 0], Fa = [0, 0, 1], Ga = [ya, la, Aa];
var Ha = va.map(function (Ma) { return [Ma[0] - ya, Ma[1] - Aa]; });
var Ia = ka.reduce(function (Ma, Na) { return Ma + 2 * (Na.s.larg + Na.s.alt); }, 0);
var Ja = c().chapa({ origem: Ga, ex: Ea, ey: Fa, t: oa, ret: { L: Ca, B: Da }, papel: "Placa de base", aco: ja.aco || "ASTM A36", lig: na.lig, soldadaEm: ia[0].id,
solda: F(G(oa, Math.min.apply(null, ka.map(function (Ma) { return Math.min(f(Ma.perfil.tf, oa), f(Ma.perfil.tw, oa), f(Ma.perfil.t, oa), f(Ma.perfil.e, oa)); }))), "contorno", Ia, false),
furos: Ha.map(function (Ma, Na) { return { u: Ma[0], v: Ma[1], db: ma.db, tipo: ma.furo, id: "C" + (Na + 1) }; }) });
if (Ja.erro) return E(Ja.erro);
na.pecas.push(Ja);
var Ka = f(ja.ancoragem, 0.4) + f(ja.graute, 0.025), La = d().furo(ma.db, ma.furo);
na.parafusos = z(Ha.map(function (Ma) { return { P: [Ga[0] + Ma[0], Ga[1], Ga[2] + Ma[1]], D: [0, -1, 0], aperto: oa, chumbador: { ancoragem: Ka }, furo: ma.furo }; }), ma, na.lig);
na.nMontantes = ka.length;
na.resumo = "Placa de base da coluna " + Math.round(Ca * 1000) + " × " + Math.round(Da * 1000) + " × " + h(oa * 1000) + " mm sob " + ka.length + " montantes, " + Ha.length + " chumbadores " + ma.pf.id + " (um por montante; furo " + (La.tipo === "alargado" ? "alargado " : "") + "Ø" + La.d + " mm)";
return C(na, ma);
}
function J(ia, ja, ka) {
ka = ka || {};
var la = c().membro(ia), ma = c().membro(ja); if (!la || !ma) return E("Selecione a VIGA e o PILAR (ou a outra viga) — perfis de aço.");
if (ia.id === ja.id) return E("A viga e o apoio são a mesma peça.");
var na = n(ka), oa = D("chapaExtremidade", ka, [la, ma]);
var pa = f(ka.t, 0.016), qa = la.s, ra = la.perfil;
var sa = u(la, ma), ta = sa.sai;
var ua = ja.tipo === "pilar" || ja.ifc === "IFCCOLUMN";
var va = u(ma, sa.P), wa = m().len(m().sub(va.P, sa.P)) < Math.max(qa.alt, ma.s.alt) / 2 + 0.05;
var xa = (!ua || !!ka.emenda) && wa;
var ya = f(la.cortes[sa.qual === "fim" ? "almaFim" : "almaIni"], 0) * Math.PI / 180, za = m().unit(m().add(la.B, m().mul(la.X, Math.tan(ya))));
var Aa = m().unit(m().cross(la.A, za)); if (m().dot(Aa, ta) < 0) Aa = m().mul(Aa, -1);
var Ba = sa.P, Ca = pa, Da = 0;
if (!xa) {
var Ea = Math.abs(m().dot(Aa, ma.B)), Fa = Math.abs(m().dot(Aa, ma.A)), Ga = Ea >= Fa ? "b" : "a";
var Ha = Ga === "b" ? ma.B : ma.A, Ia = m().dot(Ha, Aa) < 0 ? 1 : -1;
var Ja = c().faces(ma.perfil).filter(function (Bb) { return Bb.n === Ga; }), Ka = null;
Ja.forEach(function (Bb) { if (!Ka || Ia * Bb.meio > Ia * Ka.meio) Ka = Bb; });
if (!Ka) return E("O apoio não tem face plana voltada para a viga.");
var La = Ka.meio + Ia * Ka.t / 2; Da = Ka.t;
if (Ga === "a" && Math.max(qa.larg, qa.alt) > (ma.s.alt - 2 * f(ma.perfil.tf, 0)) + 1e-6 && ma.perfil.forma === "I") oa.avisos.push("Ligação na ALMA do pilar: a chapa (" + Math.round(qa.alt * 1000) + " mm) não cabe entre as mesas — confira o detalhe");
var Ma = m().add(ma.Pref, m().mul(Ha, La)), Na = m().dot(m().sub(Ma, Ba), Ha) / m().dot(Aa, Ha);
if (ka.ajustar !== false) {
var Oa = v(la, sa.qual, Na - pa);
if (Oa) { x(oa, la, Oa); oa.avisos.push((la.origem === "arq" ? "Viga " : "Barra ") + ia.id + ": a ponta " + (Na - pa > 0 ? "estica " : "encurta ") + h(Math.abs(Na - pa) * 1000) + " mm para a chapa encostar no apoio"); }
Ba = m().add(Ba, m().mul(Aa, Na - pa));
}
Ca = pa + Da;
} else Ca = 2 * pa;
var Pa = f(ka.gage, j(Math.max(3 * na.db, 0.6 * qa.larg * 1000, f(ra.tw, 0) * 1000 + 2 * f(ra.r, 0) * 1000 + na.pf.arr.d2)) / 1000);
var Qa = f(ka.largura, Math.max(qa.larg, j((Pa + 2 * na.eP) * 1000) / 1000)), Ra = f(ka.ext, 0), Sa = (ka.altura != null ? f(ka.altura, qa.alt) : qa.alt + 2 * Ra) / Math.cos(ya);
var Ta, Ua; if (m().dot(m().cross(la.A, za), Aa) > 0) { Ta = la.A; Ua = za; } else { Ta = za; Ua = la.A; }
var Va = Ta === la.A ? Qa : Sa, Wa = Ta === la.A ? Sa : Qa;
var Xa = m().sub(m().sub(Ba, m().mul(Ta, Va / 2)), m().mul(Ua, Wa / 2));
var Ya = na.pf, Za = f(ra.tf, 0), _a = qa.alt;
var $a = Za + Math.max(0.035, Ya.arr.d2 / 2000 + 0.008), ab = ka.altura != null ? f(ka.altura, _a) - 2 * na.eP : _a - 2 * $a;
var bb = Math.round(f(ka.linhas, 0));
if (!(bb >= 1)) { bb = ab > 0 ? Math.max(2, Math.min(8, Math.floor(ab / na.passo + 1e-9) + 1)) : 1; }
var cb = [];
if (bb === 1 || ab <= 0) cb.push(0); else for (var db = 0; db < bb; db++) cb.push(ab / 2 - db * ab / (bb - 1));
if (bb > 1 && ab / (bb - 1) < 2.7 * na.db / 1000) oa.avisos.push("Linhas de parafusos a " + h(ab / (bb - 1) * 1000) + " mm — menos que 2,7 db; reduza o número de linhas");
if (Ra >= 2 * na.eP) { cb.unshift(_a / 2 + Ra - na.eP); cb.push(-(_a / 2 + Ra - na.eP)); }
if (Array.isArray(ka.zs) && ka.zs.length) cb = ka.zs.map(function (Bb) { return f(Bb, 0); });
var eb = [], fb = [];
cb.forEach(function (Bb) {
[-Pa / 2, Pa / 2].forEach(function (Cb) {
var Db = Bb / Math.cos(ya), Eb = m().add(m().add(Ba, m().mul(la.A, Cb)), m().mul(za, Db));
eb.push({ P: Eb, D: Aa, aperto: Ca });
fb.push(p(Xa, Ta, Ua, Eb));
});
});
var gb = G(pa, Math.min(Za || pa, f(ra.tw, pa)));
var hb = c().chapa({ origem: Xa, ex: Ta, ey: Ua, t: pa, ret: { L: Va, B: Wa }, papel: ka.papel || (xa ? "Chapa de topo" : "Chapa de extremidade"), aco: ka.aco || "ASTM A36", lig: oa.lig, soldadaEm: ia.id,
solda: ka.altura != null ? F(gb, "ambos", 2 * Sa, false) : F(gb, "contorno", 2 * (qa.larg + qa.alt), false), furos: fb.map(function (Bb) { return { u: Bb[0], v: Bb[1], db: na.db, tipo: na.furo }; }) });
if (hb.erro) return E(hb.erro);
oa.pecas.push(hb);
if (ka.nervura && !xa && f(ka.nervura.h, 0) > 0.01) {
var ib = f(ka.nervura.h, 0), jb = f(ka.nervura.L, ib * 1.732), kb = f(ka.nervura.t, 0.01), lb = Math.min(0.015, ib / 4);
(ka.nervura.ambas ? [1, -1] : [1]).forEach(function (Bb) {
var Cb = m().mul(Aa, -1), Db = m().mul(za, Bb), Eb = m().unit(m().cross(Cb, Db));
var Fb = m().add(Ba, m().mul(za, Bb * (qa.alt / 2) / Math.cos(ya))), Gb = m().sub(Fb, m().mul(Eb, kb / 2));
var Hb = c().chapa({ origem: Gb, ex: Cb, ey: Db, t: kb, contorno: [[lb, 0], [jb, 0], [0, ib], [0, lb]], papel: "Nervura da chapa de extremidade", aco: ka.aco || "ASTM A36", lig: oa.lig, soldadaEm: ia.id,
solda: { tipo: "topo", perna: h(kb * 1000), lados: "ambos", comprimento: i(jb + ib), campo: false } });
if (!Hb.erro) oa.pecas.push(Hb); else oa.avisos.push("Nervura: " + Hb.erro);
});
}
if (xa) {
var mb = u(ma, Ba), nb = f(ma.cortes[mb.qual === "fim" ? "almaFim" : "almaIni"], 0) * Math.PI / 180, ob = m().unit(m().add(ma.B, m().mul(ma.X, Math.tan(nb))));
var pb = m().mul(Aa, -1), qb = m().add(Ba, m().mul(Aa, 2 * pa));
var rb = m().dot(m().sub(mb.P, Ba), Aa) - 2 * pa;
if (Math.abs(m().dot(la.X, ma.X)) > 0.9999 && rb < -0.0005) oa.avisos.push("As duas chapas de topo ocupam " + h(2 * pa * 1000) + " mm entre as pontas: na fabricação, encurte " + h(-rb * 1000 / 2) + " mm em cada peça");
var sb, tb; if (m().dot(m().cross(ma.A, ob), pb) > 0) { sb = ma.A; tb = ob; } else { sb = ob; tb = ma.A; }
var ub = Qa, vb = (ma.s.alt + 2 * Ra) / Math.cos(nb), wb = sb === ma.A ? ub : vb, xb = sb === ma.A ? vb : ub;
var yb = m().sub(m().sub(qb, m().mul(sb, wb / 2)), m().mul(tb, xb / 2));
var zb = eb.map(function (Bb) { return p(yb, sb, tb, m().add(Bb.P, m().mul(Aa, 2 * pa))); });
var Ab = c().chapa({ origem: yb, ex: sb, ey: tb, t: pa, ret: { L: wb, B: xb }, papel: "Chapa de topo", aco: ka.aco || "ASTM A36", lig: oa.lig, soldadaEm: ja.id,
solda: F(G(pa, f(ma.perfil.tf, pa)), "contorno", 2 * (ma.s.larg + ma.s.alt), false), furos: zb.map(function (Bb) { return { u: Bb[0], v: Bb[1], db: na.db, tipo: na.furo }; }) });
if (Ab.erro) return E(Ab.erro);
oa.pecas.push(Ab);
} else y(eb, [ma], na, oa);
oa.parafusos = z(eb, na, oa.lig);
oa.resumo = (xa ? "Chapas de topo" : "Chapa de extremidade") + " " + Math.round(Qa * 1000) + " × " + Math.round(Sa * 1000) + " × " + h(pa * 1000) + " mm, " + eb.length + " parafusos " + na.id + " (" + cb.length + " linha(s), gage " + Math.round(Pa * 1000) + " mm)";
return C(oa, na);
}
function K(ia, ja, ka) {
ka = ka || {};
var la = c().membro(ia), ma = c().membro(ja); if (!la || !ma) return E("Selecione a VIGA e o PILAR — perfis de aço.");
var na = n(ka), oa = D("cantoneiraDupla", ka, [la, ma]);
var pa = ka.cat || "L89X89X7.9", qa = e() ? e().paraPerfil(pa) : null; if (!qa || qa.forma !== "L") return E("Cantoneira não encontrada no catálogo: " + pa + ".");
var ra = u(la, ma), sa = ra.sai, ta = f(ka.folga, 0.0127);
var ua = Math.abs(m().dot(sa, ma.B)), va = Math.abs(m().dot(sa, ma.A)), wa = ua >= va ? "b" : "a", xa = wa === "b" ? ma.B : ma.A, ya = m().dot(xa, sa) < 0 ? 1 : -1;
var za = null; c().faces(ma.perfil).filter(function (Ua) { return Ua.n === wa; }).forEach(function (Ua) { if (!za || ya * Ua.meio > ya * za.meio) za = Ua; });
if (!za) return E("O pilar não tem face plana voltada para a viga.");
var Aa = m().add(ma.Pref, m().mul(xa, za.meio + ya * za.t / 2)), Ba = m().dot(m().sub(Aa, ra.P), xa) / m().dot(sa, xa);
var Ca = m().add(ra.P, m().mul(sa, Ba));
if (ka.ajustar !== false) { var Da = v(la, ra.qual, Ba - ta); if (Da) la = x(oa, la, Da); }
var Ea = la.s, Fa = f(la.perfil.tw, 0.006), Ga = f(la.perfil.tf, 0.01), Ha = f(la.perfil.r, 0), Ia = qa.a, Ja = qa.b, Ka = qa.t;
var La = f(ka.comprimento, k((Ea.alt - 2 * (Ga + Ha) - 0.02) * 1000) / 1000);
if (!(La > 0.05)) return E("A viga é baixa demais para cantoneira dupla.");
var Ma = Math.round(f(ka.linhas, 0)); if (!(Ma >= 1)) Ma = Math.max(1, Math.min(8, Math.floor((La - 2 * na.eS) / na.passo + 1e-9) + 1));
var Na = []; for (var Oa = 0; Oa < Ma; Oa++) Na.push((Ma - 1) / 2 * na.passo - Oa * na.passo);
if ((Ma - 1) * na.passo + 2 * na.eS > La + 1e-6) oa.avisos.push("As " + Ma + " linhas não cabem na cantoneira de " + Math.round(La * 1000) + " mm com " + Math.round(na.eS * 1000) + " mm nas pontas");
var Pa = Math.max(Ia * 0.55, ta + na.eS);
var Qa = f(ka.gage, j(Pa * 1000) / 1000);
if (Qa > Ia - na.eP + 1e-6) oa.avisos.push("Gage " + Math.round(Qa * 1000) + " mm deixa menos que " + Math.round(na.eP * 1000) + " mm até a ponta da aba da cantoneira");
var Ra = [], Sa = [], Ta = [];
(ka.simples ? [1] : [1, -1]).forEach(function (Ua) {
var Va = m().mul(la.A, Ua), Wa = m().mul(sa, -1), Xa = m().cross(Wa, Va);
var Ya = m().add(Ca, m().mul(la.A, Ua * Fa / 2));
var Za = m().add(m().add(Ya, m().mul(Va, Ja / 2)), m().mul(Wa, Ia / 2));
var _a = m().sub(Za, m().mul(Xa, La / 2));
var $a = c().perfil({ origem: _a, ex: Xa, ey: Wa, perfil: qa, L: La, papel: "Cantoneira de ligação", aco: ka.aco || "ASTM A36", lig: oa.lig });
if ($a.erro) return;
Ra.push($a);
Na.forEach(function (ab, bb) {
var cb = m().add(Ca, m().mul(la.B, ab));
if (Ua === 1) Sa.push({ P: m().add(m().add(cb, m().mul(sa, -Qa)), m().mul(la.A, Fa / 2 + Ka)), D: m().mul(la.A, -1), aperto: (ka.simples ? 1 : 2) * Ka + Fa });
Ta.push({ P: m().add(m().add(cb, m().mul(la.A, Ua * (Fa / 2 + Qa))), m().mul(sa, -Ka)), D: sa, aperto: Ka + za.t });
});
});
if (Ra.length < (ka.simples ? 1 : 2)) return E("Não deu para montar as cantoneiras.");
Ra = Ra.map(function (Ua) {
var Va = c().membro(Ua), Wa = [];
Sa.concat(Ta).forEach(function (_a) { c().furosDoEixo(Va, _a.P, _a.D, 0, _a.aperto).forEach(function ($a) { var ab = d().furo(na.db, na.furo); Wa.push({ face: $a.face, x: $a.x, y: $a.y, db: na.db, d: ab.d, l: ab.l, tipo: ab.tipo }); }); });
var Xa = Ua.metal, Ya = c().quadro(Ua);
var Za = c().perfil({ origem: Ya.O, ex: Ya.X, ey: Ya.Y, perfil: Xa.perfil, L: Xa.L, furos: Wa, papel: Xa.papel, aco: Xa.aco, lig: oa.lig });
oa.conferencia.push({ peca: "Cantoneira de ligação", avisos: B(c().membro(Za), Za.metal.furos, "Cantoneira de ligação") });
return Za;
});
oa.pecas = Ra;
y(Sa, [la], na, oa);
y(Ta, [ma], na, oa);
oa.parafusos = z(Sa.concat(Ta), na, oa.lig);
oa.resumo = (ka.simples ? "Cantoneira simples " : "Cantoneira dupla ") + pa + " × " + Math.round(La * 1000) + " mm, " + Sa.length + " parafusos " + na.id + " na alma e " + Ta.length + " no pilar (folga " + h(ta * 1000) + " mm)";
return C(oa, na);
}
function L(ia, ja, ka) {
ka = ka || {};
var la = c().membro(ia), ma = c().membro(ja); if (!la || !ma) return E("Selecione as DUAS vigas da emenda — perfis de aço.");
if (!(la.perfil.forma === "I" || la.perfil.forma === "U")) return E("Emenda por cobrejunta: perfil I ou U.");
if (Math.abs(m().dot(la.X, ma.X)) < 0.999) return E("As vigas da emenda têm de ser colineares.");
var na = n(ka), oa = D("emendaCobrejunta", ka, [la, ma]);
var pa = null, qa = null, ra = Infinity;
t(la).forEach(function (ib) { t(ma).forEach(function (jb) { var kb = m().len(m().sub(ib.P, jb.P)); if (kb < ra) { ra = kb; pa = ib; qa = jb; } }); });
var sa = m().mul(m().add(pa.P, qa.P), 0.5), ta = pa.sai;
var ua = m().len(m().sub(qa.P, pa.P));
if (s(qa.P, la.Pref, la.X) > 0.003) return E("As vigas não estão alinhadas (eixos desencontrados " + h(s(qa.P, la.Pref, la.X) * 1000) + " mm).");
if (ua > 0.05) oa.avisos.push("As pontas estão a " + h(ua * 1000) + " mm uma da outra — confira a folga da emenda");
var va = la.perfil, wa = la.s, xa = wa.alt, ya = wa.larg, za = f(va.tw, 0.006), Aa = f(va.tf, 0.01), Ba = f(va.r, 0);
var Ca = f(ka.tAlma, 0.008), Da = f(ka.tMesa, 0.0125), Ea = Math.max(1, Math.round(f(ka.colunas, 2))), Fa = Math.max(1, Math.round(f(ka.colunasAlma, Ea)));
var Ga = ua / 2 + na.eS, Ha = 2 * (Ga + (Ea - 1) * na.passo + na.eP), Ia = 2 * (Ga + (Fa - 1) * na.passo + na.eP);
var Ja = k((xa - 2 * (Aa + Ba) - 0.01) * 1000) / 1000;
var Ka = Math.round(f(ka.linhasAlma, 0)); if (!(Ka >= 1)) Ka = Math.max(1, Math.min(6, Math.floor((Ja - 2 * na.eP) / na.passo + 1e-9) + 1));
var La = []; for (var Ma = 0; Ma < Ka; Ma++) La.push((Ka - 1) / 2 * na.passo - Ma * na.passo);
var Na = f(ka.gageMesa, j(Math.max(3 * na.db, Math.min(ya * 1000 - 2 * na.eP * 1000, 0.6 * ya * 1000))) / 1000);
if (Na / 2 - za / 2 - Ba < na.pf.arr.d2 / 2000) oa.avisos.push("Gage da mesa " + Math.round(Na * 1000) + " mm: a arruela encosta na concordância alma-mesa");
var Oa = []; for (var Pa = 0; Pa < Ea; Pa++) { Oa.push(-(Ga + Pa * na.passo)); Oa.push(Ga + Pa * na.passo); }
var Qa = []; for (var Ra = 0; Ra < Fa; Ra++) { Qa.push(-(Ga + Ra * na.passo)); Qa.push(Ga + Ra * na.passo); }
var Sa = la.A, Ta = la.B, Ua = va.forma === "U" ? -ya / 2 + za / 2 : 0;
var Va = [], Wa = [];
var Xa = m().add(m().add(m().add(sa, m().mul(ta, -Ia / 2)), m().mul(Ta, -Ja / 2)), m().mul(Sa, Ua + za / 2));
var Ya = m().add(m().add(m().add(sa, m().mul(ta, -Ia / 2)), m().mul(Ta, -Ja / 2)), m().mul(Sa, Ua - za / 2));
var Za = m().cross(ta, Ta);
var _a = m().dot(Za, Sa) > 0;
var $a = { O: Xa, ex: _a ? ta : Ta, ey: _a ? Ta : ta, dx: _a ? Ia : Ja, dy: _a ? Ja : Ia };
var ab = { O: m().add(Ya, m().mul(Sa, 0)), ex: _a ? Ta : ta, ey: _a ? ta : Ta, dx: _a ? Ja : Ia, dy: _a ? Ia : Ja };
Qa.forEach(function (ib) { La.forEach(function (jb) { Va.push({ P: m().add(m().add(m().add(sa, m().mul(ta, ib)), m().mul(Ta, jb)), m().mul(Sa, Ua + za / 2 + Ca)), D: m().mul(Sa, -1), aperto: 2 * Ca + za, grupo: "alma" }); }); });
var bb = m().cross(Sa, ta), cb = m().dot(bb, Ta) > 0;
var db = m().add(m().add(m().add(sa, m().mul(ta, -Ha / 2)), m().mul(Sa, -ya / 2)), m().mul(Ta, xa / 2));
var eb = m().add(m().add(m().add(sa, m().mul(ta, -Ha / 2)), m().mul(Sa, -ya / 2)), m().mul(Ta, -xa / 2));
var fb = { O: db, ex: cb ? Sa : ta, ey: cb ? ta : Sa, dx: cb ? ya : Ha, dy: cb ? Ha : ya };
var gb = { O: eb, ex: cb ? ta : Sa, ey: cb ? Sa : ta, dx: cb ? Ha : ya, dy: cb ? ya : Ha };
Oa.forEach(function (ib) {
[-Na / 2, Na / 2].forEach(function (jb) {
var kb = m().add(m().add(sa, m().mul(ta, ib)), m().mul(Sa, jb + 0));
Va.push({ P: m().add(kb, m().mul(Ta, xa / 2 + Da)), D: m().mul(Ta, -1), aperto: Da + Aa, grupo: "mesaT" });
Va.push({ P: m().add(kb, m().mul(Ta, -xa / 2 - Da)), D: Ta, aperto: Da + Aa, grupo: "mesaB" });
});
});
function hb(ib, jb, kb, lb, mb) {
var nb = m().cross(ib.ex, ib.ey), ob = ib.ex, pb = ib.ey, qb = ib.dx, rb = ib.dy;
if (m().dot(nb, mb) < 0) { ob = ib.ey; pb = ib.ex; qb = ib.dy; rb = ib.dx; }
var sb = Va.filter(function (ub) { return ub.grupo === lb; }).map(function (ub) { return p(ib.O, ob, pb, ub.P); });
var tb = c().chapa({ origem: ib.O, ex: ob, ey: pb, t: jb, ret: { L: qb, B: rb }, papel: kb, aco: ka.aco || "ASTM A36", lig: oa.lig, furos: sb.map(function (ub) { return { u: ub[0], v: ub[1], db: na.db, tipo: na.furo }; }) });
if (!tb.erro) Wa.push(tb);
}
hb($a, Ca, "Tala da alma", "alma", Sa);
hb(ab, Ca, "Tala da alma", "alma", m().mul(Sa, -1));
hb(fb, Da, "Tala da mesa", "mesaT", Ta);
hb(gb, Da, "Tala da mesa", "mesaB", m().mul(Ta, -1));
if (Wa.length < 4) return E("Não deu para montar as talas da emenda.");
oa.pecas = Wa;
y(Va, [la, ma], na, oa);
oa.parafusos = z(Va.map(function (ib) {
return ib;
}), na, oa.lig);
oa.resumo = "Emenda por cobrejunta: talas da alma " + Math.round(Ia * 1000) + " × " + Math.round(Ja * 1000) + " × " + h(Ca * 1000) + " mm (2), talas das mesas " + Math.round(Ha * 1000) + " × " + Math.round(ya * 1000) + " × " + h(Da * 1000) + " mm (2), " + Va.length + " parafusos " + na.id;
return C(oa, na);
}
function M(ia, ja, ka, la) {
var ma = m().sub(ia, ka), na = m().dot(ja, ja), oa = m().dot(ja, la), pa = m().dot(la, la), qa = m().dot(ja, ma), ra = m().dot(la, ma), sa = na * pa - oa * oa;
if (Math.abs(sa) < 1e-12) return null;
var ta = (oa * ra - pa * qa) / sa, ua = (na * ra - oa * qa) / sa;
return { s: ta, t: ua, P: m().add(ia, m().mul(ja, ta)), Q: m().add(ka, m().mul(la, ua)) };
}
function N(ia, ja, ka) {
ka = ka || {};
var la = c().membro(ia), ma = c().membro(ja); if (!la || !ma) return E("Selecione a TERÇA e a VIGA de cobertura — perfis de aço.");
var na = ka.terca2 ? c().membro(ka.terca2) : null;
var oa = n({ parafuso: ka.parafuso || "M12", classe: ka.classe, borda: ka.borda, passo: ka.passo });
var pa = D("clipTerca", ka, na ? [la, na, ma] : [la, ma]);
var qa = ka.cat || "L76X76X6.4", ra = e() ? e().paraPerfil(qa) : null; if (!ra || ra.forma !== "L") return E("Cantoneira não encontrada no catálogo: " + qa + ".");
var sa = M(la.Pref, la.X, ma.Pref, ma.X); if (!sa) return E("A terça e a viga são paralelas — não se cruzam.");
var ta = sa.s, ua = 0.06;
if (ta < la.xOff - ua || ta > la.xOff + la.L + ua) return E("A terça não passa por cima desta viga.");
var va = c().faces(la.perfil).filter(function (Va) { return Va.face === "v"; })[0]; if (!va) return E("A terça precisa de alma plana (U, I, L ou chata).");
var wa = va.meio - va.t / 2, xa = -la.s.alt / 2;
var ya = c().membroPonto(la, ta, wa, xa);
var za = c().membroPonto(ma, sa.t, 0, ma.s.alt / 2), Aa = m().dot(m().sub(ya, za), ma.B);
if (Math.abs(Aa) > 0.01) pa.avisos.push("A terça está a " + h(Aa * 1000) + " mm da mesa de cima da viga — o clip foi posto no pé da terça");
var Ba = ra.a, Ca = ra.b, Da = ra.t, Ea = Math.max(1, Math.round(f(ka.parafusos, 2)));
var Fa = f(ka.altura, j(Math.max(Ba * 0.55, oa.eP + Da) * 1000) / 1000);
if (Fa > Ba - oa.eP + 1e-6) pa.avisos.push("Furo a " + Math.round(Fa * 1000) + " mm do pé: menos de " + Math.round(oa.eP * 1000) + " mm até a ponta da aba do clip");
var Ga = [];
[la, na].forEach(function (Va) {
if (!Va) return;
var Wa = M(Va.Pref, Va.X, ma.Pref, ma.X); if (!Wa) return;
var Xa = Wa.s, Ya = Va.xOff, Za = Va.xOff + Va.L, _a = m().dot(Va.X, la.X) >= 0 ? 1 : -1, $a = [];
var ab = Xa > Ya + oa.eS + (Ea - 1) * oa.passo + 0.05 && Xa < Za - oa.eS - (Ea - 1) * oa.passo - 0.05;
if (ab) for (var bb = 0; bb < Ea; bb++) $a.push(Xa + (bb - (Ea - 1) / 2) * oa.passo);
else { var cb = Math.abs(Xa - Ya) < Math.abs(Xa - Za), db = cb ? Ya : Za, eb = cb ? 1 : -1; for (var fb = 0; fb < Ea; fb++) $a.push(db + eb * (oa.eS + fb * oa.passo)); }
$a.forEach(function (gb) { Ga.push({ s: (gb - Xa) * _a, m: Va }); });
});
var Ha = Math.min.apply(null, Ga.map(function (Va) { return Va.s; })) - oa.eS, Ia = Math.max.apply(null, Ga.map(function (Va) { return Va.s; })) + oa.eS;
var Ja = f(ka.comprimento, Math.max(Ia - Ha, 0.06));
var Ka = (Ha + Ia) / 2;
var La = m().mul(la.A, -1), Ma = la.B, Na = m().cross(Ma, La);
var Oa = m().add(m().add(m().add(ya, m().mul(la.X, Ka)), m().mul(La, Ca / 2)), m().mul(Ma, Ba / 2)), Pa = m().sub(Oa, m().mul(Na, Ja / 2));
var Qa = Ga.map(function (Va) { return { P: m().add(m().add(m().add(ya, m().mul(la.X, Va.s)), m().mul(la.B, Fa)), m().mul(La, Da)), D: la.A, aperto: Da + va.t, m: Va.m }; });
var Ra = c().perfil({ origem: Pa, ex: Na, ey: Ma, perfil: ra, L: Ja, papel: "Clip de terça", aco: ka.aco || "ASTM A36", lig: pa.lig, soldadaEm: ja.id,
solda: F(G(Da, f(ma.perfil.tf, Da)), "ambos", 2 * Ja, false) });
if (Ra.erro) return E(Ra.erro);
var Sa = c().membro(Ra), Ta = [];
Qa.forEach(function (Va) { c().furosDoEixo(Sa, Va.P, Va.D, 0, Va.aperto).forEach(function (Wa) { var Xa = d().furo(oa.db, oa.furo); Ta.push({ face: Wa.face, x: Wa.x, y: Wa.y, db: oa.db, d: Xa.d, l: Xa.l, tipo: Xa.tipo }); }); });
var Ua = c().quadro(Ra);
Ra = c().perfil({ origem: Ua.O, ex: Ua.X, ey: Ua.Y, perfil: ra, L: Ja, furos: Ta, papel: "Clip de terça", aco: ka.aco || "ASTM A36", lig: pa.lig, soldadaEm: ja.id, solda: Ra.metal.solda });
pa.conferencia.push({ peca: "Clip de terça", avisos: B(c().membro(Ra), Ra.metal.furos, "Clip de terça") });
pa.pecas.push(Ra);
[la, na].forEach(function (Va) { if (Va) y(Qa.filter(function (Wa) { return Wa.m === Va; }), [Va], oa, pa); });
pa.parafusos = z(Qa, oa, pa.lig);
pa.resumo = "Clip de terça " + qa + " × " + Math.round(Ja * 1000) + " mm soldado na viga, " + Qa.length + " parafuso(s) " + oa.id + " na alma da terça" + (na ? " (2 terças)" : "");
return C(pa, oa);
}
function O(ia, ja) {
var ka = null;
c().faces(ia.perfil).forEach(function (oa) {
var pa = oa.n === "a" ? ia.A : ia.B, qa = Math.abs(m().dot(pa, ja));
if (qa > 0.95 && (!ka || Math.abs(oa.meio) > Math.abs(ka.f.meio) - 1e-9)) ka = { f: oa, ax: pa };
});
if (!ka) return null;
var la = ka.f, ma = la.meio - la.t / 2, na = -1;
if (la.meio > 1e-9) { ma = la.meio + la.t / 2; na = 1; }
if (ia.perfil.forma === "ret" || ia.perfil.forma === "circ") { ma = -la.t / 2; na = -1; }
return { face: la, ax: ka.ax, out: ma, nOut: m().mul(ka.ax, na), gage: ia.perfil.forma === "L" ? Math.max(la.larg * 0.55, 0) : la.larg / 2 };
}
function P(ia, ja, ka, la) {
return ka.map(function (ma) {
var na = ja.face.n === "a" ? ja.out : ja.face.y0 + ja.gage, oa = ja.face.n === "b" ? ja.out : ja.face.y0 + ja.gage;
var pa = c().membroPonto(ia, ma, na, oa);
return { P: m().sub(pa, m().mul(ja.nOut, ja.face.t)), D: ja.nOut, aperto: ja.face.t + la, Pc: pa };
});
}
function Q(ia, ja, ka, la) {
var ma = [], na = ja === "fim" ? ia.xOff + ia.L : ia.xOff, oa = ja === "fim" ? -1 : 1;
for (var pa = 0; pa < ka; pa++) ma.push(na + oa * (la.eS + pa * la.passo));
return ma;
}
function R(ia, ja, ka) {
var la = [];
ia.forEach(function (ma) { la = la.concat(q(ma, ja)); });
return r(la.concat(ka || []));
}
function S(ia, ja, ka) {
ka = ka || {};
var la = c().membro(ia), ma = c().membro(ja); if (!la || !ma) return E("Selecione a DIAGONAL e o APOIO (pilar ou viga) — perfis de aço.");
var na = n(ka), oa = D("contraventamento", ka, [la, ma]);
var pa = m().cross(la.X, ma.X); if (m().len(pa) < 0.05) return E("A diagonal é paralela ao apoio.");
var qa = m().unit(pa), ra = O(la, qa); if (!ra) return E("A diagonal precisa de uma aba plana no plano do contraventamento (cantoneira, U, chata) — gire a peça.");
var sa = f(ka.t, 0.0095), ta = Math.max(1, Math.round(f(ka.parafusos, 2)));
var ua = u(la, ma);
var va = m().cross(ra.nOut, ma.X), wa = m().unit(va); if (m().dot(wa, m().sub(ua.P, ma.Pref)) - m().dot(wa, m().mul(ma.X, m().dot(m().sub(ua.P, ma.Pref), ma.X))) < 0) wa = m().mul(wa, -1);
var xa = Math.abs(m().dot(wa, ma.B)), ya = Math.abs(m().dot(wa, ma.A)), za = xa >= ya ? "b" : "a", Aa = za === "b" ? ma.B : ma.A, Ba = m().dot(Aa, wa) > 0 ? 1 : -1;
var Ca = null; c().faces(ma.perfil).filter(function (cb) { return cb.n === za; }).forEach(function (cb) { if (!Ca || Ba * cb.meio > Ba * Ca.meio) Ca = cb; });
var Da = Ca ? Ca.meio + Ba * Ca.t / 2 : Ba * (za === "b" ? ma.s.alt : ma.s.larg) / 2;
var Ea = m().add(ma.Pref, m().mul(Aa, Da)), Fa = m().dot(m().sub(ua.P, Ea), m().mul(Aa, Ba)), Ga = Math.abs(m().dot(ua.sai, Aa));
var Ha = f(ka.folga, 0.02), Ia = Ha + Math.max(la.s.alt, la.s.larg) / 2 * Math.sqrt(Math.max(0, 1 - Ga * Ga));
if (ka.ajustar !== false && Ga > 0.05) {
var Ja = (Fa - Ia) / Ga;
var Ka = v(la, ua.qual, Ja); if (Ka) la = x(oa, la, Ka);
}
var La = Q(la, ua.qual, ta, na), Ma = P(la, ra, La, sa);
var Na = ra.nOut, Oa = Ma[0].Pc, Pa = m().unit(m().sub(ma.X, m().mul(Na, m().dot(ma.X, Na)))), Qa = m().cross(Na, Pa);
if (m().dot(Qa, wa) < 0) { Pa = m().mul(Pa, -1); Qa = m().cross(Na, Pa); }
var Ra = m().dot(m().sub(Oa, Ea), Aa) * Ba, Sa = m().sub(Oa, m().mul(Qa, Ra / Math.max(1e-6, m().dot(Qa, m().mul(Aa, Ba)))));
var Ta = Ma.map(function (cb) { return p(Sa, Pa, Qa, cb.Pc); });
var Ua = Ta.map(function (cb) { return cb[0]; }), Va = Math.min.apply(null, Ua) - na.eP * 1.2, Wa = Math.max.apply(null, Ua) + na.eP * 1.2;
var Xa = R(Ta, na.eP, [[Va, 0], [Wa, 0]]);
var Ya = Math.min.apply(null, Xa.map(function (cb) { return cb[0]; })), Za = Math.min.apply(null, Xa.map(function (cb) { return cb[1]; }));
var _a = m().add(m().add(Sa, m().mul(Pa, Ya)), m().mul(Qa, Za));
Xa = Xa.map(function (cb) { return [cb[0] - Ya, cb[1] - Za]; }); Ta = Ta.map(function (cb) { return [cb[0] - Ya, cb[1] - Za]; });
var $a = Wa - Va;
var ab = c().chapa({ origem: _a, ex: Pa, ey: Qa, t: sa, contorno: Xa, papel: "Chapa gusset", aco: ka.aco || "ASTM A36", lig: oa.lig, soldadaEm: ja.id,
solda: F(G(sa, Ca ? Ca.t : sa), "ambos", $a, false), furos: Ta.map(function (cb) { return { u: cb[0], v: cb[1], db: na.db, tipo: na.furo }; }) });
if (ab.erro) return E(ab.erro);
if (m().dot(m().cross(Pa, Qa), Na) < 0) oa.avisos.push("Gusset: conferir o lado da chapa");
if (Ca && Ca.n === "b") {
var bb = m().dot(m().sub(Oa, ma.Pref), ma.A);
if (Math.abs(bb) + sa > ma.s.larg / 2 + 1e-6) oa.avisos.push("O gusset sai da largura da mesa do apoio (" + h(Math.abs(bb) * 1000) + " mm do eixo) — confira a excentricidade");
}
oa.pecas.push(ab);
y(Ma, [la], na, oa);
if (oa.furos[ia.id] == null && oa.furos[la.id]) oa.furos[ia.id] = oa.furos[la.id];
oa.parafusos = z(Ma, na, oa.lig);
oa.resumo = "Contraventamento: chapa gusset " + h(sa * 1000) + " mm soldada no apoio (" + h($a * 1000) + " mm de solda, 2 lados), " + ta + " parafuso(s) " + na.id + " na diagonal";
return C(oa, na);
}
function T(ia, ja, ka) {
ka = ka || {};
var la = c().membro(ia), ma = c().membro(ja); if (!la || !ma) return E("Selecione a BARRA REDONDA e o APOIO (pilar ou viga) — perfis de aço.");
var na = D("barraRedonda", ka, [la, ma]);
var oa = u(la, ma), pa = oa.sai, qa = f(ka.d, Math.max(la.s.alt, la.s.larg) * 1000), ra = Math.max(f(ka.b, 0), 3 * qa + 20) / 1000, sa = f(ka.t, 0.0125);
var ta = Math.abs(m().dot(pa, ma.X)), ua = (Math.max(ma.s.alt, ma.s.larg) / 2 + 0.01) / Math.max(0.2, Math.sqrt(Math.max(0, 1 - ta * ta))) + sa;
if (ka.ajustar !== false) { var va = v(la, oa.qual, -ua); if (va) la = x(na, la, va); }
var wa = t(la).filter(function (Ca) { return Ca.qual === oa.qual; })[0].P;
var xa = Math.abs(pa[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], ya = m().unit(m().cross(pa, xa)), za = m().cross(pa, ya);
var Aa = m().sub(m().sub(wa, m().mul(ya, ra / 2)), m().mul(za, ra / 2));
var Ba = c().chapa({ origem: Aa, ex: ya, ey: za, t: sa, ret: { L: ra, B: ra }, papel: "Chapa de apoio do tirante", aco: ka.aco || "ASTM A36", lig: na.lig, soldadaEm: ja.id,
solda: F(G(sa, sa), "ambos", ra, false), furos: [{ u: ra / 2, v: ra / 2, db: qa, tipo: "padrao" }] });
if (Ba.erro) return E(Ba.erro);
na.pecas.push(Ba);
na.avisos.push("Desenho esquemático: chapa de apoio perpendicular à barra; a solda no apoio, a arruela biselada, a porca e a contraporca vão no detalhe de fabricação.");
na.ok = true; na.resumo = "Barra redonda Ø " + h(qa) + " mm: chapa de apoio " + Math.round(ra * 1000) + " × " + Math.round(ra * 1000) + " × " + h(sa * 1000) + " mm com furo, arruela biselada, porca e contraporca";
return na;
}
function U(ia, ja) {
ja = ja || {};
var ka = g(ia).map(function (gb) { return c().membro(gb); });
if (ka.length < 2 || ka.some(function (gb) { return !gb; })) return E("Selecione 2 ou mais barras de aço que chegam no nó.");
var la = n(ja), ma = D("noTrelica", ja, ka);
var na = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], oa = [0, 0, 0];
ka.forEach(function (gb) { var hb = gb.X, ib = gb.Pref; for (var jb = 0; jb < 3; jb++) for (var kb = 0; kb < 3; kb++) { var lb = (jb === kb ? 1 : 0) - hb[jb] * hb[kb]; na[jb][kb] += lb; oa[jb] += lb * ib[kb]; } });
var pa = V(na, oa); if (!pa) return E("As barras são paralelas — não há nó.");
var qa = null; for (var ra = 1; ra < ka.length && !qa; ra++) { var sa = m().cross(ka[0].X, ka[ra].X); if (m().len(sa) > 0.05) qa = m().unit(sa); }
if (!qa) return E("As barras são paralelas — não há nó.");
ka.forEach(function (gb, hb) { if (Math.abs(m().dot(gb.X, qa)) > 0.02) ma.avisos.push("Barra " + (hb + 1) + " fora do plano da treliça (" + h(Math.asin(Math.min(1, Math.abs(m().dot(gb.X, qa)))) * 180 / Math.PI) + "°)"); });
var ta = O(ka[0], qa); if (!ta) return E("A barra 1 precisa de aba plana no plano da treliça.");
var ua = ta.nOut, va = f(ja.t, 0.0095), wa = Math.max(1, Math.round(f(ja.parafusos, 2)));
var xa = m().dot(P(ka[0], ta, [ka[0].xOff + ka[0].L / 2], va)[0].Pc, ua);
var ya = [];
ka.forEach(function (gb, hb) {
var ib = O(gb, qa); if (!ib) { ma.avisos.push("Barra " + (hb + 1) + ": sem aba no plano da treliça — ficou sem parafuso"); return; }
if (m().dot(ib.nOut, ua) < 0) ma.avisos.push("Barra " + (hb + 1) + ": a aba está do outro lado do plano — vire a cantoneira");
ib.nOut = ua;
var jb = m().dot(m().sub(pa, gb.Pref), gb.X), kb = gb.xOff, lb = gb.xOff + gb.L, mb = la.eS + (wa - 1) * la.passo;
var nb = m().unit(m().cross(ua, gb.X)), ob = Math.abs(m().dot(nb, gb.A)) * gb.s.larg + Math.abs(m().dot(nb, gb.B)) * gb.s.alt;
var pb = jb > kb + mb + 0.05 && jb < lb - mb - 0.05, qb = Math.abs(jb - kb) < Math.abs(jb - lb) ? "ini" : "fim";
ya.push({ m: gb, k: hb, fn: ib, dx: jb, cont: pb, qual: qb, dir: qb === "ini" ? 1 : -1, larg: ob, recuo: 0 });
});
ya.forEach(function (gb) {
if (gb.cont) return;
ya.forEach(function (hb) {
if (hb === gb) return;
var ib = Math.abs(m().dot(gb.m.X, hb.m.X)), jb = Math.sqrt(Math.max(0, 1 - ib * ib));
var kb = jb < 0.1 ? 0.005 : (hb.larg / 2 + 0.01) / jb + (gb.larg / 2) * ib / jb;
if (kb > gb.recuo) gb.recuo = kb;
});
});
function za(gb) {
var hb = [];
if (gb.cont) { for (var ib = 0; ib < wa; ib++) hb.push(gb.dx + (ib - (wa - 1) / 2) * la.passo); }
else for (var jb = 0; jb < wa; jb++) hb.push(gb.dx + gb.dir * (gb.recuo + la.eS + jb * la.passo));
return hb;
}
var Aa = [];
for (var Ba = 0; Ba < 60; Ba++) {
Aa = [];
ya.forEach(function (gb) { P(gb.m, gb.fn, za(gb), va).forEach(function (hb) { hb.mb = gb.m; hb.inf = gb; Aa.push(hb); }); });
var Ca = null;
for (var Da = 0; Da < Aa.length && !Ca; Da++) for (var Ea = Da + 1; Ea < Aa.length; Ea++) {
if (Aa[Da].inf === Aa[Ea].inf) continue;
if (m().len(m().sub(Aa[Da].Pc, Aa[Ea].Pc)) < 3 * la.db / 1000 - 1e-6) { Ca = [Aa[Da].inf, Aa[Ea].inf]; break; }
}
if (!Ca) break;
Ca.forEach(function (gb) { if (!gb.cont) gb.recuo += 0.01; });
if (Ca[0].cont && Ca[1].cont) { ma.avisos.push("Duas barras contínuas com parafusos a menos de 3 db no nó — confira"); break; }
}
ya.forEach(function (gb) {
if (gb.cont || ja.ajustar === false) return;
var hb = gb.qual === "ini" ? gb.m.xOff : gb.m.xOff + gb.m.L, ib = gb.dx + gb.dir * gb.recuo;
var jb = gb.qual === "ini" ? hb - ib : ib - hb;
var kb = v(gb.m, gb.qual, jb); if (kb) x(ma, gb.m, kb);
});
Aa.forEach(function (gb) { var hb = m().dot(gb.Pc, ua) - xa; if (Math.abs(hb) > 0.002) ma.avisos.push("Barra " + (gb.inf.k + 1) + ": a aba fica a " + h(hb * 1000) + " mm do plano do gusset"); });
if (!Aa.length) return E("Nenhuma barra ficou com parafuso.");
var Fa = m().unit(m().sub(ka[0].X, m().mul(ua, m().dot(ka[0].X, ua)))), Ga = m().cross(ua, Fa);
var Ha = m().add(pa, m().mul(ua, xa - m().dot(pa, ua)));
var Ia = Aa.map(function (gb) { return p(Ha, Fa, Ga, gb.Pc); });
var Ja = q([0, 0], la.eP), Ka = ja.apoio ? c().membro(ja.apoio) : null, La = 0, Ma = null;
if (Ka) {
var Na = m().cross(ua, Ka.X); if (m().len(Na) < 0.05) return E("O apoio é perpendicular ao plano da treliça.");
Na = m().unit(Na); var Oa = m().sub(pa, Ka.Pref); if (m().dot(Na, Oa) < 0) Na = m().mul(Na, -1);
var Pa = Math.abs(m().dot(Na, Ka.B)) >= Math.abs(m().dot(Na, Ka.A)) ? "b" : "a", Qa = Pa === "b" ? Ka.B : Ka.A, Ra = m().dot(Qa, Na) > 0 ? 1 : -1;
c().faces(Ka.perfil).filter(function (gb) { return gb.n === Pa; }).forEach(function (gb) { if (!Ma || Ra * gb.meio > Ra * Ma.meio) Ma = gb; });
var Sa = m().mul(Qa, Ra), Ta = m().add(Ka.Pref, m().mul(Qa, Ma ? Ma.meio + Ra * Ma.t / 2 : Ra * Ka.s.alt / 2));
var Ua = m().dot(m().sub(Ha, Ta), Sa), Va = m().dot(Fa, Sa), Wa = m().dot(Ga, Sa);
var Xa = [-Wa, Va], Ya = Math.sqrt(Xa[0] * Xa[0] + Xa[1] * Xa[1]); Xa = [Xa[0] / Ya, Xa[1] / Ya];
var Za = [-Ua * Va / (Va * Va + Wa * Wa), -Ua * Wa / (Va * Va + Wa * Wa)];
var _a = Ia.map(function (gb) { return (gb[0] - Za[0]) * Xa[0] + (gb[1] - Za[1]) * Xa[1]; });
var $a = Math.min.apply(null, _a) - la.eP * 1.2, ab = Math.max.apply(null, _a) + la.eP * 1.2;
Ja = [[Za[0] + Xa[0] * $a, Za[1] + Xa[1] * $a], [Za[0] + Xa[0] * ab, Za[1] + Xa[1] * ab]];
La = ab - $a;
}
var bb = R(Ia, la.eP, Ja);
var cb = Math.min.apply(null, bb.map(function (gb) { return gb[0]; })), db = Math.min.apply(null, bb.map(function (gb) { return gb[1]; }));
var eb = m().add(m().add(Ha, m().mul(Fa, cb)), m().mul(Ga, db));
bb = bb.map(function (gb) { return [gb[0] - cb, gb[1] - db]; }); Ia = Ia.map(function (gb) { return [gb[0] - cb, gb[1] - db]; });
var fb = c().chapa({ origem: eb, ex: Fa, ey: Ga, t: va, contorno: bb, papel: "Gusset de nó", aco: ja.aco || "ASTM A36", lig: ma.lig, furos: Ia.map(function (gb) { return { u: gb[0], v: gb[1], db: la.db, tipo: la.furo }; }),
soldadaEm: Ka ? ja.apoio.id : null, solda: Ka ? F(G(va, Ma ? Ma.t : va), "ambos", La, false) : null });
if (fb.erro) return E(fb.erro);
ma.pecas.push(fb);
ka.forEach(function (gb) { y(Aa.filter(function (hb) { return hb.mb === gb; }), [gb], la, ma); });
ma.parafusos = z(Aa, la, ma.lig);
ma.resumo = "Nó de treliça: gusset " + h(va * 1000) + " mm, " + ka.length + " barras, " + Aa.length + " parafusos " + la.id;
return C(ma, la);
}
function V(ia, ja) {
var ka = ia.map(function (sa, ta) { return sa.concat([ja[ta]]); });
for (var la = 0; la < 3; la++) {
var ma = la; for (var na = la + 1; na < 3; na++) if (Math.abs(ka[na][la]) > Math.abs(ka[ma][la])) ma = na;
if (Math.abs(ka[ma][la]) < 1e-10) return null;
var oa = ka[la]; ka[la] = ka[ma]; ka[ma] = oa;
for (var pa = 0; pa < 3; pa++) if (pa !== la) { var qa = ka[pa][la] / ka[la][la]; for (var ra = la; ra < 4; ra++) ka[pa][ra] -= qa * ka[la][ra]; }
}
return [ka[0][3] / ka[0][0], ka[1][3] / ka[1][1], ka[2][3] / ka[2][2]];
}
function W(ia, ja) {
ja = ja || {};
var ka = c().membro(ia); if (!ka || !(ka.perfil.forma === "I" || ka.perfil.forma === "U")) return E("Selecione um pilar ou viga de perfil I ou U.");
var la = D("enrijecedor", ja, [ka]), ma = ka.perfil, na = ka.s.alt, oa = ka.s.larg, pa = f(ma.tw, 0.006), qa = f(ma.tf, 0.01), ra = f(ma.r, 0);
var sa = f(ja.t, 0.008), ta = ka.xOff + f(ja.x, ka.L / 2), ua = f(ja.chanfro, ra + 0.005), va = na - 2 * qa;
var wa = ja.lados === "um" ? [1] : (ma.forma === "U" ? [1] : [1, -1]);
var xa = ma.forma === "U" ? -oa / 2 + pa / 2 : 0;
wa.forEach(function (ya) {
var za = ma.forma === "U" ? oa - pa : (oa - pa) / 2;
if (!(za > 0.01 && va > 0.02)) return;
var Aa = m().mul(ka.A, ya), Ba = ka.B;
var Ca = c().membroPonto(ka, ta + ya * sa / 2, xa + ya * pa / 2, -(na / 2 - qa));
var Da = [[0, 0], [za, 0], [za, va], [0, va]];
var Ea = c().chapa({ origem: Ca, ex: Aa, ey: Ba, t: sa, contorno: Da, chanfros: ua > 0 ? [{ i: 0, c: ua }, { i: 3, c: ua }] : [], papel: "Enrijecedor", aco: ja.aco || "ASTM A36", lig: la.lig, soldadaEm: ia.id,
solda: F(G(sa, Math.min(pa, qa)), "ambos", 2 * (za - ua) + (va - 2 * ua), false) });
if (!Ea.erro) la.pecas.push(Ea);
});
if (!la.pecas.length) return E("O perfil não tem espaço para o enrijecedor.");
la.resumo = la.pecas.length + " enrijecedor(es) #" + h(sa * 1000) + " mm a " + h((ta - ka.xOff) * 1000) + " mm do início, soldados na alma e nas mesas (chanfro " + h(ua * 1000) + " mm)";
return C(la, {});
}
function X(ia, ja, ka) {
ka = ka || {};
var la = c().membro(ia), ma = c().membro(ja); if (!la || !ma) return E("Selecione a VIGA e o APOIO (pilar ou viga principal) — perfis de aço.");
if (ia.id === ja.id) return E("A viga e o apoio são a mesma peça.");
var na = n(ka), oa = D("chapaSimples", ka, [la, ma]);
var pa = u(la, ma), qa = pa.sai, ra = f(ka.folga, 0.0127), sa = f(ka.t, 0.0095), ta = f(ka.a, 0.075);
var ua = Math.abs(m().dot(qa, ma.B)), va = Math.abs(m().dot(qa, ma.A)), wa = ua >= va ? "b" : "a", xa = wa === "b" ? ma.B : ma.A, ya = m().dot(xa, qa) < 0 ? 1 : -1;
var za = null, Aa, Ba = 0, Ca = f(la.perfil.tw, 0.006);
if (ma.perfil && ma.perfil.forma === "tubo-circ") {
var Da = f(ma.perfil.D, f(ma.perfil.d, 0.2)) / 2, Ea = f(ma.perfil.t, 0.006), Fa = Ca / 2 + sa / 2, Ga = m().sub(pa.P, ma.Pref); Ga = m().sub(Ga, m().mul(ma.X, m().dot(Ga, ma.X)));
var Ha = -m().dot(Ga, qa) / Math.max(1e-9, m().dot(qa, qa)), Ia = Math.sqrt(Math.max(Da * Da - Fa * Fa, 0));
Aa = Ha - Ia; za = { t: Ea, meio: 0 }; Ba = 2 * Ia;
} else {
c().faces(ma.perfil).filter(function (hb) { return hb.n === wa; }).forEach(function (hb) { if (!za || ya * hb.meio > ya * za.meio) za = hb; });
if (!za) return E("O apoio não tem face plana voltada para a viga.");
var Ja = m().add(ma.Pref, m().mul(xa, za.meio + ya * za.t / 2)); Aa = m().dot(m().sub(Ja, pa.P), xa) / m().dot(qa, xa);
if (ka.passante) Ba = ma.perfil.forma === "tubo-ret" ? (wa === "b" ? f(ma.perfil.h, ma.s.alt) : f(ma.perfil.b, ma.s.larg)) : 0;
}
if (ka.passante && !(Ba > 0)) return E("Chapa passante: o apoio tem de ser um pilar TUBULAR.");
var Ka = m().add(pa.P, m().mul(qa, Aa));
if (ka.ajustar !== false) { var La = v(la, pa.qual, Aa - ra); if (La) { la = x(oa, la, La); oa.avisos.push((la.origem === "arq" ? "Viga " : "Barra ") + ia.id + ": a ponta " + (Aa - ra > 0 ? "estica " : "encurta ") + h(Math.abs(Aa - ra) * 1000) + " mm (folga de " + h(ra * 1000) + " mm até o apoio)"); } }
var Ma = la.s, Na = f(la.perfil.tw, 0.006), Oa = f(la.perfil.tf, 0.01), Pa = f(la.perfil.r, 0);
var Qa = Math.round(f(ka.linhas, 0)), Ra = Ma.alt - 2 * (Oa + Pa) - 0.015;
if (!(Qa >= 1)) Qa = Math.max(2, Math.min(9, Math.floor((Ra - 2 * na.eP) / na.passo + 1e-9) + 1));
var Sa = f(ka.altura, (Qa - 1) * na.passo + 2 * na.eP), Ta = f(ka.largura, ta + Math.max(na.eP, 0.035));
if (Sa > Ra + 0.015 + 1e-6) oa.avisos.push("A chapa (" + Math.round(Sa * 1000) + " mm) passa da altura livre da alma (" + Math.round((Ra + 0.015) * 1000) + " mm)");
if (wa === "a" && ma.perfil.forma === "I" && Ma.larg > ma.s.alt - 2 * f(ma.perfil.tf, 0) + 1e-6) oa.avisos.push("Ligação na ALMA do pilar: a viga (" + Math.round(Ma.larg * 1000) + " mm) não cabe entre as mesas — recorte as mesas da viga");
var Ua = m().mul(qa, -1), Va = m().dot(Ua, la.X) > 0 ? 1 : -1, Wa = m().mul(la.B, Va);
var Xa = m().sub(m().add(Ka, m().mul(la.A, Na / 2)), m().mul(Wa, Sa / 2));
var Ya = [], Za = [];
var _a = ka.passante ? Ba : 0, $a = ka.passante ? m().add(Xa, m().mul(qa, Ba)) : Xa;
for (var ab = 0; ab < Qa; ab++) {
var bb = Sa / 2 + (ab - (Qa - 1) / 2) * na.passo, cb = m().add(m().add(m().add(Xa, m().mul(Ua, ta)), m().mul(Wa, bb)), m().mul(la.A, sa));
Ya.push({ P: cb, D: m().mul(la.A, -1), aperto: (ka.dupla ? 2 * sa : sa) + Na }); Za.push([ta + _a, bb]);
}
var db = c().chapa({ origem: $a, ex: Ua, ey: Wa, t: sa, ret: { L: Ta + _a, B: Sa }, papel: "Chapa simples", aco: ka.aco || "ASTM A36", lig: oa.lig, soldadaEm: ja.id,
solda: F(G(sa, za.t), "ambos", ka.passante ? 2 * Sa : Sa, false), furos: Za.map(function (hb) { return { u: hb[0], v: hb[1], db: na.db, tipo: na.furo }; }) });
if (ka.passante) oa.avisos.push("Chapa passante: rasgos nas duas paredes do tubo (largura da chapa + 2 mm) e solda dos dois lados da chapa em cada parede — no desenho de fabricação");
if (db.erro) return E(db.erro);
if (m().dot(m().cross(Ua, Wa), la.A) < 0) oa.avisos.push("Chapa simples: conferir o lado da chapa");
oa.pecas.push(db);
if (ka.dupla) {
var eb = m().mul(Wa, -1), fb = m().add(m().sub(Ka, m().mul(la.A, Na / 2)), m().mul(Wa, Sa / 2));
var gb = c().chapa({ origem: fb, ex: Ua, ey: eb, t: sa, ret: { L: Ta, B: Sa }, papel: "Chapa simples", aco: ka.aco || "ASTM A36", lig: oa.lig, soldadaEm: ja.id,
solda: F(G(sa, za.t), "ambos", Sa, false), furos: Ya.map(function (hb) { var ib = p(fb, Ua, eb, hb.P); return { u: ib[0], v: ib[1], db: na.db, tipo: na.furo }; }) });
if (gb.erro) return E(gb.erro);
oa.pecas.push(gb);
}
y(Ya, [la], na, oa);
oa.parafusos = z(Ya, na, oa.lig);
oa.resumo = (ka.dupla ? "Tala dupla (2 chapas) " : ka.passante ? "Chapa passante " : "Chapa simples ") + Math.round((Ta + _a) * 1000) + " × " + Math.round(Sa * 1000) + " × " + h(sa * 1000) + " mm " + (ka.passante ? "atravessando o tubo" : "soldada no apoio") + ", " + Qa + " parafusos " + na.id + " na alma (a = " + Math.round(ta * 1000) + " mm, folga " + h(ra * 1000) + " mm)";
return C(oa, na);
}
function Y(ia, ja, ka) {
ka = ka || {};
var la = c().membro(ia), ma = c().membro(ja); if (!la || !ma) return E("Selecione a VIGA e o APOIO (pilar) — perfis de aço.");
var na = n(ka), oa = D("assento", ka, [la, ma]);
var pa = u(la, ma), qa = pa.sai, ra = f(ka.folga, 0.0127);
var sa = Math.abs(m().dot(qa, ma.B)), ta = Math.abs(m().dot(qa, ma.A)), ua = sa >= ta ? "b" : "a", va = ua === "b" ? ma.B : ma.A, wa = m().dot(va, qa) < 0 ? 1 : -1;
var xa = null; c().faces(ma.perfil).filter(function (wb) { return wb.n === ua; }).forEach(function (wb) { if (!xa || wa * wb.meio > wa * xa.meio) xa = wb; });
if (!xa) return E("O apoio não tem face plana voltada para a viga.");
var ya = m().add(ma.Pref, m().mul(va, xa.meio + wa * xa.t / 2)), za = m().dot(m().sub(ya, pa.P), va) / m().dot(qa, va);
var Aa = m().add(pa.P, m().mul(qa, za));
if (ka.ajustar !== false) { var Ba = v(la, pa.qual, za - ra); if (Ba) la = x(oa, la, Ba); }
var Ca = la.s, Da = f(la.perfil.tf, 0.01), Ea = Ca.larg, Fa = [0, 1, 0];
var Ga = m().dot(la.B, Fa) >= 0 ? m().mul(la.B, -1) : la.B, Ha = m().mul(Ga, -1);
var Ia = m().mul(qa, -1);
function Ja(wb, xb, yb, zb, Ab) {
var Bb = e() ? e().paraPerfil(wb) : null; if (!Bb || Bb.forma !== "L") return null;
var Cb = m().cross(Ia, yb), Db = m().add(m().add(xb, m().mul(yb, Bb.b / 2)), m().mul(Ia, Bb.a / 2)), Eb = m().sub(Db, m().mul(Cb, zb / 2));
var Fb = c().perfil({ origem: Eb, ex: Cb, ey: Ia, perfil: Bb, L: zb, papel: Ab, aco: ka.aco || "ASTM A36", lig: oa.lig });
return Fb.erro ? null : { cx: Fb, Lp: Bb, X: Cb };
}
var Ka = f(ka.comprimento, Math.ceil((Ea + 0.02) * 100 - 1e-9) / 100), La = [], Ma = [], Na = [];
var Oa = Math.max(3 * na.db / 1000, j(0.55 * Ea * 1000) / 1000), Pa = 0, Qa = 0;
var Ra = m().add(Aa, m().mul(Ga, Ca.alt / 2)), Sa = m().add(Aa, m().mul(Ha, Ca.alt / 2));
if (!ka.enrijecido) {
var Ta = Ja(ka.cat || "L102X102X12.7", Ra, Ga, Ka, "Cantoneira de assento"); if (!Ta) return E("Cantoneira de assento não encontrada no catálogo: " + (ka.cat || "L102X102X12.7") + ".");
var Ua = Ta.Lp.t, Va = Ta.X, Wa = Math.round(f(ka.parafusos, 2)) >= 4 ? 4 : 2;
Pa = Math.max(j((Ua + na.eP) * 1000) / 1000, j(0.55 * Ta.Lp.b * 1000) / 1000);
Qa = Math.max(j((ra + na.eS) * 1000) / 1000, j(0.5 * Ta.Lp.a * 1000) / 1000);
if (ka.gv != null) Pa = f(ka.gv, Pa); if (ka.gh != null) Qa = f(ka.gh, Qa);
var Xa = ka.gx != null ? f(ka.gx, 0) : Math.min(Oa, Ka - 2 * na.eP), Ya = ka.gxPilar != null ? f(ka.gxPilar, Xa) : Xa, Za = Wa === 4 ? [Pa, Pa + na.passo] : [Pa];
var _a = Math.max(1, Math.round(f(ka.linhasViga, 1))), $a = f(ka.passoViga, na.passo), ab = []; for (var bb = 0; bb < _a; bb++) ab.push(Qa + bb * $a);
if (Wa === 4 && Pa + na.passo > Ta.Lp.b - na.eP + 1e-6) oa.avisos.push("Assento: a 2ª linha de parafusos não cabe na aba vertical (" + Math.round(Ta.Lp.b * 1000) + " mm)");
Za.forEach(function (wb) { [-Ya / 2, Ya / 2].forEach(function (xb) { La.push({ P: m().add(m().add(m().add(Ra, m().mul(Ga, wb)), m().mul(Va, xb)), m().mul(Ia, Ua)), D: qa, aperto: Ua + xa.t }); }); });
ab.forEach(function (wb) { [-Xa / 2, Xa / 2].forEach(function (xb) { Ma.push({ P: m().add(m().add(m().add(Ra, m().mul(Ia, wb)), m().mul(Va, xb)), m().mul(Ga, Ua)), D: Ha, aperto: Ua + Da }); }); });
Na.push(Ta);
} else {
var cb = m().cross(Ia, Ga), db = f(ka.largura, 0.15), eb = f(ka.t, 0.0125), fb = f(ka.ts, 0.0125), gb = f(ka.hs, Math.max(2 * db, 0.15));
var hb = m().sub(Ra, m().mul(cb, Ka / 2));
var ib = c().chapa({ origem: hb, ex: cb, ey: Ia, t: eb, ret: { L: Ka, B: db }, papel: "Chapa de assento", aco: ka.aco || "ASTM A36", lig: oa.lig, soldadaEm: ja.id, solda: F(G(eb, xa.t), "ambos", Ka, false), furos: [] });
if (ib.erro) return E(ib.erro);
var jb = m().sub(m().add(Ra, m().mul(Ga, eb)), m().mul(cb, fb / 2)), kb = [[0, 0], [db, 0], [db, Math.min(0.3 * gb, 0.06)], [0, gb]];
var lb = c().chapa({ origem: jb, ex: Ia, ey: Ga, t: fb, contorno: kb, papel: "Enrijecedor do assento", aco: ka.aco || "ASTM A36", lig: oa.lig, soldadaEm: ja.id, solda: F(G(fb, xa.t), "ambos", gb + db, false) });
if (lb.erro) return E(lb.erro);
Qa = Math.max(j((ra + na.eS) * 1000) / 1000, db / 2);
var mb = Math.min(Oa, Ka - 2 * na.eP);
[-mb / 2, mb / 2].forEach(function (wb) { Ma.push({ P: m().add(m().add(m().add(Ra, m().mul(Ia, Qa)), m().mul(cb, wb)), m().mul(Ga, eb)), D: Ha, aperto: eb + Da }); });
ib.metal.furos = Ma.map(function (wb) { var xb = p(hb, cb, Ia, wb.P); return c().normFuroFace ? { u: xb[0], v: xb[1], db: na.db, tipo: na.furo } : { u: xb[0], v: xb[1], db: na.db, tipo: na.furo }; });
ib = c().chapa({ origem: hb, ex: cb, ey: Ia, t: eb, ret: { L: Ka, B: db }, papel: "Chapa de assento", aco: ka.aco || "ASTM A36", lig: oa.lig, soldadaEm: ja.id, solda: F(G(eb, xa.t), "ambos", Ka, false), furos: ib.metal.furos });
oa.pecas.push(ib, lb);
}
var nb = Ja(ka.catTopo || "L89X89X6.4", Sa, Ha, Ka, ka.topoMomento ? "Cantoneira de topo (momento)" : "Cantoneira de topo");
if (nb) {
var ob = nb.Lp.t, pb = nb.X, qb = Math.max(j((ob + na.eP) * 1000) / 1000, j(0.55 * nb.Lp.b * 1000) / 1000), rb = Math.max(j((ra + na.eS) * 1000) / 1000, j(0.5 * nb.Lp.a * 1000) / 1000), sb = Math.min(Oa, Ka - 2 * na.eP), tb = sb, ub = [rb];
if (ka.topoMomento) { if (ka.gv != null) qb = f(ka.gv, qb); if (ka.gh != null) rb = f(ka.gh, rb); if (ka.gxPilar != null) sb = f(ka.gxPilar, sb); if (ka.gx != null) tb = f(ka.gx, tb);
ub = []; for (var vb = 0; vb < Math.max(1, Math.round(f(ka.linhasViga, 1))); vb++) ub.push(rb + vb * f(ka.passoViga, na.passo)); }
[-sb / 2, sb / 2].forEach(function (wb) { La.push({ P: m().add(m().add(m().add(Sa, m().mul(Ha, qb)), m().mul(pb, wb)), m().mul(Ia, ob)), D: qa, aperto: ob + xa.t }); });
ub.forEach(function (wb) { [-tb / 2, tb / 2].forEach(function (xb) { Ma.push({ P: m().add(m().add(m().add(Sa, m().mul(Ia, wb)), m().mul(pb, xb)), m().mul(Ha, ob)), D: Ga, aperto: ob + Da }); }); });
Na.push(nb);
}
Na.forEach(function (wb) {
var xb = c().membro(wb.cx), yb = [];
La.concat(Ma).forEach(function (Cb) { c().furosDoEixo(xb, Cb.P, Cb.D, 0, Cb.aperto).forEach(function (Db) { var Eb = d().furo(na.db, na.furo); yb.push({ face: Db.face, x: Db.x, y: Db.y, db: na.db, d: Eb.d, l: Eb.l, tipo: Eb.tipo }); }); });
var zb = wb.cx.metal, Ab = c().quadro(wb.cx);
var Bb = c().perfil({ origem: Ab.O, ex: Ab.X, ey: Ab.Y, perfil: zb.perfil, L: zb.L, furos: yb, papel: zb.papel, aco: zb.aco, lig: oa.lig });
oa.conferencia.push({ peca: zb.papel, avisos: B(c().membro(Bb), Bb.metal.furos, zb.papel) });
oa.pecas.push(Bb);
});
y(Ma, [la], na, oa);
if (La.length) y(La, [ma], na, oa);
oa.parafusos = z(La.concat(Ma), na, oa.lig);
oa.resumo = (ka.enrijecido ? "Assento enrijecido (chapa de assento + enrijecedor soldados no apoio)" : "Cantoneira de assento " + (ka.cat || "L102X102X12.7") + " × " + Math.round(Ka * 1000) + " mm") + ", cantoneira de topo " + (ka.catTopo || "L89X89X6.4") + ", " + oa.parafusos.length + " parafusos " + na.id;
return C(oa, na);
}
function Z(ia, ja, ka, la, ma) {
var na = u(ia, ja), oa = na.sai, pa = f(ka.folga, 0.0127);
var qa = Math.abs(m().dot(oa, ja.B)), ra = Math.abs(m().dot(oa, ja.A)), sa = qa >= ra ? "b" : "a", ta = sa === "b" ? ja.B : ja.A, ua = m().dot(ta, oa) < 0 ? 1 : -1;
var va = null; c().faces(ja.perfil).filter(function (Ca) { return Ca.n === sa; }).forEach(function (Ca) { if (!va || ua * Ca.meio > ua * va.meio) va = Ca; });
if (!va) return null;
var wa = m().add(ja.Pref, m().mul(ta, va.meio + ua * va.t / 2)), xa = m().dot(m().sub(wa, na.P), ta) / m().dot(oa, ta);
var ya = m().add(na.P, m().mul(oa, xa)), za = ma;
if (ka.ajustar !== false) { var Aa = v(ia, na.qual, xa - pa); if (Aa) { ia = x(la, ia, Aa); if (Aa._apos) za = Aa._apos; } }
var Ba = m().dot(ia.B, [0, 1, 0]) >= 0 ? m().mul(ia.B, -1) : ia.B;
return { mb: ia, Pf: ya, d: oa, Y: m().mul(oa, -1), fc: va, folga: pa, dn: Ba, up: m().mul(Ba, -1), viga: za };
}
function _(ia, ja, ka) {
ka = ka || {};
var la = c().membro(ia), ma = c().membro(ja); if (!la || !ma) return E("Selecione a VIGA e o PILAR — perfis de aço.");
if (!(la.perfil.forma === "I")) return E("Talas de mesa: viga de perfil I.");
var na = n(ka), oa = D("talasMesa", ka, [la, ma]), pa = Z(la, ma, ka, oa, ia);
if (!pa) return E("O apoio não tem face plana voltada para a viga.");
la = pa.mb;
var qa = la.s, ra = f(la.perfil.tf, 0.01), sa = f(ka.t, 0.0125), ta = f(ka.largura, qa.larg), ua = !!ka.soldada;
var va = Math.max(1, Math.round(f(ka.linhas, 2))), wa = f(ka.passo, na.passo), xa = f(ka.gage, j(Math.max(3 * na.db, 0.55 * qa.larg * 1000)) / 1000);
var ya = pa.folga + Math.max(na.eS, na.eP), za = f(ka.comprimento, ua ? pa.folga + 0.1 : ya + (va - 1) * wa + na.eP);
if (!ua) za = Math.max(za, ya + (va - 1) * wa + na.eP);
var Aa = [];
[[pa.up, "Chapa de mesa (superior)"], [pa.dn, "Chapa de mesa (inferior)"]].forEach(function (Da) {
var Ea = Da[0], Fa = m().cross(Ea, pa.Y), Ga = m().add(pa.Pf, m().mul(Ea, qa.alt / 2)), Ha = m().sub(Ga, m().mul(Fa, ta / 2)), Ia = [], Ja = [];
if (!ua) for (var Ka = 0; Ka < va; Ka++) [ta / 2 - xa / 2, ta / 2 + xa / 2].forEach(function (Ma) {
var Na = ya + Ka * wa; Ia.push({ u: Na, v: Ma, db: na.db, tipo: na.furo });
Ja.push({ P: m().add(m().add(m().add(Ha, m().mul(pa.Y, Na)), m().mul(Fa, Ma)), m().mul(Ea, sa)), D: m().mul(Ea, -1), aperto: sa + ra });
});
var La = c().chapa({ origem: Ha, ex: pa.Y, ey: Fa, t: sa, ret: { L: za, B: ta }, papel: Da[1], aco: ka.aco || "ASTM A572 Gr.50", lig: oa.lig, soldadaEm: ja.id,
solda: F(G(sa, pa.fc.t), "ambos", ta, false), furos: Ia });
if (!La.erro) oa.pecas.push(La);
Aa = Aa.concat(Ja);
});
if (oa.pecas.length < 2) return E("Não deu para montar as talas de mesa.");
y(Aa, [la], na, oa);
oa.parafusos = z(Aa, na, oa.lig);
if (ka.alma !== null) {
var Ba = {}; Object.keys(ka.alma || {}).forEach(function (Da) { Ba[Da] = ka.alma[Da]; }); Ba.lig = oa.lig; Ba.ajustar = false; Ba.folga = pa.folga;
var Ca = X(pa.viga, ja, Ba);
if (Ca.ok) {
oa.pecas = oa.pecas.concat(Ca.pecas); oa.parafusos = oa.parafusos.concat(Ca.parafusos);
Object.keys(Ca.furos).forEach(function (Da) { oa.furos[Da] = (oa.furos[Da] || []).concat(Ca.furos[Da]); });
oa.conferencia = oa.conferencia.concat(Ca.conferencia);
} else oa.avisos.push("Chapa da alma: " + Ca.motivo);
}
oa.resumo = "Talas de mesa " + Math.round(ta * 1000) + " × " + Math.round(za * 1000) + " × " + h(sa * 1000) + " mm soldadas no apoio" + (ua ? " e na viga (sem parafusos)" : ", " + Aa.length + " parafusos " + na.id + " nas mesas") + (ka.alma !== null ? " + chapa simples na alma" : "");
return C(oa, na);
}
function $(ia, ja, ka) {
ka = ka || {};
var la = c().membro(ia), ma = c().membro(ja); if (!la || !ma) return E("Selecione a VIGA e o PILAR — perfis de aço.");
var na = {}; Object.keys(ka).forEach(function (wa) { na[wa] = ka[wa]; }); if (na.folga == null) na.folga = 0.006;
var oa = n(ka), pa = D("soldadaDireta", ka, [la, ma]), qa = Z(la, ma, na, pa, ia);
if (!qa) return E("O apoio não tem face plana voltada para a viga.");
var ra = qa.mb.s, sa = f(qa.mb.perfil.tf, 0.01), ta = ra.larg + 0.05, ua = 0.025, va = 0.008;
[[ra.alt / 2 - sa, "Mata-junta (mesa superior)"], [ra.alt / 2, "Mata-junta (mesa inferior)"]].forEach(function (wa, xa) {
var ya = m().cross(qa.dn, qa.Y), za = xa === 0 ? m().add(qa.Pf, m().mul(qa.up, wa[0])) : m().add(qa.Pf, m().mul(qa.dn, wa[0]));
var Aa = m().sub(za, m().mul(ya, ta / 2));
var Ba = c().chapa({ origem: Aa, ex: qa.Y, ey: ya, t: va, ret: { L: ua, B: ta }, papel: wa[1], aco: "ASTM A36", lig: pa.lig, soldadaEm: ja.id, solda: F(5, "ambos", ta, true) });
if (!Ba.erro) pa.pecas.push(Ba);
});
pa.resumo = "Viga soldada no apoio: mesas em penetração total com mata-juntas " + Math.round(ua * 1000) + " × " + Math.round(va * 1000) + " mm, alma em filete (abertura da raiz " + h(qa.folga * 1000) + " mm)";
return C(pa, oa);
}
function aa(ia, ja) {
ja = ja || {};
var ka = c().membro(ia); if (!ka || ka.perfil.forma !== "I") return E("Selecione um pilar de perfil I.");
var la = D("reforcoAlma", ja, [ka]), ma = ka.perfil, na = f(ma.tw, 0.008), oa = f(ma.tf, 0.012), pa = f(ma.r, 0);
var qa = f(ja.t, 0.008), ra = f(ja.altura, 0.5), sa = ka.xOff + Math.max(ra / 2, Math.min(ka.L - ra / 2, f(ja.x, ka.L / 2))), ta = ka.s.alt - 2 * (oa + pa) - 0.01;
if (!(ta > 0.03)) return E("O pilar não tem altura de alma livre para a chapa de reforço.");
var ua = ja.lado !== "-", va = ua ? ka.X : ka.B, wa = ua ? ka.B : ka.X;
var xa = c().membroPonto(ka, sa - ra / 2, (ua ? 1 : -1) * na / 2, -ta / 2);
var ya = c().chapa({ origem: xa, ex: va, ey: wa, t: qa, ret: ua ? { L: ra, B: ta } : { L: ta, B: ra }, papel: "Chapa de reforço da alma", aco: ja.aco || "ASTM A572 Gr.50", lig: la.lig, soldadaEm: ia.id,
solda: F(G(qa, na), "contorno", 2 * (ra + ta), false) });
if (ya.erro) return E(ya.erro);
la.pecas.push(ya);
la.resumo = "Chapa de reforço da alma " + Math.round(ta * 1000) + " × " + Math.round(ra * 1000) + " × " + h(qa * 1000) + " mm soldada entre as mesas do pilar";
return C(la, {});
}
function ba(ia, ja, ka) {
ka = ka || {};
var la = c().membro(ia), ma = c().membro(ja); if (!la || !ma) return E("Selecione a VIGA e o PILAR — perfis de aço.");
if (la.perfil.forma !== "I") return E("Mísula: viga de perfil I.");
var na = n(ka), oa = f(ka.t, 0.019), pa = D("misula", ka, [la, ma]);
var qa = {}; Object.keys(ka).forEach(function (Wa) { qa[Wa] = ka[Wa]; }); qa.folga = oa;
var ra = Z(la, ma, qa, pa, ia); if (!ra) return E("O apoio não tem face plana voltada para a viga.");
var sa = ra.mb.s, ta = f(ra.mb.perfil.tf, 0.01), ua = f(ra.mb.perfil.tw, 0.006), va = f(ka.hm, Math.ceil(sa.alt * 50) / 100), wa = f(ka.Lm, 2 * va);
var xa = f(ka.ext, Math.max(2 * na.eP, 0.05)), ya = f(ka.largura, sa.larg), za = f(ka.gage, j(Math.max(3 * na.db, 0.6 * sa.larg * 1000)) / 1000);
var Aa = f(ka.tMesa, ta), Ba = f(ka.tAlma, Math.max(ua, 0.008)), Ca = sa.alt + va + 2 * xa;
var Da = m().cross(ra.up, ra.Y), Ea = m().add(m().sub(ra.Pf, m().mul(Da, ya / 2)), m().mul(ra.dn, sa.alt / 2 + va + xa));
var Fa = Math.max(0.035, na.db / 1000 + 0.008), Ga = [sa.alt / 2 + xa / 2, sa.alt / 2 - ta - Fa, -(sa.alt / 2 + va) + Aa + Fa, -(sa.alt / 2 + va) - xa / 2];
var Ha = [], Ia = [];
Ga.forEach(function (Wa) { [-za / 2, za / 2].forEach(function (Xa) {
var Ya = m().add(m().add(m().add(ra.Pf, m().mul(ra.up, Wa)), m().mul(Da, Xa)), m().mul(ra.Y, oa));
Ha.push({ P: Ya, D: ra.d, aperto: oa + ra.fc.t }); Ia.push(p(Ea, Da, ra.up, Ya));
}); });
var Ja = c().chapa({ origem: Ea, ex: Da, ey: ra.up, t: oa, ret: { L: ya, B: Ca }, papel: "Chapa de extremidade", aco: ka.aco || "ASTM A36", lig: pa.lig, soldadaEm: ia.id,
solda: F(G(oa, ta), "contorno", 2 * (sa.larg + sa.alt + va), false), furos: Ia.map(function (Wa) { return { u: Wa[0], v: Wa[1], db: na.db, tipo: na.furo }; }) });
if (Ja.erro) return E(Ja.erro);
if (m().dot(m().cross(Da, ra.up), ra.Y) < 0) pa.avisos.push("Mísula: conferir o lado da chapa de extremidade");
pa.pecas.push(Ja);
var Ka = m().add(m().add(ra.Pf, m().mul(ra.Y, oa)), m().mul(ra.dn, sa.alt / 2 + va)), La = m().add(m().add(ra.Pf, m().mul(ra.Y, oa + wa)), m().mul(ra.dn, sa.alt / 2));
var Ma = m().unit(m().sub(La, Ka)), Na = m().len(m().sub(La, Ka)), Oa = Ma, Pa = Da, Qa = Na, Ra = sa.larg;
if (m().dot(m().cross(Oa, Pa), ra.dn) < 0) { Oa = Da; Pa = Ma; Qa = sa.larg; Ra = Na; }
var Sa = c().chapa({ origem: m().sub(Ka, m().mul(Da, sa.larg / 2)), ex: Oa, ey: Pa, t: Aa, ret: { L: Qa, B: Ra }, papel: "Mísula (mesa)", aco: ka.aco || "ASTM A572 Gr.50", lig: pa.lig, soldadaEm: ia.id,
solda: F(G(Aa, ta), "ambos", Na, false) });
if (!Sa.erro) pa.pecas.push(Sa);
var Ta = m().cross(ra.Y, ra.dn), Ua = m().sub(m().add(ra.Pf, m().mul(ra.dn, sa.alt / 2)), m().mul(Ta, Ba / 2));
var Va = c().chapa({ origem: Ua, ex: ra.Y, ey: ra.dn, t: Ba, contorno: [[oa, 0], [oa + wa, 0], [oa, va]], papel: "Mísula (alma)", aco: ka.aco || "ASTM A572 Gr.50", lig: pa.lig, soldadaEm: ia.id,
solda: F(G(Ba, ua), "ambos", wa + va, false) });
if (!Va.erro) pa.pecas.push(Va);
y(Ha, [ma], na, pa);
pa.parafusos = z(Ha, na, pa.lig);
pa.resumo = "Mísula " + Math.round(va * 1000) + " × " + Math.round(wa * 1000) + " mm e chapa de extremidade " + Math.round(ya * 1000) + " × " + Math.round(Ca * 1000) + " × " + h(oa * 1000) + " mm, " + Ha.length + " parafusos " + na.id;
return C(pa, na);
}
function ca(ia, ja, ka) {
ka = ka || {};
var la = c().membro(ia), ma = c().membro(ja); if (!la || !ma) return E("Selecione o PILAR e a VIGA que senta no consolo — perfis de aço.");
var na = ka.perfil || "W250X32.7", oa = e() ? e().paraPerfil(na) : null; if (!oa) return E("Perfil do consolo não encontrado: " + na + ".");
var pa = D("consolo", ka, [la]), qa = m().dot(m().sub(la.Pref, ma.Pref), ma.X), ra = m().add(ma.Pref, m().mul(ma.X, qa));
var sa = m().sub(ra, la.Pref); sa = m().sub(sa, m().mul(la.X, m().dot(sa, la.X))); if (m().len(sa) < 1e-6) return E("A viga passa pelo eixo do pilar: não é consolo.");
var ta = m().unit(sa), ua = Math.abs(m().dot(ta, la.B)), va = Math.abs(m().dot(ta, la.A)), wa = ua >= va ? "b" : "a", xa = wa === "b" ? la.B : la.A, ya = m().dot(xa, ta) > 0 ? 1 : -1;
var za = null; c().faces(la.perfil).filter(function (Ja) { return Ja.n === wa; }).forEach(function (Ja) { if (!za || ya * Ja.meio > ya * za.meio) za = Ja; });
if (!za) return E("O pilar não tem face plana voltada para a viga.");
var Aa = m().dot(xa, ta) * (za.meio + ya * za.t / 2) * ya, Ba = [0, 1, 0];
var Ca = ra[1] - Math.abs(m().dot(ma.B, Ba)) * ma.s.alt / 2, Da = oa.d;
var Ea = m().len(sa), Fa = Ea - Math.abs(za.meio + ya * za.t / 2) + f(ka.alem, 0.15);
if (!(Fa > 0.1)) return E("A viga está encostada no pilar: use a ligação viga × pilar.");
var Ga = m().add(m().add(la.Pref, m().mul(la.X, m().dot(m().sub(ra, la.Pref), la.X))), m().mul(ta, Math.abs(za.meio + ya * za.t / 2)));
var Ha = [Ga[0], Ca - Da / 2, Ga[2]];
var Ia = c().perfil({ origem: Ha, ex: ta, ey: Ba, perfil: oa, L: Fa, papel: "Consolo", aco: ka.aco || "ASTM A572 Gr.50", lig: pa.lig, soldadaEm: ia.id });
if (Ia.erro) return E(Ia.erro);
pa.pecas.push(Ia);
pa.resumo = "Consolo " + na + " × " + Math.round(Fa * 1000) + " mm soldado no pilar (topo na mesa de baixo da viga, a " + Math.round(Ea * 1000) + " mm do eixo do pilar)";
pa.avisos.push("Consolo: os enrijecedores do pilar na altura das mesas do consolo, se o cálculo pedir, vão pelo comando Enrijecedor.");
return C(pa, {});
}
function da(ia, ja, ka) {
ka = ka || {};
var la = c().membro(ia), ma = c().membro(ja); if (!la || !ma) return E("Selecione a VIGA contínua e o PILAR que acaba sob ela — perfis de aço.");
if (Math.abs(m().dot(ma.X, [0, 1, 0])) < 0.9) return E("Chapa de cabeça: o pilar tem de ser vertical.");
var na = n(ka), oa = D("chapaCabeca", ka, [la, ma]), pa = f(ka.t, 0.016), qa = [0, 1, 0];
var ra = t(ma), sa = ra[0].P[1] >= ra[1].P[1] ? ra[0] : ra[1], ta = sa.P;
var ua = m().dot(la.B, qa) >= 0 ? la.B : m().mul(la.B, -1), va = m().mul(ua, -1);
var wa = m().dot(m().sub(ta, la.Pref), la.X), xa = m().add(la.Pref, m().mul(la.X, wa));
if (wa < la.xOff + 0.05 || wa > la.xOff + la.L - 0.05) return E("O topo do pilar não fica sob a viga (a viga tem de passar sobre o pilar).");
var ya = m().add(xa, m().mul(va, la.s.alt / 2)), za = m().add(ya, m().mul(va, pa));
var Aa = m().sub(ta, xa); Aa = m().sub(Aa, m().mul(la.X, m().dot(Aa, la.X))); Aa = m().sub(Aa, m().mul(qa, m().dot(Aa, qa)));
if (m().len(Aa) > 0.02) oa.avisos.push("O eixo do pilar está a " + Math.round(m().len(Aa) * 1000) + " mm do plano da alma da viga — a chapa fica centrada na viga");
var Ba = m().dot(m().sub(za, ta), sa.sai);
if (ka.ajustar !== false && Math.abs(Ba) > 0.0005) {
var Ca = v(ma, sa.qual, Ba);
if (Ca) { x(oa, ma, Ca); oa.avisos.push("Pilar " + ja.id + ": o topo " + (Ba > 0 ? "sobe " : "desce ") + h(Math.abs(Ba) * 1000) + " mm para encostar na chapa de cabeça"); }
else oa.avisos.push("Ajuste o topo do pilar " + ja.id + " em " + h(Ba * 1000) + " mm para encostar na chapa de cabeça (pilar que não é do modelador)");
}
var Da = f(ka.L, 0.3), Ea = f(ka.B, Math.max(la.s.larg, 0.15)), Fa = f(ka.gx, 0.09), Ga = f(ka.xb, Da / 2 - 0.04);
var Ha = la.X, Ia = m().unit(m().cross(ua, Ha)), Ja = m().sub(m().sub(za, m().mul(Ha, Da / 2)), m().mul(Ia, Ea / 2)), Ka = f(la.perfil.tf, 0.01);
var La = [], Ma = [];
[-Ga, Ga].forEach(function (Pa) { [-Fa / 2, Fa / 2].forEach(function (Qa) {
var Ra = m().add(m().add(za, m().mul(Ha, Pa)), m().mul(Ia, Qa)); La.push({ P: Ra, D: ua, aperto: pa + Ka }); Ma.push([Da / 2 + Pa, Ea / 2 + Qa]);
}); });
var Na = c().chapa({ origem: Ja, ex: Ha, ey: Ia, t: pa, ret: { L: Da, B: Ea }, papel: "Chapa de cabeça", aco: ka.aco || "ASTM A36", lig: oa.lig, soldadaEm: ja.id,
solda: F(G(pa, f(ma.perfil.tf, f(ma.perfil.t, pa))), "contorno", 2 * (ma.s.alt + ma.s.larg), false), furos: Ma.map(function (Pa) { return { u: Pa[0], v: Pa[1], db: na.db, tipo: na.furo }; }) });
if (Na.erro) return E(Na.erro);
oa.pecas.push(Na);
y(La, [la], na, oa);
oa.parafusos = z(La, na, oa.lig);
if (ka.enrij !== null && la.perfil.forma === "I") {
var Oa = ka.enrij && ka.enrij.xs && ka.enrij.xs.length ? ka.enrij.xs : [0];
Oa.forEach(function (Pa) {
var Qa = W(ia, { x: wa - la.xOff + f(Pa, 0), t: f(ka.enrij && ka.enrij.t, 0.0095), lig: oa.lig, aco: ka.aco });
if (Qa.ok) Qa.pecas.forEach(function (Ra) { Ra.metal.papel = "Enrijecedor de apoio"; oa.pecas.push(Ra); }); else oa.avisos.push("Enrijecedores de apoio: " + Qa.motivo);
});
}
oa.resumo = "Chapa de cabeça " + Math.round(Da * 1000) + " × " + Math.round(Ea * 1000) + " × " + h(pa * 1000) + " mm no topo do pilar, " + La.length + " parafusos " + na.id + " na mesa de baixo da viga" + (ka.enrij !== null ? (ka.enrij && ka.enrij.xs && ka.enrij.xs.length > 1 ? " e " + ka.enrij.xs.length + " pares de enrijecedores de apoio sobre as mesas do pilar" : " e par de enrijecedores de apoio") : "");
return C(oa, na);
}
function ea(ia, ja) {
var ka = c().membro(ia); if (!ka) return null;
var la = t(ka), ma = la[0].P[1] >= la[1].P[1] ? la[0] : la[1];
return v(ka, ma.qual, f(ja, 0));
}
function fa(ia, ja) {
if (!ia || !ia.ok || typeof ja !== "function") return null;
var ka = [], la = ia.lig;
ia.ajustes.forEach(function (ma) { ka.push(ma); });
ia.pecas.concat(ia.parafusos).forEach(function (ma) {
var na = l(ma); na.metal.lig = la;
ka.push({ op: "criar", id: String(ja()), caixa: na });
});
Object.keys(ia.furos).forEach(function (ma) { ka.push({ op: "metalFuros", id: ma, lig: la, furos: ia.furos[ma] }); });
return { op: "lote", id: String(ja()), origem: "metal-lig", ops: ka };
}
var ga = {
placaBase: { rotulo: "Placa de base", pede: ["pilar"], fn: function (ia, ja) { return H(ia[0], ja); } },
placaBaseColuna: { rotulo: "Placa de base da coluna treliçada", pede: ["montantes (2 ou mais)"], fn: function (ia, ja) { return I(ia, ja); } },
chapaExtremidade: { rotulo: "Chapa de extremidade", pede: ["viga", "apoio"], fn: function (ia, ja) { return J(ia[0], ia[1], ja); } },
cantoneiraDupla: { rotulo: "Cantoneira dupla", pede: ["viga", "pilar"], fn: function (ia, ja) { return K(ia[0], ia[1], ja); } },
emendaCobrejunta: { rotulo: "Emenda por cobrejunta", pede: ["viga", "viga"], fn: function (ia, ja) { return L(ia[0], ia[1], ja); } },
clipTerca: { rotulo: "Clip de terça", pede: ["terça", "viga"], fn: function (ia, ja) { return N(ia[0], ia[1], ja); } },
contraventamento: { rotulo: "Contraventamento com gusset", pede: ["diagonal", "apoio"], fn: function (ia, ja) { return S(ia[0], ia[1], ja); } },
barraRedonda: { rotulo: "Contraventamento em barra redonda", pede: ["barra redonda", "apoio"], fn: function (ia, ja) { return T(ia[0], ia[1], ja); } },
noTrelica: { rotulo: "Nó de treliça", pede: ["barras (2 ou mais)"], fn: function (ia, ja) { return U(ia, ja); } },
enrijecedor: { rotulo: "Enrijecedor", pede: ["pilar ou viga (I/U)"], fn: function (ia, ja) { return W(ia[0], ja); } },
chapaSimples: { rotulo: "Chapa simples", pede: ["viga", "apoio"], fn: function (ia, ja) { return X(ia[0], ia[1], ja); } },
assento: { rotulo: "Assento", pede: ["viga", "apoio"], fn: function (ia, ja) { return Y(ia[0], ia[1], ja); } },
talasMesa: { rotulo: "Talas de mesa", pede: ["viga", "pilar"], fn: function (ia, ja) { return _(ia[0], ia[1], ja); } },
soldadaDireta: { rotulo: "Viga soldada no pilar", pede: ["viga", "pilar"], fn: function (ia, ja) { return $(ia[0], ia[1], ja); } },
reforcoAlma: { rotulo: "Chapa de reforço da alma", pede: ["pilar"], fn: function (ia, ja) { return aa(ia[0], ja); } },
misula: { rotulo: "Mísula", pede: ["viga", "pilar"], fn: function (ia, ja) { return ba(ia[0], ia[1], ja); } },
consolo: { rotulo: "Consolo", pede: ["pilar", "viga"], fn: function (ia, ja) { return ca(ia[0], ia[1], ja); } },
chapaCabeca: { rotulo: "Chapa de cabeça (viga contínua sobre o pilar)", pede: ["viga", "pilar"], fn: function (ia, ja) { return da(ia[0], ia[1], ja); } }
};
var ha = {
MACROS: ga,
placaBase: H, placaBaseColuna: I, chapaExtremidade: J, cantoneiraDupla: K, emendaCobrejunta: L,
clipTerca: N, contraventamento: S, noTrelica: U, enrijecedor: W, chapaSimples: X, assento: Y, talasMesa: _, barraRedonda: T, soldadaDireta: $, reforcoAlma: aa, prolongar: ea, misula: ba, consolo: ca,
aplicar: function (ia, ja, ka) { var la = ga[ia]; return la ? la.fn(ja, ka || {}) : E("Ligação desconhecida: " + ia + "."); },
ops: fa, conferirChapa: A, conferirMembro: B, casca: r
};
a.BimMetalLig = ha;
if (typeof module !== "undefined" && module.exports) module.exports = ha;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
