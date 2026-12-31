/*RA:40b40edd11f3beaefae199763950d324:b0ada25fe1452208268041d20b8d4e81*/
(function (a) {
"use strict";
function b(l, m) {
if (a[l]) return a[l];
if (typeof require === "function") { try { return require("./" + m); } catch (n) { return null; } }
return null;
}
var c = b("FamiliasMob", "familiasmob.js");
if (!c || !c.def) return;
var d = c.MAT, e = c.P, f = c.T, g = c.def;
var h = "Proporção usual de mercado para a peça — desenho próprio RA; conferir a medida da peça comprada.";
function i(l, m) { return typeof l === "number" && isFinite(l) ? l : m; }
function j(l, m, n) { return l < m ? m : (l > n ? n : l); }
var k = function (l) { return e("Estilo", "texto", l, "Identificação"); };
g({
id: "ra-luxo-sofa-curvo", nome: "Sofá curvo em bouclê", centro: true,
descricao: "Sofá em meia-lua, assento contínuo e encosto curvo, sobre base recuada que some na sombra.",
parametros: [e("Largura", "comprimento", 2.80, "Dimensões", "Corda da curva (de ponta a ponta)."), e("Profundidade", "comprimento", 1.05, "Dimensões"),
e("Altura", "comprimento", 0.74, "Dimensões"), e("Tecido", "material", "tecido bege", "Materiais", "Bouclê: tecido bege, linho natural, tecido cinza ou tecido verde."), k("Luxo contemporâneo")],
tipos: [f("s280", "Sofá curvo 2,80 m", { Largura: 2.80, Profundidade: 1.05, Altura: 0.74 }, h), f("s340", "Sofá curvo 3,40 m", { Largura: 3.40, Profundidade: 1.15, Altura: 0.74 }, h)],
gerar: function (l, m) {
var n = j(i(m.Largura, 2.8), 1.6, 5), o = j(i(m.Profundidade, 1.05), 0.8, 1.6), p = j(i(m.Altura, 0.74), 0.6, 1), q = m.Tecido || "tecido bege";
var r = o * 0.5, s = (n * n / 4 + r * r) / (2 * r), t = -o / 2 + s, u = Math.asin(j(n / 2 / s, 0, 1)), v = 10, w = o * 0.82, x;
for (x = 0; x < v; x++) {
var y = -u + 2 * u * x / v, z = y + 2 * u / v, A = (y + z) / 2, B = s - w / 2, C = 2 * B * Math.tan(u / v) + 0.02;
l.grupo(B * Math.sin(A), 0, t - B * Math.cos(A), -A * 180 / Math.PI, function (D) {
D.caixa(d.PRETO, 0, 0, 0.02, C * 0.9, 0.10, w * 0.70);
D.caixaR(q, 0, 0.10, 0.02, C + 0.06, 0.32, w * 0.96, 0.05, { k: 2 });
D.caixaR(q, 0, 0.36, -w / 2 + 0.14, C + 0.12, p - 0.36, 0.26, 0.05, { k: 2 });
});
}
}
});
g({
id: "ra-luxo-mesa-oval", nome: "Mesa de jantar oval de mármore", centro: true,
descricao: "Tampo oval de mármore com borda chanfrada sobre pé central escultural (tronco de cone duplo).",
parametros: [e("Largura", "comprimento", 2.40, "Dimensões"), e("Profundidade", "comprimento", 1.10, "Dimensões"), e("Altura", "comprimento", 0.76, "Dimensões"),
e("Tampo", "material", "marmore branco", "Materiais"), e("Pe", "material", "laca grafite", "Materiais", "Pé: laca grafite, latão, madeira nogueira ou cimento queimado."), k("Luxo contemporâneo")],
tipos: [f("m200", "Mesa oval 2,00 × 1,00 m (6 lugares)", { Largura: 2.00, Profundidade: 1.00, Altura: 0.76 }, h),
f("m240", "Mesa oval 2,40 × 1,10 m (8 lugares)", { Largura: 2.40, Profundidade: 1.10, Altura: 0.76 }, h)],
gerar: function (l, m) {
var n = j(i(m.Largura, 2.4), 1.2, 3.6), o = j(i(m.Profundidade, 1.1), 0.8, 1.6), p = j(i(m.Altura, 0.76), 0.7, 0.8), q = 0.03;
var r = o / 2, s = n / o;
l.torno(m.Tampo || d.MARMORE, 0, p - q, 0, [[0, 0], [r - 0.012, 0], [r, 0.012], [r, q], [0, q]], { seg: 40, ex: s });
var t = Math.min(0.30, o * 0.26);
l.torno(m.Pe || d.GRAFITE, 0, 0, 0, [[0, 0], [t, 0], [t, 0.025], [t * 0.42, 0.10], [t * 0.28, (p - q) * 0.55], [t * 0.55, p - q - 0.02], [t * 0.6, p - q], [0, p - q]], { seg: 32, ex: 1 + (s - 1) * 0.35 });
}
});
g({
id: "ra-luxo-aparador", nome: "Aparador laqueado com pés de latão",
descricao: "Aparador suspenso em pés finos de latão, portas frisadas em laca e tampo de mármore.",
parametros: [e("Largura", "comprimento", 1.80, "Dimensões"), e("Profundidade", "comprimento", 0.45, "Dimensões"), e("Altura", "comprimento", 0.80, "Dimensões"),
e("Corpo", "material", "laca grafite", "Materiais"), e("Tampo", "material", "marmore branco", "Materiais"), e("Pes", "material", "latão", "Materiais"), k("Luxo contemporâneo")],
tipos: [f("a160", "Aparador 1,60 m", { Largura: 1.60, Profundidade: 0.45, Altura: 0.80 }, h), f("a200", "Aparador 2,00 m", { Largura: 2.00, Profundidade: 0.45, Altura: 0.80 }, h)],
gerar: function (l, m) {
var n = j(i(m.Largura, 1.8), 0.9, 3), o = j(i(m.Profundidade, 0.45), 0.3, 0.7), p = j(i(m.Altura, 0.8), 0.6, 1.1);
var q = m.Corpo || d.GRAFITE, r = m.Pes || d.LATAO, s = 0.18, t = 0.025, u = Math.max(2, Math.round(n / 0.45)), v;
[-1, 1].forEach(function (z) { [0.06, o - 0.06].forEach(function (A) {
l.cil(r, z * (n / 2 - 0.07), 0, A, 0.011, s + 0.01, { seg: 12, r2: 0.016 });
}); });
l.caixaR(q, 0, s, o / 2, n, p - s - t, o - 0.01, 0.01, { k: 2 });
l.caixaR(m.Tampo || d.MARMORE, 0, p - t, o / 2, n + 0.02, t, o + 0.015, 0.004, { k: 1 });
var w = (n - 0.02) / u;
for (v = 0; v < u; v++) {
var x = -n / 2 + 0.01 + w * (v + 0.5);
l.caixa(q, x, s + 0.03, o - 0.003, w - 0.006, p - s - t - 0.06, 0.012);
for (var y = 0; y < 4; y++) l.caixa(q, x - w * 0.32 + y * w * 0.213, s + 0.06, o + 0.008, 0.008, p - s - t - 0.12, 0.008);
l.cil(r, x + (v % 2 ? -1 : 1) * (w / 2 - 0.05), s + (p - s - t) * 0.5, o + 0.02, 0.009, 0.02, { seg: 10, rotX: 90, centro: true });
}
}
});
g({
id: "ra-luxo-poltrona", nome: "Poltrona de leitura em madeira e couro", centro: true,
descricao: "Estrutura de madeira maciça com braços largos em tábua e almofadas soltas de couro (assento e encosto inclinado).",
parametros: [e("Largura", "comprimento", 0.86, "Dimensões"), e("Profundidade", "comprimento", 0.90, "Dimensões"), e("Altura", "comprimento", 0.82, "Dimensões"),
e("Madeira", "material", "madeira nogueira", "Materiais"), e("Couro", "material", "couro caramelo", "Materiais"), k("Luxo contemporâneo")],
tipos: [f("p86", "Poltrona 0,86 m", { Largura: 0.86, Profundidade: 0.90, Altura: 0.82 }, h)],
gerar: function (l, m) {
var n = j(i(m.Largura, 0.86), 0.7, 1.1), o = j(i(m.Profundidade, 0.9), 0.7, 1.1), p = j(i(m.Altura, 0.82), 0.7, 1.05);
var q = m.Madeira || d.NOZ, r = m.Couro || d.COURO, s = 0.56, t = 0.06, u = 0.10;
[-1, 1].forEach(function (v) {
var w = v * (n / 2 - t / 2);
l.caixaR(q, w, 0, o / 2 - 0.08, t * 0.9, s, 0.06, 0.01, { k: 2 });
l.caixaR(q, w, 0, -o / 2 + 0.08, t * 0.9, s, 0.06, 0.01, { k: 2 });
l.caixaR(q, w, s, 0, t * 1.6, 0.035, o, 0.012, { k: 2 });
l.caixaR(q, w, 0.18, 0, t * 0.8, 0.07, o - 0.10, 0.01, { k: 1 });
});
l.caixaR(q, 0, 0.20, 0, n - t * 2, 0.05, o - 0.12, 0.01, { k: 1 });
l.caixaR(r, 0, 0.25, 0.04, n - t * 2 - 0.02, u + 0.04, o - 0.20, 0.05, { k: 3 });
l.caixaR(r, 0, 0.36, -o / 2 + 0.16, n - t * 2 - 0.04, p - 0.38, 0.16, 0.06, { k: 3, rotX: -14 });
l.caixaR(q, 0, 0.30, -o / 2 + 0.07, n - t * 2, p - 0.30, 0.03, 0.008, { k: 1, rotX: -14 });
}
});
g({
id: "ra-luxo-luminaria-arco", nome: "Luminária de piso em arco",
descricao: "Haste de latão em arco sobre base de mármore; a cúpula fica sobre a mesa ou o sofá, a 2 m da base. Peça decorativa (a fotometria fica com as luminárias de Iluminação).",
parametros: [e("Largura", "comprimento", 0.40, "Dimensões", "Base."), e("Profundidade", "comprimento", 2.00, "Dimensões", "Alcance do arco, da base ao centro da cúpula."),
e("Altura", "comprimento", 2.10, "Dimensões"), e("Haste", "material", "latão", "Materiais"), e("Base", "material", "marmore branco", "Materiais"), k("Luxo contemporâneo")],
tipos: [f("arco200", "Luminária em arco 2,00 m", { Largura: 0.40, Profundidade: 2.00, Altura: 2.10 }, h)],
gerar: function (l, m) {
var n = j(i(m.Largura, 0.4), 0.25, 0.6), o = j(i(m.Profundidade, 2), 1.2, 2.6), p = j(i(m.Altura, 2.1), 1.6, 2.5), q = m.Haste || d.LATAO;
l.caixaR(m.Base || d.MARMORE, 0, 0, 0, n, 0.10, n * 0.62, 0.012, { k: 2 });
var r = 22, s, t = [], u = 0.10;
for (s = 0; s <= r; s++) {
var v = s / r, w = v < 0.42 ? u + (p - u) * Math.sin(v / 0.42 * Math.PI / 2) : p - 0.30 * Math.pow((v - 0.42) / 0.58, 2);
t.push([o * v, w]);
}
for (s = 0; s < r; s++) {
var x = t[s], y = t[s + 1], z = y[0] - x[0], A = y[1] - x[1], B = Math.sqrt(z * z + A * A), C = Math.atan2(z, A) * 180 / Math.PI;
l.cil(q, 0, x[1], x[0], 0.012, B + 0.004, { seg: 10, rotX: C });
}
var D = t[r];
l.cil(q, 0, D[1] - 0.06, D[0], 0.012, 0.06, { seg: 10 });
l.torno(q, 0, D[1] - 0.30, D[0], [[0.26, 0], [0.25, 0.01], [0.12, 0.18], [0.05, 0.24], [0.02, 0.24]], { seg: 32 });
l.cil("acrilico branco", 0, D[1] - 0.30, D[0], 0.22, 0.008, { seg: 24 });
}
});
c.registrar();
if (typeof module !== "undefined" && module.exports) module.exports = c;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
