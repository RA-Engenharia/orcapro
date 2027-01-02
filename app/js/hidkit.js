/*RA:cdbde99f8a890100b1df9e56fc294fc5:e8e2386e9cb91beb7fd50f47ce10c6cf*/
(function (a) {
"use strict";
function b(Ka, La) { if (a[Ka]) return a[Ka]; if (typeof require === "function") { try { return require(La); } catch (Ma) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidRota", "./hidrota.js"); }
function e() { return b("HidNormas", "./hidnormas.js"); }
function f() { return b("HidKitDados", "./hidkitdados.js"); }
function g() { return b("HidFamilias", "./hidfamilias.js"); }
function h() { return b("HidCatalogo", "./hidcatalogo.js"); }
function i(Ka) { return Array.isArray(Ka) ? Ka : []; }
function j(Ka, La) { if (Ka === null || Ka === undefined || Ka === "") return La; var Ma = Number(Ka); return isFinite(Ma) ? Ma : La; }
function k(Ka) { return Ka == null ? "" : String(Ka); }
function l(Ka) { return Ka == null ? Ka : JSON.parse(JSON.stringify(Ka)); }
var m = 10000;
function n(Ka) { return Math.round(Ka * m) / m; }
function o(Ka) { return (Math.round(Ka * 100) / 100).toFixed(2).replace(".", ","); }
var p = 1e-6;
var q = 100;
var r = {
folgaValvula: 0.08,
lateralChuveiro: 0.10,
margemTopo: 0.03,
folgaTelhado: 0.40,
afastPeMaquina: 0.20,
afastRaloParede: 0.15,
raioRaloLigado: 1.20,
raioRaloExistente: 0.60,
alcanceParedeCuba: 1.20,
tolParedeCuba: 0.005,
paralelaCos: 0.90,
sondaFrente: 0.15,
bordaAmbiente: 0.15
};
var s = { ralo_seco: 1, ralo_sifonado: 1, caixa_sifonada: 1 };
function t(Ka, La) {
if (Ka && Ka[La] != null && isFinite(Number(Ka[La]))) return Number(Ka[La]);
var Ma = (d() && d().GEO) || {};
if (Ma[La] != null) return Ma[La];
return r[La];
}
function u() { var Ka = f(); return (Ka && Ka.kits) || {}; }
function v(Ka) { var La = f(); return La && La.decisoes ? La.decisoes[Ka] || "" : ""; }
var w = null, x = null;
function y(Ka, La) {
if (!w) { w = {}; x = []; var Ma = u(); Object.keys(Ma).forEach(function (Qa) { i(Ma[Qa].familias).forEach(function (Ra) { w[Ra] = Qa; }); if (Ma[Qa].ancora) x.push({ kit: Qa, familia: Ma[Qa].ancora.familia, re: new RegExp(Ma[Qa].ancora.tipoNome, "i") }); }); }
if (w[Ka]) return w[Ka];
if (La != null) for (var Na = 0; Na < x.length; Na++) if (x[Na].familia === Ka) { var Oa = qa(Ka, null, La); if (Oa && x[Na].re.test(k(Oa.nome))) return x[Na].kit; }
var Pa = null; try { Pa = (g() && g().porId && g().porId(Ka)) || (a.FamiliasRA && a.FamiliasRA.olhar ? a.FamiliasRA.olhar(Ka, true) : null); } catch (Qa) { Pa = null; }
if (!(Pa && Pa.mob) && a.BIM && a.BIM.familiaBase) { try { Pa = { mob: a.BIM.familiaBase(Ka) }; } catch (Qa) { Pa = null; } }
if (Pa && Pa.mob && Pa.mob !== Ka) return z(Ka, Pa.mob);
return null;
}
function z(Ka, La) {
if (!Ka || !La || Ka === La) return null;
var Ma = y(La, null);
if (Ma && !w[Ka]) w[Ka] = Ma;
return Ma && w[Ka] === Ma ? Ma : null;
}
function A(Ka) {
var La = f(), Ma = La && La.alturas;
if (!Ma || !Ma.fonte || !Ma.fonte.doc) return { ok: false, chave: "altura." + Ka, motivo: "tabela de alturas dos pontos não carregada (js/hidkitdados.js)" };
var Na = i(Ma.colunas), Oa = Na.indexOf("sigla"), Pa = Na.indexOf("altura_cm"), Qa = Na.indexOf("ponto"), Ra = Na.indexOf("descricao_fonte");
var Sa = i(Ma.dados).filter(function (Ua) { return Ua[Oa] === Ka; })[0];
if (!Sa || !(j(Sa[Pa], NaN) > 0)) return { ok: false, chave: "altura." + Ka, motivo: "a tabela de alturas (" + Ma.fonte.doc + ") não tem a sigla " + Ka };
var Ta = i(Ma.conferencias).filter(function (Ua) { return Ua.sigla === Ka; });
return { ok: true, valor: j(Sa[Pa], 0) / q, ponto: Sa[Qa], descricao: Sa[Ra], fonte: { doc: Ma.fonte.doc, pagina: Ma.fonte.pagina, tabela: Ma.fonte.tabela, tipo: Ma.fonte.tipo },
conferencias: Ta.map(function (Ua) { return Ua.com + (Ua.concorda ? " — concorda" : " — difere (" + Ua.valor_cm + " cm)"); }) };
}
function B(Ka) {
var La = f(), Ma = La && La.alturas, Na = Ma ? i(Ma.esgoto).filter(function (Pa) { return Pa.chave === Ka; })[0] : null;
if (!Na || !(j(Na.padrao_cm, NaN) > 0) || !Na.fonte || !Na.fonte.doc) return { ok: false, chave: Ka, motivo: "a altura do ponto de esgoto (" + Ka + ") não está na tabela de alturas (js/hidkitdados.js)" };
var Oa = i(Na.faixa_cm);
return { ok: true, valor: j(Na.padrao_cm, 0) / q, minimo: Oa.length === 2 ? j(Oa[0], 0) / q : null, maximo: Oa.length === 2 ? j(Oa[1], 0) / q : null, ponto: Na.ponto, descricao: Na.descricao,
fonte: { doc: Na.fonte.doc, pagina: Na.fonte.pagina, tabela: Na.chave, tipo: Na.fonte.tipo, url: Na.fonte.url } };
}
function C(Ka, La) {
var Ma = f(), Na = Ma && Ma.instalacao, Oa = Na && Na.familias ? Na.familias[Ka] : null;
if (!Oa) return { ok: false, semFicha: true, motivo: "família " + k(Ka) + " sem altura padrão de instalação" };
if (Oa.piso) return { ok: true, valor: 0, piso: true, origem: "piso", texto: k(Oa.piso), fonte: null };
var Pa = i(Oa.regras), Qa = null, Ra;
for (Ra = 0; Ra < Pa.length && !Qa; Ra++) { if (!Pa[Ra].tipo || new RegExp(Pa[Ra].tipo, "i").test(k(La))) Qa = Pa[Ra]; }
if (!Qa) return { ok: false, semFicha: true, motivo: "o produto " + k(La) + " não tem regra de altura padrão (" + k(Ka) + ")" };
if (Qa.sem_padrao) return { ok: false, motivo: Qa.sem_padrao };
if (Qa.sigla) {
var Sa = A(Qa.sigla);
return Sa.ok ? { ok: true, valor: Sa.valor, piso: false, origem: k(Oa.origem), sigla: Qa.sigla, fonte: Sa.fonte, texto: Sa.descricao + " — " + Sa.fonte.doc.split(",")[0] + ", p." + Sa.fonte.pagina } : { ok: false, motivo: Sa.motivo };
}
var Ta = Qa.bancada ? ((Na.bancadas || {})[Qa.bancada] || {}).fonte : Qa.fonte, Ua = Qa.bancada ? ((Na.bancadas || {})[Qa.bancada] || {}).altura_cm : Qa.altura_cm;
if (!(Ua > 0) || !Ta) return { ok: false, motivo: "regra de altura sem número ou sem fonte (" + k(Ka) + ")" };
return { ok: true, valor: Ua / q, piso: false, origem: k(Oa.origem), fonte: Ta, texto: Ta.doc.split(":")[0] + (Ta.tipo === "referencia_de_mercado" ? " (referência de mercado)" : "") };
}
function D(Ka) { var La = Ka ? u()[Ka] : null; return La && La.aparelhoNorma ? La.aparelhoNorma : Ka; }
var E = { pia_cozinha: "pia de cozinha", tanque: "tanque / lavanderia", lavatorio: "lavatório" };
function F(Ka) { Ka = k(Ka).toLowerCase(); return (Ka.normalize ? Ka.normalize("NFD").replace(/[̀-ͯ]/g, "") : Ka).replace(/[^a-z0-9]+/g, " ").trim(); }
function G(Ka) {
var La = " " + F(Ka) + " ";
if (/ (tanque|lavanderia|lavander) /.test(La)) return "tanque";
if (/ lavatorio /.test(La)) return "lavatorio";
if (/ (pia|cozinha) /.test(La)) return "pia_cozinha";
return null;
}
var H = / (lavanderia|lavander|area de servico|area servico|area serv|a servico|a serv|as|a s) /;
function I(Ka, La, Ma) {
var Na = D(La);
if (!Na || !E[Na]) return { aparelho: Na, uso: Na, origem: "kit" };
var Oa = Ka && Ka.inst && Ka.inst.Uso != null && k(Ka.inst.Uso) !== "" ? G(Ka.inst.Uso) : null;
if (Oa) return { aparelho: Oa, uso: Oa, origem: "manual" };
if (Na === "pia_cozinha") {
var Pa = " " + F((Ka && Ka.famId) + " " + (Ka && Ka.tipoId)) + " ";
if (H.test(" " + F(Ma) + " ")) return { aparelho: "tanque", uso: "tanque", origem: "ambiente lavanderia/área de serviço" };
if (/ (tanque|lavanderia|lavander) /.test(Pa)) return { aparelho: "tanque", uso: "tanque", origem: "família de tanque/cuba de lavanderia" };
}
return { aparelho: Na, uso: Na, origem: "kit" };
}
function J(Ka, La) {
if (Ka !== "mictorio") return null;
var Ma = b("HidES", "./hides.js"), Na = Ma && Ma.mictorioDe ? Ma.mictorioDe(La || {}) : null;
return Na ? Na.aparelho : null;
}
function K(Ka, La) { return i(Ka && Ka.familias).filter(function (Ma) { return String(Ma.id) === String(La); })[0] || null; }
var L = { fn: null, m: null, t: 0 };
function M(Ka, La) {
try {
if (typeof Ka !== "function") return null;
var Ma = Date.now();
if (L.fn !== Ka || !L.m || Ma - L.t > 60000) { L.fn = Ka; L.m = {}; }
L.t = Ma;
var Na = String(La.famId) + "|" + String(La.tipoId) + "|" + JSON.stringify(La.inst === undefined ? null : La.inst);
if (Object.prototype.hasOwnProperty.call(L.m, Na)) return L.m[Na];
return (L.m[Na] = Ka(La.famId, La.tipoId, La.inst));
} catch (Oa) { return null; }
}
function N(Ka, La, Ma) {
var Na = M(Ka, La); if (!Na) return [];
var Oa = Ma || La;
return c().conectoresDe(Na, { id: La.id, x: Oa.x, y: Oa.y, z: Oa.z, rotY: Oa.rotY }).map(function (Pa) { Pa.cid = c().cidDoPonto(Pa.id); return Pa; });
}
function O(Ka, La) { return Ka.filter(function (Ma) { return Ma.cid === La; })[0] || null; }
function P(Ka, La) { return Ka.filter(function (Ma) { return Ma.sistema === La; })[0] || null; }
function Q(Ka, La, Ma, Na) { var Oa = Math.cos(j(Ka.rotY, 0)), Pa = Math.sin(j(Ka.rotY, 0)); return { x: n(j(Ka.x, 0) + La * Oa + Na * Pa), y: n(j(Ka.y, 0) + Ma), z: n(j(Ka.z, 0) - La * Pa + Na * Oa) }; }
function R(Ka) { var La = Math.cos(j(Ka.rotY, 0)), Ma = Math.sin(j(Ka.rotY, 0)); return { x: n(-Ma), z: n(-La) }; }
function S(Ka) { return { x: -Ka.z, z: Ka.x }; }
function T(Ka, La, Ma, Na) { return { x: n(Ka.x + La.x * Ma), y: n(Na == null ? Ka.y : Na), z: n(Ka.z + La.z * Ma) }; }
function U(Ka, La, Ma) {
var Na = M(La, Ma), Oa = Na && Na.valores; if (!Oa || Oa.Distancia_parede == null) return null;
var Pa = Ma.inst || {};
if (Pa.Distancia_parede != null && !Pa.Distancia_parede_auto) return null;
var Qa = R(Ma), Ra = { x: j(Ma.x, 0), z: j(Ma.z, 0) }, Sa = j(Ma.y, 0), Ta = null, Ua = t(null, "alcanceParedeCuba");
V(Ka).forEach(function (Xa) {
if (!(Sa >= Xa.base - p && Sa <= Xa.topo + p)) return;
var Ya = Xa.p2.x - Xa.p1.x, Za = Xa.p2.z - Xa.p1.z, _a = Math.sqrt(Ya * Ya + Za * Za); if (_a < p) return;
var $a = { x: Ya / _a, z: Za / _a }, ab = { x: -$a.z, z: $a.x }, bb = Qa.x * ab.x + Qa.z * ab.z;
if (Math.abs(bb) < t(null, "paralelaCos")) return;
var cb = -((Ra.x - Xa.p1.x) * ab.x + (Ra.z - Xa.p1.z) * ab.z) / bb, db = cb - (Xa.esp / 2) / Math.abs(bb);
if (!(db > p && db <= Ua)) return;
var eb = (Ra.x + Qa.x * cb - Xa.p1.x) * $a.x + (Ra.z + Qa.z * cb - Xa.p1.z) * $a.z;
if (eb < -p || eb > _a + p) return;
if (Ta == null || db < Ta) Ta = db;
});
if (Ta == null) return null;
Ta = n(Ta);
if (Math.abs(Ta - j(Oa.Distancia_parede, 0)) < t(null, "tolParedeCuba")) return null;
var Va = l(Ma), Wa = { Distancia_parede: Ta, Distancia_parede_auto: 1 };
Va.inst = Object.assign({}, Pa, Wa);
return { fi: Va, inst: Wa, valor: Ta };
}
function V(Ka) {
return i(Ka && Ka.caixas).filter(function (La) { return La && La.tipo === "parede" && !La.shaft && !(La.faseDemolida && String(La.faseDemolida) !== "Nenhum"); }) .map(function (La) {
var Ma = Math.cos(j(La.rotY, 0)), Na = Math.sin(j(La.rotY, 0)), Oa = j(La.comprimento, 0) / 2, Pa = j(La.altura, 0);
return { id: La.id, c: La, p1: { x: La.cx - Oa * Ma, z: La.cz + Oa * Na }, p2: { x: La.cx + Oa * Ma, z: La.cz - Oa * Na }, esp: j(La.espessura, 0), base: La.cy - Pa / 2, topo: La.cy + Pa / 2 };
});
}
function W(Ka, La, Ma) { var Na = Ma.x - La.x, Oa = Ma.z - La.z, Pa = Na * Na + Oa * Oa, Qa = Pa > 0 ? ((Ka.x - La.x) * Na + (Ka.z - La.z) * Oa) / Pa : 0; Qa = Math.max(0, Math.min(1, Qa)); var Ra = La.x + Na * Qa, Sa = La.z + Oa * Qa; return Math.sqrt((Ka.x - Ra) * (Ka.x - Ra) + (Ka.z - Sa) * (Ka.z - Sa)); }
function X(Ka, La, Ma) {
var Na = t(null, "tolFace"), Oa = null, Pa = Infinity;
var Qa = 2;
V(Ka).forEach(function (Ra) {
var Sa = W(La, Ra.p1, Ra.p2) - Ra.esp / 2; if (!(Math.abs(Sa) <= Na + p)) return;
if (Ma != null && !(Ma >= Ra.base - Na && Ma <= Ra.topo + Na)) return;
var Ta = Ma == null || (Ma >= Ra.base - p && Ma < Ra.topo - p) ? 0 : 1;
if (Ta < Qa || (Ta === Qa && Math.abs(Sa) < Pa)) { Qa = Ta; Pa = Math.abs(Sa); Oa = Ra; }
});
return Oa;
}
function Y(Ka, La) { var Ma = false; for (var Na = 0, Oa = La.length - 1; Na < La.length; Oa = Na++) { var Pa = La[Na], Qa = La[Oa]; if (((Pa.z > Ka.z) !== (Qa.z > Ka.z)) && (Ka.x < (Qa.x - Pa.x) * (Ka.z - Pa.z) / (Qa.z - Pa.z) + Pa.x)) Ma = !Ma; } return Ma; }
var Z = 0.05;
var _ = 0.6;
function $(Ka, La) {
var Ma = i(Ka && Ka.ambientes).filter(function (Pa) { return Pa && Pa.calc && i(Pa.calc.contorno).length >= 3 && Y(La, Pa.calc.contorno); });
if (!Ma.length || !La || La.y == null || !isFinite(+La.y)) return Ma[0] || null;
var Na = +La.y, Oa = null;
Ma.forEach(function (Pa) {
var Qa = j(Pa.calc.base, 0), Ra = j(Pa.calc.topo, Infinity);
if (Na < Qa - _ - p || Na >= Ra + Z) return;
if (!Oa || Qa > j(Oa.calc.base, 0)) Oa = Pa;
});
return Oa;
}
function aa(Ka, La) {
var Ma = $(Ka, La);
if (Ma || !La || La.famId == null || !y(La.famId, La.tipoId)) return Ma;
var Na = j(La.rotY, 0), Oa = t(null, "sondaFrente");
var Pa = { x: j(La.x, 0) + Oa * Math.sin(Na), z: j(La.z, 0) + Oa * Math.cos(Na), y: La.y };
return $(Ka, Pa) || ba(Ka, Pa, t(null, "bordaAmbiente")) || ba(Ka, La, t(null, "bordaAmbiente"));
}
function ba(Ka, La, Ma) {
var Na = La && La.y != null && isFinite(+La.y) ? +La.y : null, Oa = null, Pa = Infinity;
i(Ka && Ka.ambientes).forEach(function (Qa) {
var Ra = Qa && Qa.calc ? i(Qa.calc.contorno) : []; if (Ra.length < 3) return;
if (Na != null) { var Sa = j(Qa.calc.base, 0), Ta = j(Qa.calc.topo, Infinity); if (Na < Sa - _ - p || Na >= Ta + Z) return; }
for (var Ua = 0; Ua < Ra.length; Ua++) { var Va = ca(La, Ra[Ua], Ra[(Ua + 1) % Ra.length]); if (Va < Pa) { Pa = Va; Oa = Qa; } }
});
return Pa <= Ma ? Oa : null;
}
function ca(Ka, La, Ma) {
var Na = Ma.x - La.x, Oa = Ma.z - La.z, Pa = Na * Na + Oa * Oa, Qa = Pa ? ((j(Ka.x, 0) - La.x) * Na + (j(Ka.z, 0) - La.z) * Oa) / Pa : 0;
Qa = Math.max(0, Math.min(1, Qa)); var Ra = j(Ka.x, 0) - (La.x + Qa * Na), Sa = j(Ka.z, 0) - (La.z + Qa * Oa); return Math.sqrt(Ra * Ra + Sa * Sa);
}
var da = 0.001;
function ea(Ka, La) {
if (La) { var Ma = C(La.famId, fa(La)); if (Ma.ok && !Ma.piso) return false; }
return !!(Ka && Ka.caixa && isFinite(Ka.caixa.y0) && Math.abs(Ka.caixa.y0) <= da);
}
function fa(Ka) { var La = qa(Ka.famId, null, Ka.tipoId); return La ? La.nome : ""; }
function ga(Ka, La) { var Ma = j(Ka.x, 0) - j(La.x, 0), Na = j(Ka.z, 0) - j(La.z, 0); return Math.sqrt(Ma * Ma + Na * Na); }
function ha(Ka, La, Ma, Na) {
var Oa = M(La, Ma);
if (ea(Oa, Ma)) return { ok: true, y: n(j(Ma.y, 0)), origem: "base do próprio aparelho (de piso)" };
var Pa = aa(Ka, Ma);
var Qa = j(Ma.y, 0);
function Ra(Va) {
return i(Ka && Ka.familias).filter(function (Wa) { var Xa = j(Wa.y, 0); return Wa.id !== Ma.id && ea(M(La, Wa), Wa) && Xa <= Qa + p && Qa - Xa < t(null, "peDireito") && (!Va || aa(Ka, Wa) === Va); })
.sort(function (Wa, Xa) { return ga(Wa, Ma) - ga(Xa, Ma); })[0];
}
if (Pa) {
var Sa = Ra(Pa);
if (Sa) return { ok: true, y: n(j(Sa.y, 0)), origem: "base do aparelho de piso " + Sa.id + " (mesmo ambiente)" };
}
if (Pa && isFinite(j(Pa.calc.base, NaN))) return { ok: true, y: n(j(Pa.calc.base, 0)), origem: "base do ambiente " + (Pa.nome || Pa.id) };
var Ta = Na ? X(Ka, Na, j(Ma.y, null)) : null;
if (Ta) return { ok: true, y: n(Ta.base), origem: "base da parede " + Ta.id };
var Ua = Ra(null);
if (Ua && ga(Ua, Ma) <= t(null, "raioAmbiente")) return { ok: true, y: n(j(Ua.y, 0)), origem: "base do aparelho de piso " + Ua.id + " (mesmo ambiente)" };
return { ok: false, motivo: "não achei o piso do aparelho " + Ma.id + " (sem parede, ambiente ou louça de piso perto)" };
}
r.raioAmbiente = 4.0;
function ia(Ka, La) {
if (!La) return [];
var Ma = V(Ka);
function Na(Sa, Ta) { return Ma.some(function (Ua) { var Va = Ta.x - Sa.x, Wa = Ta.z - Sa.z, Xa = Ua.p2.x - Ua.p1.x, Ya = Ua.p2.z - Ua.p1.z, Za = Va * Ya - Wa * Xa; if (Math.abs(Za) < 1e-9) return false; var _a = Ua.p1.x - Sa.x, $a = Ua.p1.z - Sa.z, ab = (_a * Ya - $a * Xa) / Za, bb = (_a * Wa - $a * Va) / Za; return ab > 1e-6 && ab < 1 - 1e-6 && bb > 1e-6 && bb < 1 - 1e-6; }); }
function Oa(Sa) { var Ta = null; Ma.forEach(function (Ua) { if (Ua.base <= Sa + 1e-6 && Ua.topo > Sa + 1e-6 && (Ta == null || Ua.base > Ta)) Ta = Ua.base; }); return Ta; }
var Pa = { x: j(La.x, 0), z: j(La.z, 0) }, Qa = Oa(j(La.y, 0));
function Ra(Sa) { var Ta = Oa(j(Sa.y, 0)); return Qa != null && Ta != null ? Math.abs(Qa - Ta) < 0.01 : Math.abs(j(Sa.y, 0) - j(La.y, 0)) <= t(null, "peDireito") / 2; }
return i(Ka.familias).filter(function (Sa) { if (!Sa || Sa.id === La.id) return false; var Ta = { x: j(Sa.x, 0), z: j(Sa.z, 0) }; return ga(Ta, Pa) <= r.raioAmbiente && !!y(Sa.famId, Sa.tipoId) && Ra(Sa) && !Na(Pa, Ta); }).map(function (Sa) { return { x: j(Sa.x, 0), z: j(Sa.z, 0) }; });
}
function ja(Ka, La, Ma) {
var Na = null;
i(Ka && Ka.telhados).forEach(function (Oa) {
i(Oa && Oa.aguasCalc).forEach(function (Pa) {
if (!Pa || !Pa.plano) return;
var Qa = i(Pa.pecas).some(function (Sa) {
var Ta = i(Sa.pts), Ua = false;
for (var Va = 0, Wa = Ta.length - 1; Va < Ta.length; Wa = Va++) { var Xa = Ta[Va], Ya = Ta[Wa]; if (((Xa.z > Ma) !== (Ya.z > Ma)) && (La < (Ya.x - Xa.x) * (Ma - Xa.z) / (Ya.z - Xa.z) + Xa.x)) Ua = !Ua; }
return Ua;
});
if (!Qa) return;
var Ra = j(Pa.plano.a, 0) + j(Pa.plano.bx, 0) * La + j(Pa.plano.bz, 0) * Ma;
if (!Na || Ra < Na.y) Na = { y: Ra, id: String(Oa.id) };
});
});
return Na;
}
function ka(Ka, La, Ma) {
var Na = null;
i(Ka && Ka.forros).forEach(function (Oa) {
var Pa = i(Oa && Oa.contorno), Qa = false;
for (var Ra = 0, Sa = Pa.length - 1; Ra < Pa.length; Sa = Ra++) { var Ta = Pa[Ra], Ua = Pa[Sa]; if (((Ta.z > Ma) !== (Ua.z > Ma)) && (La < (Ua.x - Ta.x) * (Ma - Ta.z) / (Ua.z - Ta.z) + Ta.x)) Qa = !Qa; }
if (!Qa) return;
var Va = j(Oa.base, 0) + j(Oa.deslocNivel, 0);
if (Va > 0 && (!Na || Va < Na.y)) Na = { y: Va, id: String(Oa.id) };
});
return Na;
}
function la(Ka, La, Ma) {
var Na = i(Ka && Ka.caixas).filter(function (Va) { return Va && Va.tipo === "laje" && !(Va.faseDemolida && String(Va.faseDemolida) !== "Nenhum"); }), Oa = null;
Na.forEach(function (Va) {
var Wa = Math.cos(j(Va.rotY, 0)), Xa = Math.sin(j(Va.rotY, 0)), Ya = j(Va.comprimento, 0) / 2, Za = j(Va.espessura, 0) / 2, _a = [], $a = [];
[[-Ya, -Za], [Ya, -Za], [Ya, Za], [-Ya, Za]].forEach(function (bb) { _a.push(Va.cx + bb[0] * Wa + bb[1] * Xa); $a.push(Va.cz - bb[0] * Xa + bb[1] * Wa); });
var ab = Va.cy - j(Va.altura, 0) / 2;
if (La.x >= Math.min.apply(null, _a) - p && La.x <= Math.max.apply(null, _a) + p && La.z >= Math.min.apply(null, $a) - p && La.z <= Math.max.apply(null, $a) + p &&
ab > Ma + t(null, "peDireito") / 2 && (!Oa || ab < Oa.y)) Oa = { y: ab, origem: "fundo da laje " + Va.id };
});
var Pa = ja(Ka, La.x, La.z), Qa = Pa ? n(Pa.y - t(null, "folgaTelhado")) : null;
var Ra = null;
if (Pa) [[0, 0], [0.3, 0], [-0.3, 0], [0, 0.3], [0, -0.3]].forEach(function (Va) { if (!Ra) Ra = ka(Ka, La.x + Va[0], La.z + Va[1]); });
if (Ra && Ra.y > Ma + p && Ra.y < Qa) { Pa = { y: Ra.y + t(null, "folgaTelhado"), id: Pa.id, forro: Ra.id }; Qa = Ra.y; }
var Sa = Pa && Qa > Ma + p ? { y: Qa, origem: Pa.forro ? "forro " + Pa.forro + " (" + o(Qa) + " m), abaixo do telhado " + Pa.id + " — o tubo corre no entreforro, abaixo da cobertura" : "face de baixo do telhado " + Pa.id + " (" + o(Pa.y) + " m) menos " + o(t(null, "folgaTelhado")) + " m — o tubo corre abaixo da cobertura" } : null;
if (Oa) return Sa && Sa.y < Oa.y ? Sa : Oa;
var Ta = X(Ka, La, Ma + t(null, "peDireito") / 2);
var Ua = Ta && Ta.topo > Ma + p ? { y: Ta.topo, origem: "topo da parede " + Ta.id } : null;
if (Sa && Ua) return Sa.y < Ua.y ? Sa : Ua;
if (Sa || Ua) return Sa || Ua;
return { y: Ma + t(null, "peDireito"), origem: "pé-direito assumido de " + o(t(null, "peDireito")) + " m (sem laje nem parede no modelo — informe o do projeto)", assumido: true };
}
function ma(Ka, La, Ma, Na) {
var Oa = Ka.consulta("es.aparelhos", { aparelho: La }, "dn_min", "kit: " + La);
if (Oa.ok) return { dn: j(Oa.valor, 0), fonte: Oa.fonte };
if (Ma && Ma.dn > 0) return { dn: Ma.dn, fonte: { doc: "conector da família (catálogo)" } };
Na.push({ chave: "es.aparelhos[" + La + "].dn_min", motivo: "DN do ramal de descarga de " + La + " sem tabela nem DN no conector", elementos: [] });
return null;
}
function na(Ka, La, Ma, Na) {
var Oa = b("HidNormas"), Pa = function (Sa) { return Oa && Oa.consulta ? Oa.consulta(Sa, { aparelho: La }, "dn_min") : { ok: false }; };
if (Oa && Oa.consulta && !Pa("af.aparelhos.dn_min").ok && !Pa("af.aparelhos").ok && Pa("af.aparelhos.dn_min_fabricante").ok) { var Qa = Ka.consulta("af.aparelhos.dn_min_fabricante", { aparelho: La }, "dn_min", "kit: " + La); if (Qa.ok) return j(Qa.valor, 0); }
var Ra = Ka.consulta("af.aparelhos.dn_min", { aparelho: La }, "dn_min", "kit: " + La);
if (!Ra.ok) Ra = Ka.consulta("af.aparelhos", { aparelho: La }, "dn_min", "kit: " + La);
if (Ra.ok) return j(Ra.valor, 0);
if (Ma && Ma.dn > 0) return Ma.dn;
Na.push({ chave: "af.aparelhos.dn_min[" + La + "]", motivo: "DN do sub-ramal de " + La + " sem tabela nem DN no ponto: usado o padrão do PVC soldável — rode o dimensionamento", elementos: [] });
return c().MATERIAIS.pvc_soldavel.dn;
}
function oa(Ka) {
var La = (c().BITOLA_REF || {}).pvc_soldavel || {}, Ma = null;
Object.keys(La).forEach(function (Na) { if (La[Na] === Ka) Ma = j(Na, null); });
return Ma;
}
function pa(Ka) {
var La = h(), Ma = (Ka && Ka.valores) || {};
var Na = La && La.porCodigo && Ma.Fabricante && Ma.Codigo ? La.porCodigo(Ma.Fabricante, Ma.Codigo) : null;
if (Na && Na.dados && Na.dados.bitola_pol) return { bitola: String(Na.dados.bitola_pol), fonte: Ma.Fabricante + " " + Ma.Codigo + (Na.pagina ? " (p." + Na.pagina + ")" : "") };
var Oa = /\((\d+(?:\s\d\/\d)?|\d\/\d)\s*pol\)/i.exec(k(Ka && Ka.nome));
return Oa ? { bitola: Oa[1], fonte: "nome do produto no catálogo (" + k(Ka.nome) + ")" } : null;
}
function qa(Ka, La, Ma) {
var Na = g() && g().porId ? g().porId(Ka) : null; if (!Na) return null;
if (Ma != null) return i(Na.tipos).filter(function (Pa) { return Pa.id === Ma; })[0] || null;
var Oa = La ? i(Na.tipos).filter(function (Pa) { return La.test(k(Pa.nome)); })[0] : null;
return Oa || i(Na.tipos)[0] || null;
}
function ra(Ka, La, Ma, Na) {
var Oa = [], Pa = "k" + Ka.id + "-" + (Na ? "c" + String(Na).replace(/\W/g, "") + "-" : "");
function Qa(Ra, Sa) { Ra.kit = String(Ka.id); Ra.kitParte = Sa; Ra.kitAss = Ma; Ra.kitTipo = La; var Ta = u()[La]; if (Ta && Ta.versao != null) Ra.kitVer = Ta.versao; return Ra; }
return {
ops: Oa, pref: Pa,
trecho: function (Ra, Sa, Ta, Ua, Va, Wa, Xa, Ya) {
var Za = { op: "trecho", id: Pa + Ra, sistema: Sa, material: Ta, dn: Ua, p1: { x: n(Va.x), y: n(Va.y), z: n(Va.z) }, p2: { x: n(Wa.x), y: n(Wa.y), z: n(Wa.z) } };
Object.keys(Ya || {}).forEach(function (_a) { Za[_a] = Ya[_a]; });
Oa.push(Qa(Za, Xa)); return Za;
},
familia: function (Ra, Sa, Ta, Ua, Va, Wa) { var Xa = { op: "familia", id: Pa + Ra, famId: Sa, tipoId: Ta, x: n(Ua.x), y: n(Ua.y), z: n(Ua.z), rotY: n(j(Va, 0)), inst: {} }; Oa.push(Qa(Xa, Wa)); return Xa; },
acessorio: function (Ra, Sa, Ta, Ua, Va, Wa) { var Xa = { op: "acessorio", id: Pa + Ra, famId: Sa, tipoId: Ta, trecho: Ua.id, novoId: Ua.id + "b", x: n(Va.x), y: n(Va.y), z: n(Va.z), comprimento: c().ACESSORIO_PADRAO }; Oa.push(Qa(Xa, Wa)); return Xa; },
peca: function (Ra, Sa, Ta, Ua) { var Va = { op: "peca", id: Pa + Ra, peca: Sa, sistema: "esgoto", x: n(Ta.x), y: n(Ta.y), z: n(Ta.z) }; Oa.push(Qa(Va, Ua)); return Va; },
instancia: function (Ra, Sa) { var Ta = { op: "instancia", id: Ka.id, y: n(Ra) }; Oa.push(Qa(Ta, Sa)); return Ta; },
parametros: function (Ra, Sa) { var Ta = { op: "instancia", id: Ka.id, inst: Ra }; Oa.push(Qa(Ta, Sa)); return Ta; }
};
}
function sa(Ka, La) {
var Ma = b("BimInstColocar", "./biminstcolocar.js"); if (!Ma || !Ma.giroPara || !Ka) return 0;
return Ma.giroPara({ x: Ka.p2.x - Ka.p1.x, y: Ka.p2.y - Ka.p1.y, z: Ka.p2.z - Ka.p1.z }, La);
}
function ta(Ka, La) {
var Ma = [Ka.famId, Ka.tipoId, n(j(Ka.x, 0)), n(La != null ? La : j(Ka.y, 0)), n(j(Ka.z, 0)), n(j(Ka.rotY, 0))].join("|");
var Na = u()[y(Ka.famId, Ka.tipoId)];
if (Na && Na.porCuba) { var Oa = Ka.inst || {}, Pa = Object.keys(Oa).filter(function (Qa) { return Qa.charAt(0) !== "$"; }).sort(); Ma += "|" + Pa.map(function (Qa) { return Qa + "=" + k(Oa[Qa]); }).join(";"); }
return Ma;
}
function ua(Ka, La, Ma, Na, Oa, Pa, Qa, Ra, Sa) {
if (!Na) return null;
var Ta = T(Ma, Na, Oa);
Ra = Ra || "agua_fria"; Sa = Sa || "pvc_soldavel";
var Ua = Math.abs(Pa - Ma.y) > t(null, "margemNo") ? Ka.trecho(La + "-v", Ra, Sa, Qa, T(Ma, Na, Oa, Pa), Ta, "espera", { continua: "p1" }) : null;
Ka.trecho(La + "-t", Ra, Sa, Qa, Ta, Ma, "espera");
return Ua;
}
function va(Ka, La, Ma, Na, Oa, Pa, Qa) {
var Ra = n(Pa - t(null, "alturaEnchimento") / 2), Sa = "pvc_esgoto";
if (Na) {
var Ta = T(Ma, Na, Oa), Ua = c().declMinDn("esgoto", Qa) / 100, Va = Math.floor((Ma.y - Ua * Oa) * m - p) / m;
Ka.trecho(La + "-t", "esgoto", Sa, Qa, Ma, { x: Ta.x, y: Va, z: Ta.z }, "espera");
return Ka.trecho(La + "-v", "esgoto", Sa, Qa, { x: Ta.x, y: Va, z: Ta.z }, T(Ma, Na, Oa, Ra), "espera", { continua: "p2" });
}
return Ka.trecho(La + "-v", "esgoto", Sa, Qa, Ma, { x: Ma.x, y: Ra, z: Ma.z }, "espera", { continua: "p2" });
}
function wa(Ka) {
Ka = Ka || {};
var La = Ka.estado || {}, Ma = Ka.avaliarFam, Na = Ka.parametros || {}, Oa = K(La, Ka.famInst);
var Pa = { ok: false, tipo: null, famInst: Ka.famInst, ops: [], avisos: [], pendencias: [], decisoes: [], fontes: [], materiais: [], assinatura: null };
function Qa(td, ud, vd) { Pa.pendencias.push({ chave: td, motivo: ud, texto: ud, elementos: [String(Ka.famInst)], acao: vd || null }); }
function Ra(td, ud) { Pa.avisos.push({ texto: td, elementos: [String(Ka.famInst)], acao: ud || null }); }
function Sa(td, ud) { Pa.decisoes.push({ id: td, texto: v(td) + (ud ? " " + ud : "") }); }
function Ta(td) { if (td && td.ok && !Pa.fontes.some(function (ud) { return ud.doc === td.fonte.doc; })) Pa.fontes.push(td.fonte); }
if (!Oa) { Qa("kit.aparelho", "aparelho " + Ka.famInst + " não está no modelo"); return Pa; }
var Ua = Ka.tipo || y(Oa.famId, Oa.tipoId), Va = u()[Ua];
Pa.tipo = Ua;
if (!Va) { Qa("kit.tipo", "a família " + Oa.famId + " não tem kit (não é aparelho sanitário conhecido)"); return Pa; }
if (Va.semFicha) { Qa(Va.semFicha, "sem ficha/família para o kit de " + Va.nome); return Pa; }
if (Va.porCuba && Ka.cuba == null) return xa(Ka, Oa, Ua, Pa);
var Wa = e().contexto(), Xa = N(Ma, Oa);
var Ya = U(La, Ma, Oa);
if (Ya) { Oa = Ya.fi; Xa = N(Ma, Oa); }
if (Va.porCuba) {
var Za = String(Ka.cuba);
Xa = Xa.filter(function (td) { var ud = /^(.*?)(_\d+)?$/.exec(td.cid); return (ud[2] || "") === Za; }).map(function (td) { td.cid = td.cid.replace(/_\d+$/, ""); return td; });
}
var _a = t(Na, "embutir");
var $a = Xa.filter(function (td) { return td.parede; })[0] || null;
var ab = $a ? { x: $a.parede.x, z: $a.parede.z } : R(Oa);
var bb = b("HidEmbutido", "./biminstembutido.js"), cb = 0.60;
function db(td, ud) {
var vd = Math.max(0, j(td && td.parede && td.parede.d, 0)); if (!bb || !bb.paredeAtras || !td || !ud) return vd;
var wd = bb.paredeAtras(La, td, ud, { alcance: vd + cb }); if (!wd || Math.abs(wd.face - vd) <= t(Na, "tolParedeCuba")) return vd;
return wd.face;
}
function eb(td) { return _a + (td && td.parede ? db(td, td.parede) : 0); }
var fb = (function () {
if (Na && Na.embutirExtraAF != null && isFinite(Number(Na.embutirExtraAF))) return Math.max(0, Number(Na.embutirExtraAF));
var td = g(); if (!td || !td.porId) return 0;
return i(La && La.familias).some(function (ud) { var vd = td.porId(ud.famId); return !!vd && vd.categoria === "equipamento" && i(vd.sistemas).indexOf("agua_quente") >= 0; }) ? t(Na, "passo") : 0;
})();
function gb(td) { return eb(td) + fb; }
var hb = ha(La, Ma, Oa, $a);
if (!hb.ok) { Qa("kit.piso", hb.motivo, { tipo: "parametro", campo: "piso" }); return Pa; }
var ib = hb.y, jb = A("RG");
if (!jb.ok) Qa(jb.chave, jb.motivo);
var kb = jb.ok ? n(ib + jb.valor) : null;
var lb = j(Oa.y, 0), mb;
if (Va.agua && (Va.agua.tipo === "chuveiro" || Va.agua.tipo === "ancora") && Ka.manterAltura) { var nb = A(Va.agua.altura); Ta(nb); }
else if (Va.agua && (Va.agua.tipo === "chuveiro" || Va.agua.tipo === "ancora")) {
var nb = A(Va.agua.altura); Ta(nb);
if (!nb.ok) { Qa(nb.chave, nb.motivo); return Pa; }
var ob = O(Xa, Va.agua.conector || "af") || P(Xa, "agua_fria");
if (!ob) { Qa("kit.conector", Oa.id + " não tem ponto de água fria"); return Pa; }
var pb = ob.y - lb;
lb = n(ib + nb.valor - pb);
}
Pa.assinatura = ta(Oa, lb);
mb = ra(Oa, Ua, Pa.assinatura, Va.porCuba ? Ka.cuba : null);
if (Ya) { mb.parametros(Ya.inst, "parede"); Sa("kit.ponto.familia", "Ponto de água na parede atrás da cuba, a " + o(Ya.valor) + " m do eixo (medido no modelo)."); }
if (Math.abs(lb - j(Oa.y, 0)) > p) { mb.instancia(lb, "altura"); Xa = N(Ma, Oa, { x: Oa.x, y: lb, z: Oa.z, rotY: Oa.rotY }); }
var qb = O(Xa, (Va.esgoto || {}).conector || "esgoto") || P(Xa, "esgoto");
var rb = Va.agua || {};
if (rb.tipo === "valvula") {
var sb = O(Xa, "af") || P(Xa, "agua_fria"), tb = A(rb.altura), ub = A(rb.registro), vb = A("BS");
[tb, ub, vb].forEach(Ta);
if (!sb) Qa("kit.conector", "a bacia " + Oa.id + " não tem o ponto do tubo de ligação");
else if (!tb.ok) Qa(tb.chave, tb.motivo);
else {
var wb = qa(rb.familia, null);
if (!wb) Qa("kit.familia." + rb.familia, "família da válvula de descarga (" + rb.familia + ") não carregada");
else {
var xb = pa(wb), yb = xb ? oa(xb.bitola) : null;
if (!yb) { Qa("kit.valvula.bitola", "bitola da válvula " + k(wb.nome) + " sem correspondência com o PVC soldável (NBR 5648) — informe o DN"); yb = null; }
var zb = sb.parede ? { x: sb.parede.x, z: sb.parede.z } : ab, Ab = eb(sb), Bb = n(ib + tb.valor);
var Cb = { x: sb.x, y: Bb, z: sb.z };
var Db = mb.familia("vd", rb.familia, wb.id, Cb, Oa.rotY, "valvula");
var Eb = la(La, Cb, ib), Fb = n(Eb.y - t(Na, "margemTopo"));
if (Eb.assumido) Ra("ponto de espera da válvula no " + Eb.origem, { tipo: "parametro", campo: "peDireito" });
if (yb) {
Db.inst = { Embutir: n(Ab) };
var Gb = N(Ma, { id: Db.id, famId: Db.famId, tipoId: Db.tipoId, inst: Db.inst, x: Db.x, y: Db.y, z: Db.z, rotY: Db.rotY });
var Hb = O(Gb, "af"), Ib = O(Gb, "descarga");
var Jb = Hb ? { x: Hb.x, y: Hb.y, z: Hb.z } : T(Cb, zb, Ab);
var Kb = mb.trecho("vd-ramal", "agua_fria", "pvc_soldavel", yb, { x: Jb.x, y: Fb, z: Jb.z }, Jb, "valvula", { continua: "p1" });
if (ub.ok && ib + ub.valor > Jb.y + t(Na, "margemNo") && ib + ub.valor < Fb - t(Na, "margemNo")) mb.acessorio("vd-rg", "ra-registro-gaveta", "acabamento", Kb, { x: Jb.x, y: n(ib + ub.valor), z: Jb.z }, "valvula");
else if (ub.ok) Ra("registro de gaveta da válvula não coube entre a válvula (" + o(Jb.y) + " m) e a espera (" + o(Fb) + " m): ponha à mão");
var Lb = T(sb, zb, Ab), Mb = c().MATERIAIS.pvc_descarga.dn;
var Nb = Ib ? { x: Ib.x, y: Ib.y, z: Ib.z } : { x: Lb.x, y: n(Bb - t(Na, "folgaValvula")), z: Lb.z };
if (Nb.y > sb.y + t(Na, "margemNo")) {
var Ob = { x: Nb.x, y: Lb.y, z: Nb.z };
mb.trecho("vd-desc", "agua_fria", "pvc_descarga", Mb, Nb, { x: Ob.x, y: sb.y, z: Ob.z }, "descida");
if (ga(Ob, sb) > p) mb.trecho("vd-desct", "agua_fria", "pvc_descarga", Mb, { x: Ob.x, y: sb.y, z: Ob.z }, { x: sb.x, y: sb.y, z: sb.z }, "descida");
}
Pa.materiais.push({ item: "Válvula de descarga " + k(wb.nome), fonte: xb ? xb.fonte : "" });
Pa.materiais.push({ item: "Tubo PVC soldável DE " + yb + " (bitola " + xb.bitola + "): coluna/ramal exclusivo acima da válvula", fonte: "NBR 5648 (DE × referência, biminst)" });
var Pb = n(Nb.y - sb.y);
Pa.materiais.push({ item: "Tubo de descida com joelho azul 1 1/2\" x 82 cm (com anéis)", fonte: "peça de catálogo (aecweb TVDV 120798; Krona acessórios 01/2023); SINAPI sem composição (pendente)" });
if (Pb > 0.82 + 1e-6) Ra("a descida da válvula à bacia pede " + o(Pb * 100) + " cm e a peça de catálogo tem 82 cm: cortar/emendar — a conferir");
Pa.materiais.push({ item: "Ligação à entrada da bacia (espude/luva com anel)", fonte: "acessório da bacia; a conferir com o catálogo" });
}
Sa("kit.valvula.ponto", "Válvula " + k(wb.nome) + " a " + o(tb.valor) + " m (" + tb.fonte.doc.split(",")[0] + ", p." + tb.fonte.pagina + (tb.conferencias.length ? "; " + tb.conferencias.join("; ") : "") + ").");
Sa("kit.valvula.ramal_exclusivo", "Espera em " + o(Fb) + " m (" + Eb.origem + ").");
if (ub.ok) Sa("kit.valvula.registro", "Registro a " + o(ub.valor) + " m.");
Sa("kit.valvula.descida", "Ponto da bacia a " + o(sb.y - ib) + " m (conector da família)" + (vb.ok ? "; Tigre BS = " + o(vb.valor) + " m" : "") + ".");
Pa.pontoAgua = { famInst: Db.id, aparelho: "bacia_valvula" };
}
}
} else if (rb.tipo === "ponto") {
var Qb = O(Xa, rb.conector || "af") || P(Xa, "agua_fria");
if (!Qb) Qa("kit.conector", Oa.id + " sem ponto de água fria na família");
else if (kb != null) {
var Rb = na(Wa, Va.aparelhoNorma || Ua, Qb, Pa.pendencias);
ua(mb, "af", Qb, Qb.parede ? { x: Qb.parede.x, z: Qb.parede.z } : ab, gb(Qb), kb, Rb);
var Sb = rb.quente ? O(Xa, rb.quente) : null;
if (Sb) ua(mb, "aq", Sb, Sb.parede ? { x: Sb.parede.x, z: Sb.parede.z } : ab, eb(Sb), kb, Rb, "agua_quente", c().SISTEMAS && c().SISTEMAS.agua_quente ? c().SISTEMAS.agua_quente.material : "ppr");
Sa("kit.ponto.familia", "Água a " + o(Qb.y - ib) + " m do piso (conector da família)" + (rb.engate ? "; engate flexível da caixa acoplada (acessório da louça)" : "") + ".");
if (rb.engate) Pa.materiais.push({ item: "Engate flexível (ligação da caixa acoplada ao ponto)", fonte: "acessório da bacia" });
}
} else if (rb.tipo === "chuveiro") {
var Tb = O(Xa, rb.conector || "af") || P(Xa, "agua_fria"), Ub = A(rb.registro); Ta(Ub);
if (!Ub.ok) Qa(Ub.chave, Ub.motivo);
else if (Tb) {
var Vb = Tb.parede ? { x: Tb.parede.x, z: Tb.parede.z } : ab, Wb = gb(Tb), Xb = T(Tb, Vb, Wb), Yb = n(ib + Ub.valor);
var Zb = c().ACESSORIO_PADRAO, _b = n(Yb - Zb / 2 - t(Na, "margemNo"));
var kb = t(Na, "alturaRamalAF"), $b = Yb;
if (Na.chuveiroNaAlturaDoRamal !== false && isFinite(kb) && ib + kb > _b + p && ib + kb + Zb / 2 + t(Na, "margemNo") < Xb.y - t(Na, "margemNo")) { _b = n(ib + kb); $b = n(_b + Zb / 2 + t(Na, "margemNo")); }
var ac = S(Vb), bc = Ka.vizinhos ? i(Ka.vizinhos) : ia(La, Oa);
if (bc.length) { var cc = 0, dc = 0; bc.forEach(function (td) { cc += td.x; dc += td.z; }); cc /= bc.length; dc /= bc.length; if ((cc - Xb.x) * ac.x + (dc - Xb.z) * ac.z < 0) ac = { x: -ac.x, z: -ac.z }; }
var ec = na(Wa, "chuveiro", Tb, Pa.pendencias);
mb.trecho("ch-toco", "agua_fria", "pvc_soldavel", ec, Xb, Tb, "chuveiro");
var fc = mb.trecho("ch-sobe", "agua_fria", "pvc_soldavel", ec, { x: Xb.x, y: _b, z: Xb.z }, Xb, "chuveiro");
mb.acessorio("ch-rp", "ra-registro-pressao", "acabamento", fc, { x: Xb.x, y: $b, z: Xb.z }, "chuveiro");
var gc = t(Na, "lateralChuveiro"), hc = { x: n(Xb.x + ac.x * gc), y: _b, z: n(Xb.z + ac.z * gc) };
mb.trecho("ch-espera", "agua_fria", "pvc_soldavel", ec, hc, { x: Xb.x, y: _b, z: Xb.z }, "chuveiro", { continua: "p1" });
Pa.esperaChuveiro = hc;
Sa("kit.chuveiro.altura", "Ponto a " + o(nb.valor) + " m (" + nb.fonte.doc.split(",")[0] + ", p." + nb.fonte.pagina + ").");
Sa("kit.chuveiro.registro", "Registro de pressão a " + o($b - ib) + " m" + ($b !== Yb ? " (acima da espera, que fica na altura do ramal)" : "") + "; espera lateral a " + o(gc) + " m.");
Pa.materiais.push({ item: "Registro de pressão com acabamento (chuveiro)", fonte: "kit" });
}
} else if (rb.tipo === "ancora") {
var ic = P(Xa, "agua_fria");
if (ic && kb != null) ua(mb, "mq-af", ic, ic.parede ? { x: ic.parede.x, z: ic.parede.z } : ab, gb(ic), kb, na(Wa, Ua, ic, Pa.pendencias));
Pa.pontoAgua = { famInst: Oa.id, aparelho: Ua };
Sa("kit.torneira.altura", "Ponto da máquina a " + o(nb.valor) + " m (" + nb.fonte.doc.split(",")[0] + ", p." + nb.fonte.pagina + ").");
} else if (rb.tipo === "torneira") {
var jc = A(rb.altura); Ta(jc);
if (!jc.ok) Qa(jc.chave, jc.motivo);
else {
var kc = Ua === "pia_cozinha" ? /Cozinha de Parede/i : /Tanque|M[áa]quina|Jardim/i, lc = qa(rb.familia, kc);
if (!lc) Qa("kit.familia." + rb.familia, "família de torneira (" + rb.familia + ") não carregada");
else {
var mc = qb && qb.parede ? qb : null, nc = mc ? { x: mc.parede.x, z: mc.parede.z } : ab;
var oc = mc ? { x: mc.x, z: mc.z } : (function () { var td = M(Ma, Oa), ud = td && td.caixa ? td.caixa.z0 : 0; return Q(Oa, 0, 0, ud); })();
var pc = { x: n(oc.x), y: n(ib + jc.valor), z: n(oc.z) };
var qc = mb.familia("tn", rb.familia, lc.id, pc, Oa.rotY, "torneira");
if (kb != null) {
var rc = N(Ma, { id: qc.id, famId: qc.famId, tipoId: qc.tipoId, inst: {}, x: pc.x, y: pc.y, z: pc.z, rotY: qc.rotY }), sc = P(rc, "agua_fria") || pc;
ua(mb, "tn-af", { x: sc.x, y: sc.y, z: sc.z }, nc, _a + fb, kb, na(Wa, Ua, sc, Pa.pendencias));
}
Pa.pontoAgua = { famInst: qc.id, aparelho: Ua };
Sa("kit.torneira.altura", "Torneira " + k(lc.nome) + " a " + o(jc.valor) + " m (" + jc.fonte.doc.split(",")[0] + ", p." + jc.fonte.pagina + ").");
}
}
}
var tc = Va.esgoto || {};
if (tc.tipo === "saida_piso" || tc.tipo === "saida_parede") {
if (!qb) Qa("kit.conector", Oa.id + " sem ponto de esgoto na família");
else {
var uc = Va.aparelhoNorma || (Ua === "bacia_valvula" ? "bacia_valvula" : (Ua === "bacia_caixa_acoplada" ? "bacia_caixa_acoplada" : Ua));
if (Ua === "mictorio") {
var bb = b("HidES", "./hides.js"), vc = bb && bb.mictorioDe ? bb.mictorioDe(Oa.inst) : null;
if (vc) { uc = vc.aparelho; Sa("kit.mictorio.descarga", vc.texto + "."); }
else Qa("mictorio.tipo_descarga", "mictório: informe o tipo de descarga (válvula, caixa ou automática) — a NBR 8160 dá UHC e DN diferentes");
}
var wc = ma(Wa, uc, qb, Pa.pendencias);
if (wc) {
var xc = qb.parede ? { x: qb.parede.x, z: qb.parede.z } : null, yc = eb(qb);
if (!xc && tc.tipo === "saida_parede" && bb && bb.paredeAtras) { var zc = bb.paredeAtras(La, qb, R(Oa), { alcance: cb }); if (zc) { xc = zc.n; yc = _a + zc.face; } }
va(mb, "es", qb, xc, yc, ib, wc.dn);
if (Ua === "bacia_valvula" || Ua === "bacia_caixa_acoplada") Sa("kit.esgoto.bacia", "DN " + wc.dn + " (" + (wc.fonte && wc.fonte.norma ? wc.fonte.norma : (wc.fonte && wc.fonte.doc) || "") + ").");
else if (tc.destino === "caixa_gordura") Sa("kit.esgoto.caixa_gordura");
else if (tc.destino === "caixa_sifonada") Sa("kit.esgoto.caixa_sifonada", "Ramal de descarga DN " + wc.dn + ".");
}
}
} else if (tc.tipo === "ralo_box" || tc.tipo === "ralo_piso") {
var Ac = M(Ma, Oa), Bc = tc.tipo === "ralo_box" && Ac ? (Ac.caixaObstaculo || Ac.caixa) : null, Cc = Bc ? Math.max(j(Bc.z1, 0), t(Na, "afastRaloParede")) - (j(Bc.x1, 0) - j(Bc.x0, 0)) / 2 : t(Na, "afastRaloParede");
Cc = Math.max(Cc, t(Na, "afastRaloParede"));
var Dc = Q(Oa, 0, 0, Cc); Dc.y = ib;
var Ec = b("HidNivel", "./hidnivel.js"); if (Ec) Dc.y = Ec.em(La, Dc, ib, Na).y;
var Fc = Ka.gerados || {}, Gc = i(La.instalacoes && La.instalacoes.pecas).filter(function (td) {
return td && td.sistema === "esgoto" && s[td.peca] && String(td.id).indexOf(mb.pref) !== 0 && !Fc[String(td.id)] &&
ga(td, Dc) <= t(Na, "raioRaloExistente") && Math.abs(j(td.y, 0) - Dc.y) <= t(Na, "margemNo") * 2;
}).sort(function (td, ud) { return ga(td, Dc) - ga(ud, Dc); })[0];
var Hc = b("HidAmbiente", "./hidambiente.js");
if (!Gc && Hc && Hc.dispositivosFamilia) Gc = Hc.dispositivosFamilia(La).filter(function (td) {
var ud = Na && Na.ralosLigados && Na.ralosLigados[td.id] ? t(Na, "raioRaloLigado") : t(Na, "raioRaloExistente");
if (td.tipo === "caixa_sifonada") ud = t(Na, "raioRaloExistente");
return s[td.tipo] && !Fc[td.id] && ga(td.f, Dc) <= ud && Math.abs(j(td.f.y, 0) - Dc.y) <= t(Na, "margemNo") * 2;
}).map(function (td) { return { id: td.id, peca: td.tipo, x: j(td.f.x, 0), y: j(td.f.y, 0), z: j(td.f.z, 0) }; }).sort(function (td, ud) { return ga(td, Dc) - ga(ud, Dc); })[0];
if (Gc) { Pa.raloExistente = String(Gc.id); Sa("kit.ralo.existente", "Aproveita " + ((c().PECAS[Gc.peca] || {}).nome || Gc.peca).toLowerCase() + " " + Gc.id + " já colocado (a " + o(ga(Gc, Dc)) + " m do ponto do ralo): nenhum ralo novo."); }
else {
var Ic = tc.tipo !== "ralo_box" ? null : Na && Na.raloBanheiro === "um" ? "caixa_sifonada" : null;
var Jc = mb.peca("ralo", Ic || tc.peca || "ralo_seco", Dc, "ralo"); if (Ic === "caixa_sifonada") Jc.dn = Na.caixaBanheiro || "100x100x50";
if (Ic === "caixa_sifonada") Sa("kit.chuveiro.caixa", "Um ralo só no banheiro: a caixa sifonada fica no box e recebe o chuveiro e o lavatório.");
if (tc.tipo === "ralo_box") Sa("kit.chuveiro.ralo", "Ralo a " + o(Cc) + " m da parede.");
else Sa("kit.maquina.esgoto");
}
if (tc.pendente) Qa(tc.pendente, "altura da espera do esgoto de " + Va.nome + ": sem fonte no acervo — o ralo do piso recebe a descarga (confira com o manual da máquina)");
} else if (tc.tipo === "espera_vertical") {
var Kc = B(tc.altura); Ta(Kc);
var Lc = ma(Wa, "maquina_lavar_roupa", null, Pa.pendencias);
if (!Kc.ok) Qa(Kc.chave, Kc.motivo);
else if (Lc) {
var Mc = mb.ops.filter(function (td) { return td.op === "trecho" && td.sistema === "agua_fria"; })[0], Nc = j(Mc && Mc.dn, 0) || j((P(Xa, "agua_fria") || {}).dn, 0), Oc = n((j(Lc.dn, 50) + Nc) / 2000 + t(Na, "afastamento"));
var Pc = null; i(La.familias).forEach(function (td) {
if (!td || String(td.id) === String(Oa.id) || Math.abs(j(td.y, 0) - j(Oa.y, 0)) > 1.5 || !y(td.famId, td.tipoId)) return;
var ud = j(td.x, 0) - j(Oa.x, 0), vd = j(td.z, 0) - j(Oa.z, 0), wd = Q(Oa, 1, 0, 0), xd = ud * (wd.x - j(Oa.x, 0)) + vd * (wd.z - j(Oa.z, 0)), yd = Math.sqrt(Math.max(0, ud * ud + vd * vd - xd * xd));
if (yd > 0.6 || Math.abs(xd) < 0.2 || Math.abs(xd) > 3) return;
if (!Pc || Math.abs(xd) < Math.abs(Pc)) Pc = xd;
});
if (Pc != null && Pc < 0) Oc = -Oc;
var Qc = ab, Rc = $a ? db($a, $a.parede) : 0, Sc = Q(Oa, -Oc, 0, 0);
var Tc = { x: n(Sc.x + Qc.x * Rc), y: 0, z: n(Sc.z + Qc.z * Rc) };
var Uc = b("HidNivel", "./hidnivel.js"), Vc = ib; if (Uc) Vc = Uc.em(La, Tc, ib, Na).y;
var Wc = n(Vc + Kc.valor), Xc = { x: Tc.x, y: Wc, z: Tc.z };
var Yc = c().declMinDn("esgoto", Lc.dn) / 100, Zc = T(Tc, Qc, _a), _c = Math.floor((Wc - Yc * _a) * m - p) / m;
var $c = n(Vc - t(null, "alturaEnchimento") / 2), ad = Q(Oa, 0, 0, t(Na, "afastPeMaquina")); ad.y = $c;
var bd = ad.x - Zc.x, cd = ad.z - Zc.z, dd = bd * Qc.x + cd * Qc.z, ed = bd - dd * Qc.x, fd = cd - dd * Qc.z, gd = Math.sqrt(ed * ed + fd * fd), hd = -dd;
var id = null;
if (gd > p && hd > p) {
var jd = Math.abs(hd - gd), kd = jd > p ? (hd > gd ? -Qc.x : ed / gd) : 0, ld = jd > p ? (hd > gd ? -Qc.z : fd / gd) : 0;
if (jd > p) { id = { x: n(Zc.x + kd * jd), z: n(Zc.z + ld * jd) }; }
}
var md = ga(id || Zc, ad), nd = id ? ga(Zc, id) : 0;
var od = n($c + Math.ceil(Yc * md * m + p) / m);
var pd = { x: Zc.x, y: id ? n(od + Math.ceil(Yc * nd * m + p) / m) : od, z: Zc.z };
var qd = Q(Oa, 0, 0, t(Na, "afastRaloParede")), rd = Ka.gerados || {}, sd = i(La.instalacoes && La.instalacoes.pecas).filter(function (td) {
return td && td.sistema === "esgoto" && td.peca === "ralo_seco" && String(td.id).indexOf(mb.pref) !== 0 && !rd[String(td.id)] &&
ga(td, qd) <= t(Na, "raioRaloExistente") && Math.abs(j(td.y, 0) - Vc) <= t(Na, "margemNo") * 2;
}).sort(function (td, ud) { return ga(td, qd) - ga(ud, qd); });
sd.forEach(function (td) {
if (ga(td, qd) > t(Na, "margemNo")) { Ra("o ralo seco " + td.id + " (a " + o(ga(td, qd)) + " m do ponto do ralo do kit antigo da máquina) FICA: não é o ralo do kit antigo; a máquina descarrega pela espera própria na caixa sifonada"); return; }
mb.ops.push({ op: "apagar", id: td.id, kit: Oa.id, kitParte: "ralo_antigo" });
Ra("o ralo seco " + td.id + " (na posição do ralo do kit antigo da máquina) foi retirado: a máquina de lavar tem espera própria (DN " + Lc.dn + ", 3 UHC) e descarrega na caixa sifonada da área — confira se a caixa sifonada está no projeto");
});
mb.peca("espera", tc.peca || "espera_maquina", ad, "espera_maquina");
mb.trecho("mq-es-t", "esgoto", "pvc_esgoto", Lc.dn, Xc, { x: Zc.x, y: _c, z: Zc.z }, "espera_maquina", { aplicacao: "ramal", continua: "p1", saidaLivre: "boca do tubo de espera da máquina de lavar roupa, na face da parede (o mangote entra aqui)" });
mb.trecho("mq-es-v", "esgoto", "pvc_esgoto", Lc.dn, { x: Zc.x, y: _c, z: Zc.z }, pd, "espera_maquina", { aplicacao: "ramal" });
if (id) mb.trecho("mq-es-p0", "esgoto", "pvc_esgoto", Lc.dn, pd, { x: id.x, y: od, z: id.z }, "espera_maquina", { aplicacao: "ramal" });
mb.trecho("mq-es-p", "esgoto", "pvc_esgoto", Lc.dn, id ? { x: id.x, y: od, z: id.z } : pd, ad, "espera_maquina", { aplicacao: "ramal" });
Pa.materiais.push({ item: "Tubo PVC esgoto DN " + Lc.dn + " de espera da máquina de lavar roupa, vertical, " + o(Kc.valor) + " m", fonte: "NBR 8160:1999, Tabela 3 (DN mínimo 50); altura: " + Kc.fonte.doc.split(" — ")[0] });
Sa("kit.maquina.esgoto", "Espera embutida na parede, DN " + Lc.dn + ", com a boca na face a " + o(Kc.valor) + " m do piso (faixa aceitável " + o(Kc.minimo) + " a " + o(Kc.maximo) + " m; " + Kc.fonte.tipo + ": Brastemp e Electrolux); desconector: a caixa sifonada da área.");
if (!(Kc.valor >= Kc.minimo - p && Kc.valor <= Kc.maximo + p)) Ra("a espera da máquina a " + o(Kc.valor) + " m do piso está fora da faixa dos fabricantes (" + o(Kc.minimo) + " a " + o(Kc.maximo) + " m): a máquina pode não completar o nível ou não escoar");
}
}
i(Va.pendencias).forEach(function (td) { Qa(td, td === "mictorio.tipo_descarga" ? "mictório: informe o tipo de descarga (válvula, caixa ou automática) — a NBR 8160 dá UHC e DN diferentes" : td); });
Wa.pendencias().forEach(function (td) { Qa(td.chave, td.motivo); });
Wa.normas().forEach(function (td) { Pa.fontes.push(td); });
mb.ops.forEach(function (td) {
if (td.op !== "acessorio" || td.giro || !/registro/.test(k(td.famId))) return;
var ud = mb.ops.filter(function (wd) { return wd.op === "trecho" && wd.id === td.trecho; })[0], vd = ud && ab ? sa(ud, { x: -ab.x, y: 0, z: -ab.z }) : 0;
if (vd) td.giro = vd;
});
Pa.ops = mb.ops;
Pa.ok = !!mb.ops.length;
Pa.piso = ib; Pa.pisoOrigem = hb.origem;
return Pa;
}
function xa(Ka, La, Ma, Na) {
var Oa = M(Ka.avaliarFam, La), Pa = [];
i(Oa && Oa.conectores).forEach(function (Qa) { var Ra = /^esgoto(_\d+)?$/.exec(k(Qa.id)); if (Ra && Pa.indexOf(Ra[1] || "") < 0) Pa.push(Ra[1] || ""); });
if (!Pa.length) { Na.pendencias.push({ chave: "kit.conector", motivo: La.id + " sem cuba (nenhum ponto de esgoto na bancada)", texto: La.id + " sem cuba", elementos: [String(La.id)], acao: null }); return Na; }
Pa.forEach(function (Qa) {
var Ra = wa(Object.assign({}, Ka, { cuba: Qa, tipo: Ma }));
Na.ops = Na.ops.concat(Ra.ops); Na.avisos = Na.avisos.concat(Ra.avisos); Na.pendencias = Na.pendencias.concat(Ra.pendencias);
Ra.decisoes.forEach(function (Sa) { if (!Na.decisoes.some(function (Ta) { return Ta.id === Sa.id; })) Na.decisoes.push(Sa); });
Ra.fontes.forEach(function (Sa) { if (!Na.fontes.some(function (Ta) { return Ta.doc === Sa.doc; })) Na.fontes.push(Sa); });
Na.materiais = Na.materiais.concat(Ra.materiais); Na.assinatura = Ra.assinatura; Na.piso = Ra.piso; Na.pisoOrigem = Ra.pisoOrigem;
});
Na.ok = !!Na.ops.length; Na.cubas = Pa.length;
return Na;
}
function ya(Ka) { var La = []; i(Ka).forEach(function (Ma) { if (Ma && Ma.op === "lote") i(Ma.ops).forEach(function (Na) { if (Na && Na.op !== "lote") La.push(Na); }); else if (Ma) La.push(Ma); }); return La; }
function za(Ka) {
var La = ya(Ka), Ma = {}, Na = {};
La.forEach(function (Oa, Pa) {
if (Oa.op === "apagar") { if (Oa.id != null) Na[Oa.id] = Pa; return; }
if (Oa.kit == null || !Oa.kitParte) return;
var Qa = Ma[Oa.kit] || (Ma[Oa.kit] = { famInst: String(Oa.kit), ids: {}, ordem: [], ass: Oa.kitAss, tipo: Oa.kitTipo, ultimo: Pa });
if (Oa.kitAss !== Qa.ass) { Qa.ids = {}; Qa.ordem = []; Qa.ass = Oa.kitAss; }
Qa.ultimo = Pa;
if (Oa.op !== "instancia") { Qa.ids[Oa.id] = { op: Oa.op, parte: Oa.kitParte, i: Pa, tr: Oa.op === "acessorio" ? Oa.trecho : null, trNovo: Oa.op === "acessorio" ? Oa.novoId : null }; Qa.ordem.push(Oa.id); if (Oa.op === "acessorio" && Oa.novoId != null) Qa.ids[Oa.novoId] = { op: "trecho", parte: Oa.kitParte, i: Pa, novo: true }; }
});
Object.keys(Ma).forEach(function (Oa) {
var Pa = Ma[Oa]; Pa.vivos = Pa.ordem.filter(function (Qa) {
var Ra = Pa.ids[Qa];
if (Na[Qa] > Ra.i) return false;
return !(Ra.op === "acessorio" && Ra.tr != null && (Na[Ra.tr] > Ra.i || (Ra.trNovo != null && Na[Ra.trNovo] > Ra.i)));
});
Pa.manual = La.some(function (Qa, Ra) {
if (Ra <= Pa.ultimo || Qa.kit != null || Qa.amb != null) return false;
var Sa = Qa.id != null && Pa.ids[Qa.id] ? Qa.id : (Qa.trecho != null && Pa.ids[Qa.trecho] ? Qa.trecho : null);
return Sa != null && ["instAlterar", "mover", "apagar", "acessorio", "instancia", "trecho"].indexOf(Qa.op) >= 0;
});
Pa.acUsuario = [];
La.forEach(function (Qa, Ra) {
if (Qa.op !== "acessorio" || Qa.kit != null || Qa.amb != null || Qa.id == null || Qa.trecho == null) return;
if (!Pa.ids[Qa.trecho] || Pa.ids[Qa.trecho].op !== "trecho" || Na[Qa.id] > Ra || Na[Qa.trecho] > Ra) return;
Pa.acUsuario.push(Qa.id);
});
});
return Ma;
}
function Aa(Ka) {
var La = { acessorio: 0, trecho: 1, peca: 2, familia: 3 }, Ma = Ka.vivos.filter(function (Oa) { return !Ka.ids[Oa].novo; });
var Na = i(Ka.acUsuario).map(function (Oa) { return { op: "apagar", id: Oa, kit: Ka.famInst, kitParte: "remover" }; });
return Na.concat(Ma.sort(function (Oa, Pa) { return La[Ka.ids[Oa].op] - La[Ka.ids[Pa].op]; }).map(function (Oa) { return { op: "apagar", id: Oa, kit: Ka.famInst, kitParte: "remover" }; }));
}
function Ba(Ka) {
var La = {}, Ma = [], Na = u();
ya(Ka).forEach(function (Oa) {
if (!Oa || Oa.kit == null || !Oa.kitParte || !Na[Oa.kitTipo] || Na[Oa.kitTipo].versao == null) return;
var Pa = La[Oa.kit] || (La[Oa.kit] = { tipo: Oa.kitTipo, ver: null, ralo: false, id: String(Oa.kit) });
if (Oa.kitVer != null) Pa.ver = Oa.kitVer;
if (Oa.op === "peca" && Oa.kitParte === "ralo") Pa.ralo = true;
});
Object.keys(La).forEach(function (Oa) { var Pa = La[Oa]; if (Pa.ver == null || Pa.ver < Na[Pa.tipo].versao) Ma.push({ famInst: Oa, tipo: Pa.tipo, texto: "kit da máquina de lavar desatualizado (ralo seco de 2 UHC, DN 40) — refaça o kit: a espera agora é o aparelho da NBR 8160 (3 UHC, DN 50)" }); });
return Ma;
}
function Ca(Ka) {
Ka = Ka || {};
var La = Ka.estado || {}, Ma = za(Ka.ops), Na = [], Oa = {}, Pa = {};
i(La.familias).forEach(function (Qa) { Oa[String(Qa.id)] = Qa; });
ya(Ka.ops).forEach(function (Qa) { if (Qa && Qa.id != null && (Qa.kit != null || (Qa.amb != null && Qa.ambParte !== "reaproveitada") || Qa.rede != null || Qa.predio != null)) Pa[String(Qa.id)] = 1; });
Object.keys(Ma).forEach(function (Qa) {
var Ra = Ma[Qa], Sa = Oa[Qa];
if (!Ra.vivos.length) return;
if (!Sa) { Na.push({ acao: "remover", famInst: Qa, ops: Aa(Ra), manual: Ra.manual, motivo: "o aparelho " + Qa + " foi apagado" }); return; }
var Ta = ta(Sa), Ua = Ra.ass === Ta;
if (Ua) return;
var Va = wa({ estado: La, avaliarFam: Ka.avaliarFam, famInst: Qa, parametros: Ka.parametros, vizinhos: Ka.vizinhos ? Ka.vizinhos(Qa) : null, manterAltura: true, gerados: Pa });
if (Va.assinatura === Ra.ass) return;
Na.push({ acao: "atualizar", famInst: Qa, ops: Aa(Ra).concat(Va.ops), manual: Ra.manual, motivo: "o aparelho " + Qa + " mudou (posição, giro ou tipo)", kit: Va });
});
if (Ka.novos) i(Ka.novos).forEach(function (Qa) {
if (Ma[Qa] && Ma[Qa].vivos.length) return;
var Ra = Oa[Qa]; if (!Ra || !y(Ra.famId, Ra.tipoId)) return;
var Sa = wa({ estado: La, avaliarFam: Ka.avaliarFam, famInst: Qa, parametros: Ka.parametros, vizinhos: Ka.vizinhos ? Ka.vizinhos(Qa) : null, gerados: Pa });
if (Sa.ops.length) Na.push({ acao: "gerar", famInst: Qa, ops: Sa.ops, manual: false, motivo: "aparelho novo", kit: Sa });
});
return Na;
}
function Da(Ka) {
var La = {}, Ma = u();
ya(Ka).forEach(function (Pa) {
if (Pa.op === "instancia" && Pa.kit != null && Ma[Pa.kitTipo] && Ma[Pa.kitTipo].ancora) { La[Pa.kit] = Pa.kitTipo; return; }
if (Pa.op !== "familia" || Pa.kit == null) return;
if (Pa.kitParte === "valvula") La[Pa.id] = "bacia_valvula";
else if (Pa.kitParte === "torneira" && Ma[Pa.kitTipo]) La[Pa.id] = Pa.kitTipo;
});
try {
var Na = b("BimEdit", "./bimedit.js");
if (Na && Na.aplicar) {
var Oa = Na.aplicar(Ka);
i(Oa.familias).forEach(function (Pa) {
if (La[Pa.id] != null) return;
var Qa = y(Pa.famId, Pa.tipoId); if (!Qa) return;
var Ra = aa(Oa, Pa), Sa = I(Pa, Qa, Ra && Ra.nome);
if (Sa.origem !== "kit" && Sa.aparelho !== D(Qa)) La[Pa.id] = Sa.aparelho;
});
}
} catch (Pa) {}
return La;
}
function Ea(Ka) { var La = [], Ma = {}; ya(Ka).forEach(function (Na) { if (Na.id != null && (Na.op === "trecho" || Na.op === "instAlterar" && Na.dn != null || Na.op === "apagar")) { if (Na.dnPressao) Ma[Na.id] = 1; else delete Ma[Na.id]; } if (Na.kit != null && Na.op === "trecho" && (Na.kitParte === "valvula" || Na.kitParte === "descida")) { La.push(Na.id); La.push(Na.id + "b"); } }); Object.keys(Ma).forEach(function (Na) { La.push(Na); }); return La; }
var Fa = { extravasor: 1, limpeza: 1, ventilacao: 1, alimentacao: 1, respiro: 1 };
function Ga(Ka) { var La = {}; ya(Ka).forEach(function (Ma) { if (Ma.op !== "trecho") return; if (Ma.kit != null && Ma.kitParte === "descida") La[Ma.id] = 1; if (Ma.bar != null && Fa[Ma.barParte]) La[Ma.id] = 1; });
ya(Ka).forEach(function (Ma) { if (Ma.op === "acessorio" && Ma.bar != null && Ma.trecho != null && La[Ma.trecho]) { La[Ma.id] = 1; if (Ma.novoId != null) La[Ma.novoId] = 1; } });
return La; }
function Ha(Ka, La) {
var Ma = Ga(La); if (!Object.keys(Ma).length || !Ka || !Ka.instalacoes) return Ka;
var Na = {}; Object.keys(Ka).forEach(function (Pa) { Na[Pa] = Ka[Pa]; });
var Oa = {}; Object.keys(Ka.instalacoes).forEach(function (Pa) { Oa[Pa] = Ka.instalacoes[Pa]; });
Oa.trechos = i(Ka.instalacoes.trechos).filter(function (Pa) { return !Ma[Pa.id]; });
Oa.ramosMortos = [];
i(Ka.instalacoes.trechos).forEach(function (Pa) {
if (!Ma[Pa.id]) return;
[["p1", "p2"], ["p2", "p1"]].forEach(function (Qa) {
var Ra = Pa[Qa[0]], Sa = Pa[Qa[1]];
if (!Oa.trechos.some(function (Ta) { return Ta.sistema === Pa.sistema && [Ta.p1, Ta.p2].some(function (Ua) { return Math.abs(Ua.x - Ra.x) + Math.abs(Ua.y - Ra.y) + Math.abs(Ua.z - Ra.z) <= 0.02; }); })) return;
Oa.ramosMortos.push({ trecho: Pa.id, sistema: Pa.sistema, dn: Pa.dn, x: Ra.x, y: Ra.y, z: Ra.z, dir: { x: Sa.x - Ra.x, y: Sa.y - Ra.y, z: Sa.z - Ra.z } });
});
});
if (Ka.instalacoes.acessorios) Oa.acessorios = i(Ka.instalacoes.acessorios).filter(function (Pa) { return !Ma[Pa.id]; });
Na.instalacoes = Oa;
return Na;
}
function Ia(Ka, La, Ma) {
var Na = za(Ma), Oa = [];
Object.keys(Na).forEach(function (Pa) {
if (!Na[Pa].vivos.length || !K(Ka, Pa)) return;
var Qa = wa({ estado: Ka, avaliarFam: La, famInst: Pa });
Oa.push({ famInst: Pa, tipo: Qa.tipo, nome: (u()[Qa.tipo] || {}).nome || Qa.tipo, decisoes: Qa.decisoes, pendencias: Qa.pendencias, fontes: Qa.fontes });
});
return Oa;
}
var Ja = {
VERSAO: 1, GEO_KIT: r,
kits: u, tipoDaFamilia: y, apelidarFamilia: z, aparelhoNorma: D, aparelhoDoElemento: I, USO_ROTULO: E, altura: A, alturaEsgoto: B, alturaInstalacao: C, aparelhoEsDe: J, gerar: wa, reconciliar: Ca, kitsDoModelo: za, achatar: ya,
aparelhosForcados: Da, paraCalculo: Ha, travados: Ea, decisoesDoModelo: Ia, assinatura: ta, desatualizados: Ba,
_int: { pisoDe: ha, tetoDe: la, paredeDe: X, paredes: V, vizinhosDe: ia, conectores: N, deDaBitola: oa, bitolaDoTipo: pa, ambienteDe: aa, geo: t }
};
a.HidKit = Ja;
if (typeof module !== "undefined" && module.exports) module.exports = Ja;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
