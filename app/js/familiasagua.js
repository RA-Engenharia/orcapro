/*RA:a1133b4df8b54e6d839ee893a04d3b93:ba1595fe42384e4f2d208daf409fbc74*/
(function (a) {
"use strict";
function b(v, w) { if (a[v]) return a[v]; if (typeof require === "function") { try { return require(w); } catch (x) {} } return null; }
function c(v) { return Array.isArray(v) ? v : []; }
function d(v, w) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : w; }
function e(v) { return JSON.parse(JSON.stringify(v)); }
var f = "Deca — Linha de Produtos (AECweb), p.115-116 (sugestão de medidas de instalação de cubas)";
var g = "Tigre — Manual Técnico Instalações Hidráulicas Prediais 2025, p.40 (alturas dos pontos)";
var h = {
aguaAbaixoTampo: 0.22,
metalParedeAcimaTampo: 0.22,
piaParede: 1.10,
tanqueParede: 1.15,
esgotoEmbutir: 0.35,
esgotoApoio: 0.35,
esgotoAbaixoFundo: 0.06,
entreMesa: 0.27
};
function i() {
var v = b("Marmoraria", "./marmoraria.js"), w = (v && v.REGRA) || {}, x = e(h);
if (d(w.aguaAbaixoTampo, 0) > 0) x.aguaAbaixoTampo = w.aguaAbaixoTampo;
if (d(w.metalParedeAcimaTampo, 0) > 0) x.metalParedeAcimaTampo = w.metalParedeAcimaTampo;
if (d(w.piaParede, 0) > 0) x.piaParede = w.piaParede;
if (w.esgoto && d(w.esgoto.embutir, 0) > 0) x.esgotoEmbutir = w.esgoto.embutir;
if (w.esgoto && d(w.esgoto.apoio, 0) > 0) x.esgotoApoio = w.esgoto.apoio;
if (d(w.esgotoAbaixoFundo, 0) > 0) x.esgotoAbaixoFundo = w.esgotoAbaixoFundo;
try { if (v && v.entreMesa) { var y = Number(v.entreMesa("cozinha")); if (y > 0) x.entreMesa = Math.round(y * 1000) / 1000; } } catch (E) {}
var z = b("HidKitDados", "./hidkitdados.js"), A = z && z.alturas;
if (A && c(A.dados).length) {
var B = c(A.colunas), C = B.indexOf("sigla"), D = B.indexOf("altura_cm");
c(A.dados).forEach(function (E) { var F = d(E[D], 0) / 100; if (F > 0 && E[C] === "TQ") x.tanqueParede = F; if (F > 0 && E[C] === "PIA") x.piaParede = F; });
}
return x;
}
var j = {
"ra-bancada": { amb: "cozinha", parede: "-Profundidade/2", tampo: "Altura", cubas: [{ x: "Comprimento/4", visivel: "Com_cuba" }], esgoto: { inox: "0.17", topo: "0.01" }, torneira: "mesa", quente: false,
kit: "bancada_cozinha", fonte: "js/familiasra.js ra-bancada (sólido Cuba: x = Comprimento/4, 17 cm de fundo, topo 1 cm abaixo do tampo)" },
"ra-lavatorio-coluna": { amb: "banheiro", parede: "-Profundidade/2", tampo: "Altura_borda", cubas: [{ x: "0" }], esgoto: "embutir", torneira: "mesa", quente: true, kit: "lavatorio",
fonte: "js/familiasra.js ra-lavatorio-coluna (cuba no eixo, fundo na parede)" },
"ra-tanque": { amb: "servico", parede: "-Profundidade/2", tampo: "Altura_borda", cubas: [{ x: "0" }], esgoto: { inox: "0.30", topo: "0" }, torneira: "parede", quente: false, kit: "tanque_familia",
fonte: "js/familiasra.js ra-tanque (cuba de 30 cm no eixo)" },
"ra-coz-inferior": { amb: "cozinha", parede: "0", tampo: "Altura", esgoto: { inox: "0.20", topo: "0" }, torneira: "mesa", quente: false, kit: "bancada_cozinha",
cubas: [{ x: "se(Com_cooktop e (Comprimento >= 1.8); -Comprimento/2 + min(0.6; Comprimento*0.28); -Comprimento/2 + max(0.45; Comprimento*0.3))", visivel: "Com_cuba e (Comprimento >= 1)" }],
fonte: "js/familiasmobcoz.js ra-coz-inferior (furo da cuba: a mesma conta do gerador; cuba de inox de 20 cm)" },
"ra-coz-ilha": { amb: "cozinha", piso: true, parede: "-Profundidade/2 + (Profundidade - Balanco)/2", tampo: "Altura", esgoto: { inox: "0.20", topo: "0" }, torneira: "mesa", quente: false, kit: null,
cubas: [{ x: "se(Com_cooktop e (Comprimento >= 1.8); -Comprimento/4; -Comprimento/6)", visivel: "Com_cuba e (Comprimento >= 1.4)" }],
fonte: "js/familiasmobcoz.js ra-coz-ilha (a ilha não encosta em parede: os pontos sobem pelo piso, sob a cuba)" },
"ra-banho-bancada": { amb: "banheiro", parede: "0", tampo: "Altura_tampo", esgoto: "apoio", torneira: "mesa", quente: true, kit: "bancada_banho",
cubas: [{ x: "se(Cubas >= 2; -Comprimento/4; 0)" }, { x: "Comprimento/4", visivel: "Cubas >= 2" }],
fonte: "js/familiasmobcoz.js ra-banho-bancada (cuba de apoio: 1 no eixo ou 2 a ±Comprimento/4)" },
"ra-lazer-churrasqueira-tijolinho-a": { amb: "gourmet", parede: "0", tampo: "Altura_bancada", esgoto: "embutir", torneira: "mesa", quente: false, kit: "bancada_cozinha",
cubas: [{ x: "-(Largura_bancada + Largura_forno + Largura_torre)/2 + Largura_bancada/2 - Largura_bancada*0.18", visivel: "Cuba" }],
fonte: "js/familiaschurras.js opção A (cuba de inox na bancada, a 18 % da largura à esquerda do meio)" },
"c487-r14-bancada-suite": { amb: "banheiro", parede: "0", tampo: "0.855", esgoto: "apoio", cubas: [{ x: "0" }], torneira: "mesa", quente: true, kit: "bancada_banho",
fonte: "familia c487-r14-bancada-suite (R14): cuba redonda de apoio no eixo; tampo de granito com face a 0,855 m" },
"c487-r14-bancada-social": { amb: "banheiro", parede: "0", tampo: "0.855", esgoto: "apoio", cubas: [{ x: "0" }], torneira: "mesa", quente: true, kit: "bancada_banho",
fonte: "familia c487-r14-bancada-social (R14): cuba redonda de apoio no eixo; tampo de granito com face a 0,855 m" },
"c487-gourmet-churrasqueira-lenha": { amb: "gourmet", parede: "0", tampo: "Alt_bancada", esgoto: { inox: "Alt_cuba", topo: "0" }, cubas: [{ x: "Comp_pia / 2", visivel: "Com_pia" }], torneira: "mesa", quente: false, kit: "bancada_cozinha",
fonte: "familia c487-gourmet-churrasqueira-lenha (R11): cuba de inox em x = Comp_pia/2, fundo Alt_cuba abaixo do tampo" },
"ra-cat-tanque-lavanderia-gabinete": { amb: "servico", parede: "0", tampo: "Altura", esgoto: { inox: "min(0.3; Altura*0.45)", topo: "0" }, torneira: "parede", quente: false, kit: "tanque_familia",
cubas: [{ x: "0" }], fonte: "js/familiascat.js G.tanque (bacia de min(0,30; 45 % da altura) no eixo)" }
};
function k(v, w) {
var x = v.torneira === "parede", y = v.amb === "servico" ? w.tanqueParede : (v.amb === "banheiro" ? null : w.piaParede);
var z = [
{ nome: "Torneira_de_parede", tipoDado: "simnao", escopo: "instancia", valor: x, grupo: "Instalação", descricao: "Torneira de PAREDE (o ponto de água vai para a parede, acima do tampo); desligado = torneira de MESA (ponto sob o tampo, " + f + ")" },
{ nome: "Agua_quente", tipoDado: "simnao", escopo: "instancia", valor: !!v.quente, grupo: "Instalação", descricao: "Misturador (água fria + quente): dois pontos a ±Agua_afastamento/2 do eixo da cuba; desligado = só água fria" },
{ nome: "Agua_afastamento", tipoDado: "comprimento", escopo: "tipo", valor: w.entreMesa, grupo: "Instalação", descricao: "Entre-eixos dos pontos de água: Deca p.116 (200 mm) ou mais, para 10 cm livres da saída do esgoto (critério RA R-C3, FRENTE H5)" },
{ nome: "Agua_abaixo_tampo", tipoDado: "comprimento", escopo: "tipo", valor: w.aguaAbaixoTampo, grupo: "Instalação", descricao: "Torneira de mesa: ponto de água abaixo da face do tampo — " + f + " (220 mm)" },
{ nome: "Agua_altura_parede", tipoDado: "comprimento", escopo: "tipo", valor: y != null ? y : w.metalParedeAcimaTampo, grupo: "Instalação",
descricao: y != null ? "Torneira de parede: altura do ponto acima do PISO — " + g + (v.amb === "servico" ? " (TQ 115 cm)" : " (PIA 110 cm)") : "Torneira de parede: ponto acima da face do TAMPO — " + f + " (170 a 220 mm; adotado 220)" }
];
if (v.kit === "bancada_cozinha" || v.kit === "tanque_familia") z.push({ nome: "Uso", tipoDado: "texto", escopo: "instancia", valor: "", grupo: "Instalação", opcoes: ["", "pia de cozinha", "tanque / lavanderia", "lavatório"], descricao: "Uso da cuba para o esgoto (NBR 8160): pia de cozinha vai à caixa de gordura; tanque / lavanderia vai ao ramal pelo sifão próprio ou à caixa sifonada. Vazio = automático pelo cômodo (lavanderia / área de serviço = tanque)" });
var A = typeof v.esgoto === "string" ? (v.esgoto === "apoio" ? w.esgotoApoio : w.esgotoEmbutir) : null;
if (A != null) z.push({ nome: "Esgoto_abaixo_tampo", tipoDado: "comprimento", escopo: "tipo", valor: A, grupo: "Instalação", descricao: "Ponto de esgoto abaixo da face do tampo — " + f + ", tabela 3 (o maior da classe: o sifão alcança o ponto mais alto encurtando o tubo)" });
else z.push({ nome: "Esgoto_abaixo_fundo", tipoDado: "comprimento", escopo: "tipo", valor: w.esgotoAbaixoFundo, grupo: "Instalação", descricao: "Cuba de inox: o sifão desce até 6 cm abaixo do fundo e vai à parede (o desenho do js/hidlouca.js e do js/marmoraria.js)" });
return z;
}
function l(v) {
var w = [], x = v.amb !== "banheiro";
var y = "se(Torneira_de_parede; " + (x ? "Agua_altura_parede" : "(" + v.tampo + ") + Agua_altura_parede") + "; (" + v.tampo + ") - Agua_abaixo_tampo)";
var z = typeof v.esgoto === "string" ? "(" + v.tampo + ") - Esgoto_abaixo_tampo" : "(" + v.tampo + ") - (" + v.esgoto.topo + ") - (" + v.esgoto.inox + ") - Esgoto_abaixo_fundo";
if (v.piso) { y = "0"; z = "0"; }
v.cubas.forEach(function (A, B) {
var C = B ? "_" + (B + 1) : "", D = A.visivel || null, E = "(" + A.x + ")";
function F(L) { return D && L ? "(" + D + ") e (" + L + ")" : (D || L || null); }
var G = v.cubas.length > 1 ? " (cuba " + (B + 1) + ")" : "", H = v.piso ? ", pelo piso" : "";
var I = { id: "esgoto" + C, nome: "Esgoto (saída do sifão" + H + ")" + G, sistema: "esgoto", dn: "0", x: E, y: z, z: v.parede };
var J = { id: "af" + C, nome: "Água fria (torneira" + H + ")" + G, sistema: "agua_fria", dn: "0", x: E + " + Agua_afastamento/2", y: y, z: v.parede };
var K = { id: "aq" + C, nome: "Água quente (misturador" + H + ")" + G, sistema: "agua_quente", dn: "0", x: E + " - Agua_afastamento/2", y: y, z: v.parede, visivel: F("Agua_quente") };
if (D) { I.visivel = D; J.visivel = D; }
w.push(I, J, K);
});
return w;
}
function m(v) { return c(v && v.conectores).some(function (w) { return w && w.sistema === "agua_fria"; }); }
function n(v) {
if (!v || !v.id) return v;
var w = j[v.mob || v.id];
if (!w || m(v)) return v;
var x = i(), y = e(v), z = {};
c(y.parametros).forEach(function (A) { z[String(A.nome).toLowerCase()] = 1; });
k(w, x).forEach(function (A) { if (!z[A.nome.toLowerCase()]) y.parametros.push(A); });
y.conectores = c(y.conectores).filter(function (A) { return A && A.sistema !== "esgoto"; }).concat(l(w));
y.sistemas = ["esgoto", "agua_fria", "agua_quente"];
if (!w.piso) y.faceParede = w.parede;
y.pontosAgua = { amb: w.amb, kit: w.kit, piso: !!w.piso, fonte: w.fonte, regra: "FRENTE H7 — js/familiasagua.js" };
return y;
}
var o = { agua_fria: 1, agua_quente: 1, esgoto: 1 };
function p(v) { return c(v && v.conectores).some(function (w) { return w && o[w.sistema]; }); }
function q(v) { return String(v == null ? "" : v).replace(/[0-9]+(\.[0-9]+)?/g, " ").split(/[^A-Za-zÀ-ÿ_]+/).filter(function (w) { return w && !/^(se|e|ou|nao|não|min|max|abs|sen|cos|raiz)$/i.test(w); }); }
function r(v) {
var w = { familias: [], atualizadas: [], avisos: [] }, x = b("FamiliasRA", "./familiasra.js");
c(v).forEach(function (y) {
if (!y || !y.id || p(y)) { w.familias.push(y); return; }
var z = y.mob || y.id, A = null, B = "";
if (j[z]) { A = n(y); B = "pontos de água da biblioteca (js/familiasagua.js, " + z + ")"; if (A === y || !p(A)) A = null; }
else if (x && x.obter) {
var C = null; try { C = x.obter(z, true); } catch (G) { C = null; }
var D = c(C && C.conectores).filter(function (G) { return G && o[G.sistema]; });
if (D.length) {
var E = {}; c(y.parametros).forEach(function (G) { E[String(G.nome).toLowerCase()] = 1; });
var F = [];
c(C.conectores).forEach(function (G) { ["x", "y", "z", "dn", "visivel"].forEach(function (H) { q(G[H]).forEach(function (I) { if (!E[I.toLowerCase()] && F.indexOf(I) < 0) F.push(I); }); }); });
if (F.length) w.avisos.push("Família " + y.id + ": a biblioteca (" + z + ") tem os conectores, mas a cópia do arquivo não tem o(s) parâmetro(s) " + F.join(", ") + " — conectores NÃO copiados.");
else { A = e(y); A.conectores = e(C.conectores); A.sistemas = (function () { var G = c(A.sistemas).slice(); c(C.sistemas).concat(D.map(function (H) { return H.sistema; })).forEach(function (H) { if (G.indexOf(H) < 0) G.push(H); }); return G; })(); B = "conectores da família da biblioteca " + z; }
}
}
if (A) { w.familias.push(A); w.atualizadas.push({ id: y.id, base: z, via: B }); } else w.familias.push(y);
});
return w;
}
function s() {
var v = b("FamiliasRA", "./familiasra.js"); if (!v || !v.obter || !v.registrar) return 0;
if (!v._hidCubas) {
var w = v.registrar;
v.registrar = function (y) { return w.call(this, c(y).map(n)); };
v._hidCubas = true;
}
var x = 0;
Object.keys(j).forEach(function (y) { var z = v.obter(y, true); if (z && !m(z)) { v.registrar([z]); x++; } });
return x;
}
function t(v) { return !!j[v]; }
var u = { ESPEC: j, REGRA: i, aplicar: n, completarRegistradas: s, atualizarDoProjeto: r, ehPecaDeAgua: t, conectoresDe: l, FONTE_DECA: f, FONTE_TIGRE: g };
a.FamiliasAgua = u;
s();
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
