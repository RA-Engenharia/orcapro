/*RA:5f96a26bcf0be16c20d224b641b873c2:985eb4b68d1f980045dde8036fee8196*/
(function (a) {
"use strict";
function b(Ma, Na) {
if (a[Ma]) return a[Ma];
if (typeof require === "function") { try { return require(Na); } catch (Oa) { } }
return null;
}
function c() { return b("ArqDesenho", "./arqdesenho.js"); }
function d() { return b("ArqEstilo", "./arqestilo.js"); }
function e() { return b("ArqGeo", "./arqgeo.js"); }
function f() { return b("AcoPranchas", "./acopranchas.js"); }
function g(Ma) { return Array.isArray(Ma) ? Ma : []; }
function h(Ma) { return Ma == null ? "" : String(Ma); }
function i(Ma, Na) { var Oa = Number(Ma); return Ma != null && Ma !== "" && isFinite(Oa) ? Oa : Na; }
function j(Ma) { return ("0" + Ma).slice(-2); }
function k(Ma, Na) { return Math.sqrt(Ma * Ma + Na * Na); }
function l(Ma) { return Math.round(Ma * 1000) / 1000; }
var m = "#c00000";
var n = { existente: 1, novo: 1 };
var o = { mobiliario: 1, cozinha: 1, banho: 1, planejado: 1 };
var p = { mobiliario: 1, cozinha: 1, banho: 1, planejado: 1, loucas: 1 };
var q = 46;
var r = 0.10;
var s = 0.4;
var t = 0.45;
var u = { cortes_1_20: "js/arqintextras.js", eletrico: "js/arqintextras.js", luminotecnico: "js/arqintextras.js", pedras: "js/arqintextras.js", imagens: "js/arqintextras.js" };
function v(Ma, Na) { return e().pontoEmPol(Na, Ma); }
function w(Ma) {
return /^(cozinha|banho|planejado)$/.test(h(Ma.categoria)) || /^ra-plan-|^ra-coz-|^ra-banho-bancada/.test(h(Ma.famId)) || !!Ma.temEstado;
}
function x(Ma, Na) {
if (!Ma || !n[Ma.status] || !p[h(Ma.categoria)] || g(Ma.pts).length < 3) return false;
if (Ma.pav != null && Na.pav != null && Ma.pav !== Na.pav) return false;
return v(Na.pts, e().centroide(Ma.pts));
}
function y(Ma) { return !!o[h(Ma.categoria)]; }
function z(Ma, Na) {
if (!Ma || !n[Ma.status] || !/^hid-/.test(h(Ma.famId)) || h(Ma.famId) === "hid-caixa-dagua" || g(Ma.pts).length < 3) return false;
if (Ma.pav != null && Na.pav != null && Ma.pav !== Na.pav) return false;
return v(Na.pts, e().centroide(Ma.pts));
}
function A(Ma, Na) {
var Oa = g((Na || Ma).ambientes);
return Oa.filter(function (Pa) { return Pa && n[Pa.status]; }).map(function (Pa) {
var Qa = g(Ma.moveis).filter(function (Ra) { return x(Ra, Pa) && y(Ra); });
return { id: Pa.id, nome: Pa.nome, pav: Pa.pav, nMoveis: Qa.length, nMarcenaria: Qa.filter(w).length, padrao: Qa.length > 0 };
});
}
function B(Ma, Na, Oa) {
var Pa = g((Ma.depois || Ma.dados).ambientes).filter(function (Ta) { return Ta && n[Ta.status]; });
var Qa = Na && Array.isArray(Na.ambientes), Ra = Qa ? Na.ambientes.map(String) : null;
if (Qa && !Ra.length) { Oa.push("Caderno de interiores: o caderno está ligado mas nenhum ambiente está marcado. Marque ao menos um ambiente na lista."); return []; }
var Sa = Pa.filter(function (Ta) {
if (Ra) return Ra.indexOf(String(Ta.id)) >= 0;
return g(Ma.dados.moveis).some(function (Ua) { return x(Ua, Ta) && y(Ua); });
});
if (!Ra) g(Ma.dados.ambientes).forEach(function (Ta) {
if (!Ta || !n[Ta.status] || Pa.some(function (Ua) { return String(Ua.id) === String(Ta.id); })) return;
if (g(Ma.dados.moveis).some(function (Ua) { return x(Ua, Ta) && y(Ua); })) Oa.push("Caderno de interiores: o ambiente \"" + h(Ta.nome) + "\" (" + Ta.id + ") tem mobiliário, mas não existe na situação proposta (foi demolido ou unido a outro cômodo pela reforma): não gerei folha dele; o mobiliário entra no ambiente que o absorveu.");
});
if (Ra) Ra.forEach(function (Ta) {
if (Pa.some(function (Va) { return String(Va.id) === Ta; })) return;
var Ua = null; g(Ma.dados.ambientes).forEach(function (Va) { if (Va && String(Va.id) === Ta) Ua = Va; });
Oa.push("Caderno de interiores: o ambiente " + (Ua ? '"' + h(Ua.nome) + '" ' : "") + "(" + Ta + ") não existe na situação proposta (foi demolido ou unido a outro cômodo pela reforma): não gerei folha dele. Marque o ambiente que o substitui.");
});
if (!Sa.length) Oa.push(Ra ? "Caderno de interiores: nenhum dos ambientes marcados existe na situação proposta." : "Caderno de interiores: nenhum ambiente com mobiliário ou marcenaria no modelo. Marque os ambientes na lista (sem móvel sai a planta e as vistas das paredes, com aviso).");
return Sa;
}
function C(Ma) {
var Na = g(Ma).map(function (Za) { return [Za[0], Za[1]]; });
if (Na.length > 1 && k(Na[0][0] - Na[Na.length - 1][0], Na[0][1] - Na[Na.length - 1][1]) < 1e-6) Na.pop();
var Oa = true;
while (Oa && Na.length > 3) {
Oa = false;
for (var Pa = 0; Pa < Na.length; Pa++) {
var Qa = Na[(Pa + Na.length - 1) % Na.length], Ra = Na[Pa], Sa = Na[(Pa + 1) % Na.length];
var Ta = Ra[0] - Qa[0], Ua = Ra[1] - Qa[1], Va = Sa[0] - Ra[0], Wa = Sa[1] - Ra[1], Xa = k(Ta, Ua), Ya = k(Va, Wa);
if (Xa < 1e-6 || Ya < 1e-6 || (Math.abs(Ta * Wa - Ua * Va) / (Xa * Ya) < 1e-4 && Ta * Va + Ua * Wa > 0)) { Na.splice(Pa, 1); Oa = true; break; }
}
}
return Na;
}
function D(Ma) {
var Na = C(Ma), Oa = Na.length, Pa = [], Qa = e();
for (var Ra = 0; Ra < Oa; Ra++) {
var Sa = Na[Ra], Ta = Na[(Ra + 1) % Oa], Ua = k(Ta[0] - Sa[0], Ta[1] - Sa[1]);
if (Ua < 1e-6) continue;
var Va = [(Ta[0] - Sa[0]) / Ua, (Ta[1] - Sa[1]) / Ua], Wa = [-Va[1], Va[0]], Xa = [(Sa[0] + Ta[0]) / 2, (Sa[1] + Ta[1]) / 2];
var Ya = v(Na, [Xa[0] + Wa[0] * 0.05, Xa[1] + Wa[1] * 0.05]) ? Wa : [-Wa[0], -Wa[1]];
var Za = [-Ya[0], -Ya[1]];
var _a = [-Za[1], Za[0]];
var $a = (Ta[0] - Sa[0]) * _a[0] + (Ta[1] - Sa[1]) * _a[1];
Pa.push({ i: Ra, A: Sa, B: Ta, L: Ua, e: Va, nIn: Ya, d: Za, r: _a, uMin: Math.min(0, $a), n: Oa });
}
void Qa;
return Pa;
}
function E(Ma) { Ma.forEach(function (Na, Oa) { Na.ant = Ma[(Oa + Ma.length - 1) % Ma.length]; Na.prox = Ma[(Oa + 1) % Ma.length]; }); return Ma; }
function F(Ma, Na) { return (Na[0] - Ma.A[0]) * Ma.r[0] + (Na[1] - Ma.A[1]) * Ma.r[1] - Ma.uMin; }
function G(Ma, Na) { return (Na[0] - Ma.A[0]) * Ma.d[0] + (Na[1] - Ma.A[1]) * Ma.d[1]; }
function H(Ma, Na, Oa) {
var Pa, Qa, Ra;
var Sa = Math.abs(Na.r[0] - Na.e[0]) + Math.abs(Na.r[1] - Na.e[1]) < 1e-6;
var Ta = (Oa === 0) === Sa;
Pa = Ta ? Na.A : Na.B; Qa = Ta ? Na.ant : Na.prox; Ra = Ta ? 1 : -1;
if (!Qa) return null;
var Ua = [Pa[0] + Qa.d[0] * 0.02 + Qa.e[0] * Ra * 0.05, Pa[1] + Qa.d[1] * 0.02 + Qa.e[1] * Ra * 0.05], Va = null;
g(Ma.dados.paredes).forEach(function (Wa) { if (Va == null && n[Wa.status] && !Wa.muro && v(Wa.pts, Ua)) Va = Wa.espessura; });
return Va;
}
function I(Ma, Na, Oa) {
var Pa = Math.cos(i(Ma.rotY, 0)), Qa = Math.sin(i(Ma.rotY, 0));
return [Ma.x + Na * Pa + Oa * Qa, Ma.z - Na * Qa + Oa * Pa];
}
var J = /(quartzo|granito|marmore|mármore|pedra|tampo)/i;
function K(Ma, Na, Oa) {
var Pa = g(Ma.pecas).slice();
if (!Pa.length && Ma.caixaLocal) Pa = [{ x0: Ma.caixaLocal.x0, x1: Ma.caixaLocal.x1, y0: Ma.caixaLocal.y0, y1: Ma.caixaLocal.y1, z0: Ma.caixaLocal.z0, z1: Ma.caixaLocal.z1, mat: "" }];
var Qa = [];
Pa.forEach(function (Ra) {
var Sa = [], Ta = [];
[Ra.x0, Ra.x1].forEach(function (Wa) { [Ra.z0, Ra.z1].forEach(function (Xa) { var Ya = I(Ma, Wa, Xa); Sa.push(F(Na, Ya)); Ta.push(G(Na, Ya)); }); });
var Ua = Ma.y + Ra.y0 - Oa, Va = Ma.y + Ra.y1 - Oa;
Qa.push({ u0: Math.min.apply(null, Sa), u1: Math.max.apply(null, Sa), y0: Ua, y1: Va, s0: -Math.max.apply(null, Ta), s1: -Math.min.apply(null, Ta), dep: (Math.min.apply(null, Ta) + Math.max.apply(null, Ta)) / 2, mat: Ra.mat, tampo: J.test(h(Ra.mat)) && (Va - Ua) < 0.25 });
});
return Qa;
}
function L(Ma, Na) {
if (Na.pe > 1.5) return { v: Na.pe, de: "ambiente" };
var Oa = 0; g(Ma.dados.paredes).forEach(function (Pa) { if (n[Pa.status] && !Pa.muro && Pa.pav === Na.pav) Oa = Math.max(Oa, Pa.altura); });
return Oa > 1.5 ? { v: Oa, de: "parede" } : { v: 0, de: "" };
}
function M(Ma) {
var Na = h(Ma.rodape), Oa = /(\d+(?:[.,]\d+)?)\s*cm/i.exec(Na);
if (Oa) return i(Oa[1].replace(",", "."), 0) / 100;
Oa = /(\d+[.,]\d+)\s*m\b/i.exec(Na);
return Oa ? i(Oa[1].replace(",", "."), 0) : 0;
}
function N(Ma, Na) {
var Oa = [(Na.A[0] + Na.B[0]) / 2 + Na.d[0] * 0.03, (Na.A[1] + Na.B[1]) / 2 + Na.d[1] * 0.03], Pa = null;
g(Ma.dados.paredes).forEach(function (Qa) { if (Pa == null && n[Qa.status] && !Qa.muro && v(Qa.pts, Oa)) Pa = Qa.espessura; });
return Pa;
}
function O(Ma, Na, Oa) {
if (v(Ma, Na)) return true;
var Pa = e(), Qa = Infinity;
for (var Ra = 0; Ra < Ma.length; Ra++) Qa = Math.min(Qa, Pa.distPontoSeg(Na, Ma[Ra], Ma[(Ra + 1) % Ma.length]));
return Qa <= Oa;
}
function P(Ma, Na) {
var Oa = Ma.dados, Pa = g(Oa.moveis).filter(function (jb) { return x(jb, Na); }), Qa = [];
var Ra = Pa.concat(g(Oa.moveis).filter(function (jb) { return z(jb, Na) && Pa.indexOf(jb) < 0; }));
var Sa = L(Ma, Na);
if (!Sa.v) Qa.push("sem pé-direito conhecido (ambiente sem forro e parede sem altura): vistas não geradas");
var Ta = E(D(Na.pts)).filter(function (jb) { return jb.L >= s; });
var Ua = g(Oa.eletricos).filter(function (jb) { return n[jb.status] && jb.pav === Na.pav && O(Na.pts, [jb.x, jb.z], 0.15); });
var Va = g(Oa.luminarias).filter(function (jb) { return n[jb.status] && jb.pav === Na.pav && v(Na.pts, [jb.x, jb.z]); });
var Wa = {};
Ua.forEach(function (jb) {
var kb = null;
Ta.forEach(function (lb, mb) {
var nb = G(lb, [jb.x, jb.z]), ob = F(lb, [jb.x, jb.z]);
if (nb < -0.06 || nb > 0.45 || ob < -0.05 || ob > lb.L + 0.05) return;
var pb = Math.abs(Math.max(0, nb));
if (!kb || pb < kb.dist) kb = { i: mb, dist: pb };
});
if (kb) Wa[jb.id] = kb.i;
});
var Xa = [];
if (Na.todasParedes) {
var Ya = null; try { Ya = b("BimInst", "./biminst.js") || b("BIMInst", "./biminst.js"); } catch (jb) { Ya = null; }
var Za = {}; g(Oa.moveis).forEach(function (jb) { if (x(jb, Na) || z(jb, Na)) Za[String(jb.id)] = 1; });
if (Ya && Ya.conectoresDoEstado && Ma.estadoDepois && typeof Ma.avaliarFam === "function" && Object.keys(Za).length) {
var _a = []; try { _a = Ya.conectoresDoEstado(Ma.estadoDepois, Ma.avaliarFam) || []; } catch (jb) { _a = []; }
_a.forEach(function (jb) { if (Za[String(jb.famInst)] && /^(agua_fria|agua_quente|esgoto)$/.test(h(jb.sistema)) && isFinite(jb.x) && isFinite(jb.z) && isFinite(jb.y)) Xa.push({ sis: jb.sistema, x: jb.x, z: jb.z, alt: jb.y - Na.base, id: jb.id }); });
}
}
var $a = {};
Xa.forEach(function (jb) {
var kb = null;
Ta.forEach(function (lb, mb) {
var nb = G(lb, [jb.x, jb.z]), ob = F(lb, [jb.x, jb.z]);
if (nb < -0.06 || nb > 0.45 || ob < -0.05 || ob > lb.L + 0.05) return;
var pb = Math.abs(Math.max(0, nb));
if (!kb || pb < kb.dist) kb = { i: mb, dist: pb };
});
if (kb) $a[jb.id] = kb.i;
});
function ab(jb, kb, lb) {
var mb = [];
Ra.forEach(function (qb) {
var rb = qb.pts.map(function (zb) { return (zb[0] - jb.A[0]) * jb.nIn[0] + (zb[1] - jb.A[1]) * jb.nIn[1]; });
var sb = rb.filter(function (zb) { return zb <= r; }).length;
if (sb < 2 || Math.min.apply(null, rb) < -0.2) return;
var tb = qb.pts.map(function (zb) { return F(jb, zb); }), ub = Math.max(0, Math.min.apply(null, tb)), vb = Math.min(jb.L, Math.max.apply(null, tb));
if (vb - ub < 0.05) return;
var wb = K(qb, jb, Na.base).map(function (zb) { zb.u0 = Math.max(0, zb.u0); zb.u1 = Math.min(jb.L, zb.u1); return zb; }).filter(function (zb) { return zb.u1 - zb.u0 > 0.004 && zb.y1 - zb.y0 > 0.004; });
if (!wb.length) return;
var xb = Math.min.apply(null, wb.map(function (zb) { return zb.y0; })), yb = Math.max.apply(null, wb.map(function (zb) { return zb.y1; }));
mb.push({ m: qb, u0: ub, u1: vb, y0: Math.max(0, xb), y1: yb, pecas: wb, marc: w(qb), gatilho: y(qb), louca: Pa.indexOf(qb) < 0, prof: Math.max.apply(null, rb) });
});
var nb = [];
Ua.forEach(function (qb) { if (Wa[qb.id] === kb) nb.push({ e: qb, u: Math.max(0, Math.min(jb.L, F(jb, [qb.x, qb.z]))), alt: qb.alt }); });
nb.sort(function (qb, rb) { return qb.u - rb.u; });
var ob = [];
g(Oa.vaos).forEach(function (qb) {
if (!n[qb.status] || qb.pav !== Na.pav) return;
var rb = null; g(Oa.paredes).forEach(function (xb) { if (xb.id === qb.parede) rb = xb; });
var sb = rb ? rb.espessura : 0.15, tb = G(jb, [qb.x, qb.z]), ub = F(jb, [qb.x, qb.z]);
if (tb < -0.05 || tb > sb + 0.05 || ub < -0.01 || ub > jb.L + 0.01) return;
var vb = Math.max(0, ub - qb.largura / 2), wb = Math.min(jb.L, ub + qb.largura / 2);
if (wb - vb < 0.05) return;
ob.push({ u0: vb, u1: wb, y0: qb.peitoril, y1: qb.peitoril + qb.altura, tipo: qb.tipo, cod: qb.cod, nome: qb.nome, famId: qb.famId });
});
var pb = []; Xa.forEach(function (qb) { if ($a[qb.id] === kb) pb.push({ sis: qb.sis, u: Math.max(0, Math.min(jb.L, F(jb, [qb.x, qb.z]))), alt: qb.alt }); });
return { ed: jb, L: jb.L, itens: mb, pontos: nb, hidros: pb, comPontos: !!Na.todasParedes && lb === "mov", vaos: ob, base: Na.base, H: Sa.v, tEsq: H(Ma, jb, 0), tDir: H(Ma, jb, 1), tFundo: N(Ma, jb), rodape: M(Na), ang: Math.atan2(jb.d[0], -jb.d[1]), modo: lb };
}
function bb(jb) {
jb.forEach(function (kb) { var lb = kb.ang < -1e-9 ? kb.ang + 2 * Math.PI : kb.ang; kb.ordem = lb; });
jb.sort(function (kb, lb) { return kb.ordem - lb.ordem; });
jb.forEach(function (kb, lb) { kb.letra = String.fromCharCode(65 + (lb % 26)); });
return jb;
}
var cb = [], db = [];
Ta.forEach(function (jb, kb) {
var lb = ab(jb, kb, "mov");
if (lb.itens.some(function (mb) { return mb.gatilho; })) {
lb.itens.forEach(function (mb) { if (mb.y1 > Sa.v + 0.01) Qa.push("a peça " + mb.m.nome + " (" + l(mb.y1) + " m) passa do pé-direito (" + l(Sa.v) + " m) na vista da parede de " + l(jb.L) + " m: conferir"); });
cb.push(lb);
}
if (Wa && Ua.some(function (mb) { return Wa[mb.id] === kb; })) db.push(ab(jb, kb, "ele"));
});
var eb = false;
if ((!cb.length || Na.todasParedes) && Sa.v) {
var fb = cb.length; cb = [];
Ta.forEach(function (jb, kb) { cb.push(ab(jb, kb, "mov")); });
eb = !fb && cb.length > 0;
if (eb) Qa.push(Pa.some(y) ? "nenhum móvel está encostado em parede (a 10 cm do plano): as vistas das paredes saíram só com vãos e cotas, sem mobiliário" : "sem mobiliário no modelo neste ambiente: a planta e as vistas das paredes saíram só com vãos e cotas (modele o mobiliário para detalhar)");
}
bb(cb); bb(db);
var gb = [];
cb.forEach(function (jb) {
var kb = [];
jb.itens.slice().sort(function (lb, mb) { return lb.u0 - mb.u0; }).forEach(function (lb) {
if (!(lb.marc && lb.gatilho && lb.prof >= 0.30)) return;
var mb = null; kb.forEach(function (nb) { if (!mb && Math.min(nb.u1, lb.u1) - Math.max(nb.u0, lb.u0) > 0.10) mb = nb; });
if (mb) { mb.its.push(lb); mb.u0 = Math.max(mb.u0, lb.u0); mb.u1 = Math.min(mb.u1, lb.u1); } else kb.push({ its: [lb], u0: lb.u0, u1: lb.u1 });
});
kb.forEach(function (lb) {
var mb = lb.its.slice().sort(function (nb, ob) { return ob.prof - nb.prof; })[0];
gb.push({ v: jb, it: mb, its: lb.its, u: (lb.u0 + lb.u1) / 2, uMin: lb.u0, uMax: lb.u1 });
});
});
gb.forEach(function (jb, kb) { jb.letra = String.fromCharCode(65 + ((cb.length + kb) % 26)); });
var hb = [], ib = false;
Ua.forEach(function (jb) { if (jb.alt == null) ib = true; else if (hb.indexOf(Math.round(jb.alt * 100) / 100) < 0) hb.push(Math.round(jb.alt * 100) / 100); });
hb.sort(function (jb, kb) { return jb - kb; });
return { amb: Na, semMobiliario: eb, moveis: Pa, loucas: Ra.filter(function (jb) { return Pa.indexOf(jb) < 0; }), vistas: Sa.v ? cb : [], vistasEle: Sa.v ? db : [], cortes: Sa.v ? gb : [], eletricos: Ua, luzes: Va, alturasEle: hb, semAltura: ib, pe: Sa, avisos: Qa };
}
var Q = { fabricante: /^(fabricante|marca)$/i, ferragem: /^(ferragem|dobradica|dobradiça|corredica|corrediça|puxador)$/i, cor: /^cor$/i };
function R(Ma, Na) {
var Oa = Object.keys(Ma.valores || {}).concat(Object.keys(Ma.inst || {})), Pa = "";
Oa.forEach(function (Qa) { if (!Pa && Na.test(Qa)) { var Ra = (Ma.inst && Ma.inst[Qa] != null && h(Ma.inst[Qa]) !== "") ? Ma.inst[Qa] : (Ma.valores || {})[Qa]; if (h(Ra).trim() !== "" && typeof Ra !== "boolean") Pa = h(Ra).trim(); } });
return Pa;
}
function S(Ma) {
var Na = h(Ma.nome).replace(/\s*\([^)]*\)/g, "").replace(/\s+/g, " ").trim(), Oa = [{ t: Na }], Pa = false, Qa = [];
g(Ma.parMat).forEach(function (Ua) {
var Va = h((Ma.inst && Ma.inst[Ua] != null && h(Ma.inst[Ua]) !== "") ? Ma.inst[Ua] : (Ma.valores || {})[Ua]).trim();
if (!Va) return;
if (Q.ferragem.test(Ua)) return;
Pa = true; Oa.push({ t: Ua.replace(/_/g, " ") + ": " + Va });
});
if (!Pa) Oa.push({ t: "material: informe", cor: m });
var Ra = R(Ma, Q.fabricante), Sa = R(Ma, Q.ferragem), Ta = R(Ma, Q.cor);
if (Ta) Oa.push({ t: "cor: " + Ta });
if (Ra) Oa.push({ t: "fabricante: " + Ra }); else Qa.push("fabricante");
if (Sa) Oa.push({ t: "ferragem: " + Sa }); else Qa.push("ferragem");
if (Qa.length) Oa.push({ t: Qa.join(" e ") + ": informe", cor: m });
return Oa;
}
function T(Ma, Na) {
var Oa = d(), Pa = [];
Ma.forEach(function (Qa) { Oa.quebrar(Oa.maiusc(Qa.t), Na, q).forEach(function (Ra) { Pa.push({ t: Ra, cor: Qa.cor }); }); });
return Pa;
}
function U(Ma) { var Na = d().NOTA_MATERIAL; return { cima: Na.baseline_acima_da_linha_mm + (Ma - 1) * Na.entrelinha_mm + 0.727 * d().TEXTOS.nota_de_material + 0.4, baixo: 0.5 }; }
function V(Ma, Na) {
var Oa = d(), Pa = Oa.TEXTOS.nota_de_material, Qa = Ma.itens.slice().sort(function (_a, $a) { return (_a.u0 + _a.u1) - ($a.u0 + $a.u1); }), Ra = Ma.H * Na, Sa = Ma.L * Na / 2;
var Ta = { E: [], D: [] }, Ua = [], Va = [], Wa = null;
if (Ma.humano && Ma.humano.rodapeTxt && Ma.rodape > 0.01 && Ma.rodape < Ma.H) {
var Xa = Oa.maiusc(Ma.humano.rodapeTxt); Wa = { t: Xa, y: Ma.rodape * Na / 2, w: Oa.largTexto(Xa, Pa) };
Ta.D.push({ y: Wa.y, cima: Pa * 0.8 + 0.6, baixo: 0.6 });
}
Qa.forEach(function (_a) {
var $a = T(S(_a.m), Pa), ab = 0, bb = U($a.length);
$a.forEach(function (tb) { ab = Math.max(ab, Oa.largTexto(tb.t, Pa)); });
var cb = _a.y0 * Na, db = Math.min(_a.y1, Ma.H) * Na, eb = ((_a.u0 + _a.u1) / 2) * Na <= Sa ? ["E", "D"] : ["D", "E"], fb = null;
for (var gb = 0; gb < 2 && !fb; gb++) {
var hb = eb[gb], ib = Ta[hb], jb = [];
var kb = (cb + db) / 2;
for (var lb = 0; lb <= (db - cb) / 2 + 0.01; lb += 0.5) { jb.push(kb + lb); if (lb > 0) jb.push(kb - lb); }
for (var mb = 0; mb < jb.length && !fb; mb++) {
var nb = jb[mb];
if (nb < cb + 1 || nb > db - 1 || nb - bb.baixo < -1.5 || nb + bb.cima > Ra + 2.5) continue;
var ob = _a.pecas.filter(function (tb) { return tb.y0 * Na <= nb && tb.y1 * Na >= nb; });
if (!ob.length) continue;
if (ib.some(function (tb) { return !(nb + bb.cima + 1.2 < tb.y - tb.baixo || nb - bb.baixo - 1.2 > tb.y + tb.cima); })) continue;
var pb = ob.filter(function (tb) { return (tb.u1 - tb.u0) * Na >= 4; }), qb = pb.length ? pb : ob;
var rb = hb === "E" ? qb.reduce(function (tb, ub) { return tb.u0 <= ub.u0 ? tb : ub; }) : qb.reduce(function (tb, ub) { return tb.u1 >= ub.u1 ? tb : ub; });
var sb = hb === "E" ? rb.u0 * Na + Math.min(1.0, (rb.u1 - rb.u0) * Na / 2) : rb.u1 * Na - Math.min(1.0, (rb.u1 - rb.u0) * Na / 2);
fb = { it: _a, ls: $a, w: ab, lado: hb, y: nb, cima: bb.cima, baixo: bb.baixo, px: sb };
ib.push({ y: nb, cima: bb.cima, baixo: bb.baixo });
}
}
if (fb) Ua.push(fb); else Va.push(_a.m.nome);
});
var Ya = 0, Za = 0; Ua.forEach(function (_a) { if (_a.lado === "E") Ya = Math.max(Ya, _a.w); else Za = Math.max(Za, _a.w); });
if (Wa) Za = Math.max(Za, Wa.w);
return { notas: Ua, semLugar: Va, wE: Ya ? Ya + 3 : 0, wD: Za ? Za + 3 : 0, rodape: Wa };
}
function W(Ma, Na) {
var Oa = d(), Pa = (Ma.tEsq || 0) * Na, Qa = (Ma.tDir || 0) * Na, Ra = Ma.modo === "ele" ? { notas: [], semLugar: [], wE: 0, wD: 0 } : V(Ma, Na), Sa = Oa.entreCadeias(Math.round(1000 / Na));
var Ta = Pa + Oa.afastamento1() + Sa + 5;
var Ua = Ma.tituloEmbaixo ? 3 : 14, Va = Ma.tituloEmbaixo ? 12 : 0, Wa = Ma.humano ? Qa + Oa.afastamento1() + 7 : 0, Xa = Ma.humano ? (Ma.humano.wChamada || 0) : 0;
var Ya = Ra.wE + Ta + Ma.L * Na + Qa + 4 + Ra.wD + 2 + Wa + Xa, Za = Ua + Ma.H * Na + 2 + Oa.afastamento1() + Sa + 5 + Va;
return { w: Ya, h: Za, k: Na, nt: Ra, tE: Pa, tD: Qa, cotaW: Ta, entre: Sa, topo: Ua, baixo: Va, wR: Wa, wCh: Xa };
}
function X(Ma, Na) {
var Oa = [0, Ma.H];
if (Ma.rodape > 0.01 && Ma.rodape < Ma.H) Oa.push(Ma.rodape);
Ma.itens.forEach(function (Ra) { Oa.push(Ra.y0, Math.min(Ra.y1, Ma.H)); var Sa = Ra.m.valores && Ra.m.valores.Altura; if (Ra.y0 < 0.02 && typeof Sa === "number" && Sa > 0.2 && Sa < Ra.y1 - 0.01) Oa.push(Sa); });
Oa = Oa.filter(function (Ra) { return Ra >= -1e-6 && Ra <= Ma.H + 1e-6; }).sort(function (Ra, Sa) { return Ra - Sa; });
var Pa = [], Qa = 2.6 / Na;
Oa.forEach(function (Ra) { if (!Pa.length || Ra - Pa[Pa.length - 1] >= Qa) Pa.push(Ra); else if (Ra === Ma.H) { Pa.pop(); Pa.push(Ra); } });
if (Pa[0] > 1e-6) Pa.unshift(0);
return Pa;
}
function Y(Ma, Na) {
var Oa = [0, Ma.L];
Ma.itens.forEach(function (Ra) { if (Ra.marc || Ra.gatilho) Oa.push(Ra.u0, Ra.u1); });
Oa = Oa.filter(function (Ra) { return Ra >= -1e-6 && Ra <= Ma.L + 1e-6; }).sort(function (Ra, Sa) { return Ra - Sa; });
var Pa = [], Qa = 2.6 / Na;
Oa.forEach(function (Ra) { if (!Pa.length || Ra - Pa[Pa.length - 1] >= Qa) Pa.push(Ra); else if (Ra === Ma.L) { Pa.pop(); Pa.push(Ra); } });
return Pa;
}
function Z(Ma, Na, Oa, Pa, Qa, Ra) {
var Sa = d(); Ra = Ra || 1.6;
var Ta = [[Na - Ra, Oa + Ra * 0.75], [Na + Ra, Oa + Ra * 0.75], [Na, Oa - Ra]];
if (Pa === 1) Ma.cheio(Ta, Qa === "ARQ-LUMINARIA" ? Sa.CORES.luminotecnico : Sa.CORES.preto);
else Ma.poli(Ta, Qa || "ARQ-SIMBOLO", true);
if (Pa === 2) Ma.circ(Na, Oa + Ra * 0.1, 0.35, Qa || "ARQ-SIMBOLO");
if (Pa === 3) Ma.linha(Na - Ra * 0.55, Oa + Ra * 0.1, Na + Ra * 0.55, Oa + Ra * 0.1, Qa || "ARQ-SIMBOLO");
}
var _ = { agua_fria: "#1F6FD0", agua_quente: "#D61B0A", esgoto: "#8A8A8A" }, $ = { agua_fria: "AF", agua_quente: "AQ", esgoto: "ES" };
function aa(Ma, Na, Oa, Pa, Qa) {
var Ra = c(), Sa = [], Ta = 0;
g(Oa.pontos).forEach(function (Va) {
if (Va.alt == null || !isFinite(Va.alt) || Va.alt > Oa.H) return;
Z(Na, Pa(Va.u), Qa(Va.alt), 0, "ARQ-SIMBOLO", 1.4);
Sa.push({ x: Pa(Va.u), y: Qa(Va.alt), t: (Va.e.tipo === "interruptor" ? "INT " : (Va.e.tipo === "tomada" ? "TOM " : "PTO ")) + Math.round(Va.alt * 100) });
});
var Ua = 0;
g(Oa.hidros).forEach(function (Va) {
if (!isFinite(Va.alt)) return;
var Wa = Va.alt < -0.005 || Va.alt > Oa.H + 0.01;
if (Wa) Ua++;
var Xa = Pa(Va.u), Ya = Qa(Math.min(Oa.H, Math.max(0, Va.alt)));
Na.circ(Xa, Ya, 1.2, "ARQ-SIMBOLO"); Na.ponto(Xa, Ya, 0.6, _[Va.sis]);
Sa.push({ x: Xa, y: Ya, t: $[Va.sis] + " " + Math.round(Va.alt * 100) + (Wa ? " (FORA)" : "") });
});
if (Ua && Ma.avisos) Ma.avisos.push("Página " + (Ma.def && Ma.def.numero) + ": " + Ua + " ponto(s) de água/esgoto fora da área desenhada da vista (abaixo do piso ou acima do pé-direito); o rótulo traz a altura real do modelo com sinal.");
Sa.forEach(function (Va) {
var Wa = Ra.largTexto(Va.t, 1.7) + 0.6, Xa = 1.7 * 1.2, Ya = [[2.2, 0.6], [-2.2 - Wa, 0.6], [2.2, -2.6], [-2.2 - Wa, -2.6], [-Wa / 2, -3.4], [-Wa / 2, 5.2], [2.2, 3.4], [-2.2 - Wa, 3.4]], Za, _a = false;
for (Za = 0; Za < Ya.length && !_a; Za++) {
var $a = [Va.x + Ya[Za][0], Va.y + Ya[Za][1] - Xa * 0.8, Va.x + Ya[Za][0] + Wa, Va.y + Ya[Za][1] + Xa * 0.3];
if (Na.livre($a, 0.25)) { Na.texto(Va.x + Ya[Za][0], Va.y + Ya[Za][1], Va.t, 1.7, { cor: "#333" }); _a = true; }
}
if (!_a) Ta++;
});
if (Ta && Ma.avisos) Ma.avisos.push("Página " + (Ma.def && Ma.def.numero) + ": " + Ta + " ponto(s) da parede sem lugar livre para o rótulo (altura em cm do piso).");
}
function ba(Ma, Na) { if (Na == null) return 0; var Oa = Ma.alturasEle.indexOf(Math.round(Na * 100) / 100); return Oa < 0 ? 0 : Oa % 4; }
var ca = [[/cinza\s*(chumbo|grafite|escuro)|grafite|chumbo/, "#8f8f8f"], [/cinza/, "#c9c9c9"], [/branc|gelo|neve/, "#f4f4f1"], [/bege|areia|palha|creme/, "#e7dcc0"], [/amarel/, "#f1e29b"], [/azul/, "#bcd3e8"], [/verde|oliva/, "#c4dcbc"],
[/\bros(a|ada|ado)\b|\bsalm/, "#edc8cc"], [/\bmarsala\b|\bvinho\b|\bbordo\b/, "#b86a6a"], [/\bterracota\b|\bterra\b|\bbarro\b|\btelha/, "#cf9373"], [/preto/, "#4a4a4a"], [/madeira|amadeirad|freij|carvalho|nogueira|ipe|cumaru/, "#c9a071"], [/laranja/, "#f0b27a"], [/lil|roxo|violet/, "#cdbde0"]];
function da(Ma) { var Na = h(Ma); return (Na.normalize ? Na.normalize("NFD").replace(/[̀-ͯ]/g, "") : Na).toLowerCase(); }
function ea(Ma) {
var Na = da(Ma), Oa; if (!Na) return null;
for (Oa = 0; Oa < ca.length; Oa++) if (ca[Oa][0].test(Na)) return ca[Oa][1];
return null;
}
var fa = [[/vidro|espelho|cristal/, "#dbe9f4"], [/quartz|granit|marmor|pedra|silestone|dekton|tampo/, "#c3c3c3"], [/inox|aco|alumin|metal|cromad|latao/, "#c3c9cd"], [/preto|black|grafite/, "#5d5d5d"], [/madeira|mdf|freij|carvalho|nogueira|amadeir|compensad|laminad|ipe|cumaru|rustic/, "#cfa77a"],
[/branc|laca|porcelan|louca|ceram/, "#f7f7f5"], [/cinza/, "#d2d2d2"], [/tecido|estofad|couro|linho/, "#d9cfc3"]];
function ga(Ma) {
var Na = da(Ma), Oa; if (!Na) return null;
for (Oa = 0; Oa < fa.length; Oa++) if (fa[Oa][0].test(Na)) return fa[Oa][1];
return null;
}
function ha(Ma, Na, Oa, Pa, Qa, Ra) {
var Sa = d(), Ta = Sa.NOTA_MATERIAL, Ua = Pa < Na, Va = g(Qa).map(function (Ya) { return (Ya && typeof Ya === "object") ? { t: Sa.maiusc(Ya.t), cor: Ya.cor } : { t: Sa.maiusc(Ya) }; }).filter(function (Ya) { return !!Ya.t; });
Ra = Ra || Sa.TEXTOS.nota_de_material; if (!Va.length) return null;
Ma.linha(Pa, Oa, Na, Oa, "ARQ-LIDER");
Ma.add('<circle cx="' + l(Na) + '" cy="' + l(Oa) + '" r="0.55" fill="#000" stroke="none" data-cam="ARQ-SIMBOLO"/>');
var Wa = Oa - Ta.baseline_acima_da_linha_mm;
for (var Xa = Va.length - 1; Xa >= 0; Xa--) { Ma.texto(Pa, Wa, Va[Xa].t, Ra, { al: Ua ? "E" : "D", cor: Va[Xa].cor }); Wa -= Ta.entrelinha_mm; }
return { h: Va.length * Ta.entrelinha_mm };
}
function ia(Ma, Na, Oa, Pa, Qa) {
var Ra = d(), Sa = 3.5, Ta = 1.9;
Ma.texto(Na, Oa + Sa * 0.8, Ra.maiusc(Pa), Sa);
if (Qa) Ma.texto(Na, Oa + Sa * 0.8 + Ta * 1.5 + 0.8, Qa === "SEM ESCALA" ? "SEM ESCALA" : "ESCALA " + String(Qa).replace(/^1:\s*/, "1 : "), Ta);
return Sa * 0.8 + Ta * 1.5 + 2.6;
}
function ja(Ma, Na, Oa, Pa, Qa) {
var Ra = da(h(Na.m.famId) + " " + h(Na.m.nome)), Sa = Oa(Na.u0), Ta = Oa(Na.u1), Ua = Pa(Na.y0), Va = Pa(Math.min(Na.y1, Na.y1)), Wa = Ta - Sa, Xa = Ua - Va, Ya = Ma.estilo("ARQ-FINA");
if (Wa < 3 || Xa < 3) return;
if (/bacia|vaso/.test(Ra)) {
Ma.ret(Sa + Wa * 0.18, Va + Xa * 0.02, Wa * 0.64, Xa * 0.42, "ARQ-FINA");
Ma.add('<path d="M ' + l(Sa + Wa * 0.12) + "," + l(Va + Xa * 0.52) + " L " + l(Ta - Wa * 0.12) + "," + l(Va + Xa * 0.52) + " Q " + l(Ta - Wa * 0.12) + "," + l(Ua - Xa * 0.04) + " " + l(Sa + Wa * 0.5) + "," + l(Ua - Xa * 0.04) + " Q " + l(Sa + Wa * 0.12) + "," + l(Ua - Xa * 0.04) + " " + l(Sa + Wa * 0.12) + "," + l(Va + Xa * 0.52) + ' Z" fill="none"' + Ya + "/>");
} else if (/lavat|cuba|pia\b/.test(Ra) && !/bancada/.test(Ra)) {
Ma.add('<path d="M ' + l(Sa) + "," + l(Va + Xa * 0.3) + " Q " + l(Sa + Wa * 0.5) + "," + l(Ua - Xa * 0.2) + " " + l(Ta) + "," + l(Va + Xa * 0.3) + '" fill="none"' + Ya + "/>");
Ma.linha(Sa, Va + Xa * 0.3, Ta, Va + Xa * 0.3, "ARQ-FINA");
} else if (/chuveiro|ducha/.test(Ra)) {
Ma.linha(Sa + Wa * 0.5, Va + Xa * 0.05, Sa + Wa * 0.5, Va + Xa * 0.55, "ARQ-FINA"); Ma.circ(Sa + Wa * 0.5, Va + Xa * 0.62, Math.min(Wa, Xa) * 0.28, "ARQ-FINA");
}
}
function ka(Ma, Na, Oa) {
var Pa = Math.min(0.9, (Na[1][0] - Na[0][0]) / 7), Qa = Na[0][0] + Pa, Ra = Na[1][0] - Pa, Sa = Na[0][1] + Pa, Ta = Na[3][1] - Pa;
if (Ra - Qa < 2 || Ta - Sa < 4) return;
Ma.ret(Qa, Sa, Ra - Qa, Ta - Sa, "ARQ-FINA");
if (/correr/.test(da(h(Oa.famId) + " " + h(Oa.nome)))) { var Ua = (Qa + Ra) / 2; Ma.linha(Ua, Sa, Ua, Ta, "ARQ-FINA"); return; }
Ma.linha(Qa, (Sa + Ta) / 2, Ra, Sa, "ARQ-OCULTA"); Ma.linha(Qa, (Sa + Ta) / 2, Ra, Ta, "ARQ-OCULTA");
Ma.linha(Ra - 2.4, (Sa + Ta) / 2 - 1.5, Ra - 2.4, (Sa + Ta) / 2 + 1.5, "ARQ-BATENTE");
}
function la(Ma, Na, Oa) {
var Pa = Math.min(0.9, (Na[1][0] - Na[0][0]) / 8, (Na[3][1] - Na[0][1]) / 8), Qa = Na[0][0] + Pa, Ra = Na[1][0] - Pa, Sa = Na[0][1] + Pa, Ta = Na[3][1] - Pa;
if (Ra - Qa < 1.5 || Ta - Sa < 1.5) return;
Ma.ret(Qa, Sa, Ra - Qa, Ta - Sa, "ARQ-FINA");
var Ua = da(h(Oa.famId) + " " + h(Oa.nome));
if (/correr/.test(Ua)) Ma.linha((Qa + Ra) / 2, Sa, (Qa + Ra) / 2, Ta, "ARQ-FINA"); else Ma.linha(Qa, (Sa + Ta) / 2, Ra, (Sa + Ta) / 2, "ARQ-FINA");
}
function ma(Ma, Na, Oa, Pa, Qa, Ra, Sa) {
var Ta = Ma.D, Ua = c(), Va = d(), Wa = e(), Xa = Qa.k, Ya = Math.round(1000 / Xa), Za = Na.modo === "ele", _a = Na.humano || null, $a = Qa.topo != null ? Qa.topo : 14;
Ua.escalaCota(Ta, Ya);
var ab = Pa + $a + Na.H * Xa, bb = ab - Na.H * Xa, cb = Na.L;
function db(Db) { return Oa + Db * Xa; }
function eb(Db) { return ab - Db * Xa; }
if (!Na.tituloEmbaixo) Va.titulo(Ta, Oa - Qa.cotaW - Qa.nt.wE, Pa, Ra, (Na.prefixoTitulo ? Na.prefixoTitulo + " - " : "") + (Za ? "ELÉTRICO - VISTA " : "VISTA ") + Na.letra + (Na.sufixoTitulo ? " " + Na.sufixoTitulo : ""), "1:" + Ya);
function fb(Db, Eb) {
var Fb = [[Db, bb], [Eb, bb], [Eb, ab], [Db, ab]];
Ua.fundoPol(Ta, Fb, "#bdbdbd"); Wa.hachuraLinhas(Fb, 1.6, 45).forEach(function (Gb) { Ta.linha(Gb[0], Gb[1], Gb[2], Gb[3], "ARQ-HACHURA"); });
Ta.poli(Fb, "ARQ-PAREDE", true);
}
if (_a && !Za) Ua.fundoPol(Ta, [[db(0), bb], [db(cb), bb], [db(cb), ab], [db(0), ab]], _a.corParede || "#ececec");
if (Na.tEsq) fb(Oa - Qa.tE, Oa);
if (Na.tDir) fb(db(cb), db(cb) + Qa.tD);
var gb = Oa - Qa.tE, hb = db(cb) + Qa.tD;
Ta.linha(gb, ab, hb, ab, "ARQ-PAREDE"); Ta.linha(gb, bb, hb, bb, "ARQ-PAREDE");
if (!Na.tEsq) Ta.linha(Oa, bb, Oa, ab, "ARQ-PAREDE");
if (!Na.tDir) Ta.linha(db(cb), bb, db(cb), ab, "ARQ-PAREDE");
Na.vaos.forEach(function (Db) {
var Eb = [[db(Db.u0), eb(Math.min(Db.y1, Na.H))], [db(Db.u1), eb(Math.min(Db.y1, Na.H))], [db(Db.u1), eb(Math.max(Db.y0, 0))], [db(Db.u0), eb(Math.max(Db.y0, 0))]];
Ua.fundoPol(Ta, Eb, _a && !Za ? (Db.tipo === "janela" ? "#e4eef6" : "#f7f5f0") : "#fff"); Ta.poli(Eb, "ARQ-VAO", true);
if (_a && !Za) { if (Db.tipo === "janela") la(Ta, Eb, Db); else if (Db.tipo === "porta") ka(Ta, Eb, Db); }
else if (Db.tipo === "janela") Ta.linha(Eb[0][0], (Eb[0][1] + Eb[3][1]) / 2, Eb[1][0], (Eb[0][1] + Eb[3][1]) / 2, "ARQ-ARCO");
});
if (Na.rodape > 0.01 && Na.rodape < Na.H) {
var ib = [0]; Na.vaos.filter(function (Db) { return Db.tipo === "porta" && Db.y0 < 0.02; }).sort(function (Db, Eb) { return Db.u0 - Eb.u0; }).forEach(function (Db) { ib.push(Db.u0, Db.u1); }); ib.push(cb);
for (var jb = 0; jb + 1 < ib.length; jb += 2) if (ib[jb + 1] - ib[jb] > 0.01) {
if (_a && !Za) Ua.fundoPol(Ta, [[db(ib[jb]), eb(Na.rodape)], [db(ib[jb + 1]), eb(Na.rodape)], [db(ib[jb + 1]), eb(0)], [db(ib[jb]), eb(0)]], "#d6d6d6");
Ta.linha(db(ib[jb]), eb(Na.rodape), db(ib[jb + 1]), eb(Na.rodape), "ARQ-FINA");
}
}
var kb = [];
Na.itens.forEach(function (Db) { Db.pecas.forEach(function (Eb) { kb.push(Eb); }); });
kb.sort(function (Db, Eb) { return Eb.dep - Db.dep; });
kb.forEach(function (Db) {
var Eb = Math.max(0, Db.u0), Fb = Math.min(cb, Db.u1), Gb = Math.max(0, Db.y0), Hb = Math.min(Na.H, Db.y1);
if (Fb <= Eb || Hb <= Gb) return;
if ((Fb - Eb) * Xa < 0.35 && (Hb - Gb) * Xa < 0.35) return;
var Ib = [[db(Eb), eb(Hb)], [db(Fb), eb(Hb)], [db(Fb), eb(Gb)], [db(Eb), eb(Gb)]];
Ua.fundoPol(Ta, Ib, _a && !Za ? (ga(Db.mat) || (Db.tampo ? "#c3c3c3" : "#f3f1ec")) : "#fff"); Ta.poli(Ib, Za ? "ARQ-CONTEXTO" : (Db.tampo ? "ARQ-BATENTE" : "ARQ-FINA"), true);
});
if (_a && !Za) Na.itens.forEach(function (Db) { ja(Ta, Db, db, eb, Xa); });
var lb = [];
if (Za) Na.pontos.forEach(function (Db) {
if (Db.alt == null) { lb.push(Db.e.nome); return; }
Ta.linha(Oa, eb(Db.alt), db(Db.u), eb(Db.alt), "ARQ-HACHURA");
Z(Ta, db(Db.u), eb(Db.alt), ba(Sa, Db.alt), "ARQ-SIMBOLO", 1.6);
});
var mb = Za ? na(Na, Xa) : X(Na, Xa), nb = Va.afastamento1(), ob = Qa.tE + nb;
if (mb.length >= 2) {
var pb = mb.map(function (Db) { return [Oa, eb(Db)]; }), qb = []; for (var rb = 0; rb + 1 < mb.length; rb++) qb.push(Ua.cotaTxt(mb[rb + 1] - mb[rb]));
Ta.cadeia(pb, ob, qb, { offs: [ob + 3, ob + 6] });
if (mb.length > 2) Ta.cadeia([[Oa, eb(0)], [Oa, eb(Na.H)]], ob + Qa.entre, [Ua.cotaTxt(Na.H)], { semExt: true, offs: [ob + Qa.entre + 3] });
if (_a) {
var sb = -(Qa.tD + nb), tb = mb.map(function (Db) { return [db(cb), eb(Db)]; });
Ta.cadeia(tb, sb, qb, { offs: [sb - 3, sb - 6] });
}
}
var ub = Za ? oa(Na, Xa) : Y(Na, Xa);
if (ub.length >= 2) {
var vb = -nb;
if (ub.length === 2) Ta.cadeia([[db(0), ab], [db(cb), ab]], vb, [Ua.cotaTxt(cb)], { semExt: true, offs: [vb - 3] });
else {
var wb = ub.map(function (Db) { return [db(Db), ab]; }), xb = []; for (var yb = 0; yb + 1 < ub.length; yb++) xb.push(Ua.cotaTxt(ub[yb + 1] - ub[yb]));
Ta.cadeia(wb, vb, xb, { offs: [vb - 3, vb - 6] });
Ta.cadeia([[db(0), ab], [db(cb), ab]], vb - Qa.entre, [Ua.cotaTxt(cb)], { semExt: true, offs: [vb - Qa.entre - 3] });
}
}
if (!Za && Na.comPontos) aa(Ma, Ta, Na, db, eb);
var zb = Oa - Qa.cotaW - Qa.nt.wE, Ab = db(cb) + Qa.tD + 4 + (Qa.wR || 0) + Qa.nt.wD;
Qa.nt.notas.forEach(function (Db) {
if (_a && !Za) ha(Ta, Oa + Db.px, ab - Db.y, Db.lado === "E" ? zb : Ab, Db.ls);
else Va.notaMaterial(Ta, Oa + Db.px, ab - Db.y, Db.lado === "E" ? zb : Ab, Db.ls);
});
if (_a && !Za && Qa.nt.rodape) ha(Ta, db(cb) - 1.6, ab - Qa.nt.rodape.y, Ab, [Qa.nt.rodape.t]);
if (Na.tituloEmbaixo) {
var Bb = ab + 2 + nb + Qa.entre + 5, Cb = Oa - Qa.tE;
ia(Ta, Cb, Bb, (Na.tituloVista || "VISTA " + Na.letra), "1:" + Ya);
}
return { Ypiso: ab, semLugar: Qa.nt.semLugar, semAlt: lb };
}
function na(Ma, Na) {
var Oa = [0, Ma.H]; Ma.pontos.forEach(function (Ra) { if (Ra.alt != null && Ra.alt > 0 && Ra.alt < Ma.H) Oa.push(Ra.alt); });
Oa.sort(function (Ra, Sa) { return Ra - Sa; });
var Pa = [], Qa = 2.6 / Na; Oa.forEach(function (Ra) { if (!Pa.length || Ra - Pa[Pa.length - 1] >= Qa) Pa.push(Ra); else if (Ra === Ma.H) { Pa.pop(); Pa.push(Ra); } });
return Pa;
}
function oa(Ma, Na) {
var Oa = [0, Ma.L]; Ma.pontos.forEach(function (Ra) { Oa.push(Ra.u); });
Oa.sort(function (Ra, Sa) { return Ra - Sa; });
var Pa = [], Qa = 2.6 / Na; Oa.forEach(function (Ra) { if (!Pa.length || Ra - Pa[Pa.length - 1] >= Qa) Pa.push(Ra); else if (Ra === Ma.L) { Pa.pop(); Pa.push(Ra); } });
return Pa;
}
function pa(Ma, Na) {
var Oa = [];
for (var Pa = 0; Pa < Ma.length; Pa++) {
var Qa = Ma[Pa], Ra = Ma[(Pa + 1) % Ma.length], Sa = Na(Qa), Ta = Na(Ra);
if (Sa >= 0) Oa.push(Qa);
if ((Sa >= 0) !== (Ta >= 0)) { var Ua = Sa / (Sa - Ta); Oa.push([Qa[0] + (Ra[0] - Qa[0]) * Ua, Qa[1] + (Ra[1] - Qa[1]) * Ua]); }
}
return Oa;
}
function qa(Ma, Na) {
var Oa = Ma;
[function (Pa) { return Pa[0] - Na[0]; }, function (Pa) { return Na[2] - Pa[0]; }, function (Pa) { return Pa[1] - Na[1]; }, function (Pa) { return Na[3] - Pa[1]; }].forEach(function (Pa) { if (Oa.length >= 3) Oa = pa(Oa, Pa); });
return Oa.length >= 3 ? Oa : null;
}
function ra(Ma, Na, Oa) {
Oa = Oa || {};
var Pa = [25, 50, 75, 100], Qa = Na[2] - Na[0], Ra = Na[3] - Na[1];
for (var Sa = 0; Sa < Pa.length; Sa++) { var Ta = 1000 / Pa[Sa]; if (Qa * Ta + 16 + (Oa.esq || 0) <= Ma.w && Ra * Ta + 16 + 18 + 22 + (Oa.topo || 0) + (Oa.baixo || 0) <= Ma.h) return { escala: Pa[Sa], k: Ta }; }
return { escala: 100, k: 10, estourou: true };
}
function sa(Ma, Na, Oa, Pa, Qa, Ra) {
function Sa(Ta, Ua) { return [Ma[0] + Na[0] * Ta + Oa[0] * Ua, Ma[1] + Na[1] * Ta + Oa[1] * Ua]; }
return [Sa(-Pa, -Qa), Sa(Pa, -Qa), Sa(Pa, Ra), Sa(-Pa, Ra)];
}
function ta(Ma, Na, Oa) {
var Pa = Ma.D, Qa = c(), Ra = d(), Sa = e(), Ta = Ma.A, Ua = Na.amb, Va = Ma.dados, Wa = [];
var Xa = Ua.bbox || Sa.bbox(Ua.pts), Ya = [Xa[0] - t, Xa[1] - t, Xa[2] + t, Xa[3] + t];
var Za = ra(Ta, Ya, Oa), _a = Za.k;
if (Ma.escForcada) { Za = { escala: Ma.escForcada, k: 1000 / Ma.escForcada }; _a = Za.k; }
if (Za.estourou) Wa.push("o ambiente não cabe em 1:75 na folha A3: usei 1:100");
var $a = Ta.x + 8 + (Oa.esq || 0) + (Ta.w - 16 - (Oa.esq || 0) - (Ya[2] - Ya[0]) * _a) / 2, ab = Ta.y + 18 + (Oa.topo || 0), bb = Qa.mapa(Ya, $a, ab, _a);
Qa.escalaCota(Pa, Za.escala);
if (Ma.tituloPlanta) ia(Pa, Ta.x + 4, Math.min(Ta.y + Ta.h - 11, ab + (Ya[3] - Ya[1]) * _a + 34), Ma.tituloPlanta, "1:" + Za.escala); else Ra.titulo(Pa, Ta.x + 4, Ta.y + 2, Oa.numero || "01", Oa.nome, "1:" + Za.escala);
var cb = function (hb) { var ib = Sa.bbox(hb); return !(ib[2] < Ya[0] || ib[0] > Ya[2] || ib[3] < Ya[1] || ib[1] > Ya[3]); };
var db = [], eb = [], fb = {};
g(Va.paredes).forEach(function (hb) {
if (!n[hb.status] || hb.muro || hb.pav !== Ua.pav || !cb(hb.pts)) return;
fb[hb.id] = hb; var ib = qa(hb.pts, Ya);
if (ib) db.push({ id: hb.id, pts: ib, status: hb.status, espessura: hb.espessura, rotY: hb.rotY });
});
g(Va.pilares).forEach(function (hb) { if (!n[hb.status] || hb.pav !== Ua.pav || !cb(hb.pts)) return; var ib = qa(hb.pts, Ya); if (ib) eb.push({ id: hb.id, pts: ib, status: hb.status }); });
var gb = g(Va.vaos).filter(function (hb) { return n[hb.status] && fb[hb.parede] && hb.x >= Ya[0] && hb.x <= Ya[2] && hb.z >= Ya[1] && hb.z <= Ya[3]; });
Qa.paredesPlanta(Pa, bb, db, "layout", gb); Qa.pilaresPlanta(Pa, bb, eb, "layout");
Qa.vaosPlanta(Pa, bb, gb, fb, "layout");
return { M: bb, k: _a, es: Za, W: Ya, avisos: Wa, porId: fb };
}
function ua(Ma, Na, Oa, Pa, Qa, Ra) {
var Sa = Ma.D, Ta = c(), Ua = Pa.ed, Va = [];
Qa.slice().sort(function (vb, wb) { return vb - wb; }).forEach(function (vb) { if (!Va.length || vb - Va[Va.length - 1] >= 2.6 / Oa) Va.push(vb); else if (vb === Pa.L) { Va.pop(); Va.push(vb); } });
if (Va.length < 3) return false;
var Wa = Va.map(function (vb) { return Na.P(Ua.A[0] + Ua.r[0] * (vb + Ua.uMin), Ua.A[1] + Ua.r[1] * (vb + Ua.uMin)); }), Xa = [];
for (var Ya = 0; Ya + 1 < Va.length; Ya++) Xa.push(Ta.cotaTxt(Va[Ya + 1] - Va[Ya]));
var Za = Wa[Wa.length - 1][0] - Wa[0][0], _a = Wa[Wa.length - 1][1] - Wa[0][1], $a = k(Za, _a) || 1, ab = _a / $a, bb = -Za / $a, cb = (ab * -Ua.d[0] + bb * -Ua.d[1]) > 0 ? 1 : -1;
var db = Za / $a, eb = _a / $a, fb = Ta.S.alturaCota(Sa.escCota || 25), gb = fb * 0.76 + 3.2;
var hb = Ma.cadeiaExtra || 0, ib = [], jb = null;
for (var kb = 0; kb < 28; kb++) ib.push(Ra + hb + kb * 4.5);
ib.push(Ra - 3);
function lb(vb) {
for (var wb = 0; wb + 1 < Wa.length; wb++) {
var xb = (Wa[wb][0] + Wa[wb + 1][0]) / 2 + ab * vb, yb = (Wa[wb][1] + Wa[wb + 1][1]) / 2 + bb * vb, zb = Ta.largTexto(Xa[wb], fb) / 2 + 0.6;
var Ab = [[xb - db * zb - ab * gb, yb - eb * zb - bb * gb], [xb + db * zb - ab * gb, yb + eb * zb - bb * gb], [xb + db * zb + ab * gb, yb + eb * zb + bb * gb], [xb - db * zb + ab * gb, yb - eb * zb + bb * gb]];
if (!Sa.livreQ(Ab, 0.1)) return false;
}
return true;
}
for (var mb = 0; mb < 2 && jb == null; mb++) {
for (var nb = 0; nb < ib.length; nb++) {
var ob = cb * ib[nb], pb = true;
[0, 4.5, 9].forEach(function (vb) { var wb = ob + cb * vb; Wa.forEach(function (xb) { if (pb && Sa.cortaTexto(xb[0], xb[1], xb[0] + ab * wb, xb[1] + bb * wb)) pb = false; }); });
[0, 4.5, 9].forEach(function (vb) { var wb = ob + cb * vb; if (pb && Sa.cortaTexto(Wa[0][0] + ab * wb - db * 9, Wa[0][1] + bb * wb - eb * 9, Wa[Wa.length - 1][0] + ab * wb + db * 9, Wa[Wa.length - 1][1] + bb * wb + eb * 9)) pb = false; });
if (pb && mb === 0 && !lb(ob)) pb = false;
if (pb) { jb = ob; break; }
}
}
for (var qb = 0; qb < 14 && jb == null; qb++) {
var rb = -cb * (4 + qb * 4.5), sb = true;
[0, 4.5, 9].forEach(function (vb) {
var wb = rb - cb * vb; Wa.forEach(function (xb) { if (sb && Sa.cortaTexto(xb[0], xb[1], xb[0] + ab * wb, xb[1] + bb * wb)) sb = false; });
if (sb && Sa.cortaTexto(Wa[0][0] + ab * wb - db * 9, Wa[0][1] + bb * wb - eb * 9, Wa[Wa.length - 1][0] + ab * wb + db * 9, Wa[Wa.length - 1][1] + bb * wb + eb * 9)) sb = false;
});
if (sb && lb(rb)) jb = rb;
}
var tb = jb != null && jb * cb < 0;
if (jb == null) jb = cb * Ra;
var ub = jb * cb < 0 ? -cb : cb;
Sa.cadeia(Wa, jb, Xa, { offs: [jb + ub * 4.5, jb + ub * 9] });
return true;
}
function va(Ma, Na, Oa, Pa, Qa) {
var Ra = Ma.D, Sa = d(), Ta = Na.amb, Ua = Na.M, Va = Na.k, Wa = Oa.ed;
var Xa = Oa.itens.filter(function (db) { return !db.louca; });
var Ya = (Xa.length ? Xa.map(function (db) { return (db.u0 + db.u1) / 2; }) : Oa.pontos.map(function (db) { return db.u; })), Za = Ya.length ? Ya.reduce(function (db, eb) { return db + eb; }, 0) / Ya.length : Oa.L / 2;
var _a = (Math.atan2(Wa.d[0], -Wa.d[1]) * 180) / Math.PI, $a = null, ab = null;
[{ hu: 11.5 / Va, ap: 8.5 / Va, tr: 9 / Va }, { hu: 7.5 / Va, ap: 7.9 / Va, tr: 7.2 / Va }, { hu: 7.5 / Va, ap: 7.9 / Va, tr: 7.2 / Va, solto: true }].forEach(function (db) { if ($a) return; ab = db; bb(); });
function bb() {
var db = Math.max.apply(null, [0].concat(Xa.map(function (gb) { return gb.prof; }))) * Va;
for (var eb = Math.max(11, db + 10); eb <= db + 120 && !$a; eb += 2) {
for (var fb = 0; fb <= (Oa.L * Va) / 2 && !$a; fb += 3) {
[1, -1].forEach(function (gb) {
if ($a) return;
var hb = eb / Va, ib = Za + gb * fb / Va;
if (!ab.solto && (ib < ab.hu || ib > Oa.L - ab.hu)) return;
var jb = [Wa.A[0] + Wa.r[0] * (ib + Wa.uMin) + Wa.nIn[0] * hb, Wa.A[1] + Wa.r[1] * (ib + Wa.uMin) + Wa.nIn[1] * hb];
var kb = sa(jb, Wa.r, Wa.nIn, ab.hu, ab.ap, ab.tr);
if (!(ab.solto ? v(Ta.pts, jb) : kb.every(function (mb) { return v(Ta.pts, mb); }))) return;
var lb = kb.map(function (mb) { return Ua.P(mb[0], mb[1]); });
if (Ra.livreQ([lb[0], lb[1], lb[2], lb[3]], 0.5)) $a = jb;
});
}
}
}
if (!$a) { Qa.push("sem lugar livre para o marcador da vista " + Oa.letra); $a = [Wa.A[0] + Wa.r[0] * (Za + Wa.uMin) + Wa.nIn[0] * 0.5, Wa.A[1] + Wa.r[1] * (Za + Wa.uMin) + Wa.nIn[1] * 0.5]; }
var cb = Ua.P($a[0], $a[1]);
Sa.marcadorVista(Ra, cb[0], cb[1], Oa.letra, Pa, _a, "A");
}
function wa(Ma, Na, Oa, Pa, Qa) {
var Ra = Ma.D, Sa = d(), Ta = Na.M, Ua = Na.k, Va = Oa.v, Wa = Va.ed, Xa = Oa.it, Ya = Sa.MARCADOR_VISTA.B;
var Za = [-Wa.r[0], -Wa.r[1]], _a = (Math.atan2(Za[0], -Za[1]) * 180) / Math.PI, $a = Wa.d;
var ab = Math.max.apply(null, (Oa.its || [Xa]).map(function (rb) { return rb.prof; })) * Ua, bb = 5 / Ua, cb = null, db = Ya.barra[1];
var eb = []; for (var fb = 0; fb <= 40; fb++) { var gb = (fb % 2 ? 1 : -1) * Math.ceil(fb / 2) * 0.05; eb.push(Oa.u + gb); }
var hb = [6.3, 6.5, 6.7, 6.9, 7.1, 7.3, 7.6, 11, 14, 18, 22];
for (var ib = 0; ib < eb.length * hb.length && !cb; ib++) {
var jb = eb[Math.floor(ib / hb.length)], kb = hb[ib % hb.length]; if (jb < (Oa.uMin != null ? Oa.uMin : Xa.u0) + 0.04 || jb > (Oa.uMax != null ? Oa.uMax : Xa.u1) - 0.04) continue;
var lb = (ab + kb) / Ua, mb = [Wa.A[0] + Wa.r[0] * (jb + Wa.uMin) + Wa.nIn[0] * lb, Wa.A[1] + Wa.r[1] * (jb + Wa.uMin) + Wa.nIn[1] * lb];
function caixa(rb, sb, tb, ub) {
function vb(wb, xb) { var yb = mb[0] + ($a[0] * wb + Za[0] * -xb) / Ua, zb = mb[1] + ($a[1] * wb + Za[1] * -xb) / Ua; return Ta.P(yb, zb); }
return [vb(rb, tb), vb(sb, tb), vb(sb, ub), vb(rb, ub)];
}
if (Ra.livreQ(caixa(-6, 6, -6, 1), 0.15)) {
var nb = [8, -9.5, 12, -13.5, 16, -17.5], ob = null;
nb.forEach(function (rb) { if (ob == null && Ra.livreQ(caixa(-5.5, 5.5, rb - 1.5, rb + 1.5), 0.15)) ob = rb; });
if (ob != null) cb = { pc: mb, u: jb, barra: db, prv: ob };
}
}
if (!cb) { Qa.push("sem lugar livre para o marcador do corte " + Oa.letra); var pb = (ab + 6.7) / Ua; cb = { pc: [Wa.A[0] + Wa.r[0] * (Oa.u + Wa.uMin) + Wa.nIn[0] * pb, Wa.A[1] + Wa.r[1] * (Oa.u + Wa.uMin) + Wa.nIn[1] * pb], u: Oa.u }; }
var qb = Ta.P(cb.pc[0], cb.pc[1]);
Sa.marcadorVista(Ra, qb[0], qb[1], Oa.letra, null, _a, "B", { barra: db });
Ra.texto(qb[0] + Wa.r[0] * (cb.prv != null ? cb.prv : 8), qb[1] + Wa.r[1] * (cb.prv != null ? cb.prv : 8), "PR " + Pa, Sa.TEXTOS.marcador_prancha, { al: "C", meio: true, rot: _a });
void Ya; void bb;
Oa.uMarc = cb.u;
}
function xa(Ma) {
var Na = -Infinity; Ma.sg.forEach(function (Oa) { Na = Math.max(Na, Oa[1], Oa[3]); }); Ma.tb.forEach(function (Oa) { Na = Math.max(Na, Oa[3]); });
return Na;
}
function ya(Ma, Na, Oa, Pa) {
var Qa = Ma.D, Ra = c(), Sa = d(), Ta = Na.amb, Ua = [];
var Va = ta(Ma, Na, { numero: "01", nome: "MÓVEIS - PLANTA BAIXA" });
Va.amb = Ta; var Wa = Va.M, Xa = Va.k; Ua = Ua.concat(Va.avisos);
Na.moveis.forEach(function (cb) {
var db = Ra.polyPapel(Wa, cb.pts), eb = (cb.h0 - Ta.base) >= 1.2, fb = eb ? "ARQ-OCULTA" : (w(cb) ? "ARQ-FINA" : (cb.categoria === "loucas" ? "ARQ-LOUCA" : "ARQ-MOVEL"));
Qa.poli(db, fb, true);
});
if (Ma.loucasNaPlanta) g(Na.loucas).forEach(function (cb) { Qa.poli(Ra.polyPapel(Wa, cb.pts), "ARQ-FINA", true); });
var Ya = [], Za = [];
var _a = g(Na.cortes).filter(function (cb) { return cb._folha != null; });
_a.forEach(function (cb) { wa(Ma, Va, cb, Pa(cb), Ua); });
Na.vistas.forEach(function (cb) {
var db = cb.itens.filter(function (hb) { return hb.marc; });
if (!db.length) return;
var eb = [0, cb.L]; db.forEach(function (hb) { eb.push(hb.u0, hb.u1); });
var fb = Math.max.apply(null, db.map(function (hb) { return hb.prof; })), gb = _a.some(function (hb) { return hb.v === cb; });
ua(Ma, Wa, Xa, cb, eb, fb * Xa + (gb ? 17 : Sa.afastamento1()));
});
if (!Ma.marcadoresDepois) Na.vistas.forEach(function (cb) { va(Ma, Va, cb, Oa(cb), Ua); });
Ra.cotasInternas(Qa, Wa, [Ta], { moveis: Na.moveis.filter(function (cb) { return (cb.h0 - Ta.base) < 1.2; }), semLugar: Ya, cruza: Za });
if (Ya.length) Ua.push("sem lugar livre para a cota interna de " + Ya.join(", "));
var $a = Ra.rotulosAmbientes(Qa, Wa, [Ta], { completo: false });
if ($a.length) Ua.push("sem lugar livre para o rótulo de " + $a.join(", "));
if (Ma.marcadoresDepois) Na.vistas.forEach(function (cb) { va(Ma, Va, cb, Oa(cb), Ua); });
var ab = Math.max(Wa.oy + Wa.alt + 10, xa(Qa) + 5);
Ra.escalaGrafica(Qa, Ma.A.x + 6, ab + 4, Xa, Ma.metrosBarra || (Xa * 5 >= 12 ? 5 : 10));
var bb = Ma.A.x + (Ma.metrosBarra ? 6 + Ma.metrosBarra * Xa + 14 : 82);
if (Ma.tituloPlanta) bb = Math.max(bb, Ma.A.x + 4 + c().largTexto(d().maiusc(Ma.tituloPlanta), 3.5) + 4 + 6);
Ra.norte(Qa, bb, ab + 2, Ma.dados.terreno ? Ma.dados.terreno.norte : 0, 6);
return { escala: "1:" + Va.es.escala, avisos: Ua, M: Wa };
}
function za(Ma) { return h(Ma.nome).toUpperCase(); }
function Aa(Ma) { return Ma.length === 1 ? "(VISTA " + Ma[0] + ")" : "(" + Ma.map(function (Na) { return "VISTA " + Na; }).join(" E ") + ")"; }
function Ba(Ma, Na, Oa, Pa) {
var Qa = [], Ra = null;
Na.forEach(function (Sa) {
var Ta = W(Sa, 40);
if (Ta.w > Ma.w - 2 || Ta.h > Ma.h) {
var Ua = W(Sa, 20);
Oa.push(Pa + ": a vista " + Sa.letra + " não cabe em 1:25 na folha A3 (parede de " + l(Sa.L) + " m): saiu em 1:50, divergente do padrão");
Ta = Ua;
}
Sa._med = Ta;
var Va = false;
if (Ra && Ra.length < 2) {
var Wa = Ra.reduce(function (Ya, Za) { return Ya + Za._med.h; }, 0) + Ta.h + 4, Xa = Ra.reduce(function (Ya, Za) { return Ya + Za._med.w; }, 0) + Ta.w + 6;
if (Wa <= Ma.h) { Ra.modo = "pilha"; Va = true; }
else if (Xa <= Ma.w && Math.max(Ta.h, Ra[0]._med.h) <= Ma.h) { Ra.modo = "lado"; Va = true; }
}
if (Va) Ra.push(Sa); else { Ra = [Sa]; Ra.modo = "pilha"; Qa.push(Ra); }
});
return Qa;
}
var Ca = { planta: true, vistas: true, cortes: true, eletrico: true, luminotecnico: true, pedras: true, imagens: false };
function Da(Ma) {
var Na = {}, Oa = (Ma && Ma.folhas) || {};
Object.keys(Ca).forEach(function (Pa) { Na[Pa] = Oa[Pa] === undefined ? Ca[Pa] : !!Oa[Pa]; });
return Na;
}
function Ea() { return b("ArqIntExtras", "./arqintextras.js"); }
function Fa(Ma, Na, Oa, Pa) { var Qa = c().novo(Oa, Ma.depurar === false ? false : true), Ra = {}; Object.keys(Na).forEach(function (Sa) { Ra[Sa] = Na[Sa]; }); Ra.D = Qa; Ra.def = Pa; return Ra; }
function Ga(Ma, Na, Oa, Pa) {
var Qa = c(), Ra = [], Sa = [], Ta = Da(Na), Ua = Ea();
var Va = B(Ma, Na, Sa);
if (!Va.length) return { itens: Ra, avisos: Sa };
var Wa = h(Na && Na.prefixo) || "INT", Xa = 0, Ya = Oa.area;
var Za = {}; Object.keys(Ma).forEach(function (fb) { Za[fb] = Ma[fb]; });
Za.geo = Oa; Za.A = Ya;
function _a(fb, gb, hb, ib, jb) { Xa++; var kb = j(Xa); return { id: gb, tipo: fb, pav: ib ? ib.pav : null, titulo: hb, rotulo: kb, numero: Wa + "-" + kb, carimboFolha: jb, ambienteId: ib ? ib.id : null }; }
function $a(fb, gb, hb, ib) { Ra.push({ def: fb, D: gb, escala: hb || "INDICADA", res: ib || {} }); }
function ab(fb, gb, hb) { Sa.push(fb.numero + ": " + (hb && hb.message ? hb.message : String(hb))); gb.texto(Ya.x + 10, Ya.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", Pa.T.titulo, { cor: m }); }
if (Ta.pedras && Ua) {
var bb = _a("int-pedras", "int-pedras", "PEDRAS - BANCADAS, SOLEIRAS E PEITORIS", null, "01/01");
var cb = Fa(Ma, Za, Pa, bb), db = null;
try { db = Ua.pedras(cb, bb); } catch (fb) { ab(bb, cb.D, fb); }
if (db && db.vazia) { Xa--; Sa.push("Caderno de interiores: nenhuma bancada ou peça de pedra no modelo: a folha de pedras não foi gerada."); }
else { g(db && db.avisos).forEach(function (fb) { Sa.push(bb.numero + ": " + fb); }); $a(bb, cb.D, db && db.escala, db); }
}
var eb = Va.map(function (fb) {
var gb = P(Za, fb), hb = za(fb), ib = [], jb = 0;
gb.avisos.forEach(function (qb) { Sa.push(hb + ": " + qb); });
var kb = Ta.vistas ? Ba(Ya, gb.vistas, Sa, hb) : [];
var lb = Ta.cortes && Ua ? Ua.empacotarCortes(Ya, gb.cortes, Sa, hb) : [];
var mb = Ta.eletrico && Ua ? Ba(Ya, gb.vistasEle, Sa, hb + " (elétrico)") : [];
var nb = Ta.eletrico && Ua && gb.eletricos.length > 0, ob = Ta.luminotecnico && Ua && gb.luzes.length > 0;
if (Ta.planta) ib.push({ t: "planta" });
kb.forEach(function (qb) { ib.push({ t: "vistas", g: qb }); });
lb.forEach(function (qb) { ib.push({ t: "cortes", g: qb }); });
if (nb) ib.push({ t: "ele-planta" });
if (nb) mb.forEach(function (qb) { ib.push({ t: "ele-vistas", g: qb }); });
if (ob) ib.push({ t: "luz" });
ib.forEach(function (qb) { qb.nn = ++jb; });
var pb = ib.length + (Ta.imagens ? 0 : 0);
ib.forEach(function (qb) {
if (qb.t === "vistas") qb.g.forEach(function (rb) { rb._folha = qb.nn; });
if (qb.t === "cortes") qb.g.forEach(function (rb) { rb._folha = qb.nn; });
if (qb.t === "ele-vistas") qb.g.forEach(function (rb) { rb._folha = qb.nn; });
});
if (Ta.eletrico && Ua && !gb.eletricos.length) Sa.push(hb + ": o modelo não tem ponto elétrico (tomada, interruptor ou caixa) neste ambiente: folhas de elétrico não geradas.");
if (Ta.luminotecnico && Ua && !gb.luzes.length) Sa.push(hb + ": o modelo não tem luminária neste ambiente: folha de luminotécnico não gerada.");
if (Ta.cortes && Ua && !gb.cortes.length && gb.vistas.length) Sa.push(hb + ": nenhum módulo de marcenaria com profundidade a partir de 30 cm: sem cortes.");
return { amb: fb, an: gb, lista: ib, nTot: pb, nome: hb };
});
eb.forEach(function (fb) {
var gb = fb.amb, hb = fb.an, ib = fb.nome, jb = fb.nTot;
if (Ta.imagens && Ua) {
var kb = _a("int-imagens", "int-" + gb.id + "-imagens", ib + " - 00 IMAGENS ILUSTRATIVAS", gb, "00/" + j(jb));
var lb = Fa(Ma, Za, Pa, kb), mb = {};
try { mb = Ua.imagens(lb, kb, gb, Na && Na.renders); } catch (nb) { ab(kb, lb.D, nb); }
$a(kb, lb.D, "SEM ESCALA", mb);
}
fb.lista.forEach(function (nb) {
var ob = j(nb.nn) + "/" + j(jb);
if (nb.t === "planta") {
var pb = _a("int-planta", "int-" + gb.id + "-planta", ib + " - MÓVEIS - PLANTA BAIXA", gb, ob), qb = Fa(Ma, Za, Pa, pb), rb = {};
try { rb = ya(qb, hb, function (Lb) { return j(Lb._folha); }, function (Lb) { return j(Lb._folha || 0); }); }
catch (Lb) { ab(pb, qb.D, Lb); }
g(rb.avisos).forEach(function (Lb) { Sa.push(pb.numero + ": " + Lb); });
if (!hb.vistas.length && !hb.avisos.length) Sa.push(pb.numero + ": " + ib + " não tem móvel nem marcenaria encostada em parede: só a planta de móveis foi gerada.");
$a(pb, qb.D, rb.escala, rb);
} else if (nb.t === "vistas" || nb.t === "ele-vistas") {
var sb = nb.t === "ele-vistas", tb = nb.g.map(function (Lb) { return Lb.letra; });
var ub = _a(nb.t === "vistas" ? "int-vistas" : "int-ele-vistas", "int-" + gb.id + "-" + nb.t + "-" + nb.nn, ib + (sb ? " - ELÉTRICO " : " ") + Aa(tb), gb, ob);
var vb = Fa(Ma, Za, Pa, ub), wb = [], xb = [], yb = [];
try {
var zb = Ya.x + 4, Ab = Ya.y + 2;
nb.g.forEach(function (Lb, Mb) {
var Nb = Lb._med, Ob = (nb.g.modo === "lado" ? zb : Ya.x + 4) + Nb.nt.wE + Nb.cotaW;
var Pb = ma(vb, Lb, Ob, Ab, Nb, j(Mb + 1), hb); wb = wb.concat(Pb.semLugar); xb = xb.concat(Pb.semAlt); yb.push("1:" + Math.round(1000 / Nb.k));
if (nb.g.modo === "lado") zb += Nb.w + 6; else Ab += Nb.h + 4;
});
} catch (Lb) { ab(ub, vb.D, Lb); }
if (wb.length) Sa.push(ub.numero + ": sem lugar livre para a nota de material de " + wb.join(", "));
if (xb.length) Sa.push(ub.numero + ": ponto elétrico sem altura de montagem no modelo (" + xb.join(", ") + "): não cotado na vista");
$a(ub, vb.D, yb.length && yb.every(function (Lb) { return Lb === yb[0]; }) ? yb[0] : yb.join(" / "), { vistas: tb });
} else if (nb.t === "cortes") {
var Bb = nb.g.map(function (Lb) { return Lb.letra; });
var Cb = _a("int-cortes", "int-" + gb.id + "-cortes-" + nb.nn, ib + " - MÓVEIS - CORTES " + Bb.join(" E "), gb, ob), Db = Fa(Ma, Za, Pa, Cb), Eb = {};
try { Eb = Ua.desenharCortes(Db, nb.g, hb, Ka()); } catch (Lb) { ab(Cb, Db.D, Lb); }
g(Eb.avisos).forEach(function (Lb) { Sa.push(Cb.numero + ": " + Lb); });
$a(Cb, Db.D, Eb.escala, { cortes: Bb });
} else if (nb.t === "ele-planta") {
var Fb = _a("int-ele-planta", "int-" + gb.id + "-ele-planta", ib + " - ELÉTRICO - PLANTA BAIXA", gb, ob), Gb = Fa(Ma, Za, Pa, Fb), Hb = {};
try { Hb = Ua.eletricoPlanta(Gb, hb, function (Lb) { return j(Lb._folha); }, Ka()); } catch (Lb) { ab(Fb, Gb.D, Lb); }
g(Hb.avisos).forEach(function (Lb) { Sa.push(Fb.numero + ": " + Lb); });
$a(Fb, Gb.D, Hb.escala, Hb);
} else if (nb.t === "luz") {
var Ib = _a("int-luz", "int-" + gb.id + "-luz", ib + " - LUMINOTÉCNICO - PLANTA BAIXA", gb, ob), Jb = Fa(Ma, Za, Pa, Ib), Kb = {};
try { Kb = Ua.luminotecnico(Jb, hb, Ka()); } catch (Lb) { ab(Ib, Jb.D, Lb); }
g(Kb.avisos).forEach(function (Lb) { Sa.push(Ib.numero + ": " + Lb); });
$a(Ib, Jb.D, Kb.escala, Kb);
}
});
});
return { itens: Ra, avisos: Sa };
}
function Ha(Ma, Na, Oa) { if (!Ma.length) return ""; return Ma.length === 1 ? Na + " " + Ma[0] : Oa + " " + Ma.slice(0, -1).join(", ") + " E " + Ma[Ma.length - 1]; }
function Ia(Ma, Na, Oa, Pa) {
Na.forEach(function (Qa) {
var Ra = W(Qa, 40);
if (Ra.w > Ma.w - 2 || Ra.h > Ma.h) {
var Sa = W(Qa, 20);
Oa.push(Pa + ": a vista " + Qa.letra + " não cabe em 1:25 na folha A3 (parede de " + l(Qa.L) + " m): saiu em 1:50, divergente do padrão");
Ra = Sa;
}
Qa._med = Ra;
});
}
function Ja(Ma, Na, Oa, Pa, Qa) {
Qa = Qa || {};
var Ra = b("ArqDiagrama", "./arqdiagrama.js"), Sa = c(), Ta = [], Ua = Da(Na), Va = Ea(), Wa = Qa.fixos || {};
var Xa = B(Ma, Na, Ta);
if (!Ra) return { itens: [], avisos: ["O motor de diagramação (js/arqdiagrama.js) não carregou."], blocos: [] };
if (!Xa.length) return { itens: [], avisos: Ta, blocos: [] };
var Ya = h(Na && Na.prefixo) || "INT", Za = Oa.area, _a = { w: Za.w, h: Za.h };
var $a = {}; Object.keys(Ma).forEach(function (Cb) { $a[Cb] = Ma[Cb]; }); $a.geo = Oa; $a.A = Za;
var ab = Ma.depurar === false ? false : true;
function bb(Cb) { var Db = {}; Object.keys($a).forEach(function (Eb) { Db[Eb] = $a[Eb]; }); Db.D = Sa.novo(Pa, ab); Db.def = Cb; return Db; }
var cb = 0, db = [];
function eb(Cb, Db, Eb, Fb) {
var Gb = bb({ tipo: Eb }), Hb = null, Ib = null;
try { Ib = Ra.capturar(Gb.D, function () { Hb = Fb(Gb); return Hb; }); }
catch (Jb) {
db.push({ blocoId: Db, t: Jb && Jb.message ? Jb.message : String(Jb) });
Gb.D.texto(Za.x + 10, Za.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", Pa.T.titulo, { cor: m });
Ib = Ra.recorte(Gb.D, { s: 0, sg: 0, tb: 0, cx: 0 }, Ra.marca(Gb.D));
}
if (!Ib.box) return null;
return { id: Db, grupo: Cb, ordem: cb++, w: Ib.box[2] - Ib.box[0], h: Ib.box[3] - Ib.box[1], bloco: Ib, D: Gb.D, tipo: Eb, escala: (Hb && Hb.escala) || "INDICADA", res: Hb || {}, fixo: Wa[Db] || null };
}
var fb = 0; (function () { var Cb = -1; for (var Db = 0; Db < 10; Db++) { var Eb = d().largTexto("PR " + Db + Db, 3); if (Eb > Cb) { Cb = Eb; fb = Db * 10 + Db; } } })();
var gb = Xa.map(function (Cb) {
var Db = P($a, Cb), Eb = za(Cb);
Db.avisos.forEach(function (Kb) { Ta.push(Eb + ": " + Kb); });
var Fb = Ua.vistas ? Db.vistas : [], Gb = Ua.cortes && Va ? Db.cortes : [], Hb = Ua.eletrico && Va ? Db.vistasEle : [];
Ia(Za, Fb, Ta, Eb);
if (Ua.cortes && Va) Va.empacotarCortes(Za, Db.cortes, Ta, Eb);
Ia(Za, Hb, Ta, Eb + " (elétrico)");
var Ib = Ua.eletrico && Va && Db.eletricos.length > 0, Jb = Ua.luminotecnico && Va && Db.luzes.length > 0;
Fb.concat(Gb).concat(Hb).forEach(function (Kb) { Kb._folha = fb; });
if (Ua.eletrico && Va && !Db.eletricos.length) Ta.push(Eb + ": o modelo não tem ponto elétrico (tomada, interruptor ou caixa) neste ambiente: folhas de elétrico não geradas.");
if (Ua.luminotecnico && Va && !Db.luzes.length) Ta.push(Eb + ": o modelo não tem luminária neste ambiente: folha de luminotécnico não gerada.");
if (Ua.cortes && Va && !Db.cortes.length && Db.vistas.length) Ta.push(Eb + ": nenhum módulo de marcenaria com profundidade a partir de 30 cm: sem cortes.");
return { amb: Cb, an: Db, nome: Eb, vistas: Fb, cortes: Gb, vistasEle: Hb, temEle: Ib, temLuz: Jb, blocos: { mov: [], ele: [], luz: [] } };
});
var hb = function (Cb) { return j(Cb._folha); }, ib = function (Cb) { return j(Cb._folha || 0); };
function jb(Cb) { if (!Cb) return 0; var Db = Sa.conferir(Cb.D, [Za.x - 1, Za.y - 1, Za.x + Za.w + 1, Za.y + Za.h + 1]); return Db.textoTexto.length + Db.textoLinha.length + Db.foraJanela.length + (Cb.w > Za.w - 4 || Cb.h > Za.h - 4 ? 99 : 0); }
function kb(Cb, Db, Eb, Fb, Gb) {
var Hb = null, Ib = Infinity, Jb = [null, 20, 15, 12, 10], Kb = [0, 12];
for (var Lb = 0; Lb < Jb.length && Ib > 0; Lb++) {
for (var Mb = 0; Mb < Kb.length && Ib > 0; Mb++) {
var Nb = Jb[Lb], Ob = Kb[Mb], Pb = eb(Cb, Db, Eb, function (Rb) { Rb.escForcada = Nb; Rb.cadeiaExtra = Ob; return Fb(Rb); }), Qb = jb(Pb); if (process.env.DBGP_X) console.log('TENT', Db, Nb, Ob, Qb, Pb && Pb.w.toFixed(0), Pb && Pb.h.toFixed(0));
if (Pb && Qb < Ib) { Hb = Pb; Ib = Qb; Hb.escalaAjustada = Nb; }
}
}
if (Hb && Hb.escalaAjustada) Ta.push(Gb + ": a planta saiu em 1:" + Hb.escalaAjustada + " (em 1:25 não havia lugar livre para todas as cotas e marcadores)");
return Hb;
}
function lb(Cb) { return kb(Cb.amb.id + "|mov", "int:" + Cb.amb.id + ":planta", "int-planta", function (Db) { return ya(Db, Cb.an, hb, ib); }, Cb.nome); }
function mb(Cb) { return kb(Cb.amb.id + "|ele", "int:" + Cb.amb.id + ":ele-planta", "int-ele-planta", function (Db) { return Va.eletricoPlanta(Db, Cb.an, hb, Ka()); }, Cb.nome + " (elétrico)"); }
function nb(Cb, Db) {
return function (Eb) {
var Fb = Db._med, Gb = ma(Eb, Db, Za.x + 4 + Fb.nt.wE + Fb.cotaW, Za.y + 2, Fb, "01", Cb.an);
return { escala: "1:" + Math.round(1000 / Fb.k), semLugar: Gb.semLugar, semAlt: Gb.semAlt };
};
}
gb.forEach(function (Cb) {
var Db = Cb.amb, Eb;
if (Ua.planta) { Eb = lb(Cb); if (Eb) Cb.blocos.mov.push(Eb); }
Cb.vistas.forEach(function (Fb) { Eb = eb(Db.id + "|mov", "int:" + Db.id + ":vista-" + Fb.letra, "int-vistas", nb(Cb, Fb)); if (Eb) { Eb.vista = Fb; Cb.blocos.mov.push(Eb); } });
Cb.cortes.forEach(function (Fb) { Eb = eb(Db.id + "|mov", "int:" + Db.id + ":corte-" + Fb.letra, "int-cortes", function (Gb) { return Va.desenharCortes(Gb, [Fb], Cb.an, Ka()); }); if (Eb) { Eb.corte = Fb; Cb.blocos.mov.push(Eb); } });
if (Cb.temEle) { Eb = mb(Cb); if (Eb) Cb.blocos.ele.push(Eb); }
Cb.vistasEle.forEach(function (Fb) { Eb = eb(Db.id + "|ele", "int:" + Db.id + ":ele-vista-" + Fb.letra, "int-ele-vistas", nb(Cb, Fb)); if (Eb) { Eb.vista = Fb; Cb.blocos.ele.push(Eb); } });
if (Cb.temLuz) { Eb = eb(Db.id + "|luz", "int:" + Db.id + ":luz", "int-luz", function (Fb) { return Va.luminotecnico(Fb, Cb.an, Ka()); }); if (Eb) Cb.blocos.luz.push(Eb); }
});
function ob(Cb) {
return Ra.empacotar(Cb.map(function (Db) { return { id: Db.id, w: Db.w, h: Db.h, grupo: Db.grupo, ordem: Db.ordem, fixo: Db.fixo }; }), _a);
}
function pb(Cb) {
Cb.res = {}; Cb.porId = {}; Cb.sheets = [];
["mov", "ele", "luz"].forEach(function (Db) {
var Eb = Cb.blocos[Db]; if (!Eb.length) return;
Eb.forEach(function (Gb) { Cb.porId[Gb.id] = Gb; });
var Fb = ob(Eb); Cb.res[Db] = Fb;
Fb.folhas.forEach(function (Gb, Hb) { Cb.sheets.push({ disc: Db, k: Hb + 1, folha: Gb, blocos: Gb.itens.map(function (Ib) { return Cb.porId[Ib.id]; }) }); });
});
Cb.sheets.forEach(function (Db, Eb) { Db.nn = Eb + 1; Db.blocos.forEach(function (Fb) { if (Fb.vista) Fb.vista._folha = Db.nn; if (Fb.corte) Fb.corte._folha = Db.nn; }); });
}
gb.forEach(function (Cb) {
pb(Cb);
for (var Db = 0; Db < 3; Db++) {
var Eb = false;
["mov", "ele"].forEach(function (Fb) {
var Gb = "int:" + Cb.amb.id + (Fb === "mov" ? ":planta" : ":ele-planta"), Hb = Cb.blocos[Fb].map(function (Kb) { return Kb.id; }).indexOf(Gb);
if (Hb < 0) return;
var Ib = Cb.blocos[Fb][Hb], Jb = Fb === "mov" ? lb(Cb) : mb(Cb);
if (!Jb) return;
if (Math.abs(Jb.w - Ib.w) > 0.05 || Math.abs(Jb.h - Ib.h) > 0.05) Eb = true;
Jb.ordem = Ib.ordem; Cb.blocos[Fb][Hb] = Jb;
});
pb(Cb);
if (!Eb) break;
}
});
var qb = [], rb = 0, sb = [];
function tb(Cb, Db, Eb, Fb, Gb) { qb.push({ def: Cb, D: Eb.D, escala: Fb || "INDICADA", res: Gb || {}, blocos: Db, colocados: Eb.col, conf: Eb.conf }); }
function ub(Cb, Db, Eb, Fb, Gb, Hb) { rb++; var Ib = j(rb); return { id: Cb + "-" + (Fb ? Fb.id : "geral") + "-" + Ib, tipo: Cb, tipos: Db, pav: Fb ? Fb.pav : null, titulo: Eb, rotulo: Ib, numero: Ya + "-" + Ib, carimboFolha: Gb, ambienteId: Fb ? Fb.id : null, blocos: Hb || [] }; }
function vb(Cb, Db) {
var Eb = {}; Db.forEach(function (Hb) { Eb[Hb.id] = Hb.bloco; });
var Fb = Sa.novo(Pa, ab), Gb = Ra.compor(Fb, Cb, Eb, Za);
return { D: Fb, col: Gb.colocados, conf: Ra.conferir(Gb.colocados, Za) };
}
function wb(Cb) { var Db = []; Cb.forEach(function (Eb) { var Fb = h(Eb.escala); if (Fb && Db.indexOf(Fb) < 0) Db.push(Fb); }); return Db.length ? Db.join(" / ") : "INDICADA"; }
function xb(Cb, Db) { db.forEach(function (Eb) { if (Cb.some(function (Fb) { return Fb.id === Eb.blocoId; })) Ta.push(Db.numero + ": " + Eb.t); }); }
if (Ua.pedras && Va) {
var yb = eb("pedras", "int:pedras", "int-pedras", function (Cb) { return Va.pedras(Cb, { tipo: "int-pedras" }); });
if (yb && yb.res && yb.res.vazia) Ta.push("Caderno de interiores: nenhuma bancada ou peça de pedra no modelo: a folha de pedras não foi gerada.");
else if (yb) {
var zb = Ra.empacotar([{ id: yb.id, w: yb.w, h: yb.h, ordem: 0, fixo: yb.fixo }], _a);
var Ab = ub("int-pedras", ["int-pedras"], "PEDRAS - BANCADAS, SOLEIRAS E PEITORIS", null, "01/01", [yb.id]), Bb = vb(zb.folhas[0], [yb]);
g(yb.res.avisos).forEach(function (Cb) { Ta.push(Ab.numero + ": " + Cb); });
tb(Ab, [yb], Bb, yb.res.escala, yb.res); sb.push({ folha: Ab.numero, grupo: "pedras", res: zb, blocos: [yb] });
}
}
gb.forEach(function (Cb) {
var Db = Cb.amb, Eb = Cb.nome, Fb = Cb.sheets.length;
if (Ua.imagens && Va) {
var Gb = eb(Db.id + "|img", "int:" + Db.id + ":imagens", "int-imagens", function (Jb) { return Va.imagens(Jb, { tipo: "int-imagens" }, Db, Na && Na.renders) || {}; });
if (Gb) {
var Hb = Ra.empacotar([{ id: Gb.id, w: Gb.w, h: Gb.h, ordem: 0, fixo: Gb.fixo }], _a), Ib = ub("int-imagens", ["int-imagens"], Eb + " - 00 IMAGENS ILUSTRATIVAS", Db, "00/" + j(Fb), [Gb.id]);
tb(Ib, [Gb], vb(Hb.folhas[0], [Gb]), "SEM ESCALA", Gb.res); sb.push({ folha: Ib.numero, grupo: Db.id + "|img", res: Hb, blocos: [Gb] });
}
}
Cb.sheets.forEach(function (Jb) {
var Kb = Jb.blocos, Lb = Kb.map(function (Sb) { return Sb.id; }), Mb = [], Nb = [], Ob = [], Pb = [], Qb;
Kb.forEach(function (Sb) { if (Mb.indexOf(Sb.tipo) < 0) Mb.push(Sb.tipo); if (Sb.vista) Ob.push(Sb.vista.letra); if (Sb.corte) Pb.push(Sb.corte.letra); });
if (Jb.disc === "mov") {
if (Lb.indexOf("int:" + Db.id + ":planta") >= 0) Nb.push("PLANTA BAIXA");
if (Ob.length) Nb.push(Ha(Ob, "VISTA", "VISTAS")); if (Pb.length) Nb.push(Ha(Pb, "CORTE", "CORTES"));
Qb = Eb + " - MÓVEIS - " + Nb.join(", ");
} else if (Jb.disc === "ele") {
if (Lb.indexOf("int:" + Db.id + ":ele-planta") >= 0) Nb.push("PLANTA BAIXA");
if (Ob.length) Nb.push(Ha(Ob, "VISTA", "VISTAS"));
Qb = Eb + " - ELÉTRICO - " + Nb.join(", ");
} else Qb = Eb + " - LUMINOTÉCNICO - PLANTA BAIXA";
var Rb = ub(Mb[0], Mb, Qb, Db, j(Jb.nn) + "/" + j(Fb), Lb);
xb(Kb, Rb);
Kb.forEach(function (Sb) {
g(Sb.res && Sb.res.avisos).forEach(function (Tb) { Ta.push(Rb.numero + ": " + Tb); });
if (Sb.res && g(Sb.res.semLugar).length && Sb.vista) Ta.push(Rb.numero + ": sem lugar livre para a nota de material de " + Sb.res.semLugar.join(", "));
if (Sb.res && g(Sb.res.semAlt).length) Ta.push(Rb.numero + ": ponto elétrico sem altura de montagem no modelo (" + Sb.res.semAlt.join(", ") + "): não cotado na vista");
});
if (Jb.disc === "mov" && !Ob.length && !Pb.length && !Cb.an.vistas.length && !Cb.an.avisos.length) Ta.push(Rb.numero + ": " + Eb + " não tem móvel nem marcenaria encostada em parede: só a planta de móveis foi gerada.");
tb(Rb, Kb, vb(Jb.folha, Kb), wb(Kb), { blocos: Lb });
sb.push({ folha: Rb.numero, grupo: Db.id + "|" + Jb.disc, res: Cb.res[Jb.disc], blocos: Kb, k: Jb.k });
});
});
return { itens: qb, avisos: Ta, blocos: sb };
}
function Ka() { return La._int; }
var La = { VERSAO: 2, listarAmbientes: A, montar: Ga, montarBlocos: Ja, analisar: P, linhasNota: S, ehMarcenaria: w, GANCHOS: u, FOLHAS_PADRAO: Ca, flagsDe: Da,
_int: { arestas: D, limpar: C, recortarRet: qa, colocarNotas: V, medirVista: W, empacotar: Ba, quebrarNota: T, rodapeAltura: M, niveisVerticais: X, niveisHorizontais: Y,
desenharVista: ma, corDeTexto: ea, corMat: ga, notaPonto: ha, tituloAbaixo: ia, desenharPlanta: ya, marcadorA: va, baseDaPlanta: ta, cadeiaParede: ua, simboloPonto: Z, varianteAltura: ba, quadOrient: sa, RE_TAMPO: J, ehNotaPedra: null, movelNoAmbiente: x,
Ue: F, Dep: G, JANELA_M: t, VERMELHO: m, VIVO: n, dentro: v, dois: j, r3: l, txt: h, arr: g, num: i, hip: k } };
a.ArqInteriores = La;
if (typeof module !== "undefined" && module.exports) module.exports = La;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
