/*RA:bcef5d7220b084a5a216e38be30b2485:e4bde7a5a3a8655cdc13ebca2397c08a*/
(function (a) {
"use strict";
function b(E) { var F = Number(E); return isFinite(F) ? F : 0; }
function c(E) { return Math.round(E * 100) / 100; }
function d(E) {
var F = (Math.round(E * 100) / 100).toFixed(2);
var G = F.split("."); return G[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "," + G[1];
}
var e = ["IFCOPENING", "IFCVIRTUAL"];
var f = { IFCSPACE: 1, IFCSITE: 1, IFCBUILDING: 1, IFCBUILDINGSTOREY: 1, IFCPROJECT: 1, IFCGRID: 1, IFCANNOTATION: 1, IFCSPATIALZONE: 1, IFCZONE: 1 };
var g = ["IFCFURNISHING", "IFCFURNITURE", "IFCSYSTEMFURNITURE"];
var h = [
{ id: "preliminares", nome: "Serviços preliminares", cats: "preliminares", esperada: false },
{ id: "demolicao", nome: "Demolição e retiradas", cats: "demolicao", esperada: false },
{ id: "fundacao", nome: "Fundações", cats: "fundacao", esperada: true },
{ id: "estrutura", nome: "Estrutura", cats: "estrutura", esperada: true },
{ id: "alvenaria", nome: "Alvenaria e vedações", cats: "alvenaria", esperada: true },
{ id: "cobertura", nome: "Cobertura", cats: "cobertura", esperada: true },
{ id: "esquadrias", nome: "Esquadrias", cats: "esquadrias", esperada: true },
{ id: "hidraulica", nome: "Instalações hidrossanitárias", cats: "instalacoes", esperada: true },
{ id: "eletrica", nome: "Instalações elétricas", cats: "instalacoes", esperada: true },
{ id: "mecanica", nome: "Instalações mecânicas / AVAC", cats: "instalacoes", esperada: false },
{ id: "revestimento", nome: "Revestimentos", cats: "revestimento", esperada: false },
{ id: "pintura", nome: "Pintura", cats: "pintura", esperada: false },
{ id: "loucas", nome: "Louças e metais", cats: "loucas", esperada: false },
{ id: "diversos", nome: "Diversos (elementos genéricos)", cats: "outros", esperada: false },
{ id: "limpeza", nome: "Limpeza final", cats: "limpeza", esperada: false }
];
var i = [
{ id: "fundacao-bloco", tipos: ["IFCFOOTING"], disc: "fundacao", nome: "Concreto estrutural em fundações (sapatas/blocos)", medida: "volume", unidade: "m³", termos: ["concreto", "fundacao"], estrut: "fundacao" },
{ id: "fundacao-estaca", tipos: ["IFCPILE"], disc: "fundacao", nome: "Estaca de fundação", medida: "comprimento", unidade: "m", termos: ["estaca"] },
{ id: "estrutura-pilar", tipos: ["IFCCOLUMN"], disc: "estrutura", nome: "Concreto estrutural em pilares", medida: "volume", unidade: "m³", termos: ["concretagem", "pilar"], estrut: "pilar" },
{ id: "estrutura-viga", tipos: ["IFCBEAM"], disc: "estrutura", nome: "Concreto estrutural em vigas", medida: "volume", unidade: "m³", termos: ["concretagem", "viga"], estrut: "viga" },
{ id: "estrutura-laje", tipos: ["IFCSLAB"], disc: "estrutura", nome: "Concreto em lajes / pisos estruturais", medida: "volume", unidade: "m³", termos: ["concretagem", "laje"], estrut: "laje" },
{ id: "estrutura-escada", tipos: ["IFCSTAIR"], disc: "estrutura", nome: "Escada (estrutura)", medida: "contagem", unidade: "un", termos: ["escada", "concreto"] },
{ id: "estrutura-metalica", tipos: ["IFCMEMBER", "IFCPLATE"], disc: "estrutura", nome: "Estrutura metálica (perfis/chapas)", medida: "comprimento", unidade: "m", termos: ["estrutura", "metalica"], aviso: "peça sem massa e sem material de aço no IFC: medida pelo comprimento — com a massa (editor ou IfcQuantityWeight) ela vai para o serviço por kg" },
{ id: "estrutura-armadura", tipos: ["IFCREINFORCING"], disc: "estrutura", nome: "Armadura (barras modeladas)", medida: "comprimento", unidade: "m", termos: ["armadura", "aco"], aviso: "kg de aço exige bitola do projeto — o IFC só dá o comprimento" },
{
id: "alvenaria-parede", tipos: ["IFCWALL"], disc: "alvenaria", nome: "Alvenaria de vedação", medida: "area", unidade: "m²", termos: ["alvenaria", "vedacao"],
deriva: [
{ id: "cebola-chapisco", disc: "revestimento", nome: "Chapisco em paredes", unidade: "m²", termos: ["chapisco", "alvenaria"], fatorFaces: true },
{ id: "cebola-massa", disc: "revestimento", nome: "Massa única / reboco em paredes", unidade: "m²", termos: ["massa", "unica"], fatorFaces: true },
{ id: "cebola-pintura", disc: "pintura", nome: "Pintura látex em paredes (2 demãos)", unidade: "m²", termos: ["pintura", "latex"], fatorFaces: true }
]
},
{ id: "alvenaria-cortina", tipos: ["IFCCURTAINWALL"], disc: "alvenaria", nome: "Fachada cortina / pele de vidro", medida: "area", unidade: "m²", termos: ["vidro", "temperado"] },
{ id: "cobertura-telhado", tipos: ["IFCROOF"], disc: "cobertura", nome: "Telhamento (cobertura)", medida: "area", unidade: "m²", termos: ["telhamento"], aviso: "estrutura de apoio do telhado (trama/madeiramento) não é derivável do IFC — acrescente conforme o projeto" },
{ id: "esquadria-porta", tipos: ["IFCDOOR"], disc: "esquadrias", nome: "Porta (fornecimento e instalação)", medida: "contagem", unidade: "un", termos: ["porta"] },
{ id: "esquadria-janela", tipos: ["IFCWINDOW"], disc: "esquadrias", nome: "Janela (fornecimento e instalação)", medida: "contagem", unidade: "un", termos: ["janela"] },
{ id: "esquadria-guardacorpo", tipos: ["IFCRAILING"], disc: "esquadrias", nome: "Guarda-corpo / corrimão", medida: "comprimento", unidade: "m", termos: ["guarda", "corpo"] },
{ id: "revestimento-forro", tipos: ["IFCCOVERING"], disc: "revestimento", nome: "Revestimento / forro", medida: "area", unidade: "m²", termos: ["revestimento"] },
{ id: "hidraulica-tubo", tipos: ["IFCPIPESEGMENT"], disc: "hidraulica", nome: "Tubulação hidrossanitária", medida: "comprimento", unidade: "m", termos: ["tubo", "pvc"], aviso: "o IFC não separa por diâmetro — agregue por trecho se o edital exigir" },
{ id: "hidraulica-conexao", tipos: ["IFCPIPEFITTING"], disc: "hidraulica", nome: "Conexões hidráulicas", medida: "contagem", unidade: "un", termos: ["pvc"] },
{ id: "hidraulica-registro", tipos: ["IFCVALVE"], disc: "hidraulica", nome: "Registros / válvulas", medida: "contagem", unidade: "un", termos: ["registro"] },
{ id: "loucas-sanitario", tipos: ["IFCSANITARYTERMINAL"], disc: "loucas", nome: "Louças e metais sanitários", medida: "contagem", unidade: "un", termos: ["vaso", "sanitario"] },
{ id: "eletrica-eletroduto", tipos: ["IFCCABLECARRIERSEGMENT", "IFCCONDUITSEGMENT", "IFCCABLESEGMENT"], disc: "eletrica", nome: "Eletrodutos / eletrocalhas / cabos", medida: "comprimento", unidade: "m", termos: ["eletroduto"] },
{ id: "eletrica-luminaria", tipos: ["IFCLIGHTFIXTURE"], disc: "eletrica", nome: "Luminárias", medida: "contagem", unidade: "un", termos: ["luminaria"] },
{ id: "eletrica-tomada", tipos: ["IFCOUTLET"], disc: "eletrica", nome: "Tomadas (pontos)", medida: "contagem", unidade: "un", termos: ["tomada"] },
{ id: "eletrica-interruptor", tipos: ["IFCSWITCHINGDEVICE"], disc: "eletrica", nome: "Interruptores (pontos)", medida: "contagem", unidade: "un", termos: ["interruptor"] },
{ id: "eletrica-quadro", tipos: ["IFCELECTRICDISTRIBUTIONBOARD", "IFCDISTRIBUTIONBOARD", "IFCELECTRICAPPLIANCE"], disc: "eletrica", nome: "Quadros / equipamentos elétricos", medida: "contagem", unidade: "un", termos: ["quadro", "distribuicao"] },
{ id: "mecanica-duto", tipos: ["IFCDUCTSEGMENT", "IFCDUCTFITTING"], disc: "mecanica", nome: "Dutos de ar", medida: "comprimento", unidade: "m", termos: ["duto"] },
{ id: "mep-trecho", tipos: ["IFCFLOWSEGMENT"], disc: "@disciplina", nome: "@Tubulação/eletroduto (trechos)", medida: "comprimento", unidade: "m", termos: null },
{ id: "mep-conexao", tipos: ["IFCFLOWFITTING"], disc: "@disciplina", nome: "@Conexões", medida: "contagem", unidade: "un", termos: null },
{ id: "mep-terminal", tipos: ["IFCFLOWTERMINAL"], disc: "@disciplina", nome: "@Pontos/terminais", medida: "contagem", unidade: "un", termos: null },
{ id: "mep-controle", tipos: ["IFCFLOWCONTROLLER"], disc: "@disciplina", nome: "@Registros/controles", medida: "contagem", unidade: "un", termos: null },
{ id: "diversos-generico", tipos: ["IFCBUILDINGELEMENTPROXY"], disc: "diversos", nome: "Elementos genéricos do modelo", medida: "contagem", unidade: "un", termos: null, pendente: true, aviso: "elemento genérico (proxy) — identifique o serviço manualmente" }
];
var j = {
"mep-trecho": {
hidraulica: { disc: "hidraulica", nome: "Tubulação hidrossanitária", termos: ["tubo", "pvc"] },
eletrica: { disc: "eletrica", nome: "Eletrodutos (trechos)", termos: ["eletroduto"] },
mecanica: { disc: "mecanica", nome: "Dutos de ar (trechos)", termos: ["duto"] }
},
"mep-conexao": {
hidraulica: { disc: "hidraulica", nome: "Conexões hidráulicas", termos: ["pvc"] },
eletrica: { disc: "eletrica", nome: "Caixas e conexões elétricas", termos: ["caixa", "eletrica"] },
mecanica: { disc: "mecanica", nome: "Conexões de dutos", termos: ["duto"] }
},
"mep-terminal": {
hidraulica: { disc: "loucas", nome: "Louças / pontos hidráulicos", termos: ["vaso", "sanitario"] },
eletrica: { disc: "eletrica", nome: "Pontos elétricos (terminais)", termos: ["tomada"] },
mecanica: { disc: "mecanica", nome: "Terminais de ar (grelhas/difusores)", termos: ["grelha"] }
},
"mep-controle": {
hidraulica: { disc: "hidraulica", nome: "Registros / válvulas", termos: ["registro"] },
eletrica: { disc: "eletrica", nome: "Dispositivos de proteção", termos: ["disjuntor"] },
mecanica: { disc: "mecanica", nome: "Dampers / controles", termos: ["duto"] }
}
};
var k = [
{ tipos: ["IFCWALL", "IFCCURTAINWALL"], nome: "Demolição de alvenaria / vedações", medida: "area", unidade: "m²", termos: ["demolicao", "alvenaria"] },
{ tipos: ["IFCSLAB", "IFCBEAM", "IFCCOLUMN", "IFCFOOTING", "IFCSTAIR"], nome: "Demolição de concreto", medida: "volume", unidade: "m³", termos: ["demolicao", "concreto"] },
{ tipos: ["IFCCOVERING", "IFCROOF"], nome: "Retirada de revestimentos / cobertura", medida: "area", unidade: "m²", termos: ["remocao"] },
{ tipos: ["IFCDOOR", "IFCWINDOW"], nome: "Retirada de esquadrias", medida: "contagem", unidade: "un", termos: ["retirada", "esquadria"] }
];
var l = { nome: "Remoções diversas (reforma)", medida: "contagem", unidade: "un", termos: ["remocao"] };
var m = { cebola: true, faces: 2, fatorEmpolamento: 1.3, incluirPreliminares: true, incluirLimpeza: true, estimarEstrutura: true };
var n = { fundacao: 70, pilar: 110, viga: 100, laje: 80 };
var o = {
fundacao: { rot: "fundações", acoTermos: ["armacao", "sapata"], formaTermos: ["forma", "sapata"] },
pilar: { rot: "pilares", acoTermos: ["armacao", "pilar"], formaTermos: ["forma", "pilar"] },
viga: { rot: "vigas", acoTermos: ["armacao", "viga"], formaTermos: ["forma", "viga"] },
laje: { rot: "lajes", acoTermos: ["armacao", "laje"], formaTermos: ["forma", "laje"] }
};
function p(E, F) {
if (!F || !F.min || !F.max) return 0;
var G = Math.abs(F.max[0] - F.min[0]);
var H = Math.abs(F.max[1] - F.min[1]);
var I = Math.abs(F.max[2] - F.min[2]);
if (E === "pilar") return 2 * (G + I) * H;
if (E === "viga") { var J = Math.max(G, I), K = Math.min(G, I); return (K + 2 * H) * J; }
if (E === "laje") return G * I;
if (E === "fundacao") return 2 * (G + I) * H;
return 0;
}
function q(E) { return String(E || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); }
var r = /(^|[^a-z])(aco|steel|astm|a36|a572|a992|s235|s275|s355|sae ?10[0-9]{2}|ar ?350)([^a-z]|$)/;
function s(E, F) {
if (F && F[String(E.uid || E.id || "")]) return true;
var G = q(E.tipo);
if (!/^(IFCMEMBER|IFCPLATE|IFCBEAM|IFCCOLUMN|IFCMECHANICALFASTENER)/.test(G)) return false;
var H = E.materiais; if (!H) return false;
var I = String(typeof H === "string" ? H : JSON.stringify(H)).toLowerCase();
if (I.normalize) I = I.normalize("NFD").replace(/[̀-ͯ]/g, "");
if (t.test(I)) return false;
return r.test(I);
}
var t = /concret|betao|beton|(^|[^a-z0-9])ca ?-? ?(25|50|60)([^0-9]|$)|(^|[^a-z0-9])c ?(1[5-9]|[2-9][0-9])([^0-9]|$)|(^|[^a-z])fck/;
function u(E) {
var F = q(E);
if (f[F]) return true;
for (var G = 0; G < e.length; G++) if (F.indexOf(e[G]) === 0) return true;
return false;
}
function v(E) {
var F = q(E);
for (var G = 0; G < g.length; G++) if (F.indexOf(g[G]) === 0) return true;
return false;
}
function w(E) {
var F = q(E), G = null, H = 0;
for (var I = 0; I < i.length; I++) {
var J = i[I];
for (var K = 0; K < J.tipos.length; K++) {
var L = J.tipos[K];
if (F.indexOf(L) === 0 && L.length > H) { G = J; H = L.length; }
}
}
return G;
}
function x(E) {
var F = q(E);
for (var G = 0; G < k.length; G++) {
var H = k[G];
for (var I = 0; I < H.tipos.length; I++) if (F.indexOf(H.tipos[I]) === 0) return H;
}
return l;
}
function y(E) {
if (!E || !E.min || !E.max) return null;
var F = [Math.abs(E.max[0] - E.min[0]), Math.abs(E.max[1] - E.min[1]), Math.abs(E.max[2] - E.min[2])];
F.sort(function (G, H) { return H - G; });
return F;
}
function z(E, F) {
if (F === "contagem") return { v: 1, fonte: "contagem" };
if (F === "massa") { var G = E.qto && b(E.qto.massa); return G > 0 ? { v: G, fonte: "ifc" } : { v: 0, fonte: "sem-medida" }; }
var H = E.qto && b(E.qto[F]);
if (H > 0) return { v: H, fonte: "ifc" };
var I = y(E.aabb);
if (I) {
if (F === "comprimento" && I[0] > 0) return { v: I[0], fonte: "estimado" };
if (F === "area" && I[0] * I[1] > 0) return { v: I[0] * I[1], fonte: "estimado" };
if (F === "volume" && I[0] * I[1] * I[2] > 0) return { v: I[0] * I[1] * I[2], fonte: "estimado" };
}
return { v: 0, fonte: "sem-medida" };
}
function A(E) {
var F = String(E.uid || E.id || "");
var G = F.split(":");
return G.length > 1 ? G[G.length - 1] : F;
}
function B(E, F, G, H) {
if (G > 0 && E === 0 && F === 0) return "contagem";
if (E > 0 && F === 0) return "ifc";
if (E === 0 && F > 0) return "estimado";
if (E > 0 && F > 0) return "misto";
return H > 0 ? "sem-medida" : "contagem";
}
function C(E) {
return String(E || "").toLowerCase()
.replace(/[áàâã]/g, "a").replace(/[éèê]/g, "e").replace(/[íì]/g, "i")
.replace(/[óòôõ]/g, "o").replace(/[úù]/g, "u").replace(/ç/g, "c")
.replace(/\s+/g, " ").trim();
}
var D = {
DISCIPLINAS: h,
REGRAS: i,
grandezaDaUnidade: function (E) {
var F = C(E).replace(/²/g, "2").replace(/³/g, "3").replace(/[^a-z0-9]/g, "");
if (F === "m2" || F === "m²") return "area";
if (F === "m3" || F === "m³") return "volume";
if (F === "m" || F === "ml") return "comprimento";
if (F === "un" || F === "und" || F === "uni" || F === "pc" || F === "cj" || F === "par" || F === "jg" || F === "pt" || F === "pca") return "contagem";
return null;
},
quantidadeDoServico: function (E, F) {
if (E && E.medida === "massa" && /^kg$/i.test(String(F || "").trim())) return b(E.quantidade) > 0 ? c(E.quantidade) : null;
var G = this.grandezaDaUnidade(F);
if (!G) return null;
var H = E.somas ? b(E.somas[G]) : 0;
return H > 0 ? c(H) : (G === "contagem" ? E.nElementos : null);
},
fonteDaQuantidade: function (E, F) {
if (E && E.medida === "massa") return E.fonte;
var G = this.grandezaDaUnidade(F);
if (G === "contagem") return "contagem";
if (G && E.fontes && E.fontes[G]) return E.fontes[G];
return E.fonte;
},
pontuar: function (E, F) {
if (!F) return 0;
if (E.carimbo && E.carimbo.codOrc && String(F.codigo) === String(E.carimbo.codOrc)) return 100;
var G = E.termos || [], H = C(F.descricao);
if (!G.length) return 30;
var I = 0;
for (var J = 0; J < G.length; J++) if (H.indexOf(C(G[J])) > -1) I++;
var K = (I / G.length) * 80;
var L = this.grandezaDaUnidade(F.unidade), M = E.medida;
if (L && M && L === M) K += 20;
return Math.round(K);
},
memorial: function (E, F, G) {
var H = [];
var I = {}; (E.elementos || []).forEach(function (O) { I[O.a] = (I[O.a] || 0) + 1; });
var J = Object.keys(I).map(function (O) { return O + " (" + I[O] + " elem.)"; }).join(", ");
H.push("Gerado do modelo BIM — " + J + ".");
var K = this.grandezaDaUnidade(G || E.unidade);
var L = K || E.medidaBase || E.medida;
var M = this.fonteDaQuantidade(E, G || E.unidade);
if (E.derivadoDe) {
H.push("Derivado de “" + E.derivadoDe + "”: " + d(E.quantidadeBase) + " m² × " + E.fator + " face(s) = " + d(b(F)) + " " + (G || E.unidade) + " (receita padrão parede — ajuste se houver face externa com outro acabamento).");
} else if (E.fator && E.fator !== 1) {
H.push("Σ " + L + " dos elementos = " + d(E.quantidadeBase) + " × fator " + String(E.fator).replace(".", ",") + " (declarado, ajustável) = " + d(b(F)) + " " + (G || E.unidade) + ".");
} else if (K === "contagem" || (!K && E.medida === "contagem" && b(F) === E.nElementos)) {
H.push("Contagem de elementos no modelo = " + E.nElementos + " " + (G || "un") + ".");
} else {
H.push("Σ " + L + " dos elementos = " + d(b(F)) + " " + (G || E.unidade) + ".");
}
if (M === "ifc") H.push("Fonte: medido no IFC (BaseQuantities).");
else if (M === "estimado") H.push("Fonte: ESTIMADO pela caixa envolvente (o IFC não trouxe BaseQuantities) — revisar antes de fechar preço.");
else if (M === "misto") H.push("Fonte: " + Math.max(0, E.nElementos - E.nEstimados - E.nSemMedida) + " medidos no IFC + " + E.nEstimados + " estimados pela caixa envolvente — revisar os estimados.");
else if (M === "contagem") H.push("Fonte: contagem de elementos do modelo.");
else if (M === "parametrico") H.push("Fonte: ESTIMATIVA do agente (taxa/geometria — detalhe abaixo), nunca medição.");
else if (M === "sem-medida") H.push("Fonte: SEM medida derivável do modelo nesta unidade — quantidade informada manualmente.");
if (E.memorialExtra) H.push(E.memorialExtra);
if (E.nSemMedida > 0) H.push("Atenção: " + E.nSemMedida + " elemento(s)/serviço(s) sem medida no IFC não somaram quantidade.");
var N = (E.elementos || []).slice(0, 30).map(function (O) { return O.a + "#" + O.e; }).join(", ");
if (E.elementos && E.elementos.length > 30) N += " (+" + (E.elementos.length - 30) + " elementos)";
if (N) H.push("Elementos: " + N + ".");
if (E.carimbo && E.carimbo.etapa) H.push("Etapa carimbada no Revit (OrcaPRO_Etapa): “" + E.carimbo.etapa + "”" + (E.carimbo.codOrc ? " · código carimbado (OrcaPRO_CodOrc): " + E.carimbo.codOrc : "") + ".");
H.push("Regra do agente: " + (E.regra || E.chave) + ".");
return H.join(" ");
},
analisar: function (E, F) {
F = F || {};
var G = {};
for (var H in m) G[H] = (F[H] != null) ? F[H] : m[H];
var I = {};
for (var J in n) {
if (F.taxasAco && F.taxasAco[J] != null) { var K = b(F.taxasAco[J]); I[J] = K > 0 ? K : 0; }
else I[J] = n[J];
}
G.taxasAco = I;
var L = (E || []).filter(function (ia) { return ia && (ia.tipo || ia.nome); });
var M = F.metalUids || null;
if (!M && a.MetalOrc && a.MetalOrc.uidsDoModelo) { try { M = a.MetalOrc.uidsDoModelo(); } catch (ia) { M = null; } }
var N = [];
var O = false, P = false;
L.forEach(function (ia) {
if (/_demolicao/i.test(String(ia.arquivo || ""))) O = true; else P = true;
});
var Q = 0;
if (O && P) {
L = L.filter(function (ia) {
if (!/_demolicao/i.test(String(ia.arquivo || ""))) return true;
var ja = String(ia.fase || "").toLowerCase();
if (ja === "demolir" || ja === "demolicao") return true;
Q++; return false;
});
if (Q > 0) N.push(Q + " elemento(s) do IFC de demolição ignorados (não-demolidos — já contam no modelo principal; evita dupla contagem).");
}
var R = { nElementos: L.length, nOrcaveis: 0, nExcluidos: 0, nExistentes: 0, nDemolir: 0, nMobiliario: 0, nCarimbados: 0, nSemMedida: 0 };
var S = {};
var T = {};
function U(ia, ja) {
if (!S[ia]) {
S[ia] = {
chave: ia, regra: ja.regra || null, regraBase: ja.regraBase || null, disc: ja.disc, nome: ja.nome,
carimbo: ja.carimbo || null, medida: ja.medida || null, unidade: ja.unidade || null,
termos: ja.termos || null, pendente: !!ja.pendente, aviso: ja.aviso || null,
somas: { area: 0, volume: 0, comprimento: 0, contagem: 0 },
somasIfc: { area: 0, volume: 0, comprimento: 0 },
_gr: { area: { i: 0, e: 0, s: 0 }, volume: { i: 0, e: 0, s: 0 }, comprimento: { i: 0, e: 0, s: 0 } },
estrut: ja.estrut || null, somaForma: 0, _formaSem: 0,
quantidade: 0, nElementos: 0, nEstimados: 0, nSemMedida: 0, _nIfc: 0, _nCont: 0,
elementos: []
};
}
return S[ia];
}
function V(ia, ja, ka) {
var la = z(ja, ka || ia.medida);
ia.nElementos++;
if (la.fonte === "ifc") ia._nIfc++;
else if (la.fonte === "estimado") ia.nEstimados++;
else if (la.fonte === "contagem") ia._nCont++;
else { ia.nSemMedida++; R.nSemMedida++; }
ia.quantidade += la.v;
["area", "volume", "comprimento"].forEach(function (oa) {
var pa = ja.qto && b(ja.qto[oa]);
if (pa > 0) { ia.somas[oa] += pa; ia.somasIfc[oa] += pa; ia._gr[oa].i++; }
else {
var qa = y(ja.aabb);
if (qa) { ia.somas[oa] += (oa === "comprimento" ? qa[0] : oa === "area" ? qa[0] * qa[1] : qa[0] * qa[1] * qa[2]); ia._gr[oa].e++; }
else ia._gr[oa].s++;
}
});
ia.somas.contagem += 1;
if (ia.estrut) {
var ma = ia.estrut === "laje" && ja.qto && b(ja.qto.area) > 0 ? b(ja.qto.area) : 0;
if (ma > 0) ia.somaForma += ma;
else { var na = p(ia.estrut, ja.aabb); if (na > 0) ia.somaForma += na; else ia._formaSem++; }
}
ia.elementos.push({ a: ja.arquivo || "modelo", e: A(ja), tipo: q(ja.tipo), v: c(la.v) });
}
L.forEach(function (ia) {
var ja = q(ia.tipo);
if (u(ja)) { R.nExcluidos++; return; }
if (v(ja)) { R.nMobiliario++; return; }
var ka = C(ia.fase || "");
if (ka === "existente") { R.nExistentes++; return; }
R.nOrcaveis++;
if (ka === "demolir" || ka === "demolicao") {
R.nDemolir++;
T.demolicao = (T.demolicao || 0) + 1;
var la = x(ja);
var ma = U("demolicao|" + la.nome, { regra: "demolicao", disc: "demolicao", nome: la.nome, medida: la.medida, unidade: la.unidade, termos: la.termos });
V(ma, ia);
return;
}
if (ia.etapa) {
R.nCarimbados++;
var na = w(ja);
var oa = na ? na.disc : "diversos";
if (oa === "@disciplina") {
var pa = j[na.id] || {};
var qa = pa[ia.disciplina];
oa = qa ? qa.disc : "diversos";
}
T[oa] = (T[oa] || 0) + 1;
var ra = "carimbo|" + ia.etapa + "|" + (ia.codOrc || (na ? na.id : ja)) + (na && na.estrut ? "|" + na.id : "");
var sa = U(ra, {
regra: "carimbo-plugin", regraBase: na ? na.id : null, disc: oa,
nome: ia.codOrc ? ("Serviço carimbado " + ia.codOrc + " — " + ia.etapa) : ("Elementos da etapa “" + ia.etapa + "”"),
carimbo: { etapa: ia.etapa, codOrc: ia.codOrc || null },
medida: na ? na.medida : "contagem", unidade: na ? na.unidade : "un",
termos: na ? na.termos : null, estrut: na ? na.estrut : null
});
V(sa, ia);
return;
}
if (s(ia, M)) {
T.estrutura = (T.estrutura || 0) + 1;
var ta = ia.qto && b(ia.qto.massa) > 0;
var ua = ta ? U("estrutura-metalica-kg|estrutura", { regra: "estrutura-metalica-kg", disc: "estrutura", nome: "Estrutura metálica (perfis, chapas e ligações) — por peso", medida: "massa", unidade: "kg", termos: ["estrutura", "metalica"],
aviso: "o orçamento COMPLETO da estrutura metálica (fornecimento, fabricação e montagem por kg, ligações, pintura, içamento e frete, tudo com preço) sai em Metálica › Fabricação › Pintura e peso › Orçamento da estrutura (por peso) — lance um OU outro, não os dois" })
: U("estrutura-metalica|estrutura", { regra: "estrutura-metalica", disc: "estrutura", nome: "Estrutura metálica (perfis/chapas)", medida: "comprimento", unidade: "m", termos: ["estrutura", "metalica"], aviso: "peça de aço sem massa no modelo: medida pelo comprimento — informe a massa (ou o perfil do catálogo) para orçar por kg" });
if (ta) ua.memorialExtra = "Peso = massa de cada peça (geometria × 7 850 kg/m³ do editor, ou IfcQuantityWeight do IFC) — o mesmo do Peso das peças e do içamento.";
V(ua, ia);
return;
}
var va = ia.qto && ia.qto.fechamento;
if (va) {
T.alvenaria = (T.alvenaria || 0) + 1;
var wa = U("fechamento-fachada|" + va.descricao, { regra: "fechamento-fachada", disc: "alvenaria", nome: "Fechamento de fachada: " + va.descricao, medida: "area", unidade: "m²",
termos: va.termos || null, aviso: va.comp ? null : "sem composição SINAPI que corresponda a este fechamento: cotar com o fornecedor ou montar composição própria" });
V(wa, ia);
return;
}
var xa = w(ja);
if (!xa) {
T.diversos = (T.diversos || 0) + 1;
var ya = U("diversos|" + ja, { regra: "sem-regra", disc: "diversos", nome: "Elementos " + ja.replace(/^IFC/, ""), medida: "contagem", unidade: "un", termos: null, pendente: true, aviso: "tipo IFC sem regra do agente — identifique o serviço" });
V(ya, ia);
return;
}
var za = xa.disc, Aa = xa.nome, Ba = xa.termos, Ca = !!xa.pendente, Da = xa.aviso || null;
if (za === "@disciplina") {
var Ea = j[xa.id] || {};
var Fa = Ea[ia.disciplina];
if (Fa) { za = Fa.disc; Aa = Fa.nome; Ba = Fa.termos; }
else {
za = "diversos"; Aa = xa.nome.replace("@", "") + " (disciplina do modelo indefinida)"; Ba = null;
Ca = true; Da = "elemento MEP em modelo de disciplina \"" + (ia.disciplina || "não definida") + "\" — ajuste a disciplina no painel Modelos (ou identifique o serviço manualmente)";
}
}
T[za] = (T[za] || 0) + 1;
var Ga = U(xa.id + "|" + za, { regra: xa.id, disc: za, nome: Aa, medida: xa.medida, unidade: xa.unidade, termos: Ba, pendente: Ca, aviso: Da, estrut: xa.estrut });
V(Ga, ia);
});
var W = [];
Object.keys(S).forEach(function (ia) {
var ja = S[ia];
ja.fonte = B(ja._nIfc, ja.nEstimados, ja._nCont, ja.nSemMedida);
ja.quantidade = ja.medida === "contagem" ? ja.nElementos : c(ja.quantidade);
ja.fontes = {};
["area", "volume", "comprimento"].forEach(function (oa) {
var pa = ja._gr[oa];
ja.fontes[oa] = B(pa.i, pa.e, 0, pa.s);
ja.somas[oa] = c(ja.somas[oa]); ja.somasIfc[oa] = c(ja.somasIfc[oa]);
});
delete ja._nIfc; delete ja._nCont; delete ja._gr;
W.push(ja);
if (G.cebola && ja.regra) {
var ka = (ja.regra === "carimbo-plugin" && ja.regraBase) ? ja.regraBase : ja.regra;
var la = null;
for (var ma = 0; ma < i.length; ma++) if (i[ma].id === ka) la = i[ma];
var na = ja.medida === "area" ? ja.quantidade : b(ja.somas.area);
if (la && la.deriva && na > 0) {
la.deriva.forEach(function (oa) {
var pa = ja.medida === "area" ? ja.fonte : (ja.fontes.area || ja.fonte);
W.push({
chave: oa.id + "|" + ia, regra: oa.id, disc: oa.disc, nome: oa.nome,
carimbo: null, medida: "area", unidade: oa.unidade, termos: oa.termos,
pendente: false, aviso: null,
somas: { area: c(na * (oa.fatorFaces ? G.faces : 1)), volume: 0, comprimento: 0, contagem: ja.nElementos },
somasIfc: { area: 0, volume: 0, comprimento: 0 },
fontes: { area: pa, volume: "sem-medida", comprimento: "sem-medida" },
quantidade: c(na * (oa.fatorFaces ? G.faces : 1)),
quantidadeBase: c(na), fator: oa.fatorFaces ? G.faces : 1,
derivadoDe: ja.nome, fonte: pa,
nElementos: ja.nElementos, nEstimados: ja.nEstimados, nSemMedida: ja.nSemMedida,
elementos: ja.elementos.slice()
});
});
}
}
});
if (G.estimarEstrutura) {
var X = W.some(function (ia) {
return ia.regra === "estrutura-armadura" || (ia.regra === "carimbo-plugin" && ia.regraBase === "estrutura-armadura");
});
if (X) N.push("Armadura MODELADA detectada no IFC — o aço paramétrico foi suprimido pra não contar duas vezes (valem as barras do modelo; a fôrma continua estimada).");
var Y = W.filter(function (ia) { return ia.estrut && !ia.derivadoDe && !ia.parametrico; });
Y.forEach(function (ia) {
var ja = o[ia.estrut]; if (!ja) return;
var ka = b(ia.somas.volume);
var la = (ia.fontes && ia.fontes.volume) || ia.fonte;
var ma = la === "ifc" ? "medido no IFC" : la === "misto" ? "parcialmente medido no IFC (parte estimada pela caixa envolvente)" : "ESTIMADO pela caixa envolvente";
var na = G.taxasAco[ia.estrut];
var oa = (ia.carimbo && ia.carimbo.codOrc) ? " — ATENÇÃO: se a composição carimbada (" + ia.carimbo.codOrc + ") já inclui armação/fôrma (concreto armado completo), desmarque este item" : "";
if (ka > 0 && na > 0 && !X) {
W.push({
chave: "aco|" + ia.chave, regra: "estrutura-aco-" + ia.estrut, disc: ia.disc,
nome: "Armação de aço — " + ja.rot + " (estimativa paramétrica " + na + " kg/m³)",
carimbo: null, medida: null, medidaBase: "volume", unidade: "kg", termos: ja.acoTermos,
pendente: false, parametrico: true,
aviso: "estimado por taxa paramétrica — substitua pelo quantitativo do projeto estrutural quando disponível" + oa,
somas: { area: 0, volume: c(ka), comprimento: 0, contagem: ia.nElementos },
somasIfc: { area: 0, volume: b(ia.somasIfc && ia.somasIfc.volume) || 0, comprimento: 0 },
fontes: { area: "sem-medida", volume: la, comprimento: "sem-medida" },
quantidade: c(ka * na), quantidadeBase: c(ka), fator: na,
memorialExtra: "ESTIMATIVA PARAMÉTRICA (sem quantitativos de projeto estrutural no IFC): taxa " + na + " kg/m³ — faixa usual da prática para " + ja.rot + ", ajustável no assistente — sobre volume " + ma + ". Substitua pelos quantitativos do projeto estrutural quando disponível.",
derivadoDe: null, fonte: "parametrico", nElementos: ia.nElementos, nEstimados: ia.nEstimados, nSemMedida: ia.nSemMedida,
elementos: ia.elementos.slice()
});
}
if (ia.somaForma > 0) {
var pa = ia.estrut === "laje" ? " Laje apoiada no solo (contrapiso/radier) NÃO tem fôrma de fundo — desmarque se for o caso." : "";
W.push({
chave: "forma|" + ia.chave, regra: "estrutura-forma-" + ia.estrut, disc: ia.disc,
nome: "Fôrma de madeira — " + ja.rot + " (pela geometria do modelo)",
carimbo: null, medida: "area", unidade: "m²", termos: ja.formaTermos,
pendente: false, parametrico: true,
aviso: (ia._formaSem > 0 ? ia._formaSem + " peça(s) sem caixa envolvente ficaram fora da fôrma — " : "") + "estimada pela geometria; confira com o projeto de fôrmas." + pa + oa,
somas: { area: c(ia.somaForma), volume: 0, comprimento: 0, contagem: ia.nElementos },
somasIfc: { area: 0, volume: 0, comprimento: 0 },
fontes: { area: "estimado", volume: "sem-medida", comprimento: "sem-medida" },
quantidade: c(ia.somaForma), quantidadeBase: c(ia.somaForma), fator: 1,
memorialExtra: "Fôrma estimada pela GEOMETRIA de cada peça, orientada pelo eixo vertical (" + (ia.estrut === "pilar" ? "perímetro da seção × altura" : ia.estrut === "viga" ? "fundo + 2 laterais × vão" : ia.estrut === "laje" ? "área de fundo (área medida do IFC quando disponível)" : "perímetro da planta × altura") + ") — sem projeto de fôrmas; substitua pelos quantitativos do projeto quando disponível.",
derivadoDe: null, fonte: "parametrico", nElementos: ia.nElementos, nEstimados: ia.nEstimados, nSemMedida: ia._formaSem,
elementos: ia.elementos.slice()
});
}
});
}
var Z = 0, _ = [], $ = 0;
W.forEach(function (ia) {
if (ia.disc !== "demolicao") return;
ia.elementos.forEach(function (ja) { _.push(ja); });
if (ia.medida === "volume" && (ia.fontes ? ia.fontes.volume === "ifc" : false)) Z += ia.quantidade;
else if (ia.somasIfc && b(ia.somasIfc.volume) > 0) { Z += b(ia.somasIfc.volume); if (ia.somasIfc.volume < ia.somas.volume - 0.01) $++; }
else $ += ia.nElementos || 1;
});
if (Z > 0 || _.length) {
var aa = {
chave: "demolicao|entulho", regra: "demolicao-entulho", disc: "demolicao",
nome: "Carga e remoção de entulho", carimbo: null, medida: "volume", unidade: "m³",
termos: ["entulho"], pendente: Z <= 0,
aviso: $ > 0 ? ("apenas o volume MEDIDO no IFC entrou na conta — " + $ + " demolição(ões) sem volume no IFC ficaram de fora; complete manualmente") : null,
somas: { area: 0, volume: c(Z * G.fatorEmpolamento), comprimento: 0, contagem: _.length },
somasIfc: { area: 0, volume: c(Z), comprimento: 0 },
fontes: { area: "sem-medida", volume: Z > 0 ? "ifc" : "sem-medida", comprimento: "sem-medida" },
quantidade: c(Z * G.fatorEmpolamento), quantidadeBase: c(Z), fator: G.fatorEmpolamento,
derivadoDe: null, fonte: "derivado", nElementos: _.length, nEstimados: 0, nSemMedida: $,
elementos: _.slice(0, 60)
};
if (Z > 0) W.push(aa);
else N.push("Demolição sem volume medido no IFC — o entulho NÃO foi estimado (a caixa envolvente mentiria o m³); acrescente manualmente.");
}
if (G.incluirLimpeza) {
var ba = 0, ca = [];
W.forEach(function (ia) {
var ja = ia.regra === "estrutura-laje" || (ia.regra === "carimbo-plugin" && ia.regraBase === "estrutura-laje");
if (ja) { ba += b(ia.somas.area); ia.elementos.forEach(function (ka) { ca.push(ka); }); }
});
if (ba > 0) {
W.push({
chave: "limpeza|final", regra: "limpeza-final", disc: "limpeza",
nome: "Limpeza final da obra", carimbo: null, medida: "area", unidade: "m²",
termos: ["limpeza", "final"], pendente: false, aviso: "área aproximada = Σ áreas de lajes do modelo",
somas: { area: c(ba), volume: 0, comprimento: 0, contagem: ca.length },
somasIfc: { area: 0, volume: 0, comprimento: 0 },
fontes: { area: "derivado", volume: "sem-medida", comprimento: "sem-medida" },
quantidade: c(ba), quantidadeBase: c(ba), fator: 1,
derivadoDe: null, fonte: "derivado", nElementos: ca.length, nEstimados: 0, nSemMedida: 0,
elementos: ca.slice(0, 60)
});
}
}
if (G.incluirPreliminares) {
W.push({
chave: "preliminares|adm", regra: "preliminares", disc: "preliminares",
nome: "Administração local / canteiro de obras", carimbo: null, medida: "contagem", unidade: "vb",
termos: ["administracao", "local"], pendente: true,
aviso: "não derivável do modelo — dimensione pelo prazo e porte da obra",
somas: { area: 0, volume: 0, comprimento: 0, contagem: 1 },
quantidade: 1, nElementos: 0, nEstimados: 0, nSemMedida: 0, elementos: [], fonte: "manual"
});
}
var da = [];
h.forEach(function (ia) {
var ja = W.filter(function (ka) { return ka.disc === ia.id; });
if (!ja.length) return;
ja.sort(function (ka, la) { return la.nElementos - ka.nElementos; });
da.push({ disciplina: ia.id, nome: ia.nome, cats: ia.cats, servicos: ja });
});
var ea = h.map(function (ia) {
var ja = T[ia.id] || 0;
var ka = ja > 0 || W.some(function (ma) { return ma.disc === ia.id; });
var la = null;
if (!ka && ia.esperada) la = "NENHUM elemento de " + ia.nome + " no modelo — modele no Revit ou acrescente manualmente ao orçamento.";
return { disciplina: ia.id, nome: ia.nome, presente: ka, nElementos: ja, aviso: la };
});
ea.forEach(function (ia) { if (ia.aviso) N.push("⚠️ " + ia.aviso); });
var fa = W.some(function (ia) { return ia.estrut && !ia.derivadoDe; });
var ga = W.some(function (ia) { return ia.parametrico; });
if (ga) N.push("Armadura e fôrma foram ESTIMADAS (taxas paramétricas kg/m³ + geometria das peças) por não haver projeto estrutural no IFC — os fatores estão declarados no memorial de cada item; substitua pelos quantitativos do projeto estrutural quando disponível.");
else if (fa) N.push("Forma e armadura de pilares/vigas/lajes NÃO são deriváveis do IFC (exigem projeto estrutural) — acrescente com as taxas do projeto, ou ligue a estimativa paramétrica no assistente.");
var ha = 0; W.forEach(function (ia) { if (!ia.derivadoDe && !ia.parametrico) ha += ia.nEstimados || 0; });
if (ha > 0) N.push(ha + " elemento(s) sem BaseQuantities: quantidade ESTIMADA pela caixa envolvente — revise antes de fechar preço.");
if (R.nSemMedida > 0) N.push(R.nSemMedida + " elemento(s) sem nenhuma medida — entraram só como contagem.");
if (R.nMobiliario > 0) N.push(R.nMobiliario + " elemento(s) de mobiliário ignorados (mobiliário não é serviço de obra — inclua como verba se for contratual).");
if (R.nExistentes > 0) N.push(R.nExistentes + " elemento(s) com fase “existente” preservados (reforma) — fora do orçamento, como deve ser.");
R.pctCarimbo = R.nOrcaveis > 0 ? Math.round(R.nCarimbados / R.nOrcaveis * 100) : 0;
return { etapas: da, cobertura: ea, resumo: R, avisos: N, opts: G };
}
};
a.Bimeap = D;
if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : globalThis);
