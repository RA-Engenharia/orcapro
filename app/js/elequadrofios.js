/*RA:8a3b33efad4d2ee2baa280a7d9bbf8f7:5b9739e5296e45f9d2b0593aa7160330*/
(function (a) {
"use strict";
function b(y, z) { if (a[y]) return a[y]; if (typeof require === "function") { try { return require(z); } catch (A) {} } return null; }
function c(y) { return Array.isArray(y) ? y : []; }
function d(y, z) { var A = +y; return y != null && y !== "" && isFinite(A) ? A : z; }
var e = 17.7, f = { A: "B", B: "C", C: "A" };
function g(y) { if (y && typeof y === "object") return y; try { return JSON.parse(y); } catch (z) { return null; } }
function h(y) { var z = b("EleFiacao3D", "./elefiacao3d.js"); return z && z.diametroCabo ? z.diametroCabo(y).mm : 1.6 * Math.sqrt(y) + 1.4; }
function i(y) {
var z = b("EleTabelas", "./eletabelas.js"), A = [2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95], B; if (!z || !z.iz || !(y > 0)) return null;
for (B = 0; B < A.length; B++) if (z.iz("B1", 3, A[B]) >= y) return A[B];
return null;
}
function j(y, z) {
var A, B = true, C = true; if (!y.length) return null;
for (A = 1; A < y.length; A++) { if (y[A] !== y[0]) B = false; if (z === 3 ? f[y[A - 1]] !== y[A] : z === 2 ? y[A - 1] === y[A] : true) C = false; }
return B ? 1 : C && z > 1 ? z : null;
}
function k(y, z) {
var A = g(z) || {}, B = c(y), C = {}, D = {}, E = [], F = [], G = [], H = [], I = -1, J = [], K = [], L = [], M = null, N = false;
c(A.circuitos).forEach(function (ga) { C[String(ga.id)] = ga; }); c(A.drs).forEach(function (ga) { D[String(ga.id)] = ga; });
var O = Math.max(1, Math.min(3, Math.round(d(A.geral && A.geral.polos, 1)))), P = "ABC".slice(0, O);
function Q(ga, ha, ia, ja, ka, la, ma) { E.push({ f: ga, fase: ha || "", secao: ia, tipo: ja, circuito: ka || null, de: la, para: ma }); }
function R(ga, ha, ia) { return { i: ga, p: ha, lado: ia }; }
function S(ga) { return { barra: ga }; }
function T(ga) {
var ha = C[String(ga.circuito)] || {}, ia = String(ha.fases || "").split("").filter(function (ka) { return f[ka]; }), ja = Math.max(1, ga.polos || 1);
if (ia.length !== ja) { N = true; ia = "ABC".slice(0, ja).split(""); while (ia.length < ja) ia.push("A"); } return ia;
}
B.forEach(function (ga, ha) { if (ga.tipo === "geral") { if (I < 0) I = ha; } else if (ga.tipo === "dps") J.push(ha); else if (ga.tipo === "dr") K.push(ha); });
B.forEach(function (ga, ha) {
if (ga.tipo !== "disj" || ga.circuito == null || ga.circuito === "") { M = null; return; }
var ia = T(ga), ja = ga.dr || "";
if (M && M.dr === ja && M.fileira === ga.fileira && M.fim === ga.coluna && !(ga.In > 63) && !M.grande && j(M.fases.concat(ia), O)) { M.itens.push(ha); M.fases = M.fases.concat(ia); M.fim += ga.modulos; }
else L.push(M = { dr: ja, fileira: ga.fileira, ini: ga.coluna, fim: ga.coluna + ga.modulos, itens: [ha], fases: ia, grande: ga.In > 63 });
M.polo = M.polo || []; ia.forEach(function (ka, la) { M.polo.push({ i: ha, p: la, f: ka }); });
});
function U(ga, ha) { return ga.polo.filter(function (ia) { return ia.f === ha; }); }
function V(ga, ha) { return ga.itens.length > 1 && U(ga, ha).length === 1; }
(function () {
var ga = true; while (ga) {
ga = false; var ha = {}; L.forEach(function (ia) { (ha[ia.dr] = ha[ia.dr] || []).push(ia); });
Object.keys(ha).forEach(function (ia) { "ABC".split("").forEach(function (ja) {
var ka = ga ? [] : ha[ia].filter(function (pa) { return V(pa, ja); }); if (ka.length < 3) return;
ka.sort(function (pa, qa) { return pa.itens.length - qa.itens.length; }); var la = ka[0], ma = L.indexOf(la), na = la.ini, oa = la.itens.map(function (pa) {
var qa = la.polo.filter(function (sa) { return sa.i === pa; }), ra = { dr: la.dr, fileira: la.fileira, ini: na, fim: na + B[pa].modulos, itens: [pa], fases: qa.map(function (sa) { return sa.f; }), grande: la.grande, polo: qa }; na = ra.fim; return ra; });
L.splice.apply(L, [ma, 1].concat(oa)); ga = true;
}); });
}
})();
function W(ga, ha, ia, ja, ka, la) {
var ma = ha, na = ia.filter(function (pa) { return !pa.segue; }), oa = na.slice(0, -1); ia.filter(function (pa) { return pa.segue; }).concat(na.slice(-1)).forEach(function (pa) { Q("F", ga, ja, ka, la, ma, pa.entra); ma = pa.segue; });
oa.forEach(function (pa) { Q("F", ga, ja, ka, la, ha, pa.entra); });
}
function X(ga, ha) { var ia = U(ga, ha), ja = ia[0], ka = ia[ia.length - 1]; return ja ? { i: ja.i, p: ja.p, entra: R(ja.i, ja.p, "C"), segue: V(ga, ha) ? null : R(ka.i, ka.p, "C") } : null; }
L.forEach(function (ga) { if (ga.itens.length > 1) F.push({ fileira: ga.fileira, coluna: ga.ini, modulos: ga.fim - ga.ini, fases: j(ga.fases, O), sequencia: ga.fases.join(""), itens: ga.itens, dr: ga.dr }); });
var Y = A.alimentador || {}, Z = d(Y.secao, 0) || i(d(A.geral && A.geral.In, 0)) || 10, _ = d(Y.pe, 0) || (Z <= 16 ? Z : Z <= 35 ? 16 : Z / 2), $ = I >= 0 ? d(B[I].In, 0) : 0, aa = i($) || Z;
if (I >= 0) P.split("").forEach(function (ga, ha) { Q("F", ga, Z, "entrada", null, { entrada: 1 }, R(I, ha, "C")); });
Q("N", "", Z, "entrada", null, { entrada: 1 }, S("N")); Q("PE", "", _, "entrada", null, { entrada: 1 }, S("PE"));
function ba(ga) { var ha = D[String(B[ga].etiqueta)] || {}, ia = String(ha.fases || "").split("").filter(function (la) { return f[la]; }), ja = B[ga].polos >= 4 ? 3 : 2;
if (!ia.length) { var ka = C[String(c(ha.circuitos)[0])]; ia = String(ka && ka.fases || "A").split("").filter(function (la) { return f[la]; }); if (!ia.length) ia = ["A"]; }
return { com: ja === 3 || ia.length < 2, fases: ja === 3 ? P.split("") : ia.slice(0, 2) }; }
P.split("").forEach(function (ga, ha) {
var ia = I >= 0 ? R(I, ha, "B") : { entrada: 1 }, ja = [];
function ka(la, ma) { ja.push({ i: la, p: ma, entra: R(la, ma, "C"), segue: R(la, ma, "C") }); }
if (J[ha] != null) ka(J[ha], 0);
K.forEach(function (la) { var ma = ba(la), na = ma.fases.indexOf(ga); if (na >= 0) ka(la, na + (ma.com ? 1 : 0)); });
L.forEach(function (la) { if (la.dr) return; var ma = X(la, ga); if (ma) ja.push(ma); });
ja.sort(function (la, ma) { return la.i - ma.i || la.p - ma.p; }); W(ga, ia, ja, I >= 0 ? aa : Z, "ponte", null);
});
if (J.length) {
var ca = A.dps && A.dps.classe === "I", da = ca ? 16 : 4, ea = J.length;
if (ea > O) Q("N", "", ca ? 16 : 6, "dps", null, S("N"), R(J[O], 0, "C"));
J.forEach(function (ga, ha) { if (ha + 1 < ea) Q("PE", "", da, "dps", null, R(ga, 0, "B"), R(J[ha + 1], 0, "B")); }); Q("PE", "", da, "dps", null, R(J[ea - 1], 0, "B"), S("PE"));
}
var fa = {};
K.forEach(function (ga) {
var ha = String(B[ga].etiqueta), ia = ba(ga), ja = i(d(B[ga].In, 25)) || 10, ka = L.filter(function (ma) { return String(ma.dr) === ha; });
if (ia.com) {
var la = 0; ka.forEach(function (ma) { ma.itens.forEach(function (na) { if (T(B[na]).length < 2) la++; }); });
Q("N", "", ja, "dr", ha, S("N"), R(ga, 0, "C")); if (la) { G.push({ dr: ha, item: ga, furos: la + 1 }); fa[ha] = "N:" + ha; Q("N", "", ja, "dr", ha, R(ga, 0, "B"), S("N:" + ha)); }
}
ia.fases.forEach(function (ma, na) { W(ma, R(ga, na + (ia.com ? 1 : 0), "B"), ka.map(function (oa) { return X(oa, ma); }).filter(Boolean), ja, "grupo", ha); });
if (!ka.length) H.push(ha + ": os circuitos deste DR não couberam no quadro.");
});
B.forEach(function (ga, ha) {
if (ga.tipo !== "disj" || ga.circuito == null || ga.circuito === "") return;
var ia = C[String(ga.circuito)] || {}, ja = d(ia.secao, 0) || 2.5, ka = T(ga), la = String(ga.circuito), ma = { circuito: la };
ka.forEach(function (na, oa) { Q("F", na, ja, "saida", la, R(ha, oa, "B"), ma); if (ka.length > 1) E[E.length - 1].dupla = true; });
if (ka.length < 2) Q("N", "", ja, "saida", la, S(ga.dr && fa[ga.dr] || "N"), ma);
Q("PE", "", ja <= 16 ? ja : ja <= 35 ? 16 : ja / 2, "saida", la, S("PE"), ma);
});
if (N) H.push("O projeto não informa a fase de todos os circuitos: o pente saiu como se estivessem na sequência.");
return { fios: E, pentes: F, barrasDR: G, secaoGeral: aa, fases: O, avisos: H };
}
function l(y) { var z = Math.max(1, Math.floor((y - 24.5 - 12.9) / 4.4) + 1), A = [], B; for (B = 0; B < z; B++) A.push(-y / 2 + 12 + B * 4.4); A.push(y / 2 - 19, y / 2 - 12.5); return A; }
function m(y) { var z = [63, 77, 133, 184], A; for (A = 0; A < z.length; A++) if (l(z[A]).length >= y) return z[A]; return 184; }
function n(y, z, A, B) {
var C = c(A), D = z.cap, E = z.zd + 26, F = z.zb - 5, G = z.bh / 2 - z.t, H = z.bh / 2 + 4, I = [], J = y.avisos.slice(), K = [], L = [], M = [], N = {};
function O(Xa) { return d(Xa.dim && Xa.dim.Ht, 0.08) * 500; }
function P(Xa, Ya) { var Za = Math.max(1, Xa.polos || 1), _a = Xa.In > 63 && Xa.dim && Xa.dim.W ? Xa.dim.W * 1000 : Xa.modulos * e; return (-D / 2 + Xa.coluna + Xa.modulos / 2) * e + (Ya - (Za - 1) / 2) * _a / Za; }
var Q = z.y.map(function (Xa, Ya) { var Za = 40; C.forEach(function (_a) { if (_a.fileira === Ya && _a.tipo !== "reserva") Za = Math.max(Za, O(_a)); }); return Za; });
function R(Xa) { return z.y[Xa] - Q[Xa]; }
function S(Xa) { var Ya = C[Xa.i]; return { x: P(Ya, Xa.p), y: z.y[Ya.fileira] + (Xa.lado === "C" ? 1 : -1) * (Math.min(O(Ya), 40.4) - 5), z: E, r: Ya.fileira, c: Xa.lado === "C" ? 1 : -1 }; }
function T(Xa, Ya) { var Za = [], _a = null; Ya.forEach(function ($a) { if (!_a || Math.abs($a[0] - _a[0]) + Math.abs($a[1] - _a[1]) + Math.abs($a[2] - _a[2]) > 0.05) Za.push(_a = $a); }); Xa.pts = Za; Xa.d = h(Xa.secao); K.push(Xa); }
var U = y.fios.filter(function (Xa) { return Xa.tipo === "saida"; }), V = 3.4; U.forEach(function (Xa) { V = Math.max(V, h(Xa.secao)); }); var W = V + 0.5, X = 12;
var Y = z.ct + 8, Z = z.bw / 2 - z.t - 1, _ = Z - Y >= 28, $ = _ && y.barrasDR.length > 0, aa = _ ? Y + ($ ? 14 : 0) : D * e / 2 + 2,
ba = Math.max(2, Math.floor((Z - aa) / W)), ca = (Z - aa) / ba, da = Math.max(1, Math.floor(ba * 0.45));
if (ca < 3.4) { I.push("faixa"); }
var ea = B.vert && !_ ? B.z + 22 : 6, fa = _ ? 27 : Math.max(24, ea);
var ga = z.y.length, ha = {}, ia = 1, ja = {};
U.forEach(function (Xa) { if (Xa.f !== "F") return; var Ya = S(Xa.de), Za = Ya.x < 0 ? -1 : 1, _a = Za + "|" + Ya.r; Xa._b = Ya; Xa._l = Za; (ha[_a] = ha[_a] || []).push(Xa); });
Object.keys(ha).forEach(function (Xa) { var Ya = ha[Xa]; Ya.sort(function (Za, _a) { return Math.abs(_a._b.x) - Math.abs(Za._b.x); }); Ya.forEach(function (Za, _a) { Za._j = _a; Za._faixa = _a % da; Za._sub = Math.floor(_a / da); ia = Math.max(ia, Za._sub + 1); }); });
var ka = Math.min(W, (F - fa) / Math.max(1, ga * ia - 1 || 1)); if (ka < 3) I.push("camada");
function la(Xa, Ya) { return Math.min(F, fa + ((ga - 1 - Xa) * ia + Ya) * ka); }
var ma = { "-1": [], "1": [] };
U.forEach(function (Xa) { if (Xa.f !== "F" || ja[Xa.circuito]) return; ja[Xa.circuito] = { l: Xa._l, k: Xa._faixa * -1000 + Xa._b.r * 10 + Xa._sub, r: Xa._b.r }; ma[Xa._l].push(Xa.circuito); });
var na = Object.keys(ja).length, oa = 4, pa = z.bw / 2 - z.t - 16; while (Math.ceil(ma[-1].length / oa) + Math.ceil(ma[1].length / oa) + 1 > Math.floor(2 * pa / 26)) oa++;
var qa = Math.ceil(ma[-1].length / oa), ra = Math.ceil(ma[1].length / oa), sa = qa + ra + 1, ta = sa > 1 ? Math.min(46, 2 * pa / (sa - 1)) : 0, ua = z.D / 2;
function va(Xa) { return (Xa - (sa - 1) / 2) * ta; }
var wa = va(qa), xa = 10.5; M.push({ x: wa, y: z.bh / 2, z: ua, r: 15, alimentador: true });
[-1, 1].forEach(function (Xa) {
ma[Xa].sort(function (Ya, Za) { return ja[Ya].k - ja[Za].k; });
ma[Xa].forEach(function (Ya, Za) { var _a = Math.floor(Za / oa), $a = Math.min(oa, ma[Xa].length - _a * oa), ab = ja[Ya], bb = Xa < 0 ? _a : sa - 1 - _a; ab.x0 = va(bb); ab.n = $a; ab.e = Xa < 0 ? Za % oa : $a - 1 - Za % oa; if (Za % oa === 0) M.push({ x: ab.x0, y: z.bh / 2, z: ua, r: xa + (oa > 4 ? 2 : 0), circuitos: ma[Xa].slice(Za, Za + oa) }); });
});
function ya(Xa, Ya) { var Za = ja[Xa.circuito], _a = Za.n > 1 ? (Za.e - (Za.n - 1) / 2) * (13 / (Za.n - 1)) : 0; return { x: Za.x0 + _a + (Xa.f === "F" ? (Ya ? 1.8 : -0.6) : Xa.f === "N" ? 1.6 : -2.2), z: ua + (Xa.f === "F" ? 5 - (Ya ? 2 : 0) : Xa.f === "N" ? 0 : -5) }; }
var za = z.y[0] + Q[0], Aa = G - za;
function Ba(Xa) { return Math.min(G - 3, za + Aa * 0.42 + Xa * Math.min(W, Aa * 0.5 / ba)); }
var Ca = F - (z.zd + 44) >= ia * 3.4, Da = {};
U.forEach(function (Xa) {
if (Xa.f !== "F") return; var Ya = Xa._b, Za = Ya.r, _a = Xa._l, $a = (Za + 1 < ga ? R(Za) - z.y[Za + 1] - Q[Za + 1] : R(Za) + G) - X - 3, ab = 1; Object.keys(ha).forEach(function (jb) { if (+jb.split("|")[1] === Za) ab = Math.max(ab, ha[jb].length); });
var bb = Math.min(W, Math.max(2.2, ($a - (Za + 1 < ga && !Ca ? 13 : 0)) / ab)), cb = R(Za) - X - 3 - Xa._j * bb, db = _a * (aa + (Xa._faixa + 0.5) * ca), eb = la(Za, Xa._sub), fb = (Ca ? z.zd + 44 : E + 3) + Xa._sub * (Ca ? Math.min(W, (F - z.zd - 44) / Math.max(1, ia - 1)) : Math.min(W, (F - E - 3) / Math.max(1, ia - 1))), gb = Da[Xa.circuito] ? 1 : 0, hb = ya(Xa, gb), ib = Ba(Xa._faixa); Da[Xa.circuito] = 1;
T(Xa, [[Ya.x, Ya.y, E], [Ya.x, R(Za) - 4, E], [Ya.x, R(Za) - X, fb], [Ya.x, cb, fb], [db, cb, fb], [db, cb + 14, eb], [db, ib, eb], [hb.x, ib, Math.max(eb, hb.z)], [hb.x, G - 1, hb.z], [hb.x, H, hb.z]]);
Xa.faixa = { lado: _a, x: db, z: eb, y0: cb + 14, y1: ib };
});
var Ea = {}, Fa = [];
function Ga(Xa, Ya) { var Za = l(Ya.L), _a = Ya.vert ? Za.slice().reverse() : Za; Ea[Xa] = { b: Ya, livres: _a.map(function ($a) { return Ya.vert ? [Ya.x, Ya.y + $a] : [Ya.x + $a, Ya.y]; }) }; }
Ga("N", { L: B.N, vert: B.vert, x: -B.x, y: B.y, z: B.z }); Ga("PE", { L: B.T, vert: B.vert, x: B.x, y: B.y, z: B.z });
var Ha = {}, Ia = [], Ja = -D * e / 2;
y.barrasDR.forEach(function (Xa) {
var Ya = C[Xa.item], Za = Ya.fileira, _a = m(Xa.furos), $a = P(Ya, 0) < 0 ? -1 : 1, ab;
if (_) {
if (Ha[$a + "|" + Za] >= 1 && !(Ha[-$a + "|" + Za] >= 1)) $a = -$a; var bb = Ha[$a + "|" + Za] || 0; Ha[$a + "|" + Za] = bb + 1; if (bb > 1) I.push("barra do DR");
ab = { L: _a, vert: 1, x: $a * (Y + 7), y: z.y[Za] + (bb ? (bb % 2 ? -1 : 1) * (_a + 2) : 0), z: z.t, l: $a };
} else {
var cb = Ia[Ia.length - 1]; if (!cb || cb.x + _a > -Ja) Ia.push(cb = { x: Ja, k: Ia.length }); ab = { L: _a, vert: 0, x: cb.x + _a / 2, y: G - 20 - cb.k * 20, z: z.t, l: cb.x + _a / 2 < 0 ? -1 : 1 }; cb.x += _a + 5; if (ab.y < za + 22) I.push("barra do DR em cima");
}
ab.dr = Xa.dr; Fa.push(ab); Ga("N:" + Xa.dr, ab);
});
function Ka(Xa, Ya) { var Za = Ea[Xa], _a = Za && (Ya ? Za.livres.shift() : Za.livres.pop()); if (!_a) { I.push("furo da barra"); _a = Za ? [Za.b.x, Za.b.y] : [0, 0]; } return { x: _a[0], y: _a[1], z: (Za ? Za.b.z : 0) + 9.8, vert: Za && Za.b.vert, l: Za && Za.b.x < 0 ? -1 : 1, topo: Za && !Za.b.vert && Za.b.y > za }; }
var La = { "-1": 0, "1": 0 }, Ma = ba - da; void La;
function Na(Xa, Ya, Za) {
var _a = ya(Xa, 0), $a = Ea[Ya].b, ab = Ka(Ya, true), bb = ab.l;
if (ab.topo) { T(Xa, [[ab.x, ab.y, ab.z], [ab.x, ab.y + 7, ab.z], [_a.x, Math.min(G - 2, ab.y + 9), _a.z], [_a.x, G - 1, _a.z], [_a.x, H, _a.z]]); return; }
var cb = Za, db = cb % Ma, eb = Math.floor(cb / Ma), fb = Ya !== "N" && Ya !== "PE", gb = bb * (fb ? aa + (da + db + 0.5) * ca : Z - (db + 0.5) * ca), hb = fb ? 9 : Math.max(fa, Math.min(ab.z, F)), ib = Math.min(W, Math.max(1.2, (F - hb) / Math.max(1, Math.ceil($a.usos / Ma) - 1 || 1)));
var jb = Math.min(F, hb + eb * ib + (fb ? (ga - 1 - $a.r || 0) * 0 : 0)), kb = Ba(da + db);
if (!$a.vert) { T(Xa, [[ab.x, ab.y, ab.z], [ab.x, ab.y + 8, ab.z], [ab.x, ab.y + 8, jb], [gb, ab.y + 8, jb], [gb, kb, jb], [_a.x, kb, _a.z], [_a.x, G - 1, _a.z], [_a.x, H, _a.z]]); }
else T(Xa, [[ab.x, ab.y, ab.z], [(ab.x + gb) / 2, ab.y, ab.z], [gb, ab.y + 2, jb], [gb, kb, jb], [_a.x, kb, _a.z], [_a.x, G - 1, _a.z], [_a.x, H, _a.z]]);
Xa.faixa = { lado: bb, x: gb, z: jb, y0: ab.y + 4, y1: kb };
}
var Oa = y.fios.filter(function (Xa) { return Xa.f !== "F" && Xa.tipo !== "saida"; }), Pa = {};
Oa.forEach(function (Xa) { ["de", "para"].forEach(function (Ya) { var Za = Xa[Ya]; if (Za && Za.barra && Ea[Za.barra]) Pa[Xa.tipo + "|" + Ya + "|" + (Xa.circuito || "") + "|" + Za.barra] = Ka(Za.barra, Xa.tipo === "entrada"); }); });
Object.keys(Ea).forEach(function (Xa) {
var Ya = Ea[Xa].b.x < 0 ? -1 : 1, Za = U.filter(function (_a) { return _a.f !== "F" && _a.de.barra === Xa; }); Ea[Xa].b.usos = Za.length;
Za.sort(function (_a, $a) { return (ya(_a, 0).x - ya($a, 0).x) * -Ya; }); if (Ya > 0) Za.reverse();
if (Ya > 0) Za.sort(function (_a, $a) { return ya($a, 0).x - ya(_a, 0).x; }); else Za.sort(function (_a, $a) { return ya(_a, 0).x - ya($a, 0).x; });
Za.forEach(function (_a, $a) { Na(_a, Xa, $a); });
});
var Qa = {}, Ra = 0;
function Sa(Xa, Ya, Za, _a, $a) {
var ab = Math.min(Ya, Za) - _a - 1, bb = Math.max(Ya, Za) + _a + 1, cb = Qa[Xa] = Qa[Xa] || [], db, eb, fb, gb = Math.max(_a, 5) + 0.4;
for (db = E - 4 - _a / 2; db > z.t + _a / 2; db -= gb) { fb = true; for (eb = 0; eb < cb.length; eb++) if (Math.abs(cb[eb].z - db) < (cb[eb].d + _a) / 2 && ab < cb[eb].b && bb > cb[eb].a) { fb = false; break; } if (fb) { if (!$a) cb.push({ z: db, d: _a, a: ab, b: bb }); return db; } }
if ($a) return null; Ra++; return Math.max(z.t + _a / 2, db + gb);
}
function Ta(Xa, Ya) { return Xa < ga ? z.y[Xa] + Q[Xa] + Math.max(6, Ya / 2 + 2) : R(ga - 1) - Math.max(X, Ya + 3); }
function Ua(Xa, Ya, Za) {
var _a = h(Xa.secao), $a = z.t + _a / 2 + 0.6, ab = Ya.c > 0 ? Ya.r : Ya.r + 1, bb = Za.c > 0 ? Za.r : Za.r + 1, cb = [[Ya.x, Ya.y, Ya.z]], db = Ta(ab, _a), eb, fb, gb = Za.c > 0 ? 5 : 0;
if (bb !== ab && Sa(bb, Ya.x, Za.x, _a, true) != null) {
fb = Sa(bb, Ya.x, Za.x, _a); cb.push([Ya.x, db, Ya.z], [Ya.x, db, $a], [Ya.x, Ta(bb, _a), $a], [Ya.x, Ta(bb, _a), fb], [Za.x, Ta(bb, _a), fb]); db = Ta(bb, _a);
} else {
fb = Sa(ab, Ya.x, Za.x, _a); cb.push([Ya.x, db, Ya.z], [Ya.x, db, fb], [Za.x, db, fb]);
if (bb !== ab) { eb = Ta(bb, _a); cb.push([Za.x, db, $a], [Za.x, eb, $a]); db = eb; }
}
cb.push([Za.x, db, Za.z - gb], [Za.x, Za.y, Za.z - gb]); T(Xa, cb);
}
function Va(Xa, Ya, Za, _a) {
var $a = h(Xa.secao), ab = Za.c > 0 ? Za.r : Za.r + 1, bb = Ta(ab, $a), cb = _ && Math.abs(Ya.x) < Y + 12, db, eb;
if (cb) { db = Sa(ab, Ya.l * Y, Za.x, $a); eb = [[Ya.x, Ya.y, Ya.z], [Ya.l * (Y - 1), Ya.y, Ya.z], [Ya.l * (Y - 1), bb, Ya.z], [Ya.l * (Y - 1), bb, db], [Za.x, bb, db]]; }
else if (Ya.topo) { db = Sa("t" + ab, Ya.x, Za.x, $a); var fb = Ya.l * (aa + (da - 0.5) * ca); eb = [[Ya.x, Ya.y, Ya.z], [Ya.x, Ya.y - 8, Ya.z], [fb, Ya.y - 8, z.t + $a / 2 + 1], [fb, bb, z.t + $a / 2 + 1], [Za.x, bb, z.t + $a / 2 + 1]]; void db; }
else { db = Math.min(F, E + 8 + ia * W); eb = Ya.vert ? [[Ya.x, Ya.y, Ya.z], [Ya.l * (Z - 3), Ya.y, db], [Ya.l * (Z - 3), bb, db], [Za.x, bb, db]] : [[Ya.x, Ya.y, Ya.z], [Ya.x, Ya.y + 8, Ya.z], [Ya.x, Ya.y + 8, db], [Ya.l * (Z - 3), Ya.y + 8, db], [Ya.l * (Z - 3), bb, db], [Za.x, bb, db]]; }
eb.push([Za.x, bb, Za.z], [Za.x, Za.y, Za.z]); T(Xa, _a ? eb : eb.reverse());
}
y.fios.forEach(function (Xa) {
if (Xa.tipo === "saida") return; var Ya = h(Xa.secao), Za, _a, $a;
if (Xa.tipo === "entrada") {
if (Xa.f === "F" && Xa.para.i != null) { _a = S(Xa.para); $a = [wa + (Xa.para.p - 1) * Ya * 0.95, ua + 4]; T(Xa, [[$a[0], H, $a[1]], [$a[0], G - 2, $a[1]], [_a.x, Math.max(za + 5, G - 9), Math.max(E, $a[1])], [_a.x, _a.y + 8, E], [_a.x, _a.y, E]]); return; }
Za = Pa["entrada|para||" + Xa.para.barra]; $a = [wa + (Xa.f === "N" ? -1 : 1) * Ya * 0.6, ua - 7]; var ab = Za.l * (Za.vert ? Z - Ya / 2 : Z - Ya / 2), bb = G - Ya / 2 - 1;
T(Xa, Za.vert ? [[$a[0], H, $a[1]], [$a[0], bb, $a[1]], [ab, bb, F - 1], [ab, Za.y + 6, F - 1], [Za.x - Za.l * 2, Za.y, Za.z]] : [[$a[0], H, $a[1]], [$a[0], bb, $a[1]], [ab, bb, F - 1], [ab, Za.y + 9, F - 1], [Za.x, Za.y + 9, Za.z], [Za.x, Za.y, Za.z]]); return;
}
if (Xa.de.i != null && Xa.para.i != null) { Ua(Xa, S(Xa.de), S(Xa.para)); return; }
if (Xa.de.barra) Va(Xa, Pa[Xa.tipo + "|de|" + (Xa.circuito || "") + "|" + Xa.de.barra], S(Xa.para), true);
else if (Xa.para.barra) Va(Xa, Pa[Xa.tipo + "|para|" + (Xa.circuito || "") + "|" + Xa.para.barra], S(Xa.de), false);
});
var Wa = C.filter(function (Xa) { return Xa.tipo === "disj" && Xa.circuito != null && Xa.circuito !== ""; }).map(function (Xa) { return { x: (-D / 2 + Xa.coluna + Xa.modulos / 2) * e, y: z.y[Xa.fileira] - Q[Xa.fileira] - 4.4, z: F + 2, w: Xa.modulos * e - 3, h: 8 - 1.8, t: String(Xa.circuito).replace(/^C(?=\d)/, ""), circuito: String(Xa.circuito) }; });
[-1, 1].forEach(function (Xa) {
var Ya = K.filter(function (Za) { return Za.faixa && Za.faixa.lado === Xa; }); if (!Ya.length) return;
z.y.forEach(function (Za) {
var _a = Ya.filter(function (ab) { return ab.faixa.y0 < Za - 4 && ab.faixa.y1 > Za + 4; }), $a = [9e9, 9e9, -9e9, -9e9]; if (_a.length < 3) return;
_a.forEach(function (ab) { $a = [Math.min($a[0], ab.faixa.x - ab.d / 2), Math.min($a[1], ab.faixa.z - ab.d / 2), Math.max($a[2], ab.faixa.x + ab.d / 2), Math.max($a[3], ab.faixa.z + ab.d / 2)]; }); L.push({ y: Za, x0: $a[0], z0: $a[1], x1: $a[2], z1: $a[3], n: _a.length });
});
});
void N; void La; void na; if (Ra > 1) I.push("corredor");
if (I.some(function (Xa) { return Xa !== "corredor"; })) J.push("A fiação deste quadro fica apertada: prefira um quadro com mais espaço nas laterais.");
return { fios: K, pentes: y.pentes, barrasDR: Fa, etiquetas: Wa, entradas: M, presilhas: L, apertado: I.length ? I : null, avisos: J, secaoGeral: y.secaoGeral, zT: E };
}
function o(y) {
var z = []; y.fios.forEach(function (A) {
var B = v(A.pts, q(A), 2), C = A.tipo === "saida" ? String(A.circuito).replace(/^C(?=\d)/, "") + (A.f === "F" && A.dupla ? A.fase : "") : A.tipo === "dr" ? "N" + String(A.circuito).replace(/\D/g, "") : A.f === "F" ? A.fase : A.f === "N" ? "N" : "T";
if (A.tipo !== "entrada") z.push({ fio: A, pos: B, dentro: A.tipo === "saida" && A.f !== "F" ? 4 : 5, secao: A.secao, texto: C });
if (A.tipo !== "saida") z.push({ fio: A, pos: B.slice().reverse(), dentro: 5, secao: A.secao, texto: C });
}); return z;
}
function p(y) {
var z = b("EleTerminais", "./eleterminais.js"), A = {}, B = {}, C = 0; if (!z) return null;
o(y).forEach(function (E) {
var F = z.tubular(E.secao), G = z.anilha(E.fio.d); if (F) (A[F.secao] = A[F.secao] || { secao: F.secao, cor: F.cor, codigo: F.codigo, n: 0 }).n++; else C++;
if (G) (B[G.codigo] = B[G.codigo] || { codigo: G.codigo, ordem: G.max, n: 0 }).n += String(E.texto).length; else C++;
});
function D(E, F) { return Object.keys(E).map(function (G) { return E[G]; }).sort(function (G, H) { return G[F] - H[F]; }); }
return { terminais: D(A, "secao"), anilhas: D(B, "ordem"), semFicha: C };
}
function q(y) { return y.tipo === "saida" ? 10 : Math.max(6, y.d * 1.5); }
function r(y, z, A) {
var B = [], C = 0, D; for (D = 1; D < y.length; D++) {
var E = y[D - 1], F = y[D], G = Math.sqrt(Math.pow(F[0] - E[0], 2) + Math.pow(F[1] - E[1], 2) + Math.pow(F[2] - E[2], 2)); if (G < 1e-6) continue;
function em(H) { return [E[0] + (F[0] - E[0]) * H, E[1] + (F[1] - E[1]) * H, E[2] + (F[2] - E[2]) * H]; }
if (!B.length && z >= C && z <= C + G) B.push(em((z - C) / G)); else if (B.length && C < A && C > z) B.push(E);
if (B.length && A <= C + G) { B.push(em((A - C) / G)); return B; } C += G;
} if (B.length) B.push(y[y.length - 1]); return B;
}
var s = { F: "isolação vermelha", N: "isolação azul", PE: "isolação verde" };
function t(y, z) {
var A = {}, B = [], C = b("EleTerminais", "./eleterminais.js"), D = b("HidPecaFoto", "./hidpecafoto.js"), E = b("EleFotoDin", "./elefotodin.js"), F = [];
function G(J, K) { var L = J + "|" + K; if (!A[L]) { A[L] = { material: J, nome: K, v: [], f: [], simples: { v: [], f: [] } }; B.push(L); } return A[L]; }
function H(J, K) { var L = J.v.length / 3, M; for (M = 0; M < K.v.length; M++) J.v.push(K.v[M]); for (M = 0; M < K.f.length; M++) J.f.push(K.f[M] + L); }
function I(J, K, L) {
var M = w(J, K, L, 1, 0.1), N = M.v.length / 3, O, P; [0, N - L].forEach(function (Q, R) { P = [0, 0, 0]; for (O = 0; O < L * 3; O++) P[O % 3] += M.v[Q * 3 + O] / L; M.v.push(P[0], P[1], P[2]); var S = M.v.length / 3 - 1; for (O = 0; O < L; O++) if (R) M.f.push(S, Q + O, Q + (O + 1) % L); else M.f.push(S, Q + (O + 1) % L, Q + O); }); return M;
}
y.fios.forEach(function (J) { var K = G(s[J.f], J.f === "F" ? "Fios de fase" : J.f === "N" ? "Fios de neutro" : "Fios de terra"), L = q(J); H(K, w(J.pts, J.d, J.d > 6 ? 8 : 6, J.tipo === "saida" ? 3 : 2, L)); H(K.simples, w(J.pts, J.d, 3, 1, L)); });
o(y).forEach(function (J) {
var K = C && C.tubular ? C.tubular(J.secao) : null, L = Math.max(J.fio.d + 0.9, K ? K.D : 0), M = K ? K.luva : 6 + J.fio.d * 0.6, N = J.dentro + 0.2, O = C && C.anilha(J.fio.d) || { l: 6, D: J.fio.d + 1.8 }, P, Q = String(J.texto).split("");
H(G(K ? K.material : "isolação azul", "Terminais tubulares"), I(r(J.pos, N, N + M), L, 8)); N += M + 0.4;
if (!Q.length) return; var R = r(J.pos, N, N + 0.1), S = r(J.pos, N + O.l * Q.length - 0.1, N + O.l * Q.length); if (R.length < 2 || S.length < 2) return;
var T = S[1][0] - R[0][0], U = S[1][1] - R[0][1], V = Math.abs(U) >= Math.abs(T) ? U > 0 : T < 0; if (V) Q.reverse();
for (P = 0; P < Q.length; P++) {
var W = r(J.pos, N + P * O.l + 0.1, N + (P + 1) * O.l - 0.1), X = W[Math.floor(W.length / 2)]; if (W.length < 2) continue; if (W.length === 2) X = [0, 1, 2].map(function (Z) { return (W[0][Z] + W[1][Z]) / 2; });
var Y = C ? C.corDe(Q[P], z && z.anilha === "cores") : { material: "anilha amarela", letra: "borracha preta" }; H(G(Y.material, "Anilhas dos circuitos"), I(W, O.D, 8)); if (E && D) F.push([Q[P], X, O.D / 2 + 0.12, O.l, Y.letra]);
}
});
["borracha preta", "isolação branca"].forEach(function (J) { var K = F.filter(function (N) { return N[4] === J; }); if (!K.length) return; var L = D.Bruta(); K.forEach(function (N) { E.texto(L, N[0], 0, 0, Math.min(2.5, N[3] * 0.82), function (O, P) { return [N[1][0] + O, N[1][1] + P, N[1][2] + N[2]]; }, { alinha: "centro", peso: 0.17 }); }); var M = G(J, "Números das anilhas"); L.v.forEach(function (N) { M.v.push(N[0] / 1000, N[1] / 1000, N[2] / 1000); }); L.f.forEach(function (N) { M.f.push(N[0], N[1], N[2]); }); });
y.presilhas.forEach(function (J) { var K = 0.6, L = J.x0 - K, M = J.x1 + K, N = J.z0 - K, O = J.z1 + K, P = J.y; H(G("plástico branco", "Presilhas"), w([[L, P, (N + O) / 2], [L, P, O], [M, P, O], [M, P, N], [L, P, N], [L, P, (N + O) / 2]], 2.2, 4, 1, 2)); });
return B.map(function (J) { return A[J]; });
}
function u(y, z, A, B) { return n(k(z, A), y, z, B); }
function v(y, z, A) {
var B = [y[0]], C, D; function E(Q, R) { return [Q[0] - R[0], Q[1] - R[1], Q[2] - R[2]]; } function F(Q) { return Math.sqrt(Q[0] * Q[0] + Q[1] * Q[1] + Q[2] * Q[2]); }
for (C = 1; C < y.length - 1; C++) {
var G = y[C], H = E(y[C - 1], G), I = E(y[C + 1], G), J = F(H), K = F(I), L = Math.min(z, J * 0.48, K * 0.48); if (!(L > 0.05)) { continue; }
var M = [G[0] + H[0] / J * L, G[1] + H[1] / J * L, G[2] + H[2] / J * L], N = [G[0] + I[0] / K * L, G[1] + I[1] / K * L, G[2] + I[2] / K * L];
for (D = 0; D <= A; D++) { var O = D / A, P = 1 - O; B.push([0, 1, 2].map(function (Q) { return P * P * M[Q] + 2 * P * O * G[Q] + O * O * N[Q]; })); }
}
B.push(y[y.length - 1]); return B;
}
function w(y, z, A, B, C) {
var D = v(y, C || Math.max(5, z * 1.6), B || 2), E = A || 6, F = [], G = [], H, I, J = null, K = z / 2;
function L(X) { var Y = Math.sqrt(X[0] * X[0] + X[1] * X[1] + X[2] * X[2]) || 1; return [X[0] / Y, X[1] / Y, X[2] / Y]; }
function M(X, Y) { return [X[1] * Y[2] - X[2] * Y[1], X[2] * Y[0] - X[0] * Y[2], X[0] * Y[1] - X[1] * Y[0]]; }
for (H = 0; H < D.length; H++) {
var N = D[Math.max(0, H - 1)], O = D[Math.min(D.length - 1, H + 1)], P = L([O[0] - N[0], O[1] - N[1], O[2] - N[2]]);
if (!J) J = Math.abs(P[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
var Q = L(M(P, J)), R = M(Q, P); J = R;
for (I = 0; I < E; I++) { var S = 2 * Math.PI * I / E, T = Math.cos(S) * K, U = Math.sin(S) * K; F.push((D[H][0] + Q[0] * T + R[0] * U) / 1000, (D[H][1] + Q[1] * T + R[1] * U) / 1000, (D[H][2] + Q[2] * T + R[2] * U) / 1000); }
if (H) for (I = 0; I < E; I++) { var V = (H - 1) * E + I, W = (H - 1) * E + (I + 1) % E; G.push(V, V + E, W, W, V + E, W + E); }
}
return { v: F, f: G };
}
var x = { VERSAO: 1, ligar: k, tracar: n, calcular: u, tubo: w, curvar: v, pontas: o, lista: p, trecho: r, malhas: t, pentePara: j, secaoPara: i, furosDe: l, barraPara: m };
a.EleQuadroFios = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
