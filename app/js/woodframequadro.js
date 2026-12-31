/*RA:52f8cf97b537b6e9efd6064010ebfefa:9763465a736c1a20fb75c976a92177b6*/
(function (a) {
"use strict";
function b(ha, ia) { if (ha == null || ha === "") return ia; var ja = Number(ha); return isFinite(ja) ? ja : ia; }
function c(ha) { return Array.isArray(ha) ? ha : []; }
function d(ha) { return Math.round(ha * 1000) / 1000; }
function e(ha) { return Math.round(ha * 10000) / 10000; }
function f(ha) { return Math.round(ha * 1e6) / 1e6; }
function g(ha) { return Math.round(ha * 1000); }
function h(ha) { return Math.ceil(ha - 1e-9); }
function i(ha) { return ha == null ? ha : JSON.parse(JSON.stringify(ha)); }
function j(ha, ia) { ia = ia == null ? 2 : ia; return (Math.round(ha * Math.pow(10, ia)) / Math.pow(10, ia)).toFixed(ia).replace(".", ","); }
var k = {
espac: 400,
montante: [38, 89],
osbE: 11.1,
canto: "3montantes",
origem: "ini",
blocoAlt: 2400,
osbModulo: [1200, 2400],
espOsbBorda: 150,
espOsbCampo: 300,
guiaCompMax: 4800,
espChumbador: 1200,
espParafusoGesso: 250,
sobreposicaoMembrana: 0.10,
pregosPorExtremidade: 2,
espPregoGuiaSup: 600,
espPregoVerga: 300,
espBlocoEncontro: 600
};
var l = [
{ ate: 0.90, secao: [38, 89], compra: "50x100" },
{ ate: 1.50, secao: [38, 140], compra: "50x150" },
{ ate: 2.10, secao: [38, 184], compra: "50x200" },
{ ate: 3.00, secao: [38, 235], compra: "50x250" }
];
var m = { secao: [38, 286], compra: "50x300" };
var n = "Pré-dimensionamento (critério RA), a confirmar no cálculo — referências: NBR 7190-1:2022 e Diretriz SINAT nº 005. As seções de compra são as do catálogo Nibra (medida bruta); a seção final por beneficiamento é premissa a confirmar com o fornecedor.";
function o(ha, ia) {
var ja = {}, ka;
for (ka in k) if (Object.prototype.hasOwnProperty.call(k, ka)) ja[ka] = k[ka];
[ha, ia].forEach(function (la) { if (la && typeof la === "object") for (var ma in la) if (Object.prototype.hasOwnProperty.call(la, ma) && la[ma] != null) ja[ma] = la[ma]; });
ja.montante = c(ja.montante).length === 2 ? [b(ja.montante[0], 38), b(ja.montante[1], 89)] : [38, 89];
ja.osbModulo = c(ja.osbModulo).length === 2 ? [b(ja.osbModulo[0], 1200), b(ja.osbModulo[1], 2400)] : [1200, 2400];
ja.espac = Math.max(150, b(ja.espac, 400));
ja.canto = ja.canto === "bloco" ? "bloco" : "3montantes";
ja.origem = ja.origem === "fim" ? "fim" : "ini";
return ja;
}
function p(ha, ia) {
var ja = null, ka;
for (ka = 0; ka < l.length; ka++) if (ha <= l[ka].ate + 1e-9) { ja = l[ka]; break; }
var la = !ja; if (!ja) ja = m;
return { secao: ja.secao.slice(), compra: ja.compra, foraTabela: la, ate: la ? null : ja.ate };
}
function q(ha, ia) {
var ja = c(ha), ka = 0, la = 0, ma = [];
ja.forEach(function (oa) { ka += b(oa.e, 0); });
var na = ka > 0 ? ka : b(ia, 0);
la = -na / 2;
ja.forEach(function (oa) {
var pa = b(oa.e, 0);
ma.push({ id: String(oa.id), rotulo: oa.rotulo || "", face: oa.face || "", e: pa, w0: f(la), w1: f(la + pa), hach: r(oa) });
la += pa;
});
return ma;
}
function r(ha) {
var ia = String(ha.id || ""), ja = ha.hach;
if (ja) return ja;
if (ia === "nucleo" || ha.face === "nucleo") return "la";
if (/^osb/.test(ia)) return "osb";
if (/gesso/.test(ia)) return "gesso";
if (/cimenticia|siding/.test(ia)) return "cimenticia";
if (/ripa|camara/.test(ia)) return "ripa";
if (/membrana/.test(ia)) return "membrana";
if (/vapor/.test(ia)) return "vapor";
if (/imper/.test(ia)) return "imper";
return "solido";
}
function s(ha, ia) {
var ja = [ha];
ia.forEach(function (ka) {
var la = [];
ja.forEach(function (ma) {
if (ka.u1 <= ma.u0 + 1e-9 || ka.u0 >= ma.u1 - 1e-9 || ka.y1 <= ma.y0 + 1e-9 || ka.y0 >= ma.y1 - 1e-9) { la.push(ma); return; }
if (ka.u0 > ma.u0 + 1e-9) la.push({ u0: ma.u0, u1: ka.u0, y0: ma.y0, y1: ma.y1 });
if (ka.u1 < ma.u1 - 1e-9) la.push({ u0: ka.u1, u1: ma.u1, y0: ma.y0, y1: ma.y1 });
var na = Math.max(ma.u0, ka.u0), oa = Math.min(ma.u1, ka.u1);
if (ka.y0 > ma.y0 + 1e-9) la.push({ u0: na, u1: oa, y0: ma.y0, y1: ka.y0 });
if (ka.y1 < ma.y1 - 1e-9) la.push({ u0: na, u1: oa, y0: ka.y1, y1: ma.y1 });
});
ja = la;
});
return ja.filter(function (ka) { return ka.u1 - ka.u0 > 0.005 && ka.y1 - ka.y0 > 0.005; });
}
function t(ha) {
var ia = c(ha).map(function (ka) { return { u0: ka.u0, u1: ka.u1, a: ka.a, b: ka.b }; });
function ja(ka) {
var la;
for (la = 0; la < ia.length; la++) if (ka >= ia[la].u0 - 1e-9 && ka <= ia[la].u1 + 1e-9) return ia[la];
return ia[ka < ia[0].u0 ? 0 : ia.length - 1];
}
return {
segs: ia, segEm: ja,
y: function (ka, la) { var ma = ja(la != null ? la : ka); return ma.a + ma.b * ka; },
quebras: function (ka, la) { var ma = []; ia.forEach(function (na) { [na.u0, na.u1].forEach(function (oa) { if (oa > ka + 1e-6 && oa < la - 1e-6 && ma.indexOf(oa) < 0) ma.push(oa); }); }); return ma.sort(function (na, oa) { return na - oa; }); }
};
}
function u(ha) { var ia = 0, ja; for (ja = 0; ja < ha.length; ja++) { var ka = ha[ja], la = ha[(ja + 1) % ha.length]; ia += ka[0] * la[1] - la[0] * ka[1]; } return Math.abs(ia) / 2; }
function v(ha) { var ia = 0, ja; for (ja = 0; ja < ha.length; ja++) { var ka = ha[ja], la = ha[(ja + 1) % ha.length]; ia += Math.sqrt((la[0] - ka[0]) * (la[0] - ka[0]) + (la[1] - ka[1]) * (la[1] - ka[1])); } return ia; }
function w(ha) {
var ia = [], ja;
ha.forEach(function (na) { var oa = ia[ia.length - 1]; if (!oa || Math.abs(oa[0] - na[0]) > 1e-6 || Math.abs(oa[1] - na[1]) > 1e-6) ia.push([f(na[0]), f(na[1])]); });
if (ia.length > 1 && Math.abs(ia[0][0] - ia[ia.length - 1][0]) < 1e-6 && Math.abs(ia[0][1] - ia[ia.length - 1][1]) < 1e-6) ia.pop();
for (ja = ia.length - 1; ja >= 0 && ia.length > 3; ja--) {
var ka = ia[(ja - 1 + ia.length) % ia.length], la = ia[ja], ma = ia[(ja + 1) % ia.length];
if (Math.abs((la[0] - ka[0]) * (ma[1] - ka[1]) - (la[1] - ka[1]) * (ma[0] - ka[0])) < 1e-9) ia.splice(ja, 1);
}
return ia;
}
function x(ha) { var ia = -Infinity; ha.forEach(function (ja) { if (ja[1] > ia) ia = ja[1]; }); return ia; }
function y(ha) { var ia = Infinity; ha.forEach(function (ja) { if (ja[1] < ia) ia = ja[1]; }); return ia; }
function z(ha, ia) {
var ja = [ia.u0, ia.u1], ka;
ha.quebras(ia.u0, ia.u1).forEach(function (qa) { ja.push(qa); });
ja.sort(function (qa, ra) { return qa - ra; });
var la = [];
for (ka = 0; ka + 1 < ja.length; ka++) {
var ma = (ja[ka] + ja[ka + 1]) / 2, na = ha.segEm(ma);
if (Math.abs(na.b) < 1e-9) continue;
[ia.y0, ia.y1].forEach(function (qa) { var ra = (qa - na.a) / na.b; if (ra > ja[ka] + 1e-6 && ra < ja[ka + 1] - 1e-6) la.push(ra); });
}
ja = ja.concat(la).sort(function (qa, ra) { return qa - ra; });
var oa = [];
ja.forEach(function (qa, ra) {
var sa = ra > 0 ? (ja[ra - 1] + qa) / 2 : qa + 1e-7, ta = ra + 1 < ja.length ? (qa + ja[ra + 1]) / 2 : qa - 1e-7;
var ua = ha.y(qa, sa), va = ha.y(qa, ta);
var wa = Math.max(ia.y0, Math.min(ia.y1, ua)), xa = Math.max(ia.y0, Math.min(ia.y1, va));
oa.push([qa, wa]); if (Math.abs(wa - xa) > 1e-6) oa.push([qa, xa]);
});
var pa = [[ia.u0, ia.y0], [ia.u1, ia.y0]];
oa.slice().reverse().forEach(function (qa) { pa.push(qa); });
pa = w(pa);
if (pa.length < 3 || u(pa) < 1e-4) return null;
return pa;
}
function A(ha, ia) {
var ja = [], ka;
for (ka = 0; ka < ha.length; ka++) {
var la = ha[ka], ma = ha[(ka + 1) % ha.length];
if ((la[1] - ia) * (ma[1] - ia) <= 0 && Math.abs(la[1] - ma[1]) > 1e-12) ja.push(la[0] + (ma[0] - la[0]) * (ia - la[1]) / (ma[1] - la[1]));
else if (Math.abs(la[1] - ia) < 1e-9 && Math.abs(ma[1] - ia) < 1e-9) { ja.push(la[0]); ja.push(ma[0]); }
}
if (ja.length < 2) return null;
return [Math.min.apply(null, ja), Math.max.apply(null, ja)];
}
var B = /^(montante|montante-extremo|montante-canto|montante-encontro|ombreira-rei|cripple-superior)$/;
function C(ha) {
var ia = ha.topo, ja = ha.pecas, ka = ha.guia, la = ha.avisos, ma = ha.P, na = [], oa;
function pa(Wa) { return Math.sqrt(1 + Wa.b * Wa.b); }
function qa(Wa) { return e(Math.atan(Math.abs(Wa.b)) * 180 / Math.PI); }
function ra(Wa, Xa) { return Xa.a + Xa.b * Wa - 2 * ka * pa(Xa); }
var sa = {}, ta = 0, ua = 0;
ja.forEach(function (Wa) {
if (/^guia-superior-[12]$/.test(Wa.tipo)) {
var Xa = [Wa.u0].concat(ia.quebras(Wa.u0, Wa.u1)).concat([Wa.u1]), Ya = 0;
for (oa = 0; oa + 1 < Xa.length; oa++) {
var Za = Xa[oa], _a = Xa[oa + 1]; if (_a - Za < 0.005) continue;
var $a = ia.segEm((Za + _a) / 2), ab = ka * pa($a), bb = Wa.tipo === "guia-superior-2" ? 0 : ab, cb = bb + ab;
var db = w([[Za, $a.a + $a.b * Za - cb], [_a, $a.a + $a.b * _a - cb], [_a, $a.a + $a.b * _a - bb], [Za, $a.a + $a.b * Za - bb]]);
var eb = { id: Ya ? Wa.id + "~" + (Ya + 1) : Wa.id, tipo: Wa.tipo, grupo: Wa.grupo, secao: Wa.secao, u0: f(Za), u1: f(_a), y0: f(y(db)), y1: f(x(db)), w0: Wa.w0, w1: Wa.w1, pol: db };
if (Wa.compra) eb.compra = Wa.compra;
eb.comp = e((_a - Za) * pa($a)); eb.ang = qa($a); eb.compMin = eb.comp; eb.vol = f(eb.comp * ka * (Wa.w1 - Wa.w0));
if (eb.ang > 0) sa[eb.ang] = 1;
na.push(eb); Ya++;
}
return;
}
if (Wa.grupo === "madeira" && B.test(Wa.tipo) && Math.abs(Wa.y1 - ha.yTopoMont) < 1e-6) {
var fb = ia.quebras(Wa.u0, Wa.u1), gb = [Wa.u0].concat(fb).concat([Wa.u1]), hb = [], ib = ia.segEm((Wa.u0 + Wa.u1) / 2);
for (oa = 0; oa + 1 < gb.length; oa++) {
var jb = ia.segEm((gb[oa] + gb[oa + 1]) / 2);
if (oa === 0) hb.push([gb[oa], ra(gb[oa], jb)]);
else {
var kb = hb[hb.length - 1], lb = ra(gb[oa], jb);
if (Math.abs(kb[1] - lb) > 1e-6) { var mb = Math.min(kb[1], lb); kb[1] = mb; lb = mb; }
hb.push([gb[oa], lb]);
}
}
hb.push([Wa.u1, ra(Wa.u1, ia.segEm(Wa.u1 - 1e-7))]);
var nb = Infinity, ob = -Infinity; hb.forEach(function (sb) { if (sb[1] < nb) nb = sb[1]; if (sb[1] > ob) ob = sb[1]; });
if (nb - Wa.y0 <= 0.03) { ta++; la.push("Peça " + Wa.tipo + " em u = " + j(Wa.u0) + " m fica com menos de 3 cm sob o topo inclinado — descartada (conferir o telhado)."); return; }
var pb = hb.some(function (sb, tb) { return tb > 0 && Math.abs(sb[1] - hb[tb - 1][1]) > 1e-6; });
var qb = { id: Wa.id, tipo: Wa.tipo, grupo: Wa.grupo, secao: Wa.secao, u0: Wa.u0, u1: Wa.u1, y0: Wa.y0, y1: f(ob), w0: Wa.w0, w1: Wa.w1 };
if (Wa.compra) qb.compra = Wa.compra;
if (Wa.aoLado) qb.aoLado = Wa.aoLado;
if (pb) {
var rb = [[Wa.u0, Wa.y0], [Wa.u1, Wa.y0]]; hb.slice().reverse().forEach(function (sb) { rb.push([sb[0], sb[1]]); });
qb.pol = w(rb); qb.comp = e(ob - Wa.y0); qb.compMin = e(nb - Wa.y0);
qb.ang = qa(ib); if (fb.length) { qb.duplo = true; ua++; }
qb.vol = f(u(qb.pol) * (Wa.w1 - Wa.w0)); sa[qb.ang] = 1;
} else { qb.comp = e(ob - Wa.y0); qb.compMin = qb.comp; qb.ang = 0; qb.vol = f((Wa.u1 - Wa.u0) * (ob - Wa.y0) * (Wa.w1 - Wa.w0)); }
na.push(qb); return;
}
na.push(Wa);
});
ja.length = 0; na.forEach(function (Wa) { ja.push(Wa); });
function va(Wa, Xa) {
var Ya = [Wa, Xa].concat(ia.quebras(Wa, Xa)), Za = Infinity;
Ya.forEach(function (_a) { var $a = _a <= Wa + 1e-6 ? Wa + 1e-6 : (_a >= Xa - 1e-6 ? Xa - 1e-6 : _a), ab = ra(_a, ia.segEm($a)); if (ab < Za) Za = ab; });
return Za;
}
var wa = ma.osbModulo[1] / 1000, xa = ma.blocoAlt / 1000, ya = 0;
for (oa = ja.length - 1; oa >= 0; oa--) {
var za = ja[oa];
if (za.grupo !== "madeira" || !/^(bloqueador|bloco)$/.test(za.tipo)) continue;
var Aa = va(za.u0, za.u1), Ba = (za.y0 + za.y1) / 2, Ca = Aa - ha.guiaInf > xa - 1e-9;
if (za.y1 > Aa + 1e-6 || (za.tipo === "bloqueador" && !Ca && Math.abs(Ba - wa) >= 0.10)) { ja.splice(oa, 1); ya++; }
}
var Da = ja.filter(function (Wa) { return Wa.grupo === "madeira" && /^(montante|montante-extremo|montante-canto|montante-encontro|ombreira-rei)$/.test(Wa.tipo) && Wa.y0 <= ha.guiaInf + 1e-6; }).sort(function (Wa, Xa) { return Wa.u0 - Xa.u0; });
var Ea = 0;
for (oa = 0; oa + 1 < Da.length; oa++) {
var Fa = Da[oa], Ga = Da[oa + 1], Ha = Ga.u0 - Fa.u1;
if (Ha < 0.02) continue;
var Ia = Math.min(Fa.compMin != null ? Fa.compMin : Fa.comp, Ga.compMin != null ? Ga.compMin : Ga.comp);
if (Ia <= xa + 1e-9) continue;
var Ja = ha.vaosOk.some(function (Wa) { return Wa.x1 > Fa.u1 - 1e-6 && Wa.x0 < Ga.u0 + 1e-6; });
if (Ja) continue;
var Ka = ja.some(function (Wa) { return /^(bloqueador|bloco)$/.test(Wa.tipo) && Wa.u0 >= Fa.u1 - 1e-6 && Wa.u1 <= Ga.u0 + 1e-6; });
if (Ka) continue;
var La = ha.guiaInf + Ia / 2;
ha.add("bloqueador", "madeira", ha.SEC_MONT, Fa.u1, Ga.u0, La - ka / 2, La + ka / 2, ha.wn0, ha.wn1, { compra: ha.COMPRA_MONT, ajusteEmpena: true }); Ea++;
}
var Ma = 0, Na = 0, Oa = {}, Pa = 0;
for (oa = ja.length - 1; oa >= 0; oa--) {
var Qa = ja[oa]; if (Qa.grupo !== "osb") continue;
var Ra = z(ia, { u0: Qa.u0, u1: Qa.u1, y0: Qa.y0, y1: Qa.y1 });
if (!Ra) { ja.splice(oa, 1); Pa++; continue; }
var Sa = Math.abs(u(Ra) - (Qa.u1 - Qa.u0) * (Qa.y1 - Qa.y0)) > 1e-6;
if (Sa) { Qa.pol = Ra; Qa.y1 = f(x(Ra)); Qa.recorte = true; }
Qa.area = f(Sa ? u(Ra) : (Qa.u1 - Qa.u0) * (Qa.y1 - Qa.y0)); Qa.vol = f(Qa.area * (Qa.w1 - Qa.w0)); Qa.comp = e(Math.max(Qa.u1 - Qa.u0, Qa.y1 - Qa.y0));
Ma++; Na += Qa.area; Oa[Qa.modulo] = 1;
}
ha.osb.chapas = Object.keys(Oa).length; ha.osb.area = e(Na); ha.osb.pecas = Ma;
var Ta = [], Ua = [];
ha.vaosOk.forEach(function (Wa) {
var Xa = va(Wa.x0, Wa.x1), Ya = Wa._hdrTopo != null ? Wa._hdrTopo : Wa.y1;
Ta.push({ id: Wa.id, topoMin: e(Xa), topoVerga: e(Ya), interfere: Ya > Xa - 0.01 });
if (Ya > Xa - 0.01) Ua.push(Wa.id);
if (Ya > Xa - 0.01) la.push("Vão " + Wa.id + ": o topo da verga (" + j(Ya) + " m) chega na guia superior inclinada (face de baixo a " + j(Xa) + " m no ponto mais baixo): conferir o vão ou o telhado.");
});
var Va = []; ia.segs.forEach(function (Wa) { [Wa.u0, Wa.u1].forEach(function (Xa) { Va.push(Wa.a + Wa.b * Xa); }); });
return { ativo: true, hMax: e(Math.max.apply(null, Va)), hMin: e(Math.min.apply(null, Va)), angulos: Object.keys(sa).map(Number).sort(function (Wa, Xa) { return Wa - Xa; }),
descartados: ta, bicos: ua, bloqueadoresFora: ya, bloqueadoresNovos: Ea, osbPerdidas: Pa,
vaos: Ta, interferencias: Ua };
}
function D(ha) {
ha = ha || {};
var ia = o(ha.wf), ja = b(ha.L, 0), ka = b(ha.H, 0), la = [];
if (!(ja >= 0.15) || !(ka >= 0.5)) return { ok: false, motivo: "Parede curta ou baixa demais para um quadro (" + j(ja) + " × " + j(ka) + " m).", avisos: la, pecas: [] };
var ma = q(ha.camadas, ha.t), na = null, oa = null;
ma.forEach(function (Ib) { if (Ib.face === "nucleo") na = Ib; else if (/^osb/.test(Ib.id) && !oa) oa = Ib; });
var pa = ia.montante[0] / 1000, qa = na && na.e > 0 ? na.e : ia.montante[1] / 1000;
var ra = na ? na.w0 : -qa / 2, sa = ra + qa;
var ta = ia.origem === "fim";
var ua = pa;
var va = ka - 2 * ua;
var wa = va - ua;
if (wa < 0.2) return { ok: false, motivo: "Altura da parede (" + j(ka) + " m) não comporta guias e montantes.", avisos: la, pecas: [] };
function xa(Ib) { return ta ? ja - Ib : Ib; }
var ya = [];
c(ha.vaos).forEach(function (Ib) {
var Jb = b(Ib.x0, 0), Kb = b(Ib.x1, 0), Lb = Math.max(0, b(Ib.y0, 0)), Mb = Math.min(ka, b(Ib.y1, 0));
if (Kb - Jb < 0.05 || Mb - Lb < 0.05) return;
if (Jb < 0) Jb = 0; if (Kb > ja) Kb = ja;
ya.push({ id: Ib.id != null ? String(Ib.id) : "v" + ya.length, x0: ta ? ja - Kb : Jb, x1: ta ? ja - Jb : Kb, y0: Lb, y1: Mb });
});
ya.sort(function (Ib, Jb) { return Ib.x0 - Jb.x0; });
var za = [];
ya.forEach(function (Ib) {
var Jb = za[za.length - 1];
Ib.porta = Ib.y0 <= ua + 1e-4;
if (Jb) {
var Kb = Ib.x0 - Jb.x1;
if (Kb < 3 * pa - 1e-6) { la.push("Vão " + Ib.id + " a menos de " + j(3 * pa * 1000, 0) + " mm do vão " + Jb.id + " — sem espaço nem para um rei comum entre os dois: o quadro ignora este vão (conferir a modelagem)."); return; }
if (Kb < 4 * pa - 1e-6) { Jb.reiDir = true; Ib.reiEsq = true; Ib.reiComum = (Jb.x1 + Ib.x0) / 2; Jb._comumCom = Ib.id; }
}
za.push(Ib);
});
function Aa(Ib) { return Ib === "L" || Ib === "Lb" || Ib === "T" ? Ib : "livre"; }
var Ba = Aa(ha.pontas && ha.pontas.ini), Ca = Aa(ha.pontas && ha.pontas.fim);
var Da = ta ? Ca : Ba, Ea = ta ? Ba : Ca;
var Fa = c(ha.encontros).map(function (Ib) { var Jb = Math.max(0.04, b(Ib.larg, 0.09)); return { u: xa(b(Ib.u, 0)), larg: Jb }; });
var Ga = c(ha.vazios).map(function (Ib) { var Jb = xa(b(Ib.u0, 0)), Kb = xa(b(Ib.u1, 0)); return { u0: Math.min(Jb, Kb), u1: Math.max(Jb, Kb) }; });
var Ha = [], Ia = {}, Ja = [];
function Ka(Ib, Jb, Kb) {
var Lb = Ib + "@" + g(Jb) + (Kb > 1e-6 ? "/" + g(Kb) : ""), Mb = 1, Nb = Lb;
while (Ia[Lb]) { Mb++; Lb = Nb + "#" + Mb; }
Ia[Lb] = 1; return "wfq-" + String(ha.id) + "-" + (ta ? "f-" : "") + Lb;
}
function La(Ib, Jb, Kb, Lb, Mb, Nb, Ob, Pb, Qb, Rb) {
var Sb = { id: Ka(Ib, Lb, Nb), tipo: Ib, grupo: Jb, secao: Kb, u0: f(Lb), u1: f(Mb), y0: f(Nb), y1: f(Ob), w0: f(Pb), w1: f(Qb) };
Sb.comp = e(Math.max(Sb.u1 - Sb.u0, Sb.y1 - Sb.y0, Sb.w1 - Sb.w0));
if (Rb) for (var Tb in Rb) if (Object.prototype.hasOwnProperty.call(Rb, Tb)) Sb[Tb] = Rb[Tb];
Ha.push(Sb); return Sb;
}
var Ma = ia.montante[0] + "x" + ia.montante[1], Na = "50x100", Oa = null;
l.concat([{ secao: m.secao, compra: m.compra }]).forEach(function (Ib) { if (Ib.secao[0] === ia.montante[0] && Ib.secao[1] === ia.montante[1]) Oa = Ib.compra; });
Na = Oa;
function Pa(Ib, Jb, Kb, Lb, Mb, Nb) { return La(Ib, "madeira", Ma, Jb, Kb, Lb, Mb, ra, sa, Nb); }
function Qa(Ib, Jb, Kb) { return La("bloco", "madeira", Ma, Ib, Jb, Kb - ua / 2, Kb + ua / 2, ra, sa, { aoLado: "bloco" }); }
function Ra(Ib, Jb) { Ja.push({ u0: Ib, u1: Jb }); }
var Sa = [], Ta = [];
var Ua = [{ u0: 0, u1: ja }];
za.forEach(function (Ib) {
if (!Ib.porta) return;
var Jb = [];
Ua.forEach(function (Kb) {
if (Ib.x1 <= Kb.u0 + 1e-9 || Ib.x0 >= Kb.u1 - 1e-9) { Jb.push(Kb); return; }
if (Ib.x0 > Kb.u0 + 1e-9) Jb.push({ u0: Kb.u0, u1: Ib.x0 });
if (Ib.x1 < Kb.u1 - 1e-9) Jb.push({ u0: Ib.x1, u1: Kb.u1 });
});
Ua = Jb;
});
Ua.forEach(function (Ib) { if (Ib.u1 - Ib.u0 > 0.02) La("guia-inferior", "madeira", Ma, Ib.u0, Ib.u1, 0, ua, ra, sa, { compra: Na }); });
function Va(Ib, Jb) {
var Kb = Jb ? 0 : ja, Lb = Jb ? 1 : -1;
function Mb(Sb, Tb) { var Ub = Kb + Lb * Sb, Vb = Kb + Lb * Tb; return [Math.min(Ub, Vb), Math.max(Ub, Vb)]; }
var Nb;
if (Ib !== "L") { Nb = Mb(0, pa); Pa("montante-extremo", Nb[0], Nb[1], ua, va, { compra: Na }); Ra(Nb[0], Nb[1]); Ta.push([Nb[0], Nb[1]]); return; }
if (ia.canto === "bloco") {
Nb = Mb(0, pa); Pa("montante-canto", Nb[0], Nb[1], ua, va, { compra: Na });
Nb = Mb(2 * pa, 3 * pa); Pa("montante-canto", Nb[0], Nb[1], ua, va, { compra: Na });
var Ob = Mb(pa, 2 * pa);
for (var Pb = ua + 0.3; Pb < va - ua; Pb += 0.6) Qa(Ob[0], Ob[1], Pb);
Ra(Math.min(Mb(0, 3 * pa)[0], Mb(0, 3 * pa)[1]), Math.max(Mb(0, 3 * pa)[0], Mb(0, 3 * pa)[1]));
Ta.push([Math.min(Mb(0, 3 * pa)[0], Mb(0, 3 * pa)[1]), Math.max(Mb(0, 3 * pa)[0], Mb(0, 3 * pa)[1])]);
} else {
for (var Qb = 0; Qb < 3; Qb++) { Nb = Mb(Qb * pa, (Qb + 1) * pa); Pa("montante-canto", Nb[0], Nb[1], ua, va, { compra: Na }); }
var Rb = Mb(0, 3 * pa); Ra(Rb[0], Rb[1]); Ta.push([Rb[0], Rb[1]]);
}
}
Va(Da, true); Va(Ea, false);
var Wa = [];
if (oa) for (var Xa = ia.osbModulo[0] / 1000; Xa < ja - 1e-6; Xa += ia.osbModulo[0] / 1000) Wa.push(Xa);
Fa.forEach(function (Ib) {
var Jb = Ib.u - Ib.larg / 2 - pa, Kb = Ib.u - Ib.larg / 2, Lb = Ib.u + Ib.larg / 2, Mb = Ib.u + Ib.larg / 2 + pa;
if (Jb < 0 || Mb > ja) { la.push("Encontro em " + j(Ib.u) + " m: a parede que chega fica rente à ponta — o montante de encontro foi dispensado (a ponta já tem o seu)."); return; }
Pa("montante-encontro", Jb, Kb, ua, va, { compra: Na });
Pa("montante-encontro", Lb, Mb, ua, va, { compra: Na });
var Nb = null; Wa.forEach(function (Qb) { if (Qb >= Kb - 1e-6 && Qb <= Lb + 1e-6) Nb = Qb; });
if (Nb != null) {
var Ob = Nb - pa / 2; if (Lb - Kb >= pa) { if (Ob < Kb) Ob = Kb; if (Ob + pa > Lb) Ob = Lb - pa; }
Pa("montante-encontro", Ob, Ob + pa, ua, va, { compra: Na, junta: true });
} else for (var Pb = ua + 0.3; Pb < va - ua; Pb += ia.espBlocoEncontro / 1000) Qa(Kb, Lb, Pb);
Ra(Jb, Mb);
});
Ga.forEach(function (Ib) {
var Jb = Ib.u0 - pa, Kb = Ib.u1 + pa;
if (Jb >= 0) Pa("montante-encontro", Jb, Ib.u0, ua, va, { compra: Na });
if (Kb <= ja) Pa("montante-encontro", Ib.u1, Kb, ua, va, { compra: Na });
Ra(Math.max(0, Jb), Math.min(ja, Kb));
});
var Ya = [];
za.forEach(function (Ib) {
var Jb = Ib.x1 - Ib.x0, Kb = p(Jb);
var Lb = Ib.reiEsq ? Ib.x0 - pa : Ib.x0 - 2 * pa, Mb = Ib.reiDir ? Ib.x1 + pa : Ib.x1 + 2 * pa;
if (Lb < -1e-6 || Mb > ja + 1e-6) la.push("Vão " + Ib.id + ": as ombreiras não cabem entre a ponta e o vão (" + j(Math.max(0, Ib.x0) * 1000, 0) + " mm) — conferir a posição do vão.");
if (Kb.foraTabela) la.push("Vão " + Ib.id + " de " + j(Jb) + " m: acima de 3,00 m a tabela de vergas não vale — verga a CALCULAR (NBR 7190-1:2022 / Diretriz SINAT nº 005).");
var Nb = Kb.secao[1] / 1000, Ob = Ib.y1, Pb = Ib.y1 + Nb;
if (Pb > va + 1e-6) {
la.push("Vão " + Ib.id + ": a verga (" + Kb.secao[0] + "×" + Kb.secao[1] + ") não cabe acima do vão sob as guias (" + j(va - Ib.y1) + " m livres) — baixar o vão ou calcular a verga.");
Pb = Math.max(Ob, va);
}
if (!Ib.reiEsq) Pa("ombreira-rei", Math.max(0, Ib.x0 - 2 * pa), Math.max(0, Ib.x0 - pa), ua, va, { vao: Ib.id, compra: Na });
else { Pa("ombreira-rei", Ib.reiComum - pa / 2, Ib.reiComum + pa / 2, ua, va, { vao: Ib.id, compra: Na, comum: true }); Ra(Ib.reiComum - pa / 2, Ib.reiComum + pa / 2); }
if (!Ib.reiDir) Pa("ombreira-rei", Math.min(ja, Ib.x1 + pa), Math.min(ja, Ib.x1 + 2 * pa), ua, va, { vao: Ib.id, compra: Na });
Pa("ombreira-jack", Math.max(0, Ib.x0 - pa), Ib.x0, ua, Ib.y1, { vao: Ib.id, compra: Na });
Pa("ombreira-jack", Ib.x1, Math.min(ja, Ib.x1 + pa), ua, Ib.y1, { vao: Ib.id, compra: Na });
Ra(Math.max(0, Lb), Math.min(ja, Mb));
var Qb = Math.max(0, Ib.x0 - pa), Rb = Math.min(ja, Ib.x1 + pa), Sb = Kb.secao[0] + "x" + Kb.secao[1];
var Tb = qa >= 2 * pa + 0.004;
if (Pb - Ob > 0.02) {
if (Tb) {
La("verga", "madeira", Sb, Qb, Rb, Ob, Pb, ra, ra + pa, { vao: Ib.id, compra: Kb.compra, lado: "a" });
La("verga", "madeira", Sb, Qb, Rb, Ob, Pb, sa - pa, sa, { vao: Ib.id, compra: Kb.compra, lado: "b" });
if (qa - 2 * pa > 0.003) La("espacador-verga", "espacador", "OSB/compensado " + g(qa - 2 * pa) + " mm", Qb, Rb, Ob, Pb, ra + pa, sa - pa, { vao: Ib.id });
} else {
La("verga", "madeira", Sb, Qb, Rb, Ob, Pb, ra, ra + pa, { vao: Ib.id, compra: Kb.compra, lado: "unica" });
}
Ya.push({ vao: Ib.id, vaoLivre: e(Jb), secao: Kb.secao.slice(), secaoCompra: Kb.compra, pecas: Tb ? 2 : 1, foraTabela: Kb.foraTabela });
}
Ib._hdrTopo = Pb;
if (!Ib.porta) {
La("peitoril", "madeira", Ma, Ib.x0, Ib.x1, Ib.y0 - ua, Ib.y0, ra, sa, { vao: Ib.id, compra: Na });
}
});
var Za = ia.espac / 1000, _a = [];
for (var $a = 1; $a * Za < ja; $a++) {
var ab = $a * Za, bb = ab - pa / 2, cb = ab + pa / 2;
if (cb > ja + 1e-6) break;
var db = null;
za.forEach(function (Ib) { if (bb >= Ib.x0 - 1e-6 && cb <= Ib.x1 + 1e-6) db = Ib; });
if (db) {
var eb = db;
if (va - eb._hdrTopo > 0.02) Pa("cripple-superior", bb, cb, eb._hdrTopo, va, { vao: eb.id, compra: Na });
if (!eb.porta && eb.y0 - ua - ua > 0.02) Pa("cripple-inferior", bb, cb, ua, eb.y0 - ua, { vao: eb.id, compra: Na });
continue;
}
var fb = false;
Ja.forEach(function (Ib) { if (bb < Ib.u1 - 1e-6 && cb > Ib.u0 + 1e-6) fb = true; });
if (fb) continue;
_a.push(ab);
Pa("montante", bb, cb, ua, va, { compra: Na });
}
(function () {
var Ib = ia.guiaCompMax / 1000, Jb = [];
Ha.forEach(function (Nb) { if (Nb.grupo === "madeira" && /^(montante|ombreira)/.test(Nb.tipo) && Nb.y1 - Nb.y0 > 0.5 * wa) Jb.push((Nb.u0 + Nb.u1) / 2); });
Jb = Jb.filter(function (Nb, Ob, Pb) { return Pb.indexOf(Nb) === Ob; }).sort(function (Nb, Ob) { return Nb - Ob; });
function Kb(Nb) {
var Ob = [], Pb = 0, Qb = 0;
while (ja - Pb > Ib + 1e-9 && Qb++ < 50) {
var Rb = Jb.filter(function (Tb) { return Tb > Pb + 0.2 && Tb - Pb <= Ib + 1e-9 && Nb.every(function (Ub) { return Math.abs(Ub - Tb) >= ia.espac / 1000 - 1e-6; }); });
if (!Rb.length) Rb = Jb.filter(function (Tb) { return Tb > Pb + 0.2 && Tb - Pb <= Ib + 1e-9; });
var Sb = Rb.length ? Rb[Rb.length - 1] : Math.min(Pb + Ib, ja);
if (!Rb.length) la.push("Guia superior: sem montante para emendar a menos de " + j(Ib) + " m — emenda fora de montante em " + j(Sb) + " m.");
Ob.push(Sb); Pb = Sb;
}
return Ob;
}
var Lb = Kb([]), Mb = Kb(Lb);
[["guia-superior-1", ka - 2 * ua, ka - ua, Lb], ["guia-superior-2", ka - ua, ka, Mb]].forEach(function (Nb) {
var Ob = [0].concat(Nb[3]).concat([ja]);
for (var Pb = 0; Pb + 1 < Ob.length; Pb++) La(Nb[0], "madeira", Ma, Ob[Pb], Ob[Pb + 1], Nb[1], Nb[2], ra, sa, { compra: Na, emenda: Pb > 0 });
});
})();
for (var gb = Ha.length - 1; gb >= 0; gb--) {
var hb = Ha[gb];
if (hb.tipo === "ombreira-rei" || hb.tipo === "ombreira-jack") {
Ta.forEach(function (Ib) {
if (hb.u0 < Ib[1] - 1e-6 && hb.u1 > Ib[0] + 1e-6) { if (hb.u0 >= Ib[0] - 1e-6) hb.u0 = Ib[1]; else if (hb.u1 <= Ib[1] + 1e-6) hb.u1 = Ib[0]; }
});
}
if (hb.grupo === "madeira" && hb.u1 - hb.u0 < 0.005) Ha.splice(gb, 1);
}
var ib = [], jb = ia.blocoAlt / 1000;
if (ka > jb + 1e-6) {
var kb = h(ka / jb) - 1;
for (var lb = 1; lb <= kb; lb++) ib.push(f(ka * lb / (kb + 1)));
if (oa) {
var mb = ia.osbModulo[1] / 1000;
if (mb < ka - 0.05 && !ib.some(function (Ib) { return Math.abs(Ib - mb) < 0.10; })) ib.push(mb);
}
}
ib.forEach(function (Ib) {
var Jb = Ha.filter(function (Pb) { return Pb.grupo === "madeira" && /^(montante|ombreira|cripple)/.test(Pb.tipo) && Pb.y0 <= Ib - ua / 2 + 1e-6 && Pb.y1 >= Ib + ua / 2 - 1e-6; })
.sort(function (Pb, Qb) { return Pb.u0 - Qb.u0; });
for (var Kb = 0; Kb + 1 < Jb.length; Kb++) {
var Lb = Jb[Kb], Mb = Jb[Kb + 1], Nb = Mb.u0 - Lb.u1;
if (Nb < 0.02) continue;
if (Ha.some(function (Pb) { return Pb.tipo === "bloco" && Pb.u0 >= Lb.u1 - 1e-6 && Pb.u1 <= Mb.u0 + 1e-6; })) continue;
var Ob = za.some(function (Pb) { return Lb.u1 >= Pb.x0 - 1e-6 && Mb.u0 <= Pb.x1 + 1e-6 && Ib >= Pb.y0 - 1e-6 && Ib <= Pb._hdrTopo + 1e-6; });
if (Ob) continue;
La("bloqueador", "madeira", Ma, Lb.u1, Mb.u0, Ib - ua / 2, Ib + ua / 2, ra, sa, { compra: Na });
}
});
var nb = { chapas: 0, area: 0, e: oa ? oa.e * 1000 : null, pecas: 0 }, ob = [], pb = [];
if (oa) {
var qb = ia.osbModulo[0] / 1000, rb = ia.osbModulo[1] / 1000, sb = za.map(function (Ib) { return { u0: Ib.x0, u1: Ib.x1, y0: Ib.y0, y1: Ib.y1 }; });
for (var tb = 0; tb < ka - 1e-6; tb += rb) {
for (var ub = 0; ub < ja - 1e-6; ub += qb) {
var vb = { u0: ub, u1: Math.min(ja, ub + qb), y0: tb, y1: Math.min(ka, tb + rb) };
var wb = s(vb, sb);
if (!wb.length) continue;
nb.chapas++;
wb.forEach(function (Ib) {
nb.area += (Ib.u1 - Ib.u0) * (Ib.y1 - Ib.y0); nb.pecas++;
pb.push(Ib);
La("osb", "osb", "OSB " + j(oa.e * 1000, 1) + " mm", Ib.u0, Ib.u1, Ib.y0, Ib.y1, oa.w0, oa.w1, { modulo: g(ub) + "x" + g(tb) });
});
}
}
for (var xb = qb; xb < ja - 1e-6; xb += qb) {
var yb = pb.some(function (Ib) { return Math.abs(Ib.u1 - xb) < 1e-6 || Math.abs(Ib.u0 - xb) < 1e-6; });
if (!yb) continue;
var zb = Ha.some(function (Ib) { return Ib.grupo === "madeira" && /^(montante|ombreira|cripple)/.test(Ib.tipo) && Ib.u0 - 1e-6 <= xb && Ib.u1 + 1e-6 >= xb && Math.abs((Ib.u0 + Ib.u1) / 2 - xb) < pa / 2 + 1e-6; });
ob.push({ u: e(xb), apoio: zb });
if (!zb) la.push("Junta do OSB em " + j(xb) + " m cai fora de um montante (espaçamento de " + ia.espac + " mm não divide 1,20 m) — mudar o espaçamento ou a ponta de origem.");
}
nb.area = e(nb.area);
}
var Ab = b(ha.deslocU, 0);
if (ta) {
Ha.forEach(function (Ib) { var Jb = ja - Ib.u1, Kb = ja - Ib.u0; Ib.u0 = f(Jb); Ib.u1 = f(Kb); });
ob.forEach(function (Ib) { Ib.u = e(ja - Ib.u); });
za.forEach(function (Ib) { var Jb = ja - Ib.x1, Kb = ja - Ib.x0; Ib.x0 = Jb; Ib.x1 = Kb; });
}
Ha.forEach(function (Ib) { if (Ab) { Ib.u0 = f(Ib.u0 + Ab); Ib.u1 = f(Ib.u1 + Ab); } });
if (ha.corte) {
var Bb = ha.corte.ini, Cb = ha.corte.fim;
for (var Db = Ha.length - 1; Db >= 0; Db--) {
var Eb = Ha[Db];
if (Bb) Eb.u0 = f(Math.max(Eb.u0, Bb.c0 + Bb.c1 * Eb.w0, Bb.c0 + Bb.c1 * Eb.w1));
if (Cb) Eb.u1 = f(Math.min(Eb.u1, Cb.c0 + Cb.c1 * Eb.w0, Cb.c0 + Cb.c1 * Eb.w1));
if (Eb.u1 - Eb.u0 < 0.005) Ha.splice(Db, 1);
}
}
ob.forEach(function (Ib) { if (Ab) Ib.u = e(Ib.u + Ab); });
var Fb = null;
if (c(ha.topo).length) {
Fb = C({ topo: t(ha.topo), pecas: Ha, add: La, avisos: la, guia: ua, guiaInf: ua, yTopoMont: va, P: ia, wn0: ra, wn1: sa, SEC_MONT: Ma, COMPRA_MONT: Na, osb: nb,
vaosOk: za.map(function (Ib) { return { id: Ib.id, x0: Ib.x0 + Ab, x1: Ib.x1 + Ab, y0: Ib.y0, y1: Ib.y1, _hdrTopo: Ib._hdrTopo }; }) });
}
Ha.forEach(function (Ib) { if (Ib.pol) return; Ib.comp = e(Math.max(Ib.u1 - Ib.u0, Ib.y1 - Ib.y0, Ib.w1 - Ib.w0)); Ib.vol = f((Ib.u1 - Ib.u0) * (Ib.y1 - Ib.y0) * (Ib.w1 - Ib.w0)); });
var Gb = { ok: true, id: String(ha.id), L: ja, H: ka, t: b(ha.t, 0), params: ia, b: pa, d: qa, wn0: ra, wn1: sa, deslocU: Ab,
pecas: Ha, juntasOsb: ob, vergas: Ya, osb: nb, avisos: la, vergasNota: n,
vaos: za.map(function (Ib) { return { id: Ib.id, x0: Ib.x0 + Ab, x1: Ib.x1 + Ab, y0: Ib.y0, y1: Ib.y1, porta: Ib.porta }; }),
camadas: ma, inverterFaces: !!ha.inverterFaces, pontas: { ini: Ba, fim: Ca } };
if (Fb) {
var Hb = 0; c(ha.topo).forEach(function (Ib) { var Jb = Math.max(Ib.u0, Ab), Kb = Math.min(Ib.u1, Ab + ja); if (Kb > Jb) Hb += (Kb - Jb) * (Ib.a + Ib.b * (Jb + Kb) / 2); });
Fb.areaBruta = e(Hb); Fb.topo = c(ha.topo).map(function (Ib) { return { u0: Ib.u0, u1: Ib.u1, a: Ib.a, b: Ib.b }; });
Gb.empena = Fb;
}
Gb.contagem = E(Ha);
Gb.q = G(Gb, ha);
return Gb;
}
function E(ha) {
var ia = {};
ha.forEach(function (ka) { ia[ka.tipo] = (ia[ka.tipo] || 0) + 1; });
var ja = 0; Object.keys(ia).forEach(function (ka) { if (/^(montante|ombreira|cripple)/.test(ka)) ja += ia[ka]; });
ia._montantesTotal = ja;
ia._montantesGrade = (ia.montante || 0);
return ia;
}
function F(ha) {
var ia = ha.params, ja = ha.L, ka = ha.deslocU, la = c(ha.vaos).filter(function (ua) { return ua.porta; }), ma = [], na = [], oa;
la.forEach(function (ua) { na.push(Math.max(0.05, ua.x0 - ka - 0.15)); na.push(Math.min(ja - 0.05, ua.x1 - ka + 0.15)); });
var pa = []; la.forEach(function (ua) { pa.push(ua.x0 - ka, ua.x1 - ka); });
var qa = Math.max(0.30, ia.espChumbador / 2000), ra = Math.max(2, h(ja / (ia.espChumbador / 1000)) + 1), sa = ja / (ra - 1);
for (oa = 0; oa < ra; oa++) {
var ta = oa * sa;
if (la.some(function (ua) { return ta > ua.x0 - ka - 0.02 && ta < ua.x1 - ka + 0.02; })) continue;
if (na.some(function (ua) { return Math.abs(ua - ta) < qa - 1e-9; })) continue;
if (pa.some(function (ua) { return Math.abs(ua - ta) < 0.10 - 1e-9; })) continue;
ma.push(ta);
}
return ma.concat(na).sort(function (ua, va) { return ua - va; });
}
function G(ha, ia) {
var ja = ha.params, ka = ha.L, la = ha.H, ma = {}, na;
var oa = ha.vaos, pa = 0, qa = 0;
oa.forEach(function (La) { pa += (La.x1 - La.x0) * (La.y1 - La.y0); qa += 2 * ((La.x1 - La.x0) + (La.y1 - La.y0)); });
var ra = ha.empena ? ha.empena.areaBruta : ka * la;
var sa = Math.max(0, ra - pa);
ma.areaBruta = e(ra); ma.areaVaos = e(pa); ma.areaLiquida = e(sa); ma.perimetroVaos = e(qa);
var ta = {};
ha.pecas.forEach(function (La) {
if (La.grupo !== "madeira") return;
var Ma = La.secao + "|" + (La.compra || "");
var Na = ta[Ma] || (ta[Ma] = { secao: La.secao, compra: La.compra || null, n: 0, comp: 0, vol: 0 });
Na.n++; Na.comp += La.comp; Na.vol += La.vol;
});
ma.madeira = Object.keys(ta).map(function (La) { var Ma = ta[La]; return { secao: Ma.secao, compra: Ma.compra, n: Ma.n, comp_m: e(Ma.comp), vol_m3: f(Ma.vol) }; })
.sort(function (La, Ma) { return La.secao < Ma.secao ? -1 : 1; });
var ua = ha.pecas.filter(function (La) { return La.grupo === "madeira" && /^(montante|ombreira|cripple)/.test(La.tipo); });
ma.pregoMontante = ua.length * 2 * ja.pregosPorExtremidade;
ma.pregoGuiaSup = h(ka / (ja.espPregoGuiaSup / 1000)) + 1;
if (ha.empena) {
var va = 0, wa = 0; ha.pecas.forEach(function (La) { if (La.tipo === "guia-superior-1") { va += La.comp; wa++; } });
ma.pregoGuiaSup = h(va / (ja.espPregoGuiaSup / 1000)) + wa;
}
var xa = 0; ha.pecas.forEach(function (La) { if (La.tipo === "verga") xa += 2 * (h((La.u1 - La.u0) / (ja.espPregoVerga / 1000)) + 1); });
ma.pregoVerga = xa;
var ya = 0, za = 0;
ha.pecas.forEach(function (La) {
if (La.tipo !== "osb") return;
var Ma = La.pol ? v(La.pol) : 2 * ((La.u1 - La.u0) + (La.y1 - La.y0));
ya += h(Ma / (ja.espOsbBorda / 1000));
var Na = 0;
ua.forEach(function (Oa) { var Pa = (Oa.u0 + Oa.u1) / 2; if (Pa > La.u0 + ha.b / 2 + 1e-6 && Pa < La.u1 - ha.b / 2 - 1e-6 && Oa.y0 < La.y1 && Oa.y1 > La.y0) Na += Math.min(Oa.y1, La.y1) - Math.max(Oa.y0, La.y0); });
za += h(Na / (ja.espOsbCampo / 1000));
});
ma.osbBorda = ya; ma.osbCampo = za; ma.osbFixacoes = ya + za;
var Aa = oa.filter(function (La) { return La.porta; });
ma.chumbadores = F(ha).length;
function Ba(La) { return La === "L" || La === "Lb" ? 0.5 : (La === "T" ? 0 : 1); }
ma.holdDown = Ba(ha.pontas.ini) + Ba(ha.pontas.fim);
var Ca = [];
ha.camadas.forEach(function (La) {
if (La.face === "nucleo") return;
Ca.push({ id: La.id, rotulo: La.rotulo, e_mm: e(La.e * 1000), area_m2: e(sa) });
});
ma.camadas = Ca;
var Da = function (La) { return ha.camadas.some(function (Ma) { return La.test(Ma.id); }); };
ma.membrana_m2 = Da(/^membrana/) ? e(sa * (1 + ja.sobreposicaoMembrana)) : 0;
ma.la_m2 = e(sa);
var Ea = ha.camadas.filter(function (La) { return /gesso/.test(La.id); });
ma.gessoCamadas = Ea.length;
var Fa = 0, Ga = la - 3 * ha.b, Ha = 0;
function Ia(La) { return La.pol ? (La.comp + (La.compMin != null ? La.compMin : La.comp)) / 2 : La.y1 - La.y0; }
ua.forEach(function (La) { if (La.tipo === "montante-canto") { Ga = Ia(La); return; } Fa += Ia(La); });
if (ha.pontas.ini === "L") Ha++;
if (ha.pontas.fim === "L") Ha++;
Fa += Ha * Ga;
var Ja = 0; Aa.forEach(function (La) { Ja += La.x1 - La.x0; });
var Ka = h(Math.max(0, ka - Ja) / (ja.espParafusoGesso / 1000)) + h(ka / (ja.espParafusoGesso / 1000));
ma.parafusoGessoPorCamada = h(Fa / (ja.espParafusoGesso / 1000)) + Ka;
ma.parafusoGesso = Ea.length * ma.parafusoGessoPorCamada;
ma.fitaVaos_m = e(qa); ma.selanteVaos_m = e(qa); ma.espumaVaos_m = e(qa);
ma.blocos = (ha.contagem.bloco || 0) + (ha.contagem.bloqueador || 0);
return ma;
}
function H(ha) { return !!(ha && ha.tipo === "parede" && ha.tipoParede && ha.tipoParede.wf && c(ha.tipoParede.camadas).length); }
function I(ha, ia) {
var ja = ia ? ha.fim : ha.ini, ka = ia ? ha.faceFim : ha.faceIni;
if (!ja || !isFinite(Number(ja.c0))) return "livre";
if (!ka || !isFinite(Number(ka.c0))) return "T";
var la = ia ? Number(ja.c0) - Number(ka.c0) : Number(ka.c0) - Number(ja.c0);
if (Math.abs(la) < 1e-4) return "L";
return la > 0 ? "L" : "Lb";
}
function J(ha, ia, ja) {
var ka = c(ha && ha.topo); if (!ka.length) return null;
var la = b(ha.comprimento, 0), ma = b(ha.cy, 0) - b(ha.altura, 0) / 2, na = [], oa = false;
ka.forEach(function (qa) {
var ra = b(qa.u0, -1e9) + la / 2, sa = b(qa.u1, 1e9) + la / 2, ta = b(qa.b, 0);
if (sa <= ia + 1e-6 || ra >= ja - 1e-6) return;
ra = Math.max(ra, ia); sa = Math.min(sa, ja);
if (!(sa - ra > 1e-6)) return;
if (Math.abs(ta) > 1e-4) oa = true;
na.push({ u0: f(ra), u1: f(sa), a: f(b(qa.a, 0) - ta * la / 2 - ma), b: f(ta) });
});
if (!oa || !na.length) return null;
na.sort(function (qa, ra) { return qa.u0 - ra.u0; });
na[0].u0 = f(Math.min(na[0].u0, ia)); na[na.length - 1].u1 = f(Math.max(na[na.length - 1].u1, ja));
var pa = 0;
na.forEach(function (qa) { [qa.u0, qa.u1].forEach(function (ra) { var sa = qa.a + qa.b * ra; if (sa > pa) pa = sa; }); });
return { segs: na, hMax: f(pa) };
}
function K(ha, ia) {
if (!H(ha)) return null;
var ja = b(ha.comprimento, 0), ka = ha.uniao || {};
var la = ka.ini && isFinite(Number(ka.ini.c0)) ? Number(ka.ini.c0) + ja / 2 : 0;
var ma = ka.fim && isFinite(Number(ka.fim.c0)) ? Number(ka.fim.c0) + ja / 2 : ja;
if (!(ma - la > 0.15)) { la = 0; ma = ja; }
var na = ma - la;
var oa = J(ha, la, ma);
return {
id: String(ha.id), L: na, H: oa ? oa.hMax : b(ha.altura, 0), t: b(ha.espessura, 0), deslocU: la, topo: oa ? oa.segs : null,
vaos: c(ia).map(function (pa) { return { id: pa.id, x0: b(pa.x0, 0) + ja / 2 - la, x1: b(pa.x1, 0) + ja / 2 - la, y0: b(pa.y0, 0), y1: b(pa.y1, 0) }; }),
encontros: c(ka.abut).map(function (pa) { return { u: (b(pa.u0, 0) + b(pa.u1, 0)) / 2 + ja / 2 - la, larg: Math.abs(b(pa.u1, 0) - b(pa.u0, 0)) }; }),
vazios: c(ka.cruz).filter(function (pa) { return pa && pa.a && pa.b; }).map(function (pa) { return { u0: b(pa.a.c0, 0) + ja / 2 - la, u1: b(pa.b.c0, 0) + ja / 2 - la }; }),
pontas: { ini: I(ka, false), fim: I(ka, true) },
corte: { ini: ka.ini && isFinite(Number(ka.ini.c0)) ? { c0: Number(ka.ini.c0) + ja / 2, c1: b(ka.ini.c1, 0) } : null, fim: ka.fim && isFinite(Number(ka.fim.c0)) ? { c0: Number(ka.fim.c0) + ja / 2, c1: b(ka.fim.c1, 0) } : null },
wf: ha.tipoParede.wf, wfInst: ha.wf || null, camadas: ha.tipoParede.camadas, inverterFaces: !!ha.inverterFaces
};
}
function L(ha) {
function ia(ja) { return typeof ja === "number" ? e(ja) : ja; }
return JSON.stringify([ia(ha.L), ia(ha.H), ia(ha.t), ia(ha.deslocU), ha.wf, ha.wfInst, c(ha.camadas).map(function (ja) { return [ja.id, ia(ja.e)]; }),
c(ha.vaos).map(function (ja) { return [ja.id, ia(ja.x0), ia(ja.x1), ia(ja.y0), ia(ja.y1)]; }),
c(ha.encontros).map(function (ja) { return [ia(ja.u), ia(ja.larg)]; }), c(ha.vazios).map(function (ja) { return [ia(ja.u0), ia(ja.u1)]; }), ha.pontas, ha.corte || null, !!ha.inverterFaces, ha.topo ? ha.topo.map(function (ja) { return [ia(ja.u0), ia(ja.u1), ia(ja.a), ia(ja.b)]; }) : null]);
}
var M = {}, N = 0, O = { gerados: 0, reaproveitados: 0 };
function P() { M = {}; N = 0; }
function Q(ha, ia) {
var ja = K(ha, ia); if (!ja) return null;
var ka = { id: ja.id, L: ja.L, H: ja.H, t: ja.t, deslocU: ja.deslocU, vaos: ja.vaos, encontros: ja.encontros, vazios: ja.vazios, pontas: ja.pontas,
wf: R(ja.wf, ja.wfInst), camadas: ja.camadas, inverterFaces: ja.inverterFaces, corte: ja.corte, topo: ja.topo };
var la = L({ L: ja.L, H: ja.H, t: ja.t, deslocU: ja.deslocU, wf: ka.wf, wfInst: null, camadas: ja.camadas, vaos: ja.vaos, encontros: ja.encontros, vazios: ja.vazios, pontas: ja.pontas, corte: ja.corte, inverterFaces: ja.inverterFaces, topo: ja.topo });
var ma = M[ja.id];
var na = { cx: b(ha.cx, 0), cy: b(ha.cy, 0), cz: b(ha.cz, 0), rotY: b(ha.rotY, 0), comprimento: b(ha.comprimento, 0), altura: b(ha.altura, 0), inverterFaces: !!ha.inverterFaces };
if (ma && ma.chave === la) { O.reaproveitados++; ma.res.parede = na; return ma.res; }
var oa = D(ka); oa.chave = la; oa.parede = na;
if (!ma) { N++; if (N > 4000) { P(); N = 1; } }
M[ja.id] = { chave: la, res: oa }; O.gerados++;
return oa;
}
function R(ha, ia) { return o(ha, ia); }
function S() { return { gerados: O.gerados, reaproveitados: O.reaproveitados, emCache: N }; }
function T(ha, ia, ja) {
var ka = Math.cos(b(ha.rotY, 0)), la = Math.sin(b(ha.rotY, 0)), ma = b(ha.comprimento, ia.L);
var na = (ja.u0 + ja.u1) / 2 - ma / 2, oa = (ja.w0 + ja.w1) / 2 * (ia.inverterFaces || ha.inverterFaces ? -1 : 1);
return { x: f(b(ha.cx, 0) + na * ka + oa * la), y: f(b(ha.cy, 0) - b(ha.altura, ia.H) / 2 + (ja.y0 + ja.y1) / 2),
z: f(b(ha.cz, 0) - na * la + oa * ka), rotY: b(ha.rotY, 0), comp: f(ja.u1 - ja.u0), alt: f(ja.y1 - ja.y0), esp: f(ja.w1 - ja.w0) };
}
function U(ha) {
var ia = [], ja = ha.length, ka, la = 0;
for (ka = 0; ka < ja; ka++) { var ma = ha[ka], na = ha[(ka + 1) % ja]; la += ma[0] * na[1] - na[0] * ma[1]; }
var oa = []; for (ka = 0; ka < ja; ka++) oa.push(la >= 0 ? ka : ja - 1 - ka);
var pa = 0;
function qa(Ca, Da, Ea) { return (Da[0] - Ca[0]) * (Ea[1] - Ca[1]) - (Da[1] - Ca[1]) * (Ea[0] - Ca[0]); }
while (oa.length > 3 && pa++ < 500) {
var ra = false;
for (ka = 0; ka < oa.length; ka++) {
var sa = oa[(ka + oa.length - 1) % oa.length], ta = oa[ka], ua = oa[(ka + 1) % oa.length], va = ha[sa], wa = ha[ta], xa = ha[ua];
if (qa(va, wa, xa) <= 1e-12) continue;
var ya = false, za;
for (za = 0; za < oa.length; za++) { var Aa = oa[za]; if (Aa === sa || Aa === ta || Aa === ua) continue; var Ba = ha[Aa]; if (qa(va, wa, Ba) >= -1e-12 && qa(wa, xa, Ba) >= -1e-12 && qa(xa, va, Ba) >= -1e-12) { ya = true; break; } }
if (ya) continue;
ia.push([sa, ta, ua]); oa.splice(ka, 1); ra = true; break;
}
if (!ra) break;
}
if (oa.length === 3) ia.push([oa[0], oa[1], oa[2]]);
return ia;
}
function V(ha, ia, ja, ka) {
if (!ja || !ja.pol) return null;
ka = b(ka, 0);
var la = Math.cos(b(ha.rotY, 0)), ma = Math.sin(b(ha.rotY, 0)), na = b(ha.comprimento, ia.L), oa = (ia.inverterFaces || ha.inverterFaces ? -1 : 1);
var pa = b(ha.cy, 0) - b(ha.altura, ia.H) / 2, qa = [], ra = ja.pol, sa = U(ra), ta = ja.w0 + ka, ua = ja.w1 - ka;
if (!(ua > ta)) { ta = ja.w0; ua = ja.w1; }
function va(xa, ya, za) { var Aa = xa - na / 2, Ba = za * oa; return [b(ha.cx, 0) + Aa * la + Ba * ma, pa + ya, b(ha.cz, 0) - Aa * ma + Ba * la]; }
function wa(xa, ya, za) { if (oa < 0) qa.push(xa[0], xa[1], xa[2], za[0], za[1], za[2], ya[0], ya[1], ya[2]); else qa.push(xa[0], xa[1], xa[2], ya[0], ya[1], ya[2], za[0], za[1], za[2]); }
sa.forEach(function (xa) {
var ya = va(ra[xa[0]][0], ra[xa[0]][1], ta), za = va(ra[xa[1]][0], ra[xa[1]][1], ta), Aa = va(ra[xa[2]][0], ra[xa[2]][1], ta);
var Ba = va(ra[xa[0]][0], ra[xa[0]][1], ua), Ca = va(ra[xa[1]][0], ra[xa[1]][1], ua), Da = va(ra[xa[2]][0], ra[xa[2]][1], ua);
wa(ya, Aa, za); wa(Ba, Ca, Da);
});
ra.forEach(function (xa, ya) {
var za = ra[(ya + 1) % ra.length], Aa = va(xa[0], xa[1], ta), Ba = va(za[0], za[1], ta), Ca = va(xa[0], xa[1], ua), Da = va(za[0], za[1], ua);
wa(Aa, Ba, Da); wa(Aa, Da, Ca);
});
return { pos: qa };
}
function W(ha, ia, ja) {
var ka = Q(ha, ia); if (!ka || !ka.ok) return null;
var la = ka.parede, ma = la.cy - la.altura / 2, na = ja - ma;
if (na < 0 || na > Math.max(la.altura, ka.H)) return null;
var oa = Math.cos(la.rotY), pa = Math.sin(la.rotY), qa = la.comprimento, ra = la.inverterFaces ? -1 : 1;
function sa(Ja, Ka) { return [e(la.cx + (Ja - qa / 2) * oa + ra * Ka * pa), e(la.cz - (Ja - qa / 2) * pa + ra * Ka * oa)]; }
var ta = ka.deslocU, ua = ka.L, va = ta, wa = ta + ua;
var xa = ka.vaos.filter(function (Ja) { return na > Ja.y0 + 1e-6 && na < Ja.y1 - 1e-6; }).sort(function (Ja, Ka) { return Ja.x0 - Ka.x0; });
var ya = [], za = va;
xa.forEach(function (Ja) { if (Ja.x0 > za + 0.005) ya.push([za, Ja.x0]); za = Math.max(za, Ja.x1); });
if (wa > za + 0.005) ya.push([za, wa]);
var Aa = [];
ka.camadas.forEach(function (Ja) {
var Ka = Ja.e < 0.001 || Ja.hach === "membrana" || Ja.hach === "vapor";
ya.forEach(function (La) {
if (Ka) { var Ma = (Ja.w0 + Ja.w1) / 2; Aa.push({ k: "linha", hach: Ja.hach, camada: Ja.id, a: sa(La[0], Ma), b: sa(La[1], Ma) }); }
else Aa.push({ k: "camada", hach: Ja.hach, camada: Ja.id, rotulo: Ja.rotulo, e: Ja.e, pts: [sa(La[0], Ja.w0), sa(La[1], Ja.w0), sa(La[1], Ja.w1), sa(La[0], Ja.w1)] });
});
});
var Ba = [];
ka.pecas.forEach(function (Ja) {
if (Ja.grupo !== "madeira") return;
if (na < Ja.y0 - 1e-6 || na > Ja.y1 + 1e-6) return;
var Ka = Ja.u0, La = Ja.u1;
if (Ja.pol) { var Ma = A(Ja.pol, na); if (!Ma) return; Ka = Ma[0]; La = Ma[1]; }
Aa.push({ k: "montante", tipo: Ja.tipo, id: Ja.id, pts: [sa(Ka, Ja.w0), sa(La, Ja.w0), sa(La, Ja.w1), sa(Ka, Ja.w1)] });
if (/^montante/.test(Ja.tipo)) Ba.push((Ja.u0 + Ja.u1) / 2);
});
Ba.sort(function (Ja, Ka) { return Ja - Ka; });
var Ca = [], Da = ka.params.espac / 1000;
for (var Ea = 0; Ea + 1 < Ba.length; Ea++) {
var Fa = Ba[Ea + 1] - Ba[Ea];
if (Fa < 0.05 || Fa > Da * 1.5 + 1e-6) continue;
var Ga = (Ba[Ea] + Ba[Ea + 1]) / 2, Ha = ka.pontas.ini !== "livre", Ia = ka.pontas.fim !== "livre";
if ((Ha && Ga - va < 0.5) || (Ia && wa - Ga < 0.5)) continue;
Ca.push({ a: sa(Ba[Ea], 0), b: sa(Ba[Ea + 1], 0), texto: String(g(Fa)), u: (Ba[Ea] + Ba[Ea + 1]) / 2 });
}
return { id: ka.id, itens: Aa, cotas: Ca, n: [e(ra * pa), e(ra * oa)], metade: ka.t / 2, espac: ka.params.espac };
}
function X(ha, ia, ja, ka, la) {
var ma = { grupo: "Wood Frame", item: ha, un: ia, qtd: e(ja), sinapi: null, orcarAParte: true, obs: ka || null };
if (la) for (var na in la) if (Object.prototype.hasOwnProperty.call(la, na)) ma[na] = la[na];
return ma;
}
var Y = "sem composição SINAPI neste sistema: orçar à parte (código nunca inventado)";
var Z = "SINAPI 06/2026 (MG)";
var _ = {
madeira: { cod: "4006", un: "M3", desc: "MADEIRA SERRADA EM PINUS, MISTA OU EQUIVALENTE DA REGIAO - BRUTA" },
pregoMont: { cod: "39027", un: "KG", desc: "PREGO DE ACO POLIDO COM CABECA 19 X 36 (3 1/4 X 9)", aprox: true, d: 3.76, L: 82.55,
obs: "o prego do cálculo é 3,4 × 82,8 mm (EN 1995); o insumo mais próximo é o 19 × 36 (3 1/4 × 9: 3,76 × 82,55 mm) — peso por prego calculado da geometria desse insumo" },
pregoOsb: { cod: "5068", un: "KG", desc: "PREGO DE ACO POLIDO COM CABECA 17 X 21 (2 X 11)", aprox: true, d: 3.05, L: 50.8,
obs: "fixação do OSB: o insumo mais próximo do prego de 2 pol (3,05 × 50,8 mm) — bitola definitiva pelo cálculo/fornecedor" },
selante: { cod: "142", un: "310ML", desc: "SELANTE ELASTICO MONOCOMPONENTE A BASE DE POLIURETANO (PU) PARA JUNTAS DIVERSAS" },
espuma: { cod: "38124", un: "UN", desc: "ESPUMA EXPANSIVA DE POLIURETANO, APLICACAO MANUAL - 500 ML" },
gessoST: { cod: "39413", un: "M2", desc: "PLACA / CHAPA DE GESSO ACARTONADO, STANDARD (ST), COR BRANCA, E = 12,5 MM, 1200 X 2400 MM (L X C)" },
gessoRU: { cod: "39417", un: "M2", desc: "PLACA / CHAPA DE GESSO ACARTONADO, RESISTENTE A UMIDADE (RU), COR VERDE, E = 12,5 MM, 1200 X 2400 MM (L X C)" },
cimenticia: { cod: "11062", un: "M2", desc: "PLACA CIMENTICIA LISA E = 10 MM, DE 1,20 X *2,50* M (SEM AMIANTO)" },
la: { cod: "104725", un: "M2", desc: "INSTALAÇÃO DE ISOLAMENTO COM LÃ DE VIDRO EM PAREDE DRYWALL. AF_07/2023", obs: "composição de instalação em parede drywall; preço 0 na base MG 06/2026 (sem preço na UF)" }
};
var $ = {
osb: "a base tem só composições de tapume e de parede TEMPORÁRIA em OSB (105117…105134, 105118), não a chapa de OSB estrutural",
membrana: "a base não tem membrana hidrófuga/permeável ao vapor de parede (só subcobertura de telhado e camada separadora de piso)",
hold: "a base não tem hold-down; o chumbador zincado de 1/2 pol × 75 mm (11977) é curto para guia de 38 mm + ancoragem e o parabolt (13279) vem por kg: diâmetro e comprimento pelo cálculo/fornecedor",
fita: "a base não tem fita de vedação de esquadria (só fita de espuma 43727 e a aluminizada de subcobertura 42529, de outra função)",
paraf: "o único parafuso de gesso da base (39438, GN55) é para perfil metálico drywall, não para quadro de madeira",
madeiraSemSecao: "seção sem medida de compra no catálogo Nibra: cotar com o fornecedor"
};
var aa = {
perdaMadeira: 0.10, perdaPrego: 0.05, perdaSelante: 0.10, perdaEspuma: 0.10, perdaFita: 0.10, perdaMembrana: 0.10, perdaPlaca: 0.10,
selanteCordaoMm: [10, 6],
selanteCartuchoMl: 310,
espumaMPorLata: 10,
fitaRoloM: 25, membranaRoloM2: 75, parafusoCaixaUn: 1000, pregoCaixaKg: 18, placaM2: 2.88
};
function ba(ha) { var ia = {}, ja; for (ja in aa) ia[ja] = aa[ja]; if (ha && typeof ha === "object") for (ja in ha) if (ha[ja] != null) ia[ja] = ha[ja]; return ia; }
function ca(ha) { var ia = _[ha]; return ia ? { codigo: ia.cod, un: ia.un, descricao: ia.desc, base: Z, aproximado: !!ia.aprox, obs: ia.obs || null } : null; }
function da(ha) { var ia = _[ha]; return Math.PI / 4 * ia.d * ia.d * ia.L * 7.85e-6; }
function ea(ha, ia) {
if (ia && ia.vaos) return ia.vaos;
try {
var ja = a.BimEdit || (typeof require === "function" ? require("./bimedit.js") : null), ka = a.BIM;
var la = ia && ia.famAval ? ia.famAval : (ka && ka.familiaAvaliar ? function (ma, na, oa) { return ka.familiaAvaliar(ma, na, oa); } : null);
if (ja && ja.vaosDasParedes && la) return ja.vaosDasParedes(ha, la) || {};
} catch (ma) { }
return {};
}
function fa(ha, ia) {
ia = ia || {};
var ja = null;
var ka = [], la = [], ma = { paredes: 0 }, na = {}, oa = {}, pa = [];
var qa = [], ra = {}, sa = {}, ta = { osb: 0, osbArea: 0, pregoMontante: 0, pregoGuiaSup: 0, pregoVerga: 0, osbFix: 0, chumb: 0, hd: 0, membr: 0, la: 0, gessoParaf: 0, fita: 0, selante: 0, espuma: 0 }, ua = {};
c(ha && ha.caixas).forEach(function (_a) {
if (!H(_a)) return;
if (!ja) ja = ea(ha, ia);
var $a = ja[_a.id] ? ja[_a.id].aceitos : [];
var ab = Q(_a, $a); if (!ab || !ab.ok) { la.push("Wood Frame " + _a.id + ": " + (ab && ab.motivo ? ab.motivo : "quadro não gerado")); return; }
ma.paredes++;
ab.avisos.forEach(function (cb) { la.push("Parede " + _a.id + ": " + cb); });
var bb = ab.q; ra[ab.params.pregosPorExtremidade] = 1; sa[ab.params.espParafusoGesso] = 1;
bb.madeira.forEach(function (cb) {
var db = cb.secao + "|" + (cb.compra || ""), eb = na[db] || (na[db] = { secao: cb.secao, compra: cb.compra, n: 0, comp: 0, vol: 0, bruto: 0 });
eb.n += cb.n; eb.comp += cb.comp_m; eb.vol += cb.vol_m3;
});
ab.pecas.forEach(function (cb) {
if (cb.grupo !== "madeira") return;
var db = cb.secao + "|" + (cb.compra || ""), eb = na[db], fb = /^(\d+)x(\d+)$/.exec(String(cb.compra || ""));
if (eb) eb.bruto += fb ? (+fb[1] / 1000) * (+fb[2] / 1000) * cb.comp : cb.vol;
});
ta.osb += ab.osb.chapas; ta.osbArea += ab.osb.area; if (ab.osb.e) ua[ab.osb.e] = 1;
ta.pregoMontante += bb.pregoMontante; ta.pregoGuiaSup += bb.pregoGuiaSup; ta.pregoVerga += bb.pregoVerga; ta.osbFix += bb.osbFixacoes;
ta.chumb += bb.chumbadores; ta.hd += bb.holdDown; ta.membr += bb.membrana_m2; ta.la += bb.la_m2; ta.gessoParaf += bb.parafusoGesso;
ta.fita += bb.fitaVaos_m; ta.selante += bb.selanteVaos_m; ta.espuma += bb.espumaVaos_m;
bb.camadas.forEach(function (cb) { var db = oa[cb.id] || (oa[cb.id] = { rotulo: cb.rotulo, e: cb.e_mm, area: 0 }); db.area += cb.area_m2; });
if (ab.empena && c(ab.empena.interferencias).length) qa.push("parede " + _a.id + ", vão(s) " + ab.empena.interferencias.join(", "));
ab.vergas.forEach(function (cb) { if (cb.foraTabela) pa.push("verga do vão " + cb.vao + " da parede " + _a.id + " acima de 3,00 m"); });
});
if (!ma.paredes) return { itens: [], avisos: la, paredes: 0 };
var va = { woodframe: true }, wa = ba(ia.compra);
function xa(_a, $a, ab) {
_a.sinapi = ca($a); _a.orcarAParte = !_a.sinapi;
if (ab) _a.compra = ab;
return _a;
}
function ya(_a, $a, ab) {
_a.refSinapi = ca($a); _a.sinapi = null; _a.orcarAParte = false;
if (ab) _a.compra = ab;
return _a;
}
function za(_a, $a) { _a.motivoPendente = $a; _a.obs = (_a.obs ? _a.obs + "; " : "") + "SEM CÓDIGO NA BASE: " + $a; return _a; }
Object.keys(na).sort().forEach(function (_a) {
var $a = na[_a], ab = X("Madeira serrada do quadro Wood Frame — seção " + $a.secao.replace("x", "×") + ($a.compra ? " (compra: " + $a.compra.replace("x", "×") + " bruta, catálogo Nibra)" : " (sem seção no catálogo: cotar com o fornecedor)"),
"m³", $a.vol, $a.n + " peças, " + j($a.comp) + " m lineares; volume líquido da seção final; pré-dimensionamento a confirmar no cálculo (NBR 7190-1:2022 / Diretriz SINAT nº 005)", va);
if (!$a.compra) za(ab, $.madeiraSemSecao);
else {
xa(ab, "madeira", { un: "m³", qtd: e($a.bruto * (1 + wa.perdaMadeira)), regra: "volume BRUTO da seção de compra (" + $a.compra.replace("x", "×") + ") + " + j(wa.perdaMadeira * 100, 0) + " % de perda (a confirmar com o fornecedor); SINAPI 4006 é madeira serrada de Pinus BRUTA, por m³" });
ab.sinapi.obs = "insumo de madeira serrada de Pinus bruta (não é composição de Wood Frame); preço por m³ do volume bruto comprado";
}
ka.push(ab);
});
var Aa = Object.keys(ua).map(function (_a) { return j(+_a, 1); }).join(" / ");
if (ta.osb) ka.push(za(X("Chapa de OSB 1,20 × 2,40 m (" + Aa + " mm) do contraventamento", "un", ta.osb, "uma chapa por módulo tocado pela parede (o recorte dos vãos e da empena não reaproveita sobra); " + j(ta.osbArea) + " m² líquidos; " + Y, va), $.osb));
function Ba(_a, $a) { return e(_a * da($a) * (1 + wa.perdaPrego)); }
function Ca(_a, $a) { var ab = Ba(_a, $a); return { un: "kg", qtd: ab, caixas: h(ab / wa.pregoCaixaKg - 1e-9), regra: _a + " pregos × " + j(da($a) * 1000, 2) + " g (haste de aço do insumo SINAPI " + _[$a].cod + ") + " + j(wa.perdaPrego * 100, 0) + " % de perda; caixa de " + wa.pregoCaixaKg + " kg (a confirmar com o fornecedor)" }; }
if (ta.pregoMontante) ka.push(xa(X("Pregos dos montantes nas guias (" + Object.keys(ra).sort().join(" ou ") + " por ponta de montante) — prego para madeira, bitola e comprimento a definir no cálculo", "un", ta.pregoMontante, "peso pela bitola do insumo SINAPI mais próximo", va), "pregoMont", Ca(ta.pregoMontante, "pregoMont")));
if (ta.pregoGuiaSup + ta.pregoVerga) ka.push(xa(X("Pregos das guias superiores duplas e das vergas — bitola a definir no cálculo", "un", ta.pregoGuiaSup + ta.pregoVerga, "guia superior a cada 600 mm (empena: pelo comprimento ao longo da água); verga em 2 fileiras a cada 300 mm", va), "pregoMont", Ca(ta.pregoGuiaSup + ta.pregoVerga, "pregoMont")));
if (ta.osbFix) ka.push(xa(X("Fixação do OSB (prego ou parafuso) — borda a 150 mm, campo a 300 mm", "un", ta.osbFix, "espaçamentos são parâmetros do tipo; contado como prego", va), "pregoOsb", Ca(ta.osbFix, "pregoOsb")));
if (ta.chumb) ka.push(za(X("Chumbador de expansão da guia inferior na fundação (a cada 1,20 m e junto às portas)", "un", ta.chumb, "catálogo: chumbador de expansão Eurotec (eurotec-bolt-anchor*); diâmetro e classe pelo cálculo; " + Y, va), $.hold));
if (ta.hd) ka.push(za(X("Hold-down nas pontas e cantos da parede", "un", h(ta.hd - 1e-9), "canto compartilhado entre duas paredes conta 0,5 em cada uma; modelo e capacidade pelo cálculo; " + Y, va), $.hold));
if (ta.fita) {
var Da = za(X("Fita de vedação do perímetro dos vãos", "m", ta.fita, "catálogo: fitas Eurovent; " + Y, va), $.fita);
Da.compra = { un: "rolo", qtd: h(ta.fita * (1 + wa.perdaFita) / wa.fitaRoloM - 1e-9), regra: j(ta.fita) + " m + " + j(wa.perdaFita * 100, 0) + " % de perda ÷ rolo de " + wa.fitaRoloM + " m (a confirmar com o fornecedor)" };
ka.push(Da);
}
if (ta.selante) {
var Ea = wa.selanteCordaoMm[0] * wa.selanteCordaoMm[1];
ka.push(xa(X("Selante nos vãos (perímetro)", "m", ta.selante, "cordão de " + wa.selanteCordaoMm[0] + " × " + wa.selanteCordaoMm[1] + " mm (parâmetro a confirmar com o fornecedor)", va), "selante",
{ un: "cartucho 310 ml", qtd: h(ta.selante * Ea * (1 + wa.perdaSelante) / wa.selanteCartuchoMl - 1e-9), regra: j(ta.selante) + " m × " + j(Ea, 0) + " ml/m + " + j(wa.perdaSelante * 100, 0) + " % de perda ÷ cartucho de " + wa.selanteCartuchoMl + " ml (SINAPI 142 é por cartucho de 310 ml)" }));
}
if (ta.espuma) ka.push(xa(X("Espuma expansiva nos vãos (perímetro)", "m", ta.espuma, "rendimento da lata a confirmar com o fornecedor", va), "espuma",
{ un: "lata 500 ml", qtd: h(ta.espuma * (1 + wa.perdaEspuma) / wa.espumaMPorLata - 1e-9), regra: j(ta.espuma) + " m + " + j(wa.perdaEspuma * 100, 0) + " % de perda ÷ " + wa.espumaMPorLata + " m por lata de 500 ml (rendimento de partida, a confirmar com o fornecedor)" }));
if (ta.membr) {
la.push("Wood Frame: a membrana hidrófuga sai só em 'Camadas — quantitativo' da parede; ao orçar essa camada, acrescente a sobreposição de " + j(k.sobreposicaoMembrana * 100, 0) + " % (critério RA).");
var Fa = za(X("Membrana hidrófuga — unidade de compra (conferência)", "m²", ta.membr, "conferência: a camada já sai em 'Camadas — quantitativo' (não somar)", { woodframe: true, somar: false, informativo: true, inclusoEm: "Camadas — quantitativo" }), $.membrana);
Fa.orcarAParte = false; Fa.compra = { un: "rolo", qtd: h(ta.membr * (1 + wa.perdaMembrana) / wa.membranaRoloM2 - 1e-9), regra: j(ta.membr) + " m² (já com a sobreposição) + " + j(wa.perdaMembrana * 100, 0) + " % de perda ÷ rolo de " + wa.membranaRoloM2 + " m² (a confirmar com o fornecedor)" };
ka.push(Fa);
}
if (ta.gessoParaf) {
var Ga = za(X("Parafuso de gesso acartonado", "un", ta.gessoParaf, "1 a cada " + Object.keys(sa).sort().join(" ou ") + " mm ao longo de cada linha de montante (o canto conta uma linha por face) e nas bordas horizontais; " + Y, va), $.paraf);
Ga.compra = { un: "caixa", qtd: h(ta.gessoParaf / wa.parafusoCaixaUn - 1e-9), regra: ta.gessoParaf + " un ÷ caixa de " + wa.parafusoCaixaUn + " un (a confirmar com o fornecedor)" };
ka.push(Ga);
}
function Ha(_a, $a, ab, bb) {
var cb = oa[_a]; if (!cb || !(cb.area > 0)) return;
var db = X(ab + " — referência SINAPI e chapas (conferência)", "m²", cb.area, "conferência: a camada já sai em 'Camadas — quantitativo' (não somar)", { woodframe: true, somar: false, informativo: true, inclusoEm: "Camadas — quantitativo" });
ya(db, $a, { un: "chapa", qtd: h(cb.area * (1 + wa.perdaPlaca) / bb - 1e-9), regra: j(cb.area) + " m² + " + j(wa.perdaPlaca * 100, 0) + " % de perda ÷ chapa de " + j(bb, 2) + " m² (a confirmar com o fornecedor)" });
ka.push(db);
}
Ha("gesso_acart", "gessoST", "Gesso acartonado ST 12,5 mm", wa.placaM2); Ha("gesso_acart_ru", "gessoRU", "Gesso acartonado RU 12,5 mm", wa.placaM2); Ha("cimenticia_10", "cimenticia", "Placa cimentícia 10 mm", 1.2 * 2.5);
if (ta.la > 0) { var Ia = X("Lã do núcleo — referência SINAPI (conferência)", "m²", ta.la, "conferência: a camada já sai em 'Camadas — quantitativo' (não somar); SINAPI 104725 é instalação em parede drywall (sem preço na base MG)", { woodframe: true, somar: false, informativo: true, inclusoEm: "Camadas — quantitativo" }); ya(Ia, "la", null); ka.push(Ia);
la.push("Wood Frame: a lã do núcleo tem só REFERÊNCIA SINAPI 104725 (instalação em parede drywall) e essa composição está SEM PREÇO na base MG 06/2026 (custo 0): não entra no total; orçar à parte."); }
pa.forEach(function (_a) { la.push("Pendente: " + _a + " — fora da tabela, calcular."); });
var Ja = ia.calculo || null, Ka = a.WoodFrameCalc || (typeof require === "function" ? (function () { try { return require("./woodframecalc.js"); } catch (_a) { return null; } })() : null);
if (!Ja && ia.calcular) {
try { if (Ka) Ja = Ka.calcular({ estado: ha, vaos: ja || {}, opc: ia.calcOpc || {} }); } catch (_a) { la.push("Cálculo estrutural do Wood Frame: " + (_a && _a.message ? _a.message : _a)); }
}
var La = false, Ma = null;
if (qa.length) {
La = true; Ma = "PRELIMINAR (empena): o topo da verga interfere com a guia superior inclinada em " + qa.join("; ") + " — conferir o vão ou o telhado.";
ka.forEach(function (_a) { _a.preliminar = true; _a.obs = (_a.obs ? _a.obs + "; " : "") + "PRELIMINAR (verga × topo inclinado)"; });
}
var Na = typeof Gestao !== "undefined" && Gestao && Gestao._bimSel != null ? String(Gestao._bimSel) : null, Oa = null;
try { if (Ka && Ka.coberturaDoEstado && c(ha && ha.telhados).length) { var Pa = Ka.coberturaDoEstado(ha, null); if (Pa && !Pa.erro) Oa = Ka.cobKey(Pa); } } catch (_a) { Oa = null; }
if (Ja && Ja.ok && ((Ja.assinatura != null && Ka && Ka.assinatura && Ja.assinatura !== Ka.assinatura(ha, ja || {})) ||
(Ja.obraId != null && Na != null && Ja.obraId !== Na) || (Oa != null && Ja.cobKey != null && Ja.cobKey !== "" && Ja.cobKey !== Oa))) {
La = true; Ma = "PRELIMINAR: o cálculo estrutural do Wood Frame está DESATUALIZADO (o modelo mudou depois dele) — rode o cálculo de novo; o orçamento segue o MODELO.";
ka.forEach(function (_a) { _a.preliminar = true; _a.obs = (_a.obs ? _a.obs + "; " : "") + "PRELIMINAR (cálculo estrutural desatualizado)"; });
Ja = null;
}
if (Ja && Ja.ok) {
var Qa = [], Ra = 0;
Object.keys(Ja.paredes).forEach(function (_a) {
var $a = Ja.paredes[_a], ab = $a.montante.calculado;
if (!ab) Qa.push(_a + ": nenhum montante do catálogo atende");
else if (ab.mudou) Qa.push(_a + ": montante 38×" + $a.montante.modelo.secao[1] + " c/ " + $a.montante.modelo.espac + " do modelo → calculado 38×" + ab.secao[1] + " c/ " + ab.espac);
c($a.vergas).forEach(function (bb) { if (bb.calculada.mudou || !bb.calculada.ok) Qa.push(_a + " vão " + bb.vao + ": verga 38×" + bb.tabela.secao[1] + " da tabela → calculada 38×" + bb.calculada.secao[1] + (bb.calculada.ok ? "" : " (NÃO ATENDE)")); });
if ($a.contraventamento && $a.contraventamento.contribui) {
if ($a.contraventamento.pregoBorda.s !== $a.contraventamento.espModelo) Qa.push(_a + ": prego de borda do OSB a " + $a.contraventamento.pregoBorda.s + " mm (modelo " + $a.contraventamento.espModelo + " mm)");
if ($a.contraventamento.hdMax > Ra) Ra = $a.contraventamento.hdMax;
}
});
La = !!Ja.preliminar || qa.length > 0;
ka.forEach(function (_a) {
_a.calculoEstrutural = true; _a.preliminar = La;
if (/^Hold-down/.test(_a.item) && Ra > 0) _a.obs = (_a.obs ? _a.obs + "; " : "") + "força de cálculo do hold-down Td até " + j(Ra, 1) + " kN (NBR 7190-1:2022, memorial)";
if (La) _a.obs = (_a.obs ? _a.obs + "; " : "") + "PRELIMINAR (cálculo estrutural)";
});
Qa.slice().reverse().forEach(function (_a) { la.unshift("O CÁLCULO difere do modelo — " + _a + ": o orçamento reflete o MODELO até o tipo ser atualizado."); });
if (La) Ma = (Ja.preliminar ? "PRELIMINAR (cálculo estrutural do Wood Frame): " + Ja.motivosPreliminar.join("; ") + "." : "") + (qa.length ? (Ja.preliminar ? " " : "") + "PRELIMINAR (empena): o topo da verga interfere com a guia superior inclinada em " + qa.join("; ") + " — conferir o vão ou o telhado." : "");
} else if (Ja && !Ja.ok) la.push("Cálculo estrutural do Wood Frame não rodou: " + (Ja.motivo || "sem resultado") + ".");
var Sa = typeof ia.precos === "function" ? ia.precos : (a.Sinapi && a.Sinapi.obter ? function (_a) { var $a = a.Sinapi.obter(_a); return $a ? Number($a.custoUnitario) : null; } : null);
var Ta = 0, Ua = 0, Va = 0, Wa = 0, Xa = [];
ka.forEach(function (_a) {
if (_a.somar === false || _a.informativo) return;
if (!_a.sinapi) { Wa++; return; }
var $a = Sa ? Sa(_a.sinapi.codigo) : null;
if (!Sa) return;
if (!($a > 0)) { Va++; return; }
var ab = _a.compra && (/^(m³|kg)$/.test(_a.compra.un) || /^(cartucho|lata)/.test(_a.compra.un)) ? _a.compra.qtd : _a.qtd, bb = e(ab * $a);
Ta += bb; Ua++; Xa.push({ item: _a.item, codigo: _a.sinapi.codigo, qtd: ab, un: _a.compra ? _a.compra.un : _a.un, precoUn: $a, valor: bb });
});
var Ya = Wa + Va;
var Za = { total: Sa ? e(Ta) : null, comPreco: Ua, semCodigo: Wa, semPrecoNaBase: Va, semPreco: Ya, parcial: Ya > 0, base: Z, linhas: Xa, precosConsultados: !!Sa };
if (!Sa) la.push("Wood Frame: os preços do SINAPI não foram consultados (opc.precos / Sinapi.obter ausente): o total em R$ não foi calculado.");
if (Ya) la.unshift(Ya + " itens Wood Frame sem preço (" + Wa + " sem composição/insumo SINAPI, " + Va + " sem preço na base): o total do orçamento é PARCIAL até orçá-los à parte.");
if (Ma) la.unshift(Ma);
return { itens: ka, avisos: la, paredes: ma.paredes, semPreco: Ya, parcial: Ya > 0, preliminar: La, calculado: !!(Ja && Ja.ok), total: Za };
}
var ga = {
PADRAO: k, VERGAS: l, VERGA_ACIMA: m, VERGAS_NOTA: n,
params: o, vergaDe: p, gerar: D, ehWf: H, daCaixa: K, paraParede: Q, emMundo: T,
SINAPI: _, SINAPI_BASE: Z, SINAPI_PENDENTE: $, COMPRA_PADRAO: aa, planta: W, malhaPol: V, corteHPol: A, areaPol: u, posChumbadores: F, quantitativo: fa, vaosDasParedes: ea, limparCache: P, estatisticas: S, posCamadas: q, hachDe: r
};
if (typeof module !== "undefined" && module.exports) module.exports = ga;
else a.WoodFrameQuadro = ga;
})(typeof window !== "undefined" ? window : this);
