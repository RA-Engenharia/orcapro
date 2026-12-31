/*RA:c5fd3857aad61741c567dae6d25c3ea1:1420635efdb6f345910d169220247bc4*/
(function (a) {
"use strict";
function b(ya, za) { var Aa = Number(ya); return isFinite(Aa) ? Aa : za; }
function c(ya) { return Math.round(ya * 10000) / 10000; }
function d(ya) { return Math.round(ya * 10) / 10; }
function e(ya) { return Array.isArray(ya) ? ya : (ya == null ? [] : [ya]); }
function f(ya, za) { var Aa = Math.pow(10, za == null ? 2 : za); return String(Math.round(ya * Aa) / Aa).replace(".", ","); }
function g(ya, za) {
if (a[ya]) return a[ya];
if (typeof require === "function") { try { return require(za); } catch (Aa) {} }
return null;
}
function h(ya) { return ya != null && typeof ya === "object" && ya.value !== undefined ? ya.value : ya; }
function i(ya) { return ya != null && typeof ya === "object" && ya.value != null && typeof ya.value === "number" ? ya.value : null; }
function j(ya) { return e(ya).map(function (za) { var Aa = Number(h(za)); return isFinite(Aa) ? Aa : 0; }); }
function k(ya) {
ya = String(ya == null ? "" : ya);
if (ya.indexOf("\\") < 0) return ya;
return ya.replace(/\\S\\(.)/g, function (za, Aa) { return String.fromCharCode(Aa.charCodeAt(0) + 128); })
.replace(/\\X\\([0-9A-Fa-f]{2})/g, function (za, Aa) { return String.fromCharCode(parseInt(Aa, 16)); })
.replace(/\\X2\\((?:[0-9A-Fa-f]{4})+)\\X0\\/g, function (za, Aa) { var Ba = "", Ca; for (Ca = 0; Ca < Aa.length; Ca += 4) Ba += String.fromCharCode(parseInt(Aa.substr(Ca, 4), 16)); return Ba; });
}
var l = "àáâãäåèéêëìíîïòóôõöùúûüçñ", m = "aaaaaaeeeeiiiiooooouuuucn";
function n(ya) {
ya = k(ya).toLowerCase();
var za = "", Aa, Ba;
for (Aa = 0; Aa < ya.length; Aa++) { Ba = l.indexOf(ya.charAt(Aa)); za += Ba >= 0 ? m.charAt(Ba) : ya.charAt(Aa); }
return za;
}
function o(ya, za) { return [ya[0] - za[0], ya[1] - za[1], ya[2] - za[2]]; }
function p(ya, za) { return ya[0] * za[0] + ya[1] * za[1] + ya[2] * za[2]; }
function q(ya, za) { return [ya[1] * za[2] - ya[2] * za[1], ya[2] * za[0] - ya[0] * za[2], ya[0] * za[1] - ya[1] * za[0]]; }
function r(ya) { return Math.sqrt(p(ya, ya)); }
function s(ya, za) { var Aa = r(ya); return Aa > 1e-12 ? [ya[0] / Aa, ya[1] / Aa, ya[2] / Aa] : za; }
function t() { return { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1], o: [0, 0, 0] }; }
function u(ya, za) {
var Aa = za[0], Ba = za[1], Ca = za[2] || 0;
return [ya.o[0] + Aa * ya.x[0] + Ba * ya.y[0] + Ca * ya.z[0], ya.o[1] + Aa * ya.x[1] + Ba * ya.y[1] + Ca * ya.z[1], ya.o[2] + Aa * ya.x[2] + Ba * ya.y[2] + Ca * ya.z[2]];
}
function v(ya, za) { return [za[0] * ya.x[0] + za[1] * ya.y[0] + za[2] * ya.z[0], za[0] * ya.x[1] + za[1] * ya.y[1] + za[2] * ya.z[1], za[0] * ya.x[2] + za[1] * ya.y[2] + za[2] * ya.z[2]]; }
function w(ya, za) { return { x: v(ya, za.x), y: v(ya, za.y), z: v(ya, za.z), o: u(ya, za.o) }; }
function x(ya, za) {
var Aa = za != null ? ya(za) : null;
if (!Aa) return t();
var Ba = Aa.Location ? ya(i(Aa.Location)) : null, Ca = Ba ? j(Ba.Coordinates) : [0, 0, 0];
while (Ca.length < 3) Ca.push(0);
var Da = Aa.Axis ? s(j(ya(i(Aa.Axis)) && ya(i(Aa.Axis)).DirectionRatios), [0, 0, 1]) : [0, 0, 1];
while (Da.length < 3) Da.push(0);
var Ea = Aa.RefDirection ? j(ya(i(Aa.RefDirection)) && ya(i(Aa.RefDirection)).DirectionRatios) : [1, 0, 0];
while (Ea.length < 3) Ea.push(0);
if (!Ea.length || r(Ea) < 1e-12) Ea = [1, 0, 0];
var Fa = o(Ea, [Da[0] * p(Ea, Da), Da[1] * p(Ea, Da), Da[2] * p(Ea, Da)]);
if (r(Fa) < 1e-9) Fa = Math.abs(Da[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], Fa = o(Fa, [Da[0] * p(Fa, Da), Da[1] * p(Fa, Da), Da[2] * p(Fa, Da)]);
Fa = s(Fa, [1, 0, 0]);
return { x: Fa, y: q(Da, Fa), z: Da, o: Ca.slice(0, 3) };
}
function y(ya, za, Aa) {
if (za == null || (Aa || 0) > 60) return t();
var Ba = ya(za);
if (!Ba) return t();
var Ca = Ba.PlacementRelTo ? y(ya, i(Ba.PlacementRelTo), (Aa || 0) + 1) : t();
return w(Ca, x(ya, i(Ba.RelativePlacement)));
}
function z(ya) {
var za = [Infinity, Infinity, Infinity], Aa = [-Infinity, -Infinity, -Infinity], Ba, Ca;
for (Ba = 0; Ba < ya.length; Ba++) for (Ca = 0; Ca < 3; Ca++) { if (ya[Ba][Ca] < za[Ca]) za[Ca] = ya[Ba][Ca]; if (ya[Ba][Ca] > Aa[Ca]) Aa[Ca] = ya[Ba][Ca]; }
return ya.length ? { min: za, max: Aa } : null;
}
function A(ya, za) {
if (!ya) return za; if (!za) return ya;
return { min: [Math.min(ya.min[0], za.min[0]), Math.min(ya.min[1], za.min[1]), Math.min(ya.min[2], za.min[2])], max: [Math.max(ya.max[0], za.max[0]), Math.max(ya.max[1], za.max[1]), Math.max(ya.max[2], za.max[2])] };
}
function B(ya) { return ya ? [(ya.min[0] + ya.max[0]) / 2, (ya.min[1] + ya.max[1]) / 2, (ya.min[2] + ya.max[2]) / 2] : null; }
function C(ya, za) { return [ya[0] * za, ya[1] * za, ya[2] * za]; }
function D(ya, za, Aa, Ba) {
var Ca = Aa != null ? ya(Aa) : null, Da = [], Ea;
if (!Ca || (Ba || 0) > 8) return Da;
Ea = za.nomeClasse ? String(za.nomeClasse(Aa) || "").toUpperCase() : "";
if (Ca.Points) {
e(Ca.Points).forEach(function (Fa) { var Ga = ya(i(Fa)); if (Ga) { var Ha = j(Ga.Coordinates); while (Ha.length < 3) Ha.push(0); Da.push(Ha.slice(0, 3)); } });
return Da;
}
if (Ca.Segments) {
e(Ca.Segments).forEach(function (Fa) {
var Ga = ya(i(Fa)); if (!Ga) return;
var Ha = D(ya, za, i(Ga.ParentCurve), (Ba || 0) + 1);
if (Ga.SameSense && h(Ga.SameSense) === false) Ha = Ha.slice().reverse();
Ha.forEach(function (Ia) { var Ja = Da[Da.length - 1]; if (!Ja || r(o(Ia, Ja)) > 1e-9) Da.push(Ia); });
});
return Da;
}
if (Ca.BasisCurve) return D(ya, za, i(Ca.BasisCurve), (Ba || 0) + 1);
return Da;
}
function E(ya, za, Aa) {
var Ba = Aa != null ? ya(Aa) : null;
if (!Ba) return null;
var Ca = za.nomeClasse ? String(za.nomeClasse(Aa) || "").toUpperCase() : "";
if (Ba.OuterCurve) {
var Da = D(ya, za, i(Ba.OuterCurve), 0).map(function (La) { return [La[0], La[1]]; });
return Da.length > 2 ? { pts: Da, forma: "poligono" } : null;
}
if (Ba.XDim !== undefined && Ba.YDim !== undefined && Ba.XDim !== null) {
var Ea = b(h(Ba.XDim), 0), Fa = b(h(Ba.YDim), 0), Ga = Ba.Position ? x(ya, i(Ba.Position)) : t();
var Ha = [[-Ea / 2, -Fa / 2], [Ea / 2, -Fa / 2], [Ea / 2, Fa / 2], [-Ea / 2, Fa / 2]].map(function (La) {
var Ma = u(Ga, [La[0], La[1], 0]); return [Ma[0], Ma[1]];
});
return { pts: Ha, forma: "retangulo" };
}
if (Ba.Radius !== undefined && Ba.Radius !== null) {
var Ia = b(h(Ba.Radius), 0), Ja = Ba.Position ? x(ya, i(Ba.Position)) : t(), Ka = u(Ja, [0, 0, 0]);
return { pts: [[Ka[0] - Ia, Ka[1] - Ia], [Ka[0] + Ia, Ka[1] - Ia], [Ka[0] + Ia, Ka[1] + Ia], [Ka[0] - Ia, Ka[1] + Ia]], forma: "circulo", raio: Ia, centro: [Ka[0], Ka[1]] };
}
return null;
}
function F(ya, za, Aa) {
var Ba = ya.linha, Ca = Aa > 0 ? Aa : 1;
var Da = Ba(za);
if (!Da) return null;
var Ea = y(Ba, i(Da.ObjectPlacement), 0);
var Fa = Da.Representation ? Ba(i(Da.Representation)) : null, Ga = Fa ? e(Fa.Representations) : [], Ha = [], Ia = [];
Ga.forEach(function (Pa) {
var Qa = Ba(i(Pa)); if (!Qa) return;
var Ra = String(k(h(Qa.RepresentationIdentifier) || "")).toLowerCase();
if (Ra === "axis" || Ra === "footprint" || Ra === "box" || Ra === "boundingbox") return;
e(Qa.Items).forEach(function (Sa) { Ha.push(i(Sa)); });
});
var Ja = null, Ka = [], La = null, Ma = 0;
Ha.forEach(function (Pa) {
var Qa = Ba(Pa); if (!Qa) return;
var Ra = String(ya.nomeClasse ? ya.nomeClasse(Pa) : "").toUpperCase();
if (Ra === "IFCSWEPTDISKSOLID" || (Qa.Directrix && Qa.Radius !== undefined)) {
var Sa = D(Ba, ya, i(Qa.Directrix), 0);
if (Sa.length < 2) { Ma++; return; }
var Ta = Sa.map(function (mb) { return C(u(Ea, mb), Ca); }), Ua = b(h(Qa.Radius), 0) * Ca;
var Va = null, Wa;
for (Wa = 0; Wa + 1 < Ta.length; Wa++) {
var Xa = s(o(Ta[Wa + 1], Ta[Wa]), [1, 0, 0]), Ya = [Ua * Math.sqrt(Math.max(0, 1 - Xa[0] * Xa[0])), Ua * Math.sqrt(Math.max(0, 1 - Xa[1] * Xa[1])), Ua * Math.sqrt(Math.max(0, 1 - Xa[2] * Xa[2]))];
Va = A(Va, { min: [Math.min(Ta[Wa][0], Ta[Wa + 1][0]) - Ya[0], Math.min(Ta[Wa][1], Ta[Wa + 1][1]) - Ya[1], Math.min(Ta[Wa][2], Ta[Wa + 1][2]) - Ya[2]],
max: [Math.max(Ta[Wa][0], Ta[Wa + 1][0]) + Ya[0], Math.max(Ta[Wa][1], Ta[Wa + 1][1]) + Ya[1], Math.max(Ta[Wa][2], Ta[Wa + 1][2]) + Ya[2]] });
}
if (!Ja) Ja = { eixos: [Ta], raio: Ua }; else Ja.eixos.push(Ta);
La = A(La, Va);
return;
}
if (Ra === "IFCEXTRUDEDAREASOLID" || (Qa.SweptArea && Qa.ExtrudedDirection)) {
var Za = E(Ba, ya, i(Qa.SweptArea));
if (!Za) { Ma++; return; }
var _a = w(Ea, Qa.Position ? x(Ba, i(Qa.Position)) : t());
var $a = Ba(i(Qa.ExtrudedDirection)), ab = s(j($a && $a.DirectionRatios), [0, 0, 1]);
while (ab.length < 3) ab.push(0);
var bb = b(h(Qa.Depth), 0), cb = Infinity, db = Infinity, eb = -Infinity, fb = -Infinity;
Za.pts.forEach(function (mb) { if (mb[0] < cb) cb = mb[0]; if (mb[0] > eb) eb = mb[0]; if (mb[1] < db) db = mb[1]; if (mb[1] > fb) fb = mb[1]; });
var gb = [];
Za.pts.forEach(function (mb) {
gb.push(C(u(_a, [mb[0], mb[1], 0]), Ca));
gb.push(C(u(_a, [mb[0] + ab[0] * bb, mb[1] + ab[1] * bb, ab[2] * bb]), Ca));
});
var hb = [(cb + eb) / 2, (db + fb) / 2];
var ib = C(u(_a, [hb[0], hb[1], 0]), Ca), jb = C(u(_a, [hb[0] + ab[0] * bb, hb[1] + ab[1] * bb, ab[2] * bb]), Ca);
var kb = (eb - cb) * Ca, lb = (fb - db) * Ca;
Ka.push({ eixo: [ib, jb], larg: Math.max(kb, lb), alt: Math.min(kb, lb), profundidade: bb * Ca, raio: Za.forma === "circulo" ? Za.raio * Ca : null, forma: Za.forma, eixoX: v(_a, [1, 0, 0]) });
La = A(La, z(gb));
return;
}
Ma++;
});
if (Ma) Ia.push(Ma + " item(ns) de geometria sem leitor (mapeado, booleano ou malha): fora da conta");
if (Ja) return { tipo: "varredura", eixos: Ja.eixos, raio: Ja.raio, caixa: La, centro: B(La), avisos: Ia };
if (Ka.length) {
Ka.sort(function (Pa, Qa) { return Qa.profundidade - Pa.profundidade; });
var Na = Ka[0];
return { tipo: "extrusao", eixo: Na.eixo, larg: Na.larg, alt: Na.alt, raio: Na.raio, forma: Na.forma, profundidade: Na.profundidade, nSolidos: Ka.length, frente: Na.eixoX, caixa: La, centro: B(La), avisos: Ia };
}
var Oa = C(Ea.o, Ca);
return { tipo: "outro", caixa: null, centro: null, origem: Oa, avisos: Ia.concat(["geometria não lida: só o ponto de colocação"]) };
}
function G(ya, za) {
za = za || {};
var Aa = ya.linha, Ba = za.so || null, Ca = {};
function Da(Ha) { return Ca[Ha] || (Ca[Ha] = { tipoNome: "", predef: "", tipoClasse: "", props: {}, psets: {}, camada: "", sistema: "" }); }
function Ea(Ha) { return !Ba || Ba[Ha]; }
function Fa(Ha, Ia, Ja) {
if (!Ha) return;
var Ka = k(h(Ha.Name) || ""), La = Da(Ia), Ma = La.psets[Ka] || (La.psets[Ka] = {});
e(Ha.HasProperties).forEach(function (Na) {
var Oa = Aa(i(Na)); if (!Oa) return;
var Pa = k(h(Oa.Name) || ""), Qa = Oa.NominalValue !== undefined && Oa.NominalValue !== null ? h(Oa.NominalValue) : null;
if (typeof Qa === "string") Qa = k(Qa);
if (!Pa) return;
Ma[Pa] = Qa;
if (!Ja || La.props[Pa] === undefined) La.props[Pa] = Qa;
});
}
ya.idsDoTipo("IFCRELDEFINESBYTYPE").forEach(function (Ha) {
var Ia = Aa(Ha); if (!Ia) return;
var Ja = i(Ia.RelatingType), Ka = Ja != null ? Aa(Ja) : null; if (!Ka) return;
e(Ia.RelatedObjects).forEach(function (La) {
var Ma = i(La); if (Ma == null || !Ea(Ma)) return;
var Na = Da(Ma);
Na.tipoNome = k(h(Ka.Name) || ""); Na.predef = String(h(Ka.PredefinedType) || ""); Na.tipoClasse = String(ya.nomeClasse ? ya.nomeClasse(Ja) || "" : "").toUpperCase();
e(Ka.HasPropertySets).forEach(function (Oa) { Fa(Aa(i(Oa)), Ma, true); });
});
});
ya.idsDoTipo("IFCRELDEFINESBYPROPERTIES").forEach(function (Ha) {
var Ia = Aa(Ha); if (!Ia) return;
var Ja = e(Ia.RelatedObjects).map(i).filter(function (La) { return La != null && Ea(La); });
if (!Ja.length) return;
var Ka = Aa(i(Ia.RelatingPropertyDefinition));
if (!Ka || !Ka.HasProperties) return;
Ja.forEach(function (La) { Fa(Ka, La, false); });
});
ya.idsDoTipo("IFCRELASSIGNSTOGROUP").forEach(function (Ha) {
var Ia = Aa(Ha); if (!Ia) return;
var Ja = i(Ia.RelatingGroup), Ka = Ja != null ? Aa(Ja) : null; if (!Ka) return;
var La = String(ya.nomeClasse ? ya.nomeClasse(Ja) || "" : "").toUpperCase();
if (!/SYSTEM|CIRCUIT|ZONE/.test(La)) return;
var Ma = k(h(Ka.Name) || "");
e(Ia.RelatedObjects).forEach(function (Na) { var Oa = i(Na); if (Oa != null && Ea(Oa)) Da(Oa).sistema = Ma; });
});
var Ga = {};
ya.idsDoTipo("IFCPRESENTATIONLAYERASSIGNMENT").forEach(function (Ha) {
var Ia = Aa(Ha), Ja = Ia ? k(h(Ia.Name) || "") : "";
if (!Ja) return;
e(Ia.AssignedItems).forEach(function (Ka) { var La = i(Ka); if (La != null && Ga[La] == null) Ga[La] = Ja; });
});
if (Object.keys(Ga).length) {
(za.produtos || (Ba ? Object.keys(Ba).map(Number) : [])).forEach(function (Ha) {
var Ia = Aa(Ha), Ja = Ia && Ia.Representation ? Aa(i(Ia.Representation)) : null; if (!Ja) return;
var Ka = Ga[i(Ia.Representation)] || "";
e(Ja.Representations).some(function (La) {
var Ma = i(La), Na = Aa(Ma); if (!Na) return false;
var Oa = Ga[Ma]; if (Oa == null) e(Na.Items).some(function (Pa) { var Qa = Ga[i(Pa)]; if (Qa != null) { Oa = Qa; return true; } return false; });
if (Oa != null) { Ka = Oa; return true; }
return false;
});
if (Ka) Da(Ha).camada = Ka;
});
}
return Ca;
}
function H(ya) {
if (!ya.length) return 0;
var za = ya.slice().sort(function (Ba, Ca) { return Ba - Ca; }), Aa = Math.floor(za.length / 2);
return za.length % 2 ? za[Aa] : (za[Aa - 1] + za[Aa]) / 2;
}
function I(ya) {
return { min: [ya.min[0], ya.min[2], -ya.max[1]], max: [ya.max[0], ya.max[2], -ya.min[1]] };
}
function J(ya, za) { return [ya[0] + za[0], ya[2] + za[1], -ya[1] + za[2]]; }
var K = { residuo: 0.02, colinear: 0.002, trechoMin: 0.01 };
function L(ya) {
var za = {}, Aa = [], Ba = { ok: false, motivo: "", modelos: {}, residuos: {}, residuoMax: 0, usadas: 0 };
ya.forEach(function (Da) { var Ea = String(Da.mid == null ? "" : Da.mid); if (!za[Ea]) { za[Ea] = []; Aa.push(Ea); } za[Ea].push(Da); });
var Ca = false;
Aa.forEach(function (Da) {
var Ea = za[Da], Fa = [], Ga = [], Ha = [], Ia = [];
Ea.forEach(function (Ka) {
if (!Ka.geo || !Ka.geo.caixa || !Ka.caixaMalha) return;
var La = B(I(Ka.geo.caixa)), Ma = B(Ka.caixaMalha);
Fa.push(Ma[0] - La[0]); Ga.push(Ma[1] - La[1]); Ha.push(Ma[2] - La[2]); Ia.push(Ka);
});
if (!Ia.length) {
Ea.forEach(function (Ka) { Ka.cena = null; Ka.residuo = null; Ka.ajuste = "sem peça com a malha e a geometria lidas para calibrar"; });
Ba.modelos[Da] = { ok: false, T: null, n: 0 };
return;
}
var Ja = [H(Fa), H(Ga), H(Ha)];
Ca = true; Ba.usadas += Ia.length;
Ba.modelos[Da] = { ok: true, T: Ja, n: Ia.length };
Ea.forEach(function (Ka) {
Ka.ajuste = ""; Ka.cena = null; Ka.residuo = null;
if (Ka.geo && Ka.geo.tipo !== "outro") {
var La = {};
if (Ka.geo.eixos) La.eixos = Ka.geo.eixos.map(function (Pa) { return Pa.map(function (Qa) { return J(Qa, Ja); }); });
if (Ka.geo.eixo) La.eixo = Ka.geo.eixo.map(function (Pa) { return J(Pa, Ja); });
if (Ka.geo.caixa) { var Ma = I(Ka.geo.caixa); La.caixa = { min: [Ma.min[0] + Ja[0], Ma.min[1] + Ja[1], Ma.min[2] + Ja[2]], max: [Ma.max[0] + Ja[0], Ma.max[1] + Ja[1], Ma.max[2] + Ja[2]] }; La.centro = B(La.caixa); }
Ka.cena = La;
} else if (Ka.geo && Ka.geo.origem) {
Ka.cena = { centro: J(Ka.geo.origem, Ja), caixa: null };
}
if (Ka.cena && Ka.cena.caixa && Ka.caixaMalha) {
var Na = Ka.cena.centro, Oa = B(Ka.caixaMalha);
Ka.residuo = r([Oa[0] - Na[0], Oa[1] - Na[1], Oa[2] - Na[2]]);
Ba.residuos[Ka.uid] = Ka.residuo; if (Ka.residuo > Ba.residuoMax) Ba.residuoMax = Ka.residuo;
}
});
});
Ba.ok = Ca;
if (!Ca) Ba.motivo = "nenhuma peça tem, ao mesmo tempo, a malha desenhada e a geometria lida do IFC: não há como calibrar a posição, então nada é convertido";
return Ba;
}
function M(ya) {
ya = k(ya).replace(/[øØ⌀∅]/g, " ");
var za = /(\d+)[ .]+(\d+)\s*\/\s*(\d+)\s*(?:"|''|pol)?|(\d+)\s*\/\s*(\d+)\s*(?:"|''|pol)?|(\d+(?:[.,]\d+)?)\s*(?:"|''|pol\b)/g, Aa, Ba = null;
while ((Aa = za.exec(ya))) {
if (Aa[1] != null) Ba = Aa[1] + " " + Aa[2] + "/" + Aa[3];
else if (Aa[4] != null) Ba = Aa[4] + "/" + Aa[5];
else Ba = String(parseFloat(String(Aa[6]).replace(",", ".")));
}
return Ba;
}
function N(ya) {
var za = /(?:dn|d|[øØ⌀∅])\s*(\d+(?:[.,]\d+)?)\s*(?:mm)?/i.exec(k(ya)) || /(\d+(?:[.,]\d+)?)\s*mm/i.exec(k(ya));
return za ? parseFloat(String(za[1]).replace(",", ".")) : null;
}
var O = { "1/2": 15, "3/4": 20, "1": 25, "1 1/4": 32, "1 1/2": 40, "2": 50, "2 1/2": 65, "3": 80, "4": 100, "5": 125, "6": 150 };
var P = { "1/2": 20, "3/4": 25, "1": 32, "1 1/4": 40, "1 1/2": 50, "2": 60, "2 1/2": 75, "3": 85, "4": 110 };
var Q = { "1/2": 20, "3/4": 25, "1": 32, "1 1/4": 40, "1 1/2": 50, "2": 60, "2 1/2": 75, "3": 85, "4": 110 };
var R = { "1 1/2": 40, "2": 50, "3": 75, "4": 100, "6": 150 };
function S(ya, za) {
var Aa = null, Ba = Infinity;
ya.forEach(function (Ca) { var Da = Math.abs(Ca - za); if (Da < Ba) { Ba = Da; Aa = Ca; } });
return Aa;
}
var T = { alta: 3, media: 2, baixa: 1 };
function U(ya, za) { return T[ya] <= T[za] ? ya : za; }
function V(ya) {
var za = g("BimInst", "./biminst.js"), Aa = za && za.SISTEMAS && za.SISTEMAS[ya], Ba = za && za.MATERIAIS;
var Ca = {
agua_fria: { material: "pvc_soldavel", dns: [20, 25, 32, 40, 50, 60, 75, 85, 110] },
agua_quente: { material: "ppr", dns: [20, 25, 32, 40, 50, 63, 75, 90, 110] },
esgoto: { material: "pvc_esgoto", dns: [40, 50, 75, 100, 150] },
ventilacao: { material: "pvc_esgoto", dns: [40, 50, 75, 100, 150] },
pluvial: { material: "pvc_serie_r", dns: [40, 50, 75, 100, 150] }
}[ya];
var Da = Aa && Aa.material ? Aa.material : Ca.material;
var Ea = Ba && Ba[Da] && Ba[Da].dns && Ba[Da].dns.length ? Ba[Da].dns : Ca.dns;
return { material: Da, dns: Ea, nome: Aa && Aa.nome ? Aa.nome : ya };
}
function W(ya) {
var za = g("BimInst", "./biminst.js"), Aa = za && za.MATERIAIS && za.MATERIAIS[ya];
if (Aa && Aa.dns && Aa.dns.length) return Aa.dns;
return { elet_aco: [20, 25, 32, 40], elet_corrugado_ref: [20, 25, 32], elet_roscavel: [20, 25, 32, 40] }[ya] || [];
}
var X = /^(qd|qm|qg|qgbt|qf|qfl|qdl|ql|qc|al|cdl|pdl)\s*[-_]?\d*$/i;
function Y(ya) { return ya.props || {}; }
function Z(ya) {
var za = Y(ya), Aa = Object.keys(za), Ba, Ca;
for (Ca = 1; Ca < arguments.length; Ca++) for (Ba = 0; Ba < Aa.length; Ba++) if (arguments[Ca].test(n(Aa[Ba]))) return { nome: Aa[Ba], valor: za[Aa[Ba]] };
return null;
}
function _(ya) {
var za = [];
Object.keys(ya.psets || {}).forEach(function (Aa) { if (/itens.?associados|insumo/i.test(n(Aa))) Object.keys(ya.psets[Aa]).forEach(function (Ba) { za.push(Ba); }); });
return za;
}
function $(ya) { var za = Y(ya).Classe; return n([ya.tipoNome, ya.nome, ya.camada, typeof za === "string" ? za : "", _(ya).join(" | ")].join(" | ")); }
function aa(ya) {
var za = ya.cena && ya.cena.eixos ? ya.cena.eixos : (ya.cena && ya.cena.eixo ? [ya.cena.eixo] : []), Aa = [];
za.forEach(function (Ba) {
var Ca = [], Da;
for (Da = 0; Da < Ba.length; Da++) {
var Ea = Ca[Ca.length - 1];
if (!Ea || r(o(Ba[Da], Ea)) >= K.trechoMin) Ca.push(Ba[Da]);
else if (Da === Ba.length - 1 && Ca.length > 1) Ca[Ca.length - 1] = Ba[Da];
}
var Fa = [Ca[0]], Ga;
for (Ga = 1; Ga < Ca.length - 1; Ga++) {
var Ha = Fa[Fa.length - 1], Ia = Ca[Ga], Ja = Ca[Ga + 1], Ka = o(Ja, Ha), La = r(Ka);
var Ma = La < 1e-12 ? r(o(Ia, Ha)) : r(q(Ka, o(Ia, Ha))) / La;
if (Ma >= K.colinear) Fa.push(Ia);
}
if (Ca.length > 1) Fa.push(Ca[Ca.length - 1]);
if (Fa.length >= 2) Aa.push(Fa);
});
return Aa;
}
function ba(ya) { var za = 0, Aa; for (Aa = 0; Aa + 1 < ya.length; Aa++) za += r(o(ya[Aa + 1], ya[Aa])); return za; }
function ca(ya) { return { x: c(ya[0]), y: c(ya[1]), z: c(ya[2]) }; }
function da(ya) { return ya.tipoNome || ya.nome || ya.classeIfc || ""; }
function ea(ya) {
var za = $(ya), Aa = ya.geo, Ba = [], Ca = "alta";
var Da = /metalic|galvan|\baco\b/.test(za), Ea = /flexivel|corrugad/.test(za);
var Fa = Da ? "elet_aco" : (Ea ? "elet_corrugado_ref" : "elet_roscavel");
var Ga = /bracad/.test(za);
var Ha = ya.tipoClasse === "IFCCABLECARRIERSEGMENTTYPE" && /CONDUIT/i.test(ya.predef) ? "tipo CONDUITSEGMENT" : (/eletroduto|conduite/.test(za) ? "nome do tipo/insumo" : "geometria");
if (Ha !== "tipo CONDUITSEGMENT") Ca = "media";
var Ia = 0, Ja = "", Ka = [];
var La = Z(ya, /^diametro$/, /^diametro nominal$/, /^dn$/), Ma = Z(ya, /^nome$/);
if (La) Ka.push(["prop \"" + La.nome + "\"", String(La.valor)]);
if (Ma) Ka.push(["prop \"" + Ma.nome + "\"", String(Ma.valor)]);
_(ya).forEach(function (Xa) { Ka.push(["insumo", Xa]); });
var Na = (Da || /pead/.test(za)) ? O : P;
Ka.some(function (Xa) { var Ya = M(Xa[1]); var Za = Ya != null ? (Na[Ya] != null ? Na[Ya] : O[Ya]) : null; if (Za != null) { Ia = Za; Ja = Xa[0] + " (" + Ya + "\")"; return true; } return false; });
if (!Ia) Ka.some(function (Xa) { var Ya = N(Xa[1]); if (Ya && /mm|dn/i.test(Xa[1])) { Ia = Math.round(Ya); Ja = Xa[0] + " (" + Ya + " mm)"; return true; } return false; });
var Oa = W(Fa);
if (!Ia) {
var Pa = Aa && Aa.raio != null ? Aa.raio : null;
if (Pa) {
var Qa = [[20, 26.7], [25, 33.4], [32, 42.2], [40, 48.3], [50, 60.3]], Ra = 2 * Pa * 1000;
if (Da) { var Sa = null, Ta = Infinity; Qa.forEach(function (Xa) { if (Math.abs(Xa[1] - Ra) < Ta) { Ta = Math.abs(Xa[1] - Ra); Sa = Xa[0]; } }); Ia = Sa; }
else Ia = S(Oa, Ra);
Ja = "geometria (Ø " + f(Ra, 1) + " mm)";
Ca = U(Ca, "media"); Ba.push("DN sem texto no IFC: tirado do diâmetro da geometria (Ø " + f(2 * Pa * 1000, 1) + " mm → DN " + Ia + ")");
} else { Ia = 0; }
}
var Ua = { material: Fa, aplicacao: Ga ? "aparente" : "", dn: Ia, dnFonte: Ja, aviso: "", pontos: null, aco: Da, flex: Ea, leve: /leve/.test(za), nome: ya.tipoNome || ya.nome };
if (!Ia) { return { conf: "baixa", motivo: "sem DN no texto nem raio na geometria", dados: Ua }; }
if (Oa.indexOf(Ia) < 0) { Ua.aviso = "DN " + Ia + " fora da lista do material (" + Oa.join(", ") + ")"; Ba.push(Ua.aviso + ": entra e fica pendente no orçamento"); Ca = U(Ca, "media"); }
if (!Aa || (Aa.tipo !== "varredura" && !(Aa.tipo === "extrusao" && Aa.forma === "circulo"))) return { conf: "baixa", motivo: "a geometria do IFC não é um tubo (varredura de disco ou extrusão circular)", dados: Ua };
var Va = aa(ya);
if (!Va.length) return { conf: "baixa", motivo: "a diretriz não tem trecho de 1 cm ou mais", dados: Ua };
Ua.pontos = Va;
var Wa = "eletroduto " + (Da ? "de aço" : (Ea ? "flexível" : "PVC rígido")) + " " + (Ga ? "aparente " : "") + "DN " + Ia + (Ja ? " — DN pelo " + Ja : "") + " — por " + Ha;
return { conf: Ca, motivo: Wa + (Ba.length ? "; " + Ba.join("; ") : ""), dados: Ua };
}
function fa(ya) {
var za = ya.geo, Aa = ya.tipoClasse === "IFCCABLECARRIERSEGMENTTYPE" && /CABLETRAY/i.test(ya.predef) ? "tipo CABLETRAYSEGMENT" : "nome do tipo/insumo";
var Ba = Aa === "tipo CABLETRAYSEGMENT" ? "alta" : "media";
if (!za || za.tipo !== "extrusao" || !ya.cena || !ya.cena.eixo) return { conf: "baixa", motivo: "a geometria do IFC não é uma extrusão de seção (calha em U)", dados: {} };
if (za.forma === "circulo") return { conf: "baixa", motivo: "seção circular: não é calha", dados: {} };
var Ca = c(za.larg), Da = c(za.alt), Ea = r(o(ya.cena.eixo[1], ya.cena.eixo[0]));
var Fa = null; [ya.tipoNome].concat(_(ya)).some(function (Ga) { var Ha = /(\d{2,4})\s*x\s*(\d{2,4})\s*mm/i.exec(k(String(Ga || ""))); if (Ha) { Fa = [+Ha[1] / 1000, +Ha[2] / 1000]; return /eletrocalha|calha|leito/i.test(k(String(Ga))); } return false; });
if (Fa && Math.abs(Fa[0] - Ca) < 0.01 && Math.abs(Fa[1] - Da) < 0.01) { Ca = Fa[0]; Da = Fa[1]; }
if (Ea < K.trechoMin) return { conf: "baixa", motivo: "trecho com menos de 1 cm", dados: {} };
return { conf: Ba, motivo: "eletrocalha " + f(Ca * 1000, 0) + " × " + f(Da * 1000, 0) + " mm, " + f(Ea, 2) + " m — por " + Aa + (za.nSolidos > 1 ? "; " + za.nSolidos + " sólidos: vale o de maior profundidade" : ""),
dados: { larg: Ca, alt: Da, p1: ya.cena.eixo[0], p2: ya.cena.eixo[1], metros: Ea, nome: ya.tipoNome || ya.nome } };
}
function ga(ya) {
var za = [["sistema do IFC", ya.sistema], ["tipo", ya.tipoNome], ["camada", ya.camada], ["nome", ya.nome]], Aa, Ba;
function Ca(Da) {
Da = n(Da); var Ea = [];
if (/pluvia|chuva|\bap\b/.test(Da)) Ea.push("pluvial");
if (/ventila|\bve\b|\bvt\b/.test(Da)) Ea.push("ventilacao");
if (/esgoto|sanitari|cloaca|gordura|efluente|\bes\b/.test(Da)) Ea.push("esgoto");
if (/quente|\baq\b/.test(Da)) Ea.push("agua_quente");
if (/agua fria|\baf\b|potavel|\bfria\b/.test(Da)) Ea.push("agua_fria");
return Ea;
}
for (Aa = 0; Aa < za.length; Aa++) {
if (!za[Aa][1]) continue;
Ba = Ca(za[Aa][1]);
if (Ba.length === 1) return { sistema: Ba[0], fonte: za[Aa][0], conf: Aa < 2 ? "alta" : "media" };
if (Ba.length > 1) return { sistema: null, fonte: za[Aa][0], ambiguo: Ba };
}
return { sistema: null, fonte: "" };
}
function ha(ya) {
var za = ya.geo, Aa = ga(ya);
if (!Aa.sistema) return { conf: "baixa", motivo: Aa.ambiguo ? "o " + Aa.fonte + " cita mais de um sistema (" + Aa.ambiguo.join(", ") + ")" : "não diz a que sistema pertence (nem o sistema do IFC, nem o tipo, a camada ou o nome)", dados: {} };
var Ba = V(Aa.sistema), Ca = Aa.conf, Da = [], Ea = 0, Fa = "";
var Ga = Z(ya, /^diametro$/, /^diametro nominal$/, /^dn$/, /^bitola$/), Ha = Z(ya, /^nome$/), Ia = [];
if (Ga) Ia.push(["prop \"" + Ga.nome + "\"", String(Ga.valor)]);
if (Ha) Ia.push(["prop \"" + Ha.nome + "\"", String(Ha.valor)]);
Ia.push(["tipo", ya.tipoNome || ""]);
Ia.some(function (Na) { var Oa = /mm|dn|[øØ⌀∅]\s*\d/i.test(Na[1]) ? N(Na[1]) : (/^\s*\d+(?:[.,]\d+)?\s*$/.test(Na[1]) ? parseFloat(Na[1].replace(",", ".")) : null);
if (Oa && Oa < 1 && /^\s*\d+(?:[.,]\d+)?\s*$/.test(Na[1])) { Oa = Math.round(Oa * 1000 * 100) / 100; Da.push("\"" + Na[1].trim() + "\" lido como metro (" + Oa + " mm)"); }
if (Oa) { Ea = Math.round(Oa * 100) / 100; Fa = Na[0] + " (" + Oa + " mm)"; return true; } return false; });
if (!Ea) Ia.some(function (Na) {
var Oa = M(Na[1]), Pa = Aa.sistema === "agua_fria" || Aa.sistema === "agua_quente" ? Q : R;
if (Oa && Pa[Oa] != null) { Ea = Pa[Oa]; Fa = Na[0] + " (" + Oa + "\")"; Ca = U(Ca, "media"); Da.push("DN pela polegada do texto (equivalência comercial usual)"); return true; }
return false;
});
if (!Ea) {
var Ja = za && za.raio != null ? za.raio : null;
if (!Ja) return { conf: "baixa", motivo: "sem DN no texto nem raio na geometria", dados: { sistema: Aa.sistema } };
var Ka = 2 * Ja * 1000;
Ea = S(Ba.dns, Ka); Fa = "geometria (Ø externo " + f(Ka, 1) + " mm)";
Ca = U(Ca, "media"); Da.push("DN sem texto no IFC: do diâmetro externo da geometria (Ø " + f(Ka, 1) + " mm → DN " + Ea + ")");
}
var La = { sistema: Aa.sistema, material: Ba.material, dn: Ea, dnFonte: Fa, aviso: "", pontos: null, nome: ya.tipoNome || ya.nome, sistemaNome: Ba.nome };
if (Ba.dns.indexOf(Ea) < 0) { La.aviso = "DN " + Ea + " fora da lista do material (" + Ba.dns.join(", ") + ")"; Da.push(La.aviso + ": entra e fica pendente no orçamento"); Ca = U(Ca, "media"); }
if (!za || (za.tipo !== "varredura" && !(za.tipo === "extrusao" && za.forma === "circulo"))) return { conf: "baixa", motivo: "a geometria do IFC não é um tubo (varredura de disco ou extrusão circular)", dados: La };
var Ma = aa(ya);
if (!Ma.length) return { conf: "baixa", motivo: "a diretriz não tem trecho de 1 cm ou mais", dados: La };
La.pontos = Ma;
return { conf: Ca, motivo: Ba.nome + " DN " + Ea + " (" + Ba.material + ") — sistema pelo " + Aa.fonte + "; DN pelo " + Fa + (Da.length ? "; " + Da.join("; ") : ""), dados: La };
}
function ia(ya) {
var za = Z(ya, /^potencia\s*\(?w?\)?$/, /^potencia/);
var Aa = za ? Number(String(za.valor).replace(",", ".")) : NaN;
return isFinite(Aa) ? Aa : null;
}
function ja(ya) {
var za = Object.keys(Y(ya)).filter(function (Da) { return /^circuito/i.test(n(Da)); }).sort(), Aa;
for (Aa = 0; Aa < za.length; Aa++) {
var Ba = Y(ya)[za[Aa]]; if (Ba == null || Ba === "") continue;
var Ca = /^\s*(\d+)\s*[-–]?\s*(.*)$/.exec(String(Ba));
return { rotulo: Ca ? "C" + Ca[1] : String(Ba), descricao: Ca ? Ca[2] : "", n: Ca ? +Ca[1] : null };
}
return null;
}
function ka(ya) {
var za = ya.cena && ya.cena.centro;
return za ? { x: c(za[0]), y: c(za[1]), z: c(za[2]) } : null;
}
function la(ya) {
var za = ya.cena && ya.cena.caixa; if (!za) return null;
var Aa = [za.max[0] - za.min[0], za.max[1] - za.min[1], za.max[2] - za.min[2]].sort(function (Ba, Ca) { return Ca - Ba; });
return Aa;
}
function ma(ya) {
var za = $(ya), Aa = ka(ya), Ba = la(ya), Ca = ya.tipoClasse;
if (!Aa) return { classe: "fica", conf: "baixa", motivo: "sem posição lida", dados: {} };
var Da = Ca === "IFCJUNCTIONBOXTYPE" || Ca === "IFCLIGHTFIXTURETYPE" ? "alta" : "media";
var Ea = ia(ya), Fa = ja(ya), Ga = Z(ya, /tipo de ponto/);
if (Ca === "IFCLIGHTFIXTURETYPE" || /luminari|ponto de luz|fita.*led|\bled\b/.test(n(ya.tipoNome))) {
var Ha = /tubular/.test(za) ? "pc12s" : (/fita/.test(za) ? "spote" : "pq18e");
return { classe: "luminaria", conf: Da, motivo: "luminária \"" + (ya.tipoNome || ya.nome) + "\"" + (Ea != null ? ", " + f(Ea, 0) + " W" : ", sem potência no IFC") + (Fa ? ", " + Fa.rotulo : "") + " — por " + (Ca === "IFCLIGHTFIXTURETYPE" ? "tipo LIGHTFIXTURE" : "nome do tipo"),
dados: { pos: Aa, tipoId: Ha, potencia: Ea, circuito: Fa, origem: ya.tipoNome || ya.nome } };
}
if (Ca === "IFCJUNCTIONBOXTYPE" || /caixa|condulete|junction/.test(n(ya.tipoNome))) {
var Ia = na(ya, Aa);
if (Ia) return Ia;
var Ja = Ga ? n(String(Ga.valor)) : "";
if (Ga && /interruptor|comando|paralelo|intermedi|botao|pulsador/.test(Ja)) {
return { classe: "interruptor", conf: Da, motivo: "interruptor (\"Tipo de ponto\" = " + Ga.valor + ")", dados: { pos: Aa, tipoId: /intermedi/.test(Ja) ? "i1" : (/paralelo/.test(Ja) ? "p1" : "s1"), origem: ya.tipoNome || ya.nome, circuito: Fa } };
}
if (Ga && /tomada|forca|tug|tue|\bt\d/.test(Ja)) {
return { classe: "tomada", conf: Da, motivo: "tomada (\"Tipo de ponto\" = " + Ga.valor + ")" + (Ea != null ? ", " + f(Ea, 0) + " W" : ""), dados: { pos: Aa, tipoId: Ea != null && Ea > 1500 ? "t20" : "t10", potencia: Ea, origem: ya.tipoNome || ya.nome, circuito: Fa } };
}
var Ka = /metalic|condulete|galvan|aluminio/.test(za);
var La = /octogon/.test(za) ? "caixa_octogonal" : (Ba && Ba[0] >= 0.095 && Ba[1] >= 0.095 ? "caixa_4x4" : "caixa_4x2");
return { classe: "caixa", conf: Da, motivo: "caixa " + La.replace("caixa_", "") + (Ka ? " metálica" : " de PVC") + (Ba ? " (" + f(Ba[0] * 100, 1) + " × " + f(Ba[1] * 100, 1) + " cm)" : "") + " — sem \"Tipo de ponto\": fica caixa", dados: { pos: Aa, peca: La, material: Ka ? "metalica" : "pvc" } };
}
return { classe: "fica", conf: "baixa", motivo: "terminal \"" + (ya.tipoNome || ya.nome) + "\" sem regra (nem caixa, nem luminária)", dados: {} };
}
function na(ya, za) {
var Aa = n(ya.camada), Ba = /quadro de distribuicao|quadro/.test(Aa), Ca = X.test(String(ya.nome || "").trim());
if (!Ba && !Ca && !/quadro|painel/.test(n(ya.tipoNome))) return null;
if (!za) return { classe: "fica", conf: "baixa", motivo: "quadro sem posição lida", dados: {} };
var Da = Z(ya, /nominalcurrent|corrente nominal/);
return { classe: "quadro", conf: Ca && Ba ? "alta" : "media", motivo: "quadro \"" + (ya.nome || ya.tipoNome) + "\" — sem circuitos (o IFC não os traz)" + (Da ? "; corrente nominal " + Da.valor + " A só informativa" : ""),
dados: { pos: za, nome: String(ya.nome || ya.tipoNome || "QD"), correnteNominal: Da ? Da.valor : null, origem: ya.tipoNome || ya.nome } };
}
function oa(ya) {
if (ya.tipoClasse === "IFCFLOWMETERTYPE") return { classe: "fica", conf: "alta", motivo: "medidor (tipo FLOWMETER): o BIM não tem o equipamento — fica como IFC", dados: { medidor: true } };
var za = na(ya, ka(ya));
return za || { classe: "fica", conf: "baixa", motivo: "controlador \"" + (ya.nome || ya.tipoNome) + "\" que não parece quadro", dados: {} };
}
function pa(ya) {
var za = $(ya), Aa = ya.tipoClasse, Ba = null;
if (Aa === "IFCCABLECARRIERFITTINGTYPE" || /eletric|eletro|fiacao|condulete|eletrocalha/.test(za)) Ba = "eletrica";
else if (Aa === "IFCPIPEFITTINGTYPE" || /conexao.*(tubo|pvc)|joelho|luva|\bte\b|curva|tubo/.test(za)) Ba = "hidro";
if (!Ba) return { classe: "fica", conf: "baixa", motivo: "conexão sem família conhecida (nem elétrica, nem hidráulica)", dados: {} };
var Ca = Ba === "eletrica" ? (/eletrocalha|calha/.test(za) ? "eletrocalha" : (/eletroduto|conduite/.test(za) ? "eletroduto" : "")) : "";
return { classe: "conexao", conf: Aa ? "alta" : "media", motivo: "conexão " + (Ba === "eletrica" ? "elétrica" + (Ca ? " de " + Ca : "") : "hidráulica") + ": some se o sistema for convertido (o BIM gera as conexões)", dados: { familia: Ba, sub: Ca } };
}
function qa(ya) {
var za = String(ya.classeIfc || "").toUpperCase(), Aa, Ba = $(ya);
var Ca = { uid: ya.uid, eid: ya.eid != null ? ya.eid : ya.id, mid: ya.mid, arq: ya.arq, nome: ya.nome || ya.tipoNome || "", classeIfc: za, tipoNome: ya.tipoNome || "", camada: ya.camada || "" };
function Da(Fa, Ga) {
var Ha = Ga.conf, Ia = Ga.motivo;
if (Fa !== "fica" && Fa !== "conexao") {
if (ya.ajuste && ya.cena == null) { Ha = "baixa"; Ia = "sem calibração da posição: " + ya.ajuste; }
else if (ya.residuo != null && ya.residuo > K.residuo) { Ha = "baixa"; Ia = "a geometria lida não bate com a malha (" + f(ya.residuo * 100, 1) + " cm)"; }
else if (ya.residuo == null && ya.cena) { Ha = U(Ha, "media"); Ia += "; sem malha para conferir a posição"; }
}
if ((Fa === "caixa" || Fa === "tomada" || Fa === "interruptor") && Ga.dados && ya.geo && ya.geo.frente) {
var Ja = ya.geo.frente[0], Ka = -ya.geo.frente[1];
Ga.dados.rotY = Math.sqrt(Ja * Ja + Ka * Ka) > 0.5 ? Math.round(Math.atan2(Ja, Ka) * 10000) / 10000 : 0;
}
var La = { uid: Ca.uid, eid: Ca.eid, mid: Ca.mid, arq: Ca.arq, nome: Ca.nome, classeIfc: za, tipoNome: Ca.tipoNome, camada: Ca.camada, classe: Ha === "baixa" && Fa === "fica" ? "fica" : Fa, conf: Ha, motivo: Ia, dados: Ga.dados || {}, residuo: ya.residuo == null ? null : ya.residuo };
return La;
}
if (za === "IFCPIPESEGMENT" || ya.tipoClasse === "IFCPIPESEGMENTTYPE") { Aa = ha(ya); return Da("tubo", Aa); }
if (za === "IFCFLOWSEGMENT" || za === "IFCCABLESEGMENT" || za === "IFCCABLECARRIERSEGMENT") {
var Ea = ya.tipoClasse === "IFCCABLECARRIERSEGMENTTYPE";
if (Ea && /CABLETRAY|CABLELADDER|CABLETRUNKING/i.test(ya.predef) || /eletrocalha|bandeja|calha/.test(Ba) && !/eletroduto/.test(n(ya.tipoNome))) { Aa = fa(ya); return Da("eletrocalha", Aa); }
if (Ea && /CONDUIT/i.test(ya.predef) || /eletroduto|conduite/.test(Ba)) { Aa = ea(ya); return Da("eletroduto", Aa); }
if (!Ea && ya.tipoClasse === "" && ya.geo && ya.geo.tipo === "varredura" && /^(el|ed)\d*/i.test(String(ya.nome || ""))) { Aa = ea(ya); Aa.conf = U(Aa.conf, "baixa"); Aa.motivo = "sem tipo no IFC: só o nome e a geometria sugerem eletroduto (" + Aa.motivo + ")"; return Da("eletroduto", Aa); }
return Da("fica", { conf: "baixa", motivo: "segmento \"" + (ya.tipoNome || ya.nome) + "\" que não é eletroduto, eletrocalha nem tubo reconhecido", dados: {} });
}
if (ya.tipoClasse === "IFCFLOWMETERTYPE") { Aa = oa(ya); return Da(Aa.classe, Aa); }
if (ya.tipoClasse === "IFCJUNCTIONBOXTYPE" || ya.tipoClasse === "IFCLIGHTFIXTURETYPE" || za === "IFCFLOWTERMINAL" || za === "IFCLIGHTFIXTURE") { Aa = ma(ya); return Da(Aa.classe, Aa); }
if (za === "IFCFLOWCONTROLLER") { Aa = oa(ya); return Da(Aa.classe, Aa); }
if (za === "IFCFLOWFITTING") { Aa = pa(ya); return Da(Aa.classe, Aa); }
return Da("fica", { conf: "baixa", motivo: "classe " + za + " sem regra de conversão", dados: {} });
}
var ra = ["eletroduto", "eletrocalha", "caixa", "luminaria", "tomada", "interruptor", "quadro", "tubo", "conexao"];
var sa = { eletroduto: "Eletrodutos", eletrocalha: "Eletrocalhas", caixa: "Caixas", luminaria: "Luminárias", tomada: "Tomadas", interruptor: "Interruptores", quadro: "Quadros", tubo: "Tubos hidráulicos", conexao: "Conexões (somem junto do sistema)" };
function ta(ya) {
var za = L(ya), Aa = ya.map(qa), Ba = {}, Ca = [];
ra.forEach(function (Da) { Ba[Da] = { n: 0, alta: 0, media: 0, baixa: 0, aplicaveis: 0, metros: 0 }; });
Aa.forEach(function (Da) {
if (Da.classe === "fica") { Ca.push({ uid: Da.uid, nome: Da.nome, tipoNome: Da.tipoNome, classeIfc: Da.classeIfc, motivo: Da.motivo }); return; }
var Ea = Ba[Da.classe]; Ea.n++; Ea[Da.conf]++;
if (Da.conf !== "baixa") Ea.aplicaveis++;
var Fa = Da.dados || {};
if (Fa.pontos) Fa.pontos.forEach(function (Ga) { Ea.metros += ba(Ga); });
else if (Fa.metros) Ea.metros += Fa.metros;
if (Da.conf === "baixa") Ca.push({ uid: Da.uid, nome: Da.nome, tipoNome: Da.tipoNome, classeIfc: Da.classeIfc, motivo: Da.motivo, classe: Da.classe });
});
ra.forEach(function (Da) { Ba[Da].metros = d(Ba[Da].metros); });
return { itens: Aa, porClasse: Ba, ficam: Ca, ajuste: za, ORDEM: ra, ROTULO: sa, total: Aa.length };
}
function ua(ya, za) { return "ifci-" + String(ya).replace(/[^A-Za-z0-9]+/g, "_") + "-" + za; }
function va(ya, za) {
za = za || {};
var Aa = za.aceitar || {}, Ba = za.novoId || ua, Ca = [], Da = {}, Ea = 0, Fa = {}, Ga = [], Ha = {}, Ia = {}, Ja = {};
function Ka(Ta) { return Aa[Ta] !== false; }
function La(Ta) { Da[Ta] = (Da[Ta] || 0) + 1; }
function Ma(Ta) { if (Fa[Ta.uid]) return; Fa[Ta.uid] = 1; Ca.push({ op: "apagarIfc", uid: Ta.uid, arq: Ta.arq != null ? Ta.arq : null, eid: Ta.eid }); }
function Na(Ta, Ua, Va, Wa) { var Xa = Ta + "|" + Ua, Ya = Ja[Xa] || (Ja[Xa] = { tipo: Ta, nome: Ua, n: 0, m: 0 }); Ya.m += Va; if (Wa) Ya.n++; }
ya.itens.forEach(function (Ta) {
if (Ta.conf === "baixa" || Ta.classe === "fica" || Ta.classe === "conexao" || !Ka(Ta.classe)) return;
var Ua = Ta.dados || {}, Va;
if (Ta.classe === "eletroduto") {
Ua.pontos.forEach(function (Ya) {
for (Va = 0; Va + 1 < Ya.length; Va++) {
var Za = { op: "trecho", id: Ba(Ta.uid, Va), sistema: "eletrica", material: Ua.material, dn: Ua.dn, p1: ca(Ya[Va]), p2: ca(Ya[Va + 1]) };
if (Ua.aplicacao) Za.aplicacao = Ua.aplicacao;
Ca.push(Za);
var _a = r(o(Ya[Va + 1], Ya[Va])); Ha.eletroduto = (Ha.eletroduto || 0) + _a;
if (Ua.aco) {
if (Ua.dn > 40) Na("acima", Ua.nome, _a, !Va);
else if (Ua.leve) Na("leve", Ua.nome, _a, !Va);
} else if (Ua.flex && Ua.dn > 32) Na("flex", Ua.nome, _a, !Va);
}
});
if (Ua.aviso) Ga.push("Eletroduto \"" + Ua.nome + "\": " + Ua.aviso + " — entra no desenho e fica pendente no orçamento.");
La("eletroduto"); Ma(Ta);
} else if (Ta.classe === "eletrocalha") {
Ca.push({ op: "trecho", id: Ba(Ta.uid, 0), sistema: "bandeja", material: "eletrocalha", larg: Ua.larg, alt: Ua.alt, p1: ca(Ua.p1), p2: ca(Ua.p2) });
Ha.eletrocalha = (Ha.eletrocalha || 0) + Ua.metros;
La("eletrocalha"); Ma(Ta);
} else if (Ta.classe === "tubo") {
Ua.pontos.forEach(function (Ya) {
for (Va = 0; Va + 1 < Ya.length; Va++) {
Ca.push({ op: "trecho", id: Ba(Ta.uid, Va), sistema: Ua.sistema, material: Ua.material, dn: Ua.dn, p1: ca(Ya[Va]), p2: ca(Ya[Va + 1]) });
Ha.tubo = (Ha.tubo || 0) + r(o(Ya[Va + 1], Ya[Va]));
}
});
if (Ua.aviso) Ga.push("Tubo \"" + Ua.nome + "\" (" + Ua.sistemaNome + "): " + Ua.aviso + " — entra no desenho e fica pendente no orçamento.");
La("tubo"); Ma(Ta);
} else if (Ta.classe === "caixa") {
Ca.push({ op: "peca", id: Ba(Ta.uid, 0), peca: Ua.peca, sistema: "eletrica", material: Ua.material, x: Ua.pos.x, y: Ua.pos.y, z: Ua.pos.z, rotY: Ua.rotY || 0 });
La("caixa"); Ma(Ta);
} else if (Ta.classe === "luminaria") {
var Wa = { Potencia_W: Ua.potencia != null ? String(Ua.potencia) : "", Circuito_quadro: Ua.circuito ? Ua.circuito.rotulo : "", Origem: "IFC: " + Ua.origem };
Ca.push({ op: "familia", id: Ba(Ta.uid, 0), famId: "ra-luminaria", tipoId: Ua.tipoId, x: Ua.pos.x, y: Ua.pos.y, z: Ua.pos.z, rotY: 0, inst: Wa });
if (Ua.potencia == null) Ga.push("Luminária \"" + Ua.origem + "\": o IFC não traz a potência (W) — preencher.");
La("luminaria"); Ma(Ta);
} else if (Ta.classe === "tomada") {
Ca.push({ op: "familia", id: Ba(Ta.uid, 0), famId: "ra-tomada", tipoId: Ua.tipoId, x: Ua.pos.x, y: Ua.pos.y, z: Ua.pos.z, rotY: Ua.rotY || 0,
inst: { Circuito: Ua.circuito ? Ua.circuito.rotulo : "", Potencia_W: Ua.potencia != null ? Ua.potencia : "", Origem: "IFC: " + Ua.origem } });
La("tomada"); Ma(Ta);
} else if (Ta.classe === "interruptor") {
Ca.push({ op: "familia", id: Ba(Ta.uid, 0), famId: "ra-interruptor", tipoId: Ua.tipoId, x: Ua.pos.x, y: Ua.pos.y, z: Ua.pos.z, rotY: Ua.rotY || 0, inst: { Comandos: "", Origem: "IFC: " + Ua.origem } });
La("interruptor"); Ma(Ta);
} else if (Ta.classe === "quadro") {
var Xa = { versao: 1, origem: "IFC", circuitos: [], geral: null, alimentador: null };
Ca.push({ op: "familia", id: Ba(Ta.uid, 0), famId: "ele-quadro", tipoId: "pvc-12", x: Ua.pos.x, y: Ua.pos.y, z: Ua.pos.z, rotY: 0,
inst: { Nome: Ua.nome, Altura_montagem: 0, Projeto_eletrico: JSON.stringify(Xa), Origem: "IFC: " + Ua.origem } });
Ga.push("Quadro " + Ua.nome + ": o IFC não traz os circuitos — entra vazio; o dimensionamento fica com o projeto original.");
La("quadro"); Ma(Ta);
}
Ia[Ta.classe] = 1;
});
var Oa = !!(Da.eletroduto || Da.eletrocalha), Pa = !!Da.tubo, Qa = 0;
if (Ka("conexao")) ya.itens.forEach(function (Ta) {
if (Ta.classe !== "conexao" || Ta.conf === "baixa") return;
var Ua = Ta.dados && Ta.dados.familia;
var Va = Ta.dados && Ta.dados.sub, Wa = Va === "eletrocalha" ? !!Da.eletrocalha : (Va === "eletroduto" ? !!Da.eletroduto : Oa);
if ((Ua === "eletrica" && Wa) || (Ua === "hidro" && Pa)) { Ma(Ta); Qa++; }
});
if (Qa) Da.conexao = Qa;
Ea = Object.keys(Fa).length;
Object.keys(Ja).sort().forEach(function (Ta) {
var Ua = Ja[Ta], Va = Ua.n + " trecho(s), " + f(Ua.m, 1) + " m";
if (Ua.tipo === "leve") Ga.push(Ua.nome + " (" + Va + "): a SINAPI só tem o eletroduto de aço TIPO PESADO — orçado com a composição do pesado; conferir o preço do leve.");
else if (Ua.tipo === "flex") Ga.push(Ua.nome + " (" + Va + "): o BIM só tem o eletroduto flexível de PVC até DN 32 — sem composição; cotar.");
else Ga.push(Ua.nome + " (" + Va + "): a SINAPI 06/2026 não tem eletroduto de aço acima de 1 1/2\" — sem composição no orçamento; cotar.");
});
var Ra = {}; Ga = Ga.filter(function (Ta) { if (Ra[Ta]) return false; Ra[Ta] = 1; return true; });
Object.keys(Ha).forEach(function (Ta) { Ha[Ta] = d(Ha[Ta]); });
var Sa = Ca.length ? { op: "lote", id: za.loteId || "lote-ifcinst-" + Date.now(), origem: "ifc-instalacoes", pedido: "Converter instalações do IFC em peças editáveis", ops: Ca } : null;
return { lote: Sa, ops: Ca, criadas: Da, ocultados: Ea, conexoesOcultadas: Qa, metros: Ha, pendencias: Ga };
}
function wa(ya, za, Aa, Ba) {
var Ca = (za && za[Ba.id]) || {}, Da = null;
try { Da = F(ya, Ba.id, Aa); } catch (Ea) { Da = null; }
return { uid: Ba.uid, eid: Ba.id, id: Ba.id, mid: Ba.mid, arq: Ba.arq, classeIfc: String(Ba.classe || "").toUpperCase(), nome: k(Ba.nome || ""), caixaMalha: Ba.caixaMalha || null,
tipoNome: Ca.tipoNome || "", predef: Ca.predef || "", tipoClasse: Ca.tipoClasse || "", props: Ca.props || {}, psets: Ca.psets || {}, camada: Ca.camada || "", sistema: Ca.sistema || "", geo: Da };
}
var xa = {
lerPeca: F, indice: G, ajustar: L, classificar: qa, analisar: ta, gerarOps: va, prepararPeca: wa,
ORDEM: ra, ROTULO: sa, LIM: K,
_util: { dec: k, polegada: M, milimetros: N, sem: n, colocacao: y, eixo2: x, pontosTrecho: aa, caixaParaCena: I, paraCena: J, idDe: ua }
};
a.BimIfcInst = xa;
if (typeof module !== "undefined" && module.exports) module.exports = xa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
