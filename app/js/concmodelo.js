/*RA:99ab71dec47441dc9d8e31f33089aaa4:27015fe14572c420a1508a3cc584afb0*/
(function (a) {
"use strict";
function b(w, x) { if (a[w]) return a[w]; if (typeof require === "function") { try { return require(x); } catch (y) {} } return null; }
function c() { return b("ConcDadosCalc", "./concdadoscalc.js"); }
function d() { return b("ConcDados", "./concdados.js"); }
function e(w) { return Array.isArray(w) ? w : []; }
function f(w, x) { if (w == null || w === "") return x; var y = Number(w); return isFinite(y) ? y : x; }
function g(w, x) { var y = c(); return y ? y.v(w, x) : x; }
function h(w) { var x = Math.round(w * 100); return (x < 0 ? "m" : "") + Math.abs(x); }
function i(w) { return Math.round(w * 1e6) / 1e6; }
function j(w) { return w == null ? w : JSON.parse(JSON.stringify(w)); }
function k(w, x) {
var y = x || g("agregadoPadrao", "granito"), z = g("alphaE_" + y, null);
if (z == null) return { ok: false, motivo: "agregado desconhecido: " + y };
w = Number(w);
if (!(w >= 20 && w <= 90)) return { ok: false, motivo: "fck fora de 20 a 90 MPa (6118 8.2.8)" };
var A = w <= 50 ? z * g("eciCoefMPa", 5600) * Math.sqrt(w) : g("eciAltaCoefMPa", 21500) * z * Math.pow(w / 10 + 1.25, 1 / 3);
var B = Math.min(g("alphaIMax", 1.0), g("alphaIBase", 0.8) + g("alphaIParcela", 0.2) * w / g("alphaIDivisorMPa", 80));
var C = B * A;
return { ok: true, fck: w, agregado: y, alphaE: z, Eci: A * 1000, Ecs: C * 1000, alphaI: B, G: C * 1000 / g("gcDivisor", 2.4), EciMPa: A, EcsMPa: C };
}
function l(w, x) {
var y = Math.min(w, x), z = Math.max(w, x);
return { A: w * x, Iz: w * x * x * x / 12, Iy: x * w * w * w / 12, J: y * y * y * z * (1 / 3 - 0.21 * (y / z) * (1 - Math.pow(y, 4) / (12 * Math.pow(z, 4)))) };
}
function m(w) { var x = 0, y; for (y = 0; y < w.length; y++) { var z = w[y], A = w[(y + 1) % w.length]; x += z.x * A.z - A.x * z.z; } return x / 2; }
function n(w) {
var x = 0, y = w.length;
for (var z = 0; z < y; z++) {
var A = w[z], B = w[(z + 1) % y], C = w[(z + 2) % y], D = (B.x - A.x) * (C.z - B.z) - (B.z - A.z) * (C.x - B.x);
if (Math.abs(D) < 1e-9) continue;
if (x === 0) x = D > 0 ? 1 : -1; else if ((D > 0 ? 1 : -1) !== x) return false;
}
return true;
}
function o(w, x, y, z) {
var A = [], B = w.length;
for (var C = 0; C < B; C++) {
var D = w[C], E = w[(C + 1) % B], F = x * D.x + y * D.z + z, G = x * E.x + y * E.z + z;
if (F >= 0) A.push(D);
if ((F >= 0) !== (G >= 0)) { var H = F / (F - G); A.push({ x: D.x + (E.x - D.x) * H, z: D.z + (E.z - D.z) * H }); }
}
return A;
}
function p(w, x, y) {
var z = y.x - x.x, A = y.z - x.z, B = z * z + A * A, C = B > 0 ? ((w.x - x.x) * z + (w.z - x.z) * A) / B : 0;
C = Math.max(0, Math.min(1, C));
return Math.sqrt(Math.pow(w.x - (x.x + z * C), 2) + Math.pow(w.z - (x.z + A * C), 2));
}
function q(w, x) {
var y = w.length, z = Math.abs(m(w)), A = m(w) >= 0 ? 1 : -1, B = [], C, D;
for (C = 0; C < y; C++) {
var E = w[C], F = w[(C + 1) % y], G = F.x - E.x, H = F.z - E.z, I = Math.sqrt(G * G + H * H);
B.push({ nx: -H / I * A, nz: G / I * A, a: E, L: I });
}
var J = [], K = false;
if (n(w)) {
for (C = 0; C < y; C++) {
if (!(x[C] > 0)) { J.push(0); continue; }
var L = w.slice();
for (D = 0; D < y && L.length >= 3; D++) {
if (D === C || !(x[D] > 0)) continue;
var M = B[C], N = B[D];
var O = N.nx * x[C] - M.nx * x[D], P = N.nz * x[C] - M.nz * x[D];
var Q = -(N.nx * N.a.x + N.nz * N.a.z) * x[C] + (M.nx * M.a.x + M.nz * M.a.z) * x[D];
L = o(L, O, P, Q);
}
J.push(L.length >= 3 ? Math.abs(m(L)) : 0);
}
} else {
K = true;
var R = w.map(function (ca) { return ca.x; }), S = w.map(function (ca) { return ca.z; }), T = 0.05, U = Math.min.apply(null, R), V = Math.max.apply(null, R), W = Math.min.apply(null, S), X = Math.max.apply(null, S);
for (C = 0; C < y; C++) J.push(0);
for (var Y = U + T / 2; Y < V; Y += T) for (var Z = W + T / 2; Z < X; Z += T) {
var _ = { x: Y, z: Z };
if (!r(w, _)) continue;
var $ = -1, aa = 1e30;
for (C = 0; C < y; C++) { if (!(x[C] > 0)) continue; var ba = p(_, w[C], w[(C + 1) % y]) / x[C]; if (ba < aa) { aa = ba; $ = C; } }
if ($ >= 0) J[$] += T * T;
}
}
return { areas: J, total: z, aproximado: K };
}
function r(w, x) {
var y = false, z = w.length, A, B;
for (A = 0, B = z - 1; A < z; B = A++) if (((w[A].z > x.z) !== (w[B].z > x.z)) && (x.x < (w[B].x - w[A].x) * (x.z - w[A].z) / (w[B].z - w[A].z) + w[A].x)) y = !y;
return y;
}
function s(w) { return !!(w && (w.material === "concreto" || (w.conc && w.conc.origem))); }
function t(w) { return !(w && w.faseDemolida) && !(w && w.faseCriada === "Existente"); }
function u(w, x) {
x = x || {};
var y = [], z = [], A = [], B = c(), C = g("tolGeometriaM", 0.06), D = 0.08;
if (!B) return { ok: false, motivo: "js/concdadoscalc.js ausente" };
var E = d(), F = f(x.fck, E && E.criterios && E.criterios.fckPadraoMPa ? E.criterios.fckPadraoMPa.valor : null);
if (x.fck == null) A.push("fck = " + F + " MPa ASSUMIDO (concdados.fckPadraoMPa) — o engenheiro informa o fck real.");
if (x.agregado == null) A.push("Agregado graúdo = " + g("agregadoPadrao", "granito") + " (αE = " + g("alphaE_" + g("agregadoPadrao", "granito"), "?") + ") ASSUMIDO — a Tabela 8.1 da 6118 considera granito.");
var G = k(F, x.agregado);
if (!G.ok) return { ok: false, motivo: G.motivo };
var H = e(w && w.caixas).filter(function (ha) { return ha && t(ha); });
var I = H.filter(function (ha) { return ha.tipo === "pilar" && s(ha); }), J = H.filter(function (ha) { return ha.tipo === "viga" && s(ha); });
var K = H.filter(function (ha) { return ha.tipo === "laje" && (s(ha) || ha.tipoLaje); });
function L(ha, ia) { return String(ha.id) < String(ia.id) ? -1 : String(ha.id) > String(ia.id) ? 1 : 0; }
I.sort(L); J.sort(L); K.sort(L);
if (!I.length) return { ok: false, motivo: "Sem pilares de concreto no modelo.", avisos: y };
if (!J.length) y.push("Sem vigas de concreto: só pilares no modelo.");
var M = [], N = [], O = {};
function P(ha, ia, ja) {
for (var ka = 0; ka < M.length; ka++) { var la = M[ka]; if (Math.abs(la.y - ia) <= D && Math.abs(la.x - ha) <= C && Math.abs(la.z - ja) <= C) return la; }
return null;
}
function Q(ha, ia, ja) {
var ka = P(ha, ia, ja); if (ka) return ka;
ka = { id: "N" + h(ha) + "_" + h(ia) + "_" + h(ja), x: i(ha), y: i(ia), z: i(ja) };
M.push(ka); return ka;
}
var R = { pilares: {}, vigas: {} };
I.forEach(function (ha) {
var ia = ha.basePilar != null ? f(ha.basePilar, 0) : f(ha.cy, 0) - f(ha.altura, 0) / 2, ja = ia + f(ha.altura, 0), ka = f(ha.rotY, 0);
var la = f(ha.comprimento, 0.2), ma = f(ha.espessura, 0.2);
var na = Q(f(ha.cx, 0), ia, f(ha.cz, 0)), oa = Q(f(ha.cx, 0), ja, f(ha.cz, 0));
var pa = l(ma, la);
var qa = [Math.cos(ka), 0, -Math.sin(ka)];
var ra = { id: String(ha.id), tipo: "pilar", marca: ha.marca || "", ni: na.id, nj: oa.id, sec: pa, b: ma, h: la, vy: qa, base: ia, top: ja, cx: f(ha.cx, 0), cz: f(ha.cz, 0), rotY: ka, comp: la, esp: ma };
R.pilares[ra.id] = ra;
N.push({ id: ra.id, tipo: "pilar", peca: ra.id, ni: na.id, nj: oa.id, sec: pa, vy: qa, libera: null, rigida: false });
O[na.id] = O[na.id] || ra.id; O[oa.id] = O[oa.id] || ra.id;
});
function S(ha, ia, ja) {
var ka = null, la = 1e30;
Object.keys(R.pilares).forEach(function (ma) {
var na = R.pilares[ma]; if (ja < na.base - D || ja > na.top + D) return;
var oa = ha - na.cx, pa = ia - na.cz, qa = oa * Math.cos(na.rotY) - pa * Math.sin(na.rotY), ra = oa * Math.sin(na.rotY) + pa * Math.cos(na.rotY);
if (Math.abs(qa) <= na.comp / 2 + C && Math.abs(ra) <= na.esp / 2 + C) { var sa = Math.sqrt(oa * oa + pa * pa); if (sa < la) { la = sa; ka = na; } }
});
return ka;
}
var T = [];
function U(ha, ia, ja, ka, la) {
var ma = S(ha, ja, ia);
if (ma) {
var na = Q(ma.cx, ia, ma.cz), oa = Math.sqrt(Math.pow(ha - ma.cx, 2) + Math.pow(ja - ma.cz, 2));
O[na.id] = O[na.id] || ma.id;
if (oa <= C) return na.id;
var pa = Q(ha, ia, ja);
if (pa.id !== na.id) { T.push({ id: "rig:" + ka + ":" + la, ni: na.id, nj: pa.id, viga: ka }); y.push("Viga " + ka + " (" + la + "): ponta excêntrica " + Math.round(oa * 100) + " cm do eixo do pilar " + (ma.marca || ma.id) + " — trecho rígido."); }
return pa.id;
}
return Q(ha, ia, ja).id;
}
J.forEach(function (ha) {
var ia = f(ha.rotY, 0), ja = f(ha.comprimento, 0), ka = f(ha.cx, 0), la = f(ha.cz, 0), ma = ha.topoViga != null ? f(ha.topoViga, 0) : f(ha.cy, 0) + f(ha.altura, 0) / 2;
var na = { x: ka - ja / 2 * Math.cos(ia), z: la + ja / 2 * Math.sin(ia) }, oa = { x: ka + ja / 2 * Math.cos(ia), z: la - ja / 2 * Math.sin(ia) };
var pa = f(ha.altura, 0.4), qa = f(ha.espessura, 0.15), ra = l(qa, pa);
var sa = U(na.x, ma, na.z, String(ha.id), "i"), ta = U(oa.x, ma, oa.z, String(ha.id), "j");
if (sa === ta) { y.push("Viga " + ha.id + ": pontas no mesmo nó (comprimento nulo) — ignorada."); return; }
R.vigas[String(ha.id)] = { id: String(ha.id), tipo: "viga", marca: ha.marca || "", ni: sa, nj: ta, sec: ra, b: qa, h: pa, A: na, B: oa, y: ma, L: ja };
N.push({ id: String(ha.id), tipo: "viga", peca: String(ha.id), ni: sa, nj: ta, sec: ra, vy: [0, 1, 0], libera: null, rigida: false });
});
T.forEach(function (ha) {
var ia = l(0.3, 0.3);
N.push({ id: ha.id, tipo: "rigido", peca: ha.viga, ni: ha.ni, nj: ha.nj, sec: ia, vy: [0, 1, 0], libera: null, rigida: true });
});
var V = {}; M.forEach(function (ha) { V[ha.id] = ha; });
var W = [];
N.forEach(function (ha) {
if (ha.rigida) { W.push(ha); return; }
var ia = V[ha.ni], ja = V[ha.nj], ka = ja.x - ia.x, la = ja.y - ia.y, ma = ja.z - ia.z, na = ka * ka + la * la + ma * ma, oa = [];
M.forEach(function (ra) {
if (ra.id === ha.ni || ra.id === ha.nj) return;
var sa = ((ra.x - ia.x) * ka + (ra.y - ia.y) * la + (ra.z - ia.z) * ma) / na; if (sa <= 0.001 || sa >= 0.999) return;
var ta = ia.x + ka * sa - ra.x, ua = ia.y + la * sa - ra.y, va = ia.z + ma * sa - ra.z;
if (Math.sqrt(ta * ta + ua * ua + va * va) <= C) oa.push({ t: sa, no: ra.id });
});
if (!oa.length) { W.push(ha); return; }
oa.sort(function (ra, sa) { return ra.t - sa.t; });
var pa = ha.ni, qa = 1;
oa.concat([{ t: 1, no: ha.nj }]).forEach(function (ra) {
W.push({ id: ha.id + "#" + qa, tipo: ha.tipo, peca: ha.peca, ni: pa, nj: ra.no, sec: ha.sec, vy: ha.vy, libera: null, rigida: false, partida: true, ptoI: pa === ha.ni, ptoJ: ra.no === ha.nj });
pa = ra.no; qa++;
});
});
N = W;
var X = {}; N.forEach(function (ha) { (X[ha.ni] = X[ha.ni] || []).push(ha); (X[ha.nj] = X[ha.nj] || []).push(ha); });
function Y(ha, ia) { var ja = V[ha.ni], ka = V[ha.nj], la = ia === ha.ni ? 1 : -1, ma = (ka.x - ja.x) * la, na = (ka.y - ja.y) * la, oa = (ka.z - ja.z) * la, pa = Math.sqrt(ma * ma + na * na + oa * oa); return [ma / pa, na / pa, oa / pa]; }
N.forEach(function (ha) {
if (ha.tipo !== "viga" || ha.rigida) return;
var ia = {};
[["i", ha.ni], ["j", ha.nj]].forEach(function (ja) {
var ka = ja[1];
if (O[ka]) return;
var la = (X[ka] || []).filter(function (oa) { return oa !== ha && oa.tipo !== "pilar"; });
var ma = Y(ha, ka), na = la.some(function (oa) { if (oa.peca === ha.peca) return true; var pa = Y(oa, ka); return ma[0] * pa[0] + ma[1] * pa[1] + ma[2] * pa[2] < -0.99; });
if (!la.length) { y.push("Viga " + ha.peca + ": extremidade " + ja[0] + " sem pilar nem viga (BALANÇO) — conferir."); return; }
if (!na) { ia[ja[0]] = { ry: true, rz: true }; y.push("Viga " + ha.peca + ": extremidade " + ja[0] + " apoiada em viga — flexão liberada (rótula)."); }
});
if (ia.i || ia.j) ha.libera = ia;
});
var Z = Math.min.apply(null, Object.keys(R.pilares).map(function (ha) { return R.pilares[ha].base; }));
var _ = [];
Object.keys(R.pilares).forEach(function (ha) {
var ia = R.pilares[ha], ja = ia.ni, ka = (X[ja] || []).filter(function (na) { return na.peca !== ia.id || na.tipo !== "pilar"; });
var la = (X[ja] || []).some(function (na) { return na.peca !== ia.id && na.tipo === "pilar" && V[na.ni] && V[na.ni].y < V[ja].y - 0.01 && na.nj === ja; });
var ma = (X[ja] || []).some(function (na) { return na.tipo === "viga"; });
if ((la || ma) && ia.base > Z + D) return;
if (_.some(function (na) { return na.no === ja; })) return;
_.push({ no: ja, ux: true, uy: true, uz: true, rx: true, ry: true, rz: true });
if (ia.base > Z + D) y.push("Pilar " + (ia.marca || ia.id) + ": sem apoio abaixo (cota " + ia.base.toFixed(2) + " m, acima da fundação) — engastado na base; conferir a transição.");
});
A.push("Pilares engastados na fundação (apoios com 6 graus restritos); a interação solo-estrutura não é modelada.");
A.push("Eixo da viga no nível do pavimento (topo da laje): o desnível h/2 entre o eixo da viga e o topo é desprezado.");
A.push("Viga apoiada no miolo de outra viga: extremidade com as rotações de flexão liberadas (rótula); a torção da viga principal não é verificada por essa ligação.");
A.push("Torção: rigidez J elástica plena (sem redução por fissuração) — a redução da 6118 não foi conferida (pendência).");
A.push("Rigidez 'reduzida' (15.7.3): vigas 0,4·Eci·Ic" + (x.vigaAsIgual ? " → 0,5 (As' = As informado)" : " (As' ≠ As; armadura ainda desconhecida)") + ", pilares 0,8·Eci·Ic; lajes (0,3) não entram: viram carga nas vigas.");
var $ = Object.keys(R.vigas).map(function (ha) { return R.vigas[ha]; });
var aa = [];
var ba = x.lajes === "grelha" ? "grelha" : "charneira";
if (ba === "grelha") { z.push("Laje como GRELHA EQUIVALENTE: NÃO implementada (C3 decidiu não caber: exige rigidez de placa e torção das barras no AcoAnalise e validação própria). Usando charneiras (6118 14.7.6.1 b); para as reações pelas tabelas de Bares use ConcCargas opc.lajesPorTabela."); y.push("Opção lajes:'grelha' NÃO implementada — usadas as charneiras (ver lajesPorTabela, C3)."); }
K.forEach(function (ha) {
var ia = e(ha.contorno).map(function (xa) { return { x: f(xa.x, 0), z: f(xa.z, 0) }; });
if (ia.length < 3) { y.push("Laje " + ha.id + ": contorno inválido — sem carga distribuída."); return; }
var ja = f(ha.cy, 0) + f(ha.altura, 0) / 2, ka = ia.length, la = Math.abs(m(ia)), ma = f(ha.areaFuros, 0);
var na = [], oa;
for (oa = 0; oa < ka; oa++) {
var pa = ia[oa], qa = ia[(oa + 1) % ka], ra = qa.x - pa.x, sa = qa.z - pa.z, ta = Math.sqrt(ra * ra + sa * sa), ua = ra / ta, va = sa / ta, wa = [];
$.forEach(function (xa) {
if (Math.abs(xa.y - ja) > D) return;
var ya = xa.B.x - xa.A.x, za = xa.B.z - xa.A.z, Aa = Math.sqrt(ya * ya + za * za); if (!(Aa > 0)) return;
var Ba = ya / Aa, Ca = za / Aa;
if (Math.abs(ua * Ca - va * Ba) > 0.05) return;
var Da = Math.abs((xa.A.x - pa.x) * (-va) + (xa.A.z - pa.z) * ua);
if (Da > xa.b / 2 + C + 0.02) return;
var Ea = ((xa.A.x - pa.x) * ua + (xa.A.z - pa.z) * va), Fa = ((xa.B.x - pa.x) * ua + (xa.B.z - pa.z) * va);
var Ga = Math.max(0, Math.min(Ea, Fa)), Ha = Math.min(ta, Math.max(Ea, Fa));
if (Ha - Ga < 0.05) return;
var Ia = 0, Ja = 0; ia.forEach(function (Na) { Ia += Na.x / ka; Ja += Na.z / ka; });
var Ka = ((Ia - xa.A.x) * (-Ca) + (Ja - xa.A.z) * Ba) >= 0 ? 1 : -1;
var La = ((pa.x + ua * Ga) - xa.A.x) * Ba + ((pa.z + va * Ga) - xa.A.z) * Ca, Ma = ((pa.x + ua * Ha) - xa.A.x) * Ba + ((pa.z + va * Ha) - xa.A.z) * Ca;
wa.push({ viga: xa.id, t0: Ga, t1: Ha, sa: Math.min(La, Ma), sb: Math.max(La, Ma), lado: Ka, comp: Ha - Ga });
});
na.push({ i: oa, L: ta, apoios: wa });
}
aa.push({ id: String(ha.id), marca: ha.marca || "", poli: ia, topo: ja, h: f(ha.altura, 0.1), tipo: ha.conc && ha.conc.tipoLaje ? ha.conc.tipoLaje : (ha.tipoLaje && /treli/i.test(String(ha.tipoLaje.id) + String(ha.tipoLaje.rotulo)) ? "trelicada" : "macica"),
umaDirecao: !!(ha.conc && ha.conc.umaDirecao), balanco: !!(ha.conc && ha.conc.balanco), areaBruta: la, areaFuros: ma, areaLiquida: la - ma, ed: na });
});
aa.forEach(function (ha) {
ha.ed.forEach(function (ra) {
ra.tipo = "livre";
if (!ra.apoios.length) return;
var sa = ra.apoios.some(function (ua) {
return aa.some(function (va) { return va !== ha && Math.abs(va.topo - ha.topo) < D && va.ed.some(function (wa) { return wa.apoios.some(function (xa) { return xa.viga === ua.viga && xa.lado !== ua.lado && Math.min(xa.sb, ua.sb) - Math.max(xa.sa, ua.sa) > 0.05; }); }); });
});
ra.tipo = sa ? "engastada" : "simples";
var ta = ra.apoios.reduce(function (ua, va) { return ua + va.comp; }, 0);
if (ta < 0.8 * ra.L) y.push("Laje " + (ha.marca || ha.id) + ": borda " + ra.i + " só " + Math.round(100 * ta / ra.L) + "% apoiada em viga — a carga vai para o trecho com viga.");
});
var ia = ha.umaDirecao || ha.tipo === "trelicada";
if (ha.tipo === "trelicada") z.push("Laje treliçada " + (ha.marca || ha.id) + ": direção das nervuras (carga só nas bordas longas) é ASSUMIDA — vem do fabricante (pendente).");
var ja = ha.ed.map(function (ra) { return ra.tipo === "livre" ? 0 : (ra.tipo === "engastada" ? Math.tan(g("charneiraEngastadoGraus", 60) * Math.PI / 180) : 1); });
if (ia && ha.ed.length === 4) {
var ka = ha.ed.map(function (ra) { return ra.L; }), la = ka[0] + ka[2], ma = ka[1] + ka[3], na = la <= ma ? [0, 2] : [1, 3];
if (la !== ma) na.forEach(function (ra) { ja[ra] = 0; });
}
var oa = ja.some(function (ra) { return ra > 0; });
if (!oa) { ha.reacoes = []; ha.semApoio = true; y.push("Laje " + (ha.marca || ha.id) + ": nenhuma borda apoiada em viga — carga NÃO transmitida (o equilíbrio fica aberto)."); return; }
var pa = q(ha.poli, ja);
ha.regioes = pa.areas; ha.aproximado = pa.aproximado;
if (pa.aproximado) y.push("Laje " + (ha.marca || ha.id) + ": contorno não convexo — charneiras por varredura em grade (aproximado).");
var qa = ha.areaLiquida / pa.total;
ha.reacoes = [];
ha.ed.forEach(function (ra, sa) {
var ta = ra.apoios.reduce(function (ua, va) { return ua + va.comp; }, 0); if (!(pa.areas[sa] > 0) || !(ta > 0)) return;
ra.apoios.forEach(function (ua) { ha.reacoes.push({ viga: ua.viga, borda: sa, sa: ua.sa, sb: ua.sb, fracaoArea: pa.areas[sa] / pa.total * qa * (ua.comp / ta), tipoBorda: ra.tipo }); });
});
});
var ca = {};
Object.keys(R.pilares).forEach(function (ha) { var ia = R.pilares[ha], ja = Math.round(ia.top * 100); (ca[ja] = ca[ja] || { y: ia.top, nos: [] }); if (ca[ja].nos.indexOf(ia.nj) < 0) ca[ja].nos.push(ia.nj); });
var da = Object.keys(ca).map(function (ha) { return ca[ha]; }).sort(function (ha, ia) { return ha.y - ia.y; });
M.sort(function (ha, ia) { return ha.id < ia.id ? -1 : 1; });
N.sort(function (ha, ia) { return ha.id < ia.id ? -1 : 1; });
var ea = {}; M.forEach(function (ha) { ea[ha.id] = ha; });
N.forEach(function (ha) {
if (ha.tipo !== "viga") return;
var ia = R.vigas[ha.peca], ja = ia.B.x - ia.A.x, ka = ia.B.z - ia.A.z, la = Math.sqrt(ja * ja + ka * ka);
function ma(pa) { var qa = ea[pa]; return ((qa.x - ia.A.x) * ja + (qa.z - ia.A.z) * ka) / la; }
var na = ma(ha.ni), oa = ma(ha.nj); ha.s0 = Math.min(na, oa); ha.s1 = Math.max(na, oa); ha.L = Math.sqrt(Math.pow(ea[ha.ni].x - ea[ha.nj].x, 2) + Math.pow(ea[ha.ni].z - ea[ha.nj].z, 2));
});
N.forEach(function (ha) {
if (ha.tipo === "pilar") { ha.L = Math.abs(ea[ha.nj].y - ea[ha.ni].y); ha.pecaDim = R.pilares[ha.peca]; }
});
function fa(ha, ia, ja) {
var ka = [];
N.forEach(function (la) {
if (la.tipo !== "viga" || la.peca !== ha) return;
var ma = Math.max(ia, la.s0), na = Math.min(ja, la.s1); if (!(na > ma + 1e-9) || !(la.s1 > la.s0)) return;
var oa = ea[la.ni], pa = ea[la.nj], qa = R.vigas[ha], ra = qa.B.x - qa.A.x, sa = qa.B.z - qa.A.z, ta = Math.sqrt(ra * ra + sa * sa);
var ua = ((oa.x - qa.A.x) * ra + (oa.z - qa.A.z) * sa) / ta, va = ((pa.x - qa.A.x) * ra + (pa.z - qa.A.z) * sa) / ta, wa = va >= ua ? 1 : -1;
var xa = wa > 0 ? (ma - ua) / (va - ua) : (ua - na) / (ua - va), ya = wa > 0 ? (na - ua) / (va - ua) : (ua - ma) / (ua - va);
ka.push({ barra: la.id, a: Math.max(0, Math.min(1, xa)), b: Math.max(0, Math.min(1, ya)) });
});
return ka;
}
function ga(ha) {
var ia = ha === "reduzida", ja = {
viga: x.vigaAsIgual ? g("rigidezVigaAsLinhaIgual", 0.5) : g("rigidezVigaAsLinhaDiferente", 0.4),
pilar: g("rigidezPilar", 0.8)
}, ka = g("fatorTrechoRigido", 1000);
var la = N.map(function (ma) {
var na = ma.sec, oa = { id: ma.id, i: ma.ni, j: ma.nj, vy: ma.vy, nElem: 1, pesoEsp: 0, G: G.G };
if (ma.rigida) { oa.E = G.Ecs * ka; oa.secao = { A: 1, Iy: 1, Iz: 1, J: 1 }; oa.G = G.G * ka; return oa; }
if (!ia) { oa.E = G.Ecs; oa.secao = { A: na.A, Iy: na.Iy, Iz: na.Iz, J: na.J }; }
else { var pa = ma.tipo === "pilar" ? ja.pilar : ja.viga; oa.E = G.Ecs; oa.secao = { A: na.A, Iy: na.Iy * pa, Iz: na.Iz * pa, J: na.J }; }
if (ma.libera) oa.libera = { i: ma.libera.i || {}, j: ma.libera.j || {} };
return oa;
});
return { nos: M.map(function (ma) { return { id: ma.id, x: ma.x, y: ma.y, z: ma.z }; }), barras: la, apoios: j(_), casos: [] };
}
return { ok: true, nos: M, barras: N, apoios: _, pecas: R, lajes: aa, niveis: da, material: G, fck: F, ymin: Z,
avisos: y, pendencias: z, premissas: A, modelo: ga, trecho: fa };
}
var v = { montar: u, material: k, secao: l, regioesCharneira: q };
a.ConcModelo = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
