/*RA:92433be65c30f279aea7d3dc37ce4893:e6c315c7cf22ea4453d1a28fd0f91ccc*/
(function (a) {
"use strict";
function b(O, P) { if (a[O]) return a[O]; if (typeof require === "function") { try { return require(P); } catch (Q) {} } return null; }
function c() { return b("BimTerreno", "./bimterreno.js"); }
function d() { return b("InfBueiroDados", "./infbueirodados.js"); }
function e() { return b("InfBueiroHid", "./infbueirohid.js"); }
function f(O) { return Array.isArray(O) ? O : []; }
function g(O) { return O == null ? "" : String(O); }
function h(O) { return typeof O === "number" && isFinite(O); }
function i(O, P) { if (O == null || O === "") return P; var Q = Number(String(O).replace(",", ".")); return isFinite(Q) ? Q : P; }
function j(O) { return Math.round(O * 1e4) / 1e4; }
function k(O) { return Math.round(O * 1e3) / 1e3; }
function l(O) { return Math.round(O * 100) / 100; }
function m(O, P) { O = Number(O); return isFinite(O) ? O.toFixed(P).replace(".", ",") : "?"; }
var n = 256 * 1024;
var o = ["infBueiro", "infBueiroApagar"];
function p(O) { return !!O && typeof O.op === "string" && o.indexOf(O.op) >= 0; }
var q = { folgaVala: 0.30, espBerco: 0.15, nM: 0.015 };
var r = { L: [1, 200], folgaVala: [0, 2], espBerco: [0, 0.6], nM: [0.008, 0.04], TW: [0, 50], HWadm: [0.05, 30], recobrimentoMin: [0, 10], carga: [0, 2000], folgaGreide: [0, 5] };
var s = { L: "Comprimento do bueiro (m)", folgaVala: "Folga lateral da vala (m)", espBerco: "Espessura do berço sob o tubo (m)", nM: "n de Manning", TW: "Altura d'água de jusante TW (m)", HWadm: "HW admissível (m)", recobrimentoMin: "Recobrimento mínimo (m)", folgaGreide: "Folga da água sob o greide (m)", carga: "Carga de projeto do tubo (kN/m)" };
function t(O) {
var P = d(), Q = O.forma === "celular" ? "celular" : "tubular", R = P && (Q === "celular" ? P.CELULAR : P.TUBULAR)[O.tipo];
if (!R) return "tipo de bueiro desconhecido";
if (Q === "tubular") { return R.dn.map(P.chaveDN).indexOf(P.chaveDN(O.dn)) >= 0 ? null : "diâmetro sem projeto-tipo em " + O.tipo; }
return R.secoes.some(function (S) { return Math.abs(S[0] - O.B) < 1e-9 && Math.abs(S[1] - O.H) < 1e-9; }) ? null : "seção celular sem projeto-tipo em " + O.tipo;
}
function u(O) {
O = O || {}; if (O.id == null) return null;
var P = i(O.x, NaN), Q = i(O.z, NaN), R = i(O.ang, NaN), S = i(O.L, NaN), T = i(O.cotaMont, NaN), U = i(O.cotaJus, NaN);
if (![P, Q, R, S, T, U].every(h)) return null;
var V = O.forma === "celular" ? "celular" : "tubular", W = { op: "infBueiro", id: String(O.id), x: j(P), z: j(Q), ang: j(R), L: k(Math.min(r.L[1], Math.max(r.L[0], S))), cotaMont: k(T), cotaJus: k(U), forma: V, tipo: g(O.tipo) };
if (V === "tubular") W.dn = k(i(O.dn, NaN)); else { W.B = k(i(O.B, NaN)); W.H = k(i(O.H, NaN)); }
if (g(O.nome)) W.nome = g(O.nome).slice(0, 80);
["keId", "topoId", "eixoId"].forEach(function (ba) { if (O[ba] != null && O[ba] !== "") W[ba] = String(O[ba]).slice(0, 120); });
Object.keys(r).forEach(function (ba) { if (ba === "L") return; var ca = i(O[ba], NaN); if (h(ca)) W[ba] = j(Math.min(r[ba][1], Math.max(r[ba][0], ca))); });
var X = i(O.cotaGreide, NaN); if (h(X)) W.cotaGreide = k(X);
if (O.caixa && h(i(O.caixa.B, NaN)) && h(i(O.caixa.C, NaN)) && h(i(O.caixa.H, NaN))) W.caixa = { B: k(i(O.caixa.B, 0)), C: k(i(O.caixa.C, 0)), H: k(i(O.caixa.H, 0)) };
if (O.bacia && h(i(O.bacia.areaKm2, NaN))) {
var Y = O.bacia; W.bacia = { areaKm2: j(i(Y.areaKm2, 0)), L_km: j(i(Y.L_km, 0)), H_m: k(i(Y.H_m, 0)) };
if (f(Y.exutorio).length === 3) W.bacia.exutorio = Y.exutorio.map(function (ba) { return k(i(ba, 0)); });
var Z = Y.contorno, _ = [];
if (f(Z).length && Array.isArray(Z[0])) Z.forEach(function (ba) { _.push(k(i(ba[0], 0)), k(i(ba[1], 0))); }); else f(Z).forEach(function (ba) { _.push(k(i(ba, 0))); });
if (_.length >= 6 && _.length <= 8000 && _.length % 2 === 0) W.bacia.contorno = _;
}
if (O.chuva && O.chuva.idf) { var $ = O.chuva.idf; W.chuva = { idf: { K: i($.K, NaN), a: i($.a, NaN), b: i($.b, NaN), c: i($.c, NaN), fonte: g($.fonte).slice(0, 200) }, Tr: i(O.chuva.Tr, NaN) }; if (h(i(O.chuva.TrVerif, NaN))) W.chuva.TrVerif = i(O.chuva.TrVerif, 0); }
if (O.chuva && f(O.chuva.tabela).length >= 4 && f(O.chuva.tabela).length <= 200 && f(O.chuva.tabela).length % 2 === 0) { var aa = f(O.chuva.tabela).map(function (ba) { return i(ba, NaN); }); if (aa.every(h)) { W.chuva = W.chuva || { Tr: i(O.chuva.Tr, NaN) }; W.chuva.tabela = aa.map(function (ba) { return k(ba); }); if (!W.chuva.idf) W.chuva.idf = { K: NaN, a: NaN, b: NaN, c: NaN, fonte: "" }; } }
if (O.hid && typeof O.hid === "object") { W.hid = {}; ["metodo", "tcMetodo", "metodoHut"].forEach(function (ba) { if (O.hid[ba]) W.hid[ba] = String(O.hid[ba]).slice(0, 30); });
["K", "pr", "C", "CN", "QManual", "duracaoMin", "tcMinimo", "limiteRacionalKm2", "tcManual", "duMin", "tpcMin", "pmMmH", "intensidadeMmH", "duracaoChuvaMin"].forEach(function (ba) { var ca = i(O.hid[ba], NaN); if (h(ca)) W.hid[ba] = ca; });
if (O.hid.distribuicao === true) W.hid.distribuicao = true; }
return W;
}
function v(O) { return { op: "infBueiroApagar", id: "ap" + String(O) + "-" + Date.now().toString(36), alvo: String(O) }; }
function w(O) {
if (!p(O)) return undefined;
var P; try { P = JSON.stringify(O).length; } catch (S) { return false; }
if (P > n || O.id == null) return false;
if (O.op === "infBueiroApagar") return O.alvo != null;
if (![O.x, O.z, O.ang, O.L, O.cotaMont, O.cotaJus].every(h) || Math.abs(O.x) > 1e6 || Math.abs(O.z) > 1e6) return false;
if (O.L < r.L[0] || O.L > r.L[1]) return false;
if (O.forma !== "tubular" && O.forma !== "celular") return false;
var Q = d(); if (Q && t(O)) return false;
var R; for (R in r) { if (R === "L") continue; if (O[R] != null && !(h(O[R]) && O[R] >= r[R][0] && O[R] <= r[R][1])) return false; }
if (O.nome != null && (typeof O.nome !== "string" || O.nome.length > 80)) return false;
return true;
}
function x(O) {
var P = {}, Q = [];
f(O).forEach(function (S) {
if (!S || typeof S.op !== "string") return;
if (S.op === "infBueiro" && S.id != null) { if (!P[S.id]) Q.push(String(S.id)); P[S.id] = S; }
else if (S.op === "infBueiroApagar" && S.alvo != null) { delete P[S.alvo]; Q = Q.filter(function (T) { return T !== String(S.alvo); }); }
});
var R = {}; return Q.filter(function (S) { if (R[S] || !P[S]) return false; R[S] = 1; return true; }).map(function (S) { return P[S]; });
}
function y(O, P) { var Q = {}, R; for (R in O) Q[R] = O[R]; for (R in P) Q[R] = P[R]; return u(Q); }
function z(O) {
var P = e(), Q = O.hid || {}, R = O.bacia, S = O.chuva, T = [], U = [];
if (h(i(Q.QManual, NaN))) return { ok: true, Q: Q.QManual, manual: true, metodo: "vazão informada pelo projetista (sem cálculo de bacia)", avisos: ["Vazão informada à mão: o programa não verificou a hidrologia."], pendencias: [], Tr: S && S.Tr };
if (!R) { T.push("pendente: bacia de contribuição (clique o eixo no talvegue para delimitar) ou a vazão informada."); return { ok: false, pendencias: T, avisos: U }; }
var V = P.escolherMetodo({ areaKm2: R.areaKm2, CN: Q.CN }, { metodo: Q.metodo || "auto", limiteRacionalKm2: Q.limiteRacionalKm2 }), W = P.TC_PADRAO[V], X = Q.tcMetodo && Q.tcMetodo !== "padrao" ? Q.tcMetodo : W, Y;
if (h(i(Q.tcManual, NaN))) Y = { ok: true, tcMin: Q.tcManual, formula: "informado", fonte: "projetista", avisos: [], pendencias: [] };
else { Y = P.tempoConcentracao(X, { L: R.L_km, H: R.H_m, A: R.areaKm2, K: Q.K, pr: Q.pr }); if (Y.ok) { Y.padraoDoMetodo = X === W && (!Q.tcMetodo || Q.tcMetodo === "padrao"); Y.avisos = f(Y.avisos).concat(Y.padraoDoMetodo ? ["tc pela " + Y.formula + ", padrão do método " + (V === "hut" ? "hidrograma unitário" : "racional") + " (IPR-715, p. 84-86)."] : []); } }
if (!Y.ok) return { ok: false, pendencias: Y.pendencias.slice(), avisos: U, tc: Y };
var Z = P.vazao({ areaKm2: R.areaKm2, C: Q.C, CN: Q.CN, tcMin: Y.tcMin }, { idf: S && S.idf, tabela: S && S.tabela, Tr: S && S.Tr, metodo: Q.metodo || "auto", duracaoMin: Q.duracaoMin, tcMinimo: Q.tcMinimo, distribuicao: Q.distribuicao, limiteRacionalKm2: Q.limiteRacionalKm2, metodoHut: Q.metodoHut, duMin: Q.duMin, tpcMin: Q.tpcMin, pmMmH: Q.pmMmH, intensidadeMmH: Q.intensidadeMmH, duracaoChuvaMin: Q.duracaoChuvaMin });
if (Y.tcMin != null && Q.tcMinimo != null && Y.tcMin < Q.tcMinimo && V === "hut") Z.avisos = f(Z.avisos).concat(["tcMinimo vale só para o racional."]);
if (!Z.ok) return { ok: false, pendencias: Z.pendencias.slice(), avisos: f(Z.avisos), tc: Y };
return { ok: true, Q: Z.Q, tc: Y, vazao: Z, metodo: Z.metodo, escolha: Z.escolha, avisos: f(Y.avisos).concat(f(Z.avisos)), pendencias: [], Tr: S.Tr };
}
function A(O, P, Q, R) {
var S = d(), T = R ? R.linhas : (O.forma === "celular" ? S.CELULAR[O.tipo].linhas : S.TUBULAR[O.tipo].linhas);
var U = Math.cos(O.ang), V = Math.sin(O.ang), W = -V, X = U, Y = O.L, Z = O.x, _ = O.z;
var $ = O.forma === "celular" ? S.CEL_PAREDE : (S.TUBO_E[S.chaveDN(O.dn)] != null ? S.TUBO_E[S.chaveDN(O.dn)] : null);
var aa = O.forma === "celular" ? O.H : O.dn, ba = O.forma === "celular" ? O.B : O.dn;
var ca = ba + 2 * ($ || 0), da = aa + 2 * ($ || 0), ea = ca + S.ESPACO_TUBOS, fa = [], ga;
var ha = [Z - U * Y / 2, _ - V * Y / 2], ia = [Z + U * Y / 2, _ + V * Y / 2];
for (ga = 0; ga < T; ga++) { var ja = (ga - (T - 1) / 2) * ea; fa.push({ ini: [ha[0] + W * ja, ha[1] + X * ja], fim: [ia[0] + W * ja, ia[1] + X * ja], off: ja }); }
var ka = T * ca + (T - 1) * S.ESPACO_TUBOS;
var la = { ux: U, uz: V, vx: W, vz: X, M: ha, J: ia, linhas: fa, n: T, e: $, Hint: aa, Bint: ba, De: ca, Hex: da, larguraTotal: ka, forma: O.forma, eAprox: !!(S.E_ESTIMADO && S.E_ESTIMADO[S.chaveDN(O.dn)]) };
la.fundoM = O.cotaMont; la.fundoJ = O.cotaJus;
la.bocas = [];
var ma = O.forma === "tubular" ? S.BOCA[S.chaveDN(O.dn)] : null;
if (ma) {
var na = (T - 1) * ea, oa = Math.PI / 6, pa = ma.e != null ? ma.e : (S.E_ESTIMADO[S.chaveDN(O.dn)] || 0.2);
[["montante", ha, -1, O.cotaMont], ["jusante", ia, 1, O.cotaJus]].forEach(function (qa) {
var ra = qa[1], sa = qa[2], ta = qa[3] - S.ESP_LAJE_ILUSTRATIVA;
var ua = function (va) { return [ra[0] + sa * U * (ma.c * Math.cos(oa)) + va * W * (ma.a / 2 + na / 2 + ma.c * Math.sin(oa)), ra[1] + sa * V * (ma.c * Math.cos(oa)) + va * X * (ma.a / 2 + na / 2 + ma.c * Math.sin(oa))]; };
la.bocas.push({ lado: qa[0], P: ra, sinal: sa, a: ma.a + na, b: ma.b, c: ma.c, h: ma.h, e: pa, L: ma.L + na, base: ta, topoTesta: ta + ma.h, topoPonta: ta + pa,
testa: B(ra, U, V, W, X, sa, ma.b, ma.a + na),
alas: [1, -1].map(function (va) { var wa = [ra[0] + W * va * (ma.a + na) / 2 + U * sa * ma.b, ra[1] + X * va * (ma.a + na) / 2 + V * sa * ma.b]; var xa = ua(va); xa = [xa[0] + U * sa * ma.b, xa[1] + V * sa * ma.b]; return { ini: wa, fim: xa, esp: ma.b }; }) });
});
} else la.bocasPendente = O.forma === "celular" ? S.CEL_AVISO_DADOS : "sem desenho de boca para este diâmetro";
if (O.caixa) la.caixa = { B: O.caixa.B, C: O.caixa.C, H: O.caixa.H, P: ha, s: -1 };
la.zFundoVala = function (qa) { return (O.cotaMont + (O.cotaJus - O.cotaMont) * qa) - ($ || 0) - (O.espBerco != null ? O.espBerco : q.espBerco); };
la.cotaFundo = function (qa) { return O.cotaMont + (O.cotaJus - O.cotaMont) * qa; };
return la;
}
function B(O, P, Q, R, S, T, U, V) {
var W = V / 2, X = [[-W, 0], [W, 0], [W, U], [-W, U]];
return X.map(function (Y) { return [O[0] + R * Y[0] + P * T * Y[1], O[1] + S * Y[0] + Q * T * Y[1]]; });
}
function C(O, P, Q, R) {
var S = d(), T = [], U = [], V = { tubo_m: null, concretoBocas: null, formaBocas: null, berco: null, bercoForma: null, escavacao: null, reaterro: null, pendencias: T, avisos: U };
var W = P.n, X = O.L, Y = O.folgaVala != null ? O.folgaVala : q.folgaVala, Z = P.larguraTotal + 2 * Y;
V.tubo_m = l(X * W); V.larguraVala = k(Z); V.comprimento = X;
if (O.forma === "tubular") {
var _ = S.chaveDN(O.dn), $ = W === 1 ? S.BOCA[_] : (S.BOCA_N[O.tipo] || {})[_], aa = S.BOCA[_];
if ($) { V.concretoBocas = k(2 * $.conc); V.formaBocas = l(2 * $.forma); V.fonteBocas = "IPR-736, desenhos 6.5/6.7/6.9 (edição 2018, substituída pela Emenda 3): quadro por boca x 2"; }
else T.push("pendente: concreto e fôrma das bocas deste diâmetro");
var ba = (S.BERCO_M[O.tipo] || {})[_];
if (ba) { V.berco = k(ba[0] * X); V.bercoForma = l(ba[1] * X); V.fonteBerco = "IPR-736, desenho 6.1 (edição 2018): concreto por metro x comprimento"; } else T.push("pendente: berço deste tipo e diâmetro");
if (aa && aa.e == null) U.push("Altura da ala (e) do Ø 80 cm ilegível no álbum: estimada; o concreto da boca vem do quadro do desenho.");
} else { T.push("pendente: concreto e fôrma das bocas e do berço celular (desenhos 6.11 a 7.79 do IPR-736 substituídos pela Emenda 4 e não obtidos)."); }
T.push("pendente: caixa coletora de talvegue — quantitativo do desenho-tipo (Emenda 3) não obtido." );
var ca = Math.max(2, Math.ceil(X / 1)), da, ea = 0, fa = 0;
function ga(pa, qa) { if (qa <= 0) return 0; if (qa >= 2 * pa) return Math.PI * pa * pa; return pa * pa * Math.acos((pa - qa) / pa) - (pa - qa) * Math.sqrt(2 * pa * qa - qa * qa); }
for (da = 0; da < ca; da++) {
var ha = (da + 0.5) / ca, ia = P.M[0] + (P.J[0] - P.M[0]) * ha, ja = P.M[1] + (P.J[1] - P.M[1]) * ha, ka = R ? R(ia, ja) : null;
if (ka == null) { T.push("pendente: sem a superfície do terreno sob o bueiro (ou a estação a " + m(ha * X, 1) + " m cai fora dela): escavação e reaterro NÃO foram medidos."); ea = null; break; }
var la = ka - P.zFundoVala(ha); if (la > 0) ea += la * Z * (X / ca);
var ma = P.cotaFundo(ha) - (P.e || 0), na = ka - ma;
fa += W * (O.forma === "celular" ? P.De * Math.max(0, Math.min(na, P.Hex)) : ga(P.De / 2, na)) * (X / ca);
}
if (ea != null) {
V.escavacao = l(ea);
var oa = O.forma === "celular" ? (P.De * P.Hex) * X * W : Math.PI * P.De * P.De / 4 * X * W;
V.volumeObra = l(oa); V.volumeTuboEnterrado = l(fa);
V.reaterro = l(Math.max(0, ea - fa - (V.berco || 0)));
U.push("Escavação com paredes verticais e folga de " + m(Y, 2) + " m por lado, berço de " + m(O.espBerco != null ? O.espBerco : q.espBerco, 2) + " m sob o tubo: premissas do projetista RA (editáveis), sem escoramento nem talude de vala.");
}
return V;
}
function D(O, P) {
P = P || {}; var Q = d(), R = e(), S = { tipo: "bueiro", id: String(O.id), nome: g(O.nome) || "Bueiro", ok: false, op: O, avisos: [], pendencias: [], fonte: "IPR-715, IPR-724, IPR-736 (edição 2018), HDS-5" };
var T = t(O); if (T) { S.avisos.push(T); return S; }
var U = z(O); S.hidrologia = U; S.pendencias = S.pendencias.concat(f(U.pendencias)); S.avisos = S.avisos.concat(f(U.avisos));
var V = { forma: O.forma, tipo: O.tipo, dn: O.dn, B: O.B, H: O.H, Q: U.ok ? U.Q : null, L: O.L, cotaMont: O.cotaMont, cotaJus: O.cotaJus, nM: O.nM != null ? O.nM : Q.N_CONCRETO, keId: O.keId, TW: O.TW, HWadm: O.HWadm, cotaGreide: O.cotaGreide, recobrimentoMin: O.recobrimentoMin, folgaGreide: O.folgaGreide };
var W = R.avaliar(V); S.avaliacao = W;
if (!W.ok) { S.pendencias = S.pendencias.concat(f(W.pendencias)); if (!U.ok) { } }
else { S.avisos = S.avisos.concat(f(W.avisos)); }
var X = A(O, null, null, W.ok ? W : null);
Object.defineProperty(S, "_g", { value: X, enumerable: false, configurable: true, writable: true });
var Y = R.recobrimento({ forma: O.forma, dn: O.dn, H: O.H, cotaMont: O.cotaMont, cotaJus: O.cotaJus, cotaGreide: O.cotaGreide, recobrimentoMin: O.recobrimentoMin });
S.recobrimento = Y; if (Y.pendencias) S.pendencias = S.pendencias.concat(Y.pendencias); if (!Y.ok) S.pendencias.push(Y.motivo);
if (Y.ok && Y.ok2 === false) S.avisos.push("Recobrimento de " + m(Y.recobrimento, 2) + " m abaixo do mínimo de " + m(Y.minimo, 2) + " m.");
if (O.forma === "tubular") S.classeNBR8890 = R.classeNBR8890(O.dn, O.carga);
S.quantitativos = C(O, X, W, P.cota || null);
S.pendencias = S.pendencias.concat(S.quantitativos.pendencias); S.avisos = S.avisos.concat(S.quantitativos.avisos);
if (X.bocasPendente) S.pendencias.push("pendente: boca — " + X.bocasPendente);
if (O.caixa == null) S.pendencias.push("pendente: caixa coletora de talvegue — informe as dimensões (o desenho-tipo da Emenda 3 não foi obtido).");
S.avisos.push("Números de boca, berço e tubo da EDIÇÃO 2018 do IPR-736 (substituída pelas Emendas 3 e 4): conferir antes de assinar.");
if (X.eAprox) S.avisos.push("Espessura de parede do tubo Ø 80 cm estimada (sem leitura no álbum).");
S.params = { forma: O.forma, tipo: O.tipo, dn: O.dn, B: O.B, H: O.H, L: O.L, linhas: X.n, Q: U.ok ? U.Q : null, Tr: O.chuva ? O.chuva.Tr : null };
S.ok = true; return S;
}
function E(O, P) {
var Q = c(), R = O && O.terreno; if (!Q || !R || !f(R.topos).length) return null;
var S = f(R.topos), T, U;
function V(W) { var X = Q.superficieDe(O, W.id); return X && X.ok ? X : null; }
if (P && P.topoId != null) for (T = 0; T < S.length; T++) if (String(S[T].id) === String(P.topoId)) { U = V(S[T]); if (U) return U; }
for (T = 0; T < S.length; T++) if (S[T].papel === "existente" || !S[T].papel) { U = V(S[T]); if (U) return U; }
for (T = 0; T < S.length; T++) { U = V(S[T]); if (U) return U; }
return null;
}
function F(O) {
var P = c(), Q = O && O.terreno; if (!P || !Q || !f(Q.topos).length) return null;
var R = f(Q.topos), S, T;
function U(V) { var W = P.superficieDe(O, V.id); return W && W.ok ? W : null; }
for (S = 0; S < R.length; S++) if (R[S].papel === "existente" || !R[S].papel) { T = U(R[S]); if (T) return { S: T, papel: R[S].papel || "existente", topoId: R[S].id, fallback: false }; }
for (S = 0; S < R.length; S++) { T = U(R[S]); if (T) return { S: T, papel: R[S].papel || "?", topoId: R[S].id, fallback: true }; }
return null;
}
function G(O, P) {
return x(O).map(function (Q) {
var R, S = E(P, Q), T = c();
try { R = D(Q, { cota: S && T ? function (U, V) { return T.cota(S, U, V); } : null }); }
catch (U) { R = { tipo: "bueiro", id: String(Q.id), nome: g(Q.nome) || "Bueiro", ok: false, avisos: ["Falha ao calcular o bueiro: " + (U && U.message ? U.message : U)], pendencias: [] }; }
R.op = Q; return R;
});
}
var H = {
nome: "infBueiro",
valida: w,
aplicar: function (O, P) { if (!p(O) || O.id == null || w(O) !== true) return false; if (P) (P.__bueiroOps = P.__bueiroOps || []).push(O); return true; },
fim: function (O, P) {
if (!O || !P || !O.__bueiroOps || !O.__bueiroOps.length) return;
try { P.bueiros = G(O.__bueiroOps, P); } catch (Q) { P.bueiros = []; }
}
};
function I() {
var O = a.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (Q) { return null; } })() : null);
if (!O || !O.estender) return false;
O.estender(H);
var P = a.InfOps || (typeof require === "function" ? (function () { try { return require("./infops.js"); } catch (Q) { return null; } })() : null);
if (P && P.registrar) P.registrar();
return true;
}
I();
var J = {
tubo: /^TUBO DE CONCRETO.*(PONTA E BOLSA|ARMADO|PA-?\d)|^TUBO DE CONCRETO PARA REDES COLETORAS DE [AÁ]GUAS PLUVIAIS/,
concreto: /^CONCRETO (FCK|USINADO|ESTRUTURAL)|^CONCRETO .*FCK/,
forma: /^(FABRICA[CÇ][AÃ]O|MONTAGEM).*FORMA|^FORMA/,
escavacao: /^ESCAVA[CÇ][AÃ]O MEC[AÂ]NIZADA|^ESCAVA[CÇ][AÃ]O MANUAL DE VALA/,
reaterro: /^REATERRO MECANIZADO|^REATERRO MANUAL/
};
function K(O, P, Q) {
return f(O).filter(function (R) { return R && P.test(String(R.descricao || "").toUpperCase()) && Q.indexOf(String(R.unidade || "").toUpperCase()) >= 0; })
.map(function (R) { return { codigo: String(R.codigo), descricao: String(R.descricao || ""), unidade: String(R.unidade || ""), grupo: String(R.grupo || "") }; }).sort(function (R, S) { return Number(R.codigo) - Number(S.codigo); }).slice(0, 40);
}
function L(O, P) {
var Q = [];
f(O).forEach(function (R) {
if (!R || !R.ok || !R.quantitativos) return; var S = R.quantitativos, T = R.nome || "Bueiro";
function U(V, W, X, Y, Z, _, $, aa) {
if (!(Z > 0)) return;
var ba = K(P, _, $), ca = ["escolha a composição entre os candidatos da base SINAPI carregada; nada foi escolhido automaticamente", "quantitativo do álbum IPR-736 edição 2018 (substituída pelas Emendas 3 e 4)"].concat(aa || []);
if (!ba.length) ca.push("pendente: sem composição SINAPI na base carregada");
Q.push({ codigo: "", medida: "bueiro", chave: "bueiro:" + R.id + ":" + V, atributos: { bueiro: R.id }, descricao: "Bueiro " + T + ": " + X, unidade: "", unidadeQto: Y, quantidade: Z, avisos: ca, status: "pendente", candidatos: ba });
}
U("tubo", "tubo", R.params.tipo + " " + (R.params.dn ? "Ø " + Math.round(R.params.dn * 100) + " cm" : R.params.B + " x " + R.params.H + " m") + " (tubo)", "m", S.tubo_m, J.tubo, ["M"]);
U("concreto-bocas", "concreto", "concreto das bocas (2 bocas)", "m³", S.concretoBocas, J.concreto, ["M3"]);
U("forma-bocas", "forma", "fôrma das bocas (2 bocas)", "m²", S.formaBocas, J.forma, ["M2"]);
U("berco", "concreto", "concreto do berço", "m³", S.berco, J.concreto, ["M3"]);
U("escavacao", "escavacao", "escavação da vala", "m³", S.escavacao, J.escavacao, ["M3"]);
U("reaterro", "reaterro", "reaterro da vala", "m³", S.reaterro, J.reaterro, ["M3"]);
});
return Q;
}
function M(O) {
var P = { n: 0, tubo_m: 0, concretoBocas: 0, formaBocas: 0, berco: 0, escavacao: 0, reaterro: 0, pendencias: 0 };
f(O).forEach(function (Q) { if (!Q || !Q.ok) return; var R = Q.quantitativos; P.n++; ["tubo_m", "concretoBocas", "formaBocas", "berco", "escavacao", "reaterro"].forEach(function (S) { P[S] += R[S] || 0; }); P.pendencias += f(Q.pendencias).length; });
["tubo_m", "concretoBocas", "formaBocas", "berco", "escavacao", "reaterro"].forEach(function (Q) { P[Q] = l(P[Q]); }); return P;
}
var N = { VERSAO: 1, OPS: o, PADRAO: q, FAIXA: r, ROTULO: s, ehBueiro: p, opBueiro: u, opApagar: v, valida: w, ultimas: x, ajustar: y, hidrologia: z,
geometria: A, quantitativos: C, resolver: D, resolverTodas: G, superficieDo: E, superficieExistente: F, linhasOrc: L, somar: M, registrar: I, LIMITE: n };
a.InfBueiro = N;
if (typeof module !== "undefined" && module.exports) module.exports = N;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
