/*RA:9d139c22b195c04a248eb52d56535b07:8836432a3d31b43fad4c2d8527f34dc3*/
(function (a) {
"use strict";
var b = a.AcoSecao || (typeof require === "function" ? require("./acosecao.js") : null);
var c = a.AcoFSM || (typeof require === "function" ? require("./acofsm.js") : null);
var d = Math.PI;
function e(J) { return typeof J === "number" && isFinite(J); }
function f(J, K) { if (J == null || J === "") return K; var L = Number(J); return isFinite(L) ? L : K; }
function g(J) { return e(J) ? Math.round(J * 1e4) / 1e4 : J; }
var h = { tracEsc: 1.10, tracRupFora: 1.35, tracRupLig: 1.65, comp: 1.20, flex: 1.10, cort: 1.10 };
var i = {
chi: "[COMP] slides 10 e 13 (Tabela 8); [MRD] slide 3",
ne: "[COMP] slides 11-12; [MRD] slide 10",
mrdN: "[MRD] slide 3",
mrdM: "[MRD] slide 4; [JMMS] p. 53-54 (eq. 2.10-2.19)",
me: "[FLEX] slide 16; [MRD] slide 10",
anexoE: "[FLEX] slides 22-23 (Anexo E)",
cb: "[FLEX] slides 18-20",
cort: "[FLEX] slides 45-46; [LONG] p. 32 (PDF); [DOB] p. 43 — número 9.8.3 por sequência (9.8.4 = M+V em [ABACO] p. 28)",
mv: "[FLEX] slide 47; [JMMS] p. 56-57 (MRd do modo local); [DOB] p. 43 (condição da expressão com enrijecedores)",
fcomp: "[FCOMP] slides 6-8",
trac: "[TRAC] slides 5, 7 e 9",
esbC: "[COMP] slide 3; [UFU] p. 54 (PDF) — item 9.7.4",
esbT: "[TRAC] slide 12; [UFU] p. 53 (PDF) — item 9.6.3",
terca: "[JAVA] p. 98 (PDF p. 120): sob ação gravitacional a mesa comprimida fica travada pelo painel",
succao: "[ABACO] p. 18 (PDF p. 19): terça com telha parafusada sob sucção — verificar o distorcional",
dispC: "[COMP] slide 58 (Tabela 11)",
dispF: "[FLEX] slide 36 (tabela de dispensa da flexão)"
};
function j(J) { return J <= 1.5 ? Math.pow(0.658, J * J) : 0.877 / (J * J); }
function k(J) { return J <= 0.6 ? 1 : (J < 1.336 ? 1.11 * (1 - 0.278 * J * J) : 1 / (J * J)); }
function l(J, K) {
if (!(K > 0)) return { lambda: 0, R: J };
var L = Math.sqrt(J / K), M = Math.pow(L, 0.8);
return { lambda: L, R: L <= 0.776 ? J : (1 - 0.15 / M) * J / M };
}
function m(J, K) {
if (!(K > 0) || !isFinite(K)) return { lambda: 0, R: J };
var L = Math.sqrt(J / K), M = Math.pow(L, 1.2);
return { lambda: L, R: L <= 0.561 ? J : (1 - 0.25 / M) * J / M };
}
function n(J, K) {
if (!(K > 0) || !isFinite(K)) return { lambda: 0, R: J };
var L = Math.sqrt(J / K);
return { lambda: L, R: L <= 0.673 ? J : (1 - 0.22 / L) * J / L };
}
function o(J) {
if (!J) return null;
var K = Math.abs(f(J.Mmax, 0)), L = Math.abs(f(J.MA, 0)), M = Math.abs(f(J.MB, 0)), N = Math.abs(f(J.MC, 0));
if (!(K > 0)) return null;
return 12.5 * K / (2.5 * K + 3 * L + 4 * M + 3 * N);
}
function p(J) {
J = String(J || "");
if (J === "U" || J === "Ue") return "C";
if (J === "Z90" || J === "Z45" || J === "Z") return "Z";
if (J === "Cr") return "Cr";
return null;
}
function q(J) {
if (!J) return null;
if (!(J.A > 0) && J.tipo && b) J = b.formadoFrio(J.tipo, J);
if (!J || !(J.A > 0)) return null;
var K = {}; for (var L in J) if (Object.prototype.hasOwnProperty.call(J, L)) K[L] = J[L];
if (!e(K.rx)) K.rx = Math.sqrt(K.Ix / K.A);
if (!e(K.ry)) K.ry = Math.sqrt(K.Iy / K.A);
if (!e(K.r0)) K.r0 = Math.sqrt(K.rx * K.rx + K.ry * K.ry + f(K.x0, 0) * f(K.x0, 0) + f(K.y0, 0) * f(K.y0, 0));
if (!e(K.I1)) { K.I1 = Math.max(K.Ix, K.Iy); K.I2 = Math.min(K.Ix, K.Iy); }
K.fam = p(K.tipo);
return K;
}
function r(J, K, L, M) {
var N = 1 - (L / M) * (L / M), O = J + K;
return O / (2 * N) * (1 - Math.sqrt(Math.max(0, 1 - 4 * J * K * N / (O * O))));
}
function s(J, K, L) {
var M = K.E, N = K.G, O = J.r0, P = L.x, Q = L.y, R = L.z, S = { avisos: [] };
if (!(P > 0 && Q > 0 && R > 0)) {
S.Ne = Infinity; S.Nez = Infinity; S.item = "9.7.2"; S.caso = "comprimentos não informados";
S.formula = "sem comprimento de flambagem: Ne = ∞ (global não verificada)";
S.avisos.push("comprimentos de flambagem (Lx, Ly, Lt) não informados: flambagem global NÃO verificada");
return S;
}
var T = (d * d * M * J.Cw / (R * R) + N * J.J) / (O * O);
S.Nez = T;
if (J.fam === "Z") {
var U = d * d * M * J.I1 / (P * P), V = d * d * M * J.I2 / (Q * Q);
S.N1 = U; S.N2 = V; S.Ne = Math.min(U, V, T); S.item = "9.7.2.1"; S.caso = "ponto-simétrica (eixos principais)";
S.formula = "Ne = min(N1, N2, Nez); N1,2 = π²E·I1,2/(K·L)²; Nez = [π²E·Cw/(KzLz)² + G·J]/r0²";
S.avisos.push("Z: comprimento de flambagem do eixo principal 1 = KxLx e do eixo 2 = KyLy (aproximação, sem fonte específica)");
return S;
}
var W = d * d * M * J.Ix / (P * P), X = d * d * M * J.Iy / (Q * Q);
S.Nex = W; S.Ney = X;
var Y = f(J.x0, 0), Z = f(J.y0, 0), _ = 1e-6 * O;
if (Math.abs(Z) <= _ && Math.abs(Y) > _) {
S.Nexz = r(W, T, Y, O); S.Ne = Math.min(X, S.Nexz); S.item = "9.7.2.2"; S.caso = "monossimétrica (eixo x de simetria)";
S.formula = "Ne = min(Ney, Nexz); Nexz = (Nex+Nez)/(2[1−(x0/r0)²])·{1 − √(1 − 4NexNez[1−(x0/r0)²]/(Nex+Nez)²)}";
} else if (Math.abs(Y) <= _ && Math.abs(Z) > _) {
S.Neyz = r(X, T, Z, O); S.Ne = Math.min(W, S.Neyz); S.item = "9.7.2.2"; S.caso = "monossimétrica (eixo y de simetria)";
S.formula = "Ne = min(Nex, Neyz); Neyz = (Ney+Nez)/(2[1−(y0/r0)²])·{1 − √(1 − 4NeyNez[1−(y0/r0)²]/(Ney+Nez)²)}";
} else if (Math.abs(Y) <= _ && Math.abs(Z) <= _) {
S.Ne = Math.min(W, X, T); S.item = "9.7.2.1"; S.caso = "dupla simetria";
S.formula = "Ne = min(Nex, Ney, Nez)";
} else {
var $ = function (ea) { return O * O * (ea - W) * (ea - X) * (ea - T) - ea * ea * (ea - X) * Y * Y - ea * ea * (ea - W) * Z * Z; };
var aa = Math.min(W, X, T), ba = 0;
for (var ca = 0; ca < 200; ca++) { var da = 0.5 * (ba + aa); if (($(da) > 0) === ($(ba) > 0)) ba = da; else aa = da; }
S.Ne = 0.5 * (ba + aa); S.item = "9.7.2.3"; S.caso = "assimétrica (menor raiz da cúbica)";
S.formula = "r0²(Ne−Nex)(Ne−Ney)(Ne−Nez) − Ne²(Ne−Ney)x0² − Ne²(Ne−Nex)y0² = 0";
}
return S;
}
function t(J, K, L, M, N, O, P) {
var Q = K.E, R = K.G, S = J.r0, T = { Cb: O };
if (!(N.x > 0 && N.y > 0 && N.t > 0)) {
T.Me = Infinity; T.item = "9.8.2.2"; T.formula = "sem comprimento destravado: Me = ∞ (FLT não verificada)"; T.fonte = i.me;
T.aviso = "comprimentos destravados (Lx, Ly, Lt) não informados: FLT NÃO verificada";
return T;
}
var U = (d * d * Q * J.Cw / (N.t * N.t) + R * J.J) / (S * S);
var V = d * d * Q * J.Ix / (N.x * N.x), W = d * d * Q * J.Iy / (N.y * N.y);
T.Nez = U;
if (J.fam === "Z" && L === "x") {
T.Ney = W; T.Me = 0.5 * O * S * Math.sqrt(W * U); T.item = "9.8.2.2"; T.formula = "Me = 0,5·Cb·r0·√(Ney·Nez)"; T.fonte = i.me;
} else if ((J.fam === "C" && L === "x") || (J.fam === "Cr" && L === "y")) {
var X = L === "x" ? W : V;
if (L === "x") T.Ney = W; else T.Nex = V;
T.Me = O * S * Math.sqrt(X * U); T.item = "9.8.2.2"; T.fonte = i.me;
T.formula = L === "x" ? "Me = Cb·r0·√(Ney·Nez)" : "Me = Cb·r0·√(Nex·Nez) (Cr: eixo y de simetria)";
} else if ((J.fam === "C" && L === "y") || (J.fam === "Cr" && L === "x")) {
var Y = J.fam === "C";
var Z = Y ? V : W, _ = Y ? f(J.x0, 0) : f(J.y0, 0);
var $ = (Y ? J.betaY : J.betaX) / 2;
if (_ > 0) $ = -$;
var aa = (M > 0) === (_ > 0) ? 1 : -1;
P = e(P) && P > 0 ? P : 1;
T.j = $; T.Cs = aa; T.Cm = P; if (Y) T.Nex = V; else T.Ney = W;
T.Me = aa * Z * ($ + aa * Math.sqrt($ * $ + S * S * U / Z)) / P;
T.item = "Anexo E"; T.fonte = i.anexoE;
T.formula = "Me = Cs·" + (Y ? "Nex" : "Ney") + "·[j + Cs·√(j² + r0²·Nez/" + (Y ? "Nex" : "Ney") + ")]/Cm";
} else {
T.Me = Infinity; T.item = "—"; T.formula = "sem FLT (flexão em torno do eixo de menor rigidez do Z)"; T.fonte = "";
T.aviso = "Z com My: a NBR (fontes consultadas) não dá Me; flexão em torno do eixo próximo ao de menor inércia — FLT não verificada";
}
return T;
}
var u = {}, v = 0;
function w(J, K, L, M, N) {
if (!c) return null;
var O = N.fsm || {};
var P = [J.tipo, J.bw, J.bf, J.D, J.t, J.ri, K.E, L, M, JSON.stringify(O)].join("|");
if (u[P]) return u[P];
var Q = J.fam === "Z", R;
if (L === "N") R = { N: J.A * K.fy };
else if (L === "Mx") R = { Mx: M * J.Wx * K.fy, restrito: Q };
else R = { My: M * J.Wy * K.fy, restrito: Q };
var S = { E: K.E, nu: f(K.nu, 0.3), carga: R };
for (var T in O) if (Object.prototype.hasOwnProperty.call(O, T)) S[T] = O[T];
var U = c.assinatura(J, S);
if (!U) return null;
function V(X) { return X ? (L === "N" ? X.Ncr : (L === "Mx" ? Math.abs(X.Mxcr) : Math.abs(X.Mycr))) : null; }
var W = { local: V(U.local), dist: V(U.distorcional), Llocal: U.local && U.local.L, Ldist: U.distorcional && U.distorcional.L,
distIndistinto: !!(U.distorcional && U.distorcional.indistinto), localSubstituto: !!(U.local && U.local.substituto),
avisos: U.avisos.slice(), curva: U.curva };
if (v > 300) { u = {}; v = 0; }
u[P] = W; v++;
return W;
}
var x = [0.4, 0.6, 0.8, 1.0, 1.2, 1.4, 1.6, 1.8, 2.0], y = [250, 200, 125, 100, 50];
var z = [[0.02, 0.03, 0.04, 0.04, 0.08], [0.03, 0.04, 0.06, 0.06, 0.15], [0.05, 0.06, 0.08, 0.10, 0.22], [0.06, 0.07, 0.10, 0.12, 0.27],
[0.06, 0.07, 0.12, 0.15, 0.27], [0.07, 0.08, 0.12, 0.15, 0.27], [0.07, 0.08, 0.12, 0.15, 0.27], [0.07, 0.08, 0.12, 0.15, 0.27], [0.07, 0.08, 0.12, 0.15, 0.27]];
var A = [[0.05, 0.06, 0.10, 0.12, 0.25], [0.05, 0.06, 0.10, 0.12, 0.25], [0.05, 0.06, 0.09, 0.12, 0.22], [0.05, 0.06, 0.09, 0.11, 0.22],
[0.05, 0.06, 0.09, 0.11, 0.20], [0.05, 0.06, 0.09, 0.10, 0.20], [0.05, 0.06, 0.09, 0.10, 0.20], [0.05, 0.06, 0.09, 0.10, 0.19], [0.05, 0.06, 0.09, 0.10, 0.19]];
function B(J, K, L) {
for (var M = 0; M + 1 < J.length; M++) {
var N = J[M], O = J[M + 1];
if ((L - N) * (L - O) <= 0) return K[M] + (K[M + 1] - K[M]) * (L - N) / (O - N);
}
return null;
}
function C(J, K) {
if (!/^(Ue|Z90)$/.test(String(J.tipo))) return null;
var L = J.bf / J.bw, M = J.bw / J.t;
if (L < 0.4 || L > 2.0 || M < 50 || M > 250) return { foraDaTabela: true };
var N = y.map(function (P, Q) { return B(x, K.map(function (R) { return R[Q]; }), L); });
var O = B(y, N, M);
return { DbwMin: O, Dbw: J.D / J.bw, dispensado: J.D / J.bw >= O };
}
function D(J, K, L, M) {
var N = M.E, O = M.fy, P = 1.08 * Math.sqrt(N * L / O), Q = 1.4 * Math.sqrt(N * L / O), R = J / K, S, T;
if (R <= P) { S = 0.6 * O * J * K; T = "escoamento: 0,6·fy·h·t"; }
else if (R <= Q) { S = 0.65 * K * K * Math.sqrt(L * O * N); T = "inelástica: 0,65·t²·√(kv·fy·E)"; }
else { S = 0.905 * N * L * K * K * K / J; T = "elástica: 0,905·E·kv·t³/h"; }
return { VRd: S / h.cort, faixa: T, ht: R, lim1: P, lim2: Q, kv: L };
}
function E(J, K, L) {
var M = J.tipo || "parafusada", N = J.elemento || "perfil", O = f(J.d, 0), P = f(J.g, 0);
var Q = f(J.x, NaN), R = f(J.L, NaN), S = f(J.parafusosNaDirecao, 1), T, U;
if (!e(Q)) {
if (K.fam === "Z") { Q = F(K); L.push("Ct do Z ligado pela alma: x = excentricidade da meia seção (" + Q.toFixed(1) + " mm) — sem fonte específica"); }
else Q = K.fam === "C" ? K.xc + K.t / 2 : 0;
}
if (N === "chapa" && M === "parafusada") {
var V = P > 0 ? O / P : 1;
if (J.mesmaSecao || S <= 1) { T = 2.5 * V; U = "Ct = 2,5·d/g ≤ 1,0"; }
else if (S === 2) { T = 0.5 + 1.5 * V; U = "Ct = 0,5 + 1,5·d/g ≤ 1,0"; }
else if (S === 3) { T = 0.67 + 0.83 * V; U = "Ct = 0,67 + 0,83·d/g ≤ 1,0"; }
else { T = 0.75 + 0.625 * V; U = "Ct = 0,75 + 0,625·d/g ≤ 1,0"; }
T = Math.min(1, T);
} else if (M === "parafusada") {
if (J.todosConectados && S >= 2) { T = 1; U = "Ct = 1,0 (todos os elementos conectados)"; }
else if (J.mesmaSecao || S <= 1) { T = Math.min(1, P > 0 ? 2.5 * O / P : 1); U = "Ct = 2,5·d/g ≤ 1,0 (parafusos numa só seção)"; }
else { T = Math.max(0.4, Math.min(0.9, 1 - 1.2 * Q / R)); U = "Ct = 1 − 1,2·x/L ≤ 0,9 (≥ 0,4)"; }
} else {
if (N === "chapa") {
var W = f(J.b, 0);
if (J.soldaTransversal) { T = 1; U = "Ct = 1,0 (soldas longitudinais + transversais)"; }
else { T = R >= 2 * W ? 1 : (R >= 1.5 * W ? 0.87 : 0.75); U = "Ct por L/b (0,75 / 0,87 / 1,00)"; }
} else if (J.todosConectados) { T = 1; U = "Ct = 1,0 (todos os elementos conectados)"; }
else if (K.fam === "C" || K.fam === "Z") { T = Math.max(0.5, Math.min(0.9, 1 - 0.36 * Q / R)); U = "Ct = 1 − 0,36·x/L < 0,9 (≥ 0,5) — perfil U com soldas longitudinais"; }
else { T = Math.max(0.4, Math.min(0.9, 1 - 1.2 * Q / R)); U = "Ct = 1 − 1,2·x/L < 0,9 (≥ 0,4)"; }
}
return { Ct: T, expr: U, x: Q, L: R };
}
function F(J) {
var K = J.t, L = J.bf - K, M = J.D > K ? J.D - K / 2 : 0, N = (J.bw - K) / 2;
var O = (L + M + N) * K;
return ((L * K) * (L / 2) + (M * K) * L) / O + K / 2;
}
function G(J, K, L, M, N) {
N = N || {}; M = M || {}; L = L || {};
var O = q(J), P = [], Q = [], R = {};
if (!O) return { ok: false, aproveitamento: Infinity, verificacoes: [], avisos: ["seção inválida"] };
if (!O.fam) return { ok: false, aproveitamento: Infinity, verificacoes: [], avisos: ["tipo " + O.tipo + " fora do escopo (U, Ue, Z90, Z45, Cr)"] };
K = { fy: f(K && K.fy, 250), fu: f(K && K.fu, 400), E: f(K && K.E, 200000), G: f(K && K.G, 77000), nu: f(K && K.nu, 0.3) };
var S = N.criticos || {};
var T = f(L.N, 0) * 1e3, U = f(L.Mx, 0) * 1e6, V = f(L.My, 0) * 1e6;
var W = Math.abs(f(L.Vx, 0)) * 1e3, X = Math.abs(f(L.Vy, 0)) * 1e3;
var Y = f(M.Lx, 0), Z = f(M.Ly, Y), _ = f(M.Lt, Z);
var $ = f(M.Kx, 1), aa = f(M.Ky, 1), ba = f(M.Kz, 1);
var ca = N.terca || null;
function da(bb) {
if (!bb.unidade) bb.unidade = /esbeltez|\+ cortante|Flexo|oblíqua/.test(bb.nome) ? "—" : (/Flexão em/.test(bb.nome) ? "kN·m" : "kN");
bb.razao = bb.resistencia > 0 ? Math.abs(bb.solicitante) / bb.resistencia : (bb.solicitante ? Infinity : 0);
if (bb.razao == null || !isFinite(bb.razao)) bb.razao = bb.solicitante ? Infinity : 0;
bb.ok = bb.razao <= 1 + 1e-9;
Object.keys(bb.valores || {}).forEach(function (cb) { bb.valores[cb] = g(bb.valores[cb]); });
bb.resistencia = g(bb.resistencia); bb.solicitante = g(bb.solicitante); bb.razao = g(bb.razao);
bb.passos = Object.keys(bb.valores || {}).filter(function (cb) { return bb.valores[cb] != null; })
.map(function (cb) { return { rotulo: cb, valor: bb.valores[cb] }; });
Q.push(bb);
}
var ea = O.A * K.fy, fa = {};
if (T > 0) {
var ga = O.A * K.fy / h.tracEsc;
da({ nome: "Tração — escoamento da seção bruta", item: "NBR 14762:2010, 9.6", formula: "Nt,Rd = A·fy/γ (γ = 1,10)",
valores: { "A (mm²)": O.A, "fy (MPa)": K.fy }, resistencia: ga / 1e3, solicitante: T / 1e3, fonte: i.trac });
var ha = ga;
if (e(N.An0) && N.An0 > 0) {
var ia = N.An0 * K.fu / h.tracRupFora; ha = Math.min(ha, ia);
da({ nome: "Tração — ruptura da seção líquida fora da ligação", item: "NBR 14762:2010, 9.6", formula: "Nt,Rd = An0·fu/γ (γ = 1,35)",
valores: { "An0 (mm²)": N.An0, "fu (MPa)": K.fu }, resistencia: ia / 1e3, solicitante: T / 1e3, fonte: i.trac });
}
if (N.ligacao) {
var ja = N.ligacao, ka = f(ja.furosNaSecao, 0), la = f(ja.df, f(ja.d, 0) + 1.5), ma = 0;
(ja.ziguezague || []).forEach(function (bb) { ma += O.t * bb.s * bb.s / (4 * bb.g); });
var na = e(ja.An) ? ja.An : 0.9 * (O.A - ka * la * O.t + ma);
var oa = E(ja, O, P), pa = oa.Ct * na * K.fu / h.tracRupLig; ha = Math.min(ha, pa);
da({ nome: "Tração — ruptura da seção líquida na ligação", item: "NBR 14762:2010, 9.6", formula: "Nt,Rd = Ct·An·fu/γ (γ = 1,65); An = 0,9·(A − nf·df·t + Σt·s²/4g); " + oa.expr,
valores: { "An (mm²)": na, "nf": ka, "df (mm)": la, "x (mm)": oa.x, "L (mm)": oa.L, "Ct": oa.Ct, "fu (MPa)": K.fu }, resistencia: pa / 1e3, solicitante: T / 1e3, fonte: i.trac });
}
fa.NtRd = ha;
var qa = f(M.Lfl, Math.max(Y, Z));
if (qa > 0) {
var ra = O.fam === "Z" ? Math.sqrt(O.I2 / O.A) : Math.min(O.rx, O.ry), sa = qa / ra;
da({ nome: "Tração — esbeltez máxima (recomendação)", item: "NBR 14762:2010, 9.6.3", formula: "L/r ≤ 300",
valores: { "L (mm)": qa, "r (mm)": ra }, resistencia: 300, solicitante: sa, fonte: i.esbT });
}
}
if (T < 0) {
var ta = -T, ua = s(O, K, { x: $ * Y, y: aa * Z, z: ba * _ });
ua.avisos.forEach(function (bb) { P.push(bb); });
var va = e(S.Ne) ? S.Ne * 1e3 : ua.Ne;
var wa = Math.sqrt(ea / va), xa = j(wa), ya = xa * ea;
var za = (e(S.Nl) && e(S.Ndist)) ? null : w(O, K, "N", 1, N);
if (za) za.avisos.forEach(function (bb) { P.push("FSM (compressão): " + bb); });
var Aa = e(S.Nl) ? S.Nl * 1e3 : za && za.local, Ba = e(S.Ndist) ? S.Ndist * 1e3 : za && za.dist;
R.Ne = va / 1e3; R.Nl = Aa > 0 ? Aa / 1e3 : null; R.Ndist = Ba ? Ba / 1e3 : null;
var Ca = { "A (mm²)": O.A, "fy (MPa)": K.fy, "KxLx (mm)": $ * Y, "KyLy (mm)": aa * Z, "KzLz (mm)": ba * _, "Nez (kN)": ua.Nez / 1e3, "Ne (kN)": va / 1e3, "λ0": wa, "χ": xa, "Nc,Re (kN)": ya / 1e3 };
if (e(ua.Nex)) Ca["Nex (kN)"] = ua.Nex / 1e3; if (e(ua.Ney)) Ca["Ney (kN)"] = ua.Ney / 1e3;
if (e(ua.Nexz)) Ca["Nexz (kN)"] = ua.Nexz / 1e3; if (e(ua.Neyz)) Ca["Neyz (kN)"] = ua.Neyz / 1e3;
if (e(ua.N1)) { Ca["N1 (kN)"] = ua.N1 / 1e3; Ca["N2 (kN)"] = ua.N2 / 1e3; }
da({ nome: "Compressão — flambagem global (" + ua.caso + ")", item: "NBR 14762:2010, " + ua.item + " e Anexo C",
formula: ua.formula + "; λ0 = (A·fy/Ne)^0,5; χ = 0,658^λ0² (λ0 ≤ 1,5) ou 0,877/λ0²; Nc,Re = χ·A·fy; Nc,Rd = Nc,Re/1,20",
valores: Ca, resistencia: ya / h.comp / 1e3, solicitante: ta / 1e3, fonte: i.ne + "; " + i.chi });
var Da = l(ya, Aa);
if (!(Aa > 0)) P.push("Nl não determinado: flambagem local da compressão NÃO verificada");
else da({ nome: "Compressão — flambagem local (interação local-global)", item: "NBR 14762:2010, Anexo C",
formula: "λl = (Nc,Re/Nl)^0,5; λl ≤ 0,776 → Nc,Rl = Nc,Re; senão Nc,Rl = (1 − 0,15/λl^0,8)·Nc,Re/λl^0,8; Nc,Rd = Nc,Rl/1,20",
valores: { "Nl (kN)": Aa / 1e3, "Nc,Re (kN)": ya / 1e3, "λl": Da.lambda, "Nc,Rl (kN)": Da.R / 1e3, "Lcr local (mm)": za && za.Llocal },
resistencia: Da.R / h.comp / 1e3, solicitante: ta / 1e3, fonte: i.mrdN + (za ? "; Nl por faixas finitas (js/acofsm.js)" : "; Nl dado") });
var Ea = Math.min(ya, Da.R);
if (O.tipo !== "U") {
var Fa = C(O, z);
if (Ba && !(za && za.distIndistinto && Fa && Fa.dispensado)) {
var Ga = m(ea, Ba);
da({ nome: "Compressão — flambagem distorcional", item: "NBR 14762:2010, 9.7.3 e Anexo C",
formula: "λdist = (A·fy/Ndist)^0,5; λdist ≤ 0,561 → Nc,Rdist = A·fy; senão (1 − 0,25/λdist^1,2)·A·fy/λdist^1,2; Nc,Rd = Nc,Rdist/1,20",
valores: { "Ndist (kN)": Ba / 1e3, "A·fy (kN)": ea / 1e3, "λdist": Ga.lambda, "Nc,Rdist (kN)": Ga.R / 1e3, "Lcr dist (mm)": za && za.Ldist, "indistinto (Ld de Hancock)": za && za.distIndistinto ? 1 : 0 },
resistencia: Ga.R / h.comp / 1e3, solicitante: ta / 1e3, fonte: i.mrdN + (za ? "; Ndist por faixas finitas (js/acofsm.js)" : "; Ndist dado") });
Ea = Math.min(Ea, Ga.R);
} else if (Fa && Fa.dispensado) P.push("distorcional à compressão dispensado pela Tabela 11 (D/bw = " + Fa.Dbw.toFixed(3) + " ≥ " + Fa.DbwMin.toFixed(3) + ")");
}
fa.NcRd = Ea / h.comp;
var Ha = f(M.Lfl, NaN), Ia;
if (O.fam === "Z") Ia = Math.max($ * Y / Math.sqrt(O.I1 / O.A), aa * Z / Math.sqrt(O.I2 / O.A));
else Ia = Math.max($ * Y / O.rx, aa * Z / O.ry);
if (e(Ha)) Ia = Ha / (O.fam === "Z" ? Math.sqrt(O.I2 / O.A) : Math.min(O.rx, O.ry));
da({ nome: "Compressão — esbeltez máxima", item: "NBR 14762:2010, 9.7.4", formula: "KL/r ≤ 200",
valores: { "KxLx/rx": $ * Y / O.rx, "KyLy/ry": aa * Z / O.ry }, resistencia: 200, solicitante: Ia, fonte: i.esbC });
}
function Ja(bb, cb, db) {
if (!cb) return null;
var eb = cb > 0 ? 1 : -1, fb = bb === "x" ? O.Wx : O.Wy, gb = fb * K.fy, hb = Math.abs(cb);
var ib = e(M.Cb) ? M.Cb : (o(M.momentos) || 1.0);
var jb = { x: Y, y: Z, t: _ }, kb = false, lb = "";
if (ca && bb === "x") {
if (ca.mesaFixadaNaTelha && !ca.succao) { kb = true; lb = "mesa comprimida presa à telha (travamento contínuo)"; }
if (ca.succao) {
var mb = f(ca.Lcorrentes, NaN);
if (e(mb) && mb > 0) { jb.y = mb; jb.t = mb; }
if (!e(M.Cb) && !M.momentos) ib = 1.0;
P.push("terça sob sucção: FLT da mesa livre com Ly = Lt = " + jb.y.toFixed(0) + " mm" + (e(mb) ? " (entre correntes)" : "") +
"; o fator R do AISI (LaBoube) NÃO foi aplicado — não confirmado na NBR 14762:2010 (constava do Anexo F da edição de 2001: [BASA] p. 33 / PDF p. 41)");
}
}
var nb = kb ? { Me: Infinity, formula: "—", item: "9.8.2.2" } : t(O, K, bb, eb, jb, ib, M.Cm);
if (nb.aviso) P.push(nb.aviso);
var ob = e(S["Me" + bb]) ? S["Me" + bb] * 1e6 : nb.Me;
var pb = isFinite(ob) ? Math.sqrt(gb / ob) : 0, qb = k(pb), rb = qb * gb;
var sb = (e(S["Ml" + bb]) && (e(S["Mdist" + bb]) || O.tipo === "U")) ? null : w(O, K, "M" + bb, eb, N);
if (sb) sb.avisos.forEach(function (Bb) { P.push("FSM (M" + bb + "): " + Bb); });
var tb = e(S["Ml" + bb]) ? S["Ml" + bb] * 1e6 : sb && sb.local;
var ub = e(S["Mdist" + bb]) ? S["Mdist" + bb] * 1e6 : sb && sb.dist;
R["Me" + bb] = isFinite(ob) ? ob / 1e6 : null; R["Ml" + bb] = tb > 0 ? tb / 1e6 : null; R["Mdist" + bb] = ub ? ub / 1e6 : null;
var vb = { "W (mm³)": fb, "fy (MPa)": K.fy, "My = W·fy (kN·m)": gb / 1e6, "Cb": ib, "Me (kN·m)": isFinite(ob) ? ob / 1e6 : null, "λ0": pb, "χFLT": qb, "MRe (kN·m)": rb / 1e6 };
["Ney", "Nex", "Nez", "j", "Cs", "Cm"].forEach(function (Bb) { if (e(nb[Bb])) vb[Bb + (/^N/.test(Bb) ? " (kN)" : "")] = /^N/.test(Bb) ? nb[Bb] / 1e3 : nb[Bb]; });
if (!kb) { vb["Ly (mm)"] = jb.y; vb["Lt (mm)"] = jb.t; }
da({ nome: "Flexão em " + bb + " — flambagem lateral com torção" + (kb ? " (dispensada: " + lb + ")" : ""),
item: "NBR 14762:2010, " + (nb.item === "Anexo E" ? "Anexo E" : "9.8.2.2") + " e Anexo C",
formula: (kb ? "χFLT = 1 (sem FLT)" : nb.formula + "; λ0 = (W·fy/Me)^0,5; χFLT: 1 (λ0 ≤ 0,6), 1,11(1 − 0,278λ0²) (λ0 < 1,336), 1/λ0²") + "; MRe = χFLT·W·fy; MRd = MRe/1,10",
valores: vb, resistencia: rb / h.flex / 1e6, solicitante: hb / 1e6, fonte: kb ? i.terca : (nb.fonte + "; " + i.mrdM) });
var wb = l(rb, tb);
if (!(tb > 0)) P.push("Ml (" + bb + ") não determinado: flambagem local da flexão NÃO verificada");
else da({ nome: "Flexão em " + bb + " — flambagem local (interação local-global)", item: "NBR 14762:2010, Anexo C",
formula: "λl = (MRe/Ml)^0,5; λl ≤ 0,776 → MRl = MRe; senão MRl = (1 − 0,15/λl^0,8)·MRe/λl^0,8; MRd = MRl/1,10",
valores: { "Ml (kN·m)": tb / 1e6, "MRe (kN·m)": rb / 1e6, "λl": wb.lambda, "MRl (kN·m)": wb.R / 1e6, "Lcr local (mm)": sb && sb.Llocal },
resistencia: wb.R / h.flex / 1e6, solicitante: hb / 1e6, fonte: i.mrdM + (sb ? "; Ml por faixas finitas (js/acofsm.js)" : "; Ml dado") });
var xb = Math.min(rb, wb.R);
if (O.tipo !== "U" && ub) {
var yb = bb === "x" ? C(O, A) : null;
if (!(sb && sb.distIndistinto && yb && yb.dispensado)) {
var zb = n(gb, ub);
da({ nome: "Flexão em " + bb + " — flambagem distorcional", item: "NBR 14762:2010, 9.8.2.3 e Anexo C",
formula: "λdist = (W·fy/Mdist)^0,5; λdist ≤ 0,673 → MRdist = W·fy; senão (1 − 0,22/λdist)·W·fy/λdist; MRd = MRdist/1,10",
valores: { "Mdist (kN·m)": ub / 1e6, "W·fy (kN·m)": gb / 1e6, "λdist": zb.lambda, "MRdist (kN·m)": zb.R / 1e6, "Lcr dist (mm)": sb && sb.Ldist, "indistinto (Ld de Hancock)": sb && sb.distIndistinto ? 1 : 0 },
resistencia: zb.R / h.flex / 1e6, solicitante: hb / 1e6,
fonte: i.mrdM + "; [FLEX] slide 35" + (ca && ca.succao ? "; " + i.succao : "") + (sb ? "; Mdist por faixas finitas (js/acofsm.js)" : "; Mdist dado") });
xb = Math.min(xb, zb.R);
} else P.push("distorcional da flexão em x dispensado pela tabela da 9.8.2.3 (D/bw = " + yb.Dbw.toFixed(3) + " ≥ " + yb.DbwMin.toFixed(3) + ")");
}
var Ab = l(gb, tb).R / h.flex;
return { MRd: xb / h.flex, MRl0: Ab, MSd: hb, V: db };
}
var Ka = Ja("x", U, X), La = Ja("y", V, W);
if (Ka) fa.MxRd = Ka.MRd; if (La) fa.MyRd = La.MRd;
var Ma = N.enrijecedoresAlma && f(N.enrijecedoresAlma.a, NaN);
function Na(bb) { if (e(Ma) && Ma > 0 && Ma / bb <= 3) return 5 + 5 / ((Ma / bb) * (Ma / bb)); return 5.0; }
var Oa = f(O.ri, O.t), Pa = O.bw - 2 * (O.t + Oa), Qa = O.fam === "Cr" ? 2 : 1;
if (X > 0 || Ka) {
var Ra = D(Pa, O.t, Na(Pa), K);
fa.VyRd = Qa * Ra.VRd;
if (X > 0) da({ nome: "Força cortante em y (alma" + (Qa > 1 ? "s" : "") + ")", item: "NBR 14762:2010, 9.8.3",
formula: "VRd por h/t: " + Ra.faixa + "; γ = 1,10; kv = " + Ra.kv.toFixed(2) + (Qa > 1 ? "; 2 almas" : ""),
valores: { "h (mm)": Pa, "t (mm)": O.t, "h/t": Ra.ht, "1,08√(E·kv/fy)": Ra.lim1, "1,4√(E·kv/fy)": Ra.lim2, "kv": Ra.kv },
resistencia: fa.VyRd / 1e3, solicitante: X / 1e3, fonte: i.cort });
}
if (W > 0 || La) {
var Sa = O.fam === "Cr" ? O.bf - 2 * (O.t + Oa) : (O.D > O.t ? O.bf - 2 * (O.t + Oa) : O.bf - (O.t + Oa));
var Ta = O.fam === "Cr" ? 1 : 2, Ua = D(Sa, O.t, 5.0, K);
fa.VxRd = Ta * Ua.VRd;
if (W > 0) {
P.push("cortante paralela às mesas: 9.8.3 aplicada às mesas como almas (kv = 5,0) — extensão sem fonte específica");
da({ nome: "Força cortante em x (mesas)", item: "NBR 14762:2010, 9.8.3 (aplicada às mesas)",
formula: "VRd por h/t: " + Ua.faixa + "; γ = 1,10; kv = 5,0; " + Ta + " mesa(s)",
valores: { "h (mm)": Sa, "t (mm)": O.t, "h/t": Ua.ht, "kv": 5 }, resistencia: fa.VxRd / 1e3, solicitante: W / 1e3, fonte: i.cort + " (extensão às mesas: sem fonte)" });
}
}
[[Ka, X, fa.VyRd, "x", "y"], [La, W, fa.VxRd, "y", "x"]].forEach(function (bb) {
var cb = bb[0], db = bb[1], eb = bb[2];
if (!cb || !(db > 0) || !(eb > 0)) return;
var fb = e(Ma) && Ma > 0, gb;
if (!fb) gb = Math.pow(cb.MSd / cb.MRl0, 2) + Math.pow(db / eb, 2);
else if (cb.MSd / cb.MRl0 > 0.5 && db / eb > 0.7) gb = (0.6 * cb.MSd / cb.MRl0 + db / eb) / 1.3;
else return;
da({ nome: "Momento fletor em " + bb[3] + " + cortante em " + bb[4], item: "NBR 14762:2010, 9.8.4",
formula: fb ? "(0,6·MSd/MRd + VSd/VRd)/1,3 ≤ 1 (MSd/MRd > 0,5 e VSd/VRd > 0,7)" : "(MSd/MRd)² + (VSd/VRd)² ≤ 1,0 (MRd do modo local, sem FLT)",
valores: { "MSd (kN·m)": cb.MSd / 1e6, "MRd local (kN·m)": cb.MRl0 / 1e6, "VSd (kN)": db / 1e3, "VRd (kN)": eb / 1e3 },
resistencia: 1, solicitante: gb, fonte: i.mv });
});
var Va = (T ? 1 : 0) + (Ka ? 1 : 0) + (La ? 1 : 0);
if (Va >= 2) {
var Wa = T > 0 ? fa.NtRd : fa.NcRd, Xa = 0, Ya = {};
if (T) { Xa += Math.abs(T) / Wa; Ya["NSd/NRd"] = Math.abs(T) / Wa; }
if (Ka) { Xa += Ka.MSd / Ka.MRd; Ya["MxSd/MxRd"] = Ka.MSd / Ka.MRd; }
if (La) { Xa += La.MSd / La.MRd; Ya["MySd/MyRd"] = La.MSd / La.MRd; }
if (T > 0) P.push("flexo-tração: interação linear com a tração somada (a favor da segurança)");
da({ nome: T < 0 ? "Flexo-compressão" : (T > 0 ? "Flexo-tração" : "Flexão oblíqua"), item: "NBR 14762:2010, 9.9 (flexão composta; numeração não conferida no texto oficial)",
formula: "NSd/NRd + Mx,Sd/Mx,Rd + My,Sd/My,Rd ≤ 1,0 (esforços de 2ª ordem)", valores: Ya, resistencia: 1, solicitante: Xa, fonte: i.fcomp });
}
var Za = 0, _a = true, $a = null;
Q.forEach(function (bb) { if (bb.razao > Za) { Za = bb.razao; $a = bb.nome; } if (!bb.ok) _a = false; });
var ab = {};
Object.keys(fa).forEach(function (bb) { ab[bb] = g(/^M/.test(bb) ? fa[bb] / 1e6 : fa[bb] / 1e3); });
return { ok: _a, aproveitamento: g(Za), razao: g(Za), governante: $a, verificacoes: Q, resumo: ab, criticos: R, avisos: P,
norma: "ABNT NBR 14762:2010 — Método da Resistência Direta (Anexo C)", unidades: "kN, kN·m, mm, MPa" };
}
var H = "ABNT NBR 14762:2010 — Método da Resistência Direta (Anexo C); forças e momentos críticos local e distorcional por faixas finitas (js/acofsm.js); fórmulas conferidas em fontes secundárias (texto oficial pendente)";
var I = { ED: H, EDICAO: H, verificar: G, chiCompressao: j, chiFLT: k, local: l, distN: m, distM: n,
cb: o, neGlobal: function (J, K, L) { return s(q(J), K, L); },
meFLT: function (J, K, L, M, N, O, P) { return t(q(J), K, L, M, N, O, P); },
cortanteChapa: D, coefCt: E, dispensaDistorcional: function (J, K) { return C(q(J), K ? A : z); },
GAMA: h, FONTE: i };
a.AcoDim14762 = I;
if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
