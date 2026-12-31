/*RA:9c468edeb61c43d9e425478471210443:8843c544a4d09941d0eba57cbf596616*/
(function (a) {
"use strict";
function b(Q, R) { return a[Q] || (typeof require === "function" ? require("./" + R) : null); }
var c = b("MadT3", "madt3.js"), d = c._util, e = d.D, f = d.ext, g = d.hyp, h = d.r2, i = d.br, j = d.copia, k = d.norm;
function l(Q, R) { try { return b(Q, R); } catch (S) { return null; } }
var m = { P: { bMax: 0.40, hMax: 0.40 }, PO: { bMax: 0.40, hMax: 0.40 }, FR: { hMax: 0.48, bMax: 0.30 }, BS: { hMax: 0.36, bMax: 0.20 }, BI: { hMax: 0.36, bMax: 0.20 }, PD: { hMax: 0.24, bMax: 0.16 }, DG: { hMax: 0.24, bMax: 0.16 },
MS: { hMax: 0.36, bMax: 0.20 }, MI: { hMax: 0.36, bMax: 0.20 }, MP: { hMax: 0.24, bMax: 0.16 }, MG: { hMax: 0.24, bMax: 0.16 }, E: { hMax: 0.48, bMax: 0.24 }, T: { hMax: 0.36, bMax: 0.20 }, CM: { hMax: 0.80, bMax: 0.24 },
LB: { hMax: 0.24, bMax: 0.16 }, DX: { hMax: 0.24, bMax: 0.16 }, DP: { hMax: 0.24, bMax: 0.16 } };
var n = function (Q, R, S) { return Q === "F" ? [0, S, -R] : Q === "B" ? [0, S, R] : Q === "W" ? [-R, S, 0] : [R, S, 0]; };
function o(Q) { return { E: Q.Ec0m * 1e3, G: Q.Gm * 1e3 }; }
function p(Q, R) { var S = Math.max(Q, R), T = Math.min(Q, R), U = S * T * T * T * (1 / 3 - 0.21 * (T / S) * (1 - Math.pow(T / S, 4) / 12)); return { A: Q * R, Iz: Q * R * R * R / 12, Iy: R * Q * Q * Q / 12, J: U }; }
function q(Q) { var R = e(), S = {}; return function (T) { return S[T] || (S[T] = R.MM.perfil2022({ carregamento: T, umidade: Q.umidade, produto: "serrada", betaC: /^mlc:/i.test(Q.classe) ? 0.1 : undefined, limVao: Q.limVao, limBalanco: Q.limBalanco, fluencia: Q.fluencia, phiConservador: !!Q.phiConservador })); }; }
function r(Q) { var R = Q.fatores, S = Object.keys(R).some(function (U) { return (U[0] === "W" || U === "DCPI") && R[U] > 0; }), T = (R.Q || 0) > 0; return S ? "curta" : T ? "longa" : "permanente"; }
function s(Q) { var R = (Q || []).filter(function (S) { return /nó inexistente|comprimento nulo|seção sem área/.test(S); }); if (R.length) throw new Error("modelo de cálculo inconsistente (barra/apoio ignorado pela análise): " + R.slice(0, 4).join("; ")); }
function t(Q) { return JSON.stringify(Q, function (R, S) { return (R.charAt(0) === "_" && R !== "") ? undefined : S; }); }
function u(Q) {
var R = e(), S = {}; Object.keys(Q).forEach(function (U) { if (U.charAt(0) !== "_") S[U] = Q[U]; });
S.classe = S.classe || "mlc:GL24h"; S.umidade = S.umidade || 2; S.limVao = S.limVao || 300; S.limBalanco = S.limBalanco || 150; S.pesoMLC = S.pesoMLC != null ? S.pesoMLC : 5.0;
S.cargas = f({ outros: 0 }, S.cargas || {}); S.passo = f({ largura: 0.02, altura: 0.04 }, S.passo || {}); S.limites = f({}, m, S.limites || {});
var T = R.MM.classe2022(S.classe); if (T.incompleta) throw new Error("madmateriais: classe " + S.classe + " incompleta — " + T.incompleta);
S.params = c.parametros(S.params); return S;
}
function v(Q, R, S) {
var T = e(), U = R.p, V = R.info, W = Math.atan(U.incl) * 180 / Math.PI, X = { a: U.a, b: U.b, h: V.Hp - U.baseZ, hCumeeira: V.yD(U.b / 2) - U.baseZ, inclinacaoGraus: W, cobertura: "duas-aguas" };
var Y = f({ nervuras: "retangulares" }, (Q.vento && Q.vento.geometria) || {}, X), Z = f({}, Q.vento, { geometria: Y }), _ = JSON.stringify(Z);
if (Q._vento && Q._ventoKey === _) return Q._vento;
if (!Z.faces) { Z.faces = {}; ["frente", "fundo", "esquerda", "direita"].forEach(function (aa) { Z.faces[aa] = { fechada: true, vedacao: "misto" }; }); S.push("T3: faces do vento não informadas — adotadas as 4 fechadas (vedação mista, permeável)."); }
var $ = T.VE.calcular(Z, { todasDirecoes: true, obliquos: true });
if (!$.ok) throw new Error("vento: " + JSON.stringify($.erros));
S.push("T3: PREMISSA DE VENTO — a NBR 6123:2023 NÃO traz coeficientes para telhado de 4 águas (só uma e duas águas, Tabelas 5 e 6). Adotado o campo de pressões da Tabela 5 (duas águas, mesma planta, inclinação e altura; cumeeira ao longo de a) projetado sobre as 4 águas, aplicado normal a cada uma, com o beiral a barlavento (+0,8·q por baixo). " + $.casos.length + " casos (4 direções × cpi); vento OBLÍQUO não montado. A confirmar pelo RT (ou por ensaio em túnel de vento) antes de emitir para execução.");
Q._vento = $; Q._ventoKey = _; return $;
}
function w(Q, R, S) { var T = Q.pressao.paredes[R] || [], U; for (U = 0; U < T.length; U++) if (S >= T[U].s0 - 1e-6 && S <= T[U].s1 + 1e-6) return T[U].p; return 0; }
function x(Q, R, S, T, U) { var V = Q._slip && Q._slip[R.g === "DV" ? "DX" : R.g]; if (!V || !(V.k > 0)) return 1; return 1 / (1 + T * S.b * S.h / (U * V.k)); }
function y(Q, R, S, T, U) {
var V = e(), W = V.ML, X = V.MM, Y = X.classe2022(Q.classe), Z = T("curta"), _ = W.cfg({ kmod: Z.kmod, kmod1: Z.kmod1, kmod2: Z.kmod2, rhok: Y.rhok, k90Tipo: Y.grupo === "dicotiledonea" ? "folhosa" : "conifera" }), $ = {};
function aa(ba) { var ca = Infinity; (U || []).forEach(function (da) { var ea = da.mem; if (ea && ba.indexOf(da.grupo) >= 0 && ea.p0 && ea.p1) ca = Math.min(ca, k(ea.p0, ea.p1)); }); return isFinite(ca) ? ca : 0; }
["DX", "DP"].forEach(function (ba) {
if (!R[ba]) return; var ca = Math.max(S[ba] || 0, 0.05), da = aa(ba === "DX" ? ["DX", "DV"] : ["DP"]), ea = da > 0 ? Math.min(0.4 * da, W.PINOS_LMAX_PONTA) : 0,
fa = W.pinosAxiais(_, "diagonal " + ba, ca, 0.001, R[ba].b, R[ba].h, 0.008, { nMin: R[ba].nMin || 0, Lmax: ea }), ga = fa && fa.n ? fa.n : 2, ha = fa && fa.d ? fa.d : 0.012, ia = Math.max(ga, R[ba].nMin || 0), ja = W.kuPino(ha, Y.rhok, true, 2);
$[ba] = { n: ia, nForca: ga, d: ha, Ku: ja, k: ia * ja / 2, F: ca, nKu: ia * ja, Lmax: ea, Ldiag: da, cabe: !(fa && fa.cabe === false), arranjo: fa && fa.ok ? { nc: fa.nc, nr: fa.nr, a1: fa.a1, a3: fa.a3, comprimento: fa.comprimento } : null };
});
return $;
}
function z(Q, R, S, T, U) {
var V = e(), W = V.ML, X = V.MM, Y = X.classe2022(Q.classe), Z = U("curta"), _ = W.cfg({ kmod: Z.kmod, kmod1: Z.kmod1, kmod2: Z.kmod2, rhok: Y.rhok, k90Tipo: Y.grupo === "dicotiledonea" ? "folhosa" : "conifera" });
var $ = W.pinosAxiais(_, "terça × espigão (estribo)", Math.max(S, 0.05), Math.max(T, 0.05), R.T.b, R.T.h, 0.008, {}), aa = $ && $.n ? $.n : 2, ba = $ && $.d ? $.d : 0.012, ca = W.kuPino(ba, Y.rhok, true, 2);
return { n: aa, d: ba, Ku: ca, k: aa * ca, F: S, S: T, cabe: !($ && $.ok === false), formula: "k_estribo = n·Ku (uma ponta); Ku = 2/3·Kser, Kser = ρm^1,5·d/23 × 2 (madeira–aço) × 2 planos (chapa interna)" };
}
function A(Q) {
return { evT: 0, evE: ((Q.E ? Q.E.h : 0.30) - Q.BS.h) / 2, dFR: (Q.FR.h + Q.BI.h) / 2 };
}
function B(Q, R, S, T, U, V) {
var W = Q.FR, X = V ? V.dFR + V.evE : W.h / 2, Y = Math.max(W.b, W.h), Z = Math.min(W.b, W.h), _ = 1 / (3 + 1.8 * Z / Y), $ = Math.max(R.heel.HEq || 0, R.heel.H || 0), aa = $ * X / (2 * Math.cos(U == null ? Math.PI / 4 : U)), ba = aa / (_ * Y * Z * Z) / 1e3, ca = (S.fim && S.fim.SEq) || 0, da = 1.5 * ca / (W.b * W.h) / 1e3, ea = (da + ba) / T;
return { delta: X, H: $, T: aa, alfa: _, a: Y, c: Z, tau_T: ba, tau_V: da, fvd: T, eta: ea, ok: ea <= 1 + 1e-9 };
}
function C(Q, R, S, T) {
var U = Q._adj; if (!U) { U = Q._adj = {}; Q.barras.forEach(function (ka) { (U[ka.i] = U[ka.i] || []).push([ka, "i"]); (U[ka.j] = U[ka.j] || []).push([ka, "j"]); }); }
var V = {}; Q.nos.forEach(function (ka) { V[ka.id] = ka; });
var W = S.canto[0] - T.origem.x, X = S.canto[1] - T.origem.y, Y = S.p1[0] - T.origem.x, Z = S.p1[1] - T.origem.y, _ = Math.sqrt(Math.pow(Y - W, 2) + Math.pow(Z - X, 2)), $ = (Y - W) / _, aa = (Z - X) / _, ba = {}, ca = [], da;
Q.barras.forEach(function (ka) { if (ka.m === S.id) { ba[ka.i] = 1; ba[ka.j] = 1; } });
Object.keys(ba).forEach(function (ka) {
var la = V[ka], ma = (la.x - W) * $ + (la.z - X) * aa, na = 0; if (Math.abs(ma) < 1e-3 || Math.abs(ma - _) < 1e-3) return;
(U[ka] || []).forEach(function (oa) { var pa = oa[0]; if (pa.m === S.id || !R.barras[pa.id]) return; var qa = R.barras[pa.id].estacoes, ra = oa[1] === "i" ? qa[0] : qa[qa.length - 1], sa = pa.ax, ta = pa.vy; na += (oa[1] === "i" ? 1 : -1) * (ra.N * sa[1] + ra.Vy * ta[1] + ra.Vz * (sa[2] * ta[0] - sa[0] * ta[2])); });
if (Math.abs(na) > 1e-12) ca.push({ t: ma, P: -na });
});
var ea = 0, fa = 0; ca.forEach(function (ka) { ea += ka.P * ka.t / _; fa += ka.P; });
var ga = fa - ea, ha = 0, ia; for (ia = 0; ia <= _ + 1e-9; ia += _ / 400) { var ja = ga * ia; ca.forEach(function (ka) { if (ka.t < ia) ja -= ka.P * (ia - ka.t); }); ha = Math.max(ha, Math.abs(ja)); }
return { M: ha, Rc: ga, Ra: ea, T: _, cargas: ca };
}
function D(Q, R, S, T, U) {
var V = e(), W = V.MM, X = R.p, Y = W.classe2022(Q.classe), Z = o(Y), _ = X.origem.x, $ = X.origem.y, aa = [], ba = [], ca = {}, da = [], ea = Math.atan(X.incl), fa = Q._krEf != null ? Q._krEf : 1e9;
function ga(ia) { var ja = ia.map(function (ka) { return Math.round(ka * 1e4); }).join(","); if (!ca[ja]) { ca[ja] = { id: "n" + aa.length, x: ia[0] - _, y: ia[2], z: ia[1] - $ }; aa.push(ca[ja]); } return ca[ja].id; }
function ha(ia) { return (fa !== null && typeof fa === "object") ? (fa[ia] != null ? fa[ia] : 1e9) : fa; }
R.membros.forEach(function (ia) {
if (ia.g === "DV" && !T) return;
var ja = [ia.p1[0] - ia.p0[0], ia.p1[1] - ia.p0[1], ia.p1[2] - ia.p0[2]], ka = k(ia.p0, ia.p1), la = [ia.p0].concat(ia.nos || []).concat([ia.p1]), ma = [], na = [];
la.forEach(function (za) { var Aa = ((za[0] - ia.p0[0]) * ja[0] + (za[1] - ia.p0[1]) * ja[1] + (za[2] - ia.p0[2]) * ja[2]) / (ka * ka); ma.push({ t: Aa, P: za }); });
ma.sort(function (za, Aa) { return za.t - Aa.t; }); ma.forEach(function (za, Aa) { if (!Aa || (za.t - ma[Aa - 1].t) * ka > 1e-3) na.push(za); });
var oa = [], pa, qa = ia.tracao || ia.uni || ia.g === "PD" || ia.g === "DG" || ia.g === "MP" || ia.g === "MG";
for (pa = 0; pa + 1 < na.length; pa++) { var ra = na[pa].P, sa = na[pa + 1].P, ta = [(ra[0] + sa[0]) / 2, (ra[1] + sa[1]) / 2, (ra[2] + sa[2]) / 2]; if (qa) oa.push([ra, sa]); else { oa.push([ra, ta]); oa.push([ta, sa]); } }
var ua = c.upDe(ia), va = [ua[0], ua[2], ua[1]], wa = S[ia.g === "DV" ? "DX" : ia.g], xa = na.length - 1;
oa.forEach(function (za, Aa) {
var Ba = za[0], Ca = za[1], Da = k(Ba, Ca), Ea = { id: ia.id + "#" + Aa, m: ia.id, grupo: ia.g, agua: ia.agua, i: ga(Ba), j: ga(Ca), E: Z.E, G: Z.G, vy: va, nElem: (ia.tracao || ia.uni) ? 1 : 2, pesoEsp: Q.pesoMLC, L: Da, mem: ia, ax: [ja[0] / ka, ja[2] / ka, ja[1] / ka] };
var Fa = Aa === 0, Ga = Aa === oa.length - 1, Ha = {};
if (ia.tracao) { Ea.secao = { A: wa.b * wa.h * x(Q, ia, wa, Z.E, ka), Iz: 1e-12, Iy: 1e-12, J: 1e-12 }; Ea.tracao = true; Ea.pesoEsp = 0; Ha = { i: { ry: true, rz: true }, j: { ry: true, rz: true } }; }
else { Ea.b = wa.b; Ea.h = wa.h; Ea.secao = p(wa.b, wa.h);
if (U === "b" && Q._slipT && ia.g === "T" && (Fa || Ga)) { var Ia = Q._slipT.k / ((Fa && Ga) ? 2 : 1), Ja = 1 / (1 + Z.E * wa.b * wa.h / (Da * Ia)); Ea.secao.A *= Ja; Ea.slipT = Ja; Ea.pesoEsp = Q.pesoMLC / Ja; } if (Q.diagnostico && Q.diagnostico.tercaSemAxial && ia.g === "T") Ea.secao.A *= 1e-4; if (Q.diagnostico && Q.diagnostico.semCinta && (ia.g === "FR" || ia.g === "T")) Ea.secao.A *= 1e-4; if ((ia.pinI || ia.ends) && Fa) Ha.i = { ry: true, rz: true }; if ((ia.pinJ || ia.ends) && Ga) Ha.j = { ry: true, rz: true }; }
if (ia.uni) Ha = { i: { ry: true, rz: true }, j: { ry: true, rz: true } };
if (ia.artic) { var Ka = qa ? Aa : Aa >> 1; if (!qa) { var La = (ia.g === "T" && !Q.tercaContinua && R.info && R.info.tesouraTipo) ? { ry: true, rz: true } : { ry: true };
if (!(Aa & 1) && Ka >= 1) Ha.i = f(Ha.i || {}, La); if ((Aa & 1) && Ka <= xa - 2) Ha.j = f(Ha.j || {}, La); } }
if (Ha.i || Ha.j) Ea.libera = Ha;
ba.push(Ea);
});
if (ia.g === "P" || ia.g === "PO") { var ya = ga(ia.p0); da.push({ no: ya, ux: true, uy: true, uz: true, ry: true, rx: ha(ia.g), rz: ha(ia.g), grupo: ia.g, mem: ia.id }); }
});
return { nos: aa, barras: ba, apoios: da, G: R, th: ea, cs: Math.cos(ea), sn: Math.sin(ea) };
}
function E(Q, R, S, T, U) {
var V = e(), W = V.VE, X = V.D2, Y = R.G, Z = Y.p, _ = Y.info, $ = Z.a, aa = Z.b, ba = { x0: 0, x1: $, y0: 0, y1: aa }, ca = R.cs, da = R.sn, ea = [], fa = Q.diagnostico || {};
var ga = R.barras.filter(function (qa) { return qa.mem.faces; }), ha = R.barras.filter(function (qa) { return qa.grupo === "P" || qa.grupo === "PO"; }), ia = [], ja = [];
ga.forEach(function (qa) { var ra = 0; qa.mem.faces.forEach(function (sa) { ra += sa.ws; }); ia.push({ tipo: "barra", barra: qa.id, q: [0, -U * ra, 0] }); ja.push({ tipo: "barra", barra: qa.id, q: [0, -T.q * ra / _.sc, 0] }); });
ea.push({ id: "G1", tipo: "G", categoria: "G-insitu", nome: "peso próprio MLC", cargas: [{ tipo: "pesoProprio" }] });
ea.push({ id: "G2", tipo: "G", categoria: "G-insitu", nome: "telha + ripas", cargas: ia });
ea.push({ id: "Q", tipo: "Q", categoria: "Q-cobertura", nome: "sobrecarga de cobertura", cargas: ja });
var ka = {}; R.nos.forEach(function (qa) { ka[qa.id] = qa; });
function la(qa, ra) {
var sa = [];
ga.forEach(function (ta) {
var ua = ka[ta.i], va = ka[ta.j], wa = ta.mem, xa, ya = 3;
for (xa = 0; xa < ya; xa++) {
var za = xa / ya, Aa = (xa + 1) / ya, Ba = (za + Aa) / 2, Ca = ua.x + (va.x - ua.x) * Ba + Z.origem.x, Da = ua.z + (va.z - ua.z) * Ba + Z.origem.y, Ea = [0, 0, 0];
wa.faces.forEach(function (Fa) {
var Ga = Fa.ws / _.sc, Ha = 0, Ia = wa.g === "CM" ? (Fa.sl === "F" ? -0.01 : 0.01) : 0, Ja = (Fa.sl === "F" || Fa.sl === "B") ? [[0, -Ga / 2 + 0.01], [0, 0], [0, Ga / 2 - 0.01]] : [[-Ga / 2 + 0.01, 0], [0, 0], [Ga / 2 - 0.01, 0]];
Ja.forEach(function (La) { var Ma = Ca + La[0], Na = Da + La[1] + Ia; Ha += (ra && Fa.sl === ra.sl && Ma >= 0 && Ma <= $ && Na >= 0 && Na <= aa) ? (ra.cpe - qa.cpi) * qa.q : X._pressaoTeto(ba, qa, Ma, Na); }); Ha /= 3;
var Ka = n(Fa.sl, da, ca); Ea[0] += -Ha * Ka[0] * Fa.ws; Ea[1] += -Ha * Ka[1] * Fa.ws; Ea[2] += -Ha * Ka[2] * Fa.ws;
});
sa.push({ tipo: "barra", barra: ta.id, q: Ea, a: za, b: Aa });
}
});
return sa;
}
function ma(qa) {
var ra = [];
ha.forEach(function (sa) { sa.mem.partes.forEach(function (ta) { var ua = w(qa, ta[0], ta[1]) * ta[2], va = ta[0] === "esquerda" ? [0, 0, ua] : ta[0] === "direita" ? [0, 0, -ua] : ta[0] === "frente" ? [ua, 0, 0] : [-ua, 0, 0]; ra.push({ tipo: "barra", barra: sa.id, q: va }); }); });
return ra;
}
S.casos.forEach(function (qa, ra) {
var sa = (/cpi0/.test(qa.id) || (!!qa.obliquo && !fa.semObliquoExc));
ea.push({ id: "W" + ra, tipo: "W", direcao: qa.direcao, nome: qa.nome || qa.id, cargas: la(qa).concat(ma(qa)), q: qa.q, cpi0: sa });
});
S.casos.forEach(function (qa, ra) { if ((qa.direcao === 0 || qa.direcao === 180) && qa.cpi < 0) ea.push({ id: "W" + ra + "g", tipo: "W", direcao: qa.direcao, nome: (qa.nome || qa.id) + " + cpe +0,2 na água de cabeceira a barlavento", cargas: la(qa, { sl: qa.direcao === 0 ? "W" : "E", cpe: 0.2 }).concat(ma(qa)), q: qa.q, cpi0: false, extra: true }); });
var na = function (qa, ra) {
var sa = ra * qa.p, ta = [];
ga.forEach(function (ua) {
var va = ua.mem, wa = ka[ua.i], xa = ka[ua.j]; if (va.d != null && va.d < -1e-6) return;
var ya = (wa.x + xa.x) / 2 + Z.origem.x, za = (wa.z + xa.z) / 2 + Z.origem.y; if (ya < -0.01 || ya > $ + 0.01 || za < -0.01 || za > aa + 0.01) return;
va.faces.forEach(function (Aa) { var Ba = n(Aa.sl, da, ca); ta.push({ tipo: "barra", barra: ua.id, q: [sa * Ba[0] * Aa.wsIn, sa * Ba[1] * Aa.wsIn, sa * Ba[2] * Aa.wsIn] }); });
});
ha.forEach(function (ua) { ua.mem.partes.forEach(function (va) { var wa = va[0] === "esquerda" ? [0, 0, -sa * va[2]] : va[0] === "direita" ? [0, 0, sa * va[2]] : va[0] === "frente" ? [-sa * va[2], 0, 0] : [sa * va[2], 0, 0]; ta.push({ tipo: "barra", barra: ua.id, q: wa }); }); });
return ta;
};
var oa = W.casoAberturaDominante(S.q); ea.push({ id: "DCPI", tipo: "E", nome: oa.nome, cargas: na(oa, 1) });
var pa = fa.semDominanteSuccao ? null : W.casoAberturaDominanteSuccao(S, S.q); if (pa) ea.push({ id: "DCPIS", tipo: "E", nome: pa.nome, cargas: na(pa, -1), dcpi: pa.cpi });
return ea;
}
function F(Q, R) {
var S = /nó (\S+),/.exec(String(R || "")); if (!S) return ""; var T = Q.nos.filter(function (U) { return U.id === S[1]; })[0]; if (!T) return "";
return " [nó " + T.id + " em X=" + T.x.toFixed(2) + " Y=" + T.z.toFixed(2) + " Z=" + T.y.toFixed(2) + "; barras: " + Q.barras.filter(function (U) { return U.i === T.id || U.j === T.id; }).map(function (U) { return U.id; }).join(", ") + "]";
}
function G(Q, R) {
var S = R.p, T = R.info, U = S.origem.x, V = S.origem.y, W = {}, X = { BS: [], BI: [], linhas: [] };
Q.nos.forEach(function (ba) { W[Math.round(ba.x * 1e4) + "," + Math.round(ba.y * 1e4) + "," + Math.round(ba.z * 1e4)] = ba.id; });
function Y(ba, ca, da) { return W[Math.round((ba - U) * 1e4) + "," + Math.round(da * 1e4) + "," + Math.round((ca - V) * 1e4)]; }
for (var Z = 1; Z < 2 * T.nH; Z++) { var _ = Z * T.dz, $ = { g: "BS", k: Z, nos: [] }, aa = { g: "BI", k: Z, nos: [] }; T.xs.forEach(function (ba) { var ca = Y(ba, _, T.yT(_)), da = Y(ba, _, T.Hp); if (ca) { X.BS.push(ca); $.nos.push(ca); } if (da) { X.BI.push(da); aa.nos.push(da); } }); X.linhas.push($, aa); }
return X;
}
function H(Q, R, S, T) { return 2 * (1 + Math.cos(Math.PI / T)) * Math.PI * Math.PI * Q * 1e3 * R / Math.pow(S, 3); }
function I(Q, R) {
var S = e().AN, T = [], U = [];
R.linhas.forEach(function (X, Y) { T.push({ id: "K" + Y, cargas: X.nos.map(function (_) { return { tipo: "no", no: _, F: [1, 0, 0, 0, 0, 0] }; }) }); var Z = {}; Z["K" + Y] = 1; U.push({ id: "K" + Y, fatores: Z }); });
var V = S.analisar({ nos: Q.nos, barras: Q.barras, apoios: Q.apoios, casos: T }, { combinacoes: U, estacoes: 3, comPCG: false });
if (!V.ok) throw new Error("análise (rigidez do contraventamento): " + (V.motivo || JSON.stringify(V.avisos)));
var W = { BS: 1e12, BI: 1e12, linhas: [] };
R.linhas.forEach(function (X, Y) { var Z = V.combinacoes["K" + Y].desloc, _ = 0; X.nos.forEach(function (aa) { _ = Math.max(_, Math.abs((Z[aa] || [0])[0])); }); var $ = _ > 1e-12 ? 1 / _ : 1e12; W[X.g] = Math.min(W[X.g], $); W.linhas.push({ g: X.g, k: X.k, K: $ }); });
return W;
}
function J(Q) {
var R = [Q.p0].concat(Q.nos || []).concat([Q.p1]), S = [Q.p1[0] - Q.p0[0], Q.p1[1] - Q.p0[1], Q.p1[2] - Q.p0[2]], T = k(Q.p0, Q.p1), U = R.map(function (X) { return ((X[0] - Q.p0[0]) * S[0] + (X[1] - Q.p0[1]) * S[1] + (X[2] - Q.p0[2]) * S[2]) / T; }).sort(function (X, Y) { return X - Y; }), V = 0, W;
for (W = 1; W < U.length; W++) V = Math.max(V, U[W] - U[W - 1]); return V;
}
function K(Q, R) {
var S = e(), T = S.AN, U = S.CA, V = S.MM, W = S.MD, X = S.ML, Y = S.VE, Z = t(Q), _ = Q._pad3;
if (!_ || Q._pad3Key !== Z) { _ = Q._pad3 = u(Q); Q._pad3Key = Z; }
_._krEf = Q._krBase != null ? Q._krBase : _.krBase;
R = j(R); if (!R.LB) R.LB = { b: 0.10, h: 0.10 }; if (!R.DX) R.DX = { b: 0.08, h: 0.12 }; if (!_.params.vedacaoRigida && !R.DP) R.DP = { b: 0.12, h: 0.12 };
var $ = c.geometria(_.params), aa = $.p, ba = $.info, ca = D(_, $, R), da = q(_), ea = _.classe, fa = o(V.classe2022(_.classe)), ga = [];
var ha = U.sobrecargaCobertura(aa.incl * 100, { empocamentoVerificado: !!_.empocamentoVerificado }), ia = aa.telha.peso + _.cargas.outros;
if (!ha.ok) throw new Error("sobrecarga de cobertura: " + ha.motivo); (ha.avisos || []).forEach(function (db) { ga.push(db); });
var ja = v(_, $, ga), ka = E(_, ca, ja, ha, ia), la = {}; ca.barras.forEach(function (db) { la[db.id] = db; });
var ma = {}; ka.forEach(function (db) { var eb = [0, 0, 0]; db.cargas.forEach(function (fb) { var gb = fb.tipo === "barra" ? la[fb.barra] : null; if (!gb || !fb.q) return; var hb = (fb.b == null ? 1 : fb.b) - (fb.a == null ? 0 : fb.a); for (var ib = 0; ib < 3; ib++) eb[ib] += fb.q[ib] * gb.L * hb; }); ma[db.id] = eb; });
var na = ka.filter(function (db) { return db.tipo !== "E"; });
var oa = U.combinacoes(na.map(function (db) { return { id: db.id, tipo: db.tipo, categoria: db.categoria, direcao: db.direcao, nome: db.nome }; }), { nocional: true, segundaOrdem: true, nocionalDirecoes: [[1, 0, 0], [0, 0, 1]] });
var pa = oa.filter(function (db) { return db.tipo === "ELU"; });
ka.filter(function (db) { return db.tipo === "W" && db.cpi0; }).forEach(function (db) { ka.filter(function (eb) { return eb.tipo === "E"; }).forEach(function (eb) { var fb = { G1: 1, G2: 1 }; fb[db.id] = 1; fb[eb.id] = 1; pa.push({ id: "EXC_" + db.id + "_" + eb.id, nome: "excepcional: " + db.nome + " + " + eb.nome, tipo: "ELU", fatores: fb, segundaOrdem: true }); }); });
var qa = { nos: ca.nos, barras: ca.barras, apoios: ca.apoios, casos: ka.map(function (db) { return { id: db.id, cargas: db.cargas }; }) };
var ra = T.analisar(qa, { combinacoes: pa, estacoes: 3, comPCG: true });
if (!ra.ok) throw new Error("análise: " + (ra.motivo || JSON.stringify(ra.avisos)) + F(ca, ra.motivo));
_._slip = null; _._slipT = null; var sa = null;
if (!_._semSlip && (R.DX || R.DP)) {
var ta = { DX: 0, DP: 0 }, ua = da("curta").kmod;
pa.forEach(function (db) { var eb = ra.combinacoes[db.id]; if (!eb) return; var fb = ua / da(r(db)).kmod; ca.barras.forEach(function (gb) { if (gb.grupo !== "DX" && gb.grupo !== "DP") return; var hb = eb.barras[gb.id] && eb.barras[gb.id].estacoes; if (hb) hb.forEach(function (ib) { ta[gb.grupo] = Math.max(ta[gb.grupo], Math.max(0, ib.N) * fb); }); }); });
sa = y(_, R, ta, da, ca.barras); _._slip = sa;
ca = D(_, $, R); qa = { nos: ca.nos, barras: ca.barras, apoios: ca.apoios, casos: qa.casos };
ra = T.analisar(qa, { combinacoes: pa, estacoes: 3, comPCG: true });
}
if (!ra.ok) throw new Error("análise: " + (ra.motivo || JSON.stringify(ra.avisos)) + F(ca, ra.motivo));
var va = null, wa = null, xa = null, ya = null;
(function () {
var db = 0, eb = 0, fb = da("curta").kmod;
pa.forEach(function (gb) { var hb = ra.combinacoes[gb.id]; if (!hb) return; var ib = fb / da(r(gb)).kmod; ca.barras.forEach(function (jb) { if (jb.grupo !== "T") return; var kb = hb.barras[jb.id] && hb.barras[jb.id].estacoes; if (kb) kb.forEach(function (lb) { db = Math.max(db, Math.abs(lb.N) * ib); eb = Math.max(eb, g(lb.Vy, lb.Vz) * ib); }); }); });
va = z(_, R, db, eb, da); _._slipT = va;
wa = D(_, $, R, false, "b"); ya = { nos: wa.nos, barras: wa.barras, apoios: wa.apoios, casos: qa.casos };
xa = T.analisar(ya, { combinacoes: pa, estacoes: 3, comPCG: true });
if (!xa.ok) throw new Error("análise (modelo b, estribo da terça com deslizamento): " + (xa.motivo || JSON.stringify(xa.avisos)) + F(wa, xa.motivo));
})();
var za = D(_, $, R, true), Aa = G(za, $), Ba = I(za, Aa), Ca = W.perfilEResist(ea, da("curta")).f.Eef;
var Da = { E0ef: Ca, BS: { m: ba.nH, L1: ba.lp, Kbr: Ba.BS }, BI: { m: 2 * ba.nH, L1: ba.dz, Kbr: Ba.BI }, nos: { BS: Aa.BS.length, BI: Aa.BI.length } };
["BS", "BI"].forEach(function (db) { var eb = Da[db], fb = R[db]; eb.I2 = fb.h * Math.pow(fb.b, 3) / 12; eb.Kmin = H(Ca, eb.I2, eb.L1, eb.m); eb.ok = eb.Kbr >= eb.Kmin; eb.L0z = eb.L1; eb.razao = eb.Kmin / eb.Kbr; });
Da.razao = Math.max(Da.BS.razao, Da.BI.razao); Da.ok = Da.BS.ok && Da.BI.ok; Da.slip = sa; Da.semSlip = !sa;
if (!Da.ok) ga.push("C3: a rigidez K_br,1 do contraventamento (NBR 7190-1:2022, 6.6.2) NÃO atende: banzo superior " + Math.round(Da.BS.Kbr) + " × " + Math.round(Da.BS.Kmin) + " kN/m, banzo inferior " + Math.round(Da.BI.Kbr) + " × " + Math.round(Da.BI.Kmin) + " kN/m — o comprimento de flambagem fora do plano NÃO está provado; aumentar as diagonais/pinos.");
s(ra.avisos);
var Ea = da("curta").kmod, Fa = 1, Ga = { grupos: {}, esbeltez: {}, reacoes: {}, esf: {}, combinacoes: pa.length, kmodRef: Ea, kmod1Ref: da("curta").kmod1, kmod2Ref: da("curta").kmod2, avisos: ga, tracoes: { parede: 0, vert: 0, fita: 0 }, cinta: { N: 0, NEq: 0, fim: { N: 0, NEq: 0, S: 0, SEq: 0 } }, porModelo: { a: {}, b: {} }, pontaMI: { N: 0, NEq: 0, S: 0, SEq: 0, PD: 0, PDEq: 0, R: 0, REq: 0 }, espigao: { heel: { N: 0, S: 0, H: 0, V: 0, NEq: 0, SEq: 0, HEq: 0, VEq: 0 }, apice: { N: 0, S: 0, H: 0, V: 0, NEq: 0, SEq: 0, HEq: 0, VEq: 0 } }, meia: { N: 0, V: 0, NEq: 0, VEq: 0 } };
var Ha = "a";
function Ia(db, eb) { if (!eb || !eb.esbelto) return; var fb = eb.lambda, gb = Array.isArray(fb) ? fb[0] : fb, hb = Array.isArray(fb) ? fb[1] : fb, ib = Math.max(gb || 0, hb || 0), jb = Ga.esbeltez[db]; if (!jb || ib > jb.lambdaMax) Ga.esbeltez[db] = { esbelto: true, eixo: (hb || 0) >= (gb || 0) ? "b" : "h", lambdaMax: ib }; }
function Ja(db, eb, fb, gb, hb) { if (!Ga.grupos[db] || eb > Ga.grupos[db].eta) Ga.grupos[db] = { eta: eb, onde: fb, comb: gb, governa: hb }; var ib = Ga.porModelo[Ha]; if (ib && (!ib[db] || eb > ib[db].eta)) ib[db] = { eta: eb, onde: fb, comb: gb, governa: hb }; }
var Ka = {}, La = !!(Da.ok && R.DP);
Ga.creditoTopo = { aplicado: La, motivo: La ? "K_br,1 do contraventamento da cobertura e das paredes VERIFICADO (banzo superior " + Math.round(Da.BS.Kbr) + " × " + Math.round(Da.BS.Kmin) + " kN/m; banzo inferior " + Math.round(Da.BI.Kbr) + " × " + Math.round(Da.BI.Kmin) + " kN/m): topo do pilar travado lateralmente, L0 pelo modelo engastado-apoiado" : "K_br,1 NÃO atende ou paredes sem diagonais (vedação rígida informada): SEM crédito de topo travado — pilar em balanço com mola de base" };
ga.push("T3: " + Ga.creditoTopo.motivo + ".");
function Ma(db) {
var eb = R[db.grupo], fb = (_._krEf !== null && typeof _._krEf === "object") ? (_._krEf[db.grupo] != null ? _._krEf[db.grupo] : 1e9) : (_._krEf != null ? _._krEf : 1e9), gb = fa.E * eb.b * Math.pow(eb.h, 3) / 12, hb = fa.E * eb.h * Math.pow(eb.b, 3) / 12, ib = db.grupo + "|" + db.mem.id;
if (!Ka[ib]) { var jb = Math.abs(db.mem.p1[2] - db.mem.p0[2]), kb = (Math.PI / 3) * Math.tan(Math.PI / 3) / jb, lb = La ? function (mb, nb) { return W.betaEngastadoApoiado({ C: mb, EI: nb, L: jb }).beta; } : function (mb, nb) { return W.betaFlambagemMola({ C: mb, EI: nb, L: jb }).beta; };
Ka[ib] = [lb(Math.max(fb, kb * gb), gb), lb(Math.max(fb, kb * hb), hb), jb]; }
return Ka[ib];
}
var Na = {}, Oa = {}, Pa = { BS: 0, BI: 0 }; ca.nos.forEach(function (db) { Na[db.id] = db; });
var Qa = { BS: "BS", MS: "BS", BI: "BI", MI: "BI" };
ca.barras.forEach(function (db) { if (!Qa[db.grupo]) return; var eb = Na[db.i], fb = Na[db.j], gb = Math.sqrt(Math.pow(fb.x - eb.x, 2) + Math.pow(fb.y - eb.y, 2) + Math.pow(fb.z - eb.z, 2)) || 1; [db.i, db.j].forEach(function (hb) { if (!Oa[hb]) Oa[hb] = { g: Qa[db.grupo], t: [(fb.x - eb.x) / gb, (fb.y - eb.y) / gb, (fb.z - eb.z) / gb] }; }); });
var Ra = {}, Sa = { BS: 1, BI: 1, PD: 1, DG: 1, MS: 1, MI: 1, MP: 1, MG: 1, T: 1, CM: 1, E: 1, DX: 1, DP: 1, LB: 1, FR: 1 }, Ta = aa.cobertura.travBaixo, Ua = {};
$.membros.forEach(function (db) { Ua[db.id] = J(db); });
var Va = {}; $.membros.forEach(function (db) { if (db.g === "E") { var eb = db.canto, fb = db.p1; Va[db.id] = Math.sqrt(Math.pow(fb[0] - eb[0], 2) + Math.pow(fb[1] - eb[1], 2) + Math.pow(fb[2] - ba.Hp, 2)); } });
function Wa(db, eb, fb) { var gb = db.ax, hb = db.vy, ib = [gb[1] * hb[2] - gb[2] * hb[1], gb[2] * hb[0] - gb[0] * hb[2], gb[0] * hb[1] - gb[1] * hb[0]], jb = [0, 1, 2].map(function (kb) { return eb.N * gb[kb] + eb.Vy * hb[kb] + eb.Vz * ib[kb]; }); return { N: Math.abs(eb.N), S: g(eb.Vy, eb.Vz), H: g(jb[0], jb[2]), V: Math.abs(jb[1]) }; }
[{ M: ca, r: ra, tag: "a" }, { M: wa, r: xa, tag: "b" }].forEach(function (db) {
var eb = db.M, fb = db.r; Ha = db.tag;
pa.forEach(function (gb) {
var hb = fb.combinacoes[gb.id]; if (!hb) return; var ib = r(gb), jb = da(ib), kb = {}, lb = { mi: 0, miS: 0, pd: 0 }; Fa = Ea / jb.kmod;
var mb = {};
$.membros.forEach(function (pb) { if (pb.g !== "E") return; var qb = C(eb, hb, pb, aa), rb = 0; eb.barras.forEach(function (tb) { if (tb.m === pb.id && hb.barras[tb.id]) hb.barras[tb.id].estacoes.forEach(function (ub) { rb = Math.max(rb, Math.abs(ub.Mz)); }); });
mb[pb.id] = { k: rb > 1e-9 && qb.M > rb ? qb.M / rb : 1, M: qb.M, Mmod: rb, Ra: qb.Ra, Rc: qb.Rc }; var sb = Ga.espigaoViga || (Ga.espigaoViga = { M: 0, Mmodelo: 0, k: 1, Ra: 0, Rc: 0, comb: null }); if (qb.M > sb.M) { sb.M = qb.M; sb.Mmodelo = rb; sb.comb = gb.id; } sb.k = Math.max(sb.k, mb[pb.id].k); sb.Ra = Math.max(sb.Ra, qb.Ra); sb.Rc = Math.max(sb.Rc, qb.Rc); });
eb.barras.forEach(function (pb) {
var qb = hb.barras[pb.id] && hb.barras[pb.id].estacoes; if (!qb) return; var rb = pb.grupo;
if (Sa[rb]) { var sb = Ga.esf[rb] || (Ga.esf[rb] = { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }); qb.forEach(function (Jb) { var Kb = Math.max(0, Jb.N), Lb = Math.max(0, -Jb.N), Mb = g(Jb.Vy, Jb.Vz); sb.Nt = Math.max(sb.Nt, Kb); sb.Nc = Math.max(sb.Nc, Lb); sb.V = Math.max(sb.V, Mb); sb.NtEq = Math.max(sb.NtEq, Kb * Fa); sb.NcEq = Math.max(sb.NcEq, Lb * Fa); sb.VEq = Math.max(sb.VEq, Mb * Fa); }); }
if (rb === "PD" || rb === "DG" || rb === "MP" || rb === "MG") [[pb.i, qb[0].N, pb.j], [pb.j, qb[qb.length - 1].N, pb.i]].forEach(function (Jb) { if (!Oa[Jb[0]]) return; var Kb = Na[Jb[0]], Lb = Na[Jb[2]], Mb = Math.sqrt(Math.pow(Lb.x - Kb.x, 2) + Math.pow(Lb.y - Kb.y, 2) + Math.pow(Lb.z - Kb.z, 2)) || 1, Nb = kb[Jb[0]] || (kb[Jb[0]] = [0, 0, 0]); Nb[0] += Jb[1] * (Lb.x - Kb.x) / Mb; Nb[1] += Jb[1] * (Lb.y - Kb.y) / Mb; Nb[2] += Jb[1] * (Lb.z - Kb.z) / Mb; });
if (rb === "DX" || rb === "DP") qb.forEach(function (Jb) { Ra[pb.id] = Math.max(Ra[pb.id] || 0, Math.max(0, Jb.N)); });
if (rb === "E") {
var tb = /#(\d+)$/.exec(pb.id), ub = pb.mem; if (pb.j && pb.i) { }
var vb = null; ca.nos.forEach(function (Jb) { if (Math.abs(Jb.x + aa.origem.x - ub.p1[0]) < 1e-3 && Math.abs(Jb.z + aa.origem.y - ub.p1[1]) < 1e-3 && Math.abs(Jb.y - ub.p1[2]) < 1e-3) vb = Jb.id; });
var wb = null; if (ub.tip) ca.nos.forEach(function (Jb) { if (Math.abs(Jb.x + aa.origem.x - ub.canto[0]) < 1e-3 && Math.abs(Jb.z + aa.origem.y - ub.canto[1]) < 1e-3 && Math.abs(Jb.y - ba.Hp) < 1e-3) wb = Jb.id; }); else wb = null;
if (pb.j === vb) { var xb = Wa(pb, qb[qb.length - 1], hb), yb = Ga.espigao.apice; yb.N = Math.max(yb.N, xb.N); yb.S = Math.max(yb.S, xb.S); yb.SEq = Math.max(yb.SEq, xb.S * Fa); yb.H = Math.max(yb.H, xb.H); yb.V = Math.max(yb.V, xb.V); yb.NEq = Math.max(yb.NEq, xb.N * Fa); yb.HEq = Math.max(yb.HEq, xb.H * Fa); yb.VEq = Math.max(yb.VEq, xb.V * Fa); }
if (wb && pb.i === wb) { var zb = Wa(pb, qb[0], hb), Ab = Ga.espigao.heel; Ab.N = Math.max(Ab.N, zb.N); Ab.S = Math.max(Ab.S, zb.S); Ab.SEq = Math.max(Ab.SEq, zb.S * Fa); Ab.H = Math.max(Ab.H, zb.H); Ab.V = Math.max(Ab.V, zb.V); Ab.NEq = Math.max(Ab.NEq, zb.N * Fa); Ab.HEq = Math.max(Ab.HEq, zb.H * Fa); Ab.VEq = Math.max(Ab.VEq, zb.V * Fa); }
var Bb = mb[pb.mem.id], Cb = 1 / Math.sqrt(1 + ba.incl * ba.incl / 2);
if (Bb && pb.j === vb) { var Db = Ga.espigao.apice; Db.S = Math.max(Db.S, Bb.Ra * Cb); Db.SEq = Math.max(Db.SEq, Bb.Ra * Cb * Fa); Db.V = Math.max(Db.V, Bb.Ra); Db.VEq = Math.max(Db.VEq, Bb.Ra * Fa); }
if (Bb && wb && pb.i === wb) { var Eb = Ga.espigao.heel; Eb.S = Math.max(Eb.S, Bb.Rc * Cb); Eb.SEq = Math.max(Eb.SEq, Bb.Rc * Cb * Fa); Eb.V = Math.max(Eb.V, Bb.Rc); Eb.VEq = Math.max(Eb.VEq, Bb.Rc * Fa); }
}
if (rb === "MS") { var Fb = Wa(pb, qb[qb.length - 1], hb); if (/#\d+$/.test(pb.id) && pb.mem.p1 && Na[pb.j] && Math.abs(Na[pb.j].y - pb.mem.p1[2]) < 1e-3 && Math.abs(Na[pb.j].x + aa.origem.x - pb.mem.p1[0]) < 1e-3) { Ga.meia.N = Math.max(Ga.meia.N, Fb.N); Ga.meia.V = Math.max(Ga.meia.V, g(Fb.H, Fb.V)); Ga.meia.NEq = Math.max(Ga.meia.NEq, Fb.N * Fa); Ga.meia.VEq = Math.max(Ga.meia.VEq, g(Fb.H, Fb.V) * Fa); } }
if (rb === "FR") qb.forEach(function (Jb) { if (Jb.N > Ga.cinta.N) { Ga.cinta.N = Jb.N; Ga.cinta.NEq = Jb.N * Fa; } });
if (rb === "FR") [[pb.i, qb[0], pb.mem.p0], [pb.j, qb[qb.length - 1], pb.mem.p1]].forEach(function (Jb) {
var Kb = Na[Jb[0]]; if (!Kb || Math.abs(Kb.x + aa.origem.x - Jb[2][0]) > 1e-3 || Math.abs(Kb.z + aa.origem.y - Jb[2][1]) > 1e-3 || Math.abs(Kb.y - Jb[2][2]) > 1e-3) return;
var Lb = Wa(pb, Jb[1], hb), Mb = Math.max(0, Jb[1].N), Nb = Ga.cinta.fim; Nb.N = Math.max(Nb.N, Mb); Nb.NEq = Math.max(Nb.NEq, Mb * Fa); Nb.S = Math.max(Nb.S, Lb.S); Nb.SEq = Math.max(Nb.SEq, Lb.S * Fa); });
if (rb === "MI") { var Gb = Na[pb.j]; if (Gb && pb.mem.p1 && Math.abs(Gb.x + aa.origem.x - pb.mem.p1[0]) < 1e-3 && Math.abs(Gb.z + aa.origem.y - pb.mem.p1[1]) < 1e-3 && Math.abs(Gb.y - pb.mem.p1[2]) < 1e-3) { var Hb = qb[qb.length - 1], Ib = Wa(pb, Hb, hb); lb.mi = Math.max(lb.mi, Math.abs(Hb.N)); lb.miS = Math.max(lb.miS, Ib.S); } }
if (rb === "PD" && pb.mem.tes != null && (pb.mem.tes === 0 || pb.mem.tes === ba.xs.length - 1) && Math.abs(pb.mem.p0[1] - aa.b / 2) < 1e-3) lb.pd = Math.max(lb.pd, Math.abs(qb[0].N));
if (rb === "LB") { qb.forEach(function (Jb) { var Kb = R.LB, Lb = W.barra2022(W.deAnalise(Jb, { b: Kb.b, h: Kb.h, L0y: pb.L, L0z: pb.L, L1: 0.01, classe: ea, perfil: jb })); Ja("LB", Lb.eta, pb.id + "@" + Jb.x.toFixed(2), gb.id + " " + ib, Lb.governa); Ia("LB", Lb); }); return; }
if (rb === "DV") return;
qb.forEach(function (Jb) {
var Kb = null, Lb = R[rb];
if (rb === "P" || rb === "PO") { var Mb = Ma(pb); Kb = W.barra2022(W.deAnalise(Jb, { b: Lb.b, h: Lb.h, L0y: Mb[0] * Mb[2], L0z: Mb[1] * Mb[2], L1: 0.01, classe: ea, perfil: jb })); }
else if (rb === "T" || rb === "CM" || rb === "FR") { var Nb = Ua[pb.mem.id]; Kb = W.barra2022(W.deAnalise(Jb, { b: Lb.b, h: Lb.h, L0y: Nb, L0z: Nb, L1: W.L1PorBorda(Jb.Mz, { cima: 0.5, baixo: Ta || Math.min(Nb, 2) }), classe: ea, perfil: jb })); }
else if (rb === "E") { var Ob = Va[pb.mem.id], Pb = ba.dz * Math.sqrt(2) * Math.sqrt(1 + ba.incl * ba.incl / 2), Qb = mb[pb.mem.id] ? mb[pb.mem.id].k : 1; if (Qb > 1) Jb = f({}, Jb, { Mz: Jb.Mz * Qb }); Kb = W.barra2022(W.deAnalise(Jb, { b: Lb.b, h: Lb.h, L0y: Ob, L0z: Ob, L1: W.L1PorBorda(Jb.Mz, { cima: Pb, baixo: Ob }), classe: ea, perfil: jb })); }
else if (rb === "BS") { Kb = W.barra2022(W.deAnalise(Jb, { b: Lb.b, h: Lb.h, L0y: ba.lp, L0z: Da.BS.L0z, L1: Da.BS.L0z, classe: ea, perfil: jb })); }
else if (rb === "BI") { Kb = W.barra2022(W.deAnalise(Jb, { b: Lb.b, h: Lb.h, L0y: ba.dz, L0z: Da.BI.L0z, L1: Da.BI.L0z, classe: ea, perfil: jb })); }
else if (rb === "MS") { Kb = W.barra2022(W.deAnalise(Jb, { b: Lb.b, h: Lb.h, L0y: ba.lp, L0z: ba.lp, L1: ba.lp, classe: ea, perfil: jb })); }
else if (rb === "MI") { Kb = W.barra2022(W.deAnalise(Jb, { b: Lb.b, h: Lb.h, L0y: ba.dz, L0z: aa.b / 2, L1: aa.b / 2, classe: ea, perfil: jb })); }
else if (rb === "PD" || rb === "DG" || rb === "MP" || rb === "MG" || rb === "DX" || rb === "DP") { Kb = W.barra2022(W.deAnalise(Jb, { b: Lb.b, h: Lb.h, L0y: pb.L, L0z: pb.L, L1: 0.01, classe: ea, perfil: jb })); }
if (Kb) { Ja(rb, Kb.eta, pb.id + "@" + Jb.x.toFixed(2), gb.id + " " + ib, Kb.governa); Ia(rb, Kb);
if (rb === "E" && Kb.lambda) { var Rb = Ga.compressaoE || null, Sb = Math.max(Kb.lambda[0] || 0, Kb.lambda[1] || 0); if (!Rb || Sb > Rb.lambdaMax) Ga.compressaoE = { barra: pb.id, L0y: Va[pb.mem.id], L0z: Va[pb.mem.id], lambda: Kb.lambda.slice(), lambdaMax: Sb, limite: 140, eta: Kb.eta }; }
if ((rb === "DG" || rb === "MG") && Kb.lambda) { var Tb = Ga["compressao" + rb] || null, Ub = Math.max(Kb.lambda[0] || 0, Kb.lambda[1] || 0); if (!Tb || Ub > Tb.lambdaMax) Ga["compressao" + rb] = { barra: pb.id, L0y: pb.L, L0z: pb.L, lambda: Kb.lambda.slice(), lambdaMax: Ub, limite: 40 * Math.sqrt(12), eta: Kb.eta }; } }
});
});
Object.keys(kb).forEach(function (pb) { var qb = Oa[pb], rb = kb[pb], sb = rb[0] * qb.t[0] + rb[1] * qb.t[1] + rb[2] * qb.t[2], tb = Math.sqrt(Math.pow(rb[0] - sb * qb.t[0], 2) + Math.pow(rb[1] - sb * qb.t[1], 2) + Math.pow(rb[2] - sb * qb.t[2], 2)) * Fa; if (tb > Pa[qb.g]) Pa[qb.g] = tb; });
if (lb.mi > 0) { var nb = Ga.pontaMI, ob = g(lb.mi, lb.pd); nb.N = Math.max(nb.N, lb.mi); nb.NEq = Math.max(nb.NEq, lb.mi * Fa); nb.S = Math.max(nb.S, lb.miS); nb.SEq = Math.max(nb.SEq, lb.miS * Fa); nb.PD = Math.max(nb.PD, lb.pd); nb.PDEq = Math.max(nb.PDEq, lb.pd * Fa); nb.R = Math.max(nb.R, ob); nb.REq = Math.max(nb.REq, ob * Fa); }
eb.apoios.forEach(function (pb) {
var qb = hb.reacoes[pb.no]; if (!qb) return;
var rb = Ga.reacoes[pb.no] || (Ga.reacoes[pb.no] = { Nmax: -1e9, Nmin: 1e9, Hmax: 0, Mmax: 0, NminEq: 1e9, HmaxEq: 0, grupo: pb.grupo, mem: pb.mem });
rb.Nmax = Math.max(rb.Nmax, qb[1]); rb.Nmin = Math.min(rb.Nmin, qb[1]); rb.Hmax = Math.max(rb.Hmax, g(qb[0], qb[2])); rb.Mmax = Math.max(rb.Mmax, g(qb[3], qb[5])); rb.NminEq = Math.min(rb.NminEq, qb[1] * (qb[1] < 0 ? Fa : 1)); rb.HmaxEq = Math.max(rb.HmaxEq, g(qb[0], qb[2]) * Fa);
});
});
});
Ha = "env";
Ga.excent = A(R);
Ga.torcaoFR = B(R, Ga.espigao, Ga.cinta, W.perfilEResist(ea, da("curta")).f.fvd, Math.PI / 4, Ga.excent); Ga.detalheSela = (_.params && _.params.detalheSela) === "torcao" ? "torcao" : "chapa";
if (Ga.detalheSela === "torcao" && !Ga.torcaoFR.ok) Ga.esbeltez.FR = { esbelto: true, eixo: "b", lambdaMax: 0, torcao: true };
(function () {
var db = V.classe2022(ea), eb = da("longa").kmod, fb = 0; function gb(hb) { var ib = X.alfaN(hb); return Math.min(db.fc90k * eb / 1.4 * ib, 0.25 * db.fc0k * eb / 1.4 * ib); }
Object.keys(Ga.reacoes).forEach(function (hb) { fb = Math.max(fb, Ga.reacoes[hb].Nmax); });
Ga.apoioEta = { FR: Math.max(fb > 0 ? 1.03 * fb / (R.BI.b * R.FR.b) / 1000 / gb(R.BI.b * 100) : 0, fb > 0 ? 1.03 * fb / (R.FR.b * R.P.b) / 1000 / gb(R.P.b * 100) : 0) };
if (Ga.apoioEta.FR > 1 + 1e-9) Ga.esbeltez.FR = { esbelto: true, eixo: "b", lambdaMax: 0, apoio: true };
})();
(function () {
var db = da("curta"), eb = { BS: (Ga.esf.BS ? Ga.esf.BS.Nc : 0) / 150, BI: (Ga.esf.BI ? Ga.esf.BI.Nc : 0) / 150 }, fb = [], gb = ba.xs.length;
Aa.BS.forEach(function (rb) { fb.push({ tipo: "no", no: rb, F: [eb.BS, 0, 0, 0, 0, 0] }); }); Aa.BI.forEach(function (rb) { fb.push({ tipo: "no", no: rb, F: [eb.BI, 0, 0, 0, 0, 0] }); });
var hb = T.analisar({ nos: za.nos, barras: za.barras, apoios: za.apoios, casos: [{ id: "F1D", cargas: fb }] }, { combinacoes: [{ id: "F1D", fatores: { F1D: 1 } }], estacoes: 3, comPCG: false });
if (!hb.ok) throw new Error("análise (F1d do contraventamento): " + (hb.motivo || JSON.stringify(hb.avisos))); s(hb.avisos);
var ib = { T: 0, LBc: 0, LBt: 0 }, jb = hb.combinacoes.F1D;
za.barras.forEach(function (rb) {
var sb = jb.barras[rb.id] && jb.barras[rb.id].estacoes; if (!sb) return; var tb = rb.grupo;
if (tb === "DX" || tb === "DV" || tb === "DP") sb.forEach(function (ub) { var vb = tb === "DX" ? "DXn" : (tb === "DP" ? "DPn" : "DVn"), wb = tb === "DP" ? "DP" : "DX", xb = R[wb], yb = f({}, ub, { N: Math.abs(ub.N) + (Ra[rb.id] || 0) }); ib[vb] = Math.max(ib[vb] || 0, yb.N); var zb = W.barra2022(W.deAnalise(yb, { b: xb.b, h: xb.h, L0y: rb.L, L0z: rb.L, L1: 0.01, classe: ea, perfil: db })); Ja(wb, zb.eta, rb.id + "@" + ub.x.toFixed(2), "F1d", zb.governa); Ia(wb, zb); });
else if (tb === "T" || tb === "CM") sb.forEach(function (ub) { ib.T = Math.max(ib.T, Math.abs(ub.N)); });
else if (tb === "LB") sb.forEach(function (ub) { var vb = R.LB; ib.LBc = Math.max(ib.LBc, Math.max(0, -ub.N)); ib.LBt = Math.max(ib.LBt, Math.max(0, ub.N)); var wb = W.barra2022(W.deAnalise(ub, { b: vb.b, h: vb.h, L0y: rb.L, L0z: rb.L, L1: 0.01, classe: ea, perfil: db })); Ja("LB", wb.eta, rb.id + "@" + ub.x.toFixed(2), "F1d", wb.governa); Ia("LB", wb); });
});
if (R.LB && (ib.LBc > 0 || ib.LBt > 0 || Ga.esf.LB)) { var kb = Ga.esf.LB || (Ga.esf.LB = { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }); kb.Nt = Math.max(kb.Nt, ib.LBt); kb.Nc = Math.max(kb.Nc, ib.LBc); kb.NtEq = Math.max(kb.NtEq, ib.LBt); kb.NcEq = Math.max(kb.NcEq, ib.LBc); }
if (R.DX) { var lb = Ga.esf.DX || (Ga.esf.DX = { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }), mb = Math.max(ib.DXn || 0, ib.DVn || 0); lb.Nt = Math.max(lb.Nt, mb); lb.Nc = Math.max(lb.Nc, mb); lb.NtEq = Math.max(lb.NtEq, mb); lb.NcEq = Math.max(lb.NcEq, mb); }
if (R.DP) { var nb = Ga.esf.DP || (Ga.esf.DP = { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }), ob = ib.DPn || 0; nb.Nt = Math.max(nb.Nt, ob); nb.Nc = Math.max(nb.Nc, ob); nb.NtEq = Math.max(nb.NtEq, ob); nb.NcEq = Math.max(nb.NcEq, ob); }
if (Ga.esf.T) { var pb = R.T, qb = W.barra2022(W.deAnalise({ N: -(Ga.esf.T.Nc + ib.T), My: 0, Mz: 0, Vy: 0, Vz: 0, T: 0 }, { b: pb.b, h: pb.h, L0y: 2, L0z: 2, L1: 0.01, classe: ea, perfil: db })); Ja("T", qb.eta, "T (axial + F1d)", "F1d", qb.governa); }
Ga.f90Perp = Pa; Da.F1d = eb; Da.nTes = gb; Da.Fd = { BS: 2 / 3 * gb * eb.BS, BI: 2 / 3 * gb * eb.BI }; Da.maxN = ib; Da.sec = { BS: R.BS, BI: R.BI, LB: R.LB }; Ga.contrav = Da;
})();
var Xa = da("permanente").phi, Ya = U.PSI["Q-cobertura"].psi2, Za = U.PSI.W.psi1;
var _a = [{ id: "g", fatores: { G1: 1, G2: 1 } }, { id: "q", fatores: { Q: 1 } }].concat(ka.filter(function (db) { return db.tipo === "W"; }).map(function (db) { var eb = {}; eb[db.id] = 1; return { id: "w" + db.id, fatores: eb }; }));
var $a = null, ab = {}, bb = {}, cb = 0;
[ca, wa].forEach(function (db) {
$a = T.analisar({ nos: db.nos, barras: db.barras, apoios: db.apoios, casos: qa.casos }, { combinacoes: _a, estacoes: 3, comPCG: true }); s($a.avisos);
var eb = {}; ca.nos.forEach(function (kb) { eb[kb.id] = kb; });
var fb = function (kb, lb) { return $a.combinacoes[kb].desloc[lb] || [0, 0, 0]; };
function gb(kb) { var lb = fb("g", kb), mb = fb("q", kb); return [0, 1, 2].map(function (nb) { return lb[nb] * (1 + Xa) + mb[nb] * (1 + Ya * Xa); }); }
function hb(kb, lb, mb, nb, ob) { var pb = mb / nb; if (!ab[kb] || pb > ab[kb].eta) ab[kb] = f({ mm: Math.round(mb * 1e5) / 100, limite_mm: Math.round(nb * 1e5) / 100, eta: pb, grupo: lb }, ob || {}); bb[lb] = Math.max(bb[lb] || 0, pb); }
var ib = {}; db.barras.forEach(function (kb) { (ib[kb.m] = ib[kb.m] || []).push(kb); });
function jb(kb) { var lb = [], mb = {}; kb.forEach(function (nb) { [nb.i, nb.j].forEach(function (ob) { if (!mb[ob]) { mb[ob] = 1; lb.push(ob); } }); }); return lb; }
$.membros.forEach(function (kb) {
if (kb.tracao || ["P", "PO", "PD", "DG", "MP", "MG", "DX", "DV", "DP", "LB"].indexOf(kb.g) >= 0) return;
var lb = ib[kb.id] || []; if (!lb.length) return; var mb = jb(lb), nb = k(kb.p0, kb.p1), ob = function (Eb) { var Fb = eb[Eb], Gb = [Fb.x + aa.origem.x, Fb.z + aa.origem.y, Fb.y]; return ((Gb[0] - kb.p0[0]) * (kb.p1[0] - kb.p0[0]) + (Gb[1] - kb.p0[1]) * (kb.p1[1] - kb.p0[1]) + (Gb[2] - kb.p0[2]) * (kb.p1[2] - kb.p0[2])) / (nb * nb); };
var pb = kb.g === "E" ? [kb.tip ? [kb.canto[0], kb.canto[1], ba.Hp] : kb.p0, kb.p1] : [kb.p0].concat(kb.nos || []).concat([kb.p1]);
if (kb.g === "BS" || kb.g === "MS") pb = (kb.nos || []).concat([kb.p1]).filter(function (Eb) { return Eb[2] >= ba.Hp - 1e-6; }); else if (kb.g === "E") { }
var qb = pb.map(function (Eb) { return ((Eb[0] - kb.p0[0]) * (kb.p1[0] - kb.p0[0]) + (Eb[1] - kb.p0[1]) * (kb.p1[1] - kb.p0[1]) + (Eb[2] - kb.p0[2]) * (kb.p1[2] - kb.p0[2])) / (nb * nb); }).sort(function (Eb, Fb) { return Eb - Fb; });
if (kb.g === "T" || kb.g === "CM" || kb.g === "FR" || kb.g === "BI" || kb.g === "MI") qb = [0].concat(qb.filter(function (Eb) { return Eb > 1e-6 && Eb < 1 - 1e-6; })).concat([1]);
var rb = mb.map(function (Eb) { return { n: Eb, t: ob(Eb) }; }).sort(function (Eb, Fb) { return Eb.t - Fb.t; }), sb;
function tb(Eb) { var Fb = null; rb.forEach(function (Gb) { if (Math.abs(Gb.t - Eb) < 1e-4) Fb = Gb; }); return Fb; }
for (sb = 0; sb + 1 < qb.length; sb++) {
var ub = tb(qb[sb]), vb = tb(qb[sb + 1]); if (!ub || !vb) continue; var wb = gb(ub.n), xb = gb(vb.n), yb = (qb[sb + 1] - qb[sb]) * nb;
rb.forEach(function (Eb) { if (Eb.t <= qb[sb] + 1e-4 || Eb.t >= qb[sb + 1] - 1e-4) return; var Fb = (Eb.t - qb[sb]) / (qb[sb + 1] - qb[sb]), Gb = gb(Eb.n), Hb = [0, 1, 2].map(function (Ib) { return Gb[Ib] - (wb[Ib] + (xb[Ib] - wb[Ib]) * Fb); }); hb("vao" + kb.g, kb.g, Math.sqrt(Hb[0] * Hb[0] + Hb[1] * Hb[1] + Hb[2] * Hb[2]), yb / _.limVao, { onde: kb.id }); });
}
if (kb.g === "E" && kb.tip) { var zb = qb[0], Ab = tb(0), Bb = tb(zb); if (Ab && Bb) { var Cb = gb(Ab.n), Db = gb(Bb.n); hb("balancoE", "E", Math.sqrt(Math.pow(Cb[0] - Db[0], 2) + Math.pow(Cb[1] - Db[1], 2) + Math.pow(Cb[2] - Db[2], 2)), zb * nb / _.limBalanco); } }
});
db.barras.forEach(function (kb) { if (kb.grupo !== "P" && kb.grupo !== "PO") return; var lb = kb.j, mb = Math.abs(kb.mem.p1[2] - kb.mem.p0[2]); ka.filter(function (nb) { return nb.tipo === "W"; }).forEach(function (nb) { var ob = fb("w" + nb.id, lb); cb = Math.max(cb, Za * g(ob[0], ob[2]) / (mb / 300)); }); });
});
bb.P = Math.max(bb.P || 0, cb); ab.topoPilarVentoFreq_H300 = { eta: cb, grupo: "P" };
Ga.flechasMm = ab; Ga.flechas = bb; Ga.phi = Xa; Ga.QCOB = ha; Ga.G2 = ia; Ga.vento = { v0: ja.v0, q: ja.q, vk: ja.vk, cpiMax: Math.max.apply(null, ja.casos.map(function (db) { return db.cpi; })) }; Ga.casosVento = ja.casos.map(function (db) { return db.id; });
Ga.secoes = j(R); Ga.modelo = ca; Ga.slipT = va; Object.defineProperty(Ga, "modeloB", { value: wa, enumerable: false }); Ga.geometria = { info: { nH: ba.nH, dz: ba.dz, lp: ba.lp, xs: ba.xs }, tipologia: "T3" };
Ga.excepcionais = pa.filter(function (db) { return /^EXC_/.test(db.id); }).map(function (db) { return db.id; });
Object.defineProperty(Ga, "_casos", { value: ka, enumerable: false }); Object.defineProperty(Ga, "_analise", { value: ra, enumerable: false }); Object.defineProperty(Ga, "_elu", { value: pa, enumerable: false });
Ga.cargasTotais = ma; Ga.tipologia = "T3"; Ga.ventoGeometria = ja.geometria; Ga.avisosAnalise = ra.avisos;
Ga.avisos.push("T3: não modelados (declarado): torção por excentricidade do vento (6.6), vento oblíquo, caibros/ripas secundários, rincão (planta em L); travamento inferior das terças adotado " + (Ta ? Ta + " m" : "= vão (a favor)") + "; espigão com L0 fora do plano = comprimento total do canto à cumeeira (sem crédito das terças).");
Ga.avisos.push("T3: espigão, ligação espigão × cumeeira e tesoura de extremidade dimensionados pela ENVOLVENTE de 2 modelos — (a) terça com rigidez axial cheia (espigão como arco com tirante) e (b) estribo da terça no espigão com deslizamento dos pinos (" + va.n + " pinos Ø" + Math.round(va.d * 1000) + " por ponta, Ku = " + Math.round(va.Ku) + " kN/m por pino, NBR 7190-1:2022, 7.1.12): η do espigão (a) " + (Ga.porModelo.a.E ? Ga.porModelo.a.E.eta.toFixed(3) : "-") + " × (b) " + (Ga.porModelo.b.E ? Ga.porModelo.b.E.eta.toFixed(3) : "-") + ".");
Ga.avisos.push("T3: momento de projeto do espigão = MAIOR entre a envolvente dos modelos (a)/(b) e a viga bi-apoiada canto–ápice com as forças VERTICAIS reais das terças (Mz da viga " + (Ga.espigaoViga ? Ga.espigaoViga.M.toFixed(2) : "-") + " kN·m na combinação " + (Ga.espigaoViga ? Ga.espigaoViga.comb : "-") + "; do modelo " + (Ga.espigaoViga ? Ga.espigaoViga.Mmodelo.toFixed(2) : "-") + " kN·m). EXIGÊNCIA DE PROJETO: terça BIAPOIADA entre as tesouras/meias-tesouras (rotação liberada em cada tesoura no modelo); a emenda passante transmite só a força AXIAL (tirante do arco do espigão); não é emenda rígida. A telha apoia nas terças; caibros sobre o espigão não estão no modelo.");
Ga.avisos.push("T3: vento — ADICIONADOS à envolvente (sem substituir) os casos de vento paralelo à cumeeira com cpe = +0,2 na água de cabeceira a barlavento (" + ka.filter(function (db) { return db.extra; }).map(function (db) { return db.id; }).join(", ") + "); premissa a confirmar pelo RT.");
return Ga;
}
function L(Q, R) {
var S = {}; Object.keys(Q.grupos).forEach(function (T) { S[T] = Math.max(Q.grupos[T].eta, (Q.flechas && Q.flechas[T]) || 0); });
Object.keys(Q.flechas || {}).forEach(function (T) { if (S[T] == null) S[T] = Q.flechas[T]; });
Object.keys(Q.apoioEta || {}).forEach(function (T) { S[T] = Math.max(S[T] || 0, Q.apoioEta[T]); });
if (Q.torcaoFR && R.FR && Q.detalheSela === "torcao") S.FR = Math.max(S.FR || 0, Q.torcaoFR.eta);
if (Q.contrav && Q.contrav.slip) ["DX", "DP"].forEach(function (T) { if (R[T] && Q.contrav.slip[T] && Q.contrav.slip[T].cabe === false) S[T] = Math.max(S[T] || 0, 1.01); });
if (Q.contrav) { if (R.DP) S.DP = Math.max(S.DP || 0, Q.contrav.razao); if (R.DX) S.DX = Math.max(S.DX || 0, Q.contrav.razao); }
return S;
}
function M(Q, R, S, T) {
var U = Q.limites[S] || { hMax: 0.5, bMax: 0.25 }, V = R[S], W = Q.passo.altura, X = Q.passo.largura;
if (S === "P" || S === "PO") { if (V.b + X <= U.bMax + 1e-9) { V.b = h(V.b + X); V.h = V.b; return true; } return false; }
if ((S === "DX" || S === "DP") && T && T.contrav && T.contrav.slip && T.contrav.slip[S] && T.contrav.razao > 1 + 1e-9 && T.contrav.slip[S].cabe !== false && (V.nMin || 0) < 16) { V.nMin = Math.max(V.nMin || 0, T.contrav.slip[S].n) + 2; return true; }
var Y = T && T.esbeltez && T.esbeltez[S];
if (!(Y && Y.eixo === "b") && V.h + W <= U.hMax + 1e-9) { V.h = h(V.h + W); return true; }
if (V.b + X <= U.bMax + 1e-9) { V.b = h(V.b + X); return true; }
return false;
}
function N(Q, R, S) {
S = S || {}; var T = j(R), U = [], V, W, X, Y, Z, _;
if (!T.LB) T.LB = { b: 0.10, h: 0.10 }; if (!T.DX) T.DX = { b: 0.08, h: 0.12 }; if (!Q.params.vedacaoRigida && !T.DP) T.DP = { b: 0.12, h: 0.12 };
for (V = 0; V < (S.maxIter || 30); V++) {
try { W = K(Q, T); } catch (aa) {
if (!/instável|mecanismo/.test(String(aa.message)) || V >= 12) throw aa;
var $ = false; Object.keys(T).forEach(function (ba) { if (M(Q._pad3 || u(Q), T, ba)) $ = true; }); if (!$) throw aa; U.push({ it: V, sec: j(T), instavel: String(aa.message).slice(0, 120) }); continue;
}
_ = Q._pad3; X = L(W, T); U.push({ it: V, sec: j(T), pior: X }); if (S.aoIterar) S.aoIterar(V, T, X);
Y = Object.keys(X).filter(function (aa) { return X[aa] > 1 && T[aa]; });
if (!Y.length) return { secoes: T, resultado: W, historico: U, semSolucao: false, pior: X };
Z = false; Y.sort(function (aa, ba) { return X[ba] - X[aa]; }).forEach(function (aa) { if (M(_, T, aa, W)) Z = true; });
if (!Z) return { secoes: T, resultado: W, historico: U, semSolucao: true, pior: X };
}
return { secoes: T, resultado: W, historico: U, semSolucao: true, pior: X, motivo: "limite de iterações" };
}
function O(Q, R, S) {
var T = e(), U = T.ML, V = T.MM, W = V.classe2022(Q._pad3.classe), X = {}, Y = { porGrupo: {} }, Z = null, _ = Math.abs(Q._pad3.params.peDireito);
Object.keys(R.reacoes).forEach(function (aa) { var ba = R.reacoes[aa], ca = X[ba.grupo] || (X[ba.grupo] = { Nmax: -1e9, Nmin: 1e9, Hmax: 0, Mmax: 0, grupo: ba.grupo }); ca.Nmax = Math.max(ca.Nmax, ba.Nmax); ca.Nmin = Math.min(ca.Nmin, ba.Nmin); ca.Hmax = Math.max(ca.Hmax, ba.Hmax); ca.Mmax = Math.max(ca.Mmax, ba.Mmax); });
Object.keys(X).forEach(function (aa) {
var ba = X[aa], ca = S[aa], da = { secoes: { T: { b: 0.1, h: 0.2 }, V: { b: 0.2 }, VG: { b: 0.1, h: 0.2 }, P: { forma: "quadrado", b: ca.b, h: ca.h } }, reacoes: { B0: { Nmax: ba.Nmax, Nmin: ba.Nmin, Hmax: ba.Hmax, Mmax: ba.Mmax } },
lig: { tercaV: { Tmax: 0.1, Cmax: 0.1, Hmax: 0.1 }, pilarTopo: { Tmax: 0.1, Cmax: 0, Hmax: 0.1 }, escora: { Nmax: 0.1 }, bloqueador: { Nmax: 0.1 }, verga: { Vmax: 0.1, Vy: 0.1, Vz: 0.1, Nmax: 0.1 }, pendural: 0.1 }, fitaNmax: 0.1, hV: 0.3, cfg: { kmod: R.kmodRef, rhok: W.rhok, k90Tipo: "conifera" } };
da.KthetaMin = (Math.PI / 3) * Math.tan(Math.PI / 3) * (W.Ec0m * 1e3 * ca.b * Math.pow(ca.h, 3) / 12) / _;
var ea = U.pacoteT1(da); Y.porGrupo[aa] = { LG: ea, Ktheta: ea.rigidezBase ? ea.rigidezBase.Ktheta : null, pilar: ba }; if (!Z || ba.Mmax > X[Z].Mmax) Z = aa;
});
var $ = Y.porGrupo[Z].LG;
Object.keys(Y.porGrupo).forEach(function (aa) { if (aa === Z) return; var ba = Y.porGrupo[aa].LG; (ba.verificacoes || []).forEach(function (ca) { if (/^base/.test(ca.nome)) $.verificacoes.push({ nome: ca.nome + "[" + aa + "]", eta: ca.eta, ok: ca.ok }); }); if (ba.ok === false) $.ok = false; });
return { LG: $, Ktheta: Y.porGrupo[Z].Ktheta, pilar: X[Z], grupoGov: Z, porGrupo: Y.porGrupo };
}
var P = { excent: A, slipTerca: z, slipDiag: y, slipFator: x, pressaoParede: w, vigaEspigao: C, torcaoFR: B, T3_LIM: m, padrao: u, montar: D, casos: E, rodar: K, dimensionar: N, pior: L, crescer: M, base: O, vento: v, familias: G, kMedido: I, maxGap: J, perfilFn: q, modulos: o, ret: p, durClasse: r, modeloSemFalha: s, diagNo: F };
if (typeof module !== "undefined" && module.exports) module.exports = P;
else a.MadT3Calc = P;
})(typeof window !== "undefined" ? window : this);
