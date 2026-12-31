/*RA:0c3a0c7de4fad4ba29abe6eb5b64cf0e:ca3f9bfd055075e12878b5f5eb6651c8*/
(function (a) {
"use strict";
function b($, aa) { if (a[$]) return a[$]; if (typeof require === "function") { try { return require(aa); } catch (ba) {} } return null; }
function c() { return b("HidNormas", "./hidnormas.js"); }
function d() { return b("HidKit", "./hidkit.js"); }
function e() { return b("HidFamilias", "./hidfamilias.js"); }
function f() { return b("BimInst", "./biminst.js"); }
function g($) { return Array.isArray($) ? $ : []; }
function h($, aa) { if ($ === null || $ === undefined || $ === "") return aa; var ba = Number($); return isFinite(ba) ? ba : aa; }
function i($) { return $ == null ? "" : String($); }
function j($) { return i($).toLowerCase().normalize ? i($).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "") : i($).toLowerCase(); }
var k = 10000;
function l($) { return Math.round($ * k) / k; }
function m($) { return $ == null || !isFinite($) ? "?" : (Math.round($ * 100) / 100).toFixed(2).replace(".", ","); }
function n($) { return $ == null || !isFinite($) ? String($) : String(Math.round($ * 100) / 100).replace(".", ","); }
function o($) { return $ == null || !isFinite($) ? "?" : String(Math.round($)); }
var p = 1e-6;
var q = 0.05;
var r = 0.05;
var s = 20;
var t = 0.1;
var u = 0.15;
var v = 3;
var w = "NBR 13103:2024 (6ª ed. = 2020 + Emenda 1, lida e conferida; cópia não licenciada, só os valores)";
var x = 3600 / 4.1868;
var y = 10000;
function z($) { var aa = c(); if (!aa) return null; var ba = aa.consulta("gas13103.limites", { parametro: $ }, "valor"); return ba && ba.ok ? { v: h(ba.valor, null), item: ba.linha.item, texto: ba.linha.texto } : null; }
function A($) { var aa = c(), ba = aa ? aa.fonte($) : null; return ba ? ba.doc + (ba.exemplarLicenciado === false ? " (valores; exemplar não licenciado à RA)" : "") : "ABNT NBR 13103:2024 (fora da biblioteca)"; }
function B($, aa) { var ba = c(); return ba ? g(ba.linhas($, aa)) : []; }
function C($) {
var aa = i($).toUpperCase().replace(/\s+/g, ""), ba = B("gas13103.tipos");
if (!aa) return null;
function ca(ha) {
var ia = ba.filter(function (ka) { return ka.tipo === ha; })[0]; if (ia) return ia;
var ja = ha.replace(/AS$/, "");
if (/^A[123]?$/.test(ja)) return ba.filter(function (ka) { return ka.tipo === (ja.length > 1 ? ja : "A1"); })[0] || null;
if (/^C$/.test(ha)) return ba.filter(function (ka) { return ka.tipo === "C1"; })[0] || null;
return null;
}
var da = aa.split("/"), ea = da.map(ca);
if (ea.some(function (ha) { return !ha; })) return { tipo: aa, grupo: null, desconhecido: true };
var fa = ea[0].grupo, ga = ea[0].exaustao;
if (ea.some(function (ha) { return ha.grupo !== fa || ha.exaustao !== ga; })) return { tipo: aa, grupo: null, ambiguo: true };
return { tipo: aa, grupo: fa, exaustao: ga, as: da.every(function (ha) { return /^A[123]?AS$/.test(ha); }), b11sensor: da.every(function (ha) { return ha === "B11AS" || ha === "B11BS"; }) };
}
function D($, aa) {
var ba = j(i($) + " " + i(aa));
if (!ba.trim()) return null;
if (/banh|\bwc\b|lavabo|sanit|sauna|toalete|vestiario|ducha/.test(ba)) return "sanitario";
if (/kitnet|kitinete|studio|estudio|loft|conjugad|quitinete/.test(ba)) return "multiuso_com_leito";
if (/dorm|quarto|suite|leito|enfermaria/.test(ba)) return "dormitorio";
if (/escada|rota de fuga|saida de emergencia/.test(ba)) return "escada_rota_fuga";
if (/\bsala\b|estar|jantar|escrit|estudo|\bhome\b|living|\btv\b|biblio|office/.test(ba)) return "permanencia";
if (/varanda|sacada|terraco|extern|quintal|abrigo|area tecnica externa|deck|pergolado/.test(ba)) return "externo";
if (/cozinha|copa|servico|lavander|\ba\.? ?s\.?\b|area tecnica|gourmet|churrasq|garagem|deposito|despensa/.test(ba)) return "servico";
return "outro";
}
var E = { sanitario: "instalação sanitária", dormitorio: "ambiente de permanência prolongada com leito", multiuso_com_leito: "ambiente multiuso com leito", permanencia: "ambiente de permanência prolongada", escada_rota_fuga: "escada/rota de fuga", externo: "ambiente externo", servico: "ambiente interno de serviço", outro: "ambiente interno" };
function F($, aa) { var ba = false; for (var ca = 0, da = aa.length - 1; ca < aa.length; da = ca++) { var ea = aa[ca], fa = aa[da]; if (((ea.z > $.z) !== (fa.z > $.z)) && ($.x < (fa.x - ea.x) * ($.z - ea.z) / (fa.z - ea.z) + ea.x)) ba = !ba; } return ba; }
function G($, aa, ba) {
return g($ && $.ambientes).filter(function (ca) { var da = ca && ca.calc; if (!da || g(da.contorno).length < 3) return false; if (ba != null && da.base != null && (ba < h(da.base, 0) - p || (da.topo != null && ba > h(da.topo, 0) + p))) return false; return F(aa, da.contorno); })[0] || null;
}
function H($, aa) { try { return $ ? $(aa.famId, aa.tipoId, aa.inst || {}) : null; } catch (ba) { return null; } }
function I($, aa) {
var ba = [];
g($ && $.familias).forEach(function (ca) {
var da = H(aa, ca), ea = (da && da.valores) || {};
if (!Object.prototype.hasOwnProperty.call(ea, "Tipo_NBR13103")) return;
var fa = e() && e().porId ? e().porId(ca.famId) : null, ga = !!fa && g(fa.sistemas).indexOf("agua_quente") >= 0;
var ha = da && da.caixa ? da.caixa : null, ia = h(ca.rotY, 0), ja = C(ea.Tipo_NBR13103);
ba.push({ id: String(ca.id), f: ca, famId: ca.famId, nome: fa ? fa.nome : ca.famId, valores: ea, caixa: ha, rot: ia, aquecedor: ga, passagem: ga && !/boiler|acumula/.test(String(ca.famId)),
tipo: ja, potencia: h(ea.Potencia_kW, 0) > 0 ? h(ea.Potencia_kW, 0) : null, chamine_mm: h(ea.Chamine_diametro_mm, 0) > 0 ? h(ea.Chamine_diametro_mm, 0) : null,
saida: /cobert/i.test(i(ea.Chamine_saida)) ? "cobertura" : "fachada", tensao: i(ea.Tensao_V),
frente: { x: Math.sin(ia), z: Math.cos(ia) } });
});
return ba;
}
function J($, aa, ba, ca) { var da = Math.cos($.rot), ea = Math.sin($.rot); return { x: l(h($.f.x, 0) + aa * da + ca * ea), y: l(h($.f.y, 0) + ba), z: l(h($.f.z, 0) - aa * ea + ca * da) }; }
function K($) { var aa = $.caixa || { x0: 0, x1: 0, y0: 0, y1: 0, z0: 0, z1: 0 }; return J($, (aa.x0 + aa.x1) / 2, (aa.y0 + aa.y1) / 2, (aa.z0 + aa.z1) / 2); }
function L($) { var aa = $.caixa || { z1: 0 }; return J($, 0, ((aa.y0 || 0) + (aa.y1 || 0)) / 2, h(aa.z1, 0) + r); }
function M($, aa) { var ba = d(); if (!ba || !ba._int) return null; var ca = f(), da = ca ? ca.TOL : p; return ba._int.paredeDe($, { x: h(aa.f.x, 0) - aa.frente.x * da, z: h(aa.f.z, 0) - aa.frente.z * da }, h(aa.f.y, 0) + (aa.caixa ? (aa.caixa.y0 + aa.caixa.y1) / 2 : 0)); }
function N($, aa, ba) { var ca = d(); if (!ca || !ca._int) return null; var da = ca._int.pisoDe($, aa, ba.f, null); return da && da.ok ? da.y : null; }
function O($, aa, ba) {
var ca = g($ && $.instalacoes && $.instalacoes.trechos).map(function (ea) { return { id: String(ea.id), sistema: ea.sistema, p1: ea.p1, p2: ea.p2 }; });
g(aa).forEach(function (ea) { if (ea && ea.op === "trecho" && ea.p1 && ea.p2) ca.push({ id: String(ea.id), sistema: ea.sistema, p1: ea.p1, p2: ea.p2 }); });
var da = g($ && $.instalacoes && $.instalacoes.acessorios).filter(function (ea) { return /registro/.test(i(ea.acessorio)); }).map(function (ea) { return { trecho: String(ea.trecho), novo: ea.novoId != null ? String(ea.novoId) : null, a: ea.a, b: ea.b }; });
g(ba).forEach(function (ea) { if (ea && ea.op === "acessorio" && /registro/.test(i(ea.famId) + i(ea.acessorio))) da.push({ trecho: String(ea.trecho), novo: ea.novoId != null ? String(ea.novoId) : null, x: ea.x, y: ea.y, z: ea.z }); });
return { T: ca, Ac: da };
}
function P($, aa) { var ba = $.x - aa.x, ca = $.y - aa.y, da = $.z - aa.z; return Math.sqrt(ba * ba + ca * ca + da * da); }
function Q($, aa) { var ba = $.x - aa.x, ca = $.z - aa.z; return Math.sqrt(ba * ba + ca * ca); }
function R($, aa, ba) {
var ca = f(), da = ca ? ca.TOL_CONECTOR || ca.TOL : p, ea = {}, fa = aa, ga = [], ha = 0;
function ia(ma, na) { return P(ma.p1, na) <= da ? ma.p2 : (P(ma.p2, na) <= da ? ma.p1 : null); }
while (ha++ < $.T.length + 1) {
var ja = $.T.filter(function (ma) { return ma.sistema === ba && !ea[ma.id] && ia(ma, fa); });
if (ja.length !== 1) break;
var ka = ja[0]; ea[ka.id] = 1; ga.push(ka.id); fa = ia(ka, fa);
var la = $.T.filter(function (ma) { return ma.sistema === ba && !ea[ma.id] && ia(ma, fa); });
if (la.length > 1) break;
}
if (!ga.length) return null;
return $.Ac.some(function (ma) { return ga.indexOf(ma.trecho) >= 0 || (ma.novo && ga.indexOf(ma.novo) >= 0); });
}
function S($) {
$ = $ || {};
var aa = $.estado || {}, ba = $.avaliarFam, ca = $.parametros || {}, da = { aparelhos: [], ambientes: [], achados: [], decisoes: [] };
var ea = d(), fa = c(); if (!fa) { da.achados.push(oa("gas.sem_norma", "pendencia", "", "Norma de gás não carregada", "a tabela da NBR 13103 (HidNormas) não carregou: nada conferido", [], null)); return da; }
var ga = I(aa, ba); da.aparelhos = ga.map(function (Pa) { return { id: Pa.id, tipo: Pa.tipo ? Pa.tipo.tipo : "", potencia_kW: Pa.potencia }; });
if (!ga.length) return da;
var ha = ea && ea._int ? ea._int.paredes(aa) : [];
var ia = O(aa, $.trechos, $.acessorios);
var ja = ea && ea._int ? function (Pa) { return ea._int.conectores(ba, Pa); } : function () { return []; };
var ka = null; try { var la = b("HidRota", "./hidrota.js"); ka = la && la.obstaculosDoBim ? la.obstaculosDoBim(aa, ba) : null; } catch (Pa) { ka = null; }
var ma = g(ka && ka.aberturas), na = {}; g(aa.familias).forEach(function (Pa) { na[String(Pa.id)] = Pa; });
function oa(Pa, Qa, Ra, Sa, Ta, Ua, Va, Wa, Xa) {
if (/NBR 13103/.test(Ta)) Ta = Ta + " [" + w + "]";
return { chave: Pa === "gas.local" ? "ta.aquecedor_local" : "ta." + Pa, regra: Pa, gravidade: Qa, item: Ra || "", titulo: Sa, texto: Ta, porque: "", fonte: A("gas13103.limites") + (Ra ? ", " + Ra : ""),
elementos: g(Ua).map(String), corrigir: Va || null, valores: Wa || {}, ponto: Xa || null };
}
function pa(Pa) { da.achados.push(Pa); return Pa; }
var qa = {};
ga.forEach(function (Pa) {
var Qa = L(Pa), Ra = K(Pa).y, Sa = G(aa, Qa, Ra), Ta = null, Ua = false;
if (Sa) Ta = D(Sa.nome, Sa.ocupacao);
if (!Sa || !Ta) {
var Va = g(aa.familias).filter(function (Xa) {
if (!/^hid-(bacia|chuveiro|banheira|bide)/.test(String(Xa.famId))) return false;
var Ya = { x: h(Xa.x, 0), y: 0, z: h(Xa.z, 0) };
if (Math.abs(h(Xa.y, 0) - h(Pa.f.y, 0)) > v) return false;
return !ha.some(function (Za) { if (Ra < Za.base - p || Ra > Za.topo + p) return false; return W(Qa, Ya, Za.p1, Za.p2) < Za.esp / 2 - p; });
});
if (Va.length) { Ta = "sanitario"; Ua = Va.map(function (Xa) { return String(Xa.id); }); }
}
Pa.ambiente = Sa; Pa.classe = Ta; Pa.inferido = Ua; Pa.piso = N(aa, ba, Pa);
var Wa = Sa ? String(Sa.id) : "_sem_" + Pa.id; (qa[Wa] = qa[Wa] || { amb: Sa, aps: [] }).aps.push(Pa);
});
ga.forEach(function (Pa) {
if (!Pa.tipo) pa(oa("gas.tipo", "pendencia", "Anexo A", "Tipo do aparelho a gás sem fonte", Pa.nome + " " + Pa.id + ": a ficha não diz o tipo quanto à exaustão (A, B11, B22, B23, C) — informe o parâmetro Tipo_NBR13103 do tipo (Anexo A da NBR 13103); sem ele local, ventilação e exaustão não são conferidos", [Pa.id], null));
else if (Pa.tipo.desconhecido || Pa.tipo.ambiguo) pa(oa("gas.tipo", "pendencia", "Anexo A", "Tipo do aparelho a gás não reconhecido", Pa.nome + " " + Pa.id + ": tipo \"" + Pa.tipo.tipo + "\" " + (Pa.tipo.ambiguo ? "mistura grupos diferentes" : "fora do Anexo A") + " — corrija o parâmetro Tipo_NBR13103", [Pa.id], null));
if (Pa.potencia == null) pa(oa("gas.potencia", "pendencia", "5.1", "Potência do aparelho a gás sem fonte", Pa.nome + " " + Pa.id + ": potência nominal (kW) não informada na ficha — informe Potencia_kW; sem ela potência por ambiente, ventilação e exaustão não são conferidas", [Pa.id], null));
});
var ra = B("gas13103.local");
ga.forEach(function (Pa) {
if (!Pa.classe || !Pa.tipo || !Pa.tipo.grupo) return;
var Qa = ra.filter(function (Wa) { return Wa.classe === Pa.classe && (Wa.aparelho === "todos" || (Wa.aparelho === "aquecedor" && Pa.aquecedor)); });
var Ra = Qa.filter(function (Wa) { return i(Wa.gruposPermitidos).split(",").map(function (Xa) { return Xa.trim(); }).indexOf(Pa.tipo.grupo) < 0; });
if (!Ra.length) return;
var Sa = Ra.sort(function (Wa, Xa) { return (Xa.aparelho === "aquecedor") - (Wa.aparelho === "aquecedor"); })[0];
var Ta = e() && e().porId ? e().porId(Pa.famId) : null, Ua = Ta ? g(Ta.tipos).filter(function (Wa) { var Xa = C(Wa.valores && Wa.valores.Tipo_NBR13103); return Xa && Xa.grupo === "C"; })[0] : null;
var Va = Pa.ambiente ? "\"" + i(Pa.ambiente.nome || Pa.ambiente.id) + "\"" : "o cômodo de " + g(Pa.inferido).join(", ") + " (banheiro, inferido pelas louças: delimite o ambiente)";
pa(oa("gas.local", "erro", Sa.item, "Aparelho a gás em local proibido",
"Aquecedor a gás " + Pa.id + " (tipo " + Pa.tipo.tipo + ") em " + Va + " — " + E[Pa.classe] + ": " + Sa.texto + " (NBR 13103:2024 " + Sa.item + "). " + (Ua ? "Troque pelo tipo estanque (C) do catálogo ou mude o aparelho para a área de serviço / varanda técnica." : "Não há modelo tipo C (estanque) nesta família: mude o aparelho para a área de serviço / varanda técnica ventilada."),
[Pa.id].concat(g(Pa.inferido)).concat(Pa.ambiente ? [String(Pa.ambiente.id)] : []), Ua ? { tipo: "ops", ops: [{ op: "instancia", id: Pa.f.id, tipoId: Ua.id }], texto: "trocar pelo " + Ua.nome + " (tipo C, estanque)" } : null,
{ classe: Pa.classe, tipo: Pa.tipo.tipo }));
});
var sa = {}; ["potencia_max_ambiente", "tipoA_interno_potencia_max", "extracao_coef_area", "extracao_coef_potencia", "tabela1_limite_potencia", "tabela1_volume_ate_limite", "tabela1_desconto_acima", "avu_fator", "avu_min", "abertura_superior_min", "abertura_inferior_fracao",
"aquecedor_tipoA_sem_AS_max", "aquecedor_tipoA_com_AS_max", "dispensa_vent_tipoA_m3_por_kW", "dispensa_vent_tipoA_volume_min", "dispensa_vent_tipoB_m3_por_kW", "b11_interno_volume_min", "b2_interno_volume_min", "b2_interno_avu_min",
"abertura_superior_altura_min", "abertura_inferior_altura_max", "externo_abertura_min_por_aparelho", "externo_abertura_fracao_parede"].forEach(function (Pa) { sa[Pa] = z(Pa); });
function ta(Pa) { return sa[Pa] ? sa[Pa].v : null; }
Object.keys(qa).forEach(function (Pa) {
var Qa = qa[Pa], Ra = Qa.aps.filter(function (tb) { return tb.tipo && tb.tipo.grupo && tb.classe !== "externo"; }), Sa = Qa.amb, Ta = Qa.aps.map(function (tb) { return tb.id; });
var Ua = Sa ? "ambiente \"" + i(Sa.nome || Sa.id) + "\"" : "o ambiente do aparelho " + Ta.join(", ");
var Va = Qa.aps.some(function (tb) { return tb.potencia == null; });
var Wa = Qa.aps.reduce(function (tb, ub) { return tb + h(ub.potencia, 0); }, 0), Xa = Qa.aps.filter(function (tb) { return tb.tipo && tb.tipo.grupo === "A"; }).reduce(function (tb, ub) { return tb + h(ub.potencia, 0); }, 0);
var Ya = Qa.aps.some(function (tb) { return tb.classe === "externo"; });
var Za = { ambiente: Sa ? String(Sa.id) : null, aparelhos: Ta, potencia_kW: Wa, classe: Qa.aps[0].classe };
da.ambientes.push(Za);
if (ta("potencia_max_ambiente") != null && Wa > ta("potencia_max_ambiente") + p) pa(oa("gas.potencia_ambiente", "erro", sa.potencia_max_ambiente.item, "Potência a gás acima do limite do ambiente", Ua + ": " + m(Wa) + " kW de aparelhos a gás > " + m(ta("potencia_max_ambiente")) + " kW (NBR 13103:2024 " + sa.potencia_max_ambiente.item + ") — acima disso é projeto específico; separe os aparelhos em ambientes diferentes", Ta.concat(Sa ? [String(Sa.id)] : []), null, { potencia_kW: Wa }));
if (Xa > 0 && ta("tipoA_interno_potencia_max") != null && Xa > ta("tipoA_interno_potencia_max") + p && !Ya) {
var _a = Sa && Sa.calc ? h(Sa.calc.area, null) : null, $a = _a != null ? ta("extracao_coef_area") * _a + ta("extracao_coef_potencia") * Xa : null;
pa(oa("gas.tipoA_potencia", "erro", sa.tipoA_interno_potencia_max.item, "Aparelhos tipo A acima do limite em ambiente interno", Ua + ": " + m(Xa) + " kW de aparelhos tipo A > " + m(ta("tipoA_interno_potencia_max")) + " kW (NBR 13103:2024 " + sa.tipoA_interno_potencia_max.item + ") — exige extração mecânica " + ($a != null ? "q = " + o($a) + " m³/h (10·A + 2·ΣQnA)" : "q = 10·A + 2·ΣQnA (área do ambiente não delimitada)") + " com corte automático do gás na falha da extração, ou aparelho com duto (B/C)", Ta, null, { potenciaA_kW: Xa, extracao_m3h: $a }));
}
Qa.aps.forEach(function (tb) {
if (!tb.aquecedor || !tb.tipo || tb.tipo.grupo !== "A" || tb.potencia == null || Ya) return;
var ub = tb.tipo.as ? "aquecedor_tipoA_com_AS_max" : "aquecedor_tipoA_sem_AS_max";
if (ta(ub) != null && tb.potencia > ta(ub) + p) pa(oa("gas.aquecedor_tipoA", "erro", sa[ub].item, "Aquecedor tipo A acima da potência permitida em ambiente interno", "Aquecedor " + tb.id + " tipo " + tb.tipo.tipo + " de " + m(tb.potencia) + " kW em ambiente interno: máximo " + m(ta(ub)) + " kW " + (tb.tipo.as ? "com" : "sem") + " sensor AS (NBR 13103:2024 " + sa[ub].item + ") — use aquecedor com duto de exaustão (B) ou estanque (C)", [tb.id], null, { potencia_kW: tb.potencia, limite_kW: ta(ub) }));
});
if (!Ra.length) {
if (Ya) pa(oa("gas.externo", "pendencia", sa.externo_abertura_min_por_aparelho ? sa.externo_abertura_min_por_aparelho.item : "6.2.3.1", "Ambiente externo: abertura para o exterior a conferir", Ua + " (externo): a abertura para o exterior precisa de ≥ " + o(ta("externo_abertura_fracao_parede")) + " % da parede de divisa e ≥ " + m(ta("externo_abertura_min_por_aparelho") * Qa.aps.length) + " m² (" + m(ta("externo_abertura_min_por_aparelho")) + " m² por aparelho) — o modelo não mede a abertura da varanda; confira na planta", Ta, null, {}));
return;
}
var ab = Sa && Sa.calc ? h(Sa.calc.volume, null) : null;
var bb = Ra.some(function (tb) { return tb.tipo.grupo === "A"; }), cb = Ra.some(function (tb) { return tb.tipo.exaustao === "natural"; }), db = Ra.some(function (tb) { return tb.tipo.exaustao === "forcada"; }), eb = Ra.every(function (tb) { return tb.tipo.grupo === "C"; });
if (eb) { da.decisoes.push({ id: "gas.tipoC", texto: Ua + ": só aparelhos tipo C (estanque) — sem volume mínimo nem área de ventilação (NBR 13103:2024 6.5.2)." }); return; }
var fb = null, gb = null;
if (bb && ta("tabela1_limite_potencia") != null) { fb = Xa <= ta("tabela1_limite_potencia") + p ? ta("tabela1_volume_ate_limite") : Xa - ta("tabela1_desconto_acima"); gb = sa.tabela1_volume_ate_limite.item; }
if (cb && ta("b11_interno_volume_min") != null && (fb == null || ta("b11_interno_volume_min") > fb)) { fb = ta("b11_interno_volume_min"); gb = sa.b11_interno_volume_min.item; }
if (db && ta("b2_interno_volume_min") != null && (fb == null || ta("b2_interno_volume_min") > fb)) { fb = ta("b2_interno_volume_min"); gb = sa.b2_interno_volume_min.item; }
Ra.forEach(function (tb) { if (tb.tipo.exaustao === "natural" && !tb.tipo.b11sensor) pa(oa("gas.b11_sensor", "erro", "6.3.2.1", "B11 em ambiente interno sem sensor", "Aquecedor " + tb.id + " tipo " + tb.tipo.tipo + " em ambiente interno: a NBR 13103:2024 (6.3.2.1) só admite B11AS (sensor de contaminação) ou B11BS (supervisor de exaustão) — confirme o sensor na ficha do fabricante (Tipo_NBR13103 = B11AS ou B11BS) ou instale em compartimento exclusivo (6.3.2.2) / área externa", [tb.id], null, { tipo: tb.tipo.tipo })); });
if (ab == null) {
pa(oa("gas.volume", "pendencia", gb || "6", "Volume do ambiente do aparelho a gás sem dado", Ua + ": " + (Sa ? "o ambiente não tem volume calculado (delimite-o por paredes e piso/forro)" : "o aparelho não está num ambiente delimitado do modelo") + " — volume mínimo exigido " + m(fb) + " m³ (NBR 13103:2024 " + (gb || "6") + "); a dispensa de ventilação (6.1) e a área de ventilação não foram conferidas", Ta, null, { volumeMin_m3: fb }));
} else {
Za.volume_m3 = ab;
if (fb != null && ab < fb - p) pa(oa("gas.volume", "erro", gb, "Volume do ambiente insuficiente para o aparelho a gás", Ua + ": volume de " + m(ab) + " m³ < " + m(fb) + " m³ exigidos (NBR 13103:2024 " + gb + ") — faltam " + m(fb - ab) + " m³; mude o aparelho para um ambiente maior ou use aparelho estanque (C)", Ta.concat(Sa ? [String(Sa.id)] : []), null, { volume_m3: ab, volumeMin_m3: fb, falta_m3: fb - ab }));
}
if (Va) return;
var hb = bb && ab != null && ta("dispensa_vent_tipoA_m3_por_kW") != null && ab / Wa >= ta("dispensa_vent_tipoA_m3_por_kW") - p && ab >= ta("dispensa_vent_tipoA_volume_min") - p;
var ib = !bb && ab != null && ta("dispensa_vent_tipoB_m3_por_kW") != null && ab / Wa >= ta("dispensa_vent_tipoB_m3_por_kW") - p;
if (hb || ib) { da.decisoes.push({ id: "gas.ventilacao_dispensada", texto: Ua + ": V/ΣP = " + m(ab / Wa) + " m³/kW ≥ " + m(hb ? ta("dispensa_vent_tipoA_m3_por_kW") : ta("dispensa_vent_tipoB_m3_por_kW")) + " m³/kW — dispensa a ventilação mínima (NBR 13103:2024 6.1, ambiente não estanque)." }); return; }
var jb = {};
if (bb || cb) {
var kb = Math.max(ta("avu_fator") * Wa, ta("avu_min"));
jb = { tipo: "duas", avu: kb, sup: ta("abertura_superior_min"), inf: kb * ta("abertura_inferior_fracao") / 100, item: bb ? "6.2.2.1" : "6.3.2.1" };
} else {
var lb = Ra.reduce(function (tb, ub) { var vb = h(ub.chamine_mm, 0) / 10; return tb + Math.PI * vb * vb / 4; }, 0);
jb = { tipo: "uma", avu: Math.max(lb, ta("b2_interno_avu_min")), item: "6.4.2.1", saidas: lb, semDiametro: Ra.some(function (tb) { return tb.chamine_mm == null; }) };
}
Za.ventilacao = jb;
var mb = Qa.aps[0].piso != null ? Qa.aps[0].piso : (Sa && Sa.calc ? h(Sa.calc.base, 0) : 0);
var nb = U(Sa, ma, na, ba, ca.ventilacoes);
var ob = nb.filter(function (tb) { return tb.posicao === "superior" || (tb.posicao == null && tb.y0 != null && tb.y0 - mb >= ta("abertura_superior_altura_min") - p); }).reduce(function (tb, ub) { return tb + ub.area; }, 0);
var pb = nb.filter(function (tb) { return tb.posicao === "inferior" || (tb.posicao == null && tb.y1 != null && tb.y1 - mb <= ta("abertura_inferior_altura_max") + p); }).reduce(function (tb, ub) { return tb + ub.area; }, 0);
var qb = nb.reduce(function (tb, ub) { return tb + ub.area; }, 0);
Za.ventilacaoModelo = { superior_cm2: ob, inferior_cm2: pb, total_cm2: qb };
var rb = jb.tipo === "duas" ? "AVu = 21,5 × " + m(Wa) + " kW = " + o(jb.avu) + " cm² (mínimo " + o(ta("avu_min")) + "): abertura SUPERIOR ≥ " + o(jb.sup) + " cm² a ≥ " + m(ta("abertura_superior_altura_min")) + " m do piso (Anexo B, B.3) e INFERIOR ≥ " + o(jb.inf) + " cm² (" + o(ta("abertura_inferior_fracao")) + " % da AVu) a ≤ " + m(ta("abertura_inferior_altura_max")) + " m (B.4)"
: "uma abertura permanente com AVu ≥ " + o(jb.avu) + " cm² (≥ a soma das saídas de exaustão, " + (jb.semDiametro ? "diâmetro da saída sem ficha em parte dos aparelhos" : o(jb.saidas) + " cm²") + "; mínimo " + o(ta("b2_interno_avu_min")) + " cm²)";
if (!nb.length) { pa(oa("gas.ventilacao", "pendencia", jb.item, "Ventilação permanente do ambiente não modelada", Ua + ": exige " + rb + " (NBR 13103:2024 " + jb.item + ") — o modelo não tem abertura de ventilação permanente (grelha/veneziana fixa; janela que fecha não conta). Lance as aberturas ou declare-as (parâmetro Ventilacao_permanente_cm2 da esquadria)", Ta.concat(Sa ? [String(Sa.id)] : []), null, { exigido: jb })); return; }
var sb = [];
if (jb.tipo === "duas") { if (ob < jb.sup - p) sb.push("superior: faltam " + o(jb.sup - ob) + " cm² (tem " + o(ob) + ")"); if (pb < jb.inf - p) sb.push("inferior: faltam " + o(jb.inf - pb) + " cm² (tem " + o(pb) + ")"); if (qb < jb.avu - p) sb.push("total: faltam " + o(jb.avu - qb) + " cm² (tem " + o(qb) + ")"); }
else if (qb < jb.avu - p) sb.push("faltam " + o(jb.avu - qb) + " cm² (tem " + o(qb) + ")");
if (sb.length) pa(oa("gas.ventilacao", "erro", jb.item, "Área de ventilação permanente insuficiente", Ua + ": exige " + rb + " — " + sb.join("; ") + " (NBR 13103:2024 " + jb.item + ")", Ta.concat(Sa ? [String(Sa.id)] : []), null, { exigido: jb, modelo: Za.ventilacaoModelo }));
});
var ua = {}; ["b11_cobertura_acima", "b11_vertical_min", "b11_horizontal_max", "b11_desvios_max", "chamine_fator_potencia"].forEach(function (Pa) { ua[Pa] = z(Pa); });
var va = B("gas13103.terminal_fachada"), wa = B("gas13103.chamine_e2").sort(function (Pa, Qa) { return Pa.ate_1000kcal_h - Qa.ate_1000kcal_h; });
function xa(Pa, Qa) { var Ra = va.filter(function (Sa) { return Sa.referencia === Pa && Sa.direcao === Qa; })[0]; return Ra ? h(Ra.distancia_m, null) : null; }
var ya = [];
ga.forEach(function (Pa) {
if (!Pa.tipo || !Pa.tipo.grupo || Pa.tipo.grupo === "A") return;
var Qa = M(aa, Pa), Ra = Pa.caixa || { y1: 0, z1: 0 }, Sa = h(Pa.f.y, 0) + h(Ra.y1, 0);
if (Pa.tipo.exaustao === "natural") {
if (Pa.potencia != null && ua.b11_cobertura_acima && Pa.potencia > ua.b11_cobertura_acima.v + p && Pa.saida !== "cobertura")
pa(oa("gas.b11_cobertura", "erro", ua.b11_cobertura_acima.item, "Exaustão do B11 tem de ir à cobertura", "Aquecedor " + Pa.id + " tipo " + Pa.tipo.tipo + " de " + m(Pa.potencia) + " kW > " + m(ua.b11_cobertura_acima.v) + " kW: o duto de exaustão vai à COBERTURA, não à fachada (NBR 13103:2024 " + ua.b11_cobertura_acima.item + ") — leve o duto à cobertura (terminal pelo 7.2.2.4) ou use aparelho de exaustão forçada/estanque",
[Pa.id], { tipo: "ops", ops: [{ op: "instancia", id: Pa.f.id, inst: { Chamine_saida: "cobertura" } }], texto: "marcar a exaustão pela cobertura (o duto até lá fica como ponto a lançar)" }, { potencia_kW: Pa.potencia }));
if (Pa.chamine_mm != null) da.decisoes.push({ id: "gas.chamine", texto: "Aquecedor " + Pa.id + ": duto de exaustão Ø " + o(Pa.chamine_mm) + " mm (ficha do fabricante)." });
else if (Pa.potencia != null && ua.chamine_fator_potencia && wa.length) {
var Ta = Pa.potencia * ua.chamine_fator_potencia.v / 100 * x / 1000, Ua = wa.filter(function (lb) { return Ta <= h(lb.ate_1000kcal_h, 0) + p; })[0];
if (Ua) da.decisoes.push({ id: "gas.chamine", texto: "Aquecedor " + Pa.id + ": duto de exaustão Ø " + o(Ua.d_cm * 10) + " mm pela NBR 13103:2024, Anexo E, Método 2 (Tabela E.2: 85 % de " + m(Pa.potencia) + " kW = " + m(Ta) + " mil kcal/h) — a ficha não dá o diâmetro." });
else pa(oa("gas.chamine", "pendencia", "Anexo E", "Diâmetro do duto acima da Tabela E.2", "Aquecedor " + Pa.id + ": " + m(Ta) + " mil kcal/h passa da Tabela E.2 — o diâmetro do duto vem do fabricante", [Pa.id], null));
}
if (Pa.saida === "cobertura") { pa(oa("gas.duto_cobertura", "pendencia", "7.2.2.4", "Duto de exaustão até a cobertura a lançar", "Aquecedor " + Pa.id + ": o duto de exaustão vai à cobertura (NBR 13103:2024 7.2.1) — não está modelado: no máximo " + o(ua.b11_desvios_max ? ua.b11_desvios_max.v : null) + " desvios, trecho vertical ≥ " + m(ua.b11_vertical_min ? ua.b11_vertical_min.v : null) + " m, terminal > 1 m acima da cumeeira (7.2.2.4)", [Pa.id], null)); return; }
var Va = Qa ? h(Ra.z1, 0) / 2 + Qa.esp : null, Wa = 1;
if (Va == null) pa(oa("gas.duto", "pendencia", ua.b11_horizontal_max ? ua.b11_horizontal_max.item : "7.2.1", "Duto de exaustão: aparelho fora de parede", "Aquecedor " + Pa.id + ": não encosta em parede — o duto de exaustão não tem por onde sair à fachada; trecho horizontal ≤ " + m(ua.b11_horizontal_max ? ua.b11_horizontal_max.v : null) + " m, máximo " + o(ua.b11_desvios_max ? ua.b11_desvios_max.v : null) + " desvios (7.2.1)", [Pa.id], null));
else if (ua.b11_horizontal_max && Va > ua.b11_horizontal_max.v + p) pa(oa("gas.duto", "erro", ua.b11_horizontal_max.item, "Trecho horizontal do duto B11 longo demais", "Aquecedor " + Pa.id + ": o duto pela parede de trás tem " + m(Va) + " m na horizontal > " + m(ua.b11_horizontal_max.v) + " m (NBR 13103:2024 " + ua.b11_horizontal_max.item + ")", [Pa.id].concat(Qa ? [Qa.id] : []), null));
else da.decisoes.push({ id: "gas.duto", texto: "Aquecedor " + Pa.id + ": duto de exaustão pela parede de trás — vertical ≥ " + m(ua.b11_vertical_min ? ua.b11_vertical_min.v : null) + " m, " + Wa + " desvio, horizontal " + m(Va) + " m ≤ " + m(ua.b11_horizontal_max ? ua.b11_horizontal_max.v : null) + " m (NBR 13103:2024 7.2.1)." });
}
if (Pa.saida === "cobertura" || !Qa) return;
var Xa = ha.reduce(function (lb, mb) { return Math.min(lb, mb.base); }, Infinity), Ya = xa("piso", "acima");
var Za = Sa + (Pa.tipo.exaustao === "natural" && ua.b11_vertical_min ? ua.b11_vertical_min.v : 0);
if (Pa.tipo.exaustao === "natural" && Ya != null && isFinite(Xa) && Za < Xa + Ya) { da.decisoes.push({ id: "gas.duto_vertical", texto: "Aquecedor " + Pa.id + ": o duto sobe até " + m(Xa + Ya) + " m antes da curva — terminal na fachada a " + m(Ya) + " m do chão (NBR 13103:2024 7.2.2.3)." }); Za = Xa + Ya; }
var _a = { x: h(Pa.f.x, 0) - Pa.frente.x * Qa.esp, z: h(Pa.f.z, 0) - Pa.frente.z * Qa.esp }, $a = { x: l(_a.x), y: l(Za), z: l(_a.z) };
var ab = { x: h(Pa.f.x, 0) - Pa.frente.x * (Qa.esp + t), z: h(Pa.f.z, 0) - Pa.frente.z * (Qa.esp + t) }, bb = G(aa, ab, Za);
if (bb) pa(oa("gas.terminal_interno", "erro", "7.2.2.1", "Duto de exaustão sai em outro ambiente", "Aquecedor " + Pa.id + ": atrás da parede " + Qa.id + " fica o ambiente \"" + i(bb.nome || bb.id) + "\" — o duto de exaustão tem de sair para o EXTERIOR (fachada) e não passa por ambiente de permanência prolongada (NBR 13103:2024 7.2.2.1); mude o aparelho para uma parede de fachada", [Pa.id, Qa.id, String(bb.id)], null, {}, $a));
else if (!g(aa.ambientes).length && V(ab, Za, ha, Qa.id)) pa(oa("gas.terminal_interno", "pendencia", "7.2.2.1", "Confirme que a parede de trás é de fachada", "Aquecedor " + Pa.id + ": atrás da parede " + Qa.id + " há paredes em toda volta (o modelo não tem ambientes delimitados para saber) — o duto de exaustão tem de sair para o exterior (NBR 13103:2024 7.2.2.1)", [Pa.id, Qa.id], null, {}, $a));
ya.push({ A: Pa, T: $a, w: Qa });
if (Pa.tipo.exaustao !== "natural") return;
var cb = Qa.p2.x - Qa.p1.x, db = Qa.p2.z - Qa.p1.z, eb = Math.sqrt(cb * cb + db * db); if (!(eb > p)) return; cb /= eb; db /= eb;
function fb(lb) { return (lb.x - Qa.p1.x) * cb + (lb.z - Qa.p1.z) * db; }
var gb = fb($a), hb = xa("janela_abertura", "abaixo"), ib = xa("janela_abertura", "lateral"), jb = xa("piso", "acima");
ma.forEach(function (lb) {
if (!(W(lb.p1, lb.p2, Qa.p1, Qa.p2) < Qa.esp / 2 + p)) return;
var mb = Math.min(fb(lb.p1), fb(lb.p2)), nb = Math.max(fb(lb.p1), fb(lb.p2)), ob = gb < mb ? mb - gb : (gb > nb ? gb - nb : 0);
var pb = $a.y < h(lb.y0, 0) ? h(lb.y0, 0) - $a.y : null, qb = $a.y >= h(lb.y0, 0) - p && $a.y <= h(lb.y1, 0) + p;
if (hb != null && pb != null && ob < (ib || 0) - p && pb < hb - p) pa(oa("gas.terminal_janela", "erro", "7.2.2.3", "Terminal do duto perto de janela/porta", "Aquecedor " + Pa.id + ": o terminal do duto (a " + m($a.y) + " m) fica " + m(pb) + " m abaixo da " + lb.tipo + " " + lb.id + " — mínimo " + m(hb) + " m abaixo de janela/abertura (NBR 13103:2024 7.2.2.3); mude o aparelho de lugar na parede", [Pa.id, String(lb.id)], null, { distancia_m: pb, minimo_m: hb }, $a));
else if (ib != null && qb && ob < ib - p) pa(oa("gas.terminal_janela", "erro", "7.2.2.3", "Terminal do duto ao lado de janela/porta", "Aquecedor " + Pa.id + ": o terminal do duto fica a " + m(ob) + " m na lateral da " + lb.tipo + " " + lb.id + " — mínimo " + m(ib) + " m (NBR 13103:2024 7.2.2.3); afaste o aparelho " + m(ib - ob) + " m ao longo da parede", [Pa.id, String(lb.id)], null, { distancia_m: ob, minimo_m: ib }, $a));
});
var kb = ha.reduce(function (lb, mb) { return Math.min(lb, mb.base); }, Infinity);
if (jb != null && isFinite(kb) && $a.y - kb < jb - p) pa(oa("gas.terminal_piso", "erro", "7.2.2.3", "Terminal do duto baixo demais", "Aquecedor " + Pa.id + ": o terminal do duto fica a " + m($a.y - kb) + " m do chão (o piso mais baixo do modelo) — mínimo " + m(jb) + " m (NBR 13103:2024 7.2.2.3); suba o aparelho", [Pa.id], null, {}, $a));
});
var za = xa("entre_terminais", "vertical"), Aa = xa("entre_terminais", "lateral"), Ba = B("gas13103.exaustao_b2"), Ca = Ba.filter(function (Pa) { return Pa.parametro === "entre_terminais"; })[0];
for (var Da = 0; Da < ya.length; Da++) for (var Ea = Da + 1; Ea < ya.length; Ea++) {
var Fa = ya[Da], Ga = ya[Ea]; if (Fa.w.id !== Ga.w.id) continue;
var Ha = Q(Fa.T, Ga.T), Ia = Math.abs(Fa.T.y - Ga.T.y), Ja = Fa.A.tipo.exaustao === "natural" && Ga.A.tipo.exaustao === "natural";
if (Ja && za != null && Aa != null && Ha < Aa - p && Ia < za - p) pa(oa("gas.entre_terminais", "erro", "7.2.2.3", "Terminais de exaustão próximos", "Aquecedores " + Fa.A.id + " e " + Ga.A.id + ": terminais a " + m(Ha) + " m na lateral e " + m(Ia) + " m na vertical — mínimo " + m(Aa) + " m lateral ou " + m(za) + " m vertical (NBR 13103:2024 7.2.2.3)", [Fa.A.id, Ga.A.id], null));
else if (!Ja && Ca && P(Fa.T, Ga.T) < h(Ca.valor, 0) - p) pa(oa("gas.entre_terminais", "erro", "7.3", "Terminais de exaustão forçada próximos", "Aquecedores " + Fa.A.id + " e " + Ga.A.id + ": terminais a " + m(P(Fa.T, Ga.T)) + " m — mínimo " + m(h(Ca.valor, 0)) + " m entre terminais (NBR 13103:2024 7.3; 0,30 m com direcionador)", [Fa.A.id, Ga.A.id], null));
}
var Ka = z("centro_aquecedor_altura"), La = z("b11_afastamento_lateral"), Ma = z("b11_entre_aquecedores");
ga.forEach(function (Pa) {
if (!Pa.passagem || !Ka || Pa.piso == null || !Pa.caixa) return;
var Qa = h(Pa.f.y, 0) + (h(Pa.valores.Altura, 0) > 0 ? h(Pa.valores.Altura, 0) / 2 : (Pa.caixa.y0 + Pa.caixa.y1) / 2) - Pa.piso, Ra = Qa - Ka.v;
if (Math.abs(Ra) > q) pa(oa("gas.altura", "aviso", Ka.item, "Altura do aquecedor fora da recomendada", "Aquecedor " + Pa.id + ": centro a " + m(Qa) + " m do piso; a NBR 13103:2024 recomenda " + m(Ka.v) + " m (" + Ka.item + ")", [Pa.id],
{ tipo: "ops", ops: [{ op: "instancia", id: Pa.f.id, y: l(h(Pa.f.y, 0) - Ra) }], texto: "subir/descer o aquecedor para o centro a " + m(Ka.v) + " m do piso" }, { centro_m: Qa }));
});
ga.forEach(function (Pa, Qa) {
if (!Pa.tipo || Pa.tipo.exaustao !== "natural" || !Pa.caixa || !La) return;
var Ra = M(aa, Pa); if (!Ra) return;
var Sa = (Pa.caixa.x1 - Pa.caixa.x0) / 2, Ta = { x: Math.cos(Pa.rot), z: -Math.sin(Pa.rot) }, Ua = K(Pa);
ha.forEach(function (Va) {
if (Va.id === Ra.id || Ua.y < Va.base - p || Ua.y > Va.topo + p) return;
[1, -1].forEach(function (Wa) { var Xa = { x: Ua.x + Ta.x * Wa * Sa, z: Ua.z + Ta.z * Wa * Sa }, Ya = W(Xa, Xa, Va.p1, Va.p2) - Va.esp / 2;
var Za = W(Ua, Ua, Va.p1, Va.p2) - Va.esp / 2 > Ya + p;
if (Za && Ya < La.v - p && Ya > -p) pa(oa("gas.b11_lateral", "erro", La.item, "B11 colado na parede do lado", "Aquecedor " + Pa.id + " (B11): " + m(Ya) + " m da parede " + Va.id + " na lateral — mínimo " + m(La.v) + " m (NBR 13103:2024 " + La.item + ")", [Pa.id, Va.id], null)); });
});
ga.forEach(function (Va, Wa) { if (Wa <= Qa || !Va.tipo || Va.tipo.exaustao !== "natural" || !Va.caixa || !Ma) return; var Xa = Q(Ua, K(Va)) - Sa - (Va.caixa.x1 - Va.caixa.x0) / 2;
if (Math.abs(K(Va).y - Ua.y) < v && Xa < Ma.v - p) pa(oa("gas.b11_entre", "erro", Ma.item, "Dois B11 muito próximos", "Aquecedores " + Pa.id + " e " + Va.id + " (B11): " + m(Xa) + " m entre eles — mínimo " + m(Ma.v) + " m (NBR 13103:2024 " + Ma.item + ")", [Pa.id, Va.id], null)); });
});
ga.forEach(function (Pa) {
if (!Pa.aquecedor) return;
var Qa = ja(Pa.f), Ra = Qa.filter(function (Wa) { return Wa.sistema === "agua_fria"; })[0], Sa = Qa.filter(function (Wa) { return Wa.sistema === "agua_quente"; })[0];
var Ta = Ra ? R(ia, Ra, "agua_fria") : null, Ua = Sa ? R(ia, Sa, "agua_quente") : null, Va = [];
if (Ta === false) Va.push("entrada de água fria"); if (Ua === false) Va.push("saída de água quente");
if (Va.length) pa(oa("gas.registros", "aviso", "8.3.4", "Registro de bloqueio do aquecedor", "Aquecedor " + Pa.id + ": sem registro de bloqueio na " + Va.join(" e na ") + " (recomendação da NBR 13103:2024 8.3.4) — trace com o Traçar automaticamente (põe os dois) ou insira o registro no tubo", [Pa.id], null));
});
var Na = z("tomada_distancia_max"), Oa = z("ponto_gas_distancia_max");
ga.forEach(function (Pa) {
if (!Pa.caixa) return;
var Qa = K(Pa), Ra = (Pa.caixa.x1 - Pa.caixa.x0) / 2, Sa = { x: Math.cos(Pa.rot), z: -Math.sin(Pa.rot) };
var Ta = { x: l(Qa.x - Sa.x * (Ra + u)), y: l(Qa.y), z: l(Qa.z - Sa.z * (Ra + u)) };
var Ua = { x: l(Qa.x), y: l(h(Pa.f.y, 0) + h(Pa.caixa.y0, 0) - u), z: l(Qa.z) };
var Va = Pa.tipo && (Pa.tipo.exaustao === "forcada" || Pa.tipo.grupo === "C" || !!Pa.tensao);
if (Na && Va) {
var Wa = g(aa.familias).some(function (Xa) { if (String(Xa.id) === Pa.id) return false; var Ya = e() && e().porId ? e().porId(Xa.famId) : null; if (!Ya || Ya.categoria !== "dispositivo_eletrico") return false; return P({ x: h(Xa.x, 0), y: h(Xa.y, 0), z: h(Xa.z, 0) }, Qa) <= Na.v + Ra + p; })
|| g(aa.instalacoes && aa.instalacoes.pecas).some(function (Xa) { return /^caixa_4x/.test(i(Xa.peca)) && P({ x: h(Xa.x, 0), y: h(Xa.y, 0), z: h(Xa.z, 0) }, Qa) <= Na.v + Ra + p; });
if (!Wa) pa(oa("gas.tomada", "pendencia", Na.item, "Tomada exclusiva do aquecedor a lançar", "Aquecedor " + Pa.id + (Pa.tensao ? " (" + Pa.tensao + " V)" : "") + ": tomada elétrica exclusiva a no máximo " + m(Na.v) + " m do aparelho (NBR 13103:2024 " + Na.item + ", NBR 14136) — o modelo não tem; ponto sugerido ao lado do aparelho", [Pa.id],
T(Pa, Ta), { sugerido: Ta }, Ta));
}
if (Oa) pa(oa("gas.ponto_gas", "pendencia", Oa.item, "Ponto de gás com válvula de bloqueio a lançar", "Aparelho " + Pa.id + ": válvula de bloqueio exclusiva e o ponto de gás a no máximo " + m(Oa.v) + " m do aparelho (NBR 13103:2024 " + Oa.item + ") — a rede de gás não é modelada pelo Traçar; ponto sugerido logo abaixo do aparelho (" + m(Ua.x) + "; " + m(Ua.y) + "; " + m(Ua.z) + ")", [Pa.id], null, { sugerido: Ua }, Ua));
});
return da;
}
function T($, aa) {
var ba = e() && e().porId ? e().porId("hid-pz-ponto-forca") : null; if (!ba) return null;
return { tipo: "ops", ops: [{ op: "familia", id: "pf-" + $.id, famId: ba.id, tipoId: ba.tipos[0].id, x: aa.x, y: aa.y, z: aa.z, rotY: $.rot, inst: { Equipamento: $.id, Tensao_V: $.tensao || "" } }], texto: "lançar a tomada exclusiva ao lado do aparelho" };
}
function U($, aa, ba, ca, da) {
var ea = [];
g(da).forEach(function (ga) { if (!ga || !(h(ga.area_cm2, 0) > 0)) return; if ($ && ga.ambiente != null && String(ga.ambiente) !== String($.id)) return; ea.push({ area: h(ga.area_cm2, 0), y0: ga.y0 != null ? h(ga.y0, null) : null, y1: ga.y1 != null ? h(ga.y1, null) : null, posicao: ga.posicao === "superior" || ga.posicao === "inferior" ? ga.posicao : (ga.posicao === "unica" ? "unica" : null), origem: "declarada" }); });
if (!$ || !$.calc) return ea;
var fa = g($.calc.contorno);
aa.forEach(function (ga) {
var ha = ba[String(ga.id)]; if (!ha) return;
var ia = H(ca, ha), ja = (ia && ia.valores) || {}, ka = h(ja.Ventilacao_permanente_cm2, 0);
if (!(ka > 0)) return;
var la = { x: (ga.p1.x + ga.p2.x) / 2, z: (ga.p1.z + ga.p2.z) / 2 }, ma = false;
for (var na = 0; na < fa.length && !ma; na++) { var oa = fa[na], pa = fa[(na + 1) % fa.length]; if (W(la, la, oa, pa) <= h(ga.espessura, 0) + p) ma = true; }
if (ma) ea.push({ area: ka, y0: ga.y0, y1: ga.y1, posicao: null, origem: "esquadria " + ga.id });
});
return ea;
}
function V($, aa, ba, ca) {
var da = [[1, 0], [-1, 0], [0, 1], [0, -1]];
return da.every(function (ea) { var fa = { x: $.x + ea[0] * s, z: $.z + ea[1] * s }; return ba.some(function (ga) { if (ga.id === ca || aa < ga.base - p || aa > ga.topo + p) return false; return W($, fa, ga.p1, ga.p2) < ga.esp / 2; }); });
}
function W($, aa, ba, ca) {
function da(fa, ga, ha) { var ia = ha.x - ga.x, ja = ha.z - ga.z, ka = ia * ia + ja * ja, la = ka > 0 ? ((fa.x - ga.x) * ia + (fa.z - ga.z) * ja) / ka : 0; la = Math.max(0, Math.min(1, la)); var ma = ga.x + ia * la - fa.x, na = ga.z + ja * la - fa.z; return Math.sqrt(ma * ma + na * na); }
function ea(fa, ga, ha, ia) { function ja(oa, pa, qa) { return (pa.x - oa.x) * (qa.z - oa.z) - (pa.z - oa.z) * (qa.x - oa.x); } var ka = ja(ha, ia, fa), la = ja(ha, ia, ga), ma = ja(fa, ga, ha), na = ja(fa, ga, ia); return ((ka > 0 && la < 0) || (ka < 0 && la > 0)) && ((ma > 0 && na < 0) || (ma < 0 && na > 0)); }
if (ea($, aa, ba, ca)) return 0;
return Math.min(da($, ba, ca), da(aa, ba, ca), da(ba, $, aa), da(ca, $, aa));
}
function X($) {
try { return Z($); }
catch (aa) { if (aa && aa.faltaTabela) return [{ item: "6", requisito: "NBR 13103:2024: tabela \"" + aa.faltaTabela + "\" indisponível", exigido: null, informado: null, situacao: "pendencia", fonte: A("gas13103.limites"), obs: "tabelas da norma não carregadas" }]; throw aa; }
}
var Y = 2;
function Z($) {
$ = $ || {};
var aa = [], ba = c();
function ca(bb) { var cb = z(bb); if (!cb) { var db = new Error("tabela"); db.faltaTabela = bb; throw db; } return cb; }
function da(bb, cb, db, eb, fb) { aa.push({ item: bb, requisito: cb, exigido: db, informado: eb, situacao: fb, fonte: A("gas13103.limites") + ", " + bb }); }
function ea(bb, cb, db) { da(bb, cb, null, null, "pendencia"); aa[aa.length - 1].obs = db; }
function fa(bb) { return g($.aberturas_cm2).filter(function (cb) { return cb && cb.posicao === bb; }).reduce(function (cb, db) { return cb + h(db.area, 0); }, 0); }
function ga(bb, cb) {
var db = aa.slice(cb).some(function (fb) { return fb.situacao === "pendencia"; });
for (var eb = bb; eb < cb; eb++) if (aa[eb].situacao === "erro") {
if (db) { aa[eb].situacao = "pendencia"; aa[eb].obs = "o recuo do Anexo G (Tabela G.1) ao requisito do ambiente geral ainda não foi avaliado por inteiro (há pendência): complete os dados do recuo"; }
else { aa[eb].situacao = "substituida"; aa[eb].obs = "substituída pelo recuo do Anexo G (Tabela G.1): vale o requisito do ambiente geral"; }
}
}
function ha(bb, cb, db, eb) { if (db === true) da(bb, cb, eb, "sim", "ok"); else if (db === false) da(bb, cb, eb, "não", "erro"); else ea(bb, cb, "informe se " + eb); }
var ia = h($.potencia_kW, null), ja = h($.volume_m3, null), ka = String($.uso || "");
if (!ba) { ea("6", "NBR 13103:2024", "tabelas da norma indisponíveis"); return aa; }
function la() { var bb = ca("dispensa_vent_tipoA_m3_por_kW"), cb = ca("dispensa_vent_tipoA_volume_min"); return ja != null && ia > 0 && ja / ia >= bb.v - p && ja >= cb.v - p ? { f: bb, vm: cb } : null; }
function ma(bb) {
var cb = ca("tipoA_interno_potencia_max"), db = ca("tabela1_limite_potencia"), eb = ca("tabela1_volume_ate_limite"), fb = ca("tabela1_desconto_acima"), gb = ca("avu_fator"), hb = ca("avu_min"), ib = ca("abertura_superior_min"), jb = ca("abertura_inferior_fracao");
if (ia == null || ja == null) { ea("6.2.2.1", bb + ": volume e potência", "informe volume_m3 e potencia_kW"); return; }
var kb = ia <= cb.v + p, lb = ia <= db.v + p ? eb.v : ia - fb.v;
if (kb) da(cb.item, bb + ": ΣQnA ≤ " + n(cb.v) + " kW (ambiente interno, tipo A)", n(cb.v) + " kW", n(ia) + " kW", "ok");
else {
var mb = ca("extracao_coef_area"), nb = ca("extracao_coef_potencia"), ob = h($.area_m2, null), pb = h($.extracao_m3h, null), qb = $.corte_automatico_gas;
var rb = ob != null ? mb.v * ob + nb.v * ia : null, sb = bb + ": acima de " + n(cb.v) + " kW exige extração mecânica com vazão superior a q = " + n(mb.v) + "·A + " + n(nb.v) + "·ΣQnA" + (rb != null ? " = " + n(rb) + " m³/h" : "") + " e corte automático do gás na falha da extração, ou aparelho com duto (B/C)";
var tb = "ΣQnA " + n(ia) + " kW; extração " + (pb != null ? n(pb) + " m³/h" : "não informada") + "; corte automático " + (qb === true ? "sim" : qb === false ? "não" : "não informado");
var ub = rb != null ? "extração > " + n(rb) + " m³/h e corte automático" : "extração > q e corte automático";
if ((rb != null && pb != null && pb <= rb + p) || qb === false) da(cb.item, sb, ub, tb, "erro");
else if (rb == null || pb == null || qb !== true) {
var vb = []; if (rb == null) vb.push("area_m2 (área do ambiente, para calcular q)"); if (pb == null) vb.push("extracao_m3h (vazão da extração mecânica)"); if (qb !== true) vb.push("corte_automatico_gas (true/false)");
da(cb.item, sb, ub, tb, "pendencia"); aa[aa.length - 1].obs = "informe " + vb.join("; ") + " — ou use aparelho com duto (B/C)";
}
else da(cb.item, sb, ub, tb, "ok");
}
da("Tabela 1", bb + ": volume bruto mínimo pela Tabela 1", n(lb) + " m³", n(ja) + " m³", ja >= lb - p ? "ok" : "erro");
var wb = la();
if (wb) { da("6.1 a)", bb + ": V/ΣP ≥ " + n(wb.f.v) + " m³/kW e V ≥ " + n(wb.vm.v) + " m³ — sem requisito mínimo de ventilação", n(wb.f.v) + " m³/kW", n(ja / ia) + " m³/kW", "ok"); return; }
var xb = Math.max(gb.v * ia, hb.v), yb = fa("superior"), zb = fa("inferior"), Ab = xb * jb.v / 100;
if (!(yb + zb)) { ea("6.2.2.1", bb + ": AVu = " + n(gb.v) + " × ΣQnA (mín. " + n(hb.v) + " cm²): superior ≥ " + n(ib.v) + " cm² e inferior ≥ " + n(jb.v) + " % da AVu", "informe as aberturas permanentes"); return; }
da("6.2.2.1", bb + ": AVu = " + n(gb.v) + " × ΣQnA (mín. " + n(hb.v) + " cm²); superior ≥ " + n(ib.v) + " cm² e inferior ≥ " + n(jb.v) + " % da AVu", "AVu " + n(xb) + " cm²; sup ≥ " + n(ib.v) + "; inf ≥ " + n(Ab), "sup " + n(yb) + " / inf " + n(zb) + " cm²", yb >= ib.v - p && zb >= Ab - p && yb + zb >= xb - p ? "ok" : "erro");
}
function na(bb) {
var cb = ca("externo_abertura_fracao_parede"), db = ca("externo_abertura_min_por_aparelho"), eb = ca("externo_saida_gases_abertura_min"), fb = ca("externo_A2A3_saida_max_m"), gb = ca("tipoA_interno_potencia_max");
var hb = h($.abertura_m2, null), ib = h($.parede_m2, null), jb = h($.n_aparelhos, null), kb = h($.distancia_m, null);
if (jb != null && (jb < 1 || jb !== Math.floor(jb))) { ea("6.2.3.1", "ambiente externo geral: número de aparelhos inválido (" + n(jb) + ")", "n_aparelhos deve ser inteiro ≥ 1 (a exigência é " + n(db.v) + " m² por aparelho)"); return null; }
if (jb == null && kb == null && bb) { ea("6.2.3.1", "recuo ao externo geral (6.2.3.2 d): a abertura exige " + n(db.v) + " m² por aparelho e o número de aparelhos não foi informado", "informe n_aparelhos (ou distancia_m entre os aparelhos)"); return null; }
if (hb == null || ib == null) { ea("6.2.3.1", "ambiente externo geral: abertura ≥ " + n(cb.v) + " % da parede e " + n(db.v) + " m² por aparelho", "informe abertura_m2 e parede_m2"); return null; }
var lb = Math.max(jb != null ? jb : 1, kb != null ? Y : 1);
var mb = Math.max(ib * cb.v / 100, db.v * lb), nb = hb >= mb - p;
da("6.2.3.1", "ambiente externo geral: comunicação com o exterior ≥ " + n(cb.v) + " % da parede (mín. " + n(db.v) + " m² por aparelho), o que for maior" + (jb == null && kb == null ? " [n_aparelhos não informado: conta 1 aparelho]" : ""), n(mb) + " m²", n(hb) + " m²", nb ? "ok" : "erro");
var ob = "externo geral: saída dos produtos da combustão do aquecedor de água a ≥ " + n(eb.v) + " m de aberturas de ambientes de permanência prolongada ou de banheiros", pb = h($.distancia_saida_abertura_m, null);
if (pb == null) ea(eb.item, ob, "informe distancia_saida_abertura_m"); else da(eb.item, ob, n(eb.v) + " m", n(pb) + " m", pb >= eb.v - p ? "ok" : "erro");
var qb = String($.tipo || ""), rb = h($.potencia_kW, null), sb = "externo geral, tipo A2/A3 com ΣP > " + n(gb.v) + " kW: saída dos produtos da combustão a ≤ " + n(fb.v) + " m da abertura de comunicação com o exterior", tb = h($.distancia_saida_m, null);
if (!qb || ((qb === "A2" || qb === "A3") && rb == null)) ea(fb.item, sb, "informe tipo (A1, A2, A3…) e potencia_kW para saber se a regra vale");
else if ((qb === "A2" || qb === "A3") && rb > gb.v + p) { if (tb == null) ea(fb.item, sb, "informe distancia_saida_m"); else da(fb.item, sb, n(fb.v) + " m", n(tb) + " m", tb <= fb.v + p ? "ok" : "erro"); }
return nb;
}
if (ka === "interno") {
ma("ambiente interno geral");
} else if (ka === "cocao") {
var oa = ca("cocao_volume_ref_m3"), pa = ca("cocao_potencia_max_kW"), qa = ca("cocao_vent_cada_cm2"), ra = ca("cocao_vent_unica_cm2");
if (ia == null || ja == null) { ea(oa.item, "cocção exclusiva: volume e potência", "informe volume_m3 e potencia_kW"); return aa; }
var sa = la();
if (sa) { da("6.1 a)", "cocção: V/ΣP ≥ " + n(sa.f.v) + " m³/kW e V ≥ " + n(sa.vm.v) + " m³ — sem requisito mínimo de ventilação", n(sa.f.v) + " m³/kW", n(ja / ia) + " m³/kW", "ok"); return aa; }
if (ja < oa.v && ia <= pa.v + p) {
var ta = fa("superior"), ua = fa("inferior");
if (!(ta + ua)) { ea(qa.item, "ventilação do ambiente < " + n(oa.v) + " m³", "informe as aberturas permanentes"); return aa; }
var va = ta >= qa.v && ua >= qa.v, wa = Math.max(ta, ua) >= ra.v;
da(qa.item + " ou " + ra.item, "duas aberturas (superior e inferior) ≥ " + n(qa.v) + " cm² cada, ou uma ≥ " + n(ra.v) + " cm²", n(qa.v) + " / " + n(ra.v) + " cm²", "sup " + n(ta) + " / inf " + n(ua) + " cm²", va || wa ? "ok" : "erro");
} else {
da("Anexo G (Tabela G.1)", "cocção fora do 6.2.2.2 (" + (ia > pa.v + p ? "ΣP > " + n(pa.v) + " kW" : "V ≥ " + n(oa.v) + " m³ mas sem a dispensa do 6.1 a)") + "): valem os requisitos do ambiente interno geral (6.2.2.1)", "6.2.2.1", "recuo", "ok");
ma("cocção, recuo ao 6.2.2.1");
}
} else if (ka === "multiuso") {
var xa = ca("multiuso_potencia_max_kW"), ya = ca("multiuso_vent_cada_cm2"), za = ca("multiuso_vent_unica_cm2");
if (ia == null || ja == null) { ea(xa.item, "multiuso: volume e potência", "informe volume_m3 e potencia_kW"); return aa; }
if (ia > xa.v) { da(xa.item, "multiuso: cocção exclusiva tipo A com ΣP ≤ " + n(xa.v) + " kW", n(xa.v) + " kW", n(ia) + " kW", "erro"); return aa; }
var Aa = g(ba.linhas("gas13103.multiuso")).sort(function (bb, cb) { return bb.pot_ate_kW - cb.pot_ate_kW; }), Ba = null;
Aa.forEach(function (bb) { if (!Ba && ia <= bb.pot_ate_kW) Ba = bb; });
if (Ba) da(Ba.item, "volume bruto mínimo do multiuso para " + n(ia) + " kW (Tabela 2)", n(Ba.volume_min_m3) + " m³", n(ja) + " m³", ja >= Ba.volume_min_m3 ? "ok" : "erro");
var Ca = fa("superior"), Da = fa("inferior");
if (!(Ca + Da)) ea(ya.item, "ventilação do multiuso", "informe as aberturas permanentes");
else da(ya.item + " ou " + za.item, "superior e inferior ≥ " + n(ya.v) + " cm² cada, ou inferior ≥ " + n(za.v) + " cm²", n(ya.v) + " / " + n(za.v) + " cm²", "sup " + n(Ca) + " / inf " + n(Da) + " cm²", (Ca >= ya.v && Da >= ya.v) || Da >= za.v ? "ok" : "erro");
ha(xa.item, "multiuso: aparelho SÓ do tipo A", $.somente_tipo_A, "somente_tipo_A");
ha(xa.item, "multiuso: bloqueio por supervisão de chama em todos os queimadores", $.supervisao_chama, "supervisao_chama");
ha(xa.item, "multiuso: coifa ligada ao exterior da edificação", $.coifa_exterior, "coifa_exterior");
} else if (ka === "aquecedor_ambiente") {
var Ea = ca("aquecedor_ambiente_fator_m3_kW"), Fa = ca("aquecedor_ambiente_volume_min_m3");
if (ia == null || ja == null) { ea(Ea.item, "aquecedor de ambiente: volume e potência", "informe volume_m3 e potencia_kW"); return aa; }
var Ga = Math.max(Ea.v * ia, Fa.v);
da(Ea.item, "volume bruto V = " + n(Ea.v) + " × ΣQnA, mínimo " + n(Fa.v) + " m³", n(Ga) + " m³", n(ja) + " m³", ja >= Ga - p ? "ok" : "erro");
ha(Ea.item, "aquecedor de ambiente com sensor de contaminação (AS)", $.sensor_AS, "sensor_AS");
} else if (ka === "externo_geral") {
var Ha = aa.length, Ia = na();
if (Ia === false) { var Ja = aa.length; da("Anexo G (Tabela G.1)", "externo geral sem a abertura de comunicação: valem os requisitos do ambiente interno", "6.2.2.x", "recuo", "ok"); ma("externo geral, recuo ao interno"); ga(Ha, Ja); }
} else if (ka === "area_tecnica") {
var Ka = ca("area_tecnica_abertura_fracao"), La = ca("area_tecnica_abertura_min_m2"), Ma = String($.tipo || ""), Na = null, Oa = ca("area_tecnica_saida_gases_max_m");
if (Ma === "A1") Na = ca("area_tecnica_dist_A1_m"); else if (Ma === "A2" || Ma === "A3") Na = ca("area_tecnica_dist_A2A3_m"); else if (Ma === "B11") Na = ca("area_tecnica_dist_B11_m"); else if (Ma === "B22" || Ma === "B23") Na = ca("area_tecnica_dist_B2_m");
var Pa = aa.length, Qa = h($.abertura_m2, null), Ra = h($.parede_m2, null), Sa = null, Ta = true, Ua = false;
if (Qa == null || Ra == null) ea(Ka.item, "área técnica: abertura ≥ " + n(Ka.v) + " % da parede e mínimo " + n(La.v) + " m²", "informe abertura_m2 e parede_m2");
else { var Va = Math.max(Ra * Ka.v / 100, La.v); Sa = Qa >= Va - p; da(Ka.item, "abertura ≥ " + n(Ka.v) + " % da parede (mín. " + n(La.v) + " m²), o que for maior", n(Va) + " m²", n(Qa) + " m²", Sa ? "ok" : "erro"); }
if (!Na) ea("6.2.3.2", "área técnica: distância entre aparelhos", "informe o tipo (A1, A2, A3, B11, B22, B23)");
else if (h($.distancia_m, null) == null) ea(Na.item, "distância entre aparelhos " + Ma, "informe distancia_m");
else { var Wa = $.distancia_m >= Na.v - p; Ua = true; if (!Wa) Ta = false; da(Na.item, "distância entre o aparelho " + Ma + " e os outros ≥ " + n(Na.v) + " m", n(Na.v) + " m", n($.distancia_m) + " m", Wa ? "ok" : "erro"); }
if (Ma.charAt(0) === "A") { if (h($.distancia_saida_m, null) == null) ea(Oa.item, "área técnica (tipo A): saída dos gases a ≤ " + n(Oa.v) + " m da comunicação com o exterior", "informe distancia_saida_m"); else { var Xa = $.distancia_saida_m <= Oa.v + p; Ua = true; if (!Xa) Ta = false; da(Oa.item, "saída dos gases a ≤ " + n(Oa.v) + " m da comunicação com o exterior", n(Oa.v) + " m", n($.distancia_saida_m) + " m", Xa ? "ok" : "erro"); } }
if (Sa === false) { var Ya = aa.length; da("Anexo G (Tabela G.1)", "área técnica sem a abertura de comunicação: valem os requisitos do ambiente interno", "6.2.2.x", "recuo", "ok"); ma("área técnica, recuo ao interno"); ga(Pa, Ya); }
else if (Sa === true && Ua && !Ta) { var Za = aa.length; da("Anexo G (Tabela G.1)", "área técnica sem os requisitos adicionais do 6.2.3.2: valem os do ambiente externo geral (6.2.3.1)", "6.2.3.1", "recuo", "ok"); var _a = aa.length, $a = na(true); if ($a === false) { var ab = aa.length; da("Anexo G (Tabela G.1)", "externo geral sem a abertura de comunicação: valem os requisitos do ambiente interno", "6.2.2.x", "recuo", "ok"); ma("externo geral, recuo ao interno"); ga(_a, ab); } ga(Pa, Za); }
} else { ea("6.2", "uso do ambiente não reconhecido", "uso = cocao | multiuso | aquecedor_ambiente | area_tecnica | externo_geral | interno"); }
return aa;
}
var _ = { VERSAO: 1, conferir: S, verificarAmbiente: X, aparelhos: I, classe: D, tipoInfo: C, _int: { pontoForca: T, ventilacoesDo: U, registroNaCadeia: R, rede: O, KCAL_H_POR_KW: x, CM2_POR_M2: y } };
a.HidGas = _;
if (typeof module !== "undefined" && module.exports) module.exports = _;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
