/*RA:96c6213d7a966bb5b5318879277153d9:bc2421b843808ce3fc093fc0c22268c1*/
(function (a) {
"use strict";
function b(K, L) { if (a[K]) return a[K]; if (typeof require === "function") { try { return require(L); } catch (M) {} } return null; }
function c() { return b("MobAuto", "./mobauto.js"); }
function d() { return b("MobRegras", "./mobregras.js"); }
function e() { return b("FamiliasCat", "./familiascat.js"); }
function f(K) { return Array.isArray(K) ? K : []; }
function g(K, L) { var M = Number(K); return K != null && K !== "" && isFinite(M) ? M : L; }
function h(K) { return K == null ? "" : String(K); }
function i(K) { return Math.round(K * 10000) / 10000; }
function j(K) { return (Math.round(K * 100) / 100).toFixed(2).replace(".", ","); }
function k(K) { return d().CRITERIOS[K].valor; }
function l(K, L) { return K[0] * L[0] + K[1] * L[1]; }
function m(K, L) { return [K[0] - L[0], K[1] - L[1]]; }
function n(K) { return Math.sqrt(K[0] * K[0] + K[1] * K[1]); }
function o(K, L) { return L.test(K || ""); }
function p(K, L) {
var M = K.cat, N = K.L, O = K.P, P = [];
function Q(U, V) { P.push({ x0: -N / 2, x1: N / 2, z0: O, z1: O + k(U), crit: U, rotulo: V }); }
if (o(M, /^cama-|^beliche/)) {
var R = k("circDorm"), S = o(M, /solteiro|beliche/);
P.push({ x0: -N / 2 - R, x1: -N / 2, z0: 0.5, z1: O, crit: "circDorm", rotulo: "lateral da cama", lado: -1, encostavel: S });
P.push({ x0: N / 2, x1: N / 2 + R, z0: 0.5, z1: O, crit: "circDorm", rotulo: "lateral da cama", lado: 1, encostavel: S });
P.push({ x0: -N / 2, x1: N / 2, z0: O, z1: O + R, crit: "circDorm", rotulo: "pé da cama" });
} else if (o(M, /^guarda-roupa/)) Q(/correr/i.test(K.pecaNome || K.nome) ? "circDorm" : "roupeiroGiro", "frente do guarda-roupa");
else if (M === "planejado-roupeiro") Q(L && L.tipo === "closet" ? "closetCorredor" : "roupeiroGiro", "frente do armário");
else if (o(M, /^(comoda|estante|buffet|aparador)/)) Q("circDorm", "frente da peça");
else if (M === "rack-painel-tv") Q("mesaTv", "frente do móvel da TV");
else if (o(M, /^sofa-(2|3|retratil|canto)/)) Q("sofaMesaMin", "frente do sofá");
else if (o(M, /^mesa-(jantar|reuniao)/) || (M === "mesa-cadeira-varanda-gourmet" && /mesa/i.test(K.nome))) {
var T = k("jantarParede"); P.push({ x0: -N / 2 - T, x1: N / 2 + T, z0: -T, z1: O + T, crit: "jantarParede", rotulo: "em volta da mesa", volta: true });
} else if (o(M, /^(escrivaninha|mesa-escritorio)/) && K.encostada) Q("homeRecuo", "recuo da cadeira");
else if (o(M, /^(tanque|lava-seca)/)) Q("lavFrente", "frente da peça");
else if (o(M, /^(planejado-base|geladeira|fogao)/)) Q("cozCorredor", "corredor de trabalho");
else if (o(M, /^(balcao|sofa-espera|armario-baixo|vitrine|churrasqueira)/)) Q("circPrincipal", "frente da peça");
else if (o(M, /^maca/)) {
P.push({ x0: N / 2, x1: N / 2 + k("circPrincipal"), z0: 0, z1: O, crit: "circPrincipal", rotulo: "lado do atendimento", lado: 1, ou: "maca" });
P.push({ x0: -N / 2 - k("circPrincipal"), x1: -N / 2, z0: 0, z1: O, crit: "circPrincipal", rotulo: "lado do atendimento", lado: -1, ou: "maca" });
}
return P;
}
var q = [[/^cadeira-jantar$|varanda/, /^mesa-(jantar|cadeira-varanda)/, 1.3], [/^cadeira-escritorio|^cadeira-visitante|^gaveteiro/, /^(escrivaninha|mesa-escritorio|mesa-reuniao|balcao)/, 1.5],
[/^criado-mudo$|^colchao$/, /^cama-|^beliche/, 1.2], [/^tv$/, /^rack-painel-tv$/, 0.8], [/^coifa|^planejado-aereo$/, /^(fogao|planejado-base|geladeira)/, 1.5], [/^cadeira-escritorio/, /^mesa-reuniao/, 1.5]];
function r(K, L) {
for (var M = 0; M < q.length; M++) {
if (!q[M][0].test(K.cat || "")) continue;
var N = null, O = q[M][2];
L.forEach(function (P) { if (P === K || !q[M][1].test(P.cat || "") || !P.fp || !K.fp) return; var Q = n(m(P.fp.c, K.fp.c)) - Math.max(P.fp.hu, P.fp.hv); if (Q < O) { O = Q; N = P; } });
if (N) return N.dono || N.id;
}
return null;
}
function s(K) {
var L = K.filter(function (M) { return o(M.cat, /^(planejado-base|geladeira|fogao)/); });
L.forEach(function (M) { L.forEach(function (N) { if (N !== M && Math.abs(l(M.fp.v, N.fp.v)) > 0.99 && n(m(M.fp.c, N.fp.c)) < M.fp.hu + N.fp.hu + 0.6) { var O = M.dono || N.dono || ("fila:" + M.id); M.dono = O; N.dono = O; } }); });
}
function t(K, L, M) {
var N = c(), O = M == null ? null : M;
if (L.volta) { var P = O == null ? k(L.crit) : O; return N.obb(K.B, K.r, -K.L / 2 - P, K.L / 2 + P, -P, K.P + P); }
if (O == null) return N.obb(K.B, K.r, L.x0, L.x1, L.z0, L.z1);
if (L.z0 >= K.P - 1e-6) return N.obb(K.B, K.r, L.x0, L.x1, L.z0, L.z0 + O);
if (L.x0 >= K.L / 2 - 1e-6) return N.obb(K.B, K.r, L.x0, L.x0 + O, L.z0, L.z1);
return N.obb(K.B, K.r, L.x1 - O, L.x1, L.z0, L.z1);
}
function u(K, L, M) {
var N = c(); if (!N.dentroUso(K, M)) return { ok: false, porque: "parede" };
for (var O = 0; O < K.obst.length; O++) {
var P = K.obst[O]; if (P.leve || P.id === L.id || P.y0 > 1.8 || (P.grupo && P.grupo === L.dono)) continue;
if (N.sobrepoe(M, P.fp)) return { ok: false, porque: P.nome, id: P.id };
}
return { ok: true };
}
function v(K, L, M) {
var N = k(M.crit), O = 0, P = N, Q;
if (u(K, L, t(L, M, N)).ok) return { ok: true, sobra: N, req: N };
for (Q = 0; Q < 12; Q++) { var R = (O + P) / 2; if (u(K, L, t(L, M, R)).ok) O = R; else P = R; }
return { ok: false, sobra: O, req: N, bate: u(K, L, t(L, M, N)) };
}
function w(K, L, M, N, O) {
var P = c(), Q = L.y0, R = { fp: P.obb(M, N, -O.L / 2, O.L / 2, 0, O.P), y0: Q, y1: Q + O.A, grupo: L.dono || L.id, nome: L.nome, ignorar: [L.id], usos: [] };
var S = { id: L.id, cat: L.cat, nome: O.nome || L.nome, pecaNome: O.nome || L.pecaNome, L: O.L, P: O.P, B: M, r: N, dono: L.dono || L.id, encostada: L.encostada };
p(S, K).forEach(function (U) { if (U.encostavel && x(K, S, U)) return; var V = { obb: t(S, U), prof: k(U.crit), crit: U.crit, rotulo: U.rotulo }; R.usos.push(V); });
var T = P.validar(K, R); if (T) return T;
return null;
}
function x(K, L, M) { var N = c(), O = N.obb(L.B, L.r, M.lado < 0 ? -L.L / 2 - 0.06 : L.L / 2 + 0.01, M.lado < 0 ? -L.L / 2 - 0.01 : L.L / 2 + 0.06, 0.1, L.P - 0.1); return !N.cantos(O).some(function (P) { return N.dentro(P, K.geo.pts); }); }
function y(K, L, M, N, O) {
var P = c(), Q = N ? P.noMundo(L, M, 0, O / 2) : L, R = [{ op: "mover", id: K.id, cx: i(Q[0]), cz: i(Q[1]) }];
if (Math.abs(M - K.r) > 1e-4) R.push({ op: "instancia", id: K.id, rotY: i(M) });
return R;
}
function z(K, L) {
var M = c(), N = { L: L.L, P: L.P, A: L.A, nome: L.nome }, O = [];
function P(W, X, Y) { if (O.length >= 6) return; if (!w(K, L, W, X, N) && C(K, L, W, X, N)) O.push({ B: W, r: X, d: Y }); }
if (!L.cen) {
var Q = [];
K.geo.edges.forEach(function (W) {
M.livres(W, L.y0, L.y0 + L.A).forEach(function (X) {
if (X[1] - X[0] < L.L - 1e-6) return;
for (var Y = X[0] + L.L / 2; Y <= X[1] - L.L / 2 + 1e-6; Y += 0.05) { var Z = [W.a[0] + W.d[0] * Y + W.n[0] * 0.003, W.a[1] + W.d[1] * Y + W.n[1] * 0.003]; Q.push({ B: Z, r: W.r, d: n(m(Z, L.B)) }); }
});
});
Q.sort(function (W, X) { return W.d - X.d; });
for (var R = 0; R < Q.length && R < 600 && O.length < 6; R++) if (Q[R].d > 0.02) P(Q[R].B, Q[R].r, Q[R].d);
} else {
for (var S = 0.05; S <= 2.0 && O.length < 6; S += 0.05) {
var T = Math.max(8, Math.round(2 * Math.PI * S / 0.05));
for (var U = 0; U < T && O.length < 6; U++) { var V = 2 * Math.PI * U / T; P([L.B[0] + Math.cos(V) * S, L.B[1] + Math.sin(V) * S], L.r, S); }
}
}
return O.map(function (W) { return { id: "reposicionar", texto: "Reposicionar " + L.nome + " a " + j(W.d) + " m (posição livre mais perto)", ops: y(L, W.B, W.r, L.cen, L.P), pecas: [L.id] }; });
}
function A(K, L) {
var M = c();
if (/^(sofa-(2|3|retratil|canto)|poltrona|mesa-centro|mesa-lateral|puff)/.test(L.cat || "")) return [{ obb: M.encolher(L.fp, -0.5) }];
return p(L, K).filter(function (N) { return !(N.encostavel && x(K, L, N)); }).map(function (N) { return { obb: t(L, N), prof: k(N.crit), crit: N.crit, rotulo: N.rotulo }; });
}
function B(K) {
if (K._alc) return K._alc;
var L = c(), M = L.grade(K, []), N = L.alcance(K, M, K.passagem), O = {};
K.alvos.forEach(function (P) { O[P.id] = !N || P.usos.some(function (Q) { return L.chega(M, N, Q.obb); }); });
K._alc = O; return O;
}
function C(K, L, M, N, O) {
var P = c(); if (!K.temPorta) return true;
var Q = P.obb(M, N, -O.L / 2, O.L / 2, 0, O.P), R = K.obst;
K.obst = R.filter(function (Y) { return Y.id !== L.id; });
var S = P.grade(K, L.y0 < 1.0 && !L.leve ? [Q] : []), T = P.alcance(K, S, K.passagem), U = true;
var V = { id: L.id, cat: L.cat, nome: L.nome, L: O.L, P: O.P, B: M, r: N, fp: Q, encostada: L.encostada }, W = A(K, V), X = B(K);
if (T) {
K.alvos.forEach(function (Y) { if (Y.id === L.id || !U || !X[Y.id]) return; if (!Y.usos.some(function (Z) { return P.chega(S, T, Z.obb); })) U = false; });
if (U && W.length && !W.some(function (Y) { return P.chega(S, T, Y.obb); })) U = false;
}
K.obst = R;
return U;
}
function D(K, L) {
var M = e(), N = c();
if (L.famId === "ra-plan-armario") {
var O = K.geo.edges.filter(function (ba) { return Math.abs(l(ba.n, N.eixoV(L.r))) > 0.99 && Math.abs(l(m(L.B, ba.a), ba.n)) < 0.05; })[0];
if (!O) return [];
var P = l(m(L.B, O.a), O.d), Q = N.livres(O, L.y0, L.y0 + L.A), R = N.obb([O.a[0] + O.d[0] * O.len / 2, O.a[1] + O.d[1] * O.len / 2], O.r, -O.len / 2, O.len / 2, 0, L.P + 0.02);
K.obst.forEach(function (ba) {
if (ba.id === L.id || ba.leve || !(ba.y0 < L.y0 + L.A - 0.01 && L.y0 < ba.y1 - 0.01) || !N.sobrepoe(ba.fp, R)) return;
var ca = N.cantos(ba.fp).map(function (ga) { return l(m(ga, O.a), O.d); }), da = Math.min.apply(null, ca), ea = Math.max.apply(null, ca), fa = [];
Q.forEach(function (ga) { if (ea <= ga[0] || da >= ga[1]) { fa.push(ga); return; } if (da > ga[0]) fa.push([ga[0], da]); if (ea < ga[1]) fa.push([ea, ga[1]]); });
Q = fa;
});
var S = Q.filter(function (ba) { return P >= ba[0] - 0.05 && P <= ba[1] + 0.05; })[0] || Q.sort(function (ba, ca) { return Math.abs((ba[0] + ba[1]) / 2 - P) - Math.abs((ca[0] + ca[1]) / 2 - P); })[0];
if (!S) return [];
var T = Math.floor((S[1] - S[0]) * 100) / 100; if (T < 0.3 || T >= L.L - 0.01) return [];
var U = (S[0] + S[1]) / 2, V = [O.a[0] + O.d[0] * U + O.n[0] * 0.003, O.a[1] + O.d[1] * U + O.n[1] * 0.003];
if (w(K, L, V, L.r, { L: T, P: L.P, A: L.A })) return [];
return [{ id: "trocar", texto: "Ajustar a largura total a " + j(T) + " m (o trecho livre da parede)", ops: [{ op: "mover", id: L.id, cx: i(V[0]), cz: i(V[1]) }, { op: "instancia", id: L.id, inst: { Largura_total: T } }], pecas: [L.id] }];
}
if (!M || !/^ra-cat-/.test(L.famId)) return [];
var W = M.alternativas(L.famId, L.tipoId, 60).filter(function (ba) { return ba.largura <= L.L + 1e-6 && (ba.largura < L.L - 0.01 || ba.profundidade < L.P - 0.01); });
W.sort(function (ba, ca) { return (ca.largura * ca.profundidade) - (ba.largura * ba.profundidade); });
var X = [];
for (var Y = 0; Y < W.length && X.length < 4; Y++) {
var Z = W[Y], _ = N.caixaDe(K.aval, L.famId, Z.tipoId, {}), $ = { L: _ ? _.L : Z.largura, P: _ ? _.P : Z.profundidade, A: _ ? _.A : Z.altura, nome: Z.nome };
var aa = L.cen ? N.noMundo(L.B, L.r, 0, (L.P - $.P) / 2) : L.B;
if (w(K, L, aa, L.r, $) || !C(K, L, aa, L.r, $)) continue;
X.push({ id: "trocar", texto: "Trocar por " + Z.nome + " (" + j($.L) + " × " + j($.P) + " m, " + Z.precoTexto + ")", ops: [{ op: "instancia", id: L.id, tipoId: Z.tipoId }], pecas: [L.id] });
}
return X;
}
function E(K) {
if (!K || String(K.id).indexOf(c().PREF) !== 0) return [];
return [{ id: "retirar", ultimoRecurso: true, texto: "Retirar " + K.nome + " deste ambiente — não há posição livre que caiba", ops: [{ op: "apagar", id: K.id }], pecas: [K.id] }];
}
function F(K) {
K = K || {};
var L = c(), M = d(), N = K.estado, O = K.avaliarFam, P = L.leitura(N, O), Q = [], R = L.analisarOps(K.ops);
var S = K.ambientes ? K.ambientes.map(String) : null, T = {};
f(N && N.ambientes).forEach(function ($) { if ($) T[String($.id)] = $; });
var U = {}; f(N && N.familias).forEach(function ($) { if ($) U[String($.id)] = $; });
function V($, aa, ba, ca, da, ea, fa, ga, ha) {
var ia = ba ? M.criterio(ba) || { regra: ba, nivel: M.cite(ba).nivel, fonte: M.cite(ba).fonte } : null;
Q.push({ tipo: $, codigo: $, gravidade: aa, ambiente: ga.id, ambienteNome: ga.nome, regra: ia ? ia.regra : null, nivel: ia ? ia.nivel : "P", nivelRotulo: ia ? (M.NIVEIS[ia.nivel] || "") + (ia.fonte ? " — " + ia.fonte : "") : "",
titulo: ca, texto: da, pecas: f(ea).map(String), solucoes: f(fa).filter(function (ja) { return !!ja; }), chave: ha || ($ + "|" + f(ea).join(",")) });
}
P.ambientes.filter(function ($) { return !S || S.indexOf(String($.id)) >= 0; }).forEach(function ($) {
var aa = (T[$.id] && T[$.id].params) || {}, ba = M.classificar($.nome, { area: $.area, usuario: h(aa.Uso_mobiliario) || null });
var ca = ba.id || "generico", da = L.novoCtx({ opc: { estilo: "contemporaneo", padrao: "medio", acessivel: !!K.acessivel || /\b(pne|pcd|acessivel)\b/.test(M.normalizar($.nome)), opcionais: true }, avaliarFam: O, estado: N }, P, $, ca, R);
var ea = da.existentes.filter(function (Ja) { return Ja.fp; });
if (!ea.length) return;
ea.forEach(function (Ja) { Ja.encostada = !Ja.cen && da.geo.edges.some(function (Ka) { return Math.abs(l(L.eixoV(Ja.r), Ka.n)) > 0.99 && Math.abs(l(m(Ja.B, Ka.a), Ka.n)) < 0.06; }); });
s(ea);
ea.forEach(function (Ja) { if (!Ja.dono) Ja.dono = r(Ja, ea) || null; });
ea.forEach(function (Ja) { da.obst.push({ id: Ja.id, fp: Ja.fp, y0: Ja.y0, y1: Ja.y1, leve: Ja.leve, grupo: Ja.dono || Ja.id, nome: Ja.nome }); Ja.dono = Ja.dono || Ja.id; });
da.temPorta = da.z.portas.length + da.z.abertos.length > 0;
ea.forEach(function (Ja) {
var Ka = p(Ja, da).filter(function (Ma) { return !(Ma.encostavel && x(da, Ja, Ma)); }).map(function (Ma) { return { obb: t(Ja, Ma), prof: k(Ma.crit), crit: Ma.crit, rotulo: Ma.rotulo }; });
Ka.forEach(function (Ma) { da.usos.push({ obb: Ma.obb, grupo: Ja.dono, dono: Ja.nome, id: Ja.id, prof: Ma.prof, crit: Ma.crit, rotulo: Ma.rotulo }); });
var La = A(da, Ja); if (La.length && !Ja.leve) da.alvos.push({ id: Ja.id, nome: Ja.nome, usos: La });
});
var fa = "\"" + $.nome + "\"";
function ga(Ja) { return K.semSolucoes ? [] : z(da, Ja).concat(D(da, Ja)).concat(E(Ja)); }
ea.forEach(function (Ja) {
var Ka = Ja.y1, La;
if (!L.obbDentro(Ja.fp, da.geo.pts, 0.02)) { V("MOB_FORA", "erro", null, Ja.nome + " sai do ambiente", fa + ": " + Ja.nome + " atravessa a parede ou passa do contorno do ambiente" + (Ja.famId === "ra-plan-armario" ? " (a largura total é maior que o trecho de parede)" : "") + ".", [Ja.id], ga(Ja), $); return; }
for (La = 0; La < da.z.portas.length; La++) if (Ja.y0 < 2.15 && L.sobrepoe(Ja.fp, da.z.portas[La].obb)) { V("MOB_PORTA", "erro", "faixaPorta", Ja.nome + " bloqueia a porta", fa + ": " + Ja.nome + " está no arco da porta " + da.z.portas[La].id + " ou na faixa livre de " + j(k("faixaPorta")) + " m na frente dela.", [Ja.id, da.z.portas[La].id], ga(Ja), $); return; }
for (La = 0; La < da.z.janelas.length; La++) { var Ma = da.z.janelas[La]; if (Ka > Ma.peitoril - 0.02 && Ja.y0 < Ma.topo && L.sobrepoe(Ja.fp, Ma.obb)) { V("MOB_JANELA", "aviso", "janelaFaixa", Ja.nome + " na frente da janela", fa + ": " + Ja.nome + " tem " + j(Ka) + " m de altura e fica na frente da janela " + Ma.id + " (peitoril " + j(Ma.peitoril) + " m).", [Ja.id, Ma.id], K.semSolucoes ? [] : z(da, Ja), $); break; } }
});
for (var ha = 0; ha < ea.length; ha++) for (var ia = ha + 1; ia < ea.length; ia++) {
var ja = ea[ha], ka = ea[ia];
if (ja.leve || ka.leve || !(ja.y0 < ka.y1 - 0.01 && ka.y0 < ja.y1 - 0.01) || !L.sobrepoe(ja.fp, ka.fp, 0.01)) continue;
if ((ja.cat === "tv" && ka.cat === "rack-painel-tv") || (ka.cat === "tv" && ja.cat === "rack-painel-tv")) continue;
var la = /^mesa-/.test(ja.cat || "") && L.mesaRedonda(ja.L, ja.P, ja.pecaNome || ja.nome), ma = /^mesa-/.test(ka.cat || "") && L.mesaRedonda(ka.L, ka.P, ka.pecaNome || ka.nome);
if ((la && !L.obbNoCirculo(ka.fp, ja.fp.c, Math.min(ja.fp.hu, ja.fp.hv))) || (ma && !L.obbNoCirculo(ja.fp, ka.fp.c, Math.min(ka.fp.hu, ka.fp.hv)))) continue;
if ((/^cadeira-escritorio/.test(ja.cat || "") && ja.dono === ka.id) || (/^cadeira-escritorio/.test(ka.cat || "") && ka.dono === ja.id)) continue;
var na = !!R.mexidas[ja.id], oa = !!R.mexidas[ka.id];
var pa = na !== oa ? (na ? ja : ka) : (ja.auto !== ka.auto ? (ja.auto ? ka : ja) : (ja.fp.hu * ja.fp.hv <= ka.fp.hu * ka.fp.hv ? ja : ka));
V("MOB_SOBREPOSTO", "erro", null, ja.nome + " e " + ka.nome + " se sobrepõem", fa + ": " + ja.nome + " e " + ka.nome + " ocupam o mesmo lugar.", [ja.id, ka.id], ga(pa), $);
}
ea.forEach(function (Ja) {
var Ka = p(Ja, da), La = Ka.filter(function (Na) { return Na.ou; });
if (La.length > 1) { var Ma = La.map(function (Na) { return { fx: Na, m: v(da, Ja, Na) }; }); if (Ma.some(function (Na) { return Na.m.ok; })) Ka = Ka.filter(function (Na) { return !Na.ou; }); else { Ma.sort(function (Na, Oa) { return Oa.m.sobra - Na.m.sobra; }); Ka = Ka.filter(function (Na) { return !Na.ou; }).concat([Ma[0].fx]); } }
Ka.forEach(function (Na) {
if (Na.encostavel && x(da, Ja, Na)) return;
var Oa = v(da, Ja, Na);
if (Oa.ok) {
if (Ja.cat && /^cama-(casal|queen|king)/.test(Ja.cat) && Na.crit === "circDorm") {
var Pa = { x0: Na.x0, x1: Na.x1, z0: Na.z0, z1: Na.z1, crit: "vaoLateralCasal", rotulo: Na.rotulo, lado: Na.lado }, Qa = v(da, Ja, Pa);
if (!Qa.ok) V("MOB_LATERAL_CASAL", "aviso", "vaoLateralCasal", Ja.nome + ": " + Na.rotulo + " de " + j(Qa.sobra) + " m", fa + ": " + Na.rotulo + " com " + j(Qa.sobra) + " m — o preferível é " + j(k("vaoLateralCasal")) + "–0,90 m (o mínimo de " + j(k("circDorm")) + " m está atendido).", [Ja.id], [], $);
}
return;
}
var Ra = Oa.bate && Oa.bate.id ? [Oa.bate.id] : [], Sa = Ra.length ? ea.filter(function (Ua) { return Ua.id === Ra[0]; })[0] : null;
var Ta = Sa && (R.mexidas[Sa.id] || !Sa.auto) ? Sa : Ja;
V("MOB_CIRCULACAO", "erro", Na.crit, Ja.nome + ": " + Na.rotulo + " de " + j(Oa.sobra) + " m", fa + ": " + Na.rotulo + " — sobra " + j(Oa.sobra) + " m, a regra pede " + j(Oa.req) + " m" + (Oa.bate && Oa.bate.porque ? " (" + (Oa.bate.porque === "parede" ? "bate na parede" : "bate em " + Oa.bate.porque) + ")" : "") + ".", [Ja.id].concat(Ra), Ta === Ja ? ga(Ja) : ga(Sa).concat(ga(Ja)), $, "MOB_CIRCULACAO|" + Ja.id + "|" + Na.rotulo + "|" + (Na.lado || 0));
});
});
if (da.temPorta && da.alvos.length) {
var qa = L.grade(da, []), ra = L.alcance(da, qa, da.passagem);
if (ra) da.alvos.forEach(function (Ja) {
if (Ja.usos.some(function (La) { return L.chega(qa, ra, La.obb); })) return;
var Ka = ea.filter(function (La) { return La.id === Ja.id; })[0];
V("MOB_SEM_ACESSO", "erro", da.passagemCrit, "sem passagem até " + Ja.nome, fa + ": não há passagem de " + j(da.passagem) + " m da porta até " + Ja.nome + ".", [Ja.id], Ka ? ga(Ka) : [], $);
});
} else if (!da.temPorta) V("MOB_SEM_PORTA", "aviso", null, "ambiente sem porta modelada", fa + ": sem porta nem lado aberto no modelo — a passagem até as peças não foi conferida. Lance as portas (Portas e janelas automáticas).", [], [], $);
if (da.o.acessivel) {
var sa = L.grade(da, []), ta = k(da.giroCrit) / 2 / sa.h, ua = false;
for (var va = 0; va < sa.dist.length && !ua; va++) if (sa.dist[va] >= ta) ua = true;
if (!ua) V("MOB_GIRO", "erro", da.giroCrit, "sem área de giro", fa + ": projeto acessível — não sobra um círculo livre de Ø " + j(k(da.giroCrit)) + " m entre as peças.", ea.map(function (Ja) { return Ja.id; }), [], $);
}
var wa = ea.filter(function (Ja) { return Ja.cat === "tv"; })[0], xa = ea.filter(function (Ja) { return /^sofa-(2|3|retratil|canto)/.test(Ja.cat || ""); })[0];
if (wa && xa) {
var ya = e() && e().peca ? e().peca(wa.tipoId) : null, za = ya ? L.diagTv(ya) : null;
if (za) {
var Aa = L.noMundo(xa.B, xa.r, 0, xa.P), Ba = Math.abs(l(m(Aa, wa.B), L.eixoV(wa.r)));
if (Ba < za * k("tvMin") - 0.02 || Ba > za * k("tvMax") + 0.02) V("MOB_TV_DISTANCIA", "aviso", "tvMin", "sofá a " + j(Ba) + " m da TV", fa + ": o sofá está a " + j(Ba) + " m da TV de " + Math.round(za / 0.0254) + "\" — a faixa é " + j(za * k("tvMin")) + "–" + j(za * k("tvMax")) + " m (diagonal × " + j(k("tvMin")) + "–" + j(k("tvMax")) + ").", [wa.id, xa.id],
K.semSolucoes ? [] : [I(da, wa, Ba)], $);
}
}
var Ca = {};
ea.forEach(function (Ja) { var Ka = e() && e().peca ? e().peca(Ja.tipoId) : null, La = Ka ? L.kitDe(Ka.n) : 0; if (La > 1) (Ca[Ja.tipoId] = Ca[Ja.tipoId] || { k: La, nome: Ka.n, l: [] }).l.push(Ja); });
Object.keys(Ca).forEach(function (Ja) {
var Ka = Ca[Ja]; if (Ka.l.length < 2) return;
V("MOB_KIT", "aviso", null, Ka.l.length + " × " + Ka.nome, fa + ": " + Ka.l.length + " peças \"" + Ka.nome + "\" — o preço é do kit de " + Ka.k + ": o orçamento cobra " + Ka.l.length + " kits (" + (Ka.l.length * Ka.k) + " unidades) para " + Ka.l.length + " lugares.",
Ka.l.map(function (La) { return La.id; }), K.semSolucoes ? [] : [H(Ka)], $, "MOB_KIT|" + Ja);
});
ea.forEach(function (Ja) {
var Ka = L.conjuntoMesa(Ja.pecaNome || Ja.nome); if (!(Ka > 0) || !/^mesa-/.test(Ja.cat || "")) return;
var La = ea.filter(function (Ma) { return Ma !== Ja && Ma.dono === Ja.id && /^cadeira-|varanda/.test(Ma.cat || "") && !(L.conjuntoMesa(Ma.pecaNome || Ma.nome) > 0); });
if (!La.length) return;
V("MOB_CONJUNTO", "aviso", null, (Ja.pecaNome || Ja.nome) + " + " + La.length + " cadeira(s) avulsa(s)", fa + ": a mesa \"" + (Ja.pecaNome || Ja.nome) + "\" já traz " + Ka + " cadeiras no preço e tem mais " + La.length + " avulsa(s) em volta — o orçamento cobra as cadeiras duas vezes.",
[Ja.id].concat(La.map(function (Ma) { return Ma.id; })), [{ id: "apagar", texto: "Tirar as " + La.length + " cadeira(s) avulsa(s) (as do conjunto ficam no preço da mesa)", ops: La.map(function (Ma) { return { op: "apagar", id: Ma.id }; }), pecas: La.map(function (Ma) { return Ma.id; }) }], $, "MOB_CONJUNTO|" + Ja.id);
});
ea.forEach(function (Ja) {
if (!/^cama-/.test(Ja.cat || "")) return;
var Ka = Ja.pecaNome || Ja.nome, La = L.trazColchao(Ka), Ma = ea.filter(function (Xa) { return Xa.cat === "colchao" && Xa.dono === Ja.id; });
var Na = Ma.slice(La ? 0 : 1);
if (Na.length) {
V("MOB_COLCHAO", "aviso", null, Ka + ": colchão a mais", fa + ": " + (La ? "a cama \"" + Ka + "\" já traz colchão e tem mais " + Na.length + " avulso" : "a cama tem " + Ma.length + " colchões") + " — o orçamento cobra colchão duas vezes.",
[Ja.id].concat(Na.map(function (Xa) { return Xa.id; })), [{ id: "apagar", texto: "Tirar o colchão avulso" + (Na.length > 1 ? " (" + Na.length + ")" : ""), ops: Na.map(function (Xa) { return { op: "apagar", id: Xa.id }; }), pecas: Na.map(function (Xa) { return Xa.id; }) }], $, "MOB_COLCHAO|" + Ja.id);
return;
}
var Oa = L.LARG_COLCHAO[Ja.cat];
if (La || Ma.length || !Oa) return;
var Pa = a.MobCatalogoDados || b("MobCatalogoDados", "./mobcatalogodados.js"), Qa = null;
f(Pa && Pa.pecas).forEach(function (Xa) { if (Xa.c === "colchao" && Math.abs(Xa.L - Oa) < 0.03 && (!Qa || Xa.pr < Qa.pr)) Qa = Xa; });
var Ra = null;
if (Qa && !K.semSolucoes) {
var Sa = L.caixaDe(O, "ra-cat-colchao", Qa.id, {}), Ta = Sa ? Sa.P : Qa.P, Ua = L.noMundo(Ja.B, Ja.r, 0, Math.max(0, (Ja.P - Ta) / 2)), Va = Sa && Sa.cen ? L.noMundo(Ua, Ja.r, 0, Ta / 2) : Ua;
var Wa = L.PREF + $.id + "-colchao"; if (U[Wa] || R.apagadas[Wa]) Wa = L.PREF + $.id + "-colchao-" + String(Ja.id).replace(/[^A-Za-z0-9_-]/g, "");
Ra = { id: "lancar", texto: "Lançar " + Qa.n + " (" + j(Oa) + " m, o de menor preço)", ops: [{ op: "familia", id: Wa, famId: "ra-cat-colchao", tipoId: Qa.id, x: i(Va[0]), y: i($.base), z: i(Va[1]), rotY: i(Ja.r), inst: {} }], pecas: [Ja.id] };
}
V("MOB_COLCHAO", "aviso", null, Ka + ": sem colchão", fa + ": a cama \"" + Ka + "\" não traz colchão e não há colchão avulso sobre ela — o orçamento sai sem colchão.", [Ja.id], Ra ? [Ra] : [], $, "MOB_COLCHAO|" + Ja.id);
});
var Da = ea.filter(function (Ja) { return Ja.cat === "geladeira"; })[0], Ea = ea.filter(function (Ja) { return Ja.cat === "fogao-cooktop"; })[0];
var Fa = f(P.moveis).filter(function (Ja) { return Ja.pav === $.pav && /cuba|bancada|pia/i.test(h(Ja.famId) + " " + h(Ja.nome)) && !/^ra-plan/.test(Ja.famId) && Ja.pts && L.dentro([(Ja.pts[0][0] + Ja.pts[2][0]) / 2, (Ja.pts[0][1] + Ja.pts[2][1]) / 2], $.pts); })[0];
if (Da && Ea && Fa) {
var Ga = [(Fa.pts[0][0] + Fa.pts[2][0]) / 2, (Fa.pts[0][1] + Fa.pts[2][1]) / 2], Ha = [n(m(Da.fp.c, Ea.fp.c)), n(m(Ea.fp.c, Ga)), n(m(Ga, Da.fp.c))], Ia = Ha[0] + Ha[1] + Ha[2];
if (!Ha.every(function (Ja) { return Ja >= k("cozTriMin") - 0.01 && Ja <= k("cozTriMax") + 0.01; }) || Ia > k("cozTriSoma") + 0.01) V("MOB_COZ_TRIANGULO", "aviso", "cozTriMin", "triângulo da cozinha fora da faixa", fa + ": geladeira–fogão–pia = " + Ha.map(j).join(" / ") + " m (soma " + j(Ia) + ") — cada lado " + j(k("cozTriMin")) + "–" + j(k("cozTriMax")) + " m e soma ≤ " + j(k("cozTriSoma")) + " m.", [Da.id, Ea.id, Fa.id], [], $);
}
ea.forEach(function (Ja) {
if (Ja.famId !== "ra-plan-armario") return;
var Ka = U[Ja.id] || {}, La = null; try { La = O(Ja.famId, Ja.tipoId, Ka.inst || {}); } catch (Qa) { La = null; }
var Ma = f(La && La.avisos).filter(function (Qa) { return /vão de/.test(Qa); });
if (!Ma.length) return;
var Na = {}; ["Nicho_geladeira", "Nicho_lava_loucas", "Nicho_forno_base", "Vao_coifa"].forEach(function (Qa) { if (Ka.inst && Ka.inst[Qa]) Na[Qa] = false; });
var Oa = { geladeira: "Nicho_geladeira", "lava-louças": "Nicho_lava_loucas", "forno sob o cooktop": "Nicho_forno_base", coifa: "Vao_coifa" }, Pa = {};
Ma.forEach(function (Qa) { Object.keys(Oa).forEach(function (Ra) { if (Qa.indexOf("vão de " + Ra + " ") >= 0) Pa[Oa[Ra]] = false; }); });
V("MOB_PLAN_VAO", "aviso", null, Ja.nome + ": vão de eletro não coube", fa + ": " + Ma.join("; ") + ".", [Ja.id], [{ id: "desligar", texto: "Desligar o vão que não coube", ops: [{ op: "instancia", id: Ja.id, inst: Pa }], pecas: [Ja.id] }], $);
});
});
if (!K.semSolucoes) {
var W = 0, X = 0;
Q.forEach(function ($) {
var aa = $.solucoes, ba = {}, ca = aa.filter(function (ga) { return ga.ultimoRecurso; }); $.solucoes = [];
aa = aa.filter(function (ga) { return !ga.ultimoRecurso; });
for (var da = 0; da < aa.length && W < 80; da++) {
var ea = aa[da]; if (ba[ea.id]) continue;
W++;
if (Y($, ea)) { $.solucoes.push(ea); ba[ea.id] = 1; }
}
if ($.solucoes.length || $.gravidade !== "erro") return;
for (var fa = 0; fa < ca.length && X < 40; fa++) { X++; if (Y($, ca[fa])) { $.solucoes.push(ca[fa]); break; } }
});
}
function Y($, aa) {
var ba = G(N, aa.ops), ca = F({ estado: ba, avaliarFam: O, ambientes: [$.ambiente], acessivel: K.acessivel, semSolucoes: true });
if (ca.problemas.some(function (fa) { return fa.chave === $.chave; })) return false;
var da = Q.filter(function (fa) { return fa.ambiente === $.ambiente && fa.gravidade === "erro"; }).length, ea = ca.problemas.filter(function (fa) { return fa.gravidade === "erro"; }).length;
return ea < da || ($.gravidade !== "erro" && ea <= da);
}
var Z = {}, _ = {};
Q.forEach(function ($) { Z[$.codigo] = (Z[$.codigo] || 0) + 1; _[$.ambiente] = (_[$.ambiente] || 0) + 1; });
return { problemas: Q, porCodigo: Z, porAmbiente: _, leitura: P, resumo: { erros: Q.filter(function ($) { return $.gravidade === "erro"; }).length, avisos: Q.filter(function ($) { return $.gravidade !== "erro"; }).length } };
}
function G(K, L) {
var M = JSON.parse(JSON.stringify(K || {})), N = {};
f(M.familias).forEach(function (O) { if (O) N[String(O.id)] = O; });
f(L).forEach(function (O) {
if (O.op === "familia" && O.id != null && !N[String(O.id)]) { var P = { id: O.id, famId: O.famId, tipoId: O.tipoId, x: O.x, y: O.y, z: O.z, rotY: O.rotY, inst: JSON.parse(JSON.stringify(O.inst || {})), host: null }; M.familias = (M.familias || []).concat([P]); N[String(O.id)] = P; return; }
var Q = N[String(O.id)]; if (!Q) return;
if (O.op === "mover") { if (O.cx != null) Q.x = O.cx; if (O.cz != null) Q.z = O.cz; }
else if (O.op === "instancia") {
if (O.famId != null && O.famId !== Q.famId) { Q.famId = O.famId; Q.inst = {}; }
if (O.tipoId != null) Q.tipoId = O.tipoId;
if (O.inst) { Q.inst = Q.inst || {}; Object.keys(O.inst).forEach(function (R) { Q.inst[R] = O.inst[R]; }); }
if (O.rotY != null) Q.rotY = O.rotY;
if (O.x != null) Q.x = O.x; if (O.z != null) Q.z = O.z;
} else if (O.op === "apagar") { M.familias = M.familias.filter(function (R) { return R !== Q; }); }
});
return M;
}
function H(K) {
var L = e(), M = c(), N = K.l[0]; if (!L || !L.alternativas) return null;
var O = L.peca ? L.peca(N.tipoId) : null, P = O && O.pr ? O.pr / K.k : 0;
var Q = L.alternativas(N.famId, N.tipoId, 200).filter(function (S) { return !(M.kitDe(S.nome) > 1) && S.preco > 0 && Math.abs(g(S.largura, 0) - N.L) <= 0.12 && !S.provisorio; });
Q.sort(function (S, T) { return Math.abs(S.preco - P) - Math.abs(T.preco - P); });
if (!Q.length) return null;
var R = Q[0];
return { id: "trocar", texto: "Trocar as " + K.l.length + " por " + R.nome + " (avulsa, " + R.precoTexto + " cada)", ops: K.l.map(function (S) { return { op: "instancia", id: S.id, tipoId: R.tipoId }; }), pecas: K.l.map(function (S) { return S.id; }) };
}
function I(K, L, M) {
var N = e(), O = c(); if (!N) return null;
var P = N.alternativas(L.famId, L.tipoId, 40).map(function (Q) { var R = N.peca(Q.tipoId); return { a: Q, dg: R ? O.diagTv(R) : null }; }).filter(function (Q) { return Q.dg && M >= Q.dg * k("tvMin") - 1e-6 && M <= Q.dg * k("tvMax") + 1e-6; });
P.sort(function (Q, R) { return Math.abs(Q.dg * k("tvIdeal") - M) - Math.abs(R.dg * k("tvIdeal") - M); });
if (!P.length) return null;
return { id: "trocar", texto: "Trocar por " + P[0].a.nome + " (" + Math.round(P[0].dg / 0.0254) + "\")", ops: [{ op: "instancia", id: L.id, tipoId: P[0].a.tipoId }], pecas: [L.id] };
}
var J = { auditar: F, faixas: p, medir: v, reposicionar: z, trocarMenor: D, aplicarNoEstado: G };
a.MobAuditor = J;
if (typeof module !== "undefined" && module.exports) module.exports = J;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
