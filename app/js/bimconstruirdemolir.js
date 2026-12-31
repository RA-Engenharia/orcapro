/*RA:31b8dcf25b96ff742c08cd13cff92802:d7182e2115004b916d4443a8d4cbad2d*/
(function (a) {
"use strict";
function b(_, $) {
if (a[_]) return a[_];
if (typeof require === "function") { try { return require($); } catch (aa) {} }
return null;
}
function c(_) { return Array.isArray(_) ? _ : []; }
function d(_) { return _ == null ? "" : String(_); }
function e(_) { return typeof _ === "number" && isFinite(_); }
function f(_) { return Math.round(_ * 100) / 100; }
function g(_) { return f(_).toFixed(2).replace(".", ","); }
var h = ["Existente", "Nova", "A demolir"];
var i = "SINAPI 06/2026 (data/sinapi-MG-2026-06.json) — conferido em tools/test-construir-demolir.js";
var j = {
existente: { rotulo: "Existente a manter", cor: "#6b6b6b", fill: "#bdbdbd", hachura: null, tracejado: null, desenha: true },
demolir_parede: { rotulo: "Parede a demolir", cor: "#1f8a3b", fill: "none", hachura: null, tracejado: [1.5, 1], desenha: true },
nova_alvenaria: { rotulo: "Alvenaria nova", cor: "#d00000", fill: "#d00000", hachura: null, tracejado: null, desenha: true },
nova_drywall: { rotulo: "Drywall novo", cor: "#d00000", fill: "none", hachura: "drywall", tracejado: null, desenha: false },
piso_remover: { rotulo: "Piso a remover", cor: "#333333", fill: "none", hachura: "diagonal", tracejado: null, desenha: true },
revestimento_remover: { rotulo: "Revestimento / louça a remover", cor: "#0b5fff", fill: "none", hachura: "azul", tracejado: null, desenha: false }
};
var k = ["existente", "demolir_parede", "nova_alvenaria", "nova_drywall", "piso_remover", "revestimento_remover"];
var l = [
"Impermeabilizar todas as áreas molhadas.",
"Conferir todas as medidas no local antes da execução.",
"Os elementos a demolir só serão retirados após a verificação de que não são estruturais.",
"O entulho da demolição será removido e destinado conforme a legislação local."
];
var m = [
{ re: /cer[aâ]mic|porcelanat|azulej/i, codigo: "97633", unidade: "M2", descricao: "DEMOLIÇÃO DE REVESTIMENTO CERÂMICO, DE FORMA MANUAL, SEM REAPROVEITAMENTO. AF_09/2023" },
{ re: /madeira|assoalho|tabua|taco/i, codigo: "97643", unidade: "M2", descricao: "REMOÇÃO DE PISO DE MADEIRA (ASSOALHO E BARROTE), DE FORMA MANUAL, SEM REAPROVEITAMENTO. AF_09/2023" }
];
function n(_) {
if (_ === "existente") return "Existente";
if (_ === "demolido") return "A demolir";
if (_ === "novo" || _ === "temporario") return "Nova";
return null;
}
function o(_, $) {
var aa = b("BimFases", "./bimfases.js"); if (!aa) return [];
$ = p($);
var ba = aa.classificar(_ || {}, undefined, $);
return aa.pecas(_ || {}, $).map(function (ca) {
var da = ba.porId[ca.id];
return { id: ca.id, origem: ca.origem, categoria: s(ca), el: ca.el, status: da, fase: n(da) };
});
}
function p(_) {
if (_ && typeof _.categoriaFam === "function") return _;
var $ = b("FamiliasRA", "./familiasra.js"), aa = {}, ba = {};
Object.keys(_ || {}).forEach(function (ca) { aa[ca] = _[ca]; });
aa.categoriaFam = function (ca) { if (!ba.hasOwnProperty(ca)) { var da = $ && $.obter ? $.obter(ca, true) : null; ba[ca] = da ? da.categoria : null; } return ba[ca]; };
return aa;
}
var q = /bacia|vaso|lavat[oó]rio|\bpia\b|cuba|tanque|bidet|mict[oó]rio|chuveiro|loucas?\b/i;
var r = /drywall|dry-wall|gesso acartonado|placa de gesso|steel ?frame/i;
function s(_) {
var $ = _.el || {};
if (_.origem === "caixa" && (_.categoria === "parede" || $.tipo === "parede")) return "parede";
if (_.origem === "familia") {
if (_.categoria === "porta" || _.categoria === "janela") return _.categoria;
if (q.test(d($.famId) + " " + d($.tipoId))) return "louca";
}
return "outro";
}
function t(_) { return r.test(JSON.stringify((_ && _.tipoParede) || "") + " " + d(_ && _.material)); }
function u(_) {
var $ = _ && _.categoria, aa = _ && _.fase;
if (!aa) return null;
if ($ === "parede" || $ === "porta" || $ === "janela") {
if (aa === "Existente") return "existente";
if (aa === "A demolir") return "demolir_parede";
return $ === "parede" && t(_.el) ? "nova_drywall" : "nova_alvenaria";
}
if ($ === "louca") return aa === "A demolir" ? "revestimento_remover" : null;
return null;
}
function v(_) { return !!(_ && _.fases && _.fases.reforma === true); }
function w(_, $) {
if (!v(_)) return false;
return c(_.fases.pisoManter).map(String).indexOf(String($)) < 0;
}
function x(_) {
return c(_ && _.ambientes).filter(function ($) { return $ && $.id != null; })
.map(function ($) { return { id: String($.id), nome: d($.nome) || "Ambiente", remover: w(_, $.id), piso: d($.acabPiso) }; });
}
function y(_, $, aa) {
var ba = b("BimFases", "./bimfases.js"); if (!ba) return { ok: false, motivo: "Motor de fases não carregado." };
var ca = { reforma: !!$ };
if (Array.isArray(aa)) ca.pisoManter = aa;
return ba.opFases(ba.lista(_), ca);
}
function z(_, $, aa, ba) {
var ca = b("BimFases", "./bimfases.js"); if (!ca) return { ok: false, motivo: "Motor de fases não carregado." };
var da = ca.lista(_);
if (h.indexOf(aa) < 0) return { ok: false, motivo: "Fase inválida: " + aa + "." };
if (da.length < 2) return { ok: false, motivo: "O projeto tem uma fase só: crie a fase \"Construção nova\" em Gerenciar › Fases." };
var ea = ca.faseNova(da), fa = da[0], ga = {};
ca.pecas(_, ba).forEach(function (ka) { ga[ka.id] = ka; });
var ha = c($).map(String).filter(function (ka) { return ga[ka]; });
if (!ha.length) return { ok: false, motivo: "Selecione peças que tenham fase (parede, porta, janela, louça…)." };
var ia = aa === "Existente" ? { faseCriada: fa, faseDemolida: ca.NENHUM } : (aa === "Nova" ? { faseCriada: ea, faseDemolida: ca.NENHUM } : { faseCriada: fa, faseDemolida: ea });
var ja = ha.map(function (ka) { return { op: "marcar", id: ka, faseCriada: ia.faseCriada, faseDemolida: ia.faseDemolida }; });
return { ok: true, op: ja.length === 1 ? ja[0] : { op: "lote", id: "fase-" + ha.join("-").slice(0, 40), origem: "fase", ops: ja }, ids: ha };
}
function A(_, $) {
$ = $ || {};
var aa = o(_, $.deps), ba = {};
aa.forEach(function (da) { var ea = u(da); if (ea) ba[ea] = (ba[ea] || 0) + 1; });
c(_ && _.ambientes).forEach(function (da) { if (da && da.id != null && w(_, da.id)) ba.piso_remover = (ba.piso_remover || 0) + 1; });
var ca = k.filter(function (da) { return ba[da] && ($.incluirDrywall !== false || da !== "nova_drywall"); }).map(function (da) {
var ea = j[da]; return { chave: da, rotulo: ea.rotulo, cor: ea.cor, fill: ea.fill, hachura: ea.hachura, tracejado: !!ea.tracejado, n: ba[da] };
});
return { itens: ca, presentes: ca.map(function (da) { return da.chave; }) };
}
function B(_, $) {
var aa = b("BimAcabamento", "./bimacabamento.js"); if (!aa) return { porId: {} };
$ = $ || {};
return aa.quantidades(_, { avaliarFam: $.avaliarFam, vaos: $.vaos, forroDe: $.forroDe, niveis: $.niveis });
}
function C(_, $, aa) {
var ba = false;
for (var ca = 0, da = _.length - 1; ca < _.length; da = ca++) {
var ea = _[ca], fa = _[da];
if (((ea.z > aa) !== (fa.z > aa)) && ($ < (fa.x - ea.x) * (aa - ea.z) / ((fa.z - ea.z) || 1e-12) + ea.x)) ba = !ba;
}
return ba;
}
function D(_, $, aa) {
var ba = _ && _.calc; if (!ba || ba.estado !== "delimitado" || c(ba.contorno).length < 3) return false;
if (!C(ba.contorno, $, aa)) return false;
return !c(ba.furos).some(function (ca) { return c(ca).length >= 3 && C(ca, $, aa); });
}
function E(_, $, aa) {
var ba = b("BimEdit", "./bimedit.js"), ca = {};
try { ca = ba && ba.vaosDasParedes && $ && $.avaliarFam ? ba.vaosDasParedes(_, $.avaliarFam) : {}; } catch (ha) { ca = {}; }
var da = c(_ && _.ambientes), ea = {}, fa = 0, ga = 0;
aa.forEach(function (ha) {
if (ha.categoria !== "parede" || ha.fase !== "A demolir" || !ha.el) return;
var ia = ha.el, ja = +ia.comprimento, ka = +ia.altura;
if (!(ja > 0) || !(ka > 0)) return;
var la = ja * ka;
try { var ma = ba && ba.medidasDe ? ba.medidasDe(ia, ca[ia.id] ? ca[ia.id].areaVaos : 0, true) : null; if (ma && e(ma.area) && ma.area >= 0) la = ma.area; } catch (Aa) {}
var na = +ia.rotY || 0, oa = Math.cos(na), pa = -Math.sin(na), qa = -pa, ra = oa, sa = +ia.cx || 0, ta = +ia.cz || 0;
var ua = (+ia.espessura || 0.15) / 2 + 0.1, va = (+ia.cy || 0) - ka / 2;
var wa = [[sa, ta], [sa + qa * ua, ta + ra * ua], [sa - qa * ua, ta - ra * ua]];
var xa = da.filter(function (Aa) { var Ba = Aa && Aa.calc; return Ba && (!e(Ba.base) || (va > Ba.base - 0.6 && va < (e(Ba.topo) ? Ba.topo : Ba.base + 3) - 0.1)); });
var ya = null;
for (var za = 0; za < wa.length && !ya; za++) ya = xa.filter(function (Aa) { return D(Aa, wa[za][0], wa[za][1]); })[0] || null;
if (ya) ea[String(ya.id)] = (ea[String(ya.id)] || 0) + la; else { fa += la; ga++; }
});
return { por: ea, fora: fa, nFora: ga };
}
function F(_, $) {
var aa = B(_, $), ba = {}, ca = {}, da = {};
var ea = o(_, $ && $.deps), fa = E(_, $, ea);
ea.forEach(function (ia) { if (ia.categoria === "parede") { ba[ia.id] = ia.fase; ca[ia.id] = ia.el; da[ia.id] = t(ia.el); } });
var ga = [], ha = [];
c(_ && _.ambientes).forEach(function (ia) {
if (!ia || ia.id == null) return;
var ja = aa.porId[String(ia.id)];
var ka = { id: String(ia.id), nome: d(ia.nome) || "Ambiente", delimitado: !!(ja && ja.estado === "delimitado"), demolirParede: 0, novaAlvenaria: 0, novaDrywall: 0, pisoRemover: 0, areaPiso: 0 };
if (!ka.delimitado) { ha.push("Ambiente \"" + ka.nome + "\" não delimitado: sem quantidade (feche a região com paredes)."); ga.push(ka); return; }
c(ja.lados).forEach(function (la) {
if (la.tipo !== "parede" || !e(la.area) || la.duplicado) return;
var ma = ba[String(la.id)];
if (ma === "Nova") { if (da[String(la.id)]) ka.novaDrywall += la.area; else ka.novaAlvenaria += la.area; }
});
ka.demolirParede = fa.por[ka.id] || 0;
ka.areaPiso = e(ja.areaPiso) ? ja.areaPiso : 0;
if (w(_, ia.id)) ka.pisoRemover = ka.areaPiso;
ga.push(ka);
});
return { ambientes: ga, avisos: ha, demolirFora: fa.fora, demolirForaN: fa.nFora };
}
function G(_, $) { return _.reduce(function (aa, ba) { return aa + (ba[$] || 0); }, 0); }
function H(_, $) {
var aa = F(_, $), ba = aa.ambientes.filter(function (ga) { return ga.delimitado && (ga.demolirParede > 0 || ga.pisoRemover > 0); });
var ca = ba.map(function (ga) { return [ga.nome, g(ga.demolirParede), g(ga.pisoRemover)]; });
var da = aa.demolirFora > 0.005 ? aa.demolirFora : 0;
if (da) ca.push(["Fora dos ambientes (muro, fachada)", g(da), "0,00"]);
var ea = G(ba, "demolirParede") + da, fa = G(ba, "pisoRemover");
if (!ca.length) ca.push(["Nada a demolir", "0,00", "0,00"]); else ca.push(["TOTAL", g(ea), g(fa)]);
return { titulo: "QUADRO DE DEMOLIÇÃO", cabecalho: ["Ambiente", "Parede a demolir (m²)", "Piso a remover (m²)"], linhas: ca,
dados: { ambientes: ba, foraParede: f(da), totalParede: f(ea), totalPiso: f(fa) }, avisos: aa.avisos };
}
function I(_, $) {
var aa = F(_, $), ba = aa.ambientes.filter(function (fa) { return fa.delimitado && (fa.novaAlvenaria > 0 || fa.novaDrywall > 0); });
var ca = ba.map(function (fa) { return [fa.nome, g(fa.novaAlvenaria), g(fa.novaDrywall)]; });
var da = G(ba, "novaAlvenaria"), ea = G(ba, "novaDrywall");
if (!ca.length) ca.push(["Nada a construir", "0,00", "0,00"]); else ca.push(["TOTAL", g(da), g(ea)]);
return { titulo: "QUADRO DE CONSTRUÇÃO", cabecalho: ["Ambiente", "Alvenaria nova (m²)", "Drywall novo (m²)"], linhas: ca,
dados: { ambientes: ba, totalAlvenaria: f(da), totalDrywall: f(ea) }, avisos: aa.avisos };
}
function J(_) { return String(Math.round(_ * 100)); }
function K(_, $, aa, ba) {
if (!e($) || !e(aa)) return "";
return J($) + "×" + J(aa) + (_ === "janela" ? "/" + J(e(ba) ? ba : 0) : "");
}
function L(_, $, aa, ba) {
var ca = $ && $.valores, da = ca ? +ca.Largura : NaN, ea = ca ? +ca.Altura : NaN;
if (_ !== "porta" || !e(da) || !e(ea) || !e(aa) || !e(ba) || da <= 0 || ea <= 0) return null;
if (da > aa + 0.001 || ea > ba + 0.001 || aa - da > 0.3 || ba - ea > 0.3) return null;
return aa - da < 0.001 && ba - ea < 0.001 ? null : { larg: da, alt: ea };
}
function M(_, $) {
var aa = {}, ba = $ || {}, ca = b("EsquadriaReal", "./esquadriareal.js"), da = null;
try { da = _ && _.esquadria && ca && ca.solidos ? ca.solidos(_) : null; } catch (ia) { da = null; }
if (!da && _ && Array.isArray(_.solidos)) da = _.solidos;
[(_ && _.valores) || {}, ba.$tipo || {}, ba].forEach(function (ia, ja) { if (ja !== 1 || !(_ && _.valores)) Object.keys(ia).forEach(function (ka) { if (/^Material_/.test(ka) && typeof ia[ka] === "string" && ia[ka].trim()) aa[ka] = ia[ka].trim(); }); });
function ea(ia) { return ia.charAt(0).toLowerCase() + ia.slice(1); }
var fa = aa.Material_folha || "", ga = aa.Material_vidro || "", ha;
if (/^vidro/i.test(fa)) { ga = fa; fa = ""; }
if (ga && da && !da.some(function (ia) { return ia && ia.material === ga; })) ga = "";
ha = fa || aa.Material_marco || aa.Material_batente || "";
if (!ha) return ga;
return ha + (fa && aa.Material_batente && aa.Material_batente !== fa ? ", batente em " + ea(aa.Material_batente) : "") + (ga ? " e " + ea(ga) : "");
}
function N(_, $, aa, ba) {
var ca = c(_ && _.projeto && _.projeto.tipos && _.projeto.tipos[$]); if (!ca.length) return "";
var da = b("BimParam", "./bimparam.js"), ea = da && da.tipoIdDe ? da.tipoIdDe(aa, $, ba) : null, fa;
for (fa = 0; fa < ca.length; fa++) if (ca[fa] && String(ca[fa].id) === String(ea)) return d(ca[fa].valores && ca[fa].valores.marcaTipo).trim();
return "";
}
function O(_) {
var $ = {}, aa = 0, ba = 0;
_.forEach(function (ca) { if (ca.propria) { var da = ca.tipo + "|" + ca.chave; ($[da] = $[da] || []).push(ca.propria.toUpperCase()); } });
Object.keys($).forEach(function (ca) { var da = {}, ea = 0; $[ca].forEach(function (fa) { if (!da[fa]) { da[fa] = 1; ea++; } }); aa += ea - 1; ba += $[ca].length - ea; });
return aa > ba;
}
function P(_) {
var $ = _.filter(function (aa) { return aa.daPeca; }); if (!$.length) return "";
return "As portas e janelas têm número próprio (" + $[0].daPeca + ($.length > 1 ? ", " + $[1].daPeca + ($.length > 2 ? "…" : "") : "") + "): o quadro junta as iguais pelo código do modelo (" + $[0].marca + "), e o número de cada uma continua em Propriedades e na etiqueta.";
}
function Q(_, $) {
$ = $ || {};
var aa = $.avaliarFam || ($.deps && $.deps.avaliarFam) || null;
var ba = o(_, $.deps), ca = {}, da = 0, ea = 0, fa = 0;
ba.forEach(function (Aa) { if (Aa.categoria === "parede" && e(Aa.el.cx) && e(Aa.el.cz)) { ca[Aa.id] = Aa.el; da++; ea += Aa.el.cx; fa += Aa.el.cz; } });
if (da) { ea /= da; fa /= da; }
var ga = { porta: 0, janela: 0 }, ha = [], ia = {}, ja = b("FamiliasRA", "./familiasra.js");
function ka(Aa) {
if (!ia.hasOwnProperty(Aa)) { var Ba = null; try { Ba = ja && ja.obter ? ja.obter(Aa, true) : null; } catch (Ca) { Ba = null; } ia[Aa] = d(Ba && Ba.nome) || d(Aa); }
return ia[Aa];
}
ba.forEach(function (Aa) {
if (Aa.categoria !== "porta" && Aa.categoria !== "janela") return;
var Ba = Aa.el || {}, Ca = Aa.categoria, Da = null, Ea = Ba.host ? ca[String(Ba.host.id)] : null;
var Fa = $.yMin != null && $.yMax != null && Ea && e(Ea.cy) && e(Ea.altura) && (Ea.cy - Ea.altura / 2 < $.yMin || Ea.cy - Ea.altura / 2 > $.yMax);
try {
var Ga = typeof aa === "function" ? aa(Ba.famId, Ba.tipoId, Ba.inst) : null; Da = Ga && Ga.abertura && Ga.abertura.largura > 0 ? Ga.abertura : null;
if (!Da && Ga && Ga.caixa && e(Ga.caixa.x0) && e(Ga.caixa.x1) && e(Ga.caixa.y0) && e(Ga.caixa.y1)) {
var Ha = Math.max(Ga.caixa.x1 - Ga.caixa.x0, e(Ga.caixa.z0) && e(Ga.caixa.z1) ? Ga.caixa.z1 - Ga.caixa.z0 : 0), Ia = Math.max(0, Ga.caixa.y0), Ja = Ga.caixa.y1 - Ia;
if (Ha > 0 && Ja > 0) Da = { largura: Ha, altura: Ja, peitoril: Ia };
}
} catch (Ta) { Da = null; }
var Ka = Da ? Da.largura : null, La = Da ? Da.altura : null, Ma = Da ? (e(Da.peitoril) ? Da.peitoril : 0) : null, Na = L(Ca, Ga, Ka, La);
if (Da && Ea && e(Ea.altura) && Ea.altura > 0 && Ma + La > Ea.altura + 0.02) { La = Math.max(0.05, Ea.altura - Ma); if (Na && Na.alt > La) Na = null; }
var Oa = M(Ga, Ba.inst), Pa = [d(Ba.famId), d(Ba.tipoId), Ka, La, Ma].join("|"), Qa = Pa + "|" + Oa;
var Ra = { x: 0, z: 0 }, Sa = Ea && e(Ea.espessura) ? Ea.espessura : 0.15;
if (Ea && e(Ea.rotY)) {
Ra = { x: Math.sin(Ea.rotY), z: Math.cos(Ea.rotY) };
if ((Ba.x - ea) * Ra.x + (Ba.z - fa) * Ra.z < 0) { Ra.x = -Ra.x; Ra.z = -Ra.z; }
}
ha.push({ id: Aa.id, tipo: Ca, chave: Qa, base: Pa, marca: "", famId: d(Ba.famId), tipoId: d(Ba.tipoId), nome: ka(Ba.famId),
material: Oa, larg: Ka, alt: La, peit: Ca === "janela" ? Ma : null, base0: Ma, folha: Na, fase: Aa.fase,
x: e(Ba.x) ? Ba.x : null, z: e(Ba.z) ? Ba.z : null, nx: Ra.x, nz: Ra.z, esp: Sa, hostId: Ba.host ? String(Ba.host.id) : "", texto: K(Ca, Na ? Na.larg : Ka, Na ? Na.alt : La, Ma),
fora: !!Fa, propria: Ba.marcaLote ? "" : d(Ba.marca).trim(), doTipo: N(_, Ca, Ba, Ga) });
});
var la = O(ha);
ha.forEach(function (Aa) { Aa.daPeca = la ? Aa.propria : ""; Aa.digitada = (la ? "" : Aa.propria) || Aa.doTipo; });
function ma(Aa, Ba) {
if (!e(Aa.alt) || !e(Ba.alt)) return true;
return Math.min(Aa.base0 + Aa.alt, Ba.base0 + Ba.alt) - Math.max(Aa.base0, Ba.base0) > 0.5 * Math.min(Aa.alt, Ba.alt);
}
var na = [], oa = [], pa = $.yMin != null && $.yMax != null;
ha.forEach(function (Aa, Ba) { Aa.ord = Ba; });
ha.forEach(function (Aa) {
if (!Aa.fase) { oa.push(Aa); return; }
var Ba = -1;
na.forEach(function (Ca, Da) {
if (Ba >= 0 || Ca.tipo !== Aa.tipo || Ca.x == null || Aa.x == null || Math.abs(Ca.x - Aa.x) >= 0.1 || Math.abs(Ca.z - Aa.z) >= 0.1 || Ca.hostId !== Aa.hostId) return;
if (ma(Ca, Aa)) Ba = Da; else if (pa) (Ca.base0 > Aa.base0 ? Ca : Aa).fora = true;
});
if (Ba < 0) na.push(Aa); else if ((Aa.larg || 0) * (Aa.alt || 0) > (na[Ba].larg || 0) * (na[Ba].alt || 0)) { oa.push(na[Ba]); na[Ba] = Aa; } else oa.push(Aa);
});
function qa(Aa) { return Aa.toUpperCase().replace(/^(\D+)0+(\d)/, "$1$2"); }
function ra(Aa) { return (Aa < 10 ? "0" : "") + Aa; }
function sa(Aa) { return !Aa.fase ? 2 : Aa.hostId ? 0 : 1; }
var ta = ha.slice().sort(function (Aa, Ba) { return sa(Aa) - sa(Ba) || Aa.ord - Ba.ord; }), ua = {}, va = {}, wa = {}, xa = {};
ta.forEach(function (Aa) {
var Ba = Aa.tipo + "|" + Aa.base, Ca = Aa.tipo + "|" + Aa.chave;
if (!ua[Ba]) { ua[Ba] = ++ga[Aa.tipo]; va[Ba] = []; }
if (va[Ba].indexOf(Ca) < 0) va[Ba].push(Ca);
if (Aa.digitada) { var Da = qa(Aa.digitada); if (!wa[Da]) wa[Da] = { de: {}, como: Aa.digitada }; wa[Da].de[Ca] = 1; }
});
function ya(Aa, Ba) { var Ca = wa[qa(Aa)]; return !Ca || !!Ca.de[Ba]; }
Object.keys(ua).forEach(function (Aa) {
var Ba = Aa.charAt(0) === "p" ? "P" : "J", Ca = Aa.slice(0, Aa.indexOf("|")), Da = ua[Aa], Ea = 0;
va[Aa].forEach(function (Fa, Ga) {
var Ha;
if (Ga === 0) { Ha = Ba + ra(Da); while (!ya(Ha, Fa)) { Da = ++ga[Ca]; Ha = Ba + ra(Da); } }
else do { Ha = Ba + ra(Da) + (Ea < 26 ? "" : String.fromCharCode(64 + Math.floor(Ea / 26))) + String.fromCharCode(65 + Ea % 26); Ea++; } while (!ya(Ha, Fa));
var Ia = wa[qa(Ha)]; xa[Fa] = Ia ? Ia.como : Ha;
});
});
function za(Aa) { Aa.auto = xa[Aa.tipo + "|" + Aa.chave] || ""; Aa.marca = Aa.digitada && qa(Aa.digitada) !== qa(Aa.auto) ? Aa.digitada : Aa.auto; }
na.forEach(za);
if ($.todas) { oa.forEach(za); return na.concat(oa); }
return na.filter(function (Aa) { return !Aa.fora; });
}
function R(_, $) {
var aa = {}, ba = {}; Object.keys($ || {}).forEach(function (ca) { if (ca !== "yMin" && ca !== "yMax") aa[ca] = $[ca]; }); aa.todas = true;
Q(_, aa).forEach(function (ca) { ba[ca.id] = { marca: ca.marca, auto: ca.auto, daPeca: ca.daPeca, chave: ca.tipo + "|" + ca.chave, folha: ca.folha }; });
return ba;
}
function S(_, $) {
var aa = /^(\D*)(\d*)(.*)$/.exec(_), ba = /^(\D*)(\d*)(.*)$/.exec($);
if (aa[1] !== ba[1]) return aa[1] < ba[1] ? -1 : 1;
return (+aa[2] || 0) - (+ba[2] || 0) || (aa[3] < ba[3] ? -1 : aa[3] > ba[3] ? 1 : 0);
}
function T(_, $) {
return Q(_, $).filter(function (aa) { return aa.x != null && aa.z != null; }).map(function (aa) {
return { id: aa.id, marca: aa.marca, daPeca: aa.daPeca, texto: aa.texto, tipo: aa.tipo, centro: { x: aa.x, z: aa.z }, normal: { x: aa.nx, z: aa.nz }, esp: aa.esp };
});
}
function U(_, $) {
var aa = Q(_, $), ba = {}, ca = [], da = {}, ea = [];
aa.forEach(function (ja) {
var ka = [ja.tipo, ja.marca, ja.chave].join("|"), la = ja.marca.toUpperCase();
if (!ba[ka]) { ba[ka] = { marca: ja.marca, tipo: ja.tipo, nome: ja.nome, larg: ja.larg, alt: ja.alt, peit: ja.peit, folha: ja.folha, material: ja.material, qtd: 0, ids: [] }; ca.push(ka); }
ba[ka].qtd++; ba[ka].ids.push(ja.id);
if (da[la] == null) da[la] = ja.chave;
else if (da[la] !== ja.chave && da[la] !== true) { da[la] = true; ea.push("A marca \"" + ja.marca + "\" está em esquadrias diferentes: confira o campo Marca em Propriedades."); }
});
ca.sort(function (ja, ka) { return ba[ja].tipo === ba[ka].tipo ? S(ba[ja].marca, ba[ka].marca) : (ba[ja].tipo === "porta" ? -1 : 1); });
var fa = ca.map(function (ja) { return ba[ja]; });
var ga = fa.map(function (ja) {
var ka = ja.folha ? ja.folha.larg : ja.larg, la = ja.folha ? ja.folha.alt : ja.alt, ma = ja.tipo === "porta" ? "Porta" : "Janela";
return [ja.marca, (ja.nome.toLowerCase().indexOf(ma.toLowerCase()) === 0 ? "" : ma + " ") + ja.nome + (ja.folha ? " (vão " + J(ja.larg) + "×" + J(ja.alt) + ")" : ""),
e(ka) ? J(ka) : "s/ medida", e(la) ? J(la) : "s/ medida", ja.tipo === "janela" && e(ja.peit) ? J(ja.peit) : "-", String(ja.qtd), ja.material || "informe"];
});
if (!ga.length) ga.push(["Nenhuma esquadria", "", "", "", "", "", ""]);
var ha = { Existente: 0, Nova: 0, "A demolir": 0 }; aa.forEach(function (ja) { ha[ja.fase]++; });
var ia = P(aa); if (ia) ea.push(ia);
return { titulo: "PORTAS E JANELAS", cabecalho: ["Marca", "Tipo / descrição", "Largura (cm)", "Altura (cm)", "Peitoril (cm)", "Quantidade", "Material"], linhas: ga,
dados: { n: ha, total: aa.length, grupos: fa, esquadrias: aa }, avisos: ea };
}
var V = { demolicao: H, construcao: I, esquadrias: U };
function W(_) {
var $ = d(_).trim();
if (!$) return { codigo: null, motivo: "o ambiente não tem o acabamento do piso preenchido: sem o material não há composição de remoção — pendente" };
for (var aa = 0; aa < m.length; aa++) if (m[aa].re.test($)) return { codigo: m[aa].codigo, unidade: m[aa].unidade, descricao: m[aa].descricao, fonte: "mapa" };
return { codigo: null, motivo: "piso \"" + $ + "\": o mapa de remoção cobre cerâmica/porcelanato e madeira — escolha a composição à mão — pendente" };
}
function X(_, $) {
if (!v(_)) return [];
var aa = B(_, $), ba = [];
c(_.ambientes).forEach(function (ca) {
if (!ca || ca.id == null || !w(_, ca.id)) return;
var da = aa.porId[String(ca.id)], ea = d(ca.nome) || "Ambiente", fa = W(ca.acabPiso);
var ga = { id: "remover-piso:" + ca.id, ambId: String(ca.id), rotulo: "Remoção de piso existente — " + ea, quantidade: da && e(da.areaPiso) ? da.areaPiso : 0, unidade: fa.unidade || "M2" };
if (!(da && da.estado === "delimitado" && e(da.areaPiso))) { ga.codigo = null; ga.motivo = "ambiente não delimitado: sem área de piso — pendente"; }
else if (!fa.codigo) { ga.codigo = null; ga.motivo = fa.motivo; }
else { ga.codigo = fa.codigo; ga.descricao = fa.descricao; }
ba.push(ga);
});
return ba;
}
function Y(_, $, aa) {
aa = aa || {};
var ba = A(_, { incluirDrywall: aa.incluirDrywall, deps: aa.deps }), ca = Math.max(40, Math.min(75, $.w * 0.22)), da = $.x + $.w - ca, ea = $.y + 4, fa = [];
if (ba.itens.length) {
fa.push({ tipo: "tabela", x: da, y: ea, w: ca, h: (ba.itens.length + 1) * 5, titulo: "LEGENDA", cabecalho: ["Convenção"],
linhas: ba.itens.map(function (la) { return [la.rotulo]; }),
amostras: ba.itens.map(function (la) { return { cor: la.cor, fill: la.fill, hachura: la.hachura, tracejado: la.tracejado }; }) });
ea += (ba.itens.length + 1) * 5 + 10;
}
var ga = c(aa.notas).length ? c(aa.notas) : l, ha = ["NOTAS"];
ga.forEach(function (la, ma) { ha.push((ma + 1) + ". " + la); });
var ia = 2.2, ja = ha.length * 3.6 + 4;
fa.push({ tipo: "texto", x: da, y: ea, w: ca, h: ja, alt: ia, linhas: ha });
ea += ja + 6;
var ka = H(_, aa);
fa.push({ tipo: "tabela", x: da, y: ea, w: ca, h: Math.max(10, (ka.linhas.length + 1) * 5), titulo: ka.titulo, cabecalho: ka.cabecalho, linhas: ka.linhas });
return { blocos: fa, legenda: ba, demolicao: ka };
}
var Z = {
FASES: h, ESTILOS: j, ORDEM_LEGENDA: k, NOTAS_PADRAO: l, MAPA_PISO: m, FONTE: i, TABELAS: V,
nomeFase: n, categoriaDe: s, ehDrywall: t, reforma: v, pisoRemove: w, ambientesPiso: x,
pecasDaFase: o, estiloDe: u, opFase: z, opReforma: y,
faseDe: function (_, $, aa) { var ba = o(_, aa).filter(function (ca) { return ca.id === String($); })[0]; return ba ? ba.fase : null; },
legenda: A, porAmbiente: F, tabelaDemolicao: H, tabelaConstrucao: I, tabelaEsquadrias: U, esquadriasMarcadas: Q, codigos: R, recadoPorPeca: P, medidaFolha: L, materialDe: M, ordemMarca: S, marcasPlanta: T, textoMedidas: K,
servicoPiso: W, servicosOrc: X, blocosDaFolha: Y
};
a.BimConstruirDemolir = Z;
if (typeof module !== "undefined" && module.exports) module.exports = Z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
