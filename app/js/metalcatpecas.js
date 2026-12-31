/*RA:91b37d0a41baa09628b70a884304c2b6:189780853ddbcb84fca92a29242471ba*/
(function (a) {
"use strict";
function b(J, K) {
if (a[J]) return a[J];
if (typeof require === "function") { try { return require(K); } catch (L) {} }
return null;
}
function c() { return b("BimMetal", "./metalpeca.js"); }
function d() { return b("AcoFechamentos", "./acofechamentos.js"); }
function e() { return b("AcoCatalogoBR", "./acocatalogobr.js"); }
function f(J, K) { if (J == null || J === "") return K; var L = Number(J); return isFinite(L) ? L : K; }
function g(J) { return typeof J === "number" && isFinite(J); }
function h(J) { return Math.round(J * 1e6) / 1e6; }
function i(J) { return String(J == null ? "" : J).replace(/[&<>"']/g, function (K) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[K]; }); }
function j(J, K) { if (!g(J)) return "—"; K = K == null ? 2 : K; var L = (Math.round(J * Math.pow(10, K)) / Math.pow(10, K)).toFixed(K); if (L.indexOf(".") >= 0) L = L.replace(/0+$/, "").replace(/\.$/, ""); return L.replace(".", ","); }
var k = {
ananda: { fabricante: "Ananda Metais", documento: "Catálogo Telhas / Telhas EXP Ananda Express (22 p.)", url: "https://famsteel.com.br/blog/wp-content/uploads/2016/12/catalogo-ananda-telhas.pdf", acesso: "2026-10-12" },
eternit: { fabricante: "Eternit", documento: "Catálogo Técnico Telhas Metálicas (16 p.)", url: "https://api.aecweb.com.br/cls/catalogos/eternit/catalogo_telhas_metalicas.pdf", acesso: "2026-10-12" },
isoeste: { fabricante: "Kingspan Isoeste", documento: "Catálogo de Produtos PT-BR, versão 2 de 21.09.2026 (33 p. em página dupla)", url: "https://downloads.kingspan-isoeste.com.br/catalogos/Kingspan-Isoeste-Cat%C3%A1logo-de-Produtos-PT-BR.pdf", acesso: "2026-10-14" },
galvisteel: { fabricante: "Galvisteel", documento: "Catálogo Técnico (38 p.)", url: "https://www.galvisteel.com.br/pdf/catalogo-tecnico.pdf", acesso: "2026-10-14" }
};
function l(J, K, L) { var M = k[J]; return { fabricante: M.fabricante, documento: M.documento, url: M.url, acesso: M.acesso, pagina: String(K), figura: L }; }
var m = {
"eternit-tmtp25": { tipo: "trapezoidal", nome: "TMTP-25", passo: 169.66, topo: 24, vale: 103, h: 23, hFicha: 26, util: 1000, total: 1048, fonte: l("eternit", 7, "seção cotada da Telha Trapezoidal 25 (TMTP-25): 1000 / 1048, 169,66, 24, 103, 26") },
"eternit-tmtp40": { tipo: "trapezoidal", nome: "TMTP-40", passo: 196, topo: 32, vale: 96, h: 37, util: 980, total: 1040, fonte: l("eternit", 8, "seção cotada da Telha Trapezoidal 40 (TMTP-40): 980 / 1040, 196, 32, 96, 37") },
"eternit-tmtp120": { tipo: "trapezoidal", nome: "TMTP-120", passo: 455, topo: 30, vale: 245, h: 120, util: 910, total: 957, fonte: l("eternit", 9, "seção cotada da Telha Trapezoidal 120 (TMTP-120): 910 / 957, 455, 30, 245 / 210, 120") },
"eternit-tmto17": { tipo: "ondulada", nome: "TMTO-17", passo: 75.77, h: 18, util: 985, total: 1087, fonte: l("eternit", 6, "seção cotada da Telha Ondulada 17 (TMTO-17): 985 / 1087, 75,77, 18") },
"ananda-at25-1020": { tipo: "trapezoidal", nome: "AT 25/1020", passo: 170, topo: 25, vale: 110, h: 23, util: 1020, total: 1061, fonte: l("ananda", 6, "seção cotada da AT 25/1020: 1020 / 1061, 170, 25, 110 / 60, 23") },
"ananda-at35-1050": { tipo: "trapezoidal", nome: "AT 35/1050", passo: 350, topo: 25, vale: 271, h: 34, util: 1050, total: 1100, fonte: l("ananda", 6, "seção cotada da AT 35/1050: 1050 / 1100, 350, 25, 271 / 79, 34") },
"ananda-at40-980": { tipo: "trapezoidal", nome: "AT 40/980", passo: 196, topo: 32, vale: 96, h: 37, util: 980, total: 1042, fonte: l("ananda", 7, "seção cotada da AT 40/980: 980 / 1042, 196, 32, 96 / 100, 37") },
"ananda-at100-950": { tipo: "trapezoidal", nome: "AT 100/950", passo: 483, topo: 27, vale: 296, h: 94, util: 966, total: 1012, fonte: l("ananda", 7, "seção cotada da AT 100/950: 966 / 1012, 483, 27, 296 / 187, 94") },
"ananda-at17-980": { tipo: "ondulada", nome: "AT 17/980", passo: 76, h: 18, util: 985, fonte: l("ananda", 7, "seção cotada da AT 17/980 (ondulada): passo 76, altura 18") },
"isoeste-standard-tp40": { tipo: "trapezoidal", nome: "TP-40", passo: 196, topo: 32, vale: 100, h: 37, hFicha: 36, util: 980, total: 1032, fonte: l("isoeste", 26, "seção cotada da Trapezoidal TP-40: 980 / 1032, 196, 32, 100, 36") },
"isoeste-standard-ond17": { tipo: "ondulada", nome: "OND-17", passo: 77, h: 17, util: 995, total: 1092, fonte: l("isoeste", 26, "seção cotada da Ondulada OND-17: 995 / 1092, passo 77, altura 17") },
"galvisteel-ga25-1020": { tipo: "trapezoidal", nome: "GA 25/1020", passo: 171, topo: 25, vale: 111, h: 25, util: 1020, total: 1051, fonte: l("galvisteel", 7, "seção cotada da GA 25/1020: 1020 / 1051, 171, 25, 111 / 60, 25") },
"galvisteel-ga35-1050": { tipo: "trapezoidal", nome: "GA 35/1050", passo: 350, topo: 25, vale: 270, h: 35, util: 1050, total: 1100, fonte: l("galvisteel", 8, "seção cotada da GA 35/1050: 1050 / 1100, 350, 25, 270 / 80, 35") },
"galvisteel-ga40-980": { tipo: "trapezoidal", nome: "GA 40/980", passo: 195, topo: 35, vale: 100, h: 40, util: 980, total: 1032, fonte: l("galvisteel", 9, "seção cotada da GA 40/980: 980 / 1032, 195, 35, 100 / 95, 40") }
};
var n = {
"regional": "a ficha da Regional traz só a largura total, a largura útil e a altura da onda — não traz o passo nem a largura da crista",
"isoeste-standard-tp100": "a ficha traz passo 476, crista 27 e altura 97, mas não a largura da base da crista nem a do fundo",
"galvisteel-ga100-950": "a ficha traz crista 27, altura 100 e largura útil 950, sem o passo e sem a largura do fundo",
"ananda-at40-1020": "o catálogo do fabricante não traz o desenho cotado da seção desta telha"
};
var o = {
"sanduiche": "telha sanduíche: a ficha dá só a espessura do núcleo isolante; o desenho precisa do material e da densidade do núcleo, que não são aço",
"zipada": "telha zipada: a ficha traz a largura útil, a total e a altura, sem o contorno da aba e da costura"
};
function p(J) {
var K = String(J.produto || ""), L = String(J.grupo || "");
if (n[K]) return n[K];
if (/^regional-/.test(K)) return n.regional;
if (o[L]) return o[L];
return "a ficha não traz a seção cotada (passo e largura da crista)";
}
var q = {};
function r(J, K) {
var L = J.length, M = [], N = [], O = [], P, Q, R;
for (P = 0; P + 1 < L; P++) { Q = [J[P + 1][0] - J[P][0], J[P + 1][1] - J[P][1]]; R = Math.sqrt(Q[0] * Q[0] + Q[1] * Q[1]) || 1; M.push([-Q[1] / R, Q[0] / R]); }
for (P = 0; P < L; P++) {
var S = J[P], T = M[Math.max(0, P - 1)], U = M[Math.min(M.length - 1, P)], V = (P === 0 || P === L - 1), W = 1 + T[0] * U[0] + T[1] * U[1], X = V ? 1 : 1 / Math.max(W, 1e-6);
var Y = V ? (P === 0 ? U[0] : T[0]) : (T[0] + U[0]) * X, Z = V ? (P === 0 ? U[1] : T[1]) : (T[1] + U[1]) * X;
N.push([S[0] + Y * K / 2, S[1] + Z * K / 2]); O.push([S[0] - Y * K / 2, S[1] - Z * K / 2]);
}
return N.concat(O.reverse());
}
function s(J) {
var K = J.passo, L = Math.max(1, Math.round(J.n)), M = (J.h - J.t) / 2, N = -M, O = [], P;
if (J.tipo === "ondulada") {
var Q = 8; for (P = 0; P <= L * Q; P++) O.push([K * P / Q, M * Math.cos(2 * Math.PI * P / Q)]);
return O;
}
var R = (K - J.topo - J.vale) / 2;
O.push([0, M]);
for (P = 0; P < L; P++) { var S = P * K; O.push([S + J.topo / 2, M], [S + J.topo / 2 + R, N], [S + J.topo / 2 + R + J.vale, N], [S + K - J.topo / 2, M]); }
O.push([L * K, M]);
return O;
}
function t(J) {
var K = f(J && J.t, 0), L = f(J && J.passo, 0), M = f(J && J.h, 0), N = f(J && J.n, 0), O = J && J.tipo === "ondulada" ? "ondulada" : "trapezoidal";
var P = f(J && J.topo, 0), Q = f(J && J.vale, 0);
if (!(K > 0 && L > 0 && M > 2 * K && N >= 1)) return { ok: false, motivo: "Telha: passo, altura da onda, espessura e número de passos incoerentes." };
if (O === "trapezoidal" && !(P > 0 && Q > 0 && P + Q < L)) return { ok: false, motivo: "Telha trapezoidal: a crista e o fundo não cabem no passo." };
var R = [O, L, P, Q, M, K, Math.round(N)].join("|");
if (q[R]) return q[R];
var S = r(s({ tipo: O, passo: L, topo: P, vale: Q, h: M, t: K, n: N }), K);
var T = Infinity, U = -Infinity, V = Infinity, W = -Infinity, X;
for (X = 0; X < S.length; X++) { if (S[X][0] < T) T = S[X][0]; if (S[X][0] > U) U = S[X][0]; if (S[X][1] < V) V = S[X][1]; if (S[X][1] > W) W = S[X][1]; }
var Y = (T + U) / 2, Z = (V + W) / 2;
S = S.map(function (ea) { return [h(ea[0] - Y), h(ea[1] - Z)]; });
var _ = 0, $ = 0;
for (X = 0; X < S.length; X++) { var aa = S[X], ba = S[(X + 1) % S.length]; _ += aa[0] * ba[1] - ba[0] * aa[1]; $ += Math.sqrt((ba[0] - aa[0]) * (ba[0] - aa[0]) + (ba[1] - aa[1]) * (ba[1] - aa[1])); }
if (_ < 0) S = S.reverse();
var ca = (J.cat ? "Telha " + String(J.cat) : "Telha " + (O === "ondulada" ? "ondulada" : "trapezoidal") + " " + j(M * 1000, 0) + " mm") + " (" + j(K * 1000, 2) + " mm)";
var da = { ok: true, forma: "telha", contorno: S, furos: [], area: Math.abs(_) / 2, perimetro: $, larg: U - T, alt: W - V, rotulo: ca };
q[R] = da;
return da;
}
function u(J) { return String(J == null ? "" : J).replace(/^telha:/, ""); }
function v(J) {
var K = d(), L = u(J), M = K && K.obter ? K.obter(L) : null;
if (!M || !K.TIPOS_TELHA || !K.TIPOS_TELHA[M.grupo]) return { ok: false, motivo: "Telha fora do catálogo: " + L + "." };
var N = m[M.produto];
if (!N) return { ok: false, motivo: p(M), produto: M.produto };
var O = f(M.espessura, 0) / 1000;
if (!(O > 0)) return { ok: false, motivo: "a ficha não traz a espessura da chapa desta telha", produto: M.produto };
var P = g(M.alturaOnda) && M.alturaOnda > 0 ? M.alturaOnda : N.h;
var Q = Math.max(1, Math.round(N.util / N.passo));
var R = { forma: "telha", tipo: N.tipo, passo: h(N.passo / 1000), topo: N.topo ? h(N.topo / 1000) : 0, vale: N.vale ? h(N.vale / 1000) : 0, h: h(P / 1000), t: h(O), n: Q, cat: L };
return { ok: true, motivo: "", produto: M.produto, secaoId: M.produto, secao: N, perfil: R, larguraDesenhada: h(Q * N.passo / 1000), larguraUtil: N.util / 1000 };
}
function w(J) {
J = J || {};
var K = c(); if (!K) return { erro: "O motor das peças (js/metalpeca.js) não carregou." };
var L = v(J.telhaId); if (!L.ok) return { erro: "Telha sem desenho 3D: " + L.motivo + "." };
var M = f(J.L, 1);
var N = K.perfil({ perfil: L.perfil, L: M, origem: J.origem || [0, 0, 0], ex: J.ex || [1, 0, 0], ey: J.ey || [0, 1, 0], papel: "Telha", aco: "Aço revestido (galvanizado ou galvalume)" });
if (N && !N.erro) { N.metal.fabricante = L.secao.fonte.fabricante; N.metal.fonteSecao = L.secao.fonte.documento + ", p. " + L.secao.fonte.pagina; }
return N;
}
function x() { var J = e(); return J && J.apoios ? J.apoios().produtos || [] : []; }
function y(J) {
J = J || {};
var K = c(); if (!K) return { erro: "O motor das peças (js/metalpeca.js) não carregou." };
var L = String(J.produtoId || "").replace(/^apoio:/, ""), M = x().filter(function (Q) { return Q.id === L; })[0];
if (!M) return { erro: "Apoio fora do catálogo: " + L + "." };
var N = Math.max(0, Math.min((M.dimensoes || []).length - 1, Math.round(f(J.i, 0)))), O = (M.dimensoes || [])[N];
if (!O || !(f(O.a_mm, 0) > 0 && f(O.b_mm, 0) > 0 && f(O.h_mm, 0) > 0)) return { erro: "A ficha do apoio não traz largura, comprimento e espessura." };
var P = K.chapa({ origem: J.origem || [0, 0, 0], ex: J.ex || [1, 0, 0], ey: J.ey || [0, 0, -1], t: O.h_mm / 1000, ret: { L: O.b_mm / 1000, B: O.a_mm / 1000 }, papel: "Apoio de neoprene", aco: "Neoprene (elastômero)" });
if (P && !P.erro) {
P.metal.rho = 1250; P.metal.mat = "neoprene"; P.metal.fabricante = M.fabricante; P.metal.codigo = O.codigo || ""; P.metal.fonteSecao = "Rothoblaas, ficha técnica NEO (PT) de 11/09/2026, páginas NEO-01 e NEO-02";
K.recalc(P);
}
return P;
}
function z(J, K) { try { if (a.UI && a.UI.toast) a.UI.toast(J, K || "info", 6000); } catch (L) {} }
function A() { var J = a.BimMetalUI; return J && J.novoId ? J.novoId() : "met-" + Date.now().toString(36) + "-" + Math.round(Math.random() * 1e6).toString(36); }
function B(J, K) {
K = K || {};
var L = a.BIM; if (!L || !L.editarLote) { z("Abra o modelo 3D (aba BIM) para colocar a peça.", "aviso"); return false; }
var M = null; try { M = L.editarEstado ? L.editarEstado() : null; } catch (V) { M = null; }
var N = 0, O = 0, P = 0, Q = false;
((M && M.estado && M.estado.caixas) || []).forEach(function (V) {
if (!V || !isFinite(V.cx) || !isFinite(V.cz)) return;
var W = V.cx + (V.comprimento || 0) / 2, X = V.cz - (V.espessura || 0) / 2, Y = V.cy - (V.altura || 0) / 2;
if (!Q) { N = W; O = X; P = Y; Q = true; } else { if (W > N) N = W; if (X < O) O = X; if (Y < P) P = Y; }
});
var R = [N + (Q ? 1 : 0), P, O], S;
if (/^apoio:/.test(String(J))) S = y({ produtoId: J, i: K.i, origem: R, ex: [1, 0, 0], ey: [0, 0, -1] });
else S = w({ telhaId: J, L: K.L || 3, origem: [R[0], R[1], R[2]], ex: [1, 0, 0], ey: [0, 1, 0] });
if (!S || S.erro) { z((S && S.erro) || "Não deu para desenhar a peça.", "aviso"); return false; }
var T = A(), U = !!L.editarLote({ op: "lote", id: "cat-" + T, origem: "metal-catalogo", pedido: "Peça 3D do Catálogo BR: " + J, ops: [{ op: "criar", id: T, caixa: S }] });
z(U ? "Peça colocada ao lado do modelo (mova para o lugar)." : "O modelo não aceitou a peça.", U ? "ok" : "aviso");
return U;
}
function C() {
var J = e(), K = J && J.telhas ? J.telhas() : [], L = {}, M = 0;
K.forEach(function (N) { var O = v(N.id); if (O.ok) M++; else L[O.motivo] = (L[O.motivo] || 0) + 1; });
return { total: K.length, comTresD: M, semTresD: K.length - M, porMotivo: L };
}
var D = "#1d2733", E = "#c5d0dc", F = "#4f6275", G = "#8a94a3";
function H(J) {
var K = v(J); if (!K.ok) return "";
var L = t(K.perfil); if (!L.ok) return "";
var M = 520, N = 170, O = 20, P = 20, Q = 46, R = 44, S = M - O - P, T = N - Q - R;
var U = Math.min(S / L.larg, T / Math.max(L.alt, 1e-6)), V = M / 2, W = Q + T / 2;
function X(da) { return Math.round((V + da * U) * 100) / 100; }
function Y(da) { return Math.round((W - da * U) * 100) / 100; }
var Z = "M" + L.contorno.map(function (da) { return X(da[0]) + " " + Y(da[1]); }).join("L") + "Z";
var _ = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + M + " " + N + '" width="' + M + '" role="img" aria-label="Seção cotada da telha">',
'<rect x="0.5" y="0.5" width="' + (M - 1) + '" height="' + (N - 1) + '" rx="8" fill="#ffffff" stroke="#d9dee5"/>',
'<text x="' + (M / 2) + '" y="16" font-size="11" font-weight="600" font-family="sans-serif" fill="' + D + '" text-anchor="middle">' + i(K.secao.fabricante || K.secao.fonte.fabricante) + " — " + i(K.secao.nome) + "</text>",
'<path d="' + Z + '" fill="' + E + '" stroke="' + F + '" stroke-width="1" stroke-linejoin="round"/>'];
var $ = X(-L.larg / 2), aa = X(L.larg / 2), ba = Y(-L.alt / 2) + 22;
_.push('<line x1="' + $ + '" y1="' + ba + '" x2="' + aa + '" y2="' + ba + '" stroke="' + D + '" stroke-width="0.7"/>');
_.push('<text x="' + M / 2 + '" y="' + (ba + 13) + '" font-size="10" font-family="sans-serif" fill="' + D + '" text-anchor="middle">largura desenhada ' + j(K.larguraDesenhada * 1000, 0) + " mm (útil da ficha " + j(K.larguraUtil * 1000, 0) + " mm)</text>");
var ca = ["altura da onda " + j(K.perfil.h * 1000, 0) + " mm", "passo " + j(K.secao.passo, 2) + " mm"];
if (K.secao.tipo === "trapezoidal") ca.push("crista " + j(K.secao.topo, 0) + " mm", "fundo " + j(K.secao.vale, 0) + " mm");
ca.push("chapa " + j(K.perfil.t * 1000, 2) + " mm");
_.push('<text x="' + M / 2 + '" y="' + (Q - 14) + '" font-size="10" font-family="sans-serif" fill="' + D + '" text-anchor="middle">' + i(ca.join(" · ")) + "</text>");
_.push("</svg>");
return _.join("");
}
var I = { SECOES: m, SEM_SECAO: n, estado: v, secao: t, telha: w, apoio: y, colocar: B, svg: H, resumo: C };
a.BimMetalCatPecas = I;
if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
