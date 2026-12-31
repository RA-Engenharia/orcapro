/*RA:10d3ff616f621aa03980b90ba6dc23bb:b85bba5195115f0c066e9474c3e118f0*/
(function (a) {
"use strict";
function b(k, l) { l = l == null ? 0 : l; return (Math.round(k * Math.pow(10, l)) / Math.pow(10, l)).toFixed(l).replace(".", ","); }
function c(k) { return Math.round(k * 10) / 10; }
function d(k, l, m, n) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + c(k) + " " + c(l) + '" width="' + c(k) + '" height="' + c(l) + '" role="img" aria-label="' + n + '" style="max-width:100%;height:auto;background:#fff">' + m + "</svg>"; }
function e(k, l, m, n) { return '<text x="' + c(k) + '" y="' + c(l) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (n || ' text-anchor="middle"') + ">" + m + "</text>"; }
function f(k, l, m, n, o) { return '<rect x="' + c(k) + '" y="' + c(l) + '" width="' + c(m) + '" height="' + c(n) + '" fill="' + o + '" stroke="#1d2733" stroke-width="0.8"/>'; }
function g(k) {
var l = k.t / 100, m = k.tf / 100, n = k.tc / 100, o = k.a + 2 * l, p = k.H + m + n, q = Math.min(360 / o, 280 / (p + k.terra)), r = 110, s = 30 + k.terra * q;
var t = o * q + 2 * r, u = s + p * q + 50, v = s + (n + k.H) * q, w = "";
if (k.tipo === "enterrado") w += '<rect x="20" y="' + c(s - k.terra * q) + '" width="' + c(t - 40) + '" height="' + c((p + k.terra) * q + 8) + '" fill="#efe6d2"/>';
w += f(r + l * q, v - k.hw * q, k.a * q, k.hw * q, "#bcd8f2");
w += f(r, s, l * q, p * q, "#dbe2ea") + f(r + (l + k.a) * q, s, l * q, p * q, "#dbe2ea") + f(r + l * q, v, k.a * q, m * q, "#dbe2ea");
if (n) w += f(r + l * q, s, k.a * q, n * q, "#dbe2ea"); else w += f(r + l * q, s, k.a * q, k.H * q - k.hw * q + 0.001, "#fff");
var x = r + l * q, y = Math.min(70, k.a * q / 3);
w += '<polygon points="' + [c(x) + "," + c(v - k.hw * q), c(x) + "," + c(v), c(x + y) + "," + c(v)].join(" ") + '" fill="none" stroke="#1b4f8a" stroke-width="1.4"/>';
w += e(x + y + 4, v - 14, b(10 * k.hw, 1) + " kN/m²", ' text-anchor="start"');
w += e(r + (l + k.a / 2) * q, v - k.hw * q / 2, "água " + b(k.hw, 2) + " m");
if (k.apoio) w += f(r - 2, s + p * q, l * q + 4, 16, "#8b97a6") + f(r + (l + k.a) * q - 2, s + p * q, l * q + 4, 16, "#8b97a6");
k.elementos.forEach(function (A) {
if (!A.vp || A.lado !== "a") return; var B = v - 5;
w += '<line x1="' + c(r + 4) + '" y1="' + c(B) + '" x2="' + c(r + o * q - 4) + '" y2="' + c(B) + '" stroke="#c0392b" stroke-width="2.4"/>' + e(r + o * q + 6, B + 4, "tirante " + A.vp.arm.n + " Ø" + b(A.vp.arm.phi, A.vp.arm.phi % 1 ? 1 : 0), ' text-anchor="start"');
});
if (k.na != null && k.tipo === "enterrado") { var z = s - k.terra * q + k.na * q; w += '<line x1="20" y1="' + c(z) + '" x2="' + c(r) + '" y2="' + c(z) + '" stroke="#1b4f8a" stroke-dasharray="6 3"/>' + e(24, z - 4, "N.A.", ' text-anchor="start"'); }
w += e(r + o * q / 2, u - 28, b(k.a, 2) + " × " + b(k.b, 2) + " × " + b(k.H, 2) + " m internos · " + b(k.volume * 1000, 0) + " litros");
w += e(r + o * q / 2, u - 10, "paredes " + b(k.t, 0) + " cm · fundo " + b(k.tf, 0) + " cm" + (k.tc ? " · tampa " + b(k.tc, 0) + " cm" : " · sem tampa"));
return d(t, u, w, "Corte do reservatório");
}
function h(k, l) {
var m = k.mapa.n, n = k.mapa[l], o = m + 1, p = 0, q, r;
n.forEach(function (B) { p = Math.max(p, Math.abs(B)); });
var s = Math.min(420 / k.L, 260 / k.H), t = k.L * s + 40, u = k.H * s + 56, v = "";
var w = k.L * s / m, x = k.H * s / m;
for (r = 0; r < m; r++) for (q = 0; q < m; q++) {
var y = (n[r * o + q] + n[r * o + q + 1] + n[(r + 1) * o + q] + n[(r + 1) * o + q + 1]) / 4, z = p ? Math.min(1, Math.abs(y) / p) : 0;
var A = y < 0 ? "rgb(" + Math.round(255 - 228 * z) + "," + Math.round(255 - 176 * z) + "," + Math.round(255 - 117 * z) + ")" : "rgb(" + Math.round(255 - 63 * z) + "," + Math.round(255 - 198 * z) + "," + Math.round(255 - 212 * z) + ")";
v += '<rect x="' + c(20 + q * w) + '" y="' + c(26 + (m - 1 - r) * x) + '" width="' + c(w + 0.6) + '" height="' + c(x + 0.6) + '" fill="' + A + '"/>';
}
v += '<rect x="20" y="26" width="' + c(k.L * s) + '" height="' + c(k.H * s) + '" fill="none" stroke="#1d2733"/>';
v += e(t / 2, 16, k.nome + " — momento " + (l === "My" ? "vertical" : "horizontal") + " (máx. " + b(p, 2) + " kN·m/m)");
v += e(t / 2, u - 8, "azul: traciona por dentro · vermelho: por fora");
return d(t, u, v, "Mapa de momento");
}
function i(k) {
var l = [{ titulo: "Corte com o empuxo da água", svg: g(k) }];
k.elementos.forEach(function (m) { if (m.tipo === "parede") { l.push({ titulo: m.nome + ": barras verticais", svg: h(m, "My") }); l.push({ titulo: m.nome + ": barras horizontais", svg: h(m, "Mx") }); } });
return l;
}
var j = { corte: g, mapa: h, figuras: i };
a.ConcReservatorioDesenho = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
