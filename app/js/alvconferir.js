/*RA:a6ac091b7a66cf721435edb509a65161:7a8417dc476d337a64146547aaee614b*/
(function (a) {
"use strict";
function b(w, x) { if (a[w]) return a[w]; if (typeof require === "function") { try { return require(x); } catch (y) {} } return null; }
function c(w) { return Array.isArray(w) ? w : []; }
function d(w, x) { if (w == null || w === "") return x; var y = Number(w); return isFinite(y) ? y : x; }
function e(w, x) { return Number(w).toFixed(x == null ? 2 : x).replace(".", ","); }
function f(w) { return Math.round(w * 10000) / 10000; }
function g(w) { return Number(String(w).replace(",", ".")); }
function h(w, x) {
var y = [], z = w.m || {}, A = z.entrada || {}, B = null, C = {};
function D(H) { H = String(H); if (y.indexOf(H) < 0) y.push(H); }
Object.keys(z.paredes || {}).forEach(function (H) { var I = z.paredes[H]; (C[I.nome] = C[I.nome] || []).push({ id: H, pav: I.pav }); });
function E(H) { var I = H[0], J = 0; if (H.length > 1) H.forEach(function (K) { var L = String((c(A.pavimentos)[K.pav] || {}).nome || ""); if (L.length > J && String(x).indexOf(L) >= 0) { J = L.length; I = K; } }); return I; }
(String(x).match(/\bP\d+\b/g) || []).forEach(function (H) { if (C[H]) { var I = E(C[H]); D(I.id); if (B == null) B = I.pav; } });
var F = /vão de (\d+,\d+) m/.exec(x);
if (F && y.length) c(A.paredes).forEach(function (H) { if (String(H.id) !== y[0]) return; var I = c(H.vaos).filter(function (J) { return e(J.x1 - J.x0, 2) === F[1]; }); if (I.length === 1 && I[0].id != null) D(I[0].id); });
var G = /^Laje (.+?): /.exec(x);
if (G) c(A.lajes).forEach(function (H) { if (String(H.nome) !== G[1] && String(H.id) !== G[1]) return; B = H.pav; if (!/^laje suposta/.test(String(H.id))) D(H.id); });
c(A.lineares).forEach(function (H) { if (H.nome && x.indexOf(H.nome) === 0 && H.id != null) { D(H.grupo || H.id); B = H.pav; } });
if (!y.length) c(A.pavimentos).forEach(function (H, I) {
if (B != null && B !== I) return;
if (B == null && x.indexOf(H.nome + ":") !== 0 && x.indexOf("Pavimento " + H.nome + ":") !== 0 && x.indexOf("sobre a laje do " + H.nome + ":") < 0) return;
B = I; Object.keys(z.paredes || {}).forEach(function (J) { if (z.paredes[J].pav === I) D(J); });
});
return { ids: y, pav: B };
}
function i(w, x) { return c(w.estado && w.estado.caixas).filter(function (y) { return y && String(y.id) === String(x); })[0] || null; }
function j(w, x) { return c(w.m && w.m.entrada && w.m.entrada.pavimentos)[x] || null; }
function k(w) { var x = Math.round(w * 1000) / 10; return String(x).replace(".", ","); }
function l(w, x) {
var y = /[Vv](?:erga do v)?ão de (\d+,\d+) m da parede (P\d+) \((.+?)\): /.exec(x), z = y ? { vao: y[1], nome: y[2], pav: y[3] } : null, A;
if (!z) { A = /^Parede (P\d+), (.+?), vão de (\d+,\d+) m: /.exec(x); if (!A) return null; z = { vao: A[3], nome: A[1], pav: A[2] }; }
var B = c(w.r && w.r.pavimentos), C = c(w.r && w.r.vergas).filter(function (D) { return D.nome === z.nome && e(D.vao, 2) === z.vao && B[D.pav] && B[D.pav].nome === z.pav; });
return C.filter(function (D) { return !D.ok; })[0] || C[0] || null;
}
function m(w, x, y) {
var z = [], A, B, C;
if (/^Verga do vão de/.test(x) && (A = l(w, x)) && A.vaoId != null && A.proposta && A.proposta.ok) {
C = A.proposta; B = A.canaleta || {};
z.push({ id: "vigaconcreto", rotulo: A.tipo === "concreto" ? "Refazer a viga de concreto" : "Trocar por viga de concreto",
dica: (B.MdLimite && B.Md > B.MdLimite ? "Na canaleta, mais ferro não resolve: o bloco esmaga com " + e(B.MdLimite, 1) + " kN·m e o vão pede " + e(B.Md, 1) + ". " : "") + "Viga de " + k(n(w, A)) + " x " + k(C.h) + " cm, concreto " + e(C.fck, 0) + " MPa, " + C.barras.texto.replace("φ", "Ø") + " embaixo, com " + k(C.ap) + " cm de apoio de cada lado." });
}
if (/a canaleta também passa aqui/.test(x) && (A = l(w, x)) && A.vaoId != null) z.push({ id: "canaleta", rotulo: "Voltar para canaleta", dica: "Tira a viga de concreto deste vão." });
if (/não há laje modelada|não há laje\. Sem ela/.test(x)) z.push({ id: "laje", rotulo: "Modelar a laje", dica: "Cria a laje no contorno das paredes deste pavimento, em cima delas." });
if ((A = /tem (\d+,\d+) m e o pavimento, (\d+,\d+) m: ela não chega à laje/.exec(x))) {
B = g(A[1]); C = g(A[2]);
z.push({ id: "altura", rotulo: (C > B ? "Subir até a laje" : "Baixar até a laje"), dica: "A parede passa de " + A[1] + " m para " + A[2] + " m de altura." });
z.push({ id: "desmarcar", rotulo: "Não é estrutural", dica: "Tira a parede do cálculo: ela passa a contar como vedação." });
}
if ((A = /passa (\d+,\d+) m da altura da laje/.exec(x)) && !(d(w.f && w.f.platibanda, 0) > 0)) z.push({ id: "platibanda", rotulo: "Contar como platibanda", dica: "Põe " + A[1] + " m no campo Platibanda e calcula de novo." });
if (/sem junta de controle/.test(x) && y.ids.length) z.push({ id: "junta", rotulo: "Criar a junta", dica: "Divide a parede em duas, separadas, num lugar sem porta, janela nem encontro, na medida do bloco." });
if (/cm fora do eixo da/.test(x) && y.ids.length) z.push({ id: "alinhar", rotulo: "Alinhar com a de baixo", dica: "Move a parede para o eixo da parede de baixo." });
if (/^Vento não considerado|sem velocidade básica V0/.test(x)) z.push({ id: "vento", rotulo: "Informar o vento", dica: "Liga o vento e leva ao campo V0." });
if (/marcada como externa/.test(x)) return z;
if (/^Nenhuma parede marcada como|Marque a parede de apoio/.test(x)) z.push({ id: "marcar", rotulo: "Escolher paredes", dica: "Abre a lista de paredes estruturais." });
if (/trecho de .* a .* m: |fora da tabela/.test(x) && c(w.f && w.f.fbkLista).length) z.push({ id: "fbk", rotulo: "Deixar o programa escolher o bloco", dica: "Limpa o fbk digitado; o cálculo escolhe o menor bloco que passa." });
return z;
}
function n(w, x) { var y = c(w.m && w.m.entrada && w.m.entrada.paredes).filter(function (z) { return String(z.id) === String(x.parede); })[0]; return y ? y.t : 0.14; }
function o(w) {
function x(y, z) { var A = h(w, y), B = j(w, A.pav); return { texto: y, erro: !!z, pecas: A.ids, pav: A.pav, y0: B ? B.y0 : null, corr: m(w, y, A) }; }
return c(w.r && w.r.erros).map(function (y) { return x(y, true); }).concat(c(w.m && w.m.avisos).concat(c(w.r && w.r.avisos)).map(function (y) { return x(y, false); }));
}
function p(w) { return { ok: false, motivo: w }; }
function q(w) {
var x = []; w.forEach(function (y) { var z = d(y.altura, 0), A = x.filter(function (B) { return Math.abs(B.H - z) <= 0.05; })[0]; if (!A) x.push(A = { H: z, L: 0 }); A.L += d(y.comprimento, 0); });
x.sort(function (y, z) { return z.L - y.L || z.H - y.H; }); return x.length ? x[0].H : 0;
}
function r(w, x, y) {
var z = b("BimContorno", "./bimcontorno.js"), A = b("BimArq", "./bimarq.js"), B = j(w, x.pav); if (!z || !A) return p("O modelador não carregou. Recarregue a página.");
var C = Object.keys(w.m.paredes).filter(function (K) { return w.m.paredes[K].pav === x.pav; }), D = C.map(function (K) { return i(w, K); }).filter(Boolean); if (!D.length || !B) return p("Não achei as paredes deste pavimento.");
var E = z.contornoDeParedes(w.estado.caixas, C, { alinhar: "externa" });
if (!E.ok) E = z.contornoDeParedes(w.estado.caixas, c(w.estado.caixas).filter(function (K) { return K && K.tipo === "parede" && Math.abs(d(K.cy, 0) - d(K.altura, 0) / 2 - B.y0) < 0.8; }).map(function (K) { return K.id; }), { alinhar: "externa" });
if (!E.ok) return p("As paredes não fecham um contorno. Desenhe a laje em Arquitetura › Piso.");
var F = d(B.espLaje, 0.10), G = q(D), H = [], I = 0, J = D[0];
c(E.contornos).forEach(function (K) {
var L = A.lajeContorno(K.pts || K, { espessura: F, topo: B.y0 + G + F }); if (!L) return;
if (J.nivelId != null) L.nivelId = String(J.nivelId);
L.tipoPiso = "laje"; I += d(L.area, 0); H.push({ op: "criar", id: y("e"), caixa: A.paraOp ? A.paraOp(L) : L });
});
return H.length ? { ok: true, ops: H, texto: "Laje de " + e(F * 100, 0) + " cm modelada em cima das paredes (" + e(I, 1) + " m²)." } : p("O contorno das paredes não deu uma laje válida. Desenhe em Arquitetura › Piso.");
}
function s(w, x, y) {
var z = c(w.m.entrada.paredes), A = z.filter(function (R) { return String(R.id) === String(x); })[0], B = b("AlvAssentamento", "./alvassentamento.js"); if (!A) return null;
var C = A.b.x - A.a.x, D = A.b.z - A.a.z, E = Math.sqrt(C * C + D * D), F = C / E, G = D / E, H = [], I = 0.6, J = 0.8, K = w.m.paredes[x].familia;
c(A.vaos).forEach(function (R) { H.push([R.x0 - I, R.x1 + I]); });
c(w.estado.caixas).forEach(function (R) {
if (!R || R.tipo !== "parede" || String(R.id) === String(x) || Math.abs(d(R.cy, 0) - d(i(w, x).cy, 0)) > 1.5) return;
var S = d(R.comprimento, 0) / 2, T = Math.cos(d(R.rotY, 0)), U = Math.sin(d(R.rotY, 0));
if (Math.abs(F * -U - G * T) < 0.17) return;
[-1, 1, 0].forEach(function (V) {
var W = R.cx + V * S * T - A.a.x, X = R.cz - V * S * U - A.a.z, Y = W * F + X * G, Z = Math.abs(W * G - X * F);
if (V && Z <= A.t + 0.1) H.push([Y - I, Y + I]);
if (!V) { var _ = F * -U - G * T, $ = (W * -U - X * T) / _, aa = Math.abs((W * G - X * F) / _); if (aa <= S) H.push([$ - I, $ + I]); }
});
});
function L(R, S, T) { if (!B || !K) return 0; var U = B.paginar({ id: "j", L: R, H: 0.61, familia: K, ini: { tipo: "livre" }, fim: { tipo: "livre" }, interrupcoes: [], fixas: [], vaos: [] }); return U && U.ok ? d(U.custo, 0) : 1e6; }
var M = []; for (var N = Math.ceil(J / 0.05); N * 0.05 <= E - J + 1e-9; N++) { var O = f(N * 0.05); if (!H.some(function (R) { return O > R[0] && O < R[1]; })) M.push({ s: O, maior: Math.max(O, E - O) }); }
if (!M.length) return null;
var P = M.filter(function (R) { return R.maior <= y + 1e-6; }); if (!P.length) P = M.sort(function (R, S) { return R.maior - S.maior; }).slice(0, 1);
P.sort(function (R, S) { return R.maior - S.maior; }); P = P.slice(0, 16); P.forEach(function (R) { R.c = L(R.s) + L(E - R.s); });
P.sort(function (R, S) { return R.c - S.c || R.maior - S.maior; }); var Q = P[0];
return { s: Q.s, L: E, x: f(A.a.x + F * Q.s), z: f(A.a.z + G * Q.s), resolve: Q.maior <= y + 1e-6 };
}
function t(w, x, y, z) {
z = z || function (V) { return (V || "l") + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36); };
var A = x.pecas[0], B = A != null ? i(w, A) : null, C, D = j(w, x.pav), E = B && w.m.paredes[A] ? w.m.paredes[A].nome : "";
if (B && B.fixo && y !== "desmarcar" && y !== "laje") return p("A parede " + E + " está fixada. Desafixe antes de corrigir.");
if (y === "laje") return r(w, x, z);
if (y === "marcar") return { ok: true, acao: "paredes" };
if (y === "vento") return { ok: true, form: { ventoAtivo: true }, foco: "v0" };
if (y === "fbk") return { ok: true, form: { fbk: "" }, texto: "O programa escolhe o bloco de cada pavimento." };
if (y === "platibanda") { C = /passa (\d+,\d+) m/.exec(x.texto); return { ok: true, form: { platibanda: C[1] }, texto: "Platibanda de " + C[1] + " m no cálculo." }; }
if (!B) return p("Esta parede não existe mais no desenho. Clique em Calcular.");
if (y === "altura") {
var F = D.altura, G = d(B.cy, 0) - d(B.altura, 0) / 2, H = { restricaoSuperior: null, deslocSuperior: 0, alturaNaoConectada: f(F) };
if (B.nivelBase != null && B.deslocBase != null) { H.nivelBase = String(B.nivelBase); H.deslocBase = B.deslocBase; }
else if (B.nivelId == null) {
var I = null; c(w.niveis).forEach(function (V) { if (!I || Math.abs(d(V.elevacao, 0) - G) < Math.abs(d(I.elevacao, 0) - G)) I = V; });
if (!I) return p("A parede " + E + " não está em nenhum nível. Escolha o nível dela nas Propriedades e tente de novo."); H.nivelBase = String(I.id); H.deslocBase = f(G - d(I.elevacao, 0));
}
return { ok: true, ops: [{ op: "ajustar", id: B.id, campos: { restricoes: H } }], texto: "Parede " + E + " com " + e(F, 2) + " m, até a laje.", confere: { H: F, base: G } };
}
if (y === "vigaconcreto" || y === "canaleta") {
var J = x.verga || l(w, x.texto), K = b("AlvVergaConc", "./alvvergaconc.js"), L; if (!J || J.vaoId == null || !K) return p("Não achei o vão no cálculo. Clique em Calcular.");
L = K.lerEscolhas(B.graute && B.graute.vergas);
if (y === "canaleta") delete L[J.vaoId];
else { if (!J.proposta || !J.proposta.ok) return p("Não achei uma viga de concreto que passe neste vão."); L[J.vaoId] = { h: J.proposta.h, ap: J.proposta.ap, w: J.proposta.w, arm: J.proposta.arm }; }
return { ok: true, ops: [{ op: "graute", id: B.id, campos: { vergas: K.gravarEscolhas(L) } }], texto: y === "canaleta" ? "O vão da parede " + E + " voltou para verga em canaleta." : "Viga de concreto de " + k(n(w, J)) + " x " + k(J.proposta.h) + " cm no vão da parede " + E + ", com " + k(J.proposta.ap) + " cm de apoio de cada lado." };
}
if (y === "desmarcar") return { ok: true, ops: [{ op: "graute", id: B.id, campos: { ativo: false } }], texto: "Parede " + E + " fora do cálculo: agora é vedação." };
if (y === "alinhar") {
var M = x.pav, N = w.m.entrada.paredes, O = N.filter(function (V) { return String(V.id) === String(A); })[0], P = null; if (!O) return p("Não achei a parede no cálculo.");
var Q = O.b.x - O.a.x, R = O.b.z - O.a.z, S = Math.sqrt(Q * Q + R * R); Q /= S; R /= S;
N.forEach(function (V) {
if (V.pav !== M - 1) return; var W = V.b.x - V.a.x, X = V.b.z - V.a.z, Y = Math.sqrt(W * W + X * X); if (Math.abs(Q * X - R * W) / Y > 0.05) return;
var Z = V.a.x - (O.a.x + O.b.x) / 2, _ = V.a.z - (O.a.z + O.b.z) / 2, $ = -Z * R + _ * Q, aa = Z * Q + _ * R, ba = aa + (W * Q + X * R);
if (Math.max(aa, ba) < -S / 2 || Math.min(aa, ba) > S / 2 || Math.abs($) > 0.3) return; if (!P || Math.abs($) < Math.abs(P)) P = $;
});
if (P == null) return p("Não achei a parede de baixo para alinhar.");
return { ok: true, ops: [{ op: "mover", id: B.id, cx: f(B.cx - R * P), cz: f(B.cz + Q * P) }], texto: "Parede " + E + " alinhada com a de baixo (andou " + e(Math.abs(P) * 100, 1) + " cm)." };
}
if (y === "junta") {
C = /limite aqui é (\d+,\d+) m/.exec(x.texto); var T = s(w, A, C ? g(C[1]) : 6), U = z("e");
if (!T) return p("Não há lugar para a junta na parede " + E + ": ela fica a 60 cm de porta, janela e encontro. Mova um vão ou use armadura horizontal nas juntas.");
return { ok: true, ops: [{ op: "dividir", id: B.id, novo: U, x: T.x, z: T.z }, { op: "vinculoPonta", id: B.id, ponta: "b", solto: true }, { op: "vinculoPonta", id: U, ponta: "a", solto: true }],
texto: "Junta de controle na parede " + E + ", a " + e(T.s, 2) + " m da ponta (" + e(T.s, 2) + " + " + e(T.L - T.s, 2) + " m)." + (T.resolve ? "" : " Um dos lados ainda passa do limite: clique de novo nele."), novo: U };
}
return p("Este ponto não tem correção automática.");
}
function u(w, x) {
var y = null; c(w && w.caixas).forEach(function (z) {
if (!z || x.indexOf(String(z.id)) < 0) return; var A = d(z.comprimento, 0) / 2, B = d(z.espessura, 0) / 2, C = Math.abs(Math.cos(d(z.rotY, 0))), D = Math.abs(Math.sin(d(z.rotY, 0))), E = A * C + B * D, F = A * D + B * C;
if (!y) y = { x0: 1e9, x1: -1e9, z0: 1e9, z1: -1e9 }; y.x0 = Math.min(y.x0, z.cx - E); y.x1 = Math.max(y.x1, z.cx + E); y.z0 = Math.min(y.z0, z.cz - F); y.z1 = Math.max(y.z1, z.cz + F);
}); return y;
}
var v = { itens: o, ops: t, pecasDe: h, lugarDaJunta: s, alturaComum: q, caixaPlanta: u };
a.AlvConferir = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
