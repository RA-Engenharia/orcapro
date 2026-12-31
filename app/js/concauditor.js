/*RA:6b1a05f620f11c73f20a3c2c16a4c403:9f59ca89bf35e4bc1354d135c8ba36e0*/
(function (a) {
"use strict";
function b(N, O) { if (a[N]) return a[N]; if (typeof require === "function") { try { return require(O); } catch (P) {} } return null; }
function c() { return b("ConcLanc", "./conclanc.js"); }
function d() { return b("BimArq", "./bimarq.js"); }
function e() { return b("BimEdit", "./bimedit.js"); }
function f() { return b("ConcDados", "./concdados.js"); }
function g(N) { return Array.isArray(N) ? N : []; }
function h(N, O) { if (N == null || N === "") return O; var P = Number(N); return isFinite(P) ? P : O; }
function i(N) { return Math.round(N * 10000) / 10000; }
function j(N) { return N == null ? N : JSON.parse(JSON.stringify(N)); }
function k(N) { var O = Number(N); return isFinite(O) ? O.toFixed(2).replace(".", ",") : "—"; }
function l(N) { return Math.round(N * 100); }
function m(N) { return Math.floor(N * 100 / 5 + 1e-6) * 5 / 100; }
function n(N, O) { var P = c(); return P ? P.crit(N, O) : O; }
function o(N, O) { return { x: N, z: O }; }
function p(N, O) { return o(N.x - O.x, N.z - O.z); }
function q(N, O) { return o(N.x + O.x, N.z + O.z); }
function r(N, O) { return o(N.x * O, N.z * O); }
function s(N, O) { return N.x * O.x + N.z * O.z; }
function t(N) { return Math.sqrt(N.x * N.x + N.z * N.z); }
function u(N, O) { return t(p(N, O)); }
var v = { "norma-lida": "norma (edição lida — conferir a vigente)", "literatura-primaria": "literatura (fonte primária)", "literatura-secundaria": "literatura (fonte secundária — conferir)", "decisao-produto": "regra do produto (sem fonte)", "geometria": "geometria do modelo" };
function w(N) { var O = f(); return g(O && O.auditor).filter(function (P) { return P.id === N; })[0] || { id: N, regra: "", fonte: "" }; }
function x(N) { return !(N && N.faseDemolida) && !(N && N.faseCriada === "Existente"); }
function y(N) { var O = e().eixoDaCaixa(N); return [o(O[0].x, O[0].z), o(O[1].x, O[1].z)]; }
function z(N) {
var O = h(N.rotY, 0), P = o(Math.cos(O), -Math.sin(O)), Q = o(Math.sin(O), Math.cos(O));
var R = h(N.comprimento, 0.2), S = h(N.espessura, 0.2), T = h(N.cy, 0) - h(N.altura, 0) / 2;
return { c: N, id: String(N.id), p: o(h(N.cx, 0), h(N.cz, 0)), ux: P, uz: Q, a: R, b: S, yb: T, yt: T + h(N.altura, 0), menor: Math.min(R, S), maior: Math.max(R, S) };
}
function A(N, O, P) { var Q = p(O, N.p); return Math.abs(s(Q, N.ux)) <= N.a / 2 + P && Math.abs(s(Q, N.uz)) <= N.b / 2 + P; }
function B(N) {
var O = y(N), P = p(O[1], O[0]), Q = t(P), R = h(N.cy, 0) + h(N.altura, 0) / 2;
return { c: N, id: String(N.id), a: O[0], b: O[1], u: Q > 0 ? r(P, 1 / Q) : o(1, 0), L: Q, topo: R, h: h(N.altura, 0), larg: h(N.espessura, 0.12), yb: R - h(N.altura, 0) };
}
function C(N, O) {
var P = y(N), Q = p(P[1], P[0]), R = t(Q), S = R > 0 ? r(Q, 1 / R) : o(1, 0), T = r(q(P[0], P[1]), 0.5), U = h(N.cy, 0) - h(N.altura, 0) / 2;
var V = N.tipoParede && g(N.tipoParede.camadas).filter(function (W) { return W && W.face === "nucleo"; })[0];
return { c: N, id: String(N.id), a: P[0], b: P[1], u: S, n: o(-S.z, S.x), L: R, cen: T, esp: h(N.espessura, 0.15), larg: V && h(V.e, 0) > 0.03 ? h(V.e, 0) : h(N.espessura, 0.15), yb: U, yt: U + h(N.altura, 0),
aberturas: g(O && O.aceitos).map(function (W) { return { id: W.id, t0: W.x0, t1: W.x1, y0: h(W.y0, 0), y1: h(W.y1, 0) }; }) };
}
function D(N, O) { return s(p(O, N.cen), N.u); }
function E(N, O) { return Math.abs(s(p(O, N.cen), N.n)); }
function F(N, O) { return q(N.cen, r(N.u, O)); }
function G(N) {
var O = g(N.contorno).length >= 3 ? N.contorno.map(function (S) { return o(h(S.x, 0), h(S.z, 0)); }) : (function () {
var S = h(N.comprimento, 0) / 2, T = h(N.espessura, 0) / 2, U = h(N.cx, 0), V = h(N.cz, 0);
return [o(U - S, V - T), o(U + S, V - T), o(U + S, V + T), o(U - S, V + T)];
})();
var P = O.map(function (S) { return S.x; }), Q = O.map(function (S) { return S.z; });
var R = h(N.cy, 0) + h(N.altura, 0) / 2;
return { c: N, id: String(N.id), P: O, topo: R, h: h(N.altura, 0), dx: Math.max.apply(null, P) - Math.min.apply(null, P), dz: Math.max.apply(null, Q) - Math.min.apply(null, Q),
tipo: c().tipoLajeDe(N) };
}
function H(N, O, P) {
var Q = d(), R = [], S = [];
N.forEach(function (T) {
var U = u(T.a, O) < 0.06, V = u(T.b, O) < 0.06; if (!U && !V) return;
var W = U ? P : T.a, X = V ? P : T.b, Y = p(X, W), Z = t(Y); if (!(Z > 0.05)) return;
var _ = j(T.c);
_.cx = i((W.x + X.x) / 2); _.cz = i((W.z + X.z) / 2); _.comprimento = i(Z); _.rotY = i(Math.atan2(-Y.z, Y.x));
if (_.perfil && Q) Q.recalcPeca(_); else { _.volume = i(Z * h(_.altura, 0) * h(_.espessura, 0)); _.comprimentoViga = i(Z); }
R.push({ op: "criar", id: _.id, caixa: Q ? Q.paraOp(_) : _ }); S.push(String(_.id));
});
return { ops: R, ids: S };
}
function I(N, O, P, Q, R, S) {
var T = d(), U = c(), V = U.secaoPelaParede(P.larg);
var W = T.pilarPerfil({ x: i(O.x), z: i(O.z) }, { perfil: { forma: "ret", b: i(V.L), h: i(V.b) }, material: "concreto", base: i(Q), altura: i(R - Q), rotY: i(Math.atan2(-P.u.z, P.u.x)) });
if (!W) return null;
W.id = N; W.marca = S || "P"; W.comentarios = U.ROTULO;
W.conc = { origem: "auditor", papel: "pilar", rotulo: U.ROTULO, secao: l(V.b) + " × " + l(V.L) };
W.servicos = U.servicosDe("pilar", null, null, 1);
return { op: "criar", id: N, caixa: T.paraOp(W) };
}
function J(N, O, P, Q, R, S) {
for (var T = 0; T * 0.05 <= Q + 1e-9; T++) {
var U = T === 0 ? [O] : [O + T * 0.05, O - T * 0.05];
for (var V = 0; V < U.length; V++) {
var W = U[V]; if (W - P / 2 < -N.L / 2 - 0.01 || W + P / 2 > N.L / 2 + 0.01) continue;
if (!N.aberturas.some(function (X) { return W + P / 2 > X.t0 + 0.005 && W - P / 2 < X.t1 - 0.005 && (S == null || (N.yb + X.y1 > R && N.yb + X.y0 < S)); })) return W;
}
}
return null;
}
function K(N, O, P) {
return N.filter(function (Q) { var R = D(Q, O); return E(Q, O) <= Q.esp / 2 + 0.03 && R >= -Q.L / 2 - 0.15 && R <= Q.L / 2 + 0.15 && Q.yb < P - 0.1 && Q.yt >= P - 0.35; })[0] || null;
}
function L(N) {
N = N || {};
var O = N.estado, P = e(), Q = c(), R = [];
if (!O || !P || !Q) return { problemas: [], porCodigo: {}, resumo: { pecas: 0 }, motivo: "motores não carregados" };
var S = g(O.caixas);
var T = typeof N.avaliarFam === "function" ? P.vaosDasParedes(O, N.avaliarFam) : {};
var U = S.filter(function (ha) { return ha && ha.tipo === "parede" && !ha.faseDemolida && !ha.arco; }).map(function (ha) { return C(ha, T[ha.id]); });
var V = S.filter(function (ha) { return Q.ehConcreto(ha) && ha.tipo === "pilar" && x(ha); }).map(z);
var W = S.filter(function (ha) { return Q.ehConcreto(ha) && ha.tipo === "viga" && x(ha); }).map(B);
var X = U.length ? Math.min.apply(null, U.map(function (ha) { return ha.yb; })) : 0;
var Y = S.filter(function (ha) { return Q.ehConcreto(ha) && ha.tipo === "laje" && x(ha); }).map(G).filter(function (ha) { return ha.topo > X + 0.3; });
var Z = Q.estruturaModelada ? Q.estruturaModelada(O, { avaliarFam: N.avaliarFam, categoriaFam: N.categoriaFam }).pecas : [];
var _ = V.concat(Z.filter(function (ha) { return ha.tipo === "pilar"; }).map(z));
var $ = W.concat(Z.filter(function (ha) { return ha.tipo === "viga"; }).map(B));
var aa = Y.concat(Z.filter(function (ha) { return ha.tipo === "laje"; }).map(G));
var ba = Q.contarPavimentos ? Q.contarPavimentos(O) : 1;
function ca(ha, ia, ja, ka, la, ma, na) {
var oa = w(ha);
R.push({ tipo: ha, codigo: ha, titulo: ja, texto: ka, gravidade: ia, pecas: la, solucoes: g(ma).filter(Boolean), nivel: na || "geometria", nivelRotulo: (v[na] || v.geometria) + (oa.fonte ? " · " + oa.fonte : "") });
}
function da(ha) {
var ia = [];
_.forEach(function (ja) {
if (ja.yt < ha.yb + 0.05 || ja.yb > ha.topo - 0.05) return;
var ka = p(ja.p, ha.a), la = s(ka, ha.u), ma = Math.abs(s(ka, o(-ha.u.z, ha.u.x)));
if (ma > Math.max(ja.a, ja.b) / 2 + 0.02 || la < -Math.max(ja.a, ja.b) / 2 - 0.02 || la > ha.L + Math.max(ja.a, ja.b) / 2 + 0.02) return;
ia.push({ t: Math.max(0, Math.min(ha.L, la)), id: ja.id, tipo: "pilar" });
});
return ia.sort(function (ja, ka) { return ja.t - ka.t; });
}
function ea(ha, ia) {
if (_.some(function (ka) { return A(ka, ia, 0.03) && ka.yt >= ha.topo - ha.h - 0.05 && ka.yb <= ha.topo - 0.05; })) return "pilar";
var ja = $.filter(function (ka) {
if (ka === ha || (Math.abs(ka.topo - ha.topo) > 0.1 && !(ka.yb <= ha.yb + 0.02 && ka.topo >= ha.topo - 0.02)) || Math.abs(s(ka.u, ha.u)) > 0.95) return false;
var la = p(ia, ka.a), ma = s(la, ka.u), na = Math.abs(s(la, o(-ka.u.z, ka.u.x)));
return na <= ka.larg / 2 + 0.05 && ma > -0.05 && ma < ka.L + 0.05;
})[0];
return ja ? "viga:" + ja.id : null;
}
V.forEach(function (ha) {
U.forEach(function (ia) {
if (!ia.aberturas.length || E(ia, ha.p) > ia.esp / 2 + Math.max(ha.a, ha.b) / 2) return;
var ja = D(ia, ha.p), ka = Math.abs(s(ia.u, ha.ux)) * ha.a / 2 + Math.abs(s(ia.u, ha.uz)) * ha.b / 2;
var la = ia.aberturas.filter(function (ra) { return ja + ka > ra.t0 + 0.005 && ja - ka < ra.t1 - 0.005 && ia.yb + ra.y1 > ha.yb + 0.01 && ia.yb + ra.y0 < ha.yt - 0.01; })[0];
if (!la) return;
var ma = null, na = 2 * ka, oa = J(ia, ja, na, Math.max(1.5, ia.L / 2), ha.yb, ha.yt);
if (oa != null) {
var pa = F(ia, oa), qa = H(W, ha.p, pa);
ma = { id: "mover", texto: "andar o pilar " + k(Math.abs(oa - ja)) + " m ao longo da parede " + ia.id + ", para fora do vão (as vigas que chegam nele seguem)", ops: [{ op: "mover", id: ha.c.id, cx: i(pa.x), cz: i(pa.z) }].concat(qa.ops), pecas: [ha.id].concat(qa.ids) };
}
ca("A-01", "erro", "Pilar " + (ha.c.marca || ha.id) + " no vão de " + la.id, "O pilar ocupa " + k(Math.min(ja + ka, la.t1) - Math.max(ja - ka, la.t0)) + " m do vão da porta/janela " + la.id + " (parede " + ia.id + "). Pilar não vai em abertura (Bacarji & Pinheiro 1996, p. 857).",
[ha.id, la.id], [ma || { id: "nota", texto: "não há lugar livre na parede: o engenheiro reposiciona (ou a abertura muda)" }], "literatura-primaria");
});
});
W.forEach(function (ha) {
if (ha.c && ha.c.conc && ha.c.conc.baldrame) return;
var ia = ha.c.marca || ha.id;
U.forEach(function (Ga) {
if (!Ga.aberturas.length || Math.abs(s(Ga.u, ha.u)) < 0.99) return;
if (E(Ga, ha.a) > Ga.esp / 2 + 0.05 || E(Ga, ha.b) > Ga.esp / 2 + 0.05) return;
if (!(Ga.yb < ha.topo - 0.1 && Ga.yt >= ha.topo - 0.35)) return;
var Ha = D(Ga, ha.a), Ia = D(Ga, ha.b), Ja = Math.min(Ha, Ia), Ka = Math.max(Ha, Ia);
Ga.aberturas.forEach(function (La) {
if (!(La.t1 > Ja + 0.01 && La.t0 < Ka - 0.01)) return;
if (Ga.yb + La.y0 >= ha.topo - 0.005) return;
var Ma = Ga.yb + La.y1; if (ha.yb >= Ma - 0.005) return;
var Na = ha.topo - Ma, Oa = m(Na), Pa = [];
if (Oa >= 0.2 && ha.c.perfil) Pa.push({ id: "h", texto: "baixar a viga para " + l(ha.larg) + " × " + l(Oa) + " (fundo na verga — A CALCULAR)", ops: [{ op: "ajustar", id: ha.c.id, campos: { perfil: { forma: "ret", b: i(ha.larg), h: i(Oa) } } }], pecas: [ha.id] });
else Pa.push({ id: "nota", texto: "sobra " + l(Na) + " cm entre a verga e o teto: baixar a porta/janela ou viga invertida — o engenheiro decide" });
ca("A-02", "erro", "Viga " + ia + " corta " + La.id, "O fundo da viga fica a " + k(ha.yb) + " m e o topo da porta/janela " + La.id + " a " + k(Ma) + " m (" + l(Ma - ha.yb) + " cm dentro do vão).", [ha.id, La.id], Pa, "geometria");
});
});
if (l(ha.larg) < n("vigaLarguraMinimaCm", 12) && ha.c.perfil)
ca("A-06", "erro", "Viga " + ia + " com " + l(ha.larg) + " cm de largura", "A largura mínima de viga é " + n("vigaLarguraMinimaCm", 12) + " cm (NBR 6118:2014 13.2.2; 10 cm só em caso excepcional).", [ha.id],
[{ id: "b", texto: "alargar para " + n("vigaLarguraMinimaCm", 12) + " cm", ops: [{ op: "ajustar", id: ha.c.id, campos: { perfil: { forma: "ret", b: n("vigaLarguraMinimaCm", 12) / 100, h: i(ha.h) } } }], pecas: [ha.id] }], "norma-lida");
var ja = da(ha);
var ka = [0].concat(ja.map(function (Ga) { return Ga.t; })).concat([ha.L]).filter(function (Ga, Ha, Ia) { return Ha === 0 || Ga - Ia[Ha - 1] > 0.05; });
var la = ea(ha, ha.a), ma = ea(ha, ha.b);
var na = ja.map(function (Ga) { return Ga.t; });
if (la && la.indexOf("viga") === 0) na.unshift(0); if (ma && ma.indexOf("viga") === 0) na.push(ha.L);
na = na.sort(function (Ga, Ha) { return Ga - Ha; }).filter(function (Ga, Ha, Ia) { return Ha === 0 || Ga - Ia[Ha - 1] > 0.05; });
for (var oa = 0; oa + 1 < na.length; oa++) {
var pa = na[oa + 1] - na[oa];
if (pa < 3 * ha.h - 1e-6) ca("A-10", "aviso", "Viga " + ia + " é viga-parede", "Vão de " + k(pa) + " m menor que 3 × h (" + k(3 * ha.h) + " m): viga-parede (NBR 6118:2014 14.4.2.2). ESCALAR o engenheiro.", [ha.id], [{ id: "nota", texto: "ESCALAR: dimensionamento de viga-parede" }], "norma-lida");
if (pa <= n("vaoEconomicoMaxM", 5.5) + 1e-9) continue;
var qa = pa > n("vaoEscalarM", 8.0), ra = pa > n("vaoAvisoForteM", 6.0), sa = [];
if (!qa) {
var ta = q(ha.a, r(ha.u, (na[oa] + na[oa + 1]) / 2)), ua = K(U, ta, ha.topo);
if (ua) {
var va = Q.secaoPelaParede(ua.larg), wa = J(ua, D(ua, ta), va.L, pa / 2 - 0.5, ua.yb, ha.topo);
if (wa != null) {
var xa = F(ua, wa), ya = s(p(xa, ha.a), ha.u), za = d();
var Aa = String(ha.c.id) + "-pm", Ba = j(ha.c), Ca = j(ha.c);
var Da = function (Ga, Ha, Ia) { var Ja = p(Ia, Ha), Ka = t(Ja); Ga.cx = i((Ha.x + Ia.x) / 2); Ga.cz = i((Ha.z + Ia.z) / 2); Ga.comprimento = i(Ka); Ga.rotY = i(Math.atan2(-Ja.z, Ja.x)); if (Ga.perfil && za) za.recalcPeca(Ga); return Ga; };
var Ea = q(ha.a, r(ha.u, ya));
Da(Ba, ha.a, Ea); Ca = Da(Ca, Ea, ha.b); Ca.id = String(ha.c.id) + "-b"; if (Ca.marca) Ca.marca = Ca.marca + "b";
if (Ca.conc) Ca.conc.origem = "auditor";
var Fa = I(Aa, xa, ua, ua.yb, ha.topo, (ha.c.marca || "V") + "-P");
if (Fa) sa.push({ id: "pilar", texto: "pilar intermediário a " + k(ya) + " m da ponta (fora das portas/janelas) e a viga dividida em duas", ops: [Fa, { op: "criar", id: Ba.id, caixa: za.paraOp(Ba) }, { op: "criar", id: Ca.id, caixa: za.paraOp(Ca) }], pecas: [ha.id, Aa, Ca.id] });
}
}
}
if (!sa.length) sa.push({ id: "nota", texto: qa ? "ESCALAR: vão acima de " + k(n("vaoEscalarM", 8.0)) + " m" : "sem parede embaixo para o pilar intermediário: o engenheiro concebe" });
ca("A-03", qa ? "erro" : "aviso", "Vão de " + k(pa) + " m na viga " + ia, "Acima de " + k(n("vaoEconomicoMaxM", 5.5)) + " m (vão econômico entre pilares, Bacarji & Pinheiro 1996 p. 858)" + (qa ? "; acima de 8,0 m: ESCALAR." : (ra ? "; acima de 6,0 m (aviso forte)." : ".")), [ha.id], sa, "literatura-primaria");
}
[[ha.a, la, "início"], [ha.b, ma, "fim"]].forEach(function (Ga) {
if (Ga[1]) return;
var Ha = ja.some(function (Pa) { return Pa.t > 0.3 && Pa.t < ha.L - 0.3; }), Ia = Ga[2] === "início" ? ma : la;
var Ja = K(U, Ga[0], ha.topo), Ka = [];
if (Ja) {
var La = Q.secaoPelaParede(Ja.larg), Ma = q(Ga[0], r(ha.u, (Ga[2] === "início" ? 1 : -1) * Math.max(0, La.L / 2 - 0.0)));
var Na = J(Ja, D(Ja, Ga[0]), La.L, 0.6, Ja.yb, ha.topo);
if (Na != null) { Ma = F(Ja, Na); var Oa = I(String(ha.c.id) + (Ga[2] === "início" ? "-pa" : "-pb"), Ma, Ja, Ja.yb, ha.topo, (ha.c.marca || "V") + "-P"); if (Oa) Ka.push({ id: "pilar", texto: "pilar na ponta (" + Ga[2] + ") da viga, dentro da parede " + Ja.id, ops: [Oa], pecas: [ha.id, Oa.id] }); }
}
if (!Ka.length) Ka.push({ id: "nota", texto: "sem parede embaixo da ponta: o engenheiro concebe o apoio" });
if (Ha || Ia) ca(Ha ? "A-09" : "A-11", "erro", Ha ? "Viga " + ia + " em balanço (" + Ga[2] + ")" : "Viga " + ia + " sem apoio no " + Ga[2],
Ha ? "A ponta passa do último apoio sem pilar nem viga: balanço (6118:2014 13.2.4.1-c; Em1:2026 20.6) — ESCALAR ou apoiar a ponta." : "A ponta não chega em pilar nem em viga: a viga não para em pé (equilíbrio).", [ha.id], Ka, Ha ? "norma-lida" : "geometria");
else ca("A-11", "erro", "Viga " + ia + " sem apoio nas pontas", "Nenhuma das pontas chega em pilar ou em viga.", [ha.id], Ka, "geometria");
});
});
var fa = {};
R = R.filter(function (ha) { if (ha.tipo !== "A-11" || !/nas pontas/.test(ha.titulo)) return true; var ia = ha.pecas[0]; if (fa[ia]) return false; fa[ia] = 1; return true; });
V.forEach(function (ha) {
var ia = ha.c.marca || ha.id, ja = l(ha.menor), ka = l(ha.maior), la = ja * ka;
if (ja < n("pilarLadoEspecialCm", 14) || la < n("pilarAreaMinimaCm2", 360)) {
var ma = Math.max(ja, n("pilarLadoEspecialCm", 14)), na = Math.max(ka, Math.ceil(n("pilarAreaMinimaCm2", 360) / ma));
var oa = ha.c.perfil ? { op: "ajustar", id: ha.c.id, campos: { perfil: { forma: "ret", b: i(ha.a >= ha.b ? na / 100 : ma / 100), h: i(ha.a >= ha.b ? ma / 100 : na / 100) } } } : null;
ca("A-05", "erro", "Pilar " + ia + " " + ja + " × " + ka + " abaixo do mínimo", "Lado mínimo " + n("pilarLadoMinimoCm", 19) + " cm (" + n("pilarLadoEspecialCm", 14) + " cm com γn) e área ≥ " + n("pilarAreaMinimaCm2", 360) + " cm² (NBR 6118:2014 13.2.3).", [ha.id],
[oa ? { id: "secao", texto: "passar para " + ma + " × " + na + " (A CALCULAR)", ops: [oa], pecas: [ha.id] } : { id: "nota", texto: "troque a seção em Propriedades (" + ma + " × " + na + ")" }], "norma-lida");
}
if (ka > n("pilarParedeRazao", 5) * ja) ca("A-08", "aviso", "Pilar " + ia + " é pilar-parede", ja + " × " + ka + ": lado maior > 5 × o menor (NBR 6118:2014 14.4.2.4). ESCALAR o engenheiro.", [ha.id], [{ id: "nota", texto: "ESCALAR: pilar-parede (18.5)" }], "norma-lida");
if (ha.yb <= X + 0.3) return;
var pa = _.filter(function (xa) { return xa !== ha && Math.abs(xa.yt - ha.yb) < 0.12 && u(xa.p, ha.p) < Math.max(xa.maior, ha.maior); });
var qa = pa.filter(function (xa) { return u(xa.p, ha.p) < 0.05; })[0];
if (qa) return;
if (pa.length) {
var ra = pa[0], sa = H(W, ha.p, ra.p);
ca("A-04D", "erro", "Pilar " + ia + " desalinhado com " + (ra.c.marca || ra.id), "O pilar de cima está " + l(u(ha.p, ra.p)) + " cm fora do prumo do de baixo: sem prumo = transição (Bacarji & Pinheiro 1996, p. 857).", [ha.id, ra.id],
[{ id: "alinhar", texto: "alinhar com o pilar de baixo (as vigas que chegam nele seguem)", ops: [{ op: "mover", id: ha.c.id, cx: i(ra.p.x), cz: i(ra.p.z) }].concat(sa.ops), pecas: [ha.id, ra.id].concat(sa.ids) }], "literatura-primaria");
return;
}
var ta = W.filter(function (xa) { if (Math.abs(xa.topo - ha.yb) > 0.12) return false; var ya = p(ha.p, xa.a), za = s(ya, xa.u); return Math.abs(s(ya, o(-xa.u.z, xa.u.x))) <= xa.larg / 2 + ha.menor / 2 && za > -0.1 && za < xa.L + 0.1; })[0];
if (ta) { ca("A-04T", "aviso", "Pilar " + ia + " nasce na viga " + (ta.c.marca || ta.id), "Pilar sem pilar embaixo, apoiado em viga: TRANSIÇÃO (Bacarji & Pinheiro 1996, p. 857) — ESCALAR o engenheiro.", [ha.id, ta.id], [{ id: "nota", texto: "ESCALAR: viga de transição" }], "literatura-primaria"); return; }
var ua = K(U, ha.p, ha.yb), va = [];
if (ua) { var wa = I(String(ha.c.id) + "-baixo", ha.p, ua, ua.yb, ha.yb, ha.c.marca); if (wa) va.push({ id: "descer", texto: "descer o pilar até o pavimento de baixo (dentro da parede " + ua.id + ")", ops: [wa], pecas: [ha.id, wa.id] }); }
if (!va.length) va.push({ id: "nota", texto: "nada embaixo para apoiar: o engenheiro concebe (transição)" });
ca("A-04", "erro", "Pilar " + ia + " sem continuidade", "Não há pilar nem viga embaixo dele no pavimento de baixo.", [ha.id], va, "literatura-primaria");
});
Y.forEach(function (ha) {
var ia = ha.c.marca || ha.id, ja = Math.min(ha.dx, ha.dz) + 0.15, ka = !U.some(function (Da) { return Da.yb > ha.topo - 0.1 && Da.yb < ha.topo + 0.2 && ha.P.length && (function () { var Ea = r(q(Da.a, Da.b), 0.5); return (Q._geo.dentro(Ea, ha.P) || Q._geo.distBorda(Ea, ha.P) < 0.3); })(); });
var la = l(ha.h), ma = ka ? n("lajeMinCoberturaCm", 7) : n("lajeMinPisoCm", 8);
function na(Da, Ea) {
var Fa = (Da === "macica" ? "Laje maciça " + Ea + " cm" : "Laje treliçada h " + Ea + " cm") + " — PRÉ-DIM.", Ga = [{ op: "ajustar", id: ha.c.id, campos: { tipoLaje: { id: "conc-" + Da + "-" + Ea, rotulo: Fa, espessura: Ea / 100 } } }];
if (Q.ehPreLanc(ha.c)) Ga.push({ op: "orcar", id: ha.c.id, servicos: Q.servicosDe("laje", Da, Ea, ba) });
return Ga;
}
if (ha.tipo === "macica" && ja > n("lajeMacicaVaoMaxM", 5.0) + 1e-9) {
var oa = ja > n("vaoEscalarM", 8.0), pa = n("trelicadaAlturasCm", [12, 16, 20, 25]), qa = pa.filter(function (Da) { return Da >= Math.max(12, ja * 100 / n("trelicadaHPorVao", 25)) - 1e-9; })[0] || pa[pa.length - 1];
ca("A-03L", oa ? "erro" : "aviso", "Laje maciça " + ia + " com vão de " + k(ja) + " m", "Laje maciça econômica até " + k(n("lajeMacicaVaoMaxM", 5.0)) + " m (Bacarji & Pinheiro 1996, p. 858)" + (oa ? "; acima de 8,0 m: ESCALAR." : "."), [ha.id],
[oa ? { id: "nota", texto: "ESCALAR: vão acima de 8,0 m" } : { id: "trelicada", texto: "trocar por laje treliçada h " + qa + " cm (NBR 14859-1:2002; conferir na tabela do fabricante)", ops: na("trelicada", qa), pecas: [ha.id] }], "literatura-primaria");
}
if (ha.tipo === "trelicada" && ja > n("trelicadaEnsaioVaoM", 6.0) + 1e-9) ca("A-22", "aviso", "Treliçada " + ia + " com vão de " + k(ja) + " m", "Acima de 6,0 m a NBR 14859-1:2002 (6.3.1) pede o ensaio do conjunto." + (ja > n("vaoEscalarM", 8.0) ? " Acima de 8,0 m: ESCALAR." : ""), [ha.id], [{ id: "nota", texto: "pedir ao fabricante o ensaio do conjunto / o engenheiro confere" }], "norma-lida");
if (ha.h > ja / 3) ca("A-08", "aviso", "Laje " + ia + " é placa espessa", "Espessura maior que 1/3 do vão (NBR 6118:2014 14.4.2.1). ESCALAR.", [ha.id], [{ id: "nota", texto: "ESCALAR" }], "norma-lida");
var ra = [], sa = [];
for (var ta = 0; ta < ha.P.length; ta++) {
var ua = ha.P[ta], va = ha.P[(ta + 1) % ha.P.length], wa = p(va, ua), xa = t(wa); if (xa < 0.2) continue;
var ya = r(wa, 1 / xa), za = r(q(ua, va), 0.5);
var Aa = $.some(function (Da) {
var Ea = Da.yb <= ha.topo - ha.h + 0.02 && Da.topo >= ha.topo - 0.02, Fa = Math.abs(Da.topo - (ha.topo - ha.h)) <= 0.05;
if ((Math.abs(Da.topo - ha.topo) > 0.08 && !Ea && !Fa) || Math.abs(s(Da.u, ya)) < 0.98) return false;
var Ga = p(za, Da.a), Ha = Math.abs(s(Ga, o(-Da.u.z, Da.u.x))); if (Ha > Da.larg / 2 + 0.25) return false;
var Ia = s(p(ua, Da.a), Da.u), Ja = s(p(va, Da.a), Da.u), Ka = Math.max(0, Math.min(Ia, Ja)), La = Math.min(Da.L, Math.max(Ia, Ja));
return La - Ka >= 0.5 * xa;
});
if (Aa) continue;
var Ba = aa.some(function (Da) { return Da !== ha && Math.abs(Da.topo - ha.topo) < 0.08 && Q._geo.distBorda(za, Da.P) < 0.3; });
if (Ba) continue;
var Ca = U.filter(function (Da) { return Math.abs(s(Da.u, ya)) > 0.98 && E(Da, za) <= Da.esp / 2 + 0.25 && Math.abs(D(Da, za)) <= Da.L / 2 + 0.05 && Da.yt >= ha.topo - ha.h - 0.1 && Da.yb < ha.topo - 0.5; })[0];
if (Ca) { sa.push(Ca.id); continue; }
ra.push(k(xa) + " m");
}
Q._geo.escadasDe(O).forEach(function (Da) {
if (!(Da.yb < ha.topo - 1.0 && Da.yt >= ha.topo - ha.h - 0.6)) return;
var Ea = r(Da.P.reduce(function (Ka, La) { return q(Ka, La); }, o(0, 0)), 1 / Da.P.length);
if (!Q._geo.dentro(Ea, ha.P)) return;
var Fa = g(ha.c.furos).some(function (Ka) { var La = g(Ka && Ka.pts).map(function (Ma) { return o(h(Ma.x, 0), h(Ma.z, 0)); }); return La.length >= 3 && Q._geo.dentro(Ea, La); });
if (Fa) return;
var Ga = Q._geo.furoEscada(Da, ha.P), Ha = d(), Ia = null;
if (Ga && Ha) {
var Ja = j(ha.c); Ja.furos = g(Ja.furos).concat([{ pts: Ga.map(function (Ka) { return { x: i(Ka.x), z: i(Ka.z) }; }) }]);
if (Ha.recalcLaje) Ha.recalcLaje(Ja);
if (g(Ja.furos).length > g(ha.c.furos).length) Ia = { id: "furo", texto: "abrir o vão da escada na laje (furo pela planta da escada " + Da.id + ")", ops: [{ op: "criar", id: ha.c.id, caixa: Ha.paraOp(Ja) }], pecas: [ha.id, Da.id] };
}
ca("A-23", "erro", "Laje " + ia + " fecha a escada " + Da.id, "A escada " + Da.id + " sobe até a laje " + ia + " e a laje passa por cima dela, sem o vão (o furo).", [ha.id, Da.id],
[Ia || { id: "nota", texto: "abra o vão da escada na laje (Modificar › furo) — o furo não coube automaticamente" }], "geometria");
});
if (ra.length) ma = Math.max(ma, n("lajeMinBalancoCm", 10));
if (ha.tipo === "macica" && la < ma) ca("A-07", "erro", "Laje " + ia + " com " + la + " cm", "Laje maciça " + (ra.length ? "em balanço" : (ka ? "de cobertura" : "de piso") + " não em balanço") + ": mínimo " + ma + " cm (NBR 6118:2014 13.2.4.1-" + (ra.length ? "c" : (ka ? "a" : "b")) + ").", [ha.id],
[{ id: "h", texto: "passar para " + ma + " cm", ops: na("macica", ma), pecas: [ha.id] }], "norma-lida");
if (sa.length) ca("A-14", "aviso", "Laje " + ia + " apoiada direto em parede", "Borda sobre a parede " + sa.filter(function (Da, Ea, Fa) { return Fa.indexOf(Da) === Ea; }).join(", ") + " sem viga: a carga da laje vai para a alvenaria (Bastos, Lajes, 3.4.5) — o engenheiro decide viga ou apoio.", [ha.id].concat(sa), [{ id: "nota", texto: "rode o Pré-lançar estrutura (viga sob a parede) ou confirme a alvenaria como apoio" }], "literatura-primaria");
if (ra.length) ca("A-09", "erro", "Laje " + ia + " com borda livre (balanço)", ra.length + " borda(s) sem viga, parede ou outra laje (" + ra.join(", ") + "): balanço — mínimo 10 cm e γn (NBR 6118:2014 13.2.4.1-c); marquise: Em1:2026 20.6. ESCALAR.", [ha.id], [{ id: "nota", texto: "ESCALAR: laje em balanço (ou feche a borda com uma viga)" }], "norma-lida");
});
if (S.some(Q.ehPreLanc)) {
ca("A-16", "aviso", "CAA II e C25 assumidos", "Classe de agressividade e fck não foram escolhidos pelo engenheiro: valem CAA II e C25 (NBR 6118:2014 Tabelas 6.1 e 7.1).", [], [{ id: "nota", texto: "o engenheiro confirma a CAA e o fck" }], "norma-lida");
if (!g(O.fundacoes).length) ca("A-17", "aviso", "Sem sondagem: fundação não pré-lançada", "Sem SPT a NBR 6122:2022 (4.3) não deixa escolher o tipo de fundação.", V.filter(function (ha) { return ha.yb <= X + 0.3; }).map(function (ha) { return ha.id; }), [{ id: "nota", texto: "importe a sondagem (Estrutura › Sondagem) e lance a fundação" }], "norma-lida");
}
var ga = {}; R.forEach(function (ha) { ga[ha.tipo] = (ga[ha.tipo] || 0) + 1; });
return { problemas: R, porCodigo: ga, resumo: { pilares: V.length, vigas: W.length, lajes: Y.length, erros: R.filter(function (ha) { return ha.gravidade === "erro"; }).length } };
}
var M = { auditar: L, VERSAO: 1 };
a.ConcAuditor = M;
if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
