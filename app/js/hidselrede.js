/*RA:76c8698384f1def35226c78d63200d6e:24a8cdb413fefa02fad8e364a0f8d783*/
(function (a) {
"use strict";
function b(ba, ca) { if (a[ba]) return a[ba]; if (typeof require === "function") { try { return require(ca); } catch (da) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d(ba) { return Array.isArray(ba) ? ba : []; }
function e(ba, ca) { var da = Number(ba); return isFinite(da) ? da : ca; }
function f(ba) { return Math.round(ba * 10000) / 10000; }
function g(ba) { return ba == null ? "" : String(ba); }
function h(ba, ca) { return Math.sqrt(Math.pow(ba.x - ca.x, 2) + Math.pow(ba.y - ca.y, 2) + Math.pow(ba.z - ca.z, 2)); }
function i(ba) { return "edit:" + ba; }
function j(ba) { return g(ba).replace(/^edit:/, ""); }
var k = 0.021;
var l = 0.05;
var m = ["tubo", "trecho", "sistema"];
var n = [["agua_fria", "agua_quente"], ["esgoto", "pluvial", "ventilacao"]];
var o = { R: null, ix: null };
function p(ba) { return Math.floor(ba.x / l) + "," + Math.floor(ba.y / l) + "," + Math.floor(ba.z / l); }
function q(ba) {
if (o.R === ba && o.ix) return o.ix;
var ca = { porId: {}, grade: {}, ligEnd: {}, trechos: d(ba && ba.trechos) };
ca.trechos.forEach(function (ea) {
ca.porId[ea.id] = ea;
[ea.p1, ea.p2].forEach(function (fa, ga) { var ha = p(fa); (ca.grade[ha] = ca.grade[ha] || []).push({ t: ea, lado: ga, p: fa }); });
});
var da = ((c() || {}).TOL_CONECTOR || 0.03) + 0.005;
d(ba && ba.ligacoes).forEach(function (ea) {
var fa = ca.porId[ea.trecho]; if (!fa || !isFinite(e(ea.x, NaN))) return;
var ga = h(ea, fa.p1), ha = h(ea, fa.p2), ia = ga <= ha ? 0 : 1;
if (Math.min(ga, ha) > da) return;
var ja = fa.id + ":" + ia; (ca.ligEnd[ja] = ca.ligEnd[ja] || []).push(ea);
});
o = { R: ba, ix: ca };
return ca;
}
function r(ba, ca, da) {
var ea = [], fa = Math.floor(ca.x / l), ga = Math.floor(ca.y / l), ha = Math.floor(ca.z / l);
for (var ia = -1; ia <= 1; ia++) for (var ja = -1; ja <= 1; ja++) for (var ka = -1; ka <= 1; ka++) {
var la = ba.grade[(fa + ia) + "," + (ga + ja) + "," + (ha + ka)]; if (!la) continue;
la.forEach(function (ma) { if (ma.t.id !== da.id && ma.t.sistema === da.sistema && h(ma.p, ca) <= k) ea.push(ma); });
}
return ea;
}
function s(ba, ca, da) {
var ea = { x: da.x - ca.x, y: da.y - ca.y, z: da.z - ca.z }, fa = ea.x * ea.x + ea.y * ea.y + ea.z * ea.z; if (!(fa > 0)) return null;
var ga = ((ba.x - ca.x) * ea.x + (ba.y - ca.y) * ea.y + (ba.z - ca.z) * ea.z) / fa, ha = Math.sqrt(fa);
if (ga * ha <= k || (1 - ga) * ha <= k) return null;
return h({ x: ca.x + ea.x * ga, y: ca.y + ea.y * ga, z: ca.z + ea.z * ga }, ba);
}
function t(ba, ca, da) {
return ba.trechos.filter(function (ea) { if (ea.id === da.id || ea.sistema !== da.sistema) return false; var fa = s(ca, ea.p1, ea.p2); return fa != null && fa <= k; });
}
function u(ba, ca, da) {
var ea = da ? ca.p2 : ca.p1, fa = d(ba.ligEnd[ca.id + ":" + da]);
for (var ga = 0; ga < fa.length; ga++) {
var ha = fa[ga];
if (ha.tipo === "peca") return { tipo: "peca", alvo: ha.alvo };
if (ha.tipo === "acessorio") return { tipo: "acessorio", alvo: ha.alvo };
if (ha.tipo === "aparelho") return { tipo: "aparelho", alvo: ha.famInst != null ? ha.famInst : ha.alvo };
}
var ia = r(ba, ea, ca), ja = {};
ia.forEach(function (ma) { ja[ma.t.id] = ma; });
var ka = Object.keys(ja), la = t(ba, ea, ca);
if (la.length || ka.length >= 2) return { tipo: "ramificacao", alvo: ka.concat(la.map(function (ma) { return ma.id; })) };
if (ka.length === 1) return { tipo: "continua", proximo: ka[0] };
return { tipo: "ponta" };
}
function v(ba, ca) {
return d(ba && ba.conexoes).filter(function (da) { var ea = d(da.ramos); return ea.length && ea.every(function (fa) { return ca[fa]; }); }).map(function (da) { return da.id; });
}
function w(ba) { var ca = c(), da = ca && ca.SISTEMAS ? ca.SISTEMAS[ba.sistema] : null; return da ? da.nome : g(ba.sistema); }
function x(ba, ca, da, ea) {
var fa = c(); if (!fa) return null;
var ga = ea || fa.rede(ba, ca), ha = q(ga), ia = ha.porId[j(da)];
if (!ia) return null;
var ja = {}, ka = [ia.id], la = [], ma = [], na = 0;
ja[ia.id] = 1;
while (ka.length) {
var oa = ka.shift(), pa = ha.porId[oa]; la.push(oa); na += e(pa.comprimento, 0);
[0, 1].forEach(function (sa) {
var ta = u(ha, pa, sa), ua = sa ? pa.p2 : pa.p1;
if (ta.tipo === "continua") { if (!ja[ta.proximo]) { ja[ta.proximo] = 1; ka.push(ta.proximo); } return; }
ma.push({ tipo: ta.tipo, trecho: pa.id, lado: sa, x: f(ua.x), y: f(ua.y), z: f(ua.z), alvo: ta.alvo });
});
}
var qa = {}; la.forEach(function (sa) { qa[sa] = 1; });
var ra = v(ga, qa);
return { ok: true, ids: la, conexoes: ra, uids: la.concat(ra).map(i), paradas: ma, n: la.length, metros: f(na), sistema: ia.sistema, nomeSistema: w(ia) };
}
function y(ba, ca, da, ea) {
var fa = c(); if (!fa) return null;
var ga = ea || fa.rede(ba, ca), ha = fa.sistemas(ba, ca, ga), ia = ha.de(j(da));
if (!ia) return null;
var ja = {}; ia.trechos.forEach(function (la) { ja[la] = 1; });
var ka = v(ga, ja);
return { ok: true, ids: ia.trechos.slice(), acessorios: ia.acessorios.slice(), pecas: ia.pecas.slice(), conexoes: ka,
uids: ia.trechos.concat(ia.acessorios, ia.pecas, ka).map(i), n: ia.trechos.length, metros: f(ia.metros), sistema: ia.sistema, codigo: ia.codigo, nome: ia.nome };
}
function z(ba, ca, da, ea) {
var fa = c(), ga = j(da), ha = (ba && ba.instalacoes) || {}; if (!fa) return null;
if (d(ha.trechos).some(function (ma) { return String(ma.id) === ga; })) return ga;
var ia = d(ha.acessorios).filter(function (ma) { return String(ma.id) === ga; })[0];
if (ia) return ia.trecho != null ? String(ia.trecho) : (ia.novoId != null ? String(ia.novoId) : null);
var ja = ea || fa.rede(ba, ca), ka = d(ja.conexoes).filter(function (ma) { return String(ma.id) === ga; })[0];
if (ka && d(ka.ramos).length) return String(ka.ramos[0]);
var la = d(ja.ligacoes).filter(function (ma) { return ma.tipo === "peca" && String(ma.alvo) === ga; })[0];
return la ? String(la.trecho) : null;
}
function A(ba, ca, da, ea) {
ea = ea || {};
var fa = d(ba && ba.instalacoes && ba.instalacoes.trechos), ga = fa.filter(function (ka) { return String(ka.id) === j(da); })[0];
if (!ga) return null;
var ha = ea.escopo === "vista" ? (ea.visiveis || {}) : null, ia = [], ja = 0;
fa.forEach(function (ka) {
if (ka.sistema !== ga.sistema || e(ka.dn, 0) !== e(ga.dn, 0)) return;
if (ha && !ha[i(ka.id)]) return;
ia.push(ka.id); ja += e(ka.comprimento, 0);
});
return { ok: true, ids: ia, uids: ia.map(i), n: ia.length, metros: f(ja), sistema: ga.sistema, nomeSistema: w(ga), dn: e(ga.dn, 0), escopo: ha ? "vista" : "projeto" };
}
function B(ba) { var ca = m.indexOf(ba); return m[(ca < 0 ? 0 : ca + 1) % m.length]; }
function C(ba) {
ba = ba || {};
return !(ba.armada || ba.ligacao || ba.linhaRef || ba.arrasto || ba.tracando || ba.campo);
}
function D(ba, ca) {
var da = d(ba).map(g).sort().join("|"), ea = d(ca).map(g).sort().join("|");
return da === ea;
}
function E(ba, ca, da) { return ba + " " + (ba === 1 ? ca : da); }
function F(ba) { return (Math.round(ba * 100) / 100).toFixed(2).replace(".", ","); }
function G(ba, ca) {
if (ba === "trecho") return "Trecho: " + E(ca.n, "tubo", "tubos") + ", " + F(ca.metros) + " m";
if (ba === "sistema") return "Sistema " + ca.codigo + ": " + E(ca.n, "tubo", "tubos") + ", " + F(ca.metros) + " m";
return "Tubo selecionado";
}
function H(ba, ca, da) {
return ba.filter(function (ea) { return ea !== ca && (h(ea.p1, da) <= k || h(ea.p2, da) <= k); });
}
function I(ba, ca) { var da = h(ba.p1, ca) <= k ? ba.p2 : ba.p1, ea = h(ba.p1, ca) <= k ? ba.p1 : ba.p2, fa = h(da, ea) || 1; return { x: (da.x - ea.x) / fa, y: (da.y - ea.y) / fa, z: (da.z - ea.z) / fa }; }
function J(ba, ca, da) {
var ea = d(ba && ba.instalacoes && ba.instalacoes.trechos), fa = {}, ga = {}, ha = [], ia = [];
ea.forEach(function (ja) { fa[String(ja.id)] = ja; });
d(ca).forEach(function (ja) { ga[String(ja)] = 1; });
d(da).forEach(function (ja) {
var ka = fa[String(ja.id)]; if (!ka) return;
var la = ka[ja.ponta], ma = H(ea, ka, la).filter(function (pa) { return !ga[String(pa.id)]; });
var na = null;
if (ma.length === 1 && H(ea, ka, la).length === 1) na = ma[0];
else if (ma.length) {
var oa = I(ka, la); oa = { x: -oa.x, y: -oa.y, z: -oa.z };
ma.forEach(function (pa) { var qa = I(pa, la), ra = qa.x * oa.x + qa.y * oa.y + qa.z * oa.z; if (ra > 0.985 && (!na || ra > na.c)) na = { u: pa, c: ra }; });
na = na ? na.u : null;
}
if (!na) return;
ga[String(na.id)] = 1; ia.push(String(na.id));
ha.push({ id: String(na.id), ponta: h(na.p1, la) <= k ? "p2" : "p1" });
});
if (!ia.length) return null;
return { ids: d(ca).map(String).concat(ia), frente: ha, novos: ia.length };
}
function K(ba, ca, da, ea, fa, ga) {
var ha = c(); if (!ha) return null;
da = d(da).map(g);
var ia = null, ja = "tubo", ka = d(ba && ba.instalacoes && ba.instalacoes.trechos);
var la = function (wa) { return ka.some(function (xa) { return i(xa.id) === wa; }); };
if (ea && ea.uids && D(da, ea.uids)) { ia = ea.origem; ja = ea.nivel; }
else if (da.length === 1 && la(da[0])) { ia = j(da[0]); ja = "tubo"; ea = null; }
else return null;
if (ga) {
var ma = ea && d(ea.hist); if (!ma || !ma.length) return null;
var na = ma[ma.length - 1];
return { nivel: na.nivel, origem: ia, uids: na.uids.slice(), frente: na.frente, hist: ma.slice(0, -1), texto: "Um passo atrás: " + E(na.uids.length, "tubo", "tubos"), igual: false };
}
if (ja === "tubo" || ja === "passo") {
var oa = ka.filter(function (wa) { return String(wa.id) === String(ia); })[0];
var pa = ja === "passo" && ea && ea.frente ? ea.frente : (oa ? [{ id: String(oa.id), ponta: "p1" }, { id: String(oa.id), ponta: "p2" }] : []);
var qa = J(ba, da.map(j), pa);
if (qa) {
var ra = (ea && ja === "passo" ? d(ea.hist) : []).concat([{ nivel: ja, uids: da.slice(), frente: pa }]);
return { nivel: "passo", origem: ia, uids: qa.ids.map(i), frente: qa.frente, hist: ra,
texto: "Linha: " + E(qa.ids.length, "tubo", "tubos") + " (+" + qa.novos + "). Tab segue, Shift+Tab volta, Delete apaga", igual: false };
}
ja = "trecho";
}
var sa = fa || ha.rede(ba, ca), ta = ja, ua;
for (ua = 0; ua < m.length; ua++) {
ta = B(ta);
var va = ta === "tubo" ? { ok: true, ids: [ia], uids: [i(ia)], n: 1, metros: 0 } : (ta === "trecho" ? x(ba, ca, ia, sa) : y(ba, ca, ia, sa));
if (!va) return null;
if (ta !== "tubo" && D(va.uids, da)) continue;
if (ta === "tubo" && D(va.uids, da)) return { nivel: "tubo", origem: ia, uids: da.slice(), texto: "Só este tubo: o trecho e o sistema são o mesmo tubo.", r: va, igual: true };
return { nivel: ta, origem: ia, uids: va.uids.slice(), texto: G(ta, va), r: va, igual: false };
}
return null;
}
var L = 0.03, M = 0.05;
function N(ba, ca, da) {
var ea = c(), fa = d(ba && ba.instalacoes && ba.instalacoes.trechos), ga = {}, ha = {}, ia = [], ja = 0;
fa.forEach(function (ma) { ga[String(ma.id)] = ma; });
d(da).forEach(function (ma) { var na = j(ma); if (ga[na]) ha[na] = 1; });
var ka = null; try { ka = ea ? ea.rede(ba, ca) : null; } catch (ma) { ka = null; }
var la = d(ka && ka.conexoes);
Object.keys(ha).forEach(function (ma) {
var na = ga[ma], oa = h(na.p1, na.p2);
ia.push({ op: "apagar", id: ma });
if (!(oa > M)) return;
[["p1", "p2"], ["p2", "p1"]].forEach(function (pa) {
var qa = na[pa[0]], ra = na[pa[1]];
var sa = la.some(function (xa) {
if (!xa || d(xa.ramos).indexOf(na.id) < 0 && d(xa.ramos).map(String).indexOf(ma) < 0) return false;
if (!isFinite(e(xa.x, NaN)) || h({ x: xa.x, y: xa.y, z: xa.z }, qa) > 0.15) return false;
return d(xa.ramos).map(String).some(function (ya) { return ya !== ma && ga[ya] && !ha[ya]; });
});
if (!sa) return;
var ta = L / oa, ua = {};
Object.keys(na).forEach(function (xa) { if (["id", "p1", "p2", "comprimento", "comprimentoH", "desnivel", "inclinacao", "avisos"].indexOf(xa) < 0) ua[xa] = na[xa]; });
ua.op = "trecho"; ua.id = ma + "-toco" + (pa[0] === "p1" ? "1" : "2");
var va = { x: f(qa.x), y: Math.round(qa.y * 1e6) / 1e6, z: f(qa.z) }, wa = { x: f(qa.x + (ra.x - qa.x) * ta), y: Math.round((qa.y + (ra.y - qa.y) * ta) * 1e6) / 1e6, z: f(qa.z + (ra.z - qa.z) * ta) };
if (pa[0] === "p1") { ua.p1 = va; ua.p2 = wa; } else { ua.p1 = wa; ua.p2 = va; }
ia.push(ua); ja++;
});
});
return { ops: ia, tocos: ja };
}
function O(ba, ca, da) {
var ea = c(), fa = d(ba && ba.instalacoes && ba.instalacoes.trechos), ga = {}, ha = [], ia = {}, ja = 0, ka = [];
fa.forEach(function (pa) { ga[String(pa.id)] = pa; });
var la = null; try { la = ea ? ea.rede(ba, ca) : null; } catch (pa) { la = null; }
var ma = d(la && la.conexoes), na = {}; d(da).forEach(function (pa) { na[j(pa)] = 1; });
var oa = {};
ma.forEach(function (pa) {
if (!pa || !na[String(pa.id)] || !isFinite(e(pa.x, NaN))) return;
ja++; ka.push(String(pa.id)); var qa = { x: pa.x, y: pa.y, z: pa.z };
d(pa.ramos).map(String).forEach(function (ra) {
var sa = ga[ra]; if (!sa || ia[ra] === "apagar") return;
var ta = h(sa.p1, sa.p2);
if (!(ta > M)) { ia[ra] = "apagar"; delete oa[ra]; return; }
var ua = oa[ra] || JSON.parse(JSON.stringify(sa)), va = h(ua.p1, qa) <= h(ua.p2, qa) ? "p1" : "p2", wa = va === "p1" ? "p2" : "p1";
if (h(ua[va], qa) > 0.15) return;
var xa = h(ua.p1, ua.p2), ya = L / xa, za = ua[va], Aa = ua[wa];
ua[va] = { x: f(za.x + (Aa.x - za.x) * ya), y: Math.round((za.y + (Aa.y - za.y) * ya) * 1e6) / 1e6, z: f(za.z + (Aa.z - za.z) * ya) };
oa[ra] = ua; ia[ra] = "recua";
});
});
Object.keys(ia).forEach(function (pa) {
if (ia[pa] === "apagar") { ha.push({ op: "apagar", id: pa }); return; }
var qa = oa[pa], ra = { op: "trecho" };
Object.keys(qa).forEach(function (sa) { if (["comprimento", "comprimentoH", "desnivel", "inclinacao", "avisos"].indexOf(sa) < 0) ra[sa] = qa[sa]; });
ha.push(ra);
});
return { ops: ha, conexoes: ja, ids: ka };
}
function P(ba, ca, da) {
var ea = d(da).map(j), fa = d(ba && ba.instalacoes && ba.instalacoes.trechos), ga = d(ba && ba.familias), ha = d(ba && ba.instalacoes && ba.instalacoes.pecas);
var ia = fa.filter(function (Ea) { return ea.indexOf(String(Ea.id)) >= 0; }), ja = ga.filter(function (Ea) { return Ea && ea.indexOf(String(Ea.id)) >= 0 && /caixa|ralo/.test(String(Ea.famId)); }),
ka = ha.filter(function (Ea) { return ea.indexOf(String(Ea.id)) >= 0 && /^caixa|^ralo/.test(String(Ea.peca)); });
if (ia.length !== 1 || ja.length + ka.length !== 1) return { ok: false, erro: "Selecione UMA caixa e UM tubo (Ctrl+clique) e aperte AJ: a caixa desce até a boca ficar na cota do tubo." };
var la = ia[0], ma = ja[0] || ka[0], na = { x: e(ma.x, 0), z: e(ma.z, 0) };
var oa = Math.hypot(la.p1.x - na.x, la.p1.z - na.z) <= Math.hypot(la.p2.x - na.x, la.p2.z - na.z) ? la.p1 : la.p2;
function pa(Ea) {
var Fa = null; try { Fa = ca(ma.famId, ma.tipoId, Ea); } catch (Ia) { Fa = null; }
var Ga = Math.cos(e(ma.rotY, 0)), Ha = Math.sin(e(ma.rotY, 0));
return d(Fa && Fa.conectores).filter(function (Ia) { return Ia.sistema === la.sistema || !Ia.sistema; }).map(function (Ia) {
return { id: Ia.id, x: na.x + Ia.x * Ga + Ia.z * Ha, y: e(ma.y, 0) + Ia.y, z: na.z - Ia.x * Ha + Ia.z * Ga };
});
}
function qa(Ea) { var Fa = null; Ea.forEach(function (Ga) { var Ha = Math.hypot(Ga.x - oa.x, Ga.z - oa.z); if (!Fa || Ha < Fa.d) Fa = { b: Ga, d: Ha }; }); return Fa && Fa.b; }
if (ja.length) {
var ra = JSON.parse(JSON.stringify(ma.inst || {})), sa = e(ra.Prolongador, 0), ta = qa(pa(ra));
if (!ta) return { ok: false, erro: "A caixa não tem boca de " + la.sistema + "." };
var ua = JSON.parse(JSON.stringify(ra)); ua.Prolongador = sa + 0.1;
var va = pa(ua).filter(function (Ea) { return Ea.id === ta.id; })[0];
if (!va || Math.abs((ta.y - va.y) - 0.1) > 1e-4) return { ok: false, erro: "Este tipo de caixa não tem prolongador desenhado (use o tipo Tigre da ficha ou a caixa sifonada)." };
var wa = Math.round((sa + (ta.y - oa.y)) * 1000) / 1000, xa = "";
if (wa < 0) { xa = " O tubo está " + Math.round(-wa * 100) + " cm ACIMA da boca no catálogo: a caixa ficou sem prolongador — suba a boca pelo tubo ou rebaixe o piso."; wa = 0; }
if (Math.abs(wa - sa) < 0.0005) return { ok: true, ops: [], texto: "A boca " + ta.id + " já está na cota do tubo." + xa };
var ya = { op: "instancia", id: ma.id, inst: { Prolongador: wa } };
return { ok: true, ops: [ya], texto: "Caixa ajustada ao tubo: boca " + ta.id + " na cota " + oa.y.toFixed(3) + " m, prolongador " + Math.round(wa * 100) + " cm." + xa };
}
var za = b("HidBocas", "./hidbocas.js"), Aa = b("HidLigar", "./hidligar.js");
if (!za || !za.bocas || !Aa || !Aa.opsRebaixo) return { ok: false, erro: "Motor das bocas indisponível." };
var Ba = null; try { Ba = qa(d(za.bocas(ba, ma)).filter(function (Ea) { return isFinite(e(Ea.y, NaN)); })); } catch (Ea) { Ba = null; }
if (!Ba) return { ok: false, erro: "A caixa não tem boca para ajustar." };
var Ca = Math.round((Ba.y - oa.y) * 1000) / 1000;
if (Ca < -0.0005) return { ok: false, erro: "O tubo está " + Math.round(-Ca * 100) + " cm ACIMA da boca da caixa: a caixa não sobe (a grelha está no piso)." };
if (Ca < 0.0005) return { ok: true, ops: [], texto: "A boca já está na cota do tubo." };
var Da = Aa.opsRebaixo(ba, ca, ma, Ca); if (!Da || Da.erro) return { ok: false, erro: "Não deu para descer a caixa: " + ((Da && Da.erro) || "sem motor") };
return { ok: true, ops: Da.ops, texto: "Caixa ajustada ao tubo: desceu " + Math.round(Ca * 100) + " cm (prolongador)." };
}
function Q(ba) { for (var ca = 0; ca < n.length; ca++) if (n[ca].indexOf(ba) >= 0) return n[ca]; return null; }
function R(ba) { var ca = Q(ba); return ca ? ca.filter(function (da) { return da !== ba; }) : []; }
function S(ba) { var ca = c(), da = ca && ca.SISTEMAS ? ca.SISTEMAS[ba] : null; return da ? da.nome : g(ba); }
function T(ba) { var ca = c(), da = ca && ca.MATERIAIS ? ca.MATERIAIS[ba] : null; return da ? da.nome : g(ba); }
function U(ba, ca, da, ea, fa) {
fa = fa || {};
var ga = c(); if (!ga || !ga.SISTEMAS[ea]) return { ok: false, erro: "Sistema de destino desconhecido." };
var ha = ga.rede(ba, ca), ia = q(ha), ja = {}, ka = [];
d(da).forEach(function (za) { var Aa = j(za); if (ia.porId[Aa] && !ja[Aa]) { ja[Aa] = 1; ka.push(Aa); } });
if (!ka.length) return { ok: false, erro: "Selecione ao menos um tubo para trocar o sistema." };
var la = ga.sistemas(ba, ca, ha), ma = null, na = {}, oa = [];
ka.forEach(function (za) { var Aa = la.de(za); if (!Aa || na[Aa.codigo + "|" + Aa.sistema + "|" + Aa.trechos[0]]) return; na[Aa.codigo + "|" + Aa.sistema + "|" + Aa.trechos[0]] = 1; Aa.trechos.forEach(function (Ba) { if (!ja[Ba]) oa.push({ id: Ba, de: Aa.sistema, nome: Aa.nome, codigo: Aa.codigo }); }); });
if (oa.length) ma = { n: oa.length, resto: oa.map(function (za) { return za.id; }), nomeSistema: S(ia.porId[ka[0]].sistema), rede: oa[0].codigo,
texto: "o resto da rede (" + E(oa.length, "tubo", "tubos") + ") continua " + S(ia.porId[ka[0]].sistema) + "." };
var pa = ka.slice();
if (fa.redeInteira && oa.length) { oa.forEach(function (za) { if (!ja[za.id]) { ja[za.id] = 1; pa.push(za.id); } }); }
var qa = [], ra = [], sa = 0, ta = {}, ua = [], va = [], wa = !!ga.SISTEMAS[ea].gravidade;
pa.forEach(function (za) {
var Aa = ia.porId[za];
if (Aa.sistema === ea) { sa++; return; }
if (R(Aa.sistema).indexOf(ea) < 0) { ra.push({ id: za, de: Aa.sistema }); return; }
var Ba = ga.SISTEMAS[ea], Ca = Ba.materiais.indexOf(Aa.material) >= 0 ? Aa.material : Ba.material, Da = ga.MATERIAIS[Ca];
var Ea = { op: "instAlterar", id: za, sistema: ea };
if (Ca !== Aa.material) { Ea.material = Ca; var Fa = Aa.material + ">" + Ca; ta[Fa] = ta[Fa] || { de: Aa.material, para: Ca, n: 0 }; ta[Fa].n++; }
qa.push(Ea);
if (Da && d(Da.dns).length && e(Aa.dn, 0) > 0 && Da.dns.indexOf(e(Aa.dn, 0)) < 0) ua.push({ id: za, dn: Aa.dn, material: Ca });
if (wa && !Aa.vertical) {
var Ga = Math.sqrt(Math.pow(Aa.p2.x - Aa.p1.x, 2) + Math.pow(Aa.p2.z - Aa.p1.z, 2));
if (Ga > 0.005) {
var Ha = (Aa.p1.y - Aa.p2.y) / Ga * 100, Ia = ga.declMinDn(ea, e(Aa.dn, 100));
if (ga.abaixoDaMinima(ea, e(Aa.dn, 100), Ha)) va.push({ id: za, dn: Aa.dn, inclinacao: f(Ha), minima: Ia, sobe: Ha < 0 });
}
}
});
if (!qa.length) return { ok: false, erro: ra.length ? "O sistema " + S(ea) + " não troca com " + S(ra[0].de) + " (só água com água; esgoto, pluvial e ventilação entre si)." : "Os tubos selecionados já são " + S(ea) + ".", recusados: ra, iguais: sa, parcial: ma };
var xa = [];
if (ma && !fa.redeInteira) xa.push("Só parte da rede: " + ma.texto);
Object.keys(ta).forEach(function (za) { var Aa = ta[za]; xa.push(E(Aa.n, "tubo muda", "tubos mudam") + " de material: " + T(Aa.de) + " → " + T(Aa.para) + " (o material de " + T(Aa.de) + " não serve em " + S(ea).toLowerCase() + ")."); });
if (ua.length) xa.push(E(ua.length, "tubo fica", "tubos ficam") + " com DN fora da lista comercial do material novo (" + ua.slice(0, 4).map(function (za) { return za.id + " DN " + za.dn; }).join(", ") + (ua.length > 4 ? "…" : "") + ").");
if (va.length) xa.push("Declividade: " + E(va.length, "tubo deitado está", "tubos deitados estão") + " abaixo da mínima de " + S(ea).toLowerCase() + " (" + va.slice(0, 5).map(function (za) { return za.id + " " + String(za.inclinacao).replace(".", ",") + "% < " + String(za.minima).replace(".", ",") + "%" + (za.sobe ? " (sobe contra o escoamento)" : ""); }).join("; ") + (va.length > 5 ? "…" : "") + "). A geometria não muda: ajuste depois (Inclinação).");
if (ra.length) xa.push(E(ra.length, "tubo ficou", "tubos ficaram") + " como estava (" + S(ra[0].de) + " não troca com " + S(ea) + ").");
var ya = { op: "lote", id: fa.id || ("tsis" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5)), origem: "trocar-sistema", pedido: "Trocar sistema para " + S(ea) + " (" + qa.length + (qa.length === 1 ? " tubo" : " tubos") + ")", ops: qa };
return { ok: true, ops: qa, lote: ya, n: qa.length, destino: ea, nomeDestino: S(ea), parcial: ma, redeInteira: !!fa.redeInteira, avisos: xa,
declividade: { n: va.length, ids: va.map(function (za) { return za.id; }), itens: va }, materiais: Object.keys(ta).map(function (za) { return ta[za]; }), dnForaDaLista: ua, recusados: ra };
}
var V = { eletrica: 1, ar: 1, frigorigeno: 1 };
var W = { IFCPIPESEGMENT: 1, IFCPIPEFITTING: 1, IFCDUCTSEGMENT: 1, IFCDUCTFITTING: 1, IFCCABLECARRIERSEGMENT: 1, IFCCABLECARRIERFITTING: 1,
IFCFLOWSEGMENT: 1, IFCFLOWFITTING: 1, IFCFLOWCONTROLLER: 1, IFCVALVE: 1, IFCLIGHTFIXTURE: 1, IFCOUTLET: 1, IFCSWITCHINGDEVICE: 1, IFCELECTRICAPPLIANCE: 1,
IFCDISTRIBUTIONELEMENT: 1, IFCDISTRIBUTIONFLOWELEMENT: 1, IFCCABLESEGMENT: 1, IFCCABLEFITTING: 1 };
function X(ba, ca, da, ea, fa) {
fa = fa || {};
var ga = c(); if (!ga) return null;
var ha = fa.R || ga.rede(ba, ca), ia = fa.sistema || y(ba, ca, da, ha);
if (!ia) return null;
var ja = {}, ka = {}, la = {}, ma = {}, na = {};
ia.uids.forEach(function (sa) { ja[sa] = 1; });
ia.ids.forEach(function (sa) { la[sa] = 1; });
[ha.trechos, ha.conexoes, ha.pecas, ha.acessorios].forEach(function (sa) { d(sa).forEach(function (ta) { if (ta && ta.id != null) ka[i(ta.id)] = 1; }); });
d(ha.conectoresLivres).forEach(function (sa) { if (sa && sa.id != null) na[sa.id] = 1; });
function oa(sa) { return ma[sa] || (ma[sa] = { meu: false, hidro: false, outra: false }); }
d(ha.conectores).forEach(function (sa) {
if (!sa || sa.famInst == null) return;
var ta = i(sa.famInst); if (ka[ta]) return;
var ua = (ga.SISTEMAS && ga.SISTEMAS[sa.sistema] ? ga.SISTEMAS[sa.sistema].grupo : "") || "", va = oa(ta);
if (sa.sistema === ia.sistema && na[sa.id]) va.meu = true;
else if (V[ua]) va.outra = true;
else va.hidro = true;
});
d(ha.ligacoes).forEach(function (sa) {
if (!sa || sa.tipo !== "aparelho" || sa.famInst == null) return;
var ta = i(sa.famInst); if (ka[ta]) return;
if (la[sa.trecho]) oa(ta).meu = true;
});
var pa = { ok: true, normais: [], meiotom: [], ocultos: [], ligados: [], sistema: ia.sistema, codigo: ia.codigo }, qa = {};
function ra(sa, ta) { if (qa[ta]) return; qa[ta] = 1; sa.push(ta); }
ia.uids.forEach(function (sa) { ra(pa.normais, sa); });
Object.keys(ma).forEach(function (sa) { if (ma[sa].meu) { ra(pa.normais, sa); pa.ligados.push(sa); } });
d(ea).forEach(function (sa) {
if (!sa || sa.uid == null) return;
var ta = String(sa.uid); if (qa[ta]) return;
if (ka[ta]) { ra(pa.ocultos, ta); return; }
var ua = ma[ta];
if (ua) { ra(ua.outra && !ua.hidro ? pa.ocultos : pa.meiotom, ta); return; }
if (W[String(sa.cat || "").toUpperCase()]) { ra(pa.ocultos, ta); return; }
ra(pa.meiotom, ta);
});
return pa;
}
var Y = null, Z = { montagens: 0 };
function _(ba, ca, da) {
var ea = c(); if (!ea || !ba) return null;
if (Y && Y.estado === ba && Y.aval === ca && Y.n === da) return Y.R;
var fa = ea.rede(ba, ca); Z.montagens++;
Y = { estado: ba, aval: ca, n: da, R: fa }; return fa;
}
function $() { Y = null; }
var aa = {
VERSAO: 2, redeGuardada: _, esquecerRede: $, stats: Z, NIVEIS: m, GRUPOS_TROCA: n,
trechoDe: x, sistemaDe: y, opsApagarTubos: N, opsApagarConexoes: O, ajustarCaixaAoTubo: P, TOCO: L, planoContexto: X, porDn: A, tuboDoElemento: z, proximoNivelTab: B, podeTab: C, tabPasso: K,
trocarSistema: U, destinosPara: R, textoNivel: G, mesmoConjunto: D, _indice: q
};
a.HidSelRede = aa;
if (typeof module !== "undefined" && module.exports) module.exports = aa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
