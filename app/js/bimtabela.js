/*RA:0a2dbee807dc34aca36dff928aed4164:cb70436408996c59bb2c4280ec9b8af9*/
(function (a) {
"use strict";
function b(ga, ha) {
if (a[ga]) return a[ga];
if (typeof require === "function") { try { return require(ha); } catch (ia) {} }
return null;
}
function c() { return b("BimParam", "./bimparam.js"); }
function d() { return b("Familia", "./familia.js"); }
function e() { return b("BimArq", "./bimarq.js"); }
function f(ga) { return Array.isArray(ga) ? ga : []; }
function g(ga) { return ga == null ? "" : String(ga); }
function h(ga) { return typeof ga === "number" && isFinite(ga); }
function i(ga) { return ga == null ? ga : JSON.parse(JSON.stringify(ga)); }
function j(ga, ha) { return !!ga && Object.prototype.hasOwnProperty.call(ga, ha); }
function k(ga) { return ga === null || typeof ga === "string" || typeof ga === "boolean" || h(ga); }
function l(ga) { return Math.round(ga * 1e6) / 1e6; }
var m = { campos: 40, filtros: 8, ordenar: 4, nome: 80, calculados: 12, formula: 300, tabelas: 200 };
var n = { quantidades: "Tabela/Quantidades", material: "Levantamento de material" };
var o = {
igual: "igual a", diferente: "diferente de", maior: "maior que", maiorIgual: "maior ou igual a",
menor: "menor que", menorIgual: "menor ou igual a", contem: "contém", naoContem: "não contém",
comeca: "começa com", naoComeca: "não começa com", termina: "termina com", naoTermina: "não termina com",
temValor: "tem um valor", semValor: "não tem valor"
};
var p = { tudo: "Mostrar tudo", novo: "Somente o novo desta fase", existente: "Somente o existente" };
var q = {
comprimento: { m: 1, cm: 100, mm: 1000 },
area: { "m²": 1, "cm²": 1e4 },
volume: { "m³": 1, L: 1000 },
massa: { kg: 1, t: 0.001 }
};
var r = { comprimento: 2, area: 2, volume: 3, angulo: 2, inclinacao: 1, massa: 2, secao: 2, inteiro: 0, numero: 3 };
var s = { comprimento: 1, area: 1, volume: 1, angulo: 1, inclinacao: 1, massa: 1, secao: 1, inteiro: 1, numero: 1 };
var t = { area: 1, volume: 1, massa: 1, inteiro: 1 };
var u = /espessura|largura|altura|elevação|deslocamento|profundidade|peitoril|centróide/i;
function v(ga) {
if (!ga) return false;
if (ga.dado === "comprimento") return (ga.grupo === "Cotas" || ga.calculado) && !u.test(g(ga.nome));
return !!t[ga.dado] && !(ga.dado === "inteiro" && ga.grupo !== "Cotas" && ga.id !== "RA_CONTAGEM");
}
var w = { id: "RA_CONTAGEM", nome: "Contagem", grupo: "Outros", dado: "inteiro", un: "", lado: "instancia" };
var x = {
"MAT:NOME": { id: "MAT:NOME", nome: "Material: Nome", grupo: "Materiais", dado: "texto", un: "", lado: "instancia" },
"MAT:CAMADA": { id: "MAT:CAMADA", nome: "Material: Camada", grupo: "Materiais", dado: "texto", un: "", lado: "instancia" },
"MAT:AREA": { id: "MAT:AREA", nome: "Material: Área", grupo: "Materiais", dado: "area", un: "m²", lado: "instancia" },
"MAT:VOLUME": { id: "MAT:VOLUME", nome: "Material: Volume", grupo: "Materiais", dado: "volume", un: "m³", lado: "instancia" }
};
var y = { parede: 1, laje: 1, forro: 1, pilar: 1, viga: 1, cobertura: 1, escada: 1 };
function z(ga, ha) {
var ia = (Math.round(ga * Math.pow(10, ha)) / Math.pow(10, ha)).toFixed(ha), ja = ia.charAt(0) === "-";
if (ja) ia = ia.slice(1);
var ka = ia.split("."), la = ka[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
if (ja && /^[0.]+$/.test(la) && !/[1-9]/.test(ka[1] || "")) ja = false;
return (ja ? "-" : "") + la + (ka[1] ? "," + ka[1] : "");
}
function A(ga, ha) {
try { return String(ga).localeCompare(String(ha), "pt-BR", { sensitivity: "base", numeric: true }); } catch (ia) { return ga < ha ? -1 : ga > ha ? 1 : 0; }
}
function B(ga, ha) {
var ia = ga == null || ga === "", ja = ha == null || ha === "";
if (ia || ja) return ia && ja ? 0 : (ia ? -1 : 1);
if (h(ga) && h(ha)) { var ka = 1e-9 * Math.max(1, Math.abs(ga), Math.abs(ha)); return ga < ha - ka ? -1 : ga > ha + ka ? 1 : 0; }
if (typeof ga === "boolean" || typeof ha === "boolean") return (ga ? 1 : 0) - (ha ? 1 : 0);
return A(ga, ha);
}
function C(ga, ha) { if (h(ga) && h(ha)) return B(ga, ha) === 0; return B(ga, ha) === 0 && g(ga) === g(ha); }
function D(ga) { return g(ga).trim().replace(/[\s:/\-]+/g, "_").replace(/[^A-Za-zÀ-ÿ0-9_]/g, "").replace(/^([0-9])/, "_$1"); }
function E(ga, ha, ia) {
var ja = c(), ka = [], la = {};
function ma(na) { if (!na || la[na.id]) return; la[na.id] = na; ka.push(na); }
if (ja && ja.REGISTRO[ga]) ja.definicoes(ga).forEach(function (na) { if (na.tabela !== false) ma(na); });
f(ha && ha.pecas).forEach(function (na) {
if (na.categoria !== ga) return;
f(na.params).forEach(function (oa) { if (oa.def && /^(PROJ|FAM):/.test(oa.def.id) && oa.def.tabela !== false) ma(oa.def); });
});
ma(w);
if (ia === "material" && y[ga]) Object.keys(x).forEach(function (na) { ma(x[na]); });
return { lista: ka, porId: la };
}
function F(ga) {
if (Array.isArray(ga)) return ga.every(function (ha) { return !Array.isArray(ha) && F(ha); });
if (ga && typeof ga === "object") return Object.keys(ga).every(function (ha) { return F(ga[ha]); });
return true;
}
function G(ga) { return typeof ga === "string" && ga.length > 0 && ga.length <= 60 && /^[A-Za-z0-9_:\-.]+$/.test(ga); }
function H(ga) {
var ha = [];
if (!ga || typeof ga !== "object" || Array.isArray(ga)) return { ok: false, tabela: null, erros: ["definição de tabela vazia"] };
var ia = c();
var ja = {
nome: g(ga.nome).trim().slice(0, m.nome),
categoria: g(ga.categoria),
tipo: n[ga.tipo] ? ga.tipo : "quantidades",
campos: [], filtros: [], ordenar: [], formato: {}, calculados: {},
fase: ia && ia.FASES.indexOf(ga.fase) >= 0 ? ga.fase : "Construção nova",
filtroFase: p[ga.filtroFase] ? ga.filtroFase : "tudo",
itemizar: ga.itemizar !== false,
totalGeral: !!ga.totalGeral
};
if (!ja.nome) ha.push("a tabela precisa de nome");
if (ia && !ia.REGISTRO[ja.categoria]) ha.push("categoria \"" + ja.categoria + "\" desconhecida");
if (ja.tipo === "material" && !y[ja.categoria]) ha.push("levantamento de material não existe para \"" + ja.categoria + "\"");
var ka = {};
f(ga.campos).forEach(function (la) {
if (!G(la)) { ha.push("campo inválido: " + JSON.stringify(la)); return; }
if (ka[la]) return;
if (ja.campos.length >= m.campos) { ha.push("mais de " + m.campos + " campos: \"" + la + "\" ficou de fora"); return; }
ka[la] = 1; ja.campos.push(la);
});
f(ga.filtros).forEach(function (la, ma) {
if (ja.filtros.length >= m.filtros) { ha.push("mais de " + m.filtros + " filtros"); return; }
if (!la || !G(la.param) || !o[la.op] || !k(la.valor === undefined ? null : la.valor)) { ha.push("filtro " + (ma + 1) + " inválido"); return; }
ja.filtros.push({ param: la.param, op: la.op, valor: la.valor === undefined ? null : la.valor });
});
f(ga.ordenar).forEach(function (la, ma) {
if (ja.ordenar.length >= m.ordenar) { ha.push("mais de " + m.ordenar + " níveis de classificação"); return; }
if (!la || !G(la.param)) { ha.push("classificação " + (ma + 1) + " inválida"); return; }
var na = !!(la.agrupar || la.cabecalho || la.rodape);
ja.ordenar.push({ param: la.param, desc: !!la.desc, agrupar: na, cabecalho: na && la.cabecalho !== false && (la.cabecalho != null ? !!la.cabecalho : true),
rodape: na && !!la.rodape, totais: na && !!la.rodape && la.totais !== false, contagem: na && !!la.rodape && la.contagem !== false });
});
if (ga.formato && typeof ga.formato === "object" && !Array.isArray(ga.formato)) Object.keys(ga.formato).forEach(function (la) {
var ma = ga.formato[la]; if (!G(la) || !ma || typeof ma !== "object" || Array.isArray(ma)) return;
var na = {};
if (ma.casas != null && h(Number(ma.casas))) na.casas = Math.max(0, Math.min(6, Math.round(Number(ma.casas))));
if (typeof ma.un === "string" && ma.un.length <= 6) na.un = ma.un;
if (typeof ma.total === "boolean") na.total = ma.total;
if (ma.oculto === true) na.oculto = true;
if (typeof ma.titulo === "string" && ma.titulo.trim()) na.titulo = ma.titulo.trim().slice(0, m.nome);
if (ma.alinhar === "esquerda" || ma.alinhar === "centro" || ma.alinhar === "direita") na.alinhar = ma.alinhar;
if (Object.keys(na).length) ja.formato[la] = na;
});
if (ga.calculados && typeof ga.calculados === "object" && !Array.isArray(ga.calculados)) Object.keys(ga.calculados).forEach(function (la) {
var ma = ga.calculados[la];
if (Object.keys(ja.calculados).length >= m.calculados) { ha.push("mais de " + m.calculados + " campos calculados"); return; }
if (!/^CALC:[A-Za-z0-9_\-]{1,40}$/.test(la) || !ma || typeof ma !== "object" || !g(ma.nome).trim() || !g(ma.formula).trim()) { ha.push("campo calculado \"" + la + "\" inválido"); return; }
ja.calculados[la] = { nome: g(ma.nome).trim().slice(0, m.nome), formula: g(ma.formula).slice(0, m.formula),
dado: s[ma.dado] ? ma.dado : "numero" };
});
if (!F(ja)) ha.push("lista dentro de lista");
return { ok: !ha.length, tabela: ja, erros: ha };
}
function I(ga, ha) {
var ia = H(ga); if (!ia.tabela) return ia;
var ja = ia.tabela, ka = E(ja.categoria, ha, ja.tipo), la = ia.erros.slice();
function ma(na) { return !!ka.porId[na] || !!ja.calculados[na]; }
ja.campos = ja.campos.filter(function (na) { if (ma(na)) return true; la.push("o campo \"" + na + "\" não existe em " + J(ja.categoria) + " (saiu da tabela)"); return false; });
ja.filtros = ja.filtros.filter(function (na) { if (ma(na.param)) return true; la.push("o filtro por \"" + na.param + "\" saiu: o campo não existe"); return false; });
ja.ordenar = ja.ordenar.filter(function (na) { if (ma(na.param)) return true; la.push("a classificação por \"" + na.param + "\" saiu: o campo não existe"); return false; });
return { ok: ia.ok && la.length === ia.erros.length, tabela: ja, erros: la, disponiveis: ka };
}
function J(ga) { var ha = c(); return ha && ha.REGISTRO[ga] ? ha.REGISTRO[ga].nome : ga; }
function K(ga, ha) {
var ia = e(), ja = function (qa) { var ra = ga.porId[qa]; return ra ? ra.valor : null; };
var ka = "<Por categoria>";
if (ga.categoria === "parede") {
var la = ha && ha.tipoParede;
if (la && f(la.camadas).length && ia && ia.camadasDe) {
var ma = ia.camadasDe(ha, ja("RA_PAREDE_AREA_VAOS") || 0);
return f(la.camadas).map(function (qa, ra) {
var sa = ma[ra] || {};
return { nome: g(qa.material) || ka, camada: g(qa.rotulo) + (qa.face ? " (" + ({ fora: "face externa", dentro: "face interna", nucleo: "núcleo" }[qa.face] || qa.face) + ")" : ""), area: h(sa.area) ? sa.area : null, volume: h(sa.volume) ? sa.volume : null };
});
}
return [{ nome: g(ja("STRUCTURAL_MATERIAL_PARAM")) || ka, camada: "Núcleo", area: ja("HOST_AREA_COMPUTED"), volume: ja("HOST_VOLUME_COMPUTED") }];
}
if (ga.categoria === "forro") {
var na = ha && ha.tipoForro, oa = ja("HOST_AREA_COMPUTED");
if (na && f(na.camadas).length) return f(na.camadas).map(function (qa) {
return { nome: g(qa.material) || ka, camada: g(qa.rotulo), area: oa, volume: h(oa) && h(Number(qa.e)) ? oa * Number(qa.e) : null };
});
return [{ nome: g(ja("MATERIAL_ID_PARAM")) || ka, camada: "Forro", area: oa, volume: ja("HOST_VOLUME_COMPUTED") }];
}
if (ga.categoria === "laje") return [{ nome: g(ja("STRUCTURAL_MATERIAL_PARAM")) || ka, camada: "Núcleo", area: ja("HOST_AREA_COMPUTED"), volume: ja("HOST_VOLUME_COMPUTED") }];
if (ga.categoria === "pilar" || ga.categoria === "viga") {
var pa = ja("RA_PECA_AREA_FORMA"); if (pa == null) pa = ja("STEEL_ELEM_PAINT_AREA"); if (pa == null) pa = ja("RA_PECA_AREA_SUPERFICIE");
return [{ nome: g(ja("STRUCTURAL_MATERIAL_PARAM")) || ka, camada: "Seção", area: pa, volume: ja("HOST_VOLUME_COMPUTED") }];
}
if (ga.categoria === "cobertura") return [{ nome: ka, camada: "Cobertura", area: ja("HOST_AREA_COMPUTED"), volume: ja("HOST_VOLUME_COMPUTED") }];
if (ga.categoria === "escada") return [{ nome: "Concreto armado", camada: "Lance e patamar", area: ja("RA_ESCADA_AREA_PISO"), volume: ja("RA_ESCADA_VOLUME") }];
return [];
}
function L(ga, ha, ia) {
var ja = c(), ka = ja ? ja.FASES : ["Existente", "Construção nova"], la = ka.indexOf(ha);
var ma = ga.porId.PHASE_CREATED ? g(ga.porId.PHASE_CREATED.valor) : "Construção nova";
var na = ga.porId.PHASE_DEMOLISHED ? g(ga.porId.PHASE_DEMOLISHED.valor) : "Nenhum";
var oa = ka.indexOf(ma); if (oa < 0) oa = ka.length - 1;
var pa = na && na !== "Nenhum" ? ka.indexOf(na) : -1;
if (oa > la) return false;
if (pa >= 0 && pa < la) return false;
if (ia === "novo") return oa === la;
if (ia === "existente") return oa < la && pa < 0;
return true;
}
function M(ga, ha) {
var ia = ga == null || ga === "";
if (ha.op === "temValor") return !ia;
if (ha.op === "semValor") return ia;
var ja = ha.valor;
if (h(ga) && (h(ja) || (typeof ja === "string" && ja.trim() !== "" && isFinite(Number(String(ja).replace(",", ".")))))) {
var ka = h(ja) ? ja : Number(String(ja).replace(",", "."));
var la = 1e-9;
switch (ha.op) {
case "igual": return Math.abs(ga - ka) <= la; case "diferente": return Math.abs(ga - ka) > la;
case "maior": return ga > ka + la; case "maiorIgual": return ga >= ka - la;
case "menor": return ga < ka - la; case "menorIgual": return ga <= ka + la;
}
}
var ma = g(typeof ga === "boolean" ? (ga ? "Sim" : "Não") : ga).toLowerCase(), na = g(ja).toLowerCase();
switch (ha.op) {
case "igual": return ma === na; case "diferente": return ma !== na;
case "contem": return ma.indexOf(na) >= 0; case "naoContem": return ma.indexOf(na) < 0;
case "comeca": return ma.indexOf(na) === 0; case "naoComeca": return ma.indexOf(na) !== 0;
case "termina": return na.length <= ma.length && ma.slice(ma.length - na.length) === na;
case "naoTermina": return !(na.length <= ma.length && ma.slice(ma.length - na.length) === na);
case "maior": return B(ga, ja) > 0; case "maiorIgual": return B(ga, ja) >= 0;
case "menor": return B(ga, ja) < 0; case "menorIgual": return B(ga, ja) <= 0;
}
return false;
}
function N(ga, ha) {
ha = ha || {};
var ia = ha.res || { pecas: [] }, ja = I(ga, ia), ka = ja.tabela, la = ja.erros.slice();
if (!ka) return { tabela: null, colunas: [], linhas: [], totalGeral: null, contagem: 0, avisos: la };
var ma = ja.disponiveis;
function na(Na) { if (ka.calculados[Na]) { var Oa = ka.calculados[Na]; return { id: Na, nome: Oa.nome, dado: Oa.dado, un: oa(Oa.dado), calculado: true }; } return ma.porId[Na]; }
function oa(Na) { var Oa = q[Na]; return Oa ? Object.keys(Oa)[0] : ""; }
var pa = ka.campos.map(function (Na) {
var Oa = na(Na), Pa = ka.formato[Na] || {}, Qa = q[Oa.dado], Ra = Qa && Pa.un && Qa[Pa.un] ? Pa.un : (Qa ? (Qa[Oa.un] ? Oa.un : oa(Oa.dado)) : (Oa.un || ""));
var Sa = !!s[Oa.dado];
return { id: Na, nome: Oa.nome, titulo: Pa.titulo || Oa.nome, dado: Oa.dado, un: Ra, fator: Qa && Qa[Ra] ? Qa[Ra] : 1,
casas: Pa.casas != null ? Pa.casas : (r[Oa.dado] != null ? r[Oa.dado] : 2), numerico: Sa,
total: Sa && (Pa.total != null ? !!Pa.total : v(Oa)), oculto: !!Pa.oculto, alinhar: Pa.alinhar || (Sa ? "direita" : "esquerda") };
});
var qa = {}; pa.forEach(function (Na) { qa[Na.id] = Na; });
var ra = {}; ka.campos.concat(ka.filtros.map(function (Na) { return Na.param; })).concat(ka.ordenar.map(function (Na) { return Na.param; })).forEach(function (Na) { ra[Na] = 1; });
var sa = Object.keys(ka.calculados).filter(function (Na) { return ra[Na]; });
var ta = d(), ua = {};
var va = {};
if (ka.tipo === "material" && ha.estado) ["caixas", "coberturas", "forros"].forEach(function (Na) { f(ha.estado[Na]).forEach(function (Oa) { if (Oa) va[String(Oa.id)] = Oa; }); });
var wa = [], xa = 0;
f(ia.pecas).forEach(function (Na) {
if (Na.categoria !== ka.categoria) return;
if (!L(Na, ka.fase, ka.filtroFase)) return;
var Oa = {};
Object.keys(ra).forEach(function (Qa) {
if (Qa === w.id) Oa[Qa] = 1;
else if (x[Qa] || ka.calculados[Qa]) return;
else Oa[Qa] = Na.porId[Qa] ? Na.porId[Qa].valor : null;
});
var Pa = ka.tipo === "material" ? K(Na, va[Na.id]) : [null];
Pa.forEach(function (Qa) {
var Ra = {}; Object.keys(Oa).forEach(function (Sa) { Ra[Sa] = Oa[Sa]; });
if (Qa) { Ra["MAT:NOME"] = Qa.nome; Ra["MAT:CAMADA"] = Qa.camada; Ra["MAT:AREA"] = Qa.area; Ra["MAT:VOLUME"] = Qa.volume; }
sa.forEach(function (Sa) {
var Ta = ka.calculados[Sa], Ua = {};
Object.keys(Ra).forEach(function (Va) { var Wa = na(Va); if (Wa && h(Ra[Va])) Ua[D(Wa.nome)] = Ra[Va]; });
try { Ra[Sa] = ta ? ta.formula(Ta.formula, Ua) : null; if (!h(Ra[Sa])) Ra[Sa] = null; }
catch (Va) { Ra[Sa] = null; if (!ua[Sa]) { ua[Sa] = 1; la.push("campo calculado \"" + Ta.nome + "\": " + (Va && Va.message) + " (os nomes na fórmula são os dos campos, com _ no lugar do espaço)"); } }
});
wa.push({ ids: [Na.id], v: Ra, ordem: xa++ });
});
});
var ya = wa.filter(function (Na) { return ka.filtros.every(function (Oa) { return M(Na.v[Oa.param], Oa); }); });
ya.sort(function (Na, Oa) {
for (var Pa = 0; Pa < ka.ordenar.length; Pa++) {
var Qa = ka.ordenar[Pa], Ra = B(Na.v[Qa.param], Oa.v[Qa.param]);
if (Ra) return Qa.desc ? -Ra : Ra;
}
return Na.ordem - Oa.ordem;
});
function za(Na, Oa) { return ka.ordenar.every(function (Pa) { return C(Na.v[Pa.param], Oa.v[Pa.param]); }); }
var Aa = [];
if (ka.itemizar || !ka.ordenar.length) Aa = ya.map(function (Na) { return { ids: Na.ids.slice(), v: Na.v, n: 1 }; });
else ya.forEach(function (Na) {
var Oa = Aa[Aa.length - 1];
if (Oa && za(Oa.src, Na)) {
Oa.n++; Oa.ids = Oa.ids.concat(Na.ids);
Object.keys(Na.v).forEach(function (Pa) {
var Qa = qa[Pa];
if (Qa && Qa.total && h(Oa.v[Pa]) && h(Na.v[Pa])) Oa.v[Pa] = Oa.v[Pa] + Na.v[Pa];
else if (Pa === w.id) Oa.v[Pa] = (Oa.v[Pa] || 0) + 1;
else if (!C(Oa.v[Pa], Na.v[Pa])) Oa.v[Pa] = null;
});
} else Aa.push({ ids: Na.ids.slice(), v: i(Na.v), n: 1, src: Na });
});
function Ba(Na, Oa) {
if (Na == null || Na === "") return "";
if (Oa.dado === "simnao") return Na ? "Sim" : "Não";
if (!Oa.numerico) return g(Na);
return z(Number(Na) * Oa.fator, Oa.casas);
}
function Ca(Na) { var Oa = {}; pa.forEach(function (Pa) { Oa[Pa.id] = Ba(Na[Pa.id], Pa); }); return Oa; }
function Da(Na) {
var Oa = {};
pa.forEach(function (Pa) {
if (!Pa.total) return;
var Qa = 0, Ra = false;
Na.forEach(function (Sa) { var Ta = Sa.v[Pa.id]; if (h(Ta)) { Qa += Ta; Ra = true; } });
Oa[Pa.id] = Ra ? l(Qa) : null;
});
return Oa;
}
function Ea(Na) { var Oa = {}; pa.forEach(function (Pa) { Oa[Pa.id] = Na.v[Pa.id] == null ? null : Na.v[Pa.id]; }); return Oa; }
function Fa(Na, Oa) {
if (Na == null || Na === "") return "(vazio)";
var Pa = na(Oa), Qa = qa[Oa] || (Pa ? { dado: Pa.dado, numerico: !!s[Pa.dado], fator: 1, casas: r[Pa.dado] != null ? r[Pa.dado] : 2 } : null);
return Qa ? Ba(Na, Qa) : g(Na);
}
var Ga = ka.ordenar.map(function (Na, Oa) { return { s: Na, i: Oa }; }).filter(function (Na) { return Na.s.agrupar; });
var Ha = [], Ia = [];
function Ja(Na) {
for (var Oa = Ia.length - 1; Oa >= Na; Oa--) {
var Pa = Ia[Oa], Qa = Ga[Oa].s;
if (Qa.rodape) {
var Ra = Qa.totais ? Da(Pa.itens) : {};
Ha.push({ tipo: "rodape", nivel: Oa, titulo: Fa(Pa.valor, Qa.param) + (Qa.contagem ? ": " + Pa.n : ""), valores: Ra, textos: Ca(Ra), ids: Pa.ids, n: Pa.n });
}
}
Ia.length = Na;
}
Aa.forEach(function (Na) {
var Oa = -1;
for (var Pa = 0; Pa < Ga.length; Pa++) {
var Qa = Ga[Pa].s.param, Ra = Ia[Pa];
if (!Ra || !C(Ra.valor, Na.v[Qa])) { Oa = Pa; break; }
}
if (Oa >= 0) {
Ja(Oa);
for (var Sa = Oa; Sa < Ga.length; Sa++) {
var Ta = Ga[Sa].s, Ua = Na.v[Ta.param];
Ia.push({ valor: Ua, itens: [], ids: [], n: 0 });
if (Ta.cabecalho) Ha.push({ tipo: "cabecalho", nivel: Sa, titulo: Fa(Ua, Ta.param), valores: {}, textos: {}, ids: [], n: 0 });
}
}
Ia.forEach(function (Wa) { Wa.itens.push(Na); Wa.ids = Wa.ids.concat(Na.ids); Wa.n += Na.n; });
var Va = Ea(Na);
Ha.push({ tipo: "item", nivel: Ga.length, titulo: "", valores: Va, textos: Ca(Va), ids: Na.ids, n: Na.n });
});
Ja(0);
var Ka = Aa.reduce(function (Na, Oa) { return Na + Oa.n; }, 0);
var La = null;
if (ka.totalGeral) { var Ma = Da(Aa); La = { titulo: "Total geral: " + Ka, valores: Ma, textos: Ca(Ma), n: Ka }; }
return { tabela: ka, colunas: pa, linhas: Ha, totalGeral: La, contagem: Ka, avisos: la };
}
function O(ga) {
if (!ga) return undefined;
if (ga.op === "tabela") {
if (!G(g(ga.id)) || !ga.tabela || typeof ga.tabela !== "object" || Array.isArray(ga.tabela)) return false;
if (!F(ga.tabela)) return false;
if (JSON.stringify(ga.tabela).length > 20000) return false;
var ha = H(ga.tabela);
return ha.ok && !!ha.tabela && !!ha.tabela.nome && (!c() || !!c().REGISTRO[ha.tabela.categoria]);
}
if (ga.op === "tabelaApagar") return G(g(ga.id));
return undefined;
}
function P(ga, ha) {
if (!ga || (ga.op !== "tabela" && ga.op !== "tabelaApagar")) return false;
if (!ha.ext.tabelas) { ha.ext.tabelas = {}; ha.ext.ordemTabelas = []; }
var ia = String(ga.id);
if (ga.op === "tabelaApagar") {
if (!ha.ext.tabelas[ia]) return false;
delete ha.ext.tabelas[ia]; ha.ext.ordemTabelas.splice(ha.ext.ordemTabelas.indexOf(ia), 1);
return true;
}
if (O(ga) !== true) return false;
var ja = H(ga.tabela).tabela; ja.id = ia;
ha.ext.tabelas[ia] = ja;
if (ha.ext.ordemTabelas.indexOf(ia) < 0) ha.ext.ordemTabelas.push(ia);
return true;
}
function Q(ga, ha) {
if (!ga.ext.tabelas) return;
ha.tabelas = ga.ext.ordemTabelas.map(function (ia) { return ga.ext.tabelas[ia]; });
}
function R(ga) {
if (!ga || typeof ga.estender !== "function") return false;
ga.estender({ nome: "tabela", aplicar: P, fim: Q, valida: O });
return true;
}
function S(ga, ha) {
var ia = "tab-" + (g(ha).toLowerCase().normalize ? g(ha).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "") : g(ha).toLowerCase()).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 30);
var ja = {}; f(ga && ga.tabelas).forEach(function (ma) { ja[ma.id] = 1; });
var ka = ia === "tab-" ? "tab-1" : ia, la = 2;
while (ja[ka]) ka = ia + "-" + (la++);
return ka;
}
function T(ga, ha, ia) {
var ja = H(ha);
if (!ja.tabela || !ja.tabela.nome) return { ok: false, motivo: ja.erros[0] || "Tabela inválida." };
if (c() && !c().REGISTRO[ja.tabela.categoria]) return { ok: false, motivo: "Categoria desconhecida: " + ja.tabela.categoria + "." };
if (!ja.tabela.campos.length) return { ok: false, motivo: "Escolha ao menos um campo." };
var ka = {}; f(ga && ga.tabelas).forEach(function (ma) { if (ma.id !== ia) ka[g(ma.nome).toLowerCase()] = 1; });
if (ka[ja.tabela.nome.toLowerCase()]) return { ok: false, motivo: "Já existe uma tabela chamada \"" + ja.tabela.nome + "\"." };
var la = { op: "tabela", id: ia || S(ga, ja.tabela.nome), tabela: ja.tabela };
return { ok: true, op: la, avisos: ja.erros };
}
function U(ga, ha) {
var ia = {
parede: ["ELEM_TYPE_PARAM", "CURVE_ELEM_LENGTH", "HOST_AREA_COMPUTED", "HOST_VOLUME_COMPUTED"],
laje: ["ELEM_TYPE_PARAM", "LEVEL_PARAM", "HOST_AREA_COMPUTED", "HOST_VOLUME_COMPUTED"],
pilar: ["ALL_MODEL_MARK", "ELEM_TYPE_PARAM", "INSTANCE_LENGTH_PARAM", "HOST_VOLUME_COMPUTED"],
viga: ["ALL_MODEL_MARK", "ELEM_TYPE_PARAM", "STRUCTURAL_FRAME_CUT_LENGTH", "HOST_VOLUME_COMPUTED"],
porta: ["ALL_MODEL_MARK", "ELEM_TYPE_PARAM", "GENERIC_WIDTH", "DOOR_HEIGHT", "RA_CONTAGEM"],
janela: ["ALL_MODEL_MARK", "ELEM_TYPE_PARAM", "GENERIC_WIDTH", "DOOR_HEIGHT", "INSTANCE_SILL_HEIGHT_PARAM", "RA_CONTAGEM"],
ambiente: ["ROOM_NUMBER", "ROOM_NAME", "ROOM_AREA", "ROOM_PERIMETER", "ROOM_VOLUME"],
forro: ["ELEM_TYPE_PARAM", "HOST_AREA_COMPUTED", "HOST_PERIMETER_COMPUTED"],
cobertura: ["ELEM_TYPE_PARAM", "HOST_AREA_COMPUTED", "RA_COB_AREA_PROJECAO"],
escada: ["ELEM_TYPE_PARAM", "STAIRS_ACTUAL_NUM_RISERS", "RA_ESCADA_VOLUME"],
guarda: ["ELEM_TYPE_PARAM", "CURVE_ELEM_LENGTH"],
generico: ["ELEM_TYPE_PARAM", "RA_CONTAGEM"]
};
var ja = (ia[ga] || ["ELEM_TYPE_PARAM", "RA_CONTAGEM"]).slice();
if (ha === "material") ja = ["MAT:NOME", "MAT:AREA", "MAT:VOLUME"];
var ka = (ha === "material" ? "Levantamento de material de " : "Tabela de ") + J(ga).toLowerCase();
return { nome: ka, categoria: ga, tipo: ha === "material" ? "material" : "quantidades", campos: ja, filtros: [], ordenar: [], formato: {}, itemizar: true, totalGeral: false };
}
var V = "FF0F2740", W = "FFFFFFFF", X = "FFF1F6FB", Y = "FFE2E8F0", Z = "FF64748B";
function _(ga) { return typeof ga === "string" && /^[=+\-@]/.test(ga) ? "'" + ga : ga; }
function $(ga) { return (String(ga == null ? "" : ga).replace(/[:\\\/?*\[\]]/g, "-").trim().substring(0, 31)) || "Tabela"; }
function aa(ga) { return String(ga == null ? "" : ga).replace(/[\\\/:*?"<>|]/g, "-").replace(/\s+/g, " ").trim().substring(0, 90) || "Tabela"; }
function ba(ga) { return ga > 0 ? "#,##0." + new Array(ga + 1).join("0") : "#,##0"; }
function ca() { var ga = { style: "thin", color: { argb: "FFCBD5E1" } }; return { top: ga, left: ga, bottom: ga, right: ga }; }
function da(ga, ha, ia) {
ia = ia || {};
var ja = new ga.Workbook();
ja.creator = "OrçaPRO"; ja.created = ia.data || new Date();
var ka = ha.tabela || { nome: "Tabela" }, la = ha.colunas.filter(function (wa) { return !wa.oculto; });
var ma = ja.addWorksheet($(ka.nome), { views: [{ state: "frozen", ySplit: 3 }] });
var na = Math.max(1, la.length);
ma.mergeCells(1, 1, 1, na);
var oa = ma.getCell(1, 1); oa.value = _(ka.nome); oa.font = { bold: true, size: 13, color: { argb: V } };
ma.mergeCells(2, 1, 2, na);
var pa = ma.getCell(2, 1);
pa.value = (n[ka.tipo] || "Tabela") + " · " + J(ka.categoria) + " · " + ha.contagem + (ha.contagem === 1 ? " elemento" : " elementos") +
(ia.obra ? " · obra: " + ia.obra : "") + " · gerado em " + (ia.dataTexto || new Date().toLocaleString("pt-BR"));
pa.font = { size: 10, color: { argb: Z } };
var qa = ma.getRow(3);
la.forEach(function (wa, xa) {
var ya = qa.getCell(xa + 1);
ya.value = wa.titulo + (wa.un ? " (" + wa.un + ")" : "");
ya.font = { bold: true, color: { argb: W } };
ya.fill = { type: "pattern", pattern: "solid", fgColor: { argb: V } };
ya.alignment = { vertical: "middle", wrapText: true, horizontal: wa.alinhar === "direita" ? "right" : (wa.alinhar === "centro" ? "center" : "left") };
ya.border = ca();
ma.getColumn(xa + 1).width = Math.max(10, Math.min(48, (wa.titulo.length + (wa.un ? wa.un.length + 3 : 0)) + 4));
});
qa.height = 28;
var ra = 3, sa = 0;
function ta(wa, xa) {
if (wa == null || wa === "") return "";
if (xa.dado === "simnao") return wa ? "Sim" : "Não";
if (xa.numerico) return Math.round(Number(wa) * xa.fator * 1e6) / 1e6;
return _(g(wa));
}
function ua(wa, xa) {
ra++;
var ya = ma.getRow(ra);
la.forEach(function (za, Aa) {
var Ba = ya.getCell(Aa + 1), Ca = wa.valores[za.id];
if (Aa === 0 && (Ca == null || Ca === "")) Ba.value = _(wa.titulo);
else { Ba.value = ta(Ca, za); if (za.numerico && h(Ba.value)) Ba.numFmt = ba(za.casas); }
Ba.font = { bold: true }; Ba.border = ca();
Ba.fill = { type: "pattern", pattern: "solid", fgColor: { argb: xa } };
if (za.alinhar === "direita") Ba.alignment = { horizontal: "right" };
});
}
ha.linhas.forEach(function (wa) {
if (wa.tipo === "cabecalho") {
ra++; ma.mergeCells(ra, 1, ra, na);
var xa = ma.getCell(ra, 1); xa.value = _(wa.titulo); xa.font = { bold: true, color: { argb: V } };
xa.fill = { type: "pattern", pattern: "solid", fgColor: { argb: Y } }; xa.border = ca();
sa = 0; return;
}
if (wa.tipo === "rodape") { ua(wa, Y); return; }
ra++;
var ya = ma.getRow(ra);
la.forEach(function (za, Aa) {
var Ba = ya.getCell(Aa + 1), Ca = ta(wa.valores[za.id], za);
Ba.value = Ca;
if (za.numerico && h(Ca)) Ba.numFmt = ba(za.casas);
Ba.border = ca();
if (sa % 2) Ba.fill = { type: "pattern", pattern: "solid", fgColor: { argb: X } };
if (za.alinhar === "direita") Ba.alignment = { horizontal: "right" };
else if (za.alinhar === "centro") Ba.alignment = { horizontal: "center" };
});
sa++;
});
if (ha.totalGeral) ua(ha.totalGeral, "FFCBD5E1");
ra += 2;
ma.mergeCells(ra, 1, ra, na);
var va = ma.getCell(ra, 1);
va.value = "Números do modelo do OrçaPRO, lidos do registro de parâmetros — os mesmos das Propriedades, do IFC exportado e do Orçamento do modelo. " +
"Unidade de cada coluna no cabeçalho; os totais somam os valores exatos (não os arredondados).";
va.font = { italic: true, size: 9.5, color: { argb: "FFB45309" } };
va.alignment = { wrapText: true };
ma.getRow(ra).height = 30;
return ja;
}
var ea = {
LIM: m, TIPOS: n, OPS_FILTRO: o, FILTROS_FASE: p, UNS: q, CASAS: r,
CONTAGEM: w, MAT: x, CATS_MATERIAL: y,
camposDisponiveis: E, normalizarForma: H, normalizar: I,
gerar: N, passaFiltro: M, cmpValor: B, mesmoValor: C, somaPadrao: v, nomeFormula: D, naFase: L, camadasMaterial: K,
opValida: O, aplicarOp: P, registrar: R, novoId: S, opTabela: T, modelo: U,
semListaEmLista: F, nomeCategoria: J,
construirXlsx: da, nomeArquivo: aa, _seguro: _, br: z
};
if (a.BimEdit) R(a.BimEdit);
else { var fa = b("BimEdit", "./bimedit.js"); if (fa) R(fa); }
a.BimTabela = ea;
if (typeof module !== "undefined" && module.exports) module.exports = ea;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
