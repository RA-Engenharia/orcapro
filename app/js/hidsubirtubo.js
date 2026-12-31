/*RA:ccdd2376fa29889623370d3ddab57f65:4da3134f91b23e2209dd5e845c429af7*/
(function (a) {
"use strict";
function b(y, z) {
if (a[y]) return a[y];
if (typeof require === "function") { try { return require(z); } catch (A) {} }
return null;
}
function c() { return b("BimInst", "./biminst.js"); }
function d(y) { return Array.isArray(y) ? y : []; }
function e(y, z) { if (y === null || y === undefined || y === "") return z; var A = Number(y); return isFinite(A) ? A : z; }
function f(y) { return Math.round(y * 10000) / 10000; }
function g(y) { return String(Math.round(Math.abs(y) * 1000) / 10).replace(".", ","); }
function h(y) { return (Math.round(y * 10) / 10).toFixed(1); }
function i(y, z) { var A = y.x - z.x, B = y.y - z.y, C = y.z - z.z; return Math.sqrt(A * A + B * B + C * C); }
var j = 5;
var k = 0.05;
var l = 400;
var m = 80;
var n = 0.001;
var o = { esgoto: 1, pluvial: 1 };
var p = { eletrica: 1, ar: 1, frigorigeno: 1, bandeja: 1 };
var q = ["comprimento", "comprimentoH", "desnivel", "inclinacao", "vertical", "diametro", "avisos", "aplicacaoAuto"];
function r(y, z, A) {
var B = { op: "trecho" };
Object.keys(y).forEach(function (C) { if (q.indexOf(C) < 0 && y[C] !== undefined) B[C] = JSON.parse(JSON.stringify(y[C])); });
B.p1 = { x: z.x, y: z.y, z: z.z }; B.p2 = { x: A.x, y: A.y, z: A.z };
if (y.aplicacaoAuto) delete B.aplicacao;
return B;
}
function s(y, z) { return { ok: false, erro: y, ops: [], desfazer: [], avisos: d(z), ids: [], resumo: null, mensagem: y }; }
function t(y, z, A, B) {
var C = A.x - z.x, D = A.y - z.y, E = A.z - z.z, F = C * C + D * D + E * E; if (!(F > 0)) return false;
var G = ((y.x - z.x) * C + (y.y - z.y) * D + (y.z - z.z) * E) / F, H = Math.sqrt(F);
if (G * H <= B || (1 - G) * H <= B) return false;
return i({ x: z.x + C * G, y: z.y + D * G, z: z.z + E * G }, y) <= B;
}
function u(y) {
if (!y || !/^(curva|joelho)90/.test(String(y.tipo))) return 0;
var z = b("HidGeo", "./biminstgeo.js"); if (!z || !z.cotasConexao) return 0;
try { var A = z.cotasConexao(y.material, y.tipo, Math.round(e(y.dn, 0))); return A && A.z > 0 ? A.z / 1000 : 0; } catch (B) { return 0; }
}
function v(y, z, A, B) {
B = B || {};
var C = c(); if (!C) return s("O motor das instalações não está carregado.");
var D = String(z == null ? "" : z).replace(/^edit:/, ""), E = C.TOL || 0.02;
A = Number(A);
if (!isFinite(A) || Math.abs(A) < 1e-6) return s("Informe quanto subir ou descer (em cm).");
var F = (y && y.instalacoes) || {}, G = d(F.trechos), H = {};
G.forEach(function (Ob) { H[Ob.id] = Ob; });
var I = H[D];
if (!I) return s("Tubo " + D + " não encontrado nas instalações.");
if (p[I.sistema]) return s("Subir trecho vale para os tubos do hidrossanitário (o " + D + " é de " + ((C.SISTEMAS[I.sistema] || {}).nome || I.sistema) + ").");
if (I.vertical) return s("O tubo " + D + " é vertical: selecione o ramal horizontal ligado a ele para subir ou descer o trecho.");
var J = A > 0 ? "subir" : "descer", K = [];
var L = e(B.minVertical, k);
var M = [], N = {};
function O(Ob) { return Math.floor(Ob / (E * 2)); }
function P(Ob, Pb, Qb) { return Ob + "," + Pb + "," + Qb; }
function Q(Ob, Pb, Qb) {
var Rb = O(Ob.x), Sb = O(Ob.y), Tb = O(Ob.z);
for (var Ub = -1; Ub <= 1; Ub++) for (var Vb = -1; Vb <= 1; Vb++) for (var Wb = -1; Wb <= 1; Wb++) {
var Xb = N[P(Rb + Ub, Sb + Vb, Tb + Wb)]; if (!Xb) continue;
for (var Yb = 0; Yb < Xb.length; Yb++) if (M[Xb[Yb]].sis === Pb && i(M[Xb[Yb]].P, Ob) <= E) return Xb[Yb];
}
if (!Qb) return -1;
var Zb = M.length; M.push({ P: { x: Ob.x, y: Ob.y, z: Ob.z }, sis: Pb, itens: [], fixo: null });
var _b = P(Rb, Sb, Tb); (N[_b] = N[_b] || []).push(Zb);
return Zb;
}
var R = {};
G.forEach(function (Ob) {
var Pb = Q(Ob.p1, Ob.sistema, true), Qb = Q(Ob.p2, Ob.sistema, true);
R[Ob.id] = [Pb, Qb]; M[Pb].itens.push({ tipo: "t", id: Ob.id, lado: 0 }); M[Qb].itens.push({ tipo: "t", id: Ob.id, lado: 1 });
});
var S = {}, T = {};
d(F.acessorios).forEach(function (Ob) {
if (!Ob || !Ob.a || !Ob.b) return;
S[Ob.id] = Ob;
var Pb = Q(Ob.a, Ob.sistema, true), Qb = Q(Ob.b, Ob.sistema, true);
T[Ob.id] = [Pb, Qb]; M[Pb].itens.push({ tipo: "a", id: Ob.id }); M[Qb].itens.push({ tipo: "a", id: Ob.id });
if (Ob.vertical) {
var Rb = "o registro " + Ob.id + " (na vertical)";
if (!M[Pb].fixo) M[Pb].fixo = Rb; if (!M[Qb].fixo) M[Qb].fixo = Rb;
}
});
var U = null;
try { U = C.rede(y, B.avaliarFam); } catch (Ob) { U = null; K.push("A rede de conexões não pôde ser lida: conferi só a geometria."); }
function V(Ob, Pb, Qb, Rb) { var Sb = Q(Ob, Pb, false); if (Sb >= 0 && !M[Sb].fixo) { M[Sb].fixo = Qb; if (Rb && o[Pb]) M[Sb].pivo = true; } }
if (U) {
var W = {}; d(U.pecas).forEach(function (Ob) { W[Ob.id] = Ob; });
d(U.ligacoes).forEach(function (Ob) {
var Pb = H[Ob.trecho]; if (!Pb) return;
if (Ob.tipo === "peca") {
var Qb = W[Ob.alvo], Rb = Qb && C.PECAS[Qb.peca] ? C.PECAS[Qb.peca].nome.toLowerCase() : "peça";
V(Ob, Pb.sistema, "a " + Rb + " " + Ob.alvo, true);
} else if (Ob.tipo === "aparelho") {
var Sb = d(y && y.familias).filter(function (Tb) { return String(Tb.id) === String(Ob.famInst); })[0];
V(Ob, Pb.sistema, "o ponto do aparelho " + Ob.famInst + (Sb && Sb.famId ? " (" + Sb.famId + ")" : ""), !!(Sb && /caixa|ralo/i.test(String(Sb.famId))));
}
});
}
G.forEach(function (Ob) {
if (Ob.continua === "p1" || Ob.continua === "ambos") { var Pb = R[Ob.id][0]; if (!M[Pb].fixo) M[Pb].fixo = "a espera de rede (o tubo " + Ob.id + " continua fora do modelo)"; }
if (Ob.continua === "p2" || Ob.continua === "ambos") { var Qb = R[Ob.id][1]; if (!M[Qb].fixo) M[Qb].fixo = "a espera de rede (o tubo " + Ob.id + " continua fora do modelo)"; }
});
var X = {}, Y = {}, Z = {}, _ = [], $ = null, aa = 0, ba = {};
function ca(Ob) { if (!$) $ = Ob; }
function da(Ob, Pb, Qb) {
if ($ || X[Ob]) return;
if (M[Ob].fixo && M[Ob].pivo && !Qb) { ba[Ob] = M[Ob].fixo; return; }
if (M[Ob].fixo) { ca("o trecho " + (Pb ? Pb + " " : "") + "chega em " + M[Ob].fixo + " (ponto fixo): " + J + " mudaria a ligação com ele — nada foi movido"); return; }
X[Ob] = 1; _.push(Ob);
}
function ea(Ob) {
if ($ || Y[Ob]) return;
if (++aa > (B.limite || l)) { ca("o trecho arrasta mais de " + (B.limite || l) + " tubos: confira se não há um laço ou se o ramal não é a rede inteira"); return; }
Y[Ob] = 1; da(R[Ob][0], Ob); da(R[Ob][1], Ob);
}
function fa(Ob) { if ($ || Z[Ob]) return; Z[Ob] = 1; da(T[Ob][0], Ob); da(T[Ob][1], Ob); }
function ga(Ob, Pb) {
if (!U) return 0;
var Qb = d(U.conexoes).filter(function (Rb) { return Rb.sistema === Pb.sistema && d(Rb.ramos).indexOf(Pb.id) >= 0 && i(Rb, M[Ob].P) <= E; })[0];
return u(Qb);
}
function ha(Ob) { return Math.max(L, ga(R[Ob.id][0], Ob) + ga(R[Ob.id][1], Ob)); }
var ia = [];
ea(D);
for (var ja = 0; ja < m && !$; ja++) {
var ka = false, la = Object.keys(X).length + Object.keys(Y).length + Object.keys(Z).length;
while (_.length && !$) {
var ma = _.shift();
M[ma].itens.forEach(function (Ob) {
if (Ob.tipo === "t") { if (!H[Ob.id].vertical) ea(Ob.id); }
else if (S[Ob.id] && !S[Ob.id].vertical) fa(Ob.id);
});
}
if ($) break;
Object.keys(X).forEach(function (Ob) {
var Pb = Number(Ob), Qb = M[Pb].P;
G.forEach(function (Rb) {
if ($ || Rb.sistema !== M[Pb].sis || R[Rb.id][0] === Pb || R[Rb.id][1] === Pb) return;
if (!t(Qb, Rb.p1, Rb.p2, E)) return;
if (Rb.vertical) { if (ia.indexOf(Rb.id + "|" + Pb) < 0) ia.push(Rb.id + "|" + Pb); }
else ea(Rb.id);
});
});
Object.keys(Y).forEach(function (Ob) {
var Pb = H[Ob];
for (var Qb = 0; Qb < M.length && !$; Qb++) {
if (X[Qb] || M[Qb].sis !== Pb.sistema || R[Ob][0] === Qb || R[Ob][1] === Qb) continue;
if (t(M[Qb].P, Pb.p1, Pb.p2, E)) da(Qb, Ob, true);
}
});
G.forEach(function (Ob) {
if ($ || !Ob.vertical) return;
var Pb = R[Ob.id][0], Qb = R[Ob.id][1], Rb = !!X[Pb], Sb = !!X[Qb];
if (Rb === Sb || Pb === Qb) return;
var Tb = Rb ? Ob.p1 : Ob.p2, Ub = Rb ? Ob.p2 : Ob.p1, Vb = Rb ? Qb : Pb, Wb = Tb.y >= Ub.y ? 1 : -1;
var Xb = (Tb.y + A - Ub.y) * Wb, Yb = ha(Ob);
if (Xb >= Yb - 1e-9) return;
if (M[Vb].fixo) {
ca("a vertical " + Ob.id + " ficaria com " + g(Math.max(Xb, 0)) + " cm (o mínimo é " + g(Yb) + " cm) e do outro lado dela está " + M[Vb].fixo + " (ponto fixo): " + J + " mudaria a ligação com ele — nada foi movido");
return;
}
da(Vb, Ob.id);
});
var na = Object.keys(X).length + Object.keys(Y).length + Object.keys(Z).length;
ka = na !== la || _.length > 0;
if (!ka) break;
if (ja === m - 1) ca("a propagação não terminou em " + m + " passos (laço?)");
}
if ($) return s($.charAt(0).toUpperCase() + $.slice(1) + ".", K);
var oa = Object.keys(ba), pa = {}, qa = null, ra = null;
if (oa.length >= 1) {
var sa = [D], ta = D, ua = 0, va = null;
function sai(Ob, Pb) {
var Qb = null;
M[Ob].itens.forEach(function (Rb) {
if (Qb || Rb.tipo !== "t" || Pb.indexOf(Rb.id) >= 0 || !(Y[Rb.id] || (H[Rb.id].vertical && X[R[Rb.id][0]] && X[R[Rb.id][1]]))) return;
var Sb = H[Rb.id], Tb = Sb.vertical ? (Sb.p1.y >= Sb.p2.y ? 0 : 1) : 0;
if (R[Rb.id][Tb] === Ob) Qb = Rb.id;
});
return Qb;
}
var wa = R[D][0] === undefined ? null : R[D][1];
while (wa !== null && ua++ < l) {
if (ba[wa]) { va = wa; break; }
var xa = sai(wa, sa); if (xa === null) break;
sa.push(xa); wa = R[xa][0] === wa ? R[xa][1] : R[xa][0];
}
if (va === null && oa.length === 1) va = Number(oa[0]);
if (va === null) return s("O trecho chega em " + oa.map(function (Ob) { return ba[Ob]; }).join(" e em ") + " (pontos fixos): não achei a caixa de jusante para girar em torno dela — " + J + " mudaria a ligação — nada foi movido.", K);
ra = va;
var ya = R[D][0], za = D, Aa = 0;
while (ya !== null && Aa++ < l) {
if (ba[ya] && ya !== ra) return s("O trecho chega em " + ba[ya] + " e em " + ba[ra] + " (pontos fixos nas duas pontas): " + J + " mudaria a ligação com um deles — nada foi movido.", K);
var Ba = M[ya].itens.filter(function (Ob) { return !(Ob.tipo === "t" && Ob.id === za); });
if (Ba.length !== 1 || Ba[0].tipo !== "t" || !(Y[Ba[0].id] || H[Ba[0].id].vertical)) break;
za = Ba[0].id; ya = R[za][0] === ya ? R[za][1] : R[za][0];
}
sa.forEach(function (Ob) {
[R[Ob][0], R[Ob][1]].forEach(function (Pb) { if (ba[Pb] && Pb !== ra) ca("O trecho chega em " + ba[Pb] + " e em " + ba[ra] + " (pontos fixos nas duas pontas)"); });
});
if ($) return s($ + ": " + J + " mudaria a ligação com um deles — nada foi movido.", K);
}
if (ra !== null) {
var Ca = {}, Da = true, Ea = 0;
Ca[ra] = 0;
while (Da && Ea++ < m) {
Da = false;
G.forEach(function (Ob) {
if (!(Y[Ob.id] || (Ob.vertical && X[R[Ob.id][0]] && X[R[Ob.id][1]]))) return;
var Pb = R[Ob.id][0], Qb = R[Ob.id][1], Rb = Ob.vertical ? 0 : Math.sqrt(Math.pow(Ob.p1.x - Ob.p2.x, 2) + Math.pow(Ob.p1.z - Ob.p2.z, 2));
[[Pb, Qb], [Qb, Pb]].forEach(function (Sb) {
if (Ca[Sb[0]] === undefined || (Sb[1] !== ra && !X[Sb[1]])) return;
var Tb = Ca[Sb[0]] + Rb;
if (Sb[1] !== ra && (Ca[Sb[1]] === undefined || Tb < Ca[Sb[1]] - 1e-9)) { Ca[Sb[1]] = Tb; Da = true; }
});
});
}
var Fa = 0;
Object.keys(X).forEach(function (Ob) { if (Ca[Ob] !== undefined && Ca[Ob] > Fa) Fa = Ca[Ob]; });
if (!(Fa > 1e-6)) return s("O trecho é curto demais para girar em torno de " + ba[ra] + ": nada foi movido.", K);
Object.keys(X).forEach(function (Ob) { pa[Ob] = Ca[Ob] !== undefined ? A * Ca[Ob] / Fa : A; });
qa = { pivo: ba[ra], D: Fa };
}
function Ga(Ob) { return pa[Ob] !== undefined ? pa[Ob] : A; }
function Ha(Ob, Pb) {
var Qb = X[R[Ob.id][0]] ? Ga(R[Ob.id][0]) : 0, Rb = X[R[Ob.id][1]] ? Ga(R[Ob.id][1]) : 0, Sb = i(Pb, Ob.p1), Tb = i(Pb, Ob.p2);
return Sb + Tb > 1e-9 ? Qb + (Rb - Qb) * Sb / (Sb + Tb) : Qb;
}
for (var Ia = 0; Ia < ia.length; Ia++) {
var Ja = ia[Ia].split("|"), Ka = H[Ja[0]], La = M[Number(Ja[1])].P, Ma = Math.min(Ka.p1.y, Ka.p2.y), Na = Math.max(Ka.p1.y, Ka.p2.y), Oa = La.y + Ga(Number(Ja[1]));
if (!(Oa > Ma + 0.02 && Oa < Na - 0.02)) return s("O ramal entra pelo meio da vertical " + Ka.id + " e " + J + " " + g(A) + " cm tira o ponto de dentro dela — nada foi movido.", K);
}
var Pa = {}, Qa = [], Ra = [], Sa = [], Ta = [];
G.forEach(function (Ob) {
var Pb = R[Ob.id][0], Qb = R[Ob.id][1], Rb = !!X[Pb], Sb = !!X[Qb];
if (!Y[Ob.id] && !Rb && !Sb) return;
var Tb = { x: Ob.p1.x, y: Ob.p1.y, z: Ob.p1.z }, Ub = { x: Ob.p2.x, y: Ob.p2.y, z: Ob.p2.z };
if (Rb) Tb.y = f(Tb.y + Ga(Pb));
if (Sb) Ub.y = f(Ub.y + Ga(Qb));
Pa[Ob.id] = { p1: Tb, p2: Ub };
if (!Ob.vertical) Ta.push(Ob.id);
else if (Rb && Sb) Sa.push(Ob.id);
else { var Vb = Math.abs(Ob.p1.y - Ob.p2.y), Wb = Math.abs(Tb.y - Ub.y); (Wb > Vb ? Qa : Ra).push(Ob.id); }
});
G.forEach(function (Ob) {
if (Pa[Ob.id] || Ob.sistema === I.sistema) return;
var Pb = [Ob.p1, Ob.p2], Qb = [null, null];
Pb.forEach(function (Yb, Zb) {
Object.keys(Y).forEach(function (_b) {
var $b = H[_b]; if ($b.sistema === Ob.sistema) return;
if (i(Yb, $b.p1) <= E || i(Yb, $b.p2) <= E || t(Yb, $b.p1, $b.p2, E)) Qb[Zb] = Ha($b, Yb);
});
Object.keys(X).forEach(function (_b) { var $b = M[Number(_b)]; if ($b.sis !== Ob.sistema && i(Yb, $b.P) <= E) Qb[Zb] = Ga(Number(_b)); });
});
if (Qb[0] === null && Qb[1] === null) return;
if (!Ob.vertical) { K.push("O tubo " + Ob.id + " (" + ((C.SISTEMAS[Ob.sistema] || {}).nome || Ob.sistema) + ") encosta no trecho e NÃO acompanha: confira a ligação."); return; }
if (Qb[0] !== null && Qb[1] !== null) { Pa[Ob.id] = { p1: { x: Ob.p1.x, y: f(Ob.p1.y + Qb[0]), z: Ob.p1.z }, p2: { x: Ob.p2.x, y: f(Ob.p2.y + Qb[1]), z: Ob.p2.z } }; Sa.push(Ob.id); return; }
var Rb = Qb[0] !== null ? 0 : 1, Sb = Qb[Rb], Tb = Rb === 0 ? Ob.p1 : Ob.p2, Ub = Rb === 0 ? Ob.p2 : Ob.p1, Vb = Tb.y >= Ub.y ? 1 : -1;
if ((Tb.y + Sb - Ub.y) * Vb < 0.02) { ca("a vertical " + Ob.id + " (" + ((C.SISTEMAS[Ob.sistema] || {}).nome || Ob.sistema) + ") que sai do trecho ficaria sem comprimento"); return; }
var Wb = { x: Ob.p1.x, y: Ob.p1.y, z: Ob.p1.z }, Xb = { x: Ob.p2.x, y: Ob.p2.y, z: Ob.p2.z };
if (Rb === 0) Wb.y = f(Wb.y + Sb); else Xb.y = f(Xb.y + Sb);
Pa[Ob.id] = { p1: Wb, p2: Xb };
((Tb.y + Sb - Ub.y) * Vb > Math.abs(Tb.y - Ub.y) ? Qa : Ra).push(Ob.id);
});
if ($) return s($.charAt(0).toUpperCase() + $.slice(1) + ".", K);
var Ua = Object.keys(Pa), Va = [], Wa = [], Xa = {};
Ua.forEach(function (Ob) {
var Pb = H[Ob], Qb = r(Pb, Pa[Ob].p1, Pa[Ob].p2);
Va.push(Qb); Wa.push(r(Pb, Pb.p1, Pb.p2));
Xa[Ob] = C.normTrecho(Qb);
});
var Ya = Ua.filter(function (Ob) { return !Xa[Ob]; })[0];
if (Ya) return s("O tubo " + Ya + " ficaria sem comprimento depois do movimento.", K);
var Za = Object.keys(Z), _a = [];
var $a = {};
Za.forEach(function (Ob) { var Pb = f((Ga(T[Ob][0]) + Ga(T[Ob][1])) / 2); $a[Ob] = Pb; _a.push({ op: "instAlterar", id: Ob, dy: Pb }); Wa.push({ op: "instAlterar", id: Ob, dy: -Pb }); });
var ab = Va.concat(_a);
var bb = {};
Object.keys(y || {}).forEach(function (Ob) { bb[Ob] = y[Ob]; });
var cb = {}; Object.keys(F).forEach(function (Ob) { cb[Ob] = F[Ob]; });
cb.trechos = G.map(function (Ob) { return Xa[Ob.id] || Ob; });
if (d(F.acessorios).length) cb.acessorios = F.acessorios.map(function (Ob) {
if (!Z[Ob.id]) return Ob;
var Pb = JSON.parse(JSON.stringify(Ob)), Qb = $a[Ob.id]; Pb.centro.y = f(Pb.centro.y + Qb); Pb.a.y = f(Pb.a.y + Qb); Pb.b.y = f(Pb.b.y + Qb);
Pb.conectores.forEach(function (Rb) { Rb.y = f(Rb.y + Qb); });
return Pb;
});
bb.instalacoes = cb;
var db = null;
var eb = null;
try { var fb = b("HidNormas", "./hidnormas.js"), gb = fb && fb.valor ? fb.valor("es8160.declividade_maxima") : null; eb = gb != null && isFinite(Number(gb)) && Number(gb) > 0 ? Number(gb) : null; } catch (Ob) { eb = null; }
if (qa && I.sistema === "esgoto" && eb == null) K.push("Sem a declividade máxima do esgoto (es8160.declividade_maxima) nas tabelas: o giro não foi limitado por ela — confira à mão.");
for (var hb = 0; hb < Ta.length; hb++) {
var ib = H[Ta[hb]], jb = Xa[Ta[hb]], kb = C.SISTEMAS[ib.sistema];
if (!kb || !kb.gravidade) continue;
var lb = C.abaixoDaMinima(ib.sistema, ib.dn, ib.inclinacao), mb = C.abaixoDaMinima(ib.sistema, jb.dn, jb.inclinacao);
if (mb && !lb && jb.inclinacao != null && jb.inclinacao < 0) return s("O tubo " + ib.id + " passaria a SUBIR no sentido do escoamento (" + h(jb.inclinacao).replace(".", ",") + "%): ele liga uma caixa fixa ao trecho que você " + (A > 0 ? "subiu" : "desceu") + " e não acompanha — nada foi movido.", K);
if (mb && !lb) return s("A declividade do tubo " + ib.id + " cairia para " + String(jb.inclinacao).replace(".", ",") + "% (mínimo " + String(C.inclinacaoMinima(ib.sistema, ib.dn)).replace(".", ",") + "% — NBR 8160): nada foi movido.", K);
if (eb != null && ib.sistema === "esgoto" && jb.inclinacao != null && jb.inclinacao > eb + 1e-9 && !(ib.inclinacao > eb + 1e-9))
return s("A declividade do tubo " + ib.id + " passaria para " + h(jb.inclinacao).replace(".", ",") + "% (máxima " + String(eb).replace(".", ",") + "% — NBR 8160, item 4.2.5.2): " + J + " " + g(A) + " cm gira o trecho demais; nada foi movido.", K);
if (mb) K.push("O tubo " + ib.id + " já estava abaixo da declividade mínima (" + String(ib.inclinacao).replace(".", ",") + "%); o movimento não a muda.");
}
var nb = B.obstaculos || null;
if (!nb) { var ob = b("HidRota", "./hidrota.js"); if (ob && ob.obstaculosDoBim) { try { nb = ob.obstaculosDoBim(y, B.avaliarFam); } catch (Ob) { nb = null; } } }
var pb = function (Ob) { return e(Ob.dn, 0) / 2000; };
for (var qb = 0; qb < Ua.length; qb++) {
var rb = H[Ua[qb]]; if (rb.vertical) continue;
var sb = Xa[Ua[qb]], tb = pb(rb);
var ub = Math.min(rb.p1.y, rb.p2.y) - tb, vb = Math.max(rb.p1.y, rb.p2.y) + tb, wb = Math.min(sb.p1.y, sb.p2.y) - tb, xb = Math.max(sb.p1.y, sb.p2.y) + tb;
if (isFinite(Number(B.tetoY)) && xb > Number(B.tetoY) + n && !(vb > Number(B.tetoY) + n))
return s("O tubo " + rb.id + " passaria da cota máxima (forro/teto) de " + String(Number(B.tetoY)).replace(".", ",") + " m — o topo iria a " + String(f(xb)).replace(".", ",") + " m: nada foi movido.", K);
d(nb && nb.lajes).forEach(function (Ob) {
var Pb = e(Ob.topo, NaN), Qb = e(Ob.espessura, 0); if (!isFinite(Pb) || !(Qb > 0)) return;
var Rb = Math.min(e(Ob.x0, 0), e(Ob.x1, 0)), Sb = Math.max(e(Ob.x0, 0), e(Ob.x1, 0)), Tb = Math.min(e(Ob.z0, 0), e(Ob.z1, 0)), Ub = Math.max(e(Ob.z0, 0), e(Ob.z1, 0));
var Vb = (sb.p1.x + sb.p2.x) / 2, Wb = (sb.p1.z + sb.p2.z) / 2;
if (!(Vb >= Rb - 1e-6 && Vb <= Sb + 1e-6 && Wb >= Tb - 1e-6 && Wb <= Ub + 1e-6)) return;
var Xb = Pb - Qb, Yb = ub < Pb - n && vb > Xb + n, Zb = wb < Pb - n && xb > Xb + n;
if (Zb && !Yb && !$) ca("o tubo " + rb.id + " entraria na laje " + Ob.id + " (de " + String(f(Xb)).replace(".", ",") + " a " + String(f(Pb)).replace(".", ",") + " m) ao " + J + " " + g(A) + " cm");
});
if ($) return s($.charAt(0).toUpperCase() + $.slice(1) + ": nada foi movido.", K);
}
var yb = B.auditor === false ? null : b("HidCriterios", "./hidcriterios.js");
if (yb && yb.auditar && yb.doEstado) {
try {
var zb = function (Ob) { return Ob.regra + "|" + d(Ob.ids).join(",") + "|" + (Ob.obstaculo || ""); };
var Ab = yb.doEstado(y, B.avaliarFam, { escopo: Ua }), Bb = yb.doEstado(bb, B.avaliarFam, { escopo: Ua });
if (B.obstaculos) { Ab.obstaculos = B.obstaculos; Bb.obstaculos = B.obstaculos; }
var Cb = {}; d((yb.auditar(Ab) || {}).apontamentos).forEach(function (Ob) { Cb[zb(Ob)] = 1; });
d((yb.auditar(Bb) || {}).apontamentos).forEach(function (Ob) {
if (Cb[zb(Ob)] || $) return;
if (Ob.gravidade === "dura") ca(String(Ob.texto || Ob.titulo).replace(/\.$/, "") + " — " + J + " " + g(A) + " cm cria esse PROIBIDO de projetista");
else K.push(Ob.titulo + ": " + Ob.texto);
});
if ($) return s($.charAt(0).toUpperCase() + $.slice(1) + ": nada foi movido.", K);
} catch (Ob) { K.push("O auditor de projetista não rodou (" + (Ob && Ob.message ? Ob.message : Ob) + "): confira viga, pilar e abertura à mão."); }
}
var Db = Ta.length + Sa.length;
var Eb = [(A > 0 ? "Subiu " : "Desceu ") + Db + (Db === 1 ? " tubo " : " tubos ") + g(A) + " cm"];
function Fb(Ob, Pb, Qb) { return Ob + " " + (Ob === 1 ? Pb : Qb); }
if (Ra.length) Eb.push(Fb(Ra.length, "vertical encurtada", "verticais encurtadas"));
if (Qa.length) Eb.push(Fb(Qa.length, "vertical esticada", "verticais esticadas"));
if (Sa.length) Eb.push(Fb(Sa.length, "vertical subiu junto", "verticais subiram junto").replace(/subiu/, A > 0 ? "subiu" : "desceu").replace(/subiram/, A > 0 ? "subiram" : "desceram"));
if (Za.length) Eb.push(Fb(Za.length, "registro acompanhou", "registros acompanharam"));
var Gb = null;
if (qa) {
var Hb = Ta.filter(function (Ob) { var Pb = R[Ob]; return Pb[0] === ra || Pb[1] === ra; })[0] || Ta[0], Ib = H[Hb], Jb = Xa[Hb];
var Kb = null, Lb = -1; Object.keys(X).forEach(function (Ob) { if (pa[Ob] !== undefined && Math.abs(pa[Ob]) > Lb) { Lb = Math.abs(pa[Ob]); Kb = Number(Ob); } });
var Mb = "do ramal";
if (U && Kb != null) M[Kb].itens.forEach(function (Ob) {
if (Ob.tipo !== "t" || !H[Ob.id].vertical) return;
var Pb = d(U.ligacoes).filter(function (Qb) { return Qb.trecho === Ob.id && Qb.tipo === "aparelho" && Qb.famInst != null; })[0];
if (Pb) Mb = "do aparelho " + Pb.famInst;
});
Gb = { pivo: qa.pivo, tubo: Hb, de: Ib.inclinacao, para: Jb.inclinacao, ponta: Mb };
Eb[0] = (A > 0 ? "Subiu " : "Desceu ") + g(A) + " cm na ponta " + Mb + "; a declividade foi de " + h(Ib.inclinacao).replace(".", ",") + "% para " + h(Jb.inclinacao).replace(".", ",") + "% até " + qa.pivo;
}
var Nb = Eb.join("; ");
return { ok: true, erro: null, ops: ab, desfazer: Wa, avisos: K, ids: Ua.concat(Za), estado: bb, mensagem: Nb,
resumo: { giro: Gb, dz: A, tubos: Db, horizontais: Ta.slice(), esticadas: Qa, encurtadas: Ra, arrastadas: Sa, registros: Za, sistema: I.sistema, trechoDe: D } };
}
function w(y, z) {
var A = c(), B = (y && y.instalacoes) || {}, C = String(z == null ? "" : z).replace(/^edit:/, "");
var D = d(B.trechos).filter(function (E) { return E.id === C; })[0];
if (!A || !D) return { ok: false, motivo: "não é um tubo" };
if (p[D.sistema]) return { ok: false, motivo: "não é do hidrossanitário" };
if (D.vertical) return { ok: false, motivo: "é vertical" };
return { ok: true, motivo: "" };
}
var x = { VERSAO: 1, PADRAO_CM: j, MIN_VERTICAL: k, subirTrecho: v, podeSubir: w };
a.HidSubirTubo = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
