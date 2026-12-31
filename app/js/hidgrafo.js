/*RA:f6484938084643c1e971b1609db1022c:500b87cfe4903fd075a4738318fb9361*/
(function (a) {
"use strict";
function b(q, r) {
if (a[q]) return a[q];
if (typeof require === "function") { try { return require(r); } catch (s) {} }
return null;
}
function c(q) { return Array.isArray(q) ? q : []; }
function d(q, r) { var s = q.x - r.x, t = q.y - r.y, u = q.z - r.z; return Math.sqrt(s * s + t * t + u * u); }
function e(q, r) { var s = r.x - q.x, t = r.y - q.y, u = r.z - q.z, v = Math.sqrt(s * s + t * t + u * u) || 1; return { x: s / v, y: t / v, z: u / v }; }
var f = { "hid-tg-girafacil": "caixa_sifonada", "hid-tg-ralo-conico": "ralo_seco", "hid-tg-ralo-cilindrico": "ralo_seco", "hid-tg-ralo-quadrado": "ralo_seco", "hid-tg-ralo-articulado": "ralo_seco" };
function g(q, r) {
if (Object.prototype.hasOwnProperty.call(f, q)) return f[q];
var s = b("HidBiblioteca", "./biminstbiblioteca.js");
if (s && s.ehEscritorio(q)) return s.pecaGrafo(q, r);
if (q === "hid-caixa-areia") return "caixa_areia";
if (q === "hid-caixa-inspecao") return "caixa_inspecao";
if (q === "hid-caixa-gordura") return "caixa_gordura";
if (q === "hid-til") return "til";
if (q !== "hid-ralo" && q !== "hid-ralo-linear" && q !== "hid-caixa-sifonada") return null;
var t = b("HidFamilias", "./hidfamilias.js"), u = null, v = null, w = "";
try { u = t && t.porId ? t.porId(q) : null; } catch (x) { u = null; }
if (u) c(u.tipos).forEach(function (x) { if (x.id === r) v = x; });
w = v ? String(v.nome || "") : "";
if (q === "hid-ralo" || q === "hid-ralo-linear") return /sif/i.test(w) ? "ralo_sifonado" : "ralo_seco";
return /seca/i.test(w) ? null : "caixa_sifonada";
}
function h(q, r) {
var s = b("HidBiblioteca", "./biminstbiblioteca.js");
if (s && s.ehEscritorio(q)) return s.dim(q, r);
var t = b("HidFamilias", "./hidfamilias.js"), u = null, v = null;
try { u = t && t.porId ? t.porId(q) : null; } catch (B) { u = null; }
if (u) c(u.tipos).forEach(function (B) { if (B.id === r) v = B; });
var w = (v && v.valores) || {}, x = Number(w.Largura), y = Number(w.DN_saida), z = Number(w.Diametro), A = Number(w.Volume_retencao_L);
if (q === "hid-tg-girafacil") return { corpo: isFinite(z) && z > 0 ? Math.round(z * 1000 / 25) * 25 : null, saida: isFinite(y) && y > 0 ? y : null, diametro_m: isFinite(z) && z > 0 ? z : null, retencao_L: null };
return { corpo: isFinite(x) && x > 0 ? Math.round(x * 1000) : (isFinite(z) && z > 0 ? Math.round(z * 1000) : null), saida: isFinite(y) && y > 0 ? y : null,
diametro_m: isFinite(z) && z > 0 ? z : null, retencao_L: isFinite(A) && A > 0 ? A : null };
}
function i(q, r, s) {
var t = { x: s.x - r.x, y: s.y - r.y, z: s.z - r.z }, u = t.x * t.x + t.y * t.y + t.z * t.z;
if (!(u > 0)) return null;
var v = ((q.x - r.x) * t.x + (q.y - r.y) * t.y + (q.z - r.z) * t.z) / u;
var w = { x: r.x + t.x * v, y: r.y + t.y * v, z: r.z + t.z * v };
return { t: v, d: d(w, q), L: Math.sqrt(u) };
}
function j(q, r) { return { x: q.p1.x + (q.p2.x - q.p1.x) * r, y: q.p1.y + (q.p2.y - q.p1.y) * r, z: q.p1.z + (q.p2.z - q.p1.z) * r }; }
function k(q) {
var r = b("BimInst", "./biminst.js"), s = r ? r.TOL : 0, t = {}, u = [], v = {}; c(q && q.trechos).forEach(function (x) { v[x.id] = x; });
c(q && q.ligacoes).forEach(function (x) { if (x.tipo === "aparelho" && /:mist2?$/.test(String(x.alvo)) && v[x.trecho] && !t[x.trecho]) { t[x.trecho] = 1; u.push(v[x.trecho]); } });
while (u.length) {
var w = u.shift();
c(q.trechos).forEach(function (x) { if (t[x.id] || x.sistema !== w.sistema) return; if ([w.p1, w.p2].some(function (y) { return d(y, x.p1) <= s || d(y, x.p2) <= s; })) { t[x.id] = 1; u.push(x); } });
}
return t;
}
function l(q, r) {
var s = b("BimInst", "./biminst.js"), t = s ? s.TOL : 0, u = {}, v = {}, w = c(q && q.ligacoes).filter(function (x) { return x.tipo === "aparelho" && /:mist2?$/.test(String(x.alvo)); });
if (!w.length) return u;
c(q.trechos).forEach(function (x) { if (r[x.id]) v[x.id] = x; });
c(q.ligacoes).forEach(function (x) {
if (x.tipo !== "aparelho" || !/:af$/.test(String(x.alvo))) return; var y = w.filter(function (G) { return G.famInst === x.famInst; })[0]; if (!y || u[x.famInst]) return;
var z = {}, A = [y.trecho], B = 0, C = 0, D = null, E = v[y.trecho]; if (!E) return; z[y.trecho] = 1;
while (A.length) {
var F = v[A.shift()]; if (!F) continue; C++; B += d(F.p1, F.p2); D = D || w.filter(function (G) { return G.trecho === F.id && G.famInst !== x.famInst; })[0] || null;
Object.keys(v).forEach(function (G) { var H = v[G]; if (!z[G] && [F.p1, F.p2].some(function (I) { return d(I, H.p1) <= t || d(I, H.p2) <= t; })) { z[G] = 1; A.push(G); } });
}
if (D) u[x.famInst] = { ponto: D.famInst, desnivel: D.y - x.y, comprimento: B, material: E.material, dn: E.dn, joelhos: Math.max(0, C - 1), trechos: Object.keys(z) };
});
return u;
}
function m(q, r, s) {
var t = b("BimInst", "./biminst.js"), u = t ? t.TOL : null;
var v = {}; c(s).forEach(function (Y) { v[Y] = 1; });
var w = k(q), x = c(q && q.trechos).filter(function (Y) { return v[Y.sistema] && !w[Y.id]; });
var y = {}, z = {}, A = {}; c(r && r.familias).forEach(function (Y) { y[Y.id] = Y.famId; z[Y.id] = Y.tipoId; A[Y.id] = Y.inst && Y.inst.Uso != null ? String(Y.inst.Uso) : ""; });
var B = [], C = {};
x.forEach(function (Y) { C[Y.id] = [B.length, B.length + 1]; B.push({ t: Y, lado: 0, p: Y.p1 }); B.push({ t: Y, lado: 1, p: Y.p2 }); });
var D = B.map(function (Y, Z) { return Z; }).sort(function (Y, Z) { return B[Y].p.x - B[Z].p.x; });
var E = new Array(B.length), F = [];
D.forEach(function (Y, Z) {
if (E[Y] != null) return;
var _ = F.length; F.push({ pts: [Y] }); E[Y] = _;
for (var $ = Z + 1; $ < D.length; $++) {
var aa = D[$]; if (B[aa].p.x - B[Y].p.x > u) break;
if (E[aa] == null && d(B[Y].p, B[aa].p) <= u) { E[aa] = _; F[_].pts.push(aa); }
}
});
var G = F.map(function (Y, Z) { return Z; });
function H(Y) { while (G[Y] !== Y) { G[Y] = G[G[Y]]; Y = G[Y]; } return Y; }
function I(Y, Z) { var _ = H(Y), $ = H(Z); if (_ !== $) G[$] = _; }
function J(Y, Z) {
var _ = C[Y]; if (!_) return null;
return E[d(B[_[0]].p, Z) <= d(B[_[1]].p, Z) ? _[0] : _[1]];
}
var K = {}, L = {}, M = {}, N = {}, O = {}, P = {}, Q = {};
var R = b("HidPressao", "./hidpressao.js");
c(q && q.ligacoes).forEach(function (Y) {
if (w[Y.trecho]) return;
var Z = J(Y.trecho, Y); if (Z == null) return;
if (Y.tipo === "aparelho" && /:(extravasor|limpeza)$/.test(String(Y.alvo))) return;
var _ = Y.tipo === "aparelho" ? g(y[Y.famInst], z[Y.famInst]) : null;
if (_) { N[Y.famInst] = _; O[Y.famInst] = h(y[Y.famInst], z[Y.famInst]); if (K[Y.famInst] == null) K[Y.famInst] = Z; else I(K[Y.famInst], Z); }
else if (Y.tipo === "peca") { if (K[Y.alvo] == null) K[Y.alvo] = Z; else I(K[Y.alvo], Z); }
else if (Y.tipo === "aparelho" && /:saida2$/.test(String(Y.alvo))) (Q[Y.famInst] = Q[Y.famInst] || []).push(Z);
else if (Y.tipo === "aparelho" && R && R.equipamento(y[Y.famInst])) (P[Y.famInst] = P[Y.famInst] || {})[String(Y.alvo).slice(String(Y.famInst).length + 1)] = Z;
else if (Y.tipo === "aparelho") L[Z] = { conector: Y.alvo, famInst: Y.famInst, famId: y[Y.famInst] || null, tipoId: z[Y.famInst] || null, uso: A[Y.famInst] || "", cid: String(Y.alvo).slice(String(Y.famInst).length + 1), pontoAgua: Y.pontoAgua || null };
else if (Y.tipo === "acessorio") (M[Y.famInst] = M[Y.famInst] || []).push({ no: Z, face: String(Y.alvo).slice(-1) });
});
Object.keys(Q).forEach(function (Y) { var Z = Object.keys(L).filter(function (_) { return L[_].famInst === Y && L[_].cid === "saida"; })[0];
if (Z != null) Q[Y].forEach(function (_) { I(Number(Z), _); }); });
var S = {}, T = [];
function U(Y) { return "n" + H(Y); }
F.forEach(function (Y, Z) {
var _ = U(Z);
if (!S[_]) { S[_] = { id: _, x: 0, y: 0, z: 0, n: 0, arestas: [], aparelho: null, peca: null }; T.push(_); }
var $ = S[_];
Y.pts.forEach(function (aa) { $.x += B[aa].p.x; $.y += B[aa].p.y; $.z += B[aa].p.z; $.n++; });
if (L[Z]) $.aparelho = L[Z];
});
T.forEach(function (Y) { var Z = S[Y]; Z.x /= Z.n; Z.y /= Z.n; Z.z /= Z.n; delete Z.n; });
Object.keys(K).forEach(function (Y) {
var Z = U(K[Y]), _ = c(q.pecas).filter(function (ba) { return ba.id === Y; })[0];
var $ = _ && _.peca === "caixa_inspecao" ? b("HidCI", "./hidcigeo.js") : null, aa = $ && $.dims ? $.dims(_) : null;
if (_ && aa) { S[Z].peca = { id: Y, peca: _.peca, dn: _.dn, tipoCaixa: aa.tipoCaixa, forma: aa.forma, diametro_m: aa.diametro_m != null ? aa.diametro_m : null, lado_m: aa.lado_m != null ? aa.lado_m : null, prof_m: aa.prof_m, dispositivo: !!aa.dispositivo, composicao: aa.composicao || null,
pv: !!aa.pv, chamine_m: aa.pv ? aa.chamine_m : null, chamineAltura_m: aa.pv ? aa.chamineAltura_m : null, balao_m: aa.pv ? aa.balao_m : null }; return; }
S[Z].peca = _ ? { id: Y, peca: _.peca, dn: _.dn } :(N[Y] ? { id: Y, peca: N[Y], dn: null, familia: true, corpo: (O[Y] || {}).corpo, saida: (O[Y] || {}).saida, diametro_m: (O[Y] || {}).diametro_m, retencao_L: (O[Y] || {}).retencao_L } : { id: Y });
});
var V = {}, W = [], X = {};
x.forEach(function (Y) {
var Z = U(E[C[Y.id][0]]), _ = U(E[C[Y.id][1]]);
if (Z === _ && S[Z] && S[Z].peca && S[Z].peca.peca === "caixa_inspecao") { X[Y.id] = []; return; }
var $ = [];
T.forEach(function (ia) {
if (ia === Z || ia === _) return;
var ja = i(S[ia], Y.p1, Y.p2);
if (ja && ja.d <= u && ja.t * ja.L > u && (1 - ja.t) * ja.L > u) $.push({ id: ia, t: ja.t });
});
$.sort(function (ia, ja) { return ia.t - ja.t; });
var aa = [Z].concat($.map(function (ia) { return ia.id; })).concat([_]);
X[Y.id] = [];
for (var ba = 0; ba + 1 < aa.length; ba++) {
var ca = S[aa[ba]], da = S[aa[ba + 1]], ea = aa.length > 2 ? Y.id + "#" + (ba + 1) : String(Y.id);
var fa = ba === 0 ? Y.p1 : j(Y, $[ba - 1].t), ga = ba + 1 === aa.length - 1 ? Y.p2 : j(Y, $[ba].t);
var ha = { id: ea, trecho: Y.id, parte: aa.length > 2 ? ba + 1 : null, tipo: "tubo", a: ca.id, b: da.id, sistema: Y.sistema,
material: Y.material, dn: Y.dn, pa: fa, pb: ga, comprimento: d(fa, ga), desnivel: fa.y - ga.y, vertical: Y.vertical,
inclinacao: Y.inclinacao, aplicacao: Y.aplicacao, redeParte: Y.redeParte || null, dir: e(fa, ga) };
V[ea] = ha; W.push(ea); X[Y.id].push(ea);
ca.arestas.push(ea); da.arestas.push(ea);
}
});
c(q && q.acessorios).forEach(function (Y) {
if (!v[Y.sistema]) return;
if (R && R.fechado(Y.id)) return;
var Z = M[Y.id] || []; if (Z.length !== 2) return;
var _ = S[U(Z[0].no)], $ = S[U(Z[1].no)]; if (!_ || !$ || _ === $) return;
var aa = "ac:" + Y.id;
var ba = Z[0].face === "e" ? Y.a : Y.b, ca = Z[0].face === "e" ? Y.b : Y.a;
V[aa] = { id: aa, trecho: null, acessorio: Y.id, conexao: Y.acessorio, variante: Y.variante || null, tipo: "acessorio", a: _.id, b: $.id, sistema: Y.sistema,
noFaceE: Z[0].face === "e" ? _.id : $.id,
material: Y.material, dn: Y.dn, pa: ba, pb: ca, comprimento: d(ba, ca), desnivel: ba.y - ca.y, vertical: Y.vertical, dir: e(ba, ca) };
W.push(aa); _.arestas.push(aa); $.arestas.push(aa);
});
Object.keys(P).forEach(function (Y) {
var Z = R.equipamento(y[Y]), _ = P[Y]; if (!Z || _[Z.entrada] == null || _[Z.saida] == null) return;
var $ = S[U(_[Z.entrada])], aa = S[U(_[Z.saida])]; if (!$ || !aa || $ === aa) return;
var ba = "eq:" + Y, ca = { x: $.x, y: $.y, z: $.z }, da = { x: aa.x, y: aa.y, z: aa.z };
V[ba] = { id: ba, trecho: null, acessorio: Y, equipamento: { famInst: Y, famId: y[Y], tipoId: z[Y], papel: Z.papel, entrada: $.id, saida: aa.id },
conexao: Z.papel === "passagem" ? "luva" : null, tipo: "bomba", a: $.id, b: aa.id, sistema: c(s)[0] || null, material: null, dn: null,
pa: ca, pb: da, comprimento: 0, desnivel: ca.y - da.y, vertical: false, dir: e(ca, da) };
W.push(ba); $.arestas.push(ba); aa.arestas.push(ba);
});
return { nos: S, ordemN: T, arestas: V, ordemA: W, partes: X, misturas: l(q, w),
outro: function (Y, Z) { return Y.a === Z ? Y.b : Y.a; } };
}
function n(q, r) { var s = -(q.x * r.x + q.y * r.y + q.z * r.z); return Math.acos(Math.max(-1, Math.min(1, s))) * 180 / Math.PI; }
function o(q, r) { return q.a === r ? q.dir : { x: -q.dir.x, y: -q.dir.y, z: -q.dir.z }; }
var p = { VERSAO: 1, montar: m, misturados: k, misturas: l, desvio: n, dirSaindo: o, PECA_DA_FAMILIA: f, pecaDaFamilia: g, dimDaFamilia: h };
a.HidGrafo = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
