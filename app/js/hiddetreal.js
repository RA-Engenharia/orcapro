/*RA:971c0dc5e44ad8a1daa1c8d577a2113d:8d21bbdd21582a4b2ef8de8b32943f89*/
(function (a) {
"use strict";
function b(Ga, Ha) { if (a[Ga]) return a[Ga]; if (typeof require === "function") { try { return require(Ha); } catch (Ia) {} } return null; }
function c() { return b("HidPecaReal", "./hidpecareal.js"); }
function d() { return b("HidGeo", "./biminstgeo.js"); }
function e() { return b("HidCI", "./hidcigeo.js"); }
function f(Ga) { return Array.isArray(Ga) ? Ga : []; }
function g(Ga, Ha) { var Ia = Number(Ga); return Ga != null && Ga !== "" && isFinite(Ia) ? Ia : Ha; }
function h(Ga) { return Ga == null ? "" : String(Ga); }
function i(Ga) { return String(Math.round(Ga * 1000) / 1000); }
function j(Ga, Ha) { return Math.sqrt(Ga * Ga + Ha * Ha); }
var k = {
letra: 2.3, entre: 1.45, cota: 7, pena: { solo: 0.3, cota: 0.13, chamada: 0.13 },
cor: { solo: "#ece5d8", soloTraco: "#9b8f7a", reaterro: "#f6f1e6", areia: "#f4e7b8", areiaPonto: "#a58d3d", cota: "#000000", chamada: "#4a4f55", texto: "#111111",
pvc: "#93a0ae", pvcCorte: "#66727f", tampa: "#565b61", tampaCorte: "#6d7278", anel: "#26282b", agua: "#d3e8f6", aguaLinha: "#2f7fb5", concreto: "#d9dbde", parede: "#e3e3e3" },
tubo: 0.29
};
function l(Ga, Ha, Ia, Ja, Ka, La, Ma, Na, Oa) { Ga.add('<line x1="' + i(Ha) + '" y1="' + i(Ia) + '" x2="' + i(Ja) + '" y2="' + i(Ka) + '" stroke="' + La + '" stroke-width="' + Ma + '"' + (Oa || "") + ' data-cam="' + (Na || "HID-SIMBOLO") + '"/>'); }
function m(Ga, Ha, Ia, Ja, Ka, La) { Ga.add('<polygon points="' + Ha.map(function (Ma) { return i(Ma[0]) + "," + i(Ma[1]); }).join(" ") + '" fill="' + Ia + '"' + (Ja ? ' stroke="' + Ja + '" stroke-width="' + Ka + '" stroke-linejoin="round"' : ' stroke="none"') + ' data-cam="' + (La || "HID-CONTEXTO") + '"/>'); }
function n(Ga, Ha, Ia) { var Ja = false; for (var Ka = 0, La = Ga.length - 1; Ka < Ga.length; La = Ka++) { if ((Ga[Ka][1] > Ia) !== (Ga[La][1] > Ia) && Ha < (Ga[La][0] - Ga[Ka][0]) * (Ia - Ga[Ka][1]) / (Ga[La][1] - Ga[Ka][1]) + Ga[Ka][0]) Ja = !Ja; } return Ja; }
function o(Ga) { var Ha = [Infinity, Infinity, -Infinity, -Infinity]; Ga.forEach(function (Ia) { Ha[0] = Math.min(Ha[0], Ia[0]); Ha[1] = Math.min(Ha[1], Ia[1]); Ha[2] = Math.max(Ha[2], Ia[0]); Ha[3] = Math.max(Ha[3], Ia[1]); }); return Ha; }
function p(Ga, Ha, Ia, Ja, Ka, La, Ma) {
var Na = Math.SQRT1_2, Oa = Ha.map(function (Xa) { return (Xa[0] + Xa[1]) * Na; }), Pa = Math.min.apply(null, Oa), Qa = Math.max.apply(null, Oa), Ra = 0;
for (var Sa = Math.ceil(Pa / Ia) * Ia; Sa < Qa; Sa += Ia) {
Ra++; if (La && Ra % (La + Ma) >= La) continue;
var Ta = []; for (var Ua = 0; Ua < Ha.length; Ua++) { var Va = (Ua + 1) % Ha.length; if ((Oa[Ua] - Sa) * (Oa[Va] - Sa) < 0) { var Wa = (Sa - Oa[Ua]) / (Oa[Va] - Oa[Ua]); Ta.push([Ha[Ua][0] + (Ha[Va][0] - Ha[Ua][0]) * Wa, Ha[Ua][1] + (Ha[Va][1] - Ha[Ua][1]) * Wa]); } }
Ta.sort(function (Xa, Ya) { return Xa[0] - Ya[0]; });
for (Ua = 0; Ua + 1 < Ta.length; Ua += 2) l(Ga, Ta[Ua][0], Ta[Ua][1], Ta[Ua + 1][0], Ta[Ua + 1][1], Ja, Ka, "HID-CONTEXTO");
}
}
function q(Ga, Ha, Ia, Ja, Ka) {
var La = o(Ha), Ma = "", Na = 7, Oa, Pa, Qa = 0; function Ra() { Na = (Na * 16807) % 2147483647; return Na / 2147483647; }
for (Oa = La[1] + Ia / 2; Oa < La[3]; Oa += Ia) for (Pa = La[0] + Ia / 2 + (Qa++ % 2) * Ia / 2; Pa < La[2]; Pa += Ia) { var Sa = Pa + (Ra() - 0.5) * Ia * 0.7, Ta = Oa + (Ra() - 0.5) * Ia * 0.7, Ua = Ja * (0.7 + Ra() * 0.6); if (n(Ha, Sa, Ta) && n(Ha, Sa + Ja, Ta + Ja) && n(Ha, Sa - Ja, Ta - Ja)) Ma += "M" + i(Sa - Ua) + " " + i(Ta) + "L" + i(Sa) + " " + i(Ta - Ua) + "L" + i(Sa + Ua) + " " + i(Ta) + "L" + i(Sa) + " " + i(Ta + Ua) + "Z"; }
if (Ma) Ga.add('<path d="' + Ma + '" fill="' + Ka + '" stroke="none"/>');
}
function r(Ga, Ha, Ia) { l(Ga, Ha - 0.75, Ia + 0.75, Ha + 0.75, Ia - 0.75, k.cor.cota, 0.25, "HID-COTA"); }
function s(Ga, Ha, Ia, Ja, Ka, La) {
l(Ga, Ha[0] - 1, Ia, Ha[Ha.length - 1] + 1, Ia, k.cor.cota, k.pena.cota, "HID-COTA");
Ha.forEach(function (Ma, Na) { r(Ga, Ma, Ia); var Oa = Array.isArray(La) ? La[Na] : La; if (Oa == null || Math.abs(Ia - Oa) < 2.5) Oa = Oa == null || Ia >= Oa ? Ia - 2.5 : Ia + 2.5; l(Ga, Ma, Oa, Ma, Ia + (Ia > Oa ? 1.5 : -1.5), k.cor.cota, k.pena.cota, "HID-COTA"); });
Ja.forEach(function (Ma, Na) { if (Ma) Ga.texto((Ha[Na] + Ha[Na + 1]) / 2, Ia - 0.7, Ma, Ka, { al: "C", attr: Ga._cotaAttr }); });
}
function t(Ga, Ha, Ia, Ja, Ka, La, Ma) {
l(Ga, Ia, Ha[0] - 1, Ia, Ha[Ha.length - 1] + 1, k.cor.cota, k.pena.cota, "HID-COTA");
Ha.forEach(function (Na, Oa) { r(Ga, Ia, Na); var Pa = Array.isArray(La) ? La[Oa] : La; if (Pa == null || Math.abs(Ia - Pa) < 2.5) Pa = Pa == null || Ia <= Pa ? Ia + 2.5 : Ia - 2.5; l(Ga, Pa, Na, Ia + (Ia > Pa ? 1.5 : -1.5), Na, k.cor.cota, k.pena.cota, "HID-COTA"); });
Ja.forEach(function (Na, Oa) { if (!Na) return; var Pa = Ha[Oa + 1] - Ha[Oa], Qa = (Ha[Oa] + Ha[Oa + 1]) / 2; if (Pa > Ma(Na, Ka) + 1.4) Ga.texto(Ia - 0.7, Qa, Na, Ka, { al: "C", rot: -90, attr: Ga._cotaAttr }); else Ga.texto(Ia - 1.3, Qa + Ka * 0.36, Na, Ka, { al: "D", attr: Ga._cotaAttr }); });
}
function u(Ga, Ha, Ia, Ja, Ka, La, Ma, Na, Oa) {
var Pa = Ha.map(function (Va) { return { p: Va.p, ls: Oa(Va.t, Ma, Na), sub: Va.sub ? Oa(Va.sub, Ma * 0.88, Na) : [] }; }), Qa = Ma * 1.1;
Pa.forEach(function (Va) { Va.a = Va.ls.length * Ma * k.entre + Va.sub.length * Ma * 0.88 * k.entre; }); Pa.sort(function (Va, Wa) { return Va.p[1] - Wa.p[1] || Va.p[0] - Wa.p[0]; });
var Ra = Pa.reduce(function (Va, Wa) { return Va + Wa.a + Qa; }, -Qa), Sa = Ka, Ta; if (Ra > La - Ka) Qa = Math.max(0.6, Qa - (Ra - (La - Ka)) / Math.max(1, Pa.length - 1));
Pa.forEach(function (Va) { Va.y = Math.max(Sa, Va.p[1] - Ma * 0.8); Sa = Va.y + Va.a + Qa; });
var Ua = La; for (Ta = Pa.length - 1; Ta >= 0; Ta--) { if (Pa[Ta].y + Pa[Ta].a > Ua) Pa[Ta].y = Ua - Pa[Ta].a; Ua = Pa[Ta].y - Qa; }
Pa.forEach(function (Va) {
var Wa = Ja === "E" ? -1 : 1, Xa = Va.y + Ma * 0.62, Ya = Ia - Wa * 4, Za = Wa < 0 ? "D" : "E", _a = Va.y;
l(Ga, Va.p[0], Va.p[1], Ya, Xa, k.cor.chamada, k.pena.chamada, "HID-COTA"); l(Ga, Ya, Xa, Ia - Wa * 1, Xa, k.cor.chamada, k.pena.chamada, "HID-COTA"); Ga.ponto(Va.p[0], Va.p[1], 0.45, k.cor.chamada);
Va.ls.forEach(function ($a) { Ga.texto(Ia, _a + Ma, $a, Ma, { al: Za }); _a += Ma * k.entre; });
Va.sub.forEach(function ($a) { Ga.texto(Ia, _a + Ma * 0.88, $a, Ma * 0.88, { al: Za, cor: "#5b6470" }); _a += Ma * 0.88 * k.entre; });
});
return Pa.length ? Pa[Pa.length - 1].y + Pa[Pa.length - 1].a : Ka;
}
function v(Ga, Ha, Ia, Ja, Ka) {
var La = -Infinity; Ha.sort(function (Ma, Na) { return Ma.p[1] - Na.p[1]; }).forEach(function (Ma) {
var Na = Math.max(Ma.p[1], La + Ka * 1.45); La = Na; var Oa = Ma.cota ? Ja - 1 : Ia;
if (Na === Ma.p[1]) l(Ga, Oa, Na, Ma.p[0], Na, k.cor.cota, k.pena.cota, "HID-COTA"); else { l(Ga, Oa, Na, Ma.p[0] - 5, Na, k.cor.cota, k.pena.cota, "HID-COTA"); l(Ga, Ma.p[0] - 5, Na, Ma.p[0], Ma.p[1], k.cor.cota, k.pena.cota, "HID-COTA"); }
Ga.texto(Ia, Na - 0.7, Ma.t, Ka, {}); Ma.yl = Na;
});
}
function w(Ga, Ha, Ia, Ja, Ka, La) {
var Ma = La === "E" ? -1 : 1; m(Ga, [[Ha, Ia], [Ha - 1.1, Ia - 1.9], [Ha + 1.1, Ia - 1.9]], "#ffffff", k.cor.cota, 0.18, "HID-COTA"); m(Ga, [[Ha, Ia], [Ha, Ia - 1.9], [Ha + 1.1, Ia - 1.9]], k.cor.cota, null, 0, "HID-COTA");
Ga.texto(Ha + Ma * 1.9, Ia - 0.7, Ja, Ka, { al: Ma < 0 ? "D" : "E" });
}
function x(Ga, Ha) { var Ia = { id: Ga.id || Ga.papel, pos: Array.prototype.slice.call(Ga.malha.pos), idx: Array.prototype.slice.call(Ga.malha.idx), cor: Ga.cor }; for (var Ja in Ha || {}) Ia[Ja] = Ha[Ja]; return Ia; }
function y(Ga, Ha) { var Ia = parseInt(String(Ga).slice(1), 16), Ja = [(Ia >> 16) & 255, (Ia >> 8) & 255, Ia & 255].map(function (Ka) { return Math.max(0, Math.min(255, Math.round(Ha > 0 ? Ka + (255 - Ka) * Ha : Ka * (1 + Ha)))); }); return "#" + Ja.map(function (Ka) { return (Ka < 16 ? "0" : "") + Ka.toString(16); }).join(""); }
function z(Ga, Ha) {
var Ia = {}, Ja = Ga.rede || {}; f(Ja.trechos).forEach(function (Ka) { Ia[Ka.id] = Ka; });
return f(Ja.ligacoes).filter(function (Ka) { return Ka.tipo === "peca" && Ka.alvo === Ha.id; }).map(function (Ka) {
var La = Ia[Ka.trecho]; if (!La) return null;
function Ma(Ra) { return Math.sqrt((Ra.x - Ka.x) * (Ra.x - Ka.x) + (Ra.y - Ka.y) * (Ra.y - Ka.y) + (Ra.z - Ka.z) * (Ra.z - Ka.z)); }
var Na = Ma(La.p1) <= Ma(La.p2) ? 0 : 1, Oa = Na ? La.p2 : La.p1, Pa = Na ? La.p1 : La.p2, Qa = j(Pa.x - Oa.x, Pa.z - Oa.z);
if (!(Qa > 0.05)) return null;
return { t: La, trecho: La.id, lado: Na, dn: La.dn, ponto: Oa, fim: Pa, dir: [Pa.x - Oa.x, Pa.y - Oa.y, Pa.z - Oa.z], h: [(Pa.x - Oa.x) / Qa, 0, (Pa.z - Oa.z) / Qa], dh: Qa, saida: Pa.y < Oa.y - 1e-4 };
}).filter(Boolean);
}
function A(Ga, Ha) { return Ga[0] * Ha[0] + Ga[2] * Ha[2]; }
function B(Ga, Ha) {
var Ia = null; f(Ha).forEach(function (Ja) {
var Ka = z(Ga, Ja), La = Ka.filter(function (Oa) { return Oa.saida; })[0]; if (!La) return;
var Ma = Ka.reduce(function (Oa, Pa) { return Pa === La ? Oa : Math.max(Oa, -A(Pa.h, La.h)); }, -1), Na = (Ma > 0.97 ? 10 : Ma > -0.5 ? 5 : 0) + g(Ja.prof, 0);
if (!Ia || Na > Ia.nota) Ia = { q: Ja, lig: Ka, saida: La, nota: Na };
});
return Ia;
}
function C(Ga, Ha, Ia, Ja, Ka) {
var La = c(), Ma = null, Na = d(), Oa = e(); if (!La || !Na || !Oa) return null;
try { Ma = Oa.geo(Ha, Ia, { lod: "perto", separado: true, detalhe: true }); } catch (ab) { Ma = null; }
if (!Ma || !f(Ma.partes).some(function (ab) { return ab.id === "corpo"; })) return null;
var Pa = Oa.ficha("tigre"), Qa = {}; Ma.partes.forEach(function (ab) { if (ab.id) Qa[ab.id] = ab; });
var Ra = Na.cotasConexao("pvc_esgoto", "luva", Pa.corpo.dnSaida), Sa = (Ra.de / 2 - g(Ra.e, 1.8)) / 1000, Ta = Ra.de / 2000, Ua = Pa.corpo.bocaABoca / 2000, Va = Ua - Ra.pb / 1000, Wa = Ja.ponto.y, Xa = { ficha: Pa, geo: Ma, ri: Sa, ro: Ta, yEixo: Wa, topo: Ha.y, fundo: Ha.y - g(Ha.prof, 0), Lb: Ua, tubos: [] };
var Ya = Ja.h, Za = [-Ya[2], 0, Ya[0]], _a = Ia.filter(function (ab) { return ab !== Ja && Math.abs(A(ab.h, Ya)) < 0.7; });
if (_a.length && A(_a[0].h, Za) > 0) { Ya = [-Ya[0], 0, -Ya[2]]; Za = [-Za[0], 0, -Za[2]]; }
Xa.base = { u: Ya, v: [0, -1, 0], d: Za }; Xa.centro = [Ha.x, Ha.z]; Xa.d0 = Ha.x * Za[0] + Ha.z * Za[2]; Xa.uc = Ha.x * Ya[0] + Ha.z * Ya[2];
Xa.partes = Qa; Xa.prol = f(Ma.extras);
var $a = Math.round((Ra.pb || 45)) / 1000;
Ia.forEach(function (ab) {
var bb = Va, cb = Math.min(k.tubo, ab.dh), db = bb / ab.dh, eb = cb / ab.dh, fb = ab.ponto, gb = { x: fb.x + ab.dir[0] * db, y: fb.y + ab.dir[1] * db, z: fb.z + ab.dir[2] * db }, hb = { x: fb.x + ab.dir[0] * eb, y: fb.y + ab.dir[1] * eb, z: fb.z + ab.dir[2] * eb }, ib = {};
for (var jb in ab.t) ib[jb] = ab.t[jb]; ib.p1 = gb; ib.p2 = hb;
var kb = null; try { kb = Na.tubo(ib, { recuo1: 0, recuo2: 0, livre2: true, lod: "perto" }); } catch (lb) { kb = null; } if (!kb) return;
Xa.tubos.push({ l: ab, malha: { pos: Array.prototype.slice.call(kb.partes[0].malha.pos), idx: Array.prototype.slice.call(kb.partes[0].malha.idx) } });
});
Xa.bolsa = $a; return Xa;
}
function D(Ga, Ha) { return { luz: Ga, papel: Ha === "tampa" ? "tampa" : Ha === "furos" || Ha === "sulcos" ? "escuro" : "corpo" }; }
function E(Ga, Ha) { var Ia = d(), Ja = Ia && Ia.aparencia ? Ia.aparencia(Ga && Ga.material, Ga && Ga.sistema, Ha) : null; return Ja && Ja.cor ? Ja.cor : "#9aa0a6"; }
function F(Ga, Ha, Ia) {
var Ja = c(), Ka = k.cor, La = [], Ma = Ga.partes, Na = "caixa_inspecao";
var Oa = -Infinity; (function (Qa) { for (var Ra = 1; Ra < Qa.length; Ra += 3) Oa = Math.max(Oa, Qa[Ra]); })(Ma.corpo.malha.pos); Ga.topoCorpo = Oa; Ga.fundoReal = Ja.caixaDe([{ pos: Ma.corpo.malha.pos }]).y0;
function Pa(Qa) { var Ra = Ja.caixaDe([Qa]); return Math.abs(((Ra.x0 + Ra.x1) / 2) * Ga.base.d[0] + ((Ra.z0 + Ra.z1) / 2) * Ga.base.d[2] - Ga.d0) > 0.05; }
Object.keys(Ma).forEach(function (Qa) {
var Ra = { tinta: D(Na, Qa), ordem: { corpo: 3, bocais: 3, aneis: 6, "porta-tampa": 7, tampa: 8 }[Qa] || 2, corCorte: Qa === "tampa" ? Ka.tampaCorte : Ka.pvcCorte };
if (Qa === "aneis") { Ra.tinta = null; Ra.cor = Ka.anel; Ra.corCorte = Ka.anel; Ra.soCorte = Ia; }
if (Ia && (Qa === "corpo" || Qa === "bocais")) Ra.grupo = "corpo";
if (Qa === "sulcos" || Qa === "furos") { Ra.semSombra = true; Ra.semLinha = true; }
if (Qa === "tampa") Ra.recebe = false;
if (Qa === "sulcos") Ra.porCima = true;
if (Ia && Qa === "sulcos") return;
var Sa = x(Ma[Qa], Ra);
if (Ia && Qa === "furos") { Ja.componentes(Sa).filter(Pa).forEach(function (Ta) { La.push(Ja.abre(Ta, 1.07)); }); return; }
La.push(Sa);
});
Ga.prol.forEach(function (Qa) { La.push(x(Qa, { id: "prolongador", tinta: D(Na, "corpo"), corCorte: Ka.pvcCorte, ordem: 5 })); });
Ga.tubos.forEach(function (Qa) { var Ra = Ha || E(Qa.l.t); La.push({ id: "tubo", pos: Qa.malha.pos, idx: Qa.malha.idx, cor: Ra, corCorte: y(Ra, -0.25), ordem: 9, recebe: false, frente: 0.004 }); });
return Ja.sombrear(La, Ga.base, Ia ? Ga.d0 : null);
}
function G(Ga, Ha, Ia, Ja, Ka, La, Ma, Na) {
var Oa = Ka.length, Pa = Ka.map(function (Va, Wa) { return La.reduce(function (Xa, Ya) { return Math.max(Xa, Na(h(Ya[Wa]), Ma)); }, Na(Va, Ma)) + 2.4; }), Qa = Pa.reduce(function (Va, Wa) { return Va + Wa; }, 0), Ra = Ma * 1.95, Sa, Ta, Ua = [Ha];
Pa.forEach(function (Va) { Ua.push(Ua[Ua.length - 1] + Va + (Ja - Qa) / Oa); });
m(Ga, [[Ha, Ia], [Ha + Ja, Ia], [Ha + Ja, Ia + Ra], [Ha, Ia + Ra]], "#eef1f4", null, 0, "HID-TITULO");
for (Ta = 0; Ta <= La.length + 1; Ta++) l(Ga, Ha, Ia + Ta * Ra, Ha + Ja, Ia + Ta * Ra, "#8a9097", 0.13, "HID-TITULO");
for (Sa = 0; Sa <= Oa; Sa++) l(Ga, Ua[Sa], Ia, Ua[Sa], Ia + (La.length + 1) * Ra, "#8a9097", 0.13, "HID-TITULO");
[Ka].concat(La).forEach(function (Va, Wa) { Va.forEach(function (Xa, Ya) { Ga.texto((Ua[Ya] + Ua[Ya + 1]) / 2, Ia + (Wa + 0.67) * Ra, h(Xa), Ma, { al: "C" }); }); });
return Ia + (La.length + 1) * Ra;
}
function H(Ga, Ha, Ia, Ja) {
var Ka = c(), La = B(Ga, Ha); if (!La || !Ka) return null;
var Ma = C(Ga, La.q, La.lig, La.saida, Ia); if (!Ma) return null;
var Na = Ja.h, Oa = Ma.ficha, Pa = Ia.br, Qa = Ia.larg, Ra = null, Sa = 200, Ta = 100, Ua = Ja.w, Va = 15, Wa = 2 * k.tubo * Sa, Xa = 62, Ya = Ua - Va - Wa - Xa - 8, Za = 0.012;
if (Ya < 34) return null;
var _a = 0.05, $a = 0.035, ab = 0.012, bb = { u0: Ma.uc - k.tubo, u1: Ma.uc + k.tubo, v0: Ma.fundo - 0.004, v1: Ma.topo + 0.004 };
var cb = Ka.vista(F(Ma, Ra, true), { base: Ma.base, corteD: Ma.d0, k: Sa, px: 9, janela: bb });
var db = (Ma.topo - Ma.fundo + _a + $a) * Sa, eb = 12, fb = eb + ab * Sa + db + 15;
var gb = F(Ma, Ra, false), hb = { u: Ma.base.u, v: [-Ma.base.d[0] * -1, 0, -Ma.base.d[2] * -1], d: [0, 1, 0] }, ib = Ka.janelaDe(gb, { base: hb }, 0.004), jb = Ka.vista(gb, { base: hb, k: Ta, px: 11, janela: ib });
var kb = 0.085, lb = Ka.axono(Math.PI / 5.2, Math.PI / 6.4), mb = [], nb = [];
function ob(yb, zb, Ab) { var Bb = []; yb.forEach(function (Cb) { if (Cb) Bb.push(Ka.move(Cb, 0, zb, 0)); }); mb = mb.concat(Bb); nb.push({ L: Bb, nome: Ab }); }
var pb = Ma.prol.length, qb = {}, rb = [];
F(Ma, Ra, false).forEach(function (yb) { if (yb.id === "tubo") return; if (Ma.partes[yb.id]) qb[yb.id] = yb; else rb.push(yb); });
function sb(yb) { return Ka.sombrear(yb.map(function (zb) { return qb[zb]; }).filter(Boolean)); }
ob(sb(["corpo", "bocais", "aneis", "furos"]), 0, "Corpo");
rb.forEach(function (yb, zb) { ob(Ka.sombrear([yb]), kb * (zb + 1), "Prolongador"); });
ob(sb(["porta-tampa"]), kb * (pb + 1), "Porta-tampa"); ob(sb(["tampa", "sulcos"]), kb * (pb + 2), "Tampa");
mb.forEach(function (yb, zb) { yb.ordem = zb; });
var tb = Ka.janelaDe(mb, { base: lb }, 0.004), ub = Math.min(Ta, Xa / (tb.u1 - tb.u0)), vb = Ka.vista(mb, { base: lb, k: ub, px: 11, janela: tb });
var wb = Math.max(fb, vb.h + jb.h + 24);
function xb(yb, zb, Ab) {
var Bb = zb + Va, Cb = Ab + eb + ab * Sa, Db = Bb + k.tubo * Sa; function Eb(rc) { return Bb + (rc - bb.u0) * Sa; } function Fb(rc) { return Cb + (Ma.topo - rc) * Sa; }
var Gb = Fb(Ma.fundo - _a - $a), Hb = Eb(bb.u0), Ib = Eb(bb.u1), Jb = (Ma.Lb + 0.018), Kb = Eb(Ma.uc - Jb), Lb = Eb(Ma.uc + Jb), Mb = Fb(Ma.fundo - _a), Nb = Fb(Ma.fundoReal), Ob = [[Hb, Cb], [Ib, Cb], [Ib, Gb], [Hb, Gb]];
m(yb, Ob, k.cor.solo, null, 0); p(yb, [[Hb, Cb], [Kb, Cb], [Kb, Mb], [Lb, Mb], [Lb, Cb], [Ib, Cb], [Ib, Gb], [Hb, Gb]], 1.15, k.cor.soloTraco, 0.1, 3, 2);
m(yb, [[Kb, Cb], [Lb, Cb], [Lb, Nb], [Kb, Nb]], k.cor.reaterro, null, 0); q(yb, [[Kb, Cb], [Lb, Cb], [Lb, Nb], [Kb, Nb]], 2.6, 0.17, k.cor.soloTraco);
m(yb, [[Kb, Nb], [Lb, Nb], [Lb, Mb], [Kb, Mb]], k.cor.areia, null, 0); q(yb, [[Kb, Nb], [Lb, Nb], [Lb, Mb], [Kb, Mb]], 1.05, 0.15, k.cor.areiaPonto);
l(yb, Kb, Cb, Kb, Mb, k.cor.soloTraco, 0.2); l(yb, Lb, Cb, Lb, Mb, k.cor.soloTraco, 0.2); l(yb, Kb, Mb, Lb, Mb, k.cor.soloTraco, 0.2); l(yb, Kb, Nb, Lb, Nb, k.cor.soloTraco, 0.13);
l(yb, Hb, Cb, Eb(Ma.uc - Oa.tampa.ladoTopo / 2000), Cb, "#111111", 0.4); l(yb, Eb(Ma.uc + Oa.tampa.ladoTopo / 2000), Cb, Ib, Cb, "#111111", 0.4);
Ka.desenhar(yb, cb, Bb, Fb(bb.v1), { penaCorte: 0.2, pena: 1, hachura: function (rc) { p(yb, rc, 1.0, "#e8eaec", 0.1); } });
var Pb = Fb(Ma.yEixo), Qb = La.saida.h[0] * Ma.base.u[0] + La.saida.h[2] * Ma.base.u[2] > 0 ? 1 : -1;
[[Eb(Ma.uc) - Qb * (k.tubo * Sa - 4), 1], [Eb(Ma.uc) + Qb * (Ma.Lb * Sa - 6), 1]].forEach(function (rc) { l(yb, rc[0], Pb, rc[0] + Qb * 7, Pb, "#ffffff", 0.35); m(yb, [[rc[0] + Qb * 9.4, Pb], [rc[0] + Qb * 6.8, Pb - 0.9], [rc[0] + Qb * 6.8, Pb + 0.9]], "#ffffff", null, 0, "HID-SIMBOLO"); });
var Rb = Oa.tampa, Sb = Oa.corpo.diam / 2000, Tb = Rb.ladoBase / 2000, Ub = Rb.ladoTopo / 2000, Vb = Cb - ab * Sa - 3.6;
s(yb, [Eb(Ma.uc - Tb), Eb(Ma.uc + Tb)], Vb - 4.6, [String(Rb.ladoBase)], Na, Cb - 1.2); s(yb, [Eb(Ma.uc - Ub), Eb(Ma.uc + Ub)], Vb, [String(Rb.ladoTopo)], Na, Cb - 0.6);
s(yb, [Eb(Ma.uc - Sb), Eb(Ma.uc + Sb)], Gb + 5, ["Ø " + Oa.corpo.diam], Na, Gb + 0.8); s(yb, [Eb(Ma.uc - Ma.Lb), Eb(Ma.uc + Ma.Lb)], Gb + 9.8, [String(Oa.corpo.bocaABoca)], Na, Gb + 0.8);
var Wb = Math.round((Ma.topo - Ma.fundo) * 1000), Xb = Oa.corpo.alt, Yb = Rb.alt, Zb = Wb - Xb - Yb, _b = [Cb, Cb + Yb / 1000 * Sa], $b = [String(Yb)]; if (Zb > 0.5) { _b.push(Fb(Ma.topoCorpo)); $b.push(String(Zb)); } _b.push(Nb); $b.push(String(Xb));
t(yb, _b, Bb - 3.2, $b, Na, Hb - 0.6, Qa); t(yb, [Cb, Nb], Bb - 9.6, [String(Wb)], Na, null, Qa);
var ac = Bb + Wa + 9, bc = Ma.uc, cc = Qb > 0, dc = Pa(-(La.saida.ponto.y - Ma.topo) + Ma.ri, 2), ec = La.lig.filter(function (rc) { return rc !== La.saida; })[0];
function fc(rc) { var sc = rc.dh > 0 ? Math.abs(rc.dir[1]) / rc.dh * 100 : 0; return sc > 0.05 ? ", i = " + Pa(sc, 1) + "%" : ""; }
var gc = [{ p: [Eb(bc + Ub * 0.62), Cb + 2.6], t: "Tampa reforçada " + Rb.ladoTopo + " x " + Rb.ladoTopo + " mm", sub: "cód. " + Rb.codigo + ", nivelada com o terreno" },
{ p: [Eb(bc + Tb) - 1.6, Cb + 0.041 * Sa], t: "Porta-tampa " + Rb.ladoBase + " x " + Rb.ladoBase + " mm" }];
if (Ma.prol.length) gc.push({ p: [Eb(bc + 0.1485), Fb((Ma.topo - Rb.alt / 1000 + Ma.topoCorpo) / 2)], t: "Prolongador DN 300 cortado em " + Zb + " mm", sub: "cód. " + Oa.prolongadores[0].codigo });
gc.push({ p: [Eb(bc + Jb - 0.02), Fb(Ma.topo - 0.09)], t: "Reaterro bem compactado em volta" });
var hc = cc ? La.saida : ec, ic = cc ? ec : La.saida;
gc.push({ p: [Eb(bc + 0.2005), Fb(Ma.yEixo + Ma.ro + 0.008)], t: "Bolsa DN 100 com anel de borracha" });
if (hc) gc.push({ p: [Eb(bc + k.tubo) - 3, Fb(Ma.yEixo - Ma.ro * 0.55)], t: (hc === La.saida ? "Saída" : "Entrada") + " DN " + hc.dn + fc(hc), sub: hc === La.saida ? "fundo do tubo a " + dc + " m do terreno" : null });
gc.push({ p: [Eb(bc + 0.08), Fb(Ma.yEixo - Ma.ri * 0.72)], t: "Calha em meia-cana no fundo" }, { p: [Eb(bc + Sb * 0.94), Nb - 1.4], t: "Corpo Ø " + Oa.corpo.diam + " mm, 4 bocas DN " + Oa.corpo.dnSaida, sub: "cód. " + Oa.corpo.codigo }, { p: [Eb(bc + 0.17), Fb(Ma.fundo - _a * 0.55)], t: "Camada de areia compactada" }, { p: [Ib - 5, Gb - 2.6], t: "Terreno natural" });
u(yb, gc, ac, "D", Ab + 3, Ab + fb - 2, Na, Ya - 4, Ia.quebrar);
if (ic) {
var jc = Fb(Ma.yEixo + 0.066) - 5, kc = Kb + 1.4, lc = [ic === La.saida ? "Saída" : "Entrada", "DN " + ic.dn, fc(ic).replace(/^, /, "")].filter(Boolean);
lc.forEach(function (rc, sc) { yb.texto(kc, jc - (lc.length - 1 - sc) * Na * k.entre, rc, Na, {}); });
l(yb, kc + 1, jc + 0.9, Bb + 5.5, Fb(Ma.yEixo + Ma.ro * 0.6), k.cor.chamada, k.pena.chamada, "HID-COTA"); yb.ponto(Bb + 5.5, Fb(Ma.yEixo + Ma.ro * 0.6), 0.45, k.cor.chamada);
}
yb.texto(Db, Ab + fb - 0.6, "CORTE A-A  " + h(La.q.nome) + "  1:5  (mm)", Na, { al: "C" });
var mc = zb + Ua - Xa, nc = mc + (Xa - vb.w) / 2; Ka.desenhar(yb, vb, nc, Ab, { pena: 0.9 });
yb.texto(mc + Xa / 2, Ab + vb.h + 3.4, "CONJUNTO SEPARADO  1:" + Math.round(1000 / ub), Na, { al: "C" });
var oc = Ab + vb.h + 8, pc = mc + (Xa - jb.w) / 2; Ka.desenhar(yb, jb, pc, oc, { pena: 0.9 });
var qc = oc + jb.Y(La.q.x * hb.v[0] + La.q.z * hb.v[2]); [[pc - 5.5, 1], [pc + jb.w + 5.5, -1]].forEach(function (rc) { l(yb, rc[0], qc, rc[0] + rc[1] * 4, qc, "#111111", 0.4); m(yb, [[rc[0], qc - 2.6], [rc[0] - 1, qc], [rc[0] + 1, qc]], "#111111", null, 0, "HID-SIMBOLO"); yb.texto(rc[0], qc + Na * 1.2, "A", Na, { al: "C" }); });
yb.texto(mc + Xa / 2, oc + jb.h + 3.4, "PLANTA  1:10", Na, { al: "C" });
}
return { w: Ua, h: wb, caixa: La.q, ficha: Oa, desenhar: xb };
}
var I = { escalas: [2, 2.5, 5, 10], estreita: 5, jan: 0.2, sobra: 0.04, parede: 2.5, acab: 0.01, contra: 0.05, agua: "#8ecbf0" };
function J(Ga) {
var Ha = f(Ga.rede && Ga.rede.pecas).filter(function (Ja) { return Ja.peca === "caixa_sifonada"; }), Ia = null;
Ha.forEach(function (Ja) { var Ka = z(Ga, Ja), La = Ka.length + (Ka.some(function (Ma) { return Ma.saida; }) ? 10 : 0); if (!Ia || La > Ia.nota) Ia = { q: Ja, lig: Ka, nota: La }; });
return Ia;
}
function K(Ga, Ha, Ia, Ja) {
var Ka = c(); return Ka.componentes(Ga).map(function (La) {
var Ma = 0, Na = 0, Oa = La.pos.length / 3, Pa; for (Pa = 0; Pa < Oa; Pa++) { Ma += La.pos[Pa * 3] - Ha; Na += La.pos[Pa * 3 + 2] - Ia; }
var Qa = j(Ma, Na) || 1, Ra = Ma / Qa, Sa = Na / Qa, Ta = {}, Ua; for (Ua in La) Ta[Ua] = La[Ua]; Ta.pos = La.pos.slice();
for (Pa = 0; Pa < Oa; Pa++) { var Va = (Ta.pos[Pa * 3] - Ha) * Ra + (Ta.pos[Pa * 3 + 2] - Ia) * Sa; if (Va < Ja) { Ta.pos[Pa * 3] += Ra * (Ja - Va); Ta.pos[Pa * 3 + 2] += Sa * (Ja - Va); } } return Ta;
});
}
function L(Ga, Ha) {
var Ia = Ha.filter(function (Na) { return Na.saida; })[0] || Ha[0]; if (!Ia) return Ha;
var Ja = Ia.h[0], Ka = Ia.h[2], La = j(Ja, Ka) || 1; Ja /= La; Ka /= La;
function Ma(Na, Oa) { return [Na * Ja + Oa * Ka, Oa * Ja - Na * Ka]; }
return Ha.map(function (Na) {
var Oa = {}, Pa; for (Pa in Na) Oa[Pa] = Na[Pa]; var Qa = Ma(Na.h[0], Na.h[2]), Ra = Ma(Na.dir[0], Na.dir[2]), Sa = Ma(Na.ponto.x - Ga.x, Na.ponto.z - Ga.z);
Oa.h = [Qa[0], Na.h[1], Qa[1]]; Oa.dir = [Ra[0], Na.dir[1], Ra[1]]; Oa.ponto = { x: Ga.x + Sa[0], y: Na.ponto.y, z: Ga.z + Sa[1] }; return Oa;
});
}
function M(Ga, Ha, Ia, Ja) {
var Ka = c(), La = d(); if (!Ka || !La || !La.peca) return null;
var Ma = Ia.map(function (Za) { return { trecho: Za.trecho, lado: Za.lado, dir: Za.dir, dn: Za.dn, ponto: Za.ponto }; }), Na = null, Oa = null;
try { Na = La.peca(Ha, Ma, { lod: "perto" }); Oa = La.corpoPeca(Ha, Ma); } catch (Za) { Na = null; }
if (!Na || !Oa || !Na.partes.length) return null;
var Pa = Oa.cotas.alt / 1000, Qa = Oa.diam / 1000, Ra = Qa / 2, Sa = I.parede / 1000, Ta = Ia.filter(function (Za) { return Za.saida; })[0] || Ia[0] || null;
var Ua = Ta ? Ta.h[0] : 1, Va = Ta ? Ta.h[2] : 0, Wa = Math.abs(Ua) >= Math.abs(Va) ? "z" : "x";
var Xa = { q: Ha, g: Na, corpo: Oa, lig: Ia, saida: Ta, eixo: Wa, H: Pa, D: Qa, rb: Ra, par: Sa, base: Oa.base, topo: Ha.y, desce: Oa.desce, tubos: [] };
Xa.u = function (Za) { return Wa === "z" ? Za.x : -Za.z; }; Xa.uc = Xa.u(Ha); Xa.sg = Ta && (Wa === "z" ? Ua : -Va) < 0 ? -1 : 1;
var Ya = {}; f(Na.portas).forEach(function (Za) { Ya[Za.trecho] = Za; });
Ia.forEach(function (Za) {
var _a = Ya[Za.trecho], $a = _a && _a.raio != null ? _a.raio : Ra, ab = Math.min((Ja || I.jan) - 0.002, Za.dh); if (!(ab > $a)) return;
var bb = Za.ponto, cb = { x: bb.x + Za.h[0] * $a, y: bb.y + Za.dir[1] * $a / Za.dh, z: bb.z + Za.h[2] * $a }, db = { x: bb.x + Za.h[0] * ab, y: bb.y + Za.dir[1] * ab / Za.dh, z: bb.z + Za.h[2] * ab }, eb = {}, fb;
for (fb in Za.t) eb[fb] = Za.t[fb]; eb.p1 = cb; eb.p2 = db;
var gb = null, hb = null; try { gb = La.tubo(eb, { recuo1: 0, recuo2: 0, livre2: true, lod: "perto" }); hb = La.cotasConexao("pvc_esgoto", "luva", Za.dn); } catch (jb) { gb = null; } if (!gb) return;
var ib = hb && hb.od ? Math.min(hb.od, g(hb.de, Za.dn)) : Za.dn;
Xa.tubos.push({ l: Za, od: ib / 1000, ri: (ib / 2 - g(hb && hb.e, 1.6)) / 1000, y: cb.y, decl: Math.abs(Za.dir[1]) / Za.dh * 100, malha: { pos: Array.prototype.slice.call(gb.partes[0].malha.pos), idx: Array.prototype.slice.call(gb.partes[0].malha.idx) } });
});
Xa.sai = Xa.tubos.filter(function (Za) { return Za.l === Ta; })[0] || null;
Xa.nivel = Xa.sai ? Xa.sai.y - Xa.sai.ri : null;
return Xa;
}
function N(Ga, Ha) {
var Ia = c(), Ja = E(Ga.saida ? Ga.saida.t : { material: "pvc", sistema: "esgoto" }, "conexao"), Ka = [], La = Ga.q, Ma = function (Ta) { return Ta / 1000; };
var Na = Ga.rb - Ga.par, Oa = Ga.topo - Ga.H + Ga.desce, Pa = Ga.base + Ga.H - Ma(12), Qa = Ga.topo - Ga.H, Ra = Ga.uc;
function Sa(Ta, Ua, Va, Wa) { return { u0: Ta, u1: Ua, v0: Va, v1: Wa }; }
Ga.g.partes.forEach(function (Ta, Ua) {
var Va = Ta.papel, Wa = { id: Va + Ua, pos: Array.prototype.slice.call(Ta.malha.pos), idx: Array.prototype.slice.call(Ta.malha.idx), cor: Va === "anel" ? k.cor.anel : Va === "fenda" ? "#3c4148" : Va === "grelha" ? "#d5d9de" : Ja, corCorte: y(Ja, -0.28), ordem: { corpo: 3, sifao: 5, grelha: 7, fenda: 8, anel: 6, prolongador: 4 }[Va] || 3 };
if (Va === "anel") { Wa.corCorte = k.cor.anel; Wa.soCorte = Ha; }
if (Ua === 0) { if (Ha) { Wa.casca = Ga.par; Wa.aberturas = [Sa(Ra - Na, Ra + Na, Pa - Ga.par - 0.001, Pa + 0.001), Sa(Ra - Na, Ra + Na, Qa + Ga.H - Ma(12) - 0.001, Ga.topo + 0.001)]; } Ka.push(Wa); return; }
if (Ua === 1 && Ha) {
K(Wa, La.x, La.z, Ga.rb - 0.002).forEach(function (Xa, Ya) {
Xa.id = "boca" + Ya; Xa.casca = Ga.par; Xa.aberturas = Ga.tubos.map(function (Za) { var _a = (Ga.u({ x: La.x + Za.l.h[0], z: La.z + Za.l.h[2] }) - Ra); return Math.abs(_a) < 0.7 ? null : Sa(_a > 0 ? Ra + Ga.rb - 0.004 : Ra - Ga.rb - 0.002, _a > 0 ? Ra + Ga.rb + 0.002 : Ra - Ga.rb + 0.004, Za.y - Za.ri, Za.y + Za.ri); }).filter(Boolean); Ka.push(Xa);
}); return;
}
Ka.push(Wa);
});
if (Ha) Ga.tubos.forEach(function (Ta) { var Ua = Ga.u({ x: La.x + Ta.l.h[0], z: La.z + Ta.l.h[2] }) - Ra; if (Math.abs(Ua) < 0.7) return; Ka[0].aberturas.push(Ua > 0 ? Sa(Ra + Na - 0.001, Ra + Ga.rb + 0.001, Ta.y - Ta.ri, Ta.y + Ta.ri) : Sa(Ra - Ga.rb - 0.001, Ra - Na + 0.001, Ta.y - Ta.ri, Ta.y + Ta.ri)); });
Ga.tubos.forEach(function (Ta) { var Ua = E(Ta.l.t); Ka.push({ id: "tubo-" + Ta.l.trecho, pos: Ta.malha.pos, idx: Ta.malha.idx, cor: Ua, corCorte: y(Ua, -0.25), ordem: 9, recebe: false }); });
return Ia.sombrear(Ka, Ia.axono ? { u: [1, 0, 0], v: [0, -1, 0], d: Ga.eixo === "z" ? [0, 0, 1] : [1, 0, 0] } : null, Ha ? (Ga.eixo === "z" ? La.z : La.x) : null);
}
function O(Ga, Ha, Ia, Ja, Ka) {
var La = Ia.dadosArq ? Ia.dadosArq(Ga) : null, Ma = Ha.eixo === "x", Na = La ? S(La, Ha.eixo === "z" ? "x" : "z", Ha.eixo === "z" ? Ha.q.z : Ha.q.x, Ma ? -Ka : Ja, Ma ? -Ja : Ka) : null;
return f(Na && Na.lajes).map(function (Oa) { return { u0: Ma ? -Oa.u1 : Oa.u0, u1: Ma ? -Oa.u0 : Oa.u1, y0: Oa.y0, y1: Oa.y1 }; }).filter(function (Oa) { return Oa.y1 <= Ha.topo + 0.02 && Oa.y1 > Ha.base - 0.4 && Oa.u0 < Ha.uc + 0.05 && Oa.u1 > Ha.uc - 0.05; });
}
function P(Ga, Ha, Ia) {
var Ja = c(), Ka = J(Ga); if (!Ka || !Ja) return null;
var La = L(Ka.q, Ka.lig), Ma = M(Ga, Ka.q, La); if (!Ma) return null;
var Na = Ia.h, Oa = Ia.w, Pa = Ha.br, Qa = Ha.larg, Ra = 17; function Sa(sb) { var tb = 1000 / sb; return Pa(tb, tb % 1 ? 1 : 0); }
var Ta = Ma.base - 0.035, Ua = Ma.topo + 0.018, Va = { u0: Ma.uc - I.jan, u1: Ma.uc + I.jan, v0: Ta, v1: Ua }, Wa, Xa, Ya, Za, _a, $a, ab, bb = { u: [1, 0, 0], v: [0, 0, 1], d: [0, 1, 0] };
var cb = null;
for (Wa = 0; Wa < I.escalas.length; Wa++) {
Xa = 1000 / I.escalas[Wa]; Ya = 2 * I.jan * Xa; Za = (Ua - Ta) * Xa; _a = Math.min(72, Oa - Ra - Ya - 7); if (_a < 38 && I.escalas[Wa] < I.estreita) continue;
if (_a < 38) { var db = Math.max(Ma.rb + I.sobra, (Oa - Ra - 7 - 38) / (2 * Xa)); Va.u0 = Ma.uc - db; Va.u1 = Ma.uc + db; Ya = 2 * db * Xa; _a = Math.min(72, Oa - Ra - Ya - 7); }
cb = cb || N(Ma, false); var eb = Ja.janelaDe(cb, { base: bb }, 0.004), fb = { u0: Va.u0, u1: Va.u1, v0: eb.v0, v1: eb.v1 }; $a = Ja.vista(cb, { base: bb, k: Xa, px: 9, janela: fb }); $a.jan = fb;
ab = Za + 14 + $a.h + 9; if (!Ia.hMax || ab <= Ia.hMax || Wa === I.escalas.length - 1) break;
}
if (_a < 30) return null;
var gb = Ja.vista(N(Ma, true), { base: null, eixo: Ma.eixo, corte: Ma.eixo === "z" ? Ma.q.z : Ma.q.x, k: Xa, px: 9, janela: Va }), hb = O(Ga, Ma, Ha, Va.u0, Va.u1);
ya(gb);
var ib = Math.min(Oa, Ra + Ya + 7 + _a);
var jb = null, kb = Oa - Ra - Ya - 7, lb = Ja.axono(Math.PI / 4, Math.atan(Math.SQRT1_2)), mb = M(Ga, Ka.q, La, Math.max(Ma.rb + 0.06, 0.11));
if (mb && kb > 30) {
var nb = N(mb, false), ob = Ja.janelaDe(nb, { base: lb }, 0.003), pb, qb;
for (pb = Wa; pb < I.escalas.length && !jb; pb++) { qb = 1000 / I.escalas[pb]; if ((ob.u1 - ob.u0) * qb <= kb && (!Ia.hMax || 2 + Za + 13.5 + (ob.v1 - ob.v0) * qb + 9 <= Ia.hMax)) { if (Ja.sombrear) Ja.sombrear(nb, lb); jb = { v: Ja.vista(nb, { base: lb, k: qb, px: 9, janela: ob }), esc: Sa(qb) }; } }
if (jb) { ib = Math.max(ib, Ra + Ya + 7 + Math.max(_a, jb.v.w)); }
}
function rb(sb, tb, ub) {
var vb = tb + Ra, wb = ub + 2; function xb(_b) { return vb + (_b - Va.u0) * Xa; } function yb(_b) { return wb + (Ua - _b) * Xa; }
var zb = xb(Va.u0), Ab = xb(Va.u1), Bb = yb(Ma.topo), Cb = yb(Ta), Db = yb(Ma.topo - I.acab), Eb = yb(Ma.topo - I.acab - I.contra);
m(sb, [[zb, Db], [Ab, Db], [Ab, Cb], [zb, Cb]], k.cor.solo, null, 0); p(sb, [[zb, Eb], [Ab, Eb], [Ab, Cb], [zb, Cb]], 1.6, k.cor.soloTraco, 0.1, 3, 2);
m(sb, [[zb, Db], [Ab, Db], [Ab, Eb], [zb, Eb]], "#e9e7e2", null, 0); q(sb, [[zb, Db], [Ab, Db], [Ab, Eb], [zb, Eb]], 2.2, 0.16, "#8f8a80"); l(sb, zb, Eb, Ab, Eb, "#8f8a80", 0.13);
hb.forEach(function (_b) { var $b = [[xb(Math.max(Va.u0, _b.u0)), yb(_b.y1)], [xb(Math.min(Va.u1, _b.u1)), yb(_b.y1)], [xb(Math.min(Va.u1, _b.u1)), yb(Math.max(Ta, _b.y0))], [xb(Math.max(Va.u0, _b.u0)), yb(Math.max(Ta, _b.y0))]]; m(sb, $b, k.cor.concreto, "#111111", 0.25); p(sb, $b, 1.1, "#8a9097", 0.1); });
m(sb, [[zb, Bb], [Ab, Bb], [Ab, Db], [zb, Db]], "#cfd6dd", "#111111", 0.18);
m(sb, [[xb(Ma.uc - Ma.rb), yb(Ma.base + Ma.H - 0.012)], [xb(Ma.uc + Ma.rb), yb(Ma.base + Ma.H - 0.012)], [xb(Ma.uc + Ma.rb), yb(Ma.base)], [xb(Ma.uc - Ma.rb), yb(Ma.base)]], "#ffffff", null, 0);
if (Ma.desce > 0) m(sb, [[xb(Ma.uc - Ma.rb), yb(Ma.topo - 0.012)], [xb(Ma.uc + Ma.rb), yb(Ma.topo - 0.012)], [xb(Ma.uc + Ma.rb), yb(Ma.base + Ma.H - 0.012)], [xb(Ma.uc - Ma.rb), yb(Ma.base + Ma.H - 0.012)]], "#ffffff", null, 0);
Ja.desenhar(sb, gb, vb, wb, { penaCorte: 0.25, pena: 1, meio: function () {
if (Ma.nivel == null || !(Ma.nivel > Ma.base + Ma.par)) return; var _b = xb(Ma.uc - Ma.rb + Ma.par), $b = xb(Ma.uc + Ma.rb - Ma.par), ac = yb(Ma.nivel), bc = yb(Ma.base + Ma.par);
sb.add('<path d="M' + i(_b) + " " + i(ac) + "H" + i($b) + "V" + i(bc) + "H" + i(_b) + 'Z" fill="' + I.agua + '" fill-opacity="0.75" stroke="none" data-cam="HID-SIMBOLO"/>'); l(sb, _b, ac, $b, ac, "#2a7fb8", 0.25, "HID-SIMBOLO");
} });
var Fb = Ma.tubos.filter(function (_b) { var $b = Ma.u({ x: Ma.q.x + _b.l.h[0], z: Ma.q.z + _b.l.h[2] }) - Ma.uc, ac = Ma.eixo === "z" ? _b.l.h[2] : _b.l.h[0]; return Math.abs($b) < 0.7 && ac < 0; });
Fb.forEach(function (_b) { var $b = _b.od / 2 * Xa; sb.add('<circle cx="' + i(xb(Ma.uc)) + '" cy="' + i(yb(_b.y)) + '" r="' + i($b) + '" fill="none" stroke="#15181c" stroke-width="0.25" stroke-dasharray="1.2 0.8" data-cam="HID-SIMBOLO"/>'); });
var Gb = [Bb], Hb = [], Ib = Math.round(Ma.desce * 1000), Jb = Math.round(Ma.H * 1000);
if (Ib > 0) { Gb.push(yb(Ma.base + Ma.H)); Hb.push(String(Ib)); } Gb.push(yb(Ma.base)); Hb.push(String(Jb));
t(sb, Gb, vb - 4, Hb, Na, xb(Ma.uc - Ma.rb) - 1, Qa); if (Ib > 0) t(sb, [Bb, yb(Ma.base)], vb - 11, [String(Ib + Jb)], Na, null, Qa);
s(sb, [xb(Ma.uc - Ma.rb), xb(Ma.uc + Ma.rb)], yb(Ma.base) + 5.5, ["Ø " + Pa(Ma.D * 1000, 0)], Na, yb(Ma.base) + 1);
var Kb = vb + Ya + 7, Lb = Ma.sg, Mb = Ma.uc + Lb * Ma.rb, Nb = [];
var Ob = Ma.uc - Lb * Ma.rb;
Nb.push({ p: [xb(Ma.uc + Lb * Ma.rb * 0.45), yb(Ma.topo - 0.0015)], t: "Grelha e porta-grelha no nível do piso acabado" });
Nb.push({ p: [Ab - 6, Db + (Eb - Db) * 0.45], t: "Piso, contrapiso" + (hb.length ? " e laje" : " e solo") });
if (Ib > 0) Nb.push({ p: [xb(Ma.uc + Lb * Ma.rb), yb(Ma.base + Ma.H + Ma.desce * 0.45)], t: "Prolongador do Ø da caixa, cortado em " + Ib + " mm" });
Nb.push({ p: [xb(Ma.uc + Lb * Ma.rb * 0.55), yb(Ma.base + Ma.H * 0.5)], t: "Copo do sifão mergulhado na água" });
if (Ma.nivel != null) Nb.push({ p: [xb(Ma.uc + Lb * Ma.rb * 0.8), yb(Ma.nivel - 0.006)], t: "Fecho hídrico: água parada até o fundo da saída" });
if (Ma.sai) Nb.push({ p: [Math.max(zb + 3, Math.min(Ab - 3, xb(Mb + Lb * 0.06))), yb(Ma.sai.y)], t: "Saída DN " + Ma.sai.l.dn + (Ma.sai.decl > 0.05 ? ", i = " + Pa(Ma.sai.decl, 1) + "%" : ""), sub: "fundo do tubo a " + Pa((Ma.topo - Ma.sai.y + Ma.sai.ri) * 1000, 0) + " mm do piso" });
Fb.forEach(function (_b, $b) { if (!$b) Nb.push({ p: [xb(Ma.uc) + _b.od / 2 * Xa * 0.7, yb(_b.y) + _b.od / 2 * Xa * 0.7], t: "Entrada DN " + _b.l.dn + " ao fundo (tracejada)" }); });
Nb.push({ p: [xb(Ma.uc + Lb * Ma.rb * 0.6), yb(Ma.base + 0.004)], t: "Corpo " + h(Ma.q.dn) + " mm" });
u(sb, Nb, Lb > 0 ? Kb : Kb, "D", ub + 1, yb(Ta) + 6, Na, _a - 2, Ha.quebrar);
var Pb = yb(Ta) + 8.5; sb.texto(xb(Ma.uc), Pb, "CORTE  1:" + Sa(Xa) + "  (mm)", Na, { al: "C" });
var Qb = Pb + 5, Rb = xb(Ma.uc) - $a.X(Ma.uc), Sb = $a.jan;
Ja.desenhar(sb, $a, Rb, Qb, { pena: 0.9 });
function Tb(_b, $b, ac, bc) { sb.add('<line x1="' + i(_b) + '" y1="' + i($b) + '" x2="' + i(ac) + '" y2="' + i(bc) + '" stroke="#15181c" stroke-width="0.13" stroke-dasharray="4 0.8 0.5 0.8" data-cam="HID-EIXO"/>'); }
var Ub = xb(Ma.uc), Vb = Qb + $a.Y(Ma.q.z);
Tb(Ub, ub, Ub, Bb - 1); Tb(Ub, yb(Ma.base) + 1, Ub, yb(Ma.base) + 2.6); Tb(Ub, Pb + 1.2, Ub, Qb + $a.h + 1.5);
Tb(Ub - Ma.rb * Xa - 3, Vb, Ub + Ma.rb * Xa + 3, Vb);
if (Ma.sai) Tb(xb(Ma.uc), yb(Ma.sai.y), Ab + 2, yb(Ma.sai.y - (Ab - xb(Ma.uc)) / Xa * Ma.sai.decl / 100));
var Wb = [];
function Xb(_b, $b, ac, bc) {
var cc = Qa(ac, Na), dc = bc === "D" ? _b - cc : bc === "C" ? _b - cc / 2 : _b, ec = [0, 1, -1, 2, -2], fc, gc = $b;
for (fc = 0; fc < ec.length; fc++) { gc = $b + ec[fc] * (Na + 0.6); if (!Wb.some(function (hc) { return dc < hc[2] && dc + cc > hc[0] && Math.abs(gc - hc[1]) < Na; })) break; }
Wb.push([dc, gc, dc + cc]); sb.texto(_b, gc, ac, Na, bc ? { al: bc } : {});
}
Ma.tubos.forEach(function (_b) {
var $b = _b.l.h[0], ac = _b.l.h[2], bc = Math.min(I.jan, _b.l.dh), cc = Rb + $a.X(Math.max(Sb.u0, Math.min(Sb.u1, Ma.q.x + $b * bc))), dc = Qb + $a.Y(Math.max(Sb.v0, Math.min(Sb.v1, Ma.q.z + ac * bc))), ec = (_b.l === Ma.saida ? "Saída DN " : "Entrada DN ") + _b.l.dn;
Tb(Ub, Vb, cc + $b * 2, dc + ac * 2);
if (Math.abs($b) > 0.9 && Qa(ec, Na) < Math.abs(cc - Ub) - Ma.rb * Xa - 2) Xb(cc, dc - _b.od / 2 * Xa - 1.2, ec, $b > 0 ? "D" : "E");
else if (Math.abs($b) > 0.9) Xb(cc + ($b > 0 ? 3 : -3), dc + Na * 0.35, ec, $b > 0 ? "E" : "D");
else Xb(cc + ($b < -0.1 ? -1 : 1) * (_b.od / 2 * Xa + 1.4), dc + (ac < 0 ? Na * 1.2 : -0.6), ec, $b < -0.1 ? "D" : "E");
});
sb.texto(xb(Ma.uc), Qb + $a.h + 5, "PLANTA  1:" + Sa(Xa), Na, { al: "C" });
if (jb) {
var Yb = vb + Ya + 7 + Math.max(0, (ib - Ra - Ya - 7 - jb.v.w) / 2), Zb = Qb + Math.max(0, ($a.h - jb.v.h) / 2);
Ja.desenhar(sb, jb.v, Yb, Zb, {}); sb.texto(Yb + jb.v.w / 2, Zb + Math.max(jb.v.h, 0) + 5, "ISOMÉTRICA  1:" + jb.esc, Na, { al: "C" });
}
}
ab = 2 + Za + 8.5 + 5 + Math.max($a.h, jb ? jb.v.h : 0) + 8;
return { w: ib, h: ab, escala: "1:" + Sa(Xa), peca: Ma.q, prolongador: Ma.desce, nivelAgua: Ma.nivel, fontes: Ma.g.fontes, desenhar: rb };
}
function Q(Ga, Ha, Ia, Ja, Ka) {
var La = b("HidRender3D", "./hidrender3d.js"), Ma = d(), Na = b("BimInst", "./biminst.js"), Oa = Ga.rede || {}, Pa = [], Qa = [], Ra = {}, Sa = 1e-6; if (!La || !Ma) return Pa;
function Ta(Xa, Ya) { return Xa.x >= Ha.x0 - Ya && Xa.x <= Ha.x1 + Ya && Xa.y >= Ha.y0 - Ya && Xa.y <= Ha.y1 + Ya && Xa.z >= Ha.z0 - Ya && Xa.z <= Ha.z1 + Ya; }
f(Oa.trechos).forEach(function (Xa) {
if (!Xa.p1 || !Xa.p2 || !Ja(Xa)) return; var Ya = 0, Za = 1, _a = true;
[["x", "x0", "x1"], ["y", "y0", "y1"], ["z", "z0", "z1"]].forEach(function (ab) {
var bb = Xa.p1[ab[0]], cb = Xa.p2[ab[0]] - bb, db = Ha[ab[1]], eb = Ha[ab[2]];
if (Math.abs(cb) < Sa) { if (bb < db || bb > eb) _a = false; return; }
var fb = (db - bb) / cb, gb = (eb - bb) / cb; Ya = Math.max(Ya, Math.min(fb, gb)); Za = Math.min(Za, Math.max(fb, gb));
});
if (!_a || Za - Ya < 1e-4) return; Ra[Xa.id] = Xa;
function $a(ab) { return { x: Xa.p1.x + (Xa.p2.x - Xa.p1.x) * ab, y: Xa.p1.y + (Xa.p2.y - Xa.p1.y) * ab, z: Xa.p1.z + (Xa.p2.z - Xa.p1.z) * ab }; }
Qa.push({ tipo: "tubo", t: Xa, q1: $a(Ya), q2: $a(Za), ta: Ya, tb: Za });
});
var Ua = {}; f(Oa.conexoes).forEach(function (Xa) { if (!Ta(Xa, -0.01)) return; var Ya = f(Xa.ramos).map(function (Za) { return Ra[Za && Za.trecho != null ? Za.trecho : Za]; }).filter(Boolean); if (!Ya.length) return; Ua[Xa.id] = Ya.sort(function (Za, _a) { return g(_a.dn, 0) - g(Za.dn, 0); })[0]; Qa.push({ tipo: "conexao", cx: Xa }); });
if (Ka) f(Oa.pecas).forEach(function (Xa) { if (!Ta(Xa, 0.02) || !Ka(Xa)) return; Ua[Xa.id] = { id: Xa.id, sistema: Xa.sistema, material: Xa.material, dn: Xa.dn, peca: Xa }; Qa.push({ tipo: "peca", k: Xa }); });
var Va = { itens: Qa, P: function (Xa) { return { u: Xa.x, v: -Xa.y, d: Xa.z }; }, b: { x0: Ha.x0, x1: Ha.x1, z0: Ha.z0, z1: Ha.z1 }, pv: { cota: Ha.y0 }, yT: Ha.y1, par3d: [], loucas: [], acess: [], vista: "" }, Wa = null;
try { Wa = La.cena({ rede: Oa }, Va, { lod: "perto" }); } catch (Xa) { return Pa; }
Wa.malhas.forEach(function (Xa) { var Ya = Ra[Xa.id] || Ua[Xa.id]; if (!Ya) return; var Za = Ia(Ya); Pa.push({ id: Xa.id, papel: Xa.tipo, trecho: Ya, pos: Xa.pos, idx: Xa.idx, inteiro: true, cor: Xa.tipo === "peca" ? Xa.cor : Xa.tipo === "tubo" ? Za : Xa.cor === "#222222" ? k.cor.anel : y(Za, -0.22) }); });
f(Oa.acessorios).forEach(function (Xa) {
if (!Xa.centro || !Ta(Xa.centro, 0) || !(Ra[Xa.trecho] || Ra[Xa.novoId])) return;
var Ya = Na && ((Na.ACESSORIOS[Xa.acessorio] || {}).variantes || {})[Xa.variante] || {}, Za = null;
try { Za = Ma.registro({ centro: Xa.centro, dir: Xa.dir, comprimento: Xa.comprimento, dn: Xa.dn, material: Xa.material, variante: Xa.variante, acessorio: Xa.acessorio, varMaterial: Ya.material, base: Xa.base }, { lod: "perto" }); } catch (_a) { Za = null; }
f(Za && Za.partes).forEach(function (_a) { var $a = Ma.PAPEL && (Ma.PAPEL[_a.acab] || _a.papel !== "corpo" && Ma.PAPEL[_a.papel]); Pa.push({ id: Xa.id, papel: "registro", acess: Xa, trecho: Ra[Xa.trecho] || Ra[Xa.novoId], pos: Array.prototype.slice.call(_a.malha.pos), idx: Array.prototype.slice.call(_a.malha.idx), inteiro: true, cor: $a ? $a.cor : /pvc/.test(h(Xa.material)) ? E(Xa) : "#b08d57" }); });
});
return Pa;
}
var R = { "Polietileno azul": "#34598f", "Plástico azul": "#24457f", "ABS azul": "#3488c7", "ABS branco": "#f1f1ee", "Polipropileno azul": "#1c3765", "Fibra de vidro": "#a9c8e2", "PVC marrom": "#a5806a", "PVC marrom polido": "#a5806a", "Alavanca laranja": "#e9704a", "Preto": "#26282b", "Plástico preto": "#26282b", "Branco": "#f1f3f5", "Azul": "#3a7fc4" };
function S(Ga, Ha, Ia, Ja, Ka) {
var La = b("ArqCortes", "./arqcortes.js"); if (!Ga || !La) return null;
try { return La.modeloCorte({ dados: Ga, op: {}, avisos: [] }, { eixo: Ha, coord: Ia, u0: Ja, u1: Ka, letra: "A", semRua: true }); } catch (Ma) { return null; }
}
function T(Ga, Ha) {
[[0, Ha[0], 1], [0, Ha[2], -1], [1, Ha[1], 1], [1, Ha[3], -1]].forEach(function (Ia) { var Ja = [], Ka; for (Ka = 0; Ka < Ga.length; Ka++) { var La = Ga[Ka], Ma = Ga[(Ka + 1) % Ga.length], Na = (La[Ia[0]] - Ia[1]) * Ia[2], Oa = (Ma[Ia[0]] - Ia[1]) * Ia[2]; if (Na >= 0) Ja.push(La); if (Na * Oa < 0) { var Pa = Na / (Na - Oa); Ja.push([La[0] + (Ma[0] - La[0]) * Pa, La[1] + (Ma[1] - La[1]) * Pa]); } } Ga = Ja; });
return Ga;
}
function U(Ga, Ha, Ia, Ja, Ka) {
var La = []; if (!Ha) return La;
function Ma(Oa, Pa, Qa, Ra) { Oa = T(Oa, Ka); if (Oa.length < 3) return; m(Ga, Oa, Pa, null, 0); if (Qa) p(Ga, Oa, Qa[0], Qa[1], 0.1, Qa[2], Qa[3]); Oa.forEach(function (Sa, Ta) { var Ua = Oa[(Ta + 1) % Oa.length]; if ((Sa[0] === Ua[0] && (Math.abs(Sa[0] - Ka[0]) < 1e-6 || Math.abs(Sa[0] - Ka[2]) < 1e-6)) || (Sa[1] === Ua[1] && (Math.abs(Sa[1] - Ka[1]) < 1e-6 || Math.abs(Sa[1] - Ka[3]) < 1e-6))) return; l(Ga, Sa[0], Sa[1], Ua[0], Ua[1], "#15181c", Ra || 0.35, "HID-CONTEXTO"); }); La.push(o(Oa)); }
function Na(Oa, Pa, Qa, Ra) { return [[Ia(Oa), Ja(Ra)], [Ia(Pa), Ja(Ra)], [Ia(Pa), Ja(Qa)], [Ia(Oa), Ja(Qa)]]; }
Ha.lajes.forEach(function (Oa) { Ma(Na(Oa.u0, Oa.u1, Oa.y0, Oa.y1), k.cor.concreto, [1.1, "#8a9097"]); });
Ha.paredes.forEach(function (Oa) {
var Pa = [Oa.yb, Oa.yt]; Oa.aberturas.forEach(function (Ta) { Pa.push(Ta.y0, Ta.y1); }); Pa = Pa.filter(function (Ta) { return Ta >= Oa.yb && Ta <= Oa.yt; }).sort(function (Ta, Ua) { return Ta - Ua; });
for (var Qa = 0; Qa + 1 < Pa.length; Qa++) { if (Pa[Qa + 1] - Pa[Qa] < 1e-4) continue; var Ra = (Pa[Qa] + Pa[Qa + 1]) / 2, Sa = Oa.aberturas.filter(function (Ta) { return Ta.y0 < Ra && Ta.y1 > Ra && Ta.u1 - Ta.u0 > (Oa.u1 - Oa.u0) * 0.8; })[0]; if (!Sa) Ma(Na(Oa.u0, Oa.u1, Pa[Qa], Pa[Qa + 1]), k.cor.parede, [1.5, "#9aa0a6"]); }
});
f(Ha.pecas).forEach(function (Oa) { if (Oa.caixaDagua) return; var Pa = Oa.poli ? Oa.poli.map(function (Qa) { return [Ia(Qa[0]), Ja(Qa[1])]; }) : Na(Oa.u0, Oa.u1, Oa.y0, Oa.y1); Ma(Pa, Oa.cls === "madeira" ? "#e4cfae" : Oa.cls === "aco" ? "#9fb0c0" : Oa.cls === "alv" ? k.cor.parede : k.cor.concreto, Oa.cls === "conc" ? [1.1, "#8a9097"] : null, 0.25); });
Ha.telhado.forEach(function (Oa) { Ma([[Ia(Oa.u0), Ja(Oa.ya)], [Ia(Oa.u1), Ja(Oa.yb)], [Ia(Oa.u1), Ja(Oa.yb - Oa.esp)], [Ia(Oa.u0), Ja(Oa.ya - Oa.esp)]], "#d8c2a6", null, 0.25); });
return La;
}
function V(Ga, Ha, Ia) {
var Ja = Ha.map(function (gb) { return [gb.p[0] - 0.8, gb.p[1] - 0.8, gb.p[0] + 0.8, gb.p[1] + 0.8]; }), Ka = Ia.h, La = [], Ma = Ia.area; function Na(gb, hb, ib) { return gb[0] < hb[2] + ib && gb[2] > hb[0] - ib && gb[1] < hb[3] + ib && gb[3] > hb[1] - ib; }
function Oa(gb, hb) { var ib = Pa(gb, hb); return !!ib; }
function Pa(gb, hb) { var ib = 0, jb = 1, kb = [gb[2] - gb[0], gb[3] - gb[1]], lb = [[-kb[0], gb[0] - hb[0]], [kb[0], hb[2] - gb[0]], [-kb[1], gb[1] - hb[1]], [kb[1], hb[3] - gb[1]]]; for (var mb = 0; mb < 4; mb++) { if (lb[mb][0] === 0) { if (lb[mb][1] < 0) return null; continue; } var nb = lb[mb][1] / lb[mb][0]; if (lb[mb][0] < 0) ib = Math.max(ib, nb); else jb = Math.min(jb, nb); if (ib > jb) return null; } return [ib, jb]; }
function Qa(gb, hb) { function ib(jb, kb, lb, mb, nb, ob) { return (lb - jb) * (ob - kb) - (mb - kb) * (nb - jb); } return ib(gb[0], gb[1], gb[2], gb[3], hb[0], hb[1]) * ib(gb[0], gb[1], gb[2], gb[3], hb[2], hb[3]) < 0 && ib(hb[0], hb[1], hb[2], hb[3], gb[0], gb[1]) * ib(hb[0], hb[1], hb[2], hb[3], gb[2], gb[3]) < 0; }
var Ra = Ha.map(function (gb) {
var hb = [], ib = !gb.linhas && (gb.t || "").length > 10 && /^(.+) (DN \d+)$/.exec(gb.t || "");
[gb.linhas || [gb.t], ib ? [ib[1], ib[2]] : null].concat(f(gb.alt)).forEach(function (jb, kb) {
if (!jb) return; var lb = Math.max.apply(null, jb.map(function (zb) { return Ia.larg(zb.t || zb, Ka); })), mb = jb.length * Ka * k.entre - Ka * 0.35;
for (var nb = gb.rMin || 4; nb <= (Ia.rMax || 48); nb += 2) for (var ob = 0; ob < 24; ob++) {
var pb = ob / 24 * 2 * Math.PI, qb = Math.cos(pb), rb = Math.sin(pb), sb = gb.p[0] + qb * nb, tb = gb.p[1] + rb * nb, ub = gb.centro ? 0 : qb >= -0.01 ? 1 : -1, vb = ub > 0 ? sb + 1 : ub < 0 ? sb - 1 - lb : sb - lb / 2, wb = ub ? [vb, tb - mb / 2, vb + lb, tb + mb / 2] : [vb, rb > 0 ? tb + 0.6 : tb - 0.6 - mb, vb + lb, rb > 0 ? tb + 0.6 + mb : tb - 0.6];
if (gb.baixo && rb < 0.5) continue; if (gb.centro && Math.abs(qb) > 0.01) continue;
if (wb[0] < Ma[0] || wb[2] > Ma[2] || wb[1] < Ma[1] || wb[3] > Ma[3]) continue;
if (Ia.v.ocupado(wb[0] - Ia.x - 0.7, wb[1] - Ia.y - 0.7, wb[2] - Ia.x + 0.7, wb[3] - Ia.y + 0.7)) continue;
if (f(Ia.obst).concat(Ja).some(function (zb) { return Na(wb, zb, 0.7); })) continue;
var xb = 0; for (var yb = 2.5; yb < nb; yb += 1) if (Ia.v.ocupado(gb.p[0] + qb * yb - Ia.x - 0.2, gb.p[1] + rb * yb - Ia.y - 0.2, gb.p[0] + qb * yb - Ia.x + 0.2, gb.p[1] + rb * yb - Ia.y + 0.2)) xb++;
hb.push({ c: nb + (jb.perde || kb * (Ia.pDuas != null ? Ia.pDuas : 40)) + xb * 3 + (Math.abs(rb) < 0.3 ? 0 : 1.5) + (gb.lado && gb.lado !== ub ? 8 : 0), ls: jb, bx: wb, ld: [gb.p[0], gb.p[1], sb, tb], s: ub, x: ub > 0 ? vb : ub < 0 ? vb + lb : sb });
}
});
return hb.sort(function (jb, kb) { return jb.c - kb.c; });
});
function Sa(gb, hb) { var ib = gb.bx; return Na(ib, hb.bx, 0.7) || Oa(hb.ld, [ib[0] - 0.4, ib[1] - 0.4, ib[2] + 0.4, ib[3] + 0.4]) || Qa(hb.ld, gb.ld) || Oa(gb.ld, hb.bx); }
function Ta(gb) {
var hb = [], ib = 0; gb.forEach(function (jb) {
var kb = null; for (var lb = 0; lb < Ra[jb].length && !kb; lb++) { var mb = Ra[jb][lb]; if (!hb.some(function (nb) { return nb && Sa(mb, nb); })) kb = mb; }
hb[jb] = kb; ib += kb ? kb.c : 500;
});
return { pos: hb, c: ib };
}
var Ua = Ha.map(function (gb, hb) { return hb; }), Va = Ta(Ua), Wa = 7; function Xa(gb) { Wa = (Wa * 16807) % 2147483647; return Wa % gb; }
for (var Ya = 0; Ya < 80 && Ha.length > 1; Ya++) { var Za = Ua.slice(); for (var _a = Za.length - 1; _a > 0; _a--) { var $a = Xa(_a + 1), ab = Za[_a]; Za[_a] = Za[$a]; Za[$a] = ab; } var bb = Ta(Za); if (bb.c < Va.c - 1e-6) Va = bb; }
function cb(gb, hb, ib) { for (var jb = 0; jb < Ra[gb].length && Ra[gb][jb].c < ib; jb++) { var kb = Ra[gb][jb]; if (!hb.some(function (lb, mb) { return lb && mb !== gb && Sa(kb, lb); })) return kb; } return null; }
function db(gb) { return gb ? gb.c : 500; }
for (var eb = 0, fb = true; eb < 6 && fb && Ha.length > 1; eb++) { fb = false; Ha.forEach(function (gb, hb) {
var ib = Va.pos, jb = db(ib[hb]); if (jb < 9) return;
for (var kb = 0; kb < Ra[hb].length && kb < 240 && Ra[hb][kb].c < jb - 1; kb++) {
var lb = Ra[hb][kb], mb = []; for (var nb = 0; nb < ib.length && mb.length < 3; nb++) if (ib[nb] && nb !== hb && Sa(lb, ib[nb])) mb.push(nb); if (mb.length > 2) continue;
var ob = ib.slice(), pb = jb, qb = lb.c; ob[hb] = lb; mb.forEach(function (sb) { pb += db(ib[sb]); ob[sb] = null; });
for (var rb = 0; rb < mb.length && qb < pb; rb++) { ob[mb[rb]] = cb(mb[rb], ob, pb - qb); qb += db(ob[mb[rb]]); }
if (qb < pb - 1) { Va = { pos: ob, c: Va.c - pb + qb }; fb = true; return; }
}
}); }
Ha.forEach(function (gb, hb) {
var ib = Va.pos[hb]; if (!ib) { La.push(gb); return; }
l(Ga, ib.ld[0], ib.ld[1], ib.ld[2], ib.ld[3], gb.cor || k.cor.chamada, k.pena.chamada, "HID-COTA"); Ga.ponto(gb.p[0], gb.p[1], 0.45, gb.cor || k.cor.chamada);
ib.ls.forEach(function (jb, kb) { Ga.texto(ib.x, ib.bx[1] + Ka * 0.82 + kb * Ka * k.entre, jb.t || jb, Ka, { al: ib.s > 0 ? "E" : ib.s < 0 ? "D" : "C", cor: jb.cor || gb.cor }); });
});
return La;
}
var W = { alim: "Entrada", cons: "Saída", extr: "Extravasor", limp: "Limpeza" }, X = { alim: /entrada|alimenta/i, cons: /^saida$|consumo/i, extr: /extravasor|ladrao/i, limp: /limpeza|dreno/i };
var Y = { alimentacao: "Alimentação", saida: "Saída", tomada: "Descida do barrilete", barrilete: "Barrilete", coletor: "Interligação", ventilacao: "Ventilação do barrilete", respiro: "Respiro", extravasor: "Extravasor", limpeza: "Limpeza", coluna: "Coluna" };
var Z = { registro_esfera: "Registro de esfera", registro_gaveta: "Registro de gaveta", registro_pressao: "Registro de pressão" };
var _ = 0.15;
function $(Ga, Ha, Ia) { var Ja = Ga != null ? Ga - _ : null, Ka = Ha != null && Ia ? Ha - Ia / 2000 : null; return Ja == null ? Ka : Ka == null ? Ja : Math.min(Ja, Ka); }
function aa(Ga, Ha, Ia) {
var Ja = c(), Ka = Ga.modelo && Ga.modelo.estado, La = Ga.modelo && Ga.modelo.avaliarFam, Ma = null, Na = null; if (!Ja || typeof La !== "function") return null;
f(Ka && Ka.familias).forEach(function (ob) { if (h(ob.id) === Ha.id) Ma = ob; }); if (!Ma) return null;
try { Na = La(Ma.famId, Ma.tipoId, Ma.inst || {}); } catch (ob) { Na = null; }
var Oa = Ja.daFamilia(Na, Ma, { cores: R }).filter(function (ob) { return ob.pos.length && !/^gravação/.test(h(ob.material)) && f(ob.partes).indexOf("logo") < 0; }); if (!Oa.length) return null;
var Pa = { q: Ha, f: Ma, av: Na, tanque: [], pecas: [], bar: Ia.barrilete(Ga, Ha), cons: f(Na.conectores), lig: Ia.ligacoes ? Ia.ligacoes(Ga, Ha) : null };
var Qa = {}, Ra = { alim: "alimentacao", cons: "saida", extr: "extravasor", limp: "limpeza" }; Pa.bar.tubos.forEach(function (ob) { Qa[ob.id] = 1; });
Object.keys(Ra).forEach(function (ob) {
var pb = Pa.lig && Pa.lig[ob] && Pa.lig[ob].ponta ? [Pa.lig[ob].ponta] : [], qb = 0; function rb(tb, ub) { return Math.abs(tb.x - ub.x) + Math.abs(tb.y - ub.y) + Math.abs(tb.z - ub.z) < 0.05; }
while (pb.length && qb++ < 60) { var sb = pb.shift(); f(Ga.rede && Ga.rede.trechos).forEach(function (tb) {
if (Qa[tb.id] || !tb.p1 || !tb.p2 || tb.sistema !== "agua_fria" || /^bar-/.test(h(tb.id))) return; var ub = rb(tb.p1, sb), vb = rb(tb.p2, sb); if (!ub && !vb) return;
Qa[tb.id] = 1; Pa.bar.tubos.push({ id: tb.id, parte: Ra[ob], p1: tb.p1, p2: tb.p2, dn: Pa.lig[ob].dn != null && qb === 1 ? Pa.lig[ob].dn : g(tb.dn, null) }); var wb = ub ? tb.p2 : tb.p1; if (j(wb.x - Ma.x, wb.z - Ma.z) < ba(Ia) + 1) pb.push(wb); }); }
});
Pa.inter = Ia.interlig ? Ia.interlig(Ga, Ha, Pa.bar) : null;
var Sa = null; Oa.forEach(function (ob) { Ja.componentes(ob).forEach(function (pb, qb) { pb.material = ob.material; if (!Sa || pb.idx.length > Sa.idx.length) Sa = pb; Pa.pecas.push(pb); }); });
var Ta = Ja.caixaDe([Sa]); Pa.pecas = Pa.pecas.filter(function (ob) { if (ob.material !== Sa.material && ob.material !== "Plástico preto") return true; Pa.tanque.push(ob); return false; });
Pa.b = Ja.caixaDe(Pa.tanque); Pa.bCorpo = Ta; void Ta;
var Ua = g(Ma.rotY, g(Ma.inst && Ma.inst.rotY, 0)), Va = Math.cos(Ua), Wa = Math.sin(Ua);
Pa.mundo = function (ob) { return { x: Ma.x + ob.x * Va + ob.z * Wa, y: Ma.y + g(ob.y, 0), z: Ma.z - ob.x * Wa + ob.z * Va }; };
function Xa(ob) { return Pa.cons.filter(function (pb) { return ob.test(h(pb.id)); })[0] || null; }
var Ya = Xa(/extravasor|ladrao/i), Za = Xa(/^saida$|consumo/i) || Xa(/saida/i), _a = 0, $a = 0;
Pa.bar.tubos.forEach(function (ob) { if (ob.parte === "extravasor") _a = Math.max(_a, g(ob.dn, 0)); if (ob.parte === "saida") $a = Math.max($a, g(ob.dn, 0)); });
Pa.naMin = Za && $a ? Ma.y + Za.y + $a / 2000 : null;
var ab = Xa(/entrada|alimenta/i), bb = $(ab ? ab.y : null, Ya && _a ? Ya.y : null, _a); Pa.naMax = bb != null && bb > 0 ? Ma.y + bb : null;
var cb = b("HidFamilias", "./hidfamilias.js"), db = f(Ma.servicos).some(function (ob) { return /boia/i.test(h(ob.rotulo)); }); Pa.boia = null;
if (ab && db && cb && cb.porId) {
var eb = null; try { eb = cb.porId("hid-torneira-boia"); } catch (ob) { eb = null; }
var fb = eb && (f(eb.tipos).filter(function (ob) { return ob && ob.id === "t-fortlev-1-670-013-1"; })[0] || f(eb.tipos)[0]), gb = null; try { gb = fb ? La(eb.id, fb.id, {}) : null; } catch (ob) { gb = null; }
if (gb && ab.dir) {
var hb = Pa.mundo(ab), ib = -(ab.dir.x * Va + g(ab.dir.z, 0) * Wa), jb = -(-ab.dir.x * Wa + g(ab.dir.z, 0) * Va), kb = hb.x + ib * 0.105, lb = hb.z + jb * 0.105;
Pa.boia = Ja.daFamilia(gb, { x: kb, y: hb.y, z: lb, rotY: Math.atan2(-jb, ib) }, { cores: R }).filter(function (ob) { return !/^gravação/.test(h(ob.material)); }); Pa.boia.forEach(function (ob) { ob.inteiro = true; ob.papel = "boia"; });
}
}
var mb = { x0: Pa.b.x0, x1: Pa.b.x1, y0: Pa.b.y0, y1: Pa.b.y1, z0: Pa.b.z0, z1: Pa.b.z1 }, nb = ba(Ia);
Pa.bar.tubos.forEach(function (ob) { [ob.p1, ob.p2].forEach(function (pb) { mb.x0 = Math.min(mb.x0, Math.max(pb.x, Pa.b.x0 - nb)); mb.x1 = Math.max(mb.x1, Math.min(pb.x, Pa.b.x1 + nb)); mb.z0 = Math.min(mb.z0, Math.max(pb.z, Pa.b.z0 - nb)); mb.z1 = Math.max(mb.z1, Math.min(pb.z, Pa.b.z1 + nb)); mb.y1 = Math.max(mb.y1, Math.min(pb.y, Pa.b.y1 + 0.6)); mb.y0 = Math.min(mb.y0, Math.max(pb.y, Pa.b.y0 - 2.2)); }); });
Pa.mx = mb; Pa.dados = Ia.dadosArq ? Ia.dadosArq(Ga) : null; return Pa;
}
function ba(Ga) { return g(Ga.alcance, 1.4); }
function ca(Ga, Ha, Ia, Ja, Ka) {
var La = -Infinity; Ga.forEach(function (Ma) { for (var Na = 0; Na < Ma.idx.length; Na++) { var Oa = Ma.idx[Na] * 3, Pa = Ma.idx[Na % 3 === 2 ? Na - 2 : Na + 1] * 3, Qa = Ma.pos[Oa + Ha] - Ja, Ra = Ma.pos[Pa + Ha] - Ja; if (Qa * Ra > 0 || Qa === Ra) continue; La = Math.max(La, Ma.pos[Oa + Ia] + (Ma.pos[Pa + Ia] - Ma.pos[Oa + Ia]) * Qa / (Qa - Ra)); } });
return isFinite(La) ? La : Ka;
}
function da(Ga, Ha, Ia, Ja, Ka, La) {
var Ma = c(), Na = La.h, Oa = La.k, Pa = Ka.larg, Qa = Ka.br, Ra = Ha.q, Sa = Ia === "x", Ta = Sa ? Ha.f.z : Ha.f.x, Ua = Ha.mx, Va = 0.12, Wa = Sa ? "z" : "-x";
var Xa = (Sa ? Ua.x0 : Ua.z0) - Va, Ya = (Sa ? Ua.x1 : Ua.z1) + Va, Za = Math.max(Ua.y1 + 0.05, Ha.b.y1 + g(La.folgaT, 8) / Oa), _a = {}; Ha.bar.tubos.forEach(function (tb) { _a[tb.id] = tb; });
var $a = La.yB != null ? La.yB : Ua.y0 - 0.12;
var ab = S(Ha.dados, Ia, Ta, Xa - 0.6, Ya + 0.6);
if (ab) { ab.paredes.forEach(function (tb) { if (tb.yt < $a || tb.yb > Za) { if (!(tb.yt < $a && $a - tb.yt < 0.5)) return; } if (tb.u1 > Xa - 0.45 && tb.u0 < Xa) Xa = Math.min(Xa, tb.u0 - 0.05); if (tb.u0 < Ya + 0.45 && tb.u1 > Ya) Ya = Math.max(Ya, tb.u1 + 0.05); }); if (La.yB == null) ab.paredes.concat(ab.lajes.map(function (tb) { return { yt: tb.y1 }; })).forEach(function (tb) { if (tb.yt < $a + 0.25 && tb.yt > $a - 0.6 && tb.yt < Ha.b.y0) $a = Math.min($a, tb.yt - 0.2); }); }
var bb = Q(Ga, { x0: Ua.x0 - Va, x1: Ua.x1 + Va, y0: $a, y1: Za, z0: Ua.z0 - Va, z1: Ua.z1 + Va }, E, function (tb) { return !!_a[tb.id] || tb.sistema === "agua_fria"; });
var cb = { eixo: Wa }, db = Ma.janelaDe(Ha.tanque, cb, 0), eb = Sa ? 1 : -1, fb = Ta * eb;
bb = bb.filter(function (tb) { var ub = Ma.janelaDe([tb], cb, 0), vb = 0; for (var wb = Sa ? 2 : 0; wb < tb.pos.length; wb += 3) vb += tb.pos[wb] * eb; vb /= tb.pos.length / 3; return !(vb > fb + 0.05 && ub.u0 < db.u1 && ub.u1 > db.u0 && ub.v0 < db.v1 && ub.v1 > db.v0); });
var gb = { u0: Xa, u1: Ya, v0: $a, v1: Za }, hb = Ha.naMax != null ? { y: Ha.naMax, cor: "#7db4e2" } : null;
var ib = Ha.tanque.map(function (tb, ub) { var vb = {}; for (var wb in tb) vb[wb] = tb[wb]; vb.grupo = "tanque"; vb.casca = 0.006; vb.corCorte = "#1c3765"; vb.cor = "#a9c1e0"; vb.suave = 0.3; vb.agua = hb; vb.id = "tanque"; return vb; }), jb = Ha.pecas.map(function (tb) { var ub = {}; for (var vb in tb) ub[vb] = tb[vb]; ub.inteiro = true; return ub; });
var kb = ea(ab, Ha, Sa), lb = null; function mb() { lb = lb || Ma.vista(ib.concat(jb, bb, Ha.boia && Sa ? Ha.boia : []), { eixo: Wa, corte: Ta, k: Oa, px: 9, janela: gb }); }
var nb = [["Topo da tampa", Ha.b.y1], Ha.naMax != null ? ["N.A. máx.", Ha.naMax] : null, Ha.naMin != null ? ["N.A. mín.", Ha.naMin] : null, ["Fundo do reservatório", Ha.b.y0]].filter(Boolean);
var ob = null; if (ab) ab.paredes.forEach(function (tb) { if (tb.yt > $a && tb.yt < Ha.b.y0 && !tb.muro) ob = ob == null ? tb.yt : Math.max(ob, tb.yt); }); if (ob != null) nb.push(["Topo da parede", ob]);
var pb = Sa ? Math.max.apply(null, nb.map(function (tb) { return Pa(tb[0] + " +" + Qa(tb[1], 2), Na); })) + 1 : 0, qb = Sa ? 8 : 0, rb = Sa ? g(La.wDir, 40) : g(La.wDir, 2);
function sb(tb, ub, vb) {
mb(); var wb = ub + pb + qb, xb = vb; function yb(dc) { return wb + (dc - Xa) * Oa; } function zb(dc) { return xb + (Za - dc) * Oa; }
var Ab = [wb, xb, yb(Ya), zb($a)], Bb = U(tb, ab, yb, zb, Ab), Cb = [];
if (Sa) {
var Db = ub + 5; Cb = nb.map(function (dc) {
var ec = wb, fc = /^N\.A\./.test(dc[0]); if (dc[0] === "Topo da parede") ab.paredes.forEach(function (hc) { if (Math.abs(hc.yt - dc[1]) < 1e-6 && hc.u0 < (Xa + Ya) / 2) ec = Math.max(wb, yb(hc.u0)); });
else { var gc = dc[1] === Ha.b.y1 ? 0.4 : dc[1] === Ha.b.y0 ? -0.6 : 0; for (ec = yb(db.u0) - 0.5; ec < yb((db.u0 + db.u1) / 2) && !lb.ocupado(ec - wb, zb(dc[1]) + gc - xb - 0.2, ec - wb + 0.5, zb(dc[1]) + gc - xb + 0.2);) ec += 0.5; if (fc) ec += 0.6; }
return { p: [ec, zb(dc[1])], cota: !fc, t: dc[0] + " " + (dc[1] >= 0 ? "+" : "") + Qa(dc[1], 2) };
});
v(tb, Cb, ub + qb, Db, Na); Cb.forEach(function (dc) { Bb.push([Db, dc.yl - 0.2, dc.p[0], dc.yl + 0.2], [ub + qb, dc.yl - Na, ub + qb + Pa(dc.t, Na), dc.yl]); });
var Eb = [zb(Ha.b.y1), zb(Ha.b.y0)], Fb = [Qa(Ha.b.y1 - Ha.b.y0, 2)]; if (ob != null) { Eb.push(zb(ob)); Fb.push(Qa(Ha.b.y0 - ob, 2)); } t(tb, Eb, Db, Fb, Na, null, Pa);
}
Ma.desenhar(tb, lb, wb, xb, { penaCorte: 0.22 });
var Gb = (Ma.janelaDe(Ha.tanque, cb, 0).u0 + Ma.janelaDe(Ha.tanque, cb, 0).u1) / 2, Hb = lb.cortes.filter(function (dc) { return dc.id === "tanque"; })[0];
if (Ha.naMax != null && Hb) {
var Ib = lb.Y(Ha.naMax), Jb = -Infinity, Kb = Infinity, Lb = lb.X(Gb); Hb.bordas.forEach(function (dc) { if ((dc[1] - Ib) * (dc[3] - Ib) <= 0) { var ec = dc[1] === dc[3] ? dc[0] : dc[0] + (Ib - dc[1]) / (dc[3] - dc[1]) * (dc[2] - dc[0]); if (ec < Lb) Jb = Math.max(Jb, ec); else Kb = Math.min(Kb, ec); } });
if (isFinite(Jb) && isFinite(Kb)) { l(tb, wb + Jb, xb + Ib, wb + Kb, xb + Ib, k.cor.aguaLinha, 0.25); var Mb = wb + Lb + (Sa ? 4 : 9); m(tb, [[Mb, xb + Ib], [Mb - 1.3, xb + Ib - 2.1], [Mb + 1.3, xb + Ib - 2.1]], "#ffffff", k.cor.aguaLinha, 0.2, "HID-SIMBOLO"); [0.8, 1.5].forEach(function (dc, ec) { l(tb, Mb - 1.6 + ec * 0.6, xb + Ib + dc, Mb + 1.6 - ec * 0.6, xb + Ib + dc, k.cor.aguaLinha, 0.15); }); }
}
var Nb = [], Ob = {};
function Pb(dc) { return [yb(Sa ? dc.x : dc.z), zb(dc.y)]; } function Qb(dc) { return dc[0] > wb + 1 && dc[0] < yb(Ya) - 1 && dc[1] > xb + 1 && dc[1] < zb($a) - 1; }
function Rb(dc) { return lb.ocupado(dc[0] - wb - 0.4, dc[1] - xb - 0.4, dc[0] - wb + 0.4, dc[1] - xb + 0.4) > 0; }
var Sb = Sa ? /alimentacao|saida|tomada|barrilete|ventilacao|coluna|respiro|coletor/ : /extravasor|limpeza|coletor|coluna/, Tb = {}; bb.forEach(function (dc) { Tb[dc.id] = 1; });
var Ub = {}; Ha.bar.tubos.forEach(function (dc) { if (!Sb.test(dc.parte) || !Tb[dc.id]) return; var ec = Pb(dc.p1), fc = Pb(dc.p2), gc = j(fc[0] - ec[0], fc[1] - ec[1]); if (gc < 1.5) return; [0.5, 0.75, 0.25, 0.9].some(function (hc) { var ic = [ec[0] + (fc[0] - ec[0]) * hc, ec[1] + (fc[1] - ec[1]) * hc]; if (!Qb(ic) || !Rb(ic)) return false; if (!Ub[dc.parte] || gc > Ub[dc.parte].L) Ub[dc.parte] = { L: gc, p: ic, t: dc }; return true; }); });
Object.keys(Ub).forEach(function (dc) { var ec = Ub[dc], fc = Y[dc] || dc, gc = dc === "coluna" ? f(Ha.bar.colunas).filter(function (ic) { return ic.nome; })[0] : null; if (gc) fc = "Coluna " + gc.nome; if (dc === "coletor" && Ha.inter) { Nb.push({ p: ec.p, t: Ha.inter, L: ec.L }); return; } var hc = gc ? na(Ga, ec.t.id, ec.t.dn, ma(Qa)) : []; fc += ec.t.dn ? " DN " + ec.t.dn : ""; Nb.push(hc.length ? { p: ec.p, linhas: [fc].concat(hc), L: ec.L } : { p: ec.p, t: fc, L: ec.L }); });
var Vb = Ga.rede || {}; f(Vb.acessorios).forEach(function (dc) { if (!Tb[dc.id] || !Z[dc.acessorio] || Ob[dc.id]) return; Ob[dc.id] = 1; var ec = Pb(dc.centro), fc = _a[dc.trecho] || _a[dc.novoId]; if (!Qb(ec) || (fc && !Sb.test(fc.parte))) return; Nb.push({ p: ec, t: Z[dc.acessorio] + " DN " + dc.dn, L: 0 }); });
if (Sa && Ha.boia) { var Wb = Ha.boia.filter(function (dc) { return dc.material === "Polipropileno azul"; }), Xb = Ma.janelaDe(Wb.length ? Wb : Ha.boia, cb, 0); Nb.push({ p: Wb.length ? [yb((Xb.u0 + Xb.u1) / 2), zb((Xb.v0 + Xb.v1) / 2)] : [yb((Xb.u0 + Xb.u1) / 2 + 0.03), zb(Xb.v0 + 0.04)], t: "Torneira de boia", L: 0 }); }
if (Sa) Nb.push({ p: [yb((db.u0 + db.u1) / 2 + 0.2), zb(ca(Ha.tanque, 0, 1, (db.u0 + db.u1) / 2 + 0.2, Ha.b.y1) - 0.012)], t: "Tampa" + (g(Ha.av.valores && Ha.av.valores.Diametro_tampa, 0) ? " Ø " + Qa(Ha.av.valores.Diametro_tampa, 2) + " m" : ""), L: 0 });
if (Sa && !kb) Nb.push({ p: [yb(db.u0 + (db.u1 - db.u0) * 0.3), zb(Ha.b.y0) + 0.4], t: "Apoio: ver projeto estrutural", alt: [["Apoio: ver", "projeto estrutural"]], L: 0, baixo: true });
Object.keys(W).forEach(function (dc) {
if (!Ha.lig || !Ha.lig[dc] || Ha.lig[dc].tubo || (/alim|cons/.test(dc) !== Sa)) return; var ec = Ha.cons.filter(function (gc) { return X[dc].test(h(gc.id)); })[0]; if (!ec) return;
var fc = Pb(Ha.mundo(ec)); if (Qb(fc)) Nb.push({ p: fc, linhas: [W[dc] + ":", "sem tubo no modelo"], cor: "#c00000", L: 0 });
});
{
var Yb = null, Zb = Ha.bar.tubos.filter(function (dc) { return /extravasor|limpeza/.test(dc.parte); });
Zb.forEach(function (dc) { [dc.p1, dc.p2].forEach(function (ec, fc) { var gc = Zb.some(function (ic) { return ic !== dc && [ic.p1, ic.p2].some(function (jc) { return Math.abs(jc.x - ec.x) + Math.abs(jc.y - ec.y) + Math.abs(jc.z - ec.z) < 0.06; }); }), hc = fc ? dc.p1 : dc.p2; if (!gc && hc.y - ec.y > 0.05 && (!Yb || ec.y < Yb.y)) Yb = ec; }); });
var _b = Yb ? Pb({ x: Yb.x, y: Yb.y + 0.03, z: Yb.z }) : null; if (Yb && Qb(_b) && Rb(_b)) Nb.push({ p: _b, linhas: ["Saída livre do extravasor", "e da limpeza"], L: 0 });
}
Nb.sort(function (dc, ec) { return (ec.centro ? 1 : 0) - (dc.centro ? 1 : 0) || dc.p[1] - ec.p[1]; });
var $b = Nb;
var ac = Ha.q.volume != null ? Qa(Ha.q.volume, 0) + " L" : ""; var bc = Ha.b.y1 - Math.max(0.075, (Ha.b.y1 - Ha.b.y0) * 0.25); $b.push({ p: [yb(ca(Ha.tanque, 1, Sa ? 0 : 2, bc, db.u1) - 0.05), zb(bc)], t: h(Ra.nome) + (ac ? " - " + ac : ""), L: 0 });
var cc = V(tb, $b, { h: Na, larg: Pa, v: lb, x: wb, y: xb, obst: Bb, area: [ub + (Sa ? qb : 0.5), xb - 3, yb(Ya) + rb, zb($a) - 0.5] }); if (cc.length && La.avisos) La.avisos.push("Reservatório " + Ra.nome + ", corte " + Ja + "-" + Ja + ": sem lugar para " + cc.map(function (dc) { return dc.t || dc.linhas[0]; }).join(", ") + ".");
}
return { w: pb + qb + (Ya - Xa) * Oa + rb, h: (Za - $a) * Oa, desenhar: sb, letra: Ja, mc: ab, u0: Xa, u1: Ya, yB: $a, eixo: Ia, coord: Ta, semApoio: !kb };
}
function ea(Ga, Ha, Ia) { if (Ha.b.y0 <= 0.05) return true; if (!Ga) return false; var Ja = Ia ? Ha.b.x0 : Ha.b.z0, Ka = Ia ? Ha.b.x1 : Ha.b.z1, La = Ha.b.y0; function Ma(Na, Oa, Pa) { return Math.abs(Pa - La) <= 0.08 && Oa > Ja && Na < Ka; } return Ga.paredes.some(function (Na) { return Ma(Na.u0, Na.u1, Na.yt); }) || Ga.lajes.some(function (Na) { return Ma(Na.u0, Na.u1, Na.y1); }) || f(Ga.pecas).some(function (Na) { return !Na.poli && !Na.caixaDagua && Ma(Na.u0, Na.u1, Na.y1); }); }
function fa(Ga) { var Ha = /^#(..)(..)(..)$/.exec(h(Ga)); return !!Ha && 0.299 * parseInt(Ha[1], 16) + 0.587 * parseInt(Ha[2], 16) + 0.114 * parseInt(Ha[3], 16) < 140; }
function ga(Ga, Ha, Ia, Ja, Ka) {
var La = c(), Ma = Ka.h, Na = Ka.k, Oa = Ja.larg, Pa = Ja.br, Qa = Ha.mx, Ra = 0.12, Sa = {}; Ha.bar.tubos.forEach(function (fb) { Sa[fb.id] = fb; });
var Ta = Qa.x0 - Ra, Ua = Qa.x1 + Ra, Va = Qa.z0 - Ra, Wa = Qa.z1 + Ra; Ia.forEach(function (fb) { if (!fb) return; if (fb.eixo === "x") { Ta = Math.min(Ta, fb.u0); Ua = Math.max(Ua, fb.u1); } else { Va = Math.min(Va, fb.u0); Wa = Math.max(Wa, fb.u1); } });
Wa += g(Ka.folgaB, 7) / Na;
var Xa = Q(Ga, { x0: Ta, x1: Ua, y0: Qa.y0 - 0.1, y1: Qa.y1 + 0.1, z0: Va, z1: Wa }, E, function (fb) { return !!Sa[fb.id]; });
var Ya = null, Za = 13, _a = 13, $a = Ia.filter(function (fb) { return fb && fb.eixo === "x"; })[0], ab = Ia.filter(function (fb) { return fb && fb.eixo === "z"; })[0], bb = db($a, Ha.b.x0, Ha.b.x1, Ta, Ua), cb = db(ab, Ha.b.z0, Ha.b.z1, Va, Wa);
function db(fb, gb, hb, ib, jb) { var kb = null, lb = null; if (fb && fb.mc) fb.mc.paredes.forEach(function (mb) { if (mb.muro || mb.u1 < ib || mb.u0 > jb) return; if (mb.u1 <= gb + 0.02 && (kb == null || mb.u1 > kb)) kb = mb.u1; if (mb.u0 >= hb - 0.02 && (lb == null || mb.u0 < lb)) lb = mb.u0; }); return [kb, gb, hb, lb].filter(function (mb) { return mb != null; }); }
function eb(fb, gb, hb) {
Ya = Ya || La.vista(Ha.tanque.concat(Ha.pecas, Xa), { eixo: "cima", k: Na, px: 9, janela: { u0: Ta, u1: Ua, v0: Va, v1: Wa } });
var ib = gb + Za, jb = hb; function kb(Gb) { return ib + (Gb - Ta) * Na; } function lb(Gb) { return jb + (Gb - Va) * Na; } var mb = [ib, jb, kb(Ua), lb(Wa)], nb = [];
f(Ha.dados && Ha.dados.paredes).forEach(function (Gb) { if (Gb.status === "demolido" || Gb.muro || Gb.topo > Ha.b.y1 + 3) return; var Hb = T(Gb.pts.map(function (Ib) { return [kb(Ib[0]), lb(Ib[1])]; }), mb); if (Hb.length < 3) return; nb.push(o(Hb)); });
var ob = b("HidParedes", "./hidparedes.js"), pb = { x0: Ta, x1: Ua, z0: Va, z1: Wa }, qb = f(Ha.dados && Ha.dados.paredes).filter(function (Gb) { return Gb.status !== "demolido" && !Gb.muro && !(Gb.topo > Ha.b.y1 + 3); });
var rb = ob.poligonos(qb, [], [], pb, function (Gb, Hb) { return T(Gb, [Hb.x0, Hb.z0, Hb.x1, Hb.z1]); });
rb.polys.forEach(function (Gb) { m(fb, Gb.map(function (Hb) { return [kb(Hb[0]), lb(Hb[1])]; }), "#efefef", null, 0); });
ob.contornoUniao(rb.polys, pb).forEach(function (Gb) { l(fb, kb(Gb[0][0]), lb(Gb[0][1]), kb(Gb[1][0]), lb(Gb[1][1]), "#4a4f55", 0.25, "HID-PAREDE"); });
La.desenhar(fb, Ya, ib, jb, {});
var sb = [], tb = {}; Xa.forEach(function (Gb) { tb[Gb.id] = 1; }); function ub(Gb) { return [kb(Gb.x), lb(Gb.z)]; } function vb(Gb) { return Gb[0] > ib + 1 && Gb[0] < kb(Ua) - 1 && Gb[1] > jb + 1 && Gb[1] < lb(Wa) - 1; }
function wb(Gb) { return j(Gb[0] - kb(Ha.f.x), Gb[1] - lb(Ha.f.z)) < (Ha.b.x1 - Ha.b.x0) / 2 * Na - 0.5; }
var xb = {}; Ha.bar.tubos.forEach(function (Gb) { if (!tb[Gb.id] || Gb.parte === "coluna" || Gb.parte === "ventilacao") return; var Hb = ub(Gb.p1), Ib = ub(Gb.p2), Jb = j(Ib[0] - Hb[0], Ib[1] - Hb[1]); if (Jb < 1) return; [0.5, 0.75, 0.3].some(function (Kb) { var Lb = [Hb[0] + (Ib[0] - Hb[0]) * Kb, Hb[1] + (Ib[1] - Hb[1]) * Kb]; if (!vb(Lb) || wb(Lb)) return false; if (!xb[Gb.parte] || Jb > xb[Gb.parte].L) xb[Gb.parte] = { L: Jb, p: Lb, t: Gb }; return true; }); });
Object.keys(xb).forEach(function (Gb) { sb.push({ p: xb[Gb].p, t: (Y[Gb] || Gb) + (xb[Gb].t.dn ? " DN " + xb[Gb].t.dn : ""), vez: Gb === "barrilete" ? 1 : Gb === "alimentacao" ? 2 : 3 }); });
f(Ha.bar.colunas).forEach(function (Gb) { var Hb = [kb(Gb.x), lb(Gb.z)]; if (!vb(Hb)) return; var Ib = "Coluna " + h(Gb.nome) + (Gb.dn ? " DN " + Gb.dn : ""), Jb = na(Ga, Gb.id, Gb.dn, ma(Pa)); sb.push(Jb.length ? { p: Hb, linhas: [Ib].concat(Jb), vez: 0 } : { p: Hb, t: Ib, vez: 0 }); });
f((Ga.rede || {}).acessorios).forEach(function (Gb) { if (!tb[Gb.id] || !Z[Gb.acessorio] || Math.abs(g(Gb.dir && Gb.dir.y, 0)) > 0.7) return; var Hb = ub(Gb.centro); if (vb(Hb) && !wb(Hb)) sb.push({ p: Hb, t: "RE DN " + Gb.dn, vez: 4 }); });
sb.sort(function (Gb, Hb) { return Gb.vez - Hb.vez; });
if (bb.length > 1) s(fb, bb.map(kb), lb(Wa) + 6, bb.slice(1).map(function (Gb, Hb) { return Pa(Gb - bb[Hb], 2); }), Ma, lb(Wa) + 1); if (cb.length > 1) t(fb, cb.map(lb), ib - 5, cb.slice(1).map(function (Gb, Hb) { return Pa(Gb - cb[Hb], 2); }), Ma, ib - 1, Oa);
if ($a) [[ib - 1, 1], [kb(Ua) + 1, -1]].forEach(function (Gb) { ha(fb, Gb[0], lb($a.coord), 0, Gb[1], $a.letra, Ma); }); if (ab) [[jb - 1, 1], [lb(Wa) + 1, -1]].forEach(function (Gb) { ha(fb, kb(ab.coord), Gb[0], 1, Gb[1], ab.letra, Ma); nb.push([kb(ab.coord) - 4, Gb[0] - 4, kb(ab.coord) + 4, Gb[0] + 4]); });
var yb = Ha.q.volume != null ? Pa(Ha.q.volume, 0) + " L" : "", zb = kb(Ha.f.x), Ab = lb(Ha.f.z), Bb = Ha.tanque.map(function (Gb) { var Hb = La.caixaDe([Gb]); return { m: Gb, q: Hb, a: (Hb.x1 - Hb.x0) * (Hb.z1 - Hb.z0) }; }).filter(function (Gb) { return Gb.q.x0 < Ha.f.x && Gb.q.x1 > Ha.f.x && Gb.q.z0 < Ha.f.z && Gb.q.z1 > Ha.f.z; }), Cb = Math.max.apply(null, Bb.map(function (Gb) { return Gb.a; }).concat(0)), Db = Bb.filter(function (Gb) { return Gb.a > Cb * 0.2; }).sort(function (Gb, Hb) { return Hb.q.y1 - Gb.q.y1; })[0], Eb = Db && fa(Db.m.cor) ? "#ffffff" : "#1c3d57";
fb.texto(zb, Ab - 0.6, h(Ha.q.nome), Ma * 1.25, { al: "C", cor: Eb }); if (yb) fb.texto(zb, Ab + Ma * 1.4, yb, Ma, { al: "C", cor: Eb });
var Fb = V(fb, sb, { h: Ma, larg: Oa, v: Ya, x: ib, y: jb, obst: nb, area: [ib + 0.5, jb + 0.5, kb(Ua) + g(Ka.wDir, 0), lb(Wa) - 0.5] }); if (Fb.length && Ka.avisos) Ka.avisos.push("Reservatório " + Ha.q.nome + ", planta: sem lugar para " + Fb.map(function (Gb) { return Gb.t; }).join(", ") + ".");
}
return { w: Za + (Ua - Ta) * Na + 3 + g(Ka.wDir, 0), h: (Wa - Va) * Na + _a, semParede: bb.length < 3 && cb.length < 3, desenhar: eb };
}
function ha(Ga, Ha, Ia, Ja, Ka, La, Ma) {
if (!Ja) { l(Ga, Ha, Ia, Ha + Ka * 3.5, Ia, "#111111", 0.45); m(Ga, [[Ha, Ia - 2.8], [Ha - 1, Ia], [Ha + 1, Ia]], "#111111", null, 0, "HID-SIMBOLO"); Ga.texto(Ha, Ia + Ma * 1.25, La, Ma, { al: "C" }); }
else { l(Ga, Ha, Ia, Ha, Ia + Ka * 3.5, "#111111", 0.45); m(Ga, [[Ha + 2.8, Ia], [Ha, Ia - 1], [Ha, Ia + 1]], "#111111", null, 0, "HID-SIMBOLO"); Ga.texto(Ha - 1.2, Ia + Ma * 0.4, La, Ma, { al: "D" }); }
}
var ia = [{ id: "x1", eixo: "z", base: "-x", s: 1 }, { id: "x0", eixo: "z", base: "x", s: -1 }, { id: "z0", eixo: "x", base: "z", s: 1 }, { id: "z1", eixo: "x", base: "-z", s: -1 }];
var ja = [[/bacia/, "Bacia sanitária"], [/lavatorio|cuba/, "Lavatório"], [/misturador-embutir/, "Misturador"], [/chuveiro/, "Chuveiro"], [/ducha-higienica/, "Ducha higiênica"], [/mictorio/, "Mictório"], [/tanque/, "Tanque"], [/pia/, "Pia"], [/banheira/, "Banheira"], [/bide/, "Bidê"], [/torneira/, "Torneira"], [/valvula-descarga/, "Válvula de descarga"]];
function ka(Ga) { for (var Ha = 0; Ha < ja.length; Ha++) if (ja[Ha][0].test(Ga)) return ja[Ha][1]; return null; }
function la(Ga, Ha) {
var Ia = { x0: 0, x1: 0, z0: 0, z1: 0 }, Ja = 0.35;
f(Ga.rede && Ga.rede.trechos).forEach(function (Ka) {
if (!Ka.p1 || !Ka.p2) return; var La = Math.abs(Ka.p1.y - Ka.p2.y); if (La < 0.2 || j(Ka.p1.x - Ka.p2.x, Ka.p1.z - Ka.p2.z) > La * 0.2) return; var Ma = (Ka.p1.x + Ka.p2.x) / 2, Na = (Ka.p1.z + Ka.p2.z) / 2;
if (Ma < Ha.x0 - 0.1 || Ma > Ha.x1 + 0.1 || Na < Ha.z0 - 0.1 || Na > Ha.z1 + 0.1) return;
if (Ma - Ha.x0 < Ja) Ia.x0 += La; if (Ha.x1 - Ma < Ja) Ia.x1 += La; if (Na - Ha.z0 < Ja) Ia.z0 += La; if (Ha.z1 - Na < Ja) Ia.z1 += La;
});
return ia.slice().sort(function (Ka, La) { return Ia[La.id] - Ia[Ka.id]; });
}
function ma(Ga) { return function (Ha) { return (Ha >= 0 ? "+" : "") + Ga(Ha, 2); }; }
function na(Ga, Ha, Ia, Ja) {
var Ka = Ga.ix && Ga.ix.faixas && Ga.ix.faixas[Ha], La = []; if (!Ka) return La;
for (var Ma = 0; Ma < Ka.length; Ma++) { if (Ka[Ma].dn !== Ia) continue; if (Ma) La.push("DN " + Ka[Ma - 1].dn + " acima de " + Ja(Ka[Ma - 1].y0)); if (Ma + 1 < Ka.length) La.push("DN " + Ka[Ma + 1].dn + " abaixo de " + Ja(Ka[Ma + 1].y1)); break; }
return La;
}
function oa(Ga, Ha, Ia, Ja) {
var Ka = c(), La = Ga.modelo && Ga.modelo.estado, Ma = Ga.modelo && Ga.modelo.avaliarFam, Na = Ia.dadosArq ? Ia.dadosArq(Ga) : null; if (!Ka || typeof Ma !== "function" || !La || !Ha) return null;
var Oa = f(La.familias).filter(function (ac) { return ka(h(ac.famId)) && (f(Ha.aparelhos).indexOf(ac.id) >= 0 || /valvula-descarga/.test(h(ac.famId)) && ac.y > g(Ha.pavCota, 0) && ac.y < g(Ha.pavCota, 0) + 2.5 && ac.x > Ha.x0 - 0.05 && ac.x < Ha.x1 + 0.05 && ac.z > Ha.z0 - 0.05 && ac.z < Ha.z1 + 0.05); }); if (!Oa.some(function (ac) { return /bacia/.test(ac.famId); })) return null;
var Pa = la(Ga, Ha)[0], Qa = Pa.eixo === "x", Ra = Ja.h, Sa = Ja.k, Ta = Ia.larg, Ua = Ia.br, Va = g(Ha.pavCota, 0), Wa;
var Xa = Qa ? Ha.x0 : Ha.z0, Ya = Qa ? Ha.x1 : Ha.z1, Za = Qa ? Ha.z0 : Ha.x0, _a = Qa ? Ha.z1 : Ha.x1, $a = Pa.id === "x0" || Pa.id === "z0";
function ab(ac) { return Qa ? ac.z : ac.x; } function bb(ac) { return Qa ? ac.x : ac.z; }
var cb = [], db = null; Oa.forEach(function (ac) { var bc = ab(ac); db = db == null ? bc : $a ? Math.max(db, bc) : Math.min(db, bc); });
for (Wa = 0.26; Wa < 1.2; Wa += 0.06) { var eb = $a ? _a - Wa : Za + Wa; if ($a ? eb > db + 0.1 : eb < db - 0.1) cb.push(eb); } if (!cb.length) cb.push($a ? _a - 0.26 : Za + 0.26);
var fb = null, gb = cb[0]; for (Wa = 0; Wa < cb.length; Wa++) { var hb = S(Na, Pa.eixo, cb[Wa], Xa - 1.6, Ya + 1.6), ib = hb && hb.paredes.some(function (ac) { return ac.u1 > Xa - 0.05 && ac.u0 < Ya + 0.05 && f(ac.aberturas).some(function (bc) { return bc.y0 <= Va + 0.05; }); }); if (!fb || !ib) { fb = hb; gb = cb[Wa]; } if (hb && !ib) break; }
var jb = 1.7, kb = { x0: Ha.x0 - 0.05, x1: Ha.x1 + 0.05, z0: Ha.z0 - 0.05, z1: Ha.z1 + 0.05, y0: Va - 1.6, y1: Va + 30 }; kb[Pa.id] += ($a ? -1 : 1) * jb; kb[Qa ? ($a ? "z1" : "z0") : ($a ? "x1" : "x0")] = gb;
var lb = Xa - 0.14, mb = Ya + 0.14, nb = null;
f(Ga.rede && Ga.rede.pecas).forEach(function (ac) { if (!/^caixa_(inspecao|gordura|passagem)/.test(h(ac.peca)) || Math.abs(g(ac.y, 0) - Va) > 0.6) return; var bc = ab(ac), cc = bb(ac); if (bc < kb[Qa ? "z0" : "x0"] - 0.05 || bc > kb[Qa ? "z1" : "x1"] + 0.05) return; if (cc > mb - 0.3 && cc < Ya + 1.4) mb = Math.max(mb, cc + 0.25); if (cc < lb + 0.3 && cc > Xa - 1.4) lb = Math.min(lb, cc - 0.25); });
kb[Qa ? "x0" : "z0"] = lb; kb[Qa ? "x1" : "z1"] = mb;
var ob = null; if (!Ja.semCaixa) f(La.familias).forEach(function (ac) { if (/^hid-(caixa-dagua|reservatorio|cisterna)/.test(h(ac.famId)) && ac.y > Va + 1.8 && ac.y < Va + 6 && bb(ac) > Xa - 0.2 && bb(ac) < Ya + 0.2 && ab(ac) > Za - 0.5 && ab(ac) < _a + 0.5) ob = ob || ac; });
var pb = null; if (fb) fb.paredes.forEach(function (ac) { if (!ac.muro && ac.u1 > Xa && ac.u0 < Ya && ac.yb < Va + 1) pb = pb == null ? ac.yt : Math.max(pb, ac.yt); }); if (pb == null) pb = Va + 2.8;
function qb(ac) { return /^bar-/.test(h(ac.id)); }
function rb(ac) { var bc = null; try { bc = Ma(ac.famId, ac.tipoId, ac.inst || {}); } catch (cc) { bc = null; } return Ka.daFamilia(bc, ac, { cores: R }).filter(function (cc) { return cc.pos.length && !/^gravação/.test(h(cc.material)); }); }
var sb = { eixo: Pa.base }, tb = [], ub = {}; Oa.forEach(function (ac) { var bc = rb(ac); if (!bc.length) return; ub[ac.id] = { f: ac, b: Ka.janelaDe(bc, sb, 0) }; bc.forEach(function (cc) { cc.id = ac.id; cc.inteiro = true; tb.push(cc); }); });
var vb = ob ? rb(ob) : [], wb = vb.length ? Ka.janelaDe(vb, sb, 0) : null; vb.forEach(function (ac) { ac.id = "caixa-dagua"; ac.inteiro = true; if (/^PVC marrom/.test(h(ac.material))) ac.cor = y(Ia.corSis("agua_fria"), -0.22); });
var xb = $a ? Za : _a; function yb(ac) { if (!ac.p1 || !ac.p2) return false; var bc = (ab(ac.p1) + ab(ac.p2)) / 2, cc = (ac.p1.y + ac.p2.y) / 2; return cc > Va + 0.05 && ($a ? bc < xb - 0.05 : bc > xb + 0.05); }
var zb = Q(Ga, kb, function (ac) { var bc = Ia.corSis(ac.sistema); return !qb(ac) && yb(ac) ? y(bc, 0.45) : bc; }, function (ac) { return !(Ja.semCaixa && /^bar-/.test(h(ac.id))); }, function () { return true; });
if (!zb.length) return null;
var Ab = Ka.janelaDe(zb.concat(vb), sb, 0), Bb = Math.max(pb + 0.12, Ab.v1 + 0.06, wb ? wb.v1 + 0.1 : 0), Cb = Math.min(Ab.v0 - 0.1, Va - 0.35), Db = Pa.base === "x" || Pa.base === "-z";
var Eb = Db ? -mb : lb, Fb = Db ? -lb : mb; function Gb(ac) { return Db ? -bb(ac) : bb(ac); }
var Hb = { u0: Eb, u1: Fb, v0: Cb, v1: Bb }, Ib = null;
function Jb(ac) { return (ac - Va > 0.004 ? "+" : ac - Va < -0.004 ? "-" : "±") + Ua(Math.abs(ac - Va), 2); }
var Kb = [["Piso acabado", Va], ["Topo da parede", pb]], Lb = null; f(Ga.rede.pecas).forEach(function (ac) { if (/terminal/.test(h(ac.peca)) && ac.x >= kb.x0 && ac.x <= kb.x1 && ac.z >= kb.z0 && ac.z <= kb.z1) Lb = Lb == null ? ac.y : Math.max(Lb, ac.y); });
if (Lb != null) Kb.push(["Topo da ventilação", Lb]); if (wb) { Kb.push(["Fundo da caixa", wb.v0]); Kb.push(["Topo da tampa", wb.v1]); }
var Mb = Math.max.apply(null, Kb.map(function (ac) { return Ta(ac[0] + " " + Jb(ac[1]), Ra); })) + 1, Nb = Mb + 8, Ob = g(Ja.wDir, 2), Pb = g(Ja.hInf, 0);
var Qb = b("HidHidraulica", "./hidhidraulica.js"), Rb = "Pm e Pju: pressão antes e depois da peça, caixa no nível mínimo. Mín. e máx.: do equipamento (máx. com a água parada).", Sb = Ga.ix || {}, Tb = Sb.pressao || null, Ub = b("HidPranchasAnalista", "./hidpranchasanalista.js"), Vb = (Ub && Ub.COR_SIT) || {},
Wb = [["Projeto em verde: atende.", Vb.verde], ["Amarelo: no limite.", Vb.amarelo], ["Vermelho: não atende.", Vb.vermelho]], Xb = !!(Qb && Ga.ix) && zb.some(function (ac) { var bc = (Ga.ix.agua_fria || {})[ac.id]; return !!bc && bc.pressaoJusante_kpa != null; }), Yb = [Rb], Zb = 0;
if (Xb) { if (Ta(Rb, Ra) > (Fb - Eb) * Sa + Ob - 1) Yb = Rb.split(". Mín.").map(function (ac, bc) { return bc ? "Mín." + ac : ac + "."; }); Zb = Ra * ((Tb ? 3.5 : 1.9) + 1.55 * (Yb.length - 1)); }
var _b = {}; zb.forEach(function (ac) { if (ac.trecho && ac.trecho.id != null) _b[ac.trecho.id] = 1; });
function $b(ac, bc, cc) {
Ib = Ib || Ka.vista(tb.concat(vb, zb), { eixo: Pa.base, k: Sa, px: 9, janela: Hb });
var dc = bc + Nb, ec = cc; function fc(Qc) { return dc + (Qc - Eb) * Sa; } function gc(Qc) { return ec + (Bb - Qc) * Sa; } function hc(Qc) { return fc(Db ? -Qc : Qc); }
var ic = [dc, ec, fc(Fb), gc(Cb)], jc = dc, kc = fc(Fb), lc = gc(Va), mc = gc(Cb);
m(ac, [[jc, lc], [kc, lc], [kc, mc], [jc, mc]], k.cor.solo, null, 0); p(ac, [[jc, lc], [kc, lc], [kc, lc + 2.2], [jc, lc + 2.2]], 1.15, k.cor.soloTraco, 0.12, 3, 2);
var nc = [], oc = null, pc = null; if (fb) fb.paredes.forEach(function (Qc) { if (Qc.muro || Qc.u1 < Xa - 0.1 || Qc.u0 > Ya + 0.1) return; nc.push(Qc); if (oc == null || Qc.u1 < oc) oc = Qc.u1; if (pc == null || Qc.u0 > pc) pc = Qc.u0; }); if (oc == null || !(pc > oc)) { oc = Xa + 0.1; pc = Ya - 0.1; }
m(ac, [[hc(oc), gc(pb)], [hc(pc), gc(pb)], [hc(pc), lc], [hc(oc), lc]], "#f8f9fa", "#c3c8cd", 0.13);
var qc = fb; if (fb && Db) { qc = JSON.parse(JSON.stringify(fb)); [qc.paredes, qc.lajes, f(qc.pecas), qc.telhado].forEach(function (Qc) { Qc.forEach(function (Rc) { var Sc = Rc.u0; Rc.u0 = -Rc.u1; Rc.u1 = -Sc; f(Rc.aberturas).forEach(function (Tc) { var Uc = Tc.u0; Tc.u0 = -Tc.u1; Tc.u1 = -Uc; }); if (Rc.poli) Rc.poli.forEach(function (Tc) { Tc[0] = -Tc[0]; }); if (Rc.ya != null) { Sc = Rc.ya; Rc.ya = Rc.yb; Rc.yb = Sc; } }); }); }
var rc = U(ac, qc, fc, gc, ic);
l(ac, jc, lc, kc, lc, "#15181c", 0.5, "HID-CONTEXTO"); rc.push([jc, lc - 0.35, kc, lc + 0.35]);
var sc = bc + 5, tc = Kb.map(function (Qc) { var Rc = dc; if (Qc[0] === "Topo da parede") Rc = Math.min(hc(oc), hc(pc)) - 0.5; else if (Qc[0] !== "Piso acabado") { var Sc = Qc[1] === Bb ? 0.5 : 0.3; for (Rc = dc; Rc < kc && !Ib.ocupado(Rc - dc, gc(Qc[1]) + Sc - ec - 0.3, Rc - dc + 0.5, gc(Qc[1]) + Sc - ec + 0.3);) Rc += 0.5; } return { p: [Rc, gc(Qc[1])], cota: true, t: Qc[0] + " " + Jb(Qc[1]), y: Qc[1] }; });
v(ac, tc, bc + 8, sc, Ra); tc.forEach(function (Qc) { rc.push([sc, Qc.yl - 0.2, Qc.p[0], Qc.yl + 0.2]); });
var uc = Kb.slice().sort(function (Qc, Rc) { return Rc[1] - Qc[1]; }).filter(function (Qc, Rc, Sc) { return !Rc || Sc[Rc - 1][1] - Qc[1] > 0.02; });
t(ac, uc.map(function (Qc) { return gc(Qc[1]); }), sc, uc.slice(1).map(function (Qc, Rc) { return Ua(uc[Rc][1] - Qc[1], 2); }), Ra, null, Ta);
Ka.desenhar(ac, Ib, dc, ec, {});
function vc(Qc) { return Ua(Qb.kpaParaM(Qc), 2) + " mca"; }
function wc(Qc, Rc) { var Sc = []; if (!Qb || !Qb.kpaParaM) return Sc; if (Qc != null) Sc.push("Pm " + vc(Qc)); if (Rc != null) Sc.push("Pju " + vc(Rc)); return Sc; }
function xc(Qc, Rc, Sc) {
if (Qb && Qb.kpaParaM && Qc != null && Qb.kpaParaM(Qc) < 0.005) return [];
var Tc = wc(Qc, Rc); if (!Tc.length) return []; var Uc = (Sc && Vb[Sc.cor]) || null, Vc = Sc && Sc.pmin > 0 ? "Mín. " + vc(Sc.pmin) : null, Wc = Sc && Sc.pmax > 0 ? "Máx. " + vc(Sc.pmax) : null, Xc = [Vc, Wc].filter(Boolean);
function Yc(_c) { return _c.join(" / ").replace(" mca /", " /"); } function Zc(_c) { return { t: "Projeto: " + _c, cor: Uc }; }
return [(Xc.length ? [Yc(Xc)] : []).concat([Zc(Yc(Tc))]), Xc.concat(Tc.map(function (_c) { return { t: "Proj. " + _c, cor: Uc }; }))];
}
function yc(Qc) { Qc.perde = 200; return Qc; }
function zc(Qc) { var Rc = Ga.ix && ((Ga.ix.agua_fria || {})[Qc] || (Ga.ix.agua_quente || {})[Qc]); return Rc || {}; }
var Ac = [], Bc = {}; function Cc(Qc) { return Qc[0] > dc + 0.5 && Qc[0] < kc - 0.5 && Qc[1] > ec + 0.5 && Qc[1] < mc - 0.5; } function Dc(Qc) { return Ib.ocupado(Qc[0] - dc - 0.5, Qc[1] - ec - 0.5, Qc[0] - dc + 0.5, Qc[1] - ec + 0.5) > 0; }
var Ec = {}; f(Ga.rede.ligacoes).forEach(function (Qc) { if (!Qc.famInst || !ub[Qc.famInst]) return; var Rc = f(Ga.rede.trechos).filter(function (Sc) { return Sc.id === Qc.trecho; })[0]; if (Rc && /^agua/.test(Rc.sistema)) Ec[Qc.famInst] = Qc.y; });
Object.keys(ub).forEach(function (Qc) {
var Rc = ub[Qc], Sc = Rc.b, Tc = ka(h(Rc.f.famId)), Uc = Ec[Qc], Vc = Object.keys(ub).filter(function ($c) { return $c !== Qc && ka(h(ub[$c].f.famId)) === Tc && Math.abs((ub[$c].b.u0 + ub[$c].b.u1) - (Sc.u0 + Sc.u1)) < 0.3; });
if (Vc.some(function ($c) { return Bc[$c]; })) return; Bc[Qc] = 1; var Wc = null; [[0.5, 0.5], [0.3, 0.7], [0.7, 0.7], [0.5, 0.85], [0.3, 0.3], [0.7, 0.3], [0.5, 0.15]].some(function ($c) { Wc = [fc(Sc.u0 + (Sc.u1 - Sc.u0) * $c[0]), gc(Sc.v0 + (Sc.v1 - Sc.v0) * $c[1])]; return Cc(Wc) && Dc(Wc); }); if (!Cc(Wc)) return;
var Xc = [Vc.length ? Tc + "s (" + (Vc.length + 1) + ")" : Tc], Yc = Uc != null ? ["água a " + Jb(Uc)] : [], Zc = Sb.pontoAF && Sb.pontoAF[Qc], _c = xc(Zc && Zc.pm_kpa, Zc && Zc.pj_kpa, Tb && Tb.pontos["agua_fria|" + Qc]);
Ac.push({ p: Wc, linhas: Xc.concat(Yc, _c[0] || []), alt: _c.length ? [Xc.concat(Yc, _c[1]), Xc.concat(_c[0]), Xc.concat(_c[1]), yc(Xc.concat(Yc)), yc(Xc)] : null, L: 0, vez: 2 });
});
f(Ga.rede.acessorios).forEach(function (Qc) { if (!Z[Qc.acessorio] || !zb.some(function (Xc) { return Xc.id === Qc.id; })) return; var Rc = [fc(Gb(Qc.centro)), gc(Qc.centro.y)], Sc = Gb(Qc.centro); if (wb && Sc > wb.u0 && Sc < wb.u1 && Qc.centro.y > wb.v0 && Qc.centro.y < wb.v1 && ($a ? ab(Qc.centro) < ab(ob) : ab(Qc.centro) > ab(ob))) return;
if (!Cc(Rc)) return; var Tc = zc(Qc.id), Uc = Z[Qc.acessorio] + " DN " + Qc.dn, Vc = [Z[Qc.acessorio], "DN " + Qc.dn], Wc = xc(Tc.pressaoMontante_kpa, Tc.pressaoJusante_kpa, Tb ? { pmin: Tb.redeMin, pmax: Tb.estMax, cor: Tb.regs[Qc.id] } : null);
Ac.push(Wc.length ? { p: Rc, linhas: [Uc].concat(Wc[0]), alt: [[Uc].concat(Wc[1]), Vc.concat(Wc[1]), yc(Vc)], L: 0, vez: 1 } : { p: Rc, t: Uc, L: 0, vez: 1 }); });
var Fc = {}, Gc = {}; zb.forEach(function (Qc) { if (Qc.trecho && Qc.trecho.peca) Gc[Qc.id] = Qc.trecho.peca; });
Object.keys(Gc).forEach(function (Qc) { var Rc = Gc[Qc], Sc = zb.filter(function (Zc) { return Zc.id === Qc; }), Tc = Ka.janelaDe(Sc, sb, 0), Uc = Rc.nome ? Rc.nome : (Ia.rotuloPeca ? Ia.rotuloPeca(Rc) : null), Vc = null; if (/terminal/.test(h(Rc.peca))) Uc = null; if (!Uc) return;
var Wc = Object.keys(Fc).filter(function (Zc) { return h(Gc[Zc].peca) === h(Rc.peca) && j(bb(Gc[Zc]) - bb(Rc), g(Gc[Zc].y, 0) - g(Rc.y, 0)) < 0.2; })[0]; if (Wc) { var Xc = Fc[Wc]; Xc.nomes.push(Uc); Xc.nomes.sort(); Xc.t = Xc.nomes.slice(0, -1).join(", ") + " e " + Xc.nomes[Xc.nomes.length - 1] + (Xc.fora ? " (externas)" : ""); return; }
var Yc = Rc.x < Ha.x0 - 0.05 || Rc.x > Ha.x1 + 0.05 || Rc.z < Ha.z0 - 0.05 || Rc.z > Ha.z1 + 0.05;
[[0.5, 0.5], [0.5, 0.25], [0.3, 0.5], [0.7, 0.5], [0.5, 0.8]].some(function (Zc) { Vc = [fc(Tc.u0 + (Tc.u1 - Tc.u0) * Zc[0]), gc(Tc.v0 + (Tc.v1 - Tc.v0) * Zc[1])]; return Cc(Vc) && Dc(Vc); }); if (Cc(Vc)) Ac.push(Fc[Qc] = { p: Vc, t: Uc + (Yc ? " (externa)" : ""), nomes: [Uc], fora: Yc, L: 0, vez: 1 }); });
var Hc = Ga.ix || {}, Ic = Ga.colunas || {}, Jc = {}; zb.forEach(function (Qc) { if (Qc.papel === "tubo" && Qc.trecho) Jc[Qc.trecho.id] = Qc.trecho; });
function Kc(Qc) { return Qc[0] > fc(wb.u0) && Qc[0] < fc(wb.u1) && Qc[1] > gc(wb.v1) && Qc[1] < gc(wb.v0); }
function Lc(Qc, Rc) { return Object.keys(ub).some(function (Sc) { var Tc = ub[Sc].b, Uc = ub[Sc].f; return Qc[0] > fc(Tc.u0) && Qc[0] < fc(Tc.u1) && Qc[1] > gc(Tc.v1) && Qc[1] < gc(Tc.v0) && ($a ? Math.min(ab(Rc.p1), ab(Rc.p2)) < ab(Uc) : Math.max(ab(Rc.p1), ab(Rc.p2)) > ab(Uc)); }); }
var Mc = {}; Object.keys(Jc).forEach(function (Qc) {
var Rc = Jc[Qc], Sc = (Hc[Rc.sistema] || {})[Qc], Tc = Sc && Sc.dn != null ? Sc.dn : Rc.dn, Uc = j(Rc.p1.x - Rc.p2.x, Rc.p1.z - Rc.p2.z), Vc = Math.abs(Rc.p1.y - Rc.p2.y) > Uc, Wc = Vc ? ((Hc.prum && Hc.prum[Qc]) || (Hc.tq && Hc.tq[Qc]) || (Ic[Qc] ? Ic[Qc].nome : "")) : "", Xc = !Vc && /esgoto|pluvial/.test(Rc.sistema) ? (Sc && Sc.declividade_pct != null ? Sc.declividade_pct : Uc > 0 ? Math.abs(Rc.p1.y - Rc.p2.y) / Uc * 100 : null) : null;
if (/^SR-/.test(Wc)) Wc = ""; if (/^bar-/.test(Qc)) Wc = /ventilacao/.test(Qc) ? "Ventilação do barrilete" : /tomada/.test(Qc) ? "Descida do barrilete" : /extravasor|limpeza/.test(Qc) ? "Extravasor e limpeza" : /alimentacao/.test(Qc) ? "Alimentação" : /barrilete/.test(Qc.replace(/^bar-/, "")) ? "Barrilete" : /saida/.test(Qc) ? "Saída da caixa" : Wc;
var Yc = !qb(Rc) && yb(Rc);
var Zc = [fc(Gb(Rc.p1)), gc(Rc.p1.y)], _c = [fc(Gb(Rc.p2)), gc(Rc.p2.y)], $c = j(_c[0] - Zc[0], _c[1] - Zc[1]); if ($c < 5) return;
var ad = Rc.sistema + "|" + Tc + "|" + (Wc || (Vc ? "v" : "h")) + "|" + (Xc != null ? Ua(Xc, 1) : "") + (Yc ? "|e" : ""), bd = Mc[ad], cd = null, dd = wb && ($a ? Math.min(ab(Rc.p1), ab(Rc.p2)) < ab(ob) - 0.1 : Math.max(ab(Rc.p1), ab(Rc.p2)) > ab(ob) + 0.1); [0.5, 0.35, 0.65, 0.2, 0.8, 0.05, 0.95].some(function (ed) { var fd = [Zc[0] + (_c[0] - Zc[0]) * ed, Zc[1] + (_c[1] - Zc[1]) * ed]; if (!Cc(fd) || (dd && Kc(fd)) || Lc(fd, Rc)) return false; cd = fd; return true; });
if (cd && (!bd || $c > bd.L)) Mc[ad] = { L: $c, p: cd, t: (Wc ? Wc + " " : "") + "DN " + Tc + (Xc != null ? "  i = " + Ua(Xc, 1) + "%" : "") + (Yc ? " (externo)" : ""), vez: Wc ? 1 : 3, mais: Wc && !/^bar-/.test(Qc) ? na(Ga, Qc, Tc, Jb) : [] };
});
Object.keys(Mc).forEach(function (Qc) { var Rc = Mc[Qc]; if (Rc.mais.length) { Rc.linhas = [Rc.t].concat(Rc.mais); } });
Object.keys(Mc).forEach(function (Qc) { Ac.push(Mc[Qc]); });
if (wb) Ac.push({ p: [fc((wb.u0 + wb.u1) / 2 + 0.2), gc((wb.v0 + wb.v1) / 2)], linhas: ["Caixa d'água"].concat(Nc()), L: 0, vez: 1 });
function Nc() {
var Qc = null, Rc = null; zb.forEach(function (Sc) { var Tc = Sc.trecho; if (!Tc || !qb(Tc) || !Tc.p1) return; var Uc = zc(Tc.id);
if (/-alimentacao-/.test(Tc.id) && Uc.pressaoJusante_kpa != null) Qc = Qc == null ? Uc.pressaoJusante_kpa : Math.min(Qc, Uc.pressaoJusante_kpa); if (/-saida-/.test(Tc.id) && Uc.pressaoMontante_kpa != null) Rc = Rc == null ? Uc.pressaoMontante_kpa : Math.min(Rc, Uc.pressaoMontante_kpa); });
return wc(Qc, Rc != null && Qb && Qb.kpaParaM && Qb.kpaParaM(Rc) < 0.005 ? null : Rc);
}
if (Xb) { Yb.forEach(function (Qc, Rc) { ac.texto(dc, mc + Pb + Ra * (1.6 + 1.55 * Rc), Qc, Ra, {}); }); var Oc = dc; if (Tb) Wb.forEach(function (Qc) { ac.texto(Oc, mc + Pb + Ra * (1.6 + 1.55 * Yb.length), Qc[0], Ra, { cor: Qc[1] }); Oc += Ta(Qc[0], Ra) + 3; }); }
Ac.sort(function (Qc, Rc) { return Qc.vez - Rc.vez || Qc.p[1] - Rc.p[1]; });
var Pc = V(ac, Ac, { h: Ra, larg: Ta, v: Ib, x: dc, y: ec, obst: rc, area: [dc + 0.5, ec + 0.5, kc + Ob, mc + Pb - 0.5], pDuas: 10 }); if (Pc.length && Ja.avisos) Ja.avisos.push("Corte esquemático, " + h(Ha.nome) + ": sem lugar para " + Pc.map(function (Qc) { return Qc.t || Qc.linhas[0]; }).join(", ") + ".");
}
return { semLaje: !fb || !(f(fb.lajes).length + f(fb.telhado).length), semParede: !fb || !fb.paredes.length, w: Math.max(Nb + (Fb - Eb) * Sa + Ob, Xb ? Nb + Math.max.apply(null, Yb.map(function (ac) { return Ta(ac, Ra); })) + 1 : 0), h: (Bb - Cb) * Sa + Pb + Zb, desenhar: $b, coord: gb, eixo: Pa.eixo, lado: Pa.id, reservatorio: ob ? ob.id : null, trechos: _b, u0: lb, u1: mb, yB: Cb, yT: Bb, malhas: { louca: tb.length, rede: zb.length } };
}
var pa = { base: { u: [Math.SQRT1_2, 0, -Math.SQRT1_2], v: [1 / Math.sqrt(6), -2 / Math.sqrt(6), 1 / Math.sqrt(6)], d: [1 / Math.sqrt(3), 1 / Math.sqrt(3), 1 / Math.sqrt(3)] }, fator: Math.sqrt(1.5),
kMin: 14,
louca: "#eef0f2", grafite: "#4a5159", tampa: "#33383d", px: 8, h: 2.5, balao: [7, 34], folgaTxt: 0.8 };
function qa(Ga, Ha, Ia) {
var Ja = c(), Ka = g(Ha && Ha.mmPorM, 0), La = Ga.modelo && Ga.modelo.estado, Ma = Ga.modelo && Ga.modelo.avaliarFam; if (!Ja || !(Ka >= pa.kMin)) return null;
var Na = {}, Oa = null; f(Ha.trechos).forEach(function (Ya) { Na[Ya] = 1; });
var Pa = {}; f(Ga.rede && Ga.rede.trechos).forEach(function (Ya) { Pa[Ya.id] = Ya; });
f(Ha.linhas).forEach(function (Ya) { if (!Oa && Ya.tipo === "tubo" && Pa[Ya.trecho]) { var Za = Pa[Ya.trecho].p1; Oa = [Ya.x1 - (Za.x - Za.z) * Math.sqrt(3) / 2 * Ka, Ya.y1 - ((Za.x + Za.z) / 2 - Za.y) * Ka]; } }); if (!Oa) return null;
var Qa = 1e4, Ra = Q(Ga, { x0: -Qa, x1: Qa, y0: -Qa, y1: Qa, z0: -Qa, z1: Qa }, function (Ya) { return Ia.corSis(Ya.sistema); }, function (Ya) { return !!Na[Ya.id]; }, function (Ya) { return f(Ha.sistemas).indexOf(Ya.sistema) >= 0; });
if (!Ra.length) return null;
Ra = Ra.filter(function (Ya) { return Ya.papel !== "anel" && !(Ya.papel === "peca" && Ya.trecho && Ya.trecho.peca && Ya.trecho.peca.peca === "caixa_inspecao"); });
if (f(Ha.sistemas).indexOf("esgoto") >= 0) Ra = Ra.concat(sa(Ga, function (Ya) { return f(Ha.sistemas).indexOf(Ya.sistema) >= 0; }));
var Sa = f(Ha.sistemas).indexOf("agua_fria") >= 0, Ta = {}; f(Ga.rede.ligacoes).forEach(function (Ya) { if (Na[Ya.trecho] && Ya.famInst != null) Ta[Ya.famInst] = 1; });
if (typeof Ma === "function") f(La && La.familias).forEach(function (Ya) {
var Za = /^hid-(caixa-dagua|reservatorio|cisterna)/.test(h(Ya.famId)); if (Za ? !Sa : !Ta[Ya.id]) return;
var _a = null; try { _a = Ma(Ya.famId, Ya.tipoId, Ya.inst || {}); } catch ($a) { _a = null; }
if (h(Ya.famId) === "hid-hidrometro") { ra(Ga, Ya, _a, Pa, Ia).forEach(function ($a) { Ra.push($a); }); return; }
Ja.daFamilia(_a, Ya, { cores: R }).forEach(function ($a) { if (!$a.pos.length || /^gravação/.test(h($a.material))) return; $a.inteiro = true; if (!Za) { $a.cor = pa.louca; $a.suave = 0.45; } Ra.push($a); });
});
var Ua = Ka * pa.fator, Va = { base: pa.base }, Wa = Ja.janelaDe(Ra, Va, 0.01), Xa = Ja.vista(Ra, { base: pa.base, k: Ua, px: pa.px, janela: Wa });
return { x: Oa[0] + Wa.u0 * Ua, y: Oa[1] - Wa.v1 * Ua, v: Xa, desenhar: function (Ya, Za, _a, $a) { Ja.desenhar(Ya, Xa, Za + this.x, _a + this.y, { pena: 0.8 }); return Ca(Ya, Ga, Ha, Xa, Za, _a, Za + this.x, _a + this.y, $a, Pa, Oa, Ka, Ia); } };
}
function ra(Ga, Ha, Ia, Ja, Ka) {
var La = b("HidHidrometro", "./hidhidrometro.js"), Ma = c(), Na = null; if (!La || !La.malhas || !Ma) return [];
f(Ga.rede && Ga.rede.ligacoes).forEach(function (Qa) { if (!Na && h(Qa.famInst) === h(Ha.id)) Na = Ja[Qa.trecho]; });
var Oa = Ka.corSis(Na ? Na.sistema : "agua_fria"), Pa = La.malhas(Ia, function (Qa) { return !/^(soleira|tampa)$/.test(Qa); });
return Ma.daFamilia({ solidos: Pa.map(function (Qa) { return { id: Qa.id, material: Qa.material, v: Qa.pos, f: Qa.idx, x: 0, y: 0, z: 0, cor: /^(prumada|joelho)/.test(Qa.id) ? Oa : Qa.cor }; }) }, Ha, {}).map(function (Qa) { Qa.inteiro = true; return Qa; });
}
function sa(Ga, Ha, Ia) {
var Ja = e(), Ka = d(), La = []; if (!Ja || !Ka) return La;
f(Ga.rede && Ga.rede.pecas).forEach(function (Ma) {
if (Ma.peca !== "caixa_inspecao" || !Ha(Ma)) return; var Na = null; try { Na = Ja.geo(Ma, z(Ga, Ma), { lod: "perto", separado: true }); } catch (Oa) { Na = null; }
f(Na && Na.partes).concat(f(Na && Na.extras)).forEach(function (Oa) {
if (!Oa.malha) return; var Pa = Ja.tipoDe(Ma) === "tigre" || Ja.tipoDe(Ma) === "pvc300", Qa = h(Oa.id || Oa.papel), Ra = Ka.PAPEL && (Ka.PAPEL[Oa.acab] || Ka.PAPEL[Oa.papel]);
if (Qa === "aneis") return;
La.push({ id: Ma.id, papel: "ci", parte: Qa, peca: Ma, pos: Array.prototype.slice.call(Oa.malha.pos), idx: Array.prototype.slice.call(Oa.malha.idx), inteiro: !(Ia && Ia.corta), cor: Pa ? (/tampa|sulcos|rasgos|furos/.test(Qa) ? pa.tampa : pa.grafite) : Oa.cor || (Ra && Ra.cor) || "#c9ccd0" });
});
});
return La;
}
function ta(Ga, Ha, Ia, Ja, Ka, La) {
var Ma = c(), Na = Ma ? sa(Ha, function (Sa) { return Sa.id === Ia; }) : []; if (!Na.length) return null;
var Oa = Ma.janelaDe(Na, { eixo: "cima" }, 0.005), Pa = Ma.vista(Na, { eixo: "cima", k: Ja, px: 10, janela: Oa }), Qa = Ka + Oa.u0 * Ja, Ra = La + Oa.v0 * Ja; Ma.desenhar(Ga, Pa, Qa, Ra, { pena: 0.8 });
return [Qa, Ra, Ka + Oa.u1 * Ja, La + Oa.v1 * Ja];
}
function ua(Ga, Ha, Ia, Ja, Ka, La) {
var Ma = La / 2, Na = Ma - 2.4; l(Ga, Ha - Ja * Ma, Ia - Ka * Ma, Ha + Ja * Na, Ia + Ka * Na, "#ffffff", 0.35, "HID-SIMBOLO"); m(Ga, [[Ha + Ja * Ma, Ia + Ka * Ma], [Ha + Ja * Na - Ka * 0.85, Ia + Ka * Na + Ja * 0.85], [Ha + Ja * Na + Ka * 0.85, Ia + Ka * Na - Ja * 0.85]], "#ffffff", null, 0, "HID-SIMBOLO");
}
var va = { escalas: [20, 25, 50, 75, 100, 125, 150, 200, 250, 500, 1000], perfil: [10, 15, 20, 25, 50, 75, 100, 125, 150, 200, 250, 500], redePerfil: 50, redePlanta: 250, px: 8, abaixo: 0.12, beira: 0.28, folga: 0.06, paredeEmVolta: 1.0 };
function wa(Ga, Ha, Ia) {
var Ja = Ia.dadosArq ? Ia.dadosArq(Ga) : null, Ka = Math.max.apply(null, f(Ha.caixas).map(function (Oa) { return Oa.tampa; }).concat(Ha.caixas.length ? [] : [g(Ha.terreno, 0)])), La = [], Ma = [Infinity, Infinity, -Infinity, -Infinity];
var Na = xa(Ga, Ha);
f(Ja && Ja.paredes).forEach(function (Oa) {
if (Oa.status === "demolido" || Oa.muro || !Oa.pts || !(g(Oa.base, Ka) < Ka + 1.5) || !(g(Oa.topo, Ka + 2) > Ka + 0.5)) return;
var Pa = Na ? za(Oa.pts, Na) : Oa.pts; if (Pa.length < 3) return;
var Qa = {}; for (var Ra in Oa) Qa[Ra] = Oa[Ra]; Qa.pts = Pa; La.push(Qa);
Pa.forEach(function (Sa) { Ma = [Math.min(Ma[0], Sa[0]), Math.min(Ma[1], Sa[1]), Math.max(Ma[2], Sa[0]), Math.max(Ma[3], Sa[1])]; });
});
return { paredes: La, b: La.length ? Ma : null };
}
function xa(Ga, Ha) {
var Ia = [], Ja = [];
f(Ha.vertices).forEach(function (La) { Ia.push(La.x); Ja.push(La.z); });
f(Ga.rede && Ga.rede.trechos).forEach(function (La) { if (La.sistema === "esgoto") { Ia.push(La.p1.x, La.p2.x); Ja.push(La.p1.z, La.p2.z); } });
if (!Ia.length) return null;
var Ka = va.paredeEmVolta;
return [Math.min.apply(null, Ia) - Ka, Math.min.apply(null, Ja) - Ka, Math.max.apply(null, Ia) + Ka, Math.max.apply(null, Ja) + Ka];
}
function ya(Ga) {
var Ha = [0, 0, Ga.w, Ga.h];
f(Ga.cortes).forEach(function (Ia) {
Ia.aneis = f(Ia.aneis).map(function (Ja) { return za(Ja, Ha); }).filter(function (Ja) { return Ja.length > 2; });
Ia.d = Ia.aneis.map(function (Ja) { return "M" + Ja.map(function (Ka) { return i(Ka[0]) + " " + i(Ka[1]); }).join("L") + "Z"; }).join("");
Ia.bordas = f(Ia.bordas).map(function (Ja) {
var Ka = 0, La = 1, Ma = Ja[2] - Ja[0], Na = Ja[3] - Ja[1];
[[-Ma, Ja[0] - Ha[0]], [Ma, Ha[2] - Ja[0]], [-Na, Ja[1] - Ha[1]], [Na, Ha[3] - Ja[1]]].forEach(function (Oa) { var Pa = Oa[0], Qa = Oa[1]; if (!Pa) { if (Qa < 0) La = -1; return; } var Ra = Qa / Pa; if (Pa < 0) Ka = Math.max(Ka, Ra); else La = Math.min(La, Ra); });
return La > Ka ? [Ja[0] + Ma * Ka, Ja[1] + Na * Ka, Ja[0] + Ma * La, Ja[1] + Na * La] : null;
}).filter(function (Ja) { return Ja; });
});
}
function za(Ga, Ha) {
[[0, Ha[0], 1], [0, Ha[2], -1], [1, Ha[1], 1], [1, Ha[3], -1]].forEach(function (Ia) {
var Ja = Ia[0], Ka = Ia[1], La = Ia[2], Ma = [];
Ga.forEach(function (Na, Oa) {
var Pa = Ga[(Oa + 1) % Ga.length], Qa = (Na[Ja] - Ka) * La, Ra = (Pa[Ja] - Ka) * La;
if (Qa >= 0) Ma.push(Na);
if ((Qa < 0) !== (Ra < 0)) { var Sa = Qa / (Qa - Ra); Ma.push([Na[0] + (Pa[0] - Na[0]) * Sa, Na[1] + (Pa[1] - Na[1]) * Sa]); }
});
Ga = Ma;
});
return Ga;
}
function Aa(Ga, Ha, Ia, Ja, Ka) {
var La = c(); if (!La) return null; var Ma = {}, Na = {}, Oa = 1e4; f(Ha.trechos).forEach(function (Sa) { Ma[Sa.id] = 1; }); f(Ha.caixas).forEach(function (Sa) { Na[Sa.id] = 1; });
var Pa = Q(Ga, { x0: -Oa, x1: Oa, y0: -Oa, y1: Oa, z0: -Oa, z1: Oa }, function (Sa) { var Ta = Ia.corSis(Sa.sistema); return Ma[Sa.id] ? Ta : y(Ta, 0.62); }, function (Sa) { return !!Ma[Sa.id] || Sa.sistema === (Ha.sistema || "esgoto"); }, function (Sa) { return !!Na[Sa.id]; }).filter(function (Sa) { return Sa.papel !== "anel" && Sa.papel !== "peca"; }).concat(sa(Ga, function (Sa) { return !!Na[Sa.id]; }));
if (!Pa.length) return null; var Qa = La.janelaDe(Pa, { eixo: "cima" }, 0.01), Ra = La.vista(Pa, { eixo: "cima", k: Ja, px: va.px, janela: Qa });
return { J: Qa, v: Ra, desenhar: function (Sa, Ta, Ua) { [["#e4e6e8", "#a4a9ae", 0.3], ["#e4e6e8", null, 0]].forEach(function (Va) { f(Ka && Ka.paredes).forEach(function (Wa) { m(Sa, Wa.pts.map(function (Xa) { return [Ta + Xa[0] * Ja, Ua + Xa[1] * Ja]; }), Va[0], Va[1], Va[2]); }); }); La.desenhar(Sa, Ra, Ta + Qa.u0 * Ja, Ua + Qa.v0 * Ja, { pena: 0.9 }); } };
}
function Ba(Ga, Ha, Ia, Ja) {
var Ka = c(), La = { trechos: [], pecas: [], ligacoes: [], conexoes: [], acessorios: [] }, Ma = {}; if (!Ka) return null; f(Ga.rede && Ga.rede.pecas).forEach(function (Ya) { Ma[Ya.id] = Ya; });
var Na = {}; f(Ga.rede.trechos).forEach(function (Ya) { Na[Ya.id] = Ya; });
f(Ha.trechos).forEach(function (Ya) { var Za = {}, _a = Na[Ya.id] || {}; for (var $a in _a) Za[$a] = _a[$a]; Za.id = Ya.id; Za.dn = Ya.dn; Za.sistema = Ya.sistema || "esgoto"; Za.p1 = { x: Ya.s0, y: Ya.yMont, z: 0 }; Za.p2 = { x: Ya.s1, y: Ya.yJus, z: 0 }; La.trechos.push(Za); });
f(Ha.caixas).forEach(function (Ya) {
var Za = Ma[Ya.id], _a = {}; if (!Za) return; for (var $a in Za) _a[$a] = Za[$a]; _a.x = Ya.s; _a.z = 0; _a.rotY = 0; La.pecas.push(_a);
La.trechos.forEach(function (ab) { [ab.p1, ab.p2].forEach(function (bb) { if (Math.abs(bb.x - Ya.s) < 0.02) La.ligacoes.push({ tipo: "peca", alvo: Ya.id, trecho: ab.id, x: bb.x, y: bb.y, z: 0 }); }); });
});
if (La.pecas.length !== f(Ha.caixas).length) return null;
var Oa = { rede: La }, Pa = 1e4, Qa = Q(Oa, { x0: -Pa, x1: Pa, y0: -Pa, y1: Pa, z0: -Pa, z1: Pa }, function (Ya) { return Ia.corSis(Ya.sistema); }, function () { return true; }, function () { return true; }).filter(function (Ya) { return Ya.papel === "tubo"; });
var Ra = sa(Oa, function () { return true; }, { corta: true }); if (!Qa.length || !(Ra.length || Ha.manual)) return null;
if (Ha.manual) Q(Oa, { x0: -Pa, x1: Pa, y0: -Pa, y1: Pa, z0: -Pa, z1: Pa }, function (Ya) { return Ia.corSis(Ya.sistema); }, function () { return true; }, function (Ya) { return Ya.peca !== "caixa_inspecao"; }).forEach(function (Ya) { if (Ya.papel === "peca") { Ya.peca = Ya.trecho.peca; Ya.parte = "corpo"; Ya.inteiro = true; Ra.push(Ya); } });
Ra.forEach(function (Ya) { Ya.grupo = Ya.peca.id + (/tampa|sulcos/.test(Ya.parte) ? "t" : "c"); Ya.corCorte = y(Ya.cor, 0.25); Ya.semLinha = /sulcos|furos/.test(Ya.parte); });
var Sa = { base: { u: [1, 0, 0], v: [0, -1, 0], d: [0, 0, 1] } }, Ta = Ka.janelaDe(Qa.concat(Ra), Sa, 0.004), Ua = Ka.vista(Qa.concat(Ra), { base: Sa.base, corteD: 0, k: Ja, px: va.px, janela: Ta });
var Va = Math.max.apply(null, f(Ha.caixas).map(function (Ya) { return Ya.tampa; }).concat(Ha.caixas.length ? [] : [g(Ha.terreno, 0)])), Wa = Ta.v0 - va.abaixo, Xa = Ta.v0 > Va - 1e-6; if (Xa) Va = Ta.v1 + va.beira;
return { J: Ta, v: Ua, w: (Ta.u1 - Ta.u0 + 2 * va.beira) * Ja, h: (Va - Wa) * Ja, yT: Va, u0: Ta.u0 - va.beira,
desenhar: function (Ya, Za, _a) {
var $a = Za, ab = Za + this.w, bb = _a + this.h, cb = this.u0, db = [[$a, _a], [ab, _a], [ab, bb], [$a, bb]]; function eb(ib) { return Za + (ib - cb) * Ja; } function fb(ib) { return _a + (Va - ib) * Ja; }
if (Xa) { Ka.desenhar(Ya, Ua, eb(Ta.u0), fb(Ta.v1), { penaCorte: 0.14, pena: 0.9 }); return; }
m(Ya, db, k.cor.solo, null, 0); p(Ya, db, 1.6, k.cor.soloTraco, 0.09, 3, 2.4);
f(Ha.caixas).forEach(function (ib) {
var jb = Ka.janelaDe(Ra.filter(function (qb) { return qb.peca.id === ib.id; }), Sa, 0), kb = eb(jb.u0 - va.folga), lb = eb(jb.u1 + va.folga), mb = fb(jb.v0), nb = fb(jb.v0 - 0.05), ob = [[kb, _a], [lb, _a], [lb, mb], [kb, mb]], pb = [[kb, mb], [lb, mb], [lb, nb], [kb, nb]];
m(Ya, ob, k.cor.reaterro, null, 0); q(Ya, ob, 2.4, 0.15, k.cor.soloTraco); m(Ya, pb, k.cor.areia, null, 0); q(Ya, pb, 1, 0.13, k.cor.areiaPonto);
});
Ka.desenhar(Ya, Ua, eb(Ta.u0), fb(Ta.v1), { penaCorte: 0.14, pena: 0.9 });
var gb = [$a]; f(Ha.caixas).forEach(function (ib) { var jb = Ka.janelaDe(Ra.filter(function (kb) { return kb.peca.id === ib.id && /tampa/.test(kb.parte); }), Sa, 0); if (isFinite(jb.u0)) gb.push(eb(jb.u0), eb(jb.u1)); }); gb.push(ab);
for (var hb = 0; hb < gb.length - 1; hb += 2) l(Ya, gb[hb], _a, gb[hb + 1], _a, "#111111", 0.45, "HID-SIMBOLO");
} };
}
function Ca(Ga, Ha, Ia, Ja, Ka, La, Ma, Na, Oa, Pa, Qa, Ra, Sa) {
var Ta = pa.h, Ua = {}, Va = [], Wa = [], Xa = [], Ya = []; function Za(bb) { return [Ka + Qa[0] + (bb.x - bb.z) * Math.sqrt(3) / 2 * Ra, La + Qa[1] + ((bb.x + bb.z) / 2 - bb.y) * Ra]; }
function _a(bb) { var cb = Pa[bb]; return cb ? Za({ x: (cb.p1.x + cb.p2.x) / 2, y: (cb.p1.y + cb.p2.y) / 2, z: (cb.p1.z + cb.p2.z) / 2 }) : null; }
function $a(bb, cb) { var db = null, eb = Infinity; f(Ia.simbolos).forEach(function (fb) { if (!cb.test(fb.tipo)) return; var gb = j(fb.x - bb[0], fb.y - bb[1]); if (gb < eb) { eb = gb; db = fb; } }); return db && eb < 30 ? [Ka + db.x, La + db.y] : null; }
function ab(bb) { return bb[0] > Oa[0] && bb[1] > Oa[1] && bb[2] < Oa[2] && bb[3] < Oa[3] && !Ja.ocupado(bb[0] - Ma - pa.folgaTxt, bb[1] - Na - pa.folgaTxt, bb[2] - Ma + pa.folgaTxt, bb[3] - Na + pa.folgaTxt) && !Va.some(function (cb) { return bb[0] < cb[2] + 1 && bb[2] > cb[0] - 1 && bb[1] < cb[3] + 1 && bb[3] > cb[1] - 1; }); }
f(Ia.textos).forEach(function (bb) {
if (bb.tipo !== "chamadaFolha") return; var cb = [bb.box[0] + Ka, bb.box[1] + La, bb.box[2] + Ka, bb.box[3] + La], db = ab(cb) ? [0, 0] : null;
for (var eb = 2; eb <= 70 && !db; eb += 2) for (var fb = 0; fb < 20 && !db; fb++) { var gb = Math.cos(fb / 10 * Math.PI) * eb, hb = Math.sin(fb / 10 * Math.PI) * eb; if (ab([cb[0] + gb, cb[1] + hb, cb[2] + gb, cb[3] + hb])) db = [gb, hb]; }
if (!db) db = [0, 0]; var ib = {}; for (var jb in bb) ib[jb] = bb[jb]; ib.x += db[0]; ib.y += db[1]; ib.box = [bb.box[0] + db[0], bb.box[1] + db[1], bb.box[2] + db[0], bb.box[3] + db[1]];
if (j(db[0], db[1]) > 1) {
var kb = null, lb = Infinity, mb = (ib.box[0] + ib.box[2]) / 2, nb = (ib.box[1] + ib.box[3]) / 2, ob = false;
f(Ia.linhas).forEach(function (pb) { if (pb.tipo !== "contorno" || pb.trecho !== bb.trecho) return; if ((pb.y1 > nb) !== (pb.y2 > nb) && mb < (pb.x2 - pb.x1) * (nb - pb.y1) / (pb.y2 - pb.y1) + pb.x1) ob = !ob;
for (var qb = 0; qb <= 1; qb += 0.05) { var rb = pb.x1 + (pb.x2 - pb.x1) * qb, sb = pb.y1 + (pb.y2 - pb.y1) * qb, tb = Math.max(ib.box[0], Math.min(ib.box[2], rb)), ub = Math.max(ib.box[1], Math.min(ib.box[3], sb)), vb = j(rb - tb, sb - ub); if (vb < lb) { lb = vb; kb = [tb, ub, rb, sb]; } } });
if (kb && !ob && lb > 0.5) Ya.push({ x1: kb[2], y1: kb[3], x2: kb[0], y2: kb[1], camada: "HID-COTA", tipo: "chamada", rot: "folha", trecho: bb.trecho, pena: k.pena.chamada });
ib.alvo = null; Ua[bb.trecho + "|chamadaFolha"] = 1;
}
Xa.push(ib); Va.push([ib.box[0] + Ka, ib.box[1] + La, ib.box[2] + Ka, ib.box[3] + La]);
});
f(Ia.textos).forEach(function (bb) {
if (!(bb.rBox > 0)) return; var cb = _a(bb.trecho) || [Ka + bb.alvo[0], La + bb.alvo[1]], db = bb.rBox, eb = null; if (bb.an) cb = [Ka + bb.an[0], La + bb.an[1]];
for (var fb = pa.balao[0]; fb <= pa.balao[1] && !eb; fb += 1) for (var gb = 0; gb < 16 && !eb; gb++) { var hb = (gb % 2 ? -1 : 1) * Math.ceil(gb / 2) / 16 * 2 * Math.PI, ib = cb[0] + Math.cos(hb) * fb, jb = cb[1] + Math.sin(hb) * fb; if (ab([ib - db, jb - db, ib + db, jb + db])) eb = [ib, jb, Math.cos(hb), Math.sin(hb)]; }
if (!eb) { Xa.push(bb); return; }
var kb = {}, lb = eb[0] - Ka - (bb.box[0] + bb.box[2]) / 2, mb = eb[1] - La - (bb.box[1] + bb.box[3]) / 2; for (var nb in bb) kb[nb] = bb[nb]; kb.x += lb; kb.y += mb; kb.box = [bb.box[0] + lb, bb.box[1] + mb, bb.box[2] + lb, bb.box[3] + mb]; kb.an = kb.alvo = [cb[0] - Ka, cb[1] - La];
Xa.push(kb); Va.push([eb[0] - db, eb[1] - db, eb[0] + db, eb[1] + db]); Ua[bb.trecho + "|coluna"] = 1;
Ya.push({ x1: cb[0] - Ka, y1: cb[1] - La, x2: eb[0] - eb[2] * db - Ka, y2: eb[1] - eb[3] * db - La, camada: "HID-COTA", tipo: "chamada", rot: "coluna", trecho: bb.trecho, pena: k.pena.chamada });
});
f(Ia.textos).forEach(function (bb) {
if (bb.tipo === "chamadaFolha" || bb.tipo === "ambiente" || bb.rBox > 0) return; var cb = bb.alvo || [bb.x, bb.y], db = bb.tipo === "dn" ? _a(bb.trecho) : bb.tipo === "registro" ? $a(cb, /^registro$/) : bb.tipo === "altura" ? $a(cb, /^(caixa|ponto)$/) : null;
Wa.push({ p: db || [Ka + cb[0], La + cb[1]], t: h(bb.s).replace(/  +/g, " "), o: bb, rMin: 3 }); Ua[bb.trecho + "|" + bb.tipo] = 1;
});
f(V(Ga, Wa, { h: Ta, larg: Sa.larg, v: Ja, x: Ma, y: Na, obst: Va, area: Oa, rMax: 60 })).forEach(function (bb) { Xa.push(bb.o); Ua[bb.o.trecho + "|" + bb.o.tipo] = 0; });
f(Ia.textos).forEach(function (bb) { if (bb.tipo !== "ambiente") return; var cb = [bb.box[0] + Ka, bb.box[1] + La, bb.box[2] + Ka, bb.box[3] + La]; if (ab(cb)) { Xa.push(bb); Va.push(cb); } });
f(Ia.linhas).forEach(function (bb) { if (bb.tipo !== "chamada" || !Ua[bb.trecho + "|" + bb.rot]) Ya.push(bb); });
return { textos: Xa, linhas: Ya };
}
var Da = { escalas: [10, 12.5, 15, 20, 25], meia: 0.32, atras: 0.32, frente: 0.14, acima: 0.42, abaixo: 0.42, perto: 0.9, eixo: 0.16 };
function Ea(Ga) { var Ha = JSON.parse(JSON.stringify(Ga)); [Ha.paredes, Ha.lajes, f(Ha.pecas), Ha.telhado].forEach(function (Ia) { f(Ia).forEach(function (Ja) { var Ka = Ja.u0; Ja.u0 = -Ja.u1; Ja.u1 = -Ka; f(Ja.aberturas).forEach(function (La) { var Ma = La.u0; La.u0 = -La.u1; La.u1 = -Ma; }); f(Ja.poli).forEach(function (La) { La[0] = -La[0]; }); if (Ja.ya != null) { Ka = Ja.ya; Ja.ya = Ja.yb; Ja.yb = Ka; } }); }); return Ha; }
function Fa(Ga, Ha, Ia) {
var Ja = c(), Ka = d(), La = Ga.modelo && Ga.modelo.estado, Ma = Ga.modelo && Ga.modelo.avaliarFam, Na = f(La && La.familias), Oa = Ia.h, Pa = Ha.larg, Qa = Ha.br; if (!Ja || !Ka || typeof Ma !== "function") return null;
var Ra = null, Sa = null, Ta = Da.perto; Na.forEach(function (Qb) { if (!/valvula-descarga/.test(h(Qb.famId))) return; Na.forEach(function (Rb) { if (!/bacia/.test(h(Rb.famId)) || /acoplada|suspensa/.test(h(Rb.famId))) return; var Sb = j(Qb.x - Rb.x, Qb.z - Rb.z); if (Sb < Ta && Qb.y > Rb.y) { Ta = Sb; Ra = Qb; Sa = Rb; } }); }); if (!Ra) return null;
var Ua = Sa.x - Ra.x, Va = Sa.z - Ra.z, Wa = Math.abs(Ua) > Math.abs(Va), Xa = (Wa ? Ua : Va) >= 0 ? 1 : -1, Ya = Wa ? (Xa > 0 ? "z" : "-z") : (Xa > 0 ? "-x" : "x"), Za = { eixo: Ya };
function _a(Qb) { return Xa * (Wa ? Qb.x : Qb.z); } function $a(Qb) { return Wa ? Qb.z : Qb.x; }
function ab(Qb) { var Rb = null; try { Rb = Ma(Qb.famId, Qb.tipoId, Qb.inst || {}); } catch (Sb) { Rb = null; } return Ja.daFamilia(Rb, Qb, { cores: R }).filter(function (Sb) { return Sb.pos.length && !/^gravação/.test(h(Sb.material)); }).map(function (Sb) { Sb.id = Qb.id; Sb.inteiro = true; return Sb; }); }
var bb = ab(Sa), cb = ab(Ra); if (!bb.length || !cb.length) return null;
var db = Sa.y, eb = Ja.janelaDe(bb, Za, 0), fb = $a(Ra), gb = _a(Ra), hb = { y0: db - Da.abaixo, y1: Ra.y + 1.6 }, ib = null, jb = Ha.dadosArq ? Ha.dadosArq(Ga) : null;
ib = S(jb, Wa ? "x" : "z", fb, (Wa ? Ra.x : Ra.z) - 1.2, (Wa ? Ra.x : Ra.z) + 1.2); if (ib && Xa < 0) ib = Ea(ib);
var kb = null; if (ib) ib.paredes.forEach(function (Qb) { if (!Qb.muro && Qb.u0 < gb + 0.02 && Qb.u1 > gb - 0.12) kb = Qb; });
var lb = (kb ? kb.u0 : gb - 0.15) - 0.06, mb = eb.u1 + Da.frente; function nb(Qb, Rb) { return Xa > 0 ? [Qb, Rb] : [-Rb, -Qb]; }
var ob = nb(lb, mb); hb[Wa ? "x0" : "z0"] = ob[0]; hb[Wa ? "x1" : "z1"] = ob[1]; hb[Wa ? "z0" : "x0"] = fb - Da.meia; hb[Wa ? "z1" : "x1"] = fb + Da.meia;
var pb = {}, qb = Ga.rede || {}; function rb(Qb, Rb) { return Math.abs($a(Qb) - fb) < Rb && _a(Qb) > lb && _a(Qb) < mb; }
f(qb.trechos).forEach(function (Qb) { if (!Qb.p1 || !Qb.p2) return; if (Qb.sistema === "agua_fria") { if (rb(Qb.p1, 0.03) && rb(Qb.p2, 0.03) && (g(Qb.dn, 0) >= 40 || /descarga/.test(h(Qb.material)))) pb[Qb.id] = Qb; } else if (Qb.sistema === "esgoto" && g(Qb.dn, 0) >= 75 && (rb(Qb.p1, Da.eixo) || rb(Qb.p2, Da.eixo))) pb[Qb.id] = Qb; });
var sb = null; f(qb.acessorios).forEach(function (Qb) { if (/^registro_/.test(h(Qb.acessorio)) && Qb.centro && (pb[Qb.trecho] || pb[Qb.novoId]) && Qb.centro.y > Ra.y && (!sb || Qb.centro.y < sb.centro.y)) sb = Qb; });
hb.y1 = sb ? sb.centro.y + Da.acima : Ra.y + 0.8;
var tb = (Ka.PAPEL && Ka.PAPEL.azulDescarga || {}).cor || "#2F7FC8", ub = Q(Ga, hb, function (Qb) { return E(Qb) || Ha.corSis(Qb.sistema); }, function (Qb) { return !!pb[Qb.id]; });
ub.forEach(function (Qb) { if (Qb.papel === "conexao" && Qb.trecho && /descarga/.test(h(Qb.trecho.material)) && Qb.cor !== k.cor.anel) Qb.cor = tb; });
if (!ub.some(function (Qb) { return Qb.trecho && Qb.trecho.sistema === "agua_fria"; })) return null;
var vb = ub.filter(function (Qb) { return Qb.papel === "tubo"; }), wb = vb.filter(function (Qb) { return /descarga/.test(h(Qb.trecho.material)); })[0], xb = vb.filter(function (Qb) { return Qb.trecho.sistema === "agua_fria" && !/descarga/.test(h(Qb.trecho.material)); }), yb = vb.filter(function (Qb) { return Qb.trecho.sistema === "esgoto"; });
var zb = hb.y1, Ab = Math.min(hb.y0, yb.length ? Ja.janelaDe(yb, Za, 0).v0 - 0.08 : hb.y0); Ab = Math.max(Ab, db - 0.9);
var Bb = [], Cb = [(eb.u0 + eb.u1) / 2, (eb.v0 + eb.v1) / 2], Db = Ja.janelaDe(cb, Za, 0), Eb = null; f(qb.trechos).forEach(function (Qb) { if (pb[Qb.id] && /descarga/.test(h(Qb.material))) { var Rb = Math.min(Qb.p1.y, Qb.p2.y); Eb = Eb == null ? Rb : Math.min(Eb, Rb); } });
function Fb(Qb) { return (Qb - db >= 0 ? "+" : "-") + Qa(Math.abs(Qb - db), 2); } function Gb(Qb, Rb) { var Sb = Qb.trecho, Tb = Math.max(hb.y0, Math.min(Sb.p1.y, Sb.p2.y)), Ub = Math.min(hb.y1, Math.max(Sb.p1.y, Sb.p2.y)); return [(_a(Sb.p1) + _a(Sb.p2)) / 2, Tb + (Ub - Tb) * Rb]; }
if (xb.length) { var Hb = xb.slice().sort(function (Qb, Rb) { return Math.max(Rb.trecho.p1.y, Rb.trecho.p2.y) - Math.max(Qb.trecho.p1.y, Qb.trecho.p2.y); })[0]; Bb.push({ q: Gb(Hb, 0.75), l: ["Coluna exclusiva da válvula", "DN " + Hb.trecho.dn + ", PVC marrom"] }); }
if (sb) Bb.push({ q: [_a(sb.centro), sb.centro.y], l: [(Z[sb.acessorio] || "Registro") + " DN " + sb.dn, "eixo a " + Fb(sb.centro.y)] });
Bb.push({ q: [Db.u1 - 0.01, Ra.y], l: ["Válvula de descarga"].concat(Ia.valvula ? [Ia.valvula] : []).concat(["eixo a " + Fb(Ra.y)]) });
if (wb) { Bb.push({ q: Gb(wb, 0.55), l: ["Tubo de descida DN " + wb.trecho.dn, "PVC branco, com joelho azul"] }); if (Eb != null) Bb.push({ q: [Math.min(eb.u0 + 0.01, eb.u1), Eb], l: ["Entrada de água da bacia", "a " + Fb(Eb)] }); }
Bb.push({ q: [Cb[0] + (eb.u1 - eb.u0) * 0.2, eb.v0 + (eb.v1 - eb.v0) * 0.36], l: ["Bacia sanitária convencional"].concat(Ia.bacia ? [Ia.bacia] : []) });
if (yb.length) { var Ib = yb.slice().sort(function (Qb, Rb) { return Math.min(Qb.trecho.p1.y, Qb.trecho.p2.y) - Math.min(Rb.trecho.p1.y, Rb.trecho.p2.y); })[0], Jb = yb.filter(function (Qb) { return Math.abs(Qb.trecho.p1.y - Qb.trecho.p2.y) > j(Qb.trecho.p1.x - Qb.trecho.p2.x, Qb.trecho.p1.z - Qb.trecho.p2.z); })[0] || Ib, Kb = Ja.janelaDe([Jb], Za, 0); Bb.push({ q: [(Kb.u0 + Kb.u1) / 2, Math.min(db - 0.1, (Kb.v0 + Kb.v1) / 2)], l: ["Ramal de esgoto DN " + Jb.trecho.dn, "PVC branco"] }); }
var Lb = Math.max.apply(null, Bb.map(function (Qb) { return Math.max.apply(null, Qb.l.map(function (Rb) { return Pa(Rb, Oa); })); })) + 8, Mb = 14, Nb = 0, Ob; for (; Nb < Da.escalas.length; Nb++) { Ob = 1000 / Da.escalas[Nb]; if (Mb + (mb - lb) * Ob + Lb <= Ia.w && (zb - Ab) * Ob <= Ia.hMax) break; } if (Nb >= Da.escalas.length) return null;
function Pb(Qb, Rb, Sb) {
var Tb = Rb + Mb, Ub = Sb; function Vb(bc) { return Tb + (bc - lb) * Ob; } function Wb(bc) { return Ub + (zb - bc) * Ob; }
var Xb = Ja.vista(bb.concat(cb, ub), { eixo: Ya, k: Ob, px: 9, janela: { u0: lb, u1: mb, v0: Ab, v1: zb } }), Yb = [Tb, Ub, Vb(mb), Wb(Ab)], Zb = Wb(db), _b = Wb(Ab);
m(Qb, [[Tb, Zb], [Yb[2], Zb], [Yb[2], _b], [Tb, _b]], k.cor.solo, null, 0); p(Qb, [[Tb, Zb], [Yb[2], Zb], [Yb[2], Zb + 2.2], [Tb, Zb + 2.2]], 1.15, k.cor.soloTraco, 0.12, 3, 2);
if (ib) U(Qb, ib, Vb, Wb, Yb); else { m(Qb, [[Vb(gb - 0.15), Ub], [Vb(gb), Ub], [Vb(gb), Zb], [Vb(gb - 0.15), Zb]], k.cor.parede, "#15181c", 0.3, "HID-CONTEXTO"); }
l(Qb, Tb, Zb, Yb[2], Zb, "#15181c", 0.5, "HID-CONTEXTO"); Ja.desenhar(Qb, Xb, Tb, Ub, {});
var $b = [db].concat(Eb != null ? [Eb] : [], [Ra.y], sb ? [sb.centro.y] : []).sort(function (bc, cc) { return cc - bc; }); t(Qb, $b.map(Wb), Tb - 6, $b.slice(1).map(function (bc, cc) { return Qa($b[cc] - bc, 2); }), Oa, Tb - 1, Pa);
var ac = V(Qb, Bb.map(function (bc) { return { p: [Vb(bc.q[0]), Wb(bc.q[1])], linhas: bc.l, rMin: 5, lado: 1 }; }), { h: Oa, larg: Pa, v: Xb, x: Tb, y: Ub, obst: [[Tb - 9, Ub, Vb(kb ? kb.u1 : gb), _b], [Tb, Zb - 0.4, Yb[2], Zb + 0.4]], area: [Tb, Ub + 0.5, Tb + (mb - lb) * Ob + Lb, _b - 0.5], pDuas: 10 });
if (ac.length && Ia.avisos) Ia.avisos.push("Kit da bacia com válvula: sem lugar para " + ac.map(function (bc) { return bc.linhas[0]; }).join(", ") + ".");
}
return { w: Mb + (mb - lb) * Ob + Lb, h: (zb - Ab) * Ob, escala: "1 : " + Qa(Da.escalas[Nb], Da.escalas[Nb] % 1 ? 1 : 0), valvula: Ra.id, bacia: Sa.id, pecas: { bacia: bb.length, valvula: cb.length, rede: ub.length, descida: !!wb }, nomes: Bb.map(function (Qb) { return Qb.l; }), desenhar: Pb };
}
a.HidDetReal = { VERSAO: 1, K: k, nivelMaximo: $, NIVEL_BOIA: _, kitBacia: Fa, isoGeral: qa, malhasMedidor: ra, caixaDeCima: ta, setaTubo: ua, REX: va, paredesDaRede: wa, plantaRede: Aa, perfilRede: Ba, cotasH: s, cotasV: t, nivel: w, corteSanitario: oa, cenaReservatorio: aa, corteCaixaDagua: da, plantaCaixaDagua: ga, malhasRede: Q, corteArq: S, desenhaArq: U, rotula: V, escolheCaixa: B, ligadosDe: z, cenaCaixa: C, malhasCaixa: F, caixaTigre: H, caixaSifonada: P, tabela: G, _f: { hachura: p, pontos: q, cotasH: s, cotasV: t, chamadas: u, nivel: w } };
if (typeof module !== "undefined" && module.exports) module.exports = a.HidDetReal;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
