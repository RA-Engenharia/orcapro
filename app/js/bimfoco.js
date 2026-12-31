/*RA:b20388699e727e28432e19c1e7c20ea5:bb6a3b476d6b0a69092cf3b6c902ac58*/
(function (a) {
"use strict";
var b = [
{ id: "arquitetura", rotulo: "Arquitetura" },
{ id: "hidrossanitario", rotulo: "Hidrossanitário" },
{ id: "eletrica", rotulo: "Elétrica" },
{ id: "estrutura", rotulo: "Estrutura" },
{ id: "coordenacao", rotulo: "Coordenação" }
];
var c = {}; b.forEach(function ($) { c[$.id] = $; });
var d = b.filter(function ($) { return $.id !== "coordenacao"; }).concat([{ id: "climatizacao", rotulo: "Climatização" }]);
var e = {}; d.forEach(function ($) { e[$.id] = $; });
var f = [
{ id: "paredes", rotulo: "Paredes", disc: "arquitetura", re: /^IFC(WALL|CURTAINWALL)/ },
{ id: "lajes", rotulo: "Lajes e pisos", disc: "arquitetura", re: /^IFCSLAB/ },
{ id: "coberturas", rotulo: "Coberturas", disc: "arquitetura", re: /^IFCROOF/ },
{ id: "forros", rotulo: "Forros e acabamentos", disc: "arquitetura", re: /^IFCCOVERING/ },
{ id: "portas", rotulo: "Portas", disc: "arquitetura", re: /^IFCDOOR/ },
{ id: "janelas", rotulo: "Janelas", disc: "arquitetura", re: /^IFCWINDOW/ },
{ id: "escadas", rotulo: "Escadas e guarda-corpos", disc: "arquitetura", re: /^IFC(STAIR|RAMP|RAILING)/ },
{ id: "mobiliario", rotulo: "Mobiliário", disc: "arquitetura", re: /^IFCFURNISHING|^IFCFURNITURE/ },
{ id: "terreno", rotulo: "Terreno e entorno", disc: "arquitetura", re: /^IFC(GEOGRAPHICELEMENT|SITE|TRANSPORTELEMENT)/ },
{ id: "pilares", rotulo: "Pilares", disc: "estrutura", re: /^IFCCOLUMN/ },
{ id: "vigas", rotulo: "Vigas", disc: "estrutura", re: /^IFCBEAM/ },
{ id: "fundacoes", rotulo: "Fundações", disc: "estrutura", re: /^IFC(FOOTING|PILE)/ },
{ id: "perfis", rotulo: "Perfis e chapas", disc: "estrutura", re: /^IFC(MEMBER|PLATE|FASTENER|MECHANICALFASTENER)/ },
{ id: "armacao", rotulo: "Armação", disc: "estrutura", re: /^IFCREINFORCING/ },
{ id: "tubos", rotulo: "Tubos", disc: "hidrossanitario", re: /^IFCPIPESEGMENT/ },
{ id: "conexoes", rotulo: "Conexões (joelhos, tês, luvas)", disc: "hidrossanitario", re: /^IFCPIPEFITTING/ },
{ id: "registros", rotulo: "Acessórios e válvulas", disc: "hidrossanitario", re: /^IFC(VALVE|FLOWCONTROLLER)/ },
{ id: "aparelhos", rotulo: "Louças e metais", disc: "hidrossanitario", re: /^IFC(SANITARYTERMINAL|FLOWTERMINAL)/ },
{ id: "caixas", rotulo: "Caixas e ralos", disc: "hidrossanitario", re: /^IFC(DISTRIBUTIONCHAMBERELEMENT|WASTETERMINAL)/ },
{ id: "reservatorios", rotulo: "Equipamentos e reservatórios", disc: "hidrossanitario", re: /^IFC(FLOWSTORAGEDEVICE|TANK|FLOWTREATMENTDEVICE|PUMP|FIRESUPPRESSIONTERMINAL)/ },
{ id: "eletrodutos", rotulo: "Eletrodutos e eletrocalhas", disc: "eletrica", re: /^IFC(CABLECARRIER|CONDUIT)/ },
{ id: "fiacao", rotulo: "Fiação", disc: "eletrica", re: /^IFC(CABLESEGMENT|CABLEFITTING)/ },
{ id: "caixaseletricas", rotulo: "Caixas de passagem e de ligação", disc: "eletrica", re: /^IFCJUNCTIONBOX/ },
{ id: "luminarias", rotulo: "Luminárias", disc: "eletrica", re: /^IFC(LIGHTFIXTURE|LAMP)/ },
{ id: "pontos", rotulo: "Tomadas, interruptores e sensores", disc: "eletrica", re: /^IFC(OUTLET|SWITCHINGDEVICE|ELECTRICAPPLIANCE|SENSOR)/ },
{ id: "quadros", rotulo: "Quadros", disc: "eletrica", re: /^IFC(ELECTRICDISTRIBUTIONBOARD|ELECTRICFLOWSTORAGEDEVICE|ELECTRICDISTRIBUTION|PROTECTIVEDEVICE)/ },
{ id: "dutos", rotulo: "Dutos", disc: "climatizacao", re: /^IFCDUCT(SEGMENT)?$/ },
{ id: "conexoesduto", rotulo: "Conexões de duto", disc: "climatizacao", re: /^IFCDUCTFITTING/ },
{ id: "difusores", rotulo: "Difusores e grelhas", disc: "climatizacao", re: /^IFCAIRTERMINAL/ },
{ id: "equipclima", rotulo: "Equipamentos de climatização", disc: "climatizacao", re: /^IFC(UNITARYEQUIPMENT|AIRTOAIRHEATRECOVERY|FAN|COIL|CHILLER|BOILER|COMPRESSOR|HEATEXCHANGER|EVAPORATIVECOOLER|DAMPER)/ }
];
var g = { id: "outros", rotulo: "Outros elementos", disc: null, re: null };
var h = {}; f.concat([g]).forEach(function ($) { h[$.id] = $; });
var i = { PAREDE: "IFCWALL", LAJE: "IFCSLAB", PILAR: "IFCCOLUMN", VIGA: "IFCBEAM", COBERTURA: "IFCROOF", PORTA: "IFCDOOR", JANELA: "IFCWINDOW",
TUBO: "IFCPIPESEGMENT", CONEXAO: "IFCPIPEFITTING", REGISTRO: "IFCVALVE", ELETRODUTO: "IFCCABLECARRIERSEGMENT", DUTO: "IFCDUCTSEGMENT" };
var j = { completo: "coordenacao", civil: "arquitetura", estrutura: "estrutura", hidraulica: "hidrossanitario", eletrica: "eletrica",
metalica: "estrutura", marcenaria: "arquitetura", marmoraria: "arquitetura" };
function k($) { return $ == null ? "" : String($); }
function l($) {
var aa = k($).toUpperCase().replace(/^\s+|\s+$/g, "");
if (!aa) return "";
return i[aa] || aa;
}
function m($, aa) {
var ba = /^IFCFLOWSEGMENT/.test($), ca = /^IFCFLOWFITTING/.test($); if (!ba && !ca) return null;
var da = k(aa).toLowerCase();
if (da === "eletrica") return h.eletrodutos;
if (da === "climatizacao" || da === "mecanica") return h[ba ? "dutos" : "conexoesduto"];
return h[ba ? "tubos" : "conexoes"];
}
function n($, aa) {
var ba = l($);
if (!ba) return g;
var ca = m(ba, aa); if (ca) return ca;
for (var da = 0; da < f.length; da++) if (f[da].re.test(ba)) return f[da];
return g;
}
function o($, aa) {
var ba = n($, aa);
if (ba.disc) return ba.disc;
var ca = k(aa).toLowerCase();
if (ca === "climatizacao" || ca === "mecanica") return "climatizacao";
if (ca === "hidraulica" || ca === "hidrossanitario" || ca === "hidrossanitaria") return "hidrossanitario";
if (ca === "eletrica") return "eletrica";
if (ca === "estrutura" || ca === "metalica") return "estrutura";
return "arquitetura";
}
var p = { tubos: "hidrossanitario", conexoes: "hidrossanitario", registros: "hidrossanitario", eletrodutos: "eletrica", quadros: "eletrica", caixaseletricas: "eletrica" };
var q = { hidrossanitario: { eletrica: 1 } };
function r($, aa) { return !!(q[$] && q[$][aa]); }
var s = 0.12;
var t = 0.22;
var u = { disc: "coordenacao", realce: "", esmaecer: true, fundoOp: s, cats: {}, discOc: {}, cotasOc: false, versao: 0 };
var v = [1, 0.75, 0.5, 0.25];
function w($) { var aa = {}; Object.keys($).forEach(function (ba) { aa[ba] = { vis: $[ba].vis !== false, op: $[ba].op }; }); return aa; }
function x($) { var aa = {}; Object.keys($ || {}).forEach(function (ba) { if ($[ba]) aa[ba] = 1; }); return aa; }
function y() { return { disc: u.disc, realce: u.realce, esmaecer: u.esmaecer, fundoOp: z(u) ? t : u.fundoOp, cats: w(u.cats), discOc: x(u.discOc), cotasOc: u.cotasOc, versao: u.versao }; }
function z($) { $ = $ || u; return $.disc === "coordenacao" && e[$.realce] ? $.realce : ""; }
function A($) { $ = Number($); if (!($ > 0)) return 1; if ($ >= 1) return 1; return Math.max(0.05, Math.round($ * 100) / 100); }
function B($) {
var aa = false;
$ = $ || {};
if ($.disc != null && (c[$.disc] || ($.vista === true && e[$.disc])) && $.disc !== u.disc) { u.disc = $.disc; aa = true; }
if ($.realce != null && ($.realce === "" || e[$.realce]) && $.realce !== u.realce) { u.realce = $.realce; aa = true; }
if ($.esmaecer != null && !!$.esmaecer !== u.esmaecer) { u.esmaecer = !!$.esmaecer; aa = true; }
if ($.cats && typeof $.cats === "object") {
Object.keys($.cats).forEach(function (ba) {
if (!h[ba]) return;
var ca = $.cats[ba] || {}, da = u.cats[ba] || { vis: true, op: 1 }, ea = ca.vis == null ? da.vis !== false : ca.vis !== false, fa = ca.op == null ? A(da.op) : A(ca.op);
if (ea !== (da.vis !== false) || fa !== A(da.op)) aa = true;
if (ea && fa >= 1) delete u.cats[ba]; else u.cats[ba] = { vis: ea, op: fa };
});
}
if ($.discOc && typeof $.discOc === "object") {
Object.keys($.discOc).forEach(function (ba) {
if (!e[ba]) return;
var ca = !!$.discOc[ba], da = !!u.discOc[ba];
if (ca === da) return;
if (ca) u.discOc[ba] = 1; else delete u.discOc[ba];
aa = true;
});
}
if ($.cotasOc != null && !!$.cotasOc !== u.cotasOc) { u.cotasOc = !!$.cotasOc; aa = true; }
if (aa) u.versao++;
return aa;
}
function C() { var $ = Object.keys(u.cats).length > 0 || Object.keys(u.discOc).length > 0; u.cats = {}; u.discOc = {}; if ($) u.versao++; return $; }
function D() { u.disc = "coordenacao"; u.realce = ""; u.esmaecer = true; u.cats = {}; u.discOc = {}; u.cotasOc = false; u.versao++; }
function E($) { $ = $ || u; return ($.disc !== "coordenacao" && $.esmaecer) || !!z($) || Object.keys($.cats).length > 0 || Object.keys($.discOc || {}).length > 0; }
function F($, aa, ba) {
ba = ba || u;
var ca = n($, aa), da = o($, aa);
var ea = ba.cats[ca.id], fa = !!(ea && ea.vis === false) || !!(ba.discOc && ba.discOc[da]), ga = ea ? A(ea.op) : 1;
var ha = z(ba), ia = ba.disc !== "coordenacao" && ba.esmaecer && da !== ba.disc, ja = ia || (!!ha && da !== ha);
if (ja) ga = Math.min(ga, ia ? ba.fundoOp : ba.realceOp || t);
var ka = !fa && ia && r(ba.disc, da);
if (ka) fa = true;
var la = null;
if (!fa && !ja && ((ba.esmaecer && ba.disc === da) || ha === da) && p[ca.id] === da) la = da === "hidrossanitario" ? "sistema" : da === "eletrica" ? "eletrica" : null;
return { cat: ca.id, disc: da, oculto: fa, ocultoFoco: ka, fundo: ja, destaque: la, op: fa ? 0 : ga, selecionavel: !fa && !ia };
}
function G($) {
var aa = {};
($ || []).forEach(function (ca) { var da = n(ca && ca.tipo, ca && ca.disc).id; aa[da] = (aa[da] || 0) + 1; });
var ba = [];
d.forEach(function (ca) {
var da = f.filter(function (ea) { return ea.disc === ca.id && aa[ea.id]; }).map(function (ea) { return { id: ea.id, rotulo: ea.rotulo, n: aa[ea.id] }; });
if (da.length) ba.push({ disc: ca.id, rotulo: ca.rotulo, itens: da, n: da.reduce(function (ea, fa) { return ea + fa.n; }, 0) });
});
if (aa.outros) ba.push({ disc: "outros", rotulo: "Outros", itens: [{ id: "outros", rotulo: g.rotulo, n: aa.outros }] });
return ba;
}
function H($) { return j[$] || "coordenacao"; }
var I = { arquitetura: "arquitetura", estrutural: "estrutura", hidraulica: "hidrossanitario", eletrica: "eletrica", mecanica: "climatizacao", coordenacao: "coordenacao" };
var J = { arquitetura: "arquitetura", estrutura: "estrutural", hidrossanitario: "hidraulica", eletrica: "eletrica", climatizacao: "mecanica", coordenacao: "coordenacao" };
function K($) { return I[k($).toLowerCase()] || "coordenacao"; }
function L($) { return J[$] || "coordenacao"; }
function M($, aa, ba) {
var ca = K($);
if (ca === "coordenacao") return false;
return o(aa, ba) !== ca;
}
function N($, aa, ba) {
var ca = K($);
if (ca === "coordenacao" || !q[ca]) return false;
return r(ca, o(aa, ba));
}
function O($, aa) {
var ba = Math.min($.x + $.w / 2, aa.x + aa.w / 2) - Math.max($.x - $.w / 2, aa.x - aa.w / 2);
var ca = Math.min($.y + $.h / 2, aa.y + aa.h / 2) - Math.max($.y - $.h / 2, aa.y - aa.h / 2);
return ba > 0 && ca > 0 ? ba * ca : 0;
}
function P($) {
var aa = ($ || []).filter(function (ea) { return ea && isFinite(ea.x) && isFinite(ea.y) && ea.w > 0 && ea.h > 0; })
.map(function (ea, fa) { return { id: ea.id, x: ea.x, y: ea.y, w: ea.w, h: ea.h, txt: k(ea.txt), prio: ea.prio || 0, i: fa }; });
aa.sort(function (ea, fa) { return (fa.prio - ea.prio) || (ea.i - fa.i); });
var ba = [], ca = {}, da = {};
aa.forEach(function (ea) {
var fa = false;
for (var ga = 0; ga < ba.length && !fa; ga++) {
var ha = ba[ga];
if (ha.txt === ea.txt && ea.txt !== "" && O(ha, ea) > 0.25 * Math.min(ha.w * ha.h, ea.w * ea.h)) fa = true;
}
if (fa) { ca[ea.id] = 1; return; }
var ia = [[0, 0]], ja;
for (ja = 1; ja <= 3; ja++) ia.push([0, -ja * ea.h * 1.05], [0, ja * ea.h * 1.05]);
ia.push([ea.w * 1.05, 0], [-ea.w * 1.05, 0], [ea.w * 1.05, -ea.h * 1.05], [-ea.w * 1.05, -ea.h * 1.05], [ea.w * 1.05, ea.h * 1.05], [-ea.w * 1.05, ea.h * 1.05]);
var ka = null, la = Infinity;
for (ja = 0; ja < ia.length; ja++) {
var ma = { x: ea.x + ia[ja][0], y: ea.y + ia[ja][1], w: ea.w, h: ea.h }, na = 0;
for (var oa = 0; oa < ba.length; oa++) na += O(ba[oa], ma);
if (na < la - 1e-9) { la = na; ka = ia[ja]; }
if (na === 0) break;
}
if (ka && (ka[0] || ka[1])) da[ea.id] = [ka[0], ka[1]];
ba.push({ x: ea.x + (ka ? ka[0] : 0), y: ea.y + (ka ? ka[1] : 0), w: ea.w, h: ea.h, txt: ea.txt });
});
return { oculto: ca, desl: da };
}
var Q = "orcapro:bim:visib:v1", R = null, S = null;
function T() {
try {
if (S) return JSON.parse(S.ler() || "{}") || {};
if (typeof localStorage !== "undefined") return JSON.parse(localStorage.getItem(Q) || "{}") || {};
} catch ($) {}
return R || {};
}
function U($) {
R = $;
try {
var aa = JSON.stringify($);
if (S) S.gravar(aa); else if (typeof localStorage !== "undefined") localStorage.setItem(Q, aa);
} catch (ba) {}
}
function V($) { S = $ && typeof $.ler === "function" && typeof $.gravar === "function" ? $ : null; R = null; }
function W() {
var $ = { cats: {}, discOc: x(u.discOc), cotasOc: !!u.cotasOc };
Object.keys(u.cats).forEach(function (aa) { $.cats[aa] = { vis: u.cats[aa].vis !== false, op: A(u.cats[aa].op) }; });
return $;
}
function X($) {
var aa = k($); if (!aa) return false;
var ba = T(), ca = W();
if (!Object.keys(ca.cats).length && !Object.keys(ca.discOc).length && !ca.cotasOc) delete ba[aa]; else ba[aa] = ca;
U(ba); return true;
}
function Y($) {
var aa = T(), ba = aa[k($)], ca = JSON.stringify(W());
u.cats = {}; u.discOc = {}; u.cotasOc = false;
if (ba && typeof ba === "object") {
Object.keys(ba.cats || {}).forEach(function (da) {
if (!h[da]) return;
var ea = ba.cats[da] || {}, fa = ea.vis !== false, ga = A(ea.op);
if (!(fa && ga >= 1)) u.cats[da] = { vis: fa, op: ga };
});
Object.keys(ba.discOc || {}).forEach(function (da) { if (e[da] && ba.discOc[da]) u.discOc[da] = 1; });
u.cotasOc = !!ba.cotasOc;
}
if (JSON.stringify(W()) !== ca) u.versao++;
return !!ba;
}
function Z($) { var aa = T(); delete aa[k($)]; U(aa); }
var _ = {
DISCIPLINAS: b, DISC_VIS: d, CATEGORIAS: f, OUTROS: g, OPACIDADES: v, FUNDO_OP: s, REALCE_OP: t, realceDe: z, DA_FITA: j,
categoriaDe: n, disciplinaDe: o, avaliar: F, resumo: G, daFita: H,
daVista: K, paraVista: L, fundoNaVista: M, ocultaNaVista: N, ocultaNoFoco: r, OCULTA_EM: q, DA_VISTA: I, PARA_VISTA: J,
separarRotulos: P, salvarVista: X, carregarVista: Y, esquecerVista: Z, configurar: V,
get: y, set: B, reiniciar: D, restaurarCategorias: C, ativo: E,
cotasOc: function () { return !!u.cotasOc; },
versao: function () { return u.versao; }
};
a.BimFoco = _;
if (typeof module !== "undefined" && module.exports) module.exports = _;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
