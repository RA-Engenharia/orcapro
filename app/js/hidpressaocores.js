/*RA:5974af46dec981968da54493d164f2bb:685d0d332c5aff15035411022616f3d7*/
(function (a) {
"use strict";
function b(u, v) { if (a[u]) return a[u]; if (typeof require === "function") { try { return require(v); } catch (w) {} } return null; }
function c() { return b("HidHidraulica", "./hidhidraulica.js"); }
function d() { return b("HidPressao", "./hidpressao.js"); }
function e() { return b("BimInst", "./biminst.js"); }
function f(u) { return Array.isArray(u) ? u : []; }
function g(u, v) { if (u === null || u === undefined || u === "") return v; var w = Number(u); return isFinite(w) ? w : v; }
function h(u) { return u == null || !isFinite(u) ? "—" : (Math.round(u * 100) / 100).toFixed(2).replace(".", ","); }
var i = { folgaMin: 0.25, folgaMax: 0.10 };
var j = { verde: "#2e9e5b", amarelo: "#e0a100", vermelho: "#d33a2c", pendente: "#8a8f98" };
var k = { verde: 0, amarelo: 1, vermelho: 2 };
var l = 1e-6;
function m(u, v) { return u == null ? v : (v == null ? u : (k[v] > k[u] ? v : u)); }
function n(u) { var v = c(); return v && v.kpaParaM ? v.kpaParaM(u) : u / 9.80665; }
function o(u) {
var v = g(u && u.pdin, null), w = g(u && u.pmin, null), x = g(u && u.pest, null), y = g(u && u.pmax, null), z = null, A = [];
if (v == null || w == null) return { cor: null, motivo: "sem pressão calculada (rode o dimensionamento)", faixa: null };
if (v < w - l) { z = "vermelho"; A.push("dinâmica " + h(v) + " kPa < mínima " + h(w) + " kPa"); }
else if (v < w * (1 + i.folgaMin) - l) { z = "amarelo"; A.push("dinâmica " + h(v) + " kPa, só " + h(v - w) + " kPa acima da mínima " + h(w) + " kPa"); }
else { z = "verde"; A.push("dinâmica " + h(v) + " kPa ≥ mínima " + h(w) + " kPa"); }
if (x != null && y != null && y > 0) {
if (x > y + l) { z = "vermelho"; A.push("estática " + h(x) + " kPa > máxima " + h(y) + " kPa"); }
else if (x > y * (1 - i.folgaMax) + l) { z = m(z, "amarelo"); A.push("estática " + h(x) + " kPa perto da máxima " + h(y) + " kPa"); }
}
return { cor: z, motivo: A.join("; "), faixa: v < w - l ? "baixa" : (x != null && y != null && y > 0 && x > y + l ? "alta" : null) };
}
function p(u, v) { var w = f(u && u.verificacoes).filter(function (x) { return v.test(String(x.nome)) && g(x.limite, null) != null; })[0]; return w ? g(w.limite, null) : null; }
function q(u, v, w, x) {
var y = { pontos: [], trechos: {}, cores: {}, limites: { redeMin: p(u, /pressão dinâmica mínima na rede/), estMax: p(u, /pressão estática máxima/) }, contagem: { verde: 0, amarelo: 0, vermelho: 0, pendente: 0 } };
var z = {}; f(v && v.familias).forEach(function (D) { if (D) z[String(D.id)] = D; });
f(u && u.pontos).forEach(function (D) {
var E = z[String(D.famInst)], F = {};
var G = false;
if (E && typeof w === "function") { try { var H = w(E.famId, E.tipoId, E.inst || {}); if (H && H.valores) F = H.valores; else G = true; } catch (O) { G = true; } }
var I = [[g(D.pressaoMinima_kpa, null), D.fontePmin ? "cálculo (" + (typeof D.fontePmin === "object" ? [D.fontePmin.norma, D.fontePmin.edicao, D.fontePmin.tabela].filter(Boolean).join(", ") || "NBR 5626:2020" : D.fontePmin) + ")" : "cálculo (NBR 5626:2020)"], [g(F.Pressao_min_kPa, 0), "família: mínima para vazão (" + (F.Origem_hidraulica || "ficha") + ")"],
[g(F.Pressao_acionamento_kPa, 0), "família: mínima de acionamento (ficha)"]].filter(function (O) { return O[0] != null && O[0] > 0; }).sort(function (O, P) { return P[0] - O[0]; });
var J = [[y.limites.estMax, "NBR 5626:2020 (estática máxima)"], [g(F.Pressao_max_kPa, 0), "família: estática máxima (" + (F.Origem_hidraulica || "ficha") + ")"]].filter(function (O) { return O[0] != null && O[0] > 0; }).sort(function (O, P) { return O[0] - P[0]; });
var K = I.length ? I[0][0] : null, L = J.length ? J[0][0] : null;
var M = G ? { cor: "pendente", motivo: "pendente: a família do aparelho não pôde ser lida (pressão do fabricante desconhecida)", faixa: null } : o({ pdin: D.pressaoDinamica_kpa, pmin: K, pest: D.pressaoEstatica_kpa, pmax: L });
var N = E ? { x: g(E.x, 0), y: g(D.cota, g(E.inst && E.inst.y != null ? E.inst.y : E.y, 0)), z: g(E.z, 0) } : null;
y.pontos.push({ famInst: String(D.famInst), aparelho: D.aparelho || null, pdin: g(D.pressaoDinamica_kpa, null), pest: g(D.pressaoEstatica_kpa, null), pmin: K, fontePmin: I.length ? I[0][1] : null,
pmax: L, fontePmax: J.length ? J[0][1] : null, cota: g(D.cota, null), yPiso: E ? g(E.inst && E.inst.y != null ? E.inst.y : E.y, null) : null, cor: M.cor, motivo: M.motivo, faixa: M.faixa, pos: N });
if (M.cor) { y.contagem[M.cor]++; y.cores[String(D.famInst)] = j[M.cor]; }
});
var A = y.limites.redeMin;
f(u && u.trechos).forEach(function (D) {
if (D == null || D.id == null) return;
var E = g(D.pressaoJusante_kpa, null);
if (E == null || A == null) return;
if (!(g(D.vazao_ls, 0) > 0)) return;
if (D.tocoNaSaida) return;
y.trechos[String(D.id)] = o({ pdin: E, pmin: D.tomada ? 0 : A }).cor;
});
var B = f(x && x.ligacoes);
if (!B.length && e() && v) { try { B = e().rede(v, w).ligacoes || []; } catch (D) { B = []; } }
var C = {}; y.pontos.forEach(function (D) { if (D.cor && D.cor !== "pendente") C[D.famInst] = D.cor; });
B.forEach(function (D) { var E = C[String(D.famInst)] || C[String(D.alvo)]; if (E && D.trecho != null) y.trechos[String(D.trecho)] = m(y.trechos[String(D.trecho)], E); });
f(u && u.verificacoes).forEach(function (D) { if (/pressão estática máxima/.test(String(D.nome)) && D.ok === false && D.alvo != null) y.trechos[String(D.alvo)] = "vermelho"; });
Object.keys(y.trechos).forEach(function (D) { if (y.trechos[D]) y.cores[D] = j[y.trechos[D]]; });
return y;
}
function r(u, v) {
v = v || {}; var w = [], x = v.caixa || {}, y = f(u && u.pontos);
var z = y.filter(function (M) { return M.faixa === "alta"; }), A = y.filter(function (M) { return M.faixa === "baixa"; });
if (z.length) {
var B = Math.min.apply(null, z.map(function (M) { return M.pmax; })), C = Math.max.apply(null, z.map(function (M) { return g(M.cota, -Infinity); }));
w.push({ tipo: "vrp", elementos: z.map(function (M) { return M.famInst; }),
texto: "Pressão ALTA em " + z.map(function (M) { return M.famInst + " (" + h(M.pest) + " kPa > " + h(M.pmax) + " kPa)"; }).slice(0, 4).join(", ") + ": instale VÁLVULA REDUTORA DE PRESSÃO no início do ramal/coluna que alimenta esses pontos (abaixo da cota " + h(C) + " m), regulada para no máximo " + h(B) + " kPa na saída (NBR 5626:2020 6.9.4), com registro antes e depois e filtro a montante. Modelo: escolha pela ficha do fabricante (o catálogo da RA ainda não tem VRP — pendência).",
regulagem_kpa: B });
}
if (A.length) {
var D = g(v.subir, null), E = D != null && x.yb != null ? x.yb + D : null, F = g(x.cotaMax, 0) > 0 ? g(x.cotaMax, 0) : null;
var G = E != null && F != null && E > F + l;
if (E != null) w.push({ tipo: "subir", cotaMinima: E, subir: D, possivel: !G, elementos: [x.id],
texto: "Pressão BAIXA em " + A.map(function (M) { return M.famInst + " (" + h(M.pdin) + " < " + h(M.pmin) + " kPa)"; }).slice(0, 4).join(", ") + ": a cota MÍNIMA do fundo da caixa " + (x.id || "") + " é " + h(E) + " m (subir " + h(D) + " m)" + (G ? " — passa da cota máxima possível informada (" + h(F) + " m): use o pressurizador abaixo." : ".") });
var H = Math.max.apply(null, A.map(function (M) { return M.pmin * (1 + i.folgaMin) - M.pdin; })), I = n(H), J = g(v.vazao_ls, null);
if (v.cotaPiso == null) { var K = y.map(function (M) { return M.yPiso; }).filter(function (M) { return M != null && (x.yb == null || M < x.yb); }); if (K.length) v.cotaPiso = Math.max.apply(null, K); }
var L = s(J, I, x, v);
w.push(L);
}
return w;
}
function s(u, v, w, x) {
var y = u != null ? u * 3600 / 1000 : null, z = { tipo: "pressurizador", vazao_m3h: y, Hman_m: v, elementos: [w.id] };
var A = d(), B = null;
if (A && A.selecionar && y != null && y > 0) {
var C = g(w.yb, 0), D = g(w.H, 0);
try {
var E = x && x.cotaPiso != null ? x.cotaPiso : C;
var F = A.selecionar({ Q_m3h: y, Hnec: function () { return v; }, yEixo: function (G) { var H = G && G.conexoes && G.conexoes.succao; return E + (H && isFinite(Number(H.y)) ? Number(H.y) / 1000 : 0); }, NAmin: C, NAmax: C + D, hfSuc: function () { return 0; }, margemNpsh: null,
filtro: function (G) { return G && G.tipo !== "centrifuga"; } });
B = F && F.escolha;
} catch (G) { B = null; }
}
z.modelo = B ? { id: B.id, nome: B.nome, Qop_m3h: B.Qop, Hop_m: B.Hop, fonte: B.fonte } : null;
z.texto = "Se a caixa não puder subir: PRESSURIZADOR na saída da caixa para " + (y != null ? h(y) + " m³/h (" + h(u) + " L/s, vazão de projeto)" : "a vazão de projeto (rode o dimensionamento)") + " e +" + h(v) + " mca (o que falta no ponto pior até a faixa verde)" +
(B ? " — referência: " + B.nome + " (ponto de operação " + h(B.Qop) + " m³/h × " + h(B.Hop) + " m; ficha: " + (B.fonte || "catálogo") + "). Use o Corrigir do dimensionamento para modelar a instalação." : " — nenhum modelo do catálogo atende essa curva: pendência (consulte o fabricante).");
return z;
}
var t = { classificar: o, mapa: q, sugestoes: r, pressurizador: s, HEX: j, FAIXA: i };
if (typeof module !== "undefined" && module.exports) module.exports = t;
a.HidPressaoCores = t;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
