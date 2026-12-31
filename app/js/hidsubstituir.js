/*RA:73bbd80aa31bb0a790f1dbbdc43e16e8:a2b3e8b40ed5c0ee0795372ed24cd71f*/
(function (a) {
"use strict";
function b(z, A) { if (a[z]) return a[z]; if (typeof require === "function") { try { return require(A); } catch (B) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidSelecao", "./hidselecao.js"); }
function e() { return b("HidLados", "./hidlados.js"); }
function f() { return b("HidEditar", "./hideditar.js"); }
function g() { return b("HidComponentes", "./biminstcomponentes.js"); }
function h(z) { return Array.isArray(z) ? z : []; }
function i(z) { return z == null ? "" : String(z); }
function j(z, A) { return Math.sqrt(Math.pow(z.x - A.x, 2) + Math.pow(z.y - A.y, 2) + Math.pow(z.z - A.z, 2)); }
var k = 0.021;
var l = 0.30;
var m = /^(esgoto|pluvial)$/;
function n(z, A) { var B = b("HidGaleria", "./hidgaleria.js"), C = null; try { C = B ? B.foto({ material: z, tipo: A }) : null; } catch (D) { C = null; } return C ? { src: C.src, origem: C.origem } : null; }
function o(z, A) { return { op: "lote", id: "sub" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), origem: "substituir", pedido: A, ops: z }; }
function p(z) { return z && z.op === "lote" ? h(z.ops) : (z ? [z] : []); }
function q(z) { z = i(z); return z.charAt(0).toLowerCase() + z.slice(1); }
function r(z, A, B, C, D) {
var E = e().abrir(z, B, C, 0, D); if (!E.ok) return E;
var F = d().simular(z, [E.op]), G = null; try { G = c().rede(F, A || null); } catch (J) { G = null; }
var H = G ? g().noEm(G, B, 0.05) : null; if (!H) return { ok: false, motivo: "a rede não montou o nó" };
var I = d().planoY(F, A, H); if (!I.ok) return I;
return { ok: true, op: o(p(E.op).concat(I.ops), "Trocar o joelho por junção de 45°"), P: I.no, tipo: I.tipo, nome: I.nome };
}
function s(z, A, B) {
var C = h(z.instalacoes && z.instalacoes.trechos).filter(function (G) { return h(B.ramos).some(function (H) { return String(H) === String(G.id); }) && !G.vertical && G.comprimentoH > l; }), D = "não há tubo deitado com espaço junto desta conexão", E, F;
C.sort(function (G, H) { return (j(H.p2, B) <= k ? 1 : 0) - (j(G.p2, B) <= k ? 1 : 0); });
for (E = 0; E < C.length; E++) {
F = f().inspecao(z, C[E].id, { distancia: Math.min(l, C[E].comprimento / 2), daPonta: j(C[E].p2, B) <= k ? "p2" : "p1" }, { avaliarFam: A });
if (F.ok) return { ok: true, op: o(F.ops, "Tê de inspeção junto da conexão"), P: F.ponto };
D = F.motivo;
}
return { ok: false, motivo: D };
}
function t(z, A, B, C) {
var D = c(), E = d(), F = e(), G = [], H = B.material, I = m.test(i(B.sistema)), J = false;
function K(N) {
var O = G.filter(function (P) { return P.tipo === N.tipo; })[0];
if (O) { if (O.ok || !N.ok) return; G.splice(G.indexOf(O), 1); }
N.nome = N.nome || D.nomeConexao(N.tipo, H); N.foto = n(H, N.foto || N.tipo); G.push(N);
}
h(E.compativeis(z, A, B)).forEach(function (N) {
if (N.tipo === "auto") { J = true; return; }
var O = N.tipo === "y", P = N.tipo === "duplo45";
K({ id: "tr:" + N.tipo, tipo: O && N.peca === B.tipo ? "y" : (O ? N.peca : N.tipo), foto: O ? N.peca : (P ? "joelho45" : null), nome: P ? "Dois joelhos de 45°" : (O ? D.nomeConexao(N.peca, H) + (N.peca === B.tipo ? " a 45°" : "") : null), ok: N.ok, atual: N.atual, motivo: N.motivo,
faz: N.atual ? "" : (O ? "O ramal passa a entrar a 45° (com um joelho de 45°). A linha não sai do lugar." : (P ? "O canto vira dois desvios de 45° com um tubo entre eles." : (N.tipo === "joelho90_visita" ? "A boca de visita fica fechada com plug, contado na lista." : ""))) });
});
if (h(B.ramos).length) {
var L = null; try { L = F ? F.lados(z, B, C) : null; } catch (N) { L = null; }
if (L && L.ok) L.saidas.forEach(function (N, O) {
if (I && /^te/.test(N.tipo)) {
var P = r(z, A, B, O, C);
K({ id: "aby:" + O, tipo: "juncao", ok: P.ok, motivo: P.motivo, faz: "Abre uma entrada em linha com a saída, e o tubo que chega entra a 45°." });
}
K({ id: "ab:" + O, tipo: N.tipo, ok: true, faz: "Abre mais uma saída, com um tubo curto para você continuar." });
});
}
if (I && i(B.sistema) === "esgoto" && !/^te_inspecao$/.test(B.tipo)) {
var M = u(z, A, B); K({ id: "insp", tipo: "te_inspecao", ok: M.ok, motivo: M.motivo, faz: M.junto ? "Entra no tubo, a " + Math.round(l * 100) + " cm desta conexão." : "" });
}
if (I && B.dn) {
if (/^(joelho|curva)/.test(B.tipo) && D.visitaDn) K({ id: "nao", tipo: "joelho90_visita", ok: false, motivo: D.visitaDn(H, Number(B.dn)) ? "Serve no canto de 90°." : "No catálogo só existe em DN 100 (série normal, visita DN 50; série reforçada, visita DN 75)." });
K({ id: "nao", tipo: "juncao", ok: false, motivo: "Serve onde um ramal entra na linha." });
K({ id: "nao", tipo: "juncao_reducao", ok: false, motivo: "Serve quando o ramal tem diâmetro menor que o da linha." });
}
G.sort(function (N, O) { return (O.atual ? 2 : 0) + (O.ok ? 1 : 0) - (N.atual ? 2 : 0) - (N.ok ? 1 : 0); });
return { ok: true, no: B, itens: G, auto: J };
}
function u(z, A, B) {
if (/^luva/.test(B.tipo) && B.juntaDe == null) {
var C = c(), D = C.pecaLinhaExiste("te_inspecao", B.material, B.dn) ? g().opsForcar(z, B, "te_inspecao") : { ok: false, motivo: "Não existe em DN " + B.dn + " no catálogo." };
return D.ok ? { ok: true, op: D.op, P: B } : D;
}
var E = s(z, A, B); E.junto = true; return E;
}
function v(z) {
if (!z || !z.tipo) return "Clique numa conexão da rede.";
if (/^(eletrica|ar|frigorigeno|bandeja)$/.test(i(z.sistema))) return "Vale para conexão hidrossanitária.";
return c() && d() && g() ? null : "O motor de conexões ainda não carregou.";
}
function w(z, A, B, C) { var D = v(B); return D ? { ok: false, motivo: D, itens: [] } : t(z, A, B, C || {}); }
function x(z, A, B, C, D) {
var E = v(B), F = i(C).split(":"), G = null, H = c(); if (E) return { ok: false, motivo: E };
if (F[0] === "tr" || F[0] === "auto") { G = d().trocar(z, A, B, F[0] === "auto" ? "auto" : F[1]); if (G.ok) { G.P = G.P || B; G.nome = F[0] === "auto" ? "a conexão automática" : (G.tipoDepois ? H.nomeConexao(G.tipoDepois, B.material) : (F[1] === "duplo45" ? "dois joelhos de 45°" : H.nomeConexao(F[1], B.material))); } }
else if (F[0] === "aby") { G = r(z, A, B, +F[1], D || {}); }
else if (F[0] === "ab") { G = e().abrir(z, B, +F[1], 0, D || {}); if (G.ok) G.P = B; }
else if (F[0] === "insp") { G = u(z, A, B); if (G.ok) G.nome = H.nomeConexao("te_inspecao", B.material); }
if (!G) return { ok: false, motivo: "Esta peça não serve neste ponto." };
if (!G.ok) return { ok: false, motivo: G.motivo };
return { ok: true, op: G.op, P: { x: G.P.x, y: G.P.y, z: G.P.z }, nome: q(G.nome) };
}
var y = { VERSAO: 1, opcoes: w, aplicar: x };
a.HidSubstituir = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
