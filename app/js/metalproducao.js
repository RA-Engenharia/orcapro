/*RA:2e516bd2a0f14e8719e3f971646383c3:92a6515ae27997faa220ca9283697f87*/
(function (a) {
"use strict";
function b(E, F) {
if (a[E]) return a[E];
if (typeof require === "function") { try { return require(F); } catch (G) {} }
return null;
}
function c() { return b("QR", "./qr.js"); }
function d(E, F) { if (E == null || E === "") return F; var G = Number(String(E).replace(",", ".")); return isFinite(G) ? G : F; }
function e(E) { return Array.isArray(E) ? E : []; }
function f(E) { return E == null ? "" : String(E); }
function g(E) { return Math.round((d(E, 0) + 1e-9) * 100) / 100; }
function h(E) { return Math.round((d(E, 0) + 1e-9) * 10) / 10; }
function i(E, F) { F = F == null ? 2 : F; var G = (Math.round(d(E, 0) * Math.pow(10, F)) / Math.pow(10, F)).toFixed(F), H = G.charAt(0) === "-"; if (H) G = G.slice(1); var I = G.split("."); return (H ? "-" : "") + I[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (I[1] ? "," + I[1] : ""); }
function j(E) { return f(E).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var k = "metal_prod";
var l = [["corte", "Corte"], ["furacao", "Furação"], ["solda", "Solda / montagem"], ["pintura", "Pintura"], ["expedicao", "Expedição"], ["campo", "Montado em campo"]];
function m(E) { for (var F = 0; F < l.length; F++) if (l[F][0] === E) return l[F][1]; return null; }
function n(E) { for (var F = 0; F < l.length; F++) if (l[F][0] === E) return F; return -1; }
function o(E, F) { return "mpi:" + f(E) + ":" + f(F); }
function p(E, F, G) { return "mpe:" + f(E) + ":" + f(F) + ":" + f(G); }
var q = "#metalprod=";
function r(E, F, G) {
function H(J) { return encodeURIComponent(f(J)).replace(/~/g, "%7E"); }
var I = H(E) + "~" + H(F);
return G ? String(G).replace(/#.*$/, "") + q + I : "orcapro-metalprod:" + I;
}
function s(E) {
var F = /(?:#metalprod=|^orcapro-metalprod:)([^~#&\s]+)~([^~#&\s]+)/.exec(f(E));
if (!F) return null;
try { return { obraId: decodeURIComponent(F[1]), marca: decodeURIComponent(F[2]) }; } catch (G) { return null; }
}
function t(E, F) {
var G = [];
e(E && E.pecas).forEach(function (H) {
G.push({ id: o(F, H.marca), tipo: "item", obraId: F, marca: H.marca, kind: "peca", descricao: f(H.descricao), perfil: f(H.perfil), qtd: Math.round(d(H.quantidade, 1)), pesoUnit: g(H.pesoUnit), pesoTotal: g(H.pesoTotal) });
});
e(E && E.conjuntos).forEach(function (H) {
if (!f(H.partes)) return;
G.push({ id: o(F, H.marca), tipo: "item", obraId: F, marca: H.marca, kind: "conjunto", descricao: f(H.descricao) + " + " + f(H.partes), perfil: "", qtd: Math.round(d(H.quantidade, 1)), pesoUnit: g(H.pesoUnit), pesoTotal: g(H.pesoTotal) });
});
return G;
}
function u(E, F) {
var G = {}; e(F).forEach(function (L) { if (L && L.tipo === "item") G[L.id] = L; });
var H = [], I = 0, J = 0, K = 0;
e(E).forEach(function (L) {
var M = G[L.id];
if (!M) { H.push(L); I++; return; }
var N = ["kind", "descricao", "perfil", "qtd", "pesoUnit", "pesoTotal"].some(function (P) { return M[P] !== L[P]; });
if (N) { var O = {}; Object.keys(M).forEach(function (P) { O[P] = M[P]; }); ["kind", "descricao", "perfil", "qtd", "pesoUnit", "pesoTotal"].forEach(function (P) { O[P] = L[P]; }); H.push(O); J++; } else K++;
});
return { gravar: H, novos: I, mudados: J, iguais: K };
}
function v(E, F) {
F = F || {}; E = e(E);
var G = f(F.obraId), H = f(F.marca), I = f(F.etapa);
if (!G || !H) return { ok: false, erro: "Faltou a obra ou a marca.", registro: null, avisos: [] };
if (n(I) < 0) return { ok: false, erro: "Etapa desconhecida: " + I + ".", registro: null, avisos: [] };
var J = {}; E.forEach(function (X) { if (X && X.id) J[X.id] = X; });
var K = J[o(G, H)];
if (!K) return { ok: false, erro: "A marca " + H + " não está cadastrada nesta obra (gere as etiquetas pelo modelo primeiro).", registro: null, avisos: [] };
var L = f(F.por).trim() || "(sem identificação)";
var M = F.desfazer ? 0 : (F.qtd == null || F.qtd === "" ? K.qtd : Math.round(d(F.qtd, NaN)));
if (!isFinite(M) || M < 0 || M > K.qtd) return { ok: false, erro: "Quantidade inválida: a marca " + H + " tem " + K.qtd + " peça(s).", registro: null, avisos: [] };
var N = J[p(G, H, I)], O = N ? d(N.qtd, 0) : 0, P = [];
if (M === O) return { ok: true, acao: "igual", registro: null, avisos: ["Já estava registrado assim — nada mudou."] };
var Q = false, R = n(I);
for (var S = 0; S < R; S++) { var T = J[p(G, H, l[S][0])]; if ((T ? d(T.qtd, 0) : 0) < M) { Q = true; P.push("Fora de ordem: " + l[S][1] + " ainda não cobre " + M + " peça(s)."); break; } }
var U = M === 0 ? "desfez" : (O === 0 ? "marcou" : "ajustou"), V = F.em || new Date().toISOString();
var W = N ? JSON.parse(JSON.stringify(N)) : { id: p(G, H, I), tipo: "etapa", obraId: G, marca: H, etapa: I, hist: [] };
W.qtd = M; W.em = V; W.por = L;
W.hist = e(W.hist).concat([{ em: V, por: L, acao: U, qtd: M, foraDeOrdem: Q }]);
return { ok: true, acao: U, registro: W, avisos: P, foraDeOrdem: Q };
}
function w(E, F, G) {
var H = {}; e(E).forEach(function (L) { if (L && L.id) H[L.id] = L; });
var I = H[o(F, G)]; if (!I) return null;
for (var J = 0; J < l.length; J++) { var K = H[p(F, G, l[J][0])]; if ((K ? d(K.qtd, 0) : 0) < I.qtd) return l[J][0]; }
return null;
}
function x(E, F) {
E = e(E);
var G = [], H = {};
E.forEach(function (L) { if (!L || L.obraId !== F) return; if (L.tipo === "item") G.push(L); else if (L.tipo === "etapa") H[L.id] = L; });
G.sort(function (L, M) { return L.kind !== M.kind ? (L.kind === "peca" ? -1 : 1) : (L.marca < M.marca ? -1 : L.marca > M.marca ? 1 : 0); });
var I = { peca: { peso: 0, feito: {} }, conjunto: { peso: 0, feito: {} } };
l.forEach(function (L) { I.peca.feito[L[0]] = 0; I.conjunto.feito[L[0]] = 0; });
var J = G.map(function (L) {
var M = { id: L.id, obraId: F, marca: L.marca, kind: L.kind, descricao: L.descricao, perfil: L.perfil, qtd: L.qtd, pesoUnit: L.pesoUnit, pesoTotal: L.pesoTotal, etapas: {}, pctPeso: 0, ultimo: null, proxima: null };
var N = 0;
l.forEach(function (O) {
var P = H[p(F, L.marca, O[0])], Q = P ? d(P.qtd, 0) : 0, R = L.qtd > 0 ? Q / L.qtd * 100 : 0;
M.etapas[O[0]] = { qtd: Q, pct: h(R), completa: Q >= L.qtd && L.qtd > 0, em: P ? P.em : null, por: P ? P.por : null };
N += R; I[L.kind].feito[O[0]] += d(L.pesoUnit, 0) * Q;
if (P && Q > 0 && (!M.ultimo || P.em > M.ultimo.em)) M.ultimo = { etapa: O[0], em: P.em, por: P.por };
if (!M.proxima && !(Q >= L.qtd)) M.proxima = O[0];
});
M.pctPeso = h(N / l.length);
I[L.kind].peso += d(L.pesoTotal, 0);
return M;
});
function K(L) {
var M = I[L], N = {}, O = 0;
l.forEach(function (P) { var Q = M.peso > 0 ? M.feito[P[0]] / M.peso * 100 : 0; N[P[0]] = { pesoFeito: g(M.feito[P[0]]), pct: h(Q) }; O += Q; });
return { pesoTotal: g(M.peso), etapas: N, pctGeral: h(O / l.length), marcas: J.filter(function (P) { return P.kind === L; }).length };
}
return { linhas: J, pecas: K("peca"), conjuntos: K("conjunto"), registros: Object.keys(H).map(function (L) { return H[L]; }) };
}
function y(E, F) {
F = F || {}; var G = f(F.texto).toLowerCase().trim();
return e(E).filter(function (H) {
if (F.kind && H.kind !== F.kind) return false;
if (G && (H.marca + " " + H.descricao + " " + H.perfil).toLowerCase().indexOf(G) < 0) return false;
if (F.etapa && F.estado) { var I = H.etapas[F.etapa]; if (!I) return false; if (F.estado === "feito" && !I.completa) return false; if (F.estado === "falta" && I.completa) return false; }
return true;
});
}
function z(E, F) { var G = c(); return G && G.svg ? G.svg(E, { tamanhoPx: F || 120, correcao: "M", margemModulos: 2 }) : ""; }
function A(E, F) {
F = F || {};
var G = r(E.obraId, E.marca, F.base), H = z(G, 118);
return '<div class="et" data-et="' + j(E.marca) + '"><div class="qr">' + (H || '<span class="sem">QR indisponível</span>') + '</div><div class="tx">' +
'<div class="mc">' + j(E.marca) + '</div><div class="ds">' + j(E.descricao) + "</div>" +
'<div class="mt">' + (E.kind === "conjunto" ? "Conjunto soldado" : "Peça") + " · " + E.qtd + " un · " + i(E.pesoUnit, 1) + " kg/un</div>" +
'<div class="ob">' + j(F.obraNome || "") + "</div></div></div>";
}
function B(E, F) {
F = F || {}; E = e(E);
var G = "@page{size:A4;margin:8mm}body{font:12px Arial,sans-serif;color:#111;margin:0}.bar{padding:8px 12px;background:#eef2f7;font-size:12px}.bar button{padding:6px 12px;margin-right:8px}" +
".folha{display:grid;grid-template-columns:repeat(2,1fr);gap:4mm;padding:4mm}.et{display:flex;gap:3mm;align-items:center;border:1px dashed #667;border-radius:2mm;padding:3mm;height:36mm;box-sizing:border-box;page-break-inside:avoid;overflow:hidden}" +
".qr{flex:0 0 31mm}.qr svg{width:31mm;height:31mm}.tx{flex:1;min-width:0}.mc{font-size:22px;font-weight:700;line-height:1}.ds{font-size:10.5px;margin:2px 0;max-height:3.6em;overflow:hidden}.mt{font-size:10px;color:#333}.ob{font-size:9.5px;color:#555;margin-top:2px}" +
"@media print{.bar{display:none}}";
return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Etiquetas de produção — ' + j(F.obraNome || "obra") + "</title><style>" + G + "</style></head><body>" +
'<div class="bar"><button onclick="window.print()">Imprimir / salvar em PDF</button> ' + E.length + " etiqueta(s) — " + j(F.obraNome || "") + ". Cole na peça; o QR abre a marca no OrçaPRO para marcar a etapa.</div>" +
'<div class="folha" data-mp="etiquetas">' + E.map(function (H) { return A(H, F); }).join("") + "</div></body></html>";
}
function C(E, F, G) {
G = G || {};
var H = new F.Workbook(); H.creator = "OrçaPRO"; H.created = G.data ? new Date(G.data) : new Date(0);
var I = "FFDDE5EE";
function J(O, P, Q) {
var R = H.addWorksheet(O);
R.columns = P.map(function (T) { return { header: T[1], key: T[0], width: T[2] || 12 }; });
Q.forEach(function (T) { R.addRow(T); });
var S = R.getRow(1); S.font = { bold: true }; S.eachCell(function (T) { T.fill = { type: "pattern", pattern: "solid", fgColor: { argb: I } }; });
P.forEach(function (T, U) { if (T[3]) R.getColumn(U + 1).numFmt = T[3]; });
R.views = [{ state: "frozen", ySplit: 1 }];
return R;
}
var K = [["marca", "Marca", 9], ["tipo", "Tipo", 11], ["descricao", "Descrição", 44], ["qtd", "Qtd", 6, "0"], ["peso", "Peso total (kg)", 14, "#,##0.00"]];
l.forEach(function (O) { K.push([O[0], O[1] + " (%)", 14, "0.0"]); });
K.push(["geral", "Avanço (média das etapas, %)", 18, "0.0"], ["proxima", "Próxima etapa", 18], ["ultimo", "Último registro", 34]);
J("Por marca", K, E.linhas.map(function (O) {
var P = { marca: O.marca, tipo: O.kind === "conjunto" ? "Conjunto" : "Peça", descricao: O.descricao, qtd: O.qtd, peso: O.pesoTotal, geral: O.pctPeso, proxima: O.proxima ? m(O.proxima) : "concluída",
ultimo: O.ultimo ? m(O.ultimo.etapa) + " — " + O.ultimo.em + " — " + O.ultimo.por : "" };
l.forEach(function (Q) { P[Q[0]] = O.etapas[Q[0]].pct; });
return P;
}));
var L = [];
[["Peças", E.pecas], ["Conjuntos soldados", E.conjuntos]].forEach(function (O) { l.forEach(function (P) { L.push({ grupo: O[0], etapa: P[1], feito: O[1].etapas[P[0]].pesoFeito, total: O[1].pesoTotal, pct: O[1].etapas[P[0]].pct }); }); L.push({ grupo: O[0], etapa: "AVANÇO GERAL (média das etapas)", feito: "", total: O[1].pesoTotal, pct: O[1].pctGeral }); });
J("Por etapa", [["grupo", "Grupo", 20], ["etapa", "Etapa", 34], ["feito", "Peso concluído (kg)", 20, "#,##0.00"], ["total", "Peso total (kg)", 16, "#,##0.00"], ["pct", "% do peso", 12, "0.0"]], L);
var M = [];
e(E.registros).forEach(function (O) { e(O.hist).forEach(function (P) { M.push({ marca: O.marca, etapa: m(O.etapa) || O.etapa, acao: P.acao, qtd: P.qtd, em: P.em, por: P.por, fora: P.foraDeOrdem ? "sim" : "" }); }); });
M.sort(function (O, P) { return O.em < P.em ? -1 : O.em > P.em ? 1 : 0; });
J("Registros", [["marca", "Marca", 9], ["etapa", "Etapa", 20], ["acao", "Ação", 10], ["qtd", "Qtd", 6, "0"], ["em", "Data e hora", 26], ["por", "Quem", 26], ["fora", "Fora de ordem", 14]], M);
var N = H.addWorksheet("Leia-me");
["NativBIM — Metálica: acompanhamento de produção por marca e por etapa" + (G.obra ? " — " + G.obra : "") + ".",
"Etapas: corte → furação → solda/montagem → pintura → expedição → montado em campo. % do peso = Σ(peso unitário × peças feitas) ÷ peso total.",
"Peças e conjuntos soldados têm totais separados (o conjunto é feito das peças: somar os dois contaria o mesmo aço duas vezes).",
"A aba Registros é o histórico completo (quem marcou, quando, ajustes e o que foi desfeito); nada é apagado."].forEach(function (O) { N.addRow([O]); });
N.getColumn(1).width = 150;
return H;
}
var D = {
ENTIDADE: k, ETAPAS: l, nomeEtapa: m, idItem: o, idEtapa: p, textoQr: r, lerQr: s,
itensDoModelo: t, sincronizar: u, registrar: v, proximaEtapa: w, progresso: x, filtrar: y,
etiquetaHtml: A, etiquetasHtml: B, xlsx: C, br: i
};
a.BimMetalProducao = D;
if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
