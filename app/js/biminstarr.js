/*RA:3105c94003d6340be23af0043496b879:4363cd7f39bb01f79ac9b81ac37a69da*/
(function (a) {
"use strict";
function b(ga, ha) { if (a[ga]) return a[ga]; if (typeof require === "function") { try { return require(ha); } catch (ia) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidGeo", "./biminstgeo.js"); }
function e(ga) { return Array.isArray(ga) ? ga : []; }
function f(ga, ha) { var ia = Number(ga); return isFinite(ia) ? ia : ha; }
function g(ga) { return Math.round(ga * 10000) / 10000; }
function h(ga) { return ga == null ? "" : String(ga); }
function i(ga) { return { x: ga.x, y: ga.y, z: ga.z }; }
function j(ga) { return { x: g(ga.x), y: g(ga.y), z: g(ga.z) }; }
function k(ga, ha) { return { x: ga.x + ha.x, y: ga.y + ha.y, z: ga.z + ha.z }; }
function l(ga, ha) { return { x: ga.x - ha.x, y: ga.y - ha.y, z: ga.z - ha.z }; }
function m(ga, ha) { return { x: ga.x * ha, y: ga.y * ha, z: ga.z * ha }; }
function n(ga, ha) { return ga.x * ha.x + ga.y * ha.y + ga.z * ha.z; }
function o(ga) { return Math.sqrt(n(ga, ga)); }
function p(ga, ha) { return o(l(ga, ha)); }
function q(ga, ha) { return Math.sqrt(Math.pow(ha.x - ga.x, 2) + Math.pow(ha.z - ga.z, 2)); }
function r(ga, ha) { var ia = l(ha, ga), ja = o(ia) || 1; return m(ia, 1 / ja); }
function s(ga, ha) { return p(ga, ha) <= 1e-6; }
function t(ga, ha) { return (Math.round(ga * Math.pow(10, ha == null ? 2 : ha)) / Math.pow(10, ha == null ? 2 : ha)).toFixed(ha == null ? 2 : ha).replace(".", ","); }
var u = { x: 0, y: 0, z: 0 };
var v = /^hid-caixa-/;
function w(ga) {
var ha = String(ga || ""); if (!/^edit:/.test(ha) || !a.BIM || !a.BIM.editarEstado) return false;
var ia = null; try { ia = a.BIM.editarEstado(); } catch (ka) { ia = null; }
var ja = ha.slice(5); return !!(ia && ia.estado && e(ia.estado.familias).some(function (ka) { return ka && String(ka.id) === ja && v.test(String(ka.famId || "")); }));
}
function x(ga) {
var ha = a.EleSimbolos; if (!ha && typeof require === "function") { try { ha = require("./elesimbolos.js"); } catch (ja) { ha = null; } }
var ia = ha ? ha.tipoDe(ga) : ""; return !!ia && ia !== "passagem";
}
function y(ga) {
var ha = String(ga || ""); if (!/^edit:/.test(ha) || !a.BIM || !a.BIM.editarEstado) return false;
var ia = null; try { ia = a.BIM.editarEstado(); } catch (ka) { ia = null; }
var ja = ha.slice(5); return !!(ia && ia.estado && e(ia.estado.familias).some(function (ka) { return ka && String(ka.id) === ja && x(ka.famId); }));
}
function z(ga, ha, ia, ja) {
var ka = l(ia, ha), la = n(ka, ka); if (!(la > 1e-12)) return null;
var ma = n(l(ga, ha), ka) / la, na = Math.sqrt(la);
if (ma * na <= ja || (1 - ma) * na <= ja) return null;
return p(k(ha, m(ka, ma)), ga) <= ja ? ma : null;
}
var A = ["juntaIni", "juntaFim", "juntaMotivo", "emenda", "comentarios", "faseCriada", "faseDemolida"];
function B(ga, ha, ia, ja) {
var ka = ga.opDoTrecho(ha); ka.p1 = j(ia); ka.p2 = j(ja);
A.forEach(function (la) { if (ha[la] != null && ha[la] !== "") ka[la] = ha[la]; });
return ka;
}
function C(ga, ha) {
var ia = { op: "peca", id: ga.id, peca: ga.peca, sistema: ga.sistema, material: ga.material, dn: ga.dn, x: ga.x, y: g(ha), z: ga.z, rotY: ga.rotY || 0 };
["prof", "alturaPiso", "saidaGirada", "rebaixo", "tipoCaixa", "tampa", "nome", "nivelId", "aplicacao", "capacidade", "aquecimento", "comentarios", "faseCriada", "faseDemolida"].forEach(function (ja) { if (ga[ja] != null && ga[ja] !== "") ia[ja] = ga[ja]; });
return ia;
}
function D(ga, ha) {
var ia = d(), ja = null;
if (ia && ia.cotasConexao && ga) { try { var ka = ia.cotasConexao(ga.material, ga.tipo, ga.dn || ha, ga.dn2); ja = Math.max(f(ka.z, 0), f(ka.zb, 0), f(ka.zp, 0), f(ka.zr, 0)) || f(ka.pb, 0); } catch (la) { ja = null; } }
if (!(ja > 0)) ja = 0.6 * f(ha, 50);
return ja / 1000;
}
function E(ga) {
var ha = d(), ia = null;
if (ha && ha.cotasTubo) { try { ia = f(ha.cotasTubo(ga.material, ga.dn).pb, null); } catch (ja) { ia = null; } }
if (!(ia > 0)) ia = 0.5 * f(ga.dn, 50);
return ia / 1000;
}
var F = [];
function G(ga, ha) {
var ia = c(), ja = (ga && ga.instalacoes) || {}, ka = e(ja.pecas), la, ma, na;
function oa(pa) { if (!pa || pa.corpo === undefined) return pa; var qa = {}, ra; for (ra in pa) if (ra !== "corpo") qa[ra] = pa[ra]; return qa; }
na = JSON.stringify([ja.trechos || null, ka.map(oa), ja.acessorios || null, (ga && ga.familias) || null]);
for (la = 0; la < F.length; la++) {
ma = F[la]; if (ma.I !== ia || ma.av !== ha || ma.ch !== na) continue; if (la) { F.splice(la, 1); F.unshift(ma); }
ka.forEach(function (pa, qa) { if (ma.corpos[qa] === undefined) delete pa.corpo; else pa.corpo = ma.corpos[qa]; }); return ma.R;
}
ma = { I: ia, av: ha, ch: na, R: ia.rede(ga, ha) }; ma.corpos = ka.map(function (pa) { return pa.corpo; }); F.unshift(ma); if (F.length > 3) F.pop(); return ma.R;
}
function H(ga, ha, ia, ja, ka) {
ka = ka || {};
var la = c(); if (!la) return { ok: false, erro: "Motor das instalações não carregado.", ops: [], avisos: [] };
var ma = (ga && ga.instalacoes) || { trechos: [], pecas: [] }, na = e(ma.trechos), oa = e(ma.pecas), pa = la.TOL;
var qa = ka.inclinacao === "aceitar" || ka.inclinacao === "mudarSaida" ? ka.inclinacao : "manter";
ja = { x: f(ja && ja.x, 0), y: f(ja && ja.y, 0), z: f(ja && ja.z, 0) };
function ra(Nb) { return { ok: false, erro: Nb, ops: [], avisos: [], conflitos: [], corrigir: [], curtos: [], quebras: [], trocas: [], mudaram: [], pontes: [] }; }
if (o(ja) < 1e-4) return ra("Arraste sem deslocamento.");
var sa = ka.manterAngulos && Math.abs(ja.y) < 1e-4 ? b("HidLigado", "./hidligado.js") : null;
if (sa && sa.arrastarCaixa) { var ta = sa.arrastarCaixa(ga, ha, ia, ja); if (ta) return ta; }
var ua = G(ga, ha), va = {}, wa = {}, xa = {}, ya = {}, za = [], Aa = [], Ba = false;
var Ca = {}, Da = {}, Ea = {};
e(ga && ga.familias).forEach(function (Nb) { if (Nb && Nb.id != null && (v.test(String(Nb.famId || "")) || x(Nb.famId))) Ca[String(Nb.id)] = Nb; });
na.forEach(function (Nb) { va[Nb.id] = Nb; }); oa.forEach(function (Nb) { wa[Nb.id] = Nb; });
e(ia).forEach(function (Nb) {
Nb = h(Nb).replace(/^edit:/, "");
if (va[Nb]) xa[Nb] = 1;
else if (wa[Nb]) ya[Nb] = 1;
else if (Ca[Nb]) Da[Nb] = Ca[Nb];
else {
var Ob = ua.conexoes.filter(function (Sb) { return Sb.id === Nb; })[0];
if (Ob) {
var Pb = { x: Ob.x, y: Ob.y, z: Ob.z }, Qb = Math.sqrt(ja.x * ja.x + ja.z * ja.z), Rb = [];
na.forEach(function (Sb) {
if (Sb.sistema !== Ob.sistema || !(p(Sb.p1, Pb) <= pa || p(Sb.p2, Pb) <= pa)) return;
var Tb = q(Sb.p1, Sb.p2), Ub;
if (Tb <= pa) Ub = Qb <= 1e-4;
else { var Vb = (Sb.p2.x - Sb.p1.x) / Tb, Wb = (Sb.p2.z - Sb.p1.z) / Tb; Ub = Math.abs(ja.x * Wb - ja.z * Vb) <= 0.01 * Qb + 1e-5; }
if (!Ub) Rb.push(Sb.id);
});
if (Rb.length) { Rb.forEach(function (Sb) { xa[Sb] = 1; }); Ba = true; }
else za.push({ x: Ob.x, y: Ob.y, z: Ob.z, sistema: Ob.sistema, id: Ob.id });
}
else if (e(ma.acessorios).some(function (Sb) { return Sb.id === Nb; })) Aa.push("o registro " + Nb + " anda com o tubo dele (arraste o tubo)");
}
});
var Fa = b("EleManual", "./elemanual.js");
function Ga(Nb) { return !!(Fa && Fa.serveOutra && wa[Nb] && /^caixa_4x/.test(h(wa[Nb].peca)) && Fa.serveOutra(ga, ha, wa[Nb], Da)); }
Object.keys(Da).forEach(function (Nb) {
if (!x(Da[Nb].famId)) return;
ua.ligacoes.forEach(function (Ob) { if (Ob.pelaCaixa && String(Ob.famInst) === Nb && wa[Ob.pelaCaixa] && !Ga(Ob.pelaCaixa)) ya[Ob.pelaCaixa] = 1; });
if (wa[Nb + "-cx"] && !Ga(Nb + "-cx")) ya[Nb + "-cx"] = 1;
});
if (!Object.keys(xa).length && !Object.keys(ya).length && !Object.keys(Da).length && !za.length && !ka.seguir) return ra("Nada para arrastar: selecione um tubo, uma conexão ou uma caixa.");
function Ha(Nb, Ob) { return ua.ligacoes.filter(function (Pb) { return Pb.trecho === Nb && p(Pb, Ob) <= pa + la.TOL_CONECTOR; })[0] || null; }
function Ia(Nb, Ob) {
var Pb = Ha(Nb.id, Nb[Ob]);
if (Pb) { if (Pb.tipo === "peca" && ya[Pb.alvo]) return null; if (Pb.famInst != null && Da[String(Pb.famInst)]) return null; return { tipo: Pb.tipo, id: Pb.alvo, trecho: Nb.id }; }
if (ua.continuacoes.some(function (Qb) { return Qb.trecho === Nb.id && Qb.ponta === Ob; })) return { tipo: "continua", id: Nb.id, trecho: Nb.id };
return null;
}
function Ja(Nb, Ob, Pb) {
for (var Qb = 0; Qb < na.length; Qb++) { var Rb = na[Qb]; if (Pb[Rb.id] || Rb.sistema !== Ob) continue; if (z(Nb, Rb.p1, Rb.p2, pa) != null) return Rb; }
return null;
}
function Ka(Nb, Ob) { return ua.pontasLivres.some(function (Pb) { return Pb.trecho === Nb.id && p(Pb, Nb[Ob]) <= pa; }); }
var La = Object.keys(xa);
if (ka.ponta === "p1" || ka.ponta === "p2") {
if (La.length !== 1 || za.length || Object.keys(ya).length) return ra("Arrastar a ponta: um tubo só.");
var Ma = va[La[0]], Na = ka.ponta, Oa = Na === "p1" ? "p2" : "p1", Pa = r(Ma[Oa], Ma[Na]);
var Qa = m(Pa, n(ja, Pa));
if (o(Qa) < 1e-4) return ra("A ponta só anda no eixo do tubo.");
var Ra = Ia(Ma, Na);
if (Ra && Ra.tipo !== "continua") return ra("A ponta está ligada " + (Ra.tipo === "aparelho" ? "no aparelho" : "na " + Ra.tipo) + ": arraste o tubo, não a ponta.");
var Sa = !Ka(Ma, Na) && !Ra;
if (!Sa) {
var Ta = k(Ma[Na], Qa);
if (n(l(Ta, Ma[Oa]), Pa) < 0.01) return ra("O tubo " + Ma.id + " ficaria sem comprimento.");
La = []; xa = {};
za.push({ x: Ma[Na].x, y: Ma[Na].y, z: Ma[Na].z, sistema: Ma.sistema, disp: Qa, so: Ma.id, ponta: Na });
} else {
La = []; xa = {};
za.push({ x: Ma[Na].x, y: Ma[Na].y, z: Ma[Na].z, sistema: Ma.sistema, disp: Qa });
}
ja = Qa;
}
var Ua = {}; na.forEach(function (Nb) { Ua[Nb.id] = { t: Nb, p1: i(Nb.p1), p2: i(Nb.p2), mudou: false, transl: false }; });
var Va = [], Wa = [], Xa = {}, Ya = [], Za = [];
function _a(Nb, Ob) { for (var Pb = 0; Pb < Va.length; Pb++) if (Va[Pb].sis === Ob && p(Va[Pb].P0, Nb) <= pa) return Va[Pb]; return null; }
var $a = !!ka.manterAngulos && La.length >= 1 && !(Ba && La.length > 1) && !za.length && !Object.keys(ya).length && !Object.keys(Da).length;
var ab = [];
function bb(Nb, Ob) { for (var Pb = 0; Pb < ab.length; Pb++) if (ab[Pb].sis === Ob && p(ab[Pb].P, Nb) <= pa) return ab[Pb]; return null; }
function cb(Nb, Ob) { var Pb = q(Nb, Ob); return Pb > pa ? { x: (Ob.x - Nb.x) / Pb, z: (Ob.z - Nb.z) / Pb } : null; }
function db(Nb, Ob) { return Math.abs(Nb.x * Ob.z - Nb.z * Ob.x) <= 0.01; }
function eb(Nb, Ob, Pb, Qb) {
var Rb = cb(Nb.p1, Nb.p2), Sb = { x: ja.x, z: ja.z }, Tb = Math.sqrt(ja.x * ja.x + ja.z * ja.z), Ub = !!(la.SISTEMAS[Nb.sistema] && la.SISTEMAS[Nb.sistema].gravidade);
if (Pb && !Rb) {
var Vb = Ia(Nb, Pb);
if (Vb) {
if (Tb > 1e-4) return { erro: "a ponta de " + Nb.id + " está presa (" + (Vb.tipo === "aparelho" ? "no aparelho" : (Vb.tipo === "continua" ? "na espera que continua fora do modelo" : "na " + Vb.tipo + " " + Vb.id)) + "): arrastar o tubo vertical de lado o inclinaria — arraste na vertical, ou use Tab para girar em torno da ponta presa" };
return { D: u };
}
}
if (!Rb) return { D: ja };
var Wb = Math.abs(Sb.x * Rb.z - Sb.z * Rb.x);
var Xb = [], Yb = [], Zb = [];
if (Pb) {
var _b = Ia(Nb, Pb);
if (_b) {
if (Wb > 1e-4) return { erro: "a ponta de " + Nb.id + " está presa (" + (_b.tipo === "aparelho" ? "no aparelho" : (_b.tipo === "continua" ? "na espera que continua fora do modelo" : "na " + _b.tipo + " " + _b.id)) + "): arrastar de lado giraria o tubo e mudaria o ângulo — arraste ao longo do eixo, ou use Tab para girar em torno da ponta presa" };
if (Math.abs(ja.y) > 1e-4) return { erro: "a ponta de " + Nb.id + " está presa: subir/descer o tubo mudaria o ângulo dele — use Tab para girar em torno da ponta presa" };
return { D: u };
}
var $b = Ja(Ob, Nb.sistema, xa); if ($b) { var ac = cb($b.p1, $b.p2); if (ac) Xb.push({ u: ac, id: $b.id, host: true }); }
}
na.forEach(function (gc) {
if (gc.id === Nb.id || Qb[gc.id] || xa[gc.id] || gc.sistema !== Nb.sistema) return;
var hc = p(gc.p1, Ob) <= pa ? "p1" : (p(gc.p2, Ob) <= pa ? "p2" : null); if (!hc) return;
var ic = hc === "p1" ? "p2" : "p1", jc = cb(gc[hc], gc[ic]);
if (Ka(gc, ic)) { Yb.push(gc); return; }
if (!jc) { Zb.push(gc); return; }
Xb.push({ u: jc, id: gc.id });
});
if (Math.abs(ja.y) > 1e-4 && !Ub && Xb.length) {
if (Tb > 1e-4) return { erro: "arraste num eixo de cada vez (de lado OU na vertical) para os ângulos ficarem" };
return { D: ja, ponte: true };
}
if (Tb <= 1e-4) return { D: ja };
if (!Xb.length) {
if (Zb.length && Ub && Wb > 1e-4) {
var bc = (n(l(Ob, Pb === "p1" ? Nb.p2 : Nb.p1), { x: Rb.x, y: 0, z: Rb.z }) >= 0 ? -1 : 1) * (Pb ? 1 : 0);
if (bc) return { D: { x: ja.x + Rb.x * bc * Wb, y: ja.y, z: ja.z + Rb.z * bc * Wb }, perna45: true };
}
return { D: ja };
}
var cc = Xb[0].u;
for (var dc = 1; dc < Xb.length; dc++) if (!db(Xb[dc].u, cc)) return { erro: "o nó de " + Nb.id + " liga " + Xb[0].id + " e " + Xb[dc].id + " em direções diferentes: não há posição que mantenha os dois ângulos — arraste um deles, ou use Tab para girar" };
if (db(cc, Rb)) {
if (Wb > 1e-4) return { erro: "o tubo " + Xb[0].id + " está ALINHADO com " + Nb.id + ": arrastar de lado exigiria dobrar a linha — selecione os dois para mover juntos, ou use Tab para girar" };
return { D: ja };
}
var ec = cc.x * (-Rb.z) - cc.z * (-Rb.x), fc = (ja.x * (-Rb.z) - ja.z * (-Rb.x)) / ec;
return { D: { x: cc.x * fc, y: ja.y, z: cc.z * fc }, solucao: true };
}
var fb = [];
La.forEach(function (Nb) {
var Ob = Ua[Nb], Pb = Ob.t, Qb = {};
if ($a) {
var Rb = true;
["p1", "p2"].forEach(function (Tb) {
if (!Rb) return;
var Ub = eb(Pb, Pb[Tb], Tb, {});
if (Ub.erro) { Ya.push(Ub.erro); Rb = false; return; }
var Vb = bb(Pb[Tb], Pb.sistema);
if (Vb && !s(Vb.D, Ub.D)) { Ya.push("o nó entre " + Vb.id + " e " + Nb + " (selecionados) teria de ir a dois lugares para os ângulos ficarem: os dois seguem direções diferentes e há um tubo de fora ali — selecione também esse tubo, arraste um de cada vez, ou use Tab para girar"); Rb = false; return; }
Qb[Tb] = Ub.D;
if (!Vb) ab.push({ P: i(Pb[Tb]), sis: Pb.sistema, D: Ub.D, id: Nb });
if (Ub.ponte && !fb.some(function (Wb) { return s(Wb.P0, Pb[Tb]); })) fb.push({ P0: i(Pb[Tb]), P1: k(Pb[Tb], Ub.D), base: Pb });
if (Ub.perna45) Aa.push("a perna nova do vertical na ponta " + Tb + " de " + Nb + " saiu a 45° (nunca 90° na planta)");
});
if (!Rb) return;
if (n(l(k(Pb.p2, Qb.p2), k(Pb.p1, Qb.p1)), l(Pb.p2, Pb.p1)) < 0.01 * o(l(Pb.p2, Pb.p1))) { Ya.push("o tubo " + Nb + " ficaria sem comprimento (o arraste de lado é maior do que ele comporta mantendo os ângulos)"); return; }
Ob.p1 = k(Pb.p1, Qb.p1); Ob.p2 = k(Pb.p2, Qb.p2); Ob.mudou = true; Ob.transl = s(Qb.p1, Qb.p2);
if (!Ob.transl && !s(Qb.p1, Qb.p2)) {
var Sb = q(Ob.p1, Ob.p2) - q(Pb.p1, Pb.p2);
if (Math.abs(Sb) > 1e-4) Aa.push("o tubo " + Nb + " " + (Sb > 0 ? "esticou " : "encurtou ") + t(Math.abs(Sb) * 100, 1) + " cm e manteve a direção (os vizinhos mantiveram os ângulos)");
}
["p1", "p2"].forEach(function (Tb) {
if (o(Qb[Tb]) <= 1e-6) return;
if (fb.some(function (Ub) { return s(Ub.P0, Pb[Tb]); })) return;
Va.push({ P0: i(Pb[Tb]), disp: Qb[Tb], sis: Pb.sistema });
});
na.forEach(function (Tb) {
if (xa[Tb.id]) return;
var Ub = Pb.sistema === "esgoto" && Tb.sistema === "ventilacao" && !!Tb.continua;
if (Tb.sistema !== Pb.sistema && !Ub) return;
["p1", "p2"].forEach(function (Vb) {
if (Ub && !(Tb.continua === "ambos" || Tb.continua === Vb)) return;
var Wb = z(Tb[Vb], Pb.p1, Pb.p2, pa); if (Wb == null) return;
var Xb = k(m(Qb.p1, 1 - Wb), m(Qb.p2, Wb));
if (!Ub) { var Yb = eb(Pb, Tb[Vb], null, {}); if (Yb.erro) { Ya.push(Yb.erro); return; } if (Yb.solucao || Yb.ponte) Xb = Yb.D; }
Va.push({ P0: i(Tb[Vb]), disp: Xb, sis: Tb.sistema });
});
});
return;
}
["p1", "p2"].forEach(function (Tb) {
var Ub = Ia(Pb, Tb), Vb;
if (Ub) { Qb[Tb] = u; Aa.push("a ponta de " + Nb + " está presa (" + (Ub.tipo === "aparelho" ? "aparelho" : (Ub.tipo === "continua" ? "espera que continua fora do modelo" : Ub.tipo + " " + Ub.id)) + "): o tubo gira em torno dela"); }
else if ((Vb = Ja(Pb[Tb], Pb.sistema, xa))) { var Wb = r(Vb.p1, Vb.p2); Qb[Tb] = m(Wb, n(ja, Wb)); if (o(l(ja, Qb[Tb])) > 1e-4) Aa.push("a ponta de " + Nb + " está no meio do tubo " + Vb.id + ": desliza ao longo dele"); }
else Qb[Tb] = ja;
});
if (o(Qb.p1) < 1e-6 && o(Qb.p2) < 1e-6) { Ya.push("o tubo " + Nb + " está preso nas duas pontas"); return; }
Ob.p1 = k(Pb.p1, Qb.p1); Ob.p2 = k(Pb.p2, Qb.p2); Ob.mudou = true; Ob.transl = s(Qb.p1, Qb.p2);
if (!Ob.transl) Za.push(Nb);
["p1", "p2"].forEach(function (Tb) { if (o(Qb[Tb]) > 1e-6) Va.push({ P0: i(Pb[Tb]), disp: Qb[Tb], sis: Pb.sistema }); });
na.forEach(function (Tb) {
if (xa[Tb.id]) return;
var Ub = Pb.sistema === "esgoto" && Tb.sistema === "ventilacao" && !!Tb.continua;
if (Tb.sistema !== Pb.sistema && !Ub) return;
["p1", "p2"].forEach(function (Vb) { if (Ub && !(Tb.continua === "ambos" || Tb.continua === Vb)) return; var Wb = z(Tb[Vb], Pb.p1, Pb.p2, pa); if (Wb != null) Va.push({ P0: i(Tb[Vb]), disp: k(m(Qb.p1, 1 - Wb), m(Qb.p2, Wb)), sis: Tb.sistema }); });
});
});
Object.keys(ya).forEach(function (Nb) {
var Ob = wa[Nb]; Xa[Nb] = { x: Ob.x + ja.x, y: Ob.y + ja.y, z: Ob.z + ja.z };
ua.ligacoes.forEach(function (Pb) {
if (Pb.tipo !== "peca" || Pb.alvo !== Nb || xa[Pb.trecho]) return;
var Qb = va[Pb.trecho]; if (!Qb) return;
var Rb = p(Qb.p1, Pb) <= p(Qb.p2, Pb) ? "p1" : "p2";
Va.push({ P0: i(Qb[Rb]), disp: ja, sis: Qb.sistema });
});
});
Object.keys(Da).forEach(function (Nb) {
var Ob = Da[Nb]; Ea[Nb] = { x: f(Ob.x, 0) + ja.x, y: f(Ob.y, 0) + ja.y, z: f(Ob.z, 0) + ja.z };
ua.ligacoes.forEach(function (Pb) {
if (Pb.famInst == null || String(Pb.famInst) !== Nb || xa[Pb.trecho] || (Pb.pelaCaixa && ya[Pb.pelaCaixa])) return;
var Qb = va[Pb.trecho]; if (!Qb) return;
var Rb = p(Qb.p1, Pb) <= p(Qb.p2, Pb) ? "p1" : "p2";
Va.push({ P0: i(Qb[Rb]), disp: ja, sis: Qb.sistema });
});
});
za.forEach(function (Nb) {
var Ob = Nb.disp || ja, Pb = Ja(Nb, Nb.sistema, {});
if (Pb && !Nb.so) { var Qb = r(Pb.p1, Pb.p2); Ob = m(Qb, n(Ob, Qb)); if (o(Ob) < 1e-4) { Ya.push("a conexão está no meio do tubo " + Pb.id + " e só desliza ao longo dele"); return; } }
var Rb = na.filter(function (Tb) { return Tb.sistema === Nb.sistema && (p(Tb.p1, Nb) <= pa || p(Tb.p2, Nb) <= pa); }).map(function (Tb) { return Ia(Tb, p(Tb.p1, Nb) <= pa ? "p1" : "p2"); }).filter(function (Tb) { return Tb && Tb.tipo !== "continua"; })[0];
if (Rb) { Ya.push("a conexão está ligada " + (Rb.tipo === "aparelho" ? "no aparelho" : "na " + Rb.tipo + " " + Rb.id) + ": não anda"); return; }
if (Nb.so) { var Sb = Ua[Nb.so]; Sb[Nb.ponta] = k(Sb[Nb.ponta], Ob); Sb.mudou = true; return; }
Va.push({ P0: { x: Nb.x, y: Nb.y, z: Nb.z }, disp: Ob, sis: Nb.sistema });
});
if (Ya.length && !Va.length && !Object.keys(Xa).length && !La.some(function (Nb) { return Ua[Nb].mudou; }) && !na.some(function (Nb) { return Ua[Nb.id].mudou; })) return ra(Ya[0] + ".");
var gb = 0;
function hb(Nb) { var Ob; do { Ob = Nb + "-pt" + (++gb); } while (va[Ob] || Wa.some(function (Pb) { return Pb.id === Ob; })); return Ob; }
na.forEach(function (Nb) {
if (xa[Nb.id]) return;
var Ob = Ua[Nb.id], Pb = _a(Nb.p1, Nb.sistema), Qb = _a(Nb.p2, Nb.sistema);
if (!Pb && !Qb) return;
if (Pb && Qb) {
Ob.p1 = k(Nb.p1, Pb.disp); Ob.p2 = k(Nb.p2, Qb.disp); Ob.mudou = true; Ob.transl = s(Pb.disp, Qb.disp);
if (!Ob.transl) Za.push(Nb.id);
return;
}
var Rb = Pb ? "p1" : "p2", Sb = Pb ? "p2" : "p1", Tb = (Pb || Qb).disp, Ub = Nb[Rb], Vb = Nb[Sb];
var Wb = Math.sqrt(Tb.x * Tb.x + Tb.z * Tb.z), Xb = q(Ub, Vb);
if (Xb <= pa) {
if (Wb <= 1e-4) {
var Yb = Ub.y + Tb.y;
if ((Yb - Vb.y) * (Ub.y - Vb.y) <= 0 || Math.abs(Yb - Vb.y) < 0.01) { Ya.push("o tubo vertical " + Nb.id + " ficaria sem comprimento"); return; }
Ob[Rb] = { x: Ub.x, y: Yb, z: Ub.z }; Ob.mudou = true; return;
}
if (Ka(Nb, Sb)) { Ob.p1 = k(Nb.p1, Tb); Ob.p2 = k(Nb.p2, Tb); Ob.mudou = true; Ob.transl = true; return; }
var Zb = i(Ub), _b = k(Ub, Tb), $b = Rb === "p2";
var ac = Nb.sistema === "ventilacao" && Nb.continua && (Nb.continua === "ambos" || Nb.continua === Rb) ? ($b ? "p2" : "p1") : null;
Wa.push({ id: hb(Nb.id), base: Nb, p1: $b ? Zb : _b, p2: $b ? _b : Zb, nova: true, tomada: ac });
Aa.push("o tubo vertical " + Nb.id + " ficou de pé: ganhou uma perna horizontal de " + t(Wb) + " m (joelhos novos)");
return;
}
var bc = { x: (Ub.x - Vb.x) / Xb, z: (Ub.z - Vb.z) / Xb }, cc = Math.abs(Tb.x * bc.z - Tb.z * bc.x);
if (cc <= 0.01 * Wb + 1e-5) {
var dc = k(Ub, Tb), ec = (dc.x - Vb.x) * bc.x + (dc.z - Vb.z) * bc.z;
if (ec < 0.01) { Ya.push("o tubo " + Nb.id + " ficaria sem comprimento (arraste maior que ele)"); return; }
Ob[Rb] = dc; Ob.mudou = true; return;
}
if (Ka(Nb, Sb)) { Ob.p1 = k(Nb.p1, Tb); Ob.p2 = k(Nb.p2, Tb); Ob.mudou = true; Ob.transl = true; return; }
if (!Ia(Nb, Sb)) {
var fc = na.filter(function (tc) { return tc !== Nb && !xa[tc.id] && tc.sistema === Nb.sistema && (p(tc.p1, Vb) <= pa || p(tc.p2, Vb) <= pa); });
var gc = fc.length === 1 ? fc[0] : null, hc = gc ? (p(gc.p1, Vb) <= pa ? "p1" : "p2") : null, ic = gc ? gc[hc === "p1" ? "p2" : "p1"] : null;
var jc = gc ? q(Vb, ic) : 0;
if (gc && jc > pa && !_a(ic, gc.sistema) && !Ua[gc.id].mudou && !Ia(gc, hc)) {
var kc = { x: (ic.x - Vb.x) / jc, z: (ic.z - Vb.z) / jc }, lc = Math.abs(bc.x * kc.x + bc.z * kc.z);
if (lc > 0.5 && lc < 0.866) {
var mc = bc.x * kc.z - bc.z * kc.x, nc = (bc.x * Tb.z - bc.z * Tb.x) / mc;
var oc = { x: Vb.x + kc.x * nc, y: Vb.y + (ic.y - Vb.y) / jc * nc, z: Vb.z + kc.z * nc }, pc = k(Ub, Tb);
var qc = (pc.x - oc.x) * bc.x + (pc.z - oc.z) * bc.z, rc = (ic.x - oc.x) * kc.x + (ic.z - oc.z) * kc.z;
if (qc < 0.01) { Ya.push("o trecho a 45° " + Nb.id + " ficaria sem comprimento (arraste maior que ele)"); return; }
if (rc < 0.01) { Ya.push("o tubo " + gc.id + " ficaria sem comprimento: o trecho a 45° " + Nb.id + " escorregaria além dele (o movimento passa da próxima conexão; mova até " + t(Math.max(0, jc - 0.01) * Wb / Math.max(1e-6, Math.abs(nc)), 2) + " m ou refaça o traçado do ambiente com a peça no lugar novo)"); return; }
Ob[Rb] = pc; Ob[Sb] = oc; Ob.mudou = true;
var sc = Ua[gc.id]; sc[hc] = i(oc); sc.mudou = true;
Aa.push("o trecho " + Nb.id + " manteve o ângulo de 45°: a ponta dele deslizou " + t(Math.abs(nc)) + " m ao longo do " + gc.id + ", que " + (nc > 0 ? "encurtou" : "esticou"));
return;
}
}
}
Ob[Rb] = k(Ub, Tb); Ob.mudou = true; Za.push(Nb.id);
});
fb.forEach(function (Nb) {
var Ob = Nb.P1.y > Nb.P0.y;
Wa.push({ id: hb(Nb.base.id), base: Nb.base, p1: Ob ? Nb.P0 : Nb.P1, p2: Ob ? Nb.P1 : Nb.P0, nova: true });
Aa.push("nasceu um trecho vertical de " + t(Math.abs(Nb.P1.y - Nb.P0.y) * 100, 1) + " cm na ponta de " + Nb.base.id + " (o vizinho não inclina)");
});
var ib = { f: {}, p: {} };
if (ka.seguir) {
var jb = ka.seguir({ I: la, TS: na, PS: oa, R0: ua, TOL: pa, interior: z });
if (!jb || jb.erro) return ra((jb && jb.erro) || "Não deu para ajustar os tubos.");
Object.keys(jb.trechos).forEach(function (Nb) { var Ob = Ua[Nb]; if (!Ob) return; Ob.p1 = jb.trechos[Nb].p1; Ob.p2 = jb.trechos[Nb].p2; Ob.mudou = true; Ob.transl = true; });
jb.novas.forEach(function (Nb) { Wa.push({ id: hb(Nb.base.id), base: Nb.base, p1: Nb.p1, p2: Nb.p2, nova: true, pronta: true }); });
function andou(Nb) { return Nb && typeof Nb === "object" ? Nb : ja; }
Object.keys(jb.pecas).forEach(function (Nb) { var Ob = wa[Nb], Pb = andou(jb.pecas[Nb]); if (Ob) Xa[Nb] = { x: Ob.x + Pb.x, y: Ob.y, z: Ob.z + Pb.z }; });
Object.keys(jb.prof || {}).forEach(function (Nb) { var Ob = wa[Nb]; if (!Ob) return; if (!Xa[Nb]) Xa[Nb] = { x: Ob.x, y: Ob.y, z: Ob.z }; Xa[Nb].prof = g(f(Ob.prof, 0) + jb.prof[Nb]); });
e(ga && ga.familias).forEach(function (Nb) { if (Nb && jb.familias[String(Nb.id)]) { var Ob = andou(jb.familias[String(Nb.id)]); Da[String(Nb.id)] = Nb; Ea[String(Nb.id)] = { x: f(Nb.x, 0) + Ob.x, y: f(Nb.y, 0), z: f(Nb.z, 0) + Ob.z }; } });
ib = { f: jb.famNova || {}, p: jb.pecaNova || {} };
}
if (Ya.length) return ra(Ya[0] + ".");
var kb = [], lb = {}, mb = {};
function nb(Nb) { return !!(la.SISTEMAS[Nb] && la.SISTEMAS[Nb].gravidade); }
function ob(Nb, Ob) { return p(Nb, Ob) <= pa; }
function pb(Nb) { return q(Nb.p1, Nb.p2) > pa; }
function qb(Nb, Ob) {
for (var Pb = 0; Pb < oa.length; Pb++) {
var Qb = oa[Pb], Rb = Qb.hub; if (!Rb || Qb.sistema !== Ob) continue;
var Sb = ya[Qb.id] && Xa[Qb.id] ? { x: Xa[Qb.id].x - Qb.x, y: Xa[Qb.id].y - Qb.y, z: Xa[Qb.id].z - Qb.z } : u;
if (Math.sqrt(Math.pow(Nb.x - Rb.x - Sb.x, 2) + Math.pow(Nb.z - Rb.z - Sb.z, 2)) <= (Rb.r || 0) + pa && Nb.y <= Rb.yTop + Sb.y + pa && Nb.y >= Rb.yBot + Sb.y - pa) return Qb;
}
return null;
}
function rb(Nb, Ob, Pb, Qb, Rb) {
var Sb = g(Nb.x) + "," + g(Nb.y) + "," + g(Nb.z); if (Qb[Sb]) return true; Qb[Sb] = 1;
var Tb = i(Nb);
var Ub = qb(Tb, Pb);
var Vb = null;
Object.keys(Da).forEach(function (fc) {
if (Vb) return; var gc = { x: Ea[fc].x - f(Da[fc].x, 0), y: Ea[fc].y - f(Da[fc].y, 0), z: Ea[fc].z - f(Da[fc].z, 0) };
Vb = ua.ligacoes.filter(function (hc) { return hc.famInst != null && String(hc.famInst) === fc && p(Tb, { x: hc.x + gc.x, y: hc.y + gc.y, z: hc.z + gc.z }) <= pa + la.TOL_CONECTOR; })[0] || null;
});
if (Vb) {
var Wb = String(Vb.famInst), Xb = mb["f:" + Wb] || 0, Yb = g(Ob - Xb); if (Yb <= 1e-6) return true;
mb["f:" + Wb] = g(Xb + Yb); Ea[Wb].y = g(Ea[Wb].y - Yb);
Aa.push("a caixa " + Wb + " desceu " + t(mb["f:" + Wb] * 100, 1) + " cm para o tubo manter a inclinação");
var Zb = true;
ua.ligacoes.forEach(function (fc) {
if (fc.famInst == null || String(fc.famInst) !== Wb || fc.trecho === Rb || !Ua[fc.trecho]) return;
var gc = Ua[fc.trecho], hc = p(gc.p1, fc) <= p(gc.p2, fc) ? "p1" : "p2";
if (hc === "p1") { var ic = i(gc.p2); gc.p1.y = g(gc.p1.y - Yb); gc.p2.y = g(gc.p2.y - Yb); gc.mudou = true; lb[fc.trecho] = 1; if (!rb(ic, Yb, Pb, Qb, fc.trecho)) Zb = false; }
else { gc.p2.y = g(gc.p2.y - Yb); gc.mudou = true; lb[fc.trecho] = 1; }
});
return Zb;
}
if (Ub && ya[Ub.id] && Xa[Ub.id]) {
var _b = mb[Ub.id] || 0, $b = g(Ob - _b); if ($b <= 1e-6) return true;
mb[Ub.id] = g(_b + $b); Xa[Ub.id].y = g(Xa[Ub.id].y - $b);
Aa.push("a " + (la.PECAS[Ub.peca] ? la.PECAS[Ub.peca].nome.toLowerCase() : "peça") + " " + Ub.id + " desceu " + t(mb[Ub.id] * 100, 1) + " cm para o tubo manter a inclinação");
var ac = true;
ua.ligacoes.forEach(function (fc) {
if (fc.tipo !== "peca" || fc.alvo !== Ub.id || fc.trecho === Rb || !Ua[fc.trecho]) return;
var gc = Ua[fc.trecho], hc = p(gc.p1, fc) <= p(gc.p2, fc) ? "p1" : "p2";
if (hc === "p1") { var ic = i(gc.p2); gc.p1.y = g(gc.p1.y - $b); gc.p2.y = g(gc.p2.y - $b); gc.mudou = true; lb[fc.trecho] = 1; if (!rb(ic, $b, Pb, Qb, fc.trecho)) ac = false; }
else { gc.p2.y = g(gc.p2.y - $b); gc.mudou = true; lb[fc.trecho] = 1; }
});
return ac;
}
if (Ub && !Xa[Ub.id]) {
if (Tb.y - Ob >= Ub.hub.yBot - 1e-6 && Tb.y - Ob <= Ub.hub.yTop + 1e-6) { Aa.push("a entrada na " + (la.PECAS[Ub.peca] ? la.PECAS[Ub.peca].nome.toLowerCase() : "peça") + " " + Ub.id + " desceu " + t(Ob * 100, 1) + " cm (dentro do corpo dela)"); return true; }
if (qa !== "mudarSaida") { kb.push({ tipo: "peca", id: Ub.id, trecho: Rb, falta: g(Ob), x: g(Tb.x), y: g(Tb.y), z: g(Tb.z), texto: "a " + (la.PECAS[Ub.peca] ? la.PECAS[Ub.peca].nome.toLowerCase() : "peça") + " " + Ub.id + " é fixa (a cota da entrada não desce " + t(Ob * 100, 1) + " cm)" }); return false; }
Xa[Ub.id] = { x: Ub.x, y: Ub.y - Ob, z: Ub.z };
Aa.push("a " + (la.PECAS[Ub.peca] ? la.PECAS[Ub.peca].nome.toLowerCase() : "peça") + " " + Ub.id + " desceu " + t(Ob * 100, 1) + " cm (cota de saída)");
var bc = true;
ua.ligacoes.forEach(function (fc) {
if (fc.tipo !== "peca" || fc.alvo !== Ub.id || fc.trecho === Rb || !Ua[fc.trecho]) return;
var gc = Ua[fc.trecho], hc = p(gc.p1, fc) <= p(gc.p2, fc) ? "p1" : "p2";
if (hc === "p1") { var ic = i(gc.p2); gc.p1.y = g(gc.p1.y - Ob); gc.p2.y = g(gc.p2.y - Ob); gc.mudou = true; lb[fc.trecho] = 1; if (!rb(ic, Ob, Pb, Qb, fc.trecho)) bc = false; }
else { gc.p2.y = g(gc.p2.y - Ob); gc.mudou = true; lb[fc.trecho] = 1; }
});
return bc;
}
var cc = ua.ligacoes.filter(function (fc) { return fc.tipo === "aparelho" && p(fc, Tb) <= pa + la.TOL_CONECTOR; })[0];
if (cc) { kb.push({ tipo: "aparelho", id: cc.alvo, trecho: Rb, falta: g(Ob), x: g(Tb.x), y: g(Tb.y), z: g(Tb.z), texto: "o ponto do aparelho é fixo" }); return false; }
var dc = null; na.forEach(function (fc) { if (!dc && fc.sistema === Pb && pb(Ua[fc.id]) && z(Tb, Ua[fc.id].p1, Ua[fc.id].p2, pa) != null) dc = fc; });
if (dc) { kb.push({ tipo: "tubo", id: dc.id, trecho: Rb, falta: g(Ob), x: g(Tb.x), y: g(Tb.y), z: g(Tb.z), texto: "a junção no tubo " + dc.id + " não desce sozinha" }); return false; }
var ec = true;
Object.keys(Ua).forEach(function (fc) {
var gc = Ua[fc]; if (gc.t.sistema !== Pb || fc === Rb) return;
if (!pb(gc)) {
var hc = gc.p1.y >= gc.p2.y ? "p1" : "p2";
if (ob(gc[hc], Tb)) { gc[hc].y = g(gc[hc].y - Ob); gc.mudou = true; lb[fc] = 1; }
return;
}
var ic = ob(gc.p1, Tb) ? "p1" : (ob(gc.p2, Tb) ? "p2" : null); if (!ic) return;
var jc = ua.continuacoes.filter(function (qc) { return qc.trecho === fc; })[0];
if (ic === "p1") {
var kc = q(gc.p1, gc.p2), lc = la.declMinDn(Pb, gc.t.dn) / 100 * kc, mc = (gc.p1.y - Ob) - gc.p2.y;
var nc = xa[fc] || gc.transl ? Ob : (mc >= lc - 1e-6 ? 0 : Math.ceil((lc - mc) * 10000 - 1e-6) / 10000);
var oc = i(gc.p2), pc = !!(jc && jc.ponta === "p2");
if (nc > 0 && pc && qa !== "mudarSaida") { kb.push({ tipo: "continua", id: fc, trecho: fc, falta: g(nc), x: g(gc.p2.x), y: g(gc.p2.y), z: g(gc.p2.z), texto: "a espera " + fc + " continua fora do modelo numa cota fixa" }); ec = false; return; }
gc.p1.y = g(gc.p1.y - Ob); if (nc > 0) gc.p2.y = g(gc.p2.y - nc); gc.mudou = true; lb[fc] = 1;
if (nc > 0 && pc) Aa.push("a cota de saída da espera " + fc + " desceu " + t(nc * 100, 1) + " cm");
if (nc > 0 && !pc && !rb(oc, nc, Pb, Qb, fc)) ec = false;
} else { gc.p2.y = g(gc.p2.y - Ob); gc.mudou = true; lb[fc] = 1; }
});
return ec;
}
function sb(Nb, Ob, Pb, Qb, Rb) {
var Sb = g(Nb.x) + "," + g(Nb.y) + "," + g(Nb.z); if (Qb[Sb]) return true; Qb[Sb] = 1;
var Tb = i(Nb);
var Ub = ua.ligacoes.filter(function (Xb) { return (Xb.tipo === "aparelho" || Xb.tipo === "acessorio") && p(Xb, Tb) <= pa + la.TOL_CONECTOR; })[0];
if (Ub) { kb.push({ tipo: "aparelho", id: Ub.alvo, trecho: Rb, falta: g(Ob), x: g(Tb.x), y: g(Tb.y), z: g(Tb.z), texto: "o ponto do aparelho é fixo (o tubo que chega nele não sobe)" }); return false; }
var Vb = qb(Tb, Pb);
if (Vb && !Xa[Vb.id]) {
if (Tb.y + Ob <= Vb.hub.yTop + 1e-6) return true;
kb.push({ tipo: "peca", id: Vb.id, trecho: Rb, falta: g(Ob), x: g(Tb.x), y: g(Tb.y), z: g(Tb.z), texto: "a saída da " + (la.PECAS[Vb.peca] ? la.PECAS[Vb.peca].nome.toLowerCase() : "peça") + " " + Vb.id + " é fixa" }); return false;
}
var Wb = true;
Object.keys(Ua).forEach(function (Xb) {
var Yb = Ua[Xb]; if (Yb.t.sistema !== Pb || Xb === Rb || xa[Xb]) return;
if (!pb(Yb)) {
var Zb = Yb.p1.y <= Yb.p2.y ? "p1" : "p2", _b = Zb === "p1" ? "p2" : "p1";
if (!ob(Yb[Zb], Tb)) return;
if (Yb[_b].y - (Yb[Zb].y + Ob) < 0.02) { kb.push({ tipo: "tubo", id: Xb, trecho: Rb, falta: g(Ob), x: g(Tb.x), y: g(Tb.y), z: g(Tb.z), texto: "o tubo vertical " + Xb + " ficaria sem comprimento" }); Wb = false; return; }
Yb[Zb].y = g(Yb[Zb].y + Ob); Yb.mudou = true; Aa.push("o tubo vertical " + Xb + " encurtou " + t(Ob * 100, 1) + " cm (a montante subiu)");
return;
}
var $b = ob(Yb.p2, Tb) ? "p2" : (ob(Yb.p1, Tb) ? "p1" : null); if (!$b) return;
if ($b === "p1") { Yb.p1.y = g(Yb.p1.y + Ob); Yb.mudou = true; return; }
var ac = q(Yb.p1, Yb.p2), bc = la.declMinDn(Pb, Yb.t.dn) / 100 * ac, cc = Yb.p1.y - (Yb.p2.y + Ob);
var dc = cc >= bc - 1e-6 ? 0 : Math.ceil((bc - cc) * 10000 - 1e-6) / 10000, ec = i(Yb.p1);
if (dc > 0 && ua.continuacoes.some(function (fc) { return fc.trecho === Xb && fc.ponta === "p1"; })) { kb.push({ tipo: "continua", id: Xb, trecho: Xb, falta: g(dc), x: g(Yb.p1.x), y: g(Yb.p1.y), z: g(Yb.p1.z), texto: "a chegada " + Xb + " vem de fora do modelo numa cota fixa" }); Wb = false; return; }
Yb.p2.y = g(Yb.p2.y + Ob); if (dc > 0) Yb.p1.y = g(Yb.p1.y + dc); Yb.mudou = true;
if (dc > 0 && !sb(ec, dc, Pb, Qb, Xb)) Wb = false;
});
return Wb;
}
var tb = Object.keys(Ua).filter(function (Nb) { return Ua[Nb].mudou && !Ua[Nb].transl; });
Wa.forEach(function (Nb) { if (!Nb.pronta) tb.push(Nb); });
tb.sort(function (Nb, Ob) { var Pb = typeof Nb === "string" ? Ua[Nb] : Nb, Qb = typeof Ob === "string" ? Ua[Ob] : Ob; return Math.max(Qb.p1.y, Qb.p2.y) - Math.max(Pb.p1.y, Pb.p2.y); });
tb.forEach(function (Nb) {
var Ob = typeof Nb === "string" ? Ua[Nb] : Nb, Pb = typeof Nb === "string" ? Ob.t : Nb.base, Qb = Pb.sistema;
if (!nb(Qb) || !pb(Ob)) return;
var Rb = q(Ob.p1, Ob.p2), Sb = Pb.dn, Tb = la.declMinDn(Qb, Sb), Ub = typeof Nb === "string" && pb(Ua[Nb].t) ? (Pb.p1.y - Pb.p2.y) / q(Pb.p1, Pb.p2) * 100 : Tb;
var Vb = qa === "aceitar" ? Tb : Math.max(Ub, Tb), Wb = Vb / 100 * Rb, Xb = Ob.p1.y - Ob.p2.y;
if (Xb >= Wb - 1e-6) return;
var Yb = Math.ceil((Wb - Xb) * 10000 - 1e-6) / 10000;
var Zb = i(Ob.p2), _b = kb.length, $b = typeof Nb === "string" ? Nb : null;
if ($b && ua.continuacoes.some(function (dc) { return dc.trecho === $b && dc.ponta === "p2"; })) {
if (qa !== "mudarSaida") { kb.push({ tipo: "continua", id: $b, trecho: $b, falta: g(Yb), x: g(Ob.p2.x), y: g(Ob.p2.y), z: g(Ob.p2.z), texto: "a espera " + $b + " continua fora do modelo numa cota fixa" }); return; }
Ob.p2.y = g(Ob.p2.y - Yb); Ob.mudou = true; Aa.push("a cota de saída da espera " + $b + " desceu " + t(Yb * 100, 1) + " cm"); return;
}
if ($b && !xa[$b] && Math.abs(ja.y) > 1e-4 && _a(Ob.t.p2, Qb)) {
var ac = i(Ob.p1), bc = kb.length;
if (sb(ac, Yb, Qb, {}, $b)) { Ob.p1.y = g(Ob.p1.y + Yb); Ob.mudou = true; }
if (kb.length === bc) Aa.push("trecho " + $b + ": manteve " + t(Vb, 2) + "% — a ponta de montante subiu " + t(Yb * 100, 1) + " cm");
return;
}
var cc = rb(Zb, Yb, Qb, {}, typeof Nb === "string" ? Nb : null);
if (cc || qa === "mudarSaida") { Ob.p2.y = g(Ob.p2.y - Yb); Ob.mudou = true; }
if (kb.length === _b && Yb > 1e-4) Aa.push((typeof Nb === "string" ? "trecho " + Nb : "a perna nova") + ": " + (qa === "aceitar" ? "na inclinação mínima do DN " + Sb + " (" + t(Tb, 1) + "%)" : "manteve " + t(Vb, 2) + "%") + " — a jusante desceu " + t(Yb * 100, 1) + " cm");
});
var ub = [], vb = [], wb = [], xb = [];
na.forEach(function (Nb) {
var Ob = Ua[Nb.id];
if (Ob.mudou && !(s(Ob.p1, Nb.p1) && s(Ob.p2, Nb.p2))) { var Pb = B(la, Nb, Ob.p1, Ob.p2), Qb = la.normTrecho(Pb); ub.push(Pb); vb.push(Nb.id); if (Qb) wb.push(Qb); else { xb.push("o tubo " + Nb.id + " ficaria com " + t(p(Ob.p1, Ob.p2) * 100, 1) + " cm (menos que o mínimo de 0,5 cm)"); wb.push(Nb); } }
else wb.push(Nb);
});
Wa.forEach(function (Nb) {
var Ob = Nb.base, Pb = { op: "trecho", id: Nb.id, sistema: Ob.sistema, material: Ob.material, dn: Ob.dn, p1: j(Nb.p1), p2: j(Nb.p2) };
["pn", "classe", "serie", "iso"].forEach(function (Rb) { if (Ob[Rb] != null && Ob[Rb] !== "") Pb[Rb] = Ob[Rb]; });
if (Nb.tomada) { Pb.continua = Nb.tomada; if (Ob.tomada) Pb.tomada = Ob.tomada; }
ub.push(Pb); var Qb = la.normTrecho(Pb); if (Qb) wb.push(Qb);
else xb.push("o trecho " + (Math.abs(Nb.p1.x - Nb.p2.x) + Math.abs(Nb.p1.z - Nb.p2.z) <= pa ? "vertical" : "novo") + " na ponta de " + Ob.id + " teria " + t(p(Nb.p1, Nb.p2) * 100, 1) + " cm — não cabe (o tubo mínimo é de 0,5 cm); arraste mais, ou use Tab para o modo antigo");
});
if (xb.length) return ra("Arraste recusado: " + xb[0] + ".");
var yb = oa.map(function (Nb) {
if (ib.p[Nb.id]) return ib.p[Nb.id];
var Ob = Xa[Nb.id]; if (!Ob) return Nb;
var Pb = C(Nb, Ob.y); Pb.x = g(Ob.x); Pb.z = g(Ob.z); if (Ob.prof != null) Pb.prof = Ob.prof; ub.push(Pb);
return la.normPeca(Pb) || Nb;
});
var zb = {}; Object.keys(ga || {}).forEach(function (Nb) { zb[Nb] = ga[Nb]; });
zb.instalacoes = {}; Object.keys(ma).forEach(function (Nb) { zb.instalacoes[Nb] = ma[Nb]; });
zb.instalacoes.trechos = wb; zb.instalacoes.pecas = yb;
if (Object.keys(Da).length || Object.keys(ib.f).length) {
zb.familias = e(ga.familias).map(function (Nb) {
if (Nb && ib.f[String(Nb.id)]) return ib.f[String(Nb.id)];
var Ob = Nb && Ea[String(Nb.id)]; if (!Ob) return Nb;
var Pb = g(Ob.y - f(Nb.y, 0));
ub.push({ op: "mover", id: Nb.id, cx: g(Ob.x), cz: g(Ob.z) });
if (Math.abs(Pb) > 1e-6) ub.push({ op: "elevar", ids: [Nb.id], dy: Pb });
var Qb = {}; Object.keys(Nb).forEach(function (Rb) { Qb[Rb] = Nb[Rb]; }); Qb.x = g(Ob.x); Qb.y = g(Ob.y); Qb.z = g(Ob.z); return Qb;
});
}
var Ab = la.rede(zb, ha);
function Bb(Nb) { return e(Nb.ramos).slice().sort().join("|") + "@" + Nb.sistema; }
var Cb = {}; ua.conexoes.forEach(function (Nb) { (Cb[Bb(Nb)] = Cb[Bb(Nb)] || []).push(Nb.tipo); });
var Db = [];
Ab.conexoes.forEach(function (Nb) {
var Ob = Cb[Bb(Nb)]; if (!Ob || Ob.indexOf(Nb.tipo) >= 0) return;
if (!e(Nb.ramos).some(function (Pb) { return vb.indexOf(Pb) >= 0; })) return;
Db.push({ id: Nb.id, de: Ob[0], para: Nb.tipo, ramos: Nb.ramos, x: Nb.x, y: Nb.y, z: Nb.z });
Aa.push("conexão trocada: " + la.nomeConexao(Ob[0], Nb.material).toLowerCase() + " → " + la.nomeConexao(Nb.tipo, Nb.material).toLowerCase() + " (" + Nb.ramos.join(" × ") + ")");
});
var Eb = [], Fb = [180, 157.5, 135, 90], Gb = {}, Hb = {};
wb.forEach(function (Nb) { Gb[Nb.id] = Nb; });
Ab.conexoes.forEach(function (Nb) {
var Ob = e(Nb.ramos); if (Ob.length !== 2 || !Ob.some(function (Vb) { return vb.indexOf(Vb) >= 0 || Wa.some(function (Wb) { return Wb.id === Vb; }); })) return;
var Pb = Ob.slice().sort().join("|"); if (Hb[Pb]) return; Hb[Pb] = 1;
var Qb = Gb[Ob[0]], Rb = Gb[Ob[1]]; if (!Qb || !Rb) return;
var Sb = { x: Nb.x, y: Nb.y, z: Nb.z };
if (z(Sb, Qb.p1, Qb.p2, pa) != null || z(Sb, Rb.p1, Rb.p2, pa) != null) return;
function Tb(Vb) { return p(Vb.p1, Sb) <= p(Vb.p2, Sb) ? r(Vb.p1, Vb.p2) : r(Vb.p2, Vb.p1); }
var Ub = Math.acos(Math.max(-1, Math.min(1, n(Tb(Qb), Tb(Rb))))) * 180 / Math.PI;
if (!Fb.some(function (Vb) { return Math.abs(Ub - Vb) <= 2.5; })) {
Eb.push({ ramos: Ob, angulo: Math.round(Ub * 10) / 10, x: Nb.x, y: Nb.y, z: Nb.z });
Aa.push("ângulo de " + t(180 - Ub, 1) + "° entre " + Ob.join(" × ") + ": não existe conexão (só 22,5°, 45° e 90°)");
}
});
var Ib = {}; ua.pontasLivres.forEach(function (Nb) { Ib[Nb.trecho] = (Ib[Nb.trecho] || 0) + 1; });
var Jb = {}; Ab.pontasLivres.forEach(function (Nb) { Jb[Nb.trecho] = (Jb[Nb.trecho] || 0) + 1; });
var Kb = Object.keys(Jb).filter(function (Nb) { return Jb[Nb] > (Ib[Nb] || 0); });
var Lb = [];
wb.forEach(function (Nb) {
if (vb.indexOf(Nb.id) < 0 && !Wa.some(function (Ub) { return Ub.id === Nb.id; })) return;
var Ob = p(Nb.p1, Nb.p2), Pb = { p1: 0, p2: 0 };
Ab.conexoes.forEach(function (Ub) {
if (e(Ub.ramos).indexOf(Nb.id) < 0) return;
["p1", "p2"].forEach(function (Vb) { if (p(Ub, Nb[Vb]) <= pa) Pb[Vb] = Math.max(Pb[Vb], D(Ub, Nb.dn)); });
});
var Qb = Pb.p1 + Pb.p2;
var Rb = Ob - Qb, Sb = E(Nb);
var Tb = va[Nb.id]; if (Tb && Ob >= p(Tb.p1, Tb.p2) - pa) return;
if (Rb < Sb) Lb.push({ id: Nb.id, comprimento: g(Ob), livre: g(Rb), bolsa: g(Sb) });
});
Lb.forEach(function (Nb) { Aa.push("o tubo " + Nb.id + " ficou CURTO: " + t(Nb.comprimento * 100, 1) + " cm, sobram " + t(Math.max(0, Nb.livre) * 100, 1) + " cm entre as conexões (a bolsa pede " + t(Nb.bolsa * 100, 1) + " cm)"); });
Kb.forEach(function (Nb) { Aa.push("a ligação do tubo " + Nb + " se desfaz (ponta solta nova)"); });
var Mb = { ok: true, erro: "", ops: ub, avisos: Aa, conflitos: kb, corrigir: [], confirmar: false, curtos: Lb, quebras: Kb, trocas: Db, angulos: Eb,
mudaram: vb, pontes: Wa.map(function (Nb) { return Nb.id; }), d: j(ja), modo: qa, estado1: zb };
if (kb.length && qa !== "mudarSaida") {
Mb.ok = false; Mb.ops = [];
Mb.erro = "Não cabe: " + kb[0].texto + " — a jusante precisa descer " + t(kb[0].falta * 100, 1) + " cm.";
if (!ka._semCorrigir) Mb.corrigir = I(ga, ha, ia, ja, ka, Mb);
return Mb;
}
if ((Lb.length || Kb.length || Eb.length) && !ka.confirmar) {
Mb.ok = false; Mb.confirmar = true;
Mb.erro = (Lb.length ? "O tubo " + Lb[0].id + " fica mais curto que as bolsas das conexões" : (Kb.length ? "A ligação do tubo " + Kb[0] + " se desfaz" :
"Fica um ângulo de " + t(180 - Eb[0].angulo, 1) + "° entre " + Eb[0].ramos.join(" × ") + " sem conexão que o faça")) + ": confirme para aplicar mesmo assim.";
}
return Mb;
}
function I(ga, ha, ia, ja, ka, la) {
var ma = [], na = {}; Object.keys(ka || {}).forEach(function (Da) { na[Da] = ka[Da]; }); na._semCorrigir = true; na.confirmar = true;
function oa(Da) { var Ea = {}; Object.keys(na).forEach(function (Fa) { Ea[Fa] = na[Fa]; }); Ea.inclinacao = Da; return Ea; }
var pa = c(), qa = la.conflitos[0];
var ra = H(ga, ha, ia, ja, oa("aceitar"));
ma.push({ id: "aceitar", rotulo: "Aceitar a inclinação menor (na mínima do DN)", ok: !!ra.ok, ops: ra.ok ? ra.ops : [], avisos: ra.avisos, erro: ra.ok ? "" : (ra.erro || "ainda não cabe") });
var sa = H(ga, ha, ia, ja, oa("mudarSaida"));
var ta = sa.conflitos && sa.conflitos.some(function (Da) { return Da.tipo === "aparelho" || Da.tipo === "tubo"; });
ma.push({ id: "mudarSaida", rotulo: "Descer a cota de saída (" + t(qa.falta * 100, 1) + " cm)", ok: !!sa.ops.length && !ta, ops: !ta ? sa.ops : [], avisos: sa.avisos, erro: ta ? "a saída é ponto de aparelho ou junção num tubo: não desce" : "" });
var ua = b("HidLigar", "./hidligar.js"), va = null, wa = qa && qa.trecho ? (la.estado1.instalacoes.trechos.filter(function (Da) { return Da.id === qa.trecho; })[0]) : null;
if (ua && ua.ligar && wa && (qa.tipo === "peca" || qa.tipo === "continua")) {
try {
var xa = {}; Object.keys(la.estado1).forEach(function (Da) { xa[Da] = la.estado1[Da]; });
xa.instalacoes = {}; Object.keys(la.estado1.instalacoes).forEach(function (Da) { xa.instalacoes[Da] = la.estado1.instalacoes[Da]; });
xa.instalacoes.trechos = la.estado1.instalacoes.trechos.filter(function (Da) { return Da.id !== wa.id; });
var ya = { tipo: "ponta", trecho: wa.id, x: wa.p1.x, y: wa.p1.y, z: wa.p1.z, sistema: wa.sistema, dn: wa.dn };
var za = qa.tipo === "peca" ? { tipo: "peca", id: qa.id, x: qa.x, y: qa.y, z: qa.z, sistema: wa.sistema, dn: wa.dn } : { tipo: "ponta", x: wa.p2.x, y: wa.p2.y, z: wa.p2.z, sistema: wa.sistema, dn: wa.dn };
va = ua.ligar(xa, ha, ya, za, { piso: wa.p1.y, semSeguir: true });
} catch (Da) { va = null; }
}
if (va && va.ok && va.opcoes.length) {
var Aa = H(ga, ha, ia, ja, oa("mudarSaida"));
var Ba = H(ga, ha, ia, ja, oa("aceitar"));
var Ca = (Ba.ops.length ? Ba.ops : Aa.ops).filter(function (Da) { return Da.id !== wa.id && !(Da.op === "peca" && Da.id === qa.id); });
ma.push({ id: "rota", rotulo: "Rota alternativa até a saída (" + va.opcoes[0].nome + ")", ok: true, ops: Ca.concat([{ op: "apagar", id: wa.id }]).concat(va.opcoes[0].ops), avisos: va.opcoes[0].avisos || [] });
} else ma.push({ id: "rota", rotulo: "Rota alternativa até a saída", ok: false, ops: [], erro: va && va.erro ? va.erro : "o traçado automático não achou outra rota" });
return ma;
}
function J(ga, ha, ia, ja) {
var ka = [], la = (ga && ga.instalacoes) || {};
e(ja).forEach(function (ma) { if (ma.tipo !== "boca" && ma.tipo !== "caixa" && ma.tipo !== "coluna") return; ka.push({ a: ma.a, b: ma.b, tipo: ma.tipo, texto: "alinhado " + ma.rotulo }); });
e(la.trechos).forEach(function (ma) { if (ha[ma.id] || q(ma.p1, ma.p2) <= 0.02) return; ka.push({ a: { x: ma.p1.x, z: ma.p1.z }, b: { x: ma.p2.x, z: ma.p2.z }, tipo: "tubo", texto: "alinhado ao tubo " + ma.id }); });
e(ga && ga.caixas).forEach(function (ma) {
if (ma.tipo !== "parede" || !(ma.comprimento > 0)) return;
var na = Math.cos(ma.rotY || 0), oa = Math.sin(ma.rotY || 0), pa = na, qa = -oa, ra = -qa, sa = pa, ta = ma.comprimento / 2, ua = (ma.espessura || 0) / 2;
function va(wa, xa, ya) { ka.push({ a: { x: ma.cx - pa * ta + ra * wa, z: ma.cz - qa * ta + sa * wa }, b: { x: ma.cx + pa * ta + ra * wa, z: ma.cz + qa * ta + sa * wa }, tipo: xa, texto: ya, parede: ma.id, face: Math.abs(wa) - (xa === "face" ? 0 : 0) }); }
va(0, "eixoParede", "no eixo da parede (embutido)");
[1, -1].forEach(function (wa) { va(wa * (ua + ia / 2), "face", "encostado na parede (face a " + t(ia / 2 * 100, 1) + " cm do eixo)"); ka[ka.length - 1].faceOff = wa * ua; ka[ka.length - 1].cx = ma; });
});
e(ga && ga.eixos).forEach(function (ma) { ka.push({ a: { x: ma.x0, z: ma.z0 }, b: { x: ma.x1, z: ma.z1 }, tipo: "eixo", texto: "no eixo " + ma.nome }); });
return ka;
}
function K(ga, ha, ia, ja) {
ja = ja || {};
var ka = f(ja.tol, 0.08), la = {}, ma = (ga && ga.instalacoes) || {}, na = {};
e(ma.trechos).forEach(function (Ea) { na[Ea.id] = Ea; });
e(ha).forEach(function (Ea) { la[h(Ea).replace(/^edit:/, "")] = 1; });
var oa = ja.ref, pa = f(ja.de, 0.05);
if (!oa) {
var qa = e(ha).map(function (Ea) { return na[h(Ea).replace(/^edit:/, "")]; }).filter(Boolean)[0];
if (qa) { pa = f(ja.de, 0) || (qa.dn || 50) / 1000; oa = q(qa.p1, qa.p2) > 0.02 ? { a: { x: qa.p1.x, z: qa.p1.z }, b: { x: qa.p2.x, z: qa.p2.z } } : { p: { x: qa.p1.x, z: qa.p1.z } }; }
}
var ra = { d: { x: ia.x, y: ia.y || 0, z: ia.z }, guia: null, distParede: null };
if (!oa) return ra;
var sa = J(ga, la, pa, ja.extra);
function ta(Ea, Fa) { var Ga = Fa.x - Ea.x, Ha = Fa.z - Ea.z, Ia = Math.sqrt(Ga * Ga + Ha * Ha) || 1; return { ux: Ga / Ia, uz: Ha / Ia, nx: -Ha / Ia, nz: Ga / Ia }; }
var ua = [];
if (oa.a) {
var va = ta(oa.a, oa.b), wa = { x: oa.a.x + ia.x, z: oa.a.z + ia.z };
sa.forEach(function (Ea) {
var Fa = ta(Ea.a, Ea.b); if (Math.abs(va.ux * Fa.uz - va.uz * Fa.ux) > 0.01) return;
var Ga = (wa.x - Ea.a.x) * va.nx + (wa.z - Ea.a.z) * va.nz;
ua.push({ l: Ea, delta: Ga, n: { x: va.nx, z: va.nz } });
});
} else {
var xa = { x: oa.p.x + ia.x, z: oa.p.z + ia.z };
sa.forEach(function (Ea) { var Fa = ta(Ea.a, Ea.b); ua.push({ l: Ea, delta: (xa.x - Ea.a.x) * Fa.nx + (xa.z - Ea.a.z) * Fa.nz, n: { x: Fa.nx, z: Fa.nz } }); });
}
ua.forEach(function (Ea) { if (Ea.l.tipo === "face") { var Fa = Math.abs(Ea.delta) + pa / 2; if (ra.distParede == null || Fa < ra.distParede) ra.distParede = g(Fa); } });
var ya = ua.filter(function (Ea) { return Math.abs(Ea.delta) <= ka; }).sort(function (Ea, Fa) { return Math.abs(Ea.delta) - Math.abs(Fa.delta); });
if (!ya.length) return ra;
var za = ya[0]; ra.d.x = g(ia.x - za.delta * za.n.x); ra.d.z = g(ia.z - za.delta * za.n.z); ra.guia = { tipo: za.l.tipo, texto: za.l.texto, a: za.l.a, b: za.l.b };
if (!oa.a) {
var Aa = { x: oa.p.x + ra.d.x, z: oa.p.z + ra.d.z }, Ba = za.n;
var Ca = ya.slice(1).filter(function (Ea) { return Math.abs(Ea.n.x * Ba.z - Ea.n.z * Ba.x) > 0.5; })[0];
if (Ca) { var Da = (Aa.x - Ca.l.a.x) * Ca.n.x + (Aa.z - Ca.l.a.z) * Ca.n.z; ra.d.x = g(ra.d.x - Da * Ca.n.x); ra.d.z = g(ra.d.z - Da * Ca.n.z); ra.guia.texto += " · " + Ca.l.texto; }
}
if (za.l.tipo === "face") ra.distParede = g(pa / 2);
return ra;
}
function L(ga) { return e(ga).map(function (ha) { return h(ha).replace(/^edit:/, ""); }); }
function M(ga) { return (ga.TOL || 0.001) + 0.002; }
function N(ga, ha, ia) {
var ja = {}; Object.keys(ga || {}).forEach(function (la) { ja[la] = ga[la]; });
var ka = {}; Object.keys((ga && ga.instalacoes) || {}).forEach(function (la) { ka[la] = ga.instalacoes[la]; });
if (ha) ka.trechos = ha;
if (ia) { if (ia.length) ka.acessorios = ia; else delete ka.acessorios; }
ja.instalacoes = ka; return ja;
}
function O(ga, ha) {
var ia = c(); if (!ia) return [];
var ja = (ga && ga.instalacoes) || {}, ka = L(ha), la = e(ja.trechos), ma = M(ia), na = [];
e(ja.acessorios).forEach(function (oa) {
if (!oa || !oa.a || !oa.b) return;
var pa = null, qa = null;
la.forEach(function (sa) {
if (sa.sistema !== oa.sistema) return;
if (!pa && p(sa.p2, oa.a) <= ma && p(sa.p1, oa.a) > ma) pa = sa;
if (!qa && p(sa.p1, oa.b) <= ma && p(sa.p2, oa.b) > ma) qa = sa;
});
var ra = { a: pa && ka.indexOf(pa.id) >= 0 ? pa.id : null, b: qa && ka.indexOf(qa.id) >= 0 ? qa.id : null };
if (ra.a || ra.b) na.push({ id: oa.id, nome: oa.nome || "registro", sistema: oa.sistema, lados: ra, antes: pa ? pa.id : null, depois: qa ? qa.id : null });
});
return na;
}
function P(ga) { return { ok: false, erro: ga, ops: [], avisos: [], conflitos: [], corrigir: [], curtos: [], quebras: [], trocas: [], mudaram: [], pontes: [] }; }
function Q(ga, ha) { return e(ga.ops).filter(function (ia) { return ia.op === "trecho" && ia.id === ha; })[0] || null; }
function R(ga, ha, ia, ja, ka, la) {
var ma = c(), na = ga.instalacoes, oa = M(ma), pa = e(na.acessorios);
var qa = e(na.trechos).map(function (Oa) { var Pa = {}; Object.keys(Oa).forEach(function (Qa) { Pa[Qa] = Oa[Qa]; }); return Pa; }), ra = {};
function sa(Oa) { while (ra[Oa] != null) Oa = ra[Oa]; return Oa; }
function ta(Oa) { return qa.filter(function (Pa) { return Pa.id === Oa; })[0] || null; }
var ua = la.map(function (Oa) { return { r: Oa, acc: pa.filter(function (Pa) { return Pa.id === Oa.id; })[0] }; }).filter(function (Oa) { return Oa.acc && Oa.r.antes && Oa.r.depois; });
if (ua.length !== la.length) return P("Não deu para juntar as metades do tubo ao redor do registro.");
var va = ua[0].acc.dir;
ua.sort(function (Oa, Pa) { return n(Oa.acc.centro, va) - n(Pa.acc.centro, va); });
var wa = {};
ua.forEach(function (Oa) {
var Pa = ta(sa(Oa.r.antes)), Qa = ta(sa(Oa.r.depois));
if (!Pa || !Qa || Pa.id === Qa.id) return;
Pa.p2 = { x: Qa.p2.x, y: Qa.p2.y, z: Qa.p2.z }; ra[Qa.id] = Pa.id; qa.splice(qa.indexOf(Qa), 1);
});
ua.forEach(function (Oa) {
var Pa = ta(sa(Oa.r.antes)); if (!Pa) return;
var Qa = p(Pa.p1, Pa.p2), Ra = r(Pa.p1, Pa.p2);
Oa.raiz = Pa.id; Oa.frac = Qa > 1e-9 ? n(l(Oa.acc.centro, Pa.p1), Ra) / Qa : 0.5;
wa[Pa.id] = 1;
});
var xa = []; L(ia).forEach(function (Oa) { var Pa = sa(Oa); if (xa.indexOf(Pa) < 0) xa.push(Pa); });
var ya = N(ga, qa, []);
var za = H(ya, ha, xa, ja, ka);
if (!za.ok) return za;
var Aa = [], Ba = [];
for (var Ca = ua.length - 1; Ca >= 0; Ca--) Aa.push({ op: "apagar", id: ua[Ca].acc.id });
for (var Da = 0; Da < ua.length; Da++) {
var Ea = ua[Da], Fa = Ea.acc, Ga = Q(za, Ea.raiz) || (function () { var Oa = ta(Ea.raiz); return { p1: Oa.p1, p2: Oa.p2 }; })();
var Ha = p(Ga.p1, Ga.p2), Ia = r(Ga.p1, Ga.p2), Ja = Ea.frac * Ha, Ka = Fa.comprimento;
if (Ja - Ka / 2 < oa * 2 || Ja + Ka / 2 > Ha - oa * 2) return P("O registro " + Fa.id + " não cabe no tubo depois deste movimento (sobraria menos tubo que o corpo dele). Mova menos ou escolha \"Deixar no lugar\".");
var La = k(Ga.p1, m(Ia, Ja));
var Ma = { op: "acessorio", id: Fa.id, famId: Fa.famId, tipoId: Fa.tipoId, x: g(La.x), y: g(La.y), z: g(La.z), comprimento: Fa.comprimento, trecho: Ea.r.antes, novoId: Ea.r.depois };
if (Fa.giro) Ma.giro = Fa.giro;
Ba.push(Ma);
}
var Na = {}; Object.keys(za).forEach(function (Oa) { Na[Oa] = za[Oa]; });
Na.ops = Aa.concat(e(za.ops), Ba);
Na.avisos = e(za.avisos).concat(ua.map(function (Oa) { return "o registro " + Oa.acc.id + " andou junto com o tubo"; }));
Na.registroModo = "junto"; Na.registros = la;
return Na;
}
function S(ga, ha, ia, ja, ka, la) {
var ma = c(), na = ga.instalacoes, oa = M(ma), pa = e(na.acessorios);
var qa = {}; la.forEach(function (Ja) { qa[Ja.id] = 1; });
var ra = N(ga, null, pa.filter(function (Ja) { return !qa[Ja.id]; }));
var sa = H(ra, ha, ia, ja, ka);
if (!sa.ok) return sa;
var ta = e(sa.ops).slice(), ua = 0, va = [], wa = null;
function xa(Ja) { var Ka; do { Ka = Ja + "-rg" + (++ua); } while (e(na.trechos).some(function (La) { return La.id === Ka; }) || ta.some(function (La) { return La.id === Ka; }) || va.some(function (La) { return La.id === Ka; })); return Ka; }
var ya = ["continua", "juntaIni", "juntaFim", "juntaMotivo", "comentarios", "pecaIni", "pecaFim", "tomada", "faseCriada", "faseDemolida"];
function za(Ja, Ka, La) {
var Ma = {}; Object.keys(Ja).forEach(function (Na) { Ma[Na] = Ja[Na]; });
ya.forEach(function (Na) { delete Ma[Na]; });
Ma.id = xa(Ja.id); Ma.p1 = j(Ka); Ma.p2 = j(La); return Ma;
}
function Aa(Ja) { for (var Ka = 0; Ka < ta.length; Ka++) if (ta[Ka].id === Ja.id && ta[Ka].op === "trecho") { ta[Ka] = Ja; return; } }
for (var Ba = 0; Ba < la.length; Ba++) {
var Ca = la[Ba], Da = pa.filter(function (Ja) { return Ja.id === Ca.id; })[0]; if (!Da) continue;
var Ea = Math.max(0.10, 3 * f(Da.dn, 25) / 1000);
[{ lado: "b", face: Da.b, k: "p1", sinal: 1 }, { lado: "a", face: Da.a, k: "p2", sinal: -1 }].forEach(function (Ja) {
var Ka = Ca.lados[Ja.lado]; if (!Ka) return;
var La = Q(sa, Ka); if (!La || p(La[Ja.k], Ja.face) <= oa) return;
var Ma = {}; Object.keys(La).forEach(function (Ua) { Ma[Ua] = La[Ua]; });
var Na = l(Ma[Ja.k], Ja.face), Oa = o(Na) > 1e-9 && o({ x: Na.y * Da.dir.z - Na.z * Da.dir.y, y: Na.z * Da.dir.x - Na.x * Da.dir.z, z: Na.x * Da.dir.y - Na.y * Da.dir.x }) <= 1e-4 * o(Na) + 1e-6;
if (Oa) {
if (n(Na, Da.dir) * Ja.sinal < 0) { wa = "O tubo entraria no corpo do registro " + Ca.id + "."; return; }
va.push(Ja.sinal > 0 ? za(La, Ja.face, Ma[Ja.k]) : za(La, Ma[Ja.k], Ja.face)); return;
}
var Pa = Ja.k === "p1" ? "p2" : "p1", Qa = r(Ma[Ja.k], Ma[Pa]), Ra = p(Ma.p1, Ma.p2);
if (Ra < Ea + 0.10) { wa = "O trecho " + Ka + " ficaria curto demais para religar o registro " + Ca.id + " (precisa de ao menos " + t((Ea + 0.10) * 100, 0) + " cm)."; return; }
var Sa = k(Ma[Ja.k], m(Qa, Ea)), Ta = k(Ja.face, m(Da.dir, Ja.sinal * Ea));
Ma[Ja.k] = j(Sa); Aa(Ma);
if (Ja.sinal > 0) { va.push(za(La, Ja.face, Ta)); va.push(za(La, Ta, Sa)); }
else { va.push(za(La, Sa, Ta)); va.push(za(La, Ta, Ja.face)); }
});
}
if (wa) return P(wa);
ta = ta.concat(va);
var Fa = e(na.trechos).map(function (Ja) { var Ka = Q({ ops: ta }, Ja.id); return Ka ? (ma.normTrecho(Ka) || Ja) : Ja; });
va.forEach(function (Ja) { var Ka = ma.normTrecho(Ja); if (Ka) Fa.push(Ka); });
var Ga = ma.rede(N(ga, Fa, null), ha), Ha = [];
la.forEach(function (Ja) { e(Ga.conectoresLivres).forEach(function (Ka) { if (Ka && (Ka.famInst === Ja.id || String(Ka.id || "").indexOf(Ja.id + ":") === 0)) Ha.push(Ka.id); }); });
if (Ha.length) return P("Deixar o registro no lugar deixaria a face dele solta (" + Ha.join(", ") + "): nada foi aplicado.");
var Ia = {}; Object.keys(sa).forEach(function (Ja) { Ia[Ja] = sa[Ja]; });
Ia.ops = ta;
Ia.avisos = e(sa.avisos).concat(la.map(function (Ja) { return "o registro " + Ja.id + " ficou no lugar; " + va.length + " perna(s) de tubo religam as faces dele"; }));
Ia.registroModo = "lugar"; Ia.registros = la; Ia.pernas = va.map(function (Ja) { return Ja.id; });
return Ia;
}
function T(ga, ha, ia, ja, ka) {
var la = H(ga, ha, ia, ja, ka); if (la.ok || la.confirmar || e(la.conflitos).length || !ka || !ka.manterAngulos || ka.ponta) return la;
var ma = b("HidLigado", "./hidligado.js"), na = ma && ma.arrastarTubo ? ma.arrastarTubo(ga, ha, ia, ja) : null; return na || la;
}
function U(ga, ha, ia, ja, ka) {
ka = ka || {};
var la = c(), ma = la && !ka.ponta ? O(ga, ia) : [];
if (!ma.length) return H(ga, ha, ia, ja, ka);
if (ka.registro !== "junto" && ka.registro !== "lugar") { var na = P("O trecho tem registro (" + ma.map(function (oa) { return oa.nome; }).join(", ") + "): escolha mover junto ou deixar no lugar."); na.pergunta = true; na.registros = ma; return na; }
return ka.registro === "junto" ? R(ga, ha, ia, ja, ka, ma) : S(ga, ha, ia, ja, ka, ma);
}
var V = Math.SQRT1_2, W = [{ x: 1, z: 0 }, { x: V, z: V }, { x: 0, z: 1 }, { x: -V, z: V }, { x: -1, z: 0 }, { x: -V, z: -V }, { x: 0, z: -1 }, { x: V, z: -V }];
var X = 1.5, Y = 0.05;
function Z(ga) { return { ok: false, erro: ga, ops: [], avisos: [], conflitos: [], corrigir: [], confirmar: false, curtos: [], quebras: [], trocas: [], angulos: [], mudaram: [], pontes: [], modo: "girar" }; }
function _(ga) { return ga >= 179 ? "reto: o joelho sai" : (ga >= 134 ? "joelho 45°" : "joelho 90°"); }
function $(ga, ha, ia) {
var ja = c(); if (!ja) return { erro: "Motor das instalações não carregado." };
var ka = (ga && ga.instalacoes) || { trechos: [] }, la = e(ka.trechos), ma = ja.TOL, na = h(ia).replace(/^edit:/, "");
var oa = ja.rede(ga, ha), pa = oa.conexoes.filter(function (wa) { return wa.id === na; })[0];
if (!pa) return { erro: "Conexão não encontrada." };
var qa = { x: pa.x, y: pa.y, z: pa.z }, ra = [];
la.forEach(function (wa) {
if (wa.sistema !== pa.sistema) return;
var xa = p(wa.p1, qa) <= ma ? "p1" : (p(wa.p2, qa) <= ma ? "p2" : null);
if (xa) ra.push({ t: wa, kN: xa, kFar: xa === "p1" ? "p2" : "p1", far: i(wa[xa === "p1" ? "p2" : "p1"]) });
else if (z(qa, wa.p1, wa.p2, ma) != null) ra.push({ t: wa, kN: null });
});
if (ra.length !== 2 || ra.some(function (wa) { return !wa.kN; })) return { erro: "Só o joelho de 2 trechos gira (esta conexão tem " + ra.length + ")." };
var sa = ra.map(function (wa) { return wa.t.id; });
if (oa.ligacoes.some(function (wa) { return sa.indexOf(wa.trecho) >= 0 && p(wa, qa) <= ma + ja.TOL_CONECTOR; })) return { erro: "O joelho está ligado a um aparelho ou caixa: não gira." };
if (oa.continuacoes.some(function (wa) { return sa.indexOf(wa.trecho) >= 0 && p(wa, qa) <= ma; })) return { erro: "O joelho é a espera de um trecho que continua fora do modelo: não gira." };
var ta = ra.some(function (wa) { var xa = q(wa.t.p1, wa.t.p2); return xa <= 0.02 || Math.abs(wa.t.p1.y - wa.t.p2.y) > 0.15 * xa; });
if (ta) return { erro: "Uma das pernas é vertical ou muito inclinada: o joelho só gira entre tubos deitados." };
if (e(ka.acessorios).some(function (wa) { return wa && (sa.indexOf(h(wa.trecho)) >= 0 || (wa.a && wa.b && ra.some(function (xa) { return p(xa.t.p1, wa.a) <= 0.05 || p(xa.t.p2, wa.a) <= 0.05 || p(xa.t.p1, wa.b) <= 0.05 || p(xa.t.p2, wa.b) <= 0.05; }))); })) return { erro: "Há registro numa das pernas: use o arraste do tubo." };
var ua = ja.SISTEMAS[pa.sistema], va = !!(ua && ua.gravidade);
if (va && ra[0].kN === ra[1].kN) return { erro: "As pernas não seguem o mesmo sentido do escoamento: o joelho não gira." };
return { I: ja, R0: oa, c: pa, N: qa, grav: va, legs: ra, ins: ka, TS: la };
}
function aa(ga, ha, ia) {
var ja = $(ga, ha, ia); if (ja.erro) return { ok: false, erro: ja.erro };
return { ok: true, N: ja.N, ids: ja.legs.map(function (ka) { return ka.t.id; }) };
}
function ba(ga, ha, ia, ja, ka) {
ka = ka || {};
var la = $(ga, ha, ia); if (la.erro) return Z(la.erro);
var ma = la.I, na = la.R0, oa = la.c, pa = la.N, qa = la.grav, ra = la.TS, sa = ma.TOL;
var ta = { x: f(ja && ja.x, NaN), z: f(ja && ja.z, NaN) };
if (!isFinite(ta.x) || !isFinite(ta.z)) return Z("Cursor inválido.");
var ua = la.legs[0], va = la.legs[1]; if (va.kN === "p2" && ua.kN === "p1") { ua = la.legs[1]; va = la.legs[0]; }
var wa = ua.far, xa = va.far, ya = { x: xa.x - wa.x, z: xa.z - wa.z }, za = Math.sqrt(ya.x * ya.x + ya.z * ya.z), Aa = [];
function Ba(kb) { return Aa.some(function (lb) { return Math.abs(lb.x - kb.x) < 1e-3 && Math.abs(lb.z - kb.z) < 1e-3; }); }
W.forEach(function (kb) {
W.forEach(function (lb) {
var mb = kb.x * lb.z - kb.z * lb.x; if (Math.abs(mb) < 1e-9) return;
var nb = kb.x * lb.x + kb.z * lb.z, ob = Math.abs(nb) < 1e-6 ? 90 : (Math.abs(nb + V) < 1e-6 ? 135 : 0); if (!ob) return;
var pb = (ya.x * lb.z - ya.z * lb.x) / mb, qb = (ya.x * kb.z - ya.z * kb.x) / mb;
if (pb < Y || qb < Y) return;
var rb = { x: wa.x + pb * kb.x, z: wa.z + pb * kb.z }; if (Ba(rb)) return;
rb.angulo = ob; rb.reto = false; rb.d = Math.sqrt(Math.pow(ta.x - rb.x, 2) + Math.pow(ta.z - rb.z, 2)); Aa.push(rb);
});
});
var Ca = Math.atan2(ya.z, ya.x) * 180 / Math.PI;
if (za >= 2 * Y && Math.abs(Ca / 45 - Math.round(Ca / 45)) * 45 <= 0.5) {
var Da = { x: ya.x / za, z: ya.z / za }, Ea = Math.max(Y, Math.min(za - Y, (ta.x - wa.x) * Da.x + (ta.z - wa.z) * Da.z));
var Fa = { x: wa.x + Da.x * Ea, z: wa.z + Da.z * Ea, angulo: 180, reto: true }; Fa.d = Math.sqrt(Math.pow(ta.x - Fa.x, 2) + Math.pow(ta.z - Fa.z, 2)); Aa.push(Fa);
}
if (!Aa.length) return Z("Com as pontas de lá onde estão, nenhum ângulo aceito (90°, 45° ou reto) fecha o joelho.");
Aa.sort(function (kb, lb) { return kb.d - lb.d; });
var Ga = Aa[0];
if (Ga.d > X) return Z("O cursor está a " + t(Ga.d) + " m da posição aceita mais perto: puxe para perto dela (90°, 45° ou reto).");
var Ha = Math.sqrt(Math.pow(Ga.x - wa.x, 2) + Math.pow(Ga.z - wa.z, 2)), Ia = Math.sqrt(Math.pow(xa.x - Ga.x, 2) + Math.pow(xa.z - Ga.z, 2)), Ja = Ha + Ia, Ka;
if (qa) {
var La = (wa.y - xa.y) / Ja * 100, Ma = Math.max(ma.declMinDn(oa.sistema, ua.t.dn), ma.declMinDn(oa.sistema, va.t.dn));
if (La < Ma - 1e-9) return Z("A declividade de ponta a ponta ficaria em " + t(La, 2) + "% e a mínima do DN " + Math.max(f(ua.t.dn, 0), f(va.t.dn, 0)) + " é " + t(Ma, 2) + "%: não gira (o esgoto não sobe contra o escoamento).");
Ka = wa.y - (wa.y - xa.y) * Ha / Ja;
} else Ka = wa.y + (xa.y - wa.y) * Ha / Ja;
var Na = { x: Ga.x, y: Ka, z: Ga.z }, Oa = [], Pa = [], Qa = [], Ra = {}, Sa = null, Ta = [], Ua = ua.t.id;
if (Ga.reto) {
var Va = ["material", "dn", "pn", "classe", "serie", "iso", "aplicacao"];
if (Va.some(function (kb) { return h(ua.t[kb]) !== h(va.t[kb]); })) return Z("As duas pernas são de material, DN ou classe diferentes: o joelho não vira reto sem luva/redução.");
var Wa = B(ma, ua.t, wa, xa);
var Xa = function (kb, lb) { return lb === "p1" ? { j: kb.juntaIni, pc: kb.pecaIni, cn: kb.continua === "p1" || kb.continua === "ambos" } : { j: kb.juntaFim, pc: kb.pecaFim, cn: kb.continua === "p2" || kb.continua === "ambos" }; };
var Ya = Xa(ua.t, ua.kFar), Za = Xa(va.t, va.kFar);
["juntaIni", "juntaFim", "juntaMotivo", "emenda", "pecaIni", "pecaFim", "continua"].forEach(function (kb) { delete Wa[kb]; });
if (Ya.j != null && Ya.j !== "") Wa.juntaIni = Ya.j;
if (Za.j != null && Za.j !== "") Wa.juntaFim = Za.j;
if (Ya.pc != null && Ya.pc !== "") Wa.pecaIni = Ya.pc;
if (Za.pc != null && Za.pc !== "") Wa.pecaFim = Za.pc;
if (Ya.cn || Za.cn) Wa.continua = Ya.cn && Za.cn ? "ambos" : (Ya.cn ? "p1" : "p2");
Oa.push(Wa); Oa.push({ op: "apagar", id: va.t.id }); Pa.push(ua.t.id); Sa = va.t.id;
var _a = ma.normTrecho(Wa);
ra.forEach(function (kb) { if (kb.id === ua.t.id) Qa.push(_a || kb); else if (kb.id !== va.t.id) Qa.push(kb); });
} else {
var $a = {};
[ua, va].forEach(function (kb) {
var lb = i(kb.t.p1), mb = i(kb.t.p2); if (kb.kN === "p1") lb = Na; else mb = Na;
var nb = B(ma, kb.t, lb, mb); Oa.push(nb); Pa.push(kb.t.id); $a[kb.t.id] = ma.normTrecho(nb) || kb.t;
});
ra.forEach(function (kb) { Qa.push($a[kb.id] || kb); });
}
var ab = p(Na, pa);
var bb = { ok: true, erro: "", ops: Oa, avisos: Ta, conflitos: [], corrigir: [], confirmar: false, curtos: [], quebras: [], trocas: [], angulos: [], mudaram: Pa, pontes: [], modo: "girar",
angulo: Ga.angulo, reto: !!Ga.reto, N: i(pa), N2: j(Na), d: j({ x: Na.x - pa.x, y: Na.y - pa.y, z: Na.z - pa.z }), apagado: Sa, rotulo: _(Ga.angulo) };
if (ab < 1e-3 && !Ga.reto) { bb.ops = []; bb.mudaram = []; bb.avisos.push("o joelho já está nessa posição"); return bb; }
Object.keys(ga || {}).forEach(function (kb) { Ra[kb] = ga[kb]; });
Ra.instalacoes = {}; Object.keys(la.ins).forEach(function (kb) { Ra.instalacoes[kb] = la.ins[kb]; }); Ra.instalacoes.trechos = Qa;
bb.estado1 = Ra;
var cb = ma.rede(Ra, ha), db = oa.tipo;
var eb = cb.conexoes.filter(function (kb) { return !Ga.reto && kb.sistema === oa.sistema && p(kb, Na) <= sa && e(kb.ramos).length === 2; })[0];
if (eb && eb.tipo !== db) Ta.push("conexão trocada: " + ma.nomeConexao(db, oa.material).toLowerCase() + " → " + ma.nomeConexao(eb.tipo, eb.material).toLowerCase());
if (eb && eb.tipo !== db && /^(joelho90|curva90)$/.test(eb.tipo) && ma.SISTEMAS[oa.sistema] && ma.SISTEMAS[oa.sistema].gravidade && e(eb.ramos).every(function (kb) {
var lb = Qa.filter(function (nb) { return nb.id === kb; })[0], mb = lb ? r(lb.p1, lb.p2) : null; return !!mb && Math.abs(mb.y) < 0.15;
})) Ta.push("joelho de 90° no horizontal do esgoto: a NBR 8160 pede peças de ângulo central até 45° — prefira o joelho de 45°");
if (Ga.reto) Ta.push("o joelho sai: " + ua.t.id + " e " + va.t.id + " viram um trecho só (" + ua.t.id + ")");
bb.tipoNovo = eb ? eb.tipo : null;
var fb = [180, 157.5, 135, 90], gb = {}, hb = {};
Qa.forEach(function (kb) { gb[kb.id] = kb; });
cb.conexoes.forEach(function (kb) {
var lb = e(kb.ramos); if (lb.length !== 2 || !lb.some(function (sb) { return Pa.indexOf(sb) >= 0; })) return;
var mb = lb.slice().sort().join("|"); if (hb[mb]) return; hb[mb] = 1;
var nb = gb[lb[0]], ob = gb[lb[1]]; if (!nb || !ob) return;
var pb = { x: kb.x, y: kb.y, z: kb.z };
if (z(pb, nb.p1, nb.p2, sa) != null || z(pb, ob.p1, ob.p2, sa) != null) return;
var qb = function (sb) { return p(sb.p1, pb) <= p(sb.p2, pb) ? r(sb.p1, sb.p2) : r(sb.p2, sb.p1); };
var rb = Math.acos(Math.max(-1, Math.min(1, n(qb(nb), qb(ob))))) * 180 / Math.PI;
if (!fb.some(function (sb) { return Math.abs(rb - sb) <= 2.5; })) { bb.angulos.push({ ramos: lb, angulo: Math.round(rb * 10) / 10, x: kb.x, y: kb.y, z: kb.z }); Ta.push("ângulo de " + t(180 - rb, 1) + "° entre " + lb.join(" × ") + ": não existe conexão (só 22,5°, 45° e 90°)"); }
});
var ib = {}; na.pontasLivres.forEach(function (kb) { var lb = Sa && kb.trecho === Sa ? Ua : kb.trecho; ib[lb] = (ib[lb] || 0) + 1; });
var jb = {}; cb.pontasLivres.forEach(function (kb) { jb[kb.trecho] = (jb[kb.trecho] || 0) + 1; });
bb.quebras = Object.keys(jb).filter(function (kb) { return jb[kb] > (ib[kb] || 0); });
Qa.forEach(function (kb) {
if (Pa.indexOf(kb.id) < 0 || Ga.reto) return;
var lb = ra.filter(function (qb) { return qb.id === kb.id; })[0], mb = p(kb.p1, kb.p2), nb = { p1: 0, p2: 0 };
cb.conexoes.forEach(function (qb) { if (e(qb.ramos).indexOf(kb.id) < 0) return; ["p1", "p2"].forEach(function (rb) { if (p(qb, kb[rb]) <= sa) nb[rb] = Math.max(nb[rb], D(qb, kb.dn)); }); });
var ob = mb - nb.p1 - nb.p2, pb = E(kb);
if (lb && mb >= p(lb.p1, lb.p2) - sa) return;
if (ob < pb) bb.curtos.push({ id: kb.id, comprimento: g(mb), livre: g(ob), bolsa: g(pb) });
});
bb.curtos.forEach(function (kb) { Ta.push("o tubo " + kb.id + " ficou CURTO: " + t(kb.comprimento * 100, 1) + " cm, sobram " + t(Math.max(0, kb.livre) * 100, 1) + " cm entre as conexões (a bolsa pede " + t(kb.bolsa * 100, 1) + " cm)"); });
bb.quebras.forEach(function (kb) { Ta.push("a ligação do tubo " + kb + " se desfaz (ponta solta nova)"); });
if ((bb.curtos.length || bb.quebras.length || bb.angulos.length) && !ka.confirmar) {
bb.ok = false; bb.confirmar = true;
bb.erro = bb.curtos.length ? "O tubo " + bb.curtos[0].id + " fica mais curto que as bolsas das conexões: confirme para aplicar mesmo assim."
: (bb.quebras.length ? "A ligação do tubo " + bb.quebras[0] + " se desfaz: confirme para aplicar mesmo assim."
: "Fica um ângulo de " + t(180 - bb.angulos[0].angulo, 1) + "° entre " + bb.angulos[0].ramos.join(" × ") + " sem conexão que o faça: confirme para aplicar mesmo assim.");
}
return bb;
}
var ca = { VERSAO: 2, girarJoelho: ba, girarPossivel: aa, arrastar: H, arrastarOuLevar: T, encaixe: K, _interior: z, _opTrecho: B, _opPeca: C, _redeDe: G, registrosAfetados: O, arrastarComRegistro: U, ehCaixaFam: w, ehPontoEle: x };
if (typeof document !== "undefined") {
var da = function () { return a.BIM || null; };
var ea = function (ga) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(ga); } catch (ha) {} };
var fa = {
_a: null, _ultimo: null, _painel: null, _cota: null, _rot: null,
pode: function (ga) {
var ha = a.BimInstUI, ia = da(), ja = h(ga);
if (!ha || !ha.ehInst || !ia || !/^edit:/.test(ja) || /^edit:ac\d/.test(ja)) return false;
if (ha._previaHidro && !ha._previaHidro()) return false;
try { var ka = ia.editarEstado ? ia.editarEstado() : null; if (!ka || !ka.estado) return false; } catch (la) { return false; }
return !!ha.ehInst(ja) || w(ja) || y(ja);
},
_est: function () { var ga = da(); try { var ha = ga.editarEstado(); return ha ? ha.estado : null; } catch (ia) { return null; } },
_aval: function () { var ga = da(); return function (ha, ia, ja) { return ga.familiaAvaliar(ha, ia, ja); }; },
_def: function (ga) { var ha = a.Bim2D; return ha && ha.def ? ha.def(ga) : null; },
_ponto: function (ga) {
var ha = this._a, ia = da(); if (!ha || !ga) return null;
if (ha.vista === "3d") { var ja = ia && ia.pontoPlanoY ? ia.pontoPlanoY(ga.clientX, ga.clientY, ha.y0) : null; return ja ? { x: ja.x, y: ha.y0, z: ja.z } : null; }
var ka = a.Bim2D, la = ka && ka._cache ? ka._cache[ha.vista] : null, ma = la && (la.svg || (la.el && la.el.querySelector ? la.el.querySelector("svg") : null));
if (!ma || !ma.getScreenCTM) return null;
var na = ma.getScreenCTM(); if (!na) return null;
var oa = ma.createSVGPoint(); oa.x = ga.clientX; oa.y = ga.clientY; var pa = oa.matrixTransform(na.inverse()), qa = this._def(ha.vista);
if (!qa) return null;
if (qa.tipo === "planta") return { x: (qa.p6 === "forro" || qa.p6base === "forro") ? -pa.x : pa.x, y: ha.y0, z: pa.y };
var ra = a.BimInstCon; return ra && ra.doDesenho ? ra.doDesenho(qa, { x: pa.x, y: pa.y }) : null;
},
iniciar: function (ga, ha, ia, ja) {
var ka = da(), la = a.BimInstUI; if (!ka || !la || !this.pode(ha)) return false;
this.fecharPainel(); this._fecharCota();
var ma = (ka.selecao().uids || []).filter(function (xa) { return /^edit:/.test(xa) && !/^edit:ac\d/.test(xa) && (la.ehInst(xa) || w(xa) || y(xa)); });
if (ma.indexOf(ha) < 0) { ka.selecionar([ha], "trocar"); ma = [ha]; }
var na = this._est(); if (!na) return false;
var oa = ha.slice(5), pa = e(na.instalacoes && na.instalacoes.trechos).filter(function (xa) { return xa.id === oa; })[0];
this._regEscolha = null;
this._a = { vista: ga, uid: ha, alvos: ma.slice(), E: na, y0: 0, base: null, d: { x: 0, y: 0, z: 0 }, dig: "", res: null, ponta: null, t: pa, ev: null };
var qa = this._a;
qa.y0 = ja && isFinite(ja.y) ? ja.y : (pa ? (pa.p1.y + pa.p2.y) / 2 : 0);
var ra = ma.length === 1 && !pa ? aa(na, this._aval(), oa) : null;
qa.giravel = !!(ra && ra.ok); qa.modo = qa.giravel ? "girar" : "deslocar"; qa.cx = qa.giravel ? oa : null; qa.N = qa.giravel ? ra.N : null;
if (qa.giravel) qa.y0 = ra.N.y;
var sa = ga === "3d" ? (ja ? { x: ja.x, y: qa.y0, z: ja.z } : this._ponto(ia)) : this._ponto(ia);
if (!sa) { this._a = null; return false; }
qa.base = sa;
if (ga === "3d" && ia && ia.clientX != null && a.BimEixo) { qa.p0px = { x: ia.clientX, y: ia.clientY }; qa.eixo = null; qa.shiftAnt = false; qa.vet = a.BimEixo.vetores(function (xa, ya, za) { return ka.telaDe(xa, ya, za); }, sa); }
if (pa && ma.length === 1) {
var ta = p(pa.p1, pa.p2), ua = Math.max(0.12, 0.15 * ta), va = ga === "3d" || this._def(ga) && this._def(ga).tipo === "planta";
var wa = function (xa) { return va ? q(sa, xa) : p(sa, xa); };
if (!(va && q(pa.p1, pa.p2) <= 0.02) && ta > 3 * ua / 1.5) { if (wa(pa.p1) <= ua) qa.ponta = "p1"; else if (wa(pa.p2) <= ua) qa.ponta = "p2"; }
}
if (qa.giravel) ea("Girando o joelho — puxe para o ângulo aceito (90°, 45° ou reto); Tab alterna 'deslocar'; Esc cancela.");
else ea((qa.ponta ? "Esticando a ponta do tubo " + oa : "Arrastando " + (ma.length > 1 ? ma.length + " peças" : (pa ? "o tubo " + oa : "a peça"))) + " — digite a distância e Enter; Esc cancela.");
this._teclas(true);
return true;
},
_desloc: function (ga, ha) {
var ia = this._a, ja = l(ga, ia.base), ka = ia.t;
if ((ia.vista === "3d" && !ia.eixo) || (ia.vista !== "3d" && this._def(ia.vista) && this._def(ia.vista).tipo === "planta")) ja.y = 0;
else if (!ha) { var la = Math.sqrt(ja.x * ja.x + ja.z * ja.z); if (la < 0.35 * Math.abs(ja.y)) { ja.x = 0; ja.z = 0; } else if (Math.abs(ja.y) < 0.35 * la) ja.y = 0; }
if (ka && !ia.ponta && ia.vista !== "3d" && !(this._def(ia.vista) && this._def(ia.vista).tipo === "planta")) { }
else if (ka && !ia.ponta && q(ka.p1, ka.p2) > 0.02 && !ha) {
var ma = r({ x: ka.p1.x, y: 0, z: ka.p1.z }, { x: ka.p2.x, y: 0, z: ka.p2.z }), na = ja.x * ma.x + ja.z * ma.z, oa = -ma.z, pa = ma.x, qa = ja.x * oa + ja.z * pa;
if (Math.abs(na) < 0.4 * Math.abs(qa)) na = 0; else if (Math.abs(qa) < 0.4 * Math.abs(na)) qa = 0;
ja.x = na * ma.x + qa * oa; ja.z = na * ma.z + qa * pa;
}
var ra = null, sa = null;
this._guias = null;
if (!ia.ponta && (ja.y === 0) && !ha) {
var ta = this._pxM(); var ua = K(ia.E, ia.alvos, ja, { tol: 12 * ta, extra: this._refsArr(ia).linhas });
ja = ua.d; ra = ua.guia; sa = ua.distParede;
if (ra) this._guias = [{ a: { x: ra.a.x, y: null, z: ra.a.z }, b: { x: ra.b.x, z: ra.b.z }, tipo: ra.tipo, rotulo: ra.texto.replace(/^alinhado /, "") }];
} else if (ia.ponta && ia.t && !ha && a.HidGuias) {
var va = ia.ponta === "p1" ? ia.t.p2 : ia.t.p1, wa = ia.t[ia.ponta], xa = wa.x - va.x, ya = wa.z - va.z, za = Math.sqrt(xa * xa + ya * ya);
if (za > 0.02) {
var Aa = a.HidGuias.encaixar({ x: wa.x + ja.x, z: wa.z + ja.z }, this._refsArr(ia), { tol: 10 * this._pxM(), de: va, dir: { x: xa / za, z: ya / za } });
if (Aa) { ja = { x: Aa.p.x - wa.x, y: ja.y, z: Aa.p.z - wa.z }; this._guias = Aa.guias; }
}
}
var Ba = Math.sqrt(ja.x * ja.x + ja.y * ja.y + ja.z * ja.z);
if (ia.dig && Ba > 1e-6) { var Ca = f(ia.dig.replace(",", "."), NaN); if (isFinite(Ca) && Ca > 0) ja = m(ja, Ca / Ba); }
return { d: ja, guia: ra, distParede: sa };
},
_deslocEixo: function (ga) {
var ha = a.BimEixo, ia = { x: ga.ev.clientX - ga.p0px.x, y: ga.ev.clientY - ga.p0px.y };
var ja = !!ga.ev.shiftKey; if (ja && !ga.shiftAnt && ga.eixo) ga.eixo = ha.proximo(ga.eixo); ga.shiftAnt = ja;
if (!ga.eixo) ga.eixo = ha.escolher(ia, ga.vet);
if (!ga.eixo) { ha.esconderGuia(); return { d: { x: 0, y: 0, z: 0 }, guia: null, distParede: null }; }
var ka = ha.distancia(ia, ga.vet[ga.eixo]), la = ha.UNIT[ga.eixo], ma = { x: la.x * ka, y: la.y * ka, z: la.z * ka }, na = null, oa = null;
if (ga.eixo !== "y" && !ga.ev.altKey && o(ma) > 1e-6) { var pa = K(ga.E, ga.alvos, ma, { tol: 12 * this._pxM() }); ma = ha.travar(pa.d, ga.eixo); na = pa.guia; oa = pa.distParede; }
var qa = o(ma);
if (ga.dig && qa > 1e-6) { var ra = f(ga.dig.replace(",", "."), NaN); if (isFinite(ra) && ra > 0) ma = m(ma, ra / qa); }
ka = ma.x * la.x + ma.y * la.y + ma.z * la.z;
ha.mostrarGuia(ga.eixo, ga.base, k(ga.base, ma), ka);
return { d: ma, guia: na, distParede: oa };
},
_refsArr: function (ga) {
if (ga.refs) return ga.refs;
var ha = a.HidGuias, ia = c(), ja = [];
if (!ha) return (ga.refs = { linhas: [], cotas: [] });
try { ja = ia.conectoresDoEstado(ga.E, this._aval()); } catch (ka) { ja = []; }
return (ga.refs = ha.referencias(ga.E, { conectores: ja, fora: ga.alvos }));
},
_pxM: function () {
var ga = this._a, ha = da();
if (ga.vista === "3d") { var ia = ha.telaDe(ga.base.x, ga.base.y, ga.base.z), ja = ha.telaDe(ga.base.x + 1, ga.base.y, ga.base.z); var ka = ia && ja ? Math.sqrt(Math.pow(ja.x - ia.x, 2) + Math.pow(ja.y - ia.y, 2)) : 100; return 1 / Math.max(ka, 1); }
var la = a.Bim2D, ma = la && la._cache ? la._cache[ga.vista] : null, na = ma && (ma.svg || (ma.el && ma.el.querySelector ? ma.el.querySelector("svg") : null)), oa = na && na.getScreenCTM ? na.getScreenCTM() : null;
return oa && oa.a > 0 ? 1 / oa.a : 0.01;
},
mover: function (ga) {
var ha = this._a; if (!ha) return false;
ha.ev = { clientX: ga.clientX, clientY: ga.clientY, shiftKey: !!ga.shiftKey, altKey: !!ga.altKey };
if (ha.raf) return true;
var ia = this;
ha.raf = (typeof requestAnimationFrame === "function" ? requestAnimationFrame : setTimeout)(function () { ha.raf = null; ia._calcular(); }, 16);
return true;
},
_calcular: function () {
var ga = this._a, ha = da(); if (!ga || !ga.ev) return;
var ia;
if (ga.modo === "girar") {
var ja = this._ponto(ga.ev); if (!ja) return;
if (a.BimEixo) { try { a.BimEixo.esconderGuia(); } catch (ma) {} }
var ka = ba(ga.E, this._aval(), ga.cx, { x: ja.x - (ga.base.x - ga.N.x), z: ja.z - (ga.base.z - ga.N.z) }, {});
ga.res = ka; ga.guia = null; ga.distParede = null;
ga.d = (ka.ok || ka.confirmar) && ka.d ? { x: ka.d.x, y: ka.d.y, z: ka.d.z } : { x: 0, y: 0, z: 0 };
try { ha.editarPreviaInst(ka.ops && ka.ops.length ? ka.ops : []); } catch (ma) {}
this._tubos(ga); this._rotulo(ga.ev, ga); return;
}
if (ga.p0px && ga.vista === "3d" && !ga.ponta) ia = this._deslocEixo(ga);
else { var la = this._ponto(ga.ev); if (!la) return; ia = this._desloc(la, ga.ev.shiftKey || ga.ev.altKey); }
ga.d = ia.d; ga.guia = ia.guia; ga.distParede = ia.distParede;
this._simbolo(ga, ga.d);
if (a.HidGuias) a.HidGuias.desenhar(this._guias, ga.y0, function () { return !!a.BimInstArr._a; });
ga.res = o(ga.d) > 1e-4 ? T(ga.E, this._aval(), ga.alvos, ga.d, { ponta: ga.ponta, _semCorrigir: true, manterAngulos: !ga.livre }) : null;
try { ha.editarPreviaInst(ga.res && ga.res.ops.length ? ga.res.ops : []); } catch (ma) {}
this._tubos(ga); this._rotulo(ga.ev, ga);
},
_simbolo: function (ga, ha) {
var ia = a.Bim2D, ja = ga && ia && ia._cache ? ia._cache[ga.vista] : null, ka = ja ? this._def(ga.vista) : null;
if (!ja || !ja.el || !ja.el.querySelectorAll || !ka || ka.tipo !== "planta") return;
var la = (ka.p6 === "forro" || ka.p6base === "forro") ? -1 : 1;
e(Array.prototype.slice.call(ja.el.querySelectorAll("[data-d2-peca],[data-sl-simbolo]"))).forEach(function (ma) {
var na = ma.getAttribute("data-d2-peca") || ma.getAttribute("data-sl-simbolo");
ma.style.translate = ha && ga.alvos.indexOf(na) >= 0 ? (la * ha.x) + "px " + ha.z + "px" : "";
});
},
_tubos: function (ga) {
var ha = a.BimTuboArraste; if (!ha) return;
ga.medida = "";
var ia = ga.res;
if (!ia) { ha.limpar(); return; }
var ja = ia.ops && ia.ops.length ? ia.ops : null, ka = !ia.ok && !ia.confirmar;
if (!ja) { if (ia.ok) { ha.limpar(); return; } ja = ha.translado(ga.E, ga.alvos, ga.d, ga.ponta); ka = true; }
var la = ha.quadro(ga.E, ja), ma = la.tubos.filter(function (na) { return (ga.t && na.id === ga.t.id) || ga.alvos.indexOf("edit:" + na.id) >= 0; })[0] || la.tubos[0];
ga.medida = ma ? ha.medida(ma) : "";
ha.desenhar(la, { erro: ka });
},
_rotulo: function (ga, ha) {
if (!this._rot) { this._rot = document.createElement("div"); this._rot.className = "bim-inst-arr-cota"; this._rot.style.cssText = "position:fixed;z-index:60;pointer-events:none;background:#0b3b5c;color:#fff;font:600 12px/1.3 sans-serif;padding:3px 7px;border-radius:4px;box-shadow:0 1px 4px rgba(0,0,0,.35);white-space:nowrap;white-space:pre-line"; document.body.appendChild(this._rot); }
if (ha.modo === "girar") {
var ia = ha.res, ja = !ia ? "…" : (ia.ok ? (ia.ops && ia.ops.length ? ia.rotulo + (ia.avisos.filter(function (ma) { return !/^conexão trocada/.test(ma); }).length ? " · " + ia.avisos.filter(function (ma) { return !/^conexão trocada/.test(ma); })[0] : "") : "sem mudança") : (ia.confirmar ? ia.rotulo + " · ⚠ " + ia.erro : "⚠ " + ia.erro));
ja += " · Tab: deslocar";
this._rot.textContent = (ha.medida ? ha.medida + "\n" : "") + ja; this._rot.style.left = (ga.clientX + 16) + "px"; this._rot.style.top = (ga.clientY + 14) + "px"; this._rot.style.display = "block";
this._rot.setAttribute("data-dist", String(g(o(ha.d)))); this._rot.setAttribute("data-modo", "girar"); this._rot.setAttribute("data-angulo", ia && ia.angulo ? String(ia.angulo) : "");
ea("Girando o joelho: " + ja + " (Esc cancela).");
return;
}
this._rot.setAttribute("data-modo", "deslocar"); this._rot.setAttribute("data-manter", ha.livre || ha.ponta ? "0" : "1");
var ka = o(ha.d), la = (ha.ponta ? "" : (ha.livre ? "[girando vizinhos · Tab: manter ângulos] " : "[ângulos mantidos · Tab: girar vizinhos] ")) + (ha.dig ? "⌨ " + ha.dig + " m" : "↔ " + t(ka) + " m") + (ha.distParede != null ? " · parede " + t(ha.distParede * 100, 1) + " cm" : "") + (ha.guia ? " · " + ha.guia.texto : "");
if (ha.res && !ha.res.ok && ha.res.erro) la += " · ⚠ " + ha.res.erro;
else if (ha.res && ha.res.trocas && ha.res.trocas.length) la += " · ⚠ conexão trocada";
this._rot.textContent = (ha.medida ? ha.medida + "\n" : "") + la; this._rot.style.left = (ga.clientX + 16) + "px"; this._rot.style.top = (ga.clientY + 14) + "px"; this._rot.style.display = "block";
this._rot.setAttribute("data-dist", String(g(ka)));
ea("Arrastando: " + la + " (Esc cancela).");
},
_tirarRotulo: function () { if (this._rot) this._rot.style.display = "none"; if (a.BimTuboArraste) a.BimTuboArraste.limpar(); if (a.HidGuias) a.HidGuias.limpar(); this._guias = null; },
_teclas: function (ga) {
var ha = this;
if (!this._tk) this._tk = function (ia) {
var ja = ha._a; if (!ja) return;
if (ia.key === "Escape") { ia.preventDefault(); ia.stopPropagation(); ha.cancelar(); return; }
if (ia.key === "Tab" && ja.giravel) { ia.preventDefault(); ia.stopPropagation(); ja.modo = ja.modo === "girar" ? "deslocar" : "girar"; ja.dig = ""; ha._calcular(); return; }
if (ia.key === "Tab" && !ja.giravel && !ja.ponta) { ia.preventDefault(); ia.stopPropagation(); ja.livre = !ja.livre; ha._calcular(); return; }
if (ja.modo === "girar" && ia.key !== "Enter") return;
if (/^[0-9]$/.test(ia.key) || ia.key === "," || ia.key === ".") { ja.dig += ia.key; }
else if (ia.key === "Backspace") ja.dig = ja.dig.slice(0, -1);
else if (ia.key === "Enter") { ia.preventDefault(); ia.stopPropagation(); ha._calcular(); ha.soltar(null); return; }
else return;
ia.preventDefault(); ia.stopPropagation(); ha._calcular();
};
if (ga) document.addEventListener("keydown", this._tk, true); else document.removeEventListener("keydown", this._tk, true);
},
cancelar: function () {
var ga = this._a, ha = da(); if (!ga) return false;
this._a = null; this._simbolo(ga, null); this._teclas(false); this._tirarRotulo(); if (a.BimEixo) a.BimEixo.esconderGuia();
try { ha.editarPreviaInst([]); } catch (ia) {}
ea("Arraste cancelado.");
return true;
},
soltar: function (ga) {
var ha = this._a, ia = da(); if (!ha) return false;
if (ga && ga.clientX != null) { ha.ev = { clientX: ga.clientX, clientY: ga.clientY, shiftKey: !!ga.shiftKey, altKey: !!ga.altKey }; this._calcular(); }
this._a = null; this._teclas(false); this._tirarRotulo(); if (a.BimEixo) a.BimEixo.esconderGuia();
try { ia.editarPreviaInst([]); } catch (na) {}
if (ha.modo === "girar") {
var ja = ha.res, ka = { alvos: ja ? e(ja.mudaram).map(function (na) { return "edit:" + na; }) : [], d: ha.d, ponta: null, girar: true, rotulo: ja && ja.rotulo, x: ha.ev ? ha.ev.clientX : 200, y: ha.ev ? ha.ev.clientY : 200 };
if (!ja) { ea("Nada foi movido."); return true; }
if (ja.ok) { if (!ja.ops.length) { ea("O joelho já está nessa posição."); return true; } this.aplicar(ja.ops, ja.avisos, ka); return true; }
if (ja.confirmar) { this.painel(ja, ka); return true; }
ea("Girar o joelho: " + ja.erro); return true;
}
if (o(ha.d) < 1e-4) { this._simbolo(ha, null); ea("Nada foi movido."); return true; }
var la = { alvos: ha.alvos, d: ha.d, ponta: ha.ponta, x: ha.ev ? ha.ev.clientX : 200, y: ha.ev ? ha.ev.clientY : 200 }, ma = this;
la.manterAngulos = !ha.livre;
this._resolver(ha.E, ha.alvos, ha.d, { ponta: ha.ponta, manterAngulos: !ha.livre }, la, function (na) {
if (na.ok) { ma.aplicar(na.ops, na.avisos, la); return; }
if (na.conflitos && na.conflitos.length) { ma.painel(na, la); return; }
if (na.confirmar) { ma.painel(na, la); return; }
ma._simbolo(ha, null); ea("Arrastar: " + na.erro);
});
return true;
},
_regEscolha: null,
_regVale: function () { var ga = this._regEscolha; if (ga && Date.now() - ga.t < 2500) { ga.t = Date.now(); return ga.v; } return null; },
_resolver: function (ga, ha, ia, ja, ka, la) {
var ma = ja && ja.ponta ? [] : O(ga, ha), na = this;
if (!ma.length) { la(T(ga, this._aval(), ha, ia, ja)); return; }
function oa(qa) {
na._regEscolha = { v: qa, t: Date.now() };
var ra = {}; Object.keys(ja || {}).forEach(function (sa) { ra[sa] = ja[sa]; }); ra.registro = qa;
la(U(ga, na._aval(), ha, ia, ra));
}
var pa = this._regVale(); if (pa) { oa(pa); return; }
this._perguntarRegistro(ma, ka && ka.x, ka && ka.y, function (qa) { if (!qa) { ea("Cancelado: nada mudou."); return; } oa(qa); });
},
_perguntarRegistro: function (ga, ha, ia, ja) {
this._fecharPerguntaReg();
var ka = this, la = document.createElement("div"), ma = ga.map(function (oa) { return oa.nome + (oa.id ? " " + oa.id : ""); }).join(", ");
la.className = "bim-inst-arr-registro"; la.setAttribute("role", "dialog"); la.setAttribute("data-bim", "registro-pergunta");
la.style.cssText = "position:fixed;z-index:63;left:50%;bottom:64px;transform:translateX(-50%);max-width:560px;background:#fff;border:2px solid #0b3b5c;border-radius:8px;padding:10px 12px;font:13px/1.35 sans-serif;color:#222;box-shadow:0 4px 18px rgba(0,0,0,.3)";
la.innerHTML = '<div style="font-weight:700;margin-bottom:6px" data-reg-texto>O trecho tem registro (' + ma.replace(/[<>&]/g, "") + '). Mover o registro junto?</div>' +
'<div style="color:#555;font-size:12px;margin-bottom:8px">Junto: o registro anda com o tubo. No lugar: o registro fica e o tubo se religa nas faces dele, com as conexões.</div>' +
'<div style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" class="btn sm" data-reg-op="junto">Mover junto</button><button type="button" class="btn sm" data-reg-op="lugar">Deixar no lugar</button><button type="button" class="btn sm" data-reg-op="cancelar">Cancelar</button></div>';
document.body.appendChild(la); this._perguntaReg = la;
function na(oa) { ka._fecharPerguntaReg(); ja(oa); }
la.addEventListener("click", function (oa) { var pa = oa.target && oa.target.closest ? oa.target.closest("[data-reg-op]") : null; if (!pa) return; var qa = pa.getAttribute("data-reg-op"); na(qa === "junto" || qa === "lugar" ? qa : null); });
this._kReg = function (oa) { if (oa.key === "Escape") { oa.preventDefault(); oa.stopPropagation(); na(null); } };
document.addEventListener("keydown", this._kReg, true);
ea("O trecho tem registro (" + ma + "): mover junto, deixar no lugar ou cancelar?");
},
_fecharPerguntaReg: function () {
if (this._perguntaReg && this._perguntaReg.parentNode) this._perguntaReg.parentNode.removeChild(this._perguntaReg);
this._perguntaReg = null;
if (this._kReg) { document.removeEventListener("keydown", this._kReg, true); this._kReg = null; }
},
aplicar: function (ga, ha, ia) {
var ja = da(); if (!ga || !ga.length) { ea("Nada mudou."); return false; }
var ka = ja.editarLote({ op: "lote", id: "hid-arrastar-" + Date.now(), origem: "hidarrastar", ops: JSON.parse(JSON.stringify(ga)) });
var la = ka && ia.girar ? "Joelho ajustado (" + (ia.rotulo || "girado") + "): " + ga.length + " peça(s)" + (ha && ha.length ? " — " + ha.slice(0, 3).join("; ") : "") + " (um Ctrl+Z desfaz)." : ka ? "Arrastado " + t(o(ia.d)) + " m: " + ga.length + " peça(s) ajustada(s)" + (ha && ha.length ? " — " + ha.slice(0, 3).join("; ") : "") + " (um Ctrl+Z desfaz)." : "Não foi possível gravar o arraste.";
ea(la);
if (ka) { try { ja.selecionar(ia.alvos, "trocar"); } catch (ma) {} if (ia.girar) this._ultimo = null; else { this._ultimo = ia; this._mostrarCota(ia); } }
return ka;
},
_mostrarCota: function (ga) {
this._fecharCota();
var ha = this, ia = document.createElement("div");
ia.className = "bim-inst-arr-editar"; ia.style.cssText = "position:fixed;z-index:61;left:" + (ga.x + 16) + "px;top:" + (ga.y + 14) + "px;background:#fff;border:1px solid #0b3b5c;border-radius:4px;padding:2px 4px;font:12px sans-serif;box-shadow:0 1px 4px rgba(0,0,0,.3)";
ia.innerHTML = '↔ <input data-arr-dist type="text" inputmode="decimal" style="width:5em;font:12px sans-serif" value="' + t(o(ga.d), 3) + '"> m';
document.body.appendChild(ia); this._cota = ia;
var ja = ia.querySelector("input");
ja.addEventListener("keydown", function (ka) {
if (ka.key === "Enter") { ka.preventDefault(); ka.stopPropagation(); ha.refazerCom(f(ja.value.replace(",", "."), NaN)); }
else if (ka.key === "Escape") { ka.preventDefault(); ka.stopPropagation(); ha._fecharCota(); }
});
this._tCota = setTimeout(function () { if (ha._cota === ia && a.document.activeElement !== ja) ha._fecharCota(); }, 8000);
},
_fecharCota: function () { if (this._cota && this._cota.parentNode) this._cota.parentNode.removeChild(this._cota); this._cota = null; if (this._tCota) clearTimeout(this._tCota); },
refazerCom: function (ga) {
var ha = this._ultimo, ia = da(); if (!ha || !(ga > 0)) return false;
var ja = o(ha.d); if (ja < 1e-6) return false;
if (!ia.desfazer()) return false;
var ka = this._est(), la = m(ha.d, ga / ja), ma = T(ka, this._aval(), ha.alvos, la, { ponta: ha.ponta, confirmar: true, manterAngulos: ha.manterAngulos !== false && !ha.ponta });
this._fecharCota();
if (!ma.ok) { ea("Arrastar " + t(ga, 3) + " m: " + ma.erro); this.painel(ma, { alvos: ha.alvos, d: la, ponta: ha.ponta, x: ha.x, y: ha.y }); return false; }
return this.aplicar(ma.ops, ma.avisos, { alvos: ha.alvos, d: la, ponta: ha.ponta, x: ha.x, y: ha.y });
},
painel: function (ga, ha) {
this.fecharPainel();
var ia = this, ja = document.createElement("div"), ka = c();
ja.className = "bim-inst-arr-painel"; ja.setAttribute("role", "dialog");
ja.style.cssText = "position:fixed;z-index:62;left:50%;bottom:64px;transform:translateX(-50%);max-width:560px;background:#fff;border:2px solid #b45309;border-radius:8px;padding:10px 12px;font:13px/1.35 sans-serif;color:#222;box-shadow:0 4px 18px rgba(0,0,0,.3)";
var la = '<div style="font-weight:700;margin-bottom:4px">⚠ ' + (ga.conflitos && ga.conflitos.length ? "O arraste não cabe" : "Confirmar o arraste") + "</div><div data-arr-erro>" + ga.erro + "</div>";
if (ga.avisos && ga.avisos.length) la += '<div style="color:#555;font-size:12px;margin-top:4px">' + ga.avisos.slice(0, 4).join("<br>") + "</div>";
la += '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">';
if (ga.conflitos && ga.conflitos.length) e(ga.corrigir).forEach(function (ma) { la += '<button type="button" class="btn sm" data-arr-op="' + ma.id + '"' + (ma.ok ? "" : ' disabled title="' + h(ma.erro).replace(/"/g, "'") + '"') + ">" + ma.rotulo + "</button>"; });
else la += '<button type="button" class="btn sm" data-arr-op="confirmar">Aplicar mesmo assim</button>';
la += '<button type="button" class="btn sm" data-arr-op="mostrar">Mostrar</button><button type="button" class="btn sm" data-arr-op="cancelar">Cancelar</button></div>';
ja.innerHTML = la; document.body.appendChild(ja); this._painel = ja; this._painelR = ga;
ja.addEventListener("click", function (ma) {
var na = ma.target && ma.target.closest ? ma.target.closest("[data-arr-op]") : null; if (!na || na.disabled) return;
var oa = na.getAttribute("data-arr-op"), pa = da();
if (oa === "cancelar") { ia.fecharPainel(); ea("Arraste cancelado: nada mudou."); return; }
if (oa === "mostrar") {
var qa = ga.conflitos && ga.conflitos[0], ra = qa ? (qa.trecho || qa.id) : (ga.curtos[0] ? ga.curtos[0].id : ga.quebras[0]);
try { if (ra) pa.selecionar(["edit:" + ra], "trocar"); if (ra && pa.focar) pa.focar("edit:" + ra); } catch (ta) {}
return;
}
if (oa === "confirmar") { ia.fecharPainel(); ia.aplicar(ga.ops, ga.avisos, ha); return; }
var sa = e(ga.corrigir).filter(function (ta) { return ta.id === oa; })[0];
if (sa && sa.ok) { ia.fecharPainel(); ia.aplicar(sa.ops, sa.avisos, ha); }
});
ea("Arrastar: " + ga.erro);
},
fecharPainel: function () { if (this._painel && this._painel.parentNode) this._painel.parentNode.removeChild(this._painel); this._painel = null; },
iniciarAlca: function (ga, ha, ia) {
var ja = document.querySelector('.bim-tela[data-ativa="1"]'), ka = ja ? ja.getAttribute("data-vista") : "3d";
if (!ka) ka = "3d";
if (!this.iniciar(ka, ga, ha, ka === "3d" ? ia : null)) return false;
this._a.ponta = null;
var la = this;
function ma(oa) { la.mover(oa); }
function na(oa) { document.removeEventListener("pointermove", ma, true); document.removeEventListener("pointerup", na, true); la.soltar(oa); }
document.addEventListener("pointermove", ma, true); document.addEventListener("pointerup", na, true);
return true;
},
moverDelta: function (ga, ha) {
var ia = da(), ja = a.BimInstUI, ka = this._est(); if (!ia || !ja || !ka) return { ok: false, erro: "Sem editor." };
var la = e(ga).filter(function (sa) { return /^edit:/.test(sa) && !/^edit:ac\d/.test(sa) && (ja.ehInst(sa) || w(sa)); });
if (!la.length) return { ok: false, erro: "Nada para andar." };
var ma = this, na = { x: ha.x, y: ha.y, z: ha.z }, oa = O(ka, la), pa;
if (oa.length) {
var qa = this._regVale();
if (!qa) {
this._perguntarRegistro(oa, 200, 200, function (sa) { if (!sa) { ea("Cancelado: nada mudou."); return; } ma._regEscolha = { v: sa, t: Date.now() }; ma.moverDelta(ga, ha); });
return { ok: false, erro: "o trecho tem registro: responda à pergunta na tela (mover junto, deixar no lugar ou cancelar)." };
}
pa = U(ka, this._aval(), la, na, { ponta: null, registro: qa, manterAngulos: true });
} else pa = H(ka, this._aval(), la, na, { ponta: null, manterAngulos: true });
if (!pa.ok) return { ok: false, erro: (pa.conflitos && pa.conflitos.length) || pa.confirmar ? "O tubo pede decisão (conflito ou ligação): use o arraste." : (pa.erro || "Não deu para mover o tubo.") };
if (!pa.ops || !pa.ops.length) return { ok: false, erro: "Nada mudou." };
var ra = ia.editarLote({ op: "lote", id: "hid-seta-" + Date.now() + "-" + Math.random().toString(36).slice(2, 5), origem: "hidarrastar", ops: JSON.parse(JSON.stringify(pa.ops)) });
if (ra) { try { ia.selecionar(la, "trocar"); } catch (sa) {} }
return ra ? { ok: true } : { ok: false, erro: "Não foi possível gravar." };
},
arrastando: function () { return !!this._a; }
};
Object.keys(fa).forEach(function (ga) { ca[ga] = fa[ga]; });
}
a.BimInstArr = ca;
if (typeof module !== "undefined" && module.exports) module.exports = ca;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
