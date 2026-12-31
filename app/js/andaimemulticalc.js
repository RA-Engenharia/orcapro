/*RA:0d620c4b9a635df37688bfea0f9e4641:9c6defa28b1d3d2e16ff2ed18cca6e38*/
(function (a) {
"use strict";
function b(G, H) { if (a[G]) return a[G]; if (typeof require === "function") { try { return require(H); } catch (I) {} } return null; }
function c() { return b("AndaimeMulti", "./andaimemulti.js"); }
var d = null;
var e = { semInduzido: false, semCm: false };
var f = {}, g = 0;
function h(G, H) { return d.num(G, H); }
function i(G) { return Array.isArray(G) ? G : []; }
function j(G, H) { return d.brf(G, H); }
function k(G, H, I) { return Math.max(H, Math.min(I, G)); }
function l(G, H) { return Math.sqrt(G * G + H * H); }
function m(G) { return Math.round(G * 1e3) / 1e3; }
function n(G) {
var H = G === "estribo";
return {
capNoKgf: null,
mAdmTravessaKgfm: H ? null : 68,
cargaAdmPosteKgf: H ? null : 2000,
eCunha: 0.062,
espigaoRigido: false,
espigaoJustificativa: "",
espigaoTracaoRT: false, espigaoTracaoJustificativa: "",
capLigAxialKgf: null,
paraleloInternoRT: false, paraleloInternoJustificativa: "",
capDiagKgf: null,
capBaseMultiKgf: null,
cunhaContinua: false,
cunhaContinuaJustificativa: ""
};
}
var o = ["capNoKgf", "capLigAxialKgf", "mAdmTravessaKgfm", "cargaAdmPosteKgf", "eCunha", "capDiagKgf", "capBaseMultiKgf"];
function p(G, H) {
var I = d.normalizar(G), J = n(H);
Object.keys(J).forEach(function (O) { I[O] = J[O]; if (G && G[O] !== undefined && G[O] !== "") I[O] = G[O]; });
o.forEach(function (O) { I[O] = I[O] == null ? null : h(I[O], null); });
var K = I.espigaoRigido === true || I.espigaoRigido === "true", L = String(I.espigaoJustificativa || "").replace(/\s+/g, "");
I.espigaoRigido = K && L.length >= 15;
I._espigaoSemJustificativa = K && !I.espigaoRigido;
[["espigaoTracaoRT", "espigaoTracaoJustificativa"], ["paraleloInternoRT", "paraleloInternoJustificativa"]].forEach(function (O) {
var P = I[O[0]] === true || I[O[0]] === "true", Q = String(I[O[1]] || "").replace(/\s+/g, "");
I[O[0]] = P && Q.length >= 15; I["_" + O[0] + "Sem"] = P && !I[O[0]]; I[O[1]] = String(I[O[1]] || "").trim();
});
var M = I.cunhaContinua === true || I.cunhaContinua === "true", N = String(I.cunhaContinuaJustificativa || "").replace(/\s+/g, "");
I.cunhaContinua = M && N.length >= 15;
I._cunhaSemJustificativa = M && !I.cunhaContinua;
return I;
}
var q = [
{ campo: "V0", rotulo: "V0 — velocidade básica do vento (m/s)", tipo: "num", min: 20, max: 60, unid: "m/s", onde: "calc", verificacao: "poste_multi", fonte: "NBR 6123:2023 (isopletas)", dica: "Das isopletas da NBR 6123:2023 pelo local da obra. Sem V0 o vento não entra e o poste, a ancoragem e o tombamento ficam NÃO VERIFICADOS." },
{ campo: "categoria", rotulo: "Categoria de rugosidade do terreno", tipo: "sel", ops: ["I", "II", "III", "IV", "V"], onde: "calc", verificacao: "ancoragem", fonte: "NBR 6123:2023 5.3.1", dica: "Sem informar vale a pior (I) com a pendência visível." },
{ campo: "telaSombreamento", rotulo: "Tela: fração fechada (0,30 a 1,00)", tipo: "num", min: 0.05, max: 1, unid: "", onde: "calc", verificacao: "ancoragem", fonte: "cf/ca da NBR 6123:2023", dica: "1,00 = lona. Sem informar vale 0,75 (pior caso). Só importa com tela." },
{ campo: "faceAte", rotulo: "Face onde ancorar vai até a cota (m)", tipo: "num", min: 0, max: 200, unid: "m", onde: "par", verificacao: "ancoragem", fonte: "", dica: "Até que altura existe estrutura/fachada para ancorar. Vazio = hipótese «face até o topo», que o RT confirma." },
{ campo: "sigmaSolo", rotulo: "Tensão admissível do apoio (kPa)", tipo: "num", min: 1, max: 5000, unid: "kPa", onde: "calc", confirma: "sigmaSoloConfirmado", verificacao: "apoio", fonte: "laudo do solo / da laje", dica: "Do laudo/ensaio do solo ou da laje. O RT informa e confirma." },
{ campo: "capAncoragem", rotulo: "Capacidade da ancoragem (kN)", tipo: "num", min: 0.5, max: 200, unid: "kN", onde: "calc", verificacao: "ancoragem", fonte: "ensaio do chumbador", dica: "O padrão (6,25 kN) é referência estrangeira, não norma." },
{ campo: "capNoKgf", rotulo: "Ligação travessa–roseta (cunha): carga VERTICAL admissível (kgf)", tipo: "num", min: 1, max: 10000, unid: "kgf", onde: "calc", verificacao: "no_cunha", fonte: "tabela do fabricante do locador", dica: "Sem fonte pública. Sem ela a ligação fica NÃO VERIFICADA." },
{ campo: "capLigAxialKgf", rotulo: "Ligação travessa–roseta (cunha): carga AXIAL admissível (kgf)", tipo: "num", min: 1, max: 10000, unid: "kgf", onde: "calc", verificacao: "travessa_long_multi, elo_transversal", fonte: "tabela do fabricante do locador", dica: "Esforço axial da barra na cunha (travessa longitudinal e elo transversal). NÃO é a carga vertical. Sem ela a ligação fica NÃO VERIFICADA." },
{ campo: "capDiagKgf", rotulo: "Diagonal e ligação: carga axial admissível (kgf)", tipo: "num", min: 1, max: 20000, unid: "kgf", onde: "calc", verificacao: "diagonal_multi", fonte: "tabela do fabricante do locador", dica: "Sem fonte pública. O tubo da diagonal é verificado; a ligação fica NÃO VERIFICADA sem este número." },
{ campo: "capBaseMultiKgf", rotulo: "Base regulável: carga admissível (kgf)", tipo: "num", min: 1, max: 20000, unid: "kgf", onde: "calc", verificacao: "base_multi", fonte: "tabela do fabricante do locador", dica: "A tabela do tubo-roll NÃO vale para o multidirecional." },
{ campo: "ventoParaleloRT", rotulo: "Vento paralelo à fachada conferido pelo RT", tipo: "marca", onde: "calc", justificativa: "ventoParaleloJustificativa", verificacao: "vento_paralelo", fonte: "NBR 6123:2023", dica: "O sistema não calcula o arrasto dos pórticos, o atrito na tela e as cabeceiras no plano da fachada. Marque só depois de conferir e escreva a justificativa (mínimo 15 caracteres)." },
{ campo: "espigaoTracaoRT", rotulo: "Espigão (emenda do poste): tração conferida pelo RT", tipo: "marca", onde: "calc", justificativa: "espigaoTracaoJustificativa", verificacao: "espigao", fonte: "tabela do fabricante do locador", dica: "Capacidade do pino trava/espigão à tração: sem fonte pública. Justificativa de no mínimo 15 caracteres." },
{ campo: "paraleloInternoRT", rotulo: "Poste interno: flambagem ∥ conferida pelo RT (diafragma do piso ou diagonal interna)", tipo: "marca", onde: "calc", justificativa: "paraleloInternoJustificativa", verificacao: "poste_multi", fonte: "memória do RT", dica: "A linha interna não tem diagonal no plano dela. O RT declara o diafragma do piso ou a diagonal interna que a trava. Justificativa de no mínimo 15 caracteres." },
{ campo: "cunhaContinua", rotulo: "Fiada de travessas contínua pela cunha (menos ancoragens)", tipo: "marca", onde: "calc", justificativa: "cunhaContinuaJustificativa", opcional: true, verificacao: "ancoragem", fonte: "tabela do fabricante da ligação", dica: "Padrão = cunha rótula (cada estação vale pelas próprias ancoragens). Contínua só com a tabela do fabricante da ligação e a justificativa (mínimo 15 caracteres)." },
{ campo: "espigaoRigido", rotulo: "Espigão contínuo (emenda do poste não é rótula)", tipo: "marca", onde: "calc", justificativa: "espigaoJustificativa", opcional: true, verificacao: "poste_multi", fonte: "tabela do fabricante do poste", dica: "Padrão = espigão rótula. Contínuo só com a rigidez da emenda do fabricante e a justificativa (mínimo 15 caracteres)." }
];
function r() { return q.map(function (G) { var H = {}; Object.keys(G).forEach(function (I) { H[I] = G[I]; }); return H; }); }
function s(G, H) {
return r().map(function (I) {
var J = I.onde === "par" ? (H && H.par ? H.par[I.campo] : null) : G[I.campo], K;
if (I.tipo === "marca") { J = G[I.campo] === true ? true : null; K = J === true; I.justificativaTexto = G[I.justificativa] || ""; }
else K = J != null && J !== "";
I.valor = (J == null || J === "") ? null : J; I.informado = K; I.confirmado = I.confirma ? G[I.confirma] === true : true;
if (I.confirma && K && !I.confirmado) I.informado = false;
return I;
});
}
var t = ["poste", "guarda_poste", "ancoragem", "diagonal", "espigao", "estabilidade"], u = ["piso", "alcapao", "transversal", "no_cunha", "poste", "espigao", "diagonal", "travessa_long", "ancoragem", "guarda", "guarda_poste", "base", "calco", "apoio", "estabilidade", "elo"];
function v(G) {
var H = [];
d.parametrosInvalidos(G).forEach(function (J) {
var K = [];
if (J.tipos.length >= 17) K = u.slice();
else J.tipos.forEach(function (L) {
var M = { montante: ["poste", "guarda_poste"], montante_topo: ["poste", "guarda_poste"], montante_guarda: ["guarda_poste"], contencao: ["poste"], travessa: ["travessa_long"], transversal: ["transversal", "no_cunha", "guarda"], guarda: ["guarda"],
abracadeira: ["ancoragem"], ancoragem: ["ancoragem"], long_horizontal: ["diagonal", "travessa_long"], estabilidade: ["estabilidade"], base: ["base"], calco: ["calco"], apoio: ["apoio"], vento_paralelo: ["vento_paralelo"], prancha: [], prancha_pontual: [] }[L] || [];
M.forEach(function (N) { if (K.indexOf(N) < 0) K.push(N); });
});
if (J.chave === "categoria" || J.chave === "telaSombreamento" || J.chave === "cfTela" || J.chave === "caTubo") t.forEach(function (L) { if (K.indexOf(L) < 0) K.push(L); });
if (K.length) H.push({ chave: J.chave, motivo: J.motivo, tipos: K });
});
function I(J, K, L) { H.push({ chave: J, motivo: K, tipos: L }); }
if (G.eCunha != null && !(G.eCunha >= 0 && G.eCunha <= 0.2)) I("eCunha", "excentricidade da cabeça da travessa fora de 0 a 0,20 m", ["poste", "guarda_poste"]);
if (G.capNoKgf != null && !(G.capNoKgf > 0 && G.capNoKgf <= 10000)) I("capNoKgf", "capacidade da ligação fora de 0 a 10 000 kgf", ["no_cunha"]);
if (G.capLigAxialKgf != null && !(G.capLigAxialKgf > 0 && G.capLigAxialKgf <= 10000)) I("capLigAxialKgf", "capacidade axial da ligação fora de 0 a 10 000 kgf", ["travessa_long", "elo"]);
if (G.mAdmTravessaKgfm != null && !(G.mAdmTravessaKgfm > 0 && G.mAdmTravessaKgfm <= 1000)) I("mAdmTravessaKgfm", "momento admissível da travessa fora de 0 a 1 000 kgf·m", ["transversal"]);
if (G.cargaAdmPosteKgf != null && !(G.cargaAdmPosteKgf > 0 && G.cargaAdmPosteKgf <= 20000)) I("cargaAdmPosteKgf", "carga admissível do poste fora de 0 a 20 000 kgf", ["poste"]);
if (G.capDiagKgf != null && !(G.capDiagKgf > 0 && G.capDiagKgf <= 20000)) I("capDiagKgf", "capacidade da diagonal fora de 0 a 20 000 kgf", ["diagonal"]);
if (G.capBaseMultiKgf != null && !(G.capBaseMultiKgf > 0 && G.capBaseMultiKgf <= 20000)) I("capBaseMultiKgf", "capacidade da base fora de 0 a 20 000 kgf", ["base"]);
return H;
}
function w(G, H, I) {
var J = G.EI, K = G.h || 0.25, L = G.kLink, M = [G.topI, G.topO], N = [0, G.topI, G.topO], O, P, Q, R, S;
i(G.links).forEach(function (La) { N.push(La); }); i(G.rigI).forEach(function (La) { N.push(La); }); i(G.molasI).forEach(function (La) { N.push(La.y); }); i(G.molasO).forEach(function (La) { N.push(La.y); }); i(G.molasLamI).forEach(function (La) { N.push(La.y); }); i(G.molasLamO).forEach(function (La) { N.push(La.y); });
i(G.hingesI).forEach(function (La) { N.push(La); }); i(G.hingesO).forEach(function (La) { N.push(La); });
H.forEach(function (La) {
["wI", "wO"].forEach(function (Ma) { i(La[Ma]).forEach(function (Na) { N.push(Na.y0); N.push(Na.y1); }); });
["ptI", "ptO"].forEach(function (Ma) { i(La[Ma]).forEach(function (Na) { N.push(Na.y); }); });
});
var T = Math.max(M[0], M[1]);
for (var U = K; U < T - 1e-9; U += K) N.push(U);
N = N.filter(function (La) { return La >= -1e-9 && La <= T + 1e-9; }).sort(function (La, Ma) { return La - Ma; });
var V = []; N.forEach(function (La) { if (!V.length || La - V[V.length - 1] > 1e-6) V.push(Math.max(0, La)); });
var W = [V.filter(function (La) { return La <= M[0] + 1e-7; }), V.filter(function (La) { return La <= M[1] + 1e-7; })];
var X = [0, 2 * W[0].length], Y = 2 * (W[0].length + W[1].length);
var Z = {}, _ = Y;
[i(G.hingesI), i(G.hingesO)].forEach(function (La, Ma) {
W[Ma].forEach(function (Na, Oa) { if (Oa > 0 && Oa < W[Ma].length - 1 && La.some(function (Pa) { return Math.abs(Pa - Na) < 1e-6; })) Z[Ma + "|" + Oa] = _++; });
});
function $(La, Ma) { var Na = 0, Oa = Infinity; for (var Pa = 0; Pa < W[La].length; Pa++) { var Qa = Math.abs(W[La][Pa] - Ma); if (Qa < Oa) { Oa = Qa; Na = Pa; } } return Na; }
var aa = [], ba = []; for (O = 0; O < _; O++) { aa.push(new Array(_)); ba.push(new Array(_)); for (P = 0; P < _; P++) { aa[O][P] = 0; ba[O][P] = 0; } }
var ca = [];
for (R = 0; R < 2; R++) for (Q = 0; Q + 1 < W[R].length; Q++) {
var da = W[R][Q + 1] - W[R][Q], ea = J / (da * da * da), fa = [[12, 6 * da, -12, 6 * da], [6 * da, 4 * da * da, -6 * da, 2 * da * da], [-12, -6 * da, 12, -6 * da], [6 * da, 2 * da * da, -6 * da, 4 * da * da]];
var ga = [X[R] + 2 * Q, X[R] + 2 * Q + 1, X[R] + 2 * Q + 2, X[R] + 2 * Q + 3];
if (Z[R + "|" + Q] != null) ga[1] = Z[R + "|" + Q];
for (O = 0; O < 4; O++) for (P = 0; P < 4; P++) aa[ga[O]][ga[P]] += ea * fa[O][P];
if (I) {
var ha = I[R]((W[R][Q] + W[R][Q + 1]) / 2), ia = ha / (30 * da), ja = [[36, 3 * da, -36, 3 * da], [3 * da, 4 * da * da, -3 * da, -da * da], [-36, -3 * da, 36, -3 * da], [3 * da, -da * da, -3 * da, 4 * da * da]];
for (O = 0; O < 4; O++) for (P = 0; P < 4; P++) ba[ga[O]][ga[P]] += ia * ja[O][P];
}
ca.push({ p: R, e: Q, L: da, k0: ea, kk: fa, d: ga, ym: (W[R][Q] + W[R][Q + 1]) / 2 });
}
i(G.links).forEach(function (La) {
if (La > M[0] + 1e-7 || La > M[1] + 1e-7) return;
var Ma = X[0] + 2 * $(0, La), Na = X[1] + 2 * $(1, La);
aa[Ma][Ma] += L; aa[Na][Na] += L; aa[Ma][Na] -= L; aa[Na][Ma] -= L;
});
i(G.molasI).forEach(function (La) { var Ma = X[0] + 2 * $(0, La.y); aa[Ma][Ma] += La.k; });
i(G.molasO).forEach(function (La) { var Ma = X[1] + 2 * $(1, La.y); aa[Ma][Ma] += La.k; });
var ka = null;
if (i(G.molasLamI).length || i(G.molasLamO).length) { ka = []; for (O = 0; O < _; O++) { ka.push(new Array(_)); for (P = 0; P < _; P++) ka[O][P] = 0; } i(G.molasLamI).forEach(function (La) { var Ma = X[0] + 2 * $(0, La.y); ka[Ma][Ma] += La.k; }); i(G.molasLamO).forEach(function (La) { var Ma = X[1] + 2 * $(1, La.y); ka[Ma][Ma] += La.k; }); }
var la = 1e-9 * J; for (O = 0; O < Y; O++) if (O % 2 === 1 || (O >= X[1] && (O - X[1]) % 2 === 1)) aa[O][O] += la;
for (O = Y; O < _; O++) aa[O][O] += la;
var ma = [X[0], X[1]].concat(i(G.rigI).map(function (La) { return X[0] + 2 * $(0, La); }));
var na = [], oa = [], pa = [];
H.forEach(function (La) {
var Ma = new Array(_), Na = [], Oa = []; for (O = 0; O < _; O++) Ma[O] = 0;
ca.forEach(function (Pa) {
var Qa = 0; i(Pa.p === 0 ? La.wI : La.wO).forEach(function (Sa) { if (Pa.ym >= Sa.y0 - 1e-9 && Pa.ym <= Sa.y1 + 1e-9) Qa += Sa.w; });
var Ra = [Qa * Pa.L / 2, Qa * Pa.L * Pa.L / 12, Qa * Pa.L / 2, -Qa * Pa.L * Pa.L / 12];
for (O = 0; O < 4; O++) Ma[Pa.d[O]] += Ra[O];
Na.push(Ra); Oa.push(Qa);
});
[[La.ptI, 0], [La.ptO, 1]].forEach(function (Pa) { i(Pa[0]).forEach(function (Qa) { Ma[X[Pa[1]] + 2 * $(Pa[1], Qa.y)] += Qa.P; }); });
na.push(Ma); oa.push(Na); pa.push(Oa);
});
var qa = aa.map(function (La) { return La.slice(); }), ra = [];
for (O = 0; O < _; O++) ra.push(na.map(function (La) { return La[O]; }));
ma.forEach(function (La) { for (P = 0; P < _; P++) { qa[La][P] = 0; qa[P][La] = 0; } qa[La][La] = 1; ra[La] = na.map(function () { return 0; }); });
var sa = d.resolverSistema(qa, ra);
var ta = H.map(function (La, Ma) {
var Na = sa.map(function (Za) { return Za[Ma]; }), Oa = [new Array(W[0].length), new Array(W[1].length)], Pa = 0, Qa = [[], []];
var Ra = [new Array(W[0].length), new Array(W[1].length)], Sa = [new Array(W[0].length), new Array(W[1].length)];
for (O = 0; O < Y; O++) if (O % 2 === 0) Pa = Math.max(Pa, Math.abs(Na[O]));
for (R = 0; R < 2; R++) for (O = 0; O < W[R].length; O++) Qa[R][O] = Na[X[R] + 2 * O];
var Ta = new Array(_); for (O = 0; O < _; O++) Ta[O] = 0;
ca.forEach(function (Za, _a) {
var $a = Za.d.map(function (ib) { return Na[ib]; }), ab = [];
for (O = 0; O < 4; O++) { var bb = 0; for (P = 0; P < 4; P++) bb += Za.k0 * Za.kk[O][P] * $a[P]; Ta[Za.d[O]] += bb; ab.push(bb - oa[Ma][_a][O]); }
var cb = -ab[1], db = ab[3], eb = pa[Ma][_a];
Ra[Za.p][Za.e] = cb; Sa[Za.p][Za.e + 1] = db;
Oa[Za.p][Za.e] = Math.max(Oa[Za.p][Za.e] || 0, Math.abs(cb));
Oa[Za.p][Za.e + 1] = Math.max(Oa[Za.p][Za.e + 1] || 0, Math.abs(db));
if (Math.abs(eb) > 1e-12) {
var fb = -eb, gb = 0.5 + (db - cb) / (fb * Za.L * Za.L);
if (gb > 0 && gb < 1) { var hb = Math.abs(cb * (1 - gb) + db * gb + fb * Za.L * Za.L * gb * (1 - gb) / 2); Oa[Za.p][Za.e] = Math.max(Oa[Za.p][Za.e], hb); Oa[Za.p][Za.e + 1] = Math.max(Oa[Za.p][Za.e + 1], hb); }
}
});
var Ua = ma.map(function (Za) { var _a = 0; for (var $a = 0; $a < _; $a++) _a += aa[Za][$a] * Na[$a]; return _a - na[Ma][Za]; });
var Va = i(G.rigI).map(function (Za, _a) { return { y: Za, R: Math.abs(Ua[2 + _a]) }; });
var Wa = 0; Ua.forEach(function (Za) { Wa += Za; });
var Xa = { I: [], O: [] };
i(G.molasI).forEach(function (Za) { var _a = Za.k * Na[X[0] + 2 * $(0, Za.y)]; Wa -= _a; Xa.I.push({ y: Za.y, R: _a }); });
i(G.molasO).forEach(function (Za) { var _a = Za.k * Na[X[1] + 2 * $(1, Za.y)]; Wa -= _a; Xa.O.push({ y: Za.y, R: _a }); });
var Ya = [];
i(G.links).forEach(function (Za) {
if (Za > M[0] + 1e-7 || Za > M[1] + 1e-7) return;
var _a = X[1] + 2 * $(1, Za), $a = 0; i(G.molasO).forEach(function (ab) { if (X[1] + 2 * $(1, ab.y) === _a) $a += ab.k; });
Ya.push({ y: Za, F: na[Ma][_a] - Ta[_a] - $a * Na[_a] });
});
return { M: Oa, v: Qa, base: [Math.abs(Ua[0]), Math.abs(Ua[1])], anc: Va, Rm: Xa, somaAssinada: Wa, instavel: !(Pa < 100), vmax: Pa, elos: Ya, Mlo: Ra, Mhi: Sa };
});
var ua = null;
if (I) {
if (ta.length && ta[0].instavel) ua = 0;
else {
var va = []; for (O = 0; O < _; O++) if (ma.indexOf(O) < 0) va.push(O);
var wa = va.length, xa = [], ya = [];
for (O = 0; O < wa; O++) { xa.push(new Array(wa)); ya.push(new Array(wa)); for (P = 0; P < wa; P++) { xa[O][P] = aa[va[O]][va[P]] + (ka ? ka[va[O]][va[P]] : 0); ya[O][P] = ba[va[O]][va[P]]; } }
var za = d.luFatorar(xa.map(function (La) { return La.slice(); })), Aa = []; for (O = 0; O < wa; O++) Aa.push(1 + 0.37 * Math.sin(1.7 * O + 0.3));
var Ba = 0; ua = Infinity;
var Ca = function (La, Ma) { var Na = new Array(wa), Oa, Pa; for (var Qa = 0; Qa < wa; Qa++) { Oa = 0; for (Pa = 0; Pa < wa; Pa++) Oa += La[Qa][Pa] * Ma[Pa]; Na[Qa] = Oa; } return Na; };
for (var Da = 0; Da < 200; Da++) {
var Ea = Ca(ya, Aa), Fa = d.luResolver(za, Ea), Ga = 0; for (O = 0; O < wa; O++) Ga += Fa[O] * Fa[O]; Ga = Math.sqrt(Ga);
if (!(Ga > 1e-300)) { ua = Infinity; break; }
for (O = 0; O < wa; O++) Aa[O] = Fa[O] / Ga;
var Ha = Ca(xa, Aa), Ia = Ca(ya, Aa), Ja = 0, Ka = 0; for (O = 0; O < wa; O++) { Ja += Aa[O] * Ha[O]; Ka += Aa[O] * Ia[O]; }
if (!(Ka > 1e-300)) { ua = Infinity; break; }
ua = Ja / Ka; if (Da > 3 && Math.abs(ua - Ba) < 1e-10 * Math.abs(ua)) break; Ba = ua;
}
}
}
return { Y: V, nodes: W, res: ta, lambda: ua };
}
function x(G, H, I, J) {
d = J; I = I || {};
var K = c(), L = d.AN(), M = d.D88(), N = d.SEC(), O = d.PAC();
var P = G && G.linha ? G.linha : (G && G.par && G.par.linha) || "roseta", Q = P === "estribo";
var R = p(H, P), S = d.GRAV, T = d.KGF_POR_KN, U = d.kgf, V = d.kN, W = d.nkn, X = d.estadoDe, Y = d.piorEstado, Z = d.ORDEM_ESTADO;
var _ = { ok: false, sistema: "multidirecional", linha: P, verificacoes: [], reacoes: [], montantes: [], caminho: { transversais: [], longitudinais: [] }, naoVerificado: [], ressalvas: [], avisos: [], resumo: "", parametros: R, vento: null, parametrosInvalidos: [], pendencias: [] };
if (!G || !G.ok) { _.erro = "Sem modelo de andaime montado."; _.resumo = _.erro; return _; }
if (!(R.qServ > 0)) { _.erro = "qServ deve ser maior que zero."; _.resumo = _.erro; return _; }
_.parametrosInvalidos = v(R);
if (H && (H.ligacaoAxialRT === true || H.ligacaoAxialRT === "true")) _.avisos.push("ligacaoAxialRT (marca sem número) não libera mais nada: informe a capacidade AXIAL da ligação travessa–roseta em capLigAxialKgf (tabela do fabricante do locador).");
var $ = null; try { $ = O && O.obter ? O.obter(G.par.tubo) : null; } catch (kc) { $ = null; }
var aa = $ && N ? N.dePerfil($, $.forma || "tubo-circ") : null;
if (!aa || !M || !K) { _.erro = "Seção do tubo (" + (G.par && G.par.tubo) + "), NBR 8800 ou o catálogo do multidirecional indisponível."; _.resumo = _.erro; return _; }
var ba = _.naoVerificado, ca = _.ressalvas;
[["_espigaoSemJustificativa", "Espigão contínuo (espigaoRigido) pedido SEM justificativa do RT (mínimo 15 caracteres): calculado com o espigão como RÓTULA."], ["_espigaoTracaoRTSem", "espigaoTracaoRT sem justificativa (mínimo 15 caracteres): não vale — o espigão segue NÃO VERIFICADO."], ["_paraleloInternoRTSem", "paraleloInternoRT sem justificativa (mínimo 15 caracteres): não vale — o poste interno segue NÃO VERIFICADO."]].forEach(function (kc) { if (R[kc[0]]) _.avisos.push(kc[1]); });
_.parametrosInvalidos.forEach(function (kc) { _.avisos.push("Parâmetro «" + kc.chave + "» inválido: " + kc.motivo + " — as verificações que dependem dele ficam NÃO VERIFICADAS."); });
var da = 200000, ea = 77000, fa = R.fy > 0 ? R.fy : 235, ga = { id: "tubo", fy: fa, fu: Math.max(R.fu, fa) };
var ha = M.flexao(aa, ga, da, ea, 1, 1, "x").MRd, ia = aa.Wx * fa / 1e6, ja = da * 1e3 * aa.Ix * 1e-12, ka = 3.70 * S / 1000;
var la = {};
function ma(kc) { var lc = j(kc, 4); if (!la[lc]) la[lc] = M.compressao(aa, ga, da, ea, { Lx: kc, Ly: kc, Lz: kc }, "pilar"); return la[lc]; }
var na = K.linhaDe(P), oa = na.pecas, pa = K.achar;
var qa = G.medidas, ra = G.niveis, sa = ra.length - 1, ta = qa.largura, ua = G.postes, va = G.barras;
var wa = {}; va.forEach(function (kc) { wa[kc.id] = kc; });
function xa(kc, lc) { var mc = null, nc = 0.05; ua.forEach(function (oc) { var pc = l(oc.x - kc, oc.z - lc); if (pc < nc) { nc = pc; mc = oc.key; } }); return mc; }
var ya = {}; ua.forEach(function (kc) { ya[kc.key] = kc; });
var za = !!(G.par && G.par.tela), Aa = qa.guardaReal || 1.0, Ba = !G.ancoragens.length;
var Ca = 0; va.forEach(function (kc) { Ca = Math.max(Ca, kc.a[1], kc.b[1]); }); G.pranchas.forEach(function (kc) { Ca = Math.max(Ca, kc.yTopo || 0); });
var Da = ra.filter(function (kc) { return kc.k >= 1 && kc.piso; }).map(function (kc) { return kc.k; }).sort(function (kc, lc) { return lc - kc; });
var Ea = {}, Fa = String(R.pisosCarregados || "topo+50").toLowerCase();
Da.forEach(function (kc, lc) { Ea[kc] = Fa === "todos" ? 1 : (lc === 0 ? 1 : (lc === 1 && Fa !== "topo" ? 0.5 : 0)); });
function Ga(kc) { return Ea[kc] || 0; }
function Ha(kc) { var lc = 0, mc = Infinity; for (var nc = 0; nc <= sa; nc++) { var oc = Math.abs(ra[nc].y - kc); if (oc < mc - 1e-9) { mc = oc; lc = nc; } } return lc; }
function Ia(kc) { var lc = 0; va.forEach(function (mc) { if (mc.papel === "poste" && mc.poste === kc) lc = Math.max(lc, mc.a[1], mc.b[1]); }); return lc; }
var Ja = {}, Ka = {};
G.estacoes.forEach(function (kc) { Ja[kc.I] = xa(kc.pi[0], kc.pi[1]); Ja[kc.O] = xa(kc.pe[0], kc.pe[1]); Ka[kc.id] = kc; });
var La = {}; G.celulas.forEach(function (kc) { La[kc.id] = kc; });
var Ma = {};
function Na(kc, lc) { if (kc && kc.pesoKg != null) return kc.pesoKg; if (lc) Ma[lc] = true; return null; }
function Oa(kc) {
if (kc.papel === "poste") return pa(oa.poste, "L", kc.L);
if (kc.papel === "travessa" || kc.papel === "transversal" || kc.papel === "guarda" || kc.papel === "intermediaria") return pa(oa.travessa, "vao", kc.L);
if (kc.papel === "diagonal" || kc.papel === "diagonalTransv") { var lc = null; oa.diagonal.forEach(function (mc) { if (mc.cod && mc.cod === kc.codCat) lc = mc; }); return lc; }
if (kc.papel === "ancoragem") return kc.cod === "ganchoCurto" ? oa.ganchoCurto : (kc.cod === "ganchoLongo" ? oa.ganchoLongo : null);
return null;
}
function Pa(kc) {
var lc = Oa(kc);
if (kc.papel === "ancoragem" && kc.cod === "tubo") return 3.70 * kc.L * S / 1000;
var mc = Na(lc, kc.papel);
if (mc == null) mc = 3.70 * kc.L;
return mc * S / 1000;
}
function Qa(kc) {
var lc = null;
if (kc.tipo === "alcapao") { lc = oa.pisoAlcapao.length === 1 ? oa.pisoAlcapao[0] : null; if (!lc) oa.pisoAlcapao.forEach(function (nc) { if (Math.abs(nc.medidas.L - kc.L) < 1e-6) lc = nc; }); }
else lc = na.motor.pisoModo === "n32" ? pa(oa.piso, "L", kc.L) : (function () { var nc = null; oa.piso.forEach(function (oc) { if (Math.abs(oc.medidas.larg - kc.larg) < 1e-6 && Math.abs(oc.medidas.L - kc.L) < 1e-6) nc = oc; }); return nc; })();
var mc = Na(lc, "piso"); return { item: lc, kN: mc == null ? 0 : mc * S / 1000 };
}
var Ra = R.categoria || "I", Sa = R.telaSombreamento != null ? R.telaSombreamento : 0.75, Ta = R.s3Temporaria && R.s3Justificativa.length > 0, Ua = Ta ? 5 : 3;
var Va = R.cfTela != null && R.cfTela > 0 ? R.cfTela : d.cfTelaDeFi(Sa);
if (R.categoria == null || (za && R.telaSombreamento == null && R.cfTela == null)) _.pendencias.push("categoria/tela não informadas — usando o pior caso (categoria " + Ra + ", sombreamento da tela " + j(Sa, 2) + ", cf " + j(Va, 2) + "); informe para um andaime mais leve.");
if (Ta) _.pendencias.push("S3 = 0,83 (NBR 6123:2023 Tabela 4, grupo 5) por decisão do responsável técnico — justificativa: " + R.s3Justificativa);
else if (R.s3Temporaria) _.pendencias.push("S3 = 1,00 mantido: s3Temporaria sem justificativa do RT não vale (o 0,83 exige justificativa escrita).");
i(G.pendencias).forEach(function (kc) { _.pendencias.push(kc); });
var Wa = d.ventoDe(R, Ra, Ua); _.vento = Wa;
function Xa(kc) { return Wa.ok ? Wa.qDe(kc) : 0; }
var Ya = (function () {
var kc = 0, lc = G.tubo.D, mc = 0; G.trechos.forEach(function (oc) { mc += oc.L; });
va.forEach(function (oc) { if (/^(poste|travessa|guarda|intermediaria|diagonal)$/.test(oc.papel)) kc += lc * oc.L; });
var nc = mc * Math.max(Ca, 0.5); return k(nc > 0 ? kc / nc : 1, 0, 1);
})();
var Za = Da.length ? ra[Da[Da.length - 1]].yPiso : 0, _a = qa.alturaPiso + 2.0;
var $a = Da.map(function (kc) { return [ra[kc].yPiso, ra[kc].yPiso + Aa]; });
function ab(kc) {
if (za && kc >= Za && kc <= _a) return Va;
for (var lc = 0; lc < $a.length; lc++) if (kc >= $a[lc][0] && kc <= $a[lc][1]) return Va;
return R.caTubo * Ya;
}
function bb(kc, lc) {
var mc = Math.max(1, Math.ceil((lc - kc) / 0.25)), nc = (lc - kc) / mc, oc = 0, pc = 0;
for (var qc = 0; qc < mc; qc++) { var rc = kc + (qc + 0.5) * nc, sc = Xa(rc) * ab(rc) * nc; oc += sc; pc += sc * rc; }
return { f: oc, m: pc };
}
var cb = [];
function db(kc, lc, mc, nc) { var oc = { id: kc, tipo: lc, pecas: [], titulo: mc, formula: "", valores: {}, texto: "", solicitante: "", resistente: "", uso: null, estado: "nao_verificado", fonte: nc, confirmarRT: [], ressalvas: [], porPeca: {}, corrigir: [] }; cb.push(oc); return oc; }
function eb(kc, lc, mc, nc) { if (!kc.porPeca[lc]) kc.pecas.push(lc); var oc = kc.porPeca[lc]; if (!oc) kc.porPeca[lc] = { uso: mc, estado: nc || X(mc) }; else { if (mc != null && (oc.uso == null || mc > oc.uso)) oc.uso = mc; oc.estado = Y(oc.estado, nc || X(mc)); } }
function fb(kc) {
var lc = null, mc = "ok", nc = Object.keys(kc.porPeca);
if (!nc.length) { kc.estado = "nao_verificado"; return kc; }
nc.forEach(function (oc) { var pc = kc.porPeca[oc]; if (pc.uso != null && (lc == null || pc.uso > lc)) lc = pc.uso; mc = Y(mc, pc.estado); });
kc.uso = lc; kc.estado = mc === "ok" && lc == null ? "nao_verificado" : mc;
return kc;
}
function gb(kc, lc) { var mc = X(kc); return mc === "ok" || mc === "nao_verificado" ? "nao_verificado" : mc; }
var hb = {};
va.forEach(function (kc) {
if ((kc.papel !== "transversal" && kc.papel !== "travessa") || kc.topo) return;
var lc = xa(kc.a[0], kc.a[2]), mc = xa(kc.b[0], kc.b[2]); if (!lc || !mc || lc === mc) return;
hb[kc.nivel + "|" + (lc < mc ? lc + "|" + mc : mc + "|" + lc)] = kc;
});
function ib(kc, lc, mc) { return hb[kc + "|" + (lc < mc ? lc + "|" + mc : mc + "|" + lc)] || null; }
var jb = {};
var kb = {};
var lb = [];
function mb(kc) { if (!jb[kc.id]) jb[kc.id] = { b: kc, k: kc.nivel, ptsG: [], ptsQ: [], segG: [], segQ: [] }; return jb[kc.id]; }
G.pranchas.forEach(function (kc) {
var lc = La[kc.celula], mc = kc.nivel; if (!lc) return;
var nc = Qa(kc), oc = R.qServ, pc = oc * kc.larg * kc.L / 2, qc = nc.kN / 2;
kb[kc.id] = { pr: kc, item: nc.item, pesoKN: nc.kN };
[[lc.nos[0], lc.nos[3], kc.a], [lc.nos[1], lc.nos[2], kc.b]].forEach(function (rc) {
var sc = Ja[rc[0]], tc = Ja[rc[1]], uc = sc && tc ? ib(mc, sc, tc) : null;
if (!uc) { if (lb.indexOf(kc.id) < 0) lb.push(kc.id); return; }
var vc = l(uc.b[0] - uc.a[0], uc.b[2] - uc.a[2]) || 1, wc = (uc.b[0] - uc.a[0]) / vc, xc = (uc.b[2] - uc.a[2]) / vc;
var yc = k((rc[2][0] - uc.a[0]) * wc + (rc[2][2] - uc.a[2]) * xc, 0, vc), zc = mb(uc);
if (kc.tipo === "alcapao") { var Ac = k(yc - kc.larg / 2, 0, vc), Bc = k(yc + kc.larg / 2, 0, vc); zc.segG.push({ x0: Ac, x1: Bc, w: qc / kc.larg }); zc.segQ.push({ x0: Ac, x1: Bc, w: pc / kc.larg }); }
else { zc.ptsG.push({ x: yc, P: qc }); zc.ptsQ.push({ x: yc, P: pc }); }
});
});
var nb = {};
va.forEach(function (kc) {
if (!(jb[kc.id] || kc.papel === "transversal")) return;
var lc = mb(kc), mc = kc.L, nc = Pa(kc) / mc;
var oc = [{ w: nc, pts: lc.ptsG, wSeg: lc.segG }, { pts: lc.ptsQ, wSeg: lc.segQ }];
var pc = d.viga({ x0: 0, x1: mc, apoios: [0, mc], EI: ja, h: 0.1 }, oc);
var qc = 0, rc = 0, sc = 0; for (var tc = 0; tc < pc[0].X.length; tc++) { qc = Math.max(qc, Math.abs(1.25 * pc[0].M[tc] + 1.5 * pc[1].M[tc])); rc = Math.max(rc, Math.abs(pc[0].M[tc] + pc[1].M[tc])); sc = Math.max(sc, Math.abs(pc[0].v[tc] + pc[1].v[tc])); }
nb[kc.id] = { b: kc, cg: lc, r: pc, Md: qc, Ms: rc, delta: sc, RG: pc[0].R, RQ: pc[1].R, L: mc, wb: nc };
});
var ob = [], pb = []; for (var qb = 0; qb <= sa; qb++) { ob.push({}); pb.push({}); }
function rb(kc, lc, mc, nc) { if (mc == null) return; kc[lc][mc] = (kc[lc][mc] || 0) + nc; }
function sb(kc, lc) { return kc < 0 ? 0 : (ob[kc][lc] || 0); }
function tb(kc, lc) { return kc < 0 ? 0 : Ga(kc) * (pb[kc][lc] || 0); }
Object.keys(nb).forEach(function (kc) {
var lc = nb[kc], mc = lc.b, nc = xa(mc.a[0], mc.a[2]), oc = xa(mc.b[0], mc.b[2]);
rb(ob, mc.nivel, nc, lc.RG[0]); rb(ob, mc.nivel, oc, lc.RG[1]); rb(pb, mc.nivel, nc, lc.RQ[0]); rb(pb, mc.nivel, oc, lc.RQ[1]);
});
va.forEach(function (kc) {
if (kc.papel === "poste" || kc.papel === "transversal" || nb[kc.id]) return;
var lc = Pa(kc), mc = (kc.papel === "travessa" || kc.papel === "guarda" || kc.papel === "intermediaria") && kc.nivel != null ? kc.nivel : Ha((kc.a[1] + kc.b[1]) / 2);
rb(ob, mc, xa(kc.a[0], kc.a[2]), lc / 2); rb(ob, mc, xa(kc.b[0], kc.b[2]), lc / 2);
});
G.rodapes.forEach(function (kc) { var lc = Na(pa(oa.rodape, "L", kc.L), "rodape"); if (lc == null) return; var mc = lc * S / 1000; rb(ob, k(kc.nivel, 0, sa), xa(kc.a[0], kc.a[2]), mc / 2); rb(ob, k(kc.nivel, 0, sa), xa(kc.b[0], kc.b[2]), mc / 2); });
var ub = {}; ua.forEach(function (kc) { ub[kc.key] = { barras: [], pontos: [] }; });
va.forEach(function (kc) { if (kc.papel === "poste" && kc.poste && ub[kc.poste]) ub[kc.poste].barras.push({ y0: Math.min(kc.a[1], kc.b[1]), y1: Math.max(kc.a[1], kc.b[1]), w: Pa(kc) / kc.L }); });
G.conexoes.forEach(function (kc) {
if (kc.tipo !== "espigao") return;
var lc = wa[kc.barras[0]]; if (!lc || !ub[lc.poste]) return;
var mc = Na(oa.emenda, "pino"); if (mc != null) ub[lc.poste].pontos.push({ y: kc.pos[1], w: mc * S / 1000 });
});
function vb(kc, lc) { var mc = 0, nc = ub[kc]; if (!nc) return 0; nc.barras.forEach(function (oc) { mc += Math.max(0, oc.y1 - Math.max(lc, oc.y0)) * oc.w; }); nc.pontos.forEach(function (oc) { if (oc.y >= lc - 1e-9) mc += oc.w; }); return mc; }
function wb(kc, lc, mc, nc) { var oc = mc * vb(kc, lc); for (var pc = 0; pc <= sa; pc++) if (ra[pc].y > lc + 1e-9) oc += mc * sb(pc, kc) + nc * tb(pc, kc); return oc; }
var xb = function () { return Object.keys(Ma).length > 0; };
var yb = {}; (function () { var kc = Na(oa.baseRegulavel, "base"), lc = Na(oa.pecaBase, "pecaBase"); G.bases.forEach(function (mc) { yb[mc.poste] = ((kc || 0) + (lc || 0)) * S / 1000; }); })();
(function () {
var kc = db("piso_multi", "piso", "Piso metálico: carga admissível do fabricante por comprimento", "M02 p.18 tab. 01 (primária do PEMAX): 600 kgf/m² até 2,14 m · 450 até 2,48 · 300 até 3,14; 300 kgf em 0,5 m²; ADMISSÍVEL (compara com serviço, sem γ)");
kc.confirmarRT = ["o piso do locador = esta tabela (PEMAX, M02 p.18)", "carga concentrada: 1,5 kN em 0,5 × 0,5 m (EN 12811-1 classe 3, secundária) contra os 300 kgf em 0,5 m² do M02"];
var lc = db("alcapao_multi", "alcapao", "Piso com alçapão e escada: carga admissível", "M02 p.6 e p.18: a tabela de carga é do piso comum; o alçapão (PI07) não tem carga na fonte");
var mc = null, nc = null, oc = 0, pc = 0;
i(R.pontuais).forEach(function (qc) { pc = Math.max(pc, qc.P * T); });
Object.keys(kb).forEach(function (qc) {
var rc = kb[qc], sc = rc.pr;
if (sc.tipo === "alcapao") { eb(lc, qc, null, "nao_verificado"); return; }
var tc = rc.item && rc.item.cargaKgfM2 != null ? rc.item.cargaKgfM2 : null;
if (tc == null) { eb(kc, qc, null, "nao_verificado"); oc++; return; }
var uc = (rc.pesoKN * T) / (sc.L * sc.larg), vc = R.qServ * T + uc, wc = vc / tc, xc = rc.item.cargaConcentradaKgf, yc = xc > 0 ? pc / xc : null;
var zc = Math.max(wc, yc == null ? 0 : yc);
eb(kc, qc, zc, Q ? gb(zc) : undefined);
if (!mc || wc > mc.u) mc = { u: wc, dem: vc, cap: tc, L: sc.L, id: qc, pp: uc };
if (yc != null && (!nc || yc > nc.u)) nc = { u: yc, P: pc, cap: xc, id: qc };
});
if (mc) {
kc.formula = "q_dem = qServ·101,97 + peso próprio do piso / (L·0,32) [kgf/m²] ≤ carga admissível da tabela do comprimento (M02 p.18); concentrada: P ≤ 300 kgf";
kc.valores = { q_dem_kgfm2: mc.dem, q_adm_kgfm2: mc.cap, L_m: mc.L, pesoProprio_kgfm2: mc.pp, usoDistribuida: mc.u, P_concentrada_kgf: nc ? nc.P : null, P_adm_kgf: nc ? nc.cap : null, usoConcentrada: nc ? nc.u : null };
kc.texto = "Piso " + mc.id + " (L = " + j(mc.L, 2) + " m): qServ = " + j(R.qServ, 2) + " kN/m² = " + j(R.qServ * T, 1) + " kgf/m² + peso próprio " + j(mc.pp, 1) + " = " + j(mc.dem, 1) + " kgf/m² contra " + j(mc.cap, 0) + " kgf/m² (M02 p.18): uso " + j(mc.u, 3) + "." + (nc ? " Concentrada " + j(nc.P, 0) + " kgf contra " + j(nc.cap, 0) + " kgf em 0,5 m²: uso " + j(nc.u, 3) + "." : "");
kc.solicitante = j(mc.dem, 1) + " kgf/m²"; kc.resistente = j(mc.cap, 0) + " kgf/m²";
}
if (Q) { kc.ressalvas.push("Linha ESTRIBO: o catálogo M01 não traz carga das plataformas — não verificado. Informe a carga admissível da plataforma do locador."); _.pendencias.push("Linha estribo: carga admissível da plataforma do locador (M01 não traz carga) — informe para verificar o piso."); }
if (oc) { kc.ressalvas.push(oc + " piso(s) sem carga admissível na fonte — não verificado."); }
if (Object.keys(kb).length && !mc && !oc) { }
fb(kc); if (!mc && Object.keys(kc.porPeca).length === 0) { cb.splice(cb.indexOf(kc), 1); }
if (Object.keys(lc.porPeca).length) { lc.texto = "Alçapão com escada (PI07): a tabela de carga do M02 p.18 vale para o piso comum; o alçapão não tem carga admissível na fonte. Informe a carga do alçapão do locador."; lc.solicitante = "—"; lc.resistente = "sem fonte"; lc.ressalvas.push(lc.texto); lc.formula = "sem fonte"; fb(lc); _.pendencias.push("Carga admissível do piso com alçapão (PI07): o M02 não traz — informe a do locador."); } else cb.splice(cb.indexOf(lc), 1);
})();
(function () {
var kc = db("transversal_multi", "transversal", "Transversal (recebe os pisos): flexão e flecha", "NBR 8800:2008 5.4 (tubo circular, G.2.3); flecha L/200 (confirmarRT); (b) mAdmTravessaKgfm = 68 kgf·m (M04, projeto de terceiro, secundária); cunha = rótula (biapoiada)");
kc.confirmarRT = ["limite de flecha L/200 da transversal", "momento admissível da travessa 68 kgf·m (M04, projeto de terceiro)", "cunha = rótula (conservador)", "seção da travessa = tubo Ø48,3 × 3,0 (o catálogo não dá a parede da travessa)"];
var lc = null;
Object.keys(nb).forEach(function (mc) {
var nc = nb[mc], oc = nc.b; if (oc.papel !== "transversal") return;
var pc = nc.Md / ha, qc = nc.delta / (nc.L / R.flechaTuboRel), rc = R.mAdmTravessaKgfm != null ? (nc.Ms * T) / R.mAdmTravessaKgfm : null, sc = Math.max(pc, qc, rc == null ? 0 : rc);
eb(kc, mc, sc, Q ? gb(sc) : undefined);
if (!lc || sc > lc.u) lc = { u: sc, uM: pc, uF: qc, uB: rc, Md: nc.Md, Ms: nc.Ms, delta: nc.delta, L: nc.L, id: mc, k: oc.nivel, RG: nc.RG[0], RQ: nc.RQ[0] };
});
if (!lc) { cb.splice(cb.indexOf(kc), 1); return; }
kc.formula = "viga biapoiada nas duas rosetas (cunha = rótula) com as reações dos pisos; (a) Msd = máx|1,25·M_G + 1,5·M_Q| ≤ MRd; δ(G+Q) ≤ L/" + R.flechaTuboRel + "; (b) M_serviço ≤ mAdm";
kc.valores = { vao_m: lc.L, Msd_kNm: lc.Md, MRd_kNm: ha, Mserv_kNm: lc.Ms, Mserv_kgfm: lc.Ms * T, mAdm_kgfm: R.mAdmTravessaKgfm, delta_m: lc.delta, deltaLim_m: lc.L / R.flechaTuboRel, usoFlexao: lc.uM, usoFlecha: lc.uF, usoAdmissivel: lc.uB, nivel: lc.k, RG_kN: lc.RG, RQ_kN: lc.RQ };
kc.texto = "Transversal " + lc.id + " (nível " + lc.k + "), vão " + j(lc.L, 2) + " m, reação do piso G = " + j(lc.RG, 3) + " kN e Q = " + j(lc.RQ, 3) + " kN por ponta: (a) Msd = " + j(lc.Md, 3) + " kN·m ≤ MRd = " + j(ha, 3) + " kN·m (uso " + j(lc.uM, 3) + "); flecha " + j(lc.delta * 1000, 1) + " mm ≤ " + j(lc.L / R.flechaTuboRel * 1000, 1) + " mm (uso " + j(lc.uF, 3) + ")" +
(lc.uB != null ? "; (b) M de serviço = " + j(lc.Ms * T, 1) + " kgf·m ≤ " + j(R.mAdmTravessaKgfm, 0) + " kgf·m (M04): uso " + j(lc.uB, 3) : "") + ". Referência de OUTRO fabricante (Layher LW, S01 p.16, só para comparar, não governa): travessa de 0,73 m admite 29,2 kN/m e 10,1 kN no meio.";
kc.solicitante = "Msd = " + j(lc.Md, 3) + " kN·m; δ = " + j(lc.delta * 1000, 1) + " mm"; kc.resistente = "MRd = " + j(ha, 3) + " kN·m; δlim = " + j(lc.L / R.flechaTuboRel * 1000, 1) + " mm" + (R.mAdmTravessaKgfm != null ? "; Madm = " + j(R.mAdmTravessaKgfm, 0) + " kgf·m" : "");
if (R.mAdmTravessaKgfm == null) kc.ressalvas.push(Q ? "Linha estribo: sem momento admissível da travessa de fonte — só a NBR 8800 do tubo." : "mAdmTravessaKgfm não informado — só a NBR 8800 do tubo.");
if (Q) kc.ressalvas.push("Linha estribo: a seção da travessa do estribo não consta do M01; calculada como o tubo Ø48,3 × 3,0 do poste (confirmarRT) e sem peso de fonte — nunca verde.");
fb(kc);
})();
(function () {
var kc = db("no_cunha", "no_cunha", "Ligação travessa–roseta (cunha): carga vertical por ponta", "capNoKgf do fabricante do locador: NENHUMA fonte pública (PESQUISA-MULTI-WEB §2.4 «não achei»); a Layher S01 p.60 só dá a ligação da diagonal de escoramento");
kc.confirmarRT = ["capNoKgf (tabela do fabricante do locador)"];
var lc = null, mc = R.capNoKgf != null ? V(R.capNoKgf) : null;
G.conexoes.forEach(function (nc) {
if (nc.tipo !== "cunha") return;
var oc = wa[nc.barras[0]]; if (!oc || (oc.papel !== "transversal" && oc.papel !== "travessa")) return;
var pc = nb[oc.id], qc = l(nc.pos[0] - oc.a[0], nc.pos[2] - oc.a[2]) < 0.02 ? 0 : 1, rc, sc;
if (pc) { rc = pc.RG[qc]; sc = pc.RQ[qc]; } else { rc = Pa(oc) / 2; sc = 0; }
var tc = rc + sc, uc = mc != null ? tc / mc : null;
eb(kc, nc.id, uc, mc != null ? (Q ? gb(uc) : undefined) : "nao_verificado");
if (!lc || tc > lc.R) lc = { R: tc, u: uc, id: nc.id, bar: oc.id, nivel: oc.nivel };
});
if (!lc) { cb.splice(cb.indexOf(kc), 1); return; }
kc.formula = "V = reação de serviço (G + Q) de cada ponta da travessa/transversal na roseta ≤ capNoKgf";
kc.valores = { V_kN: lc.R, V_kgf: U(lc.R), capNoKgf: R.capNoKgf, uso: lc.u };
kc.solicitante = W(lc.R); kc.resistente = R.capNoKgf != null ? j(R.capNoKgf, 0) + " kgf" : "capNoKgf não informado";
if (mc == null) {
kc.texto = "A maior reação vertical numa ligação é " + W(lc.R) + " (" + lc.bar + ", nível " + lc.nivel + "). Sem a carga admissível da ligação travessa–roseta do fabricante do locador (nenhuma fonte pública) a ligação NÃO É VERIFICADA.";
kc.ressalvas.push("Informe a carga admissível da ligação travessa–roseta da tabela do fabricante do locador (campo capNoKgf)."); _.pendencias.push("Informe a carga admissível da ligação travessa–roseta da tabela do fabricante do locador (campo capNoKgf): sem ela a ligação fica NÃO VERIFICADA e o cartão não fica verde.");
} else kc.texto = "A maior reação vertical numa ligação é " + W(lc.R) + " contra capNoKgf = " + j(R.capNoKgf, 0) + " kgf (" + j(mc, 2) + " kN): uso " + j(lc.u, 3) + ".";
fb(kc);
if (mc == null) kc.estado = "nao_verificado";
})();
var zb = va.filter(function (kc) { return kc.papel === "guarda" || kc.papel === "intermediaria"; });
var Ab = Da.slice().sort(function (kc, lc) { return kc - lc; });
var Bb = {};
zb.forEach(function (kc) { Bb[kc.nivel + "|" + (kc.papel === "guarda" ? "g" : "i")] = kc.a[1]; });
var Cb = { g: R.guardaKgfM * S / 1000, i: R.intermKgfM * S / 1000 };
var Db = {}; G.ancoragens.forEach(function (kc) { (Db[kc.poste] = Db[kc.poste] || []).push(kc); });
function Eb(kc, lc) { return i(Db[kc]).filter(function (mc) { return lc == null || mc.trecho == null || mc.trecho === lc; }); }
var Fb = {}; G.estacoes.forEach(function (kc) { (Fb[kc.trecho] = Fb[kc.trecho] || []).push(kc); });
Object.keys(Fb).forEach(function (kc) { Fb[kc].sort(function (lc, mc) { return lc.s - mc.s; }); });
var Gb = {};
G.ancoragens.forEach(function (kc) { var lc = m(kc.y); if (!Gb[lc]) Gb[lc] = { y: kc.y, topo: !!kc.topo }; if (!kc.topo) Gb[lc].topo = false; });
var Hb = Object.keys(Gb).map(function (kc) { return Gb[kc]; }).sort(function (kc, lc) { return kc.y - lc.y; });
function Ib(kc, lc, mc) { return Eb(kc, mc).some(function (nc) { return Math.abs(nc.y - lc) < 0.02; }); }
function Jb(kc, lc) { var mc = []; i(Fb[kc]).forEach(function (nc) { var oc = Ja[nc.I]; if (oc && Ib(oc, lc, kc)) mc.push(nc.s); }); return mc; }
function Kb(kc, lc) {
if (!R.cunhaContinua) return 0;
var mc = null, nc = null;
Jb(kc.trecho, lc).forEach(function (oc) { if (oc < kc.s - 1e-6 && (mc == null || kc.s - oc < mc)) mc = kc.s - oc; if (oc > kc.s + 1e-6 && (nc == null || oc - kc.s < nc)) nc = oc - kc.s; });
if (mc != null && nc != null) return 3 * ja * (mc + nc) / (mc * mc * nc * nc);
if (mc != null) return 3 * ja / Math.pow(mc, 3);
if (nc != null) return 3 * ja / Math.pow(nc, 3);
return 0;
}
var Lb = {}; va.forEach(function (kc) { if (kc.papel === "diagonalTransv" && kc.estacao != null) (Lb[kc.estacao] = Lb[kc.estacao] || []).push(kc); });
function Mb(kc, lc) {
var mc = i(Lb[kc]).slice().sort(function (xc, yc) { return Math.min(xc.a[1], xc.b[1]) - Math.min(yc.a[1], yc.b[1]); }); if (!mc.length) return 0;
var nc = Math.min(mc[0].a[1], mc[0].b[1]); if (nc > ra[0].y + 0.05) return 0;
var oc = nc, pc = da * 1e3, qc = aa.A * 1e-6, rc = qc * ta * ta / 2, sc = 0, tc = 0;
for (var uc = 0; uc < mc.length; uc++) { var vc = Math.min(mc[uc].a[1], mc[uc].b[1]), wc = Math.max(mc[uc].a[1], mc[uc].b[1]); if (vc > oc + 0.05) break; oc = Math.max(oc, wc); tc = oc; }
if (lc > tc + 0.05) return 0;
sc = lc * lc * lc / (3 * pc * rc);
mc.forEach(function (xc) { var yc = Math.min(xc.a[1], xc.b[1]), zc = Math.max(xc.a[1], xc.b[1]); if (yc > lc + 0.05) return; var Ac = Math.min(zc, lc) - yc, Bc = Math.sqrt(ta * ta + Ac * Ac); if (Ac > 0.05) sc += Bc * Bc * Bc / (pc * qc * ta * ta); });
return 1 / sc;
}
var Nb = {};
G.conexoes.forEach(function (kc) { if (kc.tipo !== "espigao") return; var lc = wa[kc.barras[0]]; if (lc && lc.poste) (Nb[lc.poste] = Nb[lc.poste] || []).push(kc.pos[1]); });
var Ob = {};
(function () {
G.estacoes.forEach(function (kc) {
var lc = Ja[kc.I], mc = Ja[kc.O]; if (!lc || !mc) return;
var nc = 0; G.celulas.forEach(function (oc) { if (oc.trecho !== kc.trecho) return; if (Math.abs(oc.s1 - kc.s) < 2e-3 || Math.abs(oc.s0 - kc.s) < 2e-3) nc += oc.L / 2; });
Ob[kc.id] = { e: kc, kI: lc, kO: mc, bTrib: Math.max(nc, 0.2) };
});
})();
function Pb(kc, lc, mc, nc, oc) {
var pc = 0, qc = 0;
zb.forEach(function (rc) {
if (rc.nivel !== nc || (rc.papel === "guarda" ? "g" : "i") !== oc) return;
var sc = xa(rc.a[0], rc.a[2]), tc = xa(rc.b[0], rc.b[2]); if (sc !== lc && tc !== lc) return;
var uc = Cb[oc] * rc.L / 2;
if (rc.trecho === kc && !rc.cabeceira && rc.linha === mc) pc += uc; else qc += uc;
});
return { plano: pc, fora: qc, vet: Math.sqrt(pc * pc + qc * qc) };
}
function Qb(kc) {
var lc = kc.e, mc = Ia(kc.kI), nc = Ia(kc.kO), oc = []; kc.linkBar = {};
va.forEach(function (Ic) {
if (Ic.papel !== "transversal" && Ic.papel !== "transversalTopo" && Ic.papel !== "travessa" && Ic.papel !== "guarda" && Ic.papel !== "intermediaria") return;
var Jc = xa(Ic.a[0], Ic.a[2]), Kc = xa(Ic.b[0], Ic.b[2]); if (!((Jc === kc.kI && Kc === kc.kO) || (Jc === kc.kO && Kc === kc.kI))) return;
var Lc = Ic.a[1]; if (Lc <= Math.min(mc, nc) + 1e-6 && oc.every(function (Mc) { return Math.abs(Mc - Lc) > 1e-6; })) { oc.push(Lc); kc.linkBar[m(Lc)] = Ic; }
});
var pc = [], qc = [];
if (!R.espigaoRigido) { i(Nb[kc.kI]).forEach(function (Ic) { if (Ic > 1e-6 && Ic < mc - 1e-6) pc.push(Ic); }); i(Nb[kc.kO]).forEach(function (Ic) { if (Ic > 1e-6 && Ic < nc - 1e-6) qc.push(Ic); }); }
var rc = Eb(kc.kI, lc.trecho).map(function (Ic) { return Ic.y; }).filter(function (Ic, Jc, Kc) { return Kc.indexOf(Ic) === Jc; }), sc = [], tc = [], uc = [];
Hb.forEach(function (Ic) {
if (Ib(kc.kI, Ic.y, lc.trecho) || Ic.y > Math.min(mc, nc) + 1e-6) return;
var Jc = Kb(lc, Ic.y); if (!(Jc > 0)) return;
if (!Ic.topo) sc.push({ y: Ic.y, k: Jc });
tc.push({ y: Ic.y, k: Jc });
});
ra.forEach(function (Ic) { var Jc = Mb(lc.id, Ic.y); if (Jc > 0) uc.push({ y: Ic.y, k: Jc }); });
var vc = [], wc = [], xc = Math.max(1, Math.ceil(Math.max(mc, nc) / 0.25)), yc = Math.max(mc, nc) / xc;
if (Wa.ok) for (var zc = 0; zc < xc; zc++) { var Ac = (zc + 0.5) * yc; if (Ac < nc) vc.push({ y0: zc * yc, y1: (zc + 1) * yc, w: Xa(Ac) * ab(Ac) * kc.bTrib }); if (Ac < mc) wc.push({ y0: zc * yc, y1: (zc + 1) * yc, w: Xa(Ac) * R.caTubo * Ya * kc.bTrib }); }
var Bc = [{ wO: vc, wI: wc }], Cc = [];
kc.Fw = 0; vc.concat(wc).forEach(function (Ic) { kc.Fw += Ic.w * (Ic.y1 - Ic.y0); });
Ab.forEach(function (Ic) { ["g", "i"].forEach(function (Jc) { var Kc = Bb[Ic + "|" + Jc]; if (Kc == null) return; Cc.push({ kp: Ic, t: Jc, lado: "O", ci: Bc.length, y: Math.min(Kc, nc) }); Bc.push({ ptO: [{ y: Math.min(Kc, nc), P: 1 }] }); Cc.push({ kp: Ic, t: Jc, lado: "I", ci: Bc.length, y: Math.min(Kc, mc) }); Bc.push({ ptI: [{ y: Math.min(Kc, mc), P: 1 }] }); }); });
var Dc = [function (Ic) { return d.num(wb(kc.kI, Ic, 1.25, 1.5), 0); }, function (Ic) { return d.num(wb(kc.kO, Ic, 1.25, 1.5), 0); }];
var Ec = []; for (var Fc = 0; Fc <= Math.max(mc, nc) + 1e-6; Fc += 0.25) Ec.push(Math.round(Dc[0](Fc) * 1e5), Math.round(Dc[1](Fc) * 1e5));
var Gc = JSON.stringify([ja, mc, nc, oc, rc, sc, tc, uc, Bc, Ec, pc, qc]);
kc.FwO = 0; vc.forEach(function (Ic) { kc.FwO += Ic.w * (Ic.y1 - Ic.y0); });
if (f[Gc]) { kc.fem = f[Gc].fem; kc.mapa = Cc; return; }
var Hc = w({ EI: ja, h: 0.25, topI: mc, topO: nc, links: oc, rigI: rc, molasI: sc, molasO: tc, molasLamI: uc, hingesI: pc, hingesO: qc, kLink: 1e8 * ja / 0.25 }, Bc, Dc);
Hc.cfgMolas = { I: sc, O: tc, lam: uc, links: oc, rig: rc, hingesI: pc, hingesO: qc };
if (g > 400) { f = {}; g = 0; }
f[Gc] = { fem: Hc }; g++; kc.fem = Hc; kc.mapa = Cc;
}
Object.keys(Ob).forEach(function (kc) { Qb(Ob[kc]); });
function Rb(kc, lc, mc, nc) { var oc = 0; for (var pc = 0; pc < lc.length; pc++) if (lc[pc] >= mc - 1e-6 && lc[pc] <= nc + 1e-6) oc = Math.max(oc, Math.abs(kc[pc])); return oc; }
_.caminho.estacoes = Object.keys(Ob).map(function (kc) {
var lc = Ob[kc], mc = lc.fem.res[0], nc = 0; mc.Rm.I.concat(mc.Rm.O).forEach(function (oc) { nc += oc.R; });
return { id: lc.e.id, trecho: lc.e.trecho, poste_interno: lc.kI, poste_externo: lc.kO, bTrib_m: lc.bTrib, vento_aplicado_kN: lc.Fw, vento_externo_kN: lc.FwO, elos_kN: mc.elos.map(function (oc) { return { y: oc.y, F_kN: oc.F }; }), espigaoRotulado: !R.espigaoRigido && (i(lc.fem.cfgMolas && lc.fem.cfgMolas.hingesI).length + i(lc.fem.cfgMolas && lc.fem.cfgMolas.hingesO).length) > 0, base_interno_kN: mc.base[0], base_externo_kN: mc.base[1], ancoragens: mc.anc.map(function (oc) { return { y: oc.y, F_kN: oc.R }; }), longitudinais_kN: nc, molas: (lc.fem.cfgMolas || {}), longitudinaisPorNivel: mc.Rm.I.map(function (oc) { return { y: oc.y, linha: "i", R_kN: oc.R }; }).concat(mc.Rm.O.map(function (oc) { return { y: oc.y, linha: "e", R_kN: oc.R }; })), somaReacoesAssinada_kN: mc.somaAssinada, comTrelicaTransversal: Object.keys(Lb).indexOf(String(lc.e.id)) >= 0, instavel: !!mc.instavel, lambdaPerp: lc.fem.lambda };
});
Object.keys(nb).forEach(function (kc) { var lc = nb[kc]; if (lc.b.papel === "transversal") _.caminho.transversais.push({ id: kc, nivel: lc.b.nivel, s: lc.b.a[0], RG_kN: lc.RG[0] + lc.RG[1], RQ_kN: lc.RQ[0] + lc.RQ[1] }); });
var Sb = {};
Object.keys(Ob).forEach(function (kc) {
var lc = Ob[kc], mc = lc.fem;
var nc = [[lc.kI, 0, "i"], [lc.kO, 1, "e"]];
nc.forEach(function (oc) {
var pc = oc[0], qc = oc[1], rc = Sb[pc] = Sb[pc] || { Mw: [], rail: [], inst: false, lam: Infinity, estacoes: [] };
rc.estacoes.push(kc);
if (mc.res[0].instavel) rc.inst = true;
if (mc.lambda != null) rc.lam = Math.min(rc.lam, mc.lambda);
rc.Mw.push({ nodes: mc.nodes[qc], M: mc.res[0].M[qc] });
lc.mapa.forEach(function (sc) {
var tc = sc.lado === "O" ? 1 : 0, uc = nc[tc], vc = tc !== qc;
if (vc && e.semInduzido) return;
var wc = Pb(lc.e.trecho, uc[0], uc[2], sc.kp, sc.t);
if (wc.vet > 0) {
var xc = mc.nodes[qc], yc = 0, zc = Infinity; for (var Ac = 0; Ac < xc.length; Ac++) { var Bc = Math.abs(xc[Ac] - sc.y); if (Bc < zc) { zc = Bc; yc = Ac; } }
rc.rail.push({ nodes: xc, M: mc.res[sc.ci].M[qc], Mlo: mc.res[sc.ci].Mlo[qc], Mhi: mc.res[sc.ci].Mhi[qc], y: sc.y, kp: sc.kp, t: sc.t, R: vc ? 0 : wc.plano, Rvet: wc.vet, ind: vc, vU: Math.abs(mc.res[sc.ci].v[qc][yc]) });
}
});
});
});
ua.forEach(function (kc) { if (!Sb[kc.key]) Sb[kc.key] = { Mw: [], rail: [], inst: false, lam: Infinity, estacoes: [] }; });
function Tb(kc, lc, mc) {
if (e.semCm) return 1;
if (kc.y > lc + 1e-6 && kc.y < mc - 1e-6) return 1;
function nc(sc) { var tc = 0, uc = Infinity; for (var vc = 0; vc < kc.nodes.length; vc++) { var wc = Math.abs(kc.nodes[vc] - sc); if (wc < uc) { uc = wc; tc = vc; } } return tc; }
var oc = kc.Mlo ? kc.Mlo[nc(lc)] : null, pc = kc.Mhi ? kc.Mhi[nc(mc)] : null; if (oc == null || pc == null || !isFinite(oc) || !isFinite(pc)) return 1;
var qc = Math.abs(oc) <= Math.abs(pc) ? oc : pc, rc = Math.abs(oc) <= Math.abs(pc) ? pc : oc; if (!(Math.abs(rc) > 1e-12)) return 1;
return k(0.6 + 0.4 * qc / rc, 0.4, 1.0);
}
function Ub(kc, lc, mc) {
var nc = 0; i(Sb[kc] && Sb[kc].rail).forEach(function (oc) { if (oc.kp === lc && oc.t === mc) nc = Math.max(nc, oc.R * oc.vU); }); return nc;
}
var Vb = {}; va.forEach(function (kc) { if (kc.papel === "diagonal") Vb[kc.trecho] = true; });
var Wb = {}, Xb = {};
ua.forEach(function (kc) {
var lc = Ia(kc.key), mc = {}; (Sb[kc.key].estacoes || []).forEach(function (qc) { mc[Ob[qc].e.trecho] = true; });
var nc = Object.keys(mc), oc = nc.length > 0 && nc.every(function (qc) { return Vb[qc]; });
if (kc.externo && !kc.interno && oc) {
var pc = [0]; ra.forEach(function (qc) { if (qc.y < lc - 0.05) pc.push(qc.y); });
Wb[kc.key] = d.ncrColuna({ x0: 0, x1: lc, apoios: pc, molas: [], EI: ja, h: 0.25, N: function (qc) { return wb(kc.key, qc, 1.25, 1.5); } });
} else { Wb[kc.key] = Infinity; Xb[kc.key] = true; }
});
var Yb = [{ n: "Q principal + 0,6W + ψ0·guarda-corpo", gG: 1.25, gQ: 1.5, gW: 1.4 * 0.6, gP: 1.5 * R.psi0Q }, { n: "W principal sem Q (andaime parado)", gG: 1.25, gQ: 0, gW: 1.4, gP: 0 }];
var Zb = [{ n: "guarda-corpo (Q) + 0,6W", gW: 1.4 * 0.6, gP: 1.5 }, { n: "W principal sem Q", gW: 1.4, gP: 0 }];
var _b = Math.sqrt(aa.Ix / aa.A);
var $b = function (kc) {
var lc = Ia(kc), mc = [], nc = 0;
for (var oc = 0; oc <= sa; oc++) { mc.push({ j: oc, y0: nc, y1: ra[oc].y, topo: false }); nc = ra[oc].y; }
if (lc > ra[sa].y + 0.05) mc.push({ j: sa + 1, y0: ra[sa].y, y1: lc, topo: true });
return mc;
};
function ac(kc, lc) {
var mc = [lc.y0]; Eb(kc, null).forEach(function (qc) { if (qc.y > lc.y0 + 1e-6 && qc.y <= lc.y1 + 1e-6) mc.push(qc.y); }); mc.sort(function (qc, rc) { return qc - rc; });
var nc = 0; for (var oc = 0; oc + 1 < mc.length; oc++) nc = Math.max(nc, mc[oc + 1] - mc[oc]);
var pc = lc.y1 - mc[mc.length - 1]; if (pc > 0.05) nc = Math.max(nc, 2.1 * pc);
return Math.max(nc, 0.05);
}
var bc = {};
var cc = db("poste_multi", "poste", "Poste: compressão com flambagem e flexocompressão (vento, imperfeição, excentricidade da cabeça)", "NBR 8800:2008 5.5.1.2 e Anexo E (Ne por AUTOVALOR do pórtico plano da estação; χ pela rotina de AcoDim8800); NBR 8681 (2 combinações); NBR 6123:2023; (b) cargaAdmPosteKgf = 2000 kgf de serviço (M04, secundária); B1 de memória");
var dc = db("guarda_poste", "guarda_poste", "Poste sob a carga do guarda-corpo (NR-18: 90 kgf/m)", "NR-18 18.9.4.2 a) (REGRA: o travessão resiste a 90 kgf/m); o poste acima do último nó é verificado como o montante_topo do tubo-roll (N do próprio trecho, sem B1); NBR 8800 5.5.1.2");
(function () {
var kc = cc, lc = null, mc = null, nc = Wa.ok ? Yb : [Yb[0]], oc = Wa.ok ? Zb : [Zb[0]], pc = R.eCunha == null ? 0 : R.eCunha;
kc.confirmarRT = ["fy (aço do tubo do locador)", "eCunha = raio da roseta (62 mm)", "continuidade horizontal da fiada de travessas pela cunha entre as estações ancoradas (cunhaContinua; ESPEC-M3.1 §1) — sem fonte da rigidez da cunha", "cargaAdmPosteKgf (M04)", "espigão = RÓTULA (padrão; contínuo só com espigaoRigido + justificativa do RT)", "B1 (de memória)", "imperfeição 0,3 % (NBR 8800 4.9.7, de memória)", "ψ0 do guarda-corpo na combinação A (psi0Q)", "K = 2,1 do balanço (NBR 8800 Tab. E.1, de memória)"];
dc.confirmarRT = ["solução do guarda-corpo (escora, poste, ensaio)", "travessão e intermediário NÃO se somam (NR-18 18.9.4.2 a e b são itens separados): decisão do RT"];
ua.forEach(function (sc) {
var tc = sc.key, uc = Sb[tc], vc = Math.min(uc.lam, Wb[tc]), wc = $b(tc);
wc.forEach(function (xc) {
var yc = 0, zc = 0, Ac = null, Bc = Math.max(xc.y1 - xc.y0, 0.05), Cc, Dc, Ec, Fc, Gc, Hc, Ic = 0;
uc.Mw.forEach(function ($c) { yc = Math.max(yc, Rb($c.M, $c.nodes, xc.y0, xc.y1)); });
uc.rail.forEach(function ($c) { zc = Math.max(zc, $c.Rvet * Rb($c.M, $c.nodes, xc.y0, xc.y1)); });
if (xc.topo) {
var Jc = vb(tc, xc.y0 + 1e-6), Kc = ac(tc, xc), Lc = ma(Kc), Mc = Lc.NRd;
oc.forEach(function ($c) {
var ad = 1.25 * Jc, bd = R.notional * ad * Bc, cd = $c.gW * yc + $c.gP * zc + bd, dd = ad / Mc, ed = Math.min(99, dd >= 0.2 ? dd + 8 / 9 * (cd / ha) : dd / 2 + cd / ha);
if (uc.inst) ed = 99;
if (!Ac || ed > Ac.u) Ac = { u: ed, cb: $c.n, Nd: ad, NG: Jc, NQ: 0, Me: 0, Mnoc: bd, Mw: $c.gW * yc, Mg: $c.gP * zc, B1: 1, Md: cd, r: dd, NRd: Mc, nr: Lc, KL: Kc, Ne: null };
});
Dc = Ac.NG; Ec = R.cargaAdmPosteKgf != null ? (Dc * T) / R.cargaAdmPosteKgf : null;
Hc = 1.25 * Ac.NG; Gc = 1; var Nc = Hc / Mc, Oc = 1.5 * zc + Ac.Mnoc; Ic = 1.5 * zc; Fc = uc.inst ? 99 : Math.min(99, Nc >= 0.2 ? Nc + 8 / 9 * (Oc / ha) : Nc / 2 + Oc / ha);
} else {
var Pc = xc.y0, Qc = wb(tc, Pc + 1e-6, 1.25, 1.5), Rc = vc * Qc, Sc = uc.inst ? 1e3 : (Rc > 1e-9 && isFinite(Rc) ? Math.PI * Math.sqrt(ja / Rc) : 1e3), Tc = ma(Math.max(Sc, 0.05)), Uc = Tc.NRd;
var Vc = xc.j, Wc = function ($c) { return $c.gG * sb(Vc, tc) + $c.gQ * tb(Vc, tc); }, Xc = function ($c) { return xc.j >= 1 ? $c.gG * sb(xc.j - 1, tc) + $c.gQ * tb(xc.j - 1, tc) : 0; };
nc.forEach(function ($c) {
var ad = vb(tc, Pc + 1e-6), bd = 0; for (var cd = 0; cd <= sa; cd++) if (ra[cd].y > Pc + 1e-6) { ad += sb(cd, tc); bd += tb(cd, tc); }
var dd = $c.gG * ad + $c.gQ * bd, ed = pc * Math.max(Wc($c), Xc($c)), fd = R.notional * dd * Bc, gd = $c.gW * yc, hd = $c.gP * zc, id = dd >= Rc ? 99 : Math.max(1, 1 / (1 - dd / Rc)), jd = id * (ed + gd + hd + fd);
var kd = dd / Uc, ld = Math.min(99, kd >= 0.2 ? kd + 8 / 9 * (jd / ha) : kd / 2 + jd / ha);
if (uc.inst) ld = 99;
if (!Ac || ld > Ac.u) Ac = { u: ld, cb: $c.n, Nd: dd, NG: ad, NQ: bd, Me: ed, Mnoc: fd, Mw: gd, Mg: hd, B1: id, Md: jd, r: kd, NRd: Uc, nr: Tc, KL: Sc, Ne: Rc };
});
Dc = Ac.NG + Ac.NQ; Ec = R.cargaAdmPosteKgf != null ? (Dc * T) / R.cargaAdmPosteKgf : null;
Hc = 1.25 * Ac.NG + 1.5 * Ac.NQ;
var Yc = 0, Zc = 1;
uc.rail.forEach(function ($c) { var ad = $c.Rvet * Rb($c.M, $c.nodes, xc.y0, xc.y1); if (!(ad > 0)) return; var bd = Hc >= Rc ? 99 : Math.max(1, Tb($c, xc.y0, xc.y1) / (1 - Hc / Rc)); if (bd * ad > Yc) { Yc = bd * ad; Zc = bd; } });
Gc = Zc; Ic = 1.5 * Yc; var _c = Hc / Uc; Fc = uc.inst ? 99 : Math.min(99, _c >= 0.2 ? _c + 8 / 9 * (Ic / ha) : _c / 2 + Ic / ha);
}
Cc = { key: tc, sg: xc, u: Math.max(Ac.u, Ec == null ? 0 : Ec), uNBR: Ac.u, uB: Ec, c: Ac, ug: Fc, Mg1: zc, B1g: Gc, MdG: Ic };
bc[tc + "|" + xc.j] = Cc;
_.montantes.push({ poste: tc, levante: xc.j, topo: xc.topo, Lunb_m: Ac.KL, NcRd_kN: Ac.NRd, Ne_kN: Ac.Ne, lambdaCr: xc.topo ? null : vc, lambdaPerp: uc.lam, lambdaPar: Wb[tc], NG_kN: Ac.NG, NQ_kN: Ac.NQ, Nd_kN: Ac.Nd, Me_kNm: Ac.Me, Mvento_kNm: Ac.Mw, Mguarda_kNm: Ac.Mg, Mimperf_kNm: Ac.Mnoc, Md_kNm: Ac.Md, uso: Cc.u, usoNBR8800: Ac.u, usoAdmissivel: Ec, combinacao: Ac.cb, KL_m: Ac.KL, KLr: Ac.KL * 1000 / _b, B1: Ac.B1 });
if (!lc || Cc.u > lc.u) lc = Cc;
if (zc > 0 && (!mc || Fc > mc.ug)) mc = Cc;
});
});
va.forEach(function (sc) {
if (sc.papel !== "poste" || !sc.poste) return;
var tc = Math.min(sc.a[1], sc.b[1]), uc = Math.max(sc.a[1], sc.b[1]), vc = null, wc = null;
$b(sc.poste).forEach(function (yc) { if (uc > yc.y0 + 1e-9 && tc < yc.y1 - 1e-9) { var zc = bc[sc.poste + "|" + yc.j]; if (zc) { vc = vc == null ? zc.u : Math.max(vc, zc.u); if (zc.c && zc.Mg1 > 0) wc = wc == null ? zc.ug : Math.max(wc, zc.ug); } } });
var xc = X(vc);
if (Xb[sc.poste] && !R.paraleloInternoRT && xc === "ok") xc = "nao_verificado";
if (xc === "ok" && Object.keys(Ma).length && (Ma.poste || Ma.travessa || Ma.piso)) xc = "nao_verificado";
if (!Wa.ok && xc !== "falha") xc = "nao_verificado";
eb(kc, sc.id, vc, xc);
if (wc != null) eb(dc, sc.id, wc);
});
if (!lc) { cb.splice(cb.indexOf(kc), 1); cb.splice(cb.indexOf(dc), 1); return; }
var qc = lc.c;
kc.formula = "Ne = λcr·N (autovalor do pórtico plano ⟂ da estação e, no poste externo contraventado, da coluna no plano ∥; o menor) → KLeq = π√(EI/Ne) → Nc,Rd = χ·Ag·fy/γa1; Md = B1·(eCunha·R + γW·Mvento + ψ0·1,5·Mguarda + 0,003·Nd·L); Nd/Nc,Rd + 8/9·Md/MRd ≤ 1 (5.5.1.2); pior das 2 combinações da NBR 8681; acima do último nó: Nd do próprio trecho, sem B1 (montante_topo); (b) N serviço ≤ cargaAdmPosteKgf";
kc.valores = { poste: lc.key, trecho: lc.sg.topo ? "acima do último nó" : "levante " + lc.sg.j, KL_m: qc.KL, KLr: qc.KL * 1000 / _b, chi: qc.nr.chi, NcRd_kN: qc.NRd, NSd_kN: qc.Nd, NserG_kN: qc.NG, NserQ_kN: qc.NQ, Me_kNm: qc.Me, Mvento_kNm: qc.Mw, Mguarda_kNm: qc.Mg, Mimperf_kNm: qc.Mnoc, Md_kNm: qc.Md, MRd_kNm: ha, B1: qc.B1, razaoN: qc.r, usoNBR8800: lc.uNBR, usoAdmissivel: lc.uB, combinacao: qc.cb, Ne_kN: qc.Ne };
kc.texto = "Poste " + lc.key + " (" + kc.valores.trecho + "), combinação «" + qc.cb + "»: " + (qc.Ne == null ? "trecho acima do último nó (N do próprio trecho, sem B1), KL = " + j(qc.KL, 2) + " m" : "Ne = " + W(qc.Ne) + " (KLeq = " + j(qc.KL, 2) + " m)") + ", χ = " + j(qc.nr.chi, 3) + "; Nc,Rd = " + W(qc.NRd) + "; G = " + j(qc.NG, 2) + " kN, Q = " + j(qc.NQ, 2) + " kN → Nd = " + j(qc.Nd, 2) + " kN; Md = B1·(e·R + Mvento + Mguarda + Mimperf.) = " + j(qc.B1, 3) + "·(" + j(qc.Me, 3) + " + " + j(qc.Mw, 3) + " + " + j(qc.Mg, 3) + " + " + j(qc.Mnoc, 3) + ") = " + j(qc.Md, 3) + " kN·m (MRd = " + j(ha, 3) + " kN·m); uso NBR 8800 = " + j(lc.uNBR, 3) +
(lc.uB != null ? "; (b) N de serviço " + j(U(qc.NG + qc.NQ), 0) + " kgf ≤ " + j(R.cargaAdmPosteKgf, 0) + " kgf (M04): uso " + j(lc.uB, 3) : "") + ". Referência de outro fabricante (Layher, só para comparar): TG 60 admite até 6 t por montante (S04); Modex 3,5–4,0 t (S10); nenhum governa.";
kc.solicitante = j(qc.Nd, 2) + " kN (" + j(U(qc.Nd), 0) + " kgf), Md = " + j(qc.Md, 3) + " kN·m"; kc.resistente = "Nc,Rd = " + j(qc.NRd, 2) + " kN; MRd = " + j(ha, 3) + " kN·m" + (R.cargaAdmPosteKgf != null ? "; " + j(R.cargaAdmPosteKgf, 0) + " kgf (serviço)" : "");
if (qc.KL < 900 && qc.KL * 1000 / _b > 200) kc.ressalvas.push("KL/r = " + j(qc.KL * 1000 / _b, 0) + " > 200 no pior trecho (NBR 8800 5.3.4): o KLeq vem do autovalor λ·N — informado, não usado como critério (B2 da revisão nº 1).");
if (!Wa.ok) { kc.ressalvas.push("Sem V0 o vento (a maior parcela do momento) não entra: poste NÃO VERIFICADO — " + Wa.motivo); ba.push("Poste: sem V0 o vento não entra — estado não verificado. " + Wa.motivo); }
if (R.espigaoRigido) kc.ressalvas.push("O espigão (emenda) é tratado como CONTÍNUO no Ncr e na flexão do poste — conferido pelo responsável técnico: " + String(R.espigaoJustificativa).trim());
else kc.ressalvas.push("O espigão (emenda do poste) é RÓTULA no Ncr e na flexão (padrão, sem fonte da rigidez da emenda): em cada estação a rotação do poste é liberada em toda cota de emenda. O poste continua além dos nós vizinhos, então a rótula reduz o λcr mas não o zera. Contínuo só com espigaoRigido + espigaoJustificativa do RT.");
if (R._espigaoSemJustificativa) kc.ressalvas.push("Espigão contínuo pedido SEM justificativa do RT (mínimo 15 caracteres): calculado com o espigão como RÓTULA.");
if (Xb && Object.keys(Xb).length && R.paraleloInternoRT) kc.ressalvas.push("Flambagem ∥ da linha INTERNA conferida pelo responsável técnico (diafragma do piso ou diagonal interna): " + R.paraleloInternoJustificativa);
if (Object.keys(Ma).length) kc.ressalvas.push("Peso de fonte ausente em: " + Object.keys(Ma).join(", ") + " (linha " + P + ") — usei o tubo de 3,70 kg/m onde havia barra e zero nos pisos: G subestimado, o poste não fica verde.");
if (Ba) kc.ressalvas.push("torre sem ancoragem: o sistema ainda não calcula a torre solta (AN16 do tubo-roll) — sem ancoragem não há apoio do vento: ancore ou peça cálculo do RT. O pórtico transversal diagonalizado NÃO é apoio do vento (C1).");
else if (Object.keys(Xb).length) kc.ressalvas.push("A flambagem da linha INTERNA no plano da fachada (∥) NÃO é calculada: sem diagonal no plano interno e sem diafragma de piso de fonte (C3 da revisão nº 1) — o poste interno nunca fica «ok» por este caminho; ver «vento_paralelo».");
kc.ressalvas.push(R.cunhaContinua ? "Para o vento ⟂ a fiada de travessas é tratada como viga CONTÍNUA entre as estações ancoradas — conferido pelo responsável técnico: " + String(R.cunhaContinuaJustificativa).trim() : "Para o vento ⟂ a cunha é RÓTULA (padrão, sem fonte da rigidez da ligação): cada estação vale pelas próprias ancoragens. Com a tabela do fabricante da ligação, o RT pode marcar a fiada contínua (cunhaContinua + justificativa) e a malha de ancoragem fica menos densa.");
if (R._cunhaSemJustificativa) kc.ressalvas.push("Fiada contínua pedida SEM justificativa do RT (mínimo 15 caracteres): calculado com a cunha como RÓTULA.");
kc.ressalvas.push("Peso da tela ausente (sem fonte): desprezível no poste, entraria no 1,0·G de qualquer levantamento (B6 da revisão nº 1).");
fb(kc); if (!Wa.ok) { kc.estado = "nao_verificado"; }
if (mc) {
var rc = mc;
dc.formula = "R = w·L/2 por trilho adjacente (cunha = rótula no trilho) a (altura do trilho) do chão; M = R·(resposta do pórtico da estação à carga unitária, sobre os apoios elásticos reais); Md = B1·1,5·M (B1 = 1 acima do último nó); Nd/Nc,Rd + 8/9·Md/MRd ≤ 1";
dc.valores = { poste: rc.key, trecho: rc.sg.topo ? "acima do último nó" : "levante " + rc.sg.j, Mguarda_kNm: rc.Mg1, B1: rc.B1g, MdGuarda_kNm: rc.MdG, MRd_kNm: ha, uso: rc.ug };
dc.texto = "Poste " + rc.key + " (" + dc.valores.trecho + "): guarda-corpo de 90 kgf/m (travessão) / 66 kgf/m (intermediário): M = " + j(rc.Mg1, 3) + " kN·m característico no pórtico da estação (poste acima do último nó sobre os apoios elásticos reais: elo da transversal, longitudinais e ancoragens); Md = B1·1,5·M = " + j(rc.MdG, 3) + " kN·m (B1 = Cm/(1 − Nd/Ne) = " + j(rc.B1g, 3) + ") contra MRd = " + j(ha, 3) + " kN·m: uso " + j(rc.ug, 2) + ". O Corrigir oferece vão menor.";
dc.solicitante = "Md = " + j(rc.MdG, 3) + " kN·m"; dc.resistente = "MRd = " + j(ha, 3) + " kN·m";
if (R.guardaLaudo) { fb(dc); dc.estado = Y(dc.estado === "falha" || dc.estado === "atencao" ? "atencao" : dc.estado, "atencao"); dc.ressalvas.push("Solução adotada pelo RT: guarda-corpo ensaiado, laudo nº " + R.guardaLaudo + " — o cálculo continua mostrando uso " + j(rc.ug, 2) + "; liberação só pelo laudo (atenção, nunca verde)."); }
else fb(dc);
} else cb.splice(cb.indexOf(dc), 1);
})();
var ec = db("diagonal_multi", "diagonal", "Diagonal (contraventamento): força nocional repartida e compressão do tubo", "NBR 8800:2008 5.3 (compressão do tubo da diagonal, L = peça, K = 1); força nocional 0,3 % e contenção nodal 1 % (NBR 8800 4.9.7, de memória); capDiagKgf = null (sem fonte)");
var fc = db("espigao", "espigao", "Espigão (emenda do poste): tração de levantamento", "M02 p.17 (pino trava obrigatório em toda união de postes); NBR 8681 (1,0·G − 1,4·W); capacidade do pino/espigão: SEM FONTE (a Layher S05 Tab.17 é de outro fabricante)");
(function () {
var kc = ec, lc = fc;
kc.confirmarRT = ["capDiagKgf (diagonal e ligação do fabricante do locador)", "seção da diagonal = tubo Ø48,3 × 3,0 (o catálogo não dá a parede)", "distribuição igual entre as torres", "vento ∥ à fachada conferido pelo RT (vento_paralelo)"];
lc.confirmarRT = ["capacidade do espigão/pino trava à tração (fabricante do locador)", "tração por vento ∥ nas cordas das torres (vento_paralelo)"];
var mc = va.filter(function (uc) { return uc.papel === "diagonal"; }), nc = va.filter(function (uc) { return uc.papel === "diagonalTransv"; });
var oc = [];
G.trechos.forEach(function (uc) {
var vc = null; oc.forEach(function (wc) { if (Math.abs(wc.u[0] * uc.u[1] - wc.u[1] * uc.u[0]) < 0.05) vc = wc; });
if (!vc) { vc = { u: uc.u, trechos: [], torres: {} }; oc.push(vc); }
vc.trechos.push(uc.ti);
});
mc.forEach(function (uc) { var vc = G.trechos[uc.trecho]; if (!vc) return; oc.forEach(function (wc) { if (wc.trechos.indexOf(uc.trecho) >= 0) wc.torres[m((uc.a[0] + uc.b[0]) / 2) + "|" + m((uc.a[2] + uc.b[2]) / 2)] = true; }); });
oc.forEach(function (uc) { uc.n = Object.keys(uc.torres).length; });
var pc = null, qc = null;
function rc(uc, vc, wc) {
var xc = X(uc);
return xc === "falha" ? "falha" : (vc == null ? (xc === "atencao" ? "atencao" : "nao_verificado") : X(wc));
}
mc.forEach(function (uc) {
var vc = null; oc.forEach(function (Ic) { if (Ic.trechos.indexOf(uc.trecho) >= 0) vc = Ic; });
if (!vc || vc.n < 1) { eb(kc, uc.id, null, "nao_verificado"); return; }
var wc = Math.min(uc.a[1], uc.b[1]), xc = 0, yc = 0; ua.forEach(function (Ic) { xc += wb(Ic.key, wc + 1e-6, 1.25, 1.5); yc += wb(Ic.key, wc + 1e-6, 1.25, 0); });
var zc = Math.max(R.notional * xc, R.notional * yc) / vc.n;
var Ac = l(uc.b[0] - uc.a[0], uc.b[2] - uc.a[2]), Bc = uc.Lgeom || l(Ac, uc.b[1] - uc.a[1]), Cc = zc * Bc / Math.max(Ac, 0.1), Dc = ma(uc.L), Ec = Cc / Dc.NRd, Fc = R.capDiagKgf != null ? V(R.capDiagKgf) : null, Gc = Fc != null ? Cc / Fc : null, Hc = Math.max(Ec, Gc == null ? 0 : Gc);
eb(kc, uc.id, Hc, rc(Ec, Fc, Hc));
if (!pc || Hc > pc.u) pc = { u: Hc, uT: Ec, F: Cc, Vd: zc, NRd: Dc.NRd, L: uc.L, id: uc.id, n: vc.n, tipo: "vertical" };
if (!qc || Cc > qc.F) qc = { F: Cc, Vd: zc, n: vc.n, id: uc.id, uT: Ec };
});
nc.forEach(function (uc) {
var vc = Ob[uc.estacao]; if (!vc) { eb(kc, uc.id, null, "nao_verificado"); return; }
var wc = Math.min(uc.a[1], uc.b[1]), xc = wb(vc.kI, wc + 1e-6, 1.25, 1.5) + wb(vc.kO, wc + 1e-6, 1.25, 1.5);
var yc = uc.Lgeom || l(ta, uc.b[1] - uc.a[1]), zc = R.nodalBr * xc * yc / Math.max(ta, 0.1), Ac = ma(uc.L), Bc = zc / Ac.NRd, Cc = R.capDiagKgf != null ? V(R.capDiagKgf) : null, Dc = Cc != null ? zc / Cc : null, Ec = Math.max(Bc, Dc == null ? 0 : Dc);
eb(kc, uc.id, Ec, rc(Bc, Cc, Ec));
if (!pc || Ec > pc.u) pc = { u: Ec, uT: Bc, F: zc, Vd: R.nodalBr * xc, NRd: Ac.NRd, L: uc.L, id: uc.id, n: 1, tipo: "transversal (contenção 1 %)" };
});
if (!pc) { cb.splice(cb.indexOf(kc), 1); }
else {
kc.formula = "vertical: Vd = 0,003·ΣN (máx. de A e B) / nTorres; F = Vd·L_geom/vão; transversal: F = 0,01·(N_I + N_O)·L_geom/largura; F ≤ Nc,Rd(L peça, K = 1) [e capDiagKgf, se informada]";
kc.valores = { F_kN: pc.F, F_kgf: U(pc.F), NcRd_kN: pc.NRd, L_m: pc.L, H_kN: pc.Vd, nTorres: pc.n, usoTubo: pc.uT, capDiagKgf: R.capDiagKgf, tipo: pc.tipo, vertical: qc ? { F_kN: qc.F, H_kN: qc.Vd, nTorres: qc.n, usoTubo: qc.uT, barra: qc.id } : null };
kc.texto = "Diagonal " + pc.id + " (" + pc.tipo + "): a força nocional/nodal H = " + j(pc.Vd, 3) + " kN dá F = " + W(pc.F) + " contra Nc,Rd = " + W(pc.NRd) + " (L = " + j(pc.L, 2) + " m, K = 1): uso do tubo " + j(pc.uT, 3) + ". O VENTO ∥ à fachada (arrasto de todos os pórticos e atrito na tela) NÃO é calculado — ver a verificação «vento_paralelo». " + (R.capDiagKgf == null ? "A ligação da diagonal não tem carga de fonte (capDiagKgf = null): NÃO VERIFICADA enquanto o tubo passa; se o tubo falha, falha." : "");
kc.solicitante = W(pc.F); kc.resistente = "Nc,Rd = " + W(pc.NRd);
kc.ressalvas.push("Vento ∥ à fachada (arrasto e atrito na tela) fora desta verificação: só a força nocional e a contenção nodal de 1 % (C2 da revisão nº 1 — a faixa fixa de 0,80 m foi removida).");
if (R.capDiagKgf == null) _.pendencias.push("Informe a carga axial admissível da diagonal e da ligação (capDiagKgf): sem ela a diagonal fica NÃO VERIFICADA (o tubo é verificado).");
fb(kc); if (R.capDiagKgf == null && kc.estado === "ok") kc.estado = "nao_verificado";
}
var sc = 0, tc = null;
G.conexoes.forEach(function (uc) {
if (uc.tipo !== "espigao") return; sc++;
var vc = wa[uc.barras[0]]; if (!vc || !vc.poste) return;
var wc = vc.poste, xc = uc.pos[1], yc = vb(wc, xc); for (var zc = 0; zc <= sa; zc++) if (ra[zc].y > xc + 1e-9) yc += sb(zc, wc);
if (R.espigaoTracaoRT) eb(lc, uc.id, 0, "ok"); else eb(lc, uc.id, null, "nao_verificado");
if (!tc || yc < tc.G) tc = { G: yc, key: wc, y: xc };
});
if (!sc) { cb.splice(cb.indexOf(lc), 1); }
else {
lc.formula = "T = 1,4·N_corda(vento ∥ na torre) − 1,0·G_acima: o vento ∥ não é calculado (vento_paralelo) → não verificado";
lc.valores = { G_acima_min_kN: tc ? tc.G : null, poste: tc ? tc.key : null, y_m: tc ? tc.y : null, nEmendas: sc };
lc.texto = "O espigão (emenda do poste) só tem tração de levantamento pelo vento ∥ nas cordas das torres de diagonais, que o sistema NÃO calcula (ver «vento_paralelo»): NÃO VERIFICADO. " + (Q ? "Linha estribo: a espiga NÃO tem pino trava (M01) — o RT confere a tração." : "O pino trava é obrigatório (M02 p.17, o motor já o põe); a capacidade do pino/espigão à tração não tem fonte.") + " Menor peso acima de uma emenda: " + j(tc ? tc.G : 0, 2) + " kN.";
lc.solicitante = "tração não calculada"; lc.resistente = Q ? "sem pino trava (M01)" : "capacidade do pino: sem fonte";
lc.ressalvas.push("Só o vento ∥ nas torres de diagonais gera tração nas cordas; a tração por tombamento do conjunto sem ancoragem está em «tombamento».");
if (R.espigaoTracaoRT) { lc.texto += " Conferido pelo responsável técnico (espigaoTracaoRT): " + R.espigaoTracaoJustificativa; lc.resistente = "conferido pelo RT"; lc.confirmarRT.push("capacidade do pino/espigão à tração conferida pelo RT: " + R.espigaoTracaoJustificativa); }
else if (!Q) { _.pendencias.push("Capacidade do espigão/pino trava à tração: sem fonte — informe a do fabricante do locador e registre espigaoTracaoRT + justificativa do RT."); lc.ressalvas.push("Libera-se com espigaoTracaoRT + espigaoTracaoJustificativa (RT)."); }
fb(lc); if (!R.espigaoTracaoRT || Q) lc.estado = "nao_verificado";
}
})();
(function () {
var kc = db("vento_paralelo", "vento_paralelo", "Vento paralelo à fachada (arrasto dos pórticos, atrito na tela, cabeceiras) e flambagem ∥ da linha interna", "NBR 6123:2023");
var lc = R.ventoParaleloRT && R.ventoParaleloJustificativa.replace(/\s/g, "").length >= 15;
kc.solicitante = "—"; kc.resistente = "—";
if (lc) {
kc.fonte = "conferido pelo responsável técnico: " + R.ventoParaleloJustificativa;
kc.formula = "não calculado pelo sistema: conferido pelo responsável técnico";
kc.texto = "O vento paralelo à fachada (arrasto de todos os pórticos, atrito na tela e cabeceiras), a corda tracionada das torres (espigão) e a flambagem ∥ da linha interna NÃO são calculados pelo sistema; foram conferidos pelo responsável técnico — justificativa: " + R.ventoParaleloJustificativa;
kc.confirmarRT.push("vento paralelo à fachada conferido pelo RT: " + R.ventoParaleloJustificativa);
eb(kc, "fachada", 0, "ok");
} else {
kc.formula = "não calculado: arrasto de todos os pórticos, atrito na tela e arrasto das cabeceiras; corda das torres; flambagem ∥ da linha interna";
kc.texto = "O vento paralelo à fachada (arrasto dos postes/transversais/guarda-corpo de TODAS as estações, atrito na tela, cabeceiras) e a flambagem ∥ da linha interna não são calculados pelo sistema: o RT confere as diagonais, as travessas longitudinais, o espigão e o poste interno para esse caso.";
kc.ressalvas.push("Vento paralelo à fachada nas diagonais, travessas, espigões e no poste interno (∥): não calculado — o RT confere (NBR 6123:2023).");
_.pendencias.push("Vento paralelo à fachada (arrasto, atrito na tela, corda das torres, flambagem ∥ da linha interna): não calculado — o RT confere e registra (ventoParaleloRT + justificativa).");
}
fb(kc);
if (!lc) ba.push("Vento paralelo à fachada (arrasto de todos os pórticos, atrito na tela, cabeceiras), corda tracionada das torres e flambagem ∥ da linha interna: não calculados.");
})();
var gc = {};
var hc = db("travessa_long_multi", "travessa_long", "Travessa longitudinal: flexão do peso próprio + flexão horizontal do vento ⟂ entre as estações ancoradas", "NBR 8800:2008 5.3 e 5.4 (tubo circular, soma vetorial das flexões vertical e horizontal, como a longitudinal do tubo-roll); NBR 6123:2023; viga contínua entre estações ancoradas (cunhaContinua, ESPEC-M3.1 §1)");
(function () {
var kc = hc;
kc.confirmarRT = ["continuidade horizontal da fiada pela cunha (cunhaContinua): sem fonte da rigidez da cunha", "a LIGAÇÃO (cunha) à cortante e ao axial: sem fonte (capNoKgf) — nao_verificado", "força que a fiada leva à torre = nocional do nível"];
var lc = {};
var mc = {};
va.forEach(function (qc) {
if (qc.papel !== "travessa" || nb[qc.id] || qc.trecho == null) return;
var rc = qc.linha === "e" ? "e" : (qc.linha === "i" ? "i" : null); if (!rc) return;
var sc = qc.trecho + "|" + rc + "|" + m(qc.a[1]); (mc[sc] = mc[sc] || []).push(qc);
});
Object.keys(mc).forEach(function (qc) {
var rc = qc.split("|"), sc = Number(rc[0]), tc = rc[1], uc = Number(rc[2]);
if (!Wa.ok || !Gb[m(uc)] || (Gb[m(uc)].topo && tc === "i")) return;
var vc = [], wc = [];
i(Fb[sc]).forEach(function (Dc) {
var Ec = Ob[Dc.id]; if (!Ec || Ec.fem.res[0].instavel) return;
var Fc = Ec.fem.res[0].Rm[tc === "i" ? "I" : "O"], Gc = 0; Fc.forEach(function (Hc) { if (Math.abs(Hc.y - uc) < 0.02) Gc += Hc.R; });
wc.push(Dc.s); if (Gc !== 0) vc.push({ x: Dc.s, P: Gc });
});
var xc = Jb(sc, uc).sort(function (Dc, Ec) { return Dc - Ec; });
if (!vc.length) { lc[qc] = { Mh: 0, nAp: xc.length }; return; }
if (xc.length < 2) { lc[qc] = { Mh: 0, falha: true, nAp: xc.length }; return; }
var yc = Math.min.apply(null, wc.concat(xc)), zc = Math.max.apply(null, wc.concat(xc));
var Ac = d.viga({ x0: yc, x1: zc, apoios: xc, EI: ja, h: 0.2 }, [{ pts: vc }])[0], Bc = 0; for (var Cc = 0; Cc < Ac.M.length; Cc++) Bc = Math.max(Bc, Math.abs(Ac.M[Cc]));
if (Ac.instavel) { lc[qc] = { Mh: 0, falha: true, mecanismo: true, nAp: xc.length }; return; }
lc[qc] = { Mh: Bc, nAp: xc.length, vao: (function () { var Dc = 0; for (var Ec = 0; Ec + 1 < xc.length; Ec++) Dc = Math.max(Dc, xc[Ec + 1] - xc[Ec]); return Dc; })() };
Ac.R.forEach(function (Dc, Ec) { var Fc = null; i(Fb[sc]).forEach(function (Hc) { if (Fc == null && Math.abs(Hc.s - xc[Ec]) < 1e-6) Fc = Hc; }); if (Fc) { var Gc = Ja[Fc.I] + "|" + sc + "|" + m(uc); gc[Gc] = (gc[Gc] || 0) + Dc; } });
});
var nc = null;
function oc(qc) {
var rc = 0, sc = 0; ua.forEach(function (tc) { rc += 1.25 * sb(qc, tc.key) + 1.5 * tb(qc, tc.key); sc += 1.25 * sb(qc, tc.key); });
return Math.max(R.notional * rc, R.notional * sc);
}
var pc = R.capLigAxialKgf != null ? V(R.capLigAxialKgf) : null;
va.forEach(function (qc) {
if (qc.papel !== "travessa" || nb[qc.id]) return;
var rc = qc.linha === "e" ? "e" : (qc.linha === "i" ? "i" : null), sc = qc.trecho + "|" + rc + "|" + m(qc.a[1]), tc = rc ? (lc[sc] || { Mh: 0 }) : { Mh: 0 }, uc = oc(qc.nivel == null ? sa : qc.nivel);
var vc = Pa(qc) / qc.L, wc = 1.25 * vc * qc.L * qc.L / 8, xc = 5 * vc * Math.pow(qc.L, 4) / (384 * ja), yc = xc / (qc.L / R.flechaTuboRel), zc = ma(qc.L), Ac = uc / zc.NRd, Bc = null;
[0.84, 1.4].forEach(function (Ec) {
var Fc = Math.sqrt(Math.pow(Ec * tc.Mh, 2) + wc * wc), Gc = Math.min(99, Ac >= 0.2 ? Ac + 8 / 9 * (Fc / ha) : Ac / 2 + Fc / ha);
if (!Bc || Gc > Bc.u) Bc = { u: Gc, gW: Ec, Mh: Ec * tc.Mh, Mv: wc };
});
var Cc = pc != null ? uc / pc : null, Dc = Math.max(Bc.u, yc, Cc == null ? 0 : Cc); if (tc.falha) Dc = 99;
eb(kc, qc.id, Dc, pc != null && !Q ? undefined : gb(Dc));
if (!nc || Dc > nc.u) nc = { u: Dc, uM: Bc.Mv / ha, uF: yc, uN: Ac, uLig: Cc, id: qc.id, L: qc.L, Nax: uc, NRd: zc.NRd, Mh: Bc.Mh, Mv: Bc.Mv, falha: !!tc.falha, mec: !!tc.mecanismo, nAp: tc.nAp, vao: tc.vao };
});
if (!nc) { cb.splice(cb.indexOf(kc), 1); return; }
kc.formula = "viga contínua entre as estações ancoradas no nível (carga = reação das molas dos pórticos); uso = √((γW·Mh)² + Mv²)/MRd com Mv = 1,25·w·L²/8; + força nocional axial (5.5.1.2); pior das 2 combinações";
kc.valores = { vao_m: nc.L, N_kN: nc.Nax, NcRd_kN: nc.NRd, usoAxial: nc.uN, usoFlexaoVertical: nc.uM, usoFlecha: nc.uF, usoLigacaoAxial: nc.uLig, capLigAxialKgf: R.capLigAxialKgf, Mh_kNm: nc.Mh, Mv_kNm: nc.Mv, vaoEntreAncoragens_m: nc.vao || null };
kc.texto = nc.falha ? "Travessa " + nc.id + ": " + (nc.mec ? "a fiada forma um MECANISMO entre as estações ancoradas" : "menos de duas estações ancoradas seguram a fiada — o vento não tem caminho até a estrutura") + ": ancore mais estações neste nível (ESPEC-M3.1 §3)." :
"Travessa " + nc.id + " (vão " + j(nc.L, 2) + " m): flexão horizontal do vento Mh = " + j(nc.Mh, 3) + " kN·m (viga contínua entre estações ancoradas) e peso próprio Mv = " + j(nc.Mv, 3) + " kN·m somados em vetor, contra MRd = " + j(ha, 3) + " kN·m; axial nocional " + j(nc.Nax, 2) + " kN contra Nc,Rd = " + W(nc.NRd) + ": uso " + j(nc.u, 3) + ". " + (pc != null ? "Ligação (cunha) ao esforço axial: " + W(nc.Nax) + " contra capLigAxialKgf = " + j(R.capLigAxialKgf, 0) + " kgf (informado pelo RT, tabela do fabricante): uso " + j(nc.uLig, 3) + "." : "A LIGAÇÃO (cunha) ao esforço axial NÃO é verificada (capLigAxialKgf não informado, nenhuma fonte pública): o TUBO é verificado e o estado nunca é «ok».") + " A travessa dos pisos e o guarda-corpo têm verificações próprias.";
kc.solicitante = "√(Mh² + Mv²) = " + j(Math.sqrt(nc.Mh * nc.Mh + nc.Mv * nc.Mv), 3) + " kN·m"; kc.resistente = "MRd = " + j(ha, 3) + " kN·m";
if (pc == null) kc.ressalvas.push("A ligação (cunha) da travessa ao esforço axial não tem capacidade de fonte (capLigAxialKgf): a verificação não fica «ok» (M3 da revisão nº 1; M4-C).");
if (!Wa.ok) kc.ressalvas.push("Sem V0 o vento ⟂ não entra: só o peso próprio e a nocional.");
if (pc != null) { kc.ressalvas.push("Ligação (cunha) da travessa ao axial verificada contra capLigAxialKgf = " + j(R.capLigAxialKgf, 0) + " kgf (informado pelo RT, tabela do fabricante do locador)."); if (R.cunhaContinua) kc.ressalvas.push("Fiada contínua (cunhaContinua): o cortante HORIZONTAL da cunha nas estações ancoradas está coberto só pela justificativa do RT da continuidade, não por um número."); }
else _.pendencias.push("Capacidade AXIAL da ligação travessa–roseta (capLigAxialKgf), da tabela do fabricante do locador: sem ela a ligação da travessa longitudinal fica NÃO VERIFICADA.");
fb(kc); if (kc.estado === "ok" && (pc == null || Q)) kc.estado = "nao_verificado";
})();
(function () {
var kc = db("elo_transversal", "elo", "Elo transversal (leva o vento do poste externo à ancoragem): força axial no tubo e na ligação", "NBR 8800:2008 5.3 (tubo, K = 1); vento: NBR 6123:2023; NBR 8681 (1,4·W · 0,84·W + 1,5·guarda-corpo); a ligação da cunha ao axial: SEM FONTE (capNoKgf)");
kc.confirmarRT = ["capLigAxialKgf: capacidade axial da ligação travessa–roseta (tabela do fabricante do locador)", "o elo leva só o vento e o guarda-corpo do poste externo (não leva a ancoragem do piso)"];
var lc = R.capLigAxialKgf != null ? V(R.capLigAxialKgf) : null, mc = null, nc = {};
Object.keys(Ob).forEach(function (pc) {
var qc = Ob[pc], rc = qc.fem; if (!rc || rc.res[0].instavel) return;
rc.res[0].elos.forEach(function (sc, tc) {
var uc = Math.abs(sc.F), vc = 0;
qc.mapa.forEach(function (yc) {
var zc = yc.lado === "O" ? 1 : 0, Ac = Pb(qc.e.trecho, zc === 1 ? qc.kO : qc.kI, zc === 1 ? "e" : "i", yc.kp, yc.t);
if (Ac.vet > 0) vc = Math.max(vc, Ac.vet * Math.abs(rc.res[yc.ci].elos[tc].F));
});
var wc = Math.max(1.4 * uc, 0.84 * uc + 1.5 * vc), xc = qc.linkBar[m(sc.y)]; if (!xc) return;
if (!nc[xc.id] || wc > nc[xc.id].Fd) nc[xc.id] = { Fd: wc, Fw: uc, Fr: vc, b: xc, st: pc, y: sc.y };
});
});
Object.keys(nc).forEach(function (pc) {
var qc = nc[pc], rc = ma(qc.b.L), sc = qc.Fd / rc.NRd, tc = X(sc), uc = lc != null ? qc.Fd / lc : null, vc = Math.max(sc, uc == null ? 0 : uc);
var wc = tc === "falha" ? "falha" : (uc == null ? (tc === "atencao" ? "atencao" : "nao_verificado") : X(vc));
eb(kc, pc, vc, wc); qc.uT = sc; qc.NRd = rc.NRd; qc.uL = uc;
if (!mc || vc > mc.u) mc = { u: vc, x: qc };
});
if (!mc) { cb.splice(cb.indexOf(kc), 1); return; }
var oc = mc.x;
kc.formula = "F_elo = equilíbrio do nó do poste externo no pórtico da estação (vento, cunha = rótula); Fd = máx(1,4·F_vento ; 0,84·F_vento + 1,5·R_guarda·F_unit) ≤ Nc,Rd(L da barra, K = 1); ligação: Fd ≤ capLigAxialKgf (campo próprio do RT)";
kc.valores = { barra: oc.b.id, estacao: oc.st, y_m: oc.y, F_vento_kN: oc.Fw, F_guarda_kN: oc.Fr, Fd_kN: oc.Fd, NcRd_kN: oc.NRd, L_m: oc.b.L, usoTubo: oc.uT, capLigAxialKgf: R.capLigAxialKgf, usoLigacao: oc.uL };
kc.texto = "Elo " + oc.b.id + " (estação " + oc.st + ", a " + j(oc.y, 2) + " m): vento no elo = " + j(oc.Fw, 3) + " kN e guarda-corpo = " + j(oc.Fr, 3) + " kN → Fd = " + j(oc.Fd, 3) + " kN contra Nc,Rd = " + W(oc.NRd) + " (L = " + j(oc.b.L, 2) + " m, K = 1): uso do tubo " + j(oc.uT, 3) + ". " +
(lc != null ? "Ligação: Fd contra capLigAxialKgf = " + j(R.capLigAxialKgf, 0) + " kgf (informado pelo RT, tabela do fabricante): uso " + j(oc.uL, 3) + "." : "A LIGAÇÃO da cunha ao axial NÃO é verificada: capLigAxialKgf não informado (nenhuma fonte pública; o capNoKgf é a carga VERTICAL e não vale como axial).");
kc.solicitante = "Fd = " + j(oc.Fd, 3) + " kN"; kc.resistente = "Nc,Rd = " + W(oc.NRd);
if (lc == null) { kc.ressalvas.push("A ligação da cunha ao esforço AXIAL do elo não tem fonte (capLigAxialKgf não informado): o tubo é verificado, a ligação não."); if (!_.pendencias.some(function (pc) { return /capLigAxialKgf/.test(pc); })) _.pendencias.push("Capacidade AXIAL da ligação travessa–roseta (capLigAxialKgf), da tabela do fabricante do locador: sem ela a ligação do elo transversal fica NÃO VERIFICADA."); }
fb(kc); if ((lc == null || Q) && kc.estado === "ok") kc.estado = "nao_verificado";
})();
(function () {
var kc = db("ancoragem", "ancoragem", "Ancoragem: força do vento por ponto de amarração (serviço)", "NBR 6123:2023 (vento: S1, S2(z), S3 = 1,00, V0); capAncoragem: HSA Irlanda (referência, não é norma BR) comparada com a força de SERVIÇO; abraçadeira fixa 800 kgf (R1, secundária); cf/ca: SEM FONTE BR");
kc.confirmarRT = ["capAncoragem (6,25 kN, HSA)", "cfTela / caTubo", "categoria e sombreamento da tela", "continuidade horizontal da fiada pela cunha entre as estações ancoradas (cunhaContinua)", "teste de arrancamento em campo: 1,5 × (≥ 3 e ≥ 5 %)", "capacidade da abraçadeira fixa à carga perpendicular (usa os 800 kgf)"];
if (!G.ancoragens.length) { ba.push("Ancoragem: o andaime não tem ancoragens (ver Estabilidade sem ancoragem)."); cb.splice(cb.indexOf(kc), 1); return; }
if (!Wa.ok) {
kc.texto = Wa.motivo; kc.ressalvas.push(Wa.motivo); kc.solicitante = "—"; kc.resistente = W(R.capAncoragem); G.ancoragens.forEach(function (oc) { eb(kc, oc.barra, null, "nao_verificado"); });
ba.push("Ancoragem sob vento: " + Wa.motivo); fb(kc); kc.estado = "nao_verificado"; return;
}
var lc = null, mc = V(R.capFixaKgf);
G.ancoragens.forEach(function (oc) {
var pc = Ob[oc.estacao], qc = 0, rc = false, sc = 0;
if (!pc) { eb(kc, oc.barra, null, "nao_verificado"); return; }
Object.keys(Ob).forEach(function (wc) {
var xc = Ob[wc]; if (xc.kI !== oc.poste || xc.e.trecho !== oc.trecho) return;
if (xc.fem.res[0].instavel) rc = true;
xc.fem.res[0].anc.forEach(function (yc) { if (Math.abs(yc.y - oc.y) < 0.02) sc += yc.R; });
});
qc = sc + (gc[oc.poste + "|" + oc.trecho + "|" + m(oc.y)] || 0);
var tc = R.capAncoragem, uc = (oc.abracadeiras || 1) * mc, vc = rc ? 99 : Math.max(qc / tc, qc / uc);
eb(kc, oc.barra, vc, rc ? "falha" : undefined);
if (!lc || vc > lc.u) lc = { u: vc, F: qc, Fdir: sc, Fviga: gc[oc.poste + "|" + oc.trecho + "|" + m(oc.y)] || 0, id: oc.id, y: oc.y, topo: !!oc.topo, nab: oc.abracadeiras || 1, uAn: qc / tc, uCl: qc / uc, estacao: oc.estacao };
});
_.caminho.ancoragens = G.ancoragens.map(function (oc) { var pc = 0; Object.keys(Ob).forEach(function (rc) { var sc = Ob[rc]; if (sc.kI !== oc.poste || sc.e.trecho !== oc.trecho) return; sc.fem.res[0].anc.forEach(function (tc) { if (Math.abs(tc.y - oc.y) < 0.02) pc += tc.R; }); }); var qc = gc[oc.poste + "|" + oc.trecho + "|" + m(oc.y)] || 0; return { id: oc.id, poste: oc.poste, y: oc.y, topo: !!oc.topo, F_direta_kN: pc, F_viga_kN: qc, F_kN: pc + qc }; });
var nc = za ? _a : Ca;
kc.formula = "F = reação de serviço (sem γ) do pórtico plano da estação no apoio da ancoragem (poste interno) + reação das longitudinais nas estações ancoradas, q(z) = 0,613·(V0·S1·S2(z)·S3)² ≤ min(capAncoragem; nº de abraçadeiras × 800 kgf)";
kc.valores = { V0: Wa.V0, S1: Wa.S1, S3: Wa.S3, categoria: Wa.categoria, q_topo_kNm2: Xa(nc), F_kN: lc.F, F_direta_kN: lc.Fdir, F_viga_kN: lc.Fviga, capAncoragem_kN: R.capAncoragem, capAbracadeira_kN: lc.nab * mc, ancoragem: lc.id, cfTela: Va, usoChumbador: lc.uAn, usoAbracadeira: lc.uCl };
kc.texto = "V0 = " + j(Wa.V0, 0) + " m/s (" + Wa.fonteV0 + "); categoria " + Wa.categoria + (R.categoria == null ? " (NÃO informada: pior caso)" : "") + ", classe A, S1 = " + j(Wa.S1, 2) + ", S3 = " + j(Wa.S3, 2) + ", tela cf = " + j(Va, 2) + (R.telaSombreamento == null ? " (sombreamento não informado: 0,75)" : "") + " (q no topo = " + j(Xa(nc), 3) + " kN/m²). Ancoragem " + lc.id + (lc.topo ? " (topo)" : "") + " a " + j(lc.y, 2) + " m: força de serviço F = " + W(lc.F) + " (direta do pórtico " + j(lc.Fdir, 2) + " kN + reação das longitudinais " + j(lc.Fviga, 2) + " kN) ≤ " + j(R.capAncoragem, 2) + " kN (chumbador, uso " + j(lc.uAn, 3) + ") e ≤ " + lc.nab + " × " + j(R.capFixaKgf, 0) + " kgf (abraçadeira, uso " + j(lc.uCl, 3) + "); uso " + j(lc.u, 3) + ".";
kc.solicitante = W(lc.F); kc.resistente = W(R.capAncoragem);
fb(kc);
})();
(function () {
var kc = db("guarda_travessao", "guarda", "Guarda-corpo — travessão (90 kgf/m, flecha ≤ 76 mm)", "NR-18 18.9.4.2 (REGRA); NBR 8800:2008 5.4; travessa biapoiada (cunha = rótula)");
var lc = db("guarda_interm", "guarda", "Guarda-corpo — intermediário (66 kgf/m)", "NR-18 18.9.4.2 (REGRA); NBR 8800:2008 5.4");
var mc = db("guarda_pontual", "guarda", "Guarda-corpo — carga pontual de 350 N no topo", "NBR 6494:1990 3.2.1 (exemplar não licenciado — conferir); NBR 8800 (My = W·fy, sem γ)");
var nc = db("guarda_altura", "guarda", "Guarda-corpo — alturas acima do estrado (travessão 1,00–1,20 m; intermediário 0,50 m)", "NR-18 18.12.15.2 (REGRA: travessão superior entre 1,00 e 1,20 m e intermediário a 0,50 m abaixo do travessão superior)");
mc.confirmarRT = ["NBR 6494 em exemplar licenciado"]; kc.confirmarRT = ["travessão e intermediário NÃO se somam (NR-18 18.9.4.2 a e b são itens separados): decisão do RT", "rodapé: 22 kgf/m é REGRA (18.9.4.2 c) e não é verificada pelo sistema"]; nc.confirmarRT = ["altura do intermediário: 0,50 m abaixo do travessão superior (texto da NR-18 conferido na revisão nº 1)"];
var oc = null, pc = null, qc = null, rc = null;
zb.forEach(function (sc) {
var tc = sc.papel === "guarda" ? kc : lc, uc = (sc.papel === "guarda" ? R.guardaKgfM : R.intermKgfM) * S / 1000, vc = sc.L;
var wc = sc.nivel, xc = sc.papel === "guarda" ? "g" : "i", yc = Ub(xa(sc.a[0], sc.a[2]), wc, xc), zc = Ub(xa(sc.b[0], sc.b[2]), wc, xc);
var Ac = 1.5 * uc * vc * vc / 8, Bc = 5 * uc * Math.pow(vc, 4) / (384 * ja), Cc = Bc + Math.max(yc, zc), Dc = Ac / ha, Ec = Math.min(99, Cc / R.guardaFlechaMax), Fc = Math.min(99, Math.max(Dc, Ec)), Gc = R.guardaPontualN / 1000, Hc = Gc * vc / 4, Ic = Hc / ia;
eb(tc, sc.id, Fc); if (sc.papel === "guarda") eb(mc, sc.id, Ic);
var Jc = { u: Fc, uM: Dc, uF: Ec, L: vc, Md: Ac, delta: Cc, deltaB: Bc, dPoste: Math.max(yc, zc), w: uc, uP: Ic, Mp: Hc, id: sc.id };
if (sc.papel === "guarda") { if (!oc || Jc.u > oc.u) oc = Jc; if (!qc || Jc.uP > qc.uP) qc = Jc; } else if (!pc || Jc.u > pc.u) pc = Jc;
var Kc = sc.a[1] - ra[sc.nivel].yPiso, Lc = Bb[sc.nivel + "|g"] != null ? Bb[sc.nivel + "|g"] - ra[sc.nivel].yPiso : null;
var Mc = sc.papel === "guarda" ? (Kc >= 1.0 - 1e-6 && Kc <= 1.2 + 1e-6) : (Lc != null && Math.abs((Lc - Kc) - 0.5) <= 0.01), Nc = Mc ? 0 : 99;
eb(nc, sc.id, Nc, Mc ? "ok" : "falha"); if (!rc || (!Mc && rc.ok) || (Mc === rc.ok && sc.papel === "guarda" && Kc < rc.h)) rc = { h: Kc, id: sc.id, papel: sc.papel, ok: Mc };
});
[[kc, oc], [lc, pc]].forEach(function (sc) {
var tc = sc[0], uc = sc[1]; if (!uc) { cb.splice(cb.indexOf(tc), 1); return; }
tc.formula = "Msd = 1,5·q·L²/8 ≤ MRd; δ = 5·q·L⁴/(384·E·I) + R·v(poste na altura do trilho) ≤ 0,076 m (barra biapoiada entre os dois postes, cunha = rótula; apoio ELÁSTICO: M1 da revisão nº 1)";
tc.valores = { vao_m: uc.L, q_kNm: uc.w, q_kgfm: U(uc.w), Msd_kNm: uc.Md, MRd_kNm: ha, delta_m: uc.delta, deltaBarra_m: uc.deltaB, deltaPoste_m: uc.dPoste, deltaLim_m: R.guardaFlechaMax, usoFlexao: uc.uM, usoFlecha: uc.uF };
tc.texto = "Vão " + j(uc.L, 2) + " m, q = " + j(uc.w, 4) + " kN/m (" + j(U(uc.w), 0) + " kgf/m): Msd = " + j(uc.Md, 3) + " kN·m ≤ MRd = " + j(ha, 3) + " kN·m (uso " + j(uc.uM, 3) + "); flecha do sistema = " + j(uc.delta * 1000, 1) + " mm (barra " + j(uc.deltaB * 1000, 1) + " + poste " + j(uc.dPoste * 1000, 1) + ") ≤ 76 mm (uso " + j(uc.uF, 3) + "). Limite de flecha de 76 mm adotado também no intermediário (conservador). O Corrigir oferece o vão menor.";
tc.solicitante = "Msd = " + j(uc.Md, 3) + " kN·m; δ = " + j(uc.delta * 1000, 1) + " mm"; tc.resistente = "MRd = " + j(ha, 3) + " kN·m; δlim = 76 mm";
fb(tc);
});
if (qc) {
mc.formula = "M = P·L/4 (P = 350 N no meio do vão) ≤ My = W·fy (sem deformação permanente)";
mc.valores = { P_N: R.guardaPontualN, vao_m: qc.L, M_kNm: qc.Mp, My_kNm: ia, uso: qc.uP };
mc.texto = "P = " + j(R.guardaPontualN, 0) + " N, vão " + j(qc.L, 2) + " m: M = " + j(qc.Mp, 3) + " kN·m ≤ My = W·fy = " + j(ia, 3) + " kN·m (uso " + j(qc.uP, 3) + ").";
mc.solicitante = "M = " + j(qc.Mp, 3) + " kN·m"; mc.resistente = "My = " + j(ia, 3) + " kN·m"; fb(mc);
} else cb.splice(cb.indexOf(mc), 1);
if (rc) {
nc.formula = "h(travessão) ∈ [1,00; 1,20] m acima do estrado; h(intermediário) = h(travessão) − 0,50 m (M6)"; nc.valores = { altura_m: rc.h, barra: rc.id };
nc.texto = "Pior altura: " + rc.id + " (" + rc.papel + ") a " + j(rc.h, 3) + " m do estrado " + (rc.ok ? "(dentro da regra)" : "(FORA da regra)") + "."; nc.solicitante = "h = " + j(rc.h, 3) + " m"; nc.resistente = "1,00 a 1,20 m / 0,50 m abaixo do travessão"; fb(nc);
} else cb.splice(cb.indexOf(nc), 1);
})();
var ic = _.reacoes;
G.bases.forEach(function (kc) {
var lc = kc.poste, mc = vb(lc, 0) + (yb[lc] || 0), nc = 0;
for (var oc = 0; oc <= sa; oc++) { mc += sb(oc, lc); nc += tb(oc, lc); }
var pc = mc + nc, qc = 1.25 * mc + 1.5 * nc, rc = ya[lc];
ic.push({ base: kc.id, poste: lc, x: rc ? rc.x : null, z: rc ? rc.z : null, NG_kN: mc, NQ_kN: nc, servico_kN: pc, servico_kgf: U(pc), elu_kN: qc, elu_kgf: U(qc), rosca_m: kc.rosca, tipo: kc.tipo });
});
(function () {
var kc = db("base_multi", "base", "Base regulável: rosca ≤ 0,25 m (fabricante) e carga admissível da base do multidirecional", "M02 p.10 e checklist item 15 (rosca ≤ 0,25 m, primária do PEMAX); carga admissível: capBaseMultiKgf (tabela do fabricante do locador — a tabela do tubo-roll NÃO vale para outro sistema, M4 da revisão nº 1)");
kc.confirmarRT = ["capBaseMultiKgf: carga admissível da base do multidirecional (tabela do fabricante do locador)", "regulagem máxima de 0,25 m (M02)"];
var lc = null;
ic.forEach(function (mc) {
var nc = mc.rosca_m, oc = d.capBase(nc * 100), pc = R.capBaseMultiKgf, qc = (oa.baseRegulavel.medidas && oa.baseRegulavel.medidas.regulagemMax) || 0.25;
if (mc.tipo !== "regulavel" && mc.tipo !== "articulada") { eb(kc, mc.base, null, "nao_verificado"); return; }
if (nc > qc + 1e-9) { eb(kc, mc.base, 99, "falha"); kc.ressalvas.push("Rosca de " + j(nc * 100, 0) + " cm acima do curso de " + j(qc * 100, 0) + " cm do fabricante (M02 p.10)."); return; }
if (pc == null) { eb(kc, mc.base, null, "nao_verificado"); if (!lc || mc.servico_kgf > lc.N) lc = { u: null, N: mc.servico_kgf, cap: null, capRef: oc, rosca: nc * 100, id: mc.base }; return; }
var rc = mc.servico_kgf / pc; eb(kc, mc.base, rc, mc.tipo === "articulada" || xb() ? gb(rc) : undefined);
if (!lc || lc.u == null || rc > lc.u) lc = { u: rc, N: mc.servico_kgf, cap: pc, capRef: oc, rosca: nc * 100, id: mc.base };
});
if (!lc) { fb(kc); return; }
kc.formula = "rosca ≤ regulagemMax (0,25 m) e N de serviço (G + Q) ≤ capBaseMultiKgf (tabela do fabricante); sem capBaseMultiKgf: nao_verificado";
kc.valores = { N_kgf: lc.N, N_kN: V(lc.N), cap_kgf: lc.cap, capRefTuboRoll_kgf: lc.capRef, rosca_cm: lc.rosca, base: lc.id };
kc.texto = lc.cap == null ?
"Base " + lc.id + ", rosca " + j(lc.rosca, 1) + " cm (≤ 25 cm do M02): N de serviço = " + j(lc.N, 0) + " kgf (" + j(V(lc.N), 2) + " kN). A carga admissível da base do MULTIDIRECIONAL não tem fonte pública: a tabela do tubo-roll" + (lc.capRef != null ? " (" + j(lc.capRef, 0) + " kgf nesta rosca)" : "") + " NÃO vale para outro sistema e não governa — informe capBaseMultiKgf (tabela do fabricante do locador). Base NÃO VERIFICADA." :
"Base " + lc.id + ", rosca " + j(lc.rosca, 1) + " cm (≤ 25 cm do M02) → capBaseMultiKgf = " + j(lc.cap, 0) + " kgf; N de serviço = " + j(lc.N, 0) + " kgf (" + j(V(lc.N), 2) + " kN); uso " + j(lc.u, 3) + ".";
kc.solicitante = j(lc.N, 0) + " kgf"; kc.resistente = lc.cap != null ? j(lc.cap, 0) + " kgf" : "capBaseMultiKgf não informado";
if (lc.cap == null) { kc.ressalvas.push("Informe a carga admissível da base do multidirecional (capBaseMultiKgf): a tabela do tubo-roll não vale para este sistema."); _.pendencias.push("Informe a carga admissível da base regulável do multidirecional (capBaseMultiKgf), da tabela do fabricante do locador: a base fica NÃO VERIFICADA."); }
if (Q) kc.ressalvas.push("Linha estribo: o curso da sapata não consta do M01 — vale o limite de 0,25 m do motor e o peso da peça base é desconhecido.");
fb(kc);
})();
var jc = {}; G.calcos.forEach(function (kc) { jc[kc.base] = kc; });
if (G.calcos.length) (function () {
var kc = db("calco", "calco", "Calço de madeira sob a placa-base: compressão", "R1 (apostila, secundária): σadm 87 kgf/cm² sob a placa 120 × 120 mm (12 528 kgf)");
kc.confirmarRT = ["espécie da madeira do calço", "não usar compensado", "placa da base do multidirecional (120 × 120 mm do tubo-roll)"];
var lc = R.placaCm * R.placaCm, mc = R.sigmaCalco * lc, nc = null;
ic.forEach(function (oc) { if (!jc[oc.base]) return; var pc = oc.servico_kgf / mc; eb(kc, jc[oc.base].id, pc, xb() ? gb(pc) : undefined); if (!nc || pc > nc.u) nc = { u: pc, N: oc.servico_kgf, id: oc.base }; });
if (!nc) return;
kc.formula = "N de serviço ≤ σadm·A_placa = " + R.sigmaCalco + " kgf/cm² × (" + R.placaCm + " cm)²";
kc.valores = { N_kgf: nc.N, cap_kgf: mc, area_cm2: lc, sigmaAdm_kgfcm2: R.sigmaCalco };
kc.texto = "Base " + nc.id + ": N = " + j(nc.N, 0) + " kgf ≤ " + j(mc, 0) + " kgf (" + R.sigmaCalco + " × " + lc + " cm²); uso " + j(nc.u, 3) + ".";
kc.solicitante = j(nc.N, 0) + " kgf"; kc.resistente = j(mc, 0) + " kgf"; fb(kc);
})();
(function () {
var kc = db("apoio", "apoio", "Apoio: pressão no solo sob o calço (ou a placa)", "Valor de sigmaSolo informado pelo RT (SEM FONTE no sistema); NBR 6494 4.5.1 (exemplar não licenciado)");
kc.confirmarRT = ["tensão admissível do solo / capacidade da laje"];
if (String(R.apoio).toLowerCase() === "laje") { ba.push("Apoio em laje: a laje não é verificada — o RT confere a capacidade (e o escoramento) para as reações das bases."); G.bases.forEach(function (nc) { eb(kc, nc.id, null, "nao_verificado"); }); kc.ressalvas.push("Apoio em laje: não verificado."); fb(kc); return; }
var lc = R.sigmaSolo != null && R.sigmaSolo > 0 && R.sigmaSoloConfirmado, mc = null;
ic.forEach(function (nc) {
var oc = jc[nc.base], pc = oc ? oc.L * oc.larg : R.placaCm * R.placaCm / 1e4, qc = nc.servico_kN / pc;
var rc = R.sigmaSolo != null && R.sigmaSolo > 0 ? qc / R.sigmaSolo : null, sc = rc == null ? "nao_verificado" : (lc ? (xb() ? gb(rc) : X(rc)) : (rc > 1.0 + 1e-9 ? "falha" : "nao_verificado"));
eb(kc, oc ? oc.id : nc.base, rc, sc); eb(kc, nc.base, rc, sc);
if (!mc || (rc != null && (mc.u == null || rc > mc.u)) || (mc.u == null && qc > mc.sig)) mc = { u: rc, sig: qc, area: pc, N: nc.servico_kN, id: nc.base, calco: !!oc };
});
if (!mc) return;
kc.formula = "σ_solo = N de serviço / área do calço ≤ sigmaSolo";
kc.valores = { sigma_kPa: mc.sig, area_m2: mc.area, N_kN: mc.N, sigmaSolo_kPa: R.sigmaSolo, confirmado: lc };
kc.texto = "Base " + mc.id + ": N = " + j(mc.N, 2) + " kN sobre " + j(mc.area, 4) + " m² (" + (mc.calco ? "calço de pranchão" : "só a placa-base") + ") → σ = " + j(mc.sig, 1) + " kPa" + (R.sigmaSolo != null ? " contra sigmaSolo = " + j(R.sigmaSolo, 0) + " kPa (uso " + j(mc.u, 3) + ")" : "") + ".";
kc.solicitante = j(mc.sig, 1) + " kPa"; kc.resistente = R.sigmaSolo != null ? j(R.sigmaSolo, 0) + " kPa" + (lc ? "" : " (NÃO confirmado)") : "sigmaSolo não informado";
if (!lc) { kc.ressalvas.push(R.sigmaSolo == null ? "Tensão admissível do solo não informada: apoio NÃO verificado (o RT informa e confirma sigmaSolo)." : "Tensão admissível do solo informada mas NÃO confirmada pelo RT: apoio não verificado."); ba.push("Apoio no solo: tensão admissível não " + (R.sigmaSolo == null ? "informada" : "confirmada") + " — σ calculada = " + j(mc.sig, 1) + " kPa; o RT informa sigmaSolo e confirma (sigmaSoloConfirmado)."); }
fb(kc); if (!lc) kc.estado = kc.uso != null && kc.uso > 1.0 + 1e-9 ? "falha" : "nao_verificado";
})();
if (Ba) (function () {
var kc = Ca, lc = !!qa.fechado, mc, nc, oc = 1, pc = "";
if (lc) {
var qc = null, rc = 0;
for (var sc = 0; sc < 180; sc += 1) {
var tc = Math.cos(sc * Math.PI / 180), uc = Math.sin(sc * Math.PI / 180), vc = Infinity, wc = -Infinity;
ua.forEach(function (Mc) { var Nc = Mc.x * tc + Mc.z * uc; vc = Math.min(vc, Nc); wc = Math.max(wc, Nc); });
if (qc == null || wc - vc < qc) { qc = wc - vc; rc = sc; }
}
var xc = Math.cos((rc + 90) * Math.PI / 180), yc = Math.sin((rc + 90) * Math.PI / 180), zc = Infinity, Ac = -Infinity;
ua.forEach(function (Mc) { var Nc = Mc.x * xc + Mc.z * yc; zc = Math.min(zc, Nc); Ac = Math.max(Ac, Nc); });
mc = qc; nc = Ac - zc; pc = "anel fechado: base = menor largura do fecho dos postes (" + j(mc, 2) + " m), face = " + j(nc, 2) + " m";
ca.push("Anel sem ancoragem: o RT confirma — tratado como corpo rígido, sem contraventamento em planta calculado."); _.avisos.push("Anel sem ancoragem: o RT confirma a estabilidade (a face a barlavento depende das travessas em flexão horizontal — com cunha = rótula, não depende: confirmar).");
} else {
mc = ta; var Bc = 0, Cc = 0; G.trechos.forEach(function (Mc) { Bc += Mc.L; Cc = Math.max(Cc, Mc.L); });
nc = Cc; oc = Bc > 0 ? Cc / Bc : 1; pc = "andaime aberto: base = largura do próprio andaime (" + j(ta, 2) + " m, da linha interna à externa); face = trecho de " + j(Cc, 2) + " m";
}
var Dc = db("estab_nr18", "estabilidade", "Estabilidade sem ancoragem — altura ≤ 4 × menor base (NR-18 18.12.3)", "NR-18 18.12.3 (REGRA)");
Dc.formula = "H/b ≤ 4"; Dc.valores = { H_m: kc, b_m: mc, razao: kc / mc }; Dc.texto = "H = " + j(kc, 2) + " m; " + pc + " → H/b = " + j(kc / mc, 2) + " ≤ 4,00; uso " + j(kc / mc / 4, 3) + ".";
Dc.solicitante = "H/b = " + j(kc / mc, 2); Dc.resistente = "4,00"; eb(Dc, "andaime", kc / mc / 4); fb(Dc);
var Ec = db("tombamento", "estabilidade", "Tombamento sem ancoragem (ELU2)", "NBR 6123:2023 (S2 por faixa de altura) e NBR 8681 (ELU2 = 1,0·G + 1,4·W)");
Ec.confirmarRT = ["cfTela / caTubo", "S3"];
var Fc = qa.pesoTotal;
if (Fc == null) { Ec.texto = "Sem o peso total de fonte (" + Object.keys(Ma).join(", ") + ") o tombamento não é verificado."; Ec.ressalvas.push(Ec.texto); Ec.solicitante = "—"; Ec.resistente = "—"; eb(Ec, "andaime", null, "nao_verificado"); fb(Ec); ba.push("Tombamento sem ancoragem: sem o peso total de fonte."); }
else if (Wa.ok) {
var Gc = Fc * S / 1000 * oc, Hc = bb(0, Math.max(kc, za ? _a : Ca)), Ic = 1.4 * nc * Hc.m, Jc = 1.0 * Gc * mc / 2, Kc = Ic / Jc, Lc = nc * Hc.f;
Ec.formula = "Mtomb = 1,4·L_face·Σ q(z)·cf(y)·Δy·y (faixas de 0,25 m) ≤ Mest = 1,0·G·b/2";
Ec.valores = { Fw_kN: Lc, Mtomb_kNm: Ic, Mest_kNm: Jc, G_kN: Gc, b_m: mc, H_m: kc, Lface_m: nc, bracoResultante_m: Lc > 0 ? Hc.m / Hc.f : 0 };
Ec.texto = "Vento por faixas de altura: Fw = " + j(Lc, 2) + " kN, resultante a " + j(Lc > 0 ? Hc.m / Hc.f : 0, 2) + " m do chão; Mtomb = 1,4·" + j(nc * Hc.m, 2) + " = " + j(Ic, 2) + " kN·m ≤ Mest = 1,0·" + j(Gc, 2) + "·" + j(mc / 2, 3) + " = " + j(Jc, 2) + " kN·m; uso " + j(Kc, 3) + " (" + pc + ").";
Ec.solicitante = j(Ic, 2) + " kN·m"; Ec.resistente = j(Jc, 2) + " kN·m"; eb(Ec, "andaime", Kc); fb(Ec);
if (lc) Ec.ressalvas.push("Anel sem ancoragem: o RT confirma.");
} else { Ec.texto = Wa.motivo; Ec.ressalvas.push(Wa.motivo); Ec.solicitante = "—"; Ec.resistente = "—"; eb(Ec, "andaime", null, "nao_verificado"); fb(Ec); ba.push("Tombamento sem ancoragem: " + Wa.motivo); }
})();
ba.push("Rigidez e resistência da ligação cunha–roseta ao momento e ao corte (a cunha é tratada como rótula): sem fonte pública.");
ba.push("Espigão (emenda do poste) à flexão: tratado como RÓTULA no Ncr e na flexão do poste (M3.3, padrão); contínuo só com espigaoRigido + justificativa do RT; capacidade à tração e à flexão sem fonte.");
ba.push("Olhal da ancoragem (olhal.carga = null): não é verificado — o ensaio de arrancamento em campo (1,5 × ≥ 3 e ≥ 5 %) está em confirmarRT (B-N3 da revisão nº 2).");
if (R.capLigAxialKgf == null) ba.push("Ligação da cunha ao esforço AXIAL do elo transversal (o vento do poste externo passa por ela): sem fonte (capLigAxialKgf não informado); o tubo do elo é verificado em «elo_transversal» (M-N3).");
ba.push("Rodapé metálico: a NR-18 18.9.4.2 c) é REGRA (resistir a 22 kgf/m, texto conferido na revisão nº 1) e o sistema NÃO a verifica — o RT confere (B3).");
ba.push("Ancoragem sob a carga do guarda-corpo (90 kgf/m, até 2,2 kN no topo) e a força nocional: só o vento de serviço entra na força da ancoragem (B1 da revisão nº 1).");
ba.push("Deslizamento das bases sob o vento: a força horizontal que o pórtico leva ao chão (atrito do apoio) não tem fonte — não verificado.");
ba.push("Escada de acesso, alçapão e tela: sem verificação de carga (sem fonte).");
ba.push("Impacto, queda de material e empuxo horizontal de pessoas além do guarda-corpo: fora do escopo.");
ba.push("Material armazenado sobre o andaime durante a tempestade: não considerado (Q = 0 na combinação do vento) — não deixar material sobre o andaime fora do horário de trabalho.");
if (!za) _.avisos.push("Andaime sem tela de fachada (tela = false): a NR-18 18.12.15 manda tela da 1ª plataforma até 2 m acima da última — o RT justifica; o vento usa a faixa cheia do guarda-corpo (18.9.4.2 d).");
if (Q) ca.push("Linha ESTRIBO: o M01 não traz pesos nem cargas — pisos, ligações e pesos ficam NÃO VERIFICADOS; os tubos usam o Ø48,3 × 3,0 do catálogo.");
if (lb.length) _.avisos.push("Piso sem a transversal de apoio no modelo: " + lb.slice(0, 5).join(", ") + (lb.length > 5 ? "…" : "") + " — a carga desses pisos não foi levada ao poste.");
_.verificacoes = cb.filter(function (kc) { return kc.pecas.length || (kc.valores && Object.keys(kc.valores).length) || kc.texto; });
_.parametrosInvalidos.forEach(function (kc) {
_.verificacoes.forEach(function (lc) {
if (kc.tipos.indexOf(lc.tipo) < 0) return;
lc.ressalvas.push("Parâmetro «" + kc.chave + "» inválido: " + kc.motivo + (lc.estado === "falha" ? " — a FALHA já calculada permanece (o parâmetro inválido não a apaga)." : "."));
var mc = false;
Object.keys(lc.porPeca).forEach(function (oc) { var pc = lc.porPeca[oc]; if (pc.estado === "falha") { mc = true; } else { pc.estado = "nao_verificado"; pc.uso = null; } });
if (mc) { lc.estado = "falha"; var nc = null; Object.keys(lc.porPeca).forEach(function (oc) { var pc = lc.porPeca[oc]; if (pc.estado === "falha" && pc.uso != null && (nc == null || pc.uso > nc)) nc = pc.uso; }); lc.uso = nc; }
else { lc.estado = "nao_verificado"; lc.uso = null; }
});
});
_.ok = true;
if (!I.semCorrigir) {
I.cache = I.cache || {};
_.verificacoes.forEach(function (kc) { if ((kc.estado === "falha" || kc.estado === "atencao") && kc.uso != null && kc.uso > 0.90 + 1e-9) kc.corrigir = C(G, H, R, kc, I.cache, J); });
}
_.resumo = d.resumir(_.verificacoes);
_.pendenciasRT = s(R, G);
return _;
}
var y = [3.14, 2.48, 2.14, 1.64, 1.14, 0.80];
function z(G) {
var H = G.par, I = 0, J = Infinity, K = H.levanteMax || 2.0;
G.trechos.forEach(function (Q) { i(Q.vaos).forEach(function (R) { I = Math.max(I, R); J = Math.min(J, R); }); });
if (!(I > 0)) return [];
var L = [], M = [], N = [], O, P;
for (O = Math.floor(6 / I + 1e-9); O >= 1; O--) L.push(Math.round(O * I * 100) / 100);
for (P = Math.floor(6 / K + 1e-9); P >= 1; P--) M.push(Math.round(P * K * 100) / 100);
L.forEach(function (Q) { M.forEach(function (R) { if (Q * R > 36 + 1e-9 || Q > H.ancH + 1e-9 || R > H.ancV + 1e-9 || Q * R >= H.ancH * H.ancV - 1e-9) return; N.push({ ancH: Q, ancV: R }); }); });
N.sort(function (Q, R) { return R.ancH * R.ancV - Q.ancH * Q.ancV; });
return N;
}
function A(G, H) { return G.filter(function (I) { return I < H - 1e-9; }); }
function B(G, H, I) {
var J = G.par, K = [];
function L(P, Q) { K.push({ par: P, texto: Q }); }
function M() {
z(G).forEach(function (P) { L({ ancH: P.ancH, ancV: P.ancV }, "malha de ancoragem de " + j(J.ancH, 1) + " × " + j(J.ancV, 1) + " m para " + j(P.ancH, 2) + " × " + j(P.ancV, 1) + " m (ancH múltiplo do vão, ancV múltiplo do levante)"); });
}
function N() {
A(y, J.vaoMax).forEach(function (P) {
var Q = { vaoMax: P }, R = "vão máximo de " + j(J.vaoMax, 2) + " m para " + j(P, 2) + " m (próximo módulo do catálogo)";
if (J.acesso === "alcapao" && P < 2.48 - 1e-9) { Q.acesso = "escada"; R += " e acesso por escada externa (o alçapão da linha roseta só existe no vão de 2,48 m)"; }
L(Q, R);
});
}
var O = I.tipo;
if (O === "piso" || O === "alcapao") N();
else if (O === "guarda" || O === "guarda_poste") { if (J.tela && !J.ancTopo && J.ancoragem !== "nenhuma") L({ ancTopo: true }, "ancoragem no topo da tela (ancTopo)"); N(); if (!J.guardaInterno) L({ guardaInterno: true }, "guarda-corpo também na face interna"); }
else if (O === "poste" || O === "ancoragem" || O === "espigao") { if (J.tela && !J.ancTopo && J.ancoragem !== "nenhuma") L({ ancTopo: true }, "ancoragem no topo da tela (ancTopo)"); M(); N(); }
else if (O === "diagonal" || O === "travessa_long") { if (O === "travessa_long") M(); A([5, 4, 3, 2, 1], J.diagCada).forEach(function (P) { L({ diagCada: P }, "uma torre de diagonais a cada " + P + " vão(s) (em vez de " + J.diagCada + ")"); }); }
else if (O === "transversal" || O === "no_cunha") { A([1.64, 1.14, 0.80], J.larguraModulo).forEach(function (P) { L({ larguraModulo: P }, "largura do módulo (vão da transversal) de " + j(J.larguraModulo, 2) + " m para " + j(P, 2) + " m"); }); N(); }
else if (O === "estabilidade") { if (J.ancoragem === "nenhuma") L({ ancoragem: "tubo" }, "ancorar o andaime na fachada (ancoragem por tubo/gancho)"); }
return K;
}
function C(G, H, I, J, K, L) {
d = L;
var M = d.AN(), N = [], O = B(G, I, J), P = null, Q = null;
for (var R = 0; R < O.length && !P; R++) {
var S = d.clone(G.par); Object.keys(O[R].par).forEach(function (Y) { S[Y] = O[R].par[Y]; });
var T = JSON.stringify(S), U = K[T];
if (!U) {
var V = null; try { V = M.montar(S); } catch (Y) { V = null; }
if (!V || !V.ok) { K[T] = { ok: false, verificacoes: [] }; continue; }
U = K[T] = x(V, H, { semCorrigir: true }, L);
}
var W = null; U.verificacoes.forEach(function (Y) { if (Y.tipo === J.tipo) W = W && W.uso != null && (Y.uso == null || Y.uso <= W.uso) ? W : Y; });
if (!W || W.uso == null) continue;
if (W.uso <= 0.90 + 1e-9) P = { cand: O[R], uso: W.uso, resumo: U.resumo };
else if (W.uso <= 1.0 + 1e-9 && !Q) Q = { cand: O[R], uso: W.uso, resumo: U.resumo };
}
var X = P || Q;
if (X) N.push({ texto: "Alterar: " + X.cand.texto + " — refeito, esta verificação passa (uso " + j(X.uso, 3) + ")." + (X.resumo ? " Resultado geral: " + X.resumo : ""), par: X.cand.par, calc: null, usoRefeito: X.uso, refeito: true });
if (J.tipo === "piso") N.push({ texto: "Reduzir a carga de serviço (qServ) ou usar o piso da tabela de maior capacidade (vão menor) — decisão do RT.", par: null, calc: null });
if (J.tipo === "apoio") N.push({ texto: "Aumentar a área do calço (área necessária = N de serviço / sigmaSolo) ou melhorar o apoio — decisão do RT.", par: null, calc: null });
if (J.tipo === "guarda_poste" || J.tipo === "guarda") N.push({ texto: "Escora / mão-francesa do poste na altura do guarda-corpo, ou guarda-corpo ensaiado (laudo): o laudo só libera com o RT registrando o nº (estado fica em atenção, nunca verde) — o cálculo não modela.", par: null, calc: { guardaLaudo: "<nº do laudo>" }, exigeLaudo: true });
if (!X && J.tipo !== "piso" && J.tipo !== "apoio" && J.tipo !== "guarda_poste") N.push({ texto: "Nenhum valor dos parâmetros testados resolve só por si: reduzir a carga de serviço (qServ) ou reprojetar com o RT.", par: null, calc: null });
return N;
}
function D(G, H) {
var I = {};
if (!G || !G.ok || !H || !H.ok) return I;
var J = {}; H.verificacoes.forEach(function (P) { J[P.id] = P; });
function K(P, Q) {
var R = Q && Q.porPeca[P]; if (!R) return false;
var S = I[P], T = { estado: R.estado, uso: R.uso, verificacao: Q.id };
if (!S || L(T.estado) > L(S.estado) || (T.estado === S.estado && (T.uso || 0) > (S.uso || 0))) I[P] = T;
return true;
}
function L(P) { return { ok: 0, nao_verificado: 1, atencao: 2, falha: 3 }[P]; }
function M(P) { return P.map(function (Q) { return J[Q]; }).filter(function (Q) { return !!Q; }); }
var N = { poste: ["poste_multi", "guarda_poste"], travessa: ["transversal_multi", "travessa_long_multi"], transversal: ["transversal_multi"], guarda: ["guarda_travessao", "guarda_pontual", "guarda_altura"], intermediaria: ["guarda_interm", "guarda_altura"], diagonal: ["diagonal_multi"], diagonalTransv: ["diagonal_multi"], ancoragem: ["ancoragem"] };
G.barras.forEach(function (P) {
var Q = false; M(N[P.papel] || []).forEach(function (R) { if (K(P.id, R)) Q = true; });
if (J.elo_transversal && J.elo_transversal.porPeca[P.id] && (J.elo_transversal.porPeca[P.id].estado === "falha" || J.elo_transversal.porPeca[P.id].estado === "atencao")) { K(P.id, J.elo_transversal); Q = true; }
if (!Q) I[P.id] = { estado: "nao_verificado", uso: null, verificacao: null };
});
var O = {}; G.barras.forEach(function (P) { O[P.id] = P; });
G.conexoes.forEach(function (P) {
var Q = false;
if (P.tipo === "cunha") { if (K(P.id, J.no_cunha)) Q = true; if (!Q) { var R = O[P.barras[0]]; var S = R && I[R.id]; if (S && R.papel !== "transversal" && R.papel !== "travessa") { I[P.id] = S.estado === "falha" || S.estado === "atencao" ? { estado: S.estado, uso: S.uso, verificacao: S.verificacao } : { estado: "nao_verificado", uso: null, verificacao: null }; Q = true; } } }
else if (P.tipo === "espigao") { if (K(P.id, J.espigao)) Q = true; }
else if (P.tipo === "base") { var T = null; P.barras.forEach(function (U) { if (I[U]) T = T; }); }
if (!Q) I[P.id] = { estado: "nao_verificado", uso: null, verificacao: null };
});
G.pranchas.forEach(function (P) { var Q = false; M(["piso_multi", "alcapao_multi"]).forEach(function (R) { if (K(P.id, R)) Q = true; }); if (!Q) I[P.id] = { estado: "nao_verificado", uso: null, verificacao: null }; });
G.rodapes.forEach(function (P) { I[P.id] = { estado: "nao_verificado", uso: null, verificacao: null }; });
G.bases.forEach(function (P) { var Q = false; M(["base_multi", "apoio"]).forEach(function (R) { if (K(P.id, R)) Q = true; }); if (!Q) I[P.id] = { estado: "nao_verificado", uso: null, verificacao: null }; });
G.calcos.forEach(function (P) { var Q = false; M(["calco", "apoio"]).forEach(function (R) { if (K(P.id, R)) Q = true; }); if (!Q) I[P.id] = { estado: "nao_verificado", uso: null, verificacao: null }; });
return I;
}
function E(G, H, I) {
d = I; H = H || {};
var J = d.AN(), K = H.calc || {}, L = H.maxIter || 8, M = {}, N = [];
var O = J.normalizar(G || {}), P = d.clone(O);
function Q(ka) {
var la = JSON.stringify(ka); if (M[la]) return M[la];
var ma = null; try { ma = J.montar(ka); } catch (oa) { ma = null; }
if (!ma || !ma.ok) return (M[la] = { ok: false, erro: ma && ma.erro });
var na = x(ma, K, { semCorrigir: true }, I);
return (M[la] = { ok: true, m: ma, c: na, sc: d.pontuar(na) });
}
var R = Q(O), S = [];
if (!R.ok) return { passou: false, erro: "o andaime não monta com estes parâmetros" + (R.erro ? ": " + R.erro : ""), par: O, mudancas: [], falhas: [], pendencias: [] };
S.push({ rotulo: "par de entrada", n: R.sc.n, soma: R.sc.soma });
function T(ka, la) { return ka.verificacoes.filter(function (ma) { return ma.estado === "falha" && (!la || la.indexOf(ma.tipo) >= 0); }); }
function U(ka, la) { return T(ka, la).sort(function (ma, na) { return (na.uso || 0) - (ma.uso || 0); }).slice(0, 3).map(function (ma) { return ma.titulo + " (uso " + j(Math.min(ma.uso == null ? 99 : ma.uso, 99), 2) + ")"; }).join("; "); }
function V(ka, la, ma, na) { Object.keys(ka).forEach(function (oa) { if (JSON.stringify(ka[oa]) !== JSON.stringify(O[oa])) N.push({ campo: oa, de: O[oa], para: ka[oa], motivo: na + " — " + U(la, ma) }); }); O = ka; }
function W(ka, la, ma) {
var na = null, oa = null;
for (var pa = 0; pa < ka.length; pa++) {
var qa = d.clone(O); Object.keys(ka[pa]).forEach(function (sa) { qa[sa] = ka[pa][sa]; });
var ra = Q(qa); if (!ra.ok) continue;
if (!d.melhor(ra.sc, R.sc) && !(ra.sc.n === R.sc.n && T(ra.c, la).length < T(R.c, la).length)) continue;
if (T(ra.c, la).length === 0) { na = qa; oa = ra; break; }
if (!oa || d.melhor(ra.sc, oa.sc)) { na = qa; oa = ra; }
}
if (!na) return false;
V(na, R.c, la, ma); R = oa; S.push({ rotulo: ma, n: R.sc.n, soma: R.sc.soma }); return true;
}
var X = ["diagonal", "estabilidade"], Y = ["guarda", "guarda_poste", "poste"], Z = ["ancoragem", "poste", "espigao", "travessa_long"];
var _ = [
function () { if (!(O.tela && O.ancoragem !== "nenhuma" && !O.ancTopo) || !T(R.c, Y).length) return false; return W([{ ancTopo: true }], Y, "ancoragem no topo da tela (ancTopo)"); },
function () {
if (O.ancoragem === "nenhuma" || !T(R.c, Z).length) return false;
var ka = z(R.m).map(function (la) { return { ancH: la.ancH, ancV: la.ancV }; });
return W(ka, Z, "malha de ancoragem (NBR 6494 4.5.2: ≤ 6 m e ≤ 36 m²; ancH múltiplo do vão, ancV múltiplo do levante)");
},
function () {
var ka = []; y.forEach(function (la) { if (la < O.vaoMax - 1e-9) { var ma = { vaoMax: la }; if (O.acesso === "alcapao" && la < 2.48 - 1e-9) ma.acesso = "escada"; ka.push(ma); } });
if (!ka.length || !T(R.c).length) return false;
return W(ka, null, "vão máximo menor (próximo módulo do catálogo; abaixo de 2,48 m o alçapão não existe e o acesso passa a escada externa)");
},
function () { var ka = []; [4, 3, 2, 1].forEach(function (la) { if (la < O.diagCada) ka.push({ diagCada: la }); }); if (!ka.length || !T(R.c, X).length) return false; return W(ka, X, "uma torre de diagonais mais perto (diagCada menor)"); }
];
var $ = 0;
while ($ < L && T(R.c).length) {
var aa = false;
for (var ba = 0; ba < _.length && !aa; ba++) aa = _[ba]();
if (!aa) break;
$++;
}
if (T(R.c).length && O.ancoragem !== "nenhuma" && $ < L) {
var ca = { vaoMax: Math.min(O.vaoMax, 0.80), ancH: Math.min(O.ancH, 0.8), ancV: Math.min(O.ancV, O.levanteMax || 2.0) };
if (T(R.c, X).length) ca.diagCada = 1;
if (O.acesso === "alcapao") ca.acesso = "escada";
if (Object.keys(ca).some(function (ka) { return JSON.stringify(ca[ka]) !== JSON.stringify(O[ka]); })) {
var da = d.clone(O); Object.keys(ca).forEach(function (ka) { da[ka] = ca[ka]; }); var ea = Q(da);
if (ea.ok && d.pontuar(ea.c).maior < d.pontuar(R.c).maior - 1e-6) {
Object.keys(ca).forEach(function (ka) { if (JSON.stringify(ca[ka]) !== JSON.stringify(O[ka])) N.push({ campo: ka, de: O[ka], para: ca[ka], motivo: "densificação máxima do gerador (vão 0,80 m, ancoragem em toda estação em todo nível, torre de diagonais em todo vão) — maior uso " + j(d.pontuar(R.c).maior, 2) + " → " + j(d.pontuar(ea.c).maior, 2) }); });
var fa = O;
O = da; R = ea; $++; S.push({ rotulo: "densificação máxima", n: R.sc.n, soma: R.sc.soma });
if (!T(R.c).length) {
["ancV", "ancH", "vaoMax"].forEach(function (ka) {
if (!(ka in ca) || JSON.stringify(ca[ka]) === JSON.stringify(fa[ka])) return;
var la = d.clone(O); la[ka] = fa[ka]; if (ka === "vaoMax" && fa.acesso !== O.acesso) la.acesso = fa.acesso;
var ma = Q(la); if (!ma.ok || T(ma.c).length) return;
N.push({ campo: ka, de: O[ka], para: fa[ka], motivo: "desfeito: o andaime passa sem esta densificação (M3.3, M-N1)" });
if (ka === "vaoMax" && fa.acesso !== O.acesso) N.push({ campo: "acesso", de: O.acesso, para: fa.acesso, motivo: "desfeito junto com o vão" });
O = la; R = ma; S.push({ rotulo: "desfeito: " + ka, n: R.sc.n, soma: R.sc.soma });
});
}
}
}
}
(function () {
var ka = {}, la = [];
N.forEach(function (ma) { if (!ka[ma.campo]) { ka[ma.campo] = { campo: ma.campo, de: ma.de, para: ma.para, motivo: ma.motivo, passos: 1 }; la.push(ma.campo); } else { ka[ma.campo].para = ma.para; ka[ma.campo].passos++; } });
N = la.map(function (ma) { return ka[ma]; }).filter(function (ma) { return JSON.stringify(ma.de) !== JSON.stringify(ma.para); });
})();
var ga = x(R.m, K, {}, I);
function ha(ka) { return ka.estado !== "nao_verificado" || ((ka.tipo === "poste" || ka.tipo === "guarda_poste") && ga.vento && ga.vento.ok); }
var ia = ga.verificacoes.filter(function (ka) { return ka.estado === "falha"; });
var ja = ia.map(function (ka) { if (ka.uso != null && ka.uso >= 99 - 1e-6) return ka.titulo + " (uso 99): a estação virou MECANISMO (as emendas do poste são rótulas por padrão, sem fonte da rigidez do espigão, e " + (R.m.par && R.m.par.tela ? "o nó de apoio fica sem rotação travada" : "sem tela o topo do poste fica só com apoio de translação") + ") — não é falta de contraventamento em planta. Caminhos: usar tela (o topo vira levante completo), o RT conferir a emenda como contínua (espigaoRigido + espigaoJustificativa) ou cálculo do RT"; return ka.titulo + " (uso " + j(Math.min(ka.uso == null ? 99 : ka.uso, 99), 2) + ") — já no limite do que o gerador altera (vão, malha de ancoragem, ancoragem de topo, torres de diagonais; a geometria do topo com tela e a ancoragem em nó de transversal já são do motor): o que falta é contraventamento em planta ou diagonal no plano interno (o sistema não calcula), escora/guarda-corpo ensaiado (laudo), carga ou tela menores, ou cálculo do RT"; });
return {
faltam: ja, par: O, parOriginal: P, modelo: R.m, calc: ga, mudancas: N, historico: S, iteracoes: $, passou: ia.length === 0,
falhas: ia.map(function (ka) { return { id: ka.id, titulo: ka.titulo, uso: ka.uso, corrigir: ka.corrigir }; }),
atencao: ga.verificacoes.filter(function (ka) { return ka.estado === "atencao"; }).map(function (ka) { return { id: ka.id, titulo: ka.titulo, uso: ka.uso }; }),
pendenciasTexto: (ga.pendencias || []).slice(),
pendencias: ga.verificacoes.filter(function (ka) { return ka.estado === "nao_verificado"; }).map(function (ka) { return { id: ka.id, titulo: ka.titulo, motivo: (ka.ressalvas && ka.ressalvas[0]) || ka.texto || "" }; }),
maiorUso: ga.verificacoes.reduce(function (ka, la) { return la.uso != null && ha(la) ? Math.max(ka, Math.min(la.uso, 99)) : ka; }, 0),
maiorUsoEm: (function () { var ka = null; ga.verificacoes.forEach(function (la) { if (la.uso != null && ha(la) && (!ka || la.uso > ka.uso)) ka = la; }); return ka ? ka.id : null; })()
};
}
var F = { versao: "M4-C", _legado: e, pendenciasRT: r, calcular: x, simulacao: D, corrigir: C, montarInteligente: E, extrasPadrao: n, porteEstacao: function (G, H, I, J) { d = J || d; return w(G, H, I); } };
a.AndaimeMultiCalc = F;
if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
