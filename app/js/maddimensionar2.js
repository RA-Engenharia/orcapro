/*RA:81d5ae40f3db5aeb0b9d50f63d0d2d82:107809e9ea64d5fdc30b70a3f282028a*/
(function (a) {
"use strict";
function b(qa, ra) { return a[qa] || (typeof require === "function" ? require("./" + ra) : null); }
var c = b("AcoAnalise", "acoanalise.js"), d = b("AcoVento", "acovento.js"), e = b("AcoCargas", "acocargas.js");
var f = b("MadMateriais", "madmateriais.js"), g = b("MadDim", "maddim7190.js"), h = b("MadTipologias", "madtipologias.js");
var i = b("MadLig", "madligacoes.js");
function j(qa, ra) { try { return b(qa, ra); } catch (sa) { return null; } }
var k = j("MadAuditor", "madauditor.js");
var l = { x0: 0, y0: 90, x1: 180, y1: 270 };
function m(qa) { for (var ra = 1; ra < arguments.length; ra++) for (var sa in arguments[ra]) if (Object.prototype.hasOwnProperty.call(arguments[ra], sa)) qa[sa] = arguments[ra][sa]; return qa; }
function n(qa, ra) { return Math.sqrt(qa * qa + ra * ra); }
function o(qa, ra) { for (var sa = 0; sa < qa.length; sa++) if (ra(qa[sa])) return sa; return -1; }
function p(qa) { return Math.round(qa * 1000) / 1000; }
function q(qa) {
var ra = {}; Object.keys(qa).forEach(function (wa) { if (wa.charAt(0) !== "_") ra[wa] = qa[wa]; });
ra.classe = ra.classe || "mlc:GL24h"; ra.umidade = ra.umidade || 3;
if ([1, 2, 3, 4].indexOf(ra.umidade) < 0) throw new Error("maddimensionar2: classe de umidade " + ra.umidade + " inválida (1 a 4)");
var sa = f.classe2022(ra.classe);
if (sa.incompleta) throw new Error("madmateriais: classe " + ra.classe + " incompleta — " + sa.incompleta + " (o motor recusa calcular sem valor com fonte)"); ra.limVao = ra.limVao || 300; ra.limBalanco = ra.limBalanco || 150;
ra.pesoMLC = ra.pesoMLC != null ? ra.pesoMLC : 5.0;
ra.cargas = m({ telha: 0.12, lambriPeso: 6.0, outros: 0.03 }, ra.cargas || {});
ra.passo = m({ largura: 0.02, altura: 0.04 }, ra.passo || {});
ra.limites = ra.limites || { T: { hMax: 0.36, bMax: 0.24 }, V: { bMax: 0.28 }, VG: { hMax: 0.48 } };
ra.penduralPresente = ra.penduralPresente !== false;
ra.params = h.T1.parametros(ra.params);
var ta = ra.params.parede;
if (ta && (ta.y1 - ta.y0) > (ta.x1 - ta.x0) + 1e-6)
throw new Error("M2: a casa é mais funda (Y = " + (ta.y1 - ta.y0).toFixed(2).replace(".", ",") + " m) do que larga (X = " + (ta.x1 - ta.x0).toFixed(2).replace(".", ",") + " m). O T1 modela o caimento da água em Y e a NBR 6123 (cobertura de uma água) exige a ≥ b, com o beiral ao longo do lado maior. Gire a planta 90° na entrada (o lado MAIOR em X, o caimento em Y: troque x por y em pilares, teto, parede e vento) e recalcule; o motor não gira a convenção sozinho.");
var ua = ra.vento && ra.vento.geometria, va = (ra.vento && ra.vento.faces) || {};
if (ra.aberta || ra.params.semVidro || ra.params.aberta || (ua && ua.aberta) || Object.keys(va).some(function (wa) { return va[wa] && va[wa].fechada === false; }))
throw new Error("maddimensionar2: o T1 é uma casa FECHADA com vidro (vergas, vento nas fachadas e abertura dominante entram sempre). Casa aberta, varanda, pergolado ou cobertura isolada (face com fechada:false, geometria.aberta, params.semVidro) NÃO são modeladas — recusado até a tipologia de cobertura isolada (E4), que usa as Tabelas 17/18 da NBR 6123.");
return ra;
}
function r(qa) {
var ra = JSON.stringify(qa, function (sa, ta) { return (sa.charAt(0) === "_" && sa !== "") ? undefined : ta; });
if (!qa._pad || qa._padKey !== ra) { qa._pad = q(qa); qa._padKey = ra; }
return qa._pad;
}
function s(qa) {
var ra = qa.Ec0m * 1e3;
return { E: ra, G: qa.Gm * 1e3 };
}
function t(qa) {
var ra = {};
return function (sa) { return ra[sa] || (ra[sa] = f.perfil2022({ carregamento: sa, umidade: qa.umidade, produto: "serrada", betaC: /^mlc:/i.test(qa.classe) ? 0.1 : undefined, limVao: qa.limVao, limBalanco: qa.limBalanco, fluencia: qa.fluencia, phiConservador: !!qa.phiConservador })); };
}
function u(qa, ra) {
var sa = Math.max(qa, ra), ta = Math.min(qa, ra);
var ua = sa * ta * ta * ta * (1 / 3 - 0.21 * (ta / sa) * (1 - Math.pow(ta / sa, 4) / 12));
return { A: qa * ra, Iz: qa * ra * ra * ra / 12, Iy: ra * qa * qa * qa / 12, J: ua };
}
function v(qa) { var ra = Math.PI * qa * qa / 4, sa = Math.PI * Math.pow(qa, 4) / 64; return { A: ra, Iz: sa, Iy: sa, J: 2 * sa }; }
function w(qa, ra, sa) {
var ta = qa.params, ua = ta.cobertura, va = ra.PAREDE, wa = ra.TETO, xa = ua.incl, ya = xa >= 0;
var za = va.x1 - va.x0, Aa = va.y1 - va.y0, Ba = Math.atan(Math.abs(xa)) * 180 / Math.PI, Ca = ra.zt(ya ? wa.y0 : wa.y1) - ta.baseZ + (ta.testeiraH || 0), Da = Ca - Aa * Math.abs(xa);
var Ea = { a: za, b: Aa, h: Da, hCumeeira: Ca, inclinacaoGraus: Ba, cobertura: "uma-agua", ladoAlto: ya ? "esquerda" : "direita" };
var Fa = (qa.vento && qa.vento.geometria) || {}, Ga = [];
if (qa.diagnostico && qa.diagnostico.ventoUsuario) return m({ nervuras: "retangulares" }, Fa);
[["a", 0.05], ["b", 0.05], ["h", 0.2], ["hCumeeira", 0.2], ["inclinacaoGraus", 0.5]].forEach(function (Ha) { if (Fa[Ha[0]] != null && Math.abs(Fa[Ha[0]] - Ea[Ha[0]]) > Ha[1]) Ga.push(Ha[0] + " " + String(Fa[Ha[0]]).replace(".", ",") + " → " + (Math.round(Ea[Ha[0]] * 1000) / 1000).toString().replace(".", ",")); });
if (Fa.ladoAlto && Fa.ladoAlto !== Ea.ladoAlto) Ga.push("ladoAlto \"" + Fa.ladoAlto + "\" → \"" + Ea.ladoAlto + "\"");
if (Fa.cobertura && Fa.cobertura !== "uma-agua") Ga.push("cobertura \"" + Fa.cobertura + "\" → \"uma-agua\"");
if (Ga.length) sa.push("M1: a geometria do vento foi RECALCULADA a partir do T1 (planta do fechamento, cotas do telhado, inclinação e lado alto); divergiam: " + Ga.join("; ") + ".");
return m({}, { nervuras: "retangulares" }, Fa, Ea);
}
function x(qa, ra, sa) {
var ta = [], ua = w(qa, ra, ta), va = JSON.stringify(ua) + JSON.stringify(qa.vento), wa;
function xa() { ta.forEach(function (Aa) { if (sa.indexOf(Aa) < 0) sa.push(Aa); }); }
if (qa._vento && qa._ventoKey === va) { xa(); (qa._ventoAv || []).forEach(function (Aa) { if (sa.indexOf(Aa) < 0) sa.push(Aa); }); return qa._vento; }
var ya = m({}, qa.vento, { geometria: ua }), za = [];
if (!ya.faces) { ya.faces = {}; ["frente", "fundo", "esquerda", "direita"].forEach(function (Aa) { ya.faces[Aa] = { fechada: true, vedacao: "misto" }; }); za.push("M1: faces do vento não informadas — adotadas as 4 fechadas (vedação mista)."); }
wa = d.calcular(ya, { todasDirecoes: true, obliquos: true });
if (!wa.ok) throw new Error("vento: " + JSON.stringify(wa.erros));
qa._vento = wa; qa._ventoKey = va; qa._ventoAv = za; xa(); za.forEach(function (Aa) { if (sa.indexOf(Aa) < 0) sa.push(Aa); }); return wa;
}
function y(qa, ra, sa) { var ta = {}; ta[l.x0] = ra < qa.x0; ta[l.x1] = ra > qa.x1; ta[l.y0] = sa < qa.y0; ta[l.y1] = sa > qa.y1; return ta; }
function z(qa, ra, sa, ta) {
var ua = Math.min(Math.max(ta - qa.y0, 0), qa.y1 - qa.y0), va = Math.min(Math.max(sa - qa.x0, 0), qa.x1 - qa.x0), wa = null;
ra.pressao.cobertura.forEach(function (za) {
if (ua >= za.x0 - 1e-6 && ua <= za.x1 + 1e-6 && va >= za.z0 - 1e-6 && va <= za.z1 + 1e-6) {
var Aa = za.p;
if (za.p0 != null && za.p1 != null && za.x1 > za.x0) Aa = za.p0 + (za.p1 - za.p0) * (ua - za.x0) / (za.x1 - za.x0);
if (wa === null || Aa < wa) wa = Aa;
}
});
if (wa === null) wa = 0;
var xa = y(qa, sa, ta), ya = ra.barlavento || [ra.direcao];
return d.pressaoBeiral(wa, ra.q, ya.some(function (za) { return xa[za]; }));
}
function A(qa, ra, sa) {
var ta = qa.pressao.paredes[ra] || [], ua;
for (ua = 0; ua < ta.length; ua++) if (sa >= ta[ua].s0 - 1e-6 && sa <= ta[ua].s1 + 1e-6) return ta[ua].p;
return 0;
}
function B(qa, ra, sa) {
var ta = qa.params, ua = ta.cobertura, va = ra.PX, wa = ra.PY, xa = ra.TETO, ya = ra.PAREDE, za = sa.T.h, Aa = ra.yT, Ba = f.classe2022(qa.classe), Ca = s(Ba);
var Da = ta.origem.x, Ea = ta.origem.y, Fa = Ca.E, Ga = Ca.G, Ha = qa.pesoMLC;
var Ia = [], Ja = [], Ka = [], La = {};
function Ma(cb, db, eb, fb) { if (!La[cb]) { La[cb] = { id: cb, x: db - Da, y: fb, z: eb - Ea }; Ia.push(La[cb]); } return cb; }
var Na = ra.L, Oa = ra.sT, Pa = ra.nT, Qa = ra.XT, Ra = ra.tAxis, Sa = ra.vBot, Ta = ra.hVy, Ua = ra.vAxis;
var Va = u(sa.T.b, za), Wa = ta.fita.b * ta.fita.e * ta.fita.aproveitamento, Xa, Ya;
Aa.forEach(function (cb, db) {
Qa.forEach(function (hb) { Ma("T" + db + "_" + hb[0], hb[1], cb, Ra(cb)); });
for (Ya = 0; Ya < Qa.length - 1; Ya++) {
var eb = Qa[Ya][1], fb = Qa[Ya + 1][1], gb = fb <= va[0] + 1e-6 || eb >= va[1] - 1e-6;
Ja.push({ id: "T" + db + "s" + Ya, i: "T" + db + "_" + Qa[Ya][0], j: "T" + db + "_" + Qa[Ya + 1][0], secao: Va, E: Fa, G: Ga, vy: [0, 1, 0], nElem: 2,
pesoEsp: Ha, grupo: "T", linha: db, b: sa.T.b, h: za, bal: gb, vao: gb ? (fb <= va[0] + 1e-6 ? va[0] - xa.x0 : xa.x1 - va[1]) : Na, xa: eb, xb: fb });
}
});
var Za = [["v0", "t1"], ["t1", "t2"], ["t2", "v1"]];
for (Xa = 0; Xa < Aa.length - 1; Xa++) {
(function (cb) {
Za.forEach(function (db, eb) {
[["T" + cb + "_" + db[0], "T" + (cb + 1) + "_" + db[1]], ["T" + (cb + 1) + "_" + db[0], "T" + cb + "_" + db[1]]].forEach(function (fb, gb) {
Ja.push({ id: "X" + cb + "_" + eb + "_" + gb, i: fb[0], j: fb[1], secao: { A: Wa, Iz: 1e-12, Iy: 1e-12, J: 1e-12 }, E: 2e8, G: 8e7, vy: [0, 1, 0],
nElem: 1, tracao: true, pesoEsp: 0, libera: { i: { ry: true, rz: true }, j: { ry: true, rz: true } }, grupo: "X" });
});
});
["t1", "t2"].forEach(function (db) {
Ja.push({ id: "BL" + cb + "_" + db, i: "T" + cb + "_" + db, j: "T" + (cb + 1) + "_" + db, secao: u(ta.bloqueador.b, za - 0.08), E: Fa, G: Ga,
vy: [0, 1, 0], nElem: 1, pesoEsp: Ha, libera: { i: { ry: true, rz: true }, j: { ry: true, rz: true } }, grupo: "BL", b: ta.bloqueador.b, h: za - 0.08, L: Oa });
});
})(Xa);
}
var _a = ra.vaoK, $a = ta.escora.modelo;
va.forEach(function (cb, db) {
var eb = Aa.concat(wa).sort(function (hb, ib) { return hb - ib; }).filter(function (hb, ib, jb) { return ib === 0 || hb - jb[ib - 1] > 1e-6; });
eb.forEach(function (hb, ib) { Ma("V" + db + "_" + ib, cb, hb, Ua(hb)); });
for (var fb = 0; fb < eb.length - 1; fb++) {
Ja.push({ id: "V" + db + "s" + fb, i: "V" + db + "_" + fb, j: "V" + db + "_" + (fb + 1), secao: u(sa.V.b, (Ta(eb[fb]) + Ta(eb[fb + 1])) / 2), E: Fa, G: Ga,
vy: [0, 1, 0], nElem: 2, pesoEsp: Ha, grupo: "V", linha: db, b: sa.V.b, h: (Ta(eb[fb]) + Ta(eb[fb + 1])) / 2, hA: Ta(eb[fb]), hB: Ta(eb[fb + 1]), ys: [eb[fb], eb[fb + 1]] });
}
var gb = "v" + db;
Aa.forEach(function (hb, ib) {
var jb = o(eb, function (kb) { return Math.abs(kb - hb) < 1e-6; });
Ja.push({ id: "L" + db + "_" + ib, i: "V" + db + "_" + jb, j: "T" + ib + "_" + gb, secao: { A: 0.05, Iz: 1e-3, Iy: 1e-3, J: 1e-3 },
E: 2e8, G: 8e7, vy: [1, 0, 0], nElem: 1, pesoEsp: 0, libera: { j: { rz: true } }, grupo: "elo" });
});
_a.forEach(function (hb) {
var ib = o(eb, function (kb) { return Math.abs(kb - Aa[hb]) < 1e-6; }), jb = "VB" + db + "_" + hb;
Ma(jb, cb, Aa[hb], Sa(Aa[hb]) + 0.03);
Ja.push({ id: "LB" + db + "_" + hb, i: "V" + db + "_" + ib, j: jb, secao: { A: 0.05, Iz: 1e-3, Iy: 1e-3, J: 1e-3 }, E: 2e8, G: 8e7, vy: [1, 0, 0], nElem: 1, pesoEsp: 0, grupo: "elo2" });
["a", "b"].forEach(function (kb) {
if (!La["T" + hb + "_e" + db + kb]) return;
Ja.push({ id: "ES" + db + "_" + hb + kb, i: "T" + hb + "_e" + db + kb, j: jb, secao: u($a.b, $a.h), E: Fa, G: Ga, vy: [0, 1, 0], nElem: 1,
pesoEsp: Ha, libera: { i: { ry: true, rz: true }, j: { ry: true, rz: true } }, grupo: "ES", b: $a.b, h: $a.h,
L: Math.sqrt(Math.pow(La["T" + hb + "_e" + db + kb].x - La[jb].x, 2) + Math.pow(La["T" + hb + "_e" + db + kb].y - La[jb].y, 2) + Math.pow(La["T" + hb + "_e" + db + kb].z - La[jb].z, 2)) });
});
});
wa.forEach(function (hb, ib) {
var jb = o(eb, function (pb) { return Math.abs(pb - hb) < 1e-6; }), kb = "B" + db + ib, lb = "PT" + db + ib;
Ma(kb, cb, hb, ta.baseZ); Ma(lb, cb, hb, ra.topoPilar);
var mb = sa.P, nb = mb.forma === "circular" ? v(mb.d) : mb.forma === "duplo" ? (function () { var pb = u(mb.h, mb.b); return { A: 2 * pb.A, Iz: 2 * pb.Iz, Iy: 2 * pb.Iy, J: 2 * pb.J }; })() : u(mb.b, mb.h);
Ja.push({ id: "P" + db + ib, i: kb, j: lb, secao: nb, E: Fa, G: Ga, vy: [1, 0, 0], nElem: 5, pesoEsp: Ha, grupo: "P" });
Ja.push({ id: "PQ" + db + ib, i: lb, j: "V" + db + "_" + jb, secao: nb, E: Fa, G: Ga, vy: [1, 0, 0], nElem: 1, pesoEsp: Ha,
libera: { j: { rx: true, ry: true, rz: true } }, grupo: "Ptopo" });
var ob = qa._krEf != null ? qa._krEf : 1e9;
Ka.push({ no: kb, ux: true, uy: true, uz: true, ry: true, rx: ob, rz: ob });
});
});
va.forEach(function (cb, db) {
wa.forEach(function (eb, fb) {
var gb = Aa.concat(wa).sort(function (ib, jb) { return ib - jb; }).filter(function (ib, jb, kb) { return jb === 0 || ib - kb[jb - 1] > 1e-6; });
var hb = o(gb, function (ib) { return Math.abs(ib - eb) < 1e-6; });
Ja.push({ id: "GF" + db + "_" + hb, i: "PT" + db + wa.indexOf(eb), j: "V" + db + "_" + hb, secao: { A: 1e-6, Iz: 1e-9, Iy: 1e-9, J: 5e-4 }, E: 2e8, G: 8e7,
vy: [1, 0, 0], nElem: 1, pesoEsp: 0, libera: { i: { ry: true, rz: true }, j: { ry: true, rz: true } }, grupo: "garfo" });
});
});
var ab = (va[0] + va[1]) / 2, bb = sa.VG;
wa.forEach(function (cb, db) {
var eb = ra.topoPilar + bb.b / 2;
Ma("VGM" + db, ab, cb, eb);
[["a", "PT0" + db, "VGM" + db, { i: { ry: true, rz: true } }], ["b", "VGM" + db, "PT1" + db, { j: { rx: true, ry: true, rz: true } }]].forEach(function (ib) {
Ja.push({ id: "VG" + db + ib[0], i: ib[1], j: ib[2], secao: u(bb.b, bb.h), E: Fa, G: Ga, vy: [0, 0, 1], nElem: 3, pesoEsp: Ha, libera: ib[3], grupo: "VG", b: bb.b, h: bb.h, ip: db });
});
var fb = ra.travessa[db];
if (!fb.ok) return;
var gb = fb.k1, hb = fb.k2;
Ma("TR" + db, ab, cb, Ra(cb));
[["a", "T" + gb + "_m", "TR" + db, { i: { ry: true, rz: true } }], ["b", "TR" + db, "T" + hb + "_m", { j: { ry: true, rz: true } }]].forEach(function (ib) {
Ja.push({ id: "TR" + db + ib[0], i: ib[1], j: ib[2], secao: u(ta.travessa.b, ta.travessa.h), E: Fa, G: Ga, vy: [0, 1, 0], nElem: 2, pesoEsp: Ha, libera: ib[3], grupo: "TR", b: ta.travessa.b, h: ta.travessa.h, L: Aa[hb] - Aa[gb] });
});
if (qa.penduralPresente) {
Ja.push({ id: "PD" + db, i: "TR" + db, j: "VGM" + db, secao: u(ta.pendural.b, ta.pendural.h), E: Fa, G: Ga, vy: [1, 0, 0], nElem: 1, pesoEsp: Ha,
libera: { i: { ry: true, rz: true }, j: { ry: true, rz: true } }, grupo: "PD", b: ta.pendural.b, h: ta.pendural.h });
}
});
return { nos: Ia, barras: Ja, apoios: Ka, g: ra, vaoK: _a, nT: Pa, sT: Oa, yT: Aa };
}
function C(qa, ra, sa, ta, ua, va) {
var wa = ra.PX, xa = ra.PY, ya = wa[1] - wa[0], za = xa[1] - xa[0], Aa = 0, Ba = 0, Ca = {}, Da = ya * ya + za * za, Ea = ua.direcao;
qa.barras.forEach(function (Ka) { Ca[Ka.id] = Ka; });
ta.forEach(function (Ka) {
var La = Ka.tipo === "barra" ? Ca[Ka.barra] : null; if (!La) return;
if (La.grupo === "V" && Ka.q && Ka.q[0]) Aa += Ka.q[0] * (La.ys[1] - La.ys[0]);
if (La.grupo === "VG" && Ka.q && Ka.q[2]) Ba += Ka.q[2] * ((Ka.b == null ? 1 : Ka.b) - (Ka.a == null ? 0 : Ka.a)) * (ya / 2);
});
var Fa = (Ea === 0 || Ea === 180), Ga = Math.abs(Fa ? Aa : Ba), Ha = va * (Fa ? (ra.PAREDE.y1 - ra.PAREDE.y0) : (ra.PAREDE.x1 - ra.PAREDE.x0));
if (!(Ga > 1e-6)) return null;
var Ia = Ga * Ha, Ja = [];
wa.forEach(function (Ka, La) { xa.forEach(function (Ma, Na) { var Oa = (La ? 1 : -1) * ya / 2, Pa = (Na ? 1 : -1) * za / 2; Ja.push({ no: "PT" + La + Na, F: [-Ia * Pa / Da, 0, Ia * Oa / Da, 0, 0, 0] }); }); });
return { Fa: Ga, e: Ha, T: Ia, forcas: Ja };
}
function D(qa, ra, sa, ta, ua) {
var va = ra.g, wa = qa.params, xa = va.PAREDE, ya = va.PX, za = va.TETO, Aa = [], Ba = function (Na) { return (Na === 0 || Na === ra.nT) ? ra.sT / 2 : ra.sT; };
var Ca = ra.barras.filter(function (Na) { return Na.grupo === "T"; }), Da = [], Ea = [], Fa = wa.hParedeTopo;
Ca.forEach(function (Na) { var Oa = Ba(Na.linha); Da.push({ tipo: "barra", barra: Na.id, q: [0, -ua * Oa, 0], projetada: true }); Ea.push({ tipo: "barra", barra: Na.id, q: [0, -ta.q * Oa, 0], projetada: true }); });
Aa.push({ id: "G1", tipo: "G", categoria: "G-insitu", nome: "peso próprio MLC", cargas: [{ tipo: "pesoProprio" }] });
Aa.push({ id: "G2", tipo: "G", categoria: "G-insitu", nome: "telha + lambri + fixações", cargas: Da });
Aa.push({ id: "Q", tipo: "Q", categoria: "Q-cobertura", nome: "sobrecarga de cobertura", cargas: Ea });
var Ga = function (Na) {
var Oa = [];
Ca.forEach(function (Pa) {
var Qa = Ba(Pa.linha), Ra = ra.yT[Pa.linha], Sa = 3, Ta, Ua, Va, Wa, Xa, Ya;
for (Ta = 0; Ta < Sa; Ta++) {
Va = Ta / Sa; Wa = (Ta + 1) / Sa; Xa = Pa.xa + (Pa.xb - Pa.xa) * (Va + Wa) / 2; Ya = 0;
[-Qa / 2 + 0.01, 0, Qa / 2 - 0.01].forEach(function (Za) { Ya += z(xa, Na, Xa, Ra + Za); });
Oa.push({ tipo: "barra", barra: Pa.id, q: [0, -Ya / 3 * Qa, 0], a: Va, b: Wa });
}
});
return Oa;
};
var Ha = function (Na) {
var Oa = [];
[["esquerda", 0, +1], ["direita", 1, -1]].forEach(function (Pa) {
for (var Qa = 0; Qa < 6; Qa++) {
var Ra = A(Na, Pa[0], (Qa + 0.5) / 6 * (xa.x1 - xa.x0)), Sa = Qa < 3 ? "a" : "b", Ta = Qa % 3;
Oa.push({ tipo: "barra", barra: "VG" + Pa[1] + Sa, q: [0, 0, Pa[2] * Ra * Fa], a: Ta / 3, b: (Ta + 1) / 3 });
}
});
[["frente", 0, +1], ["fundo", 1, -1]].forEach(function (Pa) {
ra.barras.filter(function (Qa) { return Qa.grupo === "V" && Qa.linha === Pa[1] && Qa.ys[0] >= xa.y0 - 0.3 && Qa.ys[1] <= xa.y1 + 0.3; }).forEach(function (Qa) {
var Ra = A(Na, Pa[0], (Qa.ys[0] + Qa.ys[1]) / 2 - xa.y0);
Oa.push({ tipo: "barra", barra: Qa.id, q: [Pa[2] * Ra * Fa, 0, 0] });
});
});
return Oa;
};
var Ia = [], Ja = qa.diagnostico || {};
sa.casos.forEach(function (Na, Oa) {
var Pa = Ga(Na).concat(Ha(Na)), Qa = (/cpi0/.test(Na.id) || (!!Na.obliquo && !Ja.semObliquoExc));
Aa.push({ id: "W" + Oa, tipo: "W", direcao: Na.direcao, nome: Na.nome || Na.id, cargas: Pa, q: Na.q, cpi0: Qa });
if (/cpi0/.test(Na.id) && !Na.obliquo && !Ja.semTorcao) {
var Ra = C(ra, va, wa, Pa, Na, qa.vizinhanca ? 0.15 : 0.075);
if (Ra) [1, -1].forEach(function (Sa) {
Aa.push({ id: "W" + Oa + (Sa > 0 ? "e+" : "e-"), tipo: "W", direcao: Na.direcao, nome: (Na.nome || Na.id) + " + excentricidade " + (Sa > 0 ? "+" : "−") + "e", cargas: Pa.concat(Ra.forcas.map(function (Ta) { return { tipo: "no", no: Ta.no, F: [Sa * Ta.F[0], 0, Sa * Ta.F[2], 0, 0, 0] }; })), q: Na.q, cpi0: false, torcao: true });
if (Sa > 0) Ia.push({ caso: "W" + Oa, direcao: Na.direcao, Fa: Ra.Fa, e: Ra.e, T: Ra.T });
});
}
});
Aa.tors = Ia;
var Ka = function (Na, Oa) {
var Pa = Oa * Na.p, Qa = [];
Ca.forEach(function (Ra) { if (Ra.bal) return; var Sa = Ba(Ra.linha), Ta = ra.yT[Ra.linha]; if (Ta < xa.y0 || Ta > xa.y1) return; Qa.push({ tipo: "barra", barra: Ra.id, q: [0, Pa * Sa, 0] }); });
[0, 1].forEach(function (Ra) { ["a", "b"].forEach(function (Sa) { Qa.push({ tipo: "barra", barra: "VG" + Ra + Sa, q: [0, 0, (Ra === 0 ? -1 : 1) * Pa * Fa] }); }); });
ra.barras.filter(function (Ra) { return Ra.grupo === "V" && Ra.ys[0] >= xa.y0 - 0.3 && Ra.ys[1] <= xa.y1 + 0.3; }).forEach(function (Ra) { Qa.push({ tipo: "barra", barra: Ra.id, q: [(Ra.linha === 0 ? -1 : 1) * Pa * Fa, 0, 0] }); });
return Qa;
};
var La = d.casoAberturaDominante(sa.q);
Aa.push({ id: "DCPI", tipo: "E", nome: La.nome, cargas: Ka(La, 1) });
var Ma = Ja.semDominanteSuccao ? null : d.casoAberturaDominanteSuccao(sa, sa.q);
if (Ma) Aa.push({ id: "DCPIS", tipo: "E", nome: Ma.nome, cargas: Ka(Ma, -1), dcpi: Ma.cpi });
return Aa;
}
function E(qa) {
var ra = qa.fatores, sa = Object.keys(ra).some(function (ua) { return (ua[0] === "W" || ua === "DCPI") && ra[ua] > 0; }), ta = (ra.Q || 0) > 0;
return sa ? "curta" : ta ? "longa" : "permanente";
}
function F(qa) {
var ra = (qa || []).filter(function (sa) { return /nó inexistente|comprimento nulo|seção sem área/.test(sa); });
if (ra.length) throw new Error("modelo de cálculo inconsistente (barra/apoio ignorado pela análise): " + ra.slice(0, 4).join("; "));
}
function G(qa, ra) {
var sa = r(qa);
sa._krEf = qa._krBase != null ? qa._krBase : sa.krBase;
var ta = sa.params, ua = h.T1.geometria(ta, ra), va = B(sa, ua, ra), wa = t(sa), xa = sa.classe, ya = s(f.classe2022(sa.classe));
var za = e.sobrecargaCobertura(Math.abs(ta.cobertura.incl) * 100, { empocamentoVerificado: !!sa.empocamentoVerificado }), Aa = sa.cargas.telha + ta.cobertura.lambri * sa.cargas.lambriPeso + sa.cargas.outros;
if (!za.ok) throw new Error("sobrecarga de cobertura: " + za.motivo + " Com menos de 1 % o projeto precisa da verificação de empoçamento (Anexo D) e de carga própria — o motor recusa.");
var Ba = (za.avisos || []).slice();
if (ta.cobertura.incl < 0) Ba.push("Cobertura invertida (lado alto em y maior): sobrecarga calculada com |i| = " + (Math.abs(ta.cobertura.incl) * 100).toFixed(1).replace(".", ",") + " %.");
if (f.classe2022(sa.classe).conferir) Ba.push("M6: os valores da classe " + sa.classe + " (EN 14080 Tab. 5) ainda NÃO foram conferidos no PDF — só o GL24h foi.");
var Ca = x(sa, ua, Ba);
if (ua.travessa.some(function (Jc) { return !Jc.ok; })) Ba.push("N1: sem beiral suficiente em Y (frente/fundos) não há travessa nem pendural para " + ua.travessa.map(function (Jc, Kc) { return Jc.ok ? null : (Kc === 0 ? "a verga da frente" : "a verga dos fundos"); }).filter(Boolean).join(" e ") + ": a verga é verificada SEM o travamento do pendural (L0 do eixo fraco = vão inteiro) e a fonte não lista TR/PD dessa fachada.");
if (ua.DZ > 1e-9) Ba.push("N5: a cota da telha SOBE " + (ua.DZ * 100).toFixed(1).replace(".", ",") + " cm em relação à referência (zTelhaRef) para a V caber entre o vidro e a terça (altura mínima " + (ta.cobertura.hMinV * 100).toFixed(0) + " cm) — muda a arquitetura (platibanda, rufos, altura total); confirmar com o projeto de arquitetura.");
var Da = D(sa, va, Ca, za, Aa), Ea = ua.PX, Fa = ua.PY, Ga = ua.TETO, Ha = ta.origem.x, Ia = ta.origem.y;
if (Da.tors && Da.tors.length) Ba.push("M13: torção por excentricidade do vento (NBR 6123 6.6, e = " + (sa.vizinhanca ? "15" : "7,5") + " % da dimensão normal ao vento) montada como binário nos topos dos 4 pilares, ± (" + Da.tors.length + " direções; T máx. = " + Math.max.apply(null, Da.tors.map(function (Jc) { return Jc.T; })).toFixed(2).replace(".", ",") + " kN·m); diafragma rígido suposto; só a força que a estrutura recebe (faixa de fachada do topo) gera o momento.");
if (Da.some(function (Jc) { return Jc.id === "DCPIS"; })) Ba.push("M4: abertura dominante em face de SUCÇÃO montada como excepcional (cpi = Ce mais negativo das paredes, " + String(d.casoAberturaDominanteSuccao(Ca, Ca.q).cpi).replace(".", ",") + "), além da dominante a barlavento (+0,8); o vento oblíquo também entra no excepcional.");
var Ja = Da.filter(function (Jc) { return Jc.tipo !== "E"; });
var Ka = e.combinacoes(Ja.map(function (Jc) { return { id: Jc.id, tipo: Jc.tipo, categoria: Jc.categoria, direcao: Jc.direcao, nome: Jc.nome }; }), { nocional: true, segundaOrdem: true, nocionalDirecoes: [[1, 0, 0], [0, 0, 1]] });
var La = Ka.filter(function (Jc) { return Jc.tipo === "ELU"; });
Da.filter(function (Jc) { return Jc.tipo === "W" && Jc.cpi0; }).forEach(function (Jc) {
Da.filter(function (Kc) { return Kc.tipo === "E"; }).forEach(function (Kc) {
var Lc = { G1: 1, G2: 1 }; Lc[Jc.id] = 1; Lc[Kc.id] = 1;
La.push({ id: "EXC_" + Jc.id + "_" + Kc.id, nome: "excepcional: " + Jc.nome + " + " + Kc.nome, tipo: "ELU", fatores: Lc, segundaOrdem: true });
});
});
var Ma = { nos: va.nos, barras: va.barras, apoios: va.apoios, casos: Da.map(function (Jc) { return { id: Jc.id, cargas: Jc.cargas }; }) };
var Na = c.analisar(Ma, { combinacoes: La, estacoes: 5, comPCG: true });
if (!Na.ok) throw new Error("análise: " + (Na.motivo || JSON.stringify(Na.avisos)));
F(Na.avisos);
var Oa = function () { return { tercaV: { Tmax: 0, Cmax: 0, Hmax: 0 }, pilarTopo: { Tmax: 0, Cmax: 0, Hmax: 0 }, escora: { Nmax: 0 }, bloqueador: { Nmax: 0 }, verga: { Vmax: 0, Vy: 0, Vz: 0, Nmax: 0 }, pendural: 0 }; };
var Pa = wa("curta").kmod, Qa = 1;
var Ra = { grupos: {}, esbeltez: {}, reacoes: {}, reacoesEq: {}, combinacoes: La.length, lig: Oa(), ligEq: Oa(), fitaNmax: 0, fitaEq: 0, kmodRef: Pa, kmod1Ref: wa("curta").kmod1, kmod2Ref: wa("curta").kmod2, avisos: Ba };
function Sa(Jc, Kc, Lc, Mc) { if (Mc > (Jc[Lc] || 0)) Jc[Lc] = Mc; if (Mc * Qa > (Kc[Lc] || 0)) Kc[Lc] = Mc * Qa; }
function Ta(Jc, Kc) {
if (!Kc || !Kc.esbelto) return; var Lc = Kc.lambda, Mc = Array.isArray(Lc) ? Lc[0] : Lc, Nc = Array.isArray(Lc) ? Lc[1] : Lc, Oc = Math.max(Mc || 0, Nc || 0), Pc = Ra.esbeltez[Jc];
if (!Pc || Oc > Pc.lambdaMax) Ra.esbeltez[Jc] = { esbelto: true, eixo: (Nc || 0) >= (Mc || 0) ? "b" : "h", lambdaMax: Oc };
}
function Ua(Jc, Kc, Lc, Mc, Nc) { if (!Ra.grupos[Jc] || Kc > Ra.grupos[Jc].eta) Ra.grupos[Jc] = { eta: Kc, onde: Lc, comb: Mc, governa: Nc }; }
var Va = ua.topoPilar - ta.baseZ, Wa = va.sT, Xa = ta.cobertura.nEsc, Ya = Ea[1] - Ea[0], Za = Fa[1] - Fa[0], _a = ta.cobertura.incl;
var $a = ra.P, ab, bb, cb, db, eb, fb = null, gb = $a.forma === "duplo" ? 2 : 1;
if ($a.forma === "circular") { ab = bb = ya.E * v($a.d).Iz; }
else { ab = ya.E * gb * $a.b * Math.pow($a.h, 3) / 12; bb = ya.E * gb * $a.h * Math.pow($a.b, 3) / 12; }
if (sa.diagnostico && sa.diagnostico.kFlambagem24) { cb = db = 2.4; }
else if (ta.kFlambagem != null) { cb = db = ta.kFlambagem; Ba.push("M7: kFlambagem = " + String(ta.kFlambagem).replace(".", ",") + " IMPOSTO pelo usuário (não calculado pela mola da base)."); }
else {
var hb = sa._krEf != null ? sa._krEf : 1e9, ib = g.betaFlambagemMola({ C: hb, EI: ab, L: Va }), jb = g.betaFlambagemMola({ C: hb, EI: bb, L: Va });
cb = ib.beta; db = jb.beta; fb = { y: ib, z: jb };
if (Math.max(cb, db) > 3) Ba.push("M7: mola de base mole (C·L/EI = " + Math.min(ib.CL_EI, jb.CL_EI).toFixed(2).replace(".", ",") + " no eixo fraco): β = " + Math.max(cb, db).toFixed(2).replace(".", ",") + " — L0 do pilar = " + (Math.max(cb, db) * Va).toFixed(2).replace(".", ",") + " m; reforçar a base ou aumentar o pilar.");
if (sa._krEf == null) Ba.push("N6: rigidez da base NÃO informada nem calculada — análise com base RÍGIDA (engaste perfeito, β = 2,0), só para diagnóstico: use projetoComBase/projetarT1, que calcula Kθ pela ligação dimensionada (Kser·Σr², NBR 7190-1:2022, 7.1.12), ou informe `krBase`.");
else if (qa._krBase != null && sa.krBase == null) Ba.push("N6: rigidez da base = " + Math.round(qa._krBase) + " kN·m/rad CALCULADA pela ligação dimensionada (Kθ = Ku·Σr², Ku = ⅔·Kser, NBR 7190-1:2022, 7.1.12) EM SÉRIE com a deformação axial dos chumbadores (M2); a flexão da placa e a fundação entram como rígidas (a menos que a fundação seja informada em `KthetaFundacao`). β calculado por eixo (EI de cada plano); a rótula do topo não é creditada.");
else Ba.push("M7: krBase = " + sa.krBase + " kN·m/rad foi INFORMADO; conferir se a ligação de base dimensionada (pinos, Kser) realmente entrega essa rigidez — a rótula do topo não é creditada na flambagem (a favor da segurança). β calculado por eixo (EI de cada plano).");
}
eb = db;
La.forEach(function (Jc) {
var Kc = Na.combinacoes[Jc.id]; if (!Kc) return;
var Lc = E(Jc), Mc = wa(Lc); Qa = Pa / Mc.kmod;
va.barras.forEach(function (Nc) {
var Oc = Kc.barras[Nc.id] && Kc.barras[Nc.id].estacoes; if (!Oc) return;
if (Nc.grupo === "elo") { Oc.forEach(function (Sc) { var Tc = Ra.lig.tercaV, Uc = Ra.ligEq.tercaV; Sa(Tc, Uc, "Tmax", Sc.N); Sa(Tc, Uc, "Cmax", -Sc.N); Sa(Tc, Uc, "Hmax", n(Sc.Vy, Sc.Vz)); }); return; }
if (Nc.grupo === "Ptopo") { var Pc = Oc[Oc.length - 1], Qc = Ra.lig.pilarTopo, Rc = Ra.ligEq.pilarTopo; Sa(Qc, Rc, "Tmax", Pc.N); Sa(Qc, Rc, "Cmax", -Pc.N); Sa(Qc, Rc, "Hmax", n(Pc.Vy, Pc.Vz)); return; }
if (Nc.grupo === "X") { Oc.forEach(function (Sc) { Ra.fitaNmax = Math.max(Ra.fitaNmax || 0, Sc.N); Ra.fitaEq = Math.max(Ra.fitaEq, Sc.N * Qa); }); return; }
if (Nc.grupo === "elo2" || Nc.grupo === "garfo") return;
Oc.forEach(function (Sc) {
var Tc = null, Uc = { b: Nc.b, h: Nc.h, classe: xa, perfil: Mc };
if (Nc.grupo === "T") {
var Vc = { cima: 0.5, baixo: Nc.bal ? Nc.vao : Ya / 3 };
Tc = g.barra2022(g.deAnalise(Sc, { b: Nc.b, h: Nc.h, L0y: Nc.bal ? 2 * Nc.vao : Nc.vao, L0z: Ya / 3, L1: g.L1PorBorda(Sc.Mz, Vc), classe: xa, perfil: Mc }));
} else if (Nc.grupo === "V") {
var Wc = n(Nc.ys[1] - Nc.ys[0], 0.05);
Tc = g.vigaAlturaVariavel2022({ est: Sc, b: Nc.b, hA: Nc.hA, hB: Nc.hB, Lb: Wc, x: Sc.x, L0y: Za, L0z: Wa, trav: { cima: Wa, baixo: Xa * Wa }, tgAlfa: _a, bordaCortada: "cima", classe: xa, perfil: Mc });
} else if (Nc.grupo === "P") {
var Xc = ra.P;
if (Xc.forma === "circular") Tc = g.circular2022({ N: Sc.N, My: Sc.My, Mz: Sc.Mz, Vy: Sc.Vy, Vz: Sc.Vz, d: Xc.d, L0: Math.max(cb, db) * Va, classe: xa, perfil: Mc });
else if (Xc.forma === "duplo") Tc = g.pilarDuplo2022({ est: { N: Sc.N, My: Sc.My, Mz: Sc.Mz, Vy: Sc.Vy, Vz: Sc.Vz, T: 0 }, b: Xc.b, h: Xc.h, L0y: cb * Va, L0z: db * Va, L1: 0.01, trocarEixos: false, classe: xa, perfil: Mc });
else Tc = g.barra2022(g.deAnalise(Sc, { b: Xc.b, h: Xc.h, L0y: cb * Va, L0z: db * Va, L1: 0.01, classe: xa, perfil: Mc }));
} else if (Nc.grupo === "VG") {
Tc = g.barra2022(g.deAnalise(Sc, { b: Nc.b, h: Nc.h, L0y: Ya, L0z: (sa.penduralPresente && ua.travessa[Nc.ip].ok) ? Ya / 2 : Ya, L1: 0.5, classe: xa, perfil: Mc }));
Sa(Ra.lig.verga, Ra.ligEq.verga, "Vmax", n(Sc.Vy, Sc.Vz)); Sa(Ra.lig.verga, Ra.ligEq.verga, "Vy", Math.abs(Sc.Vy)); Sa(Ra.lig.verga, Ra.ligEq.verga, "Vz", Math.abs(Sc.Vz)); Sa(Ra.lig.verga, Ra.ligEq.verga, "Nmax", Math.abs(Sc.N));
} else if (Nc.grupo === "TR") {
Tc = g.barra2022(g.deAnalise(Sc, { b: Nc.b, h: Nc.h, L0y: Nc.L, L0z: Nc.L, L1: 0.5, classe: xa, perfil: Mc }));
} else if (Nc.grupo === "PD") {
Tc = g.barra2022(g.deAnalise(Sc, { b: Nc.b, h: Nc.h, L0y: 0.5, L0z: 0.5, L1: 0.01, classe: xa, perfil: Mc })); Ra.lig.pendural = Math.max(Ra.lig.pendural || 0, Math.abs(Sc.N)); Ra.ligEq.pendural = Math.max(Ra.ligEq.pendural, Math.abs(Sc.N) * Qa);
} else if (Nc.grupo === "ES" || Nc.grupo === "BL") {
var Yc = Nc.L;
Tc = g.barra2022(g.deAnalise(Sc, { b: Nc.b, h: Nc.h, L0y: Yc, L0z: Yc, L1: 0.01, classe: xa, perfil: Mc }));
var Zc = Nc.grupo === "ES" ? "escora" : "bloqueador"; Sa(Ra.lig[Zc], Ra.ligEq[Zc], "Nmax", Math.abs(Sc.N));
}
if (Tc) { Ua(Nc.grupo, Tc.eta, Nc.id + "@" + Sc.x.toFixed(2), Jc.id + " " + Lc, Tc.governa); Ta(Nc.grupo, Tc); }
});
});
va.apoios.forEach(function (Nc) {
var Oc = Kc.reacoes[Nc.no]; if (!Oc) return;
var Pc = Ra.reacoes[Nc.no] || (Ra.reacoes[Nc.no] = { Nmax: -1e9, Nmin: 1e9, Hmax: 0, Mmax: 0 });
Pc.Nmax = Math.max(Pc.Nmax, Oc[1]); Pc.Nmin = Math.min(Pc.Nmin, Oc[1]); Pc.Hmax = Math.max(Pc.Hmax, n(Oc[0], Oc[2])); Pc.Mmax = Math.max(Pc.Mmax, n(Oc[3], Oc[5]));
var Qc = Ra.reacoesEq[Nc.no] || (Ra.reacoesEq[Nc.no] = { Nmax: -1e9, Nmin: 1e9, Hmax: 0, Mmax: 0 });
Qc.Nmax = Math.max(Qc.Nmax, Oc[1]); Qc.Nmin = Math.min(Qc.Nmin, Oc[1] * (Oc[1] < 0 ? Qa : 1)); Qc.Hmax = Math.max(Qc.Hmax, n(Oc[0], Oc[2]) * Qa); Qc.Mmax = Math.max(Qc.Mmax, n(Oc[3], Oc[5]) * Qa);
});
});
var kb = wa("permanente").phi;
var lb = function (Jc) { return (Jc === 0 || Jc === va.nT) ? va.sT / 2 : va.sT; }, mb = {}, nb = [];
va.barras.forEach(function (Jc) {
if (Jc.grupo !== "T") return;
var Kc = ua.yT[Jc.linha], Lc = { tipo: "barra", barra: Jc.id, q: [0, -za.q * lb(Jc.linha), 0], projetada: true };
[Kc < Fa[0] - 1e-6 ? "Qy0" : (Kc > Fa[1] + 1e-6 ? "Qy1" : "QyM"), Jc.bal ? (Jc.xb <= Ea[0] + 1e-6 ? "Qx0" : "Qx1") : "QxM"].forEach(function (Mc) { (mb[Mc] = mb[Mc] || []).push(Lc); });
});
nb = Object.keys(mb);
var ob = { nos: Ma.nos, barras: Ma.barras, apoios: Ma.apoios, casos: Ma.casos.concat(nb.map(function (Jc) { return { id: Jc, cargas: mb[Jc] }; })) };
var pb = [{ id: "g", fatores: { G1: 1, G2: 1 } }, { id: "q", fatores: { Q: 1 } }].concat(nb.map(function (Jc) { var Kc = {}; Kc[Jc] = 1; return { id: Jc, fatores: Kc }; })).concat(Da.filter(function (Jc) { return Jc.tipo === "W"; }).map(function (Jc) { var Kc = {}; Kc[Jc.id] = 1; return { id: "w" + Jc.id, fatores: Kc }; }));
var qb = c.analisar(ob, { combinacoes: pb, estacoes: 5, comPCG: true });
F(qb.avisos);
var rb = function (Jc, Kc) { return qb.combinacoes[Jc].desloc[Kc] || [0, 0, 0]; };
var sb = e.PSI["Q-cobertura"].psi2, tb = e.PSI.W.psi1;
var ub = function (Jc, Kc) { return Math.abs(rb("g", Jc)[1] - rb("g", Kc)[1]) * (1 + kb) + Math.abs(rb("q", Jc)[1] - rb("q", Kc)[1]) * (1 + sb * kb); };
var vb = function (Jc, Kc, Lc) { return rb(Jc, Kc)[1] - rb(Jc, Lc)[1]; };
var wb = function (Jc, Kc, Lc, Mc) {
var Nc = vb("g", Jc, Kc) * (1 + kb) + (Mc || 0), Oc = Nc, Pc = Nc;
Lc.forEach(function (Qc) { if (!qb.combinacoes[Qc]) return; var Rc = vb(Qc, Jc, Kc) * (1 + sb * kb); if (Rc > 0) Oc += Rc; else Pc += Rc; });
return { cima: Oc, baixo: Pc, g: Nc };
};
var xb = function (Jc, Kc, Lc) { return Math.max(Jc.cima, -Jc.baixo, 0) / (Kc / Lc); };
var yb = {};
var zb = function (Jc, Kc, Lc, Mc) { var Nc = Kc / Lc; if (!yb[Jc] || Nc > yb[Jc].eta) yb[Jc] = Object.assign({ mm: Math.round(Kc * 100000) / 100, limite_mm: Math.round(Lc * 100000) / 100, eta: Nc }, Mc || {}); };
var Ab = 0, Bb = 0, Cb = 0, Db = 0, Eb = 0, Fb = 0, Gb = [], Hb = [], Ib = [], Jb, Kb = sa.limVao, Lb = sa.limBalanco, Mb = { cima: 0, baixo: 0 };
for (Jb = 0; Jb <= va.nT; Jb++) {
Ab = Math.max(Ab, ub("T" + Jb + "_m", "T" + Jb + "_v0") / (Ya / Kb)); zb("tercaVao", ub("T" + Jb + "_m", "T" + Jb + "_v0"), Ya / Kb);
[[ua.bal1, "T" + Jb + "_bal1", "T" + Jb + "_v1", Ga.x1 - Ea[1]], [ua.bal0, "T" + Jb + "_bal0", "T" + Jb + "_v0", Ea[0] - Ga.x0]].forEach(function (Jc) {
if (!Jc[0]) return;
var Kc = wb(Jc[1], Jc[2], ["Qx0", "QxM", "Qx1"]);
Bb = Math.max(Bb, xb(Kc, Jc[3], Lb)); zb("tercaBalanco", Math.max(Kc.cima, -Kc.baixo, 0), Jc[3] / Lb, { sentido: Kc.cima >= -Kc.baixo ? "sobe" : "desce", cima_mm: Math.round(Kc.cima * 100000) / 100, baixo_mm: Math.round(Kc.baixo * 100000) / 100 }); Mb.cima = Math.max(Mb.cima, Kc.cima); Mb.baixo = Math.min(Mb.baixo, Kc.baixo);
});
}
Ea.forEach(function (Jc, Kc) {
var Lc = va.nos.filter(function (Oc) { return Oc.id.indexOf("V" + Kc + "_") === 0; }), Mc = Lc.filter(function (Oc) { return Math.abs(Oc.z + Ia - Fa[0]) < 1e-6; })[0].id, Nc = Lc.filter(function (Oc) { return Math.abs(Oc.z + Ia - Fa[1]) < 1e-6; })[0].id;
Lc.forEach(function (Oc) { var Pc = Oc.z + Ia; if (Pc > Fa[0] && Pc < Fa[1]) { Cb = Math.max(Cb, ub(Oc.id, Mc) / (Za / Kb)); zb("vigaV", ub(Oc.id, Mc), Za / Kb); Hb.push({ id: Oc.id, a: Mc, b: Nc, t: (Pc - Fa[0]) / Za }); } });
[0, 1].forEach(function (Oc) {
var Pc = Lc.filter(function (Rc) { return Math.abs(Rc.z + Ia - Fa[Oc]) < 1e-6; })[0]; if (!Pc) return;
var Qc = null; Lc.forEach(function (Rc) { var Sc = Rc.z + Ia, Tc = Oc === 0 ? Fa[0] - Sc : Sc - Fa[1]; if (Tc > 0.05 && (!Qc || Tc > Qc.Lb)) Qc = { iv: Kc, ip: Oc, id: Rc.id, ref: Pc.id, Lb: Tc }; });
if (Qc) Gb.push(Qc);
});
});
var Nb = sa.contraflechaModo !== "acimaNorma" && sa.contraflechaModo !== "fluencia";
var Ob = sa.vContraflechaBalanco || 0, Pb = ua.hPonta, Qb = ua.hPontaMax;
var Rb = ["Qy0", "QyM", "Qy1"], Sb = function (Jc) { return vb("g", Jc.id, Jc.ref); };
var Tb = function (Jc, Kc) { var Lc = Sb(Kc), Mc = Lc < 0 ? Math.max(Jc.beta, Jc.tip[Kc.ip]) : Jc.beta; return Ob - Lc * Mc; };
var Ub = function (Jc) {
var Kc = [0, 0], Lc = null, Mc = 0, Nc = [null, null];
Gb.forEach(function (Oc) {
var Pc = wb(Oc.id, Oc.ref, Rb, Tb(Jc, Oc)), Qc = xb(Pc, Oc.Lb, Lb);
if (Qc > Kc[Oc.ip]) Kc[Oc.ip] = Qc;
if (!Nc[Oc.ip] || Oc.Lb > Nc[Oc.ip].Lb + 1e-9 || (Math.abs(Oc.Lb - Nc[Oc.ip].Lb) <= 1e-9 && Qc > Nc[Oc.ip].eta)) Nc[Oc.ip] = { ponta: Oc.ip === 1 ? "A" : "B", Lb: Oc.Lb, cima_mm: Math.round(Pc.cima * 100000) / 100, baixo_mm: Math.round(Pc.baixo * 100000) / 100, limite_mm: Math.round(Oc.Lb / Lb * 100000) / 100, eta: Qc };
if (!Lc || Qc > Mc + 1e-12) { Mc = Qc; Lc = { ip: Oc.ip, iv: Oc.iv, id: Oc.id, Lb: Oc.Lb, cima_mm: Pc.cima * 1000, baixo_mm: Pc.baixo * 1000, g_mm: Pc.g * 1000, lim_mm: Oc.Lb / Lb * 1000 }; }
});
if (Lc) { Lc.mecanismo = Lc.cima_mm >= -Lc.baixo_mm ? "sobe" : "desce"; Lc.desloc_mm = Lc.mecanismo === "sobe" ? Lc.cima_mm : Lc.baixo_mm; }
return { eta: Mc, etaIp: Kc, gov: Lc, tips: Nc };
};
var Vb = { beta: 0, tip: [0, 0] }, Wb = Ub(Vb), Xb = Wb.eta, Yb = Wb.etaIp;
var Zb = (Yb[1] > Yb[0] ? ua.vTop(Ga.y1) : ua.vTop(Ga.y0)) - ta.vidroTopo;
var _b = Pb >= Qb - 1e-9 || Pb >= Zb - 1e-9, $b = !!(Wb.gov && Wb.gov.mecanismo === "sobe"), ac = _b || $b;
var bc = { inicial_m: ta.cobertura.hPonta, atual_m: p(Pb), max_m: p(Qb), esgotada: _b, inutil: $b, cresceu: Pb > ta.cobertura.hPonta + 1e-9, pontas_m: [p(ua.hVy(Ga.y0)), p(ua.hVy(Ga.y1))] };
var cc = { auto: false, aplicada: false, modo: Nb ? "norma" : "acimaNorma", pontas: [null, null], max_mm: 0, especificada_mm: Ob * 1000, altura: bc, hPontaEsgotada: ac };
var dc = !!(ra.V && sa.limites && sa.limites.V && ra.V.b >= sa.limites.V.bMax - 1e-9);
Db = Xb; cc.etaSemContraflecha = Xb; bc.etaPorPonta = Yb;
var ec = function (Jc) { return Jc && Jc.gov ? { ponta: Jc.gov.ip === 1 ? "A" : "B", mecanismo: Jc.gov.mecanismo, desloc_mm: Math.round(Jc.gov.desloc_mm * 100) / 100, cima_mm: Math.round(Jc.gov.cima_mm * 100) / 100, baixo_mm: Math.round(Jc.gov.baixo_mm * 100) / 100, g_mm: Math.round(Jc.gov.g_mm * 100) / 100, limite_mm: Math.round(Jc.gov.lim_mm * 100) / 100, balanco_m: Jc.gov.Lb, nosVerificados: Gb.length, extremidades: Jc.tips } : null; };
cc.deslocamentoSem = ec(Wb); cc.deslocamentoLiquido = ec(Wb);
if (bc.cresceu) Ib.push("R21: a altura da V na ponta do balanço subiu de " + (ta.cobertura.hPonta * 100).toFixed(0) + " para " + (Pb * 100).toFixed(0) + " cm (limite atrás da testeira: " + (Qb * 100).toFixed(0) + " cm) para fechar a flecha do balanço; flecha do balanço η " + Xb.toFixed(3).replace(".", ",") + ".");
var fc = function (Jc, Kc, Lc) {
var Mc = Jc.gov, Nc = Mc ? Math.abs(Mc.desloc_mm).toFixed(1).replace(".", ",") : "?", Oc = Mc ? Mc.lim_mm.toFixed(1).replace(".", ",") : "?";
if (Mc && Mc.mecanismo === "sobe") return "R21: a ponta da V em balanço SOBE " + Nc + " mm (limite " + Oc + " mm = L/" + Lb + ", Tab. 21; η " + Kc + " > 1) pela rotação da V sobre o pilar sob o vão principal: aumente a rigidez da V no vão (altura da V entre o vidro e a telha, largura), use contraflecha no vão (item 8.2) ou ponha apoio intermediário no vão." + (Lc || "") + " Reduzir o beiral NÃO ajuda (tira o contrapeso do balanço).";
return "R21: a ponta da V em balanço DESCE " + Nc + " mm (limite " + Oc + " mm = L/" + Lb + ", Tab. 21; η " + Kc + " > 1): reduza o beiral, aumente a altura na ponta (hPontaMax) ou ponha escora no balanço." + (Lc || "");
};
if (sa.contraflechaAuto !== false && Xb > 1 && dc && !Ob && Gb.length && ac) {
var gc = Nb ? 2 / 3 : (1 + kb), hc = Nb ? 0.001 : 0.005, ic = function (Jc) { return Jc > 0 ? (Nb ? Math.floor(Jc * gc / hc + 1e-9) * hc : Math.ceil(Jc * gc / hc - 1e-9) * hc) : 0; };
var jc = 0, kc = [0, 0];
Hb.forEach(function (Jc) { var Kc = rb("g", Jc.a)[1] + (rb("g", Jc.b)[1] - rb("g", Jc.a)[1]) * Jc.t; jc = Math.max(jc, Kc - rb("g", Jc.id)[1]); });
Gb.forEach(function (Jc) { var Kc = Sb(Jc); if (Kc < 0) kc[Jc.ip] = Math.max(kc[Jc.ip], -Kc); });
var lc = ic(jc), mc = [ic(kc[0]), ic(kc[1])], nc = null, oc, pc, qc;
for (oc = 0; oc <= lc + 1e-12; oc += hc) for (pc = 0; pc <= mc[0] + 1e-12; pc += hc) for (qc = 0; qc <= mc[1] + 1e-12; qc += hc) {
var rc = { beta: jc > 0 ? oc / jc : 0, tip: [kc[0] > 0 ? pc / kc[0] : 0, kc[1] > 0 ? qc / kc[1] : 0] }, sc = Ub(rc), tc = oc + pc + qc, uc = sc.eta <= 1 + 1e-9;
var vc = !nc || (uc && !nc.viavel) || (uc === nc.viavel && (uc ? (tc < nc.soma - 1e-12 || (Math.abs(tc - nc.soma) < 1e-12 && sc.eta < nc.ev.eta)) : (sc.eta < nc.ev.eta - 1e-9 || (Math.abs(sc.eta - nc.ev.eta) <= 1e-9 && tc < nc.soma - 1e-12))));
if (vc) nc = { cc: rc, ev: sc, soma: tc, viavel: uc, c1: oc, c2: [pc, qc] };
}
var wc = Math.max(nc.c1, nc.c2[0], nc.c2[1]), xc = nc.ev.eta;
var yc = [0, 1].map(function (Jc) { var Kc = null; Gb.forEach(function (Lc) { if (Lc.ip === Jc && (Kc === null || Lc.Lb > Kc.Lb)) Kc = Lc; }); return Kc ? Tb(nc.cc, Kc) : 0; });
var zc = [0, 0]; Gb.forEach(function (Jc) { if (Jc.Lb > zc[Jc.ip]) zc[Jc.ip] = Jc.Lb; });
var Ac = function (Jc) { return Math.round(Jc * 1000); }, Bc = Math.max(jc, kc[0], kc[1]);
cc = { auto: true, aplicada: wc > 1e-9, modo: cc.modo, fator: gc, vao: { contraflecha_mm: Ac(nc.c1), gInst_mm: Math.round(jc * 10000) / 10, limiteNorma_mm: Math.round(jc * 2 / 3 * 10000) / 10 },
pontas: [0, 1].map(function (Jc) { return { ponta: Jc, contraflecha_mm: Ac(nc.c2[Jc]), efeito_mm: Math.round(yc[Jc] * 10000) / 10, balanco_m: zc[Jc], gInstDesce_mm: Math.round(kc[Jc] * 10000) / 10 }; }),
max_mm: Ac(wc), gInst_mm: Math.round(Bc * 10000) / 10, limiteNorma_mm: Math.round(Bc * 2 / 3 * 10000) / 10,
excedeNorma: nc.c1 > jc * 2 / 3 + 1e-9 || nc.c2[0] > kc[0] * 2 / 3 + 1e-9 || nc.c2[1] > kc[1] * 2 / 3 + 1e-9, especificada_mm: 0, etaSemContraflecha: Xb, etaLiquida: xc, altura: bc, hPontaEsgotada: ac,
deslocamentoSem: ec(Wb), deslocamentoLiquido: ec(nc.ev), limiteFlecha: "L/" + Lb, tabela21: "NBR 7190-1:2022, Tab. 21, p. 67 impr. (PDF 79): δnet,fin de L/125 a L/175 em balanço, em módulo (sobe ou desce)",
itemContraflecha: "NBR 7190-1:2022, item 8.2, p. 67 impr. (PDF 79): contraflecha ≤ 2/3 do deslocamento instantâneo das ações permanentes — só compensa DESCIDA" };
Db = xc;
if (xc > 1) cc.recusa = fc(nc.ev, xc.toFixed(2).replace(".", ","), wc > 0 ? " Já aplicada contraflecha de " + cc.max_mm + " mm (limite da norma: 2/3 de wG,inst = " + cc.limiteNorma_mm.toFixed(1).replace(".", ",") + " mm)." : "");
} else if (Xb > 1 && ac && dc && !Ob && sa.contraflechaAuto !== false) cc.recusa = fc(Wb, Xb.toFixed(2).replace(".", ","));
if (cc.aplicada) Ib.push("R21: contraflecha de fábrica na V (" + (cc.modo === "norma" ? "≤ 2/3 de wG,inst, NBR 7190-1:2022 item 8.2, arredondada para baixo ao mm" : "wG·(1+φ), φ = " + kb + ", arredondada a 5 mm") + "): " + (cc.vao.contraflecha_mm ? cc.vao.contraflecha_mm + " mm no meio do vão (limite 2/3·wG,inst = " + cc.vao.limiteNorma_mm.toFixed(1).replace(".", ",") + " mm)" : "") + (cc.pontas.some(function (Jc) { return Jc.contraflecha_mm > 0; }) ? (cc.vao.contraflecha_mm ? "; " : "") + "na ponta que DESCE: A " + cc.pontas[1].contraflecha_mm + " mm, B " + cc.pontas[0].contraflecha_mm + " mm" : "") + "; a contraflecha só compensa DESCIDA. Ponta " + (cc.deslocamentoLiquido.mecanismo === "sobe" ? "SOBE" : "DESCE") + " " + Math.abs(cc.deslocamentoLiquido.desloc_mm).toFixed(1).replace(".", ",") + " mm (limite " + cc.deslocamentoLiquido.limite_mm.toFixed(1).replace(".", ",") + " mm); flecha líquida do balanço η " + Db.toFixed(3).replace(".", ",") + " (sem contraflecha " + Xb.toFixed(3).replace(".", ",") + ", altura na ponta " + (Pb * 100).toFixed(0) + " cm)." + (cc.excedeNorma ? " ATENÇÃO (VERMELHO): contraflecha ACIMA DO LIMITE DA NORMA (item 8.2) — escolhida explicitamente (contraflechaModo = acimaNorma); o RT precisa assumir o desvio." : ""));
var Cc = ua.topoPilar - ta.baseZ;
Da.filter(function (Jc) { return Jc.tipo === "W"; }).forEach(function (Jc) {
Ea.forEach(function (Kc, Lc) { Fa.forEach(function (Mc, Nc) { var Oc = rb("w" + Jc.id, "PT" + Lc + Nc); Eb = Math.max(Eb, tb * n(Oc[0], Oc[2]) / (Cc / 300)); zb("topoPilarVentoFreq_H300", tb * n(Oc[0], Oc[2]), Cc / 300); }); });
[0, 1].forEach(function (Kc) {
var Lc = rb("w" + Jc.id, "VGM" + Kc), Mc = rb("w" + Jc.id, "PT0" + Kc), Nc = rb("w" + Jc.id, "PT1" + Kc);
Fb = Math.max(Fb, tb * Math.abs(Lc[2] - (Mc[2] + Nc[2]) / 2) / (Ya / 300)); zb("vergaVentoFreq_L300", tb * Math.abs(Lc[2] - (Mc[2] + Nc[2]) / 2), Ya / 300);
});
});
var Dc = 0; [0, 1].forEach(function (Jc) { Dc = Math.max(Dc, ub("VGM" + Jc, "PT0" + Jc)); }); zb("vergaVertical_20mm", Dc, 0.020);
var Ec = cc.deslocamentoLiquido; if (Ec) yb.vigaVBalanco = { mm: Math.abs(Ec.desloc_mm), limite_mm: Ec.limite_mm, eta: Db, sentido: Ec.mecanismo, balanco_m: Ec.balanco_m, extremidades: Ec.extremidades };
var Fc = e.PSI["Q-cobertura"].psi1, Gc = Da.filter(function (Jc) { return Jc.tipo === "W"; }).map(function (Jc) { return "w" + Jc.id; });
var Hc = function (Jc, Kc) { var Lc = Kc.reduce(function (Mc, Nc) { return Math.max(Mc, Nc); }, 0); return Math.max(Jc + tb * Lc, Lc + Fc * Jc); };
var Ic = { V: { delta_mm: 0, limite_mm: 0, eta: 0, onde: "" }, VG: { delta_mm: 0, limite_mm: 0, eta: 0, onde: "" },
regra: "NBR 7190-1:2022, item 8.2, p. 67 impr. (PDF 79): materiais frágeis (vidro) — deslocamento instantâneo só das ações variáveis ≤ L/500 (vão) e ≤ 15 mm; combinação rara: a variável principal característica + ψ1 das demais (Q-cobertura ψ1 = " + Fc + "; vento ψ1 = " + tb + "); cada plano (vertical e horizontal) isolado, vale o maior" };
Hb.forEach(function (Jc) {
var Kc = function (Pc) { return rb(Pc, Jc.a)[1] + (rb(Pc, Jc.b)[1] - rb(Pc, Jc.a)[1]) * Jc.t; }, Lc = Math.abs(rb("q", Jc.id)[1] - Kc("q")), Mc = Gc.map(function (Pc) { return Math.abs(rb(Pc, Jc.id)[1] - Kc(Pc)); }), Nc = Hc(Lc, Mc), Oc = Math.min(Za / 500, 0.015);
if (Nc / Oc > Ic.V.eta) Ic.V = { delta_mm: Nc * 1000, limite_mm: Oc * 1000, eta: Nc / Oc, onde: Jc.id, parcelas: { q_mm: Lc * 1000, w_mm: Mc.reduce(function (Pc, Qc) { return Math.max(Pc, Qc); }, 0) * 1000, psi1Q: Fc, psi1W: tb } }; zb("vigaV_fragil_L500_15mm", Nc, Oc);
});
[0, 1].forEach(function (Jc) {
var Kc = function (Oc) { return function (Pc) { var Qc = rb(Pc, "VGM" + Jc), Rc = rb(Pc, "PT0" + Jc), Sc = rb(Pc, "PT1" + Jc); return Math.abs(Qc[Oc] - (Rc[Oc] + Sc[Oc]) / 2); }; }, Lc = Math.max(Hc(Kc(1)("q"), Gc.map(Kc(1))), Hc(Kc(2)("q"), Gc.map(Kc(2)))), Mc = Math.min(Ya / 500, 0.015);
if (Lc / Mc > Ic.VG.eta) {
var Nc = function (Oc) { var Pc = Kc(Oc)("q"), Qc = Gc.map(Kc(Oc)).reduce(function (Rc, Sc) { return Math.max(Rc, Sc); }, 0); return { q_mm: Pc * 1000, w_mm: Qc * 1000, delta_mm: Hc(Pc, Gc.map(Kc(Oc))) * 1000 }; };
Ic.VG = { delta_mm: Lc * 1000, limite_mm: Mc * 1000, eta: Lc / Mc, onde: "VGM" + Jc, planos: { vertical: Nc(1), horizontal: Nc(2) }, psi1Q: Fc, psi1W: tb };
Ic.VG.vetorial_ref_mm = Math.sqrt(Math.pow(Ic.VG.planos.vertical.delta_mm, 2) + Math.pow(Ic.VG.planos.horizontal.delta_mm, 2));
} zb("vergaFragil_L500_15mm", Lc, Mc);
});
Ra.flechasMm = yb; Ra.fragil = Ic; Ra.deslocBalanco = { terca: { cima_mm: Math.round(Mb.cima * 10000) / 10, baixo_mm: Math.round(Mb.baixo * 10000) / 10 }, vigaV: cc.deslocamentoLiquido || null };
Ra.flechas = { tercaVao: Ab, tercaBalanco: Bb, vigaV: Cb, vigaVBalanco: Db, topoPilarVentoFreq_H300: Eb, vergaVentoFreq_L300: Fb, vergaVertical_20mm: Dc / 0.020, vigaV_fragil_L500_15mm: Ic.V.eta, vergaFragil_L500_15mm: Ic.VG.eta };
Ra.DZ = ua.DZ; Ra.nTercas = va.nT + 1; Ra.espacTercas = Wa; Ra.vento = { v0: Ca.v0, q: Ca.q, vk: Ca.vk, s1: sa.vento.s1.valor, avisos: Ca.avisos };
Ra.QCOB = za; Ra.G2 = Aa; Ra.secoes = JSON.parse(JSON.stringify(ra)); Ra.modelo = va; Ra.avisosAnalise = Na.avisos; Ra.casosVento = Ca.casos.map(function (Jc) { return Jc.id; });
Ra.kFlambagem = eb; Ra.kFlambagemEixos = { y: cb, z: db }; Ra.flambagemPilar = fb; Ra.torcao = Da.tors; Ra.dominante = { DCPI: d.casoAberturaDominante(Ca.q), DCPIS: Da.some(function (Jc) { return Jc.id === "DCPIS"; }) ? d.casoAberturaDominanteSuccao(Ca, Ca.q) : null };
Ra.excepcionais = La.filter(function (Jc) { return /^EXC_/.test(Jc.id); }).map(function (Jc) { return Jc.id; }); Ra.ventoGeometria = Ca.geometria;
Ra.contraflechaV = cc; Ib.forEach(function (Jc) { Ra.avisos.push(Jc); }); if (cc.recusa) Ra.avisos.push(cc.recusa); Ra.phi = kb; Ra.geometria = { yT: va.yT, sT: va.sT, vaoK: va.vaoK };
return Ra;
}
function H(qa, ra, sa, ta) {
var ua = qa.limites, va = qa.passo.altura, wa = qa.passo.largura;
if (sa === "T") {
var xa = ra.T, ya = ta && ta.esbeltez && ta.esbeltez.T;
if (ya && ya.eixo === "b" && xa.b < ua.T.bMax - 1e-9) xa.b = p(xa.b + wa);
else if (xa.h + va <= ua.T.hMax + 1e-9) xa.h = p(xa.h + va);
else if (xa.b < ua.T.bMax - 1e-9) xa.b = p(xa.b + wa);
else return false;
return true;
}
if (sa === "V") {
if (ra.V.b < ua.V.bMax - 1e-9) { ra.V.b = p(ra.V.b + wa); return true; }
var za = ta && ta.contraflechaV, Aa = za && za.altura;
if (ta && ta.flechas && ta.flechas.vigaVBalanco > 1 && Aa && !za.hPontaEsgotada) { ra.hPonta = p(Math.min(Aa.atual_m + va, Aa.max_m)); return true; }
return false;
}
if (sa === "VG") { var Ba = ta && ta.esbeltez && ta.esbeltez.VG; if (Ba && Ba.eixo === "b" && ra.VG.b < ua.VG.bMax - 1e-9) ra.VG.b = p(ra.VG.b + wa); else if (ra.VG.h < ua.VG.hMax - 1e-9) ra.VG.h = p(ra.VG.h + va); else ra.VG.b = p(ra.VG.b + wa); return true; }
if (sa === "ES" || sa === "BL" || sa === "TR" || sa === "PD") return false;
var Ca = ra.P;
if (Ca.forma === "quadrado") { Ca.b = p(Ca.b + wa); Ca.h = Ca.b; }
else if (Ca.forma === "circular") Ca.d = p(Ca.d + wa);
else { var Da = !!(ta && ta.esbeltez && ta.esbeltez.P && ta.esbeltez.P.eixo === "b");
if (Ca.b < 0.14 || Da) Ca.b = p(Ca.b + wa); else Ca.h = p(Ca.h + va); }
return true;
}
function I(qa) {
var ra = qa.flechas, sa = qa.grupos, ta = { eta: 0 };
return { T: Math.max(sa.T.eta, ra.tercaVao, ra.tercaBalanco), V: Math.max(sa.V.eta, ra.vigaV, ra.vigaVBalanco || 0, ra.vigaV_fragil_L500_15mm || 0), P: Math.max(sa.P.eta, ra.topoPilarVentoFreq_H300), TR: sa.TR ? sa.TR.eta : 0, PD: sa.PD ? sa.PD.eta : 0,
VG: Math.max(sa.VG.eta, ra.vergaVentoFreq_L300, ra.vergaVertical_20mm, ra.vergaFragil_L500_15mm || 0), ES: (sa.ES || ta).eta, BL: sa.BL.eta };
}
function J(qa, ra, sa) {
sa = sa || {};
var ta = r(qa), ua = JSON.parse(JSON.stringify(ra)), va = [], wa, xa, ya, za, Aa;
for (wa = 0; wa < (sa.maxIter || 40); wa++) {
xa = G(qa, ua); ya = I(xa);
va.push({ it: wa, sec: JSON.parse(JSON.stringify(ua)), pior: ya });
if (sa.aoIterar) sa.aoIterar(wa, ua, ya);
za = Object.keys(ya).filter(function (Ba) { return ya[Ba] > 1; });
if (!za.length) return { secoes: ua, resultado: xa, historico: va, semSolucao: false, pior: ya };
Aa = false;
za.sort(function (Ba, Ca) { return ya[Ca] - ya[Ba]; }).forEach(function (Ba) { if (H(ta, ua, Ba, xa)) Aa = true; });
if (!Aa) return { secoes: ua, resultado: xa, historico: va, semSolucao: true, pior: ya };
}
return { secoes: ua, resultado: xa, historico: va, semSolucao: true, pior: ya, motivo: "limite de iterações" };
}
function K(qa, ra, sa, ta) {
var ua = r(qa), va = f.classe2022(ua.classe), wa = ua.params, xa = h.T1.geometria(wa, ra), ya = xa.PY.map(function (Fa) { return xa.hVy(Fa); });
var za = m({ kmod: sa.kmodRef, kmod1: sa.kmod1Ref, kmod2: sa.kmod2Ref, rhok: va.rhok, k90Tipo: va.grupo === "dicotiledonea" ? "folhosa" : "conifera" }, (ta && ta.cfg) || {});
if (ta && ta.cfg && ta.cfg.kmod != null && ta.cfg.kmod1 == null) { delete za.kmod1; delete za.kmod2; }
var Aa = ra.P, Ba = xa.topoPilar - wa.baseZ, Ca = null, Da = f.classe2022(ua.classe).Ec0m * 1e3;
if (Aa.forma === "quadrado") Ca = Da * Aa.b * Math.pow(Aa.h, 3) / 12; else if (Aa.forma === "circular") Ca = Da * Math.PI * Math.pow(Aa.d, 4) / 64;
else if (Aa.forma === "duplo") Ca = Da * 2 * Aa.b * Math.pow(Aa.h, 3) / 12;
var Ea = Ca ? (Math.PI / 3) * Math.tan(Math.PI / 3) * Ca / Ba : null;
return i.pacoteT1(m({ secoes: ra, KthetaMin: Ea, reacoes: sa.reacoesEq || sa.reacoes, lig: sa.ligEq || sa.lig, reacoesReais: sa.reacoes, ligReal: sa.lig, fitaNmax: sa.fitaNmax, fitaNeq: sa.fitaEq, cfg: za, fc90k: va.fc90k, hV: Math.max.apply(null, ya), hVmin: Math.min.apply(null, ya),
hT: ra.T.h, dims: { escora: wa.escora, travessa: wa.travessa, pendural: wa.pendural } }, ta || {}, { cfg: za }));
}
function L(qa, ra, sa) {
sa = sa || {};
var ta = sa.tolBase != null ? sa.tolBase : 0.05, ua = sa.maxIterBase || 6, va = [], wa, xa, ya = ra, za, Aa, Ba = false, Ca = qa.krBase == null;
qa._krBase = null;
if (!Ca) { wa = J(qa, ra, sa); xa = K(qa, wa.secoes, wa.resultado, sa.ligacoes); return { d: wa, LG: xa, rigidezBase: { auto: false, krBase: qa.krBase, Ktheta: xa.rigidezBase ? xa.rigidezBase.Ktheta : null, convergiu: true, iteracoes: [] } }; }
for (za = 0; za < ua; za++) {
wa = J(qa, ya, sa); xa = K(qa, wa.secoes, wa.resultado, sa.ligacoes);
Aa = xa.rigidezBase && xa.rigidezBase.Ktheta;
va.push({ volta: za + 1, krUsada: qa._krBase, Ktheta: Aa, P: JSON.parse(JSON.stringify(wa.secoes.P)), nPinosBase: xa.base && xa.base.n });
if (!Aa) break;
if (qa._krBase != null && Math.abs(Aa / qa._krBase - 1) <= ta) { Ba = true; break; }
qa._krBase = Aa; ya = wa.secoes;
}
if (!Ba && Aa && va.length >= 2) {
qa._krBase = Math.min(Aa, va[va.length - 1].krUsada || Aa, va[va.length - 2].Ktheta || Aa); ya = wa.secoes;
wa = J(qa, ya, sa); xa = K(qa, wa.secoes, wa.resultado, sa.ligacoes);
va.push({ volta: va.length + 1, krUsada: qa._krBase, Ktheta: xa.rigidezBase && xa.rigidezBase.Ktheta, final: "menor das duas últimas" });
}
var Da = { auto: true, krBase: qa._krBase, Ktheta: xa.rigidezBase ? xa.rigidezBase.Ktheta : null, convergiu: Ba, iteracoes: va };
if (!Ba && Aa && Da.Ktheta != null && Da.Ktheta < qa._krBase * 0.995) { Da.mais_rigida_que_a_ligacao = true; wa.resultado.avisos.push("N6/B5: a análise final usou krBase = " + Math.round(qa._krBase) + " kN·m/rad, MAIS RÍGIDA que a ligação final entrega (Kθ = " + Math.round(Da.Ktheta) + "): contra a segurança — refazer com krBase informado ou aumentar a ligação da base."); }
if (!Aa) wa.resultado.avisos.push("N6: a base não tem solução de pinos — Kθ indisponível; a análise ficou com base RÍGIDA (diagnóstico), o resultado NÃO vale.");
else if (!Ba) wa.resultado.avisos.push("N6: a rigidez da base não convergiu em " + va.length + " voltas (variação > " + Math.round(ta * 100) + " %); adotada a MENOR das duas últimas (" + Math.round(Da.krBase) + " kN·m/rad) — conferir.");
else wa.resultado.avisos.push("N6: rigidez da base " + Math.round(Da.krBase) + " kN·m/rad, convergida em " + va.length + " volta(s) (Kθ da ligação final " + Math.round(Da.Ktheta) + ", variação ≤ " + Math.round(ta * 100) + " %).");
qa._krBase = null;
return { d: wa, LG: xa, rigidezBase: Da };
}
var M = [0.012];
function N(qa, ra, sa) {
sa = sa || {};
var ta = JSON.parse(JSON.stringify(ra)), ua = [], va, wa, xa = null, ya = (sa.ligacoes && sa.ligacoes.cfg && sa.ligacoes.cfg.d) || i.PADRAO.d, za = 0.018;
for (wa = 0; wa < 5; wa++) {
va = L(qa, ta, sa);
var Aa = va.LG.base && va.LG.base.cruz, Ba = va.d.secoes.P, Ca = qa._pad, Da = (Ca.limites && Ca.limites.P && Ca.limites.P.bMax) || 0.40, Ea = Ca.passo.largura;
if (!Aa || Aa.ok || sa.alternativaBase === false || Ba.forma === "duplo") break;
xa = xa || ("base em cruz reprovada (" + va.LG.base.cruz.passos[0] + ")");
if (sa.pinoMenorBase !== false && !ua.some(function (Ra) { return Ra.tipo === "pino-menor"; })) {
var Fa = (sa.ligacoes && sa.ligacoes.cfg && sa.ligacoes.cfg.dBase) || ya;
M.filter(function (Ra) { return Ra < Fa - 1e-9; }).some(function (Ra) {
var Sa = m({}, sa); Sa.ligacoes = m({}, sa.ligacoes || {}); Sa.ligacoes.cfg = m({}, (sa.ligacoes && sa.ligacoes.cfg) || {}, { dBase: Ra });
var Ta = L(qa, ta, Sa), Ua = Ta.LG.base && Ta.LG.base.cruz, Va = !!(Ta.LG.base && Ta.LG.base.ok);
ua.push({ tipo: "pino-menor", aplicada: !!(Ua && Ua.ok && Va), d_mm: Math.round(Ra * 1000), de_mm: Math.round(Fa * 1000), pilar_m: Ba.forma === "quadrado" ? Ba.b : Ba.d, motivo: Ua && Ua.ok && Va ? null : "a cruz ou a base não fecha nem com Ø" + Math.round(Ra * 1000) });
if (Ua && Ua.ok && Va) { va = Ta; sa = Sa; return true; }
sa = Sa;
return false;
});
if (va.LG.base.cruz.ok) break;
}
var Ga = (sa.ligacoes && sa.ligacoes.cfg && sa.ligacoes.cfg.dBase) || ya, Ha = 16 * Ga + za, Ia = Ba.forma === "quadrado" ? Ba.b : Ba.d, Ja = Ba.forma === "quadrado" ? Ha : Ha / 0.85, Ka = Math.ceil((Ja - 1e-9) / Ea) * Ea;
Ka = Math.max(Ka, Ia + Ea); Ka = Math.round(Ka * 1000) / 1000;
if (Ka > Da + 1e-9) { ua.push({ tipo: "pilar-maior", aplicada: false, de_m: Ia, para_m: Ka, motivo: "passaria do limite do pilar (" + Da + " m)" }); break; }
ua.push({ tipo: "pilar-maior", aplicada: true, de_m: Ia, para_m: Ka, forma: Ba.forma });
ta = JSON.parse(JSON.stringify(va.d.secoes)); if (Ba.forma === "quadrado") { ta.P.b = Ka; ta.P.h = Ka; } else ta.P.d = Ka;
}
var La = va.LG.base && va.LG.base.cruz, Ma = null, Na = (sa.ligacoes && sa.ligacoes.cfg && sa.ligacoes.cfg.dBase) || ya, Oa = 16 * Na + za;
if (ua.length || (La && !La.ok)) {
Ma = { motivo: xa, tentativas: ua, resolvida: !!(La && La.ok),
garfo: { aplicada: false, nota: "Alternativa: pilar duplo com base em GARFO (chapas externas e parafusos ajustados aparentes) — rodar o projeto como opção de pilar duplo; não é trocada sozinha porque muda a estrutura inteira (esbeltez do eixo fraco, V entre as peças)." } };
var Pa = ua.filter(function (Ra) { return Ra.tipo === "pino-menor" && Ra.aplicada; })[0], Qa = ua.filter(function (Ra) { return Ra.tipo === "pilar-maior" && Ra.aplicada; })[0];
if (Pa && !Qa) va.d.resultado.avisos.push("M6: a base em cruz reprovava com pinos Ø" + Pa.de_mm + " (lado útil do pilar " + Math.round((Pa.pilar_m || 0) * 1000) + " mm < 16d + fenda); resolvida SEM aumentar o pilar, com pinos Ø" + Pa.d_mm + " na base (espaçamentos da Tab. 14 recalculados com d = " + Pa.d_mm + " mm; topo, escora e verga seguem como estavam). Orçamento: o pino Ø" + Pa.d_mm + " é orçado ao preço do Ø16 (a favor). Alternativa se o RT preferir Ø" + Pa.de_mm + ": pilar maior ou garfo (opcoes.pinoMenorBase = false).");
else va.d.resultado.avisos.push("M8: " + (Ma.resolvida ? "a base em cruz reprovava e o pilar foi AUMENTADO para " + (va.d.secoes.P.forma === "quadrado" ? Math.round(va.d.secoes.P.b * 100) + " × " + Math.round(va.d.secoes.P.b * 100) + " cm" : "Ø " + Math.round(va.d.secoes.P.d * 100) + " cm") + " (alternativa automática). M6: este é o pilar MÍNIMO IMPOSTO PELA BASE EM CRUZ (lado útil ≥ 16d + fenda = " + Math.round(Oa * 1000) + " mm com Ø" + Math.round(Na * 1000) + "), não pela resistência do pilar (η do pilar = " + ((va.d.resultado.grupos.P || {}).eta || 0).toFixed(2).replace(".", ",") + ") — custo e estética; saída: base em GARFO (pilar duplo), oferecida abaixo (alternativaBase.garfo)." : "a base em cruz REPROVA e o pilar maior passaria do limite — alternativas: base em garfo (pilar duplo) ou pilar de lado maior."));
}
va.alternativaBase = Ma;
return va;
}
function O(qa, ra, sa) {
sa = sa || {};
var ta = N(qa, ra, sa), ua = ta.d, va = ua.resultado, wa = qa._pad, xa = ta.LG;
var ya = h.T1.fonte(wa.params, ua.secoes, { LG: xa, classe: wa.classe, kFlambagem: va.kFlambagem }), za = ya.pecas, Aa = null;
if (sa.t7) { Aa = h.T7.fonte(m({ classe: wa.classe }, sa.t7)); if (sa.deckPecas) Aa.pecas = sa.deckPecas; za = za.concat(Aa.pecas); }
var Ba = { secoes: ua.secoes, resultado: va, historico: ua.historico, semSolucao: ua.semSolucao, ligacoes: xa, rigidezBase: ta.rigidezBase, alternativaBase: ta.alternativaBase, fonte: { pecas: za, volume_por_material_m3: h.volumePorMaterial(za) }, t7: Aa };
if (k && sa.auditor !== false) Ba.auditoria = k.auditar({ pecas: za, ligacoes: xa, params: wa.params, secoes: ua.secoes, terreno: sa.terreno, modelo: va.modelo, analise: va, analisar: c.analisar, dim: { semSolucao: ua.semSolucao, pior: ua.pior } }, { verificarMecanismo: sa.verificarMecanismo !== false });
return Ba;
}
function P(qa, ra) { return Math.sqrt(Math.pow(qa[0] - ra[0], 2) + Math.pow(qa[1] - ra[1], 2) + Math.pow(qa[2] - ra[2], 2)); }
var Q = { P: { bMax: 0.40, hMax: 0.40 }, PO: { bMax: 0.40, hMax: 0.40 }, PC: { bMax: 0.40, hMax: 0.40 }, FR: { hMax: 0.48, bMax: 0.30 }, BS: { hMax: 0.36, bMax: 0.20 }, BI: { hMax: 0.36, bMax: 0.20 }, PD: { hMax: 0.24, bMax: 0.16 },
DG: { hMax: 0.24, bMax: 0.16 }, T: { hMax: 0.36, bMax: 0.20 }, CM: { hMax: 0.80, bMax: 0.24 }, CB: { hMax: 0.36, bMax: 0.16 }, LB: { hMax: 0.24, bMax: 0.16 }, DX: { hMax: 0.24, bMax: 0.16 }, FT: { bMax: 0.20 } };
var R = [0.012, 0.016, 0.020, 0.025, 0.032];
var S = [[0.06, 0.002], [0.08, 0.0025], [0.10, 0.003], [0.12, 0.003], [0.15, 0.004], [0.20, 0.005]];
function T(qa) {
var ra = {}; Object.keys(qa).forEach(function (ua) { if (ua.charAt(0) !== "_") ra[ua] = qa[ua]; });
ra.classe = ra.classe || "mlc:GL24h"; ra.umidade = ra.umidade || 2; ra.limVao = ra.limVao || 300; ra.limBalanco = ra.limBalanco || 150; ra.pesoMLC = ra.pesoMLC != null ? ra.pesoMLC : 5.0;
ra.cargas = m({ outros: 0 }, ra.cargas || {}); ra.passo = m({ largura: 0.02, altura: 0.04 }, ra.passo || {}); ra.limites = m({}, Q, ra.limites || {});
var sa = f.classe2022(ra.classe); if (sa.incompleta) throw new Error("madmateriais: classe " + ra.classe + " incompleta — " + sa.incompleta);
ra.params = h.T2.parametros(ra.params);
if (ra.params.contraventamento.tipo === "fita") ra.limites = m({}, ra.limites, { FT: { bMax: 0.06 } });
var ta = ra.params.cumeeira;
if (ra.params.sistema === "cumeeira" && ta.assento === "fixo" && !ta.tirante) { ra.params = h.T2.parametros(m({}, ra.params, { cumeeira: m({}, ta, { tirante: true }) })); ra._avisoTirante = "EMPUXO: assento fixo dos caibros sem tirante informado — o motor ligou o TIRANTE de aço em todos os pares de caibros."; }
if (ra.params.sistema === "cumeeira" && ta.assento === "deslizante" && ta.tirante) ra._avisoTirante = "EMPUXO: informado assento deslizante E tirante; o tirante fica na lista de peças (sem esforço enquanto o assento desliza).";
return ra;
}
function U(qa, ra, sa) {
var ta = ra.p, ua = ra.info, va = Math.atan(ta.incl) * 180 / Math.PI, wa = { a: ta.a, b: ta.b, h: ua.Hp - ta.baseZ, hCumeeira: ua.yT(ta.b / 2) - ta.baseZ, inclinacaoGraus: va, cobertura: "duas-aguas" };
var xa = m({ nervuras: "retangulares" }, (qa.vento && qa.vento.geometria) || {}, wa), ya = m({}, qa.vento, { geometria: xa }), za = JSON.stringify(ya);
if (qa._vento && qa._ventoKey === za) return qa._vento;
if (!ya.faces) { ya.faces = {}; ["frente", "fundo", "esquerda", "direita"].forEach(function (Ba) { ya.faces[Ba] = { fechada: true, vedacao: "misto" }; }); sa.push("T2: faces do vento não informadas — adotadas as 4 fechadas (vedação mista, permeável)."); }
var Aa = d.calcular(ya, { todasDirecoes: true, obliquos: true });
if (!Aa.ok) throw new Error("vento: " + JSON.stringify(Aa.erros));
sa.push("T2: vento com a cobertura \"duas-aguas\" (NBR 6123:2023, Tabela 5) — " + Aa.casos.length + " casos (4 direções ortogonais × cpi); vento OBLÍQUO NÃO montado: a Tabela 5 não traz coeficientes oblíquos para duas águas (premissa declarada; a abertura dominante e a torção do item 6.6 entram à parte).");
qa._vento = Aa; qa._ventoKey = za; return Aa;
}
function V(qa, ra, sa, ta, ua) {
var va = Math.abs(ta) / ra, wa = Math.abs(sa) / ra, xa, ya;
if (va > 0.9 && qa.g === "TI") return [1, 0, 0];
if (wa > 0.9 && qa.g !== "DX" && qa.g !== "DV" && qa.g !== "DP") { if ((qa.g === "T") && qa.agua === "F") { xa = Math.sqrt(1) ; return [0, 1, 0]; } return [0, 1, 0]; }
var za = -ua, Aa = ta, Ba = Math.sqrt(za * za + Aa * Aa) || 1; za /= Ba; Aa /= Ba;
return Aa < 0 ? [0, -Aa, -za] : [0, Aa, za];
}
function W(qa, ra, sa, ta, ua) {
var va = qa._slip && qa._slip[ra.g === "DV" ? "DX" : ra.g]; if (!va || !(va.k > 0)) return 1;
return 1 / (1 + ta * sa.b * sa.h / (ua * va.k));
}
function X(qa, ra, sa, ta, ua) {
var va = f.classe2022(qa.classe), wa = ta("curta"), xa = i.cfg({ kmod: wa.kmod, kmod1: wa.kmod1, kmod2: wa.kmod2, rhok: va.rhok, k90Tipo: va.grupo === "dicotiledonea" ? "folhosa" : "conifera" }), ya = {};
function za(Aa) { var Ba = Infinity; (ua || []).forEach(function (Ca) { var Da = Ca.mem; if (Da && Aa.indexOf(Ca.grupo) >= 0 && Da.p0 && Da.p1) { var Ea = Da.p1[0] - Da.p0[0], Fa = Da.p1[1] - Da.p0[1], Ga = Da.p1[2] - Da.p0[2]; Ba = Math.min(Ba, Math.sqrt(Ea * Ea + Fa * Fa + Ga * Ga)); } }); return isFinite(Ba) ? Ba : 0; }
["DX", "DP"].forEach(function (Aa) {
if (!ra[Aa]) return; var Ba = Math.max(sa[Aa] || 0, 0.05), Ca = za(Aa === "DX" ? ["DX", "DV"] : ["DP"]), Da = Ca > 0 ? Math.min(0.4 * Ca, i.PINOS_LMAX_PONTA) : 0,
Ea = i.pinosAxiais(xa, "diagonal " + Aa, Ba, 0.001, ra[Aa].b, ra[Aa].h, 0.008, { nMin: ra[Aa].nMin || 0, Lmax: Da }), Fa = Ea && Ea.n ? Ea.n : 2, Ga = Ea && Ea.d ? Ea.d : 0.012, Ha = Math.max(Fa, ra[Aa].nMin || 0),
Ia = i.kuPino(Ga, va.rhok, true, 2);
ya[Aa] = { n: Ha, nForca: Fa, d: Ga, Ku: Ia, k: Ha * Ia / 2, F: Ba, nKu: Ha * Ia, Lmax: Da, Ldiag: Ca, cabe: !(Ea && Ea.cabe === false), arranjo: Ea && Ea.ok ? { nc: Ea.nc, nr: Ea.nr, a1: Ea.a1, a3: Ea.a3, comprimento: Ea.comprimento } : null };
});
return ya;
}
function Y(qa, ra, sa, ta) {
var ua = ra.p, va = ra.info, wa = f.classe2022(qa.classe), xa = s(wa), ya = ua.origem.x, za = ua.origem.y, Aa = [], Ba = [], Ca = {}, Da = [], Ea = {}, Fa = Math.atan(ua.incl), Ga = Math.cos(Fa), Ha = Math.sin(Fa);
function Ia(Na, Oa) { var Pa = Oa + ":" + Na.map(function (Qa) { return Math.round(Qa * 1e4); }).join(","); if (!Ca[Pa]) { Ca[Pa] = { id: "n" + Aa.length, x: Na[0] - ya, y: Na[2], z: Na[1] - za }; Aa.push(Ca[Pa]); } return Ca[Pa].id; }
function Ja(Na) { var Oa = Na.map(function (Pa) { return Math.round(Pa * 1e4); }).join(","); if (!Ca[Oa]) { Ca[Oa] = { id: "n" + Aa.length, x: Na[0] - ya, y: Na[2], z: Na[1] - za }; Aa.push(Ca[Oa]); } return Ca[Oa].id; }
var Ka = (sa.FT ? sa.FT.b * sa.FT.e : ua.contraventamento.fita.b * ua.contraventamento.fita.e) * ua.contraventamento.fita.aproveitamento, La = qa._krEf != null ? qa._krEf : 1e9;
function Ma(Na) { return (La !== null && typeof La === "object") ? (La[Na] != null ? La[Na] : 1e9) : La; }
ra.membros.forEach(function (Na) {
if ((Na.g === "FV" || Na.g === "DV") && !ta) return;
var Oa = [Na.p1[0] - Na.p0[0], Na.p1[1] - Na.p0[1], Na.p1[2] - Na.p0[2]], Pa = Math.sqrt(Oa[0] * Oa[0] + Oa[1] * Oa[1] + Oa[2] * Oa[2]), Qa = [Na.p0].concat(Na.nos || []).concat([Na.p1]), Ra = [], Sa = [];
Qa.forEach(function (ab) { var bb = ((ab[0] - Na.p0[0]) * Oa[0] + (ab[1] - Na.p0[1]) * Oa[1] + (ab[2] - Na.p0[2]) * Oa[2]) / (Pa * Pa); Ra.push({ t: bb, P: ab }); });
Ra.sort(function (ab, bb) { return ab.t - bb.t; });
Ra.forEach(function (ab, bb) { if (!bb || (ab.t - Ra[bb - 1].t) * Pa > 1e-3) Sa.push(ab); });
var Ta = [], Ua;
for (Ua = 0; Ua + 1 < Sa.length; Ua++) {
var Va = Sa[Ua].P, Wa = Sa[Ua + 1].P, Xa = [(Va[0] + Wa[0]) / 2, (Va[1] + Wa[1]) / 2, (Va[2] + Wa[2]) / 2];
if (Na.tracao || Na.uni || Na.g === "PD" || Na.g === "DG") Ta.push([Va, Wa]); else { Ta.push([Va, Xa]); Ta.push([Xa, Wa]); }
}
var Ya = V(Na, Pa, Oa[0], Oa[1], Oa[2]), Za = sa[Na.g === "DV" ? "DX" : Na.g], _a = 0;
Ta.forEach(function (ab, bb) {
var cb = ab[0], db = ab[1], eb = Math.sqrt(Math.pow(db[0] - cb[0], 2) + Math.pow(db[1] - cb[1], 2) + Math.pow(db[2] - cb[2], 2)), fb = { id: Na.id + "#" + bb, m: Na.id, grupo: Na.g, agua: Na.agua, i: Ja(cb), j: Ja(db), E: xa.E, G: xa.G, vy: Ya, nElem: (Na.tracao || Na.uni) ? 1 : 2, pesoEsp: qa.pesoMLC, L: eb, mem: Na, ax: [Oa[0] / Pa, Oa[2] / Pa, Oa[1] / Pa] };
var gb = bb === 0, hb = bb === Ta.length - 1, ib = {};
if (Na.tracao) {
fb.secao = Na.g === "TI" ? { A: Math.PI * Math.pow(sa.TI.d, 2) / 4, Iz: 1e-12, Iy: 1e-12, J: 1e-12 } : (Na.mad ? { A: Za.b * Za.h * W(qa, Na, Za, xa.E, Pa), Iz: 1e-12, Iy: 1e-12, J: 1e-12 } : { A: Ka, Iz: 1e-12, Iy: 1e-12, J: 1e-12 });
if (!Na.mad) { fb.E = 2e8; fb.G = 8e7; } fb.tracao = true; fb.pesoEsp = 0; ib = { i: { ry: true, rz: true }, j: { ry: true, rz: true } };
} else {
if (Na.g === "P" || Na.g === "PO" || Na.g === "PC") { fb.b = Za.b; fb.h = Za.h; fb.secao = u(Za.b, Za.h); }
else { fb.b = Za.b; fb.h = Za.h; fb.secao = u(Za.b, Za.h); }
if (Na.pinI && gb) ib.i = { ry: true, rz: true };
if (Na.pinJ && hb) ib.j = { ry: true, rz: true };
}
if (Na.uni) ib = { i: { ry: true, rz: true }, j: { ry: true, rz: true } };
if (Na.artic && !(typeof process !== "undefined" && process.env && process.env.NOARTIC)) { var jb = bb >> 1, kb = Sa.length - 1; if (jb >= 1 && jb <= kb - 2) { var lb = Na.g === "T" && !(qa && qa.tercaContinua), mb = lb && jb >= 2 ? { ry: true, rz: true } : { ry: true }, nb = lb && jb <= kb - 3 ? { ry: true, rz: true } : { ry: true }; if (!(bb & 1)) ib.i = m(ib.i || {}, mb); else ib.j = m(ib.j || {}, nb); } }
if (ib.i || ib.j) fb.libera = ib;
if (Na.g === "CB" && Na.assento === "deslizante") {
[["i", cb], ["j", db]].forEach(function (ob) {
if (Math.abs(ob[1][2] - va.Hp) < 1e-6 && (Math.abs(ob[1][1]) < 1e-6 || Math.abs(ob[1][1] - ua.b) < 1e-6)) {
var pb = Ia(ob[1], "AS"); fb[ob[0]] = pb;
if (!Ea["AS" + pb]) { Ea["AS" + pb] = 1; Da.push({ no: pb, ux: true, uy: true, grupo: "AD", mem: Na.id, frechal: Ja(ob[1]) }); }
}
});
}
Ba.push(fb);
});
if ((Na.g === "P" || Na.g === "PC") && ua.sistema === "cumeeira") Da.push({ no: Ja(Na.p1), rx: true, grupo: "FRT", mem: Na.id });
if (Na.g === "P" || Na.g === "PO" || Na.g === "PC") { var $a = Ja(Na.p0); Da.push({ no: $a, ux: true, uy: true, uz: true, ry: true, rx: Ma(Na.g), rz: Ma(Na.g), grupo: Na.g, mem: Na.id }); }
});
return { nos: Aa, barras: Ba, apoios: Da, G: ra, th: Fa, cs: Ga, sn: Ha };
}
var Z = function (qa, ra, sa) { return qa === "F" ? [0, sa, -ra] : [0, sa, ra]; };
function _(qa, ra, sa, ta, ua) {
var va = ra.p.a, wa = ra.p.b, xa = {}, ya = 0, za = 0, Aa = va * va + wa * wa, Ba = (ta.direcao === 0 || ta.direcao === 180), Ca = [];
qa.barras.forEach(function (Ha) { xa[Ha.id] = Ha; if (Ha.grupo === "P" && (Math.abs(Ha.mem.p0[0]) < 1e-6 || Math.abs(Ha.mem.p0[0] - va) < 1e-6) && (Math.abs(Ha.mem.p0[1]) < 1e-6 || Math.abs(Ha.mem.p0[1] - wa) < 1e-6) && /#1$/.test(Ha.id)) Ca.push(Ha); });
sa.forEach(function (Ha) { var Ia = Ha.tipo === "barra" ? xa[Ha.barra] : null; if (!Ia || !Ha.q) return; var Ja = (Ha.b == null ? 1 : Ha.b) - (Ha.a == null ? 0 : Ha.a); ya += Ha.q[0] * Ia.L * Ja; za += Ha.q[2] * Ia.L * Ja; });
var Da = Math.abs(Ba ? ya : za), Ea = ua * (Ba ? wa : va); if (!(Da > 1e-6) || Ca.length !== 4) return null;
var Fa = Da * Ea, Ga = Ca.map(function (Ha) { var Ia = (Math.abs(Ha.mem.p0[0] - va) < 1e-6 ? 1 : -1) * va / 2, Ja = (Math.abs(Ha.mem.p0[1] - wa) < 1e-6 ? 1 : -1) * wa / 2; return { no: Ha.j, F: [-Fa * Ja / Aa, 0, Fa * Ia / Aa, 0, 0, 0] }; });
return { Fa: Da, e: Ea, T: Fa, forcas: Ga };
}
function $(qa, ra, sa, ta, ua) {
var va = ra.G, wa = va.p, xa = va.info, ya = wa.a, za = wa.b, Aa = { x0: 0, x1: ya, y0: 0, y1: za }, Ba = ra.cs, Ca = ra.sn, Da = [], Ea = wa.sistema === "tesoura" ? { T: 1, CM: 1, FR: 1 } : { CB: 1 }, Fa = qa.diagnostico || {};
var Ga = ra.barras.filter(function (Va) { return Ea[Va.grupo] && Va.mem.ws; }), Ha = ra.barras.filter(function (Va) { return Va.grupo === "P" || Va.grupo === "PO" || Va.grupo === "PC"; });
var Ia = [], Ja = [];
Ga.forEach(function (Va) {
var Wa = Va.mem; Ia.push({ tipo: "barra", barra: Va.id, q: [0, -ua * Wa.ws, 0] });
if (Va.grupo === "CB") Ja.push({ tipo: "barra", barra: Va.id, q: [0, -ta.q * Wa.wp, 0], projetada: true }); else Ja.push({ tipo: "barra", barra: Va.id, q: [0, -ta.q * Wa.wp, 0] });
});
Da.push({ id: "G1", tipo: "G", categoria: "G-insitu", nome: "peso próprio MLC", cargas: [{ tipo: "pesoProprio" }] });
Da.push({ id: "G2", tipo: "G", categoria: "G-insitu", nome: "telha + ripas", cargas: Ia });
Da.push({ id: "Q", tipo: "Q", categoria: "Q-cobertura", nome: "sobrecarga de cobertura", cargas: Ja });
var Ka = 3;
function La(Va) { return Va.mem.agua === "R" ? [["F", -0.01, 0.5], ["B", 0.01, 0.5]] : [[Va.mem.agua, 0, 1]]; }
function Ma(Va, Wa) {
var Xa = ra.nos.filter(function (Za) { return Za.id === Va.i; })[0], Ya = ra.nos.filter(function (Za) { return Za.id === Va.j; })[0];
return { A: [Xa.x, Xa.z], B: [Ya.x, Ya.z] };
}
var Na = {}; ra.nos.forEach(function (Va) { Na[Va.id] = Va; });
function Oa(Va) {
var Wa = [];
Ga.forEach(function (Xa) {
var Ya = Na[Xa.i], Za = Na[Xa.j], _a = Xa.mem, $a, ab;
for (ab = 0; ab < Ka; ab++) {
var bb = ab / Ka, cb = (ab + 1) / Ka, db = (bb + cb) / 2, eb = Ya.x + (Za.x - Ya.x) * db + wa.origem.x, fb = Ya.z + (Za.z - Ya.z) * db + wa.origem.y, gb = [0, 0, 0];
La(Xa).forEach(function (hb) {
var ib = (Xa.grupo === "CB" ? _a.wp : _a.ws) * hb[2], jb = 0, kb = Xa.grupo === "CB" ? [[-_a.wp / 2 + 0.01, 0], [0, 0], [_a.wp / 2 - 0.01, 0]] : [[0, -_a.wp / 2 + 0.01], [0, 0], [0, _a.wp / 2 - 0.01]];
kb.forEach(function (mb) { jb += z(Aa, Va, eb + mb[0], fb + mb[1] + hb[1]); }); jb /= 3;
var lb = Z(hb[0], Ca, Ba); gb[0] += -jb * lb[0] * ib; gb[1] += -jb * lb[1] * ib; gb[2] += -jb * lb[2] * ib;
});
Wa.push({ tipo: "barra", barra: Xa.id, q: gb, a: bb, b: cb });
}
});
return Wa;
}
function Pa(Va, Wa) {
var Xa = [];
Ha.forEach(function (Ya) {
var Za = Ya.mem, _a = Za.face ? [[Za.face, Za.s, Za.trib]] : [];
if (Za.g === "P" && (Math.abs(Za.p0[0]) < 1e-6 || Math.abs(Za.p0[0] - ya) < 1e-6)) _a.push([Math.abs(Za.p0[0]) < 1e-6 ? "frente" : "fundo", Za.p0[1], (xa.zsOit[1] - xa.zsOit[0]) / 2]);
_a.forEach(function ($a) {
var ab = A(Va, $a[0], $a[1]) * $a[2], bb = $a[0] === "esquerda" ? [0, 0, ab] : $a[0] === "direita" ? [0, 0, -ab] : $a[0] === "frente" ? [ab, 0, 0] : [-ab, 0, 0];
Xa.push({ tipo: "barra", barra: Ya.id, q: bb });
});
});
return Xa;
}
var Qa = 0;
var Ra = [];
sa.casos.forEach(function (Va, Wa) {
var Xa = (/cpi0/.test(Va.id) || (!!Va.obliquo && !Fa.semObliquoExc)), Ya = Oa(Va).concat(Pa(Va));
Da.push({ id: "W" + Wa, tipo: "W", direcao: Va.direcao, nome: Va.nome || Va.id, cargas: Ya, q: Va.q, cpi0: Xa }); Qa++;
if (/cpi0/.test(Va.id) && !Va.obliquo && !Fa.semTorcao) {
var Za = _(ra, va, Ya, Va, qa.vizinhanca ? 0.15 : 0.075);
if (Za) [1, -1].forEach(function (_a) {
Da.push({ id: "W" + Wa + (_a > 0 ? "e+" : "e-"), tipo: "W", direcao: Va.direcao, nome: (Va.nome || Va.id) + " + excentricidade " + (_a > 0 ? "+" : "−") + "e", cargas: Ya.concat(Za.forcas.map(function ($a) { return { tipo: "no", no: $a.no, F: [_a * $a.F[0], 0, _a * $a.F[2], 0, 0, 0] }; })), q: Va.q, cpi0: false, torcao: true });
if (_a > 0) Ra.push({ caso: "W" + Wa, direcao: Va.direcao, Fa: Za.Fa, e: Za.e, T: Za.T });
});
}
});
Da.tors = Ra;
var Sa = function (Va, Wa) {
var Xa = Wa * Va.p, Ya = [];
Ga.forEach(function (Za) {
var _a = Za.mem, $a = [(_a.p0[0] + _a.p1[0]) / 2, (_a.p0[1] + _a.p1[1]) / 2]; if (Za.grupo !== "CB" && ($a[1] < -1e-6 || $a[1] > za + 1e-6)) return;
var ab = Na[Za.i], bb = Na[Za.j]; if (ab.z + wa.origem.y < -0.01 || bb.z + wa.origem.y < -0.01 || ab.z + wa.origem.y > za + 0.01 || bb.z + wa.origem.y > za + 0.01) return;
if (ab.x + wa.origem.x < -0.01 || bb.x + wa.origem.x < -0.01 || ab.x + wa.origem.x > ya + 0.01 || bb.x + wa.origem.x > ya + 0.01) return;
La(Za).forEach(function (cb) { var db = Z(cb[0], Ca, Ba), eb = (Za.grupo === "FR" ? xa.lp / 2 : (Za.grupo === "CB" ? _a.wp : _a.ws)) * cb[2]; Ya.push({ tipo: "barra", barra: Za.id, q: [0, Xa * db[1] * eb, Xa * db[2] * eb] }); });
});
Ha.forEach(function (Za) {
var _a = Za.mem, $a = _a.face ? [[_a.face, _a.trib]] : []; if (_a.g === "P" && (Math.abs(_a.p0[0]) < 1e-6 || Math.abs(_a.p0[0] - ya) < 1e-6)) $a.push([Math.abs(_a.p0[0]) < 1e-6 ? "frente" : "fundo", (xa.zsOit[1] - xa.zsOit[0]) / 2]);
$a.forEach(function (ab) { var bb = ab[0] === "esquerda" ? [0, 0, -Xa * ab[1]] : ab[0] === "direita" ? [0, 0, Xa * ab[1]] : ab[0] === "frente" ? [-Xa * ab[1], 0, 0] : [Xa * ab[1], 0, 0]; Ya.push({ tipo: "barra", barra: Za.id, q: bb }); });
});
return Ya;
};
var Ta = d.casoAberturaDominante(sa.q);
Da.push({ id: "DCPI", tipo: "E", nome: Ta.nome, cargas: Sa(Ta, 1) });
var Ua = Fa.semDominanteSuccao ? null : d.casoAberturaDominanteSuccao(sa, sa.q);
if (Ua) Da.push({ id: "DCPIS", tipo: "E", nome: Ua.nome, cargas: Sa(Ua, -1), dcpi: Ua.cpi });
return Da;
}
function aa(qa, ra) {
var sa = /nó (\S+),/.exec(String(ra || "")); if (!sa) return ""; var ta = qa.nos.filter(function (va) { return va.id === sa[1]; })[0]; if (!ta) return "";
var ua = qa.barras.filter(function (va) { return va.i === ta.id || va.j === ta.id; }).map(function (va) { return va.id; });
return " [nó " + ta.id + " em X=" + ta.x.toFixed(2) + " Y=" + ta.z.toFixed(2) + " Z=" + ta.y.toFixed(2) + "; barras: " + ua.join(", ") + "]";
}
function ba(qa, ra) {
var sa = qa.apoios.filter(function (wa) { return wa.grupo === "AD"; }); if (!sa.length) return null;
var ta = ra.map(function (wa) { var xa = {}; xa[wa.id] = 1; return { id: "R_" + wa.id, fatores: xa }; });
var ua = c.analisar({ nos: qa.nos, barras: qa.barras, apoios: qa.apoios, casos: ra.map(function (wa) { return { id: wa.id, cargas: wa.cargas }; }) }, { combinacoes: ta, estacoes: 3, comPCG: true });
if (!ua.ok) throw new Error("análise (reação do assento): " + (ua.motivo || JSON.stringify(ua.avisos)) + aa(qa, ua.motivo));
var va = {};
ra.forEach(function (wa) { var xa = ua.combinacoes["R_" + wa.id], ya = [0, 0, 0]; if (!xa) return; sa.forEach(function (za) { var Aa = xa.reacoes[za.no]; if (!Aa) return; ya[0] += Aa[0]; ya[1] += Aa[1]; ya[2] += Aa[2]; wa.cargas.push({ tipo: "no", no: za.frechal, F: [-Aa[0], -Aa[1], -Aa[2], 0, 0, 0] }); }); va[wa.id] = ya; });
return va;
}
function ca(qa, ra) {
var sa = ra.p, ta = ra.info, ua = sa.origem.x, va = sa.origem.y, wa = {}, xa = { BS: [], BI: [] };
qa.nos.forEach(function (Ga) { wa[Math.round(Ga.x * 1e4) + "," + Math.round(Ga.y * 1e4) + "," + Math.round(Ga.z * 1e4)] = Ga.id; });
function ya(Ga, Ha, Ia) { return wa[Math.round((Ga - ua) * 1e4) + "," + Math.round(Ia * 1e4) + "," + Math.round((Ha - va) * 1e4)]; }
xa.linhas = [];
if (ta.tesouraTipo === "fink") {
var za;
for (za = 1; za < 2 * ta.nH; za++) { var Aa = za * ta.dz, Ba = { g: "BS", k: za, nos: [] }; ta.xs.forEach(function (Ga) { var Ha = ya(Ga, Aa, ta.yT(Aa)); if (Ha) { xa.BS.push(Ha); Ba.nos.push(Ha); } }); xa.linhas.push(Ba); }
ta.zsBIint.forEach(function (Ga, Ha) { var Ia = { g: "BI", k: Ha + 1, nos: [] }; ta.xs.forEach(function (Ja) { var Ka = ya(Ja, Ga, ta.Hp); if (Ka) { xa.BI.push(Ka); Ia.nos.push(Ka); } }); xa.linhas.push(Ia); });
return xa;
}
for (var Ca = 1; Ca < 2 * ta.nH; Ca++) { var Da = Ca * ta.dz, Ea = { g: "BS", k: Ca, nos: [] }, Fa = { g: "BI", k: Ca, nos: [] }; ta.xs.forEach(function (Ga) { var Ha = ya(Ga, Da, ta.yT(Da)), Ia = ya(Ga, Da, ta.Hp); if (Ha) { xa.BS.push(Ha); Ea.nos.push(Ha); } if (Ia) { xa.BI.push(Ia); Fa.nos.push(Ia); } }); xa.linhas.push(Ea, Fa); }
return xa;
}
function da(qa, ra, sa, ta) { return 2 * (1 + Math.cos(Math.PI / ta)) * Math.PI * Math.PI * qa * 1e3 * ra / Math.pow(sa, 3); }
function ea(qa, ra) {
var sa = [], ta = [], ua = ra.linhas.length;
ra.linhas.forEach(function (xa, ya) { sa.push({ id: "K" + ya, cargas: xa.nos.map(function (Aa) { return { tipo: "no", no: Aa, F: [1, 0, 0, 0, 0, 0] }; }) }); var za = {}; za["K" + ya] = 1; ta.push({ id: "K" + ya, fatores: za }); });
var va = c.analisar({ nos: qa.nos, barras: qa.barras, apoios: qa.apoios, casos: sa }, { combinacoes: ta, estacoes: 3, comPCG: false });
if (!va.ok) throw new Error("análise (rigidez do contraventamento): " + (va.motivo || JSON.stringify(va.avisos)));
var wa = { BS: 1e12, BI: 1e12, linhas: [] };
ra.linhas.forEach(function (xa, ya) { var za = va.combinacoes["K" + ya].desloc, Aa = 0; xa.nos.forEach(function (Ca) { Aa = Math.max(Aa, Math.abs((za[Ca] || [0])[0])); }); var Ba = Aa > 1e-12 ? 1 / Aa : 1e12; wa[xa.g] = Math.min(wa[xa.g], Ba); wa.linhas.push({ g: xa.g, k: xa.k, K: Ba }); });
return wa;
}
function fa(qa, ra) {
var sa = qa._pad2; if (!sa || qa._pad2Key !== JSON.stringify(qa, function (Yb, Zb) { return (Yb.charAt(0) === "_" && Yb !== "") ? undefined : Zb; })) { sa = qa._pad2 = T(qa); qa._pad2Key = JSON.stringify(qa, function (Yb, Zb) { return (Yb.charAt(0) === "_" && Yb !== "") ? undefined : Zb; }); }
sa._krEf = qa._krBase != null ? qa._krBase : sa.krBase;
ra = JSON.parse(JSON.stringify(ra)); if (!ra.RP) ra.RP = { b: 0.05, h: 0.05 }; if (!ra.LB) ra.LB = { b: 0.10, h: 0.10 }; if (!ra.FT) { var ta = sa.params.contraventamento.fita; ra.FT = { b: ta.b, e: ta.e }; } if (sa.params.contraventamento.tipo !== "fita" && !ra.DX) ra.DX = { b: 0.08, h: 0.12 }; if (sa.params.contraventamento.tipo !== "fita" && !sa.params.vedacaoRigida && !ra.DP) ra.DP = { b: 0.12, h: 0.12 };
var ua = h.T2.geometria(sa.params), va = ua.p, wa = ua.info, xa = Y(sa, ua, ra), ya = t(sa), za = sa.classe, Aa = s(f.classe2022(sa.classe)), Ba = [];
if (sa._avisoTirante) Ba.push(sa._avisoTirante);
if (wa.tesouraTipo === "fink" && wa.nF >= 3) Ba.push("Fink dupla: validar com o RT. A Fink com " + wa.nF + " painéis de alma por água (vão acima de ~9,6 m com 30 %) fechou no teste de 12 m SÓ como PRELIMINAR (o contraventamento K_br,1 e o frechal chegam ao limite de seção); a estabilidade, os sinais e as ligações dos nós em W foram verificados, mas a entrega depende da conferência do RT (docs/madeira/FINK-REFERENCIA.md §9).");
if (f.classe2022(sa.classe).conferir) Ba.push("M6: os valores da classe " + sa.classe + " (EN 14080 Tab. 5) ainda NÃO foram conferidos no PDF — só o GL24h foi.");
var Ca = e.sobrecargaCobertura(va.incl * 100, { empocamentoVerificado: !!sa.empocamentoVerificado }), Da = va.telha.peso + sa.cargas.outros;
if (!Ca.ok) throw new Error("sobrecarga de cobertura: " + Ca.motivo);
(Ca.avisos || []).forEach(function (Yb) { Ba.push(Yb); });
var Ea = U(sa, ua, Ba), Fa = $(sa, xa, Ea, Ca, Da), Ga = null;
var Ha = {}; xa.barras.forEach(function (Yb) { Ha[Yb.id] = Yb; });
var Ia = {}; Fa.forEach(function (Yb) { var Zb = [0, 0, 0]; Yb.cargas.forEach(function (_b) { var $b = _b.tipo === "barra" ? Ha[_b.barra] : null; if (!$b || !_b.q) return; var ac = (_b.b == null ? 1 : _b.b) - (_b.a == null ? 0 : _b.a), bc = 1; if (_b.projetada) { var cc = $b.ax; bc = Math.sqrt(cc[0] * cc[0] + cc[2] * cc[2]); } for (var dc = 0; dc < 3; dc++) Zb[dc] += _b.q[dc] * $b.L * ac * bc; }); Ia[Yb.id] = Zb; });
Ga = va.sistema === "cumeeira" && va.cumeeira.assento === "deslizante" ? ba(xa, Fa) : null;
if (Fa.tors && Fa.tors.length) Ba.push("M13: torção por excentricidade do vento (NBR 6123 6.6, e = " + (sa.vizinhanca ? "15" : "7,5") + " % da dimensão normal ao vento) montada como binário nos topos dos 4 pilares de canto, ± (" + Fa.tors.length + " direções; T máx. = " + Math.max.apply(null, Fa.tors.map(function (Yb) { return Yb.T; })).toFixed(2).replace(".", ",") + " kN·m); diafragma rígido suposto (como na T1; a cobertura tem contraventamento em X nos vãos extremos).");
var Ja = Fa.filter(function (Yb) { return Yb.tipo !== "E"; });
var Ka = e.combinacoes(Ja.map(function (Yb) { return { id: Yb.id, tipo: Yb.tipo, categoria: Yb.categoria, direcao: Yb.direcao, nome: Yb.nome }; }), { nocional: true, segundaOrdem: true, nocionalDirecoes: [[1, 0, 0], [0, 0, 1]] });
var La = Ka.filter(function (Yb) { return Yb.tipo === "ELU"; });
Fa.filter(function (Yb) { return Yb.tipo === "W" && Yb.cpi0; }).forEach(function (Yb) { Fa.filter(function (Zb) { return Zb.tipo === "E"; }).forEach(function (Zb) { var _b = { G1: 1, G2: 1 }; _b[Yb.id] = 1; _b[Zb.id] = 1; La.push({ id: "EXC_" + Yb.id + "_" + Zb.id, nome: "excepcional: " + Yb.nome + " + " + Zb.nome, tipo: "ELU", fatores: _b, segundaOrdem: !(sa.diagnostico && sa.diagnostico.semSegundaOrdemExc) }); }); });
var Ma = { nos: xa.nos, barras: xa.barras, apoios: xa.apoios, casos: Fa.map(function (Yb) { return { id: Yb.id, cargas: Yb.cargas }; }) };
var Na = c.analisar(Ma, { combinacoes: La, estacoes: 3, comPCG: true });
if (!Na.ok) throw new Error("análise: " + (Na.motivo || JSON.stringify(Na.avisos)) + aa(xa, Na.motivo));
sa._slip = null; var Oa = null;
if (sa.params.contraventamento.tipo !== "fita" && (ra.DX || ra.DP) && !sa._semSlip) {
var Pa = { DX: 0, DP: 0 }, Qa = ya("curta").kmod;
La.forEach(function (Yb) { var Zb = Na.combinacoes[Yb.id]; if (!Zb) return; var _b = Qa / ya(E(Yb)).kmod; xa.barras.forEach(function ($b) { if ($b.grupo !== "DX" && $b.grupo !== "DP") return; var ac = Zb.barras[$b.id] && Zb.barras[$b.id].estacoes; if (ac) ac.forEach(function (bc) { Pa[$b.grupo] = Math.max(Pa[$b.grupo], Math.max(0, bc.N) * _b); }); }); });
Oa = X(sa, ra, Pa, ya, xa.barras); sa._slip = Oa;
xa = Y(sa, ua, ra); Ma = { nos: xa.nos, barras: xa.barras, apoios: xa.apoios, casos: Ma.casos };
Na = c.analisar(Ma, { combinacoes: La, estacoes: 3, comPCG: true });
}
if (!Na.ok) throw new Error("análise: " + (Na.motivo || JSON.stringify(Na.avisos)) + aa(xa, Na.motivo));
var Ra = null, Sa = null;
if (va.sistema === "tesoura") {
Sa = Y(sa, ua, ra, true); var Ta = ca(Sa, ua), Ua = ea(Sa, Ta), Va = g.perfilEResist(za, ya("curta")).f.Eef;
Ra = { E0ef: Va, BS: { m: wa.nH, L1: wa.lp, Kbr: Ua.BS }, BI: { m: wa.nBI || 2 * wa.nH, L1: wa.dzBI || wa.dz, Kbr: Ua.BI }, nos: { BS: Ta.BS.length, BI: Ta.BI.length } };
["BS", "BI"].forEach(function (Yb) { var Zb = Ra[Yb], _b = ra[Yb]; Zb.I2 = _b.h * Math.pow(_b.b, 3) / 12; Zb.Kmin = da(Va, Zb.I2, Zb.L1, Zb.m); Zb.ok = Zb.Kbr >= Zb.Kmin; Zb.L0z = Zb.L1; Zb.razao = Zb.Kmin / Zb.Kbr; });
Ra.razao = Math.max(Ra.BS.razao, Ra.BI.razao); Ra.ok = Ra.BS.ok && Ra.BI.ok; Ra.slip = Oa; Ra.semSlip = !Oa;
if (!Ra.ok) Ba.push("C3: a rigidez K_br,1 do contraventamento (NBR 7190-1:2022, 6.6.2) NÃO atende: banzo superior " + Math.round(Ra.BS.Kbr) + " × " + Math.round(Ra.BS.Kmin) + " kN/m, banzo inferior " + Math.round(Ra.BI.Kbr) + " × " + Math.round(Ra.BI.Kmin) + " kN/m — o comprimento de flambagem fora do plano (distância entre nós travados) NÃO está provado" + (Oa ? " (rigidez com o DESLIZAMENTO dos pinos em série, Ku = 2/3·Kser, 7.1.12: DX " + (Oa.DX ? Oa.DX.n + " pinos Ø" + Math.round(Oa.DX.d * 1000) : "—") + ", DP " + (Oa.DP ? Oa.DP.n + " pinos Ø" + Math.round(Oa.DP.d * 1000) : "—") + " por ponta)" : "") + "; aumentar a fita/chapa, os pinos ou o contraventamento.");
}
F(Na.avisos);
var Wa = ya("curta").kmod, Xa = 1, Ya = { grupos: {}, esbeltez: {}, reacoes: {}, reacoesAssento: {}, esf: {}, combinacoes: La.length, kmodRef: Wa, kmod1Ref: ya("curta").kmod1, kmod2Ref: ya("curta").kmod2, avisos: Ba, tracoes: { fita: 0, parede: 0, tirante: 0, vert: 0 }, tirante: { N: 0 }, esf: {} };
function Za(Yb, Zb) {
if (!Zb || !Zb.esbelto) return; var _b = Zb.lambda, $b = Array.isArray(_b) ? _b[0] : _b, ac = Array.isArray(_b) ? _b[1] : _b, bc = Math.max($b || 0, ac || 0), cc = Ya.esbeltez[Yb];
if (!cc || bc > cc.lambdaMax) Ya.esbeltez[Yb] = { esbelto: true, eixo: (ac || 0) >= ($b || 0) ? "b" : "h", lambdaMax: bc };
}
function _a(Yb, Zb, _b, $b, ac) { if (!Ya.grupos[Yb] || Zb > Ya.grupos[Yb].eta) Ya.grupos[Yb] = { eta: Zb, onde: _b, comb: $b, governa: ac }; }
var $a = {}, ab = null;
var bb = !!(Ra && Ra.ok && (ra.DP || (sa.params.contraventamento && sa.params.contraventamento.tipo === "fita")));
Ya.creditoTopo = { aplicado: bb, motivo: bb ? "K_br,1 do contraventamento da cobertura e das paredes VERIFICADO (banzo superior " + Math.round(Ra.BS.Kbr) + " × " + Math.round(Ra.BS.Kmin) + " kN/m; banzo inferior " + Math.round(Ra.BI.Kbr) + " × " + Math.round(Ra.BI.Kmin) + " kN/m): topo do pilar travado lateralmente, L0 pelo modelo engastado-apoiado (base semirrígida pela ligação)" : (Ra ? "K_br,1 NÃO atende ou paredes sem diagonais (vedação rígida informada): SEM crédito de topo travado — pilar em balanço com mola de base" : "sistema cumeeira: sem banzos a verificar por K_br,1 (6.6.2) — SEM crédito de topo travado (pilar em balanço com mola de base)") };
Ba.push("E4 r11: " + Ya.creditoTopo.motivo + ".");
function cb(Yb) {
var Zb = ra[Yb.grupo], _b = (sa._krEf !== null && typeof sa._krEf === "object") ? (sa._krEf[Yb.grupo] != null ? sa._krEf[Yb.grupo] : 1e9) : (sa._krEf != null ? sa._krEf : 1e9), $b = Aa.E * Zb.b * Math.pow(Zb.h, 3) / 12, ac = Aa.E * Zb.h * Math.pow(Zb.b, 3) / 12, bc = Yb.grupo + "|" + Yb.mem.id;
if (!$a[bc]) { var cc = Math.abs(Yb.mem.p1[2] - Yb.mem.p0[2]), dc = (Math.PI / 3) * Math.tan(Math.PI / 3) / cc;
var ec = bb ? function (fc, gc) { return g.betaEngastadoApoiado({ C: fc, EI: gc, L: cc }).beta; } : function (fc, gc) { return g.betaFlambagemMola({ C: fc, EI: gc, L: cc }).beta; };
$a[bc] = [ec(Math.max(_b, dc * $b), $b), ec(Math.max(_b, dc * ac), ac), cc]; }
return $a[bc];
}
var db = [0, va.a].concat(xa.barras.filter(function (Yb) { return Yb.grupo === "PC"; }).map(function (Yb) { return Yb.mem.p0[0]; })).sort(function (Yb, Zb) { return Yb - Zb; }), eb = 0;
db.forEach(function (Yb, Zb) { if (Zb && Yb - db[Zb - 1] > eb) eb = Yb - db[Zb - 1]; });
var fb = {}, gb = {}, hb = { BS: 0, BI: 0 }; xa.nos.forEach(function (Yb) { fb[Yb.id] = Yb; });
xa.barras.forEach(function (Yb) { if (Yb.grupo !== "BS" && Yb.grupo !== "BI") return; var Zb = fb[Yb.i], _b = fb[Yb.j], $b = Math.sqrt(Math.pow(_b.x - Zb.x, 2) + Math.pow(_b.y - Zb.y, 2) + Math.pow(_b.z - Zb.z, 2)) || 1; [Yb.i, Yb.j].forEach(function (ac) { if (!gb[ac]) gb[ac] = { g: Yb.grupo, t: [(_b.x - Zb.x) / $b, (_b.y - Zb.y) / $b, (_b.z - Zb.z) / $b] }; }); });
var ib = { BS: 0, BI: 0, real: { BS: 0, BI: 0 } };
var jb = {}, kb = {};
var lb = { BS: 1, BI: 1, PD: 1, DG: 1, T: 1, CM: 1, CB: 1, DX: 1, DP: 1, LB: 1 };
var mb = va.a / wa.nCol, nb = va.cobertura.travBaixo;
var ob = mb; if (wa.pilaresX && wa.pilaresX.length > 1) { ob = 0; wa.pilaresX.forEach(function (Yb, Zb) { if (Zb) ob = Math.max(ob, Yb - wa.pilaresX[Zb - 1]); }); }
La.forEach(function (Yb) {
var Zb = Na.combinacoes[Yb.id]; if (!Zb) return; var _b = E(Yb), $b = ya(_b), ac = {}; Xa = Wa / $b.kmod;
xa.barras.forEach(function (bc) {
var cc = Zb.barras[bc.id] && Zb.barras[bc.id].estacoes; if (!cc) return;
var dc = bc.grupo;
if (dc === "AD") return;
if (lb[dc]) { var ec = Ya.esf[dc] || (Ya.esf[dc] = { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }); cc.forEach(function (hc) { var ic = Math.max(0, hc.N), jc = Math.max(0, -hc.N), kc = n(hc.Vy, hc.Vz); ec.Nt = Math.max(ec.Nt, ic); ec.Nc = Math.max(ec.Nc, jc); ec.V = Math.max(ec.V, kc); ec.NtEq = Math.max(ec.NtEq, ic * Xa); ec.NcEq = Math.max(ec.NcEq, jc * Xa); ec.VEq = Math.max(ec.VEq, kc * Xa); }); }
if (wa.tesouraTipo === "fink" && (dc === "PD" || dc === "DG")) { var fc = jb[bc.m] || (jb[bc.m] = { g: dc, Nt: 0, Nc: 0, NtEq: 0, NcEq: 0 }); cc.forEach(function (hc) { fc.Nt = Math.max(fc.Nt, hc.N); fc.Nc = Math.max(fc.Nc, -hc.N); fc.NtEq = Math.max(fc.NtEq, hc.N * Xa); fc.NcEq = Math.max(fc.NcEq, -hc.N * Xa); }); }
if (dc === "PD" || dc === "DG") [[bc.i, cc[0].N, bc.j], [bc.j, cc[cc.length - 1].N, bc.i]].forEach(function (hc) { if (!gb[hc[0]]) return; var ic = fb[hc[0]], jc = fb[hc[2]], kc = Math.sqrt(Math.pow(jc.x - ic.x, 2) + Math.pow(jc.y - ic.y, 2) + Math.pow(jc.z - ic.z, 2)) || 1, lc = ac[hc[0]] || (ac[hc[0]] = [0, 0, 0]); lc[0] += hc[1] * (jc.x - ic.x) / kc; lc[1] += hc[1] * (jc.y - ic.y) / kc; lc[2] += hc[1] * (jc.z - ic.z) / kc; });
if (dc === "DX" || dc === "DP") cc.forEach(function (hc) { kb[bc.id] = Math.max(kb[bc.id] || 0, Math.max(0, hc.N)); });
if (dc === "LB") { cc.forEach(function (hc) { var ic = ra.LB, jc = g.barra2022(g.deAnalise(hc, { b: ic.b, h: ic.h, L0y: bc.L, L0z: bc.L, L1: 0.01, classe: za, perfil: $b })); _a("LB", jc.eta, bc.id + "@" + hc.x.toFixed(2), Yb.id + " " + _b, jc.governa); Za("LB", jc); }); return; }
if (dc === "FX" || dc === "FP" || dc === "FV") { var gc = dc === "FX" ? "fita" : (dc === "FP" ? "parede" : "vert"); cc.forEach(function (hc) { Ya.tracoes[gc] = Math.max(Ya.tracoes[gc] || 0, hc.N); }); return; }
if (dc === "TI") { cc.forEach(function (hc) { Ya.tirante.N = Math.max(Ya.tirante.N, hc.N); }); return; }
cc.forEach(function (hc) {
var ic = null, jc = ra[dc], kc = { b: bc.b, h: bc.h, classe: za, perfil: $b };
if (dc === "P" || dc === "PO" || dc === "PC") { var lc = cb(bc); ic = g.barra2022(g.deAnalise(hc, { b: jc.b, h: jc.h, L0y: lc[0] * lc[2], L0z: lc[1] * lc[2], L1: 0.01, classe: za, perfil: $b })); }
else if (dc === "T" || dc === "CM" || dc === "FR") {
var mc = dc === "FR" ? ob : (bc.mem.nos && bc.mem.nos.length ? mb : bc.mem.p1[0] - bc.mem.p0[0]); if (dc === "CM" && va.sistema === "cumeeira") mc = eb;
var nc = bc.L; ic = g.barra2022(g.deAnalise(hc, { b: jc.b, h: jc.h, L0y: mc, L0z: mc, L1: g.L1PorBorda(hc.Mz, { cima: 0.5, baixo: nb || Math.min(mc, 2) }), classe: za, perfil: $b }));
}
else if (dc === "CB") { var oc = (va.b / 2) * wa.sc; ic = g.barra2022(g.deAnalise(hc, { b: jc.b, h: jc.h, L0y: oc, L0z: 0.5, L1: g.L1PorBorda(hc.Mz, { cima: 0.5, baixo: nb || oc / 2 }), classe: za, perfil: $b })); }
else if (dc === "BS") { ic = g.barra2022(g.deAnalise(hc, { b: jc.b, h: jc.h, L0y: wa.lpBS || wa.lp, L0z: Ra ? Ra.BS.L0z : wa.lp, L1: Ra ? Ra.BS.L0z : wa.lp, classe: za, perfil: $b })); }
else if (dc === "BI") { ic = g.barra2022(g.deAnalise(hc, { b: jc.b, h: jc.h, L0y: wa.dzBI || wa.dz, L0z: Ra ? Ra.BI.L0z : va.b, L1: Ra ? Ra.BI.L0z : va.b, classe: za, perfil: $b })); }
else if (dc === "PD" || dc === "DG" || dc === "DX" || dc === "DP") { ic = g.barra2022(g.deAnalise(hc, { b: jc.b, h: jc.h, L0y: bc.L, L0z: bc.L, L1: 0.01, classe: za, perfil: $b })); }
if (ic) { _a(dc, ic.eta, bc.id + "@" + hc.x.toFixed(2), Yb.id + " " + _b, ic.governa); Za(dc, ic);
if (wa.tesouraTipo === "fink" && dc === "PD" && ic.lambda) { var pc = Ya.compressaoPD || null, qc = Math.max(ic.lambda[0] || 0, ic.lambda[1] || 0); if (!pc || qc > pc.lambdaMax) Ya.compressaoPD = { barra: bc.id, L0y: bc.L, L0z: bc.L, lambda: ic.lambda.slice(), lambdaMax: qc, limite: 40 * Math.sqrt(12), eta: ic.eta }; }
if (dc === "DG" && ic.lambda) { var rc = Ya.compressaoDG || null, sc = Math.max(ic.lambda[0] || 0, ic.lambda[1] || 0); if (!rc || sc > rc.lambdaMax) Ya.compressaoDG = { barra: bc.id, L0y: bc.L, L0z: bc.L, lambda: ic.lambda.slice(), lambdaRel: ic.lambdaRel ? ic.lambdaRel.slice() : null, lambdaMax: sc, limite: 40 * Math.sqrt(12), eta: ic.eta }; } }
});
});
Object.keys(ac).forEach(function (bc) { var cc = gb[bc], dc = ac[bc], ec = dc[0] * cc.t[0] + dc[1] * cc.t[1] + dc[2] * cc.t[2], fc = Math.sqrt(Math.pow(dc[0] - ec * cc.t[0], 2) + Math.pow(dc[1] - ec * cc.t[1], 2) + Math.pow(dc[2] - ec * cc.t[2], 2)) * Xa; if (fc > hb[cc.g]) hb[cc.g] = fc; if (wa.tesouraTipo === "fink") { var gc = Math.sqrt(dc[0] * dc[0] + dc[1] * dc[1] + dc[2] * dc[2]), hc = gc * Xa; if (hc > ib[cc.g]) ib[cc.g] = hc; if (gc > ib.real[cc.g]) ib.real[cc.g] = gc; } });
xa.apoios.forEach(function (bc) {
var cc = Zb.reacoes[bc.no]; if (!cc) return;
if (bc.grupo === "FRT") { Ya.frt = Math.max(Ya.frt || 0, Math.abs(cc[3])); return; }
if (bc.grupo === "AD") { var dc = Ya.reacoesAssento[bc.no] || (Ya.reacoesAssento[bc.no] = { Nmax: -1e9, Nmin: 1e9, Hmax: 0, mem: bc.mem, x: 0 }); dc.Nmax = Math.max(dc.Nmax, cc[1]); dc.Nmin = Math.min(dc.Nmin, cc[1]); dc.Hmax = Math.max(dc.Hmax, Math.abs(cc[0])); return; }
var ec = Ya.reacoes[bc.no] || (Ya.reacoes[bc.no] = { Nmax: -1e9, Nmin: 1e9, Hmax: 0, Mmax: 0, NminEq: 1e9, HmaxEq: 0, grupo: bc.grupo, mem: bc.mem });
ec.Nmax = Math.max(ec.Nmax, cc[1]); ec.Nmin = Math.min(ec.Nmin, cc[1]); ec.Hmax = Math.max(ec.Hmax, n(cc[0], cc[2])); ec.Mmax = Math.max(ec.Mmax, n(cc[3], cc[5]));
ec.NminEq = Math.min(ec.NminEq, cc[1] * (cc[1] < 0 ? Xa : 1)); ec.HmaxEq = Math.max(ec.HmaxEq, n(cc[0], cc[2]) * Xa);
});
});
if (Ya.frt != null) { var pb = 0; Object.keys(Ya.reacoes).forEach(function (Yb) { pb = Math.max(pb, Ya.reacoes[Yb].Mmax); });
if (Ya.frt > Math.max(0.01 * pb, 0.05)) Ba.push("A4/T2: RECUSADO — o garfo do topo do pilar (apoio fictício FRT) absorve " + Ya.frt.toFixed(2).replace(".", ",") + " kN·m de torção do frechal, mais de 1 % do momento de base (" + pb.toFixed(2).replace(".", ",") + " kN·m), e o modelo não leva esse momento ao pilar nem à ligação CP-4: modelar o garfo como mola de rotação ou prender a torção do frechal por outro meio."); }
if (xa.barras.some(function (Yb) { return Yb.grupo === "TI"; })) { var qb = Math.PI * Math.pow(ra.TI.d, 2) / 4; Ya.grupos.TI = { eta: Ya.tirante.N / (qb * 250e3 / 1.1), onde: "tirante", comb: "ELU", governa: "tração do aço (fy 250 MPa, γ 1,1)" }; Ya.tirante.Nrd = qb * 250e3 / 1.1; }
(function () {
var Yb = f.classe2022(za), Zb = ya("longa").kmod, _b = {}, $b = 0, ac = 0, bc = 0;
function cc(ec) { var fc = i.alfaN(ec); return Math.min(Yb.fc90k * Zb / 1.4 * fc, 0.25 * Yb.fc0k * Zb / 1.4 * fc); }
function dc(ec, fc, gc) { return ec > 0 ? 1.03 * ec / fc / 1000 / cc(gc) : 0; }
Object.keys(Ya.reacoes).forEach(function (ec) { var fc = Ya.reacoes[ec]; if (fc.grupo === "PC") ac = Math.max(ac, fc.Nmax); else $b = Math.max($b, fc.Nmax); });
Object.keys(Ya.reacoesAssento || {}).forEach(function (ec) { bc = Math.max(bc, Ya.reacoesAssento[ec].Nmax); });
if (va.sistema === "tesoura") _b.FR = Math.max(dc($b, ra.BI.b * ra.FR.b, ra.BI.b * 100), dc($b, ra.FR.b * ra.P.b, ra.P.b * 100));
else { _b.CM = dc(ac, ra.CM.b * ra.PC.b, ra.PC.b * 100); _b.FR = dc(bc, 0.20 * ra.FR.b, 20); }
Ya.apoioEta = _b; Object.keys(_b).forEach(function (ec) { if (_b[ec] > 1 + 1e-9) Ya.esbeltez[ec] = { esbelto: true, eixo: "b", lambdaMax: 0, apoio: true }; });
})();
if (wa.tesouraTipo === "fink") {
var rb = ya("curta"), sb = f.classe2022(sa.classe), tb = i.cfg({ kmod: rb.kmod, kmod1: rb.kmod1, kmod2: rb.kmod2, rhok: sb.rhok, k90Tipo: sb.grupo === "dicotiledonea" ? "folhosa" : "conifera" }), ub = h.T2.finkAparar(ua, ra, 0), vb = { DG: Infinity, PD: Infinity };
Ya.finkCabe = {}; Ya.esfBar = jb; Ya.almasRes = ib;
ua.membros.forEach(function (Yb) {
if (Yb.tes !== 0 || (Yb.g !== "DG" && Yb.g !== "PD") || !ub[Yb.id] || !jb[Yb.id]) return;
var Zb = Yb.g, _b = Math.max(jb[Yb.id].NtEq, jb[Yb.id].NcEq, 0.05), $b = i.pinosAxiais(tb, "alma " + Yb.id, _b, 0.001, ra[Zb].b, ra[Zb].h, 0.008, { Lmax: Math.max(0.01, ub[Yb.id].Lpeca / 2) }), ac = !!$b && $b.ok !== false && $b.cabe !== false;
vb[Zb] = Math.min(vb[Zb], ub[Yb.id].Lpeca); if (!Ya.finkCabe[Zb]) Ya.finkCabe[Zb] = { cabe: true, barras: [] };
Ya.finkCabe[Zb].barras.push({ id: Yb.id, cabe: ac, F: _b, Lpeca: ub[Yb.id].Lpeca, n: $b && $b.n, comprimento: $b && $b.comprimento }); if (!ac) Ya.finkCabe[Zb].cabe = false;
});
}
if (Ra) {
var wb = ya("curta"), xb = { BS: (Ya.esf.BS ? Ya.esf.BS.Nc : 0) / 150, BI: (Ya.esf.BI ? Ya.esf.BI.Nc : 0) / 150 }, yb = [], zb = wa.xs.length;
Ta.BS.forEach(function (Yb) { yb.push({ tipo: "no", no: Yb, F: [xb.BS, 0, 0, 0, 0, 0] }); }); Ta.BI.forEach(function (Yb) { yb.push({ tipo: "no", no: Yb, F: [xb.BI, 0, 0, 0, 0, 0] }); });
var Ab = c.analisar({ nos: Sa.nos, barras: Sa.barras, apoios: Sa.apoios, casos: [{ id: "F1D", cargas: yb }] }, { combinacoes: [{ id: "F1D", fatores: { F1D: 1 } }], estacoes: 3, comPCG: false });
if (!Ab.ok) throw new Error("análise (F1d do contraventamento): " + (Ab.motivo || JSON.stringify(Ab.avisos)));
F(Ab.avisos);
var Bb = { FX: 0, FV: 0, T: 0, LBc: 0, LBt: 0 }, Cb = Ab.combinacoes.F1D;
Sa.barras.forEach(function (Yb) {
var Zb = Cb.barras[Yb.id] && Cb.barras[Yb.id].estacoes; if (!Zb) return; var _b = Yb.grupo;
if (_b === "FX" || _b === "FV") Zb.forEach(function ($b) { Bb[_b] = Math.max(Bb[_b], $b.N); });
else if (_b === "DX" || _b === "DV" || _b === "DP") Zb.forEach(function ($b) { var ac = _b === "DX" ? "DXn" : (_b === "DP" ? "DPn" : "DVn"), bc = _b === "DP" ? "DP" : "DX", cc = ra[bc], dc = m({}, $b, { N: Math.abs($b.N) + (kb[Yb.id] || 0) }); Bb[ac] = Math.max(Bb[ac] || 0, dc.N); var ec = g.barra2022(g.deAnalise(dc, { b: cc.b, h: cc.h, L0y: Yb.L, L0z: Yb.L, L1: 0.01, classe: za, perfil: wb })); _a(bc, ec.eta, Yb.id + "@" + $b.x.toFixed(2), "F1d", ec.governa); Za(bc, ec); });
else if (_b === "T" || _b === "CM") Zb.forEach(function ($b) { Bb.T = Math.max(Bb.T, Math.abs($b.N)); });
else if (_b === "LB") Zb.forEach(function ($b) { var ac = ra.LB; Bb.LBc = Math.max(Bb.LBc, Math.max(0, -$b.N)); Bb.LBt = Math.max(Bb.LBt, Math.max(0, $b.N)); var bc = g.barra2022(g.deAnalise($b, { b: ac.b, h: ac.h, L0y: Yb.L, L0z: Yb.L, L1: 0.01, classe: za, perfil: wb })); _a("LB", bc.eta, Yb.id + "@" + $b.x.toFixed(2), "F1d", bc.governa); Za("LB", bc); });
});
Ya.tracoes.fita = Math.max(Ya.tracoes.fita, Bb.FX); Ya.tracoes.vert = Math.max(Ya.tracoes.vert, Bb.FV);
if (ra.LB && (Bb.LBc > 0 || Bb.LBt > 0 || Ya.esf.LB)) { var Db = Ya.esf.LB || (Ya.esf.LB = { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }); Db.Nt = Math.max(Db.Nt, Bb.LBt); Db.Nc = Math.max(Db.Nc, Bb.LBc); Db.NtEq = Math.max(Db.NtEq, Bb.LBt); Db.NcEq = Math.max(Db.NcEq, Bb.LBc); }
if (ra.DX) { var Eb = Ya.esf.DX || (Ya.esf.DX = { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }), Fb = Math.max(Bb.DXn || 0, Bb.DVn || 0); Eb.Nt = Math.max(Eb.Nt, Fb); Eb.Nc = Math.max(Eb.Nc, Fb); Eb.NtEq = Math.max(Eb.NtEq, Fb); Eb.NcEq = Math.max(Eb.NcEq, Fb); }
if (Ya.esf.T) { var Gb = ra.T, Hb = g.barra2022(g.deAnalise({ N: -(Ya.esf.T.Nc + Bb.T), My: 0, Mz: 0, Vy: 0, Vz: 0, T: 0 }, { b: Gb.b, h: Gb.h, L0y: mb, L0z: mb, L1: 0.01, classe: za, perfil: wb })); _a("T", Hb.eta, "T (axial + F1d)", "F1d", Hb.governa); }
if (ra.DP) { var Ib = Ya.esf.DP || (Ya.esf.DP = { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }), Jb = Bb.DPn || 0; Ib.Nt = Math.max(Ib.Nt, Jb); Ib.Nc = Math.max(Ib.Nc, Jb); Ib.NtEq = Math.max(Ib.NtEq, Jb); Ib.NcEq = Math.max(Ib.NcEq, Jb); }
Ya.f90Perp = hb; Ra.F1d = xb; Ra.nTes = zb; Ra.Fd = { BS: 2 / 3 * zb * xb.BS, BI: 2 / 3 * zb * xb.BI }; Ra.maxN = Bb; Ra.sec = { BS: ra.BS, BI: ra.BI, LB: ra.LB };
Ya.contrav = Ra;
}
var Kb = ya("permanente").phi, Lb = e.PSI["Q-cobertura"].psi2, Mb = e.PSI.W.psi1;
var Nb = [{ id: "g", fatores: { G1: 1, G2: 1 } }, { id: "q", fatores: { Q: 1 } }].concat(Fa.filter(function (Yb) { return Yb.tipo === "W"; }).map(function (Yb) { var Zb = {}; Zb[Yb.id] = 1; return { id: "w" + Yb.id, fatores: Zb }; }));
var Ob = c.analisar({ nos: xa.nos, barras: xa.barras, apoios: xa.apoios, casos: Ma.casos }, { combinacoes: Nb, estacoes: 3, comPCG: true }); F(Ob.avisos);
var Pb = {}; xa.nos.forEach(function (Yb) { Pb[Yb.id] = Yb; });
var Qb = function (Yb, Zb) { return Ob.combinacoes[Yb].desloc[Zb] || [0, 0, 0]; }, Rb = {}, Sb = {};
function Tb(Yb) { var Zb = Qb("g", Yb), _b = Qb("q", Yb); return [0, 1, 2].map(function ($b) { return Zb[$b] * (1 + Kb) + _b[$b] * (1 + Lb * Kb); }); }
function Ub(Yb, Zb, _b, $b, ac) { var bc = _b / $b; if (!Rb[Yb] || bc > Rb[Yb].eta) Rb[Yb] = m({ mm: Math.round(_b * 1e5) / 100, limite_mm: Math.round($b * 1e5) / 100, eta: bc, grupo: Zb }, ac || {}); Sb[Zb] = Math.max(Sb[Zb] || 0, bc); }
var Vb = function (Yb) { if (Yb.g === "FR" && wa.pilaresX && wa.pilaresX.length > 1) return wa.pilaresX; return va.sistema === "tesoura" ? wa.xs : (Yb.g === "CM" ? [0, va.a].concat(xa.barras.filter(function (Zb) { return Zb.grupo === "PC"; }).map(function (Zb) { return Zb.mem.p0[0]; })) : wa.xs); };
var Wb = {}; xa.barras.forEach(function (Yb) { if (Yb.grupo !== "AD") (Wb[Yb.m] = Wb[Yb.m] || []).push(Yb); });
ua.membros.forEach(function (Yb) {
if (Yb.tracao || ["P", "PO", "PC", "PD", "DG", "DX", "DV", "DP"].indexOf(Yb.g) >= 0) return;
var Zb = Wb[Yb.id] || []; if (!Zb.length) return;
var _b = [], $b = {}; Zb.forEach(function (zc) { [zc.i, zc.j].forEach(function (Ac) { if (!$b[Ac]) { $b[Ac] = 1; _b.push(Ac); } }); });
var ac = Math.abs(Yb.p1[0] - Yb.p0[0]) > 0.9 * P(Yb.p0, Yb.p1) ? 0 : (Yb.g === "BI" ? 1 : 1), bc = function (zc) { return ac === 0 ? Pb[zc].x + va.origem.x : Pb[zc].z + va.origem.y; };
var cc = Yb.g === "BI" ? [0, va.b] : (Yb.g === "BS" || Yb.g === "CB" ? [] : Vb(Yb)), dc = (Yb.g === "BI") ? va.b : (Yb.g === "FR" ? ob : mb);
if (Yb.g === "CM" && va.sistema === "cumeeira") dc = eb;
if (Yb.g === "BS" || Yb.g === "CB") {
var ec = function (zc) { return Pb[zc].z + va.origem.y; }, fc = _b.filter(function (zc) { return ec(zc) < -1e-6 || ec(zc) > va.b + 1e-6; });
var gc = _b.filter(function (zc) { return Math.abs(ec(zc)) < 1e-6 || Math.abs(ec(zc) - va.b) < 1e-6; })[0], hc = _b.filter(function (zc) { return Math.abs(ec(zc) - va.b / 2) < 1e-6; })[0];
if (fc.length && gc) { var ic = Tb(fc[0]), jc = Tb(gc), kc = Math.sqrt(Math.pow(ic[0] - jc[0], 2) + Math.pow(ic[1] - jc[1], 2) + Math.pow(ic[2] - jc[2], 2)), lc = Math.abs(ec(fc[0]) - ec(gc)) * wa.sc; Ub("balanco" + Yb.g, Yb.g, kc, lc / sa.limBalanco); }
if (gc && hc) { var mc = Tb(gc), nc = Tb(hc); _b.forEach(function (zc) { var Ac = ec(zc); if (Ac < -1e-6 || Ac > va.b + 1e-6 || zc === gc || zc === hc) return; var Bc = (Ac - ec(gc)) / (ec(hc) - ec(gc)), Cc = Tb(zc), Dc = [0, 1, 2].map(function (Ec) { return Cc[Ec] - (mc[Ec] + (nc[Ec] - mc[Ec]) * Bc); }); Ub("vao" + Yb.g, Yb.g, Math.sqrt(Dc[0] * Dc[0] + Dc[1] * Dc[1] + Dc[2] * Dc[2]), (va.b / 2) * wa.sc / sa.limVao); }); }
return;
}
var oc = cc.slice().sort(function (zc, Ac) { return zc - Ac; }); if (Yb.g !== "BI") { }
for (var pc = 0; pc + 1 < oc.length; pc++) {
var qc = oc[pc], rc = oc[pc + 1], sc = _b.filter(function (zc) { return Math.abs(bc(zc) - qc) < 1e-6; })[0], tc = _b.filter(function (zc) { return Math.abs(bc(zc) - rc) < 1e-6; })[0]; if (!sc || !tc) continue;
var uc = Tb(sc), vc = Tb(tc);
_b.forEach(function (zc) { var Ac = bc(zc); if (Ac <= qc + 1e-6 || Ac >= rc - 1e-6) return; var Bc = (Ac - qc) / (rc - qc), Cc = Tb(zc), Dc = [0, 1, 2].map(function (Ec) { return Cc[Ec] - (uc[Ec] + (vc[Ec] - uc[Ec]) * Bc); }); Ub("vao" + Yb.g, Yb.g, Math.sqrt(Dc[0] * Dc[0] + Dc[1] * Dc[1] + Dc[2] * Dc[2]), (rc - qc) / sa.limVao, { onde: Yb.id }); });
}
if (Yb.g === "T" || Yb.g === "CM" || Yb.g === "FR") {
var wc = Math.min.apply(null, _b.map(bc)), xc = Math.max.apply(null, _b.map(bc)), yc = [[wc, oc[0]], [xc, oc[oc.length - 1]]];
yc.forEach(function (zc) { if (Math.abs(zc[0] - zc[1]) < 0.05) return; var Ac = _b.filter(function (Ec) { return Math.abs(bc(Ec) - zc[0]) < 1e-6; })[0], Bc = _b.filter(function (Ec) { return Math.abs(bc(Ec) - zc[1]) < 1e-6; })[0]; if (!Ac || !Bc) return; var Cc = Tb(Ac), Dc = Tb(Bc); Ub("balanco" + Yb.g, Yb.g, Math.sqrt(Math.pow(Cc[0] - Dc[0], 2) + Math.pow(Cc[1] - Dc[1], 2) + Math.pow(Cc[2] - Dc[2], 2)), Math.abs(zc[0] - zc[1]) / sa.limBalanco); });
}
});
var Xb = 0; xa.barras.forEach(function (Yb) { if (Yb.grupo !== "P" && Yb.grupo !== "PO" && Yb.grupo !== "PC") return; var Zb = Yb.j, _b = Math.abs(Yb.mem.p1[2] - Yb.mem.p0[2]); Fa.filter(function ($b) { return $b.tipo === "W"; }).forEach(function ($b) { var ac = Qb("w" + $b.id, Zb); Xb = Math.max(Xb, Mb * n(ac[0], ac[2]) / (_b / 300)); }); });
Sb.P = Math.max(Sb.P || 0, Xb); Rb.topoPilarVentoFreq_H300 = { eta: Xb, grupo: "P" };
Ya.flechasMm = Rb; Ya.flechas = Sb; Ya.phi = Kb; Ya.QCOB = Ca; Ya.G2 = Da; Ya.vento = { v0: Ea.v0, q: Ea.q, vk: Ea.vk }; Ya.casosVento = Ea.casos.map(function (Yb) { return Yb.id; });
Ya.secoes = JSON.parse(JSON.stringify(ra)); Ya.modelo = xa; Ya.geometria = { info: { nH: wa.nH, nCol: wa.nCol, dz: wa.dz, lp: wa.lp }, sistema: va.sistema };
Ya.excepcionais = La.filter(function (Yb) { return /^EXC_/.test(Yb.id); }).map(function (Yb) { return Yb.id; }); Ya.dominante = { DCPI: d.casoAberturaDominante(Ea.q) };
Object.defineProperty(Ya, "_casos", { value: Fa, enumerable: false });
Ya.cargasTotais = Ia; Ya.reacaoAssento = Ga; Ya.tipologia = "T2"; Ya.ventoGeometria = Ea.geometria; Ya.avisosAnalise = Na.avisos; Ya.reacaoGov = null;
Ya.avisos.push("T2: não modelados (declarado): vergas de vidro e caibros secundários; travamento inferior das terças/caibros adotado " + (nb ? nb + " m" : "= vão (a favor)") + ".");
return Ya;
}
function ga(qa, ra) {
var sa = {}; Object.keys(qa.grupos).forEach(function (ta) { sa[ta] = Math.max(qa.grupos[ta].eta, (qa.flechas && qa.flechas[ta]) || 0); });
Object.keys(qa.flechas || {}).forEach(function (ta) { if (sa[ta] == null) sa[ta] = qa.flechas[ta]; });
Object.keys(qa.apoioEta || {}).forEach(function (ta) { sa[ta] = Math.max(sa[ta] || 0, qa.apoioEta[ta]); });
if (qa.finkCabe) { ["DG", "PD"].forEach(function (ta) { if (ra[ta] && qa.finkCabe[ta] && qa.finkCabe[ta].cabe === false) sa[ta] = Math.max(sa[ta] || 0, 1.01); }); }
if (qa.contrav && qa.contrav.slip) { ["DX", "DP"].forEach(function (ta) { if (ra[ta] && qa.contrav.slip[ta] && qa.contrav.slip[ta].cabe === false) sa[ta] = Math.max(sa[ta] || 0, 1.01); }); }
if (qa.contrav) { if (ra.DP) sa.DP = Math.max(sa.DP || 0, qa.contrav.razao); if (ra.DX) sa.DX = Math.max(sa.DX || 0, qa.contrav.razao); if (!ra.DP && !ra.DX && ra.FT) sa.FT = qa.contrav.razao; }
return sa;
}
function ha(qa, ra, sa, ta) {
var ua = qa.limites[sa] || { hMax: 0.5, bMax: 0.25 }, va = ra[sa], wa = qa.passo.altura, xa = qa.passo.largura;
if (sa === "FT") { var ya = -1; S.forEach(function (Ba, Ca) { if (Math.abs(Ba[0] - va.b) < 1e-9 && Math.abs(Ba[1] - va.e) < 1e-9) ya = Ca; }); if (ya < 0) { for (ya = 0; ya < S.length - 1 && S[ya][0] * S[ya][1] <= va.b * va.e + 1e-12; ya++); ya--; } if (ya + 1 < S.length && !(ua.bMax && S[ya + 1][0] > ua.bMax + 1e-9)) { va.b = S[ya + 1][0]; va.e = S[ya + 1][1]; return true; } return false; }
if (sa === "TI") { var za = R.indexOf(va.d); if (za >= 0 && za + 1 < R.length) { va.d = R[za + 1]; return true; } return false; }
if (sa === "P" || sa === "PO" || sa === "PC") { if (va.b + xa <= ua.bMax + 1e-9) { va.b = p(va.b + xa); va.h = va.b; return true; } return false; }
if ((sa === "DX" || sa === "DP") && ta && ta.contrav && ta.contrav.slip && ta.contrav.slip[sa] && ta.contrav.razao > 1 + 1e-9 && ta.contrav.slip[sa].cabe !== false && (va.nMin || 0) < 16) { va.nMin = Math.max(va.nMin || 0, ta.contrav.slip[sa].n) + 2; return true; }
var Aa = ta && ta.esbeltez && ta.esbeltez[sa];
if (!(Aa && Aa.eixo === "b") && va.h + wa <= ua.hMax + 1e-9) { va.h = p(va.h + wa); return true; }
if (va.b + xa <= ua.bMax + 1e-9) { va.b = p(va.b + xa); return true; }
return false;
}
function ia(qa, ra, sa) {
sa = sa || {}; var ta = JSON.parse(JSON.stringify(ra)), ua = [], va, wa, xa, ya, za, Aa;
if (!ta.LB) ta.LB = { b: 0.10, h: 0.10 }; if (!ta.RP) ta.RP = { b: 0.05, h: 0.05 }; var Ba = h.T2.parametros(qa.params).contraventamento; if (!ta.FT) ta.FT = { b: Ba.fita.b, e: Ba.fita.e }; if (Ba.tipo !== "fita" && !ta.DX) ta.DX = { b: 0.08, h: 0.12 }; if (Ba.tipo !== "fita" && !qa.params.vedacaoRigida && !ta.DP) ta.DP = { b: 0.12, h: 0.12 };
for (va = 0; va < (sa.maxIter || 30); va++) {
try { wa = fa(qa, ta); } catch (Da) {
if (!/instável|mecanismo/.test(String(Da.message)) || va >= 12) throw Da;
var Ca = false; Object.keys(ta).forEach(function (Ea) { if (ha(qa._pad2 || T(qa), ta, Ea)) Ca = true; });
if (!Ca) throw Da; ua.push({ it: va, sec: JSON.parse(JSON.stringify(ta)), instavel: String(Da.message).slice(0, 120) }); continue;
}
Aa = qa._pad2; xa = ga(wa, ta); ua.push({ it: va, sec: JSON.parse(JSON.stringify(ta)), pior: xa });
if (sa.aoIterar) sa.aoIterar(va, ta, xa);
ya = Object.keys(xa).filter(function (Da) { return xa[Da] > 1 && ta[Da]; });
if (!ya.length) return { secoes: ta, resultado: wa, historico: ua, semSolucao: false, pior: xa };
za = false; ya.sort(function (Da, Ea) { return xa[Ea] - xa[Da]; }).forEach(function (Da) { if (ha(Aa, ta, Da, wa)) za = true; });
if (!za) return { secoes: ta, resultado: wa, historico: ua, semSolucao: true, pior: xa };
}
return { secoes: ta, resultado: wa, historico: ua, semSolucao: true, pior: xa, motivo: "limite de iterações" };
}
function ja(qa, ra, sa) {
var ta = f.classe2022(qa._pad2.classe), ua = t(qa._pad2)("curta"), va = {}, wa = { porGrupo: {} }, xa = null, ya = Math.abs(qa._pad2.params.peDireito);
Object.keys(ra.reacoes).forEach(function (Ba) { var Ca = ra.reacoes[Ba], Da = va[Ca.grupo] || (va[Ca.grupo] = { Nmax: -1e9, Nmin: 1e9, Hmax: 0, Mmax: 0, grupo: Ca.grupo }); Da.Nmax = Math.max(Da.Nmax, Ca.Nmax); Da.Nmin = Math.min(Da.Nmin, Ca.Nmin); Da.Hmax = Math.max(Da.Hmax, Ca.Hmax); Da.Mmax = Math.max(Da.Mmax, Ca.Mmax); });
Object.keys(va).forEach(function (Ba) {
var Ca = va[Ba], Da = sa[Ba], Ea = { secoes: { T: { b: 0.1, h: 0.2 }, V: { b: 0.2 }, VG: { b: 0.1, h: 0.2 }, P: { forma: "quadrado", b: Da.b, h: Da.h } }, reacoes: { B0: { Nmax: Ca.Nmax, Nmin: Ca.Nmin, Hmax: Ca.Hmax, Mmax: Ca.Mmax } },
lig: { tercaV: { Tmax: 0.1, Cmax: 0.1, Hmax: 0.1 }, pilarTopo: { Tmax: 0.1, Cmax: 0, Hmax: 0.1 }, escora: { Nmax: 0.1 }, bloqueador: { Nmax: 0.1 }, verga: { Vmax: 0.1, Vy: 0.1, Vz: 0.1, Nmax: 0.1 }, pendural: 0.1 }, fitaNmax: 0.1, hV: 0.3, cfg: { kmod: ra.kmodRef, rhok: ta.rhok, k90Tipo: "conifera" } };
Ea.KthetaMin = (Math.PI / 3) * Math.tan(Math.PI / 3) * (ta.Ec0m * 1e3 * Da.b * Math.pow(Da.h, 3) / 12) / ya;
var Fa = i.pacoteT1(Ea); wa.porGrupo[Ba] = { LG: Fa, Ktheta: Fa.rigidezBase ? Fa.rigidezBase.Ktheta : null, pilar: Ca };
if (!xa || Ca.Mmax > va[xa].Mmax) xa = Ba;
});
var za = wa.porGrupo[xa], Aa = za.LG;
Object.keys(wa.porGrupo).forEach(function (Ba) { if (Ba === xa) return; var Ca = wa.porGrupo[Ba].LG; (Ca.verificacoes || []).forEach(function (Da) { if (/^base/.test(Da.nome)) Aa.verificacoes.push({ nome: Da.nome + "[" + Ba + "]", eta: Da.eta, ok: Da.ok }); }); if (Ca.ok === false) Aa.ok = false; });
return { LG: Aa, Ktheta: za.Ktheta, pilar: va[xa], grupoGov: xa, porGrupo: wa.porGrupo };
}
function ka(qa) {
var ra = h.T2.geometria(qa), sa = qa.b / 2, ta = 0, ua = 0;
ra.membros.forEach(function (va) {
if (va.g !== "DG") return;
var wa = va.p0[2] > va.p1[2] ? va.p0 : va.p1, xa = wa === va.p0 ? va.p1 : va.p0, ya = xa[1] - wa[1], za = xa[2] - wa[2], Aa = Math.sqrt(ya * ya + za * za) || 1;
var Ba = wa[1] < sa ? 1 : -1, Ca = Ba, Da = qa.incl, Ea = Math.sqrt(Ca * Ca + Da * Da);
ta = Math.max(ta, Math.acos(Math.min(1, Math.abs(ya * Ca + za * Da) / (Aa * Ea))));
ua = Math.max(ua, Math.acos(Math.min(1, Math.abs(ya) / Aa)));
});
return { betaBS: ta, betaBI: ua };
}
function la(qa, ra) {
var sa = h.T2.geometria(qa), ta = qa.b / 2, ua = { DG: { BS: 0, BI: 0 }, PD: { BS: 0, BI: 0 }, Lpeca: { DG: Infinity, PD: Infinity } }, va = ra ? h.T2.finkAparar(sa, ra, 0) : null;
sa.membros.forEach(function (wa) {
if (wa.g !== "DG" && wa.g !== "PD") return;
var xa = wa.p0[2] > wa.p1[2] ? wa.p0 : wa.p1, ya = xa === wa.p0 ? wa.p1 : wa.p0, za = ya[1] - xa[1], Aa = ya[2] - xa[2], Ba = Math.sqrt(za * za + Aa * Aa) || 1, Ca = ya[1] < ta ? 1 : -1, Da = Ca, Ea = qa.incl, Fa = Math.sqrt(Da * Da + Ea * Ea);
ua[wa.g].BS = Math.max(ua[wa.g].BS, Math.acos(Math.min(1, Math.abs(za * Da + Aa * Ea) / (Ba * Fa))));
ua[wa.g].BI = Math.max(ua[wa.g].BI, Math.acos(Math.min(1, Math.abs(za) / Ba)));
if (va && wa.tes === 0 && va[wa.id]) ua.Lpeca[wa.g] = Math.min(ua.Lpeca[wa.g], va[wa.id].Lpeca);
if (va && wa.tes === 0 && va[wa.id]) { var Ga = va[wa.id][wa.p0[2] > wa.p1[2] ? "p1" : "p0"], Ha = ya[1], Ia = Ga[1] - Ha; ua.tipoBI = ua.tipoBI || { xE: 0, xT: 0 }; if (wa.g === "DG" && Ia < ua.tipoBI.xE) ua.tipoBI.xE = Ia; if (wa.g === "PD" && Ia > ua.tipoBI.xT) ua.tipoBI.xT = Ia; }
});
return ua;
}
function ma(qa, ra) { var sa = h.T2.geometria(qa), ta = h.T2.finkAparar(sa, ra, 0), ua = {}; sa.membros.forEach(function (va) { if (va.tes === 0 && ta[va.id]) ua[va.id] = { g: va.g, Lpeca: ta[va.id].Lpeca, Leixo: ta[va.id].Leixo }; }); return ua; }
function na(qa, ra, sa) {
var ta = f.classe2022(qa.classe), ua = {}, va = { Nmax: -1e9, Nmin: 1e9, Hmax: 0 };
Object.keys(sa.reacoes).forEach(function (Ba) { var Ca = sa.reacoes[Ba], Da = Ca.grupo === "PO" ? "P" : Ca.grupo, Ea = ua[Da] || (ua[Da] = { Nmax: -1e9, Nmin: 1e9, Hmax: 0, NminEq: 1e9, HmaxEq: 0 }); Ea.Nmax = Math.max(Ea.Nmax, Ca.Nmax); Ea.Nmin = Math.min(Ea.Nmin, Ca.Nmin); Ea.Hmax = Math.max(Ea.Hmax, Ca.Hmax); Ea.NminEq = Math.min(Ea.NminEq, Ca.NminEq); Ea.HmaxEq = Math.max(Ea.HmaxEq, Ca.HmaxEq); });
Object.keys(sa.reacoesAssento || {}).forEach(function (Ba) { var Ca = sa.reacoesAssento[Ba]; va.Nmax = Math.max(va.Nmax, Ca.Nmax); va.Nmin = Math.min(va.Nmin, Ca.Nmin); va.Hmax = Math.max(va.Hmax, Ca.Hmax); });
if (!ua.P) ua.P = { Nmax: 0, Nmin: 0, Hmax: 0, NminEq: 0, HmaxEq: 0 };
var wa = { kmod: sa.kmodRef, kmod1: sa.kmod1Ref, kmod2: sa.kmod2Ref, rhok: ta.rhok, k90Tipo: ta.grupo === "dicotiledonea" ? "folhosa" : "conifera" };
var xa = Math.abs(qa.params.peDireito), ya = {}; ["P", "PO", "PC"].forEach(function (Ba) { if (ra[Ba]) ya[Ba === "PO" ? "P" : Ba] = Math.max(ya[Ba === "PO" ? "P" : Ba] || 0, ra[Ba].b * ra[Ba].h * (Ba === "PC" ? xa + (qa.params.b / 2) * qa.params.incl : xa) * qa.pesoMLC); });
var za = null;
if (qa.params.sistema === "tesoura" && qa.params.tesoura && qa.params.tesoura.tipo === "howe") za = ka(qa.params);
var Aa = null;
if (qa.params.sistema === "tesoura" && qa.params.tesoura && qa.params.tesoura.tipo === "fink") { Aa = la(qa.params, ra); Aa.tipoBI = Aa.tipoBI ? { xE: Aa.tipoBI.xE || -0.05, xT: Aa.tipoBI.xT || 0.05 } : null; Aa.almasRes = sa.almasRes || null; Aa.esfBar = sa.esfBar || null; Aa.pecaBarra = ma(qa.params, ra); }
return i.pacoteT2({ howe: za, fink: Aa, sistema: qa.params.sistema, pesoPilar: ya, secoes: ra, cfg: wa, esf: sa.esf, reacoes: ua, assento: va, incl: qa.params.incl, fita: { N: Math.max(ra.FT ? sa.tracoes.fita : 0, sa.tracoes.parede, ra.FT ? (sa.tracoes.vert || 0) : 0), b: ra.FT ? ra.FT.b : 0.06, e: ra.FT ? ra.FT.e : 0.002 }, contrav: sa.contrav || null, f90Perp: sa.f90Perp || null, mat: { fc90k: ta.fc90k, fc0k: ta.fc0k, kmod90: t(qa)("longa").kmod } });
}
function oa(qa, ra, sa) {
sa = sa || {};
var ta = qa.krBase != null ? qa.krBase : (sa.kr0 || 8000), ua = null, va = [], wa, xa, ya, za = false;
for (ya = 0; ya < (sa.voltasBase || 3); ya++) {
qa._krBase = ua || ta; wa = ia(qa, ya ? wa.secoes : ra, sa); xa = ja(qa, wa.resultado, wa.secoes);
va.push({ krUsado: ua ? JSON.parse(JSON.stringify(ua)) : ta, Ktheta: xa.Ktheta, porGrupo: Object.keys(xa.porGrupo).reduce(function (Ia, Ja) { Ia[Ja] = xa.porGrupo[Ja].Ktheta; return Ia; }, {}) });
if (qa.krBase != null) { za = true; break; }
var Aa = {}, Ba = true; Object.keys(xa.porGrupo).forEach(function (Ia) { var Ja = ua && ua[Ia] != null ? ua[Ia] : ta, Ka = xa.porGrupo[Ia].Ktheta; if (Ka && Math.abs(Ka - Ja) / Ja >= 0.12) Ba = false; Aa[Ia] = !Ka ? Ja : (Math.min(Ja, Ka) === Ja ? 0.5 * (Ja + Ka) : Ka); });
if (Ba) { za = true; break; }
ua = Aa;
}
var Ca = xa.grupoGov, Da = ua && ua[Ca] != null ? ua[Ca] : ta, Ea = { auto: qa.krBase == null, krBase: Da, Ktheta: xa.Ktheta, convergiu: za, voltas: va, porGrupo: Object.keys(xa.porGrupo).reduce(function (Ia, Ja) { Ia[Ja] = { krBase: ua && ua[Ja] != null ? ua[Ja] : ta, Ktheta: xa.porGrupo[Ja].Ktheta }; return Ia; }, {}) };
if (!za) wa.resultado.avisos.push("N6/T2: a rigidez da base não convergiu em " + va.length + " voltas (krBase usado " + Math.round(Da) + " × Kθ da ligação " + Math.round(xa.Ktheta) + " kN·m/rad, grupo " + Ca + ") — conferir.");
qa._krBase = null;
var Fa = qa._pad2, Ga = h.T2.fonte(Fa.params, wa.secoes, { classe: Fa.classe });
var Ha = { secoes: wa.secoes, resultado: wa.resultado, historico: wa.historico, semSolucao: wa.semSolucao, pior: wa.pior, ligacoes: xa.LG, rigidezBase: Ea, fonte: { pecas: Ga.pecas, volume_por_material_m3: h.volumePorMaterial(Ga.pecas) }, tipologia: "T2" };
Ha.ligacoesT2 = na(Fa, wa.secoes, wa.resultado);
if (k && k.auditarT2 && sa.auditor !== false) Ha.auditoria = k.auditarT2({ pecas: Ga.pecas, params: Fa.params, ligacoes: xa.LG, ligacoesT2: Ha.ligacoesT2, dim: { semSolucao: wa.semSolucao, pior: wa.pior } });
return Ha;
}
var pa = { _pressaoTeto: z, _modeloSemFalha: F, _torcao: C, _t2Orient: V, _t2Torcao: _, _ventoGeometria: w, rodar: G, dimensionar: J, projetoComBase: L, projetoCompleto: N, projetarT1: O, projetarT2: oa, rodarT2: fa, dimensionarT2: ia, pacoteLigacoes: K, padrao: q, crescer: H, piorPorGrupo: I };
if (typeof module !== "undefined" && module.exports) module.exports = pa;
else a.MadDimensionar2 = pa;
})(typeof window !== "undefined" ? window : this);
