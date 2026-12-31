/*RA:c554211c8c13a9a798511cee6d1333e6:fb382a29f195e401b126b913d7abf4c2*/
(function (a) {
"use strict";
function b(jb, kb) {
if (a[jb]) return a[jb];
if (typeof require === "function") { try { return require(kb); } catch (lb) {} }
return null;
}
function c(jb, kb) { if (jb == null || jb === "") return kb; var lb = Number(jb); return isFinite(lb) ? lb : kb; }
function d(jb) { return typeof jb === "number" && isFinite(jb); }
function e(jb) { return Array.isArray(jb) ? jb : []; }
function f(jb) { return jb == null ? "" : String(jb); }
function g(jb) { return Math.round(jb * 10000) / 10000; }
function h(jb) { return Math.round(jb * 1e6) / 1e6; }
function i(jb) { return jb == null ? jb : JSON.parse(JSON.stringify(jb)); }
function j(jb, kb) { return (Math.round(jb * Math.pow(10, kb == null ? 2 : kb)) / Math.pow(10, kb == null ? 2 : kb)).toFixed(kb == null ? 2 : kb).replace(".", ","); }
function k() { return b("BimTelhado", "./bimtelhado.js"); }
function l() { return b("MetalCriar", "./metalcriar.js"); }
function m() { return b("PerfisAco", "./perfisaco.js"); }
function n() { return b("BimArq", "./bimarq.js"); }
function o() { return b("BimCobertura", "./bimcobertura.js"); }
var p = "Nibra — Catálogo MWF p. 5–10 (madeira serrada, medidas brutas, lidas em cm) e Catálogo Pro p. 5 (sarrafo 5×5)";
var q = [
{ id: "5x5", b: 0.05, h: 0.05 }, { id: "5x10", b: 0.05, h: 0.10 }, { id: "5x15", b: 0.05, h: 0.15 }, { id: "5x30", b: 0.05, h: 0.30 },
{ id: "6x12", b: 0.06, h: 0.12 }, { id: "8x8", b: 0.08, h: 0.08 }, { id: "8x16", b: 0.08, h: 0.16 }, { id: "10x20", b: 0.10, h: 0.20 },
{ id: "15x15", b: 0.15, h: 0.15 }, { id: "20x20", b: 0.20, h: 0.20 }
];
function r(jb) { for (var kb = 0; kb < q.length; kb++) if (q[kb].id === String(jb)) return q[kb]; return null; }
var s = {
aco: { perfilTerca: "Ue 150 x 60 x 20 x 3,00", perfilViga: "W250X25.3", perfilPilar: "W200X15", vaoTerca: 3.5 },
madeira: { secaoTerca: "6x12", secaoViga: "8x16", secaoPontalete: "8x8", vaoTerca: 2.5, espPontalete: 2.0 },
balancoBeiralComCalha: 0.20, balancoBeiralSemCalha: 0.30, balancoBeiralSemDado: 0.25, balancoAlto: 0.10,
ext: 0.10, insetViga: 0.10, tolApoio: 0.10, distPonta: 0.75, alcanceApoio: 0.7, calcoMax: 0.05
};
function t(jb) { return [jb.x, jb.z]; }
function u(jb, kb) { var lb = jb[0] - kb[0], mb = jb[1] - kb[1]; return Math.sqrt(lb * lb + mb * mb); }
function v(jb, kb, lb, mb) {
var nb = [], ob = jb.length, pb;
for (pb = 0; pb < ob; pb++) {
var qb = jb[pb], rb = jb[(pb + 1) % ob], sb = lb[0] * qb[0] + lb[1] * qb[1], tb = lb[0] * rb[0] + lb[1] * rb[1];
if ((sb < kb) === (tb < kb)) continue;
var ub = (kb - sb) / (tb - sb), vb = qb[0] + ub * (rb[0] - qb[0]), wb = qb[1] + ub * (rb[1] - qb[1]);
nb.push(mb[0] * vb + mb[1] * wb);
}
nb.sort(function (yb, zb) { return yb - zb; });
var xb = []; for (pb = 0; pb + 1 < nb.length; pb += 2) if (nb[pb + 1] - nb[pb] > 1e-6) xb.push([nb[pb], nb[pb + 1]]);
return xb;
}
function w(jb, kb, lb, mb) {
var nb = [], ob = jb.length, pb;
for (pb = 0; pb < ob; pb++) {
var qb = jb[pb], rb = jb[(pb + 1) % ob], sb = mb[0] * qb[0] + mb[1] * qb[1], tb = mb[0] * rb[0] + mb[1] * rb[1];
if ((sb < kb) === (tb < kb)) continue;
var ub = (kb - sb) / (tb - sb), vb = qb[0] + ub * (rb[0] - qb[0]), wb = qb[1] + ub * (rb[1] - qb[1]);
nb.push(lb[0] * vb + lb[1] * wb);
}
nb.sort(function (yb, zb) { return yb - zb; });
var xb = []; for (pb = 0; pb + 1 < nb.length; pb += 2) if (nb[pb + 1] - nb[pb] > 1e-6) xb.push([nb[pb], nb[pb + 1]]);
return xb;
}
function x(jb, kb, lb, mb) { return [jb * lb[0] + kb * mb[0], jb * lb[1] + kb * mb[1]]; }
function y(jb) {
var kb = [];
e(jb && jb.caixas).forEach(function (lb) {
if (!lb || lb.tipo !== "parede") return;
var mb = c(lb.rotY, 0), nb = Math.cos(mb), ob = -Math.sin(mb);
var pb = { id: lb.id, e: c(lb.espessura, 0.15), topo: c(lb.cy, 0) + c(lb.altura, 0) / 2, base: c(lb.cy, 0) - c(lb.altura, 0) / 2,
modo: lb.anexarTelhado === "sim" || lb.anexarTelhado === "nao" ? lb.anexarTelhado : "auto" };
var qb = lb.arco ? b("BimCurva", "./bimcurva.js") : null, rb = qb && qb.modelo ? qb.modelo(lb) : null;
if (rb && rb.ok && rb.arco && rb.L > 0.05) {
var sb = Math.max(2, Math.min(48, Math.ceil(rb.L / 0.4))), tb;
for (tb = 0; tb < sb; tb++) {
var ub = rb.pt(-rb.L / 2 + rb.L * tb / sb, 0), vb = rb.pt(-rb.L / 2 + rb.L * (tb + 1) / sb, 0), wb = vb[0] - ub[0], xb = vb[1] - ub[1], yb = Math.sqrt(wb * wb + xb * xb);
if (!(yb > 1e-6)) continue;
kb.push({ id: pb.id, cx: (ub[0] + vb[0]) / 2, cz: (ub[1] + vb[1]) / 2, ux: wb / yb, uz: xb / yb, L: yb, e: pb.e, topo: pb.topo, base: pb.base, modo: pb.modo, arco: true });
}
return;
}
kb.push({ id: pb.id, cx: c(lb.cx, 0), cz: c(lb.cz, 0), ux: nb, uz: ob, L: c(lb.comprimento, 0), e: pb.e, topo: pb.topo, base: pb.base, modo: pb.modo });
});
return kb;
}
function z(jb, kb, lb, mb) {
var nb = kb[0] - jb[0], ob = kb[1] - jb[1], pb = Math.sqrt(nb * nb + ob * ob); if (!(pb > 1e-9)) return null;
function qb(Db) { var Eb = Db[0] - lb.cx, Fb = Db[1] - lb.cz; return [Eb * lb.ux + Fb * lb.uz, -Eb * lb.uz + Fb * lb.ux]; }
var rb = qb(jb), sb = qb(kb), tb = 0, ub = 1, vb, wb = [lb.L / 2 + mb, lb.e / 2 + mb];
for (vb = 0; vb < 2; vb++) {
var xb = rb[vb], yb = sb[vb] - rb[vb];
if (Math.abs(yb) < 1e-12) { if (Math.abs(xb) > wb[vb]) return null; continue; }
var zb = (-wb[vb] - xb) / yb, Ab = (wb[vb] - xb) / yb, Bb = Math.min(zb, Ab), Cb = Math.max(zb, Ab);
tb = Math.max(tb, Bb); ub = Math.min(ub, Cb);
if (tb > ub) return null;
}
return [tb * pb, ub * pb];
}
function A(jb) {
var kb = m(), lb = kb && kb.obter ? kb.obter(jb) : null; if (!lb) return null;
var mb = lb.forma === "frio" ? lb.bw : (lb.d != null ? lb.d : (lb.h != null ? lb.h : null));
return mb != null ? mb / 1000 : null;
}
function B(jb) { var kb = m(), lb = kb && kb.obter ? kb.obter(jb) : null; return lb && d(lb.massa) ? lb.massa : null; }
function C(jb, kb, lb) {
lb = lb || {};
var mb = k(), nb = null;
e(jb && jb.telhados).forEach(function (cc) { if (String(cc.id) === String(kb)) nb = cc; });
if (!mb) return { ok: false, motivo: "O motor do telhado (js/bimtelhado.js) não carregou." };
if (!nb) return { ok: false, motivo: "Telhado não encontrado: " + kb };
if (!nb.ok) return { ok: false, motivo: "O telhado não fechou (ver os avisos dele): sem estrutura." };
if (nb.modo !== "perimetro") return { ok: false, motivo: "A estrutura automática é do telhado por perímetro." };
if (nb.modelo && !lb.mesmoComModelo) return { ok: false, motivo: "Este telhado já tem a estrutura do modelo \"" + (Y[nb.modelo] ? Y[nb.modelo].rotulo : nb.modelo) + "\" (Cobertura › Cobertura › Telhado completo). Para usar esta estrutura avulsa, escolha \"Sem estrutura\" no modelo antes." };
var ob = mb.telha(nb.tipoId), pb = [], qb = [];
var rb = lb.material === "aco" || lb.material === "madeira" ? lb.material : (ob && ob.familia === "sanduiche" ? "aco" : "madeira");
var sb = d(Number(lb.vaoTelha)) ? Number(lb.vaoTelha) : (ob ? ob.vaoMaxEntreApoios : null);
if (ob && ob.vaoMaxPorAco && d(Number(lb.acoMm))) { var tb = ob.vaoMaxPorAco[Number(lb.acoMm).toFixed(2)]; if (d(tb)) sb = tb; }
if (!d(sb) || !(sb > 0.2)) return { ok: false, motivo: "O vão máximo entre apoios desta telha NÃO está verificado (" + (ob ? ob.vaoFonte : "tipo sem dados de catálogo") + "). Informe `vaoTelha` com a fonte do fabricante." };
if (ob) qb.push("vão máximo da telha " + j(sb) + " m — " + (ob.vaoFonte || "informado"));
else qb.push("vão máximo da telha " + j(sb) + " m — informado pelo projetista (tipo sem dados de catálogo)");
var ub = s[rb], vb = d(Number(lb.vaoTerca)) ? Number(lb.vaoTerca) : ub.vaoTerca;
qb.push("vão entre as linhas de apoio das terças " + j(vb) + " m — " + (d(Number(lb.vaoTerca)) ? "informado" : "ADOTADO (pré-dimensionamento), a confirmar no cálculo"));
var wb = d(Number(lb.balanco)) ? Number(lb.balanco) : null, xb;
if (wb == null) {
if (ob && ob.balanco) { wb = lb.comCalha === false ? s.balancoBeiralSemCalha : s.balancoBeiralComCalha; xb = "dentro da faixa " + (lb.comCalha === false ? "sem calha 25–40 cm" : "com calha 10–25 cm") + " (" + ob.balancoFonte + ")"; }
else { wb = s.balancoBeiralSemDado; xb = "ADOTADO — o balanço máximo do beiral desta telha não está verificado"; }
} else xb = "informado";
qb.push("balanço da telha além da 1ª terça (beiral) " + j(wb) + " m — " + xb);
var yb = d(Number(lb.balancoAlto)) ? Number(lb.balancoAlto) : s.balancoAlto;
var zb = d(Number(lb.ext)) ? Number(lb.ext) : s.ext, Ab = d(Number(lb.insetViga)) ? Number(lb.insetViga) : s.insetViga;
var Bb = rb === "aco" ? l() : n();
if (!Bb) return { ok: false, motivo: rb === "aco" ? "O motor da Metálica (js/metalcriar.js) não carregou." : "O motor da estrutura (js/bimarq.js) não carregou." };
var Cb, Db, Eb, Fb, Gb, Hb, Ib, Jb;
if (rb === "aco") {
Cb = lb.perfilTerca || ub.perfilTerca; Db = lb.perfilViga || ub.perfilViga; Eb = lb.perfilPilar || ub.perfilPilar;
Fb = A(Cb); Gb = A(Db);
if (!(Fb > 0)) return { ok: false, motivo: "Perfil da terça fora do catálogo: " + Cb };
if (!(Gb > 0)) return { ok: false, motivo: "Perfil da viga fora do catálogo: " + Db };
if (!(A(Eb) > 0)) return { ok: false, motivo: "Perfil do pilar fora do catálogo: " + Eb };
qb.push("perfis ADOTADOS (pré-dimensionado — confirmar no cálculo): terça " + Cb + ", viga principal " + Db + ", pilar " + Eb);
} else {
Hb = lb.secaoTerca && lb.secaoTerca.b ? lb.secaoTerca : r(lb.secaoTerca || ub.secaoTerca);
Ib = lb.secaoViga && lb.secaoViga.b ? lb.secaoViga : r(lb.secaoViga || ub.secaoViga);
Jb = lb.secaoPontalete && lb.secaoPontalete.b ? lb.secaoPontalete : r(lb.secaoPontalete || ub.secaoPontalete);
if (!Hb || !Ib || !Jb) return { ok: false, motivo: "Seção de madeira fora do catálogo (" + p + ")." };
Fb = Hb.h; Gb = Ib.h;
qb.push("seções ADOTADAS do catálogo " + p + ": terça " + Hb.b * 100 + "×" + Hb.h * 100 + " cm, viga " + Ib.b * 100 + "×" + Ib.h * 100 + " cm, pontalete " + Jb.b * 100 + "×" + Jb.h * 100 + " cm — pré-dimensionado, a confirmar no módulo Madeira");
}
var Kb = y(jb), Lb = c(nb.elevNivel, 0);
var Mb = 0, Nb = "tec-" + nb.id + "-", Ob = [], Pb = [], Qb = 0;
function Rb() { return Nb + (++Mb); }
function Sb(cc, dc, ec) { cc.cob = { telhado: String(nb.id), papel: dc, material: rb }; if (ec) Object.keys(ec).forEach(function (fc) { cc.cob[fc] = ec[fc]; }); return cc; }
var Tb = { terca: 0, viga: 0, pilar: 0 };
function Ub(cc, dc, ec, fc, gc, hc, ic, jc) {
var kc = Bb.barra(cc, dc, { ferr: ec, cat: fc, just: gc, giro: hc || 0, nivel: nb.nivelId != null ? { id: nb.nivelId } : null });
if (kc.erro) { pb.push("Peça " + ic + ": " + kc.erro); return null; }
kc.id = Rb(); Sb(kc, ic, jc);
return kc;
}
function Vb(cc, dc, ec, fc, gc, hc) {
var ic = Bb.pilar([cc, ec, dc], { base: ec, topo: fc, cat: gc });
if (ic.erro) { pb.push("Pilar: " + ic.erro); return null; }
ic.id = Rb(); Sb(ic, "pilar", hc);
return ic;
}
var Wb = n();
function Xb(cc, dc, ec, fc, gc, hc) {
var ic = Wb.vigaPerfil([cc[0], cc[2]], [dc[0], dc[2]], { perfil: { forma: "ret", b: ec.b, h: ec.h }, material: "madeira", topo: cc[1], nivelId: nb.nivelId != null ? nb.nivelId : null });
if (!ic) { pb.push("Peça " + fc + " fora do alcance do motor (comprimento ou seção)."); return null; }
if (gc) { ic.justZ = "centro"; }
if (Math.abs(dc[1] - cc[1]) > 1e-6) { ic.dFim = h(dc[1] - cc[1]); ic.justZ = "centro"; }
Wb.recalcPeca(ic);
ic.id = Rb(); Sb(ic, fc, hc); ic.nome = fc === "terca" ? "Terça de madeira" : "Viga de apoio de madeira";
return ic;
}
function Yb(cc, dc, ec, fc, gc, hc) {
var ic = Wb.pilarPerfil([cc, dc], { perfil: { forma: "ret", b: gc.b, h: gc.h }, material: "madeira", base: ec, altura: fc - ec, nivelId: nb.nivelId != null ? nb.nivelId : null });
if (!ic) { pb.push("Pontalete fora do alcance do motor."); return null; }
ic.id = Rb(); Sb(ic, "pontalete", hc); ic.nome = "Pontalete de madeira";
return ic;
}
var Zb = 0, _b = false;
e(nb.aguasCalc).forEach(function (cc) {
var dc = cc.plano || {}, ec = Math.sqrt((dc.bx || 0) * (dc.bx || 0) + (dc.bz || 0) * (dc.bz || 0));
if (!(ec > 1e-6)) { pb.push("Água plana: a estrutura automática pede inclinação (os planos horizontais não têm sentido de terça)."); return; }
var fc = [dc.bx / ec, dc.bz / ec], gc = [-fc[1], fc[0]], hc = Math.sqrt(1 + ec * ec);
e(cc.pecas).forEach(function (ic) {
var jc = e(ic.pts).map(t); if (jc.length < 3) return;
Zb++;
var kc = Infinity, lc = -Infinity, mc = Infinity, nc = -Infinity;
jc.forEach(function (Hc) { var Ic = fc[0] * Hc[0] + fc[1] * Hc[1], Jc = gc[0] * Hc[0] + gc[1] * Hc[1]; if (Ic < kc) kc = Ic; if (Ic > lc) lc = Ic; if (Jc < mc) mc = Jc; if (Jc > nc) nc = Jc; });
if (jc.length !== 4) _b = true;
var oc = function (Hc) { return dc.a + ec * Hc; };
var pc = function (Hc) { return oc(Hc) - Fb * (rb === "aco" ? hc : 1); };
var qc = Gb * (rb === "aco" ? hc : 1);
var rc = kc + wb / hc, sc = lc - yb / hc;
if (!(sc - rc > 0.2)) { pb.push("Água curta demais para terças (" + j((lc - kc) * hc) + " m de rampa)."); return; }
var tc = Math.max(1, Math.ceil((sc - rc) * hc / sb - 1e-9)), uc = [], vc;
for (vc = 0; vc <= tc; vc++) uc.push(rc + (sc - rc) * vc / tc);
var wc = (sc - rc) * hc / tc;
var xc = mc + Ab, yc = nc - Ab, zc = [xc, yc];
Kb.forEach(function (Hc) {
if (Math.abs(Hc.ux * fc[1] - Hc.uz * fc[0]) > 0.05) return;
var Ic = gc[0] * Hc.cx + gc[1] * Hc.cz, Jc = fc[0] * Hc.cx + fc[1] * Hc.cz;
if (Ic <= xc + 0.4 || Ic >= yc - 0.4) return;
if (Jc + Hc.L / 2 < rc || Jc - Hc.L / 2 > sc) return;
zc.push(Ic);
});
zc.sort(function (Hc, Ic) { return Hc - Ic; });
[0, zc.length - 1].forEach(function (Hc) {
var Ic = null;
Kb.forEach(function (Jc) {
if (Math.abs(Jc.ux * fc[1] - Jc.uz * fc[0]) > 0.05) return;
var Kc = gc[0] * Jc.cx + gc[1] * Jc.cz, Lc = fc[0] * Jc.cx + fc[1] * Jc.cz;
if (Lc + Jc.L / 2 < rc || Lc - Jc.L / 2 > sc) return;
var Mc = Math.abs(Kc - zc[Hc]); if (Mc <= 0.5 && (!Ic || Mc < Ic.dd)) Ic = { tw: Kc, dd: Mc };
});
if (Ic) zc[Hc] = Ic.tw;
});
zc.sort(function (Hc, Ic) { return Hc - Ic; });
var Ac = [zc[0]], Bc = 0;
for (vc = 1; vc < zc.length; vc++) { if (zc[vc] - Ac[Ac.length - 1] > 0.3) Ac.push(zc[vc]); else Ac[Ac.length - 1] = (Ac[Ac.length - 1] + zc[vc]) / 2; }
var Cc = [Ac[0]];
for (vc = 1; vc < Ac.length; vc++) {
var Dc = Ac[vc] - Ac[vc - 1], Ec = Math.max(1, Math.ceil(Dc / vb - 1e-9));
for (var Fc = 1; Fc < Ec; Fc++) { Cc.push(Ac[vc - 1] + Dc * Fc / Ec); Bc++; }
Cc.push(Ac[vc]);
}
if (Bc) pb.push(Bc + " linha(s) de apoio a mais (vão entre paredes maior que " + j(vb) + " m): vigas principais apoiadas só nas pontas — confirmar no cálculo.");
var Gc = [];
Cc.forEach(function (Hc, Ic) {
var Jc = w(jc, Math.max(mc + 1e-3, Math.min(nc - 1e-3, Hc)), fc, gc); if (!Jc.length) return;
var Kc = Math.max(rc - zb, Jc[0][0]), Lc = Math.min(sc + zb, Jc[Jc.length - 1][1]);
function Mc(Vc, Wc) {
var Xc = x(Vc, Hc, fc, gc), Yc = x(Vc + Wc * s.alcanceApoio, Hc, fc, gc), Zc = null;
Kb.forEach(function (_c) {
var $c = z(Xc, Yc, _c, s.tolApoio); if (!$c) return;
if (!Zc || $c[0] < Zc[0]) Zc = $c;
});
return Zc ? Vc + Wc * (Zc[0] + Zc[1]) / 2 : Vc;
}
Kc = Mc(Kc, -1); Lc = Mc(Lc, 1);
if (!(Lc - Kc > 0.3)) return;
var Nc = x(Kc, Hc, fc, gc), Oc = x(Lc, Hc, fc, gc), Pc = pc(Kc), Qc = pc(Lc), Rc;
if (rb === "aco") Rc = Ub([Nc[0], Pc, Nc[1]], [Oc[0], Qc, Oc[1]], "viga", Db, "topo", 0, "viga-principal", { linha: Ic });
else {
var Sc = Pc - Gb / 2, Tc = Qc - Gb / 2;
Rc = Xb([Nc[0], Sc, Nc[1]], [Oc[0], Tc, Oc[1]], Ib, "viga-principal", true, { linha: Ic });
}
if (!Rc) return;
Tb.viga += u(Nc, Oc) * hc;
var Uc = { c: Rc, pA: Nc, pB: Oc, yA: Pc, yB: Qc, ua: Kc, ub: Lc, tj: Hc, ap: [] };
Gc.push(Uc); Ob.push(Rc);
});
Gc.forEach(function (Hc) {
var Ic = u(Hc.pA, Hc.pB), Jc = Ic > 0 ? 1 / Ic : 0;
function Kc(Oc) { var Pc = Oc * Jc; return (Hc.yA + (Hc.yB - Hc.yA) * Pc) - qc; }
var Lc = [];
Kb.forEach(function (Oc) {
var Pc = z(Hc.pA, Hc.pB, Oc, s.tolApoio); if (!Pc) return;
Lc.push({ w: Oc, s0: Math.max(0, Pc[0]), s1: Math.min(Ic, Pc[1]) });
});
function Mc(Oc, Pc) { return Oc.w.topo >= Kc(Pc) - s.calcoMax; }
function Nc(Oc) { return Mc(Oc, Oc.s0) && Mc(Oc, Oc.s1); }
[0, 1].forEach(function (Oc) {
var Pc = Oc === 0 ? 0 : Ic;
function Qc(bd) { return Oc === 0 ? bd.s0 <= s.distPonta : bd.s1 >= Ic - s.distPonta; }
function Rc(bd) { return Math.max(bd.s0, Math.min(bd.s1, Pc)); }
var Sc = Lc.filter(function (bd) { return Qc(bd) && Mc(bd, Rc(bd)); }), Tc = Sc.length > 0;
var Uc = Oc === 0 ? "ini" : "fim";
if (Tc) {
var Vc = Sc[0];
var Wc = Vc.w.topo - Kc(Rc(Vc));
Hc.ap.push({ fim: Uc, tipo: "parede", parede: Vc.w.id, topo: g(Vc.w.topo), embutidaM: g(Math.max(0, Wc)) });
Pb.push({ viga: Hc.c.id, fim: Uc, tipo: "parede", parede: Vc.w.id, topoParede: g(Vc.w.topo), embutidaM: g(Math.max(0, Wc)), obs: Wc > 0.02 ? "viga embutida " + j(Wc * 100, 0) + " cm na parede (chumbar/bolsa)" : (Wc < -0.005 ? "calço de " + j(-Wc * 100, 0) + " cm entre o topo da parede e a viga" : "apoio sobre o topo da parede") });
return;
}
var Xc = Oc === 0 ? Hc.pA : Hc.pB, Yc = Oc === 0 ? Hc.yA : Hc.yB;
var Zc = Lc.filter(function (bd) { return Oc === 0 ? bd.s0 <= s.distPonta : bd.s1 >= Ic - s.distPonta; })[0];
var _c = Zc ? Zc.w.topo : Lb, $c = Yc - qc;
if (!($c - _c > 0.05)) { Pb.push({ viga: Hc.c.id, fim: Uc, tipo: "sem-apoio", obs: "ponta da viga sem parede e sem altura para pilar (" + j($c - _c, 2) + " m)" }); return; }
var ad;
if (rb === "aco") ad = Vb(Xc[0], Xc[1], _c, Yc, Eb, { viga: Hc.c.id });
else ad = Yb(Xc[0], Xc[1], _c, $c, Jb, { viga: Hc.c.id });
if (ad) {
Ob.push(ad); Tb.pilar += Yc - _c; Qb++;
Hc.ap.push({ fim: Uc, tipo: rb === "aco" ? "pilar" : "pontalete", pilar: ad.id, base: g(_c) });
Pb.push({ viga: Hc.c.id, fim: Uc, tipo: rb === "aco" ? "pilar" : "pontalete", pilar: ad.id, base: g(_c), baseEm: Zc ? "topo da parede " + Zc.w.id : "nível", obs: Zc ? (rb === "aco" ? "pilar" : "pontalete") + " sobre a parede (a parede fica abaixo da viga)" : "sem parede sob a ponta: até o nível" });
}
});
Lc.forEach(function (Oc) {
if (Nc(Oc)) return;
var Pc = rb === "aco" ? 3.0 : (d(Number(lb.espPontalete)) ? Number(lb.espPontalete) : ub.espPontalete);
var Qc = Oc.s0, Rc = Oc.s1, Sc = Math.max(1, Math.ceil((Rc - Qc) / Pc - 1e-9)), Tc;
for (Tc = 0; Tc <= Sc; Tc++) {
var Uc = Qc + (Rc - Qc) * Tc / Sc;
if (Uc < s.distPonta && Hc.ap.some(function ($c) { return $c.fim === "ini" && $c.tipo !== "parede"; })) continue;
if (Uc > Ic - s.distPonta && Hc.ap.some(function ($c) { return $c.fim === "fim" && $c.tipo !== "parede"; })) continue;
var Vc = Uc * Jc, Wc = Hc.pA[0] + (Hc.pB[0] - Hc.pA[0]) * Vc, Xc = Hc.pA[1] + (Hc.pB[1] - Hc.pA[1]) * Vc, Yc = Hc.yA + (Hc.yB - Hc.yA) * Vc, Zc = Yc - qc;
if (!(Zc - Oc.w.topo > 0.05)) continue;
var _c = rb === "aco" ? Vb(Wc, Xc, Oc.w.topo, Yc, Eb, { viga: Hc.c.id, intermediario: true }) : Yb(Wc, Xc, Oc.w.topo, Zc, Jb, { viga: Hc.c.id, intermediario: true });
if (_c) { Ob.push(_c); Tb.pilar += Yc - Oc.w.topo; Qb++; Pb.push({ viga: Hc.c.id, fim: "meio", tipo: rb === "aco" ? "pilar" : "pontalete", pilar: _c.id, base: g(Oc.w.topo), baseEm: "topo da parede " + Oc.w.id, obs: "a parede fica abaixo da viga: " + (rb === "aco" ? "pilar" : "pontalete") + " intermediário" }); }
}
});
Hc.c.cob.apoios = Hc.ap.map(function (Oc) { return { fim: Oc.fim, tipo: Oc.tipo }; });
});
uc.forEach(function (Hc, Ic) {
v(jc, Hc, fc, gc).forEach(function (Jc) {
var Kc = x(Hc, Math.min(Jc[0], Cc[0]), fc, gc), Lc = x(Hc, Math.max(Jc[1], Cc[Cc.length - 1]), fc, gc), Mc = pc(Hc), Nc;
if (u(Kc, Lc) < 0.3) return;
if (rb === "aco") {
var Oc = [-ec * fc[0] / hc, 1 / hc, -ec * fc[1] / hc], Pc = Bb.giroDe ? Bb.giroDe([Kc[0], Mc, Kc[1]], [Lc[0], Mc, Lc[1]], Oc) : 0;
Nc = Ub([Kc[0], Mc, Kc[1]], [Lc[0], Mc, Lc[1]], "terca", Cb, "base", Pc, "terca", { fileira: Ic });
} else Nc = Xb([Kc[0], Mc, Kc[1]], [Lc[0], Mc, Lc[1]], Hb, "terca", false, { fileira: Ic });
if (Nc) { Ob.push(Nc); Tb.terca += u(Kc, Lc); }
});
});
qb.push("água " + (cc.aresta >= 0 ? (e(nb.arestasCalc)[cc.aresta] ? e(nb.arestasCalc)[cc.aresta].orig + 1 : "") : "") + ": " + (tc + 1) + " fileira(s) de terça a " + j(wc) + " m (máx. " + j(sb) + " m), " + Cc.length + " linha(s) de apoio");
});
});
if (!Ob.length) return { ok: false, motivo: "Nenhuma peça gerada" + (pb.length ? ": " + pb[0] : "."), avisos: pb };
if (_b) pb.push("Água que não é retângulo: as terças ficam entre as bordas dela, mas confira os apoios nas pontas (a estrutura automática é pensada para água retangular).");
if (Zb > 1) pb.push("Telhado de " + Zb + " águas: cada água leva a sua estrutura; cumeeira, espigões e rincões pedem tesouras/peças próprias — conferir.");
pb.push("Estrutura PRÉ-DIMENSIONADA — confirmar no cálculo (" + (rb === "aco" ? "Metálica › cálculo da estrutura desenhada" : "módulo Madeira") + ").");
var $b = G(jb, nb.id).map(function (cc) { return { op: "apagar", id: cc.id }; });
var ac = { op: "lote", id: "tec-" + nb.id, origem: "estrutura-telhado", ops: $b.concat(Ob.map(function (cc) { return { op: "criar", id: cc.id, caixa: rb === "aco" ? cc : Wb.paraOp(cc) }; })) };
var bc = { ok: true, material: rb, telhado: nb.id, lote: ac, ops: [ac], pecas: Ob, apoios: Pb, premissas: qb, avisos: pb };
bc.resumo = D(Ob, rb);
bc.resumo.vaoTelha = sb; bc.resumo.fileirasPorAgua = null; bc.resumo.nPilares = Qb;
return bc;
}
function D(jb, kb) {
var lb = { n: jb.length, terca: { n: 0, m: 0, kg: 0, m3: 0 }, viga: { n: 0, m: 0, kg: 0, m3: 0 }, pilar: { n: 0, m: 0, kg: 0, m3: 0 }, kgTotal: 0, m3Total: 0 };
jb.forEach(function (mb) {
var nb = mb.cob && mb.cob.papel, ob = nb === "terca" ? "terca" : (nb === "viga-principal" || /^forro-/.test(f(nb)) ? "viga" : "pilar"), pb = lb[ob];
var qb = kb === "aco" ? c(mb.metal && mb.metal.L, 0) : c(mb.comprimento, 0);
if (ob === "pilar" && kb !== "aco") qb = c(mb.altura, 0);
pb.n++; pb.m += qb;
if (kb === "aco") { var rb = B(mb.metal && mb.metal.perfil && mb.metal.perfil.cat); if (rb != null) { pb.kg += rb * qb; lb.kgTotal += rb * qb; } }
else { pb.m3 += c(mb.volume, 0); lb.m3Total += c(mb.volume, 0); }
});
["terca", "viga", "pilar"].forEach(function (mb) { lb[mb].m = g(lb[mb].m); lb[mb].kg = g(lb[mb].kg); lb[mb].m3 = h(lb[mb].m3); });
lb.kgTotal = g(lb.kgTotal); lb.m3Total = h(lb.m3Total);
return lb;
}
function E(jb) { return jb && jb.ok ? jb.lote : null; }
function F(jb, kb) {
var lb = E(kb); if (!lb) return e(jb).slice();
var mb = [], nb = -1;
e(jb).forEach(function (ob) { if (ob && ob.op === "lote" && ob.id === lb.id) { if (nb < 0) nb = mb.length; return; } mb.push(ob); });
if (nb < 0) nb = mb.length;
mb.splice(nb, 0, lb);
return mb;
}
function G(jb, kb) {
return e(jb && jb.caixas).filter(function (lb) { return lb && lb.cob && String(lb.cob.telhado) === String(kb); });
}
function H(jb, kb) {
var lb = [], mb = [], nb = o();
var ob = {};
e(jb && jb.caixas).forEach(function (qb) { if (qb && qb.cob && qb.cob.telhado != null) (ob[qb.cob.telhado] = ob[qb.cob.telhado] || []).push(qb); });
Object.keys(ob).forEach(function (qb) {
var rb = ob[qb], sb = rb[0].cob.material, tb = null;
e(jb.telhados).forEach(function (yb) { if (String(yb.id) === String(qb)) tb = yb; });
var ub = D(rb, sb), vb = function (yb) { return nb ? nb.sin(yb) : null; };
function wb(yb, zb, Ab, Bb, Cb) { lb.push({ grupo: "Estrutura do telhado", item: yb, un: zb, qtd: g(Ab), sinapi: Bb || null, orcarAParte: !Bb, obs: Cb || null, telhado: qb }); }
if (sb === "aco") {
wb("Terças de aço (" + ub.terca.n + " peças, " + j(ub.terca.m) + " m)", "kg", ub.terca.kg, vb("tramaAcoTercas"), "composição SINAPI por kg de terça; pré-dimensionado — confirmar no cálculo");
wb("Vigas principais de aço (" + ub.viga.n + " peças, " + j(ub.viga.m) + " m)", "kg", ub.viga.kg, null, "estrutura metálica principal: sem composição na base do sistema");
if (ub.pilar.n) wb("Pilares de aço (" + ub.pilar.n + " peças, " + j(ub.pilar.m) + " m)", "kg", ub.pilar.kg, null, "idem");
} else {
var xb = tb ? c(tb.area, 0) : 0;
wb("Trama de madeira de terças (" + ub.terca.n + " peças, " + j(ub.terca.m) + " m, " + j(ub.terca.m3, 3) + " m³)", "m²", xb, vb("tramaMadeiraTercas"), "composição SINAPI por m² de telhado (confirmar se cobre as vigas de apoio); pré-dimensionado");
wb("Vigas de apoio de madeira (" + ub.viga.n + " peças, " + j(ub.viga.m) + " m)", "m³", ub.viga.m3, null, "volume pela seção do catálogo (medidas brutas); orçar à parte");
if (ub.pilar.n) wb("Pontaletes de madeira (" + ub.pilar.n + " peças, " + j(ub.pilar.m) + " m)", "m²", xb, vb("pontaletesMadeira"), "composição SINAPI por m² de telhado até 2 águas (edifício residencial térreo/sobrado); " + j(ub.pilar.m3, 3) + " m³ de pontaletes");
}
});
var pb = hb(jb); pb.itens.forEach(function (qb) { lb.push(qb); }); pb.avisos.forEach(function (qb) { mb.push(qb); });
return { itens: lb, avisos: mb };
}
function I(jb, kb, lb) {
lb = lb || {}; var mb = k(), nb = null, ob = [];
e(jb && jb.telhados).forEach(function (ub) { if (String(ub.id) === String(kb)) nb = ub; });
var pb = G(jb, kb).filter(function (ub) { return ub.tipo === "metal"; });
if (!nb || !pb.length) return { ok: false, motivo: "Sem peças de aço desta estrutura no estado." };
var qb = mb ? mb.telha(nb.tipoId) : null, rb = {};
pb.forEach(function (ub) {
if (!ub.cob || ub.cob.papel !== "viga-principal") return;
var vb = e(ub.cob.apoios), wb = vb.filter(function (yb) { return yb.fim === "ini"; })[0], xb = vb.filter(function (yb) { return yb.fim === "fim"; })[0];
if (wb && wb.tipo === "parede") rb[ub.id + ":ini"] = "fixo";
if (xb && xb.tipo === "parede") rb[ub.id + ":fim"] = "movel";
});
var sb = qb && d(qb.pesoKgM2) ? qb.pesoKgM2 * 9.80665 / 1000 : null;
if (sb == null) ob.push("Peso da telha NÃO verificado (" + (qb ? qb.pesoFonte : "tipo sem dados") + "): a carga permanente da telha NÃO entrou no cálculo — informe `pesoTelhaKgM2`.");
if (d(Number(lb.pesoTelhaKgM2))) sb = Number(lb.pesoTelhaKgM2) * 9.80665 / 1000;
var tb = [];
e(nb.aguasCalc).forEach(function (ub, vb) {
e(ub.pecas).forEach(function (wb, xb) {
var yb = { id: "agua" + vb + "_" + xb, nome: "Cobertura — água " + (vb + 1), poligono: e(wb.pts).map(function (zb) { return [zb.x, zb.z]; }), uso: "cobertura", cobertura: true, inclinacaoPct: c(ub.inclinacao, 3) };
if (sb != null) { yb.g = sb; yb.gCategoria = "G-industrializado"; yb.gTexto = "telha " + (qb ? qb.produto : "informada"); }
tb.push(yb);
});
});
return { ok: true, avisos: ob, entrada: { caixas: pb, apoios: { basePadrao: "rotulada", extras: rb }, cargas: { areas: tb } } };
}
function J(jb, kb, lb) {
var mb = b("AcoDimLivre", "./acodimlivre.js");
if (!mb) return { ok: false, motivo: "O cálculo da estrutura de aço desenhada (js/acodimlivre.js) não carregou." };
var nb = I(jb, kb, lb); if (!nb.ok) return nb;
var ob;
try { ob = mb.calcular(nb.entrada); } catch (pb) { return { ok: false, motivo: "O cálculo falhou: " + pb.message, avisos: nb.avisos }; }
return { ok: !!(ob && ob.ok), motivo: ob && ob.motivo, resultado: ob, avisos: nb.avisos, entrada: nb.entrada };
}
var K = "CAIXA — SINAPI, Caderno Técnico Estrutura e Trama para Cobertura (aferido 10/2025)";
var L = {
ripa: { b: 0.05, h: 0.015, rot: "Ripa 1,5×5 cm", fonte: K + ", p. 36" },
caibro: { b: 0.05, h: 0.06, rot: "Caibro 5×6 cm", fonte: K + ", p. 35–36" },
terca: { b: 0.06, h: 0.12, rot: "Terça 6×12 cm", fonte: K + ", p. 35–40" },
linha: { b: 0.06, h: 0.12, rot: "Linha (tirante) 6×12 cm", fonte: K + ", Anexos 01–10" },
perna: { b: 0.06, h: 0.12, rot: "Perna 6×12 cm", fonte: K + ", Anexos 01–05 (vãos de 3 a 7 m)" },
perna16: { b: 0.06, h: 0.16, rot: "Perna 6×16 cm", fonte: K + ", Anexos 06–10 (vãos de 8 a 12 m)" },
escora: { b: 0.06, h: 0.08, rot: "Escora 6×8 cm", fonte: K + ", Anexos 02–10" },
pendural: { b: 0.06, h: 0.12, rot: "Pendural 6×12 cm", fonte: K + " (sem rótulo no desenho; o SINAPI conta na viga 6×12)", partida: true },
montante: { b: 0.025, h: 0.05, pecas: 2, rot: "Montante 2 × sarrafo 2,5×5 cm", fonte: K + ", Anexos 05–10 (vãos de 7 a 12 m; 2 peças 2,5×5 por montante — data/telhado-madeiramento.json)" },
pontalete: { b: 0.08, h: 0.08, rot: "Pontalete 8×8 cm", fonte: p, partida: true },
espigao: { b: 0.06, h: 0.16, rot: "Espigão/rincão 6×16 cm", fonte: null, partida: true },
viga: { b: 0.08, h: 0.16, rot: "Viga principal 8×16 cm", fonte: p, partida: true },
coxim: { b: 0.08, h: 0.05, rot: "Coxim de apoio da viga de distribuição", fonte: "adoção da RA (coxim de madeira sobre a parede; o módulo Madeira dimensiona)", partida: true },
vigadist: { b: 0.08, h: 0.16, rot: "Viga de distribuição 8×16 cm", fonte: "adoção da RA (viga deitada sobre a laje, de parede a parede; o módulo Madeira dimensiona)", partida: true },
testeira: { b: 0.025, h: 0.20, rot: "Testeira tábua 2,5×20 cm", fonte: null, partida: true }
};
var M = {
caibro: { m: 0.55, fonte: K + ", p. 35 (eixo dos caibros 0,55 m)" },
terca: { m: 2.0, fonte: K + ", p. 35 (eixo das terças 1,5 a 2,0 m; o gerador usa até 2,0)" },
apoio: { m: 3.2, fonte: K + ", p. 35 (eixo das tesouras/pontaletes 2,4 a 3,2 m; o gerador usa até 3,2)" },
apoioAco: { m: 6.0, fonte: null, partida: true }
};
var N = {
fonte: K + ", p. 45–94 e Anexos 01–10 (tabela de peças por tesoura); data/telhado-madeiramento.json",
cer: [[3, "92545", 0.825, 0, 7, 0, 0, 0], [4, "92546", 1.1, 0, 9.5, 0, 2.5, 0], [5, "92547", 1.375, 0, 11.5, 0, 3, 0], [6, "92548", 1.65, 0, 14, 0, 3.5, 0], [7, "92549", 1.925, 0, 16, 0, 6, 3.5],
[8, "92550", 2.4, 4, 10, 9, 6, 4], [9, "92551", 2.7, 4, 11, 10, 7, 4.5], [10, "92552", 3.0, 4, 12.5, 11, 8, 5], [11, "92553", 3.575, 4, 13.5, 12, 10, 10], [12, "92554", 3.9, 4, 14.5, 13, 11.5, 11]],
ond: [[3, "92555", 0.675, 0, 7, 0, 0, 0], [4, "92556", 0.9, 0, 9, 0, 2, 0], [5, "92557", 1.125, 0, 11, 0, 2.5, 0], [6, "92558", 1.35, 0, 13.5, 0, 3.5, 0], [7, "92559", 1.575, 0, 16, 0, 5, 2.5],
[8, "92560", 2.0, 4, 9, 9, 6, 2.5], [9, "92561", 2.25, 4, 10.5, 10, 6.5, 2.5], [10, "92562", 2.5, 4, 11.5, 11, 7, 3], [11, "92563", 3.575, 4, 12.5, 12, 9, 6], [12, "92564", 3.9, 4, 13.5, 13, 10, 6]]
};
var O = {
ripaCaibro: { prego: "prego 15×15 (1 1/4 × 13) com cabeça", kgM2: 0.07 },
caibroTerca: { prego: "prego 19×36 (3 1/4 × 9) com cabeça, a ~45°", kgM2: 0.05 },
tercaApoio: { prego: "prego 22×48 (4 1/4 × 5) com cabeça, a ~45°", kgM2: 0.03 },
fonte: K + ", p. 35–36 (consumo em kg/m²)"
};
var P = "Belgo Arames / ArcelorMittal-Bekaert — catálogo Pregos polidos e galvanizados (PE-148), p. 2–3";
var Q = "ABNT NBR 7190-1:2022 (cópia de consulta não licenciada; exemplar próprio pendente)";
var R = [
{ des: "14×18 (1 1/2 × 14)", L: 38, d: 2.1, porKg: 850 },
{ des: "15×15 (1 1/4 × 13)", L: 32, d: 2.45, porKg: 745 },
{ des: "18×27 (2 1/2 × 10)", L: 63, d: 3.45, porKg: 200 },
{ des: "18×30 (2 3/4 × 10)", L: 70, d: 3.45, porKg: 180 },
{ des: "19×36 (3 1/4 × 9)", L: 82, d: 3.9, porKg: 120 },
{ des: "19×39 (3 1/2 × 9)", L: 89, d: 3.9, porKg: 110 },
{ des: "22×42 (3 3/4 × 5)", L: 95, d: 5.6, porKg: 50 },
{ des: "22×48 (4 1/4 × 5)", L: 108, d: 5.6, porKg: 45 }
];
var S = {
minPinos: 2, minFonte: Q + ", 7.1.1 (p. impressa 48)",
dMin: 3.0, dMinFonte: Q + ", 7.1.9 e Tabela 13 (p. 51)",
fracaoD: 5, fracaoFonte: Q + ", 7.2 (p. 56): d ≤ 1/5 da menor espessura ligada",
penD: 12, penFonte: Q + ", 7.2 (p. 56): ponta na peça mais distante ≥ 12 d; penetração ≥ a espessura da peça mais delgada"
};
function T(jb) { for (var kb = 0; kb < R.length; kb++) if (R[kb].des.indexOf(jb) === 0) return R[kb]; return null; }
function U(jb, kb, lb, mb, nb) {
nb = nb || {};
var ob = [], pb = Math.min(kb, lb), qb = jb.L - kb;
if (!(mb >= S.minPinos)) ob.push("ligação com " + mb + " prego(s): a norma não admite ligação com um pino só (mínimo " + S.minPinos + ", " + S.minFonte + ")");
if (jb.d > pb / S.fracaoD + 1e-9) ob.push("d = " + j(jb.d, 2) + " mm > t/5 = " + j(pb / S.fracaoD, 2) + " mm da peça mais fina (" + S.fracaoFonte + ")");
if (!nb.naoEstrutural && jb.d < S.dMin - 1e-9) ob.push("d = " + j(jb.d, 2) + " mm < 3,0 mm: não é prego estrutural (" + S.dMinFonte + ")");
if (qb < S.penD * jb.d - 1e-9) ob.push("penetração " + j(qb, 0) + " mm < 12 d = " + j(S.penD * jb.d, 0) + " mm (" + S.penFonte + ")");
else if (qb < pb - 1e-9) ob.push("penetração " + j(qb, 0) + " mm < a espessura da peça mais delgada (" + j(pb, 0) + " mm, 7.2)");
if (qb > lb + 1e-9) ob.push("o prego atravessa a peça de baixo (L = " + jb.L + " mm > " + j(kb + lb, 0) + " mm)");
return { ok: !ob.length, falhas: ob, penetracao: qb };
}
function V(jb, kb, lb) {
var mb = R.filter(function (nb) { return U(nb, jb, kb, S.minPinos, lb).ok; });
mb.sort(function (nb, ob) { return nb.d - ob.d || nb.L - ob.L; });
return mb[0] || null;
}
function W(jb, kb) {
var lb = {}, mb = { nos: 0, ligacoes: 0 };
jb.forEach(function (nb) { if (nb.tesoura && kb(nb.tesoura) && /^(linha|perna|pendural|escora|montante)$/.test(nb.p)) (lb[nb.tesoura] = lb[nb.tesoura] || []).push(nb); });
Object.keys(lb).forEach(function (nb) {
var ob = lb[nb], pb = [], qb = {};
function rb(tb, ub) {
var vb = ca(ub.b, ub.a), wb = ga(vb); if (!(wb > 1e-9)) return ga(ca(tb, ub.a)) < 0.03;
var xb = [vb[0] / wb, vb[1] / wb, vb[2] / wb], yb = e(ub.up).length === 3 ? ub.up : [0, 1, 0], zb = ha(da(yb, xb, -fa(yb, xb))), Ab = ea(xb, zb), Bb = ca(tb, ub.a);
function Cb(Gb, Hb, Ib) { return Gb < Hb ? Hb - Gb : (Gb > Ib ? Gb - Ib : 0); }
var Db = Cb(fa(Bb, xb), 0, wb), Eb = Cb(fa(Bb, zb), 0, c(ub.h, 0)), Fb = Cb(fa(Bb, Ab), -c(ub.w, 0) / 2, c(ub.w, 0) / 2);
return Math.sqrt(Db * Db + Eb * Eb + Fb * Fb) < 0.03;
}
ob.forEach(function (tb) { if (tb.p === "montante" && tb.montante) (qb[tb.montante] = qb[tb.montante] || []).push(tb); });
Object.keys(qb).forEach(function (tb) { mb.nos += 2; mb.ligacoes += 2 * qb[tb].length; });
var sb = ob.filter(function (tb) { return !(tb.p === "montante" && tb.montante); });
sb.forEach(function (tb) { [tb.a, tb.b].forEach(function (ub) {
if (pb.some(function (wb) { return ga(ca(wb, ub)) < 0.05; })) return;
var vb = sb.filter(function (wb) { return rb(ub, wb); }).length;
if (vb >= 2) { pb.push(ub); mb.nos++; mb.ligacoes += vb; }
}); });
});
return mb;
}
var X = { terca: "Ue 150 x 60 x 20 x 3,00", banzo: "Ue 150 x 60 x 20 x 3,00", diagonal: "Ue 100 x 50 x 17 x 2,28" };
var Y = {
"mad-tesoura": { rotulo: "Madeira — tesoura + terça + caibro + ripa", mat: "madeira", tesoura: true, caibro: true, ripa: true, familias: ["ceramica", "concreto", "vidro"],
dica: "Tesouras Howe do SINAPI a cada ≤ 3,2 m, terças sobre as pernas, caibros a 0,55 m, ripas pela galga da telha." },
"mad-terca": { rotulo: "Madeira — terça + caibro + ripa (terças nas paredes/oitões/pontaletes)", mat: "madeira", tesoura: false, caibro: true, ripa: true, familias: ["ceramica", "concreto", "vidro"],
dica: "Terças apoiadas nas paredes e oitões (que sobem até o telhado) e em pontaletes onde não há parede." },
"mad-terca-direta": { rotulo: "Madeira — terça (fibrocimento/termoacústica direto na terça)", mat: "madeira", tesoura: false, caibro: false, ripa: false, familias: ["fibrocimento", "sanduiche", "metalica", "policarbonato", "pvc", "fibra de vidro"],
dica: "A telha apoia direto nas terças, espaçadas pelo vão máximo do fabricante." },
"mad-viga": { rotulo: "Madeira aparente — vigas sobre pilares + terça (fibrocimento/termoacústica)", mat: "madeira", tesoura: true, viga: true, caibro: false, ripa: false, familias: ["fibrocimento", "sanduiche", "metalica", "policarbonato", "pvc", "fibra de vidro"],
dica: "Vigas de madeira inclinadas sobre os pilares do modelo; a telha apoia direto nas terças." },
"mad-viga-cr": { rotulo: "Madeira aparente — vigas sobre pilares + terça + caibro + ripa", mat: "madeira", tesoura: true, viga: true, caibro: true, ripa: true, familias: ["ceramica", "concreto", "vidro"],
dica: "Vigas de madeira inclinadas sobre os pilares do modelo, terças, caibros e ripas pela galga da telha." },
"aco-trapezoidal": { rotulo: "Metálica — terça Ue + telha trapezoidal", mat: "aco", tesoura: true, caibro: false, ripa: false, familias: ["metalica"],
dica: "Terças Ue pelo vão máximo da telha; tesoura metálica (banzos Ue) onde não há parede/oitão." },
"mad-tesoura-terca": { rotulo: "Madeira — tesoura + terça (fibrocimento/termoacústica direto na terça)", mat: "madeira", tesoura: true, caibro: false, ripa: false, familias: ["fibrocimento", "sanduiche", "metalica", "policarbonato", "pvc", "fibra de vidro"],
dica: "Tesouras a cada ≤ 3,2 m e terças pelo vão máximo da telha, que apoia direto nelas." },
"mad-onduline": { rotulo: "Madeira — tesoura + terça + caibro + ripa a 46 cm (Onduline)", mat: "madeira", tesoura: true, caibro: true, ripa: true, familias: ["ecologica"],
dica: "Telha ecológica Onduline sobre ripas 2,5×5 a cada 46 cm (o apoio do fabricante), caibros, terças e tesouras." },
"mad-shingle": { rotulo: "Madeira — tesoura + terça + caibro + OSB + subcobertura (shingle)", mat: "madeira", tesoura: true, caibro: true, ripa: false, osb: true, familias: ["shingle"],
dica: "Shingle sobre base contínua de OSB e subcobertura (Felt Paper), sobre caibros, terças e tesouras." },
"aco-viga": { rotulo: "Metálica — terça Ue + viga W (alma cheia) com pilar na cumeeira (baixa inclinação)", mat: "aco", tesoura: true, viga: true, caibro: false, ripa: false, familias: ["metalica", "sanduiche"],
dica: "Para a inclinação mínima da telha metálica: vigas W inclinadas sob as terças, apoiadas nas paredes e em pilares na cumeeira." },
"aco-sanduiche": { rotulo: "Metálica — terça Ue + telha termoacústica (sanduíche)", mat: "aco", tesoura: true, caibro: false, ripa: false, familias: ["sanduiche"],
dica: "Terças Ue pelo vão máximo da telha sanduíche; tesoura metálica onde não há parede/oitão." },
"aco-sanduiche-forro": { rotulo: "Conjunto — terça Ue sobre o forro + telha termoacústica (sanduíche)", mat: "aco", tesoura: false, obra: true, forro: true, interno: true, caibro: false, ripa: false, familias: ["sanduiche"],
dica: "Conjunto do Telhado paramétrico: terças Ue sobre o forro (nada abaixo do plano), contraventamento em X e correntes, telha termoacústica do catálogo." }
};
function Z(jb) {
if (!jb || !jb.ok) return null;
var kb = sa(jb); if (!kb.length) return null;
var lb = kb.slice().sort(function (rb, sb) { return c(sb.area, 0) - c(rb.area, 0); })[0], mb = ta(lb).d, nb = Infinity, ob = -Infinity;
e(jb.arestasCalc).forEach(function (rb) { var sb = mb[0] * rb.parede.a.x + mb[1] * rb.parede.a.z; if (sb < nb) nb = sb; if (sb > ob) ob = sb; });
var pb = ob - nb, qb = c(jb.cotaCumeeira, 0) - c(jb.cotaApoio, 0);
return pb > 0 && qb < pb / 12 - 1e-6 ? { h: qb, vao: pb, min: pb / 12 } : null;
}
function _(jb, kb, lb) {
var mb = $(jb, kb);
if (kb && kb.ok && lb && Y[mb] && !Y[mb].tesoura) {
var nb = JSON.parse(JSON.stringify(kb)); nb.modelo = mb;
var ob = null; try { ob = Xa(nb, lb, {}); } catch (pb) { ob = null; }
if (ob && ob.ok && e(ob.avisos).some(function (pb) { return /NÃO gerado|SEM apoio/.test(pb); })) return Y[mb].caibro ? "mad-tesoura" : "mad-tesoura-terca";
}
return mb;
}
function $(jb, kb) {
var lb = k(), mb = lb ? lb.telha(jb) : null, nb = mb ? mb.familia : null;
if (nb === "ceramica" || nb === "concreto") return "mad-tesoura";
if ((nb === "sanduiche" || nb === "metalica") && kb && Z(kb)) return "aco-viga";
if (nb === "sanduiche") return "aco-sanduiche";
if (nb === "metalica") return "aco-trapezoidal";
if (nb === "fibrocimento") return "mad-terca-direta";
if (nb === "ecologica") return "mad-onduline";
if (nb === "shingle") return "mad-shingle";
return "mad-tesoura";
}
var aa = 40000;
function ba(jb, kb, lb) { return [jb, kb, lb]; }
function ca(jb, kb) { return [jb[0] - kb[0], jb[1] - kb[1], jb[2] - kb[2]]; }
function da(jb, kb, lb) { lb = lb == null ? 1 : lb; return [jb[0] + kb[0] * lb, jb[1] + kb[1] * lb, jb[2] + kb[2] * lb]; }
function ea(jb, kb) { return [jb[1] * kb[2] - jb[2] * kb[1], jb[2] * kb[0] - jb[0] * kb[2], jb[0] * kb[1] - jb[1] * kb[0]]; }
function fa(jb, kb) { return jb[0] * kb[0] + jb[1] * kb[1] + jb[2] * kb[2]; }
function ga(jb) { return Math.sqrt(fa(jb, jb)); }
function ha(jb) { var kb = ga(jb); return kb > 1e-12 ? [jb[0] / kb, jb[1] / kb, jb[2] / kb] : [0, 1, 0]; }
function ia(jb) { return [g(jb[0]), g(jb[1]), g(jb[2])]; }
function ja(jb) {
var kb = jb.w, lb = jb.h;
if (jb.forma === "ue" && jb.dims) {
var mb = jb.dims.t, nb = jb.dims.D, ob = -kb / 2, pb = kb / 2;
return [[ob, 0], [pb, 0], [pb, nb], [pb - mb, nb], [pb - mb, mb], [ob + mb, mb], [ob + mb, lb - mb], [pb - mb, lb - mb], [pb - mb, lb - nb], [pb, lb - nb], [pb, lb], [ob, lb]];
}
if (jb.forma === "w" && jb.dims) {
var qb = jb.dims.tf, rb = jb.dims.tw;
return [[-kb / 2, 0], [kb / 2, 0], [kb / 2, qb], [rb / 2, qb], [rb / 2, lb - qb], [kb / 2, lb - qb], [kb / 2, lb], [-kb / 2, lb], [-kb / 2, lb - qb], [-rb / 2, lb - qb], [-rb / 2, qb], [-kb / 2, qb]];
}
if (jb.forma === "barra") { var sb = kb / 2, tb = []; for (var ub = 0; ub < 12; ub++) tb.push([h(sb * Math.cos(ub * Math.PI / 6)), h(sb * Math.sin(ub * Math.PI / 6))]); return tb; }
return [[-kb / 2, 0], [kb / 2, 0], [kb / 2, lb], [-kb / 2, lb]];
}
function ka(jb, kb) {
if (kb.malha && kb.malha.length >= 9) { for (var lb = 0; lb < kb.malha.length; lb++) jb.push(kb.malha[lb]); return kb.malha.length / 9; }
var mb = kb.a, nb = kb.b, ob = ha(ca(nb, mb)), pb = kb.up || [0, 1, 0];
if (Math.abs(fa(ob, pb)) > 0.999) pb = Math.abs(ob[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
var qb = ha(ea(ob, pb)), rb = ha(ea(qb, ob)), sb = ja(kb), tb = sb.length, ub = 0;
function vb(Db, Eb) { return da(da(Db, qb, Eb[0]), rb, Eb[1]); }
var wb = sb.map(function (Db) { return vb(mb, Db); }), xb = sb.map(function (Db) { return vb(nb, Db); });
function yb(Db, Eb, Fb) { jb.push(Db[0], Db[1], Db[2], Eb[0], Eb[1], Eb[2], Fb[0], Fb[1], Fb[2]); ub++; }
for (var zb = 0; zb < tb; zb++) { var Ab = (zb + 1) % tb; yb(wb[zb], wb[Ab], xb[Ab]); yb(wb[zb], xb[Ab], xb[zb]); }
var Bb = k(), Cb = tb === 4 ? [[sb[0], sb[1], sb[2]], [sb[0], sb[2], sb[3]]] : (Bb ? Bb.triangular(sb) : []);
Cb.forEach(function (Db) { yb(vb(mb, Db[0]), vb(mb, Db[2]), vb(mb, Db[1])); yb(vb(nb, Db[0]), vb(nb, Db[1]), vb(nb, Db[2])); });
return ub;
}
function la(jb) {
if (!jb) return null;
if (d(jb.larguraUtilM)) return jb.larguraUtilM;
if (d(jb.larguraUtil)) return jb.larguraUtil;
if (jb.larguraUtil && typeof jb.larguraUtil === "object") { var kb = Object.keys(jb.larguraUtil); if (kb.length) return Number(jb.larguraUtil[kb[0]]); }
return null;
}
function ma(jb, kb) {
if (!jb) return 0.14;
if (e(jb.recobLongPorGraus).length) { for (var lb = 0; lb < jb.recobLongPorGraus.length; lb++) if (kb < jb.recobLongPorGraus[lb].ate) return jb.recobLongPorGraus[lb].m; return jb.recobLongPorGraus[jb.recobLongPorGraus.length - 1].m; }
if (e(jb.recobrimento).length) { for (var mb = 0; mb < jb.recobrimento.length; mb++) { var nb = jb.recobrimento[mb]; if (kb >= nb.deGraus - 1e-9 && kb < nb.ateGraus) return nb.longitudinalMm / 1000; } return jb.recobrimento[jb.recobrimento.length - 1].longitudinalMm / 1000; }
if (d(jb.recobLongM)) return jb.recobLongM;
return 0.10;
}
function na(jb, kb) {
if (!jb || !kb) return null;
var lb = e(jb.aguasCalc);
if (d(kb.pecasM2)) { var mb = lb.reduce(function (rb, sb) { return rb + c(sb && sb.area, 0); }, 0); return mb > 0 ? Math.ceil(kb.pecasM2 * mb - 1e-9) : null; }
var nb = la(kb); if (!(nb > 0)) return null;
var ob = e(kb.comprimentos).length ? Math.max.apply(null, kb.comprimentos) : c(kb.comprimentoMaxM, 12), pb = 0, qb = false;
lb.forEach(function (rb) {
var sb = rb && rb.plano, tb = sb ? c(sb.bx, 0) : 0, ub = sb ? c(sb.bz, 0) : 0, vb = Math.sqrt(tb * tb + ub * ub);
if (!(vb > 1e-9)) return;
var wb = tb / vb, xb = ub / vb, yb = Infinity, zb = -Infinity, Ab = Infinity, Bb = -Infinity;
e(rb.pecas).forEach(function (Gb) { e(Gb && Gb.pts).forEach(function (Hb) {
var Ib = Hb.x * wb + Hb.z * xb, Jb = -Hb.x * xb + Hb.z * wb;
if (Ib < yb) yb = Ib; if (Ib > zb) zb = Ib; if (Jb < Ab) Ab = Jb; if (Jb > Bb) Bb = Jb;
}); });
if (!isFinite(yb) || !(Bb > Ab)) return;
var Cb = (zb - yb) * c(rb.fator, 1), Db = ma(kb, Math.atan(c(rb.inclinacao, 0) / 100) * 180 / Math.PI);
var Eb = Math.ceil((Bb - Ab) / nb - 1e-9), Fb = Cb <= ob ? 1 : Math.ceil((Cb - Db) / Math.max(ob - Db, 1e-6) - 1e-9);
pb += Eb * Fb; qb = true;
});
return qb ? pb : null;
}
function oa(jb) {
var kb = (jb && jb.perfil) || { passo: 0.2, altura: 0.04, esp: 0.01 }, lb = kb.passo, mb = kb.altura, nb = jb && jb.forma || "ondulada";
if (nb === "trapezoidal") {
var ob = d(kb.crista) ? kb.crista : lb * 0.2, pb = Math.min(mb * 0.8, (lb - ob) / 3), qb = lb - ob - 2 * pb;
return function (rb) { var sb = ((rb % lb) + lb) % lb; if (sb < qb) return 0; sb -= qb; if (sb < pb) return mb * sb / pb; sb -= pb; if (sb < ob) return mb; sb -= ob; return mb * (1 - sb / pb); };
}
if (nb === "romana") return function (rb) { var sb = ((rb % lb) + lb) % lb / lb; return sb < 0.55 ? 0.15 * mb * Math.sin(Math.PI * sb / 0.55) : mb * Math.sin(Math.PI * (sb - 0.55) / 0.45); };
if (nb === "capa-canal") return function (rb) { var sb = ((rb % lb) + lb) % lb / lb; return sb < 0.5 ? mb * 0.45 * (1 - Math.sin(Math.PI * sb / 0.5)) : mb * (0.45 + 0.55 * Math.sin(Math.PI * (sb - 0.5) / 0.5)); };
if (nb === "plana") return function () { return 0; };
return function (rb) { return mb / 2 * (1 - Math.cos(2 * Math.PI * rb / lb)); };
}
function pa(jb) { var kb = jb && jb.forma; return kb === "trapezoidal" ? 4 : (kb === "plana" ? 1 : 8); }
function qa(jb, kb, lb) {
var mb = jb.perfil, nb = mb.passo, ob = mb.altura, pb = d(mb.crista) ? mb.crista : nb * 0.2, qb = Math.min(ob * 0.8, (nb - pb) / 3), rb = nb - pb - 2 * qb;
var sb = [0, rb, rb + qb, rb + qb + pb], tb = [], ub = Math.floor(kb / nb) - 1, vb = Math.ceil(lb / nb) + 1;
for (var wb = ub; wb <= vb; wb++) sb.forEach(function (xb) { var yb = wb * nb + xb; if (yb > kb && yb < lb) tb.push(yb); });
return tb;
}
function ra(jb, kb, lb, mb, nb) {
var ob = jb && jb.encaixe; if (!ob || !lb || !(kb > 0) || !d(mb)) return null;
var pb = ob.comprimentoPeca, qb = d(ob.garraM) ? ob.garraM : 0.02, rb = lb.b, sb = lb.h * mb;
var tb = d(ob.galgaMax) ? ob.galgaMax : null, ub = d(ob.galgaMin) ? ob.galgaMin : null, vb = tb != null ? tb : ub;
if (!d(pb) || vb == null) return null;
var wb = rb / 2 + qb, xb = kb - 0.02, yb = [], zb, Ab = vb, Bb = 0;
var Cb = d(ob.galgaInicialM) ? ob.galgaInicialM + qb : pb;
if (xb <= Cb + 1e-6) { yb.push(Math.max(xb, wb + 0.01)); zb = "uma-fiada"; }
else {
var Db = xb - Cb;
if (ub != null && tb != null && tb - ub > 1e-9) {
var Eb = Math.max(1, Math.ceil(Db / tb - 1e-9)); Ab = Db / Eb; zb = "variavel";
if (Ab < ub - 1e-9) { Eb = Math.max(1, Math.floor(Db / ub + 1e-9)); Ab = Db / Eb; if (Ab > tb + 1e-9) { Ab = tb; zb = "fixa"; } }
if (zb === "variavel") for (var Fb = 0; Fb <= Eb; Fb++) yb.push(Cb + Fb * Ab);
} else zb = "fixa";
if (zb === "fixa") {
Ab = vb; var Gb = Math.floor(Db / Ab + 1e-6), Hb = Db - Gb * Ab;
for (var Ib = 0; Ib <= Gb; Ib++) yb.push(Cb + Ib * Ab);
if (Hb > 0.005) {
if (Hb < 0.06 && tb == null) yb[Gb] = xb;
else if (Hb <= 0.08) Bb = Hb;
else { yb.push(xb); Bb = Hb; }
} else yb[Gb] = xb;
}
}
var Jb = yb.length, Kb = [], Lb = [], Mb = [], Nb = [], Ob = [];
yb.forEach(function (Xb, Yb) { var Zb = Xb - pb, _b = Xb - qb; Kb.push(Zb); Lb.push(_b); Mb.push(_b - rb / 2); Nb.push(Math.max(1e-6, _b - Zb)); });
function Pb(Xb, Yb) { if (Xb < 0 || Yb < Kb[Xb] - 1e-12) return 0; return Ob[Xb] * (1 - (Yb - Kb[Xb]) / Nb[Xb]); }
var Qb = 0.04, Rb = Qb + rb / 2, Sb = null;
if (Rb < Lb[0] - 0.05) { Ob.push(sb / (1 - (Rb - Kb[0]) / Nb[0])); Sb = { s: Qb, hV: 2 * sb, topo: sb }; }
else Ob.push(nb * Nb[0] / Math.max(Ab, 0.1));
for (var Tb = 1; Tb < Jb; Tb++) {
var Ub = Pb(Tb - 1, Kb[Tb]) + nb, Vb = yb[Tb - 1] - Kb[Tb], Wb = 1 - Vb / Nb[Tb];
Ob.push(Math.max(Ub, Wb > 0.05 ? nb / Wb : 0));
}
return { n: Jb, modo: zb, galga: Ab, arremate: Bb, tops: yb, lows: Kb, ups: Lb, ripas: Mb, L: Ob, comprimentoPeca: pb, garra: qb, dupla: Sb,
galgaMedia: Jb > 1 ? (yb[Jb - 1] - yb[0]) / (Jb - 1) : Ab, sobe: function (Xb, Yb) { return Pb(Xb, Yb); } };
}
function sa(jb) {
return e(jb.aguasCalc).filter(function (kb) { var lb = kb.plano || {}; return Math.sqrt((lb.bx || 0) * (lb.bx || 0) + (lb.bz || 0) * (lb.bz || 0)) > 1e-6; });
}
function ta(jb) {
var kb = jb.plano, lb = Math.sqrt(kb.bx * kb.bx + kb.bz * kb.bz), mb = [kb.bx / lb, kb.bz / lb];
return { s: lb, d: mb, td: [-mb[1], mb[0]], f: Math.sqrt(1 + lb * lb), y: function (nb, ob) { return kb.a + kb.bx * nb + kb.bz * ob; },
n: ha([-kb.bx, 1, -kb.bz]) };
}
function ua(jb, kb, lb) {
var mb = kb, nb = null, ob = o(), pb = ob && ob.PADRAO && d(ob.PADRAO.altura) ? ob.PADRAO.altura : null;
if (!mb || !mb.plat) return null;
e(mb.ordPlat).forEach(function (qb) {
var rb = mb.plat[qb]; if (!rb || String(rb.telhado) !== String(jb.id)) return;
var sb = d(Number(rb.topo)) ? Number(rb.topo) : (pb != null || d(Number(rb.altura)) ? c(jb.cotaCumeeira, 0) + lb + (d(Number(rb.altura)) ? Number(rb.altura) : pb) : null);
if (sb != null && (nb == null || sb < nb)) nb = sb;
});
return nb;
}
function va(jb, kb, lb) {
var mb = [], nb = 20, ob = -lb.uz, pb = lb.ux, qb = lb.e / 2 + 0.02;
for (var rb = 0; rb <= nb; rb++) {
var sb = -lb.L / 2 + lb.L * rb / nb, tb = lb.cx + lb.ux * sb, ub = lb.cz + lb.uz * sb, vb = jb.alturaEm(kb, tb, ub);
if (vb == null) { var wb = jb.alturaEm(kb, tb + ob * qb, ub + pb * qb), xb = jb.alturaEm(kb, tb - ob * qb, ub - pb * qb); vb = wb == null ? xb : (xb == null ? wb : Math.max(wb, xb)); }
if (vb != null) mb.push(vb);
}
return mb;
}
var wa = { linha: "Linha (tirante)", perna: "Perna", pendural: "Pendural", escora: "Escora", montante: "Montante (sarrafo)", terca: "Terça", caibro: "Caibro", ripa: "Ripa",
pontalete: "Pontalete", espigao: "Espigão", rincao: "Rincão", testeira: "Testeira", "banzo-inferior": "Banzo inferior da tesoura", "viga-aco": "Viga principal",
"pilar-aco": "Pilar", viga: "Viga principal (madeira)", frechal: "Frechal", pilar: "Pilar (madeira)", vigadist: "Viga de distribuição", coxim: "Coxim da viga de distribuição", cumeeira: "Cumeeira", maofrancesa: "Mão-francesa", banzo: "Banzo superior da tesoura", "pendural-aco": "Montante central da tesoura", diag: "Diagonal da tesoura", "montante-aco": "Montante da tesoura",
contravento: "Contraventamento em X (barra redonda)", corrente: "Corrente (barra redonda)", calco: "Calço metálico" };
function xa(jb) { return jb ? (wa[jb.p] || String(jb.p)) : ""; }
function ya(jb) { return jb.p + (jb.agua != null ? ".a" + jb.agua : "") + (jb.fileira != null ? ".f" + jb.fileira : "") + (jb.tesoura ? "." + jb.tesoura : "") + (jb.lado != null ? ".l" + jb.lado : ""); }
function za(jb, kb) {
var lb = {}, mb = {}, nb = {}, ob = {};
function pb(qb) { return String(qb.tesoura).replace(/[0-9.-]+$/, ""); }
jb.forEach(function (qb) {
var rb = ya(qb); mb[rb] = (mb[rb] || 0) + 1;
if (qb.tesoura) (nb[pb(qb)] = nb[pb(qb)] || {})[qb.tesoura] = 1;
if (qb.p === "terca" && qb.agua != null) (ob[qb.agua] = ob[qb.agua] || {})[String(qb.fileira)] = 1;
});
jb.forEach(function (qb) {
if (qb.idMotor) { qb.id = "mot." + qb.idMotor; return; }
var rb = ya(qb), sb = lb[rb] || 0; lb[rb] = sb + 1;
var tb = rb + "#" + sb;
if (kb != null) {
tb += ":" + mb[rb] + "|" + kb;
if (qb.tesoura) tb += ".t" + Object.keys(nb[pb(qb)]).length;
if (qb.p === "terca" && qb.agua != null) tb += ".f" + Object.keys(ob[qb.agua]).length;
}
qb.id = tb;
});
return jb;
}
var Aa = /^[A-Za-z0-9_.:#|+-]{1,90}$/;
function Ba(jb) {
if (jb === null) return true;
if (!jb || typeof jb !== "object" || Array.isArray(jb)) return false;
var kb = Object.keys(jb); if (!kb.length) return false;
return kb.every(function (lb) {
var mb = jb[lb]; if (mb === null) return true;
if (lb === "removida") return mb === true || mb === false;
if (lb === "perfil" || lb === "secao") return typeof mb === "string" && mb.length > 0 && mb.length <= 60;
if (lb === "sig") return typeof mb === "string" && mb.length > 0 && mb.length <= 160;
if (lb === "desloc") return !!mb && typeof mb === "object" && ["x", "y", "z"].every(function (nb) { return mb[nb] == null || (d(mb[nb]) && Math.abs(mb[nb]) <= 20); }) &&
(mb.agua == null || (typeof mb.agua === "object" && ["u", "v"].every(function (nb) { return mb.agua[nb] == null || (d(mb.agua[nb]) && Math.abs(mb.agua[nb]) <= 20); })));
if (lb === "ext") return !!mb && typeof mb === "object" && ["a", "b"].every(function (nb) { return mb[nb] == null || (d(mb[nb]) && mb[nb] >= -20 && mb[nb] <= 20); });
return false;
});
}
function Ca(jb) {
if (jb === null) return true;
if (!jb || typeof jb !== "object" || Array.isArray(jb)) return false;
var kb = Object.keys(jb); if (!kb.length || kb.length > 2000) return false;
return kb.every(function (lb) { return Aa.test(lb) && Ba(jb[lb]); });
}
function Da(jb, kb) {
if (kb === null) return null;
var lb = jb && typeof jb === "object" ? i(jb) : {};
Object.keys(kb || {}).forEach(function (mb) {
var nb = kb[mb];
if (nb === null) { delete lb[mb]; return; }
var ob = lb[mb] || {};
Object.keys(nb).forEach(function (pb) { if (nb[pb] === null || nb[pb] === false) delete ob[pb]; else ob[pb] = i(nb[pb]); });
if (ob.removida) ob = ob.sig ? { removida: true, sig: ob.sig } : { removida: true };
if (Object.keys(ob).filter(function (pb) { return pb !== "sig"; }).length) lb[mb] = ob; else delete lb[mb];
});
return Object.keys(lb).length ? lb : null;
}
function Ea(jb, kb, lb) {
za(kb, String(jb && jb.modelo || "") + "." + e(lb.ags).length + "a");
var mb = jb && jb.sobrepor && typeof jb.sobrepor === "object" ? jb.sobrepor : null, nb = { pecas: kb, removidas: [], editadas: [], problemas: [], orfas: [], avisos: [] };
if (!mb) return nb;
var ob = {}, pb = [];
nb.pecas = kb.filter(function (tb) {
var ub = mb[tb.id]; if (!ub || typeof ub !== "object") return true;
if (ub.sig && tb.idMotor && ub.sig !== Ia(jb, tb, false)) {
nb.avisos.push("Edição da peça " + xa(tb) + " " + tb.id + " (motor) NÃO aplicada: depois do recálculo esse membro não é mais o mesmo (assinatura gravada " + ub.sig + " ≠ atual " + Ia(jb, tb, false) + "). A edição ficou gravada como órfã.");
return true;
}
ob[tb.id] = 1;
if (ub.removida) { pb.push(tb); return false; }
var vb = { perfil: tb.perfil || null, w: tb.w, h: tb.h, a: tb.a.slice(), b: tb.b.slice(), L: tb.L }, wb = [];
if (ub.perfil && tb.mat === "aco") {
var xb = lb.perfAco(ub.perfil);
if (xb) { tb.perfil = xb.nome; tb.w = xb.w; tb.h = xb.h; tb.forma = xb.forma; tb.dims = xb.dims; wb.push("perfil"); }
else nb.avisos.push(xa(tb) + " " + tb.id + ": o perfil \"" + ub.perfil + "\" não está no catálogo (js/perfisaco.js) — ficou o automático.");
} else if (ub.secao && tb.mat === "madeira") {
var yb = r(ub.secao);
if (yb) { tb.w = yb.b; tb.h = yb.h; tb.forma = "ret"; delete tb.dims; delete tb.perfil; tb.secao = yb.id; wb.push("secao"); }
else nb.avisos.push(xa(tb) + " " + tb.id + ": a seção \"" + ub.secao + "\" não está no catálogo de madeira — ficou o automático.");
}
if (ub.desloc) {
var zb = [c(ub.desloc.x, 0), c(ub.desloc.y, 0), c(ub.desloc.z, 0)];
if (ub.desloc.agua && Ka[tb.p]) { var Ab = Na(tb, false); if (Ab.tipo === "agua") zb = ia(da(da([0, 0, 0], Ab.e1, c(ub.desloc.agua.u, 0)), Ab.e2, c(ub.desloc.agua.v, 0))); }
tb.a = ia(da(tb.a, zb)); tb.b = ia(da(tb.b, zb)); tb.deslocEf = ia(zb); wb.push("desloc"); }
if (ub.ext && (c(ub.ext.a, 0) || c(ub.ext.b, 0))) {
var Bb = ha(ca(tb.b, tb.a)), Cb = c(ub.ext.a, 0), Db = c(ub.ext.b, 0), Eb = ga(ca(tb.b, tb.a));
if (Eb + Cb + Db > 0.05) { tb.a = ia(da(tb.a, Bb, -Cb)); tb.b = ia(da(tb.b, Bb, Db)); wb.push("ext"); }
}
tb.L = g(ga(ca(tb.b, tb.a)));
if (tb.malha && wb.length) {
if (wb.length === 1 && wb[0] === "desloc") { var Fb = ca(tb.a, vb.a); tb.malha = tb.malha.map(function (Gb, Hb) { return Gb + Fb[Hb % 3]; }); }
else delete tb.malha;
delete tb.vol;
}
if (wb.length) { tb.editada = wb; tb.auto = vb; nb.editadas.push(tb.id); }
return true;
});
nb.orfas = Object.keys(mb).filter(function (tb) { return !ob[tb]; });
if (nb.orfas.length) nb.avisos.push(nb.orfas.length + " edição(ões) de peça sem a peça: o telhado mudou e ela não existe mais (Propriedades do telhado › Peças editadas › Voltar ao automático limpa).");
function qb(tb) { var ub = lb.ags && lb.ags[tb]; return ub ? ta(ub) : null; }
function rb(tb) { return [(tb.a[0] + tb.b[0]) / 2, (tb.a[2] + tb.b[2]) / 2]; }
function sb(tb, ub) {
var vb = qb(tb.agua); if (!vb) return null;
var wb = ub ? vb.d : vb.td, xb = ub ? vb.td : vb.d, yb = rb(tb), zb = wb[0] * yb[0] + wb[1] * yb[1];
var Ab = [xb[0] * tb.a[0] + xb[1] * tb.a[2], xb[0] * tb.b[0] + xb[1] * tb.b[2]].sort(function (Db, Eb) { return Db - Eb; });
var Bb = null, Cb = null;
nb.pecas.forEach(function (Db) {
if (Db.p !== tb.p || Db.agua !== tb.agua) return;
var Eb = [xb[0] * Db.a[0] + xb[1] * Db.a[2], xb[0] * Db.b[0] + xb[1] * Db.b[2]].sort(function (Hb, Ib) { return Hb - Ib; });
if (Math.min(Eb[1], Ab[1]) - Math.max(Eb[0], Ab[0]) < 0.05) return;
var Fb = rb(Db), Gb = wb[0] * Fb[0] + wb[1] * Fb[1];
if (Gb < zb - 1e-6 && (Bb == null || Gb > Bb)) Bb = Gb;
if (Gb > zb + 1e-6 && (Cb == null || Gb < Cb)) Cb = Gb;
});
return { ponta: Bb == null || Cb == null, vao: Bb != null && Cb != null ? (Cb - Bb) * (ub ? vb.f : 1) : null };
}
pb.forEach(function (tb) {
var ub = null, vb = lb.M || {};
if (tb.p === "ripa") ub = "a fiada de telha dessa ripa fica sem apoio";
else if (tb.p === "terca" || tb.p === "caibro") {
var wb = tb.p === "terca", xb = wb ? lb.espT : lb.espCb, yb = sb(tb, wb), zb = wb ? (vb.caibro ? "os caibros" : "as telhas") : "as ripas";
if (!yb || yb.ponta) ub = zb + " da ponta ficam sem apoio (era a " + (wb ? "terça" : "peça") + " da borda)";
else if (xb != null && yb.vao > xb + 0.01) ub = zb + " ficam com " + j(yb.vao) + " m entre apoios — passa do máximo de " + j(xb) + " m";
} else if (tb.p !== "testeira") ub = "a peça que ela apoiava (terça ou estrutura de cima) perde esse apoio";
nb.removidas.push({ id: tb.id, p: tb.p, tesoura: tb.tesoura || null, rotulo: xa(tb), L: tb.L, perfil: tb.perfil || null, w: tb.w, h: tb.h, a: tb.a, b: tb.b, semApoio: !!ub });
if (ub) {
var Ab = xa(tb) + " " + tb.id + " removida: " + ub + ". Confira o apoio ou volte a peça ao automático.";
nb.avisos.push(Ab);
nb.problemas.push({ texto: Ab, peca: tb.id, gravidade: "alta", corrigir: { texto: "Voltar a peça ao automático", acao: { tipo: "telhadoPecaAutomatico", telhado: String(jb.id), peca: tb.id } } });
}
});
return nb;
}
function Fa(jb, kb, lb) {
var mb = jb && jb.pacote; if (!mb || !mb.ok || !kb) return null;
var nb = null, ob = lb && lb.p ? lb.p : null;
e(mb.pecas).forEach(function (pb) {
if (ob && pb.p !== ob) return;
var qb = ca(pb.b, pb.a), rb = fa(qb, qb); if (!(rb > 1e-12)) return;
var sb = pb.up || [0, 1, 0], tb = ha(qb);
if (Math.abs(fa(tb, sb)) > 0.999) sb = Math.abs(tb[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
var ub = ha(ea(tb, sb)), vb = ha(ea(ub, tb)), wb = da(pb.a, vb, pb.h / 2);
var xb = Math.max(0, Math.min(1, fa(ca(kb, wb), qb) / rb)), yb = da(wb, qb, xb), zb = ga(ca(kb, yb)) - Math.max(pb.w, pb.h) / 2;
if (!nb || zb < nb.d) nb = { d: zb, peca: pb };
});
return nb ? { id: nb.peca.id, d: g(Math.max(0, nb.d)), peca: nb.peca } : null;
}
function Ga(jb) { var kb = []; if (jb) ka(kb, jb); return kb; }
function Ha(jb) {
if (!jb) return [];
if (jb.mat === "aco") {
var kb = m(), lb = jb.auto && jb.auto.perfil ? jb.auto.perfil : jb.perfil, mb = kb && kb.obter && lb ? kb.obter(lb) : null;
var nb = mb && kb.listar ? kb.listar(mb.serie) : [];
return nb.map(function (ob) { return { id: ob, rotulo: ob }; });
}
return q.map(function (ob) { return { id: ob.id, rotulo: j(ob.b * 100, 0) + "×" + j(ob.h * 100, 0) + " cm" }; });
}
function Ia(jb, kb, lb) {
var mb = jb && jb.calcMadeira && jb.calcMadeira.motor; if (!mb || !kb || !kb.a || !kb.b) return null;
var nb = lb && kb.auto && kb.auto.a ? kb.auto.a : kb.a, ob = lb && kb.auto && kb.auto.b ? kb.auto.b : kb.b;
function pb(tb) { return String(Math.round(c(tb, 0) * 100) + 0); }
var qb = [pb(nb[0]), pb(nb[1]), pb(nb[2])], rb = [pb(ob[0]), pb(ob[1]), pb(ob[2])];
if (qb.join(",") > rb.join(",")) { var sb = qb; qb = rb; rb = sb; }
return [mb.tip, mb.variante || "-", kb.grupoMotor || "-", qb.join(","), rb.join(",")].join("|");
}
function Ja(jb, kb, lb, mb) {
var nb = {}; nb[String(kb)] = lb === null ? null : lb;
if (lb && mb && mb.o && mb.o.idMotor) { var ob = Ia(mb.t, mb.o, true); if (ob) { var pb = {}; Object.keys(lb).forEach(function (qb) { pb[qb] = lb[qb]; }); pb.sig = ob; nb[String(kb)] = pb; } }
return { op: "telhado", id: String(jb), sobrepor: nb };
}
var Ka = { terca: 1, caibro: 1, ripa: 1, espigao: 1, rincao: 1, testeira: 1 };
function La(jb) { return ha(ca(jb.b, jb.a)); }
function Ma(jb) { return [(jb.a[0] + jb.b[0]) / 2, (jb.a[1] + jb.b[1]) / 2, (jb.a[2] + jb.b[2]) / 2]; }
function Na(jb, kb) {
var lb = La(jb), mb = jb.up ? ha(jb.up) : [0, 1, 0], nb = null, ob = "horizontal", pb, qb;
if (!kb && Ka[jb.p]) {
var rb = da(mb, lb, -fa(mb, lb));
if (ga(rb) > 1e-6 && Math.abs(ha(rb)[1]) < 0.9995) { nb = ha(rb); ob = "agua"; }
}
if (!nb && kb) {
var sb = [lb[0], 0, lb[2]];
if (ga(sb) > 0.05) nb = ha([-sb[2], 0, sb[0]]);
else { var tb = [mb[0], 0, mb[2]]; nb = ga(tb) > 0.05 ? ha(tb) : [0, 0, 1]; }
ob = "vertical";
}
if (!nb) { nb = [0, 1, 0]; ob = "horizontal"; }
if (ob === "horizontal") { pb = [1, 0, 0]; qb = [0, 0, 1]; }
else if (ob === "vertical") { pb = ha(ea(nb, [0, 1, 0])); qb = [0, 1, 0]; }
else { var ub = da(lb, nb, -fa(lb, nb)); pb = ga(ub) > 1e-6 ? ha(ub) : ha(ea(nb, [0, 1, 0])); qb = ha(ea(nb, pb)); }
return { n: nb, tipo: ob, ax: lb, e1: pb, e2: qb };
}
function Oa(jb, kb, lb) {
if (!jb || !jb.origem || !jb.direcao) return null;
var mb = ha(jb.direcao), nb = fa(mb, lb); if (Math.abs(nb) < 1e-6) return null;
var ob = fa(ca(kb, jb.origem), lb) / nb; if (!(ob > 0)) return null;
return da(jb.origem, mb, ob);
}
function Pa(jb, kb, lb) {
if (!jb || !jb.origem || !jb.direcao) return null;
var mb = ha(jb.direcao), nb = ca(kb, jb.origem), ob = fa(lb, mb), pb = fa(mb, mb), qb = fa(lb, nb), rb = fa(mb, nb), sb = fa(lb, lb) * pb - ob * ob;
if (Math.abs(sb) < 1e-6) return null;
return (ob * rb - pb * qb) / sb;
}
function Qa(jb, kb) {
var lb = [];
e(jb).forEach(function (mb) { if (!mb || mb.id === kb) return; lb.push({ p: mb.a, q: mb }); lb.push({ p: mb.b, q: mb }); lb.push({ p: Ma(mb), q: mb, meio: true }); });
return lb;
}
function Ra(jb, kb, lb, mb, nb) {
nb = nb || {};
var ob = mb.n, pb = da(lb, ob, -fa(lb, ob)), qb = null, rb = false;
if (d(nb.dig) && nb.dig > 0 && ga(pb) > 1e-9) { pb = da([0, 0, 0], ha(pb), nb.dig); qb = "valor digitado"; }
else if (!nb.livre && nb.snap !== false) {
var sb = d(nb.tol) && nb.tol > 0 ? nb.tol : 0.1, tb = null, ub = [jb.a, jb.b, Ma(jb)];
Qa(kb, jb.id).forEach(function (yb) {
ub.forEach(function (zb) {
var Ab = ca(yb.p, da(zb, pb)); Ab = da(Ab, ob, -fa(Ab, ob));
var Bb = ga(Ab) + (yb.meio ? 0.01 : 0);
if (Bb <= sb && (!tb || Bb < tb.dd)) tb = { dd: Bb, v: Ab, q: yb.q, meio: yb.meio };
});
});
if (tb) { pb = da(pb, tb.v); qb = "encosta " + (tb.meio ? "no meio" : "na ponta") + " de " + (xa(tb.q) || "outra peça").toLowerCase(); }
else if (d(nb.passo) && nb.passo > 0) {
var vb = nb.passo, wb = Math.round(fa(pb, mb.e1) / vb) * vb, xb = Math.round(fa(pb, mb.e2) / vb) * vb;
pb = da(da([0, 0, 0], mb.e1, wb), mb.e2, xb); rb = true;
}
}
return { d: ia(pb), c1: g(fa(pb, mb.e1)), c2: g(fa(pb, mb.e2)), dy: g(pb[1]), dist: g(ga(pb)), guia: qb, grade: rb };
}
function Sa(jb, kb, lb, mb, nb) {
nb = nb || {};
var ob = La(jb), pb = lb === "b" ? ob : [-ob[0], -ob[1], -ob[2]], qb = lb === "b" ? jb.b : jb.a, rb = null, sb;
if (d(nb.dig) && nb.dig > 0) sb = (nb.sinal < 0 ? -1 : 1) * nb.dig;
else {
sb = Pa(mb, qb, pb); if (sb == null) return null;
if (!nb.livre && nb.snap !== false) {
var tb = d(nb.tol) && nb.tol > 0 ? nb.tol : 0.1, ub = null;
Qa(kb, jb.id).forEach(function (vb) {
var wb = ca(vb.p, qb), xb = fa(wb, pb), yb = ga(da(wb, pb, -xb));
if (yb > Math.max(tb, 0.12) || Math.abs(xb - sb) > tb) return;
var zb = Math.abs(xb - sb) + (vb.meio ? 0.01 : 0);
if (!ub || zb < ub.dd) ub = { dd: zb, s: xb, q: vb.q };
});
if (ub) { sb = ub.s; rb = "alinha com " + (xa(ub.q) || "outra peça").toLowerCase(); }
else if (d(nb.passo) && nb.passo > 0) sb = Math.round(sb / nb.passo) * nb.passo;
}
}
if (jb.L + sb < 0.06) sb = 0.06 - jb.L;
if (Math.abs(sb) > 20) sb = sb > 0 ? 20 : -20;
return { delta: g(sb), L: g(jb.L + sb), guia: rb };
}
function Ta(jb, kb, lb, mb) {
var nb = (jb && jb.sobrepor && jb.sobrepor[kb]) || {}, ob = nb.desloc || {};
var pb = Math.round((c(ob.x, 0) + lb[0]) * 1000) / 1000, qb = Math.round((c(ob.y, 0) + lb[1]) * 1000) / 1000, rb = Math.round((c(ob.z, 0) + lb[2]) * 1000) / 1000;
if (Math.abs(pb) > 20 || Math.abs(qb) > 20 || Math.abs(rb) > 20) return null;
if (!(pb || qb || rb)) return { desloc: null };
var sb = { x: pb, y: qb, z: rb }, tb = !ob.agua && (c(ob.x, 0) || c(ob.y, 0) || c(ob.z, 0));
if (mb && mb.tipo === "agua" && !tb) {
var ub = ob.agua || {}, vb = Math.round((c(ub.u, 0) + fa(lb, mb.e1)) * 1000) / 1000, wb = Math.round((c(ub.v, 0) + fa(lb, mb.e2)) * 1000) / 1000;
if (Math.abs(vb) > 20 || Math.abs(wb) > 20) return null;
sb.agua = { u: vb, v: wb };
}
return { desloc: sb };
}
function Ua(jb, kb, lb, mb) {
var nb = (jb && jb.sobrepor && jb.sobrepor[kb]) || {}, ob = nb.ext || {};
var pb = c(ob.a, 0), qb = c(ob.b, 0);
if (lb === "a") pb += mb; else qb += mb;
pb = Math.round(pb * 1000) / 1000; qb = Math.round(qb * 1000) / 1000;
if (Math.abs(pb) > 20 || Math.abs(qb) > 20) return null;
return { ext: pb || qb ? { a: pb, b: qb } : null };
}
function Va(jb, kb, lb, mb) {
var nb = i(jb), ob = La(jb); kb = kb || [0, 0, 0];
nb.a = ia(da(da(jb.a, kb), ob, -(lb || 0))); nb.b = ia(da(da(jb.b, kb), ob, mb || 0)); nb.L = g(ga(ca(nb.b, nb.a)));
return nb;
}
function Wa(jb, kb) {
try {
var lb = kb || (a.BIM && a.BIM.familiaAvaliar ? function (nb, ob, pb) { return a.BIM.familiaAvaliar(nb, ob, pb); } : null), mb = null;
if (!lb) return null;
e(jb && jb.familias).forEach(function (nb) {
if (!nb || !nb.host || nb.host.id == null) return;
var ob = lb(nb.famId, nb.tipoId, nb.inst); if (!ob || !ob.abertura) return;
var pb = c(ob.abertura.largura, 0), qb = c(nb.host.t, 0) + c(ob.abertura.deslocX, 0); if (!(pb > 0)) return;
mb = mb || {}; (mb[String(nb.host.id)] = mb[String(nb.host.id)] || []).push({ x0: qb - pb / 2, x1: qb + pb / 2, y0: c(ob.abertura.peitoril, 0) });
});
return mb;
} catch (nb) { return null; }
}
function Xa(jb, kb, lb) {
lb = lb || {};
var mb = k(), nb = Y[jb && jb.modelo];
bb();
if (!mb || !jb || !jb.ok) return null;
if (!nb) return { ok: false, avisos: ["Modelo de telhado desconhecido: " + f(jb.modelo) + "."] };
if (jb.modo !== "perimetro") return { ok: false, avisos: ["O modelo com estrutura é do telhado por perímetro (o de extrusão fica só com o telhado)."] };
var ob = mb.telha(jb.tipoId), pb = [], qb = [], rb = [], sb = c(jb.cotaApoio, 0), tb = nb.mat;
var ub = nb.obra ? (jb.conjunto || {}) : null, vb = ub ? Math.max(0, c(ub.eForro, 0)) : 0, wb = [];
function xb() {
var Yd = a.BimTelhadoParam, Zd = e(jb.contorno).map(function (be) { return { x: be.x, z: be.z }; }), _d = c(ub.arestaQueda, 0), $d = c(jb.cotaApoio, 0), ae = [];
if (!Yd || !Yd.apoiosDe) return e(ub.apoios);
try { ae = Yd.apoiosDe(kb, { contorno: Zd, arestaQueda: _d, inclinacaoPct: c(jb.inclinacao, 0), y0: $d, amostras: [], altas: [] }); } catch (be) { ae = []; }
e(ub.apoios).forEach(function (be) { if (be && be.fonte === "raio") ae.push(be); });
if (!ae.length && Yd.apoiosBordaBorda) ae = Yd.apoiosBordaBorda(Zd, _d, $d);
return ae;
}
var yb = nb.obra ? xb() : [];
var zb = sa(jb);
if (!zb.length) return { ok: false, avisos: ["Telhado plano: o modelo com estrutura pede inclinação."] };
if (!ob) pb.push("O tipo \"" + f(jb.tipoTelhado && jb.tipoTelhado.rotulo) + "\" não tem dados de catálogo: galga, vão e fixação saem como VALOR DE PARTIDA — conferir. Escolha uma telha de catálogo.");
if (ob && nb.familias.indexOf(ob.familia) < 0) pb.push("O modelo \"" + nb.rotulo + "\" não é o usual para telha de " + ob.familia + " (sugerido: " + Y[_(jb.tipoId)].rotulo + ").");
if (nb.obra) qb.push("Modelo: " + nb.rotulo + " — " + (ub.calc && ub.calc.ok ? "terças pelo motor NBR 14762 (biapoiadas, isoladas)" : "terças com perfil de partida, NÃO verificadas pelo motor") + "; o restante a conferir pelo cálculo.");
else qb.push("Modelo: " + nb.rotulo + " — PRÉ-DIMENSIONADO, confirmar no cálculo (" + (tb === "aco" ? "Metálica" : "módulo Madeira, NBR 7190") + ").");
var Ab = jb.calcMadeira && typeof jb.calcMadeira === "object" ? jb.calcMadeira : null;
var Bb = Ab && d(Ab.distMeio) ? Ab.distMeio : (d(jb.distMeio) ? jb.distMeio : null);
var Cb = null, Db = false;
if (Ab && Ab.motor && tb !== "aco" && nb.tesoura && !nb.obra) {
var Eb = b("MadTelhadoDes", "./madtelhadodesenhado.js");
if (Eb && Eb.geometriaMundo) {
var Fb = false;
if (lb.assincrono && a.BimTelhadoEstrut && a.BimTelhadoEstrut._telaViva && Eb.aquecer && Eb.assincrono && Eb.assincrono() && Eb.payloadValido && Eb.payloadValido(Ab.motor) && !Eb.emCache(Ab.motor)) {
var Gb = true;
try { Fb = !!Eb.aquecer(Ab.motor, function () { if (Gb) return; try { if (a.BIM && a.BIM.editarReconstruir) a.BIM.editarReconstruir(); } catch (Yd) { } }); } catch (Yd) { Fb = false; }
Gb = false;
}
if (Fb) Cb = { ok: false, calculando: true, motivo: "calculando…" };
else {
try { Cb = Eb.geometriaMundo(jb, Ab.motor, { caixas: kb && kb.caixas, H0: sb, vaos: lb.vaos || Wa(kb, lb.avaliarFam) }); } catch (Yd) { Cb = { ok: false, motivo: "geometria do motor: " + (Yd && Yd.message ? Yd.message : Yd) }; }
}
if (Cb.calculando) Db = true;
if (!Cb.ok) { pb.push(Cb.calculando ? "Madeira do motor: calculando… (em segundo plano; por enquanto fica a geometria do SINAPI com as seções calculadas — a tela se refaz sozinha quando terminar)" : "Madeira do motor NÃO aplicada ao desenho (fica a geometria do SINAPI com as seções calculadas): " + Cb.motivo); Cb = null; }
}
}
function Hb(Yd) {
var Zd = f(Yd.material || Yd.mat || (Yd.cob && Yd.cob.material) || Yd.materialNome || "").toLowerCase();
return { madeira: /madeira|mlc|wood|pinus|eucalipto|nibra/.test(Zd), circ: Yd.forma === "circular" || Yd.secaoForma === "circular" || d(Number(Yd.diametro)), d: d(Number(Yd.diametro)) ? Number(Yd.diametro) : c(Yd.comprimento, 0.2) };
}
function Ib(Yd, Zd) {
var _d = Ab && Ab.secoes && Ab.secoes[Yd]; if (!_d || !d(_d.b) || !d(_d.h) || tb === "aco") return Zd;
var $d = !!Ab.preliminar;
return { b: _d.b, h: _d.h, rot: wa[Yd] + " " + j(_d.b * 100, 1).replace(",0", "") + "×" + j(_d.h * 100, 1).replace(",0", "") + " cm (calculada)", partida: $d, calc: true,
fonte: "Calculada pelo módulo Madeira (NBR 7190-1:2022, " + f(Ab.sistema || "") + ")" + ($d ? " — PRELIMINAR: não atende ou não foi verificado por completo; confirmar e ART" : " — confirmar e ART") };
}
function Jb(Yd, Zd) { qb.push(Zd.rot + " — " + (Zd.partida ? "VALOR DE PARTIDA — conferir" + (Zd.fonte ? " (" + Zd.fonte + ")" : "") : Zd.fonte)); return Zd; }
function Kb(Yd) {
var Zd = m(), _d = Zd && Zd.obter ? Zd.obter(Yd) : null; if (!_d) return null;
return _d.forma === "frio" ? { forma: "ue", w: _d.bf / 1000, h: _d.bw / 1000, dims: { t: _d.t / 1000, D: (_d.D || 0) / 1000 }, massa: _d.massa, nome: Yd }
: { forma: "w", w: _d.bf / 1000, h: _d.d / 1000, dims: { tf: _d.tf / 1000, tw: _d.tw / 1000 }, massa: _d.massa, nome: Yd };
}
var Lb, Mb = null, Nb = null, Ob = null;
if (tb === "aco") {
Lb = Kb(ub && ub.perfilTerca ? ub.perfilTerca : X.terca); Ob = Kb(X.banzo); var Pb = Kb(X.diagonal);
if (!Lb || !Ob || !Pb) return { ok: false, avisos: ["Perfil de aço fora do catálogo (js/perfisaco.js)."] };
if (nb.obra) qb.push("Terça " + Lb.nome + " (catálogo js/perfisaco.js), " + (ub.calc && ub.calc.ok ? "escolhida pelo motor NBR 14762 na verificação do conjunto" : "perfil de PARTIDA, NÃO verificado (o motor não achou Ue que passe, ou a verificação não existe)"));
else qb.push("Perfis ADOTADOS — VALOR DE PARTIDA, conferir no cálculo: terça " + X.terca + ", banzos da tesoura " + X.banzo + ", montantes/diagonais " + X.diagonal + " (catálogo " + (m() && m().FONTE ? "js/perfisaco.js" : "de perfis") + ")");
} else {
Lb = Jb("terca", Ib("terca", L.terca)); if (nb.caibro) Mb = Jb("caibro", Ib("caibro", L.caibro));
if (nb.ripa) Nb = Jb("ripa", ob && ob.ripaSecao ? ob.ripaSecao : L.ripa);
}
var Qb = zb.slice().sort(function (Yd, Zd) { return c(Zd.area, 0) - c(Yd.area, 0); })[0], Rb = ta(Qb), Sb = Rb.f;
var Tb = e(jb.arestasCalc).map(function (Yd) { return [Yd.parede.a.x, Yd.parede.a.z]; });
var Ub = Rb.d, Vb = Rb.td;
var Wb = Infinity, Xb = -Infinity;
Tb.forEach(function (Yd) { var Zd = Vb[0] * Yd[0] + Vb[1] * Yd[1]; if (Zd < Wb) Wb = Zd; if (Zd > Xb) Xb = Zd; });
var Yb = y(kb), Zb = Xb - Wb;
var _b = tb === "aco" ? M.apoioAco : (Ab && d(Ab.espApoio) && Ab.espApoio > 0 ? { m: Ab.espApoio, fonte: "calculado pelo módulo Madeira (espaçamento escolhido no laço de cálculo — " + f(Ab.sistema || "") + ")" } : M.apoio);
qb.push("Eixo das " + (nb.tesoura ? "tesouras" : "linhas de apoio (paredes/pontaletes)") + " ≤ " + j(_b.m) + " m — " + (_b.partida ? "VALOR DE PARTIDA — conferir" : _b.fonte));
function $b(Yd, Zd, _d) { var $d = _d[0] - Zd[0], ae = _d[1] - Zd[1], be = $d * $d + ae * ae, ce = be > 0 ? Math.max(0, Math.min(1, ((Yd[0] - Zd[0]) * $d + (Yd[1] - Zd[1]) * ae) / be)) : 0; return u(Yd, [Zd[0] + ce * $d, Zd[1] + ce * ae]); }
function ac(Yd) { if (!mb.dentro(Yd, Tb)) return false; for (var Zd = 0; Zd < Tb.length; Zd++) if ($b(Yd, Tb[Zd], Tb[(Zd + 1) % Tb.length]) < 0.05) return false; return true; }
var bc = [];
e(jb.linhas).forEach(function (Yd) { [Yd.a, Yd.b].forEach(function (Zd) { var _d = [Zd.x, Zd.z]; if (ac(_d) && !bc.some(function ($d) { return u($d, _d) < 0.02; })) bc.push(_d); }); });
var cc = [];
zb.forEach(function (Yd) {
var Zd = ta(Yd), _d = cc.filter(function ($d) { return Math.abs($d.d[0] * Zd.d[0] + $d.d[1] * Zd.d[1]) > 0.99; })[0];
if (!_d) { _d = { d: Yd === Qb ? Ub : Zd.d, td: Yd === Qb ? Vb : Zd.td, aguas: [], principal: false }; cc.push(_d); }
if (Yd === Qb) { _d.d = Ub; _d.td = Vb; _d.principal = true; }
_d.aguas.push(Yd);
});
cc.sort(function (Yd, Zd) { return (Zd.principal ? 1 : 0) - (Yd.principal ? 1 : 0); });
cc.forEach(function (Yd) {
var Zd = Infinity, _d = -Infinity;
Tb.forEach(function (he) { var ie = Yd.td[0] * he[0] + Yd.td[1] * he[1]; if (ie < Zd) Zd = ie; if (ie > _d) _d = ie; });
var $d = [Zd, _d]; bc.forEach(function (he) { var ie = Yd.td[0] * he[0] + Yd.td[1] * he[1]; if (ie > Zd + 0.05 && ie < _d - 0.05) $d.push(ie); });
if (Bb != null && tb !== "aco" && !nb.tesoura && !nb.obra && !(Ab && e(Ab.pontosApoio).length)) {
var ae = b("BimTelhadoAuto", "./bimtelhadoauto.js");
if (ae && ae.apoiosDaLaje) e(kb && kb.caixas).forEach(function (he) {
if (!he || he.tipo !== "laje" || Math.abs(c(he.cy, 0) + c(he.altura, 0) / 2 - sb) > 0.35) return;
ae.apoiosDaLaje(kb.caixas, he).forEach(function (ie) {
if (Math.abs(ie.u[0] * Yd.d[1] - ie.u[1] * Yd.d[0]) > 0.05) return;
var je = (ie.a[0] + ie.b[0]) / 2, ke = (ie.a[1] + ie.b[1]) / 2, le = Yd.td[0] * je + Yd.td[1] * ke;
if (le > Zd + 0.3 && le < _d - 0.3 && mb.dentro([je, ke], Tb) && !$d.some(function (me) { return Math.abs(me - le) < 0.05; })) $d.push(le);
});
});
}
if (Yd.principal && Ab && tb !== "aco" && e(Ab.pontosApoio).length) {
var be = []; e(Ab.pontosApoio).forEach(function (he) { var ie = Yd.td[0] * c(he.x, 0) + Yd.td[1] * c(he.z, 0); if (ie >= Zd - 0.1 && ie <= _d + 0.1) be.push(ie); });
if (be.length) $d = be;
}
$d.sort(function (he, ie) { return he - ie; });
var ce = []; $d.forEach(function (he) { if (!ce.length || he - ce[ce.length - 1] > 0.05) ce.push(he); });
Yd.tmin = Zd; Yd.tmax = _d; Yd.linhas = [{ t: ce[0], ponta: true }];
for (var de = 1; de < ce.length; de++) {
var ee = ce[de] - ce[de - 1], fe = Math.max(1, Math.ceil(ee / _b.m - 1e-9));
for (var ge = 1; ge <= fe; ge++) Yd.linhas.push({ t: ce[de - 1] + ee * ge / fe, ponta: de === ce.length - 1 && ge === fe });
}
});
if (nb.obra) cc.forEach(function (Yd) {
var Zd = [{ t: Yd.tmin, ponta: true }];
yb.forEach(function (_d) {
var $d = Yd.td[0] * (c(_d.ax, 0) + c(_d.bx, 0)) / 2 + Yd.td[1] * (c(_d.az, 0) + c(_d.bz, 0)) / 2;
if ($d > Yd.tmin + 0.35 && $d < Yd.tmax - 0.35 && !Zd.some(function (ae) { return Math.abs(ae.t - $d) < 0.05; })) Zd.push({ t: $d, ponta: false });
});
Zd.push({ t: Yd.tmax, ponta: true });
Zd.sort(function (_d, $d) { return _d.t - $d.t; });
Yd.linhas = Zd;
});
var dc = cc[0].linhas;
function ec(Yd, Zd) {
var _d = null, $d = Zd ? Zd.d : Ub, ae = Zd ? Zd.td : Vb;
Yb.forEach(function (be) {
if (Math.abs(be.ux * $d[1] - be.uz * $d[0]) > 0.05) return;
var ce = ae[0] * be.cx + ae[1] * be.cz, de = Math.abs(ce - Yd);
if (kc(be)) return;
if (de <= Math.max(0.35, be.e) && be.topo > sb - 0.6 && be.base < sb && (!_d || de < _d.dd)) _d = { w: be, tw: ce, dd: de };
});
return _d;
}
function fc(Yd, Zd) {
var _d = [];
Yb.forEach(function ($d) {
if (Math.abs($d.ux * Zd.d[1] - $d.uz * Zd.d[0]) > 0.05 || kc($d) || !($d.topo > sb - 0.6 && $d.base < sb)) return;
if (Math.abs(Zd.td[0] * $d.cx + Zd.td[1] * $d.cz - Yd) > Math.max(0.10, $d.e / 2 + 0.02)) return;
var ae = Zd.d[0] * $d.cx + Zd.d[1] * $d.cz; _d.push([ae - $d.L / 2 - 0.08, ae + $d.L / 2 + 0.08]);
});
return _d;
}
var gc = {};
var hc = [];
e(kb && kb.caixas).forEach(function (Yd) {
if (!Yd || (Yd.tipo !== "laje" && Yd.tipo !== "viga" && Yd.tipo !== "parede" && !(Yd.tipo === "pilar" && nb.viga && tb !== "aco"))) return;
var Zd = c(Yd.cy, 0) + c(Yd.altura, 0) / 2; if (!(Zd <= sb + 0.05 && Zd >= sb - (Yd.tipo === "pilar" ? 3.0 : 1.5))) return;
var _d = c(Yd.rotY, 0), $d = { tipo: Yd.tipo, id: Yd.id, topo: Zd, cx: c(Yd.cx, 0), cz: c(Yd.cz, 0), ux: Math.cos(_d), uz: -Math.sin(_d), hx: c(Yd.comprimento, 0) / 2, hz: c(Yd.espessura, 0) / 2 };
if (Yd.tipo === "laje" && e(Yd.contorno).length >= 3) $d.poli = Yd.contorno.map(function (be) { return [c(be.x, 0), c(be.z, 0)]; });
if (Yd.tipo === "pilar") { var ae = Hb(Yd); $d.pilarMadeira = ae.madeira; $d.circ = ae.circ; $d.d = ae.d; }
hc.push($d);
});
function ic(Yd, Zd) {
var _d = null;
hc.forEach(function ($d) {
var ae;
if ($d.poli) ae = mb.dentro([Yd, Zd], $d.poli);
else { var be = Yd - $d.cx, ce = Zd - $d.cz, de = be * $d.ux + ce * $d.uz, ee = -be * $d.uz + ce * $d.ux; ae = Math.abs(de) <= $d.hx + 0.02 && Math.abs(ee) <= $d.hz + 0.02; }
if (ae && (!_d || $d.topo > _d.topo + 1e-6 || (Math.abs($d.topo - _d.topo) <= 1e-6 && $d.tipo === "laje"))) _d = $d;
});
return _d;
}
function jc(Yd, Zd, _d) {
if (Yd.poli) return mb.dentro([Zd, _d], Yd.poli);
var $d = Zd - Yd.cx, ae = _d - Yd.cz, be = $d * Yd.ux + ae * Yd.uz, ce = -$d * Yd.uz + ae * Yd.ux;
return Math.abs(be) <= Yd.hx + 0.02 && Math.abs(ce) <= Yd.hz + 0.02;
}
function kc(Yd) { return hc.some(function (Zd) { return Zd.tipo === "laje" && Zd.topo >= Yd.topo - 0.02 && jc(Zd, Yd.cx, Yd.cz); }); }
var lc = 0;
function mc(Yd, Zd, _d, $d) {
var ae = ic(Yd, Zd);
if (!ae) { lc++; return null; }
if (_d - ae.topo < 0.12) return true;
var be = { apoio: ae.tipo, apoioId: ae.id }; Object.keys($d || {}).forEach(function (ce) { be[ce] = $d[ce]; });
return Gc("pontalete", [Yd, ae.topo, Zd], [Yd, _d, Zd], Ic, Ib("pontalete", L.pontalete), be);
}
function nc(Yd, Zd) { var _d = mb.alturaEm(jb, Yd, Zd); return _d == null ? null : _d; }
var oc = nb.tesoura ? (tb === "aco" ? Ob.h : (Zb >= 0 ? Ib("perna", L.perna).h : 0)) : 0;
var pc = 0;
cc.forEach(function (Yd) { Yd.linhas.forEach(function (Zd) { w(Tb, Math.min(Yd.tmax - 1e-6, Math.max(Yd.tmin + 1e-6, Zd.t)), Yd.d, Yd.td).forEach(function (_d) { pc = Math.max(pc, _d[1] - _d[0]); }); }); });
var qc = nb.viga ? (tb === "aco" ? Kb(s.aco.perfilViga) : Jb("viga", Ib("viga", L.viga))) : null, rc = nb.viga ? (tb === "aco" ? Kb(s.aco.perfilPilar) : Jb("pontalete", Ib("pontalete", Ib("pilar", L.pontalete)))) : null;
if (nb.viga && (!qc || !rc)) return { ok: false, avisos: ["Perfil da viga/pilar fora do catálogo (js/perfisaco.js)."] };
if (nb.tesoura && tb === "madeira" && ob) {
var sc = $(jb.tipoId, jb);
if (Y[sc] && !Y[sc].tesoura && !hc.some(function (Yd) { return Yd.tipo !== "parede"; }))
pb.push("Modelo com tesoura no lugar de \"" + Y[sc].rotulo + "\": embaixo deste telhado não há laje nem viga para os pontaletes — a tesoura vence o vão apoiada só nas paredes.");
}
if (nb.viga && tb !== "aco") qb.push("Vigas de madeira sobre os pilares/apoios do modelo (telhado aparente): terças sobre as vigas; o pilar sobe como pontalete até a viga nos picos.");
if (nb.viga && tb === "aco") {
qb.push("Viga W " + s.aco.perfilViga + " e pilar " + s.aco.perfilPilar + " ADOTADOS — VALOR DE PARTIDA, confirmar no cálculo da Metálica");
var tc = Z(jb);
if (tc) pb.push("Viga W de alma cheia no lugar da tesoura: com " + j(c(jb.aguasCalc[0] && jb.aguasCalc[0].inclinacao, 0), 1) + " % a tesoura triangular teria " + j(tc.h * 100, 0) + " cm de altura no vão de " + j(tc.vao) + " m (mínimo vão/12 = " + j(tc.min * 100, 0) + " cm) — as vigas apoiam nas paredes e em pilares na cumeeira.");
}
var uc = nb.viga ? qc : (tb === "aco" ? Ob : Ib("perna", pc >= 8 - 1e-6 ? L.perna16 : L.perna));
if (nb.tesoura) {
oc = uc.h;
if (tb !== "aco" && !nb.viga) { Jb("perna", uc); Jb("linha", Ib("linha", L.linha)); Jb("pendural", Ib("pendural", L.pendural)); if (pc >= 4 - 1e-6) Jb("escora", Ib("escora", L.escora)); if (pc >= 7 - 1e-6) Jb("montante", L.montante); }
}
var vc = Cb ? Cb.D : (oc + vb) * Sb;
var wc = Cb ? Cb.D : vc + Lb.h * Sb;
var xc = wc + (Mb ? Mb.h * Sb : 0);
var yc = xc + (Nb ? Nb.h * Sb : 0);
if (!Mb) yc = wc;
var zc = 0, Ac = [];
if (nb.osb) {
var Bc = ob && ob.base && ob.base.osb ? ob.base : { espessuraM: 0.0111, espessuraPartida: true, fonte: null, texto: "base contínua de OSB" };
zc = Bc.espessuraM;
qb.push("Base de OSB e = " + j(zc * 1000, 1) + " mm — " + (Bc.espessuraPartida ? "VALOR DE PARTIDA — conferir (o catálogo da telha pede " + Bc.texto + ", sem a espessura)" : Bc.fonte));
yc = xc + zc * Sb;
}
function Cc(Yd) {
var Zd = Cb ? Cb.D : (oc + vb) * Yd, _d = Cb ? Cb.D : Zd + Lb.h * Yd, $d = _d + (Mb ? Mb.h * Yd : 0), ae = $d + (Nb ? Nb.h * Yd : 0);
if (!Mb) ae = _d;
if (nb.osb) ae = $d + zc * Yd;
return { tercas: Zd, caibros: _d, ripas: $d, telha: ae };
}
var Dc = ob && ob.perfil ? ob.perfil : { passo: 0.2, altura: 0.04, esp: 0.01, partida: true };
var Ec = (Dc.altura + (ob && ob.familia === "sanduiche" ? c(ob.nucleoMm, 30) / 1000 : Dc.esp)) * Sb;
var Fc = g(yc + Ec + 0.04);
function Gc(Yd, Zd, _d, $d, ae, be) {
var ce = { p: Yd, a: ia(Zd), b: ia(_d), up: ia($d), w: ae.w != null ? ae.w : ae.b, h: ae.h, forma: ae.forma || "ret", mat: ae.forma === "ue" || ae.forma === "w" ? "aco" : "madeira" };
if (ae.dims) ce.dims = ae.dims;
if (ae.nome) ce.perfil = ae.nome;
if (ae.calc) { ce.calc = true; ce.calcFonte = ae.fonte; ce.calcPrelim = !!ae.partida; }
else if (Ab && ce.mat === "madeira" && /^(perna|linha|pendural|escora|montante|terca|caibro|espigao|viga|pontalete|vigadist|coxim)$/.test(Yd)) ce.calcNao = true;
ce.L = g(ga(ca(_d, Zd)));
if (be) Object.keys(be).forEach(function (de) { ce[de] = be[de]; });
rb.push(ce); return ce;
}
var Hc = [0, 1, 0], Ic = [Ub[0], 0, Ub[1]];
function Jc(Yd) { var Zd = [0, 1, 0], _d = ha(Yd); return ha(ca(Zd, [_d[0] * _d[1], _d[1] * _d[1], _d[2] * _d[1]])); }
var Kc = 0;
function Lc(Yd, Zd, _d, $d, ae, be) {
var ce = L.montante, de = null;
zb.forEach(function (me) { if (!de && e(me.pecas).some(function (ne) { return mb.dentro(Yd, ne.pts.map(function (oe) { return [oe.x, oe.z]; })); })) de = me; });
var ee = de ? ta(de).f : Sb, fe = _d + uc.h * ee, ge = ha(ae), he = Math.max(L.linha.b, uc.w != null ? uc.w : uc.b) / 2 + ce.b / 2;
function ie(me, ne) {
var oe = nc(me, ne); if (oe == null) return null;
var pe = null; zb.forEach(function (qe) { if (!pe && e(qe.pecas).some(function (re) { return mb.dentro([me, ne], re.pts.map(function (se) { return [se.x, se.z]; })); })) pe = qe; });
return oe + uc.h * (pe ? ta(pe).f : ee);
}
var je = Math.sqrt($d[0] * $d[0] + $d[2] * $d[2]), ke = je > 1e-9 ? [$d[0] / je, $d[2] / je] : [0, 0];
function le(me) {
var ne = Yd[0] + ge[0] * he * me, oe = Yd[1] + ge[2] * he * me, pe = fe;
[-1, 1].forEach(function (qe) { [-1, 1].forEach(function (re) {
var se = ie(ne + ge[0] * ce.b / 2 * qe + ke[0] * ce.h / 2 * re, oe + ge[2] * ce.b / 2 * qe + ke[1] * ce.h / 2 * re);
if (se != null && se < pe) pe = se;
}); });
return pe;
}
Kc++;
[-1, 1].forEach(function (me) {
var ne = Yd[0] + ge[0] * he * me - $d[0] * ce.h / 2, oe = Yd[1] + ge[2] * he * me - $d[2] * ce.h / 2;
Gc("montante", [ne, Zd, oe], [ne, le(me), oe], $d, ce, { tesoura: be, montante: be + ":m" + Kc, lado: me });
});
}
function Mc(Yd) {
if (Yd.modo === "nao") return false;
var Zd = va(mb, jb, Yd);
return Zd.length > 0 && !(Yd.topo > Math.max.apply(null, Zd) + Math.max(0.10, Fc));
}
var Nc = [];
var Oc = 0, Pc = [];
cc.forEach(function (Yd) { Yd.linhas.forEach(function (Zd) {
if (nb.obra) {
var _d = [], $d = Zd.ponta ? 0.35 : 0.06;
yb.forEach(function (ee) {
var fe = Yd.td[0] * (c(ee.ax, 0) + c(ee.bx, 0)) / 2 + Yd.td[1] * (c(ee.az, 0) + c(ee.bz, 0)) / 2;
if (Math.abs(fe - Zd.t) > $d) return;
var ge = Yd.d[0] * c(ee.ax, 0) + Yd.d[1] * c(ee.az, 0), he = Yd.d[0] * c(ee.bx, 0) + Yd.d[1] * c(ee.bz, 0);
_d.push([Math.min(ge, he) - 0.05, Math.max(ge, he) + 0.05]);
});
Nc.push({ t: Zd.t, tipo: "obra", parede: null, ponta: Zd.ponta, G: Yd, int: _d });
return;
}
var ae = ec(Zd.t, Yd), be = Zd.t, ce, de = Yd.tmin;
if (nb.tesoura) {
if (Zd.ponta && ae) { ce = "parede"; be = ae.tw; } else ce = "tesoura";
} else {
if (ae) { ce = "parede"; be = ae.tw; } else ce = tb === "aco" ? "tesoura" : "pontalete";
}
if (Zd.ponta && ce !== "parede") be = Zd.t + (be <= de + 1e-9 ? 1 : -1) * 0.5 * (uc.w || uc.b || 0.06);
if (ae && ce === "parede" && Mc(ae.w)) gc[String(ae.w.id)] = 1;
Nc.push({ t: be, tipo: ce, parede: ae ? ae.w.id : null, ponta: Zd.ponta, G: Yd, int: ce === "tesoura" ? [] : (ce === "parede" ? fc(be, Yd) : [[-Infinity, Infinity]]) });
}); });
var Qc = null, Rc = 0, Sc = 0;
function Tc(Yd) { var Zd = Yd.plano || {}, _d = Math.sqrt((Zd.bx || 0) * (Zd.bx || 0) + (Zd.bz || 0) * (Zd.bz || 0)); return _d > 1e-6 ? { d: [Zd.bx / _d, Zd.bz / _d] } : null; }
Nc.forEach(function (Yd) {
var Zd = Yd.tipo === "parede" && nb.tesoura;
if (Yd.tipo !== "tesoura" && !Zd) return;
var _d = Yd.G, $d = _d.d, ae = _d.td;
var be = Math.min(_d.tmax - 1e-6, Math.max(_d.tmin + 1e-6, Yd.t));
w(Tb, be, $d, ae).forEach(function (ce) {
var de = ce[0], ee = ce[1]; if (!(ee - de > 0.6)) return;
function fe(ne) { return [$d[0] * ne + ae[0] * Yd.t, $d[1] * ne + ae[1] * Yd.t]; }
var ge = [de, ee];
e(jb.aguasCalc).forEach(function (ne) { e(ne.pecas).forEach(function (oe) {
var pe = oe.pts; for (var qe = 0; qe < pe.length; qe++) {
var re = [pe[qe].x, pe[qe].z], se = [pe[(qe + 1) % pe.length].x, pe[(qe + 1) % pe.length].z];
var te = ae[0] * re[0] + ae[1] * re[1] - Yd.t, ue = ae[0] * se[0] + ae[1] * se[1] - Yd.t;
if ((te < 0) === (ue < 0) || Math.abs(te - ue) < 1e-12) continue;
var ve = te / (te - ue), we = [re[0] + ve * (se[0] - re[0]), re[1] + ve * (se[1] - re[1])], xe = $d[0] * we[0] + $d[1] * we[1];
if (xe > de + 0.02 && xe < ee - 0.02) ge.push(xe);
}
}); });
ge.sort(function (ne, oe) { return ne - oe; });
var he = []; ge.forEach(function (ne) { if (!he.length || ne - he[he.length - 1] > 0.02) he.push(ne); });
function ie(ne) { var oe = fe(ne); return _d.aguas.some(function (pe) { return e(pe.pecas).some(function (qe) { return mb.dentro(oe, qe.pts.map(function (re) { return [re.x, re.z]; })); }); }); }
var je = [], ke = null;
for (var le = 0; le + 1 < he.length; le++) {
var me = ie((he[le] + he[le + 1]) / 2);
if (me) { if (!ke) { ke = [le, le + 1]; je.push(ke); } else ke[1] = le + 1; } else ke = null;
}
je.forEach(function (ne) {
var oe = he.slice(ne[0], ne[1] + 1), pe = oe[0], qe = oe[oe.length - 1];
var re = Math.abs(pe - de) < 0.03, se = Math.abs(qe - ee) < 0.03, te = re && se;
if (!re && !se) { Sc++; return; }
if (qe - pe < 0.3) return;
var ue = oe.map(function ($e) { var af = fe($e), bf = nc(af[0], af[1]); return bf == null ? sb : bf; });
var ve = [oe[0]], we = [ue[0]];
for (var xe = 1; xe < oe.length - 1; xe++) {
var ye = (ue[xe] - we[we.length - 1]) / (oe[xe] - ve[ve.length - 1]), ze = (ue[xe + 1] - ue[xe]) / (oe[xe + 1] - oe[xe]);
if (Math.abs(ye - ze) > 1e-4) { ve.push(oe[xe]); we.push(ue[xe]); }
}
ve.push(oe[oe.length - 1]); we.push(ue[ue.length - 1]);
Yd.int.push([pe - 0.05, qe + 0.05]);
var Ae = !te && !Zd;
if (Ae) Rc++;
if (!Zd && te) {
Oc++; Pc.push(qe - pe);
if (tb === "aco" && !nb.viga) {
var Be = Math.max.apply(null, we) - sb, Ce = (qe - pe) / 12;
if (Be < Ce - 1e-6 && (!Qc || Be / (qe - pe) < Qc.h / Qc.v)) Qc = { h: Be, v: qe - pe, min: Ce };
}
}
var De = Zd ? "oitao-" + g(Yd.t) : (Ae ? "mt" + Rc : "tes" + Oc), Ee = tb === "aco" ? Ob : Ib("linha", L.linha), Fe = tb === "aco" ? Pb : Ib("pendural", L.pendural), Ge = tb === "aco" ? Pb : Ib("escora", L.escora), He = tb === "aco" ? Pb : L.montante;
function Ie($e, af) { var bf = fe($e); return [bf[0], af, bf[1]]; }
var Je = Ee.h, Ke = sb;
var Le = nb.viga ? (tb === "aco" ? "viga-aco" : "viga") : (tb === "aco" ? "banzo" : "perna"), Me = tb === "aco" ? "pilar-aco" : "pontalete";
if (!Zd && !nb.viga) Gc(tb === "aco" ? "banzo-inferior" : "linha", Ie(pe, Ke), Ie(qe, Ke), Hc, Ee, { tesoura: De });
for (var Ne = 0; Ne + 1 < ve.length; Ne++) {
var Oe = Ie(ve[Ne], we[Ne]), Pe = Ie(ve[Ne + 1], we[Ne + 1]);
if (Math.abs(we[Ne + 1] - we[Ne]) < 1e-6) Gc(Le, Oe, Pe, Hc, uc, { tesoura: De });
else Gc(Le, Oe, Pe, Jc(ca(Pe, Oe)), uc, { tesoura: De });
}
if (nb.viga && !Zd) {
for (var Qe = 0; Qe < ve.length; Qe++) {
var Re = Qe === 0 || Qe === ve.length - 1;
if (Re && tb === "aco" && !(Ae && ((Qe === 0 && !re) || (Qe === ve.length - 1 && !se)))) continue;
if (!Re && !(we[Qe] > we[Qe - 1] - 1e-6 && we[Qe] > we[Qe + 1] - 1e-6)) continue;
var Se = fe(ve[Qe]), Te = ic(Se[0], Se[1]), Ue = Te ? Te.topo : c(jb.elevNivel, 0);
if (tb !== "aco" && !Te) continue;
var Ve = tb !== "aco" && Te && Te.tipo === "pilar" && Te.pilarMadeira ? { b: Math.max(0.08, Te.circ ? Te.d : Te.hx * 2), h: Math.max(0.08, Te.circ ? Te.d : Te.hz * 2) } : rc;
if (we[Qe] - Ue > 0.1) Gc(Me, [Se[0], Ue, Se[1]], [Se[0], we[Qe], Se[1]], [$d[0], 0, $d[1]], Ve, { tesoura: De, apoio: Te ? Te.tipo : "nivel" });
}
}
var We = [$d[0], 0, $d[1]];
for (var Xe = 0; !Zd && !nb.viga && Xe < ve.length; Xe++) {
var Ye = Xe === 0 || Xe === ve.length - 1;
if (Ye && !(Ae && ((Xe === 0 && !re) || (Xe === ve.length - 1 && !se)))) continue;
if (!Ye && !(we[Xe] > we[Xe - 1] - 1e-6 && we[Xe] > we[Xe + 1] - 1e-6)) continue;
var Ze = ve[Xe], _e = we[Xe];
if (_e - (Ke + Je) < 0.08) continue;
Gc(tb === "aco" ? "pendural-aco" : "pendural", Ie(Ze, Ke + Je), Ie(Ze, _e), We, Fe, { tesoura: De });
[-1, 1].forEach(function ($e) {
if (($e < 0 && !re) || ($e > 0 && !se)) return;
var af = $e < 0 ? ve[0] : ve[ve.length - 1], bf = Math.abs(Ze - af);
if (bf < 2 - 1e-6) return;
var cf = Ze + (af - Ze) * 0.5, df = fe(cf), ef = nc(df[0], df[1]); if (ef == null) return;
Gc(tb === "aco" ? "diag" : "escora", Ie(Ze, Ke + Je), Ie(cf, ef), Jc(ca(Ie(cf, ef), Ie(Ze, Ke + Je))), Ge, { tesoura: De });
if (bf >= 3.5 - 1e-6 && ef - (Ke + Je) > 0.08) { if (tb === "aco") Gc("montante-aco", Ie(cf, Ke + Je), Ie(cf, ef), We, He, { tesoura: De }); else Lc(df, Ke, ef, We, [ae[0], 0, ae[1]], De); }
});
}
});
});
});
var Uc = [], Vc = 0;
if (nb.tesoura) e(jb.linhas).forEach(function (Yd) {
if (Yd.tipo !== "espigao" && Yd.tipo !== "rincao") return;
var Zd = [Yd.a.x, Yd.a.z], _d = [Yd.b.x, Yd.b.z], $d = _d[0] - Zd[0], ae = _d[1] - Zd[1], be = Math.sqrt($d * $d + ae * ae); if (!(be > 0.3)) return;
var ce = $d / be, de = ae / be, ee = [0, be];
for (var fe = 0; fe < Tb.length; fe++) {
var ge = Tb[fe], he = Tb[(fe + 1) % Tb.length], ie = he[0] - ge[0], je = he[1] - ge[1], ke = ce * je - de * ie; if (Math.abs(ke) < 1e-12) continue;
var le = ge[0] - Zd[0], me = ge[1] - Zd[1], ne = (le * je - me * ie) / ke, oe = (le * de - me * ce) / ke;
if (oe >= -1e-9 && oe <= 1 + 1e-9 && ne > 0 && ne < be) ee.push(ne);
}
ee.sort(function (Ke, Le) { return Ke - Le; });
for (var pe = 0; pe + 1 < ee.length; pe++) {
var qe = ee[pe], re = ee[pe + 1]; if (re - qe < 0.6) continue;
var se = [Zd[0] + ce * (qe + re) / 2, Zd[1] + de * (qe + re) / 2]; if (!mb.dentro(se, Tb)) continue;
var te = [Zd[0] + ce * qe, Zd[1] + de * qe], ue = [Zd[0] + ce * re, Zd[1] + de * re], ve = nc(te[0], te[1]), we = nc(ue[0], ue[1]);
if (ve == null || we == null) continue;
if (ve > we) { var xe = te; te = ue; ue = xe; var ye = ve; ve = we; we = ye; }
Vc++;
var ze = (Yd.tipo === "espigao" ? "esp" : "rin") + Vc, Ae = tb === "aco" ? Ob : Ib("linha", L.linha), Be = Ae.h;
var Ce = [ue[0] - te[0], 0, ue[1] - te[1]]; Ce = ha(Ce);
var De = [te[0], ve, te[1]], Ee = [ue[0], we, ue[1]];
if (nb.viga) {
Gc(tb === "aco" ? "viga-aco" : "viga", De, Ee, Jc(ca(Ee, De)), uc, { tesoura: ze });
if (ac(ue)) { var Fe = ic(ue[0], ue[1]), Ge = Fe ? Fe.topo : c(jb.elevNivel, 0); if (we - Ge > 0.1) Gc(tb === "aco" ? "pilar-aco" : "pontalete", [ue[0], Ge, ue[1]], Ee, Ce, rc, { tesoura: ze, apoio: Fe ? Fe.tipo : "nivel" }); }
Uc.push({ a: te, b: ue, tipo: Yd.tipo });
continue;
}
Gc(tb === "aco" ? "banzo-inferior" : "linha", [te[0], sb, te[1]], [ue[0], sb, ue[1]], Hc, Ae, { tesoura: ze });
Gc(tb === "aco" ? "banzo" : "perna", De, Ee, Jc(ca(Ee, De)), uc, { tesoura: ze });
if (we - (sb + Be) > 0.08 && ac(ue)) Gc(tb === "aco" ? "pendural-aco" : "pendural", [ue[0], sb + Be, ue[1]], Ee, Ce, tb === "aco" ? Pb : Ib("pendural", L.pendural), { tesoura: ze });
var He = u(te, ue);
if (He >= 2 - 1e-6) {
var Ie = [(te[0] + ue[0]) / 2, (te[1] + ue[1]) / 2], Je = nc(Ie[0], Ie[1]);
if (Je != null) {
Gc(tb === "aco" ? "diag" : "escora", [ue[0], sb + Be, ue[1]], [Ie[0], Je, Ie[1]], Jc(ca([Ie[0], Je, Ie[1]], [ue[0], sb + Be, ue[1]])), tb === "aco" ? Pb : Ib("escora", L.escora), { tesoura: ze });
if (He >= 3.5 - 1e-6 && Je - (sb + Be) > 0.08) { if (tb === "aco") Gc("montante-aco", [Ie[0], sb + Be, Ie[1]], [Ie[0], Je, Ie[1]], Ce, Pb, { tesoura: ze }); else Lc(Ie, sb, Je, Ce, [-Ce[2], 0, Ce[0]], ze); }
}
}
Uc.push({ a: te, b: ue, tipo: Yd.tipo });
}
});
if (nb.tesoura && !Oc && !Nc.some(function (Yd) { return Yd.tipo === "parede"; })) pb.push("Nenhuma tesoura coube neste contorno: confira o telhado.");
if (Qc) pb.push("Tesoura metálica BAIXA: " + j(Qc.h * 100, 0) + " cm de altura num vão de " + j(Qc.v) + " m — abaixo da altura mínima recomendada de " + j(Qc.min * 100, 0) +
" cm (vão/12, VALOR DE PARTIDA: proporção usual de projeto, confirmar no cálculo da Metálica). Suba a inclinação para ≥ " + j(Math.ceil(2 * Qc.min / Qc.v * 1000) / 10, 1) + " % ou use treliça de banzos paralelos/viga de alma cheia.");
if (Sc) pb.push(Sc + " trecho(s) de linha de tesoura sem parede em nenhuma das pontas (contorno em U fechado, pátio): não gerados — confira o apoio das terças ali.");
var Wc = ob && d(ob.vaoMaxEntreApoios) ? ob.vaoMaxEntreApoios : null, Xc, Yc;
if (!nb.caibro) {
Xc = Wc != null ? Wc : 1.5;
Yc = Wc != null ? "vão máximo da telha " + j(Wc) + " m — " + ob.vaoFonte + (ob.vaoPartida ? " (VALOR DE PARTIDA na carga — conferir)" : "") : "VALOR DE PARTIDA 1,50 m — conferir: a telha não tem vão máximo verificado";
} else if (ob && d(ob.tercaMaxM)) { Xc = ob.tercaMaxM; Yc = ob.tercaFonte; }
else { Xc = M.terca.m; Yc = M.terca.fonte; }
if (Ab && d(Ab.espTerca) && Ab.espTerca > 0 && tb !== "aco" && Ab.espTerca < Xc + 1e-9) { Xc = Ab.espTerca; Yc = "calculado pelo módulo Madeira (laço de cálculo)"; }
qb.push("Terças a ≤ " + j(Xc) + " m no plano do telhado — " + Yc);
var Zc = ob && d(ob.caibroM) ? ob.caibroM : M.caibro.m;
if (Mb) qb.push("Caibros a ≤ " + j(Zc) + " m — " + (ob && d(ob.caibroM) ? ob.caibroFonte : M.caibro.fonte));
var _c = ob && ob.galga && d(ob.galga.m) ? ob.galga.m : null;
var $c = !!(ob && ob.galga && ob.galga.minima && _c != null);
if (Nb) {
if (_c == null) { _c = 0.32; qb.push("Galga das ripas 0,32 m — VALOR DE PARTIDA — conferir (eixo de aferição do SINAPI, p. 36; o real é a galga do fabricante da telha)"); }
else qb.push("Galga das ripas " + j(_c, 3) + " m — " + (ob.galga.partida ? "VALOR DE PARTIDA — conferir: " : "") + ob.galga.fonte);
}
var ad = 0, bd = 0, cd = 0, dd = [];
var ed = [], fd = [];
zb.forEach(function (Yd, Zd) {
var _d = ta(Yd), $d = _d.d, ae = _d.td, be = _d.f, ce = Yd.aresta >= 0 ? e(jb.arestasCalc)[Yd.aresta] : null;
var de = Cc(be), ee = de.tercas, fe = de.caibros, ge = de.ripas;
e(Yd.pecas).forEach(function (he) {
var ie = he.pts.map(function (Re) { return [Re.x, Re.z]; }); if (ie.length < 3) return;
var je = Infinity, ke = -Infinity, le = Infinity, me = -Infinity;
ie.forEach(function (Re) { var Se = $d[0] * Re[0] + $d[1] * Re[1], Te = ae[0] * Re[0] + ae[1] * Re[1]; if (Se < je) je = Se; if (Se > ke) ke = Se; if (Te < le) le = Te; if (Te > me) me = Te; });
var ne = ce ? $d[0] * ce.parede.a.x + $d[1] * ce.parede.a.z : je;
if (!(ne > je - 1e-6)) ne = je;
var oe = _d.n;
function pe(Re, Se, Te) { var Ue = $d[0] * Re + ae[0] * Se, Ve = $d[1] * Re + ae[1] * Se; return [Ue, _d.y(Ue, Ve) + Te, Ve]; }
var qe = -Infinity; Tb.forEach(function (Re) { var Se = $d[0] * Re[0] + $d[1] * Re[1]; if (Se > qe) qe = Se; });
var re = Lb.w != null ? Lb.w : Lb.b, se = ne + re / 2 / be, te = Math.min(ke, qe) - (re / 2 + 0.03) / be, ue = [];
if (te - se > 0.05) {
var ve = Math.max(1, Math.ceil((te - se) * be / Xc - 1e-9));
for (var we = 0; we <= ve; we++) ue.push(se + (te - se) * we / ve);
} else ue.push((ne + ke) / 2);
var xe = [];
ue.forEach(function (Re, Se) {
v(ie, Re, $d, ae).forEach(function (Te) {
if (Te[1] - Te[0] < 0.2) return;
var Ue = pe(Re, Te[0], ee), Ve = pe(Re, Te[1], ee);
var We = tb === "aco" ? Gc("terca", Ue, Ve, oe, Lb, { agua: Zd, fileira: Se }) : Gc("terca", Ue, Ve, oe, Lb, { agua: Zd, fileira: Se });
xe.push({ u: Re, t0: Te[0], t1: Te[1], o: We });
if (nb.obra) wb.push({ ia: Zd, d: $d, td: ae, f: be, up: oe, u: Re, t0: Te[0], t1: Te[1], o: We, baseT: ee, S: _d });
});
});
if (false) xe.forEach(function (Re) {
var Se = Re.t1 - Re.t0, Te = Math.max(1, Math.ceil(Se / _b.m - 1e-9));
for (var Ue = 1; Ue < Te || (Te === 1 && Ue === 1); Ue++) {
var Ve = Te === 1 ? (Re.t0 + Re.t1) / 2 : Re.t0 + Se * Ue / Te, We = pe(Re.u, Ve, ee);
if (We[1] - sb < 0.12) break;
var Xe = Yb.some(function (Ye) { return Ye.topo > sb - 0.6 && Ye.base < sb && z([We[0] - 0.01, We[2]], [We[0] + 0.01, We[2]], Ye, 0.05); });
if (!Xe) mc(We[0], We[2], We[1], { agua: Zd });
cd++; Re.o.nAp = (Re.o.nAp || 0) + 1;
if (Te === 1) break;
}
});
xe.forEach(function (Re) {
Re.o.sup = [];
Nc.forEach(function (Se) {
var Te = Se.G.td; if (Math.abs(ae[0] * Te[0] + ae[1] * Te[1]) < 0.99) return;
var Ue = ae[0] * (Te[0] * Se.t) + ae[1] * (Te[1] * Se.t);
if (Ue < Re.t0 - 1e-6 || Ue > Re.t1 + 1e-6) return;
var Ve = pe(Re.u, Ue, ee), We = Ve[0], Xe = Ve[2], Ye = Ve[1] - 0.0, Ze = Se.G.d[0] * We + Se.G.d[1] * Xe;
if (!Se.int.some(function (_e) { return Ze >= _e[0] && Ze <= _e[1]; })) {
if (Se.tipo !== "parede" || nb.tesoura || tb === "aco" || !mc(We, Xe, Ye, { agua: Zd })) return;
}
else if (Se.tipo === "pontalete" && !mc(We, Xe, Ye, { agua: Zd })) return;
cd++; Re.o.nAp = (Re.o.nAp || 0) + 1; Re.o.sup.push([We, Xe]);
});
Re.o.tA = Re.t0; Re.o.tB = Re.t1; Re.o.aguaS = { d: $d, td: ae };
});
var ye = 0, ze = 0;
if (Mb) {
var Ae = Math.max(1, Math.ceil((me - le - Mb.b) / Zc - 1e-9));
for (var Be = 0; Be <= Ae; Be++) {
var Ce = le + Mb.b / 2 + (me - le - Mb.b) * Be / Ae;
w(ie, Ce, $d, ae).forEach(function (Re) {
if (Re[1] - Re[0] < 0.15) return;
Gc("caibro", pe(Re[0], Ce, fe), pe(Re[1] - 0.01 / be, Ce, fe), oe, Mb || L.caibro, { agua: Zd });
ye++;
xe.forEach(function (Se) { if (Se.u >= Re[0] - 1e-6 && Se.u <= Re[1] + 1e-6 && Ce >= Se.t0 - 1e-6 && Ce <= Se.t1 + 1e-6) bd++; });
});
}
if (ce && ce.define && c(ce.beiralM, 0) > 0) {
var De = je, Ee = v(ie, De + 1e-4, $d, ae)[0];
if (Ee) {
var Fe = fe + (Mb || L.caibro).h * be;
var Ge = pe(De, Ee[0], Fe), He = pe(De, Ee[1], Fe);
var Ie = [-$d[0] * L.testeira.b / 2, -$d[1] * L.testeira.b / 2];
Gc("testeira", [Ge[0] + Ie[0], Ge[1] - L.testeira.h / 2, Ge[2] + Ie[1]], [He[0] + Ie[0], He[1] - L.testeira.h / 2, He[2] + Ie[1]], [$d[0], 0, $d[1]], { b: L.testeira.h, h: L.testeira.b }, { agua: Zd });
}
}
}
if (Nb) {
var Je = je + 0.03 / be, Ke = ke - (Nb.b / 2 + 0.02) / be, Le = Math.max(1, Math.ceil((Ke - Je) * be / _c - 1e-9));
var Me = [], Ne = ra(ob, (ke - je) * be, Nb, be, Dc.esp * be);
if (Ne) {
Ne.ripas.forEach(function (Re) { Me.push(je + Re / be); });
fd.push({ agua: Zd, n: Ne.n, modo: Ne.modo, galga: Ne.galga, galgaMedia: Ne.galgaMedia, arremate: Ne.arremate, rampa: (ke - je) * be, dupla: !!Ne.dupla, comprimentoPeca: Ne.comprimentoPeca, garra: Ne.garra, ripas: Ne.ripas.slice(), duplaS: Ne.dupla ? Ne.dupla.s : null });
if (Ne.dupla) {
var Oe = je + Ne.dupla.s / be;
v(ie, Oe, $d, ae).forEach(function (Re) {
if (Re[1] - Re[0] < 0.1) return;
Gc("ripa", pe(Oe, Re[0], ge), pe(Oe, Re[1], ge), oe, Nb, { agua: Zd, beiral: true });
Gc("ripa", pe(Oe, Re[0], ge + Nb.h * be), pe(Oe, Re[1], ge + Nb.h * be), oe, Nb, { agua: Zd, beiral: true, dupla: true });
ze += 2 * (Re[1] - Re[0]);
ad += 2 * Math.max(1, Math.round((Re[1] - Re[0]) / Zc) + 1);
});
}
}
else if ($c) {
for (var Pe = Je; Pe < Ke - 1e-6; Pe += _c / be) Me.push(Pe);
if ((Ke - Me[Me.length - 1]) * be < 0.06 && Me.length > 1) Me[Me.length - 1] = Ke; else Me.push(Ke);
}
else for (var Qe = 0; Qe <= Le; Qe++) Me.push(Je + (Ke - Je) * Qe / Le);
Me.forEach(function (Re) {
v(ie, Re, $d, ae).forEach(function (Se) {
if (Se[1] - Se[0] < 0.1) return;
Gc("ripa", pe(Re, Se[0], ge), pe(Re, Se[1], ge), oe, Nb, { agua: Zd });
ze += Se[1] - Se[0];
ad += Math.max(1, Math.round((Se[1] - Se[0]) / Zc) + 1);
});
});
}
if (nb.osb) Ac.push({ agua: Zd, pts: ie.map(function (Re) { return [g(Re[0]), g(Re[1])]; }), base: g(ge), e: zc });
dd.push(ze);
ed.push({ agua: Zd, umin: je, umax: ke, uW: ne, tmin: le, tmax: me, rampa: (ke - je) * be, nCaibros: ye, nTercas: ue.length,
areaInc: Math.abs(ie.reduce(function (Re, Se, Te) { var Ue = ie[(Te + 1) % ie.length]; return Re + Se[0] * Ue[1] - Ue[0] * Se[1]; }, 0)) / 2 * be,
fiadas: Ne ? { n: Ne.n, galgaMedia: Ne.galgaMedia, galga: Ne.galga, modo: Ne.modo } : null });
});
});
(function Yd() {
var Zd = rb.filter(function (Me) { return Me.p === "terca"; }), _d = [];
function $d(Me) { var Ne = ca(Me.b, Me.a), Oe = ga(Ne); return [Ne[0] / Oe, Ne[1] / Oe, Ne[2] / Oe]; }
for (var ae = 0; ae < Zd.length; ae++) {
var be = Zd[ae]; if (_d.indexOf(be) >= 0) continue;
for (var ce = ae + 1; ce < Zd.length; ce++) {
var de = Zd[ce]; if (_d.indexOf(de) >= 0) continue;
var ee = $d(be), fe = $d(de), ge = fa(ee, fe); if (Math.abs(ge) < 0.999) continue;
var he = ge > 0 ? de.a : de.b, ie = ge > 0 ? de.b : de.a;
var je = ca(he, be.a), ke = fa(je, ee), le = da(be.a, ee, ke), me = ca(he, le);
var ne = Math.sqrt(me[0] * me[0] + me[2] * me[2]), oe = Math.abs(me[1]);
var pe = fa(ca(ie, be.a), ee), qe = Math.max(0, Math.min(ke, pe)), re = Math.min(be.L, Math.max(ke, pe));
if (ne > 0.30 || oe > 0.15 || re - qe < 0.3) continue;
var se = [me[0] / 2, me[1] / 2, me[2] / 2], te = Math.min(0, ke, pe), ue = Math.max(be.L, ke, pe);
be.a = ia(da(da(be.a, ee, te), se)); be.b = ia(da(da(be.a, ee, 0), ee, ue - te)); be.L = g(ue - te);
be.up = ia(ha(da(be.up, de.up))); be.nAp = Math.max(be.nAp || 0, de.nAp || 0); be.cumeeira = true;
if (be.sup || de.sup) be.sup = e(be.sup).concat(e(de.sup));
_d.push(de);
}
}
var ve = rb.filter(function (Me) { return /^(pendural|montante)/.test(Me.p); });
for (var we = 0; we < ve.length; we++) {
var xe = ve[we]; if (_d.indexOf(xe) >= 0) continue;
for (var ye = we + 1; ye < ve.length; ye++) {
var ze = ve[ye]; if (_d.indexOf(ze) >= 0) continue;
if (xe.montante && ze.montante && (xe.montante === ze.montante || xe.lado !== ze.lado)) continue;
if (Math.sqrt(Math.pow(xe.a[0] - ze.a[0], 2) + Math.pow(xe.a[2] - ze.a[2], 2)) > 0.12) continue;
if (!!xe.montante !== !!ze.montante) { _d.push(xe.montante ? xe : ze); if (xe.montante) break; continue; }
var Ae = Math.min(xe.a[1], ze.a[1]), Be = Math.max(xe.b[1], ze.b[1]);
if (ze.tesoura && /^tes/.test(ze.tesoura) && !/^tes/.test(String(xe.tesoura))) { xe.tesoura = ze.tesoura; xe.p = ze.p; }
xe.a = ia([xe.a[0], Ae, xe.a[2]]); xe.b = ia([xe.a[0], Be, xe.a[2]]); xe.L = g(Be - Ae);
_d.push(ze);
}
}
var Ce = rb.filter(function (Me) { return Me.p === "pontalete"; });
for (var De = 0; De < Ce.length; De++) {
var Ee = Ce[De]; if (_d.indexOf(Ee) >= 0) continue;
for (var Fe = De + 1; Fe < Ce.length; Fe++) {
var Ge = Ce[Fe]; if (_d.indexOf(Ge) >= 0) continue;
if (Math.sqrt(Math.pow(Ee.a[0] - Ge.a[0], 2) + Math.pow(Ee.a[2] - Ge.a[2], 2)) > 0.30) continue;
var He = (Ee.a[0] + Ge.a[0]) / 2, Ie = (Ee.a[2] + Ge.a[2]) / 2, Je = Math.max(Ee.a[1], Ge.a[1]), Ke = (Ee.b[1] + Ge.b[1]) / 2;
Ee.a = ia([He, Je, Ie]); Ee.b = ia([He, Ke, Ie]); Ee.L = g(Ke - Je);
_d.push(Ge);
}
}
if (_d.length) for (var Le = rb.length - 1; Le >= 0; Le--) if (_d.indexOf(rb[Le]) >= 0) rb.splice(Le, 1);
cd = 0; rb.forEach(function (Me) { if (Me.p === "terca") { cd += Me.nAp || 0; delete Me.nAp; } });
})();
e(jb.linhas).forEach(function (Yd) {
if (Yd.tipo !== "espigao" && Yd.tipo !== "rincao") return;
var Zd = null; e(Yd.aguas).forEach(function (ae) { var be = e(jb.aguasCalc)[ae], ce = be && be.plano; if (!ce || Math.sqrt(ce.bx * ce.bx + ce.bz * ce.bz) < 1e-6) return; var de = Cc(ta(be).f).tercas; if (Zd == null || de < Zd) Zd = de; });
if (Zd == null) Zd = vc;
var _d = [Yd.a.x, Yd.a.y + Zd, Yd.a.z], $d = [Yd.b.x, Yd.b.y + Zd, Yd.b.z];
if (ga(ca($d, _d)) < 0.3) return;
Gc(Yd.tipo, _d, $d, Jc(ca($d, _d)), tb === "aco" ? Lb : Ib("espigao", L.espigao), {});
});
if (tb !== "aco" && e(jb.linhas).some(function (Yd) { return Yd.tipo === "espigao" || Yd.tipo === "rincao"; })) Jb("espigao", L.espigao);
var gd = null;
if (Bb != null && tb !== "aco" && !Cb) {
var hd = b("BimTelhadoAuto", "./bimtelhadoauto.js"), id = rb.filter(function (Yd) { return Yd.p === "pontalete" && Yd.apoio === "laje"; });
if (hd && hd.distribuicao && id.length) {
var jd = hd.distribuicao(e(kb && kb.caixas), id.map(function (Yd) { return { x: Yd.a[0], z: Yd.a[2] }; }), { cota: sb, distMeio: Bb, bViga: L.vigadist.b, bPontalete: Ib("pontalete", L.pontalete).b });
gd = { distMeio: jd.distMeio, vigas: jd.vigas.length, pontaletes: 0, semApoio: jd.semApoio.length };
if (jd.vigas.length) Jb("vigadist", Ib("vigadist", L.vigadist));
var kd = Ab && Ab.vigasDistribuicao && Ab.vigasDistribuicao.calco ? Ab.vigasDistribuicao.calco : null, ld = kd && d(kd.h) ? kd.h : 0.05;
jd.vigas.forEach(function (Yd) {
var Zd = Ib("vigadist", L.vigadist), _d = id[Yd.pontos[0].i].a[1], $d = g(_d + ld + Zd.h / 2), ae = Yd.b[0] - Yd.a[0], be = Yd.b[1] - Yd.a[1], ce = Math.sqrt(ae * ae + be * be) || 1, de = ae / ce, ee = be / ce;
Gc("vigadist", [Yd.aFis[0], $d, Yd.aFis[1]], [Yd.bFis[0], $d, Yd.bFis[1]], Hc, Zd, { apoio: "laje", apoioId: Yd.laje, vd: Yd.id, apoiosVd: Yd.apoios, ext0: Yd.ext[0], ext1: Yd.ext[1], espApoio: Yd.espApoio, cargas: Yd.pontos.map(function (fe) { return { x: fe.x, z: fe.z, s: fe.s }; }) });
[[Yd.a, 0], [Yd.b, 1]].forEach(function (fe) {
var ge = Yd.espApoio[fe[1]], he = g(_d + ld / 2), ie = de * ge / 2, je = ee * ge / 2;
Gc("coxim", [g(fe[0][0] - ie), he, g(fe[0][1] - je)], [g(fe[0][0] + ie), he, g(fe[0][1] + je)], Hc, { b: Zd.b, h: ld, calc: !!kd, partida: !kd, fonte: kd ? "verificado no módulo Madeira (σc90, NBR 7190-1:2022 6.3.3)" : "VALOR DE PARTIDA: coxim 5 cm sobre a parede — o cálculo da madeira dimensiona" }, { apoio: "laje", apoioId: Yd.laje, vd: Yd.id });
});
Yd.pontos.forEach(function (fe) { var ge = id[fe.i]; ge.a = ia([ge.a[0], _d + ld + Zd.h, ge.a[2]]); ge.L = g(ge.b[1] - ge.a[1]); ge.viga = Yd.id; gd.pontaletes++; });
});
if (jd.vigas.length) qb.push("Viga de distribuição (madeira sobre COXINS nas paredes/vigas, com folga acima da flecha; vai até a face oposta da parede): " + jd.vigas.length + " viga(s) levam " + gd.pontaletes + " pontalete(s) que cairiam no MEIO da laje (> " + j(jd.distMeio) + " m do eixo da parede/viga mais perto) para as paredes — critério e seção em t.calcMadeira (premissa da RA, o RT confirma).");
if (jd.aviso) pb.push(jd.aviso);
}
}
if (Ab && Ab.contravento && tb !== "aco") {
var md = 0, nd = rb.filter(function (Yd) { return Yd.p === "pontalete"; });
nd.forEach(function (Yd) {
var Zd = Yd.b[1] - Yd.a[1]; if (!(Zd > 0.6) || md >= 160) return;
[[Ub[0], Ub[1]], [Vb[0], Vb[1]]].forEach(function (_d) {
var $d = [Yd.a[0], Yd.b[1] - 0.5, Yd.a[2]], ae = [Yd.a[0] + _d[0] * 0.4, Yd.b[1] - 0.1, Yd.a[2] + _d[1] * 0.4], be = ca(ae, $d);
Gc("maofrancesa", $d, ae, Jc(be), { b: 0.08, h: 0.08 }, { maoFrancesa: true }); md++;
});
});
}
if (Ab && Ab.continua && tb !== "aco" && cc.length) {
var od = [], pd = cc[0];
function cortar(Yd, Zd) {
if (!(Yd.L > 6.0001) || Zd > 3) return [Yd];
var _d = pd.td[0] * Yd.a[0] + pd.td[1] * Yd.a[2], $d = pd.td[0] * Yd.b[0] + pd.td[1] * Yd.b[2], ae = Math.min(_d, $d), be = Math.max(_d, $d), ce = null, de = Infinity;
if (Math.abs(Math.abs($d - _d) - Yd.L) > 0.05 * Yd.L) return [Yd];
e(pd.linhas).forEach(function (ie) { if (ie.t > ae + 0.5 && ie.t < be - 0.5) { var je = Math.max(ie.t - ae, be - ie.t); if (je < de) { de = je; ce = ie.t; } } });
if (ce == null || de > Yd.L - 0.5) return [Yd];
var ee = (ce - _d) / ($d - _d), fe = [Yd.a[0] + (Yd.b[0] - Yd.a[0]) * ee, Yd.a[1] + (Yd.b[1] - Yd.a[1]) * ee, Yd.a[2] + (Yd.b[2] - Yd.a[2]) * ee], ge = i(Yd), he = i(Yd);
ge.b = ia(fe); ge.L = g(ga(ca(ge.b, ge.a))); ge.emenda = true; he.a = ia(fe); he.L = g(ga(ca(he.b, he.a))); he.emenda = true;
return cortar(ge, Zd + 1).concat(cortar(he, Zd + 1));
}
rb.forEach(function (Yd) { (Yd.p === "terca" ? cortar(Yd, 0) : [Yd]).forEach(function (Zd) { od.push(Zd); }); });
rb.length = 0; od.forEach(function (Yd) { rb.push(Yd); });
}
if (Ab && tb !== "aco" && !Cb) e(Ab.pecasMotor).forEach(function (Yd) {
if (!Yd || !/^[a-z]{3,12}$/.test(String(Yd.r))) return;
var Zd = [c(Yd.x0, 0), c(Yd.y0, 0), c(Yd.z0, 0)], _d = [c(Yd.x1, 0), c(Yd.y1, 0), c(Yd.z1, 0)], $d = ca(_d, Zd), ae = ga($d); if (!(ae > 0.05) || !(Yd.b > 0) || !(Yd.h > 0)) return;
var be = Math.abs($d[1]) > 0.98 * ae, ce = be ? [1, 0, 0] : (Math.abs($d[1]) < 0.02 * ae ? [0, 1, 0] : Jc($d));
Gc(Yd.r, Zd, _d, ce, { b: Yd.b, h: Yd.h, calc: true, partida: !!Ab.preliminar, fonte: "Calculada pelo módulo Madeira (NBR 7190-1:2022, " + f(Ab.sistema || "") + ")" }, {});
});
if (!nb.tesoura && !nb.obra) rb.filter(function (Yd) { return Yd.p === "espigao" || Yd.p === "rincao"; }).forEach(function (Yd) {
var Zd = u([Yd.a[0], Yd.a[2]], [Yd.b[0], Yd.b[2]]), _d = Math.max(1, Math.ceil(Zd / _b.m - 1e-9));
for (var $d = 1; $d <= _d; $d++) {
var ae = _d === 1 ? 0.5 : $d / _d; if (_d > 1 && $d === _d) break;
var be = Yd.a[0] + (Yd.b[0] - Yd.a[0]) * ae, ce = Yd.a[2] + (Yd.b[2] - Yd.a[2]) * ae, de = Yd.a[1] + (Yd.b[1] - Yd.a[1]) * ae;
mc(be, ce, de, { linha: Yd.p });
}
});
var qd = e(jb.linhas).filter(function (Yd) { return Yd.tipo === "espigao" || Yd.tipo === "rincao"; }).map(function (Yd) { return [[Yd.a.x, Yd.a.z], [Yd.b.x, Yd.b.z]]; });
var rd = Math.max(0.70, e(jb.arestasCalc).reduce(function (Yd, Zd) { return Math.max(Yd, c(Zd.beiralM, c(jb.beiralEf, 0))); }, 0) + 0.10);
var sd = 0, td = 0, ud = 0, vd = e(jb.arestasCalc).reduce(function (Yd, Zd) { return Math.max(Yd, c(Zd.beiralM, c(jb.beiralEf, 0))); }, 0) + 0.10;
rb.forEach(function (Yd) {
if (Yd.p !== "terca" || !Yd.sup) return;
var Zd = [Yd.a[0], Yd.a[2]], _d = [Yd.b[0], Yd.b[2]], $d = Yd.aguaS, ae = Yd.sup.map(function (le) { return $d.td[0] * le[0] + $d.td[1] * le[1]; });
function be(le) {
if (qd.some(function (me) { return $b(le, me[0], me[1]) < 0.15; })) return true;
return Yb.some(function (me) { return me.topo > sb - 0.6 && me.base < sb && !kc(me) && z([le[0] - 0.01, le[1]], [le[0] + 0.01, le[1]], me, 0.08); });
}
var ce = $d.td[0] * Zd[0] + $d.td[1] * Zd[1], de = $d.td[0] * _d[0] + $d.td[1] * _d[1], ee = Math.min(ce, de), fe = Math.max(ce, de);
if (!nb.obra && be(Zd)) ae.push(ce); if (!nb.obra && be(_d)) ae.push(de);
ae.sort(function (le, me) { return le - me; });
if (nb.obra) Yd.supObra = Yd.sup.slice();
var ge = ae.length >= (fe - ee > 0.8 ? 2 : 1);
if (nb.obra) {
var he = ae.length ? Math.max(ae[0] - ee, fe - ae[ae.length - 1]) : (fe - ee);
if (ae.length < 2 && fe - ee > 0.8) ge = false;
if (he > vd + 1e-6) ge = false;
if (he > ud) ud = he;
if (!ge) { sd++; Yd.semApoio = true; }
delete Yd.sup; delete Yd.tA; delete Yd.tB; delete Yd.aguaS;
for (var ie = 1; ie < ae.length; ie++) if (ae[ie] - ae[ie - 1] > td) td = ae[ie] - ae[ie - 1];
return;
}
if (ge) {
if (ae[0] - ee > rd + 1e-6 || fe - ae[ae.length - 1] > rd + 1e-6) ge = false;
for (var je = 1; je < ae.length; je++) { var ke = ae[je] - ae[je - 1]; if (ke > td) td = ke; if (ke > _b.m + 0.35 && !nb.obra) ge = false; }
}
if (!ge) { sd++; Yd.semApoio = true }
delete Yd.sup; delete Yd.tA; delete Yd.tB; delete Yd.aguaS;
});
if (lc) pb.push(lc + " pontalete(s) NÃO gerado(s): não há laje, viga nem parede embaixo (cota de apoio " + j(sb) + " m). Lance a laje/forro estrutural sob o telhado (ou use o modelo com tesoura) — essas terças estão sem esse apoio.");
if (sd && nb.obra) {
pb.push(sd + " terça(s) com menos de 2 apoios ou com ponta em balanço maior que " + j(vd) + " m (o beiral): NÃO verificadas pelo motor, que só verifica terça entre dois apoios — pior balanço " + j(ud) + " m. Lance a parede ou viga sob a ponta, ou confira as terças à mão.");
for (var wd = 0; wd < qb.length; wd++) if (/terças pelo motor NBR 14762 \(biapoiadas, isoladas\)/.test(qb[wd])) qb[wd] = qb[wd].replace("terças pelo motor NBR 14762 (biapoiadas, isoladas)", "terças com perfil de partida, NÃO verificadas pelo motor (" + sd + " terça(s) sem 2 apoios ou com balanço de " + j(ud) + " m)");
}
else if (sd) pb.push(sd + " terça(s) SEM apoio a cada ≤ " + j(_b.m) + " m (ou com balanço na ponta maior que o beiral + 10 cm): confira e lance o apoio delas.");
var xd = null;
if (nb.obra) {
var yd = 0.0127, zd = { forma: "barra", w: yd, h: yd, nome: "BR 1/2\" (D 12,70 mm) Gerdau" }, Ad = { forma: "ret", w: 0.06, h: 0.06, nome: "Calço de chapa de aço 60×60 mm" };
var Bd = Math.max(0, Math.round(c(ub.calc && ub.calc.correntes, 0))), Cd = 0, Dd = 0, Ed = 0, Fd = 0, Gd = [];
var Hd = {}; wb.forEach(function (Yd) { (Hd[Yd.ia] = Hd[Yd.ia] || []).push(Yd); });
function tDe(Yd, Zd) { return Yd.td[0] * Zd[0] + Yd.td[1] * Zd[1]; }
function nodo(Yd, Zd) { var _d = Yd.u, $d = Yd.d[0] * _d + Yd.td[0] * Zd, ae = Yd.d[1] * _d + Yd.td[1] * Zd; return da([$d, Yd.S.y($d, ae) + Yd.baseT, ae], Yd.up, Yd.o.h / 2); }
Object.keys(Hd).forEach(function (Yd) {
var Zd = Hd[Yd].slice().sort(function (le, me) { return le.u - me.u; });
Zd.forEach(function (le) { le.B = e(le.o.supObra).map(function (me) { return tDe(le, me); }).sort(function (me, ne) { return me - ne; }); });
for (var _d = 0; _d + 1 < Zd.length; _d++) {
var $d = Zd[_d], ae = Zd[_d + 1], be = Math.max($d.t0, ae.t0), ce = Math.min($d.t1, ae.t1);
if (!(ce - be > 0.3)) continue;
var de = $d.B.filter(function (le) { return le >= be - 0.06 && le <= ce + 0.06 && ae.B.some(function (me) { return Math.abs(me - le) < 0.06; }); });
if (de.length < 2) de = [be, ce];
var ee = de.length - 1, fe = [];
if (ee >= 2) { fe.push([de[0], de[1]]); fe.push([de[ee - 1], de[ee]]); }
else { var ge = de[1] - de[0], he = Math.min(ge / 2, 6); fe.push([de[0], de[0] + he]); fe.push([de[1] - he, de[1]]); }
fe.forEach(function (le, me) {
Fd++;
[[le[0], le[1]], [le[1], le[0]]].forEach(function (ne) {
Gc("contravento", nodo($d, ne[0]), nodo(ae, ne[1]), $d.up, zd, { mat: "aco", agua: +Yd, fileira: _d, lado: me }); Cd++;
});
});
if (Bd > 0) for (var ie = 0; ie + 1 < de.length; ie++) for (var je = 1; je <= Bd; je++) {
var ke = de[ie] + (de[ie + 1] - de[ie]) * je / (Bd + 1);
Gc("corrente", nodo($d, ke), nodo(ae, ke), $d.up, zd, { mat: "aco", agua: +Yd, fileira: _d, lado: ie }); Dd++;
}
if (_d === 0) Gd = de.map(function (le) { return g(le); });
}
});
wb.forEach(function (Yd) {
e(Yd.o.supObra).forEach(function (Zd) {
var _d = tDe(Yd, Zd), $d = Math.max(Yd.t0 + 0.03, Math.min(Yd.t1 - 0.03, _d)), ae = Zd[0] + Yd.td[0] * ($d - _d), be = Zd[1] + Yd.td[1] * ($d - _d), ce = Yd.S.y(ae, be);
Gc("calco", [ae, ce + 0.005, be], [ae, ce + Yd.baseT, be], [Yd.d[0], 0, Yd.d[1]], Ad, { mat: "aco", agua: Yd.ia, fileira: Yd.o.fileira, aConferir: true }); Ed++;
});
});
wb.forEach(function (Yd) { delete Yd.o.supObra; });
var Id = 0, Jd = {};
wb.forEach(function (Yd) { (Jd[Yd.ia] = Jd[Yd.ia] || []).push(Yd); });
Object.keys(Jd).forEach(function (Yd) {
var Zd = [], _d = Jd[Yd][0].f;
Jd[Yd].forEach(function (ae) { if (!Zd.some(function (be) { return Math.abs(be - ae.u) < 1e-4; })) Zd.push(ae.u); });
Zd.sort(function (ae, be) { return ae - be; });
for (var $d = 1; $d < Zd.length; $d++) Id = Math.max(Id, (Zd[$d] - Zd[$d - 1]) * _d);
});
xd = { perfilTerca: Lb.nome, eForro: g(vb), nTercas: wb.length, paineisX: Fd, barrasX: Cd, correntes: Dd, correntesPorVao: Bd, calcos: Ed, baias: Gd, piorVaoTerca: g(td), tercasSemApoio: sd, balancoPiorM: g(ud), balancoLimiteM: g(vd), espacamentoMaxM: g(Id), diametroBarra: yd,
apoiosVivos: yb.map(function (Yd) { var Zd = { ax: g(Yd.ax), az: g(Yd.az), bx: g(Yd.bx), bz: g(Yd.bz), y: g(Yd.y) }; if (Yd.fonte) Zd.fonte = Yd.fonte; if (Yd.id != null) Zd.id = String(Yd.id); return Zd; }) };
var Kd = a.BimTelhadoParam;
xd.pendencias = Kd && Kd.pendenciasVerificacao ? Kd.pendenciasVerificacao(ub, xd) : [];
xd.pendencias.forEach(function (Yd) { if (pb.indexOf(Yd.texto) < 0) pb.push(Yd.texto); });
if (Kd && Kd.verificacaoAtual && ub && ub.calc) { var Ld = {}; Object.keys(jb).forEach(function (Yd) { Ld[Yd] = jb[Yd]; }); Ld.pacote = { conjunto: xd }; var Md = Kd.verificacaoAtual(Ld); if (!Md.vale && pb.indexOf(Md.motivo) < 0) pb.push(Md.motivo); }
}
Yb.forEach(function (Yd) {
if (Yd.base >= sb - 1e-6 || Yd.topo < sb - 0.6) return;
var Zd = mb.dentro ? mb.dentro([Yd.cx, Yd.cz], Tb) : true;
var _d = e(jb.arestasCalc).some(function ($d) {
if ($d.define) return false;
var ae = [$d.parede.a.x, $d.parede.a.z], be = [$d.parede.b.x, $d.parede.b.z], ce = be[0] - ae[0], de = be[1] - ae[1], ee = Math.sqrt(ce * ce + de * de); if (!(ee > 0)) return false;
var fe = Math.abs((ce / ee) * Yd.uz - (de / ee) * Yd.ux) < 0.05, ge = Math.abs(((Yd.cx - ae[0]) * de - (Yd.cz - ae[1]) * ce) / ee);
return fe && ge <= Math.max(0.35, Yd.e);
});
if ((_d || (!nb.tesoura && Zd)) && Mc(Yd)) gc[String(Yd.id)] = 1;
});
if (Cb) {
var Nd = { perna: 1, linha: 1, pendural: 1, escora: 1, montante: 1, terca: 1, espigao: 1, rincao: 1, frechal: 1, pilar: 1, cumeeira: 1, contravento: 1, pontalete: 1, viga: 1, maofrancesa: 1 };
var Od = rb.length;
rb = rb.filter(function (Yd) { return !Nd[Yd.p]; });
Cb.pecas.forEach(function (Yd) { var Zd = {}; Object.keys(Yd).forEach(function (_d) { Zd[_d] = Yd[_d]; }); Zd.calcFonte = "Calculada pelo módulo Madeira (NBR 7190-1:2022, " + f(Ab.sistema || "") + "); geometria e sólidos cortados do motor de encaixes" + (Ab.preliminar ? " — PRELIMINAR" : ""); Zd.calcPrelim = !!Ab.preliminar; Zd.ctxMotor = String(Ab.chave || ""); rb.push(Zd); });
Oc = 0; Pc = []; Rc = 0; Vc = 0;
Cb.avisos.forEach(function (Yd) { pb.push(Yd); });
qb.push("Estrutura de madeira = membros do motor (" + f(Ab.sistema || "") + "): " + Cb.pecas.length + " peças com os sólidos cortados do módulo de encaixes; terça embutida no plano do banzo; o frechal assenta no topo da parede (a estrutura sobe " + j(Cb.s * 100, 1) + " cm sobre a cota de apoio); a pilha caibro/ripa/telha começa " + j(Cb.D * 100, 1) + " cm acima do plano de apoio do telhado. Peças SINAPI trocadas: " + (Od - rb.length + Cb.pecas.length) + " → " + Cb.pecas.length + ".");
}
var Pd = Ea(jb, rb, { perfAco: Kb, ags: zb, espT: Xc, espCb: Mb ? Zc : null, M: nb });
rb = Pd.pecas;
Pd.avisos.forEach(function (Yd) { pb.push(Yd); });
var Qd = -Infinity; rb.forEach(function (Yd) { Qd = Math.max(Qd, Yd.a[1] + Yd.h, Yd.b[1] + Yd.h); });
var Rd = zb.map(function (Yd) { var Zd = Cc(ta(Yd).f); return { tercas: g(Zd.tercas), caibros: g(Zd.caibros), ripas: g(Zd.ripas), telha: g(Zd.telha) }; });
var Id = Fc; Rd.forEach(function (Yd, Zd) { Id = Math.max(Id, Yd.telha + Ec / Sb * ta(zb[Zd]).f + 0.04); });
var Sd = c(jb.cotaCumeeira, sb) + Id; Qd = Math.max(Qd, Sd);
var Td = ua(jb, lb.ctxCob, Fc);
if (Td != null && Qd > Td + 1e-6) pb.push("A cobertura (estrutura + telha) chega a " + j(Qd) + " m e passa do topo da platibanda (" + j(Td) + " m): suba a platibanda ou diminua a inclinação — o telhado embutido não pode aparecer.");
var Ud = cb(jb, nb, ob, rb, { sR: Nb, sC: Mb, sPerna: uc, nMeias: Rc, nDiag: Vc, espT: Xc, espCb: Zc, galga: _c, nCruzRC: ad, nCruzCT: bd, nCruzTA: cd, nTes: Oc, tesVaos: Pc, aguasInfo: ed, sT: Lb, removidas: Pd.removidas, motor: Cb ? { pecas: Cb.pecas.length, sistema: f(Ab.sistema || ""), preliminar: !!Ab.preliminar, motivoPrelim: e(Ab.motivos)[0] ? f(e(Ab.motivos)[0]) : "", ligOrc: e(Ab.ligOrc).filter(function (Yd) { return !(Cb.pecas.some(function (Zd) { return Zd.p === "cubo"; }) && /cubo|chapas? radia|02\.05/i.test(String(Yd.d || ""))); }) } : null });
e(Ud.avisos).forEach(function (Yd) { pb.push(Yd); });
var Vd = {}; rb.forEach(function (Yd) { Vd[Yd.p] = (Vd[Yd.p] || 0) + 1; delete Yd.supObra; });
var Wd = { ripas: 0, caibros: 0, tercas: 0, madeiraM3: 0, acoKg: 0, telhasUn: 0, telhasPecas: 0, pregosKg: 0, fixacoesUn: 0, tesourasUn: Oc - c(Ud.tesApagadas, 0), pontaletes: 0 };
rb.forEach(function (Yd) {
if (Yd.p === "ripa") Wd.ripas += Yd.L; else if (Yd.p === "caibro") Wd.caibros += Yd.L; else if (Yd.p === "terca") Wd.tercas += Yd.L; else if (Yd.p === "pontalete") Wd.pontaletes += Yd.L;
if (Yd.mat === "madeira" && !(Yd.tesoura && Ud.tesComp && Ud.tesComp[Yd.tesoura])) Wd.madeiraM3 += Yd.vol != null ? Yd.vol : Yd.L * Yd.w * Yd.h;
});
Wd.madeiraM3 += c(Ud.excessoM3, 0);
Ud.itens.forEach(function (Yd) {
if (Yd.grupo === "Telhas" && Yd.un === "un") Wd.telhasPecas += Yd.qtd;
if (Yd.informativo) return;
if (Yd.grupo === "Estrutura do telhado (aço)" && Yd.un === "kg") Wd.acoKg += Yd.qtd;
else if (Yd.grupo === "Telhas" && Yd.un === "un") Wd.telhasUn += Yd.qtd;
else if (Yd.grupo === "Fixação" && Yd.un === "kg") Wd.pregosKg += Yd.qtd;
else if (Yd.grupo === "Fixação" && Yd.un === "un") Wd.fixacoesUn += Yd.qtd;
});
if (nb.obra) {
Wd.contraventoKg = 0; Wd.calcoKg = 0;
Ud.itens.forEach(function (Yd) { if (Yd.grupo === "Contraventamento (aço)" && Yd.un === "kg" && !Yd.informativo) { if (Yd.pecaTipo === "calco") Wd.calcoKg += Yd.qtd; else Wd.contraventoKg += Yd.qtd; } });
}
Object.keys(Wd).forEach(function (Yd) { Wd[Yd] = g(Wd[Yd]); });
var Xd = { ok: true, modelo: jb.modelo, medidas: Wd, placas: Ac, rotulo: nb.rotulo, material: tb, pecas: rb, contagem: Vd, nTesouras: Oc, apoios: Nc.map(function (Yd) { return { t: g(Yd.t), tipo: Yd.tipo, parede: Yd.parede }; }),
paredes: Object.keys(gc), camadas: { tercas: g(vc), caibros: g(wc), ripas: g(xc), telha: g(yc) }, camadasAgua: Rd, telhaEsp: g(Ec / Sb), espessura: Fc, cotaTopo: g(Qd), topoPlatibanda: Td,
espacamentos: { tercas: Xc, caibros: Mb ? Zc : null, galga: Nb ? _c : null, apoios: _b.m }, aguas: ed, fiadas: fd,
quantitativo: Ud.itens, premissas: qb, avisos: pb,
removidas: Pd.removidas, editadas: Pd.editadas, problemas: Pd.problemas, sobreporOrfas: Pd.orfas };
if (typeof Db !== "undefined" && Db) Xd.calculando = true;
if (nb.obra) Xd.conjunto = xd;
return Xd;
}
var Ya = function (jb, kb, lb) { return "TELHAMENTO COM TELHA " + jb + ", COM " + kb + " ÁGUAS, INCLUSO " + (lb || "TRANSPORTE VERTICAL") + ". AF_06/2026"; };
var Za = {
"cer-romana-eurotop-toptelha": { ate2: ["94442", Ya("CERÂMICA DE ENCAIXE, TIPO ROMANA", "ATÉ 2")], mais2: ["94443", Ya("CERÂMICA DE ENCAIXE, TIPO ROMANA", "MAIS DE 2")], inclui: ["telha"], insumo: "7175 telha cerâmica tipo romana/americana/portuguesa/francesa, 41 cm" },
"cer-portuguesa-faulim": { ate2: ["94195", Ya("CERÂMICA DE ENCAIXE, TIPO PORTUGUESA", "ATÉ 2")], mais2: ["94198", Ya("CERÂMICA DE ENCAIXE, TIPO PORTUGUESA", "MAIS DE 2")], inclui: ["telha"], insumo: "7175 telha cerâmica tipo romana/americana/portuguesa/francesa, 41 cm" },
"cer-capa-canal-vogel": { ate2: ["94201", Ya("CERÂMICA CAPA-CANAL, TIPO COLONIAL", "ATÉ 2")], mais2: ["94204", Ya("CERÂMICA CAPA-CANAL, TIPO COLONIAL", "MAIS DE 2")], inclui: ["telha"], insumo: "7173 telha cerâmica colonial/canal/plan/paulista, 44 a 50 cm" },
"con-tradicao-tegula": { ate2: ["94189", Ya("DE CONCRETO DE ENCAIXE", "ATÉ 2")], mais2: ["94192", Ya("DE CONCRETO DE ENCAIXE", "MAIS DE 2")], inclui: ["telha"], aproximado: true, insumo: "40741 telha de concreto tipo clássica, 42 cm, 10 telhas/m² (a Tegula Tradição é aproximada por ela)" },
"kingspan-isoeste-tp40": { ate2: ["94213", Ya("DE AÇO/ALUMÍNIO E = 0,5 MM", "ATÉ 2", "IÇAMENTO")], mais2: null, inclui: ["telha", "fixacao"], aproximado: true, insumo: "7243 telha trapezoidal de aço zincado 0,50 mm, altura ≈ 40 mm + 11029 haste com gancho (a TP-40 0,43 mm pré-pintada é aproximada por ela)" }
};
function _a(jb, kb) {
var lb = o(), mb = lb && lb.SINAPI; if (!jb) return null;
if (mb && jb.familia === "fibrocimento" && mb.telhaFibroAte10 && mb.telhaFibroAcima10) return { codigo: mb.telhaFibroAte10.cod + "/" + mb.telhaFibroAcima10.cod, origem: "cobertura", inclui: ["telha", "fixacao"], insumo: "7194 telha ondulada de fibrocimento 6 mm + 4302 parafuso + 1607 arruelas" };
if (mb && jb.familia === "sanduiche" && mb.telhaSanduiche) return { codigo: mb.telhaSanduiche.cod + (mb.telhaSanduiche.aprox ? " (aproximada)" : ""), origem: "cobertura", inclui: ["telha", "fixacao"], insumo: "40740 telha termoacústica galvalume com PU 30 mm + 11029 haste com gancho" };
var nb = null; Object.keys(Za).forEach(function (rb) { if ($a(rb) === jb) nb = rb; });
var ob = nb ? Za[nb] : null; if (!ob) return null;
var pb = kb && c(kb.nAguas, 2) > 2, qb = pb && ob.mais2 ? ob.mais2 : ob.ate2;
return { codigo: qb[0], descricao: qb[1], aproximado: !!ob.aproximado || (pb && !ob.mais2), origem: "t1", inclui: ob.inclui, insumo: ob.insumo,
obs: (pb && !ob.mais2 ? "a base só tem a composição até 2 águas: aproximada. " : "") + "insumos conferidos na base SINAPI 06/2026 MG: " + ob.insumo };
}
function $a(jb) { var kb = k(); return kb ? kb.telha(jb) : null; }
function ab(jb, kb) {
if (!jb || !e(jb.itens).length) return jb;
e(kb && kb.telhados).forEach(function (lb) {
if (!lb || !lb.pacote || !lb.pacote.ok) return;
var mb = $a(lb.tipoId), nb = _a(mb, lb);
jb.itens.forEach(function (ob) {
if (String(ob.telhado) !== String(lb.id) || ob.modelo || ob.grupo !== "Cobertura" || !/^Telhamento/.test(f(ob.item))) return;
if (nb && nb.origem === "t1" && !ob.sinapi) {
ob.sinapi = { codigo: nb.codigo, un: "M2", descricao: nb.descricao, base: "SINAPI 06/2026 (MG)", aproximado: !!nb.aproximado, obs: nb.obs };
ob.orcarAParte = false; ob.obs = "composição SINAPI " + nb.codigo + " (inclui a telha: " + nb.insumo + ")" + (nb.aproximado ? " — APROXIMADA" : "");
} else if (!nb) {
ob.item = "Assentamento da telha (mão de obra) — " + f(lb.tipoTelhado && lb.tipoTelhado.rotulo);
ob.servicoMO = true; ob.obs = "SERVIÇO (mão de obra): sem composição SINAPI que inclua esta telha — a telha (material) vai em \"Telhas — peças\"; nunca os dois como material";
}
});
});
if (jb.itens) { jb.comCodigo = jb.itens.filter(function (lb) { return !!lb.sinapi; }).length; jb.aParte = jb.itens.filter(function (lb) { return lb.orcarAParte; }).length; }
return jb;
}
function bb() {
var jb = o(); if (!jb || !jb.quantitativo || jb.quantitativo._t1) return;
var kb = jb.quantitativo, lb = function (mb, nb) { return ab(kb.call(this, mb, nb), mb); };
lb._t1 = true; jb.quantitativo = lb;
}
function cb(jb, kb, lb, mb, nb) {
var ob = [], pb = [], qb = c(jb.areaProjecao, 0), rb = c(jb.area, 0), sb = kb.mat;
function tb(sc, tc, uc, vc, wc, xc, yc) {
var zc = { grupo: sc, item: tc, un: uc, qtd: g(vc), obs: wc || null, partida: !!xc };
if (yc && yc.informativo) { zc.informativo = true; zc.inclusoEm = yc.inclusoEm || null; }
if (yc && yc.sinapi) zc.sinapi = yc.sinapi;
if (yc && yc.pecaTipo) zc.pecaTipo = yc.pecaTipo;
ob.push(zc);
}
var ub = !lb || lb.familia === "ceramica" || lb.familia === "concreto" || lb.familia === "shingle", vb = ub ? N.cer : N.ond, wb = {};
var xb = {}; mb.forEach(function (sc) { if (sc.tesoura) xb[sc.tesoura] = 1; });
var yb = {}; e(nb.removidas).forEach(function (sc) { if (sc && sc.tesoura && !xb[sc.tesoura]) yb[sc.tesoura] = 1; });
if (kb.tesoura && sb !== "aco") nb.tesVaos.forEach(function (sc, tc) {
if (yb["tes" + (tc + 1)]) return;
for (var uc = 0; uc < vb.length; uc++) if (vb[uc][0] >= sc - 1e-6) { wb["tes" + (tc + 1)] = vb[uc]; break; }
});
function zb(sc, tc, uc, vc, wc, xc) {
var yc = V(tc, uc, { naoEstrutural: xc }), zc = !!yc, Ac;
if (!yc) yc = T(wc);
var Bc = U(yc, tc, uc, S.minPinos, { naoEstrutural: xc }), Cc = vc * S.minPinos;
Ac = zc ? yc.des + " cumpre a NBR 7190-1 (d ≤ t/5, penetração " + j(Bc.penetracao, 0) + " mm ≥ 12 d)" :
"nenhuma bitola do catálogo cumpre a 7.2 nesta ligação (" + j(tc, 0) + " mm na peça de " + j(uc, 0) + " mm) — vale o " + yc.des + " do SINAPI como FIXAÇÃO, não como ligação dimensionada: " + Bc.falhas.join("; ");
if (!zc) pb.push("Pregos " + sc + ": nenhuma bitola do catálogo cumpre a NBR 7190-1 (7.2) — o " + yc.des + " do SINAPI vale como fixação, não como ligação dimensionada; dimensionar no módulo Madeira.");
return { item: "Pregos pela NBR 7190 — " + sc + ": " + vc + " ligações × " + S.minPinos + " = " + Cc + " pregos " + yc.des, kg: Cc / yc.porKg, pr: yc, cumpre: zc,
obs: "mínimo da norma (" + S.minFonte + ") — dimensionar no módulo Madeira; " + Ac + "; " + yc.porKg + " pregos/kg (" + P + ")" };
}
function Ab(sc) {
var tc = W(mb, sc), uc = 25, vc = L.perna.b * 1000, wc = V(uc, vc) || T("18×30"), xc = U(wc, uc, vc, S.minPinos);
return { nos: tc.nos, lig: tc.ligacoes, n: tc.ligacoes * S.minPinos, pr: wc, texto: wc.des + (xc.ok ? " (cobre-junta 25 mm na peça de " + j(vc, 0) + " mm: d ≤ t/5 e penetração " + j(xc.penetracao, 0) + " mm ≥ 12 d — 7.2)" : " — " + xc.falhas.join("; ")) };
}
var Bb = {};
mb.forEach(function (sc) {
var tc = !!(sc.tesoura && wb[sc.tesoura]);
var uc = sc.p + "|" + (sc.perfil || (sc.w + "x" + sc.h)) + (tc ? "|det" : "") + (sc.calc ? "|calc" : "") + (sc.calcNao ? "|nao" : ""), vc = Bb[uc] || (Bb[uc] = { p: sc.p, n: 0, m: 0, m3: 0, kg: 0, perfil: sc.perfil, w: sc.w, h: sc.h, mat: sc.mat, inf: tc, calc: !!sc.calc, calcFonte: sc.calcFonte, calcPrelim: !!sc.calcPrelim, calcNao: !!sc.calcNao });
vc.n++; vc.m += sc.L; vc.m3 += sc.vol != null ? sc.vol : sc.L * sc.w * sc.h; vc.kg += sc.kg || 0;
});
var Cb = {}; Object.keys(wb).forEach(function (sc) { Cb[wb[sc][1]] = 1; });
var Db = "composição SINAPI de tesoura " + Object.keys(Cb).join(", ");
var Eb = { linha: "Linha (tirante)", perna: "Perna", pendural: "Pendural", escora: "Escora", montante: "Montante (sarrafo, 2 por montante)", terca: "Terça", caibro: "Caibro", ripa: "Ripa", pontalete: "Pontalete", espigao: "Espigão", rincao: "Rincão", testeira: "Testeira",
"banzo-inferior": "Banzo inferior da tesoura", "viga-aco": "Viga principal (alma cheia)", viga: "Viga principal (madeira)", vigadist: "Viga de distribuição (sobre coxins)", coxim: "Coxim da viga de distribuição (sobre a parede)", frechal: "Frechal", pilar: "Pilar (madeira)", cumeeira: "Cumeeira", "pilar-aco": "Pilar da cumeeira", banzo: "Banzo superior da tesoura", "pendural-aco": "Montante central da tesoura", diag: "Diagonal da tesoura", "montante-aco": "Montante da tesoura",
contravento: "Contraventamento em X", corrente: "Corrente", calco: "Calço metálico" };
var Fb = { linha: L.linha, perna: null, pendural: L.pendural, escora: L.escora, montante: L.montante, terca: L.terca, caibro: L.caibro, ripa: L.ripa, pontalete: L.pontalete, viga: L.viga, vigadist: L.vigadist, coxim: L.coxim, espigao: L.espigao, rincao: L.espigao, testeira: L.testeira };
Object.keys(Bb).forEach(function (sc) {
var tc = Bb[sc], uc = Eb[tc.p] || tc.p;
if ((tc.p === "contravento" && tc.mat !== "madeira") || tc.p === "corrente" || tc.p === "calco") return;
if (tc.mat === "aco" || tc.perfil) {
var vc = m(), wc = vc && vc.obter ? vc.obter(tc.perfil) : null, xc = wc && d(wc.massa) ? wc.massa * tc.m : (tc.kg > 0 ? tc.kg : null);
tb("Estrutura do telhado (aço)", uc + " " + (tc.perfil || "") + " — " + tc.n + " peça(s), " + j(tc.m) + " m", "kg", xc == null ? 0 : xc, tc.calc && tc.kg > 0 && !tc.perfil ? "massa do sólido do motor T4 (tubo oco 16,8 kg/m; chapa = volume × 7.850 kg/m³) — peça de aço do ápice calculada pelo módulo Madeira" + (tc.calcPrelim ? " — PRELIMINAR (cálculo do módulo não fechado): conferir" : "") : "perfil ADOTADO (valor de partida) — confirmar no cálculo da Metálica", !!tc.calcPrelim || !(tc.calc && tc.kg > 0 && !tc.perfil));
} else {
var yc = tc.p === "perna" ? (tc.h >= 0.16 ? L.perna16 : L.perna) : Fb[tc.p], zc = !yc || !!yc.partida;
if (tc.calc) { yc = { fonte: tc.calcFonte, partida: tc.calcPrelim }; zc = tc.calcPrelim; }
if (tc.p === "maofrancesa") {
tb("Madeiramento — mão-francesa", "Mão-francesa " + j(tc.w * 100, 1).replace(",0", "") + "×" + j(tc.h * 100, 1).replace(",0", "") + " cm — " + tc.n + " peça(s)", "m", tc.m, "VALOR DE PARTIDA: seção 8×8 adotada, uma mão-francesa em cada direção de todo pontalete com mais de 0,6 m — " + j(tc.m3, 3) + " m³; conferir no projeto de contraventamento", true);
tb("Madeiramento — mão-francesa", "Mão-francesa — volume de madeira (5,0 kN/m³ ≈ 510 kg/m³, madeira, não aço)", "m3", tc.m3, "VALOR DE PARTIDA (mesma peça, em m³)", true, { informativo: true, inclusoEm: "mão-francesa (m)" });
return;
}
if (tc.calcNao) { zc = true; yc = { fonte: "NÃO CALCULADA pelo módulo Madeira — seção de partida do SINAPI/catálogo (o resultado do cálculo é PRELIMINAR)", partida: true }; }
if (tc.p === "contravento") uc = "Contraventamento (madeira)";
if (tc.inf) tb("Madeiramento", uc + " da tesoura " + j(tc.w * 100, 1).replace(",0", "") + "×" + j(tc.h * 100, 1).replace(",0", "") + " cm — " + tc.n + " peça(s)", "m", tc.m, "lista de corte; " + j(tc.m3, 3) + " m³ (" + (yc && yc.fonte ? yc.fonte : "seção VALOR DE PARTIDA") + ")", false, { informativo: true, inclusoEm: Db });
else tb("Madeiramento", uc + " " + j(tc.w * 100, 1).replace(",0", "") + "×" + j(tc.h * 100, 1).replace(",0", "") + " cm — " + tc.n + " peça(s)", "m", tc.m, (yc && yc.fonte ? yc.fonte : "seção VALOR DE PARTIDA — conferir") + "; " + j(tc.m3, 3) + " m³", zc);
}
});
if (kb.obra) {
var Gb = { contravento: { n: 0, m: 0, kg: 0, nome: "Contraventamento em X — barra redonda só de tração" }, corrente: { n: 0, m: 0, kg: 0, nome: "Correntes das terças — barra redonda" }, calco: { n: 0, m: 0, kg: 0, nome: "Calços metálicos (atravessam o forro)" } };
mb.forEach(function (sc) {
var tc = Gb[sc.p]; if (!tc) return;
tc.n++; tc.m += sc.L; tc.kg += (sc.forma === "barra" ? Math.PI * sc.w * sc.w / 4 : sc.w * sc.h) * sc.L * 7850;
});
Object.keys(Gb).forEach(function (sc) {
var tc = Gb[sc]; if (!tc.n) return;
tb("Contraventamento (aço)", tc.nome + " — " + tc.n + " peça(s), " + j(tc.m) + " m", "kg", tc.kg,
(sc === "calco" ? "Calço de 60 × 60 mm: VALOR DE PARTIDA, a conferir pelo cálculo. " : "BR 1/2\" (D 12,70 mm) Gerdau: VALOR DE PARTIDA, a conferir pelo cálculo. ") + "massa = seção × comprimento × 7.850 kg/m³; " + (sc === "calco" ? "chapa: composição própria PROP-MET-9003 (chapas de ligação) da base do app" : "barra: composição própria PROP-MET-9001 (perfil laminado, tubo ou barra) da base do app"), true, { pecaTipo: sc });
});
}
if (kb.tesoura && sb !== "aco" && nb.nTes) {
var Hb = 0, Ib = 0, Jb = {}, Kb = 0;
nb.tesVaos.forEach(function (sc, tc) {
if (yb["tes" + (tc + 1)]) return;
var uc = wb["tes" + (tc + 1)];
if (!uc) { pb.push("Tesoura de " + j(sc) + " m passa dos 12 m do SINAPI: sem composição — as peças dela entram avulsas e as ligações a dimensionar."); return; }
Hb += uc[2]; Ib += uc[3]; Kb++; (Jb[uc[1]] = Jb[uc[1]] || { n: 0, vao: uc[0] }).n++;
});
Object.keys(Jb).forEach(function (sc) {
var tc = Jb[sc].vao, uc = "FABRICAÇÃO E INSTALAÇÃO DE TESOURA INTEIRA EM MADEIRA NÃO APARELHADA, VÃO DE " + tc + " M, PARA " + (ub ? "TELHA CERÂMICA OU DE CONCRETO" : "TELHA ONDULADA DE FIBROCIMENTO, METÁLICA, PLÁSTICA OU TERMOACÚSTICA") + ", INCLUSO IÇAMENTO. AF_10/2025";
tb("Estrutura do telhado", "Tesoura inteira de madeira não aparelhada, vão de " + tc + " m (Howe) — " + Jb[sc].n + " un", "un", Jb[sc].n, "composição SINAPI " + sc + " (vão de referência imediatamente maior — " + N.fonte + "); PRÉ-DIMENSIONADO",
false, { sinapi: { codigo: sc, un: "UN", descricao: uc, base: "SINAPI 06/2026 (MG)", aproximado: false, obs: null } });
});
if (Kb) {
var Lb = { informativo: true, inclusoEm: Db };
tb("Fixação", "Prego 18×30 (2 3/4 × 10) com cabeça — nós das tesouras", "kg", Hb, N.fonte, false, Lb);
if (Ib) tb("Fixação", "Parafuso francês M12×150 com porca e arruela — tesouras de 8 a 12 m", "un", Ib, N.fonte, false, Lb);
tb("Fixação", "Estribo em chapa de ferro fundido 2\"×3/16\"×35 cm com parafuso — nó central da tesoura", "un", Kb, N.fonte, false, Lb);
tb("Madeiramento", "Tábua 2,5×20 cm (cobre-juntas dos nós de apoio e cumeeira)", "m", 3 * Kb, N.fonte + " (3,0 m por tesoura)", false, Lb);
}
}
if (kb.tesoura && (nb.nMeias || nb.nDiag)) {
var Mb = 0; mb.forEach(function (sc) { if (sc.tesoura && /^(mt|esp|rin)/.test(sc.tesoura)) Mb += sc.L; });
tb("Estrutura do telhado", "Meias-tesouras " + nb.nMeias + " un e tesouras de canto (espigão/rincão) " + nb.nDiag + " un — peça a peça", "un", nb.nMeias + nb.nDiag, "sem composição SINAPI própria (o SINAPI só traz a tesoura inteira): a madeira delas está no Madeiramento", false, { informativo: true, inclusoEm: "peças do Madeiramento (peça a peça)" });
if (sb !== "aco") {
var Nb = vb[5] || vb[vb.length - 1], Ob = Nb[2] / (Nb[4] + Nb[5] + Nb[6] + Nb[7]);
tb("Fixação", "Prego 18×30 (2 3/4 × 10) com cabeça — nós das meias-tesouras e tesouras de canto (" + j(Mb) + " m de peça)", "kg", Ob * Mb,
"taxa da tesoura SINAPI " + Nb[1] + " (" + j(Nb[2], 3) + " kg ÷ " + j(Nb[4] + Nb[5] + Nb[6] + Nb[7], 1) + " m de madeira, " + N.fonte + ") aplicada aos metros das meias-tesouras — proporção calculada pela RA, conferir", true);
var Pb = Ab(function (sc) { return /^(mt|esp|rin)/.test(sc); });
if (Pb.n) tb("Fixação", "Pregos pela NBR 7190 — nós das meias-tesouras e tesouras de canto: " + Pb.nos + " nós, " + Pb.lig + " ligações × " + S.minPinos + " = " + Pb.n + " pregos " + Pb.pr.des, "kg", Pb.n / Pb.pr.porKg,
"mínimo da norma (" + S.minFonte + ") — dimensionar no módulo Madeira; bitola " + Pb.texto + "; " + Pb.pr.porKg + " pregos/kg (" + P + ")", false, { informativo: true, inclusoEm: "a taxa de pregos do SINAPI (base do orçamento das meias-tesouras)" });
} else tb("Fixação", "Ligações parafusadas dos nós das meias-tesouras e de canto", "un", nb.nMeias + nb.nDiag, "chapas e parafusos por nó: SEM FONTE — VALOR DE PARTIDA, dimensionar no cálculo da Metálica", true);
}
if (nb.motor && nb.motor.ligOrc && nb.motor.ligOrc.length) nb.motor.ligOrc.forEach(function (sc) { tb("Fixação", "Ligações do motor — " + sc.d, sc.un, sc.q, "quantidade do ORÇAMENTO do módulo Madeira (motor " + nb.motor.sistema + "): chapas, pinos e peças de aço orçados pelo cálculo de ligações" + (nb.motor.preliminar ? " — PRELIMINAR (cálculo do módulo não fechado" + (nb.motor.motivoPrelim ? ": " + nb.motor.motivoPrelim : "") + "): conferir" : ""), !!nb.motor.preliminar); });
else if (nb.motor) tb("Fixação", "Ligações da estrutura do motor (chapas internas de aço, pinos, selas e cintas) — " + nb.motor.pecas + " peças de madeira", "vb", 1, "NÃO ORÇADAS NESTA LISTA: chapas e pinos saem do orçamento do módulo Madeira (" + nb.motor.sistema + "); a madeira (m e m³ dos sólidos cortados) está no Madeiramento acima", true);
if (kb.tesoura && sb === "aco" && nb.nTes) tb("Fixação", "Ligações parafusadas dos nós da tesoura metálica", "un", nb.nTes, "chapas e parafusos por nó: SEM FONTE — VALOR DE PARTIDA, dimensionar no cálculo da Metálica", true);
if (sb !== "aco") {
var Qb = { informativo: true, inclusoEm: "o kg/m² do SINAPI (base do orçamento da trama)" };
pb.push("Pregos: a quantidade por ligação é o MÍNIMO da NBR 7190-1:2022 (2 pregos, 7.1.1) — dimensionar no módulo Madeira com os esforços.");
var Rb = nb.sR ? nb.sR.h * 1000 : 0, Sb = nb.sC ? nb.sC.h * 1000 : 0, Tb = nb.sT.h * 1000, Ub = kb.tesoura ? nb.sPerna.h * 1000 : L.pontalete.b * 1000;
if (kb.ripa) { var Vb = zb("ripa × caibro", Rb, Sb, nb.nCruzRC, "15×15", true); tb("Fixação", Vb.item, "kg", Vb.kg, Vb.obs, false, Qb); }
if (kb.caibro) { var Wb = zb("caibro × terça", Sb, Tb, nb.nCruzCT, "19×36"); tb("Fixação", Wb.item, "kg", Wb.kg, Wb.obs, false, Qb); }
if (!nb.motor) { var Xb = zb("terça × apoio", Tb, Ub, nb.nCruzTA, "22×48"); tb("Fixação", Xb.item, "kg", Xb.kg, Xb.obs, false, Qb); }
if (kb.tesoura && nb.nTes) { var Yb = Ab(function (sc) { return /^tes/.test(sc); }); if (Yb.n) tb("Fixação", "Pregos pela NBR 7190 — nós das tesouras inteiras: " + Yb.nos + " nós, " + Yb.lig + " ligações × " + S.minPinos + " = " + Yb.n + " pregos " + Yb.pr.des, "kg", Yb.n / Yb.pr.porKg, "mínimo da norma (" + S.minFonte + ") — dimensionar no módulo Madeira; bitola " + Yb.texto, false, { informativo: true, inclusoEm: "a composição SINAPI da tesoura" }); }
if (kb.ripa) tb("Fixação", O.ripaCaibro.prego + " — ripa × caibro (" + nb.nCruzRC + " cruzamentos)", "kg", O.ripaCaibro.kgM2 * qb, O.fonte + "; quantidade de pregos por cruzamento: SEM FONTE (o kg do SINAPI manda)");
if (kb.caibro) tb("Fixação", O.caibroTerca.prego + " — caibro × terça (" + nb.nCruzCT + " cruzamentos)", "kg", O.caibroTerca.kgM2 * qb, O.fonte);
if (!nb.motor) tb("Fixação", O.tercaApoio.prego + " — terça × apoio (" + nb.nCruzTA + " apoios)", "kg", O.tercaApoio.kgM2 * qb, O.fonte);
} else tb("Fixação", "Ligação terça Ue × apoio (cantoneira/clipe parafusado) — " + nb.nCruzTA + " apoios", "un", nb.nCruzTA, "peça e parafusos por ligação: SEM FONTE — VALOR DE PARTIDA, dimensionar no cálculo", true);
var Zb = _a(lb, jb), _b = Zb ? { informativo: true, inclusoEm: "telhamento — composição SINAPI " + Zb.codigo } : null;
var $b = Zb && Zb.inclui.indexOf("fixacao") >= 0 ? _b : null;
var ac = null, bc = null, cc = false, dc = la(lb);
var ec = nb.aguasInfo.filter(function (sc) { return sc.fiadas; });
if (lb && d(lb.pecasM2) && ec.length === nb.aguasInfo.length && ec.length && d(lb.galga && lb.galga.m)) {
var fc = 1 / (lb.pecasM2 * lb.galga.m); ac = 0;
nb.aguasInfo.forEach(function (sc) { ac += sc.fiadas.n * ((sc.areaInc || 0) / Math.max(sc.rampa, 1e-6)) / fc; });
bc = "pela galga REAL do modelo: " + ec.map(function (sc) { return sc.fiadas.n + " fiadas (galga " + j(sc.fiadas.galgaMedia * 100, 1) + " cm)"; }).join(" + ") + " × largura útil derivada " + j(fc * 100, 1) + " cm (1 ÷ (" + j(lb.pecasM2, 1) + " peças/m² × galga do catálogo " + j(lb.galga.m * 100, 1) + " cm)) (" + (lb.fonteCatalogo || "") + "; sem perdas)";
}
else if (lb && d(lb.pecasM2)) { ac = lb.pecasM2 * rb; bc = j(lb.pecasM2, 1) + " peças/m² × " + j(rb) + " m² inclinados (" + (lb.galga && lb.galga.fonte ? "" : "") + (lb.fonteCatalogo || "") + "; sem perdas)"; }
else if (dc) {
ac = 0;
nb.aguasInfo.forEach(function (sc) {
var tc = Math.ceil((sc.tmax - sc.tmin) / dc - 1e-9), uc = ma(lb, Math.atan(c(jb.aguasCalc[sc.agua] && jb.aguasCalc[sc.agua].inclinacao, 0) / 100) * 180 / Math.PI);
var vc = e(lb.comprimentos).length ? Math.max.apply(null, lb.comprimentos) : c(lb.comprimentoMaxM, 12), wc = sc.rampa <= vc ? 1 : Math.ceil((sc.rampa - uc) / (vc - uc) - 1e-9);
ac += tc * wc;
});
bc = "colunas pela largura útil " + j(dc) + " m × fileiras pelo comprimento da peça (" + (lb.larguraFonte || lb.fonteCatalogo || "catálogo") + ")";
} else { cc = true; bc = "telha sem rendimento/largura útil no catálogo — VALOR DE PARTIDA, conferir"; }
if (ac != null) tb("Telhas", (lb ? lb.produto : "Telha") + " — peças", "un", Math.ceil(ac - 1e-9), bc, cc, _b);
if (kb.osb) {
var gc = lb && lb.base ? lb.base : {}, hc = lb && lb.subcobertura ? lb.subcobertura : null;
tb("Madeiramento", "Base contínua de OSB e = " + j(c(gc.espessuraM, 0.0111) * 1000, 1) + " mm (sobre os caibros)", "m²", rb, (gc.texto || "base de OSB") + " (" + (gc.fonte || "catálogo") + "); espessura: VALOR DE PARTIDA — conferir", true);
tb("Madeiramento", "Chapas de OSB 1,22 × 2,44 m", "un", Math.ceil(rb / (1.22 * 2.44) - 1e-9), "formato da chapa: VALOR DE PARTIDA — conferir com o fornecedor (sem perdas)", true, { informativo: true, inclusoEm: "Base contínua de OSB (m²), na linha acima" });
tb("Fixação", "Fixação da OSB nos caibros (prego anelado/parafuso)", "m²", rb, "quantidade por chapa: SEM FONTE no catálogo da telha — VALOR DE PARTIDA, conferir com o fabricante da OSB", true);
if (hc) tb("Telhas", "Subcobertura: " + hc.texto, "m²", rb, hc.fonte + "; sobreposições sem perdas calculadas — conferir", true);
}
var ic = false;
if (lb && d(lb.baixaInclinacaoPct)) e(jb.aguasCalc).forEach(function (sc) { var tc = c(sc.inclinacao, 0); if (!ic && tc > 0 && tc < lb.baixaInclinacaoPct - 1e-6 && tc >= c(lb.inclinacaoMinPct, 0) - 1e-6 && (ic = true)) pb.push("Inclinação " + j(tc, 1) + "% abaixo de " + lb.baixaInclinacaoPct + "%: a " + lb.produto + " vai pelo MÉTODO PARA BAIXA INCLINAÇÃO (subcobertura sobreposta) — " + lb.inclinacaoFonte + "."); });
if (lb && lb.fixacao) {
var jc = lb.fixacao, kc = 0;
if (d(jc.porTelha) && ac != null) {
tb("Fixação", "Fixação da telha: " + jc.texto, "un", Math.ceil(ac - 1e-9) * jc.porTelha, jc.porTelha + " por telha × " + Math.ceil(ac - 1e-9) + " telhas (" + jc.fonte + ")", !!jc.partida || cc, $b);
} else if (d(jc.porTelhaPorApoio) && !kb.ripa) {
nb.aguasInfo.forEach(function (sc) { var tc = dc ? Math.ceil((sc.tmax - sc.tmin) / dc - 1e-9) : 0, uc = sc.nTercas > 0 ? sc.nTercas : Math.max(2, Math.ceil(sc.rampa / nb.espT - 1e-9) + 1); kc += tc * uc; });
tb("Fixação", "Fixação da telha: " + jc.texto, "un", kc * jc.porTelhaPorApoio, jc.porTelhaPorApoio + " por telha por apoio (" + jc.fonte + ")", !!jc.partida, $b);
if (d(jc.costuraM)) { var lc = 0; nb.aguasInfo.forEach(function (sc) { var tc = dc ? Math.ceil((sc.tmax - sc.tmin) / dc - 1e-9) : 0; lc += Math.max(0, tc - 1) * Math.ceil(sc.rampa / jc.costuraM); }); tb("Fixação", "Parafuso de costura nas emendas laterais (a cada " + j(jc.costuraM) + " m)", "un", lc, jc.fonte, false, $b); }
} else if (!d(jc.porTelhaPorApoio) && !kb.ripa) {
nb.aguasInfo.forEach(function (sc) { var tc = dc ? Math.ceil((sc.tmax - sc.tmin) / dc - 1e-9) : 0, uc = sc.nTercas > 0 ? sc.nTercas : Math.max(2, Math.ceil(sc.rampa / nb.espT - 1e-9) + 1); kc += tc * uc; });
tb("Fixação", "Fixação da telha: " + jc.texto, "un", kc * 2, "2 por telha por apoio — VALOR DE PARTIDA, conferir (" + jc.fonte + ")", true, $b);
} else {
var mc = 0; e(jb.arestasCalc).forEach(function (sc) { if (sc.define) mc += c(sc.comprimento, 0); });
tb("Fixação", "Fixação/amarração das telhas: " + jc.texto, "m", mc, "metros de beiral (1ª fiada); quantidade por telha: " + (jc.partida ? "SEM FONTE — VALOR DE PARTIDA, conferir" : "ver catálogo") + " (" + jc.fonte + ")", true, $b);
}
}
if (lb && d(lb.inclinacaoMinPct)) {
e(jb.aguasCalc).forEach(function (sc) { if (c(sc.inclinacao, 0) > 0 && c(sc.inclinacao, 0) < lb.inclinacaoMinPct - 1e-6) pb.push("Inclinação " + j(sc.inclinacao, 1) + "% abaixo da mínima de " + j(lb.inclinacaoMinPct, 1) + "% do fabricante (" + lb.inclinacaoFonte + ")."); });
}
if (lb && lb.balanco && !kb.caibro) {
var nc = e(jb.arestasCalc).reduce(function (sc, tc) { return Math.max(sc, c(tc.beiralM, 0)); }, 0), oc = lb.balanco.semCalha ? lb.balanco.semCalha.max : null;
if (oc != null && nc > oc + 1e-6) pb.push("Beiral de " + j(nc) + " m passa do balanço máximo da telha (" + j(oc) + " m, " + lb.balancoFonte + "): diminua o beiral.");
}
var pc = 0, qc = 0, rc = 0;
mb.forEach(function (sc) {
if (!(sc.tesoura && wb[sc.tesoura] && sc.auto && sc.mat === "madeira" && sc.editada && sc.editada.indexOf("secao") >= 0)) return;
var tc = sc.L * (sc.w * sc.h - c(sc.auto.w, 0) * c(sc.auto.h, 0)); if (tc > 1e-9) { pc += tc; qc += sc.L; rc++; }
});
if (rc) tb("Madeiramento", "Acréscimo de seção nas peças editadas das tesouras da composição — " + rc + " peça(s), " + j(qc) + " m", "m3", pc,
"a composição SINAPI é da tesoura de referência: aqui só a madeira A MAIS das peças com a seção trocada (seção nova − automática)", true);
return { itens: ob, avisos: pb, tesComp: wb, tesApagadas: Object.keys(yb).length, excessoM3: pc };
}
var db = [];
function eb(jb, kb) {
kb = kb || {};
var lb = jb && jb.pacote, mb = k(); if (!lb || !lb.ok || !mb) return { grupos: [], nTri: 0 };
var nb = null;
try { nb = JSON.stringify([jb.tipoId, jb.modelo, kb.teto || 0, jb.aguasCalc, jb.linhas, lb.camadas, lb.camadasAgua, lb.pecas]); } catch (rb) { nb = null; }
function ob(rb) { if (!ib._ocultarTelha) return rb; var sb = e(rb.grupos).filter(function (ub) { return !/^telha/.test(String(ub.material)); }), tb = 0; sb.forEach(function (ub) { tb += ub.nTri || 0; }); return { grupos: sb, nTri: tb }; }
if (nb) for (var pb = 0; pb < db.length; pb++) if (db[pb].k === nb) return ob(db[pb].g);
var qb = gb(jb, kb, lb, mb);
if (nb) { db.unshift({ k: nb, g: qb }); if (db.length > 6) db.length = 6; }
return ob(qb);
}
function fb(jb, kb) {
var lb = String(jb && jb.nucleo || "").toUpperCase();
if (!lb) e(kb && kb.tipoTelhado && kb.tipoTelhado.camadas).forEach(function (mb) { var nb = String(mb && mb.material || ""); if (!lb && /\bPIR\b/i.test(nb)) lb = "PIR"; else if (!lb && /\bPU\b|poliuretano/i.test(nb)) lb = "PU"; else if (!lb && /EPS|isopor|poliestireno/i.test(nb)) lb = "EPS"; });
return /PIR/.test(lb) ? "PIR" : (/PU|POLIURET/.test(lb) ? "PU" : "EPS");
}
function gb(jb, kb, lb, mb) {
var nb = [], ob = {}, pb = 0, qb = d(kb.teto) ? kb.teto : aa;
e(lb.pecas).forEach(function (Pb) {
var Qb = ob[Pb.mat] || (ob[Pb.mat] = { chave: "estr-" + Pb.mat, material: Pb.mat, pos: [], nTri: 0 });
Qb.nTri += ka(Qb.pos, Pb);
});
e(lb.placas).forEach(function (Pb) {
var Qb = e(jb.aguasCalc).filter(function (cc, dc) { return true; }), Rb = ob.madeira || (ob.madeira = { chave: "estr-madeira", material: "madeira", pos: [], nTri: 0 });
var Sb = Pb.pts, Tb = 1, Ub = function (cc) { return mb.alturaEm(jb, cc[0], cc[1]); };
var Vb = sa(jb)[Pb.agua]; if (Vb) { var Wb = ta(Vb); Tb = Wb.f; Ub = function (cc) { return Wb.y(cc[0], cc[1]); }; }
var Xb = mb.triangular(Sb), Yb = Pb.e * Tb;
function Zb(cc, dc) { var ec = Ub(cc); return [cc[0], (ec == null ? 0 : ec) + Pb.base + (dc ? Yb : 0), cc[1]]; }
function _b(cc, dc, ec) { Rb.pos.push(cc[0], cc[1], cc[2], dc[0], dc[1], dc[2], ec[0], ec[1], ec[2]); Rb.nTri++; }
Xb.forEach(function (cc) { _b(Zb(cc[0], 1), Zb(cc[1], 1), Zb(cc[2], 1)); _b(Zb(cc[0], 0), Zb(cc[2], 0), Zb(cc[1], 0)); });
for (var $b = 0; $b < Sb.length; $b++) { var ac = Sb[$b], bc = Sb[($b + 1) % Sb.length]; _b(Zb(ac, 0), Zb(bc, 0), Zb(bc, 1)); _b(Zb(ac, 0), Zb(bc, 1), Zb(ac, 1)); }
void Qb;
});
Object.keys(ob).forEach(function (Pb) { nb.push(ob[Pb]); pb += ob[Pb].nTri; });
var rb = mb.telha(jb.tipoId), sb = rb && rb.perfil ? rb.perfil : { passo: 0.2, altura: 0.04, esp: 0.01 }, tb = oa(rb);
var ub = rb && rb.familia === "sanduiche", vb = ub ? c(rb.nucleoMm, 30) / 1000 : 0;
var wb = ub ? fb(rb, jb) : null;
var xb = e(jb.tipoTelhado && jb.tipoTelhado.camadas).some(function (Pb) { return /madeira/i.test(Pb.material || ""); });
var yb = rb && rb.faceInferior ? rb.faceInferior : null, zb = rb && rb.faceSuperior ? rb.faceSuperior : null;
var Ab = xb || !!(yb && yb.textura === "madeira"), Bb = !Ab && ub && yb && yb.textura ? yb : null;
var Cb = ub && zb && zb.textura ? zb : null;
var Db = e(lb.pecas).filter(function (Pb) { return Pb.p === "ripa"; })[0] || null;
var Eb = [];
sa(jb).forEach(function (Pb, Qb) {
var Rb = ta(Pb), Sb = Rb.d, Tb = Rb.td, Ub = Rb.f;
e(Pb.pecas).forEach(function (Vb) {
var Wb = Vb.pts.map(function (id) { return [id.x, id.z]; }); if (Wb.length < 3) return;
var Xb = Infinity, Yb = -Infinity, Zb = Infinity, _b = -Infinity;
Wb.forEach(function (id) { var jd = Sb[0] * id[0] + Sb[1] * id[1], kd = Tb[0] * id[0] + Tb[1] * id[1]; if (jd < Xb) Xb = jd; if (jd > Yb) Yb = jd; if (kd < Zb) Zb = kd; if (kd > _b) _b = kd; });
var $b = rb && d(rb.galga && rb.galga.m) ? rb.galga.m : (rb && d(rb.comprimentoPeca) ? rb.comprimentoPeca - 0.1 : null), ac = (Yb - Xb) * Ub;
if (!$b) { var bc = e(rb && rb.comprimentos).length ? Math.max.apply(null, rb.comprimentos) : c(rb && rb.comprimentoMaxM, 12); $b = ac <= bc ? ac : bc - ma(rb, 10); }
var cc = Math.max(1, Math.ceil(ac / $b - 1e-9));
var dc = Db && lb.espacamentos && lb.espacamentos.galga != null ? ra(rb, ac, { b: Db.w, h: Db.h }, Ub, sb.esp * Ub) : null;
if (dc) cc = dc.n;
var ec = pa(rb), fc = function (id) { return Math.ceil((_b - Zb) / sb.passo * (id + (rb && rb.forma === "capa-canal" ? 2 : 0))) + 2; };
var gc = function (id, jd) { return jd * fc(id) * 6 + 2 * fc(id) + jd * 4; };
var hc = rb && rb.forma === "plana" ? 1 : 4;
while (gc(ec, cc) > qb && ec > hc) ec--;
if (dc && gc(ec, cc) > qb) { dc = null; cc = Math.max(1, Math.ceil(ac / $b - 1e-9)); }
var ic = 1; if (!dc) while (gc(ec, Math.ceil(cc / ic)) > qb && ic < cc) ic++;
cc = Math.ceil(cc / ic);
var jc = { chave: "telha-" + Qb, material: "telha", agua: Qb, pos: [], nTri: 0, nBorda: 0 }, kc = { chave: "telha-baixo-" + Qb, material: Ab ? "telha-madeira" : "telha", agua: Qb, pos: [], nTri: 0 };
if (Cb) { jc.textura = Cb.textura; }
if (Bb) { kc.textura = Bb.textura; kc.corRgb = Bb.corRgb || null; }
var lc = ub ? { chave: "telha-nucleo-" + Qb, material: "telha-nucleo", nucleo: wb, nucleoMm: vb * 1000, agua: Qb, pos: [], nTri: 0, nBorda: 0 } : jc;
var mc = Math.max(0, qb - gc(ec, cc)), nc = 0;
var oc = lb.camadasAgua && lb.camadasAgua[Qb] ? lb.camadasAgua[Qb].telha : lb.camadas.telha, pc = sb.esp,
qc = (pc + 0.004) * (rb && /ceramica|concreto/.test(rb.familia) ? 3 : 1);
var rc = [];
if (dc) for (var sc = 0; sc < dc.n; sc++) {
var tc = (function (id) { return function (jd) { return dc.sobe(id, (jd - Xb) * Ub); }; })(sc), uc = Xb + Math.max(0, dc.lows[sc]) / Ub, vc = Xb + dc.tops[sc] / Ub;
rc.push({ ua: uc, ubx: vc, sobe: tc });
if (sc === dc.n - 1 && Yb > vc + 1e-6) rc.push({ ua: vc, ubx: Yb, sobe: function () { return -0.0008; }, cont: true });
}
else for (var wc = 0; wc < cc; wc++) {
var xc = Xb + (Yb - Xb) * wc / cc, yc = Xb + (Yb - Xb) * (wc + 1) / cc, zc = wc + 1 < cc ? yc + Math.min(0.1, (yc - xc) * 0.25) : yc, Ac = wc > 0 ? qc : 0;
rc.push({ ua: xc, ubx: zc, sobe: (function (id, jd, kd) { return function (ld) { return kd * (jd - ld) / Math.max(1e-9, jd - id); }; })(xc, zc, Ac) });
}
function Bc(id, jd, kd, ld) { id.pos.push(jd[0], jd[1], jd[2], kd[0], kd[1], kd[2], ld[0], ld[1], ld[2]); id.nTri++; }
function Cc(id, jd, kd, ld, md) {
var nd = Math.abs(jd[0] - kd[0]) + Math.abs(jd[1] - kd[1]) + Math.abs(jd[2] - kd[2]), od = Math.abs(jd[0] - md[0]) + Math.abs(jd[1] - md[1]) + Math.abs(jd[2] - md[2]);
if (nd < 1e-9 || od < 1e-9) return;
Bc(id, jd, kd, ld); Bc(id, jd, ld, md); id.nBorda += 2;
}
function Dc(id, jd, kd) { var ld = Sb[0] * id + Tb[0] * jd, md = Sb[1] * id + Tb[1] * jd; return [ld, Rb.y(ld, md) + oc + kd, md]; }
var Ec = [Zb];
if (rb && rb.forma === "trapezoidal" && sb.passo) qa(rb, Zb, _b).forEach(function (id) { Ec.push(id); });
else { var Fc = sb.passo / ec, Gc = Math.ceil(Zb / Fc + 1e-9); for (var Hc = Gc; Hc * Fc < _b - 1e-9; Hc++) Ec.push(Hc * Fc); }
if (rb && rb.forma === "capa-canal" && sb.passo) for (var Ic = Math.floor(Zb / sb.passo) - 1; Ic <= Math.ceil(_b / sb.passo) + 1; Ic++) [0.25, 0.75].forEach(function (id) { var jd = (Ic + id) * sb.passo; if (jd > Zb + 1e-9 && jd < _b - 1e-9) Ec.push(jd); });
Ec.push(_b);
Ec.sort(function (id, jd) { return id - jd; });
for (var Jc = Ec.length - 1; Jc > 0; Jc--) if (Ec[Jc] - Ec[Jc - 1] < 1e-9) Ec.splice(Jc, 1);
(function (id, jd, kd, ld, md, nd, od) {
var pd = Infinity, qd = -Infinity, rd = Infinity, sd = -Infinity;
id.forEach(function (td) { pd = Math.min(pd, td[0]); qd = Math.max(qd, td[0]); rd = Math.min(rd, td[1]); sd = Math.max(sd, td[1]); });
Eb.push({ Q: id, cx: [pd - 1e-6, qd + 1e-6, rd - 1e-6, sd + 1e-6], top: function (td, ud) {
var vd = kd[0] * td + kd[1] * ud, wd = null;
for (var xd = 0; xd < ld.length; xd++) {
var yd = ld[xd]; if (vd < yd.ua - 1e-6 || vd > yd.ubx + 1e-6) continue;
var zd = jd.y(td, ud) + md + yd.sobe(vd) + (ub ? vb : 0) + od * nd + sb.esp * nd;
if (wd == null || zd > wd) wd = zd;
}
return wd;
} });
})(Wb, Rb, Sb, rc, oc, Ub, Ec.reduce(function (id, jd) { return Math.max(id, tb(jd)); }, 0));
var Kc = Ec.map(function (id, jd) {
var kd = jd === 0 ? id + 1e-4 : (jd === Ec.length - 1 ? id - 1e-4 : id), ld = w(Wb, kd, Sb, Tb);
return ld.length ? [ld[0][0], ld[ld.length - 1][1]] : null;
});
for (var Lc = 0; Lc < rc.length; Lc++) {
var Mc = rc[Lc].ua, Nc = rc[Lc].ubx, Oc = rc[Lc].sobe;
var Pc = function (id, jd) { return Dc(id, jd, Oc(id) + (ub ? vb : 0) + tb(jd) * Ub + pc * Ub); };
var Qc = ub ? function (id, jd) { return Dc(id, jd, Oc(id)); } : function (id, jd) { return Dc(id, jd, Oc(id) + tb(jd) * Ub); };
for (var Rc = 0; Rc + 1 < Ec.length; Rc++) {
var Sc = Kc[Rc], Tc = Kc[Rc + 1];
if (!Sc && !Tc) continue; if (!Sc) Sc = Tc; if (!Tc) Tc = Sc;
var Uc = Ec[Rc], Vc = Ec[Rc + 1], Wc = Math.max(Mc, Sc[0]), Xc = Math.min(Nc, Sc[1]), Yc = Math.max(Mc, Tc[0]), Zc = Math.min(Nc, Tc[1]);
var _c = Xc > Wc + 1e-6, $c = Zc > Yc + 1e-6;
if (!_c && !$c) continue;
if (!_c) { Wc = Xc = Math.max(Mc, Math.min(Nc, Xc < Wc ? (Sc[1] < Mc ? Mc : Nc) : Wc)); }
if (!$c) { Yc = Zc = Math.max(Mc, Math.min(Nc, Zc < Yc ? (Tc[1] < Mc ? Mc : Nc) : Yc)); }
var ad = Pc(Wc, Uc), bd = Pc(Xc, Uc), cd = Pc(Yc, Vc), dd = Pc(Zc, Vc);
Bc(jc, ad, cd, dd); Bc(jc, ad, dd, bd);
var ed = Qc(Wc, Uc), fd = Qc(Xc, Uc), gd = Qc(Yc, Vc), hd = Qc(Zc, Vc);
Bc(kc, ed, hd, gd); Bc(kc, ed, fd, hd);
if (!rc[Lc].cont) Cc(lc, ad, cd, gd, ed);
if (Lc === rc.length - 1) Cc(lc, bd, dd, hd, fd);
else if ((Xc < Nc - 1e-6 || Zc < Nc - 1e-6) && nc + 2 <= mc) { Cc(lc, bd, dd, hd, fd); nc += 2; }
if (Rc === 0) Cc(lc, ad, bd, fd, ed);
if (Rc + 2 === Ec.length) Cc(lc, cd, dd, hd, gd);
}
}
if (jc.nTri) { nb.push(jc); pb += jc.nTri; }
if (kc.nTri) { nb.push(kc); pb += kc.nTri; }
if (lc !== jc && lc.nTri) { nb.push(lc); pb += lc.nTri; }
});
});
var Fb = { chave: "cumeeira", material: "telha", cumeeira: true, pos: [], nTri: 0 };
var Gb = lb.camadas.telha; e(lb.camadasAgua).forEach(function (Pb) { if (Pb && Pb.telha > Gb) Gb = Pb.telha; });
var Hb = Gb + (sb.altura + (ub ? vb : sb.esp)) * 1.02;
var Ib = sa(jb).map(function (Pb) { return c(Pb.inclinacao, 0); }), Jb = Ib.length && Math.max.apply(null, Ib) - Math.min.apply(null, Ib) > 1e-6;
var Kb = [], Lb = 0.16, Mb = 0.002, Nb = 0.03;
function Ob(Pb, Qb) { var Rb = null; for (var Sb = 0; Sb < Eb.length; Sb++) { var Tb = Eb[Sb], Ub = Tb.cx; if (Pb < Ub[0] || Pb > Ub[1] || Qb < Ub[2] || Qb > Ub[3] || !mb.dentro([Pb, Qb], Tb.Q)) continue; var Vb = Tb.top(Pb, Qb); if (Vb != null && (Rb == null || Vb > Rb)) Rb = Vb; } return Rb; }
if (Jb) e(jb.linhas).forEach(function (Pb) {
if (Pb.tipo !== "cumeeira" && Pb.tipo !== "espigao") return;
var Qb = Pb.b.x - Pb.a.x, Rb = Pb.b.z - Pb.a.z, Sb = Math.sqrt(Qb * Qb + Rb * Rb); if (!(Sb > 0.1)) return;
var Tb = -Rb / Sb, Ub = Qb / Sb, Vb = Math.max(2, Math.ceil(Sb / 0.10)), Wb = [], Xb = [0, 0.02, 0.04, 0.08, 0.12, Lb], Yb = ["", "aresta", "aba", "meio", "aba", "assento"];
var Zb = 4, _b = [0.01, 0.02, 0.03, 0.04, 0.06, 0.08, 0.10, 0.12, 0.14, Lb], $b = [0, 1, 3, 5, 7, 9], ac = [[], []], bc = [[], []];
[1, -1].forEach(function (Ic, Jc) { for (var Kc = 0; Kc <= Zb * Vb; Kc++) { var Lc = Pb.a.x + Qb * Kc / (Zb * Vb), Mc = Pb.a.z + Rb * Kc / (Zb * Vb); ac[Jc].push(_b.map(function (Nc) { return Ob(Lc + Ic * Tb * Nc, Mc + Ic * Ub * Nc); })); } });
for (var cc = 0; cc < 2; cc++) {
var dc = []; for (var ec = 0; ec <= Vb; ec++) dc.push(Xb.map(function () { return 0; }));
for (var fc = 0; fc < Vb; fc++) for (var gc = 0; gc + 1 < Xb.length; gc++) {
var hc = ac[cc][Zb * fc][$b[gc]], ic = ac[cc][Zb * fc][$b[gc + 1]], jc = ac[cc][Zb * (fc + 1)][$b[gc]], kc = ac[cc][Zb * (fc + 1)][$b[gc + 1]], lc = 0;
var mc = [hc, ic, jc, kc].filter(function (Ic) { return Ic != null; }), nc = mc.length ? Math.min.apply(null, mc) : null;
for (var oc = Zb * fc; oc <= Zb * (fc + 1); oc++) for (var pc = $b[gc]; pc <= $b[gc + 1]; pc++) {
var qc = ac[cc][oc][pc]; if (qc == null) continue;
var rc = (oc - Zb * fc) / Zb, sc = (_b[pc] - _b[$b[gc]]) / (_b[$b[gc + 1]] - _b[$b[gc]]), tc;
if (mc.length < 4) tc = nc; else tc = sc >= rc ? hc + (ic - hc) * (sc - rc) + (kc - hc) * rc : hc + (jc - hc) * (rc - sc) + (kc - hc) * sc;
if (tc == null) tc = qc; if (qc - tc > lc) lc = qc - tc;
}
if (lc > 0) [[fc, gc], [fc, gc + 1], [fc + 1, gc], [fc + 1, gc + 1]].forEach(function (Ic) { if (lc > dc[Ic[0]][Ic[1]]) dc[Ic[0]][Ic[1]] = lc; });
}
bc[cc] = dc;
}
function uc(Ic, Jc, Kc) { var Lc = ac[Ic][Zb * Jc][$b[Kc]]; return Lc == null ? null : Lc + bc[Ic][Jc][Kc]; }
for (var vc = 0; vc <= Vb; vc++) {
var wc = Pb.a.x + Qb * vc / Vb, xc = Pb.a.z + Rb * vc / Vb, yc = [[], []], zc = -Infinity;
[1, -1].forEach(function (Ic, Jc) { Xb.forEach(function (Kc, Lc) { var Mc = uc(Jc, vc, Lc); yc[Jc].push(Mc); if (Mc != null && Lc <= 3) zc = Math.max(zc, Mc); }); });
if (!isFinite(zc)) { Wb.push(null); continue; }
var Ac = [wc, zc + Nb, xc], Bc = [];
[1, -1].forEach(function (Ic, Jc) {
var Kc = yc[Jc][Xb.length - 1], Lc = Kc != null ? Kc + Mb : zc - Nb, Mc = [Ac];
if (yc[Jc][0] != null) Kb.push({ x: g(wc + Ic * Tb * 0.001), z: g(xc + Ic * Ub * 0.001), y: g(Ac[1]), tipo: "cume", linha: Pb.tipo });
for (var Nc = 1; Nc < Xb.length; Nc++) {
var Oc = Xb[Nc], Pc = wc + Ic * Tb * Oc, Qc = xc + Ic * Ub * Oc, Rc = yc[Jc][Nc];
var Sc = Nc === Xb.length - 1 ? Lc : Math.max(Ac[1] + (Lc - Ac[1]) * Oc / Lb, Rc == null ? -Infinity : Rc + Mb);
Mc.push([Pc, Sc, Qc]);
if (Rc != null) Kb.push({ x: g(Pc), z: g(Qc), y: g(Sc), tipo: Yb[Nc], linha: Pb.tipo });
}
Bc.push(Mc);
});
Wb.push({ l: Bc });
}
function Cc(Ic, Jc, Kc, Lc) { Fb.pos.push(Ic[0], Ic[1], Ic[2], Jc[0], Jc[1], Jc[2], Kc[0], Kc[1], Kc[2], Ic[0], Ic[1], Ic[2], Kc[0], Kc[1], Kc[2], Lc[0], Lc[1], Lc[2]); Fb.nTri += 2; }
for (var Dc = 0; Dc < Vb; Dc++) {
var Ec = Wb[Dc], Fc = Wb[Dc + 1]; if (!Ec || !Fc) continue;
for (var Gc = 0; Gc < 2; Gc++) for (var Hc = 0; Hc + 1 < Xb.length; Hc++) Cc(Ec.l[Gc][Hc], Ec.l[Gc][Hc + 1], Fc.l[Gc][Hc + 1], Fc.l[Gc][Hc]);
}
});
if (!Jb) e(jb.linhas).forEach(function (Pb) {
if (Pb.tipo !== "cumeeira" && Pb.tipo !== "espigao") return;
var Qb = [Pb.a.x, Pb.a.y + Hb, Pb.a.z], Rb = [Pb.b.x, Pb.b.y + Hb, Pb.b.z], Sb = Rb[0] - Qb[0], Tb = Rb[2] - Qb[2], Ub = Math.sqrt(Sb * Sb + Tb * Tb); if (!(Ub > 0.1)) return;
var Vb = -Tb / Ub * 0.16, Wb = Sb / Ub * 0.16, Xb = 0.16 * 0.35, Yb = 0.03;
var Zb = [Qb[0] + Vb, Qb[1] - Xb, Qb[2] + Wb], _b = [Qb[0], Qb[1] + Yb, Qb[2]], $b = [Qb[0] - Vb, Qb[1] - Xb, Qb[2] - Wb];
var ac = [Rb[0] + Vb, Rb[1] - Xb, Rb[2] + Wb], bc = [Rb[0], Rb[1] + Yb, Rb[2]], cc = [Rb[0] - Vb, Rb[1] - Xb, Rb[2] - Wb];
[[Zb, _b, bc, ac], [_b, $b, cc, bc]].forEach(function (dc) { Fb.pos.push(dc[0][0], dc[0][1], dc[0][2], dc[1][0], dc[1][1], dc[1][2], dc[2][0], dc[2][1], dc[2][2], dc[0][0], dc[0][1], dc[0][2], dc[2][0], dc[2][1], dc[2][2], dc[3][0], dc[3][1], dc[3][2]); Fb.nTri += 2; });
});
if (Fb.nTri) { nb.push(Fb); pb += Fb.nTri; }
return { grupos: nb, nTri: pb, teto: qb, assentos: Kb };
}
function hb(jb) {
var kb = [], lb = [];
e(jb && jb.telhados).forEach(function (mb) {
if (!mb || !mb.pacote || !mb.pacote.ok) return;
e(mb.pacote.quantitativo).forEach(function (ob) {
if (ob.informativo) kb.push({ grupo: "Detalhamento (incluso na composição)", item: ob.item, un: ob.un, qtd: ob.qtd, sinapi: null, orcarAParte: false, informativo: true, inclusoEm: ob.inclusoEm,
obs: "DETALHAMENTO — incluso em " + ob.inclusoEm + ": não soma no orçamento. " + (ob.obs || ""), telhado: mb.id, partida: ob.partida, modelo: mb.modelo });
else kb.push({ grupo: ob.grupo, item: ob.item, un: ob.un, qtd: ob.qtd, sinapi: ob.sinapi || null, orcarAParte: !ob.sinapi, obs: (ob.partida ? "VALOR DE PARTIDA — conferir. " : "") + (ob.obs || ""), telhado: mb.id, partida: ob.partida, modelo: mb.modelo });
});
var nb = k(); if (!(nb && nb.telha(mb.tipoId))) e(mb.pacote.avisos).forEach(function (ob) { lb.push("Telhado " + mb.id + ": " + ob); });
});
return { itens: kb, avisos: lb };
}
bb();
var ib = {
telhasDaGeometria: na,
PADRAO: s, SECOES_MADEIRA: q, FONTE_MADEIRA: p, secaoMadeira: r,
gerar: C, opLote: E, opsSubstituir: F, estruturaDoTelhado: G, quantitativo: H,
entradaCalculo: I, verificarAco: J, resumoDePecas: D,
alturaPerfilAco: A, cordasU: v, cordasT: w, trechoNaParede: z, paredesDe: y,
PREGOS_CAT: R, NBR_PREGO: S, verificarPrego: U, escolherPrego: V, nosDasTesouras: W,
MODELOS: Y, SEC: L, ESPAC: M, TESOURAS_SINAPI: N, PREGOS: O, PERFIS_TEL: X, TETO_TRI_AGUA: aa,
TELHAMENTO_SINAPI: Za, composicaoTelhamento: _a, ajustarQuantCobertura: ab,
modeloSugerido: _, modelar: Xa, geometria: eb,
ROTULO_PECA: wa, rotuloPeca: xa, assinaturaMembro: Ia, sobreporValido: Ca, mesclarSobrepor: Da, pecaMaisPerto: Fa, malhaPeca: Ga,
opcoesSecao: Ha, opPeca: Ja,
planoArrasto: Na, raioNoPlano: Oa, raioNaReta: Pa, arrastoPeca: Ra, esticarAlcaPeca: Sa, camposDesloc: Ta, camposEsticar: Ua, pecaMovida: Va, planoNaParede: va, quantitativoModelos: hb, perfilFn: oa
};
a.BimTelhadoEstrut = ib;
if (typeof module !== "undefined" && module.exports) module.exports = ib;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
