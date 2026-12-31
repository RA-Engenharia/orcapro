/*RA:43cab2094487019b765dfe734184e94a:8fab25d1f5c638d1d9f672eff5d86e2f*/
(function (a) {
"use strict";
function b(L) { return typeof L === "number" && isFinite(L); }
function c(L, M) { if (L == null || L === "") return M; var N = Number(String(L).replace(",", ".")); return isFinite(N) ? N : M; }
function d(L) { return Array.isArray(L) ? L : []; }
function e(L) { return L == null ? "" : String(L); }
function f(L) { return L == null ? L : JSON.parse(JSON.stringify(L)); }
function g(L, M) { return b(L) ? (Math.round(L * Math.pow(10, M)) / Math.pow(10, M)).toFixed(M).replace(".", ",") : "—"; }
function h(L) { return Math.round(L * 1e4) / 1e4; }
var i = { faixa: "pista", acostamento: "pista", estacionamento: "pista", ciclovia: "ciclo", sarjeta: "sarjeta", meio_fio: "meio_fio", calcada: "calcada", canteiro: "canteiro" };
var j = { faixa: "Faixa de rolamento", acostamento: "Acostamento", estacionamento: "Estacionamento", ciclovia: "Ciclovia", sarjeta: "Sarjeta", meio_fio: "Meio-fio", calcada: "Calçada", canteiro: "Canteiro central" };
var k = { pista: "asfalto", ciclo: "asfalto", sarjeta: "concreto_liso_claro", meio_fio: "concreto_liso_claro", calcada: "concreto_natural_greige", canteiro: "grama" };
var l = "valor inicial de catálogo comum — confirmar com o padrão da prefeitura";
var m = {
guia_comum: { rotulo: "Guia comum (face vertical)", altura: 0.15, topo: 0.12, base: 0.12, raio: 0.02, embutido: 0.10, fonte: "altura 0,15 m: IPR-736 desenho 5.1, PDF p. 67 (guia-chapéu); topo, base e raio: " + l },
"MFC-01": { rotulo: "MFC-01 (DNIT, face inclinada)", altura: 0.15, topo: 0.06, base: 0.15, raio: 0.05, embutido: 0.10, fonte: "DNIT IPR-736 (5ª ed., 2018), desenho 1.10 (MFC-01), PDF p. 36; altura exposta lida do desenho (30 − 10 − 5)" },
"MFC-03": { rotulo: "MFC-03 (DNIT, face inclinada)", altura: 0.13, topo: 0.07, base: 0.12, raio: 0.03, embutido: 0.10, fonte: "DNIT IPR-736 (5ª ed., 2018), desenho 1.10 (MFC-03), PDF p. 36; altura exposta lida do desenho (25 − 10 − 2)" }
};
function n(L, M) {
L = L || {};
return { id: e(L.id) || ("c" + (M + 1)), nome: e(L.nome) || ("Camada " + (M + 1)), material: e(L.material), espessura: Math.max(0, c(L.espessura, 0)), excesso: Math.max(0, c(L.excesso, 0)) };
}
function o(L, M) {
L = L || {};
var N = i[L.tipo] ? L.tipo : "faixa", O = i[N], P = { tipo: N, nome: e(L.nome) || j[N], material: e(L.material) || k[O] };
if (N === "meio_fio") {
var Q = m[L.modelo] || null, R = Q || m.guia_comum;
P.modelo = Q ? L.modelo : "personalizado"; P.sentido = L.sentido === "desce" ? "desce" : "sobe";
P.altura = Math.max(0.01, c(L.altura, R.altura)); P.topo = Math.max(0.01, c(L.topo, R.topo)); P.base = Math.max(P.topo, c(L.base, R.base)); P.raio = Math.max(0, Math.min(c(L.raio, R.raio), P.altura * 0.9, P.topo * 0.9));
P.embutido = Math.max(0, c(L.embutido, R.embutido)); P.largura = P.base - 0;
P.rebaixo = L.rebaixo ? f(L.rebaixo) : undefined;
if (P.rebaixo === undefined) delete P.rebaixo;
return P;
}
if (N === "calcada") {
P.faixaServico = Math.max(0, c(L.faixaServico, 0.70)); P.faixaLivre = Math.max(0, c(L.faixaLivre, 1.50)); P.faixaAcesso = Math.max(0, c(L.faixaAcesso, 0));
P.largura = P.faixaServico + P.faixaLivre + P.faixaAcesso; P.caimento = c(L.caimento, 2);
return P;
}
P.largura = Math.max(0, c(L.largura, N === "canteiro" ? 1.5 : (N === "sarjeta" ? 0.40 : 3.0)));
if (N === "sarjeta") P.caimento = c(L.caimento, 5);
else if (N === "ciclovia") P.caimento = c(L.caimento, 2);
else if (L.caimento != null && L.caimento !== "") P.caimento = c(L.caimento, 2);
return P;
}
var p = { central: "tracejada", bordas: false, desgaste: true, traco: 4.0, vao: 6.0, largura: 0.10 };
function q(L) {
L = L || {}; var M = {};
M.central = L.central === "continua" || L.central === "dupla" || L.central === "nenhuma" ? L.central : (L.central === false ? "nenhuma" : p.central);
M.bordas = L.bordas == null ? p.bordas : !!L.bordas; M.desgaste = L.desgaste == null ? p.desgaste : !!L.desgaste;
M.traco = Math.max(0.5, Math.min(20, c(L.traco, p.traco))); M.vao = Math.max(0.5, Math.min(30, c(L.vao, p.vao))); M.largura = Math.max(0.05, Math.min(0.5, c(L.largura, p.largura)));
return M;
}
function r(L) {
L = L || {};
var M = L.espelhar !== false && L.espelhar !== 0;
var N = { id: e(L.id), nome: e(L.nome) || "Seção-tipo", fonte: e(L.fonte), espelhar: M, lado: d(L.lado).map(o),
camadas: d(L.camadas).map(n), camadasCalcada: d(L.camadasCalcada).map(n), fonteCamadas: e(L.fonteCamadas) };
N.ladoE = M ? N.lado.map(f) : d(L.ladoE).map(o);
N.sinalizacao = q(L.sinalizacao);
return N;
}
var s = [{ id: "rev", nome: "Revestimento", material: "CBUQ", espessura: 0.05 }, { id: "base", nome: "Base", material: "brita graduada", espessura: 0.15 }, { id: "sub", nome: "Sub-base", material: "macadame/solo-brita", espessura: 0.15 }, { id: "ref", nome: "Reforço do subleito", material: "solo selecionado", espessura: 0.20 }];
var t = [{ id: "pis", nome: "Piso de concreto", material: "concreto", espessura: 0.07 }, { id: "las", nome: "Lastro", material: "brita", espessura: 0.05 }];
var u = "espessuras iniciais " + l + " — dimensionar o pavimento (INF-9: método do DNER/CBR) antes de orçar";
var v = {
rua_local: {
id: "rua_local", nome: "Rua local (2 faixas, sarjeta, guia e calçadas)", espelhar: true,
fonte: "faixa 3,00 m: IPR-740 (travessias urbanas), p. 309 (mínimo em áreas restritas, 6,00 m de meio-fio a meio-fio); sarjeta ≥ 0,30 m: IPR-740, Tabela 70, p. 308; calçada: NBR 9050:2020 6.12.3, p. 74 (serviço ≥ 0,70 m recomendado, livre ≥ 1,20 m, caimento ≤ 3 %); caimento da pista, largura da sarjeta e queda: " + l,
lado: [{ tipo: "faixa", nome: "Faixa de rolamento", largura: 3.0 }, { tipo: "sarjeta", largura: 0.30, caimento: 8 }, { tipo: "meio_fio", modelo: "guia_comum", sentido: "sobe" }, { tipo: "calcada", faixaServico: 0.70, faixaLivre: 1.50, faixaAcesso: 0, caimento: 2 }],
camadas: s, camadasCalcada: t, fonteCamadas: u
},
coletora: {
id: "coletora", nome: "Via coletora (2 faixas + estacionamento, calçadas largas)", espelhar: true,
fonte: "faixa 3,30 m: IPR-740, Tabela 70, p. 308 (mínimo de via arterial 50-60 km/h, usado como valor inicial); estacionamento 2,20 m, sarjeta 0,40 m e demais medidas: " + l,
lado: [{ tipo: "faixa", largura: 3.30 }, { tipo: "estacionamento", largura: 2.20 }, { tipo: "sarjeta", largura: 0.40, caimento: 8 }, { tipo: "meio_fio", modelo: "guia_comum", sentido: "sobe" }, { tipo: "calcada", faixaServico: 0.90, faixaLivre: 1.80, faixaAcesso: 0, caimento: 2 }],
camadas: s, camadasCalcada: t, fonteCamadas: u, sinalizacao: { central: "tracejada", bordas: true }
},
avenida_canteiro: {
id: "avenida_canteiro", nome: "Avenida com canteiro central (2 + 2 faixas)", espelhar: true,
fonte: "faixas 3,50 m: IPR-740, Tabela 70, p. 308 (desejável, arterial 50-60 km/h); sarjeta ≥ 0,30 m: idem; calçada: NBR 9050:2020 6.12.3, p. 74; largura do canteiro e demais: " + l,
lado: [{ tipo: "canteiro", largura: 1.50 }, { tipo: "meio_fio", modelo: "guia_comum", sentido: "desce" }, { tipo: "faixa", largura: 3.50 }, { tipo: "faixa", largura: 3.50 }, { tipo: "sarjeta", largura: 0.50, caimento: 8 }, { tipo: "meio_fio", modelo: "guia_comum", sentido: "sobe" }, { tipo: "calcada", faixaServico: 0.90, faixaLivre: 2.10, faixaAcesso: 0, caimento: 2 }],
camadas: s, camadasCalcada: t, fonteCamadas: u, sinalizacao: { central: "nenhuma", bordas: true }
}
};
function w() { var L = {}; Object.keys(v).forEach(function (M) { L[M] = r(v[M]); }); return L; }
function x(L) { return i[L.tipo]; }
function y(L) {
var M = 0, N = -1, O;
for (O = 0; O < L.length; O++) if (x(L[O]) === "pista") N = O;
if (N < 0) return 0;
for (O = 0; O <= N; O++) M += L[O].tipo === "meio_fio" ? (L[O].sentido === "desce" ? L[O].base - L[O].topo : 0) : L[O].largura;
return M;
}
function z(L) {
var M = 0; L.forEach(function (N) { M += N.tipo === "meio_fio" ? (N.sentido === "desce" ? N.base - N.topo : N.base) : N.largura; }); return M;
}
function A(L, M) {
var N = r(L), O = null, P;
for (P = 0; P < N.lado.length && O == null; P++) if (x(N.lado[P]) === "pista" && N.lado[P].caimento != null) O = N.lado[P].caimento;
var Q = { larguraE: y(N.ladoE), larguraD: y(N.lado), caimento: O == null ? (M && M.caimento != null ? M.caimento : 2) : O };
if (M) { if (M.super) Q.super = M.super; if (M.superelevMax != null) Q.superelevMax = M.superelevMax; if (M.fonte) Q.fonte = M.fonte; }
return Q;
}
function B(L) {
var M = r(L), N = [], O = [];
function P(Q, R) {
var S = 0, T;
Q.forEach(function (U, V) {
if (x(U) === "pista") S++;
if (U.tipo === "calcada") {
if (U.faixaLivre < 1.20 - 1e-9) N.push(R + ": faixa livre da calçada " + g(U.faixaLivre, 2) + " m, abaixo do mínimo de 1,20 m (NBR 9050:2020 6.12.3, p. 74).");
if (U.caimento > 3 + 1e-9) N.push(R + ": caimento do passeio " + g(U.caimento, 1) + " %, acima de 3 % (NBR 9050:2020 6.12.1, p. 74).");
if (U.faixaAcesso > 0 && U.largura <= 2.00 + 1e-9) N.push(R + ": faixa de acesso só é possível em calçada com largura superior a 2,00 m (NBR 9050:2020 6.12.3 c, p. 74); a calçada tem " + g(U.largura, 2) + " m.");
if (U.faixaServico > 0 && U.faixaServico < 0.70 - 1e-9) N.push(R + ": faixa de serviço " + g(U.faixaServico, 2) + " m, abaixo dos 0,70 m recomendados (NBR 9050:2020 6.12.3 a, p. 74).");
}
if (U.tipo === "sarjeta" && U.largura < 0.30 - 1e-9) N.push(R + ": sarjeta " + g(U.largura, 2) + " m, abaixo de 0,30 m (IPR-740, Tabela 70, p. 308).");
if (U.tipo === "faixa" && U.largura < 3.0 - 1e-9) N.push(R + ": faixa de rolamento " + g(U.largura, 2) + " m, abaixo de 3,00 m (IPR-740, p. 308-309).");
if (U.tipo === "meio_fio" && U.modelo === "personalizado") O.push(R + ": meio-fio com medidas próprias — informar a fonte (padrão da prefeitura).");
});
if (!S) N.push(R + ": sem faixa de rolamento.");
}
P(M.lado, "Lado direito"); if (!M.espelhar) P(M.ladoE, "Lado esquerdo");
if (!M.camadas.length) O.push("Camadas do pavimento não informadas: sem volume por camada.");
else {
if (M.camadas.some(function (Q) { return !(Q.espessura > 0); })) O.push("Há camada sem espessura.");
if (M.fonteCamadas) O.push("Camadas: " + M.fonteCamadas);
else O.push("Camadas do pavimento sem fonte — informar o dimensionamento (INF-9).");
}
if (M.sinalizacao && (M.sinalizacao.central !== "nenhuma" || M.sinalizacao.bordas)) O.push("Sinalização horizontal: traço de " + M.sinalizacao.traco + " m, vão de " + M.sinalizacao.vao + " m e largura de " + M.sinalizacao.largura + " m são valores iniciais de desenho — conferir com o Manual de Sinalização Horizontal do CONTRAN antes de emitir o projeto.");
if (/catálogo comum/.test(M.fonte)) O.push("Medidas da seção com " + l + ".");
return { avisos: N, pendencias: O };
}
function C(L, M, N, O, P, Q, R) {
var S = [], T; for (T = 0; T <= R; T++) { var U = T / R, V = (1 - U) * (1 - U), W = 2 * U * (1 - U), X = U * U; S.push([V * L + W * N + X * P, V * M + W * O + X * Q]); } return S;
}
function D(L, M, N, O, P, Q, R) {
var S = 0, T = 0, U = [], V = -1, W, X = 0, Y = 0, Z = [];
P.forEach(function ($) { X += $.espessura; }); Q.forEach(function ($) { Y += $.espessura; });
for (W = 0; W < L.length; W++) if (x(L[W]) === "pista") V = W;
var _ = 0;
L.forEach(function ($, aa) {
var ba = x($), ca = { lado: O, el: aa, tipo: $.tipo, cls: ba, nome: $.nome, material: $.material };
if ($.tipo === "meio_fio") {
var da = [], ea = $.base, fa = $.topo, ga = $.altura, ha = $.raio, ia = $.sentido === "desce" ? -1 : 1;
if (ia > 0) {
var ja = ea - fa, ka = Math.atan2(ja, ga), la = Math.cos(ka), ma = Math.sin(ka);
da.push([0, 0]);
if (ha > 1e-6 && ga > ha * 1.2) { var na = C(ja - ma * ha, ga - la * ha, ja, ga, ja + ha, ga, 4); na.forEach(function (va) { da.push(va); }); }
else da.push([ja, ga]);
da.push([ea, ga]);
ca.degrau = true; ca.altura = ga; ca.raio = ha; ca.sub = da.map(function (va) { return [h(va[0]), h(va[1])]; });
ca.off0 = S; ca.y0 = T; ca.off1 = S + ea; ca.y1 = T + ga; ca.base = ea; ca.topo = fa; ca.embutido = $.embutido; ca.yf0 = T - $.embutido; ca.yf1 = T - $.embutido; ca.esp = 0;
S += ea; T += ga;
} else {
var oa = ea - fa;
da.push([0, 0]); if (ha > 1e-6 && ga > ha * 1.2) { var pa = C(-ha, 0, 0, 0, oa * ha / ga, -ha, 3); pa.forEach(function (va) { da.push(va); }); } da.push([oa, -ga]);
ca.degrau = true; ca.altura = ga; ca.sub = da.map(function (va) { return [h(va[0]), h(va[1])]; });
ca.off0 = S; ca.y0 = T; ca.off1 = S + oa; ca.y1 = T - ga; ca.base = ea; ca.topo = fa; ca.embutido = $.embutido; ca.yf0 = T - ga - $.embutido; ca.yf1 = T - ga - $.embutido; ca.esp = 0;
S += oa; T -= ga;
}
ca.sinal = ia; U.push(ca); return;
}
if ($.tipo === "calcada") {
var qa = [["servico", $.faixaServico], ["livre", $.faixaLivre], ["acesso", $.faixaAcesso]], ra = $.caimento / 100;
qa.forEach(function (va) {
if (!(va[1] > 1e-9)) return;
var wa = { lado: O, el: aa, tipo: "calcada", cls: "calcada", nome: "Calçada — faixa " + (va[0] === "servico" ? "de serviço" : (va[0] === "livre" ? "livre" : "de acesso")), faixa: va[0], material: $.material, off0: S, y0: T, off1: S + va[1], y1: T + ra * va[1], esp: Y };
wa.yf0 = wa.y0 - Y; wa.yf1 = wa.y1 - Y; U.push(wa); S += va[1]; T += ra * va[1];
});
return;
}
var sa = $.largura, ta, ua = ba === "pista" || ba === "sarjeta" ? X : 0;
if (ba === "pista") { ta = $.caimento != null && $.caimento !== undefined ? $.caimento / 100 : M; if (aa === V) sa += N; }
else if (ba === "sarjeta") ta = $.caimento / 100;
else if (ba === "ciclo") { ta = $.caimento / 100; ua = X; }
else ta = 0;
ca.off0 = S; ca.y0 = T; ca.off1 = S + sa; ca.y1 = T - ta * sa; ca.esp = ua; ca.yf0 = ca.y0 - ua; ca.yf1 = ca.y1 - ua; ca.i = ta;
if (ba === "pista" || ba === "sarjeta" || ba === "ciclo") { ca.camadas = true; }
U.push(ca); S += sa; T -= ta * sa;
});
return U;
}
function E(L, M, N) {
N = N || {};
var O = L && L.ladoE ? L : r(L);
var P = b(M.iE) ? M.iE : 0.02, Q = b(M.iD) ? M.iD : 0.02, R = b(M.cotaEixo) ? M.cotaEixo : 0;
var S = y(O.ladoE), T = y(O.lado);
var U = Math.max(0, (M.larguraE != null ? M.larguraE : S) - (N.larguraPistaE != null ? N.larguraPistaE : S));
var V = Math.max(0, (M.larguraD != null ? M.larguraD : T) - (N.larguraPistaD != null ? N.larguraPistaD : T));
var W = D(O.lado, Q, V, 1, O.camadas, O.camadasCalcada, N), X = D(O.ladoE, P, U, -1, O.camadas, O.camadasCalcada, N);
function Y(ea, fa) {
ea.forEach(function (ga) {
var ha = ga.off0, ia = ga.off1, ja = ga.y0, ka = ga.y1, la = ga.yf0, ma = ga.yf1;
if (ga.sub) ga.sub = ga.sub.map(function (na) { return [fa * (ha + na[0]), R + ja + na[1]]; });
if (fa > 0) { ga.off0 = ha; ga.off1 = ia; ga.y0 = R + ja; ga.y1 = R + ka; ga.yf0 = R + la; ga.yf1 = R + ma; }
else { ga.off0 = -ia; ga.off1 = -ha; ga.y0 = R + ka; ga.y1 = R + ja; ga.yf0 = R + ma; ga.yf1 = R + la; }
ga.larg = Math.abs(ia - ha);
});
return ea;
}
Y(W, 1); Y(X, -1);
var Z = X.slice().reverse().concat(W);
var _ = X.length ? X[X.length - 1].off0 : 0, $ = W.length ? W[W.length - 1].off1 : 0;
var aa = [];
function ba(ea, fa, ga, ha) { aa.push({ off: ea, y: fa, el: ga.el, lado: ga.lado, tipo: ga.tipo, cls: ga.cls, nome: ga.nome, material: ga.material, k: ha }); }
Z.forEach(function (ea) {
if (ea.sub) { (ea.lado > 0 ? ea.sub : ea.sub.slice().reverse()).forEach(function (fa, ga) { ba(fa[0], fa[1], ea, ga); }); }
else { ba(ea.off0, ea.y0, ea, 0); ba(ea.off1, ea.y1, ea, 1); }
});
var ca = []; aa.forEach(function (ea) { var fa = ca[ca.length - 1]; if (fa && Math.abs(fa.off - ea.off) < 1e-9 && Math.abs(fa.y - ea.y) < 1e-9) return; ca.push(ea); });
var da = { ok: true, sc: M, trechos: Z, pontos: ca, offE: _, offD: $, larguraTotal: $ - _, yEixo: R };
da.formacao = F(Z);
return da;
}
function F(L) {
var M = [];
L.forEach(function (O) { M.push({ off: O.off0, y: O.yf0, el: O.el }); M.push({ off: O.off1, y: O.yf1, el: O.el }); });
var N = []; M.forEach(function (O) { var P = N[N.length - 1]; if (P && Math.abs(P.off - O.off) < 1e-12 && Math.abs(P.y - O.y) < 1e-12) return; N.push(O); });
return N;
}
function G(L, M) {
var N = L.formacao, O;
if (M <= N[0].off) return N[0].y;
for (O = 0; O + 1 < N.length; O++) { var P = N[O], Q = N[O + 1]; if (M >= P.off - 1e-12 && M <= Q.off + 1e-12) { if (Q.off - P.off < 1e-12) continue; return P.y + (Q.y - P.y) * (M - P.off) / (Q.off - P.off); } }
return N[N.length - 1].y;
}
function H(L, M) {
var N = L && L.ladoE ? L : r(L);
var O = { revestimento: { A: 0, M: 0 }, calcada: { A: 0, M: 0 }, sarjeta: { A: 0, M: 0 }, canteiro: { A: 0, M: 0 }, ciclo: { A: 0, M: 0 }, meio_fio: { C: 0, M: 0 }, camadas: {}, camadasCalcada: {}, concretoMeioFio: { A: 0, M: 0 } };
function P(S, T, U) { var V = U - T; S.A += V; S.M += (U * U - T * T) / 2; }
M.trechos.forEach(function (S) {
var T = Math.min(S.off0, S.off1), U = Math.max(S.off0, S.off1);
if (S.cls === "pista") P(O.revestimento, T, U);
else if (S.cls === "calcada") P(O.calcada, T, U);
else if (S.cls === "sarjeta") P(O.sarjeta, T, U);
else if (S.cls === "canteiro") P(O.canteiro, T, U);
else if (S.cls === "ciclo") P(O.ciclo, T, U);
else if (S.cls === "meio_fio") {
var V = S.sinal > 0 ? T : U, W = (S.base + S.topo) / 2 * S.altura + S.base * S.embutido, X = S.sinal > 0 ? T + S.base / 2 : T + (S.base - S.topo) / 2 - S.topo / 2;
O.meio_fio.C += 1; O.meio_fio.M += V; O.concretoMeioFio.A += W; O.concretoMeioFio.M += W * X;
(O.meio_fio.faces = O.meio_fio.faces || []).push({ lado: S.lado, off: V, sentido: S.sinal });
}
});
var Q = [], R;
N.camadas.forEach(function (S) {
var T = 0, U = 0;
M.trechos.forEach(function (Z) { if (!Z.camadas) return; var _ = Math.min(Z.off0, Z.off1), $ = Math.max(Z.off0, Z.off1); T += ($ - _); U += ($ * $ - _ * _) / 2; });
var V = S.excesso;
if (V > 0) { var W = M.trechos.filter(function (Z) { return Z.camadas; }); if (W.length) { var X = Math.min.apply(null, W.map(function (Z) { return Z.off0; })), Y = Math.max.apply(null, W.map(function (Z) { return Z.off1; })); T += 2 * V; U += (X * X - (X - V) * (X - V)) / 2 + ((Y + V) * (Y + V) - Y * Y) / 2; } }
O.camadas[S.id] = { A: T * S.espessura, M: U * S.espessura, espessura: S.espessura, material: S.material, nome: S.nome };
});
N.camadasCalcada.forEach(function (S) {
O.camadasCalcada[S.id] = { A: O.calcada.A * S.espessura, M: O.calcada.M * S.espessura, espessura: S.espessura, material: S.material, nome: S.nome };
});
return O;
}
function I(L) {
var M = r(L); if (!L || !L.id) return null;
var N = { op: "infSecaoTipo", id: String(L.id), nome: M.nome.slice(0, 80), fonte: M.fonte.slice(0, 600), espelhar: M.espelhar, lado: M.lado, camadas: M.camadas, camadasCalcada: M.camadasCalcada, fonteCamadas: M.fonteCamadas.slice(0, 400), sinalizacao: M.sinalizacao };
if (!M.espelhar) N.ladoE = M.ladoE;
return N;
}
function J(L) {
var M = {}, N = [];
d(L).forEach(function (O) {
if (!O || typeof O.op !== "string") return;
if (O.op === "infSecaoTipo" && O.id != null) { if (!M[O.id]) N.push(String(O.id)); M[O.id] = O; }
else if (O.op === "infSecaoTipoApagar" && O.alvo != null) { delete M[O.alvo]; N = N.filter(function (P) { return P !== String(O.alvo); }); }
});
return N.filter(function (O) { return !!M[O]; }).map(function (O) { return r(M[O]); });
}
var K = { VERSAO: 2, SINAL_PADRAO: p, normSinal: q, TIPOS: i, ROTULO: j, MODELOS_MEIO_FIO: m, FONTE_INICIAL: l, normalizar: r, biblioteca: w, validar: B, larguraPista: y, larguraLado: z,
secaoParaVia: A, perfil: E, yFormacao: G, medidasSecao: H, opSecaoTipo: I, tiposDasOps: J, clone: f };
a.InfViaSecao = K;
if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
