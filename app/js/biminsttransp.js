/*RA:2036dfc23faba7a4d3269c4462679498:14d0f06c0425640ff44e3e21d83bd4ee*/
(function (a) {
"use strict";
function b(C, D) {
if (a[C]) return a[C];
if (typeof require === "function") { try { return require(D); } catch (E) {} }
return null;
}
var c = 1 / 1000;
var d = "curva_transposicao", e = "pvc_soldavel";
var f = [20, 25, 32], g = { pvc_soldavel: f, cpvc: [15, 22] };
var h = { agua_fria: 1, agua_quente: 1 };
var i = 0.087, j = 0.005, k = 0.02, l = 1e-9, m = 1e-12, n = 0.17, o = 0.0005;
function p(C, D) { if (C === null || C === undefined || C === "") return D; var E = Number(C); return isFinite(E) ? E : D; }
function q(C, D) {
D = D || e;
var E = b("HidGeoDados", "./biminstgeodados.js"), F = E && E.conexoes && E.conexoes[D] && E.conexoes[D][d];
return F ? (F[String(C)] || null) : null;
}
function r(C, D) {
C = Number(C); D = D || e;
var E = q(C, D);
if (!E || !g[D] || g[D].indexOf(C) < 0 || !(E.A > 0) || !(E.D > 0) || !(E.R > 0)) return null;
return { dn: C, tipo: d, material: D, raio: E.R * c, meioDe: E.D / 2,
A: E.A * c,
L: (E.L != null ? E.L : 2 * E.A) * c,
deMaxCruzado: Math.min(E.D, 2 * E.R),
hArco: (E.R + E.D / 2) * c,
codigo: E.codigo || null,
fonte: D === "cpvc" ? "Tigre, FT Aquatherm (out/2025) pág. " + E.pag + ": A " + E.A + ", DE " + E.D + ", R " + E.R + " mm; altura do arco não tabelada (pendente)" : "Amanco Wavin FT FTC000001 (rev. Out/2025) pág. " + E.pag + ": A " + E.A + ", B " + E.od + ", D " + E.D + ", R " + E.R + " mm; altura C do arco não tabelada (pendente)" };
}
function s(C) { return Math.round(C * 1000) / 10; }
function t(C) { return Math.round(Math.acos(Math.min(1, Math.max(0, p(C, 1)))) * 180 / Math.PI); }
function u(C, D) {
var E = C.p2.x - C.p1.x, F = C.p2.z - C.p1.z, G = D.p2.x - D.p1.x, H = D.p2.z - D.p1.z;
var I = Math.sqrt(E * E + F * F), J = Math.sqrt(G * G + H * H);
if (!(I > l) || !(J > l)) return null;
var K = E * H - F * G;
if (Math.abs(K) < m) return null;
var L = D.p1.x - C.p1.x, M = D.p1.z - C.p1.z;
var N = (L * H - M * G) / K, O = (L * F - M * E) / K;
var P = N * I, Q = O * J;
if (P < k || P > I - k || Q < k || Q > J - k) return null;
var R = C.p1.y + (C.p2.y - C.p1.y) * N, S = D.p1.y + (D.p2.y - D.p1.y) * O;
return { x: C.p1.x + E * N, z: C.p1.z + F * N, sa: P, sb: Q, La: I, Lb: J, cos: Math.abs((E * G + F * H) / (I * J)), dy: S - R, ya: R };
}
function v(C) {
if (C.material === e) return p(C.dn, 0);
var D = b("HidGeo", "./biminstgeo.js"), E = null; try { E = D && D.cotasTubo ? D.cotasTubo(C.material, C.dn) : null; } catch (F) { E = null; }
return E && E.de > 0 ? E.de : p(C.dn, 0);
}
function w(C, D) {
var E = { x: C.p2.x - C.p1.x, y: C.p2.y - C.p1.y, z: C.p2.z - C.p1.z }, F = { x: D.p2.x - D.p1.x, y: D.p2.y - D.p1.y, z: D.p2.z - D.p1.z };
var G = Math.sqrt(E.x * E.x + E.y * E.y + E.z * E.z), H = Math.sqrt(F.x * F.x + F.y * F.y + F.z * F.z); if (!(G > l) || !(H > l)) return null;
E = { x: E.x / G, y: E.y / G, z: E.z / G }; F = { x: F.x / H, y: F.y / H, z: F.z / H };
var I = { x: E.y * F.z - E.z * F.y, y: E.z * F.x - E.x * F.z, z: E.x * F.y - E.y * F.x }, J = Math.sqrt(I.x * I.x + I.y * I.y + I.z * I.z); if (J < n) return null;
I = { x: I.x / J, y: I.y / J, z: I.z / J };
var K = Math.abs(I.y) > n ? I.y : (Math.abs(I.x) > n ? I.x : I.z); if (K < 0) I = { x: -I.x, y: -I.y, z: -I.z };
var L = { x: D.p1.x - C.p1.x, y: D.p1.y - C.p1.y, z: D.p1.z - C.p1.z }, M = E.x * F.x + E.y * F.y + E.z * F.z, N = L.x * E.x + L.y * E.y + L.z * E.z, O = L.x * F.x + L.y * F.y + L.z * F.z;
var P = (N - M * O) / (J * J), Q = (M * N - O) / (J * J);
if (P < k || P > G - k || Q < k || Q > H - k) return null;
var R = L.x * I.x + L.y * I.y + L.z * I.z;
return { P: { x: C.p1.x + E.x * P, y: C.p1.y + E.y * P, z: C.p1.z + E.z * P }, sa: P, sb: Q, La: G, Lb: H, n: I, dist: R, seno: J, cos: Math.abs(M), toca: Math.abs(R) < (v(C) + v(D)) / 2 * c - o };
}
function x(C, D, E, F) {
F = F || {}; var G = w(D, E);
if (!G) return { ok: false, motivo: "os tubos " + D.id + " e " + E.id + " não se cruzam (ou o cruzamento fica na ponta de um deles).", regra: r(D.dn, D.material) };
var H = F.lado ? (F.lado < 0 ? -1 : 1) : (G.dist > l + c ? -1 : 1), I = z(C, D, G.sa, F.tol);
var J = A({ sistema: D.sistema, material: D.material, dn: D.dn, cruzadoSistema: E.sistema, cruzadoDn: v(E), cos: G.cos, dy: H * G.dist, retaAntes: I.antes, retaDepois: I.depois, margem: F.margem });
return { ok: J.ok, motivo: J.motivo, regra: J.regra, P: G.P, sa: G.sa, lado: H, dir: { x: G.n.x * H, y: G.n.y * H, z: G.n.z * H }, cr: G };
}
function y(C, D, E) {
var F = D.p2.x - D.p1.x, G = D.p2.y - D.p1.y, H = D.p2.z - D.p1.z, I = Math.sqrt(F * F + G * G + H * H), J = [0, I];
if (!(I > l)) return J;
F /= I; G /= I; H /= I; E = p(E, k);
(C || []).forEach(function (K) {
if (!K || K.id === D.id || K.sistema !== D.sistema) return;
[K.p1, K.p2].forEach(function (L) {
var M = (L.x - D.p1.x) * F + (L.y - D.p1.y) * G + (L.z - D.p1.z) * H;
if (M <= E || M >= I - E) return;
var N = D.p1.x + F * M - L.x, O = D.p1.y + G * M - L.y, P = D.p1.z + H * M - L.z;
if (Math.sqrt(N * N + O * O + P * P) <= E) J.push(M);
});
});
return J.sort(function (K, L) { return K - L; });
}
function z(C, D, E, F) {
var G = y(C, D, F), H = E, I = Infinity;
G.forEach(function (J) { if (J <= E + l) H = Math.min(H, E - J); else I = Math.min(I, J - E); });
return { antes: H, depois: I };
}
function A(C) {
C = C || {};
var D = C.material, E = r(C.dn, D), F = g[D];
function G(N) { return { ok: false, motivo: N, regra: E }; }
if (!h[C.sistema]) return G("a curva de transposição é de água fria e quente; este tubo não é.");
if (!F) return G("a curva de transposição com medida no catálogo é a de PVC soldável e a de CPVC" + (D === "ppr" ? " (a ficha da de PPR não traz a altura do arco)" : "") + ".");
if (!E) return G("só há curva de transposição para DN " + F.join("/") + " de " + (D === "cpvc" ? "CPVC" : "PVC soldável") + "; este tubo é DN " + C.dn + ".");
if (C.horizontal === false) return G("a curva de transposição é para tubos horizontais (o arco sobe pelo eixo vertical).");
if (!h[C.cruzadoSistema]) return G("só se cruza outro tubo de água; esgoto, ventilação, pluvial e gás desviam.");
var H = p(C.cruzadoDn, 0), I = Math.min(1, Math.abs(p(C.cos, 1))), J = Math.sqrt(1 - I * I), K = p(C.dy, 0);
if (H > E.deMaxCruzado + l) return G("o arco libera tubo de até DE " + E.deMaxCruzado + " mm; o tubo cruzado é DE " + H + ".");
if (I > i && !(H * c <= 2 * E.raio * J + l)) return G("o cruzamento é muito fechado (" + t(C.cos) + "°): o outro tubo não cabe no vão do arco.");
if (Math.abs(K) >= (H / 2 + E.meioDe) * c - o) return G("os dois tubos não estão na mesma cota (" + s(Math.abs(K)) + " cm de diferença): um já passa livre do outro.");
if (K > j && K + H / 2 * c > E.raio + l) return G("os dois tubos não estão na mesma cota (" + s(K) + " cm de diferença, para o lado do arco): vire o arco para o outro lado.");
var L = E.A + p(C.margem, 0);
if (p(C.retaAntes, 0) < L - l || p(C.retaDepois, 0) < L - l) {
var M = p(C.retaAntes, 0) < p(C.retaDepois, 0) ? p(C.retaAntes, 0) : p(C.retaDepois, 0);
return G("falta reta livre: a peça ocupa " + s(E.A) + " cm de cada lado do cruzamento (+ " + s(p(C.margem, 0)) + " cm até o nó vizinho) e de um lado só há " + s(M) + " cm.");
}
return { ok: true, motivo: null, regra: E };
}
var B = { TIPO: d, MATERIAL: e, DN_PERMITIDOS: f, TOL_COS: i, TOL_COTA: j, DNS: g, ficha: q, regra: r, cruzamento: u, cruzamento3: w, par: x, deDe: v, nosNoEixo: y, retaLivre: z, avaliar: A };
a.HidTransp = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
