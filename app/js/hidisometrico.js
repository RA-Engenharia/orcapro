/*RA:f395131750590175f0e6deb7c5d92e3c:830bbb443c93bfab96d0fb60caeb371c*/
(function (a) {
"use strict";
var b = {
eps: 1e-9,
cos: Math.sqrt(3) / 2, sen: 1 / 2,
fatores: [200, 160, 130, 100, 80, 60, 50, 40, 30, 25, 20, 15, 12, 10],
fatorPadrao: 30,
fatoresGeral: [200, 160, 130, 100, 80, 60, 50, 40, 30, 25, 20, 18, 16, 14, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3],
geral: { folga: 0.12, tol: 0.05, rNo: 0.55, rPonto: 0.8, rColuna: 5.2, hColuna: 2.4, tocoMin_m: 0.3, curtoMin_m: 0.8, compNome_m: 0.8, setaMin_m: 1.2, passos: 36, comodosRotulados: 2 },
ancoras: [0.5, 0.35, 0.65, 0.2, 0.8],
contAmb_m: 1,
ancorasCurtas: [0.5, 0.3, 0.7], meio: 0.5, arrPos: 0.4,
h: 2.5, hPeq: 2.1,
larg: 0.72,
entreLinhas: 1.3,
caixaAlt: 0.94,
base: 0.76,
folga: 0.5, tolSobre: 0.15,
d0: 0.9, dPasso: 1.6, aneis: 30,
pAnel: 6, pCruz: 14, pDist: 0.1, pCruzSujo: 40, d0Cota: 0.8,
mascara: 0.4,
pChamadaTexto: 4,
coladoPonto: 3,
chamadaMin: 4,
margem: 8,
cotaOff: 4.2, cotaExt: 1.2, cotaTique: 1.1, cotaMin: 0.15, cotaJunta: 2.5, cotaPasso: 3.5, cotaParalela: 0.1,
arrComp: 2.6, arrLarg: 0.9,
arrMinM: 0.5, arrEspaco: 25,
rJoelho: 0.7, rTe: 1.0, rPonto: 1.1, rBalaoMin: 3.2,
regC: 2.4, regL: 1.5,
caixaL: 3.2,
colunaRealMin_m: 1.5,
colunaMin_m: 1.0,
quebraMin_m: 1.2, quebraDesenho_m: 0.6, quebraTam: 1.6,
tolNo_m: 0.05,
tolPiso_m: 0.05,
penas: { AF: 0.35, AQ: 0.35, ES: 0.5, VE: 0.25, AP: 0.35, IN: 0.35, IND: 0.35, cota: 0.13, simbolo: 0.25, chamada: 0.13 }
};
var c = { agua_fria: "AF", agua_quente: "AQ", esgoto: "ES", ventilacao: "VE", pluvial: "AP", incendio: "IN", industrial: "IND", gas: "GAS" };
var d = { agua_fria: "ÁGUA FRIA", agua_quente: "ÁGUA QUENTE", esgoto: "ESGOTO", ventilacao: "VENTILAÇÃO", pluvial: "ÁGUAS PLUVIAIS", incendio: "INCÊNDIO", industrial: "FLUIDO INDUSTRIAL", gas: "GÁS (GLP)" };
var e = { registro_gaveta: "RG", registro_esfera: "RE", registro_pressao: "RP", valvula_retencao: "VR" };
function f(X, Y) {
if (a[X]) return a[X];
if (typeof require === "function") { try { return require(Y); } catch (Z) { } }
return null;
}
function g(X) { return Array.isArray(X) ? X : []; }
function h(X, Y) { var Z = Number(X); return X != null && X !== "" && isFinite(Z) ? Z : Y; }
function i(X) { return Math.round(X * 100) / 100; }
function j(X, Y) {
if (X == null || !isFinite(X)) return "-";
var Z = (Math.round(X * Math.pow(10, Y)) / Math.pow(10, Y)).toFixed(Y);
return Z.replace(".", ",");
}
function k(X, Y) { var Z = j(Math.abs(X), Y); return (X > 0 ? "+" : (X < 0 ? "-" : "")) + Z; }
var l = null;
function m(X, Y) {
if (l === null) { var Z = f("AcoPranchas", "./acopranchas.js"); l = (Z && Z.largTexto) ? Z.largTexto : false; }
X = String(X == null ? "" : X);
return l ? l(X, Y) : X.length * Y * b.larg;
}
function n(X, Y, Z, _) {
var $ = _ == null ? b.arrEspaco : _;
for (var aa = 0; aa < X.length; aa++) if (X[aa].tipo === "seta" && Math.sqrt((X[aa].x - Y) * (X[aa].x - Y) + (X[aa].y - Z) * (X[aa].y - Z)) < $) return false;
return true;
}
function o(X, Y, Z, _) {
if (X && X.p1 && X.p2) { var $ = X.p2.x - X.p1.x, aa = X.p2.y - X.p1.y, ba = X.p2.z - X.p1.z; if (Math.sqrt($ * $ + aa * aa + ba * ba) < b.arrMinM) return false; }
return n(Y, Z, _);
}
function p(X, Y) { return [(X.x - X.z) * b.cos * Y, ((X.x + X.z) * b.sen - X.y) * Y]; }
function q(X, Y) { var Z = X.x - Y.x, _ = X.y - Y.y, $ = X.z - Y.z; return Math.sqrt(Z * Z + _ * _ + $ * $); }
function r(X, Y, Z, _) { return [X - Z / 2, Y, X + Z / 2, Y + _ * b.caixaAlt]; }
function s(X, Y, Z) { Z = Z || 0; return X[0] < Y[2] + Z && X[2] > Y[0] - Z && X[1] < Y[3] + Z && X[3] > Y[1] - Z; }
function t(X, Y) {
var Z = X[2] - X[0], _ = X[3] - X[1], $ = 0, aa = 1, ba = [-Z, Z, -_, _], ca = [X[0] - Y[0], Y[2] - X[0], X[1] - Y[1], Y[3] - X[1]];
for (var da = 0; da < 4; da++) {
if (ba[da] === 0) { if (ca[da] < 0) return null; continue; }
var ea = ca[da] / ba[da]; if (ba[da] < 0) { if (ea > aa) return null; if (ea > $) $ = ea; } else { if (ea < $) return null; if (ea < aa) aa = ea; }
}
return aa > $ ? [$, aa] : null;
}
function u(X, Y) { return X[0] >= Y[0] && X[0] <= Y[2] && X[1] >= Y[1] && X[1] <= Y[3]; }
function v(X, Y) {
if (Math.max(X[0], X[2]) < Y[0] || Math.min(X[0], X[2]) > Y[2] || Math.max(X[1], X[3]) < Y[1] || Math.min(X[1], X[3]) > Y[3]) return false;
var Z = X[2] - X[0], _ = X[3] - X[1], $ = 0, aa = 1, ba = [-Z, Z, -_, _], ca = [X[0] - Y[0], Y[2] - X[0], X[1] - Y[1], Y[3] - X[1]];
for (var da = 0; da < 4; da++) {
if (Math.abs(ba[da]) < 1e-12) { if (ca[da] < 0) return false; continue; }
var ea = ca[da] / ba[da];
if (ba[da] < 0) { if (ea > aa) return false; if (ea > $) $ = ea; } else { if (ea < $) return false; if (ea < aa) aa = ea; }
}
return true;
}
function w(X) { this.p = []; for (var Y = 0; Y < X; Y++) this.p.push(Y); }
w.prototype.f = function (X) { while (this.p[X] !== X) { this.p[X] = this.p[this.p[X]]; X = this.p[X]; } return X; };
w.prototype.u = function (X, Y) { X = this.f(X); Y = this.f(Y); if (X !== Y) this.p[Y] = X; };
function x(X) {
var Y = { agua_fria: {}, agua_quente: {}, pluvial: {}, incendio: {}, industrial: {}, gas: {}, esgoto: {}, ventilacao: {}, tq: {}, tqNome: {} };
var Z = (X && X.sistemas) || {};
g(Z.agua_fria && Z.agua_fria.trechos).forEach(function (_) {
var $ = Y.agua_fria[_.id];
if (!$) Y.agua_fria[_.id] = { dn: _.dn, dnModelo: _.dnModelo, vazao_ls: _.vazao_ls, status: _.status, pressaoMontante_kpa: _.pressaoMontante_kpa, pressaoJusante_kpa: _.pressaoJusante_kpa, pDe: _.pDe };
else { if (_.dn > $.dn) $.dn = _.dn; if (_.vazao_ls > $.vazao_ls) $.vazao_ls = _.vazao_ls; }
});
Y.pontoAF = {};
g(Z.agua_fria && Z.agua_fria.pontos).forEach(function (_) {
if (_.famInst == null || _.pressaoDinamica_kpa == null) return;
var $ = null;
g(Z.agua_fria.trechos).forEach(function (aa) { if ($ == null && aa.para === _.no && aa.pressaoMontante_kpa != null) $ = aa.pressaoMontante_kpa; });
Y.pontoAF[_.famInst] = { pj_kpa: _.pressaoDinamica_kpa, pm_kpa: $ };
});
g(Z.esgoto && Z.esgoto.trechos).forEach(function (_) {
var $ = Y.esgoto[_.id];
if (!$) Y.esgoto[_.id] = { dn: _.dn, dnModelo: _.dnModelo, classe: _.classe, declividade_pct: _.declividade_pct, declividadeMin_pct: _.declividadeMin_pct, status: _.status, uhc: _.uhc };
else { if (_.dn > $.dn) $.dn = _.dn; if ($.declividade_pct == null && _.declividade_pct != null) $.declividade_pct = _.declividade_pct; if (_.uhc != null && ($.uhc == null || _.uhc > $.uhc)) $.uhc = _.uhc; }
});
g(Z.agua_quente && Z.agua_quente.trechos).forEach(function (_) {
var $ = Y.agua_quente[_.id];
if (!$) Y.agua_quente[_.id] = { dn: _.dn, dnModelo: _.dnModelo, vazao_ls: _.vazao_ls, status: _.status, pressaoMontante_kpa: _.pressaoMontante_kpa, pressaoJusante_kpa: _.pressaoJusante_kpa, pDe: _.pDe };
else if (_.dn > $.dn) $.dn = _.dn;
});
g(Z.pluvial && Z.pluvial.trechos).forEach(function (_) {
var $ = Y.pluvial[_.id];
if (!$) Y.pluvial[_.id] = { dn: _.dn, dnModelo: _.dnModelo, classe: _.classe, declividade_pct: _.declividade_pct, declividadeMin_pct: _.declividadeMin_pct, status: _.status };
else if (_.dn > $.dn) $.dn = _.dn;
});
g(Z.industrial && Z.industrial.trechos).forEach(function (_) { Y.industrial[_.id] = { dn: _.dn, dnModelo: _.dnModelo, serie: _.serie, status: _.status }; });
g(Z.gas && Z.gas.trechos).forEach(function (_) { Y.gas[_.id] = { dn: _.dn, dnModelo: _.dnModelo, serie: _.serie, status: _.status }; });
g(Z.incendio && Z.incendio.hidrantes && Z.incendio.hidrantes.trechos).forEach(function (_) { Y.incendio[_.id] = { dn: _.dn, dnModelo: _.dnModelo, vazao_lpm: _.vazao_lpm, status: _.status }; });
g(Z.esgoto && Z.esgoto.ventilacao).forEach(function (_) { Y.ventilacao[_.id] = { dn: _.dn, dnModelo: _.dnModelo, tipo: _.tipo, status: _.status }; });
g(Z.esgoto && Z.esgoto.tubosQueda).forEach(function (_, $) {
var aa = "TQ-" + ($ + 1);
g(_.trechos).forEach(function (ba) { Y.tq[ba] = aa; });
});
return Y;
}
function y(X, Y) {
var Z = null;
g(Y).forEach(function (_) { if (_.cota <= X + b.tolPiso_m && (Z == null || _.cota > Z.cota)) Z = _; });
if (!Z) g(Y).forEach(function (_) { if (Z == null || _.cota < Z.cota) Z = _; });
return Z ? X - Z.cota : X;
}
function z(X, Y) {
var Z = f("HidPrumadas", "./hidprumadas.js");
return Z.colunasAF(X, Y, b);
}
function A(X, Y, Z) {
Z = Z || {};
var _ = [], $ = f("BimInst", "./biminst.js");
if (!$ || !Y || !Y.estado) return { ok: false, desenhos: [], avisos: ["Isométrico: faltou o modelo (estado + avaliarFam) ou o motor de instalações (js/biminst.js)."] };
var aa = $.rede(Y.estado, Y.avaliarFam);
var ba = x(X);
var ca = g(Z.sistemas).length ? Z.sistemas : ["agua_fria", "esgoto"];
var da = g(Z.pavimentos).filter(function (ja) { return ja && isFinite(+ja.cota); }).map(function (ja) { return { nome: String(ja.nome || ""), cota: +ja.cota }; });
if (!da.length) { da = [{ nome: "piso", cota: 0 }]; _.push("Pavimentos não informados: a altura dos pontos é medida a partir da cota 0 do modelo."); }
var ea = g(aa.trechos);
var fa = z(ea.filter(function (ja) { return ja.sistema === "agua_fria"; }), h(Z.colunaMinima_m, b.colunaMin_m));
try { var ga = f("HidPrumadas", "./hidprumadas.js"); if (ga && ga.aplicarNomes) ga.aplicarNomes(Y.estado, fa, ba); } catch (ja) { }
if (g(Z.geral).length) { var ha = D(aa, ba, fa, da, Z, _); return { ok: ha.length > 0, desenhos: ha, avisos: _ }; }
var ia = [];
ca.forEach(function (ja) {
var ka = ea.filter(function (la) { return la.sistema === ja || (ja === "esgoto" && la.sistema === "ventilacao"); });
if (!ka.length) { _.push("Isométrico: não há trechos de " + (d[ja] || ja).toLowerCase() + " no modelo."); return; }
K(ka, aa, Z).forEach(function (la, ma) {
var na = Q(ja, la, ma, aa, ba, fa, da, Z, _);
if (na) ia.push(na);
});
});
return { ok: ia.length > 0, desenhos: ia, avisos: _ };
}
var B = { fatorPeca: 14, perdaPlanta: 0.75 };
function C(X, Y) {
var Z = 0, _ = 1, $ = X.x2 - X.x1, aa = X.y2 - X.y1, ba = false;
[[-$, X.x1 - Y[0]], [$, Y[2] - X.x1], [-aa, X.y1 - Y[1]], [aa, Y[3] - X.y1]].forEach(function (ea) { if (!ea[0]) { if (ea[1] < 0) ba = true; return; } var fa = ea[1] / ea[0]; if (ea[0] < 0) Z = Math.max(Z, fa); else _ = Math.min(_, fa); });
if (ba || _ - Z < 1e-6) return null; var ca = {}, da; for (da in X) ca[da] = X[da];
ca.x1 = X.x1 + $ * Z; ca.y1 = X.y1 + aa * Z; ca.x2 = X.x1 + $ * _; ca.y2 = X.y1 + aa * _; return ca;
}
function D(X, Y, Z, _, $, aa) {
var ba = [];
g($.geral).forEach(function (ca) {
var da = g(X.trechos).filter(function (sa) { return ca.sistemas.indexOf(sa.sistema) >= 0 && sa.p1 && sa.p2; });
if (!da.length) return;
var ea = $.area && $.area.w > 0 && $.area.h > 0 ? $.area : null, fa = $.mmPorM > 0 ? [$.mmPorM] : (ea ? b.fatoresGeral : [b.fatorPadrao]), ga = null, ha;
function ia(sa) { ga = null; for (ha = 0; ha < fa.length; ha++) {
if (ea && ha < fa.length - 1) {
var ta = U(da).map(function (wa) { return p(wa, fa[ha]); }), ua = ta.map(function (wa) { return wa[0]; }), va = ta.map(function (wa) { return wa[1]; });
if (Math.max.apply(null, ua) - Math.min.apply(null, ua) + 2 * b.margem > ea.w || Math.max.apply(null, va) - Math.min.apply(null, va) + 2 * b.margem > ea.h) continue;
}
ga = J(ca, da, X, Y, Z, _, sa, fa[ha]);
ga.coube = !ea || (ga.w <= ea.w && ga.h <= ea.h);
if (ga.coube) break;
} return ga; }
ga = ia($);
if (ea && g($.planta).length) {
var ja = ga, ka = {}, la, ma, na; for (la in $) ka[la] = $[la]; ka.planta = []; ma = ia(ka);
na = ma && ma.coube ? Math.max(B.fatorPeca, ma.mmPorM * B.perdaPlanta) : 0; ga = ja;
if (na && ma.mmPorM >= na && !(ja.coube && ja.mmPorM >= na)) {
var oa = fa.filter(function (sa) { return sa >= na && sa <= ma.mmPorM; }), pa = {}, qa, ra; for (la in $) pa[la] = $[la]; pa.plantaEm = ea;
for (qa = oa.length - 1; qa >= 0; qa--) { ra = J(ca, da, X, Y, Z, _, pa, oa[qa]); ra.coube = ra.w <= ea.w && ra.h <= ea.h; if (ra.coube) { ga = ra; break; } }
}
}
if (ga && !ga.coube) ga.avisos.push("O isométrico geral de " + ca.nome.toLowerCase() + " não coube na área da folha nem no menor fator (" + ga.mmPorM + " mm/m).");
if (ga) ba.push(ga);
});
void aa;
return ba;
}
function E(X, Y) { var Z = Y[X.sistema] ? Y[X.sistema][X.id] : null; return Z && Z.dn != null ? Z.dn : X.dn; }
function F(X) { return !!X && X.declividade_pct != null && X.declividadeMin_pct != null && X.declividadeMin_pct > X.declividade_pct && j(X.declividadeMin_pct, 1) !== j(X.declividade_pct, 1); }
function G(X, Y) {
var Z = Y[X.sistema] ? Y[X.sistema][X.id] : null; if (X.sistema !== "esgoto" || X.vertical || !Z || Z.declividade_pct == null) return "";
if (F(Z)) return "i ≥ " + j(Z.declividadeMin_pct, 1) + "% (modelo " + j(Z.declividade_pct, 1) + "%: corrigir)";
return "i=" + j(Z.declividade_pct, 1) + "%";
}
var H = { alimentacao: "ALIMENTAÇÃO", extravasor: "EXTRAVASOR", limpeza: "LIMPEZA", respiro: "RESPIRO", ventilacao: "RESPIRO", barrilete: "BARRILETE" };
function I(X, Y) {
var Z = new w(X.length), _ = X.map(Y), $, aa, ba = {}, ca = [];
function da(ea, fa) { return q(ea.p1, fa.p1) <= b.tolNo_m || q(ea.p1, fa.p2) <= b.tolNo_m || q(ea.p2, fa.p1) <= b.tolNo_m || q(ea.p2, fa.p2) <= b.tolNo_m; }
for ($ = 0; $ < X.length; $++) for (aa = $ + 1; aa < X.length; aa++) if (_[$] === _[aa] && Z.f($) !== Z.f(aa) && da(X[$], X[aa])) Z.u($, aa);
X.forEach(function (ea, fa) { var ga = Z.f(fa); if (!ba[ga]) { ba[ga] = { trechos: [], L: 0, maior: null, Lm: -1 }; ca.push(ga); } var ha = q(ea.p1, ea.p2), ia = ba[ga]; ia.trechos.push(ea); ia.L += ha; if (ha > ia.Lm) { ia.Lm = ha; ia.maior = ea; } });
return ca.map(function (ea) { return ba[ea]; });
}
function J(X, Y, Z, _, $, aa, ba, ca) {
var da = b.geral, ea = [], fa = [], ga = [], ha = [], ia = [], ja = [], ka = {}, la = {}, ma = {}, na = {}, oa = f("HidPrumadas", "./hidprumadas.js"), pa = [];
var qa = g(ba.cobertos).filter(function (Na) { return !g(Na.sistemas).length || X.sistemas.some(function (Oa) { return Na.sistemas.indexOf(Oa) >= 0 || (Oa === "ventilacao" && Na.sistemas.indexOf("esgoto") >= 0); }); });
function ra(Na) { return oa && oa.parteDaCaixa ? oa.parteDaCaixa(Na) : ""; }
function sa(Na, Oa, Pa) {
var Qa = null; qa.forEach(function (Ra) { if (!Qa && Na >= Ra.x0 - da.folga && Na <= Ra.x1 + da.folga && Pa >= Ra.z0 - da.folga && Pa <= Ra.z1 + da.folga && Oa >= Ra.base - da.tol && Oa < Ra.topo) Qa = Ra; }); return Qa;
}
Y.forEach(function (Na) {
ka[Na.id] = 1; la[Na.id] = Na;
var Oa = /^rede-pred-/.test(String(Na.id)) && q(Na.p1, Na.p2) > 2.5 ? null : sa((Na.p1.x + Na.p2.x) / 2, (Na.p1.y + Na.p2.y) / 2, (Na.p1.z + Na.p2.z) / 2);
if (Oa) { ma[Na.id] = Oa; na[Oa.id] = Oa; }
});
g(ba.planta).forEach(function (Na, Oa) {
g(Na.linhas).forEach(function (Pa) { var Qa = p({ x: Pa[0][0], y: Na.piso, z: Pa[0][1] }, ca), Ra = p({ x: Pa[1][0], y: Na.piso, z: Pa[1][1] }, ca); ea.push({ x1: Qa[0], y1: Qa[1], x2: Ra[0], y2: Ra[1], camada: "HID-CONTEXTO", tipo: "planta", trecho: "planta-" + Oa, pena: b.penas.cota }); });
});
var ta = []; g(ba.planta).forEach(function (Na) { g(Na.ambientes).forEach(function (Oa) { ta.push({ nome: String(Oa.nome || "").toUpperCase(), p: p({ x: Oa.x, y: Na.piso, z: Oa.z }, ca) }); }); });
Object.keys(na).forEach(function (Na) {
var Oa = na[Na], Pa = g(Oa.pts).length >= 3 ? Oa.pts : [[Oa.x0, Oa.z0], [Oa.x1, Oa.z0], [Oa.x1, Oa.z1], [Oa.x0, Oa.z1]], Qa = Pa.map(function (Va) { return p({ x: Va[0], y: Oa.piso, z: Va[1] }, ca); }), Ra = 0, Sa = 0;
Qa.forEach(function (Va, Wa) { var Xa = Qa[(Wa + 1) % Qa.length]; ea.push({ x1: Va[0], y1: Va[1], x2: Xa[0], y2: Xa[1], camada: "HID-CONTEXTO", tipo: "contorno", trecho: "piso-" + Na, pena: b.penas.cota }); Ra += Va[0] / Qa.length; Sa += Va[1] / Qa.length; });
var Ta = String(Oa.nome || "").toUpperCase(), Ua = "VER FOLHA ~0";
ha.push({ s: Ta, linhas: [Ta, Ua], folhaDe: Na, h: b.hPeq, tipo: "chamadaFolha", camada: "HID-TEXTO", trecho: "piso-" + Na, anchors: [[Ra, Sa]].concat(Qa), prio: 2, evitaTexto: true });
});
var ua = Object.keys(na).length <= da.comodosRotulados;
if (X.sistemas.indexOf("agua_fria") >= 0) g(ba.reservatorios).forEach(function (Na) {
if (![Na.x, Na.y, Na.z].every(function (Xa) { return isFinite(Xa) && Xa != null; })) return;
var Oa = h(Na.diametro, 0) / 2, Pa = h(Na.altura, 0), Qa = [Na.nome, Na.volume > 0 ? j(Na.volume, 0) + " L" : ""].filter(Boolean).join("  "), Ra = p({ x: Na.x, y: Na.y + Pa, z: Na.z }, ca), Sa;
function Ta(Xa, Ya) { return p({ x: Na.x + Oa * Math.cos(Xa), y: Ya, z: Na.z + Oa * Math.sin(Xa) }, ca); }
function Ua(Xa, Ya) { ea.push({ x1: Xa[0], y1: Xa[1], x2: Ya[0], y2: Ya[1], camada: "HID-SIMBOLO", tipo: "reservatorio", trecho: "cx-" + Na.id, pena: b.penas.simbolo }); ia.push([Xa[0], Xa[1], Ya[0], Ya[1]]); }
if (Oa > 0 && Pa > 0) {
var Va = -Math.PI / 4, Wa = 2 * Math.PI / da.passos;
for (Sa = 0; Sa < da.passos; Sa++) { Ua(Ta(Va + Sa * Wa, Na.y + Pa), Ta(Va + (Sa + 1) * Wa, Na.y + Pa)); if (Sa < da.passos / 2) Ua(Ta(Va + Sa * Wa, Na.y), Ta(Va + (Sa + 1) * Wa, Na.y)); }
[Va, Va + Math.PI].forEach(function (Xa) { Ua(Ta(Xa, Na.y), Ta(Xa, Na.y + Pa)); });
}
ha.push({ s: Qa, h: b.h, tipo: "coluna", camada: "HID-TEXTO", trecho: "cx-" + Na.id, anchors: [Ra, Ta(0, Na.y + Pa), Ta(Math.PI, Na.y + Pa)], prio: 1, d0: Oa > 0 ? Oa * ca * b.sen + 1 : b.d0 });
ha.push({ s: "FUNDO NA COTA " + k(Na.y, 2) + " m", h: b.hPeq, tipo: "nivel", camada: "HID-TEXTO", trecho: "cx-" + Na.id, anchors: [Ta(Math.PI * 0.75, Na.y), Ta(-Math.PI / 4, Na.y)], prio: 1 });
});
if (X.sistemas.indexOf("agua_fria") >= 0) g(ba.medidores).forEach(function (Na) {
ha.push({ s: String(Na.nome || "HIDRÔMETRO"), h: b.hPeq, tipo: "nivel", camada: "HID-TEXTO", trecho: "hm-" + Na.id, anchors: [p(Na, ca)], prio: 1 });
});
Y.forEach(function (Na) {
var Oa = p(Na.p1, ca), Pa = p(Na.p2, ca), Qa = c[Na.sistema] || "AF";
ea.push({ x1: Oa[0], y1: Oa[1], x2: Pa[0], y2: Pa[1], camada: "HID-" + Qa + "-TUBO", tipo: "tubo", trecho: Na.id, pena: b.penas[Qa] || b.penas.AF, sistema: Na.sistema });
ia.push([Oa[0], Oa[1], Pa[0], Pa[1]]);
});
function va(Na, Oa) { return p({ x: Na.p1.x + (Na.p2.x - Na.p1.x) * Oa, y: Na.p1.y + (Na.p2.y - Na.p1.y) * Oa, z: Na.p1.z + (Na.p2.z - Na.p1.z) * Oa }, ca); }
g(Z.conexoes).forEach(function (Na) {
var Oa = g(Na.ramos).filter(function (Qa) { return ka[Qa]; }); if (Oa.length < 3) return;
var Pa = p(Na, ca); ga.push({ tipo: "no", x: Pa[0], y: Pa[1], r: da.rNo, camada: "HID-SIMBOLO", box: [Pa[0] - da.rNo, Pa[1] - da.rNo, Pa[0] + da.rNo, Pa[1] + da.rNo], id: Na.id, naLinha: true });
});
var wa = {};
g(Z.acessorios).forEach(function (Na) {
var Oa = la[Na.trecho] || la[Na.novoId]; if (!Oa || !Na.centro) return;
var Pa = R(Na, ca, ea, ga);
if (!ua && (ma[Oa.id] || sa(Na.centro.x, Na.centro.y, Na.centro.z))) return;
ha.push({ s: (e[Na.acessorio] || "RG") + " DN " + Na.dn, h: b.hPeq, tipo: "registro", camada: "HID-TEXTO", trecho: Na.id, anchors: [Pa], prio: 1 });
[Na.trecho, Na.novoId].forEach(function (Qa) { if (Qa != null) wa[Qa] = Na.dn; });
});
var xa = {}, ya = {}; g(ba.reservatorios).forEach(function (Na) { ya[String(Na.id)] = 1; });
g(Z.ligacoes).forEach(function (Na) {
var Oa = la[Na.trecho]; if (!Oa || Na.tipo === "acessorio" || xa[Na.alvo] || ya[String(Na.famInst)]) return; xa[Na.alvo] = 1;
var Pa = p(Na, ca), Qa = Na.tipo === "peca", Ra = Qa ? b.caixaL / 2 : da.rPonto, Sa = null;
ga.push({ tipo: Qa ? "caixa" : "ponto", x: Pa[0], y: Pa[1], r: Ra, camada: "HID-SIMBOLO", box: [Pa[0] - Ra, Pa[1] - Ra, Pa[0] + Ra, Pa[1] + Ra], id: Na.alvo });
var Ta = /terminal/i.test(String(Na.alvo || ""));
var Ua = !Ta && !!(ma[Oa.id] || sa(Na.x, Na.y, Na.z));
if (Ua && !ua) return;
try { Sa = Qa ? (typeof ba.nomePeca === "function" ? ba.nomePeca(Na.alvo) : null) : (typeof ba.nomeAparelho === "function" ? ba.nomeAparelho(Na.famInst) : null); } catch (Va) { Sa = null; }
if (Ta) Sa = Sa || (_.prum && _.prum[Oa.id]) || "TV";
if (Sa) ha.push({ s: Ua ? Sa : Sa + "  " + k(y(Na.y, aa), 2) + " m", h: b.hPeq, tipo: "altura", camada: "HID-TEXTO", trecho: Na.trecho, anchors: [Pa], prio: 0 });
});
Y.forEach(function (Na) {
if (Na.sistema !== "esgoto" || Na.vertical || ma[Na.id] || q(Na.p1, Na.p2) < da.setaMin_m) return;
var Oa = p(Na.p1, ca), Pa = p(Na.p2, ca), Qa = Pa[0] - Oa[0], Ra = Pa[1] - Oa[1], Sa = Math.sqrt(Qa * Qa + Ra * Ra), Ta = Oa[0] + Qa * b.arrPos, Ua = Oa[1] + Ra * b.arrPos;
if (Sa < 2 * b.arrComp || !n(ga, Ta, Ua)) return;
var Va = Qa / Sa, Wa = Ra / Sa, Xa = b.arrComp / 2, Ya = -Wa * b.arrLarg, Za = Va * b.arrLarg;
ga.push({ tipo: "seta", x: Ta, y: Ua, r: Xa, ang: Math.atan2(Ra, Qa), camada: "HID-SIMBOLO", pts: [[Ta + Va * Xa, Ua + Wa * Xa], [Ta - Va * Xa + Ya, Ua - Wa * Xa + Za], [Ta - Va * Xa - Ya, Ua - Wa * Xa - Za]], id: Na.id, box: [Ta - Xa, Ua - Xa, Ta + Xa, Ua + Xa], naLinha: true });
});
var za = {}, Aa = {};
Y.forEach(function (Na) {
var Oa = Na.sistema === "agua_fria" && $[Na.id] && $[Na.id].coluna ? $[Na.id].nome : (Na.sistema === "esgoto" && _.tq[Na.id] ? _.tq[Na.id] : (Na.vertical && _.prum && _.prum[Na.id] ? _.prum[Na.id] : null));
if (!Oa || !Na.vertical) return;
if ((Na.sistema === "ventilacao" || Na.sistema === "agua_quente") && ma[Na.id]) return;
var Pa = za[Oa] = za[Oa] || { nome: Oa, dn: 0, maior: null, Lm: 0, L: 0, sis: Na.sistema }, Qa = q(Na.p1, Na.p2); Pa.dn = Math.max(Pa.dn, h(E(Na, _), 0)); Pa.L += Qa; if (Qa > Pa.Lm) { Pa.Lm = Qa; Pa.maior = Na; } Aa[Na.id] = Oa;
});
Object.keys(za).forEach(function (Na) {
var Oa = za[Na]; if (Oa.L < b.colunaMin_m) return;
var Pa = _.faixas && _.faixas[Oa.maior.id], Qa = f("HidPrumadas", "./hidprumadas.js");
ha.push({ s: Na, sub: Pa && Qa ? "ø" + Qa.textoFaixas(Pa) : Oa.dn > 0 ? "ø" + Oa.dn : "", h: da.hColuna, tipo: "coluna", camada: "HID-TEXTO", trecho: Oa.maior.id, anchors: b.ancoras.map(function (Ra) { return va(Oa.maior, Ra); }), prio: 1, rBox: da.rColuna, d0: b.d0 + 1, chamadaMin: 0 });
});
var Ba = Y.filter(function (Na) { return !ma[Na.id]; });
function Ca(Na) { return [Na.sistema, E(Na, _), Na.vertical ? "v" : "h", G(Na, _), H[ra(Na)] || "", Na.vertical ? Aa[Na.id] || "" : ""].join("|"); }
var Da = I(ua ? Y : Ba, Ca);
function Ea(Na, Oa) { return Da.some(function (Pa) { return Pa !== Na && Pa.L >= Oa && Pa.maior.sistema === Na.maior.sistema && E(Pa.maior, _) === E(Na.maior, _) && Pa.trechos.some(function (Qa) { return Na.trechos.some(function (Ra) { return q(Qa.p1, Ra.p1) <= b.tolNo_m || q(Qa.p1, Ra.p2) <= b.tolNo_m || q(Qa.p2, Ra.p1) <= b.tolNo_m || q(Qa.p2, Ra.p2) <= b.tolNo_m; }); }); }); }
Da.forEach(function (Na) {
var Oa = Na.maior, Pa = E(Oa, _), Qa = _[Oa.sistema] ? _[Oa.sistema][Oa.id] : null, Ra = Aa[Oa.id], Sa = H[ra(Oa)];
Na.trechos.forEach(function (Ua) { var Va = _[Ua.sistema] ? _[Ua.sistema][Ua.id] : null; if (Va && Va.dnModelo != null && Va.dn != null && Va.dn !== Va.dnModelo) ja.push("Trecho " + Ua.id + ": DN calculado " + Va.dn + " difere do DN do modelo " + Va.dnModelo + " (desenhado o calculado)."); });
if (Qa == null && Pa == null) ja.push("Trecho " + Oa.id + ": sem DN no cálculo nem no modelo.");
if (Ra && za[Ra] && za[Ra].L >= b.colunaMin_m && za[Ra].dn === Pa) return;
if (Na.L < da.tocoMin_m && Ea(Na, da.tocoMin_m)) return;
if (Na.L < da.curtoMin_m && Pa != null && (Ea(Na, da.curtoMin_m) || Na.trechos.some(function (Ua) { return wa[Ua.id] === Pa; }))) return;
var Ta = (Sa && Na.L >= da.compNome_m ? Sa + "  " : "") + (Pa == null ? "DN a confirmar" : "DN " + Pa) + (G(Oa, _) ? "  " + G(Oa, _) : "");
ha.push({ s: Ta, h: b.hPeq, tipo: "dn", camada: "HID-TEXTO", trecho: Oa.id, anchors: b.ancoras.map(function (Ua) { return va(Oa, Ua); }), prio: 3, comprimento: Na.Lm });
pa.push(Oa.id);
});
L(ha, ga, ea, fa, ia, ja);
var Fa = {}; Object.keys(na).forEach(function (Na) { Fa[String(na[Na].nome || "").toUpperCase()] = 1; });
ta.forEach(function (Na) {
if (!Na.nome || Fa[Na.nome]) return; var Oa = m(Na.nome, b.hPeq) / 2, Pa = b.hPeq / 2, Qa = null;
[0, 1, -1, 2, -2, 3, -3].some(function (Ra) { return [0, 1, -1, 2, -2].some(function (Sa) {
var Ta = Na.p[0] + Sa * Oa * 0.8, Ua = Na.p[1] + Ra * Pa * 3, Va = [Ta - Oa - 0.4, Ua - Pa - 0.4, Ta + Oa + 0.4, Ua + Pa + 0.4];
if (fa.some(function (Wa) { return s(Wa.box, Va, 0); }) || ga.some(function (Wa) { return s(Wa.box, Va, 0); }) || ia.some(function (Wa) { return v(Wa, Va); })) return false;
Qa = { x: Ta, y: Ua, b: Va }; return true;
}); });
if (Qa) { Fa[Na.nome] = 1; fa.push({ x: Qa.x, y: Qa.y + Pa * 0.7, s: Na.nome, h: b.hPeq, al: "C", box: Qa.b, camada: "HID-TEXTO", tipo: "ambiente", trecho: "planta", cor: "#8a8f95" }); }
});
if (ba.plantaEm) {
var Ga = function (Na) { return Na.tipo === "planta"; }, Ha = [Infinity, Infinity, -Infinity, -Infinity], Ia = function (Na, Oa) { Ha = [Math.min(Ha[0], Na), Math.min(Ha[1], Oa), Math.max(Ha[2], Na), Math.max(Ha[3], Oa)]; };
ea.forEach(function (Na) { if (!Ga(Na)) { Ia(Na.x1, Na.y1); Ia(Na.x2, Na.y2); } }); ga.concat(fa.filter(function (Na) { return Na.tipo !== "ambiente"; })).forEach(function (Na) { if (Na.box) { Ia(Na.box[0], Na.box[1]); Ia(Na.box[2], Na.box[3]); } });
var Ja = Math.max(0, (ba.plantaEm.w - 2 * b.margem - (Ha[2] - Ha[0])) / 2 - 0.5), Ka = Math.max(0, (ba.plantaEm.h - 2 * b.margem - (Ha[3] - Ha[1])) / 2 - 0.5), La = [Ha[0] - Ja, Ha[1] - Ka, Ha[2] + Ja, Ha[3] + Ka];
ea = ea.map(function (Na) { return Ga(Na) ? C(Na, La) : Na; }).filter(function (Na) { return Na; });
fa = fa.filter(function (Na) { return Na.tipo !== "ambiente" || (Na.box[0] >= La[0] && Na.box[2] <= La[2] && Na.box[1] >= La[1] && Na.box[3] <= La[3]); });
}
var Ma = S(ea, ga, fa);
return { id: X.id, titulo: "ISOMÉTRICO GERAL - " + X.nome, sistema: X.sistemas[0], sistemas: X.sistemas.slice(), geral: true, grupo: "GERAL", escalaTexto: "SEM ESCALA", mmPorM: ca, w: Ma.w, h: Ma.h, linhas: ea, textos: fa, simbolos: ga,
caixas: fa.map(function (Na) { return { s: Na.s, p: [[Na.box[0], Na.box[1]], [Na.box[2], Na.box[1]], [Na.box[2], Na.box[3]], [Na.box[0], Na.box[3]]] }; }), avisos: ja, trechos: Y.map(function (Na) { return Na.id; }), trechosRotulados: pa,
cobertos: Object.keys(na), foraM: Ba.reduce(function (Na, Oa) { return Na + q(Oa.p1, Oa.p2); }, 0), coube: true };
}
function K(X, Y, Z) {
var _ = g(Z.ambientes);
if (_.length) {
var $ = {}, aa = [], ba = [];
var ca = {}; _.forEach(function (pa) { if (pa.pavCota != null) ca[i(h(pa.pavCota, 0))] = 1; });
var da = g(Z.pavimentos).map(function (pa) { return h(pa.cota, null); }).filter(function (pa) { return pa != null && ca[i(pa)]; }).sort(function (pa, qa) { return pa - qa; });
function pavDoTrecho(pa) { var qa = (pa.p1.y + pa.p2.y) / 2, ra = null; da.forEach(function (sa) { if (qa >= sa - 0.6) ra = sa; }); return ra; }
X.forEach(function (pa) {
var qa = (pa.p1.x + pa.p2.x) / 2, ra = (pa.p1.z + pa.p2.z) / 2, sa = null, ta = da.length ? pavDoTrecho(pa) : null;
_.forEach(function (ua) { if (!sa && qa >= ua.x0 - b.eps && qa <= ua.x1 + b.eps && ra >= ua.z0 - b.eps && ra <= ua.z1 + b.eps && (ua.pavCota == null || ta == null || Math.abs(h(ua.pavCota, 0) - ta) < 0.01)) sa = ua; });
if (!sa) { ba.push(pa); return; }
if (!$[sa.id]) { $[sa.id] = { nome: sa.nome || sa.id, trechos: [], amb: sa }; aa.push(sa.id); }
$[sa.id].trechos.push(pa);
});
var ea = ba.length > 0, fa = {};
function junto(pa, qa) { return q(pa.p1, qa.p1) <= b.tolNo_m || q(pa.p1, qa.p2) <= b.tolNo_m || q(pa.p2, qa.p1) <= b.tolNo_m || q(pa.p2, qa.p2) <= b.tolNo_m; }
function perto(pa, qa) { return [pa.p1, pa.p2].every(function (ra) { return ra.x >= qa.x0 - b.contAmb_m && ra.x <= qa.x1 + b.contAmb_m && ra.z >= qa.z0 - b.contAmb_m && ra.z <= qa.z1 + b.contAmb_m; }); }
function levar(pa) {
var qa = null;
aa.forEach(function (ra) { var sa = $[ra]; if (!qa && perto(pa, sa.amb) && sa.trechos.some(function (ta) { return junto(pa, ta); })) qa = ra; });
if (qa == null) return true;
$[qa].trechos.push(pa); fa[qa] = 1; ea = true; return false;
}
while (ea) { ea = false; ba = ba.filter(levar); }
Object.keys(fa).forEach(function (pa) { $[pa].trechos.sort(function (qa, ra) { return X.indexOf(qa) - X.indexOf(ra); }); });
var ga = aa.map(function (pa) { return $[pa]; });
var ha = ba.reduce(function (pa, qa) { return pa + q(qa.p1, qa.p2); }, 0);
if (ba.length && !Z.semFora && !(ha < h(Z.foraMin_m, 0))) ga.push({ nome: "Fora dos ambientes", trechos: ba });
return ga;
}
var ia = {}; X.forEach(function (pa, qa) { ia[pa.id] = qa; });
var ja = new w(X.length);
function ka(pa) { var qa = null; g(pa).forEach(function (ra) { if (ia[ra] == null) return; if (qa == null) qa = ia[ra]; else ja.u(qa, ia[ra]); }); }
g(Y.conexoes).forEach(function (pa) { ka(pa.ramos); });
var la = {}; g(Y.ligacoes).forEach(function (pa) { if (pa.tipo === "peca") (la[pa.alvo] = la[pa.alvo] || []).push(pa.trecho); });
Object.keys(la).forEach(function (pa) { ka(la[pa]); });
g(Y.acessorios).forEach(function (pa) { ka([pa.trecho, pa.novoId]); });
X.forEach(function (pa, qa) {
if (pa.sistema !== "ventilacao") return;
X.forEach(function (ra, sa) {
if (ra.sistema === "ventilacao") return;
[pa.p1, pa.p2].forEach(function (ta) { [ra.p1, ra.p2].forEach(function (ua) { if (q(ta, ua) <= b.tolNo_m) ja.u(qa, sa); }); });
});
});
var ma = {}, na = [];
X.forEach(function (pa, qa) { var ra = ja.f(qa); if (!ma[ra]) { ma[ra] = []; na.push(ra); } ma[ra].push(pa); });
var oa = na.map(function (pa) { return { nome: "", trechos: ma[pa] }; });
oa.sort(function (pa, qa) { return qa.trechos.length - pa.trechos.length; });
oa.forEach(function (pa, qa) { pa.nome = "Conjunto " + (qa + 1); });
return oa;
}
function L(X, Y, Z, _, $, aa, ba) {
function ca(za) { return !!ba && (za[0] < ba.x0 || za[1] < ba.y0 || za[2] > ba.x1 || za[3] > ba.y1); }
var da = [];
var ea = [];
function fa(za, Aa) { var Ba = Math.max(za[0] - Aa[0], 0, Aa[0] - za[2]), Ca = Math.max(za[1] - Aa[1], 0, Aa[1] - za[3]); return Ba * Ba + Ca * Ca < b.coladoPonto * b.coladoPonto; }
function ga(za, Aa, Ba, Ca) {
var Da = 0, Ea;
for (Ea = 0; Ea < ea.length; Ea++) if (!fa(Ba, [ea[Ea][0], ea[Ea][1]]) && v(ea[Ea], Ba)) Da++;
if (Ca > (za.chamadaMin != null ? za.chamadaMin : b.chamadaMin) || za.balao) {
var Fa = Math.max(Ba[0], Math.min(Aa[0], Ba[2])), Ga = Math.max(Ba[1], Math.min(Aa[1], Ba[3])), Ha = [Aa[0], Aa[1], Fa, Ga];
for (Ea = 0; Ea < da.length; Ea++) if (!fa(da[Ea], Aa) && v(Ha, da[Ea])) Da++;
for (Ea = 0; Ea < ia.length; Ea++) if (!u(Aa, ia[Ea]) && v(Ha, ia[Ea])) Da++;
}
return Da;
}
var ha = Y.map(function (za) { return za.box; });
var ia = Y.filter(function (za) { return za.cota && za.box; }).map(function (za) { return za.box; });
function ja(za, Aa) { return Math.abs(za[0] - Aa[0]) <= M.mesmoNo && Math.abs(za[1] - Aa[1]) <= M.mesmoNo; }
function ka(za) { var Aa = 0; for (var Ba = 0; Ba < X.length; Ba++) if (X[Ba].anchors.some(function (Ca) { return ja(Ca, za); })) Aa++; return Aa <= M.respiroAte; }
function la(za, Aa) { for (var Ba = 0; Ba < da.length; Ba++) { var Ca = da[Ba]; if (Ca.an && ja(Ca.an, Aa) && s(za, Ca, M.folgaPonto)) return true; } return false; }
var ma = [], na = [];
function oa(za, Aa, Ba, Ca) {
var Da = null;
for (var Ea = 0; Ea < b.aneis; Ea++) {
var Fa = Ca + Ea * b.dPasso;
for (var Ga = 0; Ga < za.anchors.length; Ga++) {
var Ha = za.anchors[Ga];
for (var Ia = 0; Ia < pa.length; Ia++) {
var Ja = pa[Ia], Ka = Ha[0] + Ja[0] * (Aa + Fa), La = Ha[1] + Ja[1] * (Ba + Fa), Ma = [Ka - Aa, La - Ba, Ka + Aa, La + Ba], Na = 0, Oa;
for (Oa = 0; Oa < da.length; Oa++) if (s(Ma, da[Oa], b.folga)) Na++;
for (Oa = 0; Oa < ha.length; Oa++) if (s(Ma, ha[Oa], b.folga / 2)) Na++;
if (ca(Ma)) Na += 3;
var Pa = Na * 1000 + Ea * b.pAnel + Math.sqrt((Ka - Ha[0]) * (Ka - Ha[0]) + (La - Ha[1]) * (La - Ha[1])) * b.pDist;
if (!Da || Pa < Da.custo) Da = { custo: Pa, box: Ma, cx: Ka, cy: La, an: Ha, ring: Ea, livre: false, d: Fa };
}
}
}
return Da;
}
X.sort(function (za, Aa) { return za.prio - Aa.prio || (Aa.comprimento || 0) - (za.comprimento || 0); });
var pa = [[0, -1], [0, 1], [1, 0], [-1, 0], [1, -1], [-1, -1], [1, 1], [-1, 1]];
X.forEach(function (za) {
var Aa = za.linhas ? Math.max.apply(null, za.linhas.map(function (bb) { return m(bb, za.h); })) : m(za.s, za.h), Ba = za.h * b.caixaAlt + (za.linhas ? (za.linhas.length - 1) * za.h * b.entreLinhas : 0), Ca, Da, Ea = 0;
if (za.balao) { var Fa = Math.max(b.rBalaoMin, Aa / 2 + 0.8); Ca = Fa; Da = Fa; } else if (za.rBox > 0) { Ca = za.rBox; Da = za.rBox; } else { Ca = Aa / 2 + (za.padX || 0); Da = Ba / 2 + (za.padY || 0); }
var Ga = null, Ha = za.d0 != null ? za.d0 : b.d0;
for (var Ia = 0; Ia < b.aneis && !(Ga && Ga.livre && Ia > Ga.ring + 1); Ia++) {
var Ja = Ha + Ia * b.dPasso;
for (var Ka = 0; Ka < za.anchors.length; Ka++) {
var La = za.anchors[Ka], Ma = ka(La);
for (var Na = 0; Na < pa.length; Na++) {
var Oa = pa[Na], Pa = La[0] + Oa[0] * (Ca + Ja), Qa = La[1] + Oa[1] * (Da + Ja), Ra = [Pa - Ca, Qa - Da, Pa + Ca, Qa + Da];
var Sa = ca(Ra), Ta;
for (Ta = 0; Ta < da.length && !Sa; Ta++) if (s(Ra, da[Ta], b.folga)) Sa = true;
for (Ta = 0; Ta < ha.length && !Sa; Ta++) if (s(Ra, ha[Ta], b.folga / 2)) Sa = true;
if (Sa) continue;
var Ua = 0; for (Ta = 0; Ta < $.length; Ta++) if (v($[Ta], Ra)) Ua++;
var Va = za.evitaTexto === false ? 0 : ga(za, La, Ra, Ja);
var Wa = Ia * b.pAnel + Ua * b.pCruz * b.pCruzSujo + Va * b.pCruz * b.pChamadaTexto + Math.sqrt((Pa - La[0]) * (Pa - La[0]) + (Qa - La[1]) * (Qa - La[1])) * b.pDist + Ka * 0.5 + (Ma && la(Ra, La) ? b.pAnel * M.aneisRespiro : 0);
if (!Ga || Wa < Ga.custo) Ga = { custo: Wa, box: Ra, cx: Pa, cy: Qa, an: La, ring: Ia, livre: Ua === 0 && Va === 0, d: Ja };
}
}
}
if (!Ga) { Ga = oa(za, Ca, Da, Ha); if (Ga) ma.push("\"" + za.s + "\" (" + za.trecho + ")"); }
if (!Ga) { na.push("\"" + za.s + "\" (" + za.trecho + ")"); return; }
Ga.box.an = Ga.an; da.push(Ga.box); ha.push(Ga.box);
var Xa = Ga.cx, Ya = Ga.box[1] + (za.balao ? (Ga.box[3] - Ga.box[1]) / 2 - za.h * b.caixaAlt / 2 : za.padY || 0) + za.h * b.base;
if (za.rBox > 0 && !za.balao) Ya = Ga.cy + 0.37 * za.h;
if (za.balao) {
var Za = (Ga.box[2] - Ga.box[0]) / 2;
Y.push({ tipo: "balao", x: Ga.cx, y: Ga.cy, r: Za, camada: "HID-SIMBOLO", box: Ga.box, id: za.s, trecho: za.trecho, desenhado: true });
}
var _a = za.balao ? [Xa - Aa / 2, Ya - za.h * b.base, Xa + Aa / 2, Ya - za.h * b.base + Ba] : Ga.box;
_.push({ s: za.s, x: Xa, y: Ya, h: za.h, al: "C", camada: za.camada, tipo: za.tipo, trecho: za.trecho, pts: za.pts, box: _a, sub: za.sub, rBox: za.rBox, an: za.rBox > 0 ? Ga.an : undefined, alvo: Ga.an, linhas: za.linhas, folhaDe: za.folhaDe });
if (Ga.d > (za.chamadaMin != null ? za.chamadaMin : b.chamadaMin) || za.balao) {
var $a = Math.max(Ga.box[0], Math.min(Ga.an[0], Ga.box[2])), ab = Math.max(Ga.box[1], Math.min(Ga.an[1], Ga.box[3]));
ea.push([Ga.an[0], Ga.an[1], $a, ab]);
Z.push({ x1: Ga.an[0], y1: Ga.an[1], x2: $a, y2: ab, camada: "HID-COTA", tipo: "chamada", rot: za.tipo, trecho: za.trecho, pena: b.penas.chamada, _dono: Ga.box });
}
});
for (var qa = Z.length - 1; qa >= 0; qa--) {
var ra = Z[qa]; if (!ra || ra.tipo !== "chamada" || !ra._dono) continue;
var sa = ra._dono; delete ra._dono;
var ta = [];
_.forEach(function (za) {
var Aa = za.box; if (!Aa || Aa === sa || (Aa[0] >= sa[0] - 1e-6 && Aa[1] >= sa[1] - 1e-6 && Aa[2] <= sa[2] + 1e-6 && Aa[3] <= sa[3] + 1e-6)) return;
var Ba = b.mascara, Ca = t([ra.x1, ra.y1, ra.x2, ra.y2], [Aa[0] - Ba, Aa[1] - Ba, Aa[2] + Ba, Aa[3] + Ba]); if (Ca) ta.push(Ca);
});
if (!ta.length) continue;
ta.sort(function (za, Aa) { return za[0] - Aa[0]; });
var ua = [], va = 0; ta.forEach(function (za) { if (za[0] > va) ua.push([va, za[0]]); va = Math.max(va, za[1]); }); if (va < 1) ua.push([va, 1]);
var wa = Math.sqrt((ra.x2 - ra.x1) * (ra.x2 - ra.x1) + (ra.y2 - ra.y1) * (ra.y2 - ra.y1));
var xa = ua.filter(function (za) { return (za[1] - za[0]) * wa > (za[0] > 0 ? 1.2 : 0.3); }).map(
function (za) { var Aa = {}; for (var Ba in ra) Aa[Ba] = ra[Ba]; Aa.x1 = ra.x1 + (ra.x2 - ra.x1) * za[0]; Aa.y1 = ra.y1 + (ra.y2 - ra.y1) * za[0]; Aa.x2 = ra.x1 + (ra.x2 - ra.x1) * za[1]; Aa.y2 = ra.y1 + (ra.y2 - ra.y1) * za[1]; Aa.mascarada = true; Aa.semSeta = za[0] > 0; return Aa; });
Array.prototype.splice.apply(Z, [qa, 1].concat(xa));
}
var ya = function (za) { return za.slice(0, 5).join(", ") + (za.length > 5 ? " e mais " + (za.length - 5) : ""); };
if (ma.length) aa.push(ma.length + (ma.length === 1 ? " rótulo ficou" : " rótulos ficaram") + " sem lugar livre (no melhor lugar possível): " + ya(ma) + ".");
if (na.length) aa.push(na.length + (na.length === 1 ? " rótulo ficou" : " rótulos ficaram") + " sem lugar livre e de fora do desenho: " + ya(na) + ".");
}
var M = { dirs: 24, rPasso: 1.5, rMax: 46, folga: 0.7, ordens: 24, cel: 0.8, pTubo: 60, pLouca: 16, pChTubo: 2.2, pChPeca: 5, pDiag: 1.5, pAnc: 0.6, pPilha: 3, semLugar: 900, max: 90, maxCand: 360, mesmoNo: 1.4, folgaPonto: 1.8, aneisRespiro: 3, respiroAte: 4, pChCota: 14,
recuo: 0.5 };
function N(X, Y, Z, _, $, aa) {
var ba = aa && aa.lim, ca = {}, da = M.cel, ea = Y.map(function (Ga) { return Ga.box; }).filter(Boolean), fa;
if (X.length > M.max) return X;
g(aa && aa.louca).forEach(function (Ga) { var Ha = Math.max(1, Math.ceil(Math.max(Math.abs(Ga[2] - Ga[0]), Math.abs(Ga[3] - Ga[1])) / da * 2)); for (var Ia = 0; Ia <= Ha; Ia++) ca[Math.floor((Ga[0] + (Ga[2] - Ga[0]) * Ia / Ha) / da) + "," + Math.floor((Ga[1] + (Ga[3] - Ga[1]) * Ia / Ha) / da)] = 1; });
function ga(Ga) { var Ha = 0, Ia = 0; for (var Ja = Math.floor(Ga[0] / da); Ja <= Math.floor(Ga[2] / da); Ja++) for (var Ka = Math.floor(Ga[1] / da); Ka <= Math.floor(Ga[3] / da); Ka++) { Ia++; if (ca[Ja + "," + Ka]) Ha++; } return Ia ? Ha / Ia : 0; }
function ha(Ga, Ha) {
function Ia(Ja, Ka, La, Ma, Na, Oa) { return (La - Ja) * (Oa - Ka) - (Ma - Ka) * (Na - Ja); }
return Ia(Ga[0], Ga[1], Ga[2], Ga[3], Ha[0], Ha[1]) * Ia(Ga[0], Ga[1], Ga[2], Ga[3], Ha[2], Ha[3]) < 0 && Ia(Ha[0], Ha[1], Ha[2], Ha[3], Ga[0], Ga[1]) * Ia(Ha[0], Ha[1], Ha[2], Ha[3], Ga[2], Ga[3]) < 0;
}
function ia(Ga, Ha) { return [Ga[0] - Ha, Ga[1] - Ha, Ga[2] + Ha, Ga[3] + Ha]; }
var ja = [], ka = [];
X.forEach(function (Ga) {
if (Ga.tipo !== "codigo" || !(Ga.rBox > 0) || Ga.anchors.length !== 1) { ka.push([Ga]); return; }
var Ha = Ga.anchors[0], Ia = ja.filter(function (Ja) { var Ka = Ja[0].anchors[0]; return Ja.length < 5 && Math.sqrt((Ka[0] - Ha[0]) * (Ka[0] - Ha[0]) + (Ka[1] - Ha[1]) * (Ka[1] - Ha[1])) <= M.mesmoNo; })[0];
if (Ia) Ia.push(Ga); else { Ia = [Ga]; ja.push(Ia); ka.push(Ia); }
});
function la(Ga) { var Ha = String(Ga).match(/\d+/); return Ha ? +Ha[0] : 0; }
ja.forEach(function (Ga) { Ga.sort(function (Ha, Ia) { return la(Ha.s) - la(Ia.s); }); });
var ma = Y.filter(function (Ga) { return Ga.tipo === "tag-coluna" && Ga.box; }).map(function (Ga) { return Ga.box; });
var na = Y.filter(function (Ga) { return Ga.cota && Ga.box; }).map(function (Ga) { return Ga.box; });
var oa = ka.map(function (Ga) {
var Ha = Ga[0], Ia = (Ha.linhas ? Math.max.apply(null, Ha.linhas.map(function (Qa) { return m(Qa, Ha.h); })) : m(Ha.s, Ha.h)) + 2 * M.recuo, Ja = Ha.h * b.caixaAlt + (Ha.linhas ? (Ha.linhas.length - 1) * Ha.h * b.entreLinhas : 0), Ka = Ha.rBox > 0 ? Math.max.apply(null, Ga.map(function (Qa) { return Qa.rBox; })) : 0, La = Ha.rBox > 0 ? Ga.reduce(function (Qa, Ra) { return Qa + Ra.rBox; }, 0) : 0, Ma = [], Na = Ha.d0 != null ? Ha.d0 : b.d0, Oa = Ha.chamadaMin != null ? Ha.chamadaMin : b.chamadaMin;
for (var Pa = Na; Pa <= M.rMax && Ma.length < M.maxCand; Pa += M.rPasso) (Ga.length > 1 ? [0, 1] : [0]).forEach(function (Qa) { Ha.anchors.forEach(function (Ra, Sa) {
var Ta = Ka ? (Qa ? Ka : La) : Ia / 2, Ua = Ka ? (Qa ? La : Ka) : Ja / 2;
for (var Va = 0; Va < M.dirs; Va++) {
var Wa = Va / M.dirs * 2 * Math.PI, Xa = Math.cos(Wa), Ya = Math.sin(Wa), Za, _a, $a = Ra[0] + Xa * Pa, ab = Ra[1] + Ya * Pa;
if (Ka) { var bb = Xa < -0.01 ? -1 : 1, cb = Ya < -0.01 ? -1 : 1, db = Ga[(Qa ? cb : bb) < 0 ? Ga.length - 1 : 0].rBox; Za = $a + Xa * db + (Qa ? 0 : bb * (La - db)); _a = ab + Ya * db + (Qa ? cb * (La - db) : 0); }
else { Za = $a + (Math.abs(Xa) < 0.3 ? 0 : (Xa > 0 ? Ta : -Ta)); _a = ab + (Math.abs(Xa) < 0.3 ? (Ya > 0 ? Ua : -Ua) : 0); }
var eb = [Za - Ta, _a - Ua, Za + Ta, _a + Ua];
if (ba && (eb[0] < ba.x0 || eb[1] < ba.y0 || eb[2] > ba.x1 || eb[3] > ba.y1)) continue;
var fb = false, gb; for (gb = 0; gb < ea.length && !fb; gb++) if (s(eb, ea[gb], b.folga / 2)) fb = true;
if (fb) continue;
var hb = Pa + Sa * M.pAnc + (Math.abs(Xa) < 0.05 || Math.abs(Ya) < 0.05 ? 0 : M.pDiag) + (Qa ? M.pPilha : 0), ib = 0;
for (gb = 0; gb < $.length; gb++) if (v($[gb], eb)) { ib++; break; }
if (ib) continue;
var jb = Pa > Oa, kb = null;
if (jb) {
kb = [Ra[0], Ra[1], $a, ab];
for (gb = 0; gb < ma.length && !fb; gb++) if (v(kb, ma[gb])) fb = true;
if (fb) continue;
for (gb = 0; gb < $.length; gb++) if (ha(kb, $[gb])) hb += M.pChTubo;
for (gb = 0; gb < ea.length; gb++) if (!(Ra[0] > ea[gb][0] - 0.3 && Ra[0] < ea[gb][2] + 0.3 && Ra[1] > ea[gb][1] - 0.3 && Ra[1] < ea[gb][3] + 0.3) && v(kb, ea[gb])) hb += M.pChPeca;
for (gb = 0; gb < na.length; gb++) if (!u(Ra, na[gb]) && v(kb, na[gb])) hb += M.pChCota;
}
Ma.push({ c: hb, b: eb, ch: kb, an: Ra, cx: Za, cy: _a, r: Pa, lado: Ka || Math.abs(Xa) < 0.3 ? 0 : Xa > 0 ? 1 : -1, pilha: Qa });
}
}); });
Ma.sort(function (Qa, Ra) { return Qa.c - Ra.c; }); Ma = Ma.slice(0, M.maxCand);
Ma.forEach(function (Qa) { var Ra = ga(Qa.b); if (Ra > 0) Qa.c += M.pLouca * (0.4 + Ra); }); Ma.sort(function (Qa, Ra) { return Qa.c - Ra.c; });
return { g: Ga, SR: La, cands: Ma };
});
function pa(Ga, Ha) { return Math.abs(Ga[0] - Ha[0]) <= M.mesmoNo && Math.abs(Ga[1] - Ha[1]) <= M.mesmoNo; }
function qa(Ga, Ha, Ia) {
if (s(Ga.b, Ha.b, Ia && pa(Ga.an, Ha.an) ? M.folgaPonto : M.folga)) return true;
if (Ga.ch && v(Ga.ch, ia(Ha.b, 0.4))) return true;
if (Ha.ch && v(Ha.ch, ia(Ga.b, 0.4))) return true;
return !!(Ga.ch && Ha.ch && ha(Ga.ch, Ha.ch));
}
function ra(Ga, Ha, Ia) { var Ja = oa[Ga].cands; for (var Ka = 0; Ka < Ja.length; Ka++) { var La = true; for (var Ma = 0; Ma < Ha.length && La; Ma++) if (Ma !== Ga && Ha[Ma] && qa(Ja[Ka], Ha[Ma], Ia)) La = false; if (La) return Ja[Ka]; } return null; }
function sa(Ga, Ha) { return ra(Ga, Ha, true) || ra(Ga, Ha, false); }
function ta(Ga) { return Ga.reduce(function (Ha, Ia, Ja) { return Ha + (Ia ? Ia.c : M.semLugar); }, 0); }
var ua = 7; function va(Ga) { ua = (ua * 16807) % 2147483647; return ua % Ga; }
function wa(Ga) {
var Ha = oa.map(function () { return null; }), Ia, Ja; Ga.forEach(function (Ua) { Ha[Ua] = sa(Ua, Ha); });
var Ka = Ga.filter(function (Ua) { return !Ha[Ua]; }), La = 0;
while (Ka.length && La++ < 40) {
var Ma = Ka.shift(), Na = sa(Ma, Ha), Oa = oa[Ma].cands, Pa = null; if (Na) { Ha[Ma] = Na; continue; }
for (var Qa = 0; Qa < Oa.length && Qa < 150; Qa++) { var Ra = []; for (var Sa = 0; Sa < Ha.length; Sa++) if (Sa !== Ma && Ha[Sa] && qa(Oa[Qa], Ha[Sa])) Ra.push(Sa); var Ta = Oa[Qa].c + Ra.length * 14 + (La > 1 ? va(7) : 0); if (!Pa || Ta < Pa.c) Pa = { c: Ta, q: Oa[Qa], quem: Ra }; }
if (!Pa) continue;
Pa.quem.forEach(function (Ua) { Ha[Ua] = null; Ka.push(Ua); }); Ha[Ma] = Pa.q;
}
for (Ia = 0; Ia < 3; Ia++) { Ja = ta(Ha); Ga.forEach(function (Ua) { var Va = Ha[Ua]; Ha[Ua] = null; var Wa = sa(Ua, Ha); Ha[Ua] = Wa && (!Va || Wa.c <= Va.c) ? Wa : Va; }); if (Ja - ta(Ha) < 1e-6) break; }
return { pos: Ha, c: ta(Ha) };
}
var xa = oa.map(function (Ga, Ha) { return Ha; });
xa.sort(function (Ga, Ha) { return (oa[Ha].cands[0] ? oa[Ha].cands[Math.min(5, oa[Ha].cands.length - 1)].c : 1e9) - (oa[Ga].cands[0] ? oa[Ga].cands[Math.min(5, oa[Ga].cands.length - 1)].c : 1e9) || Ga - Ha; });
var ya = wa(xa);
var za = oa.reduce(function (Ga, Ha) { return Ga + (Ha.cands[0] ? Ha.cands[0].c : M.semLugar); }, 0);
for (fa = 0; fa < M.ordens && oa.length > 1 && ya.c > za * 1.08; fa++) { var Aa = xa.slice(); for (var Ba = Aa.length - 1; Ba > 0; Ba--) { var Ca = va(Ba + 1), Da = Aa[Ba]; Aa[Ba] = Aa[Ca]; Aa[Ca] = Da; } var Ea = wa(Aa); if (Ea.c < ya.c - 1e-6) ya = Ea; }
var Fa = [];
oa.forEach(function (Ga, Ha) {
var Ia = ya.pos[Ha], Ja = Ga.g.length; if (!Ia) { Fa = Fa.concat(Ga.g); return; }
var Ka = -Ga.SR;
Ga.g.forEach(function (La, Ma) {
var Na = La.rBox || 0, Oa = Ja < 2 ? 0 : Ka + Na, Pa = Ia.cx + (Ia.pilha ? 0 : Oa), Qa = Ia.cy + (Ia.pilha ? Oa : 0), Ra = Ja < 2 ? Ia.b : [Pa - Na, Qa - Na, Pa + Na, Qa + Na]; Ka += 2 * Na;
if (!(La.rBox > 0)) Ra.an = Ia.an;
Y.push({ tipo: "obst", x: Pa, y: Qa, r: 0, camada: "HID-SIMBOLO", box: Ra, id: "rot-" + La.trecho + "-" + Ha, desenhado: true });
_.push({ s: La.s, x: Ia.lado ? (Ia.lado > 0 ? Ra[0] + M.recuo : Ra[2] - M.recuo) : Pa, y: La.rBox > 0 ? Qa + 0.37 * La.h : Ra[1] + La.h * b.base, h: La.h, al: Ia.lado > 0 ? "E" : Ia.lado < 0 ? "D" : "C", camada: La.camada, tipo: La.tipo, trecho: La.trecho, pts: La.pts, box: Ra, sub: La.sub, rBox: La.rBox, an: La.rBox > 0 ? Ia.an : undefined, alvo: Ia.an, linhas: La.linhas, folhaDe: La.folhaDe, fixo: true });
});
if (Ia.ch) Z.push({ x1: Ia.ch[0], y1: Ia.ch[1], x2: Ia.ch[2], y2: Ia.ch[3], camada: "HID-COTA", tipo: "chamada", rot: Ga.g[0].tipo, trecho: Ga.g[0].trecho, pena: b.penas.chamada, _dono: Ia.b });
});
return Fa;
}
function O(X) {
var Y = b.tolNo_m, Z = {}, _ = [];
function $(ca) { return ca && ca.sistema === "ventilacao" && ca.vertical; }
function aa(ca) { return ca.p1.y <= ca.p2.y ? ca.p1 : ca.p2; }
function ba(ca) { return ca.p1.y <= ca.p2.y ? ca.p2 : ca.p1; }
X.forEach(function (ca, da) {
if (Z[da]) return;
if (!$(ca)) { _.push(ca); return; }
var ea = aa(ca), fa = ba(ca), ga = true;
while (ga) {
ga = false;
for (var ha = 0; ha < X.length; ha++) {
if (ha === da || Z[ha] || !$(X[ha])) continue;
var ia = X[ha];
if (Math.abs(ia.p1.x - ea.x) > Y || Math.abs(ia.p1.z - ea.z) > Y) continue;
if (q(aa(ia), fa) <= Y) { fa = ba(ia); Z[ha] = 1; ga = true; }
else if (q(ba(ia), ea) <= Y) { ea = aa(ia); Z[ha] = 1; ga = true; }
}
}
if (ea === aa(ca) && fa === ba(ca)) { _.push(ca); return; }
var ja = {}; for (var ka in ca) if (Object.prototype.hasOwnProperty.call(ca, ka)) ja[ka] = ca[ka];
ja.p1 = ea; ja.p2 = fa; _.push(ja);
});
return _;
}
function P(X) {
var Y = O(X.trechos), Z = Y.map(function (_) {
if (_.sistema !== "ventilacao" || !_.vertical) return _;
var $ = Math.abs(_.p2.y - _.p1.y); if (!($ > b.quebraMin_m)) return _;
var aa = _.p2.y > _.p1.y ? "p2" : "p1", ba = aa === "p2" ? "p1" : "p2", ca = _[aa];
var da = !Y.some(function (ga) { return ga !== _ && (q(ga.p1, ca) <= b.tolNo_m || q(ga.p2, ca) <= b.tolNo_m); });
if (!da) return _;
var ea = {}; for (var fa in _) if (Object.prototype.hasOwnProperty.call(_, fa)) ea[fa] = _[fa];
ea[aa] = { x: ca.x, y: _[ba].y + b.quebraDesenho_m * (ca.y > _[ba].y ? 1 : -1), z: ca.z };
ea.quebra = $;
return ea;
});
return { nome: X.nome, trechos: Z };
}
function Q(X, Y, Z, _, $, aa, ba, ca, da) {
var ea = [];
Y = P(Y);
var fa = {}; Y.trechos.forEach(function (ra) { fa[ra.id] = 1; });
var ga = [];
Y.trechos.forEach(function (ra) { ga.push(ra.p1, ra.p2); });
var ha = ca.area && ca.area.w > 0 && ca.area.h > 0 ? ca.area : null;
var ia = ca.mmPorM > 0 ? [ca.mmPorM] : (ha ? b.fatores : [b.fatorPadrao]);
var ja = null, ka;
for (ka = 0; ka < ia.length; ka++) {
var la = ia[ka];
if (ha) {
var ma = ga.map(function (ra) { return p(ra, la); }), na = ma.map(function (ra) { return ra[0]; }), oa = ma.map(function (ra) { return ra[1]; });
var pa = Math.max.apply(null, na) - Math.min.apply(null, na) + 2 * b.margem, qa = Math.max.apply(null, oa) - Math.min.apply(null, oa) + 2 * b.margem;
if ((pa > ha.w || qa > ha.h) && ka < ia.length - 1) continue;
}
ja = T(X, Y, Z, _, $, aa, ba, ca, la);
if (!ha || (ja.w <= ha.w && ja.h <= ha.h)) { ja.coube = true; break; }
ja.coube = false;
}
if (ja && !ja.coube) ja.avisos.push("O isométrico não coube na área da folha nem no menor fator (" + ja.mmPorM + " mm/m): dividir por ambiente (opcoes.ambientes).");
return ja;
}
function R(X, Y, Z, _) {
var $ = p(X.centro, Y), aa = p(X.a, Y), ba = p(X.b, Y), ca = ba[0] - aa[0], da = ba[1] - aa[1], ea = Math.sqrt(ca * ca + da * da) || 1, fa = ca / ea, ga = da / ea, ha = -ga, ia = fa;
var ja = b.regC / 2, ka = b.regL;
var la = [$[0] - fa * ja + ha * ka, $[1] - ga * ja + ia * ka], ma = [$[0] - fa * ja - ha * ka, $[1] - ga * ja - ia * ka], na = [$[0] + fa * ja + ha * ka, $[1] + ga * ja + ia * ka], oa = [$[0] + fa * ja - ha * ka, $[1] + ga * ja - ia * ka];
[[la, ma], [ma, na], [na, oa], [oa, la]].forEach(function (qa) { Z.push({ x1: qa[0][0], y1: qa[0][1], x2: qa[1][0], y2: qa[1][1], camada: "HID-SIMBOLO", tipo: "registro", trecho: X.id, pena: b.penas.simbolo }); });
var pa = Math.max(ja, ka);
_.push({ tipo: "registro", x: $[0], y: $[1], r: pa, camada: "HID-SIMBOLO", box: [$[0] - pa, $[1] - pa, $[0] + pa, $[1] + pa], id: X.id, desenhado: true });
return $;
}
function S(X, Y, Z) {
var _ = [], $ = [];
X.forEach(function (ea) { _.push(ea.x1, ea.x2); $.push(ea.y1, ea.y2); });
Y.forEach(function (ea) { _.push(ea.box[0], ea.box[2]); $.push(ea.box[1], ea.box[3]); });
Z.forEach(function (ea) { _.push(ea.box[0], ea.box[2]); $.push(ea.box[1], ea.box[3]); });
var aa = Math.min.apply(null, _), ba = Math.min.apply(null, $), ca = b.margem - aa, da = b.margem - ba;
X.forEach(function (ea) { ea.x1 += ca; ea.x2 += ca; ea.y1 += da; ea.y2 += da; });
Y.forEach(function (ea) { ea.x += ca; ea.y += da; ea.box = [ea.box[0] + ca, ea.box[1] + da, ea.box[2] + ca, ea.box[3] + da]; if (ea.pts) ea.pts = ea.pts.map(function (fa) { return [fa[0] + ca, fa[1] + da]; }); });
Z.forEach(function (ea) { ea.x += ca; ea.y += da; ["an", "alvo"].forEach(function (fa) { if (ea[fa]) ea[fa] = [ea[fa][0] + ca, ea[fa][1] + da]; }); ea.box = [ea.box[0] + ca, ea.box[1] + da, ea.box[2] + ca, ea.box[3] + da]; });
return { w: i(Math.max.apply(null, _) + ca + b.margem), h: i(Math.max.apply(null, $) + da + b.margem) };
}
function T(X, Y, Z, _, $, aa, ba, ca, da) {
var ea = c[X] || "XX", fa = [], ga = [], ha = [], ia = [], ja = [];
var ka = {}; Y.trechos.forEach(function (Ba) { ka[Ba.id] = 1; });
function la(Ba) { return "HID-" + (c[Ba.sistema] || ea) + "-TUBO"; }
function ma(Ba) { return b.penas[c[Ba.sistema] || ea] || b.penas.AF; }
function na(Ba) { return $[Ba.sistema] ? $[Ba.sistema][Ba.id] : null; }
var oa = [], pa = {};
Y.trechos.forEach(function (Ba) {
var Ca = p(Ba.p1, da), Da = p(Ba.p2, da);
pa[Ba.id] = { a: Ca, b: Da, t: Ba };
ga.push({ x1: Ca[0], y1: Ca[1], x2: Da[0], y2: Da[1], camada: la(Ba), tipo: "tubo", trecho: Ba.id, pena: ma(Ba), sistema: Ba.sistema });
oa.push([Ca[0], Ca[1], Da[0], Da[1]]);
});
Y.trechos.forEach(function (Ba) {
if (!Ba.quebra) return;
var Ca = pa[Ba.id], Da = (Ca.a[0] + Ca.b[0]) / 2, Ea = (Ca.a[1] + Ca.b[1]) / 2, Fa = b.quebraTam;
ga.push({ x1: Da - Fa, y1: Ea + Fa * 0.4, x2: Da + Fa, y2: Ea - Fa * 0.4, camada: "HID-SIMBOLO", tipo: "quebra", trecho: Ba.id, pena: b.penas.simbolo });
ga.push({ x1: Da - Fa, y1: Ea + Fa * 0.4 + Fa * 0.6, x2: Da + Fa, y2: Ea - Fa * 0.4 + Fa * 0.6, camada: "HID-SIMBOLO", tipo: "quebra", trecho: Ba.id, pena: b.penas.simbolo });
});
g(_.conexoes).forEach(function (Ba) {
if (!g(Ba.ramos).some(function (Ga) { return ka[Ga]; })) return;
var Ca = null; Ba.ramos.forEach(function (Ga) { if (ka[Ga] && !Ca) Ca = pa[Ga].t; });
if (!Ca || (Ca.sistema !== X && !(X === "esgoto" && Ca.sistema === "ventilacao"))) return;
var Da = p(Ba, da), Ea = Ba.tipo === "te" ? "te" : (/^joelho/.test(Ba.tipo) ? "joelho" : (Ba.tipo === "reducao" ? "reducao" : (Ba.tipo === "curva_transposicao" ? "transposicao" : "conexao")));
if (Ea === "reducao" || Ea === "conexao") return;
var Fa = Ea === "te" ? b.rTe : b.rJoelho;
ia.push({ tipo: Ea, x: Da[0], y: Da[1], r: Fa, camada: "HID-SIMBOLO", box: [Da[0] - Fa, Da[1] - Fa, Da[0] + Fa, Da[1] + Fa], id: Ba.id });
});
g(_.acessorios).forEach(function (Ba) {
if (!(ka[Ba.trecho] || ka[Ba.novoId])) return;
var Ca = R(Ba, da, ga, ia);
var Da = e[Ba.acessorio] || "RG";
ja.push({ s: Da + " DN " + Ba.dn, h: b.hPeq, tipo: "registro", camada: "HID-TEXTO", trecho: Ba.id, anchors: [Ca], prio: 1 });
});
var qa = {}, ra = {};
Y.trechos.forEach(function (Ba) { if (Ba.quebra) { var Ca = Math.max(Ba.p1.y, Ba.p2.y); ra[Ba.id] = { yDesenho: Ca, yReal: Math.min(Ba.p1.y, Ba.p2.y) + Ba.quebra }; } });
g(_.ligacoes).forEach(function (Ba) {
if (!ka[Ba.trecho]) return;
if (qa[Ba.alvo] || Ba.tipo === "acessorio") return;
qa[Ba.alvo] = 1;
var Ca = ra[Ba.trecho], Da = Ba;
if (Ca && Math.abs(Ba.y - Ca.yReal) < 0.05) Da = { x: Ba.x, y: Ca.yDesenho, z: Ba.z };
var Ea = p(Da, da), Fa = y(Ba.y, ba), Ga = Ba.famInst || Ba.alvo;
var Ha = Ba.tipo === "peca" ? (typeof ca.nomePeca === "function" ? ca.nomePeca(Ba.alvo) : null) : (typeof ca.nomeAparelho === "function" ? ca.nomeAparelho(Ba.famInst) : null);
if (Ha) Ga = Ha;
else if (/terminal/i.test(String(Ba.alvo || ""))) Ga = "TV (terminal de ventilação)";
else if (Ba.tipo === "peca" && /[-_]/.test(String(Ga))) Ga = "Peça";
else if (Ba.tipo !== "peca" && /[-_]/.test(String(Ga))) Ga = "";
if (Ba.tipo === "peca") {
var Ia = b.caixaL / 2;
ia.push({ tipo: "caixa", x: Ea[0], y: Ea[1], r: Ia, camada: "HID-SIMBOLO", box: [Ea[0] - Ia, Ea[1] - Ia, Ea[0] + Ia, Ea[1] + Ia], id: Ba.alvo });
ja.push({ s: Ga + "  " + k(Fa, 2) + " m", h: b.hPeq, tipo: "altura", camada: "HID-TEXTO", trecho: Ba.trecho, anchors: [Ea], prio: 0 });
} else {
ia.push({ tipo: "ponto", x: Ea[0], y: Ea[1], r: b.rPonto, camada: "HID-SIMBOLO", box: [Ea[0] - b.rPonto, Ea[1] - b.rPonto, Ea[0] + b.rPonto, Ea[1] + b.rPonto], id: Ba.alvo });
ja.push({ s: (Ga ? Ga + "  " : "") + k(Fa, 2) + " m", h: b.hPeq, tipo: "altura", camada: "HID-TEXTO", trecho: Ba.trecho, anchors: [Ea], prio: 0 });
}
});
if (X === "esgoto") Y.trechos.forEach(function (Ba) {
if (Ba.sistema !== "esgoto") return;
var Ca = pa[Ba.id], Da = Ca.b[0] - Ca.a[0], Ea = Ca.b[1] - Ca.a[1], Fa = Math.sqrt(Da * Da + Ea * Ea);
if (Fa < 2 * b.arrComp || !o(Ba, ia, Ca.a[0] + Da * b.arrPos, Ca.a[1] + Ea * b.arrPos)) return;
var Ga = Da / Fa, Ha = Ea / Fa, Ia = Ca.a[0] + Da * b.arrPos, Ja = Ca.a[1] + Ea * b.arrPos, Ka = Ia + Ga * b.arrComp / 2, La = Ja + Ha * b.arrComp / 2, Ma = Ia - Ga * b.arrComp / 2, Na = Ja - Ha * b.arrComp / 2;
var Oa = -Ha * b.arrLarg, Pa = Ga * b.arrLarg;
ia.push({ tipo: "seta", x: Ia, y: Ja, r: b.arrComp / 2, ang: Math.atan2(Ea, Da), camada: "HID-SIMBOLO", pts: [[Ka, La], [Ma + Oa, Na + Pa], [Ma - Oa, Na - Pa]], id: Ba.id, box: [Ia - b.arrComp / 2, Ja - b.arrComp / 2, Ia + b.arrComp / 2, Ja + b.arrComp / 2], naLinha: true });
});
var sa = 0, ta = 0;
U(Y.trechos).forEach(function (Ba) { var Ca = p(Ba, da); sa += Ca[0]; ta += Ca[1]; });
var ua = U(Y.trechos).length; sa /= ua; ta /= ua;
Y.trechos.forEach(function (Ba) {
var Ca = pa[Ba.id], Da = na(Ba), Ea = [];
var Fa = Da && Da.dn != null ? Da.dn : null;
var Ga = Fa == null || (Da && Da.status === "pendente");
if (Fa == null) { Fa = Ba.dn; fa.push("Trecho " + Ba.id + ": sem resultado de cálculo; DN do modelo no desenho" + (Fa == null ? " (DN a confirmar)." : ".")); }
Ea.push(Fa == null ? "DN a confirmar" : "DN " + Fa);
void Ga;
if (Ba.sistema === "agua_fria" && Da && Da.vazao_ls != null) Ea.push(j(Da.vazao_ls, 2) + " L/s");
if (Ba.sistema === "esgoto" && !Ba.vertical && Da && Da.declividade_pct != null) {
if (F(Da)) Ea.push("i ≥ " + j(Da.declividadeMin_pct, 1) + "% (modelo " + j(Da.declividade_pct, 1) + "%: corrigir)");
else Ea.push("i=" + j(Da.declividade_pct, 1) + "%");
}
if (Da && Da.dnModelo != null && Da.dn != null && Da.dn !== Da.dnModelo) fa.push("Trecho " + Ba.id + ": DN calculado " + Da.dn + " difere do DN do modelo " + Da.dnModelo + " (desenhado o calculado).");
var Ha = b.ancoras.map(function (Wa) { return [Ca.a[0] + (Ca.b[0] - Ca.a[0]) * Wa, Ca.a[1] + (Ca.b[1] - Ca.a[1]) * Wa]; });
ja.push({ s: Ea.join("  "), h: b.h, tipo: "dn", camada: "HID-TEXTO", trecho: Ba.id, anchors: Ha, prio: 3, comprimento: q(Ba.p1, Ba.p2), semCalculo: Ga });
var Ia = Ba.quebra || q(Ba.p1, Ba.p2);
if (ca.cotas !== false && Ia >= b.cotaMin) {
var Ja = Ca.b[0] - Ca.a[0], Ka = Ca.b[1] - Ca.a[1], La = Math.sqrt(Ja * Ja + Ka * Ka);
if (La > 1e-6) {
var Ma = Ja / La, Na = Ka / La, Oa = -Na, Pa = Ma;
function contaLado(Wa) {
var Xa = (Ca.a[0] + Ca.b[0]) * b.meio + Oa * Wa * b.cotaOff, Ya = (Ca.a[1] + Ca.b[1]) * b.meio + Pa * Wa * b.cotaOff, Za = [Xa - La / 2, Ya - La / 2, Xa + La / 2, Ya + La / 2], _a = 0;
oa.forEach(function (ab) { if (v(ab, Za)) _a++; });
var $a = (Xa - sa) * Oa * Wa + (Ya - ta) * Pa * Wa;
return _a * 1000 - $a;
}
var Qa = contaLado(1) <= contaLado(-1) ? 1 : -1, Ra = b.cotaOff * Qa;
var Sa = [Ca.a[0] + Oa * Ra, Ca.a[1] + Pa * Ra], Ta = [Ca.b[0] + Oa * Ra, Ca.b[1] + Pa * Ra];
var Ua = 0;
function sobreOutra() {
return ga.some(function (Wa) {
if (Wa.tipo !== "cota") return false;
var Xa = Wa.x2 - Wa.x1, Ya = Wa.y2 - Wa.y1, Za = Math.sqrt(Xa * Xa + Ya * Ya) || 1, _a = Xa / Za, $a = Ya / Za;
if (Math.abs(_a * Na - $a * Ma) > b.cotaParalela) return false;
var ab = (Sa[0] + Ta[0]) * b.meio - Wa.x1, bb = (Sa[1] + Ta[1]) * b.meio - Wa.y1, cb = ab * _a + bb * $a;
return Math.abs(ab * $a - bb * _a) < b.cotaJunta && cb > -La * b.meio && cb < Za + La * b.meio;
});
}
while (Ua++ < 2 && sobreOutra()) { Ra += b.cotaPasso * Qa; Sa = [Ca.a[0] + Oa * Ra, Ca.a[1] + Pa * Ra]; Ta = [Ca.b[0] + Oa * Ra, Ca.b[1] + Pa * Ra]; }
ga.push({ x1: Sa[0], y1: Sa[1], x2: Ta[0], y2: Ta[1], camada: "HID-COTA", tipo: "cota", trecho: Ba.id, pena: b.penas.cota });
[[Ca.a, Sa], [Ca.b, Ta]].forEach(function (Wa) {
var Xa = Wa[1][0] - Wa[0][0], Ya = Wa[1][1] - Wa[0][1], Za = Math.sqrt(Xa * Xa + Ya * Ya) || 1;
ga.push({ x1: Wa[0][0] + Xa / Za * b.cotaExt, y1: Wa[0][1] + Ya / Za * b.cotaExt, x2: Wa[1][0] + Xa / Za * b.cotaExt, y2: Wa[1][1] + Ya / Za * b.cotaExt, camada: "HID-COTA", tipo: "cota-ext", trecho: Ba.id, pena: b.penas.cota });
oa.push([Wa[0][0] + Xa / Za * b.cotaExt, Wa[0][1] + Ya / Za * b.cotaExt, Wa[1][0] + Xa / Za * b.cotaExt, Wa[1][1] + Ya / Za * b.cotaExt]);
});
[Sa, Ta].forEach(function (Wa) {
var Xa = (Ma + Oa) / Math.SQRT2, Ya = (Na + Pa) / Math.SQRT2;
ga.push({ x1: Wa[0] - Xa * b.cotaTique, y1: Wa[1] - Ya * b.cotaTique, x2: Wa[0] + Xa * b.cotaTique, y2: Wa[1] + Ya * b.cotaTique, camada: "HID-COTA", tipo: "cota-tique", trecho: Ba.id, pena: b.penas.simbolo });
});
var Va = b.ancorasCurtas.map(function (Wa) { return [Sa[0] + (Ta[0] - Sa[0]) * Wa, Sa[1] + (Ta[1] - Sa[1]) * Wa]; });
ja.push({ s: String(Math.round(Ia * 100)), h: b.hPeq, tipo: "cota", camada: "HID-COTA", trecho: Ba.id, anchors: Va, prio: 4, d0: b.d0Cota });
oa.push([Sa[0], Sa[1], Ta[0], Ta[1]]);
}
}
});
var va = {};
Y.trechos.forEach(function (Ba) {
var Ca = null, Da = null;
if (Ba.sistema === "agua_fria" && aa[Ba.id]) { Ca = aa[Ba.id].nome; Da = Ca; }
else if (Ba.sistema === "esgoto" && $.tq[Ba.id]) { Ca = $.tq[Ba.id]; Da = Ca; }
if (!Ca || va[Da]) return;
var Ea = Ba; Y.trechos.forEach(function (Ha) { var Ia = (Ha.sistema === "agua_fria" && aa[Ha.id] && aa[Ha.id].nome === Ca) || (Ha.sistema === "esgoto" && $.tq[Ha.id] === Ca); if (Ia && q(Ha.p1, Ha.p2) > q(Ea.p1, Ea.p2)) Ea = Ha; });
va[Da] = 1;
var Fa = pa[Ea.id], Ga = b.ancorasCurtas.map(function (Ha) { return [Fa.a[0] + (Fa.b[0] - Fa.a[0]) * Ha, Fa.a[1] + (Fa.b[1] - Fa.a[1]) * Ha]; });
ja.push({ s: Ca, h: b.h, tipo: Ca.charAt(0) === "T" ? "tq" : "coluna", camada: "HID-TEXTO", trecho: Ea.id, anchors: Ga, prio: 2, balao: true, d0: 2.5 });
});
L(ja, ia, ga, ha, oa, fa);
var wa = S(ga, ia, ha), xa = wa.w, ya = wa.h;
var za = ha.map(function (Ba) { return { s: Ba.s, p: [[Ba.box[0], Ba.box[1]], [Ba.box[2], Ba.box[1]], [Ba.box[2], Ba.box[3]], [Ba.box[0], Ba.box[3]]] }; });
var Aa = "ISOMÉTRICO - " + (d[X] || X) + (Y.nome ? " - " + Y.nome.toUpperCase() : "");
return { id: "iso-" + ea.toLowerCase() + "-" + (Z + 1), titulo: Aa, sistema: X, grupo: Y.nome, escalaTexto: "SEM ESCALA", mmPorM: da, w: i(xa), h: i(ya),
linhas: ga, textos: ha, simbolos: ia, caixas: za, avisos: fa, trechos: Y.trechos.map(function (Ba) { return Ba.id; }), coube: true };
}
function U(X) { var Y = []; X.forEach(function (Z) { Y.push(Z.p1, Z.p2); }); return Y; }
function V(X) {
var Y = [], Z = [], _ = [], $, aa;
g(X.trechosRotulados || X.trechos).forEach(function (ca) {
if (!g(X.textos).some(function (da) { return da.trecho === ca && da.tipo === "dn" && /(^|  )DN \d/.test(da.s); })) Y.push(ca);
});
var ba = g(X.textos);
for ($ = 0; $ < ba.length; $++) for (aa = $ + 1; aa < ba.length; aa++) if (s(ba[$].box, ba[aa].box, -b.tolSobre)) Z.push([ba[$].s, ba[aa].s]);
g(X.simbolos).forEach(function (ca) {
ba.forEach(function (da) { if (ca.tipo === "balao" && ca.id === da.s && ca.trecho === da.trecho) return; if (ca.naLinha) return; if (s(da.box, ca.box, -b.tolSobre)) Z.push([da.s, "símbolo " + ca.tipo]); });
});
if (/NaN|undefined|Infinity/.test(JSON.stringify([X.linhas, X.textos, X.simbolos, X.w, X.h]))) _.push("valor inválido (NaN/undefined/Infinity) nas primitivas");
return { ok: !Y.length && !Z.length && !_.length, semDN: Y, sobrepostos: Z, invalidos: _ };
}
var W = { VERSAO: 1, colunasAF: z, K: b, gerar: A, agrupar: K, corridas: I, verificar: V, afastar: L, distribuir: N, DIST: M, proj: p, setaLivre: n, setaPermitida: o, largTexto: m, indicesResultado: x,
SIGLA_SISTEMA: c, NOME_SISTEMA: d };
a.HidIsometrico = W;
if (typeof module !== "undefined" && module.exports) module.exports = W;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
