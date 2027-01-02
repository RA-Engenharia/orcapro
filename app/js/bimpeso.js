/*RA:16fb6a070ac7edd45bc918929958fa2d:9c69cd53fd97bc6cc654dcb390392f60*/
(function (a) {
"use strict";
var b = 9.80665;
var c = "NBR 6120:2019, Tab. 1", d = "NBR 6120:2019, Tab. A.1", e = "NBR 6120:2019, Tab. 7";
var f = [
{ id: "concreto-celular", nome: "Concreto celular autoclavado C25", kNm3: 5.5, ref: c + " — concreto celular autoclavado", chaves: ["concreto celular", "celular autoclavado"] },
{ id: "bloco-concreto", nome: "Bloco de concreto vazado", kNm3: 14, ref: c + " — bloco de concreto vazado (classes A e B)", chaves: ["bloco de concreto", "bloco estrutural de concreto", "concrete masonry"] },
{ id: "bloco-vidro", nome: "Bloco de vidro", kNm3: 9, ref: c + " — bloco de vidro", chaves: ["bloco de vidro", "tijolo de vidro"] },
{ id: "bloco-ceramico-macico", nome: "Bloco cerâmico maciço (tijolo maciço)", kNm3: 18, ref: c + " — bloco cerâmico maciço", chaves: ["tijolo macico", "bloco ceramico macico"] },
{ id: "bloco-ceramico", nome: "Bloco cerâmico vazado (paredes vazadas)", kNm3: 12, ref: c + " — bloco cerâmico vazado, paredes vazadas", chaves: ["bloco ceramico", "tijolo furado", "tijolo baiano", "tijolo ceramico furado"] },
{ id: "tijolo", nome: "Tijolo (maciço)", kNm3: 18, ref: c + " — bloco cerâmico maciço (tijolo sem especificação = maciço)", chaves: ["tijolo"] },
{ id: "silico-calcario", nome: "Bloco sílico-calcário", kNm3: 20, ref: c + " — bloco sílico-calcário", chaves: ["silico calcario"] },
{ id: "lajota", nome: "Lajota cerâmica", kNm3: 18, ref: c + " — lajota cerâmica", chaves: ["lajota"] },
{ id: "porcelanato", nome: "Porcelanato", kNm3: 23, ref: c + " — porcelanato", chaves: ["porcelanato"] },
{ id: "terracota", nome: "Terracota", kNm3: 21, ref: c + " — terracota", chaves: ["terracota"] },
{ id: "concreto-betuminoso", nome: "Concreto betuminoso", kNm3: 24.5, ref: d + " — concreto betuminoso, 24 a 25 (24,5)", chaves: ["concreto betuminoso", "cbuq"] },
{ id: "concreto-simples", nome: "Concreto simples", kNm3: 24, ref: c + " — concreto simples", chaves: ["concreto simples", "concreto magro", "concreto nao armado", "plain concrete", "lean concrete"] },
{ id: "concreto-armado", nome: "Concreto armado", kNm3: 25, ref: c + " — concreto armado", chaves: ["concreto armado", "concreto estrutural", "concreto protendido", "reinforced concrete", "precast concrete"] },
{ id: "concreto", nome: "Concreto (sem especificação)", kNm3: 25, ref: c + " — concreto armado, adotado para concreto sem especificação (a favor da segurança no içamento)", chaves: ["concreto", "concrete"] },
{ id: "argamassa-autonivelante", nome: "Argamassa autonivelante", kNm3: 24, ref: c + " — argamassa autonivelante", chaves: ["autonivelante"] },
{ id: "argamassa-mista", nome: "Argamassa de cal, cimento e areia", kNm3: 19, ref: c + " — argamassa de cal, cimento e areia", chaves: ["argamassa de cal cimento", "argamassa mista"] },
{ id: "argamassa-cal", nome: "Argamassa de cal", kNm3: 15, ref: c + " — argamassa de cal, 12 a 18 (15)", chaves: ["argamassa de cal"] },
{ id: "argamassa-gesso", nome: "Argamassa de gesso", kNm3: 15, ref: c + " — argamassa de gesso, 12 a 18 (15)", chaves: ["argamassa de gesso"] },
{ id: "argamassa", nome: "Argamassa de cimento e areia", kNm3: 21, ref: c + " — argamassa de cimento e areia, 19 a 23 (21); adotada para argamassa sem especificação", chaves: ["argamassa", "reboco", "emboco", "chapisco", "contrapiso", "mortar"] },
{ id: "ferro-fundido", nome: "Ferro fundido", kNm3: 71.8, ref: c + " — ferro fundido, 71 a 72,5 (71,8)", chaves: ["ferro fundido", "cast iron"] },
{ id: "ferro-forjado", nome: "Ferro forjado", kNm3: 76, ref: c + " — ferro forjado", chaves: ["ferro forjado", "wrought iron"] },
{ id: "aco", nome: "Aço", kNm3: 77.8, ref: c + " — aço, 77 a 78,5 (77,8)", chaves: ["aco", "inox", "steel", "stainless", "galvanizado", "galvanizada", "vergalhao", "ca 50", "ca 60"] },
{ id: "aluminio", nome: "Alumínio e ligas", kNm3: 28, ref: c + " — alumínio e ligas", chaves: ["aluminio", "aluminum", "aluminium"] },
{ id: "cobre", nome: "Cobre", kNm3: 88, ref: c + " — cobre, 87 a 89 (88)", chaves: ["cobre", "copper"] },
{ id: "bronze-latao", nome: "Bronze / latão", kNm3: 84, ref: c + " — bronze e latão, 83 a 85 (84)", chaves: ["bronze", "latao", "brass"] },
{ id: "chumbo", nome: "Chumbo", kNm3: 113, ref: c + " — chumbo, 112 a 114 (113)", chaves: ["chumbo"] },
{ id: "zinco", nome: "Zinco", kNm3: 71.5, ref: c + " — zinco, 71 a 72 (71,5)", chaves: ["zinco", "zinc"] },
{ id: "estanho", nome: "Estanho", kNm3: 74, ref: c + " — estanho", chaves: ["estanho"] },
{ id: "granito", nome: "Granito, sienito, pórfiro", kNm3: 28.5, ref: c + " — granito, sienito, pórfiro, 27 a 30 (28,5)", chaves: ["granito", "sienito", "porfiro", "granite"] },
{ id: "marmore", nome: "Mármore e calcário", kNm3: 28, ref: c + " — mármore e calcário", chaves: ["marmore", "calcario", "marble", "limestone"] },
{ id: "basalto", nome: "Basalto, diorito, gabro", kNm3: 29, ref: c + " — basalto, diorito, gabro, 27 a 31 (29)", chaves: ["basalto", "diorito", "gabro"] },
{ id: "arenito", nome: "Arenito", kNm3: 24, ref: c + " — arenito, 21 a 27 (24)", chaves: ["arenito", "sandstone"] },
{ id: "gnaisse", nome: "Gnaisse", kNm3: 30, ref: c + " — gnaisse", chaves: ["gnaisse"] },
{ id: "ardosia", nome: "Ardósia", kNm3: 28, ref: c + " — ardósia", chaves: ["ardosia", "slate"] },
{ id: "vidro", nome: "Vidro plano em chapas", kNm3: 26, ref: d + " — vidro plano em chapas (comum ou laminado)", chaves: ["vidro", "glass"] },
{ id: "compensado-resinosa", nome: "Compensado de resinosas", kNm3: 5, ref: c + " — compensado de resinosas", chaves: ["compensado de resinosa", "compensado de pinus", "compensado de pinho"] },
{ id: "aglomerado-cimento", nome: "Aglomerado de partículas com cimento", kNm3: 12, ref: c + " — aglomerado de partículas com cimento", chaves: ["aglomerado de cimento", "aglomerado com cimento", "cimento madeira"] },
{ id: "aglomerado", nome: "Aglomerado de partículas (resina)", kNm3: 7.5, ref: c + " — aglomerado de partículas com resina sintética, 7 a 8 (7,5)", chaves: ["aglomerado", "mdp"] },
{ id: "osb", nome: "OSB", kNm3: 7, ref: c + " — OSB (flakeboard / waferboard)", chaves: ["osb"] },
{ id: "mdf", nome: "MDF", kNm3: 8, ref: c + " — MDF", chaves: ["mdf"] },
{ id: "hardboard", nome: "Chapa dura (hardboard)", kNm3: 10, ref: c + " — hardboard", chaves: ["hardboard", "chapa dura"] },
{ id: "eucalipto", nome: "Eucalipto", kNm3: 10, ref: c + " — eucalipto", chaves: ["eucalipto", "eucalyptus"] },
{ id: "pinus", nome: "Pinus (coníferas C30)", kNm3: 6, ref: c + " — coníferas C20/C25/C30 = 5/5,5/6; Pinus não é listado: adotado C30, o maior da classe (a favor da segurança no içamento)", chaves: ["pinus", "pine"] },
{ id: "pinho-cedro", nome: "Pinho, cedro", kNm3: 5, ref: c + " — pinho; cedro", chaves: ["pinho", "cedro"] },
{ id: "louro-imbuia", nome: "Louro, imbuia, pau-óleo", kNm3: 6.5, ref: c + " — louro, imbuia, pau-óleo", chaves: ["louro", "imbuia", "pau oleo"] },
{ id: "angico", nome: "Angico, cabriúva, tatajuba", kNm3: 10, ref: c + " — angico, cabriúva; eucalipto, tatajuba", chaves: ["angico", "cabriuva", "tatajuba"] },
{ id: "ipe", nome: "Ipê, jatobá, sucupira, champanhe", kNm3: 11, ref: c + " — champanhe, ipê, jatobá, sucupira", chaves: ["ipe", "jatoba", "sucupira", "champanhe"] },
{ id: "macaranduba", nome: "Maçaranduba, angelim-ferro", kNm3: 12, ref: c + " — angelim ferro, angelim pedra verdadeiro, catiúba, maçaranduba", chaves: ["macaranduba", "angelim ferro", "catiuba"] },
{ id: "asfalto", nome: "Asfalto", kNm3: 13, ref: d + " — asfalto", chaves: ["asfalto", "asphalt"] },
{ id: "eps", nome: "EPS (alta densidade)", kNm3: 0.3, ref: e + " — EPS de alta densidade", chaves: ["eps", "isopor"] },
{ id: "brita", nome: "Pedra britada", kNm3: 17.5, ref: d + " — pedra britada, 15 a 20 (17,5)", chaves: ["brita", "pedra britada", "gravel"] },
{ id: "seixo", nome: "Seixo", kNm3: 19, ref: d + " — seixo", chaves: ["seixo"] },
{ id: "areia-seca", nome: "Areia seca", kNm3: 15.5, ref: d + " — areia seca, 15 a 16 (15,5)", chaves: ["areia seca"] },
{ id: "areia", nome: "Areia (umidade natural)", kNm3: 18, ref: d + " — areia com umidade natural, 17 a 19 (18)", chaves: ["areia", "sand"] },
{ id: "entulho", nome: "Entulho com concreto", kNm3: 15, ref: d + " — entulho com concreto", chaves: ["entulho"] },
{ id: "argila-arenosa", nome: "Argila arenosa", kNm3: 18, ref: d + " — argila arenosa", chaves: ["argila arenosa"], solo: true },
{ id: "argila", nome: "Argila", kNm3: 19, ref: d + " — argila", chaves: ["argila", "clay"], solo: true },
{ id: "solo", nome: "Solo (enchimento)", kNm3: 18, ref: e + " — solo, 16 a 20 (18)", chaves: ["solo", "aterro", "terra", "soil", "earth"], solo: true }
];
var g = { IFCSPACE: 1, IFCOPENINGELEMENT: 1, IFCANNOTATION: 1, IFCGRID: 1, IFCVIRTUALELEMENT: 1, IFCSITE: 1, IFCZONE: 1 };
var h = { IFCGEOGRAPHICELEMENT: 1, IFCEARTHWORKSFILL: 1, IFCEARTHWORKSCUT: 1 };
var i = {
IFCFURNITURE: 1, IFCFURNISHINGELEMENT: 1, IFCSANITARYTERMINAL: 1, IFCFLOWTERMINAL: 1, IFCLIGHTFIXTURE: 1, IFCLAMP: 1,
IFCOUTLET: 1, IFCSWITCHINGDEVICE: 1, IFCELECTRICDISTRIBUTIONBOARD: 1, IFCJUNCTIONBOX: 1, IFCPROTECTIVEDEVICE: 1,
IFCELECTRICAPPLIANCE: 1, IFCAUDIOVISUALAPPLIANCE: 1, IFCCOMMUNICATIONSAPPLIANCE: 1, IFCMEDICALDEVICE: 1,
IFCTANK: 1, IFCPUMP: 1, IFCVALVE: 1, IFCFLOWCONTROLLER: 1, IFCFLOWMOVINGDEVICE: 1, IFCENERGYCONVERSIONDEVICE: 1,
IFCUNITARYEQUIPMENT: 1, IFCAIRTERMINAL: 1, IFCFIRESUPPRESSIONTERMINAL: 1, IFCSENSOR: 1, IFCALARM: 1,
IFCSTACKTERMINAL: 1, IFCWASTETERMINAL: 1, IFCTRANSPORTELEMENT: 1
};
var j = {
IFCWALL: "Parede", IFCWALLSTANDARDCASE: "Parede", IFCSLAB: "Laje", IFCBEAM: "Viga", IFCCOLUMN: "Pilar",
IFCDOOR: "Porta", IFCWINDOW: "Janela", IFCROOF: "Cobertura", IFCSTAIR: "Escada", IFCSTAIRFLIGHT: "Lance de escada",
IFCRAILING: "Guarda-corpo", IFCFURNISHINGELEMENT: "Mobiliário", IFCFURNITURE: "Mobiliário", IFCPLATE: "Chapa",
IFCMEMBER: "Perfil/Montante", IFCFLOWTERMINAL: "Louça/terminal", IFCFLOWSEGMENT: "Tubo/duto", IFCFLOWFITTING: "Conexão",
IFCPIPESEGMENT: "Tubo", IFCPIPEFITTING: "Conexão", IFCDUCTSEGMENT: "Duto", IFCDUCTFITTING: "Conexão de duto",
IFCBUILDINGELEMENTPROXY: "Elemento genérico", IFCCOVERING: "Revestimento", IFCFOOTING: "Fundação", IFCPILE: "Estaca",
IFCCURTAINWALL: "Fachada cortina", IFCMECHANICALFASTENER: "Fixador", IFCDISCRETEACCESSORY: "Acessório",
IFCFASTENER: "Fixador", IFCREINFORCINGBAR: "Barra de armadura", IFCREINFORCINGMESH: "Tela de armadura",
IFCTENDON: "Cordoalha", IFCLIGHTFIXTURE: "Luminária", IFCOUTLET: "Tomada", IFCSWITCHINGDEVICE: "Interruptor",
IFCSANITARYTERMINAL: "Louça sanitária", IFCELECTRICDISTRIBUTIONBOARD: "Quadro elétrico", IFCTANK: "Reservatório",
IFCCHIMNEY: "Chaminé", IFCSHADINGDEVICE: "Brise", IFCRAMP: "Rampa", IFCRAMPFLIGHT: "Lance de rampa",
IFCGEOGRAPHICELEMENT: "Terreno", IFCEARTHWORKSFILL: "Aterro", IFCCABLECARRIERSEGMENT: "Eletrocalha",
IFCCABLESEGMENT: "Cabo", IFCVALVE: "Registro/válvula", IFCPUMP: "Bomba"
};
function k(W) { return String(W == null ? "" : W).trim(); }
function l(W) { var X = +W; return isFinite(X) ? X : 0; }
function m(W) {
var X = a.Util;
if (X && typeof X.normalizar === "function") return X.normalizar(W);
return String(W || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim();
}
function n(W) { return k(W && W.tipo).toUpperCase(); }
function o(W) {
var X = n(W);
return j[X] || k(W && W.nome) || X.replace(/^IFC/, "") || "Sem classe";
}
function p(W) { return "mat:" + m(W); }
function q(W) { return "tipo:" + k(W).toUpperCase(); }
function r(W) { return /^edit:/.test(k(W && W.uid)) ? k(W.nome).replace(/\s*\([^()]*\)$/, "") : ""; }
function s(W) { var X = W && W.familia; return X && typeof X === "object" ? (r(W) || k(X.famId)) : k(X); }
function t(W) { return k(W && W.nomeIfc) || s(W) || o(W); }
function u(W) {
var X = W && W.familia, Y = X && typeof X === "object" ? k(X.famId) + " " + k(X.tipoId) : k(X);
if (k(Y)) return "fam:" + m(Y);
var Z = k(W && W.nomeIfc).replace(/:\d+$/, "") || r(W);
if (Z) return "nome:" + m(Z);
return "peca:" + k(W && W.tipo).toUpperCase();
}
function v() { return "fam:" + m(String({})); }
function w(W, X) {
if (!/^edit:/.test(k(W && W.uid))) return null;
var Y = (X && X.pesosPeca) || {}, Z = W.familia, _ = !!(Z && typeof Z === "object"), $ = _ ? v() : "peca:" + k(W.tipo).toUpperCase(), aa = Y[$], ba = Y[u(W)];
if (!aa || !(l(aa.kg) > 0) || aa.dispensado || $ === u(W) || (ba && l(ba.kg) > 0)) return null;
return { chave: $, kg: l(aa.kg), ref: k(aa.ref), de: _ ? "todas as famílias desenhadas aqui" : "todas as peças deste tipo" };
}
function x(W) { return W ? k(W.kg).replace(".", ",") + " kg informados antes para " + W.de + " deixaram de valer: confira o desta" : ""; }
function y(W) { return "o peso informado antes (" + k(W.kg).replace(".", ",") + " kg) era um número só para " + W.de; }
function z(W) {
return s(W) || k(W && W.nomeIfc).replace(/:\d+$/, "") || r(W) || o(W);
}
function A(W) {
var X = m(W).replace(/[^a-z0-9]+/g, " ").trim();
if (!X) return [];
return X.split(" ").map(function (Y) { return (Y.length > 3 && Y.charAt(Y.length - 1) === "s") ? Y.slice(0, -1) : Y; });
}
function B(W, X) {
if (!X.length || X.length > W.length) return false;
for (var Y = 0; Y + X.length <= W.length; Y++) {
var Z = 0; while (Z < X.length && W[Y + Z] === X[Z]) Z++;
if (Z === X.length) return true;
}
return false;
}
function C(W, X) {
var Y = A(W); if (!Y.length) return null;
var Z = X || f;
for (var _ = 0; _ < Z.length; _++) {
var $ = Z[_].chaves || [];
for (var aa = 0; aa < $.length; aa++) if (B(Y, A($[aa]))) return Z[_];
}
return null;
}
function D(W, X) {
var Y = (W && Array.isArray(W.materiais)) ? W.materiais.filter(function (_) { return _ && k(_.n); }) : [];
if (!Y.length && X && typeof X.materiaisDe === "function") {
var Z = null; try { Z = X.materiaisDe(W); } catch (_) { Z = null; }
if (Array.isArray(Z)) Y = Z.filter(function (_) { return _ && k(_.n); });
}
return Y;
}
function E(W, X) {
var Y = (X && X.densidades) || {};
var Z = Y[p(W.n)];
if (Z != null && l(Z.kNm3) > 0) return { kNm3: l(Z.kNm3), origem: "usuario", nome: W.n, ref: k(Z.ref) || "informado pelo usuário" };
if (l(W.rho) > 0) return { kNm3: l(W.rho) * b / 1000, origem: "ifc", nome: W.n, ref: "massa específica publicada no IFC (" + l(W.rho) + " kg/m³)" };
var _ = C(W.n, X && X.tabela);
if (_) return { kNm3: _.kNm3, origem: "tabela", nome: W.n, ref: _.ref, entrada: _.id, rotulo: _.nome, solo: !!_.solo };
return null;
}
function F(W, X) {
var Y = (X && X.densidades) || {};
var Z = D(W, X);
if (X && typeof X.gamaPeca === "function") {
var _ = null; try { _ = X.gamaPeca(W); } catch (ja) { _ = null; }
if (_ && l(_.kNm3) > 0) return { ok: true, kNm3: l(_.kNm3), origem: "usuario", ref: k(_.ref) || "informado para esta peça", materiais: Z.map(function (ja) { return { nome: ja.n, kNm3: l(_.kNm3), origem: "usuario" }; }), porPeca: true };
}
if (!Z.length) {
var $ = Y[q(n(W))];
if ($ != null && l($.kNm3) > 0) return { ok: true, kNm3: l($.kNm3), origem: "usuario", ref: k($.ref) || "informado pelo usuário para " + o(W), materiais: [] };
return { ok: false, motivo: "sem material no IFC", semMaterial: true };
}
var aa = [], ba = [];
for (var ca = 0; ca < Z.length; ca++) {
var da = E(Z[ca], X);
if (!da) ba.push(Z[ca].n); else { da.f = Z[ca].f; aa.push(da); }
}
if (ba.length) return { ok: false, motivo: "material sem peso específico: " + ba.join(", "), faltam: ba };
var ea = aa.every(function (ja) { return ja.solo; });
if (aa.length === 1) return { ok: true, kNm3: aa[0].kNm3, origem: aa[0].origem, ref: aa[0].ref, materiais: aa, solo: ea };
var fa = aa.every(function (ja) { return Math.abs(ja.kNm3 - aa[0].kNm3) < 1e-9; });
if (fa) return { ok: true, kNm3: aa[0].kNm3, origem: aa[0].origem, ref: aa[0].ref, materiais: aa, solo: ea };
var ga = aa.every(function (ja) { return ja.f != null && ja.f >= 0; }), ha = 0;
aa.forEach(function (ja) { ha += l(ja.f); });
if (!ga || !(ha > 0)) return { ok: false, motivo: "vários materiais sem proporção no IFC (" + aa.map(function (ja) { return ja.nome; }).join(" + ") + ")", composto: true };
var ia = 0; aa.forEach(function (ja) { ia += ja.kNm3 * l(ja.f) / ha; });
return { ok: true, kNm3: ia, origem: "composto", ref: "média pelas frações do IFC: " + aa.map(function (ja) { return ja.nome + " " + Math.round(l(ja.f) / ha * 100) + "%"; }).join(", "), materiais: aa, solo: ea };
}
function G(W, X) {
if (!X || typeof X.massaDe !== "function") return null;
try { return X.massaDe(W) || null; } catch (Y) { return null; }
}
function H(W, X) {
var Y = n(W);
if (g[Y]) return { ok: false, naoFisico: true, motivo: "não é peça física (" + o(W) + ")" };
var Z = (W && W.qto) || {};
var _ = !!h[Y];
if (l(Z.massa) > 0) {
var $ = l(Z.massa);
return { ok: true, kg: $, kN: $ * b / 1000, fonte: "ifc", massaFonte: k(Z.massaFonte), estimado: false, solo: _,
volume: l(Z.volume) || null, volFonte: l(Z.volume) > 0 ? "ifc" : "" };
}
var aa = G(W, X);
if (aa && aa.seHouverVolume && !i[Y]) aa = null;
if (i[Y] || aa) {
var ba = aa && aa.porMetro ? null : ((X && X.pesosPeca) || {})[u(W)], ca = aa && aa.porMetro ? null : w(W, X);
if (ba && l(ba.kg) > 0) {
var da = l(ba.kg);
return { ok: true, kg: da, kN: da * b / 1000, fonte: "peca", refPeca: k(ba.ref) || "informado pelo usuário", estimado: false, solo: false, porPeca: true };
}
if (aa) {
if (aa.kg != null && l(aa.kg) === 0) return { ok: false, naoFisico: true, motivo: k(aa.ref) || "sem peça" };
if (l(aa.kg) > 0) return { ok: true, kg: l(aa.kg), kN: l(aa.kg) * b / 1000, fonte: "catalogo", refPeca: k(aa.ref), estimado: !!aa.estimado, solo: false, antigo: ca };
return { ok: false, porPeca: !aa.porMetro, antigo: ca, motivo: (k(aa.motivo) || "o catálogo carregado não traz o peso desta peça") + (ca ? "; " + y(ca) + ". Informe de novo o desta" : "") };
}
if (ca) return { ok: false, porPeca: true, antigo: ca, motivo: y(ca) + ". Informe de novo o desta (catálogo do fabricante)" };
return { ok: false, porPeca: true, motivo: "equipamento/mobiliário: o volume modelado é o externo — informe o peso por peça (catálogo do fabricante)" };
}
var ea = l(Z.volume), fa = ea > 0 ? "ifc" : "";
var ga = F(W, X);
if (!ga.ok) return { ok: false, motivo: ga.motivo, volume: ea || null, volFonte: fa, gama: null, semMaterial: !!ga.semMaterial, composto: !!ga.composto, faltam: ga.faltam || [], solo: _ };
if (!(ea > 0) && X && typeof X.volumeMalha === "function") {
var ha = null; try { ha = X.volumeMalha(W); } catch (ja) { ha = null; }
if (ha && l(ha.volume) > 0) { ea = l(ha.volume); fa = "malha"; }
}
if (!(ea > 0)) return { ok: false, motivo: "sem volume no IFC e a malha não é fechada", gama: ga, solo: _ };
var ia = ea * ga.kNm3;
return { ok: true, kN: ia, kg: ia * 1000 / b, fonte: fa === "malha" ? "malha" : "volume", volume: ea, volFonte: fa,
gama: ga, estimado: fa === "malha", solo: _ || !!ga.solo };
}
function I(W, X, Y) {
W.n++;
if (Y && Y.ok) { W.kN += Y.kN; W.kg += Y.kg; W.comPeso++; if (Y.estimado) W.estimados++; }
else if (Y && !Y.naoFisico) W.semPeso++;
}
function J(W, X) { return { chave: W, rotulo: X, n: 0, comPeso: 0, semPeso: 0, estimados: 0, kN: 0, kg: 0, uids: [] }; }
function K(W, X) { return X.kN - W.kN || String(W.rotulo).localeCompare(String(X.rotulo)); }
function L(W, X) {
var Y = Array.isArray(W) ? W : [];
var Z = [], _ = J("carga", "Peso próprio da construção"), $ = J("solo", "Solo e aterro");
var aa = {}, ba = {}, ca = {}, da = [], ea = 0, fa = {};
for (var ga = 0; ga < Y.length; ga++) {
var ha = Y[ga]; if (!ha) continue;
var ia = H(ha, X);
Z.push({ el: ha, p: ia });
if (ia.naoFisico) { ea++; continue; }
if (!ia.ok) { da.push({ el: ha, motivo: ia.motivo }); fa[ia.motivo] = (fa[ia.motivo] || 0) + 1; }
I(ia.ok && ia.solo ? $ : _, ha, ia);
var ja = o(ha), ka = "tipo:" + m(ja);
(aa[ka] = aa[ka] || J(ka, ja));
I(aa[ka], ha, ia); aa[ka].uids.push(ha.uid);
var la = D(ha, X);
var ma = la.length ? la.map(function (sa) { return k(sa.n); }).join(" + ") : "(sem material no IFC)";
var na = "mat:" + m(ma);
(ba[na] = ba[na] || J(na, ma));
I(ba[na], ha, ia); ba[na].uids.push(ha.uid);
var oa = s(ha) || "(sem família)", pa = "fam:" + m(oa);
(ca[pa] = ca[pa] || J(pa, oa));
I(ca[pa], ha, ia); ca[pa].uids.push(ha.uid);
}
function qa(sa) { return Object.keys(sa).map(function (ta) { return sa[ta]; }).sort(K); }
var ra = Y.length - ea;
return {
itens: Z, total: _, solo: $,
porTipo: qa(aa), porMaterial: qa(ba), porFamilia: qa(ca),
semPeso: da, motivos: Object.keys(fa).map(function (sa) { return { motivo: sa, n: fa[sa] }; }).sort(function (sa, ta) { return ta.n - sa.n; }),
naoFisicos: ea, fisicas: ra,
comPeso: _.comPeso + $.comPeso,
cobertura: ra > 0 ? (_.comPeso + $.comPeso) / ra : 0
};
}
function M(W, X) {
if (!(l(X) > 0) || !(l(W) >= 0)) return null;
return l(W) / l(X) * 100;
}
function N(W, X, Y) {
var Z = L(W, Y), _ = Z.total.kN;
var $ = null;
if (X && X.length) { $ = {}; X.forEach(function (ea) { $[ea] = 1; }); }
var aa = [], ba = J("sel", "Seleção"), ca = {};
Z.itens.forEach(function (ea) {
if (ea.p.naoFisico) return;
if ($ && !$[ea.el.uid]) return;
var fa = ea.el, ga = ea.p;
aa.push({
uid: fa.uid, nome: k(fa.nomeIfc) || k(fa.descricao) || k(fa.nome) || n(fa), tipo: o(fa), classe: n(fa),
familia: s(fa), material: D(fa, Y).map(function (ja) { return k(ja.n); }).join(" + "),
volume: ga.volume || null, volFonte: ga.volFonte || "", kNm3: ga.gama ? ga.gama.kNm3 : null, refGama: ga.gama ? ga.gama.ref : (ga.refPeca || ""),
kg: ga.ok ? ga.kg : null, kN: ga.ok ? ga.kN : null, pct: ga.ok && !ga.solo ? M(ga.kN, _) : null,
fonte: ga.ok ? ga.fonte : "", estimado: !!ga.estimado, solo: !!ga.solo, motivo: ga.ok ? "" : ga.motivo, confira: ga.ok ? x(ga.antigo) : ""
});
I(ba, fa, ga);
var ha = o(fa), ia = "tipo:" + m(ha);
(ca[ia] = ca[ia] || J(ia, ha));
I(ca[ia], fa, ga);
});
aa.sort(function (ea, fa) { return l(fa.kN) - l(ea.kN) || String(ea.nome).localeCompare(String(fa.nome)); });
var da = Object.keys(ca).map(function (ea) { var fa = ca[ea]; fa.pct = M(fa.kN, _); return fa; }).sort(K);
ba.pct = M(ba.kN, _);
return { linhas: aa, porTipo: da, selecao: ba, total: Z.total, solo: Z.solo, cobertura: Z.cobertura, ehSelecao: !!$, motivos: Z.motivos };
}
function O(W, X) {
if (W == null || !isFinite(W)) return "";
return (+W).toFixed(X).replace(".", ",");
}
function P(W) { W = String(W == null ? "" : W); return /[;"\n\r]/.test(W) ? '"' + W.replace(/"/g, '""') + '"' : W; }
function Q(W) {
var X = [];
X.push(["Peça", "Tipo", "Família", "Material", "Volume (m³)", "Origem do volume", "Peso específico (kN/m³)", "Peso (kg)", "Peso (kN)", "Participação no peso próprio (%)", "Origem do peso", "Observação"].map(P).join(";"));
(W.linhas || []).forEach(function (Z) {
var _ = Z.fonte === "ifc" ? "massa do IFC" : Z.fonte === "peca" ? "peso por peça informado" : Z.fonte === "catalogo" ? "catálogo do fabricante ou norma" : Z.fonte === "malha" ? "volume da malha (estimado) × peso específico" : Z.fonte === "volume" ? "volume do IFC × peso específico" : "";
var $ = Z.motivo || (Z.solo ? "solo/aterro — fora da participação" : "") || Z.refGama;
if (Z.confira) $ = ($ ? $ + "; " : "") + Z.confira;
X.push([Z.nome, Z.tipo, Z.familia, Z.material, O(Z.volume, 4), Z.volFonte === "malha" ? "malha (estimado)" : Z.volFonte === "ifc" ? "IFC" : "",
O(Z.kNm3, 2), O(Z.kg, Z.kg < 10 ? 3 : 1), O(Z.kN, Z.kN < 0.01 ? 5 : 3), O(Z.pct, 2), _, $].map(P).join(";"));
});
X.push("");
X.push(["Por tipo", "Peças", "Com peso", "Peso (kg)", "Peso (kN)", "Participação (%)"].map(P).join(";"));
(W.porTipo || []).forEach(function (Z) { X.push([Z.rotulo, Z.n, Z.comPeso, O(Z.kg, 1), O(Z.kN, 3), O(Z.pct, 2)].map(P).join(";")); });
X.push("");
var Y = W.selecao || {};
X.push([W.ehSelecao ? "Total da seleção" : "Total", Y.n, Y.comPeso, O(Y.kg, 1), O(Y.kN, 3), O(Y.pct, 2)].map(P).join(";"));
X.push(["Peso próprio da construção (base da participação)", W.total ? W.total.comPeso : "", "", O(W.total && W.total.kg, 1), O(W.total && W.total.kN, 3), "100,00"].map(P).join(";"));
return "﻿" + X.join("\r\n");
}
function R(W, X, Y) {
var Z = L(W, Y);
var _ = X === "material" ? Z.porMaterial : X === "familia" ? Z.porFamilia : Z.porTipo;
return _.map(function ($) { return { chave: $.chave, rotulo: $.rotulo, uids: $.uids.slice(), n: $.n, kN: $.kN, comPeso: $.comPeso }; });
}
function S(W, X) {
var Y = {}, Z = {}, _ = [];
(X || []).forEach(function ($) { Y[$] = 1; });
(W || []).forEach(function ($) {
if (!Y[$.chave]) return;
$.uids.forEach(function (aa) { if (!Z[aa]) { Z[aa] = 1; _.push(aa); } });
});
return _;
}
function T(W, X) {
var Y = {}, Z = {}, _ = {}, $ = [];
var aa = (X && X.pesosPeca) || {};
(W || []).forEach(function (ca) {
if (!ca || g[n(ca)]) return;
var da = G(ca, X);
if (i[n(ca)] || da) {
if (l(ca.qto && ca.qto.massa) > 0) return;
if (da && (da.porMetro || (da.kg != null && l(da.kg) === 0))) return;
var ea = u(ca);
if (!_[ea]) {
var fa = aa[ea];
_[ea] = { chave: ea, nome: z(ca), n: 0, porPeca: true, classe: n(ca),
gama: (fa && l(fa.kg) > 0) ? { kg: l(fa.kg), origem: "usuario", ref: k(fa.ref) || "informado pelo usuário" } : (da && l(da.kg) > 0 ? { kg: l(da.kg), origem: "catalogo", ref: k(da.ref) } : null), antigo: w(ca, X) };
$.push(_[ea]);
}
_[ea].n++;
return;
}
var ga = D(ca, X);
if (!ga.length) {
var ha = q(n(ca));
if (!Z[ha]) { Z[ha] = { chave: ha, nome: o(ca) + " (sem material no IFC)", n: 0, semMaterial: true, classe: n(ca) }; $.push(Z[ha]); }
Z[ha].n++;
return;
}
ga.forEach(function (ia) {
var ja = p(ia.n);
if (!Y[ja]) { Y[ja] = { chave: ja, nome: k(ia.n), n: 0, rho: ia.rho || null }; $.push(Y[ja]); }
Y[ja].n++;
});
});
var ba = (X && X.densidades) || {};
$.forEach(function (ca) {
if (ca.porPeca) return;
if (ca.semMaterial) {
var da = ba[ca.chave];
ca.gama = (da && l(da.kNm3) > 0) ? { kNm3: l(da.kNm3), origem: "usuario", ref: k(da.ref) || "informado pelo usuário" } : null;
} else ca.gama = E({ n: ca.nome, rho: ca.rho }, X);
});
return $.sort(function (ca, da) { return (da.antigo ? 1 : 0) - (ca.antigo ? 1 : 0) || (ca.gama ? 1 : 0) - (da.gama ? 1 : 0) || da.n - ca.n || ca.nome.localeCompare(da.nome); });
}
function U(W, X) {
var Y = (W || []).slice(), Z = Y.indexOf(X);
if (!X) return Y;
if (Z >= 0) Y.splice(Z, 1); else Y.push(X);
return Y;
}
var V = {
G: b, TABELA: f, NAO_FISICO: g,
SO_MASSA: i, chavePeca: u, nomePeca: t, pesoAntigo: w, fraseAntigo: y, confiraAntigo: x,
norm: m, palavras: A, rotuloTipo: o, chaveMaterial: p, chaveClasse: q,
casarMaterial: C, gamaMaterial: E, materiaisDe: D, pesoEspecifico: F, pesoDe: H, pesosDoModelo: T,
resumo: L, participacao: M, relatorio: N, csv: Q,
grupos: R, uidsDe: S, alternar: U
};
a.BimPeso = V;
if (typeof module !== "undefined" && module.exports) module.exports = V;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
