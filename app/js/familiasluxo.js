/*RA:8e39dda13574c1b17b437254ab455ae4:936a20b93bc0dba951e6ab5623743cd2*/
(function (a) {
"use strict";
function b(p, q) {
if (a[p]) return a[p];
if (typeof require === "function") { try { return require("./" + q); } catch (r) { return null; } }
return null;
}
var c = b("FamiliasMob", "familiasmob.js"), d = b("EstofadoMoveis", "estofadomoveis.js");
if (!c || !c.def || !d) return;
var e = c.MAT, f = c.P, g = c.T, h = c.def;
var i = "Proporção usual de mercado para a peça — desenho próprio RA; conferir a medida da peça comprada.";
function j(p, q) { return { origem: "usual", fonte: "proporção usual de mercado, desenho próprio", min: p, max: q }; }
var k = [{ oque: "Forma e medidas", onde: "desenho próprio; proporção usual de mercado, a conferir na peça comprada" }], l = { situacao: "pendente", obs: "peça sob medida: falta orçamento de marcenaria ou estofaria com data" };
function m(p, q) { return typeof p === "number" && isFinite(p) ? p : q; }
function n(p, q, r) { return p < q ? q : (p > r ? r : p); }
var o = function (p) { return f("Estilo", "texto", p, "Identificação"); };
h({
id: "ra-luxo-sofa-curvo", nome: "Sofá curvo em bouclê", centro: true,
descricao: "Sofá em meia-lua, assento contínuo e encosto curvo, sobre base recuada que some na sombra.",
parametros: [f("Largura", "comprimento", 2.80, "Dimensões", "Corda da curva (de ponta a ponta)."), f("Profundidade", "comprimento", 1.05, "Dimensões"),
f("Altura", "comprimento", 0.74, "Dimensões"), f("Tecido", "material", "tecido bege", "Materiais", "Bouclê: tecido bege, linho natural, tecido cinza ou tecido verde."), o("Luxo contemporâneo")],
tipos: [g("s280", "Sofá curvo 2,80 m", { Largura: 2.80, Profundidade: 1.05, Altura: 0.74 }, i), g("s340", "Sofá curvo 3,40 m", { Largura: 3.40, Profundidade: 1.15, Altura: 0.74 }, i)],
receita: (function () {
var p = d._X, q = d._C, r = { raio: "Raio_meio", centro: "Raio_fora", desloca: "-Profundidade/2", ex: "Largura/(Largura - 0.062)", ez: "Profundidade/(Profundidade - 0.042)" };
function s(u) { u.arco = r; return u; }
var t = [
p("rodape", "Base recuada", "corpo", s({ dx: "Comprimento - 0.24", dy: "0.1", dz: "Fundo_assento*0.72", nx: 12, canto: "0.1", z: "Fundo_assento/2 + 0.02", material: e.PRETO })),
p("caixa", "Caixa do assento", "corpo", s({ dx: "Comprimento", dy: "0.15", dz: "Fundo_assento", nx: 14, canto: "0.14", borda: "0.03", y: "0.1", z: "Fundo_assento/2", material: "Tecido" })),
p("assento", "Assento inteiriço", "almofada", s({ dx: "Comprimento - 0.012", dy: "0.18", dz: "Fundo_assento - 0.225", nx: 16, costura: "vivo", canto: "0.13", coroa: "0.035", barriga: "0.012", semente: 3, y: "0.245", z: "Fundo_assento/2 + 0.11", material: "Tecido" })),
p("encosto", "Encosto contínuo", "encosto", s({ dx: "Comprimento", altura: "Altura - 0.245", espessura: "0.24", inclina: 6, nx: 16, borda: "0.07", canto: "0.11", coroa: "0.03", barriga: "0.01", semente: 5, y: "0.245", z: "0.03", material: "Tecido" }))];
return d.vestir({ calc: [q("Flecha", "Profundidade*0.5", "Quanto as pontas avançam"), q("Raio_fora", "(Largura*Largura/4 + Flecha*Flecha)/(2*Flecha)", "Do encosto, por fora"), q("Angulo", "asen(min(1; Largura/2/Raio_fora))", "Meia abertura da curva, em graus", "numero"),
q("Fundo_assento", "Profundidade/2/cos(Angulo)", "Do encosto à frente, no raio"), q("Raio_meio", "Raio_fora - Fundo_assento/2", "No eixo do assento"), q("Comprimento", "2*Angulo*pi()/180*Raio_meio", "Desenvolvido no eixo do assento")], solidos: t,
ficha: d._ficha(t, [["rodape", "Base recuada", ["rodape"], "Parafusada sob a caixa", "#595959"], ["caixa", "Caixa do assento", ["caixa"], "Estrutura única com o encosto", "#4f81bd"], ["assento", "Assento", ["assento"], "Solto, apoiado na caixa", "#f79646"], ["encosto", "Encosto", ["encosto"], "Estrutura única com a caixa", "#8064a2"]],
{ faces: [["frente", "Frente do assento", "vista", "assento", [0, 0, 1], "Tecido"], ["tras", "Costas", "vista", "encosto", [0, 0, -1], "Tecido"], ["piso", "Base", "apoio", "rodape", [0, -1, 0]]], ligacoes: [["rodape", "piso", "apoio"], ["caixa", "rodape", "parafuso"], ["encosto", "caixa", "engaste"], ["assento", "caixa", "apoio"]], uso: { x0: "-Largura/2", x1: "Largura/2", z0: "Profundidade/2", z1: "Profundidade/2 + 0.6" } }) },
{ medidas: { Largura: j(2.2, 4), Profundidade: j(0.95, 1.3), Altura: j(0.66, 0.9) }, fontes: k, orcamento: l, materiais: [{ uso: "Revestimento em bouclê", parametro: "Tecido" }] });
})()
});
h({
id: "ra-luxo-mesa-oval", nome: "Mesa de jantar oval de mármore", centro: true,
descricao: "Tampo oval de mármore com borda chanfrada sobre pé central escultural (tronco de cone duplo).",
parametros: [f("Largura", "comprimento", 2.40, "Dimensões"), f("Profundidade", "comprimento", 1.10, "Dimensões"), f("Altura", "comprimento", 0.76, "Dimensões"),
f("Tampo", "material", "marmore branco", "Materiais"), f("Pe", "material", "laca grafite", "Materiais", "Pé: laca grafite, latão, madeira nogueira ou cimento queimado."), o("Luxo contemporâneo")],
tipos: [g("m200", "Mesa oval 2,00 × 1,00 m (6 lugares)", { Largura: 2.00, Profundidade: 1.00, Altura: 0.76 }, i),
g("m240", "Mesa oval 2,40 × 1,10 m (8 lugares)", { Largura: 2.40, Profundidade: 1.10, Altura: 0.76 }, i)],
gerar: function (p, q) {
var r = n(m(q.Largura, 2.4), 1.2, 3.6), s = n(m(q.Profundidade, 1.1), 0.8, 1.6), t = n(m(q.Altura, 0.76), 0.7, 0.8), u = 0.03;
var v = s / 2, w = r / s;
p.torno(q.Tampo || e.MARMORE, 0, t - u, 0, [[0, 0], [v - 0.012, 0], [v, 0.012], [v, u], [0, u]], { seg: 40, ex: w });
var x = Math.min(0.30, s * 0.26);
p.torno(q.Pe || e.GRAFITE, 0, 0, 0, [[0, 0], [x, 0], [x, 0.025], [x * 0.42, 0.10], [x * 0.28, (t - u) * 0.55], [x * 0.55, t - u - 0.02], [x * 0.6, t - u], [0, t - u]], { seg: 32, ex: 1 + (w - 1) * 0.35 });
}
});
h({
id: "ra-luxo-aparador", nome: "Aparador laqueado com pés de latão",
descricao: "Aparador suspenso em pés finos de latão, portas frisadas em laca e tampo de mármore.",
parametros: [f("Largura", "comprimento", 1.80, "Dimensões"), f("Profundidade", "comprimento", 0.45, "Dimensões"), f("Altura", "comprimento", 0.80, "Dimensões"),
f("Corpo", "material", "laca grafite", "Materiais"), f("Tampo", "material", "marmore branco", "Materiais"), f("Pes", "material", "latão", "Materiais"), o("Luxo contemporâneo")],
tipos: [g("a160", "Aparador 1,60 m", { Largura: 1.60, Profundidade: 0.45, Altura: 0.80 }, i), g("a200", "Aparador 2,00 m", { Largura: 2.00, Profundidade: 0.45, Altura: 0.80 }, i)],
gerar: function (p, q) {
var r = n(m(q.Largura, 1.8), 0.9, 3), s = n(m(q.Profundidade, 0.45), 0.3, 0.7), t = n(m(q.Altura, 0.8), 0.6, 1.1);
var u = q.Corpo || e.GRAFITE, v = q.Pes || e.LATAO, w = 0.18, x = 0.025, y = Math.max(2, Math.round(r / 0.45)), z;
[-1, 1].forEach(function (D) { [0.06, s - 0.06].forEach(function (E) {
p.cil(v, D * (r / 2 - 0.07), 0, E, 0.011, w + 0.01, { seg: 12, r2: 0.016 });
}); });
p.caixaR(u, 0, w, s / 2, r, t - w - x, s - 0.01, 0.01, { k: 2 });
p.caixaR(q.Tampo || e.MARMORE, 0, t - x, s / 2, r + 0.02, x, s + 0.015, 0.004, { k: 1 });
var A = (r - 0.02) / y;
for (z = 0; z < y; z++) {
var B = -r / 2 + 0.01 + A * (z + 0.5);
p.caixa(u, B, w + 0.03, s - 0.003, A - 0.006, t - w - x - 0.06, 0.012);
for (var C = 0; C < 4; C++) p.caixa(u, B - A * 0.32 + C * A * 0.213, w + 0.06, s + 0.008, 0.008, t - w - x - 0.12, 0.008);
p.cil(v, B + (z % 2 ? -1 : 1) * (A / 2 - 0.05), w + (t - w - x) * 0.5, s + 0.02, 0.009, 0.02, { seg: 10, rotX: 90, centro: true });
}
}
});
h({
id: "ra-luxo-poltrona", nome: "Poltrona de leitura em madeira e couro", centro: true,
descricao: "Estrutura de madeira maciça com braços largos em tábua e almofadas soltas de couro (assento e encosto inclinado).",
parametros: [f("Largura", "comprimento", 0.86, "Dimensões"), f("Profundidade", "comprimento", 0.90, "Dimensões"), f("Altura", "comprimento", 0.82, "Dimensões"),
f("Madeira", "material", "madeira nogueira", "Materiais"), f("Couro", "material", "couro caramelo", "Materiais"), o("Luxo contemporâneo")],
tipos: [g("p86", "Poltrona 0,86 m", { Largura: 0.86, Profundidade: 0.90, Altura: 0.82 }, i)],
receita: (function () {
var p = d._X, q = d._caixa, r = { costura: "pesponto", borda: "0.022" }, s;
function t(u) { for (var v in r) u[v] = r[v]; return u; }
s = [q("pe", "Pés", "0.054", "0.56", "0.06", { borda: "0.003", canto: "0.01", x: "Largura/2 - 0.048", z: "Profundidade/2 - 0.08", espelha: "xz", material: "Madeira" }),
q("braco", "Braços em tábua", "0.096", "0.035", "Profundidade", { borda: "0.008", canto: "0.012", x: "Largura/2 - 0.048", y: "0.56", espelha: "x", material: "Madeira" }),
q("travessa", "Travessas laterais", "0.048", "0.07", "Profundidade - 0.1", { borda: "0.006", x: "Largura/2 - 0.048", y: "0.18", espelha: "x", material: "Madeira" }),
q("quadro", "Quadro do assento", "Largura - 0.12", "0.05", "Profundidade - 0.12", { borda: "0.006", y: "0.2", material: "Madeira" }),
p("assento", "Almofada do assento", "almofada", t({ dx: "Largura - 0.18", dy: "0.15", dz: "Profundidade - 0.22", canto: "0.045", coroa: "0.035", semente: 2, y: "0.245", z: "0.05", material: "Couro" })),
p("encosto", "Almofada do encosto", "encosto", t({ dx: "Largura - 0.2", altura: "Altura - 0.37", espessura: "0.15", inclina: 14, canto: "0.055", coroa: "0.045", coroaB: "0.02", semente: 4, y: "0.37", z: "-Profundidade/2 + 0.14", material: "Couro" })),
q("tabua", "Tábua do encosto", "Largura - 0.17", "Altura - 0.26", "0.022", { borda: "0.006", giroX: -14, y: "0.22", z: "-Profundidade/2 + 0.155", material: "Madeira" })];
return d.vestir({ calc: [], solidos: s, ficha: d._ficha(s, [["quadro", "Quadro de madeira", ["pe", "travessa", "quadro"], "Encaixe de espiga colado", "#b5803a"], ["bracos", "Braços", ["braco"], "Cavilhados no topo dos pés", "#9bbb59"], ["tabua", "Tábua do encosto", ["tabua"], "Parafusada no quadro do assento", "#8064a2"], ["almofadas", "Almofadas", ["assento", "encosto"], "Soltas", "#f79646"]],
{ faces: [["frente", "Frente do assento", "vista", "assento", [0, 0, 1], "Couro"], ["lado", "Lado do braço", "vista", "braco", [1, 0, 0], "Madeira"], ["piso", "Pés", "apoio", "pe", [0, -1, 0]]], ligacoes: [["quadro", "piso", "apoio"], ["bracos", "quadro", "encaixe"], ["tabua", "quadro", "parafuso"], ["almofadas", "quadro", "apoio"]], uso: { x0: "-Largura/2", x1: "Largura/2", z0: "Profundidade/2", z1: "Profundidade/2 + 0.6" } }) },
{ medidas: { Largura: j(0.7, 1.1), Profundidade: j(0.78, 1.05), Altura: j(0.72, 1) }, fontes: k, orcamento: l, materiais: [{ uso: "Estrutura de madeira maciça", parametro: "Madeira" }, { uso: "Almofadas de couro", parametro: "Couro" }] });
})()
});
h({
id: "ra-luxo-luminaria-arco", nome: "Luminária de piso em arco",
descricao: "Haste de latão em arco sobre base de mármore; a cúpula fica sobre a mesa ou o sofá, a 2 m da base. Peça decorativa (a fotometria fica com as luminárias de Iluminação).",
parametros: [f("Largura", "comprimento", 0.40, "Dimensões", "Base."), f("Profundidade", "comprimento", 2.00, "Dimensões", "Alcance do arco, da base ao centro da cúpula."),
f("Altura", "comprimento", 2.10, "Dimensões"), f("Haste", "material", "latão", "Materiais"), f("Base", "material", "marmore branco", "Materiais"), o("Luxo contemporâneo")],
tipos: [g("arco200", "Luminária em arco 2,00 m", { Largura: 0.40, Profundidade: 2.00, Altura: 2.10 }, i)],
gerar: function (p, q) {
var r = n(m(q.Largura, 0.4), 0.25, 0.6), s = n(m(q.Profundidade, 2), 1.2, 2.6), t = n(m(q.Altura, 2.1), 1.6, 2.5), u = q.Haste || e.LATAO;
p.caixaR(q.Base || e.MARMORE, 0, 0, 0, r, 0.10, r * 0.62, 0.012, { k: 2 });
var v = 22, w, x = [], y = 0.10;
for (w = 0; w <= v; w++) {
var z = w / v, A = z < 0.42 ? y + (t - y) * Math.sin(z / 0.42 * Math.PI / 2) : t - 0.30 * Math.pow((z - 0.42) / 0.58, 2);
x.push([s * z, A]);
}
for (w = 0; w < v; w++) {
var B = x[w], C = x[w + 1], D = C[0] - B[0], E = C[1] - B[1], F = Math.sqrt(D * D + E * E), G = Math.atan2(D, E) * 180 / Math.PI;
p.cil(u, 0, B[1], B[0], 0.012, F + 0.004, { seg: 10, rotX: G });
}
var H = x[v];
p.cil(u, 0, H[1] - 0.06, H[0], 0.012, 0.06, { seg: 10 });
p.torno(u, 0, H[1] - 0.30, H[0], [[0.26, 0], [0.25, 0.01], [0.12, 0.18], [0.05, 0.24], [0.02, 0.24]], { seg: 32 });
p.cil("acrilico branco", 0, H[1] - 0.30, H[0], 0.22, 0.008, { seg: 24 });
}
});
c.registrar();
if (typeof module !== "undefined" && module.exports) module.exports = c;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
