/*RA:860696e7a36c94f2c9dab807683ab533:92736c1448ca1d52234926f7072a2ea7*/
(function (a) {
"use strict";
function b(qa, ra) { if (a[qa]) return a[qa]; if (typeof require === "function") { try { return require(ra); } catch (sa) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("BimPrecisao", "./bimprecisao.js"); }
function e() { return b("HidPavimentos", "./hidpavimentos.js"); }
function f(qa) { return Array.isArray(qa) ? qa : []; }
function g(qa, ra) { if (qa === null || qa === undefined || qa === "") return ra; var sa = Number(qa); return isFinite(sa) ? sa : ra; }
function h(qa) { return Math.round(qa * 10000) / 10000; }
function i(qa) { return Math.round(qa * 1e6) / 1e6; }
function j(qa) { return JSON.parse(JSON.stringify(qa)); }
function k(qa, ra) { var sa = qa.x - ra.x, ta = qa.y - ra.y, ua = qa.z - ra.z; return Math.sqrt(sa * sa + ta * ta + ua * ua); }
function l(qa) { return String(qa == null ? "" : qa).replace(/^edit:/, ""); }
var m = 1e-6;
var n = 45;
var o = 10000;
var p = 0.06;
var q = ["comprimento", "comprimentoH", "desnivel", "inclinacao", "vertical", "diametro", "avisos", "aplicacaoAuto"];
var r = ["continua", "juntaIni", "juntaFim", "pecaIni", "pecaFim", "partidoIni", "partidoFim"];
var s = ["peca", "sistema", "material", "dn", "rotY", "saidaGirada", "rebaixo", "capacidade", "alturaPiso", "aplicacao", "prof", "tipoCaixa", "tampa", "nome", "comentarios", "faseCriada", "faseDemolida", "nivelId"];
var t = { continua: "", pecaIni: "", pecaFim: "", juntaIni: null, juntaFim: null, partidoIni: false, partidoFim: false };
function u(qa) { return { ok: false, motivo: qa, erro: qa, ops: [], avisos: [], mapaIds: {}, resumo: "", soltas: 0, itens: { trechos: 0, pecas: 0, acessorios: 0 } }; }
function v(qa, ra, sa) { return qa + " " + (qa === 1 ? ra : sa); }
function w(qa, ra) {
var sa = d(), ta = sa.ponto({ x: 0, z: 0 }, qa);
return {
pt: function (ua) { var va = sa.ponto({ x: ua.x, z: ua.z }, qa); return { x: h(va.x), y: i(g(ua.y, 0) + ra), z: h(va.z) }; },
vec: function (ua) { var va = sa.ponto({ x: ua.x, z: ua.z }, qa); return { x: i(va.x - ta.x), y: g(ua.y, 0), z: i(va.z - ta.z) }; },
ang: function (ua) { return sa.angulo(ua, qa); },
espelha: qa.tipo === "espelhar"
};
}
function x(qa) { var ra = ((qa % n) + n) % n; return ra < m || n - ra < m; }
function y(qa) { var ra = {}; f(qa).forEach(function (sa) { if (sa && sa.id != null) ra[String(sa.id)] = sa; }); return ra; }
function z(qa) { return (qa && qa.instalacoes) || {}; }
function A(qa, ra) {
var sa = c(), ta = ra[String(qa.trecho)], ua = ra[String(qa.novoId)];
if (qa.trecho == null || qa.novoId == null || !ta || !ua || !qa.a || !qa.b) return false;
return k(ta.p2, qa.a) <= sa.TOL && k(ua.p1, qa.b) <= sa.TOL;
}
function B(qa, ra) {
var sa = z(qa), ta = {}, ua = [];
f(ra).forEach(function (va) { ta[l(va)] = 1; });
f(sa.trechos).forEach(function (va) { if (ta[String(va.id)]) ua.push(String(va.id)); });
f(sa.pecas).forEach(function (va) { if (ta[String(va.id)]) ua.push(String(va.id)); });
f(sa.acessorios).forEach(function (va) { if (ta[String(va.id)]) ua.push(String(va.id)); });
return ua;
}
function C(qa, ra) {
var sa = z(qa), ta = {}, ua = y(sa.trechos);
f(ra).forEach(function (wa) { ta[l(wa)] = 1; });
var va = { trechos: [], pecas: [], acessorios: [], porT: ua };
va.trechos = f(sa.trechos).filter(function (wa) { return ta[String(wa.id)]; });
va.pecas = f(sa.pecas).filter(function (wa) { return ta[String(wa.id)]; });
va.acessorios = f(sa.acessorios).filter(function (wa) { return ta[String(wa.id)] || (A(wa, ua) && ta[String(wa.trecho)] && ta[String(wa.novoId)]); });
va.familias = f(qa && qa.familias).filter(function (wa) { return wa && ta[String(wa.id)] && !wa.host; });
return va;
}
function D(qa) { return qa.trechos.length + qa.pecas.length + qa.acessorios.length; }
function E(qa, ra) {
var sa = ra || {}, ta = z(qa);
f(ta.trechos).forEach(function (ua) { sa[String(ua.id)] = 1; });
f(ta.pecas).forEach(function (ua) { sa[String(ua.id)] = 1; });
f(ta.acessorios).forEach(function (ua) { sa[String(ua.id)] = 1; });
f(qa && qa.familias).forEach(function (ua) { if (ua && ua.id != null) sa[String(ua.id)] = 1; });
f(qa && qa.caixas).forEach(function (ua) { if (ua && ua.id != null) sa[String(ua.id)] = 1; });
return sa;
}
function F(qa, ra, sa, ta) {
var ua = String(ra).replace(/(-c\d+)+$/, ""), va = c();
if (va && va.idLivre) return va.idLivre(sa || null, ua, { sufixo: "-c", usados: qa, ops: ta });
for (var wa = 1; wa < o; wa++) { var xa = ua + "-c" + wa; if (!qa[xa]) { qa[xa] = 1; return xa; } }
var ya = ua + "-c" + Date.now().toString(36); qa[ya] = 1; return ya;
}
function G(qa, ra, sa, ta, ua, va, wa) {
var xa = { op: "trecho" };
Object.keys(qa).forEach(function (za) { if (q.indexOf(za) < 0 && qa[za] !== undefined) xa[za] = j(qa[za]); });
xa.id = ra; xa.p1 = sa; xa.p2 = ta;
if (qa.aplicacaoAuto) delete xa.aplicacao;
delete xa.passantes;
if (xa.transpLado) { var ya = ua.vec({ x: xa.transpLado.x, y: xa.transpLado.y || 0, z: xa.transpLado.z }); xa.transpLado = { x: ya.x, z: ya.z }; if (ya.y) xa.transpLado.y = ya.y; }
if (va) {
delete xa.nome;
if (xa.tomada != null) { if (wa[String(xa.tomada)]) xa.tomada = wa[String(xa.tomada)]; else { delete xa.tomada; } }
}
return xa;
}
function H(qa, ra, sa, ta) {
var ua = { op: "peca", id: ra }, va = sa.pt({ x: qa.x, y: qa.y, z: qa.z });
s.forEach(function (wa) { if (qa[wa] !== undefined) ua[wa] = j(qa[wa]); });
ua.x = va.x; ua.y = va.y; ua.z = va.z; ua.rotY = i(sa.ang(g(qa.rotY, 0)));
if (ta) delete ua.nome;
return ua;
}
function I(qa, ra) { var sa = g(qa.giro, 0); return ra.espelha && sa ? ((360 - sa) % 360 + 360) % 360 : sa; }
function J(qa, ra, sa, ta) {
var ua = sa.pt(qa.centro), va = { op: "acessorio", id: ra, famId: qa.famId, tipoId: qa.tipoId, comprimento: qa.comprimento, x: ua.x, y: ua.y, z: ua.z };
if (qa.produto != null && qa.produto !== "") va.produto = qa.produto;
var wa = I(qa, sa); if (wa) va.giro = wa;
if (ta) { va.trecho = ta.trecho; va.novoId = ta.novoId; }
else { var xa = sa.vec(qa.dir); va.dir = { x: i(xa.x), y: i(xa.y), z: i(xa.z) }; va.sistema = qa.sistema; va.material = qa.material; va.dn = qa.dn; }
return va;
}
function K(qa, ra, sa) {
var ta = qa.novoEstado(), ua = ra || {};
f(ua.trechos).forEach(function (xa) { ta.trechos[xa.id] = j(xa); ta.ordemT.push(xa.id); });
f(ua.pecas).forEach(function (xa) { ta.pecas[xa.id] = j(xa); ta.ordemP.push(xa.id); });
f(ua.acessorios).forEach(function (xa) { ta.acessorios[xa.id] = j(xa); ta.ordemAc.push(xa.id); });
for (var va = 0; va < sa.length; va++) if (!qa.aplicarOp(ta, sa[va])) return { falhou: va, op: sa[va] };
var wa = qa.fechar(ta);
return { instalacoes: wa };
}
function L(qa, ra, sa) {
var ta = qa.rede(ra, sa || null), ua = {}, va = 0;
f(ta.conexoes).forEach(function (wa) { if (wa.juntaDe != null) return; ua[wa.tipo] = (ua[wa.tipo] || 0) + 1; va++; });
return { n: va, luvas: f(ta.luvasQto).length, livres: f(ta.pontasLivres).length,
tipos: Object.keys(ua).sort().map(function (wa) { return wa + ":" + ua[wa]; }).join(",") };
}
function M(qa, ra) { return qa.n === ra.n && qa.luvas === ra.luvas && qa.livres === ra.livres && qa.tipos === ra.tipos; }
function N(qa) { return v(Math.abs(qa), "conexão", "conexões") + (qa > 0 ? " a mais" : " a menos"); }
function O(qa) { return qa.n + " conexões" + (qa.tipos ? " (" + qa.tipos + ")" : "") + ", " + v(qa.livres, "ponta livre", "pontas livres"); }
function P(qa, ra, sa) {
var ta = sa.x - ra.x, ua = sa.y - ra.y, va = sa.z - ra.z, wa = ta * ta + ua * ua + va * va;
if (wa < m * m) return k(qa, ra);
var xa = ((qa.x - ra.x) * ta + (qa.y - ra.y) * ua + (qa.z - ra.z) * va) / wa; xa = Math.max(0, Math.min(1, xa));
return k(qa, { x: ra.x + ta * xa, y: ra.y + ua * xa, z: ra.z + va * xa });
}
function Q(qa, ra, sa) {
var ta = c(), ua = z(qa), va = y(ra.trechos), wa = y(ra.pecas), xa = y(ra.acessorios), ya = y(ra.familias);
var za = f(ua.trechos).filter(function (Ga) { return !va[String(Ga.id)]; });
var Aa = f(ua.pecas).filter(function (Ga) { return !wa[String(Ga.id)] && Ga.hub; });
var Ba = [];
f(ua.acessorios).forEach(function (Ga) { if (!xa[String(Ga.id)]) f(Ga.conectores).forEach(function (Ha) { Ba.push(Ha); }); });
var Ca = []; try { Ca = f(ta.conectoresDoEstado(qa, sa)).filter(function (Ga) { return !ya[String(Ga.famInst)]; }); } catch (Ga) { Ca = []; }
function Da(Ga, Ha) { var Ia = Ha.hub; return Math.sqrt(Math.pow(Ga.x - Ia.x, 2) + Math.pow(Ga.z - Ia.z, 2)) <= Ia.r + ta.TOL && Ga.y <= Ia.yTop + ta.TOL && Ga.y >= Ia.yBot - ta.TOL; }
var Ea = 0, Fa = 0;
ra.trechos.forEach(function (Ga) {
[Ga.p1, Ga.p2].forEach(function (Ha) {
var Ia = za.some(function (Ja) { return k(Ja.p1, Ha) <= ta.TOL || k(Ja.p2, Ha) <= ta.TOL || P(Ha, Ja.p1, Ja.p2) <= ta.TOL; }) ||
Ca.some(function (Ja) { return k(Ja, Ha) <= ta.TOL_CONECTOR; }) || Ba.some(function (Ja) { return k(Ja, Ha) <= ta.TOL; }) ||
Aa.some(function (Ja) { return Da(Ha, Ja); });
if (Ia) Ea++;
});
});
ra.pecas.forEach(function (Ga) {
if (!Ga.hub) return;
za.forEach(function (Ha) { if ([Ha.p1, Ha.p2].some(function (Ia) { return Da(Ia, Ga); })) Fa++; });
});
return { pontas: Ea, pecas: Fa };
}
function R(qa, ra, sa, ta, ua, va) {
var wa = [], xa = { agua_fria: 1, agua_quente: 1 };
sa.forEach(function (ya, za) {
var Aa = [], Ba = [];
try { Aa = f(qa.conectoresDoEstado({ familias: [ya] }, va)); Ba = f(qa.conectoresDoEstado({ familias: [ta[za]] }, va)); } catch (Da) { return; }
var Ca = false;
ra.trechos.forEach(function (Da) {
[Da.p1, Da.p2].forEach(function (Ea) {
Aa.forEach(function (Fa) {
if (!xa[Fa.sistema] || k(Fa, Ea) > qa.TOL_CONECTOR) return;
var Ga = ua.pt(Ea), Ha = false, Ia = false;
Ba.forEach(function (Ja) {
if (k(Ja, Ga) > qa.TOL_CONECTOR) return;
if (Ja.sistema === Fa.sistema) Ha = true; else if (xa[Ja.sistema]) Ia = true;
});
if (!Ha && Ia) Ca = true;
});
});
});
if (Ca) wa.push({ i: za, nome: String(ya.nome || ya.famId || ya.id) });
});
return wa;
}
var S = 45;
var T = 1;
var U = 0.001;
var V = 0.05;
var W = 0.02;
function X() { return b("HidEditar", "./hideditar.js"); }
function Y() { return b("HidConflito", "./hidconflito.js"); }
function Z(qa, ra, sa) {
var ta = sa.x - ra.x, ua = sa.y - ra.y, va = sa.z - ra.z, wa = ta * ta + ua * ua + va * va;
if (wa < m * m) return k(qa, ra);
var xa = ((qa.x - ra.x) * ta + (qa.y - ra.y) * ua + (qa.z - ra.z) * va) / wa; xa = Math.max(0, Math.min(1, xa));
return k(qa, { x: ra.x + ta * xa, y: ra.y + ua * xa, z: ra.z + va * xa });
}
function _(qa) { return qa === "p1" ? "p2" : "p1"; }
function $(qa) { return f(z(qa).trechos); }
function aa(qa, ra, sa) {
if (!qa || !(ra || sa)) return qa;
var ta = {}; String(qa.tipos || "").split(",").forEach(function (ua) { if (!ua) return; var va = ua.split(":"); ta[va[0]] = Number(va[1]); });
if (ra) ta.joelho45 = (ta.joelho45 || 0) + ra;
if (sa) ta.curva_transposicao = (ta.curva_transposicao || 0) + sa;
return { n: qa.n + (ra || 0) + (sa || 0), luvas: qa.luvas, livres: qa.livres, tipos: Object.keys(ta).sort().map(function (ua) { return ua + ":" + ta[ua]; }).join(",") };
}
function ba(qa, ra, sa, ta) {
var ua = ra.x - qa.x, va = ra.z - qa.z, wa = ta.x - sa.x, xa = ta.z - sa.z, ya = Math.sqrt(ua * ua + va * va), za = Math.sqrt(wa * wa + xa * xa);
if (!(ya > m) || !(za > m)) return null;
var Aa = ua * xa - va * wa, Ba = Math.abs(Aa) / (ya * za), Ca = sa.x - qa.x, Da = sa.z - qa.z;
if (Ba > 0.02) {
var Ea = (Ca * xa - Da * wa) / Aa, Fa = (Ca * va - Da * ua) / Aa;
if (Ea >= -1e-9 && Ea <= 1 + 1e-9 && Fa >= -1e-9 && Fa <= 1 + 1e-9) return { x: qa.x + ua * Ea, z: qa.z + va * Ea, ang: Math.asin(Math.min(1, Ba)) * 180 / Math.PI, sobre: 0, s: Ea * ya };
return null;
}
if (Math.abs(Ca * va - Da * ua) / ya > 0.01) return null;
var Ga = (Ca * ua + Da * va) / ya, Ha = Ga + (wa * ua + xa * va) / ya, Ia = Math.max(0, Math.min(Ga, Ha)), Ja = Math.min(ya, Math.max(Ga, Ha));
if (Ja - Ia <= 0.01) return null;
var Ka = (Ia + Ja) / 2; return { x: qa.x + ua / ya * Ka, z: qa.z + va / ya * Ka, ang: 0, sobre: Ja - Ia, s: Ka };
}
function ca(qa, ra, sa, ta, ua, va) {
var wa = K(qa, z(ra), sa); if (wa.falhou != null) return null;
var xa = {}; va.familias.forEach(function (za) { xa[String(za.id)] = 1; });
var ya = {}; Object.keys(ra || {}).forEach(function (za) { ya[za] = ra[za]; });
ya.instalacoes = wa.instalacoes;
ya.familias = f(ra && ra.familias).filter(function (za) { return ua || !xa[String(za && za.id)]; }).concat(f(ta));
return ya;
}
function da(qa, ra, sa, ta) {
var ua = Y(); if (!ua || !ua.contexto || !ua.trecho) return null;
var va = null; try { va = ua.contexto(qa, ra, ta ? { obstaculos: ta } : {}); } catch (ya) { va = null; }
if (!va) return null;
var wa = y(z(qa).trechos), xa = {};
sa.forEach(function (ya) { var za = wa[String(ya)]; if (!za) return; f(ua.trecho(va, za)).forEach(function (Aa) { xa[Aa.tipo + "|" + Aa.obstaculo] = Aa.texto; }); });
return xa;
}
function ea(qa, ra, sa, ta) {
function ua(Ia, Ja) { return { x: Ia.x - Ja.x, y: Ia.y - Ja.y, z: Ia.z - Ja.z }; }
function va(Ia, Ja) { return Ia.x * Ja.x + Ia.y * Ja.y + Ia.z * Ja.z; }
function wa(Ia) { return Ia < 0 ? 0 : (Ia > 1 ? 1 : Ia); }
var xa = ua(ra, qa), ya = ua(ta, sa), za = ua(qa, sa), Aa = va(xa, xa), Ba = va(ya, ya), Ca = va(ya, za), Da, Ea;
if (Aa <= m * m && Ba <= m * m) return k(qa, sa);
if (Aa <= m * m) { Da = 0; Ea = wa(Ca / Ba); }
else {
var Fa = va(xa, za);
if (Ba <= m * m) { Ea = 0; Da = wa(-Fa / Aa); }
else {
var Ga = va(xa, ya), Ha = Aa * Ba - Ga * Ga;
Da = Ha > m * m ? wa((Ga * Ca - Fa * Ba) / Ha) : 0;
Ea = (Ga * Da + Ca) / Ba;
if (Ea < 0) { Ea = 0; Da = wa(-Fa / Aa); } else if (Ea > 1) { Ea = 1; Da = wa((Ga - Fa) / Aa); }
}
}
return k({ x: qa.x + xa.x * Da, y: qa.y + xa.y * Da, z: qa.z + xa.z * Da }, { x: sa.x + ya.x * Ea, y: sa.y + ya.y * Ea, z: sa.z + ya.z * Ea });
}
function fa(qa, ra, sa, ta, ua, va, wa) {
var xa = qa.B, ya = qa.E, za = sa === "p1" ? ta.slice() : ta.slice().reverse(), Aa = [], Ba = [], Ca;
var Da = ["juntaIni", "juntaFim", "pecaIni", "pecaFim", "partidoIni", "partidoFim", "continua"];
for (Ca = 0; Ca + 1 < za.length; Ca++) {
var Ea = ya._int.opCompleta(ra, za[Ca], za[Ca + 1]);
Da.forEach(function (Ia) { delete Ea[Ia]; });
var Fa = Ca === 0, Ga = Ca + 2 === za.length;
if (Fa) { ["juntaIni", "pecaIni", "partidoIni"].forEach(function (Ia) { if (ra[Ia] != null && ra[Ia] !== "" && ra[Ia] !== false) Ea[Ia] = j(ra[Ia]); }); }
if (Ga) { ["juntaFim", "pecaFim", "partidoFim"].forEach(function (Ia) { if (ra[Ia] != null && ra[Ia] !== "" && ra[Ia] !== false) Ea[Ia] = j(ra[Ia]); }); }
Ea.id = Ga ? ra.id : (xa.idLivre ? xa.idLivre(ua, ra.id, { sufixo: "-e", usados: va, ops: qa.hist }) : ra.id + "-e" + Ca);
va[Ea.id] = 1; Aa.push(Ea); Ba.push(Ea.id);
}
if (wa != null) { var Ha = sa === "p1" ? wa : ta.length - 1 - wa; if (Ha >= 1 && Ha <= Aa.length) Aa[Ha - 1].pecaFim = "curva_transposicao"; }
return { ops: Aa, ids: Ba };
}
function ga(qa, ra, sa, ta) {
var ua = b("HidTransp", "./biminsttransp.js"), va = [];
if (!ua) return { ok: false, motivo: "a regra da curva de transposição não carregou" };
for (var wa = 0; wa < ra.length; wa++) {
var xa = ra[wa], ya = ua.avaliar({ sistema: xa.t.sistema, material: xa.t.material, dn: xa.t.dn, cruzadoSistema: xa.outro.sistema, cruzadoDn: Math.round(xa.deOutro * 1000), horizontal: true, cos: sa, dy: 0, retaAntes: xa.antes, retaDepois: xa.depois, margem: ta });
if (ya.ok) return { ok: true, t: xa.t, outro: xa.outro, motivo: null };
va.push(ya.motivo);
}
return { ok: false, motivo: va[va.length - 1] || "sem regra" };
}
function ha(qa, ra) {
var sa = qa.B, ta = qa.E, ua = qa.famDepois[ra], va = function (cb) { return { ok: false, motivo: cb }; };
var wa = []; try { wa = f(sa.conectoresDoEstado({ familias: [ua] }, qa.aval)); } catch (cb) { return va("não deu para ler os pontos de ligação da louça"); }
var xa = wa.filter(function (cb) { return cb.sistema === "agua_fria"; }), ya = wa.filter(function (cb) { return cb.sistema === "agua_quente"; });
if (xa.length !== 1 || ya.length !== 1) return va("a louça não tem exatamente um ponto de água fria e um de água quente");
xa = xa[0]; ya = ya[0];
if (Math.abs(xa.y - ya.y) > U) return va("os pontos de água fria e quente estão em alturas diferentes");
var za = ca(sa, qa.estado, qa.ops, qa.famDepois, qa.copia, qa.sel); if (!za) return va("o estado depois do espelho não fechou");
var Aa = $(za), Ba = sa.TOL_CONECTOR;
function Ca(cb) { return Aa.filter(function (db) { return k(db.p1, cb) <= Ba || k(db.p2, cb) <= Ba || Z(cb, db.p1, db.p2) <= Ba; }); }
var Da = Ca(xa), Ea = Ca(ya);
if (Da.length !== 1 || Ea.length !== 1) return va("há mais de um tubo (ou nenhum) chegando num dos pontos da louça");
var Fa = Da[0], Ga = Ea[0];
if (Fa.sistema !== "agua_quente" || Ga.sistema !== "agua_fria") return va("os tubos que chegam não são um de água fria e um de água quente");
if (!qa.idsT[String(Fa.id)] || !qa.idsT[String(Ga.id)]) return va("um dos tubos que chegam não faz parte da seleção");
var Ha = k(Fa.p1, xa) <= Ba ? "p1" : (k(Fa.p2, xa) <= Ba ? "p2" : null), Ia = k(Ga.p1, ya) <= Ba ? "p1" : (k(Ga.p2, ya) <= Ba ? "p2" : null);
if (!Ha || !Ia) return va("um dos tubos passa pelo ponto da louça em vez de acabar nele");
if (!(Math.abs(Fa.p1.y - Fa.p2.y) <= U && Math.abs(Ga.p1.y - Ga.p2.y) <= U)) return va("o último trecho não é horizontal");
var Ja = Fa[_(Ha)], Ka = Ga[_(Ia)];
var La = { x: h(ya.x), y: i(g(Fa[Ha].y, ya.y)), z: h(ya.z) }, Ma = { x: h(xa.x), y: i(g(Ga[Ia].y, xa.y)), z: h(xa.z) };
var Na = Math.max(g(Fa.dn, 0), g(Ga.dn, 0)), Oa = b("HidRota", "./hidrota.js"), Pa = g(Oa && Oa.GEO && Oa.GEO.margemNo, 0.08), Qa = ta._int.deTubo(Fa), Ra = ta._int.deTubo(Ga);
function Sa(cb) { return String(Math.round(Math.abs(cb) * 1000) / 10).replace(".", ","); }
function Ta(cb, db, eb) {
var fb = db.x - cb.x, gb = db.z - cb.z, hb = eb.x - cb.x, ib = eb.z - cb.z, jb = Math.sqrt(fb * fb + gb * gb), kb = Math.sqrt(hb * hb + ib * ib);
if (!(jb > m) || kb < V) return null;
var lb = Math.acos(Math.max(-1, Math.min(1, (fb * hb + gb * ib) / (jb * kb)))) * 180 / Math.PI, mb = lb % S;
return { ang: lb, ok: lb <= 90 + T && Math.min(mb, S - mb) <= T };
}
var Ua = function (cb, db) { return { ok: false, motivo: cb, aplicavel: !!db }; };
function Va() {
var cb = Ta(Ja, Fa[Ha], La), db = Ta(Ka, Ga[Ia], Ma);
if (!cb || !db) return Ua("o trecho refeito ficaria curto demais");
if (!cb.ok || !db.ok) return Ua("o último trecho refeito ficaria a " + Math.round(Math.max(cb.ang, db.ang)) + "° do que era (só 45° e 90°)");
var eb = [];
var fb = Ha === "p1" ? La : { x: Fa.p1.x, y: Fa.p1.y, z: Fa.p1.z }, gb = Ha === "p2" ? La : { x: Fa.p2.x, y: Fa.p2.y, z: Fa.p2.z };
var hb = Ia === "p1" ? Ma : { x: Ga.p1.x, y: Ga.p1.y, z: Ga.p1.z }, ib = Ia === "p2" ? Ma : { x: Ga.p2.x, y: Ga.p2.y, z: Ga.p2.z };
eb.push(ta._int.opCompleta(Fa, fb, gb), ta._int.opCompleta(Ga, hb, ib));
var jb = ba(Ja, La, Ka, Ma), kb = null, lb = 0, mb = [Fa.id], nb = [Ga.id], ob = null;
if (jb && jb.sobre === 0) {
var pb = { x: h(jb.x), z: h(jb.z) }, qb = Math.abs(Math.cos(jb.ang * Math.PI / 180));
var rb = ja(pb, Ja), sb = ja(pb, La), tb = ja(pb, Ka), ub = ja(pb, Ma);
var vb = ga(sa, [{ t: Fa, outro: Ga, deOutro: Ra, antes: rb, depois: sb }, { t: Ga, outro: Fa, deOutro: Qa, antes: tb, depois: ub }], qb, sa.TOL);
if (vb.ok) {
var wb = E(qa.estado, {}); $(za).forEach(function (Qb) { wb[String(Qb.id)] = 1; });
var xb = vb.t === Fa, yb = vb.t, zb = xb ? Ha : Ia, Ab = xb ? La : Ma, Bb = xb ? Ja : Ka, Cb = { x: pb.x, y: Ab.y, z: pb.z };
var Db = f(qa.estado && qa.estado.instalacoes && qa.estado.instalacoes.acessorios).concat(f(za.instalacoes && za.instalacoes.acessorios));
if (Db.some(function (Qb) { return String(Qb.trecho) === String(yb.id) || (Qb.novoId != null && String(Qb.novoId) === String(yb.id)); })) return Ua("o tubo " + yb.id + " faz parte de um registro: a curva de transposição não o refaz", true);
var Eb = fa(qa, yb, zb, [Ab, Cb, { x: Bb.x, y: Bb.y, z: Bb.z }], za, wb, 1), Fb = xb ? Ga : Fa;
var Gb = xb ? eb[1] : eb[0];
var Hb = [Gb].concat(Eb.ops), Ib = Eb.ids, Jb = [Fb.id];
return { ok: true, ops: Hb, ids: Ib.concat(Jb), gQ: xb ? Ib : Jb, gF: xb ? Jb : Ib, joelhos: 0, curvas: 1, desvios: 0, desvio: { id: yb.id, tipo: "transposicao", qual: yb.sistema }, pecas: { curva_transposicao: 1 } };
}
ob = vb.motivo;
}
if (jb) {
var Kb = ta._int.estadoCom(za, eb); if (!Kb) return Ua("o editor recusaria a troca de conector", true);
var Lb = Math.max(Na / 1000 + W, Pa, (Qa + Ra) / 2 + 0.01);
var Mb = Math.max(0.2, Math.sin(jb.ang * Math.PI / 180)), Nb = [{ t: Fa, modo: "cima", outro: Ra }, { t: Ga, modo: "baixo", outro: Qa }], Ob = null, Pb = [];
Nb.forEach(function (Qb) {
if (Ob) return;
var Rb = Math.max(ta.COMP_DESLOCADO, Qb.outro / Mb + jb.sobre + 2 * Lb);
var Sb = ta.desvio(Kb, Qb.t.id, { ponto: { x: jb.x, z: jb.z } }, { modo: Qb.modo, afastamento: Lb, comprimento: Rb, avaliarFam: qa.aval, auditor: false, ops: qa.hist });
if (!Sb.ok) { Pb.push(Sb.motivo); return; }
var Tb = ia(Kb, Qb.t.id), Ub = ja(Tb.p1, Tb.p2), Vb = (Tb.p2.x - Tb.p1.x) / Ub, Wb = (Tb.p2.z - Tb.p1.z) / Ub, Xb = (jb.x - Tb.p1.x) * Vb + (jb.z - Tb.p1.z) * Wb;
var Yb = (Sb.pontos[2].x - Tb.p1.x) * Vb + (Sb.pontos[2].z - Tb.p1.z) * Wb, Zb = (Sb.pontos[3].x - Tb.p1.x) * Vb + (Sb.pontos[3].z - Tb.p1.z) * Wb, _b = Qb.outro / Mb / 2 + jb.sobre / 2;
if (Xb < Yb + _b - 1e-6 || Xb > Zb - _b + 1e-6) { Pb.push("a parte deslocada do desvio não cobriria o cruzamento"); return; }
Ob = { r: Sb, cd: Qb, a: Lb };
});
if (!Ob) return Ua("os dois tubos se cruzam no mesmo plano e o desvio de profundidade não coube (" + (Pb[0] || "sem espaço") + ")", true);
eb = eb.concat(Ob.r.ops); lb = 1; kb = { id: Ob.cd.t.id, modo: Ob.cd.modo, afastamento: Ob.a, tipo: "direto", motivoTransp: ob };
if (Ob.cd.t === Fa) mb = Ob.r.ids.slice(); else nb = Ob.r.ids.slice();
}
return { ok: true, ops: eb, ids: mb.concat(nb), gQ: mb, gF: nb, joelhos: 4 * lb, curvas: 0, desvios: lb, desvio: kb, pecas: { joelho45: 4 * lb } };
}
function Wa() {
var cb = Ja.x - xa.x, db = Ja.z - xa.z, eb = Ka.x - ya.x, fb = Ka.z - ya.z, gb = Math.sqrt(cb * cb + db * db), hb = Math.sqrt(eb * eb + fb * fb);
if (!(gb > m) || !(hb > m)) return Ua("o último trecho é curto demais");
var ib = { x: cb / gb, z: db / gb };
if ((eb * ib.x + fb * ib.z) / hb < 0.9999) return Ua("os dois últimos trechos não chegam paralelos à parede");
var jb = ya.x - xa.x, kb = ya.z - xa.z, lb = jb * ib.x + kb * ib.z;
if (Math.abs(lb) > 0.01) return Ua("os pontos de água fria e quente não estão alinhados em linha com a parede");
var mb = jb - lb * ib.x, nb = kb - lb * ib.z, ob = Math.sqrt(mb * mb + nb * nb);
if (ob < V) return Ua("os pontos de água fria e quente estão colados");
var pb = { x: mb / ob, z: nb / ob };
if (ob < (Qa + Ra) / 2 + 0.01) return Ua("os dois pontos ficam perto demais para os tubos passarem lado a lado");
var qb = f(qa.estado && qa.estado.instalacoes && qa.estado.instalacoes.acessorios).concat(f(za.instalacoes && za.instalacoes.acessorios));
if (qb.some(function (Sb) { return [Fa.id, Ga.id].some(function (Tb) { return String(Sb.trecho) === String(Tb) || (Sb.novoId != null && String(Sb.novoId) === String(Tb)); }); })) return Ua("um dos tubos faz parte de um registro: o cruzamento em degrau não o refaz", true);
if (Fa.continua || Ga.continua) return Ua("um dos tubos é uma espera (continua fora do modelo)", true);
var rb = La.y, sb = E(qa.estado, {}); $(za).forEach(function (Sb) { sb[String(Sb.id)] = 1; });
function tb(Sb, Tb, Ub) { return { x: h(xa.x + Sb * ib.x + Tb * pb.x), y: i(Ub), z: h(xa.z + Sb * ib.z + Tb * pb.z) }; }
var ub = Pa, vb = ub + ob + Pa, wb = ob * Math.SQRT2 / 2;
var xb = ga(sa, [{ t: Fa, outro: Ga, deOutro: Ra, antes: wb, depois: wb }, { t: Ga, outro: Fa, deOutro: Qa, antes: wb, depois: wb }], 0, sa.TOL);
if (xb.ok && gb >= vb - 1e-6 && hb >= vb - 1e-6) {
var yb = tb(ub + ob / 2, ob / 2, rb), zb = xb.t === Fa;
var Ab = [La, tb(ub, ob, rb), zb ? yb : null, tb(ub + ob, 0, rb), { x: Ja.x, y: Ja.y, z: Ja.z }].filter(function (Sb) { return Sb; });
var Bb = [Ma, tb(ub, 0, rb), zb ? null : yb, tb(ub + ob, ob, rb), { x: Ka.x, y: Ka.y, z: Ka.z }].filter(function (Sb) { return Sb; });
var Cb = fa(qa, Fa, Ha, Ab, za, sb, zb ? 2 : null), Db = fa(qa, Ga, Ia, Bb, za, sb, zb ? null : 2);
return { ok: true, ops: Cb.ops.concat(Db.ops), ids: Cb.ids.concat(Db.ids), gQ: Cb.ids, gF: Db.ids, joelhos: 4, curvas: 1, desvios: 0, desvio: { id: xb.t.id, tipo: "degrau-transposicao", qual: xb.t.sistema }, pecas: { joelho45: 4, curva_transposicao: 1 } };
}
var Eb = xb.ok ? "o último trecho é curto para a curva de transposição (precisa de " + Sa(vb) + " cm)" : xb.motivo;
var Fb = Math.max(Na / 1000 + W, Pa / Math.SQRT2, (Qa + Ra) / 2 + 0.01), Gb = Pa, Hb = Pa, Ib = Hb + Fb + Gb, Jb = Ib + ob + Gb + Fb, Kb = Jb + Pa, Lb = Ib + ob + Pa;
if (gb < Kb - 1e-6 || hb < Lb - 1e-6) return Ua("o último trecho é curto para o cruzamento em degrau (a quente tem " + Sa(gb) + " cm e precisa de " + Sa(Kb) + " cm; a fria tem " + Sa(hb) + " cm e precisa de " + Sa(Lb) + " cm)", true);
var Mb = rb + Fb, Nb = tb;
var Ob = [La, Nb(Hb, ob, rb), Nb(Hb + Fb, ob, Mb), Nb(Ib, ob, Mb), Nb(Ib + ob, 0, Mb), Nb(Ib + ob + Gb, 0, Mb), Nb(Jb, 0, rb), { x: Ja.x, y: Ja.y, z: Ja.z }];
var Pb = [Ma, Nb(Ib, 0, rb), Nb(Ib + ob, ob, rb), { x: Ka.x, y: Ka.y, z: Ka.z }];
var Qb = fa(qa, Fa, Ha, Ob, za, sb), Rb = fa(qa, Ga, Ia, Pb, za, sb);
return { ok: true, ops: Qb.ops.concat(Rb.ops), ids: Qb.ids.concat(Rb.ids), gQ: Qb.ids, gF: Rb.ids, joelhos: 8, curvas: 0, desvios: 1, desvio: { id: Fa.id, modo: "cima", afastamento: Fb, tipo: "degrau", motivoTransp: Eb }, pecas: { joelho45: 8 } };
}
function Xa(cb) {
var db = cb.ops, eb = cb.ids, fb = qa.ops.concat(db), gb = ca(sa, qa.estado, fb, qa.famDepois, qa.copia, qa.sel); if (!gb) return va("o estado depois da correção não fechou");
var hb = K(sa, qa.simBase, fb); if (hb.falhou != null) return va("o motor das instalações recusou a correção");
var ib = L(sa, { instalacoes: hb.instalacoes, familias: qa.famDepois }, qa.aval), jb = aa(qa.rAntes, qa.joelhos + cb.joelhos, qa.curvas + cb.curvas);
if (jb && !(jb.n === ib.n && jb.luvas === ib.luvas && jb.tipos === ib.tipos)) return va("a rede ficaria diferente da original (" + O(ib) + " em vez de " + O(jb) + ")");
var kb = sa.rede({ instalacoes: hb.instalacoes, familias: qa.famDepois }, qa.aval);
if (f(kb.conectoresLivres).some(function (rb) { return k(rb, xa) <= Ba || k(rb, ya) <= Ba; })) return va("um dos pontos da louça continuaria sem tubo");
if (f(kb.pontasLivres).some(function (rb) { return k(rb, La) <= Ba * 2 || k(rb, Ma) <= Ba * 2; })) return va("uma das pontas refeitas ficaria solta");
var lb = y(z(gb).trechos), mb = Infinity, nb = [];
$(gb).forEach(function (rb) { if (rb.pecaFim === "curva_transposicao") nb.push(rb.p2); if (rb.pecaIni === "curva_transposicao") nb.push(rb.p1); });
cb.gQ.forEach(function (rb) { cb.gF.forEach(function (sb) {
var tb = lb[String(rb)], ub = lb[String(sb)]; if (!tb || !ub) return;
if (nb.some(function (vb) { return Z(vb, tb.p1, tb.p2) <= sa.TOL && Z(vb, ub.p1, ub.p2) <= sa.TOL; })) return;
mb = Math.min(mb, ea(tb.p1, tb.p2, ub.p1, ub.p2)); }); });
if (mb < (Qa + Ra) / 2 - 1e-6) return va("os dois tubos se tocam no cruzamento (" + Sa(mb) + " cm entre os eixos)");
var ob = da(za, qa.aval, [Fa.id, Ga.id], qa.obstaculos), pb = da(gb, qa.aval, eb, qa.obstaculos), qb = [];
if (ob && pb) Object.keys(pb).forEach(function (rb) { if (!(rb in ob)) qb.push(pb[rb]); });
if (qb.length) return va("a correção " + qb[0]);
return { ok: true, ops: db, joelhos: cb.joelhos, curvas: cb.curvas, desvios: cb.desvios, desvio: cb.desvio, pecas: cb.pecas, ids: eb, conflitosConferidos: !!(ob && pb) };
}
var Ya = [], Za = null;
var _a = [Va, Wa];
for (var $a = 0; $a < _a.length; $a++) {
var ab = _a[$a](), bb;
if (!ab.ok) { Ya.push(ab.motivo); if (ab.aplicavel && Za == null) Za = ab.motivo; continue; }
bb = Xa(ab); if (bb.ok) return bb;
Ya.push(bb.motivo); if (Za == null) Za = bb.motivo;
}
return va(Za || Ya[0] || "sem espaço para corrigir");
}
function ia(qa, ra) { return y(z(qa).trechos)[String(ra)]; }
function ja(qa, ra) { var sa = qa.x - ra.x, ta = qa.z - ra.z; return Math.sqrt(sa * sa + ta * ta); }
function ka(qa, ra) {
var sa = { corrigidas: [], pendentes: [], ops: [], nDesvios: 0, joelhos: 0, curvas: 0 };
ra.forEach(function (ta) {
if (!qa.podeCorrigir) { sa.pendentes.push({ nome: ta.nome, motivo: "o espelho gravado antes de 02/12/2026 (sem T.v = 2) não é refeito" }); return; }
if (!qa.E || !qa.E._int) { sa.pendentes.push({ nome: ta.nome, motivo: "o motor de edição de tubos não está carregado" }); return; }
var ua = {}; Object.keys(qa).forEach(function (wa) { ua[wa] = qa[wa]; }); ua.ops = qa.ops.concat(sa.ops); ua.joelhos = sa.joelhos; ua.curvas = sa.curvas;
var va; try { va = ha(ua, ta.i); } catch (wa) { va = { ok: false, motivo: "erro ao corrigir (" + (wa && wa.message ? wa.message : wa) + ")" }; }
if (va.ok) { sa.corrigidas.push({ nome: ta.nome, desvio: va.desvio, pecas: va.pecas, conflitosConferidos: va.conflitosConferidos }); sa.ops = sa.ops.concat(va.ops); sa.nDesvios += va.desvios; sa.joelhos += va.joelhos; sa.curvas += va.curvas; }
else sa.pendentes.push({ nome: ta.nome, motivo: va.motivo });
});
return sa;
}
function la(qa, ra, sa, ta, ua) {
ua = ua || {};
var va = c(), wa = d();
if (!va || !wa) return u("O motor das instalações ou o de precisão não carregou.");
if (!wa.validaT(sa)) return u("Transformação inválida.");
var xa = ta === "copiar", ya = g(ua.dy, 0), za = w(sa, ya), Aa = [], Ba = ua.avaliarFam || null;
var Ca = C(qa, ra);
if (sa.tipo === "girar" && !x(g(sa.graus, 0))) {
var Da = Ca.trechos.length + Ca.acessorios.length;
if (Da) Aa.push("Ângulo de tubo só 45° ou 90°: " + v(Da, "tubo/registro ficou", "tubos/registros ficaram") + " de fora do giro de " + String(h(sa.graus)).replace(".", ",") + "°.");
Ca.trechos = []; Ca.acessorios = [];
}
if (!D(Ca)) return { ok: true, vazio: true, ops: [], avisos: Aa, mapaIds: {}, resumo: "", soltas: 0, itens: { trechos: 0, pecas: 0, acessorios: 0 } };
var Ea = E(qa, ua.usados || {}), Fa = {}, Ga = [], Ha = Ca.porT;
var Ia = {}, Ja = [], Ka = [];
Ca.acessorios.forEach(function (kb) {
var lb = Ha[String(kb.trecho)], mb = Ha[String(kb.novoId)], nb = lb && mb && Ca.trechos.indexOf(lb) >= 0 && Ca.trechos.indexOf(mb) >= 0;
if (nb && A(kb, Ha)) { Ja.push({ a: kb, t: lb, nv: mb }); Ia[String(lb.id)] = 1; Ia[String(mb.id)] = 1; }
else Ka.push(kb);
});
if (xa) {
Ca.trechos.forEach(function (kb) { Fa[String(kb.id)] = F(Ea, kb.id, qa, ua.ops); });
Ca.pecas.forEach(function (kb) { Fa[String(kb.id)] = F(Ea, kb.id, qa, ua.ops); });
Ca.acessorios.forEach(function (kb) { Fa[String(kb.id)] = F(Ea, kb.id, qa, ua.ops); });
} else {
[].concat(Ca.trechos, Ca.pecas, Ca.acessorios).forEach(function (kb) { Fa[String(kb.id)] = String(kb.id); });
}
var La = Ka.filter(function (kb) { return xa || !A(kb, Ha); });
if (!xa) {
var Ma = Ka.filter(function (kb) { return A(kb, Ha); });
Ma.forEach(function (kb) { Aa.push("O registro " + kb.id + " não andou: selecione também os dois tubos que ele divide."); });
Ca.acessorios = Ca.acessorios.filter(function (kb) { return Ma.indexOf(kb) < 0; });
}
if (xa) Ka.filter(function (kb) { return A(kb, Ha); }).forEach(function (kb) { Aa.push("O registro " + kb.id + " foi copiado sem o tubo (os dois tubos que ele divide não estavam na seleção): fica solto."); });
if (!xa) {
Ja.forEach(function (kb) { Ga.push({ op: "apagar", id: kb.a.id }); });
La.forEach(function (kb) { Ga.push({ op: "apagar", id: kb.id }); });
}
Ca.trechos.forEach(function (kb) {
if (Ia[String(kb.id)]) return;
Ga.push(G(kb, Fa[String(kb.id)], za.pt(kb.p1), za.pt(kb.p2), za, xa, Fa));
});
var Na = [];
Ja.forEach(function (kb) {
var lb = G(kb.t, Fa[String(kb.t.id)], za.pt(kb.t.p1), za.pt(kb.nv.p2), za, xa, Fa);
["juntaFim", "pecaFim", "partidoFim"].forEach(function (qb) { if (kb.nv[qb] !== undefined) lb[qb] = j(kb.nv[qb]); else delete lb[qb]; });
delete lb.continua;
var mb = kb.t.continua, nb = kb.nv.continua, ob = mb === "p1" || mb === "ambos", pb = nb === "p2" || nb === "ambos";
if (ob || pb) lb.continua = ob && pb ? "ambos" : (ob ? "p1" : "p2");
Ga.push(lb); Na.push(kb);
});
Ca.pecas.forEach(function (kb) { Ga.push(H(kb, Fa[String(kb.id)], za, xa)); });
Ja.forEach(function (kb) { Ga.push(J(kb.a, Fa[String(kb.a.id)], za, { trecho: Fa[String(kb.t.id)], novoId: Fa[String(kb.nv.id)] })); });
La.forEach(function (kb) { Ga.push(J(kb, Fa[String(kb.id)], za, null)); });
if (ya !== 0) {
var Oa = e(), Pa = ua.niveis || null;
if (!Pa) { try { Pa = a.BimEdit && a.BimEdit.niveisAtuais ? a.BimEdit.niveisAtuais() : null; } catch (kb) { Pa = null; } }
Ga.forEach(function (kb) {
if (!kb || kb.nivelId == null || kb.nivelId === "") return;
var lb = kb.op === "trecho" && kb.p1 && kb.p2 ? [kb.p1.y, kb.p2.y] : (kb.op === "peca" ? [kb.y] : null);
if (lb && !(Oa && Oa.marcaVale && Oa.marcaVale(kb.nivelId, lb, Pa))) delete kb.nivelId;
});
}
var Qa = { trechos: Ca.trechos.map(j), pecas: Ca.pecas.map(j), acessorios: Ca.acessorios.map(j) };
var Ra = xa ? {} : Qa, Sa = K(va, Ra, Ga);
if (Sa.falhou != null) return u("O motor das instalações recusou a operação " + (Sa.falhou + 1) + " (" + Sa.op.op + " " + (Sa.op.id != null ? Sa.op.id : "") + "): nada foi alterado.");
var Ta = y(Sa.instalacoes.trechos), Ua = [];
Ja.forEach(function (kb) {
[[kb.t, "t"], [kb.nv, "nv"]].forEach(function (lb) {
var mb = lb[0], nb = Ta[Fa[String(mb.id)]]; if (!nb) return;
var ob = { op: "instAlterar", id: Fa[String(mb.id)] }, pb = false;
r.forEach(function (qb) {
var rb = /Ini$/.test(qb) ? "ini" : (/Fim$/.test(qb) ? "fim" : "ambos");
if (lb[1] === "t" ? rb === "ini" : rb === "fim") return;
var sb = mb[qb], tb = nb[qb];
if (JSON.stringify(sb) === JSON.stringify(tb)) return;
ob[qb] = sb === undefined ? t[qb] : j(sb); pb = true;
});
if (pb) Ua.push(ob);
});
});
if (Ua.length) {
Ua.forEach(function (kb) { Ga.push(kb); });
Sa = K(va, Ra, Ga);
if (Sa.falhou != null) return u("O motor das instalações recusou o ajuste das pontas do registro: nada foi alterado.");
}
var Va = Ca.familias.map(j), Wa = Ca.familias.map(function (kb) {
var lb = wa.transformarEl("familia", kb, sa); lb.y = i(g(kb.y, 0) + ya); if (xa) lb.id = String(kb.id) + "~c"; return lb;
});
var Xa = null, Ya = null, Za = true, _a = null;
try { Xa = L(va, { instalacoes: Qa, familias: Va }, Ba); } catch (kb) { Xa = null; }
if (za.espelha && Ca.trechos.length && Xa) {
var $a = R(va, Ca, Va, Wa, za, Ba);
if ($a.length) {
var ab = {}; Ga.forEach(function (kb) { if (kb.op === "trecho") ab[String(kb.id)] = 1; if (kb.op === "acessorio" && kb.novoId != null) ab[String(kb.novoId)] = 1; });
_a = ka({ B: va, E: X(), estado: qa, ops: Ga, famDepois: Wa, copia: xa, sel: Ca, aval: Ba, idsT: ab, rAntes: Xa, simBase: Ra,
obstaculos: ua.obstaculos, hist: ua.ops, podeCorrigir: sa.v === 2 }, $a);
if (_a.ops.length) { Ga = Ga.concat(_a.ops); Sa = K(va, Ra, Ga); }
}
}
try {
var bb = _a && (_a.joelhos || _a.curvas) ? aa(Xa, _a.joelhos, _a.curvas) : Xa;
Ya = L(va, { instalacoes: Sa.instalacoes, familias: Wa }, Ba);
Za = M(bb, Ya);
if (bb && !Za) Aa.push("A " + (xa ? "cópia" : "seleção movida") + " não ficou com as mesmas conexões da original (antes: " + O(bb) + "; depois: " + O(Ya) + "): confira os tubos ligados às louças e às peças.");
} catch (kb) { Xa = Ya = null; }
if (_a) {
var cb = _a.corrigidas.length, db = _a.pendentes.length, eb = [];
Aa.push("No espelho a água fria e a quente trocam de lado: " + (cb ? v(cb, "louça corrigida", "louças corrigidas") + " sozinha" + (cb > 1 ? "s" : "") + " (cada tubo foi para o ponto certo)" : "nenhuma louça foi corrigida sozinha") + "; " + (db ? (db === 1 ? "1 ficou para conferir" : db + " ficaram para conferir") : "nenhuma ficou para conferir") + ".");
_a.corrigidas.forEach(function (kb) {
var lb = kb.desvio; if (!lb) return;
var mb = function (nb) { return String(Math.round(nb * 1000) / 10).replace(".", ","); };
if (lb.tipo === "transposicao") Aa.push("Em " + kb.nome + " a fria e a quente se cruzam na parede: o tubo de " + (lb.qual === "agua_fria" ? "água fria" : "água quente") + " leva UMA curva de transposição no cruzamento (o outro passa pelo vão do arco): 1 peça, nenhum desvio.");
else if (lb.tipo === "degrau-transposicao") Aa.push("Em " + kb.nome + " a fria e a quente se cruzam na parede (pontos muito juntos: cruzamento em degrau, só 45° e 90°): 4 joelhos de 45° + UMA curva de transposição no tubo de " + (lb.qual === "agua_fria" ? "água fria" : "água quente") + " = 5 peças.");
else Aa.push("Em " + kb.nome + " a fria e a quente se cruzam na parede" + (lb.tipo === "degrau" ? " (pontos muito juntos: cruzamento em degrau, só 45° e 90°, " + kb.pecas.joelho45 + " joelhos de 45° — a quente tem 6, a fria 2)" : "") + ": o tubo de " + (lb.modo === "cima" ? "água quente passa por cima" : "água fria passa por baixo") + " do outro, " + (lb.tipo === "degrau" ? "com " : "num desvio de ") + mb(lb.afastamento) + " cm" + (lb.tipo === "degrau" ? " de subida" : "") + (lb.motivoTransp ? "; a curva de transposição não serve: " + String(lb.motivoTransp).replace(/\.$/, "") : "") + ".");
});
_a.pendentes.forEach(function (kb) {
if (eb.indexOf(kb.nome) >= 0) return; eb.push(kb.nome);
Aa.push("No espelho a louça não é espelhada: a água fria e a quente de " + kb.nome + " trocam de lado — religue com Ligar A→B (" + kb.motivo + ").");
});
}
var fb = Q(qa, Ca, Ba), gb = fb.pontas + (xa ? 0 : fb.pecas);
if (gb) Aa.push(xa ? v(gb, "ponta ficou solta na cópia", "pontas ficaram soltas na cópia") + ": ligue com Ligar A→B."
: v(gb, "ligação com o que ficou parado foi cortada", "ligações com o que ficou parado foram cortadas") + ": ligue com Ligar A→B.");
var hb = null;
if (xa && !ua.semTudo) {
hb = ma(qa, Ga, "cópia", Ba, Wa);
if (Xa && hb && hb.depois.n !== hb.antes.n + Xa.n + (_a ? _a.joelhos + _a.curvas : 0)) Aa.push("A cópia encosta no que já estava no desenho: a rede ficou com " + N(hb.depois.n - hb.antes.n - Xa.n - (_a ? _a.joelhos + _a.curvas : 0)) + " do que o esperado — confira se ela não caiu em cima de outro tubo.");
}
var ib = { trechos: Ca.trechos.length, pecas: Ca.pecas.length, acessorios: Ca.acessorios.length }, jb = [];
if (ib.trechos) jb.push(v(ib.trechos, "tubo", "tubos"));
if (ib.pecas) jb.push(v(ib.pecas, "peça", "peças"));
if (ib.acessorios) jb.push(v(ib.acessorios, "registro", "registros"));
return { ok: true, ops: Ga, avisos: Aa, mapaIds: xa ? Fa : {}, resumo: jb.join(", "), soltas: gb, itens: ib,
rede: Xa ? { antes: Xa, depois: Ya, igual: Za } : null, tudo: hb, extraN: _a ? _a.joelhos + _a.curvas : 0,
afaq: _a ? { corrigidas: _a.corrigidas.map(function (kb) { return kb.nome; }), pendentes: _a.pendentes.map(function (kb) { return kb.nome; }), motivos: _a.pendentes.map(function (kb) { return kb.motivo; }), desvios: _a.nDesvios, joelhos: _a.joelhos, curvas: _a.curvas, pecas: _a.corrigidas.map(function (kb) { return kb.pecas; }) } : null, usados: Ea, estadoDepois: { instalacoes: Sa.instalacoes, familias: Wa } };
}
function ma(qa, ra, sa, ta, ua) {
var va = c(); if (!va || !ra.length) return null;
try {
var wa = z(qa), xa = L(va, qa, ta), ya = K(va, wa, ra);
if (ya.falhou != null) return null;
var za = {}; Object.keys(qa || {}).forEach(function (Ba) { za[Ba] = qa[Ba]; });
za.instalacoes = ya.instalacoes; za.familias = f(qa && qa.familias).concat(f(ua));
var Aa = L(va, za, ta);
return { antes: xa, depois: Aa, rotulo: sa };
} catch (Ba) { return null; }
}
function na(qa, ra, sa, ta) {
ta = ta || {};
var ua = d(); if (!ua || !ua.passosMatriz) return u("O motor de precisão não carregou.");
var va = ua.passosMatriz(sa || {}), wa = E(qa, ta.usados || {}), xa = [], ya = [], za = [], Aa = null, Ba = 0, Ca = [], Da = true, Ea = true, Fa = "", Ga = 0;
for (var Ha = 0; Ha < va.length; Ha++) {
var Ia = la(qa, ra, va[Ha], "copiar", { avaliarFam: ta.avaliarFam, usados: wa, dy: g(ta.dy, 0) * (Ha + 1), semTudo: true, ops: ta.ops });
if (!Ia.ok) return Ia;
if (Ia.vazio && !Ia.ops.length) { Ia.avisos.forEach(function (Ka) { if (za.indexOf(Ka) < 0) za.push(Ka); }); continue; }
Ea = false; Aa = Ia.itens; Fa = Ia.resumo; Ba = Ia.soltas;
Ia.ops.forEach(function (Ka) { xa.push(Ka); }); ya.push(Ia.mapaIds);
if (Ia.rede && !Ia.rede.igual) Da = false;
if (Ia.rede) Ga += Ia.rede.antes.n + (Ia.extraN || 0);
Ia.avisos.forEach(function (Ka) { if (za.indexOf(Ka) < 0) za.push(Ka); });
if (Ia.estadoDepois) f(Ia.estadoDepois.familias).forEach(function (Ka) { Ca.push(Ka); });
}
if (Ea) return { ok: true, vazio: true, ops: [], avisos: za, mapaIds: [], resumo: "", soltas: 0, itens: { trechos: 0, pecas: 0, acessorios: 0 } };
var Ja = ma(qa, xa, "matriz", ta.avaliarFam || null, Ca);
if (Ja && Ja.depois.n !== Ja.antes.n + Ga) za.push("A matriz encosta no que já estava no desenho: a rede ficou com " + N(Ja.depois.n - Ja.antes.n - Ga) + " do que o esperado — confira se alguma cópia não caiu em cima de outro tubo.");
return { ok: true, ops: xa, avisos: za, mapaIds: ya, resumo: Fa, soltas: Ba, itens: Aa, passos: va.length, igual: Da, tudo: Ja, usados: wa };
}
function oa(qa, ra, sa, ta) {
var ua = d(); if (!ua || !ua.validaT(sa)) return [];
ta = ta || {};
var va = C(qa, ra), wa = w(sa, 0), xa = [];
if (sa.tipo === "girar" && !x(g(sa.graus, 0))) { va.trechos = []; va.acessorios = []; }
va.trechos.forEach(function (ya) { var za = wa.pt(ya.p1), Aa = wa.pt(ya.p2); xa.push([{ x: za.x, z: za.z }, { x: Aa.x, z: Aa.z }]); });
va.pecas.forEach(function (ya) {
var za = wa.pt({ x: ya.x, y: ya.y, z: ya.z });
xa.push([{ x: za.x - p, z: za.z }, { x: za.x + p, z: za.z }], [{ x: za.x, z: za.z - p }, { x: za.x, z: za.z + p }]);
});
return xa;
}
var pa = {
VERSAO: 1, opsTransformar: la, opsMatriz: na, idsInstalacao: B, segmentos: oa,
_int: { colher: C, gerarId: F, intacto: A, aplicar: K, resumoRede: L, contarFora: Q, conferirTudo: ma, multiploDoPasso: x, motorT: w }
};
a.HidTransformar = pa;
if (typeof module !== "undefined" && module.exports) module.exports = pa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
