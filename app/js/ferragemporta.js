/*RA:3cbeff458e7d3b41ee706ad6081a9469:dceb53ec70ef607deb2b86c45f9e7632*/
(function (a) {
"use strict";
var b = "Simples", c = ["Externa (cilindro)", "Interna (chave)", "Banheiro (tranqueta)"], d = ["ext", "int", "wc"];
var e = {
"La Fonte 515, roseta redonda": { fam: "ra-fer-macaneta-515", uso: 1 },
"La Fonte 515, espelho": { fam: "ra-fer-macaneta-515", tipo: "eext" },
"La Fonte 451, roseta quadrada": { fam: "ra-fer-macaneta-451", uso: 1 },
"Intelbras FR 320 (senha e cartão)": { fam: "ra-fer-eletronica-intelbras-fr320", ele: 1 },
"Papaiz SL125 (senha)": { fam: "ra-fer-eletronica-papaiz-sl125", ele: 1, com: "ra-fer-macaneta-451", sobe: 0.22 },
"Yale YRD 256 (senha)": { fam: "ra-fer-eletronica-yale-yrd256", ele: 1, com: "ra-fer-macaneta-515", sobe: 0.22 },
"Pado FDE-101 (senha e digital)": { fam: "ra-fer-eletronica-pado-fde101", ele: 1, com: "ra-fer-macaneta-451", sobe: 0.25 }
};
var f = [b].concat(Object.keys(e));
function g(u, v) { if (a[u]) return a[u]; if (typeof require === "function") { try { return require(v); } catch (w) { return null; } } return null; }
function h(u) { return u === true || u === 1 || u === "1" || /^(sim|true)$/i.test(String(u)); }
function i(u) { return Math.round(u * 1e5) / 1e5; }
function j() {
return [
{ nome: "Ferragem", tipoDado: "texto", escopo: "instancia", valor: b, opcoes: f.slice(), grupo: "Ferragem", descricao: "Maçaneta ou fechadura eletrônica desta porta" },
{ nome: "Uso_fechadura", tipoDado: "texto", escopo: "instancia", valor: c[0], opcoes: c.slice(), grupo: "Ferragem", descricao: "Nas maçanetas: cilindro, chave simples ou tranqueta de banheiro" },
{ nome: "Acabamento_ferragem", tipoDado: "material", escopo: "instancia", valor: "Metal cromado", grupo: "Ferragem", descricao: "Cor da maçaneta e das dobradiças" },
{ nome: "Teclado_aceso", tipoDado: "simnao", escopo: "instancia", valor: true, grupo: "Ferragem", descricao: "Números e luzes da fechadura eletrônica acesos" },
{ nome: "Teclado_outro_lado", tipoDado: "simnao", escopo: "instancia", valor: false, grupo: "Ferragem", descricao: "O teclado fica do lado contrário ao que a porta abre; ligue para inverter" },
{ nome: "Olho_magico", tipoDado: "simnao", escopo: "instancia", valor: false, grupo: "Ferragem", descricao: "Olho mágico no meio da folha, a 1,50 m" }
];
}
var k = {}, l = 0;
function m(u, v, w) {
var x = g("Familia", "./familia.js"), y = g("FamiliasFerragem", "./familiasferragem.js"), z = y && y.obter(u); if (!x || !z) return null;
var A = x.avaliar(z, v || z.tipos[0].id, w); return A && A.ok !== false && A.solidos && A.solidos.length ? A : null;
}
function n(u, v, w, x) {
var y = {}, z = [];
u.forEach(function (A) {
if (A.forma !== "malha" || !A.f || !A.f.length) return;
var B = x(A), C = /^metal cromado( acetinado)?$/i.test(A.material) ? "Inox acetinado" : A.material; if (!B) return; var D = B.id + "|" + C;
if (!y[D]) { y[D] = { id: B.id + "_" + z.length, nome: B.nome, parte: B.parte, material: C, niv: [{ v: [], f: [] }, { v: [], f: [] }, { v: [], f: [] }] }; z.push(D); }
[A, (A.lod || [])[0], (A.lod || [])[1]].forEach(function (E, F) {
if (!E || !E.v) E = F === 2 && (A.lod || [])[0] && A.lod[0].v ? A.lod[0] : A;
var G = y[D].niv[F], H = G.v.length / 3, I, J = E.v, K = E.f;
for (I = 0; I < J.length; I += 3) { var L = v(J[I] + (A.x || 0), J[I + 1] + (A.y || 0), J[I + 2] + (A.z || 0)); G.v.push(i(L[0]), i(L[1]), i(L[2])); }
for (I = 0; I < K.length; I += 3) { if (w) G.f.push(H + K[I], H + K[I + 2], H + K[I + 1]); else G.f.push(H + K[I], H + K[I + 1], H + K[I + 2]); }
});
});
return z.map(function (A) {
var B = y[A], C = { id: B.id, nome: B.nome, forma: "malha", origemForma: "receita", suave: true, x: 0, y: 0, z: 0, v: B.niv[0].v, f: B.niv[0].f, material: B.material, cor: "", ferragem: true, lod: [B.niv[1], B.niv[2]] };
if (B.parte) C.parte = B.parte; return C;
});
}
function o(u, v) { if (k[u]) return k[u]; if (l > 120) { k = {}; l = 0; } l++; return (k[u] = v()); }
function p(u) {
var v = JSON.stringify(u), w = o(v, function () {
var x = /eletronica/.test(u.id), y = u.lado * u.fora, z = { Altura_instalacao: u.y, Espessura_porta: u.esp };
if (x) { z.Lado = y; z.Aceso = !!u.aceso; } else z.Acabamento_material = u.acab;
var A = m(u.id, u.tipo, z); if (!A) return [];
var B = +A.valores.Backset || 0.055, C = x ? 1 : y, D = u.fora * C, E = u.fora;
return n(A.solidos, function (F, G, H) { return [D * F - u.lado * B, G, E * H]; }, D * E < 0, function (F) {
if (/^(caixa|tub|pivo)$/.test(F.id)) return null;
if (u.passiva && /^(cilindro|plug|sulco|chave|trinco|lingueta|testa|pt|contratesta|tq|fe|ros_c)/.test(F.id)) return null;
if (F.id === "contratesta") return { id: "fk_b", nome: "Contratesta", parte: "" };
return /^(al[ab]|alav|col)/.test(F.id) ? { id: u.pre + "ma", nome: "Maçaneta", parte: u.parte } : { id: u.pre + "fk", nome: x ? "Fechadura eletrônica" : "Fechadura", parte: u.parte };
});
});
return w.map(function (x) { var y = {}, z; for (z in x) y[z] = x[z]; y.id = x.id.indexOf(u.pre + "ma") === 0 ? "ma" + x.id : x.id; y.x = u.x; y.z = u.zc; return y; });
}
function q(u, v, w, x, y) {
var z = o("dob|" + w + "|" + u.s + "|" + u.m1, function () {
var A = m("ra-fer-dobradica", "1500-35x3", { Altura_instalacao: 0, Acabamento_material: w, Aberto: false, Com_parafusos: true }); if (!A) return [];
function B(F) { return function (G, H, I) { if (F) { G = -G; I = -I; } return [-u.m1 * I, H, -u.s * G]; }; }
var C = u.s * u.m1 > 0, D = /^(fen_|esc_|marca|anel|bola)/;
function E(F) { return n(A.solidos.filter(function (G) { return !D.test(G.id) && (A.partesMoveis[0].solidos.indexOf(G.id) >= 0) === (F === "b"); }), B(F === "b"), C, function () { return { id: "dob" + F, nome: "Dobradiça", parte: F === "b" ? "P" : "" }; }); }
return E("a").concat(E("b"));
});
return z.map(function (A) { var B = {}, C; for (C in A) B[C] = A[C]; B.id = "fd" + y + A.id; if (A.parte) B.parte = x; else delete B.parte; B.x = u.x; B.y = v; B.z = u.z; return B; });
}
function r(u, v, w, x, y) {
var z = 1e9, A = -1e9; y.forEach(function (C) { if (C.parte !== x || !/^f/.test(C.id)) return; for (var D = 1; D < C.v.length; D += 3) { z = Math.min(z, C.v[D]); A = Math.max(A, C.v[D]); } }); if (!(A > 1)) return [];
var B = o("fecho|" + w + "|" + v, function () {
var C = m("ra-fer-fecho-400", "20", { Altura_instalacao: 0, Acabamento_material: w }); if (!C) return [];
function D(E) { return n(C.solidos.filter(function (F) { return !/^(calha_f|marca|haste|guia)/.test(F.id); }), function (F, G, H) { return [v * (H + 0.0004), E * G, -v * E * F]; }, false, function () { return { id: E > 0 ? "fcb" : "fct", nome: "Fecho da folha fixa", parte: "P" }; }); }
return D(1).concat(D(-1));
});
return B.map(function (C) { var D = {}, E; for (E in C) D[E] = C[E]; D.parte = x; D.x = u.borda; D.y = /^fcb/.test(C.id) ? i(z + 0.1) : i(A - 0.1); D.z = (u.zA + u.zB) / 2; return D; });
}
function s(u, v) {
var w = (v && v.valores) || {}, x = e[String(w.Ferragem || "")], y = h(w.Olho_magico); if (!x && !y) return u;
var z = String(w.Acabamento_ferragem || "Metal cromado").toLowerCase(), A = [], B = [], C = [], D = (v.partesMoveis || []);
u.forEach(function (P) { if (x && P.pega) { B.push(P); return; } if (x && P.dobras) { C = C.concat(P.dobras); return; } A.push(P); });
if (x && !B.length) return u;
var E = Math.max(0, c.indexOf(String(w.Uso_fechadura || c[0]))), F = h(w.Teclado_outro_lado) ? -1 : 1, G = 1;
B.forEach(function (P, Q) {
var R = P.pega, S = Math.abs(R.zA - R.zB), T = (R.zB > R.zA ? 1 : -1) * F; G = T;
var U = B.length > 1 && Q === 0, V = -R.dir, W = { x: R.borda, lado: V, fora: T, zc: (R.zA + R.zB) / 2, esp: S, y: R.y, acab: z, aceso: w.Teclado_aceso == null || h(w.Teclado_aceso), parte: P.parte, pre: "k" + Q, passiva: U };
function X(_, $, aa, ba) { var ca = {}, da; for (da in W) ca[da] = W[da]; ca.id = _; ca.tipo = $; ca.y = i(aa); ca.pre = ba; var ea = p(ca); A = A.concat(ea); return ea.length; }
var Y, Z = x.tipo || (x.uso ? d[E] : "");
if (!x.ele) Y = X(x.fam, Z, R.y, W.pre);
else if (U) Y = X(x.com || "ra-fer-macaneta-451", "int", R.y, W.pre);
else { Y = X(x.fam, "", R.y + (x.sobe || 0), W.pre); if (Y && x.com) X(x.com, "int", R.y, W.pre + "m"); }
if (Y && U) A = A.concat(r(R, V, z, P.parte, u));
if (!Y) A.push(P);
});
C.forEach(function (P, Q) {
var R = "", S = 1e9; D.forEach(function (T) { if (!T.eixoPonto) return; var U = Math.abs(T.eixoPonto[0] - P.x) + Math.abs(T.eixoPonto[2] - P.z); if (U < S) { S = U; R = T.id; } });
P.ys.forEach(function (T, U) { A = A.concat(q(P, T, z, R, Q + "" + U)); });
});
if (y) {
var H = u.filter(function (P) { return /^(fo|fe|fd)$/.test(P.id) && P.parte; }).pop();
if (H) {
var I = 1e9, J = -1e9, K = 1e9, L = -1e9, M; for (M = 0; M < H.v.length; M += 3) { I = Math.min(I, H.v[M]); J = Math.max(J, H.v[M]); K = Math.min(K, H.v[M + 2]); L = Math.max(L, H.v[M + 2]); }
if (!B.length) { var N = u.filter(function (P) { return P.pega; })[0]; if (N) G = (N.pega.zB > N.pega.zA ? 1 : -1) * F; }
var O = m("ra-fer-olho-magico", "3555", { Altura_instalacao: 1.5, Espessura_porta: i(L - K), Acabamento_material: z });
if (O) A = A.concat(n(O.solidos, function (P, Q, R) { return [G * P + (I + J) / 2, Q, G * R + (K + L) / 2]; }, false, function () { return { id: "olho", nome: "Olho mágico", parte: H.parte }; }));
}
}
return A;
}
var t = { SIMPLES: b, OPCOES: f, USOS: c, MODELOS: e, parametros: j, trocar: s };
a.FerragemPorta = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
