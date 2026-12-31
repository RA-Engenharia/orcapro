/*RA:c22e0816a96db049f3c41e6c32528216:bbc1a239ec5ebd4f3f74e0aff7b2c3c7*/
(function (a) {
"use strict";
function b(q) { return Array.isArray(q) ? q : []; }
function c(q) { return typeof q === "number" && isFinite(q); }
function d(q) { return Math.round(q * 100) / 100; }
function e(q) { return Math.round(q * 1000) / 1000; }
var f = "Planejamento de apoio — a duração vem SÓ da produtividade informada; o responsável pela obra confere e assina";
function g(q, r) { var s = 0; b(q.quantitativos && q.quantitativos.pecas).forEach(function (t) { if (t.peca === r && t.grupo === "concreto" && c(t.quantidade)) s += t.quantidade; }); return s; }
function h(q, r, s) { if (!(q > 1e-9)) return 0; if (!(r > 0)) return null; return Math.max(1, Math.ceil(q / (r * (s > 0 ? s : 1)) - 1e-9)); }
function i(q, r) {
r = r || {};
var s = { ok: false, rotulo: f, atividades: [], pendencias: [], avisos: [], modo: "etapas", total: null, nEtapas: 0 };
if (!q || !q._g) { s.motivo = "Sem ponte resolvida."; return s; }
var t = q._g, u = t.P, v = u.obra || {}, w = q.op.tipo, x = t.G, y = t.vaos.length, z = t.apoios, A = s.atividades, B = {};
function C(_, $, aa, ba, ca, da) {
var ea = { id: _, nome: $, grupo: aa, dur: ba, pred: ca || [], pendente: ba === null, ini: null, fim: null, etapa: 0 };
if (da) Object.keys(da).forEach(function (fa) { ea[fa] = da[fa]; });
A.push(ea); B[_] = ea; if (ba === null) s.pendencias.push("Duração pendente: " + $ + " — informe a produtividade (" + (da && da.prodCampo || "obra") + ")."); return ea;
}
var D = z.filter(function (_) { return _.tipo === "encontro"; }).length, E = z.filter(function (_) { return _.tipo !== "encontro"; }).length;
var F = g(q, "encontro-parede") + g(q, "cortina") + g(q, "ala"), G = g(q, "laje-transicao"), H = g(q, "pilar") + g(q, "travessa");
var I = x.n, J = g(q, "viga"), K = b(q.quantitativos && q.quantitativos.pecas).filter(function (_) { return _.grupo === "apoio"; }).reduce(function (_, $) { return _ + ($.quantidade || 0); }, 0);
var L = g(q, "transversina"), M = g(q, "laje"), N = b(q.quantitativos.pecas).filter(function (_) { return _.grupo === "linear" && /Barreiras/.test(_.item); }).reduce(function (_, $) { return _ + $.quantidade; }, 0) + b(q.quantitativos.pecas).filter(function (_) { return _.peca === "passeio"; }).length * 0;
var O = g(q, "barreira") + g(q, "passeio"), P = b(q.quantitativos.pecas).filter(function (_) { return /Pavimento \(área\)/.test(_.item); }).reduce(function (_, $) { return _ + $.quantidade; }, 0), Q = (y + 1) * x.B;
var R = t.vaos.reduce(function (_, $) { return _ + $.Lv; }, 0), S = (q.quantitativos.pecas.filter(function (_) { return _.grupo === "linear" && /Barreiras|Guarda-corpo/.test(_.item); }).reduce(function (_, $) { return _ + $.quantidade; }, 0)) || R * 2;
var T = v.pistas > 0 ? v.pistas : 1;
C("canteiro", "Canteiro: mobilização e acessos", "canteiro", v.diasCanteiro > 0 ? Math.round(v.diasCanteiro) : null, [], { prodCampo: "dias de canteiro" });
z.forEach(function (_) { C("fund" + _.k, "Fundações do apoio " + (_.k + 1) + " (volume ilustrativo)", "fundacao", v.diasFundApoio > 0 ? Math.round(v.diasFundApoio) : null, ["canteiro"], { k: _.k, prodCampo: "dias por apoio de fundação" }); });
z.forEach(function (_) {
if (_.tipo === "encontro") C("enc" + _.k, "Encontro " + (_.k === 0 ? "inicial" : "final"), "encontro", h(F / Math.max(1, D), v.prodEncontro), ["fund" + _.k], { k: _.k, prodCampo: "prodEncontro (m³/dia)", qtd: F / Math.max(1, D), un: "m³" });
else C("pil" + _.k, "Pilares e travessa do eixo " + (_.k + 1), "pilar", h(H / Math.max(1, E), v.prodPilar), ["fund" + _.k], { k: _.k, prodCampo: "prodPilar (m³/dia)", qtd: H / Math.max(1, E), un: "m³" });
});
z.forEach(function (_) {
if (_.tipo !== "encontro") return;
C("aterro" + _.k, "Aterro compactado atrás do encontro " + (_.k === 0 ? "inicial" : "final"), "aterro", v.diasAterro > 0 ? Math.round(v.diasAterro) : null, ["enc" + _.k], { k: _.k, prodCampo: "dias de aterro do encontro" });
C("trans" + _.k, "Laje de transição do encontro " + (_.k === 0 ? "inicial" : "final"), "transicao", h(G / Math.max(1, D), v.prodEncontro), ["aterro" + _.k], { k: _.k, prodCampo: "prodEncontro (m³/dia)", qtd: G / Math.max(1, D), un: "m³" });
});
var U = z.map(function (_) { return (_.tipo === "encontro" ? "enc" : "pil") + _.k; });
C("aparelhos", "Aparelhos de apoio (" + K + " un)", "aparelho", h(K, v.prodAparelho), U, { prodCampo: "prodAparelho (un/dia)", qtd: K, un: "un" });
if (w !== "laje") C("premold", w === "mista" ? "Fabricação das longarinas de aço (paralela)" : "Pré-moldagem das longarinas (paralela, " + T + " pista(s))", "premold", w === "mista" ? h(J || 1, v.prodPremold, T) : h(J, v.prodPremold, T), ["canteiro"], { prodCampo: "prodPremold (m³/dia por pista) e pistas", qtd: J, un: "m³" });
var V = null, W = null;
t.vaos.forEach(function (_, $) {
var aa = [];
if (w !== "laje") { aa = ["aparelhos", "premold"]; if (V) aa.push(V); C("lanc" + _.n, "Lançamento das " + I + " longarinas do vão " + _.n, "lancamento", h(I, v.prodLanc), aa, { v: _.n, prodCampo: "prodLanc (longarinas/dia)", qtd: I, un: "un" }); V = "lanc" + _.n; }
var ba = w !== "laje" ? ["lanc" + _.n] : ["aparelhos"];
if (w !== "laje") { C("transv" + _.n, "Transversinas do vão " + _.n, "transversina", h(L / y, v.prodTransv), ba, { v: _.n, prodCampo: "prodTransv (m³/dia)", qtd: L / y, un: "m³" }); ba = ["transv" + _.n]; }
if (W) ba = ba.concat([W]);
C("laje" + _.n, "Laje do tabuleiro do vão " + _.n, "laje", h(M / y, v.prodLaje), ba, { v: _.n, prodCampo: "prodLaje (m³/dia)", qtd: M / y, un: "m³" }); W = "laje" + _.n;
});
C("cura", "Cura da laje", "cura", v.diasCura > 0 ? Math.round(v.diasCura) : null, [W], { prodCampo: "diasCura" });
C("barreiras", "Barreiras, passeios e guarda-corpo", "barreira", h(S, v.prodBarreira), ["cura"], { prodCampo: "prodBarreira (m/dia)", qtd: S, un: "m" });
C("pav", "Pavimento", "pavimento", h(P, v.prodPav), ["cura", "barreiras"], { prodCampo: "prodPav (m²/dia)", qtd: P, un: "m²" });
C("juntas", "Juntas de dilatação", "junta", h(Q, v.prodJunta), ["pav"], { prodCampo: "prodJunta (m/dia)", qtd: Q, un: "m" });
C("desmob", "Desmobilização do canteiro", "desmob", v.diasDesmob > 0 ? Math.round(v.diasDesmob) : null, ["juntas"], { prodCampo: "diasDesmob" });
A.forEach(function (_) { _.etapa = 0; });
var X = true, Y = 0; while (X && Y++ < 200) { X = false; A.forEach(function (_) { _.pred.forEach(function ($) { if (B[$].etapa + 1 > _.etapa) { _.etapa = B[$].etapa + 1; X = true; } }); }); }
s.nEtapas = A.reduce(function (_, $) { return Math.max(_, $.etapa); }, 0) + 1;
var Z = A.every(function (_) { return _.dur !== null; });
if (Z) {
A.forEach(function (_) { var $ = 0; _.pred.forEach(function (aa) { if (B[aa].fim > $) $ = B[aa].fim; }); _.ini = $; _.fim = $ + _.dur; });
s.total = A.reduce(function (_, $) { return Math.max(_, $.fim); }, 0); s.modo = "datas";
} else { s.avisos.push("Há atividade sem duração informada: a animação segue por ETAPAS (sem datas). Nenhum prazo foi inventado."); }
s.canteiro = o(q, s);
s.pendencias = s.pendencias.concat(s.canteiro.pendencias);
s.ok = true;
return s;
}
function j(q) { var r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(q || "")); if (!r) return null; var s = new Date(Date.UTC(+r[1], +r[2] - 1, +r[3])); return isNaN(s.getTime()) ? null : s; }
function k(q, r, s) {
var t = j(q); if (!t) return null; var u = Math.max(1, Math.min(7, Math.round(s || 5))), v = 0, w = 0;
function x(y) { var z = y.getUTCDay(); return u >= 7 || (z >= 1 && z <= u); }
while (!x(t) && w++ < 10) t = new Date(t.getTime() + 86400000);
r = Math.max(0, Math.floor(r)); while (v < r && w++ < 100000) { t = new Date(t.getTime() + 86400000); if (x(t)) v++; }
return t;
}
function l(q) { if (!q) return ""; var r = function (s) { return (s < 10 ? "0" : "") + s; }; return r(q.getUTCDate()) + "/" + r(q.getUTCMonth() + 1) + "/" + q.getUTCFullYear(); }
function m(q, r) {
var s = {}; if (!q) return s;
q.atividades.forEach(function (t) {
var u = q.modo === "datas" ? t.ini : t.etapa, v = q.modo === "datas" ? t.fim : t.etapa + 1;
if (r >= v - 1e-9 && (v > u || r >= u)) s[t.id] = "concluido"; else if (r >= u - 1e-9 && r < v - 1e-9) s[t.id] = "execucao"; else s[t.id] = "futuro";
});
return s;
}
function n(q, r) {
var s = q.grupo, t = q.v, u = q.k, v = {}; r.atividades.forEach(function (x) { v[x.id] = true; });
var w = null;
if (s === "laje") w = "laje" + t; else if (s === "pavimento") w = "pav"; else if (s === "viga" || s === "aco") w = "lanc" + t; else if (s === "transversina") w = "transv" + t;
else if (s === "neoprene") w = "aparelhos"; else if (s === "barreira" || s === "passeio" || s === "guarda") w = "barreiras"; else if (s === "junta") w = "juntas";
else if (s === "encontro" || s === "ala") w = "enc" + u; else if (s === "transicao") w = "trans" + u; else if (s === "pilar" || s === "travessa") w = "pil" + u;
return w && v[w] ? w : null;
}
function o(q, r) {
var s = q._g, t = s.G, u = s.P, v = u.obra || {}, w = s.T, x = s.apoios, y = { proxies: [], guindaste: null, pendencias: [], premissas: [], pistas: null, acesso: null, fundacoes: [] };
var z = s.vaos[0], A = s.vaos[0], B = (A.s0 + A.s1) / 2, C = t.xR;
x.forEach(function (O) {
if (O.base == null) return;
var P = O.tipo === "encontro" ? u.encontro.bT / 2 + 0.6 : Math.max(u.pilar.D, u.pilar.bT) * 0.9, Q = O.travessa ? O.travessa.B : t.B;
y.proxies.push({ tipo: "fundacao", atividade: "fund" + O.k, k: O.k, s0: O.s - P, s1: O.s + P, off0: -Q / 2, off1: Q / 2, y0: O.base - 1.2, y1: O.base, ilustrativo: true, nome: "Fundação (ilustrativa) do apoio " + (O.k + 1) });
});
y.premissas.push("Fundações: volume ILUSTRATIVO sob cada apoio (1,2 m de altura, largura da travessa/encontro): não é dimensionamento.");
if (q.op.tipo !== "laje") {
if (v.pistas > 0 && v.larguraPista > 0) {
var D = x[0].s - 10, E = A.Lv + 2, F = v.pistas * v.larguraPista, G = C + 6;
var H = x[0].terreno != null ? x[0].terreno : (x[0].yGreide - 5);
y.pistas = { s0: D - E, s1: D, off0: G, off1: G + F, y: H, pistas: v.pistas, larguraPista: v.larguraPista, comprimento: E };
y.proxies.push({ tipo: "premold", atividade: "premold", s0: D - E, s1: D, off0: G, off1: G + F, y0: H, y1: H + 0.3, nome: "Área de pré-moldagem (" + v.pistas + " pista(s) × " + v.larguraPista + " m)", ilustrativo: false });
} else y.pendencias.push("Pré-moldagem: informe o nº de pistas e a largura da pista (bloco obra) para desenhar a área.");
}
var I = v.guindRaio > 0 ? v.guindRaio : null, J = B, K = C + 8, L = 0;
s.vaos.forEach(function (O) {
var P = 0; [O.s0, O.s1, (O.s0 + O.s1) / 2].forEach(function (Q) { [t.xL, t.xR, t.xs[0], t.xs[t.n - 1]].forEach(function (R) { var S = Math.sqrt(Math.pow(Q - J, 2) + Math.pow(R - K, 2)); if (S > P) P = S; }); });
if (O.n === 1) L = P;
});
var M = q.op.tipo === "laje" ? null : (g(q, "viga") / Math.max(1, t.n * s.vaos.length)) * (u.premissas.gammaC / 9.81);
var N = { centro: { s: J, off: K }, raioNecessario1: d(L), raio: I, capacidadeInformada: v.guindCap > 0 ? v.guindCap : null, pesoLongarina: M != null ? d(M) : null, alcance: null, capacidade: null };
if (I == null) y.pendencias.push("Guindaste: raio não informado (guindRaio): o círculo do canteiro não é desenhado; o alcance necessário geométrico é só um número de apoio (" + N.raioNecessario1 + " m para o vão 1, com o guindaste a 8 m da borda — premissa).");
else N.alcance = I + 1e-9 >= L ? "atende" : "NÃO atende (alcance " + I + " m < necessário " + N.raioNecessario1 + " m para o vão 1 nesta posição)";
if (M != null) { if (v.guindCap > 0 && I != null) N.capacidade = v.guindCap + 1e-9 >= M ? "atende" : "NÃO atende (peso da longarina " + N.pesoLongarina + " t > capacidade informada " + v.guindCap + " t no raio informado)"; else N.capacidade = "não conferida (informe raio e capacidade no raio)"; }
y.guindaste = N;
if (I != null) y.proxies.push({ tipo: "guindaste", atividade: "lancamento", s: J, off: K, raio: I, nome: "Guindaste (raio " + I + " m, posição premissa)", ilustrativo: false });
y.premissas.push("Posição do guindaste: no eixo do vão 1, a 8 m da borda direita do tabuleiro (premissa; editável na próxima versão). A capacidade só é conferida com o raio E a capacidade no raio informados — a tabela de carga do guindaste não está no programa.");
y.acesso = { s0: x[0].s - 30, s1: x[x.length - 1].s + 30, off0: C + 2, off1: C + 6, largura: 4 };
y.proxies.push({ tipo: "acesso", atividade: "canteiro", s0: y.acesso.s0, s1: y.acesso.s1, off0: y.acesso.off0, off1: y.acesso.off1, y0: (x[0].terreno != null ? x[0].terreno : x[0].yGreide - 5), y1: (x[0].terreno != null ? x[0].terreno : x[0].yGreide - 5) + 0.05, nome: "Acesso de serviço (premissa: faixa de 4 m ao lado direito)", ilustrativo: true });
y.premissas.push("Acesso: faixa de serviço de 4 m paralela ao lado direito do tabuleiro (premissa simples, sem traçado de rampa nem drenagem).");
return y;
}
var p = { cronograma: i, estadoEm: m, atividadeDaMalha: n, dataDoDia: k, fmtData: l, parseData: j, canteiro: o, ROTULO: f };
a.InfPonte4D = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
