/*RA:960a3244e0930df594877c8763b78126:8e960b4c34031a3921d946dee63eb5a5*/
(function (a) {
"use strict";
function b(l) { return Array.isArray(l) ? l : []; }
function c(l, m) { if (a[l]) return a[l]; if (typeof require === "function") { try { return require(m); } catch (n) { return null; } } return null; }
var d = ["amb", "kit", "rede", "bar", "aq", "predio", "lig"], e = { agua_fria: 1, agua_quente: 1, esgoto: 1, ventilacao: 1 };
function f(l) { return d.some(function (m) { return l[m] != null; }); }
function g(l) { return String(l).replace(/^edit:/, ""); }
function h(l) {
var m = {}, n = {};
(function p(q, r) {
b(q).forEach(function (s) {
if (!s) return;
if (s.op === "lote") { p(s.ops, r || /^hid/.test(String(s.origem || ""))); return; }
if (s.op === "acessorio" && s.novoId != null) n[String(s.novoId)] = String(s.trecho);
if (s.id == null || s.op === "apagar" || s.op === "desanotar" || s.op === "mover" || s.op === "instAlterar") return;
m[String(s.id)] = f(s) || r ? 1 : 0;
});
})(l, false);
function o(p) { var q = 0; p = String(p); while (m[p] == null && n[p] != null && q++ < 20) p = n[p]; return m[p] === 1; }
return { auto: o, marcas: m };
}
function i(l, m) { var n = {}, o = c("HidBarrilete", "./hidbarrilete.js"); try { b(o && o.caixas(l, m)).forEach(function (p) { n[String(p.id)] = 1; }); } catch (p) { n.erro = 1; } return n; }
function j(l) {
l = l || {};
var m = l.estado || {}, n = m.instalacoes || {}, o = c("HidKit", "./hidkit.js"), p = c("BimEdit", "./bimedit.js"), q = h(l.ops), r = [], s = [];
var t = null; if (b(l.uids).length) { t = {}; l.uids.forEach(function (N) { t[g(N)] = 1; }); }
var u = b(l.ambientes).length ? {} : null; b(l.ambientes).forEach(function (N) { u[g(N)] = 1; });
var v = {}; b(l.aparelhos).forEach(function (N) { v[g(N)] = 1; });
function w(N) { var O = null; try { O = o && o._int.ambienteDe(m, N); } catch (P) { O = null; } return !!(O && u[String(O.id)]); }
function x(N) {
var O = N.p1.x - N.p2.x, P = N.p1.z - N.p2.z, Q = Math.abs(N.p1.y - N.p2.y);
if (Q > 1.5 && Math.sqrt(O * O + P * P) < 0.05) return false;
return w({ x: (N.p1.x + N.p2.x) / 2, y: (N.p1.y + N.p2.y) / 2, z: (N.p1.z + N.p2.z) / 2 });
}
function y(N) { return !!e[N.sistema] || q.auto(N.id); }
function z(N, O) {
var P = String(N.id); if (!y(N)) return false;
if (t) { if (!t[P]) return false; } else if (u) { if (!(O ? x(N) : w(N))) return false; }
return !(l.manterAMao && !q.auto(P));
}
var A = {}, B = 0;
b(n.trechos).forEach(function (N) { if (N && N.p1 && N.p2 && z(N, true)) A[String(N.id)] = N; });
var C = {}, D = 0; (function N(O) { b(O).forEach(function (P) { if (!P) return; if (P.op === "lote") N(P.ops); else if (P.op === "acessorio") C[String(P.id)] = D++; }); })(l.ops);
var E = b(n.acessorios).filter(function (N) { return N && ((t && t[String(N.id)]) || (N.trecho != null && A[String(N.trecho)])); });
E.sort(function (N, O) { return (C[String(O.id)] || 0) - (C[String(N.id)] || 0); }).forEach(function (N) { r.push({ op: "apagar", id: String(N.id) }); });
var F = E.length && p ? p.aplicar(b(l.ops).concat([{ op: "lote", id: "previa", ops: r.slice() }])) : m, G = 0;
b(F.instalacoes && F.instalacoes.trechos).forEach(function (N) {
if (!N || !(A[String(N.id)] || (!t && z(N, true)))) return;
var O = Math.sqrt(Math.pow(N.p1.x - N.p2.x, 2) + Math.pow(N.p1.y - N.p2.y, 2) + Math.pow(N.p1.z - N.p2.z, 2));
r.push({ op: "apagar", id: String(N.id) }); G++; B += O; if (!q.auto(N.id)) s.push(String(N.id));
});
var H = 0, I = /^(caixa_|ralo_|reservatorio|espera)/;
b(n.pecas).forEach(function (N) {
if (!N || !z(N, false)) return; if (!q.auto(N.id) && I.test(String(N.peca))) return;
r.push({ op: "apagar", id: String(N.id) }); H++;
});
var J = i(m, l.avaliarFam);
b(m.familias).forEach(function (N) {
var O = String(N.id); if (q.marcas[O] !== 1 || J[O] || J.erro || !/^hid-(caixa-(sifonada|gordura|inspecao)|ralo)/.test(String(N.famId))) return;
if (t ? !t[O] : u ? !w(N) : false) return;
r.push({ op: "apagar", id: O }); H++;
});
var K = c("HidMistFam", "./hidmistfam.js"), L = {}; (function N(O) { b(O).forEach(function (P) { if (!P) return; if (P.op === "lote") N(P.ops); else if (P.op === "trecho" && P.mist != null) L[String(P.id)] = String(P.mist); }); })(l.ops);
b(m.familias).forEach(function (N) {
var O = String(N.id), P = N.inst && N.inst.Ponto; if (!K || !K.ehMisturador(N.famId) || q.marcas[O] !== 1 || !P) return;
var Q = b(n.trechos).filter(function (R) { return L[String(R.id)] === String(P); }); if (Q.length ? !Q.every(function (R) { return A[String(R.id)]; }) : !!(t || u)) return;
r.push({ op: "apagar", id: O, mist: String(P) }); H++; if (b(m.familias).some(function (R) { return String(R.id) === String(P); })) r.push({ op: "instancia", id: String(P), inst: { Misturador_externo: false }, mist: String(P) });
});
var M = 0; if (!u) b(m.hidRedes).forEach(function (N) { var O = String(N.id); if (/^rede-auto/.test(O) && (!t || t[O])) { r.push({ op: "apagar", id: O }); M++; } });
return { ops: r, vazio: !r.length, resumo: { tubos: G, metros: Math.round(B * 100) / 100, acessorios: E.length, pecas: H, linhas: M, aMao: s } };
}
var k = { limpar: j, origem: h };
if (typeof module !== "undefined" && module.exports) module.exports = k;
a.HidLimpar = k;
})(typeof window !== "undefined" ? window : globalThis);
