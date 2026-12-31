/*RA:7f3ccc95b40abcabbf9f314b6b0e4a9d:058bc7e2ca2d02b3600e517798492ae1*/
(function (a) {
"use strict";
function b(y, z) { if (a[y]) return a[y]; if (typeof require === "function") { try { return require(z); } catch (A) { return null; } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d() { return b("ContCortina", "./contcortina.js"); }
function e() { return b("InfContEstab", "./infcontestab.js"); }
function f(y, z) { if (y == null || y === "") return z; var A = Number(String(y).replace(",", ".")); return isFinite(A) ? A : z; }
function g(y, z) { if (y == null || !isFinite(y)) return "-"; return y.toFixed(z == null ? 2 : z).replace(".", ","); }
function h(y) { return y * Math.PI / 180; }
function i(y) { return String(y).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var j = ["#b08a5a", "#9c7450", "#c2a06e", "#8d6a48", "#a98f66", "#7f6043"];
function k(y, z) {
var A = 0, B; for (B = 1; B < y.cs.length; B++) if (z >= y.cs[B].topo - 1e-9) A = B;
return y.qsCam[A];
}
function l(y, z, A, B) {
var C = 12, D, E = 0, F = (B - A) / C; if (!(F > 0)) return 0;
for (D = 0; D < C; D++) E += k(y, z + (A + (D + 0.5) * F) * y.sn) * Math.PI * y.D * F;
return E;
}
function m(y, z) { return [(y.H - z) * y.tg, -z]; }
function n(y, z, A, B, C, D) {
var E = m(y, z), F = y.cs_, G = -y.sn, H = E[0] - A, I = E[1] - B;
if (H * H + I * I >= C * C) return null;
var J = H * F + I * G, K = H * H + I * I - C * C, L = -J + Math.sqrt(J * J - K);
if (D) { var M = (D.x - E[0]) / F; if (M <= 0) return null; if (M < L) L = M; }
if (!(L < y.L)) return null;
var N = l(y, z, L, y.L) / y.FSa, O = y.T0 + l(y, z, 0, L) / y.FSa;
var P = Math.min(y.Tbarra, N, O);
return { s: L, T: P, x: E[0] + L * F, y: E[1] + L * G };
}
function o(y, z) {
return function (A, B, C, D) {
var E = [], F = 0, G, H;
for (H = 0; H < A.fatias.length; H++) E.push(0);
if (A.dir !== -1) return { T: 0, tv: E };
for (G = 0; G < z; G++) {
var I = n(y, y.z[G], B, C, D, A.trinca); if (!I) continue;
var J = I.T / y.sh;
F += J * ((C - I.y) * y.cs_ - (I.x - B) * y.sn);
var K = 0, L = Infinity; for (H = 0; H < A.fatias.length; H++) { var M = Math.max(0, Math.abs(A.fatias[H].x - I.x) - A.fatias[H].b / 2); if (M < L) { L = M; K = H; } }
E[K] += J * y.sn;
}
return { T: F / D, tv: E };
};
}
function p(y, z, A) {
var B = y.H, C = (B - z) * y.tg, D = B * y.tg, E = z + 6, F = D + y.L + 2 * B;
var G = e().modelo({ perfil: [-E, -z, C, -z, D, 0, F, 0], camadas: d().camadasEm(y.cs), agua: { modo: "nenhum" },
sobrecarga: y.q > 0 ? [{ q: y.q, x0: D, x1: F }] : [], fundo: -(B + Math.max(B, y.L)), tamanhoMinCirculo: y.tamMin, saidaMax: A > 0 ? -y.z[0] : null, trinca: e().opcaoTrinca(y.trinca).trinca, trincaAgua: e().opcaoTrinca(y.trinca).trincaAgua });
if (A > 0) G.reforco = o(y, A);
return G;
}
function q(y, z, A, B) {
var C = p(y, z, A), D = y.H * y.tg;
var E = { fatias: B ? 30 : 24, nRaios: B ? 22 : 14, malha: { x0: -1.5 * z, x1: D + 0.6 * z, nx: B ? 24 : 14, ny: B ? 20 : 12, y0: 0.001, y1: 2.2 * z } }, F = e().buscar(C, "bishop", E);
if (B && C.trinca) { C.trinca = 0; var G = e().buscar(C, "bishop", E); if (G.ok && (!F.ok || G.FS < F.FS)) F = G; }
return F.ok ? F : null;
}
function r(y, z, A) { var B = [], C; for (C = z; C <= y - 0.3 + 1e-9 && B.length < 30; C += A) B.push(Math.round(C * 1000) / 1000); return B; }
function s(y) {
y = y || {};
var z = function (Ba) { return { ok: false, motivo: Ba }; };
var A = d();
if (!c() || !A || !e()) return z("módulos de cálculo não carregados");
var B = f(y.H, NaN), C = f(y.bat, 0), D = f(y.q, 0), E = f(y.z1, NaN), F = f(y.sv, NaN), G = f(y.sh, NaN), H = f(y.L, NaN), I = f(y.incl, NaN);
var J = f(y.dfuro, NaN) / 100, K = f(y.barra, NaN), L = f(y.sacrificio, null), M = 500;
var N = f(y.FSg, NaN), O = f(y.FSfase, NaN), P = f(y.FSa, NaN), Q = f(y.FSb, NaN), R = f(y.Fcab, null), S = f(y.folga, 0.5), T = f(y.face, null);
if (!(B >= 1.5 && B <= 30)) return z("Informe a altura escavada H entre 1,5 e 30 m.");
if (!(C >= 0 && C <= 30)) return z("Informe a inclinação da face com a vertical (0 a 30°).");
if (!(E > 0 && E < B)) return z("Informe a profundidade da primeira linha de grampos.");
if (!(F >= 0.5 && F <= 3)) return z("Informe o espaçamento vertical entre grampos (0,5 a 3 m).");
if (!(G >= 0.5 && G <= 3)) return z("Informe o espaçamento horizontal entre grampos (0,5 a 3 m).");
if (!(H >= 1)) return z("Informe o comprimento dos grampos (m).");
if (!(I >= 0 && I <= 30)) return z("Informe a inclinação dos grampos (0 a 30°, para baixo).");
if (!(J >= 0.04)) return z("Informe o diâmetro do furo (cm).");
if (!(K >= 10)) return z("Escolha a barra do grampo.");
if (!(N >= 1) || !(O >= 1) || !(P >= 1) || !(Q >= 1)) return z("Informe os quatro fatores de segurança (≥ 1,0).");
var U = [], V = A.lerCamadas(y.camadas, U); if (U.length) return z(U.join(" "));
var W = f(y.na, null); if (W != null && W < B) return z("Há água acima do fundo da escavação: solo grampeado precisa de solo drenado. Rebaixe o lençol antes (ferramenta de rebaixamento) ou escolha outra contenção.");
var X = f(y.qs, null), Y = false;
var Z = V.map(function (Ba, Ca) {
var Da = (y.camadas && y.camadas[Ca]) || {}, Ea = f(Da.qs, null), Fa = f(Da.nspt, null);
if (Ea != null && Ea > 0) return Ea;
if (Fa != null && Fa > 0) { Y = true; return 50 + 7.5 * Fa; }
return X;
});
if (Z.some(function (Ba, Ca) { return (Ca === 0 || V[Ca].topo < B + H) && !(Ba > 0); })) return z("Informe o atrito qs do grampo (do ensaio de arrancamento ou do laudo) ou o N do SPT das camadas, para a estimativa de Ortigão (1997).");
var _ = r(B, E, F); if (!_.length) return z("Nenhuma linha de grampo cabe na altura: reduza a profundidade da primeira linha.");
var $ = Math.max(F, G), aa = 90, ba = 0, ca;
V.forEach(function (Ba, Ca) { var Da = Ca ? Ba.topo : 0, Ea = Ca + 1 < V.length ? Math.min(V[Ca + 1].topo, B) : B; if (Da < B) { aa = Math.min(aa, Ba.phi); ba += Ba.gamma * Math.max(0, Ea - Da); } });
var da = ba / B, ea = Math.pow(Math.tan(h(45 - aa / 2)), 2);
var fa = 0.75 * ea * (da * B + D) * G * F, ga = fa * Math.min(1, 0.6 + 0.2 * ($ - 1));
if (R != null && !(R > 0)) return z("A capacidade da cabeça tem de ser maior que zero (deixe vazio para usar T0).");
var ha = K - 2 * (L != null ? L : 0); if (!(ha > 5)) return z("A espessura de sacrifício consome a barra inteira.");
var ia = Math.PI * ha * ha / 4, ja = ia * M / 1000, ka = ja / Q;
var la = { H: B, tg: Math.tan(h(C)), L: H, cs_: Math.cos(h(I)), sn: Math.sin(h(I)), D: J, sh: G, q: D, cs: V, qsCam: Z, z: _, Tbarra: ka, T0: R != null ? R : ga, FSa: P, trinca: y.trinca, tamMin: Math.max(1, Math.min(F, B / 3)) };
var ma = c().novo("contgrampo");
ma.premissa("Parede", "H = " + g(B) + " m · face " + (C > 0 ? "inclinada " + g(C, 0) + "° da vertical" : "vertical") + (D > 0 ? " · sobrecarga " + g(D, 1) + " kPa" : ""), "projetista");
ma.premissa("Grampos", _.length + " linha(s) a partir de " + g(E) + " m, malha " + g(G) + " × " + g(F) + " m (h × v) · L = " + g(H) + " m (" + g(H / B, 2) + "·H) · " + g(I, 0) + "° · furo Ø" + g(J * 100, 0) + " cm · barra CA-50 Ø" + g(K, 1) + (L > 0 ? " (− " + g(L, 1) + " mm de sacrifício)" : ""), "projetista");
V.forEach(function (Ba, Ca) { ma.premissa("Camada " + (Ca + 1) + " (" + Ba.nome + ")", (Ca ? "abaixo de " + g(Ba.topo) + " m · " : "") + "γ " + g(Ba.gamma, 1) + " kN/m³ · c' " + g(Ba.c, 1) + " kPa · φ' " + g(Ba.phi, 1) + "° · qs " + g(Z[Ca], 0) + " kPa", "sondagem / projetista"); });
ma.premissa("Força nos grampos", "Tmáx = 0,75·Ka·(γH + q)·sh·sv = " + g(fa, 1) + " kN (Ka = " + g(ea, 3) + "); na cabeça T0 = " + g(ga, 1) + " kN", "Clouterre / FHWA GEC7");
ma.premissa("Capacidade admissível da cabeça", R != null ? g(R, 1) + " kN por grampo, garantida pelo paramento" : "não informada: usado T0 = " + g(ga, 1) + " kN, o mínimo que o paramento tem de resistir", R != null ? "projetista" : "FHWA GEC7");
if (R != null) ma.ver("Cabeça: T0 ≤ capacidade admissível informada", ga, R, "kN", { fonte: "FHWA GEC7" });
ma.premissa("Ruptura global", "Bishop com os grampos: a força admissível de cada um é descontada do esforço que desliza e só o solo é dividido pelo FS global; ficam por conta do paramento as superfícies com menos de " + g(la.tamMin) + " m e as que saem na face acima da primeira linha", "Bishop (1955); FHWA NHI-17-068");
ma.premissa("Fatores de segurança", "global " + g(N) + " · fases de escavação " + g(O) + " · arrancamento " + g(P) + " · barra " + g(Q), y.fonteFS || "FHWA GEC7; Cardoso e Fernandes (1994)");
var na = h(45 + aa / 2), oa = _.map(function (Ba, Ca) {
var Da = m(la, Ba), Ea = (Da[1] + B - Da[0] * Math.tan(na)) / (la.cs_ * Math.tan(na) + la.sn);
Ea = Math.max(0, Ea);
var Fa = Math.max(0, H - Ea), Ga = Fa > 0 ? l(la, Ba, Ea, H) : 0;
return { n: Ca + 1, z: Ba, Tmax: fa, T0: ga, Le: Fa, Rpo: Ga, Radm: Ga / P, Tbarra: ka };
});
var pa = oa.reduce(function (Ba, Ca) { return Ca.Radm < Ba.Radm ? Ca : Ba; }, oa[0]);
ma.ver("Barra: Tmáx ≤ As·fyk ÷ " + g(Q), fa, ka, "kN", { fonte: "FHWA GEC7", obs: "Ø" + g(K, 1) + " CA-50, resistência " + g(ja, 0) + " kN" });
ma.ver("Arrancamento (linha " + pa.n + ", a pior): Tmáx ≤ qs·π·D·Le ÷ " + g(P), fa, pa.Radm, "kN", { fonte: "FHWA GEC7", obs: "Le = " + g(pa.Le) + " m além do plano a 45° + φ'/2" });
var qa = q(la, B, _.length, true), ra = q(la, B, 0, false);
if (!qa) return z("Não foi possível achar um círculo de ruptura para este caso. Confira as camadas.");
ma.ver("Ruptura global com os grampos: FS mínimo ≤ FS calculado", N, qa.FS, "", { fonte: "Bishop (1955)", obs: ra ? "sem os grampos o FS seria " + g(ra.FS) : "" });
var sa = [];
_.forEach(function (Ba, Ca) {
var Da = Math.min(B, Ba + S), Ea = q(la, Da, Ca, false);
sa.push({ n: Ca + 1, prof: Da, linhas: Ca, FS: Ea ? Ea.FS : null });
});
if (_[_.length - 1] + S < B - 1e-9) { var ta = q(la, B, _.length - 1, false); sa.push({ n: sa.length + 1, prof: B, linhas: _.length - 1, FS: ta ? ta.FS : null }); }
var ua = null; sa.forEach(function (Ba) { if (Ba.FS != null && (!ua || Ba.FS < ua.FS)) ua = Ba; });
if (ua) ma.ver("Fases de escavação: FS temporário ≤ menor FS das fases", O, ua.FS, "", { fonte: "Bishop (1955)", obs: "a pior é a fase " + ua.n + " (escavado " + g(ua.prof) + " m com " + ua.linhas + " linha(s))" });
else ma.pendencia("Fases de escavação sem círculo válido: conferir.");
var va = B - _[_.length - 1];
if (va > F + 1e-9) ma.aviso("A última linha fica a " + g(va) + " m do fundo, mais que o espaçamento vertical: considere outra linha.");
if ($ > 2) ma.aviso("Espaçamento acima de 2 m é pouco usual em solo grampeado.");
if (H / B < 0.5) ma.aviso("Grampos com menos de 0,5·H são curtos para o usual (0,7 a 1,0·H).");
if (qa.xb - B * la.tg < 0.5 * H * la.cs_) ma.aviso("A superfície crítica é rasa, junto da face: alongar os grampos pouco muda o FS. Quem segura é a cabeça (paramento) e o espaçamento" + (R == null ? ": se o paramento resistir a mais que T0 = " + g(ga, 1) + " kN, informe a capacidade da cabeça." : "."));
ma.premissa("Trinca de tração no topo", e().textoTrinca(y.trinca, qa), "Rankine");
if (Y) ma.pendencia("qs estimado pelo SPT (Ortigão, 1997: qs = 50 + 7,5·N): confirme com ensaios de arrancamento na obra.");
if (L == null) ma.pendencia("Informe a espessura de sacrifício da barra por corrosão (NBR 16920-2): calculado sem desconto.");
ma.pendencia("Paramento (concreto projetado, tela, placa de cabeça) não calculado: dimensionar para " + (R > ga ? "a capacidade informada, " + g(R, 1) : "T0 = " + g(ga, 1)) + " kN por grampo.");
ma.pendencia("Os fatores de segurança da NBR 16920-2 não foram conferidos no texto da norma: confira antes de assinar.");
ma.aviso("Solo drenado: prever drenos na face. Ensaiar o arrancamento em grampos de teste antes de executar.");
var wa = ma.fechar();
var xa = _.length / G, ya = f(y.comprimento, 0) > 0 ? f(y.comprimento, 0) : 10, za = Math.max(1, Math.round(ya / G));
var Aa = 7850 * Math.PI * Math.pow(K / 1000, 2) / 4;
wa.nome = "Solo grampeado"; wa.H = B; wa.bat = C; wa.q = D; wa.z1 = E; wa.sv = F; wa.sh = G; wa.L = H; wa.incl = I; wa.dfuro = J; wa.barra = K; wa.face = T;
wa.camadas = V; wa.qsCam = Z; wa.linhas = oa; wa.Tmax = fa; wa.T0 = ga; wa.Ka = ea;
wa.global = { FS: qa.FS, sem: ra ? ra.FS : null, circulo: qa.circulo, xa: qa.xa, xb: qa.xb, trinca: qa.trinca || null };
wa.fases = sa; wa.comprimento = ya;
wa.qt = { grampos: _.length * za, furoM: _.length * za * H, acoKg: _.length * za * (H + 0.3) * Aa, faceM2: ya * B / Math.cos(h(C)), concretoM3: T > 0 ? ya * B / Math.cos(h(C)) * T / 100 : null, porM: xa };
return wa;
}
function t(y, z, A, B, C, D) {
var E = z[0] - y[0], F = z[1] - y[1], G = Math.sqrt(E * E + F * F) || 1, H = -F / G * A, I = E / G * A;
return { tipo: "perfil", pontos: [[y[0] + H, y[1] + I], [z[0] + H, z[1] + I], [z[0] - H, z[1] - I], [y[0] - H, y[1] - I]], z0: B - A, z1: B + A, grupo: D || "pilar", cor: C, opacidade: 1 };
}
function u(y) {
var z = y.H * 100, A = Math.tan(h(y.bat)), B = y.L * 100, C = y.sh * 100, D = Math.cos(h(y.incl)), E = Math.sin(h(y.incl));
var F = 3, G = -C * F / 2, H = C * F / 2, I = z * A + B + 100, J = function (T) { return (T + z) * A; };
var K = [], L = [], M = [], N, O, P = -z - Math.max(100, 0.2 * z);
y.camadas.forEach(function (T, U) {
var V = U ? -T.topo * 100 : 0, W = U + 1 < y.camadas.length ? -y.camadas[U + 1].topo * 100 : P, X = j[U % j.length];
V = Math.min(V, 0); W = Math.max(W, P); if (V - W < 1) return;
if (V > -z) { var Y = Math.max(W, -z); K.push({ tipo: "perfil", pontos: [[J(Y), Y], [I, Y], [I, V], [J(V), V]], z0: G, z1: H, grupo: "solo", cor: X, opacidade: 0.4 }); }
if (W < -z) { var Z = Math.min(V, -z); K.push({ tipo: "perfil", pontos: [[-0.6 * z, W], [I, W], [I, Z], [-0.6 * z, Z]], z0: G, z1: H, grupo: "solo", cor: X, opacidade: 0.4 }); }
});
var Q = y.face > 0 ? y.face : 10;
K.push({ tipo: "perfil", pontos: [[-Q, -z], [0, -z], [J(0), 0], [J(0) - Q, 0]], z0: G, z1: H, grupo: "concreto" });
y.linhas.forEach(function (T, U) {
var V = -T.z * 100, W = J(V);
for (N = 0; N < F; N++) {
var X = G + C * (N + 0.5);
K.push(t([W - Q, V + Q * E / D], [W + B * D, V - B * E], 6, X, "#7a4e2d"));
K.push({ tipo: "perfil", pontos: [[W - Q - 8, V - 14], [W - Q + 4, V - 14], [W - Q + 4, V + 14], [W - Q - 8, V + 14]], z0: X - 14, z1: X + 14, grupo: "pilar", cor: "#55606b", opacidade: 1 });
}
if (U === 0 || U === y.linhas.length - 1) L.push({ x: W - 90, y: V, z: H, texto: "linha " + T.n });
});
var R = e().superficie(y.global, 36);
for (O = 0; O + 1 < R.length; O++) K.push(t([R[O][0] * 100, R[O][1] * 100], [R[O + 1][0] * 100, R[O + 1][1] * 100], 4, H + 6, "#d9534f", "pressao"));
var S = R[Math.round(R.length / 2)];
L.push({ x: S[0] * 100, y: S[1] * 100 - 30, z: H + 6, texto: "ruptura crítica FS " + g(y.global.FS) });
if (y.q > 0) for (N = 0; N < 3; N++) M.push({ x: J(0) + (I - J(0)) * (0.2 + 0.3 * N), y: 0, z: 0, texto: N === 1 ? "q = " + g(y.q, 1) + " kPa" : "" });
return { solidos: K, barras: [], cargas: M, rotulos: L, alturaPeca: z };
}
function v(y) {
var z = y.H, A = Math.tan(h(y.bat)), B = y.L, C = Math.cos(h(y.incl)), D = Math.sin(h(y.incl)), E = y.global;
var F = e().superficie(E, 48), G = F.reduce(function (T, U) { return Math.min(T, U[1]); }, -z), H = Math.max(z * A + B, E.xb) + 0.5, I = Math.min(-0.35 * z, E.xa - 0.3);
var J = 640, K = 460, L = 30, M = Math.max(z * 1.15, -G + 0.2), N = Math.min((J - 2 * L) / (H - I), (K - 2 * L - 12) / M);
var O = function (T) { return L + (T - I) * N; }, P = function (T) { return L - T * N; }, Q = [], R = [];
Q.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + J + " " + K + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
var S = function (T) { return (T + z) * A; };
y.camadas.forEach(function (T, U) {
var V = U ? -T.topo : 0, W = U + 1 < y.camadas.length ? -y.camadas[U + 1].topo : -M, X = j[U % j.length];
W = Math.max(W, -M); if (V - W <= 0) return;
if (V > -z) { var Y = Math.max(W, -z); Q.push('<polygon points="' + [[S(Y), Y], [H, Y], [H, V], [S(V), V]].map(function (_) { return O(_[0]) + "," + P(_[1]); }).join(" ") + '" fill="' + X + '" opacity="0.3"/>'); }
if (W < -z) { var Z = Math.min(V, -z); Q.push('<rect x="' + O(I) + '" y="' + P(Z) + '" width="' + (O(H) - O(I)) + '" height="' + (P(W) - P(Z)) + '" fill="' + X + '" opacity="0.3"/>'); }
R.push('<text x="' + (O(H) - 4) + '" y="' + (P(V) + 13) + '" text-anchor="end" stroke="#fff" stroke-width="3" paint-order="stroke">' + i(T.nome) + "</text>");
});
Q.push('<polyline points="' + O(I) + "," + P(-z) + " " + O(0) + "," + P(-z) + " " + O(z * A) + "," + P(0) + " " + O(H) + "," + P(0) + '" fill="none" stroke="#5a4632"/>');
Q.push('<line x1="' + O(0) + '" y1="' + P(-z) + '" x2="' + O(z * A) + '" y2="' + P(0) + '" stroke="#55606b" stroke-width="5"/>');
y.linhas.forEach(function (T) {
var U = S(-T.z), V = U + B * C, W = -T.z - B * D;
Q.push('<line x1="' + O(U) + '" y1="' + P(-T.z) + '" x2="' + O(V) + '" y2="' + P(W) + '" stroke="#7a4e2d" stroke-width="3"/><circle cx="' + O(U) + '" cy="' + P(-T.z) + '" r="4" fill="#55606b"/>');
Q.push('<text x="' + (O(U) - 8) + '" y="' + (P(-T.z) + 4) + '" text-anchor="end">' + g(T.z) + " m</text>");
});
Q.push('<polyline points="' + F.map(function (T) { return O(T[0]) + "," + P(Math.min(0, T[1])); }).join(" ") + '" fill="none" stroke="#c0271d" stroke-width="2" stroke-dasharray="7 4"/>');
Q.push('<text x="' + L + '" y="' + (K - 22) + '" fill="#c0271d">tracejado: superfície crítica, FS = ' + g(E.FS) + (E.sem != null ? " (sem grampos " + g(E.sem) + ")" : "") + "</text>");
Q.push('<text x="' + L + '" y="' + (K - 8) + '">H = ' + g(z) + " m · grampos de " + g(B) + " m a " + g(y.incl, 0) + "° · malha " + g(y.sh) + " × " + g(y.sv) + " m</text>");
if (y.q > 0) Q.push('<text x="' + O((z * A + H) / 2) + '" y="' + (P(0) - 8) + '" text-anchor="middle">q = ' + g(y.q, 1) + " kPa</text>");
Q.push(R.join("") + "</svg>"); return Q.join("");
}
function w(y) { return [{ titulo: "Corte com os grampos e a superfície de ruptura crítica", svg: v(y) }]; }
var x = { VERSAO: 1, calcular: s, reforco: o, noCirculo: n, arranc: l, linhasZ: r, modeloFase: p, cena: u, figuras: w };
a.ContGrampo = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
