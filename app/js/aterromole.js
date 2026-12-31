/*RA:8fda3753393b1f5e65293f6b450c1629:f6ebddc1c89c1783b3b56a21fb8d7ee3*/
(function (a) {
"use strict";
var b = 10, c = Math.PI + 2;
function d(y, z) { if (a[y]) return a[y]; if (typeof require === "function") { try { return require(z); } catch (A) { return null; } } return null; }
function e() { return d("NativCalc", "./nativcalc.js"); }
function f() { return d("InfContEstab", "./infcontestab.js"); }
function g(y, z) { if (y == null || y === "") return z; var A = Number(String(y).replace(",", ".")); return isFinite(A) ? A : z; }
function h(y, z) { if (y == null || !isFinite(y)) return "-"; return y.toFixed(z == null ? 2 : z).replace(".", ","); }
function i(y, z, A) {
if (!(A > 0)) return 0.5;
var B = Math.atan(y / A), C = Math.atan((z + y) / A) - B;
if (!(z > 1e-9)) { return (B + Math.sin(B) * Math.cos(B)) / Math.PI; }
return (((z + y) / z) * (C + B) - (y / z) * B) / Math.PI;
}
function j(y, z, A, B) { return 2 * y * i(z, A, B); }
function k(y) {
if (!(y > 0)) return 0;
if (y < 0.05) return Math.sqrt(4 * y / Math.PI);
var z = 0, A;
for (A = 0; A < 60; A++) { var B = Math.PI / 2 * (2 * A + 1), C = 2 / (B * B) * Math.exp(-B * B * y); z += C; if (C < 1e-10) break; }
return Math.min(1, Math.max(0, 1 - z));
}
function l(y, z, A) {
if (z > 1 && A > 1) return Math.log(y / z) + A * Math.log(z) - 0.75;
return y * y / (y * y - 1) * Math.log(y) - (3 * y * y - 1) / (4 * y * y);
}
function m(y, z, A, B) { return y > 0 ? 1 - Math.exp(-8 * z * y / (A * A) / B) : 0; }
function n(y, z) {
var A = k(z.cv * y / (z.Hd * z.Hd));
if (!z.dreno) return A;
return 1 - (1 - A) * (1 - m(y, z.ch, z.de, z.F));
}
function o(y, z) {
var A = 0, B = 1, C;
while (n(B, z) < y && B < 1e5) B *= 2;
for (C = 0; C < 80; C++) { var D = (A + B) / 2; if (n(D, z) < y) A = D; else B = D; }
return B;
}
function p(y, z) {
var A = Math.max(2, Math.ceil(y.Hs / 0.5)), B = y.Hs / A, C = 0, D = [], E;
for (E = 0; E < A; E++) {
var F = (E + 0.5) * B, G = y.gsat * F - b * Math.max(0, F - y.na), H = j(z, y.b, y.a, F);
var I = y.sp != null ? Math.max(G, y.sp) : (y.ocr != null ? Math.max(1, y.ocr) * G : G), J = G + H, K;
if (J <= I) K = y.Cr * Math.log(J / G) / Math.LN10;
else K = (I > G ? y.Cr * Math.log(I / G) / Math.LN10 : 0) + y.Cc * Math.log(J / I) / Math.LN10;
var L = K * B / (1 + y.e0);
C += L; D.push({ z: F, s0: G, ds: H, sp: I, dh: L });
}
return { S: C, fatias: D };
}
function q(y, z) { return y.su0 + y.suk * z; }
function r(y, z, A, B, C) {
var D = f(); if (!D) return null;
var E = y.bc / 2, F = y.m * z, G = Math.max(2.5 * (F + y.Hs), 3 * z);
var H = [0, z, E, z, E + F, 0, E + F + G, 0];
var I = [{ nome: "aterro", topo: null, gamma: y.ga, gsat: y.ga, c: y.ca, phi: y.fa }];
var J = Math.max(2, Math.min(8, Math.ceil(y.Hs / 1.5))), K = y.Hs / J, L;
for (L = 0; L < J; L++) I.push({ nome: "argila " + (L + 1), topo: -L * K, gamma: y.gsat, gsat: y.gsat, c: y.mu * q(y, (L + 0.5) * K) + (C || 0), phi: 0 });
var M = D.modelo({ perfil: H, camadas: I, fundo: -y.Hs, trinca: "auto", sobrecarga: B > 0 ? [{ q: B, x0: 0, x1: E }] : [] });
var N = D.buscar(M, "bishop", { malha: { x0: E * 0.5, x1: E + F + Math.max(z, y.Hs), nx: 16, ny: 12, y0: z + 0.2 * z + 0.3, y1: z + 2.5 * (z + y.Hs) }, nRaios: 16 });
if (N && N.ok) N.perfil = H;
return N;
}
function s(y) {
y = y || {};
var z = function (Sa) { return { ok: false, motivo: Sa }; };
if (!e()) return z("módulos de cálculo não carregados");
var A = g(y.H, NaN), B = g(y.crista, NaN), C = g(y.talude, NaN), D = g(y.gamaAterro, NaN), E = g(y.cAterro, 0), F = g(y.phiAterro, NaN);
var G = g(y.Hs, NaN), H = g(y.na, NaN), I = g(y.gsat, NaN), J = g(y.e0, NaN), K = g(y.Cc, NaN), L = g(y.Cr, NaN), M = g(y.sp, null), N = g(y.ocr, null);
var O = g(y.cv, NaN), P = g(y.ch, null), Q = !!y.duplaDrenagem, R = g(y.su, NaN), S = g(y.suk, 0), T = g(y.mu, NaN);
var U = g(y.q, 20), V = g(y.qc, 10), W = g(y.tc, NaN) / 12, X = g(y.tpav, NaN) / 12, Y = g(y.anos, 10), Z = g(y.adm, null), _ = g(y.Ca, null);
if (!(A > 0 && A <= 40)) return z("Informe a altura do aterro (m).");
if (!(B > 0)) return z("Informe a largura da plataforma no topo (m).");
if (!(C >= 0)) return z("Informe o talude do aterro (metros na horizontal para 1 na vertical).");
if (!(D > 10 && D < 30)) return z("Informe o peso específico do aterro (kN/m³).");
if (!(F >= 0 && F < 60)) return z("Informe o ângulo de atrito do aterro (°).");
if (!(G > 0 && G <= 60)) return z("Informe a espessura da camada mole (m).");
if (!(H >= 0)) return z("Informe a profundidade do nível d'água (m).");
if (!(I > 10 && I < 25)) return z("Informe o peso específico saturado da argila (kN/m³).");
if (!(J > 0)) return z("Informe o índice de vazios inicial e0.");
if (!(K > 0 && L > 0 && L <= K)) return z("Informe Cc e Cr do ensaio de adensamento (Cr menor ou igual a Cc).");
if (!(O > 0)) return z("Informe o coeficiente de adensamento vertical cv (m²/ano).");
if (!(R > 0)) return z("Informe a resistência não drenada Su no topo da argila (kPa).");
if (!(T > 0 && T <= 1.3)) return z("Informe o fator de correção de Bjerrum μ para o Su (o DNIT 381/2022 manda aplicar ao Su da palheta; use 1 se o Su já for corrigido).");
if (!(W >= 0)) return z("Informe o tempo de construção do aterro (meses).");
if (!(X >= W)) return z("A pavimentação não pode ser antes do fim do aterro.");
var $ = !!y.dreno, aa = null, ba = null, ca = null, da = null, ea = null;
if ($) {
da = g(y.esp, NaN);
var fa = g(y.drenoL, NaN), ga = g(y.drenoE, NaN), ha = g(y.drenoD, null);
ca = ha > 0 ? ha / 1000 : (fa > 0 && ga > 0 ? 2 * (fa + ga) / 1000 / Math.PI : null);
if (!(da > 0)) return z("Informe o espaçamento dos drenos (m).");
if (!(ca > 0)) return z("Informe o diâmetro do dreno de areia, ou a largura e a espessura do geodreno (mm).");
if (!(P > 0)) return z("Com drenos, informe o coeficiente de adensamento horizontal ch (m²/ano).");
aa = (y.malha === "quadrada" ? 1.13 : 1.05) * da; ea = aa / ca;
if (!(ea > 3)) return z("Os drenos estão tão próximos que a fórmula não vale: aumente o espaçamento.");
ba = l(ea, g(y.ds, null), g(y.kr, null));
}
var ia = { b: B / 2, a: C * A, bc: B, m: C, ga: D, ca: E, fa: F, Hs: G, na: H, gsat: I, e0: J, Cc: K, Cr: L, sp: M, ocr: N,
cv: O, ch: P, Hd: Q ? G / 2 : G, dreno: $, de: aa, F: ba, su0: R, suk: S, mu: T };
var ja = D * A, ka = p(ia, ja), la = ka.S;
var ma = W / 2, na = function (Sa) { return n(Math.max(0, Sa - Math.min(ma, Sa / 2)), ia); };
var oa = ma + o(0.95, ia);
var pa = function (Sa) { return _ > 0 && Sa > oa ? _ / (1 + J) * G * Math.log(Sa / oa) / Math.LN10 : 0; };
var qa = function (Sa) { return la * na(Sa) * (W > 0 ? Math.min(1, Sa / W) : 1) + pa(Sa); };
var ra = X + Y, sa = qa(ra) - qa(X);
var ta = ma + o(0.9, ia);
var ua = ja, va = r(ia, A, U, V, 0);
var wa = Math.min(G, Math.max(0.5, G / 3)), xa = T * q(ia, Math.min(G / 2, wa));
var ya = c * T * R / D, za = c * xa / (ja + V);
var Aa = va && va.ok ? va : null;
var Ba = [], Ca = g(y.ganho, null), Da = g(y.Ualvo, 80) / 100, Ea = g(y.fsConstr, 1.3);
var Fa = I * wa - b * Math.max(0, wa - H), Ga = M != null ? Math.max(Fa, M) : (N != null ? Math.max(1, N) * Fa : Fa);
if (Ca > 0 && Da > 0 && Da < 1) {
var Ha = 0, Ia = 0, Ja;
for (Ja = 1; Ja <= 8 && Ha < A - 1e-6; Ja++) {
var Ka = c * (T * R + Ia) / (Ea * D) - V / D;
var La = Math.min(A, Math.floor(Ka * 20 + 1e-9) / 20);
if (!(La > Ha + 0.05)) break;
Ha = La;
var Ma = Ha < A - 1e-6 ? o(Da, ia) * 12 : 0;
Ba.push({ n: Ja, H: Ha, su: T * R + Ia, meses: Ma });
Ia = Ca * Math.max(0, Fa + Da * j(D * Ha, ia.b, C * Ha, wa) - Ga);
}
if (Ha < A - 1e-6) { Ba.falta = A - Ha; Ba.semGanho = Ba.length > 0 && !(Ia > 0); }
}
var Na = e().novo("aterromole");
Na.premissa("Aterro", "H = " + h(A) + " m, topo " + h(B) + " m, talude 1:" + h(C, 1) + ", γ = " + h(D, 1) + " kN/m³, φ' = " + h(F, 0) + "°", "projetista");
Na.premissa("Camada mole", h(G) + " m, γsat = " + h(I, 1) + " kN/m³, nível d'água a " + h(H) + " m; e0 = " + h(J) + ", Cc = " + h(K, 3) + ", Cr = " + h(L, 3) + (M != null ? ", σ'p = " + h(M, 0) + " kPa" : (N != null ? ", OCR = " + h(N) : ", normalmente adensada")), "ensaios");
Na.premissa("Resistência não drenada", "Su = " + h(R, 1) + " kPa no topo" + (S ? " + " + h(S, 2) + " kPa/m" : "") + ", μ = " + h(T), "palheta / piezocone");
Na.premissa("Adensamento", "cv = " + h(O) + " m²/ano, drenagem " + (Q ? "pelas duas faces" : "só pelo topo") + ($ ? "; drenos a cada " + h(da) + " m em malha " + (y.malha === "quadrada" ? "quadrada" : "triangular") + " (de = " + h(aa) + " m, n = " + h(ea, 1) + ", F = " + h(ba) + "), ch = " + h(P) + " m²/ano" : "; sem drenos"), "ensaios / projetista");
Na.premissa("Prazos", "aterro em " + h(W * 12, 0) + " meses, pavimento aos " + h(X * 12, 0) + " meses, horizonte " + h(Y, 0) + " anos", "projetista");
Na.premissa("Sobrecarga", h(V, 0) + " kPa na construção e " + h(U, 0) + " kPa na operação", "DNIT 381/2022-PRO, item 4.3.4");
if (Z > 0) Na.ver("Recalque depois de pavimentar (" + h(Y, 0) + " anos) ≤ admissível", sa * 100, Z, "cm", { norma: "DNIT 381/2022-PRO", item: "4.4.2" });
else Na.pendencia("Informe o recalque admissível depois de pavimentar. DNIT 381/2022, Classe I, longitudinal: 2 cm em 10 anos e 5 cm em 25 anos.");
if (Aa) {
Na.ver("Ruptura no final de construção (círculo crítico, Bishop): FS ≥ 1,3", 1.3, Aa.FS, "", { norma: "DNIT 381/2022-PRO", item: "4.3.2", obs: "aterro em uma etapa só, sem ganho de resistência" });
Na.premissa("Trinca de tração no aterro", f().textoTrinca("", Aa), "Rankine");
(Aa.avisos || []).forEach(function (Sa) { Na.aviso(Sa); });
} else Na.pendencia("Círculo crítico não encontrado: confira os dados da argila e do aterro.");
Na.ver("Capacidade de carga da argila, (π+2)·Su/(γH + q): FS ≥ 1,3", 1.3, za, "", { soAviso: true, obs: "conferência simplificada com o Su a " + h(Math.min(G / 2, wa), 1) + " m" });
Na.pendencia("Longo prazo (tensões efetivas, FS ≥ 1,5), ruptura de extremidade e deslocamentos laterais não calculados.");
if (Ba.semGanho) Na.aviso("Etapas: a primeira altura não passa da tensão de pré-adensamento (σ'p), então a argila não ganha resistência ao esperar e não há segunda etapa.");
if (!(_ > 0)) Na.pendencia("Recalque secundário não calculado: informe Cα do ensaio.");
if ($ && !(g(y.ds, null) > 1 && g(y.kr, null) > 1)) Na.pendencia("Drenos sem amolgamento (ds/dw e kh/ks): o adensamento real tende a ser mais lento.");
if (!(M != null || N != null)) Na.aviso("Sem σ'p nem OCR: a argila foi tratada como normalmente adensada (recalque maior).");
Na.aviso("O recalque é no eixo, com a carga do aterro na altura final; o volume extra para compensar o recalque não entra no cálculo da tensão.");
var Oa = Na.fechar();
Oa.nome = "Aterro sobre solo mole";
Oa.H = A; Oa.bc = B; Oa.m = C; Oa.Hs = G; Oa.na = H; Oa.S = la; Oa.fatias = ka.fatias; Oa.qa = ja; Oa.residual = sa; Oa.tpav = X; Oa.anos = Y; Oa.tc = W; Oa.t90 = ta;
Oa.Upav = na(X); Oa.estab = Aa; Oa.Hcrit = ya; Oa.FScap = za; Oa.etapas = Ba; Oa.dreno = $; Oa.esp = da; Oa.de = aa; Oa.dw = ca; Oa.F = ba; Oa.malha = y.malha === "quadrada" ? "quadrada" : "triangular";
Oa.comprimento = g(y.comprimento, null); Oa.params = ia;
Oa.volAterro = (B + C * A) * A; Oa.volRecalque = la * (B + C * A);
Oa.drenoM = $ ? (B + 2 * C * A) / (aa * aa * Math.PI / 4) * (G + 0.5) : 0;
Oa.curva = [];
var Pa = Math.max(ra, ta * 1.2), Qa;
for (Qa = 0; Qa <= 60; Qa++) { var Ra = Pa * Qa / 60; Oa.curva.push([Ra, qa(Ra), $ ? la * k(O * Math.max(0, Ra - Math.min(ma, Ra / 2)) / (ia.Hd * ia.Hd)) * (W > 0 ? Math.min(1, Ra / W) : 1) + pa(Ra) : null]); }
return Oa;
}
function t(y) {
var z = y.H * 100, A = y.bc * 50, B = y.m * y.H * 100, C = y.Hs * 100, D = [], E = [], F = Math.max(400, 0.8 * (B + A)), G = Math.max(300, A * 0.7), H = A + B + F;
var I = y.S * 100;
function J(ba, ca, da, ea, fa, ga) { D.push({ tipo: "perfil", pontos: ba, z0: fa == null ? -G : fa, z1: ga == null ? G : ga, grupo: ea || "solo", cor: ca, opacidade: da }); }
J([[-H, -C], [H, -C], [H, 0], [-H, 0]], "#6f7f6a", y.dreno ? 0.45 : 0.85);
J([[-H, -C - 100], [H, -C - 100], [H, -C], [-H, -C]], "#8d8983", 1);
var K = [], L, M = 24;
for (L = 0; L <= M; L++) { var N = -(A + B) + 2 * (A + B) * L / M, O = Math.abs(N) <= A ? 1 : Math.max(0, 1 - (Math.abs(N) - A) / Math.max(1, B)); K.push([N, -I * Math.pow(O, 0.8)]); }
var P = Math.max(2, Math.min(8, Math.round(y.H / 0.5)));
for (L = 0; L < P; L++) {
var Q = z * L / P, R = z * (L + 1) / P, S = A + B * (1 - Q / z), T = A + B * (1 - R / z);
var U = L === 0 ? K.concat([[T, R], [-T, R]]) : [[-S, Q], [S, Q], [T, R], [-T, R]];
J(U, L % 2 ? "#b88f5e" : "#c9a272", 1, "concreto");
}
if (y.na < y.Hs) J([[-H, -y.na * 100 - 6], [-(A + B), -y.na * 100 - 6], [-(A + B), -y.na * 100], [-H, -y.na * 100]], "#2e7dd1", 0.8, "pressao");
if (y.na < y.Hs) J([[A + B, -y.na * 100 - 6], [H, -y.na * 100 - 6], [H, -y.na * 100], [A + B, -y.na * 100]], "#2e7dd1", 0.8, "pressao");
if (y.dreno) {
var V = y.esp * 100, W = Math.min(30, Math.floor(2 * (A + B) / V) + 1), X = Math.min(8, Math.floor(2 * G / V) + 1), Y;
for (L = 0; L < W; L++) for (Y = 0; Y < X; Y++) {
var Z = -(W - 1) * V / 2 + L * V + (y.malha === "triangular" && Y % 2 ? V / 2 : 0);
D.push({ tipo: "cilindro", cx: Z, cz: -(X - 1) * V / 2 + Y * V, r: Math.max(3, y.dw * 50), y0: -C, y1: 25, grupo: "pilar", cor: "#f2e9c9", opacidade: 1 });
}
}
var _ = y.estab;
if (_) {
var $ = f().superficie(_, 30).map(function (ba) { return [ba[0] * 100, ba[1] * 100]; });
var aa = $.concat($.slice().reverse().map(function (ba) { return [ba[0], ba[1] + 12]; }));
J(aa, "#d93025", 0.95, "pressao", G + 2, G + 10);
E.push({ x: A + B, y: z + 130, z: G, texto: "FS " + h(_.FS) });
}
E.push({ x: 0, y: z + 80, z: 0, texto: "recalque " + h(y.S * 100, 0) + " cm" });
E.push({ x: -H * 0.75, y: -C / 2, z: G, texto: "argila " + h(y.Hs) + " m" });
return { solidos: D, barras: [], cargas: [], rotulos: E, alturaPeca: z };
}
function u(y) {
var z = 640, A = 300, B = 60, C = 24, D = z - B - 20, E = A - C - 50, F = y.curva[y.curva.length - 1][0], G = Math.max(y.curva[y.curva.length - 1][1], y.S) * 1.05 || 1, H = [];
var I = function (N) { return B + D * N / F; }, J = function (N) { return C + E * N / G; };
H.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + z + " " + A + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
var K; for (K = 0; K <= 4; K++) { var L = G * K / 4; H.push('<line x1="' + B + '" x2="' + (z - 20) + '" y1="' + J(L) + '" y2="' + J(L) + '" stroke="#dde2e8"/><text x="' + (B - 6) + '" y="' + (J(L) + 4) + '" text-anchor="end">' + h(L * 100, 0) + " cm</text>"); }
for (K = 0; K <= 5; K++) { var M = F * K / 5; H.push('<text x="' + I(M) + '" y="' + (C + E + 16) + '" text-anchor="middle">' + h(M, F < 5 ? 1 : 0) + " anos</text>"); }
H.push('<line x1="' + I(y.tpav) + '" x2="' + I(y.tpav) + '" y1="' + C + '" y2="' + (C + E) + '" stroke="#e07b2a" stroke-dasharray="5 4"/><text x="' + (I(y.tpav) + 4) + '" y="' + (C + 12) + '" fill="#a35a12">pavimento</text>');
if (y.dreno) H.push('<polyline fill="none" stroke="#8a8f98" stroke-width="2" stroke-dasharray="6 4" points="' + y.curva.map(function (N) { return I(N[0]).toFixed(1) + "," + J(N[2]).toFixed(1); }).join(" ") + '"/>');
H.push('<polyline fill="none" stroke="#1b4f8a" stroke-width="2.5" points="' + y.curva.map(function (N) { return I(N[0]).toFixed(1) + "," + J(N[1]).toFixed(1); }).join(" ") + '"/>');
H.push('<text x="' + B + '" y="' + (A - 8) + '">recalque final ' + h(y.S * 100, 1) + " cm · 90 % em " + h(y.t90, 1) + " anos" + (y.dreno ? " · tracejado cinza: sem os drenos" : "") + "</text></svg>");
return H.join("");
}
function v(y) {
var z = 640, A = 330, B = y.bc / 2, C = y.m * y.H, D = Math.max(C + B, y.Hs), E = 2 * (B + C) + D * 1.2, F = (z - 30) / E, G = y.H + y.Hs, H = Math.min(F * 2, (A - 70) / G);
var I = 15 + (B + C + D * 0.3) * F, J = function (R) { return I + R * F; }, K = function (R) { return 30 + (y.H - R) * H; }, L = [];
L.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + z + " " + A + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
L.push('<rect x="15" y="' + K(0) + '" width="' + (z - 30) + '" height="' + (y.Hs * H) + '" fill="#cfd8c6"/>');
L.push('<polygon points="' + [J(-B - C) + "," + K(0), J(-B) + "," + K(y.H), J(B) + "," + K(y.H), J(B + C) + "," + K(0)].join(" ") + '" fill="#d9b98c" stroke="#6b4f2f"/>');
if (y.na < y.Hs) L.push('<line x1="15" x2="' + (z - 15) + '" y1="' + K(-y.na) + '" y2="' + K(-y.na) + '" stroke="#2e7dd1" stroke-dasharray="6 4"/>');
if (y.dreno) { var M = Math.min(60, Math.floor(2 * (B + C) / y.esp) + 1), N; for (N = 0; N < M; N++) { var O = J(-(M - 1) * y.esp / 2 + N * y.esp); L.push('<line x1="' + O + '" x2="' + O + '" y1="' + K(0.2) + '" y2="' + K(-y.Hs) + '" stroke="#9a8a4a" stroke-width="1.5"/>'); } }
var P = y.estab;
if (P) {
var Q = f().superficie(P, 40).map(function (R) { return J(R[0]).toFixed(1) + "," + K(R[1]).toFixed(1); });
L.push('<polyline points="' + Q.join(" ") + '" fill="none" stroke="#d93025" stroke-width="2.5"/>');
L.push('<text x="' + (z - 20) + '" y="18" text-anchor="end" fill="#a3201a">círculo crítico: FS = ' + h(P.FS) + "</text>");
}
L.push('<text x="20" y="18">aterro ' + h(y.H) + " m sobre " + h(y.Hs) + " m de argila mole</text>");
L.push('<text x="20" y="' + (A - 8) + '">escala vertical diferente da horizontal</text></svg>');
return L.join("");
}
function w(y) { return [{ titulo: "Seção com o círculo crítico", svg: v(y) }, { titulo: "Recalque no eixo ao longo do tempo", svg: u(y) }]; }
var x = { VERSAO: 1, calcular: s, osterberg: i, sigmaAterro: j, Uv: k, Uh: m, Fn: l, Utotal: n, tempoPara: o, primario: p, cena: t, figuras: w };
a.AterroMole = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
