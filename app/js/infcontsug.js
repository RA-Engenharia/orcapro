/*RA:95e625ef9df86e28aed67b15d298e5dd:8384f5822875dcc6e591a26fed2498ac*/
(function (a) {
"use strict";
function b(y, z) { if (a[y]) return a[y]; if (typeof require === "function") { try { return require(z); } catch (A) {} } return null; }
function c() { return b("InfContEstab", "./infcontestab.js"); }
function d() { return b("InfContMuro", "./infcontmuro.js"); }
function e() { return b("InfCont", "./infcont.js"); }
function f(y) { return Array.isArray(y) ? y : []; }
function g(y) { return typeof y === "number" && isFinite(y); }
function h(y) { return Math.round(y * 1e3) / 1e3; }
var i = { passoN: 0.25, nMax: 12, largurasBanqueta: [2, 3, 4, 5, 6, 8], tcGravidade: 0.4, razoesBase: [0.30, 0.35, 0.40, 0.45, 0.50, 0.55, 0.60, 0.70, 0.80, 0.90, 1.0], alturaGabiao: 1.0, passoDegrau: 0.5, topoGabiao: [1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0] };
var j = { fatias: 24, nRaios: 18, malha: { nx: 16, ny: 12 } };
function k(y) {
var z = c(), A = z.perfilDe(y), B = A.n, C, D = [], E = 0, F = -1;
for (C = 0; C + 1 < B; C++) { var G = A.X[C + 1] - A.X[C]; D.push(G > 1e-6 ? (A.Y[C + 1] - A.Y[C]) / G : 0); if (Math.abs(D[C]) > E) { E = Math.abs(D[C]); F = C; } }
if (F < 0 || E < 1e-6) return null;
var H = D[F] > 0 ? 1 : -1, I = F, J = F;
while (I - 1 >= 0 && D[I - 1] * H > 0 && Math.abs(D[I - 1]) >= 0.5 * E) I--;
while (J + 1 < D.length && D[J + 1] * H > 0 && Math.abs(D[J + 1]) >= 0.5 * E) J++;
var K = [A.X[I], A.Y[I]], L = [A.X[J + 1], A.Y[J + 1]], M = K[1] > L[1] ? K : L, N = K[1] > L[1] ? L : K, O = M[1] - N[1];
return { crista: M, pe: N, H: O, n: Math.abs(M[0] - N[0]) / O, hdir: M[0] > N[0] ? 1 : -1, P: A, ini: I, fim: J + 1 };
}
function l(y, z, A) { var B = [], C; for (C = 0; C < y.n; C++) if ((y.X[C] - z) * A <= 1e-9) B.push([y.X[C], y.Y[C]]); return B; }
function m(y, z, A, B, C) {
var D = c(), E, F = [], G = function (R, S) { return A + (R - z) * B / C - S; };
for (E = 0; E < y.n; E++) if ((y.X[E] - z) * B > 1e-9) F.push(E);
if (B < 0) F.reverse();
var H = z, I = A, J = G(z, D.yEm(y, z, true)), K;
for (K = 0; K < F.length; K++) {
var L = y.X[F[K]], M = y.Y[F[K]], N = G(L, M);
if (N >= 0 && J < 0) { var O = (0 - J) / (N - J), P = H + (L - H) * O, Q = I + (M - I) * O; return [P, A + (P - z) * B / C]; }
if (N >= 0 && J >= 0 && K === 0) return [L, M];
J = N; H = L; I = M;
}
return null;
}
function n(y, z, A) { var B = [], C; for (C = 0; C < y.n; C++) if ((y.X[C] - z) * A > 1e-9) B.push([y.X[C], y.Y[C]]); return B; }
function o(y) { var z = []; y.sort(function (A, B) { return A[0] - B[0]; }); y.forEach(function (A, B) { if (!B || A[0] - z[z.length - 2] > 1e-6 || Math.abs(A[1] - z[z.length - 1]) > 1e-6) z.push(h(A[0]), h(A[1])); }); return z; }
function p(y, z) {
var A = y.P, B = l(A, y.pe[0], y.hdir), C = m(A, y.pe[0], y.pe[1], y.hdir, z); if (!C) return null;
return o(B.concat([C]).concat(n(A, C[0], y.hdir)));
}
function q(y, z, A) {
var B = y.P, C = c(), D = y.pe[1] + y.H / 2, E, F = null, G = y.hdir;
var H = []; for (E = 0; E < B.n; E++) if ((B.X[E] - y.pe[0]) * G >= -1e-9) H.push(E); if (G < 0) H.reverse();
for (E = 0; E + 1 < H.length; E++) { var I = H[E], J = H[E + 1]; if (B.Y[I] <= D + 1e-9 && B.Y[J] >= D - 1e-9 && B.Y[J] > B.Y[I]) { var K = (D - B.Y[I]) / (B.Y[J] - B.Y[I]); F = [B.X[I] + (B.X[J] - B.X[I]) * K, D]; break; } }
if (!F) return null;
var L = [F[0] + G * z, D], M = m(B, L[0], L[1], G, A); if (!M) return null;
var N = l(B, F[0], G).filter(function (O) { return !((O[0] - y.pe[0]) * G > 1e-9 && O[1] > D + 1e-9); });
return o(N.concat([F, L, M]).concat(n(B, M[0], G)));
}
function r(y) {
var z = y.P, A = y.hdir, B = y.crista[0], C = y.crista[1], D = y.pe[1], E, F = [];
for (E = 0; E < z.n; E++) if ((z.X[E] - B) * A >= -1e-9) F.push([z.X[E], z.Y[E]]);
F.push([B, C], [B - A * 0.002, D], [A > 0 ? z.xmin : z.xmax, D]);
return o(F);
}
function s(y, z, A) {
var B = A || 1, C = [], D = [], E = 0, F, G = [["corte", "corteM3", "corte"], ["aterro", "aterroM3", "aterro"], ["concreto", "concretoM3", "concreto"], ["gabiao", "gabiaoM3", "gabiao"]];
G.forEach(function (H) { var I = (y[H[1]] || 0) * B; if (I <= 1e-9) return; var J = z && g(z[H[0]]) ? z[H[0]] : null; if (J == null) { D.push(H[0]); C.push({ item: H[0], quantidade: h(I), preco: null, custo: null }); } else { C.push({ item: H[0], quantidade: h(I), preco: J, custo: h(I * J) }); E += I * J; } });
return { total: D.length ? null : h(E), itens: C, pendentes: D, porMetro: !A, nota: D.length ? "pendente: informe o preço unitário de " + D.join(", ") + " (ou vincule o código SINAPI no orçamento)" : (A ? "total do trecho de " + A + " m" : "por metro de seção") };
}
function t(y, z) {
var A = z || 1, B = [];
[["Escavação / corte do terreno", "m³", y.corteM3], ["Aterro / reaterro", "m³", y.aterroM3], ["Concreto ciclópico do muro", "m³", y.concretoM3], ["Muro de gabião", "m³", y.gabiaoM3], ["Fôrma do muro", "m²", y.formaM2]].forEach(function (C) { if (C[2] > 1e-9) B.push({ item: C[0], unidade: C[1], quantidade: h(C[2] * A), codigoSinapi: "", status: "pendente" }); });
return B;
}
function u(y, z, A) {
var B = e(), C = B.analisar(Object.assign({}, y, { perfilProj: z }), A ? { busca: j } : {}); return C;
}
function v(y, z) {
var A = e(), B = d(), C = {}, D; for (D in i) C[D] = i[D]; if (z && z.pre) for (D in z.pre) C[D] = z.pre[D];
var E = y.premissas || {}, F = g(E.fsTalude) ? E.fsTalude : null, G = A.analisar(y);
if (!G.M || G.M.pendencias.length) return { ok: false, pendencias: G.M ? G.M.pendencias.slice() : ["pendente: modelo"], avisos: [], opcoes: [] };
if (F == null) return { ok: false, pendencias: ["pendente: FS mínimo do talude (premissa do projetista; a NBR 11682 não está na biblioteca): sem ele não há como dizer que o FS está abaixo."], avisos: [], opcoes: [] };
if (!G.ok) return { ok: false, pendencias: G.pendencias, avisos: [], opcoes: [] };
var H = { ok: true, pendencias: [], avisos: [], opcoes: [], base: { FS: G.FS, fsMin: F, metodo: G.metodo, status: G.status, bishop: G.bishop.FS, fellenius: G.fellenius.FS } };
var I = k(A.perfilAnalise(y)); if (!I) { H.pendencias.push("O perfil não tem um talude identificável."); H.ok = false; return H; }
H.talude = { crista: I.crista, pe: I.pe, H: h(I.H), n: h(I.n), hdir: I.hdir };
if (G.status === "atende") { H.avisos.push("O FS (" + h(G.FS) + ") já atende o mínimo informado (" + F + "): não há o que sugerir."); return H; }
var J = y.comprimento || null, K = A.perfilAnalise(y), L = y.metodo || "bishop";
function M(ja) { var ka = A.areasEntre(K, ja); return { corteM3: ka.corte, aterroM3: ka.aterro, concretoM3: 0, gabiaoM3: 0, formaM2: 0 }; }
function N(ja, ka, la) { var ma = { id: ja, titulo: ka, avisos: [], tentativas: [] }, na; for (na in la) ma[na] = la[na]; return ma; }
var O = N("abatimento", "Abatimento do talude (1V:nH mais suave, com o pé mantido)", { parametros: {} }), P = Math.max(I.n, 0.5), Q = null;
for (var R = 0; R < 80 && P < C.nMax; R++) {
P += C.passoN; var S = p(I, P); if (!S) { O.tentativas.push({ param: "1V:" + h(P) + "H", FS: null, nota: "a reta não encontra o terreno" }); continue; }
var T = u(y, S, true); if (T.ok && T.FS >= F) { T = u(y, S, false); }
O.tentativas.push({ param: "1V:" + h(P) + "H", FS: T.ok ? T.FS : null }); if (T.ok && T.FS >= F) { Q = { n: P, perfil: S }; break; }
}
if (Q) { var U = u(y, Q.perfil, false); O.perfil = Q.perfil; O.FS = U.FS; O.atende = U.FS >= F; O.parametros = { inclinacao: "1V:" + h(Q.n) + "H", n: h(Q.n) }; O.quantitativos = M(Q.perfil); O.resultado = { bishop: U.bishop.FS, fellenius: U.fellenius.FS }; }
else { O.atende = false; O.FS = null; O.avisos.push("Nenhuma inclinação até 1V:" + C.nMax + "H atende o FS mínimo (" + F + ")."); O.quantitativos = { corteM3: 0, aterroM3: 0, concretoM3: 0, gabiaoM3: 0, formaM2: 0 }; }
H.opcoes.push(O);
var V = N("banqueta", "Banqueta na meia altura (talude acima e abaixo com a inclinação atual)", { parametros: {} }), W = null, X = Math.max(I.n, 0.5);
C.largurasBanqueta.forEach(function (ja) { if (W) return; var ka = q(I, ja, X); if (!ka) { V.tentativas.push({ param: "banqueta " + ja + " m", FS: null, nota: "não monta" }); return; } var la = u(y, ka, true); if (la.ok && la.FS >= F) la = u(y, ka, false); V.tentativas.push({ param: "banqueta " + ja + " m", FS: la.ok ? la.FS : null }); if (la.ok && la.FS >= F) W = { w: ja, perfil: ka }; });
if (W) { var Y = u(y, W.perfil, false); V.perfil = W.perfil; V.FS = Y.FS; V.atende = Y.FS >= F; V.parametros = { largura: W.w, cota: h(I.pe[1] + I.H / 2) }; V.quantitativos = M(W.perfil); V.resultado = { bishop: Y.bishop.FS, fellenius: Y.fellenius.FS }; }
else { V.atende = false; V.FS = null; V.avisos.push("Nenhuma largura de banqueta tentada (" + C.largurasBanqueta.join(", ") + " m) atende o FS mínimo."); V.quantitativos = { corteM3: 0, aterroM3: 0, concretoM3: 0, gabiaoM3: 0, formaM2: 0 }; }
H.opcoes.push(V);
var Z = I.H, _ = I.hdir, $ = I.crista[0], aa = I.pe[1], ba = 0.5 * Z * Math.abs(I.crista[0] - I.pe[0]);
var ca = { cotaBase: aa, camadas: y.camadas, beta: 0, q: y.sobrecarga && y.sobrecarga[0] ? y.sobrecarga[0].q : 0, nivelAgua: y.agua && y.agua.modo === "piezo" ? da(y, $) : null, X0: 0, fundoGlobal: y.fundo };
function da(ja, ka) { var la = c(), ma = la.perfilDe(ja.agua.pts); return ma.n ? la.yEm(ma, ka, true) : null; }
function ea(ja, ka) { return !!(ka.ok && ka.tombamento.ok === true && ka.deslizamento.ok === true && ka.base.ok === true); }
function fa(ja) { return !!(ja.ok && (ja.tombamento.ok == null || ja.deslizamento.ok == null || ja.base.ok == null)); }
function ga(ja, ka, la, ma) {
var na = N(ja, ka, { parametros: {} }), oa = null, pa, qa = false;
if (Z > 5 + 1e-9) na.avisos.push("Altura do talude (" + h(Z) + " m) acima de cerca de 5 m: a literatura indica muro de gravidade/gabião para desníveis pequenos ou médios, inferiores a cerca de 5 m (Gerscovich, Danziger & Saramago, 2016, cap. 6).");
for (pa = 0; pa < ma.length && !oa; pa++) {
var ra = la(ma[pa]), sa = { tipo: ra.tipo, xPe: 0, sentido: 1, cotaBase: aa, H: ra.H, B: ra.B, tc: ra.tc, ar: 0, degraus: ra.degraus, alinhar: ra.alinhar, D: 0, beta: 0, q: ca.q };
var ta = A.muroEfetivo({ muro: sa, premissas: E }), ua = B.verificar(ta, ca);
if (!ua.ok) { na.avisos = na.avisos.concat(ua.pendencias.slice(0, 2)); na.tentativas.push({ param: ra.rotulo, FS: null, nota: "pendente" }); break; }
var va = { param: ra.rotulo, tomb: ua.tombamento.FS, desl: ua.deslizamento.FS, sigPe: ua.base.sigMax };
var wa = B.global(ta, ca, { metodo: "bishop" }); va.global = wa.ok ? wa.FS : null; var xa = g(E.fsGlobal) ? E.fsGlobal : F; va.FS = va.global;
if (fa(ua)) qa = true;
var ya = ea(ta, ua) && wa.ok && wa.FS >= xa; na.tentativas.push(va);
if (ya) oa = { mm: ra, me: sa, v: ua, gl: wa };
}
if (!oa) { na.atende = false; na.FS = null; na.pendente = qa; na.avisos.push(qa ? "PENDENTE: faltam critérios do muro (FS mínimo ao tombamento, FS mínimo ao deslizamento e/ou tensão admissível do solo): sem eles a opção não pode ser dada como atendida." : "Nenhuma geometria tentada passa todas as verificações do muro."); na.quantitativos = { corteM3: 0, aterroM3: 0, concretoM3: 0, gabiaoM3: 0, formaM2: 0 }; return na; }
var za = B.geometria(A.muroEfetivo({ muro: oa.me, premissas: E }), 0);
na.muro = Object.assign({}, oa.me, { xPe: Math.round(($ - _ * oa.mm.B) * 1000) / 1000, sentido: _, cotaBase: aa }); na.perfil = r(I); na.FS = oa.gl.FS; na.atende = true; na.parametros = { B: h(oa.mm.B), H: h(Z), rotulo: oa.mm.rotulo };
na.resultado = { tombamento: oa.v.tombamento.FS, deslizamento: oa.v.deslizamento.FS, sigPe: oa.v.base.sigMax, global: oa.gl.FS };
na.quantitativos = { corteM3: ba, aterroM3: 0, concretoM3: ja === "muro-gravidade" ? za.area : 0, gabiaoM3: ja === "muro-gabiao" ? za.area : 0, formaM2: ja === "muro-gravidade" ? za.forma : 0 };
na.verificacoes = oa.v; return na;
}
H.opcoes.push(ga("muro-gravidade", "Muro de gravidade em concreto ciclópico no pé (retém a altura toda)", function (ja) { return { tipo: "gravidade", H: Z, B: ja * Z, tc: Math.min(C.tcGravidade, ja * Z), rotulo: "B = " + h(ja * Z) + " m (" + h(ja) + "·H)" }; }, C.razoesBase));
H.opcoes.push(ga("muro-gabiao", "Muro de gabião no pé (camadas de " + C.alturaGabiao + " m, face em degraus)", function (ja) {
var ka = Math.max(1, Math.ceil(Z / C.alturaGabiao - 1e-9)), la = [], ma; for (ma = 0; ma < ka; ma++) { var na = ma === ka - 1 ? Z - C.alturaGabiao * (ka - 1) : C.alturaGabiao; la.push({ w: ja + (ka - 1 - ma) * C.passoDegrau, h: na }); }
return { tipo: "gabiao", H: Z, B: la[0].w, degraus: la, alinhar: "tardoz", rotulo: "topo " + h(ja) + " m, base " + h(la[0].w) + " m" };
}, C.topoGabiao));
var ha = [];
H.opcoes.forEach(function (ja) {
var ka = ja.quantitativos; ja.custo = s(ka, y.precos, J); ja.linhas = t(ka, J);
ja.volume = (ka.corteM3 || 0) + (ka.aterroM3 || 0) + (ka.concretoM3 || 0) + (ka.gabiaoM3 || 0); if (ja.atende) ha.push(ja);
});
var ia = ha.length && ha.every(function (ja) { return ja.custo.total != null; });
ha.sort(function (ja, ka) { return ia ? ja.custo.total - ka.custo.total : ja.volume - ka.volume; });
H.ordem = ia ? "custo" : "volume"; H.sugerida = ha.length ? ha[0].id : null;
if (!ha.length) H.avisos.push("Nenhuma das quatro opções atende com os dados atuais: revise as premissas, a geometria ou a investigação do solo.");
if (!ia) H.avisos.push("Sem preços unitários informados para todos os itens: a ordem das opções é pelo volume total movimentado, não pelo custo.");
return H;
}
function w(y, z) {
var A = {}, B; for (B in y) A[B] = y[B];
if (z.perfil) A.perfilProj = z.perfil; if (z.muro) { A.muro = z.muro; } return A;
}
var x = { VERSAO: 1, PRE: i, taludePrincipal: k, perfilAbatido: p, perfilBanqueta: q, perfilMuro: r, sugerir: v, aplicar: w, custo: s };
a.InfContSug = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
