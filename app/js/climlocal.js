/*RA:d1a070e7a9fbba52d7a77dfe3a279eb3:ccc909a5ad8a1f18f811352219002040*/
(function (a) {
"use strict";
function b(u, v) {
if (a[u]) return a[u];
if (typeof require === "function") { try { return require(v); } catch (w) {} }
return null;
}
function c(u) { return Array.isArray(u) ? u : []; }
function d(u) { var v = Number(u); return u !== null && u !== "" && u !== undefined && isFinite(v) ? v : null; }
function e(u) { return Math.round(u * 1000) / 1000; }
function f(u, v) { return u == null || !isFinite(u) ? "—" : u.toFixed(v == null ? 1 : v).replace(".", ","); }
var g = 1e-6;
function h(u) { var v = d(u); return v == null ? null : v / 1000; }
function i(u) { var v = (u && u.evaporadora && u.evaporadora.dim) || {}; return { larg: h(v.largura_mm), alt: h(v.altura_mm), prof: h(v.profundidade_mm) }; }
function j(u) { var v = (u && u.condensadora && u.condensadora.dim) || {}; return { larg: h(v.largura_mm), alt: h(v.altura_mm), prof: h(v.profundidade_mm) }; }
function k(u) { return { x: (u.p0.x + u.p1.x) / 2, z: (u.p0.z + u.p1.z) / 2 }; }
function l(u) { var v = u.p1.x - u.p0.x, w = u.p1.z - u.p0.z, x = Math.sqrt(v * v + w * w) || 1; return { x: v / x, z: w / x }; }
function m(u) { return Math.atan2(u.x, u.z); }
function n(u, v, w, x) {
x = x || k(u);
var y = l(u), z = u.normal, A = w.x - x.x, B = w.z - x.z;
var C = -(A * z.x + B * z.z), D = Math.abs(A * y.x + B * y.z);
return C > 0 && D <= (v || 0) / 2;
}
function o(u, v, w, x) {
var y = i(w), z = [], A = [], B = c(u.camas).concat(c(u.sofas));
var C = d(u.cota_m) || 0, D = d(u.peDireito_m);
if (v === "cassete" || v === "duto") {
var E = u.forro || {};
if (!E.existe) return { ok: false, motivo: "sem forro para " + v, passos: z, pendencias: A };
var F = u.centro || { x: 0, z: 0 }, G = d(E.cota_m) != null ? E.cota_m : C + (D || 0);
if (y.alt == null) A.push("altura da unidade " + v + " (catálogo)");
var H = { x: F.x, y: e(G + (y.alt || 0) / 2), z: F.z };
if (v === "duto" && x) {
var I = null; c(u.paredes).forEach(function (R) { var S = k(R), T = Math.abs(S.x - x.x) + Math.abs(S.z - x.z); if (!I || T < I.d) I = { p: R, d: T }; });
if (I) { var J = k(I.p); H.x = e(J.x - I.p.normal.x * (y.prof || 0) / 2); H.z = e(J.z - I.p.normal.z * (y.prof || 0) / 2); z.push("unidade dutada no plenum junto à parede " + I.p.id + " (lado da condensadora)"); }
} else z.push((v === "cassete" ? "cassete" : "unidade") + " no centro do forro do ambiente");
return { ok: true, x: H.x, y: H.y, z: H.z, rotY: 0, montagem: v === "cassete" ? "forro" : "plenum", insuflamento: { x: F.x, y: G, z: F.z }, jatoLivre: true, passos: z, pendencias: A };
}
var K = c(u.paredes).filter(function (R) { return (v !== "janela" || R.externa) && (y.larg == null || d(R.comprimento_m) >= y.larg); });
if (!K.length) return { ok: false, motivo: v === "janela" ? "nenhuma parede externa" : "nenhuma parede com comprimento para a unidade" + (y.larg != null ? " (" + f(y.larg, 2) + " m)" : ""), passos: z, pendencias: A };
if (y.larg == null) A.push("largura da evaporadora (catálogo)");
var L = K.map(function (R) {
var S = l(R), T = d(R.comprimento_m) || 0, U = Math.max(0, (T - (y.larg || 0)) / 2), V = k(R), W = [V];
if (U > 0) { W.push({ x: V.x - S.x * U, z: V.z - S.z * U }); W.push({ x: V.x + S.x * U, z: V.z + S.z * U }); }
var X = W.filter(function (Z) { return !B.some(function (_) { return n(R, y.larg, _, Z); }); })[0], Y = !!X;
X = X || V;
return { p: R, m: X, livre: Y, dist: x ? Math.abs(X.x - x.x) + Math.abs(X.z - x.z) : null };
});
L.sort(function (R, S) {
if (R.livre !== S.livre) return R.livre ? -1 : 1;
if (R.dist != null && S.dist != null && R.dist !== S.dist) return R.dist - S.dist;
if (R.p.externa !== S.p.externa) return R.p.externa ? -1 : 1;
return (d(S.p.comprimento_m) || 0) - (d(R.p.comprimento_m) || 0);
});
var M = L[0], N = M.m, O = { x: -M.p.normal.x, z: -M.p.normal.z }, P = y.prof || 0;
var Q;
if (v === "janela") { Q = C + (D || 0) / 2; z.push("aparelho de janela a meia altura da parede (preliminar: confirmar a altura do vão)"); }
else { Q = C + (D || 0) - (y.alt || 0) / 2; A.push("afastamento da evaporadora ao teto (manual de instalação não extraído) — topo encostado no teto"); }
z.push("parede " + M.p.id + (M.p.externa ? " (externa)" : "") + (M.livre ? "; jato sem atingir cama/sofá" : "; ⚠ o jato atinge cama/sofá em todas as paredes possíveis"));
return { ok: true, x: e(N.x + O.x * P / 2), y: e(Q), z: e(N.z + O.z * P / 2), rotY: m(O), parede: M.p.id, montagem: "parede", jatoLivre: M.livre, passos: z, pendencias: A };
}
function p(u, v, w, x) {
var y = j(v), z = [], A = d(w), B = d(x) || 0;
c(u).forEach(function (C) {
c(C.paredes).forEach(function (D) {
if (!D.externa) return;
var E = k(D), F = (d(D.espessura_m) || 0) + B + (y.prof || 0) / 2, G = d(C.cota_m) || 0;
var H = A != null && G <= A;
z.push({ id: "fach-" + C.id + "-" + D.id, tipo: H ? "piso_externo" : "fachada", ambiente: C.id, parede: D.id, afastamento_m: B,
x: e(E.x + D.normal.x * F), y: e(G + (y.alt || 0) / 2), z: e(E.z + D.normal.z * F), rotY: m(D.normal),
acesso: H, gerado: true });
});
});
return z;
}
function q(u, v, w) {
var x = [{ x: u.x, y: u.y, z: u.z }, { x: v.x, y: u.y, z: u.z }, { x: v.x, y: u.y, z: v.z }, { x: v.x, y: v.y, z: v.z }];
var y = [x[0]]; x.slice(1).forEach(function (G) { var H = y[y.length - 1]; if (Math.abs(G.x - H.x) + Math.abs(G.y - H.y) + Math.abs(G.z - H.z) > g) y.push(G); });
var z = [], A = 0;
for (var B = 1; B < y.length; B++) {
var C = y[B - 1], D = y[B], E = Math.abs(D.x - C.x) + Math.abs(D.y - C.y) + Math.abs(D.z - C.z), F = Math.abs(D.y - C.y) > g;
z.push({ p1: C, p2: D, comprimento_m: E, aplicacao: F ? "parede" : (w ? "forro" : "parede") }); A += E;
}
return { pontos: y, segmentos: z, comprimento_m: A, conexoes: Math.max(0, z.length - 1), desnivel_m: v.y - u.y };
}
function r(u, v, w) {
var x = b("ClimEquip", "./climequip.js"), y = [];
c(v).forEach(function (z) {
var A = 0, B = 0, C = [];
c(u).forEach(function (D) {
var E = q(D.pos, z, D.forro), F = D.conj && x ? x.verificarLinha(D.conj, E, D.id) : null;
var G = F ? F.verificacoes.filter(function (H) { return H.status === "reprovado"; }).length : 0;
if (G) B++;
A += E.comprimento_m; C.push({ evap: D.id, rota: E, verificacao: F });
});
y.push({ candidato: z, evapsForaDoLimite: B, comprimentoTotal_m: e(A), linhas: C });
});
y.sort(function (z, A) {
if (z.evapsForaDoLimite !== A.evapsForaDoLimite) return z.evapsForaDoLimite - A.evapsForaDoLimite;
if (Math.abs(z.comprimentoTotal_m - A.comprimentoTotal_m) > g) return z.comprimentoTotal_m - A.comprimentoTotal_m;
if (!!z.candidato.acesso !== !!A.candidato.acesso) return z.candidato.acesso ? -1 : 1;
return (d(A.candidato.distanciaVizinho_m) || 0) - (d(z.candidato.distanciaVizinho_m) || 0);
});
if (w && y.length) w.pendencia("catalogo.clim.afastamentos_condensadora", "afastamentos da condensadora à FRENTE, ao topo e entre unidades não extraídos dos manuais (a NBR 16655-1 4.4.7.2 só dá a parede: 200 mm)", "posição da condensadora");
return { escolhido: y[0] || null, ranking: y };
}
function s(u, v) {
var w = b("ClimCarga", "./climcarga.js"), x = u && u.condensadora ? d(u.condensadora.peso_kg) : null, y = "suporte da condensadora";
var z = v.consulta("cl.nbr16655_1.requisitos", { parametro: "suporte_fator_peso" }, "valor", y), A = v.consulta("cl.nbr16655_1.requisitos", { parametro: "suporte_peso_minimo" }, "valor", y);
var B, C, D, E;
if (z.ok && A.ok) { B = d(z.valor); C = d(A.valor); D = z; E = "NBR 16655-1:2018 4.4.3/4.4.4, lida no texto"; }
else {
var F = w ? w.linhaPorRotulo(v, "cl.nbr16655_resumo", null, "item", /^suporte da unidade externa$/i, y) : null;
if (!F) return { status: "pendente", passos: ["NBR 16655-1: requisito do suporte não lido"] };
B = w.numeroAntesDe(F.conteudo, /vezes/); C = w.numeroAntesDe(F.conteudo, /kg/);
if (B == null || C == null) { v.pendencia("cl.nbr16655_resumo[suporte]", "fator ou peso mínimo não legível no texto da fonte", y); return { status: "pendente", passos: [] }; }
D = v.consulta("cl.nbr16655_resumo", null, "conteudo", y); E = "NBR 16655-1, apud ABRAVA 2018 — fonte secundária";
}
if (x == null) {
var G = u && u.condensadora ? u.condensadora.codigo : "?";
v.pendencia("catalogo.clim.peso_condensadora[" + G + "]", "falta o peso da condensadora " + G + " no catálogo: a carga do suporte não pode ser calculada", y);
return { status: "pendente", fator: B, pesoMinimo_kg: C, peso_kg: null, cargaPorMaoFrancesa_kg: null, cargaMinima_kg: B * C, fonte: D.ok ? D.fonte : null,
passos: ["falta o peso da condensadora " + G + " no catálogo — suporte PENDENTE", "mínimo da norma (não é a verificação): cada mão-francesa ≥ " + B + " × " + C + " = " + f(B * C, 1) + " kg"] };
}
var H = Math.max(x, C), I = B * H;
return { status: "ok", fator: B, pesoMinimo_kg: C, peso_kg: x, cargaPorMaoFrancesa_kg: I, fonte: D.ok ? D.fonte : null,
passos: ["peso " + f(x, 1) + " kg; mínimo " + C + " kg",
"cada mão-francesa ≥ " + B + " × " + f(H, 1) + " = " + f(I, 1) + " kg (" + E + "; lado seguro — a leitura do 4.4.4, o PAR para " + B + " × o peso, daria metade por mão-francesa)"] };
}
var t = { VERSAO: 1, evaporadora: o, candidatosFachada: p, condensadora: r, rota: q, suporte: s, jatoAtinge: n };
a.ClimLocal = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
