/*RA:715b3e55ced157980df56a4b0b9cd317:1c87e8afd3a23119004e50bea0a5e869*/
(function (a) {
"use strict";
function b(ja, ka) {
if (a[ja]) return a[ja];
if (typeof require === "function") { try { return require(ka); } catch (la) {} }
return null;
}
function c(ja) { return Array.isArray(ja) ? ja : []; }
function d(ja) { return ja == null ? "" : String(ja); }
function e(ja) { return ja == null ? ja : JSON.parse(JSON.stringify(ja)); }
function f(ja) { return d(ja).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var g = [256, 512], h = 64;
function i(ja, ka) { if (typeof ja !== "number" || !isFinite(ja)) return "—"; var la = Math.pow(10, ka == null ? 2 : ka); var ma = (Math.round(ja * la) / la).toFixed(ka == null ? 2 : ka).split("."); ma[0] = ma[0].replace(/\B(?=(\d{3})+(?!\d))/g, "."); return ma.join(","); }
var j = "img/hid-pecas/";
function k(ja, ka) { return j + ja + "-" + (/--ft$/.test(ja) ? g[0] : ka) + ".webp"; }
var l = null;
function m(ja) {
var ka = c(ja && ja.comuns), la = (ja && ja.sinapi) || {}, ma = b("HidCatalogo", "./hidcatalogo.js");
function na(pa) {
if (Array.isArray(pa)) return pa.map(na);
if (!pa || typeof pa !== "object") return pa;
if (pa.$ != null && Object.keys(pa).length === 1) return na(e(ka[pa.$]));
var qa = {}; Object.keys(pa).forEach(function (ra) { qa[ra] = na(pa[ra]); }); return qa;
}
var oa = { meta: (ja && ja.meta) || {}, fontes: (ja && ja.fontes) || {}, sinapi: la, roscaPonto: (ja && ja.roscaPonto) || null, fichas: [], porId: {} };
c(ja && ja.fichas).forEach(function (pa) {
var qa = na(pa), ra = qa.comercial || {};
if (Array.isArray(ra.fabricante)) ra.fabricante = ra.fabricante.map(function (ua) {
if (!Array.isArray(ua)) return ua;
var va = ma && ma.porCodigo ? ma.porCodigo(ua[0], ua[1]) : null;
return { fabricante: ua[0], codigo: ua[1], pagina: ua[2], fonte: ua[3], descricao: va ? va.descricao : "" };
});
if (ra.sinapi && Array.isArray(ra.sinapi.porAplicacao)) ra.sinapi.porAplicacao = ra.sinapi.porAplicacao.map(function (ua) {
if (typeof ua !== "string") return ua;
var va = ua.split("|"), wa = la[va[2]] || {}, xa = { sistema: va[0], aplicacao: va[1], codigo: va[2], unidade: wa.unidade || "", descricao: wa.descricao || "", preco: wa.preco == null ? null : { valor: wa.preco, unidade: wa.unidade, data: wa.data } };
if (va[3] != null) xa.dn2 = Number(va[3]);
return xa;
});
var sa = b("HidFotos", "./hidfotos.js"), ta = sa ? sa.figura(qa) : null;
qa.iconeModelo = qa.icone; if (ta) qa.icone = ta;
oa.fichas.push(qa); oa.porId[qa.id] = qa;
});
return oa;
}
function n() {
if (l) return l;
l = m(b("HidPecasDados", "./hidpecasdados.js"));
return l;
}
function o(ja) { l = ja === null ? m(null) : m(ja); return l; }
function p() { l = null; }
function q(ja) { return n().porId[ja] || null; }
function r(ja) {
var ka = ja || {};
return n().fichas.filter(function (la) { return Object.keys(ka).every(function (ma) { return la[ma] === ka[ma]; }); });
}
function s(ja) { return ja ? { id: ja.id, descricao: ja.identificacao.descricao, icone: ja.icone, classe: ja.classe, origem: ja.origem || "nativa", mapeadaDe: ja.mapeadaDe || null } : null; }
function t(ja, ka, la) { return ["cx", ka, ja, la].join("."); }
function u(ja, ka, la) { return q(t(ja, ka, la)); }
function v(ja, ka) { return q(["tb", ja, ka].join(".")); }
function w(ja, ka, la) {
if (ka) return q(["ac", ja, ka, la].join("."));
return r({ classe: "acessorio", tipo: ja, dn: la })[0] || null;
}
function x(ja, ka) { return q(["pc", ja, ka].join(".")); }
function y(ja) { return q("fam." + ja); }
var z = { te_passagem_direta: 1, te_saida_lateral: 1, te_saida_bilateral: 1 };
var A = { entrada_normal: 1, saida_canalizacao: 1 };
var B = { registro_gaveta: 1, registro_pressao: 1, registro_esfera: 1, valvula_retencao: 1 };
function C(ja, ka, la, ma) {
if (z[ja]) return u("te", ka, la);
if (A[ja]) return q(["sg", ka, ja, la].join("."));
if (B[ja]) return w(ja, ma, la);
if (ja === "valvula_pe_crivo") return w("valvula_retencao", "pe_crivo", la);
return u(ja, ka, la);
}
function D(ja, ka, la, ma) {
var na = C(ja, ka, la, ma); if (!na) return null;
var oa = (na.hidraulica || {}).perdaLocal || {};
if (oa.semValorTabelado) return { peca: s(na), semValorTabelado: true, premissa: oa.premissa };
var pa = oa.usos || {}, qa = pa[ja] ? ja : null;
if (!qa && na.classe === "conexao" && Object.keys(pa).length === 1 && oa.premissa) qa = Object.keys(pa)[0];
if (!qa && na.classe === "acessorio") qa = Object.keys(pa)[0] || null;
if (!qa || !pa[qa] || !pa[qa].ref) return { peca: s(na), pendente: oa.pendente ? oa : null };
var ra = pa[qa];
return { peca: s(na), uso: qa, ref: ra.ref, grandeza: ra.grandeza || "leq", valorFicha: ra.valor, fonte: F(ra.fonte) };
}
function E(ja, ka) {
var la = y(ja); if (!la) return null;
var ma = la.hidraulica || {};
if (ma.aparelho !== ka || !ma.uhc || !ma.uhc.ref) return null;
return { peca: s(la), uhc: { ref: ma.uhc.ref, valorFicha: ma.uhc.valor }, dnMin: ma.dnMinRamalDescarga && ma.dnMinRamalDescarga.ref ? { ref: ma.dnMinRamalDescarga.ref, valorFicha: ma.dnMinRamalDescarga.valor } : null };
}
function F(ja) { var ka = n().fontes[ja]; return ka ? e(ka) : (ja ? { doc: ja } : null); }
function G(ja) {
var ka = n().fontes[ja]; if (!ka) return d(ja);
var la = d(ka.doc).split(" (")[0].split(" — ")[0].split(" / ")[0].replace(/^Tigre - Manual T[ée]cnico.*$/, "Tigre, Manual Técnico " + (/(\d{4})/.exec(d(ka.doc)) || ["", ""])[1]).trim();
if (la.length > h) la = la.slice(0, la.lastIndexOf(" ", h)) + "…";
var ma = ka.pagina ? String(ka.pagina).replace(/^PDF\s*/i, "") : "";
return la + (ma ? ", " + ma : "") + (ka.tipo === "secundaria" ? " · secundária" : (ka.tipo === "primaria" ? " · primária" : (ka.tipo ? " · " + ka.tipo : "")));
}
function H(ja, ka, la) {
var ma = q(ka); if (!ma) return null;
var na = e(ma);
na.origem = "importada"; na.mapeadaDe = { familia: d(ja), nome: d(la) };
na.identificacao.descricao = (la ? d(la) + " — " : "") + ma.identificacao.descricao + " (mapeada para o tipo nativo)";
return na;
}
function I(ja, ka) {
var la = typeof ja === "string" ? q(ja) : ja, ma = g.indexOf(ka) >= 0 ? ka : g[0];
return la && la.icone ? k(la.icone, ma) : null;
}
function J(ja) { var ka = {}; n().fichas.forEach(function (la) { if (la[ja]) ka[la[ja]] = 1; }); return Object.keys(ka).sort(); }
function K() {
var ja = J("icone"), ka = b("HidFotos", "./hidfotos.js");
if (ka && ja.length) ka.itens().forEach(function (la) { if (la.ic && ja.indexOf(la.ic) < 0) ja.push(la.ic); });
return ja.sort();
}
function L() { return J("iconeModelo"); }
function M(ja) {
var ka = a.Image, la = a.document;
if (!/^data:image\/webp/i.test(ja) || !ka || !la) return ja;
return new Promise(function (ma, na) {
var oa = new ka();
oa.onload = function () {
try {
var pa = la.createElement("canvas"); pa.width = oa.naturalWidth; pa.height = oa.naturalHeight;
pa.getContext("2d", { willReadFrequently: true }).drawImage(oa, 0, 0);
ma(pa.toDataURL("image/png"));
} catch (qa) { na(qa); }
};
oa.onerror = na; oa.src = ja;
});
}
var N = {};
function O(ja, ka, la, ma) {
var na = g.indexOf(ka) >= 0 ? ka : g[0], oa = {};
var pa = la || function (ra) {
return a.fetch(ra).then(function (sa) { if (!sa.ok) throw new Error(sa.status); return sa.blob(); }).then(function (sa) {
return new Promise(function (ta, ua) { var va = new a.FileReader(); va.onload = function () { ta(va.result); }; va.onerror = ua; va.readAsDataURL(sa); });
});
};
var qa = c(ja).filter(function (ra, sa, ta) { return ra && ta.indexOf(ra) === sa; });
return Promise.all(qa.map(function (ra) {
var sa = ra + "-" + na;
if (N[sa]) { oa[ra] = N[sa]; return null; }
return Promise.resolve().then(function () { return pa(k(ra, na)); }).then(function (ta) { return ta && !ma ? M(ta) : ta; }).then(function (ta) { if (ta) { if (!ma) N[sa] = ta; oa[ra] = ta; } }, function () {});
})).then(function () { return oa; });
}
function P(ja) { var ka = g.indexOf(ja) >= 0 ? ja : g[0], la = {}; Object.keys(N).forEach(function (ma) { var na = /^(.*)-(\d+)$/.exec(ma); if (na && Number(na[2]) === ka) la[na[1]] = N[ma]; }); return la; }
function Q(ja, ka, la, ma) {
if (!ja) return null;
var na = ja.comercial || {}, oa = na.sinapi || {}, pa = c(oa.porAplicacao);
var qa = pa.filter(function (ta) { return (!ka || ta.aplicacao === ka) && (!la || ta.sistema === la || (la === "ventilacao" && ta.sistema === "esgoto") || (la === "agua_quente" && ta.sistema === "agua_fria")) && (ma == null || ta.dn2 == null || Number(ta.dn2) === Number(ma)); })[0];
if (qa && qa.preco) return { codigo: qa.codigo, descricao: qa.descricao, unidade: qa.unidade, valor: qa.preco.valor, data: qa.preco.data, criterio: "composição da aplicação (" + qa.aplicacao + ")", estimativa: false };
var ra = na.preco || {};
if (ra.pendente || ra.naoSeAplica) return { codigo: null, valor: null, data: null, pendente: true, criterio: ra.motivo || "", fonteNecessaria: ra.fonteNecessaria || "" };
var sa = ra.codigo ? n().sinapi[ra.codigo] : null;
return { codigo: ra.estimativa ? null : (ra.codigo || oa.adotado || null), codigoReferencia: ra.codigoReferencia || null, descricao: sa ? sa.descricao : (ra.codigoReferencia && n().sinapi[ra.codigoReferencia] ? n().sinapi[ra.codigoReferencia].descricao : ""),
unidade: ra.unidade || "", valor: ra.valor, data: ra.data, criterio: ra.criterio || "", estimativa: !!ra.estimativa,
referenciaMercado: !!ra.referenciaMercado, loja: ra.loja || null, url: ra.url || null };
}
function R(ja) { var ka = /^(\d{4})-(\d{2})$/.exec(d(ja)); return ka ? ka[2] + "/" + ka[1] : d(ja); }
function S(ja, ka) {
var la = { ficha: ja ? ja.id : null, classe: ja ? ja.classe : (ka.classe || ""), icone: ja ? ja.icone : null, descricao: ja ? ja.identificacao.descricao : ka.descricao,
material: ja ? ja.identificacao.material : "", unidade: ka.unidade || (ja ? ja.identificacao.unidade : "un"), dn: ka.dn == null ? (ja ? ja.dn : null) : ka.dn,
quantidade: ka.quantidade, sistema: ka.sistema || "", norma: "", normaPendente: false, fabricante: [], coeficientes: [], semFicha: !ja };
if (ja) {
var ma = ja.identificacao.norma || {};
la.norma = ma.texto || ""; la.normaPendente = !!ma.pendente; la.normaFonte = ma.fonte ? G(ma.fonte) : (ma.fonteNecessaria || "");
la.fabricante = c((ja.comercial || {}).fabricante).map(function (ra) { return ra.fabricante + " " + ra.codigo; });
la.coeficientes = $(ja);
la.origem = ja.origem || "nativa";
var na = b("HidFotos", "./hidfotos.js"), oa = na ? na.daFicha(ja, ka.dn2) : null;
if (oa && ka.produto && d(ka.produto[1]).toLowerCase().indexOf(oa.fabricante.toLowerCase().split(" ")[0]) < 0) { la.icone = ja.iconeModelo || la.icone; oa = null; }
if (oa) la.catalogo = { id: oa.id, codigo: oa.codigo, fabricante: oa.fabricante, chave: oa.chave };
}
la.preco = ja ? Q(ja, ka.aplicacao, ka.sistema, ka.dn2) : { pendente: true, valor: null, criterio: "peça sem ficha técnica no catálogo nativo" };
if (ka.produto) { la.fabricante = [ka.produto[1] + " " + ka.produto[2]]; la.produto = ka.produto[3]; la.produtoCodigo = d(ka.produto[2]); la.produtoFabricante = d(ka.produto[1]); if (ka.produto[4] && n().sinapi[ka.produto[4]]) { var pa = n().sinapi[ka.produto[4]]; la.preco = { codigo: ka.produto[4], descricao: pa.descricao, unidade: pa.unidade, valor: pa.preco, data: pa.data, criterio: "regra do produto", estimativa: false }; }
var qa = ka.produto[5]; if (qa && qa.pendente) la.preco = { pendente: true, valor: null, codigo: null, criterio: qa.criterio }; else if (qa && typeof qa.valor === "number") la.preco = { codigo: null, valor: qa.valor, unidade: qa.unidade || "UN", data: qa.data, criterio: qa.criterio, estimativa: !!qa.estimativa, referenciaMercado: true, provisorio: !!qa.provisorio }; }
la.total = la.preco && typeof la.preco.valor === "number" && typeof la.quantidade === "number" ? Math.round(la.preco.valor * la.quantidade * 100) / 100 : null;
return la;
}
function T(ja, ka) {
var la = b("HidFotos", "./hidfotos.js"), ma = la ? la.daPeca(ka) : null; if (!ma) return ja;
if (ma.figura) ja.icone = ma.figura;
ja.catalogo = { id: ma.id, codigo: ma.codigo, fabricante: ma.fabricante, chave: ma.chave };
return ja;
}
var U = { pvc_esgoto: "ABNT NBR 5688:2018", pvc_serie_r: "ABNT NBR 5688:2018", pvc_esgoto_enterrado: "ABNT NBR 7362:2025" };
function V(ja) { return ja && ja.ref && ja.ref.filtro ? ja.ref.filtro.material : ""; }
var W = { joelho90: "joelho 90°", joelho45: "joelho 45°", curva90: "curva 90°", curva45: "curva 45°", te_passagem_direta: "tê, passagem direta", te_saida_lateral: "tê, saída lateral", te_saida_bilateral: "tê, saída bilateral", entrada_normal: "entrada normal", entrada_borda: "entrada de borda", saida_canalizacao: "saída de canalização" };
function X(ja) { return W[ja] || ja.replace(/_/g, " "); }
function Y(ja, ka) {
if (ja.produto || !ja.catalogo || !ja.catalogo.codigo) return ja;
var la = ja.catalogo, ma = function (pa) { return d(pa).toLowerCase().split(" ")[0]; }, na = {}, oa = [];
c(ka && (ka.comercial || {}).fabricante).forEach(function (pa) { var qa = ma(pa.fabricante); if (qa === ma(la.fabricante)) return; if (!na[qa]) { na[qa] = []; oa.push(qa); } na[qa].push(pa); });
ja.referencias = [{ fabricante: la.fabricante, codigo: la.codigo }].concat(oa.filter(function (pa) { return na[pa].length === 1; }).map(function (pa) { return na[pa][0]; }));
ja.fabricante = ja.referencias.map(function (pa) { return pa.fabricante + " " + pa.codigo; });
return ja;
}
function Z(ja) {
var ka = {}, la = [];
c(ja).forEach(function (ma) {
var na = [ma.descricao, ma.unidade, ma.produto || "", ma.incluso || "", ma.pendencia ? "p" : ""].join("|"), oa = ka[na];
if (!oa) { oa = ka[na] = e(ma); oa.precos = ma.preco ? [ma.preco] : []; oa.nLinhas = 1; la.push(oa); return; }
oa.nLinhas++;
oa.quantidade = typeof oa.quantidade === "number" && typeof ma.quantidade === "number" ? oa.quantidade + ma.quantidade : (oa.quantidade == null ? ma.quantidade : oa.quantidade);
oa.total = typeof oa.total === "number" && typeof ma.total === "number" ? Math.round((oa.total + ma.total) * 100) / 100 : null;
if (ma.preco && ma.preco.codigo && !oa.precos.some(function (pa) { return pa.codigo === ma.preco.codigo; })) oa.precos.push(ma.preco);
});
return la;
}
function _(ja, ka) {
if (typeof ka !== "function") return ja;
function la(ma) { return d(ma).trim().toUpperCase(); }
return c(ja).map(function (ma) {
var na = ma.preco, oa = na && typeof na.valor === "number" ? (na.codigo || (na.estimativa ? na.codigoReferencia : null)) : (na && na.codigo && na.unidade && !na.incluso ? na.codigo : null); if (!oa) return ma;
var pa = n().sinapi[oa]; if (!na.codigo && !(pa && pa.preco === na.valor)) return ma;
var qa = null; try { qa = ka(String(oa)); } catch (sa) { qa = null; }
if (!qa || !(qa.valor > 0) || (na.unidade && qa.unidade && la(na.unidade) !== la(qa.unidade))) return ma;
var ra = e(ma); ra.preco.valor = qa.valor; ra.preco.data = qa.data || ""; if (ra.preco.pendente) ra.preco.pendente = false;
ra.total = typeof ra.quantidade === "number" ? Math.round(qa.valor * ra.quantidade * 100) / 100 : null;
return ra;
});
}
function $(ja) {
var ka = ja.hidraulica || {}, la = [];
function ma(pa, qa, ra) { if (!qa) return; if (qa.pendente) la.push({ rotulo: pa, texto: "pendente — falta " + (qa.fonteNecessaria || qa.motivo), pendente: true }); else if (qa.valor != null) la.push({ rotulo: pa, valor: qa.valor, unidade: ra != null ? ra : (qa.unidade || ""), texto: i(Number(qa.valor), 2) + (ra != null ? ra : (qa.unidade ? " " + qa.unidade : "")), fonte: G(qa.fonte), ref: qa.ref }); }
var na = ka.perdaLocal || {};
Object.keys(na.usos || {}).forEach(function (pa) { var qa = na.usos[pa]; if (qa) ma((qa.grandeza === "k" ? "K " : "Leq ") + X(pa), qa, qa.grandeza === "k" ? "" : " m"); });
if (na.semValorTabelado) la.push({ rotulo: "perda localizada", texto: "desprezada (premissa declarada: sem valor tabelado)" });
else if (na.premissa) la.push({ rotulo: "premissa", texto: na.premissa });
if (na.pendente) la.push({ rotulo: "perda localizada", texto: "pendente — falta " + na.fonteNecessaria, pendente: true });
ma("Di", ka.diametroInterno, " mm");
var oa = la.length && la[la.length - 1].rotulo === "Di" ? U[(ja.identificacao || {}).materialId || V(ka.diametroInterno)] : null; if (oa) la[la.length - 1].fonte = oa + " · primária";
if (ka.pressaoServico && ka.pressaoServico.max) ma("pressão máx. de serviço", ka.pressaoServico.max, " kPa");
ma("vazão AF", ka.vazaoAF, " L/s"); ma("peso AF", ka.pesoAF, ""); ma("vazão AQ", ka.vazaoAQ && !ka.vazaoAQ.naoSeAplica ? ka.vazaoAQ : null, " L/s"); ma("peso AQ", ka.pesoAQ && !ka.pesoAQ.naoSeAplica ? ka.pesoAQ : null, "");
ma("UHC", ka.uhc && !ka.uhc.naoSeAplica && !ka.uhc.verPeca ? ka.uhc : null, ""); ma("DN mín. ramal de descarga", ka.dnMinRamalDescarga, " mm"); ma("DN mín. sub-ramal", ka.dnMinSubRamal, " mm");
if (ka.pressaoMin && ka.pressaoMin.valor != null) ma("pressão mín.", ka.pressaoMin, " kPa");
if (ka.pressaoMax) ma("pressão estática máx.", ka.pressaoMax, " kPa");
return la;
}
var aa = {
"hid-pisc-casa-maquinas": "Casa de máquinas da piscina", "hid-pisc-bomba": "Motobomba autoescorvante com pré-filtro (modelo a definir pelo fornecedor da piscina)",
"hid-pisc-filtro": "Filtro da piscina (modelo a definir pelo fornecedor da piscina)", "hid-pisc-quadro": "Quadro de comando da piscina", "hid-pisc-skimmer": "Coadeira (skimmer)",
"hid-pisc-aspiracao": "Dispositivo de aspiração", "hid-pisc-retorno": "Dispositivo de retorno", "hid-pisc-ralo": "Ralo de fundo antiaprisionamento",
"hid-pisc-emergencia": "Botão de parada de emergência", "hid-pisc-registro": "Registro de esfera (piscina)", "hid-pisc-reposicao": "Ponto de reposição de água (bica de descarga livre)",
"hid-pisc-bomba-hidro": "Motobomba da hidromassagem", "hid-pisc-hidro": "Bocal de hidromassagem", "hid-pisc-succao-hidro": "Sucção de parede da hidromassagem (grelha antiaprisionamento)",
"hid-pisc-refletor": "Refletor subaquático (LED)", "hid-pisc-poco-drenagem": "Poço de drenagem da casa de máquinas (bomba submersível)", "hid-pisc-derivacao": "Derivação do aquecimento (tê com registro)",
"ra-cat-tanque-lavanderia-gabinete": "tanque da lavanderia", "c487-coz-ilha": "ilha da cozinha", "c487-banho-bancada": "bancada do banheiro", "c487-banho-hidromassagem": "hidromassagem da suíte"
};
var ba = { pvc_esgoto_enterrado: "PVC ocre para coletor enterrado (NBR 7362, junta elástica)", pvc_soldavel: "PVC soldável", pvc_roscavel: "PVC roscável", pvc_esgoto: "PVC esgoto série normal", pvc_serie_r: "PVC série reforçada", pvc_descarga: "PVC branco da descida da válvula" };
var ca = { tubo: "tubo-pvc-esgoto--ft", joelho90: "cx-joelho90-az-anel-pvc-esgoto--ft" };
function da(ja) { return Object.prototype.hasOwnProperty.call(ba, ja) ? ba[ja] : String(ja == null ? "" : ja).replace(/_/g, " "); }
function ea(ja) {
if (Object.prototype.hasOwnProperty.call(aa, ja)) return aa[ja];
var ka = b("HidFamilias", "./hidfamilias.js"), la = null; try { la = ka && ka.porId ? ka.porId(ja) : null; } catch (ma) { la = null; }
return la && la.nome ? la.nome : ja;
}
function fa(ja, ka, la) {
var ma = [], na = la || {};
ja = ja || {};
c(ja.tubos).forEach(function (qa) { ma.push(S(v(qa.material, qa.dn), { classe: "tubo", descricao: "Tubo " + da(qa.material) + " DN " + qa.dn, unidade: qa.unidade || "m", dn: qa.dn, quantidade: qa.quantidade, sistema: qa.sistema, aplicacao: qa.aplicacao })); if (qa.material === "pvc_descarga" && !ma[ma.length - 1].icone) ma[ma.length - 1].icone = ca.tubo; });
c(ja.conexoes).forEach(function (qa) {
var ra = Number(qa.dn2), sa = isFinite(ra) && ra > 0 && ra !== Number(qa.dn);
var ta = typeof qa.dn2 === "string" && qa.dn2 !== "" && !isFinite(ra);
var ua = typeof qa.dn2 === "string" && qa.dn2 !== "" && (sa || ta) ? qa.dn + "x" + qa.dn2 : qa.dn, va = u(qa.tipo, qa.material, qa.chave || ua), wa = false;
if (!va && sa && (qa.tipo === "reducao" || qa.tipo === "bucha_longa" || qa.tipo === "luva_reducao")) va = u("bucha", qa.material, qa.dn + "x" + qa.dn2) || u("bucha_longa", qa.material, qa.dn + "x" + qa.dn2) || u("luva_reducao", qa.material, qa.dn + "x" + qa.dn2);
if (!va) { va = u(qa.tipo === "bucha_longa" || qa.tipo === "luva_reducao" ? "reducao" : (qa.tipo === "juncao_reducao" ? "juncao" : qa.tipo), qa.material, qa.dn); wa = !!va; }
var xa = S(va, { classe: "conexao", descricao: qa.nome || qa.tipo, unidade: "un", dn: qa.dn, dn2: qa.dn2, quantidade: qa.n, sistema: qa.sistema, aplicacao: qa.aplicacao });
var ya = qa.dn + (sa ? " x " + qa.dn2 : "");
if (va) {
if (sa && /D[NE] \d+ mm/.test(xa.descricao) && !/ x \d+ mm/.test(xa.descricao)) xa.descricao = xa.descricao.replace(/(D[NE]) (\d+) mm/, "$1 $2 x " + ra + " mm");
if (sa && /^Redução \(bucha\/luva\)/.test(xa.descricao)) xa.descricao = xa.descricao.replace(/^Redução \(bucha\/luva\)/, /exc[eê]ntrica/i.test(d(qa.nome)) || /esgoto|serie_r/.test(qa.material) ? "Redução excêntrica" : "Redução");
if (/longa/i.test(d(qa.nome)) && !/longa/i.test(xa.descricao)) xa.descricao = xa.descricao.replace(/Bucha de redução/, "Bucha de redução longa");
if (wa) { xa.preco = { pendente: true, valor: null, criterio: "ficha de preço do DN " + qa.dn + " não vale para a peça " + ya + " — conferir no Orçamento do modelo" }; xa.total = null; }
} else {
var za = d(qa.nome || qa.tipo), Aa = da(qa.material);
xa.descricao = za + (Aa && qa.material !== "pvc_descarga" && za.toLowerCase().indexOf(Aa.toLowerCase()) < 0 ? " " + Aa : "") + " DN " + ya + (/ mm$/.test(ya) ? "" : " mm");
var Ba = ({ bucha_longa: "bucha", luva_reducao: "bucha", reducao: sa ? "bucha" : "reducao", juncao_reducao: "juncao" })[qa.tipo] || qa.tipo, Ca = "cx-" + Ba.replace(/_/g, "-") + "-" + d(qa.material).replace(/_/g, "-");
if (qa.material === "pvc_descarga" && ca[qa.tipo]) Ca = ca[qa.tipo];
if (K().indexOf(Ca) >= 0) xa.icone = Ca;
}
T(xa, { material: qa.material, tipo: qa.tipo, dn: qa.chave || qa.dn, dn2: qa.chave ? null : qa.dn2 });
if (qa.tipo === "juncao_reducao" && qa.sinapi && qa.sinapi.codigo && xa.descricao.indexOf("SINAPI") < 0) xa.descricao += " (SINAPI " + qa.sinapi.codigo + " - junção de redução invertida)";
if (qa.tipo === "juncao_reducao" && qa.sinapi && qa.sinapi.codigo && !qa.incluso && xa.preco && !xa.preco.codigo) { xa.preco = { codigo: String(qa.sinapi.codigo), descricao: qa.sinapi.descricao || "", unidade: qa.sinapi.unidade || "UN", valor: null, data: null, pendente: true, criterio: "composição do item orçado (junção de redução)" }; xa.total = null; }
if (qa.tipo === "curva_transposicao" && qa.sinapi && qa.sinapi.codigo && !qa.incluso && xa.preco && !xa.preco.codigo) { xa.preco = { codigo: String(qa.sinapi.codigo), descricao: qa.sinapi.descricao || "", unidade: qa.sinapi.unidade || "UN", valor: null, data: null, pendente: true, criterio: "composição do item orçado (curva de transposição)" }; xa.total = null; }
if (qa.premissa) xa.premissas = [qa.premissa];
if (qa.incluso) { xa.incluso = qa.incluso; xa.total = null; xa.preco = { pendente: false, valor: null, incluso: true, criterio: qa.incluso }; }
ma.push(xa);
});
c(ja.pontosSemRosca).forEach(function (qa) {
var ra = S(null, { classe: "pendencia", descricao: "Peça de ligação do ponto de água (" + ea(qa.famId || "aparelho") + ")", unidade: "un", quantidade: 1, sistema: "agua_fria" });
ra.premissas = [qa.texto || "ponto de água sem rosca padrão — peça de ligação a definir"]; ra.preco = { pendente: true, valor: null, criterio: ra.premissas[0] }; ra.pendencia = true;
ma.push(ra);
});
c(ja.acessorios).forEach(function (qa) { ma.push(S(w(qa.acessorio || qa.peca, qa.variante, qa.dnTubo || qa.dn), { classe: "acessorio", descricao: qa.nome || qa.acessorio, unidade: "un", quantidade: qa.n, sistema: qa.sistema })); });
c(ja.pecas).forEach(function (qa) {
var ra = x(qa.peca, qa.dn);
if (!ra && qa.peca === "terminal_ventilacao" && qa.material) ra = u("terminal_ventilacao", qa.material, qa.dn);
if (!ra && qa.peca === "espera_maquina") ra = u("joelho90", "pvc_esgoto", qa.dn);
if (!ra && qa.peca === "caixa_inspecao") { var sa = d(qa.nome).toLowerCase(); ra = x("caixa_inspecao", /tigre/.test(sa) ? "tigre" : /alvenaria/.test(sa) ? "alvenaria" : /pr[eé]-?moldad/.test(sa) ? "premoldado" : /pvc/.test(sa) ? "pvc300" : "__"); }
var ta = S(ra, { classe: "peca", descricao: qa.nome || qa.peca, unidade: "un", dn: qa.dn, quantidade: qa.n, sistema: qa.sistema, aplicacao: qa.sistema === "pluvial" ? "pluvial" : "esgoto" });
if (ra && qa.peca === "caixa_inspecao" && qa.nome) ta.descricao = d(qa.nome);
if (ra && qa.peca === "espera_maquina" && qa.nome) ta.descricao = d(qa.nome);
ma.push(ta);
});
var oa = {}, pa = [];
c(ka).forEach(function (qa) {
if (!qa || !qa.famId) return;
var ra = y(qa.famId) || (na.mapeamentos && na.mapeamentos[qa.famId] ? H(qa.famId, na.mapeamentos[qa.famId], qa.nome) : null);
if (!ra && !/^(hid|ra-clim)-/.test(qa.famId)) return;
var sa = /\breserva\b/i.test(d(qa.comentarios) + " " + d(qa.inst && (qa.inst.Nome || qa.inst.nome)));
var ta = !!(qa.inst && qa.inst.Misturador_externo);
var ua = qa.famId + "|" + (qa.tipoId || "") + (sa ? "|reserva" : "") + (ta ? "|misturador" : "");
if (!oa[ua]) { oa[ua] = { fc: ra, famId: qa.famId, tipoId: qa.tipoId, n: 0, reserva: sa, semReg: ta }; pa.push(ua); }
oa[ua].n++;
});
pa.forEach(function (qa) {
var ra = oa[qa], sa = ra.fc ? c((ra.fc.comercial || {}).produtos).filter(function (Ba) { return Ba[0] === ra.tipoId; })[0] : null;
var ta = S(ra.fc, { classe: "louca", descricao: ea(ra.famId), unidade: "un", quantidade: ra.n, produto: sa || null });
var ua = ra.semReg && ra.fc && ra.fc.comercial && ra.fc.comercial.preco ? ra.fc.comercial.preco.mais : null;
if (ua && ta.preco && !ta.preco.referenciaMercado && typeof ta.preco.valor === "number" && ta.preco.valor > ua.valor) {
ta.preco.valor = Math.round((ta.preco.valor - ua.valor) * 100) / 100; ta.preco.criterio = d(ta.preco.criterio).replace(/ \+ [^+]*\(composição SINAPI \d+, R\$ [\d.]+\)$/, "") + " (sem o registro: ele está no misturador de embutir)";
ta.total = typeof ta.quantidade === "number" ? Math.round(ta.preco.valor * ta.quantidade * 100) / 100 : null;
}
var va = ra.fc && ra.fc.identificacao && ra.fc.identificacao.materialPorTipo; if (va && ra.tipoId && va[ra.tipoId]) ta.material = va[ra.tipoId];
var wa = b("HidMistFam", "./hidmistfam.js"), xa = wa && wa.ehMisturador(ra.famId) ? wa.modelo(ra.tipoId) : null;
if (xa) {
ta.descricao = "Misturador de embutir: " + xa.nome; if (xa.acab) ta.fabricante = ["Docol " + xa.codigo + " + acabamento " + xa.acab];
ta.material = xa.solda ? xa.solda.toUpperCase() : "";
var ya = b("HidFotos", "./hidfotos.js"), za = ya ? ya.daPeca({ familia: ra.famId, codigo: xa.codigo }) : null; if (za) { ta.icone = za.figura; ta.catalogo = { id: za.id, codigo: xa.codigo, fabricante: za.fabricante, chave: null }; }
}
if (ra.reserva) { ta.descricao = d(ta.descricao) + " - RESERVA DE ESPAÇO (não compra no hidro)"; var Aa = "reserva de espaço: equipamento a definir em projeto próprio (climatização) — não entra na compra do hidrossanitário"; ta.reserva = true; ta.incluso = Aa; ta.total = null; ta.preco = { pendente: false, valor: null, incluso: true, criterio: Aa }; }
ma.push(ta);
});
ma.forEach(function (qa) { qa.descricao = d(qa.descricao).replace(/, com volante\b/, ""); Y(qa, qa.ficha ? q(qa.ficha) : null); });
return ma;
}
function ga(ja) {
var ka = {}, la = [];
function ma(oa, pa, qa) {
if (!oa || !oa.id) return;
if (!ka[oa.id]) { ka[oa.id] = { ficha: oa.id, descricao: oa.descricao, icone: oa.icone, usos: [], trechos: [] }; la.push(ka[oa.id]); }
var ra = ka[oa.id]; if (pa && ra.usos.indexOf(pa) < 0) ra.usos.push(pa); if (qa && ra.trechos.indexOf(qa) < 0) ra.trechos.push(qa);
}
var na = (ja && ja.sistemas) || {};
["agua_fria", "agua_quente"].forEach(function (oa) {
c(na[oa] && na[oa].trechos).forEach(function (pa) { c(pa.conexoes).forEach(function (qa) { if (qa.peca) ma(qa.peca, qa.tipo + (qa.leq_m != null ? ": Leq " + i(qa.leq_m, 2) + " m" : (qa.k != null ? ": K " + i(qa.k, 2) : ": sem valor tabelado")), pa.aresta || pa.id); }); });
});
c(na.esgoto && na.esgoto.pontos).forEach(function (oa) { if (oa.peca && typeof oa.peca === "object") ma(oa.peca, "UHC " + i(oa.uhc, 0), oa.famInst || oa.no); if (oa.ficha) ma(oa.ficha, "UHC " + i(oa.uhc, 0), oa.famInst || oa.no); });
la.forEach(function (oa) { var pa = q(oa.ficha); oa.coeficientes = pa ? $(pa) : []; oa.norma = pa ? (pa.identificacao.norma || {}).texto || "" : ""; });
return la;
}
function ha(ja, ka, la) {
var ma = la || {}, na = ka || {}, oa = '<table class="' + f(ma.classe || "catalogo") + '" style="width:100%;border-collapse:collapse"><thead><tr>' +
["Peça", "Descrição", "Qtd.", "Fabricante", "SINAPI", "Norma do produto", "Coeficientes de cálculo (fonte)"].map(function (pa) { return '<th style="text-align:left">' + pa + "</th>"; }).join("") + "</tr></thead><tbody>";
c(ja).forEach(function (pa) {
var qa = pa.icone ? (na[pa.icone] || (ma.base ? ma.base + k(pa.icone, g[g.length - 1]) : "")) : "";
var ra = qa ? '<img class="peca-ico" src="' + f(qa) + '" alt="' + f(pa.descricao) + '" width="' + (ma.lado || h) + '" height="' + (ma.lado || h) + '">' : '<span class="peca-ico vazio">sem ícone</span>';
var sa = pa.preco || {}, ta = sa.codigo ? f(sa.codigo) + (sa.data ? " (" + f(R(sa.data)) + ")" : "") : (sa.estimativa ? "estimativa ref. " + f(sa.codigoReferencia || "") : '<span class="pend">pendente</span>');
oa += "<tr><td class=\"ico\">" + ra + "</td><td><b>" + f(pa.descricao) + "</b>" + (pa.produto ? "<br><small>" + f(pa.produto) + "</small>" : "") + (pa.origem === "importada" ? "<br><small>família importada mapeada</small>" : "") + "</td>" +
"<td>" + (typeof pa.quantidade === "number" ? i(pa.quantidade, pa.unidade === "m" ? 2 : 0) + " " + f(pa.unidade) : "—") + "</td>" +
"<td>" + (c(pa.fabricante).length ? c(pa.fabricante).map(f).join("<br>") : "—") + "</td><td>" + ta + "</td>" +
"<td>" + (pa.norma ? f(pa.norma) : (pa.normaPendente ? '<span class="pend">não consta no catálogo</span>' : "—")) + "</td>" +
"<td>" + (c(pa.coeficientes).length ? c(pa.coeficientes).map(function (ua) { return f(ua.rotulo) + ": " + (ua.pendente ? '<span class="pend">' + f(ua.texto) + "</span>" : "<b>" + f(ua.texto) + "</b>" + (ua.fonte ? ' <small>(' + f(ua.fonte) + ")</small>" : "")); }).join("<br>") : "—") +
(c(pa.premissas).length ? "<br><small><b>Premissa:</b> " + c(pa.premissas).map(f).join("<br>") + "</small>" : "") + "</td></tr>";
});
return oa + "</tbody></table>";
}
var ia = {
VERSAO: 1, PASTA: j, TAMANHOS: g,
carregar: o, reiniciar: p, ficha: q, todas: r, resumo: s,
idConexao: t, conexao: u, tubo: v, acessorio: w, peca: x, familia: y,
fichaDaSingularidade: C, coefLocal: D, uhcDaFamilia: E, mapear: H,
icone: I, icones: K, iconesDoModelo: L, carregarIcones: O, iconesEmCache: P,
precoPara: Q, coeficientes: $, listaMaterial: fa, agrupar: Z, comPrecos: _, doResultado: ga, htmlCatalogo: ha,
fonte: F, fonteCurta: G, dataTxt: R,
roscaPonto: function () { return n().roscaPonto; },
meta: function () { return n().meta; }, sinapi: function (ja) { return n().sinapi[ja] || null; }
};
a.HidPecas = ia;
if (typeof module !== "undefined" && module.exports) module.exports = ia;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
