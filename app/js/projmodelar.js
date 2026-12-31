/*RA:469095c797409f79ef42e564ad197a07:af9ae2b5f64fc8d0937b74ac7fb33653*/
(function (a) {
"use strict";
function b(q, r) { var s = Number(q); return isFinite(s) ? s : r; }
function c(q) { return Math.round(q * 10000) / 10000; }
function d(q) { return Object.prototype.toString.call(q) === "[object Array]" ? q : []; }
function e(q) { return String(Math.round(q * 100) / 100).replace(".", ","); }
function f(q, r) {
if (a[q]) return a[q];
if (typeof require === "function") { try { return require(r); } catch (s) {} }
return null;
}
function g(q) { return String(q || "").toLowerCase().normalize ? String(q || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "") : String(q || "").toLowerCase(); }
var h = { alturaPorta: 2.10, alturaJanela: 1.20, peitoril: 0.90, peDireito: 2.80, alturaGenerico: 0.80 };
var i = { famId: "ra-porta-giro", tipoId: "p80", batente: 0.05 }, j = { famId: "ra-janela-correr", tipoId: "j1210" };
var k = { bacia: "hid-bacia-caixa-acoplada", lavatorio: "hid-lavatorio-coluna", chuveiro: "hid-chuveiro", tanque: "hid-tanque-lavar", pia: "hid-pia-cozinha" };
function l(q) {
var r = g(q), s;
if (/subsolo|garagem/.test(r)) return -1;
if (/terreo|termo|pavimento unico/.test(r)) return 0;
if (/cobertura|atico|casa de maquinas|telhado/.test(r)) return 90;
if (/superior/.test(r)) return 1;
s = /(\d+)\s*(?:º|o|°)?\s*(?:pav|andar)/.exec(r) || /(?:pav|andar)\w*\s*(\d+)/.exec(r);
if (s) return Number(s[1]);
return 50;
}
function m(q, r) {
var s = d(q && q.modelo && q.modelo.pavimentos), t = {}, u = [], v = [];
s.forEach(function (z) { if (z && z.nome && !t[z.nome]) { t[z.nome] = { nome: z.nome, cota: typeof z.cota === "number" ? z.cota : null, altura: b(z.altura, 0) }; u.push(t[z.nome]); } });
r.forEach(function (z) { var A = z.pavimento || "PAVIMENTO"; if (!t[A]) { t[A] = { nome: A, cota: null, altura: 0 }; u.push(t[A]); } });
u.forEach(function (z) {
if (!(z.altura > 0)) r.forEach(function (D) { if ((D.pavimento || "PAVIMENTO") === z.nome && D.papel === "parede-alvenaria") z.altura = Math.max(z.altura, b(D.qto && D.qto.altura, 0)); });
if (!(z.altura > 0)) z.altura = h.peDireito;
var A = Infinity, B = Infinity, C = -Infinity;
r.forEach(function (D) { if ((D.pavimento || "PAVIMENTO") !== z.nome || !D.geo) return; var E = D.geo; [[E.x1, E.y1], [E.x2, E.y2], [E.x, E.y]].forEach(function (F) { if (isFinite(F[0]) && isFinite(F[1]) && F[0] !== undefined) { if (F[0] < A) A = F[0]; if (F[1] < B) B = F[1]; if (F[1] > C) C = F[1]; } }); });
z.ox = isFinite(A) ? A : 0; z.oy = isFinite(C) ? C : 0;
});
var w = u.filter(function (z) { return z.cota !== null; }), x = u.filter(function (z) { return z.cota === null; });
if (u.length > 1 && x.length) {
x.sort(function (z, A) { return l(z.nome) - l(A.nome); });
var y = w.length ? Math.max.apply(null, w.map(function (z) { return z.cota + z.altura; })) : 0;
x.forEach(function (z) { z.cota = y; z.deduzida = true; y += z.altura; });
v.push(x.length + " pavimento(s) sem cota de nível no projeto: empilhados pela ordem do nome, cada um sobre a altura do anterior (DEDUZIDO, confira)");
} else x.forEach(function (z) { z.cota = 0; });
if (u.length > 1) v.push("os pavimentos foram alinhados pelo canto do contorno das paredes de cada planta (elemento comum — escada, elevador — ainda não é usado): confira a sobreposição");
return { lista: u, por: t, avisos: v };
}
function n(q, r, s, t, u, v, w, x, y) {
u = Math.max(0.1, b(u, 0.4)); v = Math.max(0.1, b(v, 0.4)); w = Math.max(0.1, b(w, h.alturaGenerico));
var z = Math.cos(x || 0), A = Math.sin(x || 0), B = [[-u / 2, -v / 2], [u / 2, -v / 2], [u / 2, v / 2], [-u / 2, v / 2]].map(function (C) { return [c(r + C[0] * z - C[1] * A), c(-(s + C[0] * A + C[1] * z))]; });
return { op: "volume", id: q, volume: { categoria: "generico", material: "Genérico", nome: String(y).slice(0, 80), receita: { forma: "extrusao", contorno: B, altura: c(w), plano: { o: [0, c(t), 0], u: [1, 0, 0], v: [0, 0, -1] } } } };
}
function o(q, r) {
r = r || {};
var s = f("BimEdit", "./bimedit.js"), t = f("BimArq", "./bimarq.js");
var u = { ok: false, lote: null, ops: [], criadas: {}, avisos: [], genericos: [] };
if (!s || !t) { u.erro = "o motor do editor (js/bimedit.js, js/bimarq.js) não carregou"; return u; }
var v = d(q && q.elementos);
if (!v.some(function (M) { return M.papel === "parede-alvenaria" && M.geo; })) { u.erro = "o projeto lido não tem paredes com posição para modelar"; return u; }
var w = 0, x = typeof r.novoId === "function" ? r.novoId : function (M) { return (M || "pm") + "x" + (++w); };
var y = typeof r.temFamilia === "function" ? r.temFamilia : function () { return true; };
var z = typeof r.tipoDe === "function" ? r.tipoDe : function () { return ""; };
var A = m(q, v), B = [], C = { parede: 0, porta: 0, janela: 0, louca: 0, generico: 0 }, D = A.avisos.slice(), E = [], F = [];
function G(M) { return A.por[M.pavimento || "PAVIMENTO"]; }
function H(M, N, O) { return { x: c(N - M.ox), z: c(M.oy - O) }; }
var I = {}, J = {};
v.forEach(function (M) {
if (M.papel !== "parede-alvenaria" || !M.geo) return;
var N = G(M), O = M.geo, P = H(N, O.x1, O.y1), Q = H(N, O.x2, O.y2), R = b(M.qto && M.qto.largura, 0.15), S = b(M.qto && M.qto.altura, 0) > 0 ? M.qto.altura : N.altura;
var T = s.parede(P, Q, R, S, N.cota);
if (!T) { F.push({ id: M.id, motivo: "parede fora das medidas do editor" }); return; }
t.marcarParede(T, { unir: r.unir !== false, anexarTopo: false });
var U = x("pa"); B.push({ op: "criar", id: U, caixa: t.paraOp(T) });
I[M.id] = T; J[M.id] = U; C.parede++;
});
var K = {};
v.forEach(function (M) {
if ((M.papel !== "porta" && M.papel !== "janela") || !M.geo) return;
var N = G(M), O = M.geo, P = M.papel === "porta", Q = b(M.qto && M.qto.largura, 0), R = P ? i : j;
var S = P ? h.alturaPorta : b(M.qto && M.qto.altura, h.alturaJanela), T = H(N, (O.x1 + O.x2) / 2, (O.y1 + O.y2) / 2);
var U = I[M.hospedeiro], V = P ? c(Q - 2 * R.batente) : c(Q), W = P ? c(S - R.batente) : c(S);
if (!U || !y(R.famId) || !(V >= 0.25) || !(W >= 0.3)) {
var X = !U ? "a parede do vão não foi criada" : (!y(R.famId) ? "família de " + M.papel + " não está no catálogo" : "vão pequeno demais para a família (" + e(Q) + " m)");
var Y = U ? U.rotY : Math.atan2(-(O.y2 - O.y1), O.x2 - O.x1), Z = x("ge");
B.push(n(Z, T.x, T.z, N.cota + (P ? 0 : h.peitoril), Q || 0.6, 0.1, S, -Y, "Genérico — " + M.papel + " " + e(Q) + " m (sem família compatível: " + X + ")"));
E.push({ id: Z, elemento: M.id, motivo: X }); C.generico++; return;
}
var _ = x("fa"), $ = {}, aa = s.tNaParede(U, T);
if (!P) $.Peitoril = h.peitoril;
B.push({ op: "familia", id: _, famId: R.famId, tipoId: R.tipoId, inst: $, host: { id: J[M.hospedeiro], t: c(aa) } });
var ba = M.papel + "|" + V + "|" + W, ca = K[ba];
if (!ca) {
ca = "proj-" + M.papel.slice(0, 1) + "-" + String(V).replace(".", "_") + "x" + String(W).replace(".", "_"); K[ba] = ca;
var da = {}; da["fam:Largura"] = V; da["fam:Altura"] = W;
B.push({ op: "ajustarTipo", categoria: M.papel, tipoId: ca, nome: e(Q) + " × " + e(S) + " (do projeto)", valores: da, ids: [_] });
} else B.push({ op: "ajustarTipo", categoria: M.papel, tipoId: ca, ids: [_] });
C[M.papel]++;
});
v.forEach(function (M) {
if (M.papel !== "louca" || !M.geo || !isFinite(M.geo.x)) return;
var N = G(M), O = M.geo, P = H(N, O.x, O.y), Q = c(b(O.rot, 0) * Math.PI / 180), R = k[M.sub];
if (R && y(R)) {
B.push({ op: "familia", id: x("lo"), famId: R, tipoId: z(R) || "", x: P.x, y: c(N.cota), z: P.z, rotY: Q, inst: {} });
C.louca++; return;
}
var S = x("ge"), T = R ? "família «" + R + "» não está no catálogo" : "tipo «" + (M.sub || M.nome || "?") + "» sem família no catálogo";
B.push(n(S, P.x, P.z, N.cota, O.w, O.h, h.alturaGenerico, -Q, "Genérico — " + (M.nome || M.sub || "bloco") + " (sem família compatível: " + T + ")"));
E.push({ id: S, elemento: M.id, motivo: T }); C.generico++;
});
if (F.length) D.push(F.length + " parede(s) recusada(s) pelo editor (fora das medidas)");
if (E.length) D.push(E.length + " objeto(s) GENÉRICO(S) marcado(s): sem família compatível — " + E[0].motivo + (E.length > 1 ? " …" : ""));
D.push("altura de porta " + e(h.alturaPorta) + " m, janela " + e(h.alturaJanela) + " m e peitoril " + e(h.peitoril) + " m são PADRÃO (deduzidos): o projeto em planta não traz a altura do vão");
var L = B.length ? { op: "lote", id: x("lpm"), origem: "projeto-modelar", pedido: "Modelar no 3D a partir do projeto", ops: B } : null;
return { ok: !!L, lote: L, ops: B, criadas: C, avisos: D, genericos: E, recusadas: F, pavimentos: A.lista.map(function (M) { return { nome: M.nome, cota: M.cota, altura: M.altura, deduzida: !!M.deduzida }; }) };
}
var p = { gerar: o, PADRAO: h, FAM_LOUCA: k, _ordemNome: l };
a.ProjModelar = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : globalThis);
