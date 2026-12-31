/*RA:78c7cb0d8e2969c8d8c3b263cbc783cc:a7a193abc3d6781cf22958085dd0c647*/
(function (a) {
"use strict";
function b(o, p) { if (a[o]) return a[o]; if (typeof require === "function") { try { return require(p); } catch (q) { return null; } } return null; }
var c = b("Planta3D", "./planta3d.js"), d = b("ProjLer", "./projler.js");
var e = 0.0254 / 72;
var f = [50, 75, 100, 125];
var g = [[0.09, 0.5], [0.10, 0.6], [0.115, 0.6], [0.12, 0.7], [0.14, 0.9], [0.15, 1.0], [0.19, 0.6], [0.20, 0.6], [0.25, 0.35]];
function h(o) { var p = o.x2 - o.x1, q = o.y2 - o.y1; return Math.sqrt(p * p + q * q); }
function i(o) { return Math.round(o * 100) / 100; }
function j(o) { for (var p = 0; p < g.length; p++) if (Math.abs(o - g[p][0]) <= 0.006) return g[p][1]; return 0; }
function k(o) {
var p = {};
(o || []).forEach(function (r) { var s = /(?:esc(?:ala)?\.?\s*:?\s*)?1\s*[\/:]\s*(\d{2,4})\b/i.exec(r.s || r.txt || ""); if (s && /esc|^\s*1\s*[\/:]/i.test(r.s || r.txt || "")) { var t = +s[1]; if (t >= 10 && t <= 1000) p[t] = (p[t] || 0) + 1; } });
var q = Object.keys(p).sort(function (r, s) { return p[s] - p[r]; });
return q.length ? +q[0] : 0;
}
function l(o, p) {
p = p || {};
c = c || b("Planta3D", "./planta3d.js");
var q = {};
(o || []).forEach(function (v) { if (v.curva) return; var w = Math.round((v.largura || 0) * 100) / 100; (q[w] = q[w] || { L: 0, segs: [] }); q[w].L += h(v); q[w].segs.push(v); });
var r = Object.keys(q).filter(function (v) { return +v > 0; }).sort(function (v, w) { return q[w].L - q[v].L; }).slice(0, p.nCanetas || 8);
var s = p.escala ? [p.escala] : f, t = [], u = null;
r.forEach(function (v) {
var w = q[v].segs.filter(function (y) { return h(y) > 2; });
if (w.length < 10) return;
if (w.length > 6000) { var x = Math.ceil(w.length / 6000); w = w.filter(function (y, z) { return z % x === 0; }); }
s.forEach(function (y) {
var z = e * y, A = w.map(function (G) { return { x1: G.x1 * z, y1: G.y1 * z, x2: G.x2 * z, y2: G.y2 * z, layer: "c" }; });
var B = c.detectarParedes(A, { espMin: 0.06, espMax: 0.40 });
var C = 0, D = 0;
var E = 0;
B.paredes.forEach(function (G) { if (G.ligada === false) return; D += G.comprimento; var H = j(G.espessura); if (H) { C += G.comprimento; E += G.comprimento * H; } });
var F = { caneta: +v, D: y, fator: z, metrosComuns: i(C), metros: i(D), score: E / y };
t.push(F);
if (!u || F.score > u.score) u = F;
});
});
return { melhor: u, candidatos: t.sort(function (v, w) { return w.score - v.score; }) };
}
function m(o, p) {
p = p || {};
c = c || b("Planta3D", "./planta3d.js"); d = d || b("ProjLer", "./projler.js");
if (!c || !d) return { ok: false, erro: "motores de planta não carregaram" };
var q = o.segmentos || o.segs || [], r = o.textos || [];
if (!q.length) return { ok: false, erro: "a página não tem traço vetorial (é imagem/escaneada): use o caminho de imagem" };
var s = [];
var t = k(r);
var u = l(q, { escala: p.escala || 0 });
var v = u.melhor;
if (!v || v.metrosComuns < 3) return { ok: false, erro: "nenhuma caneta da página forma paredes plausíveis em 1/50–1/125", escolha: u };
var w = "plausibilidade";
if (t && !p.escala) {
var x = l(q, { escala: t }).melhor;
if (x && x.metrosComuns >= 0.6 * v.metrosComuns) { if (t !== v.D) s.push("escala do carimbo 1/" + t + " usada (a plausibilidade sozinha preferia 1/" + v.D + ")"); v = x; w = "carimbo"; }
else s.push("escala do carimbo 1/" + t + " não confere com as paredes; usada 1/" + v.D + " pela espessura das paredes");
}
if (!r.length) s.push("a página não tem texto (fonte virada em traço): sem cotas, títulos nem nomes de ambiente legíveis — escala pela espessura das paredes, ambientes sem nome");
var y = v.fator, z = v.caneta, A = "pdf-parede";
var B = q.map(function (I) {
var J = !I.curva && Math.abs((I.largura || 0) - z) < 0.006;
var K = { x1: I.x1 * y, y1: -I.y1 * y, x2: I.x2 * y, y2: -I.y2 * y, layer: J ? A : "pdf-" + (Math.round((I.largura || 0) * 100) / 100), curva: !!I.curva };
return K;
});
var C = {}; B.forEach(function (I) { C[I.layer] = (C[I.layer] || 0) + 1; });
var D = r.map(function (I) { return { txt: I.s || I.txt || "", x: (I.x || 0) * y, y: -(I.y || 0) * y, layer: "pdf-texto" }; });
var E = { segmentos: B, textos: D, layers: C, inserts: [], hachuras: [], cotas: [], unidade: { origem: "pdf-" + w, fator: y } };
var F = {}; Object.keys(C).forEach(function (I) { F[I] = { classe: I === A ? "parede" : "anotacao", sub: "", fonte: I === A ? "caneta" : "", regra: I === A ? "traço de " + z + " pt: a caneta que forma paredes plausíveis" : "" }; });
F["pdf-texto"] = { classe: "ambiente-rotulo", sub: "", fonte: "pdf", regra: "texto do PDF" };
var G = { camadas: F, blocos: {}, naoReconhecidos: { camadas: [], blocos: [] }, resumo: { camadas: Object.keys(F).length } };
var H = d.ler(E, G, { alturas: p.alturas, peDireitoPadrao: p.peDireitoPadrao, celVista: p.celVista || 3 });
if (!H.ok) return H;
H.fonte = "pdf";
H.pdf = { caneta: z, escala: "1/" + v.D, origemEscala: w, fator: y, candidatos: u.candidatos.slice(0, 8) };
H.avisos = s.concat(H.avisos || []);
H.elementos.forEach(function (I) { I.porque = "PDF, escala 1/" + v.D + " (" + w + "), caneta " + z + " pt · " + I.porque; });
return H;
}
var n = { escolher: l, lerPagina: m, escalaDoTexto: k, PT_M: e };
a.ProjPdf = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : globalThis);
