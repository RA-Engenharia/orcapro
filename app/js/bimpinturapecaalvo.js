/*RA:5261b83bdc5f7374f95dfbefe80082d9:4119e95823625a7cbd2bafa1d7c249a8*/
(function (a) {
"use strict";
function b(t, u) {
if (a[t]) return a[t];
if (typeof require === "function") { try { return require(u); } catch (v) { } }
return null;
}
function c() { return b("BimPinturaPeca", "./bimpinturapeca.js"); }
function d() { return b("BimMetalAcab", "./metalacab.js"); }
function e(t) { return Array.isArray(t) ? t : []; }
function f(t) { t = String(t || ""); return t.charAt(0).toUpperCase() + t.slice(1); }
function g(t) { if (!t || (t.tipo !== "pintura" && t.tipo !== "duplex")) return ""; return c().codigo(t.ral ? "eletro" : "esmalte", t.ral || t.cor, t.brilho || "fosco"); }
function h(t) { var u = c().partesCod(t), v = u ? c().cores(u.acab).filter(function (w) { return w.id === u.cor; })[0] : null; return u ? { tipo: "pintura", ral: u.acab === "eletro" && v ? u.cor : "", cor: v ? v.cor : u.cor, sistema: null, brilho: u.brilho } : null; }
var i = /^(loucas|acessorio_tubo|dispositivo_eletrico|conexao_)/;
function j(t) { var u = c().acab((c().partesCod(t) || {}).acab); return !u ? "" : (u.classes.length > 1 ? "madeira e metal" : u.classes[0]); }
function k(t, u, v, w) {
var x = c(), y = t && t.estado; if (!x || !y || u == null) return null;
var z = e(y.familias).filter(function (H) { return H && String(H.id) === String(u); })[0], A, B, C, D, E, F, G;
if (!z) {
A = e(y.caixas).filter(function (H) { return H && String(H.id) === String(u); })[0];
if (!A || !d() || !d().ehPecaMetal(A)) return null;
if (w && !x.serve(w, "aço")) return { erro: x.rotulo(w).split(",")[0] + " é para madeira. No aço, use uma tinta de Metal." };
G = { material: "aço", cod: g(A.acab) };
return { peca: true, aco: true, id: A.id, nome: "Peça de aço", parte: "aço", partes: [G], cod: G.cod, texto: "" };
}
C = (t.def && t.def(z.famId)) || {}; if (i.test(C.categoria || "")) return { erro: (C.nome || "Esta peça") + " vem pronta de fábrica e não se pinta." };
B = t.avaliar(z); D = (z.inst && z.inst[x.PARAM]) || ""; E = B ? x.partes(B.solidos, D) : [];
F = x.deNome(v); v = F ? F.base : v;
G = E.filter(function (H) { return x.norm(H.material) === x.norm(v); })[0] || null;
if (w && (!G || !x.serve(w, G.material))) G = E.filter(function (H) { return x.serve(w, H.material); })[0] || null;
if (!G) {
if (!w) return null;
if (!E.length) return { erro: (C.nome || "Esta peça") + " não tem parte que se pinte: tecido, vidro, pedra e plástico ficam como são." };
return { erro: x.rotulo(w).split(",")[0] + " é para " + j(w) + (E.some(function (H) { return H.classe === "madeira" && !H.veio; }) && x.acab(x.partesCod(w).acab).veio ? " com veio; aqui a cor é chapada: use laca ou esmalte." : "; esta peça não tem essa parte.") };
}
return { peca: true, id: z.id, famId: z.famId, tipoId: z.tipoId, nome: C.nome || "Peça", parte: G.material, partes: E, cod: G.cod, texto: D, hospedada: !!z.host };
}
function l(t) { return t.aco ? "peça de aço" : t.parte + " de " + t.nome; }
function m(t, u) { var v = {}; v[c().PARAM] = u; return { op: "instancia", id: t, inst: v }; }
function n(t, u, v) {
var w = c(); if (!t || t.erro) return { erro: (t && t.erro) || "Aponte para um móvel, uma porta ou uma peça de aço." };
if (t.aco) return { op: { op: "metalAcabamento", ids: [String(t.id)], acab: u ? h(u) : null }, texto: (u ? w.rotulo(u) : "Pintura removida") + ": peça de aço" };
var x = w.mudar(t.texto, v || t.parte, u, t.partes.map(function (y) { return y.material; })); if (x === t.texto) return { erro: u ? "Esta parte já tem esta pintura." : "Esta parte não está pintada." };
return { op: m(t.id, x), texto: (u ? f(w.rotulo(u)) : "Pintura removida") + ": " + (v === w.TODAS ? t.nome + " inteira" : l(t)) };
}
function o(t) { var u = c(); return t && t.cod && !t.aco ? t.partes.filter(function (v) { return v.material !== t.parte && v.cod !== t.cod && u.serve(t.cod, v.material); }) : []; }
function p(t) { return n(t, t.cod, c().TODAS); }
function q(t, u) {
return !u || u.aco || u.erro ? [] : e(t.estado.familias).filter(function (v) { return v && v.famId === u.famId && v.tipoId === u.tipoId && String(v.id) !== String(u.id) && ((v.inst && v.inst[c().PARAM]) || "") !== u.texto; }).map(function (v) { return v.id; });
}
function r(t, u) {
var v = q(t, u); if (!v.length) return { erro: "As peças iguais já têm esta pintura." };
return { op: { op: "lote", id: "pintar-" + Date.now().toString(36), origem: "pintar-peca", pedido: "Copiar a pintura", ops: v.map(function (w) { return m(w, u.texto); }) }, texto: "Pintura copiada para " + (v.length === 1 ? "1 peça igual" : v.length + " peças iguais") };
}
var s = { alvo: k, op: n, opToda: p, opIguais: r, iguais: q, outras: o, rotulo: l, _p: { doAco: g, paraAco: h } };
if (typeof module !== "undefined" && module.exports) module.exports = s;
a.BimPinturaPecaAlvo = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
