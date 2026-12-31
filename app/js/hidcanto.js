/*RA:cbae30bded059269cd897130f8b58c6b:976008043ca66f757265f96d91366b99*/
(function (a) {
"use strict";
function b(ea, fa) { if (a[ea]) return a[ea]; if (typeof require === "function") { try { return require(fa); } catch (ga) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidEditar", "./hideditar.js"); }
function e(ea) { return Array.isArray(ea) ? ea : []; }
function f(ea) { return Math.round(ea * 10000) / 10000; }
function g(ea) { return Math.round(ea * 1e6) / 1e6; }
function h(ea) { return { x: f(ea.x), y: g(ea.y), z: f(ea.z) }; }
function i(ea) { return JSON.parse(JSON.stringify(ea)); }
function j(ea, fa) { return { x: ea.x - fa.x, y: ea.y - fa.y, z: ea.z - fa.z }; }
function k(ea, fa, ga) { return { x: ea.x + fa.x * ga, y: ea.y + fa.y * ga, z: ea.z + fa.z * ga }; }
function l(ea, fa) { return ea.x * fa.x + ea.y * fa.y + ea.z * fa.z; }
function m(ea) { return Math.sqrt(l(ea, ea)); }
function n(ea, fa) { return m(j(ea, fa)); }
function o(ea) { return String(ea == null ? "" : ea).replace(/^edit:/, ""); }
function p(ea) { return String(Math.round(Math.abs(ea) * 1000) / 10).replace(".", ","); }
function q(ea) { return String(Math.round(ea * 100) / 100).replace(".", ","); }
function r(ea) { return { ok: false, motivo: ea, ops: [], avisos: [], ids: [], conexoes: [], previa: [] }; }
var s = 0.10;
var t = 1.0;
var u = 0.10;
var v = 0.03;
var w = 0.26;
var x = 3;
var y = 0.05;
var z = ["junta", "peca", "partido"];
var A = 4;
var B = 0.15;
var C = 10;
var D = 0.05;
function E(ea) { var fa = j(ea.p2, ea.p1), ga = m(fa); return { u: { x: fa.x / ga, y: fa.y / ga, z: fa.z / ga }, L: ga }; }
function F(ea) { return Math.sqrt(ea.u.x * ea.u.x + ea.u.z * ea.u.z) < D; }
function G(ea) { return Math.abs(ea.u.y) < 0.35; }
function H(ea) { return /^(esgoto|pluvial)$/.test(String(ea)); }
function I(ea, fa) { var ga = (ea.x * fa.x + ea.z * fa.z) / (Math.sqrt(ea.x * ea.x + ea.z * ea.z) * Math.sqrt(fa.x * fa.x + fa.z * fa.z)); return Math.acos(Math.max(-1, Math.min(1, ga))) * 180 / Math.PI; }
function J(ea, fa, ga) {
if (fa.tipo !== "ponta" || fa.k === ga) return true;
if (!ea.solto || ea.t.p2.y < ea.t.p1.y - 1e-6) return false;
var ha = ea.t.p1; ea.t.p1 = ea.t.p2; ea.t.p2 = ha; if (ea.t.continua === "p1" || ea.t.continua === "p2") ea.t.continua = M(ea.t.continua);
z.forEach(function (ia) { var ja = ea.t[ia + "Ini"], ka = ea.t[ia + "Fim"]; delete ea.t[ia + "Ini"]; delete ea.t[ia + "Fim"]; if (ka != null) ea.t[ia + "Ini"] = ka; if (ja != null) ea.t[ia + "Fim"] = ja; });
ea.e = E(ea.t); ea.andou = true; fa.k = ga; return true;
}
var K = "Os dois tubos escoam para o mesmo ponto: o encontro ficaria sem saída. Inverta o sentido de um deles antes.", L = "O escoamento sai do encontro pelos dois lados: nenhum tubo chega nele. Inverta o sentido de um deles antes.";
function M(ea) { return ea === "p1" ? "p2" : "p1"; }
function N(ea) { var fa = c(); return !!(fa && fa.SISTEMAS[ea] && fa.SISTEMAS[ea].gravidade); }
function O(ea) { var fa = c(); return (fa && fa.SISTEMAS[ea] && fa.SISTEMAS[ea].nome ? fa.SISTEMAS[ea].nome : String(ea)).toLowerCase(); }
function P(ea, fa) {
if (!ea) return "Tubo " + fa + " não encontrado.";
if (/^(eletrica|ar|frigorigeno|bandeja)$/.test(ea.sistema)) return "Vale para tubo hidrossanitário (este é de " + O(ea.sistema) + ").";
var ga = (c().MATERIAIS || {})[ea.material]; if (ga && (ga.flexivel || ga.secao)) return "Vale para tubo rígido redondo.";
return null;
}
function Q(ea, fa, ga) {
var ha = { p1: false, p2: false };
e(ea.pontasLivres).forEach(function (ia) { if (String(ia.trecho) !== String(fa)) return; ["p1", "p2"].forEach(function (ja) { if (n(ia, ga[ja]) <= 0.02) ha[ja] = true; }); });
return ha;
}
function R(ea, fa, ga, ha) {
var ia = d()._int.opCompleta(ea, h(fa), h(ga));
e(ha).forEach(function (ja) { z.forEach(function (ka) { delete ia[ka + (ja === "p1" ? "Ini" : "Fim")]; }); });
return ia;
}
function S(ea, fa) {
var ga = ea.e.L;
if (fa <= 0.02) return { tipo: "ponta", k: "p1", falta: -fa };
if (fa >= ga - 0.02) return { tipo: "ponta", k: "p2", falta: fa - ga };
var ha = fa <= ga - fa ? "p1" : "p2", ia = Math.min(fa, ga - fa);
if (ia <= s && ea.livre[ha]) return { tipo: "ponta", k: ha, falta: -ia, apara: ia };
return { tipo: "meio", k: null, falta: 0, perto: ia < y ? ia : null };
}
var T = { joelho90: "joelho de 90°", joelho45: "joelho de 45°", curva90: "curva de 90°", curva45: "curva de 45°", te: "tê", te_reducao: "tê de redução", juncao: "junção", juncao_reducao: "junção de redução",
reducao: "redução", luva: "luva", cruzeta: "cruzeta" };
function U(ea) { var fa = c(), ga = T[ea.tipo] || ea.nome || String(ea.tipo).replace(/_/g, " "); return ga + (ea.dn ? " DN " + ea.dn + (ea.dn2 ? " × " + ea.dn2 : "") : ""); }
function V(ea, fa, ga, ha) {
ha = ha || {}; fa = o(fa); ga = o(ga);
var ia = c(), ja = d(); if (!ia || !ja) return r("O motor das instalações não está carregado.");
var ka = {}; e(ea && ea.instalacoes && ea.instalacoes.trechos).forEach(function (Db) { ka[Db.id] = Db; });
var la = ka[fa], ma = ka[ga], na = P(la, fa) || P(ma, ga); if (na) return r(na);
if (fa === ga) return r("Clique em dois tubos diferentes.");
if (la.sistema !== ma.sistema) return r("Os tubos são de sistemas diferentes (" + O(la.sistema) + " e " + O(ma.sistema) + "): não se ligam.");
var oa = ha.modo === "estender", pa = N(la.sistema), qa = ia.rede(ea, ha.avaliarFam || null);
var ra = { t: i(la), id: fa, livre: Q(qa, fa, la) }, sa = { t: i(ma), id: ga, livre: Q(qa, ga, ma) };
ra.e = E(ra.t); sa.e = E(sa.t); ra.solto = ra.livre.p1 && ra.livre.p2; sa.solto = sa.livre.p1 && sa.livre.p2;
var ta = [], ua = l(ra.e.u, sa.e.u), va = Math.sqrt(Math.max(0, 1 - ua * ua));
if (va < w) return Z(ea, ra, sa, ha, qa, oa);
function wa() {
var Db = j(ra.t.p1, sa.t.p1), Eb = ua, Fb = l(ra.e.u, Db), Gb = l(sa.e.u, Db), Hb = 1 - Eb * Eb;
var Ib = (Eb * Gb - Fb) / Hb, Jb = (Gb - Eb * Fb) / Hb;
return { s: Ib, q: Jb, PA: k(ra.t.p1, ra.e.u, Ib), PC: k(sa.t.p1, sa.e.u, Jb) };
}
var xa = wa(), ya = j(xa.PC, xa.PA), za = m(ya), Aa = null;
function Ba(Db, Eb) { Db.t.p1 = h(k(Db.t.p1, Eb, 1)); Db.t.p2 = h(k(Db.t.p2, Eb, 1)); Db.e = E(Db.t); Db.andou = true; }
if (za > 0.0005) {
var Ca = !F(ra.e) && !F(sa.e), Da = Ca && Math.abs(ya.y) > 0.9 * za;
if (Da && Math.abs(ya.y) > u) {
if (Math.abs(ya.y) > A) return r("Os dois tubos têm " + p(ya.y) + " cm de diferença de altura: parecem de pavimentos diferentes. Desenhe a prumada antes.");
Aa = true;
var Ea = ra.e.u.x * sa.e.u.z - ra.e.u.z * sa.e.u.x;
if (Math.abs(Ea) > 1e-6) {
var Fa = sa.t.p1.x - ra.t.p1.x, Ga = sa.t.p1.z - ra.t.p1.z; xa.s = (Fa * sa.e.u.z - Ga * sa.e.u.x) / Ea; xa.q = (Fa * ra.e.u.z - Ga * ra.e.u.x) / Ea;
xa.PA = k(ra.t.p1, ra.e.u, xa.s); xa.PC = k(sa.t.p1, sa.e.u, xa.q);
}
}
else {
if (za > t) return r("Os dois tubos parecem se cruzar nesta vista, mas passam a " + p(za) + " cm um do outro. Alinhe um deles antes (Alinhar, AL).");
var Ha = ra.solto ? ra : (!oa && sa.solto ? sa : null);
if (Ha) {
Ba(Ha, Ha === ra ? ya : { x: -ya.x, y: -ya.y, z: -ya.z });
if (za > 0.02) ta.push("o tubo " + Ha.id + " andou " + p(za) + " cm " + (Math.abs(ya.y) > 0.9 * za ? "na altura" : "para o lado") + " para alinhar com o " + (Ha === ra ? sa.id : ra.id));
} else {
var Ia = Math.max(Math.abs(xa.s), Math.abs(ra.e.L - xa.s));
if (za > 0.02 && za / Math.max(Ia, 0.01) > v) return r("Os eixos passam a " + p(za) + " cm um do outro e os dois tubos já estão ligados a outras peças. Alinhe um deles antes (Alinhar, AL).");
}
xa = wa();
}
}
var Ja = S(ra, xa.s), Ka = S(sa, xa.q), La, Ma, Na;
if (oa && Ka.tipo === "ponta" && Ka.falta > 0.02) return r("A reta do tubo passa " + p(Ka.falta) + " cm além da ponta da referência. Para levar os dois até o canto, use Aparar para canto (TR).");
if (oa && Ka.apara) Ka = { tipo: "meio", k: null, falta: 0 };
if (Ja.tipo === "meio" && Ka.tipo === "meio" && !Aa) {
var Oa = null;
if (oa && ha.cliqueA) { var Pa = l(j(ha.cliqueA, ra.t.p1), ra.e.u); Oa = Pa < xa.s ? "p2" : "p1"; }
if (Oa && ra.livre[Oa]) { Ja = { tipo: "ponta", k: Oa, falta: 0, apara: Oa === "p1" ? xa.s : ra.e.L - xa.s }; }
else return r("Os dois tubos passam do ponto de encontro: a ligação teria 4 saídas (cruzeta). " + (oa ? "O pedaço que sairia já está ligado a outra peça." : "Para aparar um deles no outro, use Aparar/estender vários."));
}
function Qa(Db, Eb) { return Eb.tipo === "ponta" && Math.abs(Eb.falta) > 0.02 && !Db.livre[Eb.k]; }
if (Qa(ra, Ja)) return r("A ponta do tubo " + fa + " do lado do encontro já está ligada a outra peça.");
if (Qa(sa, Ka)) return r("A ponta do tubo " + ga + " do lado do encontro já está ligada a outra peça.");
var Ra = Ja.perto != null ? ra : (Ka.perto != null ? sa : null);
if (Ra) return r("O encontro cai a " + p(Ra === ra ? Ja.perto : Ka.perto) + " cm de uma ponta já ligada do tubo " + Ra.id + ": não cabe a conexão. Ligue na própria ponta.");
var Sa = H(la.sistema), Ta = null, Ua = null, Va = null;
if (Sa) {
if (Aa) {
var Wa = xa.PA.y > xa.PC.y, Xa = Wa ? ra : sa, Ya = Wa ? Ja : Ka, Za = Wa ? sa : ra, _a = Wa ? Ka : Ja;
if (Ya.tipo === "meio") return r("O tubo mais alto passa direto: o esgoto dele se dividiria para descer. Leve a ponta dele até o encontro.");
if (!J(Xa, Ya, "p2")) return r(L);
if (!J(Za, _a, "p1")) return r(K);
} else if (Ja.tipo === "ponta" && Ka.tipo === "ponta") {
if (Ja.k === Ka.k) { var $a = M(Ja.k); if (!J(sa, Ka, $a) && !J(ra, Ja, $a)) return r(Ja.k === "p2" ? K : L); }
Ta = Ja.k === "p2" ? ra : sa; Ua = Ta === ra ? sa : ra;
} else {
Ta = Ja.tipo === "ponta" ? ra : sa; Ua = Ta === ra ? sa : ra;
if (!J(Ta, Ta === ra ? Ja : Ka, "p2")) return r("O tubo " + Ta.id + " sai do " + Ua.id + " em vez de chegar: o esgoto se dividiria. Inverta o sentido dele antes.");
}
}
if (Aa) { Ma = h(xa.PA); Na = h(xa.PC); Na.x = Ma.x; Na.z = Ma.z; }
else {
var ab = oa || Ka.tipo === "meio" || (Ja.tipo !== "meio" && (F(sa.e) || !F(ra.e)));
La = h(ab ? xa.PC : xa.PA);
[[ra, Ja], [sa, Ka]].forEach(function (Db) { if (Db[1].tipo === "ponta" && !Db[0].livre[Db[1].k]) La = h(Db[0].t[Db[1].k]); });
Ma = La; Na = La;
if (Ta && G(ra.e) && G(sa.e)) {
var bb = Ta === ra ? Ja : Ka, cb = Ta === ra ? Ka : Ja, db = Ta.t[M(bb.k)], eb = j(La, db), fb = m(eb), gb = { x: eb.x / fb, y: eb.y / fb, z: eb.z / fb };
var hb = I(gb, Ua.e.u), ib = Math.max(B, 2.5 * Math.max(W(Ta.t.dn), W(Ua.t.dn)) / 1000);
if (cb.tipo === "meio" && hb > 90 + C) return r("O tubo " + Ta.id + " chega contra o escoamento do " + Ua.id + " (" + Math.round(hb) + "°). A entrada tem de ser a favor do fluxo.");
if (Math.abs(hb - 90) <= C) {
if (!Ta.livre[bb.k]) return r("A ponta do tubo " + Ta.id + " já está ligada a outra peça: não há como fazer a entrada de 45°.");
if (cb.tipo === "ponta" && !Ua.livre[cb.k]) return r("A ponta do tubo " + Ua.id + " já está ligada: a chegada a 90° faria um tê deitado. Chegue no meio do tubo.");
var jb = n(La, Ua.t.p2) - ib;
if (jb < y) return r("Faltam " + p(y - jb) + " cm de tubo depois do encontro para a entrada de 45° no " + Ua.id + ".");
if (fb - ib < y) return r("O tubo " + Ta.id + " ficaria curto demais para a entrada de 45° (a perna pede " + p(ib) + " cm).");
Va = { de: h(k(La, gb, -ib)), para: h(k(La, Ua.e.u, ib)) };
if (cb.tipo === "ponta") { var kb = j(Ua.t.p2, La), lb = m(kb); Va.para = h(k(La, { x: kb.x / lb, y: kb.y / lb, z: kb.z / lb }, ib)); }
if (Ta === ra) { Ma = Va.de; Na = Va.para; } else { Na = Va.de; Ma = Va.para; }
} else if (cb.tipo === "meio" && Math.abs(hb - 45) > C) return r("O tubo " + Ta.id + " chega a " + Math.round(hb) + "° no " + Ua.id + ": não existe junção para esse ângulo. Chegue a 45° ou a 90°.");
}
}
var mb = {}; Object.keys(ka).forEach(function (Db) { mb[Db] = 1; });
var nb = ea.instalacoes || {}; e(nb.pecas).concat(e(nb.acessorios)).forEach(function (Db) { mb[Db.id] = 1; });
var ob = ia.idsCitados && e(ha.ops).length ? ia.idsCitados(null, ha.ops) : {}; Object.keys(ob).forEach(function (Db) { mb[Db] = 1; });
var pb = [], qb = [], rb = [], sb = null, tb = [];
function ub(Db, Eb, Fb) {
if (Eb.tipo === "meio") {
var Gb = ja._int.partir(ea, Db.t, Fb, mb); if (Gb.erro) { sb = Gb.erro; return; }
Gb.ops.forEach(function (Jb) { pb.push(Jb); qb.push(Jb.id); });
return;
}
var Hb = Db.t[Eb.k], Ib = i(Db.t); Ib[Eb.k] = Fb;
if (n(Ib.p1, Ib.p2) < y) { sb = "O tubo " + Db.id + " ficaria com menos de " + p(y) + " cm."; return; }
if (n(Hb, Fb) > 0.0005 || Db.andou) {
pb.push(R(Db.t, Ib.p1, Ib.p2, [Eb.k])); tb.push({ P: Db, novo: Ib, k: Eb.k });
if (Eb.apara) ta.push("aparou " + p(Eb.apara) + " cm do tubo " + Db.id);
}
qb.push(Db.id);
rb.push({ a: Eb.apara ? Ib[M(Eb.k)] : Hb, b: Fb });
}
ub(ra, Ja, Ma); ub(sa, Ka, Na); if (sb) return r(sb);
if (Aa) {
var vb = Ma.y > Na.y ? Ma : Na, wb = vb === Ma ? Na : Ma, xb = ia.idLivre ? ia.idLivre(ea, fa, { sufixo: "-v", usados: mb }) : fa + "-v";
var yb = i(ra.t.dn >= sa.t.dn ? ra.t : sa.t), zb = R(yb, vb, wb, ["p1", "p2"]); zb.id = xb; delete zb.continua; delete zb.tomada;
pb.push(zb); qb.push(xb); rb.push({ a: Ma, b: Na });
ta.push("os tubos estão em alturas diferentes: entrou um tubo vertical de " + p(vb.y - wb.y) + " cm");
}
if (Va) {
var Ab = W(Ua.t.dn) >= W(Ta.t.dn) && Ka.tipo === "ponta" && Ja.tipo === "ponta" ? Ua : Ta, Bb = ia.idLivre ? ia.idLivre(ea, Ta.id, { sufixo: "-d", usados: mb }) : Ta.id + "-d";
var Cb = R(i(Ab.t), Va.de, Va.para, ["p1", "p2"]); Cb.id = Bb; delete Cb.continua; delete Cb.tomada; pb.push(Cb); qb.push(Bb); rb.push({ a: Va.de, b: Va.para });
ta.push("esgoto deitado: a chegada a 90° virou 45° a favor do fluxo");
}
if (!pb.length) return r("Os dois tubos já estão ligados neste ponto.");
return $(ea, pb, qb, rb, ta, Va ? Va.para : Ma, qa, ha, pa, ka, { soltos: X(ra, sa), novo45: Va ? Bb : null });
}
function W(ea) { ea = Number(ea); return isFinite(ea) ? ea : 0; }
function X(ea, fa) { var ga = {}; [ea, fa].forEach(function (ha) { if (ha.solto) ga[ha.id] = 1; }); return ga; }
function Y(ea, fa, ga, ha, ia, ja) {
var ka = c(), la = ja ? ga : fa, ma = la === fa ? ga : fa, na = H(fa.t.sistema);
var oa = ja ? "o tubo de referência" : "o tubo clicado primeiro", pa = ja ? "o tubo puxado até ele" : "o segundo tubo";
if (na) {
if (!G(fa.e) || !G(ga.e)) return r("Dois tubos de esgoto em pé não se ligam por aqui: a passagem de um para o outro é um desvio da coluna — desenhe-o à mão.");
if (l(la.e.u, ma.e.u) < 0 && !J(ma, { tipo: "ponta", k: "p1" }, "p2")) return r("Os dois tubos escoam em sentidos contrários e " + pa + " não pode ser invertido (está ligado ou tem caimento). Inverta o sentido dele antes.");
}
var qa = [];
["p1", "p2"].forEach(function (gb) { ["p1", "p2"].forEach(function (hb) { if (la.livre[gb] && ma.livre[hb]) qa.push({ p: gb, m: hb, d: n(la.t[gb], ma.t[hb]) }); }); });
if (!qa.length) return r("Para ligar tubos paralelos, os dois precisam de uma ponta solta.");
qa.sort(function (gb, hb) { return gb.d - hb.d; });
var ra = "", sa;
for (sa = 0; sa < qa.length; sa++) {
var ta = qa[sa], ua = la.t[ta.p], va = ma.e.u, wa = l(j(ua, ma.t.p1), va), xa = k(ma.t.p1, va, wa), ya = j(ua, xa), za = m(ya);
var Aa = ma.t[M(ta.m)], Ba = j(ma.t[ta.m], Aa);
if (za > A) return r("Os dois tubos estão a " + p(za) + " cm um do outro: longe demais para um trecho de ligação. Desenhe o caminho.");
if (za < y) return r("Os dois tubos estão desencontrados por " + p(za) + " cm, pouco para um trecho com duas conexões. Alinhe um deles antes (Alinhar, AL).");
var Ca = null, Da = null, Ea = [], Fa, Ga;
if (na) {
if (ta.p === ta.m) continue;
var Ha = ta.p === "p2" ? la : ma, Ia = Ha === la ? ma : la, Ja = Ha.e.u, Ka = Math.sqrt(Ja.x * Ja.x + Ja.z * Ja.z), La = { x: Ja.x / Ka, y: 0, z: Ja.z / Ka };
var Ma = j(Ia.t.p1, Ha.t.p1), Na = Ma.x * La.x + Ma.z * La.z, Oa = { x: Ma.x - La.x * Na, y: 0, z: Ma.z - La.z * Na }, Pa = m(Oa);
if (Pa < y) return r("Os dois tubos estão um por cima do outro (só a altura muda): no esgoto, desenhe a descida à mão.");
var Qa = function (gb, hb, ib) { var jb = ((hb - gb.p1.x) * (gb.p2.x - gb.p1.x) + (ib - gb.p1.z) * (gb.p2.z - gb.p1.z)) / (Math.pow(gb.p2.x - gb.p1.x, 2) + Math.pow(gb.p2.z - gb.p1.z, 2)); return { x: hb, y: gb.p1.y + (gb.p2.y - gb.p1.y) * jb, z: ib }; };
if (Ha === la) { Ca = ua; Da = Qa(Ia.t, ua.x + Oa.x + La.x * Pa, ua.z + Oa.z + La.z * Pa); Ga = Da; }
else { Da = ua; Ca = Qa(Ha.t, ua.x - Oa.x - La.x * Pa, ua.z - Oa.z - La.z * Pa); Ga = Ca; }
var Ra = Pa * Math.SQRT2, Sa = ka.declMinDn(fa.t.sistema, Math.max(W(fa.t.dn), W(ga.t.dn))), Ta = Ca.y - Da.y, Ua = Sa / 100 * Ra;
if (Ta < Ua - 0.0005) { ra = ra || "O trecho de ligação a 45° precisa descer " + p(Ua) + " cm (mínimo de " + q(Sa) + "%) e a cota dos dois tubos só dá " + (Ta >= 0 ? p(Ta) + " cm" : "uma subida de " + p(-Ta) + " cm") + ". O tubo que sai tem de estar mais baixo: ajuste a cota dele e ligue de novo."; continue; }
Ea = [[h(Ca), h(Da)]];
} else {
Ga = xa;
var Va = Math.sqrt(ya.x * ya.x + ya.z * ya.z), Wa = Math.abs(ya.y);
if (Va > 0.02 && Wa > 0.02) Ea = [[h(ua), h({ x: xa.x, y: ua.y, z: xa.z })], [h({ x: xa.x, y: ua.y, z: xa.z }), h(xa)]];
else Ea = [[h(ua), h(xa)]];
}
if (Ea.some(function (gb) { return n(gb[0], gb[1]) < y; })) { ra = ra || "O desencontro de lado ou de altura é pequeno demais para um trecho com duas conexões. Alinhe os tubos antes (Alinhar, AL)."; continue; }
Fa = h(Ga);
var Xa = j(Fa, Aa);
if (l(Xa, Ba) <= 0 || m(Xa) < y) { ra = ra || pa.charAt(0).toUpperCase() + pa.slice(1) + " ficaria com menos de " + p(y) + " cm ao andar até a frente da ponta d" + oa + "."; continue; }
var Ya = {}, Za = {}; e(ea.instalacoes.trechos).forEach(function (gb) { Ya[gb.id] = 1; Za[gb.id] = gb; });
e(ea.instalacoes.pecas).concat(e(ea.instalacoes.acessorios)).forEach(function (gb) { Ya[gb.id] = 1; });
var _a = ka.idsCitados && e(ha.ops).length ? ka.idsCitados(null, ha.ops) : {}; Object.keys(_a).forEach(function (gb) { Ya[gb] = 1; });
var $a = [], ab = [la.id, ma.id], bb = [], cb = [], db = ma.t[ta.m];
if (n(db, Fa) > 0.0005 || ma.andou) {
var eb = ta.m === "p1" ? Fa : ma.t.p1, fb = ta.m === "p2" ? Fa : ma.t.p2;
$a.push(R(ma.t, eb, fb, [ta.m])); bb.push({ a: db, b: Fa });
}
Ea.forEach(function (gb) {
var hb = ka.idLivre ? ka.idLivre(ea, la.id, { sufixo: "-p", usados: Ya }) : la.id + "-p" + ab.length; Ya[hb] = 1;
var ib = R(i(la.t), gb[0], gb[1], ["p1", "p2"]); ib.id = hb; delete ib.continua; delete ib.tomada; $a.push(ib); ab.push(hb); bb.push({ a: gb[0], b: gb[1] });
});
cb.push("os tubos são paralelos: entrou um trecho de ligação de " + p(Ea.reduce(function (gb, hb) { return gb + n(hb[0], hb[1]); }, 0)) + " cm" + (na ? " a 45°, a favor do fluxo" : "") + "; " + oa + " ficou parado");
return $(ea, $a, ab, bb, cb, Ea[0][0], ia, ha, N(fa.t.sistema), Za, { soltos: X(fa, ga) });
}
return r(ra || (na ? "No esgoto, um tubo tem de chegar (ponta final) e o outro sair (ponta inicial), com as duas soltas." : "Não achei um par de pontas soltas que se liguem."));
}
function Z(ea, fa, ga, ha, ia, ja) {
var ka = j(ga.t.p1, fa.t.p1), la = l(ka, fa.e.u), ma = m(j(ka, { x: fa.e.u.x * la, y: fa.e.u.y * la, z: fa.e.u.z * la }));
if (Math.abs(l(fa.e.u, ga.e.u)) < 0.998) return r("Os tubos são quase paralelos: não há ponto de encontro entre eles. Deixe os dois paralelos (Alinhar, AL) ou em ângulo.");
if (ma > 0.02) return Y(ea, fa, ga, ha, ia, ja);
var na = null;
["p1", "p2"].forEach(function (Aa) { ["p1", "p2"].forEach(function (Ba) { var Ca = n(fa.t[Aa], ga.t[Ba]); if (!na || Ca < na.d) na = { a: Aa, c: Ba, d: Ca }; }); });
if (l(j(fa.t[M(na.a)], fa.t[na.a]), j(ga.t[M(na.c)], ga.t[na.c])) > 0) return r("Os dois tubos estão um por cima do outro.");
if (na.d > 0.02 && !fa.livre[na.a]) return r("A ponta do tubo " + fa.id + " do lado do encontro já está ligada a outra peça.");
var oa = null;
if (H(fa.t.sistema) && na.a === na.c) {
var pa = { tipo: "ponta", k: na.a }, qa = { tipo: "ponta", k: na.c }, ra = M(na.a);
if (J(ga, qa, ra)) { na.c = ra; oa = ga; } else if (J(fa, pa, ra)) na.a = ra; else return r(na.a === "p2" ? K : L);
}
var sa = i(fa.t), ta = h(ga.t[na.c]); sa[na.a] = ta;
var ua = na.d > 0.0005 || fa.andou ? [R(fa.t, sa.p1, sa.p2, [na.a])] : [], va = d(), wa = [];
if (oa) ua.push(R(ga.t, ga.t.p1, ga.t.p2, []));
var xa = ua.length ? va._int.estadoCom(ea, ua) : ea, ya = xa ? va.unir(xa, fa.id, ga.id, { avaliarFam: ha.avaliarFam, ops: ha.ops }) : null;
if (ya && ya.ok) { ua = ya.ops; wa.push("os dois viraram um tubo só"); }
else if (Number(fa.t.dn) === Number(ga.t.dn)) return r("Os dois tubos não viram um só" + (ya && ya.motivo ? ": " + ya.motivo : " e a emenda pediria uma luva."));
if (!ua.length) return r("Os dois tubos já estão ligados neste ponto.");
var za = {}; za[fa.id] = fa.t; za[ga.id] = ga.t;
return $(ea, ua, [fa.id, ga.id], [{ a: fa.t[na.a], b: ta }], wa, ta, ia, ha, N(fa.t.sistema), za, { soltos: X(fa, ga), unido: !!(ya && ya.ok) });
}
function _(ea, fa, ga) {
var ha = {}, ia = null; e(fa.ligacoes).forEach(function (ja) { ha[ja.tipo + "|" + ja.alvo] = 1; });
e(ea.ligacoes).some(function (ja) { if (ha[ja.tipo + "|" + ja.alvo]) return false; ia = (ja.tipo === "acessorio" ? "o registro/acessório " : ja.tipo === "peca" ? "a peça " : "o aparelho ") + String(ja.famInst || ja.alvo).split(":")[0]; return true; });
if (ia) return ia;
e(fa.pontasLivres).some(function (ja) {
if (ga.soltos && ga.soltos[ja.trecho]) return false;
if (ga.livre && n(ja, ga.livre) <= 0.02) return false;
if (e(ea.pontasLivres).some(function (ka) { return n(ka, ja) <= 0.02; })) return false;
ia = "o tubo " + ja.trecho; return true;
});
return ia;
}
function $(ea, fa, ga, ha, ia, ja, ka, la, ma, na, oa) {
var pa = c(), qa = d()._int.estadoCom(ea, fa); if (!qa) return r("O editor recusou a geometria (tubo curto demais).");
var ra = pa.rede(qa, la.avaliarFam || null), sa = [ja]; ha.forEach(function (Ea) { if (n(Ea.b, ja) > 0.02) sa.push(Ea.b); });
var ta = e(ra.conexoes).filter(function (Ea) { return Ea.juntaDe == null && sa.some(function (Fa) { return n(Ea, Fa) <= 0.03; }); });
var ua = {}, va = {}, wa; for (wa in oa.soltos) if (oa.soltos[wa]) va[wa] = 1;
e(ea.instalacoes && ea.instalacoes.trechos).forEach(function (Ea) { ua[Ea.id] = 1; });
e(qa.instalacoes && qa.instalacoes.trechos).forEach(function (Ea) { if (!ua[Ea.id]) for (var Fa in oa.soltos) if (oa.soltos[Fa] && String(Ea.id).indexOf(Fa + "-") === 0) va[Ea.id] = 1; });
var xa = _(ka, ra, { soltos: va }); if (xa) return r("Esta ligação soltaria " + xa + ", que está ligado ali. Mude o ponto de encontro.");
var ya = {}, za = []; e(ka.avisos).forEach(function (Ea) { ya[String(Ea.texto || Ea)] = 1; });
e(ra.avisos).forEach(function (Ea) { var Fa = String(Ea.texto || Ea); if (!ya[Fa]) za.push(Fa); });
var Aa = e(qa.instalacoes && qa.instalacoes.trechos), Ba = null, Ca = false;
sa.forEach(function (Ea) {
var Fa = Aa.filter(function (Ha) { return n(Ha.p1, Ea) <= 0.02 || n(Ha.p2, Ea) <= 0.02; }), Ga = ta.filter(function (Ha) { return n(Ha, Ea) <= 0.03; });
if (Fa.length < 2) return;
if (!Ga.length) Ba = Fa;
if (Fa.length > 2 && H(Fa[0].sistema) && Fa.every(function (Ha) { return G(E(Ha)); }) && Ga.some(function (Ha) { return /^(te|cruzeta)/.test(Ha.tipo); })) Ca = true;
});
if (Ba && !oa.unido) return r("Não existe conexão para este encontro (" + Ba.map(function (Ea) { return "DN " + Ea.dn; }).join(" com ") + ")" + (za.length ? ": " + za[0] : "") + ".");
if (Ca) return r("No esgoto deitado o tê reto não é permitido (NBR 8160): chegue no meio do tubo, longe da conexão que já existe, para entrar a 45°.");
if (ma) fa.forEach(function (Ea) {
var Fa = na[Ea.id] || (oa.novo45 === Ea.id ? Ea : null); if (Ea.op !== "trecho" || !Fa) return;
function Ga(Ka) { var La = Math.sqrt(Math.pow(Ka.p2.x - Ka.p1.x, 2) + Math.pow(Ka.p2.z - Ka.p1.z, 2)); return La > 0.05 ? (Ka.p1.y - Ka.p2.y) / La * 100 : null; }
var Ha = Ga(Fa), Ia = Ga(Ea), Ja = pa.declMinDn ? pa.declMinDn(Ea.sistema, Ea.dn) : 0;
if (Ia != null && Ia < Ja - 0.01 && (Ha == null || Fa === Ea || Ia < Ha - 0.01)) za.push("o tubo " + Ea.id + " ficou com " + q(Ia) + "% de declividade (mínimo " + q(Ja) + "%)");
});
var Da = ta.map(U);
return { ok: true, motivo: null, ops: fa, avisos: za, ids: ga, estado: qa, ponto: ja, conexoes: ta, previa: ha, notas: ia,
rotulo: Da.join(" + ") || "um tubo só", mensagem: (Da.length ? "Ligados com " + Da.join(" + ") : "Tubos ligados, sem peça nenhuma no ponto") + (ia.length ? " — " + ia.join("; ") : "") };
}
function aa(ea, fa, ga, ha, ia) {
ia = ia || {}; fa = o(fa);
var ja = c(), ka = e(ea && ea.instalacoes && ea.instalacoes.trechos).filter(function (ua) { return String(ua.id) === fa; })[0], la = P(ka, fa); if (la) return r(la);
if (ga !== "p1" && ga !== "p2") return r("Ponta inválida.");
if (!(ha >= y)) return r("O tubo ficaria com menos de " + p(y) + " cm.");
var ma = ja.rede(ea, ia.avaliarFam || null);
if (!Q(ma, fa, ka)[ga]) return r("Esta ponta já está ligada a outra peça: solte a ligação antes de puxar.");
var na = E(ka), oa = ka[M(ga)], pa = ga === "p2" ? 1 : -1, qa = h(k(oa, na.u, pa * ha));
var ra = R(ka, ga === "p1" ? qa : ka.p1, ga === "p2" ? qa : ka.p2, [ga]), sa = d()._int.estadoCom(ea, [ra]);
if (!sa) return r("O editor recusou a geometria.");
var ta = _(ma, ja.rede(sa, ia.avaliarFam || null), { livre: qa }); if (ta) return r("Puxar até aí soltaria " + ta + ", que está ligado neste tubo.");
return { ok: true, motivo: null, ops: [ra], avisos: [], ids: [fa], estado: sa, ponto: qa, conexoes: [], previa: [{ a: ka[ga], b: qa }], notas: [], rotulo: "",
mensagem: "Tubo " + fa + " com " + String(Math.round(ha * 1000) / 1000).replace(".", ",") + " m" };
}
function ba(ea, fa, ga) {
var ha = j(fa, ea), ia = m(ha), ja = j(ga, fa), ka = m(ja); if (!(ia > 1e-6) || !(ka > 1e-6)) return null;
ha = { x: ha.x / ia, y: ha.y / ia, z: ha.z / ia };
var la = l(ha, ja) / ka; if (Math.abs(la) < Math.cos(x * Math.PI / 180)) return null;
var ma = ia + l(ha, ja); if (ma < y) return null;
return { P: h(k(ea, ha, ma)), comp: ma, encurta: la < 0 };
}
function ca(ea, fa, ga, ha) {
fa = o(fa); var ia = e(ea && ea.instalacoes && ea.instalacoes.trechos).filter(function (ja) { return String(ja.id) === fa; })[0];
return !!ia && !!Q(c().rede(ea, ha || null), fa, ia)[ga];
}
var da = { VERSAO: 2, solta: ca, SOBRA_MAX: s, DESENCONTRO_MAX: t, DEGRAU: u, ligar: V, esticar: aa, noEixo: ba };
a.HidCanto = da;
if (typeof module !== "undefined" && module.exports) module.exports = da;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
