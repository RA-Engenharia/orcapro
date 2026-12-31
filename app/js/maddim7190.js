/*RA:7df74e57e9da9021b1722d7035e4daa9:565b462d0ae8883340f2d5c9f820bac8*/
(function (a) {
"use strict";
var b = a.MadMateriais || (typeof require === "function" ? require("./madmateriais.js") : null);
var c = a.MadViga || (typeof require === "function" ? require("./madviga.js") : null);
function d(g, h) { var i = Math.pow(10, h); return Math.round(g * i) / i; }
function e(g, h) { return (h == null ? g.toFixed(2) : g.toFixed(h)).replace(".", ","); }
var f = {};
f.resistencias = function (g, h) { return b.resistencias(g, h); };
f.perfilEResist = function (g, h) {
if (h && typeof h === "object") {
if (!h.completo) throw new Error("maddim7190: perfil incompleto");
return { p: h, f: b.resistencias2022(g, h) };
}
return { p: b.perfil(h), f: b.resistencias(g, h) };
};
f.vigaFletida = function (g) {
var h = f.perfilEResist(g.classe, g.perfil), i = h.p, j = h.f;
var k = i.gamaG === i.gamaQ;
var l = g.b, m = g.h, n = g.L, o = g.apoios;
var p = g.G || {}, q = g.Q || {};
var r = p.d || [], s = p.p || [], t = q.d || [], u = q.p || [];
var v = i.eRigidez === "E0m" ? j.E0m : j.Eef;
var w = v * 1e3 * l * m * m * m / 12;
var x = s.concat(u).map(function (T) { return T[0]; })
.concat(r.concat(t).map(function (T) { return T[0]; }))
.concat(r.concat(t).map(function (T) { return T[1]; }));
var y = c.resolver(n, o, r, s, w, x), z = c.resolver(n, o, t, u, w, x);
var A = l * m * m / 6, B = y.nos.length, C;
var D = 0, E = 0;
for (C = 0; C < B; C++) {
if (k) {
D = Math.max(D, Math.abs(y.M[C] + z.M[C]));
E = Math.max(E, Math.abs(y.V[C] + z.V[C]));
} else {
D = Math.max(D, Math.abs(i.gamaG * y.M[C] + i.gamaQ * z.M[C]));
E = Math.max(E, i.gamaG * Math.abs(y.V[C]) + i.gamaQ * Math.abs(z.V[C]));
}
}
var F = k ? i.gamaG * D : D, G = k ? i.gamaG * E : E;
var H = new Float64Array(B);
for (C = 0; C < B; C++) H[C] = i.flecha === "2022" ? y.w[C] * (1 + i.phi) + z.w[C] * (1 + i.psi2 * i.phi) : (y.w[C] + i.psi2 * z.w[C]) * (1 + i.phi);
var I = o.slice().sort(function (T, U) { return T - U; });
var J = [[0, I[0], true]];
for (C = 0; C + 1 < I.length; C++) J.push([I[C], I[C + 1], false]);
J.push([I[I.length - 1], n, true]);
var K = 0, L = null;
J.forEach(function (T) {
var U = T[0], V = T[1], W = T[2];
if (V - U < 0.05) return;
var X = -1;
for (var Y = 0; Y < B; Y++) if (y.nos[Y] >= U - 1e-6 && y.nos[Y] <= V + 1e-6) X = Math.max(X, Math.abs(H[Y]));
if (X < 0) return;
var Z = (V - U) / (W ? i.limBalanco : i.limVao);
if (X / Z > K) { K = X / Z; L = { a: U, c: V, balanco: W, w: X, lim: Z }; }
});
var M = F / A / 1e3, N = 1.5 * G / (l * m) / 1e3;
var O = M / j.fmd, P = N / j.fvd;
var Q = {};
Object.keys(y.reacoes).forEach(function (T) { Q[T] = [y.reacoes[T], z.reacoes[T] || 0]; });
var R = [
"Seção " + e(l * 100, 0) + " × " + e(m * 100, 0) + " cm, classe " + j.classe.nome + "; W = b·h²/6 = " + e(A * 1e6, 0) + " cm³; vão total " + e(n) + " m sobre " + o.length + " apoios.",
"Coeficientes (" + i.nome + "): kmod = " + e(i.kmod, 3) + " (" + (i.kmodPartes || "") + "); γG = " + e(i.gamaG, 1) + ", γQ = " + e(i.gamaQ, 1) + "; " + (i.flexaoPor === "fmd" && j.fmd !== j.fc0d ? "fm,d = kmod·fm,k/γw = " + e(j.fmd) + " MPa; " : "fc0,d = kmod·fc0,k/γwc = " + e(j.fc0d) + " MPa (flexão pela borda comprimida); ") + "fv,d = kmod·fv,k/γwv = " + e(j.fvd) + " MPa; E da flecha = " + e(v, 0) + " MPa." + "",
"Flexão: Md = " + e(F) + " kN·m → σMd = Md/W = " + e(M) + " MPa ≤ fd = " + e(j.fmd) + " MPa → η = " + e(O, 3) + ".",
"Cisalhamento: Vd = " + e(G) + " kN → τd = 1,5·Vd/(b·h) = " + e(N, 3) + " MPa ≤ fv,d = " + e(j.fvd, 3) + " MPa → η = " + e(P, 3) + ".",
L ? "Flecha final " + (i.flecha === "2022" ? "wG(1 + φ) + wQ(1 + ψ2·φ)" : "(wG + ψ2·wQ)(1 + φ)") + ", E = " + (i.eRigidez === "E0m" ? "E0,med" : "kmod·Ec0,m") + ", ψ2 = " + e(i.psi2, 1) + ", φ = " + e(i.phi, 1) + ": " + e(L.w * 1000, 1) + " mm no " + (L.balanco ? "balanço" : "vão") + " de " + e(L.c - L.a) + " m ≤ " + e(L.lim * 1000, 1) + " mm (" + (L.balanco ? "L/" + i.limBalanco : "L/" + i.limVao) + ") → η = " + e(K, 3) + "." : "Flecha: sem trecho verificável."
];
var S = Math.max(O, P, K);
return {
Md: F, Vd: G, eta_flexao: O, eta_cisalh: P, eta_flecha: K, eta: S, ok: S <= 1.0 + 1e-9,
reacoes: Q, passos: R, norma: i.fonte,
resumo: { Md_kNm: d(F, 2), Vd_kN: d(G, 2), eta_flexao: d(O, 3), eta_cisalh: d(P, 3), eta_flecha: d(K, 3) }
};
};
f.betaM = function (g, h) {
var i = g / h;
return 4 / Math.PI * (4 / 1.4) * Math.pow(i, 1.5) / Math.sqrt(i - 0.63);
};
f.kc = function (g, h) {
if (g <= 0.3) return 1;
var i = 0.5 * (1 + h * (g - 0.3) + g * g);
return 1 / (i + Math.sqrt(i * i - g * g));
};
f.compressao2022 = function (g) {
var h = f.perfilEResist(g.classe, g.perfil), i = h.p, j = h.f;
if (i.edicao !== "2022") throw new Error("maddim7190: compressao2022 exige perfil da 2022");
var k = g.b, l = g.h, m = k * l, n = k * l * l / 6, o = l * k * k / 6;
var p = l / Math.sqrt(12), q = k / Math.sqrt(12);
var r = g.L0x / p, s = g.L0y / q;
var t = Math.sqrt(j.fc0k / j.E005) / Math.PI;
var u = r * t, v = s * t;
var w = f.kc(u, i.betaC), x = f.kc(v, i.betaC);
var y = (g.N || 0) / m / 1e3, z = Math.abs(g.Mx || 0) / n / 1e3, A = Math.abs(g.My || 0) / o / 1e3;
var B, C, D = u <= 0.3 && v <= 0.3;
if (D) {
B = Math.pow(y / j.fc0d, 2) + z / j.fmd + i.kM * A / j.fmd;
C = Math.pow(y / j.fc0d, 2) + i.kM * z / j.fmd + A / j.fmd;
} else {
B = y / (w * j.fc0d) + z / j.fmd + i.kM * A / j.fmd;
C = y / (x * j.fc0d) + i.kM * z / j.fmd + A / j.fmd;
}
var E = 40 * Math.sqrt(12);
var F = Math.max(B, C), G = Math.max(r, s) > E;
var H = [
"Seção " + e(k * 100, 0) + " × " + e(l * 100, 0) + " cm, " + j.classe.nome + "; A = " + e(m * 1e4, 0) + " cm²; fc0,d = " + e(j.fc0d) + " MPa; fm,d = " + e(j.fmd) + " MPa; E0,05 = " + e(j.E005, 0) + " MPa; kmod = " + e(i.kmod, 3) + ".",
"Esbeltez: λx = L0x/ix = " + e(g.L0x) + "/" + e(p, 4) + " = " + e(r, 1) + "; λy = " + e(s, 1) + " (limite 40·√12 = 138,6 pela 9.3 (L0 ≤ 40 × a dimensão transversal; 6.5.3: 140)" + (G ? " — EXCEDIDO" : "") + "). λrel = (λ/π)·√(fc0,k/E0,05): " + e(u, 3) + " / " + e(v, 3) + ".",
D ? "λrel ≤ 0,30 nos dois eixos: dispensa a verificação de estabilidade (6.5.5); resistência da seção (σN/fc0,d)² + σM/fm,d (+ kM·σM do outro eixo) = " + e(F, 3) + "." :
"kc = 1/(k + √(k² − λrel²)), k = 0,5[1 + βc(λrel − 0,3) + λrel²], βc = " + e(i.betaC, 1) + ": kcx = " + e(w, 3) + ", kcy = " + e(x, 3) + ".",
D ? "" : "σN,d = " + e(y, 3) + " MPa; σMx,d = " + e(z, 3) + "; σMy,d = " + e(A, 3) + " MPa. σN/(kcx·fc0,d) + σMx/fm,d + kM·σMy/fm,d = " + e(B, 3) + "; σN/(kcy·fc0,d) + kM·σMx/fm,d + σMy/fm,d = " + e(C, 3) + " (kM = " + e(i.kM, 1) + ").",
"NBR 7190-1:2022, itens 6.5.3–6.5.5 (Ineq. 13–14)."
].filter(Boolean);
return { eta: F, ok: F <= 1 + 1e-9 && !G, lambda: [r, s], lambdaRel: [u, v], kc: [w, x], esbelto: G, passos: H, norma: i.fonte };
};
f.estabilidadeLateral2022 = function (g) {
var h = f.perfilEResist(g.classe, g.perfil), i = h.p, j = h.f;
var k = f.betaM(g.h, g.b), l = j.Eef, m = g.L1 / g.b, n = l / (k * j.fmd);
var o = m <= n, p = l / (k * m);
var q = o ? 0 : g.sigmaMd / p;
return {
eta: q, ok: q <= 1 + 1e-9, dispensa: o, betaM: k, limite: n,
passos: ["βM = " + e(k, 2) + " (h/b = " + e(g.h / g.b, 2) + "); E0,ef = kmod·E0,med = " + e(l, 0) + " MPa; L1/b = " + e(m, 1) + (o ? " ≤ E0,ef/(βM·fm,d) = " + e(n, 1) + " → dispensada." : " > " + e(n, 1) + " → σc,d = " + e(g.sigmaMd, 2) + " ≤ E0,ef/(βM·L1/b) = " + e(p, 2) + " MPa → η = " + e(q, 3) + "."),
"NBR 7190-1:2022, item 6.5.6 (Eq. 25–28)."]
};
};
f.barra2022 = function (g) {
var h = f.perfilEResist(g.classe, g.perfil), i = h.p, j = h.f;
var k = g.b, l = g.h, m = k * l, n = k * l * l / 6, o = l * k * k / 6;
var p = g.N || 0, q = Math.abs(g.My || 0) / n / 1e3, r = Math.abs(g.Mz || 0) / o / 1e3;
var s = { verif: [], eta: 0, governa: null, esbelto: false, lambda: null };
function t(E, F, G) { s.verif.push({ nome: E, eta: F, passos: G }); if (F > s.eta) { s.eta = F; s.governa = E; } }
if (p < 0) {
var u = f.compressao2022({ N: -p, Mx: g.My, My: g.Mz, b: k, h: l, L0x: g.L0y, L0y: g.L0z, classe: g.classe, perfil: g.perfil });
t("flexocompressão", u.esbelto ? Math.max(u.eta, 1.0001) : u.eta, u.passos);
s.lambda = u.lambda; s.kc = u.kc; s.esbelto = !!u.esbelto;
} else {
var v = p / m / 1e3;
var w = v / j.ft0d + q / j.fmd + i.kM * r / j.fmd, x = v / j.ft0d + i.kM * q / j.fmd + r / j.fmd;
t(p > 0 ? "flexotração" : "flexão", Math.max(w, x), ["σt,d = " + e(v, 3) + " MPa; σMy,d = " + e(q, 3) + "; σMz,d = " + e(r, 3) + " MPa; ft0,d = " + e(j.ft0d) + "; fm,d = " + e(j.fmd) + " MPa.",
"σt/ft0,d + σMy/fm,d + kM·σMz/fm,d = " + e(w, 3) + "; σt/ft0,d + kM·σMy/fm,d + σMz/fm,d = " + e(x, 3) + " (kM = " + e(i.kM, 1) + "; forma da NBR 7190:1997 7.3.6 / EN 1995-1-1 6.2.3)."]);
}
var y = Math.max(k, l), z = Math.min(k, l), A = 1 / (3 + 1.8 * z / y);
var B = 1.5 * Math.sqrt(Math.pow(g.Vy || 0, 2) + Math.pow(g.Vz || 0, 2)) / m / 1e3, C = Math.abs(g.T || 0) / (A * y * z * z) / 1e3;
t("cisalhamento + torção", (B + C) / j.fvd, ["τV = 1,5·√(Vy² + Vz²)/(b·h) = " + e(B, 3) + " MPa; τT = T/(α·a·c²) = " + e(C, 3) + " MPa (α = " + e(A, 3) + "); fv,d = " + e(j.fvd, 3) + " MPa (soma linear, a favor)."]);
if (q > 0 && g.L1 && l > k) {
var D = f.estabilidadeLateral2022({ b: k, h: l, L1: g.L1, sigmaMd: q, classe: g.classe, perfil: g.perfil });
t("estabilidade lateral", D.eta, D.passos);
}
s.ok = s.eta <= 1 + 1e-9;
return s;
};
f.deAnalise = function (g, h) {
var i = h.divisor || 1, j = h.trocarEixos !== false;
var k = g.Mz, l = h.kmAlfaQuando || "Mz<0";
if (h.kmAlfa && (l === "Mz<0" ? g.Mz < 0 : g.Mz > 0)) k = g.Mz / h.kmAlfa;
return {
N: g.N / i, My: j ? k / i : g.My / i, Mz: j ? g.My / i : k / i, Vy: g.Vy / i, Vz: g.Vz / i, T: (g.T || 0) / i,
b: h.b, h: h.h, L0y: h.L0y, L0z: h.L0z, L1: h.L1, classe: h.classe, perfil: h.perfil
};
};
f.L1PorBorda = function (g, h) { return g > 0 ? h.cima : h.baixo; };
f.circular2022 = function (g) {
var h = f.perfilEResist(g.classe, g.perfil), i = h.p, j = h.f;
var k = g.d, l = Math.PI * k * k / 4, m = Math.PI * k * k * k / 32, n = k / 4, o = g.L0 / n;
var p = o / Math.PI * Math.sqrt(j.fc0k / j.E005), q = f.kc(p, i.betaC);
var r = g.N || 0, s = Math.sqrt(Math.pow(g.My || 0, 2) + Math.pow(g.Mz || 0, 2)) / m / 1e3, t = r / l / 1e3;
var u = r < 0 ? (-t) / (q * j.fc0d) + s / j.fmd : t / j.ft0d + s / j.fmd;
var v = 4 / 3 * Math.sqrt(Math.pow(g.Vy || 0, 2) + Math.pow(g.Vz || 0, 2)) / l / 1e3 + (g.T ? 16 * Math.abs(g.T) / (Math.PI * k * k * k) / 1e3 : 0);
var w = v / j.fvd, x = o > 140, y = Math.max(u, w);
return {
eta: y, ok: y <= 1 + 1e-9 && !x, lambda: o, lambdaRel: p, kc: q, esbelto: x,
governa: u >= w ? (r < 0 ? "flexocompressão" : "flexotração") : "cisalhamento", eta_flexao: u, eta_cisalh: w,
passos: [
"Seção circular Ø" + e(k * 100, 0) + " cm, " + j.classe.nome + "; A = " + e(l * 1e4, 0) + " cm²; W = π·d³/32 = " + e(m * 1e6, 0) + " cm³; i = d/4 = " + e(n, 4) + " m.",
"λ = L0/i = " + e(g.L0) + "/" + e(n, 4) + " = " + e(o, 1) + (x ? " (limite 140 EXCEDIDO)" : "") + "; λrel = " + e(p, 3) + "; kc = " + e(q, 3) + " (βc = " + e(i.betaC, 1) + ").",
(r < 0 ? "Flexocompressão: |σN|/(kc·fc0,d) + σM/fm,d = " : "Flexotração: σt/ft0,d + σM/fm,d = ") + e(u, 3) + " (σN = " + e(t, 3) + " MPa, σM = " + e(s, 3) + " MPa).",
"Cisalhamento (seção circular): τ = 4/3·V/A" + (g.T ? " + 16·T/(π·d³)" : "") + " = " + e(v, 3) + " MPa ≤ fv,d = " + e(j.fvd, 3) + " MPa → η = " + e(w, 3) + "."
]
};
};
f.pilarDuplo2022 = function (g) {
if (g.espacadores) throw new Error("maddim7190: pilar composto COM espaçadores recusado — sem texto da 7190-1:2022 (ver comentário da função: dados necessários)");
var h = f.deAnalise(g.est, { b: g.b, h: g.h, L0y: g.L0y, L0z: g.L0z, L1: g.L1 || 0.01, classe: g.classe, perfil: g.perfil, divisor: 2, trocarEixos: !!g.trocarEixos });
var i = f.barra2022(h);
i.passos = ["Pilar duplo: 2 peças " + e(g.b * 100, 0) + " × " + e(g.h * 100, 0) + " cm; cada peça leva a metade dos esforços; L0y = " + e(g.L0y) + " m, L0z = " + e(g.L0z) + " m (sem ganho de inércia composta)."].concat(
i.verif.reduce(function (j, k) { return j.concat(k.passos); }, []));
return i;
};
f.kmAlfa = function (g) {
var h = b.classe2022(g.classe), i = g.tgAlfa, j = (g.tipo || "tracao") === "tracao", k = b.GAMA_2022, l = !!g.caracteristico;
if (h.incompleta) throw new Error("maddim7190: classe incompleta");
var m = l ? 1 : k.m, n = l ? 1 : k.v, o = l ? 1 : (j ? k.t : k.c);
var p = (h.fmk / m) / ((j ? 0.75 : 1.5) * h.fvk / n) * i, q = (h.fmk / m) / ((j ? h.ft90k : h.fc90k) / o) * i * i;
var r = 1 / Math.sqrt(1 + p * p + q * q);
return { km: r, passos: ["km,α (" + (j ? "tração" : "compressão") + " na borda cortada, tgα = " + e(i, 4) + ", valores " + (l ? "característicos" : "de cálculo: γm 1,4, γv 1,8, γ90 1,4") + "): 1/√(1 + (fm/(" + (j ? "0,75" : "1,5") + "·fv)·tgα)² + (fm/f" + (j ? "t90" : "c90") + "·tg²α)²) = 1/√(1 + " + e(p * p, 4) + " + " + e(q * q, 4) + ") = " + e(r, 4) + ".",
"EN 1995-1-1, 6.4.2 (fonte secundária — NBR 7190-1:2022 sem texto)."] };
};
f.alturaVariavel = function (g, h, i) { return { tgAlfa: Math.abs(h - g) / i, h: function (j) { return g + (h - g) * Math.min(1, Math.max(0, j / i)); } }; };
f.vigaAlturaVariavel2022 = function (g) {
var h = g.Lb, i = f.alturaVariavel(g.hA, g.hB, h), j = g.tgAlfa != null ? g.tgAlfa : i.tgAlfa;
var k = i.h(g.x), l = (g.bordaCortada || "cima") === "cima";
var m = l ? g.est.Mz < 0 : g.est.Mz > 0;
var n = null;
if (m) n = f.kmAlfa({ tgAlfa: j, classe: g.classe, tipo: "tracao", caracteristico: g.caracteristico }).km;
else if (g.compressaoTambem !== false) n = f.kmAlfa({ tgAlfa: j, classe: g.classe, tipo: "compressao", caracteristico: g.caracteristico }).km;
var o = f.L1PorBorda(g.est.Mz, g.trav);
var p = f.deAnalise(g.est, { b: g.b, h: k, L0y: g.L0y, L0z: g.L0z, L1: o, classe: g.classe, perfil: g.perfil, kmAlfa: n,
kmAlfaQuando: m ? (l ? "Mz<0" : "Mz>0") : (l ? "Mz>0" : "Mz<0") });
var q = f.barra2022(p);
q.h = k; q.kmAlfa = n; q.L1 = o;
q.passos = ["Viga de altura variável: h(x) = " + e(k * 100, 1) + " cm (" + e(g.hA * 100, 1) + " → " + e(g.hB * 100, 1) + " cm em " + e(h) + " m); borda cortada: " + (l ? "cima" : "baixo") + " (tgα = " + e(j, 4) + "); L1 = " + e(o) + " m (borda " + (g.est.Mz > 0 ? "de cima" : "de baixo") + " comprimida).",
n ? "Momento dividido por km,α = " + e(n, 4) + "." : "Sem km,α nesta estação."].concat(
q.verif.reduce(function (r, s) { return r.concat(s.passos); }, []));
return q;
};
f.betaFlambagemMola = function (g) {
var h = g.C, i = g.EI, j = g.L, k = h * j / i, l, m, n, o;
if (!(k > 0)) return { beta: Infinity, x: 0, CL_EI: k || 0, passos: ["Mola de base nula: pilar em balanço sem engaste — mecanismo (β → ∞)."] };
if (k > 1e6) l = Math.PI / 2;
else { m = 1e-9; n = Math.PI / 2 - 1e-12; for (o = 0; o < 200; o++) { l = (m + n) / 2; if (l * Math.tan(l) > k) n = l; else m = l; } l = (m + n) / 2; }
return { beta: Math.PI / l, x: l, CL_EI: k, passos: ["Pilar em balanço com mola de base C = " + e(h, 0) + " kN·m/rad: C·L/EI = " + e(k, 2) + "; x·tan x = C·L/EI ⇒ x = " + e(l, 4) + "; β = π/x = " + e(Math.PI / l, 3) + " (L0 = β·L; engaste perfeito = 2,0)."] };
};
f.betaEngastadoApoiado = function (g) {
var h = g.C, i = g.EI, j = g.L, k = h * j / i, l = 4.493409457909064, m = Math.PI + 1e-12, n = l, o, p;
if (!(k > 0)) return { beta: 1, nu: Math.PI, CL_EI: 0, passos: ["Base sem rigidez de rotação: pilar biapoiado, β = 1,0."] };
if (k > 1e9) o = l;
else { for (p = 0; p < 200; p++) { o = (m + n) / 2; if (o / Math.tan(o) - 1 - o * o / k > 0) m = o; else n = o; } o = (m + n) / 2; }
return { beta: Math.PI / o, nu: o, CL_EI: k, passos: ["Pilar engastado-apoiado (base semirrígida C = " + e(h, 0) + " kN·m/rad, topo travado lateralmente): C·L/EI = " + e(k, 2) + "; ν·cot ν − 1 = ν²/(C·L/EI) ⇒ ν = " + e(o, 4) + "; β = π/ν = " + e(Math.PI / o, 3) + " (L0 = β·L; engastado-apoiado perfeito 0,699; biapoiado 1,0)."] };
};
if (typeof module !== "undefined" && module.exports) module.exports = f;
else a.MadDim = f;
})(typeof window !== "undefined" ? window : this);
