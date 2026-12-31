/*RA:20b8638c5a77cff152752d23e97cd010:406f9aef5462a7cb694c9842a46de34e*/
(function (a) {
"use strict";
function b(u, v) { if (a[u]) return a[u]; if (typeof require === "function") { try { return require(v); } catch (w) { } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d(u, v) { if (u == null || u === "") return v; var w = Number(String(u).replace(",", ".")); return isFinite(w) ? w : v; }
function e(u, v) { if (u == null || !isFinite(u)) return "-"; v = v == null ? 2 : v; return (Math.round(u * Math.pow(10, v)) / Math.pow(10, v)).toFixed(v).replace(".", ","); }
var f = 2.0e8, g = 7.7e7;
var h = 1.16;
function i(u) { return 0.613 * u * u; }
function j(u, v, w) { return u * v * w; }
function k(u, v) { return u.bBase + (u.bTopo - u.bBase) * (u.H > 0 ? v / u.H : 0); }
function l(u, v) {
var w = v / 2;
if (u === "quadrada") return [[-w, -w], [w, -w], [w, w], [-w, w]];
var x = v / Math.sqrt(3);
return [90, 210, 330].map(function (y) { var z = y * Math.PI / 180; return [x * Math.cos(z), x * Math.sin(z)]; });
}
function m(u) {
var v = b("PerfisAco", "./perfisaco.js"), w = b("AcoSecao", "./acosecao.js"); if (!v || !w || !u) return null;
var x = v.obter(u); if (!x || x.forma !== "L") return null;
var y = w.dePerfil(x, x.forma); if (!y) return null;
return { nome: x.nome, mm: y, a: Math.max(d(x.a, 0), d(x.b, 0)) / 1000, A: y.A * 1e-6, massa: x.massa };
}
function n(u, v) {
var w = String(u == null ? "" : u).split(";").map(function (A) { return A.trim(); }).filter(function (A) { return A !== ""; });
if (!w.length) return null;
var x = w.map(function (A) { return d(A, NaN); });
if (x.some(function (A) { return !(A > 0); })) return { erro: "Ca: use números, separados por ponto e vírgula (ex.: 2,8; 2,7)." };
if (x.length !== 1 && x.length !== v) return { erro: "Ca: informe um valor só, ou " + v + " (um por módulo, de baixo para cima). Foram " + x.length + "." };
var y = []; for (var z = 0; z < v; z++) y.push(x.length === 1 ? x[0] : x[z]);
return { v: y };
}
function o(u) {
var v = {
secao: u.secao === "triangular" ? "triangular" : "quadrada",
H: d(u.H, 0), bBase: d(u.bBase, 0), bTopo: d(u.bTopo, 0), n: Math.round(d(u.modulos, 0)),
contrav: u.contrav === "simples" ? "simples" : "x",
montante: u.montante, diagonal: u.diagonal, horizontal: u.horizontal, aco: u.aco,
Ct: d(u.ct, 0.6), AnAg: d(u.anAg, 0.85), extraPeso: d(u.extraPeso, 10),
V0: d(u.V0, 0), s1: d(u.s1, 1), categoria: u.categoria || "II", grupo: Math.round(d(u.grupo, 20231)),
ca: u.ca, aExtra: d(u.aExtra, 0), caExtra: d(u.caExtra, null),
antenas: [], dispDiv: d(u.dispDiv, 100), rotLim: d(u.rotLim, null)
};
[1, 2, 3].forEach(function (w) {
var x = d(u["ant" + w + "z"], null), y = d(u["ant" + w + "a"], null), z = d(u["ant" + w + "ca"], null), A = d(u["ant" + w + "p"], 0);
if (x == null && y == null && z == null && !A) return;
v.antenas.push({ i: w, z: x, a: y, ca: z, p: A || 0 });
});
return v;
}
function p(u, v, w) {
if (!(u.H > 0 && u.H <= 150)) return "Informe a altura da torre (até 150 m).";
if (!(u.bBase > 0) || !(u.bTopo > 0) || u.bTopo > u.bBase) return "Informe a largura da face na base e no topo (o topo não pode ser mais largo que a base).";
if (!(u.n >= 2 && u.n <= 30)) return "Informe de 2 a 30 módulos.";
if (u.H / u.n / u.bBase > 6) return "Módulos altos demais para a largura da base: aumente o número de módulos.";
if (!v.m || !v.d || !v.h) return "Escolha cantoneiras do catálogo para montantes, diagonais e horizontais.";
if (!w) return "Escolha o aço.";
if (!(u.Ct >= 0.6 && u.Ct <= 1)) return "Ct da ligação: entre 0,60 e 1,00 (NBR 8800, 5.2.5).";
if (!(u.AnAg > 0 && u.AnAg <= 1)) return "Relação An/Ag: entre 0 e 1.";
if (!(u.V0 >= 20 && u.V0 <= 60)) return "Informe a velocidade básica do vento V0 (m/s) do mapa da NBR 6123.";
if (!(u.s1 > 0 && u.s1 <= 2)) return "Fator S1: informe 1,0 (terreno plano) ou o valor do estudo do terreno.";
if (!(u.dispDiv > 0)) return "Limite do deslocamento do topo: informe o divisor (ex.: 100 para H/100).";
for (var x = 0; x < u.antenas.length; x++) {
var y = u.antenas[x];
if (!(y.z > 0 && y.z <= u.H + 1e-9)) return "Antena " + y.i + ": a altura vai de 0 até a altura da torre.";
if (!(y.a >= 0 && y.a != null) || !(y.ca > 0)) return "Antena " + y.i + ": informe a área frontal (m²) e o Ca (do fabricante ou da NBR 6123).";
if (!(y.p >= 0)) return "Antena " + y.i + ": o peso não pode ser negativo.";
}
if (u.aExtra > 0 && !(u.caExtra > 0)) return "Informe o Ca da área extra (escada, cabos).";
return null;
}
function q(u, v) {
var w = u.H / u.n, x = [];
for (var y = 0; y < u.n; y++) {
var z = y * w, A = (y + 1) * w, B = k(u, z), C = k(u, A);
var D = l(u.secao, B)[0], E = l(u.secao, C)[0], F = Math.sqrt(Math.pow(E[0] - D[0], 2) + Math.pow(E[1] - D[1], 2) + w * w);
var G = Math.sqrt(Math.pow((B + C) / 2, 2) + w * w);
var H = u.contrav === "x" ? 2 : 1;
var I = 2 * v.m.a * F + v.h.a * C + H * v.d.a * G, J = (B + C) / 2 * w;
x.push({ k: y, z0: z, z1: A, b0: B, b1: C, h: w, Lm: F, Ld: G, Ae: I, A: J, phi: I / J });
}
return x;
}
function r(u, v, w) {
var x = u.secao === "quadrada" ? 4 : 3, y = [], z = [], A = [], B, C;
var D = function (M, N) { return "n" + M + "_" + N; };
for (B = 0; B <= u.n; B++) {
var E = B * u.H / u.n, F = l(u.secao, k(u, E));
for (C = 0; C < x; C++) y.push({ id: D(C, B), x: F[C][0], y: E, z: F[C][1] });
}
var G = function (M) { return { A: M.A, Iy: M.mm.Iy * 1e-12, Iz: M.mm.Ix * 1e-12, J: M.mm.J * 1e-12 }; };
var H = { i: { ry: true, rz: true }, j: { ry: true, rz: true } };
var I = { i: { rz: true }, j: { rz: true } };
function J(M, N, O, P, Q, R) {
var S = { id: M, i: N, j: O, secao: G(P), E: f, G: g, grupo: Q };
Object.keys(R || {}).forEach(function (T) { S[T] = R[T]; });
z.push(S);
}
for (C = 0; C < x; C++) A.push({ no: D(C, 0), ux: true, uy: true, uz: true });
for (B = 0; B < u.n; B++) {
for (C = 0; C < x; C++) J("M" + C + "_" + B, D(C, B), D(C, B + 1), v.m, "montante");
for (C = 0; C < x; C++) {
var K = (C + 1) % x;
J("H" + C + "_" + (B + 1), D(C, B + 1), D(K, B + 1), v.h, "horizontal", { libera: I });
if (u.contrav === "x") {
J("D" + C + "_" + B + "a", D(C, B), D(K, B + 1), v.d, "diagonal", { tracao: true, par: "D" + C + "_" + B + "b" });
J("D" + C + "_" + B + "b", D(K, B), D(C, B + 1), v.d, "diagonal", { tracao: true, par: "D" + C + "_" + B + "a" });
} else {
var L = B % 2 === 0;
J("D" + C + "_" + B + "a", L ? D(C, B) : D(K, B), L ? D(K, B + 1) : D(C, B + 1), v.d, "diagonal", { libera: H });
}
}
if (x === 4) {
J("Pa_" + (B + 1), D(0, B + 1), D(2, B + 1), v.h, "travamento", { tracao: true, par: "Pb_" + (B + 1) });
J("Pb_" + (B + 1), D(1, B + 1), D(3, B + 1), v.h, "travamento", { tracao: true, par: "Pa_" + (B + 1) });
}
}
return { nos: y, barras: z, apoios: A, nc: x, id: D };
}
function s(u) {
var v = c(), w = o(u || {});
var x = b("AcoMateriais", "./acomateriais.js"), y = x && x.aco ? x.aco(w.aco) : null;
var z = { m: m(w.montante), d: m(w.diagonal), h: m(w.horizontal) };
var A = p(w, z, y); if (A) return v.invalido("metal-torre", A);
var B = b("AcoVento", "./acovento.js"), C = b("AcoAnalise", "./acoanalise.js"), D = b("AcoDim8800", "./acodim8800.js");
if (!B || !C || !D) return v.invalido("metal-torre", "Faltam os motores de vento, análise ou dimensionamento.");
var E = q(w, z);
var F = n(w.ca, w.n);
if (!F) return v.invalido("metal-torre", "Falta o Ca da torre. Leia no gráfico das torres reticuladas da NBR 6123 com o índice de área exposta φ de cada módulo, de baixo para cima: " +
E.map(function (ga) { return e(ga.phi, 3); }).join("; ") + ". Informe um valor para todos ou um por módulo (separados por ;).");
if (F.erro) return v.invalido("metal-torre", F.erro);
var G = B.classePorDimensao(w.H), H = B.fatorS3(w.grupo);
if (!H) return v.invalido("metal-torre", "Escolha o grupo de ocupação (S3).");
if (!B.fatorS2(w.categoria, G, w.H)) return v.invalido("metal-torre", "Categoria de rugosidade de I a V.");
function I(ga) {
var ha = B.fatorS2(w.categoria, G, ga).valor, ia = w.V0 * w.s1 * ha * H.valor;
return { s2: ha, Vk: ia, q: i(ia) };
}
E.forEach(function (ga, ha) {
var ia = I(ga.z1); ga.s2 = ia.s2; ga.Vk = ia.Vk; ga.q = ia.q; ga.Ca = F.v[ha];
ga.F = j(ga.Ca, ga.q, ga.Ae) / 1000;
ga.Fextra = w.aExtra > 0 ? j(w.caExtra, ga.q, w.aExtra * ga.h) / 1000 : 0;
});
var J = w.antenas.map(function (ga) { var ha = I(ga.z); return { i: ga.i, z: ga.z, a: ga.a, ca: ga.ca, q: ha.q, F: j(ga.ca, ha.q, ga.a) / 1000, P: ga.p * 9.80665 / 1000 }; });
var K = r(w, z, E), L = K.nc;
function M(ga, ha, ia) {
var ja = w.H / w.n, ka = Math.min(w.n - 1, Math.floor(ga / ja - 1e-9)), la = (ga - ka * ja) / ja, ma = [];
[[ka, 1 - la], [ka + 1, la]].forEach(function (na) {
if (na[1] <= 1e-9) return;
for (var oa = 0; oa < L; oa++) ma.push({ tipo: "no", no: K.id(oa, na[0]), F: [ia[0] * ha * na[1] / L, ia[1] * ha * na[1] / L, ia[2] * ha * na[1] / L, 0, 0, 0] });
});
return ma;
}
var N = [{ tipo: "pesoProprio", fator: 1 + w.extraPeso / 100 }];
var O = [];
J.forEach(function (ga) { if (ga.P > 0) O = O.concat(M(ga.z, ga.P, [0, -1, 0])); });
var P = [];
var Q = w.secao === "quadrada" ? 45 : 30;
for (var R = 0; R < 360; R += Q) P.push({ ang: R, k: w.secao === "quadrada" && R % 90 !== 0 ? h : 1 });
var S = [{ id: "G", cargas: N }].concat(O.length ? [{ id: "A", cargas: O }] : []), T = [], U = [];
P.forEach(function (ga) {
var ha = ga.ang * Math.PI / 180, ia = [Math.cos(ha), 0, Math.sin(ha)], ja = [];
E.forEach(function (na) {
var oa = (na.F * ga.k + na.Fextra) / 2;
ja = ja.concat(M(na.z0 === 0 ? 1e-9 : na.z0, oa, ia), M(na.z1, oa, ia));
});
J.forEach(function (na) { ja = ja.concat(M(na.z, na.F, ia)); });
S.push({ id: "W" + ga.ang, cargas: ja });
var ka = {}, la = {}, ma = {}; ka.G = 1.25; ka["W" + ga.ang] = 1.4; la.G = 1.0; la["W" + ga.ang] = 1.4; ma.G = 1.0; ma["W" + ga.ang] = 1.0;
if (O.length) { ka.A = 1.5; la.A = 1.0; ma.A = 1.0; }
T.push({ id: "U1-" + ga.ang, fatores: ka, segundaOrdem: true }, { id: "U2-" + ga.ang, fatores: la, segundaOrdem: true }, { id: "S-" + ga.ang, fatores: ma, segundaOrdem: true });
U.push("U1-" + ga.ang, "U2-" + ga.ang);
});
var V = C.analisar({ nos: K.nos, barras: K.barras, apoios: K.apoios, casos: S }, { combinacoes: T, estacoes: 3 });
if (!V.ok) {
var W = C.analisar({ nos: K.nos, barras: K.barras, apoios: K.apoios, casos: S }, { combinacoes: T.map(function (ga) { return { id: ga.id, fatores: ga.fatores, segundaOrdem: false }; }), estacoes: 2 });
return v.invalido("metal-torre", W.ok ? "A torre flamba com essas cargas: os perfis são finos demais para a altura e a largura. Use montantes maiores ou alargue a base."
: "A análise da torre não fechou: " + (V.motivo || "") + " Confira larguras, módulos e perfis.");
}
var X = v.novo("metal-torre");
var Y = {}, Z = {};
K.barras.forEach(function (ga) {
var ha = [];
U.forEach(function (va) {
var wa = V.combinacoes[va].barras[ga.id]; if (!wa) return;
wa.estacoes.forEach(function (xa) { ha.push({ comb: va, x: xa.x, N: ga.tracao ? Math.max(0, xa.N) : xa.N, Mz: ga.grupo === "montante" ? xa.Mz : 0, My: ga.grupo === "montante" ? xa.My : 0, Vy: ga.grupo === "montante" ? xa.Vy : 0, Vz: ga.grupo === "montante" ? xa.Vz : 0 }); });
});
var ia = K.nos.filter(function (va) { return va.id === ga.i; })[0], ja = K.nos.filter(function (va) { return va.id === ga.j; })[0];
var ka = Math.sqrt(Math.pow(ja.x - ia.x, 2) + Math.pow(ja.y - ia.y, 2) + Math.pow(ja.z - ia.z, 2));
var la = ga.grupo === "montante" ? z.m : (ga.grupo === "diagonal" ? z.d : z.h);
var ma = D.verificarBarra({ secao: la.mm, aco: y, L: ka, estacoes: ha, papel: ga.grupo === "montante" ? "coluna" : "contravento",
flambagem: { Lx: ka, Ly: ka, Lz: ka, umaAba: ga.grupo !== "montante" },
ligacao: ga.grupo === "montante" ? { An_Ag: w.AnAg, Ct: 1 } : { An_Ag: w.AnAg, Ct: w.Ct } });
var na = ma.verificacoes.filter(function (va) { return va.nome === "Compressão"; })[0];
var oa = ma.verificacoes.filter(function (va) { return va.nome === "Tração"; })[0];
var pa = 0, qa = 0; ha.forEach(function (va) { if (-va.N > pa) pa = -va.N; if (va.N > qa) qa = va.N; });
var ra = null; if (na) { var sa = la.mm.rz, ta = la.mm.rx; ra = ga.grupo === "montante" ? ka * 1000 / sa : (ka * 1000 / ta <= 80 ? 72 + 0.75 * ka * 1000 / ta : 32 + 1.25 * ka * 1000 / ta); if (ga.grupo !== "montante") ra = Math.max(ra, ka * 1000 / sa); }
var ua = { id: ga.id, grupo: ga.grupo, i: ga.i, j: ga.j, L: ka, razao: ma.razao, Nc: pa, Nt: qa, NcRd: na ? na.resistencia : null, NtRd: oa ? oa.resistencia : null, lamC: ra, governante: ma.governante, comb: ma.pior && ma.pior.comb, avisos: ma.avisos, ok: ma.ok };
Y[ga.id] = ua;
if (!Z[ga.grupo] || ua.razao > Z[ga.grupo].razao) Z[ga.grupo] = ua;
if (pa > 1e-3 && (!Z[ga.grupo + ":esb"] || ra > Z[ga.grupo + ":esb"].lamC)) Z[ga.grupo + ":esb"] = ua;
});
var _ = { montante: "Montantes", diagonal: "Diagonais", horizontal: "Horizontais", travamento: "Travamento em planta" };
["montante", "diagonal", "horizontal", "travamento"].forEach(function (ga) {
var ha = Z[ga], ia = ga === "montante" ? z.m : (ga === "diagonal" ? z.d : z.h); if (!ha) return;
var ja = "pior barra " + ha.id + " (" + ia.nome + "): Nc = " + e(ha.Nc, 1) + " kN, Nt = " + e(ha.Nt, 1) + " kN · " + (ha.comb || "");
X.ver(_[ga] + ": esforços resistentes", ha.razao, 1, "", { item: "NBR 8800, " + (ha.governante || "").toLowerCase(), obs: ja, sit: ha.ok ? "ok" : "falha", razao: ha.razao });
var ka = Z[ga + ":esb"];
if (ka) X.ver(_[ga] + ": esbeltez na compressão", ka.lamC, 200, "", { item: "NBR 8800:2008, 5.3.4.1", obs: "barra " + ka.id });
var la = []; K.barras.forEach(function (na) { if (na.grupo === ga) Y[na.id].avisos.forEach(function (oa) { if (la.indexOf(oa) < 0 && !/Esbeltez/.test(oa)) la.push(oa); }); });
la.slice(0, 3).forEach(function (na) { X.aviso(_[ga] + ": " + na); });
var ma = 0; K.barras.forEach(function (na) { if (na.grupo !== ga) return; var oa = Y[na.id]; if (oa.Nt > 1e-3) ma = Math.max(ma, oa.L * 1000 / ia.mm.rz); });
if (ma > 300) X.ver(_[ga] + ": esbeltez na tração (recomendada)", ma, 300, "", { item: "NBR 8800, 5.2.8", soAviso: true });
});
var $ = 0, aa = null, ba = 0;
P.forEach(function (ga) {
var ha = V.combinacoes["S-" + ga.ang].desloc;
for (var ia = 0; ia < L; ia++) {
var ja = ha[K.id(ia, w.n)], ka = ha[K.id(ia, w.n - 1)], la = Math.sqrt(ja[0] * ja[0] + ja[2] * ja[2]);
if (la > $) { $ = la; aa = "S-" + ga.ang; }
var ma = Math.atan(Math.sqrt(Math.pow(ja[0] - ka[0], 2) + Math.pow(ja[2] - ka[2], 2)) / (w.H / w.n)) * 180 / Math.PI;
if (ma > ba) ba = ma;
}
});
X.ver("Deslocamento do topo (vento característico)", $ * 1000, w.H * 1000 / w.dispDiv, "mm", { item: "limite informado H/" + e(w.dispDiv, 0), obs: "critério do projeto, não é exigência de norma · " + aa, soAviso: true });
if (w.rotLim > 0) X.ver("Inclinação do topo (vento característico)", ba, w.rotLim, "°", { item: "limite da antena informado", soAviso: true });
var ca = { compressao: 0, arrancamento: 0, horizontal: 0, horizontalTotal: 0, verticalTotal: 0 };
U.forEach(function (ga) {
var ha = V.combinacoes[ga].reacoes, ia = 0, ja = 0, ka = 0;
for (var la = 0; la < L; la++) {
var ma = ha[K.id(la, 0)] || [0, 0, 0];
ca.compressao = Math.max(ca.compressao, ma[1]); ca.arrancamento = Math.max(ca.arrancamento, -ma[1]);
ca.horizontal = Math.max(ca.horizontal, Math.sqrt(ma[0] * ma[0] + ma[2] * ma[2])); ia += ma[0]; ja += ma[2]; ka += ma[1];
}
ca.horizontalTotal = Math.max(ca.horizontalTotal, Math.sqrt(ia * ia + ja * ja)); ca.verticalTotal = Math.max(ca.verticalTotal, ka);
});
var da = 0; K.barras.forEach(function (ga) { var ha = ga.grupo === "montante" ? z.m : (ga.grupo === "diagonal" ? z.d : z.h); da += ha.massa * Y[ga.id].L; });
X.premissa("Vento", "V0 = " + e(w.V0, 0) + " m/s · S1 = " + e(w.s1, 2) + " · categoria " + w.categoria + " · classe " + G + " · S3 = " + e(H.valor, 2) + " (grupo " + H.grupo + ")", "S3: NBR 6123:" + H.edicao + "; S1, S2 e Vk: NBR 6123:1988, cap. 5 (mesmos valores na 2023)");
X.premissa("Forças do vento", "Fa = Ca·q·Ae (área de uma face), q do topo de cada módulo" + (w.secao === "quadrada" ? "; nas diagonais, Kα = 1,16" : ""), "NBR 6123:1988, 7.7");
X.premissa("Ca informado", F.v.map(function (ga) { return e(ga, 2); }).join("; "), "leitura do gráfico da NBR 6123 feita por quem calcula");
X.premissa("Peso próprio", "barras + " + e(w.extraPeso, 0) + " % para chapas e parafusos", "adotado");
X.premissa("Diagonais e horizontais", "cantoneira ligada por uma aba (NBR 8800, 5.3.4.4); Ct = " + e(w.Ct, 2) + "; An/Ag = " + e(w.AnAg, 2) + " (também nos montantes, com Ct = 1)", "adotado: confira pela ligação (mínimo de 2 parafusos ou solda)");
X.premissa("Combinações", "1,25·G + " + (O.length ? "1,5·(peso das antenas) + " : "") + "1,4·W; 1,0·G + 1,4·W; flecha com G + W", "NBR 8800, 4.7");
X.premissa("Contraventamento", w.contrav === "x" ? "em X, diagonais só de tração" : "diagonal simples alternada, tração e compressão", "");
X.premissa("Apoios", "os " + L + " pés articulados e travados nas três direções", "");
X.pendencia("Efeitos dinâmicos do vento (NBR 6123, cap. 9) não avaliados: obrigatório avaliar torre alta, esbelta ou de frequência abaixo de 1 Hz. Os ábacos da edição de 2023 dão resposta maior que os de 1988: use os novos.");
X.pendencia("Ligações, chapas, chumbadores e fundação não verificados aqui (use Ligações metálicas e Fundações).");
X.pendencia("Ca" + (w.secao === "quadrada" ? " e Kα = 1,16" : "") + " não comparados com a NBR 6123:2023: leia o Ca no gráfico das torres reticuladas da edição de 2023. A força do vento muda na mesma proporção (Ca 10 % maior = força, montantes e arrancamento do vento 10 % maiores).");
var ea = B.avisoS3(w.grupo); if (ea) X.pendencia(ea);
X.norma("NBR 6123:" + H.edicao + " (S3)"); X.norma("NBR 6123:1988 (S1, S2, forças em torres)"); X.norma("NBR 8800");
var fa = aa ? Number(aa.split("-")[1]) : 0;
return X.fechar({
assinatura: v.assinatura(u),
dados: { entrada: w, classe: G, s3: H.valor, modulos: E, antenas: J, perfis: { m: z.m.nome, d: z.d.nome, h: z.h.nome }, aco: y,
nos: K.nos, membros: Y, pior: { montante: Z.montante, diagonal: Z.diagonal, horizontal: Z.horizontal, travamento: Z.travamento },
topo: { desloc: $, comb: aa, rot: ba }, reacoes: ca, massa: da * (1 + w.extraPeso / 100), massaBarras: da,
deform: aa ? V.combinacoes[aa].desloc : null, dirPior: fa, direcoes: P.length,
forcaTotal: E.reduce(function (ga, ha) { return ga + ha.F + ha.Fextra; }, 0) + J.reduce(function (ga, ha) { return ga + ha.F; }, 0) }
});
}
var t = { calcular: s, pressao: i, forcaModulo: j, largura: k, cantos: l, listaCa: n, KALFA_DIAG: h };
a.Torre = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
