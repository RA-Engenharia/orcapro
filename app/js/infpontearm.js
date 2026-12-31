/*RA:0d7e534d5a638205a3bcfd050d490ae4:eb8bdb378ebed7a9db5357523f2ae682*/
(function (a) {
"use strict";
function b(E, F) { if (a[E]) return a[E]; if (typeof require === "function") { try { return require(F); } catch (G) {} } return null; }
function c() { return b("ConcViga", "./concviga.js"); }
function d() { return b("ConcDetalhe", "./concdetalhe.js"); }
function e() { return b("ConcDadosCalc", "./concdadoscalc.js"); }
function f() { return b("InfPonteDados", "./infpontedados.js"); }
function g() { return b("InfPonteVer", "./infpontever.js"); }
function h(E) { return Array.isArray(E) ? E : []; }
function i(E) { return typeof E === "number" && isFinite(E); }
function j(E) { return Math.round(E * 10) / 10; }
function k(E) { return Math.round(E * 100) / 100; }
function l(E) { return Math.round(E * 1000) / 1000; }
function m(E, F) { var G = e(); return G ? G.v(E, F) : F; }
function n(E) { return Math.PI * (E / 10) * (E / 10) / 4; }
function o(E, F) { return i(E) ? (Math.round(E * Math.pow(10, F)) / Math.pow(10, F)).toString().replace(".", ",") : "—"; }
var p = "Cálculo de apoio — o engenheiro responsável confere e assina (ART)";
var q = [6.3, 8, 10, 12.5, 16, 20, 25, 32];
function r(E, F, G, H, I) {
var J = d(), K = H * 100;
if (E <= K + 1e-9) return { cm: E, nEmendas: 0, l0t: 0 };
var L = J.traspasseTracionada(F, G, 100, { aderencia: "boa", camadas: 1 }), M = L.l0t != null ? L.l0t : (L.valor || 0);
if (L.avisos && L.avisos.length) L.avisos.forEach(function (O) { if (I.indexOf(O) < 0) I.push(O); });
var N = Math.ceil((E - M) / (K - M)) - 1; if (N < 1) N = 1;
return { cm: E + N * M, nEmendas: N, l0t: M };
}
function s(E, F) { var G = 3 * E / 10; return { alfa07: F + 1e-9 >= G, cobMin: G }; }
function t(E, F, G, H) {
var I, J, K;
for (I = 0; I < G.length; I++) { J = G[I]; K = Math.floor(Math.min(100 * n(J) / E, F) / 2.5) * 2.5; if (K >= (H || 7.5)) return { phi: J, s: K, AsEf: 100 * n(J) / K }; }
return null;
}
function u(E, F, G, H, I, J, K) {
var L = c(), M = d(), N = K.pos, O = G.n, P = E.secao.bw, Q = E.secao.bi, R = E.secao.h, S = E.secao.cob, T = F.Lv, U = E.Lt, V = Math.max(0, (T - U) / 2), W = "Longarina (vão " + E.n + ")";
var X = E.barras, Y = E.flexao, Z = E.env, _ = X.phi, $ = n(_), aa = Z.x.length, ba;
var ca = { v: E.n, n: O, Lv: T, Lt: U, ex: V, bi: Q, bw: P, h: R, hL: G.hL, hV: H.viga.h, cob: S, ti: H.viga.ti * 100, camadas: [], estribos: [], pele: null, portaEstribo: null };
var da = 0; E.cisalhamento.zonas.forEach(function (Ga) { if (Ga.al != null && Ga.al > da) da = Ga.al; }); if (!(da > 0)) da = Y.d;
var ea = L.ancoragemBasica(_, I, { aderencia: "boa" }).lb;
var fa = Z.x.map(function (Ga) { return Ga * 100; }), ga = Z.Msd.map(function (Ga) { return Ga * 100; });
var ha = M.curva(fa, ga, U * 100), ia = M.decalar(ha, da);
var ja = { bw: P, h: R, d: Y.d, dl: Y.dl, bf: E.secao.bf, hf: E.secao.hf };
var ka = function (Ga) { return L.resistente(ja, Ga * $, 0, I).Mrd; };
var la = M.cobrir(ia, X.camadas.slice(), ka, _, ea, false);
var ma = Math.max(E.cisalhamento.zonas[0] ? E.cisalhamento.zonas[0].Vsd : 0, E.cisalhamento.zonas[E.cisalhamento.zonas.length - 1] ? E.cisalhamento.zonas[E.cisalhamento.zonas.length - 1].Vsd : 0);
var na = L.apoio(ma, da, Y.d, X.AsEf, 0, Y.Md * 100, I, {}), oa = X.camadas[0] * $;
var pa = E.cisalhamento.zonas[0], qa = s(_, S + (pa && pa.phi ? pa.phi / 10 : 0)), ra = L.ancoragemNecessaria(_, I, Math.min(na.As, oa), oa, { aderencia: "boa", gancho: qa.alfa07 }), sa = L.lbApoioExtremo(ra.lbNec, _).valor, ta = (V + (H.apoio.a || 0) / 2) * 100 - S;
var ua = ta + 1e-9 >= sa;
if (oa + 1e-9 < na.As) K.avisos.push(W + ": a 1ª camada (" + o(oa, 1) + " cm²) é menor que a armadura a ancorar no apoio (" + o(na.As, 1) + " cm², 18.3.2.4): leve mais barras ao apoio.");
if (!ua) K.anc.push({ n: E.n, disp: ta, need: sa, alfa: ra.alfa, cob3phi: qa.cobMin });
var va = M.ganchoTracao(_, 90, {}), wa = [90, 90];
X.camadas.forEach(function (Ga, Ha) {
var Ia, Ja, Ka, La = la[Ha];
if (Ha === 0) { Ja = -V * 100 + S; Ka = (U + V) * 100 - S; }
else if (La && !La.semNecessidade && La.ini != null) { Ja = Math.max(-V * 100 + S, La.ini); Ka = Math.min((U + V) * 100 - S, La.fim); }
else { Ja = null; }
if (Ja == null) { K.avisos.push(W + ": a camada " + (Ha + 1) + " não é necessária pela cobertura do diagrama (as barras foram mantidas por exigência de espaçamento/escolha de barras)."); Ja = 0.25 * U * 100; Ka = 0.75 * U * 100; }
Ia = Ka - Ja; var Ma = Ia + (Ha === 0 ? 2 * va : 0), Na = r(Ma, _, I, K.barraM, K.avisos);
var Oa = M.criarPos(N, { elemento: W, tipo: "positiva", nome: "Positiva, camada " + (Ha + 1), phi: _, qtd: Ga * O, comprimentoCm: Na.cm, ganchos: Ha === 0 ? wa : [], trecho: [Ja / 100, Ka / 100],
criterios: ["ancoragemCoef", "traspasseAlfa0tPct"], obs: (Ha === 0 ? "vai até as pontas da viga com gancho 90° (" + o(va, 1) + " cm)" : "cortada pela cobertura do diagrama decalado (a = " + o(da, 1) + " cm; ℓb = " + o(ea, 1) + " cm; 18.3.2.3.1)") + (Na.nEmendas ? "; " + Na.nEmendas + " emenda(s) por traspasse ℓ0t = " + o(Na.l0t, 1) + " cm (barra comercial " + K.barraM + " m, NÃO conferida)" : "") });
Oa.grupoAco = "longarina"; Oa.geo = { kind: "long", v: E.n, camada: Ha, nBars: Ga, ini: Ja / 100, fim: Ka / 100 }; ca.camadas.push({ n: Ga, ini: Ja / 100, fim: Ka / 100, k: Ha });
});
var xa = E.cisalhamento.zonas, ya = xa.length - 1;
xa.forEach(function (Ga, Ha) {
var Ia = (Ha === 0 ? -V : Ga.x0) * 100, Ja = (Ha === ya ? U + V : Ga.x1) * 100, Ka = Math.max(1, Math.ceil((Ja - Ia) / Ga.s) + (Ha === ya ? 1 : 0)), La = Ga.pernas === 4 ? 2 : 1;
var Ma = M.comprimentoEstribo(P, R, S, Ga.phi), Na = M.comprimentoEstribo(Q, H.viga.ti * 100 + 2, S, Ga.phi);
var Oa = M.criarPos(N, { elemento: W, tipo: "estribo", nome: "Estribo da alma, zona " + Ga.zona, phi: Ga.phi, qtd: Ka * La * O, comprimentoCm: Ma, ganchos: [135, 135], trecho: [Ia / 100, Ja / 100], s: Ga.s, zonas: [Ga.zona],
criterios: ["estriboGanchoPhi"], obs: Ga.pernas + " ramos, φ" + o(Ga.phi, 1) + " c/" + o(Ga.s, 1) + " cm" + (Ga.governa === "fadiga" ? " (governa a fadiga, 23.5.3)" : "") });
Oa.grupoAco = "longarina"; Oa.geo = { kind: "estribo", v: E.n, a0: Ia / 100, a1: Ja / 100, s: Ga.s / 100, parte: "alma" };
var Pa = M.criarPos(N, { elemento: W, tipo: "estribo", nome: "Estribo do bulbo, zona " + Ga.zona, phi: Ga.phi, qtd: Ka * O, comprimentoCm: Na, ganchos: [135, 135], trecho: [Ia / 100, Ja / 100], s: Ga.s, zonas: [Ga.zona],
criterios: ["estriboGanchoPhi"], obs: "fecha as barras do bulbo (bi × ti), mesmo espaçamento do estribo da alma" });
Pa.grupoAco = "longarina"; Pa.geo = { kind: "estribo", v: E.n, a0: Ia / 100, a1: Ja / 100, s: Ga.s / 100, parte: "bulbo" };
ca.estribos.push({ a0: Ia / 100, a1: Ja / 100, s: Ga.s / 100, phi: Ga.phi });
});
if (E.pele && E.pele.necessaria) {
var za = E.pele.nPorFace * 2, Aa = r((U + 2 * V) * 100 - 2 * S, E.pele.phi, I, K.barraM, K.avisos);
var Ba = M.criarPos(N, { elemento: W, tipo: "pele", nome: "Pele (2 faces)", phi: E.pele.phi, qtd: za * O, comprimentoCm: Aa.cm, ganchos: [], trecho: [-V, U + V], s: E.pele.s, criterios: ["taxaMinAbsolutaFlexao"], obs: E.pele.nPorFace + " barras por face, s ≤ " + o(E.pele.s, 1) + " cm (17.3.5.2.3)" + (Aa.nEmendas ? "; " + Aa.nEmendas + " emenda(s)" : "") });
Ba.grupoAco = "longarina"; Ba.geo = { kind: "pele", v: E.n, nPorFace: E.pele.nPorFace }; ca.pele = { nPorFace: E.pele.nPorFace };
}
var Ca = xa.reduce(function (Ga, Ha) { return Math.max(Ga, Ha.phi); }, 6.3), Da = q.filter(function (Ga) { return Ga >= Math.max(m("portaEstriboPhiMinMm", 6.3), Ca) - 1e-9; })[0] || 8, Ea = r((U + 2 * V) * 100 - 2 * S, Da, I, K.barraM, K.avisos);
var Fa = M.criarPos(N, { elemento: W, tipo: "porta-estribo", nome: "Porta-estribos (superior)", phi: Da, qtd: 2 * O, comprimentoCm: Ea.cm, ganchos: [], trecho: [-V, U + V], criterios: ["portaEstriboNumero"], obs: "2 barras nos cantos superiores, φ ≥ φ do estribo (18.3.3.2)" + (Ea.nEmendas ? "; " + Ea.nEmendas + " emenda(s)" : "") });
Fa.grupoAco = "longarina"; Fa.geo = { kind: "porta", v: E.n }; ca.portaEstribo = { phi: Da };
return { geo: ca, apoio: { disp: ta, need: sa, ok: ua, AsApoio: na.As, As1: oa, lb: ea, al: da }, cobertura: la.map(function (Ga) { return { grupo: Ga.grupo, n: Ga.n, ini: Ga.ini, fim: Ga.fim, semNecessidade: !!Ga.semNecessidade }; }) };
}
function v(E, F, G, H) {
var I = d(), J = c(), K = F._g.G, L = F._g.P, M = E.laje, N = F.op.tipo, O = { geo: [] }, P = H.pos, Q = K.n, R;
if (!M) return O;
var S = F._g.vaos.reduce(function (ia, ja) { return ia + ja.Lv; }, 0), T = M.cob;
function U(ia, ja, ka, la, ma, na, oa) {
var pa = r(ka, ja.phi, G, H.barraM, H.avisos);
var qa = I.criarPos(P, { elemento: "Laje do tabuleiro", tipo: "laje", nome: ia, phi: ja.phi, qtd: la, comprimentoCm: pa.cm, ganchos: [], s: ja.s, dir: na, criterios: ["lajeEspacamentoMaxCm"], obs: ma + (pa.nEmendas ? "; " + pa.nEmendas + " emenda(s) ℓ0t = " + o(pa.l0t, 1) + " cm" : "") });
qa.grupoAco = "laje"; qa.geo = oa; return qa;
}
var V = function (ia) { return J.ancoragemBasica(ia, G, { aderencia: "boa" }).lb; };
if (N === "laje") {
var W = M.principal; if (!W || !W.ok) return O;
var X = Math.floor(K.B * 100 / W.s) + 1;
U("Principal longitudinal (laje maciça)", W, S * 100 - 2 * T, X, "faixa de 1 m: φ" + o(W.phi, 1) + " c/" + o(W.s, 1) + " cm, média pela largura (aviso do pontilhão de laje)", "L", { kind: "laje-long", sub: "principal", s: W.s / 100, phi: W.phi });
var Y = t(M.distribuicao.AsMin, M.distribuicao.s, [8, 10, 12.5], 7.5) || { phi: 10, s: 20 };
U("Distribuição transversal (laje maciça)", Y, K.B * 100 - 2 * T, Math.floor(S * 100 / Y.s) + 1, "As,dist ≥ " + o(M.distribuicao.AsMin, 2) + " cm²/m", "T", { kind: "laje-transv", sub: "dist", s: Y.s / 100, phi: Y.phi });
return O;
}
var Z = K.esp, _ = L.viga.tw, $ = M.vao, aa = M.apoio, ba = M.balanco, ca = Q - 1, da = M.painel ? M.painel.lef : Z - _;
var ea = $ && $.ok && aa && aa.ok && ba && ba.ok;
if (!ea) { H.pendencias.push("Laje do tabuleiro não fecha na verificação: sem posições de armadura da laje até o ajuste (veja a verificação)."); return O; }
var fa = function (ia) { return Math.floor(S * 100 / ia.s) + 1; };
U("Positiva transversal (vão da laje entre longarinas)", $, (Z - _) * 100 + 2 * V($.phi), fa($) * ca, "φ" + o($.phi, 1) + " c/" + o($.s, 1) + " cm por painel; ancora ℓb em cada longarina", "T", { kind: "laje-transv", sub: "pos", s: $.s / 100, phi: $.phi, painel: true });
U("Negativa transversal (sobre as longarinas)", aa, _ * 100 + 2 * (0.25 * da * 100 + 0), fa(aa) * Q, "φ" + o(aa.phi, 1) + " c/" + o(aa.s, 1) + " cm; cada lado 0,25·ℓef (regra prática, NÃO conferida na norma)", "T", { kind: "laje-transv", sub: "neg", s: aa.s / 100, phi: aa.phi, sobreLong: true });
var ga = ba.L || (K.xs[0] - K.xL);
U("Balanço (2 bordas)", ba, (ga * 100 - T) + V(ba.phi) + 0.25 * da * 100 * 0, fa(ba) * 2, "φ" + o(ba.phi, 1) + " c/" + o(ba.s, 1) + " cm do engaste até a borda + ℓb para dentro do painel", "T", { kind: "laje-transv", sub: "bal", s: ba.s / 100, phi: ba.phi, borda: true });
var ha = t(M.distribuicao.AsMin, M.distribuicao.s, [8, 10, 12.5], 7.5) || { phi: 10, s: 20 };
U("Distribuição longitudinal (2 faces)", ha, S * 100 - 2 * T, 2 * (Math.floor(K.B * 100 / ha.s) + 1), "As,dist ≥ " + o(M.distribuicao.AsMin, 2) + " cm²/m, s ≤ " + M.distribuicao.s + " cm (lajeEspacamentoMaxSecundariaCm)", "L", { kind: "laje-long", sub: "dist", s: ha.s / 100, phi: ha.phi });
return O;
}
function w(E, F, G, H, I, J, K, L) {
var M = d(), N = m("taxaMinAbsolutaFlexao", 0.0015), O = N * F * 100 / 2, P = t(O, 20, [8, 10, 12.5, 16], 10) || { phi: 12.5, s: 10 };
var Q = Math.floor(H / P.s) + 1, R = Math.floor(G / P.s) + 1;
var S = M.criarPos(J.pos, { elemento: E, tipo: "mínima", nome: "Vertical (2 faces)", phi: P.phi, qtd: 2 * Q * I, comprimentoCm: G, ganchos: [], s: P.s, criterios: ["taxaMinAbsolutaFlexao"], obs: "ARMADURA MÍNIMA por geometria (0,15 % Ac, premissa NÃO dimensionada): φ" + o(P.phi, 1) + " c/" + o(P.s, 1) });
var T = M.criarPos(J.pos, { elemento: E, tipo: "mínima", nome: "Horizontal (2 faces)", phi: P.phi, qtd: 2 * R * I, comprimentoCm: H, ganchos: [], s: P.s, criterios: ["taxaMinAbsolutaFlexao"], obs: "ARMADURA MÍNIMA por geometria (0,15 % Ac, premissa NÃO dimensionada)" });
S.grupoAco = T.grupoAco = "meso"; S.geo = T.geo = L || null;
}
function x(E, F, G, H, I, J, K, L) {
var M = d(), N = c(), O = m("taxaMinAbsolutaFlexao", 0.0015), P = O * F * G, Q = 12.5, R = Math.max(2, Math.ceil(P / n(Q)));
var S = r(H, Q, K, J.barraM, J.avisos);
var T = M.criarPos(J.pos, { elemento: E, tipo: "mínima", nome: "Longitudinal inferior e superior", phi: Q, qtd: 2 * R * I, comprimentoCm: S.cm, ganchos: [], criterios: ["taxaMinAbsolutaFlexao"], obs: "ARMADURA MÍNIMA (0,15 % Ac nas duas faces; NÃO dimensionada)" });
var U = Math.min(20, 0.6 * (G - 5)), V = Math.floor(H / U) + 1;
var W = M.criarPos(J.pos, { elemento: E, tipo: "estribo", nome: "Estribo mínimo", phi: 8, qtd: V * I, comprimentoCm: M.comprimentoEstribo(F, G, 4, 8), ganchos: [135, 135], s: U, criterios: ["estriboGanchoPhi"], obs: "φ8 c/" + o(U, 1) + " cm (mínimo geométrico; NÃO dimensionado)" });
T.grupoAco = W.grupoAco = "meso"; T.geo = W.geo = L || null;
}
function y(E, F, G) {
var H = d(), I = E._g.P, J = I.pilar, K = m("pilarAsMinTaxa", 0.004), L = J.forma === "circular", M = J.D * 100, N = L ? Math.PI * M * M / 4 : M * M, O = K * N;
var P = [12.5, 16, 20, 25], Q = 16, R = 0, S, T = L ? 6 : 4;
for (S = 0; S < P.length; S++) { Q = P[S]; R = Math.max(T, Math.ceil(O / n(Q))); if (R <= (L ? Math.PI * (M - 10) / 8 : 4 * (M - 10) / 8)) break; }
var U = Math.max(m("pilarEstriboPhiMinMm", 5), Q * m("pilarEstriboPhiFracao", 0.25)), V = q.filter(function (Y) { return Y >= U - 1e-9; })[0] || 8;
var W = Math.min(m("pilarEstriboSmaxMm", 200) / 10, m("pilarEstriboSmaxPhiCA50", 12) * Q / 10, M), X = Math.floor(W / 2.5) * 2.5;
E._g.apoios.forEach(function (Y) {
if (Y.tipo !== "pilar") return;
var Z = Y.hPilar != null ? Y.hPilar * 100 : 0; if (!(Z > 0)) return;
var _ = "Pilar (eixo " + (Y.k + 1) + ")", $ = J.nPil, aa = Z + 100 * (J.embut || 0), ba = r(aa + 40 * Q / 10, Q, G, F.barraM, F.avisos);
var ca = H.criarPos(F.pos, { elemento: _, tipo: "mínima", nome: "Longitudinal", phi: Q, qtd: R * $, comprimentoCm: ba.cm, ganchos: [], criterios: ["pilarAsMinTaxa"], obs: "ARMADURA MÍNIMA 0,4 % Ac (17.3.5.3.1) — o pilar NÃO foi dimensionado à flexo-compressão" + (ba.nEmendas ? "; " + ba.nEmendas + " emenda(s)" : "") });
var da = L ? Math.PI * (M - 2 * 4.0) : 4 * (M - 8), ea = Math.floor(Z / X) + 1;
var fa = H.criarPos(F.pos, { elemento: _, tipo: "estribo", nome: "Estribo", phi: V, qtd: ea * $, comprimentoCm: da + 2 * H.ganchoEstribo(V, 135), ganchos: [135, 135], s: X, criterios: ["pilarEstriboSmaxMm"], obs: "φ" + o(V, 1) + " c/" + o(X, 1) + " cm (18.4.3)" });
ca.grupoAco = fa.grupoAco = "meso"; ca.geo = fa.geo = { kind: "pilar", k: Y.k, D: M, n: R, phi: Q, circ: L };
});
}
function z(E, F, G) {
var H = E._g.G, I = E._g.P, J = I.encontro, K = H.B * 100;
E._g.apoios.forEach(function (N) {
if (N.tipo === "encontro") {
var O = N.base != null ? (N.capTopo - N.base) * 100 : 0, P = Math.max(0, (N.yGreide - H.ePav - N.capTopo) * 100);
if (O > 0) w("Encontro " + (N.k === 0 ? "inicial" : "final") + ": parede frontal", J.bT * 100, O, K, 1, G, F, { kind: "parede", k: N.k });
if (P > 5) w("Encontro " + (N.k === 0 ? "inicial" : "final") + ": cortina", J.eCortina * 100, P, K, 1, G, F, { kind: "cortina", k: N.k });
if (O > 0) w("Encontro " + (N.k === 0 ? "inicial" : "final") + ": alas", J.alaEsp * 100, O * 0.8, J.alaComp * 100, 2, G, F, { kind: "ala", k: N.k });
x("Encontro " + (N.k === 0 ? "inicial" : "final") + ": laje de transição", J.ltr * 100 / 4, J.eTr * 100, J.ltr * 100, Math.floor(K / 25), G, F, null);
} else if (N.travessa) { x("Travessa do eixo " + (N.k + 1), I.pilar.bT * 100, I.pilar.hT * 100, N.travessa.B * 100, 1, G, F, { kind: "travessa", k: N.k }); }
});
y(E, G, F);
if (E.op.tipo !== "laje") {
var L = 2 + I.secao.nTransvInter, M = E._g.vaos.length;
x("Transversinas", I.secao.transvB * 100, I.secao.transvH * 100, (H.esp - I.viga.tw) * 100 + 40, (H.n - 1) * L * M, G, F, { kind: "transversina" });
}
}
function A(E, F) {
F = F || {};
var G = g(), H = c(), I = d(), J = f();
var K = { ok: false, rotulo: p, posicoes: [], avisos: [], pendencias: [], fontes: [], longarinas: [], tabela: null, porGrupo: {}, totalKg: 0 };
if (!E || !E._g || !G || !H || !I) { K.motivo = "Sem ponte resolvida ou sem o motor de concreto armado."; return K; }
var L = F.verificacao || G.verificar(E); K.verificacao = L;
if (!L || !L.mat) { K.motivo = (L && L.motivo) || "Verificação (14C) sem resultado."; return K; }
var M = L.premissas, N = H.material(M.fck, M.fyk, {}), O = E._g.G, P = E._g.P, Q = (F.barraComercialM > 0 ? F.barraComercialM : J.ARM_PREMISSAS.barraComercialM.valor);
var R = { pos: K.posicoes, avisos: K.avisos, pendencias: K.pendencias, barraM: Q, anc: [] };
if (E.op.tipo === "vigas") {
L.vaos.forEach(function (T, U) {
if (!T.ok && !T.barras) { K.pendencias.push("Vão " + T.n + ": sem armadura da longarina (verificação não fecha: " + (T.motivo || "veja a verificação") + ")."); return; }
try { var V = u(T, E._g.vaos[U], O, P, N, M, R); K.longarinas.push(V); } catch (W) { K.pendencias.push("Vão " + T.n + ": falha ao detalhar a longarina (" + (W && W.message) + ")."); }
});
} else if (E.op.tipo === "mista") {
K.pendencias.push("Ponte mista: a longarina de aço não é verificada nem detalhada aqui; só a armadura da laje e das peças de concreto entra na tabela.");
}
var S = {}; R.anc.forEach(function (T) { var U = o(T.disp, 1) + "|" + o(T.need, 1) + "|" + T.alfa; (S[U] = S[U] || { disp: T.disp, need: T.need, alfa: T.alfa, vaos: [] }).vaos.push(T.n); }); Object.keys(S).forEach(function (T) { var U = S[T]; K.pendencias.push((U.vaos.length > 1 ? "Longarinas dos vãos " : "Longarina do vão ") + U.vaos.join(", ") + ": ancoragem no apoio NÃO cabe só no balanço da viga além do aparelho (disponível " + o(U.disp, 1) + " cm da face interna do aparelho à ponta; necessário " + o(U.need, 1) + " cm com gancho, 18.3.2.4.1, α = " + o(U.alfa, 1) + (U.alfa > 0.99 ? ": cobrimento normal ao gancho menor que 3φ, 9.4.2.5" : "") + "): aumente a ponta da viga além do eixo do aparelho, use laço/gancho em U ou barra soldada — não resolvido automaticamente."); });
v(L, E, N, R);
z(E, N, R);
K.tabela = I.tabelaAco(K.posicoes);
K.posicoes.forEach(function (T) { var U = T.grupoAco || "outros"; K.porGrupo[U] = (K.porGrupo[U] || 0) + T.kg; K.totalKg += T.kg; });
K.totalKg = k(K.totalKg); K.totalKgComPerda = k(K.totalKg * (1 + K.tabela.perda));
if (!L.ok) K.pendencias.push("A VERIFICAÇÃO REPROVA: a armadura abaixo é só o detalhamento do que o motor tentou; o aço NÃO entra no quantitativo (fica pendente) até a seção fechar.");
K.pendencias.push("Encontros, cortinas, alas, travessas, pilares e transversinas levam SÓ a armadura mínima por geometria (não dimensionados: empuxo, flexo-compressão, punção); fundações (blocos, sapatas, estacas) NÃO são armadas.");
K.pendencias.push("Ordem das emendas, escalonamento e posição dos pontos de dobra são do projetista: o motor soma o traspasse para o peso, mas não desenha a posição das luvas/emendas.");
K.avisos = K.avisos.filter(function (T, U, V) { return V.indexOf(T) === U; });
K.pendencias = K.pendencias.filter(function (T, U, V) { return V.indexOf(T) === U; });
K.fontes = [{ item: "Ancoragem, traspasse, decalagem, ganchos, estribos e tabela de aço", fonte: "motor ConcDetalhe/ConcViga da casa, critérios de js/concdadoscalc.js com fonte e página (NBR 6118:2023, conferida em 14/11/2026)" },
{ item: "Massa linear do aço", fonte: "φ²·0,006165 kg/m (NBR 7480; Tabela A-3 do Bastos)" }, { item: "Barra comercial 12 m", fonte: "premissa do projetista — NÃO conferida" }];
K.ok = !!L.ok && K.longarinas.every(function (T) { return T.apoio.ok; });
return K;
}
function B(E, F) {
if (!E || !E.quantitativos) return null;
var G; try { G = A(E, F); } catch (K) { return null; }
E.armadura = G;
var H = E.quantitativos.pecas, I, J = null;
for (I = 0; I < H.length; I++) if (H[I].grupo === "aco" && /Aço das armaduras/.test(H[I].item)) J = H[I];
if (J && G && G.posicoes.length && G.verificacao && G.verificacao.ok) {
J.quantidade = l(G.totalKg); J.pendente = false; J.status = "pendente";
J.nota = "Aço LÍQUIDO da tabela de aço (sem perda; + " + o(G.tabela.perda * 100, 0) + " % de perda = " + o(G.totalKgComPerda, 0) + " kg). Armadura mínima por geometria nas peças não dimensionadas (encontros, cortinas, alas, travessas, pilares, transversinas)." + (E.op.tipo === "mista" ? " Ponte mista: sem o aço das longarinas." : "");
J.item = "Aço das armaduras CA-50/CA-60 (tabela de aço, líquido)";
}
if (J && G && G.verificacao && !G.verificacao.ok) { J.pendente = true; J.nota = "Aço PENDENTE: a verificação (ELU/ELS/fadiga) reprova; a armadura detalhada não vale até a seção fechar (ver avisos da verificação)."; }
return G;
}
function C(E, F, G, H) {
H = H || {}; var I = { linhas: [], truncado: false, segmentos: 0 }; if (!E || !F || !(G >= 1)) return I;
var J = E._g, K = J.G, L = J.T, M = J.P, N = H.maxSegmentos || 60000, O = J.vaos, P = F.longarinas || [];
function Q(S, T, U, V, W) { if (I.segmentos + W.length - 1 > N) { I.truncado = true; return; } I.segmentos += W.length - 1; I.linhas.push({ nome: S, grupo: T, v: U, i: V, pts: W }); }
function R(S, T, U) { return L.ponto(S, T, U); }
P.forEach(function (S) {
var T = S.geo, U = O[T.v - 1], V = U.s0, W, X = T.cob / 100;
K.xs.forEach(function (Y, Z) {
var _ = K.hLajeTopo(Y) - T.hL - T.hV;
T.camadas.forEach(function (ba) {
var ca = F.posicoes.filter(function (oa) { return oa.geo && oa.geo.kind === "long" && oa.geo.v === T.v && oa.geo.camada === ba.k; })[0]; var da = ca ? ca.phi / 1000 : 0.02;
var ea = T.bi / 100 - 2 * (X + 0.01) - da, fa = ba.n, ga = fa > 1 ? ea / (fa - 1) : 0, ha;
var ia = _ + X + 0.008 + da / 2 + ba.k * (da + 0.032);
var ja = V + T.ex + ba.ini, ka = V + T.ex + ba.fim, la = V + (ba.ini + T.ex), ma = V + (ba.fim + T.ex);
for (ha = 0; ha < fa; ha++) { var na = Y - ea / 2 + ha * ga; if (fa === 1) na = Y; Q("Longarina " + (Z + 1) + " vão " + T.v + " N" + (ca ? ca.id.slice(1) : "") + " camada " + (ba.k + 1), "armadura", T.v, Z + 1, [R(la, na, ia), R(ma, na, ia)]); if (G === 1 && ha >= 1 && fa > 2 && ha < fa - 1) { } }
});
if (G >= 2) {
T.estribos.forEach(function (ba) {
var ca, da = _ + X, ea = _ + (T.hV + T.hL) - X, fa = M.viga.tw / 2 - X;
for (ca = ba.a0; ca <= ba.a1 + 1e-9; ca += Math.max(ba.s, H.passoEstribo || 0.3)) { var ga = V + T.ex + ca; Q("Estribo", "armadura", T.v, Z + 1, [R(ga, Y - fa, da + (T.ti / 100)), R(ga, Y - fa, ea), R(ga, Y + fa, ea), R(ga, Y + fa, da + (T.ti / 100)), R(ga, Y - fa, da + (T.ti / 100))]); }
});
if (T.pele) { var $; for ($ = 0; $ < T.pele.nPorFace; $++) { var aa = _ + T.ti / 100 + 0.1 + $ * ((T.hV - T.ti / 100 - 0.2) / Math.max(1, T.pele.nPorFace)); [-1, 1].forEach(function (ba) { Q("Pele", "armadura", T.v, Z + 1, [R(V + T.ex - T.ex, Y + ba * (M.viga.tw / 2 - X), aa), R(V + T.ex + T.Lt + T.ex, Y + ba * (M.viga.tw / 2 - X), aa)]); }); } }
}
});
});
F.posicoes.filter(function (S) { return S.geo && (S.geo.kind === "laje-transv" || S.geo.kind === "laje-long"); }).forEach(function (S) {
var T = S.geo, U = (K.hLajeTopo(0) - K.hL / 2);
O.forEach(function (V) {
if (T.kind === "laje-long") {
var W = U + (T.sub === "dist" ? 0.04 : 0.0), X = G >= 2 ? Math.floor(K.B / Math.max(T.s, 0.05)) : 1, Y;
for (Y = 0; Y <= X; Y++) { var Z = G >= 2 ? K.xL + 0.05 + Y * T.s : 0; Q("Laje (distribuição/principal)", "armadura", V.n, null, [R(V.s0 + 0.05, Z, W), R(V.s1 - 0.05, Z, W)]); }
} else {
var _ = G >= 2 ? Math.floor((V.s1 - V.s0) / Math.max(T.s, 0.05)) : 1, $;
for ($ = 0; $ <= _; $++) {
var aa = G >= 2 ? V.s0 + 0.05 + $ * T.s : (V.s0 + V.s1) / 2;
if (T.sub === "pos") { var ba; for (ba = 0; ba + 1 < K.n; ba++) Q("Laje positiva", "armadura", V.n, null, [R(aa, K.xs[ba] + M.viga.tw / 2, U - 0.03), R(aa, K.xs[ba + 1] - M.viga.tw / 2, U - 0.03)]); }
else if (T.sub === "neg") { var ca; for (ca = 0; ca < K.n; ca++) Q("Laje negativa", "armadura", V.n, null, [R(aa, K.xs[ca] - 0.5, U + 0.03), R(aa, K.xs[ca] + 0.5, U + 0.03)]); }
else if (T.sub === "bal") { Q("Laje balanço", "armadura", V.n, null, [R(aa, K.xL + 0.05, U + 0.03), R(aa, K.xs[0] + 0.5, U + 0.03)]); Q("Laje balanço", "armadura", V.n, null, [R(aa, K.xR - 0.05, U + 0.03), R(aa, K.xs[K.n - 1] - 0.5, U + 0.03)]); }
}
}
});
});
return I;
}
var D = { armar: A, aplicar: B, linhas3d: C, comEmenda: r, bitolaPara: t, alfaGancho: s, ROTULO: p };
a.InfPonteArm = D;
if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
