/*RA:40e4290b4b7049f134ad2cab89862ace:cf64aaa73c2ffef54b45897fe70dc275*/
(function (a) {
"use strict";
function b(v, w) {
if (a[v]) return a[v];
if (typeof require === "function") { try { return require(w); } catch (x) {} }
return null;
}
function c(v) { return Array.isArray(v) ? v : []; }
function d(v) { return v == null ? "" : String(v); }
function e(v) { return typeof v === "number" && isFinite(v); }
function f(v, w) { var x = Number(v); return isFinite(x) ? x : w; }
function g(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }
function h(v) { return Math.round(v * 1e6) / 1e6; }
var i = ":";
function j(v) {
var w = {}; c(v).forEach(function (x) { if (x && x.id != null && e(Number(x.elevacao))) w[String(x.id)] = Number(x.elevacao); });
return w;
}
function k(v) {
return c(v).filter(function (w) { return w && w.id != null && e(Number(w.elevacao)); }).slice().sort(function (w, x) { return Number(w.elevacao) - Number(x.elevacao); }).map(function (w) { return String(w.id); });
}
function l(v) { return v ? (v.nivelBase != null && v.nivelBase !== "" ? String(v.nivelBase) : (v.nivelId != null && v.nivelId !== "" ? String(v.nivelId) : null)) : null; }
function m(v, w) {
if (!v || !e(w) || Math.abs(w) < 1e-12) return v;
if (e(v.cy)) v.cy = h(v.cy + w);
if (e(v.y)) v.y = h(v.y + w);
if (e(v.basePilar)) v.basePilar = h(v.basePilar + w);
if (e(v.topoViga)) v.topoViga = h(v.topoViga + w);
if (Array.isArray(v.planos)) {
if (e(v.base)) v.base = h(v.base + w);
if (e(v.cumeeira)) v.cumeeira = h(v.cumeeira + w);
v.planos.forEach(function (x) { if (e(x.cy)) x.cy = h(x.cy + w); });
}
if (v.escada && v.escada.par && e(v.escada.par.base)) v.escada.par.base = h(v.escada.par.base + w);
if (v.guarda) c(v.guarda.pts).forEach(function (x) { if (e(x.y)) x.y = h(x.y + w); });
return v;
}
function n(v, w, x) {
if (!v || (!w && !x)) return v;
var y = b("BimArq", "./bimarq.js");
if (Array.isArray(v.planos)) {
["x0", "x1"].forEach(function (z) { if (e(v[z])) v[z] = h(v[z] + w); });
["z0", "z1"].forEach(function (z) { if (e(v[z])) v[z] = h(v[z] + x); });
v.planos.forEach(function (z) { z.cx = h(f(z.cx, 0) + w); z.cz = h(f(z.cz, 0) + x); });
return v;
}
if (v.famId != null) { if (!v.host) { v.x = h(f(v.x, 0) + w); v.z = h(f(v.z, 0) + x); } return v; }
v.cx = h(f(v.cx, 0) + w); v.cz = h(f(v.cz, 0) + x);
if (y && y.transladar) y.transladar(v, w, x);
return v;
}
function o(v, w, x) {
var y = j(x);
if (w.nivelId != null && v.nivelId != null && y.hasOwnProperty(String(w.nivelId)) && y.hasOwnProperty(String(v.nivelId)))
return { dy: y[String(w.nivelId)] - y[String(v.nivelId)], alvo: String(w.nivelId), base: String(v.nivelId) };
return { dy: f(w.dy, 0), alvo: null, base: null };
}
function p(v, w, x, y, z) {
var A = g(v), B = o(w, x, y);
A.id = z;
delete A.marca;
delete A._grupo;
n(A, f(x.dx, 0), f(x.dz, 0));
m(A, B.dy);
if (B.alvo != null && l(A) != null) {
var C = k(y), D = C.indexOf(l(A)), E = C.indexOf(B.alvo), F = C.indexOf(B.base);
var G = D >= 0 && E >= 0 && F >= 0 ? C[D + (E - F)] : null;
if (G != null) { if (A.nivelBase != null) A.nivelBase = G; if (A.nivelId != null) A.nivelId = G; }
if (A.restricaoSuperior != null && A.restricaoSuperior !== "") {
var H = C.indexOf(String(A.restricaoSuperior)), I = H >= 0 && E >= 0 && F >= 0 ? C[H + (E - F)] : null;
if (I != null) A.restricaoSuperior = I;
else { if (!(e(A.alturaNaoConectada) && A.alturaNaoConectada >= 0.1)) A.alturaNaoConectada = f(A.altura, 2.8); A.restricaoSuperior = null; }
}
}
A._grupo = { id: w.id, inst: x.id, membro: String(v.id) };
return A;
}
function q(v, w) {
var x = String(w), y = [["caixas", "ordem"], ["fams", "ordemF"], ["cobs", "ordemC"]];
for (var z = 0; z < y.length; z++) { var A = v[y[z][0]] || {}; if (A[x]) return { mapa: y[z][0], ordem: y[z][1], el: A[x] }; }
return null;
}
function r(v) { return v.ext.grupos || (v.ext.grupos = { porId: {}, ordem: [] }); }
function s(v, w, x, y, z) {
var A = [], B = {};
w.membros.forEach(function (C) { if (!x.excluidos || !x.excluidos[C]) B[C] = x.id + i + C; });
w.membros.forEach(function (C) {
if (!B[C]) return;
var D = q(v, C); if (!D) return;
var E = B[C], F = p(D.el, w, x, y, E);
if (F.host && F.host.id != null) { if (!B[String(F.host.id)]) return; F.host.id = B[String(F.host.id)]; }
if (F.guarda && F.guarda.host && F.guarda.host.id != null && B[String(F.guarda.host.id)]) F.guarda.host.id = B[String(F.guarda.host.id)];
if (z === false) delete F._grupo;
v[D.mapa][E] = F;
if (v[D.ordem].indexOf(E) < 0) v[D.ordem].push(E);
A.push(E);
});
return A;
}
var t = {
SEP: i,
deslocarY: m, deslocarXZ: n,
opCriar: function (v, w, x, y) {
var z = {}, A = [], B = [];
c(v && v.caixas).concat(c(v && v.coberturas)).concat(c(v && v.familias)).forEach(function (G) { if (G && G.id != null) z[String(G.id)] = G; });
c(w).map(String).forEach(function (G) {
var H = z[G];
if (!H) { B.push(G); return; }
if (H._grupo && H._grupo.inst !== H._grupo.id) { B.push(G); return; }
if (A.indexOf(G) < 0) A.push(G);
});
c(v && v.familias).forEach(function (G) { if (G && G.host && A.indexOf(String(G.host.id)) >= 0 && A.indexOf(String(G.id)) < 0) A.push(String(G.id)); });
if (!A.length) return { ok: false, motivo: "Selecione peças criadas no OrçaPRO (parede, laje, pilar, viga, escada, guarda-corpo, cobertura ou família)." };
if (!d(x).trim()) return { ok: false, motivo: "O grupo precisa de nome." };
var C = {}; c(v && v.grupos).forEach(function (G) { C[G.id] = 1; });
var D = y || (function () { var G = 1; while (C["G" + G]) G++; return "G" + G; })();
var E = null;
A.some(function (G) { var H = z[G]; E = l(H); return E != null; });
var F = { op: "grupo", acao: "criar", id: D, nome: d(x).trim().slice(0, 80), membros: A };
if (E != null) F.nivelId = E;
return { ok: true, op: F, ids: A, fora: B };
},
opColarNiveis: function (v, w, x, y) {
var z = c(v && v.grupos).filter(function (E) { return E.id === w; })[0];
if (!z) return { ok: false, motivo: "Grupo não encontrado: " + w + "." };
if (z.nivelId == null) return { ok: false, motivo: "O grupo \"" + z.nome + "\" não está preso a nível: cole com Copiar/Mover, ou prenda as peças a um nível antes." };
var A = {}; c(z.instancias).forEach(function (E) { A[E.id] = 1; });
var B = 2, C = [];
c(x).map(String).forEach(function (E) {
if (E === String(z.nivelId)) return;
while (A[z.id + "." + B]) B++;
var F = z.id + "." + B; A[F] = 1;
C.push({ op: "grupo", acao: "colar", id: z.id, inst: F, nivelId: E, dx: 0, dz: 0 });
});
if (!C.length) return { ok: false, motivo: "Escolha pelo menos um nível diferente do nível do grupo." };
var D = C.length === 1 ? C[0] : { op: "lote", id: typeof y === "function" ? String(y()) : "colar-" + z.id + "-" + C.length, origem: "colar-niveis", ops: C };
return { ok: true, op: D, instancias: C.map(function (E) { return E.inst; }) };
},
opDesagrupar: function (v, w) {
var x = t.deQuem(v, w);
if (!x) return { ok: false, motivo: "A peça não é de grupo." };
if (x.inst !== x.grupo) return { ok: true, op: { op: "grupo", acao: "desagrupar", id: x.grupo, inst: x.inst } };
return { ok: true, op: { op: "grupo", acao: "desagrupar", id: x.grupo } };
},
deQuem: function (v, w) {
var x = String(w), y = c(v && v.caixas).concat(c(v && v.coberturas)).concat(c(v && v.familias));
for (var z = 0; z < y.length; z++) if (y[z] && String(y[z].id) === x && y[z]._grupo) return { grupo: y[z]._grupo.id, inst: y[z]._grupo.inst, membro: y[z]._grupo.membro };
return null;
},
redirecionar: function (v, w) {
if (!v || !w) return v;
function x(H) { var I = t.deQuem(w, H); return I && I.inst !== I.grupo ? I : null; }
if (v.op === "lote" && Array.isArray(v.ops)) { var y = g(v); y.ops = y.ops.map(function (H) { return t.redirecionar(H, w); }); return y; }
if (v.op === "ajustarTipo" && Array.isArray(v.ids)) {
var z = g(v); z.ids = v.ids.map(function (H) { var I = x(H); return I ? I.membro : H; }).filter(function (H, I, J) { return J.indexOf(H) === I; }); return z;
}
if (v.id == null) return v;
var A = x(v.id); if (!A) return v;
if (v.op === "apagar") return { op: "grupo", acao: "apagarInst", id: A.grupo, inst: A.inst };
if (v.op === "mover" && e(v.cx) && e(v.cz)) {
var B = c(w.grupos).filter(function (H) { return H.id === A.grupo; })[0], C = B && c(B.instancias).filter(function (H) { return H.id === A.inst; })[0];
var D = c(w.caixas).concat(c(w.familias)).filter(function (H) { return String(H.id) === String(v.id); })[0];
if (!C || !D) return v;
var E = e(D.cx) ? D.cx : f(D.x, 0), F = e(D.cz) ? D.cz : f(D.z, 0);
return { op: "grupo", acao: "moverInst", id: A.grupo, inst: A.inst, dx: h(f(C.dx, 0) + v.cx - E), dz: h(f(C.dz, 0) + v.cz - F) };
}
var G = g(v); G.id = A.membro; return G;
},
_aplicar: function (v, w) {
if (v && (v.op === "mover" || v.op === "apagar") && typeof v.id === "string" && v.id.indexOf(i) > 0 && w.ext.grupos) {
var x = v.id.slice(0, v.id.indexOf(i)), y = v.id.slice(v.id.indexOf(i) + 1), z = w.ext.grupos, A = null;
z.ordem.forEach(function (P) { if (z.porId[P].inst[x]) A = z.porId[P]; });
if (!A || A.membros.indexOf(y) < 0) return false;
if (v.op === "apagar") { delete A.inst[x]; A.ordemInst = A.ordemInst.filter(function (P) { return P !== x; }); return true; }
var B = q(w, y); if (!B || !e(v.cx) || !e(v.cz)) return false;
var C = B.el, D = Array.isArray(C.planos) ? (f(C.x0, 0) + f(C.x1, 0)) / 2 : (C.famId != null ? f(C.x, 0) : f(C.cx, 0)),
E = Array.isArray(C.planos) ? (f(C.z0, 0) + f(C.z1, 0)) / 2 : (C.famId != null ? f(C.z, 0) : f(C.cz, 0));
if (C.famId != null && C.host) return false;
A.inst[x].dx = h(v.cx - D); A.inst[x].dz = h(v.cz - E);
return true;
}
if (!v || v.op !== "grupo") return false;
var F = b("BimEdit", "./bimedit.js");
if (F && F.opP10Valida && !F.opP10Valida(v)) return false;
var G = r(w), H = String(v.id), I = G.porId[H];
if (v.acao === "criar") {
var J = c(v.membros).map(String).filter(function (P, Q, R) { return R.indexOf(P) === Q && !!q(w, P); });
if (!J.length) return false;
G.porId[H] = { id: H, nome: d(v.nome).trim().slice(0, 80), membros: J, nivelId: v.nivelId != null ? String(v.nivelId) : null, inst: {}, ordemInst: [] };
if (G.ordem.indexOf(H) < 0) G.ordem.push(H);
return true;
}
if (!I) return false;
if (v.acao === "colar") {
var K = String(v.inst);
if (K === H) return false;
I.inst[K] = { id: K, dx: f(v.dx, 0), dz: f(v.dz, 0), dy: f(v.dy, 0), nivelId: v.nivelId != null ? String(v.nivelId) : null, excluidos: {} };
if (I.ordemInst.indexOf(K) < 0) I.ordemInst.push(K);
return true;
}
if (v.acao === "editar") {
if (v.nome != null) I.nome = d(v.nome).trim().slice(0, 80) || I.nome;
if (v.membros != null) { var L = c(v.membros).map(String).filter(function (P, Q, R) { return R.indexOf(P) === Q && !!q(w, P); }); if (!L.length) return false; I.membros = L; }
return true;
}
if (v.acao === "moverInst") { var M = I.inst[String(v.inst)]; if (!M) return false; M.dx = f(v.dx, 0); M.dz = f(v.dz, 0); return true; }
if (v.acao === "apagarInst") { if (!I.inst[String(v.inst)]) return false; delete I.inst[String(v.inst)]; I.ordemInst = I.ordemInst.filter(function (P) { return P !== String(v.inst); }); return true; }
if (v.acao === "apagar") { delete G.porId[H]; G.ordem = G.ordem.filter(function (P) { return P !== H; }); return true; }
if (v.acao === "desagrupar") {
var N = w.niveis || null;
var O = v.inst != null ? [String(v.inst)] : I.ordemInst.slice();
if (v.inst != null && !I.inst[String(v.inst)]) return false;
O.forEach(function (P) { s(w, I, I.inst[P], N, false); delete I.inst[P]; });
I.ordemInst = I.ordemInst.filter(function (P) { return O.indexOf(P) < 0; });
if (v.inst == null) { delete G.porId[H]; G.ordem = G.ordem.filter(function (P) { return P !== H; }); }
return true;
}
return false;
},
_antesNiveis: function (v, w) {
var x = v.ext.grupos; if (!x) return;
x.ordem.forEach(function (y) {
var z = x.porId[y];
z.membros = z.membros.filter(function (A) { return !!q(v, A); });
z.membros.forEach(function (A) { var B = q(v, A); if (B) B.el._grupo = { id: y, inst: y, membro: A }; });
z.ordemInst.forEach(function (A) { z.inst[A].ids = s(v, z, z.inst[A], w, true); });
});
},
_fim: function (v, w) {
var x = v.ext.grupos; if (!x) return;
w.grupos = x.ordem.map(function (y) {
var z = x.porId[y];
return { id: y, nome: z.nome, membros: z.membros.slice(), nivelId: z.nivelId,
instancias: z.ordemInst.map(function (A) { var B = z.inst[A]; return { id: A, nivelId: B.nivelId, dx: B.dx, dz: B.dz, dy: B.dy, ids: c(B.ids).slice() }; }) };
});
w.gruposAvisos = [];
w.grupos.forEach(function (y) { if (!y.membros.length) w.gruposAvisos.push("Grupo \"" + y.nome + "\" ficou sem peças (todas apagadas): use Limpar não utilizados."); });
if (!w.gruposAvisos.length) delete w.gruposAvisos;
}
};
var u = b("BimEdit", "./bimedit.js");
if (u && u.estender) u.estender({
nome: "P10-grupos",
aplicar: function (v, w) {
return t._aplicar(v, w);
},
antesNiveis: function (v, w) { t._antesNiveis(v, w); },
fim: function (v, w) { t._fim(v, w); },
valida: function (v) { if (!v || v.op !== "grupo") return undefined; var w = b("BimEdit", "./bimedit.js"); return w && w.opP10Valida ? w.opP10Valida(v) : true; }
});
a.BimGrupos = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
