/*RA:805e454f403524421e17dd39e9e0f12f:d06dc078dc3fdcc388d406ea2e124993*/
(function (a) {
"use strict";
function b(U, V) {
if (a[U]) return a[U];
if (typeof require === "function") { try { return require(V); } catch (W) { } }
return null;
}
function c() { return b("BimContorno", "./bimcontorno.js"); }
function d(U, V) { if (U == null || U === "") return V; var W = Number(U); return isFinite(W) ? W : V; }
function e(U) { return typeof U === "number" && isFinite(U); }
function f(U) { return Array.isArray(U) ? U : []; }
function g(U) { return Math.round(U * 10000) / 10000; }
function h(U) { try { var V = b("MadCobertura", "./madcobertura.js"), W = V && V.descreverForma ? V.descreverForma(U) : ""; return W === "T" || W === "U" ? W : ""; } catch (X) { return ""; } }
function i(U, V) { V = V == null ? 2 : V; var W = Number(U); return isFinite(W) ? W.toFixed(V).replace(".", ",") : "—"; }
function j(U) { return U == null ? U : JSON.parse(JSON.stringify(U)); }
var k = 0.5;
var l = 0.08, m = 0.08;
var n = 0.5;
var o = 0.5;
function p(U, V) { return Math.sqrt(Math.pow(V[0] - U[0], 2) + Math.pow(V[1] - U[1], 2)); }
function q(U, V) {
var W = false, X, Y;
for (X = 0, Y = V.length - 1; X < V.length; Y = X++)
if (((V[X][1] > U[1]) !== (V[Y][1] > U[1])) && (U[0] < (V[Y][0] - V[X][0]) * (U[1] - V[X][1]) / (V[Y][1] - V[X][1]) + V[X][0])) W = !W;
return W;
}
function r(U, V, W) {
var X = W[0] - V[0], Y = W[1] - V[1], Z = X * X + Y * Y, _ = Z > 0 ? Math.max(0, Math.min(1, ((U[0] - V[0]) * X + (U[1] - V[1]) * Y) / Z)) : 0;
return p(U, [V[0] + _ * X, V[1] + _ * Y]);
}
function s(U, V) { if (q(U, V)) return 0; var W = 1e9, X; for (X = 0; X < V.length; X++) W = Math.min(W, r(U, V[X], V[(X + 1) % V.length])); return W; }
function t(U) { var V = 0, W, X = U.length; for (W = 0; W < X; W++) { var Y = U[W], Z = U[(W + 1) % X]; V += Y[0] * Z[1] - Z[0] * Y[1]; } return V / 2; }
function u(U) { return f(U).map(function (V) { return [d(V.x, 0), d(V.z, 0)]; }); }
function v(U) {
var V = d(U.rotY, 0), W = Math.cos(V), X = -Math.sin(V), Y = d(U.comprimento, 0) / 2, Z = d(U.cx, 0), _ = d(U.cz, 0);
return { a: [Z - W * Y, _ - X * Y], b: [Z + W * Y, _ + X * Y], u: [W, X], c: [Z, _], esp: d(U.espessura, d(U.largura, 0.15)) };
}
function w(U) { return d(U.cy, 0) + d(U.altura, 0) / 2; }
function x(U) { return d(U.cy, 0) - d(U.altura, 0) / 2; }
function y(U) {
if (f(U.contorno).length >= 3) return u(U.contorno);
var V = d(U.cx, 0), W = d(U.cz, 0), X = d(U.comprimento, 0) / 2, Y = d(U.largura != null ? U.largura : U.profundidade, d(U.espessura, 0)) / 2, Z = d(U.rotY, 0), _ = Math.cos(Z), $ = -Math.sin(Z);
return [[-X, -Y], [X, -Y], [X, Y], [-X, Y]].map(function (aa) { return [V + aa[0] * _ - aa[1] * $, W + aa[0] * $ + aa[1] * _]; });
}
function z(U) { var V = v(U), W = -V.u[1] * V.esp / 2, X = V.u[0] * V.esp / 2; return [[V.a[0] + W, V.a[1] + X], [V.b[0] + W, V.b[1] + X], [V.b[0] - W, V.b[1] - X], [V.a[0] - W, V.a[1] - X]]; }
function A(U) { return !!U && U.tipo === "parede" && d(U.comprimento, 0) > 0.01 && d(U.espessura, 0) > 0; }
function B(U, V) {
var W = U.contorno.map(function (_) { return { x: _.x, z: _.z }; }), X = u(W), Y = { ok: true, contorno: W, lados: W.length, area: g(Math.abs(t(X))), perimetro: 0, alinhar: "externa", paredes: U.paredes || 0, ignoradas: U.ignoradas || 0 };
var Z; for (Z = 0; Z < X.length; Z++) Y.perimetro += p(X[Z], X[(Z + 1) % X.length]); Y.perimetro = g(Y.perimetro);
Y.forma = W.length === 4 ? "retangular" : (W.length === 6 ? "em L (6 lados)" : (W.length === 8 && h(X) ? "em " + h(X) + " (8 lados)" : W.length + " lados"));
if (V) Object.keys(V).forEach(function (_) { Y[_] = V[_]; });
return Y;
}
function C(U, V) {
var W = U._analisar(V);
if (!W || !W.ok || W.externos.length < 2) return null;
var X = W.externos[0], Y = X.pts, Z;
for (Z = 1; Z < W.externos.length; Z++) {
var _ = W.externos[Z].pts, $ = 0, aa = 0; _.forEach(function (ba) { $ += ba[0]; aa += ba[1]; }); $ /= _.length; aa /= _.length;
if (q([$, aa], Y)) return { area: g(Math.abs(t(_))), pts: _.map(function (ba) { return { x: g(ba[0]), z: g(ba[1]) }; }) };
}
return null;
}
function D(U) {
var V = f(U); if (V.length !== 4) return false;
for (var W = 0; W < 4; W++) { var X = V[W], Y = V[(W + 1) % 4], Z = V[(W + 2) % 4], _ = [Y.x - X.x, Y.z - X.z], $ = [Z.x - Y.x, Z.z - Y.z], aa = Math.sqrt(_[0] * _[0] + _[1] * _[1]), ba = Math.sqrt($[0] * $[0] + $[1] * $[1]); if (!(aa > 0.2 && ba > 0.2) || Math.abs(_[0] * $[0] + _[1] * $[1]) / (aa * ba) > 0.02) return false; }
return true;
}
var E = function (U) { return { ok: false, patio: true, motivo: "A edificação tem pátio interno (furo de " + i(U) + " m²): o telhado automático faz um contorno só e cobriria o pátio.", corrigir: "Use \"Telhado nos ambientes\" nos ambientes que formam o anel, ou desenhe o contorno do telhado clicando os cantos." }; };
function F(U, V) {
V = V || {}; var W = c();
if (!W) return { ok: false, motivo: "O motor do contorno (js/bimcontorno.js) não carregou.", corrigir: "Recarregue o aplicativo." };
var X = W.contornoDaEdificacao(f(U && U.caixas), { alinhar: "externa", cota: V.cota, nivelId: V.nivelId });
if (!X.ok) return X;
var Y = f(U && U.caixas).filter(function (_) {
if (!A(_) || _.delimitaAmbiente === false) return false;
if (V.nivelId != null && _.nivelId != null && String(_.nivelId) !== String(V.nivelId)) return false;
return true;
});
var Z = W._analisar ? C(W, Y) : null;
if (Z && V.aceitarPatio === true && D(Z.pts)) return B(X, { origem: "edificacao", ambientes: X.ambientes || 0, furos: [Z.pts], forma: "em anel (pátio retangular)", avisoPatio: "Pátio interno de " + i(Z.area) + " m²: o telhado leva o furo (a madeira calcula o anel; o desenho das águas do BIM ainda não recorta o furo)." });
if (Z) return E(Z.area);
return B(X, { origem: "edificacao", ambientes: X.ambientes || 0 });
}
function G(U, V, W) {
W = W || {}; var X = c(), Y = {};
if (!X) return { ok: false, motivo: "O motor do contorno (js/bimcontorno.js) não carregou.", corrigir: "Recarregue o aplicativo." };
f(V).forEach(function (ga) { Y[String(ga)] = 1; });
var Z = f(U && U.ambientes).filter(function (ga) { return ga && Y[String(ga.id)] && ga.calc && ga.calc.estado === "delimitado" && f(ga.calc.contorno).length >= 3; });
if (!Z.length) return { ok: false, motivo: "Nenhum ambiente delimitado selecionado.", corrigir: "Selecione um ou mais ambientes já delimitados pelas paredes e clique em \"Telhado nos ambientes\"." };
var _ = [];
Z.forEach(function (ga) {
var ha = u(ga.calc.contorno), ia, ja = ha.length, ka = H(ha);
for (ia = 0; ia < ja; ia++) {
var la = ha[ia], ma = ha[(ia + 1) % ja], na = p(la, ma), oa = Math.max(2, Math.ceil(na / 0.25)), pa;
for (pa = 0; pa <= oa; pa++) _.push({ p: [la[0] + (ma[0] - la[0]) * pa / oa, la[1] + (ma[1] - la[1]) * pa / oa], nIn: [-ka[ia][0], -ka[ia][1]] });
}
});
var $ = [];
f(U && U.caixas).forEach(function (ga) {
if (!A(ga) || ga.delimitaAmbiente === false) return;
if (W.nivelId != null && ga.nivelId != null && String(ga.nivelId) !== String(W.nivelId)) return;
var ha = z(ga), ia = v(ga), ja = 1e9, ka = -1e9, la = 0;
_.forEach(function (ma) {
var na = ma.p;
if (s(na, ha) > 0.06) return;
var oa = [na[0] + ma.nIn[0] * 0.1, na[1] + ma.nIn[1] * 0.1];
if (!(r(oa, ia.a, ia.b) > r(na, ia.a, ia.b) + 0.04)) return;
var pa = (na[0] - ia.c[0]) * ia.u[0] + (na[1] - ia.c[1]) * ia.u[1]; la++; if (pa < ja) ja = pa; if (pa > ka) ka = pa;
});
if (la >= 2 && ka - ja >= n) $.push({ c: ga, sg: ia, R: ha, smin: ja, smax: ka });
});
if (!$.length) return { ok: false, motivo: "Não achei as paredes que fecham o(s) ambiente(s) selecionado(s).", corrigir: "Confira se as paredes do ambiente existem no nível, ou use \"Telhado automático\" (pelo perímetro da edificação)." };
function aa(ga, ha) {
var ia = [ga.sg.c[0] + ga.sg.u[0] * ha, ga.sg.c[1] + ga.sg.u[1] * ha], ja = 0;
$.forEach(function (ka) { if (ka !== ga && s(ia, ka.R) <= 0.06) ja = Math.max(ja, ka.sg.esp + 0.002); });
return ja;
}
var ba = [], ca = [];
$.forEach(function (ga) {
var ha = ga.smin - aa(ga, ga.smin), ia = ga.smax + aa(ga, ga.smax), ja = j(ga.c), ka = (ha + ia) / 2;
delete ja.uniao; ja.comprimento = g(ia - ha); ja.cx = g(ga.sg.c[0] + ga.sg.u[0] * ka); ja.cz = g(ga.sg.c[1] + ga.sg.u[1] * ka);
ba.push(ja); ca.push(String(ja.id));
});
var da = X.contornoDeParedes(ba, ca, { alinhar: "externa" });
if (!da.ok) return da;
var ea = X._analisar ? C(X, ba) : null;
if (ea) return E(ea.area);
var fa = X.vincularArestas ? X.vincularArestas(f(U && U.caixas), da.contorno, { alinhar: "externa", tol: 0.3 }) : null;
if (fa && fa.ok && f(fa.contorno).length === da.contorno.length) da = { ok: true, contorno: fa.contorno.map(function (ga) { return { x: g(ga.x), z: g(ga.z) }; }), paredes: da.paredes };
return B(da, { origem: "ambientes", ambientes: Z.length, paredesIds: ca });
}
function H(U) {
var V = t(U) >= 0 ? 1 : -1, W = U.length;
return U.map(function (X, Y) { var Z = U[(Y + 1) % W], _ = Z[0] - X[0], $ = Z[1] - X[1], aa = Math.sqrt(_ * _ + $ * $) || 1; return [V * $ / aa, -V * _ / aa]; });
}
function I(U, V, W, X) {
var Y = u(U), Z = Y.length, _ = null;
f(V).forEach(function (ka) { if (ka && String(ka.id) === String(W) && ka.tipo === "parede") _ = ka; });
if (!_ || Z < 3) return { k: -1, motivo: "A parede clicada não está no modelo." };
if (X != null && _.nivelId != null && String(_.nivelId) !== String(X)) return { k: -1, motivo: "A parede clicada é de outro nível: clique numa parede do nível do telhado." };
var $ = v(_), aa, ba = -1, ca = 1e9, da = -1, ea = 1e9;
for (aa = 0; aa < Z; aa++) {
var fa = Y[aa], ga = Y[(aa + 1) % Z], ha = p(fa, ga) || 1, ia = Math.abs(((ga[0] - fa[0]) * $.u[0] + (ga[1] - fa[1]) * $.u[1]) / ha), ja = r($.c, fa, ga);
if (ja < ea) { ea = ja; da = aa; }
if (ia >= 0.97 && ja < ca) { ca = ja; ba = aa; }
}
if (ba >= 0) return { k: ba, distancia: g(ca), interna: ca > $.esp + 0.35 };
return { k: da, distancia: g(ea), interna: ea > $.esp + 0.35, aviso: "A parede clicada não é paralela a nenhuma aresta do contorno: usei a aresta mais perto." };
}
function J(U, V) { return U.map(function (W, X) { var Y = { x: W.x, z: W.z }; if (!V[X]) Y.d = false; return Y; }); }
function K(U, V, W) {
W = W || {}; var X = c(), Y = f(U).map(function (Aa) { return { x: d(Aa.x, 0), z: d(Aa.z, 0) }; }), Z = u(Y), _ = Z.length, $;
if (_ < 3 || !X) return { ok: false, motivo: "Contorno inválido para o telhado.", corrigir: "Refaça o contorno." };
var aa = H(Z), ba = Z.map(function (Aa, Ba) { return p(Aa, Z[(Ba + 1) % _]); }), ca = 0;
for ($ = 1; $ < _; $++) if (ba[$] > ba[ca] + 1e-9) ca = $;
if (V === 4 || V === "varias") { var da = {}; for ($ = 0; $ < _; $++) da[$] = 1; return { ok: true, aguas: 4, contorno: J(Y, da), arestaSobe: null, resumo: "4 águas: todas as arestas definem a inclinação." }; }
if (V === 1) {
var ea = null, fa = W.arestaSobe;
if (W.paredeId != null && W.paredeId !== "") ea = I(Y, W.caixas, W.paredeId, W.nivelId);
if (ea && ea.k >= 0) fa = ea.k;
if (!(e(fa) && fa >= 0 && fa < _)) return { ok: false, motivo: (ea && ea.motivo) || "Não achei a parede para onde a água vai cair.", corrigir: "Clique numa parede do contorno do telhado." };
var ga = {}; ga[fa] = 1;
return { ok: true, aguas: 1, contorno: J(Y, ga), arestaSobe: fa, interna: !!(ea && ea.interna), caimento: [g(aa[fa][0]) + 0, g(aa[fa][1]) + 0], aviso: ea && (ea.aviso || (ea.interna ? "A parede clicada é interna: a água cai para a parede mais perto do contorno." : null)) || null,
resumo: "1 água: o caimento sai perpendicular à aresta " + (fa + 1) + " (" + i(ba[fa]) + " m), apontando para ela." };
}
var ha = null;
if (W.paredeId != null && W.paredeId !== "") ha = I(Y, W.caixas, W.paredeId, W.nivelId);
if (ha && ha.k < 0 && ha.motivo) return { ok: false, motivo: ha.motivo, corrigir: "Clique numa parede do nível do telhado." };
if (ha && ha.k >= 0) {
var ia = ha.k, ja = [(Z[(ia + 1) % _][0] - Z[ia][0]) / ba[ia], (Z[(ia + 1) % _][1] - Z[ia][1]) / ba[ia]], ka = [];
for ($ = 0; $ < _; $++) {
if ($ === ia) continue;
var la = [(Z[($ + 1) % _][0] - Z[$][0]) / ba[$], (Z[($ + 1) % _][1] - Z[$][1]) / ba[$]];
if (Math.abs(la[0] * ja[0] + la[1] * ja[1]) < 0.2) ka.push($);
}
var ma = null, na = -1, oa, pa;
for (oa = 0; oa < ka.length; oa++) for (pa = oa + 1; pa < ka.length; pa++) {
var qa = [(Z[(ka[oa] + 1) % _][0] - Z[ka[oa]][0]) / ba[ka[oa]], (Z[(ka[oa] + 1) % _][1] - Z[ka[oa]][1]) / ba[ka[oa]]], ra = [(Z[(ka[pa] + 1) % _][0] - Z[ka[pa]][0]) / ba[ka[pa]], (Z[(ka[pa] + 1) % _][1] - Z[ka[pa]][1]) / ba[ka[pa]]];
if (qa[0] * ra[0] + qa[1] * ra[1] < -0.9 && ba[ka[oa]] + ba[ka[pa]] > na) { na = ba[ka[oa]] + ba[ka[pa]]; ma = [ka[oa], ka[pa]]; }
}
if (ma) { var sa = {}; sa[ma[0]] = 1; sa[ma[1]] = 1; var ta = [Z[(ma[0] + 1) % _][0] - Z[ma[0]][0], Z[(ma[0] + 1) % _][1] - Z[ma[0]][1]], ua = Math.sqrt(ta[0] * ta[0] + ta[1] * ta[1]) || 1;
return { ok: true, aguas: 2, contorno: J(Y, sa), oitao: ia, beirais: ma, cumeeira: { dir: [g(ta[0] / ua), g(ta[1] / ua)], ladoMaior: false, porOitao: true }, aviso: ha.aviso || null,
resumo: "2 águas: cumeeira do oitão clicado (aresta " + (ia + 1) + ") para o lado oposto; beirais nas arestas " + (ma[0] + 1) + " e " + (ma[1] + 1) + "." }; }
}
var va = X.aguasContorno(Y, "duas"), wa = {}; va.forEach(function (Aa, Ba) { if (Aa.d !== false) wa[Ba] = 1; });
var xa = Object.keys(wa).map(Number), ya = xa.length ? [Z[(xa[0] + 1) % _][0] - Z[xa[0]][0], Z[(xa[0] + 1) % _][1] - Z[xa[0]][1]] : [1, 0], za = Math.sqrt(ya[0] * ya[0] + ya[1] * ya[1]) || 1;
return { ok: true, aguas: 2, contorno: J(Y, wa), beirais: xa, cumeeira: { dir: [g(ya[0] / za), g(ya[1] / za)], ladoMaior: true }, aviso: ha && ha.k >= 0 ? "Não achei beirais paralelos ao oitão clicado: usei a cumeeira no sentido do lado maior." : null,
resumo: "2 águas: cumeeira no sentido do lado maior (beirais nas arestas " + xa.map(function (Aa) { return Aa + 1; }).join(" e ") + ")." };
}
function L(U, V, W) {
W = W || {};
var X = V === "ambientes" ? G(U, W.ids, W) : F(U, W);
if (!X.ok) return X;
var Y = K(X.contorno, W.aguas == null ? 4 : W.aguas, { caixas: U && U.caixas, paredeId: W.paredeId, nivelId: W.nivelId });
if (!Y.ok) return Y;
return { ok: true, modo: V, furos: X.furos || [], contorno: Y.contorno, contornoBase: X.contorno, lados: X.lados, area: X.area, perimetro: X.perimetro, forma: X.forma, aguas: Y.aguas, arestaSobe: Y.arestaSobe, caimento: Y.caimento || null,
cumeeira: Y.cumeeira || null, oitao: Y.oitao != null ? Y.oitao : null, beiral: e(W.beiral) ? W.beiral : o, aviso: Y.aviso || X.avisoPatio || null, interna: !!Y.interna, paredes: X.paredes, ambientes: X.ambientes,
resumo: "Contorno " + X.forma + " pela face externa das paredes (" + i(X.area) + " m², perímetro " + i(X.perimetro) + " m) + beiral de " + i(e(W.beiral) ? W.beiral : o) + " m. " + Y.resumo };
}
function M(U, V, W) {
var X = p(V, W), Y = Math.max(2, Math.ceil(X / 0.05)), Z = null, _ = null, $;
for ($ = 0; $ <= Y; $++) {
var aa = $ / Y, ba = [V[0] + (W[0] - V[0]) * aa, V[1] + (W[1] - V[1]) * aa];
if (s(ba, U) <= 0.1) { if (Z == null) Z = aa; _ = aa; }
}
return Z == null || (_ - Z) * X < 0.3 ? null : [Z, _];
}
function N(U, V) {
var W = x(V), X = [], Y = y(V);
f(U).forEach(function (Z) {
if (!Z || (Z.tipo !== "parede" && Z.tipo !== "viga") || !(d(Z.comprimento, 0) > 0.05)) return;
if (!(x(Z) <= W + 0.05 && w(Z) >= W - 0.08)) return;
var _ = v(Z), $ = M(Y, _.a, _.b); if (!$) return;
var aa = [_.a[0] + (_.b[0] - _.a[0]) * $[0], _.a[1] + (_.b[1] - _.a[1]) * $[0]], ba = [_.a[0] + (_.b[0] - _.a[0]) * $[1], _.a[1] + (_.b[1] - _.a[1]) * $[1]];
X.push({ tipo: Z.tipo, id: String(Z.id), a: aa, b: ba, u: _.u, esp: _.esp, topo: w(Z) });
});
return X;
}
function O(U, V, W) {
var X = null;
W.forEach(function (Y) {
var Z = Y.b[0] - Y.a[0], _ = Y.b[1] - Y.a[1], $ = V[0] * _ - V[1] * Z;
if (Math.abs($) < 1e-6) return;
var aa = Y.a[0] - U[0], ba = Y.a[1] - U[1], ca = (aa * _ - ba * Z) / $, da = (aa * V[1] - ba * V[0]) / $;
var ea = Math.sqrt(Z * Z + _ * _), fa = 0.05 / (ea || 1);
if (ca > 1e-6 && da >= -fa && da <= 1 + fa && (!X || ca < X.t)) X = { t: ca, ap: Y, ponto: [U[0] + V[0] * ca, U[1] + V[1] * ca] };
});
return X;
}
function P(U, V, W) {
W = W || {};
var X = e(W.distMeio) ? W.distMeio : k, Y = f(U).filter(function (ia) { return ia && ia.tipo === "laje" && (!W.lajeId || String(ia.id) === String(W.lajeId)); });
var Z = e(W.bViga) ? W.bViga : l, _ = e(W.bPontalete) ? W.bPontalete : m, $ = Math.max(0, (Z - _) / 2) + 0.002;
var aa = { ok: true, distMeio: X, tolLateral: g($), pontos: [], vigas: [], semApoio: [], aviso: null }, ba = [];
f(V).forEach(function (ia, ja) {
var ka = [d(ia.x, 0), d(ia.z, 0)], la = null;
Y.forEach(function (va) { if (!la && q(ka, y(va)) && (!e(W.cota) || Math.abs(w(va) - W.cota) <= 0.35)) la = va; });
if (!la) { aa.pontos.push({ i: ja, sobre: null, meio: false }); return; }
var ma = N(U, la), na = 1e9, oa = null;
ma.forEach(function (va) { var wa = r(ka, va.a, va.b); if (wa < na) { na = wa; oa = va; } });
var pa = !oa || na > X;
aa.pontos.push({ i: ja, sobre: oa ? oa.tipo + ":" + oa.id : null, d: oa ? g(na) : null, meio: pa, viga: null, laje: String(la.id) });
if (!pa) return;
if (!oa) { aa.semApoio.push(ja); return; }
var qa = [-oa.u[1], oa.u[0]], ra = [qa, oa.u, [1, 0], [0, 1]], sa = [];
ra.forEach(function (va) {
var wa = Math.abs(va[0]) >= Math.abs(va[1]) ? va[0] : va[1], xa = wa < 0 ? [-va[0], -va[1]] : va;
var ya = O(ka, xa, ma), za = O(ka, [-xa[0], -xa[1]], ma);
if (ya && za) {
var Aa = ya.t + za.t, Ba = Math.max(2, Math.ceil(Aa / 0.25)), Ca = false, Da;
for (Da = 0; Da <= Ba && !Ca; Da++) { var Ea = -za.t + Aa * Da / Ba; if (s([ka[0] + xa[0] * Ea, ka[1] + xa[1] * Ea], y(la)) > 0.1) Ca = true; }
if (Ca) return;
}
if (ya && za) sa.push({ u: xa, Lfis: ya.t + za.t + ya.ap.esp / 2 + za.ap.esp / 2, chave: g(xa[0]).toFixed(3) + "," + g(xa[1]).toFixed(3), L: ya.t + za.t, par: [ya.ap.id, za.ap.id].sort().join("|") });
});
var ta = e(W.Lmax) ? W.Lmax : R().Lmax, ua = sa.filter(function (va) { return va.Lfis <= ta + 1e-9; });
if (ua.length) sa = ua;
ba.push({ i: ja, p: ka, laje: la, ap: ma, cands: sa });
});
function ca(ia, ja) {
var ka = [];
ia.forEach(function (la) {
var ma = la.cands.filter(function (qa) { return qa.chave === ja; })[0]; if (!ma) return;
var na = [-ma.u[1], ma.u[0]], oa = la.p[0] * na[0] + la.p[1] * na[1], pa = null;
ka.forEach(function (qa) { if (!pa && qa.par === ma.par && String(qa.laje.id) === String(la.laje.id) && Math.abs(qa.off - oa) <= $) pa = qa; });
if (!pa) { pa = { u: ma.u, chave: ja, laje: la.laje, ap: la.ap, par: ma.par, off: oa, itens: [], L: ma.L }; ka.push(pa); }
pa.itens.push(la); pa.L = Math.max(pa.L, ma.L);
});
return ka;
}
var da = [], ea = ba.slice();
while (ea.length) {
var fa = {}; ea.forEach(function (ia) { ia.cands.forEach(function (ja) { fa[ja.chave] = 1; }); });
var ga = null;
Object.keys(fa).forEach(function (ia) {
var ja = ca(ea, ia), ka = 0, la = 0; ja.forEach(function (ma) { ka += ma.itens.length; la += ma.L; });
if (!ga || ka > ga.cob || (ka === ga.cob && (ja.length < ga.gs.length || (ja.length === ga.gs.length && la < ga.tot - 1e-6)))) ga = { gs: ja, cob: ka, tot: la };
});
if (!ga || !ga.cob) { ea.forEach(function (ia) { aa.semApoio.push(ia.i); }); break; }
ga.gs.forEach(function (ia) { da.push(ia); });
var ha = {}; ga.gs.forEach(function (ia) { ia.itens.forEach(function (ja) { ha[ja.i] = 1; }); });
ea = ea.filter(function (ia) { return !ha[ia.i]; });
}
da.forEach(function (ia, ja) {
var ka = ia.itens[0].p;
var la = O(ka, ia.u, ia.ap), ma = O(ka, [-ia.u[0], -ia.u[1]], ia.ap);
if (!la || !ma) { ia.itens.forEach(function (wa) { aa.semApoio.push(wa.i); }); return; }
var na = ma.ponto, oa = la.ponto, pa = p(na, oa), qa = "vd" + (ja + 1);
var ra = ma.ap.esp / 2, sa = la.ap.esp / 2, ta = [na[0] - ia.u[0] * ra, na[1] - ia.u[1] * ra], ua = [oa[0] + ia.u[0] * sa, oa[1] + ia.u[1] * sa];
var va = { id: qa, a: [g(na[0]), g(na[1])], b: [g(oa[0]), g(oa[1])], aFis: [g(ta[0]), g(ta[1])], bFis: [g(ua[0]), g(ua[1])], ext: [g(ra), g(sa)], espApoio: [g(ma.ap.esp), g(la.ap.esp)], L: g(pa), dir: [g(ia.u[0]), g(ia.u[1])], laje: String(ia.laje.id), apoios: [ma.ap.tipo + ":" + ma.ap.id, la.ap.tipo + ":" + la.ap.id], pontos: [] };
ia.itens.forEach(function (wa) { var xa = (wa.p[0] - na[0]) * ia.u[0] + (wa.p[1] - na[1]) * ia.u[1]; va.pontos.push({ i: wa.i, x: g(wa.p[0]), z: g(wa.p[1]), s: g(Math.max(0.05, Math.min(pa - 0.05, xa))) }); aa.pontos[wa.i].viga = qa; });
aa.vigas.push(va);
});
if (aa.semApoio.length) aa.aviso = aa.semApoio.length + " pontalete(s) no meio da laje sem parede/viga para apoiar uma viga de distribuição: confira as paredes sob a laje.";
return aa;
}
var Q = { hMax: 0.25, Lmax: 6, mlc: false };
function R(U) {
var V = 0.25, W = 5, X = false, Y = U && U.semCatalogo ? null : b("MadCatalogo", "./madcatalogo.js");
if (!(Y && Y.DADOS && Y.DADOS.produtos)) return { hMax: Q.hMax, Lmax: Q.Lmax, mlc: Q.mlc, fonte: "constantes do catálogo de 12/10/2026" };
try {
f(Y && Y.DADOS && Y.DADOS.produtos).forEach(function (Z) {
if (Z.categoria !== "madeira_serrada") return;
var _ = /^nibra-mwf-(\d+)x(\d+)$/.exec(String(Z.id));
if (_ && Number(_[1]) >= 8) { V = Math.max(V, Number(_[2]) / 100); f(Z.variantes).forEach(function ($) { f($.comprimentos_m).forEach(function (aa) { if (aa > W) W = aa; }); }); }
if (/\bMLC\b|laminada colada|glulam/i.test(String(Z.nome_pt || "") + " " + String(Z.material || ""))) X = true;
});
} catch (Z) { }
return { hMax: V, Lmax: W, mlc: X };
}
function S(U) {
var V = f(U && U.contornoBase), W = u(V), X = U && U.caimento;
if (W.length < 3 || !X) return "";
var Y = W.map(function (ma) { return ma[0]; }), Z = W.map(function (ma) { return ma[1]; }), _ = Math.min.apply(null, Y), $ = Math.max.apply(null, Y), aa = Math.min.apply(null, Z), ba = Math.max.apply(null, Z);
var ca = 240, da = 170, ea = 14, fa = Math.min((ca - 2 * ea) / Math.max($ - _, 0.1), (da - 2 * ea) / Math.max(ba - aa, 0.1));
function ga(ma) { return g(ea + (ma - _) * fa); } function ha(ma) { return g(ea + (ma - aa) * fa); }
var ia = (_ + $) / 2, ja = (aa + ba) / 2, ka = Math.min($ - _, ba - aa) * 0.4;
var la = W.map(function (ma) { return ga(ma[0]) + "," + ha(ma[1]); }).join(" ");
return '<svg xmlns="http://www.w3.org/2000/svg" width="' + ca + '" height="' + da + '" viewBox="0 0 ' + ca + " " + da + '" data-caimento="' + X[0] + "," + X[1] + '" role="img" aria-label="Seta do caimento da água">' +
'<defs><marker id="tauto-seta" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#b00020"/></marker></defs>' +
'<polygon points="' + la + '" fill="#eef1f4" stroke="#445" stroke-width="1.5"/>' +
'<line x1="' + ga(ia - X[0] * ka / 2) + '" y1="' + ha(ja - X[1] * ka / 2) + '" x2="' + ga(ia + X[0] * ka / 2 + X[0] * ka / 2) + '" y2="' + ha(ja + X[1] * ka / 2 + X[1] * ka / 2) + '" stroke="#b00020" stroke-width="3" marker-end="url(#tauto-seta)"/></svg>';
}
var T = {
DIST_MEIO: k, BEIRAL_PADRAO: o, BASE_VIGA: l, BASE_PONTALETE: m,
contornoEdificacao: F, contornoAmbientes: G, aguas: K, planejar: L, arestaDaParede: I,
apoiosDaLaje: N, distribuicao: P, setaSvg: S, limitesSerrada: R, MIN_TRECHO: n, _normalFora: H
};
a.BimTelhadoAuto = T;
if (typeof module !== "undefined" && module.exports) module.exports = T;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
