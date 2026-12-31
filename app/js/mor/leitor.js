/*RA:303f201d717ff12a8e0faf5e166cc9f7:b790ac076de29b86b612e8a9d6f0fcef*/
(function (a) {
"use strict";
var b = a.MorIntencoes || (typeof require === "function" ? require("./intencoes.js") : null);
var c = a.MorCatalogo || (typeof require === "function" ? require("./catalogo.js") : null);
function d(y, z) { return Object.prototype.hasOwnProperty.call(y, z); }
function e(y) {
var z = String(y).replace(/\s/g, "");
if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(z)) z = z.replace(/\./g, "").replace(",", ".");
else if (z.indexOf(",") > -1) z = z.replace(",", ".");
else if (/^\d+\.\d{3}$/.test(z)) z = z.replace(".", "");
var A = parseFloat(z); return A === A ? A : NaN;
}
function f(y) { return Math.round(y * 10000) / 10000; }
var g = { sem: 1, nao: 1, exceto: 1, exclusive: 1, menos: 1, dispensa: 1, dispensado: 1, dispensada: 1, exclui: 1, excluido: 1, excluida: 1 };
var h = [
[/^(m 2|m2|metros? quadrados?)$/, "m²"], [/^(m 3|m3|metros? cubicos?)$/, "m³"], [/^(ml|metros? lineares?|metros?|m)$/, "m"],
[/^(un|und|unid|unidades?|unidade|pecas?|pcs?|pc|pontos?|ponto)$/, "un"], [/^(kg|quilos?|quilogramas?)$/, "kg"], [/^(toneladas?|t)$/, "t"],
[/^(litros?|l)$/, "l"], [/^(vb|verba)$/, "vb"], [/^(cj|conjuntos?)$/, "cj"], [/^(dias?|meses|mes)$/, "dia"]
];
function i(y) { for (var z = 0; z < h.length; z++) if (h[z][0].test(y)) return h[z][1]; return ""; }
var j = "(m 2|m2|m 3|m3|metros? quadrados?|metros? cubicos?|metros? lineares?|metros?|ml|m|unidades?|unidade|unid|und|un|pecas?|pcs?|pc|pontos?|kg|quilos?|quilogramas?|toneladas?|t|litros?|l|vb|verba|cj|conjuntos?|dias?|meses|mes)";
var k = "(\\d{1,3}(?:\\.\\d{3})+(?:,\\d+)?|\\d+(?:[.,]\\d+)?)\\s*" + j + "\\b";
var l = "(\\d{1,3}(?:\\.\\d{3})+(?:,\\d+)?|\\d+(?:[.,]\\d+)?)";
var m = /(dn|fck|espessura|\be\s*=|diametro|bitola|altura|largura|profundidade|comprimento|pe direito|ate|ate a|acima de|abaixo de|vao|vaos|ø|fi)\s*=?\s*(de\s+)?$/;
var n = /^\s*(de\s+)?(comprimento|altura|espessura|largura|profundidade|de pe direito|de vao|de diametro|de lado)/;
function o(y) { return y.match(/[a-z]+|\d+(?:[.,]\d+)*|[,;:.!?()]/g) || []; }
function p(y) {
var z = {}, A;
if ((A = /\bdn\s*(\d+)/.exec(y))) z.dn = Number(A[1]);
else if (/\b(tubo|tubos|tubulacao|cano|canos|pvc|cpvc|ppr|conexao|conexoes|joelho|luva|registro|eletroduto|ramal|esgoto)\b/.test(y) && (A = /\b(\d{2,3})\s*mm\b/.exec(y))) z.dn = Number(A[1]);
if ((A = /(?:espessura|\be)\s*=?\s*(?:de\s+)?(\d+(?:[.,]\d+)?)\s*(cm|mm)/.exec(y)) || (A = /(\d+(?:[.,]\d+)?)\s*(cm|mm)\s+de\s+espessura/.exec(y))) z.espessuraCm = A[2] === "mm" ? e(A[1]) / 10 : e(A[1]);
if ((A = /\bfck\s*=?\s*(\d+)/.exec(y))) z.fck = Number(A[1]);
if ((A = /(?:diametro|bitola|(?:^|[\s(])ø|\bfi)\s*(?:de\s+)?(\d+(?:[.,]\d+)?)\s*mm/.exec(y))) z.bitolaMm = e(A[1]);
if ((A = /(\d+(?:[.,]\d+)?)\s*x\s*(\d+(?:[.,]\d+)?)(?:\s*x\s*(\d+(?:[.,]\d+)?))?\s*(cm|mm|m)?\b/.exec(y))) {
z.dimsPos = A.index; z.dims = [e(A[1]), e(A[2])]; if (A[3]) z.dims.push(e(A[3])); z.dimsUn = A[4] || "cm";
}
return z;
}
function q(y) {
var z = [];
if (y.dn) z.push("dn " + y.dn);
if (y.fck) z.push("fck " + y.fck);
if (y.dims) z.push(y.dims.join(" x ") + " " + (y.dimsUn || "cm"));
return z.join(" ");
}
function r(y, z) {
var A = {}, B;
function C(D) { var E = D.exec(y); if (E) z.push([E.index, E.index + E[0].length]); return E; }
if ((B = C(new RegExp("area\\s+(?:construida\\s+|total\\s+|util\\s+|de\\s+|=\\s*)?(?:de\\s+)?" + l + "\\s*(?:m 2|m2)")))) A.area = e(B[1]);
else if ((B = C(new RegExp(l + "\\s*(?:m 2|m2)\\s+de\\s+area(?:\\s+construida|\\s+total|\\s+util)?")))) A.area = e(B[1]);
if ((B = C(/(\d+)\s*(?:pavimentos?|andares?|pisos)\b/))) A.pavimentos = Number(B[1]);
else if (/\b(terrea|terreo)\b/.test(y)) A.pavimentos = 1;
else if (/\bsobrado\b/.test(y)) A.pavimentos = 2;
if ((B = C(/(\d+)\s*(?:quartos?|dormitorios?|suites?)\b/))) A.quartos = Number(B[1]);
if ((B = C(/(\d+)\s*(?:banheiros?|wcs?|lavabos?)\b/))) A.banheiros = Number(B[1]);
if ((B = C(new RegExp("pe direito\\s*(?:de\\s+|=\\s*)?" + l + "\\s*m?\\b")))) A.peDireito = e(B[1]);
if ((B = C(new RegExp("perimetro\\s*(?:externo\\s+)?(?:de\\s+|=\\s*)?" + l + "\\s*m\\b")))) A.perimetro = e(B[1]);
if (/\b(alto padrao|padrao alto|luxo|alto luxo)\b/.test(y)) A.padrao = "alto";
else if (/\b(padrao popular|popular|economico|baixo padrao|padrao baixo)\b/.test(y)) A.padrao = "popular";
else if (/\bpadrao\s+(normal|medio)\b/.test(y)) A.padrao = "normal";
return A;
}
function s(y, z, A) {
var B = {}, C, D = {};
z.forEach(function (F) { if (F.etapa) D[F.etapa] = 1; });
if (D.alvenaria && /\b(bloco ceramico|tijolo|blocos ceramicos|bloco de vedacao)/.test(y)) {
var E = /(?:de\s+)?(9|14|19)\s*cm\b/.exec(y); if (E) B["alv.bloco"] = "ceramico" + E[1];
}
if (D.pisoind && A.espessuraCm && [12, 14, 15].indexOf(A.espessuraCm) > -1) B["pisoind.esp"] = String(A.espessuraCm);
if (D.muro) {
if ((C = new RegExp(l + "\\s*m\\s+de\\s+comprimento").exec(y))) B["mur.comprimento"] = e(C[1]);
if ((C = new RegExp(l + "\\s*m\\s+de\\s+altura").exec(y))) B["mur.altura"] = e(C[1]);
}
if (D.cobertura && (C = /inclinacao\s*(?:de\s+)?(\d+(?:[.,]\d+)?)\s*%/.exec(y))) B["cob.inclinacao"] = e(C[1]);
if (D.cobertura && (C = new RegExp("beiral\\s*(?:de\\s+)?" + l + "\\s*m").exec(y))) B["cob.beiral"] = e(C[1]);
return B;
}
var t = { demolir: "demolir", remover: "remover", substituir: "substituir", executar: "executar", recuperar: "recuperar" };
function u(y, z) {
var A = b.normalizar(y), B = o(A);
var C = { bruto: y, entendida: false, tipologias: [], obra: {}, respostas: {}, negados: [], etapas: [], acao: "", itens: [], confl: [], medidas: p(A), prazo: null, termos: [] };
var D = b.achar(B, z && z.extra);
if (D.some(function (ka) { return ka.entrada.etapa === "estmetal"; })) D = D.filter(function (ka) { return !(ka.entrada.origem === "escopo" && ka.entrada.etapa === "super"); });
var E = new Array(B.length), F, G;
for (F = 0; F < B.length; F++) E[F] = false;
for (F = 0; F < B.length; F++) {
if (g[B[F]] && !(B[F] === "nao" && B[F + 1] === "so")) {
for (G = F + 1; G < B.length && G <= F + 5 && !/^[,;:.!?]$/.test(B[G]); G++) E[G] = true;
}
}
D.forEach(function (ka) { ka.negado = E[ka.ini] === true; });
var H = [], I = r(A, H), J;
for (J in I) if (d(I, J)) C.obra[J] = I[J];
var K = [], L = new RegExp(k, "g"), M;
while ((M = L.exec(A))) {
var N = M.index, O = N + M[0].length;
if (H.some(function (ka) { return N >= ka[0] && N < ka[1]; })) continue;
var P = A.slice(Math.max(0, N - 22), N).replace(/\s+$/, ""), Q = A.slice(O, O + 24);
var R = i(M[2]), S = e(M[1]);
if (!R || !(S > 0)) continue;
if (m.test(P) || n.test(Q)) continue;
if (R === "dia") { C.prazo = { valor: S, unidade: /mes/.test(M[2]) ? "meses" : "dias" }; continue; }
K.push({ pos: N, fim: O, valor: S, un: R, texto: M[0] });
}
var T = 0, U = [];
B.forEach(function (ka) { var la = A.indexOf(ka, T); U.push(la < 0 ? T : la); T = (la < 0 ? T : la) + ka.length; });
D.forEach(function (ka) {
if (ka.negado || !/^[SM]$/.test(ka.entrada.tipo)) return;
var la = ka.ini - 1; if (la < 0 || !/^\d+$/.test(B[la])) return;
var ma = U[la];
if (H.some(function (oa) { return ma >= oa[0] && ma < oa[1]; })) return;
if (K.some(function (oa) { return ma >= oa.pos && ma < oa.fim; })) return;
if (m.test(A.slice(Math.max(0, ma - 22), ma).replace(/\s+$/, ""))) return;
var na = Number(B[la]); if (na > 0 && na < 100000) K.push({ pos: ma, fim: ma + B[la].length, valor: na, un: "un", texto: B[la] + " " + B[ka.ini], porSubstantivo: true });
});
K.sort(function (ka, la) { return ka.pos - la.pos; });
D.forEach(function (ka) {
if (ka.negado) return;
var la = ka.entrada.resp && ka.entrada.resp._tipologia;
if (la && C.tipologias.indexOf(la) < 0) C.tipologias.push(la);
});
if (C.tipologias.length && K.length && C.obra.area === undefined) {
var V = K.filter(function (ka) { return ka.un === "m²"; })[0];
if (V) { C.obra.area = V.valor; K.splice(K.indexOf(V), 1); }
}
var W = [];
D.forEach(function (ka) {
var la = ka.entrada;
C.termos.push({ forma: ka.forma, id: la.id, tipo: la.tipo, etapa: la.etapa, negado: ka.negado });
if (ka.negado) {
C.negados.push({ termo: la.id, etapa: la.etapa });
var ma; for (ma in la.resp) if (d(la.resp, ma) && ma !== "_tipologia" && typeof la.resp[ma] === "boolean") C.respostas[ma] = !la.resp[ma];
return;
}
if (la.tipo === "T") return;
W.push(ka);
if (la.etapa && C.etapas.indexOf(la.etapa) < 0) C.etapas.push(la.etapa);
var na; for (na in la.resp) if (d(la.resp, na) && na !== "_tipologia") {
if (!d(C.respostas, na)) C.respostas[na] = la.resp[na];
else if (C.respostas[na] !== la.resp[na]) C.confl.push({ id: na, valores: [C.respostas[na], la.resp[na]] });
}
if (la.tipo === "A" && !C.acao) C.acao = t[la.id] || "executar";
});
var X = s(A, W.map(function (ka) { return ka.entrada; }), C.medidas), Y;
for (Y in X) if (d(X, Y)) C.respostas[Y] = X[Y];
var Z = W.filter(function (ka) { return /^[SM]$/.test(ka.entrada.tipo); });
if (!Z.length) Z = W.filter(function (ka) { return ka.entrada.tipo === "W"; });
var _ = W.filter(function (ka) { return ka.entrada.tipo === "A"; });
function $(ka) {
var la = "";
_.forEach(function (ma) { if (ma.ini < ka) la = t[ma.entrada.id] || "executar"; });
return la || (_.length ? (t[_[0].entrada.id] || "executar") : (C.acao || "executar"));
}
var aa = function (ka) { var la = {}, ma = []; String(ka).split(" ").forEach(function (na) { if (na && !la[na]) { la[na] = 1; ma.push(na); } }); return ma.join(" "); };
var ba = W.some(function (ka) { return ka.entrada.id === "teto" && B[ka.ini - 1] !== "ate" && !(B[ka.ini - 1] === "o" && B[ka.ini - 2] === "ate"); });
function ca(ka) {
var la = [ka], ma, na, oa = function (ua, va) { for (var wa = ua; wa < va; wa++) if (!/^(,|e|ou)$/.test(B[wa])) return false; return true; };
var pa = Z.indexOf(ka), qa = ka, ra;
for (ra = pa - 1; ra >= 0; ra--) { na = Z[ra]; if (!oa(na.fim, qa.ini)) break; la.unshift(na); qa = na; }
qa = ka;
for (ra = pa + 1; ra < Z.length; ra++) { na = Z[ra]; if (!oa(qa.fim, na.ini)) break; la.push(na); qa = na; }
var sa = {}, ta = [];
la.forEach(function (ua) { if (!sa[ua.entrada.id]) { sa[ua.entrada.id] = 1; ta.push(ua); } });
return ta;
}
function da(ka, la, ma) {
ma = ma || {};
var na = la.entrada.etapa, oa = $(la.ini);
var pa = {}, qa; for (qa in C.medidas) if (d(C.medidas, qa)) pa[qa] = C.medidas[qa];
if (pa.dims && pa.dimsPos !== undefined) {
var ra = null, sa = 1e9;
Z.forEach(function (xa) { var ya = Math.abs(U[xa.ini] - pa.dimsPos); if (ya < sa) { sa = ya; ra = xa; } });
if (ra !== la) { delete pa.dims; delete pa.dimsUn; delete pa.dimsPos; }
}
var ta = oa === "demolir" || oa === "remover";
var ua = la.entrada.busca || la.forma;
if (ba && !ta && (na === "pintura" || na === "revestimento")) ua = /\bparedes?\b/.test(ua) ? ua.replace(/\bparedes?\b/, "teto") : ua + " teto";
var va = aa((ta ? (oa === "demolir" ? "demolicao " : "remocao ") : "") + ua);
var wa = {
bruto: y, quantidade: f(ka.valor), unidade: ka.un, quantidadeTexto: ka.texto,
etapa: ta ? "demolicoes" : na, acao: oa, intencao: la.entrada.id, busca: va,
medidas: pa, descricao: (va + " " + q(pa)).replace(/\s+/g, " ").trim()
};
if (ma.herdada) wa.herdada = true;
C.itens.push(wa);
return wa;
}
var ea = {};
K.forEach(function (ka) {
var la = 0, ma;
for (ma = 0; ma < U.length; ma++) { if (U[ma] >= ka.pos) { la = ma; break; } la = ma + 1; }
var na = null, oa = 1e9;
Z.forEach(function (qa) {
var ra = qa.fim <= la ? la - qa.fim : qa.ini - la - (ka.porSubstantivo ? 0 : 1);
if (qa.fim > la && qa.ini <= la) ra = 0;
if (qa.ini === la + 1) ra = -1;
var sa = qa.fim <= la ? 0 : 0.5;
if (ra + sa < oa && ra <= 9) { oa = ra + sa; na = qa; }
});
if (!na) return;
var pa = na.fim <= la ? la - na.fim : na.ini - la;
(pa <= 2 ? ca(na) : [na]).forEach(function (qa) { var ra = da(ka, qa); ea[qa.entrada.id] = ra; });
});
var fa = C.itens.filter(function (ka) { return ka.acao === "demolir" || ka.acao === "remover"; });
if (fa.length === 1 && C.itens.length === 1) {
var ga = fa[0], ha = {};
Z.forEach(function (ka) {
if (ea[ka.entrada.id] || ha[ka.entrada.id] || ka.entrada.tipo === "W") return;
if ($(ka.ini) !== "executar") return;
ha[ka.entrada.id] = 1;
da({ valor: ga.quantidade, un: ga.unidade, texto: ga.quantidadeTexto + " (herdada da remoção)" }, ka, { herdada: true });
});
}
var ia = false, ja; for (ja in C.obra) if (d(C.obra, ja)) ia = true;
C.entendida = ia || D.length > 0 || K.length > 0 || !!C.prazo;
return C;
}
function v(y) {
var z = [];
String(y == null ? "" : y).split(/\r?\n/).forEach(function (A) {
var B = A.replace(/^\s*(?:[-•*·]+|\d+(?:\.\d+)*[.)]\s*(?=[A-Za-zÀ-ú]{3,}))\s*/, "").trim();
if (!B) return;
var C = 0, D;
for (D = 0; D < B.length; D++) {
var E = B.charAt(D), F = B.charAt(D - 1), G = B.charAt(D + 1), H = B.charAt(D + 2);
if (E === ";" || (E === "." && /[A-Za-zÀ-ú)\]²³]/.test(F) && G === " " && /[A-ZÁÉÍÓÚÂÊÔÃÕÇ]/.test(H) && !/\b(art|no|nº|sr|dr|eng)$/i.test(B.slice(Math.max(0, D - 4), D)))) {
var I = B.slice(C, D).trim(); if (I) z.push(I); C = D + 1;
}
}
var J = B.slice(C).trim(); if (J) z.push(J);
});
return z.filter(function (A) { return A.replace(/[^A-Za-zÀ-ú0-9]/g, "").length >= 3; });
}
function w(y, z) {
if (!y) return { ok: false, motivo: "pergunta fora do catálogo" };
if (y.bool) return typeof z === "boolean" ? { ok: true, v: z } : { ok: false, motivo: "esperava sim/não" };
if (y.num) { var A = Number(z); if (!(A === A)) return { ok: false, motivo: "não é número" }; if ((y.min != null && A < y.min) || (y.max != null && A > y.max)) return { ok: false, motivo: "fora da faixa " + y.min + "–" + y.max }; return { ok: true, v: A }; }
if (y.op) return y.op.indexOf(String(z)) > -1 ? { ok: true, v: String(z) } : { ok: false, motivo: "fora das opções" };
return { ok: false, motivo: "tipo de pergunta desconhecido" };
}
var x = {
oracoes: v, analisarLinha: u,
lerTexto: function (y, z) {
z = z || {};
var A = { ok: true, linhas: [], tipologia: "", tipologiasCitadas: [], obra: {}, respostas: {}, etapas: [], itens: [], negados: [], conflitos: [], naoEntendidas: [], prazo: null, avisos: [] };
var B = {}, C = {};
var D = (z.frases && b.indiceExtra) ? b.indiceExtra(z.frases) : null;
v(y).forEach(function (E) {
var F = u(E, { extra: D });
A.linhas.push(F);
if (!F.entendida) { A.naoEntendidas.push({ bruto: E, motivo: "nenhum termo do dicionário, quantidade ou parâmetro de obra reconhecido" }); return; }
F.tipologias.forEach(function (L) { if (A.tipologiasCitadas.indexOf(L) < 0) A.tipologiasCitadas.push(L); });
var G;
for (G in F.obra) if (d(F.obra, G)) {
var H = c.PERGUNTAS_OBRA.filter(function (L) { return L.id === G; })[0], I = H ? w(H, F.obra[G]) : { ok: true, v: F.obra[G] };
if (H && H.op) I = w(H, F.obra[G]);
if (!I.ok) { A.conflitos.push({ id: G, tipo: "faixa", valor: F.obra[G], motivo: "«" + (H ? H.txt : G) + "» = " + F.obra[G] + ": " + I.motivo + " — não usei; o Manual vai pedir", linha: E }); continue; }
if (d(C, G) && C[G] !== I.v) { A.conflitos.push({ id: G, tipo: "duplo", valores: [C[G], I.v], usado: C[G], motivo: "«" + G + "» citado com dois valores (" + C[G] + " e " + I.v + ") — usei o 1º", linha: E }); continue; }
C[G] = I.v; A.obra[G] = I.v;
}
for (G in F.respostas) if (d(F.respostas, G)) {
var J = c.pergunta(G), K = w(J, F.respostas[G]);
if (!K.ok) { A.conflitos.push({ id: G, tipo: "faixa", valor: F.respostas[G], motivo: "«" + (J ? J.txt : G) + "» = " + F.respostas[G] + ": " + K.motivo + " — não usei; vale o padrão do catálogo", linha: E }); continue; }
if (d(B, G) && B[G] !== K.v) { A.conflitos.push({ id: G, tipo: "duplo", valores: [B[G], K.v], usado: B[G], motivo: "«" + (J ? J.txt : G) + "»: o texto cita " + B[G] + " e " + K.v + " — usei " + B[G] + " (o 1º); confira", linha: E }); continue; }
B[G] = K.v; A.respostas[G] = K.v;
}
F.confl.forEach(function (L) { var M = c.pergunta(L.id); A.conflitos.push({ id: L.id, tipo: "duplo", valores: L.valores, usado: L.valores[0], motivo: "«" + (M ? M.txt : L.id) + "»: a mesma frase cita " + L.valores[0] + " e " + L.valores[1] + " — usei " + L.valores[0] + " (o 1º); confira", linha: E }); });
F.etapas.forEach(function (L) { if (A.etapas.indexOf(L) < 0) A.etapas.push(L); });
F.negados.forEach(function (L) { A.negados.push({ termo: L.termo, etapa: L.etapa, linha: E }); });
F.itens.forEach(function (L) { A.itens.push(L); });
if (F.prazo && !A.prazo) A.prazo = F.prazo;
});
A.tipologia = A.tipologiasCitadas[0] || "";
if (A.tipologiasCitadas.length > 1) A.conflitos.push({ id: "_tipologia", tipo: "duplo", valores: A.tipologiasCitadas.slice(), usado: A.tipologia, motivo: "o texto cita mais de um tipo de obra (" + A.tipologiasCitadas.join(", ") + ") — usei o 1º" });
A.etapas = A.etapas.filter(function (E) { return !!c.etapa(E); });
if (A.obra.area === undefined) A.avisos.push("O texto não diz a área: o Manual vai pedir (sem ela não há quantidade por regra).");
return A;
},
deMemorial: function (y, z) {
var A = x.lerTexto(y, z);
A.origem = "memorial";
var B = (z && z.Escopo) || a.Escopo;
if (B && B.deTextos) {
try { var C = B.deTextos(String(y || "").split(/\r?\n/)); if (C && C.ok) { A.ambientes = C.ambientes; A.areaAmbientes = C.total; if (A.obra.area === undefined) A.avisos.push("Os ambientes somam " + C.total + " m² (área útil escrita no documento) — confirme se é a área construída."); } } catch (D) { }
}
return A;
},
dePlanilha: function (y, z) {
z = z || {};
var A = z.Importador || a.Importador;
var B = { ok: true, origem: "planilha", linhas: [], tipologia: "", obra: {}, respostas: {}, etapas: [], itens: [], negados: [], conflitos: [], naoEntendidas: [], prazo: null, avisos: [], etapasPlanilha: [] };
if (!A || !A.analisar) { B.ok = false; B.avisos.push("Importador indisponível."); return B; }
var C = A.analisar(y, z.analise || {});
if (C.erro) { B.ok = false; B.avisos = (C.avisos || []).concat([C.erro]); return B; }
(C.avisos || []).forEach(function (D) { B.avisos.push(D); });
(C.etapas || []).forEach(function (D) {
var E = c.etapaPorNome(D.nome);
B.etapasPlanilha.push({ nome: D.nome, catalogo: E ? E.id : "" });
if (E && B.etapas.indexOf(E.id) < 0) B.etapas.push(E.id);
(D.itens || []).forEach(function (F) {
var G = u(F.descricao);
G.etapas.forEach(function (M) { if (c.etapa(M) && B.etapas.indexOf(M) < 0 && !E) B.etapas.push(M); });
var H; for (H in G.respostas) if (d(G.respostas, H) && !d(B.respostas, H)) { var I = w(c.pergunta(H), G.respostas[H]); if (I.ok) B.respostas[H] = I.v; }
var J = String(F.unidade || ""), K = J.toLowerCase().replace("²", "2").replace("³", "3");
var L = i(b.normalizar(J).replace(/²/g, "2")) || i(K) || J;
B.itens.push({
bruto: F.descricao, quantidade: F.quantidade, unidade: L || J, etapa: E ? E.id : (G.etapas[0] || ""), etapaNome: D.nome,
acao: G.acao || "executar", intencao: (G.termos[0] && G.termos[0].id) || "", busca: F.descricao, medidas: G.medidas,
descricao: F.descricao, codigo: F.codigo || "", fonte: F.fonte || "", custoPlanilha: F.custoUnitario || 0, daPlanilha: true
});
if (!G.termos.length) B.naoEntendidas.push({ bruto: F.descricao, motivo: "item da planilha sem termo do dicionário (segue para o casador pela descrição inteira)", daPlanilha: true });
});
});
return B;
},
deEdital: function (y, z) {
z = z || {};
var A = b.normalizar(y), B = String(y || ""), C = { ok: true, origem: "edital", bases: [], competencia: "", uf: "", desonerado: null, bdi: null, regime: "", obraEngenharia: null, presetId: "", presetMotivo: "", avisos: [] };
var D = [["SINAPI", /\bsinapi\b/], ["SICRO", /\bsicro\b/], ["ORSE", /\borse\b/], ["SEINFRA", /\bseinfra\b/], ["CPOS", /\bcpos\b|\bcdhu\b/], ["SBC", /\bsbc\b/], ["IOPES", /\biopes\b|\bder es\b/], ["SUDECAP", /\bsudecap\b/], ["GOINFRA", /\bgoinfra\b|\bagetop\b/], ["SETOP", /\bsetop\b/], ["EMOP", /\bemop\b/], ["DNIT", /\bdnit\b/], ["TCPO", /\btcpo\b/], ["SIURB", /\bsiurb\b/], ["FDE", /\bfde\b/]];
D.forEach(function (S) { var T = S[1].exec(A); if (T) C.bases.push({ fonte: S[0], pos: T.index }); });
C.bases.sort(function (S, T) { return S.pos - T.pos; });
C.bases = C.bases.map(function (S, T) { return { fonte: S.fonte, ordem: T + 1 }; });
var E = String(y || ""); try { E = E.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (S) {}
E = E.toLowerCase().replace(/\s+/g, " ");
var F = /(?:data[ -]?base|data de referencia|referencia|competencia|mes base|mes de referencia)\s*[:\-]?\s*(?:de\s+)?(0?[1-9]|1[0-2])\s*\/\s*(20\d{2})/.exec(E) || /\b(0?[1-9]|1[0-2])\s*\/\s*(20\d{2})\b/.exec(E);
if (F) C.competencia = F[2] + "-" + (F[1].length < 2 ? "0" + F[1] : F[1]);
var G = { "acre": "AC", "alagoas": "AL", "amapa": "AP", "amazonas": "AM", "bahia": "BA", "ceara": "CE", "distrito federal": "DF", "espirito santo": "ES", "goias": "GO", "maranhao": "MA", "mato grosso do sul": "MS", "mato grosso": "MT", "minas gerais": "MG", "para": "PA", "paraiba": "PB", "parana": "PR", "pernambuco": "PE", "piaui": "PI", "rio de janeiro": "RJ", "rio grande do norte": "RN", "rio grande do sul": "RS", "rondonia": "RO", "roraima": "RR", "santa catarina": "SC", "sao paulo": "SP", "sergipe": "SE", "tocantins": "TO" };
var H = Object.keys(G).sort(function (S, T) { return T.length - S.length; }), I;
var J = /\b(?:sinapi|sicro|orse|seinfra)\b/.exec(E);
if (J) { var K = E.slice(J.index, J.index + 90); for (I = 0; I < H.length; I++) if (new RegExp("\\b" + H[I] + "\\b").test(K)) { C.uf = G[H[I]]; break; } }
if (!C.uf) { var L = /\b(?:uf|estado)\s*(?:de|do|da)?\s*[:\-]?\s*([a-z]{2})\b/.exec(E); if (L) C.uf = L[1].toUpperCase(); }
if (/sem desoneracao|nao desonerad|\bonerad[oa]/.test(E)) C.desonerado = false;
else if (/com desoneracao|\bdesonerad[oa]|desoneracao/.test(E)) C.desonerado = true;
var M = /\bbdi\b[^0-9]{0,70}(\d{1,2}(?:[.,]\d+)?)\s*%/.exec(A);
if (M) C.bdi = { percentual: e(M[1]), texto: M[0] };
if (/preco global|empreitada por preco global/.test(A)) C.regime = "empreitada_global";
else if (/preco unitario|empreitada por preco unitario/.test(A)) C.regime = "empreitada_unitario";
else if (/contratacao integrada|empreitada integral|regime integral/.test(A)) C.regime = "integral";
else if (/\btarefa\b/.test(A)) C.regime = "tarefa";
var N = A.replace(/materia(?:l|is) de construcao/g, "material");
var O = /aquisicao de|fornecimento de material|compra de|registro de precos para aquisicao/.test(N) && !/obra|reforma|construcao|engenharia/.test(N);
if (/obra de engenharia|servico de engenharia|obras? e servicos? de engenharia|reforma|construcao|ampliacao|pavimentacao|execucao de obra/.test(N)) C.obraEngenharia = true;
else if (O || /servico comum|servicos comuns/.test(N)) C.obraEngenharia = false;
var P = z.LicitacaoAuto || a.LicitacaoAuto;
if (O) { C.presetId = "compra"; C.presetMotivo = "o edital fala em aquisição/compra e não em obra"; }
else if (P && P.escolherPreset) {
var Q = P.escolherPreset({ obra_engenharia: C.obraEngenharia === null ? undefined : C.obraEngenharia, regime_execucao: C.regime || undefined });
C.presetId = Q.id; C.presetMotivo = Q.motivo;
} else C.avisos.push("LicitacaoAuto indisponível: tipo do edital não deduzido.");
C.premissas = [];
if (!C.uf && z.ufEmpresa) { C.uf = String(z.ufEmpresa).toUpperCase(); C.ufPremissa = true; C.premissas.push("O edital não diz a UF das tabelas: usei a UF da empresa (" + C.uf + ") — confira."); }
if (!C.bases.length) C.avisos.push("O edital não cita base de preços (SINAPI, SICRO…): a escolha fica com o orçamentista.");
if (!C.bdi) C.avisos.push("Nenhum BDI escrito no edital.");
var R = x.lerTexto(B, z); C.objeto = R;
return C;
},
montar: function (y, z, A) {
A = A || {};
var B = A.Mor || a.Mor || (typeof require === "function" ? (function () { try { return require("./motor.js"); } catch (D) { return null; } })() : null);
var C = {
ok: y.ok !== false, origem: y.origem || "texto", tipologia: y.tipologia || "", obra: y.obra || {}, respostas: y.respostas || {},
etapas: (y.etapas || []).map(function (D) { var E = c.etapa(D); return { id: D, nome: E ? E.etapa : D }; }),
itens: [], negados: y.negados || [], conflitos: y.conflitos || [], naoEntendidas: y.naoEntendidas || [], avisos: (y.avisos || []).slice(), prazo: y.prazo || null,
relatorio: { itens: 0, comCodigoDoDocumento: 0, casados: 0, compostos: 0, pendentes: 0, naoResolvidos: 0 }
};
(y.itens || []).forEach(function (D) {
var E = {}, F; for (F in D) if (d(D, F)) E[F] = D[F];
C.relatorio.itens++;
if (D.codigo && z && typeof z.obter === "function") {
var G = null, H = (z.fontes || ["SINAPI"]), I;
for (I = 0; I < H.length && !G; I++) { G = z.obter(H[I], D.codigo); if (G) E.fonte = H[I]; }
var J = a.Orcamentista || (typeof require === "function" ? (function () { try { return require("../orcamentista.js"); } catch (T) { return null; } })() : null);
var K = a.MorCasador || (typeof require === "function" ? (function () { try { return require("./casador.js"); } catch (T) { return null; } })() : null);
var L = "";
if (!G) L = "o código " + D.codigo + " não existe nas bases carregadas";
else {
var M = K && K.medidasEUnidade ? K.medidasEUnidade({ descricao: D.descricao, unidade: D.unidade }, G, z) : { ok: true };
var N = J ? J.similaridade(D.descricao, G.descricao, D.unidade, G.unidade, z) : 1;
if (!M.ok) L = M.motivo; else if (N < 0.6) L = "a semelhança com a descrição do código é só " + Math.round(N * 100) + "% (mínimo 60%): «" + String(G.descricao).slice(0, 60) + "»";
if (!L) { E.resolucao = { estado: "codigo-do-documento", codigo: String(D.codigo), fonte: E.fonte, confianca: N, motivo: "código do documento achado na base " + E.fonte + ", mesma unidade, medidas e descrição conferem" }; C.relatorio.comCodigoDoDocumento++; C.itens.push(E); return; }
}
E.avisoCodigo = "código do documento não confere: " + L;
var O = (B && B.resolverUm && z) ? B.resolverUm({ descricao: E.descricao, unidade: E.unidade, intencao: E.busca }, z, { memoria: A.memoria }) : null;
var P = O && O.casador ? (O.casador.sugestoes || []).slice() : [];
if (O && O.estado === "casado" && O.codigo) P.unshift({ codigo: O.codigo, fonte: O.fonte, descricao: O.descricaoBase || "", unidade: E.unidade, custoUnitario: 0, confianca: O.confianca, aviso: "achado pela descrição (o código do documento não conferiu)" });
E.resolucao = { estado: "pendente", codigo: "", fonte: "", confianca: 0, motivo: E.avisoCodigo, sugestoes: P.slice(0, 3) };
C.relatorio.pendentes++; C.itens.push(E); return;
}
if (!z || !B || !B.resolverUm) { E.resolucao = { estado: "nao-resolvido", motivo: "sem bases carregadas neste momento" }; C.relatorio.naoResolvidos++; C.itens.push(E); return; }
var Q = {}, R; for (R in (A.resolver || {})) if (d(A.resolver, R)) Q[R] = A.resolver[R];
if (A.memoria) Q.memoria = A.memoria;
var S = B.resolverUm({ descricao: E.descricao, unidade: E.unidade, intencao: E.busca }, z, Q);
E.resolucao = { estado: S.estado, codigo: S.codigo, fonte: S.fonte, confianca: S.confianca, motivo: S.motivo, composicao: S.composicao ? { codigo: S.composicao.comp.codigo, familia: S.composicao.familia, referencia: S.composicao.referencia, regras: S.composicao.regras, conferir: !!S.composicao.conferir, erroCustoMedido: S.composicao.erroCustoMedido, comp: S.composicao.comp } : null, sugestoes: ((S.casador && S.casador.sugestoes) || []).slice(0, 3), via: S.via || "" };
if (S.estado === "casado") C.relatorio.casados++; else if (S.estado === "composto") C.relatorio.compostos++; else C.relatorio.pendentes++;
C.itens.push(E);
});
return C;
},
resumo: function (y) {
var z = [];
z.push("Tipo de obra: " + (y.tipologia || "não identificado") + " · área: " + (y.obra.area !== undefined ? y.obra.area + " m²" : "não informada"));
z.push("Etapas: " + (y.etapas.map(function (A) { return A.nome; }).join("; ") || "nenhuma"));
z.push("Respostas implícitas: " + (Object.keys(y.respostas).map(function (A) { return A + " = " + y.respostas[A]; }).join("; ") || "nenhuma"));
z.push("Itens com quantidade escrita: " + y.itens.length + " · casados " + y.relatorio.casados + " · compostos " + y.relatorio.compostos + " · pendentes " + y.relatorio.pendentes + " · com código do documento " + y.relatorio.comCodigoDoDocumento);
if (y.conflitos.length) z.push("Conflitos: " + y.conflitos.map(function (A) { return A.motivo; }).join(" | "));
if (y.naoEntendidas.length) z.push("Não entendi (" + y.naoEntendidas.length + "): " + y.naoEntendidas.map(function (A) { return "«" + A.bruto.slice(0, 60) + "»"; }).join(" · "));
return z.join("\n");
}
};
if (typeof module !== "undefined" && module.exports) module.exports = x;
a.MorLeitor = x;
})(typeof window !== "undefined" ? window : globalThis);
