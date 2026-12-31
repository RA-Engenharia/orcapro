/*RA:c4b44d4a1f004560b21fb8455a219ec9:42b98a8945962eac4411d8143910d53e*/
(function (a) {
"use strict";
function b(n, o) { if (a[n]) return a[n]; if (typeof require === "function") { try { return require(o); } catch (p) {} } return null; }
function c(n) { return Array.isArray(n) ? n : []; }
function d(n, o) { var p = Number(n); return n != null && n !== "" && isFinite(p) ? p : o; }
function e(n) { return Math.round(n * 100) / 100; }
function f(n, o) { return Number(n).toFixed(o == null ? 1 : o).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
var g = { teto: "Pelo teto", parede: "Pela parede" };
var h = [["90447", "Rasgo na alvenaria para eletroduto até 40 mm"], ["104766", "Chumbamento do rasgo do eletroduto até 40 mm"]];
function i(n, o, p, q) {
var r = b("EleCircuitos", "./elecircuitos.js"), s = b("EleTracado", "./eletracado.js"), t = b("EleParede", "./eleparede.js"), u = b("BimInst", "./biminst.js");
var v = r.analisar({ estado: n, avaliarFam: o, criterios: p }); if (!v.ok) return null;
var w = n.instalacoes || {}, x = c(w.trechos).filter(function (F) { return F && F.sistema === "eletrica" && F.p1 && F.p2; }), y = c(w.pecas).filter(function (F) { return F && /^caixa_(4x|octog)/.test(String(F.peca)) && (!F.sistema || F.sistema === "eletrica"); });
var z = u && u.curvasDe ? u.curvasDe(w.trechos, w.pecas) : {}, A = { eletroduto: 0, porOnde: { laje: 0, forro: 0, parede: 0, piso: 0 }, curvas: 0, caixas: y.length, bocas: 0, ligacoesParede: 0, queda: 0, quedaCircuito: "" };
x.forEach(function (F) { var G = z[F.id] ? z[F.id].real : Math.sqrt(Math.pow(F.p1.x - F.p2.x, 2) + Math.pow(F.p1.y - F.p2.y, 2) + Math.pow(F.p1.z - F.p2.z, 2)); A.eletroduto += G; A.porOnde[F.aplicacao] = (A.porOnde[F.aplicacao] || 0) + G; });
var B = t ? t.cortes(n) : { vertical: 0, horizontal: 0, semCorte: 0 }; A.corteVertical = e(B.vertical); A.corteHorizontal = e(B.horizontal); A.semCorte = e(B.semCorte);
var C = {}, D = { tug: 1, tue: 1, interruptor: 1 };
c(s.caminhos({ estado: n, avaliarFam: o, analise: v }).caminhos).forEach(function (F) {
[F.de, F.para].forEach(function (G) { if (G && G.id && G.tipo !== "quadro") C[G.id] = (C[G.id] || 0) + 1; }); c(F.passagem).forEach(function (G) { C[G.id] = (C[G.id] || 0) + 2; });
A.curvas += c(F.pontos).filter(function (G) { return G.raio > 0; }).length; if (F.onde === "parede" && D[F.de.tipo] && D[F.para.tipo]) A.ligacoesParede++;
});
Object.keys(C).forEach(function (F) { A.bocas = Math.max(A.bocas, C[F]); });
A.cabo = 0; c(r.cabos(v)).forEach(function (F) { A.cabo += d(F.metros, 0); });
v.circuitos.forEach(function (F) { var G = d(F.dim && F.dim.dv, 0); if (G > A.queda) { A.queda = G; A.quedaCircuito = F.id; } });
A.eletroduto = e(A.eletroduto); A.cabo = e(A.cabo); Object.keys(A.porOnde).forEach(function (F) { A.porOnde[F] = e(A.porOnde[F]); });
A.custo = typeof q === "function" ? E() : null;
return A;
function E() {
var F = {}, G = {}, H = [], I = {}, J = 0; x.concat(y).forEach(function (N) { F[String(N.id)] = 1; });
function K(N, O, P, Q, R) { var S = N || "?" + O; if (!(Q > 0)) return; if (!G[S]) { G[S] = { codigo: N || "", rotulo: O, unidade: P, quantidade: 0, motivo: R || "" }; H.push(S); } G[S].quantidade += Q; }
var L = {}; Object.keys(n).forEach(function (N) { L[N] = n[N]; }); L.familias = []; L.instalacoes = { trechos: x, pecas: y, ligacoes: [], isolamentos: [] };
try { c(u && u.servicosOrc ? u.servicosOrc(L, o) : []).forEach(function (N) { if (F[String(N.id)]) K(N.codigo, N.descricao || N.rotulo, N.unidade, d(N.quantidade, 0), N.motivo); }); } catch (N) { I["eletrodutos e caixas (" + (N && N.message) + ")"] = 1; }
c(r.servicosOrc(n, o, { criterios: p })).forEach(function (N) { if (/^ele-cabo-/.test(String(N.id))) K(N.codigo, N.rotulo.replace(/ \(.*$/, ""), N.unidade, d(N.quantidade, 0), N.motivo); });
h.forEach(function (N) { K(N[0], N[1], "m", A.corteVertical + A.corteHorizontal); });
var M = H.map(function (N) {
var O = G[N], P = null; if (O.codigo) { try { P = q(O.codigo); } catch (Q) { P = null; } P = d(P && typeof P === "object" ? P.valor : P, null); if (!(P > 0)) P = null; }
if (P == null) I[(O.codigo ? O.codigo + " " : "") + O.rotulo] = 1; else J += P * O.quantidade;
return { codigo: O.codigo, rotulo: O.rotulo, unidade: O.unidade, quantidade: e(O.quantidade), unitario: P, total: P == null ? null : e(P * O.quantidade) };
});
return { total: e(J), completo: !Object.keys(I).length && M.length > 0, semPreco: Object.keys(I), itens: M };
}
}
function j(n, o) {
if (!o || !o.ok || !o.m) return { id: "teto", motivo: "A opção pela parede não pôde ser calculada" + (o && o.motivo ? ": " + o.motivo : "") + "." };
if (!n || !n.ok || !n.m) return { id: "parede", motivo: "A opção pelo teto não pôde ser calculada" + (n && n.motivo ? ": " + n.motivo : "") + "." };
if (!o.m.ligacoesParede) return { id: "teto", motivo: "Nenhuma tomada pôde ser ligada pela parede com economia: as duas saem iguais." };
function p(A) { var B = (A.res && A.res.auditoria) || {}; return d(B.pontos && B.pontos.erros, 0) + d(B.circuitos && B.circuitos.erros, 0); }
var q = p(n), r = p(o); if (q !== r) return q < r ? { id: "teto", motivo: "Pela parede a auditoria acusa " + (r - q) + " erro(s) a mais." } : { id: "parede", motivo: "Pelo teto a auditoria acusa " + (q - r) + " erro(s) a mais." };
var s = n.m, t = o.m, u = s.eletroduto - t.eletroduto, v = s.custo, w = t.custo;
if (v && w && v.completo && w.completo) {
var x = v.total - w.total, y = Math.abs(x) / Math.max(v.total, w.total, 1), z = " (" + (u >= 0 ? "menos " : "mais ") + f(Math.abs(u)) + " m de eletroduto; corte na parede: " + f(t.corteVertical + t.corteHorizontal) + " m contra " + f(s.corteVertical + s.corteHorizontal) + " m)";
if (y >= 0.01) return x > 0 ? { id: "parede", motivo: "Pela parede sai R$ " + f(x, 2) + " mais barato" + z + "." } : { id: "teto", motivo: "Pelo teto sai R$ " + f(-x, 2) + " mais barato" + (u > 0 ? ": pela parede são menos " + f(u) + " m de eletroduto, mas o corte e o chumbamento custam mais que isso" : "") + "." };
return { id: "teto", motivo: "O custo das duas é praticamente o mesmo (diferença de R$ " + f(Math.abs(x), 2) + "): pelo teto há menos corte na horizontal." };
}
if (u / Math.max(s.eletroduto, 1) >= 0.02) return { id: "parede", motivo: "Pela parede são menos " + f(u) + " m de eletroduto (" + f(100 * u / s.eletroduto, 0) + " %)." + (v ? " O custo não entrou: falta preço na base carregada." : "") };
return { id: "teto", motivo: "As duas gastam quase o mesmo eletroduto (diferença de " + f(Math.abs(u)) + " m): pelo teto há menos corte na horizontal." };
}
function k(n) {
n = n || {}; var o = b("EleProjeto", "./eleprojeto.js"), p = b("EleCircuitos", "./elecircuitos.js"), q = b("BimEdit", "./bimedit.js"), r = { ok: false, atual: null, teto: null, parede: null, indicada: null }, s = {};
function t(u) {
var v = { id: u, nome: g[u], ok: false, res: null, m: null };
try { v.res = o.gerar({ ops: n.ops, avaliarFam: n.avaliarFam, criterios: n.criterios, ambientes: n.ambientes, tracado: u, guarda: s.acc ? null : s, partida: s.acc ? s : null }); } catch (w) { v.res = { ok: false, motivo: "falhou: " + (w && w.message ? w.message : w) }; }
v.ok = !!v.res.ok; if (!v.ok) v.motivo = v.res.motivo; else v.m = i(v.res.estadoFinal, n.avaliarFam, n.criterios, n.preco);
r[u] = v; return v;
}
return { teto: function () { return t("teto"); }, parede: function () { return t("parede"); }, fim: function () {
r.ok = !!((r.teto && r.teto.ok) || (r.parede && r.parede.ok)); if (!r.ok) r.motivo = (r.teto && r.teto.motivo) || (r.parede && r.parede.motivo) || "não calculado";
try { var u = q.aplicar(JSON.parse(JSON.stringify(c(n.ops)))), v = p.quadroDe(u, n.avaliarFam); if (v && v.projeto && c(v.projeto.circuitos).length && c(u.instalacoes && u.instalacoes.trechos).some(function (w) { return w && /^elec-/.test(String(w.id)); })) r.atual = p.modoTracado(null, v.projeto); } catch (w) { r.atual = null; }
r.indicada = j(r.teto, r.parede); return r;
} };
}
function l(n) { var o = k(n); o.teto(); o.parede(); return o.fim(); }
var m = { NOME: g, RASGO: h, medir: i, indicar: j, passos: k, comparar: l };
a.EleOpcoes = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
