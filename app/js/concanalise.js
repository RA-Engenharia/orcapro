/*RA:8cf6f142ae0370d92a0c9822771f1eba:3ee7285caac8086b5153a385f01644fc*/
(function (a) {
"use strict";
function b(l, m) { if (a[l]) return a[l]; if (typeof require === "function") { try { return require(m); } catch (n) {} } return null; }
function c(l) { return Array.isArray(l) ? l : []; }
function d(l, m) { if (l == null || l === "") return m; var n = Number(l); return isFinite(n) ? n : m; }
function e(l, m) { var n = b("ConcDadosCalc", "./concdadoscalc.js"); return n ? n.v(l, m) : m; }
var f = 1.3, g = 0.95;
function h(l) {
var m = {};
Object.keys(l.barras || {}).forEach(function (n) {
var o = { Nmax: -1e30, Nmin: 1e30, Vymax: 0, Vzmax: 0, Mzmax: -1e30, Mzmin: 1e30, Mymax: -1e30, Mymin: 1e30, Tmax: 0 };
c(l.barras[n].estacoes).forEach(function (p) {
o.Nmax = Math.max(o.Nmax, p.N); o.Nmin = Math.min(o.Nmin, p.N); o.Vymax = Math.max(o.Vymax, Math.abs(p.Vy)); o.Vzmax = Math.max(o.Vzmax, Math.abs(p.Vz));
o.Mzmax = Math.max(o.Mzmax, p.Mz); o.Mzmin = Math.min(o.Mzmin, p.Mz); o.Mymax = Math.max(o.Mymax, p.My); o.Mymin = Math.min(o.Mymin, p.My); o.Tmax = Math.max(o.Tmax, Math.abs(p.T));
});
m[n] = o;
});
return m;
}
function i(l, m, n, o) {
o = o || {};
var p = b("AcoAnalise", "./acoanalise.js"), q = [], r = [];
if (!p) return { ok: false, motivo: "js/acoanalise.js ausente" };
var s = l.modelo("bruta");
s.casos = m.casos.map(function (N) { return { id: N.id, nome: N.nome, cargas: N.cargas }; });
var t = n.combinacoes.map(function (N) { return { id: N.id, fatores: N.fatores }; });
var u = p.analisar(s, { combinacoes: t, estacoes: d(o.estacoes, 9) });
if (!u.ok) return { ok: false, motivo: u.motivo || "análise falhou", avisos: u.avisos };
(u.avisos || []).forEach(function (N) { q.push("AcoAnalise: " + N); });
var v = {}, w = {}, x = m.totais;
n.combinacoes.forEach(function (N) {
var O = u.combinacoes[N.id], P = [0, 0, 0], Q;
Object.keys(O.reacoes || {}).forEach(function (W) { for (Q = 0; Q < 3; Q++) P[Q] += O.reacoes[W][Q]; });
var R = [0, 0, 0], S = {};
Object.keys(N.fatores).forEach(function (W) {
if (x[W] != null) { R[1] -= N.fatores[W] * x[W]; return; }
c(m.forcasHorizontais).forEach(function (X) { if (X.caso === W) { R[0] += N.fatores[W] * X.F * X.dir[0]; R[2] += N.fatores[W] * X.F * X.dir[2]; } });
c(m.forcasDesaprumo).forEach(function (X) { if (X.caso === W) { R[0] += N.fatores[W] * X.F * X.dir[0]; R[2] += N.fatores[W] * X.F * X.dir[2]; } });
});
var T = Math.max(Math.abs(R[0]), Math.abs(R[1]), Math.abs(R[2]), 1e-9);
w[N.id] = { somaReacoes: P, somaCargas: R, residuo: [P[0] + R[0], P[1] + R[1], P[2] + R[2]], erroRelativo: Math.max(Math.abs(P[0] + R[0]), Math.abs(P[1] + R[1]), Math.abs(P[2] + R[2])) / T };
var U = 0, V = null; Object.keys(O.desloc || {}).forEach(function (W) { if (O.desloc[W][1] < U) { U = O.desloc[W][1]; V = W; } });
v[N.id] = { tipo: N.tipo, nome: N.nome, fatores: N.fatores, esforcos: O.barras, deslocamentos: O.desloc, reacoes: O.reacoes, envoltoria: h(O), deslocVerticalMax: { no: V, valor: U } };
});
var y = [], z = n.combinacoes.filter(function (N) { return N.tipo === "ELU" && Object.keys(N.fatores).some(function (O) { return /^[WD][+-][XZ]$/.test(O); }); });
var A = l.niveis.length, B = A >= e("gammaZMinAndares", 4);
if (!z.length) q.push("γz não calculado: sem vento nem desaprumo não há forças horizontais na combinação (6118 15.5.3).");
else {
if (!B) q.push("γz: a estrutura tem " + A + " pavimento(s) — a 6118 15.5.3 vale para no mínimo " + e("gammaZMinAndares", 4) + " andares; o valor é informativo.");
var C = l.modelo("reduzida"); C.casos = s.casos;
var D = p.analisar(C, { combinacoes: z.map(function (N) { return { id: N.id, fatores: N.fatores }; }), estacoes: 2 });
if (!D.ok) q.push("γz: análise com rigidez reduzida falhou: " + (D.motivo || "?"));
else z.forEach(function (N) {
var O = D.combinacoes[N.id], P = 0, Q = 0, R = null, S = Object.keys(N.fatores).filter(function (V) { return /^W[+-][XZ]$/.test(V); })[0], T = Object.keys(N.fatores).filter(function (V) { return /^D[+-][XZ]$/.test(V); })[0];
c(m.forcasHorizontais).forEach(function (V) { if (V.caso === S) { P += N.fatores[S] * V.F * (V.y - l.ymin); R = V.dir; } });
c(m.forcasDesaprumo).forEach(function (V) { if (V.caso === T) { P += N.fatores[T] * V.F * (V.y - l.ymin); R = V.dir; } });
l.niveis.forEach(function (V) {
var W = 0, X = m.porNivel[String(Math.round(V.y * 100))];
if (X) Object.keys(N.fatores).forEach(function (Z) { if (X[Z] != null) W += N.fatores[Z] * X[Z]; });
var Y = 0; V.nos.forEach(function (Z) { var _ = O.desloc[Z]; Y += _[0] * R[0] + _[2] * R[2]; }); Y /= V.nos.length;
Q += W * Y;
});
var U = P > 0 ? Q / P : NaN;
y.push({ combinacao: N.id, nome: N.nome, M1: P, dM: Q, gammaZ: U < 1 ? 1 / (1 - U) : Infinity, nosFixos: U < 1 && 1 / (1 - U) <= e("gammaZNosFixosMax", 1.1), aplicavel: B });
});
}
var E = {}, F = e("gammaZNosFixosMax", 1.1), G = e("gammaZTetoProcessoAproximado", f), H = e("gammaZFatorEsforcosHorizontais", g);
var I = y.filter(function (N) { return N.aplicavel !== false && isFinite(N.gammaZ) && N.gammaZ > F + 1e-9 && N.gammaZ <= G + 1e-9; });
if (I.length) {
var J = {}, K = {};
I.forEach(function (N) { K[N.combinacao] = H * N.gammaZ; });
var L = n.combinacoes.filter(function (N) { return K[N.id] != null; }).map(function (N) {
var O = {}; Object.keys(N.fatores).forEach(function (P) { O[P] = /^[WD][+-][XZ]$/.test(P) ? N.fatores[P] * K[N.id] : N.fatores[P]; });
J[N.id] = O; return { id: N.id, fatores: O };
});
var M = p.analisar(s, { combinacoes: L, estacoes: d(o.estacoes, 9) });
if (!M.ok) q.push("γz entre 1,1 e 1,3: a reanálise com a majoração 0,95·γz (15.7.2) falhou (" + (M.motivo || "?") + ") — os pilares NÃO foram majorados e ficam sem cálculo.");
else I.forEach(function (N) {
var O = M.combinacoes[N.combinacao]; if (!O) return;
E[N.combinacao] = { k: K[N.combinacao], gammaZ: N.gammaZ, fatores: J[N.combinacao], esforcos: O.barras };
});
if (M.ok) q.push("γz máximo = " + Math.round(Math.max.apply(null, I.map(function (N) { return N.gammaZ; })) * 1000) / 1000 + " (> 1,1 e ≤ 1,3): nós MÓVEIS — esforços horizontais das combinações ELU de vento/desaprumo majorados por 0,95·γz no dimensionamento dos pilares (6118 15.7.2); vigas e deslocamentos seguem de 1ª ordem.");
}
r.push("Esforços e deslocamentos: análise linear de 1ª ordem, rigidez bruta (Ecs). γz: rigidez reduzida do 15.7.3 (vigas " + e("rigidezVigaAsLinhaDiferente", 0.4) + ", pilares " + e("rigidezPilar", 0.8) + " × Ecs·Ic, 6118:2023 15.7.3 e 15.5.1, sem a majoração opcional de 10 %).");
return { ok: true, resultados: v, gammaZ: y, equilibrio: w, resultadosGz: E, avisos: q, premissas: r, tempoMs: u.tempoMs, nGL: u.nGL };
}
function j(l, m) {
m = m || {};
var n = b("ConcModelo", "./concmodelo.js"), o = b("ConcCargas", "./conccargas.js"), p = b("ConcCombina", "./conccombina.js"), q = b("ConcDadosCalc", "./concdadoscalc.js");
if (!n || !o || !p || !q) return { ok: false, motivo: "módulos do cálculo de concreto ausentes" };
var r = n.montar(l, m); if (!r.ok) return { ok: false, motivo: r.motivo, avisos: r.avisos };
var s = o.gerar(r, l, m); if (!s.ok) return { ok: false, motivo: s.motivo };
var t = p.gerar(s.casos, m); if (!t.ok) return { ok: false, motivo: t.motivo };
var u = i(r, s, t, m); if (!u.ok) return { ok: false, motivo: u.motivo, avisos: r.avisos.concat(s.avisos, u.avisos || []) };
var v = q.semFonte().map(function (w) { return w.chave + " (" + w.item + ")"; });
return { ok: true, rotulo: q.rotulo, modelo: r, cargas: s, combinacoes: t.combinacoes, resultados: u.resultados, resultadosGz: u.resultadosGz, gammaZ: u.gammaZ, equilibrio: u.equilibrio,
avisos: r.avisos.concat(s.avisos, t.avisos, u.avisos), pendencias: r.pendencias.concat(s.pendencias).concat(v.map(function (w) { return "SEM FONTE: " + w; })),
premissas: r.premissas.concat(s.premissas, u.premissas), semFonte: q.semFonte(), tempoMs: u.tempoMs };
}
var k = { rodar: j, resolver: i };
a.ConcAnalise = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
