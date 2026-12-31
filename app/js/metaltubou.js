/*RA:823eb80bdb17fe4a2e04c511093cdf2f:afff19280bb3a8405cfe6207d10a7c57*/
(function (a) {
"use strict";
function b(S, T) { if (a[S]) return a[S]; try { if (typeof require === "function") return require(T); } catch (U) { } return null; }
function c() { return b("BimMetalNorma", "./metalnorma.js"); }
function d() { return b("MetalLigDim", "./metalligdim.js"); }
function e() { return b("PerfisAco", "./perfisaco.js"); }
var f = 485, g = 1.35, h = 1.10, i = 1.35, j = 8, k = 20, l = 7.85e-6, m = { fy: 250, fu: 400 };
function n(S) { return Array.isArray(S) ? S : []; }
function o(S, T) { if (S == null || S === "") return T; var U = +S; return isFinite(U) ? U : T; }
function p(S, T) { if (S == null || !isFinite(S)) return "—"; T = T == null ? 2 : T; return (Math.round(S * Math.pow(10, T)) / Math.pow(10, T)).toFixed(T).replace(".", ","); }
function q(S) { return Math.ceil(S / 10 - 1e-9) * 10; }
function r(S, T) { return [S[0] - T[0], S[1] - T[1], S[2] - T[2]]; }
function s(S) { var T = Math.sqrt(S[0] * S[0] + S[1] * S[1] + S[2] * S[2]) || 1; return [S[0] / T, S[1] / T, S[2] / T]; }
function t(S, T) { return S[0] * T[0] + S[1] * T[1] + S[2] * T[2]; }
function u(S, T) { return [S[1] * T[2] - S[2] * T[1], S[2] * T[0] - S[0] * T[2], S[0] * T[1] - S[1] * T[0]]; }
function v(S, T, U, V) { return { rotulo: S, formula: T || "", valor: U, extra: V || "" }; }
function w(S, T, U, V, W, X) { return { nome: S, item: T, passos: U || [], resistencia: V, solicitante: W, unidade: X == null ? "kN" : X, razao: V > 0 ? W / V : (W > 0 ? Infinity : 0) }; }
function x(S) { var T = 0, U = null; S.forEach(function (V) { if (V.informativa) return; if (V.razao > T) { T = V.razao; U = V.nome; } }); return { razao: T, governante: U, ok: T <= 1 + 1e-9 }; }
function y(S) { var T = c(); return T && T.soldaMin ? T.soldaMin(S).perna : (S <= 6.35 ? 3 : S <= 12.5 ? 5 : S <= 19 ? 6 : 8); }
var z = "POR ANALOGIA — CONFERIR: a NBR 8800:2008 e a NBR 16239:2013 não tratam tubo soldado de topo na alma de perfil aberto; EN 1993-1-8:2005 Tabela 7.11 (plastificação da face, nó T/Y de tubo retangular) com a alma do U como face (b0 = bw, t0 = tw), kn da 7.5.2.1, γa1 = 1,10 no lugar do γM5";
function A(S, T) {
var U = Math.max(0.2, Math.sin(T));
if (S.forma === "CHS") { var V = S.d / 2 / U, W = S.d / 2, X = Math.pow(V - W, 2) / Math.pow(V + W, 2); return { h1: S.d, b1: S.d, Lw: Math.PI * (V + W) * (1 + 3 * X / (10 + Math.sqrt(4 - 3 * X))), comp: S.d / U }; }
return { h1: S.h, b1: S.b, Lw: 2 * S.h / U + 2 * S.b, comp: S.h / U };
}
function B(S, T) {
var U = o(S.theta, 90) * Math.PI / 180, V = A(S.tubo, U), W = S.tubo.t, X = S.U.t, Y = Math.min(W, X), Z = y(Y);
T = T == null ? Z : T;
var _ = 0.6 * f * 0.707 * T / g, $ = 0.6 * o(S.tubo.fy, 250) * Math.min(T, W) / h, aa = 0.6 * o(S.U.fy, 250) * Math.min(T, X) / h, ba = Math.min(_, $, aa), ca = ba * V.Lw / 1000;
var da = w("Perna do filete ≤ parede mais fina (dw = " + T + " mm; mín(t tubo, t alma) = " + p(Y, 2) + " mm)", "ABNT NBR 8800:2008, Tabela 10 (perna mínima " + Z + " mm pela parte menos espessa) — perna maior que a parede fura o tubo: critério do projeto (21/11/2026, o mesmo da escora passante)",
[v("Perna mínima", "Tabela 10, parte menos espessa (" + p(Y, 2) + " mm)", Z + " mm"), v("Perna adotada", "dwMin … ⌊mín(t1; tw)⌋", T + " mm")], Y, T, "mm");
if (T <= Y + 1e-9) da.razao = 0;
var ea = w("Solda de filete no contorno do tubo (" + T + " mm × " + p(V.Lw, 0) + " mm)", "ABNT NBR 8800:2008, 6.2.5 e Tabela 8 (Fw,Rd = 0,60·Aw·fw/γw2; metal-base 0,60·AMB·fy/γa1) — conferir no texto",
[v("Contorno Lw", S.tubo.forma === "CHS" ? "perímetro da elipse d × d/sen θ" : "2·h1/sen θ + 2·b1 = 2·" + p(V.h1, 1) + "/" + p(Math.sin(U), 4) + " + 2·" + p(V.b1, 1), p(V.Lw, 1) + " mm"),
v("Metal da solda", "0,60·fw·0,707·dw/γw2 = 0,60·485·0,707·" + T + "/1,35", p(_, 1) + " N/mm"),
v("Metal-base", "0,60·fy·mín(dw; t)/γa1 — tubo " + p($, 1) + " N/mm; alma " + p(aa, 1) + " N/mm", p(Math.min($, aa), 1) + " N/mm"),
v("Fw,Rd", "mín(…)·Lw", p(ca, 2) + " kN"), v("Solicitante", "maior |N| da barra (envoltória ELU)", p(S.N, 2) + " kN")], ca, S.N);
return { dw: T, dwMin: Z, Lw: V.Lw, Rd: ca, vPerna: da, v: ea, ok: T <= Y + 1e-9 && ea.razao <= 1 + 1e-9 };
}
function C(S) {
var T = o(S.theta, 90) * Math.PI / 180, U = Math.max(0.2, Math.sin(T)), V = A(S.tubo, T), W = o(S.U.bw, 100), X = o(S.U.t, 3), Y = o(S.U.fy, 250);
var Z = Math.min(0.99, V.b1 / W), _ = V.h1 / W, $ = Math.max(0, o(S.NcU, 0)), aa = $ > 0 ? $ * 1000 / o(S.U.A, 1) : 0, ba = aa / Y / h;
var ca = $ > 0 ? Math.max(0, Math.min(1, 1.3 - 0.4 * ba / Z)) : 1;
var da = ca * Y * X * X / ((1 - Z) * U) * (2 * _ / U + 4 * Math.sqrt(1 - Z)) / h / 1000;
var ea = w("Alma do " + (S.U.nome || "U") + " sob a ponta do tubo (plastificação, força da barra)", z + "; fora da validade da Tabela 7.8 (β = " + p(Z, 3) + (Z < 0.25 ? " < 0,25" : "") + "; bw/tw = " + p(W / X, 1) + (W / X > 35 ? " > 35" : "") + ")",
[v("β, η", "b1/bw; h1/bw", p(Z, 3) + "; " + p(_, 3), "bw = " + p(W, 0) + " mm, tw = " + p(X, 2) + " mm, θ = " + p(S.theta, 1) + "°"),
v("kn", $ > 0 ? "1,3 − 0,4·n/β ≤ 1,0 (≥ 0), n = (σ0/fy)/γa1 = " + p(ba, 3) + ", σ0 = Nc,U/A = " + p(aa, 1) + " MPa" : "U tracionado: 1,0", p(ca, 3)),
v("N1,Rd", "kn·fy·tw²/((1 − β)·sen θ)·(2η/sen θ + 4·√(1 − β))/γa1", p(da, 2) + " kN"), v("Solicitante", "maior |N| da barra", p(S.N, 2) + " kN")], da, S.N);
ea.analogia = true;
return { v: ea, Rd: da, beta: Z, eta: _, kn: ca, ok: ea.razao <= 1 + 1e-9, comp: V.comp };
}
function D(S, T, U) {
var V = d(); if (!V || !V.enrijecedores) return null;
var W = V.enrijecedores({ F: T, U: { bw: S.U.bw, bf: S.U.bf, t: S.U.t }, fy: o(S.U.fy, 250) });
if (!W) return null;
W.Lg = U; W.peso = 2 * W.t * W.h * W.comprimento * l;
return W;
}
function E(S) {
var T = o(S.theta, 90) * Math.PI / 180, U = Math.min(S.tubo.t, S.U.t), V = y(U), W = null;
for (var X = V; X <= Math.max(V, Math.floor(U + 1e-9)); X++) { W = B(S, X); if (W.ok) break; }
var Y = C(S), Z = [W.vPerna, W.v, Y.v], _ = null, $ = W.dw > V ? "A+" : "A";
if (W.ok && !Y.ok) {
_ = D(S, S.N * Math.sin(T), Y.comp);
if (_) { Y.v.informativa = true; Y.v.nome += " — NÃO basta (razão " + p(Y.v.razao, 2) + "): enrijecedores"; Z = Z.concat(_.verificacoes); $ = "B"; }
}
var aa = x(Z);
return { tipo: $, ok: W.ok && aa.ok, razao: W.ok ? aa.razao : Math.max(aa.razao, W.dwMin / U), governante: W.ok ? aa.governante : W.vPerna.nome, verificacoes: Z, solda: { dw: W.dw, Lw: Math.round(W.Lw) },
enrijecedores: _, peso: _ ? _.peso : 0, alma: Y };
}
function F(S) {
var T = d(), U = c(); if (!T || !T.parafusada || !U) return null;
var V = o(S.theta, 90) * Math.PI / 180, W = Math.max(0.2, Math.sin(V)), X = S.tubo.t, Y = S.U.t, Z = o(S.tubo.A, 0), _ = S.tubo.forma === "CHS" ? S.tubo.d : S.tubo.b;
var $ = Z - 2 * (j + 2) * X;
var aa = T.parafusada({ N: S.N, Nt: S.Nt, planos: 2,
partes: [{ papel: "chapa de ligação no rasgo (" + j + " mm)", t: j, fy: m.fy, fu: m.fu, conta: 1, ltFn: function (ta) { return U.bordaMin(ta, "serra").e; } },
{ papel: "parede do tubo", t: X, fy: o(S.tubo.fy, 250), fu: o(S.tubo.fu, 400), conta: 2, fino: X < 4.75 }],
perfil: { A: $, t: X, xc: 1e9, abas: 2, fu: o(S.tubo.fu, 400) } });
if (!aa || !aa.n) return null;
var ba = (aa.n - 1) * o(aa.passo, 40), ca = o(aa.borda, 25), da = q(k + ba + 2 * ca), ea = Math.max(100, q(_ + 2 * ca), q(da * Math.abs(Math.cos(V)) + S.tubo.h / W));
var fa = T.soldaChapa(S.N, ea, j, Y, o(S.U.fy, 250), 2), ga = Math.max(ea, fa.Lw);
var ha = Math.max(2 * ba * Math.tan(Math.PI / 6), 2 * ca), ia = aa.verificacoes.concat([fa.v, fa.vPerna]);
if (S.Nt > 0) ia.push(w("Chapa de ligação — escoamento na faixa de Whitmore (bw = " + p(ha, 0) + " mm)", "Whitmore / ABNT NBR 8800:2008 5.2.2", [v("Nt,Rd", "bw·t·fy/γa1", p(ha * j * m.fy / h / 1000, 2) + " kN")], ha * j * m.fy / h / 1000, S.Nt));
if (S.Nc > 0) {
var ja = 0.65 * k * Math.sqrt(12) / j, ka = Math.PI * Math.PI * 200000 / (ja * ja), la = Math.sqrt(m.fy / ka), ma = la <= 1.5 ? Math.pow(0.658, la * la) : 0.877 / (la * la), na = ma * ha * j * m.fy / h / 1000;
ia.push(w("Chapa de ligação — compressão na faixa de Whitmore (K·L/r = " + p(ja, 1) + ")", "Thornton (K = 0,65, L = c0 = " + k + " mm) / ABNT NBR 8800:2008 5.3", [v("χ", "curva da 5.3.3, Q = 1", p(ma, 3)), v("Nc,Rd", "χ·bw·t·fy/γa1", p(na, 2) + " kN")], na, S.Nc));
}
var oa = S.N * W, pa = T.almaU({ F: oa, Lg: ga, tp: j, U: { bw: S.U.bw, t: S.U.t, A: S.U.A }, fy: o(S.U.fy, 250), Nc: o(S.NcU, 0), nome: S.U.nome }), qa = null;
ia.push(pa);
if (pa.razao > 1 + 1e-9) { qa = D(S, oa, ga); if (qa) { pa.informativa = true; pa.nome += " — NÃO basta (razão " + p(pa.razao, 2) + "): enrijecedores"; ia = ia.concat(qa.verificacoes); } }
var ra = x(ia), sa = j * ga * da * l + (qa ? qa.peso : 0);
return { tipo: qa ? "C+B" : "C", ok: ra.ok && aa.ok !== false, razao: ra.razao, governante: ra.governante, verificacoes: ia, peso: sa, enrijecedores: qa,
gusset: { t: j, Lg: ga, hg: da, solda: { dw: fa.dw, Lw: fa.Lw, filetes: 2 }, parafusos: { n: aa.n, id: aa.id, classe: aa.classe, passo: aa.passo, borda: aa.borda } } };
}
function G(S) {
var T = e(); if (!T || !T.obter) return [];
var U = T.obter(S); if (!U || !U.serie || !/^tubo/.test(U.forma || "")) return [];
var V = /^(T[QRC] [\d,]+(?: x [\d,]+)?) x ([\d,]+) (.*)$/.exec(S); if (!V) return [];
return n(T.listar(U.serie)).map(function (W) { var X = /^(T[QRC] [\d,]+(?: x [\d,]+)?) x ([\d,]+) (.*)$/.exec(W); return X && X[1] === V[1] && X[3] === V[3] ? T.obter(W) : null; })
.filter(function (W) { return W && o(W.t, 0) > o(U.t, 0) + 1e-9; }).sort(function (W, X) { return W.t - X.t; })
.map(function (W) { return { nome: W.nome, forma: W.forma === "tubo-circ" ? "CHS" : "RHS", h: o(W.h, o(W.d, 0)), b: o(W.b, o(W.d, 0)), d: o(W.d, 0), t: o(W.t, 0), A: o(W.A, 0) }; });
}
function H(S) {
var T = [], U = E(S); T.push(U);
var V = F(S); if (V) T.push(V);
var W = T.filter(function (ca) { return ca.ok; }).sort(function (ca, da) { return ca.peso - da.peso || (ca.tipo < da.tipo ? -1 : 1); });
var X = W[0] || T.slice().sort(function (ca, da) { return ca.razao - da.razao; })[0];
var Y = { ok: !!W[0], adotada: X.tipo, razao: X.razao, governante: X.governante, verificacoes: X.verificacoes, peso: X.ok ? X.peso : null, solda: X.solda || null,
enrijecedores: X.enrijecedores || null, gusset: X.gusset || null, direta: U.tipo === "A" && U.ok, razaoDireta: U.razao, governanteDireta: U.governante, troca: null };
var Z = n(S.alternativas); if (!S.alternativas && S.tubo.nome) Z = G(S.tubo.nome);
for (var _ = 0; _ < Z.length; _++) {
var $ = Z[_], aa = {}; Object.keys(S).forEach(function (ca) { aa[ca] = S[ca]; });
aa.tubo = { forma: $.forma, h: $.h, b: $.b, d: $.d, t: $.t, A: $.A, fy: S.tubo.fy, fu: S.tubo.fu, nome: $.nome };
var ba = E(aa);
if (ba.ok) { Y.troca = { perfil: $.nome, t: $.t, tipo: ba.tipo, razao: ba.razao, dPesoBarra: ($.A - o(S.tubo.A, 0)) * o(S.L, 0) * 1000 * l, pesoLigacao: ba.peso }; break; }
}
return Y;
}
function I(S, T) {
var U = (S.analise && S.analise.combinacoes) || {}, V = 0, W = 0, X = false;
Object.keys(U).forEach(function (_) {
if (/^caso_/.test(_) || /ELS|serv|freq|qp|rara/i.test(_)) return;
var $ = U[_]; if (!$ || !$.barras) return;
n(T.segs).forEach(function (aa) { var ba = $.barras[aa]; if (!ba || ba.inativa) return; n(ba.estacoes).forEach(function (ca) { var da = o(ca.N, 0); X = true; if (da > V) V = da; if (-da > W) W = -da; }); });
});
if (!X) { var Y = S.membros && S.membros[T.id] && S.membros[T.id].pior, Z = o(Y && Y.N, 0); if (Z > 0) V = Z; else W = -Z; }
return { Nt: V, Nc: W, N: Math.max(V, W) };
}
function J(S) {
var T = (S.secao && S.secao.mm) || {}, U = String(T.forma || "");
if (U === "tubo-circ") return { forma: "CHS", d: o(T.d, o(T.h, 0)), h: o(T.d, o(T.h, 0)), b: o(T.d, o(T.h, 0)), t: o(T.t, 0), A: o(T.A, 0) };
if (/^tubo/.test(U)) return { forma: "RHS", h: o(T.h, 0), b: o(T.b, 0), t: o(T.t, 0), A: o(T.A, 0) };
return null;
}
function K(S) { return /banzo/i.test(String(S.nome || "") + " " + String(S.papelLivre || "")); }
function L(S) {
var T = n(S.modelo && S.modelo.membros), U = [];
T.forEach(function (V) {
if (!(V.calc && V.calc.tuboSoldado) || K(V) || !J(V)) return;
var W = n(V.nos); if (W.length < 2) return;
[W[0], W[W.length - 1]].forEach(function (X) {
var Y = T.filter(function (Z) { return Z !== V && n(Z.nos).indexOf(X) >= 0 && (K(Z) || !(Z.calc && Z.calc.tuboSoldado) || (n(Z.nos).indexOf(X) > 0 && n(Z.nos).indexOf(X) < n(Z.nos).length - 1)); });
if (Y.length && !Y.some(function (Z) { return J(Z); })) U.push({ b: V, no: X, ch: Y });
});
});
return U;
}
var M = { A: "solda direta", "A+": "solda direta com perna maior", B: "solda direta + enrijecedores na alma", C: "chapa de ligação + parafusos passantes", "C+B": "chapa de ligação + parafusos passantes + enrijecedores" };
function N(S, T) {
T = T || {};
var U = { pontas: [], n: 0, diretas: 0, corrigidas: 0, reprovados: 0, naoVerificados: 0, ligacoes: [], enrijecedores: [], gussets: [], trocas: {}, pesoChapas: 0, porSolucao: {}, pendencias: [], resumo: "",
premissas: "esforço da barra = envoltória ELU (maior |N|); alma do U " + z + "; eletrodo E70XX; chapa de ligação ASTM A36 " + j + " mm; peso da comparação = só o aço das chapas; " +
"pontas no mesmo nó verificadas uma a uma (afastamento entre as pegadas e excentricidade do nó: detalhe de fábrica)" };
if (!S || !S.modelo) return U;
var V = n(S.modelo.membros), W = S.modelo.noInfo || {}, X = T.pontas || L(S), Y = {}, Z = {};
function _(ka) { var la = W[ka]; return la && la.P; }
function $(ka) { return Y[ka.id] || (Y[ka.id] = I(S, ka)); }
X.forEach(function (ka) {
var la = ka.b, ma = J(la), na = _(ka.no);
var oa = n(ka.ch).filter(function (Oa) { var Pa = Oa.secao && Oa.secao.mm; return Pa && Pa.forma === "frio" && o(Pa.bw, 0) > 0 && !(o(Pa.D, 0) > 0) && !/^Ue/.test(String(Oa.secao.nome || "")); });
var pa = oa.filter(function (Oa) { var Pa = n(Oa.nos).indexOf(ka.no); return Pa > 0 && Pa < n(Oa.nos).length - 1; })[0] || oa[0];
var qa = { no: ka.no, barra: la.id, perfil: la.secao && la.secao.nome, U: pa ? pa.id : null, UPerfil: pa ? pa.secao.nome : null };
if (!pa || !ma || !na) { qa.ok = false; qa.naoVerificado = !pa ? "a peça do nó não é um U (" + n(ka.ch).map(function (Oa) { return Oa.secao && Oa.secao.nome; }).join(", ") + ")" : "sem geometria"; U.pontas.push(qa); U.naoVerificados++; return; }
var ra = n(pa.nos), sa = ra.indexOf(ka.no), ta = _(ra[sa + 1] != null ? ra[sa + 1] : ra[sa - 1]), ua = n(la.nos)[n(la.nos)[0] === ka.no ? n(la.nos).length - 1 : 0], va = _(ua);
if (!ta || !va) { qa.ok = false; qa.naoVerificado = "sem geometria"; U.pontas.push(qa); U.naoVerificados++; return; }
var wa = s(r(ta, na)), xa = s(r(va, na)), ya = Math.acos(Math.min(1, Math.abs(t(wa, xa)))) * 180 / Math.PI;
var za = u(wa, xa), Aa = Math.sqrt(t(za, za)), Ba = { forma: ma.forma, h: ma.h, b: ma.b, d: ma.d, t: ma.t, A: ma.A, fy: o(la.aco && la.aco.fy, 250), fu: o(la.aco && la.aco.fu, 400), nome: la.secao.nome };
if (ma.forma === "RHS" && Aa > 1e-6 && la.ey && Math.abs(t(s(la.ey), [za[0] / Aa, za[1] / Aa, za[2] / Aa])) > 0.7) { Ba.h = ma.b; Ba.b = ma.h; }
var Ca = pa.secao.mm, Da = $(la), Ea = $(pa);
var Fa = { tubo: Ba, U: { bw: o(Ca.bw, 100), bf: o(Ca.bf, 50), t: o(Ca.t, o(Ca.tw, 3)), A: o(Ca.A, 1), fy: o(pa.aco && pa.aco.fy, 250), nome: pa.secao.nome }, N: Da.N, Nt: Da.Nt, Nc: Da.Nc, theta: ya, NcU: Ea.Nc, L: o(la.L, 0) };
var Ga = Ba.nome + "|" + Fa.U.nome + "|" + Math.round(ya / 5) * 5, Ha = Z["alt:" + Ba.nome] || (Z["alt:" + Ba.nome] = G(Ba.nome)); Fa.alternativas = Ha;
var Ia = H(Fa);
qa.theta = Math.round(ya * 10) / 10; qa.N = Math.round(Fa.N * 100) / 100; qa.NcU = Math.round(Fa.NcU * 10) / 10; qa.ok = Ia.ok; qa.adotada = Ia.ok ? Ia.adotada : null; qa.razao = Ia.razao; qa.governante = Ia.governante;
qa.direta = Ia.direta; qa.razaoDireta = Ia.razaoDireta; qa.peso = Ia.peso; qa.troca = Ia.troca; qa.solda = Ia.solda; qa.gusset = Ia.gusset; qa.enrijecedores = Ia.enrijecedores ? { t: Ia.enrijecedores.t, h: Ia.enrijecedores.h, comprimento: Ia.enrijecedores.comprimento, Lg: Ia.enrijecedores.Lg } : null;
if (!Ia.ok) Object.defineProperty(qa, "_o", { value: Fa, enumerable: false });
U.pontas.push(qa); U.n++;
if (!Ia.ok) U.reprovados++; else if (Ia.direta) U.diretas++; else U.corrigidas++;
if (Ia.ok) { U.porSolucao[Ia.adotada] = (U.porSolucao[Ia.adotada] || 0) + 1; U.pesoChapas += Ia.peso; }
if (Ia.ok && Ia.enrijecedores) {
var Ja = Ia.enrijecedores;
var Ka = ka.no + "|" + pa.id, La = U.enrijecedores.filter(function (Oa) { return Oa.no + "|" + Oa.membro === Ka; })[0];
if (La) { if (Ja.t / 1000 > La.t) { La.t = Ja.t / 1000; La.soldaAlma = Ja.soldaAlma; La.soldaAbas = Ja.soldaAbas; } La.Lg = Math.max(La.Lg, Ja.Lg / 1000); }
else U.enrijecedores.push({ no: ka.no, membro: pa.id, peca: pa.peca, barraId: pa.calc ? pa.calc.barraId : null, P: na, t: Ja.t / 1000, h: Ja.h / 1000, comprimento: Ja.comprimento / 1000, Lg: Ja.Lg / 1000, soldaAlma: Ja.soldaAlma, soldaAbas: Ja.soldaAbas, U: pa.secao.nome, origem: "tuboU" });
}
if (Ia.ok && Ia.gusset) U.gussets.push({ no: ka.no, membro: pa.id, barraId: pa.calc ? pa.calc.barraId : null, tuboBarraId: la.calc ? la.calc.barraId : null, P: na, dir: xa, t: Ia.gusset.t / 1000, Lg: Ia.gusset.Lg / 1000, hg: Ia.gusset.hg / 1000, solda: Ia.gusset.solda, parafusos: Ia.gusset.parafusos, U: pa.secao.nome, tubo: Ba.nome });
var Ma = Z[Ga];
if (!Ma || Ia.razao > Ma.razao) {
var Na = { tipo: "tuboU", nome: "Tubo " + Ba.nome + " soldado na alma do " + Fa.U.nome + " (θ ≈ " + Math.round(ya) + "°)", membro: la.id, peca: la.peca, barraId: la.calc ? la.calc.barraId : null, ok: Ia.ok, razao: Ia.razao, governante: Ia.governante, verificacoes: Ia.verificacoes,
esforcos: { Nt: Fa.Nt, Nc: Fa.Nc, V: 0 }, foraDaContagem: true, conta: Ma ? Ma.conta : 0 };
Na.resumo = (Ia.ok ? M[Ia.adotada] : "REPROVADA — nenhuma correção passa") + (Ia.solda ? "; filete " + Ia.solda.dw + " mm no contorno (" + Ia.solda.Lw + " mm)" : "") +
(Ia.gusset ? "; chapa " + Ia.gusset.t + " × " + Ia.gusset.Lg + " × " + Ia.gusset.hg + " mm, " + Ia.gusset.parafusos.n + " × " + Ia.gusset.parafusos.id + " " + Ia.gusset.parafusos.classe + " passantes" : "") +
(Ia.enrijecedores ? "; 2 enrijecedores " + p(Ia.enrijecedores.t, 1) + " × " + p(Ia.enrijecedores.h, 0) + " mm" : "") + (Ia.troca ? "; alternativa: " + Ia.troca.perfil + " (solda direta)" : "");
Z[Ga] = Na;
}
Z[Ga].conta++;
});
Object.keys(Z).forEach(function (ka) { if (/^alt:/.test(ka)) return; var la = Z[ka]; la.nome += " — " + la.conta + " ponta(s)"; U.ligacoes.push(la); });
var aa = {}, ba = {};
U.pontas.forEach(function (ka) { if (ka.ok && !ka.direta) ba[ka.no + "|" + ka.U] = (ba[ka.no + "|" + ka.U] || 0) + 1; });
U.pontas.forEach(function (ka) { if (ka.naoVerificado || (ka.ok && ka.direta)) return; var la = aa[ka.barra] || (aa[ka.barra] = { peso: 0, troca: null, pontas: 0, reprovada: false }); la.peso += o(ka.peso, 0) / Math.max(1, ba[ka.no + "|" + ka.U] || 1); la.pontas++; if (!ka.ok) la.reprovada = true; if (ka.troca && (!la.troca || ka.troca.t > la.troca.t)) la.troca = ka.troca; });
Object.keys(aa).forEach(function (ka) { var la = aa[ka]; if (la.troca && (la.reprovada || la.troca.dPesoBarra < la.peso - 1e-9)) U.trocas[ka] = { perfil: la.troca.perfil, obrigatoria: la.reprovada, dPesoBarra: Math.round(la.troca.dPesoBarra * 100) / 100, pesoChapasEvitado: Math.round(la.peso * 100) / 100 }; });
U.pontas.forEach(function (ka) { if (!ka.ok && !ka.naoVerificado && U.trocas[ka.barra]) { ka.correcao = "trocar a parede: " + U.trocas[ka.barra].perfil; U.resolviveisPorTroca = (U.resolviveisPorTroca || 0) + 1; } });
U.trocasU = {}; U.semTrocaU = [];
var ca = {};
U.pontas.forEach(function (ka) { if (ka.ok || ka.naoVerificado || !ka._o || !ka.U) return; (ca[ka.U] || (ca[ka.U] = [])).push(ka); });
Object.keys(ca).forEach(function (ka) {
var la = ca[ka], ma = la[0]._o, na = O(ma.U.nome), oa = null;
function pa(va) {
var wa = {};
var xa = la.every(function (ya) {
var za = U.trocas[ya.barra], Aa = [null].concat(n(ya._o.alternativas));
if (za) { var Ba = (n(ya._o.alternativas).filter(function (Fa) { return Fa.nome === za.perfil; })[0] || { t: 0 }).t; Aa = n(ya._o.alternativas).filter(function (Fa) { return Fa.t >= Ba - 1e-9; }); }
for (var Ca = 0; Ca < Aa.length; Ca++) {
var Da = Aa[Ca], Ea = {}; Object.keys(ya._o).forEach(function (Fa) { Ea[Fa] = ya._o[Fa]; });
Ea.U = { bw: va.bw, bf: va.bf, t: va.t, A: va.A, fy: ya._o.U.fy, nome: va.nome }; Ea.alternativas = [];
if (Da) Ea.tubo = { forma: Da.forma, h: Da.h, b: Da.b, d: Da.d, t: Da.t, A: Da.A, fy: ya._o.tubo.fy, fu: ya._o.tubo.fu, nome: Da.nome };
if (H(Ea).ok) { if (Da && (!za || Da.nome !== za.perfil)) wa[ya.barra] = Da; return true; }
}
return false;
});
return { ok: xa, tubos: wa };
}
var qa = null;
for (var ra = 0; ra < na.length; ra++) { var sa = pa(na[ra]); if (sa.ok) { oa = na[ra]; qa = sa.tubos; break; } }
if (oa) Object.keys(qa).forEach(function (va) { var wa = qa[va], xa = la.filter(function (ya) { return ya.barra === va; })[0];
U.trocas[va] = { perfil: wa.nome, obrigatoria: true, dPesoBarra: Math.round((wa.A - o(xa._o.tubo.A, 0)) * o(xa._o.L, 0) * 1000 * l * 100) / 100, pesoChapasEvitado: 0, comU: oa.nome }; });
var ta = la.every(function (va) { return o(va._o.tubo.t, 0) < y(Math.min(o(va._o.tubo.t, 0), o(va._o.U.t, 0))) - 1e-9 && !n(va._o.alternativas).length; });
var ua = la[0].governante;
if (oa) { U.trocasU[ka] = { perfil: oa.nome, de: ma.U.nome, pontas: la.length, motivo: "alma do " + ma.U.nome + " (" + p(ma.U.t, 2) + " mm) reprova " + la.length + " ponta(s) de tubo: " + String(ua || "").split(" (")[0] };
la.forEach(function (va) { if (!U.trocas[va.barra] || !va.correcao) va.correcao = (va.correcao ? va.correcao + "; " : "") + "subir o U da coluna: " + oa.nome; }); }
else U.semTrocaU.push({ U: ka, perfil: ma.U.nome, pontas: la.length, governante: ua, candidatas: na.length,
motivo: ta ? "a parede do tubo " + la[0].perfil + " (" + p(la[0]._o.tubo.t, 2) + " mm) também é mais fina que o filete mínimo e não há parede maior dele no catálogo — subir o U não resolve; use um tubo de outra medida" : na.length ? "nenhum U da família (" + na.length + " testado(s), até " + na[na.length - 1].nome + ") faz as " + la.length + " ponta(s) passarem" : "não há U maior na família do catálogo de " + ma.U.nome });
});
var da = Object.keys(U.trocasU).length;
if (da) U.pendencias.push(da + " trecho(s) de U da coluna sobem para a alma receber os tubos: " + Object.keys(U.trocasU).slice(0, 3).map(function (ka) { return U.trocasU[ka].de + " → " + U.trocasU[ka].perfil; }).join("; ") + " — aplicar no modelo e recalcular (MetalTuboU.trocasDeU)");
var ea = Object.keys(U.trocas), fa = ea.length, ga = ea.filter(function (ka) { return U.trocas[ka].obrigatoria; }).length, ha = ea.reduce(function (ka, la) { return ka + U.trocas[la].dPesoBarra; }, 0), ia = ea.reduce(function (ka, la) { return ka + U.trocas[la].pesoChapasEvitado; }, 0);
U.pesoTrocas = Math.round(ha * 10) / 10; U.pesoChapasEvitado = Math.round(ia * 10) / 10;
if (ga) U.pendencias.push(ga + " barra(s) de tubo REPROVADAS na ponta do U só passam trocando a parede (mesma medida externa): " + ea.filter(function (ka) { return U.trocas[ka].obrigatoria; }).slice(0, 3).map(function (ka) { return ka + " → " + U.trocas[ka].perfil; }).join("; ") + (ga > 3 ? "…" : "") + " — aplicar no modelo e recalcular (MetalTuboU.trocasDeParede)");
if (fa - ga) U.pendencias.push((fa - ga) + " barra(s) de tubo ficam mais leves trocando a parede em vez das chapas (+" + p(ha, 0) + " kg de tubo contra " + p(ia, 0) + " kg de chapas, somando as obrigatórias) — muda a barra: aplicar no modelo e recalcular (MetalTuboU.trocasDeParede)");
var ja = {}; U.pesoChapas = 0;
U.enrijecedores.forEach(function (ka) { U.pesoChapas += 2 * ka.t * ka.h * ka.comprimento * 7850; });
U.gussets.forEach(function (ka) { var la = ka.no + "|" + ka.membro, ma = ka.t * ka.Lg * ka.hg * 7850; ja[la] = Math.max(ja[la] || 0, ma); });
Object.keys(ja).forEach(function (ka) { U.pesoChapas += ja[ka]; });
U.pesoChapas = Math.round(U.pesoChapas * 10) / 10;
U.resumo = U.n + " ponta(s) de tubo soldadas na alma do U verificadas (NBR 8800:2008 6.2.5; alma por analogia EN 1993-1-8 Tab. 7.11 — conferir): " + U.diretas + " passam direto, " + U.corrigidas + " corrigidas (" +
Object.keys(U.porSolucao).filter(function (ka) { return ka !== "A"; }).map(function (ka) { return U.porSolucao[ka] + " " + M[ka]; }).join(", ") + "), " + U.reprovados + " reprovada(s)" + (U.resolviveisPorTroca ? " (" + U.resolviveisPorTroca + " passam trocando a parede do tubo)" : "") + (U.naoVerificados ? ", " + U.naoVerificados + " não verificada(s)" : "") +
"; chapas acrescentadas ≈ " + p(U.pesoChapas, 0) + " kg" + (fa ? "; " + fa + " barra(s) com alternativa de parede mais leve" : "");
return U;
}
function O(S) {
var T = e(); if (!T || !T.obter) return [];
var U = T.obter(S); if (!U || !U.serie || !/^U /.test(String(U.nome || S))) return [];
var V = o(U.bw, o(U.h, 0)), W = o(U.bf, o(U.b, 0)), X = o(U.A, 0);
return n(T.listar(U.serie)).filter(function (Y) { return /^U /.test(Y) && Y !== S; }).map(function (Y) { return T.obter(Y); })
.filter(function (Y) { return Y && Y.forma === U.forma && o(Y.bw, o(Y.h, 0)) >= V - 1e-9 && o(Y.bf, o(Y.b, 0)) >= W - 1e-9 && o(Y.A, 0) > X + 1e-9; })
.map(function (Y) { return { nome: Y.nome, bw: o(Y.bw, o(Y.h, 0)), bf: o(Y.bf, o(Y.b, 0)), t: o(Y.t, o(Y.tw, 0)), A: o(Y.A, 0) }; })
.sort(function (Y, Z) { return Y.A - Z.A || Y.t - Z.t; });
}
function P(S) { var T = {}; Object.keys((S && S.trocasU) || {}).forEach(function (U) { T[U] = S.trocasU[U].perfil; }); return T; }
function Q(S) { var T = {}; Object.keys((S && S.trocas) || {}).forEach(function (U) { T[U] = S.trocas[U].perfil; }); return T; }
var R = { verificar: N, ponta: H, direta: E, solda: B, almaTubo: C, gusset: F, alternativasDe: G, detectar: L, trocasDeParede: Q, trocasDeU: P, candidatasU: O, ROT: M, T_GUSSET: j };
a.MetalTuboU = R;
if (typeof module !== "undefined" && module.exports) module.exports = R;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
