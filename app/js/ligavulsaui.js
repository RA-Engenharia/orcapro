/*RA:a0ad819f970bb0444d9633c9393e7b33:d2e702b8a823071cd3b2649a1f04a877*/
(function (a) {
"use strict";
function b(G, H) { if (a[G]) return a[G]; if (typeof require === "function") { try { return require(H); } catch (I) { } } return null; }
function c() { return b("LigAvulsa", "./ligavulsa.js"); }
function d() { return b("BimMetal", "./metalpeca.js"); }
function e(G, H) { if (G == null || !isFinite(G)) return "-"; H = H == null ? 2 : H; return (Math.round(G * Math.pow(10, H)) / Math.pow(10, H)).toFixed(H).replace(".", ","); }
function f(G) { return String(G == null ? "" : G).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function g() { var G = b("PerfisAco", "./perfisaco.js"), H = []; if (G) ["W", "GERDAU"].forEach(function (I) { (G.listar(I) || []).forEach(function (J) { if (/^W|^HP/.test(J)) H.push([J, J]); }); }); return H; }
function h() {
var G = b("AcoMateriais", "./acomateriais.js"), H = [];
if (G) G.ACOS.forEach(function (I) { if (I.tipo === "perfil") H.push([I.id, I.id + " (fy " + I.fy + " MPa)"]); });
return H;
}
function i() { var G = [["auto", "Automática (a 1ª sugerida)"]]; var H = c(); if (H) G = G.concat(H.tipologias()); return G; }
var j = [
{ k: "sit", rotulo: "Encontro", tipo: "sel", opcoes: [["vp-mesa", "Viga na mesa do pilar"], ["vp-alma", "Viga na alma do pilar"], ["vv", "Viga apoiada em viga"], ["emenda", "Emenda de viga"]], padrao: "vp-mesa", grupo: "Ligação" },
{ k: "viga", rotulo: "Perfil da viga", tipo: "sel", opcoes: g, padrao: "W310X38.7", grupo: "Ligação" },
{ k: "apoio", rotulo: "Perfil do apoio (pilar ou viga)", tipo: "sel", opcoes: g, padrao: "W200X35.9", grupo: "Ligação", ajuda: "Na emenda, não é usado." },
{ k: "aco", rotulo: "Aço dos perfis", tipo: "sel", opcoes: h, padrao: "ASTM A572 Gr.50", grupo: "Ligação" },
{ k: "rigido", rotulo: "Nó", tipo: "sel", opcoes: [["nao", "Rotulado (só força)"], ["sim", "Rígido (passa momento)"]], padrao: "nao", grupo: "Ligação" },
{ k: "tipologia", rotulo: "Tipo de ligação", tipo: "sel", opcoes: i, padrao: "auto", grupo: "Ligação" },
{ k: "campo", rotulo: "Na obra", tipo: "sel", opcoes: [["sim", "Só parafusada (solda só na fábrica)"], ["nao", "Aceita solda na obra"]], padrao: "sim", grupo: "Ligação" },
{ k: "topo", rotulo: "Pilar", tipo: "sel", opcoes: [["continua", "Continua acima da viga"], ["termina", "Termina na viga"]], padrao: "continua", grupo: "Geometria" },
{ k: "topos", rotulo: "Viga em viga: topos", tipo: "sel", opcoes: [["alinhados", "Alinhados (com recorte)"], ["baixa", "Secundária mais baixa"]], padrao: "alinhados", grupo: "Geometria" },
{ k: "desnivel", rotulo: "Desnível da secundária", un: "mm", tipo: "num", padrao: "100", grupo: "Geometria" }
];
var k = [
{ k: "V", rotulo: "Força cortante de cálculo", un: "kN", tipo: "num", padrao: "80", grupo: "Esforços na ligação (combinação última)" },
{ k: "M", rotulo: "Momento de cálculo", un: "kN·m", tipo: "num", padrao: "0", grupo: "Esforços na ligação (combinação última)" },
{ k: "N", rotulo: "Força axial de cálculo (tração +)", un: "kN", tipo: "num", padrao: "0", grupo: "Esforços na ligação (combinação última)" }
];
function l(G) {
var H = d(), I = [];
function J(K, L) { H.solidos(K).forEach(function (M) { if (M.poli && M.poli.length >= 3) I.push({ s: M, classe: L }); }); }
(G.membros || []).forEach(function (K) { J(K, "membro"); });
if (G.geo) { (G.geo.pecas || []).forEach(function (K) { J(K, "ligacao"); }); (G.geo.parafusos || []).forEach(function (K) { J(K, "parafuso"); }); }
return I;
}
function m(G) {
var H = (G.geo && G.geo.parafusos) || [], I = [0, 0, 0];
if (!H.length) return [1.2, 4, 0];
H.forEach(function (J) { I[0] += J.cx; I[1] += J.cy; I[2] += J.cz; });
return [I[0] / H.length, I[1] / H.length, I[2] / H.length];
}
var n = { membro: "#8a949e", ligacao: "#d97a1e", parafuso: "#27303a" };
function o(G) {
var H = G && G.dados; if (!H) return null;
var I = m(H), J = l(H).map(function (N) {
return { tipo: "malha3", poli: N.s.poli, furos: N.s.furos, z0: N.s.z0, z1: N.s.z1, ponto: N.s.ponto, off: I, cor: N.s.detalhe ? "#4a545f" : n[N.classe], grupo: "solo" };
});
var K = H.entrada, L = [], M = [];
if (K.V > 0) L.push({ x: 35, y: 30, z: 0, dir: [0, -1, 0], texto: "V = " + e(K.V, 0) + " kN" });
if (K.N) L.push({ x: K.N > 0 ? 165 : 122, y: 0, z: 0, dir: [K.N > 0 ? 1 : -1, 0, 0], texto: "N = " + e(K.N, 0) + " kN" });
if (K.M > 0) M.push({ x: 45, y: -35, z: 0, texto: "M = " + e(K.M, 0) + " kN·m" });
return { barras: [], solidos: J, cargas: L, rotulos: M };
}
function p(G, H, I) {
var J = l(G), K = m(G), L = H[0], M = H[1], N = H[2] || 1, O = [], P = [1e9, 1e9], Q = [-1e9, -1e9];
function R(ea, fa, ga, ha) { var ia = ea.ponto(fa, ga, ha), ja = (ia[L] - K[L]) * 1000, ka = (ia[M] - K[M]) * 1000 * N; return [ja, ka]; }
function S(ea, fa, ga, ha) { O.push([ea, fa, ga, ha]); }
function T(ea, fa, ga, ha) { for (var ia = 0; ia < fa.length; ia++) S(R(ea, fa[ia][0], fa[ia][1], ga), R(ea, fa[(ia + 1) % fa.length][0], fa[(ia + 1) % fa.length][1], ga), ha); }
function U(ea, fa) {
var ga = ea[(fa + ea.length - 1) % ea.length], ha = ea[fa], ia = ea[(fa + 1) % ea.length];
var ja = Math.atan2(ia[1] - ha[1], ia[0] - ha[0]) - Math.atan2(ha[1] - ga[1], ha[0] - ga[0]); ja = Math.abs(Math.atan2(Math.sin(ja), Math.cos(ja))); return ja > 0.45;
}
J.forEach(function (ea) {
var fa = ea.s; if (fa.detalhe) return;
T(fa, fa.poli, fa.z0, ea.classe); T(fa, fa.poli, fa.z1, ea.classe);
fa.poli.forEach(function (ga, ha) { if (U(fa.poli, ha)) S(R(fa, ga[0], ga[1], fa.z0), R(fa, ga[0], ga[1], fa.z1), ea.classe); });
if (ea.classe === "ligacao") (fa.furos || []).forEach(function (ga) { T(fa, ga, fa.z0, "furo"); });
});
O.forEach(function (ea) { [ea[0], ea[1]].forEach(function (fa) { if (ea[2] !== "membro") { P[0] = Math.min(P[0], fa[0]); P[1] = Math.min(P[1], fa[1]); Q[0] = Math.max(Q[0], fa[0]); Q[1] = Math.max(Q[1], fa[1]); } }); });
if (P[0] > Q[0]) { P = [-300, -300]; Q = [300, 300]; }
var V = 0.9 * Math.max(Q[0] - P[0], Q[1] - P[1], 200);
P = [P[0] - V, P[1] - V]; Q = [Q[0] + V, Q[1] + V];
var W = Q[0] - P[0], X = Q[1] - P[1], Y = 560 / Math.max(W, X * 1.25), Z = W * Y, _ = X * Y;
var $ = function (ea) { return ((ea - P[0]) * Y).toFixed(1); }, aa = function (ea) { return ((Q[1] - ea) * Y + 24).toFixed(1); };
var ba = { membro: ["#4b5563", 1], ligacao: ["#b45309", 1.6], parafuso: ["#111827", 1], furo: ["#111827", 0.8] };
var ca = "c" + I.length + Math.round(Z);
var da = '<svg viewBox="0 0 ' + Math.round(Z) + " " + Math.round(_ + 30) + '" style="max-width:560px;display:block;margin:auto" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
da += '<defs><clipPath id="' + ca + '"><rect x="0" y="24" width="' + Math.round(Z) + '" height="' + Math.round(_) + '"/></clipPath></defs><g clip-path="url(#' + ca + ')" fill="none">';
["membro", "ligacao", "parafuso", "furo"].forEach(function (ea) {
var fa = "";
O.forEach(function (ga) { if (ga[2] === ea) fa += "M" + $(ga[0][0]) + " " + aa(ga[0][1]) + "L" + $(ga[1][0]) + " " + aa(ga[1][1]); });
if (fa) da += '<path d="' + fa + '" stroke="' + ba[ea][0] + '" stroke-width="' + ba[ea][1] + '"/>';
});
return da + '</g><text x="4" y="14" font-size="12" fill="#222">' + f(I) + "</text></svg>";
}
function q(G, H) {
var I = G.metal, J = I.contorno.map(function (ja) { return Array.isArray(ja) ? ja : [ja.u, ja.v]; });
var K = J.map(function (ja) { return ja[0] * 1000; }), L = J.map(function (ja) { return ja[1] * 1000; });
var M = Math.min.apply(null, K), N = Math.max.apply(null, K), O = Math.min.apply(null, L), P = Math.max.apply(null, L);
var Q = N - M, R = P - O, S = Math.min(260 / Q, 300 / R), T = 420, U = 90, V = 40, W = R * S + V + 70;
var X = function (ja) { return (U + (ja - M) * S).toFixed(1); }, Y = function (ja) { return (V + (P - ja) * S).toFixed(1); };
var Z = '<svg viewBox="0 0 ' + T + " " + Math.round(W) + '" style="max-width:420px;display:block;margin:auto" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
Z += '<polygon points="' + J.map(function (ja) { return X(ja[0] * 1000) + "," + Y(ja[1] * 1000); }).join(" ") + '" fill="#f6e7d4" stroke="#222"/>';
function _(ja, ka, la, ma, na) { return '<text x="' + ja + '" y="' + ka + '" font-size="11" fill="#222"' + (ma ? ' text-anchor="' + ma + '"' : "") + (na ? ' transform="rotate(-90 ' + ja + " " + ka + ')"' : "") + ">" + f(la) + "</text>"; }
function $(ja, ka, la, ma) { return '<line x1="' + ja + '" y1="' + ka + '" x2="' + la + '" y2="' + ma + '" stroke="#555" stroke-width="0.8"/>'; }
var aa = {}, ba = {}, ca = null;
(I.furos || []).forEach(function (ja) {
var ka = ja.u * 1000, la = ja.v * 1000; ca = ja.d; aa[Math.round(ka)] = ka; ba[Math.round(la)] = la;
Z += '<circle cx="' + X(ka) + '" cy="' + Y(la) + '" r="' + Math.max(2, ja.d / 2 * S).toFixed(1) + '" fill="#fff" stroke="#222"/>';
});
function da(ja, ka, la) { var ma = [ka].concat(Object.keys(ja).map(function (na) { return ja[na]; }).sort(function (na, oa) { return na - oa; })); ma.push(la); return ma; }
var ea = da(aa, M, N), fa = da(ba, O, P), ga = V + R * S + 14, ha = U - 14, ia;
Z += $(X(M), ga, X(N), ga) + $(ha, Y(O), ha, Y(P));
for (ia = 0; ia < ea.length; ia++) Z += $(X(ea[ia]), ga - 4, X(ea[ia]), ga + 4);
for (ia = 0; ia < fa.length; ia++) Z += $(ha - 4, Y(fa[ia]), ha + 4, Y(fa[ia]));
for (ia = 1; ia < ea.length; ia++) Z += _(((+X(ea[ia]) + +X(ea[ia - 1])) / 2).toFixed(1), ga + 14, e(ea[ia] - ea[ia - 1], 0), "middle");
for (ia = 1; ia < fa.length; ia++) Z += _(ha - 6, ((+Y(fa[ia]) + +Y(fa[ia - 1])) / 2).toFixed(1), e(fa[ia] - fa[ia - 1], 0), "middle", true);
Z += _((U + Q * S / 2).toFixed(1), ga + 30, "total " + e(Q, 0), "middle") + _(20, (V + R * S / 2).toFixed(1), "total " + e(R, 0), "middle", true);
Z += _(4, 14, "Chapa " + H + " — " + (I.papel || "chapa") + " · t = " + e(I.t * 1000, 1) + " mm · " + I.aco);
Z += _(4, 28, ((I.furos || []).length ? I.furos.length + " furos Ø " + e(ca || 0, 1) + " mm (cotas em mm)" : "sem furos (cotas em mm)"));
return Z + "</svg>";
}
function r(G) { return ((G.geo && G.geo.pecas) || []).filter(function (H) { return H.metal.kind === "chapa" && H.metal.contorno; }); }
function s(G) {
var H = G.dados, I = [];
if (!H.geo) return I;
I.push({ titulo: "Elevação da ligação", svg: p(H, [0, 1], "Elevação") });
I.push({ titulo: "Vista lateral", svg: p(H, [2, 1], "Vista lateral") });
I.push({ titulo: "Planta", svg: p(H, [0, 2, -1], "Planta") });
r(H).forEach(function (J, K) { I.push({ titulo: "Detalhe da chapa " + (K + 1), svg: q(J, K + 1) }); });
return I;
}
function t(G) {
var H = {};
((G.geo && G.geo.parafusos) || []).forEach(function (I) { var J = I.metal, K = J.id + " · " + (J.classe || "") + " · " + e(J.Lmm, 0) + " mm"; H[K] = (H[K] || 0) + 1; });
return Object.keys(H).map(function (I) { return ["Parafuso " + I, H[I] + " un (com porca e arruela)"]; });
}
function u(G) {
var H = t(G), I = 0;
((G.geo && G.geo.pecas) || []).forEach(function (J) {
var K = J.metal; I += J.massa || 0;
if (K.kind === "chapa") H.push([(K.papel || "Chapa") + " t = " + e(K.t * 1000, 1) + " mm (" + K.aco + ")", e(J.massa, 2) + " kg"]);
else H.push([(K.papel || "Peça") + " " + ((K.perfil && K.perfil.cat) || "") + " · " + e(K.L * 1000, 0) + " mm", e(J.massa, 2) + " kg"]);
});
if (H.length) H.push(["Aço das chapas e cantoneiras", e(I, 1) + " kg"]);
return H;
}
function v(G) { return '<table class="nc-tab"><tbody>' + G.map(function (H) { return "<tr><td>" + f(H[0]) + "</td><td>" + f(H[1]) + "</td></tr>"; }).join("") + "</tbody></table>"; }
function w(G) {
return '<table class="nc-tab"><thead><tr><th>Tipo de ligação</th><th>Resultado</th><th>Uso</th></tr></thead><tbody>' + G.opcoes.map(function (H) {
return "<tr><td>" + (H.escolhida ? "<b>" : "") + f(H.nome) + (H.escolhida ? " (mostrada)</b>" : "") + "</td><td>" + (H.semAxial ? "sem conta com força axial" : H.passa ? "passa" : "não passa") + "</td><td>" + (H.razao != null && isFinite(H.razao) ? e(H.razao * 100, 0) + " %" : "-") + "</td></tr>";
}).join("") + "</tbody></table>";
}
function x(G) {
var H = G.dados;
var I = "<h4>Parafusos, chapas e cantoneiras</h4>" + v(u(H)) + "<h4>Outras tipologias para este encontro</h4>" + w(H);
if (H.conferencia.length) I += "<h4>Avisos de distância (NBR 8800)</h4><ul>" + H.conferencia.map(function (J) { return "<li>" + f(J) + "</li>"; }).join("") + "</ul>";
return I;
}
function y(G) {
var H = G.dados, I = H.geo ? H.geo.parafusos.length : 0;
var J = [["Tipo", H.nome], ["Uso", H.razao != null && isFinite(H.razao) ? e(H.razao * 100, 0) + " %" : "-"], ["Parafusos", String(I)]];
return '<div class="nc-destaques">' + J.map(function (K) { return "<div><span>" + f(K[0]) + "</span><b>" + f(K[1]) + "</b></div>"; }).join("") + "</div>";
}
function z() {
return '<div class="nc-legenda"><span><i style="width:12px;background:' + n.membro + '"></i> perfis</span><span><i style="width:12px;background:' + n.ligacao + '"></i> chapas e cantoneiras da ligação</span><span><i style="width:12px;background:' + n.parafuso + ';box-shadow:0 0 0 1px #8a949e"></i> parafusos</span></div><p class="nc-vazio">As mesmas peças que o Aplicar coloca no modelo, com furos, porcas e arruelas.</p>';
}
function A(G) {
var H = G.dados, I = H.entrada;
return { titulo: "Ligação parafusada — " + H.nome, figuras: s(G), tituloQuantidades: "Parafusos, chapas e cantoneiras",
secoes: [{ titulo: "Tipologias avaliadas", html: w(H).replace('class="nc-tab"', 'class="t"') }],
quantitativos: u(H),
fontes: ["ABNT NBR 8800:2008 (parafusos, chapas, distâncias) e prática corrente onde indicado em cada verificação.", "Os itens sem verificação aparecem como pendência."] };
}
var B = {
id: "lig-avulsa", titulo: "Ligação parafusada", chave: "raerp:metalica:",
dados: j, cargas: k,
entrada: function (G) { var H = {}; for (var I in G) H[I] = G[I]; return H; },
calcular: function (G) { return c().calcular(G); },
resumo: y, detalhe: x,
cena: o, legenda3d: z,
opcoes3d: [["cargas", "Esforços", true]],
figuras: s, memorial: A,
docsTexto: "Memorial com verificações, vistas, detalhe cotado de cada chapa, parafusos e tipologias avaliadas."
};
function C() { try { var G = a.BimDisciplinas; return !(G && typeof G.trancada === "function" && G.trancada("metalica")); } catch (H) { return true; } }
function D() {
if (!C()) { try { a.BimShell.status("A disciplina Metálica não está liberada nesta licença."); } catch (G) { } return null; }
return a.NativCalcUI ? a.NativCalcUI.abrir(B) : null;
}
function E(G) {
var H = a.BimRibbon; if (!H || !G) return false;
H.acrescentar("metalica", "Metálica & Mecânica", "Calcular", [
{ id: "met-lig-avulsa", rotulo: "Ligação parafusada", icone: "link", grande: true, dica: "Dimensiona e detalha uma ligação parafusada sem precisar do modelo: escolha os perfis e os esforços. 3D, vistas, chapas cotadas e memorial." }]);
G["met-lig-avulsa"] = function () { D(); return true; };
return true;
}
var F = { LIG: B, abrir: D, cena: o, figuras: s, chapaSvg: q, registrar: E };
a.LigAvulsaUI = F;
if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
