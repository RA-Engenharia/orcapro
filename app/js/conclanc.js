/*RA:fa2293ad5889f930e7baa9972c28178e:d96cf351b922f6b869662feec453523f*/
(function (a) {
"use strict";
function b(ya, za) { if (a[ya]) return a[ya]; if (typeof require === "function") { try { return require(za); } catch (Aa) {} } return null; }
function c() { return b("ConcDados", "./concdados.js"); }
function d() { return b("BimArq", "./bimarq.js"); }
function e() { return b("BimEdit", "./bimedit.js"); }
function f(ya) { return Array.isArray(ya) ? ya : []; }
function g(ya, za) { if (ya == null || ya === "") return za; var Aa = Number(ya); return isFinite(Aa) ? Aa : za; }
function h(ya) { return typeof ya === "number" && isFinite(ya); }
function i(ya) { return Math.round(ya * 10000) / 10000; }
function j(ya) { return Math.round(ya * 1000) / 1000; }
function k(ya) { return ya == null ? ya : JSON.parse(JSON.stringify(ya)); }
function l(ya, za) { var Aa = Number(ya); return isFinite(Aa) ? Aa.toFixed(za == null ? 2 : za).replace(".", ",") : "—"; }
function m(ya) { return Math.round(ya * 100); }
function n(ya) { return Math.ceil(ya * 100 / 5 - 1e-6) * 5 / 100; }
function o(ya) { return Math.floor(ya * 100 / 5 + 1e-6) * 5 / 100; }
function p(ya) { var za = Math.round(ya * 100); return (za < 0 ? "m" : "") + Math.abs(za); }
var q = "conc-prelanc";
var r = "PRÉ-DIMENSIONAMENTO — A CALCULAR";
function s(ya, za) { var Aa = c(), Ba = Aa && Aa.criterios && Aa.criterios[ya]; return Ba && Ba.valor != null ? Ba.valor : za; }
function t(ya) {
var za = c(), Aa = za && za.criterios && za.criterios[ya]; if (!Aa) return "";
var Ba = Aa.fonte && za.fontes[Aa.fonte] ? za.fontes[Aa.fonte] : "sem fonte";
return (Aa.status === "decisao-produto" ? "regra do produto (sem fonte)" : Ba.split(" (")[0]) + (Aa.item ? " — " + Aa.item : "");
}
function u(ya) { var za = c(); return za && za.sinapi ? za.sinapi[ya] : null; }
function v(ya) { return !!(ya && ya.conc && ya.conc.origem === "prelanc"); }
function w(ya) {
var za = ya && ya.tipoLaje ? String(ya.tipoLaje.id || "") + " " + String(ya.tipoLaje.rotulo || "") : "";
if (/\S/.test(za)) return /treli/i.test(za) ? "trelicada" : "macica";
return ya && ya.conc && ya.conc.tipoLaje ? ya.conc.tipoLaje : "macica";
}
function x(ya, za) { return { x: ya, z: za }; }
function y(ya, za) { return x(ya.x - za.x, ya.z - za.z); }
function z(ya, za) { return x(ya.x + za.x, ya.z + za.z); }
function A(ya, za) { return x(ya.x * za, ya.z * za); }
function B(ya, za) { return ya.x * za.x + ya.z * za.z; }
function C(ya) { return Math.sqrt(ya.x * ya.x + ya.z * ya.z); }
function D(ya, za) { return C(y(ya, za)); }
function E(ya) { return i(Math.atan2(-ya.z, ya.x)); }
function F(ya) {
if (!ya || (ya.tipo !== "pilar" && ya.tipo !== "viga" && ya.tipo !== "laje")) return false;
if ((ya.tipo === "pilar" || ya.tipo === "viga") && ya.perfil && ya.material && ya.material !== "concreto") return false;
return true;
}
function G(ya) { return !(ya && ya.faseDemolida) && !(ya && ya.faseCriada === "Existente"); }
function H(ya) {
var za = ya && typeof ya.categoriaFam === "function" ? ya.categoriaFam : null;
return function (Aa) {
var Ba = a.FamiliasRA, Ca = a.FamiliasOrc, Da = null, Ea = null;
if (za) { try { Ea = za(Aa); } catch (Fa) { Ea = null; } if (Ea) return Ea; }
try { Da = Ba && Ba.obter ? Ba.obter(Aa) : null; } catch (Fa) {}
if (!Da && Ca && Ca.lista) { try { Da = Ca.lista().filter(function (Fa) { return Fa && Fa.id === Aa; })[0] || null; } catch (Fa) {} }
return Da ? Da.categoria : null;
};
}
function I(ya, za) {
za = za || {};
var Aa = [], Ba = [], Ca = H(za);
f(ya && ya.caixas).forEach(function (Da) {
if (!Da || (Da.tipo !== "pilar" && Da.tipo !== "viga") || F(Da) || !G(Da)) return;
Aa.push({ id: String(Da.id), tipo: Da.tipo, cx: g(Da.cx, 0), cz: g(Da.cz, 0), cy: g(Da.cy, 0), altura: g(Da.altura, 0), comprimento: g(Da.comprimento, 0.2), espessura: g(Da.espessura, 0.2), rotY: g(Da.rotY, 0), origemEstr: "material " + (Da.material || "?") });
});
f(ya && ya.familias).forEach(function (Da) {
if (!Da || Da.faseDemolida || Da.faseCriada === "Existente") return;
var Ea = null; try { Ea = Ca(Da.famId); } catch (Wa) { Ea = null; }
if (Ea !== "pilar" && Ea !== "viga" && Ea !== "laje") return;
var Fa = null; try { Fa = typeof za.avaliarFam === "function" ? za.avaliarFam(Da.famId, Da.tipoId, Da.inst || {}) : null; } catch (Wa) { Fa = null; }
var Ga = g(Da.rotY, 0), Ha = x(Math.cos(Ga), -Math.sin(Ga)), Ia = x(Math.sin(Ga), Math.cos(Ga)), Ja = x(g(Da.x, 0), g(Da.z, 0));
var Ka = f(Fa && Fa.solidos).map(function (Wa) {
if (!Wa || Wa.forma !== "extrusao" || !f(Wa.contorno).length) return Wa;
var Xa = g(Wa.rot, 0) * Math.PI / 180, Ya = Math.cos(Xa), Za = Math.sin(Xa), _a = Infinity, $a = -Infinity, ab = Infinity, bb = -Infinity, cb = Infinity, db = -Infinity;
f(Wa.contorno).forEach(function (eb) {
(Wa.plano === "frente" ? [[eb[0], eb[1], 0], [eb[0], eb[1], Wa.altura]] : [[eb[0], 0, eb[1]], [eb[0], Wa.altura, eb[1]]]).forEach(function (fb) {
var gb = g(Wa.x, 0) + fb[0] * Ya + fb[2] * Za, hb = g(Wa.z, 0) - fb[0] * Za + fb[2] * Ya, ib = g(Wa.y, 0) + fb[1];
_a = Math.min(_a, gb); $a = Math.max($a, gb); ab = Math.min(ab, hb); bb = Math.max(bb, hb); cb = Math.min(cb, ib); db = Math.max(db, ib);
});
});
return { forma: "caixa", x: (_a + $a) / 2, z: (ab + bb) / 2, y: cb, dx: $a - _a, dz: bb - ab, dy: db - cb };
}).filter(function (Wa) { return Wa && Wa.forma === "caixa" && g(Wa.dx, 0) > 0 && g(Wa.dy, 0) > 0 && g(Wa.dz, 0) > 0; });
if (!Ka.length) { Ba.push(String(Da.id)); if (Ea === "pilar") Aa.push({ id: String(Da.id), tipo: "pilar", cx: Ja.x, cz: Ja.z, cy: g(Da.y, 0) + 1.4, altura: 2.8, comprimento: 0.2, espessura: 0.2, rotY: Ga, origemEstr: "família" }); return; }
var La = Infinity, Ma = -Infinity, Na = Infinity, Oa = -Infinity, Pa = Infinity, Qa = -Infinity;
Ka.forEach(function (Wa) { var Xa = g(Wa.x, 0), Ya = g(Wa.y, 0), Za = g(Wa.z, 0); La = Math.min(La, Xa - Wa.dx / 2); Ma = Math.max(Ma, Xa + Wa.dx / 2); Pa = Math.min(Pa, Za - Wa.dz / 2); Qa = Math.max(Qa, Za + Wa.dz / 2); Na = Math.min(Na, Ya); Oa = Math.max(Oa, Ya + Wa.dy); });
var Ra = x((La + Ma) / 2, (Pa + Qa) / 2), Sa = z(Ja, z(A(Ha, Ra.x), A(Ia, Ra.z))), Ta = Ma - La, Ua = Qa - Pa;
var Va = { id: String(Da.id), tipo: Ea, cx: i(Sa.x), cz: i(Sa.z), cy: i(g(Da.y, 0) + (Na + Oa) / 2), altura: i(Oa - Na), comprimento: i(Ta), espessura: i(Ua), rotY: Ga, origemEstr: "família " + Da.famId };
if (Ea === "laje") Va.contorno = [x(La, Pa), x(Ma, Pa), x(Ma, Qa), x(La, Qa)].map(function (Wa) { var Xa = z(Ja, z(A(Ha, Wa.x), A(Ia, Wa.z))); return { x: i(Xa.x), z: i(Xa.z) }; });
Aa.push(Va);
});
return { pecas: Aa, semGeometria: Ba };
}
function J(ya) {
var za = [];
["id", "a", "b", "ferramenta"].forEach(function (Aa) { if (ya && ya[Aa] != null) za.push(String(ya[Aa])); });
f(ya && ya.ids).forEach(function (Aa) { za.push(String(Aa)); });
if (ya && ya.marcas && typeof ya.marcas === "object") Object.keys(ya.marcas).forEach(function (Aa) { za.push(String(Aa)); });
return za;
}
function K(ya) {
var za = {}, Aa = {}, Ba = {};
function Ca(Da) {
if (!Da || !Da.op) return;
if (Da.op === "lote") {
if (Da.origem === q || Da.id === q) {
f(Da.ops).forEach(function (Ea) { if (Ea && Ea.op === "criar" && Ea.id != null) { var Fa = String(Ea.id); za[Fa] = 1; delete Aa[Fa]; delete Ba[Fa]; } });
return;
}
f(Da.ops).forEach(Ca); return;
}
J(Da).forEach(function (Ea) {
if (!za[Ea]) return;
if (Da.op === "apagar") { Ba[Ea] = 1; delete Aa[Ea]; }
else Aa[Ea] = 1;
});
}
f(ya).forEach(Ca);
return { editados: Object.keys(Aa), apagados: Object.keys(Ba), nossas: Object.keys(za) };
}
function L(ya) {
var za = ya && ya.tipoParede && f(ya.tipoParede.camadas).filter(function (Aa) { return Aa && Aa.face === "nucleo"; })[0];
return za && g(za.e, 0) > 0.03 ? g(za.e, 0) : null;
}
function M(ya, za) {
var Aa = e(), Ba = [], Ca = [], Da = s("paredeAlturaMinimaM", 2.2);
f(ya && ya.caixas).forEach(function (Ea) {
if (!Ea || Ea.tipo !== "parede") return;
if (Ea.faseDemolida) { Ca.push({ id: Ea.id, motivo: "demolida" }); return; }
if (Ea.faseCriada === "Existente" && !za.incluirExistente) { Ca.push({ id: Ea.id, motivo: "existente (reforma: a estrutura existente não se lança)" }); return; }
if (Ea.arco) { Ca.push({ id: Ea.id, motivo: "parede curva (lance a viga curva à mão)" }); return; }
if (g(Ea.altura, 0) < Da) { Ca.push({ id: Ea.id, motivo: "muro/mureta (altura " + l(Ea.altura) + " m < " + l(Da) + " m)" }); return; }
var Fa = Aa.eixoDaCaixa(Ea), Ga = L(Ea);
Ba.push({ id: String(Ea.id), a: x(Fa[0].x, Fa[0].z), b: x(Fa[1].x, Fa[1].z), esp: g(Ea.espessura, 0.15), nucleo: Ga, nucleoAssumido: Ga == null,
yb: i(g(Ea.cy, 0) - g(Ea.altura, 0) / 2), yt: i(g(Ea.cy, 0) + g(Ea.altura, 0) / 2), c: Ea });
});
return { usadas: Ba, ignoradas: Ca };
}
function N(ya, za) {
var Aa = [];
ya.forEach(function (Fa) {
var Ga = Aa.filter(function (Ha) { return Math.abs(Ha.yb - Fa.yb) < 0.06; })[0];
if (!Ga) { Ga = { yb: Fa.yb, paredes: [] }; Aa.push(Ga); }
Ga.paredes.push(Fa);
});
Aa.sort(function (Fa, Ga) { return Fa.yb - Ga.yb; });
function Ba(Fa) { var Ga = Fa.map(function (Ha) { return Ha.yt; }).sort(function (Ha, Ia) { return Ha - Ia; }); return Ga[Math.floor(Ga.length / 2)]; }
var Ca = [];
Aa.forEach(function (Fa) {
var Ga = Ca[Ca.length - 1];
if (Ga && Fa.yb < Ba(Ga.paredes) - 1.0) { Ga.paredes = Ga.paredes.concat(Fa.paredes); Ga.ybMax = Fa.yb; return; }
Ca.push({ yb: Fa.yb, ybMax: Fa.yb, paredes: Fa.paredes.slice() });
});
Aa = Ca;
var Da = f(za).filter(function (Fa) { return Fa && Fa.id != null && h(Number(Fa.elevacao)); });
function Ea(Fa) { var Ga = Da.filter(function (Ha) { return Math.abs(Number(Ha.elevacao) - Fa) < 0.06; })[0]; return Ga || null; }
Aa.forEach(function (Fa, Ga) {
var Ha = Fa.paredes.map(function (La) { return La.yt; }).sort(function (La, Ma) { return La - Ma; });
var Ia = Ha[Math.floor(Ha.length / 2)];
Fa.idx = Ga; Fa.topo = i(Ga + 1 < Aa.length ? Math.min(Aa[Ga + 1].yb, Math.max(Ia, Aa[Ga + 1].yb)) : Ia);
var Ja = Ea(Fa.yb), Ka = Ea(Fa.topo);
Fa.nivelBase = Ja ? String(Ja.id) : null; Fa.nivelTopo = Ka ? String(Ka.id) : null;
Fa.nome = Ja && Ja.nome ? String(Ja.nome) : (Ga === 0 ? "Térreo" : "Pavimento " + (Ga + 1));
Fa.ultimo = Ga === Aa.length - 1;
Fa.paredes = Fa.paredes.filter(function (La) { return La.yt >= Fa.topo - 0.06; });
Fa.ybMax = Math.max.apply(null, [Fa.yb].concat(Fa.paredes.map(function (La) { return La.yb; })));
});
return Aa;
}
function O(ya, za) {
var Aa = [];
ya.paredes.forEach(function (Ca) {
var Da = y(Ca.b, Ca.a), Ea = C(Da); if (!(Ea > 0.05)) return;
var Fa = A(Da, 1 / Ea);
if (Fa.x < -1e-6 || (Math.abs(Fa.x) <= 1e-6 && Fa.z < 0)) Fa = A(Fa, -1);
var Ga = x(-Fa.z, Fa.x), Ha = B(Ga, Ca.a), Ia = Math.atan2(Fa.z, Fa.x);
var Ja = Aa.filter(function (Ma) { return Math.abs(Ma.ang - Ia) < 0.01 && Math.abs(Ma.c - Ha) < 0.02; })[0];
if (!Ja) { Ja = { ang: Ia, u: Fa, n: Ga, c: Ha, itens: [] }; Aa.push(Ja); }
var Ka = B(Fa, Ca.a), La = B(Fa, Ca.b);
Ja.itens.push({ w: Ca, s0: Math.min(Ka, La), s1: Math.max(Ka, La) });
});
var Ba = [];
Aa.forEach(function (Ca) {
Ca.itens.sort(function (Ea, Fa) { return Ea.s0 - Fa.s0; });
var Da = null;
Ca.itens.forEach(function (Ea) {
if (Da && Ea.s0 <= Da.s1 + 0.03) { Da.s1 = Math.max(Da.s1, Ea.s1); Da.paredes.push(Ea.w); return; }
Da = { u: Ca.u, n: Ca.n, c: Ca.c, s0: Ea.s0, s1: Ea.s1, paredes: [Ea.w] }; Ba.push(Da);
});
});
Ba.forEach(function (Ca, Da) {
Ca.id = "l" + Da;
Ca.esp = Math.max.apply(null, Ca.paredes.map(function (Fa) { return Fa.esp; }));
var Ea = Ca.paredes.map(function (Fa) { return Fa.nucleo; }).filter(function (Fa) { return Fa != null; });
Ca.nucleo = Ea.length ? Math.min.apply(null, Ea) : null;
Ca.larg = Ca.nucleo != null ? Ca.nucleo : Ca.esp;
Ca.yb = Math.min.apply(null, Ca.paredes.map(function (Fa) { return Fa.yb; }));
Ca.aberturas = [];
Ca.paredes.forEach(function (Fa) {
var Ga = za[Fa.id]; if (!Ga) return;
var Ha = A(y(Fa.b, Fa.a), 1 / D(Fa.a, Fa.b)), Ia = A(z(Fa.a, Fa.b), 0.5);
f(Ga.aceitos).forEach(function (Ja) {
var Ka = z(Ia, A(Ha, Ja.x0)), La = z(Ia, A(Ha, Ja.x1)), Ma = B(Ca.u, Ka), Na = B(Ca.u, La);
Ca.aberturas.push({ id: Ja.id, parede: Fa.id, s0: Math.min(Ma, Na), s1: Math.max(Ma, Na), y0: g(Ja.y0, 0) + (Fa.yb - Ca.yb), y1: g(Ja.y1, 0) + (Fa.yb - Ca.yb) });
});
});
Ca.comprimento = Ca.s1 - Ca.s0;
});
return Ba;
}
function P(ya, za) { return z(A(ya.n, ya.c), A(ya.u, za)); }
function Q(ya, za, Aa) { var Ba = Math.abs(B(ya.n, za) - ya.c), Ca = B(ya.u, za); return Ba <= ya.esp / 2 + (Aa == null ? 0.02 : Aa) && Ca >= ya.s0 - 0.15 && Ca <= ya.s1 + 0.15; }
function R(ya, za, Aa) {
for (var Ba = 0; Ba < ya.aberturas.length; Ba++) { var Ca = ya.aberturas[Ba]; if (Aa > Ca.s0 + 0.005 && za < Ca.s1 - 0.005) return Ca; }
return null;
}
function S(ya) {
var za = [];
function Aa(Na, Oa) {
var Pa = za.filter(function (Qa) { return D(Qa.p, Na) < 0.06; })[0];
if (!Pa) { Pa = { p: Na, linhas: [] }; za.push(Pa); }
Oa.forEach(function (Qa) { if (!Pa.linhas.some(function (Ra) { return Ra.l === Qa.l; })) Pa.linhas.push(Qa); });
}
for (var Ba = 0; Ba < ya.length; Ba++) for (var Ca = Ba + 1; Ca < ya.length; Ca++) {
var Da = ya[Ba], Ea = ya[Ca], Fa = B(Ea.n, Da.u);
if (Math.abs(Fa) < 0.2) continue;
var Ga = A(Da.n, Da.c), Ha = (Ea.c - B(Ea.n, Ga)) / Fa, Ia = z(Ga, A(Da.u, Ha)), Ja = Ha, Ka = B(Ea.u, Ia);
var La = Ea.esp / 2 + 0.03, Ma = Da.esp / 2 + 0.03;
if (Ja < Da.s0 - La || Ja > Da.s1 + La || Ka < Ea.s0 - Ma || Ka > Ea.s1 + Ma) continue;
Aa(Ia, [{ l: Da, s: Ja, tol: La }, { l: Ea, s: Ka, tol: Ma }]);
}
ya.forEach(function (Na) {
[Na.s0, Na.s1].forEach(function (Oa) {
var Pa = za.some(function (Qa) { return Qa.linhas.some(function (Ra) { return Ra.l === Na && Math.abs(Ra.s - Oa) <= Ra.tol + 0.02; }); });
if (!Pa) Aa(P(Na, Oa), [{ l: Na, s: Oa, tol: 0.03, ponta: true }]);
});
});
za.forEach(function (Na) {
Na.bracos = [];
Na.linhas.forEach(function (Pa) {
if (Pa.l.s1 - Pa.s > Pa.tol) Na.bracos.push({ l: Pa.l, sinal: 1, comp: Pa.l.s1 - Pa.s });
if (Pa.s - Pa.l.s0 > Pa.tol) Na.bracos.push({ l: Pa.l, sinal: -1, comp: Pa.s - Pa.l.s0 });
});
var Oa = Na.bracos.length;
Na.tipo = Oa <= 1 ? "ponta" : (Oa === 2 ? (Na.bracos[0].l === Na.bracos[1].l ? "passa" : "canto") : (Oa === 3 ? "T" : "X"));
});
return za;
}
function T(ya, za) {
var Aa = m(ya), Ba = s("pilarLadoMinimoCm", 19), Ca = s("pilarLadoEspecialCm", 14), Da = s("pilarAreaMinimaCm2", 360);
if (Aa >= Ba) return { b: Ba / 100, L: Ba / 100, embutido: true, gamaN: 1.0, regra: "parede ≥ " + Ba + " cm → " + Ba + " × " + Ba };
var Ea = !!za && Aa < Ca, Fa = Ea ? Math.max(s("pilarLadoOpcao12Cm", 12), Aa) : Ca;
var Ga = Math.max(26, Math.ceil(Da / Fa - 1e-9));
return { b: Fa / 100, L: Ga / 100, embutido: Aa >= Fa, b12: Ea, gamaN: Fa >= 19 ? 1.0 : Math.round((1.95 - 0.05 * Fa) * 1000) / 1000,
regra: Aa >= Fa ? "parede de " + Fa + " a " + Ba + " cm → " + Fa + " × " + Ga + " (γn " + l(1.95 - 0.05 * Fa) + " no cálculo)" : "parede < " + Fa + " cm → " + Fa + " × " + Ga + " faceando um lado da parede e SOBRESSAINDO " + l(Fa - Aa) + " cm do outro" };
}
function U(ya, za, Aa) {
var Ba = [];
ya.bracos.forEach(function (La) { if (!Ba.some(function (Ma) { return Ma.l === La.l; })) Ba.push({ l: La.l }); });
Ba.forEach(function (La) {
var Ma = ya.bracos.filter(function (Qa) { return Qa.l === La.l && Qa.sinal > 0; })[0], Na = ya.bracos.filter(function (Qa) { return Qa.l === La.l && Qa.sinal < 0; })[0];
var Oa = ya.linhas.filter(function (Qa) { return Qa.l !== La.l; }).map(function (Qa) { return Qa.l.esp / 2; });
var Pa = Oa.length ? Math.max.apply(null, Oa) : 0;
La.passa = !!(Ma && Na);
La.aNeg = Na ? Na.comp : Pa; La.aPos = Ma ? Ma.comp : Pa;
La.comp = (Ma ? Ma.comp : 0) + (Na ? Na.comp : 0);
});
var Ca = b("ConcViga", "./concviga.js"), Da = null;
if (ya.tipo === "canto" && Ca && Ca.apoioMinimoExtremo) {
var Ea = { I: 1, II: 2, III: 3, IV: 4 }, Fa = Aa && Aa.caa != null ? (Ea[String(Aa.caa)] || g(Aa.caa, 2)) : (Ea[String(s("caaPadrao", "II"))] || 2);
Da = Ca.apoioMinimoExtremo(g(Aa && Aa.fck, s("fckPadraoMPa", 25)), Fa, 10);
}
function Ga(La) {
var Ma = T(La.l.larg, za), Na = ya.linhas.filter(function (Wa) { return Wa.l === La.l; })[0];
if (Da && !Ma.b12 && m(Ma.b) < Math.ceil(Da.cm - 1e-9) && Math.ceil(Da.cm - 1e-9) <= m(La.l.larg)) {
var Oa = Math.ceil(Da.cm - 1e-9), Pa = Math.max(m(Ma.L), Math.ceil(s("pilarAreaMinimaCm2", 360) / Oa - 1e-9));
Ma = { b: Oa / 100, L: Pa / 100, embutido: m(La.l.larg) >= Oa, b12: false, gamaN: Oa >= s("pilarLadoMinimoCm", 19) ? 1.0 : Math.round((1.95 - 0.05 * Oa) * 1000) / 1000,
regra: Ma.regra + " · canto: lado menor " + Oa + " cm para a viga que chega de lado ancorar (apoio mínimo = cobrimento + ℓb,mín, 18.3.2.4.1)" };
}
var Qa = -La.aNeg + Ma.L / 2, Ra = La.aPos - Ma.L / 2, Sa = Qa <= Ra ? Math.min(Math.max(0, Qa), Ra) : (Qa + Ra) / 2;
var Ta = z(ya.p, A(La.l.u, Sa)), Ua = Na.s + Sa;
var Va = R(La.l, Ua - Ma.L / 2, Ua + Ma.L / 2);
ya.linhas.forEach(function (Wa) {
if (Va || Wa.l === La.l) return;
var Xa = B(Wa.l.u, Ta), Ya = Math.abs(B(Wa.l.u, La.l.u)) * Ma.L / 2 + Math.abs(B(Wa.l.u, La.l.n)) * Ma.b / 2;
Va = R(Wa.l, Xa - Ya, Xa + Ya);
});
return { centro: Ta, l: La.l, u: La.l.u, sec: Ma, cabe: Qa <= Ra + 1e-9, conflito: Va };
}
var Ha = Ba.slice().sort(function (La, Ma) { return (Ma.passa ? 1 : 0) - (La.passa ? 1 : 0) || Ma.comp - La.comp; }), Ia = null, Ja, Ka;
for (Ja = 0; Ja < Ha.length; Ja++) {
Ka = Ga(Ha[Ja]);
if (!Ia) Ia = Ka;
if (!Ka.conflito) { Ia = Ka; break; }
}
return Ia;
}
function V(ya, za, Aa, Ba) {
for (var Ca = 0; Ca * 0.05 <= Ba + 1e-9; Ca++) {
var Da = Ca === 0 ? [za] : [za + Ca * 0.05, za - Ca * 0.05];
for (var Ea = 0; Ea < Da.length; Ea++) if (!R(ya, Da[Ea] - Aa / 2, Da[Ea] + Aa / 2) && Da[Ea] - Aa / 2 >= ya.s0 - 0.01 && Da[Ea] + Aa / 2 <= ya.s1 + 0.01) return Da[Ea];
}
return null;
}
function W(ya) { var za = 0; for (var Aa = 0; Aa < ya.length; Aa++) { var Ba = ya[Aa], Ca = ya[(Aa + 1) % ya.length]; za += Ba.x * Ca.z - Ca.x * Ba.z; } return Math.abs(za) / 2; }
function X(ya) { var za = 0, Aa = 0; ya.forEach(function (Ba) { za += Ba.x; Aa += Ba.z; }); return x(za / ya.length, Aa / ya.length); }
function Y(ya, za) {
var Aa = false;
for (var Ba = 0, Ca = za.length - 1; Ba < za.length; Ca = Ba++) { var Da = za[Ba], Ea = za[Ca]; if (((Da.z > ya.z) !== (Ea.z > ya.z)) && (ya.x < (Ea.x - Da.x) * (ya.z - Da.z) / (Ea.z - Da.z) + Da.x)) Aa = !Aa; }
return Aa;
}
function Z(ya, za, Aa) { var Ba = y(Aa, za), Ca = B(Ba, Ba); if (Ca < 1e-12) return D(ya, za); var Da = Math.max(0, Math.min(1, B(y(ya, za), Ba) / Ca)); return D(ya, z(za, A(Ba, Da))); }
function _(ya, za) { var Aa = Infinity; for (var Ba = 0; Ba < za.length; Ba++) Aa = Math.min(Aa, Z(ya, za[Ba], za[(Ba + 1) % za.length])); return Aa; }
function $(ya, za, Aa) {
var Ba = [];
for (var Ca = 0; Ca < ya.length; Ca++) {
var Da = ya[Ca], Ea = ya[(Ca + 1) % ya.length], Fa = B(za, Da) - Aa, Ga = B(za, Ea) - Aa;
if (Fa <= 0) Ba.push(Da);
if ((Fa < 0 && Ga > 0) || (Fa > 0 && Ga < 0)) { var Ha = Fa / (Fa - Ga); Ba.push(z(Da, A(y(Ea, Da), Ha))); }
}
return Ba;
}
function aa(ya) {
return f(ya && ya.caixas).filter(function (za) { return za && za.tipo === "escada" && G(za); }).map(function (za) {
var Aa = g(za.rotY, 0), Ba = x(Math.cos(Aa), -Math.sin(Aa)), Ca = x(Math.sin(Aa), Math.cos(Aa)), Da = g(za.comprimento, 0) / 2, Ea = g(za.espessura, 0) / 2, Fa = x(g(za.cx, 0), g(za.cz, 0));
return { id: String(za.id), yb: g(za.cy, 0) - g(za.altura, 0) / 2, yt: g(za.cy, 0) + g(za.altura, 0) / 2,
P: [z(Fa, z(A(Ba, -Da), A(Ca, -Ea))), z(Fa, z(A(Ba, Da), A(Ca, -Ea))), z(Fa, z(A(Ba, Da), A(Ca, Ea))), z(Fa, z(A(Ba, -Da), A(Ca, Ea)))] };
});
}
function ba(ya, za) {
var Aa = ca(za), Ba = 0.02, Ca = ya.P.slice();
Ca = $(Ca, x(-1, 0), -(Aa.x0 + Ba)); Ca = $(Ca, x(1, 0), Aa.x1 - Ba);
Ca = $(Ca, x(0, -1), -(Aa.z0 + Ba)); Ca = $(Ca, x(0, 1), Aa.z1 - Ba);
if (Ca.length < 3 || W(Ca) < 0.1) return null;
return Ca;
}
function ca(ya) { var za = ya.map(function (Ba) { return Ba.x; }), Aa = ya.map(function (Ba) { return Ba.z; }); return { x0: Math.min.apply(null, za), x1: Math.max.apply(null, za), z0: Math.min.apply(null, Aa), z1: Math.max.apply(null, Aa) }; }
function da(ya, za, Aa, Ba) {
var Ca = s("taxaAcoKgM3", 100), Da = u(Ba > 1 ? "vigaLajeConcretoMulti" : "vigaLajeConcretoTerrea"), Ea = [];
var Fa = " — ESTIMATIVA (" + r + ")";
function Ga(Ja, Ka, La, Ma) { var Na = u(Ja); if (Na && Na.codigo) Ea.push({ codigo: Na.codigo, medida: Ka, fator: La || 1, rotulo: (Ma + Fa).slice(0, 80) }); }
if (ya === "pilar") { Ga("pilarConcreto", "volume", 1, "Concreto C25 do pilar"); Ga("formaPilar", "areaForma", 1, "Fôrma do pilar"); Ga("acoPilarViga", "kgPorM3", Ca, "Aço " + Ca + " kg/m³ (taxa)"); }
else if (ya === "viga") { if (Da) Ea.push({ codigo: Da.codigo, medida: "volume", fator: 1, rotulo: ("Concreto C25 da viga" + Fa).slice(0, 80) }); Ga("formaViga", "areaForma", 1, "Fôrma da viga"); Ga("acoPilarViga", "kgPorM3", Ca, "Aço " + Ca + " kg/m³ (taxa)"); }
else if (ya === "laje" && za === "trelicada") {
var Ha = u("trelicada"), Ia = Ha && Ha[String(Aa)];
if (Ia) Ea.push({ codigo: Ia.codigo, medida: "area", fator: 1, rotulo: ("Laje treliçada h " + Aa + " cm" + Fa).slice(0, 80) });
} else if (ya === "laje") { if (Da) Ea.push({ codigo: Da.codigo, medida: "volume", fator: 1, rotulo: ("Concreto C25 da laje" + Fa).slice(0, 80) }); Ga("formaLaje", "area", 1, "Fôrma da laje"); Ga("acoLaje", "kgPorM3", Ca, "Aço " + Ca + " kg/m³ (taxa)"); }
return Ea;
}
var ea = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function fa(ya) { return ya < 26 ? ea.charAt(ya) : fa(Math.floor(ya / 26) - 1) + ea.charAt(ya % 26); }
function ga(ya, za) {
var Aa = ya.slice().sort(function (Ca, Da) { return Ca.v - Da.v; }), Ba = [];
Aa.forEach(function (Ca) { var Da = Ba[Ba.length - 1]; if (Da && Ca.v - Da.ini <= za + 1e-9) Da.itens.push(Ca); else Ba.push({ ini: Ca.v, itens: [Ca] }); });
Ba.forEach(function (Ca) {
Ca.pos = i(Ca.itens.reduce(function (Da, Ea) { return Da + Ea.v; }, 0) / Ca.itens.length);
Ca.s0 = Math.min.apply(null, Ca.itens.map(function (Da) { return Da.s0; })); Ca.s1 = Math.max.apply(null, Ca.itens.map(function (Da) { return Da.s1; }));
Ca.paredes = Ca.itens.map(function (Da) { return Da.id; });
});
return Ba;
}
function ha(ya, za) {
za = za == null ? 0.05 : za;
var Aa = [], Ba = [], Ca = [];
f(ya).forEach(function (Fa) {
var Ga = y(Fa.b, Fa.a), Ha = C(Ga); if (!(Ha > 0.05)) return;
if (Math.abs(Ga.z) / Ha < 0.01) Aa.push({ v: (Fa.a.z + Fa.b.z) / 2, id: Fa.id, s0: Math.min(Fa.a.x, Fa.b.x), s1: Math.max(Fa.a.x, Fa.b.x) });
else if (Math.abs(Ga.x) / Ha < 0.01) Ba.push({ v: (Fa.a.x + Fa.b.x) / 2, id: Fa.id, s0: Math.min(Fa.a.z, Fa.b.z), s1: Math.max(Fa.a.z, Fa.b.z) });
else Ca.push(String(Fa.id));
});
var Da = ga(Aa, za).map(function (Fa, Ga) { return { nome: fa(Ga), z: Fa.pos, de: i(Fa.s0), ate: i(Fa.s1), paredes: Fa.paredes, n: Fa.itens.length }; });
var Ea = ga(Ba, za).map(function (Fa, Ga) { return { nome: String(Ga + 1), x: Fa.pos, de: i(Fa.s0), ate: i(Fa.s1), paredes: Fa.paredes, n: Fa.itens.length }; });
return { horizontais: Da, verticais: Ea, inclinadas: Ca, tolAgrupar: za };
}
function ia(ya, za, Aa, Ba) {
if (Ba == null) Ba = Aa;
function Ca(Ga, Ha, Ia) { var Ja = null; Ga.forEach(function (Ka) { var La = Math.abs(Ka[Ha] - za[Ha]); if (La <= Ia + 0.005 && (!Ja || La < Ja.d)) Ja = { e: Ka, d: La }; }); return Ja; }
function Da(Ga, Ha) { var Ia = null; Ga.forEach(function (Ja) { var Ka = Math.abs(Ja[Ha] - za[Ha]); if (!Ia || Ka < Ia.d) Ia = { e: Ja, d: Ka }; }); return Ia ? Ia.e.nome + (za[Ha] >= Ia.e[Ha] ? " + " : " − ") + l(Ia.d) + " m" : "?"; }
var Ea = Ca(ya.horizontais, "z", Ba), Fa = Ca(ya.verticais, "x", Aa);
return { h: Ea ? Ea.e.nome : null, v: Fa ? Fa.e.nome : null, texto: (Ea ? Ea.e.nome : Da(ya.horizontais, "z")) + " / " + (Fa ? Fa.e.nome : Da(ya.verticais, "x")), presoH: !!Ea, presoV: !!Fa };
}
function ja(ya) { var za = g(ya.rotY, 0); return { o: x(g(ya.cx, 0), g(ya.cz, 0)), ux: x(Math.cos(za), -Math.sin(za)), uz: x(Math.sin(za), Math.cos(za)), a: g(ya.comprimento, 0) / 2, b: g(ya.espessura, 0) / 2 }; }
function ka(ya, za) {
var Aa = y(za.b, za.a), Ba = C(Aa), Ca = A(Aa, 1 / Ba), Da = x(-Ca.z, Ca.x), Ea = y(ya.o, A(z(za.a, za.b), 0.5));
return { t: B(Ea, Ca), off: Math.abs(B(Ea, Da)), h: Math.abs(B(Ca, ya.ux)) * ya.a + Math.abs(B(Ca, ya.uz)) * ya.b, hn: Math.abs(B(Da, ya.ux)) * ya.a + Math.abs(B(Da, ya.uz)) * ya.b, L: Ba, u: Ca, n: Da };
}
function la(ya, za) { return Math.abs(B(za, ya.ux)) * ya.a + Math.abs(B(za, ya.uz)) * ya.b; }
function ma(ya) { var za = g(ya.rotY, 0), Aa = x(Math.cos(za), -Math.sin(za)), Ba = x(g(ya.cx, 0), g(ya.cz, 0)), Ca = g(ya.comprimento, 0) / 2; return { u: Aa, p0: y(Ba, A(Aa, Ca)), p1: z(Ba, A(Aa, Ca)) }; }
function na(ya, za, Aa, Ba, Ca) {
var Da = [], Ea = [], Fa = !!Ca.permitirPilar12, Ga = (Fa ? s("pilarLadoOpcao12Cm", 12) : s("pilarLadoEspecialCm", 14)) / 100, Ha = s("pilarAreaMinimaCm2", 360);
function Ia(Ma, Na, Oa) { Da.push({ id: Ma, nivel: "bloqueio", texto: Na, pecas: Oa || [] }); }
var Ja = za.filter(function (Ma) { return Ma.conc && Ma.conc.papel === "pilar"; }), Ka = za.filter(function (Ma) { return Ma.conc && Ma.conc.papel === "viga"; });
Ja.forEach(function (Ma) {
var Na = ya[Ma.conc.pav], Oa = ja(Ma), Pa = Ma.marca + " (" + Ma.conc.pavNome + ")", Qa = 2 * Oa.b, Ra = 2 * Oa.a;
if (Math.min(Qa, Ra) < Ga - 0.0005 || Math.min(Qa, Ra) * Math.max(Qa, Ra) * 10000 < Ha - 0.5) Ia("S1-06", "Pilar " + Pa + " com " + m(Math.min(Qa, Ra)) + " × " + m(Math.max(Qa, Ra)) + ": abaixo do mínimo (lado " + m(Ga) + " cm" + (Fa ? ", opção 12 cm do projeto ligada" : "") + " e " + Ha + " cm²).", [Ma.id]);
var Sa = null, Ta = [];
Na.paredes.forEach(function (Ua) {
var Va = ka(Oa, Ua);
if (Va.off - Va.hn < Ua.esp / 2 - 1e-6 && Math.abs(Va.t) - Va.h < Va.L / 2 + 0.2) Ta.push({ w: Ua, q: Va });
var Wa = Math.max(0, Qa - Ua.esp);
if (Math.abs(Va.t) + Va.h <= Va.L / 2 + 0.2 && Va.off + Va.hn <= Ua.esp / 2 + Wa + 0.011) Sa = Sa || Ua;
});
if (!Sa) Ia("S1-01", "Pilar " + Pa + " fora da parede: nenhuma parede do pavimento o contém (face a face).", [Ma.id]);
Ta.forEach(function (Ua) {
var Va = Aa[Ua.w.id]; if (!Va) return;
f(Va.aceitos).forEach(function (Wa) { if (Ua.q.t + Ua.q.h > Wa.x0 + 0.005 && Ua.q.t - Ua.q.h < Wa.x1 - 0.005) Ia("S1-02", "Pilar " + Pa + " cai no vão " + Wa.id + " (parede " + Ua.w.id + "): desloque até o batente.", [Ma.id]); });
});
});
var La = {};
Ja.forEach(function (Ma) { (La[Ma.marca] = La[Ma.marca] || []).push(Ma); });
Object.keys(La).forEach(function (Ma) {
var Na = La[Ma].slice().sort(function (Pa, Qa) { return Pa.conc.pav - Qa.conc.pav; }), Oa = Na[0];
Na.forEach(function (Pa) {
var Qa = D(x(Pa.conc.px, Pa.conc.pz), x(Oa.conc.px, Oa.conc.pz));
if (Qa > 0.06) Ia("S1-03", "Prumada desalinhada: o pilar " + Ma + " do " + Pa.conc.pavNome + " está " + m(Qa) + " cm fora do prumo do " + Oa.conc.pavNome + ".", [Pa.id]);
});
});
Ja.forEach(function (Ma) {
if (Ma.conc.pav < 1) return;
var Na = Ja.some(function (Oa) { return Oa.conc.pav === Ma.conc.pav - 1 && D(x(Oa.conc.px, Oa.conc.pz), x(Ma.conc.px, Ma.conc.pz)) <= 0.06; });
if (!Na) Ia("S1-03", "Prumada desalinhada: o pilar " + Ma.marca + " do " + Ma.conc.pavNome + " não tem pilar embaixo (transição) — alinhe ao de baixo.", [Ma.id]);
});
Ja.forEach(function (Ma) {
if (Ma.conc.pav + 1 >= ya.length) return;
var Na = Ja.some(function (Oa) { return Oa.conc.pav === Ma.conc.pav + 1 && D(x(Oa.conc.px, Oa.conc.pz), x(Ma.conc.px, Ma.conc.pz)) <= 0.06; });
if (!Na) Ea.push({ id: "S1-A1", nivel: "aviso", texto: "Pilar " + Ma.marca + " termina no " + Ma.conc.pavNome + ": a arquitetura de cima não tem parede sobre ele.", pecas: [Ma.id] });
});
Ka.forEach(function (Ma) {
var Na = ma(Ma), Oa = (Ma.marca || Ma.id) + " (" + Ma.conc.pavNome + ")", Pa = !!Ma.conc.balanco;
[[Na.p0, "início"], [Na.p1, "fim"]].forEach(function (Qa) {
var Ra = Ja.some(function (Ta) { if (Ta.conc.pav !== Ma.conc.pav) return false; var Ua = ja(Ta), Va = y(Qa[0], Ua.o); return D(Qa[0], Ua.o) <= Math.max(Ua.a, Ua.b) + 0.1 || (Math.abs(B(Va, Ua.ux)) <= Ua.a + 0.1 && Math.abs(B(Va, Ua.uz)) <= Ua.b + 0.1); });
var Sa = Ka.some(function (Ta) { if (Ta === Ma || Ta.conc.pav !== Ma.conc.pav || !!Ta.conc.baldrame !== !!Ma.conc.baldrame) return false; var Ua = ma(Ta); return Z(Qa[0], Ua.p0, Ua.p1) <= g(Ta.espessura, 0.14) / 2 + 0.1; });
if (Ra || Sa) return;
if (Pa && Ma.conc.pontaLivre === Qa[1]) return;
Ia("S1-04", "Viga " + Oa + " sem apoio no " + Qa[1] + ": nem pilar nem outra viga.", [Ma.id]);
});
});
[["horizontais", "z"], ["verticais", "x"]].forEach(function (Ma) {
var Na = Ba[Ma[0]];
for (var Oa = 0; Oa + 1 < Na.length; Oa++) { var Pa = Na[Oa + 1][Ma[1]] - Na[Oa][Ma[1]]; if (Pa < 0.30 - 1e-9) Ia("S1-05", "Eixos " + Na[Oa].nome + " e " + Na[Oa + 1].nome + " a " + m(Pa) + " cm (mínimo 30 cm): junte as paredes ou corrija o desenho.", Na[Oa].paredes.concat(Na[Oa + 1].paredes)); }
});
Ba.inclinadas.forEach(function (Ma) { Ea.push({ id: "S1-A2", nivel: "aviso", texto: "Parede " + Ma + " inclinada: sem eixo na grade (lance o pilar e a viga à mão).", pecas: [Ma] }); });
return { bloqueia: Da.length > 0, bloqueios: Da, avisos: Ea, regras: ["S1-01 pilar fora da parede", "S1-02 pilar em vão", "S1-03 prumada", "S1-04 viga sem apoio", "S1-05 eixos < 30 cm", "S1-06 seção mínima"] };
}
function oa(ya, za, Aa) {
var Ba = ha(Aa.usadas, 0.05), Ca = za.filter(function (Ma) { return Ma.conc.papel === "pilar"; }), Da = za.filter(function (Ma) { return Ma.conc.papel === "viga"; });
var Ea = Ca.map(function (Ma) {
var Na = ja(Ma), Oa = ia(Ba, Na.o, Math.abs(Na.ux.x) * Na.a + Math.abs(Na.uz.x) * Na.b, Math.abs(Na.ux.z) * Na.a + Math.abs(Na.uz.z) * Na.b), Pa = m(Ma.espessura), Qa = m(Ma.comprimento), Ra = j(g(Ma.cy, 0) - g(Ma.altura, 0) / 2), Sa = j(g(Ma.cy, 0) + g(Ma.altura, 0) / 2);
return { id: Ma.id, marca: Ma.marca, pavimento: Ma.conc.pavNome, pav: Ma.conc.pav, eixos: Oa.texto, eixoH: Oa.h, eixoV: Oa.v, x: j(g(Ma.cx, 0)), y: j(g(Ma.cz, 0)), secao: Pa + " × " + Qa, b: Pa, L: Qa, base: Ra, topo: Sa,
nivelBase: ya[Ma.conc.pav].nivelBase, nivelTopo: ya[Ma.conc.pav].nivelTopo, apoio: Ma.conc.pav === 0 ? "fundação / baldrame (a dimensionar: sem sondagem SPT)" : "pilar do pavimento de baixo",
sobraCm: Ma.conc.sobraCm || 0, tipoNo: Ma.conc.tipoNo };
});
var Fa = {}; Ea.forEach(function (Ma) { Fa[Ma.id] = Ma.eixos; });
Ea.sort(function (Ma, Na) { return Ma.pav - Na.pav || String(Ma.eixoH || "~").localeCompare(String(Na.eixoH || "~")) || Ma.x - Na.x; });
function Ga(Ma, Na) { var Oa = null; Ca.forEach(function (Pa) { if (Pa.conc.pav !== Ma.conc.pav) return; var Qa = D(Na, x(Pa.conc.px, Pa.conc.pz)); if (Qa <= 0.45 && (!Oa || Qa < Oa.d)) Oa = { q: Pa, d: Qa }; }); return Oa && Oa.q; }
var Ha = Da.map(function (Ma) {
var Na = ma(Ma), Oa = g(Ma.altura, 0), Pa = j(g(Ma.topoViga, g(Ma.cy, 0) + Oa / 2)), Qa = Na.p0, Ra = Na.p1, Sa = Na.u;
var Ta = Ga(Ma, Qa), Ua = Ga(Ma, Ra), Va = Ta ? z(Qa, A(Sa, la(ja(Ta), Sa))) : Qa, Wa = Ua ? y(Ra, A(Sa, la(ja(Ua), Sa))) : Ra;
return { id: Ma.id, marca: Ma.marca, pavimento: Ma.conc.pavNome, pav: Ma.conc.pav, papel: Ma.conc.balanco ? "balanço" : (Ma.conc.baldrame ? "baldrame" : "viga"),
inicio: { x: j(Va.x), y: j(Va.z), eixo: Ta ? Fa[Ta.id] : ia(Ba, Qa, 0.05).texto, apoio: Ta ? Ta.marca : (Ma.conc.balanco && Ma.conc.pontaLivre === "início" ? "livre (balanço)" : "viga") },
fim: { x: j(Wa.x), y: j(Wa.z), eixo: Ua ? Fa[Ua.id] : ia(Ba, Ra, 0.05).texto, apoio: Ua ? Ua.marca : (Ma.conc.balanco && Ma.conc.pontaLivre === "fim" ? "livre (balanço)" : "viga") },
vaoEixo: j(C(y(Ra, Qa))), vaoLivre: j(C(y(Wa, Va))), topo: Pa, fundo: j(Pa - Oa), secao: m(g(Ma.espessura, 0)) + " × " + m(Oa), b: m(g(Ma.espessura, 0)), h: m(Oa) };
});
var Ia = { baldrame: 0, viga: 1, "balanço": 2 };
Ha.sort(function (Ma, Na) { return Ma.pav - Na.pav || Ia[Ma.papel] - Ia[Na.papel] || String(Ma.marca).localeCompare(String(Na.marca), "pt", { numeric: true }); });
var Ja = Da.filter(function (Ma) { return Ma.conc.baldrame; }), Ka = [];
var La = Ja.length ? Math.max.apply(null, Ja.map(function (Ma) { return g(Ma.altura, 0); })) : null;
Ka.push({ tipo: "baldrame", nome: "Baldrame (topo)", cota: j(ya[0].yb), fundo: La != null ? j(ya[0].yb - La) : null, nivelId: ya[0].nivelBase, nota: La != null ? "viga baldrame lançada: topo na base das paredes" : "baldrame não lançado (opc.baldrame); a cota é a base das paredes" });
ya.forEach(function (Ma, Na) {
Ka.push({ tipo: Na === 0 ? "terreo" : "piso", nome: Ma.nome, cota: j(Ma.yb), nivelId: Ma.nivelBase });
Ka.push({ tipo: Ma.ultimo ? "cobertura" : "respaldo", nome: Ma.ultimo ? "Cobertura (respaldo do último pavimento)" : "Respaldo — " + Ma.nome, cota: j(Ma.topo), nivelId: Ma.nivelTopo, nota: Ma.ultimo ? "topo da cinta/laje; o telhado é do projeto de cobertura" : "topo das vigas e da laje" });
});
return { eixos: Ba, niveis: Ka, locacao: Ea, vigas: Ha };
}
function pa(ya, za) {
za = za || {};
if (!ya) return { ok: false, motivo: "Sem modelo aberto." };
var Aa = M(ya, za);
if (!Aa.usadas.length) return { ok: false, motivo: "Nenhuma parede para a grade de eixos." };
var Ba = N(Aa.usadas, za.niveis), Ca = f(ya.caixas).filter(function (Ea) { return v(Ea) && Ea.conc && Ba[Ea.conc.pav]; });
if (!Ca.length) return { ok: false, motivo: "Não há estrutura pré-lançada no modelo." };
var Da = oa(Ba, Ca, Aa);
return { ok: true, eixos: Da.eixos, niveis: Da.niveis, locacao: Da.locacao, tabelaVigas: Da.vigas,
pavimentos: Ba.map(function (Ea) { return { idx: Ea.idx, nome: Ea.nome, base: Ea.yb, topo: Ea.topo, nivelBase: Ea.nivelBase, nivelTopo: Ea.nivelTopo, paredes: f(Ea.paredes).length, linhas: f(Ea.linhas).length }; }) };
}
function qa(ya, za) {
za = za || {};
var Aa = d(), Ba = e(), Ca = c();
if (!Aa || !Ba) return { ok: false, motivo: "O modelador (js/bimarq.js) não carregou." };
if (!Ca) return { ok: false, motivo: "Os critérios do concreto (js/concdados.js) não carregaram." };
if (!ya) return { ok: false, motivo: "Sem modelo aberto." };
var Da = [], Ea = [], Fa = [];
var Ga = g(za.vaoMax, s("vaoEconomicoMaxM", 5.5)), Ha = s("vigaAlturaMinimaCm", 25) / 100, Ia = za.permitirPilar12 === true;
var Ja = M(ya, za);
if (!Ja.usadas.length) return { ok: false, motivo: "Nenhuma parede para apoiar a estrutura" + (Ja.ignoradas.length ? " (" + Ja.ignoradas.length + " ignorada(s): " + Ja.ignoradas[0].motivo + ")" : "") + ". Lance as paredes da arquitetura antes." };
var Ka = typeof za.avaliarFam === "function" ? Ba.vaosDasParedes(ya, za.avaliarFam) : {};
if (typeof za.avaliarFam !== "function") Da.push("Sem o catálogo das famílias: as portas e janelas NÃO foram conferidas (pilar e verga).");
var La = N(Ja.usadas, za.niveis);
function Ma(Hb) { return !!Hb.ultimo && La.length > 1; }
if (La.length > 4) Da.push("Mais de 4 pavimentos: fora do pré-lançamento automático (ESCALAR o engenheiro — 6118 15.5.2).");
var Na = za.forcar ? { editados: [], apagados: [] } : K(za.ops);
var Oa = {}, Pa = {};
Na.editados.forEach(function (Hb) { Oa[Hb] = 1; }); Na.apagados.forEach(function (Hb) { Pa[Hb] = 1; });
var Qa = null; if (Array.isArray(za.ops)) { Qa = {}; K(za.ops).nossas.forEach(function (Hb) { Qa[Hb] = 1; }); }
var Ra = f(ya.caixas).filter(function (Hb) { return v(Hb) && (!Qa || Qa[String(Hb.id)]); }), Sa = Ra.filter(function (Hb) { return !Oa[String(Hb.id)]; });
var Ta = {}; Sa.forEach(function (Hb) { Ta[String(Hb.id)] = 1; });
var Ua = f(ya.caixas).filter(function (Hb) { return F(Hb) && G(Hb) && !Ta[String(Hb.id)]; });
var Va = I(ya, za);
Ua = Ua.concat(Va.pecas);
var Wa = {};
f(ya.caixas).forEach(function (Hb) { if (Hb && Hb.marca && !Ta[String(Hb.id)] && (F(Hb) || v(Hb))) Wa[String(Hb.marca)] = 1; });
Ua.forEach(function (Hb) { if (Hb && Hb.marca) Wa[String(Hb.marca)] = 1; });
function Xa(Hb, Ib) { var Jb = Ib || 0, Kb; do { Jb++; Kb = Hb(Jb); } while (Wa[Kb]); Wa[Kb] = 1; return { m: Kb, k: Jb }; }
if (Va.pecas.length) Da.push("Estrutura já modelada (aço, madeira ou família): " + Va.pecas.length + " peça(s) — o pré-lançamento não lança outra no lugar delas (sem cobrar em dobro); confira a ligação.");
if (Va.semGeometria.length) Da.push("Família estrutural sem geometria lida (" + Va.semGeometria.join(", ") + "): só a posição foi considerada — confira se não há viga/laje em dobro.");
var Ya = [], Za = [], _a = [];
La.forEach(function (Hb) {
Hb.linhas = O(Hb, Ka);
Hb.nos = S(Hb.linhas);
Hb.pilares = [];
Hb.linhas.forEach(function (Ib) {
if (Ib.paredes.some(function (Jb) { return Jb.nucleoAssumido; })) Ib.espAssumida = true;
});
Hb.nos.forEach(function (Ib) {
if (Ib.tipo === "passa") return;
if (Ib.tipo === "ponta") {
var Jb = Ib.linhas[0].l;
if (Jb.comprimento < s("trechoCurtoSemVigaM", 1.0)) { Jb.semViga = true; return; }
}
var Kb = U(Ib, Ia, { fck: za.fck, caa: za.caa }); if (!Kb) return;
Hb.pilares.push({ p: Kb.centro, u: Kb.u, l: Kb.l, sec: Kb.sec, tipoNo: Ib.tipo, cabe: Kb.cabe, conflito: Kb.conflito ? Kb.conflito.id : null,
yb: Math.min.apply(null, Ib.linhas.map(function (Lb) { return Lb.l.yb; })),
regras: [Ib.tipo === "ponta" ? "pilarPontaLivre" : "pilarNosEncontros", "pilarEmbutido"] });
});
Hb.linhas.forEach(function (Ib) { if (Ib.comprimento < s("trechoCurtoSemVigaM", 1.0) && !Hb.pilares.some(function (Jb) { return Q(Ib, Jb.p); })) Ib.semViga = true; });
});
function $a(Hb, Ib, Jb) { return Hb.pilares.filter(function (Kb) { return D(Kb.p, Ib) < (Jb || 0.06); })[0] || null; }
function ab(Hb, Ib) { return Hb.linhas.filter(function (Jb) { return !Jb.semViga && Q(Jb, Ib) && !R(Jb, B(Jb.u, Ib) - 0.1, B(Jb.u, Ib) + 0.1); })[0] || null; }
function bb() {
for (var Hb = La.length - 1; Hb >= 1; Hb--) {
La[Hb].pilares.forEach(function (Jb) {
if ($a(La[Hb - 1], Jb.p)) return;
var Kb = ab(La[Hb - 1], Jb.p);
if (Kb) La[Hb - 1].pilares.push({ p: Jb.p, u: Jb.u, l: Kb, yb: Kb.yb, sec: T(Kb.larg, Ia), tipoNo: "prumo", cabe: true, conflito: null, regras: ["pilarPrumo", "pilarEmbutido"] });
else if (!Jb.transicao) { Jb.transicao = true; Da.push("Pilar do " + La[Hb].nome + " sem parede embaixo: nasce em viga (TRANSIÇÃO) — ESCALAR o engenheiro."); }
});
}
for (var Ib = 0; Ib + 1 < La.length; Ib++) {
La[Ib].pilares.forEach(function (Jb) {
if ($a(La[Ib + 1], Jb.p)) return;
var Kb = ab(La[Ib + 1], Jb.p);
if (Kb) La[Ib + 1].pilares.push({ p: Jb.p, u: Jb.u, l: Kb, yb: Kb.yb, sec: T(Kb.larg, Ia), tipoNo: "prumo", cabe: true, conflito: null, regras: ["pilarPrumo", "pilarEmbutido"] });
});
}
}
bb();
function cb() { La.forEach(function (Hb) {
Hb.linhas.forEach(function (Ib) {
if (Ib.semViga) return;
var Jb = Hb.pilares.filter(function (Tb) { return Q(Ib, Tb.p); }).map(function (Tb) { return B(Ib.u, Tb.p); }).sort(function (Tb, Ub) { return Tb - Ub; });
for (var Kb = 0; Kb + 1 < Jb.length; Kb++) {
var Lb = Jb[Kb + 1] - Jb[Kb]; if (Lb <= Ga + 1e-9) continue;
var Mb = Math.ceil(Lb / Ga - 1e-9), Nb = T(Ib.larg, Ia);
for (var Ob = 1; Ob < Mb; Ob++) {
var Pb = Jb[Kb] + Lb * Ob / Mb, Qb = Math.max(0.3, Lb / Mb / 2 - 0.4), Rb = db(Hb, Ib, Pb, Qb), Sb = Rb != null && !R(Ib, Rb - Nb.L / 2, Rb + Nb.L / 2) ? Rb : V(Ib, Pb, Nb.L, Qb);
if (Sb == null) { Da.push("Vão de " + l(Lb) + " m numa parede do " + Hb.nome + " sem lugar livre de porta/janela para o pilar intermediário: conferir."); continue; }
Hb.pilares.push({ p: P(Ib, Sb), u: Ib.u, l: Ib, yb: Ib.yb, sec: Nb, tipoNo: "intermediario", cabe: true, conflito: null, regras: ["vaoEconomicoMaxM", "pilarEmbutido"] });
}
}
});
}); }
function db(Hb, Ib, Jb, Kb) {
var Lb = null;
La.forEach(function (Mb) { if (Mb === Hb) return; Mb.pilares.forEach(function (Nb) { if (!Q(Ib, Nb.p)) return; var Ob = B(Ib.u, Nb.p); if (Math.abs(Ob - Jb) <= Kb && (Lb == null || Math.abs(Ob - Jb) < Math.abs(Lb - Jb))) Lb = Ob; }); });
return Lb;
}
cb();
bb();
La.forEach(function (Hb) {
Hb.manuaisPil = Ua.filter(function (Ib) {
if (Ib.tipo !== "pilar") return false;
var Jb = g(Ib.cy, 0) - g(Ib.altura, 0) / 2, Kb = g(Ib.cy, 0) + g(Ib.altura, 0) / 2;
return Jb < Hb.topo - 0.1 && Kb > Hb.yb + 0.1;
});
Hb.pilares = Hb.pilares.filter(function (Ib) {
var Jb = Hb.manuaisPil.filter(function (Kb) { return D(x(Kb.cx, Kb.cz), Ib.p) < 0.4; })[0];
if (Jb) { Ib.substituidoPor = Jb.id; return false; }
return true;
});
});
var eb = {}; Ja.ignoradas.forEach(function (Hb) { eb[String(Hb.id)] = Hb.motivo; });
var fb = za.tipoLaje === "macica" || za.tipoLaje === "trelicada" ? za.tipoLaje : "auto";
function gb(Hb) { return f(Hb && Hb.ambientes).filter(function (Ib) { return Ib && Ib.calc && Ib.calc.estado === "delimitado" && f(Ib.calc.contorno).length >= 3; }); }
function hb(Hb) { La.forEach(function (Ib) {
Ib.lajes = [];
var Jb = {}; Ib.paredes.forEach(function (Mb) { Jb[Mb.id] = Mb; });
var Kb = Hb.filter(function (Mb) {
var Nb = f(Mb.calc.lados).filter(function (Rb) { return Rb.fonte && Rb.fonte.tipo === "parede"; }).map(function (Rb) { return String(Rb.fonte.id); });
var Ob = Nb.filter(function (Rb) { return Jb[Rb]; }).length, Pb = Nb.filter(function (Rb) { return !Jb[Rb] && La.some(function (Sb) { return Sb !== Ib && Sb.paredes.some(function (Tb) { return Tb.id === Rb; }); }); }).length;
if (Ob || Pb) return Ob >= Pb && Ob > 0;
var Qb = g(Mb.calc.base, 0); return Qb > Ib.yb - 0.1 && Qb < Ib.ybMax + 0.1;
});
var Lb = {};
Kb.forEach(function (Mb) { f(Mb.calc.lados).forEach(function (Nb) { if (Nb.fonte && Nb.fonte.tipo === "separador") { var Ob = Lb[Nb.fonte.id] = Lb[Nb.fonte.id] || []; if (Ob.indexOf(Mb.id) < 0) Ob.push(Mb.id); } }); });
Kb.forEach(function (Mb) { Mb._P = Mb.calc.contorno.map(function (Nb) { return x(g(Nb.x, 0), g(Nb.z, 0)); }); Mb._bx = ca(Mb._P); });
Kb.forEach(function (Mb) {
var Nb = f(Mb.calc.lados), Ob = Nb.filter(function (pc) { return pc.fonte && pc.fonte.tipo === "parede"; });
var Pb = Ob.length && Ob.every(function (pc) { return eb[String(pc.fonte.id)] && !Jb[String(pc.fonte.id)]; });
if (Pb) { Ib.lajes.push({ amb: Mb, pulada: "ambiente da construção existente (reforma)" }); return; }
var Qb = X(Mb._P);
var Rb = Ua.filter(function (pc) {
if (pc.tipo !== "laje") return false;
var qc = g(pc.cy, 0) + g(pc.altura, 0) / 2; if (Math.abs(qc - Ib.topo) > 0.16) return false;
if (f(pc.contorno).length >= 3) return Y(Qb, pc.contorno.map(function (rc) { return x(rc.x, rc.z); }));
return Math.abs(Qb.x - pc.cx) <= g(pc.comprimento, 0) / 2 && Math.abs(Qb.z - pc.cz) <= g(pc.espessura, 0) / 2;
})[0];
if (Rb) { Ib.lajes.push({ amb: Mb, pulada: "laje já lançada (" + Rb.id + ")", existente: Rb.id }); return; }
var Sb = Ob.length ? Ob.reduce(function (pc, qc) { var rc = Jb[String(qc.fonte.id)]; return pc + (rc ? rc.esp : 0.15); }, 0) / Ob.length : 0.15;
var Tb = Mb._bx, Ub = Tb.x1 - Tb.x0 + Sb, Vb = Tb.z1 - Tb.z0 + Sb, Wb = Math.min(Ub, Vb), Xb = Math.max(Ub, Vb);
var Yb = {}; Kb.forEach(function (pc) { if (pc !== Mb) f(pc.calc.lados).forEach(function (qc) { if (qc.fonte && qc.fonte.tipo === "parede" && qc.fonte.face !== "ponta") (Yb[String(qc.fonte.id)] = Yb[String(qc.fonte.id)] || {})[qc.fonte.face] = 1; }); });
var Zb = {}, _b = [];
Nb.forEach(function (pc) {
if (!pc.fonte) return;
var qc = false;
if (pc.fonte.tipo === "separador") { qc = true; (Lb[pc.fonte.id] || []).forEach(function (vc) { if (vc !== Mb.id && _b.indexOf(vc) < 0) _b.push(vc); }); }
else if (pc.fonte.tipo === "parede" && pc.fonte.face !== "ponta" && Jb[String(pc.fonte.id)]) { var rc = Yb[String(pc.fonte.id)]; qc = !!(rc && Object.keys(rc).some(function (vc) { return vc !== pc.fonte.face; })); }
if (!qc) return;
var sc = (pc.x0 + pc.x1) / 2, tc = (pc.z0 + pc.z1) / 2, uc = Math.abs(pc.x1 - pc.x0) >= Math.abs(pc.z1 - pc.z0);
Zb[uc ? (tc < Qb.z ? "N" : "S") : (sc < Qb.x ? "O" : "L")] = 1;
});
var $b = Object.keys(Zb).length, ac = Ob.filter(function (pc) { return /^existente/.test(eb[String(pc.fonte.id)] || ""); }).map(function (pc) { return String(pc.fonte.id); });
var bc = Nb.filter(function (pc) {
var qc = Math.sqrt(Math.pow(g(pc.x1, 0) - g(pc.x0, 0), 2) + Math.pow(g(pc.z1, 0) - g(pc.z0, 0), 2)); if (!(qc >= 0.2)) return false;
var rc = pc.fonte; if (!rc) return true;
if (rc.tipo === "separador") return (Lb[rc.id] || []).length < 2;
if (rc.tipo === "parede") { var sc = eb[String(rc.id)]; return !!sc && !Jb[String(rc.id)] && !/^existente/.test(sc); }
return false;
});
var cc = bc.map(function (pc) { return l(Math.sqrt(Math.pow(g(pc.x1, 0) - g(pc.x0, 0), 2) + Math.pow(g(pc.z1, 0) - g(pc.z0, 0), 2))) + " m"; });
var dc = cc.length > 0;
var ec = dc ? "macica" : (fb === "auto" ? (Wb <= s("lajeMacicaVaoMaxM", 5.0) + 1e-9 ? "macica" : "trelicada") : fb);
var fc, gc = [], hc = [];
if (dc) hc.push("BALANÇO: " + cc.length + " borda(s) livre(s) (" + cc.join(", ") + ") — maciça com o mínimo de " + s("lajeMinBalancoCm", 10) + " cm (" + t("lajeMinBalancoCm") + ") e γn; ESCALAR o engenheiro");
if (dc && fb === "trelicada") hc.push("treliçada pedida, mas a laje é em balanço: vai maciça (a treliçada da NBR 14859-1 é biapoiada)");
if (ec === "macica") {
var ic = Math.min(Wb, 0.7 * Xb), jc = (2.5 - 0.1 * $b) * ic, kc = dc ? s("lajeMinBalancoCm", 10) : (Ma(Ib) ? s("lajeMinCoberturaCm", 7) : s("lajeMinPisoCm", 8));
fc = Math.max(kc, Math.round(jc + 2.5));
gc.push("lajeAlturaFormula", dc ? "lajeMinBalancoCm" : (Ma(Ib) ? "lajeMinCoberturaCm" : "lajeMinPisoCm"));
if (Wb > s("lajeMacicaVaoMaxM", 5.0) + 1e-9) hc.push("maciça com vão de " + l(Wb) + " m (acima de 5,0 m)");
} else {
var lc = s("trelicadaAlturasCm", [12, 16, 20, 25]), mc = Math.max(12, Wb * 100 / s("trelicadaHPorVao", 25));
fc = lc.filter(function (pc) { return pc >= mc - 1e-9; })[0] || lc[lc.length - 1];
gc.push("trelicadaAlturasCm", "trelicadaHPorVao");
if (fc < mc - 1e-9) hc.push("treliçada: a regra h ≥ lx/25 pede " + Math.ceil(mc) + " cm e a maior altura da NBR 14859-1 Tabela 1 é " + fc + " cm — ESCALAR o engenheiro / tabela do fabricante");
if (Wb > s("trelicadaEnsaioVaoM", 6.0) + 1e-9) hc.push("treliçada com vão de " + l(Wb) + " m: ensaio do conjunto (NBR 14859-1:2002 6.3.1)");
}
if (Wb > s("vaoEscalarM", 8.0)) hc.push("vão de " + l(Wb) + " m: ESCALAR o engenheiro");
if (_b.length) hc.push("contínua com " + _b.join(", ") + " pelo separador (sem viga entre eles): conferir o vão conjunto");
if (ac.length) hc.push("apoiada em parede EXISTENTE (" + ac.join(", ") + "): conferir a ligação com a estrutura existente");
var nc = [], oc = [];
ib.forEach(function (pc) {
if (pc.yb > Ib.ybMax + 0.2 || pc.yb < Ib.yb - 0.2 || pc.yt < Ib.topo - 0.6) return;
var qc = ba(pc, Mb._P); if (!qc) return;
if (!qc.some(function (rc) { return Y(rc, Mb._P) || _(rc, Mb._P) < 0.03; })) return;
nc.push(qc); oc.push(pc.id);
});
if (oc.length) hc.push("vão da escada " + oc.join(", ") + " aberto na laje (furo pela planta da escada) — o engenheiro confere a borda do vão");
Ib.lajes.push({ amb: Mb, P: Mb._P, tipo: ec, hCm: fc, lx: j(Wb), ly: j(Xb), nEng: $b, umaDirecao: Xb / Wb > s("lajeUmaDirecaoRazao", 2), regras: gc, avisos: hc,
area: Math.max(0, W(Mb._P) - nc.reduce(function (pc, qc) { return pc + W(qc); }, 0)), balanco: dc, furos: nc, escadas: oc,
livresLd: bc, apoiosLd: Nb.filter(function (pc) { return pc.fonte && pc.fonte.tipo === "parede" && Jb[String(pc.fonte.id)]; }) });
});
}); }
var ib = aa(ya);
hb(gb(ya));
var jb = g(za.fck, s("fckPadraoMPa", 25)), kb = 0.85 * jb / s("gamaC", 1.4) + s("pilarTaxaRho", 0.02) * s("pilarSigmaS2MPa", 420);
var lb = s("pilarAlfa", { interno: 1.8, extremidade: 2.2, canto: 2.5 }), mb = s("pilarCargaPartidaKNm2", 10);
La.forEach(function (Hb, Ib) {
Hb.pilares.forEach(function (Kb) { Kb.ai = 0; Kb.nPaineis = 0; });
Hb.lajes.forEach(function (Kb) {
if (!Kb.P) return;
var Lb = Hb.pilares.filter(function (Mb) { return _(Mb.p, Kb.P) < 0.35; });
Lb.forEach(function (Mb) { Mb.ai += Kb.area / Lb.length; Mb.nPaineis++; });
});
var Jb = La.length - 1 - Ib;
Hb.pilares.forEach(function (Kb) {
var Lb = Kb.nPaineis >= 3 ? "interno" : (Kb.nPaineis === 2 ? "extremidade" : "canto"), Mb = lb[Lb];
var Nb = Mb * Kb.ai * mb * (Jb + 0.7) / (kb / 10);
Kb.pos = Lb; Kb.Ac = Math.round(Nb);
var Ob = Math.max(m(Kb.sec.L), Math.ceil(Nb / m(Kb.sec.b) / 5 - 1e-9) * 5);
Kb.Lfinal = Ob / 100;
});
});
var nb = [];
La.forEach(function (Hb) { Hb.pilares.forEach(function (Ib) {
var Jb = nb.filter(function (Kb) { return D(Kb.p, Ib.p) < 0.06; })[0];
if (!Jb) { Jb = { p: Ib.p, itens: [] }; nb.push(Jb); }
Jb.itens.push(Ib); Ib.prumada = Jb;
}); });
nb.sort(function (Hb, Ib) { return Math.abs(Hb.p.z - Ib.p.z) < 0.25 ? (Hb.p.x - Ib.p.x) : (Hb.p.z - Ib.p.z); });
var ob = 0;
nb.forEach(function (Hb, Ib) {
var Jb = Xa(function (Mb) { return "P" + Mb; }, ob); ob = Jb.k; Hb.marca = Jb.m;
var Kb = Math.max.apply(null, Hb.itens.map(function (Mb) { return Mb.Lfinal; })), Lb = Math.min.apply(null, Hb.itens.map(function (Mb) { return Mb.sec.b; }));
Hb.itens.forEach(function (Mb) { Mb.Lfinal = Kb; Mb.bFinal = Lb; });
});
function pb(Hb, Ib, Jb) {
var Kb = Hb.paredes.filter(function (Lb) { return Z(Ib, Lb.a, Lb.b) <= Lb.esp / 2 + 0.05; }).map(function (Lb) { return Lb.yb; });
return Kb.length ? Math.min.apply(null, Kb) : (h(Jb) ? Jb : Hb.yb);
}
var qb = [], rb = {}, sb = {};
function tb(Hb, Ib, Jb, Kb) {
var Lb = String(Hb.id);
if (rb[Lb]) return null;
rb[Lb] = 1;
Hb.comentarios = r;
Hb.conc = { origem: "prelanc", versao: 1, papel: Ib, pav: Jb.idx, pavNome: Jb.nome, rotulo: r };
Object.keys(Kb || {}).forEach(function (Mb) { Hb.conc[Mb] = Kb[Mb]; });
qb.push(Hb);
return Hb;
}
La.forEach(function (Hb) {
Hb.pilares.forEach(function (Ib) {
var Jb = Ib.bFinal, Kb = Ib.Lfinal, Lb = pb(Hb, Ib.p, Ib.yb), Mb = Hb.topo - Lb;
var Nb = Jb > Ib.l.larg + 1e-9 ? (Jb - Ib.l.larg) / 2 : 0, Ob = Ib.p.x + Ib.l.n.x * Nb, Pb = Ib.p.z + Ib.l.n.z * Nb;
var Qb = Aa.pilarPerfil({ x: i(Ob), z: i(Pb) }, { perfil: { forma: "ret", b: i(Kb), h: i(Jb) }, material: "concreto", base: i(Lb), altura: i(Mb), rotY: E(Ib.u) });
if (!Qb) return;
Qb.id = "cp-p" + Hb.idx + "-" + p(Ib.p.x) + "_" + p(Ib.p.z);
Qb.marca = Ib.prumada.marca;
if (Hb.nivelBase) Qb.nivelId = Hb.nivelBase;
var Rb = Ib.regras.slice(); if (Kb > Ib.sec.L + 1e-9) Rb.push("pilarAlfa", "pilarCargaPartidaKNm2");
var Sb = tb(Qb, "pilar", Hb, { secao: m(Jb) + " × " + m(Kb), tipoNo: Ib.tipoNo, posicao: Ib.pos, Ai: j(Ib.ai), Ac: Ib.Ac, regras: Rb,
gamaN: m(Jb) >= s("pilarLadoMinimoCm", 19) ? 1.0 : Math.round((1.95 - 0.05 * m(Jb)) * 1000) / 1000, sobressai: !Ib.sec.embutido || !Ib.cabe, transicao: !!Ib.transicao, conflito: Ib.conflito,
px: i(Ib.p.x), pz: i(Ib.p.z), desl: i(Nb), sobraCm: Nb > 0 ? Math.round((Jb - Ib.l.larg) * 1000) / 10 : 0, opcao12: m(Jb) < s("pilarLadoEspecialCm", 14) });
if (!Sb) return;
if (Nb > 0) Da.push("Pilar " + Qb.marca + " (" + m(Jb) + " × " + m(Kb) + ") em parede de " + l(Ib.l.larg * 100, 1) + " cm: faceia um lado da parede e sobra " + l((Jb - Ib.l.larg) * 100, 1) + " cm do outro lado" + (m(Jb) < s("pilarLadoEspecialCm", 14) ? " (lado abaixo de 14 cm: opção do projeto, FORA da NBR 6118:2023 13.2.3 — habilitado pelo RT)" : "") + ".");
sb[Qb.id] = Hb.paredes.filter(function (Tb) { return Z(Ib.p, Tb.a, Tb.b) <= Tb.esp / 2 + Math.max(Jb, Kb) / 2 + 0.02 && Tb.yb < Hb.topo - 0.1 && Tb.yt > Lb + 0.1; }).map(function (Tb) { return Tb.id; });
Ya.push({ id: Qb.id, marca: Qb.marca, pav: Hb.nome, secao: m(Jb) + " × " + m(Kb), tipoNo: Ib.tipoNo, posicao: Ib.pos, Ai: j(Ib.ai), Ac: Ib.Ac, x: j(Ib.p.x), z: j(Ib.p.z),
regra: Ib.sec.regra + (Kb > Ib.sec.L + 1e-9 ? "; área de influência pede " + Ib.Ac + " cm² → " + m(Jb) + " × " + m(Kb) : ""), transicao: !!Ib.transicao, conflito: Ib.conflito, x: j(Ob), z: j(Pb), sobraCm: Nb > 0 ? Math.round((Jb - Ib.l.larg) * 1000) / 10 : 0 });
if (m(Kb) > s("pilarParedeRazao", 5) * m(Jb)) Da.push("Pilar " + Qb.marca + " (" + m(Jb) + " × " + m(Kb) + ") virou pilar-parede: ESCALAR o engenheiro (6118 14.4.2.4).");
if (Ib.conflito) Da.push("Pilar " + Qb.marca + " no " + Hb.nome + " encosta no vão " + Ib.conflito + ": veja o auditor.");
});
});
if (Array.isArray(za.ops)) {
try {
var ub = { op: "lote", id: q, origem: q, ops: Sa.map(function (Hb) { return { op: "apagar", id: Hb.id }; }).concat(qb.filter(function (Hb) { return !Oa[String(Hb.id)] && !Pa[String(Hb.id)]; }).map(function (Hb) { return { op: "criar", id: Hb.id, caixa: Aa.paraOp(Hb) }; })) };
var vb = Ba.aplicar(k(za.ops).concat([ub]), za.niveis ? { niveis: za.niveis } : undefined);
if (vb && gb(vb).length) hb(gb(vb));
} catch (Hb) { Da.push("Não consegui refazer os ambientes com os pilares novos: a laje sai do contorno de antes."); }
}
La.forEach(function (Hb) {
var Ib = Hb.pilares.map(function (Lb) { return { p: Lb.p }; }).concat(Hb.manuaisPil.map(function (Lb) { return { p: x(Lb.cx, Lb.cz), mao: Lb.id }; }));
var Jb = Ua.filter(function (Lb) { return Lb.tipo === "viga" && Math.abs((g(Lb.cy, 0) + g(Lb.altura, 0) / 2) - Hb.topo) < 0.16; });
var Kb = []; Hb.porLinha = Kb;
Hb.linhas.forEach(function (Lb) {
if (Lb.semViga) return;
var Mb = Ib.filter(function (Qb) { return Q(Lb, Qb.p, 0.05); }).map(function (Qb) { return B(Lb.u, Qb.p); }).sort(function (Qb, Rb) { return Qb - Rb; });
Mb = Mb.filter(function (Qb, Rb) { return Rb === 0 || Qb - Mb[Rb - 1] > 0.05; });
if (Mb.length < 2) { if (Lb.comprimento >= s("trechoCurtoSemVigaM", 1.0)) Da.push("Parede de " + l(Lb.comprimento) + " m no " + Hb.nome + " sem dois apoios: sem viga (conferir)."); return; }
var Nb = [];
for (var Ob = 0; Ob + 1 < Mb.length; Ob++) Nb.push({ a: Mb[Ob], b: Mb[Ob + 1], ext: Ob === 0 || Ob + 2 === Mb.length });
var Pb = 0;
Nb.forEach(function (Qb) { Qb.L = Qb.b - Qb.a; Qb.k = Qb.ext ? s("vigaAlturaExtremo", 10) : s("vigaAlturaInterno", 12); Qb.hReq = Math.max(Ha, n(Qb.L / Qb.k)); Pb = Math.max(Pb, Qb.hReq); });
Kb.push({ l: Lb, tr: Nb, h: Pb }); (Hb.hLinha = Hb.hLinha || {})[Lb.id] = Pb;
});
Kb.forEach(function (Lb) {
var Mb = Lb.l, Nb = Math.max(s("baldrameLarguraMinCm", 14), Math.floor(m(Mb.larg) + 1e-6)), Ob = Nb / 100;
Lb.tr.forEach(function (Pb) {
var Qb = Math.max(s("baldrameAlturaMinCm", 30), Math.ceil(Pb.L * 100 / s("baldrameAlturaPorVao", 12) / s("vigaAlturaPassoCm", 5) - 1e-9) * s("vigaAlturaPassoCm", 5)) / 100;
var Rb = P(Mb, Pb.a), Sb = P(Mb, Pb.b);
var Tb = Jb.filter(function ($b) {
var ac = Ba.eixoDaCaixa($b), bc = A(z(x(ac[0].x, ac[0].z), x(ac[1].x, ac[1].z)), 0.5);
return Q(Mb, bc, 0.05) && B(Mb.u, bc) > Pb.a && B(Mb.u, bc) < Pb.b;
})[0];
if (Tb) { Za.push({ id: Tb.id, pulada: "viga já lançada" }); return; }
var Ub = Lb.h, Vb = Mb.aberturas.filter(function ($b) { return $b.s1 > Pb.a && $b.s0 < Pb.b; }), Wb = null;
Vb.forEach(function ($b) { var ac = Hb.topo - (Mb.yb + $b.y1); if (Wb == null || ac < Wb.disp) Wb = { disp: ac, id: $b.id }; });
var Xb = false;
if (Wb && Ub > Wb.disp + 1e-9 && Wb.disp >= 0.20 - 1e-9) { Ub = o(Wb.disp); Xb = true; }
var Yb = Aa.vigaPerfil({ x: i(Rb.x), z: i(Rb.z) }, { x: i(Sb.x), z: i(Sb.z) }, { perfil: { forma: "ret", b: Ob, h: i(Ub) }, material: "concreto", topo: Hb.topo });
if (!Yb) return;
Yb.id = "cp-v" + Hb.idx + "-" + p(Rb.x) + "_" + p(Rb.z) + "-" + p(Sb.x) + "_" + p(Sb.z);
if (Hb.nivelTopo) Yb.nivelId = Hb.nivelTopo;
var Zb = [Pb.ext ? "vigaAlturaExtremo" : "vigaAlturaInterno", "vigaAlturaMinimaCm", "vigaAlturaPassoCm", "vigaAlturaUniforme", "vigaLarguraMinimaCm"];
var _b = tb(Yb, "viga", Hb, { secao: Nb + " × " + m(Ub), vao: j(Pb.L), tramo: Pb.ext ? "extremo" : "intermediario", regras: Zb, limitadaPor: Xb ? Wb.id : null, sobressai: m(Mb.esp) < Nb });
if (!_b) return;
sb[Yb.id] = Mb.paredes.filter(function ($b) { var ac = B(Mb.u, $b.a), bc = B(Mb.u, $b.b); return Math.min(Pb.b, Math.max(ac, bc)) - Math.max(Pb.a, Math.min(ac, bc)) > 0.05; }).map(function ($b) { return $b.id; });
Za.push({ id: Yb.id, pav: Hb.nome, secao: Nb + " × " + m(Ub), vao: j(Pb.L), regra: "h = ℓ/" + Pb.k + " = " + l(Pb.L / Pb.k) + " m → " + m(Lb.h) + " cm (uniforme na linha)" + (Xb ? "; limitada a " + m(Ub) + " cm pela verga de " + Wb.id + " — A CALCULAR" : ""), limitadaPor: Xb ? Wb.id : null });
if (Xb) Da.push("Viga " + Yb.id + " limitada a " + m(Ub) + " cm pela verga de " + Wb.id + " (pedia " + m(Lb.h) + " cm): A CALCULAR.");
});
});
});
var wb = qb.filter(function (Hb) { return Hb.conc.papel === "viga"; });
La.forEach(function (Hb) {
var Ib = wb.filter(function (Kb) { return Kb.conc.pav === Hb.idx; });
Ib.sort(function (Kb, Lb) { var Mb = Math.abs(Math.cos(Kb.rotY)) >= 0.7 ? 0 : 1, Nb = Math.abs(Math.cos(Lb.rotY)) >= 0.7 ? 0 : 1; return Mb - Nb || (Mb === 0 ? (Kb.cz - Lb.cz) || (Kb.cx - Lb.cx) : (Kb.cx - Lb.cx) || (Kb.cz - Lb.cz)); });
var Jb = 0;
Ib.forEach(function (Kb) { var Lb = Xa(function (Mb) { return "V" + (La.length > 1 ? (Hb.idx + 1) * 100 + Mb : Mb); }, Jb); Jb = Lb.k; Kb.marca = Lb.m; });
});
La.forEach(function (Hb) {
var Ib = 0;
Hb.lajes.forEach(function (Jb) {
if (!Jb.P) { if (Jb.pulada) _a.push({ amb: Jb.amb.nome || Jb.amb.id, pulada: Jb.pulada }); return; }
var Kb = (Jb.tipo === "macica" ? "Laje maciça " + Jb.hCm + " cm" : "Laje treliçada h " + Jb.hCm + " cm") + " — PRÉ-DIM.";
var Lb = Aa.lajeContorno(Jb.P.map(function (Ob) { return { x: i(Ob.x), z: i(Ob.z) }; }), { espessura: Jb.hCm / 100, topo: Hb.topo, tipoLaje: { id: "conc-" + Jb.tipo + "-" + Jb.hCm, rotulo: Kb },
furos: f(Jb.furos).map(function (Ob) { return Ob.map(function (Pb) { return { x: i(Pb.x), z: i(Pb.z) }; }); }) });
if (!Lb) { Da.push("Ambiente " + (Jb.amb.nome || Jb.amb.id) + ": contorno que não vira laje (conferir)."); return; }
if (f(Jb.furos).length && f(Lb.furos).length < Jb.furos.length) Da.push("Laje do ambiente " + (Jb.amb.nome || Jb.amb.id) + ": o vão da escada " + Jb.escadas.join(", ") + " NÃO coube como furo — abra o vão à mão antes de orçar (veja o auditor).");
Lb.id = "cp-l" + Hb.idx + "-" + String(Jb.amb.id).replace(/[^A-Za-z0-9_-]/g, "_");
if (Hb.nivelTopo) Lb.nivelId = Hb.nivelTopo;
var Mb = Xa(function (Ob) { return "L" + (La.length > 1 ? (Hb.idx + 1) * 100 + Ob : Ob); }, Ib); Ib = Mb.k; Lb.marca = Mb.m;
var Nb = tb(Lb, "laje", Hb, { tipoLaje: Jb.tipo, h: Jb.hCm, lx: Jb.lx, ly: Jb.ly, bordasEngastadas: Jb.nEng, umaDirecao: Jb.umaDirecao, ambiente: String(Jb.amb.id), regras: Jb.regras, avisos: Jb.avisos, balanco: !!Jb.balanco, escadas: f(Jb.escadas) });
if (!Nb) return;
_a.push({ id: Lb.id, marca: Lb.marca, amb: Jb.amb.nome || Jb.amb.id, pav: Hb.nome, tipo: Jb.tipo, h: Jb.hCm, lx: Jb.lx, ly: Jb.ly, nEng: Jb.nEng,
regra: Jb.tipo === "macica" ? "d = (2,5 − 0,1·" + Jb.nEng + ")·min(lx; 0,7 ly) + 2,5 cm → " + Jb.hCm + " cm (mínimo " + (Jb.balanco ? "10 cm em balanço" : (Ma(Hb) ? "7 cm cobertura" : "8 cm piso")) + ", 6118 13.2.4.1)" : "treliçada: altura da NBR 14859-1 Tabela 1 ≥ lx/25 → " + Jb.hCm + " cm (conferir na tabela do fabricante)",
avisos: Jb.avisos });
Jb.avisos.forEach(function (Ob) { Da.push("Laje " + Lb.marca + " (" + (Jb.amb.nome || Jb.amb.id) + "): " + Ob + "."); });
});
});
if (za.baldrame === true && La.length) {
var xb = La[0], yb = 0, zb = Ua.filter(function (Hb) { return Hb.tipo === "viga" && !v(Hb); });
(xb.porLinha || []).forEach(function (Hb) {
var Ib = Hb.l, Jb = Math.max(s("baldrameLarguraMinCm", 14), Math.floor(m(Ib.larg) + 1e-6)), Kb = Jb / 100;
Hb.tr.forEach(function (Lb) {
var Mb = Math.max(s("baldrameAlturaMinCm", 30), Math.ceil(Lb.L * 100 / s("baldrameAlturaPorVao", 12) / s("vigaAlturaPassoCm", 5) - 1e-9) * s("vigaAlturaPassoCm", 5)) / 100;
var Nb = P(Ib, Lb.a), Ob = P(Ib, Lb.b);
var Pb = zb.filter(function (Tb) { var Ub = Ba.eixoDaCaixa(Tb), Vb = A(z(x(Ub[0].x, Ub[0].z), x(Ub[1].x, Ub[1].z)), 0.5); return Math.abs((g(Tb.cy, 0) + g(Tb.altura, 0) / 2) - Ib.yb) < 0.16 && Q(Ib, Vb, 0.05) && B(Ib.u, Vb) > Lb.a && B(Ib.u, Vb) < Lb.b; })[0];
if (Pb) return;
var Qb = Aa.vigaPerfil({ x: i(Nb.x), z: i(Nb.z) }, { x: i(Ob.x), z: i(Ob.z) }, { perfil: { forma: "ret", b: Kb, h: i(Mb) }, material: "concreto", topo: i(Ib.yb) });
if (!Qb) return;
Qb.id = "cp-vb0-" + p(Nb.x) + "_" + p(Nb.z) + "-" + p(Ob.x) + "_" + p(Ob.z);
var Rb = Xa(function (Tb) { return "VB" + Tb; }, yb); yb = Rb.k; Qb.marca = Rb.m;
var Sb = tb(Qb, "viga", xb, { secao: Jb + " × " + m(Mb), vao: j(Lb.L), tramo: Lb.ext ? "extremo" : "intermediario", baldrame: true, regras: ["baldrameAlturaPorVao", "baldrameAlturaMinCm", "baldrameLarguraMinCm"], sobressai: m(Ib.esp) < Jb });
if (!Sb) return;
Za.push({ id: Qb.id, marca: Qb.marca, pav: xb.nome, baldrame: true, secao: Jb + " × " + m(Mb), vao: j(Lb.L), regra: "baldrame: bw = espessura da parede (mín. 14 cm), h = máx(30 cm; ℓ/12) — pré-dimensionamento usual (Pinheiro/Bastos), decisão do produto — A CALCULAR com a fundação" });
});
});
if (yb) Ea.push("Viga baldrame (" + yb + " trecho(s)): bw = espessura da parede (mín. 14 cm) e h = máx(30 cm; ℓ/12), pré-dimensionamento usual (Pinheiro/Bastos), decisão do produto; o engenheiro dimensiona com a fundação (sem sondagem SPT, NBR 6122:2022 4.3).");
}
La.forEach(function (Hb) {
var Ib = 0;
Hb.lajes.forEach(function (Jb) {
if (!Jb.P || !Jb.balanco || !f(Jb.apoiosLd).length) return;
var Kb = Jb.apoiosLd.slice().sort(function (Mb, Nb) { return C(y(x(Nb.x1, Nb.z1), x(Nb.x0, Nb.z0))) - C(y(x(Mb.x1, Mb.z1), x(Mb.x0, Mb.z0))); })[0];
var Lb = y(x(Kb.x1, Kb.z1), x(Kb.x0, Kb.z0)); if (!(C(Lb) > 0.05)) return; Lb = A(Lb, 1 / C(Lb));
f(Jb.livresLd).forEach(function (Mb) {
var Nb = x(Mb.x0, Mb.z0), Ob = x(Mb.x1, Mb.z1), Pb = y(Ob, Nb), Qb = C(Pb); if (!(Qb > 0.3)) return;
if (Math.abs(B(A(Pb, 1 / Qb), Lb)) > 0.3) return;
var Rb = x(-Lb.z, Lb.x), Sb = B(Rb, x(Kb.x0, Kb.z0));
var Tb = Math.abs(B(Rb, Nb) - Sb) <= Math.abs(B(Rb, Ob) - Sb) ? Nb : Ob, Ub = Tb === Nb ? Ob : Nb;
var Vb = Hb.linhas.filter(function (dc) { return Math.abs(B(dc.n, Tb) - dc.c) <= dc.esp / 2 + 0.06 && B(dc.u, Tb) >= dc.s0 - 0.06 && B(dc.u, Tb) <= dc.s1 + 0.06; })[0];
if (!Vb) { Da.push("Balanço da laje " + (Jb.amb.nome || Jb.amb.id) + ": sem viga de apoio para a viga em balanço (conferir)."); return; }
var Wb = y(Tb, A(Vb.n, B(Vb.n, Tb) - Vb.c)), Xb = D(Wb, Ub);
var Yb = (Hb.hLinha && Hb.hLinha[Vb.id]) || Ha, Zb = s("vigaAlturaPassoCm", 5),
_b = Math.max(Yb, Math.ceil(Xb * 100 / s("vigaBalancoAlturaPorVao", 5) / Zb - 1e-9) * Zb / 100),
$b = Math.max(s("vigaLarguraMinimaCm", 12), Math.min(20, Math.floor(m(Vb.larg) + 1e-6)));
var ac = Aa.vigaPerfil({ x: i(Wb.x), z: i(Wb.z) }, { x: i(Ub.x), z: i(Ub.z) }, { perfil: { forma: "ret", b: $b / 100, h: i(_b) }, material: "concreto", topo: Hb.topo });
if (!ac) return;
ac.id = "cp-vbal" + Hb.idx + "-" + p(Wb.x) + "_" + p(Wb.z) + "-" + p(Ub.x) + "_" + p(Ub.z);
if (Hb.nivelTopo) ac.nivelId = Hb.nivelTopo;
var bc = Xa(function (dc) { return "VBAL" + (La.length > 1 ? (Hb.idx + 1) * 100 + dc : dc); }, Ib); Ib = bc.k; ac.marca = bc.m;
var cc = tb(ac, "viga", Hb, { secao: $b + " × " + m(_b), vao: j(Xb), tramo: "balanço", balanco: true, pontaLivre: "fim", regras: ["lajeMinBalancoCm", "vigaBalancoAlturaPorVao"], sobressai: false });
if (!cc) return;
Za.push({ id: ac.id, marca: ac.marca, pav: Hb.nome, balanco: true, secao: $b + " × " + m(_b), vao: j(Xb), regra: "viga em balanço (" + l(Xb) + " m) engastada na viga de apoio; h = máx(ℓ/5; h da viga de apoio), pré-dimensionamento usual (Pinheiro/Bastos), decisão do produto — ESCALAR o engenheiro" });
Da.push("Viga em balanço " + ac.marca + " (" + l(Xb) + " m, " + $b + " × " + m(_b) + ") na sacada " + (Jb.amb.nome || Jb.amb.id) + ": altura = máx(ℓ/5; h da viga de apoio), pré-dimensionamento usual (Pinheiro/Bastos) — A CALCULAR (ESCALAR o engenheiro; carga da mureta/guarda-corpo e engaste na viga/pilar).");
});
});
});
var Ab = oa(La, qb, Ja);
Object.defineProperty(Ab, "ctx", { value: { pavs: La, vaos: Ka }, enumerable: false });
Ab.auditoria = na(La, qb, Ka, Ab.eixos, za);
Ab.auditoria.bloqueios.forEach(function (Hb) { Da.push("BLOQUEIO " + Hb.id + " — " + Hb.texto); });
Ab.auditoria.avisos.forEach(function (Hb) { Da.push(Hb.texto); });
if (!qb.length) return { ok: false, motivo: "Nada a lançar: " + (Ja.ignoradas.length ? Ja.ignoradas.length + " parede(s) fora (" + Ja.ignoradas.map(function (Hb) { return Hb.motivo; }).filter(function (Hb, Ib, Jb) { return Jb.indexOf(Hb) === Ib; }).join("; ") + ")" : "o que existe já atende") + ".", avisos: Da };
var Bb = La.length, Cb = [], Db = [], Eb = [];
Sa.forEach(function (Hb) { Cb.push({ op: "apagar", id: Hb.id }); });
qb.forEach(function (Hb) {
var Ib = String(Hb.id);
if (Oa[Ib] || Pa[Ib]) { Eb.push(Ib); return; }
var Jb = Hb.conc.papel === "laje" ? Hb.conc.h : null;
Cb.push({ op: "criar", id: Hb.id, caixa: Aa.paraOp(Hb) });
var Kb = da(Hb.conc.papel, Hb.conc.tipoLaje, Jb, Bb);
if (Kb.length) Cb.push({ op: "orcar", id: Hb.id, servicos: Kb });
Db.push(Hb);
});
Db.forEach(function (Hb) { f(sb[Hb.id]).forEach(function (Ib) { Cb.push({ op: "unirGeometria", a: String(Hb.id), b: String(Ib) }); }); });
var Fb = { op: "lote", id: q, origem: q, pedido: "Pré-lançar estrutura de concreto (" + r + ")", ops: Cb };
Fa.push("Concreto armado, pórtico (pilar + viga + laje) com vedação em alvenaria; CAA " + (za.caa || s("caaPadrao", "II")) + " e C" + jb + " ASSUMIDOS (" + t("fckPadraoMPa") + ") — o engenheiro escolhe.");
Fa.push("Cobrimento nominal (para o detalhamento): viga/pilar " + s("cobrimentoVigaPilarMm", 30) + " mm, laje " + s("cobrimentoLajeMm", 25) + " mm (" + t("cobrimentoVigaPilarMm") + ").");
Fa.push("Pilares nos cantos, encontros e pontas, dentro da parede (" + t("pilarNosEncontros") + "); vão máximo entre pilares " + l(Ga) + " m (" + t("vaoEconomicoMaxM") + ").");
Fa.push("Seção mínima do pilar: " + s("pilarLadoMinimoCm", 19) + " cm (" + s("pilarLadoEspecialCm", 14) + " cm com γn) e " + s("pilarAreaMinimaCm2", 360) + " cm² (" + t("pilarAreaMinimaCm2") + "); área de influência: Ac = α·Ai·p·(n + 0,7)/σid, p = " + mb + " kN/m², σid = " + l(kb, 1) + " MPa (" + t("pilarAlfa") + ").");
Fa.push("Viga: b = parede (mín. " + s("vigaLarguraMinimaCm", 12) + " cm, " + t("vigaLarguraMinimaCm") + "), h = ℓ/10 (tramo extremo) ou ℓ/12 (intermediário), múltiplo de 5 cm, mín. " + m(Ha) + " cm (" + t("vigaAlturaExtremo") + ").");
Fa.push("Laje maciça até " + l(s("lajeMacicaVaoMaxM", 5.0)) + " m de vão (" + t("lajeMacicaVaoMaxM") + "); h pela fórmula de " + t("lajeAlturaFormula") + "; mínimos " + t("lajeMinPisoCm").split(" — ")[0] + " 13.2.4.1. Acima: treliçada (" + t("trelicadaAlturasCm") + ").");
Fa.push("Orçamento: concreto, fôrma e aço por taxa de " + s("taxaAcoKgM3", 100) + " kg/m³ (" + t("taxaAcoKgM3").split(" — ")[0] + ") — ESTIMATIVA; o quantitativo do projeto estrutural substitui.");
f(Ca.pendencias).forEach(function (Hb) { Ea.push(Hb.id + " — " + Hb.texto); });
if (Ja.usadas.some(function (Hb) { return Hb.nucleoAssumido; })) Ea.push("Paredes sem tipo (camadas): a espessura TOTAL foi tomada como a da alvenaria — o pilar/viga embutido pode ficar 1 a 2 cm maior que o bloco; conferir.");
if (!za.sondagem) Ea.push("A-17 — Sem sondagem SPT: fundação não pré-lançada (NBR 6122:2022 4.3).");
Ja.ignoradas.forEach(function (Hb) { Fa.push("Parede " + Hb.id + " fora: " + Hb.motivo + "."); });
var Gb = { ok: true, lote: Fb, ops: [Fb], pecas: Db, todas: qb, pilares: Ya, vigas: Za, lajes: _a,
pavimentos: La.map(function (Hb) { return { idx: Hb.idx, nome: Hb.nome, base: Hb.yb, topo: Hb.topo, nivelBase: Hb.nivelBase, nivelTopo: Hb.nivelTopo, paredes: Hb.paredes.length, linhas: Hb.linhas.length }; }),
avisos: Da, pendencias: Ea, premissas: Fa, rotulo: r,
manuais: { editados: Na.editados, apagados: Na.apagados, mantidos: Eb, pilaresAMao: [].concat.apply([], La.map(function (Hb) { return Hb.manuaisPil.map(function (Ib) { return Ib.id; }); })) },
ignoradas: Ja.ignoradas, s1: Ab, eixos: Ab.eixos, niveis: Ab.niveis, locacao: Ab.locacao, tabelaVigas: Ab.vigas, auditoria: Ab.auditoria };
if (za.s1 === true && Ab.auditoria.bloqueia) { Gb.ok = false; Gb.bloqueado = true; Gb.motivo = "O auditor de precisão BLOQUEOU o lançamento (" + Ab.auditoria.bloqueios.length + "): " + Ab.auditoria.bloqueios.slice(0, 3).map(function (Hb) { return Hb.texto; }).join(" | "); }
Gb.resumo = sa(Db, Bb);
return Gb;
}
function ra(ya) {
var za = g(ya.volume, 0), Aa = ya.tipo === "laje" ? g(ya.area, 0) : g(ya.areaForma, g(ya.area, 0));
return { vol: za, forma: Aa, area: g(ya.area, 0) };
}
function sa(ya, za) {
var Aa = s("taxaAcoKgM3", 100), Ba = { pilar: { n: 0, m3: 0, forma: 0, aco: 0 }, viga: { n: 0, m3: 0, forma: 0, aco: 0 }, laje: { n: 0, m3: 0, forma: 0, aco: 0, trelicadaM2: 0 }, m3: 0, forma: 0, aco: 0, trelicadaM2: 0, taxa: Aa };
f(ya).forEach(function (Ca) {
if (!v(Ca)) return;
var Da = Ba[Ca.conc.papel]; if (!Da) return;
var Ea = ra(Ca); Da.n++;
if (Ca.conc.papel === "laje" && w(Ca) === "trelicada") { Da.trelicadaM2 += Ea.area; Ba.trelicadaM2 += Ea.area; return; }
Da.m3 += Ea.vol; Da.forma += Ea.forma; Da.aco += Ea.vol * Aa;
Ba.m3 += Ea.vol; Ba.forma += Ea.forma; Ba.aco += Ea.vol * Aa;
});
["pilar", "viga", "laje"].forEach(function (Ca) { Ba[Ca].m3 = j(Ba[Ca].m3); Ba[Ca].forma = j(Ba[Ca].forma); Ba[Ca].aco = Math.round(Ba[Ca].aco); if (Ba[Ca].trelicadaM2 != null) Ba[Ca].trelicadaM2 = j(Ba[Ca].trelicadaM2); });
Ba.m3 = j(Ba.m3); Ba.forma = j(Ba.forma); Ba.aco = Math.round(Ba.aco); Ba.trelicadaM2 = j(Ba.trelicadaM2);
return Ba;
}
function ta(ya, za) {
za = za || {};
var Aa = f(ya && ya.caixas), Ba = Aa.filter(v), Ca = [];
var Da = 0; Ba.forEach(function (Ia) { Da = Math.max(Da, g(Ia.conc.pav, 0) + 1); });
var Ea = sa(Ba, Da), Fa = [];
Ba.forEach(function (Ia) {
var Ja = ra(Ia), Ka = Ia.conc.papel === "laje" && w(Ia) === "trelicada";
Fa.push({ id: Ia.id, marca: Ia.marca || "", papel: Ia.conc.papel, pav: Ia.conc.pavNome, secao: Ia.conc.secao || (Ia.conc.h ? Ia.conc.h + " cm" : ""),
concretoM3: Ka ? null : j(Ja.vol), formaM2: Ka ? null : j(Ja.forma), acoKg: Ka ? null : Math.round(Ja.vol * Ea.taxa), trelicadaM2: Ka ? j(Ja.area) : null,
servicos: f(Ia.servicos).map(function (La) { return La.codigo; }), rotulo: r });
});
var Ga = Aa.filter(function (Ia) { return F(Ia) && G(Ia) && !v(Ia) && !(Ia.tipo === "laje" && g(Ia.cy, 0) + g(Ia.altura, 0) / 2 < 0.05); }).map(function (Ia) {
return { id: Ia.id, tipo: Ia.tipo, comServico: f(Ia.servicos).length > 0 };
});
if (Ga.length) Ca.push(Ga.length + " peça(s) de concreto lançada(s) à mão: ficam com o orçamento delas (não entram nesta estimativa, sem cobrança em dobro).");
var Ha = Ba.filter(function (Ia) { return !f(Ia.servicos).length; });
if (Ha.length) Ca.push(Ha.length + " peça(s) pré-lançada(s) sem serviço (o usuário tirou): fora do orçamento.");
Ca.push("ESTIMATIVA — " + r + ": aço pela taxa de " + Ea.taxa + " kg/m³ (" + t("taxaAcoKgM3").split(" — ")[0] + "); fôrma e concreto pela geometria pré-dimensionada. O quantitativo do projeto estrutural substitui tudo isto.");
return { itens: Fa, total: Ea, manuais: Ga, avisos: Ca, rotulo: r };
}
function ua(ya, za) {
var Aa = za && za.ok ? za.lote : null; if (!Aa) return f(ya).slice();
var Ba = [], Ca = -1;
f(ya).forEach(function (Da) { if (Da && Da.op === "lote" && Da.id === q) { if (Ca < 0) Ca = Ba.length; return; } Ba.push(Da); });
if (Ca < 0) Ca = Ba.length;
Ba.splice(Ca, 0, Aa);
return Ba;
}
function va(ya, za) {
var Aa = String(ya || ""), Ba = {}, Ca = { colunas: 0, vigas: 0, lajes: 0, perfisRet: 0, comRotulo: 0, faltando: [], semRotulo: [], porId: {} };
Aa.split(/\r?\n/).forEach(function (Da) { var Ea = /^#(\d+)\s*=\s*(\w+)\((.*)\);\s*$/.exec(Da); if (Ea) Ba[Ea[1]] = { ent: Ea[2], args: Ea[3] }; });
Object.keys(Ba).forEach(function (Da) {
var Ea = Ba[Da];
if (Ea.ent === "IFCRECTANGLEPROFILEDEF") Ca.perfisRet++;
if (Ea.ent !== "IFCCOLUMN" && Ea.ent !== "IFCBEAM" && Ea.ent !== "IFCSLAB") return;
var Fa = /'ORC_edit_([^']+)'/.exec(Ea.args); if (!Fa) return;
var Ga = Fa[1]; Ca.porId[Ga] = Ea.ent;
if (/PR\\X2\\00C9\\X0\\-DIMENSIONAMENTO|PRÉ-DIMENSIONAMENTO/.test(Ea.args)) (Ca.tipoComRotulo = Ca.tipoComRotulo || {})[Ga] = 1;
if (Ea.ent === "IFCCOLUMN") Ca.colunas++; else if (Ea.ent === "IFCBEAM") Ca.vigas++; else Ca.lajes++;
});
Ca.comRotulo = (Aa.match(/PR\\X2\\00C9\\X0\\-DIMENSIONAMENTO|PRÉ-DIMENSIONAMENTO|PRE-DIMENSIONAMENTO/g) || []).length;
f(za).forEach(function (Da) { if (!Ca.porId[String(Da)]) Ca.faltando.push(String(Da)); else if (!(Ca.tipoComRotulo && Ca.tipoComRotulo[String(Da)])) Ca.semRotulo.push(String(Da)); });
return Ca;
}
function wa(ya) { try { var za = M(ya, {}); return za.usadas.length ? N(za.usadas, null).length : 1; } catch (Aa) { return 1; } }
var xa = {
VERSAO: 1, LOTE: q, ROTULO: r, contarPavimentos: wa, estruturaModelada: I,
gerar: qa, quantitativo: ta, opsSubstituir: ua, ifcConferir: va, manuais: K,
ehPreLanc: v, ehConcreto: F, tipoLajeDe: w, servicosDe: da, secaoPelaParede: T, fonteDe: t, crit: s, eixosDe: ha, presoAosEixos: ia, auditarS1: na, dadosS1: oa, dadosDoModelo: pa,
_geo: { escadasDe: aa, furoEscada: ba, paredesUteis: M, pavimentosDe: N, linhasDe: O, naLinha: Q, conflitoAbertura: R, posLivre: V, ponto: P, dentro: Y, distBorda: _, caixaDe: ca, areaPoli: W }
};
a.ConcLanc = xa;
if (typeof module !== "undefined" && module.exports) module.exports = xa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
