/*RA:8f4a1ac94cf15790732779f5c66a1757:9a7c5ca2b0975fb3856a5d8c7294399d*/
(function (a) {
"use strict";
function b(H, I) { if (a[H]) return a[H]; if (typeof require === "function") { try { return require(I); } catch (J) {} } return null; }
function c(H) { return Array.isArray(H) ? H : []; }
function d(H, I) { var J = Number(H); return H != null && H !== "" && isFinite(J) ? J : I; }
function e(H, I) { return Number(H).toFixed(I == null ? 2 : I).replace(".", ","); }
function f(H) { return String(H == null ? "" : H).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function g(H, I) { return String(H).localeCompare(String(I), "pt-BR", { numeric: true }); }
function h() { var H = b("ConcPranchas", "./concpranchas.js"); return H && H._i; }
function i() { return b("AlvFundacaoDet", "./alvfundacaodet.js"); }
function j() { return b("ConcDetalhe", "./concdetalhe.js"); }
function k(H) { return String(Math.round(H * 100) / 100).replace(".", ","); }
var l = 900;
function m(H, I) { var J = j(); H.forEach(function (K, L) { K.id = "N" + (L + 1); K.elemento = I; K.totalM = K.qtd * K.comprimentoCm / 100; K.kg = K.totalM * J.massaLinear(K.phi); }); return H; }
function n(H) {
var I = b("AlvCaderno", "./alvcaderno.js"), J = {}, K = [], L = { VG: 0, CV: 0, VC: 0 }; if (!I || !j()) return K;
c(H && H.pavs).forEach(function (N) {
N.paredes.slice().sort(function (O, P) { return g(O.nome, P.nome); }).forEach(function (O) {
c(O.pag.vergas).forEach(function (P) {
P.marca = null; var Q = P.modo === "concreto"; if (P.modo !== "canaleta" && !Q) return;
var R = P.tipo === "verga" ? I.vergaDe(H, N, O, P) : null; if (Q && (!R || !R.viga)) return; if (R && !R.ok) return;
var S = c(O.entrada.vaos)[P.vao] || P, T = Math.round((P.x1 - P.x0) * 100), U = Math.round((S.x0 - P.x0) * 100), V = Math.round((P.x1 - S.x1) * 100), W = R && R.fiadas ? R.fiadas : 1, X = Q ? "VC" : (P.tipo === "verga" ? "VG" : "CV");
var Y = [X, O.familia, T, U, V, Q ? R.viga.arm : [W, R && R.barras ? R.barras.texto : "", R && R.estribo ? R.estribo.texto : ""].join()].join("|"), Z = J[Y];
if (!Z) { Z = J[Y] = Q ? p(R, U, V) : q(O, P, R, W, T, U, V); Z.nome = X + (++L[X]); Z.onde = []; Z.vezes = 0; Z.grupo = X; m(Z.posicoes, "verga " + Z.nome); K.push(Z); }
Z.vezes++; var _ = O.nome + (H.pavs.length > 1 ? " (" + N.nome + ")" : ""); if (Z.onde.indexOf(_) < 0) Z.onde.push(_); P.marca = Z.nome;
});
});
});
var M = { VC: 0, VG: 1, CV: 2 }; K.sort(function (N, O) { return M[N.grupo] - M[O.grupo] || g(N.nome, O.nome); });
K.forEach(function (N) { N.legenda = "(" + N.vezes + "x) " + N.onde.slice(0, 5).join(", ") + (N.onde.length > 5 ? " +" + (N.onde.length - 5) : ""); });
return K;
}
function o(H) { return JSON.parse(JSON.stringify(H)); }
function p(H, I, J) {
var K = o(H.viga.v), L = K.larg.esq / 2, M = K.L + K.larg.dir / 2; K.contorno = { x0: -L, x1: M }; K.apoiosMeio = [{ x: 0, larg: K.larg.esq, nome: "" }, { x: K.L, larg: K.larg.dir, nome: "" }]; K.cotas = [-L, L, K.L - K.larg.dir / 2, M]; K.b = Math.round(K.b * 10) / 10; K.cortes = [["A", L + (K.L - K.larg.esq / 2 - K.larg.dir / 2) * 0.25]]; K.esc = 25; K.fck = H.viga.fck; K.titulo = "Viga de concreto"; void I; void J; return K;
}
function q(H, I, J, K, L, M, N) {
var O = Math.round(H.l * 1000) / 10, P = 20 * K - 1, Q = J && J.barras ? J.barras : { n: 2, fi: 8 }, R = [{ tipo: "positiva-corrida", nome: "Ferro da canaleta", phi: Q.fi, aco: "CA-50", qtd: Q.n, comprimentoCm: L - 4, trecho: [2, L - 2], ganchos: [] }], S = J && J.estribo;
if (J && J.ancoragem && J.ancoragem.dobra) { var T = Math.max(5, Math.min(Math.ceil(0.85 * Q.fi), P - 7)); R[0].comprimentoCm = L - 4 + 2 * T; R[0].ganchos = [{ angulo: 90, pontaCm: T }, { angulo: 90, pontaCm: T }]; }
if (J && J.pele && J.pele.n > 0) R.push({ tipo: "pele", nome: "Ferro do meio da altura", phi: J.pele.fi, aco: "CA-50", qtd: J.pele.n, comprimentoCm: L - 4, trecho: [2, L - 2], ganchos: [] });
if (S) { var U = Math.round(S.s * 1000) / 10, V = Math.floor((L - 10) / U + 1e-6) + 1; R.push({ tipo: "estribo", nome: "Estribo de um ramo", phi: S.fi, aco: S.fi <= 5 ? "CA-60" : "CA-50", qtd: V, comprimentoCm: 20 * K + 5, s: U, zonas: [{ nome: "verga inteira", x0: 5, len: (V - 1) * U, n: V }], ganchos: [{ angulo: 90, pontaCm: 5 }, { angulo: 90, pontaCm: 5 }] }); }
var W = I.tipo === "verga"; return { b: O, h: P, L: L, cob: 3, larg: { esq: 0, dir: 0 }, posicoes: R, entrada: { phiEstribo: S ? S.fi : 5 }, forma: "umRamo", contorno: { x0: 0, x1: L }, apoiosMeio: W ? [{ x: M / 2, larg: M, nome: "" }, { x: L - N / 2, larg: N, nome: "" }] : [], cotas: [0, M, L - N, L], cortes: [["A", M + (L - M - N) * 0.25]], esc: 25, fiadas: K, titulo: W ? "Verga em canaleta" : "Contraverga em canaleta" };
}
var r = 0.5;
function s(H, I, J, K) {
var L = h(), M = H.E.T, N = r, O = I.A * N, P = I.B * N, Q = I.h * N, R = I.cob * N, S = J + 4, T = K + 5, U = I.nomes.length > 1 ? "BLOCOS " + I.nomes.join(", ") : "BLOCO " + I.nome, V = I.posicoes, W = [], X = "";
U.split(" ").forEach(function (pa) { if ((X + " " + pa).length > 46) { W.push(X); X = pa; } else X = X ? X + " " + pa : pa; }); W.push(X);
W.forEach(function (pa, qa) { H.texto(J, T + qa * 5.4, pa, 4, { peso: 0.18, attr: qa ? "" : ' data-bloco-nome="' + I.nome + '"' }); }); T += W.length * 5.4 - 1;
H.texto(J, T, "(" + I.nomes.length + "x) " + Math.round(I.A) + " x " + Math.round(I.B) + " x " + Math.round(I.h) + " cm, " + I.estacas + (I.estacas > 1 ? " estacas Ø" + Math.round(I.dE) + " a cada " + Math.round(I.e) : " estaca Ø" + Math.round(I.dE)) + " · ESC 1:20", M.barra); T += 12;
var Y = S + 8, Z = I.estacas > 1 ? [-I.e / 2, I.e / 2] : [0], _ = V.filter(function (pa) { return pa.tipo === "principal"; })[0], $ = V.filter(function (pa) { return pa.tipo === "superior"; })[0], aa = V.filter(function (pa) { return pa.tipo === "deitado"; })[0], ba = V.filter(function (pa) { return pa.tipo === "empe"; })[0], ca = V.filter(function (pa) { return pa.tipo === "empe2"; })[0], da, ea, fa, ga = I.ferroEstaca, ha = ga ? 15 : 7;
H.abreBloco(I.nome + "-PLANTA", 20, Y - 8, T - 8, O + 20, P + 14);
H.ret(Y, T, O, P, "EST-ARM-CONTORNO"); Z.forEach(function (pa) { H.circ(Y + O / 2 + pa * N, T + P / 2, I.dE / 2 * N, "EST-OCULTA"); if (ga) H.bit(ga.phi); if (ga) for (da = 0; da < ga.n; da++) { ea = b("EstacaGaiola", "./estacagaiola.js").ini(ga.n) + 2 * Math.PI * da / ga.n; H.ponto(Y + O / 2 + (pa + Math.cos(ea) * ga.raio) * N, T + P / 2 + Math.sin(ea) * ga.raio * N, 0.6); } H.bit(); }); H.bit(aa && aa.phi); H.ret(Y + R, T + R, O - 2 * R, P - 2 * R, "EST-ARM-ESTRIBO");
if (_) { H.bit(_.phi); var ia = Math.min(I.dE, I.B - 2 * I.cob - 2) * N; for (da = 0; da < _.qtd; da++) { fa = T + P / 2 - ia / 2 + (_.qtd > 1 ? ia * da / (_.qtd - 1) : ia / 2); H.linha(Y + R + 0.5, fa, Y + O - R - 0.5, fa, "EST-ARM-LONG-ELEV"); } }
else { H.bit(ba.phi); for (da = 1; da < ba.qtd - 1; da++) { ea = Y + R + (O - 2 * R) * da / (ba.qtd - 1); H.linha(ea, T + R, ea, T + P - R, "EST-ARM-ESTRIBO"); } for (da = 1; da < ca.qtd - 1; da++) { ea = T + R + (P - 2 * R) * da / (ca.qtd - 1); H.linha(Y + R, ea, Y + O - R, ea, "EST-ARM-ESTRIBO"); } }
H.bit(); H.cota(Y, T + P, Y + O, T + P, -5, String(Math.round(I.A))); H.cota(Y + O, T, Y + O, T + P, 5, String(Math.round(I.B))); if (I.estacas > 1) H.cota(Y + O / 2 - I.e / 2 * N, T, Y + O / 2 + I.e / 2 * N, T, 4, String(Math.round(I.e)));
H.fechaBloco(); H.texto(Y + O / 2, T + P + 11, "PLANTA", M.barra, { al: "C", cam: "EST-TITULO" }); T += P + 18;
H.abreBloco(I.nome + "-CORTE", 20, Y - 8, T - 4, O + 20, Q + 9 + ha);
Z.forEach(function (pa) { var qa = Y + O / 2 + (pa - I.dE / 2) * N; H.poli([[qa, T + Q + ha], [qa, T + Q - (I.h - I.d) * N * 0.6], [qa + I.dE * N, T + Q - (I.h - I.d) * N * 0.6], [qa + I.dE * N, T + Q + ha]], "EST-FORMA-VISTA", false);
if (ga) { ea = ga.raio * N * (ga.n === 4 ? 0.7071 : 1); H.bit(ga.phi); [-ea, ea].forEach(function (sa) { var ta = Y + O / 2 + pa * N + sa; H.linha(ta, T + Q - ga.sobe * N, ta, T + Q + ha, "EST-ARM-LONG"); }); if (ga.diam) { H.bit(ga.phiE); ea = ga.diam / 2 * N; for (var ra = 0; ra * ga.s * N < ha - 1; ra++) H.linha(Y + O / 2 + pa * N - ea, T + Q + 0.8 + ra * ga.s * N, Y + O / 2 + pa * N + ea, T + Q + 0.8 + (ra + (ga.gaiola === "espiral" ? 0.5 : 0)) * ga.s * N, "EST-ARM-ESTRIBO"); } H.bit(); } });
H.ret(Y, T, O, Q, "EST-ARM-CONTORNO");
H.bit(ba.phi); for (da = 0; da < ba.qtd; da++) { ea = Y + R + (O - 2 * R) * da / (ba.qtd - 1); H.linha(ea, T + R, ea, T + Q - R, "EST-ARM-ESTRIBO"); }
H.bit(aa.phi); for (da = 0; da < aa.qtd; da++) { ea = T + R + 1.2 + (Q - 2 * R - 2.4) * (aa.qtd > 1 ? da / (aa.qtd - 1) : 0.5); H.linha(Y + R, ea, Y + O - R, ea, "EST-ARM-ESTRIBO"); }
H.bit(_ ? _.phi : ba.phi); if (_) { fa = T + I.d * N; var ja = _.ganchos[0].pontaCm * N; H.poli([[Y + R + 0.7, fa - ja], [Y + R + 0.7, fa], [Y + O - R - 0.7, fa], [Y + O - R - 0.7, fa - ja]], "EST-ARM-LONG", false); } else H.linha(Y + R, T + Q - R, Y + O - R, T + Q - R, "EST-ARM-ESTRIBO"); if ($) { H.bit($.phi); H.linha(Y + R + 0.7, T + R + 0.6, Y + O - R - 0.7, T + R + 0.6, "EST-ARM-LONG-ELEV"); } H.bit();
H.cota(Y + O, T, Y + O, T + Q, 5, String(Math.round(I.h))); H.fechaBloco(); if (ga) H.texto(Y + O / 2, T + Q + ha + 3.4, "O ferro desce " + Math.round(ga.desce) + " cm na estaca", M.estriboTrecho, { al: "C", cam: "EST-COTA" }); H.texto(Y + O / 2, T + Q + ha + (ga ? 8 : 5), "CORTE", M.barra, { al: "C", cam: "EST-TITULO" }); var ka = T + Q + ha + (ga ? 12 : 9);
var la = Y + O + 17, ma = 0, na = K + 5 + W.length * 5.4 + 7;
V.forEach(function (pa) {
var qa = Math.round(pa.qtd) + " Ø " + L.fmtG(pa.phi) + " N" + pa.id.replace(/^N/, "") + (pa.s ? " C/" + L.fmtG(pa.s) : "") + " C=" + Math.round(pa.comprimentoCm), ra = L.larguraRotulo(H.E, qa, M.barra), sa = 0.3, ta, ua = ' data-pos="' + pa.id + '" data-elem="' + f(pa.elemento) + '" data-qtd="' + pa.qtd + '" data-phi="' + L.fmtG(pa.phi) + '" data-c="' + Math.round(pa.comprimentoCm) + '"';
H.texto(la, na, pa.nome, M.estriboTrecho); H.texto(la, na + 3.8, qa, M.barra, { attr: ua }); na += 6.4; H.bit(pa.phi);
if (pa.dim) { ta = pa.dim[0] * sa; var va = pa.dim[1] * sa; H.poli([[la + 3, na + 3], [la, na], [la + ta, na], [la + ta, na + va], [la, na + va], [la, na]], "EST-ARM-ESTRIBO", false); H.texto(la + ta / 2, na + va + 3, L.fmtG(Math.round(pa.dim[0])), M.estriboTrecho, { al: "C", cam: "EST-COTA" }); H.texto(la + ta + 1.4, na + va / 2 + 0.8, L.fmtG(Math.round(pa.dim[1])), M.estriboTrecho, { cam: "EST-COTA" }); na += va + 8; ta += 8; }
else if (pa.diam) { ta = pa.diam * sa; H.circ(la + ta / 2, na + ta / 2, ta / 2, "EST-ARM-ESTRIBO"); H.texto(la + ta + 1.4, na + ta / 2 + 0.8, "Ø" + L.fmtG(Math.round(pa.diam)), M.estriboTrecho, { cam: "EST-COTA" }); na += ta + 6; ta += 10; }
else { ta = Math.min(pa.reto * sa, 42); var wa = pa.ganchos.length ? pa.ganchos[0].pontaCm * sa : 0; H.poli(wa ? [[la, na], [la, na + wa], [la + ta, na + wa], [la + ta, na]] : [[la, na], [la + ta, na]], "EST-ARM-LONG", false); H.texto(la + ta / 2, na + wa + 3, L.fmtG(Math.round(pa.reto)), M.estriboTrecho, { al: "C", cam: "EST-COTA" }); if (wa) H.texto(la + ta + 1.4, na + wa / 2 + 0.8, L.fmtG(pa.ganchos[0].pontaCm), M.estriboTrecho, { cam: "EST-COTA" }); na += wa + 8; ta += 8; }
H.bit(); ma = Math.max(ma, ta, ra, L.larguraRotulo(H.E, pa.nome, M.estriboTrecho));
});
var oa = Math.max.apply(null, W.map(function (pa) { return L.larguraRotulo(H.E, pa, 4); })); return { w: Math.max(la + ma + 4 - J, oa + 4), h: Math.max(ka, na) - K };
}
function t(H, I, J, K, L, M, N) {
var O = h(), P = H.E.T, Q = I.contorno, R = Q.map(function (fa) { return fa[0]; }), S = Q.map(function (fa) { return fa[1]; }), T = Math.min.apply(null, R), U = Math.min.apply(null, S), V = Math.max.apply(null, R) - T, W = Math.max.apply(null, S) - U, X = [20, 25, 50, 75, 100, 125, 150, 200, 250].filter(function (fa) { return V * 1000 / fa <= L - 34 && W * 1000 / fa <= M - 40; })[0] || 300, Y = 1000 / X, Z = J + 10, _ = K + 18, $ = I.giro * Math.PI / 180, aa = Math.cos($), ba = Math.sin($);
function ca(fa, ga) { return [Z + ((fa * aa - ga * ba) / 100 - T) * Y, _ + ((fa * ba + ga * aa) / 100 - U) * Y]; }
H.texto(J, K + 5, N ? "RADIER: FERRO DE BAIXO" : "RADIER: FERRO DE CIMA", 5, { peso: 0.18 }); H.texto(J, K + 9.5, "ESC 1:" + X, P.estriboTrecho);
H.abreBloco("RADIER-" + (N ? "INF" : "SUP"), X, Z - 6, _ - 6, V * Y + 20, W * Y + 20); H.poli(Q.map(function (fa) { return [Z + (fa[0] - T) * Y, _ + (fa[1] - U) * Y]; }), "EST-ARM-CONTORNO", true);
var da = I.faixas.filter(function (fa) { return (fa.camada.charAt(0) === "i") === !!N; }).sort(function (fa, ga) { return ga.n * ga.C - fa.n * fa.C; });
da.slice(0, 16).forEach(function (fa) {
var ga = fa.k ? 0.36 : 0.68, ha = fa.v0 + (fa.v1 - fa.v0) * ga, ia = fa.s[0] + (fa.s[1] - fa.s[0]) * (fa.k ? 0.30 : 0.62), ja = fa.k ? ca(fa.s[0], ha) : ca(ha, fa.s[0]), ka = fa.k ? ca(fa.s[1], ha) : ca(ha, fa.s[1]), la = fa.k ? ca(ia, fa.v0) : ca(fa.v0, ia), ma = fa.k ? ca(ia, fa.v1) : ca(fa.v1, ia), na = Math.atan2(ka[1] - ja[1], ka[0] - ja[0]) * 180 / Math.PI, oa = Math.sqrt(Math.pow(ka[0] - ja[0], 2) + Math.pow(ka[1] - ja[1], 2)) || 1, pa = (ka[1] - ja[1]) / oa, qa = -(ka[0] - ja[0]) / oa;
if (na > 90.01 || na < -89.99) { na += na > 0 ? -180 : 180; pa = -pa; qa = -qa; }
H.bit(fa.phi); H.linha(ja[0], ja[1], ka[0], ka[1], "EST-ARM-LONG"); H.bit(); if (fa.n > 1) { H.linha(la[0], la[1], ma[0], ma[1], "EST-COTA"); [la, ma].forEach(function (va) { H.ponto(va[0], va[1], 0.5); }); }
var ra = fa.n * fa.partes + " Ø " + O.fmtG(fa.phi) + " N" + (fa.pos ? fa.pos.id.replace(/^N/, "") : "") + " C/" + O.fmtG(fa.pos ? fa.pos.s : 0) + " C=" + fa.C + (fa.partes > 1 ? " (" + fa.partes + " peças, emenda de " + fa.l0 + ")" : ""), sa = (fa.k ? 0.49 : 0.80), ta = ja[0] + (ka[0] - ja[0]) * sa + pa * 1.2, ua = ja[1] + (ka[1] - ja[1]) * sa + qa * 1.2; if (O.larguraRotulo(H.E, ra, P.barra) < oa * 0.75) H.texto(ta, ua, ra, P.barra, { al: "C", rot: na });
});
var ea = I.posicoes.filter(function (fa) { return fa.tipo === "arranque"; }); if (!N && ea.length) {
H.bit(ea[0].phi); c(I.esperas).forEach(function (fa) { H.circ(Z + (fa[0] - T) * Y, _ + (fa[1] - U) * Y, 0.9, "EST-ARM-LONG"); });
H.circ(Z + 1.5, _ + W * Y + 14, 0.9, "EST-ARM-LONG"); H.bit(); H.texto(Z + 5, _ + W * Y + 14.8, "Espera do graute, no furo da 1ª fiada: " + ea.map(function (fa) { return fa.qtd + " Ø " + O.fmtG(fa.phi) + " " + fa.id + " C=" + fa.comprimentoCm; }).join("; "), P.estriboTrecho);
}
H.cota(Z, _ + W * Y, Z + V * Y, _ + W * Y, -7, String(Math.round(V * 100))); H.cota(Z + V * Y, _, Z + V * Y, _ + W * Y, 7, String(Math.round(W * 100))); H.fechaBloco();
return { w: V * Y + 34, h: W * Y + 40 };
}
function u(H) {
var I = {}; c(H && H.pavs).forEach(function (J) { if (J.i !== 0) return; J.paredes.forEach(function (K) { var L = K.g && K.g.cfg; I[K.id] = c(K.pts).filter(function (M) { return !(M.q && M.q.semFerro) && !c(K.entrada.vaos).some(function (N) { return d(N.y0, 0) < 0.05 && M.s > N.x0 && M.s < N.x1; }); }).map(function (M) { return { s: M.s, ch: M.q ? Math.round(M.q.x * 50) + "|" + Math.round(M.q.z * 50) : null, n: (M.q && M.q.n) || (L && L.barras) || 1, fi: (M.q && M.q.fi) || (L && L.bitola) || 10 }; }); }); });
return I;
}
function v(H, I, J, K) { return I.tipoPeca === "estaca" ? b("EstacaGaiola", "./estacagaiola.js").desenha(H, I, J, K, { fmtG: h().fmtG, larguraRotulo: h().larguraRotulo, esc: f }) : I.tipoPeca === "bloco" ? s(H, I, J, K) : h().blocoViga(H, null, I, J, K); }
function w(H, I) { var J = v(h().novoD(H, null), I, 0, 0); return { w: J.w, h: J.h, des: function (K, L, M) { v(K, I, L, M); } }; }
function x(H, I) {
var J = h(), K = [], L = [], M = 0, N = J.tabelaDe(I, null), O = H.T; function P(S, T) { var U = J.tabelaDe(S, null), V = J.novoD(H, null).tabela(0, 0, U.cols, U.linhas, {}); K.push({ w: V.w, h: V.h + 7, des: function (W, X, Y) { W.texto(X, Y + 4, T, O.tabelaCab, { peso: 0.14 }); W.tabela(X, Y + 6, U.cols, U.linhas, {}); } }); }
I.forEach(function (S) { var T = S.posicoes.length + 1; if (M + T > 62 && L.length) { P(L, "LISTA DE FERROS"); L = []; M = 0; } L.push(S); M += T; }); if (L.length) P(L, "LISTA DE FERROS" + (K.length ? " (CONTINUAÇÃO)" : ""));
var Q = J.novoD(H, null).tabela(0, 0, N.resumoCols, N.resumoLinhas, {}), R = Math.max(Q.w, 62); K.push({ w: R, h: Q.h + 22, des: function (S, T, U) { S.texto(T, U + 4, "RESUMO DE AÇO", O.tabelaCab, { peso: 0.14 }); S.tabela(T, U + 6, N.resumoCols, N.resumoLinhas, {}); S.texto(T, U + Q.h + 11, "Aço: " + Math.round(N.totalKg) + " kg, sem perda", O.tabela); if (N.volM3 > 0) S.texto(T, U + Q.h + 15.5, "Concreto: " + e(N.volM3, 2) + " m³", O.tabela); } });
return K;
}
function y(H, I, J, K, L, M) {
var N = h(); if (!N || !J.length) return []; var O = N.estilo(null), P = b("Prancha", "./prancha.js"), Q = P.geometria(M || "A1", "paisagem", "RA").area, R = J.map(function (U) { return w(O, U); }).concat(x(O, K)), S = { w: Q.w - 8, h: Q.h - 24 }, T = N.distribuir(R, S, 12);
return T.map(function (U, V) {
return { id: H + (V ? "-" + (V + 1) : ""), titulo: I, novoD: function (W) { return N.novoD(N.estilo(null), W ? [] : null); }, fn: function (W) {
var X = W.D; X.texto(W.geo.area.x + 4, W.geo.area.y + 7, I + (T.length > 1 ? " (" + (V + 1) + "/" + T.length + ")" : ""), X.E.T.titulo, { peso: 0.2, cam: "EST-TITULO" }); if (L) X.texto(W.geo.area.x + 4, W.geo.area.y + 12, L, 2.5);
U.itens.forEach(function (Y) { Y.it.des(X, W.geo.area.x + 4 + Y.x, W.geo.area.y + 20 + Y.y); }); N.legendaBitolas(X, W.geo.area.x + 4, W.geo.area.y + 16.6, W.geo.area.w - 8); return { escala: "INDICADA" }; } };
});
}
function z(H, I) {
if (!H || !H.ok || !h()) return []; var J = i(), K = J.elementos(H), L = [], M = "Medidas em centímetros. Cobrimento de " + e((H.vigas[0] || H.sapatas[0] || H.radier).cob, 0) + " cm.";
if (H.radier) { var N = h(), O = x(N.estilo(null), K); return [{ id: "arm-radier", titulo: "ARMAÇÃO DO RADIER", novoD: function (R) { return N.novoD(N.estilo(null), R ? [] : null); }, fn: function (R) { var S = R.geo.area, T = R.D, U = Math.max.apply(null, O.map(function (X) { return X.w; })) + 6, V = (S.w - U - 8) / 2, W = S.y + 6; t(T, H.radier, S.x + 4, S.y + 4, V, S.h - 8, true); t(T, H.radier, S.x + 4 + V, S.y + 4, V, S.h - 8, false); O.forEach(function (X) { X.des(T, S.x + S.w - U, W); W += X.h + 8; }); N.legendaBitolas(T, S.x + S.w - U, W, U - 4); return { escala: "INDICADA" }; } }]; }
if (H.vigas.length && H.blocos.length) { var P = M + " A barra que passa de 12 m vai emendada onde o desenho mostra. No bloco e na estaca, as quantidades do desenho são de um; na lista, de todos os iguais.", Q = y("arm-vb", "ARMAÇÃO DAS VIGAS BALDRAMES, BLOCOS E ESTACAS", H.vigas.concat(H.blocos, c(H.estacas)), K, P, I); if (Q.length === 1) return Q; }
if (H.vigas.length) L = L.concat(y("arm-vb", "ARMAÇÃO DAS VIGAS BALDRAMES", H.vigas, K.filter(function (R) { return !/^(BLOCOS|ESTACAS)/.test(R.titulo); }), M + " A barra que passa de 12 m vai emendada onde o desenho mostra.", I));
if (H.sapatas.length) L = L.concat(y("arm-sc", "ARMAÇÃO DAS SAPATAS CORRIDAS", H.sapatas, K, M + " Nos cantos, o ferro corrido entra 45 diâmetros na sapata que cruza.", I));
if (H.blocos.length) L = L.concat(y("arm-bl", "ARMAÇÃO DOS BLOCOS E DAS ESTACAS", H.blocos.concat(c(H.estacas)), K.filter(function (R) { return /^(BLOCOS|ESTACAS)/.test(R.titulo); }), M + " As quantidades no desenho são de um bloco ou de uma estaca; na lista, de todos os iguais.", I));
return L;
}
function A(H) { return i().peso(H); }
function B(H) { return H.map(function (I) { return { titulo: I.nome + " " + String(I.b).replace(".", ",") + "/" + I.h + " (" + I.vezes + "x)", posicoes: I.posicoes.map(function (J) { var K = o(J); K.qtd *= I.vezes; K.totalM *= I.vezes; K.kg *= I.vezes; return K; }), vol: I.grupo === "VC" ? I.b * I.h * (I.contorno.x1 - I.contorno.x0) / 1e6 * I.vezes : 0, ref: I.nome }; }); }
function C(H, I) { return y("arm-vg", H.some(function (J) { return J.grupo === "VC"; }) ? "VERGAS, CONTRAVERGAS E VIGAS DE CONCRETO" : "VERGAS E CONTRAVERGAS", H, B(H), "Medidas em centímetros. As quantidades no desenho são de uma peça; na lista, de todas as iguais. O volume de concreto é só o das vigas de concreto.", I); }
function D(H, I) {
var J = h(); if (!J) return ""; I = I || {}; var K = J.estilo(null), L = J.novoD(K, []), M = H; if (H.tipoPeca !== "bloco" && H.tipoPeca !== "estaca") { M = {}; Object.keys(H).forEach(function (R) { M[R] = H[R]; }); M.compacto = true; M.legenda = null; if (!M.esc && M.L > l) M.esc = 75; }
var N = v(L, M, 4, 4), O = N.w + 8, P = N.h + 8; if (I.caixas) I.caixas.push(L.caixas);
var Q = 0; c(L.caixas).forEach(function (R) { c(R.p).forEach(function (S) { if (S[1] > Q) Q = S[1]; }); }); if (Q > 20 && Q + 2 < P) P = Q + 2;
O = Math.max(O, 72); P += J.legendaBitolas(L, 8, P + 4, O - 12) + 3;
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + e(O, 1).replace(",", ".") + " " + e(P, 1).replace(",", ".") + '" style="width:' + Math.round(O) + 'mm;max-width:100%;height:auto;display:block" font-family="Arial,Helvetica,sans-serif" role="img" aria-label="Armação de ' + f(H.nome) + '"><rect width="' + Math.ceil(O) + '" height="' + Math.ceil(P) + '" fill="#fff"/>' + L.svg() + "</svg>";
}
function E(H, I) { var J = h(); if (!J) return ""; var K = J.novoD(J.estilo(null), null), L = t(K, H, 4, 2, 250, 210, I), M = L.w + 6, N = L.h + 4; N += J.legendaBitolas(K, 6, N, M - 12) + 1; return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + Math.ceil(M) + " " + Math.ceil(N) + '" style="width:100%;height:auto;display:block" font-family="Arial,Helvetica,sans-serif" role="img" aria-label="Ferro ' + (I ? "de baixo" : "de cima") + ' do radier"><rect width="' + Math.ceil(M) + '" height="' + Math.ceil(N) + '" fill="#fff"/>' + K.svg() + "</svg>"; }
function F(H, I) {
var J = h(); if (!J || !H.length) return ""; var K = J.tabelaDe(H, null), L = []; H.forEach(function (M) { M.posicoes.forEach(function (N, O) { L.push([O ? "" : "<b>" + I.esc(M.titulo) + "</b>", N.id, I.esc(N.nome || ""), "Ø " + k(N.phi), String(N.qtd), String(Math.round(N.comprimentoCm)), I.f(N.totalM, 1), I.f(N.kg, 1)]); }); });
return I.tab(["Peça", "Pos.", "Ferro", "Bitola (mm)", "Qtd.", "Comprimento (cm)", "Total (m)", "Peso (kg)"], L, [4, 5, 6, 7]) + I.tab(["Resumo por bitola", "Aço", "Comprimento (m)", "Peso (kg)"], c(K.tabelaAco.resumo).map(function (M) { return ["Ø " + k(M.phi) + " mm", I.esc(M.aco), I.f(M.comprimentoM, 1), I.f(M.kg, 1)]; }).concat([["<b>Total, sem perda</b>", "", "", "<b>" + I.f(K.totalKg, 1) + "</b>"]]), [2, 3]);
}
var G = { itensTabela: x, vergas: n, esperas: u, elemVergas: B, folhasFundacao: z, pesoFund: A, folhasVergas: C, svg: D, svgRadier: E, tabela: F, bloco: s };
a.AlvArmacao = G;
if (typeof module !== "undefined" && module.exports) module.exports = G;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
