/*RA:2657ff8de198b7afe0fe12030abe342e:452e8db8b9990785ec452c39776bfddd*/
(function (a) {
"use strict";
var b = { GIRO: 1, GIRO_DUPLO: 1, CORRER: 1, CAMARAO: 1, MAXIM_AR: 1, FIXA: 1, VAO: 1 };
function c(p) { var q = +p; return isFinite(q) ? q : NaN; }
function d(p) { return String(p == null ? "" : p).trim(); }
function e(p) {
if (!Array.isArray(p) || p.length !== 3) return null;
var q = [c(p[0]), c(p[1]), c(p[2])];
return (isFinite(q[0]) && isFinite(q[1]) && isFinite(q[2])) ? q : null;
}
function f(p) {
p = p || {};
var q = { tipo: d(p.Tipo || p.tipo).toUpperCase(), convencao: d(p.Convencao || p.convencao || p.conv),
folhas: [], moveis: 0, avisos: [] };
if (q.tipo && !b[q.tipo]) q.avisos.push("tipo desconhecido: " + q.tipo);
var r = p.Folhas != null ? p.Folhas : (p.folhas != null ? p.folhas : "[]"), s;
if (Array.isArray(r)) s = r;
else { try { s = JSON.parse(String(r || "[]")); } catch (D) { s = []; q.avisos.push("Folhas não é uma lista JSON"); } }
if (!Array.isArray(s)) { s = []; q.avisos.push("Folhas não é uma lista"); }
if (q.convencao && q.convencao.toLowerCase() !== "v1") q.avisos.push("convenção " + q.convencao + " (o motor conhece a v1)");
for (var t = 0; t < s.length; t++) {
var u = s[t] || {}, v = (Array.isArray(u.pecas) ? u.pecas : []).map(d).filter(Boolean);
var w = d(u.movimento).toLowerCase(), x = { pecas: v, movimento: "fixa", motivo: "" };
if (w === "rotacao" || w === "rotação") {
var y = e(u.eixo_ponto), z = e(u.eixo_dir), A = c(u.angulo_max_graus);
var B = z ? Math.sqrt(z[0] * z[0] + z[1] * z[1] + z[2] * z[2]) : 0;
if (!y || !z || B < 1e-9) x.motivo = "rotação sem eixo válido";
else if (!isFinite(A) || Math.abs(A) < 1e-6) x.motivo = "rotação sem ângulo";
else { x.movimento = "rotacao"; x.eixoPonto = y; x.eixoDir = [z[0] / B, z[1] / B, z[2] / B]; x.anguloGraus = A; }
} else if (w === "translacao" || w === "translação") {
var C = e(u.deslocamento);
if (!C || (Math.abs(C[0]) + Math.abs(C[1]) + Math.abs(C[2])) < 1e-6) x.motivo = "translação sem deslocamento";
else { x.movimento = "translacao"; x.deslocamento = C; }
} else x.motivo = w ? ("movimento \"" + w + "\"") : "sem movimento";
if (x.movimento !== "fixa" && !v.length) { x.movimento = "fixa"; x.motivo = "folha sem peças"; }
if (x.movimento !== "fixa") q.moveis++;
else if (x.motivo && w !== "fixa" && w !== "a definir") q.avisos.push("folha " + (t + 1) + ": " + x.motivo);
q.folhas.push(x);
}
return q;
}
function g(p) { return [p[0], p[2], -p[1]]; }
function h(p, q) {
var r = Math.max(0, Math.min(1, +q || 0));
var s = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
if (!p || r === 0) return s;
if (p.movimento === "translacao") {
var t = g(p.deslocamento);
s[12] = t[0] * r; s[13] = t[1] * r; s[14] = t[2] * r;
return s;
}
if (p.movimento !== "rotacao") return s;
var u = g(p.eixoDir), v = g(p.eixoPonto);
var w = p.anguloGraus * Math.PI / 180 * r, x = Math.cos(w), y = Math.sin(w), z = 1 - x;
var A = u[0], B = u[1], C = u[2];
var D = x + A * A * z, E = A * B * z - C * y, F = A * C * z + B * y;
var G = B * A * z + C * y, H = x + B * B * z, I = B * C * z - A * y;
var J = C * A * z - B * y, K = C * B * z + A * y, L = x + C * C * z;
s[0] = D; s[1] = G; s[2] = J;
s[4] = E; s[5] = H; s[6] = K;
s[8] = F; s[9] = I; s[10] = L;
s[12] = v[0] - (D * v[0] + E * v[1] + F * v[2]);
s[13] = v[1] - (G * v[0] + H * v[1] + I * v[2]);
s[14] = v[2] - (J * v[0] + K * v[1] + L * v[2]);
return s;
}
function i(p, q) {
return [p[0] * q[0] + p[4] * q[1] + p[8] * q[2] + p[12],
p[1] * q[0] + p[5] * q[1] + p[9] * q[2] + p[13],
p[2] * q[0] + p[6] * q[1] + p[10] * q[2] + p[14]];
}
function j(p) { var q = Math.max(0, Math.min(1, +p || 0)); return q * q * (3 - 2 * q); }
function k(p, q, r, s) {
var t = Math.max(0.05, +s || 0.7), u = (+r || 0) / t;
if (q > p) return Math.min(q, p + u);
if (q < p) return Math.max(q, p - u);
return p;
}
function l(p) {
var q = {}, r = {}, s = {}, t;
for (t = 0; t < (p || []).length; t++) { var u = p[t]; if (u && u.globalId) q[d(u.globalId)] = u; }
for (t = 0; t < (p || []).length; t++) {
var v = p[t]; if (!v || !v.abertura) continue;
var w = f(v.abertura), x = { id: v.id, globalId: d(v.globalId), ab: w, folhas: [] };
for (var y = 0; y < w.folhas.length; y++) {
var z = w.folhas[y], A = [];
for (var B = 0; B < z.pecas.length; B++) { var C = q[z.pecas[B]]; if (C) { A.push(C.id); s[C.id] = v.id; } }
x.folhas.push({ ids: A, folha: z });
}
x.moveis = x.folhas.filter(function (F) { return F.folha.movimento !== "fixa" && F.ids.length; }).length;
r[v.id] = x;
}
for (t = 0; t < (p || []).length; t++) {
var D = p[t]; if (!D || !D.folhaDe || s[D.id] != null) continue;
var E = q[d(D.folhaDe)]; if (E && r[E.id]) s[D.id] = E.id;
}
return { portas: r, pecaDaPorta: s };
}
var m = { GIRO: "de giro", GIRO_DUPLO: "de giro, duas folhas", CORRER: "de correr", CAMARAO: "camarão", MAXIM_AR: "maxim-ar", FIXA: "fixa", VAO: "vão livre" };
function n(p) { return m[d(p).toUpperCase()] || (d(p) ? d(p).toLowerCase() : "—"); }
var o = { ler: f, ifcParaCena: g, pose: h, aplicar: i, suave: j, passo: k, indice: l, nomeTipo: n };
a.BimAbrir = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
