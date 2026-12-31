/*RA:b8200b404e4875baa1543dba78888e2a:7d43227a183f28b4a69db5352d613318*/
(function (a) {
"use strict";
function b($, aa) {
if (a[$]) return a[$];
if (typeof require === "function") { try { return require(aa); } catch (ba) {} }
return null;
}
function c($) { return Array.isArray($) ? $ : []; }
function d($, aa) { var ba = Number($); return $ !== null && $ !== undefined && $ !== "" && isFinite(ba) ? ba : aa; }
function e($) { return $ == null ? "—" : String(Math.round($ * 100) / 100).replace(".", ","); }
function f($) { return $ == null ? "—" : String(Math.round($ * 1000) / 1000).replace(".", ","); }
function g() { return b("HidHidraulica", "./hidhidraulica.js"); }
function h() { return b("HidNormas", "./hidnormas.js"); }
function i() { return b("HidAF", "./hidaf.js"); }
function j() { return b("BimInst", "./biminst.js"); }
function k() { return b("HidCatalogo", "./hidcatalogo.js"); }
var l = 1000;
var m = 1000;
var n = 4.18;
var o = 98.0665;
var p = 60;
var q = 3600;
var r = {
ppr: { json: "amanco-wavin-ppr-agua-quente.json", item: function ($, aa) { return $.dados && $.dados.classe === "PN" + aa.classePPR; } },
cpvc: { json: "amanco-wavin-super-cpvc.json", item: function ($) { return $.dados && /SDR11/.test(String($.dados.linhaFicha || "")); } }
};
var s = { tigre: "aq.aparelhos.tigre", usp1994: "aq.aparelhos.usp1994" };
var t = { residencial_unifamiliar: 1, residencial_multifamiliar: 1, residencial_popular: 1 };
function u($, aa, ba, ca, da) {
$.push({ id: "aq-x" + $.length, sistema: "agua_quente", gravidade: aa, texto: ba, elementos: ca || [], corrigir: da || null });
}
function v($) { return d($.de_mm, d(($.dim || {}).D, null)); }
function w($) { return d($.espessura_mm, d(($.dim || {}).e, null)); }
function x($, aa, ba) {
var ca = k(), da = r[$]; if (!ca || !da || typeof ca.itens !== "function") return null;
var ea = ca.itens({ tipo: "tubo", fonteJson: da.json, dn: aa }).filter(function (fa) { return da.item(fa, ba) && v(fa) != null && w(fa) != null; });
return ea[0] || null;
}
function y($, aa) {
var ba = k(), ca = r[$]; if (!ba || !ca || typeof ba.tabela !== "function") return null;
return ba.tabela(ca.json, aa);
}
function z($, aa, ba, ca) {
if (d($.populacao, null) != null) { ca.push("população informada: " + $.populacao + " pessoas"); return { valor: d($.populacao, 0), origem: "entrada" }; }
if (d($.dormitorios, null) != null) {
var da = ba.consulta("aq.populacao.dormitorio", { dormitorio: "social" }, "pessoas", "água quente — população"), ea = ba.consulta("aq.populacao.dormitorio", { dormitorio: "servico" }, "pessoas", "água quente — população");
if (da.ok && ea.ok) {
var fa = d(da.valor, 0) * d($.dormitorios, 0) + d(ea.valor, 0) * d($.dormitoriosServico, 0);
ca.push("P = " + da.valor + " × " + $.dormitorios + " dorm. + " + ea.valor + " × " + d($.dormitoriosServico, 0) + " dorm. de serviço = " + fa + " pessoas");
return { valor: fa, origem: "norma", fonte: da.fonte };
}
return null;
}
if (aa && aa.populacao && d(aa.populacao.valor, null) != null) { ca.push("população do programa de necessidades: " + aa.populacao.valor + " pessoas"); return { valor: d(aa.populacao.valor, 0), origem: "programa" }; }
ba.pendencia("entrada.aguaQuente.populacao", "população da água quente não informada (nem dormitórios, nem programa de necessidades)", "água quente — consumo");
return null;
}
function A($, aa) {
var ba = $.temperaturas || {}, ca = { passos: [], fontes: [], status: "ok" };
[["t_aquecedor", "aquecedor_C"], ["t_fria", "fria_C"], ["t_uso", "uso_C"]].forEach(function (ea) {
if (d(ba[ea[1]], null) != null) { ca[ea[0]] = d(ba[ea[1]], 0); ca.passos.push(ea[0] + " = " + ca[ea[0]] + " °C (informada)"); return; }
var fa = aa.consulta("aq.mistura", { parametro: ea[0] }, "valor", "água quente — temperaturas");
if (fa.ok) { ca[ea[0]] = d(fa.valor, null); ca.fontes.push(fa.fonte); ca.passos.push(ea[0] + " = " + fa.valor + " °C (" + (fa.linha && fa.linha.fonte ? fa.linha.fonte : "tabela") + ")"); }
else { ca[ea[0]] = null; ca.status = "pendente"; }
});
if (ca.t_aquecedor != null && ca.t_fria != null && ca.t_uso != null) {
if (!(ca.t_aquecedor > ca.t_fria) || ca.t_uso < ca.t_fria || ca.t_uso > ca.t_aquecedor) { ca.status = "reprovado"; ca.passos.push("temperaturas incoerentes: precisa t_fria ≤ t_uso ≤ t_aquecedor e t_aquecedor > t_fria"); ca.fracao = null; }
else {
ca.fracao = (ca.t_uso - ca.t_fria) / (ca.t_aquecedor - ca.t_fria);
ca.passos.push("fração de água quente = (t_uso − t_fria)/(t_aquecedor − t_fria) = (" + ca.t_uso + " − " + ca.t_fria + ")/(" + ca.t_aquecedor + " − " + ca.t_fria + ") = " + f(ca.fracao));
}
} else ca.fracao = null;
var da = h().consulta("aq.mistura", { parametro: "t_misturador_obrigatorio" }, "valor");
if (da.ok) { ca.t_misturador_obrigatorio = d(da.valor, null); ca.fonteMisturador = da.fonte; }
return ca;
}
function B($, aa, ba, ca, da) {
var ea = $.uso || (aa && aa.uso) || null, fa = { metodo: "uso", passos: [], status: "pendente" };
if (!ea) { ba.pendencia("entrada.aguaQuente.uso", "uso da edificação não informado para o consumo de água quente", "água quente — consumo"); return fa; }
var ga = ba.consulta("aq.consumo.edificacao", { uso: ea }, "litros_dia", "água quente — consumo (" + ea + ")");
if (!ga.ok) return fa;
var ha = ga.linha.base || "pessoa", ia = ha === "pessoa" ? (da ? da.valor : null) : d($[ha], null);
if (ia == null) { if (ha !== "pessoa") ba.pendencia("entrada.aguaQuente." + ha, "quantidade de " + ha + " não informada (base do consumo de " + ea + ")", "água quente — consumo"); return fa; }
fa.litrosDia = d(ga.valor, 0) * ia; fa.fonte = ga.fonte;
fa.passos.push("V_dia (mistura) = " + ga.valor + " L/dia por " + ha + " × " + ia + " = " + e(fa.litrosDia) + " L/dia");
if (ca.fracao == null) { fa.passos.push("pendente: fração de mistura (temperaturas)"); return fa; }
fa.volumeQuente_L = fa.litrosDia * ca.fracao;
fa.passos.push("V_AQ = V_dia × fração = " + e(fa.litrosDia) + " × " + f(ca.fracao) + " = " + e(fa.volumeQuente_L) + " L a " + ca.t_aquecedor + " °C");
fa.status = "ok"; return fa;
}
function C($, aa, ba) {
var ca = $.aquecimento || {}, da = ca.energia, ea = { metodo: "aquecedor", passos: [], status: "pendente" };
var fa = aa.consulta("aq.consumo.aquecedor", { energia: da }, "litros_dia_pessoa", "água quente — consumo por tipo de aquecedor");
if (!fa.ok || !ba) return ea;
var ga = d(fa.valor, 0) * ba.valor, ha = $.pecas || {};
ea.passos.push("pessoas × consumo (" + da + ") = " + ba.valor + " × " + fa.valor + " = " + e(ga) + " L/dia");
if (d(ha.banheira_L, null) != null) {
var ia = aa.consulta("aq.consumo.pecas", { peca: "banheira" }, "fracao_volume", "água quente — banheira");
if (!ia.ok) return ea;
ga += d(ha.banheira_L, 0) * d(ia.valor, 0); ea.passos.push("+ banheira " + ha.banheira_L + " L × " + ia.valor + " = " + e(d(ha.banheira_L, 0) * d(ia.valor, 0)) + " L");
}
var ja = false;
["pia_cozinha", "maquina_lavar_roupa"].forEach(function (ka) {
if (!(d(ha[ka], 0) > 0)) return;
var la = aa.consulta("aq.consumo.pecas", { peca: ka }, "litros_dia", "água quente — " + ka);
if (!la.ok) { ja = true; return; }
ga += d(la.valor, 0) * d(ha[ka], 0); ea.passos.push("+ " + ka + " " + ha[ka] + " × " + la.valor + " L/dia");
});
if (ja) return ea;
ea.volumeQuente_L = ga; ea.litrosDia = ga; ea.fonte = fa.fonte; ea.status = "ok";
ea.passos.push("V = " + e(ga) + " L/dia (roteiro do fabricante: o consumo por tipo de aquecedor já considera a temperatura de armazenamento)");
return ea;
}
function D($, aa, ba, ca) {
var da = g(); $ = $ || {}; aa = aa || h().contexto(); ca = ca || {};
var ea = $.aguaQuente || {}, fa = $.modelo || {}, ga = fa.estado || {};
ba = ba || j().rede(ga, fa.avaliarFam);
var ha = c(ba && ba.trechos).some(function (za) { return za.sistema === "agua_quente"; });
var ia = { status: "ok", fonteVazoes: ea.fonteVazoes || "envoltoria", divergencias: [], temperaturas: null, consumo: null, aquecimento: null, recirculacao: null,
isolamento: null, dilatacao: [], pressaoTubo: [], misturadores: [], catalogos: [], trechos: [], pontos: [], pontoCritico: null,
verificacoes: [], avisos: [], premissas: [], ops: [], opsDesfazer: [], rede: null };
if (!ha && !$.aguaQuente) { ia.status = "vazio"; return ia; }
function ja(za, Aa, Ba) { if (!ia.premissas.some(function (Ca) { return Ca.item === za; })) ia.premissas.push({ item: za, valor: Aa, origem: Ba || "padrao_motor" }); }
function ka(za, Aa, Ba, Ca, Da, Ea, Fa, Ga, Ha, Ia) {
var Ja = { id: "aq-v" + ia.verificacoes.length, sistema: "agua_quente", alvo: za, nome: Aa, valor: Ba, limite: Ca, unidade: Da,
eta: Ea === null || !(Ca > 0) || Ba == null ? null : (Ia ? (Ba > 0 ? Ca / Ba : null) : Ba / Ca), ok: Ea, status: Ha || (Ea === null ? "pendente" : (Ea ? "ok" : "reprovado")), passos: Fa || [], fonte: Ga || null };
ia.verificacoes.push(Ja); return Ja;
}
var la = ea; ea = {}; Object.keys(la).forEach(function (za) { ea[za] = la[za]; });
ea.classePPR = ea.classePPR || ((j().MATERIAIS.ppr || {}).pn) || null;
var ma = A(ea, aa); ia.temperaturas = ma;
if (ma.status === "reprovado") u(ia.avisos, "erro", "temperaturas da água quente incoerentes (" + ma.t_fria + " / " + ma.t_uso + " / " + ma.t_aquecedor + " °C)", [], { texto: "corrigir entrada.aguaQuente.temperaturas" });
if (ma.t_aquecedor != null && ma.t_misturador_obrigatorio != null && ma.t_aquecedor > ma.t_misturador_obrigatorio)
u(ia.avisos, "info", "água no aquecedor a " + ma.t_aquecedor + " °C, acima de " + ma.t_misturador_obrigatorio + " °C: os pontos de banho e higiene precisam de misturador (fonte: " + ((ma.fonteMisturador || {}).doc || "tabela") + ")", [], null);
var na = ea.aquecimento || {}, oa = na.tipo || null;
if ($.aguaQuente) {
var pa = [], qa = z(ea, ca.programa, aa, pa);
var ra = B(ea, ca.programa, aa, ma, qa);
var sa = ea.uso || (ca.programa && ca.programa.uso) || null;
var ta = na.energia && t[sa] ? C(ea, aa, qa) : null;
ia.consumo = { populacao: qa, passosPopulacao: pa, porUso: ra, porAquecedor: ta, status: ra.status === "ok" || (ta && ta.status === "ok") ? "ok" : "pendente" };
var ua = [ra, ta].filter(function (za) { return za && za.status === "ok" && za.volumeQuente_L != null; }).sort(function (za, Aa) { return Aa.volumeQuente_L - za.volumeQuente_L; });
ia.consumo.volumeNecessario_L = ua.length ? ua[0].volumeQuente_L : null;
ia.consumo.metodoAdotado = ua.length ? ua[0].metodo : null;
if (ua.length === 2) ja("volume de água quente adotado", "o maior entre o balanço de mistura (" + e(ra.volumeQuente_L) + " L) e o roteiro do fabricante (" + e(ta.volumeQuente_L) + " L): " + e(ua[0].volumeQuente_L) + " L");
if (!oa) { aa.pendencia("entrada.aguaQuente.aquecimento.tipo", "tipo de aquecimento não informado (passagem, acumulacao ou solar)", "água quente — aquecimento"); ia.aquecimento = { tipo: null, status: "pendente", passos: ["pendente: tipo de aquecimento"] }; }
else if (oa === "acumulacao" || oa === "solar") ia.aquecimento = H(ea, aa, ma, ia, ka, ja);
else if (oa === "passagem") ia.aquecimento = null;
else { aa.pendencia("entrada.aguaQuente.aquecimento.tipo", "tipo de aquecimento \"" + oa + "\" desconhecido (passagem, acumulacao, solar)", "água quente — aquecimento"); ia.aquecimento = { tipo: oa, status: "pendente", passos: [] }; }
}
if (ha) {
var va = G(ea, ca.af, aa, ia, ja, ca.soDemanda);
var wa = { sistema: "agua_quente", nome: "água quente", prefixo: "aq", temperatura_C: ma.t_aquecedor != null ? ma.t_aquecedor : null, alimentacao: va,
semDnMin: true, semPminPeca: true,
aparelho: function (za, Aa, Ba, Ca) { return E(za, Aa, Ba, Ca, ia); },
di: function (za, Aa, Ba, Ca) { return F(za, Aa, Ba, Ca, aa, ea, ia); } };
if (wa.temperatura_C == null) ja("temperatura da água quente na rede", "sem temperatura do aquecedor: propriedades da água a " + da.T_PADRAO_C + " °C");
var xa = i().calcular($, aa, ba, wa);
ia.rede = xa;
["metodoVazao", "formulaPerda", "temperatura_C", "fluido", "alimentacao", "trechos", "pontos", "pontoCritico", "iteracoes"].forEach(function (za) { ia[za] = xa[za]; });
if (ia.alimentacao && va) { ia.alimentacao.perdaAquecedor_kpa = va.perdaAquecedor_kpa == null ? null : va.perdaAquecedor_kpa; ia.alimentacao.pressaoEntrada_kpa = va.pressaoEntrada_kpa == null ? null : va.pressaoEntrada_kpa; }
c(xa.verificacoes).forEach(function (za) { za.id = "aq-r" + za.id.replace(/^aq-/, ""); ia.verificacoes.push(za); });
c(xa.avisos).forEach(function (za) { ia.avisos.push(za); });
c(xa.premissas).forEach(function (za) { ja(za.item, za.valor, za.origem); });
ia.ops = xa.ops; ia.opsDesfazer = xa.opsDesfazer;
if (ia.fonteVazoes === "envoltoria") ja("vazão e peso dos pontos de água quente", "envoltória das duas fontes (manual Tigre 2025 × USP 1994/NBR 7198:1993): o maior valor por aparelho" + (ia.divergencias.length ? " — divergências: " + ia.divergencias.map(function (za) { return za.aparelho + " " + za.coluna + " " + f(za.tigre) + " × " + f(za.usp1994); }).join("; ") : ""));
ja("método da rede de água quente", "o mesmo da água fria (pesos Q = C·√ΣP, DN pela velocidade, pressões da NBR 5626:2020, que trata água fria e quente)");
if (xa.status !== "vazio") {
M(ea, aa, ia, ka, ja);
Q(ea, aa, ia, ka, ja, ma);
R(ea, aa, ia, ka, ma, ja);
T(aa, ia);
}
}
if ($.aguaQuente && oa === "passagem") ia.aquecimento = I(ea, aa, ia, ka);
if (ca.af && (ea.alimentacao || {}).entradaAF) J(ea, ia, ka, ca.af);
if (!ca.soDemanda) W(ea, aa, ia, ka, ma, ca, ba, $);
var ya = ia.verificacoes.map(function (za) { return za.status; }).concat([ma.status, ia.consumo ? ia.consumo.status : "ok", ia.aquecimento ? ia.aquecimento.status : "ok", ia.rede ? ia.rede.status : "ok"]);
ia.status = ya.indexOf("reprovado") >= 0 ? "reprovado" : (ya.indexOf("pendente") >= 0 ? "pendente" : "ok");
if (ia.avisos.some(function (za) { return za.gravidade === "erro"; }) && ia.status === "ok") ia.status = "reprovado";
return ia;
}
function E($, aa, ba, ca, da) {
if (da.fonteVazoes !== "envoltoria") {
var ea = s[da.fonteVazoes];
if (!ea) { $.pendencia("entrada.aguaQuente.fonteVazoes", "fonte de vazões \"" + da.fonteVazoes + "\" desconhecida (envoltoria, tigre, usp1994)", ca); return { ok: false }; }
return $.consulta(ea, { aparelho: aa }, ba, ca);
}
var fa = Object.keys(s).map(function (ha) { var ia = h().consulta(s[ha], { aparelho: aa }, ba); ia.qual = ha; return ia; }).filter(function (ha) { return ha.ok && d(ha.valor, null) != null; });
if (!fa.length) return $.consulta(s.tigre, { aparelho: aa }, ba, ca);
fa.sort(function (ha, ia) { return d(ia.valor, 0) - d(ha.valor, 0); });
if (fa.length > 1 && d(fa[0].valor, 0) !== d(fa[1].valor, 0) && !da.divergencias.some(function (ha) { return ha.aparelho === aa && ha.coluna === ba; })) {
var ga = { aparelho: aa, coluna: ba, adotado: fa[0].qual }; fa.forEach(function (ha) { ga[ha.qual] = d(ha.valor, null); }); da.divergencias.push(ga);
}
return $.consulta(s[fa[0].qual], { aparelho: aa }, ba, ca);
}
function F($, aa, ba, ca, da, ea, fa) {
var ga = $ === "ppr" ? x($, aa, ea) : null;
var ha = ga ? { ok: false } : h().consulta("materiais.diametro_interno", { material: $, dn: aa }, "di_mm");
if (ha.ok) { da.consulta("materiais.diametro_interno", { material: $, dn: aa }, "di_mm", ba); return d(ha.valor, null) / m; }
var ia = ga || x($, aa, ea);
if (ia) {
var ja = k().fonte(ia);
if (!fa.catalogos.some(function (ka) { return ka.json === ja.json; })) fa.catalogos.push({ json: ja.json, texto: ja.texto, fabricante: ja.fabricante, linha: ja.linha, url: ja.url, edicao: ja.edicao, uso: "diâmetro interno = DE − 2e dos tubos" + ($ === "ppr" ? " (classe PN" + ea.classePPR + ")" : "") });
return (v(ia) - 2 * w(ia)) / m;
}
if (ca) da.pendencia("materiais.diametro_interno[" + $ + "]", "diâmetro interno de " + $ + " DN " + aa + ": sem tabela de norma e sem o tubo no catálogo carregado (js/hidcatalogo.js)", ba);
return null;
}
function G($, aa, ba, ca, da, ea) {
var fa = g(), ga = $.alimentacao || {}, ha = {};
Object.keys(ga).forEach(function (sa) { ha[sa] = ga[sa]; });
if (!ga.entradaAF) return ha;
if (ea) { ha.tipo = "pressao"; ha.carga_m = Number.MAX_VALUE; return ha; }
var ia = aa ? c(aa.pontos).filter(function (sa) { return sa.famInst === ga.entradaAF; })[0] : null;
ha.tipo = "pressao"; ha.chavePressao = "agua_fria.ponto[" + ga.entradaAF + "]";
if (!ia || ia.pressaoDinamica_kpa == null) { ha.motivoSemPressao = "a água fria não calculou a pressão na entrada do aquecedor " + ga.entradaAF + " (ponto pendente ou ausente)"; return ha; }
var ja = aa.fluido ? aa.fluido.rho : null, ka = d(($.aquecedor || {}).perda_kpa, null), la = ($.aquecimento || {}).tipo;
var ma = c(($.aquecedor || {}).curvaPerda).filter(function (sa) { return d(sa.vazao_l_min, null) != null && d(sa.perda_kpa, null) != null; }).sort(function (sa, ta) { return sa.vazao_l_min - ta.vazao_l_min; });
if (ma.length >= 2 && ia.vazao_ls != null) {
var na = ia.vazao_ls * p, oa = null;
for (var pa = 0; pa + 1 < ma.length; pa++) if (na >= ma[pa].vazao_l_min && na <= ma[pa + 1].vazao_l_min) oa = pa;
if (oa == null) { ba.pendencia("entrada.aguaQuente.aquecedor.curvaPerda", "vazão de projeto " + e(na) + " L/min fora da curva de perda do aquecedor (" + ma[0].vazao_l_min + " a " + ma[ma.length - 1].vazao_l_min + " L/min)", "água quente — alimentação"); ha.motivoSemPressao = "vazão fora da curva de perda do aquecedor"; return ha; }
var qa = ma[oa], ra = ma[oa + 1];
ka = qa.perda_kpa + (ra.perda_kpa - qa.perda_kpa) * (na - qa.vazao_l_min) / (ra.vazao_l_min - qa.vazao_l_min);
da("perda de carga do aquecedor", e(ka) + " kPa a " + e(na) + " L/min (curva do catálogo, interpolada — NBR 5626:2020 6.13.1.3)", "entrada");
} else if (ka != null) da("perda de carga do aquecedor", e(ka) + " kPa informada (sem a curva perda × vazão do catálogo)", "entrada");
if (ka == null && la === "passagem") {
ba.pendencia("entrada.aguaQuente.aquecedor.perda_kpa", "perda de carga do aquecedor de passagem não informada (catálogo do fabricante)", "água quente — alimentação");
ha.motivoSemPressao = "perda de carga do aquecedor de passagem não informada"; return ha;
}
if (ka == null) { ka = 0; da("perda de carga no reservatório térmico", "desprezada (acumulação: velocidade baixa no reservatório)"); }
ha.carga_m = ia.cota + fa.kpaParaM(ia.pressaoDinamica_kpa - ka, ja);
ha.pressaoEntrada_kpa = ia.pressaoDinamica_kpa; ha.perdaAquecedor_kpa = ka;
ha.cargaEstatica_m = null; ha.origemCargaEstatica = null;
if (aa.alimentacao && aa.alimentacao.nivelAguaMax != null) { ha.cargaEstatica_m = aa.alimentacao.nivelAguaMax; ha.origemCargaEstatica = "nível máximo da água fria que alimenta o aquecedor (" + (aa.alimentacao.origemNivelMax || "informado") + ")"; }
else if (aa.alimentacao && aa.alimentacao.tipo === "rede_publica") { ha.cargaEstatica_m = aa.alimentacao.carga_m; ha.origemCargaEstatica = "pressão da rede pública na água fria"; }
da("alimentação da água quente", "pressão da água fria na entrada do aquecedor " + ga.entradaAF + " = " + e(ia.pressaoDinamica_kpa) + " kPa, menos a perda do aquecedor " + e(ka) + " kPa");
return ha;
}
function H($, aa, ba, ca, da, ea) {
var fa = $.aquecimento || {}, ga = { tipo: fa.tipo, passos: [], status: "pendente" }, ha = g();
var ia = ca.consumo ? ca.consumo.volumeNecessario_L : null;
if (ia == null) { ga.passos.push("pendente: volume diário de água quente"); return ga; }
ga.volumeNecessario_L = ia; ga.passos.push("volume necessário = " + e(ia) + " L (" + ca.consumo.metodoAdotado + ")");
var ja = aa.linhas("aq.acumulacao.volumes_comerciais", null, "água quente — volume comercial");
var ka = ja ? ja.map(function (ta) { return d(ta.volume_l, null); }).filter(function (ta) { return ta != null && ta >= ia; }).sort(function (ta, ua) { return ta - ua; }) : [];
var la = h().fonte("aq.acumulacao.volumes_comerciais");
if (d(fa.volumeAdotado_L, null) != null) {
ga.volumeAdotado_L = d(fa.volumeAdotado_L, 0);
ea("volume do reservatório térmico", ga.volumeAdotado_L + " L — informado pelo projetista" + (fa.fonteVolume ? " (" + fa.fonteVolume + ")" : ""), "entrada");
da("aquecedor", "volume do reservatório térmico", ga.volumeAdotado_L, ia, "L", ga.volumeAdotado_L >= ia, ["V adotado " + e(ga.volumeAdotado_L) + " L ≥ V necessário " + e(ia) + " L"], la, null, true);
} else if (ka.length) {
ga.volumeAdotado_L = ka[0]; ga.passos.push("volume comercial = o menor da tabela que não fica abaixo do necessário: " + ka[0] + " L");
da("aquecedor", "volume do reservatório térmico", ka[0], ia, "L", true, ["V comercial " + ka[0] + " L ≥ V necessário " + e(ia) + " L (o menor da tabela que atende)"], la, null, true);
} else {
aa.pendencia("aq.acumulacao.volumes_comerciais[≥ " + Math.ceil(ia) + " L]", "nenhum volume comercial da tabela atende " + e(ia) + " L: escolher no catálogo do fabricante e informar entrada.aguaQuente.aquecimento.volumeAdotado_L", "água quente — volume comercial");
da("aquecedor", "volume do reservatório térmico", null, ia, "L", null, ["pendente: volume comercial acima da tabela"], la);
ga.passos.push("pendente: nenhum volume comercial da tabela ≥ " + e(ia) + " L");
}
if (fa.tipo === "acumulacao") {
var ma = d(fa.tempoRecuperacao_h, null), na = d(fa.potencia_kW, null);
if (!(ma > 0) && na > 0) {
if (ga.volumeAdotado_L != null && ba.t_aquecedor != null && ba.t_fria != null) {
var oa = ha.agua(ba.t_fria).rho; ga.potencia_kW = na;
ga.tempoRecuperacao_h = oa * ga.volumeAdotado_L / l * n * (ba.t_aquecedor - ba.t_fria) / (na * q);
ga.passos.push("t = ρ·V·c·ΔT / P = " + e(oa) + " × " + f(ga.volumeAdotado_L / l) + " m³ × " + n + " kJ/(kg·K) × " + (ba.t_aquecedor - ba.t_fria) + " K / (" + e(na) + " kW × 3600 s/h) = " + e(ga.tempoRecuperacao_h) + " h (potência da ficha do aquecedor do modelo)");
}
} else if (ma == null || !(ma > 0)) aa.pendencia("entrada.aguaQuente.aquecimento.tempoRecuperacao_h", "tempo de recuperação do reservatório não informado: a potência do aquecedor não foi calculada", "água quente — potência");
else if (ga.volumeAdotado_L != null && ba.t_aquecedor != null && ba.t_fria != null) {
var pa = ha.agua(ba.t_fria).rho, qa = pa * ga.volumeAdotado_L / l;
ga.potencia_kW = qa * n * (ba.t_aquecedor - ba.t_fria) / (ma * q);
ga.passos.push("P = ρ·V·c·ΔT / t = " + e(pa) + " × " + f(ga.volumeAdotado_L / l) + " m³ × " + n + " kJ/(kg·K) × " + (ba.t_aquecedor - ba.t_fria) + " K / (" + ma + " h × 3600 s/h) = " + e(ga.potencia_kW) + " kW");
}
}
if (fa.tipo === "solar") {
var ra = aa.linhas("aq.solar.coletor", null, "água quente — coletor solar");
var sa = ra ? ra.filter(function (ta) { return d(fa.coletorArea_m2, null) == null || d(ta.area_m2, null) === d(fa.coletorArea_m2, null); })[0] : null;
if (!sa) { if (ra) aa.pendencia("aq.solar.coletor[" + fa.coletorArea_m2 + " m²]", "coletor de " + fa.coletorArea_m2 + " m² não está na tabela de produção", "água quente — solar"); }
else if (ga.volumeAdotado_L != null) {
ga.nColetores = Math.ceil(ga.volumeAdotado_L / d(sa.producao_l_dia, 1));
ga.coletor = { area_m2: d(sa.area_m2, null), producao_l_dia: d(sa.producao_l_dia, null), obs: sa.obs || "" };
ga.areaColetores_m2 = ga.nColetores * ga.coletor.area_m2;
ga.passos.push("nº de coletores = V / produção de um coletor = " + ga.volumeAdotado_L + " / " + sa.producao_l_dia + " = " + e(ga.volumeAdotado_L / d(sa.producao_l_dia, 1)) + " → " + ga.nColetores + " coletores de " + e(sa.area_m2) + " m² (" + e(ga.areaColetores_m2) + " m²)");
if (d(fa.coletorArea_m2, null) == null) ea("coletor solar", "o primeiro da tabela (" + e(sa.area_m2) + " m², " + sa.producao_l_dia + " L/dia) — informe entrada.aguaQuente.aquecimento.coletorArea_m2 para outro");
if (/conferir/i.test(String(sa.obs || ""))) u(ca.avisos, "aviso", "a produção do coletor de " + e(sa.area_m2) + " m² está marcada 'conferir com o fabricante' na fonte", [], { texto: "confirmar a produção diária no catálogo do coletor" });
}
}
ga.status = ca.verificacoes.some(function (ta) { return ta.alvo === "aquecedor" && ta.status === "reprovado"; }) ? "reprovado" : (ga.volumeAdotado_L != null && (fa.tipo !== "acumulacao" || ga.potencia_kW != null) && (fa.tipo !== "solar" || ga.nColetores != null) ? "ok" : "pendente");
return ga;
}
function I($, aa, ba, ca) {
var da = { tipo: "passagem", passos: [], status: "pendente" }, ea = $.aquecedor || {};
var fa = null;
if (c($.pecasSimultaneas).length) {
fa = 0; var ga = false;
c($.pecasSimultaneas).forEach(function (ja) { var ka = E(aa, ja.aparelho, "vazao_ls", "água quente — aquecedor de passagem", ba); if (!ka.ok) { ga = true; return; } var la = d(ka.valor, 0) * p * d(ja.n, 1); fa += la; da.passos.push(d(ja.n, 1) + " × " + ja.aparelho + " " + e(d(ka.valor, 0) * p) + " L/min = " + e(la) + " L/min"); });
if (ga) fa = null;
} else if (c(ba.pontos).length) {
fa = 0; c(ba.pontos).forEach(function (ja) { if (ja.vazao_ls == null) fa = null; else if (fa != null) fa += ja.vazao_ls * p; });
if (fa != null) da.passos.push("Qt = Σ vazões dos pontos de água quente do modelo = " + e(fa) + " L/min");
}
if (fa == null) { da.passos.push("pendente: vazões dos pontos de água quente"); return da; }
var ha = aa.consulta("aq.passagem.fator_vazao", null, "valor", "água quente — aquecedor de passagem");
if (!ha.ok) return da;
da.Qt_lmin = fa; da.Qnec_lmin = fa * d(ha.valor, 0);
da.passos.push("Qnec = Qt × " + ha.valor + " = " + e(da.Qnec_lmin) + " L/min (regra do fabricante: a água quente é misturada com a fria)");
var ia = d(ea.vazao_l_min, null);
if (ia == null || !(ia > 0)) { aa.consulta("aq.vazao_aquecedor_passagem_por_delta_t", null, "valor", "água quente — escolha do aquecedor de passagem"); da.passos.push("pendente: vazão nominal do aquecedor (catálogo)"); return da; }
da.nAquecedores = Math.ceil(da.Qnec_lmin / ia); da.aquecedor = { nome: ea.nome || null, vazao_l_min: ia, fonte: ea.fonte || null };
da.passos.push("nº de aquecedores = Qnec / Q do aquecedor = " + e(da.Qnec_lmin) + " / " + e(ia) + " = " + e(da.Qnec_lmin / ia) + " → " + da.nAquecedores + " em paralelo" + (ea.nome ? " (" + ea.nome + ")" : ""));
if (!ea.fonte) u(ba.avisos, "aviso", "aquecedor de passagem sem a fonte da vazão nominal (catálogo)", [], { texto: "informar entrada.aguaQuente.aquecedor.fonte (catálogo, página)" });
ca("aquecedor", "capacidade dos aquecedores de passagem", da.nAquecedores * ia, da.Qnec_lmin, "L/min", da.nAquecedores * ia >= da.Qnec_lmin, ["n × Q = " + da.nAquecedores + " × " + e(ia) + " = " + e(da.nAquecedores * ia) + " L/min ≥ " + e(da.Qnec_lmin) + " L/min"], ha.fonte, null, true);
da.status = "ok"; return da;
}
function J($, aa, ba, ca) {
var da = $.aquecedor || {}, ea = aa.alimentacao || {};
if (d(da.pressaoMin_kpa, null) == null) return;
var fa = c(ca.pontos).filter(function (ha) { return ha.famInst === ($.alimentacao || {}).entradaAF; })[0];
if (!fa || fa.pressaoDinamica_kpa == null) return;
var ga = fa.pressaoDinamica_kpa >= d(da.pressaoMin_kpa, 0);
ba(($.alimentacao || {}).entradaAF, "pressão mínima de funcionamento do aquecedor", fa.pressaoDinamica_kpa, d(da.pressaoMin_kpa, 0), "kPa", ga, ["p na entrada (água fria) = " + e(fa.pressaoDinamica_kpa) + " kPa ≥ " + e(da.pressaoMin_kpa) + " kPa (" + (da.fonte || "catálogo informado") + ")"], da.fonte ? { doc: da.fonte, tipo: "secundaria", norma: "catálogo do fabricante" } : null, null, true);
if (!ga) u(aa.avisos, "erro", "pressão na entrada do aquecedor (" + e(fa.pressaoDinamica_kpa) + " kPa) abaixo da mínima de funcionamento (" + e(da.pressaoMin_kpa) + " kPa)", [($.alimentacao || {}).entradaAF], { texto: "elevar o reservatório, pressurizar a água fria do aquecedor ou escolher aquecedor de baixa pressão" });
void ea;
}
function K($) {
var aa = {}; c($.trechos).forEach(function (ca) { if (ca.para) aa[ca.para] = ca; });
var ba = $.alimentacao ? $.alimentacao.no : null;
return c($.pontos).map(function (ca) {
var da = ca.no, ea = 0, fa = 0, ga = false, ha = 0;
while (da !== ba && aa[da] && ha++ <= c($.trechos).length) {
var ia = aa[da]; ea += d(ia.comprimento_m, 0);
if (ia.di_mm != null) fa += Math.PI * Math.pow(ia.di_mm / m, 2) / 4 * d(ia.comprimento_m, 0) * l; else ga = true;
da = ia.de;
}
return { famInst: ca.famInst, aparelho: ca.aparelho, comprimento_m: ea, volume_L: ga ? null : fa };
});
}
var L = 1.5;
function M($, aa, ba, ca, da) {
var ea = K(ba); if (!ea.length) return;
ea.sort(function (pa, qa) { return qa.comprimento_m - pa.comprimento_m; });
var fa = ea[0], ga = null, ha = null, ia = null;
var ja = h().consulta("aq.recirculacao.distancia_maxima", null, "valor");
if (ja.ok) { aa.consulta("aq.recirculacao.distancia_maxima", null, "valor", "água quente — retorno"); ga = d(ja.valor, null); ha = ja.fonte; ia = "norma"; }
else if (d($.distanciaMaxSemRetorno_m, null) != null && $.fonteDistancia) {
ga = d($.distanciaMaxSemRetorno_m, null); ia = "entrada"; ha = { doc: String($.fonteDistancia), tipo: "informada pelo projetista", norma: "informado pelo projetista" };
da("comprimento máximo sem retorno", ga + " m — informado pelo projetista (" + $.fonteDistancia + ")", "entrada");
}
ba.recirculacao = { pontos: ea, maior: fa, limite_m: ga, origemLimite: ia };
var ka = ["maior comprimento aquecedor → ponto: " + e(fa.comprimento_m) + " m (" + fa.famInst + ")" + (fa.volume_L != null ? "; água parada no tubo até lá: " + e(fa.volume_L) + " L" : "")];
if (ga == null) {
aa.pendencia("aq.recirculacao.distancia_maxima", (ja.motivo || "sem fonte") + " — informe entrada.aguaQuente.distanciaMaxSemRetorno_m COM a fonte (entrada.aguaQuente.fonteDistancia)", "água quente — retorno");
var la = aa.consulta("aq2020.recirculacao", { parametro: "tempo_de_chegada" }, "item", "água quente — retorno");
ca(fa.famInst, "comprimento sem retorno (recirculação)", fa.comprimento_m, null, "m", null, ka.concat(["pendente: a NBR 5626:2020 " + (la.ok ? la.valor : "6.5.12.10") + " manda minimizar o tempo de chegada da água quente mas não fixa comprimento nem tempo máximo sem retorno"]), la.ok ? la.fonte : null);
return;
}
var ma = fa.comprimento_m <= ga;
ba.recirculacao.precisaRetorno = !ma;
ca(fa.famInst, "comprimento sem retorno (recirculação)", fa.comprimento_m, ga, "m", ma, ka.concat([e(fa.comprimento_m) + " m " + (ma ? "≤ " : "> ") + e(ga) + " m"]), ha);
if (!ma) {
var na = c(ba.trechos).some(function (pa) { return pa.material === "ppr"; }), oa = na ? y("ppr", "caracteristicas") : null;
u(ba.avisos, "erro", "ponto " + fa.famInst + " a " + e(fa.comprimento_m) + " m do aquecedor (limite " + e(ga) + " m): precisa de retorno (recirculação)", [fa.famInst],
{ texto: "prever rede de retorno com bomba de recirculação, ou aproximar o aquecedor dos pontos" + (oa && oa.dados && /recircula/.test(String(oa.dados.restricao || "")) ? " — a ficha do PPR do catálogo restringe o uso em recirculação: usar CPVC/cobre no retorno" : "") });
}
}
function N($, aa, ba, ca, da, ea) {
var fa = $.solar || {}, ga = fa.projeto || {}, ha = { status: "pendente", passos: [], documentacao: [], edicao: "ABNT NBR 15569:2020 (exemplar consultado de 04/2020; não confirmado contra a Emenda 1 de 06/2021)" };
ba.solar = ha;
var ia = h().consulta("aq.solar.nbr15569.emenda1", null, "valor");
aa.pendencia("aq.solar.nbr15569.emenda1", ia.motivo || "conferir contra a Emenda 1 (06/2021)", "água quente — solar");
X(ba, "aquecimento solar", ha.edicao + " — Anexo B (informativo), metodologia 2, fração solar de 70 %; circuito secundário pela NBR 5626:2020");
function ja(Ta) { var Ua = aa.consulta("aq15569.dimensionamento", { parametro: Ta }, "valor", "água quente — solar (NBR 15569, Anexo B)"); return Ua.ok ? { v: d(Ua.valor, null), item: Ua.linha.item, fonte: Ua.fonte } : null; }
function ka(Ta) { var Ua = aa.consulta("aq15569.requisitos", { parametro: Ta }, "valor", "água quente — solar (requisitos)"); return Ua.ok ? { v: d(Ua.valor, null), item: Ua.linha.item, fonte: Ua.fonte } : null; }
function la(Ta, Ua, Va, Wa, Xa, Ya, Za, _a) { return ca("solar", Ta, Ua, Va, Wa, Xa, [Ya], Za, null, _a); }
var ma = ja("fracao_solar"), na = ja("volume_armazenamento_min_fracao"), oa = ja("temperatura_consumo_ducha_lavabo"), pa = ja("dias_por_mes"), qa = ja("massa_especifica_agua"), ra = ja("calor_especifico_agua"),
sa = ja("perdas_fracao_eutil"), ta = ja("energia_padrao_pmee"), ua = ja("fc_coef_inclinacao"), va = ja("fc_coef_orientacao"), wa = ja("beta_acrescimo_latitude"), xa = ja("beta_min_validade"), ya = ja("beta_max_validade");
if (!(ma && na && oa && pa && qa && ra && sa && ta && ua && va && wa && xa && ya)) { ha.passos.push("pendente: tabela aq15569.dimensionamento (Anexo B) não carregada"); return; }
var za = [];
function Aa(Ta, Ua, Va, Wa) { if (Ua != null) return Ua; aa.pendencia(Wa || ("entrada.aguaQuente.solar." + Ta), Va + " não informado (NBR 15569:2020, Anexo B)", "água quente — solar"); za.push(Ta); return null; }
var Ba = d(fa.Vconsumo_L, null), Ca = [];
if (Ba != null) ha.passos.push("Vconsumo = " + e(Ba) + " L (informado pelo projetista)");
else if (c(fa.pontos).length) {
Ba = 0;
c(fa.pontos).forEach(function (Ta) {
var Ua = d(Ta.tempo_min, null), Va = d(Ta.vazao_l_min, null), Wa = d(Ta.frequencia, null), Xa = d(Ta.usuarios, null);
if (Ua == null && Ta.aparelho) { var Ya = aa.consulta("aq15569.consumo", { aparelho: Ta.aparelho }, "ciclo_diario", "água quente — solar (Tabela C.1)"); if (Ya.ok) Ua = d(Ya.valor, null); }
if (Va == null) { aa.pendencia("aq.solar.consumo_por_ponto", "vazão do ponto " + Ta.aparelho + " não informada: a Tabela C.1 só dá faixa (mínimo e máximo)", "água quente — solar"); za.push("vazão " + Ta.aparelho); return; }
if (Ua == null || Wa == null || Xa == null) { aa.pendencia("entrada.aguaQuente.solar.pontos", "tempo de uso, frequência ou nº de usuários do ponto " + Ta.aparelho + " não informado", "água quente — solar"); za.push("pontos"); return; }
var Za = Va * Ua * Wa * Xa; Ba += Za; Ca.push(Ta.aparelho + " = " + Va + " L/min × " + Ua + " min × " + Wa + " × " + Xa + " usuários = " + e(Za) + " L");
});
if (!za.length) ha.passos.push("Eq.1 Vconsumo = Σ(Qpu·Tu·frequência·usuários): " + Ca.join("; ") + " → " + e(Ba) + " L");
else Ba = null;
} else { Aa("pontos", null, "consumo de água quente (entrada.aguaQuente.solar.pontos ou Vconsumo_L)"); }
var Da = d(fa.IG_kwh_m2_dia, null), Ea = d(fa.Tambiente_C, null), Fa = null;
if (fa.estacao && Da == null) {
var Ga = aa.consulta("aq15569.irradiacao", { uf: fa.uf, estacao: fa.estacao }, "ig_kwh_m2_dia", "água quente — solar (Tabela D.1)");
if (Ga.ok) { Da = d(Ga.valor, null); Ea = d(Ga.linha.t_ambiente_C, null); Fa = fa.uf + " " + fa.estacao; }
else za.push("estação " + fa.estacao);
} else if (Da != null && Ea != null) { Fa = "informados pelo projetista" + (fa.fonteClima ? " (" + fa.fonteClima + ")" : ""); if (!fa.fonteClima) { aa.pendencia("entrada.aguaQuente.solar.fonteClima", "fonte da irradiação e da temperatura ambiente informadas", "água quente — solar"); za.push("fonteClima"); } }
else Aa("estacao", null, "estação da Tabela D.1 (uf e estacao) ou IG_kwh_m2_dia e Tambiente_C com a fonte");
var Ha = d(fa.Tconsumo_C, null); if (Ha == null) { Ha = oa.v; da("temperatura de consumo (solar)", Ha + " °C — recomendada para ducha e lavabo (NBR 15569:2020 " + oa.item + ")"); }
var Ia = Aa("Tarmazenamento_C", d(fa.Tarmazenamento_C, null), "temperatura de armazenamento");
var Ja = Aa("latitude_graus", d(fa.latitude_graus, null), "latitude do local"), Ka = Aa("beta_graus", d(fa.beta_graus, null), "inclinação dos coletores"), La = Aa("gamma_graus", d(fa.gamma_graus, null), "orientação dos coletores em relação ao norte");
var Ma = d(fa.PMEE_kWh_mes_m2, null);
if (Ma == null) { aa.pendencia("aq.solar.pmee", (h().consulta("aq.solar.pmee", null, "valor").motivo || "PMEE do coletor não informada"), "água quente — solar"); za.push("PMEE"); }
else da("PMEE do coletor", e(Ma) + " kWh/(mês·m²) — etiqueta ENCE informada" + (fa.fontePMEE ? " (" + fa.fontePMEE + ")" : ""), "entrada");
if (Fa) ha.passos.push("clima: " + Fa + " — IG = " + e(Da) + " kWh/(m²·dia), Tambiente = " + e(Ea) + " °C (Tabela D.1)");
if (Ba == null || za.length || Da == null || Ea == null) { ha.passos.push("pendente: " + (za.join(", ") || "dados do clima")); return; }
if (!(Ia > Ea)) { ha.status = "reprovado"; ha.passos.push("temperatura de armazenamento " + Ia + " °C não é maior que a ambiente " + Ea + " °C"); ca("solar", "temperatura de armazenamento", Ia, Ea, "°C", false, [ha.passos[ha.passos.length - 1]], null, null, true); return; }
ha.Vconsumo_L = Ba; ha.IG = Da; ha.Tambiente_C = Ea; ha.PMEE = Ma;
if (Ia < Ha) u(ba.avisos, "aviso", "temperatura de armazenamento de " + Ia + " °C abaixo da de consumo de " + Ha + " °C: recomenda-se Tarmazenamento ≥ Tconsumo (NBR 15569:2020, B.3.2)", [], { texto: "elevar a temperatura de armazenamento" });
ha.Varmazenamento_L = Ba * (Ha - Ea) / (Ia - Ea);
ha.passos.push("Eq.2 Varm = Vcons·(Tcons − Tamb)/(Tarm − Tamb) = " + e(Ba) + " × (" + Ha + " − " + e(Ea) + ")/(" + Ia + " − " + e(Ea) + ") = " + e(ha.Varmazenamento_L) + " L");
var Na = d(($.aquecimento || {}).volumeAdotado_L, null);
var Oa = ha.Varmazenamento_L, Pa = Na != null ? Na : ha.Varmazenamento_L;
ha.VarmazenamentoUsado_L = Pa;
if (Na != null) ha.passos.push("volume comercial adotado " + e(Na) + " L (à parte: a Eútil usa o Varm da Eq.2, como na norma)");
ha.fracaoArmazenamento = Pa / Ba;
if (Pa < na.v * Ba) u(ba.avisos, "aviso", "volume de armazenamento solar de " + e(Pa) + " L = " + e(Pa / Ba * 100) + " % do consumo (recomendado no mínimo " + (na.v * 100) + " %, NBR 15569:2020 " + na.item + ")", [], { texto: "adotar volume comercial maior (entrada.aguaQuente.aquecimento.volumeAdotado_L)" });
ha.Eutil_kWh_mes = Oa * qa.v * ra.v * (Ia - Ea) / q * pa.v;
ha.passos.push("Eq.3 Eútil = Varm·ρ·Cp·(Tarm − Tamb)/3600 × " + pa.v + " dias = " + e(Oa) + " × " + qa.v + " × " + ra.v + " × " + e(Ia - Ea) + " / 3600 × " + pa.v + " = " + e(ha.Eutil_kWh_mes) + " kWh/mês");
ha.Eperdas_kWh_mes = sa.v * ha.Eutil_kWh_mes;
ha.passos.push("Eq.5 Eperdas = " + sa.v + " × Eútil = " + e(ha.Eperdas_kWh_mes) + " kWh/mês (o exemplo B.3.6 do texto escreve 48,8 mas usa 44,8 = 0,15 × 298,5: errata registrada no dado)");
var Qa = Math.abs(Ja) + wa.v;
ha.betaOtimo = Qa;
if (!(Ka > xa.v && Ka < ya.v)) { ha.passos.push("pendente: a Eq.6 só vale para " + xa.v + "° < β < " + ya.v + "° (β = " + Ka + "°)"); ca("solar", "inclinação dos coletores no domínio da Eq.6", Ka, xa.v, "°", null, [ha.passos[ha.passos.length - 1]], ua.fonte); return; }
var Ra = 1 - (ua.v * Math.pow(Ka - Qa, 2) + va.v * Math.pow(La, 2));
if (!(Ra > 0)) {
ha.passos.push("pendente: a Eq.6 dá denominador " + f(Ra) + " ≤ 0 para β = " + Ka + "° e γ = " + La + "° (fora do alcance da expressão empírica): corrigir a orientação ou a inclinação dos coletores");
aa.pendencia("entrada.aguaQuente.solar.orientacao", "FCinstal sem solução: denominador da Eq.6 = " + f(Ra) + " ≤ 0 com β = " + Ka + "° e γ = " + La + "° (NBR 15569:2020, B.3.5)", "água quente — solar");
ca("solar", "FCinstal (Eq.6) calculável", Ra, 0, "", null, [ha.passos[ha.passos.length - 1]], ua.fonte);
return;
}
ha.FCinstal = 1 / Ra;
ha.passos.push("Eq.6 FCinstal = 1/(1 − [" + ua.v + "·(" + Ka + " − " + e(Qa) + ")² + " + va.v + "·" + La + "²]) = " + f(ha.FCinstal) + " (βótimo = |" + Ja + "°| + " + wa.v + "°)");
ha.area_m2 = (ha.Eutil_kWh_mes + ha.Eperdas_kWh_mes) * ha.FCinstal * ta.v / (Ma * Da);
ha.passos.push("Eq.4 A = (Eútil + Eperdas)·FCinstal·" + ta.v + "/(PMEE·IG) = (" + e(ha.Eutil_kWh_mes) + " + " + e(ha.Eperdas_kWh_mes) + ") × " + f(ha.FCinstal) + " × " + ta.v + " / (" + e(Ma) + " × " + e(Da) + ") = " + e(ha.area_m2) + " m²");
ha.status = ba.verificacoes.some(function (Ta) { return Ta.alvo === "solar" && Ta.status === "reprovado"; }) ? "reprovado" : "ok";
if (ha.FCinstal > L) u(ba.avisos, "aviso", "FCinstal = " + f(ha.FCinstal) + " > " + e(L) + ": a orientação/inclinação dos coletores está muito fora do ótimo e a área sobe " + e((ha.FCinstal - 1) * 100) + " % (Eq.4, NBR 15569:2020) — confira β e γ", [], { texto: "reorientar os coletores (recomendações 10.3.2 e 10.3.3) ou aceitar a perda" });
var Sa = ka("orientacao_desvio_max_norte");
if (Sa && Math.abs(La) > Sa.v) u(ba.avisos, "aviso", "coletores desviados " + Math.abs(La) + "° do norte geográfico (recomendado até " + Sa.v + "°, NBR 15569:2020 " + Sa.item + ")", [], { texto: "reorientar os coletores ou aceitar a perda (FCinstal = " + f(ha.FCinstal) + ")" });
O(fa, ga, aa, ba, ca, ka, ha);
}
function O($, aa, ba, ca, da, ea, fa) {
function ga(Da, Ea) { ba.pendencia("entrada.aguaQuente.solar.projeto." + Da, Ea + " não informado (NBR 15569:2020)", "água quente — solar (requisitos)"); }
function ha(Da, Ea, Fa, Ga, Ha) {
var Ia = ea(Ea); if (!Ia) return;
if (Fa == null) { ga(Da, Ga); da("solar", Ga, null, Ia.v, Ha, null, ["pendente: valor não informado (" + Ia.item + ")"], Ia.fonte); return; }
var Ja = Fa >= Ia.v - 1e-9;
da("solar", Ga, Fa, Ia.v, Ha, Ja, [Fa + " " + Ha + " " + (Ja ? "≥" : "<") + " " + Ia.v + " " + Ha + " (" + Ia.item + ")"], Ia.fonte, null, true);
if (!Ja) u(ca.avisos, "erro", Ga + ": " + Fa + " " + Ha + " abaixo do mínimo de " + Ia.v + " " + Ha + " (NBR 15569:2020 " + Ia.item + ")", [], null);
}
if ($.alivio === "respiro") {
ha("respiroAcimaNivelMaximo_m", "respiro_acima_nivel_max_caixa", d(aa.respiroAcimaNivelMaximo_m, null), "respiro acima do nível máximo da caixa d'água", "m");
ha("respiroDI_mm", "respiro_di_min", d(aa.respiroDI_mm, null), "diâmetro interno do respiro", "mm");
} else if ($.alivio === "valvulas") {
var ia = ea("valvula_seguranca_reservatorio_fechado");
if (aa.valvulaSeguranca === undefined) { ga("valvulaSeguranca", "dispositivo de segurança de temperatura e pressão do reservatório fechado"); da("solar", "válvula de segurança no reservatório fechado", null, null, "", null, ["pendente: declarar a válvula (6.10 e 10.4.7)"], ia ? ia.fonte : null); }
else { da("solar", "válvula de segurança no reservatório fechado", aa.valvulaSeguranca === true ? 1 : 0, 1, "un", aa.valvulaSeguranca === true, [aa.valvulaSeguranca === true ? "dispositivo de segurança declarado (6.10, 10.4.7.1)" : "reservatório fechado sem dispositivo de segurança (6.10, 10.4.7.1)"], ia ? ia.fonte : null); }
ha("descargaValvulaDI_mm", "descarga_valvula_seguranca_di_min", d(aa.descargaValvulaDI_mm, null), "diâmetro da descarga da válvula de segurança", "mm");
}
if ($.circulacao === "termossifao") {
var ja = ea("termossifao_altura_min_sem_dado"), ka = d($.termossifaoHFabricante_cm, null), la = ka != null ? ka : (ja ? ja.v : null), ma = d(aa.termossifaoH_cm, null);
if (la != null) {
if (ma == null) { ga("termossifaoH_cm", "altura h entre o ponto mais alto dos coletores e a base do reservatório"); da("solar", "altura mínima do termossifão", null, la, "cm", null, ["pendente: altura h não informada (8.2.2.2)"], ja ? ja.fonte : null); }
else { var na = ma >= la; da("solar", "altura mínima do termossifão", ma, la, "cm", na, ["h " + ma + " cm " + (na ? "≥" : "<") + " " + la + " cm (" + (ka != null ? "fabricante" : "mínima da norma na falta do dado, 8.2.2.2") + ")"], ja ? ja.fonte : null, null, true); }
}
}
if ($.alimentacao === "gravidade") {
var oa = ea("alimentacao_gravidade");
if (aa.reservatorioAbaixoDaTomada === undefined) { ga("reservatorioAbaixoDaTomada", "nível do reservatório termossolar em relação à tomada d'água da caixa fria"); da("solar", "alimentação por gravidade: nível abaixo da tomada da caixa fria", null, null, "", null, ["pendente: declarar (10.4.2.1)"], oa ? oa.fonte : null); }
else da("solar", "alimentação por gravidade: nível abaixo da tomada da caixa fria", aa.reservatorioAbaixoDaTomada === true ? 1 : 0, 1, "un", aa.reservatorioAbaixoDaTomada === true, [(aa.reservatorioAbaixoDaTomada === true ? "nível superior do reservatório abaixo do nível inferior da tomada d'água" : "reservatório acima da tomada d'água da caixa fria") + " (10.4.2.1)"], oa ? oa.fonte : null);
}
var pa = Z(ca), qa = d(aa.vazaoAlimentacao_ls, null);
if (qa != null && pa && pa.vazao_ls != null) { var ra = ea("vazao_alimentacao"), sa = qa >= pa.vazao_ls; da("solar", "vazão de alimentação ≥ vazão de consumo de água quente", qa, pa.vazao_ls, "L/s", sa, [f(qa) + " L/s " + (sa ? "≥" : "<") + " " + f(pa.vazao_ls) + " L/s (10.4.2.2)"], ra ? ra.fonte : null, null, true); }
var ta = ea("sifao_altura_min"), ua = d(aa.sifaoAltura_cm, null);
if (ta && ua != null && ua < ta.v) u(ca.avisos, "aviso", "sifão de " + ua + " cm na alimentação (recomendado no mínimo " + ta.v + " cm, NBR 15569:2020 " + ta.item + ")", [], null);
var va = ea("alimentacao_sem_isolamento_comprimento_min"), wa = d(aa.alimentacaoSemIsolamento_m, null);
if (va && wa != null && wa < va.v) u(ca.avisos, "aviso", "alimentação de água fria sem isolamento por " + wa + " m a partir do dispositivo contra refluxo (sugerido no mínimo " + va.v + " m, " + va.item + ")", [], null);
var xa = ea("distancia_rede_eletrica_min"), ya = d(aa.distanciaRedeEletrica_m, null);
if (xa && ya != null && ya < xa.v) u(ca.avisos, "erro", "coletor a " + ya + " m da rede pública de energia (mínimo " + xa.v + " m, NBR 15569:2020 " + xa.item + ")", [], null);
var za = ba.linhas("aq15569.documentacao", null, "água quente — solar (documentação 4.1)") || [], Aa = { a: 1, b: 1, c: 1, d: 1, f: 1, i: 1, j: 1 }, Ba = $.documentacao || {}, Ca = 0;
fa.documentacao = za.map(function (Da) {
var Ea = Aa[Da.letra] && fa.status !== "pendente" ? "calculado pelo motor (ver passos)" : (Ba[Da.letra] === true ? "declarado pelo projetista" : "pendente: constar no projeto"); if (/^pendente/.test(Ea)) Ca++;
return { letra: Da.letra, texto: Da.texto, item: Da.item, situacao: Ea };
});
if (Ca) u(ca.avisos, "aviso", "documentação mínima do projeto solar (NBR 15569:2020 4.1 a–v): " + Ca + " de " + fa.documentacao.length + " itens ainda sem declaração", [], { texto: "declarar em entrada.aguaQuente.solar.documentacao os itens que constam do projeto" });
}
function P($, aa) {
var ba = {}; c($.trechos).forEach(function (ha) { if (ha.para) ba[ha.para] = ha; });
var ca = c($.pontos).filter(function (ha) { return ha.famInst === aa; })[0], da = $.alimentacao ? $.alimentacao.no : null, ea = ca ? ca.no : null, fa = [], ga = 0;
while (ea && ea !== da && ba[ea] && ga++ <= c($.trechos).length) { fa.push(ba[ea]); ea = ba[ea].de; }
return fa;
}
function Q($, aa, ba, ca, da, ea) {
var fa = $.recirculacao || {}, ga = !!(ba.recirculacao && ba.recirculacao.precisaRetorno === true);
if (fa.prevista !== true && !ga) return;
var ha = g(), ia = ea.t_aquecedor, ja = fa.fonte ? { doc: String(fa.fonte), tipo: "informada pelo projetista", norma: "informado pelo projetista" } : null, ka = [];
var la = { prevista: fa.prevista === true, exigidaPeloLimite: ga, status: "pendente", passos: [], perdaTermica_W: null, vazao_ls: null, dn: null, di_mm: null, material: null, comprimentoRetorno_m: null, bomba: null };
ba.retorno = la;
var ma = aa.consulta("aq2020.recirculacao", { parametro: "dispositivo_de_recirculacao" }, "item", "água quente — retorno");
var na = ma.ok ? ma.fonte : null;
function oa(Xa, Ya, Za) {
if (Ya != null) return;
aa.pendencia("entrada.aguaQuente.recirculacao." + Xa, Za + " não informado: a NBR 5626:2020 não traz (itens 6.12.2, D.3.4) — informe COM A FONTE (entrada.aguaQuente.recirculacao.fonte)", "água quente — recirculação");
ka.push(Xa);
}
var pa = d(fa.tAmbiente_C, null), qa = d(fa.queda_C, null), ra = d(fa.perdaTermica_W_m, null), sa = fa.isolante || {}, ta = d(sa.k_W_m_K, null), ua = d(sa.espessura_mm, null);
if (!fa.fonte) { aa.pendencia("entrada.aguaQuente.recirculacao.fonte", "fonte dos dados da recirculação (perda térmica, isolante, queda de temperatura) não informada: valor sem fonte não entra no cálculo", "água quente — recirculação"); ka.push("fonte"); }
oa("queda_C", qa, "queda máxima de temperatura admitida na rede em recirculação");
if (ra == null) { oa("tAmbiente_C", pa, "temperatura do ambiente por onde passa a tubulação"); oa("isolante.k_W_m_K", ta, "condutividade térmica do isolante"); oa("isolante.espessura_mm", ua, "espessura do isolante"); }
if (ia == null) { oa("temperaturas.aquecedor_C", null, "temperatura do aquecedor"); }
var va = ba.recirculacao && ba.recirculacao.maior, wa = b("HidPerda", "./hidperda.js");
var xa = va ? P(ba, va.famInst) : [];
var ya = xa.filter(function (Xa) { return Xa.tipo === "tubo" && Xa.comprimento_m != null; });
var za = {}; ya.forEach(function (Xa) { za[Xa.id] = true; });
var Aa = c(ba.trechos).filter(function (Xa) { return Xa.tipo === "tubo" && Xa.comprimento_m != null && !za[Xa.id]; });
if (!ka.length && qa <= 0) { ka.push("queda_C > 0"); }
if (!ka.length && ra == null && !(ia - pa > 0)) { ka.push("tAmbiente_C < temperatura da água"); }
if (ka.length || !ya.length || !ba.alimentacao) {
la.passos.push("pendente: " + (ka.length ? ka.join(", ") : "circuito de água quente sem trechos calculados até o ponto mais distante"));
ca("rede de retorno", "recirculação: vazão pela perda térmica, DN do retorno e bomba", null, null, "L/s", null, la.passos, na);
return;
}
var Ba = d(fa.comprimentoRetorno_m, null);
if (Ba == null) { Ba = va.comprimento_m; da("comprimento do retorno", e(Ba) + " m — o mesmo do trecho de ida até o ponto mais distante (retorno paralelo ao ramal); informe entrada.aguaQuente.recirculacao.comprimentoRetorno_m para outro"); }
la.comprimentoRetorno_m = Ba;
function Ca(Xa, Ya) {
if (ra != null) return ra;
var Za = x(Xa, Ya, $), _a = Za ? v(Za) : null;
return _a == null ? null : 2 * Math.PI * ta * (ia - pa) / Math.log((_a / 2 + ua) / (_a / 2));
}
var Da = 0, Ea = [], Fa = {};
ya.forEach(function (Xa) {
var Ya = Ca(Xa.material, Xa.dn);
if (Ya == null) { Ea.push(Xa.id); return; }
Da += Ya * Xa.comprimento_m; Fa[Xa.material] = (Fa[Xa.material] || 0) + Xa.comprimento_m;
});
if (Ea.length) {
aa.pendencia("catalogo.diametro_externo", "diâmetro externo do tubo de água quente (catálogo) ausente nos trechos " + Ea.join(", ") + ": a perda térmica não foi calculada (informe entrada.aguaQuente.recirculacao.perdaTermica_W_m com a fonte)", "água quente — recirculação");
la.passos.push("pendente: diâmetro externo do catálogo nos trechos " + Ea.join(", "));
ca("rede de retorno", "recirculação: vazão pela perda térmica, DN do retorno e bomba", null, null, "L/s", null, la.passos, na);
return;
}
var Ga = ha.agua(ia).rho;
var Ha = Object.keys(Fa).sort(function (Xa, Ya) { return Fa[Ya] - Fa[Xa]; })[0], Ia = r[Ha];
la.material = Ha;
var Ja = aa.consulta("af2020.velocidade_nota", null, "valor", "água quente — velocidade no retorno"), Ka = Ja.ok ? d(Ja.valor, null) : null;
var La = d(fa.velocidadeMax_ms, null), Ma = d(fa.perdaCargaMax_m_m, null), Na = La != null || Ma != null;
var Oa = wa ? wa.criar(aa, ha.agua(ia), "auto", da) : null;
var Pa = [];
if (d(fa.dnRetorno, null) != null) Pa = [d(fa.dnRetorno, 0)];
else if (Ia && k() && typeof k().itens === "function") {
k().itens({ tipo: "tubo", fonteJson: Ia.json }).filter(function (Xa) { return Ia.item(Xa, $) && d(Xa.dn, null) != null; }).forEach(function (Xa) { if (Pa.indexOf(d(Xa.dn, 0)) < 0) Pa.push(d(Xa.dn, 0)); });
Pa.sort(function (Xa, Ya) { return Xa - Ya; });
}
function Qa(Xa) {
var Ya = F(Ha, Xa, "água quente — retorno", false, aa, $, ba), Za = Ya != null ? Ca(Ha, Xa) : null;
if (Ya == null || Za == null) return null;
var _a = Za * Ba, $a = Da + _a, ab = $a / (n * m * qa) / Ga * l, bb = ab / l / (Math.PI * Ya * Ya / 4);
var cb = Oa ? Oa.distribuida(ab, Ya, 1, Ha, "água quente — retorno") : null;
return { dn: Xa, di: Ya, Pret: _a, P: $a, Q: ab, v: bb, J: cb ? cb.hf : null };
}
var Ra = null;
Pa.forEach(function (Xa) {
if (Ra) return;
var Ya = Qa(Xa); if (!Ya) return;
if (d(fa.dnRetorno, null) != null) { Ra = Ya; return; }
var Za = Ka != null && Ya.v <= Ka, _a = La == null || Ya.v <= La, $a = Ma == null || (Ya.J != null && Ya.J <= Ma);
if (Za && _a && $a) Ra = Ya;
});
if (!Ra || Ka == null) {
aa.pendencia("aq.recirculacao.dn_minimo_retorno", "DN do retorno não definido: " + (Ka == null ? "teto de velocidade da norma não carregado" : "nenhum DN do catálogo de " + Ha + " atende ao teto de velocidade e ao critério informado") + "; a NBR 5626:2020 não fixa DN mínimo nem critério do retorno — informe entrada.aguaQuente.recirculacao.dnRetorno, velocidadeMax_ms ou perdaCargaMax_m_m COM A FONTE", "água quente — recirculação");
la.passos.push("pendente: DN do retorno");
ca("rede de retorno", "recirculação: vazão pela perda térmica, DN do retorno e bomba", null, null, "L/s", null, la.passos, na);
return;
}
la.perdaTermicaIda_W = Da; la.perdaTermicaRetorno_W = Ra.Pret; la.perdaTermica_W = Ra.P;
la.ramaisSemRetorno = Aa.map(function (Xa) { return Xa.id; });
la.passos.push("perda térmica do circuito P = ida (" + ya.length + " trecho(s) até " + va.famInst + ") " + e(Da) + " W + retorno de " + e(Ba) + " m " + e(Ra.Pret) + " W = " + e(Ra.P) + " W (" + (ra != null ? "q' informado " + e(ra) + " W/m" : "q' = 2π·k·(" + ia + " − " + pa + ")/ln(r2/r1), isolante k = " + ta + " W/(m·K) e = " + ua + " mm") + ")" + (Aa.length ? "; ramais sem retorno fora da conta: " + la.ramaisSemRetorno.join(", ") : ""));
la.vazao_ls = Ra.Q;
la.passos.push("Q = P / (ρ·c·ΔT) = " + e(Ra.P) + " / (" + e(Ga) + " × " + n + " kJ/(kg·K) × 1000 × " + qa + " K) = " + f(Ra.Q / l) + " m³/s ⇒ " + f(Ra.Q) + " L/s (queda máxima de " + qa + " °C — " + fa.fonte + ")");
la.dn = Ra.dn; la.di_mm = Ra.di * m; la.velocidade_ms = Ra.v; la.perdaCarga_m_m = Ra.J;
var Sa = d(fa.dnRetorno, null) != null ? "DN informado pelo projetista: " + fa.fonte : (Na ? "o menor DN do catálogo que atende o critério informado (" + fa.fonte + ")" : "o menor DN comercial: critério de velocidade/perda do retorno não informado");
la.passos.push("DN do retorno = " + Ra.dn + " (" + Ha + ", Di " + e(la.di_mm) + " mm): v = " + f(Ra.v) + " m/s, perda de carga " + (Ra.J != null ? f(Ra.J) + " m/m" : "não calculada") + " (" + Sa + "); teto da norma " + Ka + " m/s (6.8.3 NOTA, contra golpe de aríete)");
da("DN do retorno de água quente", "DN " + Ra.dn + " (" + Ha + "): " + Sa + "; a NBR 5626:2020 não fixa DN mínimo nem critério do retorno (aq.recirculacao.dn_minimo_retorno)");
if (!Na && d(fa.dnRetorno, null) == null) u(ba.avisos, "aviso", "critério de velocidade/perda do retorno não informado: adotado o DN mínimo comercial (DN " + Ra.dn + "); o limite de " + Ka + " m/s da NBR 5626:2020 (6.8.3 NOTA) é teto contra golpe de aríete, não critério de dimensionamento", [], { texto: "informar entrada.aguaQuente.recirculacao.velocidadeMax_ms ou perdaCargaMax_m_m COM A FONTE (fabricante do tubo ou da bomba)" });
ca("rede de retorno", "velocidade no retorno de água quente (teto da norma)", Ra.v, Ka, "m/s", Ra.v <= Ka, ["v = Q/A = " + f(Ra.v) + " m/s ≤ " + Ka + " m/s: teto da NBR 5626:2020 6.8.3 NOTA (golpe de aríete), não critério do retorno"], Ja.ok ? Ja.fonte : null);
if (La != null) ca("rede de retorno", "velocidade contínua no retorno (critério informado)", Ra.v, La, "m/s", Ra.v <= La, ["v = " + f(Ra.v) + " m/s ≤ " + La + " m/s (" + fa.fonte + ")"], ja);
if (Ma != null) ca("rede de retorno", "perda de carga unitária no retorno (critério informado)", Ra.J, Ma, "m/m", Ra.J != null && Ra.J <= Ma, ["J = " + (Ra.J != null ? f(Ra.J) : "—") + " m/m ≤ " + Ma + " m/m (" + fa.fonte + ")"], ja);
if (Oa) {
var Ta = 0, Ua = true;
xa.forEach(function (Xa) { var Ya = Xa.di_mm != null ? Xa.di_mm / m : null, Za = Ya != null ? Oa.distribuida(la.vazao_ls, Ya, d(Xa.comprimento_m, 0), Xa.material, "água quente — bomba de recirculação") : null; if (!Za) Ua = false; else Ta += Za.hf; });
var Va = Oa.distribuida(la.vazao_ls, Ra.di, Ba, Ha, "água quente — bomba de recirculação");
if (!Va) Ua = false;
if (Ua) {
var Wa = Ta + Va.hf;
la.bomba = { vazao_ls: la.vazao_ls, vazao_m3_h: la.vazao_ls * q / l, amtMinima_m: Wa, amtMinima_kpa: ha.mParaKpa(Wa, Ga), hfIda_m: Ta, hfVolta_m: Va.hf, somenteAtrito: true };
la.passos.push("bomba de recirculação: Q = " + f(la.vazao_ls) + " L/s (" + f(la.bomba.vazao_m3_h) + " m³/h); AMT mínima = hf ida " + f(Ta) + " m + hf volta " + f(Va.hf) + " m = " + f(Wa) + " m (" + e(la.bomba.amtMinima_kpa) + " kPa), só pelo atrito");
u(ba.avisos, "aviso", "bomba de recirculação: " + f(la.vazao_ls) + " L/s e AMT ≥ " + f(Wa) + " m só pelo atrito: somar as perdas localizadas do retorno, o registro de balanceamento e a perda do aquecedor antes de escolher a bomba no catálogo do fabricante", [], { texto: "selecionar a bomba pelo ponto (Q, AMT) com margem e balancear os retornos dos ramais (NBR 5626:2020 6.6.5)" });
}
}
la.status = la.bomba ? "ok" : "pendente";
}
function R($, aa, ba, ca, da, ea) {
var fa = d($.temperaturaInstalacao_C, null);
if (fa == null && da.t_fria != null) { fa = da.t_fria; ea("temperatura de instalação (dilatação)", fa + " °C (a da água fria da equação de mistura)"); }
var ga = {};
c(ba.trechos).forEach(function (ja) {
if (ja.tipo !== "tubo") return;
ga[ja.material] = 1;
var ka = y(ja.material, "caracteristicas"), la = ka ? ka.dados || {} : {};
var ma = d(la.dilatacaoTermicaLinear_mm_por_m_C, null), na = d(la.dilatacaoTermicaLinear_m_por_m_C, null), oa = ma != null ? ma : (na != null ? na * m : null);
var pa = { trecho: ja.id, aresta: ja.aresta, material: ja.material, comprimento_m: ja.comprimento_m, alfa_mm_m_C: oa, deltaT_C: da.t_aquecedor != null && fa != null ? da.t_aquecedor - fa : null, deltaL_mm: null };
if (oa != null && pa.deltaT_C != null) pa.deltaL_mm = oa * d(ja.comprimento_m, 0) * pa.deltaT_C;
ba.dilatacao.push(pa);
});
if (ba.dilatacao.some(function (ja) { return ja.deltaL_mm == null; })) u(ba.avisos, "info", "dilatação térmica não calculada em parte dos trechos: coeficiente do material ou temperatura sem fonte (catálogo não carregado)", [], { texto: "gerar o catálogo do tubo (js/hidcatalogo.js) ou informar as temperaturas" });
else if (ba.dilatacao.length) u(ba.avisos, "info", "dilatação térmica: maior ΔL = " + e(Math.max.apply(null, ba.dilatacao.map(function (ja) { return ja.deltaL_mm; }))) + " mm — prever liras/juntas de expansão conforme o fabricante (tabela de liras com unidade a conferir na fonte)", [], null);
var ha = c(ba.rede && ba.rede.verificacoes).filter(function (ja) { return ja.nome === "pressão estática máxima"; })[0];
var ia = ha && ha.valor != null ? ha.valor : null;
Object.keys(ga).forEach(function (ja) {
var ka = S(ja, da.t_aquecedor, $), la = "tubos " + ja;
if (!ka) {
aa.pendencia("catalogo." + ja + ".pressao_servico", "pressão de serviço do tubo " + ja + " na temperatura da água quente: catálogo não carregado ou sem a classe", "água quente — tubo");
ca(la, "pressão de serviço do tubo na temperatura", ia, null, "kPa", null, ["pendente: pressão de serviço do tubo (catálogo)"], null); return;
}
if (ka.foraTemp) { ca(la, "temperatura máxima do tubo", da.t_aquecedor, ka.tMax, "°C", false, ["água a " + da.t_aquecedor + " °C acima da máxima do tubo (" + ka.tMax + " °C)"], ka.fonte); return; }
ba.pressaoTubo.push({ material: ja, pressao_kpa: ka.kpa, temperatura_C: ka.tLinha, classe: ka.classe });
if (ia == null) { ca(la, "pressão de serviço do tubo na temperatura", null, ka.kpa, "kPa", null, ["pendente: pressão estática da rede de água quente não calculada"], ka.fonte); return; }
var ma = ia <= ka.kpa;
ca(la, "pressão de serviço do tubo na temperatura", ia, ka.kpa, "kPa", ma, ["maior pressão estática da água quente " + e(ia) + " kPa ≤ pressão de serviço " + e(ka.kpa) + " kPa (" + (ka.classe || ja) + " a " + ka.tLinha + " °C, linha da tabela não abaixo da temperatura da água)"], ka.fonte);
if (!ma) u(ba.avisos, "erro", "pressão estática " + e(ia) + " kPa acima da pressão de serviço do tubo " + ja + " a " + ka.tLinha + " °C (" + e(ka.kpa) + " kPa)", [], { texto: "classe de pressão maior, outro material ou válvula redutora de pressão" });
});
}
function S($, aa, ba) {
if (aa == null) return null;
var ca = k(); if (!ca) return null;
var da = function (ka) { var la = ca.itens({ fonteJson: r[$].json })[0], ma = la ? ca.fonte(la) : null; return ma ? { doc: ma.fabricante + " — " + ma.linha + " (" + (ma.edicao || "") + ")", pagina: ka, url: ma.url, tipo: "secundaria", norma: "catálogo do fabricante" } : null; };
if ($ === "ppr") {
var ea = y("ppr", "classesPressao"); if (!ea) return null;
var fa = c(ea.dados).filter(function (ka) { return ka.classe === "PN" + ba.classePPR; })[0]; if (!fa) return null;
if (d(fa.temperaturaMaxima_C, null) != null && aa > fa.temperaturaMaxima_C) return { foraTemp: true, tMax: fa.temperaturaMaxima_C, fonte: da(ea.pagina) };
var ga = Object.keys(fa).map(function (ka) { var la = /^pressao(\d+)C_kgf_cm2$/.exec(ka); return la ? { t: Number(la[1]), v: d(fa[ka], null) } : null; }).filter(function (ka) { return ka && ka.v != null && ka.t >= aa; }).sort(function (ka, la) { return ka.t - la.t; });
if (!ga.length) return null;
return { kpa: ga[0].v * o, tLinha: ga[0].t, classe: fa.classe, fonte: da(ea.pagina) };
}
if ($ === "cpvc") {
var ha = y("cpvc", "pressaoOperacaoAguaQuenteSDR11_kgf_cm2"); if (!ha) return null;
var ia = Object.keys(ha.dados || {}).map(function (ka) { var la = /^(?:\d+-)?(\d+)C$/.exec(ka); return la ? { t: Number(la[1]), v: d(ha.dados[ka], null) } : null; }).filter(function (ka) { return ka && ka.v != null; }).sort(function (ka, la) { return ka.t - la.t; });
var ja = ia.filter(function (ka) { return ka.t >= aa; });
if (!ja.length) return ia.length ? { foraTemp: true, tMax: ia[ia.length - 1].t, fonte: da(ha.pagina) } : null;
return { kpa: ja[0].v * o, tLinha: ja[0].t, classe: "SDR11", fonte: da(ha.pagina) };
}
return null;
}
function T($, aa) {
var ba = $.linhas("aq.isolamento_termico_e_perda_calor", null, "água quente — isolamento");
var ca = ba ? ba.filter(function (da) { return /^Exigência normativa/.test(String(da.item || "")); })[0] : null;
aa.isolamento = { exigencia: ca ? ca.valor : null, obs: ca ? ca.obs : null, fonte: h().fonte("aq.isolamento_termico_e_perda_calor"), perdaCalor: "perda de calor: a NBR 5626:2020 (6.12.2) manda estimá-la mas não traz fórmula nem espessura; a estimativa só é feita com os dados do isolante informados com a fonte (recirculação) — ver pendência aq.isolamento.espessura_e_perda_termica" };
u(aa.avisos, "info", "isolamento térmico em toda a extensão da rede de água quente" + (ca ? " (" + ca.valor + ")" : "") + "; a perda de calor só é estimada com os dados do isolante informados (NBR 5626:2020 6.12.2 não traz fórmula)", [], { texto: "especificar o isolamento na prancha e no quantitativo" });
}
var U = { chuveiro: 1, lavatorio: 1, banheira: 1, bide: 1, ducha_higienica: 1 };
var V = { creche: 1, hospital: 1, ambulatorio: 1, escola_externato: 1, escola_semi_internato: 1, escola_internato: 1 };
function W($, aa, ba, ca, da, ea, fa, ga) {
function ha(mb) { var nb = aa.consulta("aq2020.temperaturas", { parametro: mb }, "valor", "água quente — NBR 5626:2020"); return nb.ok ? { v: d(nb.valor, null), fonte: nb.fonte, item: nb.linha.item } : null; }
var ia = da.t_aquecedor, ja = $.aquecedor || {}, ka = $.aquecimento || {};
var la = ha("sanitario_misturador_convencional_max");
if (la && ia != null) {
var ma = ia <= la.v || $.limitadorTemperatura === true;
ca("aquecedor", "temperatura em ambiente sanitário com misturador convencional", ia, la.v, "°C", ma, [ia + " °C " + (ia <= la.v ? "≤ " + la.v + " °C" : "> " + la.v + " °C" + ($.limitadorTemperatura === true ? " — com limitador automático declarado" : " — sem limitador automático")) + " (" + la.item + ")"], la.fonte);
if (!ma) u(ba.avisos, "erro", "água a " + ia + " °C acima de " + la.v + " °C em ambiente sanitário com misturador convencional (NBR 5626:2020 " + la.item + ")", [], { texto: "instalar limitador automático de temperatura (entrada.aguaQuente.limitadorTemperatura = true) ou baixar a temperatura do aquecedor" });
}
var na = ha("uso_corporal_limitador"), oa = c(ba.pontos).filter(function (mb) { return U[mb.aparelho]; });
if (na && ia != null && ia > na.v && oa.length) {
var pa = {}; c($.limitador45).forEach(function (mb) { pa[mb] = 1; });
var qa = [];
oa.forEach(function (mb) {
var nb = $.limitador45 === true || !!pa[mb.famInst];
var ob = !nb && $.limitador45AConfirmar === true;
var pb = ca(mb.famInst, "limitador automático de " + na.v + " °C no ponto de uso corporal", nb ? 1 : (ob ? null : 0), 1, "un", ob ? null : nb, ["a água pode chegar a " + ia + " °C (> " + na.v + " °C) no " + mb.aparelho + ": " + (nb ? "limitador " + ($.fonteLimitador45 || "declarado") : (ob ? "limitador a confirmar (ninguém marcou que ele existe)" : "sem limitador automático")) + " (" + na.item + ")"], na.fonte);
if (ob) { pb.aConfirmar = true; qa.push(mb); return; }
if (!nb) u(ba.avisos, "erro", "ponto " + mb.famInst + " (" + mb.aparelho + ") pode passar de " + na.v + " °C sem limitador automático (NBR 5626:2020 " + na.item + ")", [mb.famInst], { texto: "prever misturador termostático/limitador de " + na.v + " °C no ponto (entrada.aguaQuente.limitador45: [" + mb.famInst + "])" });
});
if (qa.length) {
var ra = qa.map(function (mb) { return mb.aparelho.replace(/_/g, " ") + " " + mb.famInst; }).join(", ");
var sa = "limitador automático de " + na.v + " °C (misturador termostático ou válvula limitadora) nos pontos: " + ra;
ba.premissas.push({ item: sa, valor: "o projeto não dá o limitador como instalado: prever a peça nos pontos listados (NBR 5626:2020 " + na.item + ")", origem: "confirmacao_rt", projeto: true });
u(ba.avisos, "aviso", "limitador de " + na.v + " °C a confirmar em " + qa.length + " ponto(s) de uso corporal (" + ra + "), NBR 5626:2020 " + na.item, qa.map(function (mb) { return mb.famInst; }), { texto: "marcar \"Misturador termostático nos pontos de banho e lavatório\" em Água quente quando a peça estiver prevista" });
}
}
var ta = ha("recomendada_ducha_infantil_saude"), ua = $.uso || (ea.programa && ea.programa.uso) || null;
var va = c(ba.pontos).some(function (mb) { return mb.aparelho === "ducha_higienica"; });
if (ta && ia != null && ia > ta.v && (V[ua] || va)) u(ba.avisos, "aviso", "recomendado no máximo " + ta.v + " °C " + (va ? "na ducha higiênica" : "em " + ua) + " (NBR 5626:2020 " + ta.item + ", nota)", [], { texto: "limitar a " + ta.v + " °C nesses pontos" });
var wa = ha("identificar_isolar_proteger_acima"), xa = ha("precaucoes_acima");
if (wa && ia != null && ia > wa.v) u(ba.avisos, "aviso", "trecho que pode passar de " + wa.v + " °C: identificar, isolar e proteger (NBR 5626:2020 " + wa.item + ")", [], { texto: "sinalizar e proteger os trechos quentes na prancha" });
if (xa && ia != null && ia > xa.v) u(ba.avisos, "erro", "água acima de " + xa.v + " °C: exige precauções específicas (NBR 5626:2020 " + xa.item + ")", [], { texto: "rever a temperatura do aquecedor" });
var ya = d($.temperaturaMaxGeracao_C, null), za = ya != null ? Math.max(ya, ia != null ? ia : ya) : ia;
var Aa = ha("controle_termico_acima"), Ba = ha("desinfeccao_termica_min");
if (Aa && za != null && za > Aa.v) {
var Ca = $.controleTermico === true;
ca("aquecedor", "controle térmico acima de " + Aa.v + " °C", Ca ? 1 : 0, 1, "un", Ca, ["o sistema pode chegar a " + za + " °C (> " + Aa.v + " °C): " + (Ca ? "controle térmico, corte manual independente e meio de dissipar a energia declarados" : "sem controle térmico, corte manual independente e meio de dissipar a energia") + " (" + Aa.item + ")"], Aa.fonte);
if (!Ca) u(ba.avisos, "erro", "o sistema pode passar de " + Aa.v + " °C sem controle térmico (NBR 5626:2020 " + Aa.item + ")", [], { texto: "declarar entrada.aguaQuente.controleTermico = true com controle térmico, corte manual independente e dissipação de energia, ou limitar a temperatura" });
}
if ($.desinfeccaoTermica === true && Ba) {
if (ya == null) {
aa.pendencia("entrada.aguaQuente.temperaturaMaxGeracao_C", "temperatura máxima que o aquecedor consegue gerar (catálogo) não informada: a desinfecção térmica pede mais de " + Ba.v + " °C (NBR 5626:2020 " + Ba.item + ")", "água quente — desinfecção térmica");
ca("aquecedor", "capacidade de desinfecção térmica", null, Ba.v, "°C", null, ["pendente: temperatura máxima de geração do aquecedor (catálogo)"], Ba.fonte);
} else {
var Da = ya > Ba.v;
ca("aquecedor", "capacidade de desinfecção térmica", ya, Ba.v, "°C", Da, ["o aquecedor gera até " + ya + " °C " + (Da ? ">" : "≤") + " " + Ba.v + " °C (" + Ba.item + ")"], Ba.fonte, null, true);
if (!Da) u(ba.avisos, "erro", "o aquecedor (até " + ya + " °C) não consegue a desinfecção térmica a mais de " + Ba.v + " °C (NBR 5626:2020 " + Ba.item + ")", [], { texto: "escolher aquecedor que gere acima de " + Ba.v + " °C ou dispensar a desinfecção térmica" });
}
}
if (ka.tipo === "acumulacao" || ka.tipo === "solar") {
var Ea = $.legionela || {}, Fa = d(Ea.acumulacaoMin_C, null), Ga = aa.consulta("aq2020.legionela", { parametro: "desinfeccao_periodica" }, "item", "água quente — Legionella");
if (Fa != null && Ea.fonte) {
var Ha = ia == null ? null : ia >= Fa;
ca("aquecedor", "temperatura de acumulação contra Legionella (limite informado)", ia, Fa, "°C", Ha, [ia == null ? "pendente: temperatura do aquecedor" : ia + " °C " + (Ha ? "≥" : "<") + " " + Fa + " °C (informado pelo projetista: " + Ea.fonte + ")"], { doc: String(Ea.fonte), tipo: "informada pelo projetista", norma: "informado pelo projetista" }, null, true);
X(ba, "controle de Legionella", Fa + " °C na acumulação — informado pelo projetista (" + Ea.fonte + "); a NBR 5626:2020 remete à NBR 16824");
} else {
var Ia = h().consulta("aq.legionela.nbr16824", null, "valor");
aa.pendencia("aq.legionela.nbr16824", Ia.motivo + " — informe entrada.aguaQuente.legionela.acumulacaoMin_C COM a fonte (entrada.aguaQuente.legionela.fonte)", "água quente — Legionella");
ca("aquecedor", "controle de Legionella na acumulação (NBR 16824)", ia, null, "°C", null, ["pendente: a NBR 5626:2020 " + (Ga.ok ? Ga.valor : "6.16") + " manda evitar estagnação e permitir desinfecção, e remete as temperaturas à NBR 16824, que a biblioteca não tem"], Ga.ok ? Ga.fonte : null);
}
}
if (ka.tipo === "solar") N($, aa, ba, ca, function (mb, nb) { X(ba, mb, nb); }, da);
var Ja = aa.consulta("aq2020.isolamento", { parametro: "toda_extensao" }, "valor", "água quente — isolamento");
if (Ja.ok && c(ba.trechos).length) {
var Ka = $.isolamento === true, La = c($.isolamentoFalta);
ca("rede de água quente", "isolamento térmico em toda a extensão", Ka ? 1 : null, 1, "", Ka ? true : null, [Ka ? "isolamento em toda a extensão " + ($.fonteIsolamento || "declarado") + " (" + Ja.linha.item + ")" : (La.length ? "pendente: " + La.length + " trecho(s) de água quente sem isolamento no modelo (" + La.slice(0, 6).join(", ") + (La.length > 6 ? "…" : "") + ")" : "pendente: o modelo não informa o isolamento — declare entrada.aguaQuente.isolamento = true com a especificação") + " (" + Ja.linha.item + ")"], Ja.fonte);
if (!Ka) aa.pendencia("entrada.aguaQuente.isolamento", (La.length ? "isolamento térmico: " + La.length + " trecho(s) de água quente sem isolamento no modelo (" + La.slice(0, 6).join(", ") + (La.length > 6 ? "…" : "") + ")" : "isolamento térmico em toda a extensão da água quente não informado") + " (NBR 5626:2020 6.12.3)", "água quente — isolamento");
var Ma = aa.consulta("aq2020.isolamento", { parametro: "trecho_sem_recirculacao_m" }, "valor", "água quente — isolamento");
var Na = ba.recirculacao;
if (Ma.ok && Na && Na.maior && !Na.precisaRetorno && Na.maior.comprimento_m > d(Ma.valor, 0) && !Ka) u(ba.avisos, "aviso", "sem recirculação, trecho de " + e(Na.maior.comprimento_m) + " m após o aquecedor (> " + Ma.valor + " m): a norma recomenda isolar (" + Ma.linha.item + ")", [], { texto: "especificar isolamento" });
}
if (ka.tipo === "passagem") {
var Oa = aa.consulta("aq2020.aquecedor", { parametro: "dados_do_aquecedor" }, "valor", "água quente — aquecedor");
if (d(ja.pressaoMin_kpa, null) == null) { aa.pendencia("entrada.aguaQuente.aquecedor.pressaoMin_kpa", "pressão dinâmica mínima de operação do aquecedor (catálogo) não informada (NBR 5626:2020 6.13.1.3)", "água quente — aquecedor"); ca("aquecedor", "pressão mínima de funcionamento do aquecedor", null, null, "kPa", null, ["pendente: catálogo do aquecedor"], Oa.ok ? Oa.fonte : null); }
var Pa = d(ja.vazaoMin_l_min, null), Qa = ea.af ? c(ea.af.pontos).filter(function (mb) { return mb.famInst === ($.alimentacao || {}).entradaAF; })[0] : null;
if (Pa == null) { aa.pendencia("entrada.aguaQuente.aquecedor.vazaoMin_l_min", "vazão mínima de operação do aquecedor (catálogo) não informada (NBR 5626:2020 6.13.1.3)", "água quente — aquecedor"); ca("aquecedor", "vazão mínima de operação do aquecedor", null, null, "L/min", null, ["pendente: catálogo do aquecedor"], Oa.ok ? Oa.fonte : null); }
else {
var Ra = c(ba.pontos).map(function (mb) { return mb.vazao_ls; }).filter(function (mb) { return mb != null; });
if (Ra.length) { var Sa = Math.min.apply(null, Ra) * p, Ta = Sa >= Pa;
ca("aquecedor", "vazão mínima de operação do aquecedor", Sa, Pa, "L/min", Ta, ["menor vazão de um ponto sozinho " + e(Sa) + " L/min " + (Ta ? "≥" : "<") + " " + e(Pa) + " L/min do aquecedor (6.13.1.3)"], Oa.ok ? Oa.fonte : null, null, true);
if (!Ta) u(ba.avisos, "erro", "o aquecedor de passagem não acende com um ponto sozinho (" + e(Sa) + " < " + e(Pa) + " L/min)", [], { texto: "aquecedor com vazão mínima menor ou acumulação" }); }
}
void Qa;
}
if (ka.indireto === true) {
var Ua = aa.consulta("aq2020.aquecedor", { parametro: "valvula_alivio_descarga_maior_que_expansao" }, "item", "água quente — válvula de alívio");
var Va = aa.consulta("aq2020.aquecedor", { parametro: "valvula_descarga_dn_ge_orificio" }, "item", "água quente — válvula de alívio");
var Wa = $.fonteValvulaAlivio ? String($.fonteValvulaAlivio) : null;
if (Ua.ok) {
var Xa = d($.valvulaAlivio_l_h, null), Ya = ba.aquecimento ? d(ba.aquecimento.volumeAdotado_L, null) : null, Za = d(ka.tempoRecuperacao_h, null), _a = null;
if (Ya != null && Za != null && Za > 0 && ia != null && da.t_fria != null) _a = Ya * (g().agua(da.t_fria).rho / g().agua(ia).rho - 1) / Za;
if (_a != null) ba.aquecimento.expansaoVazao_l_h = _a;
if (Xa == null || !Wa || _a == null) {
if (Xa == null || !Wa) aa.pendencia("entrada.aguaQuente.valvulaAlivio_l_h", "vazão de descarga da válvula de alívio de pressão e temperatura " + (Xa == null ? "não informada" : "sem a fonte (entrada.aguaQuente.fonteValvulaAlivio)") + ": vem do catálogo da válvula, a NBR 5626:2020 " + Ua.linha.item + " não fixa número", "água quente — segurança");
if (_a == null) aa.pendencia("entrada.aguaQuente.aquecimento.volumeAdotado_L", "vazão da expansão volumétrica não calculada: falta o volume do reservatório e o tempo de recuperação (NBR 5626:2020 " + Ua.linha.item + ")", "água quente — segurança");
ca("aquecedor", "válvula de alívio de P/T (descarga)", Xa, _a, "L/h", null, ["pendente: descarga da válvula (catálogo, com fonte) e vazão da expansão volumétrica (" + Ua.linha.item + ")"], Ua.fonte);
} else ca("aquecedor", "válvula de alívio de P/T (descarga)", Xa, _a, "L/h", Xa > _a, [e(Xa) + " L/h " + (Xa > _a ? ">" : "≤") + " " + f(_a) + " L/h de expansão volumétrica = V·(ρf/ρq − 1)/tempo de recuperação (" + Ua.linha.item + "; descarga do catálogo: " + Wa + ")", "interpretação (" + Ua.linha.item + "): a vazão da expansão é a taxa NOMINAL de aquecimento (V·Δρ ÷ tempo de recuperação); em falha de termostato a taxa é a da potência total do aquecedor — confira no catálogo da válvula"], Ua.fonte, null, true);
}
if (Va.ok) {
var $a = d($.valvulaAlivioDescarga_mm, null), ab = d($.valvulaAlivioOrificio_mm, null);
if ($a == null || ab == null || !Wa) {
aa.pendencia("entrada.aguaQuente.valvulaAlivioDescarga_mm", "diâmetro da tubulação de descarga e do orifício da válvula de alívio (catálogo, com fonte) não informados (NBR 5626:2020 " + Va.linha.item + ")", "água quente — segurança");
ca("aquecedor", "válvula de alívio de P/T (DN da descarga)", $a, ab, "mm", null, ["pendente: diâmetros da válvula (catálogo, com fonte) (" + Va.linha.item + ")"], Va.fonte);
} else ca("aquecedor", "válvula de alívio de P/T (DN da descarga)", $a, ab, "mm", $a >= ab, [$a + " mm " + ($a >= ab ? "≥" : "<") + " orifício " + ab + " mm (" + Va.linha.item + "; " + Wa + ")"], Va.fonte, null, true);
}
}
if ((ka.tipo === "acumulacao" || ka.tipo === "solar") && ba.aquecimento && ba.aquecimento.volumeAdotado_L != null && ia != null && da.t_fria != null) {
var bb = aa.consulta("aq2020.aquecedor", { parametro: "af_alimentacao_reservatorio" }, "valor", "água quente — alimentação do reservatório");
var cb = g(), db = ba.aquecimento.volumeAdotado_L * (cb.agua(da.t_fria).rho / cb.agua(ia).rho - 1);
ba.aquecimento.expansaoTermica_L = db;
if (bb.ok) u(ba.avisos, "aviso", "trecho horizontal de AF que alimenta o reservatório de AQ: sem isolamento, de material resistente à água quente, com volume ≥ " + e(db) + " L (expansão de " + ba.aquecimento.volumeAdotado_L + " L de " + da.t_fria + " a " + ia + " °C) — NBR 5626:2020 " + bb.linha.item, [], { texto: "especificar o trecho na prancha" });
}
var eb = ea.af;
if (eb) {
var fb = aa.consulta("aq2020.aquecedor", { parametro: "af_aquecedor_sem_valvula_descarga" }, "valor", "água quente — escaldamento");
var gb = {}; c(eb.trechos).forEach(function (mb) { if (mb.para) gb[mb.para] = mb; });
var hb = {}; c(fa && fa.trechos).forEach(function (mb) { hb[mb.id] = mb.aplicacao; });
var ib = eb.alimentacao ? eb.alimentacao.no : null;
function cam(mb) { var nb = [], ob = 0; while (mb !== ib && gb[mb] && ob++ <= c(eb.trechos).length) { var pb = gb[mb]; nb.push(pb); mb = pb.de; } return nb; }
function conta(mb) { return mb.de !== ib && hb[mb.id] !== "reservacao"; }
var jb = c(eb.pontos).filter(function (mb) { return mb.famInst === ($.alimentacao || {}).entradaAF || c(ba.pontos).some(function (nb) { return nb.famInst === mb.famInst; }); });
var kb = c(eb.pontos).filter(function (mb) { return mb.aparelho === "bacia_valvula"; });
var lb = [];
kb.forEach(function (mb) {
var nb = {}; cam(mb.no).filter(conta).forEach(function (ob) { nb[ob.aresta || ob.id] = ob.id; });
jb.forEach(function (ob) { var pb = cam(ob.no).filter(conta).filter(function (qb) { return nb[qb.aresta || qb.id]; }); if (pb.length) lb.push({ valvula: mb.famInst, quente: ob.famInst, trechos: pb.map(function (qb) { return qb.id; }) }); });
});
if (kb.length && jb.length && fb.ok) {
ca("rede de água fria", "válvula de descarga fora da AF do aquecedor/misturador", lb.length, 0, "", lb.length === 0, [lb.length ? lb.map(function (mb) { return "válvula " + mb.valvula + " e " + mb.quente + " pelos trechos " + mb.trechos.join(", "); }).join("; ") + " (" + fb.linha.item + ")" : "nenhuma válvula de descarga na AF do aquecedor/misturador, fora do barrilete (" + fb.linha.item + ")"], fb.fonte);
lb.forEach(function (mb) { u(ba.avisos, "erro", "a válvula de descarga " + mb.valvula + " é alimentada pela mesma AF de " + mb.quente + " (risco de escaldamento, NBR 5626:2020 " + fb.linha.item + ")", [mb.valvula, mb.quente].concat(mb.trechos), { texto: "coluna/ramal exclusivo para as válvulas de descarga, saindo do barrilete" }); });
X(ba, "6.10.4.1 na rede", "o barrilete (trecho que sai do reservatório ou marcado 'reservacao') é comum; qualquer outro trecho compartilhado entre válvula de descarga e aquecedor/misturador reprova");
}
}
}
function X($, aa, ba) { if (!$.premissas.some(function (ca) { return ca.item === aa; })) $.premissas.push({ item: aa, valor: ba, origem: "padrao_motor" }); }
function Y($, aa, ba, ca) {
ba = ba || {};
var da = [], ea = [];
if (!$ || !aa) return { lista: da, verificacoes: ea };
var fa = {}; c($.pontos).forEach(function (ja) { fa[ja.famInst] = ja; });
var ga = null, ha = null, ia = h().consulta("aq.misturador.diferenca_max_kpa", null, "valor");
if (ia.ok) { ca.consulta("aq.misturador.diferenca_max_kpa", null, "valor", "água quente — misturadores"); ga = d(ia.valor, null); ha = ia.fonte; }
else if (d(ba.difPressaoMisturador_kpa, null) != null && ba.fonteDifPressao) { ga = d(ba.difPressaoMisturador_kpa, null); ha = { doc: String(ba.fonteDifPressao), tipo: "informada pelo projetista", norma: "informado pelo projetista" }; }
c(aa.pontos).forEach(function (ja) {
var ka = fa[ja.famInst]; if (!ka) return;
var la = { famInst: ja.famInst, aparelho: ja.aparelho, pAF_kpa: ka.pressaoDinamica_kpa, pAQ_kpa: ja.pressaoDinamica_kpa, dif_kpa: null, limite_kpa: ga };
var ma = "aq-m" + ea.length, na = { id: ma, sistema: "agua_quente", alvo: ja.famInst, nome: "misturador: diferença de pressão água fria × quente", unidade: "kPa", fonte: ha };
if (ka.pressaoDinamica_kpa == null || ja.pressaoDinamica_kpa == null) { na.valor = null; na.limite = ga; na.ok = null; na.eta = null; na.status = "pendente"; na.passos = ["pendente: pressão da água fria ou da quente no ponto não calculada"]; }
else {
la.dif_kpa = Math.abs(ka.pressaoDinamica_kpa - ja.pressaoDinamica_kpa);
na.valor = la.dif_kpa; na.limite = ga;
var oa = "p AF = " + e(ka.pressaoDinamica_kpa) + " kPa; p AQ = " + e(ja.pressaoDinamica_kpa) + " kPa; |Δp| = " + e(la.dif_kpa) + " kPa";
if (ga == null) {
var pa = ca.consulta("aq2020.misturador", { parametro: "pressoes_proximas" }, "item", "água quente — misturadores");
na.ok = null; na.eta = null; na.status = "pendente"; if (pa.ok) na.fonte = pa.fonte;
na.passos = [oa, "pendente: a NBR 5626:2020 " + (pa.ok ? pa.valor : "6.9.5") + " pede pressões próximas entre AF e AQ mas não fixa a diferença em kPa (informe entrada.aguaQuente.difPressaoMisturador_kpa com a fonte)"];
}
else { na.ok = la.dif_kpa <= ga; na.eta = ga > 0 ? la.dif_kpa / ga : null; na.status = na.ok ? "ok" : "reprovado"; na.passos = [oa + (na.ok ? " ≤ " : " > ") + e(ga) + " kPa"]; }
}
la.status = na.status; da.push(la); ea.push(na);
});
if (ea.some(function (ja) { return ja.status === "pendente" && ja.passos.length > 1; })) ca.pendencia("aq.misturador.diferenca_max_kpa", (ia.motivo || "sem fonte") + " — informe entrada.aguaQuente.difPressaoMisturador_kpa COM a fonte (entrada.aguaQuente.fonteDifPressao)", "misturadores");
return { lista: da, verificacoes: ea };
}
function Z($) {
var aa = $ && $.alimentacao ? $.alimentacao.no : null; if (!aa) return null;
var ba = c($.trechos).filter(function (ca) { return ca.de === aa; });
if (!ba.length || ba.some(function (ca) { return ca.vazao_ls == null; })) return null;
return { vazao_ls: ba.reduce(function (ca, da) { return ca + da.vazao_ls; }, 0), peso: ba.reduce(function (ca, da) { return ca + d(da.somaPesos, 0); }, 0) };
}
var _ = { VERSAO: 1, FONTES_VAZAO: s, TUBO_CATALOGO: r, calcular: D, misturadores: Y, demanda: Z, pressaoServico: S };
a.HidAQ = _;
if (typeof module !== "undefined" && module.exports) module.exports = _;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
