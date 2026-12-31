/*RA:b3152849f2fa453f56463b711c4c8bb9:b61bf4608be47a207cb4d174d86c1ae0*/
(function (a) {
"use strict";
function b(x, y) { if (a[x]) return a[x]; if (typeof require === "function") { try { return require(y); } catch (z) {} } return null; }
function c(x) { return Array.isArray(x) ? x : []; }
function d(x) { return Math.round(x * 10) / 10; }
var e = 98.0665, f = 5, g = 20;
var h = ["areia", "areia_siltosa", "areia_argilosa", "areia_silto_argilosa", "silte_arenoso", "silte", "silte_argiloso", "argila_arenosa", "argila_siltosa", "argila", "aterro", "argila_organica"];
var i = {
areia: [{ id: "fofa", nome: "Fofa", N: 2 }, { id: "pouco", nome: "Pouco compacta", N: 5 }, { id: "medio", nome: "Medianamente compacta", N: 9 }, { id: "compacta", nome: "Compacta", N: 19 }, { id: "muito", nome: "Muito compacta", N: 41 }],
argila: [{ id: "muito_mole", nome: "Muito mole", N: 1 }, { id: "mole", nome: "Mole", N: 3 }, { id: "media", nome: "Média", N: 6 }, { id: "rija", nome: "Rija", N: 11 }, { id: "dura", nome: "Muito rija a dura", N: 20 }]
};
var j = [[0.25, 0.65], [0.5, 1.3], [0.75, 1.75], [1, 2.2], [1.25, 2.65], [1.5, 3.1], [1.75, 3.55], [2, 4], [2.25, 4.5], [2.5, 5], [2.75, 5.5], [3, 6], [3.25, 6.5], [3.5, 7], [3.75, 7.5], [4, 8]];
function k(x) {
var y = x / e, z; if (!(y > 0)) return null;
if (y <= j[0][0]) return j[0][1] * y / j[0][0] * 9806.65;
for (z = 1; z < j.length; z++) if (y <= j[z][0]) return (j[z - 1][1] + (j[z][1] - j[z - 1][1]) * (y - j[z - 1][0]) / (j[z][0] - j[z - 1][0])) * 9806.65;
return j[j.length - 1][1] * 9806.65;
}
function l() { var x = b("Sondagem", "./sondagem.js"), y = x ? x.TIPOS : {}; return h.filter(function (z) { return y[z]; }).map(function (z) { return { id: z, nome: y[z].nome, grupo: y[z].grupo }; }); }
function m(x) { var y = b("Sondagem", "./sondagem.js"), z = y && y.TIPOS[x]; return z ? z.grupo : "areia"; }
function n(x, y, z) {
var A = b("Sondagem", "./sondagem.js"), B = A && A.TIPOS[x], C = B ? B.grupo : null, D = [], E;
if (!B || !(Number(y) >= 0)) return { ok: false, motivo: !B ? "Tipo de solo desconhecido." : "Falta o N do SPT." };
y = Number(y); E = { ok: true, tipo: x, nome: B.nome, grupo: C, N: d(y), estado: A.designacao(y, C), origem: z || "N" };
if (C === "argila") { E.gama = y <= 2 ? 13 : (y <= 5 ? 15 : (y <= 10 ? 17 : (y <= 19 ? 19 : 21))); E.gsat = E.gama; E.phi = 0; E.cu = 10 * y; }
else { E.gama = y <= 8 ? 18 : (y <= 18 ? 19 : 20); E.gsat = E.gama + 1; E.phi = d(28 + 0.4 * Math.min(y, 40)); E.cu = 0; }
var F = x === "argila_arenosa" || x === "silte_argiloso" ? 7.5 : 5;
E.sigAdm = y < f || B.organica || x === "aterro" ? null : d(Math.min(y, g) / F * e);
E.kv = E.sigAdm ? Math.round(k(E.sigAdm) / 100) * 100 : null;
if (B.organica) D.push("Argila orgânica não serve de apoio para fundação rasa: trocar o solo ou ir para estacas.");
else if (x === "aterro") D.push("Aterro sem controle não serve de apoio para fundação rasa. Se foi compactado e ensaiado, informe a tensão admissível do laudo.");
else if (y < f) D.push("Solo " + E.estado + " (N " + d(y) + "): a tensão admissível depende de ensaio. Considerar estacas ou melhorar o solo.");
if (y > g) D.push("N acima de 20: a tensão ficou limitada à de N 20.");
E.avisos = D;
return E;
}
function o(x) { return i[m(x)].map(function (y) { return { id: y.id, nome: y.nome, N: y.N }; }); }
function p(x, y) {
var z = i[m(x)].filter(function (B) { return B.id === y; })[0]; if (!z) return { ok: false, motivo: "Escolha a compacidade ou a consistência do solo." };
var A = n(x, z.N, "nome"); if (A.ok) A.avisos.push("Solo escolhido pelo nome, sem sondagem: valores do menor N da faixa. A NBR 6122 pede investigação do terreno antes da obra."); return A;
}
function q(x, y, z) {
var A = Math.max(2, 2 * (Number(z) || 1)), B = b("Sondagem", "./sondagem.js"), C = c(x && x.spt).filter(function (I) { return I.N != null && I.prof >= y - 0.05 && I.prof <= y + A + 0.05; });
if (!C.length || !B) return { ok: false, motivo: "O furo não tem SPT entre " + d(y) + " e " + d(y + A) + " m." };
var D = C.reduce(function (I, J) { return I + Math.min(J.N, g); }, 0) / C.length, E = Math.min(D, C.slice().sort(function (I, J) { return I.prof - J.prof; })[0].N), F = c(x.camadas).filter(function (I) { return y + 0.01 >= I.de && y + 0.01 < I.ate; })[0] || c(x.camadas).slice(-1)[0];
var G = n(F ? F.tipo : "areia", E, "spt"); if (!G.ok) return G;
var H = c(x.camadas).filter(function (I) { var J = B.TIPOS[I.tipo]; return I.ate > y + 0.05 && I.de < y + A - 0.05 && (I.tipo === "aterro" || (J && J.organica)); })[0];
if (H && G.sigAdm) { G.sigAdm = null; G.kv = null; G.avisos.push("Há " + B.TIPOS[H.tipo].nome.toLowerCase() + " de " + d(H.de) + " a " + d(H.ate) + " m, dentro do solo que recebe a carga: não serve para fundação rasa."); }
G.furo = x.id; G.prof = y; G.ate = y + A; G.na = x.na == null ? null : x.na;
C.forEach(function (I) {
if (!G.sigAdm) return; var J = Math.max(0, I.prof - y), K = c(x.camadas).filter(function (O) { return I.prof + 0.01 >= O.de && I.prof + 0.01 < O.ate; })[0] || F, L = n(K ? K.tipo : "areia", I.N, "spt"), M = Number(z) || 1;
if (I.N < f) { G.sigAdm = null; G.kv = null; G.avisos.push("Há camada com N " + I.N + " a " + d(I.prof) + " m, dentro do solo que recebe a carga: a tensão admissível depende de ensaio. Apoiar mais fundo, usar estacas ou informar a tensão do laudo."); return; }
var N = L.sigAdm ? d(L.sigAdm * (M + J) / M) : 0; if (N && N < G.sigAdm) { G.sigAdm = N; G.kv = Math.round(k(N) / 100) * 100; G.avisos.push("A tensão foi reduzida para " + String(N).replace(".", ",") + " kPa por causa da camada com N " + I.N + " a " + d(I.prof) + " m."); }
});
if (C[C.length - 1].prof < y + A - 1.05) G.avisos.push("A sondagem termina antes do fim do bulbo de pressão (" + d(y + A) + " m).");
if (G.na != null && G.na < y + A) G.avisos.push("Nível d'água a " + d(G.na) + " m, dentro do solo que recebe a carga.");
return G;
}
var r = {
areia: [[4, 1.7, 1.8, 25, 0], [8, 1.8, 1.9, 30, 0], [18, 1.9, 2.0, 32, 0], [40, 2.0, 2.1, 35, 0], [1e9, 2.0, 2.1, 38, 0]],
areia_argilosa: [[4, 1.7, 1.8, 25, 0], [8, 1.8, 1.9, 28, 0.5], [18, 1.9, 2.0, 30, 0.75], [1e9, 2.0, 2.1, 32, 1]],
argila_siltosa: [[2, 1.7, 1.8, 20, 0.75], [5, 1.8, 1.9, 23, 1.5], [10, 1.9, 1.9, 24, 2], [19, 1.9, 1.9, 24, 3], [30, 2.0, 2.0, 25, 4], [1e9, 2.0, 2.0, 25, 5]],
argila_arenosa: [[2, 1.5, 1.7, 15, 1], [5, 1.7, 1.8, 15, 2], [10, 1.8, 1.9, 18, 3.5], [19, 1.9, 1.9, 20, 5], [1e9, 2.0, 2.0, 25, 6.5]],
organica: [[1, 1.1, 1.1, 15, 0.5], [1e9, 1.2, 1.2, 15, 1]],
silte_arenoso: [[8, 1.8, 1.9, 25, 1.5], [18, 1.9, 2.0, 26, 2], [40, 2.0, 2.0, 27, 3], [1e9, 2.1, 2.1, 28, 5]]
};
var s = { areia: "areia", areia_siltosa: "areia", areia_argilosa: "areia_argilosa", areia_silto_argilosa: "areia_argilosa", silte_arenoso: "silte_arenoso", silte: "silte_arenoso", silte_argiloso: "argila_siltosa", argila_siltosa: "argila_siltosa", argila: "argila_siltosa", argila_arenosa: "argila_arenosa", argila_organica: "organica", aterro: "areia_argilosa" };
function t(x, y) {
var z = b("Sondagem", "./sondagem.js"), A = z && z.TIPOS[x], B = s[x], C = [], D; if (!A || !B || !(Number(y) >= 0)) return { ok: false, motivo: !A || !B ? "Escolha o tipo de solo atrás da parede." : "Falta o N do SPT." };
y = Number(y); if (x === "aterro") { y = Math.min(y, 4); C.push("Aterro sem ensaio: calculado como areia argilosa fofa, que é a que mais empurra. Se for compactado e ensaiado, informe o ângulo de atrito."); }
if (B === "silte_arenoso" && y < 5) B = "argila_siltosa";
if (A.organica) C.push("Argila orgânica atrás da parede: trocar por areia ou brita antes de reaterrar.");
D = r[B].filter(function (E) { return y <= E[0]; })[0]; return { ok: true, tipo: x, nome: A.nome, N: d(y), estado: z.designacao(y, A.grupo), gama: d(D[1] * 10), gsat: d(D[2] * 10), phi: D[3], c: D[4] * 10, avisos: C };
}
function u(x, y) {
var z = i[m(x)].filter(function (B) { return B.id === y; })[0]; if (!z) return { ok: false, motivo: "Escolha a compacidade ou a consistência do solo." };
var A = t(x, z.N); if (A.ok) A.avisos.push("Solo escolhido pelo nome, sem sondagem: valores do menor N da faixa."); return A;
}
function v(x, y) {
var z = [], A = {}, B = c(x && x.spt).filter(function (D) { return D.N != null; }), C = null; if (!B.length) return { ok: false, motivo: "O furo não tem SPT." };
c(x.camadas).forEach(function (D) {
var E = Math.max(0, D.de), F = Math.min(y, D.ate); if (F - E < 0.05) return; var G = B.filter(function (J) { return J.prof >= D.de - 0.05 && J.prof < D.ate + 0.01; }), H = G.length ? Math.min.apply(null, G.map(function (J) { return J.N; })) : B.slice().sort(function (J, K) { return Math.abs(J.prof - (E + F) / 2) - Math.abs(K.prof - (E + F) / 2); })[0].N, I = t(D.tipo, H);
if (!I.ok) { C = I; return; } I.avisos.forEach(function (J) { A[J] = 1; }); z.push({ nome: I.nome, tipo: I.tipo, N: I.N, gama: I.gama, gsat: I.gsat, phi: I.phi, topo: Math.round((y - E) * 1000) / 1000 });
});
if (C) return C; if (!z.length) return { ok: false, motivo: "O furo não diz qual é o solo nos primeiros " + d(y) + " m." };
return { ok: true, furo: x.id, camadas: z, na: x.na != null && x.na < y ? Math.round((y - x.na) * 1000) / 1000 : null, avisos: Object.keys(A) };
}
var w = { empuxo: t, empuxoPorNome: u, perfil: v, FONTE_EMPUXO: "JOPPERT Jr., I. Fundações e contenções de edifícios. São Paulo: PINI, 2007, p. 99, transcrito em trabalhos da UFMA e da UFU", tipos: l, estados: o, porN: n, porNome: p, doSPT: q, kvDe: k, FONTE: "Godoy (1972, 1983), Teixeira e Godoy (1996) e Moraes (1978), transcritos em Cintra et al. (2003); mola do solo de Morrison (1993)" };
a.SolosProntos = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
