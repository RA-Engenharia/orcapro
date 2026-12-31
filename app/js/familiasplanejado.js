/*RA:c954e7918ebe04b828739d728918f800:e6727587ae7c228c4032ace522716ff8*/
(function (a) {
"use strict";
function b(G, H) {
if (a[G]) return a[G];
if (typeof require === "function") { try { return require("./" + H); } catch (I) { return null; } }
return null;
}
var c = b("Mob", "mobgeo.js"), d = b("FamiliasMob", "familiasmob.js"), e = b("MobCatalogoDados", "mobcatalogodados.js"), f = b("FamiliasCat", "familiascat.js");
if (typeof require === "function" && d && !d.gerador("ra-coz-geladeira")) { try { require("./familiasmobcoz.js"); } catch (G) { } }
if (!c || !d || !e) return;
var g = d.H, h = d.MAT, i = d.P, j = d.T, k = d.def;
function l(G, H, I) { return G < H ? H : (G > I ? I : G); }
function m(G, H) {
H = H || {};
var I = H.larguras || [400, 500, 600, 800, 1000], J = H.minMm || 300, K = H.maxMm || 1000, L = H.tampMin == null ? 20 : H.tampMin, M = H.tampMax || 60;
var N = H.paredeEsq !== false, O = H.paredeDir !== false, P = H.reservados || [], Q = H.espLateralMm || 18, R = [], S, T;
var U = 0; for (S = 0; S < P.length; S++) U += P[S];
var V = N ? L : 0, W = O ? L : 0, X = Math.round(G - U - V - W);
if (X < 0) return { ok: false, modulos: [], reservados: P, tampEsq: V, tampDir: W, sobraMm: X, avisos: ["largura do vão menor que os módulos reservados"] };
var Y = [], Z = [], _ = [];
for (S = 0; S <= X; S++) { Y[S] = false; Z[S] = 0; _[S] = -1; }
Y[0] = true;
for (S = 1; S <= X; S++) for (T = 0; T < I.length; T++) { var $ = I[T]; if (S >= $ && Y[S - $] && (!Y[S] || Z[S - $] + 1 < Z[S])) { Y[S] = true; Z[S] = Z[S - $] + 1; _[S] = $; } }
var aa = X; while (aa > 0 && !Y[aa]) aa--;
var ba = [], ca = aa; while (ca > 0) { ba.push(_[ca]); ca -= _[ca]; }
ba.sort(function (ma, na) { return na - ma; });
var da = X - aa, ea = Math.ceil(X / K), fa = [], ga = 0;
if (ea > 0 && X / ea >= J) { var ha = Math.floor(X / ea); for (S = 0; S < ea; S++) fa.push(ha); fa[ea - 1] += X - ha * ea; }
else if (X >= J) fa.push(X); else ga = X;
var ia, ja, ka, la = (N ? M - L : 0) + (O ? M - L : 0);
if (da <= la) {
ia = "catalogo"; ja = ba; ka = da;
if (ka > 0) { if (N && O) { V += Math.floor(ka / 2); W += ka - Math.floor(ka / 2); } else if (N) V += ka; else if (O) W += ka; ka = 0; }
} else { ia = "sob-medida"; ja = fa; ka = ga; R.push("o catálogo deixaria sobra de " + da + " mm: módulos sob medida"); }
if (!ja.length) R.push("nenhum módulo cabe no vão");
if (V > M || W > M) R.push("tamponamento acima do máximo (" + M + " mm)");
return { ok: ja.length > 0, modo: ia, modulos: ja, reservados: P, tampEsq: V, tampDir: W, sobraMm: ka, larguraInternaMm: ja.map(function (ma) { return ma - 2 * Q; }), avisos: R };
}
var n = { geladeira: 0.80, lava_loucas: 0.62, forno_base: 0.60, coifa: 0.90 };
var o = { geladeira: "geladeira", lava_loucas: "lava-louças", forno_base: "forno sob o cooktop", coifa: "coifa" };
var p = 0.02;
var q = null;
function r(G) { return (Math.round(G * 100) / 100).toFixed(2).replace(".", ","); }
function s(G) {
var H = [], I = [], J = [], K = G.Largura_total, L = String(G.Tipo_modulo).toLowerCase();
if (G.Nicho_geladeira && (L === "torre" || L === "base")) H.push({ id: "geladeira", w: n.geladeira });
if (G.Nicho_lava_loucas && L === "base") H.push({ id: "lava_loucas", w: n.lava_loucas });
if (G.Nicho_forno_base && L === "base") H.push({ id: "forno_base", w: n.forno_base });
if (G.Vao_coifa && L === "aereo") H.push({ id: "coifa", w: n.coifa });
var M = K - (G.Parede_esquerda !== false ? p : 0) - (G.Parede_direita !== false ? p : 0), N = 0;
H.forEach(function (S) {
if (N + S.w <= M + 1e-9) { I.push(S); N += S.w; }
else J.push("o vão de " + o[S.id] + " (" + r(S.w) + " m) não cabe na largura total de " + r(K) + " m — retirado (o desenho e o orçamento seguem a parede)");
});
var O = String(G.Larguras_catalogo || "400,500,600,800,1000").split(/[;, ]+/).map(function (S) { return Math.round(+S); }).filter(function (S) { return S >= 150 && S <= 1200; });
var P = m(Math.round(K * 1000), { larguras: O.length ? O : null, paredeEsq: G.Parede_esquerda !== false, paredeDir: G.Parede_direita !== false, reservados: I.map(function (S) { return Math.round(S.w * 1000); }) });
var Q = Math.max(0, Math.round(K * 1000));
if (P.tampEsq + P.tampDir > Q) { var R = Q / Math.max(1, P.tampEsq + P.tampDir); P.tampEsq = Math.floor(P.tampEsq * R); P.tampDir = Math.floor(P.tampDir * R); }
P.reservas = I; P.vaosRetirados = H.filter(function (S) { return I.indexOf(S) < 0; }).map(function (S) { return S.id; });
P.avisos = J.concat(P.avisos || []);
return P;
}
function t(G, H, I, J, K, L, M, N) {
G.caixa(H, I - K / 2 + N / 2, J, M / 2, N, L, M); G.caixa(H, I + K / 2 - N / 2, J, M / 2, N, L, M);
G.caixa(H, I, J, M / 2, K - 2 * N, N, M); G.caixa(H, I, J + L - N, M / 2, K - 2 * N, N, M);
G.caixa(H, I, J + N, 0.003, K - 2 * N, L - 2 * N, 0.006);
}
function u(G, H, I, J, K, L, M, N, O, P) {
g.giro(G, H, K + P * N / 2, L + O / 2, M + 0.009, P, function () {
g.porta(G, I, K, L, M, N, O, 0.018, "liso");
g.puxador(G, K - P * (N / 2 - 0.04), L + (O > 1 ? O * 0.45 : O * 0.5), M + 0.018, Math.min(0.32, O * 0.35), true, J);
});
}
function v(G, H, I, J, K, L, M, N, O, P) {
g.gaveta(G, H, P * 0.7, function () { g.porta(G, I, K, L, M, N, O, 0.018, "liso"); g.puxador(G, K, L + O * 0.65, M + 0.018, Math.min(0.3, N * 0.5), false, J); g.gavetaCaixa(G, h.CLARA, K, L, M, N, O, P); });
}
function w(G, H) {
var I = String(H.Tipo_modulo).toLowerCase(), J = H.Largura_total, K = H.Profundidade, L = H.Altura, M = H.Corpo, N = H.Frente, O = H.Puxador, P = 0.018, Q = H.Rodape;
if (I === "painel") {
var R = Math.max(1, Math.ceil(J / 1.2 - 1e-9)), S = J / R, T;
for (T = 0; T < R; T++) {
var U = -J / 2 + S * (T + 0.5);
G.caixaR(N, U, 0.06, 0.009, S - 0.004, L - 0.06, 0.018, 0.003, { k: 1 });
for (var V = 1; V <= 3; V++) for (var W = -1; W <= 1; W += 2) G.cil(h.CROMO, U + W * (S / 2 - 0.05), 0.06 + V * (L - 0.12) / 4, 0.018, 0.006, 0.002, { seg: 8, rotX: 90 });
if (T > 0) G.caixa(h.PRETO, -J / 2 + S * T, 0.06, 0.0172, 0.004, L - 0.06, 0.003);
}
G.caixa(h.PRETO, 0, 0, 0.004, J - 0.02, 0.06, 0.008);
G.caixa(h.PRETO, 0, 0.055, 0.0172, J - 0.004, 0.004, 0.003);
q = { modulos: [], tampEsq: 0, tampDir: 0, reservas: [] };
return;
}
var X = s(H); q = X;
if (X.vaosRetirados.length) G.avisos = (G.avisos || []).concat(X.avisos.slice(0, X.vaosRetirados.length));
var Y = X.tampEsq + X.tampDir; X.modulos.forEach(function (ja) { Y += ja; });
G.quantidade = Math.max(0, Y / 1000) * L;
if (X.sobraMm > 0) G.avisos = (G.avisos || []).concat(["sobra de " + Math.round(X.sobraMm) + " mm sem módulo (menor que o módulo mínimo de 300 mm) — não desenhada e fora do orçamento; feche com tamponamento/peça sob medida ou ajuste a largura total"]);
var Z = I === "aereo" ? H.Altura_instalacao : 0, _ = I === "aereo" ? L : L - Q, $ = I === "aereo" ? Z : Q;
var aa = [], ba = -J / 2;
aa.push({ t: "tamp", w: X.tampEsq / 1000 });
var ca = String(H.Eletro_lado).toLowerCase() === "esquerda" ? "esq" : "dir";
if (ca === "esq") X.reservas.forEach(function (ja) { aa.push({ t: "eletro", id: ja.id, w: ja.w }); });
X.modulos.forEach(function (ja) { aa.push({ t: "mod", w: ja / 1000 }); });
if (ca === "dir") X.reservas.forEach(function (ja) { aa.push({ t: "eletro", id: ja.id, w: ja.w }); });
aa.push({ t: "tamp", w: X.tampDir / 1000 });
var da = 0, ea = 0, fa = 0, ga = K, ha = -1, ia = -1;
X.modulos.forEach(function (ja, ka) { if (ha < 0 && ja <= 610) ha = ka; if (ia < 0 && ja >= 580 && ja <= 810) ia = ka; });
aa.forEach(function (ja) {
var ka = ba + ja.w / 2;
if (ja.t === "tamp" && ja.w > 0.001) G.caixa(N, ka, $, K / 2, ja.w, _, K);
else if (ja.t === "eletro") {
if (ja.id === "geladeira" && d.gerador("ra-coz-geladeira")) {
var la = Math.max(0.3, L - 1.9);
if (I === "torre") { t(G, M, ka, L - la, ja.w, la, K, P); G.parte("bagageiro" + (++da), { tipo: "basculante", eixo: [ka, L, ga + 0.009], angulo: 80, sentido: -1 }, function () { g.porta(G, N, ka, L - la + 0.003, ga, ja.w - 0.004, la - 0.006, 0.018, "liso"); g.puxador(G, ka, L - la + 0.05, ga + 0.018, 0.3, false, O); }); }
G.grupo(ka, 0, 0.02, 0, function (za) { d.gerador("ra-coz-geladeira")(za, { Largura: 0.70, Altura: Math.min(1.84, L - (I === "torre" ? la : 0) - 0.04), Profundidade: Math.min(0.70, K + 0.1), Modelo: "duplex", Acabamento: "inox" }); });
} else if (ja.id === "lava_loucas" && f && f.geradores.lavaLoucas) {
G.grupo(ka, 0, 0, 0, function (za) { f.geradores.lavaLoucas(za, { Largura: 0.598, Profundidade: K, Altura: L - 0.005, Acabamento: "inox" }); });
} else if (ja.id === "forno_base" && f && f.geradores.forno) {
t(G, M, ka, Q, ja.w, _, K, P);
G.grupo(ka, Q + 0.1, 0, 0, function (za) { f.geradores.forno(za, { Largura: 0.596, Profundidade: K - 0.01, Altura: 0.596, Acabamento: "inox", Modelo: "" }); });
} else if (ja.id === "coifa" && f && f.geradores.coifa) {
G.grupo(ka, Z - 0.1, 0, 0, function (za) { f.geradores.coifa(za, { Largura: 0.898, Profundidade: 0.49, Altura: Math.min(0.65, L + 0.1), Acabamento: "inox", Modelo: "" }); });
}
} else if (ja.t === "mod") {
var ma = ja.w, na, oa = fa++;
t(G, M, ka, $, ma, _, K - 0.02, P);
if (I === "base") {
if (H.Gaveteiro && oa === ha) { var pa = (_ - 0.012) / 3; for (var qa = 0; qa < 3; qa++) v(G, "gaveta" + (++ea), N, O, ka, $ + 0.004 + qa * pa, ga - 0.02, ma - 0.004, pa - 0.004, K - 0.08); }
else if (ma >= 0.7) { na = ma / 2; u(G, "porta" + (++da), N, O, ka - na / 2, $ + 0.004, ga - 0.02, na - 0.004, _ - 0.008, -1); u(G, "porta" + (++da), N, O, ka + na / 2, $ + 0.004, ga - 0.02, na - 0.004, _ - 0.008, 1); }
else u(G, "porta" + (++da), N, O, ka, $ + 0.004, ga - 0.02, ma - 0.004, _ - 0.008, fa % 2 ? -1 : 1);
} else if (I === "aereo") {
if (ma >= 0.7) { na = ma / 2; u(G, "porta" + (++da), N, O, ka - na / 2, $ + 0.004, ga - 0.02, na - 0.004, _ - 0.008, -1); u(G, "porta" + (++da), N, O, ka + na / 2, $ + 0.004, ga - 0.02, na - 0.004, _ - 0.008, 1); }
else u(G, "porta" + (++da), N, O, ka, $ + 0.004, ga - 0.02, ma - 0.004, _ - 0.008, fa % 2 ? -1 : 1);
} else {
var ra = L > 2.1 ? 0.4 : 0, sa = _ - ra;
if (I === "torre" && oa === ia && H.Nicho_forno) {
var ta = Q + 0.72, ua = 0.6;
u(G, "porta" + (++da), N, O, ka, $ + 0.004, ga - 0.02, ma - 0.004, ta - $ - 0.01, -1);
if (f && f.geradores.forno) G.grupo(ka, ta, 0, 0, function (za) { f.geradores.forno(za, { Largura: Math.min(0.596, ma - 0.04), Profundidade: K - 0.04, Altura: 0.596, Acabamento: "inox", Modelo: "" }); });
var va = ta + ua;
if (H.Nicho_micro && f && f.geradores.forno) G.grupo(ka, va + 0.01, 0, 0, function (za) { f.geradores.forno(za, { Largura: Math.min(0.594, ma - 0.04), Profundidade: Math.min(0.44, K - 0.04), Altura: 0.373, Acabamento: "inox", Modelo: "micro" }); });
var wa = va + (H.Nicho_micro ? 0.4 : 0);
if (wa < L - ra - 0.15) u(G, "porta" + (++da), N, O, ka, wa, ga - 0.02, ma - 0.004, L - ra - wa - 0.004, -1);
} else if (ma >= 0.7) { na = ma / 2; u(G, "porta" + (++da), N, O, ka - na / 2, $ + 0.004, ga - 0.02, na - 0.004, sa - 0.008, -1); u(G, "porta" + (++da), N, O, ka + na / 2, $ + 0.004, ga - 0.02, na - 0.004, sa - 0.008, 1); }
else u(G, "porta" + (++da), N, O, ka, $ + 0.004, ga - 0.02, ma - 0.004, sa - 0.008, fa % 2 ? -1 : 1);
if (I === "guarda-roupa") G.cilH(h.INOX, ka, $ + Math.min(1.75, sa - 0.25), K / 2, 0.012, ma - 0.05, "x", { seg: 8 });
if (ra > 0) { var xa = ka, ya = ma; G.parte("bagageiro" + (++da), { tipo: "basculante", eixo: [xa, L, ga - 0.011], angulo: 80, sentido: -1 }, function () { g.porta(G, N, xa, L - ra + 0.004, ga - 0.02, ya - 0.004, ra - 0.008, 0.018, "liso"); g.puxador(G, xa, L - ra + 0.05, ga - 0.002, Math.min(0.3, ya * 0.5), false, O); }); }
}
if (I !== "aereo") G.caixa(h.PRETO, ka, 0, K / 2 - 0.03, ma - 0.01, Q, K - 0.1);
}
ba += ja.w;
});
}
var x = {}; (e.sobMedida || []).forEach(function (G) { x[G.pc] = G; });
function y(G) { var H = x[G] || {}; return { Preco_unitario: H.pr || 0, Fonte_preco: H.pf || "", Data_preco: H.pd || "", Composicao_id: G }; }
var z = {
base: { P: 0.52, A: 0.855, fonte: "Profundidade 52 cm (Kappesberg); altura 88 cm com tampo (Kappesberg) − 2,5 cm de tampo (sem fonte) = 85,5 sem tampo; pé 13 cm" },
aereo: { P: 0.37, A: 0.70, fonte: "Profundidade 37 cm e altura na faixa 30–90 cm (Kappesberg); 70 adotado; instalado a 1,50 m do piso" },
torre: { P: 0.52, A: 2.20, fonte: "Profundidade 52 cm e altura 200–240 cm (Kappesberg); 2,20 adotado" },
"guarda-roupa": { P: 0.60, A: 2.30, fonte: "Profundidade 55–66 cm e altura 223–234 cm (fichas de roupeiro da pesquisa); 60 × 230 adotados" },
painel: { P: 0.018, A: 2.40, fonte: "MDF 18 mm; altura até o forro adotada 2,40 (ajustar ao pé-direito)" }
};
function A(G, H, I, J, K) {
var L = z[I], M = { Tipo_modulo: I, Profundidade: L.P, Altura: L.A, Frente: K,
Vao_geladeira_tipo: (I === "torre" || I === "base") ? 1 : 0, Vao_base_tipo: I === "base" ? 1 : 0, Vao_coifa_tipo: I === "aereo" ? 1 : 0 };
var N = y(J); Object.keys(N).forEach(function (P) { M[P] = N[P]; });
var O = j(G, H, M, L.fonte); O.codigo = J; return O;
}
var B = k({
id: "ra-plan-armario", nome: "Armário planejado inteligente (largura total → módulos)", categoria: "mobiliario", moveis: true, semOrigem: true,
descricao: "Fila de armário planejado em MDF 18 mm: a LARGURA TOTAL da parede gera os módulos de catálogo (40–100 cm) e o tamponamento; base, aéreo, torre, guarda-roupa ou painel; vão de geladeira, lava-louças, forno e coifa por parâmetro; portas e gavetas abrem no clique. Preço pela composição própria RA por m² de frente (sem tampo: a bancada é item próprio). Origem: no piso, no meio da largura total, fundo em Z = 0.",
parametros: [
i("Tipo_modulo", "texto", "base", "Construção", "base, aereo, torre, guarda-roupa ou painel"),
i("Largura_total", "comprimento", 2.40, "Dimensões", "Largura da parede/vão a ocupar — gera os módulos", "instancia"),
i("Profundidade", "comprimento", 0.52, "Dimensões"), i("Altura", "comprimento", 0.855, "Dimensões", "Altura da fila (base sem tampo; aéreo é a altura do móvel)"),
i("Altura_instalacao", "comprimento", 1.50, "Dimensões", "Aéreo: do piso à base do móvel (150 cm, pesquisa)", "instancia"),
i("Rodape", "comprimento", 0.13, "Dimensões", "Pé/rodapé recuado (13 cm, Kappesberg)"),
i("Larguras_catalogo", "texto", "400,500,600,800,1000", "Construção", "Larguras de módulo (mm) que a fila pode usar — Kappesberg 40–120; máx. 100 (Italínea)"),
i("Parede_esquerda", "simnao", true, "Construção", "A fila encosta em parede à esquerda (tamponamento 20–60 mm, proposta sem fonte)", "instancia"),
i("Parede_direita", "simnao", true, "Construção", "Idem à direita", "instancia"),
i("Gaveteiro", "simnao", true, "Construção", "Base: o 1º módulo de até 60 cm vira gaveteiro de 3 gavetas", "instancia"),
i("Nicho_geladeira", "simnao", false, "Eletros", "Vão da geladeira (nicho 80 cm, Brastemp duplex) na fila de torre/base", "instancia"),
i("Nicho_lava_loucas", "simnao", false, "Eletros", "Vão da lava-louças de 60 (nicho 62 cm, Brastemp BLB14) na base", "instancia"),
i("Nicho_forno_base", "simnao", false, "Eletros", "Forno de embutir sob o cooktop (módulo de 60) na base", "instancia"),
i("Nicho_forno", "simnao", false, "Eletros", "Torre: forno de embutir no 1º módulo (nicho 56 × 58 × 56, Brastemp BO260)", "instancia"),
i("Nicho_micro", "simnao", false, "Eletros", "Torre: micro-ondas acima do forno (nicho 57 × 37 × 45,5, Electrolux ME3BC)", "instancia"),
i("Vao_coifa", "simnao", false, "Eletros", "Aéreo: vão da coifa de 90 cm", "instancia"),
i("Eletro_lado", "texto", "direita", "Eletros", "direita ou esquerda: onde ficam os vãos dos eletros na fila", "instancia"),
i("Reserva_eletros", "comprimento", 0, "Eletros", "Largura dos vãos de eletro (fora da frente do armário no orçamento)", "instancia"),
i("Vao_geladeira_tipo", "numero", 0, "Eletros", "1 = este tipo (torre/base) reserva o vão da geladeira"), i("Vao_base_tipo", "numero", 0, "Eletros", "1 = este tipo (base) reserva lava-louças e forno sob o cooktop"),
i("Vao_coifa_tipo", "numero", 0, "Eletros", "1 = este tipo (aéreo) reserva o vão da coifa"),
i("Corpo", "material", "mdf branco", "Materiais", "Caixa (MDF 18 mm)", "instancia"), i("Frente", "material", "mdf branco", "Materiais", "Portas e gavetas (acabamento MDF do catálogo)", "instancia"),
i("Puxador", "material", "metal preto", "Materiais", "", "instancia"),
i("Preco_unitario", "numero", 0, "Catálogo e preço", "R$ por m² de frente, sem BDI — composição própria RA (fornecimento e instalação)"),
i("Fonte_preco", "texto", "", "Catálogo e preço"), i("Data_preco", "texto", "", "Catálogo e preço"), i("Composicao_id", "texto", "", "Catálogo e preço")
],
tipos: [
A("base-branco", "Base de cozinha/banho — frente branca (PROP-MOB-9001)", "base", "PROP-MOB-9001", "mdf branco"),
A("base-cor", "Base de cozinha/banho — frente amadeirada/cor (PROP-MOB-9002)", "base", "PROP-MOB-9002", "mdf freijo"),
A("aereo-branco", "Aéreo — frente branca (PROP-MOB-9003)", "aereo", "PROP-MOB-9003", "mdf branco"),
A("aereo-cor", "Aéreo — frente amadeirada/cor (PROP-MOB-9004)", "aereo", "PROP-MOB-9004", "mdf freijo"),
A("roupeiro-branco", "Guarda-roupa — portas brancas (PROP-MOB-9005)", "guarda-roupa", "PROP-MOB-9005", "mdf branco"),
A("roupeiro-cor", "Guarda-roupa — portas amadeiradas/cor (PROP-MOB-9006)", "guarda-roupa", "PROP-MOB-9006", "mdf carvalho"),
A("torre-branco", "Torre / paneleiro / despensa — frente branca (PROP-MOB-9007)", "torre", "PROP-MOB-9007", "mdf branco"),
A("torre-cor", "Torre / paneleiro / despensa — frente amadeirada/cor (PROP-MOB-9008)", "torre", "PROP-MOB-9008", "mdf nogueira"),
A("painel", "Painel de parede MDF 18 (TV/cabeceira lisa) (PROP-MOB-9009)", "painel", "PROP-MOB-9009", "mdf freijo")
],
gerar: w
});
var C = "Eletros", D = "cálculo (não editar): o vão que o desenho constrói — o que não cabe na largura total sai";
B.parametros.push(
{ nome: "Vao_disponivel", tipoDado: "comprimento", escopo: "instancia", valor: 0, grupo: C, descricao: D, formula: "Largura_total - se(Parede_esquerda; 0,02; 0) - se(Parede_direita; 0,02; 0)" },
{ nome: "Vao_geladeira_usado", tipoDado: "comprimento", escopo: "instancia", valor: 0, grupo: C, descricao: D, formula: "se(se(Nicho_geladeira; 0,8; 0) * Vao_geladeira_tipo <= Vao_disponivel; se(Nicho_geladeira; 0,8; 0) * Vao_geladeira_tipo; 0)" },
{ nome: "Vao_lava_usado", tipoDado: "comprimento", escopo: "instancia", valor: 0, grupo: C, descricao: D, formula: "se(Vao_geladeira_usado + se(Nicho_lava_loucas; 0,62; 0) * Vao_base_tipo <= Vao_disponivel; se(Nicho_lava_loucas; 0,62; 0) * Vao_base_tipo; 0)" },
{ nome: "Vao_forno_usado", tipoDado: "comprimento", escopo: "instancia", valor: 0, grupo: C, descricao: D, formula: "se(Vao_geladeira_usado + Vao_lava_usado + se(Nicho_forno_base; 0,6; 0) * Vao_base_tipo <= Vao_disponivel; se(Nicho_forno_base; 0,6; 0) * Vao_base_tipo; 0)" },
{ nome: "Vao_coifa_usado", tipoDado: "comprimento", escopo: "instancia", valor: 0, grupo: C, descricao: D, formula: "se(Vao_geladeira_usado + Vao_lava_usado + Vao_forno_usado + se(Vao_coifa; 0,9; 0) * Vao_coifa_tipo <= Vao_disponivel; se(Vao_coifa; 0,9; 0) * Vao_coifa_tipo; 0)" });
B.parametros.forEach(function (G) { if (G.nome === "Reserva_eletros") { G.formula = "Vao_geladeira_usado + Vao_lava_usado + Vao_forno_usado + Vao_coifa_usado";
} });
B.quantitativo = { unidade: "m2", quantidade: "max(0; Largura_total - Reserva_eletros) * Altura", codigo: "", fonte: "docs/arquitetura/interiores/precos/composicoes-proprias-mobiliario.json",
descricao: "Armário planejado — m² de frente (composição própria RA do tipo; já inclui fornecimento e instalação)" };
B.catalogo = { categoria: "planejado", gerador: "planejado", pecas: B.tipos.length };
var E = k({
id: "ra-plan-nicho", nome: "Nicho de parede planejado (MDF)", categoria: "mobiliario", semOrigem: true,
descricao: "Nicho de parede em MDF 18 mm amadeirado/cor, 60 × 30 × 25 cm, sem fundo (composição própria RA PROP-MOB-9010, por unidade). Origem: meio da largura, fundo na parede.",
parametros: [i("Largura", "comprimento", 0.60, "Dimensões", "60 cm (composição 9010)"), i("Altura", "comprimento", 0.30, "Dimensões"), i("Profundidade", "comprimento", 0.25, "Dimensões"),
i("Altura_instalacao", "comprimento", 1.40, "Dimensões", "Do piso à base do nicho", "instancia"), i("Prateleiras", "inteiro", 1, "Construção", "Prateleiras internas (MDF 18 mm, sobre pinos de metal); 0 = nicho vazio"), i("Acabamento", "material", "mdf carvalho", "Materiais", "", "instancia"),
i("Preco_unitario", "numero", y("PROP-MOB-9010").Preco_unitario, "Catálogo e preço", "R$ por unidade, sem BDI — composição própria RA"),
i("Fonte_preco", "texto", y("PROP-MOB-9010").Fonte_preco, "Catálogo e preço"), i("Data_preco", "texto", y("PROP-MOB-9010").Data_preco, "Catálogo e preço"), i("Composicao_id", "texto", "PROP-MOB-9010", "Catálogo e preço")],
tipos: [(function () { var G = j("n60", "Nicho 60 × 30 × 25 (PROP-MOB-9010)", {}); G.codigo = "PROP-MOB-9010"; return G; })()],
gerar: function (G, H) {
var I = H.Largura, J = H.Altura, K = H.Profundidade, L = H.Altura_instalacao, M = 0.018, N = H.Acabamento;
var O = Math.max(0, Math.round(H.Prateleiras)), P;
G.caixaR(N, 0, L, K / 2, I, M, K, 0.003, { k: 1 }); G.caixaR(N, 0, L + J - M, K / 2, I, M, K, 0.003, { k: 1 });
G.caixaR(N, -I / 2 + M / 2, L + M, K / 2, M, J - 2 * M, K, 0.003, { k: 1 }); G.caixaR(N, I / 2 - M / 2, L + M, K / 2, M, J - 2 * M, K, 0.003, { k: 1 });
G.caixa(h.CLARA, 0, L + M, 0.02, I - 2 * M, J - 2 * M, 0.006);
for (P = 1; P <= O; P++) {
var Q = L + M + (J - 2 * M) * P / (O + 1) - M / 2;
G.caixaR(N, 0, Q, K / 2 - 0.01, I - 2 * M - 0.004, M, K - 0.03, 0.003, { k: 1 });
[-1, 1].forEach(function (R) { [0.07, K - 0.08].forEach(function (S) { G.cil(h.CROMO, R * (I / 2 - M - 0.004), Q - 0.006, S, 0.003, 0.006, { seg: 6 }); }); });
}
}
});
E.quantitativo = { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Nicho de parede planejado (composição própria RA; fornecimento e instalação)" };
d.registrar();
var F = { planejarFila: m, planoDe: s, ultimoPlano: function () { return q; }, ELETRO: n, familia: function () { return B; } };
a.FamiliasPlanejado = F;
if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
