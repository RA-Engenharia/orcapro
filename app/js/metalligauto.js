/*RA:946b91ee523424f03eca4d9fe8d56264:2a0dec9eee867f3c0de8c009b34a4bc6*/
(function (a) {
"use strict";
function b(Ea, Fa) {
if (a[Ea]) return a[Ea];
if (typeof require === "function") { try { return require(Fa); } catch (Ga) {} }
return null;
}
function c() { return b("BimMetal", "./metalpeca.js"); }
function d() { return b("MetalCriar", "./metalcriar.js"); }
function e() { return b("MetalVigasPilares", "./metalvigaspilares.js"); }
function f() { return b("PerfisAco", "./perfisaco.js"); }
function g() { return b("AcoMateriais", "./acomateriais.js"); }
function h() { return b("AcoModelo", "./acomodelo.js"); }
function i() { return b("AcoDim8800", "./acodim8800.js"); }
function j() { return b("AcoLigSugere", "./acoligsugere.js"); }
function k() { return b("AcoLigTipos", "./acoligtipos.js"); }
function l() { return b("AcoLigCalc2", "./acoligcalc2.js"); }
function m() { return b("MetalLigSugUI", "./metalligsugui.js"); }
function n(Ea, Fa) { if (Ea == null || Ea === "") return Fa; var Ga = Number(String(Ea).replace(",", ".")); return isFinite(Ga) ? Ga : Fa; }
function o(Ea) { return Array.isArray(Ea) ? Ea : []; }
function p(Ea) { return Ea == null ? Ea : JSON.parse(JSON.stringify(Ea)); }
function q(Ea) { return Math.round(Ea * 1e6) / 1e6; }
function r(Ea, Fa) { return [Ea[0] + Fa[0], Ea[1] + Fa[1], Ea[2] + Fa[2]]; }
function s(Ea, Fa) { return [Ea[0] - Fa[0], Ea[1] - Fa[1], Ea[2] - Fa[2]]; }
function t(Ea, Fa) { return [Ea[0] * Fa, Ea[1] * Fa, Ea[2] * Fa]; }
function u(Ea, Fa) { return Ea[0] * Fa[0] + Ea[1] * Fa[1] + Ea[2] * Fa[2]; }
function v(Ea) { return Math.sqrt(u(Ea, Ea)); }
function w(Ea) { var Fa = v(Ea); return Fa > 1e-12 ? t(Ea, 1 / Fa) : null; }
function x(Ea) { return [Ea[0], 0, Ea[2]]; }
function y(Ea, Fa) { if (Ea == null || !isFinite(Ea)) return "—"; Fa = Fa == null ? 1 : Fa; return (Math.round(Ea * Math.pow(10, Fa)) / Math.pow(10, Fa)).toFixed(Fa).replace(".", ","); }
function z(Ea) { return y(n(Ea, 0) * 100, 0) + " %"; }
var A = 1.25;
var B = 1.50;
var C = 0.05;
var D = 9.80665e-3;
var E = 1.10, F = 1.35;
var G = 0.0127;
var H = 45;
var I = ["HSS101.6X101.6X6.4", "HSS127X127X6.4", "HSS152.4X152.4X6.4"];
var J = [12.5, 16, 19.05, 22.2, 25.4, 31.75];
var K = 0.25;
var L = ["chapa-ext-estendida", "chapa-ext-estendida-enrij", "chapa-ext-estendida-4es", "chapa-ext-estendida-8", "chapa-ext-ajustada", "chapa-ext-ajustada-enrij", "soldada-direta"];
var M = { aoLancar: "parafusada", aposCalculo: "ajustar" };
var N = { parafusada: "parafusada", soldada: "soldada", nao: "não colocar" };
var O = "A CONFIRMAR NO CÁLCULO";
function P(Ea) {
Ea = Ea || {}; var Fa = { aoLancar: M.aoLancar, aposCalculo: M.aposCalculo };
if (N[Ea.aoLancar]) Fa.aoLancar = Ea.aoLancar;
if (Ea.aposCalculo === "sugerir" || Ea.aposCalculo === "ajustar") Fa.aposCalculo = Ea.aposCalculo;
return Fa;
}
function Q(Ea) { return !!(Ea && Ea.tipo === "metal" && Ea.metal && Ea.metal.kind === "perfil" && !Ea.metal.lig); }
function R(Ea) { var Fa = d(); try { return Fa ? Fa.linhaAtual(Ea) : null; } catch (Ga) { return null; } }
function S(Ea) { var Fa = R(Ea); if (!Fa) return false; var Ga = w(s(Fa.b, Fa.a)); return !!Ga && Math.abs(Ga[1]) < 0.2; }
function T(Ea) { var Fa = c(); try { return (Fa && Fa.secao(Ea.metal.perfil)) || {}; } catch (Ga) { return {}; } }
function U(Ea) { return Ea && Ea.metal && Ea.metal.perfil ? Ea.metal.perfil.cat || null : null; }
function V(Ea) { var Fa = f(), Ga = U(Ea); return Ga && Fa && Fa.obter ? Fa.obter(Ga) : null; }
function W(Ea) { var Fa = h(); var Ga = Ea && Fa ? Fa.secaoDe(Ea) : null; return Ga && Ga.mm ? Ga : null; }
function X(Ea) { var Fa = g(); return (Fa && Fa.aco(Ea)) || (Fa && Fa.aco("ASTM A572 Gr.50")) || { id: "ASTM A572 Gr.50", fy: 345, fu: 450 }; }
function Y() { var Ea = g(); return Ea && Ea.CONST ? Ea.CONST : { E: 200000, G: 77000 }; }
function Z(Ea) { var Fa = {}; o(Ea).forEach(function (Ga) { if (Ga && Ga.id != null) Fa[String(Ga.id)] = Ga; }); return Fa; }
function _(Ea) { return /m[aã]o.?francesa|tirante|pendural|contravent|diagonal/i.test(String(Ea || "")); }
function $(Ea, Fa) {
var Ga = R(Fa), Ha = e(), Ia = String(Fa.id), Ja = {};
if (!Ga) return { a: { tipo: "livre" }, b: { tipo: "livre" } };
var Ka = Ha ? Ha.pilares(Ea) : [], La = T(Fa), Ma = n(La.alt, 0.25);
var Na = o(Ea).filter(function (Pa) { return Q(Pa) && String(Pa.id) !== Ia && S(Pa); });
var Oa = w(s(Ga.b, Ga.a)) || [1, 0, 0];
["a", "b"].forEach(function (Pa) {
var Qa = Ga[Pa];
if (Ga.livre && Ga.livre[Pa]) { Ja[Pa] = { tipo: "livre", marcada: true, P: Qa }; return; }
var Ra = null, Sa = Infinity;
Ka.forEach(function (Xa) {
if (Xa.id === Ia) return;
var Ya = Math.sqrt(Math.pow(Qa[0] - Xa.x, 2) + Math.pow(Qa[2] - Xa.z, 2));
if (Ya > Xa.dim.h / 2 + 0.03 || Qa[1] < Xa.y0 - 0.05 || Qa[1] > Xa.y1 + Ma + 0.05) return;
if (Ya < Sa) { Sa = Ya; Ra = Xa; }
});
if (Ra) {
var Ta = Qa[1] - Ma, Ua = Ta >= Ra.y1 - 0.005;
Ja[Pa] = { tipo: "pilar", id: Ra.id, P: Qa, pilar: Ra, topo: Ua };
return;
}
var Va = null, Wa = Infinity;
Na.forEach(function (Xa) {
var Ya = R(Xa); if (!Ya) return;
var Za = s(Ya.b, Ya.a), _a = v(Za); if (!(_a > 0.05)) return;
var $a = t(Za, 1 / _a); if (Math.abs(u($a, Oa)) > 0.996) return;
var ab = s(Qa, Ya.a), bb = u(x(ab), x($a)) / Math.max(u(x($a), x($a)), 1e-9), cb = r(Ya.a, t($a, bb));
var db = v(x(s(Qa, cb))), eb = n(T(Xa).larg, 0.1);
if (bb < -0.05 * 1 || bb > _a + 0.05 || db > eb / 2 + 0.05 || Math.abs(Qa[1] - cb[1]) > Ma + 0.3) return;
if (db < Wa) { Wa = db; Va = { o: Xa, Pp: cb, U: $a }; }
});
if (Va) { Ja[Pa] = { tipo: "viga", id: String(Va.o.id), P: Qa, Pp: Va.Pp, U: Va.U }; return; }
Ja[Pa] = { tipo: "livre", P: Qa };
});
return Ja;
}
function aa(Ea, Fa, Ga) {
var Ha = d(), Ia = e(), Ja = R(Ea); if (!Ha || !Ja || !Ea.metal.cria) return null;
var Ka = Ja.a.slice(), La = Ja.b.slice(), Ma = { a: Ja.recuo ? n(Ja.recuo.a, 0) : 0, b: Ja.recuo ? n(Ja.recuo.b, 0) : 0 }, Na = false;
["a", "b"].forEach(function (Ra) {
var Sa = Fa[Ra], Ta = Ra === "a" ? Ka : La, Ua = Ra === "a" ? La : Ka;
if (Sa.tipo === "pilar" && !Sa.topo && Ia) {
var Va = Sa.pilar, Wa = [Va.x, Ta[1], Va.z], Xa = w(x(s(Ua, Wa))); if (!Xa) return;
var Ya = Ia.face(Va, Xa, Ea.metal.perfil);
if (!Ya || !isFinite(Ya.dist)) return;
Ta[0] = Wa[0]; Ta[2] = Wa[2]; Ma[Ra] = q(Ya.dist + G); Na = true; Sa.face = Ya.face; if (Ya.aviso) Sa.aviso = Ya.aviso;
} else if (Sa.tipo === "viga" && Sa.Pp) {
var Za = Sa.Pp, _a = ba(Ga && Ga[Sa.id]);
Ta[0] = Za[0]; Ta[2] = Za[2]; Ma[Ra] = q(_a / 2 + G); Na = true;
}
});
if (!Na) return null;
var Oa = Ea.metal.cria, Pa = Ea.metal;
var Qa = Ha.barra(Ka, La, { ferr: Oa.ferr || "viga", perfil: Pa.perfil, giro: Oa.giro, just: Oa.just, lado: Oa.lado, espelhar: Oa.espelhar, aco: Pa.aco, nivel: Oa.nivel, papel: Pa.papel, ifc: Ea.ifc,
recuo: Ma, vp: Oa.vp, livre: Oa.livre, servico: Oa.servico, nome: Pa.nome });
if (!Qa || Qa.erro) return null;
Qa.id = Ea.id;
return Qa;
}
function ba(Ea) { var Fa = Ea ? V(Ea) : null; if (Fa && n(Fa.tw, 0) > 0) return Fa.tw / 1000; var Ga = Ea && Ea.metal && Ea.metal.perfil; return Ga && n(Ga.tw, 0) > 0 ? n(Ga.tw, 0) : 0.006; }
function ca(Ea) {
var Fa = V(Ea), Ga = R(Ea), Ha = Ga ? v(s(Ga.b, Ga.a)) : n(Ea.metal && Ea.metal.L, 1);
var Ia = n(Fa && Fa.massa, NaN); if (!isFinite(Ia)) Ia = n(Ea.massa, 0) / Math.max(n(Ea.metal && Ea.metal.L, 1), 0.1);
var Ja = Ia * D, Ka = A * (1 + C) * Ja;
return { kgm: Ia, w: Ja, wd: Ka, L: Ha, R: Ka * Ha / 2,
texto: "peso próprio da viga " + (U(Ea) || "") + " (" + y(Ia, 1) + " kg/m → " + y(Ja, 3) + " kN/m), γg = 1,25 (NBR 8800, Tabela 1) + " + y(C * 100, 0) + " % das ligações, vão de " + y(Ha, 2) + " m biapoiado: reação de cálculo R = " + y(Ka * Ha / 2, 2) + " kN" };
}
function da(Ea, Fa) {
o(Fa).forEach(function (Ga) {
if (!Ga) return;
if (Ga.op === "lote") { da(Ea, Ga.ops); return; }
if (Ga.op === "criar" && Ga.caixa) { var Ha = p(Ga.caixa); Ha.id = String(Ga.id); Ea[String(Ga.id)] = Ha; }
else if (Ga.op === "metalAjustar" && Ga.caixa && Ea[String(Ga.id)]) { var Ia = Ea[String(Ga.id)], Ja = p(Ga.caixa); Object.keys(Ia).forEach(function (La) { if (!(La in Ja) && La !== "cx" && La !== "cy" && La !== "cz") Ja[La] = Ia[La]; }); Ja.id = String(Ga.id); Ea[String(Ga.id)] = Ja; }
else if (Ga.op === "metalFuros" && Ea[String(Ga.id)]) { var Ka = p(Ea[String(Ga.id)]); Ka.metalFuros = o(Ka.metalFuros).filter(function (La) { return La.lig !== Ga.lig; }).concat(o(Ga.furos).map(function (La) { var Ma = p(La); Ma.lig = Ga.lig; return Ma; })); Ea[String(Ga.id)] = Ka; }
else if (Ga.op === "metalApagarLig") {
Object.keys(Ea).forEach(function (La) {
var Ma = Ea[La]; if (!Ma) return;
if (Ma.metal && Ma.metal.lig === Ga.lig) { delete Ea[La]; return; }
if (Ma.metalFuros && Ma.metalFuros.some(function (Oa) { return Oa.lig === Ga.lig; })) { var Na = p(Ma); Na.metalFuros = Na.metalFuros.filter(function (Oa) { return Oa.lig !== Ga.lig; }); if (!Na.metalFuros.length) delete Na.metalFuros; Ea[La] = Na; }
});
} else if (Ga.op === "apagar") delete Ea[String(Ga.id)];
});
}
function ea(Ea) {
var Fa = (Ea && Ea.dimensoes) || {}, Ga = {};
if (Fa.parafuso) Ga.pf = String(Fa.parafuso); if (n(Fa.t, 0) > 0) Ga.t = n(Fa.t, 0); if (n(Fa.n, 0) > 0) Ga.linhas = n(Fa.n, 0); else if (n(Fa.linhas, 0) > 0) Ga.linhas = n(Fa.linhas, 0);
if (Fa.cat) Ga.cat = String(Fa.cat);
return Ga;
}
function fa(Ea) {
var Fa = { soldada: 0, mista: 1, parafusada: 2 };
return Ea.map(function (Ga, Ha) { return { x: Ga, i: Ha }; }).sort(function (Ga, Ha) { return ((Ga.x.passa ? 0 : 10) + (Fa[Ga.x.meio] != null ? Fa[Ga.x.meio] : 3)) - ((Ha.x.passa ? 0 : 10) + (Fa[Ha.x.meio] != null ? Fa[Ha.x.meio] : 3)) || Ga.i - Ha.i; }).map(function (Ga) { return Ga.x; });
}
function ga() { try { var Ea = a.MetalCalcLivreUI; var Fa = Ea && Ea.fckFundacao ? Ea.fckFundacao() : null; var Ga = Fa == null || Fa === "" ? null : Number(String(Fa).replace(",", ".")); return Ga != null && isFinite(Ga) && Ga > 0 ? Ga : null; } catch (Ha) { return null; } }
function ha(Ea, Fa) {
var Ga = j(); if (!Ga) return { ok: false, motivo: "o motor da ligação inteligente (js/acoligsugere.js) não carregou" };
var Ha = Ga.analisar(Ea, { resultado: Fa.resultado || null, preferir: Fa.preferir, fundacoes: Fa.fundacoes || [], fckFundacao: Fa.resultado ? null : (Fa.fckFundacao != null ? Fa.fckFundacao : ga()) });
if (!Ha.ok) return { ok: false, motivo: Ha.motivo };
if (Fa.quer && Fa.quer.indexOf(Ha.relacao) < 0) return { ok: false, motivo: "a sugestão leu o encontro como \"" + Ha.relacao + "\"" + (Ha.relacao === "viga-sobre-pilar" ? " (a viga apoia no topo do pilar: chapa de cabeça pela Ligação inteligente)" : ""), ctx: Ha };
if (Fa.esforcos) { Ha.esforcos = Fa.esforcos; Ha.estimativa = true; Ha.origemEsforcos = Fa.origem || "pré-dimensionamento"; }
var Ia = { execucao: Fa.meio === "parafusada" ? "parafusada" : null, preferir: Fa.preferir, materiais: Fa.materiais || null };
var Ja = b("AcoLigConfig", "./acoligconfig.js"), Ka = a.MetalLigSugUI, La = Fa.configObra !== undefined ? Fa.configObra : (Ka && Ka.configuracaoSalva ? Ka.configuracaoSalva() : null);
if (Ja && La) Ia = Ja.opSugerir(La, Ia);
var Ma = Ga.sugerir(Ha, Ia);
var Na = o(Ma.todasOpcoes);
if (Fa.so) Na = Na.filter(function (Pa) { return Fa.so.indexOf(Pa.tipologia) >= 0; });
if (Fa.meio === "soldada") Na = fa(Na);
var Oa = Ga.escolherLote({ todasOpcoes: Na, relacao: Ma.relacao, fundacao: Ma.fundacao });
return { ok: !!Oa.opcao, ctx: Ha, sg: Ma, lista: Na, opcao: Oa.opcao, motivo: Oa.motivo, melhorQueNaoPassa: Na[0] || null };
}
function ia(Ea, Fa, Ga, Ha) {
var Ia = m(); if (!Ia || !Ia.aplicarOpcao) return { ok: false, motivo: "a tela da ligação inteligente (js/metalligsugui.js) não carregou" };
var Ja = Ia.aplicarOpcao(Ea.opcao, Ea.ctx, Fa, Ga);
if (!Ja.ok) return { ok: false, motivo: Ja.motivo };
Ja.lote.ops.forEach(function (Ka) {
var La = Ka.caixa && Ka.caixa.ligInfo; if (!La) return;
Object.keys(Ha || {}).forEach(function (Ma) { if (Ha[Ma] !== undefined) La[Ma] = p(Ha[Ma]); });
La.forcar = ea(Ea.opcao.resultado);
if (La.aConfirmar) { La.passaPreDim = !!La.ok; La.ok = false; La.estado = "a-confirmar"; }
});
da(Fa, Ja.lote.ops);
return { ok: true, ops: Ja.lote.ops, lig: Ja.lig, opcao: Ea.opcao };
}
function ja(Ea) { return Ea && isFinite(n(Ea.peso, NaN)) ? n(Ea.peso, 0) : null; }
function ka(Ea) { var Fa = k(), Ga = Fa && Fa.obter(Ea); return Ga ? n(Ga.fabricacao, 2) : 2; }
function la(Ea, Fa, Ga) {
Ga = Ga || {};
var Ha = N[Ga.meio] ? Ga.meio : M.aoLancar, Ia = 0, Ja = Date.now().toString(36);
var Ka = typeof Ga.novoId === "function" ? Ga.novoId : function () { return "mla-" + Ja + "-" + (Ia++); };
var La = String(Fa.id), Ma = Z(Ea), Na = { ok: true, ops: [], viga: La, pontas: {}, ligacoes: [], pendentes: [], avisos: [], balanco: null, meio: Ha };
var Oa = $(Ea, Fa);
var Pa = aa(Fa, Oa, Ma) || Fa;
Na.ops.push({ op: "criar", id: La, caixa: Pa }); Ma[La] = p(Pa); Ma[La].id = La;
["a", "b"].forEach(function (Va) { var Wa = Oa[Va]; Na.pontas[Va] = { tipo: Wa.tipo, id: Wa.id || null, face: Wa.face || null, topo: !!Wa.topo, marcada: !!Wa.marcada }; if (Wa.aviso) Na.avisos.push(Wa.aviso); });
var Qa = ca(Pa), Ra = 0;
if (Ha !== "nao") ["a", "b"].forEach(function (Va) {
var Wa = Oa[Va]; if (Wa.tipo === "livre") return;
var Xa = (Va === "a" ? "ponta inicial" : "ponta final") + " × " + (Wa.tipo === "pilar" ? "pilar " : "viga ") + Wa.id;
if (Wa.topo) { Na.pendentes.push({ ponta: Va, texto: Xa + ": a viga APOIA no topo do pilar — chapa de cabeça pela Ligação inteligente (" + O + ")." }); return; }
var Ya = ha([Ma[La], Ma[Wa.id]], { esforcos: [{ comb: "PP (pré-dimensionamento)", V: Qa.R, M: 0, N: 0 }], origem: "PRÉ-DIMENSIONAMENTO PELO PESO PRÓPRIO — " + Qa.texto, preferir: "flexivel", meio: Ha, materiais: Ga.materiais, quer: ["viga-pilar", "viga-viga"] });
if (!Ya.ok) { Na.pendentes.push({ ponta: Va, texto: Xa + ": sem ligação automática — " + (Ya.motivo || "nenhuma tipologia com desenho") + " (" + O + ")." }); return; }
var Za = O + ": pré-dimensionada só pelo peso próprio (R = " + y(Qa.R, 2) + " kN) para escolher os parafusos e a chapa de partida — calcule a estrutura (Cálculo › Estrutura desenhada) para confirmar ou ajustar com os esforços da análise";
var _a = ia(Ya, Ma, Ka, { aConfirmar: Za, origem: "lancar-viga", preDim: { tipo: "peso-proprio", R: q(Qa.R), w: q(Qa.w), L: q(Qa.L), gamaG: A, acrescimo: C }, meioLancar: Ha });
if (!_a.ok) { Na.pendentes.push({ ponta: Va, texto: Xa + ": " + _a.motivo + " (" + O + ")." }); return; }
Na.ops = Na.ops.concat(_a.ops); Ra++;
Na.ligacoes.push({ ponta: Va, apoio: Wa.id, tipoApoio: Wa.tipo, relacao: Ya.ctx.relacao, face: Ya.ctx.face, tipologia: _a.opcao.tipologia, nome: _a.opcao.nome, resumo: (_a.opcao.resultado || {}).resumo || "", lig: _a.lig, aConfirmar: true, passaPreDim: !!_a.opcao.passa, razaoPreDim: n((_a.opcao.resultado || {}).razao, 0) });
});
var Sa = ["a", "b"].filter(function (Va) { return Oa[Va].tipo === "livre"; }), Ta = ["a", "b"].filter(function (Va) { return Oa[Va].tipo !== "livre"; });
if (Sa.length === 1 && Ta.length === 1) {
var Ua = Ta[0];
Na.balanco = { ponta: Sa[0], apoio: Oa[Ua].id, tipoApoio: Oa[Ua].tipo, marcada: !!Oa[Sa[0]].marcada, perguntar: !Oa[Sa[0]].marcada && Oa[Ua].tipo === "pilar" };
} else if (Sa.length === 2) Na.avisos.push("As duas pontas da viga não encostam em nada: ela fica solta (o cálculo acusa) — encoste a viga num pilar ou noutra viga.");
Na.resumo = "Viga " + (U(Pa) || "") + (Ra ? " com " + Ra + " ligação(ões) " + N[Ha] + "(s) — " + O + " (pré-dimensionadas pelo peso próprio)" : Ha === "nao" ? " (sem ligação: \"Ligações ao lançar: não colocar\")" : " sem ligação automática") +
(Na.pendentes.length ? "; " + Na.pendentes.length + " pendência(s)" : "") + (Na.balanco ? "; a " + (Na.balanco.ponta === "a" ? "ponta inicial" : "ponta final") + " não encosta em nada (balanço?)" : "") + ".";
return Na;
}
function ma(Ea, Fa, Ga, Ha) {
var Ia = W(Ea), Ja = i(), Ka = Y(); if (!Ia || !Ja) return null;
try { return Ja.flexao(Ia.mm, X(Fa), Ka.E, Ka.G, Math.max(Ga, 0.05) * 1000, 1, Ha || "x").MRd; } catch (La) { return null; }
}
function na(Ea, Fa) { var Ga = W(Ea), Ha = i(), Ia = Y(); if (!Ga || !Ha) return null; try { return Ha.cortante(Ga.mm, X(Fa), Ia.E, "x").VRd; } catch (Ja) { return null; } }
function oa(Ea, Fa, Ga) { var Ha = W(Ea), Ia = i(), Ja = Y(); if (!Ha || !Ia) return null; try { return Ia.compressao(Ha.mm, X(Fa), Ja.E, Ja.G, { Lx: Ga, Ly: Ga, Lz: Ga }, "contravento").NRd; } catch (Ka) { return null; } }
function pa(Ea, Fa, Ga, Ha, Ia) { var Ja = Ga > 0 ? Math.abs(Fa) / Ga : Infinity; return { nome: Ea, Sd: Fa, Rd: Ga, unidade: Ha || "kN", razao: Ja, item: Ia || "" }; }
function qa(Ea, Fa, Ga, Ha) {
var Ia = (Ea * Ga * Ga / 2 + Fa * Ga) / Ha, Ja = Ea * Ga + Fa - Ia, Ka = Ga - Ha, La = Ea * Ka * Ka / 2 + Fa * Ka, Ma = 0;
if (Ja > 0) { var Na = Ja / Ea; Ma = Na < Ha ? Ja * Ja / (2 * Ea) : Ja * Ha - Ea * Ha * Ha / 2; }
return { Rx: Ia, R0: Ja, Mneg: La, Mpos: Math.max(0, Ma), c: Ka };
}
function ra(Ea, Fa) { return { id: Ea, nome: Fa, aplicavel: true, passa: false, aproveitamento: 0, verificacoes: [], precisa: [], naoVerificado: [], pecas: [], ligacoes: [], custo: { kg: 0, indice: 0, rel: null }, motivo: "" }; }
function sa(Ea, Fa) {
Ea.aproveitamento = Ea.verificacoes.reduce(function (Ma, Na) { return Math.max(Ma, isFinite(Na.razao) ? Na.razao : 99); }, 0);
var Ga = Ea.verificacoes.filter(function (Ma) { return !Ma.pilar; }), Ha = Ea.verificacoes.filter(function (Ma) { return Ma.pilar; });
var Ia = Ea.aplicavel && Ga.length > 0 && Ga.every(function (Ma) { return Ma.razao <= 1 + 1e-9; }) && Ea.ligacoes.every(function (Ma) { return Ma.ok; });
var Ja = Ha.length > 0 && Ha.every(function (Ma) { return Ma.razao <= 1 + 1e-9; });
Ea.passa = Ia && Ja;
Ea.pilarAConfirmar = Ia && !Ja && !!Fa;
Ea.custo.kg = Math.round(Ea.pecas.concat(Ea.ligacoes).reduce(function (Ma, Na) { return Ma + n(Na.kg, 0); }, 0) * 10) / 10;
Ea.custo.indice = Math.round(Ea.pecas.concat(Ea.ligacoes).reduce(function (Ma, Na) { return Ma + n(Na.kg, 0) * (1 + K * (n(Na.fab, 1) - 1)); }, 0) * 10) / 10;
var Ka = Ea.verificacoes.slice().sort(function (Ma, Na) { return Na.razao - Ma.razao; })[0];
Ea.governa = Ka ? Ka.nome : null;
var La = Ea.ligacoes.filter(function (Ma) { return !Ma.ok; })[0];
if (!Ea.aplicavel) Ea.situacao = "não se aplica — " + Ea.motivo;
else if (La) Ea.situacao = "não passa — ligação " + La.rotulo + ": " + (La.motivo || "nenhuma tipologia passa");
else if (Ea.pilarAConfirmar) Ea.situacao = "a viga e as ligações passam; PILAR A CONFIRMAR NO CÁLCULO — a conta conservadora do pilar (em balanço, Le = 2·H) dá " + z((Ha.filter(function (Ma) { return Ma.razao > 1; })[0] || {}).razao) + " e ele recebe outras peças que podem travá-lo — " + O;
else Ea.situacao = (Ea.passa ? "passa no pré-dimensionamento" : "não passa") + " (" + z(Ea.aproveitamento) + (Ka ? ", governa " + Ka.nome : "") + ") — " + O;
return Ea;
}
function ta(Ea, Fa, Ga) {
if (!Fa || !Fa.ok) return { rotulo: Ea, ok: false, motivo: (Fa && Fa.motivo) || "nenhuma tipologia com desenho passa", kg: n(Ga, 0), fab: 2 };
return { rotulo: Ea, ok: !!Fa.opcao.passa, tipologia: Fa.opcao.tipologia, nome: Fa.opcao.nome, resumo: (Fa.opcao.resultado || {}).resumo || "", razao: n((Fa.opcao.resultado || {}).razao, 0), kg: ja(Fa.opcao) != null ? ja(Fa.opcao) : n(Ga, 0), fab: ka(Fa.opcao.tipologia), _s: Fa };
}
function ua(Ea, Fa, Ga) {
Ga = Ga || {};
var Ha = Z(Ea), Ia = Ha[String(Fa)];
if (!Ia || !Q(Ia)) return { ok: false, motivo: "A peça " + Fa + " não é uma viga de aço do modelo." };
var Ja = R(Ia), Ka = $(Ea, Ia), La = Ia.metal.cria || {};
var Ma = Ga.ponta || (Ka.a.tipo === "livre" && Ka.b.tipo !== "livre" ? "a" : (Ka.b.tipo === "livre" && Ka.a.tipo !== "livre" ? "b" : null));
if (!Ma) return { ok: false, motivo: "A viga não tem uma ponta livre e a outra apoiada: não é balanço." };
var Na = Ma === "a" ? "b" : "a", Oa = Ka[Na];
if (Oa.tipo !== "pilar") return { ok: false, motivo: "A ponta apoiada não está num pilar de aço (" + Oa.tipo + "): as soluções de balanço são para viga que sai do pilar." };
var Pa = Oa.pilar, Qa = Ha[Pa.id], Ra = e();
var Sa = [Pa.x, Ja[Na][1], Pa.z], Ta = w(x(s(Ja[Ma], Sa))) || [1, 0, 0];
var Ua = v(x(s(Ja[Ma], Sa)));
var Va = Ra ? Ra.face(Pa, Ta, Ia.metal.perfil) : { dist: Pa.dim.h / 2, face: "mesa" }, Wa = n(Va.dist, Pa.dim.h / 2);
var Xa = Ga.servico || La.servico || {}, Ya = Math.max(0, n(Xa.q, 0)), Za = Math.max(0, n(Xa.P, 0));
var _a = ca(Ia), $a = _a.wd + B * Ya, ab = B * Za, bb = $a * Ua + ab, cb = $a * Ua * Ua / 2 + ab * Ua;
var db = U(Ia), eb = Ia.metal.aco, fb = T(Ia), gb = n(fb.alt, 0.25);
var hb = c().membro(Ia), ib = hb.P0[1], jb = ib - gb / 2, kb = ib + gb / 2;
var lb = Qa.metal ? Qa.metal.aco : (Qa.aco || "ASTM A572 Gr.50"), mb = Qa.metal ? U(Qa) : (Qa.perfil && Qa.perfil.cat), nb = Va.face === "alma" ? "y" : "x";
var ob = Pa.y1 - Pa.y0, pb = ma(mb, lb, ob, nb);
var qb = o(Ea).filter(function (fc) {
if (!Q(fc) || String(fc.id) === String(Ia.id) || String(fc.id) === String(Pa.id) || String(fc.metal.balanco || "") === String(Ia.id)) return false;
var gc = R(fc); if (!gc) return false;
return [gc.a, gc.b].some(function (hc) { return Math.sqrt(Math.pow(hc[0] - Pa.x, 2) + Math.pow(hc[2] - Pa.z, 2)) <= Pa.dim.h / 2 + 0.05 && hc[1] >= Pa.y0 - 0.05 && hc[1] <= Pa.y1 + 0.5; });
}).length;
var rb = mb && f() && f().obter ? f().obter(mb) : null, sb = n(rb && rb.massa, 0);
function tb(fc, gc) {
var hc = W(mb), ic = i(), jc = Y();
if (!hc || !ic || !pb) return { nome: fc + " — pilar " + Pa.id + " sem seção do catálogo: A CONFIRMAR NO CÁLCULO", Sd: 0, Rd: 0, unidade: "—", razao: Infinity, pilar: true, item: "NBR 8800, 5.5.1.2" };
var kc = 2 * ob, lc = null; try { lc = ic.compressao(hc.mm, X(lb), jc.E, jc.G, { Lx: kc, Ly: kc, Lz: kc }, "pilar").NRd; } catch (xc) { lc = null; }
var mc = nb === "x" ? n(hc.mm.Ix, 0) : n(hc.mm.Iy, 0), nc = mc > 0 ? Math.PI * Math.PI * jc.E * mc / Math.pow(kc * 1000, 2) / 1000 : 0;
var oc = bb + A * (1 + C) * sb * D * ob, pc = nc > oc ? 1 / (1 - oc / nc) : Infinity, qc = gc * pc;
var rc = lc > 0 ? oc / lc : Infinity, sc = qc / pb, tc = rc >= 0.2 ? rc + 8 / 9 * sc : rc / 2 + sc;
var uc = Math.min(n(hc.mm.rx, Infinity), n(hc.mm.ry, Infinity)), vc = uc > 0 && isFinite(uc) ? kc * 1000 / uc : Infinity, wc = vc / 200;
if (wc > tc) tc = wc;
return { nome: fc + " — flexo-compressão e esbeltez do pilar " + Pa.id + " (λ = Le/r = " + y(vc, 0) + " ≤ 200; N = " + y(oc, 1) + " kN, NRd = " + y(lc, 1) + " kN com Le = 2·H = " + y(kc, 2) + " m; M = " + y(gc, 1) + " kN·m × B2 = " + (isFinite(pc) ? y(pc, 2) : "∞") + "; MRd = " + y(pb, 1) + " kN·m — pilar em balanço, a favor)",
Sd: tc, Rd: 1, unidade: "—", razao: isFinite(tc) ? tc : Infinity, pilar: true, item: "NBR 8800, 5.3, 5.3.4, 5.4 e 5.5.1.2", lambda: vc, N: oc, NRd: lc, M: gc, B2: pc, Le: kc };
}
var ub = { L: Ua, ppKgm: _a.kgm, w: _a.w, q: Ya, P: Za, wd: $a, Pd: ab, Vd: bb, Md: cb, texto: "balanço de " + y(Ua, 2) + " m (do eixo do pilar à ponta); ELU: 1,25·(1 + " + y(C * 100, 0) + " %)·PP + 1,50·serviço = " + y($a, 2) + " kN/m" + (ab ? " + " + y(ab, 1) + " kN na ponta" : "") + " → V = " + y(bb, 1) + " kN, M = " + y(cb, 1) + " kN·m no pilar" + (!(Ya > 0) && !(Za > 0) ? " — SEM carga de serviço declarada: só o peso próprio (declare a carga do balanço)" : "") };
var vb = N[Ga.meio] && Ga.meio !== "nao" ? Ga.meio : "parafusada";
var wb = [];
var xb = ra("engaste", "Engaste no pilar (ligação rígida)");
var yb = ma(db, eb, Ua, "x"), zb = na(db, eb);
xb.verificacoes.push(pa("Viga à flexão no engaste (FLT com Lb = " + y(Ua, 2) + " m, Cb = 1 — como o cálculo trata o balanço)", cb, yb, "kN·m", "NBR 8800, 5.4 e Anexo G"));
xb.verificacoes.push(pa("Viga ao cortante no engaste", bb, zb, "kN", "NBR 8800, 5.4.3"));
xb.verificacoes.push(tb("Engaste (" + (nb === "x" ? "eixo de maior inércia" : "eixo de MENOR inércia — a viga chega na alma") + ", todo o momento no pilar)", cb));
var Ab = ha([Ia, Qa], { esforcos: [{ comb: "balanço ELU", V: bb, M: cb, N: 0 }], origem: "BALANÇO (pré-dimensionamento): " + ub.texto, preferir: "rigida", meio: vb, materiais: Ga.materiais, quer: ["viga-pilar"], so: L });
xb.ligacoes.push(ta("viga × pilar (rígida)", Ab, 0));
xb.precisa.push("ligação de momento na " + Va.face + " do pilar " + Pa.id + ": " + (Ab.ok ? Ab.opcao.nome + " — " + ((Ab.opcao.resultado || {}).resumo || "") : "nenhuma da biblioteca (4E/4ES/8ES, ajustada" + (vb === "parafusada" ? "" : ", soldada") + ") passa" + (Ab.melhorQueNaoPassa ? " — a melhor: " + Ab.melhorQueNaoPassa.nome + " (" + z((Ab.melhorQueNaoPassa.resultado || {}).razao) + ")" : "")));
xb.precisa.push("a mesa e a alma do pilar conferidas pela tipologia (enrijecedores de continuidade quando a mesa/alma não resistem)");
if (Va.face === "alma") xb.naoVerificado.push("momento entrando pela ALMA do pilar (flexão fora do plano da alma): girar o pilar é o melhor; a verificação da alma fora do plano não é automática");
if (Ab.ok && k() && k().obter(Ab.opcao.tipologia) && k().obter(Ab.opcao.tipologia).familia === "semirrigida") xb.naoVerificado.push("a " + Ab.opcao.nome.toLowerCase() + " é SEMIRRÍGIDA (o pilar acaba no topo da viga: a estendida pediria o pilar prolongado): leva o momento, mas a rigidez à rotação não é calculada — o cálculo a trata como rígida; a rotação da ponta do balanço fica a confirmar");
xb.naoVerificado.push("flecha da ponta (ELS): conferida no cálculo da estrutura");
wb.push(sa(xb, qb > 0));
var Bb = ra("mao-francesa", "Mão-francesa (diagonal a 45° do pilar à viga)");
var Cb = Ja[Na][1], Db = Cb - (Pa.y0 + 0.20), Eb = H * Math.PI / 180;
var Fb = [0.35, 0.45, 0.55, 0.65, 0.75], Gb = null;
Fb.forEach(function (fc) {
var gc = fc * Ua, hc = Wa / Math.cos(Eb), ic = Math.max(0, Cb - jb) / Math.sin(Eb), jc = gc / Math.cos(Eb), kc = gc;
if (gc - Wa < 0.3 || gc > Db + 1e-9 || jc - hc - ic < 0.3) return;
var lc = qa($a, ab, Ua, gc), mc = Eb, nc = lc.Rx / Math.sin(mc), oc = lc.Rx / Math.tan(mc), pc = jc;
var qc = [], rc = ma(db, eb, lc.c, "x"), sc = ma(db, eb, gc, "x");
qc.push(pa("Viga à flexão sobre a mão-francesa (trecho em balanço de " + y(lc.c, 2) + " m, Lb = " + y(lc.c, 2) + " m)", lc.Mneg, rc, "kN·m", "NBR 8800, 5.4 e Anexo G"));
if (lc.Mpos > 1e-6) qc.push(pa("Viga à flexão entre o pilar e a mão-francesa (Lb = " + y(gc, 2) + " m)", lc.Mpos, sc, "kN·m", "NBR 8800, 5.4 e Anexo G"));
qc.push(pa("Viga ao cortante na mão-francesa", Math.max(lc.Rx - lc.R0, $a * lc.c + ab, Math.abs(lc.R0)), zb, "kN", "NBR 8800, 5.4.3"));
var tc = null;
I.forEach(function (zc) { if (tc) return; var Ac = oa(zc, "ASTM A572 Gr.50", pc); if (Ac && nc <= Ac) tc = { nome: zc, NRd: Ac }; });
if (!tc) { var uc = oa(I[I.length - 1], "ASTM A572 Gr.50", pc); tc = { nome: I[I.length - 1], NRd: uc || 0 }; }
qc.push(pa("Mão-francesa " + tc.nome + " à compressão (L = " + y(pc, 2) + " m, K = 1)", nc, tc.NRd, "kN", "NBR 8800, 5.3"));
qc.push(tb("Binário da mão-francesa (T·h = " + y(oc, 1) + " kN × " + y(gc, 2) + " m — limite superior)", oc * gc));
var vc = qc.reduce(function (zc, Ac) { return Math.max(zc, Ac.razao); }, 0);
var wc = f() && f().obter ? f().obter(tc.nome) : null, xc = n(wc && wc.massa, 20) * (jc - hc - ic);
var yc = { f: fc, x: gc, xa: kc, st: lc, Nd: nc, T: oc, Ld: pc, Lsol: jc - hc - ic, rA: hc, rB: ic, dg: tc, vs: qc, ap: vc, kg: xc };
if (!Gb || (yc.ap <= 1 && !(Gb.ap <= 1)) || ((yc.ap <= 1) === (Gb.ap <= 1) && (yc.ap <= 1 ? yc.kg < Gb.kg - 1e-6 || (Math.abs(yc.kg - Gb.kg) < 1e-6 && yc.ap < Gb.ap) : yc.ap < Gb.ap))) Gb = yc;
});
if (!Gb) { Bb.aplicavel = false; Bb.motivo = Db < 0.5 ? "precisa de pilar ABAIXO da viga (o pilar " + Pa.id + " passa só " + y(Math.max(0, jb - Pa.y0), 2) + " m abaixo dela)" : "o pilar abaixo da viga (" + y(Db, 2) + " m livres) não deixa a mão-francesa a 45° chegar a 35 % do balanço"; }
else {
var Hb = Gb, Ib = H * Math.PI / 180;
Bb.verificacoes = Hb.vs;
var Jb = [Pa.x, Cb - Hb.x * Math.tan(Ib), Pa.z], Kb = r([Pa.x, Cb, Pa.z], t(Ta, Hb.x));
Bb.geo = { de: Jb, ate: Kb, recuo: { a: q(Hb.rA), b: q(Hb.rB) }, perfil: Hb.dg.nome, x: q(Hb.x), xa: q(Hb.xa), Ld: q(Hb.Ld), Lsol: q(Hb.Lsol), Nd: Hb.Nd, T: Hb.T, R0: Hb.st.R0, Rx: Hb.st.Rx };
Bb.pecas.push({ rotulo: "mão-francesa " + Hb.dg.nome + " × " + y(Hb.Lsol, 2) + " m", kg: Hb.kg, fab: 1 });
var Lb = d(), Mb = Lb ? Lb.barra(Jb, Kb, { ferr: "diagonal", cat: Hb.dg.nome, papel: "Mão-francesa", aco: "ASTM A572 Gr.50", nome: "Mão-francesa da viga " + Ia.id, recuo: Bb.geo.recuo }) : null;
if (Mb && !Mb.erro) {
Mb.id = "__mf-ensaio"; Mb.metal.balanco = String(Ia.id);
var Nb = [{ comb: "balanço ELU", N: -Hb.Nd, V: 0, M: 0 }];
var Ob = ha([Mb, Ia], { esforcos: Nb, origem: "BALANÇO — força na mão-francesa", meio: vb, materiais: Ga.materiais });
var Pb = ha([Mb, Qa], { esforcos: Nb, origem: "BALANÇO — força na mão-francesa", meio: vb, materiais: Ga.materiais });
Bb.ligacoes.push(ta("mão-francesa × viga", Ob, 6), ta("mão-francesa × pilar", Pb, 6));
} else Bb.ligacoes.push({ rotulo: "mão-francesa", ok: false, motivo: (Mb && Mb.erro) || "não deu para desenhar a diagonal", kg: 0, fab: 2 });
var Qb = ha([Ia, Qa], { esforcos: [{ comb: "balanço ELU", V: Math.abs(Hb.st.R0), M: 0, N: Hb.T }], origem: "BALANÇO — reação no pilar com a mão-francesa", preferir: "flexivel", meio: vb, materiais: Ga.materiais, quer: ["viga-pilar"] });
Bb.ligacoes.push(ta("viga × pilar (flexível)", Qb, 3));
Bb.precisa.push("diagonal " + Hb.dg.nome + " de " + y(Hb.Lsol, 2) + " m (de nó a nó " + y(Hb.Ld, 2) + " m), do eixo do pilar " + y(Hb.x, 2) + " m abaixo do topo da viga até a viga a " + y(Hb.x, 2) + " m do eixo do pilar (" + y(Hb.f * 100, 0) + " % do balanço — o ponto que dá o menor aproveitamento/peso entre 35 % e 75 %)");
Bb.precisa.push("ligações nas duas pontas da diagonal (gusset) e a ligação flexível viga × pilar");
Bb.naoVerificado.push("tração da viga entre o pilar e a mão-francesa (T = " + y(Hb.T, 1) + " kN) na ligação viga × pilar: a ligação foi pré-dimensionada pela cortante; o cálculo da estrutura confere com a força axial");
if (Hb.st.R0 < 0) Bb.naoVerificado.push("a ponta do pilar fica com reação para CIMA (R = " + y(Hb.st.R0, 1) + " kN): a ligação viga × pilar trabalha arrancando");
Bb.naoVerificado.push("flecha da ponta (ELS): conferida no cálculo da estrutura");
}
wb.push(sa(Bb, qb > 0));
var Rb = Pa.y1 - kb, Sb;
if (Rb >= 0.6) {
Sb = ra("tirante", "Tirante (barra redonda do pilar acima até a viga)");
var Tb = Rb - 0.15, Ub = null;
[0.6, 0.75, 0.9].forEach(function (fc) {
var gc = fc * Ua, hc = gc - Wa; if (hc < 0.3) return;
var ic = Math.atan2(Tb, gc); if (ic < 20 * Math.PI / 180) return;
var jc = qa($a, ab, Ua, gc), kc = jc.Rx / Math.sin(ic), lc = jc.Rx / Math.tan(ic), mc = Math.sqrt(Tb * Tb + gc * gc);
var nc = [], oc = ma(db, eb, jc.c, "x"), pc = ma(db, eb, gc, "x"), qc = oa(db, eb, gc);
nc.push(pa("Viga à flexão sobre o tirante (trecho em balanço de " + y(jc.c, 2) + " m)", jc.Mneg, oc, "kN·m", "NBR 8800, 5.4 e Anexo G"));
var rc = qc ? lc / qc : 9, sc = pc && jc.Mpos > 0 ? jc.Mpos / pc : 0, tc = rc >= 0.2 ? rc + 8 / 9 * sc : rc / 2 + sc;
nc.push({ nome: "Viga à compressão + flexão entre o pilar e o tirante (Nc = " + y(lc, 1) + " kN, L = " + y(gc, 2) + " m)", Sd: tc, Rd: 1, unidade: "—", razao: tc, item: "NBR 8800, 5.3 e 5.5.1.2" });
var uc = X("ASTM A36"), vc = null;
J.forEach(function (Bc) { if (vc) return; var Cc = Math.PI * Bc * Bc / 4, Dc = Math.min(Cc * uc.fy / E, 0.75 * Cc * uc.fu / F) / 1000; if (kc <= Dc) vc = { d: Bc, FRd: Dc, Ab: Cc }; });
if (!vc) { var wc = J[J.length - 1], xc = Math.PI * wc * wc / 4; vc = { d: wc, FRd: Math.min(xc * uc.fy / E, 0.75 * xc * uc.fu / F) / 1000, Ab: xc }; }
nc.push(pa("Tirante Ø " + y(vc.d, 1) + " mm ASTM A36 à tração (mín(Ag·fy/γa1; 0,75·Ag·fu/γa2) na rosca)", kc, vc.FRd, "kN", "NBR 8800, 5.2 e 6.3.3.1"));
nc.push(tb("Binário do tirante (Nc·h = " + y(lc, 1) + " kN × " + y(Tb, 2) + " m — limite superior)", lc * Tb));
var yc = nc.reduce(function (Bc, Cc) { return Math.max(Bc, Cc.razao); }, 0), zc = 7850 * vc.Ab * 1e-6 * mc;
var Ac = { f: fc, x: gc, xa: hc, th: ic, st: jc, T: kc, Nc: lc, Lt: mc, rod: vc, vs: nc, ap: yc, kg: zc };
if (!Ub || (Ac.ap <= 1 && !(Ub.ap <= 1)) || ((Ac.ap <= 1) === (Ub.ap <= 1) && Ac.ap < Ub.ap)) Ub = Ac;
});
if (!Ub) { Sb.aplicavel = false; Sb.motivo = "o pilar passa só " + y(Rb, 2) + " m acima da viga: o tirante ficaria abaixo de 20° (força alta)"; }
else {
var Vb = Ub;
Sb.verificacoes = Vb.vs;
var Wb = [Pa.x, Cb + (kb - Cb) + Tb, Pa.z], Xb = r([Pa.x, Cb, Pa.z], t(Ta, Vb.x)), Yb = Math.cos(Math.atan2(Wb[1] - Xb[1], Vb.x));
Sb.geo = { de: Wb, ate: Xb, recuo: { a: q(Wa / Math.max(Yb, 0.2)), b: 0 }, d: Vb.rod.d, x: q(Vb.x), T: Vb.T, Nc: Vb.Nc, R0: Vb.st.R0 };
Sb.pecas.push({ rotulo: "tirante Ø " + y(Vb.rod.d, 1) + " mm × " + y(Vb.Lt, 2) + " m", kg: Vb.kg, fab: 1 });
var Zb = d(), _b = Zb ? Zb.barra(Wb, Xb, { ferr: "diagonal", perfil: { forma: "circ", d: Vb.rod.d / 1000 }, papel: "Tirante", aco: "ASTM A36", nome: "Tirante da viga " + Ia.id, recuo: Sb.geo.recuo }) : null;
if (_b && !_b.erro) {
_b.id = "__tir-ensaio"; _b.metal.balanco = String(Ia.id);
var $b = [{ comb: "balanço ELU", N: Vb.T, V: 0, M: 0 }];
Sb.ligacoes.push(ta("tirante × pilar", ha([_b, Qa], { esforcos: $b, origem: "BALANÇO — força no tirante", meio: vb, materiais: Ga.materiais }), 4), ta("tirante × viga", ha([_b, Ia], { esforcos: $b, origem: "BALANÇO — força no tirante", meio: vb, materiais: Ga.materiais }), 4));
} else Sb.ligacoes.push({ rotulo: "tirante", ok: false, motivo: (_b && _b.erro) || "não deu para desenhar o tirante", kg: 0, fab: 2 });
Sb.ligacoes.push(ta("viga × pilar (flexível)", ha([Ia, Qa], { esforcos: [{ comb: "balanço ELU", V: Math.abs(Vb.st.R0), M: 0, N: -Vb.Nc }], origem: "BALANÇO — reação no pilar com o tirante", preferir: "flexivel", meio: vb, materiais: Ga.materiais, quer: ["viga-pilar"] }), 3));
Sb.precisa.push("tirante Ø " + y(Vb.rod.d, 1) + " mm do pilar " + y(Tb, 2) + " m acima da viga até a viga a " + y(Vb.x, 2) + " m do eixo do pilar (" + y(Vb.th * 180 / Math.PI, 0) + "°)");
Sb.naoVerificado.push("compressão da viga na ligação viga × pilar (Nc = " + y(Vb.Nc, 1) + " kN): conferida no cálculo da estrutura");
Sb.naoVerificado.push("flecha da ponta (ELS): conferida no cálculo da estrutura");
}
} else {
Sb = ra("consolo", "Consolo (mísula sob a viga, com chapa de extremidade no pilar)");
Sb.verificacoes.push(pa("Viga à flexão no fim da mísula (a favor: o momento todo do engaste; FLT com Lb = " + y(Ua, 2) + " m)", cb, yb, "kN·m", "NBR 8800, 5.4 e Anexo G"));
Sb.verificacoes.push(pa("Viga ao cortante", bb, zb, "kN", "NBR 8800, 5.4.3"));
Sb.verificacoes.push(tb("Consolo (todo o momento no pilar)", cb));
var ac = ha([Ia, Qa], { esforcos: [{ comb: "balanço ELU", V: bb, M: cb, N: 0 }], origem: "BALANÇO (pré-dimensionamento): " + ub.texto, preferir: "rigida", meio: vb, materiais: Ga.materiais, quer: ["viga-pilar"], so: ["misula"] });
Sb.ligacoes.push(ta("mísula + chapa de extremidade", ac, 0));
Sb.precisa.push("sem estrutura acima da viga para um tirante: consolo (mísula soldada sob a viga, mais braço para os parafusos) — " + (ac.ok ? (ac.opcao.resultado || {}).resumo || ac.opcao.nome : "a mísula não passa: " + (ac.motivo || "")));
Sb.naoVerificado.push("flecha da ponta (ELS): conferida no cálculo da estrutura");
}
wb.push(sa(Sb, qb > 0));
wb.sort(function (fc, gc) {
var hc = function (jc) { return jc.passa ? 0 : jc.pilarAConfirmar ? 1 : 2; };
var ic = (hc(fc) - hc(gc)) || ((fc.aplicavel ? 0 : 1) - (gc.aplicavel ? 0 : 1)); if (ic) return ic;
return hc(fc) < 2 ? (fc.custo.indice - gc.custo.indice) || (fc.aproveitamento - gc.aproveitamento) : (fc.aproveitamento - gc.aproveitamento) || (fc.custo.indice - gc.custo.indice);
});
var bc = wb.filter(function (fc) { return fc.passa && fc.custo.indice > 0; }).map(function (fc) { return fc.custo.indice; });
if (!bc.length) bc = wb.filter(function (fc) { return fc.aplicavel && fc.custo.indice > 0; }).map(function (fc) { return fc.custo.indice; });
var cc = bc.length ? Math.min.apply(null, bc) : 0;
wb.forEach(function (fc, gc) { fc.rank = gc + 1; fc.custo.rel = cc > 0 && fc.aplicavel ? Math.round(fc.custo.indice / cc * 100) / 100 : null; });
var dc = wb.filter(function (fc) { return fc.passa; })[0] || wb.filter(function (fc) { return fc.pilarAConfirmar; })[0] || null;
var ec = { ok: true, viga: String(Ia.id), ponta: Ma, apoio: Pa.id, face: Va.face, L: Ua, cargas: ub, opcoes: wb, melhor: dc ? dc.id : null, critico: !dc,
criterio: "Ordem: passa no pré-dimensionamento (peso próprio + carga de serviço declarada, ELU) → custo (massa de aço × fabricação: cada degrau de fabricação soma " + y(K * 100, 0) + " % ao peso) → aproveitamento. Tudo fica " + O + ".",
pilarAConfirmar: !!(dc && dc.pilarAConfirmar),
texto: dc ? "Melhor: " + dc.nome + (dc.pilarAConfirmar ? " — " + dc.situacao : " (" + z(dc.aproveitamento) + ", custo " + y(dc.custo.indice, 1) + ").") : "CRÍTICO: nenhuma das soluções passa no balanço de " + y(Ua, 2) + " m — " + wb.map(function (fc) { return fc.nome + ": " + fc.situacao; }).join("; ") + ". Troque o perfil da viga ou apoie a ponta." };
return ec;
}
function va(Ea, Fa) {
var Ga = [];
Object.keys(Ea).forEach(function (Ha) {
var Ia = Ea[Ha], Ja = Ia && Ia.ligInfo; if (!Ja || !Ia.metal || !Ia.metal.lig) return;
var Ka = o(Ja.pecas).map(String); if (Fa.every(function (La) { return Ka.indexOf(String(La)) >= 0; }) && Ga.indexOf(Ia.metal.lig) < 0) Ga.push(Ia.metal.lig);
});
return Ga;
}
function wa(Ea, Fa, Ga, Ha) {
Ha = Ha || {};
var Ia = 0, Ja = Date.now().toString(36), Ka = typeof Ha.novoId === "function" ? Ha.novoId : function () { return "mlb-" + Ja + "-" + (Ia++); };
var La = ua(Ea, Fa, Ha); if (!La.ok) return { ok: false, motivo: La.motivo };
var Ma = La.opcoes.filter(function (cb) { return cb.id === (Ga || La.melhor); })[0];
if (!Ma) return { ok: false, motivo: "Nenhuma solução que passa para aplicar: " + La.texto, balanco: La };
if (!Ma.aplicavel) return { ok: false, motivo: Ma.nome + ": " + Ma.motivo, balanco: La };
var Na = Z(Ea), Oa = String(Fa), Pa = [], Qa = N[Ha.meio] && Ha.meio !== "nao" ? Ha.meio : "parafusada";
va(Na, [Oa, La.apoio]).forEach(function (cb) { Pa.push({ op: "metalApagarLig", lig: String(cb) }); });
Object.keys(Na).forEach(function (cb) {
var db = Na[cb]; if (!db || !db.metal || String(db.metal.balanco || "") !== Oa || db.metal.lig) return;
va(Na, [cb]).forEach(function (eb) { if (!Pa.some(function (fb) { return fb.lig === eb; })) Pa.push({ op: "metalApagarLig", lig: String(eb) }); });
Pa.push({ op: "apagar", id: cb });
});
da(Na, Pa);
var Ra = p(Na[Oa]); Ra.metal.cria = Ra.metal.cria || {};
Ra.metal.cria.livre = Ra.metal.cria.livre || {}; Ra.metal.cria.livre[La.ponta] = true;
var Sa = Ha.servico || Ra.metal.cria.servico || {}; Ra.metal.cria.servico = { q: Math.max(0, n(Sa.q, 0)), P: Math.max(0, n(Sa.P, 0)) };
Ra.metal.cria.balanco = { solucao: Ma.id, em: new Date().toISOString() };
var Ta = { op: "metalAjustar", id: Oa, caixa: Ra }; Pa.push(Ta); da(Na, [Ta]);
var Ua = O + ": solução do balanço (" + Ma.nome + ") pré-dimensionada pelo peso próprio + carga de serviço declarada — calcule a estrutura para confirmar";
var Va = { aConfirmar: Ua, origem: "balanco", balanco: { viga: Oa, solucao: Ma.id }, meioLancar: Qa };
function Wa(cb, db, eb) {
var fb = eb && eb._s; if (!fb || !fb.ok) return { rotulo: cb, ok: false, motivo: (eb && eb.motivo) || "sem tipologia" };
var gb = ha(db.map(function (ib) { return Na[String(ib)]; }), { esforcos: fb.ctx.esforcos, origem: fb.ctx.origemEsforcos, preferir: fb.ctx.preferir || (Ma.id === "engaste" || Ma.id === "consolo" ? "rigida" : (cb.indexOf("viga × pilar") === 0 ? "flexivel" : undefined)), meio: Qa, materiais: Ha.materiais, so: [fb.opcao.tipologia, String(fb.opcao.tipologia).replace(/-enrij$/, "")] });
if (!gb.ok) return { rotulo: cb, ok: false, motivo: gb.motivo };
var hb = ia(gb, Na, Ka, Va); if (!hb.ok) return { rotulo: cb, ok: false, motivo: hb.motivo };
Pa = Pa.concat(hb.ops); return { rotulo: cb, ok: true, tipologia: hb.opcao.tipologia, lig: hb.lig };
}
var Xa = [], Ya = d();
if (Ma.id === "engaste" || Ma.id === "consolo") Xa.push(Wa(Ma.ligacoes[0].rotulo, [Oa, La.apoio], Ma.ligacoes[0]));
else {
var Za = Ma.geo, _a = Ma.id === "mao-francesa"
? Ya.barra(Za.de, Za.ate, { ferr: "diagonal", cat: Za.perfil, papel: "Mão-francesa", aco: "ASTM A572 Gr.50", nome: "Mão-francesa da viga " + Oa, recuo: Za.recuo })
: Ya.barra(Za.de, Za.ate, { ferr: "diagonal", perfil: { forma: "circ", d: Za.d / 1000 }, papel: "Tirante", aco: "ASTM A36", nome: "Tirante da viga " + Oa, recuo: Za.recuo });
if (!_a || _a.erro) return { ok: false, motivo: (_a && _a.erro) || "não deu para desenhar a peça da solução", balanco: La };
var $a = String(Ka()); _a.id = $a; _a.metal.balanco = Oa;
var ab = { op: "criar", id: $a, caixa: _a }; Pa.push(ab); da(Na, [ab]);
Xa.push(Wa(Ma.ligacoes[0].rotulo, [$a, Ma.id === "mao-francesa" ? Oa : La.apoio], Ma.ligacoes[0]));
Xa.push(Wa(Ma.ligacoes[1].rotulo, [$a, Ma.id === "mao-francesa" ? La.apoio : Oa], Ma.ligacoes[1]));
Xa.push(Wa("viga × pilar (flexível)", [Oa, La.apoio], Ma.ligacoes[2]));
}
var bb = Xa.filter(function (cb) { return !cb.ok; });
return { ok: true, ops: Pa, solucao: Ma, balanco: La, ligacoes: Xa, pendentes: bb.map(function (cb) { return cb.rotulo + ": A DIMENSIONAR — " + cb.motivo; }),
resumo: Ma.nome + " aplicada no balanço da viga " + Oa + " — " + Xa.filter(function (cb) { return cb.ok; }).length + " ligação(ões) " + O + (bb.length ? "; " + bb.length + " a dimensionar" : "") + "." };
}
function xa(Ea, Fa) {
var Ga = k(), Ha = null, Ia = {};
Object.keys(Ea).forEach(function (La) { var Ma = Ea[La]; if (!Ma || !Ma.metal || Ma.metal.lig !== Fa) return; Ia[Ma.metal.papel] = true; if (Ma.ligInfo && Ma.ligInfo.tipologia && Ga && Ga.obter(Ma.ligInfo.tipologia)) Ha = Ga.obter(Ma.ligInfo.tipologia).familia; });
if (Ha) return Ha === "rigida" || Ha === "semirrigida" ? "rigida" : "rotulada";
var Ja = b("AcoModeloLivre", "./acomodelolivre.js"), Ka = Ja && Ja._int && Ja._int.tipoLig ? Ja._int.tipoLig(Ia) : null;
return Ka === "rigida" || Ka === "continua" ? "rigida" : "rotulada";
}
function ya(Ea) {
var Fa = Z(Ea), Ga = [];
o(Ea).forEach(function (Ha) {
if (!Q(Ha) || !S(Ha) || /m[aã]o.?francesa|tirante|contravent|diagonal|ter[cç]a/i.test(String(Ha.metal.papel || ""))) return;
var Ia = $(Ea, Ha), Ja = ["a", "b"].filter(function (Ua) { return Ia[Ua].tipo === "livre"; });
if (Ja.length !== 1) return;
var Ka = Ja[0] === "a" ? "b" : "a", La = Ia[Ka]; if (La.tipo === "livre") return;
var Ma = String(Ha.id), Na = va(Fa, [Ma, La.id]), Oa = Na.some(function (Ua) { return xa(Fa, Ua) === "rigida"; });
if (Oa) return;
var Pa = R(Ha), Qa = w(s(Pa.b, Pa.a)), Ra = v(s(Pa.b, Pa.a)), Sa = n(T(Ha).alt, 0.25);
var Ta = o(Ea).some(function (Ua) {
if (!Q(Ua) || String(Ua.id) === Ma || !_(Ua.metal.papel)) return false;
var Va = R(Ua); if (!Va) return false;
return [Va.a, Va.b].some(function (Wa) { var Xa = s(Wa, Pa.a), Ya = u(Xa, Qa), Za = v(s(Xa, t(Qa, Ya))); return Ya > 0.1 && Ya < Ra + 0.05 && Za <= Sa + 0.15; });
});
if (Ta) return;
Ga.push({ viga: Ma, ponta: Ja[0], apoio: La.id, ligacoes: Na, critico: true,
texto: "CRÍTICO — viga " + Ma + " em BALANÇO (a " + (Ja[0] === "a" ? "ponta inicial" : "ponta final") + " não tem apoio) com ligação " + (Na.length ? "ROTULADA" : "não rígida (sem ligação desenhada o cálculo usa rotulada)") + " no " + (La.tipo === "pilar" ? "pilar " : "apoio ") + La.id + ": MECANISMO (a viga gira na rótula). Use o engaste, a mão-francesa ou o tirante/consolo (Soluções do balanço) — nunca aprovado assim." });
});
return Ga;
}
function za(Ea, Fa) {
if (!Fa) return false;
if (Fa.pf && String((Ea || {}).parafuso || "") !== Fa.pf) return false;
if (Fa.t && Math.abs(n((Ea || {}).t, -1) - Fa.t) > 1e-6) return false;
if (Fa.linhas && n((Ea || {}).n, n((Ea || {}).linhas, -1)) !== Fa.linhas) return false;
if (Fa.cat && String((Ea || {}).cat || "") !== Fa.cat) return false;
return true;
}
function Aa(Ea) {
var Fa = Ea && Ea.ligInfo; if (!Fa || !Fa.tipologia || !Ea.metal || !Ea.metal.lig) return false;
if (Fa.aConfirmar) return true;
return !!(Fa.aDimensionar && Fa.origem === "vigas-pilares" && !Fa.emenda && o(Fa.pecas).length === 2);
}
function Ba(Ea, Fa, Ga) {
Ga = Ga || {};
var Ha = Ga.modo === "sugerir" ? "sugerir" : "ajustar", Ia = N[Ga.meio] && Ga.meio !== "nao" ? Ga.meio : null;
var Ja = 0, Ka = Date.now().toString(36), La = typeof Ga.novoId === "function" ? Ga.novoId : function () { return "mlc-" + Ka + "-" + (Ja++); };
var Ma = { ok: true, modo: Ha, itens: [], ops: [], criticos: [], travamentos: [], resumo: "" };
if (!Ea || !Ea.ok) { Ma.ok = false; Ma.resumo = "Sem cálculo que fechou: as ligações continuam " + O + "."; return Ma; }
var Na = Z(Fa), Oa = j(), Pa = l(), Qa = k();
var Ra = o(Fa).filter(Aa);
Ra.forEach(function (Ta) {
var Ua = Ta.ligInfo, Va = String(Ta.metal.lig), Wa = o(Ua.pecas).map(String), Xa = Wa.map(function (yb) { return Na[yb]; });
var Ya = { lig: Va, pecas: Wa, tipologia: Ua.tipologia, antes: (Ua.nome || Ua.tipologia) + " — " + (Ua.resumo || ""), depois: null, razao: "", acao: "pendente" };
Ma.itens.push(Ya);
if (!Na[String(Ta.id)] || Xa.some(function (yb) { return !yb; })) { Ya.razao = "peça fora do modelo — continua " + O; return; }
var Za = Oa.analisar(Xa, { resultado: Ea, fundacoes: Ga.fundacoes || [] });
if (!Za.ok || Za.estimativa) { Ya.razao = "a peça não está no último cálculo (" + ((Za && Za.motivo) || "sem esforços da análise") + ") — continua " + O; return; }
var _a = {}; if (Ga.materiais) ["parafuso", "chumbador", "aco"].forEach(function (yb) { if (Ga.materiais[yb]) _a[yb] = Ga.materiais[yb]; });
var $a = Oa.entradaCalc(Za, _a), ab = p($a); ab.forcar = p(Ua.forcar || {});
var bb = Pa.verificar(Ua.tipologia, ab), cb = !!(bb && bb.ok && za(bb.dimensoes, Ua.forcar));
var db = null;
if (!cb) { db = Pa.verificar(Ua.tipologia, $a); if (db && db.ok && za(db.dimensoes, Ua.forcar)) { cb = true; bb = db; } }
var eb = Qa && Qa.obter(Ua.tipologia) ? Qa.obter(Ua.tipologia).familia : null, fb = Za.no ? Za.no.rigido : null;
var gb = (fb === true && eb === "flexivel") || (fb === false && (eb === "rigida" || eb === "semirrigida"));
if (gb) cb = false;
var hb = o(Za.esforcos).length, ib = "esforços da análise — " + hb + " combinação(ões) ELU (" + (Za.origemEsforcos || "") + ")";
if (cb) {
Ya.acao = "confirmada"; Ya.depois = Ya.antes; Ya.razaoNum = bb.razao;
Ya.razao = "o arranjo desenhado passa com os " + ib + ": " + z(bb.razao) + " (governa " + String(bb.governante || "—").toLowerCase() + ")";
if (Ha === "ajustar" || Ga.confirmarNoSugerir !== false) {
var jb = p(Na[String(Ta.id)]), kb = jb.ligInfo;
delete kb.aConfirmar; if (kb.origem === "vigas-pilares") { delete kb.aDimensionar; delete kb.passaEstimativa; }
kb.entrada = $a; kb.ok = true; kb.estado = "confirmada"; kb.estimativa = false; kb.razao = n(bb.razao, 0); kb.resumo = bb.resumo || kb.resumo;
kb.confirmada = { em: new Date().toISOString(), razao: n(bb.razao, 0), origem: Za.origemEsforcos || "", combinacoes: hb };
var lb = { op: "criar", id: String(Ta.id), caixa: jb }; Ma.ops.push(lb); da(Na, [lb]);
}
return;
}
var mb = gb ? "a ligação de partida é " + (eb === "flexivel" ? "flexível" : "rígida") + " e o cálculo tratou o nó como " + (fb ? "RÍGIDO" : "ROTULADO") + " (" + ((Za.no && Za.no.texto) || "") + ")"
: bb ? (bb.ok ? "o arranjo desenhado não é o que os esforços do cálculo pedem" : "o arranjo desenhado NÃO passa com os " + ib + ": " + z(bb.razao) + " — governa " + String(bb.governante || bb.motivo || "—").toLowerCase()) : "a tipologia não verificou";
Ya.razaoNum = bb ? bb.razao : null;
var nb = Oa.sugerir(Za, { execucao: Ia === "parafusada" ? "parafusada" : null, materiais: Ga.materiais || null }), ob = o(nb.todasOpcoes);
if (Ia === "soldada") ob = fa(ob);
var pb = Oa.escolherLote({ todasOpcoes: ob, relacao: nb.relacao, fundacao: nb.fundacao }), qb = pb.opcao;
if (!qb) {
var rb = ob[0];
Ya.acao = "critico"; Ya.critico = true;
Ya.razao = "CRÍTICO — " + mb + "; e nenhuma tipologia com desenho passa com esses esforços (" + (pb.motivo || "") + (rb ? "; a melhor: " + rb.nome + " " + z((rb.resultado || {}).razao) + ", governa " + String((rb.resultado || {}).governante || "—").toLowerCase() : "") + "). Troque o perfil ou detalhe a ligação à mão.";
return;
}
Ya.depois = qb.nome + " — " + ((qb.resultado || {}).resumo || ""); Ya.razaoNova = n((qb.resultado || {}).razao, 0);
Ya.razao = mb + " → " + (qb.tipologia === Ua.tipologia ? "a mesma tipologia com " : "") + qb.nome.toLowerCase() + " passa (" + z((qb.resultado || {}).razao) + ")";
Ya.familiaMudou = Qa && Qa.obter(qb.tipologia) && Qa.obter(Ua.tipologia) ? Qa.obter(qb.tipologia).familia !== Qa.obter(Ua.tipologia).familia : false;
if (Ha !== "ajustar") { Ya.acao = "sugerida"; return; }
var sb = [{ op: "metalApagarLig", lig: Va }]; da(Na, sb);
var tb = Oa.analisar(Wa.map(function (yb) { return Na[yb]; }), { resultado: Ea, fundacoes: Ga.fundacoes || [] });
var ub = Oa.sugerir(tb, { execucao: Ia === "parafusada" ? "parafusada" : null, materiais: Ga.materiais || null }), vb = o(ub.todasOpcoes).filter(function (yb) { return yb.tipologia === qb.tipologia; });
var wb = Oa.escolherLote({ todasOpcoes: vb.length ? vb : o(ub.todasOpcoes), relacao: ub.relacao, fundacao: ub.fundacao });
if (!wb.opcao) { Ya.acao = "critico"; Ya.critico = true; Ya.razao = "CRÍTICO — " + mb + "; a troca não fechou depois de tirar a ligação de partida (" + (wb.motivo || "") + ")."; return; }
var xb = ia({ opcao: wb.opcao, ctx: tb }, Na, La, { origem: Ua.origem, preDim: Ua.preDim || null, meioLancar: Ua.meioLancar || null, balanco: Ua.balanco || undefined,
ajustadaPeloCalculo: { em: new Date().toISOString(), antes: Ya.antes, depois: Ya.depois, razao: Ya.razao } });
if (!xb.ok) { Ya.acao = "critico"; Ya.critico = true; Ya.razao = "CRÍTICO — " + mb + "; o desenho da troca recusou (" + xb.motivo + ")."; return; }
xb.ops.forEach(function (yb) { var zb = yb.caixa && yb.caixa.ligInfo; if (!zb) return; zb.ok = !!wb.opcao.passa; zb.estado = "ajustada"; zb.estimativa = false; zb.confirmada = { em: new Date().toISOString(), razao: n((wb.opcao.resultado || {}).razao, 0), origem: tb.origemEsforcos || "", combinacoes: o(tb.esforcos).length }; });
Ya.acao = "ajustada"; Ya.ligNova = xb.lig;
Ma.ops = Ma.ops.concat(sb, xb.ops);
});
Ma.criticos = ya(Object.keys(Na).map(function (Ta) { return Na[Ta]; }));
Ma.travamentos = Ca(Ea);
var Sa = { confirmada: 0, ajustada: 0, sugerida: 0, critico: 0, pendente: 0 }; Ma.itens.forEach(function (Ta) { Sa[Ta.acao] = (Sa[Ta.acao] || 0) + 1; });
Ma.contagem = Sa;
Ma.resumo = Ma.itens.length ? Ma.itens.length + " ligação(ões) a confirmar: " + Sa.confirmada + " confirmada(s), " + Sa.ajustada + " ajustada(s), " + Sa.sugerida + " com sugestão, " + Sa.critico + " CRÍTICA(s)" + (Sa.pendente ? ", " + Sa.pendente + " ainda a confirmar" : "") + "." : "Nenhuma ligação a confirmar.";
if (Ma.criticos.length) Ma.resumo += " " + Ma.criticos.length + " balanço(s) CRÍTICO(s).";
return Ma;
}
function Ca(Ea) {
var Fa = []; if (!Ea || !Ea.ok || !Ea.modelo) return Fa;
o(Ea.modelo.membros).forEach(function (Ga) {
if (Ga.papelLivre !== "viga" && Ga.papel !== "viga") return;
var Ha = (Ea.membros || {})[Ga.id], Ia = Ha && Ha.pior && Ha.pior.flt; if (!Ia || !(Ia.lam > Ia.lp) || !Ia.trecho) return;
var Ja = Ia.trecho[1] - Ia.trecho[0], Ka = n(Ha.razao, 0);
if (!(Ja > 1.5) || Ka < 0.5 || !/Flex|momento|intera/i.test(String(Ha.governante || ""))) return;
var La = Ia.lam / 2, Ma = La <= Ia.lp;
Fa.push({ membro: Ga.id, peca: Ga.peca, nome: Ga.nome, Lb: Ja, lam: Ia.lam, lp: Ia.lp, MRd: Ia.MRd, razao: Ka, mesa: Ia.mesa, reprova: Ka > 1 + 1e-9,
texto: (Ka > 1 + 1e-9 ? "REPROVA — " : "") + "viga " + Ga.id + " (" + (Ga.nome || Ga.peca) + "): a mesa " + Ia.mesa + " fica comprimida e destravada em Lb = " + y(Ja, 2) + " m (trecho " + y(Ia.trecho[0], 2) + "–" + y(Ia.trecho[1], 2) + " m; λ = Lb/ry = " + y(Ia.lam, 0) + " > λp = " + y(Ia.lp, 0) + "): a flambagem lateral com torção (NBR 8800, Anexo G) baixa o momento resistente para " + y(Ia.MRd, 1) + " kN·m — aproveitamento " + z(Ka) + ".",
sugestao: "Travar a mesa " + Ia.mesa + " no meio do trecho (escora até a estrutura vizinha ou mão-francesa de travamento até a viga/terça de cima): Lb cai para " + y(Ja / 2, 2) + " m (λ = " + y(La, 0) + (Ma ? " ≤ λp: sem redução por FLT" : "") + "). É sugestão — o sistema não muda o modelo; desenhe o travamento e calcule de novo." });
});
return Fa;
}
var Da = {
PADRAO: M, MEIOS: N, GAMA_G: A, GAMA_Q: B, ACRESC: C, FOLGA: G, ANG_MF: H, DIAG_MF: I, DIAM_TIRANTE: J, FAB_PESO: K, RIGIDAS_ENGASTE: L, TXT_AC: O,
cfgOk: P, pontas: $, pesoProprio: ca, aoLancar: la, balanco: ua, aplicarBalanco: wa, balancosCriticos: ya,
aposCalculo: Ba, travamentos: Ca, apoioIntermediario: qa, emular: da, aConfirmarDe: Aa, mesmoArranjo: za, arranjoDe: ea
};
a.MetalLigAuto = Da;
if (typeof module !== "undefined" && module.exports) module.exports = Da;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
