/*RA:1a0e176c6c432a1a57817f4def40451d:b4bf16cca91e5435bed7029a219bdc90*/
(function (a) {
"use strict";
function b(E, F) { return a[E] || (typeof require === "function" ? require("./" + F) : null); }
var c = b("MadT4", "madt4.js"), d = b("MadT3Calc", "madt3calc.js"), e = c._util, f = e.D, g = e.ext, h = e.hyp, i = e.r2, j = e.br, k = e.copia, l = e.norm;
var m = g({}, d.T3_LIM, { PC: { bMax: 0.40, hMax: 0.40 }, CB: { hMax: 0.48, bMax: 0.24 } });
function n(E) { return JSON.stringify(E, function (F, G) { return (F.charAt(0) === "_" && F !== "") ? undefined : G; }); }
function o(E) {
var F = f(), G = {}; Object.keys(E).forEach(function (I) { if (I.charAt(0) !== "_") G[I] = E[I]; });
G.classe = G.classe || "mlc:GL24h"; G.umidade = G.umidade || 2; G.limVao = G.limVao || 300; G.limBalanco = G.limBalanco || 150; G.pesoMLC = G.pesoMLC != null ? G.pesoMLC : 5.0;
G.cargas = g({ outros: 0 }, G.cargas || {}); G.passo = g({ largura: 0.02, altura: 0.04 }, G.passo || {}); G.limites = g({}, m, G.limites || {});
var H = F.MM.classe2022(G.classe); if (H.incompleta) throw new Error("madmateriais: classe " + G.classe + " incompleta — " + H.incompleta);
G.params = c.parametros(G.params); return G;
}
function p(E, F, G) {
var H = f(), I = F.p, J = F.info, K = Math.atan(I.incl) * 180 / Math.PI, L = { a: I.n === 6 ? 2 * I.R : 2 * J.apotema, b: 2 * J.apotema, h: J.Hp - I.baseZ, hCumeeira: J.Hap - I.baseZ, inclinacaoGraus: K, cobertura: "duas-aguas" };
var M = I.fechamento === "aberto"; if (M) L.aberta = true;
var N = g({ nervuras: "retangulares" }, (E.vento && E.vento.geometria) || {}, L), O = g({}, E.vento, { geometria: N }); if (M) { O.faces = {}; ["frente", "fundo", "esquerda", "direita"].forEach(function (R) { O.faces[R] = { fechada: false }; }); }
var P = JSON.stringify(O);
if (E._vento && E._ventoKey === P) return E._vento;
if (!O.faces) { O.faces = {}; ["frente", "fundo", "esquerda", "direita"].forEach(function (R) { O.faces[R] = { fechada: true, vedacao: "misto" }; }); G.push("T4: faces do vento não informadas — adotadas as 4 fechadas (vedação mista, permeável)."); }
var Q = H.VE.calcular(O, { todasDirecoes: true, obliquos: true });
if (!Q.ok) throw new Error("vento: " + JSON.stringify(Q.erros));
if (M) G.push("T4: PREMISSA DE VENTO (faces ABERTAS) — cobertura ISOLADA: NBR 6123:2023, item 8.2 — " + ((Q.avisos || []).some(function (R) { return /fora de 8\.2\.3/.test(R); }) ? "fora das condições da 8.2.3 (0,07 ≤ tg θ ≤ 0,6 e h ≥ 0,5·l2) a norma manda calcular como edificação fechada de mesma cobertura, cpi = +0,8 e −0,3 (8.2.4)" : "Tabela 18 (cobertura isolada a duas águas planas simétricas)") + ", do retângulo circunscrito (a = " + j(L.a) + " m × b = " + j(L.b) + " m, mesma altura e inclinação), coeficientes líquidos (as duas faces) projetados sobre as " + I.n + " águas, normal a cada uma; sem paredes e sem abertura dominante; a Tabela 18 é de duas águas planas, o polígono NÃO está nela — adaptação declarada, a confirmar pelo RT (ou túnel de vento). Avisos do cálculo de vento: " + (Q.avisos || []).slice(0, 3).join(" | "));
else G.push("T4: PREMISSA DE VENTO — a NBR 6123:2023 NÃO traz coeficientes para telhado poligonal (só uma e duas águas, Tabelas 5 e 6). Adotado, de forma CONSERVADORA, o campo de pressões da Tabela 5 (duas águas) do RETÂNGULO CIRCUNSCRITO ao polígono (a = " + j(L.a) + " m na direção da cumeeira equivalente × b = " + j(L.b) + " m, mesma altura de beiral e inclinação) projetado sobre as " + I.n + " águas, normal a cada uma, com o beiral a barlavento (+0,8·q por baixo); azimutes 0° e 90° do quadrado" + (I.n === 8 ? " e o giro de 22,5° (vento sobre o canto; os pontos que saem do retângulo recebem o tratamento de beiral, a favor)" : " (no hexágono o eixo X passa pelos cantos e o Z pelas faces: vento sobre o canto e sobre a face)") + "; cpi = −0,3 e 0. A confirmar pelo RT (ou por ensaio em túnel de vento) antes de emitir para execução.");
Q.rect = { a: L.a, b: L.b }; E._vento = Q; E._ventoKey = P; return Q;
}
function q(E) { var F = [{ phi: 0, dirs: [0, 90] }]; if (E === 8) F.push({ phi: Math.PI / 8, dirs: [0, 90] }); return F; }
function r(E, F, G, H) {
var I = H === "c" ? { p: F.p, info: F.info, membros: F.membros.filter(function (P) { return P.g !== "PC"; }) } : F, J = d.montar(E, I, G, false, H === "b" ? "b" : "a"), K = F.p, L = K.origem.x, M = K.origem.y;
I.membros.forEach(function (P) { if (P.g !== "PC") return; var Q = J.nos.filter(function (R) { return Math.abs(R.x - (P.p0[0] - L)) < 1e-6 && Math.abs(R.y - P.p0[2]) < 1e-6 && Math.abs(R.z - (P.p0[1] - M)) < 1e-6; })[0]; if (Q) J.apoios.push({ no: Q.id, ux: true, uy: true, uz: true, ry: true, rx: true, rz: true, grupo: "PC", mem: P.id }); });
if (H === "d" && E._slipC) {
var N = d.modulos(f().MM.classe2022(E.classe)).E, O = {};
J.barras.forEach(function (P) { if (P.grupo === "FR") { var Q = +/#(\d+)$/.exec(P.id)[1]; O[P.m] = Math.max(O[P.m] || 0, Q); } });
J.barras.forEach(function (P) { if (P.grupo !== "FR") return; var Q = +/#(\d+)$/.exec(P.id)[1], R = (Q === 0 ? 1 : 0) + (Q === O[P.m] ? 1 : 0); if (!R) return; var S = 1 / (1 + N * G.FR.b * G.FR.h / (P.L * E._slipC.k / R)); P.secao.A *= S; P.slipC = S; P.pesoEsp = E.pesoMLC / S; });
}
if (E.diagnostico && E.diagnostico.semCintaFR) J.barras.forEach(function (P) { if (P.grupo === "FR") P.secao.A *= 1e-4; });
J.G = F; return J;
}
function s(E, F, G, H, I) {
var J = f(), K = J.ML, L = J.MM, M = L.classe2022(E.classe), N = I("curta"), O = K.cfg({ kmod: N.kmod, kmod1: N.kmod1, kmod2: N.kmod2, rhok: M.rhok, k90Tipo: M.grupo === "dicotiledonea" ? "folhosa" : "conifera" });
var P = K.pinosAxiais(O, "cinta × frechal", Math.max(G, 0.05), Math.max(H, 0.05), F.FR.b, F.FR.h, 0.008, {}), Q = P && P.n ? P.n : 2, R = P && P.d ? P.d : 0.012, S = K.kuPino(R, M.rhok, true, 2);
return { n: Q, d: R, Ku: S, k: Q * S, F: G, S: H, formula: "k_cinta = n·Ku (uma ponta); Ku = 2/3·Kser, Kser = ρm^1,5·d/23 × 2 × 2 planos" };
}
function t(E, F, G, H, I) {
var J = F.info, K = Math.cos(J.beta), L = J.R, M = G.T.b * G.T.h * E.pesoMLC, N = G.E.b * G.E.h * E.pesoMLC * Math.sqrt(1 + Math.pow(J.incl * K, 2)), O = -J.beiral / K, P = [];
F.membros.forEach(function (T) { if (T.g === "T" && T.agua === 0) P.push({ d: T.d, ws: T.ws, Lc: l(T.p0, T.p1) }); });
function Q(T, U) {
var V = [], W = 0, X = 0, Y, Z = 2000, _ = (L - O) / Z, $, aa = 0;
P.forEach(function (da) { V.push({ t: da.d / K, P: (T * (H * da.ws + M) + U * I.q * da.ws / J.sc) * da.Lc }); });
for (Y = 0; Y < Z; Y++) V.push({ t: O + (Y + 0.5) * _, P: T * N * _ });
V.forEach(function (da) { W += da.P; X += da.P * da.t / L; });
var ba = W - X; function ca(da) { var ea = da >= 0 ? ba * da : 0; V.forEach(function (fa) { if (fa.t < da) ea -= fa.P * (da - fa.t); }); return ea; }
for ($ = O; $ <= L + 1e-9; $ += 0.005) aa = Math.max(aa, Math.abs(ca($)));
return { M: aa, Ra: X, Rc: ba };
}
var R = Q(1, 1), S = Q(1.35, 1.5); return { M_car: R.M, Ra_car: R.Ra, Rc_car: R.Rc, M_elu: S.M, Ra_elu: S.Ra, Rc_elu: S.Rc };
}
function u(E, F, G, H, I) {
var J = f(), K = J.VE, L = J.D2, M = F.G, N = M.p, O = M.info, P = F.cs, Q = F.sn, R = [], S = E.diagnostico || {}, T = N.R, U = O.cx, V = O.cz, W = G.rect || { a: 2 * T, b: 2 * T }, X = { x0: 0, x1: W.a, y0: 0, y1: W.b };
var Y = F.barras.filter(function (la) { return la.mem.faces; }), Z = F.barras.filter(function (la) { return la.grupo === "P"; }), _ = [], $ = [];
function aa(la) { var ma = O.angLado(la); return [Math.cos(ma), Math.sin(ma)]; }
Y.forEach(function (la) { var ma = 0; la.mem.faces.forEach(function (na) { ma += na.ws; }); _.push({ tipo: "barra", barra: la.id, q: [0, -I * ma, 0] }); $.push({ tipo: "barra", barra: la.id, q: [0, -H.q * ma / O.sc, 0] }); });
R.push({ id: "G1", tipo: "G", categoria: "G-insitu", nome: "peso próprio MLC", cargas: [{ tipo: "pesoProprio" }] });
R.push({ id: "G2", tipo: "G", categoria: "G-insitu", nome: "telha + ripas", cargas: _ });
R.push({ id: "Q", tipo: "Q", categoria: "Q-cobertura", nome: "sobrecarga de cobertura", cargas: $ });
var ba = {}; F.nos.forEach(function (la) { ba[la.id] = la; });
function ca(la, ma, na) { return [la * Math.cos(na) + ma * Math.sin(na), -la * Math.sin(na) + ma * Math.cos(na)]; }
function da(la, ma) {
var na = [];
Y.forEach(function (oa) {
var pa = ba[oa.i], qa = ba[oa.j], ra = oa.mem, sa, ta = 3;
for (sa = 0; sa < ta; sa++) {
var ua = sa / ta, va = (sa + 1) / ta, wa = (ua + va) / 2, xa = pa.x + (qa.x - pa.x) * wa + N.origem.x, ya = pa.z + (qa.z - pa.z) * wa + N.origem.y, za = [0, 0, 0];
ra.faces.forEach(function (Aa) {
var Ba = Aa.ws / O.sc, Ca = 0, Da = aa(Aa.pane);
[-Ba / 2 + 0.01, 0, Ba / 2 - 0.01].forEach(function (Fa) { var Ga = ca(xa + Da[0] * Fa - U, ya + Da[1] * Fa - V, ma); Ca += L._pressaoTeto(X, la, Ga[0] + W.a / 2, Ga[1] + W.b / 2); }); Ca /= 3;
var Ea = [Q * Da[0], P, Q * Da[1]]; za[0] += -Ca * Ea[0] * Aa.ws; za[1] += -Ca * Ea[1] * Aa.ws; za[2] += -Ca * Ea[2] * Aa.ws;
});
na.push({ tipo: "barra", barra: oa.id, q: za, a: ua, b: va });
}
});
return na;
}
function ea(la, ma, na, oa, pa) {
var qa = ca(ma[0], ma[1], pa), ra = ca(na - U, oa - V, pa), sa = ra[0] + W.a / 2, ta = ra[1] + W.b / 2, ua = qa[0] < 0 ? "frente" : "fundo", va = qa[1] < 0 ? "esquerda" : "direita";
return qa[0] * qa[0] * d.pressaoParede(la, ua, ta) + qa[1] * qa[1] * d.pressaoParede(la, va, sa);
}
function fa(la, ma) {
var na = []; Z.forEach(function (oa) { var pa = ba[oa.i]; oa.mem.partes.forEach(function (qa) { var ra = ea(la, qa.u, pa.x + N.origem.x, pa.z + N.origem.y, ma) * qa.trib; na.push({ tipo: "barra", barra: oa.id, q: [-ra * qa.u[0], 0, -ra * qa.u[1]] }); }); });
return na;
}
var ga = 0, ha = q(N.n);
ha.forEach(function (la) { G.casos.forEach(function (ma) {
if (la.dirs.indexOf(ma.direcao) < 0) return;
var na = /cpi0/.test(ma.id);
R.push({ id: "W" + (ga++), tipo: "W", direcao: ma.direcao, azimute: Math.round(la.phi * 180 / Math.PI), nome: (ma.nome || ma.id) + (la.phi ? " (giro de " + Math.round(la.phi * 180 / Math.PI * 10) / 10 + "°)" : ""), cargas: da(ma, la.phi).concat(fa(ma, la.phi)), q: ma.q, cpi0: na });
}); });
var ia = function (la, ma) {
var na = ma * la.p, oa = [];
Y.forEach(function (pa) { var qa = pa.mem; if (qa.d != null && qa.d < -1e-6) return; qa.faces.forEach(function (ra) { var sa = aa(ra.pane); oa.push({ tipo: "barra", barra: pa.id, q: [na * Q * sa[0] * ra.wsIn, na * P * ra.wsIn, na * Q * sa[1] * ra.wsIn] }); }); });
Z.forEach(function (pa) { pa.mem.partes.forEach(function (qa) { oa.push({ tipo: "barra", barra: pa.id, q: [na * qa.trib * qa.u[0], 0, na * qa.trib * qa.u[1]] }); }); });
return oa;
};
if (N.fechamento === "aberto") return R;
var ja = K.casoAberturaDominante(G.q); R.push({ id: "DCPI", tipo: "E", nome: ja.nome, cargas: ia(ja, 1) });
var ka = S.semDominanteSuccao ? null : K.casoAberturaDominanteSuccao(G, G.q); if (ka) R.push({ id: "DCPIS", tipo: "E", nome: ka.nome, cargas: ia(ka, -1), dcpi: ka.cpi });
return R;
}
function v(E, F, G, H, I) {
var J = E.FR, K = J.h / 2, L = Math.max(J.b, J.h), M = Math.min(J.b, J.h), N = 1 / (3 + 1.8 * M / L), O = Math.max(F.heel.HEq || 0, F.heel.H || 0), P = O * K / (2 * Math.cos(I)), Q = P / (N * L * M * M) / 1e3, R = (G.fim && G.fim.SEq) || 0, S = 1.5 * R / (J.b * J.h) / 1e3, T = (S + Q) / H;
return { delta: K, H: O, T: P, alfa: N, a: L, c: M, tau_T: Q, tau_V: S, fvd: H, eta: T, ok: T <= 1 + 1e-9, fator: 1 / (2 * Math.cos(I)) };
}
function w(E, F, G) {
var H = f().AN, I = f().MM, J = I.classe2022(E.classe), K = J.Ec0m * 1e3, L = G.P, M = Math.abs(F.G.p.peDireito), N = K * Math.min(L.b * Math.pow(L.h, 3), L.h * Math.pow(L.b, 3)) / 12, O = Math.PI * Math.PI * N / (M * M), P = 2 * O / M, Q = {};
F.barras.forEach(function (T) { if (T.grupo === "P") Q[T.j] = 1; });
var R = Object.keys(Q), S = { K: 1e12, Kmin: P, Ncr: O, nPilares: R.length };
[[1, 0, 0], [0, 0, 1]].forEach(function (T) {
var U = R.map(function (X) { return { tipo: "no", no: X, F: [T[0], T[1], T[2], 0, 0, 0] }; }), V = H.analisar({ nos: F.nos, barras: F.barras, apoios: F.apoios, casos: [{ id: "K", cargas: U }] }, { combinacoes: [{ id: "K", fatores: { K: 1 } }], estacoes: 3, comPCG: false });
if (!V.ok) throw new Error("análise (travamento do topo): " + (V.motivo || JSON.stringify(V.avisos)));
var W = 0; R.forEach(function (X) { var Y = V.combinacoes.K.desloc[X] || [0, 0, 0]; W = Math.max(W, Math.abs(Y[0] * T[0] + Y[2] * T[2])); }); S.K = Math.min(S.K, W > 1e-12 ? 1 / W : 1e12);
});
S.ok = S.K >= P; return S;
}
function x(E, F) { var G = E.ax, H = E.vy, I = [G[1] * H[2] - G[2] * H[1], G[2] * H[0] - G[0] * H[2], G[0] * H[1] - G[1] * H[0]], J = [0, 1, 2].map(function (K) { return F.N * G[K] + F.Vy * H[K] + F.Vz * I[K]; }); return { N: Math.abs(F.N), S: h(F.Vy, F.Vz), H: h(J[0], J[2]), V: Math.abs(J[1]) }; }
function y(E, F, G) { E.N = Math.max(E.N, F.N); E.S = Math.max(E.S, F.S); E.H = Math.max(E.H, F.H); E.V = Math.max(E.V, F.V); E.NEq = Math.max(E.NEq, F.N * G); E.SEq = Math.max(E.SEq, F.S * G); E.HEq = Math.max(E.HEq, F.H * G); E.VEq = Math.max(E.VEq, F.V * G); }
function z() { return { N: 0, S: 0, H: 0, V: 0, NEq: 0, SEq: 0, HEq: 0, VEq: 0 }; }
function A(E, F) {
var G = f(), H = G.AN, I = G.CA, J = G.MM, K = G.MD, L = n(E), M = E._pad4;
if (!M || E._pad4Key !== L) { M = E._pad4 = o(E); E._pad4Key = L; }
M._krEf = E._krBase != null ? E._krBase : M.krBase;
F = k(F); if (!F.DX) F.DX = { b: 0.08, h: 0.12 }; if (!M.params.vedacaoRigida && !F.DP) F.DP = { b: 0.12, h: 0.12 };
if (M.params.pilarCentral && !F.PC) F.PC = { b: 0.28, h: 0.28 }; if (M.params.caibro && !F.CB) F.CB = { b: 0.10, h: 0.24 };
var N = c.geometria(M.params), O = N.p, P = N.info, Q = d.perfilFn(M), R = M.classe, S = d.modulos(J.classe2022(M.classe)), T = [], U = !!O.pilarCentral;
var V = I.sobrecargaCobertura(O.incl * 100, { empocamentoVerificado: !!M.empocamentoVerificado }), W = O.telha.peso + M.cargas.outros;
if (!V.ok) throw new Error("sobrecarga de cobertura: " + V.motivo); (V.avisos || []).forEach(function (Ra) { T.push(Ra); });
var X = r(M, N, F, "a"), Y = p(M, N, T), Z = u(M, X, Y, V, W), _ = {}; X.barras.forEach(function (Ra) { _[Ra.id] = Ra; });
var $ = {}; Z.forEach(function (Ra) { var Sa = [0, 0, 0]; Ra.cargas.forEach(function (Ta) { var Ua = Ta.tipo === "barra" ? _[Ta.barra] : null; if (!Ua || !Ta.q) return; var Va = (Ta.b == null ? 1 : Ta.b) - (Ta.a == null ? 0 : Ta.a); for (var Wa = 0; Wa < 3; Wa++) Sa[Wa] += Ta.q[Wa] * Ua.L * Va; }); $[Ra.id] = Sa; });
var aa = Z.filter(function (Ra) { return Ra.tipo !== "E"; });
var ba = I.combinacoes(aa.map(function (Ra) { return { id: Ra.id, tipo: Ra.tipo, categoria: Ra.categoria, direcao: Ra.direcao, nome: Ra.nome }; }), { nocional: true, segundaOrdem: true, nocionalDirecoes: [[1, 0, 0], [0, 0, 1]] });
var ca = ba.filter(function (Ra) { return Ra.tipo === "ELU"; });
Z.filter(function (Ra) { return Ra.tipo === "W" && Ra.cpi0; }).forEach(function (Ra) { Z.filter(function (Sa) { return Sa.tipo === "E"; }).forEach(function (Sa) { var Ta = { G1: 1, G2: 1 }; Ta[Ra.id] = 1; Ta[Sa.id] = 1; ca.push({ id: "EXC_" + Ra.id + "_" + Sa.id, nome: "excepcional: " + Ra.nome + " + " + Sa.nome, tipo: "ELU", fatores: Ta, segundaOrdem: true }); }); });
function da(Ra) { var Sa = H.analisar({ nos: Ra.nos, barras: Ra.barras, apoios: Ra.apoios, casos: Z.map(function (Ta) { return { id: Ta.id, cargas: Ta.cargas }; }) }, { combinacoes: ca, estacoes: 3, comPCG: true }); if (!Sa.ok) throw new Error("análise: " + (Sa.motivo || JSON.stringify(Sa.avisos)) + d.diagNo(Ra, Sa.motivo)); return Sa; }
var ea = da(X);
M._slip = null; M._slipT = null; var fa = null;
if (!M._semSlip && (F.DX || F.DP)) {
var ga = { DX: 0, DP: 0 }, ha = Q("curta").kmod;
ca.forEach(function (Ra) { var Sa = ea.combinacoes[Ra.id]; if (!Sa) return; var Ta = ha / Q(d.durClasse(Ra)).kmod; X.barras.forEach(function (Ua) { if (Ua.grupo !== "DX" && Ua.grupo !== "DP") return; var Va = Sa.barras[Ua.id] && Sa.barras[Ua.id].estacoes; if (Va) Va.forEach(function (Wa) { ga[Ua.grupo] = Math.max(ga[Ua.grupo], Math.max(0, Wa.N) * Ta); }); }); });
fa = d.slipDiag(M, F, ga, Q, X.barras); M._slip = fa; X = r(M, N, F, "a"); ea = da(X);
}
var ia = null, ja, ka, la = null, ma = null, na, oa, pa = null;
(function () {
var Ra = 0, Sa = 0, Ta = Q("curta").kmod;
ca.forEach(function (Wa) { var Xa = ea.combinacoes[Wa.id]; if (!Xa) return; var Ya = Ta / Q(d.durClasse(Wa)).kmod; X.barras.forEach(function (Za) { if (Za.grupo !== "T") return; var _a = Xa.barras[Za.id] && Xa.barras[Za.id].estacoes; if (_a) _a.forEach(function ($a) { Ra = Math.max(Ra, Math.abs($a.N) * Ya); Sa = Math.max(Sa, h($a.Vy, $a.Vz) * Ya); }); }); });
ia = d.slipTerca(M, F, Ra, Sa, Q); M._slipT = ia; ja = r(M, N, F, "b"); ka = da(ja);
if (U) { la = r(M, N, F, "c"); ma = da(la); }
var Ua = 0, Va = 0; ca.forEach(function (Wa) { var Xa = ea.combinacoes[Wa.id]; if (!Xa) return; var Ya = Ta / Q(d.durClasse(Wa)).kmod; X.barras.forEach(function (Za) { if (Za.grupo !== "FR") return; var _a = Xa.barras[Za.id] && Xa.barras[Za.id].estacoes; if (_a) _a.forEach(function ($a) { Ua = Math.max(Ua, Math.max(0, $a.N) * Ya); Va = Math.max(Va, h($a.Vy, $a.Vz) * Ya); }); }); });
pa = s(M, F, Ua, Va, Q); M._slipC = pa; na = r(M, N, F, "d"); oa = da(na);
})();
d.modeloSemFalha(ea.avisos);
var qa = F.DP ? w(M, X, F) : { K: 0, Kmin: 1, ok: false, nPilares: 0 }, ra = !!(qa.ok && F.DP);
var sa = { grupos: {}, esbeltez: {}, reacoes: {}, esf: {}, combinacoes: ca.length, kmodRef: Q("curta").kmod, kmod1Ref: Q("curta").kmod1, kmod2Ref: Q("curta").kmod2, avisos: T, cinta: { N: 0, NEq: 0, fim: { N: 0, NEq: 0, S: 0, SEq: 0 } }, porModelo: { a: {}, b: {}, c: {}, d: {} }, cubo: { Hres: 0, Vres: 0 },
espigao: { heel: z(), apice: z() }, caibro: { pe: z(), apice: z() }, pilarCentral: { N: 0, Nt: 0, NEq: 0, S: 0, SEq: 0 }, topo: qa };
sa.creditoTopo = { aplicado: ra, K: qa.K, Kmin: qa.Kmin, motivo: ra ? "rigidez lateral do topo dos pilares MEDIDA no modelo = " + Math.round(qa.K) + " kN/m ≥ 2·Ncr/L = " + Math.round(qa.Kmin) + " kN/m (diagonais das paredes + anel + espigões): topo travado, L0 pelo modelo engastado-apoiado" : "travamento do topo NÃO provado (rigidez medida " + Math.round(qa.K) + " kN/m < exigida " + Math.round(qa.Kmin) + " kN/m, ou paredes sem diagonais): SEM crédito de topo — pilar em balanço com mola de base" };
T.push("T4: " + sa.creditoTopo.motivo + ".");
var ta = "a";
function ua(Ra, Sa) { if (!Sa || !Sa.esbelto) return; var Ta = Sa.lambda, Ua = Array.isArray(Ta) ? Ta[0] : Ta, Va = Array.isArray(Ta) ? Ta[1] : Ta, Wa = Math.max(Ua || 0, Va || 0), Xa = sa.esbeltez[Ra]; if (!Xa || Wa > Xa.lambdaMax) sa.esbeltez[Ra] = { esbelto: true, eixo: (Va || 0) >= (Ua || 0) ? "b" : "h", lambdaMax: Wa }; }
function va(Ra, Sa, Ta, Ua, Va) { if (!sa.grupos[Ra] || Sa > sa.grupos[Ra].eta) sa.grupos[Ra] = { eta: Sa, onde: Ta, comb: Ua, governa: Va }; var Wa = sa.porModelo[ta]; if (Wa && (!Wa[Ra] || Sa > Wa[Ra].eta)) Wa[Ra] = { eta: Sa, onde: Ta, comb: Ua, governa: Va }; }
var wa = {}, xa = {};
function ya(Ra) {
var Sa = F[Ra.grupo], Ta = (M._krEf !== null && typeof M._krEf === "object") ? (M._krEf[Ra.grupo] != null ? M._krEf[Ra.grupo] : 1e9) : (M._krEf != null ? M._krEf : 1e9), Ua = S.E * Sa.b * Math.pow(Sa.h, 3) / 12, Va = S.E * Sa.h * Math.pow(Sa.b, 3) / 12, Wa = Ra.grupo;
if (!wa[Wa]) { var Xa = Math.abs(Ra.mem.p1[2] - Ra.mem.p0[2]), Ya = (Math.PI / 3) * Math.tan(Math.PI / 3) / Xa, Za = ra ? function (_a, $a) { return K.betaEngastadoApoiado({ C: _a, EI: $a, L: Xa }).beta; } : function (_a, $a) { return K.betaFlambagemMola({ C: _a, EI: $a, L: Xa }).beta; };
wa[Wa] = [Za(Math.max(Ta, Ya * Ua), Ua), Za(Math.max(Ta, Ya * Va), Va), Xa]; }
return wa[Wa];
}
var za = {}; X.nos.forEach(function (Ra) { za[Ra.id] = Ra; });
var Aa = { PC: 1, T: 1, CB: 1, E: 1, DX: 1, DP: 1, FR: 1 }, Ba = O.cobertura.travBaixo, Ca = {}, Da = {}, Ea = {}, Fa = 0;
N.membros.forEach(function (Ra) { Ca[Ra.id] = d.maxGap(Ra); if (Ra.g === "E") Da[Ra.id] = Math.sqrt(Math.pow(Ra.p1[0] - Ra.canto[0], 2) + Math.pow(Ra.p1[1] - Ra.canto[1], 2) + Math.pow(Ra.p1[2] - P.Hp, 2)); if (Ra.g === "CB") Ea[Ra.id] = l(Ra.pe, Ra.p1); if (Ra.g === "PC") Fa = l(Ra.p0, Ra.p1); });
function Ga(Ra, Sa) { var Ta = O.origem.x, Ua = O.origem.y, Va = null; Ra.nos.forEach(function (Wa) { if (Math.abs(Wa.x + Ta - Sa[0]) < 1e-3 && Math.abs(Wa.z + Ua - Sa[1]) < 1e-3 && Math.abs(Wa.y - Sa[2]) < 1e-3) Va = Wa.id; }); return Va; }
var Ha = Ga(X, [P.cx, P.cz, P.Hap]);
var Ia = [{ M: X, r: ea, tag: "a" }, { M: ja, r: ka, tag: "b" }, { M: na, r: oa, tag: "d" }]; if (U) Ia.push({ M: la, r: ma, tag: "c" });
var Ja = t(M, N, F, W, V);
Ia.forEach(function (Ra) {
var Sa = Ra.M, Ta = Ra.r; ta = Ra.tag; var Ua = Ga(Sa, [P.cx, P.cz, P.Hap]);
ca.forEach(function (Va) {
var Wa = Ta.combinacoes[Va.id]; if (!Wa) return; var Xa = d.durClasse(Va), Ya = Q(Xa), Za = sa.kmodRef / Ya.kmod, _a = {};
var $a = [0, 0, 0]; Sa.barras.forEach(function (ab) { if ((ab.grupo !== "E" && ab.grupo !== "CB") || !Wa.barras[ab.id]) return; var bb = Wa.barras[ab.id].estacoes, cb = ab.j === Ua ? [bb[bb.length - 1], -1] : (ab.i === Ua ? [bb[0], 1] : null); if (!cb) return; var db = cb[0], eb = ab.ax, fb = ab.vy, gb = [eb[1] * fb[2] - eb[2] * fb[1], eb[2] * fb[0] - eb[0] * fb[2], eb[0] * fb[1] - eb[1] * fb[0]]; for (var hb = 0; hb < 3; hb++) $a[hb] += cb[1] * (db.N * eb[hb] + db.Vy * fb[hb] + db.Vz * gb[hb]); });
sa.cubo.Hres = Math.max(sa.cubo.Hres, h($a[0], $a[2])); sa.cubo.Vres = Math.max(sa.cubo.Vres, Math.abs($a[1]));
N.membros.forEach(function (ab) { if (ab.g !== "E") return; var bb = d.vigaEspigao(Sa, Wa, ab, O), cb = 0, db = bb.M; bb = { M: Math.max(bb.M, Ja.M_elu), Ra: Math.max(bb.Ra, Ja.Ra_elu), Rc: Math.max(bb.Rc, Ja.Rc_elu) }; Sa.barras.forEach(function (fb) { if (fb.m === ab.id && Wa.barras[fb.id]) Wa.barras[fb.id].estacoes.forEach(function (gb) { cb = Math.max(cb, Math.abs(gb.Mz)); }); });
_a[ab.id] = { k: cb > 1e-9 && bb.M > cb ? bb.M / cb : 1, M: bb.M, Mmod: cb, Ra: bb.Ra, Rc: bb.Rc }; var eb = sa.espigaoViga || (sa.espigaoViga = { M: 0, Mmodelo: 0, Mviga_modelo: 0, rigida: Ja, k: 1, Ra: 0, Rc: 0, comb: null }); eb.Mviga_modelo = Math.max(eb.Mviga_modelo, db); if (bb.M > eb.M) { eb.M = bb.M; eb.Mmodelo = cb; eb.comb = Va.id; } eb.k = Math.max(eb.k, _a[ab.id].k); eb.Ra = Math.max(eb.Ra, bb.Ra); eb.Rc = Math.max(eb.Rc, bb.Rc); });
Sa.barras.forEach(function (ab) {
var bb = Wa.barras[ab.id] && Wa.barras[ab.id].estacoes; if (!bb) return; var cb = ab.grupo;
if (Aa[cb]) { var db = sa.esf[cb] || (sa.esf[cb] = { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }); bb.forEach(function (kb) { var lb = Math.max(0, kb.N), mb = Math.max(0, -kb.N), nb = h(kb.Vy, kb.Vz); db.Nt = Math.max(db.Nt, lb); db.Nc = Math.max(db.Nc, mb); db.V = Math.max(db.V, nb); db.NtEq = Math.max(db.NtEq, lb * Za); db.NcEq = Math.max(db.NcEq, mb * Za); db.VEq = Math.max(db.VEq, nb * Za); }); }
if (cb === "E") {
var eb = ab.mem.tip ? Ga(Sa, [ab.mem.canto[0], ab.mem.canto[1], P.Hp]) : null, fb = _a[ab.mem.id], gb = 1 / Math.sqrt(1 + P.incl * P.incl * Math.pow(Math.cos(P.beta), 2));
if (ab.j === Ua) { y(sa.espigao.apice, x(ab, bb[bb.length - 1]), Za); }
if (eb && ab.i === eb) { y(sa.espigao.heel, x(ab, bb[0]), Za); }
if (fb && ab.j === Ua) { var hb = sa.espigao.apice; hb.S = Math.max(hb.S, fb.Ra * gb); hb.SEq = Math.max(hb.SEq, fb.Ra * gb * Za); hb.V = Math.max(hb.V, fb.Ra); hb.VEq = Math.max(hb.VEq, fb.Ra * Za); }
if (fb && eb && ab.i === eb) { var ib = sa.espigao.heel; ib.S = Math.max(ib.S, fb.Rc * gb); ib.SEq = Math.max(ib.SEq, fb.Rc * gb * Za); ib.V = Math.max(ib.V, fb.Rc); ib.VEq = Math.max(ib.VEq, fb.Rc * Za); }
}
if (cb === "CB") { var jb = Ga(Sa, ab.mem.pe); if (ab.j === Ua) y(sa.caibro.apice, x(ab, bb[bb.length - 1]), Za); if (ab.i === jb) y(sa.caibro.pe, x(ab, bb[0]), Za); if (ab.j === jb) y(sa.caibro.pe, x(ab, bb[bb.length - 1]), Za); }
if (cb === "PC") bb.forEach(function (kb) { var lb = sa.pilarCentral; lb.N = Math.max(lb.N, Math.max(0, -kb.N)); lb.Nt = Math.max(lb.Nt || 0, Math.max(0, kb.N)); lb.NtEq = Math.max(lb.NtEq || 0, Math.max(0, kb.N) * Za); lb.NEq = Math.max(lb.NEq, Math.max(0, -kb.N) * Za); lb.S = Math.max(lb.S, h(kb.Vy, kb.Vz)); lb.SEq = Math.max(lb.SEq, h(kb.Vy, kb.Vz) * Za); });
if (cb === "FR") bb.forEach(function (kb) { if (kb.N > sa.cinta.N) { sa.cinta.N = kb.N; sa.cinta.NEq = kb.N * Za; } });
if (cb === "FR") [[ab.i, bb[0], ab.mem.p0], [ab.j, bb[bb.length - 1], ab.mem.p1]].forEach(function (kb) {
var lb = za[kb[0]]; if (!lb || Math.abs(lb.x + O.origem.x - kb[2][0]) > 1e-3 || Math.abs(lb.z + O.origem.y - kb[2][1]) > 1e-3 || Math.abs(lb.y - kb[2][2]) > 1e-3) return;
var mb = x(ab, kb[1]), nb = Math.max(0, kb[1].N), ob = sa.cinta.fim; ob.N = Math.max(ob.N, nb); ob.NEq = Math.max(ob.NEq, nb * Za); ob.S = Math.max(ob.S, mb.S); ob.SEq = Math.max(ob.SEq, mb.S * Za); });
bb.forEach(function (kb) {
var lb = null, mb = F[cb];
if (cb === "P") { var nb = ya(ab); lb = K.barra2022(K.deAnalise(kb, { b: mb.b, h: mb.h, L0y: nb[0] * nb[2], L0z: nb[1] * nb[2], L1: 0.01, classe: R, perfil: Ya })); }
else if (cb === "T" || cb === "FR") { var ob = Ca[ab.mem.id]; lb = K.barra2022(K.deAnalise(kb, { b: mb.b, h: mb.h, L0y: ob, L0z: ob, L1: K.L1PorBorda(kb.Mz, { cima: 0.5, baixo: Ba || Math.min(ob, 2) }), classe: R, perfil: Ya })); }
else if (cb === "E") { var pb = Da[ab.mem.id], qb = Ca[ab.mem.id], rb = _a[ab.mem.id] ? _a[ab.mem.id].k : 1, sb = rb > 1 ? g({}, kb, { Mz: kb.Mz * rb }) : kb; lb = K.barra2022(K.deAnalise(sb, { b: mb.b, h: mb.h, L0y: pb, L0z: pb, L1: K.L1PorBorda(sb.Mz, { cima: qb, baixo: pb }), classe: R, perfil: Ya })); }
else if (cb === "CB") { var tb = Ea[ab.mem.id]; lb = K.barra2022(K.deAnalise(kb, { b: mb.b, h: mb.h, L0y: tb, L0z: tb, L1: K.L1PorBorda(kb.Mz, { cima: Ca[ab.mem.id], baixo: tb }), classe: R, perfil: Ya })); }
else if (cb === "PC") { lb = K.barra2022(K.deAnalise(kb, { b: mb.b, h: mb.h, L0y: Fa, L0z: Fa, L1: 0.01, classe: R, perfil: Ya })); }
else if (cb === "DX" || cb === "DP") { lb = K.barra2022(K.deAnalise(kb, { b: mb.b, h: mb.h, L0y: ab.L, L0z: ab.L, L1: 0.01, classe: R, perfil: Ya })); }
if (lb) { va(cb, lb.eta, ab.id + "@" + kb.x.toFixed(2), Va.id + " " + Xa, lb.governa); ua(cb, lb);
if (cb === "E" && lb.lambda) { var ub = sa.compressaoE || null, vb = Math.max(lb.lambda[0] || 0, lb.lambda[1] || 0); if (!ub || vb > ub.lambdaMax) sa.compressaoE = { barra: ab.id, L0y: Da[ab.mem.id], L0z: Da[ab.mem.id], lambda: lb.lambda.slice(), lambdaMax: vb, limite: 140, eta: lb.eta }; } }
});
});
Sa.apoios.forEach(function (ab) {
var bb = Wa.reacoes[ab.no]; if (!bb) return;
var cb = sa.reacoes[ab.no] || (sa.reacoes[ab.no] = { Nmax: -1e9, Nmin: 1e9, Hmax: 0, Mmax: 0, NminEq: 1e9, HmaxEq: 0, grupo: ab.grupo, mem: ab.mem });
cb.Nmax = Math.max(cb.Nmax, bb[1]); cb.Nmin = Math.min(cb.Nmin, bb[1]); cb.Hmax = Math.max(cb.Hmax, h(bb[0], bb[2])); cb.Mmax = Math.max(cb.Mmax, h(bb[3], bb[5])); cb.NminEq = Math.min(cb.NminEq, bb[1] * (bb[1] < 0 ? Za : 1)); cb.HmaxEq = Math.max(cb.HmaxEq, h(bb[0], bb[2]) * Za);
});
});
});
ta = "env";
sa.torcaoFR = v(F, sa.espigao, sa.cinta, K.perfilEResist(R, Q("curta")).f.fvd, P.beta); sa.detalheSela = O.detalheSela;
if (O.detalheSela === "torcao" && !sa.torcaoFR.ok) sa.esbeltez.FR = { esbelto: true, eixo: "b", lambdaMax: 0, torcao: true };
(function () {
var Ra = J.classe2022(R), Sa = Q("longa").kmod, Ta = 0, Ua = G.ML; function Va(Wa) { var Xa = Ua.alfaN(Wa); return Math.min(Ra.fc90k * Sa / 1.4 * Xa, 0.25 * Ra.fc0k * Sa / 1.4 * Xa); }
Object.keys(sa.reacoes).forEach(function (Wa) { if (sa.reacoes[Wa].grupo === "P") Ta = Math.max(Ta, sa.reacoes[Wa].Nmax); });
sa.apoioEta = { FR: Ta > 0 ? 1.03 * Ta / (F.FR.b * F.P.b) / 1000 / Va(F.P.b * 100) : 0 };
if (sa.apoioEta.FR > 1 + 1e-9) sa.esbeltez.FR = { esbelto: true, eixo: "b", lambdaMax: 0, apoio: true };
})();
var Ka = Q("permanente").phi, La = I.PSI["Q-cobertura"].psi2, Ma = I.PSI.W.psi1;
var Na = [{ id: "g", fatores: { G1: 1, G2: 1 } }, { id: "q", fatores: { Q: 1 } }].concat(Z.filter(function (Ra) { return Ra.tipo === "W"; }).map(function (Ra) { var Sa = {}; Sa[Ra.id] = 1; return { id: "w" + Ra.id, fatores: Sa }; }));
var Oa = {}, Pa = {}, Qa = 0;
Ia.forEach(function (Ra) {
var Sa = Ra.M, Ta = H.analisar({ nos: Sa.nos, barras: Sa.barras, apoios: Sa.apoios, casos: Z.map(function (_a) { return { id: _a.id, cargas: _a.cargas }; }) }, { combinacoes: Na, estacoes: 3, comPCG: true }); d.modeloSemFalha(Ta.avisos);
var Ua = {}; Sa.nos.forEach(function (_a) { Ua[_a.id] = _a; });
var Va = function (_a, $a) { return Ta.combinacoes[_a].desloc[$a] || [0, 0, 0]; };
function Wa(_a) { var $a = Va("g", _a), ab = Va("q", _a); return [0, 1, 2].map(function (bb) { return $a[bb] * (1 + Ka) + ab[bb] * (1 + La * Ka); }); }
function Xa(_a, $a, ab, bb, cb) { var db = ab / bb; if (!Oa[_a] || db > Oa[_a].eta) Oa[_a] = g({ mm: Math.round(ab * 1e5) / 100, limite_mm: Math.round(bb * 1e5) / 100, eta: db, grupo: $a }, cb || {}); Pa[$a] = Math.max(Pa[$a] || 0, db); }
var Ya = {}; Sa.barras.forEach(function (_a) { (Ya[_a.m] = Ya[_a.m] || []).push(_a); });
function Za(_a) { var $a = [], ab = {}; _a.forEach(function (bb) { [bb.i, bb.j].forEach(function (cb) { if (!ab[cb]) { ab[cb] = 1; $a.push(cb); } }); }); return $a; }
N.membros.forEach(function (_a) {
if (["T", "FR", "E", "CB"].indexOf(_a.g) < 0) return; var $a = Ya[_a.id] || []; if (!$a.length) return; var ab = Za($a), bb = l(_a.p0, _a.p1);
var cb = function (tb) { return ((tb[0] - _a.p0[0]) * (_a.p1[0] - _a.p0[0]) + (tb[1] - _a.p0[1]) * (_a.p1[1] - _a.p0[1]) + (tb[2] - _a.p0[2]) * (_a.p1[2] - _a.p0[2])) / (bb * bb); };
var db = function (tb) { var ub = Ua[tb]; return cb([ub.x + O.origem.x, ub.z + O.origem.y, ub.y]); };
var eb = _a.g === "E" ? [_a.tip ? [_a.canto[0], _a.canto[1], P.Hp] : _a.p0, _a.p1] : (_a.g === "CB" ? [_a.pe, _a.p1] : [_a.p0].concat(_a.nos || []).concat([_a.p1]));
var fb = eb.map(cb).sort(function (tb, ub) { return tb - ub; }); if (_a.g === "T" || _a.g === "FR") fb = [0].concat(fb.filter(function (tb) { return tb > 1e-6 && tb < 1 - 1e-6; })).concat([1]);
var gb = ab.map(function (tb) { return { n: tb, t: db(tb) }; }).sort(function (tb, ub) { return tb.t - ub.t; }), hb; function ib(tb) { var ub = null; gb.forEach(function (vb) { if (Math.abs(vb.t - tb) < 1e-4) ub = vb; }); return ub; }
for (hb = 0; hb + 1 < fb.length; hb++) {
var jb = ib(fb[hb]), kb = ib(fb[hb + 1]); if (!jb || !kb) continue; var lb = Wa(jb.n), mb = Wa(kb.n), nb = (fb[hb + 1] - fb[hb]) * bb;
gb.forEach(function (tb) { if (tb.t <= fb[hb] + 1e-4 || tb.t >= fb[hb + 1] - 1e-4) return; var ub = (tb.t - fb[hb]) / (fb[hb + 1] - fb[hb]), vb = Wa(tb.n), wb = [0, 1, 2].map(function (xb) { return vb[xb] - (lb[xb] + (mb[xb] - lb[xb]) * ub); }); Xa("vao" + _a.g, _a.g, Math.sqrt(wb[0] * wb[0] + wb[1] * wb[1] + wb[2] * wb[2]), nb / M.limVao, { onde: _a.id }); });
}
if ((_a.g === "E" && _a.tip) || _a.g === "CB") { var ob = fb[0], pb = ib(0), qb = ib(ob); if (pb && qb) { var rb = Wa(pb.n), sb = Wa(qb.n); Xa("balanco" + _a.g, _a.g, Math.sqrt(Math.pow(rb[0] - sb[0], 2) + Math.pow(rb[1] - sb[1], 2) + Math.pow(rb[2] - sb[2], 2)), ob * bb / M.limBalanco); } }
});
Sa.barras.forEach(function (_a) { if (_a.grupo !== "P") return; var $a = _a.j, ab = Math.abs(_a.mem.p1[2] - _a.mem.p0[2]); Z.filter(function (bb) { return bb.tipo === "W"; }).forEach(function (bb) { var cb = Va("w" + bb.id, $a); Qa = Math.max(Qa, Ma * h(cb[0], cb[2]) / (ab / 300)); }); });
});
Pa.P = Math.max(Pa.P || 0, Qa); Oa.topoPilarVentoFreq_H300 = { eta: Qa, grupo: "P" };
sa.flechasMm = Oa; sa.flechas = Pa; sa.phi = Ka; sa.QCOB = V; sa.G2 = W; sa.vento = { v0: Y.v0, q: Y.q, vk: Y.vk, cpiMax: Math.max.apply(null, Y.casos.map(function (Ra) { return Ra.cpi; })) }; sa.casosVento = Z.filter(function (Ra) { return Ra.tipo === "W"; }).map(function (Ra) { return Ra.id; });
sa.secoes = k(F); sa.modelo = X; sa.slipT = ia; sa.slipC = pa; sa.slip = fa; Object.defineProperty(sa, "modeloB", { value: ja, enumerable: false }); if (la) Object.defineProperty(sa, "modeloC", { value: la, enumerable: false });
sa.geometria = { info: { n: P.n, nH: P.nH, dz: P.dz, lp: P.lp }, tipologia: "T4" };
sa.excepcionais = ca.filter(function (Ra) { return /^EXC_/.test(Ra.id); }).map(function (Ra) { return Ra.id; });
Object.defineProperty(sa, "_casos", { value: Z, enumerable: false }); Object.defineProperty(sa, "_analise", { value: ea, enumerable: false }); Object.defineProperty(sa, "_elu", { value: ca, enumerable: false });
sa.cargasTotais = $; sa.tipologia = "T4"; sa.ventoGeometria = Y.geometria; sa.avisosAnalise = ea.avisos; sa.modelos = U ? "a (estribo rígido, com pilar central), b (estribo da terça com deslizamento), d (cinta com deslizamento), c (SEM o pilar central)" : "a (estribo rígido), b (estribo da terça com deslizamento), d (cinta com deslizamento)";
sa.avisos.push("T4: não modelados (declarado): torção por excentricidade do vento (6.6), vento em outros azimutes além dos listados, caibros secundários e ripas; travamento inferior das terças adotado " + (Ba ? Ba + " m" : "= vão (a favor)") + "; espigão com L0 fora do plano = comprimento total do canto ao cubo (sem crédito das terças). K_br,1 (6.6.2) NÃO se aplica: a T4 não tem banzo de tesoura; o espigão é calculado sem travamento lateral.");
sa.avisos.push("T4: espigão, cubo do ápice e ligações dimensionados pela ENVOLVENTE de " + (U ? "4" : "3") + " modelos — " + sa.modelos + " (NBR 7190-1:2022, 7.1.12; Ku = 2/3·Kser): η do espigão " + ["a", "b", "d", "c"].filter(function (Ra) { return sa.porModelo[Ra].E; }).map(function (Ra) { return "(" + Ra + ") " + sa.porModelo[Ra].E.eta.toFixed(3); }).join(" × ") + ".");
sa.avisos.push("T4: momento de projeto do espigão = MAIOR entre a envolvente dos modelos, a viga bi-apoiada canto–ápice com as forças VERTICAIS reais das terças e a viga RÍGIDA com w·Lc (ELU " + Ja.M_elu.toFixed(2) + " kN·m; Mz da viga " + (sa.espigaoViga ? sa.espigaoViga.M.toFixed(2) : "-") + " kN·m na combinação " + (sa.espigaoViga ? sa.espigaoViga.comb : "-") + "; do modelo " + (sa.espigaoViga ? sa.espigaoViga.Mmodelo.toFixed(2) : "-") + " kN·m). EXIGÊNCIA DE PROJETO: terças contínuas sobre o caibro, ou emenda rígida; emenda articulada sobre o caibro não é permitida sem novo cálculo.");
return sa;
}
function B(E, F, G) {
G = G || {}; var H = k(F), I = [], J, K, L, M, N, O;
if (!H.DX) H.DX = { b: 0.08, h: 0.12 }; if (!E.params.vedacaoRigida && !H.DP) H.DP = { b: 0.12, h: 0.12 };
for (J = 0; J < (G.maxIter || 30); J++) {
try { K = A(E, H); } catch (Q) {
if (!/instável|mecanismo/.test(String(Q.message)) || J >= 12) throw Q;
var P = false; Object.keys(H).forEach(function (R) { if (d.crescer(E._pad4 || o(E), H, R)) P = true; }); if (!P) throw Q; I.push({ it: J, sec: k(H), instavel: String(Q.message).slice(0, 120) }); continue;
}
O = E._pad4; L = d.pior(K, H); I.push({ it: J, sec: k(H), pior: L }); if (G.aoIterar) G.aoIterar(J, H, L);
M = Object.keys(L).filter(function (Q) { return L[Q] > 1 && H[Q]; });
if (!M.length) return { secoes: H, resultado: K, historico: I, semSolucao: false, pior: L };
N = false; M.sort(function (Q, R) { return L[R] - L[Q]; }).forEach(function (Q) { if (d.crescer(O, H, Q, K)) N = true; });
if (!N) return { secoes: H, resultado: K, historico: I, semSolucao: true, pior: L };
}
return { secoes: H, resultado: K, historico: I, semSolucao: true, pior: L, motivo: "limite de iterações" };
}
function C(E, F, G) {
var H = E._pad3; E._pad3 = E._pad4; try { return d.base(E, F, G); } finally { E._pad3 = H; }
}
var D = { vigaRigida: t, slipCinta: s, padrao: o, montar: r, casos: u, vento: p, rodar: A, dimensionar: B, base: C, kTopo: w, torcaoFR: v, variantesVento: q, vetorExtremo: x, T4_LIM: m };
if (typeof module !== "undefined" && module.exports) module.exports = D;
else a.MadT4Calc = D;
})(typeof window !== "undefined" ? window : this);
