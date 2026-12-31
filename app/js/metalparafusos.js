/*RA:6011357536fecd6d8a0d49a81e8550b3:1bc61290a09d81e93add9364b9ac3c76*/
(function (a) {
"use strict";
function b(S, T) { if (a[S]) return a[S]; if (typeof require === "function") { try { return require(T); } catch (U) {} } return null; }
function c() { return b("BimMetal", "./metalpeca.js"); }
function d() { return b("BimMetalNorma", "./metalnorma.js"); }
function e(S) { return Array.isArray(S) ? S : []; }
function f(S, T) { if (S == null || S === "") return T; var U = Number(S); return isFinite(U) ? U : T; }
function g(S) { return Math.round(S * 1e6) / 1e6; }
function h(S) { return S == null ? S : JSON.parse(JSON.stringify(S)); }
function i(S, T) { return [S[0] + T[0], S[1] + T[1], S[2] + T[2]]; }
function j(S, T) { return [S[0] - T[0], S[1] - T[1], S[2] - T[2]]; }
function k(S, T) { return [S[0] * T, S[1] * T, S[2] * T]; }
function l(S, T) { return S[0] * T[0] + S[1] * T[1] + S[2] * T[2]; }
function m(S, T) { return [S[1] * T[2] - S[2] * T[1], S[2] * T[0] - S[0] * T[2], S[0] * T[1] - S[1] * T[0]]; }
function n(S) { return Math.sqrt(l(S, S)); }
function o(S) { var T = n(S) || 1; return [S[0] / T, S[1] / T, S[2] / T]; }
function p(S) { return Array.isArray(S) ? S.slice() : [f(S && S.x, 0), f(S && S.y, 0), f(S && S.z, 0)]; }
function q(S) { return Math.round(S * 10) / 10; }
var r = "valor de partida, não dimensionado — a conferir";
var s = "pega + arruela + porca + 3 fios, arredondado ao passo comercial (regra prática de montagem)";
var t = 0.020;
var u = 0.00635;
var v = 2;
function w(S) { var T = S && S.ligacao; return T === "parafusada" || T === "soldada" ? T : "padrao"; }
function x(S, T) { var U = f(S.rotY, 0), V = Math.cos(U), W = Math.sin(U); return [S.cx + V * T[0] + W * T[2], S.cy + T[1], S.cz - W * T[0] + V * T[2]]; }
function y(S) {
var T = c(); if (!T || !S || !S.metal || S.metal.kind !== "perfil") return null;
var U; try { U = T.solidos(S); } catch ($) { return null; }
if (!U || !U.length) return null;
var V = U[0], W = V.ponto(0, 0, V.z0), X = V.ponto(0, 0, V.z1), Y = n(j(X, W)); if (!(Y > 1e-6)) return null;
var Z = o(j(V.ponto(1, 0, V.z0), W)), _ = o(j(V.ponto(0, 1, V.z0), W));
return { s: V, P0: W, X: o(j(X, W)), L: Y, A: Z, B: _, poli: e(V.poli), perfil: S.metal.perfil, c: S };
}
function z(S, T, U, V) { return i(i(i(S.P0, k(S.X, T)), k(S.A, U)), k(S.B, V)); }
function A(S) {
var T = S.perfil, U = f(T.e, 0), V = f(T.t, 0), W = f(T.b, 0), X = 0, Y = 0, Z = 0, _ = 1e9, $ = -1e9;
S.poli.forEach(function (ba) { if (Math.abs(ba[0]) > X + 1e-9) X = Math.abs(ba[0]); if (ba[1] < _) _ = ba[1]; if (ba[1] > $) $ = ba[1]; });
S.poli.forEach(function (ba) { if (Math.abs(Math.abs(ba[0]) - X) < 1e-6) { Y += ba[1]; Z++; } });
var aa = Z ? Y / Z > (_ + $) / 2 : true;
return { e: U, t: V, b: W, heel: aa ? $ : _, sg: aa ? -1 : 1 };
}
function B(S) { return S >= 0.0508 - 1e-6 ? "M16" : "M12"; }
function C(S, T, U) {
var V = d(), W = T + U.arr.d2 / 2000 + 0.001, X = V.bordaMin(U.d, "laminada").e / 1000, Y = S - X;
if (Y < W - 1e-9) return { g: (W + Y) / 2, aviso: "aba de " + q(S * 1000) + " mm estreita para " + U.id + " (arruela × borda) — a conferir" };
return { g: (W + Y) / 2 };
}
function D(S, T, U, V) {
S.portico = V;
if (T && T.elemMetal) { S.elemMetal = h(T.elemMetal); S.elemMetal.anexo = true; S.elemMetal.slot = U; delete S.elemMetal.mud; }
S.acab = S.metal && S.metal.kind === "parafuso" ? { tipo: "galvanizado" } : (T && T.acab ? h(T.acab) : S.acab);
return S;
}
function E(S, T, U, V, W) {
var X = c().parafuso({ origem: S.origem, eixo: S.eixo, aperto: S.aperto, id: T.id, classe: U, arrPorca: 1, arrCabeca: S.arrCabeca ? 1 : 0, soPorca: S.soPorca });
if (X.erro) return X;
X.metal.ligMont = V; X.metal.pega = W || null;
return X;
}
function F(S, T, U, V, W) {
W = W || {};
var X = { ok: true, ops: [], pecas: [], contagem: { noTrelica: 0, maoFrancesa: 0, porcaBarra: 0, chumbador: 0, clipTerca: 0, emenda: 0 },
parafusos: { noTrelica: 0, maoFrancesa: 0, clipTerca: 0, chumbador: 0 }, soldas: [], avisos: [], pendencias: [], ligacao: w(T), resumo: "" };
if (!U || !U.ok || !U.modelo || typeof V !== "function") return { ok: false, motivo: "Sem o pórtico gerado." };
var Y = c(), Z = d(); if (!Y || !Z) return { ok: false, motivo: "Motores da metálica (metalpeca/metalnorma) não carregaram." };
var _ = U.modelo, $ = _.nos, aa = U.porticoId, ba = {}, ca = X.ligacao;
U.pecas.forEach(function (oa) { ba[oa.id] = oa; });
var da = function (oa) { return oa ? ba[U.mapa[oa.id]] : null; };
var ea = U.acab && U.acab.ok ? U.acab : null, fa = ea ? ea.pecas : [];
function ga(oa, pa, qa) { oa.id = String(V()); D(oa, pa, qa, aa); X.pecas.push(oa); X.ops.push({ op: "criar", id: oa.id, caixa: oa }); return oa; }
fa.forEach(function (oa) {
if (!oa.metal || oa.metal.kind !== "parafuso") return;
var pa = oa.elemMetal && oa.elemMetal.slot || "";
if (oa.metal.chumbador) { X.parafusos.chumbador++; if (!oa.metal.porcaNivel) X.avisos.push("Chumbador " + oa.id + " sem a porca de nivelamento."); }
else if (/clipTerca/.test(pa)) X.parafusos.clipTerca++;
});
if (ea) {
var ha = {}; fa.forEach(function (oa) { if (oa.metal && oa.metal.kind !== "parafuso" && oa.elemMetal && /clipTerca/.test(oa.elemMetal.slot || "")) ha[oa.metal.lig] = oa; });
X.contagem.clipTerca = Object.keys(ha).length;
X.contagem.chumbador = ea.contagem ? f(ea.contagem.placaBase, 0) : 0;
if (ca === "soldada") {
var ia = {};
fa.forEach(function (oa) { if (oa.metal && oa.metal.kind === "parafuso" && !oa.metal.chumbador && ha[oa.metal.lig]) ia[oa.id] = 1; });
ea.pecas = fa = fa.filter(function (oa) { return !ia[oa.id]; });
ea.ops = ea.ops.filter(function (oa) { return !(oa.op === "criar" && ia[oa.id]) && !(oa.op === "metalFuros" && ha[oa.lig]); });
U.pecas.forEach(function (oa) { if (oa.metalFuros) oa.metalFuros = oa.metalFuros.filter(function (pa) { return !ha[pa.lig]; }); });
Object.keys(ha).forEach(function (oa) {
var pa = ha[oa], qa = f(pa.metal.perfil && pa.metal.perfil.t, f(pa.metal.t, 0.005)), ra = Z.soldaMin(qa * 1000);
var sa = { perna: ra.perna, lados: "ambos", comprimento: Math.round(f(pa.metal.L, 0.1) * 1000) / 1000, campo: true };
pa.metal.soldaMont = sa; X.soldas.push({ ligacao: "Clip de terça soldado na terça", marca: pa.elemMetal && pa.elemMetal.tipo || "", cordao: Z.soldaRotulo(sa), comprimento: sa.comprimento, fonte: ra.fonte });
});
X.parafusos.clipTerca = 0;
}
}
fa.forEach(function (oa) {
if (!oa.metal || oa.metal.kind !== "chapa" || !/tirante/i.test(oa.metal.papel || "")) return;
var pa = oa.metal, qa = e(pa.furos)[0]; if (!qa) return;
var ra = p(pa.ex), sa = p(pa.ey), ta = o(m(ra, sa)), ua = i(p(pa.o), i(k(ra, qa.u), k(sa, qa.v)));
var va = Z.parafuso(J(qa.db)); if (!va) { X.pendencias.push("Barra redonda Ø " + qa.db + " mm sem porca no catálogo — a conferir"); return; }
var wa = null; U.pecas.forEach(function (ya) { if (!wa && ya.elemMetal && ya.elemMetal.cat === "contravento" && ya.metal && ya.metal.perfil && ya.metal.perfil.forma === "circ" && K(ya, x(oa, ua))) wa = ya; });
var xa = E({ origem: x(oa, i(ua, k(ta, pa.t))), eixo: ta, aperto: 0.002, soPorca: 2 }, va, "", "cv:" + pa.lig, { itens: [], soPorca: 2 });
if (xa.erro) { X.avisos.push("Porca da barra: " + xa.erro); return; }
ga(xa, wa || oa, "lig:porcaBarra"); X.contagem.porcaBarra++;
});
var ja = W.ligDim || null; X.dimensionado = !!ja;
if (ca === "parafusada") L(U, _, $, da, Z, ga, X, ja);
else if (T.sistemaTrelica === "cantoneira") X.soldas.push({ ligacao: "Nós da treliça em 2L (chapa de nó soldada entre as abas)", marca: "TS", cordao: "filete longitudinal, 4 por barra (js/metalchapano.js — dimensionado no cálculo)", comprimento: null, fonte: "NBR 8800:2008 6.2.5 (verificação do nó com chapa)" });
var ka = _.barras.filter(function (oa) { return oa.grupo === "maoFrancesa"; });
if (ka.length) {
var la = T.ligMaoFrancesa === "soldada" || ca === "soldada" ? "soldada" : "parafusada";
ka.forEach(function (oa) { var pa = da(oa), qa = ja && ja.porBarra ? ja.porBarra[oa.id] : null; if (pa && (la === "parafusada" || (qa && qa.terca))) M(pa, Z, ga, X, qa); });
if (la === "soldada" && ka.some(function (oa) { var pa = ja && ja.porBarra ? ja.porBarra[oa.id] : null; return pa && pa.terca; })) X.avisos.push("Mão-francesa: a terça tem parede menor que o filete mínimo (3 mm) — a ligação soldada não cabe; a chapa foi parafusada na alma da terça (cálculo).");
else X.soldas.push({ ligacao: "Mão-francesa soldada (as duas pontas)", marca: "MF", cordao: "filete na aba, 2 lados por ponta", comprimento: null, fonte: "a dimensionar — a ligação não é verificada pelo motor" });
}
if (ja && e(ja.enrijecedores).length) G(U, _, da, Y, ga, X, ja.enrijecedores);
if (ja && e(ja.gussetsTuboU).length) H(U, _, da, Y, Z, ga, X, ja.gussetsTuboU);
var ma = 0; U.pecas.forEach(function (oa) { if (oa.metal && oa.metal.kind === "perfil" && f(oa.metal.L, 0) > ma) ma = f(oa.metal.L, 0); });
if (ma > 12.0001) X.pendencias.push("Há barra de " + q(ma) + " m (acima de 12 m): a emenda dela NÃO foi gerada — detalhar à mão.");
var na = X.pecas.filter(function (oa) { return oa.metal.kind === "parafuso" && !oa.metal.soPorca; }).length;
X.resumo = "Ligação " + ca + ": " + X.contagem.noTrelica + " nós de treliça com chapa (" + X.parafusos.noTrelica + " parafusos), " + X.contagem.maoFrancesa + " pontas de mão-francesa (" + X.parafusos.maoFrancesa + " parafusos), " +
X.contagem.porcaBarra + " pontas de barra redonda com porca e contraporca, " + X.parafusos.clipTerca + " parafusos de clip, " + X.parafusos.chumbador + " chumbadores (2 porcas cada)";
X.novosParafusos = na;
return X;
}
function G(S, T, U, V, W, X, Y) {
var Z = {}; T.barras.forEach(function (_) { Z[_.id] = _; });
X.contagem.enrijecedor = 0; X.enrijecedores = [];
Y.forEach(function (_) {
var $ = _.barraId ? U(Z[_.barraId]) : null, aa = $ ? V.membro($) : null;
if (!aa || !_.P || !aa.perfil || aa.perfil.forma !== "frio") { X.avisos.push("Enrijecedor do nó " + _.no + ": a coluna (" + (_.barraId || "?") + ") não foi achada no modelo — não desenhado."); return; }
var ba = aa.perfil, ca = f(ba.t, 0.003), da = f(ba.bw, 0.1), ea = f(ba.bf, 0.05), fa = f(_.t, 0.0063), ga = l(j(p(_.P), aa.Pref), aa.X);
[-1, 1].forEach(function (ha) {
var ia = Math.max(fa / 2, Math.min(aa.L + f(aa.xOff, 0) - fa / 2, ga + ha * f(_.Lg, 0.1) / 2));
var ja = i(i(i(aa.Pref, k(aa.X, ia + fa / 2)), k(aa.A, -ea / 2 + ca)), k(aa.B, -da / 2 + ca));
var ka = V.chapa({ origem: ja, ex: aa.A, ey: aa.B, t: fa, ret: { L: ea - ca, B: da - 2 * ca }, papel: "Enrijecedor da alma do U", aco: "ASTM A36", lig: "enr:" + _.no, soldadaEm: $.id,
nome: "Enrijecedor " + q(fa * 1000) + " mm — nó " + _.no,
solda: { tipo: "filete", perna: f(_.soldaAlma && _.soldaAlma.dw, 3), lados: "ambos", comprimento: Math.round((2 * f(_.soldaAlma && _.soldaAlma.Lw, (da - 2 * ca) * 1000) + 4 * f(_.soldaAbas && _.soldaAbas.Lw, (ea - ca) * 1000))) / 1000, campo: false } });
if (ka.erro) { X.avisos.push("Enrijecedor do nó " + _.no + ": " + ka.erro); return; }
ka.metal.enrijecedor = { no: _.no, soldaAlma: _.soldaAlma || null, soldaAbas: _.soldaAbas || null };
W(ka, $, "lig:enrijecedor");
X.contagem.enrijecedor++;
});
X.enrijecedores.push({ no: _.no, t: fa, n: 2 });
});
if (X.contagem.enrijecedor) X.soldas.push({ ligacao: "Enrijecedores da alma do U (par por nó com chapa)", marca: "EN", cordao: "filete nos 2 lados na alma (bw − 2t) e nas 2 abas (bf − t)", comprimento: null, fonte: "js/metalligdim.js — dimensionado no cálculo (NBR 8800:2008 6.2.5)" });
}
function H(S, T, U, V, W, X, Y, Z) {
var _ = {}; T.barras.forEach(function (aa) { _[aa.id] = aa; });
Y.contagem.gussetTuboU = 0; Y.parafusos.tuboU = 0;
var $ = {};
Z.forEach(function (aa) {
var ba = aa.barraId ? U(_[aa.barraId]) : null, ca = ba ? V.membro(ba) : null;
if (!ca || !aa.P || !ca.perfil || ca.perfil.forma !== "frio") { Y.avisos.push("Chapa do tubo no nó " + aa.no + ": a coluna (" + (aa.barraId || "?") + ") não foi achada no modelo — não desenhada."); return; }
var da = ca.perfil, ea = f(da.bf, 0.05), fa = f(da.t, 0.003), ga = f(aa.t, 0.008), ha = p(aa.P), ia = o(p(aa.dir)), ja = j(ha, ca.Pref), ka = l(ja, ca.X), la = l(ja, ca.A), ma = l(ja, ca.B);
if (l(ia, ca.A) < 0.05) { Y.avisos.push("Chapa do tubo no nó " + aa.no + ": o tubo não chega pelo lado das abas do " + aa.U + " (alma virada para o tubo) — não desenhada (conferir o detalhe)."); return; }
var na = -ea / 2 + fa, oa = ca.X, pa = ca.A, qa = o(m(oa, pa)), ra = aa.barraId + "|" + aa.no + "|" + Math.round(ma * 1000);
if (!$[ra]) {
var sa = f(aa.Lg, 0.1), ta = f(aa.hg, 0.1), ua = Math.max(0, Math.min(ca.L + f(ca.xOff, 0) - sa, ka - sa / 2));
var va = i(i(i(i(ca.Pref, k(ca.X, ua)), k(ca.A, na)), k(ca.B, ma)), k(qa, -ga / 2));
var wa = V.chapa({ origem: va, ex: oa, ey: pa, t: ga, ret: { L: sa, B: ta }, papel: "Chapa de ligação do tubo na alma do U", aco: "ASTM A36", lig: "tuboU:" + aa.no, soldadaEm: ba.id,
nome: "Chapa " + q(ga * 1000) + " mm do tubo — nó " + aa.no, solda: { tipo: "filete", perna: f(aa.solda && aa.solda.dw, 3), lados: "ambos", comprimento: Math.round(2 * f(aa.solda && aa.solda.Lw, sa * 1000)) / 1000, campo: false } });
if (wa.erro) { Y.avisos.push("Chapa do tubo no nó " + aa.no + ": " + wa.erro); return; }
wa.metal.tuboU = { no: aa.no, tubo: aa.tubo };
X(wa, ba, "lig:tuboU"); Y.contagem.gussetTuboU++;
$[ra] = true;
}
var xa = aa.parafusos || {}, ya = W.parafuso(xa.id || "M12"); if (!ya) return;
var za = i(ha, k(ia, (na - la) / Math.max(0.2, l(ia, ca.A)))), Aa = 0.05;
var Ba = aa.tuboBarraId ? U(_[aa.tuboBarraId]) : null; if (Ba && Ba.metal && Ba.metal.perfil) Aa = f(Ba.metal.perfil.b, f(Ba.metal.perfil.d, 0.05));
for (var Ca = 0; Ca < f(xa.n, 2); Ca++) {
var Da = (I + f(xa.borda, 20) + Ca * f(xa.passo, 40)) / 1000, Ea = i(za, k(ia, Da));
var Fa = E({ origem: i(Ea, k(qa, -Aa / 2)), eixo: qa, aperto: Aa }, ya, xa.classe || "8.8", "tuboU:" + aa.no, { itens: [{ papel: "tubo (2 paredes) + chapa no rasgo" }] });
if (Fa.erro) { Y.avisos.push("Parafuso do tubo no nó " + aa.no + ": " + Fa.erro); continue; }
X(Fa, Ba || ba, "lig:tuboU"); Y.parafusos.tuboU++;
}
});
if (Y.contagem.gussetTuboU) Y.soldas.push({ ligacao: "Chapa de ligação do tubo na alma do U (tubo de parede fina, parafusos passantes)", marca: "TU", cordao: "filete nos 2 lados da chapa ao longo da alma", comprimento: null, fonte: "js/metaltubou.js — dimensionado no cálculo (NBR 8800:2008 6.2.5)" });
}
var I = 20;
function J(S) {
var T = d(), U = null, V = 1e9; T.PARAFUSOS.forEach(function (W) { var X = Math.abs(W.d - S); if (X < V) { V = X; U = W.id; } });
return V < 0.6 ? U : null;
}
function K(S, T) {
var U = y(S); if (!U) return false;
var V = l(j(T, U.P0), U.X); if (V < -0.2 || V > U.L + 0.2) return false;
return n(j(T, i(U.P0, k(U.X, Math.max(0, Math.min(U.L, V)))))) < 0.3;
}
function L(S, T, U, V, W, X, Y, Z) {
var _ = { diagonal: 1, montante: 1 }, $ = { banzoSup: 1, banzoInf: 1 }, aa = {}, ba = [];
var ca = {};
function da(fa) { if (ca[fa.id] !== undefined) return ca[fa.id]; var ga = V(fa), ha = ga && ga.metal && ga.metal.perfil && ga.metal.perfil.forma === "2L" ? y(ga) : null; ca[fa.id] = ha; return ha; }
T.barras.forEach(function (fa) {
if (!_[fa.grupo] || !da(fa)) return;
[fa.a, fa.b].forEach(function (ga) { if (!aa[ga]) { aa[ga] = []; ba.push(ga); } aa[ga].push(fa); });
});
var ea = T.barras.filter(function (fa) { return $[fa.grupo] && da(fa); });
ba.forEach(function (fa) {
var ga = U[fa]; if (!ga) return;
var ha = aa[fa].map(function (Da) { return { b: Da, G: da(Da), cont: false }; });
ea.forEach(function (Da) {
var Ea = da(Da), Fa = l(j(ga, Ea.P0), Ea.X); if (Fa < -0.01 || Fa > Ea.L + 0.01) return;
if (n(j(ga, i(Ea.P0, k(Ea.X, Fa)))) > 0.01) return;
ha.push({ b: Da, G: Ea, cont: Fa > 0.05 && Fa < Ea.L - 0.05, s: Fa });
});
if (ha.length < 2) return;
var ia = ha[0].G.A, ja = ha.filter(function (Da) { return $[Da.b.grupo]; })[0] || ha[0], ka = ja.G.perfil ? f(ja.G.perfil.b, 0.05) : 0.05;
var la = [];
ha.forEach(function (Da) {
var Ea = Z && Z.porBarra ? Z.porBarra[Da.b.id] : null;
Da.nP = Ea ? Math.max(2, Ea.n) : v; Da.classe = Ea ? Ea.classe : "8.8";
var Fa = Da.G, Ga = A(Fa), Ha = W.parafuso(Ea ? Ea.id : B(Ga.b)), Ia = W.partida(Ha.d, "laminada"), Ja = Ia.passo / 1000, Ka = W.bordaMin(Ha.d, "serra").e / 1000;
var La = C(Ga.b, Ga.t, Ha); if (La.aviso) Y.avisos.push("Nó " + fa + ": " + La.aviso);
var Ma = Ga.heel + Ga.sg * La.g, Na = [];
var Oa = l(j(ga, Fa.P0), Fa.X);
if (Da.cont) { for (var Pa = 0; Pa < v; Pa++) Na.push(Oa + (Pa - (v - 1) / 2) * Ja); }
else {
var Qa = Oa < Fa.L / 2 ? 1 : -1, Ra = Math.max(0.4, n(m(Fa.X, ja.G.X))), Sa = Da.b === ja.b ? Ka : (ka / 2 + t + Ka) / Ra;
for (var Ta = 0; Ta < Da.nP; Ta++) Na.push(Oa + Qa * (Sa + Ta * Ja));
}
Da.pts = Na.map(function (Ua) { return { x: Ua, Pc: z(Fa, Ua, 0, Ma) }; });
Da.P2 = Ha; Da.L2 = Ga; Da.passo = Ja;
});
for (var ma = 0; ma < 4; ma++) {
var na = false;
ha.forEach(function (Da, Ea) {
if (Da.cont) return;
var Fa = ha.some(function (Ja, Ka) { return Ka !== Ea && Ja.pts.some(function (La) { return Da.pts.some(function (Ma) { return n(j(La.Pc, Ma.Pc)) < 3 * Math.max(Da.P2.d, Ja.P2.d) / 1000; }); }); });
if (!Fa) return;
var Ga = Da.G, Ha = Da.pts.length > 1 ? (Da.pts[1].x > Da.pts[0].x ? 1 : -1) : 1, Ia = Da.L2.heel + Da.L2.sg * C(Da.L2.b, Da.L2.t, Da.P2).g;
Da.pts = Da.pts.map(function (Ja) { var Ka = Ja.x + Ha * Da.passo / 2; return { x: Ka, Pc: z(Ga, Ka, 0, Ia) }; }); na = true;
});
if (!na) break;
}
ha.forEach(function (Da) { Da.pts = Da.pts.filter(function (Ea) { return Ea.x > 0.005 && Ea.x < Da.G.L - 0.005; }); });
if (!ha.some(function (Da) { return Da.pts.length; })) return;
var oa = ha[0].L2.e, pa = o(j(ja.G.X, k(ia, l(ja.G.X, ia)))), qa = o(m(ia, pa)), ra = i(ga, k(ia, l(j(ha[0].G.P0, ga), ia)));
var sa = [], ta = [];
ha.forEach(function (Da) { Da.pts.forEach(function (Ea) { var Fa = j(Ea.Pc, ra); sa.push([l(Fa, pa), l(Fa, qa), Da.P2]); }); });
var ua = 0; sa.forEach(function (Da) { var Ea = W.bordaMin(Da[2].d, "serra").e / 1000; if (Ea > ua) ua = Ea; });
var va = []; sa.forEach(function (Da) { for (var Ea = 0; Ea < 8; Ea++) { var Fa = Math.PI / 8 + Ea * Math.PI / 4, Ga = ua / Math.cos(Math.PI / 8); va.push([Da[0] + Ga * Math.cos(Fa), Da[1] + Ga * Math.sin(Fa)]); } });
var wa = N(va), xa = Math.min.apply(null, wa.map(function (Da) { return Da[0]; })), ya = Math.min.apply(null, wa.map(function (Da) { return Da[1]; }));
wa = wa.map(function (Da) { return [Da[0] - xa, Da[1] - ya]; });
sa.forEach(function (Da) { ta.push({ u: Da[0] - xa, v: Da[1] - ya, db: Da[2].d, tipo: "padrao" }); });
var za = i(i(i(ra, k(pa, xa)), k(qa, ya)), k(ia, -oa / 2));
var Aa = c().chapa({ origem: za, ex: pa, ey: qa, t: oa, contorno: wa, papel: "Chapa de nó", aco: "ASTM A36", furos: ta });
if (Aa.erro) { Y.avisos.push("Nó " + fa + ": " + Aa.erro); return; }
var Ba = V(ja.b), Ca = "no:" + fa;
Aa.metal.ligMont = Ca; X(Aa, Ba, "lig:noTrelica");
ha.forEach(function (Da) {
var Ea = { itens: [{ peca: "aba da 2L", t: Da.L2.t }, { peca: "chapa de nó", t: oa }, { peca: "aba da 2L", t: Da.L2.t }], total: 2 * Da.L2.t + oa };
Da.pts.forEach(function (Fa) {
var Ga = E({ origem: i(Fa.Pc, k(ia, -(oa / 2 + Da.L2.t))), eixo: ia, aperto: Ea.total }, Da.P2, Da.classe || "8.8", Ca, Ea);
if (Ga.erro) { Y.avisos.push("Nó " + fa + ": " + Ga.erro); return; }
X(Ga, V(Da.b), "lig:noTrelica"); Y.parafusos.noTrelica++;
});
});
Y.contagem.noTrelica++;
});
if (Y.contagem.noTrelica && !Z) Y.pendencias.push("Nós da treliça parafusados: " + v + " parafusos por barra e a chapa de nó da folga da 2L — " + r + " (o cálculo do nó com chapa, js/metalchapano.js, verifica a solda; a ligação parafusada do nó tem de ser dimensionada).");
}
function M(S, T, U, V, W) {
var X = c(), Y = X.membro(S); if (!Y || !Y.perfil || Y.perfil.forma !== "L") return;
var Z = X.faces(Y.perfil), _ = Z.filter(function (ka) { return ka.n === "a"; })[0]; if (!_) return;
var $ = W ? Math.max(2, W.n) : v, aa = T.parafuso(W ? W.id : "M12"), ba = T.partida(aa.d, "laminada"), ca = ba.passo / 1000, da = T.bordaMin(aa.d, "serra").e / 1000;
var ea = _.t, fa = _.larg, ga = C(fa, ea, aa), ha = _.y0 + ga.g;
var ia = _.meio - ea / 2, ja = u;
[0, 1].forEach(function (ka) {
var la = [], ma = 0.06 + da;
for (var na = 0; na < $; na++) la.push(ka ? Y.xOff + Y.L - ma - na * ca : Y.xOff + ma + na * ca);
var oa = Math.min.apply(null, la) - da, pa = Math.max.apply(null, la) + da;
if (ka) pa = Y.xOff + Y.L; else oa = Y.xOff;
var qa = !!(W && W.terca) && ((ka === 1) === (Y.X[1] >= 0)), ra = [], sa = qa ? T.parafuso(W.terca.id || "M12") : null;
if (qa) {
var ta = T.partida(sa.d, "laminada").passo / 1000, ua = T.bordaMin(sa.d, "serra").e / 1000, va = Math.max(2, f(W.terca.n, 2));
var wa = ka ? Y.xOff + Y.L + ua : Y.xOff - ua;
for (var xa = 0; xa < va; xa++) ra.push(ka ? wa + xa * ta : wa - xa * ta);
if (ka) pa = Math.max.apply(null, ra) + ua; else oa = Math.min.apply(null, ra) - ua;
}
var ya = X.membroPonto(Y, oa, ia - ja, _.y0);
var za = X.chapa({ origem: ya, ex: Y.X, ey: Y.B, t: ja, ret: { L: pa - oa, B: fa }, papel: "Chapa da mão-francesa", aco: "ASTM A36",
furos: la.map(function (Ea) { return { u: Ea - oa, v: ha - _.y0, db: aa.d, tipo: "padrao" }; }) });
if (za.erro) { V.avisos.push("Mão-francesa: " + za.erro); return; }
var Aa = m(Y.X, Y.B); if (l(Aa, Y.A) < 0) { za = X.chapa({ origem: X.membroPonto(Y, oa, ia, _.y0), ex: Y.X, ey: Y.B, t: ja, ret: { L: pa - oa, B: fa }, papel: "Chapa da mão-francesa", aco: "ASTM A36", furos: la.map(function (Ea) { return { u: Ea - oa, v: ha - _.y0, db: aa.d, tipo: "padrao" }; }) }); }
var Ba = "mf:" + S.id + ":" + ka; za.metal.ligMont = Ba;
if (qa) { za.metal.papel = "Chapa da mão-francesa (parafusada na terça)"; za.metal.furos = (za.metal.furos || []).concat(ra.map(function (Ea) { return { u: g(Ea - oa), v: g(fa / 2), db: sa.d, d: T.furo(sa.d, "padrao").d, l: T.furo(sa.d, "padrao").d, tipo: "padrao" }; })); }
else za.metal.solda = { tipo: "filete", perna: T.soldaMin(ja * 1000).perna, lados: "ambos", comprimento: Math.round(fa * 1000) / 1000, campo: false };
U(za, S, "lig:maoFrancesa");
var Ca = { itens: [{ peca: "chapa da mão-francesa", t: ja }, { peca: "aba da cantoneira", t: ea }], total: ja + ea };
la.forEach(function (Ea) {
var Fa = E({ origem: X.membroPonto(Y, Ea, ia - ja, ha), eixo: Y.A, aperto: Ca.total }, aa, W ? W.classe : "8.8", Ba, Ca);
if (Fa.erro) { V.avisos.push("Mão-francesa: " + Fa.erro); return; }
U(Fa, S, "lig:maoFrancesa"); V.parafusos.maoFrancesa++;
});
if (qa) {
var Da = { itens: [{ peca: "chapa da mão-francesa", t: ja }, { peca: "alma da terça", t: f(W.terca.t, 2.66) / 1000 }], total: ja + f(W.terca.t, 2.66) / 1000 };
ra.forEach(function (Ea) {
var Fa = E({ origem: X.membroPonto(Y, Ea, ia - ja, _.y0 + fa / 2), eixo: Y.A, aperto: Da.total }, sa, W.terca.classe || "8.8", Ba + ":terca", Da);
if (Fa.erro) { V.avisos.push("Mão-francesa (terça): " + Fa.erro); return; }
U(Fa, S, "lig:maoFrancesa"); V.parafusos.maoFrancesa++; V.parafusos.mfTerca = (V.parafusos.mfTerca || 0) + 1;
});
}
V.contagem.maoFrancesa++;
});
}
function N(S) {
var T = S.slice().sort(function (Z, _) { return Z[0] - _[0] || Z[1] - _[1]; }), U = function (Z, _, $) { return (_[0] - Z[0]) * ($[1] - Z[1]) - (_[1] - Z[1]) * ($[0] - Z[0]); };
var V = [], W = [];
T.forEach(function (Z) { while (V.length >= 2 && U(V[V.length - 2], V[V.length - 1], Z) <= 0) V.pop(); V.push(Z); });
for (var X = T.length - 1; X >= 0; X--) { var Y = T[X]; while (W.length >= 2 && U(W[W.length - 2], W[W.length - 1], Y) <= 0) W.pop(); W.push(Y); }
V.pop(); W.pop(); return V.concat(W);
}
function O(S) {
var T = S && S.metal, U = d(); if (!T || T.kind !== "parafuso" || !U) return { ok: false };
var V = U.parafuso(T.id); if (!V) return { ok: false };
if (T.soPorca) return { ok: true, soPorca: T.soPorca, Lmm: 0, Lmin: 0 };
var W = f(T.aperto, 0) * 1000, X = W + f(T.arrPorca, 0) * V.arr.h + f(T.arrCabeca, 0) * V.arr.h + V.m + (T.porcaNivel ? V.m : 0) + (T.chumbador ? f(T.chumbador.ancoragem, 0) * 1000 : 0);
return { ok: f(T.Lmm, 0) >= X - 1e-6, Lmm: f(T.Lmm, 0), Lmin: Math.round(X * 10) / 10, pega: W, regra: s };
}
var P = { detalhe: 6, simples: 25 };
function Q(S) { return S <= P.detalhe ? "detalhe" : S <= P.simples ? "simples" : "oculto"; }
var R = { completar: F, ligacaoDe: w, conferirParafuso: O, lod: Q, LOD: P, REGRA_L: s, PARTIDA: r, _i: { barraGeo: y, geo2L: A, casca: N, gage: C } };
a.MetalParafusos = R;
if (typeof module !== "undefined" && module.exports) module.exports = R;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
