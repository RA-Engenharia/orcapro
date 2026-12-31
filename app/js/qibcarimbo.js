/*RA:92a5bc1043c4815950605fb73585aa74:154b74d587b34f73d2ee0d2b74aa6b04*/
(function (a) {
"use strict";
function b(p, q) { var r = +p; return isFinite(r) ? r : (q == null ? 0 : q); }
function c(p) { return Math.round(p * 100) / 100; }
function d(p) { return String(p == null ? "" : p); }
var e = {
"Título": "obra", "Projeto - Título": "obra", "Projeto - Endereço": "local", "Projeto - Cliente": "proprietario",
"Pavimento": "pavimento", "Desenho - Pavimento": "pavimento", "Conteúdo da Prancha": "conteudo", "Desenho - Título": "conteudo",
"Nº da folha": "folhaN", "Nº de folhas": "folhas", "Data": "data", "Desenho - Data": "data", "Escala": "escala",
"Revisões - Números": "revNumero", "Revisões - Comentários": "revDescricao", "Revisões - Datas": "revData", "Revisões - Autores": "revAutor",
"Projeto - Tipo": "projeto", "Disciplina": "projeto", "Conferência": "revisor"
};
function f(p, q) {
q = q || {};
var r = p.objs, s, t = Object.keys(r);
function u(R) { return R ? r[R] || null : null; }
function v(R) { var S = u(R); return S ? { x: b(S.x), y: b(S.y) } : null; }
var w = [], x = [], y = [], z = [], A = [], B = [];
t.forEach(function (R) {
var S = r[R];
if (S._c === "TCadHatch") w.push(S); else if (S._c === "TCadLine") x.push(S); else if (S._c === "TCadPolygon") y.push(S);
else if (S._c === "TCadText" || S._c === "TCadField") z.push(S); else if (S._c === "TCadCircle") A.push(S); else if (S._c === "TCadImage") B.push(S);
});
var C = 1e9, D = -1e9, E = 1e9, F = -1e9;
function G(R) { if (!R) return; C = Math.min(C, R.x); D = Math.max(D, R.x); E = Math.min(E, R.y); F = Math.max(F, R.y); }
x.forEach(function (R) { G(v(R.initialPos)); G(v(R.finalPos)); });
y.concat(w).forEach(function (R) { (R.points || []).forEach(function (S) { G(v(S)); }); });
if (!(D > C)) throw new Error("A folha não tem moldura nem linhas: não achei o carimbo neste arquivo.");
var H = q.xMin;
if (H == null) {
H = 1e9;
w.forEach(function (R) { (R.points || []).forEach(function (S) { var T = v(S); if (T && T.x > (C + D) / 2) H = Math.min(H, T.x); }); });
if (H === 1e9) z.forEach(function (R) { var S = v(R.position); if (S && S.x > (C + D) / 2) H = Math.min(H, S.x - 0.1); });
}
if (!(H < D)) throw new Error("Não achei a coluna do carimbo na metade direita da folha.");
var I = D, J = F, K = E, L = 10;
function M(R) { return c((R - H) * L); }
function N(R) { return c((J - R) * L); }
var O = { versao: 1, origem: "QiBuilder", nome: q.nome || "Carimbo importado", w: c((I - H) * L), h: c((J - K) * L),
papel: { w: c((D - C) * L), h: c((F - E) * L) }, linhas: [], faixas: [], textos: [], logo: null, logoImagem: "" };
var P = 0.02;
function Q(R, S, T) {
if (!R || !S) return;
if (R.x < H - P && S.x < H - P) return;
if (R.x < H - P || S.x < H - P) {
var U = (H - R.x) / (S.x - R.x), V = { x: H, y: R.y + U * (S.y - R.y) };
if (R.x < H) R = V; else S = V;
}
O.linhas.push({ x1: M(R.x), y1: N(R.y), x2: M(S.x), y2: N(S.y), pena: c(Math.max(0.13, b(T, 25) / 100)) });
}
x.forEach(function (R) { Q(v(R.initialPos), v(R.finalPos), R.lineWidth); });
y.forEach(function (R) {
var S = (R.points || []).map(v).filter(Boolean), T;
for (T = 0; T + 1 < S.length; T++) Q(S[T], S[T + 1], R.lineWidth);
if (R.closed && S.length > 2) Q(S[S.length - 1], S[0], R.lineWidth);
});
w.forEach(function (R) {
var S = (R.points || []).map(v).filter(Boolean);
if (S.length < 3) return;
var T = S.map(function (Z) { return Z.x; }), U = S.map(function (Z) { return Z.y; });
var V = Math.max(H, Math.min.apply(null, T)), W = Math.max.apply(null, T), X = Math.min.apply(null, U), Y = Math.max.apply(null, U);
if (W <= H) return;
O.faixas.push({ x: M(V), y: N(Y), w: c((W - V) * L), h: c((Y - X) * L) });
});
A.forEach(function (R) {
var S = v(R.center), T = b(R.radiusX), U = 12, V;
if (!S || S.x < H) return;
for (V = 0; V < U; V++) {
var W = 2 * Math.PI * V / U, X = 2 * Math.PI * (V + 1) / U;
Q({ x: S.x + T * Math.cos(W), y: S.y + T * Math.sin(W) }, { x: S.x + T * Math.cos(X), y: S.y + T * Math.sin(X) }, R.lineWidth);
}
});
z.forEach(function (R) {
var S = v(R.position), T = u(R.font);
if (!S || S.x < H - P) return;
var U = c(b(T && T.height, 0.2) * L), V = R._c === "TCadField" ? u(R.field) : null;
var W = R.horizAlignment === 1 ? "C" : (R.horizAlignment === 2 ? "D" : "E");
var X = { s: d(R.text), x: M(S.x), y: N(S.y), h: U, al: W, va: b(R.vertAlignment), negrito: !!(T && T.bold) };
if (R.textWrap) X.largura = c(b(R.width) * L);
if (V) { X.qiCampo = d(V.name); var Y = X.qiCampo.replace(/°/g, "º"); if (e[Y]) X.campo = e[Y]; }
O.textos.push(X);
});
B.forEach(function (R) {
var S = (R.points || []).map(v).filter(Boolean);
if (S.length < 2) return;
var T = S.map(function (_) { return _.x; }), U = S.map(function (_) { return _.y; });
var V = Math.min.apply(null, T), W = Math.max.apply(null, T), X = Math.max.apply(null, U), Y = Math.min.apply(null, U);
if (W < H) return;
O.logo = { x: M(V), y: N(X), w: c((W - V) * L), h: c((X - Y) * L) };
var Z = R.imageBlob;
if (Z && Z.length > 8 && Z[0] === 0x89 && Z[1] === 0x50) O.logoImagem = "data:image/png;base64," + g(Z);
else if (Z && Z.length > 3 && Z[0] === 0xFF && Z[1] === 0xD8) O.logoImagem = "data:image/jpeg;base64," + g(Z);
});
return O;
}
function g(p) {
if (typeof Buffer !== "undefined" && Buffer.from) return Buffer.from(p).toString("base64");
var q = "", r, s = 8192;
for (r = 0; r < p.length; r += s) q += String.fromCharCode.apply(null, Array.prototype.slice.call(p.subarray(r, r + s)));
return a.btoa(q);
}
function h(p) {
if (!p || p.versao !== 1 || !(b(p.w) > 20) || !(b(p.h) > 20) || !Array.isArray(p.linhas) || !Array.isArray(p.textos)) return null;
return p;
}
var i = { obra: 1, local: 1, proprietario: 1, pavimento: 1, conteudo: 1, data: 1, escala: 1, folhaN: 1, folhas: 1, revNumero: 1, revDescricao: 1, revData: 1, revAutor: 1, projeto: 1, revisor: 1 };
function j(p) {
var q; try { q = JSON.parse(d(p).replace(/^\uFEFF/, "")); } catch (v) { throw new Error("O arquivo não é um carimbo do OrçaPRO (não consegui ler)."); }
if (!h(q)) throw new Error("O arquivo não é um carimbo do OrçaPRO (faltam medidas, linhas ou textos).");
function r(v, w) { if (typeof v !== "number" || !isFinite(v) || Math.abs(v) > 5000) throw new Error("Carimbo com medida inválida em " + w + "."); return c(v); }
function s(v, w) { if (v == null) return []; if (!Array.isArray(v) || v.length > 5000) throw new Error("Carimbo com " + w + " inválidas."); return v; }
function t(v, w) { return { x: r(v && v.x, w), y: r(v && v.y, w), w: r(v && v.w, w), h: r(v && v.h, w) }; }
var u = { versao: 1, origem: d(q.origem).slice(0, 40), nome: (d(q.nome) || "Carimbo importado").slice(0, 120), w: r(q.w, "largura"), h: r(q.h, "altura"), papel: null, logo: null, logoImagem: "" };
u.papel = q.papel ? { w: r(q.papel.w, "papel"), h: r(q.papel.h, "papel") } : { w: u.w, h: u.h };
u.linhas = s(q.linhas, "linhas").map(function (v) { return { x1: r(v && v.x1, "linhas"), y1: r(v && v.y1, "linhas"), x2: r(v && v.x2, "linhas"), y2: r(v && v.y2, "linhas"), pena: r(v && v.pena != null ? v.pena : 0.25, "linhas") }; });
u.faixas = s(q.faixas, "faixas").map(function (v) { return t(v, "faixas"); });
u.textos = s(q.textos, "letras").map(function (v) {
var w = { s: d(v && v.s).slice(0, 2000), x: r(v && v.x, "textos"), y: r(v && v.y, "textos"), h: r(v && v.h, "textos"), al: v.al === "C" || v.al === "D" ? v.al : "E", va: v.va === 1 || v.va === 2 ? v.va : 0, negrito: !!v.negrito };
if (!(w.h > 0)) throw new Error("Carimbo com medida inválida em textos.");
if (v.largura > 0) w.largura = r(v.largura, "textos");
if (v.campo) { if (!Object.prototype.hasOwnProperty.call(i, v.campo)) throw new Error("Carimbo com campo desconhecido: " + d(v.campo).slice(0, 40) + "."); w.campo = v.campo; }
return w;
});
if (q.logo && q.logoImagem) {
if (!/^data:image\/(png|jpeg);base64,[A-Za-z0-9+\/=]+$/.test(d(q.logoImagem))) throw new Error("O logo do carimbo precisa ser uma imagem PNG ou JPEG.");
u.logo = t(q.logo, "logo"); u.logoImagem = q.logoImagem;
}
if (u.w > 0.6 * u.h) throw new Error("O carimbo precisa ser a coluna da folha inteira (mais alta que larga); este tem " + Math.round(u.w) + " × " + Math.round(u.h) + " mm.");
return u;
}
function k(p, q) { return d(p).length * q / 0.716 * 0.58; }
function l(p, q, r) {
var s = [];
d(p).split(/\r?\n/).forEach(function (t) {
if (!(r > 0) || k(t, q) <= r) { s.push(t); return; }
var u = t.split(" "), v = "";
u.forEach(function (w) {
var x = v ? v + " " + w : w;
if (k(x, q) > r && v) { s.push(v); v = w; } else v = x;
});
if (v) s.push(v);
});
return s;
}
function m(p, q, r) {
var s = b(r.k, 1), t = { x: r.x, y: r.y, w: r.w, h: r.h, k: s, retangulos: [], linhas: [], textos: [], logos: [], zonas: [], dados: q, modeloConta: true };
function u(y) { return c(y * s); }
t.retangulos.push({ x: 0, y: 0, w: u(p.w), h: u(p.h), camada: "RA-CARIMBO-MOLDURA" });
p.linhas.forEach(function (y) { t.linhas.push({ x1: u(y.x1), y1: u(y.y1), x2: u(y.x2), y2: u(y.y2), camada: y.pena >= 0.4 ? "RA-CARIMBO-MOLDURA" : "RA-CARIMBO-LINHA" }); });
(p.faixas || []).forEach(function (y) { t.retangulos.push({ x: u(y.x), y: u(y.y), w: u(y.w), h: u(y.h), camada: "RA-CARIMBO-LINHA", faixa: true }); });
var v = (q.revisoes && q.revisoes.length) ? q.revisoes[q.revisoes.length - 1] : {};
var w = d(q.folha).split("/");
var x = { obra: q.obra, local: q.local, proprietario: q.proprietario, pavimento: q.pavimento, conteudo: q.conteudo, data: q.data, escala: q.escala,
folhaN: q.folhaN != null ? q.folhaN : w[0], folhas: q.folhas != null ? q.folhas : w[1], revNumero: v.rev, revDescricao: v.desc, revData: v.data,
revAutor: v.exec, projeto: q.projeto, revisor: v.ver };
p.textos.forEach(function (y) {
var z = y.campo ? d(x[y.campo]) : y.s;
if (y.campo) t.zonas.push({ campo: y.campo, x: u(y.al === "C" ? y.x - 20 : y.x), y: u(y.y - y.h * 1.6), w: u(40), h: u(y.h * 2.2) });
if (!z) return;
var A = y.h, B = l(z, A, y.largura || 0), C = A * 1.6;
var D = y.va === 2 ? y.y + A : (y.va === 1 ? y.y + A / 2 - (B.length - 1) * C / 2 : y.y);
B.forEach(function (E, F) {
t.textos.push({ s: E, x: u(y.x), y: u(D + F * C), h: u(A), al: y.al === "D" ? "E" : y.al, camada: y.campo ? "RA-CARIMBO-TEXTO" : "RA-CARIMBO-ROTULO",
negrito: !!y.negrito, campo: y.campo || "" });
});
});
if (p.logo) t.logos.push({ x: u(p.logo.x), y: u(p.logo.y), w: u(p.logo.w), h: u(p.logo.h), imagem: p.logoImagem || "" });
return t;
}
function n(p, q, r, s) {
var t = q.h - 2 * s, u = c(t / p.h), v = c(p.w * u);
var w = { x: r, y: s, w: q.w - r - s, h: t }, x = { x: c(q.w - s - v), y: s, w: v, h: t, k: u };
return { papel: q, colW: v, modelo: "RA", modeloConta: true, moldura: w, carimbo: x,
area: { x: r + 3, y: s + 3, w: c(w.w - v - 6), h: t - 6 }, coluna: { x: x.x, y: s, w: v, h: t } };
}
var o = { CAMPOS: e, extrair: f, validar: h, deArquivo: j, desenhar: m, geometria: n, quebrar: l };
a.QibCarimbo = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : this);
