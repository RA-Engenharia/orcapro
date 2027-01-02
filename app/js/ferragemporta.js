/*RA:4327b9f6fe0d6fba523f5436e2b60112:77c544f33a637ebae5d1604ef6156c31*/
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
function g(v, w) { if (a[v]) return a[v]; if (typeof require === "function") { try { return require(w); } catch (x) { return null; } } return null; }
function h(v) { return v === true || v === 1 || v === "1" || /^(sim|true)$/i.test(String(v)); }
function i(v) { return Math.round(v * 1e5) / 1e5; }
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
function m(v, w, x) {
var y = g("Familia", "./familia.js"), z = g("FamiliasFerragem", "./familiasferragem.js"), A = z && z.obter(v); if (!y || !A) return null;
if (x && x.Acabamento_material != null) { var B = {}, C; for (C in x) if (C !== "Acabamento_material") B[C] = x[C]; B.$tipo = { Acabamento_material: x.Acabamento_material }; x = B; }
var D = y.avaliar(A, w || A.tipos[0].id, x); return D && D.ok !== false && D.solidos && D.solidos.length ? D : null;
}
function n(v, w, x, y) {
var z = {}, A = [];
v.forEach(function (B) {
if (B.forma !== "malha" || !B.f || !B.f.length) return;
var C = y(B), D = /^metal cromado( acetinado)?$/i.test(B.material) ? "Inox acetinado" : B.material; if (!C) return; var E = C.id + "|" + D;
if (!z[E]) { z[E] = { id: C.id + "_" + A.length, nome: C.nome, parte: C.parte, material: D, niv: [{ v: [], f: [] }, { v: [], f: [] }, { v: [], f: [] }] }; A.push(E); }
[B, (B.lod || [])[0], (B.lod || [])[1]].forEach(function (F, G) {
if (!F || !F.v) F = G === 2 && (B.lod || [])[0] && B.lod[0].v ? B.lod[0] : B;
var H = z[E].niv[G], I = H.v.length / 3, J, K = F.v, L = F.f;
for (J = 0; J < K.length; J += 3) { var M = w(K[J] + (B.x || 0), K[J + 1] + (B.y || 0), K[J + 2] + (B.z || 0)); H.v.push(i(M[0]), i(M[1]), i(M[2])); }
for (J = 0; J < L.length; J += 3) { if (x) H.f.push(I + L[J], I + L[J + 2], I + L[J + 1]); else H.f.push(I + L[J], I + L[J + 1], I + L[J + 2]); }
});
});
return A.map(function (B) {
var C = z[B], D = { id: C.id, nome: C.nome, forma: "malha", origemForma: "receita", suave: true, x: 0, y: 0, z: 0, v: C.niv[0].v, f: C.niv[0].f, material: C.material, cor: "", ferragem: true, lod: [C.niv[1], C.niv[2]] };
if (C.parte) D.parte = C.parte; return D;
});
}
function o(v, w) { if (k[v]) return k[v]; if (l > 120) { k = {}; l = 0; } l++; return (k[v] = w()); }
function p(v) {
var w = JSON.stringify(v), x = o(w, function () {
var y = /eletronica/.test(v.id), z = v.lado * v.fora, A = { Altura_instalacao: v.y, Espessura_porta: v.esp };
if (y) { A.Lado = z; A.Aceso = !!v.aceso; } else A.Acabamento_material = v.acab;
var B = m(v.id, v.tipo, A); if (!B) return [];
var C = +B.valores.Backset || 0.055, D = y ? 1 : z, E = v.fora * D, F = v.fora;
return n(B.solidos, function (G, H, I) { return [E * G - v.lado * C, H, F * I]; }, E * F < 0, function (G) {
if (/^(caixa|tub|pivo)$/.test(G.id)) return null;
if (v.passiva && /^(cilindro|plug|sulco|chave|trinco|lingueta|testa|pt|contratesta|tq|fe|ros_c)/.test(G.id)) return null;
if (G.id === "contratesta") return { id: "fk_b", nome: "Contratesta", parte: "" };
return /^(al[ab]|alav|col)/.test(G.id) ? { id: v.pre + "ma", nome: "Maçaneta", parte: v.parte } : { id: v.pre + "fk", nome: y ? "Fechadura eletrônica" : "Fechadura", parte: v.parte };
});
});
return x.map(function (y) { var z = {}, A; for (A in y) z[A] = y[A]; z.id = y.id.indexOf(v.pre + "ma") === 0 ? "ma" + y.id : y.id; z.x = v.x; z.z = v.zc; return z; });
}
function q(v, w, x, y, z) {
var A = o("dob|" + x + "|" + v.s + "|" + v.m1, function () {
var B = m("ra-fer-dobradica", "1500-35x3", { Altura_instalacao: 0, Acabamento_material: x, Aberto: false, Com_parafusos: true }); if (!B) return [];
function C(G) { return function (H, I, J) { if (G) { H = -H; J = -J; } return [-v.m1 * J, I, -v.s * H]; }; }
var D = v.s * v.m1 > 0, E = /^(fen_|esc_|marca|anel|bola)/;
function F(G) { return n(B.solidos.filter(function (H) { return !E.test(H.id) && (B.partesMoveis[0].solidos.indexOf(H.id) >= 0) === (G === "b"); }), C(G === "b"), D, function () { return { id: "dob" + G, nome: "Dobradiça", parte: G === "b" ? "P" : "" }; }); }
return F("a").concat(F("b"));
});
return A.map(function (B) { var C = {}, D; for (D in B) C[D] = B[D]; C.id = "fd" + z + B.id; if (B.parte) C.parte = y; else delete C.parte; C.x = v.x; C.y = w; C.z = v.z; return C; });
}
function r(v, w, x, y, z) {
var A = 1e9, B = -1e9; z.forEach(function (D) { if (D.parte !== y || !/^f/.test(D.id)) return; for (var E = 1; E < D.v.length; E += 3) { A = Math.min(A, D.v[E]); B = Math.max(B, D.v[E]); } }); if (!(B > 1)) return [];
var C = o("fecho|" + x + "|" + w, function () {
var D = m("ra-fer-fecho-400", "20", { Altura_instalacao: 0, Acabamento_material: x }); if (!D) return [];
function E(F) { return n(D.solidos.filter(function (G) { return !/^(calha_f|marca|haste|guia)/.test(G.id); }), function (G, H, I) { return [w * (I + 0.0004), F * H, -w * F * G]; }, false, function () { return { id: F > 0 ? "fcb" : "fct", nome: "Fecho da folha fixa", parte: "P" }; }); }
return E(1).concat(E(-1));
});
return C.map(function (D) { var E = {}, F; for (F in D) E[F] = D[F]; E.parte = y; E.x = v.borda; E.y = /^fcb/.test(D.id) ? i(A + 0.1) : i(B - 0.1); E.z = (v.zA + v.zB) / 2; return E; });
}
function s(v, w) {
var x = (w && w.valores) || {}, y = e[String(x.Ferragem || "")], z = h(x.Olho_magico); if (!y && !z) return v;
var A = String(x.Acabamento_ferragem || "Metal cromado").toLowerCase(), B = [], C = [], D = [], E = (w.partesMoveis || []);
v.forEach(function (Q) { if (y && Q.pega) { C.push(Q); return; } if (y && Q.dobras) { D = D.concat(Q.dobras); return; } B.push(Q); });
if (y && !C.length) return v;
var F = Math.max(0, c.indexOf(String(x.Uso_fechadura || c[0]))), G = h(x.Teclado_outro_lado) ? -1 : 1, H = 1;
C.forEach(function (Q, R) {
var S = Q.pega, T = Math.abs(S.zA - S.zB), U = (S.zB > S.zA ? 1 : -1) * G; H = U;
var V = C.length > 1 && R === 0, W = -S.dir, X = { x: S.borda, lado: W, fora: U, zc: (S.zA + S.zB) / 2, esp: T, y: S.y, acab: A, aceso: x.Teclado_aceso == null || h(x.Teclado_aceso), parte: Q.parte, pre: "k" + R, passiva: V };
function Y($, aa, ba, ca) { var da = {}, ea; for (ea in X) da[ea] = X[ea]; da.id = $; da.tipo = aa; da.y = i(ba); da.pre = ca; var fa = p(da); B = B.concat(fa); return fa.length; }
var Z, _ = y.tipo || (y.uso ? d[F] : "");
if (!y.ele) Z = Y(y.fam, _, S.y, X.pre);
else if (V) Z = Y(y.com || "ra-fer-macaneta-451", "int", S.y, X.pre);
else { Z = Y(y.fam, "", S.y + (y.sobe || 0), X.pre); if (Z && y.com) Y(y.com, "int", S.y, X.pre + "m"); }
if (Z && V) B = B.concat(r(S, W, A, Q.parte, v));
if (!Z) B.push(Q);
});
D.forEach(function (Q, R) {
var S = "", T = 1e9; E.forEach(function (U) { if (!U.eixoPonto) return; var V = Math.abs(U.eixoPonto[0] - Q.x) + Math.abs(U.eixoPonto[2] - Q.z); if (V < T) { T = V; S = U.id; } });
Q.ys.forEach(function (U, V) { B = B.concat(q(Q, U, A, S, R + "" + V)); });
});
if (z) {
var I = v.filter(function (Q) { return /^(fo|fe|fd)$/.test(Q.id) && Q.parte; }).pop();
if (I) {
var J = 1e9, K = -1e9, L = 1e9, M = -1e9, N; for (N = 0; N < I.v.length; N += 3) { J = Math.min(J, I.v[N]); K = Math.max(K, I.v[N]); L = Math.min(L, I.v[N + 2]); M = Math.max(M, I.v[N + 2]); }
if (!C.length) { var O = v.filter(function (Q) { return Q.pega; })[0]; if (O) H = (O.pega.zB > O.pega.zA ? 1 : -1) * G; }
var P = m("ra-fer-olho-magico", "3555", { Altura_instalacao: 1.5, Espessura_porta: i(M - L), Acabamento_material: A });
if (P) B = B.concat(n(P.solidos, function (Q, R, S) { return [H * Q + (J + K) / 2, R, H * S + (L + M) / 2]; }, false, function () { return { id: "olho", nome: "Olho mágico", parte: I.parte }; }));
}
}
return B;
}
function t(v, w) {
var x = w || {}, y = e[String(x.Ferragem || "")], z = [], A = Math.max(0, c.indexOf(String(x.Uso_fechadura || c[0])));
if (y) {
if (y.com) { z.push({ fam: y.com, tipo: "int", qtd: 1, troca: true }); z.push({ fam: y.fam, tipo: "padrao", qtd: 1 }); }
else z.push({ fam: y.fam, tipo: y.ele ? "padrao" : y.tipo || d[A], qtd: 1, troca: true });
if (/-2f$/.test(String(v))) z.push({ fam: "ra-fer-fecho-400", tipo: "20", qtd: 2 });
}
if (h(x.Olho_magico)) z.push({ fam: "ra-fer-olho-magico", tipo: "3555", qtd: 1 });
return z;
}
var u = { SIMPLES: b, itens: t, OPCOES: f, USOS: c, MODELOS: e, parametros: j, trocar: s };
a.FerragemPorta = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
