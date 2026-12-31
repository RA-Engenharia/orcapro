/*RA:389504e4e4b900e3fadc5e3094bf5874:50b891a52a8320fb76ed524b79acc687*/
(function (a) {
"use strict";
function b(u, v) { if (a[u]) return a[u]; if (typeof require === "function") { try { return require(v); } catch (w) { return null; } } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d(u) { return Array.isArray(u) ? u : []; }
function e(u, v) { var w = Number(u); return isFinite(w) ? w : v; }
function f(u) { return Math.round(u * 10000) / 10000; }
function g(u, v) { var w = u.x - v.x, x = u.y - v.y, y = u.z - v.z; return Math.sqrt(w * w + x * x + y * y); }
function h(u) { return String(Math.round(u * 1000) / 10).replace(".", ","); }
var i = 1e-6;
var j = {
alcance: 0.35,
alcanceMarca: 2,
tuboMin: 0.05,
reto: 0.98,
cruzado: 0.1,
furoAltura: 0.01,
furoFora: 0.05
};
var k = /^(ra-caixa-dagua|hid-caixa-dagua|hid-reservatorio-tanque|hid-cisterna)$/;
var l = { saida: { parte: "saida", nome: "saída" }, entrada: { parte: "alimentacao", nome: "entrada" }, extravasor: { parte: "extravasor", nome: "extravasor", furo: true }, limpeza: { parte: "limpeza", nome: "limpeza", furo: true } };
function m(u) { return d(u && u.instalacoes && u.instalacoes.trechos).filter(function (v) { return v && v.p1 && v.p2; }); }
function n(u) { var v = []; (function w(x) { d(x).forEach(function (y) { if (!y) return; if (y.op === "lote") w(y.ops); else v.push(y); }); })(u); return v; }
function o(u, v) { var w = null; try { w = c().rede(u, v); } catch (x) { w = null; } return d(w && w.acessorios).reduce(function (x, y) { return x.concat(d(y.conectores)); }, []); }
function p(u) {
var v = c(), w = u && u.estado, x = []; if (!v || !w) return x;
var y = e(v.TOL, 0.02), z = m(w).filter(function (B) { return B.sistema === "agua_fria"; });
if (!z.length) return x;
var A = v.conectoresDoEstado(w, u.avaliarFam).concat(o(w, u.avaliarFam));
d(w.familias).forEach(function (B) {
if (!B || !k.test(String(B.famId))) return;
var C = String(B.id), D = { caixa: C, saidas: [], furos: [] }, E = A.filter(function (H) { return String(H.famInst) === C; });
var F = E.filter(function (H) { return v.cidDoPonto(H.id) === "saida"; })[0], G = F ? Math.hypot(F.x - e(B.x, 0), F.z - e(B.z, 0)) : 0;
Object.keys(l).forEach(function (H) {
var I = E.filter(function (M) { return v.cidDoPonto(M.id) === H; })[0], J = l[H]; if (!I) return;
var K = "bar-" + C + "-" + J.parte + "-", L = null;
if (z.some(function (M) { return ["p1", "p2"].some(function (N) { var O = g(M[N], I); return O <= y && !A.some(function (P) { return P !== I && g(P, M[N]) < O - i; }); }); })) return;
z.forEach(function (M) {
var N = String(M.id).indexOf(K) === 0;
["p1", "p2"].forEach(function (O) {
var P = M[O], Q = g(P, I); if (Q > (N ? j.alcanceMarca : j.alcance)) return;
if (!N && (J.furo || Math.hypot(P.x - e(B.x, 0), P.z - e(B.z, 0)) > G + y || Math.abs(P.y - I.y) > y)) return;
if (z.some(function (T) { return T !== M && (g(T.p1, P) <= y || g(T.p2, P) <= y); })) return;
if (A.some(function (T) { return g(T, P) <= y; })) return;
var R = Math.hypot(P.x - e(B.x, 0), P.z - e(B.z, 0)), S = Math.hypot(M[O === "p1" ? "p2" : "p1"].x - e(B.x, 0), M[O === "p1" ? "p2" : "p1"].z - e(B.z, 0));
if (J.furo && R > S + i) return;
if (!L || Q < L.dist) L = { porta: H, trecho: String(M.id), ponta: O, de: { x: P.x, y: P.y, z: P.z }, para: { x: I.x, y: I.y, z: I.z }, dist: Q };
});
});
if (L) (J.furo ? D.furos : D.saidas).push(L);
});
if (D.saidas.length || D.furos.length) x.push(D);
});
return x;
}
function q(u, v, w, x, y, z, A) {
var B = Math.sqrt(x.x * x.x + x.y * x.y + x.z * x.z), C = {}, D = {}, E = {}, F = [], G = null;
function H(Y, Z) { return Y + "|" + Z; }
function I(Y) { var Z = []; v.forEach(function (_) { ["p1", "p2"].forEach(function ($) { if (g(u[_][$], Y) <= z) Z.push({ id: _, q: $ }); }); }); return Z; }
function J(Y) { return Y === "p1" ? "p2" : "p1"; }
function K(Y) { var Z = g(Y.p1, Y.p2); return Z > i ? Math.abs((Y.p2.x - Y.p1.x) * x.x + (Y.p2.y - Y.p1.y) * x.y + (Y.p2.z - Y.p1.z) * x.z) / (Z * B) : 0; }
function L(Y, Z, _) { var $ = H(Y, Z); if (C[$]) return; C[$] = 1; F.push({ id: Y, q: Z, cabeca: _ }); }
I(w).forEach(function (Y) { L(Y.id, Y.q, true); });
while (F.length && !G) {
var M = F.shift(), N = u[M.id], O = N[M.q];
var P = I(O); P.forEach(function (Y) { L(Y.id, Y.q, M.cabeca && P.length <= 2); });
d(y[H(M.id, M.q)]).forEach(function (Y) {
if (Y.preso) { G = "o tubo " + M.id + " está preso em " + Y.peca; return; }
E[Y.peca] = 1; Y.outras.forEach(function (Z) { L(Z.id, Z.q, M.cabeca); });
});
if (G || D[M.id]) continue; D[M.id] = 1;
var Q = g(N.p1, N.p2); if (!(Q > i)) { L(M.id, J(M.q), M.cabeca); continue; }
var R = K(N), S = v.some(function (Y) { return Y !== M.id && ["p1", "p2"].some(function (Z) { return r(u[Y][Z], N, z); }); });
if (R >= j.reto && !M.cabeca) {
if (S) { G = "há um tê no meio do tubo " + M.id; continue; }
var T = J(M.q), U = (N[M.q].x - N[T].x) * x.x + (N[M.q].y - N[T].y) * x.y + (N[M.q].z - N[T].z) * x.z;
if (A && U < 0 && Q - B < j.tuboMin && I(N[T]).length === 1 && !d(y[H(M.id, T)]).length) L(M.id, T, false);
continue;
}
if (R > j.cruzado && R < j.reto) { G = "o tubo " + M.id + " está em ângulo com a saída da caixa"; continue; }
L(M.id, J(M.q), M.cabeca && R >= j.reto);
if (S) v.forEach(function (Y) { if (Y !== M.id) ["p1", "p2"].forEach(function (Z) { if (r(u[Y][Z], N, z)) L(Y, Z, false); }); });
}
if (G) return { ok: false, motivo: G };
var V = null;
Object.keys(C).forEach(function (Y) {
var Z = Y.lastIndexOf("|"), _ = Y.slice(0, Z), $ = Y.slice(Z + 1), aa = u[_][$];
v.forEach(function (ba) { if (V || ba === _ || C[H(ba, "p1")] || C[H(ba, "p2")]) return; if (r(aa, u[ba], z)) { if (K(u[ba]) < j.reto) V = "o tubo " + _ + " nasce num tê do tubo " + ba + ", que não anda"; } });
});
if (V) return { ok: false, motivo: V };
var W = {};
Object.keys(C).forEach(function (Y) { var Z = Y.lastIndexOf("|"), _ = Y.slice(0, Z), $ = Y.slice(Z + 1); if (!W[_]) W[_] = { p1: u[_].p1, p2: u[_].p2 }; u[_][$] = { x: f(u[_][$].x + x.x), y: f(u[_][$].y + x.y), z: f(u[_][$].z + x.z) }; });
var X = null;
Object.keys(W).forEach(function (Y) {
var Z = W[Y], _ = g(Z.p1, Z.p2), $ = u[Y], aa = g($.p1, $.p2), ba = (Z.p2.x - Z.p1.x) * ($.p2.x - $.p1.x) + (Z.p2.y - Z.p1.y) * ($.p2.y - $.p1.y) + (Z.p2.z - Z.p1.z) * ($.p2.z - $.p1.z);
if (aa < _ - i && (ba <= 0 || aa < j.tuboMin)) X = "o tubo " + Y + " não tem comprimento para encurtar " + h(B) + " cm";
});
return X ? { ok: false, motivo: X } : { ok: true, mudou: Object.keys(W), pecas: Object.keys(E) };
}
function r(u, v, w) {
var x = v.p2.x - v.p1.x, y = v.p2.y - v.p1.y, z = v.p2.z - v.p1.z, A = x * x + y * y + z * z; if (!(A > i)) return false;
var B = ((u.x - v.p1.x) * x + (u.y - v.p1.y) * y + (u.z - v.p1.z) * z) / A, C = Math.sqrt(A); if (B * C <= w || (1 - B) * C <= w) return false;
return g(u, { x: v.p1.x + x * B, y: v.p1.y + y * B, z: v.p1.z + z * B }) <= w;
}
function s(u, v) {
var w = c(), x = u && u.estado, y = p(u).filter(function (_) { return _.caixa === String(v); })[0], z = e(w && w.TOL, 0.02);
if (!w || !x) return { ok: false, motivo: "sem o modelo" };
if (!y) return { ok: false, motivo: "a caixa " + v + " está ligada: nada a consertar" };
var A = d(x.familias).filter(function (_) { return String(_.id) === y.caixa; })[0], B = {}, C = {}, D = [], E = [], F = [], G = [], H = {}, I = {};
m(x).forEach(function (_) { if (_.sistema !== "agua_fria") return; var $ = String(_.id); B[$] = { p1: _.p1, p2: _.p2 }; C[$] = _; D.push($); });
var J = {}, K = {}, L = {}; n(u.ops).forEach(function (_) { if (_.op === "acessorio") L[String(_.id)] = _; else if (_.op === "apagar") delete L[String(_.id)]; });
var M = null; try { M = w.rede(x, u.avaliarFam); } catch (_) { M = null; }
d(M && M.ligacoes).forEach(function (_) {
var $ = B[String(_.trecho)]; if (!$ || _.famInst == null) return;
if (String(_.famInst) === y.caixa && y.saidas.some(function (ba) { return ba.porta === w.cidDoPonto(_.alvo); })) return;
var aa = g($.p1, _) <= g($.p2, _) ? "p1" : "p2"; if (g($[aa], _) > z) return;
(K[String(_.famInst)] = K[String(_.famInst)] || []).push({ id: String(_.trecho), q: aa });
});
Object.keys(K).forEach(function (_) {
var $ = K[_]; $.forEach(function (aa) { (J[aa.id + "|" + aa.q] = J[aa.id + "|" + aa.q] || []).push({ peca: _, preso: !L[_], outras: $.filter(function (ba) { return ba !== aa; }) }); });
});
Object.keys(L).forEach(function (_) {
var $ = L[_], aa = e($.comprimento, 0) / 2 + z, ba = []; D.forEach(function (ca) { if (ca !== String($.trecho) && ca !== String($.novoId)) return; ["p1", "p2"].forEach(function (da) { if (g(B[ca][da], { x: e($.x, 0), y: e($.y, 0), z: e($.z, 0) }) <= aa) ba.push({ id: ca, q: da }); }); });
ba.forEach(function (ca) { var da = ca.id + "|" + ca.q; J[da] = d(J[da]).filter(function (ea) { return ea.peca !== _; }); J[da].push({ peca: _, preso: false, outras: ba.filter(function (ea) { return ea !== ca; }) }); });
});
var N = [], O = [];
y.furos.forEach(function (_) { (A && A.inst && A.inst["Y_" + _.porta] != null ? N : O).push(_); });
y.saidas.concat(N).forEach(function (_) {
var $ = {}; D.forEach(function (oa) { $[oa] = { p1: B[oa].p1, p2: B[oa].p2 }; });
function aa() { D.forEach(function (oa) { B[oa] = $[oa]; }); }
function ba(oa) {
var pa = { ruim: null, mud: {}, pcs: {} }, qa = { x: _.de.x, y: _.de.y, z: _.de.z };
oa.forEach(function (ra) {
if (pa.ruim) return; var sa = q(B, D, qa, ra, J, z, !!l[_.porta].furo); if (!sa.ok) { pa.ruim = sa.motivo; return; }
qa = { x: qa.x + ra.x, y: qa.y + ra.y, z: qa.z + ra.z }; sa.mudou.forEach(function (ta) { pa.mud[ta] = 1; }); sa.pecas.forEach(function (ta) { var ua = pa.pcs[ta] = pa.pcs[ta] || { x: 0, y: 0, z: 0 }; ua.x += ra.x; ua.y += ra.y; ua.z += ra.z; });
});
if (pa.ruim) aa(); return pa;
}
var ca = { x: _.para.x - _.de.x, y: _.para.y - _.de.y, z: _.para.z - _.de.z }, da = ["x", "z", "y"].filter(function (oa) { return Math.abs(ca[oa]) > 1e-4; });
var ea = ba([ca]); if (ea.ruim && da.length > 1) { var fa = ba(da.map(function (oa) { var pa = { x: 0, y: 0, z: 0 }; pa[oa] = ca[oa]; return pa; })); if (!fa.ruim) ea = fa; }
var ga = ea.ruim, ha = ea.mud, ia = ea.pcs;
if (!ga) {
var ja = b("HidConflito", "./hidconflito.js");
if (ja && ja.entreTubos) {
var ka = { instalacoes: { trechos: d(x.instalacoes.trechos).map(function (oa) { var pa = B[String(oa.id)]; if (!pa || !ha[String(oa.id)]) return oa; var qa = {}; Object.keys(oa).forEach(function (ra) { qa[ra] = oa[ra]; }); qa.p1 = pa.p1; qa.p2 = pa.p2; return qa; }) } };
var la = ja.entreTubos(ka, { novos: ha, rede: { ligacoes: [] } }) || [], ma = ja.entreTubos(x, { novos: ha, rede: { ligacoes: [] } }) || [];
var na = la.filter(function (oa) { return !ma.some(function (pa) { return String(pa.a.id) + String(pa.b.id) === String(oa.a.id) + String(oa.b.id); }); })[0];
if (na) ga = "o tubo " + na.a.id + " entraria no tubo " + na.b.id;
}
}
if (ga) { aa(); if (l[_.porta].furo && Math.abs(ca.y) <= j.furoAltura) { O.push(_); return; } G.push({ porta: _.porta, motivo: ga }); return; }
Object.keys(ha).forEach(function (oa) { H[oa] = 1; }); Object.keys(ia).forEach(function (oa) { I[oa] = ia[oa]; });
F.push((_.porta === "extravasor" ? "o " : "a ") + l[_.porta].nome + " da caixa " + y.caixa + ": a ponta de " + _.trecho + " anda " + h(_.dist) + " cm até o ponto da caixa, com " + (Object.keys(ha).length - 1) + " tubo(s) preso(s) a ela; nenhum DN muda");
});
var P = {};
function Q(_, $, aa) {
var ba = b("HidCriterios", "./hidcriterios.js"), ca = ba && ba.corrigir, da = ca && ca._int && ca._int.opTrecho ? ca._int.opTrecho(C[_], $, aa, { ops: u.ops }) : w.opDoTrecho(C[_]);
da.p1 = { x: f($.x), y: f($.y), z: f($.z) }; da.p2 = { x: f(aa.x), y: f(aa.y), z: f(aa.z) }; return da;
}
Object.keys(I).forEach(function (_) {
var $ = L[_], aa = $ && B[String($.trecho)], ba = $ && B[String($.novoId)]; if (!$ || !aa || !ba) return;
var ca = I[_], da = {}; Object.keys($).forEach(function (ea) { da[ea] = $[ea]; }); ["x", "y", "z"].forEach(function (ea) { da[ea] = f(e($[ea], 0) + ca[ea]); });
E.push({ op: "apagar", id: String($.novoId) }, { op: "apagar", id: String(_) }, Q(String($.trecho), aa.p1, ba.p2), da); P[String($.trecho)] = 1; P[String($.novoId)] = 1;
});
Object.keys(H).forEach(function (_) { if (!P[_]) E.push(Q(_, B[_].p1, B[_].p2)); });
var R = {}, S = [];
if (O.length && A) {
var T = null; try { T = u.avaliarFam(A.famId, A.tipoId, A.inst || {}); } catch (_) { T = null; }
var U = (T && T.valores) || {}, V = e(A.inst && A.inst.y != null ? A.inst.y : A.y, 0), W = e(A.rotY, 0), X = Math.max(e(U.Diametro, 0), e(U.Diametro_corpo, 0)) / 2;
O.forEach(function (_) {
var $ = _.porta === "extravasor" ? "extravasor" : "limpeza", aa = C[_.trecho], ba = _.de.x - e(A.x, 0), ca = _.de.z - e(A.z, 0), da = Math.hypot(ba, ca);
if (U["Ad_" + $] === undefined) { G.push({ porta: _.porta, motivo: "esta família de caixa não guarda a posição do furo" }); return; }
if (!(X > 0) || Math.abs(da - X) > j.furoFora + e(aa.dn, 0) / 2000) { G.push({ porta: _.porta, motivo: "a ponta de " + _.trecho + " está a " + h(Math.abs(da - X)) + " cm da parede da caixa" }); return; }
var ea = Math.atan2(-ca, ba) - W; while (ea > Math.PI) ea -= 2 * Math.PI; while (ea <= -Math.PI) ea += 2 * Math.PI;
R["Ad_" + $] = e(aa.dn, 0); R["Ang_" + $] = f(ea); R["Y_" + $] = f(_.de.y - V); S.push(l[_.porta].nome + " DN " + aa.dn);
});
if (S.length) { E.push({ op: "instancia", id: y.caixa, inst: R }); H[y.caixa] = 1; F.push("o furo da caixa " + y.caixa + " passa para onde o tubo já está (" + S.join(" e ") + "): nenhum tubo se move"); }
}
var Y = E.filter(function (_) { return _.op === "apagar"; }).map(function (_) { return String(_.id); }), Z = {}; E.forEach(function (_) { if (_.op === "acessorio") { Z[String(_.id)] = 1; Z[String(_.novoId)] = 1; } });
Y = Y.filter(function (_) { return !Z[_]; });
if (!E.length) return { ok: false, restam: G, motivo: G.map(function (_) { return l[_.porta].nome + ": " + _.motivo; }).join("; ") + ". Use Montar barrilete para refazer as ligações desta caixa (mostra a prévia antes)." };
return { ok: true, ops: E, texto: "caixa " + y.caixa + " religada: " + F.join("; "), textos: F, mudados: Object.keys(H), apagados: Y, restam: G, analise: y };
}
var t = { VERSAO: 1, GEO: j, PORTAS: l, analisar: p, propor: s };
a.HidCaixaReligar = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
