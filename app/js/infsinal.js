/*RA:a6efa89127e2c43cf104588548d04098:fc845523b76d52adce92536e10fe40d7*/
(function (a) {
"use strict";
function b(R, S) { if (a[R]) return a[R]; if (typeof require === "function") { try { return require(S); } catch (T) {} } return null; }
function c() { return b("InfEixo", "./infeixo.js"); }
function d() { return b("InfSinalDados", "./infsinaldados.js"); }
function e() { return b("InfEixoPerfil", "./infeixoperfil.js"); }
function f(R) { return Array.isArray(R) ? R : []; }
function g(R) { return R == null ? "" : String(R); }
function h(R) { return typeof R === "number" && isFinite(R); }
function i(R, S) { if (R == null || R === "") return S; var T = Number(String(R).replace(",", ".")); return isFinite(T) ? T : S; }
function j(R) { return Math.round(R * 100) / 100; }
function k(R) { return Math.round(R * 1000) / 1000; }
function l(R) { return Math.round(R * 1e4) / 1e4; }
var m = 256 * 1024;
var n = ["infSinalizacao", "infSinalizacaoApagar"];
function o(R) { return !!R && typeof R.op === "string" && n.indexOf(R.op) >= 0; }
var p = ["LFO-1", "LFO-2", "LFO-3", "nenhum"];
function q(R, S) { return f(R).slice(0, S || 500).filter(function (T) { return T && typeof T === "object"; }); }
function r(R) {
R = R || {}; if (R.id == null || R.eixoId == null || R.eixoId === "") return null;
var S = { op: "infSinalizacao", id: String(R.id), eixoId: String(R.eixoId), via: R.via === "estrada" || R.via === "rodovia" ? R.via : "urbana", criterioPlaca: R.criterioPlaca === "recomendada" ? "recomendada" : "minima", sentido: R.sentido === "unico" ? "unico" : "duplo" };
if (g(R.nome)) S.nome = g(R.nome).slice(0, 80);
var T = i(R.v, NaN); if (h(T) && T > 0 && T <= 130) S.v = T;
["s0", "s1"].forEach(function (X) { var Y = i(R[X], NaN); if (h(Y)) S[X] = l(Y); });
S.trechos = q(R.trechos).map(function (X) {
var Y = { s0: l(i(X.s0, 0)), s1: l(i(X.s1, 0)), eixo: p.indexOf(X.eixo) >= 0 ? X.eixo : "nenhum" };
["t", "e", "l", "d"].forEach(function (Z) { var _ = i(X[Z], NaN); if (h(_) && _ > 0) Y[Z] = l(_); }); return Y;
}).filter(function (X) { return X.s1 > X.s0; });
var U = R.bordo || {}; S.bordo = { ativo: !!U.ativo }; if (h(i(U.dist, NaN))) S.bordo.dist = l(i(U.dist, 0));
["ftp", "lre"].forEach(function (X) { var Y = R[X]; if (Y && typeof Y === "object") { var Z = {}; ["l", "d", "ext"].forEach(function (_) { var $ = i(Y[_], NaN); if (h($) && $ > 0) Z[_] = l($); }); S[X] = Z; } });
S.intersecoes = q(R.intersecoes).map(function (X, Y) {
return { id: g(X.id) || ("x" + (Y + 1)), s: l(i(X.s, 0)), hw2: l(Math.max(0, i(X.hw2, 3.5))), papel: X.papel === "secundaria" || X.papel === "principal" ? X.papel : "", apr: X.apr === "I" || X.apr === "S" || X.apr === "IS" ? X.apr : "IS", ftp: !!X.ftp, lre: !!X.lre, pare: !!X.pare, placa: !!X.placa };
});
S.setas = q(R.setas).map(function (X, Y) { return { id: g(X.id) || ("sa" + (Y + 1)), s: l(i(X.s, 0)), off: l(i(X.off, 0)), sent: i(X.sent, 1) < 0 ? -1 : 1, a: i(X.a, 5) >= 7 ? 7.5 : 5 }; });
if (h(i(R.pareAreaM2, NaN)) && i(R.pareAreaM2, 0) > 0) S.pareAreaM2 = l(i(R.pareAreaM2, 0));
S.placas = q(R.placas).filter(function (X) { return d() && d().PLACAS[X.cod]; }).map(function (X, Y) { var Z = { id: g(X.id) || ("pl" + (Y + 1)), cod: X.cod, s: l(i(X.s, 0)), lado: X.lado === "E" ? "E" : "D" }; if (h(i(X.valor, NaN))) Z.valor = i(X.valor, 0); return Z; });
var V = R.tachas || {}; S.tachas = { eixo: !!V.eixo, bordo: !!V.bordo, situacao: V.situacao === "especial" ? "especial" : "normal" };
S.lombadas = q(R.lombadas).map(function (X, Y) { return { id: g(X.id) || ("lo" + (Y + 1)), s: l(i(X.s, 0)), tipo: X.tipo === "B" ? "B" : "A" }; });
S.faixasElevadas = q(R.faixasElevadas).map(function (X, Y) { var Z = { id: g(X.id) || ("fe" + (Y + 1)), s: l(i(X.s, 0)) }; ["L1", "rampa", "H"].forEach(function (_) { var $ = i(X[_], NaN); if (h($) && $ > 0) Z[_] = l($); }); return Z; });
var W = R.pintLombada || {}; S.pintLombada = {}; ["l", "e"].forEach(function (X) { var Y = i(W[X], NaN); if (h(Y) && Y > 0) S.pintLombada[X] = l(Y); });
return S;
}
function s(R) { return { op: "infSinalizacaoApagar", id: "ap" + String(R) + "-" + Date.now().toString(36), alvo: String(R) }; }
function t(R) {
if (!o(R)) return undefined;
var S; try { S = JSON.stringify(R).length; } catch (U) { return false; }
if (S > m || R.id == null) return false;
if (R.op === "infSinalizacaoApagar") return R.alvo != null;
if (R.eixoId == null || R.eixoId === "") return false;
if (R.v != null && !(h(R.v) && R.v > 0 && R.v <= 130)) return false;
if (["urbana", "estrada", "rodovia"].indexOf(R.via) < 0) return false;
var T = true;
["trechos", "intersecoes", "setas", "placas", "lombadas", "faixasElevadas"].forEach(function (U) { if (R[U] != null && !Array.isArray(R[U])) T = false; });
if (!T) return false;
if (f(R.trechos).some(function (U) { return !U || !(h(U.s0) && h(U.s1) && U.s1 > U.s0) || p.indexOf(U.eixo) < 0; })) return false;
if (f(R.placas).some(function (U) { var V = d(); return !U || !V || !V.PLACAS[U.cod] || !h(U.s); })) return false;
if (f(R.intersecoes).concat(f(R.setas), f(R.lombadas), f(R.faixasElevadas)).some(function (U) { return !U || !h(U.s); })) return false;
if (R.nome != null && (typeof R.nome !== "string" || R.nome.length > 80)) return false;
return true;
}
function u(R) {
var S = {}, T = [];
f(R).forEach(function (V) {
if (!V || typeof V.op !== "string") return;
if (V.op === "infSinalizacao" && V.id != null) { if (!S[V.id]) T.push(String(V.id)); S[V.id] = V; }
else if (V.op === "infSinalizacaoApagar" && V.alvo != null) { delete S[V.alvo]; T = T.filter(function (W) { return W !== String(V.alvo); }); }
});
var U = {}; return T.filter(function (V) { if (U[V] || !S[V]) return false; U[V] = 1; return true; }).map(function (V) { return S[V]; });
}
function v(R, S) { var T = {}, U; for (U in R) T[U] = R[U]; for (U in S) T[U] = S[U]; return r(T); }
function w(R, S) { var T = null; f(R).forEach(function (U) { if (!U || typeof U.op !== "string") return; if (U.op === "infEixo" && String(U.id) === String(S)) T = U; else if (U.op === "infEixoApagar" && String(U.alvo) === String(S)) T = null; }); return T; }
function x(R, S) { var T = c(), U = w(R, S); if (!U || !T) return null; var V = T.calcular(U); return V && V.ok ? V : null; }
function y(R, S) {
var T = e(), U = null; f(R).forEach(function (W) { if (W && W.op === "infGreide" && String(W.eixoId) === String(S)) U = W; }); if (!U || !T) return null;
var V = T.greide(U); return V && V.ok ? function (W) { return T.cota(V, W); } : null;
}
function z(R) { var S = (R && R.secao) || {}; return { E: i(S.larguraE, 3.5), D: i(S.larguraD, 3.5) }; }
function A(R) {
var S = {}, T = [];
f(R).forEach(function (U) { if (!U || typeof U.op !== "string") return; if (U.op === "infEixo") { if (!S[U.id]) T.push(String(U.id)); S[U.id] = U; } else if (U.op === "infEixoApagar") { delete S[U.alvo]; T = T.filter(function (V) { return V !== String(U.alvo); }); } });
return T.filter(function (U, V) { return S[U] && T.indexOf(U) === V; }).map(function (U) { return S[U]; });
}
function B(R, S, T, U) {
var V = [S[0] - R[0], S[1] - R[1]], W = [U[0] - T[0], U[1] - T[1]], X = V[0] * W[1] - V[1] * W[0]; if (Math.abs(X) < 1e-12) return null;
var Y = ((T[0] - R[0]) * W[1] - (T[1] - R[1]) * W[0]) / X, Z = ((T[0] - R[0]) * V[1] - (T[1] - R[1]) * V[0]) / X;
var _ = 1e-9; return Y >= -_ && Y <= 1 + _ && Z >= -_ && Z <= 1 + _ ? { x: R[0] + Y * V[0], z: R[1] + Y * V[1] } : null;
}
function C(R, S) {
var T = c(), U = x(R, S), V = [];
if (!T || !U) return V;
var W = T.polilinha(U, 1), X = {}, Y = [];
f(R).forEach(function (Z) { if (Z && Z.op === "infCorredor") X[Z.id] = Z; else if (Z && Z.op === "infIntersecao") Y.push(Z); });
A(R).forEach(function (Z) {
if (String(Z.id) === String(S)) return;
var _ = T.calcular(Z); if (!_ || !_.ok) return; var $ = T.polilinha(_, 1), aa = null, ba, ca;
for (ba = 0; ba + 1 < W.length && !aa; ba++) for (ca = 0; ca + 1 < $.length && !aa; ca++) { var da = B([W[ba].x, W[ba].z], [W[ba + 1].x, W[ba + 1].z], [$[ca].x, $[ca].z], [$[ca + 1].x, $[ca + 1].z]); if (da) aa = da; }
if (!aa) [$[0], $[$.length - 1]].forEach(function (la) { var ma = T.estacaDe(U, la.x, la.z); if (!aa && ma && ma.dist < 1.0) aa = { x: ma.x, z: ma.z }; });
if (!aa) return;
var ea = T.estacaDe(U, aa.x, aa.z), fa = "", ga = z(Z);
Y.forEach(function (la) {
var ma = X[la.corredorA], na = X[la.corredorB];
if (ma && na) { if (String(ma.eixoId) === String(S) && String(na.eixoId) === String(Z.id)) fa = "principal"; else if (String(na.eixoId) === String(S) && String(ma.eixoId) === String(Z.id)) fa = "secundaria"; }
});
var ha = Math.max(ga.E, ga.D) + 8, ia = ea.s - U.def.estacaInicial > ha, ja = U.sFim - ea.s > ha, ka = ia && ja ? "IS" : (ia ? "I" : (ja ? "S" : "IS"));
V.push({ id: "x" + String(Z.id), eixo2Id: String(Z.id), eixo2Nome: g(Z.nome), s: k(ea.s), x: aa.x, z: aa.z, hw2: Math.max(ga.E, ga.D), papel: fa, apr: ka, ftp: fa === "secundaria", lre: fa === "secundaria", pare: fa === "secundaria", placa: fa === "secundaria" });
});
V.sort(function (Z, _) { return Z.s - _.s; });
return V;
}
function D(R, S, T, U, V, W) { var X = R.coordenada(S, T, V - W / 2), Y = R.coordenada(S, T, V + W / 2), Z = R.coordenada(S, U, V + W / 2), _ = R.coordenada(S, U, V - W / 2); return [[X.x, X.z], [Y.x, Y.z], [Z.x, Z.z], [_.x, _.z]]; }
function E(R, S, T, U, V, W, X) {
var Y = Math.max(1, Math.ceil((U - T) / X)), Z, _ = [], $ = [];
for (Z = 0; Z <= Y; Z++) { var aa = T + (U - T) * Z / Y, ba = R.coordenada(S, aa, V - W / 2), ca = R.coordenada(S, aa, V + W / 2); _.push([ba.x, ba.z]); $.push([ca.x, ca.z]); }
return _.concat($.reverse());
}
function F(R, S, T, U, V) {
var W = Math.max(1, Math.ceil(U - T)), X = 0, Y, Z = R.coordenada(S, T, V), _;
for (Y = 1; Y <= W; Y++) { _ = R.coordenada(S, T + (U - T) * Y / W, V); X += Math.sqrt((_.x - Z.x) * (_.x - Z.x) + (_.z - Z.z) * (_.z - Z.z)); Z = _; }
return X;
}
function G(R, S, T, U, V, W) {
var X = d(), Y = W >= 7 ? X.SETAS["7,50"] : X.SETAS["5,00"], Z = R.coordenada(S, T, U), _ = R.dirDe(Z.az), $ = R.dirDireita(Z.az), aa = V < 0 ? -1 : 1;
var ba = [Z.x - aa * _[0] * Y.a / 2, Z.z - aa * _[1] * Y.a / 2];
function ca(da, ea) { return [ba[0] + aa * _[0] * da + $[0] * ea, ba[1] + aa * _[1] * da + $[1] * ea]; }
return { haste: [ca(0, -Y.e / 2), ca(0, Y.e / 2), ca(Y.d, Y.e / 2), ca(Y.d, -Y.e / 2)], cabeca: [ca(Y.d, -Y.b / 2), ca(Y.d, Y.b / 2), ca(Y.a, 0)], dim: Y };
}
function H(R, S) {
var T = c(), U = d(), V = { tipo: "sinalizacao", id: String(R.id), nome: g(R.nome) || "Sinalização", op: R, ok: false, avisos: [], pendencias: [], elementos: [], textos: [] }, W = x(S, R.eixoId), X = V.pendencias, Y = V.avisos;
if (!W || !T || !U) { X.push("pendente: eixo " + g(R.eixoId) + " não existe ou não calcula (INF-3)."); return V; }
V.A = W; var Z = w(S, R.eixoId), _ = z(Z), $ = h(R.s0) ? R.s0 : W.def.estacaInicial, aa = h(R.s1) ? R.s1 : W.sFim, ba = R.v;
V.semiPista = _;
if (!h(ba)) X.push("pendente: velocidade regulamentada da via (km/h): a largura das linhas, as cadências e o espaçamento das tachas dependem dela (MBST Vol. IV e VI).");
var ca = V.elementos, da = {}, ea = _.E + _.D;
function fa(Ha, Ia, Ja, Ka, La, Ma, Na) { var Oa = da[Ha] || (da[Ha] = { tipo: Ha, cor: Ia, un: Ja, qtd: 0, m2: 0, fonte: Ma, notas: [] }); Oa.qtd += Ka; Oa.m2 += La; if (Na) Oa.notas.push(Na); }
var ga = [];
f(R.intersecoes).forEach(function (Ha) {
if (!h(Ha.s)) return;
var Ia = h(Ha.hw2) ? Ha.hw2 : 0, Ja = h((R.ftp || {}).ext) ? R.ftp.ext : U.FTP1.extRec;
ga.push([Ha.s - Ia, Ha.s + Ia]);
if (Ha.ftp) (Ha.apr === "I" ? ["I"] : (Ha.apr === "S" ? ["S"] : ["I", "S"])).forEach(function (Ka) {
var La = Ka === "I" ? 1 : -1, Ma = Ha.s - La * (Ia + U.FTP1.recuoTransv), Na = Ma - La * Ja;
ga.push([Math.min(Na, Ma), Math.max(Na, Ma)]);
});
});
f(R.lombadas).forEach(function (Ha) { var Ia = U.ONDULACAO[Ha.tipo]; if (Ia && h(Ha.s)) ga.push([Ha.s - Ia.C / 2, Ha.s + Ia.C / 2]); });
f(R.faixasElevadas).forEach(function (Ha) { if (h(Ha.s) && h(Ha.L1)) ga.push([Ha.s - Ha.L1 / 2, Ha.s + Ha.L1 / 2]); });
function ha(Ha, Ia) {
var Ja = [[Ha, Ia]];
ga.forEach(function (Ka) {
var La = [];
Ja.forEach(function (Ma) {
if (Ka[1] <= Ma[0] || Ka[0] >= Ma[1]) La.push(Ma);
else { if (Ka[0] > Ma[0]) La.push([Ma[0], Ka[0]]); if (Ka[1] < Ma[1]) La.push([Ka[1], Ma[1]]); }
});
Ja = La;
});
return Ja.filter(function (Ka) { return Ka[1] - Ka[0] > 1e-9; });
}
if (ga.length) Y.push("Marca de eixo e linha de bordo interrompidas na boca das vias transversais e sobre as FTP, para a tinta não contar em dobro (premissa: a boca é a largura da via transversal; em T a linha de bordo também é interrompida nos dois lados da boca).");
f(R.trechos).forEach(function (Ha, Ia) {
var Ja = Math.max($, Ha.s0), Ka = Math.min(aa, Ha.s1); if (Ka <= Ja || Ha.eixo === "nenhum") return;
if (!h(ba)) return;
if (R.sentido === "unico") Y.push("Trecho " + (Ia + 1) + ": a marca de eixo " + Ha.eixo + " é AMARELA e separa movimentos de sentidos OPOSTOS; a via está como sentido único (nela a divisão de faixas de mesmo sentido é branca) — confirme o sentido ou troque a marca — " + U.FONTE.sentidoUnico + ".");
var La = U.larguraLinha(ba), Ma = Ka - Ja;
if (Ha.eixo === "LFO-1") {
var Na = h(Ha.l) ? Ha.l : La;
if (Na < La - 1e-9 || Na > 0.15 + 1e-9) Y.push("Trecho " + (Ia + 1) + " (LFO-1): largura " + k(Na) + " m fora do que o manual admite (" + j(La) + " m; até 0,15 m com estudo de engenharia) — " + U.FONTE.lfo1 + ".");
var Oa = 0; ha(Ja, Ka).forEach(function (fb) { ca.push({ tipo: "LFO-1", cor: "#f2c200", pts: E(T, W, fb[0], fb[1], 0, Na, 2), s0: fb[0], s1: fb[1] }); Oa += F(T, W, fb[0], fb[1], 0); }); fa("LFO-1", "amarela", "m", Oa, Oa * Na, U.FONTE.lfo1);
if (ea >= 7) Y.push("Trecho " + (Ia + 1) + ": a LFO-1 vale para pista com menos de 7,00 m e/ou baixo volume; esta pista tem " + j(ea) + " m — confirme o volume (MBST Vol. IV, p. 12 [PDF 15]).");
} else if (Ha.eixo === "LFO-3") {
var Pa = U.LFO3, Qa = h(Ha.l) ? Ha.l : Pa.lMin, Ra = h(Ha.d) ? Ha.d : Pa.dMin;
if (Qa < Pa.lMin - 1e-9 || Qa > Pa.lMax + 1e-9 || Ra < Pa.dMin - 1e-9 || Ra > Pa.dMax + 1e-9) Y.push("Trecho " + (Ia + 1) + " (LFO-3): l = " + k(Qa) + " m e d = " + k(Ra) + " m fora de 0,10 a 0,15 m — " + U.FONTE.lfo3 + ".");
var Sa = -(Ra / 2 + Qa / 2), Ta = Ra / 2 + Qa / 2, Ua = 0, Va = 0;
ha(Ja, Ka).forEach(function (fb) { Ua += F(T, W, fb[0], fb[1], Sa); Va += F(T, W, fb[0], fb[1], Ta); ca.push({ tipo: "LFO-3", cor: "#f2c200", pts: E(T, W, fb[0], fb[1], Sa, Qa, 2), s0: fb[0], s1: fb[1] }, { tipo: "LFO-3", cor: "#f2c200", pts: E(T, W, fb[0], fb[1], Ta, Qa, 2), s0: fb[0], s1: fb[1] }); });
fa("LFO-3", "amarela", "m", Ua + Va, (Ua + Va) * Qa, U.FONTE.lfo3, "duas linhas de " + k(Qa) + " m, afastadas " + k(Ra) + " m");
if (ea < 7) Y.push("Trecho " + (Ia + 1) + ": a LFO-3 é para pista com 7,00 m ou mais e/ou volume significativo; esta tem " + j(ea) + " m (MBST Vol. IV, p. 15 [PDF 18]).");
} else if (Ha.eixo === "LFO-2") {
var Wa = U.lfo2(ba), Xa = null; Wa.forEach(function (fb) { if (h(Ha.t) && h(Ha.e) && Math.abs(fb.t - Ha.t) < 1e-9 && Math.abs(fb.e - Ha.e) < 1e-9) Xa = fb; });
if (!h(Ha.t) || !h(Ha.e)) { X.push("pendente: trecho " + (Ia + 1) + " (LFO-2): escolha o traço e o espaçamento do quadro do manual (" + Wa.map(function (fb) { return fb.t + "/" + fb.e; }).join(", ") + " m para v = " + ba + " km/h)."); return; }
if (!Xa) Y.push("Trecho " + (Ia + 1) + " (LFO-2): traço " + Ha.t + " m e espaço " + Ha.e + " m NÃO constam no quadro para v = " + ba + " km/h (" + Wa.map(function (fb) { return fb.t + "/" + fb.e; }).join(", ") + ") — " + U.FONTE.lfo2 + ".");
var Ya = Xa ? Xa.l : La, Za = Ha.t + Ha.e, _a = Math.floor(Ma / Za + 1e-9), $a = Ma - _a * Za, ab, bb = 0;
function traco(fb, gb) { ha(fb, gb).forEach(function (hb) { ca.push({ tipo: "LFO-2", cor: "#f2c200", pts: D(T, W, hb[0], hb[1], 0, Ya), s0: hb[0], s1: hb[1] }); bb += hb[1] - hb[0]; }); }
for (ab = 0; ab < _a; ab++) { var cb = Ja + ab * Za; traco(cb, cb + Ha.t); }
if ($a > 1e-9) { var db = Ja + _a * Za, eb = Math.min($a, Ha.t); traco(db, db + eb); }
fa("LFO-2", "amarela", "m", bb, bb * Ya, U.FONTE.lfo2, "traço " + Ha.t + " m, espaço " + Ha.e + " m, cadência " + (Xa ? Xa.cad : "?"));
}
});
if (f(R.trechos).length === 0) X.push("pendente: marca de eixo por trecho (LFO-1, LFO-2, LFO-3 ou nenhuma) — escolha da pessoa.");
if (R.bordo && R.bordo.ativo && h(ba)) {
var ia = U.larguraLinha(ba), ja = h(R.bordo.dist) ? R.bordo.dist : U.LBO.distMin, ka = 0;
if (ja < U.LBO.distMin - 1e-9 || ja > U.LBO.distMax + 1e-9) Y.push("Linha de bordo a " + k(ja) + " m do limite da pista: o manual recomenda de 0,10 a 0,20 m — " + U.FONTE.lbo + ".");
[-1, 1].forEach(function (Ha) {
var Ia = Ha * ((Ha < 0 ? _.E : _.D) - ja - ia / 2); ha($, aa).forEach(function (Ja) { ca.push({ tipo: "LBO", cor: "#ffffff", pts: E(T, W, Ja[0], Ja[1], Ia, ia, 2), s0: Ja[0], s1: Ja[1] }); ka += F(T, W, Ja[0], Ja[1], Ia); });
});
fa("LBO", "branca", "m", ka, ka * ia, U.FONTE.lbo);
}
var la = U.FTP1, ma = R.ftp || {}, na = U.LRE, oa = R.lre || {};
var pa = h(ma.l) ? ma.l : la.lMin, qa = h(ma.d) ? ma.d : la.dMin, ra = h(ma.ext) ? ma.ext : la.extRec, sa = h(oa.l) ? oa.l : na.lMin, ta = 0;
if (pa < la.lMin - 1e-9 || pa > la.lMax + 1e-9 || qa < la.dMin - 1e-9 || qa > la.dMax + 1e-9) Y.push("FTP-1: l = " + k(pa) + " m, d = " + k(qa) + " m fora de l 0,30 a 0,40 e d 0,30 a 0,80 — " + U.FONTE.ftp + ".");
if (ra < la.extMin - 1e-9) Y.push("FTP-1: extensão " + k(ra) + " m abaixo do mínimo de 3,00 m — " + U.FONTE.ftp + ".");
if (sa < na.lMin - 1e-9 || sa > na.lMax + 1e-9) Y.push("LRE: largura " + k(sa) + " m fora de 0,30 a 0,60 m — " + U.FONTE.lre + ".");
V.intersecoes = [];
f(R.intersecoes).forEach(function (Ha) {
var Ia = Ha.apr === "I" ? ["I"] : (Ha.apr === "S" ? ["S"] : ["I", "S"]), Ja = { id: Ha.id, s: Ha.s, aproximacoes: [] };
Ia.forEach(function (Ka) {
var La = Ka === "I" ? 1 : -1;
var Ma = Ha.s - La * (Ha.hw2 + la.recuoTransv), Na = Ma - La * ra;
var Oa = Ha.ftp ? Na - La * na.distFTP : Ha.s - La * (Ha.hw2 + na.distPistaTransv), Pa = Oa - La * sa, Qa = { lado: Ka, ftp: null, lre: null, pare: null };
var Ra = Ha.lre ? Pa : (Ha.ftp ? Na : Ma);
if ((La > 0 && Ra < $ - 1e-9) || (La < 0 && Ra > aa + 1e-9)) { Y.push("Interseção " + Ha.id + ": a aproximação " + Ka + " não cabe no trecho do eixo; marcação dessa aproximação omitida."); return; }
if (Ha.ftp) {
var Sa = Math.max(0, Math.floor((ea + qa) / (pa + qa) + 1e-9)), Ta = -_.E + (ea - (Sa * pa + (Sa - 1) * qa)) / 2 + pa / 2, Ua, Va = Math.min(Na, Ma), Wa = Math.max(Na, Ma);
for (Ua = 0; Ua < Sa; Ua++) ca.push({ tipo: "FTP-1", cor: "#ffffff", pts: D(T, W, Va, Wa, Ta + Ua * (pa + qa), pa), s0: Va, s1: Wa });
fa("FTP-1", "branca", "un", 1, Sa * pa * ra, U.FONTE.ftp, Sa + " listras de " + k(pa) + " × " + k(ra) + " m"); Qa.ftp = { n: Sa, l: pa, d: qa, ext: ra, s0: Va, s1: Wa };
if (Sa === 0) Y.push("Interseção " + Ha.id + ": a pista não comporta nenhuma listra da FTP-1.");
}
if (Ha.lre) {
var Xa = R.sentido === "unico", Ya = Xa ? -_.E : (La > 0 ? 0 : -_.E), Za = Xa ? _.D : (La > 0 ? _.D : 0), _a = (Ya + Za) / 2, $a = Za - Ya, ab = Math.min(Pa, Oa), bb = Math.max(Pa, Oa);
ca.push({ tipo: "LRE", cor: "#ffffff", pts: D(T, W, ab, bb, _a, $a), s0: ab, s1: bb }); fa("LRE", "branca", "un", 1, $a * sa, U.FONTE.lre + "; " + U.FONTE.lreAbrange, (Xa ? "pista inteira (sentido único) de " : "meia pista de ") + j($a) + " m"); Qa.lre = { s0: ab, s1: bb, off0: Ya, off1: Za, l: sa };
if (Ha.pare) {
var cb = U.alturaLegenda(R.via, h(ba) ? ba : 40), db = Pa - La * (na.distFTP + cb / 2), eb = T.coordenada(W, db, _a); ta++;
V.textos.push({ tipo: "PARE", x: eb.x, z: eb.z, s: db, off: _a, h: cb, az: eb.az, apr: Ka, sentido: La }); Qa.pare = { s: db, off: _a, h: cb };
if (!h(ba)) Y.push("Altura da legenda PARE sem a velocidade informada: usado o caso de velocidade baixa (" + j(cb) + " m) — " + (R.via === "urbana" ? U.FONTE.legenda : U.FONTE.legendaRural) + ".");
}
} else if (Ha.pare) Y.push("Interseção " + Ha.id + ": a legenda PARE exige a LRE (MBST Vol. IV, p. 120): ative a linha de retenção.");
Ja.aproximacoes.push(Qa);
});
V.intersecoes.push(Ja);
});
if (ta) {
var ua = h(R.pareAreaM2) ? R.pareAreaM2 : 0; fa("Legenda PARE", "branca", "un", ta, ua * ta, U.FONTE.legenda, h(R.pareAreaM2) ? "área do estêncil informada: " + R.pareAreaM2 + " m²" : "área de tinta pendente");
if (!h(R.pareAreaM2)) X.push("pendente: área de tinta do estêncil da legenda \"PARE\" (m² por legenda): o manual dá a altura da letra e o desenho, não a área; informe a do fornecedor. " + ta + " legenda(s) entram só em unidades.");
}
f(R.setas).forEach(function (Ha) { var Ia = G(T, W, Ha.s, Ha.off, Ha.sent, Ha.a); ca.push({ tipo: "Seta", cor: "#ffffff", pts: Ia.haste, s0: Ha.s, s1: Ha.s }, { tipo: "Seta", cor: "#ffffff", pts: Ia.cabeca, s0: Ha.s, s1: Ha.s }); fa("Seta (PEM, em frente)", "branca", "un", 1, U.areaSeta(Ha.a), U.FONTE.seta, "a = " + (Ha.a >= 7 ? "7,50" : "5,00") + " m"); });
V.placas = []; var va = {};
f(R.placas).forEach(function (Ha) {
var Ia = U.PLACAS[Ha.cod], Ja = U.dimensao(Ha.cod, R.via, R.criterioPlaca); if (!Ia || !Ja) return;
var Ka = U.posicaoPlaca(R.via), La = Ha.lado === "D" ? 1 : -1, Ma = Ka.afast, Na = La * ((Ha.lado === "D" ? _.D : _.E) + Ma + Ja.dim / 2), Oa = T.coordenada(W, Ha.s, Na);
if (Ja.semRecomendada) Y.push("Placa " + Ha.cod + ": o manual não traz dimensão recomendada; usada a mínima — " + Ia.fonte + ".");
if (Ia.comValor && !h(Ha.valor)) X.push("pendente: velocidade da placa " + Ha.cod + " " + Ha.id + " (km/h).");
V.placas.push({ id: Ha.id, cod: Ha.cod, nome: Ia.nome, forma: Ia.forma, dim: Ja.dim, criterio: Ja.criterio, s: Ha.s, lado: Ha.lado, valor: Ha.valor, x: Oa.x, z: Oa.z, az: Oa.az, cor: Ia.cor, afast: Ma, alturaBorda: Ka.altura || null, fonte: Ia.fonte });
var Pa = Ha.cod + "|" + Ja.dim + "|" + (Ha.valor || ""), Qa = va[Pa] || (va[Pa] = { cod: Ha.cod, nome: Ia.nome, forma: Ia.forma, dim: Ja.dim, criterio: Ja.criterio, valor: Ha.valor, qtd: 0, area: U.areaPlaca(Ia.forma, Ja.dim), fonte: Ia.fonte }); Qa.qtd++;
});
V.quadroPlacas = Object.keys(va).sort().map(function (Ha) { return va[Ha]; });
if (V.placas.length) {
if (R.via === "urbana") Y.push("Placas: altura livre da borda inferior de 2,0 a 2,5 m e afastamento lateral ≥ 0,30 m em trecho reto (0,40 m em curva), em via urbana — " + U.FONTE.placaPos + ". O afastamento usado é 0,30 m; confira nos trechos em curva.");
else Y.push("Placas em via rural: borda inferior a 1,2 m e afastamento de 1,2 m do bordo externo — " + U.FONTE.placaPosRural + ". A seção do eixo não tem acostamento: o afastamento foi medido a partir da borda da PISTA; havendo acostamento, ele soma à distância. Com defensa contínua o afastamento é 0,80 m a contar do dispositivo (não modelado).");
}
V.tachas = [];
if (R.tachas && (R.tachas.eixo || R.tachas.bordo)) {
if (!h(ba)) X.push("pendente: a velocidade define o espaçamento das tachas (tabela 4.6).");
else {
var wa = U.tacha(ba), xa = R.tachas.situacao === "especial" ? wa.especial : wa.normal;
if (R.tachas.eixo) f(R.trechos).forEach(function (Ha) {
var Ia = Math.max($, Ha.s0), Ja = Math.min(aa, Ha.s1); if (Ja <= Ia || Ha.eixo === "nenhum") return; var Ka;
if (Ha.eixo === "LFO-2") { if (h(Ha.t) && h(Ha.e)) { Ka = Math.floor((Ja - Ia) / (Ha.t + Ha.e) + 1e-9); V.tachas.push({ onde: "eixo (LFO-2, uma no meio de cada intervalo)", cor: "amarela", qtd: Ka, fonte: U.FONTE.tacha }); } }
else { Ka = Math.floor((Ja - Ia) / xa + 1e-9) + 1; V.tachas.push({ onde: "eixo (" + Ha.eixo + ", d = " + xa + " m)", cor: "amarela", qtd: Ka, fonte: U.FONTE.tacha }); }
});
if (R.tachas.bordo && R.bordo && R.bordo.ativo) V.tachas.push({ onde: "linhas de bordo (2 lados, d = " + xa + " m)", cor: "branca", qtd: 2 * (Math.floor((aa - $) / xa + 1e-9) + 1), fonte: U.FONTE.tacha });
else if (R.tachas.bordo) Y.push("Tachas de bordo pedidas sem a linha de bordo ativa: nada contado.");
Y.push("Tachas: uso obrigatório só em rodovia e túnel; em via urbana a escolha é de estudo de engenharia de tráfego (" + U.FONTE.tacha + ").");
}
}
var ya = U.ONDULACAO, za = U.FAIXA_ELEVADA, Aa = R.pintLombada || {}, Ba = h(Aa.l) ? Aa.l : ya.faixaPintura.lMin, Ca = h(Aa.e) ? Aa.e : ya.faixaPintura.eMax;
V.lombadas = []; V.obra = [];
f(R.lombadas).forEach(function (Ha) {
var Ia = ya[Ha.tipo], Ja = ea * Ia.C, Ka = Ja * Ba / (Ba + Ca);
V.lombadas.push({ id: Ha.id, s: Ha.s, tipo: Ha.tipo, C: Ia.C, Hmin: Ia.Hmin, Hmax: Ia.Hmax, L: ea, area: Ja, tintaAmarela: Ka, vMax: Ia.vMax, volumeMax: ea * Ia.C * Ia.Hmax });
V.obra.push({ chave: "ond-" + Ha.id + "-area", desc: "ondulação transversal Tipo " + Ha.tipo + " (estaca " + j(Ha.s) + "): pavimento da lombada, " + j(ea) + " × " + Ia.C + " m", un: "m²", qtd: Ja, re: "pav", unids: ["M2"] });
V.obra.push({ chave: "ond-" + Ha.id + "-vol", desc: "ondulação transversal Tipo " + Ha.tipo + " (estaca " + j(Ha.s) + "): volume do corpo da lombada — LIMITE SUPERIOR (prisma L × C × H máx. = " + j(ea) + " × " + Ia.C + " × " + Ia.Hmax + " m); o perfil real está nas Figuras 6.2 e 6.3 do manual, que não estão em texto", un: "m³", qtd: ea * Ia.C * Ia.Hmax, re: "pav", unids: ["M3"] });
fa("Ondulação transversal Tipo " + Ha.tipo + " (pintura amarela)", "amarela", "un", 1, Ka, U.FONTE.ondulacao, "estimativa: faixas de " + Ba + " m a cada " + j(Ba + Ca) + " m (45°) sobre " + j(Ja) + " m²");
ca.push({ tipo: "Ondulação " + Ha.tipo, cor: "#f2c200", pts: D(T, W, Ha.s - Ia.C / 2, Ha.s + Ia.C / 2, (_.D - _.E) / 2, ea), s0: Ha.s - Ia.C / 2, s1: Ha.s + Ia.C / 2 });
f(R.intersecoes).forEach(function (La) { var Ma = Math.abs(Ha.s - La.s) - La.hw2 - Ia.C / 2; if (R.via === "urbana" && Ma < ya.esquinaMin) Y.push("Ondulação " + Ha.id + " a " + j(Ma) + " m do alinhamento da via transversal em " + La.id + ": mínimo " + ya.esquinaMin + " m em via urbana — " + U.FONTE.ondulacao + "."); });
});
var Da = R.via !== "urbana", Ea = Da ? ya.entreRodovia : (R.sentido === "unico" ? ya.entreUnica : ya.entreDupla), Fa = V.lombadas.slice().sort(function (Ha, Ia) { return Ha.s - Ia.s; }), Ga;
for (Ga = 0; Ga + 1 < Fa.length; Ga++) if (Fa[Ga + 1].s - Fa[Ga].s < Ea - 1e-9) Y.push("Ondulações " + Fa[Ga].id + " e " + Fa[Ga + 1].id + " a " + j(Fa[Ga + 1].s - Fa[Ga].s) + " m uma da outra: o mínimo é " + Ea + " m (" + (Da ? "via rural: 100 m; os 50 m só valem para rodovia de pista simples e sentido duplo inserida em área urbana, não assumido" : (R.sentido === "unico" ? "sentido único" : "sentido duplo")) + ") — " + U.FONTE.ondulacao + ".");
if (V.lombadas.length) {
X.push("pendente: confirmar a classe da via e o transporte coletivo (Tipo A em via coletora/local; Tipo B só em via local sem linhas de transporte coletivo) e a autorização da autoridade de trânsito — " + U.FONTE.ondulacao + ".");
Y.push("Cada ondulação pede a placa R-19 (" + ya.A.vMax + " km/h no Tipo A, " + ya.B.vMax + " km/h no Tipo B) e a A-18 antes dela: o programa NÃO as inclui sozinho (a distância de antecedência não foi lida); acrescente-as na lista de placas.");
}
V.faixasElevadas = [];
f(R.faixasElevadas).forEach(function (Ha) {
var Ia = h(Ha.L1) ? Ha.L1 : null, Ja = h(Ha.rampa) ? Ha.rampa : null, Ka = h(Ha.H) ? Ha.H : null;
if (Ia == null || Ja == null || Ka == null) { X.push("pendente: faixa elevada " + Ha.id + " — informe a largura da plataforma L1, a inclinação da rampa e a altura H (a da calçada)."); V.faixasElevadas.push({ id: Ha.id, s: Ha.s, ok: false }); return; }
if (Ia < za.L1min - 1e-9 || Ia > za.L1max + 1e-9) Y.push("Faixa elevada " + Ha.id + ": L1 = " + Ia + " m fora de 4,0 a 7,0 m (admite mais com justificativa) — " + U.FONTE.faixaElevada + ".");
if (Ja < za.rampaMin - 1e-9 || Ja > za.rampaMax + 1e-9) Y.push("Faixa elevada " + Ha.id + ": rampa de " + Ja + " % fora de 5 a 10 % — " + U.FONTE.faixaElevada + ".");
if (Ka > za.Hmax + 1e-9) Y.push("Faixa elevada " + Ha.id + ": H = " + Ka + " m maior que 0,15 m: pede rebaixamento da calçada (ABNT) — " + U.FONTE.faixaElevada + ".");
var La = Ka / (Ja / 100), Ma = Math.max(0, Math.floor((ea + za.trianguloEsp) / (za.trianguloBase + za.trianguloEsp) + 1e-9)) * 2, Na = Ma * 0.5 * za.trianguloBase * za.trianguloAltura;
V.faixasElevadas.push({ id: Ha.id, s: Ha.s, ok: true, L1: Ia, rampa: Ja, H: Ka, L2: La, plataforma_m2: ea * Ia, rampas_m2: 2 * ea * La, triangulos: Ma, trianguloM2: Na });
fa("Faixa elevada: triângulos brancos das rampas", "branca", "un", 1, Na, U.FONTE.faixaElevada, Ma + " triângulos de 0,80 × 0,90 m, a cada 0,20 m");
var Oa = Math.max(0, Math.floor((ea + qa) / (pa + qa) + 1e-9)), Pa = -_.E + (ea - (Oa * pa + (Oa - 1) * qa)) / 2 + pa / 2, Qa;
for (Qa = 0; Qa < Oa; Qa++) ca.push({ tipo: "FTP-1", cor: "#ffffff", pts: D(T, W, Ha.s - Ia / 2, Ha.s + Ia / 2, Pa + Qa * (pa + qa), pa), s0: Ha.s - Ia / 2, s1: Ha.s + Ia / 2 });
fa("Faixa elevada: faixa de pedestres sobre a plataforma", "branca", "un", 1, Oa * pa * Ia, U.FONTE.faixaElevada + "; " + U.FONTE.ftp, Oa + " listras de " + k(pa) + " × " + k(Ia) + " m (l e d da FTP-1)");
V.faixasElevadas[V.faixasElevadas.length - 1].listras = Oa; V.faixasElevadas[V.faixasElevadas.length - 1].listrasM2 = Oa * pa * Ia;
V.obra.push({ chave: "fe-" + Ha.id + "-plat", desc: "faixa elevada " + Ha.id + " (estaca " + j(Ha.s) + "): plataforma, " + j(ea) + " × " + j(Ia) + " m", un: "m²", qtd: ea * Ia, re: "pav", unids: ["M2"] });
V.obra.push({ chave: "fe-" + Ha.id + "-ramp", desc: "faixa elevada " + Ha.id + ": 2 rampas de " + j(ea) + " × " + j(La) + " m (" + Ja + " %)", un: "m²", qtd: 2 * ea * La, re: "pav", unids: ["M2"] });
V.obra.push({ chave: "fe-" + Ha.id + "-vol", desc: "faixa elevada " + Ha.id + ": volume de pavimento elevado (plataforma " + j(ea) + " × " + j(Ia) + " × " + Ka + " m + 2 rampas em cunha)", un: "m³", qtd: ea * Ka * (Ia + La), re: "pav", unids: ["M3"] });
ca.push({ tipo: "Faixa elevada", cor: "#ffffff", pts: D(T, W, Ha.s - Ia / 2, Ha.s + Ia / 2, (_.D - _.E) / 2, ea), s0: Ha.s - Ia / 2, s1: Ha.s + Ia / 2 });
X.push("pendente: faixa elevada " + Ha.id + " — a extensão das listras sobre a plataforma foi tomada igual a L1 (premissa; o desenho-tipo da Figura 6.12 não está em texto) e o material do pavimento (asfalto, concreto ou blocos) e a camada não são do programa: as linhas de m² e m³ saem pendentes.");
X.push("pendente: faixa elevada " + Ha.id + " — conferir declividade longitudinal ≤ 6 %, esquina ≥ 12 m, iluminação pública e as demais restrições (" + U.FONTE.faixaElevada + ").");
});
V.quadro = Object.keys(da).map(function (Ha) { var Ia = da[Ha]; Ia.qtd = j(Ia.qtd); Ia.m2 = k(Ia.m2); return Ia; });
Y.push("Cores: LFO amarela; LBO, LRE, FTP e setas brancas (MBST Vol. IV). Quantidades de pintura por área geométrica (sem perdas nem sobreposição).");
X.push("SINAPI: composições pendentes (nenhum código é escolhido pelo programa).");
X.push("Vigência: o Regulamento de Sinalização Viária é a Resolução CONTRAN nº 973/2022 (vigente desde 01/08/2022), alterada nos Anexos I e IV pela Res. 1.012/2024 (e no Anexo I pela Res. 986/2022): o conteúdo dessas alterações NÃO foi conferido contra as medidas dos Volumes I e IV usadas aqui (edição 2022).");
V.ok = true; return V;
}
function I(R) {
return u(R).map(function (S) {
try { return H(S, R); }
catch (T) { return { tipo: "sinalizacao", id: String(S.id), nome: g(S.nome) || "Sinalização", op: S, ok: false, avisos: ["Falha ao calcular: " + (T && T.message ? T.message : T)], pendencias: [], elementos: [] }; }
});
}
var J = ["infEixo", "infEixoApagar", "infGreide", "infCorredor", "infIntersecao"];
var K = {
nome: "infSinal",
valida: t,
aplicar: function (R, S) {
if (!o(R)) { if (R && S && J.indexOf(R.op) >= 0 && R.id != null) (S.__sinalAux = S.__sinalAux || []).push(R); return false; }
if (R.id == null || t(R) !== true) return false;
if (S) (S.__sinalOps = S.__sinalOps || []).push(R); return true;
},
fim: function (R, S) {
if (!R || !S || !R.__sinalOps || !R.__sinalOps.length) return;
try { Object.defineProperty(S, "infSinal", { value: { ops: R.__sinalOps.concat(f(R.__sinalAux)) }, enumerable: false, configurable: true, writable: true }); } catch (T) {}
}
};
function L() {
var R = a.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (T) { return null; } })() : null);
if (!R || !R.estender) return false;
R.estender(K);
var S = a.InfOps || (typeof require === "function" ? (function () { try { return require("./infops.js"); } catch (T) { return null; } })() : null);
if (S && S.registrar) S.registrar();
return true;
}
L();
var M = { pav: /^(PAVIMENTA[CÇ][AÃ]O|CONCRETO BETUMINOSO|CBUQ|REVESTIMENTO|CONCRETO)/, pintura: /^(PINTURA DE FAIXA|SINALIZA[CÇ][AÃ]O HORIZONTAL|DEMARCA[CÇ][AÃ]O)/, placa: /^PLACA\b/, tacha: /^TACHA|^TACH[AÃ]O/, poste: /^(POSTE|SUPORTE)\b.*(PLACA|SINALIZA)/ };
function N(R, S, T) {
return f(R).filter(function (U) { return U && S.test(String(U.descricao || "").toUpperCase()) && T.indexOf(String(U.unidade || "").toUpperCase()) >= 0; })
.map(function (U) { return { codigo: String(U.codigo), descricao: String(U.descricao || ""), unidade: String(U.unidade || ""), grupo: String(U.grupo || "") }; }).sort(function (U, V) { return Number(U.codigo) - Number(V.codigo); }).slice(0, 40);
}
function O(R, S) {
var T = [];
f(R).forEach(function (U) {
if (!U || !U.ok) return;
function V(X, Y, Z, _, $, aa) {
if (!(_ > 0)) return; var ba = N(S, $, aa), ca = ["escolha a composição entre os candidatos da base SINAPI carregada; nada foi escolhido automaticamente"]; if (!ba.length) ca.push("pendente: sem composição SINAPI na base carregada");
T.push({ codigo: "", medida: "sinalizacao", chave: "sinalizacao:" + U.id + ":" + X, atributos: { sinalizacao: U.id }, descricao: "Sinalização " + (U.nome || "") + ": " + Y, unidade: "", unidadeQto: Z, quantidade: _, avisos: ca, status: "pendente", candidatos: ba });
}
f(U.quadro).forEach(function (X, Y) { if (X.m2 > 0) V("pintura-" + Y, "pintura " + X.tipo + " (" + X.cor + ")", "m²", X.m2, M.pintura, ["M2"]); });
f(U.quadroPlacas).forEach(function (X, Y) { V("placa-" + Y, "placa " + X.cod + " (" + X.nome + ", " + X.dim + " m)", "un", X.qtd, M.placa, ["UN"]); });
f(U.obra).forEach(function (X) { V(X.chave, X.desc, X.un, X.qtd, M[X.re] || M.pintura, X.unids); });
V("poste-placa", "suportes de placa", "un", f(U.placas).length, M.poste, ["UN"]);
var W = 0; f(U.tachas).forEach(function (X) { W += X.qtd; }); V("tacha", "tachas", "un", W, M.tacha, ["UN"]);
});
return T;
}
function P(R, S) {
var T = R && R.infSinal && R.infSinal.ops; if (!T || !T.length) return [];
return O(I(T), S);
}
var Q = { VERSAO: 1, OPS: n, TIPOS_EIXO: p, ehSinal: o, opSinal: r, opApagar: s, valida: t, ultimas: u, ajustar: v, eixoDe: x, greideDe: y, semiPista: z, sugerirIntersecoes: C,
resolver: H, resolverTodas: I, linhasOrc: O, linhasOrcDe: P, registrar: L, LIMITE: m };
a.InfSinal = Q;
if (typeof module !== "undefined" && module.exports) module.exports = Q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
