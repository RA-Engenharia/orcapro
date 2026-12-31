/*RA:98725cad8354ed5b3289869c583f55b7:9ca8f61b98edb41d82082615528d4e6c*/
(function (a) {
"use strict";
function b(B, C) { return a[B] || (typeof require === "function" ? require("./" + C) : null); }
var c = b("MadT3", "madt3.js"), d = c._util, e = d.D, f = d.rd, g = d.linspace, h = d.ext, i = d.norm, j = d.mescla, k = d.copia, l = d.br;
var m = c.FOLGA, n = "MLC GL24h (EN 14080) — pinus/eucalipto, cola PUR/MUF classe de serviço 3", o = "aço inox AISI 316 (A4)", p = "aço ASTM A36 galvanizado a fogo (NBR 6323)";
var q = { d: 0.1143, t: 0.0063, A: 21.4e-4, kgm: 16.8, desce: 0.40, sobe: 0.15, fy: 250 };
var r = { n: 6, R: 4.0, peDireito: 3.0, baseZ: 0, incl: 0.30, beiral: 0.8, vMaxPilar: 4.0, telha: { peso: 0.55, descricao: "telha cerâmica com ripas" }, cobertura: { sTercaMax: 1.4, travBaixo: null },
pilarCentral: false, caibroMeio: "auto", contraventamento: { tipo: "madeira" }, vedacaoRigida: false, origem: { x: 0, y: 0 }, nome: "Telhado poligonal" };
function s(B) {
var C = j(r, B || {}), D = C.beiral;
if (D && typeof D === "object") { var E = [D.frente, D.fundo, D.esq, D.dir].filter(function (G) { return G != null; }); if (!E.length) D = 0.8; else { if (E.some(function (G) { return Math.abs(G - E[0]) > 1e-9; })) throw new Error("madt4: o beiral é igual nos n lados (informado: " + E.join("; ") + ")"); D = E[0]; } }
C.beiral = Number(D); C.n = Number(C.n);
if (C.n !== 6 && C.n !== 8) throw new Error("madt4: planta hexagonal (n = 6) ou octogonal (n = 8); informado n = " + C.n);
if (C.lado != null && !(C.R != null && B && B.R != null)) C.R = Number(C.lado) / (2 * Math.sin(Math.PI / C.n));
C.R = Number(C.R); C.lado = 2 * C.R * Math.sin(Math.PI / C.n);
if (!(C.R >= 1.8 && C.R <= 12)) throw new Error("madt4: raio fora de 1,8 a 12 m (informado " + l(C.R) + ")");
if (!(C.beiral >= 0 && C.beiral <= 2.5)) throw new Error("madt4: beiral fora de 0 a 2,5 m");
if (!(C.incl > 0.05)) throw new Error("madt4: inclinação mínima de 5 % (telha)");
if (!(C.peDireito > 1)) throw new Error("madt4: pé-direito inválido");
if (C.fechamento !== "aberto" && C.fechamento !== "fechado") throw new Error("madt4: informe o fechamento das faces (\"aberto\" = cobertura isolada, NBR 6123 item 8.2; \"fechado\" = edificação fechada) — não há padrão");
C.detalheSela = C.detalheSela === "torcao" ? "torcao" : "chapa";
C.pilarCentral = C.pilarCentral === true || C.pilarCentral === "sim" || C.pilarCentral === 1;
var F = C.R * Math.cos(Math.PI / C.n); C.apotema = F;
C.caibro = C.caibroMeio === true || C.caibroMeio === "sim" || (C.caibroMeio === "auto" && C.lado > 4.5 + 1e-9);
C._t4 = true; return C;
}
function t(B) {
var C = B && B._t4 ? B : s(B), D = C.n, E = Math.PI / D, F = C.R, G = C.apotema, H = C.peDireito + C.baseZ, I = C.incl, J = Math.sqrt(1 + I * I), K = C.beiral, L = C.cobertura, M = [], N, O, P = F, Q = F;
var R = Math.tan(E), S = Math.cos(E), T = Math.max(2, Math.ceil(G * J / L.sTercaMax - 1e-9)), U = G / T, V = U * J, W = H + I * G, X = F + K / S;
var Y = function (ua) { return -Math.PI / 2 - E + 2 * E * ua; }, Z = function (ua) { return Y(ua) + E; };
var _ = function (ua, va, wa) { return [P + ua * Math.cos(va), Q + ua * Math.sin(va), wa]; };
var $ = function (ua) { return H + I * ua; }, aa = function (ua) { return 2 * (G - ua) * R; };
var ba = function (ua, va) { return _((G - va) / S, Y(((ua % D) + D) % D), $(va)); };
var ca = function (ua) { return _(F, Y(((ua % D) + D) % D), H); };
var da = 0, ea = Math.max(1, Math.ceil(C.lado / C.vMaxPilar - 1e-9)); if (C.caibro && ea % 2) ea += 1;
function fa(ua) { ua.p0 = ua.p0.map(function (va) { return f(va, 4); }); ua.p1 = ua.p1.map(function (va) { return f(va, 4); }); if (ua.nos) ua.nos = ua.nos.map(function (va) { return va.map(function (wa) { return f(wa, 4); }); }); M.push(ua); return ua; }
function ga(ua, va) { var wa = ca(ua), xa = ca(ua + 1); return [wa[0] + (xa[0] - wa[0]) * va / ea, wa[1] + (xa[1] - wa[1]) * va / ea, H]; }
for (O = 0; O < D; O++) for (N = 0; N < ea; N++) {
var ha = ga(O, N), ia = [{ u: [Math.cos(Z(O)), Math.sin(Z(O))], trib: (N === 0 ? 0.5 : 1) * C.lado / ea }];
if (N === 0) ia.push({ u: [Math.cos(Z(O - 1)), Math.sin(Z(O - 1))], trib: 0.5 * C.lado / ea });
fa({ id: "P" + (++da), g: "P", p0: [ha[0], ha[1], C.baseZ], p1: [ha[0], ha[1], H], partes: ia, pinJ: true, lado: O, ptLado: N });
}
if (C.pilarCentral) fa({ id: "PC", g: "PC", p0: [P, Q, C.baseZ], p1: [P, Q, W], pinI: true, pinJ: true, partes: [] });
for (O = 0; O < D; O++) {
var ja = []; if (K > 0) ja.push(ca(O));
for (N = 1; N < T; N++) ja.push(ba(O, N * U));
fa({ id: "E" + (O + 1), g: "E", p0: K > 0 ? ba(O, -K) : ca(O), p1: [P, Q, W], nos: ja, canto: [ca(O)[0], ca(O)[1]], idx: O, pinJ: true, tip: K > 0 ? ca(O) : null });
}
var ka = [];
if (K > 0) ka.push({ d: -K, lo: -K, hi: -K / 2, nome: "tip", k: 0 });
ka.push({ d: 0, lo: K > 0 ? -K / 2 : 0, hi: U / 2, nome: "fr", k: "FR" });
for (O = 1; O < T; O++) ka.push({ d: O * U, lo: O * U - U / 2, hi: O === T - 1 ? G : O * U + U / 2, nome: "t", k: O });
var la = function (ua, va) { return (va - ua) * aa((ua + va) / 2) * J; };
var ma = function (ua, va) { return la(ua.lo, ua.hi) / aa(ua.d) * (va || 1); };
for (N = 0; N < D; N++) {
ka.forEach(function (ua) {
var va = ma(ua), wa = ua.nome === "tip" ? 0 : (ua.nome === "fr" ? la(0, ua.hi) / aa(0) : va), xa;
if (ua.nome === "fr") {
var ya = []; for (var za = 1; za < ea; za++) ya.push(ga(N, za));
xa = fa({ id: "FR" + (N + 1), g: "FR", pinI: true, pinJ: true, p0: ca(N), p1: ca(N + 1), nos: ya, lado: N });
} else {
var Aa = ba(N, ua.d), Ba = ba(N + 1, ua.d), Ca = []; if (C.caibro) Ca.push([(Aa[0] + Ba[0]) / 2, (Aa[1] + Ba[1]) / 2, $(ua.d)]);
xa = fa({ id: "T" + (N + 1) + "_" + ua.k, g: "T", agua: N, p0: Aa, p1: Ba, nos: Ca, artic: true, ends: true });
}
xa.faces = [{ pane: N, ws: va, wsIn: wa }]; xa.ws = va; xa.wp = va / J; xa.d = ua.d; xa.linha = ua.d; xa.agua = N;
});
}
if (C.caibro) for (N = 0; N < D; N++) {
var na = Z(N), oa = [_(G, na, H)]; for (O = 1; O < T; O++) oa.push(_(G - O * U, na, $(O * U)));
if (K > 0) { }
fa({ id: "CB" + (N + 1), g: "CB", agua: N, p0: _(G + K, na, $(-K)), p1: [P, Q, W], nos: oa, pinJ: true, pe: _(G, na, H), idx: N });
}
var pa = 0, qa = [0]; for (O = 1; O < T; O++) qa.push(O * U);
for (N = 0; N < D; N++) for (O = 0; O + 1 < qa.length; O++) {
[[N, qa[O], N + 1, qa[O + 1]], [N + 1, qa[O], N, qa[O + 1]]].forEach(function (ua) { fa({ id: "DX" + (++pa), g: "DX", agua: N, p0: ba(ua[0], ua[1]), p1: ba(ua[2], ua[3]), tracao: true, mad: true }); });
}
if (!C.vedacaoRigida) { var ra = 0; for (O = 0; O < D; O++) { var sa = ga(O, 0), ta = ga(O, 1); [[sa, ta], [ta, sa]].forEach(function (ua) { fa({ id: "DP" + (++ra), g: "DP", p0: [ua[0][0], ua[0][1], C.baseZ], p1: [ua[1][0], ua[1][1], H], tracao: true, mad: true }); }); } }
return { p: C, membros: M, info: { n: D, R: F, lado: C.lado, apotema: G, beta: E, nH: T, dz: U, lp: V, sc: J, Hp: H, Hap: W, incl: I, beiral: K, tipE: K * J, Rt: X, nS: ea, caibro: !!C.caibro, pilarCentral: !!C.pilarCentral, cx: P, cz: Q, yD: $, W: aa,
cantos: (function () { var ua = []; for (var va = 0; va < D; va++) ua.push(ca(va)); return ua; })(), ang: Y, angLado: Z, hipPt: ba, area: la, a: 2 * F, b: 2 * F } };
}
function u() {
var B = [];
return { pecas: B, add: function (C) {
if (C.qtd == null) C.qtd = 1; if (!C.unidade) C.unidade = "peça";
if (C.p0 && C.p1) { var D = i(C.p0, C.p1); C.comprimento_m = f(D, 3); var E = C.secao; if (E) { var F = E.tipo === "ret" ? E.b * E.h : E.tipo === "circ" ? Math.PI * E.d * E.d / 4 : (E.area_media || 0); C.volume_m3 = f(F * D * C.qtd, 4); } }
C.p0 = C.p0 ? C.p0.map(function (G) { return f(G, 4); }) : null; C.p1 = C.p1 ? C.p1.map(function (G) { return f(G, 4); }) : null; if (C.secao === undefined) C.secao = null; B.push(C); return C;
} };
}
function v(B) { return f(B * 100, 0); }
var w = { P: ["Telhado poligonal — pilares", "Pilar do perímetro"], PC: ["Telhado poligonal — pilar central", "Pilar central (sob o cubo do ápice)"], FR: ["Telhado poligonal — frechal (anel)", "Frechal em anel (viga de respaldo; cinta do canto)"],
E: ["Espigões", "Espigão (viga inclinada na aresta saliente, do canto ao cubo do ápice)"], T: ["Cobertura — terças", "Terça (pontas em bisel no espigão)"], CB: ["Caibros de meio de água", "Caibro de meio de água (do beiral ao cubo do ápice)"],
DX: ["Contraventamento — águas (madeira)", "Diagonal de madeira em X no plano da água (de espigão a espigão)"], DP: ["Contraventamento — paredes (madeira)", "Diagonal de madeira em X no painel da parede (pilar → frechal)"] };
var x = { T: 1, FR: 1, E: 1, CB: 1 };
function y(B, C, D, E) {
D = D || {}; var F = t(B), G = u(), H = F.membros, I = F.info, J = {}, K = [], L = {};
var M = String(D.classe || "mlc:GL24h").split(":")[1] || "GL24h";
function N(R) { ["material", "especificacao", "descricao"].forEach(function (S) { if (typeof R[S] === "string") R[S] = R[S].replace(/GL24h/g, M); }); return G.add(R); }
if (E) H = E.membros;
H.forEach(function (R) {
if (!w[R.g]) return;
var S = C[R.g] || {}, T = i(R.p0, R.p1), U = !!x[R.g], V = [R.g, f(T, 3), U ? R.id : "", JSON.stringify(S), R.bisel ? 1 : 0].join("|");
if (!J[V]) { J[V] = { m: R, qtd: 0, sec: S }; K.push(V); }
J[V].qtd++;
});
K.forEach(function (R) {
var S = J[R], T = S.m, U = w[T.g], V = S.sec, W = !!x[T.g], X = V.forma === "circular" ? { tipo: "circ", d: V.d } : { tipo: "ret", b: V.b, h: V.h }, Y = c.upDe(T);
L[T.g] = (L[T.g] || 0) + 1;
var Z = { id: W ? T.id : T.g + L[T.g], marca: T.g, grupo: U[0], descricao: U[1], material: n, especificacao: "MLC GL24h " + (V.forma === "circular" ? "Ø" + v(V.d) : v(V.b) + "×" + v(V.h)) + " cm", secao: X, p0: T.p0, p1: T.p1, up: Y, qtd: S.qtd };
if (T.bisel) { Z.bisel = T.bisel; Z.especificacao += "; pontas aparadas (folga ≥ 10 mm, carga só por chapa + pinos)"; }
if (T.g === "T") Z.especificacao += "; extremidades em bisel de " + f(90 - 180 / I.n, 1) + "° em planta (assentam no espigão)";
N(Z);
});
var O = H.filter(function (R) { return R.g === "E"; }).length, P = H.filter(function (R) { return R.g === "CB"; }).length, Q = H.filter(function (R) { return R.g === "DX" || R.g === "DP"; }).length;
if (O) N({ id: "LIG-ESP", grupo: "Ligações — espigões", descricao: "Espigão × cubo do ápice e espigão × canto (frechal + pilar + cinta): chapa interna + pinos inox + cinta de aço", material: o, especificacao: "chapa t = 8 mm + pinos inox; cinta de aço galvanizado no canto", secao: null, qtd: O * 2 });
N({ id: "CUBO", grupo: "Ligações — cubo do ápice", descricao: "Cubo de aço do ápice: tubo Ø114,3 × 6,3 com " + (O + P) + " chapas radiais t = 8 mm soldadas (uma por espigão e caibro)", material: p, especificacao: "tubo Ø114,3×6,3 + chapas radiais t = 8 mm, solda de oficina", secao: null, qtd: 1 });
if (Q) N({ id: "LIG-DX", grupo: "Ligações — contraventamento", descricao: "Pontas das diagonais de madeira do contraventamento: chapa interna de aço + pinos inox (NBR 7190-1:2022, cap. 7)", material: o, especificacao: "chapa t = 8 mm + pinos inox, por ponta de diagonal", secao: null, qtd: Q * 2 });
return { pecas: G.pecas, membros: H, info: I };
}
function z(B) { return e().MT.volumePorMaterial(B); }
var A = { PADRAO: r, parametros: s, geometria: t, fonte: y, upDe: c.upDe, FOLGA: m, CUBO: q, NOMES: w, volumePorMaterial: z, _util: d };
if (typeof module !== "undefined" && module.exports) module.exports = A;
else a.MadT4 = A;
})(typeof window !== "undefined" ? window : this);
