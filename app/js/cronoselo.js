/*RA:5997b7fcaba226b9263b45e43361eeae:51edd81514ea389154152d94341dc361*/
(function (a) {
"use strict";
function b(va, wa) {
var xa = a[va];
if (!xa && typeof require !== "undefined") { try { xa = require(wa); } catch (ya) { xa = null; } }
return xa || null;
}
function c() { return b("CronoPlan", "./cronoplan.js"); }
function d() { return b("Util", "./util.js"); }
var e = "crono_selo";
var f = 300 * 1024;
var g = 900 * 1024;
var h = { congelamento: 900, tardioCompleto: 500, tardioEtapas: 100, semEspaco: 50 };
var i = "|";
var j = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
var k = { "aprovar": 1, "anular-aprovacao": 1, "marcar-contratual": 1, "trocar-contratual": 1 };
function l(va) { return Object.prototype.toString.call(va) === "[object Array]"; }
function m(va) { return !!va && typeof va === "object" && !l(va); }
function n(va, wa) { return !!va && typeof va === "object" && Object.prototype.hasOwnProperty.call(va, wa); }
function o(va) { return va == null ? "" : String(va); }
function p(va) { return va == null ? va : JSON.parse(JSON.stringify(va)); }
function q(va, wa) { return va < wa ? -1 : (va > wa ? 1 : 0); }
function r(va) { return String(Math.round(va / 102.4) / 10).replace(".", ","); }
function s(va, wa) { var xa = String(va); while (xa.length < wa) xa = "0" + xa; return xa; }
function t(va) { var wa = o(va); return /^\d{4}-\d{2}-\d{2}/.test(wa) ? wa.slice(8, 10) + "/" + wa.slice(5, 7) + "/" + wa.slice(0, 4) : wa; }
function u(va, wa) {
var xa = { ok: false, erro: va }, ya;
for (ya in (wa || {})) if (n(wa, ya)) xa[ya] = wa[ya];
return xa;
}
function v(va) { var wa = c(); return wa ? wa.bytes(va === undefined ? null : va) : null; }
function w(va) {
var wa = va == null ? new Date() : (typeof va === "number" || typeof va === "string" ? new Date(va) : va);
return (wa && typeof wa.getTime === "function" && !isNaN(wa.getTime())) ? wa.toISOString() : new Date().toISOString();
}
function x(va) { return /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(o(va)); }
function y(va) {
var wa = /^(\d{4})-(\d{2})-(\d{2})$/.exec(o(va));
if (!wa) return false;
var xa = new Date(+wa[1], +wa[2] - 1, +wa[3]);
return xa.getFullYear() === +wa[1] && xa.getMonth() === +wa[2] - 1 && xa.getDate() === +wa[3];
}
function z(va, wa) {
if (!x(va)) return null;
return o(va).slice(0, 19) + "." + s(Math.max(0, Math.min(999, Math.round(Number(wa) || 0))), 3) + "Z";
}
function A(va) {
var wa = /\.(\d{3})Z$/.exec(o(va && va.atualizadoEm));
return wa ? Number(wa[1]) : 0;
}
function B(va) { return o(va).replace(/\\/g, "\\\\").replace(/\|/g, "\\p"); }
function C(va) { var wa = [], xa; for (xa = 0; xa < va.length; xa++) wa.push(B(va[xa])); return wa.join(i); }
function D(va) {
va = o(va);
var wa = [], xa = "", ya, za;
if (va === "") return [];
for (ya = 0; ya < va.length; ya++) {
za = va.charAt(ya);
if (za === "\\" && ya + 1 < va.length) {
var Aa = va.charAt(ya + 1);
xa += Aa === "p" ? "|" : Aa;
ya++;
} else if (za === i) { wa.push(xa); xa = ""; }
else xa += za;
}
wa.push(xa);
return wa;
}
function E(va, wa) { var xa = D(va); if (wa === 1 && xa.length === 0) xa = [""]; return xa; }
function F(va) { var wa = [], xa; for (xa = 0; xa < va.length; xa++) wa.push(Math.round(va[xa]).toString(36)); return wa.join(","); }
function G(va) { var wa = [], xa; for (xa = 0; xa < va.length; xa++) wa.push(String(va[xa])); return wa.join(","); }
function H(va, wa) {
va = o(va);
if (va === "") return [];
var xa = va.split(","), ya = [], za, Aa;
for (za = 0; za < xa.length; za++) {
Aa = wa === 36 ? parseInt(xa[za], 36) : Number(xa[za]);
if (xa[za] === "" || !isFinite(Aa)) return null;
ya.push(Aa);
}
return ya;
}
function I(va) { var wa = Number(va); return isFinite(wa) ? Math.round(wa * 100) : 0; }
function J(va) {
if (va === undefined) return "null";
if (va === null || typeof va !== "object") return JSON.stringify(va);
if (l(va)) { var wa = [], xa; for (xa = 0; xa < va.length; xa++) wa.push(J(va[xa])); return "[" + wa.join(",") + "]"; }
var ya = Object.keys(va).sort(), za = [], Aa;
for (Aa = 0; Aa < ya.length; Aa++) if (va[ya[Aa]] !== undefined) za.push(JSON.stringify(ya[Aa]) + ":" + J(va[ya[Aa]]));
return "{" + za.join(",") + "}";
}
function K(va) { var wa = d(); return (wa && typeof wa.sha256hex === "function") ? wa.sha256hex(va) : null; }
function L(va) { var wa = d(); return (wa && typeof wa.semListaAninhada === "function") ? wa.semListaAninhada(va) : null; }
var M = ["id", "tipo", "fmt", "origem", "obraId", "baseId", "versao", "orcamentoId", "orcNumero", "motivo", "por", "criadaEm",
"cal", "totalDias", "dataFim", "valor", "opcionaisIncluidos", "opcionaisFora", "extras"];
function N(va) {
var wa = {}, xa;
for (xa = 0; xa < M.length; xa++) if (n(va, M[xa])) wa[M[xa]] = va[M[xa]];
return K(J({ cab: wa, nos: va.nos, curva: va.curva }));
}
function O(va, wa) {
var xa = [], ya = "", za = [], Aa = [], Ba = [], Ca = [], Da = [], Ea = [], Fa = "", Ga = {}, Ha, Ia;
for (Ha = 0; Ha < va.length; Ha++) Ga[o(va[Ha].id)] = Ha;
for (Ha = 0; Ha < va.length; Ha++) {
Ia = va[Ha];
xa.push(o(Ia.id));
ya += Ia.t === "e" ? "e" : "f";
za.push(n(Ga, o(Ia.e)) ? Ga[o(Ia.e)] : Ha);
Aa.push(o(Ia.n)); Ba.push(o(Ia.nm));
Ca.push(Number(Ia.i) || 0); Da.push((Number(Ia.f) || 0) - (Number(Ia.i) || 0));
Ea.push(I(Ia.v));
Fa += (wa && wa[o(Ia.id)]) ? "1" : "0";
}
return { ids: C(xa), t: ya, e: F(za), n: C(Aa), nm: C(Ba), i: F(Ca), d: F(Da), v: G(Ea), c: Fa };
}
function P(va) {
var wa = [], xa = [], ya = [], za, Aa;
for (za = 0; za < va.length; za++) {
Aa = va[za] || {};
wa.push(o(Aa.chave)); xa.push(I(Aa.valor)); ya.push(Math.round((Number(Aa.acumPct) || 0) * 100));
}
return { k: C(wa), v: G(xa), p: G(ya) };
}
function Q(va) {
if (!va.length) return "";
var wa = va[0], xa;
for (xa = 1; xa < va.length && wa; xa++) while (va[xa].indexOf(wa) !== 0) wa = wa.slice(0, -1);
return wa.slice(0, 12);
}
function R(va) {
if (!m(va)) return { erro: "sem as etapas" };
var wa = D(va.ids), xa = wa.length;
if (!xa) return { erro: "sem nenhum nó" };
var ya = o(va.t), za = H(va.e, 36), Aa = E(va.n, xa), Ba = E(va.nm, xa);
var Ca = H(va.i, 36), Da = H(va.d, 36), Ea = H(va.v, 10), Fa = o(va.c);
if (ya.length !== xa || !za || za.length !== xa || Aa.length !== xa || Ba.length !== xa || !Ca || Ca.length !== xa ||
!Da || Da.length !== xa || !Ea || Ea.length !== xa || (Fa !== "" && Fa.length !== xa)) {
return { erro: "as colunas das etapas têm tamanhos diferentes (" + xa + " ids)" };
}
var Ga = [], Ha;
for (Ha = 0; Ha < xa; Ha++) {
if (za[Ha] < 0 || za[Ha] >= xa) return { erro: "a coluna de etapa aponta para fora da lista" };
Ga.push({ id: wa[Ha], t: ya.charAt(Ha) === "e" ? "e" : "f", e: wa[za[Ha]], n: Aa[Ha], nm: Ba[Ha], i: Ca[Ha], f: Ca[Ha] + Da[Ha], v: Ea[Ha] / 100, c: Fa.charAt(Ha) === "1" });
}
return { nos: Ga };
}
function S(va) {
var wa = [], xa;
if (va == null) return { curva: [] };
if (l(va)) {
for (xa = 0; xa < va.length; xa++) {
var ya = va[xa];
if (!l(ya) || ya.length < 3) return { erro: "curva em forma desconhecida" };
wa.push(T(o(ya[0]), Number(ya[1]) / 100, Number(ya[2]) / 100));
if (!wa[wa.length - 1]) return { erro: "mês da curva inválido" };
}
return { curva: wa };
}
if (!m(va)) return { erro: "curva em forma desconhecida" };
var za = D(va.k), Aa = H(va.v, 10), Ba = H(va.p, 10);
if (!Aa || !Ba || Aa.length !== za.length || Ba.length !== za.length) return { erro: "as colunas da curva têm tamanhos diferentes" };
for (xa = 0; xa < za.length; xa++) {
var Ca = T(za[xa], Aa[xa] / 100, Ba[xa] / 100);
if (!Ca) return { erro: "mês da curva inválido (" + za[xa] + ")" };
wa.push(Ca);
}
return { curva: wa };
}
function T(va, wa, xa) {
var ya = /^(\d{4})-(\d{2})$/.exec(va);
if (!ya || !isFinite(wa) || !isFinite(xa)) return null;
var za = +ya[2] - 1;
if (za < 0 || za > 11) return null;
return { ano: +ya[1], mes: za, rotulo: j[za] + "/" + ya[1].slice(2), chave: va, valor: wa, acumPct: xa };
}
function U(va, wa) {
if (va == null) return { serv: null };
if (!m(va)) return { erro: "detalhe por serviço em forma desconhecida" };
var xa = D(va.ids), ya = xa.length, za = o(va.pre);
var Aa = H(va.p, 36), Ba = H(va.i, 36), Ca = H(va.d, 36), Da = H(va.v, 10), Ea = H(va.q, 10);
var Fa = E(va.u, ya);
if (!Aa || !Ba || !Ca || !Da || !Ea || Aa.length !== ya || Ba.length !== ya || Ca.length !== ya || Da.length !== ya || Ea.length !== ya || Fa.length !== ya) {
return { erro: "as colunas dos serviços têm tamanhos diferentes (" + ya + " ids)" };
}
var Ga = [], Ha;
for (Ha = 0; Ha < ya; Ha++) {
var Ia = wa[Aa[Ha]];
if (!Ia) return { erro: "um serviço aponta para uma subetapa que o selo não tem" };
var Ja = Ia.i + Ba[Ha];
Ga.push({ id: za + xa[Ha], folha: Ia.id, etapa: Ia.e, i: Ja, f: Ja + Ca[Ha], v: Da[Ha] / 100, q: Ea[Ha], u: Fa[Ha] });
}
return { serv: Ga };
}
function V(va, wa) {
var xa = o(wa), ya = [], za;
if (!l(va)) return ya;
for (za = 0; za < va.length; za++) { var Aa = va[za]; if (m(Aa) && Aa.tipo === "selo" && o(Aa.obraId) === xa) ya.push(Aa); }
return ya;
}
function W(va, wa) {
var xa = o(wa), ya = [], za;
if (!l(va)) return ya;
for (za = 0; za < va.length; za++) {
var Aa = va[za];
if (m(Aa) && Aa.tipo === "evento" && n(k, Aa.acao) && (wa == null || o(Aa.obraId) === xa)) ya.push(Aa);
}
ya.sort(function (Ba, Ca) { return q(o(Ba.criadoEm), o(Ca.criadoEm)) || q(o(Ba.id), o(Ca.id)); });
return ya;
}
function X(va, wa) {
var xa, ya = "selo_" + o(wa);
if (!l(va)) return null;
for (xa = 0; xa < va.length; xa++) { var za = va[xa]; if (m(za) && za.tipo === "selo" && (za.id === ya || o(za.baseId) === o(wa))) return za; }
return null;
}
function Y(va, wa, xa) {
var ya = X(wa, xa), za;
if (ya) return { baseId: o(xa), versao: Number(ya.versao), criadaEm: o(ya.criadaEm), obraId: o(ya.obraId), selo: ya };
if (l(va)) for (za = 0; za < va.length; za++) {
var Aa = va[za];
if (m(Aa) && Aa.tipo === "base" && o(Aa.id) === o(xa)) return { baseId: o(xa), versao: Number(Aa.versao), criadaEm: o(Aa.criadaEm), obraId: o(Aa.obraId), base: Aa };
}
return null;
}
function Z(va) {
var wa = b("CronoBase", "./cronobase.js"), xa = {}, ya = {}, za;
if (!wa || !l(va)) return xa;
for (za = 0; za < va.length; za++) {
var Aa = va[za], Ba = m(Aa) && Aa.tipo === "base" ? o(Aa.obraId) : "";
if (!Ba || n(ya, Ba)) continue;
ya[Ba] = 1;
var Ca = wa.ativa(va, Ba);
if (Ca) xa[Ba] = o(Ca.id);
}
return xa;
}
function _(va, wa, xa) {
var ya = o(xa), za = {}, Aa, Ba = [];
V(wa, ya).forEach(function (Ga) { if (Ga.contratual === true) Ba.push({ t: o(Ga.criadaEm), id: o(Ga.id), tipo: "marca", base: o(Ga.baseId) }); });
if (l(va)) for (Aa = 0; Aa < va.length; Aa++) {
var Ca = va[Aa];
if (m(Ca) && Ca.tipo === "base" && o(Ca.obraId) === ya && Ca.contratual === true) Ba.push({ t: o(Ca.criadaEm), id: "selo_" + o(Ca.id), tipo: "marca", base: o(Ca.id) });
}
W(wa, ya).forEach(function (Ga) {
if (Ga.acao === "marcar-contratual" || Ga.acao === "trocar-contratual") Ba.push({ t: o(Ga.criadoEm), id: o(Ga.id), tipo: Ga.acao, ev: Ga });
});
Ba.sort(function (Ga, Ha) { return q(Ga.t, Ha.t) || q(Ga.id, Ha.id); });
var Da = [];
Ba.forEach(function (Ga) {
if (Ga.tipo === "marca") { if (Ga.base) za[Ga.base] = true; return; }
var Ha = Ga.ev;
if (Ga.tipo === "marcar-contratual") {
if (!Object.keys(za).length && o(Ha.baseId)) za[o(Ha.baseId)] = true;
return;
}
if (!o(Ha.para)) return;
var Ia = Object.keys(za);
za = {}; za[o(Ha.para)] = true;
Da.push({ id: Ha.id, de: o(Ha.de), para: o(Ha.para), motivo: o(Ha.motivo), por: o(Ha.registradoPor), em: o(Ha.registradoEm || Ha.criadoEm), sairam: Ia });
});
var Ea = [];
Object.keys(za).forEach(function (Ga) { var Ha = Y(va, wa, Ga); if (Ha && Ha.obraId === ya) Ea.push(Ha); });
if (!Ea.length) return null;
Ea.sort(function (Ga, Ha) { return ((Ga.versao || 0) - (Ha.versao || 0)) || q(Ga.criadaEm, Ha.criadaEm) || q(Ga.baseId, Ha.baseId); });
var Fa = Ea[0];
return { baseId: Fa.baseId, versao: Fa.versao, criadaEm: Fa.criadaEm, selo: Fa.selo || null,
gemeas: Ea.slice(1).map(function (Ga) { return Ga.baseId; }), trocas: Da };
}
function $(va, wa) {
var xa = {}, ya = {}, za;
function Aa(Da) { if (Da) xa[Da] = 1; }
if (l(va)) for (za = 0; za < va.length; za++) { var Ba = va[za]; if (m(Ba) && Ba.tipo === "base") Aa(o(Ba.obraId)); }
if (l(wa)) for (za = 0; za < wa.length; za++) { var Ca = wa[za]; if (m(Ca)) Aa(o(Ca.obraId)); }
Object.keys(xa).forEach(function (Da) {
var Ea = _(va, wa, Da);
if (!Ea) return;
ya[Ea.baseId] = true;
Ea.gemeas.forEach(function (Fa) { ya[Fa] = true; });
});
return ya;
}
function aa(va) {
var wa = {}, xa;
if (!l(va)) return wa;
for (xa = 0; xa < va.length; xa++) {
var ya = va[xa];
if (m(ya) && ya.tipo === "selo" && o(ya.encerradoEm) && o(ya.obraId)) {
var za = o(ya.obraId);
if (!n(wa, za) || o(ya.encerradoEm) > wa[za]) wa[za] = o(ya.encerradoEm);
}
}
return wa;
}
function ba(va, wa) {
var xa = X(va, wa);
if (!xa) return false;
var ya = ia(xa);
return !ya.erro && ya.temFolhas;
}
function ca(va, wa) {
var xa = X(va, wa);
if (!xa) return false;
var ya = ia(xa);
return !ya.erro && ya.nos.length > 0;
}
function da(va, wa, xa) {
var ya = X(va, wa), za = [], Aa = [], Ba = {}, Ca = [], Da;
var Ea = !ya && m(xa) && o(xa.id) === o(wa);
var Fa = ya ? ya.obraId : (Ea ? xa.obraId : null);
var Ga = Fa == null ? [] : W(va, Fa);
for (Da = 0; Da < Ga.length; Da++) if (o(Ga[Da].baseId) === o(wa)) Ca.push(Ga[Da]);
Ca.forEach(function (Ja) { if (Ja.acao === "anular-aprovacao" && o(Ja.anula)) Ba[o(Ja.anula)] = Ja; });
if (Ea && m(xa.aprovacao) && xa.aprovacao.tipo === "contratante") {
var Ha = { id: "selo_" + o(wa), origem: "cabecalho", aprovacao: xa.aprovacao, em: o(xa.aprovacao.em), registradoPor: o(xa.por), registradoEm: o(xa.criadaEm) };
if (n(Ba, Ha.id)) { Ha.anulada = Ba[Ha.id]; Aa.push(Ha); } else za.push(Ha);
}
if (ya && m(ya.aprovacao) && ya.aprovacao.tipo === "contratante") {
var Ia = { id: ya.id, origem: "congelamento", aprovacao: ya.aprovacao, em: o(ya.aprovacao.em), registradoPor: o(ya.por), registradoEm: o(ya.criadaEm) };
if (n(Ba, ya.id)) { Ia.anulada = Ba[ya.id]; Aa.push(Ia); } else za.push(Ia);
}
Ca.forEach(function (Ja) {
if (Ja.acao !== "aprovar" || !m(Ja.aprovacao)) return;
var Ka = { id: Ja.id, origem: "evento", aprovacao: Ja.aprovacao, em: o(Ja.aprovacao.em), registradoPor: o(Ja.registradoPor), registradoEm: o(Ja.registradoEm || Ja.criadoEm) };
if (n(Ba, Ja.id)) { Ka.anulada = Ba[Ja.id]; Aa.push(Ka); } else za.push(Ka);
});
za.sort(function (Ja, Ka) { return q(Ja.registradoEm, Ka.registradoEm) || q(Ja.id, Ka.id); });
return { vivas: za, anuladas: Aa, eventos: Ca };
}
function ea(va, wa, xa) {
xa = xa || {};
var ya = da(va, wa, xa.cabecalho), za = X(va, wa);
var Aa = ya.vivas.length ? ya.vivas[ya.vivas.length - 1] : null;
var Ba = Aa ? "aprovada" : (ya.anuladas.length ? "anulada" : "interna");
var Ca = xa.contratualId != null && o(xa.contratualId) === o(wa);
return { estado: Ca ? "contratual" : Ba, aprovacaoEstado: Ba, contratual: Ca, aprovacao: Aa, anuladas: ya.anuladas, eventos: ya.eventos,
selo: za ? { completo: !!za.serv, soEtapas: za.soEtapas === 1, semServico: o(za.semServico), origem: o(za.origem), hash: o(za.hash), qualidade: A(za) } : null };
}
function fa(va, wa, xa, ya) {
ya = ya || {};
if (!m(va) || va.tipo !== "base") return { erro: "o selo precisa do registro da linha de base." };
if (va.resumida || va.arquivada) return { erro: "a versão resumida não se sela no congelamento — sela-se a completa." };
if (!l(va.nos) || !va.nos.length) return { erro: "linha de base sem etapas — não há o que selar." };
if (!l(va.curva)) return { erro: "linha de base sem curva — não há o que selar." };
var za = z(va.criadaEm, h.congelamento);
if (!za) return { erro: "a linha de base não tem a data de congelamento — o selo precisa dela para ter o mesmo carimbo em todo aparelho." };
if (!wa || !l(wa.atividades)) return { erro: "o selo precisa da árvore do cronograma que foi congelada (Cronograma.estimar com eap)." };
var Aa = {}, Ba, Ca;
for (Ba = 0; Ba < wa.atividades.length; Ba++) { Ca = wa.atividades[Ba]; if (Ca && Ca.id != null) Aa[o(Ca.id)] = Ca; }
var Da = {};
for (Ba = 0; Ba < va.nos.length; Ba++) {
var Ea = va.nos[Ba], Fa = Aa[o(Ea.id)];
if (!Fa || Fa.inicio !== Ea.i || Fa.fim !== Ea.f) return { erro: "o cronograma usado para selar não é o que foi congelado (o nó " + o(Ea.n) + " não confere) — nada foi gravado." };
if (Fa.critico) Da[o(Ea.id)] = true;
if (!(isFinite(Number(Ea.i)) && Number(Ea.i) % 1 === 0 && isFinite(Number(Ea.f)) && Number(Ea.f) % 1 === 0)) return { erro: "janela de nó que não é número inteiro de dias (" + o(Ea.n) + ")." };
}
var Ga = {
id: "selo_" + o(va.id), tipo: "selo", fmt: 1, origem: "congelamento",
obraId: o(va.obraId), baseId: o(va.id), versao: va.versao,
orcamentoId: o(va.orcamentoId), orcNumero: o(va.orcNumero),
motivo: o(va.motivo), por: o(va.por), criadaEm: o(va.criadaEm),
contratual: ya.contratual === true,
aprovacao: m(ya.aprovacao) ? p(ya.aprovacao) : null,
cal: p(va.cal), totalDias: va.totalDias, dataFim: o(va.dataFim), valor: va.valor,
opcionaisIncluidos: l(va.opcionaisIncluidos) ? va.opcionaisIncluidos.slice() : [],
opcionaisFora: l(va.opcionaisFora) ? va.opcionaisFora.slice() : [],
nos: O(va.nos, Da),
curva: P(va.curva)
};
if (l(va.extras) && va.extras.length) Ga.extras = p(va.extras);
var Ha = {}, Ia = va.nos, Ja = (xa && xa.porId && typeof xa.porId === "object") ? xa.porId : (m(xa) ? xa : {});
for (Ba = 0; Ba < Ia.length; Ba++) Ha[o(Ia[Ba].id)] = Ba;
var Ka = [], La = [], Ma = [], Na = [], Oa = [], Pa = [], Qa = [];
for (Ba = 0; Ba < wa.atividades.length; Ba++) {
Ca = wa.atividades[Ba];
if (!Ca || Ca.tipo !== "servico" || Ca.semBase || Ca.inicio == null || Ca.fim == null) continue;
var Ra = n(Ha, o(Ca.paiId)) ? o(Ca.paiId) : (n(Ha, o(Ca.etapaId)) ? o(Ca.etapaId) : null);
if (Ra === null) continue;
var Sa = Ia[Ha[Ra]];
Ka.push(o(Ca.id)); La.push(Ha[Ra]); Ma.push(Ca.inicio - Sa.i); Na.push(Ca.fim - Ca.inicio);
Oa.push(I(n(Ja, Ca.id) ? Ja[Ca.id] : 0));
var Ta = Number(Ca.quantidade);
Pa.push(isFinite(Ta) ? Ta : 0); Qa.push(o(Ca.unidade));
}
var Ua = Q(Ka), Va = [];
for (Ba = 0; Ba < Ka.length; Ba++) Va.push(Ka[Ba].slice(Ua.length));
Ga.serv = { pre: Ua, ids: C(Va), p: F(La), i: F(Ma), d: F(Na), v: G(Oa), q: G(Pa), u: C(Qa) };
if (!Ka.length) { Ga.serv = null; Ga.semServico = "nenhum serviço com quantidade na linha de base"; }
Ga.hash = N(Ga);
Ga.hashServ = Ga.serv ? K(J(Ga.serv)) : null;
if (!Ga.hash) return { erro: "o código de conferência não pôde ser calculado (js/util.js não carregado) — nada foi gravado." };
Ga.criadoEm = za; Ga.atualizadoEm = za;
var Wa = v(Ga);
if (Wa == null) return { erro: "motor do planejamento (js/cronoplan.js) não carregado — nada foi gravado." };
if (Wa > f && Ga.serv) {
Ga.serv = null;
Ga.hashServ = null;
Ga.semServico = "obra grande demais para o detalhe por serviço (" + r(Wa) + " KB; o limite é " + r(f) + " KB por versão)";
}
if (L(Ga) !== true) return { erro: "erro de programação: o selo tem lista dentro de lista, e a nuvem o recusaria — nada foi gravado." };
return Ga;
}
function ga(va) {
if (!m(va) || va.tipo !== "base" || va.selado || va.arquivada) return null;
if (!l(va.nos) || !va.nos.length) return null;
if (!(typeof va.versao === "number" && va.versao >= 1)) return null;
var wa = !!va.resumida || !l(va.curva);
var xa = z(va.criadaEm, wa ? h.tardioEtapas : h.tardioCompleto);
if (!xa) return null;
var ya = [], za;
for (za = 0; za < va.nos.length; za++) {
var Aa = va.nos[za];
if (!m(Aa) || Aa.id == null) return null;
if (wa && Aa.t === "f") continue;
if (!(isFinite(Number(Aa.i)) && isFinite(Number(Aa.f)))) return null;
ya.push(Aa);
}
if (!ya.length) return null;
var Ba = {
id: "selo_" + o(va.id), tipo: "selo", fmt: 1, origem: "tardio",
obraId: o(va.obraId), baseId: o(va.id), versao: va.versao,
orcamentoId: o(va.orcamentoId), orcNumero: o(va.orcNumero),
motivo: o(va.motivo), por: o(va.por), criadaEm: o(va.criadaEm),
contratual: va.contratual === true,
aprovacao: m(va.aprovacao) ? p(va.aprovacao) : null,
cal: p(va.cal), totalDias: va.totalDias, dataFim: o(va.dataFim), valor: va.valor,
opcionaisIncluidos: l(va.opcionaisIncluidos) ? va.opcionaisIncluidos.slice() : [],
opcionaisFora: l(va.opcionaisFora) ? va.opcionaisFora.slice() : [],
nos: O(ya, null),
curva: wa ? { k: "", v: "", p: "" } : P(va.curva)
};
if (wa) Ba.soEtapas = 1;
if (l(va.extras) && va.extras.length && !wa) Ba.extras = p(va.extras);
Ba.serv = null;
Ba.semServico = "congelada numa versão do OrçaPRO que não guardava o detalhe por serviço" + (wa ? " (e já estava resumida: ficam só as etapas)" : "");
Ba.hash = N(Ba);
Ba.hashServ = null;
if (!Ba.hash) return null;
Ba.criadoEm = xa; Ba.atualizadoEm = xa;
if (L(Ba) !== true) return null;
return Ba;
}
function ha(va, wa) {
var xa = [], ya;
if (!l(va)) return xa;
for (ya = 0; ya < va.length; ya++) {
var za = ga(va[ya]);
if (!za) continue;
var Aa = X(wa, za.baseId);
if (!Aa) { xa.push(za); continue; }
if (Aa.origem === "tardio" && A(Aa) < A(za)) xa.push(za);
}
return xa;
}
function ia(va) {
if (!m(va) || va.tipo !== "selo") return { erro: "o registro não é um selo de linha de base." };
var wa = "o selo da linha de base v" + o(va.versao) + " está ilegível: ";
var xa = R(va.nos);
if (xa.erro) return { erro: wa + xa.erro + " — os números não são mostrados pela metade." };
var ya = S(va.curva);
if (ya.erro) return { erro: wa + ya.erro + "." };
var za = U(va.serv, xa.nos);
if (za.erro) return { erro: wa + za.erro + "." };
var Aa = {}, Ba;
for (Ba in va) if (n(va, Ba) && Ba !== "nos" && Ba !== "curva" && Ba !== "serv") Aa[Ba] = va[Ba];
var Ca = false, Da;
for (Da = 0; Da < xa.nos.length; Da++) if (xa.nos[Da].t === "f") { Ca = true; break; }
return { cab: Aa, nos: xa.nos, serv: za.serv, curva: ya.curva, extras: l(va.extras) ? va.extras : [],
temFolhas: Ca, soEtapas: va.soEtapas === 1 };
}
function ja(va) {
var wa = [], xa;
for (xa = 0; xa < va.nos.length; xa++) {
var ya = va.nos[xa];
wa.push({ id: ya.id, t: ya.t, e: ya.e, n: ya.n, nm: ya.nm, i: ya.i, f: ya.f, v: ya.v });
}
return wa;
}
function ka(va, wa) {
if (!l(va)) return va;
var xa = va.slice(), ya;
if (!l(wa) || !wa.length) return xa;
for (ya = 0; ya < xa.length; ya++) {
var za = xa[ya];
if (!m(za) || za.tipo !== "base") continue;
if (!(za.resumida || za.arquivada || za.detalheNoSelo)) continue;
var Aa = X(wa, za.id);
if (!Aa) continue;
var Ba = ia(Aa);
if (Ba.erro || !Ba.temFolhas) continue;
var Ca = {}, Da;
for (Da in za) if (n(za, Da)) Ca[Da] = za[Da];
Ca.nos = ja(Ba);
Ca.curva = Ba.curva;
if (m(Aa.cal)) Ca.cal = p(Aa.cal);
if (Ba.extras.length && !l(Ca.extras)) Ca.extras = p(Ba.extras);
Ca.resumida = false; Ca.arquivada = false; Ca._doSelo = true;
delete Ca.folhasResumidas; delete Ca.mesesResumidos; delete Ca.etapasArquivadas;
xa[ya] = Ca;
}
return xa;
}
function la(va, wa) {
wa = wa || {};
var xa = l(va) ? va : [];
var ya = { bytes: v(xa), teto: g, registros: xa.length, selos: 0, comServico: 0, semServico: 0, soEtapas: 0, eventos: 0,
bytesComServico: 0, bytesSemServico: 0, bytesEventos: 0, outros: 0, bytesOutros: 0, porObra: {} };
var za;
for (za = 0; za < xa.length; za++) {
var Aa = xa[za], Ba = v(Aa) || 0;
var Ca = m(Aa) ? o(Aa.obraId) : "";
if (!n(ya.porObra, Ca)) ya.porObra[Ca] = { bytes: 0, selos: 0, comServico: 0, eventos: 0 };
var Da = ya.porObra[Ca];
Da.bytes += Ba;
if (m(Aa) && Aa.tipo === "selo") {
ya.selos++; Da.selos++;
if (Aa.serv) { ya.comServico++; Da.comServico++; ya.bytesComServico += Ba; } else { ya.semServico++; ya.bytesSemServico += Ba; if (Aa.soEtapas === 1) ya.soEtapas++; }
} else if (m(Aa) && Aa.tipo === "evento") { ya.eventos++; Da.eventos++; ya.bytesEventos += Ba; }
else { ya.outros++; ya.bytesOutros += Ba; }
}
ya.livre = ya.bytes == null ? null : Math.max(0, g - ya.bytes);
if (wa.nomes) {
ya.maiores = Object.keys(ya.porObra).map(function (Ea) { return { obraId: Ea, nome: o(wa.nomes[Ea] || Ea), bytes: ya.porObra[Ea].bytes, selos: ya.porObra[Ea].selos }; })
.sort(function (Ea, Fa) { return (Fa.bytes - Ea.bytes) || q(Ea.obraId, Fa.obraId); }).slice(0, 3);
}
return ya;
}
function ma(va) {
return va.comServico + " versão(ões) com detalhe por serviço (" + r(va.bytesComServico) + " KB), " +
va.semServico + " só com etapas e subetapas (" + r(va.bytesSemServico) + " KB) e " +
va.eventos + " registro(s) de aprovação (" + r(va.bytesEventos) + " KB)" +
(va.outros ? ", mais " + va.outros + " registro(s) que esta versão do app não conhece (" + r(va.bytesOutros) + " KB)" : "") +
(va.maiores && va.maiores.length ? ". Obras que mais ocupam: " + va.maiores.map(function (wa) { return wa.nome + " (" + r(wa.bytes) + " KB)"; }).join(", ") : "");
}
function na(va, wa, xa) {
xa = xa || {};
if (va == null) va = [];
if (!l(va)) return u("as linhas de base seladas (" + e + ") não chegaram em forma de lista — nada foi gravado, porque gravar por cima apagaria o que elas têm. Faça um backup e avise o suporte da RA.", { codigo: "nao-lista" });
if (!m(wa) || wa.tipo !== "selo" || !o(wa.id) || !o(wa.obraId)) return u("o registro não é um selo de linha de base — nada foi gravado.");
if (wa.erro) return u(o(wa.erro));
if (v(wa) == null) return u("motor do planejamento (js/cronoplan.js) não carregado — nada foi gravado.");
if (l(wa.curva)) return u("erro de programação: a curva do selo em lista de listas não sobe para a nuvem — nada foi gravado.", { codigo: "forma" });
if (L(wa) !== true) return u("erro de programação: o selo tem lista dentro de lista, e a nuvem o recusaria — nada foi gravado.", { codigo: "forma" });
var ya;
for (ya = 0; ya < va.length; ya++) if (m(va[ya]) && va[ya].id === wa.id) return u("esta linha de base já está selada (" + wa.id + ") — o selo não se regrava. Nada foi gravado.", { codigo: "existe" });
var za = w(xa.agora), Aa = p(wa);
if (v(Aa) > f && Aa.serv) {
Aa.serv = null;
Aa.hashServ = null;
Aa.semServico = "obra grande demais para o detalhe por serviço (" + r(v(wa)) + " KB)";
}
var Ba = va.slice(), Ca = [], Da = 0;
for (ya = 0; ya < Ba.length; ya++) { Ca[ya] = v(Ba[ya] === undefined ? null : Ba[ya]); Da += Ca[ya]; }
function Ea(_a) { return 2 + Da + _a + Ba.length; }
var Fa = v(Aa), Ga = [], Ha = {};
if (Ea(Fa) > g) {
var Ia = {}, Ja, Ka = m(xa.ativas) ? xa.ativas : Z(xa.listaCrono);
for (Ja in Ka) if (n(Ka, Ja)) Ia[o(Ka[Ja])] = true;
for (Ja in (xa.contratuais || {})) if (n(xa.contratuais, Ja)) Ia[o(xa.contratuais[Ja])] = true;
var La = [];
for (ya = 0; ya < Ba.length; ya++) {
var Ma = Ba[ya];
if (!m(Ma) || Ma.tipo !== "selo" || !Ma.serv || Ma.contratual === true || n(Ia, o(Ma.baseId))) continue;
var Na = _(xa.listaCrono, Ba, Ma.obraId);
if (Na && (Na.baseId === o(Ma.baseId) || Na.gemeas.indexOf(o(Ma.baseId)) > -1)) continue;
var Oa = ea(Ba, Ma.baseId, {});
La.push({ i: ya, aprovada: Oa.aprovacaoEstado === "aprovada" ? 1 : 0, criadaEm: o(Ma.criadaEm), id: o(Ma.id) });
}
La.sort(function (_a, $a) { return (_a.aprovada - $a.aprovada) || q(_a.criadaEm, $a.criadaEm) || q(_a.id, $a.id); });
for (var Pa = 0; Pa < La.length && Ea(Fa) > g; Pa++) {
var Qa = La[Pa].i, Ra = Ba[Qa], Sa = p(Ra);
Sa.serv = null;
Sa.semServico = "reduzido para caber no limite da nuvem em " + t(za.slice(0, 10)) + " (ficam as etapas, as subetapas e a curva)";
Sa.atualizadoEm = za;
Da += (Ca[Qa] = v(Sa)) - v(Ra);
Ba[Qa] = Sa; Ha[Qa] = true; Ga.push(Sa.id);
}
}
var Ta = false;
if (Ea(Fa) > g && Aa.serv) {
var Ua = Math.max(0, g - (2 + Da + Ba.length));
Aa.serv = null;
Aa.hashServ = null;
Aa.semServico = "sem espaço para o detalhe por serviço (" + r(Ua) + " KB livres)";
var Va = z(Aa.criadaEm, h.semEspaco);
if (Va) { Aa.criadoEm = Va; Aa.atualizadoEm = Va; }
Fa = v(Aa);
Ta = true;
}
if (Ea(Fa) > g) {
var Wa = Ba.slice();
var Xa = la(Wa, { nomes: xa.nomes });
return u("as linhas de base seladas desta empresa passariam de " + r(Ea(Fa)) + " KB (limite " + r(g) +
" KB, antes do teto de 1 MiB da nuvem) — mesmo sem o detalhe por serviço. Nada foi gravado. Ocupam o espaço: " + ma(Xa) +
". A contratual e a ativa de cada obra não são reduzidas. Para liberar, encerre o planejamento de uma obra concluída (sub-aba Linhas de base → Encerrar planejamento) ou avise o suporte da RA com estes números.",
{ codigo: "sem-espaco", bytes: Ea(Fa), teto: g, ocupacao: Xa });
}
var Ya = [];
for (ya = 0; ya < Ba.length; ya++) if (Ha[ya]) Ya.push(Ba[ya]);
Ba.push(Aa); Ya.push(Aa);
var Za = null;
if (Ga.length) Za = "Para caber no limite da nuvem, " + Ga.length + " linha(s) de base antiga(s) deixaram de guardar o detalhe por serviço. Ficam as etapas, as subetapas e a curva; a contratual e a ativa de cada obra continuam completas.";
if (Ta) Za = (Za ? Za + " " : "") + "Esta versão foi selada sem o detalhe por serviço: " + Aa.semServico + ". A comparação por serviço dela mostra só as subetapas.";
return { ok: true, lista: Ba, gravar: Ya, selo: Aa, reduzidos: Ga, semServico: Ta, bytes: v(Ba), teto: g, msg: Za };
}
function oa(va, wa) {
va = m(va) ? va : {};
var xa = o(va.por).replace(/\s+/g, " ").trim(), ya = o(va.em).trim();
var za = /^\d{4}-\d{2}-\d{2}$/.test(o(wa)) ? o(wa) : w(null).slice(0, 10);
if (!xa) return { erro: "informe quem aprovou (nome e cargo) — nada foi gravado." };
if (!y(ya)) return { erro: "informe a data da aprovação (dd/mm/aaaa) — nada foi gravado." };
if (ya > za) return { erro: "a data da aprovação (" + t(ya) + ") está no futuro — nada foi gravado." };
return { aprovacao: { tipo: "contratante", por: xa.slice(0, 80), em: ya, documento: o(va.documento).replace(/\s+/g, " ").trim().slice(0, 120), aditivoId: va.aditivoId ? o(va.aditivoId) : null } };
}
function pa(va, wa, xa) {
xa = xa || {};
if (va == null) va = [];
if (!l(va)) return u("as linhas de base seladas (" + e + ") não chegaram em forma de lista — nada foi gravado.", { codigo: "nao-lista" });
if (!m(wa) || !n(k, wa.acao)) return u("ação de linha de base desconhecida — nada foi gravado.");
var ya = w(xa.agora), za = o(wa.obraId), Aa = o(wa.baseId);
if (!za) return u("o registro precisa da obra — nada foi gravado.");
var Ba = Aa ? Y(xa.listaCrono, va, Aa) : null;
if (wa.acao !== "trocar-contratual" && (!Ba || Ba.obraId !== za)) return u("a linha de base " + (Aa || "?") + " não existe nesta obra — nada foi gravado.");
var Ca = { tipo: "evento", acao: wa.acao, obraId: za, baseId: Aa, versao: Ba ? Ba.versao : null, motivo: o(wa.motivo).replace(/\s+/g, " ").trim().slice(0, 300),
registradoPor: o(wa.registradoPor).slice(0, 60), registradoEm: ya };
var Da = _(xa.listaCrono, va, za);
if (wa.acao === "aprovar") {
var Ea = oa(wa.aprovacao, xa.hoje || ya.slice(0, 10));
if (Ea.erro) return u(Ea.erro);
Ca.aprovacao = Ea.aprovacao;
} else if (wa.acao === "anular-aprovacao") {
if (!xa.admin) return u("só o administrador da conta anula uma aprovação — nada foi gravado.", { codigo: "admin" });
if (!Ca.motivo) return u("informe o motivo da anulação — ele fica no histórico. Nada foi gravado.");
var Fa = da(va, Aa), Ga = null;
Fa.vivas.forEach(function (Ma) { if (Ma.id === o(wa.anula)) Ga = Ma; });
if (!Ga) return u("essa aprovação não existe mais (ou já foi anulada) — nada foi gravado.");
Ca.anula = Ga.id;
} else if (wa.acao === "marcar-contratual") {
if (!xa.admin) return u("só o administrador da conta marca a linha de base contratual — nada foi gravado.", { codigo: "admin" });
if (Da) return u("esta obra já tem linha de base contratual (v" + Da.versao + ") — para mudar, use Trocar a contratual. Nada foi gravado.", { codigo: "ja-contratual" });
} else if (wa.acao === "trocar-contratual") {
if (!xa.admin) return u("só o administrador da conta troca a linha de base contratual — nada foi gravado.", { codigo: "admin" });
if (o(xa.confirmacao).trim().toUpperCase() !== "TROCAR") return u("digite TROCAR para confirmar — nada foi gravado.", { codigo: "confirmacao" });
if (!Ca.motivo) return u("informe o motivo da troca — ele fica no histórico e no impresso. Nada foi gravado.");
if (!Da) return u("esta obra ainda não tem linha de base contratual — marque uma (não é troca). Nada foi gravado.");
var Ha = o(wa.para), Ia = Y(xa.listaCrono, va, Ha);
if (!Ia || Ia.obraId !== za) return u("a linha de base escolhida não existe nesta obra — nada foi gravado.");
if (Ha === Da.baseId) return u("essa já é a linha de base contratual — nada foi gravado.");
Ca.de = Da.baseId; Ca.para = Ha; Ca.baseId = Ha; Ca.versao = Ia.versao;
Aa = Ha;
}
var Ja = xa.sufixo != null ? o(xa.sufixo) : (ya.replace(/\D/g, "").slice(2, 17) + Math.random().toString(36).slice(2, 6));
Ca.id = "ev_" + Aa + "_" + Ja;
Ca.criadoEm = ya; Ca.atualizadoEm = ya;
for (var Ka = 0; Ka < va.length; Ka++) if (m(va[Ka]) && va[Ka].id === Ca.id) return u("já existe um registro com este id — nada foi gravado.");
if (L(Ca) !== true) return u("erro de programação: lista dentro de lista no registro — nada foi gravado.");
var La = v(va.concat([Ca]));
if (La == null) return u("motor do planejamento (js/cronoplan.js) não carregado — nada foi gravado.");
if (La > g) return u("as linhas de base seladas desta empresa passariam de " + r(La) + " KB (limite " + r(g) + " KB). Nada foi gravado. Encerre o planejamento de uma obra concluída para liberar espaço.", { codigo: "sem-espaco", bytes: La });
return { ok: true, evento: Ca, lista: va.concat([Ca]), gravar: [Ca], bytes: La };
}
function qa(va, wa, xa) {
if (!l(va)) return u("as linhas de base seladas não chegaram em forma de lista — nada foi gravado.", { codigo: "nao-lista" });
var ya = w(xa), za = o(wa), Aa = va.slice(), Ba = [], Ca = v(va), Da;
if (Ca == null) return u("motor do planejamento (js/cronoplan.js) não carregado — nada foi gravado.");
for (Da = 0; Da < Aa.length; Da++) {
var Ea = Aa[Da];
if (!m(Ea) || Ea.tipo !== "selo" || o(Ea.obraId) !== za || !Ea.serv) continue;
var Fa = p(Ea);
Fa.serv = null;
Fa.semServico = "planejamento da obra encerrado em " + t(ya.slice(0, 10)) + "; o detalhe está no pacote exportado nesse dia";
Fa.encerradoEm = ya;
Fa.atualizadoEm = ya;
Aa[Da] = Fa; Ba.push(Fa);
}
var Ga = v(Aa);
return { ok: true, lista: Aa, gravar: Ba, n: Ba.length, bytesAntes: Ca, bytes: Ga, liberados: Ca - Ga };
}
function ra(va, wa) {
var xa = {}, ya = [], za;
(l(wa) ? wa : []).forEach(function (Ba) { xa[o(Ba)] = true; });
if (!l(va)) return ya;
for (za = 0; za < va.length; za++) {
var Aa = va[za];
if (!m(Aa) || !o(Aa.obraId) || n(xa, o(Aa.obraId))) continue;
if (Aa.tipo !== "selo" && Aa.tipo !== "evento") continue;
ya.push(Aa);
}
return ya;
}
function sa(va, wa, xa, ya) {
ya = ya || {};
var za = o(xa), Aa = [], Ba = [], Ca = [], Da;
(l(wa) ? wa : []).forEach(function (Ga) {
if (!m(Ga) || o(Ga.obraId) !== za) return;
if (Ga.tipo === "selo") Aa.push(Ga); else if (Ga.tipo === "evento") Ba.push(Ga);
});
if (l(va)) for (Da = 0; Da < va.length; Da++) { var Ea = va[Da]; if (m(Ea) && Ea.tipo === "base" && o(Ea.obraId) === za) Ca.push(Ea); }
Aa.sort(function (Ga, Ha) { return ((Ga.versao || 0) - (Ha.versao || 0)) || q(o(Ga.id), o(Ha.id)); });
var Fa = Aa.map(function (Ga) { return { versao: Ga.versao, baseId: Ga.baseId, codigo: o(Ga.hash), codigoServicos: Ga.hashServ ? o(Ga.hashServ) : null, confere: N(Ga) === Ga.hash }; });
return { formato: "orcapro-linhas-de-base", fmt: 1, obraId: za, obraNome: o(ya.obraNome), geradoEm: w(ya.agora), geradoPor: o(ya.por),
conferencia: Fa, selos: Aa, eventos: Ba, cabecalhos: Ca };
}
var ta = {
vencedor: function (va, wa) {
var xa = o(va && va.atualizadoEm), ya = o(wa && wa.atualizadoEm);
if (xa === ya) return va;
return xa > ya ? va : wa;
},
depois: function (va) { return l(va) ? va : []; }
};
var ua = {
pronto: true,
ENTIDADE: e,
TETO_SELO: f,
TETO_ENTIDADE: g,
QUALIDADE: h,
carimbo: z,
qualidade: A,
canon: J,
hashDe: N,
selar: fa,
tardio: ga,
pendentes: ha,
abrir: ia,
completar: ka,
seloDe: X,
contratual: _,
contratuaisDe: $,
encerradasDe: aa,
ativasDe: Z,
guardaFolhas: ba,
guardaEtapas: ca,
aprovacoes: da,
estado: ea,
novoSelo: na,
novoEvento: pa,
validarAprovacao: oa,
encerrarObra: qa,
orfaos: ra,
pacote: sa,
ocupacao: la,
textoOcupacao: ma,
mergeNuvem: ta,
_colunas: { juntar: C, partir: D },
_dep: b
};
a.CronoSelo = ua;
if (typeof module !== "undefined" && module.exports) module.exports = ua;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
