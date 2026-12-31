/*RA:cd674d1171c1e9ac798669b9dcfb7ce3:e89ca6cd7b576ade6a4a2e8a876a523d*/
(function (a) {
"use strict";
var b = "MLC GL24h (EN 14080) — pinus/eucalipto, cola PUR/MUF classe de serviço 3";
var c = "MLC GL24h tratada em autoclave (CCA/CCB, categoria de uso 4 — NBR 16143)";
var d = "Eucalipto roliço autoclavado CCA, categoria de uso 5 (água salgada — NBR 16143)";
var e = "Cumaru (Dipteryx odorata) seco em estufa, 1ª qualidade";
var f = "aço inox AISI 316 (A4)";
var g = "aço ASTM A36 galvanizado a fogo (NBR 6323)";
var h = { MLC: b, MLC_TRAT: c, ROLICO_MAR: d, CUMARU: e, INOX: f, GALV: g };
function i(Q, R) { var S = String(Q); while (S.length < R) S = "0" + S; return S; }
function j(Q, R) { return Number(Q.toFixed(R)); }
function k(Q, R) { return Math.sqrt(Math.pow(Q[0] - R[0], 2) + Math.pow(Q[1] - R[1], 2) + Math.pow(Q[2] - R[2], 2)); }
function l(Q, R, S) { var T = Math.ceil((R - Q) / S), U = [], V; for (V = 0; V < T; V++) U.push(Q + V * S); return U; }
function m(Q, R) {
var S = R == null ? 20 : R, T = [0], U = 0, V = Q.length - 1, W, X;
while (U < V) { W = U + 1; for (X = Math.min(V, U + 3); X > U; X--) { if (Q[X][0] - Q[U][1] <= S + 1e-9) { W = X; break; } } T.push(W); U = W; }
return T;
}
function n(Q, R, S) { var T = [], U; if (S === 1) return [Q]; for (U = 0; U < S; U++) T.push(Q + (R - Q) * U / (S - 1)); return T; }
function o(Q, R, S) { if (Q <= R[0]) return S[0]; if (Q >= R[R.length - 1]) return S[S.length - 1]; for (var T = 0; T + 1 < R.length; T++) if (Q <= R[T + 1]) return S[T] + (S[T + 1] - S[T]) * (Q - R[T]) / (R[T + 1] - R[T]); return S[S.length - 1]; }
function p() {
var Q = [];
return {
pecas: Q,
add: function (R) {
if (R.qtd == null) R.qtd = 1; if (!R.unidade) R.unidade = "peça";
if (R.p0 && R.p1) {
var S = k(R.p0, R.p1); R.comprimento_m = j(S, 3);
var T = R.secao;
if (T) { var U = T.tipo === "ret" ? T.b * T.h : T.tipo === "circ" ? Math.PI * T.d * T.d / 4 : (T.area_media || 0); R.volume_m3 = j(U * S * R.qtd, 4); }
}
R.p0 = R.p0 ? R.p0.map(function (V) { return j(V, 4); }) : null; R.p1 = R.p1 ? R.p1.map(function (V) { return j(V, 4); }) : null;
if (R.secao === undefined) R.secao = null;
Q.push(R); return R;
}
};
}
function q(Q, R) {
var S = String(R || "mlc:GL24h").split(":")[1] || "GL24h";
return function (T) { ["material", "especificacao", "descricao"].forEach(function (U) { if (typeof T[U] === "string") T[U] = T[U].replace(/GL24h/g, S); }); return Q.add(T); };
}
function r(Q) { return j(Q * 100, 0); }
var s = {
cobertura: { incl: 0.048, lambri: 0.025, sTercaMax: 0.95, escOff: 0.55, nEsc: 2, hMinV: 0.30, hPonta: 0.30, vAlturaVariavel: true },
fita: { b: 0.06, e: 0.002, aproveitamento: 0.75 },
travessa: { b: 0.08, h: 0.20 }, pendural: { b: 0.06, h: 0.12 }, bloqueador: { b: 0.06 },
escora: { modelo: { b: 0.06, h: 0.12 }, fonte: { b: 0.08, h: 0.14 } },
origem: { x: 0, y: 0 }, faixaSuperior: 0.74,
testeiraH: 0.25,
kFlambagem: null
};
function t(Q, R) { var S = {}, T; for (T in Q) S[T] = (Q[T] && typeof Q[T] === "object" && !Array.isArray(Q[T])) ? t(Q[T], (R || {})[T]) : ((R || {})[T] != null ? R[T] : Q[T]); for (T in (R || {})) if (!(T in S)) S[T] = R[T]; return S; }
function u(Q) {
var R = t(s, Q);
["pilares", "teto", "parede", "baseZ", "vidroTopo", "zTelhaRef", "yRef"].forEach(function (V) { if (R[V] == null) throw new Error("madtipologias T1: parâmetro obrigatório ausente: " + V); });
var S = R.pilares.x, T = R.pilares.y, U = R.teto;
if (U.x0 > S[0] + 1e-9 || U.x1 < S[1] - 1e-9 || U.y0 > T[0] + 1e-9 || U.y1 < T[1] - 1e-9) throw new Error("madtipologias T1: beiral negativo — o teto (x0,x1,y0,y1) precisa cobrir os 4 pilares");
if (R.vidroTopo <= R.baseZ) throw new Error("madtipologias T1: vidroTopo abaixo da base do pilar");
if (R.hParedeTopo == null) R.hParedeTopo = (R.vidroTopo - R.baseZ) / 2 + R.faixaSuperior;
return R;
}
function v(Q, R) {
var S = Q.cobertura, T = Q.pilares.x, U = Q.pilares.y, V = Q.teto, W = Q.parede, X = R.T.h;
var Y = R.hPonta != null ? R.hPonta : S.hPonta, Z = Math.max(S.hPontaMax != null ? S.hPontaMax : S.hPonta, Y);
var _ = function (ta) { return Q.zTelhaRef + S.incl * (Q.yRef - ta); };
var $ = Math.min(_(U[0]), _(U[1])) - S.lambri - X - S.hMinV;
var aa = Math.max(0, Q.vidroTopo - $);
var ba = function (ta) { return _(ta) + aa; };
var ca = Math.ceil((V.y1 - V.y0) / S.sTercaMax), da = (V.y1 - V.y0) / ca, ea = [], fa;
for (fa = 0; fa <= ca; fa++) ea.push(V.y0 + fa * da);
var ga = function (ta) { return ba(ta) - S.lambri - X / 2; };
var ha = function (ta) { return ba(ta) - S.lambri - X; };
var ia = function (ta) {
var ua = Q.vidroTopo;
if (ta < W.y0) { var va = Math.max(ua, ha(V.y0) - Y); return ua + (va - ua) * (W.y0 - ta) / (W.y0 - V.y0); }
if (ta > W.y1) { var wa = Math.max(ua, ha(V.y1) - Y); return ua + (wa - ua) * (ta - W.y1) / (V.y1 - W.y1); }
return ua;
};
var ja = function (ta) { return ha(ta) - ia(ta); }, ka = function (ta) { return (ha(ta) + ia(ta)) / 2; };
var la = T[1] - T[0];
var ma = V.x0 < T[0] - 1e-6, na = V.x1 > T[1] + 1e-6, oa = T[0] - S.escOff >= V.x0 + 1e-6, pa = T[1] + S.escOff <= V.x1 - 1e-6, qa = [];
if (ma) qa.push(["bal0", V.x0]);
if (oa) qa.push(["e0a", T[0] - S.escOff]);
qa.push(["v0", T[0]], ["e0b", T[0] + S.escOff], ["t1", T[0] + la / 3], ["m", T[0] + la / 2], ["t2", T[0] + 2 * la / 3], ["e1a", T[1] - S.escOff], ["v1", T[1]]);
if (pa) qa.push(["e1b", T[1] + S.escOff]);
if (na) qa.push(["bal1", V.x1]);
var ra = ea.map(function (ta, ua) { return ua; }).filter(function (ta) { return ea[ta] > U[0] && ea[ta] < U[1]; }).filter(function (ta, ua) { return ua % S.nEsc === 0; });
var sa = U.map(function (ta) {
var ua = 0, va = 1e9; ea.forEach(function (wa, xa) { if (wa <= ta + 1e-9) ua = xa; va = Math.min(va, Math.abs(wa - ta)); });
return { k1: ua, k2: ua + 1, ok: ua + 1 < ea.length && va >= 0.05 };
});
[V.y0, U[0], U[1], V.y1].forEach(function (ta) { if (ja(ta) < 0.05) throw new Error("madtipologias T1: a viga V fica com " + (ja(ta) * 100).toFixed(1) + " cm em y = " + ta.toFixed(2) + " (telhado baixo demais para o beiral/vidro) — subir zTelhaRef ou reduzir o beiral"); });
return { hPonta: Y, hPontaMax: Z, p: Q, PX: T, PY: U, TETO: V, PAREDE: W, DZ: aa, nT: ca, bal0: ma, bal1: na, temE0a: oa, temE1b: pa, sT: da, yT: ea, zTelha: _, zt: ba, tAxis: ga, vTop: ha, vBot: ia, hVy: ja, vAxis: ka,
XT: qa, vaoK: ra, travessa: sa, L: la, vao: la, baseZ: Q.baseZ, vidroTopo: Q.vidroTopo, topoPilar: Q.vidroTopo, lambri: S.lambri };
}
function w(Q, R, S) {
S = S || {};
var T = v(Q, R), U = S.LG || null, V = p(), W = q(V, S.classe);
var X = S.kFlambagem != null ? S.kFlambagem : (Q.kFlambagem != null ? Q.kFlambagem : 2.4);
var Y = T.PX, Z = T.PY, _ = T.TETO, $ = T.PAREDE, aa = T.yT, ba = aa.map(T.tAxis), ca = R.T, da = R.V, ea = R.P, fa = R.VG;
var ga = Q.baseZ, ha = Q.vidroTopo, ia = ha;
var ja = function (Sa, Ta) { return U && U[Sa] && U[Sa].especificacao ? U[Sa].especificacao : Ta; };
var ka, la;
aa.forEach(function (Sa, Ta) {
W({ id: "T" + i(Ta + 1, 2), grupo: "Cobertura — terças", descricao: "Terça contínua sobre as vigas V, balanços laterais", material: b,
especificacao: "MLC GL24h " + j(ca.b * 100, 0) + "×" + j(ca.h * 100, 0) + " cm, aplainada 4 faces, aparente (acabamento verniz/stain)",
secao: { tipo: "ret", b: ca.b, h: ca.h }, p0: [_.x0, Sa, ba[Ta]], p1: [_.x1, Sa, ba[Ta]], up: [0, 0, 1] });
});
var ma = [_.y0, $.y0, $.y1, _.y1], na = function (Sa) { return T.vTop(Sa); };
var oa = [Math.max(ia, na(_.y0) - T.hPonta), ia, ia, Math.max(ia, na(_.y1) - T.hPonta)];
var pa = [[_.y0, na(_.y0)], [_.y1, na(_.y1)]].concat(ma.map(function (Sa, Ta) { return [Sa, oa[Ta]]; }).reverse());
var qa = 0;
for (la = 0; la < pa.length; la++) { var ra = pa[la][0], sa = pa[la][1], ta = pa[(la + 1) % pa.length][0], ua = pa[(la + 1) % pa.length][1]; qa += ra * ua - ta * sa; }
qa = Math.abs(qa) / 2; var va = _.y1 - _.y0;
var wa = Math.max.apply(null, ma.map(function (Sa, Ta) { return na(Sa) - oa[Ta]; }));
Y.forEach(function (Sa, Ta) {
var Ua = W({ id: "V" + (Ta + 1), grupo: "Cobertura — vigas principais", descricao: "Viga principal de altura variável (face de baixo reta sobre o vidro, face de cima no caimento)", material: b,
especificacao: "MLC GL24h largura " + j(da.b * 100, 0) + " cm, altura variável " + r(Q.cobertura.hMinV) + " a " + j(wa * 100, 0) + " cm (bloco bruto " + j(da.b * 100, 0) + "×" + j(Math.ceil(wa * 25) / 25 * 100, 0) + " cm, recortado na fábrica), aparente",
secao: { tipo: "perfil", b: da.b, h: wa, perfil: pa, area_media: da.b * qa / va }, p0: [Sa, _.y0, 0], p1: [Sa, _.y1, 0], up: [0, 0, 1] });
Ua.eixo = [[Sa, _.y0, T.vAxis(_.y0)], [Sa, _.y1, T.vAxis(_.y1)]];
});
Y.forEach(function (Sa, Ta) {
Z.forEach(function (Ua, Va) {
var Wa = "P" + (Ta * 2 + Va + 1), Xa;
if (ea.forma === "quadrado") {
Xa = W({ id: Wa, grupo: "Casa — pilares", descricao: "Pilar da casa, base engastada, topo rotulado na V", material: b, especificacao: "MLC GL24h " + j(ea.b * 100, 0) + "×" + j(ea.h * 100, 0) + " cm, aplainado, aparente",
secao: { tipo: "ret", b: ea.b, h: ea.h }, p0: [Sa, Ua, ga], p1: [Sa, Ua, ia], up: [0, 1, 0] }); Xa.apoio_externo = true; Xa.L0 = X * (ia - ga);
} else if (ea.forma === "circular") {
Xa = W({ id: Wa, grupo: "Casa — pilares", descricao: "Pilar circular da casa, base engastada, topo rotulado na V", material: "MLC GL24h torneada (ou eucalipto roliço autoclavado selecionado, mesmo diâmetro)",
especificacao: "Ø " + j(ea.d * 100, 0) + " cm, torneado, aparente", secao: { tipo: "circ", d: ea.d }, p0: [Sa, Ua, ga], p1: [Sa, Ua, ia], up: [0, 1, 0] }); Xa.apoio_externo = true; Xa.L0 = X * (ia - ga);
} else {
var Ya = Math.min(na(Ua), ia + 0.62);
[[-1, "a"], [1, "b"]].forEach(function (_a) {
var $a = Sa + _a[0] * (da.b / 2 + ea.b / 2);
var ab = W({ id: Wa + _a[1], grupo: "Casa — pilares", descricao: "Peça do pilar duplo (a viga V passa entre as duas)", material: b,
especificacao: "MLC GL24h " + j(ea.b * 100, 0) + "×" + j(ea.h * 100, 0) + " cm, aplainado, aparente; espaçadores a cada 0,80 m",
secao: { tipo: "ret", b: ea.b, h: ea.h }, p0: [$a, Ua, ga], p1: [$a, Ua, Ya], up: [0, 1, 0] }); ab.apoio_externo = true; ab.L0 = X * (ia - ga);
});
var Za = Math.max(1, Math.floor((ia - ga) / 0.80));
W({ id: Wa + "-esp", grupo: "Casa — pilares", descricao: "Espaçador entre as peças do pilar duplo (abaixo da V)", material: b,
especificacao: "MLC GL24h " + j(da.b * 100, 0) + "×" + j(ea.h * 100, 0) + "×30 cm, colado e parafusado", secao: { tipo: "ret", b: 0.30, h: ea.h },
p0: [Sa - da.b / 2, Ua, ga + 0.9], p1: [Sa + da.b / 2, Ua, ga + 0.9], up: [0, 1, 0], qtd: Za });
}
});
});
var xa = T.L, ya = Q.bloqueador, za = Q.escora.fonte;
for (ka = 0; ka < aa.length - 1; ka++) {
[1, 2].forEach(function (Sa) {
var Ta = Y[0] + Sa * xa / 3, Ua = (ba[ka] + ba[ka + 1]) / 2 - 0.02;
W({ id: "BL" + i(ka + 1, 2) + "-" + Sa, grupo: "Cobertura — travamentos", descricao: "Bloqueador entre terças (trava a borda de baixo na sucção do vento)", material: b,
especificacao: ja("bloqueador", "MLC 6×(h terça − 8 cm)").replace("(h terça − 8 cm)", j((ca.h - 0.08) * 100, 0) + " cm"), secao: { tipo: "ret", b: ya.b, h: ca.h - 0.08 },
p0: [Ta, aa[ka] + ca.b / 2, Ua], p1: [Ta, aa[ka + 1] - ca.b / 2, Ua], up: [0, 0, 1] });
});
}
var Aa = T.vaoK;
Y.forEach(function (Sa, Ta) {
Aa.forEach(function (Ua) {
[-1, 1].forEach(function (Va) {
var Wa = Sa + Va * Q.cobertura.escOff;
if (Wa < _.x0 - 1e-6 || Wa > _.x1 + 1e-6) return;
var Xa = ba[Ua] - ca.h / 2, Ya = ha + 0.05;
W({ id: "ES" + (Ta + 1) + "-" + i(Ua + 1, 2) + "ab"[Va > 0 ? 1 : 0], grupo: "Cobertura — travamentos", descricao: "Escora (mão-francesa) da terça à borda de baixo da V", material: b,
especificacao: ja("escora", "MLC 8×14"), secao: { tipo: "ret", b: za.b, h: za.h }, p0: [Sa + Va * Q.cobertura.escOff, aa[Ua], Xa], p1: [Sa + Va * da.b / 2, aa[Ua], Ya], up: [0, 1, 0] });
});
});
});
var Ba = U && U.fita ? U.fita.parafusosPorPonta : 8;
for (ka = 0; ka < aa.length - 1; ka++) {
for (var Ca = 0; Ca < 3; Ca++) {
var Da = Y[0] + Ca * xa / 3, Ea = Y[0] + (Ca + 1) * xa / 3, Fa = ba[ka] + ca.h / 2, Ga = ba[ka + 1] + ca.h / 2;
[[[Da, aa[ka], Fa], [Ea, aa[ka + 1], Ga], "a"], [[Da, aa[ka + 1], Ga], [Ea, aa[ka], Fa], "b"]].forEach(function (Sa) {
W({ id: "FX" + i(ka + 1, 2) + (Ca + 1) + Sa[2], grupo: "Cobertura — contraventamento", descricao: "Fita metálica perfurada em X sobre as terças (sob o lambri)",
material: g + " (ou inox)", especificacao: "fita perfurada 60×2,0 mm, " + Ba + " parafusos 5×50 por ponta + tensor", secao: { tipo: "ret", b: Q.fita.b, h: Q.fita.e }, p0: Sa[0], p1: Sa[1], up: [0, 0, 1], unidade: "m" });
});
}
}
Z.forEach(function (Sa, Ta) {
var Ua = Ta === 0 ? "frente" : "fundos", Va = ha + fa.b / 2;
var Wa = W({ id: "VG" + (Ta + 1), grupo: "Casa — vergas do vidro", descricao: "Verga do topo do vidro (" + Ua + "), deitada, entre os pilares — leva o vento da fachada aos pilares", material: b,
especificacao: "MLC GL24h " + j(fa.b * 100, 0) + "×" + j(fa.h * 100, 0) + " cm deitada (altura " + j(fa.h * 100, 0) + " cm na horizontal); " + ja("verga", "ligação na face lateral da V"),
secao: { tipo: "ret", b: fa.b, h: fa.h }, p0: [Y[0], Sa, Va], p1: [Y[1], Sa, Va], up: [0, 1, 0] });
Wa.vitrine_topo = true;
if (!T.travessa[Ta].ok) return;
var Xa = T.travessa[Ta].k1; var Ya = T.travessa[Ta].k2, Za = (Y[0] + Y[1]) / 2;
var _a = (ba[Xa] + ba[Ya]) / 2 - ca.h / 2 + 0.10;
W({ id: "TR" + (Ta + 1), grupo: "Casa — vergas do vidro", descricao: "Travessa entre as terças vizinhas (apoio do pendural)", material: b, especificacao: "MLC GL24h " + r(Q.travessa.b) + "×" + r(Q.travessa.h) + " cm, estribo inox em cada terça",
secao: { tipo: "ret", b: Q.travessa.b, h: Q.travessa.h }, p0: [Za, aa[Xa] + ca.b / 2, _a], p1: [Za, aa[Ya] - ca.b / 2, _a], up: [0, 0, 1] });
W({ id: "PD" + (Ta + 1), grupo: "Casa — vergas do vidro", descricao: "Pendural da travessa ao meio da verga", material: b, especificacao: "MLC GL24h " + r(Q.pendural.b) + "×" + r(Q.pendural.h) + " cm, 2 parafusos Ø12 inox por ponta",
secao: { tipo: "ret", b: Q.pendural.b, h: Q.pendural.h }, p0: [Za, Sa, Va + fa.b / 2], p1: [Za, Sa, _a - 0.10], up: [0, 1, 0] });
});
var Ha = 2 * (($.x1 - $.x0) + ($.y1 - $.y0));
W({ id: "FXS", grupo: "Casa — faixa superior", descricao: "Fechamento da faixa superior (" + String(Q.faixaSuperior).replace(".", ",") + " m entre o topo do vidro e o lambri), preto", material: c,
especificacao: "painel de madeira tratada (réguas 20×100 macho-fêmea) sobre subestrutura 4×6 a 0,60 m, pintura preta; leva vento — fixado na verga/V e nas terças", secao: null, qtd: j(Ha * Q.faixaSuperior, 2), unidade: "m²" });
var Ia = 2 * ((_.x1 - _.x0) + (_.y1 - _.y0));
W({ id: "TE", grupo: "Cobertura — acabamentos", descricao: "Testeira no perímetro do beiral", material: c, especificacao: "tábua 32×250 mm tratada, pintada (cor da arquitetura: preto)", secao: null, qtd: j(Ia, 2), unidade: "m" });
var Ja = (_.x1 - _.x0) * (_.y1 - _.y0);
W({ id: "LB", grupo: "Cobertura — forro", descricao: "Lambri macho-fêmea sobre as terças (forro aparente por dentro e no beiral)", material: "Pinus tratado (ou cumaru) 25 mm",
especificacao: "lambri 25×100 mm macho-fêmea, pregado/parafusado nas terças, verniz marítimo", secao: null, qtd: j(Ja * 1.08, 2), unidade: "m²" });
W({ id: "TL", grupo: "Cobertura — telha", descricao: "Telha termoacústica PIR uma água, peça inteira na água (" + j(_.y1 - _.y0, 1) + " m)", material: "telha sanduíche PIR 30 mm, aço galvalume/pré-pintado 0,50 mm (externa) / 0,43 (interna)",
especificacao: "inclinação " + j(Q.cobertura.incl * 100, 1) + "% (conferir mínimo do fabricante); fixação com parafuso autobrocante para madeira com vedação EPDM, inox no litoral", secao: null, qtd: j(Ja, 2), unidade: "m²" });
W({ id: "RU", grupo: "Cobertura — telha", descricao: "Rufos laterais, rufo frontal (cumeeira) e calha posterior + 2 condutores", material: "aço galvalume pré-pintado 0,50 mm",
especificacao: "rufos " + j(2 * (_.y1 - _.y0) + (_.x1 - _.x0), 1) + " m; calha " + j(_.x1 - _.x0, 1) + " m; condutores 2 × 4 m", secao: null, qtd: 1, unidade: "cj" });
var Ka = aa.length * 2, La = U && U.reforcoV ? U.reforcoV.parafusos : 6;
W({ id: "WT-TV", grupo: "Ligações — parafusos", descricao: "Terça → viga V (cruzados)", material: "SFS WT-T-8,2 × 300 (ETA-12/0063), revestimento p/ classe de serviço 3", especificacao: (U && U.tercaV ? U.tercaV.porApoio : 4) + " por apoio", secao: null, qtd: Ka * (U && U.tercaV ? U.tercaV.porApoio : 4) });
W({ id: "WT-RV", grupo: "Ligações — parafusos", descricao: "Reforço à tração normal na V sobre o pilar", material: "SFS WT-T-8,2 × 300", especificacao: La + " por pilar", secao: null, qtd: 4 * La });
if (U && U.verga && U.verga.parafusosReforcoVerga) W({ id: "WT-RVG", grupo: "Ligações — parafusos", descricao: "Reforço contra o fendilhamento da V na ligação da verga (N2)", material: "SFS WT-T-8,2 × 300", especificacao: U.verga.parafusosReforcoVerga + " por verga, ⊥ à fibra da V", secao: null, qtd: 2 * U.verga.parafusosReforcoVerga });
var Ma = V.pecas.filter(function (Sa) { return Sa.id.indexOf("ES") === 0; }).length, Na = V.pecas.filter(function (Sa) { return Sa.id.indexOf("BL") === 0; }).length;
var Oa = U && U.bloqueador ? U.bloqueador.parafusosPorPonta : 2, Pa = U && U.escora ? U.escora.parafusosPorPonta : 2;
W({ id: "WT-190", grupo: "Ligações — parafusos", descricao: "Escoras, bloqueadores e pendurais", material: "SFS WT-T-8,2 × 190 (ETA-12/0063)", especificacao: "bloqueadores " + Na + "×2×" + Oa, secao: null, qtd: Na * 2 * Oa });
W({ id: "ESC-LIG", grupo: "Ligações — escoras", descricao: "Ligação das escoras (chapas inox laterais + parafusos Ø16)", material: f,
especificacao: Ma + " escoras × 2 pontas: 2 chapas 4 mm + " + Pa + " parafusos Ø16 passantes por ponta", secao: null, qtd: Ma * 2, unidade: "cj" });
W({ id: "LIG-VG", grupo: "Ligações — vergas", descricao: "Ligação da verga na face lateral da V", material: f, especificacao: ja("verga", "ligação da verga na V"), secao: null, qtd: 4, unidade: "cj" });
if (U) {
var Qa = U.base, Ra = U.placaBase;
if (ea.forma !== "duplo") {
W({ id: "LIG-BASE", grupo: "Ligações — base engastada", descricao: Qa.descricao, material: f + " (pinos e chumbadores) / " + g + " (chapas)",
especificacao: "por pilar: placa " + Ra.dimensoes_mm[0] + "×" + Ra.dimensoes_mm[1] + "×" + Ra.espessura_mm + " mm + 2 chapas 16 mm em cruz soldadas (" + (Ra.solda.tipo === "penetracao-total" ? "penetração total" : "filete " + Ra.solda.mw_mm + " mm, fw ≥ " + Ra.solda.fw + " MPa") + ") × " + Qa.comprimento.toFixed(2) + " m (largura " + Qa.chapa.largura_mm + " mm); " + 2 * Qa.n + " pinos Ø" + Math.round((Qa.d || 0.016) * 1000) + " inox; " + Ra.chumbadores.total + " chumbadores M20 inox A4-70 (embutimento pela fundação)", secao: null, qtd: 4, unidade: "cj" });
W({ id: "LIG-TOPO", grupo: "Ligações — topo do pilar", descricao: U.topo.descricao, material: g + " / pinos inox",
especificacao: "por pilar: chapa em T 16 mm com forquilha; " + U.topo.n + " pinos Ø16 no pilar + " + U.topoV.n + " pinos Ø16 na V", secao: null, qtd: 4, unidade: "cj" });
} else {
W({ id: "LIG-BASE", grupo: "Ligações — base engastada", descricao: Qa.descricao, material: g + " / parafusos e chumbadores inox",
especificacao: "por pilar (2 peças): placa " + Ra.dimensoes_mm[0] + "×" + Ra.dimensoes_mm[1] + "×" + Ra.espessura_mm + " mm + 4 chapas 12 mm (2 por peça), solda " + (Ra.solda.tipo === "penetracao-total" ? "de penetração total" : "em filete " + Ra.solda.mw_mm + " mm (fw ≥ " + Ra.solda.fw + " MPa)") + " × " + Qa.comprimento.toFixed(2) + " m; " + 2 * Qa.n + " parafusos passantes Ø16 inox ajustados; " + Ra.chumbadores.total + " chumbadores M20 inox A4-70", secao: null, qtd: 4, unidade: "cj" });
W({ id: "LIG-TOPO", grupo: "Ligações — topo do pilar", descricao: U.topo.descricao, material: "parafusos inox",
especificacao: "por pilar: " + U.topo.n + " parafusos passantes Ø16 × " + j((2 * ea.b + da.b) * 1000 + 40, 0) + " mm", secao: null, qtd: 4, unidade: "cj" });
}
}
return { pecas: V.pecas, geometria: T };
}
function x(Q, R, S, T) {
var U;
for (U = 0; U < T.length; U++) if (T[U][0] <= R && R <= T[U][1] && T[U][2] <= S && S <= T[U][3]) return false;
for (U = 0; U < Q.length; U++) if (Q[U][0] - 1e-6 <= R && R <= Q[U][1] + 1e-6 && Q[U][2] - 1e-6 <= S && S <= Q[U][3] + 1e-6) return true;
return false;
}
function y(Q, R, S) {
var T = Q.rects, U = Q.recortes || [], V = Q.tabua, W = Q.barrote.h, X = Q.viga.h, Y = Q.passoVarredura || 0.05;
var Z = Math.min.apply(null, T.map(function (za) { return za[0]; })), _ = Math.max.apply(null, T.map(function (za) { return za[1]; }));
var $ = Math.min.apply(null, T.map(function (za) { return za[2]; })), aa = Math.max.apply(null, T.map(function (za) { return za[3]; }));
var ba = Q.cota - V - W / 2, ca = Q.cota - V - W - X / 2, da = Q.cota - V - W - X, ea = 0, fa, ga, ha, ia, ja;
var ka = Q.id;
l($ + 0.25, aa, Q.barrote.passo).forEach(function (za) {
ia = l(Z, _ + Y, Y); ja = ia.map(function (Aa) { return x(T, Aa, za, U); }); fa = 0;
while (fa < ia.length) {
if (ja[fa]) {
ga = fa; while (ga + 1 < ia.length && ja[ga + 1]) ga++;
if (ia[ga] - ia[fa] > 0.3) { ea++; R({ id: ka + "-B" + i(ea, 3), grupo: S.nome + " — barrotes", descricao: "Barrote do deck (sob as tábuas)", material: c,
especificacao: "MLC GL24h tratada " + j(Q.barrote.b * 100, 0) + "×" + j(W * 100, 0) + " cm", secao: { tipo: "ret", b: Q.barrote.b, h: W }, p0: [ia[fa], za, ba], p1: [ia[ga], za, ba], up: [0, 0, 1] }); }
fa = ga + 1;
} else fa++;
}
});
var la = 0, ma = 0, na = 0, oa = [], pa = [], qa = [];
var ra = {}; T.forEach(function (za) { ra[j(za[0] + 0.06, 2)] = 1; ra[j(za[1] - 0.06, 2)] = 1; });
(Q.linhasExtras || []).forEach(function (za) { ra[j(za, 2)] = 1; });
var sa = Object.keys(ra).map(Number).sort(function (za, Aa) { return za - Aa; }), ta = [];
for (fa = 0; fa + 1 < sa.length; fa++) { var ua = Math.max(1, Math.ceil((sa[fa + 1] - sa[fa]) / Q.viga.espacamento)); ta = ta.concat(n(sa[fa], sa[fa + 1], ua + 1)); }
var va = {}; ta.forEach(function (za) { va[j(za, 3)] = 1; });
ta = Object.keys(va).map(Number).sort(function (za, Aa) { return za - Aa; });
ta = ta.filter(function (za, Aa) { return Aa === 0 || za - ta[Aa - 1] > 0.30; });
ta.forEach(function (za) {
ha = l($, aa + Y, Y); ja = ha.map(function (Ta) { return x(T, za, Ta, U); }); fa = 0;
while (fa < ha.length) {
if (ja[fa]) {
ga = fa; while (ga + 1 < ha.length && ja[ga + 1]) ga++;
var Aa = Q.muretaFolga == null ? 0.15 : Q.muretaFolga, Ba, Ca = [], Da = [], Ea, Fa, Ga = 0, Ha = ga - fa;
for (Ba = fa; Ba <= ga; Ba++) Ca.push(!!Q.muretaSeAbaixoDoTerreno && da - Q.terreno(za, ha[Ba]) < Aa - 1e-9);
for (Ba = 0; Ba < Ha; Ba++) Da.push(Ca[Ba] || Ca[Ba + 1]);
for (Ga = 0; Ga < 4; Ga++) { var Ia = false; Ea = 0; while (Ea < Ha) { Fa = Ea; while (Fa + 1 < Ha && Da[Fa + 1] === Da[Ea]) Fa++; if (!Da[Ea] && ha[fa + Fa + 1] - ha[fa + Ea] <= 0.5 && Da.some(function (Ta) { return Ta; })) { for (Ba = Ea; Ba <= Fa; Ba++) Da[Ba] = true; Ia = true; } Ea = Fa + 1; } if (!Ia) break; }
Ea = 0;
while (Ea < Ha) {
Fa = Ea; while (Fa + 1 < Ha && Da[Fa + 1] === Da[Ea]) Fa++;
var Ja = Da[Ea], Ka = fa + Ea, La = fa + Fa + 1;
if (Ja && ha[La] - ha[Ka] > 0.05) {
ma++; var Ma = ca + X / 2, Na = 1e9, Oa = -1e9; for (Ba = Ka; Ba <= La; Ba++) { var Pa = Q.terreno(za, ha[Ba]); Na = Math.min(Na, Pa); Oa = Math.max(Oa, Pa); }
R({ id: ka + "-MU" + i(ma, 2), grupo: S.nome + " — muretas (fundação, outra empresa)", descricao: "Mureta de fundação sob o deck (interface com a fundação; reação informada)", material: "Concreto armado (fundação — outra empresa)",
especificacao: "mureta de fundação, topo na cota " + j(Ma, 3) + " m, altura " + j(Math.max(0, Ma - Oa), 2) + " a " + j(Math.max(0, Ma - Na), 2) + " m acima do terreno do modelo, largura mínima 20 cm (a confirmar pela fundação); o deck apoia direto, sem viga", secao: { tipo: "ret", b: 0.20, h: 0.20 }, p0: [za, ha[Ka], Ma - 0.10], p1: [za, ha[La], Ma - 0.10], up: [0, 0, 1], qtd: 1, mureta: true, interface: true, nivel: 1, apoio_externo: true, apoios_externos: [[za, ha[Ka]], [za, ha[La]]], alturaMax_m: j(Math.max(0, Ma - Na), 2), alturaMin_m: j(Math.max(0, Ma - Oa), 2) });
R({ id: ka + "-MC" + i(ma, 2), grupo: S.nome + " — muretas (fundação, outra empresa)", descricao: "Chapa de apoio inox 316 + neoprene sob os barrotes na mureta", material: "Inox 316 + neoprene",
especificacao: "chapa inox 316 t = 5 mm × 100 mm e manta de neoprene 100 × 10 mm ao longo da mureta (" + j(ha[La] - ha[Ka], 2) + " m)", secao: null, qtd: j(ha[La] - ha[Ka], 2), unidade: "m" });
} else if (ha[La] - ha[Ka] > 0.5) {
la++; var Qa = R({ id: ka + "-V" + i(la, 2), grupo: S.nome + " — vigas", descricao: "Viga do deck", material: c, especificacao: "MLC GL24h tratada " + j(Q.viga.b * 100, 0) + "×" + j(X * 100, 0) + " cm",
secao: { tipo: "ret", b: Q.viga.b, h: X }, p0: [za, ha[Ka], ca], p1: [za, ha[La], ca], up: [0, 0, 1] });
var Ra = Math.max(2, Math.ceil((ha[La] - ha[Ka]) / 2.5) + 1), Sa = [];
n(ha[Ka] + 0.15, ha[La] - 0.15, Ra).forEach(function (Ta) { var Ua = [za, Ta]; oa.push(Ua); Sa.push(Ua); });
Qa.apoios_pontos = Sa; qa.push(Qa);
}
Ea = Fa + 1;
}
fa = ga + 1;
} else fa++;
}
});
var wa = [];
oa.forEach(function (za) {
var Aa = Q.terreno(za[0], za[1]) + (Q.blocoSobre == null ? 0.20 : Q.blocoSobre), Ba = da - Aa;
var Ca = !!(Q.pedForcado && Q.pedForcado.some(function (Ha) { return Math.abs(Ha[0] - za[0]) < 0.02 && Math.abs(Ha[1] - za[1]) < 0.02; }));
if (Ba < (Q.hMinPilarete == null ? 0.15 : Q.hMinPilarete) || Ca) {
pa.push([j(za[0], 2), j(za[1], 2), j(Ba, 2)]); za.push("direto");
if ((Q.pedestalR57 || Ca) && Ba >= 0.15 - 1e-9) { za.ped = true; za.hPed = da - Q.terreno(za[0], za[1]); wa.push([j(za[0], 2), j(za[1], 2), j(za.hPed, 2)]); }
return;
}
na++; var Da = Q.pilarete, Ea = Da.forma === "circ", Fa = Ea ? { tipo: "circ", d: Da.d } : { tipo: "ret", b: Da.b, h: Da.b };
if (Ba > (Q.hMaoFrancesa == null ? 0.40 : Q.hMaoFrancesa)) R({ id: ka + "-MF" + i(na, 2), grupo: S.nome + " — contraventamento", descricao: "Mãos-francesas do pilarete (2, nas duas direções)", material: c,
especificacao: "MLC GL24h tratada 6×12 cm, 0,9 m, 2 parafusos Ø12 inox por ponta", secao: null, qtd: 2 });
var Ga = R({ id: ka + "-P" + i(na, 2), grupo: S.nome + " — pilaretes", descricao: "Pilarete do deck (sobre bloco da fundação)", material: c,
especificacao: (Ea ? "MLC/eucalipto roliço tratado Ø" + j(Da.d * 100, 0) + " cm" : "MLC GL24h tratada " + j(Da.b * 100, 0) + "×" + j(Da.b * 100, 0) + " cm") + (Q.baseTipo === "garfo" ? " + base em garfo galvanizado aparente" : " + base metálica oculta"),
secao: Fa, p0: [za[0], za[1], Aa], p1: [za[0], za[1], da], up: [1, 0, 0] });
Ga.apoio_externo = true; Ga.pilarete = true; Ga.h_livre = Ba; Ga.engastado = !!Q.pilarEngastado; Ga.L0 = (Ga.engastado ? 0.7 : 1.0) * Ba;
});
qa.forEach(function (za) { za.apoios_externos = za.apoios_pontos.filter(function (Aa) { return Aa[2] === "direto"; }).map(function (Aa) { return [Aa[0], Aa[1]]; }); za.pedestais = za.apoios_pontos.filter(function (Aa) { return Aa.ped && Aa[2] === "direto"; }).map(function (Aa) { return [Aa[0], Aa[1], Aa.hPed]; }); delete za.apoios_pontos; });
var xa = T.reduce(function (za, Aa) { return za + (Aa[1] - Aa[0]) * (Aa[3] - Aa[2]); }, 0) - (Q.areaRecortes || 0);
if (pa.length) {
var ya = pa.filter(function (za) { return za[2] < -0.05; }).length;
R({ id: ka + "-APOIO", grupo: S.nome + " — apoios", descricao: "Apoio direto da viga em bloco/mureta da fundação (outra empresa) — " + ya + " pontos com o terreno do modelo ACIMA da viga: confirmar terreno/aterro" + (wa.length ? "; R57: " + wa.length + " apoio(s) em PEDESTAL (altura do terreno à viga " + j(Math.min.apply(null, wa.map(function (za) { return za[2]; })), 2) + " a " + j(Math.max.apply(null, wa.map(function (za) { return za[2]; })), 2) + " m): o pilar de madeira não cabe, a fundação (outra empresa) executa o pedestal" : ""),
material: f, especificacao: "chapa inox em U 6 mm + 2 chumbadores M12 + calço de neoprene", secao: null, qtd: pa.length, unidade: "un" });
}
R({ id: ka + "-TAB", grupo: S.nome + " — tábuas", descricao: "Tábuas do deck", material: e, especificacao: "deck 21×145 mm, juntas 5 mm, fixação oculta inox", secao: null, qtd: j(xa * 1.10, 2), unidade: "m²" });
return { area: xa, apoiosDiretos: pa };
}
function z(Q, R, S) {
var T = Q.cota - Q.tabua - Q.barrote.h - Q.vigas.h / 2, U = Q.cota - Q.tabua - Q.barrote.h / 2, V = Q.id, W = 0, X = Q.cota - Q.tabua - Q.barrote.h - Q.vigas.h;
var Y = [];
Q.vigas.ys.forEach(function (ja, ka) {
var la = R({ id: V + "-V" + (ka + 1), grupo: S.nome + " — vigas", descricao: "Viga principal do deck (sobre os pilares)", material: c, especificacao: "MLC GL24h tratada " + j(Q.vigas.b * 100, 0) + "×" + j(Q.vigas.h * 100, 0) + " cm",
secao: { tipo: "ret", b: Q.vigas.b, h: Q.vigas.h }, p0: [Q.x0, ja, T], p1: [Q.x1, ja, T], up: [0, 0, 1] });
la.apoios_externos = []; Y.push({ q: la, y: ja });
});
l(Q.x0 + Q.barrote.inicio, Q.x1, Q.barrote.passo).forEach(function (ja) {
W++; R({ id: V + "-B" + i(W, 2), grupo: S.nome + " — barrotes", descricao: "Barrote do deck", material: c, especificacao: "MLC GL24h tratada " + j(Q.barrote.b * 100, 0) + "×" + j(Q.barrote.h * 100, 0) + " cm",
secao: { tipo: "ret", b: Q.barrote.b, h: Q.barrote.h }, p0: [ja, Q.y0, U], p1: [ja, Q.y1, U], up: [0, 0, 1] });
});
var Z = X - Q.pilar.zBase, _ = !!(Q.pilar.pedestalR57 && Z < (Q.pilar.hMinPilar || 0)), $ = [];
Q.pilares.forEach(function (ja, ka) {
if (_) {
$.push([j(ja[0], 2), j(ja[1], 2), j(Z, 2)]);
Y.forEach(function (ma) { if (Math.abs(ma.y - ja[1]) <= 0.12 && ja[0] >= Q.x0 - 0.12 && ja[0] <= Q.x1 + 0.12) { ma.q.apoios_externos.push([ja[0], ja[1]]); (ma.q.pedestais = ma.q.pedestais || []).push([ja[0], ja[1], Z]); } });
return;
}
var la = R({ id: V + "-P" + (ka + 1), grupo: S.nome + " — pilares", descricao: Q.pilar.descricao || "Pilar do deck (fundação de outra empresa)", material: Q.pilar.material || d,
especificacao: Q.pilar.especificacao || ("Ø" + j(Q.pilar.d * 100, 0) + " cm"), secao: { tipo: "circ", d: Q.pilar.d }, p0: [ja[0], ja[1], Q.pilar.zBase], p1: [ja[0], ja[1], X], up: [1, 0, 0] });
la.apoio_externo = true; la.pilarete = true; la.h_livre = X - Q.pilar.zBase; la.engastado = !!Q.pilar.engastado; la.L0 = (la.engastado ? 0.7 : 1.0) * la.h_livre;
if (Q.pilar.maosFrancesasTopo) R({ id: V + "-MF" + (ka + 1), grupo: S.nome + " — contraventamento", descricao: "Mãos-francesas do topo do pilar (2, pilar–viga, nas duas direções)", material: c,
especificacao: "MLC GL24h tratada 6×12 cm, 0,9 m, " + (Q.pilar.mfParafusos || 2) + " parafusos Ø12 inox por ponta", secao: null, qtd: 2 });
});
var aa = Q.pilar.contraventamento, ba = [];
if (_) aa = null;
if (aa && Q.pilares.length > 1) {
var ca = Q.pilar.zBase + (aa.zNo0 != null ? aa.zNo0 : 0.40), da = X - (aa.zNo1 != null ? aa.zNo1 : 0.40), ea = aa.tipo === "tirante", fa = Q.pilar.cv || (ea ? { d: 0.016 } : { b: 0.12, h: 0.20 }), ga = [], ha = 0;
function agrupa(ja, ka) { var la = {}; Q.pilares.forEach(function (ma) { var na = j(ma[ja], 2); (la[na] = la[na] || []).push(ma); }); Object.keys(la).sort(function (ma, na) { return ma - na; }).forEach(function (ma) { var na = la[ma].sort(function (pa, qa) { return pa[ka] - qa[ka]; }); for (var oa = 0; oa + 1 < na.length; oa++) ga.push({ dir: ja === 1 ? "X" : "Y", A: na[oa], B: na[oa + 1] }); }); }
agrupa(1, 0); agrupa(0, 1);
ga.forEach(function (ja) {
[[ja.A, ja.B], [ja.B, ja.A]].forEach(function (ka) {
ha++; var la = ka[0], ma = ka[1], na = [la[0], la[1], ca], oa = [ma[0], ma[1], da], pa = [oa[0] - na[0], oa[1] - na[1], oa[2] - na[2]], qa = k(na, oa), ra = [-pa[1], pa[0], 0], sa = Math.sqrt(ra[0] * ra[0] + ra[1] * ra[1]) || 1;
ra = [ra[0] / sa, ra[1] / sa, 0]; var ta = [ra[1] * pa[2] - ra[2] * pa[1], ra[2] * pa[0] - ra[0] * pa[2], ra[0] * pa[1] - ra[1] * pa[0]]; if (ta[2] < 0) ta = [-ta[0], -ta[1], -ta[2]]; var ua = Math.sqrt(ta[0] * ta[0] + ta[1] * ta[1] + ta[2] * ta[2]) || 1; ta = ta.map(function (va) { return j(va / ua, 4); });
ba.push(R(ea
? { id: V + "-CVT" + i(ha, 2), grupo: S.nome + " — contraventamento", descricao: "Tirante do contraventamento em X (quadro " + ja.dir + ", só tração)", material: f, especificacao: "tirante inox A4-70 Ø" + j(fa.d * 1000, 0) + " mm com esticador (terminal de aperto) e olhal nas duas pontas, " + j(qa, 2) + " m", secao: null, p0: na, p1: oa, qtd: j(qa, 2), unidade: "m", contraventamento: true, quadro: ja.dir, d_tirante: fa.d }
: { id: V + "-CV" + i(ha, 2), grupo: S.nome + " — contraventamento", descricao: "Diagonal do contraventamento em X (quadro " + ja.dir + ", pilar–pilar)", material: c, especificacao: "MLC GL24h tratada " + j(fa.b * 100, 0) + "×" + j(fa.h * 100, 0) + " cm, " + j(qa, 2) + " m, chapa interna de aço inox t = 8 mm + pinos inox nas duas pontas", secao: { tipo: "ret", b: fa.b, h: fa.h }, p0: na, p1: oa, up: ta, contraventamento: true, quadro: ja.dir }));
});
});
}
if ($.length) R({ id: V + "-APOIO", grupo: S.nome + " — apoios", descricao: "Apoio direto da viga em PEDESTAL/bloco da fundação (outra empresa) — R57: o pilar de madeira não cabe; " + $.length + " pedestais de " + j(Z, 2) + " m acima da base informada",
material: f, especificacao: "chapa de apoio inox 316 em U 6 mm + 2 chumbadores M12 + calço de neoprene", secao: null, qtd: $.length, unidade: "un" });
var ia = (Q.x1 - Q.x0) * (Q.y1 - Q.y0);
R({ id: V + "-TAB", grupo: S.nome + " — tábuas", descricao: "Tábuas do deck", material: e, especificacao: "deck 21×145 mm, fixação oculta inox", secao: null, qtd: j(ia * 1.10, 2), unidade: "m²" });
return { area: ia, apoiosDiretos: [] };
}
function A(Q) {
var R = p(), S = q(R, Q.classe), T = {}, U = {};
Q.decks.forEach(function (W) {
var X = W.modo === "retangulo" ? z(W, S, { nome: W.nome }) : y(W, S, { nome: W.nome });
T[W.id] = X.area; U[W.id] = X.apoiosDiretos;
});
if (Q.escada) {
var V = Q.escada.longarinas;
if (V) V.xs.forEach(function (W, X) {
var Y = S({ id: "ESC-L" + (X + 1), grupo: "Escada", descricao: "Longarina da escada", material: c, especificacao: "MLC GL24h tratada " + j(V.b * 100, 0) + "×" + j(V.h * 100, 0) + " cm",
secao: { tipo: "ret", b: V.b, h: V.h }, p0: [W, V.y0, V.z0], p1: [W, V.y1, V.z1], up: [0, 0, 1] });
if (Q.escada.apoioBase !== false) Y.apoio_externo = true;
});
S({ id: "ESC-D", grupo: "Escada", descricao: "Degraus", material: e, especificacao: "degrau, 40 mm, antiderrapante (frisos)", secao: null, qtd: Q.escada.degraus });
}
(Q.guardaCorpo || []).forEach(function (W, X) {
S({ id: "GC" + (X + 1), grupo: "Guarda-corpo", descricao: "Guarda-corpo de madeira — " + W.onde, material: e,
especificacao: "h 1,10 m (NBR 14718, carga horizontal 1,0 kN/m a conferir): montantes 9×9 cm a cada 1,20 m em suporte de chapa inox 6 mm em U parafusado à viga de borda (2 Ø12 passantes) + bloqueio entre barrotes; corrimão 4×14 cm; réguas verticais 4×4 cm vão ≤ 11 cm",
secao: null, qtd: j(W.L, 2), unidade: "m" });
});
return { pecas: R.pecas, areas: T, apoiosDiretos: U };
}
var B = {
a: 12, b: 8, peDireito: 3.0, baseZ: 0, incl: 0.30, beiral: { frente: 0.8, fundo: 0.8, esq: 0.8, dir: 0.8 },
sistema: "tesoura", vMaxPilar: 4.0, telha: { peso: 0.55, descricao: "telha cerâmica com ripas" },
cobertura: { sTercaMax: 1.4, caibros: false, sCaibro: 0.5, caibro: { b: 0.05, h: 0.10 } },
tesoura: { sTes: 4.0, tipo: "pratt" }, cumeeira: { sCaibro: 1.0, pilaresIntermediarios: null, assento: "deslizante", tirante: false },
contraventamento: { aguas: "extremos", tipo: "madeira", fita: { b: 0.06, e: 0.002, aproveitamento: 0.75 } }, vedacaoRigida: false,
vergas: null, origem: { x: 0, y: 0 }, nome: "Casa de duas águas"
};
function C(Q) {
var R = t(B, Q || {});
if (R.sistema !== "tesoura" && R.sistema !== "cumeeira") throw new Error("madtipologias T2: sistema deve ser \"tesoura\" ou \"cumeeira\"");
if (!(R.incl > 0.05)) throw new Error("madtipologias T2: inclinação mínima de 5 % (telha)");
if (R.a < R.b - 1e-9) throw new Error("madtipologias T2: a cumeeira corre pela maior dimensão (a ≥ b, NBR 6123 Tabela 5): gire a planta 90°");
if (R.cumeeira.assento !== "deslizante" && R.cumeeira.assento !== "fixo") throw new Error("madtipologias T2: assento do caibro \"deslizante\" ou \"fixo\"");
if (R.tesoura.tipo !== "pratt" && R.tesoura.tipo !== "howe" && R.tesoura.tipo !== "fink") throw new Error("madtipologias T2: tesoura.tipo deve ser \"pratt\", \"howe\" ou \"fink\"");
R._t2 = true; return R;
}
var D = 2.5;
function E(Q, R, S) {
var T = (Q / 2) * Math.sqrt(1 + R * R), U = Math.max(2, Math.ceil(T / D - 1e-9)), V = Math.max(1, Math.ceil(T / U / S - 1e-9));
return { nF: U, k: V, nH: U * V, painelBS: T / U };
}
function F(Q) {
var R = Q && Q._t2 ? Q : C(Q), S = R.a, T = R.b, U = R.peDireito + R.baseZ, V = R.incl, W = Math.sqrt(1 + V * V), X = R.beiral, Y = R.cobertura, Z = [], _, $;
var aa = Math.max(1, Math.ceil(S / Math.min(R.vMaxPilar, R.sistema === "tesoura" ? R.tesoura.sTes : R.vMaxPilar) - 1e-9)), ba = n(0, S, aa + 1);
var ca = R.sistema === "tesoura" && R.tesoura.tipo === "fink", da = ca ? E(T, V, Y.sTercaMax).nF : 0, ea = ca ? E(T, V, Y.sTercaMax).k : 1, fa = ca ? da * ea : Math.max(1, Math.ceil((T / 2) * W / Y.sTercaMax - 1e-9)), ga = (T / 2) / fa, ha = ga * W, ia = function (Wa) { return Wa * ga; };
var ja = function (Wa) { return Wa < 0 ? U + V * Wa : (Wa > T ? U + V * (T - Wa) : U + V * Math.min(Wa, T - Wa)); };
var ka = fa; while (ka > 1 && (fa % ka !== 0 || ka * ga > R.vMaxPilar + 1e-9)) ka--;
var la = []; for ($ = 0; $ <= 2 * fa; $ += ka) la.push($ * ga);
var ma = R.sistema === "tesoura" && R.tesoura.tipo === "howe", na = X.esq, oa = X.dir, pa = 0, qa = 0, ra = X.frente * W, sa = X.fundo * W;
function ta(Wa) { Wa.p0 = Wa.p0.map(function (Xa) { return j(Xa, 4); }); Wa.p1 = Wa.p1.map(function (Xa) { return j(Xa, 4); }); Z.push(Wa); return Wa; }
var ua = function (Wa, Xa, Ya) { return [Wa, Xa, Ya]; }, va = R.sistema === "cumeeira";
var wa = null;
if (R.pilaresX && R.pilaresX.length) {
wa = [];
R.pilaresX.forEach(function (Wa) { var Xa = 0, Ya; for (Ya = 1; Ya < ba.length; Ya++) if (Math.abs(ba[Ya] - Wa) < Math.abs(ba[Xa] - Wa)) Xa = Ya; if (Math.abs(ba[Xa] - Wa) > 0.15) throw new Error("madtipologias T2: pilar em x = " + Wa + " m não cai numa linha de tesoura (a ≤ 15 cm)"); if (wa.indexOf(ba[Xa]) < 0) wa.push(ba[Xa]); });
wa.sort(function (Wa, Xa) { return Wa - Xa; });
if (Math.abs(wa[0]) > 1e-9 || Math.abs(wa[wa.length - 1] - S) > 1e-9 || wa.length < 2) throw new Error("madtipologias T2: os pilares têm de incluir as duas extremidades (x = 0 e x = a)");
}
(wa || ba).forEach(function (Wa, Xa) {
var Ya = wa ? ((Xa === 0 ? 0 : (Wa - wa[Xa - 1]) / 2) + (Xa === wa.length - 1 ? 0 : (wa[Xa + 1] - Wa) / 2)) : ((Xa === 0 || Xa === aa) ? S / aa / 2 : S / aa);
[0, T].forEach(function (Za) { ta({ id: "P" + (++pa), g: "P", p0: ua(Wa, Za, R.baseZ), p1: ua(Wa, Za, U), face: Za === 0 ? "esquerda" : "direita", s: Wa, trib: Ya, pinJ: true }); });
});
if (R.semPilarOitao) la = [0, T];
else [0, S].forEach(function (Wa) {
la.forEach(function (Xa, Ya) {
if (Ya === 0 || Ya === la.length - 1) return;
var Za = va && Math.abs(Xa - T / 2) < 1e-6;
ta({ id: (Za ? "PC" : "PO") + (++qa), g: Za ? "PC" : "PO", p0: ua(Wa, Xa, R.baseZ), p1: ua(Wa, Xa, va ? ja(Xa) : U), face: Wa === 0 ? "frente" : "fundo", s: Xa, trib: (la[Ya + 1] - la[Ya - 1]) / 2, pinJ: true, nos: va ? [ua(Wa, Xa, U)] : [] });
});
});
var xa;
var ya = ca ? (T / 2) / da : ga, za = function (Wa) { return Wa * ya; }, Aa = function (Wa) { return (Wa + 0.5) * ya; };
var Ba = ca ? (function () { var Wa = [], Xa; for (Xa = 1; Xa < da; Xa++) Wa.push(Aa(Xa)); var Ya = Wa.map(function (Za) { return T - Za; }).reverse(); return Wa.concat(Ya); })() : n(0, T, 2 * fa + 1).slice(1, 2 * fa);
if (!va) {
ba.forEach(function (Wa, Xa) {
ta({ id: "BI" + Xa, g: "BI", tes: Xa, p0: ua(Wa, 0, U), p1: ua(Wa, T, U), nos: Ba.map(function (Ya) { return ua(Wa, Ya, U); }), pinI: true, pinJ: true });
[["F", -1, X.frente, ra], ["B", 1, X.fundo, sa]].forEach(function (Ya) {
var Za = Ya[0], _a = Ya[1], $a = _a < 0 ? 0 : T, ab = Ya[2], bb = ab > 0 ? [ua(Wa, $a, U)] : [], cb = _a < 0 ? -ab : T + ab;
for ($ = 1; $ < fa; $++) bb.push(ua(Wa, _a < 0 ? ia($) : T - ia($), ja(ia($))));
if (ca) for ($ = 1; $ < da; $++) bb.push(ua(Wa, _a < 0 ? Aa($) : T - Aa($), ja(Aa($))));
ta({ id: "BS" + Za + Xa, g: "BS", agua: Za, tes: Xa, p0: ua(Wa, cb, ja(cb)), p1: ua(Wa, T / 2, ja(T / 2)), nos: bb, heelPin: true });
if (ca) for ($ = 1; $ < da; $++) {
var db = _a < 0 ? za($) : T - za($), eb = _a < 0 ? za($ + 1) : T - za($ + 1), fb = _a < 0 ? Aa($) : T - Aa($);
ta({ id: "DG" + Za + $ + "_" + Xa, g: "DG", tes: Xa, agua: Za, p0: ua(Wa, db, ja(db)), p1: ua(Wa, fb, U), pinI: true, pinJ: true });
ta({ id: "PD" + Za + $ + "_" + Xa, g: "PD", tes: Xa, agua: Za, p0: ua(Wa, fb, U), p1: ua(Wa, eb, ja(eb)), pinI: true, pinJ: true });
}
for ($ = 1; !ca && $ <= fa; $++) {
var gb = _a < 0 ? ia($) : T - ia($);
if ($ < fa || Za === "F") ta({ id: "PD" + Za + $ + "_" + Xa, g: "PD", tes: Xa, p0: ua(Wa, gb, U), p1: ua(Wa, gb, ja(gb)), pinI: true, pinJ: true });
if ($ >= 2) {
var hb = _a < 0 ? ia($ - 1) : T - ia($ - 1);
ta({ id: "DG" + Za + $ + "_" + Xa, g: "DG", tes: Xa, agua: Za, p0: ma ? ua(Wa, hb, ja(hb)) : ua(Wa, hb, U), p1: ma ? ua(Wa, gb, U) : ua(Wa, gb, ja(gb)), pinI: true, pinJ: true });
}
}
});
});
var Ca = [];
if (X.frente > 0) Ca.push(["TF0", -X.frente, "F", ra / 2, "T"]);
for ($ = 1; $ < fa; $++) Ca.push(["TF" + $, ia($), "F", ha, "T"]);
Ca.push(["CM", T / 2, "R", ha, "CM"]);
for ($ = fa - 1; $ >= 1; $--) Ca.push(["TB" + (fa - $), T - ia($), "B", ha, "T"]);
if (X.fundo > 0) Ca.push(["TB" + fa, T + X.fundo, "B", sa / 2, "T"]);
Ca.forEach(function (Wa) {
var Xa = Wa[1];
ta({ id: Wa[0], g: Wa[4], agua: Wa[2], p0: ua(-na, Xa, ja(Xa)), p1: ua(S + oa, Xa, ja(Xa)), nos: ba.map(function (Ya) { return ua(Ya, Xa, ja(Xa)); }), ws: Wa[3], wp: Wa[3] / W, linha: Xa, artic: true });
});
Ba.forEach(function (Wa, Xa) { $ = Xa + 1; ta({ id: "LB" + $, g: "LB", uni: true, p0: ua(0, Wa, U), p1: ua(S, Wa, U), nos: ba.slice(1, ba.length - 1).map(function (Ya) { return ua(Ya, Wa, U); }), linha: Wa }); });
xa = ba;
} else {
var Da = R.cumeeira, Ea = Da.pilaresIntermediarios == null ? Math.max(0, Math.ceil(S / R.vMaxPilar - 1e-9) - 1) : Da.pilaresIntermediarios, Fa = Da.sCaibro, Ga = [-na];
var Ha = [-na, 0].concat(n(0, S, Ea + 2).slice(1, Ea + 1)).concat([S, S + oa]).filter(function (Wa, Xa, Ya) { return Xa === 0 || Wa > Ya[Xa - 1] + 1e-9; });
for (_ = 1; _ < Ha.length; _++) { var Ia = Math.max(1, Math.ceil((Ha[_] - Ha[_ - 1]) / Fa - 1e-9)); for ($ = 1; $ <= Ia; $++) Ga.push(Ha[_ - 1] + (Ha[_] - Ha[_ - 1]) * $ / Ia); }
n(0, S, Ea + 2).slice(1, Ea + 1).forEach(function (Wa) { ta({ id: "PC" + (++qa), g: "PC", p0: ua(Wa, T / 2, R.baseZ), p1: ua(Wa, T / 2, ja(T / 2)), face: null, s: 0, trib: 0, pinJ: true }); });
ta({ id: "CM", g: "CM", agua: "R", p0: ua(-na, T / 2, ja(T / 2)), p1: ua(S + oa, T / 2, ja(T / 2)), nos: Ga.map(function (Wa) { return ua(Wa, T / 2, ja(T / 2)); }), ws: ha, wp: ha / W });
Ga.forEach(function (Wa, Xa) {
var Ya = Xa === 0 ? (Ga[1] - Ga[0]) / 2 : (Xa === Ga.length - 1 ? (Ga[Xa] - Ga[Xa - 1]) / 2 : (Ga[Xa + 1] - Ga[Xa - 1]) / 2);
[["F", -1, X.frente], ["B", 1, X.fundo]].forEach(function (Za) {
var _a = Za[0], $a = Za[1], ab = $a < 0 ? 0 : T, bb = $a < 0 ? -Za[2] : T + Za[2], cb = Za[2] > 0 ? [ua(Wa, ab, U)] : [];
for ($ = 1; $ < fa; $++) cb.push(ua(Wa, $a < 0 ? ia($) : T - ia($), ja(ia($))));
ta({ id: "CB" + _a + Xa, g: "CB", agua: _a, rf: Xa, p0: ua(Wa, bb, ja(bb)), p1: ua(Wa, T / 2, ja(T / 2)), nos: cb, pinJ: true, wp: Ya, ws: Ya, assento: Da.assento, oitao: Math.abs(Wa) < 1e-6 || Math.abs(Wa - S) < 1e-6 });
});
if (Da.tirante || Da.assento === "fixo") ta({ id: "TI" + Xa, g: "TI", rf: Xa, p0: ua(Wa, 0, U), p1: ua(Wa, T, U), tracao: true });
});
xa = Ga;
[["F", -1], ["B", 1]].forEach(function (Wa) { for ($ = 1; $ < fa; $++) { var Xa = Wa[1] < 0 ? ia($) : R.b - ia($); ta({ id: "RP" + Wa[0] + $, g: "RP", p0: ua(-na, Xa, ja(Xa)), p1: ua(S + oa, Xa, ja(Xa)), nos: Ga.map(function (Ya) { return ua(Ya, Xa, ja(Xa)); }), pinI: true, pinJ: true }); } });
}
[0, T].forEach(function (Wa, Xa) {
var Ya = (Xa === 0 ? X.frente : X.fundo) * W / 2 + ha / 2;
ta({ id: "FR" + (Xa + 1), g: "FR", agua: Xa === 0 ? "F" : "B", p0: ua(-na, Wa, U), p1: ua(S + oa, Wa, U), nos: xa.map(function (Za) { return ua(Za, Wa, U); }), ws: Ya, wp: Ya / W, linha: Wa, beiral: true });
});
var Ja = 0, Ka = R.contraventamento, La = Ka.tipo !== "fita", Ma = [], Na = va ? Ga.filter(function (Wa) { return Wa >= -1e-9 && Wa <= S + 1e-9; }) : ba;
var Oa = va ? Math.max(1, Math.round(Math.min(R.vMaxPilar, S) / Fa)) : 1;
for (_ = 0; _ < Na.length - 1; _ += Oa) Ma.push([Na[_], Na[Math.min(_ + Oa, Na.length - 1)]]);
var Pa = Ka.aguas === "todos" || Ma.length < 2 ? Ma : (va ? [Ma[0], Ma[Ma.length - 1]] : m(Ma).map(function (Wa) { return Ma[Wa]; }));
Pa.forEach(function (Wa) {
[["F", 0], ["B", T]].forEach(function (Xa) {
var Ya = [Xa[1]], Za; for (Za = 1; Za <= fa; Za++) Ya.push(Xa[1] === 0 ? ia(Za) : T - ia(Za));
Ya.slice(0, Ya.length - 1).forEach(function (_a, $a) { var ab = Ya[$a + 1]; [[Wa[0], Wa[1]], [Wa[1], Wa[0]]].forEach(function (bb) { ta(La ? { id: "DX" + (++Ja), g: "DX", agua: Xa[0], p0: ua(bb[0], _a, ja(_a)), p1: ua(bb[1], ab, ja(ab)), tracao: true, mad: true } : { id: "FX" + (++Ja), g: "FX", agua: Xa[0], p0: ua(bb[0], _a, ja(_a)), p1: ua(bb[1], ab, ja(ab)), tracao: true }); }); });
});
});
var Qa = 0;
if (!va) Pa.forEach(function (Wa) { for (_ = 1; _ < 2 * fa; _++) { var Xa = ca ? (_ <= Ba.length ? Ba[_ - 1] : null) : ia(_); if (Xa == null) continue; [[Wa[0], Wa[1]], [Wa[1], Wa[0]]].forEach(function (Ya) { ta(La ? { id: "DV" + (++Qa), g: "DV", p0: ua(Ya[0], Xa, U), p1: ua(Ya[1], Xa, ja(Xa)), tracao: true, mad: true } : { id: "FV" + (++Qa), g: "FV", p0: ua(Ya[0], Xa, U), p1: ua(Ya[1], Xa, ja(Xa)), tracao: true }); }); } });
if (!R.vedacaoRigida) {
var Ra = 0, Sa = wa ? (wa.length <= 2 ? [[wa[0], wa[1]]] : [[wa[0], wa[1]], [wa[wa.length - 2], wa[wa.length - 1]]]) : [[0, ba[1]], [ba[ba.length - 2], S]], Ta = la.length > 2 ? [[la[0], la[1]], [la[la.length - 2], la[la.length - 1]]] : [[la[0], la[1]]];
var Ua = function (Wa, Xa, Ya) { Ra++; var Za = Xa === "x" ? ua(Wa[0], Ya, R.baseZ) : ua(Ya, Wa[0], R.baseZ), _a = Xa === "x" ? ua(Wa[1], Ya, U) : ua(Ya, Wa[1], U); return La ? { id: "DP" + Ra, g: "DP", p0: Za, p1: _a, tracao: true, mad: true } : { id: "FP" + Ra, g: "FP", p0: Za, p1: _a, tracao: true }; };
[0, T].forEach(function (Wa) { Sa.forEach(function (Xa) { [[Xa[0], Xa[1]], [Xa[1], Xa[0]]].forEach(function (Ya) { ta(Ua(Ya, "x", Wa)); }); }); });
[0, S].forEach(function (Wa) { Ta.forEach(function (Xa) { [[Xa[0], Xa[1]], [Xa[1], Xa[0]]].forEach(function (Ya) { ta(Ua(Ya, "z", Wa)); }); }); });
}
var Va = { tesouraTipo: ma ? "howe" : (ca ? "fink" : "pratt"), nBI: ca ? 2 * da - 1 : 2 * fa, dzBI: ca ? 1.5 * ya : ga, nF: da, kF: ea, dzF: ya, lpBS: ya * W, zsBIint: Ba, xs: ba, nCol: aa, nH: fa, dz: ga, lp: ha, sc: W, Hp: U, zsOit: la, yT: ja, eE: na, eD: oa, tipF: ra, tipB: sa, a: S, b: T, incl: V, xfr: xa };
if (wa) Va.pilaresX = wa;
if (R.semPilarOitao) Va.semPilarOitao = true;
return { p: R, membros: Z, info: Va };
}
var G = 0.010;
function H(Q, R, S, T) {
function U(W, X, Y) { var Z = Y[0] - X[0], _ = Y[1] - X[1], $ = Z * Z + _ * _, aa = $ ? Math.max(0, Math.min(1, ((W[0] - X[0]) * Z + (W[1] - X[1]) * _) / $)) : 0; return Math.hypot(W[0] - X[0] - aa * Z, W[1] - X[1] - aa * _); }
function V(W, X, Y) { return (X[0] - W[0]) * (Y[1] - W[1]) - (X[1] - W[1]) * (Y[0] - W[0]); }
if (V(Q, R, S) * V(Q, R, T) < 0 && V(S, T, Q) * V(S, T, R) < 0) return 0;
return Math.min(U(Q, S, T), U(R, S, T), U(S, Q, R), U(T, Q, R));
}
function I(Q, R, S) { var T = false, U, V = Q.length - 1; for (U = 0; U < Q.length; U++) { if ((Q[U][1] > S) !== (Q[V][1] > S) && R < (Q[V][0] - Q[U][0]) * (S - Q[U][1]) / (Q[V][1] - Q[U][1]) + Q[U][0]) T = !T; V = U; } return T; }
function J(Q, R) {
if (I(R, Q[0][0], Q[0][1]) || I(Q, R[0][0], R[0][1])) return 0;
var S = Infinity, T, U; for (T = 0; T < Q.length; T++) for (U = 0; U < R.length; U++) S = Math.min(S, H(Q[T], Q[(T + 1) % Q.length], R[U], R[(U + 1) % R.length]));
return S;
}
function K(Q, R, S) { var T = R[0] - Q[0], U = R[1] - Q[1], V = Math.hypot(T, U), W = -U / V * S / 2, X = T / V * S / 2; return [[Q[0] + W, Q[1] + X], [R[0] + W, R[1] + X], [R[0] - W, R[1] - X], [Q[0] - W, Q[1] - X]]; }
function L(Q, R, S) {
var T = R.p, U = R.info, V = T.b / 2, W = T.incl, X = U.sc, Y = G, Z = S.DG.h;
var _ = Q.p0[2] > Q.p1[2] ? Q.p0 : Q.p1, $ = _ === Q.p0 ? Q.p1 : Q.p0, aa = [_[1], _[2]], ba = [$[1], $[2]];
var ca = Math.hypot(ba[0] - aa[0], ba[1] - aa[1]), da = [(ba[0] - aa[0]) / ca, (ba[1] - aa[1]) / ca], ea = [-da[1], da[0]];
var fa = aa[0] < V ? 1 : -1, ga = [fa / X, W / X];
var ha = Math.abs(da[0] * ga[1] - da[1] * ga[0]), ia = Math.abs(da[1]);
function ja(Ba) { var Ca = U.yT(Ba); return [[Ba - S.PD.h / 2, U.Hp + S.BI.h / 2], [Ba + S.PD.h / 2, U.Hp + S.BI.h / 2], [Ba + S.PD.h / 2, Ca - S.BS.h / 2 * X], [Ba - S.PD.h / 2, Ca - S.BS.h / 2 * X]]; }
var ka = R.membros.filter(function (Ba) { return Ba.tes === Q.tes && (Ba.g === "BS" || Ba.g === "BI"); }), la = ka.map(function (Ba) { return K([Ba.p0[1], Ba.p0[2]], [Ba.p1[1], Ba.p1[2]], S[Ba.g].h); });
var ma = [ja(aa[0]), ja(ba[0])];
function na(Ba, Ca) {
var Da = [aa[0] + da[0] * Ba, aa[1] + da[1] * Ba], Ea = [ba[0] - da[0] * Ca, ba[1] - da[1] * Ca], Fa = [-ga[1], ga[0]], Ga = [0, 1];
function Ha(Ka, La) { var Ma = ea[0] * La[0] + ea[1] * La[1], Na = da[0] * La[0] + da[1] * La[1], Oa = []; [1, -1].forEach(function (Pa) { var Qa = -Pa * (Z / 2) * Ma / Na; Oa.push([Ka[0] + ea[0] * Pa * Z / 2 + da[0] * Qa, Ka[1] + ea[1] * Pa * Z / 2 + da[1] * Qa]); }); return Oa; }
var Ia = Ha(Da, Fa), Ja = Ha(Ea, Ga); return [Ia[0], Ja[0], Ja[1], Ia[1]];
}
var oa = (S.BS.h / 2 + Y) / ha, pa = (S.BI.h / 2 + Y) / ia, qa = na(oa, pa), ra;
function sa(Ba) { return Math.min(J(Ba, ma[0]), J(Ba, ma[1])); }
for (ra = 0; ra < 800 && sa(qa) < Y - 1e-9; ra++) {
var ta = J(qa, ma[0]), ua = J(qa, ma[1]); if (ta <= ua) oa += 0.001; else pa += 0.001; qa = na(oa, pa);
}
function va(Ba) { return Math.round(Ba * 1e4) / 1e4; }
var wa = [aa[0] + da[0] * oa, aa[1] + da[1] * oa], xa = [ba[0] - da[0] * pa, ba[1] - da[1] * pa], ya = [_[0], va(wa[0]), va(wa[1])], za = [$[0], va(xa[0]), va(xa[1])];
var Aa = { BS: Infinity, BI: Infinity }; la.forEach(function (Ba, Ca) { Aa[ka[Ca].g] = Math.min(Aa[ka[Ca].g], J(qa, Ba)); });
return { p0: _ === Q.p0 ? ya : za, p1: _ === Q.p0 ? za : ya, polig: qa, aparo: { topo: oa, base: pa }, folga: { BS: Aa.BS, BI: Aa.BI, PD: sa(qa) } };
}
function M(Q, R, S) {
var T = Q.p, U = Q.info, V = T.b / 2, W = T.incl, X = U.sc, Y = G, Z = Q.membros.filter(function (fa) { return fa.tes === S; });
var _ = Z.filter(function (fa) { return fa.g === "PD" || fa.g === "DG"; }), $ = Z.filter(function (fa) { return fa.g === "BS" || fa.g === "BI"; });
var aa = $.map(function (fa) { return { g: fa.g, P: K([fa.p0[1], fa.p0[2]], [fa.p1[1], fa.p1[2]], R[fa.g].h) }; }), ba = [], ca = {};
function da(fa, ga) { var ha = Infinity, ia; if (I(ga, fa[0], fa[1])) return 0; for (ia = 0; ia < ga.length; ia++) ha = Math.min(ha, H(fa, fa, ga[ia], ga[(ia + 1) % ga.length])); return ha; }
_.forEach(function (fa) {
var ga = fa.p0[2] > fa.p1[2] ? fa.p0 : fa.p1, ha = ga === fa.p0 ? fa.p1 : fa.p0, ia = [ga[1], ga[2]], ja = [ha[1], ha[2]], ka = R[fa.g].h;
var la = Math.hypot(ja[0] - ia[0], ja[1] - ia[1]), ma = [(ja[0] - ia[0]) / la, (ja[1] - ia[1]) / la], na = [-ma[1], ma[0]], oa = ja[0] < V ? 1 : -1, pa = [oa / X, W / X], qa = [-pa[1], pa[0]], ra = [0, 1];
var sa = { m: fa, topo: ga, base: ha, T: ia, B: ja, w: ka, L: la, u: ma, n: na, sinT: Math.abs(ma[0] * pa[1] - ma[1] * pa[0]), sinB: Math.abs(ma[1]) };
sa.pol = function (ta, ua) {
var va = [ia[0] + ma[0] * ta, ia[1] + ma[1] * ta], wa = [ja[0] - ma[0] * ua, ja[1] - ma[1] * ua];
function xa(Aa, Ba) { var Ca = na[0] * Ba[0] + na[1] * Ba[1], Da = ma[0] * Ba[0] + ma[1] * Ba[1], Ea = []; [1, -1].forEach(function (Fa) { var Ga = -Fa * (ka / 2) * Ca / Da; Ea.push([Aa[0] + na[0] * Fa * ka / 2 + ma[0] * Ga, Aa[1] + na[1] * Fa * ka / 2 + ma[1] * Ga]); }); return Ea; }
var ya = xa(va, qa), za = xa(wa, ra); return [ya[0], za[0], za[1], ya[1]];
};
sa.t0 = (R.BS.h / 2 + Y) / sa.sinT; sa.t1 = (R.BI.h / 2 + Y) / sa.sinB; sa.P = sa.pol(sa.t0, sa.t1); ba.push(sa);
});
ba.forEach(function (fa, ga) {
var ha, ia;
for (ha = 0; ha < 1500; ha++) {
ia = null; ba.forEach(function (la, ma) { if (ma === ga) return; var na = J(fa.P, la.P); if (na < Y - 1e-9 && (!ia || na < ia.d)) ia = { d: na, q: la }; });
aa.forEach(function (la) { var ma = J(fa.P, la.P); if (ma < Y - 1e-9 && (!ia || ma < ia.d)) ia = { d: ma, q: la }; });
if (!ia) break;
var ja = [fa.T[0] + fa.u[0] * fa.t0, fa.T[1] + fa.u[1] * fa.t0], ka = [fa.B[0] - fa.u[0] * fa.t1, fa.B[1] - fa.u[1] * fa.t1];
if (da(ja, ia.q.P) <= da(ka, ia.q.P)) fa.t0 += 0.001; else fa.t1 += 0.001;
fa.P = fa.pol(fa.t0, fa.t1);
}
});
function ea(fa) { return Math.round(fa * 1e4) / 1e4; }
ba.forEach(function (fa, ga) {
var ha = [fa.T[0] + fa.u[0] * fa.t0, fa.T[1] + fa.u[1] * fa.t0], ia = [fa.B[0] - fa.u[0] * fa.t1, fa.B[1] - fa.u[1] * fa.t1], ja = [fa.topo[0], ea(ha[0]), ea(ha[1])], ka = [fa.base[0], ea(ia[0]), ea(ia[1])], la = { BS: Infinity, BI: Infinity, ALMA: Infinity };
aa.forEach(function (ma) { la[ma.g] = Math.min(la[ma.g], J(fa.P, ma.P)); }); ba.forEach(function (ma, na) { if (na !== ga) la.ALMA = Math.min(la.ALMA, J(fa.P, ma.P)); });
ca[fa.m.id] = { p0: fa.topo === fa.m.p0 ? ja : ka, p1: fa.topo === fa.m.p0 ? ka : ja, polig: fa.P, aparo: { topo: fa.t0, base: fa.t1 }, folga: la, Leixo: fa.L, Lpeca: fa.L - fa.t0 - fa.t1 };
});
return ca;
}
function N(Q, R, S) {
S = S || {}; var T = F(Q), U = p(), V = q(U, S.classe), W = T.membros, X = T.info, Y = {}, Z = [], _ = {};
if (X.tesouraTipo === "fink" && R.DG && R.BS && R.BI && R.PD) {
var $ = {}; W = W.map(function (ga) { if (ga.g !== "DG" && ga.g !== "PD") return ga; var ha = $[ga.tes] || ($[ga.tes] = M(T, R, ga.tes)), ia = ha[ga.id], ja = {}; Object.keys(ga).forEach(function (ka) { ja[ka] = ga[ka]; }); ja.eixo0 = ga.p0; ja.eixo1 = ga.p1; ja.p0 = ia.p0; ja.p1 = ia.p1; ja.folga = ia.folga; ja.aparo = ia.aparo; return ja; });
}
if (X.tesouraTipo === "howe" && R.DG && R.BS && R.BI && R.PD) W = W.map(function (ga) { if (ga.g !== "DG") return ga; var ha = L(ga, T, R), ia = {}; Object.keys(ga).forEach(function (ja) { ia[ja] = ga[ja]; }); ia.eixo0 = ga.p0; ia.eixo1 = ga.p1; ia.p0 = ha.p0; ia.p1 = ha.p1; ia.folga = ha.folga; ia.aparo = ha.aparo; return ia; });
var aa = { P: ["Casa — pilares", "Pilar do perímetro"], PO: ["Casa — pilares de oitão", "Pilar de oitão"], PC: ["Casa — pilares de oitão", "Pilar de cumeeira (oitão/central)"], FR: ["Casa — frechal", "Frechal (viga de respaldo)"],
LB: ["Contraventamento — linhas do banzo inferior", "Linha longitudinal do banzo inferior (6.6.4)"], DX: ["Contraventamento — águas (madeira)", "Diagonal de madeira em X no plano das águas (6.6.2 e 6.6.4)"], DP: ["Contraventamento — paredes (madeira)", "Diagonal de madeira em X nos painéis das paredes (pilar → frechal)"], DV: ["Contraventamento — vertical (madeira)", "Diagonal de madeira em X nos planos verticais entre tesouras (6.6.4, Figura 5)"], BS: ["Tesouras", "Banzo superior da tesoura"], BI: ["Tesouras", "Banzo inferior (tirante) da tesoura"], PD: ["Tesouras", "Montante da tesoura (comprimido sob gravidade)"], DG: ["Tesouras", "Diagonal da tesoura"],
T: ["Cobertura — terças", "Terça"], CM: ["Cobertura — cumeeira", "Viga de cumeeira"], CB: ["Cobertura — caibros principais", "Caibro principal (cumeeira ao frechal)"] };
if (X.tesouraTipo === "fink") { aa.PD = ["Tesouras", "Tirante da tesoura Fink (W; tracionado sob gravidade)"]; aa.DG = ["Tesouras", "Escora da tesoura Fink (W; comprimida sob gravidade)"]; }
if (X.tesouraTipo === "howe") { aa.PD = ["Tesouras", "Montante da tesoura Howe (tracionado sob gravidade)"]; aa.DG = ["Tesouras", "Diagonal da tesoura Howe (comprimida sob gravidade)"]; }
W.forEach(function (ga) {
if (!aa[ga.g]) return;
var ha = R[ga.g === "DV" ? "DX" : ga.g] || {}, ia = k(ga.p0, ga.p1), ja = ga.g === "T" || ga.g === "CM" || ga.g === "FR" || ga.g === "LB", ka = [ga.g, j(ia, 3), ja ? ga.id : "", JSON.stringify(ha)].join("|");
if (!Y[ka]) { Y[ka] = { m: ga, qtd: 0, sec: ha }; Z.push(ka); }
Y[ka].qtd++;
});
Z.forEach(function (ga) {
var ha = Y[ga], ia = ha.m, ja = aa[ia.g], ka = ha.sec, la = ia.g === "T" || ia.g === "CM" || ia.g === "FR" || ia.g === "LB", ma = ka.forma === "circular" ? { tipo: "circ", d: ka.d } : { tipo: "ret", b: ka.b, h: ka.h };
_[ia.g] = (_[ia.g] || 0) + 1;
var na = ia.p1[1] - ia.p0[1], oa = ia.p1[2] - ia.p0[2], pa = Math.sqrt(na * na + oa * oa), qa = k(ia.p0, ia.p1), ra = ia.g === "DX" ? [0, (ia.agua === "F" ? -1 : 1) * T.p.incl / Math.sqrt(1 + T.p.incl * T.p.incl), 1 / Math.sqrt(1 + T.p.incl * T.p.incl)] : (ia.g === "DV" ? [0, 1, 0] : pa < 1e-6 ? [0, 0, 1] : (pa < 0.3 * qa ? [0, 0, 1] : (Math.abs(oa) > 0.9 * qa && /^(P|PO|PC)$/.test(ia.g) ? [1, 0, 0] : [0, -oa / pa * (na >= 0 ? 1 : -1), Math.abs(na) / pa])));
V({ id: la ? ia.id : ia.g + _[ia.g], marca: ia.g, grupo: ja[0], descricao: ja[1], material: b, especificacao: "MLC GL24h " + (ka.forma === "circular" ? "Ø" + r(ka.d) : r(ka.b) + "×" + r(ka.h)) + " cm", secao: ma, p0: ia.p0, p1: ia.p1, up: ra, qtd: ha.qtd });
});
[["FX", "Fita metálica perfurada em X no plano das águas + tensor", "Contraventamento — águas"], ["FV", "Fita metálica perfurada em X nos planos verticais entre tesouras (NBR 7190-1, 6.6.4) + tensor", "Contraventamento — vertical"], ["FP", "Fita metálica perfurada em X nos planos das paredes + tensor", "Contraventamento — paredes"]].forEach(function (ga) {
var ha = W.filter(function (ja) { return ja.g === ga[0]; }), ia = 0; ha.forEach(function (ja) { ia += k(ja.p0, ja.p1); });
if (ha.length) V({ id: ga[0], grupo: ga[2], descricao: ga[1], material: g, especificacao: "fita/chapa " + r((R.FT && R.FT.b) || 0.06) + "0 × " + String(((R.FT && R.FT.e) || 0.002) * 1000).replace(".", ",") + " mm galvanizada a fogo (dimensionada pela rigidez K_br,1, NBR 7190-1, 6.6.2)", secao: null, qtd: j(ia, 2), unidade: "m", fita: { b: (R.FT && R.FT.b) || 0.06, e: (R.FT && R.FT.e) || 0.002 } });
});
var ba = W.filter(function (ga) { return ga.g === "TI"; });
if (ba.length) V({ id: "TI", grupo: "Cobertura — tirantes", descricao: "Tirante de aço (barra roscada) no nível do frechal — resolve o empuxo dos caibros", material: f, especificacao: "barra roscada Ø" + ((R.TI && R.TI.d) || 16) + " mm, comprimento " + j(Q.b, 2) + " m, com luvas e porcas", secao: null, qtd: ba.length });
var ca = W.filter(function (ga) { return ga.g === "CB"; });
if (ca.length && T.p.cumeeira.assento === "deslizante") V({ id: "AD", grupo: "Ligações — assento deslizante", descricao: "Assento deslizante do caibro no frechal (chapa de apoio com folga horizontal + cinta de tração para vento)", material: g, especificacao: "chapa de apoio + cinta, 1 por apoio", secao: null, qtd: ca.length });
var da = W.filter(function (ga) { return ga.g === "BI"; }).length;
if (da) V({ id: "LIG-TES", grupo: "Ligações — tesouras", descricao: "Nós da tesoura: chapa interna de aço + pinos Ø16 (grupos dimensionados pela NBR 7190-1)", material: f, especificacao: "chapa t = 8 mm + pinos Ø16 inox, por nó", secao: null, qtd: da * (X.tesouraTipo === "fink" ? 4 * X.nF - 1 : 2 * X.nH * 2 + 2) });
var ea = W.filter(function (ga) { return ga.g === "DX" || ga.g === "DV" || ga.g === "DP"; }).length;
if (ea) V({ id: "LIG-DX", grupo: "Ligações — contraventamento", descricao: "Pontas das diagonais de madeira do contraventamento: chapa interna de aço + pinos inox (NBR 7190-1:2022, cap. 7)", material: f, especificacao: "chapa t = 8 mm + pinos inox, por ponta de diagonal", secao: null, qtd: ea * 2 });
var fa = W.filter(function (ga) { return ga.g === "PC"; }).length;
if (fa) V({ id: "LIG-CUM", grupo: "Ligações — cumeeira", descricao: "Ligação cumeeira–pilar: chapa em T + pinos (cumeeira apoiada no topo do pilar de oitão/central)", material: f, especificacao: "chapa em T t = 12 mm + pinos Ø16 inox", secao: null, qtd: fa });
return { pecas: U.pecas, membros: W, info: X };
}
function O(Q) {
var R = {}; Q.forEach(function (S) { if (S.volume_m3) R[S.material] = (R[S.material] || 0) + S.volume_m3; });
Object.keys(R).forEach(function (S) { R[S] = j(R[S], 3); }); return R;
}
var P = {
MATERIAIS: h,
T1: { padrao: s, parametros: u, geometria: v, fonte: w },
T2: { padrao: B, parametros: C, geometria: F, fonte: N, howeAparar: L, finkAparar: M, finkPaineis: E, FINK_PAINEL_MAX: D, FOLGA_HOWE: G, distPol: J, faixa: K, baiasContraventadas: m },
T7: { fonte: A },
volumePorMaterial: O, arange: l, linspace: n, rd: j
};
if (typeof module !== "undefined" && module.exports) module.exports = P;
else a.MadTipologias = P;
})(typeof window !== "undefined" ? window : this);
