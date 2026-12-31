/*RA:9e718c30066c53b908229e9672aa083d:785df05a691532b65bab05f1eb08426e*/
(function (a) {
"use strict";
function b(v, w) { if (a[v]) return a[v]; if (typeof require === "function") { try { return require(w); } catch (x) {} } return null; }
function c(v) { return Array.isArray(v) ? v : []; }
function d(v) { return v == null ? "" : String(v); }
function e(v) { return typeof v === "number" && isFinite(v); }
function f(v) { return Math.round(v * 100) / 100; }
function g(v, w) { return Math.sqrt(Math.pow(v.x - w.x, 2) + Math.pow(v.y - w.y, 2) + Math.pow(v.z - w.z, 2)); }
function h(v) {
var w = {}, x = {}, y = {}, z = {}, A = {}, B = {};
function C(F, G, H) { F[G] = (F[G] || 0) + (H == null ? 1 : H); }
var D = {};
c(v.pontos).forEach(function (F) {
if (D[F.cx + F.kind]) return;
D[F.cx + F.kind] = 1;
if (F.kind === "luz") C(w, F.pecaNome + (F.grupo ? " (" + F.grupo + ")" : ""));
else if (F.kind === "tomada") C(x, F.pecaNome);
else if (F.kind === "comando") C(y, F.pecaNome);
});
var E = {};
c(v.caixas).forEach(function (F) { if (F.tipo === "caixa" && F.peca) C(z, F.pecaNome || "caixa"); else if (F.tipo === "acessorio_eletrocalha") C(E, (F.grupo ? F.grupo + " " : "") + (F.pecaNome || "acessório")); });
c(v.condutos).forEach(function (F) {
var G = 0, H; for (H = 0; H + 1 < F.pontos.length; H++) G += g(F.pontos[H], F.pontos[H + 1]);
if (F.tipo === "eletrocalha") C(B, F.material + " " + F.nome, G); else C(A, F.material + " — " + F.familia + " " + F.nome, G);
});
return { luminarias: w, tomadas: x, comandos: y, caixas: z, eletrodutos: A, eletrocalhas: B, acessoriosEletrocalha: E };
}
function i(v) {
var w = {}; c(v.circuitos).forEach(function (x) { if (x.tensaoFase) w[x.tensaoLinha + "/" + x.tensaoFase + " V"] = 1; });
return Object.keys(w).join(", ");
}
function j(v) {
return c(v.quadros).filter(function (w) { return w.alimenta && w.alimenta.length; }).map(function (w) { return w.nome + " → " + w.alimenta.join(", "); }).join("; ") || "quadro único";
}
function k(v) { var w = /^(\d)F/.exec(d(v)); var x = w ? +w[1] : 1; return { F: x, N: /N/.test(d(v).replace(/^\dF/, "")) || /^F\+N/.test(d(v)) ? 1 : 0, T: /T/.test(d(v)) ? 1 : 0 }; }
function l(v, w) {
var x = v.cap, y = v.disjuntor || null;
var z = v.ib != null && y ? v.ib <= y + 1e-9 : null, A = x && y ? y <= x.iz + 1e-6 : null;
var B = v.dispositivo === "disjuntor" ? A : null;
var C = v.dvParcial == null || v.alimentador || !e(w) ? null : v.dvParcial <= w + 1e-9;
return { ibIn: z, inIz: A, i2: B, dv: C };
}
function m(v, w, x) {
var y = {}, z = {}, A = {}, B = b("EleCaboEst", "./elecaboest.js"), C = B ? B.CRITERIO : "";
c(w && w.pavimentos).forEach(function (I) { c(I.condutos).forEach(function (J) {
var K = 0, L = J.pts || []; for (var M = 1; M < L.length; M++) K += Math.sqrt(Math.pow(L[M][0] - L[M - 1][0], 2) + Math.pow(L[M][1] - L[M - 1][1], 2) + Math.pow(L[M][2] - L[M - 1][2], 2));
c(J.fio).forEach(function (N) { var O = (N.q || "") + "|" + N.c; y[O] = (y[O] || 0) + K * ((N.F || 0) + (N.N || 0) + (N.T || 0) + (N.R || 0)); });
}); });
var D = c(w && w.rotas && w.rotas.semRotaPontos), E = {}, F = {};
c(v.pontos).forEach(function (I) { E[I.id] = I; });
c(v.condutos).forEach(function (I) { if (I.tipo !== "eletrocalha" && I.elevacao > 0.5) (F[I.pav] = F[I.pav] || []).push(I.elevacao); });
var G = Object.keys(F).map(function (I) { var J = F[I].sort(function (K, L) { return K - L; }); return { id: I, base: 0, pe: J[J.length >> 1] }; });
if (B && D.length) {
var H = {}; D.forEach(function (I) { (H[I.q + "|" + I.c] = H[I.q + "|" + I.c] || []).push(I); });
Object.keys(H).forEach(function (I) {
var J = x[I.split("|")[0]], K = J && J.posicao, L = c(v.circuitos).filter(function (W) { return !W.alimentador && W.quadro + "|" + W.numero === I; })[0];
if (!K || !L) return;
var M = {}, N = {}, O = [], P = {};
H[I].forEach(function (W) { M[W.cx] = 1; });
c(L.pontos).forEach(function (W) { var X = E[W]; if (!X || P[X.cx]) return; P[X.cx] = 1; O.push(W); N[W] = { caixaP: [X.x, X.z, X.y], amb: F[X.pav] ? X.pav : null }; });
var Q = O.filter(function (W) { return M[E[W].cx]; });
var R = { circuitos: [{ id: I, pontos: O, semRota: Q, semRotaL: {} }], quadro: { p: [K.x, K.z, K.y] }, existe: N, leitura: { ambientes: G } };
var S = B.ajustar(R), T = S.A.circuitos[0].semRotaL || {}, U = 0;
Object.keys(T).forEach(function (W) { U += T[W] || 0; });
var V = k(L.esquema);
z[I] = U * (V.F + V.N + V.T); A[I] = Q.length;
});
}
return { medido: y, estimado: z, pontosSem: A, criterio: C };
}
function n(v, w) {
var x = b("EleTabelas", "./eletabelas.js"), y = { n: 0, ok: 0, ruim: [], fora: 0, semFio: 0, conferido: !!(v && x && x.dnMinimo) };
if (!y.conferido) return y;
var z = Object.keys(x.OCUPACAO.dn).map(Number).sort(function (A, B) { return A - B; });
c(v.pavimentos).forEach(function (A) { c(A.condutos).forEach(function (B) {
if (B.tipo === "calha" || B.material === "aco") return;
var C = B.fio || []; if (!C.length) { y.semFio++; return; }
var D = 0, E = 0; C.forEach(function (I) { D += (I.F || 0) + (I.N || 0) + (I.T || 0) + (I.R || 0); E = Math.max(E, w[(I.q || "") + "|" + I.c] || 0); });
var F = null; for (var G = 0; G < z.length; G++) if (z[G] >= E - 1e-9) { F = z[G]; break; }
var H = F == null ? null : x.dnMinimo(D, F); y.n++;
if (H == null) { y.fora++; return; }
if (Number(B.dn) >= H) y.ok++; else y.ruim.push((B.nome || "?") + " (" + A.nome + "): Ø" + B.dn + " com " + D + " condutores de até " + String(F).replace(".", ",") + " mm² — mínimo Ø" + H);
}); });
return y;
}
function o(v) { var w = { va: 0, w: 0, R: 0, S: 0, T: 0 }; c(v).forEach(function (x) { ["va", "w", "R", "S", "T"].forEach(function (y) { w[y] += e(x[y]) ? x[y] : 0; }); }); return w; }
function p(v, w, x) {
x = x || {}; v = v || {}; w = c(w);
var y = b("QibEletrica", "./qibeletrica.js"), z = b("EleTabelas", "./eletabelas.js"), A = b("ElePranchaRef", "./eleprancharef.js");
var B = { ok: false, cascata: true, origem: "qibuilder", arquivo: d(x.arquivo), quadros: [], circuitos: [], avisos: c(v.avisos).slice(), pendenciasModelo: c(x.pendenciasModelo).slice() };
if (!w.length) { B.motivo = "O projeto do QiBuilder não tem quadro com circuitos."; return B; }
var C = z && z.QUEDA ? z.QUEDA.terminal_pct : null, D = x.demandas || {}, E = {}, F = {};
c(v.quadros).forEach(function (O) { E[O.nome] = O; });
w.forEach(function (O) { F[O.quadro] = O; });
function G(O) {
var P = D[O];
if (P && typeof P === "object" && e(P.totalKVA)) return { fonte: "relatório \"Cálculo da demanda - " + O + "\" do QiBuilder", linhas: c(P.linhas), totalKVA: P.totalKVA };
if (e(P)) return { fonte: "relatório \"Cálculo da demanda - " + O + "\" do QiBuilder", linhas: [], totalKVA: P };
var Q = F[O]; if (Q && Q.demanda && e(Q.demanda.demandaKVA)) return { fonte: Q.demanda.fonte, linhas: [], totalKVA: Q.demanda.demandaKVA };
return null;
}
var H = [], I = {};
function J(O, P, Q) {
if (I[O] || !F[O]) return; I[O] = 1; H.push({ nome: O, nivel: P, pai: Q });
c((E[O] || {}).alimenta).forEach(function (R) { J(R, P + 1, O); });
}
w.forEach(function (O) { if (!O.alimentadoPor || !F[O.alimentadoPor]) J(O.quadro, 0, null); });
w.forEach(function (O) { J(O.quadro, 0, O.alimentadoPor || null); });
var K = {}, L = {};
c(v.circuitos).forEach(function (O) { if (!O.alimentador) L[O.quadro + "|" + O.numero] = O; });
w.forEach(function (O) { O.linhas.forEach(function (P) { var Q = O.quadro + "|" + P.numero; K[Q] = Math.max(K[Q] || 0, Number(P.secao) || 0); }); });
var M = null;
if (A && A.deQiBuilder) { try { M = A.deQiBuilder(v, w, { arq: x.arq || null }); } catch (O) { B.avisos.push("roteamento da fiação (prancha): " + (O && O.message ? O.message : O)); } }
var N = m(v, M, E);
H.forEach(function (O) {
var P = F[O.nome], Q = E[O.nome] || {}, R = Q.alimentador || null;
var S = P.linhas.map(function (Z) {
var _ = Z.alimentador ? (E[Z.numero] || {}).alimentador : L[P.quadro + "|" + Z.numero], $ = P.quadro + "|" + Z.numero, aa = k(Z.esquema);
var ba = { id: P.quadro + "-" + Z.numero, quadro: P.quadro, numero: Z.numero, nome: d(Z.descricao), esquema: d(Z.esquema), tensaoV: Z.tensaoV, va: Z.va, w: Z.w, fases: d(Z.fases),
R: Z.R, S: Z.S, T: Z.T, reserva: !!Z.reserva, alimentador: !!Z.alimentador, quadroFilho: Z.alimentador ? String(Z.numero) : null, condutores: aa.F + aa.N + aa.T,
dim: { ib: Z.ib, In: Z.disjuntor || null, curva: d(Z.curva), icnKA: e(Z.icc) && Z.icc > 0 ? Z.icc : null, dispositivo: d(Z.dispositivo), secao: Z.secao, metodo: d(Z.metodo || (Z.cap && Z.cap.ref) || ""),
fcaLido: _ && e(_.fca) ? _.fca : null, cap: Z.cap || null, iz: Z.cap ? Z.cap.iz : null, dvParcial: e(Z.dvParcial) ? Z.dvParcial : null, comprimento: _ && e(_.comprimentoCcM) ? _.comprimentoCcM : null },
problemas: c(Z.problemas).map(function (ca) { return { nivel: ca.nivel, texto: ca.texto }; }),
cabo: Z.alimentador ? null : { medido: f(N.medido[$] || 0), estimado: f(N.estimado[$] || 0), pontosSem: N.pontosSem[$] || 0 } };
ba.conf = Z.reserva ? { ibIn: null, inIz: null, i2: null, dv: null } : l(Z, C);
return ba;
});
var T = null;
if (R) {
var U = O.pai && F[O.pai] ? F[O.pai].linhas.filter(function (Z) { return Z.alimentador && String(Z.numero) === O.nome; })[0] : null, V = G(O.nome), W = null;
if (U) W = { ib: U.ib, cap: U.cap, problemas: U.problemas };
else if (y && y.conferir && V) W = y.conferir({ va: V.totalKVA * 1000, tensaoV: R.tensaoV, esquema: R.esquema, disjuntor: R.disjuntor, alimentador: true, w: (P.total || o(P.linhas)).w, quedaParcialPct: R.quedaParcialPct,
metodoQiBuilder: R.metodoQiBuilder, secaoMm2: R.secaoMm2, fca: R.fca, condutoresPorFase: R.condutoresPorFase });
else W = { ib: null, cap: null, problemas: [{ nivel: "pendente", texto: "Demanda do " + O.nome + " não informada (falta o relatório \"Cálculo da demanda\" do QiBuilder): Ib do alimentador não conferido." }] };
var X = { ib: W.ib, disjuntor: R.disjuntor ? R.disjuntor.In : null, cap: W.cap || null, dispositivo: R.disjuntor ? R.disjuntor.tipo : "", dvParcial: R.quedaParcialPct, alimentador: true };
T = { circuito: R.numero, de: O.pai || "ponto de entrega", esquema: d(R.esquema), secao: R.secaoMm2, paralelos: Math.max(1, R.condutoresPorFase || 1), disjuntor: R.disjuntor || {},
comprimento: e(R.comprimentoCcM) ? R.comprimentoCcM : null, dvParcial: e(R.quedaParcialPct) ? R.quedaParcialPct : null, fcaLido: e(R.fca) ? R.fca : null,
ib: W.ib, cap: W.cap || null, conf: l(X, C), problemas: c(W.problemas).map(function (Z) { return { nivel: Z.nivel, texto: Z.texto }; }), noQuadroDeMontante: !!U };
}
var Y = { nome: O.nome, nivel: O.nivel, alimentadoPor: O.pai || "", alimenta: c(Q.alimenta).slice(), demanda: G(O.nome), total: P.total || o(P.linhas), desequilibrioPct: e(P.desequilibrioPct) ? P.desequilibrioPct : 0, alimentador: T, circuitos: S };
B.quadros.push(Y); S.forEach(function (Z) { B.circuitos.push(Z); });
});
B.resumo = null; if (y && y.resumo) { try { B.resumo = y.resumo(v); } catch (O) { B.avisos.push("resumo da instalação: " + (O && O.message ? O.message : O)); } }
B.cadeia = j(v); B.tensoes = i(v);
B.iccEntregaKA = e(+x.iccEntregaKA) && +x.iccEntregaKA > 0 ? +x.iccEntregaKA : null;
B.curto = y && y.curtoCircuito ? y.curtoCircuito(v, w, B.iccEntregaKA) : null;
B.ocupacao = n(M, K);
B.cabos = { criterio: N.criterio, porSecao: {}, medido: 0, estimado: 0, alimentadores: 0, pontosSem: 0, alimSemComprimento: [] };
B.circuitos.forEach(function (O) {
if (!O.cabo || !e(O.dim.secao)) return; var P = B.cabos.porSecao[O.dim.secao] = B.cabos.porSecao[O.dim.secao] || { medido: 0, estimado: 0, alimentadores: 0 };
P.medido += O.cabo.medido; P.estimado += O.cabo.estimado; B.cabos.medido += O.cabo.medido; B.cabos.estimado += O.cabo.estimado; B.cabos.pontosSem += O.cabo.pontosSem;
});
B.quadros.forEach(function (O) {
var P = O.alimentador; if (!P || !e(P.secao)) return;
if (P.comprimento == null) { B.cabos.alimSemComprimento.push(O.nome); return; }
var Q = k(P.esquema), R = P.comprimento * P.paralelos * (Q.F + Q.N + Q.T), S = B.cabos.porSecao[P.secao] = B.cabos.porSecao[P.secao] || { medido: 0, estimado: 0, alimentadores: 0 };
S.alimentadores += R; B.cabos.alimentadores += R;
});
B.quantitativos = h(v);
B.pq = M;
B.ok = B.circuitos.length > 0;
if (!B.ok) B.motivo = "O projeto do QiBuilder não tem circuitos nos quadros.";
return B;
}
function q(v, w) {
v = v || {};
return { obra: v.obra || "", local: v.local || "", proprietario: v.proprietario || "", responsavel: v.responsavel || "", registro: v.registro || "", empresa: v.empresa || "",
data: v.data || "", revisao: v.revisao || "R00", numero: v.numero || "", arquivo: v.arquivo || (w && w.arquivo) || "" };
}
function r(v, w, x, y, z, A) {
A = A || {}; y = y || {};
var B = b("EleMemorial", "./elememorial.js"), C = p(v, w, { demandas: x, iccEntregaKA: A.iccEntregaKA, arq: A.arq, pendenciasModelo: z, arquivo: y.arquivo });
if (!B) return "";
var D = B.gerar(C, q(y, C));
return D.ok ? D.html : "";
}
function s(v) { var w = String(v == null ? "" : v); if (w.normalize) w = w.normalize("NFD").replace(/[̀-ͯ]/g, ""); return w.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "projeto"; }
function t(v, w, x, y, z, A) {
A = A || {}; y = y || {};
var B = b("ElePranchaRef", "./eleprancharef.js"), C = b("ElePranchas", "./elepranchas.js"), D = A.Docx || b("Docx", "./docx.js"), E = b("EleMemorial", "./elememorial.js"),
F = b("ElePlanilhas", "./eleplanilhas.js"), G = b("EleDocumentos", "./eledocumentos.js"), H = A.ExcelJS || a.ExcelJS || (F && F._xl ? F._xl() : null);
var I = "eletrico-" + s(String(y.arquivo || "qibuilder").replace(/\.[^.]+$/, "")) + "-" + s(y.revisao || "R00"), J = [], K = [], L = [];
function M(X) { K.push(X); L.push(X); }
var N = p(v, w, { demandas: x, iccEntregaKA: A.iccEntregaKA, arq: A.arq, pendenciasModelo: z, arquivo: y.arquivo }), O = q(y, N);
var P = { ok: false, arquivos: J, avisos: K, naoGerados: L, prancha: null, base: I, analise: N, memorial: null, planilha: null, pendencias: [], situacao: null };
if (E) { P.pendencias = E.pendencias(N, O); P.situacao = E.situacao(P.pendencias, "14"); }
var Q = null;
if (!B || !C) M("prancha: motores não carregados (js/eleprancharef.js, js/elepranchas.js)");
else {
try {
var R = N.pq || B.deQiBuilder(v, w, { arq: A.arq || null }); Q = B.gerar(R, y);
if (!Q.ok) M("prancha: " + Q.avisos.join(" "));
else {
var S = C.exportar(Q, "pdf"), T = C.exportar(Q, "dxf");
if (S) J.push({ nome: "projeto-" + I + ".pdf", dados: S, tipo: "pranchas", formato: "pdf" }); else M("prancha: o PDF não foi montado");
if (T) J.push({ nome: "projeto-" + I + ".dxf", dados: T, tipo: "pranchas", formato: "dxf" }); else M("prancha: o DXF não foi montado");
Q.avisos.forEach(function (X) { K.push("prancha: " + X); });
if (Q.verificacao && Q.verificacao.sobreposicoes) K.push("prancha: " + Q.verificacao.sobreposicoes + " texto(s) sobreposto(s) — conferir antes de emitir");
}
} catch (X) { M("prancha: " + (X && X.message ? X.message : X)); }
}
P.prancha = Q;
if (!E) M("memorial: js/elememorial.js não carregado");
else {
try {
var U = E.gerar(N, O); P.memorial = U;
if (!U.ok) M("memorial: " + U.motivo);
else {
J.push({ nome: "memorial-" + I + ".html", dados: U.html, tipo: "memorial", formato: "html" });
if (D && D.deHtml) { try { J.push({ nome: "memorial-" + I + ".docx", dados: D.deHtml(U.html, { titulo: U.titulo, corTitulo: "#0F2740", corDestaque: "#0F2740", fonteTexto: "Segoe UI" }).bytes, tipo: "memorial", formato: "docx" }); } catch (X) { K.push("memorial (Word): " + (X && X.message ? X.message : X)); } }
else K.push("memorial (Word): conversor js/docx.js não carregado");
if (U.indefinidos) K.push("memorial: " + U.indefinidos + " valor(es) indefinido(s) trocados por [valor indefinido] — conferir.");
}
} catch (X) { M("memorial: " + (X && X.message ? X.message : X)); }
}
function V() {
P.ok = J.length > 0;
var X;
if (G && G.leiame && P.situacao) X = G.leiame(P, { obra: O.obra || ("projeto importado do QiBuilder — " + (y.arquivo || "")), numero: O.numero, revisao: O.revisao, data: O.data });
else X = ["PROJETO ELÉTRICO IMPORTADO DO QIBUILDER — " + (y.arquivo || ""), "", "PENDÊNCIAS (" + P.pendencias.length + ")"].concat(P.pendencias.map(function (Y, Z) { return " " + (Z + 1) + ". " + Y.texto; }), K.map(function (Y) { return " - " + Y; })).join("\r\n") + "\r\n";
J.push({ nome: "LEIA-ME-" + I + ".txt", dados: X, tipo: "leiame", formato: "txt" });
P.leiame = X;
return P;
}
if (!F) { M("planilha: js/eleplanilhas.js não carregado"); return Promise.resolve(V()); }
if (!H) { M("planilha: ExcelJS não carregado"); return Promise.resolve(V()); }
var W; try { W = F.gerar(N, Object.assign ? Object.assign({}, O, { ExcelJS: H }) : (function () { var X = {}; for (var Y in O) X[Y] = O[Y]; X.ExcelJS = H; return X; })()); } catch (X) { M("planilha: " + (X && X.message ? X.message : X)); return Promise.resolve(V()); }
P.planilha = W;
if (!W.ok) { M("planilha: " + W.motivo); return Promise.resolve(V()); }
return W.workbook.xlsx.writeBuffer().then(function (X) { J.push({ nome: "planilhas-" + I + ".xlsx", dados: new Uint8Array(X), tipo: "planilha", formato: "xlsx" }); c(W.avisos).forEach(function (Y) { K.push("planilha: " + Y); }); return V(); },
function (X) { M("planilha: " + (X && X.message ? X.message : X)); return V(); });
}
var u = { analisar: p, memorial: r, pacote: t, quantitativos: h, _conferencias: l, _ocupacao: n, _cabos: m };
a.QibDocs = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : this);
