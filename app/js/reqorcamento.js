/*RA:e53ed200e3bd40cde7687561a89e58cb:91b24e67ed23396983c65c029b8bcb8a*/
(function (a) {
"use strict";
function b(U) {
if (typeof Util !== "undefined" && Util && Util.num) return Util.num(U);
if (typeof U === "number") return isFinite(U) ? U : 0;
var V = parseFloat(String(U == null ? "" : U));
return isFinite(V) ? V : 0;
}
function c(U) { return U == null ? "" : String(U).trim(); }
function d(U) { return Array.isArray(U) ? U : []; }
function e(U) { return (U && typeof U === "object" && !Array.isArray(U)) ? U : null; }
function f(U) { var V = Number(U) || 0; return Math.round((V + (V >= 0 ? 1e-9 : -1e-9)) * 10000) / 10000; }
function g(U) { var V = Number(U) || 0; return Math.round((V + (V >= 0 ? 1e-9 : -1e-9)) * 100) / 100; }
var h = 0.00005;
var i = 6;
function j(U) {
U = String(U == null ? "" : U);
try { U = U.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (V) {}
return U;
}
function k(U) { return j(U).toLowerCase().replace(/\s+/g, " ").trim(); }
var l = / COM ENCARGOS COMPLEMENTARES| COM ENCARGOS SOCIAIS|\(HORISTA\)|\(MENSALISTA\)/;
function m(U) {
U = U || {};
var V = k(U.tipoInsumo);
if (V) {
if (/mao/.test(V)) return "MO";
if (/equip/.test(V)) return "EQ";
if (/mater/.test(V)) return "MAT";
}
var W = k(U.categoria).replace(/\s+/g, "");
if (W === "mo" || /mao|m\.o|encargo/.test(W)) return "MO";
if (W === "eq" || /equip/.test(W)) return "EQ";
if (l.test(j(U.descricao).toUpperCase())) return "MO";
return "MAT";
}
function n(U) {
U = U || {};
var V = k(U.tipo || U.tipoItem);
if (V === "composicao") return true;
return /composicao/.test(k(U.categoria));
}
function o(U) {
if (!U) return false;
return /insumo/.test(k(U.tipoItem || U.tipo));
}
function p(U) {
var V = j(U).toUpperCase().replace(/\s+/g, "");
if (!V || V === "SINAPI" || V === "SINAPI_DES" || V === "SINAPI-DES" || V === "ISD" || V === "CSD") return "SINAPI";
if (V === "PROPRIA" || V === "PROPRIO") return "PROPRIA";
return V;
}
function q(U) {
U = U || {};
var V = c(U.codigo);
if (V) return p(U.fonte) + ":" + V;
return "d:" + k(U.descricao) + "|" + k(U.unidade);
}
function r(U) {
if (!U) return "";
if (c(U.chave)) return c(U.chave);
return q({ codigo: U.insumoCodigo, fonte: U.insumoFonte, descricao: U.insumoDescricao, unidade: U.insumoUnidade });
}
function s(U) {
if (!U) return null;
if (typeof U === "string" || typeof U === "number") {
var V = c(U);
return V ? { id: V, nome: "" } : null;
}
var W = e(U); if (!W) return null;
var X = c(W.id || W.fornecedorId), Y = c(W.nome || W.fornecedorNome);
if (!X && !Y) return null;
return { id: X, nome: Y };
}
function t(U, V) {
var W = {}, X = [];
var Y = c(U && U.id);
if (!Y) return { ids: W, lista: X };
var Z = {};
function _(ba, ca) {
if (!ba || !ca || ba === ca) return;
(Z[ba] = Z[ba] || []).push(ca);
(Z[ca] = Z[ca] || []).push(ba);
}
d(V).concat([U]).forEach(function (ba) { if (ba && ba.id) _(c(ba.id), c(ba.revisaoDe)); });
var $ = [Y]; W[Y] = 1;
while ($.length) {
var aa = $.shift(); X.push(aa);
d(Z[aa]).forEach(function (ba) { if (!W[ba]) { W[ba] = 1; $.push(ba); } });
}
return { ids: W, lista: X };
}
function u(U, V, W) {
W = W || {}; V = V || {};
var X = typeof V.composicao === "function" ? V.composicao : function () { return null; };
var Y = typeof V.insumo === "function" ? V.insumo : function () { return null; };
var Z = typeof V.motivoSem === "function" ? V.motivoSem : function () { return ""; };
var _ = {}, $ = [], aa = [], ba = { n: 0, valor: 0 }, ca = 0;
function da(ha, ia, ja, ka) {
var la = m(ia);
var ma = q(ia);
var na = ha.etapaId + "|" + ma;
var oa = _[na];
var pa = b(ia.custoUnitario);
var qa = s(ia.fornecedorRef) || s(ka && ka.fornecedorRef);
var ra = c(ia.grupo) || c(ka && ka.grupo);
if (!oa) {
oa = _[na] = {
k: na, chave: ma, etapaId: ha.etapaId, etapaNome: ha.etapaNome, etapaNumero: ha.etapaNumero,
etapaOpcional: ha.opcional, insumoCodigo: c(ia.codigo), insumoFonte: p(ia.fonte),
descricao: c(ia.descricao) || c(ka && ka.descricao), unidade: c(ia.unidade) || c(ka && ka.unidade) || "un",
categoria: la, grupo: ra, fornecedorRef: qa, precoRef: pa > 0 ? pa : 0,
quantidade: 0, valor: 0, itemIds: [], precoDivergente: false, fornecedorDivergente: false
};
$.push(na);
} else {
if (pa > 0) {
if (!(oa.precoRef > 0)) oa.precoRef = pa;
else if (Math.abs(oa.precoRef - pa) > 0.005) oa.precoDivergente = true;
}
if (qa) {
if (!oa.fornecedorRef) oa.fornecedorRef = qa;
else if ((oa.fornecedorRef.id || oa.fornecedorRef.nome) !== (qa.id || qa.nome)) oa.fornecedorDivergente = true;
}
if (!oa.grupo && ra) oa.grupo = ra;
}
oa.quantidade += ja;
oa.valor += ja * pa;
if (ha.itemId && oa.itemIds.indexOf(ha.itemId) < 0) oa.itemIds.push(ha.itemId);
}
function ea(ha, ia, ja, ka, la, ma, na, oa) {
aa.push({
etapaId: ha.etapaId, etapaNome: ha.etapaNome, etapaNumero: ha.etapaNumero, itemId: ha.itemId || "",
codigo: c(ia), descricao: c(ja), unidade: c(ka), quantidade: f(la), valor: g(ma),
motivo: na, nivel: oa || "item"
});
}
function fa(ha, ia, ja, ka, la, ma) {
d(ha).forEach(function (na) {
if (!na) return;
var oa = c(na.codigo);
var pa = (ma && oa && ma[oa] != null && ma[oa] !== "") ? b(ma[oa]) : b(na.coeficiente);
var qa = ia * pa;
if (!(qa > 0)) return;
var ra = m(na);
var sa = function (ya) { return !!ya && (/ENCARGOS (COMPLEMENTARES|SOCIAIS)|\(HORISTA\)|\(MENSALISTA\)/.test(j(ya.descricao).toUpperCase()) || /^(h|hora|mes|chp|chi)$/.test(k(ya.unidade))); };
var ta = !n(na) || sa(na) || (ra === "MO" && !!oa && sa(X(oa, na.fonte, false)));
if (ra === "MO" && ta) { ba.n++; ba.valor += qa * b(na.custoUnitario); return; }
if (n(na) && ra !== "EQ") {
var ua = la[p(na.fonte) + ":" + oa];
var va = (oa && ka < i && !ua) ? X(oa, na.fonte, false) : null;
if (va && d(va.insumos).length) {
var wa = {}; for (var xa in la) if (Object.prototype.hasOwnProperty.call(la, xa)) wa[xa] = 1;
wa[p(na.fonte) + ":" + oa] = 1;
fa(va.insumos, qa, ja, ka + 1, wa, null);
return;
}
if (ra === "MO") { ba.n++; ba.valor += qa * b(na.custoUnitario); return; }
ea(ja, oa, na.descricao, na.unidade, qa, qa * b(na.custoUnitario),
ua ? "subcomposição que se repete dentro dela mesma — não abri para não entrar em ciclo"
: (ka >= i ? "subcomposição com níveis demais — não abri"
: (Z(oa, na.fonte) || "subcomposição sem detalhamento na base carregada")), "insumo");
return;
}
da(ja, na, qa, oa ? Y(oa, na.fonte) : null);
});
}
d(U && U.etapas).forEach(function (ha, ia) {
if (!ha) return;
d(ha.itens).forEach(function (ja) {
if (!ja) return;
ca++;
var ka = { etapaId: c(ha.id), etapaNome: c(ha.nome), etapaNumero: String(ia + 1), opcional: !!ha.opcional, itemId: c(ja.id) };
var la = b(ja.quantidade), ma = c(ja.codigo), na = c(ja.baseFonte);
var oa = b(ja.custoUnitario);
if (!(la > 0)) { ea(ka, ma, ja.descricao, ja.unidade, 0, 0, "quantidade zerada ou ainda não levantada"); return; }
if (c(ja.modoCusto) === "mo") { ea(ka, ma, ja.descricao, ja.unidade, la, la * oa, "item só de mão de obra — o material é fornecido pelo cliente"); return; }
if (!ma) { ea(ka, ma, ja.descricao, ja.unidade, la, la * oa, "item digitado à mão, sem composição"); return; }
var pa = X(ma, na, true);
if (pa && d(pa.insumos).length) {
var qa = {}; qa[p(na) + ":" + ma] = 1;
fa(pa.insumos, la, ka, 0, qa, e(ja.coeficientes));
return;
}
if (pa) { ea(ka, ma, ja.descricao, ja.unidade, la, la * oa, "composição sem insumos"); return; }
var ra = Y(ma, na);
if (o(ra)) {
var sa = { codigo: ma, descricao: c(ja.descricao) || c(ra.descricao), unidade: c(ja.unidade) || c(ra.unidade),
custoUnitario: oa > 0 ? oa : b(ra.custoUnitario), categoria: ra.categoria, tipoInsumo: ra.tipoInsumo,
fonte: na, fornecedorRef: ra.fornecedorRef, grupo: ra.grupo };
if (m(sa) === "MO") { ba.n++; ba.valor += la * b(sa.custoUnitario); return; }
da(ka, sa, la, ra);
return;
}
ea(ka, ma, ja.descricao, ja.unidade, la, la * oa, Z(ma, na) || "sem composição na base carregada");
});
});
var ga = $.map(function (ha) {
var ia = _[ha];
ia.quantidade = f(ia.quantidade);
ia.valor = g(ia.valor);
return ia;
});
return { linhas: ga, naoDetalhado: aa, maoDeObra: { n: ba.n, valor: g(ba.valor) }, nItens: ca };
}
var v = { cancelado: 1, rejeitado: 1 };
function w(U) { return !!U && !v[c(U.status)]; }
function x(U, V) {
var W = c(U);
if (!W) return [];
return d(V).filter(function (X) { return w(X) && c(X.requisicaoId) === W; });
}
function y(U, V) {
var W = c(U && U.status);
if (W === "cancelada" || W === "rejeitada") return V ? "comprado" : null;
if (W === "comprada" || V) return "comprado";
if (W === "cotando") return "cotando";
return "requisitado";
}
function z(U, V) {
var W = e(U && U.origemOrc);
if (!W || !c(W.orcamentoId)) return null;
if (V && !V[c(W.orcamentoId)]) return null;
var X = d(U.itens).filter(function (_) { return !!_; });
if (!X.length) return null;
if (X.some(function (_) { return !!e(_.origemOrc); })) return null;
var Y = /^etapa:(.+)$/.exec(c(W.chave));
var Z = X.filter(function (_) { return !!c(_.codigo); }).length;
return { modo: c(W.modo), porEtapa: !!Y, etapaId: Y ? Y[1] : "", itens: X.length, semCodigo: X.length - Z };
}
function A(U, V, W) {
W = W || {};
var X = {}, Y = {}, Z = [];
d(U).forEach(function (ja) { if (ja && ja.id) X[c(ja.id)] = 1; });
d(V).forEach(function (ja) {
if (!w(ja)) return;
var ka = c(ja.requisicaoId);
if (ka && X[ka]) (Y[ka] = Y[ka] || []).push(ja);
else Z.push(ja);
});
var _ = {}, $ = {}, aa = [], ba = [];
function ca(ja, ka, la, ma) {
var na = null;
ja.forEach(function (oa) { if (oa.id === ka.id) na = oa; });
if (!na) { na = { id: ka.id, numero: ka.numero, status: ka.status, estado: la, quantidade: 0, via: ka.via }; if (ka.precaucao) na.precaucao = true; ja.push(na); }
na.quantidade += ma;
}
function da(ja, ka, la, ma, na) {
if (!(la > 0)) return;
var oa = ja + "|" + ka;
var pa = _[oa] = _[oa] || { etapaId: ja, chave: ka, total: 0, requisitado: 0, cotando: 0, comprado: 0, docs: [] };
pa.total += la; pa[ma] += la;
ca(pa.docs, na, ma, la);
}
function ea(ja, ka, la, ma) {
if (!(ma > 0)) return;
var na = ka + "|" + la;
var oa = ja[na] = ja[na] || { etapaId: ka, chave: la, q: 0 };
oa.q += ma;
}
function fa(ja, ka) {
var la = 0;
d(ja).forEach(function (ma) {
var na = e(ma && ma.origemOrc);
if (!na || !W[c(na.orcamentoId)]) return;
la++;
var oa = b(ma.quantidade);
var pa = r(na);
var qa = d(na.partes).filter(function (ta) { return ta && c(ta.etapaId) && b(ta.quantidade) > 0; });
if (qa.length) {
var ra = 0; qa.forEach(function (ta) { ra += b(ta.quantidade); });
var sa = ra > 0 ? oa / ra : 0;
qa.forEach(function (ta) { ea(ka, c(ta.etapaId), pa, b(ta.quantidade) * sa); });
} else {
ea(ka, c(na.etapaId), pa, oa);
}
});
return la;
}
function ga(ja, ka, la) {
Object.keys(ja).forEach(function (ma) { da(ja[ma].etapaId, ja[ma].chave, ja[ma].q, ka, la); });
}
function ha(ja, ka, la) {
Object.keys(ja).forEach(function (ma) {
var na = ja[ma]; if (!(na > 0)) return;
var oa = $[ma] = $[ma] || { total: 0, requisitado: 0, cotando: 0, comprado: 0, docs: [] };
oa.total += na; oa[ka] += na;
ca(oa.docs, { id: la.id, numero: la.numero, status: la.status, via: la.via, precaucao: true }, ka, na);
});
}
d(U).forEach(function (ja) {
if (!ja || !ja.id) return;
var ka = c(ja.id);
var la = Y[ka] || [];
var ma = y(ja, la.length > 0);
var na = { id: ka, numero: c(ja.numero), status: c(ja.status), via: "requisicao" };
var oa = {}, pa = {};
var qa = fa(ja.itens, oa);
var ra = qa ? null : z(ja, W);
if (ra) {
d(ja.itens).forEach(function (ya) {
if (!ya || !c(ya.codigo)) return;
var za = q({ codigo: ya.codigo, fonte: ya.fonte });
if (ra.porEtapa) ea(oa, ra.etapaId, za, b(ya.quantidade));
else pa[za] = (pa[za] || 0) + b(ya.quantidade);
});
ba.push({ id: ka, numero: na.numero, status: na.status, modo: ra.modo, porEtapa: ra.porEtapa,
etapaId: ra.etapaId, itens: ra.itens, semCodigo: ra.semCodigo, conta: !!ma });
}
if (!ma) {
if (qa || ra) aa.push({ id: na.id, numero: na.numero, status: na.status, itens: qa || ra.itens });
return;
}
if (!la.length) { ga(oa, ma, na); ha(pa, ma, na); return; }
var sa = {}, ta = 0;
la.forEach(function (ya) { ta += fa(ya.itens, sa); });
if (!ta) {
ga(oa, "comprado", na); ha(pa, "comprado", na);
return;
}
var ua = y(ja, false) || "requisitado";
var va = {}, wa = {};
Object.keys(oa).forEach(function (ya) { va[ya] = 1; });
Object.keys(sa).forEach(function (ya) { va[ya] = 1; });
Object.keys(va).forEach(function (ya) {
var za = sa[ya] || oa[ya];
var Aa = sa[ya] ? sa[ya].q : 0, Ba = oa[ya] ? oa[ya].q : 0;
da(za.etapaId, za.chave, Aa, "comprado", na);
if (Ba > Aa) da(za.etapaId, za.chave, Ba - Aa, ua, na);
wa[za.chave] = (wa[za.chave] || 0) + Aa;
});
var xa = {};
Object.keys(pa).forEach(function (ya) { var za = pa[ya] - (wa[ya] || 0); if (za > h) xa[ya] = za; });
ha(xa, ua, na);
});
Z.forEach(function (ja) {
var ka = { id: c(ja.id), numero: c(ja.numero), status: c(ja.status), via: "pedido" };
var la = {};
fa(ja.itens, la);
ga(la, "comprado", ka);
});
function ia(ja) {
ja.total = f(ja.total); ja.requisitado = f(ja.requisitado); ja.cotando = f(ja.cotando); ja.comprado = f(ja.comprado);
ja.docs.forEach(function (ka) { ka.quantidade = f(ka.quantidade); });
}
Object.keys(_).forEach(function (ja) { ia(_[ja]); });
Object.keys($).forEach(function (ja) { ia($[ja]); });
return { porChave: _, travas: $, liberadas: aa, semCarimbo: ba };
}
var B = { aberta: "aberta", aprovada: "aprovada", cotando: "em cotação", comprada: "comprada",
cancelada: "cancelada", rejeitada: "rejeitada" };
function C(U) {
var V = U.via === "pedido" ? "pedido " + (U.status || "") : (B[U.status] || U.status || "");
return (U.numero || "(sem número)") + " (" + V + (U.estado === "comprado" && U.via !== "pedido" && U.status !== "comprada" ? ", com pedido" : "") +
(U.precaucao ? ", sem carimbo — contada por precaução" : "") + ")";
}
function D(U, V) {
var W = (V && V.porChave) || {};
var X = (V && V.travas) || {};
var Y = {};
var Z = d(U && U.linhas).map(function ($) {
var aa = W[$.k] || { total: 0, requisitado: 0, cotando: 0, comprado: 0, docs: [] };
Y[$.k] = 1;
var ba = { total: aa.total, requisitado: aa.requisitado, cotando: aa.cotando, comprado: aa.comprado, docs: aa.docs.slice() };
var ca = X[$.chave], da = 0;
if (ca && ca.total > h) {
da = f(Math.max(0, Math.min(ca.total, $.quantidade - ba.total)));
if (da > h) {
var ea = ca.comprado > h ? "comprado" : (ca.cotando > h ? "cotando" : "requisitado");
ba.total += da; ba[ea] += da;
ca.docs.forEach(function (na) { if (!ba.docs.some(function (oa) { return oa.id === na.id; })) ba.docs.push(na); });
} else da = 0;
}
var fa = f(ba.total), ga = f($.quantidade - fa);
var ha;
if (fa <= h) ha = "livre";
else if (ga > h) ha = "parcial";
else if (ga < -h) ha = "excedente";
else if (ba.comprado >= fa - h) ha = "comprado";
else if (ba.comprado > h) ha = "compradoParte";
else if (ba.cotando > h) ha = "cotando";
else ha = "requisitado";
var ia = ga > h ? ga : 0;
var ja = "";
if (!ia) {
var ka = ba.docs.map(C).join(", ");
if (ha === "excedente") ja = "Requisitado " + E(-ga) + " acima do orçado" + (ka ? " — " + ka : "");
else if (ha === "comprado") ja = "Já comprado — " + ka;
else if (ha === "compradoParte") ja = "Parte comprada (" + E(ba.comprado) + " de " + E(fa) + ") — " + ka;
else if (ha === "cotando") ja = "Em cotação — " + ka;
else ja = "Já requisitado — " + ka;
}
var la = {};
for (var ma in $) if (Object.prototype.hasOwnProperty.call($, ma)) la[ma] = $[ma];
la.orcado = $.quantidade; la.jaRequisitado = fa; la.comprado = f(ba.comprado); la.cotando = f(ba.cotando);
la.requisitado = f(ba.requisitado); la.saldo = ga; la.gerar = f(ia); la.estado = ha;
la.bloqueado = !ia; la.motivo = ja; la.docs = ba.docs; la.precaucao = da; la.orfaoMesmoInsumo = 0;
return la;
});
var _ = [];
Object.keys(W).forEach(function ($) {
if (Y[$]) return;
var aa = W[$];
var ba = [];
Z.forEach(function (ca) {
if (ca.chave !== aa.chave) return;
ca.orfaoMesmoInsumo = f(ca.orfaoMesmoInsumo + aa.total);
if (ca.gerar > 0) ba.push({ etapaId: ca.etapaId, etapaNome: ca.etapaNome, etapaNumero: ca.etapaNumero, insumoCodigo: ca.insumoCodigo, descricao: ca.descricao, gerar: ca.gerar });
});
_.push({ k: $, etapaId: aa.etapaId, chave: aa.chave, quantidade: aa.total, docs: aa.docs.slice(), reofertas: ba });
});
return { linhas: Z, orfaos: _ };
}
function E(U) {
var V = String(f(U));
return V.replace(".", ",");
}
var F = { etapa: "por etapa", tipo: "por tipo", tudo: "tudo de uma vez" };
function G(U) {
if (U.fornecedorRef) {
var V = U.fornecedorRef;
return { chave: "forn:" + (V.id ? V.id : "nome:" + k(V.nome)), rotulo: "Fornecedor de referência: " + (V.nome || V.id) };
}
if (c(U.grupo)) return { chave: "grupo:" + k(U.grupo), rotulo: "Grupo: " + c(U.grupo) };
return U.categoria === "EQ" ? { chave: "cat:EQ", rotulo: "Equipamentos" } : { chave: "cat:MAT", rotulo: "Materiais" };
}
function H(U, V) {
V = V || {};
var W = F[V.modo] ? V.modo : "etapa";
var X = V.categorias || { MAT: true, EQ: true };
var Y = !!V.incluirOpcionais;
var Z = [], _ = {}, $ = { categoria: 0, opcional: 0, categoriaComSaldo: 0, opcionalComSaldo: 0 };
d(U).forEach(function (aa) {
if (!X[aa.categoria]) { $.categoria++; if (aa.gerar > 0) $.categoriaComSaldo++; return; }
if (aa.etapaOpcional && !Y) { $.opcional++; if (aa.gerar > 0) $.opcionalComSaldo++; return; }
var ba;
if (W === "etapa") ba = { chave: "etapa:" + aa.etapaId, rotulo: aa.etapaNumero + " " + (aa.etapaNome || "Etapa"), etapaId: aa.etapaId };
else if (W === "tipo") ba = G(aa);
else ba = { chave: "tudo", rotulo: "Todo o escopo" };
var ca = _[ba.chave];
if (!ca) { ca = _[ba.chave] = { chave: ba.chave, rotulo: ba.rotulo, etapaId: ba.etapaId || "", linhas: [], porIns: {} }; Z.push(ca); }
if (W === "etapa") { ca.linhas.push(I([aa])); return; }
var da = ca.porIns[aa.chave];
if (!da) { da = ca.porIns[aa.chave] = []; ca.linhas.push(da); }
da.push(aa);
});
Z.forEach(function (aa) {
aa.linhas = aa.linhas.map(function (fa) { return Array.isArray(fa) ? I(fa) : fa; });
delete aa.porIns;
var ba = 0, ca = 0, da = 0, ea = 0;
aa.linhas.forEach(function (fa) {
if (fa.gerar > 0) { ba++; ca += fa.gerar * fa.precoRef; if (!(fa.precoRef > 0)) ea++; } else da++;
});
aa.nGeraveis = ba; aa.nBloqueadas = da; aa.valorGerar = g(ca); aa.nSemPreco = ea; aa.selecionavel = ba > 0;
});
return { modo: W, grupos: Z, foraFiltro: $ };
}
function I(U) {
var V = U[0], W = {};
for (var X in V) if (Object.prototype.hasOwnProperty.call(V, X)) W[X] = V[X];
if (U.length === 1) { W.partes = [V]; return W; }
var Y = 0, Z = 0, _ = 0, $ = 0, aa = 0, ba = 0, ca = 0, da = 0, ea = [], fa = [];
var ga = {}, ha = true;
U.forEach(function (ia) {
Y += ia.orcado; Z += ia.jaRequisitado; _ += ia.gerar; $ += ia.comprado; aa += ia.cotando; ba += ia.requisitado;
ca += ia.valor; da += (ia.precaucao || 0); ga[ia.estado] = 1;
if (ia.estado !== "comprado") ha = false;
ia.docs.forEach(function (ja) { if (!ea.some(function (ka) { return ka.id === ja.id; })) ea.push(ja); });
ia.itemIds.forEach(function (ja) { if (fa.indexOf(ja) < 0) fa.push(ja); });
if (ia.precoDivergente || (ia.precoRef > 0 && W.precoRef > 0 && Math.abs(ia.precoRef - W.precoRef) > 0.005)) W.precoDivergente = true;
if (!(W.precoRef > 0) && ia.precoRef > 0) W.precoRef = ia.precoRef;
if (!W.fornecedorRef && ia.fornecedorRef) W.fornecedorRef = ia.fornecedorRef;
});
W.etapaId = ""; W.etapaNome = U.length + " etapas"; W.etapaNumero = "";
W.orcado = f(Y); W.jaRequisitado = f(Z); W.gerar = f(_); W.saldo = f(Y - Z);
W.comprado = f($); W.cotando = f(aa); W.requisitado = f(ba); W.valor = g(ca); W.precaucao = f(da);
W.docs = ea; W.itemIds = fa; W.partes = U;
W.bloqueado = !(W.gerar > 0);
if (W.bloqueado) {
W.estado = ha ? "comprado" : ((ga.comprado || ga.compradoParte) ? "compradoParte" :
(ga.cotando ? "cotando" : (ga.excedente ? "excedente" : "requisitado")));
W.motivo = U.map(function (ia) { return ia.etapaNumero + " " + ia.etapaNome + ": " + ia.motivo; }).join(" · ");
} else {
W.estado = Z > h ? "parcial" : "livre";
W.motivo = "";
}
return W;
}
function J(U, V) {
U = U || {}; V = V || {};
var W = U.orcamento;
var X = t(W, U.orcamentos);
var Y = u(W, U.resolver, V);
var Z = A(U.requisicoes, U.pedidos, X.ids);
var _ = D(Y, Z);
var $ = H(_.linhas, V);
var aa = 0, ba = 0, ca = 0, da = 0;
$.grupos.forEach(function (ea) { aa += ea.nGeraveis; ca += ea.nBloqueadas; ba += ea.valorGerar; da += ea.nSemPreco; });
return {
orcamentoId: c(W && W.id), orcamentoNumero: c(W && W.numero), familia: X.lista,
modo: $.modo, grupos: $.grupos, foraFiltro: $.foraFiltro,
naoDetalhado: Y.naoDetalhado, maoDeObra: Y.maoDeObra, orfaos: _.orfaos, liberadas: Z.liberadas,
semCarimbo: Z.semCarimbo, linhas: _.linhas,
resumo: { nItensOrcamento: Y.nItens, nLinhas: _.linhas.length, nGeraveis: aa, nBloqueadas: ca, valorGerar: g(ba), nSemPreco: da }
};
}
function K(U, V) {
V = V || {};
if (!U) return { txt: "", verdade: false };
if (U.resumo && U.resumo.nGeraveis > 0) return { txt: "", verdade: false };
var W = U.foraFiltro || {};
var X = W.categoriaComSaldo || 0, Y = W.opcionalComSaldo || 0;
var Z = d(U.naoDetalhado).length;
var _ = d(U.linhas);
var $ = V.semDetalhamentoSinapi ? " (o detalhamento SINAPI não está carregado)" : "";
var aa = (V.ufCarregada && V.ufOrcamento && V.ufCarregada !== V.ufOrcamento)
? " (o detalhamento SINAPI carregado é de " + V.ufCarregada + "; o orçamento é de " + V.ufOrcamento + ")" : "";
if (X || Y) {
var ba = [];
if (X) ba.push(X + " pelo filtro Material/Equipamento");
if (Y) ba.push(Y + " de etapas opcionais (marque \"incluir etapas opcionais\")");
return { verdade: false, txt: "Nada a requisitar com estes filtros: " + (X + Y) + " insumo(s) com saldo ficaram de fora — " + ba.join("; ") + "." };
}
if (!_.length) {
return { verdade: false, txt: Z
? "Nada a requisitar: nenhum item deste orçamento abriu em insumo" + $ + aa + " — os " + Z + " item(ns) estão na lista \"não abriram em insumo\", com o motivo."
: "Nada a requisitar: este orçamento não tem material nem equipamento a comprar (mão de obra não entra)." };
}
var ca = "Nada a requisitar: todo o saldo do que abriu em insumo já foi requisitado.";
var da = _.some(function (ea) { return ea.precaucao > h; });
if (da) ca += " Parte dele está travada por precaução (requisição sem o carimbo dos itens — veja o aviso abaixo).";
if (Z) ca += " " + Z + " item(ns) do orçamento não abriram em insumo e ficaram FORA desta conta" + $ + aa + " — veja a lista abaixo.";
return { verdade: !Z && !da, txt: ca };
}
function L(U, V, W) {
W = W || {};
var X = {};
d(V).forEach(function (aa) { X[c(aa)] = 1; });
var Y = 0;
var Z = typeof W.uid === "function" ? W.uid : function (aa) { Y++; return aa + "_" + Y; };
var _ = [], $ = [];
d(U && U.grupos).forEach(function (aa) {
if (!X[aa.chave]) return;
var ba = [];
aa.linhas.forEach(function (ea) {
if (!(ea.gerar > 0)) return;
var fa = { orcamentoId: U.orcamentoId, etapaId: "", insumoCodigo: ea.insumoCodigo, insumoFonte: ea.insumoFonte, chave: ea.chave };
var ga = d(ea.partes).filter(function (ia) { return ia.gerar > 0; });
if (ga.length === 1) {
fa.etapaId = ga[0].etapaId;
if (ga[0].itemIds.length === 1) fa.itemId = ga[0].itemIds[0];
} else if (ga.length > 1) {
fa.partes = ga.map(function (ia) {
var ja = { etapaId: ia.etapaId, quantidade: ia.gerar };
if (ia.itemIds.length === 1) ja.itemId = ia.itemIds[0];
return ja;
});
} else {
fa.etapaId = ea.etapaId;
if (ea.itemIds.length === 1) fa.itemId = ea.itemIds[0];
}
if (!fa.insumoCodigo) { fa.insumoDescricao = ea.descricao; fa.insumoUnidade = ea.unidade; }
var ha = {
id: Z("rqi"), codigo: ea.insumoCodigo, descricao: ea.descricao, unidade: ea.unidade,
quantidade: ea.gerar, precoRef: g(ea.precoRef), categoria: ea.categoria, fonte: ea.insumoFonte,
origemOrc: fa
};
if (ea.fornecedorRef) ha.fornecedorRef = { id: ea.fornecedorRef.id, nome: ea.fornecedorRef.nome };
ba.push(ha);
});
if (!ba.length) { $.push(aa.chave); return; }
var ca = 0;
ba.forEach(function (ea) { ca += b(ea.quantidade) * b(ea.precoRef); });
var da = {
data: c(W.data), obraId: c(W.obraId), solicitante: c(W.solicitante), prioridade: "normal", status: "aberta",
itens: ba, descricao: "Orçamento " + (U.orcamentoNumero || "") + " — " + aa.rotulo,
valorEstimado: g(ca), quantidade: ba[0].quantidade, unidade: ba[0].unidade,
observacoes: "Gerada do orçamento " + (U.orcamentoNumero || "") + " (" + (F[U.modo] || U.modo) + ": " + aa.rotulo +
"). Quantidade = saldo do orçamento ainda não requisitado." + (c(W.obsExtra) ? " " + c(W.obsExtra) : ""),
origemOrc: { orcamentoId: U.orcamentoId, orcamentoNumero: U.orcamentoNumero, modo: U.modo, chave: aa.chave, rotulo: aa.rotulo, geradoEm: c(W.agoraISO) }
};
if (c(W.gestao)) da.gestao = c(W.gestao);
_.push({ req: da, grupo: { chave: aa.chave, rotulo: aa.rotulo, etapaId: aa.etapaId || "" } });
});
return { requisicoes: _, semSaldo: $ };
}
function M(U) { return U == null ? U : JSON.parse(JSON.stringify(U)); }
function N(U, V) {
U = U || {};
var W = { codigo: c(U.codigo), descricao: U.descricao, unidade: U.unidade, quantidade: b(U.quantidade), precoRef: b(U.precoRef), reqItemId: c(U.id) };
if (c(V)) W.id = c(V);
if (e(U.origemOrc)) W.origemOrc = M(U.origemOrc);
return W;
}
function O(U, V) {
if (!U || !V) return U;
if (!c(U.reqItemId) && c(V.reqItemId)) U.reqItemId = c(V.reqItemId);
if (!e(U.origemOrc) && e(V.origemOrc)) U.origemOrc = M(V.origemOrc);
return U;
}
function P(U, V, W) {
var X = d(V), Y = {};
d(W).forEach(function (Z) { if (Z && c(Z.id)) Y[c(Z.id)] = Z; });
return d(U).map(function (Z) {
if (!Z) return Z;
var _ = {};
for (var $ in Z) if (Object.prototype.hasOwnProperty.call(Z, $)) _[$] = Z[$];
var aa = (Z.itemIdx === null || Z.itemIdx === undefined || Z.itemIdx === "") ? -1 : Number(Z.itemIdx);
var ba = (aa >= 0 && isFinite(aa)) ? X[aa] : null;
if (!ba) return _;
O(_, ba);
var ca = c(ba.reqItemId);
if (!e(_.origemOrc) && ca && Y[ca]) O(_, { origemOrc: Y[ca].origemOrc });
return _;
});
}
function Q(U, V, W) {
W = W > 0 ? W : 4;
var X = d(V).filter(function (fa) { return fa && fa.id; });
var Y = {};
X.forEach(function (fa) { Y[c(fa.id)] = fa; });
var Z = {}, _ = [], $ = 0, aa = [], ba = [];
d(U).forEach(function (fa) {
if (!fa) return;
var ga = s(fa.fornecedorRef);
if (!ga) { $++; return; }
var ha = null;
if (ga.id) ha = Y[ga.id] || null;
else {
var ia = X.filter(function (la) { return k(la.nome) === k(ga.nome); });
if (ia.length === 1) ha = ia[0];
else if (ia.length > 1) { if (ba.indexOf(ga.nome) < 0) ba.push(ga.nome); return; }
}
if (!ha) { var ja = ga.nome || ga.id; if (aa.indexOf(ja) < 0) aa.push(ja); return; }
var ka = c(ha.id);
if (!Z[ka]) { Z[ka] = { fornecedorId: ka, nome: c(ha.nome), valor: 0, itens: 0 }; _.push(ka); }
Z[ka].valor += b(fa.quantidade) * b(fa.precoRef);
Z[ka].itens++;
});
var ca = _.map(function (fa) { return Z[fa]; });
ca.sort(function (fa, ga) { return ga.valor - fa.valor; });
var da = ca.slice(0, W), ea = ca.slice(W);
return {
fornecedores: da.map(function (fa) { return { fornecedorId: fa.fornecedorId, nome: fa.nome, precos: {} }; }),
semRef: $, naoAchados: aa, ambiguos: ba,
foraDoLimite: ea.map(function (fa) { return fa.nome; })
};
}
var R = { livre: "a requisitar", parcial: "parte já requisitada", requisitado: "já requisitado",
cotando: "em cotação", comprado: "comprado", compradoParte: "requisitado, parte comprada", excedente: "requisitado acima do orçado" };
var S = "Gerou errado ou mudou de ideia? Cancele a requisição (Status → Cancelada), tire o item dela ou baixe a quantidade: o saldo volta para cá. " +
"Se a requisição já virou pedido, o saldo só volta quando o pedido for cancelado (ou rejeitado) em Compras — cancelar a requisição, " +
"tirar item ou baixar quantidade dela não desfaz a compra: o gerador conta o maior entre o que a requisição pede e o que o pedido compra.";
var T = {
VERSAO: 1,
TOL: h,
MODOS: F,
ROTULO_ESTADO: R,
PORTA: S,
categoria: m,
ehComposicao: n,
normFonte: p,
chaveInsumo: q,
chaveDoCarimbo: r,
normFornecedorRef: s,
familia: t,
demanda: u,
consumo: A,
saldos: D,
agrupar: H,
planejar: J,
porQueNada: K,
montar: L,
fornecedoresSugeridos: Q,
perdeuCarimbo: z,
pedidoEstaVivo: w,
pedidosVivosDe: x,
itemParaCotacao: N,
herdarCarimbo: O,
carimbarItensDoPedido: P,
_estadoDaReq: y
};
a.ReqOrcamento = T;
if (typeof module !== "undefined" && module.exports) module.exports = T;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
