/*RA:e42d0df0c671f4121dcb651f60258fc9:c7231b2105c358e2e8089c108e8fa278*/
(function (a) {
"use strict";
function b(n, o) { if (a[n]) return a[n]; if (typeof require === "function") { try { return require(o); } catch (p) { return null; } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d(n, o) { if (n == null || n === "") return o; var p = Number(String(n).replace(",", ".")); return isFinite(p) ? p : o; }
function e(n, o) { if (n == null || !isFinite(n)) return "-"; return n.toFixed(o == null ? 2 : o).replace(".", ","); }
function f(n) { if (!(n > 0)) return "-"; var o = Math.floor(Math.log(n) / Math.LN10 + 1e-9); return e(n / Math.pow(10, o), 1) + "×10" + String(o).split("").map(function (p) { return p === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹".charAt(Number(p)); }).join(""); }
function g(n) {
var o = n.H - n.h, p = n.conf ? n.k * n.D * o / n.R : n.k * (n.H * n.H - n.h * n.h) / (2 * n.R);
var q = p * 2 * (n.a + n.b), r = Math.sqrt(n.a * n.b / Math.PI), s = Math.log(n.R / r);
var t = s >= 1 ? (n.conf ? 2 * Math.PI * n.k * n.D * o / s : Math.PI * n.k * (n.H * n.H - n.h * n.h) / s) : null;
return { porMetro: p, valas: q, circular: t, rp: r, Q: t != null && t > q ? t : q, modelo: t != null && t > q ? "circular" : "valas" };
}
function h(n, o) {
if (o >= n.R) return n.H;
if (n.modelo === "circular") {
var p = n.rp + Math.max(0, o), q = Math.log(Math.max(n.R, p) / p);
var r = n.conf ? n.H - n.Qbase * q / (2 * Math.PI * n.k * n.D) : n.H * n.H - n.Qbase * q / (Math.PI * n.k);
r = n.conf ? r : Math.sqrt(Math.max(0, r));
return Math.max(n.h, Math.min(n.H, r));
}
var s = Math.max(0, o) / n.R;
return n.conf ? n.h + (n.H - n.h) * s : Math.sqrt(n.h * n.h + (n.H * n.H - n.h * n.h) * s);
}
function i(n) {
n = n || {};
var o = function (ca) { return { ok: false, motivo: ca }; };
if (!c()) return o("módulos de cálculo não carregados");
var p = d(n.a, NaN), q = d(n.b, NaN), r = d(n.He, NaN), s = d(n.na, NaN), t = d(n.zimp, NaN), u = d(n.k, NaN), v = d(n.folga, 0.5), w = d(n.afast, 1);
var x = n.aquifero === "confinado", y = n.sistema !== "pocos", z = d(n.topo, null), A = d(n.R, null);
if (!(p > 0) || !(q > 0)) return o("Informe o comprimento e a largura da escavação (m).");
if (!(r > 0)) return o("Informe a profundidade da escavação (m).");
if (!(s >= 0)) return o("Informe a profundidade do nível d'água (m).");
if (!(u > 0 && u < 1)) return o("Informe a permeabilidade k em m/s (ex.: areia fina 1e-5). Sem ela não há cálculo.");
var B = r + v;
if (!(B > s)) return o("O nível d'água já está abaixo do fundo da escavação com a folga: não é preciso rebaixar.");
if (!(t > B)) return o("A camada impermeável está acima do nível que se quer atingir: rebaixar por poços não resolve. Avalie contenção estanque e esgotamento.");
var C = null;
if (x) {
if (!(z != null && z >= 0 && z < t)) return o("Informe a profundidade do topo do aquífero confinado.");
C = t - z; if (!(s < z)) return o("No aquífero confinado a carga d'água fica acima do topo dele. Se não, use aquífero livre.");
if (B > z) return o("O nível pedido entra no aquífero confinado: o caso vira misto e não está implementado.");
}
var D = t - s, E = t - B, F = D - E;
var G = A != null && A > 0 ? A : 3000 * F * Math.sqrt(u);
var H = p + 2 * w, I = q + 2 * w;
var J = g({ H: D, h: E, k: u, R: G, a: H, b: I, conf: x, D: C });
var K = !n.penetra, L = K ? 1.25 : 1, M = J.Q * L, N = 1.1 * M, O = 2 * (H + I);
var P = c().novo("contrebaix");
P.premissa("Escavação", e(p) + " × " + e(q) + " m, " + e(r) + " m de profundidade; água levada a " + e(B) + " m (folga de " + e(v) + " m)", "projetista");
P.premissa("Aquífero", (x ? "confinado, topo a " + e(z) + " m, espessura " + e(C) + " m" : "livre") + "; nível d'água a " + e(s) + " m, impermeável a " + e(t) + " m; k = " + f(u) + " m/s", "sondagem / ensaio");
P.premissa("Raio de influência", e(G, 1) + " m" + (A > 0 ? " (informado)" : " = 3000·s·√k, s = " + e(F) + " m"), A > 0 ? "projetista" : "Sichardt");
P.premissa("Vazão", "valas " + e(J.valas * 3600, 1) + " m³/h; poço equivalente (rp = " + e(J.rp, 1) + " m) " + (J.circular != null ? e(J.circular * 3600, 1) + " m³/h" : "não se aplica") + "; adotado " + (J.modelo === "valas" ? "valas" : "poço equivalente") + (K ? ", +25 % por não chegar ao impermeável" : "") + "; bombas com +10 %", "Urbano (1999), conforme PUC-Rio");
var Q, R, S, T;
if (y) {
R = d(n.qp, 0.5) / 3600;
if (!(R > 0)) return o("Informe a vazão por ponteira (m³/h).");
var U = Math.ceil(N / R - 1e-9), V = Math.ceil(O / 3 - 1e-9);
Q = Math.max(U, V); T = O / Q;
if (T < 1) { Q = Math.floor(O); T = O / Q; }
S = Q * R;
var W = B - d(n.coletor, 0);
P.ver("Ponteiras: rebaixamento abaixo do coletor ≤ 5 m", W, 5, "m", { fonte: "prática, conforme PUC-Rio", obs: "coletor a " + e(d(n.coletor, 0)) + " m de profundidade; acima disso, use dois estágios ou poços com bomba" });
P.ver("Vazão das bombas (com 10 %) ≤ capacidade das ponteiras", N * 3600, S * 3600, "m³/h", { fonte: "Urbano (1999)", obs: Q + " ponteiras de " + e(R * 3600, 2) + " m³/h, a cada " + e(T) + " m" });
} else {
var X = d(n.dpoco, NaN) / 100, Y = d(n.hf, NaN), Z = d(n.passo, 8);
if (!(X >= 0.1)) return o("Informe o diâmetro do poço (cm).");
if (!(Y > 0 && Y <= E)) return o("Informe o trecho filtrante que fica dentro d'água com o lençol rebaixado (até " + e(E) + " m).");
R = u * Math.PI * X * Y;
if (!(Z > 0)) return o("Informe o espaçamento máximo entre poços (m).");
Q = Math.max(Math.ceil(N / R - 1e-9), Math.ceil(O / Z - 1e-9), 2); T = O / Q; S = Q * R;
P.ver("Vazão das bombas (com 10 %) ≤ capacidade dos poços", N * 3600, S * 3600, "m³/h", { fonte: "Velloso (1977)", obs: Q + " poços Ø" + e(X * 100, 0) + " cm, " + e(R * 3600, 2) + " m³/h cada, a cada " + e(T) + " m" });
if (T < 3) P.aviso("Poços a menos de 3 m um do outro: aumente o diâmetro ou o trecho filtrante.");
}
if (A == null || !(A > 0)) P.pendencia("k e raio de influência sem ensaio de bombeamento: a vazão real pode ser várias vezes a calculada. Fazer o ensaio antes de comprar o sistema.");
else P.pendencia("Confirmar k por ensaio de bombeamento: a vazão real pode ser várias vezes a calculada.");
P.pendencia("Recalque de construções, ruas e redes dentro do raio de influência (" + e(G, 0) + " m) não calculado.");
P.pendencia("Ruptura de fundo, piping na contenção, perda de carga, escolha da bomba, destino e outorga da água não calculados.");
P.aviso("Manter bombas reserva e energia de emergência: parando o bombeamento, a água volta.");
var _ = P.fechar();
_.nome = "Rebaixamento de lençol — " + (y ? "ponteiras filtrantes" : "poços com bomba");
_.a = p; _.b = q; _.He = r; _.na = s; _.zimp = t; _.k = u; _.folga = v; _.afast = w; _.alvo = B; _.conf = x; _.D = C; _.topo = z;
_.H = D; _.h = E; _.s = F; _.R = G; _.rp = J.rp; _.modelo = J.modelo; _.Qbase = J.Q; _.Q = M; _.Qd = N; _.perim = O; _.penetra = !K;
_.sistema = y ? "ponteiras" : "pocos"; _.n = Q; _.qUm = R; _.Qcap = S; _.esp = T; _.dpoco = y ? 0.05 : d(n.dpoco, 30) / 100;
_.prof = y ? Math.min(t, B + 1) : Math.min(t, B + d(n.hf, 2) + 1);
_.curva = [];
var $, aa = Math.min(G, Math.max(25, 2.5 * Math.max(p, q)));
for ($ = 0; $ <= 40; $++) { var ba = aa * $ / 40; _.curva.push([ba, t - h(_, ba)]); }
return _;
}
function j(n) {
var o = n.b * 100, p = n.He * 100, q = n.zimp * 100, r = n.na * 100, s = n.alvo * 100, t = n.afast * 100;
var u = -o / 2, v = o / 2, w = Math.min(n.curva[n.curva.length - 1][0] * 100, Math.max(600, 1.2 * o)), x = Math.min(q, Math.max(n.prof * 100, p) + 200);
var y = Math.min(n.a * 100, Math.max(400, o)), z = -y / 2, A = y / 2, B = [], C = [], D = [], E = [];
function F(N, O, P, Q, R, S) { B.push({ tipo: "perfil", pontos: N, z0: R == null ? z : R, z1: S == null ? A : S, grupo: Q || "solo", cor: O, opacidade: P }); }
F([[u - w, -x], [u, -x], [u, 0], [u - w, 0]], "#b08a5a", 0.25);
F([[v, -x], [v + w, -x], [v + w, 0], [v, 0]], "#b08a5a", 0.25);
F([[u, -x], [v, -x], [v, -p], [u, -p]], "#b08a5a", 0.25);
if (x >= q - 1) F([[u - w, -q - 60], [v + w, -q - 60], [v + w, -q], [u - w, -q]], "#5d5a57", 0.9, "solo");
var G = n.curva.filter(function (N) { return N[0] * 100 <= w; }).map(function (N) { return [N[0] * 100, -N[1] * 100]; });
if (G.length < 2) G = [[0, -s], [w, -r]];
function H(N) { var O = N.slice(), P = N.slice().reverse().map(function (Q) { return [Q[0], Q[1] - 14]; }); F(O.concat(P), "#2e7dd1", 0.85, "pressao", z + 2, A - 2); }
H(G.map(function (N) { return [v + t + N[0], N[1]]; }));
H(G.map(function (N) { return [u - t - N[0], N[1]]; }).reverse());
H([[u - t, -s], [v + t, -s]]);
F([[u - w, -r - 5], [u - t, -r - 5], [u - t, -r], [u - w, -r]], "#9fc5ee", 0.6, "pressao");
F([[v + t, -r - 5], [v + w, -r - 5], [v + w, -r], [v + t, -r]], "#9fc5ee", 0.6, "pressao");
var I = Math.max(2, Math.min(12, Math.round(y / Math.max(100, n.esp * 100)))), J, K = Math.max(6, n.dpoco * 50), L = -n.prof * 100;
for (J = 0; J < I; J++) {
var M = z + y * (J + 0.5) / I;
[u - t, v + t].forEach(function (N) { B.push({ tipo: "cilindro", cx: N, cz: M, r: K, y0: L, y1: 30, grupo: "pilar", cor: "#55606b", opacidade: 1 }); });
}
[u - t, v + t].forEach(function (N) { F([[N - 8, 22], [N + 8, 22], [N + 8, 38], [N - 8, 38]], "#e07b2a", 1, "pilar"); });
C.push({ x: v + w * 0.7, y: -r + 40, z: A, texto: "lençol original " + e(n.na) + " m" });
C.push({ x: 0, y: -s - 60, z: A, texto: "rebaixado a " + e(n.alvo) + " m" });
C.push({ x: v + t, y: 90, z: 0, texto: n.n + (n.sistema === "ponteiras" ? " ponteiras" : " poços") + " · " + e(n.Qd * 3600, 1) + " m³/h" });
return { solidos: B, barras: D, cargas: E, rotulos: C, alturaPeca: x };
}
function k(n) {
var o = n.b, p = 640, q = 420, r = n.curva[n.curva.length - 1][0], s = o / 2 + n.afast + r, t = Math.min(n.zimp, Math.max(n.prof, n.He) + 2) * 1.08;
var u = (p - 40) / (2 * s), v = (q - 90) / t, w = function (B) { return p / 2 + B * u; }, x = function (B) { return 40 + B * v; }, y = [];
y.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + p + " " + q + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
y.push('<path d="M20,' + x(0) + " L" + w(-o / 2) + "," + x(0) + " L" + w(-o / 2) + "," + x(n.He) + " L" + w(o / 2) + "," + x(n.He) + " L" + w(o / 2) + "," + x(0) + " L" + (p - 20) + "," + x(0) + " L" + (p - 20) + "," + x(t) + " L20," + x(t) + ' Z" fill="#e8dccd" stroke="#5a4632"/>');
if (t >= n.zimp) y.push('<rect x="20" y="' + x(n.zimp) + '" width="' + (p - 40) + '" height="' + (x(t) - x(n.zimp)) + '" fill="#8d8983"/><text x="26" y="' + (x(n.zimp) + 12) + '" fill="#fff">camada impermeável (' + e(n.zimp) + " m)</text>");
y.push('<line x1="20" y1="' + x(n.na) + '" x2="' + (p - 20) + '" y2="' + x(n.na) + '" stroke="#2e7dd1" stroke-dasharray="6 4"/>');
y.push('<text x="24" y="' + (x(n.na) - 4) + '" fill="#1b4f8a">lençol original ' + e(n.na) + " m</text>");
var z = n.curva.map(function (B) { return w(o / 2 + n.afast + B[0]) + "," + x(B[1]); });
var A = n.curva.slice().reverse().map(function (B) { return w(-o / 2 - n.afast - B[0]) + "," + x(B[1]); });
y.push('<polyline points="' + A.concat(z).join(" ") + '" fill="none" stroke="#1b4f8a" stroke-width="2.5"/>');
[-1, 1].forEach(function (B) { var C = w(B * (o / 2 + n.afast)); y.push('<line x1="' + C + '" y1="' + (x(0) - 10) + '" x2="' + C + '" y2="' + x(n.prof) + '" stroke="#55606b" stroke-width="4"/>'); });
y.push('<text x="' + p / 2 + '" y="' + (x(n.prof) + 16) + '" text-anchor="middle">fundo da escavação ' + e(n.He) + " m</text>");
y.push('<text x="' + p / 2 + '" y="' + (x(n.prof) + 30) + '" text-anchor="middle" fill="#1b4f8a">água rebaixada a ' + e(n.alvo) + " m</text>");
y.push('<text x="20" y="' + (q - 24) + '">' + n.n + (n.sistema === "ponteiras" ? " ponteiras" : " poços") + " a cada " + e(n.esp) + " m · vazão " + e(n.Q * 3600, 1) + " m³/h (bombas " + e(n.Qd * 3600, 1) + " m³/h)</text>");
y.push('<text x="20" y="' + (q - 8) + '">raio de influência R = ' + e(n.R, 1) + " m" + (r < n.R - 0.05 ? " (o desenho mostra " + e(r, 0) + " m de cada lado)" : "") + " · escala vertical exagerada ou reduzida</text></svg>");
return y.join("");
}
function l(n) { return [{ titulo: "Corte com o lençol antes e depois", svg: k(n) }]; }
var m = { VERSAO: 1, calcular: i, vazoes: g, cargaEm: h, cena: j, figuras: l };
a.ContRebaix = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
