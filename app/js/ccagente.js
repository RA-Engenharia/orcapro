/*RA:9984ea250ce43b7f5d21ec6c9f28043f:4c05ba7e7f05425eb38672a874499bef*/
(function (a) {
"use strict";
function b(za) { return Array.isArray(za) ? za : []; }
function c(za) { return String(za == null ? "" : za).trim(); }
function d(za) { return (za && typeof za === "object" && !Array.isArray(za)) ? za : null; }
function e(za) {
var Aa = za.indexOf(",") > -1, Ba = (za.match(/\./g) || []).length, Ca;
if (Aa && Ba) return za.lastIndexOf(",") > za.lastIndexOf(".") ? za.replace(/\./g, "").replace(",", ".") : za.replace(/,/g, "");
if (Aa) return (za.match(/,/g) || []).length > 1 ? za.replace(/,/g, "") : za.replace(",", ".");
if (Ba > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(za)) return za.replace(/\./g, "");
Ca = za.lastIndexOf("."); return za.slice(0, Ca).replace(/\./g, "") + "." + za.slice(Ca + 1);
}
if (Ba === 1 && /^-?\d{1,3}\.\d{3}$/.test(za) && !/^-?0\./.test(za)) return za.replace(/\./g, "");
return za;
}
function f(za) {
if (typeof za === "number") return isFinite(za) ? za : 0;
var Aa = parseFloat(e(String(za == null ? "" : za).replace(/\s/g, "")));
return isFinite(Aa) ? Aa : 0;
}
function g() { return typeof CentroCusto !== "undefined" && CentroCusto ? CentroCusto : null; }
function h(za) { return c(za).replace(/\D/g, ""); }
function i(za) {
var Aa = Math.round(f(za)), Ba = String(Math.floor(Math.abs(Aa) / 100)), Ca = Math.abs(Aa) % 100;
return (Aa < 0 ? "-" : "") + Ba + (Ca ? "," + (Ca < 10 ? "0" + Ca : String(Ca)).replace(/0$/, "") : "") + "%";
}
function j(za) {
var Aa = Math.round(f(za)), Ba = Aa < 0, Ca = Math.abs(Aa);
var Da = String(Math.floor(Ca / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
var Ea = String(Ca % 100); if (Ea.length < 2) Ea = "0" + Ea;
return "R$ " + (Ba ? "-" : "") + Da + "," + Ea;
}
function k(za, Aa) {
if (Aa && typeof Aa.paraCentavos === "function") return Math.round(Aa.paraCentavos(za));
return Math.round(f(za) * 100);
}
var l = {
"sem-regra": "Não há vínculo com o orçamento nem regra que alcance este lançamento.",
"sem-centro-pedido": "O pedido não tem centro de custo nem etapa do orçamento.",
"nota-pedido-sem-centro": "Um dos pedidos desta nota não tem centro de custo.",
"nota-pedido-outra-obra": "A nota cobre pedidos de outra obra; esta parcela é desta obra.",
"nota-sem-obra-pedidos-de-obras": "Parcela sem obra de uma nota com pedidos de obras diferentes — use a triagem da nota para ratear.",
"regras-empate": "Duas regras de mesma especificidade mandam este lançamento para centros diferentes.",
"destino-sumiu": "O centro escolhido não existe mais.",
"destino-outra-obra": "O centro escolhido é de outra obra.",
"destino-desativado": "O centro escolhido estava desativado na data deste lançamento.",
"destino-cabecalho": "O centro escolhido conta a obra inteira — ele não recebe lançamento.",
"no-dois-centros": "Duas ou mais linhas ativas apontam para a mesma etapa.",
"etapa-sem-centro": "A etapa deste lançamento não tem centro de custo.",
"estorno-orfao": "Estorno de um lançamento que não está neste aparelho.",
"estorno-outra-obra": "Estorno de um lançamento que hoje está em outra obra; o estorno ficou nesta.",
"boletim-parcial": "Parte dos itens deste boletim está em etapas sem centro de custo.",
"boletim-orcamento-ausente": "O orçamento deste boletim não está neste aparelho.",
"boletim-sem-valor-por-item": "O boletim tem valor, mas nenhum item dele tem valor para dividir.",
"sem-obra": "Lançamento sem obra: só uma regra de despesa sem obra alcança ele.",
"decisao-invalida": "A decisão gravada para este lançamento não pôde ser lida.",
"sem-apropriacao": "Ninguém apropriou este lançamento ainda.",
"carimbo-sem-documento": "O lançamento tem carimbo de documento, mas não diz qual documento.",
"obra-em-rateio": "Esta obra ainda divide o gasto pelo valor orçado — converta os centros antigos para usar a Fila."
};
var m = { "obra-em-rateio": 1 };
function n(za) { return l[c(za)] || l["sem-apropriacao"]; }
function o(za, Aa) { return "ap_" + c(za) + "_" + c(Aa); }
function p(za) {
var Aa = c(za);
if (Aa.indexOf("ap_") !== 0) return null;
var Ba = Aa.slice(3), Ca = Ba.indexOf("_");
if (Ca <= 0) return null;
var Da = Ba.slice(0, Ca), Ea = Ba.slice(Ca + 1);
if (!Da || !Ea) return null;
return { k: Da, d: Ea };
}
var q = { MED: 1, PC: 1, NF: 1, FOL: 1, PON: 1, FSM: 1, FRT: 1 };
function r(za) {
var Aa = d(za) || {}, Ba = [];
if (c(Aa.estornoDe)) return { k: "ESP", d: c(Aa.estornoDe), avisos: Ba };
if (c(Aa.retencaoDe)) return { k: "MED", d: c(Aa.retencaoDe), avisos: Ba };
var Ca = c(Aa.docTipo);
if (Ca) {
var Da = c(Aa.docId);
if (q[Ca] && Da) {
if (Ca === "NF") return { k: "NF", d: Da + "~" + c(Aa.obraId), avisos: Ba };
return { k: Ca, d: Da, avisos: Ba };
}
if (!Da) {
Ba.push({ tipo: "carimbo-sem-documento", msg: "Lançamento com carimbo " + Ca + " e sem o id do documento — tratado como lançamento avulso." });
return { k: "FIN", d: c(Aa.id), avisos: Ba, frouxo: true };
}
}
if (c(Aa.origem) === "carp_proposta" && c(Aa.origemId)) return { k: "CARP", d: c(Aa.origemId), avisos: Ba };
if (c(Aa.origem) === "rapido") return { k: "RAP", d: c(Aa.id), avisos: Ba };
return { k: "FIN", d: c(Aa.id), avisos: Ba };
}
function s(za, Aa, Ba, Ca) {
var Da = c(za);
if (!Da) return { ok: false, motivo: "destino-sumiu" };
var Ea = Ba.ccs[Da];
if (!Ea) return { ok: false, motivo: "destino-sumiu" };
var Fa = Ba.normal[Da];
if (!Fa) return { ok: false, motivo: "destino-sumiu" };
if (c(Fa.apura) === "obra") return { ok: false, motivo: "destino-cabecalho" };
var Ga = c(Ea.obraId), Ha = c(Aa.obraId);
if (Ga && Ga !== Ha) return { ok: false, motivo: "destino-outra-obra" };
if (!Fa._ativo) {
if (Ca !== "vinculo") {
var Ia = c(Ea.desativadoEm).slice(0, 10), Ja = c(Aa.data).slice(0, 10);
if (!Ia || !Ja || Ja > Ia) return { ok: false, motivo: "destino-desativado" };
}
}
return { ok: true, motivo: "" };
}
function t(za, Aa, Ba, Ca, Da) {
var Ea = d(za);
if (!Ea) return { ok: false, motivo: "decisao-invalida" };
var Fa = c(Ea.cc) || c(Ea.c);
if (Fa) {
var Ga = s(Fa, Ba, Ca, Da);
if (!Ga.ok) return { ok: false, motivo: Ga.motivo };
return { ok: true, partes: [{ cc: Fa, c: Aa }] };
}
var Ha = b(Ea.pt).length ? b(Ea.pt) : b(Ea.partes);
if (!Ha.length) return { ok: false, motivo: "decisao-invalida" };
var Ia = [], Ja = [], Ka, La = {};
for (Ka = 0; Ka < Ha.length; Ka++) {
var Ma = d(Ha[Ka]);
if (!Ma) return { ok: false, motivo: "decisao-invalida" };
var Na = c(Ma.cc) || c(Ma.c);
if (!Na || La[Na]) return { ok: false, motivo: "decisao-invalida" };
La[Na] = 1;
var Oa = s(Na, Ba, Ca, Da);
if (!Oa.ok) return { ok: false, motivo: Oa.motivo };
Ia.push(Na);
Ja.push(f(Ma.p));
}
var Pa = g();
if (!Pa || typeof Pa.dividirCentavos !== "function") return { ok: false, motivo: "decisao-invalida" };
var Qa = Pa.dividirCentavos(Aa, Ja);
if (!Qa.ok) return { ok: false, motivo: "decisao-invalida" };
var Ra = [];
for (Ka = 0; Ka < Ia.length; Ka++) Ra.push({ cc: Ia[Ka], c: Qa.partes[Ka] });
return { ok: true, partes: Ra };
}
var u = { o: 1, cat: 1, forn: 1, cnpj: 1, frota: 1, atv: 1 };
var v = { MED: 1, PC: 1, NF: 1, FOL: 1, PON: 1, FSM: 1, FRT: 1, RAP: 1, FIN: 1, CARP: 1, "*": 1 };
function w(za) {
var Aa = d(za) || {}, Ba = [], Ca, Da;
for (Ca in Aa) if (Object.prototype.hasOwnProperty.call(Aa, Ca)) {
if (!u[Ca]) continue;
if (!c(Aa[Ca])) continue;
if (Ca === "o" && c(Aa[Ca]) === "*") continue;
Ba.push(Ca);
}
Ba.sort();
var Ea = [];
for (Da = 0; Da < Ba.length; Da++) Ea.push(Ba[Da] + "=" + c(Aa[Ba[Da]]));
return Ea.join("|");
}
function x(za) {
var Aa = d(za) || {}, Ba = 0, Ca;
for (Ca in Aa) if (Object.prototype.hasOwnProperty.call(Aa, Ca)) {
if (!u[Ca]) continue;
if (!c(Aa[Ca])) continue;
if (Ca === "o" && c(Aa[Ca]) === "*") continue;
Ba++;
}
return Ba;
}
function y(za) {
if (za.ativa === undefined || za.ativa === null) return true;
if (za.ativa === true) return true;
return f(za.ativa) === 1;
}
function z(za) {
if (!d(za) || !c(za.id)) return false;
var Aa = d(za.quando);
if (!Aa) return false;
var Ba;
for (Ba in Aa) if (Object.prototype.hasOwnProperty.call(Aa, Ba)) {
if (!u[Ba]) return false;
}
if (c(Aa.o) && !v[c(Aa.o)]) return false;
if (c(Aa.forn) && c(Aa.o) !== "PC") return false;
if (c(Aa.cnpj) && c(Aa.o) !== "NF") return false;
if (c(Aa.frota) && c(Aa.o) !== "FRT") return false;
if (c(Aa.atv) && c(Aa.o) !== "MED") return false;
var Ca = d(za.entao);
if (!Ca) return false;
var Da = c(Ca.t);
if (Da !== "cc" && Da !== "rateio") return false;
if (Da === "cc" && !c(Ca.cc)) return false;
if (Da === "rateio") {
var Ea = b(Ca.partes), Fa = 0, Ga, Ha = {};
if (Ea.length < 2 || Ea.length > 12) return false;
for (Ga = 0; Ga < Ea.length; Ga++) {
var Ia = d(Ea[Ga]);
if (!Ia || !c(Ia.cc) || Ha[c(Ia.cc)]) return false;
Ha[c(Ia.cc)] = 1;
Fa += f(Ia.p);
}
if (Math.round(Fa) !== 10000) return false;
}
if (c(za.ate) && c(za.desde) && c(za.ate) < c(za.desde)) return false;
return true;
}
function A(za, Aa) {
var Ba = c(za.desde) || "0000-00-00", Ca = c(za.ate) || "9999-12-31";
var Da = c(Aa.desde) || "0000-00-00", Ea = c(Aa.ate) || "9999-12-31";
return Ba <= Ea && Da <= Ca;
}
function B(za, Aa) {
var Ba = d(Aa) || {};
var Ca = d(za);
if (!Ca) return { ok: false, campo: "", msg: "Regra ilegível." };
if (!c(Ca.nome)) return { ok: false, campo: "nome", msg: "Dê um nome à regra — é por ele que ela aparece na trilha de cada lançamento." };
if (c(Ca.nome).length > 80) return { ok: false, campo: "nome", msg: "O nome da regra passa de 80 caracteres." };
var Da = c(Ca.tipo);
if (Da !== "despesa" && Da !== "receita") return { ok: false, campo: "tipo", msg: "A regra precisa dizer se vale para despesa ou para receita." };
if (c(Ca.obraId) === "*") return { ok: false, campo: "obraId", msg: "Regra para todas as obras ainda não existe nesta versão — escolha uma obra, ou “sem obra”." };
if (c(Ca.ate) && c(Ca.desde) && c(Ca.ate) < c(Ca.desde)) return { ok: false, campo: "ate", msg: "A data final é anterior à inicial." };
var Ea = d(Ca.quando);
if (!Ea) return { ok: false, campo: "quando", msg: "A regra precisa dizer em que situação ela vale." };
if (c(Ea.forn) && c(Ea.o) !== "PC") return { ok: false, campo: "forn", msg: "Fornecedor só vale para pedido de compra." };
if (c(Ea.cnpj) && c(Ea.o) !== "NF") return { ok: false, campo: "cnpj", msg: "CNPJ só vale para nota fiscal." };
if (c(Ea.frota) && c(Ea.o) !== "FRT") return { ok: false, campo: "frota", msg: "Veículo só vale para custo de frota." };
if (c(Ea.atv) && c(Ea.o) !== "MED") return { ok: false, campo: "atv", msg: "Atividade só vale para medição." };
if (!c(Ca.obraId) && Ba.restrito) return { ok: false, campo: "obraId", msg: "Esta regra vale para despesas sem obra — só quem enxerga todas as obras pode criá-la." };
var Fa = g();
if (c(Ca.obraId) && Fa && typeof Fa.modoDaObra === "function") {
var Ga = Fa.modoDaObra(c(Ca.obraId), b(Ba.ccs));
if (Ga && Ga.modo === "legado-rateio") {
return { ok: false, campo: "obraId", porta: "cc-converter", msg: "Esta obra ainda divide o gasto pelo valor orçado. Converta os centros antigos dela antes de criar regras." };
}
}
var Ha = d(Ca.entao);
if (!Ha || (c(Ha.t) !== "cc" && c(Ha.t) !== "rateio")) return { ok: false, campo: "entao", msg: "Escolha para onde a regra manda o lançamento: um centro, ou a divisão entre centros." };
if (c(Ha.t) === "cc" && !c(Ha.cc)) return { ok: false, campo: "entao", msg: "Escolha o centro de custo para onde a regra manda o lançamento." };
if (c(Ha.t) === "rateio") {
var Ia = b(Ha.partes), Ja = 0, Ka = {}, La;
if (Ia.length < 2 || Ia.length > 12) return { ok: false, campo: "partes", msg: "A divisão precisa de 2 a 12 centros (hoje " + Ia.length + ")." };
for (La = 0; La < Ia.length; La++) {
var Ma = d(Ia[La]);
if (!Ma || !c(Ma.cc)) return { ok: false, campo: "partes", msg: "A parte " + (La + 1) + " da divisão está sem centro." };
if (Ka[c(Ma.cc)]) return { ok: false, campo: "partes", msg: "O mesmo centro aparece duas vezes na divisão — junte as duas partes numa só." };
Ka[c(Ma.cc)] = 1;
if (!(Math.round(f(Ma.p)) > 0) || Math.round(f(Ma.p)) !== f(Ma.p)) return { ok: false, campo: "partes", msg: "A parte " + (La + 1) + " da divisão precisa de um percentual maior que zero, com até duas casas." };
Ja += Math.round(f(Ma.p));
}
if (Ja !== 10000) {
var Na = 10000 - Ja;
return { ok: false, campo: "partes", msg: "As partes somam " + i(Ja) + " — precisam somar exatamente 100% (" + (Na > 0 ? "faltam " + i(Na) : "sobram " + i(-Na)) + ")." };
}
}
if (!z(Ca)) return { ok: false, campo: "quando", msg: "A regra tem condição ou destino que este sistema não reconhece." };
var Oa = {}, Pa;
b(Ba.ccs).forEach(function (Xa) { if (Xa && Xa.id) Oa[c(Xa.id)] = Xa; });
var Qa = [];
if (c(Ca.entao && Ca.entao.t) === "cc") Qa.push(c(Ca.entao.cc));
else b(Ca.entao && Ca.entao.partes).forEach(function (Xa) { Qa.push(c(Xa && Xa.cc)); });
for (Pa = 0; Pa < Qa.length; Pa++) {
var Ra = Oa[Qa[Pa]];
if (!Ra) return { ok: false, campo: "entao", msg: "O centro de custo escolhido não existe mais." };
var Sa = c(Ra.obraId);
if (Sa && Sa !== c(Ca.obraId)) return { ok: false, campo: "entao", msg: "O centro “" + (c(Ra.codigo) || c(Ra.nome)) + "” é de outra obra." };
}
var Ta = w(Ca.quando), Ua = c(Ca.id);
var Va = b(Ba.regras).filter(function (Xa) {
if (!d(Xa) || c(Xa.id) === Ua) return false;
if (!y(Xa)) return false;
if (c(Xa.obraId) !== c(Ca.obraId)) return false;
if (c(Xa.tipo) !== Da) return false;
if (w(Xa.quando) !== Ta) return false;
return A(Xa, Ca);
});
if (Va.length) {
return { ok: false, campo: "quando", porta: "cc-abrir-regra", regraId: c(Va[0].id), msg: "Já existe a regra “" + c(Va[0].nome) + "” com as mesmas condições nesse período." };
}
if (Fa && typeof Fa.cabe === "function") {
var Wa = Fa.cabe("cc_regras", b(Ba.regras), [Ca]);
if (Wa && Wa.cabe === false) return { ok: false, campo: "teto", porta: "cc-regras-teto", msg: Wa.msg || "A lista de regras chegou ao limite deste aparelho." };
}
return { ok: true, campo: "", msg: "" };
}
function C(za, Aa) {
var Ba = d(za.quando) || {};
var Ca = c(Ba.o);
if (Ca && Ca !== "*" && Ca !== c(Aa.k)) return false;
if (c(Ba.cat) && c(Ba.cat) !== c(Aa.cat)) return false;
if (c(Ba.forn) && c(Ba.forn) !== c(Aa.forn)) return false;
if (c(Ba.cnpj) && c(Ba.cnpj) !== h(Aa.cnpj)) return false;
if (c(Ba.frota) && c(Ba.frota) !== c(Aa.frota)) return false;
if (c(Ba.atv) && c(Ba.atv) !== c(Aa.atv)) return false;
return true;
}
function D(za, Aa) {
var Ba = c(za.data).slice(0, 10), Ca = c(za.obraId), Da = c(za.tipo) || "despesa";
var Ea = [], Fa;
for (Fa = 0; Fa < Aa.regras.length; Fa++) {
var Ga = Aa.regras[Fa];
if (!z(Ga)) continue;
if (!y(Ga)) continue;
if (c(Ga.obraId) !== Ca) continue;
if (c(Ga.tipo) !== Da) continue;
if (c(Ga.desde) && Ba && Ba < c(Ga.desde).slice(0, 10)) continue;
if (c(Ga.ate) && Ba && Ba > c(Ga.ate).slice(0, 10)) continue;
if (!C(Ga, za)) continue;
Ea.push(Ga);
}
if (!Ea.length) return { ok: false, motivo: "" };
Ea.sort(function (Ma, Na) {
var Oa = x(Na.quando) - x(Ma.quando);
if (Oa) return Oa;
return c(Ma.id) < c(Na.id) ? -1 : (c(Ma.id) > c(Na.id) ? 1 : 0);
});
var Ha = x(Ea[0].quando);
var Ia = [];
for (Fa = 0; Fa < Ea.length; Fa++) if (x(Ea[Fa].quando) === Ha) Ia.push(Ea[Fa]);
if (Ia.length > 1) {
var Ja = JSON.stringify(Ia[0].entao);
for (Fa = 1; Fa < Ia.length; Fa++) {
if (JSON.stringify(Ia[Fa].entao) !== Ja) {
var Ka = [];
for (var La = 0; La < Ia.length; La++) Ka.push(c(Ia[La].id));
return { ok: false, motivo: "regras-empate", ids: Ka };
}
}
}
return { ok: true, regra: Ea[0] };
}
function E(za) {
var Aa = d(za) || {}, Ba = g(), Ca = [];
var Da = {
ccs: {}, ccsCrus: b(Aa.ccs), normal: {}, aprop: {}, regras: [],
fin: {}, compra: {}, medicao: {}, fiscal: {}, frotaMov: {}, obras: {},
modo: {}, indice: {}, orcCache: {},
reguas: d(Aa.reguas) || {},
orcamento: typeof Aa.orcamento === "function" ? Aa.orcamento : function () { return null; },
familiaDe: typeof Aa.familiaDe === "function" ? Aa.familiaDe : function () { return []; },
obrasVisiveis: Array.isArray(Aa.obrasVisiveis) ? Aa.obrasVisiveis : null,
hoje: c(Aa.hoje),
avisos: Ca
};
if (!Ba) {
Ca.push({ tipo: "cc-sem-cadastro", msg: "O cadastro de centros de custo (js/centrocusto.js) não está carregado neste aparelho — nenhuma apropriação pode ser conferida." });
Da.semCadastro = true;
}
b(Aa.ccs).forEach(function (Ga) { if (d(Ga) && c(Ga.id)) Da.ccs[c(Ga.id)] = Ga; });
b(Aa.financeiro).forEach(function (Ga) { if (d(Ga) && c(Ga.id)) Da.fin[c(Ga.id)] = Ga; });
b(Aa.compras).forEach(function (Ga) { if (d(Ga) && c(Ga.id)) Da.compra[c(Ga.id)] = Ga; });
b(Aa.medicoes).forEach(function (Ga) { if (d(Ga) && c(Ga.id)) Da.medicao[c(Ga.id)] = Ga; });
b(Aa.fiscal).forEach(function (Ga) { if (d(Ga) && c(Ga.id)) Da.fiscal[c(Ga.id)] = Ga; });
b(Aa.frotaMov).forEach(function (Ga) { if (d(Ga) && c(Ga.id)) Da.frotaMov[c(Ga.id)] = Ga; });
b(Aa.obras).forEach(function (Ga) { if (d(Ga) && c(Ga.id)) Da.obras[c(Ga.id)] = Ga; });
b(Aa.decisoes).forEach(function (Ga) { if (d(Ga) && c(Ga.id)) Da.aprop[c(Ga.id)] = Ga; });
b(Aa.regras).forEach(function (Ga) { if (d(Ga)) Da.regras.push(Ga); });
var Ea = {};
b(Aa.ccs).forEach(function (Ga) { if (d(Ga)) Ea[c(Ga.obraId)] = 1; });
b(Aa.obras).forEach(function (Ga) { if (d(Ga) && c(Ga.id)) Ea[c(Ga.id)] = 1; });
var Fa;
for (Fa in Ea) if (Object.prototype.hasOwnProperty.call(Ea, Fa)) {
Da.modo[Fa] = (Ba && typeof Ba.modoDaObra === "function") ? Ba.modoDaObra(Fa, Da.ccsCrus) : { modo: "sem-centros", legados: 0, novos: 0, adocaoEm: "" };
}
b(Aa.ccs).forEach(function (Ga) {
if (!d(Ga) || !c(Ga.id)) return;
var Ha = Da.modo[c(Ga.obraId)];
Da.normal[c(Ga.id)] = (Ba && typeof Ba.normalizar === "function")
? Ba.normalizar(Ga, Ha ? Ha.modo : "sem-centros")
: { apura: "lanc", _ativo: true, _gerado: false };
});
return Da;
}
function F(za, Aa) {
var Ba = c(za);
if (Aa.indice[Ba]) return Aa.indice[Ba];
var Ca = g();
if (!Ca || typeof Ca.indicePorNo !== "function") { Aa.indice[Ba] = null; return null; }
var Da = Aa.obras[Ba], Ea = null;
if (Da && c(Da.orcamentoId)) Ea = Aa.orcamento(c(Da.orcamentoId));
Aa.indice[Ba] = Ca.indicePorNo(Aa.ccsCrus, Ba, Aa.familiaDe(Ba), Ea);
return Aa.indice[Ba];
}
function G(za, Aa) {
if (!za || !c(za.id)) return {};
var Ba = c(za.id) + "|" + c(za.atualizadoEm);
if (Aa.orcCache[Ba]) return Aa.orcCache[Ba];
var Ca = g();
Aa.orcCache[Ba] = (Ca && typeof Ca.noDoItem === "function") ? Ca.noDoItem(za) : {};
return Aa.orcCache[Ba];
}
var H = 6;
function I(za, Aa, Ba) {
Ba = Ba || 0;
if (Ba > H) return { ok: false, motivo: "decisao-invalida", via: "" };
var Ca = c(za.obraId);
if (Ca) {
var Da = Aa.modo[Ca];
if (Da && Da.modo === "legado-rateio") return { ok: false, motivo: "obra-em-rateio", via: "" };
}
var Ea = d(za.reg) || {};
if (za.t === "lanc" && c(Ea.estornoDe)) {
var Fa = Aa.fin[c(Ea.estornoDe)];
if (!Fa) return { ok: false, motivo: "estorno-orfao", via: "" };
if (c(Fa.obraId) !== Ca) return { ok: false, motivo: "estorno-outra-obra", via: "" };
var Ga = I(P(Fa, Aa), Aa, Ba + 1);
if (!Ga.ok) return { ok: false, motivo: Ga.motivo, via: "espelho" };
var Ha = [], Ia = [], Ja;
for (Ja = 0; Ja < Ga.partes.length; Ja++) { Ia.push(Ga.partes[Ja].cc); Ha.push(Math.abs(Ga.partes[Ja].c)); }
var Ka = J(za.cent, Ia, Ha);
if (!Ka.ok) return { ok: false, motivo: "decisao-invalida", via: "espelho" };
return { ok: true, partes: Ka.partes, via: "espelho", segue: c(Fa.id) };
}
if (za.t === "lanc" && c(za.id)) {
var La = Aa.aprop[o("FIN", c(za.id))];
if (La && (c(La.cc) || b(La.pt).length)) {
var Ma = t(La, za.cent, za, Aa, "pessoa");
if (!Ma.ok) return { ok: false, motivo: Ma.motivo, via: "pessoa" };
return { ok: true, partes: Ma.partes, via: "pessoa", aprop: c(La.id) };
}
}
if (c(za.k) && c(za.k) !== "FIN" && c(za.d)) {
var Na = Aa.aprop[o(za.k, za.d)];
if (Na && (c(Na.cc) || b(Na.pt).length)) {
var Oa = t(Na, za.cent, za, Aa, "pessoa");
if (!Oa.ok) return { ok: false, motivo: Oa.motivo, via: "pessoa" };
return { ok: true, partes: Oa.partes, via: "pessoa", aprop: c(Na.id) };
}
}
var Pa = L(za, Aa, Ba);
if (Pa) return Pa;
var Qa = D(za, Aa);
if (Qa.motivo) return { ok: false, motivo: Qa.motivo, via: "regra", ids: Qa.ids };
if (Qa.ok) {
var Ra = t(Qa.regra.entao, za.cent, za, Aa, "regra");
if (!Ra.ok) return { ok: false, motivo: Ra.motivo, via: "regra", regraId: c(Qa.regra.id) };
return { ok: true, partes: Ra.partes, via: "regra", regraId: c(Qa.regra.id), regraNome: c(Qa.regra.nome) };
}
return { ok: false, motivo: K(za, Aa), via: "" };
}
function J(za, Aa, Ba) {
if (!Aa.length) return { ok: false, partes: [] };
if (Aa.length === 1) return { ok: true, partes: [{ cc: Aa[0], c: za }] };
var Ca = g();
if (!Ca || typeof Ca.dividirCentavos !== "function") return { ok: false, partes: [] };
var Da = Ca.dividirCentavos(za, Ba);
if (!Da.ok) return { ok: false, partes: [] };
var Ea = [], Fa;
for (Fa = 0; Fa < Aa.length; Fa++) Ea.push({ cc: Aa[Fa], c: Da.partes[Fa] });
return { ok: true, partes: Ea };
}
function K(za, Aa) {
if (!c(za.obraId)) return "sem-obra";
var Ba = c(za.k);
if (Ba === "PC" || za.t === "pedido") return "sem-centro-pedido";
if (Ba === "FIN" && !c((d(za.reg) || {}).etapaId)) return "sem-apropriacao";
return "sem-regra";
}
function L(za, Aa, Ba) {
var Ca = d(za.reg) || {}, Da = c(za.k);
if (za.t === "lanc" && c(Ca.etapaId)) {
return M(c(Ca.etapaId), za, Aa, "etapa do lançamento");
}
if (za.t === "boletim") return O(za, Aa, Ba);
if (za.t === "lanc" && Da === "MED" && c(za.d) && Aa.medicao[c(za.d)] && Ba < H) {
var Ea = Aa.medicao[c(za.d)];
var Fa = {
t: "boletim", id: c(Ea.id), k: "MED", d: c(Ea.id),
obraId: c(za.obraId), data: c(za.data), tipo: c(za.tipo) || "receita",
cent: za.cent, cat: "", forn: "", cnpj: "", frota: "", atv: "", reg: Ea
};
var Ga = O(Fa, Aa, Ba + 1);
if (Ga) return Ga;
return null;
}
if (za.t === "pedido" || Da === "PC") {
var Ha = za.t === "pedido" ? c(za.id) : c(za.d);
if (!Ha && c(Ca.compraId)) Ha = c(Ca.compraId);
var Ia = Aa.compra[Ha];
if (Ia) {
if (c(Ia.ccId)) {
var Ja = s(c(Ia.ccId), za, Aa, "vinculo");
if (!Ja.ok) return { ok: false, motivo: Ja.motivo, via: "vinculo" };
return { ok: true, partes: [{ cc: c(Ia.ccId), c: za.cent }], via: "vinculo", fonte: "centro do pedido" };
}
if (c(Ia.etapaId)) return M(c(Ia.etapaId), za, Aa, "etapa do pedido");
}
return null;
}
if (Da === "NF") return N(za, Aa, Ba);
return null;
}
function M(za, Aa, Ba, Ca) {
var Da = F(c(Aa.obraId), Ba);
var Ea = g();
if (!Da || !Ea) return { ok: false, motivo: "etapa-sem-centro", via: "vinculo" };
var Fa = Ea.centroDoNo(Da, c(za));
if (!Fa || !Fa.cc || !c(Fa.cc.id)) return { ok: false, motivo: c(Fa && Fa.motivo) || "etapa-sem-centro", via: "vinculo", ids: Fa && Fa.ids };
var Ga = s(c(Fa.cc.id), Aa, Ba, "vinculo");
if (!Ga.ok) return { ok: false, motivo: Ga.motivo, via: "vinculo" };
return { ok: true, partes: [{ cc: c(Fa.cc.id), c: Aa.cent }], via: "vinculo", fonte: Ca };
}
function N(za, Aa, Ba) {
var Ca = c(za.d).split("~")[0];
var Da = Aa.fiscal[Ca];
var Ea = (typeof CompraNota !== "undefined" && CompraNota) ? CompraNota : null;
if (!Da || !Ea || typeof Ea.pedidosDaNota !== "function") return null;
var Fa = b(Ea.pedidosDaNota(Da));
if (!Fa.length) return null;
var Ga = c(za.obraId), Ha, Ia = {}, Ja = [];
for (Ha = 0; Ha < Fa.length; Ha++) {
var Ka = Aa.compra[c(Fa[Ha].id)];
var La = Ka ? c(Ka.obraId) : "";
Ia[La] = 1;
if (La === Ga) Ja.push(Fa[Ha]);
}
var Ma = 0, Na;
for (Na in Ia) if (Object.prototype.hasOwnProperty.call(Ia, Na)) Ma++;
if (!Ga && Ma > 1) return { ok: false, motivo: "nota-sem-obra-pedidos-de-obras", via: "vinculo" };
if (!Ja.length) return { ok: false, motivo: "nota-pedido-outra-obra", via: "vinculo" };
var Oa = [], Pa;
for (Pa = 0; Pa < Ja.length; Pa++) Oa.push(Math.abs(k(Ja[Pa].valor, Aa.reguas)));
var Qa = J(za.cent, Ja.map(function (Ua) { return c(Ua.id); }), Oa);
if (!Qa.ok) return { ok: false, motivo: "nota-pedido-sem-centro", via: "vinculo" };
var Ra = [];
for (Pa = 0; Pa < Ja.length; Pa++) {
var Sa = {
t: "lanc", id: "", k: "PC", d: c(Ja[Pa].id),
obraId: Ga, data: c(za.data), tipo: c(za.tipo) || "despesa",
cent: Qa.partes[Pa].c, reg: {}, cat: c(za.cat)
};
var Ta = I(Sa, Aa, Ba + 1);
if (!Ta.ok) return { ok: false, motivo: "nota-pedido-sem-centro", via: "vinculo", pedido: c(Ja[Pa].id) };
Ra = Ra.concat(Ta.partes);
}
return { ok: true, partes: Ra, via: "vinculo", fonte: "pedidos da nota, pelo valor de cada um" };
}
function O(za, Aa, Ba) {
var Ca = d(za.reg) || {}, Da = c(Ca.modo);
if (Da === "valor" || (!b(Ca.itens).length && Da !== "atividades")) return null;
if (Da === "atividades") {
var Ea = b(Ca.itens), Fa = [], Ga = [], Ha = [], Ia;
for (Ia = 0; Ia < Ea.length; Ia++) Fa.push(Math.abs(k(Ea[Ia].valor, Aa.reguas)));
var Ja = 0;
for (Ia = 0; Ia < Fa.length; Ia++) Ja += Fa[Ia];
if (!(Ja > 0)) return { ok: false, motivo: "boletim-sem-valor-por-item", via: "vinculo" };
for (Ia = 0; Ia < Ea.length; Ia++) Ga.push("i" + Ia);
var Ka = J(za.cent, Ga, Fa);
if (!Ka.ok) return { ok: false, motivo: "boletim-sem-valor-por-item", via: "vinculo" };
for (Ia = 0; Ia < Ea.length; Ia++) {
var La = { t: "lanc", id: "", k: "MED", d: "", obraId: c(za.obraId), data: c(za.data),
tipo: c(za.tipo) || "despesa", cent: Ka.partes[Ia].c, reg: {}, atv: c(Ea[Ia].atividadeId) };
var Ma = D(La, Aa);
if (Ma.motivo) return { ok: false, motivo: Ma.motivo, via: "regra", ids: Ma.ids };
if (!Ma.ok) return { ok: false, motivo: "boletim-parcial", via: "vinculo" };
var Na = t(Ma.regra.entao, Ka.partes[Ia].c, La, Aa, "regra");
if (!Na.ok) return { ok: false, motivo: Na.motivo, via: "regra" };
Ha = Ha.concat(Na.partes);
}
return { ok: true, partes: Ha, via: "vinculo", fonte: "atividades do boletim" };
}
var Oa = null, Pa = c(Ca.orcamentoId);
if (Pa) Oa = Aa.orcamento(Pa);
if (!Oa) {
var Qa = Aa.obras[c(za.obraId)];
var Ra = Aa.familiaDe(c(za.obraId)) || [];
var Sa = false, Ta;
for (Ta = 0; Ta < Ra.length; Ta++) if (c(Ra[Ta]) === Pa) Sa = true;
if (Qa && c(Qa.orcamentoId) && Sa) Oa = Aa.orcamento(c(Qa.orcamentoId));
if (!Oa) return { ok: false, motivo: "boletim-orcamento-ausente", via: "vinculo" };
}
var Ua = G(Oa, Aa), Va = F(c(za.obraId), Aa), Wa = g();
var Xa = b(Ca.itens), Ya = [], Za = 0, _a;
for (_a = 0; _a < Xa.length; _a++) {
var $a = Math.abs(k(Xa[_a].valor, Aa.reguas));
Ya.push($a);
Za += $a;
}
if (!(Za > 0)) {
if (za.cent !== 0) return { ok: false, motivo: "boletim-sem-valor-por-item", via: "vinculo" };
return { ok: false, motivo: "boletim-parcial", via: "vinculo" };
}
var ab = [];
for (_a = 0; _a < Xa.length; _a++) ab.push("i" + _a);
var bb = J(za.cent, ab, Ya);
if (!bb.ok) return { ok: false, motivo: "boletim-sem-valor-por-item", via: "vinculo" };
var cb = [], db = 0, eb = false;
for (_a = 0; _a < Xa.length; _a++) {
var fb = Ua[c(Xa[_a].itemId)];
var gb = fb ? (c(fb.subEtapaId) || c(fb.etapaId)) : "";
var hb = (gb && Va && Wa) ? Wa.centroDoNo(Va, gb) : null;
if (hb && hb.cc && c(hb.cc.id)) {
var ib = s(c(hb.cc.id), za, Aa, "vinculo");
if (ib.ok) { cb.push({ cc: c(hb.cc.id), c: bb.partes[_a].c }); continue; }
}
eb = true;
db += bb.partes[_a].c;
}
if (!eb) return { ok: true, partes: cb, via: "vinculo", fonte: "itens do boletim" };
var jb = Aa.aprop[o("MED", c(za.id))];
if (jb && d(jb.rs)) {
var kb = t(jb.rs, db, za, Aa, "pessoa");
if (!kb.ok) return { ok: false, motivo: kb.motivo, via: "pessoa" };
return { ok: true, partes: cb.concat(kb.partes), via: "vinculo", resto: "pessoa", fonte: "itens do boletim, resto decidido" };
}
var lb = D(za, Aa);
if (lb.motivo) return { ok: false, motivo: lb.motivo, via: "regra", ids: lb.ids };
if (lb.ok) {
var mb = t(lb.regra.entao, db, za, Aa, "regra");
if (!mb.ok) return { ok: false, motivo: mb.motivo, via: "regra" };
return { ok: true, partes: cb.concat(mb.partes), via: "vinculo", resto: "regra", regraId: c(lb.regra.id), fonte: "itens do boletim, resto pela regra" };
}
return { ok: false, motivo: "boletim-parcial", via: "vinculo", faltam: db };
}
function P(za, Aa) {
var Ba = r(za);
return {
t: "lanc", id: c(za.id), k: Ba.k, d: Ba.d,
obraId: c(za.obraId), data: c(za.data).slice(0, 10),
tipo: c(za.tipo) || "despesa",
cent: k(za.valor, Aa.reguas),
cat: c(za.categoria),
forn: c(za.fornecedorId),
cnpj: h(za.cnpj || za.cnpjEmitente),
frota: (Ba.k === "FRT" && Aa.frotaMov[Ba.d]) ? c(Aa.frotaMov[Ba.d].frotaId) : "",
atv: "",
pago: S(za, Aa),
dataPgto: R(za, Aa),
avisos: Ba.avisos,
reg: za
};
}
function Q(za, Aa) {
var Ba = Aa.reguas || {};
if (!d(za) || !c(za.id)) return null;
var Ca = c(za.status).toLowerCase();
var Da = (typeof Ba.ehCompromisso === "function") ? !!Ba.ehCompromisso(Ca)
: (Ca === "aprovado" || Ca === "enviado" || Ca === "confirmado");
if (!Da) return null;
var Ea = (Ba.jaEDespesa && typeof Ba.jaEDespesa === "object") ? f(Ba.jaEDespesa[c(za.id)]) : 0;
var Fa = (typeof Ba.valorComprometido === "function")
? f(Ba.valorComprometido(za, Ea, f(za.valor)))
: Math.max(0, f(za.valor) - Ea);
var Ga = k(Fa, Ba);
if (!(Ga > 0)) return null;
return {
t: "pedido", id: c(za.id), k: "PC", d: c(za.id),
obraId: c(za.obraId), data: c(za.data).slice(0, 10),
tipo: "despesa", cent: Ga, cat: c(za.categoria), forn: c(za.fornecedorId),
cnpj: "", frota: "", atv: "", pago: false, dataPgto: "", avisos: [], reg: za
};
}
function R(za, Aa) {
var Ba = c(za.dataPgto || za.dataRecebimento).slice(0, 10);
if (Ba) return Ba;
if (c(za.docTipo) === "MED" && c(za.docId) && !c(za.estornoDe) && S(za, Aa)) return c(za.data).slice(0, 10);
return "";
}
function S(za, Aa) {
var Ba = Aa.reguas || {};
if (typeof Ba.realizado === "function") return !!Ba.realizado(za);
var Ca = c(za.status);
return !Ca || Ca === "pago" || Ca === "recebido";
}
function T(za, Aa) {
var Ba = d(za) || {};
Aa = Aa || E(za);
var Ca = Aa.reguas || {}, Da = [];
var Ea = c(Ba.obraId);
function Fa(Ga) { return Ea === "" || c(Ga) === Ea; }
b(Ba.financeiro).forEach(function (Ga) {
if (!d(Ga) || !c(Ga.id)) return;
if (!Fa(Ga.obraId)) return;
if (typeof Ca.ehMorto === "function" && Ca.ehMorto(Ga)) return;
if (typeof Ca.anulado === "function" && Ca.anulado(Ga)) return;
Da.push(P(Ga, Aa));
});
b(Ba.compras).forEach(function (Ga) {
if (!d(Ga) || !c(Ga.id)) return;
if (!Fa(Ga.obraId)) return;
var Ha = Q(Ga, Aa);
if (Ha) Da.push(Ha);
});
b(Ba.medicoes).forEach(function (Ga) {
if (!d(Ga) || !c(Ga.id)) return;
if (!Fa(Ga.obraId)) return;
var Ha = c(Ga.status).toLowerCase();
if (Ha === "rejeitada" || Ha === "rejeitado") return;
var Ia = (typeof Ca.ehAprovado === "function") ? !!Ca.ehAprovado(Ga) : (Ha === "aprovado" || Ha === "pago");
Da.push({
t: "boletim", id: c(Ga.id), k: "MED", d: c(Ga.id),
obraId: c(Ga.obraId), data: c(Ga.periodoFim || Ga.data).slice(0, 10),
tipo: "receita", cent: k(Ga.valor, Ca), cat: "", forn: "", cnpj: "", frota: "", atv: "",
medido: Ia, emAnalise: !Ia, pago: Ha === "pago", dataPgto: c(Ga.dataRecebimento).slice(0, 10),
avisos: [], reg: Ga
});
});
return Da;
}
function U(za) {
for (var Aa = 0; Aa < za.ccsCrus.length; Aa++) {
var Ba = za.ccsCrus[Aa];
if (d(Ba) && !c(Ba.obraId) && f(Ba.fmt) === 2) return true;
}
return false;
}
function V(za) {
if (!za.obrasVisiveis) return null;
var Aa = {};
for (var Ba = 0; Ba < za.obrasVisiveis.length; Ba++) Aa[c(za.obrasVisiveis[Ba])] = 1;
return Aa;
}
function W(za, Aa, Ba, Ca, Da) {
if (Aa.ok) return null;
if (m[Aa.motivo]) return null;
var Ea = c(za.obraId);
if (Ea) {
var Fa = Ba.modo[Ea];
if (!Fa || Fa.modo !== "novo") return null;
if (Da && !Da[Ea]) return null;
} else if (!Ca) {
return null;
}
return {
t: za.t, id: za.id, k: za.k, d: za.d, obraId: Ea, data: za.data,
tipo: c(za.tipo) || "despesa",
cent: za.cent, valor: za.cent / 100, pago: !!za.pago, dataPgto: za.dataPgto,
motivo: Aa.motivo, texto: n(Aa.motivo), via: Aa.via,
ids: Aa.ids || null, desc: c((d(za.reg) || {}).desc || (d(za.reg) || {}).descricao || (d(za.reg) || {}).numero)
};
}
function X(za) {
za.sort(function (Aa, Ba) {
if (Aa.data !== Ba.data) return Aa.data < Ba.data ? 1 : -1;
if (Aa.id !== Ba.id) return Aa.id < Ba.id ? -1 : 1;
return Aa.t < Ba.t ? -1 : (Aa.t > Ba.t ? 1 : 0);
});
return za;
}
function Y(za) {
var Aa = E(za), Ba = T(za, Aa), Ca = [], Da = {}, Ea;
var Fa = U(Aa);
var Ga = V(Aa);
for (Ea = 0; Ea < Ba.length; Ea++) {
var Ha = Ba[Ea];
var Ia = I(Ha, Aa, 0);
var Ja = W(Ha, Ia, Aa, Fa, Ga);
if (!Ja) continue;
Ca.push(Ja);
if (!Da[Ia.motivo]) Da[Ia.motivo] = { desp: 0, rec: 0, n: 0 };
Da[Ia.motivo][c(Ha.tipo) === "receita" ? "rec" : "desp"] += Ha.cent;
Da[Ia.motivo].n++;
}
X(Ca);
return { fila: Ca, porMotivo: Da, avisos: Aa.avisos };
}
function Z(za, Aa, Ba, Ca) {
var Da = { n: 0, valor: 0, maisRecente: "", lista: [] }, Ea;
var Fa = b(za);
for (Ea = 0; Ea < Fa.length; Ea++) {
var Ga = Fa[Ea];
if (!Ga || !Ga.pago) continue;
var Ha = typeof Aa === "function" ? Aa(Ga) : null;
var Ia = typeof Ba === "function" ? Ba(Ga) : null;
if (_(Ha) === _(Ia)) continue;
Da.n++;
Da.valor += f(Ga.cent) / 100;
var Ja = c(Ga.dataPgto);
if (Ja && Ja > Da.maisRecente) Da.maisRecente = Ja;
Da.lista.push({
fato: c(Ga.id), valor: f(Ga.cent) / 100, dataPgto: Ja,
de: _(Ha), para: _(Ia)
});
}
Da.valor = Math.round(Da.valor * 100) / 100;
return Da;
}
function _(za) {
if (!za || !za.ok) return "";
var Aa = b(za.partes).slice(0);
Aa.sort(function (Da, Ea) { return c(Da.cc) < c(Ea.cc) ? -1 : (c(Da.cc) > c(Ea.cc) ? 1 : 0); });
var Ba = [], Ca;
for (Ca = 0; Ca < Aa.length; Ca++) Ba.push(c(Aa[Ca].cc) + ":" + Math.round(f(Aa[Ca].c)));
return Ba.join(",");
}
function $(za, Aa) {
var Ba = aa(za);
if (!Ba) return null;
var Ca = [], Da, Ea;
for (Da in Aa.aprop) if (Object.prototype.hasOwnProperty.call(Aa.aprop, Da)) {
var Fa = Aa.aprop[Da];
if (!d(Fa) || c(Fa.obraId) !== c(za.obraId)) continue;
var Ga = p(Da);
if (!Ga) continue;
var Ha = c(Fa.cc);
if (!Ha) continue;
var Ia = ba(Ga, Aa);
if (!Ia) continue;
if (aa(Ia) !== Ba) continue;
Ca.push({ cc: Ha, em: c(Fa.criadoEm) });
}
if (!Ca.length) return null;
Ca.sort(function (Ma, Na) { return Ma.em < Na.em ? 1 : (Ma.em > Na.em ? -1 : 0); });
Ca = Ca.slice(0, 20);
var Ja = {}, Ka = "", La = 0;
for (Ea = 0; Ea < Ca.length; Ea++) {
Ja[Ca[Ea].cc] = (Ja[Ca[Ea].cc] || 0) + 1;
if (Ja[Ca[Ea].cc] > La) { La = Ja[Ca[Ea].cc]; Ka = Ca[Ea].cc; }
}
if (!Ka) return null;
return { cc: Ka, n: La, de: Ca.length, chave: Ba };
}
function aa(za) {
var Aa = c(za.k);
if (Aa === "PC" && c(za.forn)) return "forn:" + c(za.forn);
if (Aa === "NF") return c(za.forn) ? ("forn:" + c(za.forn)) : (h(za.cnpj) ? "cnpj:" + h(za.cnpj) : "");
if (Aa === "FRT" && c(za.frota)) return "frota:" + c(za.frota);
if (Aa === "FIN" || Aa === "RAP") {
var Ba = c((d(za.reg) || {}).etapaId);
if (!Ba || !c(za.cat)) return "";
return "cat:" + c(za.cat) + "|etapa:" + Ba;
}
return "";
}
function ba(za, Aa) {
if (za.k === "FIN" || za.k === "RAP") {
var Ba = Aa.fin[za.d];
return Ba ? P(Ba, Aa) : null;
}
if (za.k === "PC") {
var Ca = Aa.compra[za.d];
if (!Ca) return null;
return { t: "pedido", id: c(Ca.id), k: "PC", d: c(Ca.id), obraId: c(Ca.obraId),
forn: c(Ca.fornecedorId), cat: c(Ca.categoria), cnpj: "", frota: "", reg: Ca };
}
if (za.k === "NF") {
var Da = c(za.d).split("~")[0], Ea = Aa.fiscal[Da];
if (!Ea) return null;
return { t: "lanc", id: "", k: "NF", d: c(za.d), obraId: c(za.d).split("~")[1] || "",
cnpj: h(Ea.cnpjEmitente || Ea.cnpj), forn: c(Ea.fornecedorId), cat: "", frota: "", reg: Ea };
}
if (za.k === "FRT") {
var Fa = Aa.frotaMov[za.d];
if (!Fa) return null;
return { t: "lanc", id: "", k: "FRT", d: za.d, obraId: c(Fa.obraId),
frota: c(Fa.frotaId), cat: "", forn: "", cnpj: "", reg: Fa };
}
return null;
}
function ca(za, Aa) {
var Ba = d(za) || {};
if (c(Ba.etapaId)) return c(Ba.etapaId);
var Ca = null;
if (c(Ba.docTipo) === "PC" && c(Ba.docId)) Ca = Aa.compra[c(Ba.docId)];
if (Ca && c(Ca.etapaId)) return c(Ca.etapaId);
if (c(Ba.compraId)) { Ca = Aa.compra[c(Ba.compraId)]; if (Ca && c(Ca.etapaId)) return c(Ca.etapaId); }
return "";
}
function da(za, Aa) {
var Ba = d(za.reg) || {};
if (za.t === "pedido") return c(Ba.etapaId);
if (za.t !== "lanc") return "";
var Ca = ca(Ba, Aa);
if (Ca) return Ca;
if (!c(Ba.estornoDe)) return "";
var Da = Aa.fin[c(Ba.estornoDe)];
if (!Da || c(Da.obraId) !== c(Ba.obraId)) return "";
return ca(Da, Aa);
}
function ea(za, Aa) {
if (!Aa._fam) Aa._fam = {};
var Ba = c(za);
if (Aa._fam[Ba]) return Aa._fam[Ba];
var Ca = {}, Da = Aa.familiaDe(Ba), Ea, Fa;
if (Array.isArray(Da)) {
for (Ea = 0; Ea < Da.length; Ea++) { if (c(Da[Ea])) Ca[c(Da[Ea])] = 1; }
} else if (d(Da)) {
for (Fa in Da) { if (Object.prototype.hasOwnProperty.call(Da, Fa) && Da[Fa]) Ca[c(Fa)] = 1; }
}
Aa._fam[Ba] = Ca;
return Ca;
}
function fa(za, Aa, Ba, Ca) {
var Da = Ca.ccs[c(za)];
var Ea = g();
if (!Da || !Ea || typeof Ea.origemValida !== "function") return "";
var Fa = Ea.origemValida(Da.origem);
if (!Fa) return "";
var Ga = ea(c(Da.obraId) || c(Aa.obraId), Ca);
var Ha = c(Fa.o) || c(Fa.r);
if (!Ha || !Ga[Ha]) return "";
var Ia = c(Fa.s) || c(Fa.e);
if (Ba && Ia && Ba !== Ia && typeof Ea.centroDoNo === "function") {
var Ja = F(c(Aa.obraId), Ca);
var Ka = Ja ? Ea.centroDoNo(Ja, Ba) : null;
if (Ka && Ka.cc && c(Ka.cc.id) === c(za)) return Ba;
}
return Ia;
}
function ga(za) {
var Aa = E(za), Ba = {};
function Ca(Ea) {
var Fa = I(Ea, Aa, 0);
if (!Fa || !Fa.ok || !b(Fa.partes).length) return null;
var Ga = da(Ea, Aa), Ha = [], Ia;
for (Ia = 0; Ia < Fa.partes.length; Ia++) {
var Ja = Fa.partes[Ia];
Ha.push({ no: fa(Ja.cc, Ea, Ga, Aa), c: Math.round(f(Ja.c)), cc: c(Ja.cc) });
}
return Ha;
}
function Da(Ea) {
if (!Ea) return null;
var Fa = [], Ga;
for (Ga = 0; Ga < Ea.length; Ga++) Fa.push({ no: Ea[Ga].no, c: Ea[Ga].c, cc: Ea[Ga].cc });
return Fa;
}
return {
lanc: function (Ea) {
if (!d(Ea) || !c(Ea.id)) return null;
var Fa = "l:" + c(Ea.id);
if (!Object.prototype.hasOwnProperty.call(Ba, Fa)) Ba[Fa] = Ca(P(Ea, Aa));
return Da(Ba[Fa]);
},
pedido: function (Ea) {
if (!d(Ea) || !c(Ea.id)) return null;
var Fa = "p:" + c(Ea.id);
if (!Object.prototype.hasOwnProperty.call(Ba, Fa)) {
var Ga = Q(Ea, Aa);
Ba[Fa] = Ga ? Ca(Ga) : null;
}
return Da(Ba[Fa]);
}
};
}
function ha(za, Aa) {
Aa = Aa || E(za);
var Ba = T(za, Aa), Ca = [], Da;
for (Da = 0; Da < Ba.length; Da++) Ca.push({ fato: Ba[Da], res: I(Ba[Da], Aa, 0) });
return Ca;
}
function ia(za, Aa) {
var Ba = Aa.reguas || {};
if (typeof Ba.ehQuitado === "function") return !!Ba.ehQuitado(za);
var Ca = c(za && za.status).toLowerCase();
return Ca === "" || Ca === "pago";
}
function ja(za) {
var Aa = d(za) || {};
var Ba = E(Aa);
var Ca = g();
var Da = c(Aa.obraId);
var Ea = V(Ba);
var Fa = U(Ba);
var Ga = [], Ha = {};
function Ia(Eb) {
if (!Eb) return;
var Fb = c(Eb.tipo) + "|" + c(Eb.msg);
if (Ha[Fb]) return;
Ha[Fb] = 1;
Ga.push({ tipo: c(Eb.tipo), msg: c(Eb.msg) });
}
b(Ba.avisos).forEach(Ia);
var Ja = {}, Ka = {}, La = {}, Ma = {}, Na = [];
var Oa = { totalVivo: 0, emCentrosDaEmpresa: 0, semCentro: 0 };
function Pa(Eb) { return !Ea || !c(Eb) || !!Ea[c(Eb)]; }
function Qa(Eb) {
var Fb = Ba.normal[c(Eb.id)] || {};
var Gb = [];
if (Fb._ativo === false) Gb.push("desativado");
if (Fb._arquivado) Gb.push("arquivado");
if (c(Fb.apura) === "obra") Gb.push("cabecalho");
if (c(Fb.apura) === "rateio") Gb.push("rateio");
return {
orcado: 0, orcadoFonte: "digitado", comprometido: 0, realizadoComp: 0, realizadoCaixa: 0, saldo: 0,
medido: 0, emAnalise: 0, recebido: 0, receitaOutras: 0, n: 0,
porVia: { vinculo: 0, regra: 0, pessoa: 0, espelho: 0 }, porObra: {},
ocultoOutrasObras: false, marcas: Gb, obraId: c(Eb.obraId)
};
}
Ba.ccsCrus.forEach(function (Eb) {
if (!d(Eb) || !c(Eb.id)) return;
var Fb = c(Eb.obraId);
if (Da && Fb && Fb !== Da) return;
if (Fb && !Pa(Fb)) return;
Ja[c(Eb.id)] = Qa(Eb);
});
function Ra(Eb) {
if (!Ka[Eb]) {
var Fb = Ba.modo[Eb] || ((Ca && typeof Ca.modoDaObra === "function") ? Ca.modoDaObra(Eb, Ba.ccsCrus) : { modo: "sem-centros" });
Ka[Eb] = { modo: c(Fb.modo) || "sem-centros", totalVivo: 0, emCentrosDaObra: 0, emCentrosDaEmpresa: 0, semCentro: 0, obraInteira: {} };
}
return Ka[Eb];
}
b(Aa.obras).forEach(function (Eb) {
if (!d(Eb) || !c(Eb.id)) return;
if (Da && c(Eb.id) !== Da) return;
if (!Pa(Eb.id)) return;
Ra(c(Eb.id));
});
var Sa = ha(Aa, Ba), Ta, Ua;
for (Ta = 0; Ta < Sa.length; Ta++) {
var Va = Sa[Ta].fato, Wa = Sa[Ta].res;
var Xa = c(Va.obraId);
b(Va.avisos).forEach(Ia);
if (!Pa(Xa)) {
if (Wa.ok) for (Ua = 0; Ua < Wa.partes.length; Ua++) {
var Ya = Ja[c(Wa.partes[Ua].cc)];
if (Ya && !Ya.obraId) Ya.ocultoOutrasObras = true;
}
continue;
}
var Za = Va.t === "lanc" && (c(Va.tipo) || "despesa") === "despesa";
var _a = Va.t + ":" + c(Va.id);
var $a = {
t: Va.t, id: c(Va.id), k: Va.k, d: Va.d, obraId: Xa, tipo: c(Va.tipo) || "despesa",
valor: Va.cent, pago: !!Va.pago, dataPgto: c(Va.dataPgto),
rotulo: c((d(Va.reg) || {}).desc || (d(Va.reg) || {}).descricao || (d(Va.reg) || {}).numero),
via: c(Wa.via), motivo: Wa.ok ? "" : c(Wa.motivo),
regraId: c(Wa.regraId), regraNome: c(Wa.regraNome), fonte: c(Wa.fonte),
no: da(Va, Ba)
};
if (Wa.ok) {
if (Wa.partes.length === 1) $a.cc = c(Wa.partes[0].cc);
else $a.partes = Wa.partes.map(function (Eb) { return { cc: c(Eb.cc), c: Math.round(f(Eb.c)) }; });
} else $a.cc = "";
Ma[_a] = $a;
if (Za) {
var ab = Xa ? Ra(Xa) : Oa;
ab.totalVivo += Va.cent;
if (Wa.ok) {
for (Ua = 0; Ua < Wa.partes.length; Ua++) {
var bb = Ba.ccs[c(Wa.partes[Ua].cc)];
if (bb && !c(bb.obraId)) ab.emCentrosDaEmpresa += Wa.partes[Ua].c;
else if (Xa) ab.emCentrosDaObra += Wa.partes[Ua].c;
else ab.semCentro += Wa.partes[Ua].c;
}
} else ab.semCentro += Va.cent;
}
if (!Wa.ok) {
var cb = W(Va, Wa, Ba, Fa, Ea);
if (cb) Na.push(cb);
continue;
}
var db = {};
for (Ua = 0; Ua < Wa.partes.length; Ua++) {
var eb = Wa.partes[Ua], fb = c(eb.cc);
var gb = Ja[fb];
if (!gb) {
if (!Ba.ccs[fb]) continue;
gb = Ja[fb] = Qa(Ba.ccs[fb]);
}
if (!db[fb]) { gb.n++; db[fb] = 1; }
var hb = Math.round(f(eb.c));
if (Va.t === "pedido") gb.comprometido += hb;
else if (Va.t === "boletim") { if (Va.medido) gb.medido += hb; else gb.emAnalise += hb; }
else if (Za) {
gb.realizadoComp += hb;
if (ia(Va.reg, Ba)) gb.realizadoCaixa += hb;
var ib = c(Wa.via) || "vinculo";
if (gb.porVia[ib] === undefined) gb.porVia[ib] = 0;
gb.porVia[ib] += hb;
if (!gb.obraId) gb.porObra[Xa] = (gb.porObra[Xa] || 0) + hb;
} else {
if (c(Va.k) === "MED") { if (Va.pago) gb.recebido += hb; }
else gb.receitaOutras += hb;
}
}
}
X(Na);
var jb = {};
function kb(Eb) {
if (jb[Eb]) return jb[Eb];
var Fb = Ba.obras[Eb], Gb = null;
if (Fb && c(Fb.orcamentoId)) Gb = Ba.orcamento(c(Fb.orcamentoId));
jb[Eb] = { orc: Gb, familia: Ba.familiaDe(Eb), indice: Eb ? F(Eb, Ba) : null };
return jb[Eb];
}
var lb;
for (lb in Ja) if (Object.prototype.hasOwnProperty.call(Ja, lb)) {
var mb = Ja[lb], nb = Ba.ccs[lb];
if (nb && Ca && typeof Ca.orcadoDe === "function") {
var ob = Ca.orcadoDe(nb, kb(c(nb.obraId)));
mb.orcado = Math.round(f(ob.valor) * 100);
mb.orcadoFonte = c(ob.fonte) || "digitado";
b(ob.avisos).forEach(Ia);
} else if (nb) {
mb.orcado = k(nb.valorOrcado, Ba.reguas);
mb.orcadoFonte = "digitado";
}
mb.saldo = mb.orcado - mb.comprometido - mb.realizadoComp;
}
var pb;
for (pb in Ka) if (Object.prototype.hasOwnProperty.call(Ka, pb)) {
var qb = Ka[pb];
var rb = Ba.ccsCrus.filter(function (Eb) { return d(Eb) && c(Eb.obraId) === pb; });
var sb = qb.totalVivo - qb.emCentrosDaEmpresa;
rb.forEach(function (Eb) {
var Fb = Ba.normal[c(Eb.id)] || {};
if (c(Fb.apura) === "obra") qb.obraInteira[c(Eb.id)] = sb;
});
if (qb.modo === "legado-rateio" && Ca && typeof Ca.dividirCentavos === "function") {
var tb = rb.filter(function (Eb) { return c((Ba.normal[c(Eb.id)] || {}).apura) === "rateio"; });
tb.sort(function (Eb, Fb) { return c(Eb.id) < c(Fb.id) ? -1 : (c(Eb.id) > c(Fb.id) ? 1 : 0); });
if (tb.length) {
var ub = tb.map(function (Eb) { return Math.max(0, k(Eb.valorOrcado, Ba.reguas)); });
var vb = 0; ub.forEach(function (Eb) { vb += Eb; });
if (!(vb > 0)) ub = tb.map(function () { return 1; });
var wb = Ca.dividirCentavos(sb, ub);
if (wb.ok) tb.forEach(function (Eb, Fb) { La[c(Eb.id)] = wb.partes[Fb]; });
}
}
}
if (typeof CustoEtapa !== "undefined" && CustoEtapa && typeof CustoEtapa.totalVivo === "function") {
var xb = b(Aa.financeiro), yb;
for (yb in Ka) if (Object.prototype.hasOwnProperty.call(Ka, yb)) {
var zb = Math.round(f(CustoEtapa.totalVivo(xb, { obraId: yb, tipo: "despesa" }).valor) * 100);
if (zb !== Ka[yb].totalVivo) {
Ga.push({ tipo: "cc-total-diverge", obraId: yb, msg: "O gasto desta obra somado pelo agente (" + j(Ka[yb].totalVivo) +
") não bate com o do Financeiro (" + j(zb) + ") — os números por centro desta obra não foram conferidos." });
}
}
}
var Ab = 0, Bb = 0, Cb;
for (Cb in Ma) if (Object.prototype.hasOwnProperty.call(Ma, Cb)) {
var Db = Ma[Cb];
if (Db.t !== "lanc" || Db.tipo !== "despesa") continue;
Ab += Math.abs(Db.valor);
if (!Db.motivo) Bb += Math.abs(Db.valor);
}
return {
centros: Ja, obras: Ka, semObra: Oa, rateioLegado: La,
fila: Na, porFato: Ma,
cobertura: { pctApropriado: Ab > 0 ? (Bb / Ab * 100) : 100 },
avisos: Ga
};
}
function ka(za, Aa) {
var Ba = {}, Ca;
for (Ca in za) if (Object.prototype.hasOwnProperty.call(za, Ca)) Ba[Ca] = za[Ca];
for (Ca in Aa) if (Object.prototype.hasOwnProperty.call(Aa, Ca)) Ba[Ca] = Aa[Ca];
return Ba;
}
function la(za) {
if (!za || !za.ok) return "";
var Aa = b(za.partes);
if (Aa.length === 1) return c(Aa[0].cc);
var Ba = [], Ca;
for (Ca = 0; Ca < Aa.length; Ca++) Ba.push(c(Aa[Ca].cc));
Ba.sort();
return "rateio:" + Ba.join("+");
}
function ma(za, Aa) {
var Ba = d(za && za.reg) || {};
return !!(za && za.t === "lanc" && za.pago && !c(Ba.estornoDe) && !Aa[c(za.id)]);
}
function na(za, Aa, Ba) {
var Ca = d(za) || {}, Da = d(Ba) || {};
var Ea = E(Ca);
var Fa = E(ka(Ca, { regras: b(Aa) }));
var Ga = T(Ca, Ea), Ha;
var Ia = {}, Ja = false;
b(Da.regraIds).forEach(function (Ya) { if (c(Ya)) { Ia[c(Ya)] = 1; Ja = true; } });
var Ka = {};
b(Ca.financeiro).forEach(function (Ya) { if (d(Ya) && c(Ya.estornoDe)) Ka[c(Ya.estornoDe)] = 1; });
var La = V(Ea);
var Ma = {
n: 0, cent: 0, valor: 0,
boletins: { n: 0, cent: 0 },
grupos: [], lista: [],
paraFila: { n: 0, cent: 0 }, saiDaFila: { n: 0, cent: 0 },
decisoes: { n: 0, cent: 0 }, vinculo: { n: 0, cent: 0 },
pagos: { n: 0, valor: 0, maisRecente: "", lista: [] },
oculto: false, avisos: Ea.avisos
};
var Na = {}, Oa = {}, Pa = {};
for (Ha = 0; Ha < Ga.length; Ha++) {
var Qa = Ga[Ha];
var Ra = I(Qa, Ea, 0), Sa = I(Qa, Fa, 0);
Oa[Qa.t + ":" + Qa.id] = Ra; Pa[Qa.t + ":" + Qa.id] = Sa;
if (Ja && Sa.ok && (Sa.via === "pessoa" || Sa.via === "vinculo") && Qa.t !== "boletim") {
var Ta = D(Qa, Fa);
if (Ta.ok && Ia[c(Ta.regra.id)]) {
var Ua = Sa.via === "pessoa" ? Ma.decisoes : Ma.vinculo;
Ua.n++; Ua.cent += f(Qa.cent);
}
}
var Va = la(Ra), Wa = la(Sa);
if (_(Ra) === _(Sa) && Ra.ok === Sa.ok) continue;
if (La && c(Qa.obraId) && !La[c(Qa.obraId)]) Ma.oculto = true;
if (Qa.t === "boletim") { Ma.boletins.n++; Ma.boletins.cent += f(Qa.cent); }
else {
Ma.n++; Ma.cent += f(Qa.cent);
if (!Wa) { Ma.paraFila.n++; Ma.paraFila.cent += f(Qa.cent); }
if (!Va) { Ma.saiDaFila.n++; Ma.saiDaFila.cent += f(Qa.cent); }
}
var Xa = Va + ">" + Wa;
if (!Na[Xa]) { Na[Xa] = { de: Va, para: Wa, n: 0, cent: 0 }; Ma.grupos.push(Na[Xa]); }
Na[Xa].n++; if (Qa.t !== "boletim") Na[Xa].cent += f(Qa.cent);
Ma.lista.push({ t: Qa.t, id: Qa.id, obraId: c(Qa.obraId), data: Qa.data, tipo: Qa.tipo, cent: Qa.cent,
de: Va, para: Wa, pago: ma(Qa, Ka), desc: c((d(Qa.reg) || {}).desc || (d(Qa.reg) || {}).descricao || (d(Qa.reg) || {}).numero) });
}
Ma.valor = Ma.cent / 100;
Ma.grupos.sort(function (Ya, Za) { return (Za.cent - Ya.cent) || (Ya.de + ">" + Ya.para < Za.de + ">" + Za.para ? -1 : 1); });
X(Ma.lista);
Ma.pagos = Z(Ga.filter(function (Ya) { return ma(Ya, Ka); }),
function (Ya) { return Oa[Ya.t + ":" + Ya.id]; }, function (Ya) { return Pa[Ya.t + ":" + Ya.id]; }, Ca.reguas);
return Ma;
}
function oa(za, Aa) {
var Ba = d(za);
if (!Ba || !Aa) return false;
return Math.round(f(Ba.n)) === Aa.n && Math.round(f(Ba.cent)) === Math.round(Aa.cent) &&
Math.round(f(Ba.pagosN)) === Aa.pagos.n && Math.round(f(Ba.pagosValor) * 100) === Math.round(Aa.pagos.valor * 100) &&
Math.round(f(Ba.boletinsN)) === Aa.boletins.n;
}
function pa(za) {
return { n: za.n, cent: Math.round(za.cent), pagosN: za.pagos.n, pagosValor: za.pagos.valor, boletinsN: za.boletins.n };
}
function qa(za) {
var Aa = ka(d(za) || {}, { obraId: "" });
var Ba = E(Aa), Ca = T(Aa, Ba), Da = {}, Ea;
var Fa = V(Ba);
function Ga(Na) {
if (!Da[Na]) Da[Na] = { decidiu: { n: 0, cent: 0, oculto: false }, excecoes: { n: 0, cent: 0, lista: [] } };
return Da[Na];
}
b(Aa.regras).forEach(function (Na) { if (d(Na) && c(Na.id)) Ga(c(Na.id)); });
for (Ea = 0; Ea < Ca.length; Ea++) {
var Ha = Ca[Ea], Ia = I(Ha, Ba, 0);
var Ja = !Fa || !c(Ha.obraId) || !!Fa[c(Ha.obraId)];
if (Ia.ok && Ia.via === "regra" && Ia.regraId) {
var Ka = Ga(c(Ia.regraId));
Ka.decidiu.n++;
if (Ha.t !== "boletim") { if (Ja) Ka.decidiu.cent += f(Ha.cent); else Ka.decidiu.oculto = true; }
continue;
}
if (Ia.ok && Ia.via === "pessoa" && Ha.t !== "boletim") {
var La = D(Ha, Ba);
if (La.ok && Ja) {
var Ma = Ga(c(La.regra.id));
Ma.excecoes.n++; Ma.excecoes.cent += f(Ha.cent);
if (Ma.excecoes.lista.length < 50) {
Ma.excecoes.lista.push({ t: Ha.t, id: Ha.id, data: Ha.data, cent: Ha.cent, obraId: c(Ha.obraId), aprop: Ia.aprop,
desc: c((d(Ha.reg) || {}).desc || (d(Ha.reg) || {}).descricao || (d(Ha.reg) || {}).numero), cc: la(Ia) });
}
}
}
}
return Da;
}
var ra = { FOL: 1, PON: 1, FRT: 1, FSM: 1, RAP: 1, CARP: 1, FIN: 1 };
var sa = { FOL: "folha", PON: "ponto", FRT: "frota", FSM: "folha semanal", RAP: "gasto rápido", CARP: "carpintaria", FIN: "lançamento avulso" };
function ta(za) {
var Aa = [];
if (za.t === "lanc" && c(za.id)) Aa.push(o("FIN", za.id));
if (c(za.k) && c(za.k) !== "FIN" && c(za.k) !== "RAP" && c(za.k) !== "ESP" && c(za.d)) Aa.push(o(za.k, za.d));
return Aa;
}
function ua(za, Aa, Ba, Ca) {
var Da = g();
if (!Da || typeof Da._fnv1a32hex !== "function") return "";
return "ccr_c" + Da._fnv1a32hex(c(za) + "|" + c(Aa) + "|" + w(Ba) + "|" + c(Ca));
}
function va(za, Aa, Ba, Ca) {
var Da = d(Ca) || {};
var Ea = {};
b(Ba).forEach(function (Ra) {
if (!d(Ra)) return;
ta(Ra).forEach(function (Sa) { (Ea[Sa] = Ea[Sa] || []).push(Ra); });
});
var Fa = { n: 0, porMotivo: {} };
function Ga(Ra, Sa) { Fa.n++; (Fa.porMotivo[Ra] = Fa.porMotivo[Ra] || []).push(Sa); }
var Ha = {}, Ia = [];
b(za).forEach(function (Ra) {
if (!d(Ra) || !c(Ra.id)) return;
var Sa = p(Ra.id);
if (!Sa) { Ga("decisao-invalida", c(Ra.id)); return; }
if (b(Ra.pt).length || !c(Ra.cc)) { Ga("partes", c(Ra.id)); return; }
var Ta = Ea[c(Ra.id)] || [];
if (!Ta.length) { Ga("sem-fato", c(Ra.id)); return; }
var Ua = Ta[0], Va = c(Ua.k) || "FIN";
if (!ra[Va]) { Ga("vinculo", c(Ra.id)); return; }
var Wa = false, Xa;
for (Xa = 1; Xa < Ta.length; Xa++) {
if (c(Ta[Xa].k) !== Va || c(Ta[Xa].cat) !== c(Ua.cat) || c(Ta[Xa].obraId) !== c(Ua.obraId) ||
c(Ta[Xa].tipo) !== c(Ua.tipo) || c(Ta[Xa].frota) !== c(Ua.frota)) Wa = true;
}
if (Wa) { Ga("misturado", c(Ra.id)); return; }
if ((Va === "FIN" || Va === "RAP") && c((d(Ua.reg) || {}).etapaId)) { Ga("fin-com-etapa", c(Ra.id)); return; }
var Ya = { o: Va };
if (c(Ua.cat)) Ya.cat = c(Ua.cat);
if (Va === "FRT" && c(Ua.frota)) Ya.frota = c(Ua.frota);
var Za = c(Ua.obraId) + "|" + (c(Ua.tipo) || "despesa") + "|" + w(Ya);
var _a = Za + ">" + c(Ra.cc);
if (!Ha[_a]) {
Ha[_a] = { cond: Za, obraId: c(Ua.obraId), tipo: c(Ua.tipo) || "despesa", quando: Ya, cc: c(Ra.cc),
decisaoIds: [], fatos: [], n: 0, cent: 0, desde: "" };
Ia.push(_a);
}
var $a = Ha[_a];
$a.decisaoIds.push(c(Ra.id));
Ta.forEach(function (ab) {
$a.fatos.push(ab.t + ":" + ab.id);
if (ab.t !== "boletim") $a.cent += f(ab.cent);
var bb = c(ab.data).slice(0, 10);
if (bb && (!$a.desde || bb < $a.desde)) $a.desde = bb;
});
$a.n = $a.decisaoIds.length;
});
var Ja = {};
Ia.forEach(function (Ra) {
var Sa = Ha[Ra];
if (Sa.n < 2) { Sa.decisaoIds.forEach(function (Ua) { Ga("sozinha", Ua); }); return; }
var Ta = Ja[Sa.cond];
if (!Ta || Sa.n > Ta.n || (Sa.n === Ta.n && (Sa.cent > Ta.cent || (Sa.cent === Ta.cent && Sa.cc < Ta.cc)))) {
if (Ta) Ta.decisaoIds.forEach(function (Ua) { Ga("outro-destino", Ua); });
Ja[Sa.cond] = Sa;
} else Sa.decisaoIds.forEach(function (Ua) { Ga("outro-destino", Ua); });
});
var Ka = [], La;
for (La in Ja) if (Object.prototype.hasOwnProperty.call(Ja, La)) {
var Ma = Ja[La];
var Na = Ma.desde || c(Da.hoje).slice(0, 10);
var Oa = sa[c(Ma.quando.o)] || c(Ma.quando.o);
var Pa = ("Decisões repetidas: " + Oa + (Ma.quando.cat ? " (" + c(Ma.quando.cat) + ")" : "") + (Ma.quando.frota ? " do veículo" : "") +
" → " + (typeof Da.nomeCentro === "function" ? c(Da.nomeCentro(Ma.cc)) : Ma.cc)).slice(0, 80);
var Qa = { id: ua(Ma.obraId, Ma.tipo, Ma.quando, Na), obraId: Ma.obraId, nome: Pa, tipo: Ma.tipo,
quando: Ma.quando, entao: { t: "cc", cc: Ma.cc }, desde: Na, ate: null, ativa: 1, ant: "", subst: "",
por: c(Da.por).slice(0, 40) };
Ka.push({ id: Qa.id, regra: Qa, decisaoIds: Ma.decisaoIds.slice(0).sort(), fatos: Ma.fatos, n: Ma.n, cent: Ma.cent });
}
Ka.sort(function (Ra, Sa) { return (Sa.n - Ra.n) || (Ra.id < Sa.id ? -1 : 1); });
return { grupos: Ka, fora: Fa, avisos: g() ? [] : [{ tipo: "cc-sem-cadastro", msg: "Sem o cadastro de centros (js/centrocusto.js) não há id determinístico — nada é compactado." }] };
}
function wa(za, Aa) {
var Ba = d(za) || {};
var Ca = E(Ba), Da = T(Ba, Ca);
var Ea = [], Fa = [], Ga = {}, Ha = {};
b(Aa).forEach(function (Oa) {
var Pa = c(Oa);
if (!Pa || Ha[Pa]) return;
Ha[Pa] = [];
if (!Ca.aprop[Pa]) { Fa.push(Pa); Ga[Pa] = "ja-apagada"; return; }
Ea.push(Pa);
});
Da.forEach(function (Oa) { ta(Oa).forEach(function (Pa) { if (Ha[Pa]) Ha[Pa].push(Oa); }); });
Ea = Ea.filter(function (Oa) {
if (Ha[Oa].length) return true;
Fa.push(Oa); Ga[Oa] = "sem-fato"; return false;
});
var Ia;
for (Ia = 0; Ia < 8 && Ea.length; Ia++) {
var Ja = {};
Ea.forEach(function (Oa) { Ja[Oa] = 1; });
var Ka = E(ka(Ba, { decisoes: b(Ba.decisoes).filter(function (Oa) { return !(d(Oa) && Ja[c(Oa.id)]); }) }));
var La = {}, Ma = false;
Ea.forEach(function (Oa) {
Ha[Oa].forEach(function (Pa) {
var Qa = I(Pa, Ca, 0), Ra = I(Pa, Ka, 0);
if (!Qa.ok || !Ra.ok || _(Qa) !== _(Ra)) { La[Oa] = 1; Ma = true; }
});
});
if (Ma) {
Ea = Ea.filter(function (Oa) {
if (!La[Oa]) return true;
Fa.push(Oa); Ga[Oa] = "resultado-muda"; return false;
});
continue;
}
var Na = false;
Da.forEach(function (Oa) {
if (Na) return;
var Pa = I(Oa, Ca, 0), Qa = I(Oa, Ka, 0);
if (_(Pa) !== _(Qa) || Pa.ok !== Qa.ok) Na = true;
});
if (Na) {
Ea.forEach(function (Oa) { Fa.push(Oa); Ga[Oa] = "outro-fato-muda"; });
Ea = [];
}
break;
}
return { conferidas: Ea.sort(), naoConferem: Fa.sort(), motivo: Ga };
}
function xa(za, Aa) {
var Ba = d(za) || {}, Ca = d(Aa) || {};
var Da = E(Ba), Ea = T(Ba, Da);
var Fa = va(Ba.decisoes, Ba.regras, Ea, Ca);
var Ga = [];
Fa.grupos.forEach(function (Ha) {
var Ia = false, Ja = [];
b(Ba.regras).forEach(function (Na) {
if (d(Na) && c(Na.id) === Ha.id) { Ia = true; Ja.push(Na); } else Ja.push(Na);
});
if (!Ia) Ja.push(Ha.regra);
var Ka = Ia ? { ok: true } : B(Ha.regra, { ccs: Ba.ccs, regras: Ba.regras, restrito: !!Ca.restrito });
var La = na(Ba, Ja, { regraIds: [Ha.id] });
var Ma = wa(ka(Ba, { regras: Ja }), Ha.decisaoIds);
Ga.push({ id: Ha.id, regra: Ha.regra, jaGravada: Ia, decisaoIds: Ha.decisaoIds, n: Ha.n, cent: Ha.cent,
valida: !!Ka.ok, recusa: Ka.ok ? "" : Ka.msg, previa: La, previsao: { conferidas: Ma.conferidas.length, naoConferem: Ma.naoConferem.length } });
});
return { grupos: Ga, fora: Fa.fora, avisos: Fa.avisos };
}
var ya = {
MOTIVOS: l,
FORA_DA_FILA: m,
montarIndice: E,
resolver: I,
fatos: T,
fatoDoLanc: P,
fila: Y,
consolidar: ja,
partesPorNo: ga,
resolverFatos: ha,
fatoDoPedido: Q,
pagosAfetados: Z,
sugerir: $,
assinaturaPartes: _,
textoMotivo: n,
chaveDa: o,
chaveDe: p,
origemDe: r,
validarDestino: s,
validarRegra: B,
regraPara: D,
quandoCanonico: w,
especificidade: x,
regraLegivel: z,
regraAtiva: y,
vigenciaSobrepoe: A,
previaRegra: na,
previaConfere: oa,
previaAssinatura: pa,
estatisticasRegras: qa,
compactar: va,
conferirCompactacao: wa,
planoCompactacao: xa,
idCompactada: ua,
destinoDe: la,
_partesDe: t,
_cent: k
};
a.CCAgente = ya;
if (typeof module !== "undefined" && module.exports) module.exports = ya;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
