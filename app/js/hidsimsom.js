/*RA:3a10b1f9225321d4e903438db53cec80:c3cc566d7cd7d6e22c4117bf6439062f*/
(function (a) {
"use strict";
function b(h) { return 3.26 / h; }
var c = { caixa: { n: 62, r0: 0.0016, r1: 0.0085, g: 0.16 }, tubo: { n: 30, r0: 0.0009, r1: 0.0034, g: 0.05 }, torneira: { n: 46, r0: 0.0007, r1: 0.0026, g: 0.045 }, gole: { n: 5, r0: 0.009, r1: 0.021, g: 0.34 }, espuma: { n: 60, r0: 0.0004, r1: 0.0008, g: 0.012 } };
function d(h) { var i = h || 11; return function () { i = (i * 16807) % 2147483647; return i / 2147483647; }; }
function e(h, i, j) {
var k = []; Object.keys(c).forEach(function (l) { var m = Math.max(0, Math.min(1, h[l] || 0)), n = c[l], o = n.n * m * i, p, q = Math.floor(o) + (j() < o % 1 ? 1 : 0);
for (p = 0; p < q; p++) { var r = j(), s = n.r0 * Math.pow(n.r1 / n.r0, Math.pow(r, 1.5)), t = b(s); k.push({ em: j() * i, f: t, dura: Math.min(0.22, 0.012 + 11 / t), g: n.g * (0.25 + 0.75 * j()) * Math.sqrt(0.3 + 0.7 * m), sobe: 1 + 0.10 * j() + (l === "gole" ? 0.55 : l === "caixa" ? 0.22 * j() : 0), lado: (j() - 0.5) * 1.2, lugar: l }); } });
return k;
}
function f(h) {
var i = h.AudioContext || h.webkitAudioContext, j = null, k = null, l = null, m = [], n = {}, o = 0, p = 0, q = d(29), r = false, s = 0.12;
function t() {
j = new i(); k = j.createGain(); k.gain.value = 0; var w = j.createDynamicsCompressor(); w.threshold.value = -16; w.ratio.value = 5; k.connect(w); w.connect(j.destination);
var x = Math.round(j.sampleRate * 0.34), y = j.createBuffer(2, x, j.sampleRate), z, A, B; for (z = 0; z < 2; z++) { B = y.getChannelData(z); for (A = 0; A < x; A++) B[A] = (q() * 2 - 1) * Math.pow(1 - A / x, 3.2); }
l = j.createConvolver(); l.buffer = y; var C = j.createGain(), D = j.createBiquadFilter(); C.gain.value = 0.30; D.type = "lowpass"; D.frequency.value = 2600; l.connect(D); D.connect(C); C.connect(k);
var E = j.sampleRate * 3, F = j.createBuffer(1, E, j.sampleRate), G = 0; B = F.getChannelData(0); for (A = 0; A < E; A++) { G = G * 0.86 + (q() * 2 - 1) * 0.5; B[A] = G; } for (A = 0; A < 2000; A++) B[E - 2000 + A] = B[E - 2000 + A] * (1 - A / 2000) + B[A] * A / 2000;
[["torneira", 3200, 0.5, 0.055], ["tubo", 900, 0.7, 0.05], ["caixa", 480, 0.6, 0.15], ["caixa", 1700, 0.5, 0.045]].forEach(function (H, I) { var J = j.createBufferSource(), K = j.createBiquadFilter(), L = j.createGain(); J.buffer = F; J.loop = true; J.playbackRate.value = 0.83 + 0.09 * I; K.type = "bandpass"; K.frequency.value = H[1]; K.Q.value = H[2]; L.gain.value = 0; J.connect(K); K.connect(L); L.connect(k); if (H[0] === "caixa") L.connect(l); J.start(0, I * 0.6); m.push({ k: H[0], g: L, v: H[3], f: K, f0: H[1] }); });
}
function u(w, x) {
var y = j.createOscillator(), z = j.createGain(), A = j.createStereoPanner ? j.createStereoPanner() : null, B = x + w.em, C = Math.min(w.f, 9000); y.type = "sine"; y.frequency.setValueAtTime(C, B); y.frequency.exponentialRampToValueAtTime(C * w.sobe, B + w.dura);
z.gain.setValueAtTime(0.0001, B); z.gain.exponentialRampToValueAtTime(w.g, B + Math.min(0.004, w.dura * 0.15)); z.gain.exponentialRampToValueAtTime(0.0001, B + w.dura); y.connect(z); if (A) { A.pan.value = w.lado; z.connect(A); A.connect(k); } else z.connect(k); if (w.lugar === "caixa" || w.lugar === "gole") z.connect(l); y.start(B); y.stop(B + w.dura + 0.02);
}
function v() {
if (!r || !j || j.state !== "running") { p = 0; return; } var w = j.currentTime; if (p < w) p = w + 0.02;
while (p < w + 0.25) { e(n, s, q).forEach(function (x) { u(x, p); }); p += s; }
m.forEach(function (x) { var y = Math.max(0, Math.min(1, n[x.k] || 0)); x.g.gain.setTargetAtTime(x.v * Math.sqrt(y) * (y > 0.01 ? 0.75 + 0.5 * q() : 0), w, 0.12); x.f.frequency.setTargetAtTime(x.f0 * (0.85 + 0.3 * q()), w, 0.2); });
}
return {
existe: !!i,
ligar: function (w) { r = !!w && !!i; if (r && !j) { try { t(); } catch (x) { j = null; r = false; return false; } } if (!j) return false; if (r) { if (j.resume) j.resume(); if (!o) o = h.setInterval(v, 90); } k.gain.setTargetAtTime(r ? 1.8 : 0, j.currentTime, 0.08); return r; },
nivel: function (w) { n = w || {}; },
pingo: function () { if (r && j && j.state === "running") { var w = 0.0022 + 0.003 * q(); u({ em: 0, f: b(w), dura: 0.07, g: 0.13, sobe: 1.35, lado: (q() - 0.5) * 0.5, lugar: "caixa" }, j.currentTime + 0.01); } },
ligado: function () { return r; }, estado: function () { return j ? j.state : "parado"; }, _ctx: function () { return j; }, _geral: function () { return k; },
destruir: function () { r = false; if (o) h.clearInterval(o); o = 0; if (j && j.close) { try { j.close(); } catch (w) {} } j = null; }
};
}
var g = { VERSAO: 1, criar: f, bolhas: e, tomDaBolha: b, sorteio: d };
a.HidSimSom = g;
if (typeof module !== "undefined" && module.exports) module.exports = g;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
