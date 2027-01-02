/*RA:e9b6d4afc6c0e2784b23484e47da2e90:09548608627a554a07b8218cbc072587*/
(function (a) {
"use strict";
function b(Na, Oa) {
if (a[Na]) return a[Na];
if (typeof require === "function") { try { return require("./" + Oa); } catch (Pa) { return null; } }
return null;
}
var c = b("Mob", "mobgeo.js"), d = b("FamiliasMob", "familiasmob.js"), e = b("MobCatalogoDados", "mobcatalogodados.js"), f = b("EstofadoMoveis", "estofadomoveis.js"), g = b("CadeirasMoveis", "cadeirasmoveis.js"), h = b("CamasMoveis", "camasmoveis.js"), i = b("BanquetasMoveis", "banquetasmoveis.js");
if (typeof require === "function" && d && !d.gerador("ra-coz-geladeira")) { try { require("./familiasmobcoz.js"); } catch (Na) { } }
if (!c || !d || !e || !f || !g || !h || !i) return;
var j = d.H, k = d.MAT, l = d.P, m = d.T, n = d.def;
function o(Na, Oa) { return typeof Na === "number" && isFinite(Na) ? Na : Oa; }
function p(Na, Oa, Pa) { return Na < Oa ? Oa : (Na > Pa ? Pa : Na); }
var q = 12000, r = 100000;
var s = {
LINHO: "tecido linho", VELUDO_V: "tecido veludo verde", VELUDO_A: "tecido veludo azul", VELUDO_R: "tecido veludo rosa", BOUCLE: "tecido boucle",
OFF: "tecido off-white", MOSTARDA: "tecido mostarda", ROSA: "tecido rosa", COURO_P: "couro preto", COURO_M: "couro marrom", COURO_C: "couro caramelo", SINT_P: "couro sintetico preto",
MDF_CARV: "mdf carvalho", MDF_NOG: "mdf nogueira", MDF_FREI: "mdf freijo", MDF_BR: "mdf branco", MDF_OFF: "mdf off-white", MDF_GRAF: "mdf grafite", MDF_PRETO: "mdf preto", MDF_VERDE: "mdf verde", MDF_AZUL: "mdf azul",
MET_BR: "metal branco", COBRE: "metal cobre", DOURADO: "metal dourado", RATTAN: "rattan natural", CONCRETO: "concreto", VIDRO: "vidro"
};
var t = { "tela mesh preta": "#1b1c1e", "tela mesh cinza": "#8b8f94", "policarbonato transparente": "#dfe8ee", "tecido linho": "#cbbd9f", "tecido veludo verde": "#2f5a46", "tecido veludo azul": "#2d4a6e", "tecido veludo rosa": "#c98f8f", "tecido boucle": "#e6e0d3",
"tecido off-white": "#e9e4d8", "tecido mostarda": "#c79a2e", "tecido rosa": "#d6a2a0", "couro preto": "#1c1b1b", "couro marrom": "#5a3a25", "couro sintetico preto": "#222222", "couro sintetico branco": "#e9e7e2", "couro sintetico bege": "#c9b594", "tecido vermelho": "#8f2a2c",
"mdf carvalho": "#b8916a", "mdf nogueira": "#6e4c33", "mdf freijo": "#a8794a", "mdf branco": "#f1f0ec", "mdf off-white": "#e8e2d4", "mdf grafite": "#3d4043", "mdf preto": "#1e1f21",
"laca cinza": "#777a7e", "laca bege": "#b09b7e", "mdf verde": "#5d7462", "mdf azul": "#3f5a78", "metal branco": "#eeeeec", "metal cobre": "#b87333", "metal dourado": "#c9a24a", "rattan natural": "#c4a068", "concreto": "#a3a19c", "vidro": "#9fd3f0" };
var u = a.CorAntesFam || (typeof require === "function" ? require("./corantesfam.js") : null);
Object.keys(t).forEach(function (Na) { if (!d.CORES[Na]) d.CORES[Na] = t[Na]; });
var v = { "á": "a", "à": "a", "â": "a", "ã": "a", "é": "e", "ê": "e", "í": "i", "ó": "o", "ô": "o", "õ": "o", "ú": "u", "ü": "u", "ç": "c" };
function w(Na) { return String(Na == null ? "" : Na).toLowerCase().replace(/[áàâãéêíóôõúüç]/g, function (Oa) { return v[Oa] || Oa; }); }
function x(Na) { return w([Na.n, (Na.k || []).join(" "), Na.m || ""].join(" | ")); }
var y = [["off", /off.?white|offwhite|gelo|marfim|creme|perola/], ["branco", /branc|white/], ["preto", /pret|black|onix/], ["grafite", /grafite|chumbo|cinza escuro|antracite|carbono/],
["cinza", /cinza|gray|grey|prata|fendi/], ["bege", /bege|areia|cru\b|natural|aveia|caqui|linho|nude|camel|palha|cappuccino/], ["verde", /verde|oliva|musgo|green/],
["azul", /azul|marinho|petroleo|blue/], ["terracota", /terracota|ferrugem|telha|tijolo|laranja|cobre|caramelo|conhaque|whisky|mostarda/], ["rosa", /rosa|rose|blush/],
["marrom", /marrom|cafe|chocolate|tabaco|castanh|nogueira|imbuia|tabaco/]];
function z(Na) { for (var Oa = 0; Oa < y.length; Oa++) if (y[Oa][1].test(Na)) return y[Oa][0]; return ""; }
function A(Na) { return z(w(Na.n)) || z(w((Na.k || [])[0])) || z(w(Na.m)); }
function B(Na) {
var Oa = x(Na), Pa = A(Na);
if (/couro|courino|corino|courissimo|\bpu\b|sintetico/.test(Oa)) return /sintetic|courino|corino|\bpu\b/.test(Oa) && Pa === "preto" ? s.SINT_P : (Pa === "preto" ? s.COURO_P : (Pa === "marrom" ? s.COURO_M : s.COURO_C));
if (/veludo|velvet/.test(Oa)) return Pa === "azul" ? s.VELUDO_A : (Pa === "rosa" ? s.VELUDO_R : (Pa === "verde" ? s.VELUDO_V : C(Pa, s.VELUDO_V)));
if (/boucle/.test(Oa)) return s.BOUCLE;
if (/linho|linhao/.test(Oa) && (Pa === "bege" || Pa === "" || Pa === "off")) return s.LINHO;
return C(Pa, "tecido cinza");
}
function C(Na, Oa) {
return ({ off: s.OFF, branco: s.OFF, preto: "tecido grafite", grafite: "tecido grafite", cinza: "tecido cinza", bege: "tecido bege", verde: "tecido verde", azul: "tecido azul",
terracota: "tecido terracota", rosa: s.ROSA, marrom: "tecido terracota" })[Na] || Oa;
}
function D(Na, Oa) {
var Pa = x(Na), Qa = z(w(Na.n));
if (/carvalho|\boak\b|rustic|demolicao|pinus|eucalipto|pinho/.test(Pa) && !Qa) return s.MDF_CARV;
if (Qa === "branco") return s.MDF_BR; if (Qa === "off") return s.MDF_OFF; if (Qa === "preto") return s.MDF_PRETO; if (Qa === "grafite" || Qa === "cinza") return s.MDF_GRAF;
if (Qa === "verde") return s.MDF_VERDE; if (Qa === "azul") return s.MDF_AZUL;
if (/nogueira|imbuia|tabaco|castanh|cafe|wengue|\bipe\b|mogno|marrom|jatoba|cumaru|amendoa escur/.test(Pa)) return s.MDF_NOG;
if (/carvalho|\boak\b|rustic|demolicao|pinus|eucalipto|pinho/.test(Pa)) return s.MDF_CARV;
if (/freijo|cinamomo|\bmel\b|jequitiba|teca|tauari|amendoa|nature|natural|madeira/.test(Pa)) return s.MDF_FREI;
return Oa || s.MDF_FREI;
}
function E(Na) {
var Oa = x(Na);
if (/dourad|\bgold|latao|champagne/.test(Oa)) return s.DOURADO;
if (/cobre|rose gold|bronze/.test(Oa)) return s.COBRE;
if (/cromad|inox|prata|aluminio|niquel|escovad/.test(Oa)) return "inox";
if (/metal branco|aco branco|estrutura branca|pintura branca|epoxi branc/.test(Oa)) return s.MET_BR;
return k.PRETO;
}
function F(Na) { var Oa = x(Na); return /pes? (de |em )?madeira|pe palito|pes? (de )?(eucalipto|tauari|pinus|freijo|carvalho)|madeira macica/.test(Oa) && !/pes? (de |em )?(metal|aco|ferro)/.test(Oa) ? D(Na, k.ESC) : E(Na); }
function G(Na, Oa) {
var Pa = x(Na);
if (/marmore|marble|travertino/.test(Pa)) return k.MARMORE; if (/granito|quartzo|silestone/.test(Pa)) return /branc|quartzo/.test(Pa) ? k.QUARTZO : k.GRANITO;
if (/vidro|cristal/.test(Pa)) return /fume|preto/.test(Pa) ? k.FUME : s.VIDRO; if (/concreto|cimento/.test(Pa)) return s.CONCRETO;
return Oa || D(Na);
}
var H = null;
function I(Na, Oa, Pa, Qa, Ra) {
var Sa = Na.env; if (!Sa || !isFinite(Sa.x0)) return null;
var Ta = Sa.x1 - Sa.x0, Ua = Sa.y1 - Sa.y0, Va = Sa.z1 - Sa.z0;
var Wa = Ta > 1e-6 ? Oa / Ta : 1, Xa = Ua > 1e-6 ? Qa / Ua : 1, Ya = Va > 1e-6 ? Pa / Va : 1;
var Za = -Oa / 2, _a = 0, $a = Ra ? -Pa / 2 : 0;
function ab(db) { return Za + (db - Sa.x0) * Wa; } function bb(db) { return _a + (db - Sa.y0) * Xa; } function cb(db) { return $a + (db - Sa.z0) * Ya; }
Na.ordem.forEach(function (db) {
var eb = Na.grupos[db], fb = eb.v;
for (var gb = 0; gb + 2 < fb.length; gb += 3) { fb[gb] = Math.round(ab(fb[gb]) * 1e6) / 1e6; fb[gb + 1] = Math.round(bb(fb[gb + 1]) * 1e6) / 1e6; fb[gb + 2] = Math.round(cb(fb[gb + 2]) * 1e6) / 1e6; }
(eb.lod || []).forEach(function (hb) { var ib = hb && hb.v; if (!ib) return; for (var jb = 0; jb + 2 < ib.length; jb += 3) { ib[jb] = ab(ib[jb]); ib[jb + 1] = bb(ib[jb + 1]); ib[jb + 2] = cb(ib[jb + 2]); } });
eb.volume *= Wa * Xa * Ya;
});
Na.partes.forEach(function (db) {
if (db.eixo) db.eixo = [ab(db.eixo[0]), bb(db.eixo[1]), cb(db.eixo[2])];
if (db.curso != null && db.vetor) { var eb = db.vetor; db.curso = db.curso * Math.sqrt(Math.pow(eb[0] * Wa, 2) + Math.pow(eb[1] * Xa, 2) + Math.pow(eb[2] * Ya, 2)) / (Math.sqrt(eb[0] * eb[0] + eb[1] * eb[1] + eb[2] * eb[2]) || 1); }
});
Na.env = { x0: -Oa / 2, y0: 0, z0: $a, x1: Oa / 2, y1: Qa, z1: $a + Pa };
H = { sx: Wa, sy: Xa, sz: Ya };
return H;
}
function J(Na, Oa, Pa) {
var Qa = d.gerador(Oa), Ra = d.obter(Oa);
if (!Qa || !Ra) return false;
var Sa = {};
Ra.parametros.forEach(function (Ta) { Sa[Ta.nome] = Ta.valor; });
Object.keys(Pa).forEach(function (Ta) { if (Pa[Ta] != null) Sa[Ta] = Pa[Ta]; });
Qa(Na, Sa);
return true;
}
function K(Na, Oa, Pa, Qa, Ra, Sa, Ta, Ua) {
var Va = Ta == null ? 0.06 : Ta, Wa = [[-Pa / 2 + Va, Ra + Va], [Pa / 2 - Va, Ra + Va], [-Pa / 2 + Va, Ra + Qa - Va], [Pa / 2 - Va, Ra + Qa - Va]];
Wa.forEach(function (Xa, Ya) {
var Za = Xa[0] < 0 ? -1 : 1, _a = Xa[1] < Ra + Qa / 2 ? -1 : 1;
if (Ua === "palito") Na.tronco(Oa, Xa[0], 0, Xa[1], 0.022, 0.022, 0.034, 0.034, Sa, { rotX: _a * 6, rotZ: -Za * 6 });
else if (Ua === "quadrado") Na.caixa(Oa, Xa[0], 0, Xa[1], 0.03, Sa, 0.03);
else if (Ua === "tubo") Na.cil(Oa, Xa[0], 0, Xa[1], 0.014, Sa, { seg: 10 });
else Na.tronco(Oa, Xa[0], 0, Xa[1], 0.03, 0.03, 0.045, 0.045, Sa);
});
}
function L(Na, Oa, Pa, Qa, Ra, Sa, Ta) {
Ta = Ta || 0.018;
Na.caixa(Oa, 0, Ra, Qa / 2, Pa, Ta, Qa); Na.caixa(Oa, 0, Ra + Sa - Ta, Qa / 2, Pa, Ta, Qa);
Na.caixa(Oa, -Pa / 2 + Ta / 2, Ra + Ta, Qa / 2, Ta, Sa - 2 * Ta, Qa); Na.caixa(Oa, Pa / 2 - Ta / 2, Ra + Ta, Qa / 2, Ta, Sa - 2 * Ta, Qa);
Na.caixa(Oa, 0, Ra + Ta, 0.003, Pa - 2 * Ta, Sa - 2 * Ta, 0.006);
}
function M(Na, Oa, Pa, Qa, Ra, Sa, Ta, Ua, Va, Wa, Xa) {
j.giro(Na, Oa, Qa + Va * Ta / 2, Ra + Ua / 2, Sa + 0.009, Va, function () {
j.porta(Na, Pa, Qa, Ra, Sa, Ta, Ua, 0.018, Wa || "liso");
if (Xa) j.puxador(Na, Qa - Va * (Ta / 2 - 0.04), Ra + Ua * 0.5, Sa + 0.018, Math.min(0.16, Ua * 0.4), true, Xa); else j.cava(Na, Qa - Va * (Ta / 2 - 0.02), Ra + Ua - 0.03, Sa + 0.018, 0.012);
});
}
function N(Na, Oa, Pa, Qa, Ra, Sa, Ta, Ua, Va, Wa) {
j.gaveta(Na, Oa, Va * 0.7, function () {
j.porta(Na, Pa, Qa, Ra, Sa, Ta, Ua, 0.018, "liso");
if (Wa) j.puxador(Na, Qa, Ra + Ua * 0.62, Sa + 0.018, Math.min(0.16, Ta * 0.35), false, Wa); else j.cava(Na, Qa, Ra + Ua - 0.03, Sa + 0.018, Ta * 0.45);
j.gavetaCaixa(Na, k.CLARA, Qa, Ra, Sa, Ta, Ua, Va);
});
}
function O(Na, Oa, Pa, Qa, Ra, Sa, Ta) {
var Ua = c.sorteio(Ta || 3), Va = Oa, Wa = ["tecido terracota", "tecido azul", "tecido verde", "tecido bege", "tecido grafite", "laca branca"];
while (Va < Pa - 0.05) {
if (Ua() < 0.12) { Va += 0.08 + Ua() * 0.1; continue; }
var Xa = 0.02 + Ua() * 0.03, Ya = 0.17 + Ua() * 0.1, Za = Math.min(Sa - 0.04, 0.15 + Ua() * 0.07);
if (Va + Xa > Pa) break;
Na.caixa(Wa[Math.floor(Ua() * Wa.length)], Va + Xa / 2, Qa, Ra, Xa, Ya, Za); Va += Xa + 0.002;
}
}
var P = {};
function Q(Na) { return Na.Largura; } function R(Na) { return Na.Profundidade; } function S(Na) { return Na.Altura; }
function T(Na, Oa) { return Oa.test(w(Na.Modelo)); }
function U(Na, Oa) {
var Pa = w(Oa.n), Qa = x(Oa), Ra = w(Oa.m), Sa = Oa.x || {}, Ta = { Forma: "", Estilo_braco: "", Estilo_pe: "", Estilo_encosto: "", Altura_braco: Sa.altura_braco || 0, Vao_pes: Sa.vao_pes || 0, Materiais_ficha: Oa.m || "" }, Ua = [];
if (/pes?[^;,.]{0,24}(metal|aco|ferro|aluminio)/.test(Qa)) Ta.Estilo_pe = /industrial/.test(Pa) ? "treno" : "palito";
else if (/palito/.test(Qa)) Ta.Estilo_pe = "palito";
else if (/pes?[^;,.]{0,16}(plastico|pvc)|rodizio/.test(Qa)) Ta.Estilo_pe = "bloco";
else if (/pes?[^;,.]{0,28}(madeira|eucalipto|tauari|caixeta|pinus)|pes macicos/.test(Qa)) Ta.Estilo_pe = "conico";
else Ua.push("pés");
if (/botone/.test(Qa)) Ta.Estilo_encosto = "botone"; else if (/capitone/.test(Qa) && !/capitone no assento/.test(Qa)) Ta.Estilo_encosto = "capitone"; else if (/canelad/.test(Qa)) Ta.Estilo_encosto = "canelado"; else if (/encosto fixo/.test(Qa)) Ta.Estilo_encosto = "fixo";
if (/^sofa/.test(Na) && Na !== "sofa-espera-longarina") {
if (/\bcorda\b/.test(Qa)) Ta.Estilo_braco = "corda"; else if (/base em madeira macica|percintas de couro/.test(Qa)) Ta.Estilo_braco = "madeira"; else Ua.push("braço");
if (/com puff/.test(Pa) && Oa.P > 1.3) Ta.Forma = "com puff";
if (/classico/.test(Pa)) { Ta.Estilo_braco = "rolo"; Ua = Ua.filter(function (Va) { return Va !== "braço"; }); }
} else if (Na === "poltrona") {
if (/eames/.test(Pa)) Ta.Forma = "lounge";
else if (/giratori/.test(Qa) && !/madeira; base/.test(Ra)) Ta.Forma = "giratoria";
else if (/butterfly|aco inox, lona/.test(Qa)) Ta.Forma = "borboleta";
else if (/multilaminado/.test(Ra) && !/espuma/.test(Ra)) Ta.Forma = "moldada";
else if (/corda|trancad/.test(Ra)) Ta.Forma = "corda";
else if (/(tauari|pinus elliottii|caixeta)[^;]*/.test(Ra) && !/osb/.test(Ra)) Ta.Forma = "escandinava";
else { Ta.Forma = "estofada"; if (Sa.altura_braco && /couro/.test(Ra)) Ta.Forma = "clube"; else Ua.push("braço"); }
if (Ta.Forma !== "estofada") Ua = Ua.filter(function (Va) { return Va !== "pés"; });
if (Ta.Forma === "lounge") Ua = [];
} else if (Na === "puff-banco") {
Ta.Forma = /bau/.test(Pa) ? "bau" : (/redond|macaron|diametro/.test(Qa) ? "redondo" : (/ripas|nelson/.test(Qa) ? "ripado" : (/assento em compensado/.test(Ra) ? "tabua" : "quadrado")));
if (/ripado|tabua|redondo|bau/.test(Ta.Forma)) Ua = [];
} else if (Na === "sofa-espera-longarina") { Ta.Forma = /polipropileno/.test(Ra) && !/espuma|tecido/.test(Ra) ? "concha" : (/inox/.test(Pa) ? "inox" : "estofada"); if (/com braco/.test(Pa)) Ta.Estilo_braco = "externo"; Ua = /braco/.test(Pa) ? [] : ["braço"]; }
Ta.Forma_conferir = Ua.length ? Ua.join(" e ") + (Ua.length > 1 ? " não constam" : " não " + (/s$/.test(Ua[0]) ? "constam" : "consta")) + " da ficha: desenho comum da categoria" : "";
if (Ta.Forma === "lounge") Ta.Forma_conferir = "otomana não desenhada: a ficha só dá a medida da poltrona";
if (Na === "sofa-canto-chaise" && Oa.P < 1.25 && Oa.L >= 1.25) Ta.Forma_conferir = "comprimento da chaise não consta da ficha: desenhado sem ela" + (Ta.Forma_conferir ? "; " + Ta.Forma_conferir : "");
return Ta;
}
function V(Na, Oa) {
var Pa = w(Oa.n), Qa = x(Oa), Ra = w(Oa.m), Sa = { Forma: "quadro", Estilo_encosto: "", Estilo_pe: "", Assento_de: "estofado", Materiais_ficha: Oa.m || "" }, Ta = [];
var Ua = /^(aco|metal|tubo|barra de aco|estrutura de metal)|aco tubular|tubo de aco|aco carbono/.test(Ra), Va = /plastico|policarbonato|polipropileno/.test(Ra) && !/tecido polipropileno|espuma/.test(Ra);
if (/plywood|assento e encosto em multilaminado/.test(Qa)) { Sa.Forma = "moldada"; Sa.Assento_de = "madeira"; }
else if (Va) { Sa.Forma = "concha"; Sa.Estilo_pe = "tubo"; if (!/aco|metal/.test(Ra)) Ta.push("pés"); if (/policarbonato/.test(Ra)) Ta.push("desenho da concha"); }
else if (Na === "cadeira-visitante-fixa") {
if (/base aranha/.test(Ra)) { Sa.Forma = "casca"; Sa.Estilo_pe = "estrela"; } else Sa.Forma = "balanco";
if (/tela mesh|mesh/.test(Qa)) Sa.Estilo_encosto = "tela"; Ta.push("braços", "base");
if (/base aranha/.test(Ra)) Ta = ["braços"];
}
else if (/giratori/.test(Pa)) { Sa.Forma = "envolvente"; Sa.Estilo_pe = "estrela"; }
else if (/torneado/.test(Ra) && !/espuma/.test(Ra)) { Sa.Forma = "balaustre"; Sa.Assento_de = "madeira"; }
else if (Ua) {
Sa.Forma = "tubo"; Sa.Estilo_encosto = /encosto multilaminado/.test(Ra) ? "lamina" : (/encosto chapa de aco/.test(Ra) ? "chapa" : (/encosto fibra/.test(Ra) ? "palha" : "estofado"));
if (/^estrutura de metal; estofado/.test(Ra)) { Sa.Forma = "envolvente"; Sa.Estilo_pe = "tubo"; Sa.Estilo_encosto = ""; Ta.push("pés"); }
}
else if (/palha|telinha|encosto fibra|encosto em tela/.test(Qa)) Sa.Estilo_encosto = "palha";
else if (/encosto compensado com lamina/.test(Ra)) Sa.Estilo_encosto = "lamina";
else if (/base (em )?(madeira|eucalipto)[^;]*; veludo|compensado multilaminado 15|estrutura em chapa multilaminada/.test(Ra) || Oa.L >= 0.58 && /estofad/.test(Pa)) { Sa.Forma = "envolvente"; Sa.Estilo_pe = "reto"; if (!/pes/.test(Ra)) Ta.push("encosto"); }
else if (!/espuma|linho|tecido|couro|courissimo|veludo|estofad/.test(Qa) && Oa.m) { Sa.Estilo_encosto = "ripas"; Sa.Assento_de = "madeira"; Ta.push("encosto"); }
else { Sa.Estilo_encosto = "estofado"; if (!/encosto/.test(Qa)) Ta.push("encosto"); }
Sa.Forma_conferir = Ta.length ? Ta.join(" e ") + ": a ficha não descreve, desenho comum da categoria" : "";
return Sa;
}
function W(Na, Oa) {
var Pa = w(Oa.n), Qa = w(Oa.m), Ra = x(Oa), Sa = [], Ta = { Forma: "estofada", Estilo_braco: "T", Apoio_cabeca: false, Materiais_ficha: Oa.m || "" };
if (/polipropileno|concha em polimero/.test(Qa) && !/tela|rodizio|base de aco|base polipropileno/.test(Qa)) { Ta.Forma = "concha"; Ta.Estilo_braco = ""; }
else if (/tela|mesh|suspensao elastomerica|malha|elastomero/.test(Ra)) Ta.Forma = "tela";
else if (/multilaminad|nogueira/.test(Qa) || /^(tabaco|nozes|carvalho)\//.test(w((Oa.k || [])[0] || ""))) Ta.Forma = "lamina";
else if (!/espuma|tecido|couro|corino|pu\b|pvc|tapecaria|estofad/.test(Ra)) Sa.push("encosto");
if (/com braco/.test(Pa)) Ta.Estilo_braco = "T"; else if (/bracos aco cromado/.test(Qa)) Ta.Estilo_braco = "arco";
else if (Oa.L < 0.6 || /home office/.test(Pa)) { Ta.Estilo_braco = ""; } else if (Ta.Forma !== "concha") { if (/couro|corino|multilaminad/.test(Qa)) Ta.Estilo_braco = "arco"; if (!/braco/.test(Qa)) Sa.push("braços"); }
if (Oa.A >= 1.15) { Ta.Apoio_cabeca = true; if (Ta.Forma === "lamina") Ta.Apoio_cabeca = false; else Sa.push("apoio de cabeça"); }
if (Math.max(Oa.L, Oa.P) < 0.5) Sa.push("base (a ficha só mede o assento)");
Ta.Forma_conferir = /^cadeira (aeron|embody|sayl|mirra 2|setu|zeph)/.test(Pa) ? "modelo de desenho próprio: aqui vai a anatomia comum de cadeira de escritório, na medida da ficha" : (Sa.length ? Sa.join(" e ") + ": a ficha não descreve, desenho comum da categoria" : "");
return Ta;
}
function X(Na, Oa, Pa) {
var Qa = x(Na), Ra = w((Na.k || [])[0] || ""), Sa = w((Na.k || []).length ? Na.k.join(" ") : Na.m), Ta = { Acabamento: Pa.Acabamento, Detalhe: "", Estrutura: E(Na) };
if (/pintura epoxi preta|aco epoxi|base preta/.test(Qa)) Ta.Estrutura = k.PRETO; else if (/nylon|resina|base (de )?polipropileno|base injetada|^polipropileno; encosto/.test(w(Na.m)) && !/base (de )?(aco|aluminio)|aluminio fundido/.test(Qa)) Ta.Estrutura = "plástico preto";
if (/^cinza/.test(Ra)) Ta.Acabamento = "tecido cinza"; else if (!Na.k || !Na.k.length) { if (/pret/.test(Sa) && !/^tecido (verde|azul)/.test(Ta.Acabamento)) Ta.Acabamento = "tecido grafite"; }
if (/couro|corino|\bpu\b|pvc|multilaminad/.test(w(Na.m))) Ta.Acabamento = /whisky|caramelo/.test(Ra) ? "couro caramelo" : (/marrom/.test(Ra) ? "couro marrom" : (/natural/.test(Na.m) ? "couro preto" : "couro sintetico preto"));
if (/bege/.test(Ra)) Ta.Acabamento = "tecido bege";
if (Oa.Forma === "concha") Ta.Acabamento = /branc/.test(Ra) ? "acrilico branco" : "plástico preto";
Ta.Detalhe = Oa.Forma === "tela" ? (/^cinza/.test(Ra) ? "tela mesh cinza" : "tela mesh preta") : (Oa.Forma === "lamina" ? (/tabaco|nozes|nogueira/.test(Qa) ? "madeira nogueira" : "madeira clara") : Ta.Acabamento);
return Ta;
}
var Y = { "cama-solteiro": [0.88, 1.88], "cama-casal": [1.38, 1.88], "cama-queen": [1.58, 1.98], "cama-king": [1.93, 2.03] };
function Z(Na, Oa) {
var Pa = w(Oa.n), Qa = x(Oa), Ra = w(Oa.m), Sa = [], Ta = Oa.A >= 0.75, Ua, Va = (Y[Na] || Y["cama-casal"]).slice();
var Wa = { Forma: "box", Estilo_cabeceira: "lisa", Abas: false, Gavetas_laterais: false, Com_bau: /\bbau\b/.test(Pa), Com_colchao: false, Travesseiros: Oa.L < 1.25 ? 1 : (Oa.L > 1.85 ? 4 : 2), Altura_base: 0, Materiais_ficha: Oa.m || "" };
(Pa + " " + w(Oa.u)).replace(/(\d{2,3})(?=\s*x\s*(\d{3})(?!\d))/g, function (Xa, Ya, Za) { if (+Ya >= 78 && +Ya <= 205 && +Za >= 150 && +Za <= 215) Ua = [0, Ya, Za]; });
if (Ua) Va = [+Ua[1] / 100, +Ua[2] / 100]; else if ((Ua = /\b(\d{2}) cm\b/.exec(Pa))) Va[0] = +Ua[1] / 100;
Wa.Largura_colchao = Math.min(Va[0], Oa.L); Wa.Comprimento_colchao = Math.min(Va[1], Oa.P);
if (/tubo de aco|tubo de ferro/.test(Ra)) { Wa.Forma = "metal"; Wa.Estilo_cabeceira = "tubo"; }
else if (/flutuante|japonesa/.test(Pa)) Wa.Forma = "plataforma";
else if (/\bbox\b|sommier|pistao/.test(Pa)) { Wa.Forma = "box"; if (/pes de ferro|pes madeira/.test(Pa)) Sa.push("desenho dos pés"); }
else if (/gaveta/.test(Pa)) { Wa.Gavetas_laterais = true; Wa.Forma = "box"; Sa.push("lado das gavetas"); }
else if (/estofad|espuma|poliuretano d/.test(Qa) && !/madeira macica|eucalipto macico/.test(Ra)) { Wa.Forma = "estofada"; Sa.push("costura da cabeceira e abas"); }
else if (/pinus|eucalipto|garapeira|mdf|madeira/.test(Ra)) {
Wa.Forma = "madeira"; Wa.Estilo_cabeceira = /tornead/.test(Ra) ? "balaustre" : (/estofad|espuma/.test(Qa) ? "lisa" : (/mdf/.test(Ra) ? "painel" : "ripas")); if (Wa.Estilo_cabeceira === "ripas" || Wa.Estilo_cabeceira === "lisa") Sa.push("desenho da cabeceira");
} else { Wa.Forma = "estofada"; Sa.push("material, base e cabeceira"); }
if (Ta) { Wa.Altura_base = 0.3; Sa.push("altura do estrado (30 cm, usual)"); }
else if (Wa.Forma === "box" && /colchao|d33|molas/.test(Qa)) { if (Oa.A >= 0.5) Wa.Com_colchao = true; else Sa.push("colchão (a altura da ficha é só a do box)"); }
if (Wa.Com_bau) Sa.push("ângulo de abertura do baú");
Wa.Forma_conferir = Sa.length ? Sa.join(" e ") + ": a ficha não descreve, desenho comum da categoria" : "";
return Wa;
}
function _(Na) {
var Oa = w(Na.n), Pa = { Forma: Na.A > 1.2 ? "beliche" : (/bicama/.test(Oa) ? "bicama" : "infantil"), Quadro_de_aco: /tubo de aco/.test(w(Na.m)), Materiais_ficha: Na.m || "" };
Pa.Forma_conferir = (Pa.Forma === "beliche" ? "altura dos leitos, grades e lado da escada" : "desenho das cabeceiras e altura do estrado") + ": a ficha não descreve, desenho comum da categoria"; return Pa;
}
function $(Na, Oa, Pa) {
var Qa = x(Na), Ra = ja(Na, { Forma: "escandinava", Estilo_braco: "" }, Pa.Estrutura), Sa = { Acabamento: Pa.Acabamento, Detalhe: Pa.Detalhe, Estrutura: Pa.Estrutura };
if (/^mdf/.test(Ra)) Ra = Ra.replace("mdf carvalho", "madeira clara").replace(/^mdf /, "madeira "); if (!/^madeira/.test(Ra)) Ra = k.CLARA; if (/nozes/.test(w((Na.k || [])[0] || ""))) Ra = "madeira nogueira"; if (/ambar/.test(Qa)) Ra = "madeira freijo";
var Ta = /\bbranco\b/.test(w((Na.k || [])[0] || "")) ? "laca branca" : (/\bpreto\b/.test(w((Na.k || [])[0] || "")) ? "laca grafite" : "");
if (Oa.Forma === "metal") Sa.Acabamento = Sa.Detalhe = Sa.Estrutura = E(Na);
else if (Oa.Forma === "madeira" || Oa.Gavetas_laterais) { Sa.Acabamento = Sa.Estrutura = Ta || Ra; if (Oa.Estilo_cabeceira !== "lisa") Sa.Detalhe = Ta || Ra; }
else if (Oa.Forma === "estofada") Sa.Estrutura = Ra;
else Sa.Estrutura = /pes madeira/.test(Qa) ? Ra : k.PRETO;
return Sa;
}
function aa(Na, Oa, Pa) {
var Qa = { Acabamento: Pa.Acabamento, Estrutura: Pa.Estrutura, Detalhe: Pa.Detalhe }, Ra = /^(quadro|balaustre|moldada)$/.test(Oa.Forma) || Oa.Forma === "envolvente" && Oa.Estilo_pe !== "tubo", Sa = x(Na);
if (Ra) Qa.Estrutura = ja(Na, { Forma: "escandinava", Estilo_braco: "" }, Pa.Estrutura);
else Qa.Estrutura = E(Na);
if (Oa.Forma === "concha") Qa.Acabamento = /policarbonato/.test(Sa) ? "policarbonato transparente" : (/pret|basalto|grafite/.test(Sa) ? "plástico preto" : "acrilico branco");
if (Oa.Estilo_encosto === "tela") Qa.Acabamento = "tela mesh preta";
if (Oa.Estilo_encosto === "lamina") Qa.Detalhe = ja(Na, { Forma: "escandinava", Estilo_braco: "" }, Pa.Estrutura); else if (Oa.Estilo_encosto === "chapa") Qa.Detalhe = Qa.Estrutura;
return Qa;
}
function ba(Na) {
var Oa = w(Na.n), Pa = w(Na.m), Qa = [], Ra = o((Na.x || {}).altura_assento, 0), Sa = { Forma: "", Estilo_encosto: "", Estilo_pe: "", Assento_de: "estofado", Diametro_assento: 0, Materiais_ficha: Na.m || "" };
var Ta = /\baco\b|metal|ferro/.test(Pa), Ua = /polipropileno/.test(Pa) && !/tecido polipropileno/.test(Pa), Va = /espuma|corino|corano|sintetic|tecido|linho|boucle|\bpu\b|estofad|couro/.test(Pa + " " + Oa + " " + w((Na.k || []).join(" "))), Wa = Ra ? Na.A - Ra < 0.06 : Na.A < 0.79, Xa = /(\d+) cm de diametro/.exec(w((Na.fo || "") + " " + (Na.o || "")));
if (/sela/.test(Oa)) { Sa.Forma = "banco"; Sa.Assento_de = "sela"; }
else if (Wa && /tornead/.test(Pa)) { Sa.Forma = "redonda"; Sa.Assento_de = "madeira"; Sa.Estilo_pe = "torneado"; Sa.Diametro_assento = Xa ? +Xa[1] / 100 : 0.25; }
else if (Wa && Math.abs(Na.L - Na.P) < 0.005 && /perfil de aco/.test(Pa)) { Sa.Forma = "redonda"; Qa.push("contorno do assento"); }
else if (Wa) { Sa.Forma = "banco"; if (!Va) Sa.Assento_de = "madeira"; if (/base madeira e aco/.test(Pa)) { Sa.Estilo_pe = "palito"; Qa.push("pés"); } }
else if (Ua) { Sa.Forma = "concha"; Sa.Estilo_pe = Ta ? "tubo" : "palito"; if (!/pes/.test(Pa)) Qa.push("desenho dos pés"); }
else if (/tornead/.test(Pa)) { Sa.Forma = "balaustre"; Sa.Assento_de = "madeira"; }
else if (/^compensado/.test(Pa)) { Sa.Forma = "moldada"; Sa.Assento_de = "madeira"; }
else if (Ta) { Sa.Forma = "tubo"; Sa.Estilo_encosto = "estofado"; if (!/encosto/.test(Pa)) Qa.push("encosto"); }
else { Sa.Forma = "quadro"; Sa.Estilo_encosto = /fibra|palha|\btela\b/.test(Pa) ? "palha" : "estofado"; if (!/encosto|tela/.test(Pa)) Qa.push("encosto"); }
if (!Ra && !Wa) Qa.push("altura do assento");
Sa.Forma_conferir = (Qa.length ? Qa.join(" e ") + ": a ficha não descreve, desenho comum da categoria; " : "") + "apoio dos pés a 45 cm do assento, medida usual"; return Sa;
}
function ca(Na, Oa, Pa) {
var Qa = w(Na.m), Ra = w((Na.k || [])[0] || ""), Sa = /^compensado/.test(Qa) || /madeira|eucalipto|tauari|taeda|pinus/.test(Qa) && !/tubo de aco|perfil de aco|base madeira e aco/.test(Qa), Ta = { Acabamento: Pa.Acabamento, Estrutura: Sa ? ja(Na, { Forma: "escandinava", Estilo_braco: "" }, "mdf") : E(Na), Detalhe: "" };
if (/base madeira e aco/.test(Qa)) Ta.Estrutura = k.FREIJO;
if (/^preto\//.test(Ra) && Sa) Ta.Estrutura = "laca grafite"; if (/^(nozes|ebanizado)/.test(Ra) && Sa) Ta.Estrutura = k.NOZ; if (/^(amendoa|tauari|eucalipto)/.test(Ra)) Ta.Estrutura = k.FREIJO;
Ta.Detalhe = Sa ? Ta.Estrutura : k.FREIJO; if (Oa.Assento_de === "sela" && /\bpet\b/.test(Qa)) Ta.Detalhe = "tecido grafite";
if (/natural|bege|creme|linho/.test(w((Na.k || []).slice(0, 1).join(" "))) && !/corin|sintetic/.test(Qa)) Ta.Acabamento = /boucle/.test(Qa) ? s.BOUCLE : s.LINHO;
if (/corano|corino/.test(Qa + w((Na.k || []).join(" ")))) Ta.Acabamento = /caramelo/.test(Ra) ? s.COURO_C : s.SINT_P; if (/old nozes/.test(Ra)) Ta.Acabamento = s.COURO_M; if (/urucum/.test(Ra)) Ta.Acabamento = "tecido terracota";
if (Oa.Forma === "concha") Ta.Acabamento = /branc|nude|bege/.test(w(Na.n) + Ra) ? "acrilico branco" : "plástico preto";
if (Oa.Forma === "concha" && !/metal|madeira/.test(Qa)) Ta.Estrutura = Ta.Acabamento;
if (/pret/.test(Ra) && !/\//.test(Ra) && E(Na) === k.PRETO && !Sa) Ta.Estrutura = k.PRETO;
return Ta;
}
function da(Na) {
var Oa = w(Na.n), Pa = w(Na.m), Qa = [], Ra = { Forma: "estofada", Estilo_cabeceira: "lisa", Materiais_ficha: Na.m || "" };
if (/palha|fibra natural/.test(Pa)) { Ra.Forma = "palha"; Qa.push("divisões do quadro"); } else if (/trancado/.test(Pa)) { Ra.Forma = "tiras"; Qa.push("largura das tiras"); }
else if (/mesas de apoio|criados/.test(Oa)) { Ra.Forma = "criados"; Qa.push("altura dos criados"); } else if (/chapeu/.test(Pa)) { Ra.Forma = "chapeu"; Qa.push("frisos"); }
else if (/espuma/.test(Pa)) { Qa.push("costura"); if (/macico/.test(Pa)) Qa.push("quadro de madeira"); } else if (/mdf/.test(Pa)) { Ra.Forma = "moldura"; Qa.push("desenho das molduras"); } else { Ra.Forma = "ripas"; Qa.push("número de ripas"); }
Ra.Forma_conferir = Qa.join(" e ") + ": a ficha não descreve, desenho comum da categoria"; return Ra;
}
function ea(Na, Oa, Pa) {
var Qa = w((Na.k || [])[0] || ""), Ra = w(Na.m), Sa = { Acabamento: Pa.Acabamento, Detalhe: "couro marrom", Estrutura: ja(Na, { Forma: "escandinava", Estilo_braco: "" }, "mdf") };
if (/^nozes|^caramelo/.test(Qa)) Sa.Estrutura = k.NOZ; else if (/^mel/.test(Qa)) Sa.Estrutura = k.FREIJO; else if (/off white/.test(Qa) && !/cinamomo/.test(Qa)) Sa.Estrutura = s.MDF_OFF; else if (/cinamomo/.test(Qa)) Sa.Estrutura = s.MDF_FREI; else if (/cinza/.test(Qa) && /mdf/.test(Ra)) Sa.Estrutura = "mdf grafite";
if (/^cappuccino|cappuccino/.test(Qa)) Sa.Detalhe = "couro caramelo"; if (/natural/.test(Qa) && Oa.Forma === "estofada") Sa.Acabamento = s.LINHO; return Sa;
}
function fa(Na) {
var Oa = w(Na.n), Pa = w(Na.m), Qa = { Forma: "tubo", Estilo_lateral: "lisa", Com_gaveta: /gaveta/.test(Oa), Materiais_ficha: Na.m || "" }, Ra = [];
if (/dobravel|portatil/.test(Oa)) { Qa.Forma = "dobravel"; Ra.push("travamento dos pés"); } else if (!/tubo|^aco/.test(Pa)) { Qa.Forma = "estofada"; Qa.Estilo_lateral = /botone/.test(Oa) ? "botone" : (/capitone/.test(Oa) ? "capitone" : "lisa"); Ra.push("pés"); if (/escada/.test(Oa)) Ra.push("escada (não desenhada)"); } else Ra.push("posição das travessas");
Qa.Forma_conferir = Ra.join(" e ") + ": a ficha não descreve, desenho comum da categoria"; return Qa;
}
function ga(Na, Oa, Pa) {
var Qa = w((Na.k || [])[0] || ""), Ra = w(Na.m), Sa = /corano|courvin|polipropileno/.test(Ra), Ta = { Acabamento: Pa.Acabamento, Detalhe: Pa.Detalhe, Estrutura: Oa.Forma === "tubo" ? (/inox/.test(Ra) && !/aco carbono/.test(Ra) ? "inox" : s.MET_BR) : (Oa.Forma === "dobravel" ? k.CLARA : k.NOZ) };
if (Sa) Ta.Acabamento = /pret/.test(Qa) ? s.SINT_P : (/branc/.test(Qa) ? "couro sintetico branco" : "couro sintetico bege"); else if (/vermelh/.test(Qa)) Ta.Acabamento = "tecido vermelho"; else if (/pret/.test(Qa)) Ta.Acabamento = "tecido grafite"; return Ta;
}
function ha(Na) {
var Oa = w(Na.n), Pa = w(Na.m), Qa = x(Na), Ra = [], Sa = { Forma: Na.P < 1.2001 && !/daybed|chaise/.test(Oa) ? "poltrona" : "colchonete", Quadro_de: /madeira/.test(Pa) && !/alumin/.test(Pa) ? "madeira" : "aluminio", Almofada_encosto: false, Materiais_ficha: Na.m || "" };
if (Sa.Forma === "poltrona") { Sa.Almofada_encosto = /tecido|estofamento/.test(Pa); if (!/corda/.test(Pa)) Ra.push("encosto"); Ra.push("desenho do quadro"); }
else { if (/tela (preta|cinza|bege|areia|sling)|tela sling/.test(Qa)) Sa.Forma = "tela"; else if (/tecido/.test(Pa)) Sa.Forma = "colchonete"; else if (/corda|trancado/.test(Pa)) Sa.Forma = "corda"; else if (/madeira/.test(Pa)) Sa.Forma = "ripas"; else Ra.push("assento"); Ra.push("rodas"); if (Math.abs(Na.A - o((Na.x || {}).altura_assento, 0)) < 0.01) Ra.push("altura com o encosto levantado"); }
Sa.Forma_conferir = Ra.join(" e ") + ": a ficha não descreve, desenho comum da categoria"; return Sa;
}
function ia(Na, Oa, Pa) {
var Qa = x(Na), Ra = w((Na.k || [])[0] || ""), Sa = { Acabamento: Pa.Acabamento, Estrutura: Oa.Quadro_de === "madeira" ? ja(Na, { Forma: "escandinava", Estilo_braco: "" }, "mdf") : (/pret/.test(Ra) ? k.PRETO : (/champanhe/.test(Qa) ? "alumínio natural da peça" : s.MET_BR)), Detalhe: "palha natural" };
if (/jatoba|nogueira/.test(Ra)) Sa.Estrutura = k.NOZ; if (/pret|grafite|roxo/.test(Ra)) Sa.Detalhe = "plástico preto"; else if (/verde/.test(Ra)) Sa.Detalhe = "tecido verde"; if (/alumin/.test(w(Na.m)) && !/tecido|estofamento/.test(w(Na.m)) && Oa.Forma === "poltrona") Sa.Acabamento = s.LINHO; return Sa;
}
function ja(Na, Oa, Pa) {
var Qa = /^(escandinava|corda|moldada|lounge|tabua|ripado)$/.test(Oa.Forma) || /madeira|corda/.test(Oa.Estilo_braco) && !/aluminio/.test(w(Na.m));
if (!Qa && !/^mdf/.test(Pa)) return Pa;
var Ra = w(Na.m) + " | " + w(Na.n);
if (/off-white com estrutura white ash/.test(Ra)) return k.CLARA;
if (/nozes|nogueira|walnut|castanh|imbuia|pinhao|conhaque|ebaniz/.test(Ra)) return k.NOZ;
if (/pinus|carvalho|maple|natural/.test(w(Na.m)) && !/tingid/.test(Ra)) return k.CLARA;
return k.FREIJO;
}
var ka = /^(cadeira|visitante|giratoria)$/;
function la(Na, Oa, Pa) { return "max(" + Oa + "; min(se(Assento > 0; Assento; " + Na + "); " + Pa + "))"; }
var ma = {
sofa: function () { return f.sofa({ W: "Largura", D: "se(Forma = \"com puff\"; min(0.9; Profundidade - 0.55); Profundidade)", Dt: "Profundidade", H: "Altura", hs: la("0.44", "0.34", "Altura - 0.2"), br: "se(Largura_braco > 0; Largura_braco; max(0.1; min(Largura*0.075; 0.22)))",
n: "se(Lugares > 0; Lugares; se(Largura < 1.7; 2; 3))", nalm: "se(Altura >= 0.85 e Forma <> \"com puff\"; 2; 0)", tec: "Acabamento", mad: "Estrutura", alm: "Detalhe",
puff: { quando: "Forma = \"com puff\"", L: "Largura*0.62", D: "max(0.2; Profundidade - Fundo_sofa - 0.03)", z: "(Fundo_sofa + Profundidade)/2 + 0.015" } }, {}); },
chaise: function () { var Na = "Largura >= 1.25 e Profundidade >= 1.25"; return f.sofa({ W: "Largura", D: "se(" + Na + "; max(0.8; min(Profundidade*0.62; 0.98)); Profundidade)", Dt: "Profundidade", H: "Altura", hs: la("0.44", "0.34", "Altura - 0.2"), br: "se(Largura_braco > 0; Largura_braco; max(0.1; min(Largura*0.06; 0.2)))",
n: "se(Lugares > 0; Lugares; se(Largura < 1.25; 1; se(" + Na + "; se(Largura > 2.7; 4; 3); se(Largura < 1.7; 2; 3))))", nalm: "se(Altura >= 0.85 e Largura >= 1.25; 2; 0)", tec: "Acabamento", mad: "Estrutura", alm: "Detalhe",
tem: "se(" + Na + "; 1; 0)", Lc: "Profundidade", Wc: "max(0.75; min(Largura*0.36; 1.1))", lado: "se(Lado_chaise = \"esquerda\"; 1; 0)" }, { chaise: true }); },
retratil: function () { return f.retratil({ W: "Largura", D: "Profundidade", H: "Altura", hs: la("0.45", "0.38", "0.5"), br: "se(Largura_braco > 0; Largura_braco; max(0.17; min(Largura*0.1; 0.27)))", n: "max(1; min(4; se(Lugares > 0; Lugares; se(Largura - 2*max(0.17; min(Largura*0.1; 0.27)) > 1.75; 3; 2))))", tec: "Acabamento" }); },
poltrona: function () { return f.poltrona({ W: "Largura", D: "Profundidade", H: "Altura", hs: la("0.42", "0.34", "Altura - 0.18"), est: "Forma", epe: "Estilo_pe", tec: "Acabamento", mad: "Estrutura" }); },
longarina: function () { return f.longarina({ W: "Largura", D: "Profundidade", H: "Altura", hs: la("0.44", "0.38", "0.48"), n: "se(Lugares > 0; Lugares; max(2; min(6; arred(Largura/0.58))))", est: "Forma", braco: "Estilo_braco = \"externo\"", tec: "Acabamento", mad: "Estrutura" }); },
cama: function () { var Na = "Altura >= 0.75"; return h.cama({ W: "Largura", D: "Profundidade", hh: "se(" + Na + "; Altura; 0)", wc: "Largura_colchao", lc: "Comprimento_colchao", hc: "se(Altura_colchao > 0; Altura_colchao; se(" + Na + " ou nao(Com_colchao); 0.26; min(0.26; Altura - 0.22)))", hb: "se(" + Na + "; se(Altura_base > 0; Altura_base; 0.3); Altura - se(Com_colchao; se(Altura_colchao > 0; Altura_colchao; min(0.26; Altura - 0.22)); 0))",
trav: "Travesseiros", roupa_de: "Roupa_de_cama", com_colchao: "Com_colchao", est: "Forma", cab: "Estilo_cabeceira", abas: "Abas", tem_gaveta: "Gavetas_laterais", tem_bau: "Com_bau", pe_de: "Pe_da_cama", base: "Acabamento", cabe: "Detalhe", pe: "Estrutura", roupa: "Roupa", edr: "Edredom" }); },
beliche: function () { return h.beliche({ W: "Largura", D: "Profundidade", H: "Altura", est: "Forma", tubo: "Quadro_de_aco", mad: "Acabamento", frente: "Detalhe", roupa: "roupa de cama" }); },
colchao: function () { return h.colchao({ W: "Largura", D: "Profundidade", H: "Altura", pillow: "Pillow_top", tec: "Acabamento", topo: "Detalhe" }); },
cadeira: pa, visitante: pa,
giratoria: function () { return g.giratoria({ W: "Largura", D: "Profundidade", H: "Altura", hs: la("0.46", "0.4", "Altura - 0.34"), est: "Forma", bra: "Estilo_braco", cabeca: "Apoio_cabeca", tec: "Acabamento", enc: "Detalhe", base: "Estrutura" }); },
puff: function () { return f.puff({ W: "Largura", D: "Profundidade", H: "Altura", est: "Forma", epe: "Estilo_pe", topo: "Estilo_encosto", tec: "Acabamento", mad: "Estrutura" }); }
};
var na = /^(banqueta|cabeceira|maca|espreguicadeira)$/;
ma.banqueta = function () { return i.banqueta({ W: "Largura", D: "Profundidade", H: "Altura", hs: la("se(Altura > 0.9; Altura - 0.28; Altura - 0.2)", "0.4", "Altura - 0.1"), est: "Forma", enc: "Estilo_encosto", epe: "Estilo_pe", ass: "Assento_de", diam: "Diametro_assento", tec: "Acabamento", mad: "Estrutura", palha: "palha natural", lam: "Detalhe" }); };
ma.cabeceira = function () { return i.cabeceira({ W: "Largura", D: "Profundidade", H: "Altura", est: "Forma", rel: "Estilo_cabeceira", tec: "Acabamento", mad: "Estrutura", det: "Detalhe" }); };
ma.maca = function () { return i.maca({ W: "Largura", D: "Profundidade", H: "Altura", est: "Forma", rel: "Estilo_lateral", gav: "Com_gaveta", tec: "Acabamento", mad: "Estrutura" }); };
ma.espreguicadeira = function () {
var Na = i.espreguicadeira({ W: "Largura", D: "Profundidade", H: "Altura", hs: la("min(0.34; Altura)", "0.2", "Altura"), est: "Forma", qua: "Quadro_de", tec: "Acabamento", mad: "Estrutura", corda: "Detalhe" }), Oa = i.externa({ W: "Largura", D: "Profundidade", H: "Altura", hs: la("0.42", "0.34", "Altura - 0.2"), qua: "Quadro_de", alm: "Almofada_encosto", tec: "Acabamento", mad: "Estrutura", corda: "Detalhe" });
return oa(Na, Oa, "Forma <> \"poltrona\"", "Forma = \"poltrona\"");
};
function oa(Na, Oa, Pa, Qa) {
var Ra = {}, Sa; Oa.calc.forEach(function (Va) { Ra[Va.nome] = "Pol_" + Va.nome; });
function Ta(Va) { if (typeof Va === "string") return Va.replace(/[A-Z][A-Za-z_]*/g, function (Xa) { return Ra[Xa] || Xa; }); if (Array.isArray(Va)) return Va.map(Ta); if (Va && typeof Va === "object") { var Wa = {}; Object.keys(Va).forEach(function (Xa) { Wa[Xa] = Xa === "nome" && Va.op || Xa === "descricao" ? Va[Xa] : Ta(Va[Xa]); }); return Wa; } return Va; }
function Ua(Va, Wa) { Va.visivel = Va.visivel ? "(" + Wa + ") e (" + Va.visivel + ")" : Wa; return Va; }
Sa = { calc: Na.calc.concat(Oa.calc.map(Ta)), solidos: Na.solidos.map(function (Va) { return Ua(Va, Pa); }).concat(Oa.solidos.map(function (Va) { Va = Ta(Va); Va.id = "pol_" + Va.id; return Ua(Va, Qa); })), partesMoveis: Na.partesMoveis, ficha: Na.ficha };
Oa.ficha.montagem.forEach(function (Va) { Sa.ficha.montagem.push({ id: "pol_" + Va.id, nome: Va.nome, solidos: Va.solidos.map(function (Wa) { return "pol_" + Wa; }), fixa: Va.fixa, corTecnica: Va.corTecnica }); });
Oa.ficha.textura.forEach(function (Va) { Sa.ficha.textura.push({ solido: "pol_" + Va.solido, sentido: Va.sentido }); });
Oa.ficha.faces.forEach(function (Va) { Sa.ficha.faces.push(["pol_" + Va[0], Va[1], Va[2], "pol_" + Va[3], Va[4]].concat(Va[5] ? [Va[5]] : [])); });
Oa.ficha.ligacoes.forEach(function (Va) { Sa.ficha.ligacoes.push(Va.map(function (Wa, Xa) { return Xa < 2 && Wa !== "piso" ? "pol_" + Wa : Wa; })); });
return Sa;
}
function pa() { return g.cadeira({ W: "Largura", D: "Profundidade", H: "Altura", hs: la("0.46", "0.36", "Altura - 0.24"), est: "Forma", enc: "Estilo_encosto", epe: "Estilo_pe", ass: "Assento_de", tec: "Acabamento", mad: "Estrutura", palha: "palha natural", lam: "Detalhe" }); }
function qa(Na, Oa, Pa) {
var Qa = "ficha do produto de cada tipo (Url_ficha); a cota que a ficha não traz é a mediana da categoria e está em Medida_conferir", Ra = "usual da categoria: a ficha não traz", Sa = {}, Ta = {};
function Ua(Va) { var Wa = 1e9, Xa = 0; Oa.forEach(function (Ya) { Wa = Math.min(Wa, Ya[Va]); Xa = Math.max(Xa, Ya[Va]); }); return [Math.round(Wa * 1000) / 1000, Math.round(Xa * 1000) / 1000]; }
[["Largura", "L", "x"], ["Profundidade", "P", "z"], ["Altura", "A", "y"]].forEach(function (Va) { var Wa = Ua(Va[1]); Sa[Va[0]] = { origem: "catalogo", fonte: Qa, min: Wa[0], max: Wa[1], cota: Va[2] }; });
Sa.Assento = { origem: "catalogo", fonte: Qa + "; 0 = usual da categoria", min: 0.38, max: 0.48 };
Sa.Largura_braco = { origem: "usual", fonte: Ra + "; 0 = proporcional à largura", min: 0.08, max: 0.25 }; Sa.Altura_braco = { origem: "catalogo", fonte: Qa + "; 0 = automática", min: 0.52, max: 0.64 }; Sa.Vao_pes = { origem: "catalogo", fonte: Qa + "; 0 = automático", min: 0.05, max: 0.18 };
if (ka.test(Na) || na.test(Na)) { delete Sa.Largura_braco; delete Sa.Altura_braco; delete Sa.Vao_pes; }
if (Na === "beliche") { delete Sa.Largura_braco; delete Sa.Altura_braco; delete Sa.Vao_pes; Sa.Assento = { origem: "usual", fonte: "parâmetro comum do catálogo; não muda a cama", min: 0.38, max: 0.48 }; }
if (Na === "colchao") { delete Sa.Largura_braco; delete Sa.Altura_braco; delete Sa.Vao_pes; Sa.Assento = { origem: "usual", fonte: "parâmetro comum do catálogo; não muda o colchão", min: 0.38, max: 0.48 }; }
if (Na === "cama") {
Sa.Assento = { origem: "usual", fonte: "parâmetro comum do catálogo; não muda a cama", min: 0.38, max: 0.48 }; delete Sa.Largura_braco; delete Sa.Altura_braco; delete Sa.Vao_pes;
Sa.Largura_colchao = { origem: "catalogo", fonte: Qa + "; sem isso, a medida comum de solteiro, casal, queen e king", min: 0.78, max: 2.05 }; Sa.Comprimento_colchao = { origem: "catalogo", fonte: Qa + "; sem isso, a medida comum de solteiro, casal, queen e king", min: 1.5, max: 2.1 }; Sa.Altura_base = { origem: "usual", fonte: Ra + "; 0 = 30 cm", min: 0.2, max: 0.45 };
}
Sa.Espessura_tampo = { origem: "usual", fonte: "parâmetro comum do catálogo; não muda o estofado", min: 0.018, max: 0.04 }; Sa.Altura_colchao = { origem: "usual", fonte: "parâmetro comum do catálogo; não muda o estofado", min: 0.2, max: 0.35 };
Oa.forEach(function (Va) { if (Va.pd) Ta[Va.pd] = 1; });
return f.vestir(ma[Na](), { medidas: Sa, identidade: { generica: true, referencia: "o fabricante, a linha e o código são de cada tipo (Fabricante, Linha, Url_ficha)" },
fontes: [{ oque: "Largura, profundidade, altura, assento, materiais e preço", onde: "ficha pública de cada produto, no parâmetro Url_ficha do tipo" }, { oque: "O que a ficha não diz da forma", onde: "desenho comum da categoria, listado em Forma_conferir: conferir na foto do produto" }],
orcamento: { situacao: "mercado", loja: "a de cada tipo, em Fonte_preco", data: Object.keys(Ta).sort().pop() || "", obs: "preço de peça pronta, sem montagem nem frete" }, materiais: [{ uso: "Revestimento", parametro: "Acabamento" }, { uso: "Pés e estrutura aparente", parametro: "Estrutura" }] });
}
P.varanda = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa);
if (T(Oa, /cadeira|poltrona/)) {
var Sa = 0.43, Ta = Oa.Estrutura;
K(Na, Ta, Pa, Qa, -Qa / 2, Sa - 0.04, 0.05, "tubo");
Na.caixaR(Ta, 0, Sa - 0.05, 0, Pa - 0.02, 0.03, Qa - 0.04, 0.012, { k: 1 });
for (var Ua = 0; Ua < 7; Ua++) Na.cil(s.RATTAN, -Pa / 2 + 0.05 + Ua * (Pa - 0.1) / 6, Sa - 0.02, -Qa / 2 + 0.05, 0.006, Ra - Sa, { seg: 6, rotX: -10 });
Na.caixaR(Ta, 0, Ra - 0.04, -Qa / 2 + 0.01, Pa - 0.04, 0.03, 0.03, 0.01, { k: 1, rotX: -10 });
Na.caixaR(Oa.Acabamento, 0, Sa - 0.02, 0.02, Pa - 0.08, 0.07, Qa - 0.12, 0.03, { k: 2 });
return "centro";
}
var Va = Math.min(Pa, Qa) / 2;
Na.prisma(Oa.Detalhe, 0, Ra - 0.025, 0, c.contornoElipse(Pa / 2, Qa / 2, 40), 0.025);
Na.torno(Oa.Estrutura, 0, 0, 0, [[Va * 0.6, 0], [Va * 0.6, 0.015], [0.05, 0.04], [0.035, Ra - 0.06], [0.12, Ra - 0.025]], { seg: 20 });
return "centro";
};
P.mesaCentro = function (Na, Oa) {
var Pa = T(Oa, /redond/) ? "redonda" : (T(Oa, /oval|organic/) ? "oval" : "retangular");
J(Na, "ra-mob-mesa-centro", { Formato: Pa, Largura: Q(Oa), Profundidade: R(Oa), Altura: S(Oa), Espessura_tampo: p(o(Oa.Espessura_tampo, 0.03), 0.015, 0.08), Tampo: Oa.Acabamento, Estrutura: Oa.Estrutura });
return "centro";
};
P.mesaLateral = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = 0.025;
if (T(Oa, /quadrad|retangul|cubo/)) { Na.caixaR(Oa.Acabamento, 0, Ra - Sa, 0, Pa, Sa, Qa, 0.004, { k: 1 }); K(Na, Oa.Estrutura, Pa, Qa, -Qa / 2, Ra - Sa, 0.03, "quadrado"); Na.caixa(Oa.Estrutura, 0, Ra * 0.3, 0, Pa - 0.04, 0.015, Qa - 0.04); return "centro"; }
Na.prisma(Oa.Acabamento, 0, Ra - Sa, 0, c.contornoElipse(Pa / 2, Qa / 2, 36), Sa);
if (T(Oa, /3 pes|tripe|palito/)) { [0, 120, 240].forEach(function (Ta) { var Ua = Ta * Math.PI / 180; Na.tronco(Oa.Estrutura, Math.cos(Ua) * Pa * 0.32, 0, Math.sin(Ua) * Qa * 0.32, 0.02, 0.02, 0.028, 0.028, Ra - Sa, { rotZ: -Math.cos(Ua) * 7, rotX: Math.sin(Ua) * 7 }); }); }
else Na.torno(Oa.Estrutura, 0, 0, 0, [[Math.min(Pa, Qa) * 0.36, 0], [Math.min(Pa, Qa) * 0.36, 0.012], [0.03, 0.03], [0.022, Ra - Sa - 0.03], [0.07, Ra - Sa]], { seg: 18 });
return "centro";
};
function ra(Na, Oa, Pa, Qa, Ra, Sa, Ta) {
var Ua = Oa.Estrutura;
if (Ta === "pedestal") {
var Va = Math.min(Pa, Qa) * 0.3;
Na.torno(Ua, 0, 0, 0, [[Va, 0], [Va, 0.02], [Va * 0.4, 0.06], [0.06, 0.2], [0.05, Ra - Sa - 0.12], [Va * 0.6, Ra - Sa]], { seg: 24, ez: Qa / Pa });
} else if (Ta === "cavalete") {
[-1, 1].forEach(function (Wa) {
var Xa = Wa * (Pa / 2 - Math.min(0.3, Pa * 0.18));
Na.caixa(Ua, Xa, 0, 0, 0.05, 0.03, Qa - 0.16); Na.caixa(Ua, Xa, Ra - Sa - 0.03, 0, 0.05, 0.03, Qa - 0.16);
Na.caixa(Ua, Xa, 0.03, -Qa / 2 + 0.16, 0.05, Ra - Sa - 0.06, 0.05, { rotX: 8 }); Na.caixa(Ua, Xa, 0.03, Qa / 2 - 0.16, 0.05, Ra - Sa - 0.06, 0.05, { rotX: -8 });
});
Na.caixa(Ua, 0, Ra - Sa - 0.03, 0, Pa - 2 * Math.min(0.3, Pa * 0.18), 0.03, 0.05);
} else if (Ta === "painel") {
[-1, 1].forEach(function (Wa) { Na.caixa(Ua, Wa * (Pa / 2 - 0.12), 0, 0, 0.03, Ra - Sa, Qa - 0.2); });
Na.caixa(Ua, 0, Ra - Sa - 0.32, 0, Pa - 0.27, 0.3, 0.02);
} else {
Na.caixa(Oa.Acabamento, 0, Ra - Sa - 0.07, 0, Pa - 0.2, 0.07, Qa - 0.2);
[-1, 1].forEach(function (Wa) { [-1, 1].forEach(function (Xa) { Na.tronco(Ua, Wa * (Pa / 2 - 0.1), 0, Xa * (Qa / 2 - 0.1), 0.045, 0.045, 0.065, 0.065, Ra - Sa); }); });
}
}
P.mesaJantar = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = p(o(Oa.Espessura_tampo, 0.035), 0.018, 0.08), Ta = w(Oa.Modelo);
var Ua = /redond|oval/.test(Ta) || (Math.abs(Pa - Qa) < 0.05 && /redond/.test(Ta));
if (Ua) Na.prisma(Oa.Acabamento, 0, Ra - Sa, 0, c.contornoElipse(Pa / 2, Qa / 2, 48), Sa);
else Na.caixaR(Oa.Acabamento, 0, Ra - Sa, 0, Pa, Sa, Qa, Math.min(0.01, Sa / 3), { k: 2 });
ra(Na, Oa, Pa, Qa, Ra, Sa, /pedestal|tulipa|redond/.test(Ta) ? "pedestal" : (/cavalete|trapezio|\bx\b/.test(Ta) ? "cavalete" : "pes"));
return "centro";
};
P.mesaReuniao = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = 0.03, Ta = w(Oa.Modelo);
if (/redond/.test(Ta) || Math.abs(Pa - Qa) < 0.06) { Na.prisma(Oa.Acabamento, 0, Ra - Sa, 0, c.contornoElipse(Pa / 2, Qa / 2, 48), Sa); ra(Na, Oa, Pa, Qa, Ra, Sa, "pedestal"); return "centro"; }
Na.caixaR(Oa.Acabamento, 0, Ra - Sa, 0, Pa, Sa, Qa, 0.006, { k: 1 });
if (Pa > 2.6) { ra(Na, Oa, Pa, Qa, Ra, Sa, "painel"); Na.caixa(Oa.Estrutura, 0, 0, 0, 0.03, Ra - Sa, Qa - 0.3); } else ra(Na, Oa, Pa, Qa, Ra, Sa, "painel");
Na.caixa(k.PRETO, 0, Ra - 0.002, 0, 0.3, 0.004, 0.12); Na.caixa(k.INOX, 0, Ra, 0, 0.28, 0.003, 0.1);
return "centro";
};
P.escrivaninha = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa);
if (T(Oa, /\bl\b|em l|canto/) && Qa > 0.95) {
var Sa = 0.025, Ta = Math.min(0.7, Qa * 0.45), Ua = Math.min(0.6, Pa * 0.35);
Na.caixaR(Oa.Acabamento, 0, Ra - Sa, Ta / 2, Pa, Sa, Ta, 0.004, { k: 1 });
Na.caixaR(Oa.Acabamento, Pa / 2 - Ua / 2, Ra - Sa, Ta + (Qa - Ta) / 2, Ua, Sa, Qa - Ta, 0.004, { k: 1 });
Na.caixa(Oa.Estrutura, -Pa / 2 + 0.025, 0, Ta / 2, 0.03, Ra - Sa, Ta - 0.06);
Na.caixa(Oa.Estrutura, Pa / 2 - Ua / 2, 0, Qa - 0.025, Ua - 0.06, Ra - Sa, 0.03);
Na.caixa(Oa.Estrutura, 0, Ra - Sa - 0.3, 0.02, Pa - 0.1, 0.26, 0.015);
return "";
}
J(Na, "ra-mob-escrivaninha", { Largura: Pa, Profundidade: Qa, Altura: Ra, Com_cadeira: false, Tampo: Oa.Acabamento, Estrutura: Oa.Estrutura });
return "";
};
P.recepcao = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Acabamento, Ta = Oa.Detalhe, Ua = 0.74;
Na.caixa(k.PRETO, 0, 0, Qa - 0.06, Pa - 0.04, 0.06, 0.05);
Na.caixaR(Sa, 0, 0.06, Qa - 0.05, Pa, Ra - 0.06 - 0.03, 0.05, 0.004, { k: 1 });
Na.caixaR(Ta, 0, Ra - 0.03, Qa - 0.15, Pa + 0.0, 0.03, 0.3, 0.004, { k: 1 });
[-1, 1].forEach(function (Va) { Na.caixa(Sa, Va * (Pa / 2 - 0.025), 0, (Qa - 0.05) / 2, 0.05, Ua, Qa - 0.05); });
Na.caixaR(Sa, 0, Ua - 0.03, (Qa - 0.08) / 2, Pa - 0.02, 0.03, Qa - 0.08, 0.004, { k: 1 });
Na.caixa(s.MDF_GRAF, 0, Ra * 0.35, Qa + 0.002 - 0.0, Pa * 0.8, 0.04, 0.004);
return "";
};
P.rack = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Acabamento, Ta = Oa.Detalhe, Ua = Math.min(0.55, Ra);
if (Ra > 1.0) {
Na.caixa(Sa, 0, 0, 0.0125, Pa, Ra, 0.025);
var Va = Math.floor(Pa / 0.07); for (var Wa = 0; Wa < Va; Wa++) Na.caixa(Sa, -Pa / 2 + (Pa - Va * 0.07) / 2 + 0.035 + Wa * 0.07, 0, 0.0375, 0.035, Ra, 0.02);
var Xa = 0.25, Ya = Math.min(0.42, Ra * 0.22), Za = Math.max(0.2, Qa - 0.05);
Na.caixaR(Sa, 0, Xa, 0.05 + Za / 2, Pa * 0.92, Ya, Za, 0.005, { k: 1 });
var _a = Math.max(2, Math.round(Pa * 0.92 / 0.6)), $a = Pa * 0.92 / _a;
for (var ab = 0; ab < _a; ab++) { var bb = -Pa * 0.46 + $a * (ab + 0.5); if (ab === 1 && _a >= 3) continue; M(Na, "porta" + (ab + 1), Ta, bb, Xa + 0.01, 0.05 + Za, $a - 0.01, Ya - 0.02, ab % 2 ? 1 : -1, "liso", null); }
Na.caixa(k.GRAFITE, 0, Xa + Ya + 0.45, 0.05 + 0.11, Pa * 0.6, 0.02, 0.22);
return "";
}
var cb = p(Ra * 0.25, 0.08, 0.2), db = Ra - cb;
K(Na, Oa.Estrutura, Pa, Qa, 0, cb + 0.005, 0.08, T(Oa, /palito|madeira/) ? "palito" : "quadrado");
Na.caixaR(Sa, 0, cb, Qa / 2, Pa, db, Qa, 0.006, { k: 1 });
var eb = Math.max(2, Math.round(Pa / 0.55)), fb = Pa / eb;
for (var gb = 0; gb < eb; gb++) {
var hb = -Pa / 2 + fb * (gb + 0.5);
if (gb === Math.floor(eb / 2) && eb >= 3) { Na.caixa(k.GRAFITE, hb, cb + 0.02, Qa - 0.02 - (Qa - 0.06) / 2 + 0.0, fb - 0.03, db - 0.04, 0.01); Na.caixa(Sa, hb, cb + db / 2, Qa / 2, fb - 0.04, 0.018, Qa - 0.04); continue; }
if (T(Oa, /gaveta/) && gb === 0) N(Na, "gaveta" + (gb + 1), Ta, hb, cb + 0.01, Qa, fb - 0.012, db - 0.02, Qa - 0.06, Oa.Estrutura);
else M(Na, "porta" + (gb + 1), Ta, hb, cb + 0.01, Qa, fb - 0.012, db - 0.02, gb % 2 ? 1 : -1, T(Oa, /ripad|friso/) ? "friso" : "liso", null);
}
return "";
};
P.aparador = function (Na, Oa) {
J(Na, "ra-mob-aparador", { Comprimento: Q(Oa), Profundidade: R(Oa), Altura: S(Oa), Altura_pe: p(S(Oa) * 0.18, 0.08, 0.2), Corpo: Oa.Acabamento, Tampo: Oa.Detalhe });
return "";
};
P.buffet = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Acabamento, Ta = p(Ra * 0.17, 0.08, 0.2), Ua = Ra - Ta, Va = 0.025;
K(Na, Oa.Estrutura, Pa, Qa, 0, Ta + 0.005, 0.07, "palito");
Na.caixaR(Sa, 0, Ta, Qa / 2, Pa, Ua - Va, Qa - 0.01, 0.005, { k: 1 });
Na.caixaR(Oa.Detalhe, 0, Ra - Va, Qa / 2, Pa, Va, Qa, 0.004, { k: 1 });
var Wa = Math.max(2, Math.round(Pa / 0.5)), Xa = Pa / Wa, Ya = Math.min(0.16, Ua * 0.22);
for (var Za = 0; Za < Wa; Za++) {
var _a = -Pa / 2 + Xa * (Za + 0.5);
if (T(Oa, /adega|bar|garraf/) && Za === Wa - 1) {
Na.caixa(k.PRETO, _a, Ta + 0.02, Qa - 0.02 - 0.3, Xa - 0.03, Ua - Va - 0.04, 0.01);
for (var $a = 0; $a < 4; $a++) Na.caixa(Sa, _a, Ta + 0.04 + $a * (Ua - Va - 0.08) / 4, Qa / 2, Xa - 0.04, 0.012, Qa - 0.04);
continue;
}
N(Na, "gaveta" + (Za + 1), Sa, _a, Ta + Ua - Va - Ya - 0.005, Qa, Xa - 0.01, Ya, Qa - 0.08, null);
M(Na, "porta" + (Za + 1), Sa, _a, Ta + 0.01, Qa, Xa - 0.01, Ua - Va - Ya - 0.03, Za % 2 ? 1 : -1, "friso", Oa.Estrutura);
}
return "";
};
P.criado = function (Na, Oa) {
J(Na, "ra-mob-criado", { Largura: Q(Oa), Profundidade: R(Oa), Altura: S(Oa), Altura_pe: p(S(Oa) * 0.22, 0.06, 0.2), Corpo: Oa.Acabamento });
return "";
};
P.guardaRoupa = function (Na, Oa) {
var Pa = Q(Oa), Qa = w(Oa.Modelo), Ra = /correr/.test(Qa), Sa = /(\d+)\s*portas?/.exec(Qa), Ta = Sa ? +Sa[1] : (Ra ? (Pa > 2.2 ? 3 : 2) : Math.max(2, Math.round(Pa / 0.45)));
J(Na, "ra-mob-guarda-roupa", { Largura: Pa, Profundidade: R(Oa), Altura: S(Oa), Altura_bagageiro: S(Oa) > 2.1 ? 0.4 : 0, Tipo_porta: Ra ? "correr" : "abrir", Portas: p(Ta, 2, 8),
Corpo: Oa.Detalhe, Frente: Oa.Acabamento, Espelho: /espelh/.test(Qa) });
return "";
};
P.comoda = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Acabamento, Ta = p(Ra * 0.1, 0.05, 0.14), Ua = Ra - Ta, Va = T(Oa, /sapateir/);
K(Na, Oa.Estrutura, Pa, Qa, 0, Ta + 0.005, 0.05, "quadrado");
Na.caixaR(Sa, 0, Ta, Qa / 2, Pa, Ua, Qa - 0.01, 0.005, { k: 1 });
var Wa = Pa > 1.1 ? 2 : 1, Xa = p(Math.round(Ua / (Va ? 0.3 : 0.2)), 2, 9), Ya = Pa / Wa, Za = Ua / Xa;
for (var _a = 0; _a < Wa; _a++) for (var $a = 0; $a < Xa; $a++) {
var ab = -Pa / 2 + Ya * (_a + 0.5), bb = Ta + 0.008 + $a * Za, cb = (Va ? "porta" : "gaveta") + (_a * Xa + $a + 1);
if (Va) { (function (db, eb, fb) { Na.parte(fb, { tipo: "basculante", eixo: [db, eb, Qa + 0.009], angulo: 35, sentido: 1 }, function () { j.porta(Na, Sa, db, eb, Qa - 0.005, Ya - 0.01, Za - 0.012, 0.018, "liso"); j.cava(Na, db, eb + Za - 0.04, Qa + 0.013, Ya * 0.5); }); })(ab, bb, cb); }
else N(Na, cb, Sa, ab, bb, Qa - 0.005, Ya - 0.01, Za - 0.012, Qa - 0.08, Oa.Detalhe === Sa ? null : Oa.Detalhe);
}
return "";
};
P.estante = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Acabamento, Ta = 0.02, Ua = p(Math.round(Ra / 0.36), 2, 8), Va = Pa > 1.1 ? 2 : 1;
Na.caixa(Sa, -Pa / 2 + Ta / 2, 0, Qa / 2, Ta, Ra, Qa); Na.caixa(Sa, Pa / 2 - Ta / 2, 0, Qa / 2, Ta, Ra, Qa);
Na.caixa(Sa, 0, 0, 0.004, Pa - 2 * Ta, Ra, 0.008);
if (Va === 2) Na.caixa(Sa, 0, 0, Qa / 2, Ta, Ra - Ta, Qa - 0.01);
for (var Wa = 0; Wa <= Ua; Wa++) {
var Xa = Wa === 0 ? 0.04 : (Wa === Ua ? Ra - Ta : 0.04 + Wa * (Ra - 0.04 - Ta) / Ua);
Na.caixa(Sa, 0, Xa, Qa / 2, Pa - 2 * Ta, Ta, Qa - 0.005);
if (Wa < Ua && (Wa % 2 === 0 || Wa === 1)) O(Na, -Pa / 2 + Ta + 0.02, (Va === 2 && Wa % 2 ? 0 : Pa / 2 - Ta - 0.03), Xa + Ta, Qa / 2 + 0.01, Qa, 11 + Wa);
}
Na.caixa(Sa, 0, 0, Qa - 0.01, Pa - 2 * Ta, 0.04, 0.02);
return "";
};
P.estanteMetal = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Estrutura, Ta = Oa.Acabamento, Ua = p(Math.round(Ra / 0.4), 2, 6);
[[-1, 0], [1, 0], [-1, 1], [1, 1]].forEach(function (Za) { Na.caixa(Sa, Za[0] * (Pa / 2 - 0.0125), 0, Za[1] ? Qa - 0.0125 : 0.0125, 0.025, Ra, 0.025); });
for (var Va = 0; Va < Ua; Va++) { var Wa = 0.08 + Va * (Ra - 0.11) / (Ua - 1); Na.caixa(Ta, 0, Wa, Qa / 2, Pa - 0.01, 0.025, Qa - 0.01); Na.caixa(Sa, 0, Wa - 0.025, Qa - 0.0125, Pa - 0.05, 0.025, 0.012); Na.caixa(Sa, 0, Wa - 0.025, 0.0125, Pa - 0.05, 0.025, 0.012); }
var Xa = Math.atan2(Ra - 0.2, Pa - 0.06) * 180 / Math.PI, Ya = Math.sqrt(Math.pow(Ra - 0.2, 2) + Math.pow(Pa - 0.06, 2));
Na.cil(Sa, 0, Ra / 2, 0.006, 0.004, Ya, { seg: 6, centro: true, rotZ: 90 - Xa });
Na.cil(Sa, 0, Ra / 2, 0.006, 0.004, Ya, { seg: 6, centro: true, rotZ: -(90 - Xa) });
return "";
};
P.nicho = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Acabamento;
if (Ra < 0.08) { Na.caixaR(Sa, 0, 0, Qa / 2, Pa, Ra, Qa, 0.003, { k: 1 }); return ""; }
var Ta = p(Math.round(Pa / Math.max(0.2, Ra)), 1, 4), Ua = Pa / Ta;
for (var Va = 0; Va < Ta; Va++) L(Na, Sa, Ua - 0.002, Qa, 0, Ra, 0.015), Na.empilhar(0, 0, 0, 0), Na.desempilhar();
if (Ta > 1) { Na.ordem.length = 0; Na.grupos = {}; Na.env = null; Na.tri = 0; for (var Wa = 0; Wa < Ta; Wa++) Na.grupo(-Pa / 2 + Ua * (Wa + 0.5), 0, 0, 0, function (Xa) { L(Xa, Sa, Ua - 0.004, Qa, 0, Ra, 0.015); }); }
return "";
};
P.gaveteiro = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Acabamento, Ta = 0.06, Ua = Ra - Ta;
[[-1, 0.06], [1, 0.06], [-1, Qa - 0.06], [1, Qa - 0.06]].forEach(function (Ya) { Na.cil(k.BORRACHA, Ya[0] * (Pa / 2 - 0.05), 0.025, Ya[1], 0.025, 0.025, { seg: 10, rotZ: 90, centro: true }); Na.caixa(k.PRETO, Ya[0] * (Pa / 2 - 0.05), 0.04, Ya[1], 0.02, 0.02, 0.02); });
Na.caixaR(Sa, 0, Ta, Qa / 2, Pa, Ua, Qa, 0.004, { k: 1 });
var Va = [0.15, 0.15, Ua - 0.33];
var Wa = Ta + 0.01;
for (var Xa = 2; Xa >= 0; Xa--) { N(Na, "gaveta" + (3 - Xa), Oa.Detalhe, 0, Wa, Qa, Pa - 0.02, Va[Xa] - 0.01, Qa - 0.08, null); Wa += Va[Xa]; }
return "";
};
P.armario = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Acabamento, Ta = 0.06;
Na.caixa(k.PRETO, 0, 0, Qa / 2 - 0.02, Pa - 0.04, Ta, Qa - 0.05);
Na.caixaR(Sa, 0, Ta, Qa / 2, Pa, Ra - Ta, Qa - 0.01, 0.004, { k: 1 });
var Ua = Math.max(2, Math.round(Pa / 0.45)), Va = Pa / Ua, Wa = Ra > 1.3 ? 2 : 1, Xa = (Ra - Ta - 0.01) / Wa;
for (var Ya = 0; Ya < Wa; Ya++) for (var Za = 0; Za < Ua; Za++) M(Na, "porta" + (Ya * Ua + Za + 1), Oa.Detalhe, -Pa / 2 + Va * (Za + 0.5), Ta + 0.005 + Ya * Xa, Qa - 0.005, Va - 0.008, Xa - 0.008, Za % 2 ? 1 : -1, "liso", Oa.Estrutura);
return "";
};
P.vitrine = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Estrutura, Ta = Oa.Acabamento, Ua = Ra < 1.2 ? Ra * 0.55 : 0.12;
Na.caixaR(Ta, 0, 0, Qa / 2, Pa, Ua, Qa, 0.004, { k: 1 });
var Va = Ra - Ua - 0.04;
[[-1, 0], [1, 0], [-1, 1], [1, 1]].forEach(function (Ya) { Na.caixa(Sa, Ya[0] * (Pa / 2 - 0.01), Ua, Ya[1] ? Qa - 0.01 : 0.01, 0.02, Va, 0.02); });
Na.caixa(s.VIDRO, 0, Ua, Qa - 0.004, Pa - 0.04, Va, 0.006); Na.caixa(s.VIDRO, -Pa / 2 + 0.004, Ua, Qa / 2, 0.006, Va, Qa - 0.04); Na.caixa(s.VIDRO, Pa / 2 - 0.004, Ua, Qa / 2, 0.006, Va, Qa - 0.04);
Na.caixa(k.ESPELHO, 0, Ua, 0.004, Pa - 0.04, Va, 0.006);
var Wa = p(Math.round(Va / 0.4), 1, 4); for (var Xa = 1; Xa <= Wa; Xa++) Na.caixa(s.VIDRO, 0, Ua + Xa * Va / (Wa + 1), Qa / 2, Pa - 0.05, 0.008, Qa - 0.05);
Na.caixaR(Ta, 0, Ra - 0.04, Qa / 2, Pa, 0.04, Qa, 0.004, { k: 1 });
return "";
};
P.cabideiro = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Acabamento, Ta = Oa.Estrutura, Ua;
if (Ra > 1.4 && Pa < 0.7) {
Na.cil(Ta, 0, 0, 0, Math.min(Pa, Qa) / 2 - 0.01, 0.025, { seg: 24 }); Na.cil(Sa, 0, 0.025, 0, 0.018, Ra - 0.06, { seg: 10 }); Na.elipsoide(Sa, 0, Ra - 0.025, 0, 0.025, 0.025, 0.025, { seg: 10 });
for (Ua = 0; Ua < 6; Ua++) { var Va = Ua * 60 * Math.PI / 180, Wa = Ra - 0.12 - (Ua % 2) * 0.12; Na.cil(Ta, Math.cos(Va) * 0.05, Wa, Math.sin(Va) * 0.05, 0.008, 0.12, { seg: 6, rotZ: -Math.cos(Va) * 55, rotX: Math.sin(Va) * 55 }); }
return "centro";
}
var Xa = Math.min(0.48, Ra);
K(Na, Ta, Pa, Qa, 0, Math.max(0.05, Xa - 0.04), 0.04, "quadrado");
Na.caixaR(Sa, 0, Xa - 0.04, Qa / 2, Pa, 0.04, Qa, 0.004, { k: 1 });
Na.caixa(Sa, 0, 0.12, Qa / 2, Pa - 0.06, 0.02, Qa - 0.04);
if (Ra > 0.9) { Na.caixa(Sa, 0, Ra - 0.45, 0.01, Pa, 0.45, 0.02); for (Ua = 0; Ua < Math.max(3, Math.round(Pa / 0.2)); Ua++) Na.cil(Ta, -Pa / 2 + 0.1 + Ua * (Pa - 0.2) / Math.max(2, Math.round(Pa / 0.2) - 1), Ra - 0.22, 0.02, 0.008, 0.08, { seg: 6, rotX: 70 }); }
return "";
};
P.tanque = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Math.min(0.3, Ra * 0.45), Ta = Ra - Sa, Ua = Oa.Detalhe;
if (Ra > 0.6) {
Na.caixa(k.PRETO, 0, 0, Qa / 2 - 0.02, Pa - 0.04, 0.08, Qa - 0.06);
Na.caixaR(Oa.Acabamento, 0, 0.08, Qa / 2, Pa, Ta - 0.08, Qa - 0.02, 0.004, { k: 1 });
M(Na, "porta1", Oa.Acabamento, 0, 0.09, Qa - 0.01, Pa - 0.02, Ta - 0.11, -1, "liso", k.CROMO);
} else { Na.torno(Ua, 0, 0, Qa * 0.4, [[0.14, 0], [0.12, 0.05], [0.1, Ta * 0.5], [0.13, Ta]], { seg: 20, ez: 0.7 }); }
var Va = c.contornoRR(Pa, Qa, 0.03, 4), Wa = c.contornoRR(Pa - 0.06, Qa * 0.62, 0.04, 4);
Na.bandeja(Ua, Ua, 0, Ta, Qa / 2, Va, Wa.map(function (Ya) { return [Ya[0], Ya[1] + Qa * 0.14]; }), Sa, 0.03);
for (var Xa = 0; Xa < 6; Xa++) Na.caixa(Ua, 0, Ra - 0.02, Qa / 2 - Qa * 0.3 + Xa * 0.022, Pa - 0.1, 0.012, 0.01);
return "";
};
P.geladeira = function (Na, Oa) {
var Pa = w(Oa.Modelo), Qa = /side/.test(Pa) ? "sidebyside" : (/french/.test(Pa) ? "frenchdoor" : (/inverse|bottom/.test(Pa) ? "inverse" : "duplex"));
if (!J(Na, "ra-coz-geladeira", { Largura: Q(Oa), Altura: S(Oa), Profundidade: R(Oa), Modelo: Qa, Acabamento: Oa.Acabamento })) {
Na.caixaR(Oa.Acabamento, 0, 0, R(Oa) / 2, Q(Oa), S(Oa), R(Oa), 0.01, { k: 1 });
}
return "";
};
P.lavadora = function (Na, Oa) {
if (!J(Na, "ra-coz-lavadora", { Largura: Q(Oa), Altura: S(Oa), Profundidade: R(Oa), Modelo: T(Oa, /superior|tanquinho|top/) ? "superior" : "frontal", Corpo: Oa.Acabamento })) Na.caixaR(Oa.Acabamento, 0, 0, R(Oa) / 2, Q(Oa), S(Oa), R(Oa), 0.01, { k: 1 });
return "";
};
P.fogao = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Acabamento, Ta = /(\d)\s*(bocas|queimadores|zonas)/.exec(w(Oa.Modelo)), Ua = Ta ? +Ta[1] : (Pa > 0.7 ? 5 : 4), Va;
function Wa(Za, _a, $a, ab) {
Na.caixaR(/inducao|vitro/.test(w(Oa.Modelo)) ? k.TELA : k.FUME, 0, Za, ab + $a / 2, _a, 0.006, $a, 0.003, { k: 1 });
var bb = Ua === 5 ? [[-0.3, -0.25], [0.3, -0.25], [-0.3, 0.25], [0.3, 0.25], [0, 0]] : (Ua === 2 ? [[-0.25, 0], [0.25, 0]] : [[-0.25, -0.25], [0.25, -0.25], [-0.25, 0.25], [0.25, 0.25]]);
var cb = /inducao|vitro|eletric/.test(w(Oa.Modelo));
bb.slice(0, Ua).forEach(function (db) {
var eb = db[0] * _a, fb = ab + $a / 2 + db[1] * $a, gb = Math.min(_a, $a) * (db[0] === 0 && db[1] === 0 ? 0.11 : 0.085);
if (cb) { Na.torno(k.CROMO, eb, Za + 0.006, fb, [[gb, 0], [gb, 0.0008], [gb - 0.004, 0.0008], [gb - 0.004, 0]], { seg: 24, aberto: false }); return; }
Na.cil(k.PRETO, eb, Za + 0.006, fb, gb * 0.62, 0.014, { seg: 16 }); Na.cil(k.PRETO, eb, Za + 0.02, fb, gb * 0.36, 0.008, { seg: 14 });
[0, 90].forEach(function (hb) { Na.caixa(k.PRETO, eb, Za + 0.024, fb, hb ? 0.012 : gb * 2.2, 0.012, hb ? gb * 2.2 : 0.012); });
});
}
if (Ra < 0.3) { var Xa = Math.max(0.01, Ra - 0.036); Wa(Xa, Pa, Qa, 0); Na.caixa(k.PRETO, 0, 0, Qa / 2, Pa - 0.06, Xa, Qa - 0.06); for (Va = 0; Va < Ua; Va++) Na.cil(k.INOX, -Pa / 2 + 0.08 + Va * 0.04, Xa + 0.006, Qa - 0.04, 0.008, 0.004, { seg: 10 }); return ""; }
var Ya = 0.88 > Ra - 0.02 ? Ra - 0.06 : 0.86;
Na.caixa(k.PRETO, 0, 0, Qa / 2 - 0.01, Pa - 0.04, 0.08, Qa - 0.05);
Na.caixaR(Sa, 0, 0.08, Qa / 2, Pa, Ya - 0.08, Qa, 0.004, { k: 1 });
Na.parte("porta_forno", { tipo: "basculante", eixo: [0, 0.12, Qa + 0.01], angulo: 85, sentido: 1 }, function () {
Na.caixaR(Sa, 0, 0.12, Qa + 0.0, Pa - 0.04, Ya - 0.32, 0.02, 0.004, { k: 1 }); Na.caixa(k.FUME, 0, 0.18, Qa + 0.016, Pa - 0.18, Ya - 0.48, 0.008);
Na.cilH(k.INOX, 0, Ya - 0.24, Qa + 0.06, 0.012, Pa - 0.16, "x", { seg: 8 });
[-1, 1].forEach(function (Za) { Na.cilH(k.INOX, Za * (Pa / 2 - 0.1), Ya - 0.24, Qa + 0.03, 0.007, 0.06, "z", { seg: 5 }); });
});
Na.caixa(k.GRAFITE, 0, 0.09, Qa + 0.001, Pa - 0.1, 0.03, 0.003);
Na.caixa(k.PRETO, 0, Ya - 0.17, Qa - 0.06 + 0.07, Pa - 0.04, 0.13, 0.004);
for (Va = 0; Va < Ua + 1; Va++) Na.cilH(k.INOX, -Pa / 2 + 0.08 + Va * (Pa - 0.16) / Ua, Ya - 0.1, Qa + 0.03, 0.02, 0.03, "z", { seg: 12 });
Wa(Ya, Pa - 0.02, Qa - 0.04, 0.0);
if (Ra > Ya + 0.05) Na.caixa(s.VIDRO, 0, Ya, 0.03, Pa - 0.02, Ra - Ya, 0.008);
return "";
};
P.forno = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Acabamento, Ta = T(Oa, /micro/);
Na.caixa(k.PRETO, 0, 0, (Qa - 0.025) / 2, Pa - 0.02, Ra - 0.01, Qa - 0.025);
if (Ta) {
Na.parte("porta", { tipo: "giro", eixo: [-Pa / 2, Ra / 2, Qa], angulo: 100, sentido: -1 }, function () { Na.caixaR(k.FUME, -0.12 * Pa / 2 - Pa * 0.06 + 0.0, 0.0, Qa - 0.025, Pa * 0.76, Ra, 0.025, 0.004, { k: 1 }); Na.caixa(k.TELA, -Pa * 0.1, 0.05, Qa - 0.003, Pa * 0.6, Ra - 0.1, 0.003); });
Na.caixaR(Sa, Pa * 0.38, 0, Qa - 0.025, Pa * 0.24, Ra, 0.025, 0.004, { k: 1 });
for (var Ua = 0; Ua < 4; Ua++) Na.cil(k.PRETO, Pa * 0.38, Ra * 0.7 - Ua * 0.05, Qa, 0.01, 0.004, { seg: 10, rotX: 90 });
Na.caixa(k.TELA, Pa * 0.38, Ra * 0.85, Qa + 0.0005, Pa * 0.18, Ra * 0.1, 0.003);
Na.caixa(Sa, Pa * 0.255, Ra * 0.15, Qa + 0.012, 0.014, Ra * 0.7, 0.014); [0.25, 0.75].forEach(function (Wa) { Na.caixa(Sa, Pa * 0.255, Ra * Wa - 0.005, Qa + 0.003, 0.01, 0.01, 0.012); });
} else {
Na.caixaR(Sa, 0, Ra - 0.11, Qa - 0.025, Pa, 0.11, 0.025, 0.004, { k: 1 });
Na.parte("porta", { tipo: "basculante", eixo: [0, 0.0, Qa], angulo: 85, sentido: 1 }, function () { Na.caixaR(k.FUME, 0, 0, Qa - 0.025, Pa, Ra - 0.115, 0.025, 0.004, { k: 1 }); Na.cilH(Sa, 0, Ra - 0.16, Qa + 0.03, 0.01, Pa * 0.7, "x", { seg: 8 }); Na.caixa(Sa, -Pa * 0.35, Ra - 0.17, Qa + 0.005, 0.015, 0.02, 0.03); Na.caixa(Sa, Pa * 0.35, Ra - 0.17, Qa + 0.005, 0.015, 0.02, 0.03); });
Na.cilH(k.PRETO, -Pa * 0.3, Ra - 0.055, Qa + 0.008, 0.02, 0.02, "z", { seg: 12 }); Na.cilH(k.PRETO, Pa * 0.3, Ra - 0.055, Qa + 0.008, 0.02, 0.02, "z", { seg: 12 });
Na.caixa(k.TELA, 0, Ra - 0.075, Qa + 0.0, 0.12, 0.04, 0.003);
for (var Va = 0; Va < 5; Va++) Na.caixa(k.PRETO, 0, 0.012 + Va * 0.009, Qa + 0.0, Pa * 0.6, 0.003, 0.004);
}
return "";
};
P.lavaLoucas = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Acabamento;
Na.caixa(k.PRETO, 0, 0, Qa / 2 - 0.02, Pa - 0.04, 0.08, Qa - 0.05);
Na.caixaR(Sa, 0, 0.08, Qa / 2, Pa, Ra - 0.08, Qa - 0.02, 0.004, { k: 1 });
Na.parte("porta", { tipo: "basculante", eixo: [0, 0.09, Qa], angulo: 85, sentido: 1 }, function () {
Na.caixaR(Sa, 0, 0.09, Qa - 0.02, Pa - 0.01, Ra - 0.22, 0.02, 0.004, { k: 1 }); Na.caixa(k.PRETO, 0, Ra - 0.2, Qa - 0.002, Pa - 0.01, 0.07, 0.004);
Na.cilH(k.INOX, 0, Ra - 0.17, Qa + 0.025, 0.008, Pa * 0.5, "x", { seg: 8 });
[-1, 1].forEach(function (Va) { Na.cilH(k.INOX, Va * Pa * 0.23, Ra - 0.17, Qa + 0.0125, 0.005, 0.025, "z", { seg: 5 }); });
});
Na.caixa(k.TELA, Pa * 0.25, Ra - 0.1, Qa - 0.0, 0.14, 0.03, 0.003);
for (var Ta = 0; Ta < 4; Ta++) Na.cil(k.CROMO, -Pa * 0.3 + Ta * 0.05, Ra - 0.105, Qa, 0.009, 0.005, { seg: 10, rotX: 90 });
for (var Ua = 0; Ua < 3; Ua++) Na.caixa(k.GRAFITE, 0, 0.02 + Ua * 0.015, Qa - 0.0, Pa * 0.5, 0.006, 0.004);
return "";
};
P.coifa = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Acabamento;
if (Ra < 0.25 || T(Oa, /depurador|embutir|slim/)) { Na.caixaR(Sa, 0, 0, Qa / 2, Pa, Ra, Qa, 0.004, { k: 1 }); Na.caixa(k.FUME, 0, -0.0, Qa / 2, Pa - 0.1, 0.004, Qa - 0.06); Na.caixa(k.PRETO, 0, Ra * 0.4, Qa + 0.0, Pa * 0.3, 0.02, 0.004); return ""; }
var Ta = Math.min(0.18, Ra * 0.35);
Na.caixaR(Sa, 0, 0, Qa / 2, Pa, 0.05, Qa, 0.004, { k: 1 });
Na.tronco(Sa, 0, 0.05, 0.14, Pa, Qa * 0.56, 0.3, 0.22, Ta, {});
Na.caixa(k.INOX, 0, 0.002, Qa / 2, Pa - 0.04, 0.002, Qa - 0.04);
Na.caixa(Sa, 0, 0.05 + Ta, 0.12, 0.28, Ra - 0.05 - Ta, 0.24);
Na.caixa(k.PRETO, 0, 0.015, Qa + 0.001, Pa * 0.25, 0.02, 0.002);
for (var Ua = 0; Ua < 7; Ua++) Na.caixa(k.GRAFITE, -Pa * 0.36 + Ua * Pa * 0.12, -0.001, Qa * 0.45, Pa * 0.09, 0.003, Qa * 0.6);
[-1, 1].forEach(function (Wa) { Na.cil(k.LACA, Wa * Pa * 0.3, 0.0, Qa * 0.8, 0.012, 0.004, { seg: 8 }); });
for (var Va = 0; Va < 3; Va++) Na.cil(k.CROMO, -Pa * 0.1 + Va * 0.04, 0.016, Qa + 0.003, 0.007, 0.004, { seg: 8, rotX: 90 });
Na.caixa(k.GRAFITE, 0, 0.05 + Ta + (Ra - 0.05 - Ta) * 0.5, 0.12, 0.282, 0.004, 0.242);
return "";
};
P.tv = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Qa > 0.12, Ta = Sa ? Math.min(0.08, Ra * 0.1) : 0, Ua = Ra - Ta, Va = Sa ? Qa / 2 - 0.02 : 0;
if (Sa) { Na.caixaR(k.PRETO, 0, 0, Qa / 2, Math.min(0.4, Pa * 0.35), 0.012, Qa, 0.004, { k: 1 }); Na.caixa(k.PRETO, 0, 0.012, Qa / 2, 0.06, Ta + 0.06, 0.03); }
var Wa = Sa ? 0.03 : Math.min(0.025, Qa * 0.45), Xa = Sa ? 0.04 : Qa - Wa, Ya = Sa ? Va : Xa;
Na.caixaR(k.PRETO, 0, Ta, Ya + Wa / 2, Pa, Ua, Wa, 0.004, { k: 1 });
Na.caixa(k.TELA, 0, Ta + 0.008, Ya + Wa - 0.0015, Pa - 0.016, Ua - 0.03, 0.002);
Na.caixaR(k.PRETO, 0, Ta + Ua * 0.2, Ya - Xa / 2 + 0.001, Pa * 0.62, Ua * 0.55, Xa, Math.min(0.01, Xa / 3), { k: 1 });
return "";
};
P.arCond = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Acabamento;
Na.caixaR(Sa, 0, 0.03, Qa / 2, Pa, Ra - 0.03, Qa, Math.min(0.04, Qa / 3), { k: 3 });
Na.caixaR(Sa, 0, 0.0, Qa * 0.62, Pa - 0.06, 0.03, Qa * 0.6, 0.01, { k: 1, rotX: -14 });
for (var Ta = 0; Ta < 8; Ta++) Na.caixa(k.GRAFITE, 0, Ra - 0.004, Qa * 0.15 + Ta * Qa * 0.09, Pa - 0.1, 0.004, 0.006);
Na.caixa(k.TELA, Pa * 0.3, Ra * 0.42, Qa + 0.0, 0.05, 0.02, 0.002);
return "";
};
function sa(Na, Oa, Pa, Qa, Ra, Sa, Ta, Ua) { Na.torno(Oa, 0, Pa, 0, [[Qa, 0], [Ra, Sa], [Ra - 0.004, Sa], [Qa - 0.004, 0.0]], { seg: Ta || 28, ez: Ua || 1 }); }
P.lumPiso = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Estrutura, Ta = Oa.Acabamento, Ua = Math.min(Pa, Qa) / 2;
if (T(Oa, /arco/)) {
Na.caixaR(k.MARMORE, -Pa / 2 + 0.17, 0, 0, 0.32, 0.06, Math.min(0.3, Qa * 0.6), 0.01, { k: 1 });
var Va = 10, Wa = (Pa - 0.34) / 2, Xa = -Pa / 2 + 0.17;
Na.cil(Sa, Xa, 0.06, 0, 0.012, Ra * 0.55, { seg: 8 });
for (var Ya = 0; Ya < Va; Ya++) { var Za = Math.PI * Ya / Va, _a = Math.PI * (Ya + 1) / Va, $a = Xa + Wa - Math.cos(Za) * Wa, ab = Ra * 0.6 + Math.sin(Za) * (Ra * 0.36), bb = Xa + Wa - Math.cos(_a) * Wa, cb = Ra * 0.6 + Math.sin(_a) * (Ra * 0.36);
var db = Math.sqrt((bb - $a) * (bb - $a) + (cb - ab) * (cb - ab)), eb = Math.atan2(cb - ab, bb - $a) * 180 / Math.PI;
Na.cil(Sa, ($a + bb) / 2, (ab + cb) / 2, 0, 0.011, db + 0.004, { seg: 8, centro: true, rotZ: eb - 90 }); }
var fb = Qa / 2 - 0.004; Na.torno(Ta, Pa / 2 - fb, Ra * 0.45, 0, [[fb, 0], [fb * 0.6, 0.15], [0.03, 0.17], [0, 0.18]], { seg: 24 });
return "centro";
}
Na.cil(Sa, 0, 0, 0, Ua * 0.75, 0.025, { seg: 24 }); Na.cil(Sa, 0, 0.025, 0, 0.011, Ra - 0.3, { seg: 8 });
sa(Na, Ta, Ra - 0.32, Ua, Ua * 0.72, 0.32, 28);
return "centro";
};
P.pendente = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Acabamento, Ta = Math.min(Pa, Qa) / 2, Ua = Math.min(Ra * 0.45, Ta * 1.2), Va = w(Oa.Modelo);
if (Pa > 1.6 * Qa) {
var Wa = Math.min(0.08, Ra * 0.3);
Na.caixaR(Sa, 0, 0, 0, Pa, Wa, Qa, Math.min(0.01, Wa / 3), { k: 1 }); Na.caixa(k.ACRILICO, 0, -0.0, 0, Pa - 0.02, 0.002, Qa - 0.02);
[-1, 1].forEach(function (Xa) { Na.cil(k.PRETO, Xa * (Pa / 2 - 0.1), Wa, 0, 0.002, Ra - Wa - 0.02, { seg: 6 }); Na.cil(Oa.Estrutura, Xa * (Pa / 2 - 0.1), Ra - 0.02, 0, 0.04, 0.02, { seg: 14 }); });
return "centro";
}
Na.cil(Oa.Estrutura, 0, Ra - 0.025, 0, 0.06, 0.025, { seg: 18 }); Na.cil(k.PRETO, 0, Ua, 0, 0.002, Ra - 0.025 - Ua, { seg: 6 });
if (/globo|bola|esfer/.test(Va)) Na.elipsoide(s.VIDRO, 0, Ua / 2, 0, Pa / 2, Ua / 2, Qa / 2, { seg: 24 });
else if (/cone|funil/.test(Va)) sa(Na, Sa, 0, Ta, 0.03, Ua, 28);
else Na.torno(Sa, 0, 0, 0, [[Ta, 0], [Ta * 0.96, Ua * 0.35], [Ta * 0.75, Ua * 0.75], [Ta * 0.3, Ua * 0.98], [0, Ua], [0, Ua - 0.003], [Ta * 0.3 - 0.004, Ua * 0.98 - 0.003], [Ta * 0.75 - 0.004, Ua * 0.75 - 0.003], [Ta * 0.96 - 0.004, Ua * 0.35], [Ta - 0.004, 0.0]], { seg: 28 });
Na.elipsoide(k.ACRILICO, 0, Math.min(0.06, Ua * 0.4), 0, 0.03, 0.04, 0.03, { seg: 10 });
return "centro";
};
P.abajur = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Pa / 2, Ta = Qa / Pa, Ua = Ra * 0.45;
Na.torno(Oa.Estrutura, 0, 0, 0, [[Sa * 0.45, 0], [Sa * 0.5, Ua * 0.3], [Sa * 0.38, Ua * 0.8], [0.012, Ua]], { seg: 22, ez: Ta });
Na.cil(k.CROMO, 0, Ua, 0, 0.006, Ra * 0.2, { seg: 6 });
sa(Na, Oa.Acabamento, Ra - Ra * 0.38, Sa, Sa * 0.7, Ra * 0.38, 28, Ta);
return "centro";
};
P.plafon = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Estrutura, Ta = w(Oa.Modelo), Ua;
if (/trilho/.test(Ta) && Pa > 0.3) {
var Va = Math.min(0.03, Ra * 0.45), Wa = p(Math.round(Pa / 0.3), 2, 6);
Na.caixa(Sa, 0, Ra - Va, 0, Pa, Va, Math.min(Qa, 0.035));
for (Ua = 0; Ua < Wa; Ua++) {
var Xa = -Pa / 2 + Pa * (Ua + 0.5) / Wa;
if (Ra > 0.1) { Na.cil(Sa, Xa, Ra - Va - 0.04, 0, 0.012, 0.04, { seg: 8 }); Na.cil(Sa, Xa, 0, 0, Math.min(0.03, Qa / 2 - 0.002), Ra - Va - 0.04, { seg: 14 }); }
else Na.cilH(Sa, Xa, (Ra - Va) / 2 + 0.0005, 0, Math.max(0.004, (Ra - Va) / 2), Math.min(0.08, Qa), "z", { seg: 12 });
}
return "centro";
}
if (/spot/.test(Ta) || Pa < 0.2) { Na.cil(Sa, 0, Ra - Math.min(0.015, Ra * 0.2), 0, Math.min(Pa, Qa) / 2, Math.min(0.015, Ra * 0.2), { seg: 20 }); Na.cil(Sa, 0, 0, 0, Math.min(Pa, Qa) / 2 * 0.7, Ra - Math.min(0.015, Ra * 0.2), { seg: 18 }); return "centro"; }
if (Math.abs(Pa - Qa) > 0.1) { Na.caixaR(Sa, 0, 0, 0, Pa, Ra, Qa, Math.min(0.01, Ra / 3), { k: 1 }); Na.caixa(k.ACRILICO, 0, -0.0, 0, Pa - 0.02, 0.002, Qa - 0.02); return "centro"; }
Na.cil(Sa, 0, Ra * 0.5, 0, Pa / 2, Ra * 0.5, { seg: 36 });
Na.torno(k.ACRILICO, 0, 0, 0, [[Pa / 2 - 0.01, Ra * 0.5], [Pa / 2 * 0.8, Ra * 0.15], [0, 0]], { seg: 36 });
return "centro";
};
P.cortina = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Acabamento;
if (T(Oa, /persiana|rolo|romana|blackout rolo/)) {
var Ta = Math.min(0.09, Ra * 0.05);
Na.caixaR(k.LACA, 0, Ra - Ta, Qa / 2, Pa, Ta, Qa, 0.004, { k: 1 }); Na.cilH(k.PRETO, 0, Ra - Ta / 2, Qa * 0.5, Math.min(0.025, Ta / 2 - 0.004), Pa - 0.04, "x", { seg: 12 });
Na.caixa(Sa, 0, 0.03, Qa * 0.6, Pa - 0.03, Ra - Ta - 0.03, 0.003); Na.caixaR(k.PRETO, 0, 0.0, Qa * 0.6, Pa - 0.03, 0.03, Math.min(0.016, Qa * 0.3), 0.006, { k: 1 });
return "";
}
var Ua = Math.min(0.012, Qa * 0.15);
Na.cilH(Oa.Estrutura, 0, Ra - 0.02, Qa * 0.5, Ua, Pa - 0.02, "x", { seg: 10 });
[-1, 1].forEach(function (ab) { Na.cil(Oa.Estrutura, ab * (Pa / 2 - 0.01), Ra - 0.02, Qa * 0.5, Ua * 1.6, 0.02, { seg: 10, rotZ: 90, centro: true }); Na.caixa(Oa.Estrutura, ab * (Pa / 2 - 0.1), Ra - 0.04, Qa * 0.25, 0.015, 0.03, Qa * 0.5); });
var Va = p(Math.round(Pa / 0.11), 6, 40), Wa = Math.max(0.005, Qa * 0.45 - 0.005), Xa = [], Ya = [], Za;
for (Za = 0; Za <= Va * 4; Za++) { var _a = -Pa / 2 + 0.02 + (Pa - 0.04) * Za / (Va * 4), $a = Qa * 0.5 + Math.sin(Za / 4 * Math.PI * 2) * Wa; Xa.push([_a, $a + 0.004]); Ya.push([_a, $a - 0.004]); }
Na.prisma(Sa, 0, 0.01, 0, Xa.concat(Ya.reverse()), Ra - 0.05);
return "";
};
P.espelho = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Estrutura, Ta = w(Oa.Modelo), Ua = Math.max(0.006, Qa);
if (/redond|oval|organic|circ/.test(Ta)) {
Na.prisma(Sa, 0, Ra / 2, 0, c.contornoElipse(Pa / 2, Ra / 2, 48), Ua * 0.7, { rotX: 90 });
Na.prisma(k.ESPELHO, 0, Ra / 2, 0, c.contornoElipse(Pa / 2 - 0.018, Ra / 2 - 0.018, 48), Ua, { rotX: 90 });
} else {
Na.caixa(Sa, 0, 0, Ua * 0.35, Pa, Ra, Ua * 0.7);
Na.caixa(k.ESPELHO, 0, 0.02, Ua * 0.7 + 0.0015, Pa - 0.04, Ra - 0.04, 0.003);
}
return "";
};
P.vaso = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Oa.Acabamento, Ta = Math.min(Pa, Qa) / 2, Ua = T(Oa, /planta|artificial|folha|arvore|costela|samambaia|ficus|oliveira/), Va = Ua ? Ra * 0.4 : Ra;
Na.torno(Sa, 0, 0, 0, [[Ta * 0.6, 0], [Ta * 0.95, Va * 0.35], [Ta, Va * 0.6], [Ta * 0.7, Va * 0.92], [Ta * 0.72, Va], [Ta * 0.66, Va], [Ta * 0.64, Va * 0.92]], { seg: 24 });
if (Ua) {
Na.cil(k.TERRA, 0, Va * 0.9, 0, Ta * 0.62, Va * 0.06, { seg: 18 });
var Wa = c.sorteio(9), Xa = 14;
for (var Ya = 0; Ya < Xa; Ya++) Na.lamina(Ya % 3 ? "folha verde" : "folha verde escura", Math.cos(Ya * 2.4) * 0.01, Va * 0.95, Math.sin(Ya * 2.4) * 0.01, (Ra - Va) * (0.95 + Wa() * 0.15), Ta * 0.45, { rotY: Ya * 360 / Xa + Wa() * 15, inclina: 80 + Wa() * 8, curva: 25 + Wa() * 20, seg: 6 });
}
return "centro";
};
P.quadro = function (Na, Oa) {
var Pa = Q(Oa), Qa = R(Oa), Ra = S(Oa), Sa = Math.max(0.02, Qa), Ta = Oa.Estrutura;
Na.caixa(Ta, 0, 0, Sa / 2, Pa, Ra, Sa);
Na.caixa("laca branca", 0, 0.03, Sa + 0.0005, Pa - 0.06, Ra - 0.06, 0.002);
var Ua = [Oa.Acabamento, "tecido terracota", "tecido azul", "tecido bege"], Va = c.sorteio(Math.round(Pa * 100 + Ra * 10));
for (var Wa = 0; Wa < 3; Wa++) Na.caixa(Ua[Wa % Ua.length], -Pa / 4 + Va() * Pa / 2 * 0.5, 0.08 + Va() * Ra * 0.4, Sa + 0.0015, (Pa - 0.2) * (0.25 + Va() * 0.3), (Ra - 0.2) * (0.2 + Va() * 0.35), 0.001);
return "";
};
P.tapete = function (Na, Oa) {
J(Na, "ra-mob-tapete", { Formato: T(Oa, /redond/) ? "redondo" : "retangular", Largura: Q(Oa), Profundidade: R(Oa), Espessura: Math.max(0.0005, S(Oa) - 0.0015), Miolo: Oa.Acabamento, Borda: Oa.Detalhe });
return "centro";
};
var ta = {
"sofa-2-lugares": ["sofa", "Sofá 2 lugares", "tec", 2], "sofa-3-lugares": ["sofa", "Sofá 3 lugares", "tec", 3], "sofa-retratil-reclinavel": ["retratil", "Sofá retrátil e reclinável", "tec"],
"sofa-canto-chaise": ["chaise", "Sofá de canto ou com chaise", "tec"], "sofa-espera-longarina": ["longarina", "Longarina de espera", "tec"], "poltrona": ["poltrona", "Poltrona", "tec"],
"poltrona-externa-espreguicadeira": ["espreguicadeira", "Espreguiçadeira e poltrona externa", "tec"], "puff-banco": ["puff", "Puff e banco estofado", "tec"],
"cadeira-jantar": ["cadeira", "Cadeira de jantar", "tec"], "cadeira-escritorio-giratoria": ["giratoria", "Cadeira de escritório giratória", "tec"], "cadeira-visitante-fixa": ["visitante", "Cadeira de visitante (fixa)", "tec"],
"banqueta-bancada": ["banqueta", "Banqueta de bancada", "tec"], "mesa-cadeira-varanda-gourmet": ["varanda", "Mesa e cadeira de varanda / gourmet", "tampo"],
"mesa-centro": ["mesaCentro", "Mesa de centro", "tampo"], "mesa-lateral": ["mesaLateral", "Mesa lateral", "tampo"],
"mesa-jantar-4": ["mesaJantar", "Mesa de jantar 4 lugares", "tampo"], "mesa-jantar-6": ["mesaJantar", "Mesa de jantar 6 lugares", "tampo"], "mesa-jantar-8": ["mesaJantar", "Mesa de jantar 8 lugares", "tampo"],
"mesa-reuniao-4-lugares": ["mesaReuniao", "Mesa de reunião 4 lugares", "tampo"], "mesa-reuniao-6-lugares": ["mesaReuniao", "Mesa de reunião 6 lugares", "tampo"],
"mesa-reuniao-8-lugares": ["mesaReuniao", "Mesa de reunião 8 lugares", "tampo"], "mesa-reuniao-10-lugares": ["mesaReuniao", "Mesa de reunião 10 lugares", "tampo"],
"escrivaninha-home-office": ["escrivaninha", "Escrivaninha / home office", "tampo"], "mesa-escritorio-reta-L": ["escrivaninha", "Mesa de escritório (reta ou em L)", "tampo"],
"balcao-recepcao": ["recepcao", "Balcão de recepção", "mad"], "maca-consultorio-mesa-clinica": ["maca", "Maca de consultório", "tec"],
"rack-painel-tv": ["rack", "Rack e painel de TV", "mad"], "aparador": ["aparador", "Aparador", "mad"], "buffet-bar": ["buffet", "Buffet e bar", "mad"], "criado-mudo": ["criado", "Criado-mudo", "mad"],
"cabeceira-painel": ["cabeceira", "Cabeceira e painel de cama", "tec"], "guarda-roupa-pronto": ["guardaRoupa", "Guarda-roupa", "mad"], "comoda-sapateira": ["comoda", "Cômoda e sapateira", "mad"],
"estante-livros": ["estante", "Estante de livros", "mad"], "estante-industrial-metal": ["estanteMetal", "Estante industrial (metal)", "mad"], "nicho-prateleira-modular": ["nicho", "Nicho e prateleira", "mad"],
"gaveteiro-arquivo": ["gaveteiro", "Gaveteiro e arquivo", "mad"], "armario-baixo-escritorio": ["armario", "Armário de escritório", "mad"], "vitrine-expositor-loja": ["vitrine", "Vitrine e expositor", "mad"],
"cabideiro-hall-banco-hall": ["cabideiro", "Cabideiro e banco de hall", "mad"], "tanque-lavanderia-gabinete": ["tanque", "Tanque com gabinete", "mad"],
"cama-casal": ["cama", "Cama de casal", "tec"], "cama-queen": ["cama", "Cama queen", "tec"], "cama-king": ["cama", "Cama king", "tec"], "cama-solteiro": ["cama", "Cama de solteiro", "tec"],
"beliche-cama-infantil": ["beliche", "Beliche e cama infantil", "mad"], "colchao": ["colchao", "Colchão", "tec"],
"geladeira": ["geladeira", "Geladeira", "eletro"], "fogao-cooktop": ["fogao", "Fogão e cooktop", "eletro"], "forno-embutir-micro-ondas": ["forno", "Forno de embutir e micro-ondas", "eletro"],
"lava-loucas": ["lavaLoucas", "Lava-louças", "eletro"], "coifa-depurador": ["coifa", "Coifa e depurador", "eletro"], "lava-seca-maquina": ["lavadora", "Lava e seca", "eletro"],
"tv": ["tv", "TV", "eletro"], "ar-condicionado-split": ["arCond", "Ar-condicionado split (evaporadora)", "eletro"],
"luminaria-piso": ["lumPiso", "Luminária de piso", "lum"], "luminaria-pendente": ["pendente", "Luminária pendente", "lum"], "abajur-mesa": ["abajur", "Abajur", "lum"],
"plafon-spot-trilho": ["plafon", "Plafon, spot e trilho", "lum"], "cortina-persiana": ["cortina", "Cortina e persiana", "tec"], "espelho-decorativo": ["espelho", "Espelho decorativo", "mad"],
"vaso-planta-decorativa": ["vaso", "Vaso e planta decorativa", "louca"], "quadro-painel-decorativo": ["quadro", "Quadro e painel decorativo", "tec"], "tapete": ["tapete", "Tapete", "tec"]
};
var ua = { sofa: 0.5, chaise: 1, retratil: 1, poltrona: 0.5, longarina: 1, puff: 0, cadeira: 0.5, giratoria: 0.5, visitante: 0.5, banqueta: 0.5, varanda: 0.5,
mesaCentro: 1, mesaLateral: 0.5, mesaJantar: 2, mesaReuniao: 3, escrivaninha: 2, recepcao: 4, maca: 1, rack: 3, aparador: 2, buffet: 3, criado: 1.5, cabeceira: 2,
guardaRoupa: 6, comoda: 3, estante: 3, estanteMetal: 2, nicho: 1, gaveteiro: 1.5, armario: 3, vitrine: 3, cabideiro: 1, tanque: 2, cama: 2, beliche: 4, colchao: 0,
geladeira: 0, lavadora: 0, fogao: 0, forno: 1, lavaLoucas: 1, coifa: 2, tv: 1, arCond: 0, lumPiso: 0, pendente: 0, abajur: 0, plafon: 0, cortina: 1, espelho: 1, vaso: 0, quadro: 0.5, tapete: 0, espreguicadeira: 0 };
function va(Na) {
if (/geladeira|fogao|forno|lava-loucas|coifa|tanque/.test(Na)) return "cozinha";
if (/lava-seca|tv|ar-condicionado/.test(Na)) return "equipamento";
if (/luminaria|abajur|plafon/.test(Na)) return "luminaria";
if (/varanda|espreguicadeira/.test(Na)) return "lazer";
return "mobiliario";
}
function wa(Na, Oa, Pa) {
var Qa = x(Pa), Ra = A(Pa), Sa = {};
if (Oa === "tec") { Sa.Acabamento = Na === "cortina-persiana" ? C(Ra, s.LINHO) : B(Pa); Sa.Estrutura = F(Pa); Sa.Detalhe = /cabeceira|cama/.test(Na) ? D(Pa, s.MDF_NOG) : (Sa.Acabamento === "tecido terracota" ? "tecido bege" : "tecido terracota"); if (/cama/.test(Na)) { Sa.Acabamento = B(Pa); Sa.Detalhe = B(Pa); } }
else if (Oa === "mad") { Sa.Acabamento = D(Pa); Sa.Estrutura = E(Pa); Sa.Detalhe = /bicolor|com tampo|tampo/.test(Qa) ? G(Pa, D(Pa, s.MDF_FREI)) : Sa.Acabamento; if (/guarda-roupa/.test(Na)) Sa.Detalhe = /branc/.test(Qa) ? s.MDF_BR : Sa.Acabamento; }
else if (Oa === "tampo") { Sa.Acabamento = G(Pa); Sa.Estrutura = /madeira|eucalipto|tauari|pinus/.test(w(Pa.m)) && !/(pes?|estrutura|base) (de |em )?(metal|aco|ferro)/.test(Qa) ? D(Pa, k.ESC) : E(Pa); Sa.Detalhe = G(Pa, s.MDF_FREI); }
else if (Oa === "eletro") { Sa.Acabamento = /pret|black|grafite/.test(Qa) && !/inox/.test(w(Pa.n)) ? (/vidro/.test(Qa) ? k.FUME : k.GRAFITE) : (/branc|white/.test(Qa) && !/inox/.test(w(Pa.n)) ? k.LACA : k.INOX); Sa.Estrutura = k.PRETO; Sa.Detalhe = k.PRETO; }
else if (Oa === "lum") { Sa.Acabamento = /vidro|cristal|acrilic/.test(Qa) ? s.VIDRO : (/palha|rattan|vime|bambu|fibra natural/.test(Qa) ? s.RATTAN : (/tecido|linho|cupula/.test(Qa) ? C(Ra, s.LINHO) : E(Pa))); Sa.Estrutura = E(Pa); Sa.Detalhe = k.PRETO; }
else { Sa.Acabamento = /ceramica|terracota/.test(Qa) ? k.CERAMICA : (/concreto|cimento/.test(Qa) ? s.CONCRETO : (/vidro/.test(Qa) ? s.VIDRO : (/metal|aco/.test(Qa) ? E(Pa) : "louça branca"))); Sa.Estrutura = k.PRETO; Sa.Detalhe = k.PRETO; }
if (Na === "espelho-decorativo" || Na === "quadro-painel-decorativo") { Sa.Estrutura = /madeira|mdf|freijo|carvalho|nogueira/.test(Qa) ? D(Pa) : E(Pa); if (Na === "quadro-painel-decorativo") Sa.Acabamento = C(Ra, "tecido verde"); }
if (Na === "vaso-planta-decorativa" && /planta|artificial/.test(Qa) && Sa.Acabamento === "louça branca") Sa.Acabamento = k.CERAMICA;
return Sa;
}
function xa(Na, Oa) {
var Pa = w(Oa.n), Qa = x(Oa), Ra = [];
[/redond/, /oval/, /organic/, /quadrad/, /retangul/, /pedestal|tulipa|saarinen/, /cavalete|trapezio/, /correr/, /abrir/, /espelh/, /esquerd/, /direit/, /\bl\b|em l\b|canto/, /bau/, /banco/,
/sapateir/, /gaveta/, /ripad|friso/, /palito/, /adega|bar\b|garraf/, /cooktop/, /inducao/, /vitro/, /micro/, /depurador/, /side/, /french/, /inverse|bottom freezer/, /superior|tanquinho/,
/persiana|rolo|romana/, /arco/, /globo|bola|esfer/, /cone|funil/, /trilho/, /spot/, /planta|artificial/, /\bcadeira|\bpoltrona/, /treno/, /3 pes|tripe/].forEach(function (Ua) { var Va = Ua.exec(Pa); if (Va) Ra.push(Va[0]); });
var Sa = /(\d)\s*(bocas|queimadores|zonas)/.exec(Qa); if (Sa) Ra.push(Sa[0]);
var Ta = /(\d+)\s*portas?/.exec(Pa); if (Ta) Ra.push(Ta[0]);
if (Na === "cadeira-jantar") Ra.push(/concha|polipropileno|eames|charles|tulip|eiffel/.test(Qa) ? "concha" : (/palha|rattan|tela|junco/.test(Qa) ? "palha" : (/estofad|tecido|linho|veludo|couro|boucle/.test(Qa) ? "estofada" : "madeira")));
if (Na === "fogao-cooktop" && !/cooktop/.test(Pa) && /cooktop/.test(Qa)) Ra.push("cooktop");
return Ra.join(" ");
}
function ya(Na) { return String(Math.round(Na * 1000) / 10).replace(".", ","); }
function za(Na) { var Oa = (Math.round(Na * 100) / 100).toFixed(2).split("."); return "R$ " + Oa[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "," + Oa[1]; }
var Aa = { contemporaneo: "contemporâneo", moderno: "moderno", industrial: "industrial", escandinavo: "escandinavo", minimalista: "minimalista", classico: "clássico", rustico: "rústico", boho: "boho", retro: "retrô" };
function Ba(Na) { return Na.pt === "provisorio-maior-da-categoria" || /^\s*provis/i.test(String(Na.pf || "")); }
function Ca(Na) {
if (!Ba(Na)) return "";
var Oa = /\(([^)]*)\)/.exec(String(Na.pf || "")), Pa = Oa ? Oa[1] : "";
if (/sob consulta/i.test(Pa)) return "fabricante " + Pa + ", sem preço público; valor = o maior preço de varejo lido da categoria";
return "peça sem preço público; valor = o maior preço lido na categoria" + (Pa ? " (" + Pa + ")" : "");
}
var Da = {}, Ea = {};
e.pecas.forEach(function (Na) { (Da[Na.c] = Da[Na.c] || []).push(Na); Ea[Na.id] = Na; });
var Fa = [];
e.categorias.forEach(function (Na) {
var Oa = ta[Na], Pa = (Da[Na] || []).slice();
if (!Oa || !Pa.length) return;
Pa.sort(function (hb, ib) { return hb.L - ib.L || hb.pr - ib.pr; });
var Qa = Oa[0], Ra = P[Qa], Sa = Oa[2], Ta = Pa[0], Ua = wa(Na, Sa, Ta);
var Va = "Medida da ficha do fabricante (tipo)";
var Wa = [
l("Largura", "comprimento", Ta.L, "Dimensões", Va + " — ao longo da parede (X)."), l("Profundidade", "comprimento", Ta.P, "Dimensões", Va + " — da parede para a frente (Z)."),
l("Altura", "comprimento", Ta.A, "Dimensões", Va + " — do piso ao topo."), l("Assento", "comprimento", 0, "Dimensões", "Altura do assento (ficha); 0 = a usual da categoria"),
l("Espessura_tampo", "comprimento", 0, "Dimensões", "Espessura do tampo (ficha); 0 = a usual"), l("Altura_colchao", "comprimento", 0, "Dimensões", "Altura do colchão (cama completa); 0 = 26 cm"),
l("Lugares", "inteiro", Oa[3] || 0, "Construção", "Lugares (sofá)"), l("Modelo", "texto", "", "Construção", "Variante lida do nome comercial (redonda, de correr, cooktop, 5 bocas, palha…)"),
l("Acabamento", "material", Ua.Acabamento, "Materiais", "Estofado, corpo, tampo ou cúpula (o principal da peça)"), l("Estrutura", "material", Ua.Estrutura, "Materiais", "Pés, base, estrutura ou moldura"),
l("Detalhe", "material", Ua.Detalhe, "Materiais", "Frente, tampo, almofada ou puxador"),
l("Preco_unitario", "numero", Ta.pr, "Catálogo e preço", "R$ por unidade, SEM BDI — só o fornecimento da peça (montagem e frete são outra linha)"),
l("Fonte_preco", "texto", Ta.pf, "Catálogo e preço", "De onde veio o preço (varejo à vista com o site e a data, ou provisório = o maior da categoria)"),
l("Data_preco", "texto", Ta.pd, "Catálogo e preço", "Data da consulta do preço (AAAA-MM-DD)"), l("Composicao_id", "texto", Ta.pc || "", "Catálogo e preço", "Composição (SINAPI ou própria PROP-…); vazio = peça de varejo"),
l("Fabricante", "texto", Ta.f || "", "Catálogo e preço"), l("Estilo", "texto", "", "Catálogo e preço", "Estilos da peça (classificação da pesquisa, não da ficha)"),
l("Url_ficha", "texto", Ta.u || "", "Catálogo e preço", "Ficha do fabricante/loja de onde vieram as medidas"), l("Medida_conferir", "texto", "", "Catálogo e preço", "Medida que a ficha não trouxe (veio da mediana da categoria) — conferir no produto comprado"),
l("Peca_catalogo", "texto", Ta.id, "Catálogo e preço", "Identificador da peça no catálogo da pesquisa"),
l("Linha", "texto", Ta.li || "", "Catálogo e preço", "Linha/coleção do fabricante"), l("Alto_padrao", "simnao", !!Ta.ap, "Catálogo e preço", "Peça de linha de alto padrão (especificação de arquiteto)"),
l("Horas_montagem", "numero", ua[Qa] || 0, "Catálogo e preço", "Montagem e frete da peça pronta (marceneiro, h) — PROVISÓRIO RA, a medir; 0 = chega pronta"),
l("Preco_provisorio", "simnao", Ba(Ta), "Catálogo e preço", "Sim = o preço é PROVISÓRIO (o maior da categoria) — cotar com o fornecedor antes de fechar"),
l("Motivo_preco", "texto", Ca(Ta), "Catálogo e preço", "Por que o preço é provisório")
];
var Xa = /^(sofa|chaise|retratil|poltrona|longarina|puff)$/.test(Qa), Ya = ka.test(Qa), Za = Qa === "cama", _a = Qa === "colchao", $a = Qa === "beliche", ab = Xa ? U(Na, Ta) : (Ya ? (Qa === "giratoria" ? W : V)(Na, Ta) : (Za ? Z(Na, Ta) : null));
if (Qa === "giratoria") Wa = Wa.concat([
l("Forma", "texto", ab.Forma, "Construção", "tela, estofada, lamina ou concha (o encosto)"), l("Estilo_braco", "texto", ab.Estilo_braco, "Construção", "T, arco ou nenhum"), l("Apoio_cabeca", "simnao", ab.Apoio_cabeca, "Construção", "Apoio de cabeça acima do encosto"), l("Costura", "texto", "", "Construção", "vivo, pesponto ou simples; em branco = a usual do revestimento"),
l("Materiais_ficha", "texto", ab.Materiais_ficha, "Propriedades físicas", "Base, encosto e revestimento, como escritos na ficha do fabricante"), l("Forma_conferir", "texto", ab.Forma_conferir, "Catálogo e preço", "O que a ficha não diz da forma (o desenho usou o comum da categoria) — conferir na foto do produto")]);
else if (Ya) Wa = Wa.concat([
l("Forma", "texto", ab.Forma, "Construção", "quadro, balaustre, envolvente, casca, concha, tubo, balanco ou moldada"), l("Estilo_encosto", "texto", ab.Estilo_encosto, "Construção", "ripas, palha, estofado, lamina, chapa ou tela (quadro, tubo e balanco)"),
l("Estilo_pe", "texto", ab.Estilo_pe, "Construção", "reto, palito, treno, tubo ou estrela (envolvente, casca e concha)"), l("Assento_de", "texto", ab.Assento_de, "Construção", "estofado ou madeira"), l("Costura", "texto", "", "Construção", "vivo, pesponto ou simples; em branco = a usual do revestimento"),
l("Materiais_ficha", "texto", ab.Materiais_ficha, "Propriedades físicas", "Madeira, espuma (D = densidade em kg/m³) e tecido, como escritos na ficha do fabricante"), l("Forma_conferir", "texto", ab.Forma_conferir, "Catálogo e preço", "O que a ficha não diz da forma (o desenho usou o comum da categoria) — conferir na foto do produto")]);
var bb = { banqueta: [ba, ca], cabeceira: [da, ea], maca: [fa, ga], espreguicadeira: [ha, ia] }[Qa];
if (bb) { ab = bb[0](Ta); Wa = Wa.concat({
banqueta: [l("Forma", "texto", ab.Forma, "Construção", "quadro, tubo, balaustre, concha, moldada (com encosto), redonda ou banco (sem encosto)"), l("Estilo_encosto", "texto", ab.Estilo_encosto, "Construção", "ripas, palha, estofado, lamina, chapa ou tela (quadro e tubo)"), l("Estilo_pe", "texto", ab.Estilo_pe, "Construção", "palito, tubo ou torneado; em branco = o comum da forma"), l("Assento_de", "texto", ab.Assento_de, "Construção", "estofado, madeira ou sela"), l("Diametro_assento", "comprimento", ab.Diametro_assento, "Dimensões", "Do assento redondo; 0 = a largura da peça")],
cabeceira: [l("Forma", "texto", ab.Forma, "Construção", "estofada, palha, ripas, tiras, moldura, chapeu ou criados"), l("Estilo_cabeceira", "texto", ab.Estilo_cabeceira, "Construção", "lisa, canelada, botone ou capitone (estofada)")],
maca: [l("Forma", "texto", ab.Forma, "Construção", "tubo, estofada ou dobravel"), l("Estilo_lateral", "texto", ab.Estilo_lateral, "Construção", "lisa, botone ou capitone (estofada)"), l("Com_gaveta", "simnao", ab.Com_gaveta, "Construção", "Gaveta sob o leito")],
espreguicadeira: [l("Forma", "texto", ab.Forma, "Construção", "colchonete, corda, tela, ripas ou poltrona"), l("Quadro_de", "texto", ab.Quadro_de, "Construção", "aluminio ou madeira"), l("Almofada_encosto", "simnao", ab.Almofada_encosto, "Construção", "Almofada solta no encosto (poltrona)")]
}[Qa], [l("Costura", "texto", "", "Construção", "vivo, pesponto ou simples; em branco = a usual do revestimento"), l("Materiais_ficha", "texto", ab.Materiais_ficha, "Propriedades físicas", "Estrutura, espuma (D = densidade em kg/m³) e revestimento, como escritos na ficha do fabricante"), l("Forma_conferir", "texto", ab.Forma_conferir, "Catálogo e preço", "O que a ficha não diz da forma (o desenho usou o comum da categoria) — conferir na foto do produto")]); }
if (Za) Wa = Wa.filter(function (hb) { return hb.nome !== "Altura_colchao"; }).concat([
l("Altura_colchao", "comprimento", 0, "Dimensões", "0 = 26 cm, ou o que a altura da ficha deixar"), l("Largura_colchao", "comprimento", ab.Largura_colchao, "Dimensões", "Colchão que a cama recebe (ficha ou medida comum da categoria)"), l("Comprimento_colchao", "comprimento", ab.Comprimento_colchao, "Dimensões"), l("Altura_base", "comprimento", ab.Altura_base, "Dimensões", "Do piso ao apoio do colchão, em cama com cabeceira; 0 = 30 cm"),
l("Forma", "texto", ab.Forma, "Construção", "box, estofada, metal, plataforma ou madeira"), l("Estilo_cabeceira", "texto", ab.Estilo_cabeceira, "Construção", "lisa, canelada, botone ou capitone (estofada); ripas, painel, espinha ou balaustre (madeira); tubo (metal)"), l("Pe_da_cama", "texto", "reto", "Construção", "reto (pé quadrado na quina) ou recuado (quadro de prancha, pé que afina para baixo); só na cama de madeira"), l("Abas", "simnao", false, "Construção", "Abas laterais na cabeceira estofada"), l("Gavetas_laterais", "simnao", ab.Gavetas_laterais, "Construção", "Gavetas na base"), l("Com_bau", "simnao", ab.Com_bau, "Construção", "Baú: o tampo levanta pela cabeceira em pistões a gás (box e plataforma)", "instancia"), l("Com_colchao", "simnao", ab.Com_colchao, "Construção", "O colchão faz parte do produto e da altura da ficha"),
l("Travesseiros", "inteiro", ab.Travesseiros, "Construção", "0 a 4"), l("Roupa_de_cama", "texto", "auto", "Construção", "auto (só na cama com cabeceira), sim ou nao. No box a roupa cai por fora e passa da medida da ficha", "instancia"), l("Costura", "texto", "", "Construção", "vivo, pesponto ou simples; em branco = a usual do revestimento"), l("Roupa", "material", "roupa de cama", "Materiais", "Lençol e fronhas"), l("Edredom", "material", "manta cinza", "Materiais"),
l("Materiais_ficha", "texto", ab.Materiais_ficha, "Propriedades físicas", "Madeira, espuma (D = densidade em kg/m³), molas e tecido, como escritos na ficha do fabricante"), l("Forma_conferir", "texto", ab.Forma_conferir, "Catálogo e preço", "O que a ficha não diz da forma (o desenho usou o comum da categoria) — conferir na foto do produto")]);
if ($a) Wa = Wa.concat([l("Forma", "texto", _(Ta).Forma, "Construção", "beliche, bicama ou infantil"), l("Quadro_de_aco", "simnao", _(Ta).Quadro_de_aco, "Construção", "Quadro de tubo de aço; não = madeira"), l("Costura", "texto", "", "Construção", "vivo, pesponto ou simples; em branco = a usual do revestimento"),
l("Materiais_ficha", "texto", Ta.m || "", "Propriedades físicas", "Madeira, aço e acabamento, como escritos na ficha do fabricante"), l("Forma_conferir", "texto", _(Ta).Forma_conferir, "Catálogo e preço", "O que a ficha não diz da forma — conferir na foto do produto")]);
if (_a) Wa = Wa.concat([l("Pillow_top", "simnao", /pillow/.test(w(Ta.n + Ta.m)), "Construção", "Camada de conforto costurada sobre o corpo"), l("Costura", "texto", "", "Construção", "vivo, pesponto ou simples; em branco = a usual do revestimento"),
l("Materiais_ficha", "texto", Ta.m || "", "Propriedades físicas", "Molas, espuma (D = densidade em kg/m³) e tecido, como escritos na ficha do fabricante"), l("Forma_conferir", "texto", "", "Catálogo e preço", "O que a ficha não diz da forma — conferir na foto do produto")]);
if (Xa) Wa = Wa.concat([
l("Forma", "texto", ab.Forma, "Construção", { poltrona: "estofada, escandinava, corda, giratoria, clube, moldada, lounge ou borboleta", puff: "quadrado, redondo, bau, ripado ou tabua", longarina: "estofada, concha ou inox" }[Qa] || "em branco = a comum; \"com puff\" = o puff faz parte da medida"),
l("Estilo_braco", "texto", ab.Estilo_braco, "Construção", "reto, fino, rolo, madeira ou corda (em branco = reto)"), l("Estilo_pe", "texto", ab.Estilo_pe, "Construção", "conico, palito, rodape, treno ou bloco (em branco = conico)"),
l("Estilo_encosto", "texto", ab.Estilo_encosto, "Construção", "solto, fixo, botone, capitone ou canelado (em branco = solto)"), l("Costura", "texto", "", "Construção", "vivo, pesponto ou simples; em branco = a usual do revestimento (couro: pesponto; tecido: vivo)"),
l("Largura_braco", "comprimento", 0, "Dimensões", "Largura do braço; 0 = proporcional à largura (a ficha não traz)"), l("Altura_braco", "comprimento", ab.Altura_braco, "Dimensões", "Do piso ao topo do braço (ficha); 0 = automática"), l("Vao_pes", "comprimento", ab.Vao_pes, "Dimensões", "Vão livre sob a peça (ficha); 0 = automático"),
l("Lado_chaise", "texto", "", "Construção", "direita ou esquerda (vista de frente); em branco = direita", "instancia"),
l("Materiais_ficha", "texto", ab.Materiais_ficha, "Propriedades físicas", "Madeira, espuma (D = densidade em kg/m³), molas e composição do tecido, como escritos na ficha do fabricante"),
l("Forma_conferir", "texto", ab.Forma_conferir, "Catálogo e preço", "O que a ficha não diz da forma (o desenho usou o comum da categoria) — conferir na foto do produto")]);
if (Xa && Qa !== "chaise") Wa = Wa.filter(function (hb) { return hb.nome !== "Lado_chaise"; });
Wa.forEach(function (hb) { if (hb.tipoDado === "material") hb.escopo = "instancia"; });
var cb = Pa.map(function (hb) {
var ib = wa(Na, Sa, hb), jb = hb.x || {}, kb = { Largura: hb.L, Profundidade: hb.P, Altura: hb.A, Acabamento: ib.Acabamento, Estrutura: ib.Estrutura, Detalhe: ib.Detalhe, Modelo: xa(Na, hb),
Preco_unitario: hb.pr, Fonte_preco: hb.pf, Data_preco: hb.pd, Composicao_id: hb.pc || "", Fabricante: hb.f || "", Estilo: (hb.e || []).map(function (xb) { return Aa[xb] || xb; }).join(", "),
Url_ficha: hb.u || "", Linha: hb.li || "", Alto_padrao: !!hb.ap, Medida_conferir: hb.sem ? hb.sem.map(function (xb) { return { L: "largura", P: "profundidade", A: "altura" }[xb]; }).join(", ") + " pela faixa da categoria" : "", Peca_catalogo: hb.id,
Preco_provisorio: Ba(hb), Motivo_preco: Ca(hb) };
if (Xa) { var lb = U(Na, hb); Object.keys(lb).forEach(function (xb) { kb[xb] = lb[xb]; }); var mb = ja(hb, lb, ib.Estrutura); kb.Estrutura = mb; var nb = /(\d)\s*lugares/.exec(w(hb.n)); if (Qa === "longarina" && nb && !kb.Lugares) kb.Lugares = +nb[1]; if (lb.Forma === "moldada") kb.Acabamento = mb; if (/azul marinho/.test(w(hb.n)) && !/azul/.test(kb.Acabamento)) kb.Acabamento = "tecido azul"; }
if ($a) { var ob = _(hb), pb = $(hb, { Forma: ob.Quadro_de_aco ? "metal" : "madeira", Estilo_cabeceira: "ripas" }, ib); Object.keys(ob).forEach(function (xb) { kb[xb] = ob[xb]; }); Object.keys(pb).forEach(function (xb) { kb[xb] = pb[xb]; }); if (ob.Quadro_de_aco && /^branco/.test(w((hb.k || [])[0] || ""))) kb.Acabamento = kb.Detalhe = kb.Estrutura = s.MET_BR; kb.Materiais_ficha = hb.m || ""; }
if (_a) { kb.Pillow_top = /pillow/.test(w(hb.n + " " + hb.m)); kb.Detalhe = "colchao"; kb.Materiais_ficha = hb.m || ""; kb.Forma_conferir = "desenho do matelassê e da faixa lateral: a ficha não descreve, desenho comum da categoria"; if (!(hb.k || []).length) kb.Acabamento = "tecido cinza"; }
if (Za) { var qb = Z(Na, hb), rb = $(hb, qb, ib); Object.keys(qb).forEach(function (xb) { kb[xb] = qb[xb]; }); Object.keys(rb).forEach(function (xb) { kb[xb] = rb[xb]; }); }
if (Ya) { var sb = (Qa === "giratoria" ? W : V)(Na, hb), tb = (Qa === "giratoria" ? X : aa)(hb, sb, ib); Object.keys(sb).forEach(function (xb) { kb[xb] = sb[xb]; }); Object.keys(tb).forEach(function (xb) { kb[xb] = tb[xb]; }); }
if (bb) { var ub = bb[0](hb), vb = bb[1](hb, ub, ib); Object.keys(ub).forEach(function (xb) { kb[xb] = ub[xb]; }); Object.keys(vb).forEach(function (xb) { kb[xb] = vb[xb]; }); }
if (Qa === "chaise" && /esquerd/.test(w(kb.Modelo) + " " + w(hb.n))) kb.Lado_chaise = "esquerda";
if (jb.altura_assento) kb.Assento = jb.altura_assento;
if (jb.espessura_tampo) kb.Espessura_tampo = jb.espessura_tampo;
var wb = m(hb.id, hb.n + " — " + ya(hb.L) + " × " + ya(hb.P) + " × " + ya(hb.A) + " cm", kb, hb.u || "");
if (hb.pc) wb.codigo = hb.pc;
wb.preco = { valor: hb.pr, fonte: hb.pf, data: hb.pd, provisorio: hb.pt === "provisorio-maior-da-categoria" };
return wb;
});
var db = /retratil|rack|buffet|criado|guardaRoupa|comoda|gaveteiro|armario|aparador|tanque|geladeira|lavadora|fogao|forno|lavaLoucas|escrivaninha/.test(Qa);
var eb = "ra-cat-" + Na, fb = null;
var gb = n({
id: eb, nome: Oa[1], categoria: va(Na), moveis: db, semOrigem: true,
descricao: Oa[1] + " — família do catálogo de mobiliário RA: cada tipo é uma peça comercial com medida da ficha, acabamento, estilo e preço com fonte (" + Pa.length + " tipos). Geometria da categoria (" + Qa + ") dirigida por Largura × Profundidade × Altura.",
parametros: Wa, tipos: cb,
receita: Xa || Ya || Za || _a || $a || bb ? qa(Qa, Pa) : null,
gerar: Xa || Ya || Za || _a || $a || bb ? null : function (hb, ib) { var jb = Ra(hb, ib); I(hb, ib.Largura, ib.Profundidade, ib.Altura, jb === "centro"); },
simbolo: /^(sofa|retratil)$/.test(Qa) ? function (hb) { return f.simboloSofa({ Largura: hb.Largura, Profundidade: hb.Profundidade, Braco: o(hb.Largura_braco, 0) || p(hb.Largura * 0.085, 0.1, 0.24), Lugares: o(hb.Lugares, 0) || (hb.Largura < 1.7 ? 2 : 3), Estilo_braco: hb.Estilo_braco }, false); }
: Ya ? (Qa === "giratoria" ? g.simboloGiratoria : g.simbolo) : _a ? function (hb) { return h.simboloColchao(hb.Largura, hb.Profundidade); } : Za ? function (hb) { return h.simboloCama(hb.Largura, hb.Profundidade, Math.min(hb.Largura_colchao, hb.Largura), Math.min(hb.Comprimento_colchao, hb.Profundidade), hb.Travesseiros, hb.Altura >= 0.75); } : (Qa === "poltrona" ? function (hb) { return f.simboloPoltrona({ Largura: hb.Largura, Profundidade: hb.Profundidade, Estilo: hb.Forma }); } : null)
});
gb.catalogo = { categoria: Na, gerador: Qa, pecas: Pa.length };
gb.quantitativo = { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Fornecimento de " + Oa[1].toLowerCase() + " (peça pronta; preço do tipo, sem montagem nem frete)" };
gb.servicos = [{ id: "montagem", descricao: "Montagem e frete da peça pronta (" + Oa[1].toLowerCase() + ") — marceneiro, horas provisórias RA", unidade: "h", quantidade: "Horas_montagem", codigo: "88273" }];
if (u) u.porNosTipos(gb);
Fa.push(gb);
});
d.registrar();
function Ga(Na) { for (var Oa = 0; Oa < Fa.length; Oa++) if (Fa[Oa].id === Na) return Fa[Oa]; return null; }
function Ha(Na) { var Oa = Ea[Na]; return Oa ? Ga("ra-cat-" + Oa.c) : null; }
function Ia(Na, Oa, Pa) {
var Qa = Ga(Na); if (!Qa) return [];
var Ra = null; Qa.tipos.forEach(function (Xa) { if (Xa.id === Oa) Ra = Xa; });
if (!Ra) Ra = Qa.tipos[0];
var Sa = String(Ra.valores.Estilo || "").split(", ").filter(Boolean);
var Ta = Qa.tipos.filter(function (Xa) { return Xa.id !== Ra.id; }).map(function (Xa) {
var Ya = String(Xa.valores.Estilo || "").split(", ").filter(Boolean), Za = Ya.filter(function (_a) { return Sa.indexOf(_a) >= 0; }).length;
return { famId: Qa.id, tipoId: Xa.id, nome: Xa.nome, largura: Xa.valores.Largura, profundidade: Xa.valores.Profundidade, altura: Xa.valores.Altura, preco: Xa.valores.Preco_unitario, fontePreco: Xa.valores.Fonte_preco,
estilo: Xa.valores.Estilo, fabricante: Xa.valores.Fabricante, mesmoEstilo: Za > 0, provisorio: !!Xa.valores.Preco_provisorio, motivoPreco: Xa.valores.Motivo_preco || "", _o: (Za > 0 ? 0 : 1) * 100 + Math.abs(Xa.valores.Largura - Ra.valores.Largura) };
});
Ta.sort(function (Xa, Ya) { return Xa._o - Ya._o || Xa.preco - Ya.preco; });
Ta.forEach(function (Xa) { delete Xa._o; Xa.precoTexto = za(Xa.preco); Xa.altoPadrao = !!(Ea[Xa.tipoId] && Ea[Xa.tipoId].ap); });
var Ua = Pa || 8, Va = Ta.slice(0, Ua);
var Wa = Ta.slice(Ua).filter(function (Xa) { return Xa.altoPadrao; }).slice(0, Math.max(0, 3 - Va.filter(function (Xa) { return Xa.altoPadrao; }).length));
return Va.concat(Wa);
}
function Ja(Na, Oa) {
function Pa(Qa) { var Ra = Qa && Qa.catalogo ? Qa.catalogo.gerador : ""; return /poltrona|longarina|puff|cadeira|giratoria|visitante|banqueta|varanda|mesa|maca|lumPiso|pendente|abajur|plafon|vaso|tapete|espreguicadeira|cabideiro/.test(Ra) && !/escrivaninha/.test(Ra); }
return { centroAntes: Pa(Na), centroDepois: Pa(Oa) };
}
function Ka(Na) {
var Oa = Ga(Na); if (!Oa) return [];
var Pa = {}, Qa = [];
Oa.tipos.forEach(function (Ra) {
var Sa = Ra.valores, Ta = Sa.Fabricante || "(sem fabricante)", Ua = Sa.Linha || String(Ra.nome).split(" — ")[0];
if (!Pa[Ta]) { Pa[Ta] = { fabricante: Ta, altoPadrao: false, linhas: {}, ordemL: [] }; Qa.push(Ta); }
var Va = Pa[Ta]; if (Sa.Alto_padrao) Va.altoPadrao = true;
if (!Va.linhas[Ua]) { Va.linhas[Ua] = []; Va.ordemL.push(Ua); }
Va.linhas[Ua].push({ tipoId: Ra.id, nome: Ra.nome, acabamento: Sa.Acabamento, estrutura: Sa.Estrutura, preco: Sa.Preco_unitario, precoTexto: za(Sa.Preco_unitario) + (Sa.Preco_provisorio ? " (provisório — cotar com o fornecedor)" : ""), provisorio: !!Sa.Preco_provisorio, motivoPreco: Sa.Motivo_preco || "", fonte: Sa.Fonte_preco, largura: Sa.Largura, profundidade: Sa.Profundidade, altura: Sa.Altura });
});
Qa.sort(function (Ra, Sa) { return (Pa[Sa].altoPadrao ? 1 : 0) - (Pa[Ra].altoPadrao ? 1 : 0) || Ra.localeCompare(Sa); });
return Qa.map(function (Ra) { var Sa = Pa[Ra]; return { fabricante: Ra, altoPadrao: Sa.altoPadrao, linhas: Sa.ordemL.map(function (Ta) { return { linha: Ta, tipos: Sa.linhas[Ta] }; }) }; });
}
var La = {
tecido: ["tecido linho", "tecido boucle", "tecido off-white", "tecido bege", "tecido cinza", "tecido grafite", "tecido verde", "tecido azul", "tecido terracota", "tecido mostarda", "tecido rosa", "tecido veludo verde", "tecido veludo azul", "tecido veludo rosa"],
couro: ["couro caramelo", "couro marrom", "couro preto", "couro sintetico preto"],
madeira: ["mdf carvalho", "mdf nogueira", "mdf freijo", "madeira escura", "mdf branco", "mdf off-white", "mdf grafite", "mdf preto", "mdf verde", "mdf azul", "laca branca", "laca grafite"],
metal: ["metal preto", "metal branco", "inox", "metal cromado", "metal dourado", "metal cobre"],
pedra: ["marmore branco", "granito preto", "quartzo branco", "vidro", "vidro fume"]
};
var Ma = {
arvore: Ka, ACABAMENTOS: La,
ids: function () { return Fa.map(function (Na) { return Na.id; }); },
familias: function () { return Fa; },
obter: function (Na) { return Ga(Na); },
familiaDaPeca: Ha, peca: function (Na) { return Ea[Na] || null; },
alternativas: Ia, encaixeTroca: Ja,
geradores: P, categorias: ta, ultimoAjuste: function () { return H; }, TETO_TRI: q, TETO_MACIO: r, macia: function (Na) { return /sofa|poltrona|cama|beliche|cortina|maca|cabeceira/.test(Na); }, medio: function (Na) { return Na.solidos.reduce(function (Oa, Pa) { return Oa + (Pa.lod && Pa.lod[0] ? Pa.lod[0].f : Pa.f || []).length / 3; }, 0); },
_modeloDe: xa, _formaDe: U, _madeiraEstofado: ja, _acabamentos: wa, _norm: w, precoProvisorio: Ba, motivoPreco: Ca
};
a.FamiliasCat = Ma;
if (typeof module !== "undefined" && module.exports) module.exports = Ma;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
