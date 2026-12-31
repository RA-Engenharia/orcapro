/*RA:bff7a04b32197cb5aa8654081ece0d0f:c96ab0f8b025019fcace6705aa54dba8*/
(function (a) {
"use strict";
var b = "luminaria-troca", c = null, d = "esta";
var e = [["esta", "Só esta"], ["ambiente", "As iguais do ambiente"], ["projeto", "Todas as iguais do projeto"]];
function f(u, v) { if (a[u]) return a[u]; if (typeof require === "function") { try { return require(v); } catch (w) {} } return null; }
function g() { return f("EleSimbolos", "./elesimbolos.js"); }
function h(u) { return Array.isArray(u) ? u : []; }
function i(u) { return u == null ? "" : String(u); }
function j(u, v) { return h(u && u.familias).filter(function (w) { return w && i(w.id) === i(v); })[0] || null; }
function k(u, v) { try { return u.deps && u.deps.familia ? u.deps.familia(v) : null; } catch (w) { return null; } }
function l(u, v) { var w = k(u, v); return g().tipoDe(v, w && w.mep && w.mep.peca) === "luminaria"; }
function m(u, v) {
var w = g(), x = [];
var y = u.catalogos && u.catalogos.familiasDaCategoria ? u.catalogos.familiasDaCategoria("luminaria") : [];
h(y).forEach(function (z) {
if (!z || !l(u, z.id) || !w.mesmaMontagem(v, z.id)) return;
h(z.tipos).forEach(function (A) {
if (A.legado) return;
x.push({ id: b + ":" + z.id + ":" + A.id, famId: i(z.id), tipoId: i(A.id), nome: i(A.nome), familia: i(z.nome || z.id), grupo: i(z.nome || z.id), foto: "luminaria" });
});
});
return x;
}
function n(u, v, w, x) {
var y = h(w).map(function (E) { return j(u, E); }).filter(Boolean), z = {}, A;
y.forEach(function (E) { z[i(E.id)] = 1; });
if (x !== "ambiente" && x !== "projeto") return Object.keys(z);
var B = {};
if (x === "ambiente") {
var C = f("EleAuto", "./eleauto.js"), D = null;
try { D = C.leitura(u, v); } catch (E) { D = null; }
h(D && D.pontos).forEach(function (E) { var F = j(u, E.id); B[i(E.id)] = i((F && F.inst && F.inst.Ambiente_ligacao) || E.amb); });
}
A = h(u && u.familias);
y.forEach(function (E) {
A.forEach(function (F) {
if (!F || i(F.famId) !== i(E.famId) || i(F.tipoId) !== i(E.tipoId)) return;
if (x === "ambiente" && (!B[i(E.id)] || B[i(F.id)] !== B[i(E.id)])) return;
z[i(F.id)] = 1;
});
});
return Object.keys(z);
}
function o(u, v, w, x) {
var y = a.BimPropsUI; if (!y || !w) return { ok: false, erro: "Modelo não encontrado." };
var z = function (C, D, E) { return a.BIM && a.BIM.familiaAvaliar ? a.BIM.familiaAvaliar(C, D, E) : null; };
var A = n(u.estado, z, v, x);
var B = y.opsTrocarTipo(u, A, "luminaria", { id: w.famId + "|" + w.tipoId, nome: w.nome, origem: "familia", famId: w.famId, tipoFam: w.tipoId });
if (!B.ok) return B;
if (!y.despachar(B.ops, "Trocar luminária")) return { ok: false, erro: "O editor recusou a troca." };
return { ok: true, ops: B.ops, n: B.ops.length };
}
function p(u) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(u); } catch (v) {} }
function q() {
var u = a.BimInstTipos; if (!u || !u.registrarCategoria) return false;
u.registrarCategoria(b, {
rotulo: "Trocar luminária",
galeria: { grupo: function (v) { return v.grupo; }, modelos: null, dica: "Clique na foto do modelo." },
catalogo: function () { return c ? m(c.ctx, c.famId) : []; },
contexto: function (v) { return v; }, aplicar: function () { return false; }, esquecer: function () {}
});
return true;
}
function r(u, v, w) {
var x = a.BimInstTipos, y = j(v.estado, h(w)[0]); if (!x || !x.abrirLista || !y || !q()) return false;
c = { ctx: v, famId: i(y.famId) };
x.abrirLista(u, { cat: b, atual: x.tipo(b + ":" + y.famId + ":" + i(y.tipoId)), alvo: {}, escolher: function (z) {
var A = o(v, w, z, d);
if (!A.ok) p(A.erro); else p("Luminária trocada: " + z.familia + " — " + z.nome + (A.n > 1 ? " (" + A.n + " pontos)" : "") + ". Ctrl+Z desfaz.");
} });
return true;
}
function s(u, v, w) {
var x = h(w && w.ids), y = j(v.estado, x[0]);
if (!y || !x.every(function (C) { var D = j(v.estado, C); return D && l(v, D.famId) && g().ehParede(D.famId) === g().ehParede(y.famId); })) return null;
var z = u.createElement("div"); z.className = "rv-tipo-linha bp1-trocaluz"; z.setAttribute("data-bp1", "troca-luz");
z.style.flexDirection = "column"; z.style.alignItems = "stretch"; z.style.gap = "6px";
var A = u.createElement("select"); A.className = "bp1-filtro"; A.setAttribute("aria-label", "Onde aplicar a troca da luminária"); A.setAttribute("data-bp1-foco", "troca-luz-onde");
e.forEach(function (C) { var D = u.createElement("option"); D.value = C[0]; D.textContent = C[1]; A.appendChild(D); });
A.value = d; A.onchange = function () { d = A.value; };
var B = u.createElement("button"); B.type = "button"; B.className = "bp1-tipo"; B.textContent = "Trocar luminária";
B.setAttribute("data-bp1", "troca-luz-abrir"); B.setAttribute("data-bp1-foco", "troca-luz"); B.setAttribute("aria-haspopup", "listbox");
B.onclick = function () { r(B, v, x); };
z.appendChild(B); z.appendChild(A);
return z;
}
var t = { CAT: b, ESCOPOS: e, catalogo: m, alvos: n, trocar: o, abrir: r, bloco: s, definirEscopo: function (u) { d = u; } };
a.EleTrocaLuz = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
