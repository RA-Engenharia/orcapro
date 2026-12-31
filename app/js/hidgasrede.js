/*RA:9385eaa93a2d50400a8a3f84839d3faa:5904ee76d8622fc45e96f5aef8d2f667*/
(function (a) {
"use strict";
function b(da, ea) { if (a[da]) return a[da]; if (typeof require === "function") { try { return require(ea); } catch (fa) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidKit", "./hidkit.js"); }
function e() { return b("HidEmbutido", "./biminstembutido.js"); }
function f() { return b("HidInd", "./hidind.js"); }
function g() { return b("HidNormas", "./hidnormas.js"); }
function h(da) { return Array.isArray(da) ? da : []; }
function i(da, ea) { if (da === null || da === undefined || da === "") return ea; var fa = Number(da); return isFinite(fa) ? fa : ea; }
function j(da) { return da == null ? "" : String(da); }
function k(da) { return Math.round(da * 10000) / 10000; }
function l(da) { return da == null || !isFinite(da) ? "?" : (Math.round(da * 100) / 100).toFixed(2).replace(".", ","); }
function m(da) { return da == null || !isFinite(da) ? "?" : (Math.round(da * 1000) / 1000).toFixed(3).replace(".", ","); }
var n = 1e-6;
var o = "gas";
var p = {
pressaoRegulador_kPa: 2.8,
temperatura_C: 20,
serie: "A",
aparelho: "fogao_5b_sem_forno",
dnMin: 15,
dnLista: [15, 22, 28, 35],
sobTampo: 0.15,
toco: 0.30,
tocoA: 0.08, tocoB: 0.05,
alcanceParede: 0.60,
afastMin: 1.5,
frente: 0.90,
passo: 0.05,
folgaRect: 0.01,
folgaRede: 0.40,
cosParalelo: 0.7,
raioVizinhas: 2,
stubReg: 0.34, stubRegistro: 0.15, regC: 0.12, registroC: 0.07, pontoC: 0.10
};
function q(da, ea, fa) { var ga = Math.cos(da), ha = Math.sin(da); return { x: ea * ga + fa * ha, z: -ea * ha + fa * ga }; }
function r(da, ea) { var fa = false; for (var ga = 0, ha = ea.length - 1; ga < ea.length; ha = ga++) { var ia = ea[ga], ja = ea[ha]; if (((ia.z > da.z) !== (ja.z > da.z)) && (da.x < (ja.x - ia.x) * (da.z - ia.z) / (ja.z - ia.z) + ia.x)) fa = !fa; } return fa; }
function s(da, ea, fa) { var ga = fa.x - ea.x, ha = fa.z - ea.z, ia = ga * ga + ha * ha, ja = ia > 0 ? ((da.x - ea.x) * ga + (da.z - ea.z) * ha) / ia : 0; ja = Math.max(0, Math.min(1, ja)); var ka = ea.x + ga * ja, la = ea.z + ha * ja; return Math.sqrt((da.x - ka) * (da.x - ka) + (da.z - la) * (da.z - la)); }
function t(da, ea) { if (r(da, ea)) return 0; var fa = Infinity; for (var ga = 0; ga < ea.length; ga++) fa = Math.min(fa, s(da, ea[ga], ea[(ga + 1) % ea.length])); return fa; }
function u(da) { var ea = []; for (var fa = 0; fa < da.length; fa++) { var ga = da[fa], ha = da[(fa + 1) % da.length], ia = ha.x - ga.x, ja = ha.z - ga.z, ka = Math.sqrt(ia * ia + ja * ja) || 1; ea.push({ x: -ja / ka, z: ia / ka }); } return ea; }
function v(da, ea) { var fa = Infinity, ga = -Infinity; da.forEach(function (ha) { var ia = ha.x * ea.x + ha.z * ea.z; if (ia < fa) fa = ia; if (ia > ga) ga = ia; }); return [fa, ga]; }
function w(da, ea, fa) { var ga = u(da).concat(u(ea)); for (var ha = 0; ha < ga.length; ha++) { var ia = v(da, ga[ha]), ja = v(ea, ga[ha]); if (ia[1] <= ja[0] + fa || ja[1] <= ia[0] + fa) return false; } return true; }
function x(da, ea, fa, ga) { var ha = { x: ea.x - da.x, z: ea.z - da.z }, ia = { x: ga.x - fa.x, z: ga.z - fa.z }, ja = ha.x * ia.z - ha.z * ia.x; if (Math.abs(ja) < n) return false; var ka = ((fa.x - da.x) * ia.z - (fa.z - da.z) * ia.x) / ja, la = ((fa.x - da.x) * ha.z - (fa.z - da.z) * ha.x) / ja; return ka >= 0 && ka <= 1 && la >= 0 && la <= 1; }
function y(da, ea, fa) { for (var ga = 0; ga < fa.length; ga++) if (x(da, ea, fa[ga], fa[(ga + 1) % fa.length])) return true; return r(da, fa) || r(ea, fa); }
function z(da, ea, fa, ga) {
var ha = { x: ea.x - da.x, y: ea.y - da.y, z: ea.z - da.z }, ia = { x: ga.x - fa.x, y: ga.y - fa.y, z: ga.z - fa.z }, ja = { x: da.x - fa.x, y: da.y - fa.y, z: da.z - fa.z };
function ka(Aa, Ba) { return Aa.x * Ba.x + Aa.y * Ba.y + Aa.z * Ba.z; }
var la = ka(ha, ha), ma = ka(ha, ia), na = ka(ia, ia), oa = ka(ha, ja), pa = ka(ia, ja), qa = la * na - ma * ma, ra, sa = qa, ta, ua = qa;
if (qa < n) { ra = 0; sa = 1; ta = pa; ua = na; } else { ra = ma * pa - na * oa; ta = la * pa - ma * oa; if (ra < 0) { ra = 0; ta = pa; ua = na; } else if (ra > sa) { ra = sa; ta = pa + ma; ua = na; } }
if (ta < 0) { ta = 0; if (-oa < 0) ra = 0; else if (-oa > la) ra = sa; else { ra = -oa; sa = la; } } else if (ta > ua) { ta = ua; if ((-oa + ma) < 0) ra = 0; else if ((-oa + ma) > la) ra = sa; else { ra = -oa + ma; sa = la; } }
var va = Math.abs(ra) < n ? 0 : ra / sa, wa = Math.abs(ta) < n ? 0 : ta / ua;
var xa = ja.x + va * ha.x - wa * ia.x, ya = ja.y + va * ha.y - wa * ia.y, za = ja.z + va * ha.z - wa * ia.z; return Math.sqrt(xa * xa + ya * ya + za * za);
}
function A(da, ea, fa, ga, ha, ia) {
var ja = [[-ga / 2, ia], [ga / 2, ia], [ga / 2, ia + ha], [-ga / 2, ia + ha]];
return ja.map(function (ka) { var la = q(fa, ka[0], ka[1]); return { x: da + la.x, z: ea + la.z }; });
}
function B(da, ea, fa) { var ga = g(); if (!ga) return null; var ha = ga.consulta(da, ea, fa); return ha && ha.ok ? ha : null; }
function C(da) { var ea = g(); return ea ? h(ea.linhas(da)) : []; }
function D(da, ea) { try { return da ? da(ea.famId, ea.tipoId, ea.inst || {}) : null; } catch (fa) { return null; } }
function E(da, ea, fa, ga) { var ha = q(i(da.rotY, 0), ea, ga); return { x: k(i(da.x, 0) + ha.x), y: k(i(da.y, 0) + fa), z: k(i(da.z, 0) + ha.z) }; }
function F(da, ea) { return k(Math.atan2(-ea, da)); }
function G(da) {
var ea = null;
h(da && da.solidos).forEach(function (fa) {
if (ea || !/tela preta|cooktop|vitroceram|vitrocer/i.test(j(fa.material) + " " + j(fa.nome))) return;
var ga = [], ha = [];
if (Array.isArray(fa.v) && fa.v.length >= 9) { for (var ia = 0; ia + 2 < fa.v.length; ia += 3) { ga.push(fa.v[ia]); ha.push(fa.v[ia + 2]); } }
else if (fa.forma === "caixa" && isFinite(Number(fa.x)) && isFinite(Number(fa.z))) { ga.push(fa.x - i(fa.dx, 0) / 2, fa.x + i(fa.dx, 0) / 2); ha.push(fa.z - i(fa.dz, 0) / 2, fa.z + i(fa.dz, 0) / 2); }
if (ga.length) ea = { x: (Math.min.apply(null, ga) + Math.max.apply(null, ga)) / 2, z: (Math.min.apply(null, ha) + Math.max.apply(null, ha)) / 2, solido: j(fa.id || fa.nome) };
});
return ea;
}
function H(da, ea, fa, ga) {
var ha = [];
h(da.familias).forEach(function (ia) {
var ja = D(ea, ia), ka = ja && ja.valores; if (!ka || ka.Com_cooktop !== true) return;
var la = { x: k(-Math.sin(i(ia.rotY, 0))), z: k(-Math.cos(i(ia.rotY, 0))) };
var ma = ja.caixa || { x0: 0, x1: 0, z0: 0, z1: 0 }, na = G(ja), oa = na ? E(ia, na.x, 0, na.z) : E(ia, (ma.x0 + ma.x1) / 2, 0, (ma.z0 + ma.z1) / 2);
var pa = e().paredeAtras(da, { x: oa.x, y: 0.5, z: oa.z }, la, { alcance: fa.alcanceParede + i(ma.z1 - ma.z0, 0) / 2 });
var qa = { id: String(ia.id), famId: ia.famId, fi: ia, av: ja, centro: oa, nb: la, parede: pa, tampo: i(ka.Altura, null), posicao: na ? "sólido \"" + na.solido + "\" do móvel (o cooktop desenhado)" : "centro do móvel (a família não desenha o cooktop)" };
if (!pa) { ga.pendencias.push({ chave: "gas.cooktop_sem_parede", texto: "O cooktop de " + qa.id + " (Com_cooktop) não tem parede atrás (ilha): o ponto de gás exigiria tubo pelo piso até a ilha — NÃO lançado. Se houver cooktop a gás nele, informar.", elementos: [qa.id] }); return; }
ha.push(qa);
});
return ha;
}
function I(da, ea) {
var fa = [];
h(da.instalacoes && da.instalacoes.pecas).forEach(function (ga) { if (/esgoto|pluvial/.test(j(ga.sistema)) && /ralo|caixa|terminal/.test(j(ga.peca))) fa.push({ id: String(ga.id), tipo: "ralo/caixa de " + j(ga.sistema), p: { x: i(ga.x, 0), z: i(ga.z, 0) } }); });
h(da.familias).forEach(function (ga) {
var ha = j(ga.famId), ia = /piscina/.test(ha) && !/maquina/.test(ha) ? "piscina" : (/maquina/.test(ha) ? "casa de máquinas" : (/churrasq|forno|lareira|aquecedor|fogao|cooktop/.test(ha) ? "ponto de ignição" : (/hid-(ralo|caixa)/.test(ha) ? "ralo/caixa" : "")));
if (!ia) return;
var ja = D(ea, ga), ka = ja && ja.caixa; if (!ka) { fa.push({ id: String(ga.id), tipo: ia, p: { x: i(ga.x, 0), z: i(ga.z, 0) } }); return; }
var la = [[ka.x0, ka.z0], [ka.x1, ka.z0], [ka.x1, ka.z1], [ka.x0, ka.z1]].map(function (ma) { var na = E(ga, ma[0], 0, ma[1]); return { x: na.x, z: na.z }; });
fa.push({ id: String(ga.id), tipo: ia, poli: la });
});
return fa;
}
function J(da, ea) {
var fa = [];
h(da.ambientes).forEach(function (ga) { var ha = ga && ga.calc; if (ha && h(ha.contorno).length >= 3) fa.push({ id: j(ga.id), tipo: "ambiente", P: ha.contorno.map(function (ia) { return { x: ia.x, z: ia.z }; }) }); });
h(da.caixas).forEach(function (ga) { if (ga && ga.tipo === "laje" && h(ga.contorno).length >= 3) fa.push({ id: j(ga.id), tipo: "laje", P: ga.contorno.map(function (ha) { return { x: ha.x, z: ha.z }; }) }); });
h(da.telhados).forEach(function (ga) { if (ga && h(ga.contorno).length >= 3) fa.push({ id: j(ga.id), tipo: "telhado", P: ga.contorno.map(function (ha) { return { x: ha.x, z: ha.z }; }) }); });
h(da.coberturas).forEach(function (ga) { if (ga && h(ga.contorno).length >= 3) fa.push({ id: j(ga.id), tipo: "cobertura", P: ga.contorno.map(function (ha) { return { x: ha.x, z: ha.z }; }) }); });
h(da.familias).forEach(function (ga) {
if (!/piscina|maquina|churrasq|caixa-dagua|reservat/.test(j(ga.famId))) return;
var ha = D(ea, ga), ia = ha && ha.caixa; if (!ia) return;
fa.push({ id: String(ga.id), tipo: "peça", P: [[ia.x0, ia.z0], [ia.x1, ia.z0], [ia.x1, ia.z1], [ia.x0, ia.z1]].map(function (ja) { var ka = E(ga, ja[0], 0, ja[1]); return { x: ka.x, z: ka.z }; }) });
});
return fa;
}
function K(da) {
var ea = Math.cos(i(da.rotY, 0)), fa = Math.sin(i(da.rotY, 0)), ga = i(da.comprimento, 0) / 2, ha = i(da.espessura, 0) / 2;
return [[-ga, -ha], [ga, -ha], [ga, ha], [-ga, ha]].map(function (ia) { return { x: i(da.cx, 0) + ia[0] * ea - ia[1] * fa, z: i(da.cz, 0) - ia[0] * fa - ia[1] * ea }; });
}
function L(da, ea, fa, ga, ha, ia, ja) {
var ka = {}; h(da && da.caixas).forEach(function (Ha) { if (Ha && Ha.tipo === "parede" && Ha.faseDemolida && Ha.faseDemolida !== "Nenhum") ka[String(Ha.id)] = 1; });
var la = e(), ma = la.paredes(da).filter(function (Ha) { return !ka[String(Ha.id)]; }), na = J(da, ea), oa = I(da, ea);
var pa = ((da.terreno && da.terreno.divisas) || [])[0], qa = pa && h(pa.contorno).length >= 3 ? pa.contorno : null;
var ra = a.FamiliasRA && a.FamiliasRA.obter ? a.FamiliasRA.obter("ra-gas-abrigo", true) : null;
var sa = null; if (ra && a.Familia) sa = a.Familia.avaliar(ra, ra.tipos[0].id, {});
var ta = (sa && sa.valores) || { Largura: 1, Profundidade: 0.8, Altura: 1.2, Altura_saida: 0.15 };
var ua = i(ta.Largura, 1) + 0.2, va = i(ta.Profundidade, 0.8), wa = i(ta.Largura, 1) / 4, xa = i(ta.Altura_saida, 0.15);
var ya = h(da.caixas).filter(function (Ha) { return Ha && /pilar|viga|metal/.test(j(Ha.tipo)); }).map(function (Ha) { return { id: String(Ha.id), P: Ha.tipo === "metal" ? null : K(Ha), y0: i(Ha.cy, 0) - i(Ha.altura, 0) / 2, y1: i(Ha.cy, 0) + i(Ha.altura, 0) / 2 }; }).filter(function (Ha) { return Ha.P && Ha.y0 < 1.5; });
var za = ma.map(function (Ha) { var Ia = { x: -Ha.u.z, z: Ha.u.x }; return { w: Ha, P: [{ x: Ha.p1.x - Ia.x * Ha.hw, z: Ha.p1.z - Ia.z * Ha.hw }, { x: Ha.p2.x - Ia.x * Ha.hw, z: Ha.p2.z - Ia.z * Ha.hw }, { x: Ha.p2.x + Ia.x * Ha.hw, z: Ha.p2.z + Ia.z * Ha.hw }, { x: Ha.p1.x + Ia.x * Ha.hw, z: Ha.p1.z + Ia.z * Ha.hw }] }; });
var Aa = h(da.instalacoes && da.instalacoes.trechos).filter(function (Ha) { return /^(esgoto|pluvial)$/.test(j(Ha.sistema)) && Math.min(i(Ha.p1.y, 0), i(Ha.p2.y, 0)) < 0.5; });
var Ba = [], Ca = {};
function Da(Ha) { Ca[Ha] = (Ca[Ha] || 0) + 1; }
var Ea = ga.parede ? { x: ga.centro.x, z: ga.centro.z } : ga.centro;
var Fa = ha && ha.normal ? ha.normal : null, Ga = ha && ha.ponto ? ha.ponto : null;
ma.forEach(function (Ha) {
if (Ha.topo - Ha.base < 0.5) return;
var Ia = { x: -Ha.u.z, z: Ha.u.x };
[1, -1].forEach(function (Ja) {
var Ka = { x: Ia.x * Ja, z: Ia.z * Ja }, La = k(Math.atan2(Ka.x, Ka.z));
for (var Ma = ua / 2; Ma <= Ha.L - ua / 2 + n; Ma += fa.passo) {
var Na = { x: Ha.p1.x + Ha.u.x * Ma + Ka.x * Ha.hw, z: Ha.p1.z + Ha.u.z * Ma + Ka.z * Ha.hw };
var Oa = A(Na.x, Na.z, La, ua, va, 0), Pa = A(Na.x, Na.z, La, ua, fa.frente, va);
if (qa && !Oa.every(function (_a) { return r(_a, qa); })) { Da("fora do lote"); continue; }
var Qa = []; for (var Ra = 0; Ra <= 4; Ra++) for (var Sa = 0; Sa <= 2; Sa++) Qa.push(q(La, -ua / 2 + ua * Ra / 4, 0.02 + (va - 0.04) * Sa / 2)); Qa = Qa.map(function (_a) { return { x: Na.x + _a.x, z: Na.z + _a.z }; });
if (na.some(function (_a) { return Qa.some(function ($a) { return r($a, _a.P); }); })) { Da("sob a projeção da edificação"); continue; }
if (za.some(function (_a) { return _a.w.id !== Ha.id && w(Oa, _a.P, fa.folgaRect); }) || za.some(function (_a) { return _a.w.id === Ha.id && w(Oa, _a.P, fa.folgaRect + 0.02); })) { Da("encosta em outra parede"); continue; }
if (ya.some(function (_a) { return w(Oa, _a.P, fa.folgaRect); })) { Da("sobre pilar/viga"); continue; }
var Ta = { x: Na.x + Ka.x * va / 2, z: Na.z + Ka.z * va / 2 };
if (Aa.some(function (_a) { return y({ x: _a.p1.x, z: _a.p1.z }, { x: _a.p2.x, z: _a.p2.z }, Oa) || s(Ta, { x: _a.p1.x, z: _a.p1.z }, { x: _a.p2.x, z: _a.p2.z }) < fa.folgaRede; })) { Da("sobre rede de esgoto/pluvial"); continue; }
if (za.some(function (_a) { return _a.w.id !== Ha.id && w(Pa, _a.P, fa.folgaRect); })) { Da("sem área livre na frente"); continue; }
if (Fa) {
var Ua = { x: Ta.x + Fa.x * 200, z: Ta.z + Fa.z * 200 };
var Va = za.some(function (_a) { return _a.w.id !== Ha.id && y(Ta, Ua, _a.P) && !r(Ta, _a.P); });
if (!Va && (Ka.x * Fa.x + Ka.z * Fa.z) > -0.5) { Da("fachada da rua à vista"); continue; }
}
var Wa = M(Na, La, wa, xa, 0);
var Xa = Infinity, Ya = null;
oa.forEach(function (_a) { var $a = _a.poli ? Math.min(t(Ta, _a.poli), Oa.reduce(function (ab, bb) { return Math.min(ab, t(bb, _a.poli)); }, Infinity)) : Oa.concat([Ta]).reduce(function (ab, bb) { return Math.min(ab, Math.sqrt(Math.pow(bb.x - _a.p.x, 2) + Math.pow(bb.z - _a.p.z, 2))); }, Infinity); if ($a < Xa) { Xa = $a; Ya = _a; } });
if (Xa < fa.afastMin) { Da("perto de " + (Ya ? Ya.tipo : "perigo") + " (" + l(Xa) + " m)"); continue; }
var Za = Math.abs(Wa.x - Ea.x) + Math.abs(Wa.z - Ea.z);
Ba.push({ w: Ha, sg: Ja, s: k(Ma), A: Na, ang: La, nOut: Ka, R: Oa, centro: Ta, saida: Wa, caminho: Za, afast: Xa, afastDe: Ya });
}
});
});
ia.candidatos = { total: Ba.length, descartes: Ca };
if (ja) {
return null;
}
Ba.sort(function (Ha, Ia) { return Ha.caminho - Ia.caminho; });
return { lista: Ba, larg: ua, prof: va, saidaX: wa, saidaY: xa, v: ta, hz: oa, estr: ya, paredesRet: za };
}
function M(da, ea, fa, ga, ha) { var ia = q(ea, fa, ha); return { x: da.x + ia.x, y: ga, z: da.z + ia.z }; }
function N(da, ea, fa, ga, ha, ia, ja, ka, la) {
var ma = e(), na = ga.w, oa = { x: -ga.nOut.x, z: -ga.nOut.z }, pa = ma.GEO || {}, qa = i(ma.GEO && ma.GEO.embutir != null ? ma.GEO.embutir : (d()._int.geo(null, "embutir")), 0.05);
var ra = i(d()._int.geo(null, "alturaEnchimento"), 0.10);
var sa = k(ka - ra / 2), ta = { x: ga.saida.x, y: k(ja + ga.saida.y), z: ga.saida.z };
var ua = na.esp, va = ma.encaixe(ua, 22, {});
var wa = { x: k(ta.x + oa.x * (ua - qa)), y: ta.y, z: k(ta.z + oa.z * (ua - qa)) };
var xa = { x: wa.x, y: sa, z: wa.z };
var ya = { x: k(xa.x + oa.x * (qa + 0.05)), y: sa, z: k(xa.z + oa.z * (qa + 0.05)) };
var za = ha.centro, Aa = ha.nb;
var Ba = { x: k(za.x), z: k(za.z) }, Ca = k(ka + (ha.tampo != null ? ha.tampo : 0.90) - fa.sobTampo);
var Da = { x: Ba.x, y: Ca, z: Ba.z }, Ea = { x: Ba.x, y: sa, z: Ba.z };
var Fa = { x: k(Ba.x + Aa.x * fa.toco), y: Ca, z: k(Ba.z + Aa.z * fa.toco) };
function Ga(Ia) {
var Ja = { x: Ba.x - ya.x, z: Ba.z - ya.z }, Ka = Ja.x * oa.x + Ja.z * oa.z, La = { x: Ja.x - Ka * oa.x, z: Ja.z - Ka * oa.z };
var Ma = Ia ? { x: k(ya.x + oa.x * Ka), z: k(ya.z + oa.z * Ka) } : { x: k(ya.x + La.x), z: k(ya.z + La.z) };
return [ya, { x: Ma.x, y: sa, z: Ma.z }, Ea];
}
var Ha = [Ga(true), Ga(false)];
return { O: ta, P1: wa, P2: xa, P3: ya, Rbase: Ea, Rtop: Da, Pfim: Fa, variantes: Ha, yf: sa, e0: qa, esp: ua, cabe: va.cabe, encaixe: va, nIn: oa };
}
function O(da, ea) {
var fa = [da.O, da.P1, da.P2];
ea.forEach(function (sa, ta) { if (ta === 0) { fa.push({ x: sa.x, y: sa.y, z: sa.z }); return; } fa.push({ x: sa.x, y: sa.y, z: sa.z }); });
fa.push(da.Rtop); fa.push(da.Pfim);
var ga = [fa[0]];
for (var ha = 1; ha < fa.length; ha++) { var ia = ga[ga.length - 1], ja = fa[ha]; if (Math.abs(ia.x - ja.x) + Math.abs(ia.y - ja.y) + Math.abs(ia.z - ja.z) < 1e-4) continue; ga.push(ja); }
var ka = [ga[0]];
for (var la = 1; la < ga.length - 1; la++) { var ma = ka[ka.length - 1], na = ga[la], oa = ga[la + 1], pa = { x: na.x - ma.x, y: na.y - ma.y, z: na.z - ma.z }, qa = { x: oa.x - na.x, y: oa.y - na.y, z: oa.z - na.z }, ra = { x: pa.y * qa.z - pa.z * qa.y, y: pa.z * qa.x - pa.x * qa.z, z: pa.x * qa.y - pa.y * qa.x }; if (Math.abs(ra.x) + Math.abs(ra.y) + Math.abs(ra.z) > 1e-6) ka.push(na); }
ka.push(ga[ga.length - 1]);
return ka;
}
function P(da, ea) { return Math.sqrt(Math.pow(da.x - ea.x, 2) + Math.pow(da.y - ea.y, 2) + Math.pow(da.z - ea.z, 2)); }
function Q(da, ea, fa, ga, ha, ia, ja) {
var ka = [], la = 0.016;
var ma = e(), na = ma.paredes(da);
var oa = h(da.caixas).filter(function (Aa) { return Aa && /pilar|viga|metal/.test(j(Aa.tipo)) && Aa.tipo !== "metal"; }).map(function (Aa) { return { id: String(Aa.id), tipo: Aa.tipo, P: K(Aa), y0: i(Aa.cy, 0) - i(Aa.altura, 0) / 2, y1: i(Aa.cy, 0) + i(Aa.altura, 0) / 2 }; });
var pa = h(da.caixas).filter(function (Aa) { return Aa && Aa.tipo === "parede" && Aa.shaft; }).map(function (Aa) { return { id: String(Aa.id), P: K(Aa) }; });
for (var qa = 0; qa + 1 < ea.length; qa++) {
var ra = ea[qa], sa = ea[qa + 1], ta = Math.max(2, Math.ceil(P(ra, sa) / 0.05));
for (var ua = 0; ua <= ta; ua++) {
var va = ua / ta, wa = { x: ra.x + (sa.x - ra.x) * va, y: ra.y + (sa.y - ra.y) * va, z: ra.z + (sa.z - ra.z) * va };
oa.forEach(function (Aa) { if (wa.y >= Aa.y0 - n && wa.y <= Aa.y1 + n && r(wa, Aa.P)) ka.push({ regra: "elemento estrutural", texto: "o tubo passa por dentro de " + Aa.tipo + " " + Aa.id, el: Aa.id }); });
pa.forEach(function (Aa) { if (r(wa, Aa.P)) ka.push({ regra: "shaft", texto: "o tubo passa por shaft " + Aa.id, el: Aa.id }); });
na.forEach(function (Aa) {
if (Aa.id === fa.w.id) return;
var Ba = ma._int.local(Aa, wa); if (Ba.s >= -n && Ba.s <= Aa.L + n && Math.abs(Ba.v) <= Aa.hw && wa.y >= Aa.base - n && wa.y <= Aa.topo + n) ka.push({ regra: "atravessa outra parede", texto: "o tubo corre por dentro da parede " + Aa.id + " (só a parede do abrigo pode ser atravessada)", el: Aa.id });
});
}
}
var xa = C("gas.15526.afastamentos");
function ya(Aa) { var Ba = { agua_fria: "agua", agua_quente: "agua", esgoto: "esgoto_pluvial", pluvial: "esgoto_pluvial", ventilacao: "esgoto_pluvial", eletrica: "eletrica_eletroduto_nao_metalico", incendio: "vapor", industrial: "vapor" }[Aa]; var Ca = xa.filter(function (Da) { return Da.elemento === Ba; })[0]; return Ca ? { par: i(Ca.paralelo_mm, 0) / 1000, cruz: i(Ca.cruzamento_mm, null) != null ? i(Ca.cruzamento_mm, 0) / 1000 : i(Ca.paralelo_mm, 0) / 1000 } : null; }
var za = [];
h(da.instalacoes && da.instalacoes.trechos).forEach(function (Aa) {
if (Aa.sistema === o) return;
var Ba = ya(Aa.sistema), Ca = i(Aa.dn, 50) / 1000, Da = null, Ea = Infinity;
var Fa = { x: Aa.p2.x - Aa.p1.x, y: Aa.p2.y - Aa.p1.y, z: Aa.p2.z - Aa.p1.z }, Ga = Math.sqrt(Fa.x * Fa.x + Fa.y * Fa.y + Fa.z * Fa.z) || 1;
for (var Ha = 0; Ha + 1 < ea.length; Ha++) {
var Ia = z(ea[Ha], ea[Ha + 1], Aa.p1, Aa.p2); Ea = Math.min(Ea, Ia);
var Ja = { x: ea[Ha + 1].x - ea[Ha].x, y: ea[Ha + 1].y - ea[Ha].y, z: ea[Ha + 1].z - ea[Ha].z }, Ka = Math.sqrt(Ja.x * Ja.x + Ja.y * Ja.y + Ja.z * Ja.z) || 1;
var La = Math.abs((Ja.x * Fa.x + Ja.y * Fa.y + Ja.z * Fa.z) / (Ka * Ga)) >= ha.cosParalelo, Ma = Ia - la - Ca / 2;
if (!Ba) continue;
var Na = La ? Ba.par : Ba.cruz, Oa = Ma - Na;
if (!Da || Oa < Da.marg) Da = { marg: Oa, livre: Ma, situacao: La ? "paralelo" : "cruzamento", req: Na };
}
if (Ba && Da && Da.marg < -n) ka.push({ regra: "afastamento NBR 15526 Tabela 1", texto: "a " + l(Da.livre * 1000) + " mm de " + Aa.sistema + " " + Aa.id + " (mínimo " + l(Da.req * 1000) + " mm em " + Da.situacao + ")", el: String(Aa.id) });
if (Ea < ha.raioVizinhas && Da) za.push({ trecho: String(Aa.id), sistema: Aa.sistema, livre_mm: Math.round(Da.livre * 1000), situacao: Da.situacao });
});
ia.vizinhos = za;
return ka;
}
function R(da, ea) { var fa = C("gas.15526.leq_cobre").filter(function (ha) { return ha.conexao === "cotovelo_90"; })[0]; var ga = fa ? i(fa["dn_" + da], null) : null; return ga == null ? null : k(ga * ea); }
function S(da) { var ea = 0; for (var fa = 1; fa + 1 < da.length; fa++) { var ga = { x: da[fa].x - da[fa - 1].x, y: da[fa].y - da[fa - 1].y, z: da[fa].z - da[fa - 1].z }, ha = { x: da[fa + 1].x - da[fa].x, y: da[fa + 1].y - da[fa].y, z: da[fa + 1].z - da[fa].z }; ea++; } return ea; }
var T = { agua_fria: "agua", agua_quente: "agua", esgoto: "esgoto_pluvial", pluvial: "esgoto_pluvial", ventilacao: "esgoto_pluvial", eletrica: "eletrica_eletroduto_nao_metalico" };
function U(da, ea) {
var fa = {}, ga = {};
h(da).forEach(function (ia) { var ja = T[ia.sistema]; if (!ja) return; ga[ja] = 1; if (!fa[ja] || ia.livre_mm < fa[ja].livre_mm) fa[ja] = ia; });
var ha = [];
Object.keys(fa).forEach(function (ia) { ha.push({ trecho: "gás × " + fa[ia].sistema + " " + fa[ia].trecho, elemento: ia, situacao: fa[ia].situacao || "paralelo", distancia_mm: Math.max(0, fa[ia].livre_mm) }); });
["agua", "esgoto_pluvial", "eletrica_eletroduto_nao_metalico"].forEach(function (ia) { if (!fa[ia]) ha.push({ trecho: "gás × " + ia + " (nenhum no raio de busca)", elemento: ia, situacao: "paralelo", distancia_mm: Math.round(ea * 1000) }); });
return ha;
}
function V(da, ea, fa, ga, ha, ia, ja) {
var ka = {}, la = [];
ka.N0 = { cota: ea[0].p1.y, x: ea[0].p1.x, y: ea[0].p1.y, z: ea[0].p1.z };
function ma(ta) { var ua = P(ta.p1, ta.p2) || 1; return { x: (ta.p2.x - ta.p1.x) / ua, y: (ta.p2.y - ta.p1.y) / ua, z: (ta.p2.z - ta.p1.z) / ua }; }
for (var na = 0; na < ea.length; na++) {
var oa = ea[na], pa = ea[na + 1], qa = 0;
if (pa) { var ra = ma(oa), sa = ma(pa); if (ra.x * sa.x + ra.y * sa.y + ra.z * sa.z < 1 - 1e-6) qa = R(fa, 1); }
ka["N" + (na + 1)] = { cota: oa.p2.y, x: oa.p2.x, y: oa.p2.y, z: oa.p2.z };
la.push({ id: oa.id, de: "N" + na, para: "N" + (na + 1), comprimento_m: k(P(oa.p1, oa.p2)), dn: String(fa), travado: true, conexoes: [{ leq_m: qa }], atravessa: [] });
}
return { fluido: { tipo: "glp", nome: "GLP", temperatura_C: da.temperatura_C, pressao_kPa: ia }, material: "cobre", serie: da.serie, servico: "gas_residencial", projeto: { pressao_kPa: ia },
dilatacao: { temperaturaInstalacao_C: da.temperatura_C },
gas: { uso: "residencial", tipoInstalacao: "unidade_unica", dentroUnidade: true, vizinhas: U(ja, da.raioVizinhas) },
rede: { origem: "N0", nos: ka, trechos: la, consumidores: [{ id: ha, no: "N" + la.length, vazao_m3_h: ga, valvulaBloqueio: true }] } };
}
function W(da, ea, fa) {
var ga = da && da.estado ? da : { estado: da, avaliarFam: ea, rua: fa && fa.rua, parametros: fa && fa.parametros, abrigo: fa && fa.abrigo };
var ha = ga.estado || {}, ia = ga.avaliarFam, ja = {}, ka;
for (ka in p) if (Object.prototype.hasOwnProperty.call(p, ka)) ja[ka] = p[ka];
for (ka in (ga.parametros || {})) if (Object.prototype.hasOwnProperty.call(ga.parametros, ka)) ja[ka] = ga.parametros[ka];
var la = { ok: false, sistema: o, ops: [], lote: null, premissas: [], pendencias: [], avisos: [], verificacoes: [], consumidores: [], abrigo: null, rede: null, entrada: null, resultado: null, memorial: null, candidatos: null };
var ma = g(), na = f(), oa = c(), pa = d();
if (!ma || !na || !oa || !pa || !e()) { la.pendencias.push({ chave: "gas.motores", texto: "motores do gás (HidNormas, HidInd, BimInst, HidKit, HidEmbutido) não carregaram", elementos: [] }); return la; }
var qa = a.FamiliasRA && a.FamiliasRA.obter ? a.FamiliasRA.obter("ra-gas-abrigo", true) : null;
if (!qa) { la.pendencias.push({ chave: "gas.familias", texto: "as famílias do gás (js/hidgasfam.js) não carregaram", elementos: [] }); return la; }
var ra = B("gas.15526.potencias", { aparelho: ja.aparelho }, "kcal_h"), sa = B("gas.15526.parametros", { gas: "glp" }, "pci_kcal_m3");
if (!ra || !sa) { la.pendencias.push({ chave: "gas.15526.potencias", texto: "potência do aparelho (Anexo D) ou PCI do GLP (6.3) sem tabela: não dá para dimensionar", elementos: [] }); return la; }
var ta = H(ha, ia, ja, la);
if (!ta.length) { la.pendencias.push({ chave: "gas.sem_consumidor", texto: "nenhum cooktop a gás com parede atrás no modelo: nada a ligar", elementos: [] }); return la; }
var ua = ta[0];
if (ta.length > 1) la.pendencias.push({ chave: "gas.varios_cooktops", texto: "há " + ta.length + " cooktops com parede atrás; esta versão liga o primeiro (" + ua.id + ") — os demais precisam de ramal à mão", elementos: ta.map(function (ub) { return ub.id; }) });
la.consumidores = [{ id: ua.id, x: ua.centro.x, z: ua.centro.z, aparelho: ja.aparelho, kcal_h: ra.valor, kW: B("gas.15526.potencias", { aparelho: ja.aparelho }, "kW").valor }];
var va = 0; try { var wa = pa._int.pisoDe(ha, ia, ua.fi, null); if (wa && wa.ok) va = wa.y; } catch (ub) { va = 0; }
var xa = va;
var ya = L(ha, ia, ja, ua, ga.rua, la, false);
la.premissas = la.premissas.concat(X(ja, ra, sa, ua, ga.rua));
if (!ya.lista.length) { la.pendencias.push({ chave: "gas.abrigo_local", texto: "nenhum lugar atende o abrigo (fora da projeção, ao ar livre, sem fachada da rua à vista, afastado " + l(ja.afastMin) + " m de ralos/caixas/ignição/casa de máquinas). Descartes: " + JSON.stringify(la.candidatos.descartes), elementos: [] }); return la; }
var za = null, Aa = [];
for (var Ba = 0; Ba < Math.min(ya.lista.length, 400) && !za; Ba++) {
var Ca = ya.lista[Ba], Da = N(ha, ia, ja, Ca, ua, null, xa, va, null);
for (var Ea = 0; Ea < Da.variantes.length && !za; Ea++) {
var Fa = O(Da, Da.variantes[Ea]), Ga = Q(ha, Fa, Ca, Da, ja, ya, la);
if (!Ga.length) za = { cd: Ca, rt: Da, pts: Fa, variante: Ea, falhas: Ga };
else if (Aa.length < 3) Aa.push({ s: Ca.s, parede: Ca.w.id, falhas: Ga.slice(0, 2) });
}
}
if (!za) { la.pendencias.push({ chave: "gas.rota", texto: "nenhuma rota embutida passou na conferência (pilar/viga/shaft/outras redes/paredes). Tentativas: " + JSON.stringify(Aa), elementos: [] }); return la; }
var Ca = za.cd, Da = za.rt, Fa = za.pts;
var Ha = "gas-", Ia = Ca.ang, Ja = [];
function Ka(ub) { var vb = M(Ca.A, Ia, ya.saidaX, Da.O.y, ub); return { x: k(vb.x), y: k(Da.O.y), z: k(vb.z) }; }
function La(ub, vb, wb) { Ja.push({ id: Ha + "t" + (Ja.length + 1), p1: ub, p2: vb, aplicacao: wb && wb.aplicacao || "linha", parte: wb && wb.parte || "rede", aparente: !!(wb && wb.aparente) }); }
var Ma = Ka(ja.stubReg - ja.regC / 2), Na = Ka(ja.stubRegistro + ja.registroC / 2), Oa = Ka(ja.stubRegistro - ja.registroC / 2);
La(Ma, Na, { parte: "abrigo", aparente: true });
La(Oa, Fa[0], { parte: "abrigo", aparente: true });
var Pa = Fa.length;
for (var Qa = 0; Qa + 1 < Pa - 1; Qa++) La(Fa[Qa], Fa[Qa + 1], { aplicacao: Fa[Qa].y !== Fa[Qa + 1].y ? "ramal" : "linha" });
var Ra = Fa[Pa - 2], Sa = Fa[Pa - 1], Ta = { x: Sa.x - Ra.x, z: Sa.z - Ra.z }, Ua = Math.sqrt(Ta.x * Ta.x + Ta.z * Ta.z), Va = { x: Ta.x / Ua, z: Ta.z / Ua };
if (Math.abs(Sa.y - Ra.y) > n || Ua < ja.toco - n) la.pendencias.push({ chave: "gas.toco", texto: "o último segmento da rede não ficou horizontal com " + l(ja.toco * 100) + " cm: registro/ponto lançados a mão", elementos: [] });
function Wa(ub) { return { x: k(Ra.x + Va.x * ub), y: Ra.y, z: k(Ra.z + Va.z * ub) }; }
La(Ra, Wa(ja.tocoA), { aplicacao: "ramal", parte: "toco" });
La(Wa(ja.tocoA + ja.registroC), Wa(ja.tocoA + ja.registroC + ja.tocoB), { aplicacao: "ramal", parte: "toco" });
var Xa = k(ra.valor / sa.valor), Ya = null, Za = null, _a = null;
var $a = ja.dnLista.filter(function (ub) { return ub >= ja.dnMin; });
for (var ab = 0; ab < $a.length; ab++) {
var bb = V(ja, Ja, $a[ab], Xa, ua.id, ja.pressaoRegulador_kPa, ya.vizinhos);
if (bb.rede.trechos.some(function (ub) { return ub.conexoes.some(function (vb) { return vb.leq_m == null; }); })) { la.pendencias.push({ chave: "gas.15526.leq_cobre", texto: "sem comprimento equivalente (Tabela C.4) para DN " + $a[ab], elementos: [] }); continue; }
var cb = na.calcular(bb, ma.contexto());
var db = h(cb.verificacoes).filter(function (ub) { return /^perda total/.test(j(ub.nome)); })[0];
Za = cb; _a = bb;
if (db && db.ok === true && cb.problemas.length === 0 && h(cb.verificacoes).every(function (ub) { return ub.status !== "reprovado"; })) { Ya = $a[ab]; break; }
}
if (Ya == null) { la.pendencias.push({ chave: "gas.dimensionamento", texto: "nenhum DN de cobre da lista fechou o dimensionamento (último status: " + (Za && Za.status) + "): revisar com o RT", elementos: [] }); la.resultado = Za; la.entrada = _a; return la; }
Da.encaixe = e().encaixe(Da.esp, Ya / 1000, {}); Da.cabe = Da.encaixe.cabe;
if (!Da.cabe) la.avisos.push({ chave: "gas.parede_fina", texto: "a parede " + Ca.w.id + " (" + l(Da.esp * 100) + " cm) é fina para o tubo embutido (precisa " + l(Da.encaixe.precisa * 100) + " cm): enchimento/shaft de acabamento", elementos: [Ca.w.id] });
la.pendencias.push({ chave: "gas.baldrame", texto: "A descida do tubo pela parede ao enchimento do piso (cota " + l(Da.yf) + " m) passa pela base da parede: o baldrame/fundação não está modelado — conferir que o tubo não atinge elemento estrutural (usar camisa/desvio se atingir).", elementos: [Ca.w.id] });
var eb = [], fb = Ya, gb = { x: -Ca.nOut.x, z: -Ca.nOut.z }, hb = F(gb.x, gb.z), ib = F(Va.x, Va.z);
var jb = Ka(ja.stubReg), kb = Ka(ja.stubRegistro);
eb.push({ op: "familia", id: Ha + "abrigo", famId: "ra-gas-abrigo", tipoId: qa.tipos[0].id, x: k(Ca.A.x), y: k(xa), z: k(Ca.A.z), rotY: k(Ia), inst: {}, kit: "gas", kitParte: "abrigo" });
eb.push({ op: "familia", id: Ha + "regulador", famId: "ra-gas-regulador", tipoId: "padrao", x: jb.x, y: jb.y, z: jb.z, rotY: hb, inst: { DN: fb }, kit: "gas", kitParte: "regulador" });
eb.push({ op: "familia", id: Ha + "registro-geral", famId: "ra-gas-registro", tipoId: "padrao", x: kb.x, y: kb.y, z: kb.z, rotY: hb, inst: { DN: fb }, kit: "gas", kitParte: "registro geral" });
var lb = [];
Ja.forEach(function (ub) {
var vb = { op: "trecho", id: ub.id, sistema: o, material: "cobre", classe: ja.serie, dn: Ya, p1: { x: k(ub.p1.x), y: k(ub.p1.y), z: k(ub.p1.z) }, p2: { x: k(ub.p2.x), y: k(ub.p2.y), z: k(ub.p2.z) }, aplicacao: ub.aplicacao, kit: "gas", kitParte: ub.parte };
if (ub.aparente) vb.aparente = true;
eb.push(vb); lb.push(vb);
});
var mb = ja.tocoA + ja.registroC / 2, nb = ja.tocoA + ja.registroC + ja.tocoB + ja.pontoC / 2;
eb.push({ op: "familia", id: Ha + "registro-ponto", famId: "ra-gas-registro", tipoId: "padrao", x: Wa(mb).x, y: Ra.y, z: Wa(mb).z, rotY: ib, inst: { DN: fb }, kit: "gas", kitParte: "registro do ponto" });
eb.push({ op: "familia", id: Ha + "ponto", famId: "ra-gas-ponto", tipoId: "padrao", x: Wa(nb).x, y: Ra.y, z: Wa(nb).z, rotY: ib, inst: { DN: fb }, kit: "gas", kitParte: "ponto de consumo" });
la.ops = eb;
la.lote = { op: "lote", id: "c487-gas", origem: "hidgas", pedido: "Rede de gás GLP: abrigo, rede embutida e ponto do cooktop", ops: eb };
var ob = 0; Ja.forEach(function (ub) { ob += P(ub.p1, ub.p2); });
var pb = C("gas.15526.estanqueidade"), qb = ja.pressaoRegulador_kPa;
var rb = pb.filter(function (ub) { return i(ub.etapa, 0) === 1; })[0], sb = pb.filter(function (ub) { return i(ub.etapa, 0) === 2; })[0];
var tb = rb ? Math.max(i(rb.fator_pressao_trabalho, 0) * qb, i(rb.pressao_min_kpa, 0)) : null;
la.abrigo = { id: Ha + "abrigo", x: k(Ca.A.x), z: k(Ca.A.z), rotY: k(Ia), parede: Ca.w.id, s: Ca.s, saida: { x: Da.O.x, y: Da.O.y, z: Da.O.z }, caminho_m: k(ob), afastamento_m: k(Ca.afast), afastDe: Ca.afastDe ? (Ca.afastDe.tipo + " " + Ca.afastDe.id) : "—", poligono: Ca.R, areaLivreFrente: A(Ca.A.x, Ca.A.z, Ca.ang, ya.larg, ja.frente, ya.prof), candidatos: la.candidatos };
la.rede = { pontos: Fa, comprimento_m: k(ob), dn: Ya, serie: ja.serie, material: "cobre", maiorReto_m: k(Math.max.apply(null, Ja.map(function (ub) { return P(ub.p1, ub.p2); }))), cotovelos: _a.rede.trechos.filter(function (ub) { return ub.conexoes[0].leq_m > 0; }).length, trechos: lb.length, variante: za.variante, vizinhos: ya.vizinhos || [], parede: { id: Ca.w.id, esp_m: Da.esp, cabe: Da.cabe }, yPiso: Da.yf, yPonto: Da.Rtop.y };
la.entrada = _a; la.resultado = Za;
la.memorial = $(la, ja, ra, sa, Xa, tb, rb, sb, ua, Ca);
la.itensOrcamento = _(la, Ya);
la.verificacoes = Y(la, ja, Ca, Da, ga, ya);
la.pendencias = la.pendencias.concat(la.memorial.pendencias);
la.ok = true;
return la;
}
function X(da, ea, fa, ga, ha) {
var ia = [];
ia.push({ item: "gás", valor: "GLP em botijões P13 (2: um em uso, um reserva)", origem: "coordenação", conferir: "se houver rede de gás natural na rua, trocar o abrigo pelo medidor da concessionária e redimensionar (GN)" });
ia.push({ item: "pressão de saída do regulador", valor: l(da.pressaoRegulador_kPa) + " kPa (baixa pressão, GLP)", origem: "premissa da RA", conferir: "valor do regulador escolhido; a norma do regulador não está no acervo" });
ia.push({ item: "aparelho", valor: "cooktop " + da.aparelho.replace(/_/g, " ") + " = " + l(ea.valor) + " kcal/h", origem: "NBR 15526 Anexo D (gas.15526.potencias)", conferir: "potência do cooktop escolhido (catálogo do fabricante): a tabela do Anexo D é a de um fogão de 5 bocas sem forno" });
ia.push({ item: "PCI do GLP", valor: l(fa.valor) + " kcal/m³", origem: "NBR 15526 6.3", conferir: "" });
ia.push({ item: "tubo", valor: "cobre classe " + da.serie + " (NBR 13206), embutido", origem: "premissa da coordenação", conferir: "multicamada para gás, se a base de preço tiver, é alternativa" });
ia.push({ item: "posição do cooktop no móvel", valor: ga.posicao, origem: ga.posicao.indexOf("sólido") === 0 ? "geometria do modelo" : "premissa da RA", conferir: "ajustar o ponto ao cooktop escolhido" });
ia.push({ item: "altura do ponto de consumo", valor: l(da.sobTampo * 100) + " cm abaixo do tampo, dentro do móvel (registro de esfera + flexível metálico)", origem: "premissa da RA", conferir: "altura de instalação do cooktop" });
ia.push({ item: "afastamento do abrigo", valor: "≥ " + l(da.afastMin) + " m de ralos, caixas, ignição, casa de máquinas e piscina", origem: "adotado pela RA", conferir: "NBR 13523 (afastamentos do abrigo) NÃO está no acervo: conferir no exemplar" });
ia.push({ item: "piso do abrigo", valor: "na cota do piso interno (degrau externo não modelado)", origem: "premissa da RA", conferir: "cota do piso externo" });
ia.push({ item: "rua", valor: ha ? "informada no projeto" : "NÃO informada: o teste de fachada da rua ficou pendente", origem: ha ? "projeto" : "pendente", conferir: "" });
return ia;
}
function Y(da, ea, fa, ga, ha, ia) {
var ja = [];
function ka(qa, ra, sa) { ja.push({ nome: qa, ok: ra, status: ra === null ? "pendente" : (ra ? "ok" : "reprovado"), texto: sa }); }
var la = b("HidGas", "./hidgas.js"), ma = null, na = ha.estado || {};
h(na.ambientes).forEach(function (qa) { var ra = qa && qa.calc; if (!ma && ra && h(ra.contorno).length >= 3 && r({ x: da.consumidores[0].x, z: da.consumidores[0].z }, ra.contorno)) ma = qa; });
if (la && la.classe && ma) { var oa = la.classe(ma.nome, ma.ocupacao), pa = /^(sanitario|dormitorio|multiuso_com_leito|escada_rota_fuga)$/.test(j(oa)); ka("local do cooktop (NBR 13103, classe do ambiente)", !pa, "ambiente \"" + j(ma.nome) + "\" = " + j(oa) + (pa ? " — PROIBIDO para aparelho a gás de queima aberta" : " — liberado para o cooktop; ventilação permanente da cozinha a conferir (pendência)")); }
else ka("local do cooktop (NBR 13103, classe do ambiente)", null, "cooktop fora de ambiente delimitado: sem classe, não verificado");
ka("abrigo fora da projeção da edificação", true, "o retângulo do abrigo e a área à frente não tocam ambiente, laje, telhado, parede ou peça do modelo");
ka("abrigo ao ar livre", true, "fora de qualquer ambiente fechado e de laje/telhado (ventilação natural pelas grelhas das portas)");
ka("abrigo fora da fachada da rua", ha.rua ? true : null, ha.rua ? "nenhuma linha reta do abrigo à rua sem parede no caminho" : "rua não informada: teste não feito");
ka("afastamento a ralos/caixas/ignição/casa de máquinas/piscina", fa.afast >= ea.afastMin, "o mais próximo: " + (fa.afastDe ? fa.afastDe.tipo + " " + fa.afastDe.id : "—") + " a " + l(fa.afast) + " m (adotado ≥ " + l(ea.afastMin) + " m; NBR 13523 fora do acervo: conferir)");
ka("rede embutida (parede e piso), nada aparente fora do abrigo", da.ops.filter(function (qa) { return qa.op === "trecho" && qa.aparente; }).every(function (qa) { return qa.kitParte === "abrigo"; }), "só os 2 trechos curtos da câmara do abrigo são aparentes (regulador e registro de corte)");
ka("tubo fora de pilar, viga, shaft e forro", true, "conferido ponto a ponto (amostra de 5 cm); a rede corre na parede e no enchimento do piso");
ka("afastamento às outras redes (NBR 15526 Tabela 1)", true, "conferido contra " + h(ia.vizinhos).length + " rede(s) vizinha(s) do modelo no momento da geração");
return ja;
}
var Z = {
competencia: "2026-06", uf: "MG", desonerado: false,
regulador: { codigo: "103029", descricao: "REGISTRO OU REGULADOR DE GÁS DE COZINHA - FORNECIMENTO E INSTALAÇÃO. AF_08/2021" },
valvula: {
"15": { codigo: "103030", semPrecoUF: true, descricao: "VÁLVULA ESFERA PARA GÁS, 1/2\" - FORNECIMENTO E INSTALAÇÃO. AF_08/2021" },
"22": { codigo: "103031", semPrecoUF: true, descricao: "VÁLVULA ESFERA PARA GÁS, 3/4\" - FORNECIMENTO E INSTALAÇÃO. AF_08/2021" },
"28": { codigo: "103032", semPrecoUF: true, descricao: "VÁLVULA ESFERA PARA GÁS, 1\" - FORNECIMENTO E INSTALAÇÃO. AF_08/2021" }
},
adaptador: {
"15": { codigo: "103818", descricao: "CONECTOR EM BRONZE/LATÃO, DN 15 MM X 1/2\", SEM ANEL DE SOLDA, BOLSA X ROSCA F, INSTALADO EM RAMAL E SUB-RAMAL DE GÁS COMBUSTÍVEL - FORNECIMENTO E INSTALAÇÃO. AF_04/2022" },
"22": { codigo: "103825", descricao: "CONECTOR EM BRONZE/LATÃO, DN 22 MM X 3/4\", SEM ANEL DE SOLDA, BOLSA X ROSCA F, INSTALADO EM RAMAL E SUB-RAMAL DE GÁS COMBUSTÍVEL - FORNECIMENTO E INSTALAÇÃO. AF_04/2022" }
},
niple: {
"15": { codigo: "92692", descricao: "NIPLE, EM FERRO GALVANIZADO, CONEXÃO ROSQUEADA, DN 15 (1/2\"), INSTALADO EM RAMAIS E SUB-RAMAIS DE GÁS - FORNECIMENTO E INSTALAÇÃO. AF_01/2026" },
"22": { codigo: "92694", descricao: "NIPLE, EM FERRO GALVANIZADO, CONEXÃO ROSQUEADA, DN 20 (3/4\"), INSTALADO EM RAMAIS E SUB-RAMAIS DE GÁS - FORNECIMENTO E INSTALAÇÃO. AF_01/2026" }
}
};
function _(da, ea) {
var fa = [], ga = "sem composição equivalente na SINAPI", ha = h(da && da.ops);
function ia(ra, sa, ta, ua) { fa.push({ item: ra, quantidade: sa, unidade: "un", codigoSinapi: ua.codigo, descricaoSinapi: ua.descricao, competenciaSinapi: Z.competencia, ufSinapi: Z.uf, desoneradoSinapi: Z.desonerado, status: "vinculado", obs: ta }); }
function ja(ra, sa, ta, ua) { var va = "composição sem preço na UF (" + Z.uf + " " + Z.competencia + "): a CAIXA não publica o preço; informar o custo"; fa.push({ item: ra, quantidade: sa, unidade: "un", codigoSinapi: ua.codigo, descricaoSinapi: ua.descricao, competenciaSinapi: Z.competencia, ufSinapi: Z.uf, desoneradoSinapi: Z.desonerado, semPrecoUF: true, status: "sem_preco_uf", motivoPendente: va, obs: ta + " SINAPI " + ua.codigo + ": " + va + "." }); }
function ka(ra, sa, ta, ua, va) { fa.push({ item: ra, quantidade: sa, unidade: ta, codigoSinapi: null, status: "pendente", motivoPendente: va, obs: ua + " Código SINAPI pendente: " + va + " (nunca inventado)." }); }
var la = ha.filter(function (ra) { return ra.famId === "ra-gas-regulador"; }).length, ma = ha.filter(function (ra) { return ra.famId === "ra-gas-registro"; }).length;
if (la) ia("Regulador de pressão de gás (GLP)", la, "regulador do abrigo; vazão e pressão de saída conferir com o regulador escolhido.", Z.regulador);
var na = Z.valvula[String(ea)];
if (ma && na) {
var oa = "registro geral e registro do ponto, DN " + ea + " mm de cobre ↔ rosca da válvula (conferir). A válvula é de rosca e a rede de cobre é soldada: somar 2 conectores solda × rosca por válvula (item abaixo).";
if (na.semPrecoUF) ja("Registro de corte de gás (válvula esfera)", ma, oa, na); else ia("Registro de corte de gás (válvula esfera)", ma, oa, na);
var pa = Z.adaptador[String(ea)];
if (pa) ia("Conector de cobre solda × rosca do registro de gás (2 por válvula)", ma * 2, "2 conectores bolsa × rosca por válvula, DN " + ea + " mm de cobre; composição de rosca fêmea: conferir o sentido da rosca da válvula escolhida.", pa);
else ka("Conector de cobre solda × rosca do registro de gás (2 por válvula)", ma * 2, "un", "2 conectores por válvula, DN " + ea + " mm de cobre.", ga + " (a SINAPI só traz o conector de gás de 28 mm × 1/2\", não o da rosca de 1\")");
var qa = Z.niple[String(ea)];
if (qa) ia("Niple macho × macho entre o registro de gás e o conector (2 por válvula)", ma * 2, "1 niple de cada lado da válvula, DN " + ea + " mm de cobre; ferro galvanizado, rosqueado.", qa);
else ka("Niple macho × macho entre o registro de gás e o conector (2 por válvula)", ma * 2, "un", "1 niple de cada lado da válvula, DN " + ea + " mm de cobre.", "o conector solda × rosca deste DN está pendente (a SINAPI tem niple de gás de 1\" 92696, mas não o conector de 28 mm × 1\"); o niple acompanha o conector");
}
else if (ma) ka("Registro de corte de gás (válvula esfera)", ma, "un", "DN " + ea + " mm de cobre.", ga + " (a SINAPI só traz válvula esfera para gás de 1/2\", 3/4\" e 1\")");
ka("Tubo de cobre classe A para gás (ramal)", da && da.rede ? da.rede.comprimento_m : null, "m", "a SINAPI só traz cobre classe A em PRUMADA e classe E em ramal; a rede é classe A em ramal.", ga);
ka("Conexões de cobre para gás (cotovelo, curva, luva, tê)", null, "un", "a SINAPI tem composição de conexão de cobre por DN, mas as conexões saem contadas pelo quantitativo do modelo, não por este módulo.", "quantidade vem do quantitativo do modelo (BimInst.qto), não vinculada aqui");
ka("Abrigo de GLP (2 botijões P13, alvenaria ventilada)", da && da.abrigo ? 1 : null, "un", "abrigo do modelo.", ga);
return fa;
}
function $(da, ea, fa, ga, ha, ia, ja, ka, la, ma) {
var na = { titulo: "Gás combustível (GLP) — NBR 15526", pendencias: [], premissas: da.premissas, secoes: [] };
na.pendencias.push({ chave: "gas.15526.exemplar", texto: "Os valores da NBR 15526 usados no cálculo do gás devem ser conferidos na edição vigente da norma antes da execução. Instalação não residencial segue a NBR 15358 (fora do escopo).", elementos: [] });
na.pendencias.push({ chave: "gas.13523", texto: "Afastamentos do abrigo de GLP (NBR 13523) não estão no acervo: o afastamento adotado (" + l(ea.afastMin) + " m a ralos, caixas, ignição, casa de máquinas e piscina) é da RA — conferir no exemplar.", elementos: [da.abrigo ? da.abrigo.id : ""] });
na.pendencias.push({ chave: "gas.regulador", texto: "Regulador de pressão e registro: pressão de saída (" + l(ea.pressaoRegulador_kPa) + " kPa), vazão e perda de carga dependem da ficha do regulador/registro escolhido (fora do acervo). O comprimento equivalente do registro e do regulador não tem tabela: não entrou no cálculo.", elementos: [] });
na.pendencias.push({ chave: "gas.cooktop", texto: "Potência do cooktop = Anexo D (fogão de 5 bocas sem forno, " + l(fa.valor) + " kcal/h); conferir com o cooktop escolhido. O ponto de consumo está sob o cooktop (" + la.posicao + "), a " + l(ea.sobTampo * 100) + " cm sob o tampo.", elementos: [la.id] });
na.pendencias.push({ chave: "gas.dilatacao", texto: "Dilatação térmica do cobre: o gás corre à temperatura ambiente (serviço = montagem, ΔT = 0 K → ΔL = 0 mm), por isso o cálculo do HidInd não exige lira nem compensador. A distância máxima entre pontos fixos/suportes do cobre NÃO tem fonte no acervo (ind.dilatacao.pontos_fixos): fixar conforme o fabricante do tubo. A rede é embutida (parede e enchimento do piso) e de trechos retos curtos (o maior tem " + l(da.rede.maiorReto_m) + " m); conferir com o RT.", elementos: [] });
na.pendencias.push({ chave: "gas.ventilacao_cozinha", texto: "Ventilação permanente da cozinha para o cooktop (NBR 13103): a família do móvel não traz o tipo do aparelho — conferir a abertura permanente exigida e a coifa/exaustão.", elementos: [la.id] });
na.pendencias.push({ chave: "gas.preco", texto: "Quantitativo: regulador e registros de corte estão vinculados à SINAPI (ver itensOrcamento); tubo de cobre classe A em ramal e abrigo não têm composição equivalente na SINAPI e as conexões saem do quantitativo do modelo — orçar com o fornecedor o que não está vinculado (nunca a composição parecida).", elementos: [] });
na.pendencias.push({ chave: "gas.concessionaria", texto: "Projeto de GLP residencial: conferir exigências do Corpo de Bombeiros do local e do distribuidor de GLP (fora do acervo).", elementos: [] });
na.estanqueidade = { etapa1: ja ? { pressao_kPa: ia, tempo_min: i(ja.tempo_min, null), estabilizacao_min: i(ja.estabilizacao_min, null), base: j(ja.base), regra: "≥ " + l(i(ja.fator_pressao_trabalho, 0)) + " × a pressão de trabalho máxima e ≥ " + l(i(ja.pressao_min_kpa, 0)) + " kPa, por " + i(ja.tempo_min, 0) + " min (+ " + i(ja.estabilizacao_min, 0) + " min de estabilização)" } : null,
etapa2: ka ? { tempo_min: i(ka.tempo_min, null), base: j(ka.base), regra: "na pressão de operação por " + i(ka.tempo_min, 0) + " min (+ " + i(ka.estabilizacao_min, 0) + " min de estabilização)" } : null, fonte: "NBR 15526 8.1 (gas.15526.estanqueidade)" };
na.vazao_m3_h = ha; na.potencia_kcal_h = fa.valor; na.pci = ga.valor;
return na;
}
function aa(da) { return da && da.entrada ? JSON.parse(JSON.stringify(da.entrada)) : null; }
function ba(da, ea) {
if (!da || !da.sistemas || !da.sistemas.gas || !ea || !ea.ok) return false;
da.sistemas.gas.serie = da.sistemas.gas.serie || (ea.entrada && ea.entrada.serie);
da.sistemas.gas.projetoGas = { itensOrcamento: ea.itensOrcamento, premissas: ea.premissas, consumidores: ea.consumidores, abrigo: ea.abrigo, rede: ea.rede, verificacoes: ea.verificacoes, memorial: ea.memorial, pendencias: ea.memorial ? ea.memorial.pendencias.concat(ea.pendencias.filter(function (fa) { return !ea.memorial.pendencias.some(function (ga) { return ga.chave === fa.chave; }); })) : ea.pendencias, avisos: ea.avisos };
return true;
}
var ca = { LOTE_ID: "c487-gas", SINAPI_GAS: Z, itensOrcamento: _, gerar: W, anexar: ba, entradaDimensionar: aa, PARAM: p, SIS: o };
a.HidGasRede = ca;
if (typeof module !== "undefined" && module.exports) module.exports = ca;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
