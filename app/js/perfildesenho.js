/*RA:1474e13170dd593fd267b35e0a0a1f71:a945df9dc3c5ba12b743104ab1b7a442*/
(function (a) {
"use strict";
function b(C, D) {
if (a && a[C]) return a[C];
if (typeof require === "function") { try { return require(D); } catch (E) {} }
return null;
}
function c() { return b("PerfisAco", "./perfisaco.js"); }
function d() { return b("BimMetal", "./metalpeca.js"); }
var e = "#1d2733", f = "#c5d0dc", g = "#4f6275", h = "#8a94a3", i = "#ffffff";
function j(C) { return String(C == null ? "" : C).replace(/[&<>"']/g, function (D) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[D]; }); }
function k(C) { return typeof C === "number" && isFinite(C); }
function l(C, D) {
if (!k(C)) return "—";
D = D == null ? 2 : D;
var E = (Math.round(C * Math.pow(10, D)) / Math.pow(10, D)).toFixed(D);
if (E.indexOf(".") >= 0) E = E.replace(/0+$/, "").replace(/\.$/, "");
var F = E.split("."); F[0] = F[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return F.join(",");
}
function m(C) { return Math.round(C * 100) / 100; }
function n(C, D) { return [[-C / 2, -D / 2], [C / 2, -D / 2], [C / 2, D / 2], [-C / 2, D / 2]]; }
function o(C) {
var D = c(), E = d();
if (!D) return { ok: false, motivo: "O catálogo de perfis (js/perfisaco.js) não carregou." };
var F = C ? D.obter(C) : null; if (!F) return { ok: false, motivo: "Perfil fora do catálogo: " + (C || "?") + "." };
var G = D.paraPerfil(F.nome); if (!G) return { ok: false, motivo: "O perfil " + F.nome + " não tem seção desenhável." };
var H = E && E.secao ? E.secao(G) : null, I = null, J = [];
if (H && H.ok && H.contorno && H.contorno.length >= 3) { I = H.contorno; J = (H.furos || []).filter(function (ea) { return Array.isArray(ea) && ea.length >= 3; }); }
else if (G.forma === "ret" && G.b > 0 && G.h > 0) I = n(G.b, G.h);
else return { ok: false, motivo: (H && H.motivo) || "O motor da peça (js/metalpeca.js) não desenhou a seção de " + F.nome + "." };
var K = Infinity, L = -Infinity, M = Infinity, N = -Infinity;
I.forEach(function (ea) { if (ea[0] < K) K = ea[0]; if (ea[0] > L) L = ea[0]; if (ea[1] < M) M = ea[1]; if (ea[1] > N) N = ea[1]; });
var O = (K + L) / 2, P = (M + N) / 2;
function Q(ea) { return [ea[0] - O, ea[1] - P]; }
I = I.map(Q); J = J.map(function (ea) { return ea.map(Q); });
var R = L - K, S = N - M, T = -R / 2, U = R / 2, V = S / 2, W = -S / 2;
var X = [], Y = [], Z = [], _ = G.forma;
function $(ea, fa, ga) { X.push({ eixo: ea, de: ea === "h" ? T : W, ate: ea === "h" ? U : V, valor: fa, rot: ga }); }
if (_ === "I" || _ === "U") {
$("h", F.bf, "bf"); $("v", F.d, "d");
var aa = F.tw / 1000, ba = F.tf / 1000;
var ca = _ === "I" ? 0 : T + aa / 2;
Y.push({ alvo: [ca, 0], valor: F.tw, rot: "tw" });
Y.push({ alvo: [_ === "I" ? R / 4 : (ca + U) / 2, V - ba / 2], valor: F.tf, rot: "tf" });
if (k(F.r) && F.r > 0) Z.push("r = " + l(F.r) + " mm");
} else if (_ === "frio") {
var da = F.t / 1000, ba = G.tipoFrio;
if (ba === "Z90" || ba === "Z") {
$("v", F.bw, "bw");
X.push({ eixo: "h", de: -da / 2, ate: -da / 2 + F.bf / 1000, valor: F.bf, rot: "bf" });
Y.push({ alvo: [0, 0], valor: F.t, rot: "t" });
if (k(F.D) && F.D > 0) X.push({ eixo: "v", de: V - F.D / 1000, ate: V, valor: F.D, rot: "D", direita: true });
} else if (ba === "Cr") {
$("v", F.bw, "bw");
X.push({ eixo: "h", de: -F.bf / 2000, ate: F.bf / 2000, valor: F.bf, rot: "bf" });
if (k(F.D)) X.push({ eixo: "h", de: T, ate: -F.bf / 2000 + da, valor: F.D, rot: "D", baixo: true });
Y.push({ alvo: [-F.bf / 2000 + da / 2, 0], valor: F.t, rot: "t" });
} else {
$("h", F.bf, "bf"); $("v", F.bw, "bw");
Y.push({ alvo: [T + da / 2, 0], valor: F.t, rot: "t" });
if (ba === "Ue" && k(F.D)) X.push({ eixo: "v", de: V - F.D / 1000, ate: V, valor: F.D, rot: "D", direita: true });
}
if (k(F.ri) && F.ri > 0) Z.push("raio interno " + l(F.ri) + " mm");
} else if (_ === "L") {
$("h", F.b, "b"); $("v", F.a, "a");
Y.push({ alvo: [T + (F.t / 1000) / 2, 0], valor: F.t, rot: "t" });
if (k(F.r) && F.r > 0) Z.push("r = " + l(F.r) + " mm");
} else if (_ === "2L") {
X.push({ eixo: "h", de: T, ate: T + F.b / 1000, valor: F.b, rot: "b" }); $("v", F.a, "a");
Y.push({ alvo: [U - F.b / 2000, V - F.t / 2000], valor: F.t, rot: "t" });
Y.push({ alvo: [0, 0], valor: F.e, rot: "e" });
Z.push("e = folga entre as abas");
} else if (_ === "tubo-ret") {
$("h", F.b, "B"); $("v", F.h, "H");
Y.push({ alvo: [U - (F.t / 1000) / 2, 0], valor: F.t, rot: "t" });
if (k(F.ro) && F.ro > 0) Z.push("raio externo " + l(F.ro) + " mm");
} else if (_ === "tubo-circ") {
$("h", F.D, "D");
Y.push({ alvo: [U - (F.t / 1000) / 2, 0], valor: F.t, rot: "t" });
} else if (_ === "circ") {
$("h", F.d, "Ø");
} else if (_ === "ret") {
$("h", F.b, "b"); $("v", F.h, "h");
}
return { ok: true, nome: F.nome, forma: _, tipoFrio: G.tipoFrio || "", contorno: I, furos: J, larg: R, alt: S, cotas: X, espessuras: Y, extra: Z };
}
var p = 260, q = 246, r = 46, s = 50, t = 70, u = 34;
function v(C, D) {
D = D || {};
var E = o(C); if (!E.ok) return "";
var F = E.cotas.some(function (_) { return _.baixo; }) ? 56 : u;
var G = p - r - t, H = q - s - F;
var I = Math.min(G / Math.max(E.larg, 1e-6), H / Math.max(E.alt, 1e-6));
var J = r + G / 2, K = s + H / 2;
function L(_) { return m(J + _ * I); }
function M(_) { return m(K - _ * I); }
function N(_) { return "M" + _.map(function ($) { return L($[0]) + " " + M($[1]); }).join("L") + "Z"; }
var O = [], P = -E.larg / 2, Q = E.larg / 2, R = E.alt / 2, S = -E.alt / 2;
O.push('<rect x="0.5" y="0.5" width="' + (p - 1) + '" height="' + (q - 1) + '" rx="8" fill="' + i + '" stroke="#d9dee5"/>');
if (D.titulo !== false) O.push('<text x="' + (p / 2) + '" y="15" font-size="11" font-weight="600" font-family="sans-serif" fill="' + e + '" text-anchor="middle">' + j(E.nome) + "</text>");
O.push('<line x1="' + L(0) + '" y1="' + (M(R) - 6) + '" x2="' + L(0) + '" y2="' + (M(S) + 6) + '" stroke="' + h + '" stroke-width="0.6" stroke-dasharray="6 2 1 2"/>');
O.push('<line x1="' + (L(P) - 6) + '" y1="' + M(0) + '" x2="' + (L(Q) + 6) + '" y2="' + M(0) + '" stroke="' + h + '" stroke-width="0.6" stroke-dasharray="6 2 1 2"/>');
O.push('<path d="' + [N(E.contorno)].concat(E.furos.map(N)).join(" ") + '" fill="' + f + '" fill-rule="evenodd" stroke="' + g + '" stroke-width="1.2" stroke-linejoin="round"/>');
function T(_, $) { return '<line x1="' + m(_ - 3) + '" y1="' + m($ + 3) + '" x2="' + m(_ + 3) + '" y2="' + m($ - 3) + '" stroke="' + e + '" stroke-width="1.1"/>'; }
function U(_, $, aa, ba, ca) { return '<line x1="' + m(_) + '" y1="' + m($) + '" x2="' + m(aa) + '" y2="' + m(ba) + '" stroke="' + e + '" stroke-width="' + (ca || 0.7) + '"/>'; }
function V(_, $, aa, ba, ca) {
return '<text x="' + m(_) + '" y="' + m($) + '" font-size="10" font-family="sans-serif" fill="' + e + '" text-anchor="' + (ba || "middle") + '"' +
(ca ? ' transform="rotate(' + ca + " " + m(_) + " " + m($) + ')"' : "") + ">" + aa + "</text>";
}
E.cotas.forEach(function (_) {
var $ = j(_.rot) + " " + j(l(_.valor));
if (_.eixo === "h") {
var aa = L(_.de), ba = L(_.ate);
if (_.baixo) {
var ca = M(S) + 14;
O.push(U(aa, M(S) + 3, aa, ca + 4), U(ba, M(S) + 3, ba, ca + 4), U(aa - 4, ca, ba + 4, ca), T(aa, ca), T(ba, ca), V((aa + ba) / 2, ca + 11, $));
} else {
var da = M(R) - 14;
O.push(U(aa, M(R) - 3, aa, da - 4), U(ba, M(R) - 3, ba, da - 4), U(aa - 4, da, ba + 4, da), T(aa, da), T(ba, da), V((aa + ba) / 2, da - 4, $));
}
} else {
var ea = !!_.direita, fa = ea ? L(Q) : L(P), ga = ea ? fa + 12 : fa - 14, ha = M(_.ate), ia = M(_.de), ja = ea ? 1 : -1;
O.push(U(fa + 3 * ja, ha, ga + 4 * ja, ha), U(fa + 3 * ja, ia, ga + 4 * ja, ia), U(ga, ha - 4, ga, ia + 4), T(ga, ha), T(ga, ia),
ea ? V(ga + 4, (ha + ia) / 2 + 3, $, "start") : V(ga - 4, (ha + ia) / 2, $, "middle", -90));
}
});
var W = [], X = p - t + 12;
E.espessuras.slice().sort(function (_, $) { return $.alvo[1] - _.alvo[1]; }).forEach(function (_) {
var $ = L(_.alvo[0]), aa = M(_.alvo[1]), ba = aa;
W.forEach(function (ca) { if (Math.abs(ba - ca) < 13) ba = ca + 13; });
W.push(ba);
O.push('<circle cx="' + $ + '" cy="' + aa + '" r="1.8" fill="' + e + '"/>', U($, aa, X - 3, ba, 0.6), V(X, ba + 3.5, j(_.rot) + " " + j(l(_.valor)), "start"));
});
var Y = ["medidas em mm"].concat(E.extra).join(" · ");
O.push(V(p / 2, q - 10, j(Y)));
var Z = Math.max(120, Math.round(D.largura || 240));
return '<svg xmlns="http://www.w3.org/2000/svg" class="pfd-svg" viewBox="0 0 ' + p + " " + q + '" width="' + Z + '" height="' + Math.round(Z * q / p) + '" role="img" aria-label="' + j("Seção cotada do perfil " + E.nome) + '"><title>' + j("Seção do perfil " + E.nome) + "</title>" + O.join("") + "</svg>";
}
function w(C) {
var D = String(C.fonte || "").split(/ — | \(/)[0].trim();
if (D.length > 70) D = D.slice(0, 68).replace(/\s+\S*$/, "") + "…";
var E = String(C.fabricante || "").trim();
if (E && D.toLowerCase().indexOf(E.toLowerCase()) === 0) return D;
return [E, D].filter(Boolean).join(" — ");
}
function x(C) {
var D = c(), E = D && C ? D.obter(C) : null; if (!E) return null;
return { nome: E.nome, massa: k(E.massa) ? E.massa : null, A: k(E.A) ? E.A / 100 : null, Ix: k(E.Ix) ? E.Ix / 1e4 : null, Wx: k(E.Wx) ? E.Wx / 1e3 : null, fonte: w(E) };
}
function y(C) {
var D = x(C); if (!D) return "";
function E(F, G, H, I) { return G == null ? "" : '<span class="pfd-it"><b>' + F + "</b> " + j(l(G, I)) + " " + H + "</span>"; }
return '<div class="pfd-ficha" data-pfd="ficha">' + E("massa", D.massa, "kg/m", 2) + E("A", D.A, "cm²", 2) + E("Ix", D.Ix, "cm⁴", D.Ix >= 100 ? 0 : 2) + E("Wx", D.Wx, "cm³", D.Wx >= 100 ? 0 : 2) +
(D.fonte ? '<span class="pfd-fonte" title="Fonte dos valores">Fonte: ' + j(D.fonte) + "</span>" : "") + "</div>";
}
function z() {
if (typeof document === "undefined" || !document.head || document.getElementById("pfd-estilo")) return;
var C = document.createElement("style"); C.id = "pfd-estilo";
C.textContent = ".pfd-bloco{display:flex;flex-direction:column;gap:6px;align-items:stretch;width:100%;max-width:100%;box-sizing:border-box;white-space:normal}.pfd-svg{max-width:100%;height:auto;display:block}" +
".pfd-ficha{display:flex;flex-wrap:wrap;gap:4px 10px;min-width:0;max-width:100%;overflow-wrap:anywhere;font-size:12px;line-height:1.35;color:var(--texto,#1d2733)}.pfd-ficha b{font-weight:600}" +
".pfd-fonte{flex-basis:100%;font-size:11px;color:var(--texto-fraco,#5b6573)}";
document.head.appendChild(C);
}
function A(C, D) {
var E = v(C, D); if (!E) return "";
z();
return '<div class="pfd-bloco" data-pfd="bloco" data-pfd-nome="' + j(C) + '">' + E + y(C) + "</div>";
}
var B = { dados: o, svg: v, ficha: x, fichaHtml: y, blocoHtml: A, _br: l };
a.PerfilDesenho = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
