/*RA:250bd5220323a9481891ea33c1d87bdd:68e30750a08297f442f2f928514c9966*/
(function (a) {
"use strict";
function b(S, T) { if (a[S]) return a[S]; if (typeof require === "function") { try { return require(T); } catch (U) { } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d() { return b("InfContMuro", "./infcontmuro.js"); }
function e() { return b("InfContEmpuxo", "./infcontempuxo.js"); }
function f() { return b("ConcViga", "./concviga.js"); }
function g() { return b("ConcLaje", "./conclaje.js"); }
function h() { return b("ConcDetalhe", "./concdetalhe.js"); }
function i() { return b("InfCont", "./infcont.js"); }
function j(S) { return Array.isArray(S) ? S : []; }
function k(S) { return typeof S === "number" && isFinite(S); }
function l(S, T) { if (S == null || S === "") return T; var U = Number(String(S).replace(",", ".")); return isFinite(U) ? U : T; }
function m(S, T) { if (S == null || !isFinite(S)) return "-"; return (Math.round(S * Math.pow(10, T)) / Math.pow(10, T)).toFixed(T).replace(".", ","); }
function n(S) { return Math.round(S * 1e3) / 1e3; }
function o(S) { return S * Math.PI / 180; }
var p = 9.81, q = 1.4, r = 500 / 1.15;
var s = { gravidade: "Muro de gravidade", flexao: "Muro de flexão", gabiao: "Muro de gabião" };
var t = [8, 10, 12.5, 16, 20, 25];
function u(S) { return S > 999 || S === Infinity ? 999 : S; }
function v(S) { return String(S).replace(/^pendente:\s*/i, "").replace(/^./, function (T) { return T.toUpperCase(); }); }
function w(S) {
var T = { tipo: S.tipo, H: S.H, B: S.B, tc: S.tc, ar: S.ar, bp: S.bp, tb: S.tb, ts: S.ts, tsb: S.tsb, degraus: S.degraus, alinhar: S.alinhar, D: S.D,
gamma: S.gamma, deltaBase: S.deltaBase, adesaoBase: S.adesaoBase, sigAdm: S.sigAdm, passivo: S.passivo === true, passivoFator: S.passivoFator,
passivoNoTombamento: S.passivoNoTombamento === true, desprezarCoesao: S.desprezarCoesao === true, fsTomb: S.fsTomb, fsDesliz: S.fsDesliz, fsGlobal: S.fsGlobal, teoria: S.teoria, delta: S.delta };
return T;
}
function x(S) {
return { cotaBase: 0, camadas: S.camadas, beta: S.beta || 0, q: S.q || 0, nivelAgua: S.na == null || S.na === "" ? null : l(S.na, null), X0: 0,
trinca: S.trinca, fundoGlobal: k(l(S.fundo, NaN)) ? -l(S.fundo, 0) : null };
}
function y(S) {
var T = i(); if (!T || !S || !S.muro) return null;
var U = T.muroEfetivo(S), V = T.contexto(S), W = l(U.cotaBase, NaN);
if (!k(W)) return null;
var X = function (_) { return _ == null ? null : Math.round((_ - W) * 1e6) / 1e6; };
var Y = {}, Z; for (Z in w(U)) Y[Z] = w(U)[Z];
Y.beta = l(U.beta, 0); Y.q = l(U.q, 0); Y.na = V.nivelAgua == null ? null : X(V.nivelAgua);
Y.camadas = j(S.camadas).map(function (_) { return { nome: _.nome, topo: X(_.topo), gamma: _.gamma, gsat: _.gsat, c: _.c, phi: _.phi }; });
Y.fundo = k(l(S.fundo, NaN)) ? Math.round((W - l(S.fundo, 0)) * 1e6) / 1e6 : null;
Y.comprimento = l(S.comprimento, null); Y.fonteFS = (S.premissas && S.premissas.fonteFS) || ""; Y.trinca = (S.premissas && S.premissas.trinca) || "";
return Y;
}
function z(S) { return Math.PI * S * S / 400; }
function A(S, T) {
var U = Math.min(20, 2 * T), V, W, X;
for (V = 0; V < t.length; V++) {
W = t[V]; if (W > T * 10 / 8 + 1e-9) continue;
X = Math.floor(Math.min(100 * z(W) / Math.max(S, 1e-9), U) * 2 + 1e-9) / 2;
if (X >= 8) return { ok: true, phi: W, s: X, As: 100 * z(W) / X };
}
return { ok: false, motivo: "As = " + m(S, 2) + " cm²/m não cabe (Ø ≤ h/8 e espaçamento ≥ 8 cm): aumente a espessura" };
}
function B(S, T, U, V, W, X) {
var Y = W - X - 0.8, Z = { nome: T, M: U, V: V, h: W, d: Y };
if (!(Y > 3)) { Z.ok = false; Z.motivo = "espessura menor que o cobrimento"; return Z; }
var _ = f().flexao({ bw: 100, h: W, d: Y, dl: X + 0.8 }, q * Math.max(0, U) * 100, S);
var $ = f().asMin({ bw: 100, h: W, d: 0.8 * W, dl: X + 0.8 }, S, { mesaComprimida: false }).As;
if (!_.ok) { Z.ok = false; Z.motivo = _.motivo; return Z; }
Z.xd = _.xd; Z.AsCalc = _.As; Z.AsMin = $; Z.dupla = _.dupla; Z.As = Math.max(_.As, $);
var aa = A(Z.As, W);
if (!aa.ok) { Z.ok = false; Z.motivo = aa.motivo; return Z; }
Z.barra = aa; Z.cort = g().cortante(Math.abs(V), q, 1, aa.As, Y, S, {}); Z.ok = true;
return Z;
}
function C(S, T) { return Math.max(0.2 * S, 0.9, 0.00075 * 100 * T); }
function D(S, T) {
var U = Math.min(25, 3 * T), V = [6.3, 8, 10, 12.5], W, X;
for (W = 0; W < V.length; W++) { X = Math.floor(Math.min(100 * z(V[W]) / S, U) * 2 + 1e-9) / 2; if (X >= 8) return { phi: V[W], s: X, As: 100 * z(V[W]) / X }; }
return { phi: 12.5, s: 8, As: 100 * z(12.5) / 8 };
}
function E(S, T, U) {
var V = j(S).slice().sort(function (Y, Z) { return l(Z.topo, Infinity) - l(Y.topo, Infinity); }), W, X = V[0];
for (W = V.length - 1; W > 0; W--) if (T <= l(V[W].topo, Infinity) + 1e-12) { X = V[W]; break; }
return U != null && T < U && k(l(X.gsat, NaN)) ? l(X.gsat, 0) : l(X.gamma, 0);
}
function F(S, T, U, V) {
var W = f().material(l(S.fck, 25), 500), X = l(S.cob, 4), Y = { ok: false, pecas: [], pendencias: [] };
if (!W.ok) { Y.pendencias.push(W.motivo); return Y; }
var Z = l(S.H, 0), _ = V.B, $ = l(S.tb, 0), aa = l(S.tsb, 0), ba = l(S.bp, 0), ca = ba + aa, da = U.beta || 0, ea = U.nivelAgua, fa = l(S.gamma, 25), ga = U.q || 0;
var ha = e().calcular({ teoria: "rankine", modo: "ativo", cotaTopo: Z, cotaBase: $, camadas: U.camadas, nivelAgua: ea, q: ga, beta: da, desprezarCoesao: S.desprezarCoesao === true });
if (!ha.ok) { Y.pendencias = ha.pendencias; return Y; }
var ia = B(W, "Fuste (face do aterro)", ha.momento, ha.Eh + ha.Ew, aa * 100, X);
var ja = T.base;
if (!ja.resultanteDentro || !k(ja.sigMax)) { Y.pendencias.push("A resultante sai da base: acerte a geometria antes de armar a sapata."); Y.fuste = ia; Y.pecas = [ia]; return Y; }
var ka = ea != null ? Math.max(0, Math.min(ea, l(S.D, 0))) : 0, la = ea != null ? Math.max(0, ea) : 0;
function ma(va) {
if (ja.nucleo) return ja.sigPe + (ja.sigCalcanhar - ja.sigPe) * va / _;
if (ja.e > 0) { var wa = 3 * ja.x; return va < wa ? ja.sigPe * (1 - va / wa) : 0; }
var xa = 3 * (_ - ja.x); return _ - va < xa ? ja.sigCalcanhar * (1 - (_ - va) / xa) : 0;
}
function na(va) { return p * (ka + (la - ka) * va / _); }
function oa(va) {
var wa = Z + Math.max(0, va - ca) * Math.tan(o(da)), xa = 40, ya = (wa - $) / xa, za = 0, Aa;
for (Aa = 0; Aa < xa; Aa++) za += E(U.camadas, $ + (Aa + 0.5) * ya, ea) * ya;
return za;
}
function pa(va, wa, xa, ya) { var za = 80, Aa = 0, Ba = 0, Ca, Da = (wa - va) / za; if (!(Da > 0)) return { M: 0, V: 0 }; for (Ca = 0; Ca < za; Ca++) { var Ea = va + (Ca + 0.5) * Da, Fa = ya(Ea) * Da; Ba += Fa; Aa += Fa * Math.abs(Ea - xa); } return { M: Aa, V: Ba }; }
var qa = pa(0, ba, ba, function (va) { return ma(va) + na(va) - fa * $; });
var ra = pa(ca, _, ca, function (va) { return oa(va) + ga + fa * $ - ma(va) - na(va); });
if (T.empuxo && T.empuxo.Ev > 0 && _ - ca > 1e-9) { ra.M += T.empuxo.Ev * (_ - ca); ra.V += T.empuxo.Ev; }
var sa = B(W, "Sapata, armadura de baixo", Math.max(qa.M, -ra.M), Math.abs(qa.V), $ * 100, X);
var ta = B(W, "Sapata, armadura de cima", Math.max(ra.M, -qa.M), Math.abs(ra.V), $ * 100, X);
Y.fuste = ia; Y.baixo = sa; Y.cima = ta; Y.pecas = [ia, sa, ta]; Y.ponta = qa; Y.talao = ra; Y.empuxoFuste = ha; Y.cob = X; Y.fck = W.fck;
if (ia.ok) {
var ua = f().ancoragemNecessaria(ia.barra.phi, W, ia.AsCalc, ia.barra.As, { gancho: true });
Y.ancoragem = { lbNec: ua.lbNec, disponivel: $ * 100 - X };
}
Y.ok = ia.ok && sa.ok && ta.ok;
return Y;
}
function G(S, T, U) {
if (!T || !T.fuste || !T.fuste.ok || !T.baixo || !T.baixo.ok || !T.cima || !T.cima.ok) return [];
var V = T.cob, W = l(S.H, 0) * 100, X = l(S.B, 0) * 100, Y = l(S.tb, 0) * 100, Z = l(S.tsb, 0) * 100, _ = l(S.bp, 0) * 100, $ = l(S.ts, 0) * 100, aa = U * 100;
function ba(ja) { return Math.floor((aa - 2 * V) / ja + 1e-9) + 1; }
function ca(ja, ka) { return Math.floor(Math.max(0, ja) / ka + 1e-9) + 1; }
var da = Math.max(15, 12 * T.fuste.barra.phi / 10), ea = [];
var fa = C(T.fuste.barra.As, Z), ga = D(fa, Z), ha = D(C(Math.max(T.baixo.barra.As, T.cima.barra.As), Y), Y);
function ia(ja, ka, la, ma, na, oa) { if (na > 0 && oa > 0) ea.push({ id: ja, elemento: ka, nome: la, aco: "CA-50", phi: ma, qtd: na, comprimentoCm: Math.ceil(oa - 1e-9) }); }
ia("N1", "Fuste", "vertical, face do aterro (com pé dobrado na sapata)", T.fuste.barra.phi, ba(T.fuste.barra.s), (W - V) - V + da);
ia("N2", "Fuste", "vertical, face da frente (construtiva)", ga.phi, ba(ga.s), W - 2 * V + da);
ia("N3", "Fuste", "horizontal, face do aterro", ga.phi, ca(W - Y - 2 * V, ga.s), aa - 2 * V);
ia("N4", "Fuste", "horizontal, face da frente", ga.phi, ca(W - Y - 2 * V, ga.s), aa - 2 * V);
ia("N5", "Sapata", "de baixo (ponta)", T.baixo.barra.phi, ba(T.baixo.barra.s), X - 2 * V + 2 * Math.max(0, Y - 2 * V));
ia("N6", "Sapata", "de cima (talão)", T.cima.barra.phi, ba(T.cima.barra.s), X - 2 * V + 2 * Math.max(0, Y - 2 * V));
ia("N7", "Sapata", "distribuição, embaixo e em cima", ha.phi, 2 * ca(X - 2 * V, ha.s), aa - 2 * V);
T.dist = { fuste: ga, sapata: ha }; T.gancho = da; T.bp = _; T.ts = $;
return ea;
}
function H(S) {
var T = c(), U = d(); S = S || {};
var V = w(S), W = x(S), X;
try { X = U.verificar(V, W); } catch (ma) { return T.invalido("contmuro", "Não foi possível calcular: " + (ma && ma.message ? ma.message : ma)); }
if (!X.ok) return T.invalido("contmuro", j(X.pendencias).map(v).join(" "));
var Y = T.novo("contmuro"), Z = X.geometria, _ = X.forcas, $ = X.tombamento, aa = X.deslizamento, ba = X.base, ca = S.fonteFS ? String(S.fonteFS) : "FS mínimo informado pelo projetista";
Y.ver("Tombamento: FS mínimo ≤ FS calculado", $.min == null ? NaN : $.min, u($.FS), "", { fonte: ca, obs: "Momentos no pé: resistente " + m($.Mres, 1) + " e solicitante " + m($.Msol, 1) + " kN·m/m" });
Y.ver("Deslizamento: FS mínimo ≤ FS calculado", aa.min == null ? NaN : aa.min, u(aa.FS), "", { fonte: ca, obs: "Na base: resistente " + m(aa.Hres, 1) + " e solicitante " + m(aa.Hsol, 1) + " kN/m" });
Y.ver("Resultante dentro da base: |e| ≤ B/2", Math.abs(ba.e), Z.B / 2, "m", { ressalva: !ba.nucleo, obs: ba.nucleo ? "dentro do núcleo central (|e| ≤ B/6)" : "fora do núcleo central (|e| > B/6): parte da base não encosta no solo" });
Y.ver("Tensão máxima na base ≤ σ admissível", ba.resultanteDentro ? ba.sigMax : Infinity, ba.sigAdm == null ? NaN : ba.sigAdm, "kPa", { norma: "NBR 6122", fonte: "σ admissível do laudo (dado do projetista)", obs: "pé " + m(ba.sigPe, 0) + " · calcanhar " + m(ba.sigCalcanhar, 0) + " kPa" });
var da = null;
try { da = U.global(V, W, { metodo: "bishop" }); } catch (ma) { da = { ok: false, pendencias: [String(ma && ma.message || ma)] }; }
if (da && da.ok) Y.ver("Ruptura global (Bishop): FS mínimo ≤ FS calculado", V.fsGlobal == null || V.fsGlobal === "" ? NaN : l(V.fsGlobal, NaN), u(da.FS), "", { fonte: ca, obs: "círculo passa por fora do muro; terreno da frente plano na cota D. Trinca de tração " + b("InfContEstab", "./infcontestab.js").textoTrinca(S.trinca, da) });
else Y.pendencia("Ruptura global não calculada: " + (da ? j(da.pendencias).map(v).join(" ") || da.motivo || "sem círculo válido" : "sem motor"));
j(X.pendencias).forEach(function (ma) { Y.pendencia(v(ma)); });
j(X.avisos).forEach(function (ma) { Y.aviso(ma); });
Y.aviso("Sem sismo e sem sobrecarga em faixa: q é uniforme sobre todo o aterro.");
var ea = null, fa = l(S.comprimento, null), ga = !(fa > 0), ha = ga ? 1 : fa, ia = null, ja = [];
if (S.tipo === "flexao") {
ea = F(S, X, W, Z);
ea.pendencias.forEach(function (ma) { Y.pendencia(v(ma)); });
ea.pecas.forEach(function (ma) {
if (!ma.ok) { Y.ver(ma.nome + ": seção suficiente", 1, 0, "", { norma: "NBR 6118", obs: ma.motivo }); return; }
Y.ver(ma.nome + ": linha neutra x/d ≤ 0,45", ma.xd, 0.45, "", { norma: "NBR 6118", item: "14.6.4.3", obs: "Md = " + m(q * Math.max(0, ma.M), 1) + " kN·m/m (γf = 1,4), d = " + m(ma.d, 1) + " cm" });
Y.ver(ma.nome + ": As necessária ≤ As adotada", ma.As, ma.barra.As, "cm²/m", { norma: "NBR 6118", item: "17.3.5.2.1", obs: "Ø " + m(ma.barra.phi, ma.barra.phi % 1 ? 1 : 0) + " c/ " + m(ma.barra.s, ma.barra.s % 1 ? 1 : 0) + " cm" });
Y.ver(ma.nome + ": cortante sem estribo", ma.cort.Vsd, ma.cort.Vrd1, "kN/m", { norma: "NBR 6118", item: "19.4.1" });
});
if (ea.ancoragem) Y.ver("Ancoragem da armadura do fuste na sapata (com gancho)", ea.ancoragem.lbNec, ea.ancoragem.disponivel, "cm", { norma: "NBR 6118", item: "9.4" });
Y.aviso("Abertura de fissuras do muro não verificada: confira em ambiente agressivo.");
ja = G(S, ea, ha);
if (ja.length) ia = h().tabelaAco(ja);
} else if (S.tipo === "gravidade") {
Y.aviso("Tensões internas no corpo do muro de gravidade (tração e compressão) não verificadas aqui.");
} else {
Y.aviso("Gabião: a tela, a amarração entre caixas e o deslizamento entre camadas seguem o fabricante (não verificados aqui).");
}
var ka = j(S.camadas);
Y.premissa("Tipo", s[S.tipo] || S.tipo, "projetista");
Y.premissa("Geometria", "H = " + m(Z.H, 2) + " m, base B = " + m(Z.B, 2) + " m" + (S.tipo === "flexao" ? ", sapata " + m(l(S.tb, 0), 2) + " m, fuste " + m(l(S.ts, 0), 2) + " / " + m(l(S.tsb, 0), 2) + " m, ponta " + m(l(S.bp, 0), 2) + " m" : "") + ", pé enterrado D = " + m(l(S.D, 0), 2) + " m", "projetista");
Y.premissa("Peso específico do muro", m(l(S.gamma, NaN), 1) + " kN/m³", "projetista");
Y.premissa("Base", "δ = " + m(l(S.deltaBase, NaN), 1) + "°, adesão " + m(l(S.adesaoBase, 0), 1) + " kPa", "projetista");
Y.premissa("Empuxo", (X.teoria === "coulomb" ? "Coulomb, δ = " + m(l(S.delta, NaN), 1) + "°" : "Rankine no plano vertical do calcanhar") + (S.desprezarCoesao ? ", coesão desprezada" : ", com a coesão das camadas"), X.empuxo.fonte);
Y.premissa("Aterro", (l(S.beta, 0) ? "talude β = " + m(l(S.beta, 0), 1) + "°" : "horizontal") + ", sobrecarga q = " + m(l(S.q, 0), 1) + " kPa, " + (W.nivelAgua != null ? "água a " + m(W.nivelAgua, 2) + " m acima da base (γw = 9,81)" : "sem lençol"), "projetista");
ka.forEach(function (ma, na) { Y.premissa("Camada " + (na + 1) + (ma.nome ? " (" + ma.nome + ")" : ""), (na ? "abaixo de " + m(l(ma.topo, NaN), 2) + " m · " : "") + "γ " + m(l(ma.gamma, NaN), 1) + (k(l(ma.gsat, NaN)) ? " / γsat " + m(l(ma.gsat, 0), 1) : "") + " kN/m³ · c' " + m(l(ma.c, NaN), 1) + " kPa · φ' " + m(l(ma.phi, NaN), 1) + "°", "sondagem / projetista"); });
if (S.tipo === "flexao") Y.premissa("Concreto e aço", "fck " + m(l(S.fck, 25), 0) + " MPa, CA-50, cobrimento " + m(l(S.cob, 4), 1) + " cm, γf = 1,4", "projetista");
var la = { concretoM3: Z.area * ha, formaM2: Z.forma * ha, acoKg: ia ? ia.totalKg : null, porMetro: ga, L: ha };
return Y.fechar({ assinatura: T.assinatura(S), entrada: S, detalhe: { m: V, ctx: W, geometria: Z, ver: X, empuxo: X.empuxo, global: da, armadura: ea, posicoes: ja, tabela: ia }, quantitativos: la });
}
var I = ["#b08a5a", "#9c7450", "#8a6a4e", "#a89070", "#7d5a3c", "#b59a76", "#6e533c", "#a07c5c"];
function J(S, T, U, V) { return U + Math.max(0, S - T) * Math.tan(o(V)); }
function K(S) {
var T = S.detalhe, U = S.entrada, V = T.geometria, W = T.ver, X = T.ctx;
var Y = Math.min(3, Math.max(1.5, l(U.comprimento, 3) || 3)), Z = -Y * 50, _ = Y * 50, $ = V.H, aa = V.B, ba = X.beta || 0;
var ca = function (Ia) { return [Ia[0] * 100, Ia[1] * 100]; };
var da = [];
var ea = U.tipo === "gabiao";
V.partes.forEach(function (Ia) {
if (Ia.tipo === "muro") da.push(ea ? { tipo: "perfil", pontos: Ia.poly.map(ca), z0: Z, z1: _, grupo: "concreto", cor: "#8f918c", opacidade: 1 } : { tipo: "perfil", pontos: Ia.poly.map(ca), z0: Z, z1: _, grupo: "concreto" });
});
var fa = aa + Math.max(1, 0.45 * $), ga = -(0.3 * $ + 0.4), ha = -Math.max(0.5, 0.2 * $);
var ia = j(X.camadas).map(function (Ia, Ja) { return { c: Ia, i: Ja, topo: Ja ? l(Ia.topo, 0) : Infinity }; }).sort(function (Ia, Ja) { return Ja.topo - Ia.topo; });
function ja(Ia, Ja, Ka, La, Ma, Na) {
var Oa = [[Ia, Ka], [Ja, Ka]];
var Pa = Math.min(La, Na ? J(Ja, V.xbt, $, ba) : La), Qa = Math.min(La, Na ? J(Ia, V.xbt, $, ba) : La);
Oa.push([Ja, Pa]);
if (Na && Ia < V.xbt && Ja > V.xbt && $ < La) Oa.push([V.xbt, $]);
Oa.push([Ia, Qa]);
if (Pa - Ka > 1e-6 || Qa - Ka > 1e-6) da.push({ tipo: "perfil", pontos: Oa.map(ca), z0: Z, z1: 0, grupo: "solo", cor: Ma, opacidade: 0.6 });
}
ia.forEach(function (Ia, Ja) {
var Ka = Ia.topo, La = Ja + 1 < ia.length ? ia[Ja + 1].topo : ha, Ma = I[Ia.i % I.length];
Ka = Ka === Infinity ? 1e3 : Ka;
ja(aa, fa, Math.max(ha, La), Ka, Ma, true);
if (La < 0) ja(ga, aa, Math.max(ha, La), Math.min(0, Ka), Ma, false);
});
var ka = I[(ia.length ? ia[0].i : 0) % I.length];
V.partes.forEach(function (Ia) { if (Ia.tipo === "solo" && d().areaCentro(Ia.poly).a > 1e-4) da.push({ tipo: "perfil", pontos: Ia.poly.map(ca), z0: Z, z1: 0, grupo: "solo", cor: ka, opacidade: 0.6 }); });
var la = l(U.D, 0);
if (la > 0) da.push({ tipo: "perfil", pontos: [[ga * 100, 0], [0, 0], [0, la * 100], [ga * 100, la * 100]], z0: Z, z1: 0, grupo: "solo", cor: ka, opacidade: 0.6 });
if (X.nivelAgua != null && X.nivelAgua > 0) da.push({ tipo: "perfil", pontos: [[aa * 100, 0], [fa * 100, 0], [fa * 100, X.nivelAgua * 100], [aa * 100, X.nivelAgua * 100]], z0: Z + 1, z1: -1, grupo: "solo", cor: "#2e7dd1", opacidade: 0.35 });
var ma = W.empuxo, na = ma.diagrama, oa = ma.H, pa = 0, qa;
var ra = na.map(function (Ia) { return { y: oa - Ia.z, p: Math.max(0, Ia.sEf) + Ia.u }; });
for (qa = 0; qa < ra.length; qa++) pa = Math.max(pa, ra[qa].p);
if (pa > 0) {
var sa = Math.min(1.2, 0.35 * $ + 0.3), ta = [[aa, ra[ra.length - 1].y]];
ra.slice().reverse().forEach(function (Ia) { ta.push([aa + sa * Ia.p / pa, Ia.y]); });
ta.push([aa, ra[0].y]);
da.push({ tipo: "perfil", pontos: ta.map(ca), z0: 1, z1: 5, grupo: "pressao", cor: "#d9534f", opacidade: 0.55 });
}
var ua = [], va = function (Ia) { return J(Ia, V.xbt, $, ba); };
if ((X.q || 0) > 0) for (qa = 0; qa < 3; qa++) { var wa = aa + (fa - aa) * (qa + 0.5) / 3; ua.push({ x: wa * 100, y: va(wa) * 100, z: 0, texto: qa === 1 ? "q = " + m(X.q, 1) + " kPa" : "" }); }
var xa = [{ x: (aa + 0.9) * 100, y: (W.forcas.yE) * 100, z: 40, texto: "Ea = " + m(W.forcas.Eh + W.forcas.Ew, 1) + " kN/m" }];
var ya = M(U, T, Z, _);
var za = W.base, Aa = null;
if (za.resultanteDentro && k(za.sigMax) && za.sigMax > 0) {
var Ba = 24, Ca = 2, Da = [], Ea, Fa;
for (Fa = 0; Fa <= Ca; Fa++) for (Ea = 0; Ea <= Ba; Ea++) {
var Ga = aa * Ea / Ba, Ha;
if (za.nucleo) Ha = za.sigPe + (za.sigCalcanhar - za.sigPe) * Ga / aa;
else if (za.e > 0) Ha = Ga < 3 * za.x ? za.sigPe * (1 - Ga / (3 * za.x)) : 0;
else Ha = aa - Ga < 3 * (aa - za.x) ? za.sigCalcanhar * (1 - (aa - Ga) / (3 * (aa - za.x))) : 0;
Da.push(Math.max(0, Ha));
}
Aa = { p: { A: aa, B: Y, nx: Ba, nz: Ca, vals: Da, x0: aa / 2 }, sigmaRef: za.sigAdm || za.sigMax, y: 0 };
}
return L({ solidos: da, barras: ya, cargas: ua, rotulos: xa, pressao: Aa, alturaPeca: $ * 100 });
}
function L(S) {
S.solidos.forEach(function (W) { W.pontos = W.pontos.map(function (X) { return [-X[0], X[1]]; }); });
S.barras.forEach(function (W) { W.pontos = W.pontos.map(function (X) { return [-X[0], X[1], X[2]]; }); });
S.cargas.concat(S.rotulos).forEach(function (W) { W.x = -W.x; });
if (S.pressao) { var T = S.pressao.p, U = [], V; for (V = 0; V <= T.nz; V++) U = U.concat(T.vals.slice(V * (T.nx + 1), (V + 1) * (T.nx + 1)).reverse()); T.vals = U; T.x0 = -T.x0; }
return S;
}
function M(S, T, U, V) {
var W = T.armadura; if (!W || !W.dist || !T.posicoes.length) return [];
var X = W.cob, Y = l(S.H, 0) * 100, Z = l(S.B, 0) * 100, _ = l(S.tb, 0) * 100, $ = l(S.tsb, 0) * 100, aa = l(S.ts, 0) * 100, ba = l(S.bp, 0) * 100;
var ca = ba + $, da = [];
function ea(ia) { var ja = [], ka; for (ka = U + X; ka <= V - X + 1e-6; ka += ia) ja.push(ka); return ja; }
var fa = function (ia) { return ba + (ca - aa - ba) * (ia - _) / (Y - _); };
ea(W.fuste.barra.s).forEach(function (ia) { da.push({ pontos: [[ca - X - W.gancho, X + 2, ia], [ca - X, X + 2, ia], [ca - X, Y - X, ia]], phi: W.fuste.barra.phi }); });
ea(W.dist.fuste.s).forEach(function (ia) { da.push({ pontos: [[fa(_) + X, X + 2, ia], [fa(_) + X, _, ia], [fa(Y - X) + X, Y - X, ia]], phi: W.dist.fuste.phi }); });
var ga; for (ga = _ + X; ga <= Y - X + 1e-6; ga += W.dist.fuste.s) { da.push({ pontos: [[ca - X - 1, ga, U + X], [ca - X - 1, ga, V - X]], phi: W.dist.fuste.phi }); da.push({ pontos: [[fa(ga) + X + 1, ga, U + X], [fa(ga) + X + 1, ga, V - X]], phi: W.dist.fuste.phi }); }
ea(W.baixo.barra.s).forEach(function (ia) { da.push({ pontos: [[X, _ - X, ia], [X, X, ia], [Z - X, X, ia], [Z - X, _ - X, ia]], phi: W.baixo.barra.phi }); });
ea(W.cima.barra.s).forEach(function (ia) { da.push({ pontos: [[X + 2, X + 2, ia + 2], [X + 2, _ - X, ia + 2], [Z - X - 2, _ - X, ia + 2], [Z - X - 2, X + 2, ia + 2]], phi: W.cima.barra.phi }); });
var ha; for (ha = X + 2; ha <= Z - X - 2 + 1e-6; ha += W.dist.sapata.s) { da.push({ pontos: [[ha, X + 1.5, U + X], [ha, X + 1.5, V - X]], phi: W.dist.sapata.phi }); da.push({ pontos: [[ha, _ - X - 1.5, U + X], [ha, _ - X - 1.5, V - X]], phi: W.dist.sapata.phi }); }
return da;
}
function N(S) {
var T = S.detalhe, U = S.entrada, V = T.geometria, W = T.ver, X = T.ctx, Y = V.H, Z = V.B, _ = X.beta || 0;
var $ = -Math.max(0.8, 0.3 * Y), aa = Z + Math.max(2.2, 0.9 * Y), ba = -Math.max(0.6, 0.25 * Y), ca = Math.max(V.Hv, J(aa, V.xbt, Y, _)) + 0.6;
var da = 640, ea = da / (aa - $), fa = (ca - ba) * ea;
var ga = function (ua) { return ((ua - $) * ea).toFixed(1); }, ha = function (ua) { return ((ca - ua) * ea).toFixed(1); };
var ia = function (ua) { return ua.map(function (va) { return ga(va[0]) + "," + ha(va[1]); }).join(" "); };
var ja = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + da + " " + fa.toFixed(0) + '" width="' + da + '" height="' + fa.toFixed(0) + '" font-family="system-ui,sans-serif" font-size="12"><rect width="100%" height="100%" fill="#fff"/>';
var ka = j(X.camadas).map(function (ua, va) { return { i: va, topo: va ? l(ua.topo, 0) : Infinity }; }).sort(function (ua, va) { return va.topo - ua.topo; });
ka.forEach(function (ua, va) {
var wa = ua.topo === Infinity ? ca : ua.topo, xa = va + 1 < ka.length ? ka[va + 1].topo : ba;
var ya = function (Aa) { return Math.min(wa, J(Aa, V.xbt, Y, _)); };
var za = [[Z, Math.max(ba, xa)], [aa, Math.max(ba, xa)], [aa, ya(aa)], [Z, ya(Z)]];
ja += '<polygon points="' + ia(za) + '" fill="' + I[ua.i % I.length] + '" fill-opacity="0.35" stroke="none"/>';
if (xa < 0) ja += '<polygon points="' + ia([[$, Math.max(ba, xa)], [Z, Math.max(ba, xa)], [Z, Math.min(0, wa)], [$, Math.min(0, wa)]]) + '" fill="' + I[ua.i % I.length] + '" fill-opacity="0.35"/>';
if (va + 1 < ka.length && xa > ba) ja += '<line x1="' + ga(Z) + '" x2="' + ga(aa) + '" y1="' + ha(xa) + '" y2="' + ha(xa) + '" stroke="#8a6a4e" stroke-dasharray="6 4"/>';
});
V.partes.forEach(function (ua) { ja += '<polygon points="' + ia(ua.poly) + '" fill="' + (ua.tipo === "muro" ? "#b9bec4" : I[(ka.length ? ka[0].i : 0) % 8]) + '"' + (ua.tipo === "muro" ? "" : ' fill-opacity="0.35"') + ' stroke="#2b3138" stroke-width="' + (ua.tipo === "muro" ? 1.4 : 0.5) + '"/>'; });
var la = l(U.D, 0); if (la > 0) ja += '<polygon points="' + ia([[$, 0], [0, 0], [0, la], [$, la]]) + '" fill="' + I[0] + '" fill-opacity="0.4"/>';
ja += '<polyline points="' + ia([[Z, J(Z, V.xbt, Y, _)], [aa, J(aa, V.xbt, Y, _)]]) + '" fill="none" stroke="#5a3f2a" stroke-width="1.5"/>';
if (X.nivelAgua != null && X.nivelAgua > 0) ja += '<line x1="' + ga(Z) + '" x2="' + ga(aa) + '" y1="' + ha(X.nivelAgua) + '" y2="' + ha(X.nivelAgua) + '" stroke="#2e7dd1" stroke-width="1.5"/><text x="' + ga(aa - 0.05) + '" y="' + (Number(ha(X.nivelAgua)) - 4) + '" text-anchor="end" fill="#1b5fa8">nível d\'água</text>';
var ma = W.empuxo, na = ma.H, oa = 0, pa = ma.diagrama.map(function (ua) { return { y: na - ua.z, p: Math.max(0, ua.sEf) + ua.u }; });
pa.forEach(function (ua) { oa = Math.max(oa, ua.p); });
if (oa > 0) {
var qa = Math.max(0.6, 0.45 * (aa - Z)), ra = [[Z, pa[0].y]].concat(pa.map(function (ua) { return [Z + qa * ua.p / oa, ua.y]; })).concat([[Z, pa[pa.length - 1].y]]);
ja += '<polygon points="' + ia(ra) + '" fill="#d9534f" fill-opacity="0.18" stroke="#c0392b"/>';
ja += '<text x="' + ga(Z + qa) + '" y="' + (Number(ha(0)) - 4) + '" text-anchor="end" fill="#a3201a">' + m(oa, 1) + " kPa</text>";
}
var sa = W.forcas.yE, ta = Z + Math.max(0.9, 0.5 * (aa - Z));
ja += '<line x1="' + ga(ta) + '" x2="' + ga(Z + 0.06) + '" y1="' + ha(sa) + '" y2="' + ha(sa) + '" stroke="#a3201a" stroke-width="2"/><polygon points="' + ia([[Z, sa], [Z + 0.14, sa + 0.06], [Z + 0.14, sa - 0.06]]) + '" fill="#a3201a"/><text x="' + ga(ta) + '" y="' + (Number(ha(sa)) - 5) + '" text-anchor="end" fill="#a3201a">Ea = ' + m(W.forcas.Eh + W.forcas.Ew, 1) + " kN/m</text>";
if ((X.q || 0) > 0) ja += '<text x="' + ga((Z + aa) / 2) + '" y="' + (Number(ha(J((Z + aa) / 2, V.xbt, Y, _))) - 6) + '" text-anchor="middle" fill="#333">q = ' + m(X.q, 1) + " kPa</text>";
ja += '<text x="' + ga(Z / 2) + '" y="' + (Number(ha(0)) + 16) + '" text-anchor="middle">B = ' + m(Z, 2) + " m</text>";
ja += '<text x="' + (Number(ga(0)) - 8) + '" y="' + ha(Y / 2) + '" text-anchor="middle" transform="rotate(-90 ' + (Number(ga(0)) - 8) + " " + ha(Y / 2) + ')">H = ' + m(Y, 2) + " m</text>";
return ja + "</svg>";
}
function O(S) {
var T = S.detalhe, U = T.ver.base, V = T.geometria.B;
if (!U.resultanteDentro || !k(U.sigMax)) return null;
var W = 520, X = (W - 80) / V, Y = 110, Z = Math.max(U.sigMax, U.sigAdm || 0);
var _ = function (da) { return (40 + da * X).toFixed(1); }, $ = function (da) { return (30 + Y * da / Z).toFixed(1); };
var aa;
if (U.nucleo) aa = [[0, U.sigPe], [V, U.sigCalcanhar]];
else if (U.e > 0) aa = [[0, U.sigPe], [3 * U.x, 0]];
else aa = [[V - 3 * (V - U.x), 0], [V, U.sigCalcanhar]];
var ba = [[aa[0][0], 0]].concat(aa).concat([[aa[aa.length - 1][0], 0]]);
var ca = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' 170" width="' + W + '" height="170" font-family="system-ui,sans-serif" font-size="12"><rect width="100%" height="100%" fill="#fff"/><line x1="' + _(0) + '" x2="' + _(V) + '" y1="30" y2="30" stroke="#2b3138" stroke-width="3"/>';
ca += '<polygon points="' + ba.map(function (da) { return _(da[0]) + "," + $(da[1]); }).join(" ") + '" fill="#e67e22" fill-opacity="0.3" stroke="#c0660f"/>';
if (U.sigAdm) ca += '<line x1="' + _(0) + '" x2="' + _(V) + '" y1="' + $(U.sigAdm) + '" y2="' + $(U.sigAdm) + '" stroke="#d93025" stroke-dasharray="5 4"/><text x="' + _(V) + '" y="' + (Number($(U.sigAdm)) + 14) + '" text-anchor="end" fill="#a3201a">σadm ' + m(U.sigAdm, 0) + " kPa</text>";
ca += '<text x="' + _(0) + '" y="20">pé ' + m(U.sigPe, 0) + ' kPa</text><text x="' + _(V) + '" y="20" text-anchor="end">calcanhar ' + m(U.sigCalcanhar, 0) + " kPa</text>";
return ca + "</svg>";
}
function P(S) {
var T = S.detalhe, U = S.entrada, V = T.armadura; if (!V || !T.posicoes.length) return null;
var W = l(U.H, 0) * 100, X = l(U.B, 0) * 100, Y = l(U.tb, 0) * 100, Z = l(U.tsb, 0) * 100, _ = l(U.ts, 0) * 100, $ = l(U.bp, 0) * 100, aa = V.cob, ba = $ + Z;
var ca = 120, da = 560, ea = Math.min((da - 2 * ca) / X, 460 / W), fa = W * ea + 60;
var ga = function (ma) { return (ca + ma * ea).toFixed(1); }, ha = function (ma) { return (30 + (W - ma) * ea).toFixed(1); };
var ia = function (ma) { return ma.map(function (na) { return ga(na[0]) + "," + ha(na[1]); }).join(" "); };
var ja = function (ma, na, oa, pa) { return '<text x="' + ma + '" y="' + na + '" text-anchor="' + (pa || "start") + '">' + oa + "</text>"; };
var ka = function (ma, na) { return "N" + na + " Ø" + m(ma.phi, ma.phi % 1 ? 1 : 0) + " c/" + m(ma.s, ma.s % 1 ? 1 : 0); };
var la = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + da + " " + fa.toFixed(0) + '" width="' + da + '" height="' + fa.toFixed(0) + '" font-family="system-ui,sans-serif" font-size="11.5"><rect width="100%" height="100%" fill="#fff"/>';
la += '<polygon points="' + ia([[0, 0], [X, 0], [X, Y], [ba, Y], [ba, W], [ba - _, W], [$, Y], [0, Y]]) + '" fill="#e9ebee" stroke="#2b3138"/>';
la += '<polyline points="' + ia([[ba - aa - V.gancho, aa + 2], [ba - aa, aa + 2], [ba - aa, W - aa]]) + '" fill="none" stroke="#c0392b" stroke-width="2"/>';
la += '<polyline points="' + ia([[$ + aa, aa + 2], [$ + aa, Y], [ba - _ + aa, W - aa]]) + '" fill="none" stroke="#1b4f8a" stroke-width="1.4"/>';
la += '<polyline points="' + ia([[aa, Y - aa], [aa, aa], [X - aa, aa], [X - aa, Y - aa]]) + '" fill="none" stroke="#8e44ad" stroke-width="2"/>';
la += '<polyline points="' + ia([[aa + 2, aa + 2], [aa + 2, Y - aa], [X - aa - 2, Y - aa], [X - aa - 2, aa + 2]]) + '" fill="none" stroke="#16803c" stroke-width="2"/>';
la += ja(Number(ga(ba)) + 8, ha(W * 0.62), ka(V.fuste.barra, 1)) + ja(Number(ga(ba - _)) - 8, ha(W * 0.82), ka(V.dist.fuste, 2), "end");
la += ja(Number(ga(X)) + 8, ha(Y), ka(V.cima.barra, 6)) + ja(Number(ga(X)) + 8, Number(ha(0)) - 1, ka(V.baixo.barra, 5));
la += ja(Number(ga(ba)) + 8, ha(W * 0.45), "horizontais N3/N4 Ø" + m(V.dist.fuste.phi, V.dist.fuste.phi % 1 ? 1 : 0) + " c/" + m(V.dist.fuste.s, V.dist.fuste.s % 1 ? 1 : 0));
la += ja(Number(ga(0)) - 8, ha(Y / 2), "N7 Ø" + m(V.dist.sapata.phi, V.dist.sapata.phi % 1 ? 1 : 0) + " c/" + m(V.dist.sapata.s, V.dist.sapata.s % 1 ? 1 : 0), "end");
return la + "</svg>";
}
function Q(S) {
var T = [{ titulo: "Seção com o empuxo", svg: N(S) }], U = O(S), V = P(S);
if (U) T.push({ titulo: "Pressão na base (comprimento da base)", svg: U });
if (V) T.push({ titulo: "Armadura (corte)", svg: V });
return T;
}
var R = { calcular: H, cena: K, figuras: Q, entradaDaOp: y, muroDe: w, ctxDe: x, armadura: F, posicoes: G, escolher: A, NOME: s };
a.ContMuro = R;
if (typeof module !== "undefined" && module.exports) module.exports = R;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
