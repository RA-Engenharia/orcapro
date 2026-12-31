/*RA:e29b69ef200897d6f5688210070bcc5e:f0ef783a3a67a779a0faec328d325987*/
(function (a) {
"use strict";
var b = 9.81, c = 9.81;
var d = { silte: ["Areia muito fina ou silte", 8.5], areiaFina: ["Areia fina", 7], areiaMedia: ["Areia média", 6], areiaGrossa: ["Areia grossa", 5], pedregulhoFino: ["Pedregulho fino", 4], pedregulhoGrosso: ["Pedregulho grosso com blocos", 3], argilaMole: ["Argila mole", 3], argilaMedia: ["Argila média", 2], argilaRija: ["Argila rija", 1.8] };
function e(v, w) { if (a[v]) return a[v]; if (typeof require === "function") { try { return require(w); } catch (x) { return null; } } return null; }
function f() { return e("NativCalc", "./nativcalc.js"); }
function g() { return e("InfContEstab", "./infcontestab.js"); }
function h(v, w) { if (v == null || v === "") return w; var x = Number(String(v).replace(",", ".")); return isFinite(x) ? x : w; }
function i(v, w) { if (v == null || !isFinite(v)) return "-"; return v.toFixed(w == null ? 2 : w).replace(".", ","); }
function j(v) { if (!(v > 0)) return "-"; var w = Math.floor(Math.log(v) / Math.LN10 + 1e-9); return i(v / Math.pow(10, w), 1) + "×10^" + w; }
function k(v, w, x, y, z) {
var A = v / 3.6, B = 0.71 * Math.pow(A, 1.23), C = w * 1000;
var D = 0.0016 * B * Math.sqrt(C / b), E = 0.2857 * Math.pow(B * C / (b * b), 1 / 3), F = b * E * E / (2 * Math.PI);
var G = y * (1 / x) * Math.sqrt(D * F), H = z > 0 ? v * v * w / (63000 * z) : 0;
return { V: v, UA: B, Hs: D, T: E, L: F, R: G, S: H, total: G + H };
}
function l(v) {
var w = v.NA, x = v.mm * v.H + v.bc + v.mj * v.H, y = v.mm * v.NA, z = 0.7 * y, A = {};
if (v.Ld > 0) {
var B = x - v.Ld, C = B - z;
if (!(C > 0)) return null;
var D = Math.sqrt(C * C + w * w) - C;
A = { tipo: "tapete", d: C, y0: D, q: v.k * D, xd: B, saida: 0 };
A.y = function (Y) { return Y >= B ? 0 : Math.min(w, Math.sqrt(D * D + 2 * D * (B - Y))); };
} else {
var E = x - z, F = Math.atan(1 / v.mj), G = Math.sin(F) * Math.sin(F), H, I, J;
if (F < Math.PI / 6) {
var K = E / Math.cos(F), L = K * K - w * w / G; if (!(L >= 0)) return null;
H = K - Math.sqrt(L); I = v.k * H * Math.sin(F) * Math.tan(F); J = "Schaffernak";
} else {
var M = Math.sqrt(E * E + w * w), N = M * M - w * w / G; if (!(N >= 0)) return null;
H = M - Math.sqrt(N); I = v.k * H * G; J = "Casagrande";
}
var O = H * Math.sin(F), P = x - H * Math.cos(F), Q = (w * w - O * O) / Math.max(1e-6, P - z);
A = { tipo: J, d: E, q: I, a: H, saida: O, xs: P };
A.y = function (Y) { return Y >= P ? Math.max(0, (x - Y) * Math.tan(F)) : Math.min(w, Math.sqrt(O * O + Q * (P - Y))); };
}
var R = [], S, T = 30, U = y, V = v.Ld > 0 ? A.xd : A.xs;
var W = Math.min(V, U + 0.3 * y);
R.push([U, w]);
for (S = 0; S <= T; S++) { var X = W + (V - W) * S / T; R.push([X, Math.min(w, A.y(X))]); }
R.push([x, 0]);
A.pts = R; A.xb = x;
return A;
}
function m(v, w) {
var x; if (w <= v[0][0]) return v[0][1];
for (x = 1; x < v.length; x++) if (w <= v[x][0]) { var y = v[x - 1], z = v[x]; return z[0] - y[0] < 1e-9 ? z[1] : y[1] + (z[1] - y[1]) * (w - y[0]) / (z[0] - y[0]); }
return v[v.length - 1][1];
}
function n(v, w, x, y) {
var z = g(); if (!z) return null;
var A = v.mm, B = v.H, C = v.bc, D = Math.max(1.5 * B, 5), E, F = [], G, H = -Math.max(Math.min(v.T || B, 2 * B), 0.5 * B);
var I, J;
if (x === "jusante") {
var K = A * B, L = w.xb;
E = [K, B, K + C, B, L, 0, L + D, 0];
for (G = 0; G <= 30; G++) { var M = K + (L - K) * G / 30; F.push(M, Math.min(m(w.pts, M), M > K + C ? B * (L - M) / (v.mj * B) : B)); }
F.push(L + D, 0);
I = K + C * 0.5; J = L + 0.5 * B;
} else {
E = [-(A * B + C), B, -A * B, B, 0, 0, D, 0];
F.push(-(A * B + C), Math.min(B, m(w.pts, A * B + C)), -A * B, Math.min(B, m(w.pts, A * B)), -A * v.NA, v.NA, 0, 0, D, 0);
I = -(A * B); J = 0.5 * B;
}
var N = { nome: "maciço", topo: null, gamma: v.ga, gsat: v.gsat, c: v.c, phi: v.phi }, O = { nome: "fundação", topo: 0, gamma: v.gaf, gsat: v.gsatf, c: v.cf, phi: v.phif };
var P = { perfil: E, camadas: [N, O], fundo: H, trinca: "auto", agua: y === "ru" ? { modo: "ru", ru: v.ru } : { modo: "piezo", pts: F } };
var Q = z.modelo(P);
var R = z.buscar(Q, "bishop", { malha: { x0: I, x1: J, nx: 16, ny: 12, y0: B * 1.05, y1: B * 3.5 }, nRaios: 16 });
if (R && R.ok) { R.lado = x; R.perfil = E; }
return R;
}
function o(v, w, x) {
var y = 0, z, A = 200, B = v.H / A;
for (z = 0; z < A; z++) { var C = (z + 0.5) * B; y += (v.bc + (v.mm + v.mj) * (v.H - C)) * (x + (w - x) * C / v.H) * B; }
return y;
}
function p(v) {
v = v || {};
var w = function (Ca) { return { ok: false, motivo: Ca }; };
if (!f()) return w("módulos de cálculo não carregados");
var x = h(v.H, NaN), y = h(v.crista, NaN), z = h(v.montante, NaN), A = h(v.jusante, NaN), B = h(v.NA, NaN), C = h(v.comprimento, null), D = h(v.compBase, null);
var E = h(v.fetch, NaN), F = h(v.profMedia, NaN), G = h(v.vento, 80), H = h(v.ventoExc, 160), I = h(v.rugosidade, NaN);
var J = h(v.Q, NaN), K = h(v.largVert, NaN), L = v.tipoVert || "espessa", M = h(v.C, L === "creager" ? 2.2 : 1.7);
var N = h(v.gama, NaN), O = h(v.gsat, NaN), P = h(v.c, NaN), Q = h(v.phi, NaN), R = h(v.k, NaN), S = h(v.ru, null);
var T = h(v.gamaF, NaN), U = h(v.gsatF, NaN), V = h(v.cF, NaN), W = h(v.phiF, NaN), X = h(v.kF, null), Y = h(v.T, null), Z = h(v.corte, 0), _ = h(v.tapete, 0);
if (!(x > 0 && x <= 100)) return w("Informe a altura do maciço (m).");
if (!(y > 0)) return w("Informe a largura da crista (m).");
if (!(z >= 1 && A >= 1)) return w("Informe os taludes de montante e jusante (horizontal para 1 vertical, pelo menos 1).");
if (!(B > 0 && B < x)) return w("Informe o nível normal da água acima da base (menor que a altura do maciço).");
if (!(E > 0 && F > 0)) return w("Informe o fetch (km) e a profundidade média do reservatório (m).");
if (!(I > 0.3 && I <= 1)) return w("Informe a rugosidade do talude de montante (1 liso; 0,55 enrocamento de uma camada).");
if (!(J > 0)) return w("Informe a vazão de cheia de projeto (m³/s), do estudo hidrológico.");
if (!(K > 0 && M > 0)) return w("Informe a largura do vertedouro (m).");
if (!(N > 10 && O >= N && P >= 0 && Q > 0 && Q < 60)) return w("Informe γ, γ saturado, coesão e atrito do maciço.");
if (!(R > 0 && R < 0.1)) return w("Informe a permeabilidade k do maciço em m/s (ex.: 1e-7).");
if (!(T > 10 && U >= T && V >= 0 && W >= 0)) return w("Informe γ, γ saturado, coesão e atrito da fundação.");
var $ = { H: x, bc: y, mm: z, mj: A, NA: B, ga: N, gsat: O, c: P, phi: Q, k: R, ru: S, gaf: T, gsatf: U, cf: V, phif: W, T: Y, Ld: _ };
var aa = Math.pow(J / (M * K), 2 / 3), ba = B + aa;
var ca = k(H, E, z, I, F), da = k(G, E, z, I, F);
var ea = Math.max(3.0, ca.total), fa = Math.max(1.0, da.total);
var ga = Math.max(B + ea, ba + fa);
var ha = l($);
if (!ha) return w(_ > 0 ? "O tapete drenante é longo demais: ele chega ao espelho d'água." : "Geometria sem solução para a linha de saturação: confira os taludes e o nível.");
var ia = ha.xb, ja = X > 0 && Y > 0 ? X * B * Y / ia : null;
var ka = C > 0 ? (C + (D > 0 ? D : C)) / 2 : null, la = ha.q + (ja || 0);
var ma = B / (ia + 2 * Z), na = (U - c) / c, oa = na / ma;
var pa = d[v.solo] || null, qa = (ia / 3 + 2 * Z) / B;
var ra = { jusante: n($, ha, "jusante"), montante: n($, ha, "montante"), construcao: S != null && S >= 0 ? n($, ha, "jusante", "ru") : null };
var sa = f().novo("barragem");
sa.premissa("Maciço", "H = " + i(x) + " m, crista " + i(y) + " m, montante 1:" + i(z, 1) + ", jusante 1:" + i(A, 1) + "; γ = " + i(N, 1) + " / " + i(O, 1) + " kN/m³, c' = " + i(P, 0) + " kPa, φ' = " + i(Q, 0) + "°, k = " + j(R) + " m/s", "projetista / ensaios");
sa.premissa("Reservatório", "nível normal " + i(B) + " m, fetch " + i(E, 2) + " km, profundidade média " + i(F, 1) + " m, vento " + i(G, 0) + " e " + i(H, 0) + " km/h", "projetista (80 e 160 km/h são as referências do guia da ANA na falta de dados)");
sa.premissa("Vertedouro", i(K) + " m de largura, " + (L === "creager" ? "perfil Creager" : "soleira espessa") + ", C = " + i(M) + "; cheia " + i(J, 1) + " m³/s → carga " + i(aa) + " m, nível máximo " + i(ba) + " m", "valor usual de C: confirmar no projeto do vertedouro");
sa.premissa("Onda", "Hs = " + i(ca.Hs) + " m e T = " + i(ca.T, 1) + " s no vento excepcional; espraiamento " + i(ca.R) + " m + vento " + i(ca.S) + " m", "SPM (1984), Hunt, guia da ANA");
sa.ver("Borda livre: crista mínima ≤ crista adotada", ga, x, "m", { fonte: "ANA, guia de projetos de barragens", obs: "nível normal + " + i(ea) + " m; cheia + " + i(fa) + " m" });
sa.ver("Crista com largura mínima de 3 m", 3, y, "m", { fonte: "ANA, manual do empreendedor, módulo 2", obs: "usual entre 6 e 10 m, salvo barragens pequenas" });
function ta(Ca, Da, Ea) {
if (Da && Da.ok) { sa.ver(Ca + ": FS ≥ " + i(Ea, 1), Ea, Da.FS, "", { fonte: "ANA, manual do empreendedor, módulo 2" }); sa.premissa("Trinca de tração: " + Ca.charAt(0).toLowerCase() + Ca.slice(1), g().textoTrinca("", Da), "Rankine"); (Da.avisos || []).forEach(function (Fa) { sa.aviso(Ca + ": " + Fa); }); }
else sa.pendencia(Ca + ": círculo crítico não encontrado.");
}
ta("Talude de jusante em operação", ra.jusante, 1.5);
ta("Talude de montante no rebaixamento rápido", ra.montante, 1.3);
if (ra.construcao) ta("Final de construção", ra.construcao, 1.4);
else sa.pendencia("Final de construção não verificado: informe o ru (poropressão de construção).");
sa.ver("Piping na saída: gradiente crítico ÷ gradiente médio ≥ 3", 3, oa, "", { fonte: "ANA, manual do empreendedor, módulo 2 (entre 3 e 5)", obs: "gradiente médio " + i(ma, 3) + "; crítico " + i(na) });
if (pa) { sa.ver("Razão de Lane: mínima ≤ disponível", pa[1], qa, "", { fonte: "Lane (1935)", obs: pa[0] }); sa.pendencia("Conferir a razão de Lane mínima na fonte."); }
else sa.pendencia("Informe o material da fundação para a razão de Lane.");
if (ha.tipo !== "tapete") sa.ver("Água saindo no talude de jusante (sem tapete drenante)", ha.saida, 0.05, "m", { soAviso: true, obs: "a água aflora " + i(ha.saida) + " m acima do pé: use tapete ou filtro vertical" });
var ua = h(v.d15f, null), va = h(v.d85, null), wa = h(v.d15, null), xa = h(v.cnu, null);
if (ua > 0 && va > 0 && wa > 0) {
sa.ver("Filtro retém o solo: D15 do filtro ≤ 5·d85 do solo", ua, 5 * va, "mm", { fonte: "Terzaghi" });
sa.ver("Filtro drena: 5·d15 do solo ≤ D15 do filtro", 5 * wa, ua, "mm", { fonte: "Terzaghi" });
if (xa > 0) sa.ver("Uniformidade do filtro (CNU) < 10", xa, 10, "", { soAviso: true, fonte: "ANA, manual do empreendedor, módulo 2" });
} else sa.pendencia("Filtro não verificado: informe D15 do filtro e d85 e d15 do solo.");
var ya = h(v.volReservatorio, null), za = v.dano || "";
var Aa = [];
if (x >= 15) Aa.push("maciço com 15 m ou mais");
if (ya >= 3e6) Aa.push("reservatório com 3.000.000 m³ ou mais");
if (za === "medio" || za === "alto") Aa.push("dano potencial associado " + (za === "alto" ? "alto" : "médio"));
if (Aa.length) sa.aviso("Sujeita à Política Nacional de Segurança de Barragens (Lei 12.334/2010): " + Aa.join(", ") + ".");
else if (!za || ya == null) sa.pendencia("Enquadramento na Lei 12.334/2010 incompleto: informe o volume do reservatório e o dano potencial associado.");
if (ja == null) sa.pendencia("Percolação pela fundação não calculada: informe a permeabilidade e a espessura da camada permeável.");
sa.pendencia("Cheia de projeto, tempo de recorrência e amortecimento vêm do estudo hidrológico (a ANA cita no mínimo 1.000 anos quando não há risco de vidas).");
sa.pendencia("Rede de fluxo, recalques, sismo, proteção dos taludes, ruptura hipotética e instrumentação não calculados.");
var Ba = sa.fechar();
Ba.nome = "Barragem de terra";
Ba.p = $; Ba.H = x; Ba.NA = B; Ba.NAmax = ba; Ba.Hv = aa; Ba.Q = J; Ba.Lv = K; Ba.C = M; Ba.ondaExc = ca; Ba.ondaNor = da; Ba.cristaMin = ga;
Ba.perc = ha; Ba.q = ha.q; Ba.qf = ja; Ba.qTotal = ka ? la * ka : null; Ba.iSaida = ma; Ba.FSpip = oa; Ba.Cw = qa; Ba.estab = ra; Ba.pnsb = Aa;
Ba.L = C; Ba.volMacico = C > 0 ? o($, C, D > 0 ? D : C) : null; Ba.areaSecao = (y + (z + A) * x / 2) * x;
Ba.volTapete = C > 0 && _ > 0 ? _ * h(v.espTapete, 1) * ka : null;
Ba.areaMontante = C > 0 ? Math.sqrt(1 + z * z) * x * ka : null;
return Ba;
}
function q(v, w) {
return g().superficie(v, 30).map(function (x) { return [w ? -x[0] : x[0], x[1]]; });
}
function r(v) {
var w = v.p, x = w.H * 100, y = w.mm * x, z = w.mj * x, A = w.bc * 100, B = y + A + z, C = B / 2, D = [], E = [];
var F = Math.max(400, Math.min(2500, x)), G = Math.max(500, 0.6 * x), H = Math.max(100, Math.min(w.T || w.H / 2, w.H) * 100);
function I(K, L, M, N, O, P) { D.push({ tipo: "perfil", pontos: K.map(function (Q) { return [Q[0] - C, Q[1]]; }), z0: O == null ? -F : O, z1: P == null ? F : P, grupo: N || "solo", cor: L, opacidade: M }); }
I([[-G, -H], [B + G, -H], [B + G, 0], [-G, 0]], "#8a7458", 1);
I([[0, 0], [B, 0], [y + A, x], [y, x]], "#b88f5e", 0.55, "concreto");
I([[-G, 0], [w.mm * w.NA * 100, w.NA * 100], [-G, w.NA * 100]], "#2e7dd1", 0.6, "pressao");
var J = v.perc.pts.map(function (K) { return [K[0] * 100, K[1] * 100]; });
I([[0, 0]].concat(J), "#4f93d6", 0.55, "pressao", -F + 3, F - 3);
if (w.Ld > 0) I([[v.perc.xd * 100, 0], [B, 0], [B - 60 * w.mj, 60], [v.perc.xd * 100, 60]], "#d9c36a", 1, "pilar", -F - 2, F + 2);
I([[y, x], [y + A, x], [y + A, x + 15], [y, x + 15]], "#6b6f73", 1, "pilar");
[["jusante", false], ["montante", true]].forEach(function (K) {
var L = v.estab[K[0]]; if (!L || !L.ok) return;
var M = q(L, K[1]).map(function (P) { return [P[0] * 100, P[1] * 100]; });
if (K[1]) M.reverse();
var N = M.concat(M.slice().reverse().map(function (P) { return [P[0], P[1] + Math.max(12, x * 0.012)]; }));
I(N, K[1] ? "#e07b2a" : "#d93025", 0.95, "pressao", F + 2, F + 10);
var O = M[Math.floor(M.length / 2)];
E.push({ x: O[0] - C, y: O[1] - 60, z: F + 20, texto: "FS " + i(L.FS) });
});
E.push({ x: y + A / 2 - C, y: x + 90, z: 0, texto: "crista " + i(w.H) + " m" });
E.push({ x: -G * 0.7 - C, y: w.NA * 100 + 50, z: F, texto: "nível normal " + i(w.NA) + " m" });
return { solidos: D, barras: [], cargas: [], rotulos: E, alturaPeca: x };
}
function s(v) {
var w = v.p, x = w.H, y = w.mm * x, z = w.mj * x, A = w.bc, B = y + A + z, C = Math.max(0.3 * B, x), D = 660, E = 320;
var F = Math.min((D - 30) / (B + 2 * C), (E - 90) / (x * 1.35)), G = function (N) { return 15 + (N + C) * F; }, H = function (N) { return E - 70 - N * F; }, I = [];
function J(N) { return N.map(function (O) { return G(O[0]).toFixed(1) + "," + H(O[1]).toFixed(1); }).join(" "); }
I.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + D + " " + E + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
I.push('<rect x="15" y="' + H(0) + '" width="' + (D - 30) + '" height="30" fill="#d8ccb8"/>');
I.push('<polygon points="' + J([[-C, 0], [w.mm * w.NA, w.NA], [-C, w.NA]]) + '" fill="#bfdcf5"/>');
I.push('<polygon points="' + J([[0, 0], [y, x], [y + A, x], [B, 0]]) + '" fill="#e8d3b0" stroke="#6b4f2f"/>');
if (w.Ld > 0) I.push('<polygon points="' + J([[v.perc.xd, 0], [B, 0], [B - 0.6 * w.mj, 0.6], [v.perc.xd, 0.6]]) + '" fill="#d9c36a" stroke="#8a7a2a"/>');
I.push('<polyline points="' + J(v.perc.pts) + '" fill="none" stroke="#1b4f8a" stroke-width="2"/>');
[["jusante", false, "#d93025"], ["montante", true, "#e07b2a"]].forEach(function (N) { var O = v.estab[N[0]]; if (O && O.ok) I.push('<polyline points="' + J(q(O, N[1])) + '" fill="none" stroke="' + N[2] + '" stroke-width="2.2"/>'); });
I.push('<line x1="' + G(-C) + '" x2="' + G(y) + '" y1="' + H(v.NAmax) + '" y2="' + H(v.NAmax) + '" stroke="#1b4f8a" stroke-dasharray="5 4"/>');
I.push('<text x="18" y="' + (H(v.NAmax) - 4) + '" fill="#1b4f8a">cheia ' + i(v.NAmax) + " m</text>");
I.push('<text x="18" y="' + (H(w.NA) + 12) + '" fill="#1b4f8a">normal ' + i(w.NA) + " m</text>");
var K = "crista " + i(x) + " m (mínima " + i(v.cristaMin) + " m)";
I.push('<text x="' + G(y + A / 2) + '" y="' + (H(x) - 8) + '" text-anchor="middle">' + K + "</text>");
var L = v.estab.jusante && v.estab.jusante.ok ? i(v.estab.jusante.FS) : "-", M = v.estab.montante && v.estab.montante.ok ? i(v.estab.montante.FS) : "-";
I.push('<text x="20" y="' + (E - 24) + '">vermelho: jusante em operação, FS ' + L + " · laranja: montante no rebaixamento rápido, FS " + M + "</text>");
I.push('<text x="20" y="' + (E - 8) + '">azul: linha de saturação · vazão pelo maciço ' + j(v.q) + " m³/s por metro</text></svg>");
return I.join("");
}
function t(v) { return [{ titulo: "Seção com a linha de saturação e os círculos críticos", svg: s(v) }]; }
var u = { VERSAO: 1, LANE: d, calcular: p, onda: k, percolar: l, volume: o, cena: r, figuras: t };
a.Barragem = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
