/*RA:98e9c5f7e74f4696cff2339af28907a8:13d188a57c44974d563d45cb132e2db7*/
(function (a) {
"use strict";
var b = Math.PI / 180;
var c = {
ladoMax: 4900,
margemPadrao: 500,
margemMax: 3000,
tilesPorNivel: 64,
ladoTilesMax: 16,
lote: 48,
vertMax: 240,
pontosRelevo: 4800,
pixelRelevo: 30
};
var d = [150, 500];
var e = [18, 17, 16];
var f = [4, 10, 25];
function g() { return a.IcarGeo || (typeof require === "function" ? require("./icargeo.js") : null); }
function h() { return a.InfRelevoMata || (typeof require === "function" ? require("./infrelevomata.js") : null); }
function i() { return a.IcarEntorno || (typeof require === "function" ? require("./icarentorno.js") : null); }
function j(N) { return typeof N === "number" && isFinite(N); }
function k(N) { return Math.round(N * 10) / 10; }
function l(N) { return Math.round(N * 100) / 100; }
function m(N, O, P) { return N < O ? O : N > P ? P : N; }
function n(N) { N = m(N, 0, 1); return N * N * (3 - 2 * N); }
function o(N, O, P) { var Q = 256 * Math.pow(2, P), R = N * b; return { x: (O + 180) / 360 * Q, y: (1 - Math.log(Math.tan(R) + 1 / Math.cos(R)) / Math.PI) / 2 * Q }; }
function p(N, O) { return { xmin: N.xmin - O, xmax: N.xmax + O, ymin: N.ymin - O, ymax: N.ymax + O }; }
function q(N, O) { var P = g(); return [[O.xmin, O.ymax], [O.xmax, O.ymax], [O.xmax, O.ymin], [O.xmin, O.ymin]].map(function (Q) { return P.deMotor(N, Q[0], Q[1]); }); }
function r(N, O, P, Q) {
Q = Q || {};
var R = g(), S = m(j(+O) ? +O : c.margemPadrao, 0, c.margemMax);
var T = Math.max(N.xmax - N.xmin, N.ymax - N.ymin);
if (T > c.ladoMax) return { ok: false, motivo: "A área do entorno passa de " + (c.ladoMax / 1000).toString().replace(".", ",") + " km de lado: desenhe só a parte que interessa." };
var U = Math.min(S, (c.ladoMax - T) / 2), V = U < S - 1e-6;
var W = U <= d[0] ? [U] : U <= d[1] ? [d[0], U] : [d[0], d[1], U];
var X = [], Y;
for (Y = 0; Y < W.length; Y++) {
var Z = p(N, W[Y]), _ = q(P, Z), $, aa = null;
for ($ = Math.min(e[Y], Q.zoomMax || 99); $ >= 12 && !aa; $--) {
var ba = _.map(function (pa) { return o(pa.lat, pa.lon, $); });
var ca = Math.floor(Math.min.apply(null, ba.map(function (pa) { return pa.x; })) / 256), da = Math.floor(Math.max.apply(null, ba.map(function (pa) { return pa.x; })) / 256);
var ea = Math.floor(Math.min.apply(null, ba.map(function (pa) { return pa.y; })) / 256), fa = Math.floor(Math.max.apply(null, ba.map(function (pa) { return pa.y; })) / 256);
var ga = da - ca + 1, ha = fa - ea + 1;
if (ga * ha <= c.tilesPorNivel && ga <= c.ladoTilesMax && ha <= c.ladoTilesMax) aa = { z: $, x0: ca, y0: ea, nx: ga, ny: ha };
}
if (!aa) return { ok: false, motivo: "Não consegui montar a foto de satélite desta área (tiles demais mesmo no zoom mínimo)." };
var ia = []; for (var ja = 0; ja < aa.ny; ja++) for (var ka = 0; ka < aa.nx; ka++) ia.push({ z: aa.z, x: aa.x0 + ka, y: aa.y0 + ja });
var la = Math.max(Z.xmax - Z.xmin, Z.ymax - Z.ymin), ma = f[Math.min(Y, f.length - 1)];
var na = Math.max(ma, la / c.vertMax);
X.push({ k: Y, ext_m: k(W[Y]), box: Z, z: aa.z, x0: aa.x0, y0: aa.y0, nx: aa.nx, ny: aa.ny, w: aa.nx * 256, h: aa.ny * 256, tiles: ia,
resolucao_m: l(R.resolucao(P.lat, aa.z)), passo_m: l(na), nVx: Math.max(2, Math.ceil((Z.xmax - Z.xmin) / na) + 1), nVy: Math.max(2, Math.ceil((Z.ymax - Z.ymin) / na) + 1) });
}
X = X.filter(function (pa, qa) { return qa === 0 || Math.abs(pa.ext_m - X[qa - 1].ext_m) > 1; });
X.forEach(function (pa, qa) { pa.k = qa; });
var oa = X[X.length - 1].box;
return { ok: true, area: N, margem: k(U), margemPedida: k(S), cortada: V, niveis: X, total: oa, lado_m: k(Math.max(oa.xmax - oa.xmin, oa.ymax - oa.ymin)),
nTiles: X.reduce(function (pa, qa) { return pa + qa.tiles.length; }, 0), pedidosRelevo: s(N, U, oa, P) };
}
function s(N, O, P, Q) {
var R = Math.max(P.xmax - P.xmin, P.ymax - P.ymin) + 80, S = R / c.pixelRelevo, T = [];
function U(W) { return q(Q, p(W, 40)).map(function (X) { return { lat: Math.round(X.lat * 1e7) / 1e7, lon: Math.round(X.lon * 1e7) / 1e7 }; }); }
T.push({ id: "total", caixa: P, poligono: U(P), passo: Math.max(1, Math.ceil(Math.sqrt(S * S / c.pontosRelevo))) });
if (T[0].passo > 1) { var V = p(N, Math.min(O, 600)); T.push({ id: "fino", caixa: V, poligono: U(V), passo: 1 }); }
return T;
}
function t(N, O) {
var P = N.slice().sort(function (U, V) { return U - V; }), Q = [], R = 0, S = 0, T = null;
P.forEach(function (U) { if (T !== null && U - T > O) { Q.push(R / S); R = 0; S = 0; } R += U; S++; T = U; });
if (S) Q.push(R / S); return Q;
}
function u(N, O) { var P = 0, Q = N.length - 1; if (O <= N[0]) return 0; if (O >= N[Q]) return Q; while (Q - P > 1) { var R = (P + Q) >> 1; if (N[R] <= O) P = R; else Q = R; } return (Math.abs(N[P] - O) <= Math.abs(N[Q] - O)) ? P : Q; }
function v(N, O) {
var P = N.length; if (P < 2) return 0; if (O <= N[0]) return 0; if (O >= N[P - 1]) return P - 1;
var Q = 0, R = P - 1; while (R - Q > 1) { var S = (Q + R) >> 1; if (N[S] <= O) Q = S; else R = S; }
return Q + (O - N[Q]) / (N[R] - N[Q]);
}
function w(N, O, P, Q, R) { return O + 0.5 * R * (P - N + R * (2 * N - 5 * O + 4 * P - Q + R * (3 * (O - P) + Q - N))); }
function x(N) {
var O = g(); if (!N || !N.pts || N.pts.length < 4 || !O) return null;
var P = N.pts, Q = new Array(P.length), R;
for (R = 0; R < P.length; R++) { var S = O.deUtm(P[R][0], P[R][1], N.fuso, !!N.sul); Q[R] = [S.lat, S.lon, P[R][2]]; }
var T = t(Q.map(function (ia) { return ia[0]; }), 2e-5), U = t(Q.map(function (ia) { return ia[1]; }), 2e-5), V = T.length, W = U.length;
if (V < 2 || W < 2) return null;
var X = new Float32Array(V * W); for (R = 0; R < X.length; R++) X[R] = NaN;
for (R = 0; R < Q.length; R++) X[u(T, Q[R][0]) * W + u(U, Q[R][1])] = Q[R][2];
var Y = 0; for (R = 0; R < X.length; R++) if (isNaN(X[R])) Y++;
for (var Z = 0; Z < 4 && Y; Z++) {
var _ = new Float32Array(X);
for (var $ = 0; $ < V; $++) for (var aa = 0; aa < W; aa++) if (isNaN(X[$ * W + aa])) {
var ba = 0, ca = 0, da = [[-1, 0], [1, 0], [0, -1], [0, 1]];
da.forEach(function (ia) { var ja = $ + ia[0], ka = aa + ia[1]; if (ja >= 0 && ja < V && ka >= 0 && ka < W && !isNaN(X[ja * W + ka])) { ba += X[ja * W + ka]; ca++; } });
if (ca) { _[$ * W + aa] = ba / ca; Y--; }
}
X = _;
}
if (Y) { var ea = 0, fa = 0; for (R = 0; R < X.length; R++) if (!isNaN(X[R])) { ea += X[R]; fa++; } ea = fa ? ea / fa : 0; for (R = 0; R < X.length; R++) if (isNaN(X[R])) X[R] = ea; }
function ga(ia, ja) { return X[m(ia, 0, V - 1) * W + m(ja, 0, W - 1)]; }
function ha(ia, ja) {
var ka = v(T, ia), la = v(U, ja), ma = Math.floor(ka), na = Math.floor(la), oa = ka - ma, pa = la - na, qa = [], ra;
for (ra = -1; ra <= 2; ra++) qa.push(w(ga(ma + ra, na - 1), ga(ma + ra, na), ga(ma + ra, na + 1), ga(ma + ra, na + 2), pa));
return w(qa[0], qa[1], qa[2], qa[3], oa);
}
return { z: ha, nLat: V, nLon: W, caixa: { sul: T[0], norte: T[V - 1], oeste: U[0], leste: U[W - 1] }, buracos: Y, fonteId: N.fonteId || "", fonte: N.fonte || "", atribuicao: N.atribuicao || "", correcao: N.correcaoEntorno || null, passo: N.passo || 1,
espacamento_m: N.espacamento_m || null, aviso: N.aviso || "" };
}
function y(N, O) {
O = O || {}; var P = h(), Q = g(), R = [];
if (!N || !N.pts || !N.pts.length) return { resp: N, stats: null, avisos: R, texto: "" };
var S = N.fonteId === "fabdem";
if (O.corrigir === false || !P || !Q || !N.origem) return { resp: N, stats: null, avisos: R, texto: O.corrigir === false ? "correção de vegetação desligada: o relevo ainda mede copa e telhado" : "" };
var T = N.origem.e, U = N.origem.n, V = N.fuso;
var W = N.pts.map(function (la) { return { x: l(la[0] - T), z: l(-(la[1] - U)), y: la[2] }; });
function X(la) { var ma = Q.utm(la.lat, la.lon, V); return { x: l(ma.e - T), z: l(-(ma.n - U)) }; }
var Y = N.mata, Z = null, _ = O.marcas || {}, $ = [], aa = 0, ba = 0, ca;
if (!S && Y && Y.ok && Y.flags && Y.flags.length === W.length) { Z = Y.flags.map(function (la) { return !!la; }); Y.flags.forEach(function (la) { if (la === 1) aa++; else if (la === 2) ba++; }); }
else if (!S && Y && !Y.ok) R.push("Sem a máscara de vegetação e área construída da WorldCover" + (Y.motivo ? " (" + String(Y.motivo).slice(0, 100) + ")" : "") + ": o relevo do entorno ainda mede copa e telhado.");
if (O.usarOsm !== false && N.cursos && N.cursos.ok) (N.cursos.lista || []).forEach(function (la) { if (la && la.pts && la.pts.length >= 2) $.push({ pts: la.pts.map(X), sentido: 1, conferir: true, trocarSeContra: true, silencioso: true, nome: la.nome || la.tipo }); });
(O.cursos || []).forEach(function (la) { if (la && la.pts && la.pts.length >= 2) $.push({ pts: la.pts.map(X), sentido: la.sentido === -1 ? -1 : la.sentido === 1 ? 1 : 0, nome: "marcado por você" }); });
var da = (_.mata || []).map(function (la) { return la.map(X); }), ea = (_.desmarca || []).map(function (la) { return la.map(X); });
if (!Z && !da.length && !$.length) return { resp: N, stats: null, avisos: R, texto: S ? "FABDEM (já sem floresta e sem prédio)" : "relevo bruto: sem máscara nem curso d'água" };
var fa = P.corrigir(W, { remover: Z, marcas: { mata: da, desmarca: ea }, cursos: $, profLeito: O.profLeito, largMargem: O.largMargem });
fa.stats.avisos.forEach(function (la) { R.push(la); });
var ga = {}; Object.keys(N).forEach(function (la) { ga[la] = N[la]; });
ga.pts = N.pts.map(function (la, ma) { return [la[0], la[1], fa.pontos[ma].y]; });
var ha = fa.stats, ia = N.pts.length ? ba / N.pts.length : 0;
ha.nArvore = aa; ha.nConstruido = ba; ha.fracConstruida = ia;
if (ba && ia > 0.1) R.push("Área construída grande no entorno (" + Math.round(ia * 100) + " % dos pontos): o chão sob as construções foi estimado a partir do chão aberto em volta, com incerteza maior.");
var ja = []; if (aa) ja.push(aa + " pontos sob árvore"); if (ba) ja.push(ba + " sob área construída (telhado)"); if (ha.nCursos) ja.push(ha.nCursos + " curso(s) d'água");
var ka = (S ? "FABDEM, " : "") + "corrigido " + (ja.length ? "(" + ja.join(", ") + ")" : "(nada a corrigir)") + " — a mesma correção da extração";
ga.correcaoEntorno = { nArvore: aa, nConstruido: ba, nReinterpolados: ha.nReinterpolados, nCursos: ha.nCursos, fracConstruida: ia };
return { resp: ga, stats: ha, avisos: R, texto: ka };
}
function z(N, O, P, Q, R) {
var S = g(); if (!O) return N; if (!N) return O;
R = R > 1 ? R : 80;
return { z: function (T, U) {
var V = S.paraMotor(P, T, U), W = Math.min(V.x - Q.xmin, Q.xmax - V.x, V.y - Q.ymin, Q.ymax - V.y);
if (W <= 0) return N.z(T, U);
var X = n(W / R), Y = O.z(T, U);
return X >= 1 ? Y : X * Y + (1 - X) * N.z(T, U);
}, nLat: N.nLat, nLon: N.nLon, caixa: N.caixa, buracos: N.buracos + (O.buracos || 0), fonteId: N.fonteId, fonte: N.fonte, atribuicao: N.atribuicao, correcao: N.correcao || null, passo: N.passo, espacamento_m: O.espacamento_m || N.espacamento_m, aviso: N.aviso, composto: true };
}
function A(N, O, P) {
var Q = g(); if (!N || !N.length || !O) return { dz: 0, n: 0, origem: "sem superfície" };
var R = Math.max(1, Math.floor(N.length / 400)), S = [];
for (var T = 0; T < N.length; T += R) {
var U = N[T]; if (!j(+U.x) || !j(+U.z) || !j(+U.y)) continue;
var V = Q.deMotor(P, +U.x, -(+U.z)); S.push(+U.y - O.z(V.lat, V.lon));
}
if (!S.length) return { dz: 0, n: 0, origem: "sem superfície" };
S.sort(function (X, Y) { return X - Y; }); var W = Math.floor(S.length / 2);
return { dz: l(S.length % 2 ? S[W] : (S[W - 1] + S[W]) / 2), n: S.length, origem: "superfície do projeto" };
}
var B = (function () { var N = [-0.45, 0.45, 0.77], O = Math.sqrt(N[0] * N[0] + N[1] * N[1] + N[2] * N[2]); return [N[0] / O, N[1] / O, N[2] / O]; })();
function C(N, O, P, Q) {
Q = Q || {};
var R = g(), S = N.nVx, T = N.nVy, U = S * T, V = new Float32Array(U * 3), W = new Float32Array(U * 2), X = new Float32Array(U * 4), Y = new Float32Array(U);
var Z = N.box, _ = (Z.xmax - Z.xmin) / (S - 1), $ = (Z.ymax - Z.ymin) / (T - 1), aa = (+Q.dz || 0) - (+Q.descida || 0);
var ba = N.x0 * 256, ca = N.y0 * 256, da = 0.5 / N.w, ea = 0.5 / N.h, fa = Infinity, ga = -Infinity, ha, ia, ja;
for (ia = 0; ia < T; ia++) for (ha = 0; ha < S; ha++) {
var ka = Z.xmin + ha * _, la = Z.ymin + ia * $, ma = R.deMotor(P, ka, la), na = O(ma.lat, ma.lon) + aa, oa = o(ma.lat, ma.lon, N.z); ja = ia * S + ha;
V[ja * 3] = ka; V[ja * 3 + 1] = la; V[ja * 3 + 2] = na; Y[ja] = na;
W[ja * 2] = m((oa.x - ba) / N.w, da, 1 - da); W[ja * 2 + 1] = m(1 - (oa.y - ca) / N.h, ea, 1 - ea);
if (na < fa) fa = na; if (na > ga) ga = na;
}
var pa = !!Q.ultimo, qa = Math.min(Z.xmax - Z.xmin, Z.ymax - Z.ymin), ra = j(+Q.feather) && +Q.feather > 0 ? +Q.feather : (pa ? Math.min(300, 0.12 * qa) : Math.min(80, 0.15 * qa));
for (ia = 0; ia < T; ia++) for (ha = 0; ha < S; ha++) {
ja = ia * S + ha;
var sa = Y[ia * S + Math.max(0, ha - 1)], ta = Y[ia * S + Math.min(S - 1, ha + 1)], ua = Y[Math.max(0, ia - 1) * S + ha], va = Y[Math.min(T - 1, ia + 1) * S + ha];
var wa = (ta - sa) / ((Math.min(S - 1, ha + 1) - Math.max(0, ha - 1)) * _), xa = (va - ua) / ((Math.min(T - 1, ia + 1) - Math.max(0, ia - 1)) * $);
var ya = Math.sqrt(wa * wa + xa * xa + 1), za = (-wa * B[0] - xa * B[1] + B[2]) / ya;
var Aa = m(0.93 + 1.1 * (za - B[2]), 0.72, 1.0);
var Ba = Q.semFoto ? D(Y[ja], Q.zmin != null ? Q.zmin : fa, Q.zmax != null ? Q.zmax : ga) : [1, 1, 1];
X[ja * 4] = Aa * Ba[0]; X[ja * 4 + 1] = Aa * Ba[1]; X[ja * 4 + 2] = Aa * Ba[2];
var Ca = Math.min(ha * _, (S - 1 - ha) * _, ia * $, (T - 1 - ia) * $);
X[ja * 4 + 3] = n(Ca / ra);
}
var Da = new Uint32Array((S - 1) * (T - 1) * 6), Ea = 0;
for (ia = 0; ia < T - 1; ia++) for (ha = 0; ha < S - 1; ha++) { var Fa = ia * S + ha; Da[Ea++] = Fa; Da[Ea++] = Fa + 1; Da[Ea++] = Fa + S + 1; Da[Ea++] = Fa; Da[Ea++] = Fa + S + 1; Da[Ea++] = Fa + S; }
return { pos: V, uv: W, cor: X, idx: Da, nVx: S, nVy: T, zmin: l(fa), zmax: l(ga) };
}
function D(N, O, P) { var Q = P > O ? m((N - O) / (P - O), 0, 1) : 0.5; return [0.50 + 0.28 * Q, 0.58 + 0.12 * Q, 0.36 + 0.14 * Q]; }
function E(N, O, P) { return O >= N.xmin && O <= N.xmax && P >= N.ymin && P <= N.ymax; }
function F(N) {
var O = N.slice(), P = N.length, Q, R, S = Infinity, T = -Infinity, U = Infinity, V = -Infinity;
for (Q = 0; Q < P; Q++) { var W = N[Q], X = N[(Q + 1) % P]; O.push([(W[0] + X[0]) / 2, (W[1] + X[1]) / 2]); S = Math.min(S, W[0]); T = Math.max(T, W[0]); U = Math.min(U, W[1]); V = Math.max(V, W[1]); }
function Y($, aa) { var ba = false, ca, da; for (ca = 0, da = P - 1; ca < P; da = ca++) if (((N[ca][1] > aa) !== (N[da][1] > aa)) && ($ < (N[da][0] - N[ca][0]) * (aa - N[ca][1]) / (N[da][1] - N[ca][1]) + N[ca][0])) ba = !ba; return ba; }
for (Q = 1; Q <= 4; Q++) for (R = 1; R <= 4; R++) { var Z = S + (T - S) * Q / 5, _ = U + (V - U) * R / 5; if (Y(Z, _)) O.push([Z, _]); }
return O;
}
function G(N, O, P, Q, R) {
R = R || {}; var S = g(), T = i(); if (!T) return { ok: false, motivo: "falta js/icarentorno.js" };
var U = T.propostas(N, O, { premissas: { maxPropostas: R.max || 1500 } });
if (!U || !U.ok) return { ok: false, motivo: (U && U.motivo) || "o mapa não devolveu prédios" };
var V = [], W = 0, X = 0;
U.propostas.forEach(function (Y) {
if (Y.tipo !== "edificacao" || !Y.poligono || Y.poligono.length < 3) return;
if (!Y.poligono.some(function (_) { return E(Q, _[0], _[1]); })) { W++; return; }
var Z = F(Y.poligono).map(function (_) { var $ = S.deMotor(O, _[0], _[1]); return P($.lat, $.lon) + (+R.dz || 0); });
V.push({ p: Y.poligono, z0: l(Math.min.apply(null, Z)), z1: l(Math.max.apply(null, Z)), h: Y.altura, est: !!Y.alturaEstimada, area: Y.area, fonte: Y.fonte });
if (Y.alturaEstimada) X++;
});
return { ok: true, lista: V, total: V.length, estimadas: X, medidas: V.length - X, fora: W, cortadas: U.conta ? U.conta.cortadas : 0, atribuicao: U.atribuicao };
}
function H(N, O, P, Q, R) {
R = R || {}; var S = g(), T = i(); if (!T || !N || !N.elementos) return { ok: false, arvores: [], matas: 0, areaHa: 0 };
var U = [], V = 0;
N.elementos.forEach(function (Y) {
var Z = Y.tags || {}; if (!(Z.natural === "wood" || Z.landuse === "forest") || !Y.g || Y.g.length < 4) return;
var _ = Y.g.map(function ($) { var aa = S.paraMotor(O, +$[0], +$[1]); return [Math.round(aa.x * 1000) / 1000, Math.round(aa.y * 1000) / 1000]; });
if (_[0][0] !== _[_.length - 1][0] || _[0][1] !== _[_.length - 1][1]) return;
_ = _.slice(0, -1); U.push({ poligono: _ });
});
var W = T.arvores(U, { premissas: { arvorePorM2: R.porM2 || 90, maxArvores: R.max || 1200 } }).filter(function (Y) { return E(Q, Y.x, Y.y); });
U.forEach(function (Y) { var Z = 0, _ = Y.poligono; for (var $ = 0, aa = _.length - 1; $ < _.length; aa = $++) Z += _[aa][0] * _[$][1] - _[$][0] * _[aa][1]; V += Math.abs(Z) / 2; });
var X = W.map(function (Y) { var Z = S.deMotor(O, Y.x, Y.y); return { x: Y.x, y: Y.y, z: l(P(Z.lat, Z.lon) + (+R.dz || 0)), escala: Y.escala }; });
return { ok: true, arvores: X, matas: U.length, areaHa: l(V / 10000) };
}
var I = {
sat: "Imagem: Esri, Maxar, Earthstar Geographics e a comunidade de usuários GIS",
osm: "© OpenStreetMap contributors",
relevoCurta: "Relevo: Copernicus DEM GLO-30 © DLR e.V. e © Airbus Defence and Space GmbH, fornecido pela União Europeia e ESA (produced using Copernicus WorldDEM-30)",
relevoTerrarium: "Relevo: Terrain Tiles (SRTM/USGS e outras fontes, AWS)",
relevoFab: "Relevo: FABDEM V1-2 © University of Bristol (CC BY-NC-SA 4.0; uso não comercial), derivado do Copernicus GLO-30 © DLR e © Airbus",
mata: "Máscara de vegetação e área construída: © ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium"
};
function J(N) {
var O = [];
if (N && N.sat) O.push(I.sat);
if (N && N.relevo) { O.push(N.relevo.fonteId === "terrarium" ? I.relevoTerrarium : N.relevo.fonteId === "fabdem" ? I.relevoFab : I.relevoCurta); if (N.relevo.correcao && (N.relevo.correcao.nArvore || N.relevo.correcao.nConstruido)) O.push(I.mata); }
if (N && N.osm) O.push(I.osm);
return O;
}
function K(N) {
var O = String(N || "");
return /faturamento|billing/i.test(O) ? "conta de faturamento do Google da RA fechada" : /limite diário|quota/i.test(O) ? "limite diário do Google atingido" : /recusou a chave/.test(O) ? "chave do Google recusada" : "o Google recusou o pedido";
}
function L(N, O) {
var P = [];
P.push("área " + Math.round(N.lado_m) + " m de lado (" + Math.round(N.margem) + " m de folga)");
P.push(N.niveis.length + " nível(is) de foto (" + N.niveis.map(function (Q) { return "z" + Q.z + " ≈ " + String(Q.resolucao_m).replace(".", ",") + " m/px"; }).join(", ") + ")");
if (O && O.predios != null) P.push(O.predios + " prédio(s) do mapa" + (O.estimadas ? " (" + O.estimadas + " com altura ESTIMADA)" : ""));
if (O && O.relevoTexto) P.push("relevo " + O.relevoTexto);
if (O && O.arvores) P.push(O.arvores + " árvore(s) em " + O.matas + " mata(s) do mapa");
return P.join(" · ");
}
var M = { corrigirResposta: y, amostrasDe: F, LIM: c, ATRIB: I, pixelMerc: o, planejar: r, pedidosRelevo: s, construirCampo: x, compor: z, ajusteAltura: A,
malhaNivel: C, predios: G, florestas: H, atribuicoes: J, motivoQueda: K, resumo: L, cubica: w, frac: v, agrupar: t };
a.InfEntornoLivre = M;
if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
