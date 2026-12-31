/*RA:6bf9dd2629157b28d5c112f5b0b7384d:c14533a50b8f5fead516588d3238c625*/
(function (a) {
"use strict";
function b(t) { return Array.isArray(t) ? t : []; }
function c(t) { var u = Number(t); return t !== null && t !== "" && t !== undefined && isFinite(u) ? u : null; }
function d(t, u) { return t == null || !isFinite(t) ? "—" : t.toFixed(u == null ? 1 : u).replace(".", ","); }
var e = { janela: "Aparelho de janela", hiwall: "Split hi-wall", pisoteto: "Split piso-teto", cassete: "Split cassete", duto: "Split duto (embutido no forro)",
multisplit: "Multi-split (uma condensadora para vários ambientes)", vrf: "VRF (vazão de refrigerante variável)", chiller_fancoil: "Chiller + fancoils", self: "Self-contained",
exaustao: "Exaustão mecânica", ventilacao: "Ventilação natural (sem climatização)" };
var f = {
custo: ["janela", "hiwall", "pisoteto", "cassete", "duto"],
ruido: ["duto", "cassete", "hiwall", "pisoteto", "janela"],
estetica: ["duto", "cassete", "hiwall", "pisoteto", "janela"],
padrao_residencial: ["hiwall", "pisoteto", "cassete", "duto", "janela"],
padrao_comercial: ["cassete", "duto", "hiwall", "pisoteto", "janela"]
};
var g = ["custo", "ruido", "estetica"];
var h = 3;
var i = ["janela", "hiwall", "pisoteto", "cassete", "duto"];
var j = { banheiro: 1, circulacao: 1, servico: 1, garagem: 1, deposito: 1 };
var k = { banheiro: 1, cozinha: 1, servico: 1 };
function l(t) { return b(t.paredes).some(function (u) { return u.externa; }); }
function m(t) { return typeof t.climatizar === "boolean" ? t.climatizar : !j[t.uso] && t.uso !== "cozinha"; }
function n(t, u, v, w) {
var x = [], y = [], z = v && v.requerida_BTUh, A = l(u), B = u.forro || {};
var C = w.maior.hiwall, D = w.temCatalogo[t];
if (!D) x.push("equipamento a definir: o catálogo de " + e[t].toLowerCase() + " ainda não foi extraído (pendente)");
if (t === "janela") {
if (!A) y.push("sem parede externa: o aparelho de janela precisa atravessar a fachada");
else x.push("parede externa disponível; menor custo; compressor no ambiente (mais ruído)");
} else if (t === "hiwall") {
if (z != null && C != null && z > C) y.push("carga de " + Math.round(z) + " BTU/h acima do maior hi-wall do catálogo (" + C + " BTU/h)");
x.push(A ? "condensadora na fachada do próprio ambiente (linha curta)" : "sem parede externa: condensadora REMOTA, linha pelo forro/parede até a fachada ou a área técnica");
x.push("evaporadora aparente na parede; instalação mais simples");
} else if (t === "pisoteto") {
if (z != null && C != null && z > C) x.push("carga acima do maior hi-wall do catálogo (" + C + " BTU/h): piso-teto atende ambiente grande com uma unidade");
else x.push("unidade de teto/parede para ambiente amplo; aparente");
if (!A) x.push("condensadora remota");
} else if (t === "cassete" || t === "duto") {
if (!B.existe) y.push("sem forro: " + (t === "cassete" ? "o cassete" : "a unidade dutada") + " fica entre o forro e a laje");
else if (c(B.plenum_m) == null) x.push("forro existe, plenum não medido (sem laje acima no modelo): conferir com a altura da unidade do catálogo");
else {
var E = w.alturaUnidade[t];
if (E != null && B.plenum_m < E) y.push("plenum de " + d(B.plenum_m, 2) + " m menor que a unidade (" + d(E, 2) + " m)");
else x.push("plenum de " + d(B.plenum_m, 2) + " m" + (E != null ? " ≥ unidade " + d(E, 2) + " m" : " — altura da unidade pendente de catálogo"));
}
if (t === "cassete") x.push("insuflamento em 4 vias pelo forro: distribuição uniforme, embutido");
else x.push("insuflamento por grelhas/difusores e retorno pelo forro: silencioso e embutido; atende ambiente sem parede externa");
if (!A) x.push("condensadora remota");
}
return { tipo: t, nome: e[t], viavel: y.length === 0, justificativa: x, impedimentos: y,
criterios: { custo: f.custo.indexOf(t), ruido: f.ruido.indexOf(t), estetica: f.estetica.indexOf(t),
padrao_residencial: f.padrao_residencial.indexOf(t), padrao_comercial: f.padrao_comercial.indexOf(t) }, equipamentoNoCatalogo: !!D };
}
function o(t) {
var u = { maior: {}, temCatalogo: {}, alturaUnidade: {} };
b(t).forEach(function (v) {
u.temCatalogo[v.tipo] = true;
if (v.capacidade_BTUh != null && (u.maior[v.tipo] == null || v.capacidade_BTUh > u.maior[v.tipo])) u.maior[v.tipo] = v.capacidade_BTUh;
var w = c((v.evaporadora.dim || {}).altura_mm);
if (w != null) { w = w / 1000; if (u.alturaUnidade[v.tipo] == null || w > u.alturaUnidade[v.tipo]) u.alturaUnidade[v.tipo] = w; }
});
return u;
}
function p(t, u, v) {
var w = b(u).filter(function (x) { return f[x]; });
if (!w.length) w = [v === "padrao_comercial" ? "padrao_comercial" : "padrao_residencial"];
g.forEach(function (x) { if (w.indexOf(x) < 0) w.push(x); });
return t.slice().sort(function (x, y) {
for (var z = 0; z < w.length; z++) { var A = x.criterios[w[z]] - y.criterios[w[z]]; if (A) return A; }
return 0;
});
}
function q(t, u, v, w, x) {
w = w || {};
if (!m(t)) {
var y = [];
if (k[t.uso]) {
var z = !b(t.vidros).length;
var A = { tipo: "exaustao", nome: e.exaustao, viavel: true, justificativa: [z ? "ambiente sem janela: exaustão mecânica para o exterior" : "exaustão do ar viciado (umidade/odor) para o exterior"], impedimentos: [], criterios: {} };
if (x) { var B = x.consulta("cl.exaustao.vazao", { uso: t.uso }, "trocas_h", "exaustão de " + (t.nome || t.id)); if (B.ok && c(t.volume_m3) != null) { A.vazao_m3h = c(B.valor) * t.volume_m3; A.justificativa.push("vazão = " + d(c(B.valor)) + " trocas/h × " + d(t.volume_m3, 2) + " m³ = " + d(A.vazao_m3h) + " m³/h"); } else A.justificativa.push("vazão de exaustão pendente (cl.exaustao.vazao)"); }
y.push(A);
} else y.push({ tipo: "ventilacao", nome: e.ventilacao, viavel: true, justificativa: ["uso " + (t.uso || "?") + " não climatizado por padrão (ambiente.climatizar = true força)"], impedimentos: [], criterios: {} });
return { climatizar: false, solucoes: y, todas: y };
}
var C = o(v);
var D = i.map(function (H) { return n(H, t, u, C); });
var E = w.edificacao === "comercial" || /escritorio|loja|reuniao|restaurante|escola/.test(t.uso || "");
var F = E ? "padrao_comercial" : "padrao_residencial";
var G = p(D.filter(function (H) { return H.viavel; }), w.prioridade, F);
return { climatizar: true, solucoes: G.slice(0, h), todas: D, prioridade: b(w.prioridade).length ? w.prioridade : [F] };
}
function r(t, u, v, w, x) {
v = v || {}; x = x || {};
var y = b(t).filter(function (M) { return m(M) && u[M.id] && u[M.id].requerida_BTUh != null; });
var z = [];
if (y.length < 2) return z;
var A = y.reduce(function (M, N) { return M + u[N.id].requerida_BTUh; }, 0);
var B = c(x.simultaneidade), C = "entrada";
if (B == null && w) { var D = w.consulta("cl.simultaneidade", { uso: x.edificacao || "residencial" }, "fator", "simultaneidade da central"); if (D.ok) { B = c(D.valor); C = "norma"; } }
if (B == null) { B = 1; C = "padrao_motor"; }
var E = {}; y.forEach(function (M) { E[M.pavimento || "?"] = 1; });
var F = Object.keys(E).length, G = x.edificacao === "comercial" || y.some(function (M) { return /escritorio|loja|reuniao/.test(M.uso || ""); });
var H = v.central === "sim" || v.reduzirFachada === true;
var I = y.length;
function J(M, N) {
var O = { tipo: M, nome: e[M], ambientes: y.map(function (P) { return P.id; }), soma_BTUh: Math.round(A), simultaneidade: B, simultaneidadeOrigem: C,
carga_BTUh: Math.round(A * B), condensadoras: 1, fachadaEvitada: I - 1, recomendada: H,
justificativa: [I + " evaporadora(s) numa só condensadora: " + (I - 1) + " condensadora(s) a menos na fachada",
C === "padrao_motor" ? "simultaneidade = 1 (soma das cargas, sem diversidade — conservador; CONTRATO-CLIMA §6.10)" : "simultaneidade = " + d(B, 2) + " (" + C + ")"],
pendencias: ["catálogo de " + e[M].toLowerCase() + " não extraído: capacidade da condensadora, nº máximo de evaporadoras e limites de tubulação pendentes"] };
(N || []).forEach(function (P) { O.justificativa.push(P); });
if (w && (H || v.central === "chiller" || v.central === "self")) w.pendencia("catalogo.clim." + M, "sem catálogo de " + e[M] + " extraído", "solução central");
return O;
}
var K = J("multisplit", ["indicado para residência/poucos ambientes no mesmo pavimento"]);
var L = J("vrf", ["indicado para muitos ambientes, mais de um pavimento ou uso comercial; controle individual"]);
if (G || F > 1) z.push(L, K); else z.push(K, L);
if (v.central === "chiller" || v.central === "self") z.unshift(J(v.central === "chiller" ? "chiller_fancoil" : "self", ["pedido do usuário"]));
return z;
}
var s = { VERSAO: 1, NOMES: e, ORDENS: f, PRIORIDADE_PADRAO: g, TIPOS_AMBIENTE: i,
climatiza: m, temParedeExterna: l, avaliar: n, infoCatalogo: o, ordenar: p,
porAmbiente: q, centrais: r };
a.ClimSistema = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
