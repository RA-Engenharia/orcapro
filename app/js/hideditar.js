/*RA:a9f6883cfd79209a9c9b3d558ea6b364:0e04c329402b160fefe0378119f5d55b*/
(function (a) {
"use strict";
function b(xa, ya) { if (a[xa]) return a[xa]; if (typeof require === "function") { try { return require(ya); } catch (za) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d(xa) { return Array.isArray(xa) ? xa : []; }
function e(xa, ya) { if (xa === null || xa === undefined || xa === "") return ya; var za = Number(xa); return isFinite(za) ? za : ya; }
function f(xa) { return Math.round(xa * 10000) / 10000; }
function g(xa) { return Math.round(xa * 1e6) / 1e6; }
function h(xa) { return JSON.parse(JSON.stringify(xa)); }
function i(xa, ya) { var za = xa.x - ya.x, Aa = xa.y - ya.y, Ba = xa.z - ya.z; return Math.sqrt(za * za + Aa * Aa + Ba * Ba); }
function j(xa, ya) { var za = xa.x - ya.x, Aa = xa.z - ya.z; return Math.sqrt(za * za + Aa * Aa); }
function k(xa) { return String(Math.round(Math.abs(xa) * 1000) / 10).replace(".", ","); }
function l(xa) { return String(Math.round(xa * 100) / 100).replace(".", ","); }
function m(xa) { return xa.length > 1 ? xa.slice(0, -1).join(", ") + " e " + xa[xa.length - 1] : String(xa[0]); }
function n(xa) { return String(Math.round(xa * 1000) / 1000).replace(".", ","); }
function o(xa, ya) { return l(xa) === l(ya) ? n(xa) : l(xa); }
function p(xa, ya) { var za = l(xa) === l(ya); return (za ? n(xa) : l(xa)) + "% → " + (za ? n(ya) : l(ya)) + "%"; }
function q(xa, ya, za) { return xa > 0 && n(ya / xa * 100) === n(za / xa * 100) ? ": " + String(Math.max(0.1, Math.round((ya - za) * 1e4) / 10)).replace(".", ",") + " mm de queda a menos" : ""; }
function r(xa, ya) { var za = l(xa) === l(ya); return "de " + (za ? n(xa) : l(xa)) + "% para " + (za ? n(ya) : l(ya)) + "%"; }
var s = 0.05;
var t = 0.30;
var u = 0.08;
var v = 0.03;
var w = 0.9994;
var x = 0.5;
var y = { eletrica: 1, ar: 1, frigorigeno: 1, bandeja: 1 };
var z = { agua_fria: 1, agua_quente: 1 };
var A = ["comprimento", "comprimentoH", "desnivel", "inclinacao", "vertical", "diametro", "avisos", "aplicacaoAuto"];
var B = ["continua", "juntaIni", "juntaFim", "pecaIni", "pecaFim", "partidoIni", "partidoFim"];
function C() { var xa = b("HidRota", "./hidrota.js"); return (xa && xa.GEO) || {}; }
function D() { return e(C().margemNo, u); }
function E() { return e(C().folga, v); }
function F(xa, ya) { return { ok: false, motivo: xa, erro: xa, ops: [], avisos: d(ya), ids: [], apagados: [], mensagem: xa }; }
function G(xa) { return String(xa == null ? "" : xa).replace(/^edit:/, ""); }
function H(xa) { return d(xa && xa.instalacoes && xa.instalacoes.trechos); }
function I(xa) { var ya = {}; H(xa).forEach(function (za) { ya[za.id] = za; }); return ya; }
function J(xa) { var ya = c(); return (ya && ya.SISTEMAS[xa] && ya.SISTEMAS[xa].nome ? ya.SISTEMAS[xa].nome : String(xa)).toLowerCase(); }
function K(xa) { var ya = c(); return !!(ya && ya.SISTEMAS[xa] && ya.SISTEMAS[xa].gravidade); }
function L(xa) {
var ya = b("BimInstGeo", "./biminstgeo.js");
try { var za = ya && ya.cotasTubo ? ya.cotasTubo(xa.material, xa.dn) : null; if (za && za.de > 0) return za.de / 1000; } catch (Aa) {}
return e(xa.dn, 0) / 1000;
}
function M(xa, ya) {
var za = c(); if (!xa) return "Tubo " + ya + " não encontrado nas instalações.";
if (y[xa.sistema]) return "Editar tubo vale para o hidrossanitário (o " + ya + " é de " + J(xa.sistema) + ").";
var Aa = za.MATERIAIS && za.MATERIAIS[xa.material];
if (Aa && (Aa.flexivel || Aa.secao)) return "O tubo " + ya + " é " + (Aa.flexivel ? "flexível" : "de seção retangular") + ": a ferramenta vale para tubo rígido redondo.";
return null;
}
function N(xa, ya, za) {
var Aa = { op: "trecho" };
Object.keys(xa).forEach(function (Ba) { if (A.indexOf(Ba) < 0 && xa[Ba] !== undefined) Aa[Ba] = h(xa[Ba]); });
Aa.p1 = { x: ya.x, y: ya.y, z: ya.z }; Aa.p2 = { x: za.x, y: za.y, z: za.z };
if (xa.aplicacaoAuto) delete Aa.aplicacao;
return Aa;
}
function O(xa) { B.forEach(function (ya) { delete xa[ya]; }); return xa; }
function P(xa, ya, za, Aa) {
var Ba = za === "p1" ? "Ini" : "Fim", Ca = Aa === "p1" ? "Ini" : "Fim";
["junta", "peca", "partido"].forEach(function (Da) { var Ea = ya[Da + Ba]; if (Ea != null && Ea !== "" && Ea !== false) xa[Da + Ca] = Ea; });
if (ya.continua === "ambos" || ya.continua === za) xa.continua = xa.continua && xa.continua !== Aa ? "ambos" : Aa;
}
function Q(xa, ya, za) {
var Aa = c(); if (Aa && Aa.idLivre) return Aa.idLivre(za, ya, { sufixo: "-e", usados: xa });
for (var Ba = 1; Ba < 10000; Ba++) { var Ca = ya + "-e" + Ba; if (!xa[Ca]) { xa[Ca] = 1; return Ca; } }
return ya + "-e" + Date.now().toString(36);
}
function R(xa, ya) {
var za = {}; H(xa).forEach(function (Da) { za[Da.id] = 1; });
var Aa = (xa && xa.instalacoes) || {};
d(Aa.pecas).forEach(function (Da) { za[Da.id] = 1; }); d(Aa.acessorios).forEach(function (Da) { za[Da.id] = 1; });
var Ba = c(); if (Ba && Ba.idsCitados && d(ya).length) { var Ca = Ba.idsCitados(null, ya); Object.keys(Ca).forEach(function (Da) { za[Da] = 1; }); }
return za;
}
function S(xa, ya) {
var za = c(), Aa = (xa && xa.instalacoes) || {}, Ba = za.novoEstado();
d(Aa.trechos).forEach(function (Ga) { Ba.trechos[Ga.id] = h(Ga); Ba.ordemT.push(Ga.id); });
d(Aa.pecas).forEach(function (Ga) { Ba.pecas[Ga.id] = h(Ga); Ba.ordemP.push(Ga.id); });
d(Aa.acessorios).forEach(function (Ga) { Ba.acessorios[Ga.id] = h(Ga); Ba.ordemAc.push(Ga.id); });
for (var Ca = 0; Ca < ya.length; Ca++) if (!za.aplicarOp(Ba, ya[Ca])) return null;
var Da = za.fechar(Ba), Ea = {};
Object.keys(Aa).forEach(function (Ga) { Ea[Ga] = Aa[Ga]; });
Ea.trechos = Da.trechos; Ea.pecas = Da.pecas;
if (Da.acessorios) Ea.acessorios = Da.acessorios; else delete Ea.acessorios;
var Fa = {}; Object.keys(xa || {}).forEach(function (Ga) { Fa[Ga] = xa[Ga]; });
Fa.instalacoes = Ea;
return Fa;
}
function T(xa, ya) {
var za = c().rede(xa, ya || null), Aa = {}, Ba = 0;
d(za.conexoes).forEach(function (Ca) { if (Ca.juntaDe != null) return; Aa[Ca.tipo] = (Aa[Ca.tipo] || 0) + 1; Ba++; });
return { n: Ba, luvasQto: d(za.luvasQto).length, livres: d(za.pontasLivres).length, tipos: Aa, R: za };
}
function U(xa, ya, za) { return d(xa.conexoes).filter(function (Aa) { return i(Aa, ya) <= za; }); }
function V(xa, ya) {
var za = {}; d(xa.avisos).forEach(function (Aa) { za[String(Aa.texto || Aa)] = 1; });
return d(ya.avisos).map(function (Aa) { return String(Aa.texto || Aa); }).filter(function (Aa) { return !za[Aa]; });
}
function W(xa, ya, za, Aa, Ba) {
var Ca = Ba && Ba.auditor === false ? null : b("HidCriterios", "./hidcriterios.js"), Da = { falha: null, avisos: [] };
if (!Ca || !Ca.auditar || !Ca.doEstado) return Da;
try {
var Ea = function (Ia) { return Ia.regra + "|" + d(Ia.ids).join(",") + "|" + (Ia.obstaculo || ""); };
var Fa = Ca.doEstado(xa, Aa, { escopo: za }), Ga = Ca.doEstado(ya, Aa, { escopo: za });
if (Ba && Ba.obstaculos) { Fa.obstaculos = Ba.obstaculos; Ga.obstaculos = Ba.obstaculos; }
var Ha = {}; d((Ca.auditar(Fa) || {}).apontamentos).forEach(function (Ia) { Ha[Ea(Ia)] = 1; });
d((Ca.auditar(Ga) || {}).apontamentos).forEach(function (Ia) {
if (Ha[Ea(Ia)] || Da.falha) return;
if (Ia.gravidade === "dura") Da.falha = String(Ia.texto || Ia.titulo).replace(/\.$/, "");
else Da.avisos.push(Ia.titulo + ": " + Ia.texto);
});
} catch (Ia) { Da.avisos.push("O auditor de projetista não rodou (" + (Ia && Ia.message ? Ia.message : Ia) + "): confira viga, pilar e abertura à mão."); }
return Da;
}
function X(xa, ya) {
var za = xa.comprimento, Aa = za > 0 ? ya / za : 0;
return { x: f(xa.p1.x + (xa.p2.x - xa.p1.x) * Aa), y: g(xa.p1.y + (xa.p2.y - xa.p1.y) * Aa), z: f(xa.p1.z + (xa.p2.z - xa.p1.z) * Aa) };
}
function Y(xa, ya) {
var za = xa.comprimentoH; if (!(za > 0.01)) return null;
var Aa = (xa.p2.x - xa.p1.x) / za, Ba = (xa.p2.z - xa.p1.z) / za;
var Ca = (ya.x - xa.p1.x) * Aa + (ya.z - xa.p1.z) * Ba;
return Ca * xa.comprimento / za;
}
function Z(xa, ya, za, Aa) {
var Ba = d(xa.instalacoes.acessorios);
var Ca = Ba.some(function (Ha) { return String(Ha.trecho) === String(ya.id); });
var Da = Ba.some(function (Ha) { return Ha.novoId != null && String(Ha.novoId) === String(ya.id); });
if (Ca && Da) return { erro: "O tubo " + ya.id + " está entre dois registros: divida só depois de apagar um deles." };
var Ea = N(ya, ya.p1, za), Fa = N(ya, za, ya.p2), Ga = Q(Aa, ya.id, xa);
O(Ea); O(Fa);
P(Ea, ya, "p1", "p1"); P(Fa, ya, "p2", "p2");
if (Ca) { Fa.id = ya.id; Ea.id = Ga; } else { Ea.id = ya.id; Fa.id = Ga; }
return { ops: [Ea, Fa], idP1: Ea.id, idP2: Fa.id };
}
function _(xa, ya) {
ya = ya || {}; var za = xa.comprimento, Aa = null, Ba = null;
if (ya.distancia != null) {
var Ca = e(ya.distancia, NaN); if (!(Ca > 0)) return { erro: "Informe a distância (maior que zero)." };
var Da = ya.daPonta || "p1";
if (Da === "perto") {
var Ea = ya.ponto ? Y(xa, ya.ponto) : null;
Da = Ea != null && Ea > za / 2 ? "p2" : "p1";
}
Aa = Da === "p2" ? za - Ca : Ca; Ba = Da;
} else if (ya.ponto) {
Aa = Y(xa, ya.ponto);
if (Aa == null) return { erro: "O tubo está na vertical: informe a distância a partir de uma ponta." };
} else if (ya.fracao != null) { Aa = za * e(ya.fracao, 0.5); }
else Aa = za / 2;
return { s: Aa, de: Ba };
}
function $(xa, ya, za, Aa) {
Aa = Aa || {}; ya = G(ya);
var Ba = c(); if (!Ba) return F("O motor das instalações não está carregado.");
var Ca = I(xa)[ya], Da = M(Ca, ya); if (Da) return F(Da);
var Ea = _(Ca, za); if (Ea.erro) return F(Ea.erro);
var Fa = Ca.comprimento, Ga = Ea.s, Ha = e(Aa.minimo, s);
if (!(Ga >= Ha - 1e-9 && Ga <= Fa - Ha + 1e-9))
return F("Não dá para dividir ali: o tubo " + ya + " tem " + k(Fa) + " cm e o corte ficaria a " + k(Math.min(Ga, Fa - Ga) > 0 ? Math.min(Ga, Fa - Ga) : 0) + " cm de uma ponta (mínimo " + k(Ha) + " cm de cada lado).");
var Ia = X(Ca, Ga), Ja = R(xa, Aa.ops), Ka = Z(xa, Ca, Ia, Ja);
if (Ka.erro) return F(Ka.erro);
var La = Ka.ops[0], Ma = Ka.ops[1];
if (!Aa.semMarca) { La.partidoFim = true; Ma.partidoIni = true; }
var Na = [La, Ma], Oa = S(xa, Na); if (!Oa) return F("O editor recusaria a divisão (geometria inválida).");
var Pa = T(xa, Aa.avaliarFam), Qa = T(Oa, Aa.avaliarFam), Ra = [];
if (!Aa.semMarca) {
if (Qa.n !== Pa.n || Qa.luvasQto !== Pa.luvasQto || Qa.livres !== Pa.livres)
return F("A divisão criaria conexão no nó (" + Pa.n + " → " + Qa.n + " conexões, " + Pa.luvasQto + " → " + Qa.luvasQto + " luvas contadas): nada foi dividido.");
}
var Sa = Ga, Ta = Fa - Ga;
return { ok: true, motivo: null, erro: null, ops: Na, avisos: Ra, ids: [Ka.idP1, Ka.idP2], apagados: [], estado: Oa, ponto: Ia, idP1: Ka.idP1, idP2: Ka.idP2,
rede: { antes: Pa.n, depois: Qa.n, luvasAntes: Pa.luvasQto, luvasDepois: Qa.luvasQto },
mensagem: "Dividiu o tubo " + ya + " em " + k(Sa) + " cm + " + k(Ta) + " cm" + (Aa.semMarca ? "" : ", sem luva (nenhuma conexão a mais)") };
}
function aa(xa, ya, za, Aa) {
var Ba = (xa && xa.instalacoes) || {}, Ca = [], Da = [], Ea = {};
d(xa && xa.identificadores).forEach(function (Ka) { if (Ka && String(Ka.alvo) === String(ya)) { (Ea[Ka.vista] = Ea[Ka.vista] || {})[String(ya)] = 1; } });
Object.keys(Ea).forEach(function (Ka) { Da.push({ op: "desidentificar", vista: Ka, alvos: Ea[Ka] }); });
if (Ba.nomesSistema && Ba.nomesSistema[ya] != null) Ca.push({ op: "instSistema", id: ya, nome: "" });
if (Ba.nomesPrumada && Ba.nomesPrumada[ya] != null) {
var Fa = Ba.nomesPrumada[ya], Ga = d(Ba.nomesPrumadaIds && Ba.nomesPrumadaIds[ya]).filter(function (Ka) { return String(Ka) !== String(ya); });
if (za != null && !(Ba.nomesPrumada[za] != null && String(Ba.nomesPrumada[za]).trim())) Ca.push({ op: "instPrumada", id: za, nome: Fa, ids: Ga.concat([String(za)]) });
Ca.push({ op: "instPrumada", id: ya, nome: "" });
}
if (!Ca.length && !Da.length) return Aa;
var Ha = [], Ia = Aa.length - 1;
for (var Ja = 0; Ja < Ia; Ja++) Ha.push(Aa[Ja]);
Ca.forEach(function (Ka) { Ha.push(Ka); }); Ha.push(Aa[Ia]); Da.forEach(function (Ka) { Ha.push(Ka); });
return Ha;
}
function ba(xa, ya, za) { return i(xa.p1, ya) <= za ? "p1" : (i(xa.p2, ya) <= za ? "p2" : null); }
function ca(xa) { return xa === "p1" ? "p2" : "p1"; }
function da(xa, ya, za, Aa) {
Aa = Aa || {}; ya = G(ya); za = za == null || za === "" ? null : G(za);
var Ba = c(); if (!Ba) return F("O motor das instalações não está carregado.");
var Ca = Ba.TOL || 0.02, Da = H(xa), Ea = I(xa), Fa = Ea[ya];
var Ga = M(Fa, ya); if (Ga) return F(Ga);
if (za == null) {
var Ha = Da.filter(function (ub) { return ub.id !== ya && ub.sistema === Fa.sistema && (ba(ub, Fa.p1, Ca) || ba(ub, Fa.p2, Ca)); });
if (Ha.length !== 1) return F(Ha.length ? "O tubo " + ya + " encosta em " + Ha.length + " tubos: selecione os dois que quer unir." : "O tubo " + ya + " não encosta em outro tubo do mesmo sistema: selecione o outro tubo.");
za = Ha[0].id;
}
if (ya === za) return F("Escolha dois tubos diferentes.");
var Ia = Ea[za]; Ga = M(Ia, za); if (Ga) return F(Ga);
if (d(xa.instalacoes.acessorios).some(function (ub) { return (String(ub.trecho) === ya && String(ub.novoId) === za) || (String(ub.trecho) === za && String(ub.novoId) === ya); })) return F("Há um registro ou válvula entre os tubos " + ya + " e " + za + ": apague o registro (o tubo se emenda sozinho) em vez de unir.");
if (Fa.sistema !== Ia.sistema) return F("Os tubos são de sistemas diferentes (" + J(Fa.sistema) + " × " + J(Ia.sistema) + "): não se unem.");
if (Math.abs(Fa.dn - Ia.dn) > 0.5) return F("Os tubos têm diâmetros diferentes (DN " + Fa.dn + " × DN " + Ia.dn + "): a união pede uma redução, não um tubo só.");
if (Fa.material !== Ia.material) return F("Os tubos são de materiais diferentes (" + Fa.material + " × " + Ia.material + "): não se unem.");
var Ja = ["classe", "pn", "iso", "serie", "linha"].filter(function (ub) { return String(Fa[ub] == null ? "" : Fa[ub]) !== String(Ia[ub] == null ? "" : Ia[ub]); });
if (Ja.length) return F("Os tubos diferem em " + Ja.join(", ") + ": não se unem.");
var Ka = null, La = null;
["p1", "p2"].forEach(function (ub) { ["p1", "p2"].forEach(function (vb) { if (Ka == null && i(Fa[ub], Ia[vb]) <= Ca) { Ka = ub; La = vb; } }); });
if (Ka == null) return F("Os tubos " + ya + " e " + za + " não se tocam: só se unem dois tubos com a ponta no mesmo nó.");
var Ma = { x: (Fa[Ka].x + Ia[La].x) / 2, y: (Fa[Ka].y + Ia[La].y) / 2, z: (Fa[Ka].z + Ia[La].z) / 2 };
var Na = Fa[ca(Ka)], Oa = Ia[ca(La)];
var Pa = { x: Na.x - Ma.x, y: Na.y - Ma.y, z: Na.z - Ma.z }, Qa = { x: Oa.x - Ma.x, y: Oa.y - Ma.y, z: Oa.z - Ma.z };
var Ra = Math.sqrt(Pa.x * Pa.x + Pa.y * Pa.y + Pa.z * Pa.z), Sa = Math.sqrt(Qa.x * Qa.x + Qa.y * Qa.y + Qa.z * Qa.z);
var Ta = (Pa.x * Qa.x + Pa.y * Qa.y + Pa.z * Qa.z) / (Ra * Sa);
if (Ta > -w) return F("Os tubos " + ya + " e " + za + " não estão em linha (o ângulo entre eles é " + Math.round(Math.acos(Math.max(-1, Math.min(1, Ta))) * 180 / Math.PI) + "°, não 180°): nesse nó há uma conexão de verdade, não uma emenda.");
var Ua = Da.filter(function (ub) {
if (ub.id === ya || ub.id === za) return false;
if (ba(ub, Ma, Ca)) return true;
var vb = ub.p2.x - ub.p1.x, wb = ub.p2.y - ub.p1.y, xb = ub.p2.z - ub.p1.z, yb = vb * vb + wb * wb + xb * xb; if (!(yb > 0)) return false;
var zb = ((Ma.x - ub.p1.x) * vb + (Ma.y - ub.p1.y) * wb + (Ma.z - ub.p1.z) * xb) / yb; if (zb <= 0 || zb >= 1) return false;
return i({ x: ub.p1.x + vb * zb, y: ub.p1.y + wb * zb, z: ub.p1.z + xb * zb }, Ma) <= Ca;
});
if (Ua.length) return F("Há outro tubo no nó (" + Ua.map(function (ub) { return ub.id; }).join(", ") + "): o nó é uma derivação, não uma emenda.");
var Va = xa.instalacoes;
if (d(Va.pecas).some(function (ub) { var vb = ub.hub; return vb && j(Ma, vb) <= vb.r + 1e-6 && Ma.y <= vb.yTop + 1e-6 && Ma.y >= vb.yBot - 1e-6; })) return F("O nó está dentro de uma peça (caixa ou ralo): não é emenda.");
if (d(Va.acessorios).some(function (ub) { return (ub.a && i(ub.a, Ma) <= Ca) || (ub.b && i(ub.b, Ma) <= Ca); })) return F("Há um registro ou válvula no nó: não é emenda.");
var Wa = []; try { Wa = Ba.conectoresDoEstado(xa, Aa.avaliarFam) || []; } catch (ub) { Wa = []; }
if (Wa.some(function (ub) { return i(ub, Ma) <= (Ba.TOL_CONECTOR || 0.03); })) return F("Há um ponto de ligação de aparelho no nó: não é emenda.");
var Xa = Fa["peca" + (Ka === "p1" ? "Ini" : "Fim")], Ya = Ia["peca" + (La === "p1" ? "Ini" : "Fim")];
if (Xa || Ya) return F("Há uma peça em linha escolhida no nó (" + (Xa || Ya).replace(/_/g, " ") + "): volte o nó ao automático antes de unir.");
if ((Fa.continua === Ka || Fa.continua === "ambos") || (Ia.continua === La || Ia.continua === "ambos")) return F("Uma das pontas do nó é uma espera (o tubo continua fora do modelo): não é emenda.");
var Za = Fa, _a = Ia, $a = Ka, ab = La;
if (K(Fa.sistema) && Oa.y > Na.y + 1e-6) { Za = Ia; _a = Fa; $a = La; ab = Ka; }
var bb = d(Va.acessorios);
function cb(ub) { return bb.some(function (vb) { return String(vb.trecho) === String(ub.id) || (vb.novoId != null && String(vb.novoId) === String(ub.id)); }); }
if (cb(Za) && cb(_a)) return F("Os dois tubos fazem parte de registros: apague um registro antes de unir.");
if (cb(_a)) { var db = Za; Za = _a; _a = db; var eb = $a; $a = ab; ab = eb; }
var fb = ca($a), gb = ca(ab);
var hb, ib, jb, kb;
if (fb === "p1") { hb = Za[fb]; ib = _a[gb]; jb = { t: Za, l: fb }; kb = { t: _a, l: gb }; }
else { hb = _a[gb]; ib = Za[fb]; jb = { t: _a, l: gb }; kb = { t: Za, l: fb }; }
var lb = N(Za, { x: hb.x, y: hb.y, z: hb.z }, { x: ib.x, y: ib.y, z: ib.z });
O(lb); P(lb, jb.t, jb.l, "p1"); P(lb, kb.t, kb.l, "p2");
var mb = d(Za.passantes).concat(d(_a.passantes)); if (mb.length) lb.passantes = h(mb);
if (K(Fa.sistema)) {
var nb = j(hb, ib), ob = Ba.declMinDn(Fa.sistema, Za.dn), pb = nb > 0.02 ? (hb.y - ib.y) / nb * 100 : null;
if (pb != null && pb < ob - 1e-3) return F("O tubo unido ficaria com " + l(pb) + "% de declividade (mínimo " + l(ob) + "% para o DN " + Za.dn + "): nada foi unido.");
}
var qb = [lb, { op: "apagar", id: _a.id }], rb = S(xa, qb); if (!rb) return F("O editor recusaria a união (geometria inválida).");
qb = aa(xa, _a.id, Za.id, qb);
var sb = T(xa, Aa.avaliarFam), tb = T(rb, Aa.avaliarFam);
if (tb.n > sb.n || tb.livres > sb.livres) return F("A união criaria conexão ou ponta solta (" + sb.n + " → " + tb.n + " conexões): nada foi unido.");
return { ok: true, motivo: null, erro: null, ops: qb, avisos: [], ids: [Za.id], apagados: [_a.id], estado: rb, idMantido: Za.id, idApagado: _a.id,
rede: { antes: sb.n, depois: tb.n, luvasAntes: sb.luvasQto, luvasDepois: tb.luvasQto },
mensagem: "Uniu " + ya + " e " + za + " num tubo só (" + Za.id + ", " + k(Ra + Sa) + " cm)" + (sb.n > tb.n ? "; a luva do nó saiu do orçamento" : "") };
}
function ea(xa, ya, za, Aa) {
Aa = Aa || {}; ya = G(ya); za = G(za);
var Ba = c(); if (!Ba) return F("O motor das instalações não está carregado.");
var Ca = Ba.TOL || 0.02, Da = I(xa), Ea = Da[ya], Fa = Da[za];
var Ga = M(Ea, ya); if (Ga) return F(Ga);
Ga = M(Fa, za); if (Ga) return F(Ga);
if (ya === za) return F("Escolha dois tubos diferentes.");
if (Ea.sistema !== Fa.sistema) return F("Os tubos são de sistemas diferentes (" + J(Ea.sistema) + " × " + J(Fa.sistema) + "): não se ligam.");
if (Ea.vertical || !(Ea.comprimentoH > 0.05)) return F("O tubo " + ya + " é vertical: estender até vale para tubo deitado.");
if (Fa.vertical || !(Fa.comprimentoH > 0.05)) return F("O tubo alvo " + za + " é vertical: escolha um tubo deitado.");
var Ha = K(Ea.sistema), Ia = T(xa, Aa.avaliarFam);
var Ja = [];
d(Ia.R.pontasLivres).forEach(function (xb) { if (String(xb.trecho) !== ya) return; var yb = ba(Ea, xb, Ca); if (yb && Ja.indexOf(yb) < 0) Ja.push(yb); });
var Ka = Aa.ponta;
if (Ka && Ja.indexOf(Ka) < 0) return F("A ponta " + (Ka === "p1" ? "inicial" : "final") + " do tubo " + ya + " não está solta (já tem tubo, peça ou é uma espera).");
if (!Ka) {
if (!Ja.length) return F("O tubo " + ya + " não tem ponta solta: as duas já estão ligadas.");
if (Ja.length === 1) Ka = Ja[0];
else Ka = Ha ? (Ea.p1.y < Ea.p2.y ? "p1" : "p2") : "p2";
}
var La = Ea[Ka], Ma = Ea[ca(Ka)], Na = j(La, Ma);
var Oa = (La.x - Ma.x) / Na, Pa = (La.z - Ma.z) / Na;
var Qa = Fa.comprimentoH, Ra = (Fa.p2.x - Fa.p1.x) / Qa, Sa = (Fa.p2.z - Fa.p1.z) / Qa;
var Ta = Oa * Sa - Pa * Ra;
if (Math.abs(Ta) < x) return F("O tubo " + ya + " e o alvo " + za + " ficam quase paralelos (" + Math.round(Math.asin(Math.min(1, Math.abs(Ta))) * 180 / Math.PI) + "°): a ponta não encontra o eixo dele.");
var Ua = Fa.p1.x - La.x, Va = Fa.p1.z - La.z, Wa = (Ua * Sa - Va * Ra) / Ta, Xa = (Ua * Pa - Va * Oa) / Ta;
if (Wa < -Ca) return F("O tubo alvo " + za + " fica ATRÁS da ponta do " + ya + " (a " + k(-Wa) + " cm para o outro lado): o tubo cresce na própria direção, não volta.");
if (Wa <= Ca) return F("A ponta do tubo " + ya + " já está no eixo do " + za + ".");
if (Xa < -Ca || Xa > Qa + Ca) return F("A reta do tubo " + ya + " passa a " + k(Xa < 0 ? -Xa : Xa - Qa) + " cm da ponta do " + za + ", fora dele: o tubo não o encontra.");
var Ya = D();
if (Wa < Ya) return F("A extensão seria de só " + k(Wa) + " cm (mínimo " + k(Ya) + " cm entre nós).");
var Za = Fa.p1.y + (Fa.p2.y - Fa.p1.y) * Math.max(0, Math.min(1, Xa / Qa)), _a, $a = [];
var ab = (Ma.y - La.y) / Na;
var bb;
if (Ha) {
var cb = Ba.declMinDn(Ea.sistema, Ea.dn);
if (ab < -1e-6) return F("A ponta solta do tubo " + ya + " é a de MONTANTE (o esgoto escoa para o outro lado): estender por ela faria o esgoto subir. Estenda a outra ponta.");
if (ab * 100 < cb - 1e-3) return F("O tubo " + ya + " tem " + l(ab * 100) + "% de declividade (mínimo " + l(cb) + "% para o DN " + Ea.dn + "): corrija a declividade antes de estender.");
bb = La.y - ab * Wa;
} else bb = La.y - ab * Wa;
var db = bb - Za;
if (Math.abs(db) > Ca + 1e-9) {
return F((db < 0 ? "A chegada ficaria " + k(-db) + " cm ABAIXO do eixo do alvo" : "A chegada ficaria " + k(db) + " cm ACIMA do eixo do alvo") + " (cota " + String(f(bb)).replace(".", ",") + " m contra " + String(f(Za)).replace(".", ",") +
" m do " + za + (Ha ? "; o " + J(Ea.sistema) + " não sobe e a declividade do ramal é " + l(ab * 100) + "%" : "") + "). Ajuste a altura (Subir/descer trecho) ou ligue pela altura (Conectar pela altura).");
}
_a = Za;
if (Ha) {
var eb = (La.y - _a) / Wa * 100;
if (eb < Ba.declMinDn(Ea.sistema, Ea.dn) - 1e-3) return F("Para chegar na cota do alvo (" + String(f(_a)).replace(".", ",") + " m) o trecho novo teria " + l(eb) + "% de declividade, abaixo do mínimo de " + l(Ba.declMinDn(Ea.sistema, Ea.dn)) + "% (DN " + Ea.dn + ").");
if (Ea.dn > Fa.dn + 0.5) return F("O ramal (DN " + Ea.dn + ") é mais largo que o tubo que o recebe (DN " + Fa.dn + "): no esgoto o diâmetro não diminui a jusante.");
}
var fb = Math.acos(Math.max(-1, Math.min(1, Oa * Ra + Pa * Sa))) * 180 / Math.PI;
var gb = Math.min(fb, 180 - fb), hb;
if (Ha) {
var ib = Ra, jb = Sa; if (Fa.p1.y < Fa.p2.y - 1e-6) { ib = -Ra; jb = -Sa; }
var kb = Math.acos(Math.max(-1, Math.min(1, Oa * ib + Pa * jb))) * 180 / Math.PI;
if (!(kb >= 35 && kb <= 55)) {
return F("No esgoto o ramal entra no coletor em JUNÇÃO de 45° a favor do escoamento; este chegaria a " + Math.round(kb) + "° em relação ao sentido do escoamento do " + za +
(kb >= 80 && kb <= 100 ? " (um tê a 90°, que a NBR 8160 não aceita no esgoto horizontal)" : kb > 100 ? " (contra o fluxo)" : "") + ". Gire o ramal para 45° (Girar joelho) ou ligue com Ligar A → B.");
}
hb = ["juncao", "juncao_reducao"];
} else {
if (gb < 80) return F("Na água o ramal liga no meio do tubo em TÊ a 90°; este chegaria a " + Math.round(gb) + "° (os ângulos aceitos são 45° e 90°, e 45° só em mudança de direção).");
hb = ["te", "te_reducao"];
}
var lb = { x: f(La.x + Oa * Wa), y: g(_a), z: f(La.z + Pa * Wa) }, mb = [], nb = [Ea.id], ob = R(xa, Aa.ops), pb = null;
if (Xa <= Ca) pb = Fa.p1; else if (Xa >= Qa - Ca) pb = Fa.p2;
if (pb) { lb = { x: pb.x, y: pb.y, z: pb.z }; }
else {
var qb = Z(xa, Fa, lb, ob); if (qb.erro) return F(qb.erro);
if (Math.min(Xa, Qa - Xa) < Ya) return F("O ponto de chegada ficaria a " + k(Math.min(Xa, Qa - Xa)) + " cm da ponta do " + za + " (mínimo " + k(Ya) + " cm).");
mb = mb.concat(qb.ops); nb.push(qb.idP1, qb.idP2);
}
var rb = N(Ea, Ka === "p1" ? lb : Ea.p1, Ka === "p2" ? lb : Ea.p2);
B.forEach(function (xb) { if (xb === "continua") return; if (/Ini$/.test(xb) === (Ka === "p1") && /(Ini|Fim)$/.test(xb)) delete rb[xb]; });
if (rb.continua === Ka) delete rb.continua; else if (rb.continua === "ambos") rb.continua = ca(Ka);
mb.push(rb);
var sb = S(xa, mb); if (!sb) return F("O editor recusaria a extensão (geometria inválida).");
var tb = T(sb, Aa.avaliarFam), ub = U(tb.R, lb, Ca * 1.5).filter(function (xb) { return hb.indexOf(xb.tipo) >= 0; });
if (!ub.length) {
var vb = U(tb.R, lb, Ca * 1.5).map(function (xb) { return xb.tipo; });
return F("A rede deduziria " + (vb.length ? vb.join(" + ").replace(/_/g, " ") : "nenhuma conexão") + " no nó, e não " + (Ha ? "a junção de 45°" : "o tê") + ": nada foi estendido.");
}
if (tb.livres > Ia.livres - 1 && !pb) return F("A extensão deixaria ponta solta (" + Ia.livres + " → " + tb.livres + "): nada foi estendido.");
var wb = V(Ia.R, tb.R);
return { ok: true, motivo: null, erro: null, ops: mb, avisos: wb, ids: nb, apagados: [], estado: sb, ponto: lb, conexao: ub[0].tipo, ponta: Ka, comprimentoNovo: Wa,
rede: { antes: Ia.n, depois: tb.n }, cotaChegada: _a,
mensagem: "Estendeu o tubo " + ya + " em " + k(Wa) + " cm até o eixo do " + za + " (" + (Ha ? "junção de 45° a favor do escoamento" : "tê") + ", cota " + String(f(_a)).replace(".", ",") + " m" +
(Ha ? ", declividade do trecho novo " + l((La.y - _a) / Wa * 100) + "%" : "") + ")" };
}
function fa(xa) { var ya = {}; Object.keys(xa || {}).sort().forEach(function (za) { ya[za] = xa[za]; }); return JSON.stringify(ya); }
function ga(xa) { return String(xa).replace(/_/g, " "); }
function ha(xa, ya) {
var za = [], Aa = [];
Object.keys(xa).concat(Object.keys(ya)).filter(function (Ba, Ca, Da) { return Da.indexOf(Ba) === Ca; }).forEach(function (Ba) {
var Ca = (ya[Ba] || 0) - (xa[Ba] || 0); if (Ca < 0) za.push(-Ca + " " + ga(Ba)); else if (Ca > 0) Aa.push(Ca + " " + ga(Ba));
});
return (za.length ? "a rede perderia " + za.join(" e ") : "") + (za.length && Aa.length ? " e " : "") + (Aa.length ? "ganharia " + Aa.join(" e ") : "");
}
var ia = { "hid-caixa-sifonada": 1, "hid-ralo": 1, "hid-ralo-linear": 1, "hid-caixa-gordura": 1, "hid-caixa-inspecao": 1, "hid-caixa-areia": 1,
"hid-tg-girafacil": 1, "hid-tg-ralo-conico": 1, "hid-tg-ralo-cilindrico": 1, "hid-tg-ralo-quadrado": 1, "hid-tg-ralo-articulado": 1 };
var ja = { esgoto: 1, pluvial: 1, ventilacao: 1 };
function ka(xa, ya, za, Aa, Ba, Ca, Da) {
Da = Da || {};
var Ea = c(), Fa = Ea.TOL || 0.02, Ga = xa.instalacoes, Ha = H(xa), Ia = {}, Ja = {}, Ka = {}, La = {}, Ma = null, Na = [];
var Oa = []; try { Oa = Ea.conectoresDoEstado(xa, Ca) || []; } catch (ab) { Oa = []; }
if (Da.famProp != null) Oa = Oa.filter(function (ab) { return String(ab.famInst) !== String(Da.famProp); });
function Pa(ab) { if (!Ia[ab.id]) Ia[ab.id] = { t: ab, p1: { x: ab.p1.x, y: ab.p1.y, z: ab.p1.z }, p2: { x: ab.p2.x, y: ab.p2.y, z: ab.p2.z } }; return Ia[ab.id]; }
var Qa = false;
function Ra(ab) { if (!Ma) Ma = ab; }
function Sa(ab) { return J(ab.sistema); }
function Ta(ab) { return ab.p1.y < ab.p2.y - 1e-6 ? "p1" : "p2"; }
function Ua(ab, bb, cb) {
if (bb.continua === cb || bb.continua === "ambos") return "a ponta do tubo " + bb.id + " é uma espera (continua fora do modelo, cota fixa)";
var db = Oa.filter(function (fb) { return i(fb, ab) <= Fa + (Ea.TOL_CONECTOR || 0.03); })[0];
if (db && Da.alvoFam != null && String(db.famInst) === String(Da.alvoFam)) { Qa = true; return (Da.alvoFem ? "a " : "o ") + Da.alvoNome + " fica parad" + (Da.alvoFem ? "a" : "o") + " e o tubo " + bb.id + " chega " + (Da.alvoFem ? "nela" : "nele"); }
if (db) return "o ponto do aparelho " + (db.famInst != null ? db.famInst : "") + " é fixo (o tubo " + bb.id + " chegaria nele)";
var eb = d(Ga.pecas).filter(function (fb) { var gb = fb.hub; return String(fb.id) !== String(ya) && gb && j(ab, gb) <= gb.r + 0.01 && ab.y <= gb.yTop + 0.01 && ab.y >= gb.yBot - 0.01; })[0];
if (eb) return "a " + ((Ea.PECAS[eb.peca] || {}).nome || "peça").toLowerCase() + " " + eb.id + " fica no caminho (ela é fixa: o tubo " + bb.id + " termina nela)";
return null;
}
function Va(ab, bb) {
if (Ja[ab.id] || Ka[ab.id]) return;
var cb = Pa(ab); cb[bb].y = g(ab[bb].y + Aa); Ka[ab.id] = bb;
if (ab.vertical) {
var db = Math.abs(ab.p1.y - ab.p2.y), eb = Math.abs(cb.p1.y - cb.p2.y);
if ((ab.p1.y - ab.p2.y) * (cb.p1.y - cb.p2.y) <= 0) Ra("o tubo vertical " + ab.id + " (" + Sa(ab) + ") ficaria de cabeça para baixo (o pé passaria acima do topo) com a subida de " + k(Aa) + " cm: o esgoto dele subiria");
else if (eb < s - 1e-9) Ra("o tubo vertical " + ab.id + " (" + Sa(ab) + ") ficaria com " + k(eb) + " cm (mínimo " + k(s) + " cm) com a descida/subida de " + k(Aa) + " cm: a ligação dele com o trecho se desfaria");
}
}
function Wa(ab) {
if (Ja[ab.id]) return;
if (d(Ga.acessorios).some(function (cb) { return String(cb.trecho) === String(ab.id) || (cb.novoId != null && String(cb.novoId) === String(ab.id)); })) { Ra("o tubo " + ab.id + " tem um registro/válvula e andaria junto: apague o registro antes ou ajuste só o tubo"); return; }
Ja[ab.id] = 1; var bb = Pa(ab); bb.p1.y = g(ab.p1.y + Aa); bb.p2.y = g(ab.p2.y + Aa); Na.push(ab.id);
["p1", "p2"].forEach(function (cb) { var db = Ua(ab[cb], ab, cb); if (db && _a[ab.id] !== cb) Ra(db); });
if (Ma) return;
Xa(ab.p1, ab.id); Xa(ab.p2, ab.id);
Ha.forEach(function (cb) {
if (cb.id === ab.id || Ja[cb.id] || !ja[cb.sistema]) return;
["p1", "p2"].forEach(function (db) {
if (Ma || i(cb[db], ab.p1) <= Fa || i(cb[db], ab.p2) <= Fa) return;
var eb = ab.p2.x - ab.p1.x, fb = ab.p2.y - ab.p1.y, gb = ab.p2.z - ab.p1.z, hb = eb * eb + fb * fb + gb * gb; if (!(hb > 0)) return;
var ib = ((cb[db].x - ab.p1.x) * eb + (cb[db].y - ab.p1.y) * fb + (cb[db].z - ab.p1.z) * gb) / hb; if (ib <= 0 || ib >= 1) return;
if (i({ x: ab.p1.x + eb * ib, y: ab.p1.y + fb * ib, z: ab.p1.z + gb * ib }, cb[db]) <= Fa) Za(cb, db);
});
});
}
function Xa(ab, bb) {
Ha.forEach(function (cb) {
if (Ma || cb.id === bb || !ja[cb.sistema]) return;
["p1", "p2"].forEach(function (ib) { if (!Ma && i(cb[ib], ab) <= Fa) Za(cb, ib); });
if (Ma || Ja[cb.id] || i(cb.p1, ab) <= Fa || i(cb.p2, ab) <= Fa) return;
var db = cb.p2.x - cb.p1.x, eb = cb.p2.y - cb.p1.y, fb = cb.p2.z - cb.p1.z, gb = db * db + eb * eb + fb * fb; if (!(gb > 0)) return;
var hb = ((ab.x - cb.p1.x) * db + (ab.y - cb.p1.y) * eb + (ab.z - cb.p1.z) * fb) / gb;
if (hb > 0 && hb < 1 && i({ x: cb.p1.x + db * hb, y: cb.p1.y + eb * hb, z: cb.p1.z + fb * hb }, ab) <= Fa) Ra("o tubo " + cb.id + " passa por esse nó sem terminar nele (a derivação ficaria no ar): ajuste só o tubo");
});
d(Ga.pecas).forEach(function (cb) {
var db = cb.hub; if (Ma || String(cb.id) === String(ya) || !db) return;
if (j(ab, db) <= db.r + 0.01 && ab.y <= db.yTop + 0.01 && ab.y >= db.yBot - 0.01) Ra("a " + ((Ea.PECAS[cb.peca] || {}).nome || "peça").toLowerCase() + " " + cb.id + " fica no caminho (ela é fixa)");
});
}
function Ya(ab, bb, cb) {
if (Ja[ab.id] || Ka[ab.id]) return;
Ha.forEach(function (ib) {
if (Ma || ib.id === ab.id) return;
["p1", "p2"].forEach(function (jb) {
if (i(ib[jb], ab.p1) <= Fa || i(ib[jb], ab.p2) <= Fa) return;
var kb = ab.p2.x - ab.p1.x, lb = ab.p2.y - ab.p1.y, mb = ab.p2.z - ab.p1.z, nb = kb * kb + lb * lb + mb * mb; if (!(nb > 0)) return;
var ob = ((ib[jb].x - ab.p1.x) * kb + (ib[jb].y - ab.p1.y) * lb + (ib[jb].z - ab.p1.z) * mb) / nb; if (ob <= 0 || ob >= 1) return;
if (i({ x: ab.p1.x + kb * ob, y: ab.p1.y + lb * ob, z: ab.p1.z + mb * ob }, ib[jb]) <= Fa) Ra("o ramal " + ib.id + " chega no meio do tubo " + ab.id + ", que giraria em torno de um ponto fixo (" + cb + "): o ramal ficaria no ar");
});
});
if (Ma) return;
var db = Pa(ab); db[bb].y = g(ab[bb].y + Aa); Ka[ab.id] = bb; La[ab.id] = cb;
var eb = j(ab.p1, ab.p2), fb = Ta(ab), gb = fb === "p2" ? ab.p1.y - ab.p2.y : ab.p2.y - ab.p1.y, hb = fb === "p2" ? db.p1.y - db.p2.y : db.p2.y - db.p1.y;
if (hb < gb - 1e-6) Ra(Qa && String(cb).indexOf(" " + Da.alvoNome + " fica") === 1 ? "o tubo " + ab.id + " (" + Sa(ab) + ") chega " + (Da.alvoFem ? "na " : "no ") + Da.alvoNome + ", que fica parad" + (Da.alvoFem ? "a" : "o") + ", e perderia inclinação (" + p(eb > 0 ? gb / eb * 100 : 0, eb > 0 ? hb / eb * 100 : 0) + q(eb, gb, hb) + ")" : "o tubo " + ab.id + " (" + Sa(ab) + ") sai de um ponto fixo (" + cb + ") e perderia inclinação (" + p(eb > 0 ? gb / eb * 100 : 0, eb > 0 ? hb / eb * 100 : 0) + q(eb, gb, hb) + ")");
}
function Za(ab, bb) {
if (Ma || Ja[ab.id] || String(ab.id) === String(za)) { if (String(ab.id) === String(za) && !Da.inicio) Ra("o tubo " + za + " faz parte da rede que andaria com a caixa (ele se ligaria a si mesmo)"); return; }
if (ab.vertical) { Va(ab, bb); return; }
if (!K(ab.sistema) || !(ab.comprimentoH > 0.05)) { Ra("o tubo " + ab.id + " (" + Sa(ab) + ") é horizontal sem declividade de escoamento: não sei acompanhá-lo; ajuste só o tubo"); return; }
var cb = ca(bb), db = _a[ab.id] === cb ? null : Ua(ab[cb], ab, cb);
if (db) Ya(ab, bb, db); else Wa(ab);
}
var _a = {};
d(Da.ligados).forEach(function (ab) { if (String(ab.trecho) !== String(za)) _a[ab.trecho] = ab.k; });
Object.keys(_a).forEach(function (ab) { if (!Ma) Za(Ha.filter(function (bb) { return String(bb.id) === String(ab); })[0], _a[ab]); });
if (Da.inicio && !Ma) Xa(Da.inicio.P, za);
if (Ma) return { erro: Ma };
var $a = Object.keys(Ia);
return { ok: true, nova: Ia, mov: Ja, segue: Ka, pivo: La, ids: $a, nMov: Object.keys(Ja).length, nSegue: Object.keys(Ka).length };
}
function la(xa) {
var ya = Math.abs(xa);
if (ya < 0.0005) return "menos de 1 mm";
if (ya < 0.01) return Math.round(ya * 1000) + " mm";
return k(ya) + " cm";
}
function ma(xa) { return String(Math.round(Math.abs(xa) * 10000) / 10).replace(".", ",") + " mm"; }
function na(xa, ya, za) {
var Aa = za.x - ya.x, Ba = za.y - ya.y, Ca = za.z - ya.z, Da = Aa * Aa + Ba * Ba + Ca * Ca;
var Ea = Da > 0 ? ((xa.x - ya.x) * Aa + (xa.y - ya.y) * Ba + (xa.z - ya.z) * Ca) / Da : 0; Ea = Math.max(0, Math.min(1, Ea));
return i(xa, { x: ya.x + Aa * Ea, y: ya.y + Ba * Ea, z: ya.z + Ca * Ea });
}
function oa(xa, ya, za, Aa) {
var Ba = null;
xa.forEach(function (Ca) {
if (Ba || String(Ca.id) === String(ya.id) || Ca.sistema !== ya.sistema) return;
["p1", "p2"].forEach(function (Da) {
if (Ba) return;
var Ea = Ca[Da]; if (i(Ea, ya.p1) <= Aa || i(Ea, ya.p2) <= Aa) return;
if (na(Ea, ya.p1, ya.p2) > Aa) return;
if (na(Ea, za.p1, za.p2) > Aa) Ba = Ca.id;
});
});
return Ba;
}
function pa(xa, ya, za, Aa, Ba) {
var Ca = b("HidGeo", "./biminstgeo.js"); if (!Ca || !Ca.no) Ca = b("BimInstGeo", "./biminstgeo.js");
if (!Ca || !Ca.no) return null;
var Da = {}; d(xa.trechos).forEach(function (Ja) { Da[Ja.id] = Ja; });
var Ea = d(xa.conexoes).filter(function (Ja) { return Ja.sistema === ya.sistema && i(Ja, ya) <= Ba; }), Fa = null;
try { Fa = Ca.no(Ea, Da, { tol: Ba }); } catch (Ja) { Fa = null; }
if (!Fa || !Fa.recuos) return null;
var Ga = za + ":" + Aa, Ha = e(Fa.recuos[Ga], 0), Ia = e(Fa.faces && Fa.faces[Ga], 0);
return { recuo: Ha, face: Ia, min: Math.max(s, Ha, Ia), tipo: ya.tipo };
}
function qa(xa, ya, za, Aa) {
Aa = Aa || {}; var Ba = G(ya), Ca = G(za);
var Da = c(), Ea = b("HidBocas", "./hidbocas.js");
if (!Da) return F("O motor das instalações não está carregado.");
if (!Ea || !Ea.bocas) return F("O motor das bocas (js/hidbocas.js) não está carregado.");
var Fa = (xa && xa.instalacoes) || {}, Ga = d(Fa.pecas).filter(function (pc) { return String(pc.id) === Ba; })[0];
var Ha = !Ga ? d(xa && xa.familias).filter(function (pc) { return pc && String(pc.id) === Ba; })[0] : null;
var Ia = T(xa, Aa.avaliarFam), Ja = (!Ga && !Ha) ? d(Ia.R.conexoes).filter(function (pc) { return String(pc.id) === Ba; })[0] : null;
if (!Ga && !Ha && !Ja) return F("O elemento " + Ba + " não é caixa, ralo, peça, conexão nem aparelho do traçado hidrossanitário.");
var Ka = I(xa)[Ca], La = M(Ka, Ca); if (La) return F(La);
var Ma = Ga ? "peca" : (Ha ? (ia[String(Ha.famId)] ? "familia" : "aparelho") : "conexao");
var Na = Ma === "conexao" ? d(Ja.ramos).some(function (pc) { return String(pc) === Ca; })
: d(Ia.R.ligacoes).some(function (pc) { return String(pc.trecho) === Ca && (Ma === "peca" ? (pc.tipo === "peca" && String(pc.alvo) === Ba) : String(pc.famInst) === Ba); });
if (Na) return F("O tubo " + Ca + " já está unido a esta " + (Ma === "conexao" ? "conexão" : Ma === "aparelho" ? "aparelho" : "caixa") + " (" + Ba + ").");
if (Ka.vertical || !(Ka.comprimentoH > 0.05)) return F("O tubo " + Ca + " é vertical: unir à conexão vale para tubo deitado.");
var Oa = K(Ka.sistema), Pa = Ma === "peca" ? (Da.PECAS && Da.PECAS[Ga.peca]) : null;
if (Ma === "peca" && !(Pa && d(Pa.sistemas).indexOf(Ka.sistema) >= 0)) return F("A peça " + Ba + " não é de " + J(Ka.sistema) + ": o tubo " + Ca + " (" + J(Ka.sistema) + ") não se une a ela.");
if (Ma === "conexao" && Ja.sistema !== Ka.sistema) return F("A conexão " + Ba + " é de " + J(Ja.sistema) + " e o tubo " + Ca + " é de " + J(Ka.sistema) + ": não se unem.");
if (Oa && (Ka.p1.y < Ka.p2.y - 1e-6)) return F("O tubo " + Ca + " está desenhado ao contrário (a ponta inicial é mais baixa que a final): inverta o sentido dele antes de unir à conexão.");
var Qa = Da.TOL || 0.02, Ra = D(), Sa = {}, Ta;
d(Ia.R.ligacoes).forEach(function (pc) { Sa[String(pc.alvo)] = 1; });
if (Ma === "peca") Ta = d(Ea.bocas(xa, Ga));
else if (Ma === "conexao") Ta = [{ id: Ja.id, papel: null, x: Ja.x, y: Ja.y, z: Ja.z, dir: null, dn: e(Ja.dn, 0), ocupada: false }];
else {
var Ua = []; try { Ua = Da.conectoresDoEstado(xa, Aa.avaliarFam) || []; } catch (pc) { Ua = []; }
Ta = Ua.filter(function (pc) { return String(pc.famInst) === Ba && pc.sistema === Ka.sistema; }).map(function (pc) {
var qc = pc.dirTubo && Math.hypot(pc.dirTubo.x, pc.dirTubo.z) > 0.05 ? { x: pc.dirTubo.x / Math.hypot(pc.dirTubo.x, pc.dirTubo.z), z: pc.dirTubo.z / Math.hypot(pc.dirTubo.x, pc.dirTubo.z) } : null;
return { id: pc.id, nome: pc.nome || null, papel: pc.papel || null, x: pc.x, y: pc.y, z: pc.z, dir: qc, vert: !!(pc.dirTubo && !qc && Math.abs(pc.dirTubo.y) > 0.5), vy: pc.dirTubo ? e(pc.dirTubo.y, 0) : 0, dn: e(pc.dn, 0), ocupada: !!Sa[String(pc.id)] };
});
}
var Va = function () { return Ma === "peca" ? (Pa ? Pa.nome.toLowerCase() : "peça") + " " + Ba : Ma === "familia" ? (/ralo/.test(String(Ha.famId)) ? "ralo" : "caixa") + " " + Ba : Ma === "aparelho" ? "aparelho " + Ba : "conexão " + Ba + " (" + ga(Ja.tipo) + ")"; };
var Wa = Va, Xa = /^(caixa|conex|peça)/.test(Va()), Ya = Xa ? "A" : "O", Za = Xa ? "a" : "o", _a = Xa ? "da" : "do", $a = Xa ? "na" : "no";
var ab = function () { return Wa().replace(/ \S+( \(.*\))?$/, ""); };
if (!Ta.length) return F(Ma === "peca" ? "A peça " + Ba + " não tem bocas de catálogo: o tubo não tem onde ligar nela." : Ya + " " + Wa() + " não tem ponto de ligação de " + J(Ka.sistema) + ".");
var bb = [];
d(Ia.R.pontasLivres).forEach(function (pc) { if (String(pc.trecho) !== Ca) return; var qc = ba(Ka, pc, Qa); if (qc && bb.indexOf(qc) < 0) bb.push(qc); });
if (!bb.length) return F("O tubo " + Ca + " não tem ponta solta: as duas já estão ligadas (desligue uma antes de unir à conexão).");
var cb = H(xa), db = [], eb = [];
function fb(pc, qc) { return i(pc.p1, qc) <= i(pc.p2, qc) ? "p1" : "p2"; }
function gb(pc, qc) { var rc = cb.filter(function (sc) { return String(sc.id) === String(pc); })[0]; if (!rc || String(pc) === Ca || eb.indexOf(String(pc)) >= 0) return; eb.push(String(pc)); db.push({ trecho: rc.id, k: fb(rc, qc) }); }
if (Ma === "conexao") d(Ja.ramos).forEach(function (pc) { gb(pc, Ja); });
else d(Ia.R.ligacoes).forEach(function (pc) { if (Ma === "peca" ? (pc.tipo === "peca" && String(pc.alvo) === Ba) : (Ma === "familia" && String(pc.famInst) === Ba)) gb(pc.trecho, pc); });
var hb = Math.max(eb.length, Ta.filter(function (pc) { return pc.ocupada; }).length);
function ib(pc) { var qc = Ka[ca(pc)]; return Ka[pc].y < qc.y - 1e-6 || (Math.abs(Ka[pc].y - qc.y) <= 1e-6 && pc === "p2"); }
var jb = 0; if (Ma === "conexao") d(Ja.ramos).forEach(function (pc) { var qc = cb.filter(function (rc) { return String(rc.id) === String(pc); })[0]; if (qc) jb = Math.max(jb, e(qc.dn, 0)); });
var kb = [], lb = [], mb = [];
bb.forEach(function (pc) {
var qc = Ka[ca(pc)];
Ta.forEach(function (rc) {
if (Aa.boca && String(rc.id) !== String(Aa.boca)) return;
if (rc.ocupada) { lb.push("a boca " + rc.id + " já tem tubo"); return; }
if (Ma === "conexao") { if (Oa && e(Ka.dn, 0) > jb + 0.5) { lb.push("o tubo é DN " + Ka.dn + " e a conexão só tem tubos de até DN " + jb + " (no esgoto o diâmetro não diminui a jusante)"); return; } }
else if (e(rc.dn, 0) > 0 && Math.abs(e(rc.dn, 0) - e(Ka.dn, 0)) > 0.5) { lb.push("a boca " + rc.id + " é DN " + rc.dn + " e o tubo é DN " + Ka.dn + " (nenhuma redução é posta)"); return; }
var sc = qc.x - rc.x, tc = qc.z - rc.z, uc = Math.sqrt(sc * sc + tc * tc), vc = rc.dir ? (uc > 1e-6 ? (sc * rc.dir.x + tc * rc.dir.z) / uc : 0) : 1;
if (vc < 0.92) { lb.push(vc < 0 ? "a boca " + rc.id + " aponta para o lado oposto ao do tubo" : "o tubo chegaria na boca " + rc.id + " a " + Math.round(Math.acos(Math.max(-1, Math.min(1, vc))) * 180 / Math.PI) + "° do eixo dela (o máximo é ~23°)"); return; }
if (Oa && j(Ka[pc], rc) > j(qc, rc) + 1e-6) { lb.push("a ponta " + pc + " do tubo " + Ca + " está mais longe da boca " + rc.id + " que a outra ponta"); return; }
var wc = ib(pc), xc = false;
if (Oa && rc.papel) {
var yc = rc.papel === "entrada", zc = Math.abs(Ka.p1.y - Ka.p2.y) <= 1e-6;
if (zc) { xc = yc !== wc; wc = yc; }
else if (yc !== wc) {
mb.push(yc
? "a boca " + rc.id + " virada para o tubo " + Ca + " é uma ENTRADA " + _a + " " + Wa() + ", mas o tubo sai dela descendo para longe: não é uma entrada. Se ele é a saída, ligue na boca de saída; se é uma entrada, inverta o sentido dele"
: "a boca " + rc.id + " virada para o tubo " + Ca + " é a SAÍDA " + _a + " " + Wa() + ", mas o tubo desce em direção a ela: ele chegaria contra o escoamento. Se ele é a saída, inverta o sentido dele; se é uma entrada, ligue na boca de entrada do outro lado");
return;
}
}
kb.push({ jus: wc, inverte: xc, k: pc, b: rc, d: Math.sqrt(Math.pow(Ka[pc].x - rc.x, 2) + Math.pow(Ka[pc].z - rc.z, 2)), co: vc, pen: (rc.vert && !Oa && (Ka[pc].y - rc.y) * rc.vy <= 0) ? 1 : 0, dnZero: (Ma === "peca" || Ma === "familia") && !(e(rc.dn, 0) > 0) });
});
});
if (!kb.length) { var nb = mb.length ? mb : lb; return F(mb.length ? "O tubo " + Ca + " não liga " + $a + " " + Wa() + ": " + nb[0] + "." : "O tubo " + Ca + " não encontra boca livre " + $a + " " + Wa() + (nb.length ? ": " + nb.filter(function (pc, qc, rc) { return rc.indexOf(pc) === qc; }).join("; ") : "") + "." + (Ma !== "conexao" && nb.some(function (pc) { return /lado oposto|do eixo dela/.test(pc); }) ? " Gire " + (Ma === "familia" || Ma === "peca" ? "a peça" : "a caixa") + " até a boca ficar de frente para o tubo e una de novo." : "")); }
kb.sort(function (pc, qc) { return pc.pen - qc.pen || pc.d - qc.d || qc.co - pc.co; });
var ob = kb[0].k, pb = kb[0].b, qb = Ka[ca(ob)], rb = j({ x: qb.x, z: qb.z }, { x: pb.x, z: pb.z }), sb = !!kb[0].dnZero, tb = !!pb.vert, ub = !!kb[0].inverte;
if (rb < Ra) return F("Entre a ponta do tubo " + Ca + " e a boca " + pb.id + " sobrariam " + k(rb) + " cm em planta (mínimo " + k(Ra) + " cm entre nós).");
if (!Oa && !tb && Math.abs(Ka[ob].y - pb.y) > Qa) return F("O tubo " + Ca + " (" + J(Ka.sistema) + ") está " + k(Ka[ob].y - pb.y) + " cm " + (Ka[ob].y > pb.y ? "acima" : "abaixo") + " da boca " + pb.id + ": água não vira diagonal. Ajuste a altura do tubo (Subir/descer trecho).");
var vb = Oa ? Da.declMinDn(Ka.sistema, Ka.dn) : 0, wb = j(Ka.p1, Ka.p2);
var xb = Oa && wb > 0.02 ? Math.abs(Ka.p1.y - Ka.p2.y) / wb * 100 : 0, yb = kb[0].jus;
var zb = Oa && tb && xb > 5e-4 && xb < vb - 1e-3;
var Ab = Oa && !tb && xb > 5e-4 && xb < vb - 1e-3;
var Bb = Aa.modo === "minima" || Aa.modo === "tudomin";
var Cb = xb > 5e-4 && !((zb || Ab) && Bb) ? xb : Math.max(xb, vb);
var Db = Oa ? (yb ? qb.y - Cb / 100 * rb : qb.y + Cb / 100 * rb) : pb.y;
var Eb = g(pb.y - Db);
var Fb = Oa && !tb && (Ma === "aparelho" || Eb < -1e-4);
var Gb = Oa ? (yb ? pb.y + Cb / 100 * rb : pb.y - Cb / 100 * rb) : qb.y, Hb = Fb ? g(Gb - qb.y) : 0;
var Ib = pb.id;
var Jb = null, Kb = 0, Lb = false;
if (tb) {
Jb = Oa ? Db : Ka[ob].y;
if (Oa) Kb = yb ? Jb - pb.y : pb.y - Jb;
else { Lb = pb.vy > 0; Kb = Lb ? Jb - pb.y : pb.y - Jb; }
if (Kb < s - 1e-9) {
var Mb = String(f(Jb)).replace(".", ","), Nb = String(f(pb.y)).replace(".", ",");
return F(Kb <= 0
? "A boca " + pb.id + " é vertical (cota " + Nb + " m) e o tubo " + Ca + " pede a cota " + Mb + " m ali" + (Oa ? " para manter " + l(Cb) + "%: o esgoto teria de SUBIR da boca até o tubo" : ": o eixo da boca aponta para " + (Lb ? "cima" : "baixo") + " e o tubo está do outro lado, " + k(Kb) + " cm") + ". Ajuste a altura do tubo."
: "A boca " + pb.id + " é vertical e a " + (Oa || !Lb ? "descida" : "subida") + " até o tubo " + Ca + " ficaria com " + k(Kb) + " cm (cota " + Nb + " m → " + Mb + " m; mínimo " + k(s) + " cm). Ajuste a altura do tubo.");
}
}
function Ob(pc) { return (yb ? qb.y - pc : pc - qb.y) / rb * 100; }
function Pb(pc) {
if (typeof Aa.avaliarFam !== "function") return null;
var qc = h(Ha.inst || {}); qc.Prolongador = pc, rc = null; var rc;
try { rc = Aa.avaliarFam(Ha.famId, Ha.tipoId, qc); } catch (tc) { rc = null; }
if (!rc) return null;
var sc = Da.conectoresDe(rc, { id: Ha.id, x: e(Ha.x, 0), y: e(Ha.y, 0), z: e(Ha.z, 0), rotY: e(Ha.rotY, 0) }).filter(function (tc) { return tc.id === pb.id; })[0];
return sc ? sc.y : null;
}
var Qb = Ma === "familia" ? e(Ha.inst && Ha.inst.Prolongador, 0) : 0, Rb = false;
if (Ma === "familia") { var Sb = Pb(Qb), Tb = Pb(Qb + 0.1); Rb = Sb != null && Tb != null && Math.abs((Sb - Tb) - 0.1) <= 1e-4; }
function Ub(pc, qc) {
var rc = { x: pb.x, y: g(pc), z: pb.z }, sc = qc == null ? qb : { x: qb.x, y: g(qc), z: qb.z }, tc = N(Ka, ob === "p1" ? rc : sc, ob === "p2" ? rc : sc);
B.forEach(function (vc) { if (vc === "continua") return; if (/Ini$/.test(vc) === (ob === "p1") && /(Ini|Fim)$/.test(vc)) delete tc[vc]; });
if (tc.continua === ob) delete tc.continua; else if (tc.continua === "ambos") tc.continua = ca(ob);
if (ub && Oa) {
var uc = tc.p1; tc.p1 = tc.p2; tc.p2 = uc;
if (tc.continua === "p1") tc.continua = "p2"; else if (tc.continua === "p2") tc.continua = "p1";
["junta", "peca", "partido"].forEach(function (vc) {
var wc = tc[vc + "Ini"], xc = tc[vc + "Fim"]; delete tc[vc + "Ini"]; delete tc[vc + "Fim"];
if (xc !== undefined) tc[vc + "Ini"] = xc; if (wc !== undefined) tc[vc + "Fim"] = wc;
});
}
return tc;
}
function Vb(pc) { var qc = { op: "peca" }; Object.keys(Ga).forEach(function (rc) { if (rc !== "hub" && rc !== "corpo" && Ga[rc] !== undefined) qc[rc] = h(Ga[rc]); }); qc.rebaixo = pc; return qc; }
function Wb(pc) {
var qc = S(xa, pc.filter(function (sc) { return sc.op !== "instancia"; })); if (!qc) return null;
var rc = pc.filter(function (sc) { return sc.op === "instancia"; }); if (!rc.length) return qc;
qc.familias = d(qc.familias).map(function (sc) {
var tc = rc.filter(function (vc) { return String(vc.id) === String(sc.id); })[0]; if (!tc) return sc;
var uc = h(sc); uc.inst = h(sc.inst || {}); Object.keys(tc.inst || {}).forEach(function (vc) { uc.inst[vc] = tc.inst[vc]; }); return uc;
});
return qc;
}
function Xb(pc) {
var qc = [], rc = [], sc, tc = null, uc = 0, vc = null, wc = false, xc = null;
if (tb) {
sc = Jb; xc = Q(R(xa, Aa.ops), Ca, xa);
var yc = { x: pb.x, y: g(pb.y), z: pb.z }, zc = { x: pb.x, y: g(Jb), z: pb.z }, Ac = O(N(Ka, Oa && yb ? zc : yc, Oa && yb ? yc : zc));
Ac.id = xc; qc.push(Ac);
if (Oa && xb > 5e-4 && xb < vb - 1e-3 && pc !== "minima") rc.push("o tubo " + Ca + " já estava com " + o(xb, vb) + "%, abaixo da mínima de " + o(vb, xb) + "% do DN " + Ka.dn + ": mantive a inclinação dele, confira");
}
else if (!Oa) { sc = pb.y; }
else if (pc === "tubo") {
sc = pb.y;
var Bc = yb ? qb.y - sc : sc - qb.y, Cc = Bc / rb * 100;
if (Bc <= 1e-9) return F("Ajustando só o tubo " + Ca + ", ele " + (yb ? "chegaria na boca " + pb.id + " mais alto que a outra ponta (o esgoto subiria)" : "sairia da boca " + pb.id + " mais baixo que a outra ponta (o esgoto subiria)") + ". Mova tudo junto" + (Fb ? " (o outro lado do tubo acompanha)." : " (a caixa ajusta a altura)."));
if (Cc < vb - 1e-3) return F("Ajustando só o tubo " + Ca + " a declividade ficaria " + o(Cc, vb) + "% (mínimo " + o(vb, Cc) + "% para o DN " + Ka.dn + "; ele tinha " + o(xb, vb) + "%). Mova tudo junto: " + (Fb ? "o outro lado do tubo acompanha" : Za + " " + Wa() + " e o que está ligado acompanham") + " e cada trecho mantém a declividade.");
if (Math.abs(Cc - xb) > 0.005) rc.push("a declividade do tubo " + Ca + " mudou " + r(xb, Cc));
} else if (Fb) {
sc = pb.y; tc = Gb;
if (Math.abs(Hb) > 1e-4) {
var Dc = (Ka.continua === ca(ob) || Ka.continua === "ambos") ? "a ponta do tubo " + Ca + " é uma espera (continua fora do modelo, cota fixa)" : (function () { var Pd = (Da.conectoresDoEstado(xa, Aa.avaliarFam) || []).filter(function (Qd) { return String(Qd.famInst) !== Ba && i(Qd, qb) <= Qa + (Da.TOL_CONECTOR || 0.03); })[0]; return Pd ? "a outra ponta do tubo " + Ca + " está no ponto do aparelho " + Pd.famInst : null; })();
if (Dc) return F("Mover o outro lado do tubo não é possível: " + Dc + ". Ajuste só o tubo.");
vc = ka(xa, null, Ca, Hb, Ia.R, Aa.avaliarFam, { inicio: { P: qb }, alvoFam: (Ma === "familia" || Ma === "aparelho") ? Ba : null, alvoNome: Wa(), alvoFem: Xa });
if (vc.erro) return F("Mover tudo junto não é possível: " + vc.erro + ". Ajuste só o tubo.");
vc.ids.forEach(function (Pd) { var Qd = vc.nova[Pd]; qc.push(N(Qd.t, Qd.p1, Qd.p2)); });
uc = Hb;
}
} else {
var Ec = Ma === "familia" ? Qb : e(Ga && Ga.rebaixo, 0), Fc = Ma === "familia" ? 1e3 : (Ma === "peca" ? e(Ea.limiteRebaixo(Ga), 0) : 0), Gc = null;
if (Eb >= -1e-4 && Eb <= 1e-4 && Ob(pb.y) >= Cb - 5e-4) Gc = { y: pb.y, op: null };
if (!Gc && Ma === "conexao") Gc = { y: g(Db), op: null, semOp: true };
if (!Gc && Ma === "familia" && !Rb) return F(Ya + " " + Wa() + " não tem prolongador desenhado neste tipo (a boca não desce nem sobe): não dá para mover tudo junto. Ajuste só o tubo, ou use o tipo com prolongador.");
if (!Gc && Ec + Eb > Fc + 1e-6) return F(Ya + " " + Wa() + " só desce mais " + k(Math.max(0, Fc - Ec)) + " cm (prolongador do catálogo, limite " + k(Fc) + " cm) e o tubo " + Ca + " pede " + k(Eb) + " cm para manter " + l(Cb) + "%. Ajuste só o tubo ou baixe o tubo " + Ca + " na outra ponta.");
for (var Hc = 0; Hc <= 4 && !Gc; Hc++) {
var Ic = Ec + Eb, Jc = yb ? Math.ceil(Ic * 1e4 - 1e-7) / 1e4 : Math.floor(Ic * 1e4 + 1e-7) / 1e4;
Jc = f(Jc + (yb ? 1 : -1) * Hc * 1e-4);
if (Jc > Fc + 1e-6 || Jc < -1e-6) break;
if (Ma === "familia") { var Kc = Pb(Jc); if (Kc != null && Ob(Kc) >= Cb - 5e-4) Gc = { y: Kc, op: { op: "instancia", id: Ha.id, inst: { Prolongador: Jc } } }; continue; }
var Lc = Vb(Jc), Mc = S(xa, [Lc]); if (!Mc) break;
var Nc = d(Mc.instalacoes.pecas).filter(function (Pd) { return String(Pd.id) === Ba; })[0], Oc = Nc ? d(Ea.bocas(Mc, Nc)).filter(function (Pd) { return String(Pd.id) === String(Ib); })[0] : null;
if (Oc && Ob(Oc.y) >= Cb - 5e-4) Gc = { y: Oc.y, op: Lc };
}
if (!Gc) return F(Ya + " " + Wa() + " não consegue deixar a boca " + pb.id + " na cota que mantém " + l(Cb) + "% dentro do " + (Ma === "familia" ? "prolongador" : "prolongador do catálogo (limite " + k(Fc) + " cm)") + ". Ajuste só o tubo.");
sc = Gc.y; uc = g(pb.y - Gc.y);
if (Gc.semOp && Math.abs(uc) > 0.0005) {
var Pc = null;
(Da.conectoresDoEstado(xa, Aa.avaliarFam) || []).forEach(function (Pd) { if (!Pc && i(Pd, Ja) <= Qa + (Da.TOL_CONECTOR || 0.03)) Pc = "o nó está no ponto do aparelho " + Pd.famInst; });
db.forEach(function (Pd) { var Qd = cb.filter(function (Rd) { return String(Rd.id) === String(Pd.trecho); })[0]; if (!Pc && Qd && (Qd.continua === Pd.k || Qd.continua === "ambos")) Pc = "a ponta do tubo " + Qd.id + " no nó é uma espera (continua fora do modelo, cota fixa)"; });
d(Fa.pecas).forEach(function (Pd) { var Qd = Pd.hub; if (!Pc && Qd && j(Ja, Qd) <= Qd.r + 0.01 && Ja.y <= Qd.yTop + 0.01 && Ja.y >= Qd.yBot - 0.01) Pc = "o nó está dentro da peça " + Pd.id; });
if (Pc) return F("Mover tudo junto não é possível: " + Pc + " (ponto fixo). Ajuste só o tubo.");
}
if (Gc.op || Gc.semOp) {
if (Gc.op) qc.push(Gc.op);
wc = true;
vc = ka(xa, Ma === "peca" ? Ba : null, Ca, -uc, Ia.R, Aa.avaliarFam, { ligados: db, famProp: Ma === "familia" ? Ba : null });
if (vc.erro) return F("Mover tudo junto não é possível: " + vc.erro + ". Ajuste só o tubo.");
vc.ids.forEach(function (Pd) { var Qd = vc.nova[Pd]; qc.push(N(Qd.t, Qd.p1, Qd.p2)); });
}
}
qc.push(Ub(sc, tc));
var Qc = Wb(qc); if (!Qc) return F("O editor recusaria a união (geometria inválida).");
var Rc = I(Qc)[Ca], Sc = Rc ? oa(H(xa), Ka, Rc, Qa) : null;
if (Sc) return F("O ramal " + Sc + " chega no meio do tubo " + Ca + ", e o tubo " + Ca + " muda de lugar para chegar na boca " + pb.id + ": o ramal " + Sc + " ficaria no ar. Ligue o ramal " + Sc + " de novo depois da união.");
var Tc = T(Qc, Aa.avaliarFam), Uc = null;
function Vc() {
var Pd = U(Ia.R, qb, Qa * 1.5)[0], Qd = U(Tc.R, qb, Qa * 1.5)[0];
if (!Pd || !Qd || Pd.tipo === Qd.tipo || !/^(joelho|curva)(45|90)$/.test(Qd.tipo)) return null;
var Rd = h(Ia.tipos); Rd[Pd.tipo] = (Rd[Pd.tipo] || 0) - 1; Rd[Qd.tipo] = (Rd[Qd.tipo] || 0) + 1;
Object.keys(Rd).forEach(function (Td) { if (!Rd[Td]) delete Rd[Td]; });
if (fa(Rd) !== fa(Tc.tipos)) return null;
var Sd = d(Qd.ramos).map(String).filter(function (Td) { return Td !== Ca; })[0];
return { antes: Pd.tipo, depois: Qd.tipo, outro: Sd || null };
}
function Wc(Pd) { return /45/.test(Pd) ? "curva de 45°" : /90/.test(Pd) ? "curva de 90°" : ga(Pd); }
if (Oa && Tc.livres > Ia.livres - 1) return F("A união não ligou a ponta do tubo na boca (pontas soltas " + Ia.livres + " → " + Tc.livres + "): nada foi unido.");
if (Tc.livres > Ia.livres) return F("A união deixaria ponta solta nova (" + Ia.livres + " → " + Tc.livres + "): nada foi unido.");
if (Tc.n > Ia.n + (tb ? 1 : 0)) return F("A união criaria conexão a mais (" + Ia.n + " → " + Tc.n + "): nada foi unido.");
if (Ma === "conexao") {
var Xc = Oa ? ["juncao", "juncao_reducao"] : ["te", "te_reducao"], Yc = { x: pb.x, y: sc, z: pb.z };
var Zc = U(Tc.R, Yc, Qa * 1.5).filter(function (Pd) { return Xc.indexOf(Pd.tipo) >= 0; });
if (!Zc.length) return F("A rede deduziria " + (U(Tc.R, Yc, Qa * 1.5).map(function (Pd) { return ga(Pd.tipo); }).join(" + ") || "nenhuma conexão") + " no nó, e não " + (Oa ? "a junção de 45° a favor do escoamento (o tê de 90° a NBR 8160 não aceita no esgoto horizontal)" : "o tê") + ": nada foi unido. Ajuste o ângulo do tubo.");
var _c = V(Ia.R, Tc.R).filter(function (Pd) { return /sem dois alinhados/.test(Pd); });
if (_c.length) return F("A rede avisa \"" + _c[0] + "\" neste nó: o tubo " + Ca + " não faz junção com os que já estão nele. Gire o tubo ou ligue por Ligar A → B.");
if (Oa) {
var $c = [];
H(Qc).forEach(function (Pd) {
if (Pd.sistema !== Ka.sistema || Pd.vertical) return;
["p1", "p2"].forEach(function (Qd) {
if (i(Pd[Qd], Yc) > Qa) return;
var Rd = Pd[ca(Qd)], Sd = Pd[Qd].y <= Rd.y, Td = Sd ? Pd[Qd].x - Rd.x : Rd.x - Pd[Qd].x, Ud = Sd ? Pd[Qd].z - Rd.z : Rd.z - Pd[Qd].z, Vd = Math.sqrt(Td * Td + Ud * Ud);
if (Vd > 1e-6) $c.push({ id: Pd.id, entra: Sd, x: Td / Vd, z: Ud / Vd });
});
});
var ad = false, bd = function (Pd, Qd) { return Math.acos(Math.max(-1, Math.min(1, Pd.x * Qd.x + Pd.z * Qd.z))) * 180 / Math.PI; };
$c.forEach(function (Pd) { $c.forEach(function (Qd) {
if (ad || !Pd.entra || Qd.entra || bd(Pd, Qd) > 15) return;
var Rd = $c.filter(function (Sd) { return Sd !== Pd && Sd !== Qd; });
if (Rd.length === 1 && Rd[0].entra && bd(Rd[0], Qd) >= 35 && bd(Rd[0], Qd) <= 55) ad = true;
}); });
if ($c.length === 3 && !ad) return F("Neste nó o tubo " + Ca + " não faria junção de 45° a favor do escoamento: precisa haver um par de tubos alinhados (um entrando e outro saindo) e o " + Ca + " (ou o outro ramal) entrando a 45° do sentido de quem sai. Gire o tubo ou ligue por Ligar A → B.");
}
var cd = h(Ia.tipos), dd = h(Tc.tipos); cd[Ja.tipo] = (cd[Ja.tipo] || 0) - 1; dd[Zc[0].tipo] = (dd[Zc[0].tipo] || 0) - 1;
[cd, dd].forEach(function (Pd) { Object.keys(Pd).forEach(function (Qd) { if (!Pd[Qd]) delete Pd[Qd]; }); });
if (fa(cd) !== fa(dd)) return F("A união desfaria ligações da rede: " + ha(cd, dd) + "." + (pc === "tubo" ? "" : " Ajuste só o tubo."));
} else if (tb) {
var ed = U(Tc.R, { x: pb.x, y: sc, z: pb.z }, Qa * 1.5).filter(function (Pd) { return Pd.juntaDe == null && /^(joelho|curva)/.test(Pd.tipo) && !/45/.test(Pd.tipo); })[0];
if (!ed) return F("A rede não deduziu joelho/curva de 90° no canto da " + (Oa || !Lb ? "descida" : "subida") + " de " + k(Kb) + " cm (a perna da conexão pode ser maior que ela): nada foi unido. Ajuste a altura do tubo.");
var fd = h(Ia.tipos); fd[ed.tipo] = (fd[ed.tipo] || 0) + 1;
if (fa(fd) !== fa(Tc.tipos)) return F("A união mexeria em outras ligações da rede: " + ha(fd, Tc.tipos) + ".");
var gd = pa(Tc.R, ed, xc, Oa && yb ? 0 : 1, Qa * 1.5);
if (gd && Kb < gd.min - 1e-4) return F("A " + (Oa || !Lb ? "descida" : "subida") + " da boca " + pb.id + " até o tubo " + Ca + " ficaria com " + ma(Kb) + " (cota " + String(f(pb.y)).replace(".", ",") + " m → " + String(f(Jb)).replace(".", ",") + " m), e " + (/^curva/.test(gd.tipo) ? "a curva" : "o joelho") + " de 90° DN " + Ka.dn + " do canto precisa de pelo menos " + ma(gd.min) + " (o fundo da bolsa fica a " + ma(gd.recuo) + " do vértice e a boca dela a " + ma(gd.face) + "): " + (Kb < gd.recuo ? "o pedaço de tubo sairia com comprimento negativo" : "a bolsa passaria da saída da boca") + ". Ajuste a altura do tubo.");
} else if (Oa && pc === "tubo" && fa(Tc.tipos) !== fa(Ia.tipos) && (Uc = Vc())) {
} else if (fa(Tc.tipos) !== fa(Ia.tipos)) return F("A união desfaria ligações da rede: " + ha(Ia.tipos, Tc.tipos) + "." + (pc === "tubo" ? "" : " Ajuste só o tubo."));
var hd = /(?:mudança de direção de|sem dois alinhados \(o mais próximo desvia) \d+°/, id = /(?:de|desvia) (\d+)°/;
var jd = function (Pd, Qd) { var Rd = d(Pd.conexoes).filter(function (Sd) { return i(Sd, Qd) <= 0.01; })[0]; return { chave: Rd ? String(Rd.sistema) + "|" + d(Rd.ramos).map(String).sort().join(",") : "pos|" + Qd.x + "|" + Qd.y + "|" + Qd.z, ramos: Rd ? d(Rd.ramos).map(String).sort() : [] }; };
var kd = function (Pd) { return d(Pd.avisos).filter(function (Qd) { return hd.test(String(Qd.texto || Qd)) && Qd.x != null && Qd.z != null; }).map(function (Qd) { var Rd = jd(Pd, Qd); return { chave: Rd.chave, ramos: Rd.ramos, texto: String(Qd.texto || Qd) }; }); };
var ld = kd(Ia.R), md = [], nd = [];
var od = kd(Tc.R);
var pd = function (Pd) { return String(Pd.sistema) + "|" + d(Pd.ramos).map(String).sort().join(","); };
var qd = function (Pd, Qd, Rd, Sd) {
var Td = d(Pd.conexoes).filter(function (Zd) { return pd(Zd) === Rd; })[0]; if (!Td) return null;
var Ud = Sd.map(function (Zd) { var _d = Qd[Zd]; if (!_d) return null; var $d = i(_d.p1, Td) <= i(_d.p2, Td) ? _d.p2 : _d.p1, ae = i($d, Td); return ae > 1e-6 ? { x: ($d.x - Td.x) / ae, y: ($d.y - Td.y) / ae, z: ($d.z - Td.z) / ae } : null; }), Vd = null;
for (var Wd = 0; Wd < Ud.length; Wd++) for (var Xd = Wd + 1; Xd < Ud.length; Xd++) { if (!Ud[Wd] || !Ud[Xd]) return null; var Yd = 180 - Math.acos(Math.max(-1, Math.min(1, Ud[Wd].x * Ud[Xd].x + Ud[Wd].y * Ud[Xd].y + Ud[Wd].z * Ud[Xd].z))) * 180 / Math.PI; if (Vd == null || Yd < Vd) Vd = Yd; }
return Vd;
};
ld.forEach(function (Pd) {
if (od.some(function (Wd) { return Wd.chave === Pd.chave; })) return;
if (Pd.ramos.length > 2) { var Qd = id.exec(Pd.texto); if (Qd) nd.push({ ramos: Pd.ramos, de: Qd[1], alinhada: true }); return; }
if (Pd.ramos.length !== 2) return;
var Rd = d(Tc.R.conexoes).filter(function (Wd) { return String(Wd.sistema) + "|" + d(Wd.ramos).map(String).sort().join(",") === Pd.chave; })[0], Sd = I(Qc); if (!Rd) return;
var Td = Pd.ramos.map(function (Wd) { var Xd = Sd[Wd]; if (!Xd) return null; var Yd = i(Xd.p1, Rd) <= i(Xd.p2, Rd) ? Xd.p2 : Xd.p1, Zd = i(Yd, Rd); return Zd > 1e-6 ? { x: (Yd.x - Rd.x) / Zd, y: (Yd.y - Rd.y) / Zd, z: (Yd.z - Rd.z) / Zd } : null; });
var Ud = id.exec(Pd.texto); if (!Td[0] || !Td[1] || !Ud) return;
var Vd = 180 - Math.acos(Math.max(-1, Math.min(1, Td[0].x * Td[1].x + Td[0].y * Td[1].y + Td[0].z * Td[1].z))) * 180 / Math.PI;
nd.push({ ramos: Pd.ramos, de: Ud[1], para: String(Math.round(Vd)), padrao: true });
});
od.forEach(function (Pd) {
var Qd = ld.filter(function (Vd) { return Vd.chave === Pd.chave; })[0];
if (!Qd) { md.push(Pd); return; }
var Rd = id.exec(Qd.texto), Sd = id.exec(Pd.texto);
if (Pd.ramos.length > 2 && Rd && Sd) {
var Td = qd(Ia.R, I(xa), Pd.chave, Pd.ramos), Ud = qd(Tc.R, I(Qc), Pd.chave, Pd.ramos);
if (Td != null && Ud != null ? Ud - Td >= 1 : +Sd[1] - +Rd[1] >= 1) { md.push({ ramos: Pd.ramos, chave: Pd.chave, texto: Pd.texto, antesTxt: Rd[1] }); return; }
}
if (Rd && Sd && Rd[1] !== Sd[1]) nd.push({ ramos: Pd.ramos, de: Rd[1], para: Sd[1], desvia: Pd.ramos.length > 2 });
});
if (Oa && md.length) {
var rd = id.exec(md[0].texto), sd = md[0].ramos.length > 2, td = Rc || Ka, ud = Math.abs(Math.atan2(td.p2.z - td.p1.z, td.p2.x - td.p1.x) - Math.atan2((ub ? Ka.p1 : Ka.p2).z - (ub ? Ka.p2 : Ka.p1).z, (ub ? Ka.p1 : Ka.p2).x - (ub ? Ka.p2 : Ka.p1).x)) * 180 / Math.PI;
if (ud > 180) ud = 360 - ud;
return F("A união faria " + (sd ? "a junção entre " + m(md[0].ramos) + (md[0].antesTxt ? ", que já desviava " + md[0].antesTxt + "°, passar a desviar " : " ficar com a linha principal desviando ") + (rd ? rd[1] : "?") + "° (tê/junção só em linha reta)" : (md[0].ramos.indexOf(String(Ca)) >= 0 ? "a outra ponta do tubo " + Ca : "uma conexão da rede") + " ficar com uma curva de " + (rd ? rd[1] : "?") + "° (fora de 45°/90°)") + (md.length > 1 ? " e mais " + (md.length - 1) + " nó(s) assim" : "") + (ud > 2 ? ": o tubo giraria " + Math.round(ud) + "° em planta" : "") + (sd ? ". Alinhe" : ". Só valem 45° e 90°. Alinhe") + " o tubo com a boca antes" + (pc === "tubo" ? "." : ", ou ajuste só o tubo."));
}
var vd = I(xa), wd = I(Qc), xd = [], yd = [];
qc.forEach(function (Pd) { if (Pd.op === "trecho" && xd.indexOf(Pd.id) < 0) xd.push(Pd.id); });
var zd = vc ? vc.nMov : 0, Ad = vc ? Object.keys(vc.segue).filter(function (Pd) { return !vc.mov[Pd]; }).length : 0;
if (Oa) {
var Bd = null;
xd.forEach(function (Pd) {
if (Bd || Pd === Ca) return;
var Qd = vd[Pd], Rd = wd[Pd]; if (!Qd || !Rd || Rd.vertical || !(j(Rd.p1, Rd.p2) > 0.02) || !K(Rd.sistema)) return;
var Sd = j(Qd.p1, Qd.p2) > 0.02 ? (Qd.p1.y - Qd.p2.y) / j(Qd.p1, Qd.p2) * 100 : 0, Td = (Rd.p1.y - Rd.p2.y) / j(Rd.p1, Rd.p2) * 100, Ud = Da.declMinDn(Rd.sistema, Rd.dn);
if (Td < Sd - 1e-3 || (Td < Ud - 1e-3 && Td < Sd - 1e-6)) Bd = "o trecho " + Pd + " perderia declividade (" + p(Sd, Td) + ")";
else if (Math.abs(Td - Sd) > 0.005) { yd.push(Pd); rc.push("o ramal " + Pd + (vc && vc.pivo[Pd] ? " sai de um ponto fixo (" + vc.pivo[Pd] + ") e" : "") + " ganhou queda: " + p(Sd, Td)); }
});
if (Bd) return F("Mover tudo junto não manteve a declividade: " + Bd + ". Ajuste só o tubo.");
}
if (vc) Object.keys(vc.segue).forEach(function (Pd) { var Qd = vd[Pd], Rd = wd[Pd]; if (Qd && Rd && Qd.vertical && !vc.mov[Pd]) rc.push("o tubo vertical " + Pd + " " + (Math.abs(Rd.p1.y - Rd.p2.y) > Math.abs(Qd.p1.y - Qd.p2.y) ? "esticou " : "encolheu ") + k(Math.abs(Math.abs(Rd.p1.y - Rd.p2.y) - Math.abs(Qd.p1.y - Qd.p2.y))) + " cm"); });
var Cd = W(xa, Qc, xd, Aa.avaliarFam, Aa);
if (Cd.falha) return F(Cd.falha.charAt(0).toUpperCase() + Cd.falha.slice(1) + " — a união cria esse PROIBIDO de projetista: nada foi aplicado.");
var Dd = wd[Ca], Ed = Oa && j(Dd.p1, Dd.p2) > 0.02 ? Math.abs(Dd.p1.y - Dd.p2.y) / j(Dd.p1, Dd.p2) * 100 : null;
var Fd = Math.abs(Math.atan2(Dd.p2.z - Dd.p1.z, Dd.p2.x - Dd.p1.x) - Math.atan2((ub ? Ka.p1 : Ka.p2).z - (ub ? Ka.p2 : Ka.p1).z, (ub ? Ka.p1 : Ka.p2).x - (ub ? Ka.p2 : Ka.p1).x)) * 180 / Math.PI;
if (Fd > 180) Fd = 360 - Fd;
if (Fd > 2) rc.push("o tubo " + Ca + " girou " + Math.round(Fd) + "° em planta para chegar na boca: confira o ângulo");
var Gd = xd.filter(function (Pd) { return Pd !== Ca && Pd !== xc; }).length;
var Hd = Oa && (pc === "tudo" || (tb && pc === "minima")) && xb < vb - 1e-3 && (xb <= 5e-4 || Bb);
if (Hd) { yd.push(Ca); rc.push("o tubo " + Ca + " estava com " + o(xb, vb) + "%, abaixo da mínima de " + o(vb, xb) + "% do DN " + Ka.dn + ": vai a " + l(Ed) + "%"); }
var Id = Dd && j(Dd.p1, Dd.p2) > 0.02 ? j(Dd.p1, Dd.p2) : 1, Jd = Oa && !tb && !Hd && pc === "tudo" && Ed != null && Math.abs(Ed - xb) / 100 * Id > 1e-4 + 1e-6;
if (Oa && !tb && Ab && !Bb && !Jd && pc === "tudo") rc.push("o tubo " + Ca + " está com " + o(xb, vb) + "%, abaixo da mínima de " + o(vb, xb) + "% do DN " + Ka.dn + ": mantive a inclinação dele (escolha sua), confira");
if (Jd) { yd.push(Ca); rc.push("o tubo " + Ca + " foi " + r(xb, Ed) + " para chegar na boca"); }
var Kd = Jd ? "o tubo foi " + r(xb, Ed) : Hd ? "o tubo foi " + r(xb, Ed) + " (estava abaixo da mínima do DN)" : (xb > 5e-4 && l(Ed) !== l(xb) ? "o tubo ficou com " + l(Ed) + "% (era " + l(xb) + "%: a altura é gravada de 0,1 em 0,1 mm)" : "o tubo manteve " + l(xb > 5e-4 ? xb : Ed) + "%");
var Ld = { descida: xc ? { id: xc, comprimento: Kb, sobe: !Oa && Lb } : null, dnSemDeclarar: sb, modo: Oa ? pc : "agua", tipo: Ma, boca: Ib, conexao: Ba, tubo: Ca, deslocamento: uc, trechosAcompanharam: zd + Ad, trechosTranslados: zd, trechosSeguiram: Ad, outros: Gd, mudaram: yd, declividadeAntes: Oa ? xb : null, declividadeDepois: Ed, cotaBoca: sc, ligados: hb };
if (Uc) rc.push("a conexão da outra ponta do tubo " + Ca + (Uc.outro ? " (com " + Uc.outro + ")" : "") + " mudou de " + ga(Uc.antes) + " para " + ga(Uc.depois) + ": confira");
var Md = "Uniu o tubo " + Ca + " à boca " + pb.id + " " + _a + " " + Wa() + " (cota " + String(f(sc)).replace(".", ",") + " m)";
if (tb) Md += "; montei " + (Oa || !Lb ? "a descida " : "a subida ") + xc + " de " + k(Kb) + " cm da boca até o tubo (joelho/curva de 90° no canto; " + (Oa ? Kd : "água: nada mais foi mexido") + ")";
else if (!Oa) Md += "; água: nada mais foi mexido";
else if (pc === "tubo") Md += "; só o tubo se ajustou, " + (n(xb) === n(Ed) && l(xb) === l(Ed) ? "declividade mantida em " + l(xb) + "%" : "declividade " + p(xb, Ed)) + (Uc ? "; a " + Wc(Uc.antes).replace(/^curva/, "conexão") + " " + (Uc.outro ? "entre " + Uc.outro + " e " + Ca : "da outra ponta do tubo " + Ca) + " vira " + Wc(Uc.depois) : "");
else if (Fb) Md += "; " + Za + " " + ab() + " ficou parad" + (Xa ? "a" : "o") + (Math.abs(uc) > 1e-6 ? ", a outra ponta do tubo " + (uc > 0 ? "subiu " : "baixou ") + la(uc) + (Gd ? " e " + Gd + (Gd === 1 ? " trecho foi junto" : " trechos foram juntos") : "") : "") + "; " + Kd;
else Md += (Math.abs(uc) > 0.0005 || wc) ? "; " + Za + " " + ab() + " " + (Math.abs(uc) <= 0.0005 ? "foi ajustad" + (Xa ? "a" : "o") + " em menos de 1 mm" : (uc > 0 ? "baixou " : "subiu ") + k(uc) + " cm") + (zd ? " e " + zd + (zd === 1 ? " trecho foi junto, inteiro" : " trechos foram juntos, inteiros") : "") + (Ad ? "; " + Ad + (Ad === 1 ? " ligação só acompanhou a ponta" : " ligações só acompanharam a ponta") : "") + "; " + Kd : "; sem mover " + (Xa ? "a " : "o ") + ab() + ", " + Kd;
nd.forEach(function (Pd) { var Qd = Pd.alinhada ? "a junção entre " + m(Pd.ramos) + ", que desviava " + Pd.de + "°, fica alinhada" : Pd.desvia ? "a junção entre " + m(Pd.ramos) + ", que desviava " + Pd.de + "°, fica desviando " + Pd.para + "°" : "a curva entre " + Pd.ramos.join(" e ") + ", que " + (Pd.padrao ? "era" : "já era") + " de " + Pd.de + "° (fora do padrão), fica com " + Pd.para + "°"; rc.push(Qd); Md += "; " + Qd; });
if (!Oa && pb.papel === "saida") {
var Nd = "a boca " + pb.id + " é a SAÍDA (" + String(pb.nome || pb.id).toLowerCase() + ") " + _a + " " + Wa() + ": confira se o tubo é o que sai dela, e não o de entrada de água";
rc.push(Nd); Md += "; atenção: " + Nd;
}
if (sb) { var Od = "o tipo " + _a + " " + Wa() + " não declara o DN da boca " + pb.id + ": confira se o tubo DN " + Ka.dn + " cabe nela (nenhuma redução foi posta)"; rc.push(Od); Md += "; atenção: " + Od; }
if (Oa && !tb && pc === "tudo" && (Gd || yd.length)) Md += yd.length ? "; inclinação mudou em: " + yd.join(", ") : "; todas as inclinações mantidas";
return { ok: true, motivo: null, erro: null, ops: qc, avisos: Cd.avisos.concat(rc).concat(V(Ia.R, Tc.R)), ids: xd.concat([Ca]).filter(function (Pd, Qd, Rd) { return Rd.indexOf(Pd) === Qd; }), apagados: [], estado: Qc, resumo: Ld, boca: Ib, mensagem: Md };
}
if (zb) {
if (Aa.modo === "manter" || Aa.modo === "minima") return Xb(Aa.modo);
var Yb = function (pc) { var qc = {}; Object.keys(Aa).forEach(function (rc) { qc[rc] = Aa[rc]; }); qc.modo = pc; return qa(xa, ya, za, qc); };
var Zb = Yb("manter"), _b = Yb("minima");
if (!Zb.ok && !_b.ok) return F(Zb.motivo === _b.motivo ? Zb.motivo : "Mantendo " + o(xb, vb) + "% a descida não dá: " + Zb.motivo + " Indo a " + o(vb, xb) + "% também não dá: " + _b.motivo);
var $b = Zb.ok && _b.ok ? _b.resumo.descida.comprimento - Zb.resumo.descida.comprimento : 0, ac = "da boca " + pb.id + " até o tubo " + Ca;
return { ok: false, pergunta: true, motivo: "escolha", erro: "escolha", ops: [], avisos: [], ids: [], apagados: [], deslocamento: 0, ligados: hb, boca: Ib, descida: true,
mensagem: "O tubo " + Ca + " está com " + o(xb, vb) + "%, abaixo da mínima de " + o(vb, xb) + "% do DN " + Ka.dn + ". O sistema não muda a inclinação sozinho: para a descida " + ac + ", manter " + o(xb, vb) + "% ou ir a " + o(vb, xb) + "%?",
opcoes: [{ modo: "manter", ok: Zb.ok, texto: Zb.ok ? "A — manter " + o(xb, vb) + "% (abaixo da mínima de " + o(vb, xb) + "% do DN " + Ka.dn + "): a descida fica com " + k(Zb.resumo.descida.comprimento) + " cm" : "A — manter " + o(xb, vb) + "%: não dá (" + Zb.motivo + ")" },
{ modo: "minima", ok: _b.ok, texto: _b.ok ? "B — ir a " + o(vb, xb) + "% (a descida fica " + la($b) + " " + ($b < 0 ? "mais curta" : "mais longa") + ", com " + k(_b.resumo.descida.comprimento) + " cm)" : "B — ir a " + o(vb, xb) + "%: não dá (" + _b.motivo + ")" }] };
}
if (Aa.modo === "tudomin") return Xb("tudo");
if (Ab && Aa.modo !== "tudo" && Aa.modo !== "tubo") {
var bc = function (pc) { var qc = {}; Object.keys(Aa).forEach(function (rc) { qc[rc] = Aa[rc]; }); qc.modo = pc; return qa(xa, ya, za, qc); };
var cc = bc("tudo"), dc = bc("tudomin"), ec = bc("tubo");
if (!cc.ok && !dc.ok && !ec.ok) return F("Nenhuma das três opções dá: mantendo " + l(xb) + "%: " + cc.motivo + " Indo à mínima: " + dc.motivo + " Só o tubo: " + ec.motivo);
var fc = function (pc) { var qc = pc.ok && pc.resumo ? pc.resumo.deslocamento : 0; if (!(Math.abs(qc) > 1e-4)) return ""; return Fb ? "a outra ponta dele " + (qc > 0 ? "sobe " : "baixa ") + la(qc) : Za + " " + ab() + (qc > 0 ? " baixa " : " sobe ") + la(qc); };
var gc = function (pc, qc, rc) { var sc = fc(pc); return (Fb ? "A" + qc + " — trazer o tubo " : "A" + qc + " — Mover tudo junto, ") + rc + (sc ? " [" + sc + "]" : "") + ": "; };
var hc = function (pc, qc, rc) { return { modo: rc, ok: pc.ok, texto: pc.ok ? qc + pc.mensagem : qc.replace(/:.*$/, "") + ": não dá (" + pc.motivo + ")" }; };
return { ok: false, pergunta: true, motivo: "escolha", erro: "escolha", ops: [], avisos: [], ids: [], apagados: [], deslocamento: Fb ? Hb : Eb, ligados: hb, boca: Ib, abaixoMinima: true,
mensagem: "O tubo " + Ca + " está com " + o(xb, vb) + "%, abaixo da mínima de " + o(vb, xb) + "% do DN " + Ka.dn + ". O sistema não muda a inclinação sozinho: para o tubo chegar na boca " + pb.id + ", trazer o tubo mantendo " + o(xb, vb) + "%, ir à mínima de " + o(vb, xb) + "% ou ajustar só o tubo?",
opcoes: [hc(cc, gc(cc, "", "mantendo " + o(xb, vb) + "% (abaixo da mínima de " + o(vb, xb) + "% do DN " + Ka.dn + ")"), "tudo"),
hc(dc, gc(dc, "2", "indo à mínima de " + o(vb, xb) + "% (o tubo " + Ca + " vai de " + o(xb, vb) + "% para " + o(vb, xb) + "%)"), "tudomin"),
hc(ec, "B — ajustar só o tubo: ", "tubo")] };
}
if (!Oa || Aa.modo === "tudo" || Aa.modo === "tubo") return Xb(!Oa ? "tudo" : Aa.modo);
if (tb) return Xb("tudo");
var ic = Xb("tudo");
var jc = ic.ok && !ic.resumo.mudaram.length && (Fb ? !ic.resumo.outros : (!hb || Math.abs(ic.resumo.deslocamento) <= 0.0005));
if (jc) return ic;
var kc = Xb("tubo");
if (!ic.ok && !kc.ok) { var lc = function (pc) { return String(pc).replace(/^Mover tudo junto não (é possível|manteve a declividade): ?/, "").replace(/[\s:;,]*\b(ajuste só o tubo|mova tudo junto)\b[^.]*\.?/ig, "").replace(/\s+$/, "").replace(/\.?$/, "."); }; return F("Mover tudo junto não dá: " + lc(ic.motivo) + " E ajustar só o tubo também não dá: " + lc(kc.motivo)); }
var mc = Fb ? "o outro lado do tubo " + (Hb > 0 ? "subir " : "baixar ") + la(Hb) + " (e o que está ligado ali acompanha)" : Za + " " + ab() + " " + (Eb > 0 ? "baixar " : "subir ") + la(Eb);
var nc = Fb ? (Ma === "aparelho" ? "O aparelho " + Ba : Ya + " " + Wa()) + " fica parad" + (Ma === "aparelho" || !Xa ? "o" : "a") + "." : Ya + " " + Wa() + (hb ? " já tem " + hb + (hb === 1 ? " ligação." : " ligações.") : " não tem nada ligado, mas mover tudo junto " + (ic.ok ? (ic.resumo.mudaram.some(function (pc) { return pc !== Ca; }) ? "muda a inclinação de outros tubos." : "muda a inclinação do próprio tubo.") : "não dá."));
var oc = Fb ? "A — trazer o tubo (a outra ponta dele " + (Hb > 0 ? "sobe " : "baixa ") + la(Hb) + "): " : "A — Mover tudo junto (" + Za + " " + ab() + (Eb > 0 ? " baixa " : " sobe ") + la(Eb) + "): ";
return { ok: false, pergunta: true, motivo: "escolha", erro: "escolha", ops: [], avisos: [], ids: [], apagados: [], deslocamento: Fb ? Hb : Eb, ligados: hb, boca: Ib,
mensagem: nc + " Para o tubo " + Ca + " chegar na boca " + pb.id + (xb <= 5e-4 ? " levando-o de " + l(xb) + "% à mínima de " + l(Cb) + "%" : " mantendo " + l(Cb) + "%") + ", precisaria " + mc + ". Mover tudo junto, ou ajustar só o tubo (que muda a inclinação dele)?",
opcoes: [{ modo: "tudo", ok: ic.ok, texto: ic.ok ? oc + ic.mensagem : oc.replace(/ \(.*$/, ": ").replace(/:\s*$/, "") + ": não dá (" + ic.motivo + ")" },
{ modo: "tubo", ok: kc.ok, texto: kc.ok ? "B — Ajustar só o tubo: " + kc.mensagem : "B — Ajustar só o tubo: não dá (" + kc.motivo + ")" }] };
}
function ra(xa, ya, za, Aa) {
Aa = Aa || {}; ya = G(ya);
var Ba = c(); if (!Ba) return F("O motor das instalações não está carregado.");
var Ca = I(xa)[ya], Da = M(Ca, ya); if (Da) return F(Da);
var Ea = Aa.modo === "cima" || Aa.modo === "baixo" ? Aa.modo : "lateral", Fa = Ea !== "lateral";
if (Ca.vertical || !(Ca.comprimentoH > 0.05)) return F("O tubo " + ya + " é vertical: o desvio vale para tubo deitado.");
if (Fa && !z[Ca.sistema]) {
if (Ca.sistema === "esgoto" || Ca.sistema === "pluvial") return F("Esgoto não pode subir; para descer o resto do trecho use Subir/descer trecho.");
return F("O desvio por " + (Ea === "cima" ? "cima" : "baixo") + " vale só para água fria e quente (sistemas de pressão); o " + J(Ca.sistema) + " desvia pelo lado.");
}
var Ga = Ca.comprimentoH, Ha = D(), Ia = e(Aa.comprimento, t), Ja = e(Aa.afastamento, NaN);
var Ka = Math.max(2 * (L(Ca) / 2) + E(), Ha / (Fa ? 1 : Math.SQRT2));
if (!isFinite(Ja)) Ja = Ka;
if (!(Ja > 0)) return F("Informe o afastamento do desvio (maior que zero).");
if (!(Ia >= Ha)) return F("A parte deslocada tem de ter pelo menos " + k(Ha) + " cm entre os joelhos (informado " + k(Ia) + " cm).");
if (!Fa && Ja * Math.SQRT2 < Ha - 1e-9) return F("Com afastamento de " + k(Ja) + " cm a perna a 45° teria " + k(Ja * Math.SQRT2) + " cm, menos que o mínimo entre nós (" + k(Ha) + " cm).");
if (Fa && Ja < Ha - 1e-9) return F("Com afastamento de " + k(Ja) + " cm a perna a 45° teria " + k(Ja * Math.SQRT2) + " cm de comprimento e " + k(Ja) + " cm em planta, menos que o mínimo entre nós (" + k(Ha) + " cm).");
var La = null;
if (za && za.ponto) { La = (za.ponto.x - Ca.p1.x) * (Ca.p2.x - Ca.p1.x) / Ga + (za.ponto.z - Ca.p1.z) * (Ca.p2.z - Ca.p1.z) / Ga; }
else if (za && za.distancia != null) La = e(za.distancia, Ga / 2);
else La = Ga / 2;
var Ma = [], Na = Ha + Ia / 2 + Ja, Oa = Ga - Ha - Ia / 2 - Ja;
if (Na > Oa + 1e-9) return F("O desvio ocupa " + k(Ha * 2 + Ia + 2 * Ja) + " cm de tubo (2 pernas de " + k(Ja) + " cm, parte deslocada de " + k(Ia) + " cm e " + k(Ha) + " cm de reta em cada ponta) e o tubo " + ya + " tem " + k(Ga) + " cm em planta.");
if (La < Na - 1e-9 || La > Oa + 1e-9) { Ma.push("O ponto clicado ficava perto demais da ponta: o desvio foi deslocado " + k(La < Na ? Na - La : La - Oa) + " cm para dentro."); La = Math.max(Na, Math.min(Oa, La)); }
var Pa = La - Ia / 2 - Ja, Qa = (Ca.p2.x - Ca.p1.x) / Ga, Ra = (Ca.p2.z - Ca.p1.z) / Ga, Sa = -Ra, Ta = Qa, Ua = Aa.lado === -1 ? -1 : 1;
var Va = Ea === "baixo" ? -1 : 1;
var Wa = [[0, 0, 0], [Pa, 0, 0], [Pa + Ja, Fa ? 0 : Ja, Fa ? Va * Ja : 0], [Pa + Ja + Ia, Fa ? 0 : Ja, Fa ? Va * Ja : 0], [Pa + 2 * Ja + Ia, 0, 0], [Ga, 0, 0]];
var Xa = [0], Ya;
for (Ya = 1; Ya < Wa.length; Ya++) Xa.push(Xa[Ya - 1] + Math.sqrt(Math.pow(Wa[Ya][0] - Wa[Ya - 1][0], 2) + Math.pow(Wa[Ya][1] - Wa[Ya - 1][1], 2)));
var Za = Xa[Xa.length - 1], _a = [];
for (Ya = 0; Ya < Wa.length; Ya++) {
var $a = Fa ? Ca.p1.y + (Ca.p2.y - Ca.p1.y) * Wa[Ya][0] / Ga : Ca.p1.y + (Ca.p2.y - Ca.p1.y) * Xa[Ya] / Za;
_a.push({ x: f(Ca.p1.x + Qa * Wa[Ya][0] + Sa * Wa[Ya][1] * Ua), y: g($a + Wa[Ya][2]), z: f(Ca.p1.z + Ra * Wa[Ya][0] + Ta * Wa[Ya][1] * Ua) });
}
_a[0] = { x: Ca.p1.x, y: Ca.p1.y, z: Ca.p1.z }; _a[5] = { x: Ca.p2.x, y: Ca.p2.y, z: Ca.p2.z };
var ab = null;
if (K(Ca.sistema)) {
var bb = Ba.declMinDn(Ca.sistema, Ca.dn), cb = Ca.p1.y - Ca.p2.y;
ab = cb / Za * 100;
if (cb <= 1e-9) return F("O tubo " + ya + " não desce no sentido do traço: o desvio de " + J(Ca.sistema) + " pede declividade.");
if (ab < bb - 1e-3) return F("O desvio alonga o caminho em " + k(Za - Ga) + " cm e a declividade ficaria " + l(ab) + "% (era " + l(cb / Ga * 100) + "%), abaixo do mínimo de " + l(bb) + "% para o DN " + Ca.dn + ". Use um afastamento menor ou suba o início do tubo.");
}
var db = R(xa, Aa.ops), eb = [], fb = [], gb;
var hb = d(xa.instalacoes.acessorios);
if (hb.some(function (pb) { return String(pb.trecho) === String(Ca.id) || (pb.novoId != null && String(pb.novoId) === String(Ca.id)); })) return F("O tubo " + ya + " faz parte de um registro: aplique o desvio no outro trecho.");
for (gb = 0; gb < 5; gb++) {
var ib = N(Ca, _a[gb], _a[gb + 1]); O(ib);
if (gb === 0) P(ib, Ca, "p1", "p1");
if (gb === 4) P(ib, Ca, "p2", "p2");
ib.id = gb === 0 ? Ca.id : Q(db, Ca.id, xa); fb.push(ib.id); eb.push(ib);
}
var jb = S(xa, eb); if (!jb) return F("O editor recusaria o desvio (geometria inválida).");
var kb = T(xa, Aa.avaliarFam), lb = T(jb, Aa.avaliarFam);
var mb = (lb.tipos.joelho45 || 0) - (kb.tipos.joelho45 || 0);
if (lb.n - kb.n !== 4 || mb !== 4 || lb.livres !== kb.livres)
return F("A rede deduziria " + (lb.n - kb.n) + " conexões novas (" + mb + " joelhos de 45°) em vez dos 4 joelhos de 45° do desvio: nada foi aplicado.");
var nb = W(xa, jb, fb, Aa.avaliarFam, Aa);
if (nb.falha) return F(nb.falha.charAt(0).toUpperCase() + nb.falha.slice(1) + " — o desvio cria esse PROIBIDO de projetista: nada foi aplicado.", Ma);
Ma = Ma.concat(nb.avisos).concat(V(kb.R, lb.R));
var ob = Fa ? "por " + (Ea === "cima" ? "cima" : "baixo") + " (" + k(Ja) + " cm)" : "pelo lado " + (Ua === 1 ? "A" : "B") + " (" + k(Ja) + " cm; Tab troca de lado)";
return { ok: true, motivo: null, erro: null, ops: eb, avisos: Ma, ids: fb, apagados: [], estado: jb, modo: Ea, afastamento: Ja, comprimentoDeslocado: Ia, joelhos: 4, declividade: ab, pontos: _a,
rede: { antes: kb.n, depois: lb.n }, padraoAfastamento: Ka,
mensagem: "Desvio " + ob + " no tubo " + ya + ": 4 joelhos de 45° e " + k(Ia) + " cm de reta deslocada" + (ab != null ? "; declividade " + l(ab) + "% pelo caminho mais longo (+" + k(Za - Ga) + " cm)" : "") };
}
function sa(xa, ya, za, Aa) {
Aa = Aa || {}; za = G(za);
var Ba = c(), Ca = b("HidSubirTubo", "./hidsubirtubo.js"); if (!Ba || !Ca) return F("O motor de subir/descer trecho (js/hidsubirtubo.js) não está carregado.");
var Da = Aa.modo === "topo" || Aa.modo === "fundo" ? Aa.modo : "centro";
var Ea = I(xa), Fa = Ea[za], Ga = M(Fa, za); if (Ga) return F(Ga);
if (!z[Fa.sistema]) return F("O tubo de referência " + za + " é de " + J(Fa.sistema) + ": alinhar cota vale para água (pressão); no esgoto a cota vem da declividade.");
if (Math.abs(Fa.p1.y - Fa.p2.y) > 0.002) return F("O tubo de referência " + za + " não está na horizontal (" + k(Math.abs(Fa.p1.y - Fa.p2.y)) + " cm de diferença entre as pontas).");
var Ha = (Fa.p1.y + Fa.p2.y) / 2, Ia = L(Fa), Ja = Ha + Ia / 2, Ka = Ha - Ia / 2;
var La = [], Ma = {}; d(ya).forEach(function (Za) { Za = G(Za); if (Za !== za && !Ma[Za]) { Ma[Za] = 1; La.push(Za); } });
if (!La.length) return F("Selecione os tubos a alinhar e, por último, o tubo de referência.");
var Na = [], Oa = [], Pa = [], Qa = [], Ra = xa, Sa = [], Ta = [];
La.forEach(function (Za) {
var _a = Ua(Ra)[Za];
function $a(hb) { Na.push({ id: Za, motivo: hb }); }
if (!Ea[Za]) return $a("não encontrado nas instalações");
if (K(Ea[Za].sistema)) return $a(J(Ea[Za].sistema) + ": a cota vem da declividade (use Subir/descer trecho)");
if (!z[Ea[Za].sistema]) return $a("é de " + J(Ea[Za].sistema) + ": alinhar cota vale só para água");
if (Ea[Za].sistema !== Fa.sistema) return $a("é de " + J(Ea[Za].sistema) + " e a referência é de " + J(Fa.sistema));
var ab = M(_a, Za); if (ab) return $a(ab);
if (_a.vertical) return $a("é vertical");
if (Math.abs(_a.p1.y - _a.p2.y) > 0.002) return $a("não está na horizontal (" + k(Math.abs(_a.p1.y - _a.p2.y)) + " cm de diferença entre as pontas)");
var bb = (_a.p1.y + _a.p2.y) / 2, cb = L(_a), db = Da === "topo" ? Ja - cb / 2 : (Da === "fundo" ? Ka + cb / 2 : Ha), eb = db - bb;
if (Math.abs(eb) < 0.0005) { Pa.push(Za); return; }
var fb = Ca.subirTrecho(Ra, Za, eb, { avaliarFam: Aa.avaliarFam, auditor: Aa.auditor });
if (!fb.ok) return $a(fb.erro);
var gb = I(fb.estado)[za];
if (!gb || Math.abs((gb.p1.y + gb.p2.y) / 2 - Ha) > 0.0005) return $a("está ligado ao tubo de referência sem uma vertical no meio: o trecho todo subiria junto, inclusive a referência");
Ra = fb.estado; Oa.push(Za); Qa = Qa.concat(fb.ops); fb.ids.forEach(function (hb) { if (Ta.indexOf(hb) < 0) Ta.push(hb); });
d(fb.avisos).forEach(function (hb) { if (Sa.indexOf(hb) < 0) Sa.push(hb); });
});
function Ua(Za) { return I(Za); }
if (!Oa.length) {
var Va = Pa.length && !Na.length ? "Os tubos já estão na cota do " + za + "." : "Nenhum tubo pôde ser alinhado: " + Na.map(function (Za) { return Za.id + " (" + Za.motivo + ")"; }).join("; ") + (Pa.length ? "; já estavam na cota: " + Pa.join(", ") : "") + ".";
var Wa = F(Va, Sa); Wa.fora = Na; Wa.ja = Pa; return Wa;
}
var Xa = {}; Qa.forEach(function (Za, _a) { if (Za.op === "trecho") Xa[Za.id] = _a; });
Qa = Qa.filter(function (Za, _a) { return Za.op !== "trecho" || Xa[Za.id] === _a; });
var Ya = S(xa, Qa.filter(function (Za) { return Za.op === "trecho"; }));
return { ok: true, motivo: null, erro: null, ops: Qa, avisos: Sa, ids: Ta, apagados: [], estado: Ra, alinhados: Oa, fora: Na, ja: Pa, modo: Da, cota: Ha,
mensagem: "Alinhou " + Oa.length + (Oa.length === 1 ? " tubo" : " tubos") + " na cota " + (Da === "centro" ? "do eixo" : Da === "topo" ? "do topo" : "do fundo") + " do " + za + " (" + String(f(Da === "topo" ? Ja : Da === "fundo" ? Ka : Ha)).replace(".", ",") + " m; as verticais ligadas esticaram ou encolheram)" +
(Na.length ? "; ficaram de fora: " + Na.map(function (Za) { return Za.id + " (" + Za.motivo + ")"; }).join("; ") : "") + (Pa.length ? "; já estavam na cota: " + Pa.join(", ") : "") };
}
function ta(xa, ya, za, Aa) {
Aa = Aa || {}; ya = G(ya);
var Ba = c(); if (!Ba) return F("O motor das instalações não está carregado.");
var Ca = I(xa)[ya], Da = M(Ca, ya); if (Da) return F(Da);
if (Ca.sistema !== "esgoto") return F("O ponto de inspeção vale para o esgoto (NBR 8160): o tubo " + ya + " é de " + J(Ca.sistema) + ".");
if (Ca.vertical || !(Ca.comprimentoH > 0.05)) return F("O tubo " + ya + " é vertical: a inspeção entra no tubo deitado.");
if (!Ba.pecaLinhaExiste || !Ba.pecaLinhaExiste("te_inspecao", Ca.material, Ca.dn))
return F("Não há tê de inspeção de " + ((Ba.MATERIAIS[Ca.material] || {}).nome || Ca.material) + " DN " + Ca.dn + " no catálogo dos fabricantes (existe nos DN 75, 100 e 150 de PVC esgoto): troque o DN ou use uma caixa de inspeção.");
var Ea = e(Aa.minimo, 2 * D()), Fa = $(xa, ya, za, { avaliarFam: Aa.avaliarFam, semMarca: true, minimo: Ea });
if (!Fa.ok) return Fa;
var Ga = Fa.ops[0]; Ga.pecaFim = "te_inspecao";
var Ha = S(xa, Fa.ops); if (!Ha) return F("O editor recusaria a inspeção (geometria inválida).");
var Ia = T(xa, Aa.avaliarFam), Ja = T(Ha, Aa.avaliarFam), Ka = U(Ja.R, Fa.ponto, (Ba.TOL || 0.02) * 1.5).filter(function (La) { return La.tipo === "te_inspecao"; });
if (!Ka.length) return F("A rede não montou o tê de inspeção no nó (" + (U(Ja.R, Fa.ponto, (Ba.TOL || 0.02) * 1.5).map(function (La) { return La.tipo; }).join(", ") || "nenhuma conexão") + "): nada foi inserido.");
if (Ja.n > Ia.n + 1) return F("A inspeção criaria mais de uma conexão (" + Ia.n + " → " + Ja.n + "): nada foi inserido.");
return { ok: true, motivo: null, erro: null, ops: Fa.ops, avisos: V(Ia.R, Ja.R), ids: Fa.ids, apagados: [], estado: Ha, ponto: Fa.ponto, conexao: "te_inspecao", rede: { antes: Ia.n, depois: Ja.n },
mensagem: "Tê de inspeção DN " + Ca.dn + " no tubo " + ya + ", a " + k(Math.sqrt(Math.pow(Fa.ponto.x - Ca.p1.x, 2) + Math.pow(Fa.ponto.y - Ca.p1.y, 2) + Math.pow(Fa.ponto.z - Ca.p1.z, 2))) + " cm do início (a peça do catálogo, no orçamento)" };
}
function ua(xa, ya, za, Aa) {
Aa = Aa || {}; var Ba = G(ya), Ca = G(za), Da = c();
if (!Da) return F("O motor das instalações não está carregado.");
if (!Ba || !Ca || Ba === Ca) return F("Escolha duas peças diferentes (Ctrl+clique soma).");
var Ea = Da.TOL || 0.02, Fa = H(xa), Ga = Da.rede(xa, Aa.avaliarFam), Ha = (xa && xa.instalacoes) || {};
var Ia = function (Xa) { return Aa.nome ? Aa.nome(Xa) : Xa; };
var Ja = {}; d(Ha.acessorios).forEach(function (Xa) { Ja[Xa.id] = 1; }); d(Ga.acessorios).forEach(function (Xa) { Ja[Xa.id] = 1; });
var Ka = {}; Fa.forEach(function (Xa) { (Ka[Xa.sistema] = Ka[Xa.sistema] || []).push(Xa); });
var La = [], Ma = [], Na = [], Oa = [], Pa = [], Qa = [], Ra = false, Sa = false, Ta = false, Ua = {};
var Va = function (Xa, Ya) { var Za = { x: Xa.p2.x - Xa.p1.x, y: Xa.p2.y - Xa.p1.y, z: Xa.p2.z - Xa.p1.z }, _a = Za.x * Za.x + Za.y * Za.y + Za.z * Za.z;
var $a = _a > 0 ? Math.max(0, Math.min(1, ((Ya.x - Xa.p1.x) * Za.x + (Ya.y - Xa.p1.y) * Za.y + (Ya.z - Xa.p1.z) * Za.z) / _a)) : 0;
return { s: $a, L: Math.sqrt(_a), d: i(Ya, { x: Xa.p1.x + Za.x * $a, y: Xa.p1.y + Za.y * $a, z: Xa.p1.z + Za.z * $a }) }; };
var Wa = function (Xa, Ya) { return { x: f(Xa.p1.x + (Xa.p2.x - Xa.p1.x) * Ya), y: g(Xa.p1.y + (Xa.p2.y - Xa.p1.y) * Ya), z: f(Xa.p1.z + (Xa.p2.z - Xa.p1.z) * Ya) }; };
Object.keys(Ka).forEach(function (Xa) {
var Ya = Ka[Xa], Za = [], _a = [], $a = {}, ab = {}, bb = {};
var cb = function (wb) { for (var xb = 0; xb < Za.length; xb++) if (i(Za[xb], wb) <= Ea + 0.001) return xb; Za.push({ x: wb.x, y: wb.y, z: wb.z }); return Za.length - 1; };
var db = {}; Ya.forEach(function (wb) { db[wb.id] = wb; });
var eb = d(Ga.ligacoes).filter(function (wb) { return db[wb.trecho]; });
Ya.forEach(function (wb) {
var xb = [0, 1];
var yb = function (Bb) { var Cb = Va(wb, Bb); if (Cb.d <= Ea && Cb.s * Cb.L > Ea && (1 - Cb.s) * Cb.L > Ea) xb.push(Cb.s); };
Ya.forEach(function (Bb) { if (Bb !== wb) { yb(Bb.p1); yb(Bb.p2); } });
eb.forEach(function (Bb) { if (Bb.trecho === wb.id && Bb.y != null) yb(Bb); });
xb.sort(function (Bb, Cb) { return Bb - Cb; });
var zb = i(wb.p1, wb.p2), Ab = 0; ab[wb.id] = [];
xb.slice(1).forEach(function (Bb) {
if ((Bb - Ab) * zb <= Ea) return;
var Cb = { t: wb, s0: Ab, s1: Bb, a: cb(Wa(wb, Ab)), b: cb(Wa(wb, Bb)), len: (Bb - Ab) * zb };
_a.push(Cb); ab[wb.id].push(Cb); Ab = Bb;
});
});
var fb = function (wb, xb) { ($a[xb] = $a[xb] || {})[wb] = 1; };
var gb = function (wb, xb, yb) { var zb = null, Ab = yb; d(ab[wb]).forEach(function (Bb) { [Bb.a, Bb.b].forEach(function (Cb) { var Db = i(Za[Cb], xb); if (Db < Ab) { Ab = Db; zb = Cb; } }); }); return zb; };
eb.forEach(function (wb) {
var xb = wb.tipo === "peca" ? wb.alvo : wb.famInst; if (xb == null) return;
var yb = wb.y != null ? gb(wb.trecho, wb, 1e9) : null; if (yb != null) fb(yb, String(xb));
});
d(Ga.conexoes).forEach(function (wb) { if (wb.sistema !== Xa) return; _a.forEach(function (xb) { [xb.a, xb.b].forEach(function (yb) { if (i(Za[yb], wb) <= 0.05) fb(yb, String(wb.id)); }); }); });
Ya.forEach(function (wb) { d(ab[wb.id]).forEach(function (xb) { fb(xb.a, String(wb.id)); fb(xb.b, String(wb.id)); }); });
var hb = Object.keys($a[Ba] || {}).map(Number), ib = $a[Ca] || {};
if (hb.length) Sa = true; if (Object.keys(ib).length) Ta = true;
if (!hb.length || !Object.keys(ib).length) return;
var jb = Za.map(function () { return []; });
_a.forEach(function (wb) { jb[wb.a].push({ n: wb.b, e: wb, len: wb.len }); jb[wb.b].push({ n: wb.a, e: wb, len: wb.len }); });
Object.keys($a).forEach(function (wb) { if (db[wb]) return; var xb = Object.keys($a[wb]).map(Number); xb.forEach(function (yb) { xb.forEach(function (zb) { if (yb !== zb) jb[yb].push({ n: zb, e: null, len: 0 }); }); }); });
var kb = {}, lb = {}, mb = [], nb = null;
hb.forEach(function (wb) { kb[wb] = 0; mb.push(wb); });
while (mb.length) {
mb.sort(function (wb, xb) { return kb[wb] - kb[xb]; });
var ob = mb.shift(); if (ib[ob]) { nb = ob; break; }
jb[ob].forEach(function (wb) { var xb = kb[ob] + wb.len; if (kb[wb.n] == null || xb < kb[wb.n] - 1e-9) { kb[wb.n] = xb; lb[wb.n] = { de: ob, e: wb.e }; if (mb.indexOf(wb.n) < 0) mb.push(wb.n); } });
}
if (nb == null) return;
var pb = [];
for (var qb = nb; lb[qb]; qb = lb[qb].de) if (lb[qb].e) pb.push(lb[qb].e);
[Ba, Ca].forEach(function (wb) { d(ab[wb]).forEach(function (xb) { if (pb.indexOf(xb) < 0) pb.push(xb); }); });
if (!pb.length) return;
Ra = true;
var rb = function (wb) { return pb.indexOf(wb) >= 0; };
pb.forEach(function (wb) { bb[wb.t.id] = 1; Ma.push({ op: "trecho", id: "sai-" + Ma.length, sistema: Xa, material: wb.t.material, dn: wb.t.dn, p1: Wa(wb.t, wb.s0), p2: Wa(wb.t, wb.s1) }); });
var sb = 0, tb = 0, ub = [];
Object.keys(bb).forEach(function (wb) {
var xb = db[wb], yb = [], zb = null;
ab[wb].forEach(function (Ab) { if (rb(Ab)) { zb = null; return; } if (!zb) yb.push(zb = []); zb.push(Ab); });
ub.push({ t: xb, fica: yb });
});
ub.forEach(function (wb) {
var xb = wb.t, yb = i(xb.p1, xb.p2), zb = wb.fica, Ab = zb.reduce(function (Bb, Cb) { return Bb + Cb.reduce(function (Db, Eb) { return Db + Eb.len; }, 0); }, 0);
sb += yb - Ab; tb++;
if (!zb.length) { La.push({ op: "apagar", id: xb.id }); Na.push(xb.id); return; }
Oa.push(xb.id);
zb.forEach(function (Bb, Cb) {
var Db = Da.opDoTrecho(xb), Eb = Bb[0].s0, Fb = Bb[Bb.length - 1].s1;
if (Cb > 0) Db.id = Q(Ua, String(xb.id), xa);
Db.p1 = Wa(xb, Eb); Db.p2 = Wa(xb, Fb);
if (Eb > 0) delete Db.pecaIni; if (Fb < 1) delete Db.pecaFim;
La.push(Db);
});
});
Pa.push(J(Xa) + ": " + tb + (tb > 1 ? " trechos" : " trecho") + ", " + (Math.round(sb * 100) / 100).toFixed(2).replace(".", ",") + " m");
var vb = function (wb) { return _a.some(function (xb) { return !rb(xb) && (xb.a === wb || xb.b === wb); }); };
Object.keys($a).forEach(function (wb) {
if (db[wb] || wb === Ba || wb === Ca || Ja[wb] || d(Ga.conexoes).some(function (yb) { return String(yb.id) === wb; })) return;
var xb = Object.keys($a[wb]).map(Number);
if (xb.some(function (yb) { return pb.some(function (zb) { return zb.a === yb || zb.b === yb; }); }) && !xb.some(vb)) Qa.push(Ia(wb) + " fica sem a ligação de " + J(Xa) + ".");
});
});
if (!Ra) return F(!Sa || !Ta ? "Uma das duas peças não tem tubo ligado: não há caminho para apagar." : "Não há caminho de tubos entre as duas peças escolhidas.");
return { ok: true, ops: La, saem: Ma, apagados: Na, tocados: Oa, ids: Na.concat(Oa), textos: Pa, avisos: Qa, motivo: "", mensagem: "Sai o caminho: " + Pa.join("; ") + "." };
}
function va(xa, ya, za) {
za = za || {}; var Aa = c(), Ba = G(ya);
if (!Aa) return F("O motor das instalações não está carregado.");
var Ca = H(xa), Da = (xa && xa.instalacoes) || {}, Ea = Aa.rede(xa, za.avaliarFam), Fa = (Aa.TOL || 0.02) + 0.001, Ga = {};
Ca.forEach(function (Wb) { Ga[Wb.id] = Wb; });
var Ha = "Este trecho não está entre dois tubos: não há o que religar (use Delete).", Ia = "Há um tê com os três ramais ligados numa ponta: apague o ramal antes de religar.";
var Ja = function (Wb, Xb) { return String((Math.round(Wb * Math.pow(10, Xb)) / Math.pow(10, Xb)).toFixed(Xb)).replace(".", ","); };
var Ka = function (Wb, Xb) { return Ca.filter(function (Yb) { return Yb.id !== Wb.id && Yb.sistema === Wb.sistema && (i(Yb.p1, Xb) <= Fa || i(Yb.p2, Xb) <= Fa); }); };
var La = function (Wb, Xb) { return i(Wb.p1, Xb) <= i(Wb.p2, Xb) ? "p2" : "p1"; };
var Ma = Ga[Ba];
if (!Ma) {
var Na = d(Ea.conexoes).filter(function (Wb) { return String(Wb.id) === Ba; })[0];
if (!Na) return F("Selecione o trecho do meio (ou um joelho dele).");
var Oa = d(Na.ramos).filter(function (Wb) { return Ga[Wb]; });
if (Oa.length > 2) return F("O tê tem os três ramais ligados: apague o ramal antes de religar.");
var Pa = Oa.map(function (Wb) { return Ga[Wb]; }).filter(function (Wb) {
var Xb = i(Wb.p1, Na) >= i(Wb.p2, Na) ? Wb.p1 : Wb.p2; return Ka(Wb, Xb).length === 1;
}).sort(function (Wb, Xb) { return i(Wb.p1, Wb.p2) - i(Xb.p1, Xb.p2); });
if (Oa.length < 2 || !Pa.length) return F("Este joelho já é o encontro dos dois tubos: não há trecho do meio para tirar (o Delete apaga o joelho).");
Ma = Pa[0];
}
var Qa = function (Wb) {
var Xb = [], Yb = Ma, Zb = Ma[Wb], _b = 0;
while (_b++ < 3) {
var $b = Ka(Yb, Zb); if ($b.length !== 1) { Xb.fim = $b.length; break; }
var ac = La($b[0], Zb); Xb.push({ t: $b[0], perto: ac === "p1" ? "p2" : "p1" }); Yb = $b[0]; Zb = $b[0][ac];
}
return Xb;
};
var Ra = Qa("p1"), Sa = Qa("p2");
if (!Ra.length || !Sa.length) return F((!Ra.length && Ra.fim > 1) || (!Sa.length && Sa.fim > 1) ? Ia : Ha);
var Ta = function (Wb) { var Xb = Wb.t[Wb.perto === "p1" ? "p2" : "p1"], Yb = Wb.t[Wb.perto]; var Zb = { x: Yb.x - Xb.x, y: Yb.y - Xb.y, z: Yb.z - Xb.z }, _b = Math.sqrt(Zb.x * Zb.x + Zb.y * Zb.y + Zb.z * Zb.z) || 1; return { x: Zb.x / _b, y: Zb.y / _b, z: Zb.z / _b }; };
var Ua = function (Wb, Xb) { return Wb.x * Xb.x + Wb.y * Xb.y + Wb.z * Xb.z; };
var Va = function (Wb, Xb) { var Yb = Wb.y * Xb.z - Wb.z * Xb.y, Zb = Wb.z * Xb.x - Wb.x * Xb.z, _b = Wb.x * Xb.y - Wb.y * Xb.x; return Math.sqrt(Yb * Yb + Zb * Zb + _b * _b); };
var Wa = function (Wb) { return Wb.t[Wb.perto === "p1" ? "p2" : "p1"]; };
var Xa = function (Wb, Xb) {
var Yb = Ta(Wb), Zb = Ta(Xb), _b = Wa(Wb), $b = Wa(Xb), ac = { x: $b.x - _b.x, y: $b.y - _b.y, z: $b.z - _b.z };
return Va(Yb, Zb) < 0.002 && Ua(Yb, Zb) < 0 && Va(ac, Yb) <= 0.005;
};
var Ya = Ra[0], Za = Sa[0], _a = [Ma];
if (!Xa(Ya, Za)) {
[[1, 1], [2, 0], [0, 2]].some(function (Wb) {
var Xb = Ra[Wb[0]], Yb = Sa[Wb[1]]; if (!Xb || !Yb || !Xa(Xb, Yb)) return false;
var Zb = [Ma].concat(Ra.slice(0, Wb[0]).map(function (ac) { return ac.t; }), Sa.slice(0, Wb[1]).map(function (ac) { return ac.t; }));
var _b = Ta(Xb), $b = Zb.map(function (ac) { var bc = { x: ac.p2.x - ac.p1.x, y: ac.p2.y - ac.p1.y, z: ac.p2.z - ac.p1.z }; return Math.acos(Math.min(1, Math.abs(Ua(bc, _b)) / (Math.sqrt(Ua(bc, bc)) || 1))) * 180 / Math.PI; });
if ($b.filter(function (ac) { return Math.abs(ac - 45) <= 3; }).length !== 2 || $b.filter(function (ac) { return ac <= 3; }).length !== 1) return false;
Ya = Xb; Za = Yb; _a = Zb; return true;
});
}
var $a = Ya.t, ab = Za.t;
if ($a.id === ab.id || _a.indexOf($a) >= 0 || _a.indexOf(ab) >= 0) return F(Ha);
if ($a.material !== ab.material) return F("Os dois tubos são de materiais diferentes: não há peça para juntar.");
var bb = {}; _a.forEach(function (Wb) { bb[Wb.id] = 1; });
if (d(Da.acessorios).some(function (Wb) { return bb[Wb.trecho]; })) return F("Há registro ou acessório no trecho que sairia: tire-o antes.");
if (d(Ea.ligacoes).some(function (Wb) { return bb[Wb.trecho]; })) return F("O trecho que sairia alimenta um ponto de aparelho ou peça.");
var cb = function (Wb, Xb) { var Yb = { x: Wb.p2.x - Wb.p1.x, y: Wb.p2.y - Wb.p1.y, z: Wb.p2.z - Wb.p1.z }, Zb = Ua(Yb, Yb), _b = Zb > 0 ? ((Xb.x - Wb.p1.x) * Yb.x + (Xb.y - Wb.p1.y) * Yb.y + (Xb.z - Wb.p1.z) * Yb.z) / Zb : 0, $b = Math.sqrt(Zb);
return _b * $b > Fa && (1 - _b) * $b > Fa && i(Xb, { x: Wb.p1.x + Yb.x * _b, y: Wb.p1.y + Yb.y * _b, z: Wb.p1.z + Yb.z * _b }) <= Fa; };
if (Ca.some(function (Wb) { return !bb[Wb.id] && _a.some(function (Xb) { return Wb.sistema === Xb.sistema && (cb(Xb, Wb.p1) || cb(Xb, Wb.p2)); }); })) return F("Há um ramal ligado no trecho que sairia: apague o ramal antes.");
var db = Ta(Ya), eb = Ta(Za), fb = Wa(Ya), gb = Wa(Za), hb = $a[Ya.perto], ib = ab[Za.perto];
var jb = $a.sistema === "esgoto" || $a.sistema === "pluvial", kb = Math.abs(db.y) < 0.2 && Math.abs(eb.y) < 0.2;
var lb = _a.map(function (Wb) { return { op: "apagar", id: Wb.id }; }), mb = null, nb = false, ob = [];
var pb = function (Wb, Xb) { var Yb = Math.hypot(Xb.x - Wb.x, Xb.z - Wb.z); return Yb > 1e-6 ? (Wb.y - Xb.y) / Yb * 100 : null; };
var qb = function (Wb) { return Aa.inclinacaoMinima(Wb.sistema, Wb.dn); };
var rb = function (Wb, Xb) { var Yb = Aa.opDoTrecho(Wb.t); Yb[Wb.perto] = { x: f(Xb.x), y: g(Xb.y), z: f(Xb.z) }; delete Yb[Wb.perto === "p1" ? "pecaIni" : "pecaFim"]; return Yb; };
if (Va(db, eb) < 0.002) {
if (!Xa(Ya, Za)) return F("Os dois tubos são paralelos e não alinhados: não há cruzamento para religar.");
if (Math.abs($a.dn - ab.dn) <= 0.5) {
nb = true;
if (jb && kb) { var sb = pb(fb.y >= gb.y ? fb : gb, fb.y >= gb.y ? gb : fb); if (sb != null && Aa.abaixoDaMinima($a.sistema, $a.dn, sb)) return F("Num tubo só o caimento ficaria em " + Ja(sb, 1) + " % (mínimo " + Ja(qb($a), 1) + " % no DN " + $a.dn + "): não religo."); }
lb.push(rb(Ya, gb)); lb.push({ op: "apagar", id: ab.id });
mb = null;
} else { mb = ib; lb.push(rb(Ya, ib)); }
} else {
var tb = { x: fb.x - gb.x, y: fb.y - gb.y, z: fb.z - gb.z }, ub, vb;
if (jb && kb) {
var wb = db.x * eb.z - db.z * eb.x; if (Math.abs(wb) < 1e-6) return F("Os dois tubos não se cruzam em planta: não há como religar.");
ub = ((gb.x - fb.x) * eb.z - (gb.z - fb.z) * eb.x) / wb; vb = ((gb.x - fb.x) * db.z - (gb.z - fb.z) * db.x) / wb;
} else {
var xb = Ua(db, eb), yb = Ua(db, tb), zb = Ua(eb, tb), Ab = 1 - xb * xb;
ub = (xb * zb - yb) / Ab; vb = (zb - xb * yb) / Ab;
var Bb = i({ x: fb.x + db.x * ub, y: fb.y + db.y * ub, z: fb.z + db.z * ub }, { x: gb.x + eb.x * vb, y: gb.y + eb.y * vb, z: gb.z + eb.z * vb });
if (Bb > 0.005) return F("Os eixos dos dois tubos não se cruzam (passam a " + Ja(Bb * 100, 1) + " cm um do outro): não há como religar.");
}
if (ub < s || vb < s) return F("O cruzamento fica para trás de um dos tubos: não há como religar.");
var Cb = { x: fb.x + db.x * ub, y: fb.y + db.y * ub, z: fb.z + db.z * ub }, Db = { x: gb.x + eb.x * vb, y: gb.y + eb.y * vb, z: gb.z + eb.z * vb };
if (jb && kb) {
var Eb = hb.y >= ib.y, Fb = Eb ? Ya : Za, Gb = Eb ? Db : Cb, Hb = Wa(Fb);
mb = { x: Gb.x, y: Gb.y, z: Gb.z };
var Ib = pb(Hb, mb), Jb = pb(Hb, Fb.t[Fb.perto]);
if (Ib == null || Aa.abaixoDaMinima(Fb.t.sistema, Fb.t.dn, Ib)) return F("O caimento do tubo de cima cairia para " + Ja(Ib || 0, 1) + " % (mínimo " + Ja(qb(Fb.t), 1) + " % no DN " + Fb.t.dn + "): não religo.");
if (Jb != null && Math.abs(Ib - Jb) > 0.05) ob.push("o caimento do tubo de cima passa de " + Ja(Jb, 2) + " % para " + Ja(Ib, 2) + " %");
var Kb = Math.hypot(mb.x - Hb.x, mb.z - Hb.z) || 1, Lb = Wa(Eb ? Za : Ya), Mb = Math.hypot(Lb.x - mb.x, Lb.z - mb.z) || 1;
var Nb = ((mb.x - Hb.x) * (Lb.x - mb.x) + (mb.z - Hb.z) * (Lb.z - mb.z)) / (Kb * Mb);
if (Nb < 0.5) return F("No horizontal o " + ($a.sistema === "pluvial" ? "pluvial" : "esgoto") + " só muda de direção com peça de até 45° (NBR 8160); o cruzamento pediria " + Math.round(Math.acos(Math.max(-1, Nb)) * 180 / Math.PI) + "°: não religo.");
} else mb = Cb;
lb.push(rb(Ya, mb)); lb.push(rb(Za, mb));
}
var Ob = S(xa, lb); if (!Ob) return F("O editor não aceita este religamento.");
var Pb = Aa.rede(Ob, za.avaliarFam), Qb = function (Wb) { return mb && i(Wb, mb) <= 0.06; };
var Rb = {}; d(Ea.avisos).forEach(function (Wb) { Rb[Wb.texto] = 1; });
var Sb = d(Pb.avisos).filter(function (Wb) { return !Rb[Wb.texto] && (Qb(Wb) || (!mb && bb[Wb.trecho] == null && (Wb.trecho === $a.id))); });
var Tb = mb ? d(Pb.conexoes).filter(function (Wb) { return Qb(Wb) && Wb.sistema === $a.sistema; }) : [];
if (mb && (!Tb.length || Sb.length)) return F(Sb.length ? "Não há peça para este encontro: " + Sb[0].texto + "." : "Não há peça para este encontro de tubos: não religo.");
var Ub = Tb.filter(function (Wb) { return Wb.juntaDe == null; }).map(function (Wb) { return String(Wb.nome || Wb.tipo); });
var Vb = "Religado: " + (_a.length > 1 ? "saem " + _a.length + " trechos" : "sai o trecho do meio") + (nb ? " e os dois de fora viram um tubo só" : (Ub.length ? " e entra " + Ub.join(" + ") : "")) + (ob.length ? " (" + ob.join("; ") + ")" : "") + ".";
return { ok: true, ops: lb, apagados: _a.map(function (Wb) { return Wb.id; }).concat(nb ? [ab.id] : []), ids: [$a.id].concat(nb ? [] : [ab.id]), J: mb, umSo: nb, conexoes: Ub, avisos: ob, motivo: "", mensagem: Vb };
}
var wa = { VERSAO: 1, COMP_DESLOCADO: t, MIN_DIVISAO: s, dividir: $, unir: da, estender: ea, unirConexao: qa, apagarCaminho: ua, religar: va, desvio: ra, alinharCota: sa, inspecao: ta,
_int: { estadoCom: S, contar: T, opCompleta: N, partir: Z, deTubo: L, localizar: _, afastamentoPadrao: function (xa) { return Math.max(L(xa) + E(), D() / Math.SQRT2); } } };
a.HidEditar = wa;
if (typeof module !== "undefined" && module.exports) module.exports = wa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
