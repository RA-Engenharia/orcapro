/*RA:fdc1be55c1018bd57390bf3950e37f26:a2136489f68eabc2b331c3a4cea3f63b*/
(function (a) {
"use strict";
function b(Sa, Ta) {
if (a[Sa]) return a[Sa];
if (typeof require === "function") { try { return require(Ta); } catch (Ua) {} }
return null;
}
function c() { return b("BimIma", "./bimima.js"); }
function d(Sa, Ta) { if (Sa == null || Sa === "") return Ta; var Ua = Number(Sa); return isFinite(Ua) ? Ua : Ta; }
function e(Sa) { return typeof Sa === "number" && isFinite(Sa); }
function f(Sa) { return Math.round(Sa * 10000) / 10000; }
function g(Sa) { return Math.round(Sa * 1e6) / 1e6; }
function h(Sa, Ta) { return Sa && Sa.regua ? f(Ta) : Ta; }
function i(Sa, Ta) { return l(Sa.pinturas).filter(function (Ua) { return !!Ua.rev === Ta; }); }
function j(Sa, Ta) { var Ua = i(Sa, Ta); return Ua.length ? h(Sa, Ua.reduce(function (Va, Wa) { return Va + d(Wa.area, 0); }, 0)) : null; }
function k(Sa, Ta) {
var Ua = i(Sa, Ta); if (!Ua.length) return null;
return Ua.map(function (Va) { return m(Va.rotuloFace) + ": " + m(Va.material) + " " + String(f(Va.area)).replace(".", ",") + " m²"; }).join("; ");
}
function l(Sa) { return Array.isArray(Sa) ? Sa : []; }
function m(Sa) { return Sa == null ? "" : String(Sa); }
function n(Sa) { return Sa == null ? Sa : JSON.parse(JSON.stringify(Sa)); }
function o(Sa, Ta) { return !!Sa && Object.prototype.hasOwnProperty.call(Sa, Ta); }
function p(Sa) { return Sa === null || typeof Sa === "string" || typeof Sa === "boolean" || e(Sa); }
var q = [
"Restrições", "Regras de cálculo", "Construção", "Gráficos", "Materiais e acabamentos", "Elétrica", "Mecânica", "Mecânica – Vazão", "Estrutural",
"Água dentro",
"Posição geométrica", "Definição de seção transversal", "Geometria do corte estrutural", "Análise estrutural",
"Espelhos", "Pisos", "Suportes", "Corrimão superior", "Corrimão 1", "Corrimão 2",
"Cotas", "Dados de identidade", "Fases", "Parâmetros do projeto", "Parâmetros IFC", "Outros", "Referência"
];
var r = {
comprimento: { un: "m", casas: 2, num: true }, area: { un: "m²", casas: 2, num: true }, volume: { un: "m³", casas: 3, num: true },
angulo: { un: "°", casas: 2, num: true }, inclinacao: { un: "%", casas: 1, num: true }, massa: { un: "kg", casas: 2, num: true },
secao: { un: "", casas: 2, num: true }, inteiro: { un: "", casas: 0, num: true }, numero: { un: "", casas: 3, num: true },
simnao: { un: "" }, texto: { un: "" }, material: { un: "" }, nivel: { un: "" }, fase: { un: "" }, lista: { un: "" },
materialProjeto: { un: "" }
};
var s = ["Existente", "Construção nova"];
var t = {
paredeAltura: { min: 0.3, max: 8 }, lajeEspessura: { min: 0.05, max: 0.4 }, pilarAltura: { min: 0.3, max: 20 },
coberturaInclinacao: { min: 1, max: 300 }, coberturaBeiral: { min: 0, max: 3 }, coberturaEspessura: { min: 0.02, max: 0.5 },
escadaDesnivel: { min: 0.3, max: 12 }, escadaEmax: { min: 0.12, max: 0.25 }, escadaPmin: { min: 0.15, max: 0.6 }, escadaLargura: { min: 0.6, max: 4 },
guardaAltura: { min: 0.5, max: 2 }, guardaEspac: { min: 0.2, max: 3 },
forroDesloc: { min: -200, max: 200 }, forroInclinacao: { min: 0, max: 60 },
telhadoDesloc: { min: -200, max: 200 }, fundDesloc: { min: -50, max: 50 }, fundDim: { min: 0.05, max: 50 }, fundAltura: { min: 0.05, max: 10 }
};
function u(Sa) { return Sa.el || {}; }
function v(Sa) { return Sa.m || {}; }
var w = /^RA_(GRAUTE_|PAREDE_(AREA_FORA|AREA_DENTRO|AREA_FORMA|CAMADAS|AREA_VIRADA|AREA_PINTADA|PINTURA|AREA_REVESTIDA|REVESTIMENTO)$)/;
function x(Sa) { return !!(u(Sa).graute && u(Sa).graute.ativo); }
function y(Sa) {
var Ta = b("BimGraute", "./bimgraute.js");
return Ta && Ta.config ? Ta.config(u(Sa)) : { familia: null, espacamento: null, bitola: 0, barras: null, fgk: null, transpasse: null, areaFuro: null, origem: {} };
}
function z(Sa) { return Sa.nivel && e(Number(Sa.nivel.elevacao)) ? Number(Sa.nivel.elevacao) : 0; }
function A(Sa) { return Sa.nivel ? m(Sa.nivel.nome) : null; }
function B(Sa) { return u(Sa).material === "aco"; }
function C(Sa) {
if (!Sa || Sa.regua) { var Ta = b("ConcProps", "./concprops.js"); return Ta && Sa ? Ta.fisica(Sa) : null; }
if (Sa._cf !== undefined) return Sa._cf;
var Ua = b("ConcProps", "./concprops.js");
Sa._cf = Ua ? Ua.fisica(Sa) : null;
return Sa._cf;
}
function D(Sa, Ta) { return Sa.catPerfil && e(Sa.catPerfil[Ta]) ? Sa.catPerfil[Ta] : null; }
function E(Sa, Ta) { var Ua = u(Sa).perfil; return Ua && e(Number(Ua[Ta])) ? Number(Ua[Ta]) : null; }
function F(Sa) { var Ta = u(Sa); return d(Ta.cy, 0) - d(Ta.altura, 0) / 2; }
function G(Sa) { var Ta = u(Sa); return Ta.basePilar != null ? d(Ta.basePilar, 0) : d(Ta.cy, 0) - d(Ta.altura, 0) / 2; }
function H(Sa) { var Ta = u(Sa); return Ta.topoViga != null ? d(Ta.topoViga, 0) : d(Ta.cy, 0) + d(Ta.altura, 0) / 2; }
function I(Sa) { var Ta = u(Sa); return d(Ta.cy, 0) + d(Ta.altura, 0) / 2; }
function J(Sa, Ta) { var Ua = u(Sa); return e(Ua.deslocBase) ? Ua.deslocBase : f(Ta - z(Sa)); }
function K(Sa) { var Ta = u(Sa); return (Ta.escada && Ta.escada.calc) || {}; }
function L(Sa) { var Ta = u(Sa); return (Ta.escada && Ta.escada.par) || {}; }
function M(Sa) { var Ta = u(Sa); return (Ta.guarda && Ta.guarda.par) || {}; }
function N(Sa) { return (Sa.av && Sa.av.abertura) || null; }
function O(Sa, Ta) { var Ua = Sa.av && Sa.av.valores; return Ua && o(Ua, Ta) ? Ua[Ta] : null; }
function P(Sa) { return String(Math.round(Sa * 10000) / 10).replace(".", ","); }
var Q = {
materialProjeto: function (Sa) {
var Ta = m(u(Sa).materialProj); if (!Ta) return "<Por categoria>";
var Ua = a.BimMateriaisUI, Va = null;
try { Va = Ua && Ua.porId ? Ua.porId(Ta) : null; } catch (Wa) { Va = null; }
return Va ? m(Va.nome) : Ta;
},
mepComprimento: function (Sa) { return e(u(Sa).comprimento) ? u(Sa).comprimento : null; },
mepComprimentoH: function (Sa) { return e(u(Sa).comprimentoH) ? u(Sa).comprimentoH : null; },
mepDesnivel: function (Sa) { return e(u(Sa).desnivel) ? u(Sa).desnivel : null; },
mepInclinacao: function (Sa) { return e(u(Sa).inclinacao) ? u(Sa).inclinacao : null; },
mepElevIni: function (Sa) { return e(u(Sa).elevIni) ? f(u(Sa).elevIni) : null; },
mepElevFim: function (Sa) { return e(u(Sa).elevFim) ? f(u(Sa).elevFim) : null; },
mepDn: function (Sa) { return e(u(Sa).dn) ? u(Sa).dn : null; },
volMaterial: function (Sa) { return m(u(Sa).material) || null; },
volVolume: function (Sa) { var Ta = u(Sa).medidas; return Ta && e(Ta.volume) ? Ta.volume : null; },
volArea: function (Sa) { var Ta = u(Sa).medidas; return Ta && e(Ta.area) ? Ta.area : null; },
volTemAgua: function (Sa) { return !!u(Sa).agua; },
volAguaAltura: function (Sa) { return S(Sa, "altura"); },
volAguaLitros: function (Sa) { return S(Sa, "litros"); },
volAguaPct: function (Sa) { return S(Sa, "pct"); },
volAguaCapacidade: function (Sa) { return S(Sa, "capacidade"); },
volAguaPeso: function (Sa) { return S(Sa, "pesoKg"); },
volAguaAviso: function (Sa) { var Ta = u(Sa).aguaCheia; return Ta ? (Ta.ok ? (Ta.avisos || []).join(" ") || null : "Sem água: " + m(Ta.motivo) + ".") : null; },
mepTamanho: function (Sa) { return u(Sa).tamanho != null ? m(u(Sa).tamanho) : null; },
mepLargura: function (Sa) { return e(u(Sa).largura) ? u(Sa).largura : null; },
mepAltura: function (Sa) { return e(u(Sa).altura) ? u(Sa).altura : null; },
mepAngulo: function (Sa) { return e(u(Sa).angulo) ? u(Sa).angulo : null; },
mepFaceAFace: function (Sa) { return e(u(Sa).faceAFace) ? u(Sa).faceAFace : null; },
mepSistema: function (Sa) { return m(u(Sa).sistemaNome) || null; },
mepAbrev: function (Sa) { return m(u(Sa).sistemaAbrev) || null; },
mepNomeSistema: function (Sa) { return m(u(Sa).nomeSistema) || null; },
mepCodigoSistema: function (Sa) { return m(u(Sa).codigoSistema) || null; },
mepMaterial: function (Sa) { return m(u(Sa).material) || null; },
mepSegmento: function (Sa) { return m(u(Sa).segmento) || null; },
mepAplicacao: function (Sa) { return m(u(Sa).aplicacao) || null; },
mepTipoConexao: function (Sa) { return m(u(Sa).tipoConexao) || null; },
mepVariante: function (Sa) { return m(u(Sa).variante) || null; },
mepTrechos: function (Sa) { return m(u(Sa).ramos || u(Sa).trechos) || null; },
mepCodigo: function (Sa) { var Ta = u(Sa); return Ta.codigo ? m(Ta.codigo) : (Ta.situacao === "pendente" ? "pendente" : null); },
mepTipoSistema: function (Sa) { return m(u(Sa).sistemaNome) || null; },
mepCodigoFam: function (Sa) {
var Ta = b("BimInst", "./biminst.js"); if (!Ta || !Ta.familiaMep || !Sa.av) return null;
var Ua = Ta.familiaMep(Sa.av, Sa.el); if (!Ua) return null;
var Va = Ta.sinapiDe(Ua); return Va.status === "ok" ? Va.codigo : "pendente";
},
mepItemFam: function (Sa) {
var Ta = b("BimInst", "./biminst.js"); if (!Ta || !Ta.familiaMep || !Sa.av) return null;
var Ua = Ta.familiaMep(Sa.av, Sa.el); return Ua ? Ta.rotuloItem(Ua) : null;
},
marca: function (Sa) { var Ta = u(Sa); return Ta.marca && !Sa.marcaDaPlanta ? m(Ta.marca) : (Sa.marcaAuto || null); },
marcaTipo: function (Sa) { var Ta = Sa.tipo && Sa.tipo.valores; return Ta && Ta.marcaTipo ? m(Ta.marcaTipo) : (Sa.marcaTipoAuto || null); },
tipoNome: function (Sa) { return Sa.tipoNome || null; },
tipoId: function (Sa) { return Sa.tipoId || null; },
categoriaNome: function (Sa) { return Sa.reg ? Sa.reg.nome : null; },
familiaNome: function (Sa) { return Sa.familiaNome || null; },
familiaETipo: function (Sa) { return (Sa.familiaNome || "") + ": " + (Sa.tipoNome || ""); },
ifcEntidade: function (Sa) { return Sa.reg ? Sa.reg.ifc : null; },
ifcExporta: function () { return "Por tipo"; },
ifcGuid: function (Sa) { return Sa.ifcGuid || null; },
hospedeiro: function (Sa) { var Ta = u(Sa); return Ta.host && Ta.host.id != null ? String(Ta.host.id) : null; },
nivelNome: A,
paredeComprimento: function (Sa) { return h(Sa, d(u(Sa).comprimento, 0)); },
paredeComprimentoLiq: function (Sa) { return v(Sa).comprimento != null ? v(Sa).comprimento : null; },
paredeArea: function (Sa) { return v(Sa).area != null ? v(Sa).area : null; },
paredeVolume: function (Sa) { return v(Sa).volume != null ? v(Sa).volume : null; },
paredeAreaFora: function (Sa) { return v(Sa).areaFora != null ? h(Sa, v(Sa).areaFora + (Sa.virada ? Sa.virada.fora : 0)) : null; },
paredeAreaDentro: function (Sa) { return v(Sa).areaDentro != null ? h(Sa, v(Sa).areaDentro + (Sa.virada ? Sa.virada.dentro : 0)) : null; },
paredeLinhaLoc: function (Sa) { var Ta = u(Sa).linhaLoc, Ua = Sa.linhasLoc || []; for (var Va = 0; Va < Ua.length; Va++) if (Ua[Va].v === (Ta || 0)) return Ua[Va].nome; return "Linha central da parede"; },
paredeWfEspac: function (Sa) { var Ta = Sa.tipo && Sa.tipo.valores, Ua = u(Sa).tipoParede && u(Sa).tipoParede.wf; if (Ta && Ta.wfEspac != null && Ta.wfEspac !== "") return m(Ta.wfEspac); return Ua ? String(Ua.espac) : null; },
paredeWfPregoBorda: function (Sa) { var Ta = Sa.tipo && Sa.tipo.valores, Ua = u(Sa).tipoParede && u(Sa).tipoParede.wf; if (Ta && Ta.wfPregoBorda != null && Ta.wfPregoBorda !== "") return m(Ta.wfPregoBorda); return Ua ? String(Ua.espOsbBorda != null ? Ua.espOsbBorda : 150) : null; },
paredeWfOsb: function (Sa) { var Ta = Sa.tipo && Sa.tipo.valores, Ua = u(Sa).tipoParede && u(Sa).tipoParede.wf; if (Ta && Ta.wfOsbE != null && Ta.wfOsbE !== "") return m(Ta.wfOsbE); return Ua ? String(Ua.osbE).replace(".", ",") : null; },
paredeWfCanto: function (Sa) { var Ta = Sa.tipo && Sa.tipo.valores, Ua = u(Sa).tipoParede && u(Sa).tipoParede.wf, Va = Ta && Ta.wfCanto ? Ta.wfCanto : (Ua ? Ua.canto : null); return Va ? (Va === "bloco" ? "Bloco" : "3 montantes") : null; },
paredeVirarExt: function (Sa) { var Ta = Sa.tipo && Sa.tipo.valores, Ua = u(Sa).virar; if (Ta && Ta.virarExtremidades) return m(Ta.virarExtremidades); return Ua && Ua.ext ? (Ua.ext === "fora" ? "Exterior" : "Interior") : "Nenhum"; },
paredeVirarIns: function (Sa) { var Ta = Sa.tipo && Sa.tipo.valores, Ua = u(Sa).virar; if (Ta && Ta.virarInsercoes) return m(Ta.virarInsercoes); return Ua && Ua.ins ? ({ fora: "Exterior", dentro: "Interior", ambos: "Ambos" })[Ua.ins] || "Não virar" : "Não virar"; },
paredeAreaVirada: function (Sa) { var Ta = Sa.virada; return Ta && (Ta.fora + Ta.dentro) > 0 ? h(Sa, Ta.fora + Ta.dentro) : null; },
uniaoGeo: function (Sa) {
var Ta = l(u(Sa).uniaoGeo), Ua = l(u(Sa).avisosUniao);
if (!Ta.length && !Ua.length) return null;
return Ta.map(function (Va) { return (Va.corta ? "corta " : "cortada por ") + m(Va.com) + " (" + String(f(Va.volume)).replace(".", ",") + " m³)"; }).concat(Ua).join("; ");
},
areaPintada: function (Sa) { return j(Sa, false); },
pinturaTexto: function (Sa) { return k(Sa, false); },
areaRevestida: function (Sa) { return j(Sa, true); },
revestTexto: function (Sa) { return k(Sa, true); },
paredeAreaVaos: function (Sa) { return h(Sa, d(Sa.areaVaos, 0)); },
grauteAtivo: function (Sa) { return !!(u(Sa).graute && u(Sa).graute.ativo); },
grauteFamilia: function (Sa) { return x(Sa) ? y(Sa).familia : null; },
grauteEspacamento: function (Sa) { return x(Sa) ? y(Sa).espacamento : null; },
grauteBitola: function (Sa) { var Ta = d(y(Sa).bitola, 0); return x(Sa) && Ta > 0 ? Ta.toFixed(1).replace(".", ",") + " mm" : null; },
grauteBarras: function (Sa) { return x(Sa) ? y(Sa).barras : null; },
grauteFgk: function (Sa) { var Ta = y(Sa).fgk; return x(Sa) && Ta != null ? Ta + " MPa" : null; },
grauteTranspasse: function (Sa) { var Ta = y(Sa).transpasse; return x(Sa) && Ta != null ? Ta : null; },
grauteAreaFuro: function (Sa) { var Ta = y(Sa).areaFuro; return x(Sa) && Ta != null ? Ta : null; },
grautePontos: function (Sa) { return Sa.graute ? Sa.graute.n : null; },
grauteVolume: function (Sa) { return Sa.graute ? h(Sa, Sa.graute.volumeExato || 0) : null; },
grauteAcoComprimento: function (Sa) { return Sa.graute ? h(Sa, Sa.graute.acoComprimentoExato || 0) : null; },
grauteAcoPeso: function (Sa) { return Sa.graute ? h(Sa, Sa.graute.acoKgExato || 0) : null; },
grauteConferir: function (Sa) {
if (!Sa.graute) return null;
var Ta = y(Sa).origem || {}, Ua = [];
["espacamento", "transpasse", "areaFuro"].forEach(function (Va) { if (Ta[Va] && Ta[Va] !== "projeto") Ua.push(Va === "espacamento" ? "espaçamento (padrão)" : Va === "transpasse" ? "transpasse (" + Ta[Va] + ")" : "área do furo (" + Ta[Va] + ")"); });
return (Ua.length ? "Conferir na NBR 16868-1 e no projeto: " + Ua.join("; ") : "Valores informados pelo projeto") + (Sa.graute.avisos && Sa.graute.avisos.length ? ". " + Sa.graute.avisos.join("; ") : "");
},
paredeAreaBruta: function (Sa) { return v(Sa).areaBruta != null ? v(Sa).areaBruta : null; },
paredeAreaForma: function (Sa) { return v(Sa).areaForma != null ? v(Sa).areaForma : null; },
paredeDeslocBase: function (Sa) { return J(Sa, F(Sa)); },
paredeRestricaoSuperior: function (Sa) { return Sa.nivelSup ? m(Sa.nivelSup.nome) : "Não conectada"; },
paredeDeslocSuperior: function (Sa) { var Ta = u(Sa); return e(Ta.deslocSuperior) ? Ta.deslocSuperior : 0; },
paredeTopoAnexado: function (Sa) { return !!u(Sa).anexarTopo; },
pecaDelimita: function (Sa) { return u(Sa).delimitaAmbiente !== false; },
falso: function () { return false; },
verdadeiro: function () { return true; },
paredeLargura: function (Sa) { return f(d(u(Sa).espessura, 0)); },
paredeEstrutura: function (Sa) {
var Ta = u(Sa).tipoParede;
if (!Ta || !l(Ta.camadas).length) return "Núcleo " + P(d(u(Sa).espessura, 0)) + " mm";
return l(Ta.camadas).map(function (Ua) { return m(Ua.rotulo) + " " + P(d(Ua.e, 0)) + " mm"; }).join(" + ");
},
paredeMaterialNucleo: function (Sa) {
var Ta = u(Sa).tipoParede, Ua = Ta && l(Ta.camadas).filter(function (Va) { return Va.face === "nucleo"; })[0];
return Ua && Ua.material ? m(Ua.material) : "<Por categoria>";
},
paredeCamadas: function (Sa) {
return l(Sa.camadas).map(function (Ta) { return m(Ta.rotulo) + " (" + Ta.face + "): " + String(f(Ta.area)).replace(".", ",") + " m²"; }).join("; ") || null;
},
lajeArea: function (Sa) { return v(Sa).area != null ? v(Sa).area : null; },
lajeVolume: function (Sa) { return v(Sa).volume != null ? v(Sa).volume : null; },
lajePerimetro: function (Sa) { return v(Sa).comprimento != null ? v(Sa).comprimento : null; },
lajeEspessura: function (Sa) { return f(d(u(Sa).altura, 0)); },
lajeTopo: function (Sa) { return f(I(Sa)); },
lajeFundo: function (Sa) { return f(I(Sa) - d(u(Sa).altura, 0)); },
lajeDeslocNivel: function (Sa) { return J(Sa, I(Sa)); },
lajeTipoPiso: function (Sa) { var Ta = u(Sa).tipoPiso; return Ta === "contrapiso" ? "Contrapiso sobre solo" : Ta === "radier" ? "Radier" : Ta === "laje" ? "Laje estrutural" : "Automático"; },
lajeEstrutura: function (Sa) { return "Laje maciça " + P(d(u(Sa).altura, 0)) + " mm"; },
lajeAreaFuros: function (Sa) { var Ta = u(Sa), Ua = !Sa.regua && Ta._exato; return Ta.areaFuros != null ? (Ua && e(Ua.areaFuros) ? Ua.areaFuros : h(Sa, d(Ta.areaFuros, 0))) : 0; },
lajeAreaForma: function (Sa) { return v(Sa).areaForma != null ? v(Sa).areaForma : null; },
concretoArmado: function () { return "Concreto armado"; },
forroArea: function (Sa) { return v(Sa).area != null ? v(Sa).area : null; },
forroAreaBruta: function (Sa) { return v(Sa).areaBruta != null ? v(Sa).areaBruta : null; },
forroPerimetro: function (Sa) { return v(Sa).comprimento != null ? v(Sa).comprimento : null; },
forroVolume: function (Sa) { return v(Sa).volume != null ? v(Sa).volume : null; },
forroAreaFuros: function (Sa) { return e(u(Sa).areaFuros) ? u(Sa).areaFuros : null; },
forroDeslocNivel: function (Sa) { return e(u(Sa).deslocNivelEf) ? u(Sa).deslocNivelEf : null; },
forroCota: function (Sa) { return e(u(Sa).cota) ? f(u(Sa).cota) : null; },
forroInclinacao: function (Sa) { return e(u(Sa).inclinacao) ? u(Sa).inclinacao : 0; },
forroDirInclinacao: function (Sa) { return e(u(Sa).dirInclinacao) ? u(Sa).dirInclinacao : 0; },
forroModo: function (Sa) { return u(Sa).modo === "automatico" ? "Automático (pelas paredes)" : "Desenhado (contorno)"; },
forroEspessura: function (Sa) { var Ta = u(Sa).tipoForro; return Ta && e(Ta.espessura) ? Ta.espessura : null; },
rodapeAltura: function (Sa) { return e(u(Sa).altura) ? u(Sa).altura : null; },
rodapeEspessura: function (Sa) { return e(u(Sa).espessura) ? u(Sa).espessura : null; },
rodapeEmbutido: function (Sa) { return !!u(Sa).embutido; },
rodapeFace: function (Sa) { var Ta = u(Sa).conjuntoFace; return Ta === "ambas" ? "Ambas" : (Ta === "fora" ? "Fora" : "Dentro"); },
rodapeMaterial: function (Sa) { var Ta = u(Sa); return Ta.conjuntoMaterial && Ta.conjuntoMaterial !== "piso" ? m(Ta.conjuntoMaterial) : "Igual ao piso"; },
rodapeMaterialEfetivo: function (Sa) { var Ta = m(u(Sa).material); return Ta || "<Sem piso nomeado: neutro>"; },
rodapeArea: function (Sa) { return v(Sa).area != null ? v(Sa).area : null; },
rodapeVolume: function (Sa) { return v(Sa).volume != null ? v(Sa).volume : null; },
rodapeComprimento: function (Sa) { return e(u(Sa).comprimento) ? u(Sa).comprimento : null; },
rodapeFaceDaParede: function (Sa) { return u(Sa).face === "fora" ? "Fora" : "Dentro"; },
rodapeParede: function (Sa) { return m(u(Sa).paredeId); },
rodapeAmbiente: function (Sa) { return u(Sa).ambienteId != null ? m(u(Sa).ambienteId) : "—"; },
forroEstrutura: function (Sa) {
var Ta = u(Sa).tipoForro;
return Ta ? l(Ta.camadas).map(function (Ua) { return m(Ua.rotulo) + " " + P(d(Ua.e, 0)) + " mm"; }).join(" + ") : null;
},
forroMaterial: function (Sa) { var Ta = u(Sa).tipoForro, Ua = Ta && l(Ta.camadas)[0]; return Ua && Ua.material ? m(Ua.material) : "<Por categoria>"; },
teDesloc: function (Sa) { return e(u(Sa).deslocBaseEf) ? u(Sa).deslocBaseEf : 0; },
teBeiral: function (Sa) { return u(Sa).modo === "extrusao" ? null : (e(u(Sa).beiralEf) ? u(Sa).beiralEf : d(u(Sa).beiral, 0)); },
teModo: function (Sa) { return u(Sa).modo === "extrusao" ? "Por extrusão" : "Por perímetro"; },
teCorte: function () { return "Corte em prumo"; },
teInclinacao: function (Sa) { return u(Sa).modo === "extrusao" ? null : d(u(Sa).inclinacao, 30); },
teInclinacoes: function (Sa) {
var Ta = u(Sa); if (Ta.modo === "extrusao") return null;
return l(Ta.contorno).map(function (Ua) { return Ua && Ua.d === false ? "-" : String(e(Number(Ua && Ua.i)) && Ua.i !== null ? Number(Ua.i) : d(Ta.inclinacao, 30)).replace(".", ","); }).join(";") || null;
},
teArea: function (Sa) { return v(Sa).area != null ? v(Sa).area : null; },
teProjecao: function (Sa) { return v(Sa).areaProjecao != null ? v(Sa).areaProjecao : null; },
teVolume: function (Sa) { return v(Sa).volume != null ? v(Sa).volume : null; },
teAcoKgConj: function (Sa) { return u(Sa).conjunto && v(Sa).acoKg != null ? v(Sa).acoKg : null; },
teContraventoKg: function (Sa) { return u(Sa).conjunto && v(Sa).contraventoKg != null ? v(Sa).contraventoKg : null; },
teCalcoKg: function (Sa) { return u(Sa).conjunto && v(Sa).calcoKg != null ? v(Sa).calcoKg : null; },
teContrarrufoM: function (Sa) { return u(Sa).conjunto && v(Sa).contrarrufoM != null ? v(Sa).contrarrufoM : null; },
teCumeeira: function (Sa) { return v(Sa).comprimento != null ? v(Sa).comprimento : null; },
teEspigao: function (Sa) { return v(Sa).espigao != null ? v(Sa).espigao : null; },
teRincao: function (Sa) { return v(Sa).rincao != null ? v(Sa).rincao : null; },
teBeiralComp: function (Sa) { return v(Sa).beiral != null ? v(Sa).beiral : null; },
teEmpena: function (Sa) { return v(Sa).empena != null ? v(Sa).empena : null; },
teAguas: function (Sa) { return e(u(Sa).nAguas) ? u(Sa).nAguas : null; },
teCotaCumeeira: function (Sa) { return e(u(Sa).cotaCumeeira) ? u(Sa).cotaCumeeira : null; },
teCotaApoio: function (Sa) { return e(u(Sa).cotaApoio) ? u(Sa).cotaApoio : null; },
teUnir: function (Sa) { return u(Sa).unir != null ? m(u(Sa).unir) : null; },
teSeguir: function (Sa) { var Ta = u(Sa); if (Ta.modo === "extrusao") return null; return l(Ta.contorno).some(function (Ua) { return Ua && Ua.pr != null && Ua.pr !== ""; }) ? "Sim" : "Não"; },
pcSeguir: function (Sa) { var Ta = u(Sa); if (Ta.modo === "automatico" || l(Ta.contorno).length < 3 || l(Ta.contorno).some(function (Ua) { return Ua && Ua.m; })) return null; return l(Ta.contorno).some(function (Ua) { return Ua && Ua.pr != null && Ua.pr !== ""; }) ? "Sim" : "Não"; },
pcSeguirN: function (Sa) { var Ta = u(Sa); if (Ta.modo === "automatico" || l(Ta.contorno).length < 3 || l(Ta.contorno).some(function (Va) { return Va && Va.m; })) return null; var Ua = l(Ta.contorno).filter(function (Va) { return Va && Va.pr != null && Va.pr !== ""; }).length; return Ua + " de " + l(Ta.contorno).length + " arestas seguem paredes"; },
imaSeguir: function (Sa) { var Ta = c(); var Ua = u(Sa); if (!Ta || !Ta.tipoDe || !Ta.tipoDe(Ua)) return null; return Ta.temIma(Ua) ? "Sim" : "Não"; },
imaSeguirN: function (Sa) { var Ta = c(); var Ua = u(Sa); if (!Ta || !Ta.tipoDe || !Ta.tipoDe(Ua)) return null; var Va = Ta.resumo(Ua); return Va.ligadas + " de " + Va.total + (Ta.tipoDe(Ua) === "pilar" ? " paredes do canto" : " pontas") + " seguem paredes"; },
teSeguirN: function (Sa) { var Ta = u(Sa); if (Ta.modo === "extrusao") return null; var Ua = l(Ta.contorno).filter(function (Va) { return Va && Va.pr != null && Va.pr !== ""; }).length; return Ua + " de " + l(Ta.contorno).length + " arestas seguem paredes"; },
teModelo: function (Sa) { var Ta = u(Sa).pacote; return Ta && Ta.rotulo ? m(Ta.rotulo) : (u(Sa).modelo ? m(u(Sa).modelo) : "sem estrutura (só o telhado)"); },
teAvisosModelo: function (Sa) { var Ta = u(Sa).pacote; return Ta && l(Ta.avisos).length ? l(Ta.avisos).join(" | ") : null; },
teAreaRemovida: function (Sa) { return e(u(Sa).areaRemovidaUniao) ? u(Sa).areaRemovidaUniao : null; },
teEspessura: function (Sa) { var Ta = u(Sa).tipoTelhado; return Ta && e(Ta.espessura) ? Ta.espessura : null; },
teEstrutura: function (Sa) { var Ta = u(Sa).tipoTelhado; return Ta ? l(Ta.camadas).map(function (Ua) { return m(Ua.rotulo) + " " + P(d(Ua.e, 0)) + " mm"; }).join(" + ") : null; },
teMaterial: function (Sa) { var Ta = u(Sa).tipoTelhado, Ua = Ta && l(Ta.camadas)[0]; return Ua && Ua.material ? m(Ua.material) : "<Por categoria>"; },
plMaterial: function (Sa) { var Ta = u(Sa), Ua = l(Ta.camadas).filter(function (Va) { return Va && Va.face === "nucleo"; })[0] || l(Ta.camadas)[0]; return Ua && Ua.material ? m(Ua.material) : (Ta.herdar ? "Da parede de baixo" : "Alvenaria"); },
plEspessura: function (Sa) { return u(Sa).espessuraEf != null ? u(Sa).espessuraEf : null; },
plAltura: function (Sa) { var Ta = u(Sa); return e(Ta.topo) && e(Ta.base) ? Ta.topo - Ta.base : null; },
plBase: function (Sa) { return u(Sa).base != null ? u(Sa).base : null; },
plTopo: function (Sa) { return u(Sa).topo != null ? u(Sa).topo : null; },
plComprimento: function (Sa) { return u(Sa).comprimento != null ? u(Sa).comprimento : null; },
plArea: function (Sa) { return u(Sa).area != null ? u(Sa).area : null; },
plVolume: function (Sa) { return u(Sa).volume != null ? u(Sa).volume : null; },
plTelhado: function (Sa) { return u(Sa).telhado != null ? m(u(Sa).telhado) : null; },
boTipo: function (Sa) { var Ta = { calha: "Calha", rufo: "Rufo", testeira: "Testeira", intradorso: "Intradorso (forro do beiral)" }; return Ta[u(Sa).tipoBorda] || null; },
boTelhado: function (Sa) { return u(Sa).telhado != null ? m(u(Sa).telhado) : null; },
boArestas: function (Sa) { return l(u(Sa).arestas).map(function (Ta) { return String(Number(Ta) + 1); }).join(", ") || null; },
boComprimento: function (Sa) { return v(Sa).comprimento != null ? v(Sa).comprimento : null; },
boArea: function (Sa) { return v(Sa).area != null ? v(Sa).area : null; },
boLargura: function (Sa) { return e(u(Sa).larguraEf) ? u(Sa).larguraEf : null; },
boAltura: function (Sa) { return e(u(Sa).alturaEf) ? u(Sa).alturaEf : null; },
fuTipo: function (Sa) { return u(Sa).rotuloTipo || null; },
fuDesloc: function (Sa) { return d(u(Sa).deslocTopo, 0); },
fuTopo: function (Sa) { return e(u(Sa).cotaTopo) ? u(Sa).cotaTopo : null; },
fuFundo: function (Sa) { return e(u(Sa).cotaFundo) ? u(Sa).cotaFundo : null; },
fuLargura: function (Sa) { return e(Number(u(Sa).largura)) ? Number(u(Sa).largura) : null; },
fuComprimento: function (Sa) { return e(Number(u(Sa).comprimento)) ? Number(u(Sa).comprimento) : null; },
fuAltura: function (Sa) { return e(Number(u(Sa).altura)) ? Number(u(Sa).altura) : null; },
fuAlturaBase: function (Sa) { return u(Sa).chanfrada ? u(Sa).alturaBaseEf : null; },
fuLarguraTopo: function (Sa) { return u(Sa).chanfrada ? u(Sa).larguraTopoEf : null; },
fuComprimentoTopo: function (Sa) { return u(Sa).chanfrada ? u(Sa).comprimentoTopoEf : null; },
fuNEstacas: function (Sa) { return e(u(Sa).nEstacasEf) ? u(Sa).nEstacasEf : null; },
fuDiametro: function (Sa) { return e(u(Sa).diametroEf) ? u(Sa).diametroEf : null; },
fuCompEstaca: function (Sa) { return e(u(Sa).comprimentoEstacaEf) ? u(Sa).comprimentoEstacaEf : null; },
fuEspacamento: function (Sa) { return e(u(Sa).espacamentoEf) ? u(Sa).espacamentoEf : null; },
fuVolume: function (Sa) { return v(Sa).volume != null ? v(Sa).volume : null; },
fuForma: function (Sa) { return v(Sa).areaForma != null ? v(Sa).areaForma : null; },
fuAreaBase: function (Sa) { return v(Sa).area != null ? v(Sa).area : null; },
fuComprimentoPeca: function (Sa) { return v(Sa).comprimento != null && v(Sa).comprimento > 0 ? v(Sa).comprimento : null; },
fuEscavacao: function (Sa) { return v(Sa).escavacao != null ? v(Sa).escavacao : null; },
fuReaterro: function (Sa) { return v(Sa).reaterro != null ? v(Sa).reaterro : null; },
fuLastro: function (Sa) { return v(Sa).lastro != null ? v(Sa).lastro : null; },
fuLastroArea: function (Sa) { return v(Sa).lastroArea != null ? v(Sa).lastroArea : null; },
fuAco: function (Sa) { return v(Sa).aco != null ? v(Sa).aco : null; },
fuEstacas: function (Sa) { return v(Sa).estacas != null ? v(Sa).estacas : (u(Sa).tipoFundacao === "estaca" && v(Sa).comprimento != null ? v(Sa).comprimento : null); },
fuVolEstacas: function (Sa) { return v(Sa).volumeEstacas != null ? v(Sa).volumeEstacas : null; },
fuAcoEstacas: function (Sa) { return v(Sa).acoEstacas != null ? v(Sa).acoEstacas : null; },
fuProfEsc: function (Sa) { return e(u(Sa).profundidadeEscavacao) ? u(Sa).profundidadeEscavacao : null; },
fuTaxa: function (Sa) { return e(Number(u(Sa).taxaAco)) && u(Sa).taxaAco !== null ? Number(u(Sa).taxaAco) : null; },
fuTaxaEstaca: function (Sa) { return e(Number(u(Sa).taxaAcoEstaca)) && u(Sa).taxaAcoEstaca !== null ? Number(u(Sa).taxaAcoEstaca) : null; },
fuLastroEsp: function (Sa) { return e(u(Sa).lastroEf) ? u(Sa).lastroEf : null; },
fuFolga: function (Sa) { return e(u(Sa).folgaEf) ? u(Sa).folgaEf : 0; },
fuTerreno: function (Sa) { return d(u(Sa).terreno, 0); },
fuMaterial: function () { return "Concreto armado"; },
materialRotulo: function (Sa) { var Ta = Sa.materiais || {}, Ua = u(Sa).material || "concreto"; return Ta[Ua] ? Ta[Ua].rotulo : Ua; },
pilarComprimento: function (Sa) { return v(Sa).comprimento != null ? v(Sa).comprimento : null; },
pecaVolume: function (Sa) { return v(Sa).volume != null ? v(Sa).volume : null; },
pilarDeslocBase: function (Sa) { return J(Sa, G(Sa)); },
pilarNivelSup: function (Sa) { return Sa.nivelSup ? m(Sa.nivelSup.nome) : null; },
pilarDeslocSup: function (Sa) {
if (!Sa.nivelSup) return null;
var Ta = u(Sa); return e(Ta.deslocSuperior) ? Ta.deslocSuperior : f(G(Sa) + d(Ta.altura, 0) - d(Sa.nivelSup.elevacao, 0));
},
acoPeso: function (Sa) {
if (!B(Sa)) { var Ta = C(Sa); return Ta && Ta.pesoNominalKg != null ? h(Sa, Ta.pesoNominalKg) : null; }
var Ua = D(Sa, "A") != null ? D(Sa, "A") * 1e-6 : d(u(Sa).secaoArea, 0), Va = Sa.materiais && Sa.materiais.aco ? d(Sa.materiais.aco.rho, 7850) : 7850;
var Wa = u(Sa).tipo === "pilar" ? d(u(Sa).comprimentoPilar, 0) : d(u(Sa).comprimentoViga, 0);
return h(Sa, Ua * Wa * Va);
},
acoPesoExato: function (Sa) { if (B(Sa)) return v(Sa).massa != null ? v(Sa).massa : null; var Ta = C(Sa); return Ta && Ta.pesoKg != null ? Ta.pesoKg : null; },
acoAreaPintura: function (Sa) { if (B(Sa)) return v(Sa).areaForma != null ? v(Sa).areaForma : null; var Ta = C(Sa); return Ta && Ta.areaPintura != null ? Ta.areaPintura : null; },
cfPeso: function (Sa) { var Ta = C(Sa); return Ta && Ta.pesoKg != null ? h(Sa, Ta.pesoKg) : null; },
cfPesoKN: function (Sa) { var Ta = C(Sa); return Ta && Ta.pesoKN != null ? Ta.pesoKN : null; },
cfPesoT: function (Sa) { var Ta = C(Sa); return Ta && Ta.pesoT != null ? Ta.pesoT : null; },
cfGama: function (Sa) { var Ta = C(Sa); return Ta ? Ta.gama.kNm3 : null; },
cfGamaFonte: function (Sa) { var Ta = C(Sa); return Ta ? Ta.gama.origem + " — " + Ta.gama.ref : null; },
cfGamaTipo: function (Sa) { var Ta = C(Sa), Ua = Sa.tipo && Sa.tipo.valores; return Ta && Ua && e(Number(Ua.pesoEsp)) && Number(Ua.pesoEsp) > 0 ? Number(Ua.pesoEsp) : null; },
cfAreaPintura: function (Sa) { var Ta = C(Sa); return Ta && Ta.areaPintura != null ? Ta.areaPintura : null; },
cfBasePintura: function (Sa) { var Ta = C(Sa); return Ta ? Ta.basePintura : null; },
cfAcoKg: function (Sa) { var Ta = C(Sa); return Ta && Ta.aco ? Ta.aco.kg : null; },
cfAcoOrigem: function (Sa) { var Ta = C(Sa); return Ta && Ta.aco ? Ta.aco.texto : null; },
cfTaxa: function (Sa) { var Ta = C(Sa); return Ta && Ta.aco ? Ta.aco.taxa : null; },
cfPesoTotal: function (Sa) { var Ta = C(Sa); return Ta && Ta.totalKg != null ? Ta.totalKg : null; },
concretoAreaForma: function (Sa) { return !B(Sa) && u(Sa).material !== "madeira" && v(Sa).areaForma != null ? v(Sa).areaForma : null; },
madeiraAreaSuperficie: function (Sa) { return u(Sa).material === "madeira" && v(Sa).areaForma != null ? v(Sa).areaForma : null; },
secaoForma: function (Sa) { var Ta = Sa.perfis || {}, Ua = u(Sa).perfil && u(Sa).perfil.forma; return Ua && Ta[Ua] ? Ta[Ua].rotulo : null; },
secaoAltura: function (Sa) { return Sa.sec && Sa.sec.ok ? g(Sa.sec.alt) : null; },
secaoLargura: function (Sa) { return Sa.sec && Sa.sec.ok ? g(Sa.sec.larg) : null; },
secaoAlma: function (Sa) { return E(Sa, "tw"); },
secaoMesa: function (Sa) { return E(Sa, "tf"); },
secaoRaio: function (Sa) { return E(Sa, "r"); },
secaoArea: function (Sa) { var Ta = D(Sa, "A"); if (Ta != null) return f(Ta / 100); return Sa.sec && Sa.sec.ok ? f(Sa.sec.area * 1e4) : null; },
secaoPerimetro: function (Sa) { var Ta = D(Sa, "per"); if (Ta != null) return Ta; return Sa.sec && Sa.sec.ok ? f(Sa.sec.perimetro) : null; },
secaoPesoNominal: function (Sa) { return D(Sa, "massa"); },
secaoIx: function (Sa) { var Ta = D(Sa, "Ix"); return Ta != null ? f(Ta / 1e4) : null; },
secaoIy: function (Sa) { var Ta = D(Sa, "Iy"); return Ta != null ? f(Ta / 1e4) : null; },
secaoWx: function (Sa) { var Ta = D(Sa, "Wx"); return Ta != null ? f(Ta / 1e3) : null; },
secaoWy: function (Sa) { var Ta = D(Sa, "Wy"); return Ta != null ? f(Ta / 1e3) : null; },
secaoZx: function (Sa) { var Ta = D(Sa, "Zx"); return Ta != null ? f(Ta / 1e3) : null; },
secaoZy: function (Sa) { var Ta = D(Sa, "Zy"); return Ta != null ? f(Ta / 1e3) : null; },
secaoJ: function (Sa) { var Ta = D(Sa, "J"); return Ta != null ? f(Ta / 1e4) : null; },
secaoCw: function (Sa) { var Ta = D(Sa, "Cw"); return Ta != null ? f(Ta / 1e6) : null; },
secaoCentroH: function (Sa) {
var Ta = u(Sa).perfil && u(Sa).perfil.forma; if (!(Sa.sec && Sa.sec.ok)) return null;
if (Ta === "U") { var Ua = D(Sa, "xc"); return Ua != null ? g(Ua / 1000) : null; }
return Ta === "L" ? null : g(Sa.sec.larg / 2);
},
secaoCentroV: function (Sa) { var Ta = u(Sa).perfil && u(Sa).perfil.forma; return Sa.sec && Sa.sec.ok && Ta !== "L" ? g(Sa.sec.alt / 2) : null; },
secaoChave: function (Sa) { var Ta = u(Sa).perfil; return Ta && Ta.cat ? m(Ta.cat) : null; },
vigaCorte: function (Sa) { return v(Sa).comprimento != null ? v(Sa).comprimento : null; },
vigaSistema: function (Sa) { return f(d(u(Sa).comprimento, 0)); },
vigaTopo: function (Sa) { return f(H(Sa)); },
vigaFundo: function (Sa) { return f(H(Sa) - d(u(Sa).altura, 0)); },
vigaDeslocNivel: function (Sa) { return J(Sa, H(Sa)); },
vigaElevNivel: function (Sa) { return Sa.nivel ? f(z(Sa)) : null; },
vigaPlano: function (Sa) { return Sa.nivel ? "Nível : " + m(Sa.nivel.nome) : null; },
vigaJustZ: function () { return "Topo"; },
escadaDesnivel: function (Sa) { return e(Number(L(Sa).desnivel)) ? Number(L(Sa).desnivel) : null; },
escadaDeslocBase: function (Sa) { return J(Sa, d(L(Sa).base, 0)); },
escadaNivelSup: function (Sa) { return Sa.nivelSup ? m(Sa.nivelSup.nome) : null; },
escadaNDesejado: function (Sa) { var Ta = L(Sa).n; return e(Number(Ta)) && Ta != null ? Math.round(Number(Ta)) : (e(K(Sa).n) ? K(Sa).n : null); },
escadaN: function (Sa) { return e(K(Sa).n) ? K(Sa).n : null; },
escadaE: function (Sa) { return e(K(Sa).e) ? g(K(Sa).e) : null; },
escadaP: function (Sa) { return e(K(Sa).p) ? g(K(Sa).p) : null; },
escadaEmax: function (Sa) { return e(K(Sa).emax) ? K(Sa).emax : null; },
escadaPmin: function (Sa) { return e(K(Sa).pmin) ? K(Sa).pmin : null; },
escadaLarguraMin: function (Sa) { return e(K(Sa).larguraMin) ? K(Sa).larguraMin : null; },
escadaRegra: function () { return "Espelho e piso pelo tipo (Blondel 63 a 64 cm é aviso)"; },
escadaTrecho: function () { return "Lance monolítico (laje dentada)"; },
escadaPatamarTipo: function () { return "Patamar de laje maciça"; },
escadaVolume: function (Sa) { return v(Sa).volume != null ? v(Sa).volume : null; },
escadaAreaPiso: function (Sa) { return v(Sa).area != null ? v(Sa).area : null; },
escadaAreaEspelho: function (Sa) { return v(Sa).areaEspelho != null ? v(Sa).areaEspelho : null; },
escadaAreaForma: function (Sa) { return v(Sa).areaForma != null ? v(Sa).areaForma : null; },
escadaPercurso: function (Sa) { return v(Sa).comprimento != null ? v(Sa).comprimento : null; },
escadaPisos: function (Sa) { return v(Sa).pisos != null ? v(Sa).pisos : null; },
escadaLargura: function (Sa) { return e(Number(L(Sa).largura)) ? Number(L(Sa).largura) : null; },
lanceLargura: function (Sa) { return Sa.sub ? d(Sa.sub.largura, 0) : null; },
lanceK: function (Sa) { return Sa.sub ? Sa.sub.k : null; },
lancePisos: function (Sa) { return Sa.sub ? Math.max(0, Sa.sub.k - 1) : null; },
lanceBaseRel: function (Sa) { return Sa.sub ? g(d(Sa.sub.y, 0) - d(L(Sa).base, 0)) : null; },
lanceTopoRel: function (Sa) { return Sa.sub ? g(d(Sa.sub.y, 0) - d(L(Sa).base, 0) + Sa.sub.k * d(K(Sa).e, 0)) : null; },
lanceAltura: function (Sa) { return Sa.sub ? g(Sa.sub.k * d(K(Sa).e, 0)) : null; },
lanceLocalizacao: function () { return "Lance: Centro"; },
lanceVolume: function (Sa) { return Sa.sub ? d(Sa.sub.area, 0) * d(Sa.sub.largura, 0) : null; },
patamarEspessura: function (Sa) { return Sa.sub ? g(d(Sa.sub.y1, 0) - d(Sa.sub.y0, 0)) : null; },
patamarAltura: function (Sa) { return Sa.sub ? g(d(Sa.sub.y1, 0) - d(L(Sa).base, 0)) : null; },
patamarArea: function (Sa) { return Sa.sub && e(Sa.subArea) ? h(Sa, Sa.subArea) : null; },
patamarVolume: function (Sa) { return Sa.sub && e(Sa.subArea) ? Sa.subArea * (d(Sa.sub.y1, 0) - d(Sa.sub.y0, 0)) : null; },
guardaComprimento: function (Sa) { return v(Sa).comprimento != null ? v(Sa).comprimento : null; },
guardaMontantes: function (Sa) { return v(Sa).montantes != null ? v(Sa).montantes : null; },
guardaCompMontantes: function (Sa) { return v(Sa).comprimentoMontantes != null ? v(Sa).comprimentoMontantes : null; },
guardaArea: function (Sa) { return v(Sa).area != null ? v(Sa).area : null; },
guardaAltura: function (Sa) { return e(Number(M(Sa).altura)) ? Number(M(Sa).altura) : null; },
guardaEspac: function (Sa) { return e(Number(M(Sa).espac)) ? Number(M(Sa).espac) : null; },
guardaColocacao: function (Sa) { return e(Number(M(Sa).espac)) ? "Vão máximo de " + String(f(Number(M(Sa).espac))).replace(".", ",") + " m entre montantes" : null; },
guardaCorrimao: function (Sa) { return e(Number(M(Sa).secCorrimao)) ? "Seção " + P(Number(M(Sa).secCorrimao)) + " mm" : null; },
guardaDeslocBase: function (Sa) { var Ta = l(u(Sa).guarda && u(Sa).guarda.pts)[0]; return Ta ? f(d(Ta.y, 0) - z(Sa)) : null; },
cobArea: function (Sa) { return v(Sa).area != null ? v(Sa).area : null; },
cobProjecao: function (Sa) { return v(Sa).areaProjecao != null ? v(Sa).areaProjecao : null; },
cobVolume: function (Sa) { return v(Sa).volume != null ? v(Sa).volume : null; },
cobCumeeira: function (Sa) { return v(Sa).comprimento != null ? v(Sa).comprimento : null; },
cobInclinacao: function (Sa) { return e(Number(u(Sa).inclinacao)) ? Number(u(Sa).inclinacao) : null; },
cobEspessura: function (Sa) { return e(Number(u(Sa).espessura)) ? Number(u(Sa).espessura) : null; },
cobBeiral: function (Sa) { return e(Number(u(Sa).beiral)) ? Number(u(Sa).beiral) : null; },
cobAguas: function (Sa) { return e(Number(u(Sa).aguas)) ? Number(u(Sa).aguas) : null; },
cobDeslocBase: function (Sa) { return J(Sa, d(u(Sa).base, 0)); },
famPeitoril: function (Sa) { var Ta = N(Sa); return Ta ? f(d(Ta.peitoril, 0)) : null; },
famTopoVao: function (Sa) { var Ta = N(Sa); return Ta ? f(d(Ta.peitoril, 0) + d(Ta.altura, 0)) : null; },
famAreaVao: function (Sa) { var Ta = N(Sa); return Ta ? h(Sa, d(Ta.largura, 0) * d(Ta.altura, 0)) : null; },
famLarguraBruta: function (Sa) { var Ta = N(Sa); return Ta ? h(Sa, d(Ta.largura, 0)) : null; },
famAlturaBruta: function (Sa) { var Ta = N(Sa); return Ta ? h(Sa, d(Ta.altura, 0)) : null; },
famVolume: function (Sa) { return Sa.av ? R(Sa.av.solidos) : null; },
famLargura: function (Sa) { return O(Sa, "Largura"); },
famAltura: function (Sa) { return O(Sa, "Altura"); },
famProfundidade: function (Sa) { return O(Sa, "Profundidade"); },
famEspessuraFolha: function (Sa) { return O(Sa, "Espessura_folha"); },
famMaterialFolha: function (Sa) { return O(Sa, "Material_folha"); },
famMaterialBatente: function (Sa) { return O(Sa, "Material_batente"); },
famMaterialMarco: function (Sa) { return O(Sa, "Material_marco"); },
famMaterialVidro: function (Sa) { return O(Sa, "Material_vidro"); },
famQuantidade: function (Sa) { return Sa.av && Sa.av.quantitativo ? Sa.av.quantitativo.quantidade : null; },
famUnidade: function (Sa) { return Sa.av && Sa.av.quantitativo ? m(Sa.av.quantitativo.unidade) : null; },
famCodigo: function (Sa) { return Sa.av && Sa.av.quantitativo ? (m(Sa.av.quantitativo.codigo) || null) : null; },
ambArea: function (Sa) { var Ta = u(Sa).calc; return Ta && e(Ta.area) ? Ta.area : null; },
ambPerimetro: function (Sa) { var Ta = u(Sa).calc; return Ta && e(Ta.perimetro) ? Ta.perimetro : null; },
ambVolume: function (Sa) { var Ta = u(Sa).calc; return Ta && e(Ta.volume) ? Ta.volume : null; },
ambAltura: function (Sa) { var Ta = u(Sa).calc; return Ta && e(Ta.altura) ? Ta.altura : null; },
ambCalcAltura: function () { return 0; },
ambNivel: function (Sa) { return Sa.nivel ? m(Sa.nivel.nome) : ((u(Sa).calc && u(Sa).calc.nivelNome) || null); },
ambLimiteSup: function (Sa) {
var Ta = u(Sa).calc; if (Sa.nivelSup) return m(Sa.nivelSup.nome);
return Ta && Ta.limiteSuperiorNome ? Ta.limiteSuperiorNome : (Sa.nivel ? m(Sa.nivel.nome) : null);
},
ambDeslocLimite: function (Sa) { var Ta = u(Sa).calc; return e(u(Sa).deslocLimite) ? u(Sa).deslocLimite : (Ta && e(Ta.deslocLimite) ? Ta.deslocLimite : null); },
ambDeslocBase: function (Sa) { return e(u(Sa).deslocBase) ? u(Sa).deslocBase : 0; },
ambNumero: function (Sa) { var Ta = u(Sa); return Ta.numero ? m(Ta.numero) : ((Ta.calc && Ta.calc.numeroAuto) || null); },
ambSituacao: function (Sa) { var Ta = u(Sa).calc, Ua = { delimitado: "Delimitado", naoDelimitado: "Não delimitado", redundante: "Redundante" }; return Ta ? Ua[Ta.estado] || null : null; },
ambRegra: function (Sa) { var Ta = u(Sa).calc; return Ta && Ta.regraNome ? Ta.regraNome : null; },
faseNova: function () { return "Construção nova"; },
opcaoDesenho: function (Sa) { var Ta = u(Sa); return Ta._opcaoNome ? m(Ta._opcaoNome) : "Modelo principal"; }
};
(function (Sa) {
var Ta = Sa.paredeComprimento;
Sa.paredeComprimento = function (Ua) {
var Va = u(Ua), Wa = Va && Va.arco ? b("BimCurva", "./bimcurva.js") : null, Xa = Wa ? Wa.comprimentoLocalizacao(Va) : null;
return Xa != null ? h(Ua, Xa) : Ta(Ua);
};
})(Q);
(function (Sa) {
function Ta(Va, Wa) { var Xa = u(Va); return e(Xa[Wa]) ? h(Va, Xa[Wa]) : null; }
function Ua(Va) { return (Math.round(Va * 100) / 100).toFixed(2).replace(".", ","); }
Sa.topoAreaProj = function (Va) { return Ta(Va, "areaProjetada"); };
Sa.topoAreaSup = function (Va) { return Ta(Va, "areaSuperficie"); };
Sa.topoVolume = function (Va) { return Ta(Va, "volume"); };
Sa.topoCotaMin = function (Va) { return Ta(Va, "cotaMin"); };
Sa.topoCotaMax = function (Va) { return Ta(Va, "cotaMax"); };
Sa.topoCotaFundo = function (Va) { return Ta(Va, "cotaFundo"); };
Sa.topoEspessura = function (Va) { return e(u(Va).espessura) ? u(Va).espessura : null; };
Sa.topoPasso = function (Va) { return e(u(Va).passoCurvas) ? u(Va).passoCurvas : null; };
Sa.topoPontos = function (Va) { return e(u(Va).nPontos) ? u(Va).nPontos : null; };
Sa.topoTriangulos = function (Va) { return e(u(Va).nTriangulos) ? u(Va).nTriangulos : null; };
Sa.topoOrigem = function (Va) { var Wa = u(Va).origem; return Wa === "dxf" ? "Curvas de nível (DXF)" : (Wa === "csv" ? "Pontos do levantamento (CSV)" : "Pontos"); };
Sa.terrenoMaterial = function (Va) { return m(u(Va).material) || null; };
Sa.terrenoHost = function (Va) { return u(Va).topoHost != null ? String(u(Va).topoHost) : null; };
Sa.terrenoNome = function (Va) { return m(u(Va).nome) || null; };
Sa.platDesloc = function (Va) { return e(u(Va).deslocNivelEf) ? u(Va).deslocNivelEf : 0; };
Sa.platCota = function (Va) { return Ta(Va, "cota"); };
Sa.platAreaProj = function (Va) { return Ta(Va, "areaProjetada"); };
Sa.platPerimetro = function (Va) { return Ta(Va, "perimetro"); };
Sa.platCorte = function (Va) { return u(Va).ok === false ? null : Ta(Va, "corte"); };
Sa.platAterro = function (Va) { return u(Va).ok === false ? null : Ta(Va, "aterro"); };
Sa.platLiquido = function (Va) { return u(Va).ok === false ? null : Ta(Va, "liquido"); };
Sa.platAreaCorte = function (Va) { return Ta(Va, "areaCorte"); };
Sa.platAreaAterro = function (Va) { return Ta(Va, "areaAterro"); };
Sa.platAreaFora = function (Va) { return e(u(Va).areaFora) ? h(Va, u(Va).areaFora) : 0; };
Sa.platNivel = function (Va) { return u(Va).nivelNome || (Va.nivel ? m(Va.nivel.nome) : null); };
Sa.platSolo = function (Va) {
var Wa = u(Va).solo; if (!Wa || !Wa.furo) return null;
return "Furo " + Wa.furo.id + ": " + (l(Wa.camadas).map(function (Xa) { return m(Xa.nome) + " " + Ua(Xa.volume) + " m³"; }).join("; ") || "corte acima das camadas");
};
Sa.divArea = function (Va) { return Ta(Va, "area"); };
Sa.divPerimetro = function (Va) { return Ta(Va, "perimetro"); };
Sa.divSegmentos = function (Va) { return l(u(Va).segmentos).map(function (Wa) { return Wa.de + "-" + Wa.para + ": " + Wa.rumo + " " + Ua(Wa.distancia) + " m"; }).join("; ") || null; };
Sa.compTipo = function (Va) { return m(u(Va).rotulo) || null; };
Sa.compElevacao = function (Va) { return Ta(Va, "y"); };
Sa.compAltura = function (Va) { return e(u(Va).alturaEf) ? u(Va).alturaEf : null; };
})(Q);
function R(Sa) {
var Ta = 0, Ua = false;
l(Sa).forEach(function (Va) {
if (Va.forma === "malha") { if (Va.volume == null) Ua = true; else Ta += d(Va.volume, 0); }
else if (Va.forma === "caixa") Ta += d(Va.dx, 0) * d(Va.dy, 0) * d(Va.dz, 0);
else if (Va.forma === "cilindro") Ta += Math.PI * d(Va.raio, 0) * d(Va.raio, 0) * d(Va.altura, 0);
else {
var Wa = l(Va.contorno), Xa = 0;
for (var Ya = 0; Ya < Wa.length; Ya++) { var Za = Wa[Ya], _a = Wa[(Ya + 1) % Wa.length]; Xa += Za[0] * _a[1] - _a[0] * Za[1]; }
Ta += Math.abs(Xa) / 2 * d(Va.altura, 0);
}
});
return Ua ? null : Ta;
}
function S(Sa, Ta) { var Ua = u(Sa).aguaCheia; return Ua && Ua.ok && e(Ua[Ta]) ? Ua[Ta] : null; }
function T(Sa, Ta, Ua, Va, Wa, Xa) {
Xa = Xa || {};
var Ya = {
id: Va, nome: Ua, grupo: Ta, lado: Sa === "t" ? "tipo" : "instancia", dado: Wa,
un: Xa.un != null ? Xa.un : (r[Wa] ? r[Wa].un : ""),
leitura: Xa.leitura != null ? !!Xa.leitura : !!Xa.calc && !Xa.escrita,
fonte: Xa.fonte || (Xa.calc ? "derivado" : (Sa === "t" ? "tipo" : "op")),
campo: Xa.campo || null, calc: Xa.calc || null,
faixa: Xa.faixa || null, padrao: Xa.padrao != null ? Xa.padrao : null,
opcoes: Xa.opcoes || null, casas: Xa.casas != null ? Xa.casas : null,
ifc: Xa.ifc || null, orc: Xa.orc || null, orcSoAco: !!Xa.orcSoAco,
tabela: Xa.tabela !== false, filtro: Xa.filtro !== false, identificador: !!Xa.identificador, so: Xa.so || null,
escrita: Xa.escrita || null,
revit: Xa.revit !== undefined ? Xa.revit : (/^RA_/.test(Va) ? null : { bip: Va })
};
return Ya;
}
var U = "i", V = "t";
function W(Sa, Ta) {
var Ua = [];
if (Sa) {
Ua.push(T(U, "Estrutural", "Peso", "RA_CONC_PESO", "massa", { calc: "cfPeso", so: "concreto" }));
if (!Ta) Ua.push(T(U, "Materiais e acabamentos", "Área de pintura", "RA_CONC_AREA_PINTURA", "area", { calc: "cfAreaPintura", so: "concreto" }));
}
Ua.push(
T(U, "Estrutural", "Peso específico", "RA_CONC_PESO_ESP", "numero", { calc: "cfGama", escrita: "marcar.params.pesoEsp", leitura: false, un: "kN/m³", casas: 2, faixa: { min: 1, max: 100 }, so: "concreto" }),
T(U, "Estrutural", "Fonte do peso específico", "RA_CONC_PESO_ESP_FONTE", "texto", { calc: "cfGamaFonte", filtro: false, so: "concreto" }),
T(U, "Estrutural", "Peso (kN)", "RA_CONC_PESO_KN", "numero", { calc: "cfPesoKN", un: "kN", casas: 3, so: "concreto" }),
T(U, "Estrutural", "Peso (t)", "RA_CONC_PESO_T", "numero", { calc: "cfPesoT", un: "t", casas: 4, so: "concreto" }),
T(U, "Estrutural", "Aço da peça", "RA_CONC_ACO", "massa", { calc: "cfAcoKg", so: "concreto" }),
T(U, "Estrutural", "Origem do aço", "RA_CONC_ACO_ORIGEM", "texto", { calc: "cfAcoOrigem", filtro: false, so: "concreto" }),
T(U, "Estrutural", "Taxa de aço da peça", "RA_CONC_TAXA", "numero", { calc: "cfTaxa", un: "kg/m³", casas: 1, so: "concreto" }),
T(U, "Estrutural", "Peso total (concreto + aço)", "RA_CONC_PESO_TOTAL", "massa", { calc: "cfPesoTotal", so: "concreto" })
);
if (!Ta) Ua.push(T(U, "Materiais e acabamentos", "Base da área de pintura", "RA_CONC_BASE_PINTURA", "texto", { calc: "cfBasePintura", filtro: false, so: "concreto" }));
if (!Ta) Ua.push(T(V, "Estrutural", "Peso específico do tipo", "RA_CONC_PESO_ESP_TIPO", "numero", { calc: "cfGamaTipo", campo: "pesoEsp", escrita: "ajustarTipo.valores.pesoEsp", leitura: false, un: "kN/m³", casas: 2, faixa: { min: 1, max: 100 }, so: "concreto" }));
return Ua;
}
var X = { bip: null, pendente: "P3 — telhado não coletado no inventário: nome PT-BR a conferir na próxima coleta do inventário" };
function Y(Sa, Ta) { return { pset: Sa, prop: Ta }; }
function Z(Sa) { return { quantidade: true, medida: Sa }; }
var _ = [
T(U, "Dados de identidade", "Comentários", "ALL_MODEL_INSTANCE_COMMENTS", "texto", { campo: "comentarios", escrita: "marcar.comentarios", identificador: true, ifc: Y("OrcaPRO_Identidade", "Comentarios") }),
T(U, "Dados de identidade", "Imagem", "ALL_MODEL_IMAGE", "texto", { campo: "imagem", escrita: "marcar.imagem", filtro: false }),
T(U, "Dados de identidade", "Marca", "ALL_MODEL_MARK", "texto", { calc: "marca", escrita: "marcar.marca", leitura: false, identificador: true, ifc: { atributo: "Tag" } }),
T(U, "Fases", "Fase criada", "PHASE_CREATED", "fase", { campo: "faseCriada", padrao: "Construção nova", opcoes: s, escrita: "marcar.faseCriada", ifc: Y("Fases", "Fase criada") }),
T(U, "Fases", "Fase demolida", "PHASE_DEMOLISHED", "fase", { campo: "faseDemolida", padrao: "Nenhum", opcoes: ["Nenhum"].concat(s), escrita: "marcar.faseDemolida", ifc: { pset: "Fases", prop: "Fase demolida", omitir: "Nenhum" } }),
T(U, "Dados de identidade", "Opção de desenho", "DESIGN_OPTION_ID", "texto", { calc: "opcaoDesenho" }),
T(U, "Outros", "Categoria", "ELEM_CATEGORY_PARAM", "texto", { calc: "categoriaNome" }),
T(U, "Outros", "Família", "ELEM_FAMILY_PARAM", "texto", { calc: "familiaNome" }),
T(U, "Outros", "Família e tipo", "ELEM_FAMILY_AND_TYPE_PARAM", "texto", { calc: "familiaETipo", escrita: "ajustarTipo.ids", leitura: false }),
T(U, "Outros", "Tipo", "ELEM_TYPE_PARAM", "texto", { calc: "tipoNome", escrita: "ajustarTipo.ids", leitura: false, identificador: true }),
T(U, "Outros", "ID de tipo", "SYMBOL_ID_PARAM", "texto", { calc: "tipoId", tabela: false }),
T(U, "Parâmetros IFC", "Exportar para IFC", "IFC_EXPORT_ELEMENT", "texto", { calc: "ifcExporta", tabela: false }),
T(U, "Parâmetros IFC", "Exportar para IFC como", "IFC_EXPORT_ELEMENT_AS", "texto", { calc: "ifcEntidade" }),
T(U, "Parâmetros IFC", "IfcGUID", "IFC_GUID", "texto", { calc: "ifcGuid", filtro: false }),
T(V, "Dados de identidade", "Nome do tipo", "SYMBOL_NAME_PARAM", "texto", { calc: "tipoNome", escrita: "ajustarTipo.nome", leitura: false, identificador: true }),
T(V, "Dados de identidade", "Marca de tipo", "ALL_MODEL_TYPE_MARK", "texto", { calc: "marcaTipo", campo: "marcaTipo", escrita: "ajustarTipo.valores.marcaTipo", leitura: false, identificador: true, ifc: Y("OrcaPRO_Identidade", "MarcaTipo") }),
T(V, "Dados de identidade", "Comentários de tipos", "ALL_MODEL_TYPE_COMMENTS", "texto", { campo: "comentariosTipo", escrita: "ajustarTipo.valores.comentariosTipo" }),
T(V, "Dados de identidade", "Descrição", "ALL_MODEL_DESCRIPTION", "texto", { campo: "descricao", escrita: "ajustarTipo.valores.descricao", identificador: true }),
T(V, "Dados de identidade", "Fabricante", "ALL_MODEL_MANUFACTURER", "texto", { campo: "fabricante", escrita: "ajustarTipo.valores.fabricante" }),
T(V, "Dados de identidade", "Modelo", "ALL_MODEL_MODEL", "texto", { campo: "modelo", escrita: "ajustarTipo.valores.modelo" }),
T(V, "Dados de identidade", "URL", "ALL_MODEL_URL", "texto", { campo: "url", escrita: "ajustarTipo.valores.url", filtro: false }),
T(V, "Dados de identidade", "Nota-chave", "KEYNOTE_PARAM", "texto", { campo: "notaChave", escrita: "ajustarTipo.valores.notaChave" }),
T(V, "Dados de identidade", "Tipo de imagem", "ALL_MODEL_TYPE_IMAGE", "texto", { campo: "imagemTipo", escrita: "ajustarTipo.valores.imagemTipo", filtro: false }),
T(V, "Dados de identidade", "Código de montagem", "ASSEMBLY_CODE", "texto", { campo: "codigoMontagem", escrita: "ajustarTipo.valores.codigoMontagem" }),
T(V, "Outros", "Nome da família", "SYMBOL_FAMILY_NAME_PARAM", "texto", { calc: "familiaNome" }),
T(U, "Materiais e acabamentos", "Material", "RA_MATERIAL_PROJETO", "materialProjeto", { calc: "materialProjeto", campo: "materialProj", escrita: "marcar.materialProj", leitura: false, filtro: false })
];
var $ = {
ALL_MODEL_COST: "Custo: o preço vem da base vigente no orçamento, nunca do tipo (orcmodelo.js, regra 3)",
ASSEMBLY_DESCRIPTION: "Descrição de montagem: vem da base de composições, não do modelo"
};
var aa = t.paredeAltura;
var ba = {
parede: {
nome: "Paredes", ifc: "IFCWALL", inventario: "parede", familia: "Parede básica", prefixo: "PA", comum: true,
defs: [
T(U, "Restrições", "Linha de localização", "WALL_KEY_REF_PARAM", "lista", { calc: "paredeLinhaLoc", escrita: "ajustar.linhaLoc", leitura: false,
opcoes: ["Linha central da parede", "Linha central do núcleo", "Face de acabamento: Externa", "Face de acabamento: Interna", "Face do núcleo: externa", "Face do núcleo: interna"] }),
T(U, "Restrições", "Restrição da base", "WALL_BASE_CONSTRAINT", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "ajustar.restricoes.nivelBase", leitura: false }),
T(U, "Restrições", "Deslocamento da base", "WALL_BASE_OFFSET", "comprimento", { calc: "paredeDeslocBase", escrita: "ajustar.restricoes.deslocBase", leitura: false, orc: null }),
T(U, "Restrições", "A base está anexada", "WALL_BOTTOM_IS_ATTACHED", "simnao", { calc: "falso" }),
T(U, "Restrições", "Restrição superior", "WALL_HEIGHT_TYPE", "nivel", { calc: "paredeRestricaoSuperior", escrita: "ajustar.restricoes.restricaoSuperior", leitura: false }),
T(U, "Restrições", "Altura não conectada", "WALL_USER_HEIGHT_PARAM", "comprimento", { campo: "altura", faixa: aa, padrao: 2.8, ifc: Y("Qto_WallBaseQuantities", "Height"), escrita: "ajustar.restricoes.alturaNaoConectada" }),
T(U, "Restrições", "Deslocamento superior", "WALL_TOP_OFFSET", "comprimento", { calc: "paredeDeslocSuperior", escrita: "ajustar.restricoes.deslocSuperior", leitura: false }),
T(U, "Restrições", "O topo está anexado", "WALL_TOP_IS_ATTACHED", "simnao", { calc: "paredeTopoAnexado", escrita: "ajustar.anexarTopo", leitura: true }),
T(U, "Restrições", "Delimitação de ambientes", "WALL_ATTR_ROOM_BOUNDING", "simnao", { calc: "pecaDelimita", escrita: "delimitar.delimita", leitura: false }),
T(U, "Cotas", "Comprimento", "CURVE_ELEM_LENGTH", "comprimento", { calc: "paredeComprimento", ifc: Y("Qto_WallBaseQuantities", "Length") }),
T(U, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "paredeArea", ifc: Y("Qto_WallBaseQuantities", "NetSideArea"), orc: Z("area") }),
T(U, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "paredeVolume", ifc: Y("Qto_WallBaseQuantities", "NetVolume"), orc: Z("volume") }),
T(U, "Cotas", "Área bruta", "RA_PAREDE_AREA_BRUTA", "area", { calc: "paredeAreaBruta", ifc: Y("Qto_WallBaseQuantities", "GrossSideArea"), orc: Z("areaBruta") }),
T(U, "Cotas", "Comprimento líquido", "RA_PAREDE_COMPRIMENTO_LIQ", "comprimento", { calc: "paredeComprimentoLiq", ifc: Y("OrcaPRO_Parede", "ComprimentoLiquido"), orc: Z("comprimento") }),
T(U, "Cotas", "Área da face externa", "RA_PAREDE_AREA_FORA", "area", { calc: "paredeAreaFora", ifc: Y("OrcaPRO_Parede", "AreaFaceFora"), orc: Z("areaFora") }),
T(U, "Cotas", "Área da face interna", "RA_PAREDE_AREA_DENTRO", "area", { calc: "paredeAreaDentro", ifc: Y("OrcaPRO_Parede", "AreaFaceDentro"), orc: Z("areaDentro") }),
T(U, "Cotas", "Área de fôrma", "RA_PAREDE_AREA_FORMA", "area", { calc: "paredeAreaForma", ifc: Y("OrcaPRO_Parede", "AreaForma"), orc: Z("areaForma") }),
T(U, "Cotas", "Área dos vãos", "RA_PAREDE_AREA_VAOS", "area", { calc: "paredeAreaVaos", ifc: Y("OrcaPRO_Parede", "AreaVaos") }),
T(U, "Cotas", "Camadas (área por camada)", "RA_PAREDE_CAMADAS", "texto", { calc: "paredeCamadas", filtro: false }),
T(U, "Cotas", "Área virada das camadas", "RA_PAREDE_AREA_VIRADA", "area", { calc: "paredeAreaVirada", ifc: Y("OrcaPRO_Parede", "AreaVirada") }),
T(U, "Materiais e acabamentos", "Área pintada", "RA_PAREDE_AREA_PINTADA", "area", { calc: "areaPintada", ifc: Y("OrcaPRO_Pintura", "AreaPintada") }),
T(U, "Materiais e acabamentos", "Pintura (faces)", "RA_PAREDE_PINTURA", "texto", { calc: "pinturaTexto", filtro: false, ifc: Y("OrcaPRO_Pintura", "Faces") }),
T(U, "Materiais e acabamentos", "Área revestida", "RA_PAREDE_AREA_REVESTIDA", "area", { calc: "areaRevestida", ifc: Y("OrcaPRO_Revestimento", "AreaRevestida") }),
T(U, "Materiais e acabamentos", "Revestimentos (faces)", "RA_PAREDE_REVESTIMENTO", "texto", { calc: "revestTexto", filtro: false, ifc: Y("OrcaPRO_Revestimento", "Faces") }),
T(U, "Outros", "Unida a (geometria)", "RA_UNIAO_GEOMETRIA", "texto", { calc: "uniaoGeo", filtro: false }),
T(U, "Estrutural", "Alvenaria estrutural (graute e armadura)", "RA_GRAUTE_ATIVO", "simnao", { calc: "grauteAtivo", escrita: "graute.ativo", leitura: false, ifc: { pset: "OrcaPRO_Graute", prop: "AlvenariaEstrutural", omitir: false } }),
T(U, "Estrutural", "Família do bloco (furos)", "RA_GRAUTE_FAMILIA", "lista", { calc: "grauteFamilia", escrita: "graute.familia", leitura: false, opcoes: ["29", "39-14", "39-19"], ifc: Y("OrcaPRO_Graute", "FamiliaBloco") }),
T(U, "Estrutural", "Espaçamento máximo do graute", "RA_GRAUTE_ESPACAMENTO", "comprimento", { calc: "grauteEspacamento", escrita: "graute.espacamento", leitura: false, faixa: { min: 0.15, max: 6 }, ifc: Y("OrcaPRO_Graute", "EspacamentoMaximo") }),
T(U, "Estrutural", "Bitola da armadura vertical", "RA_GRAUTE_BITOLA", "lista", { calc: "grauteBitola", escrita: "graute.bitola", leitura: false, opcoes: ["6,3 mm", "8,0 mm", "10,0 mm", "12,5 mm", "16,0 mm", "20,0 mm"], ifc: Y("OrcaPRO_Graute", "Bitola") }),
T(U, "Estrutural", "Barras por ponto", "RA_GRAUTE_BARRAS", "inteiro", { calc: "grauteBarras", escrita: "graute.barras", leitura: false, faixa: { min: 0, max: 4 }, ifc: Y("OrcaPRO_Graute", "BarrasPorPonto") }),
T(U, "Estrutural", "fgk do graute", "RA_GRAUTE_FGK", "lista", { calc: "grauteFgk", escrita: "graute.fgk", leitura: false, opcoes: ["15 MPa", "20 MPa", "25 MPa", "30 MPa", "35 MPa"], ifc: Y("OrcaPRO_Graute", "Fgk") }),
T(U, "Estrutural", "Transpasse da armadura (× φ)", "RA_GRAUTE_TRANSPASSE", "numero", { calc: "grauteTranspasse", escrita: "graute.transpasse", leitura: false, faixa: { min: 0, max: 100 }, casas: 1, ifc: Y("OrcaPRO_Graute", "TranspasseVezesDiametro") }),
T(U, "Estrutural", "Área do furo", "RA_GRAUTE_AREA_FURO", "area", { calc: "grauteAreaFuro", escrita: "graute.areaFuro", leitura: false, faixa: { min: 0.001, max: 0.1 }, casas: 4, ifc: Y("OrcaPRO_Graute", "AreaFuro") }),
T(U, "Estrutural", "Pontos grauteados", "RA_GRAUTE_PONTOS", "inteiro", { calc: "grautePontos", ifc: Y("OrcaPRO_Graute", "PontosGrauteados") }),
T(U, "Estrutural", "Volume de graute", "RA_GRAUTE_VOLUME", "volume", { calc: "grauteVolume", casas: 4, ifc: Y("OrcaPRO_Graute", "VolumeGraute") }),
T(U, "Estrutural", "Comprimento da armadura vertical", "RA_GRAUTE_ACO_COMPRIMENTO", "comprimento", { calc: "grauteAcoComprimento", ifc: Y("OrcaPRO_Graute", "ComprimentoArmadura") }),
T(U, "Estrutural", "Peso da armadura vertical", "RA_GRAUTE_ACO_PESO", "massa", { calc: "grauteAcoPeso", ifc: Y("OrcaPRO_Graute", "PesoArmadura") }),
T(U, "Estrutural", "Graute: valores a conferir", "RA_GRAUTE_CONFERIR", "texto", { calc: "grauteConferir", filtro: false }),
T(V, "Construção", "Estrutura", "WALL_STRUCTURE_ID_PARAM", "texto", { calc: "paredeEstrutura", escrita: "ajustar.tipoParede", leitura: false }),
T(V, "Construção", "Largura", "WALL_ATTR_WIDTH_PARAM", "comprimento", { calc: "paredeLargura", ifc: Y("Qto_WallBaseQuantities", "Width") }),
T(V, "Construção", "Wood Frame: espaçamento dos montantes (mm)", "RA_WF_ESPAC", "lista", { calc: "paredeWfEspac", campo: "wfEspac", escrita: "ajustarTipo.valores.wfEspac", leitura: false, opcoes: ["300", "400", "600"] }),
T(V, "Construção", "Wood Frame: espaçamento do prego de borda do OSB (mm)", "RA_WF_PREGO_BORDA", "lista", { calc: "paredeWfPregoBorda", campo: "wfPregoBorda", escrita: "ajustarTipo.valores.wfPregoBorda", leitura: false, opcoes: ["50", "75", "100", "150"] }),
T(V, "Construção", "Wood Frame: espessura do OSB (mm)", "RA_WF_OSB", "lista", { calc: "paredeWfOsb", campo: "wfOsbE", escrita: "ajustarTipo.valores.wfOsbE", leitura: false, opcoes: ["9,5", "11,1"] }),
T(V, "Construção", "Wood Frame: canto em L", "RA_WF_CANTO", "lista", { calc: "paredeWfCanto", campo: "wfCanto", escrita: "ajustarTipo.valores.wfCanto", leitura: false, opcoes: ["3 montantes", "Bloco"] }),
T(V, "Construção", "Virar nas extremidades", "WRAPPING_AT_ENDS_PARAM", "lista", { calc: "paredeVirarExt", campo: "virarExtremidades", escrita: "ajustarTipo.valores.virarExtremidades", leitura: false, opcoes: ["Nenhum", "Exterior", "Interior"] }),
T(V, "Construção", "Virar nas inserções", "WRAPPING_AT_INSERTS_PARAM", "lista", { calc: "paredeVirarIns", campo: "virarInsercoes", escrita: "ajustarTipo.valores.virarInsercoes", leitura: false, opcoes: ["Não virar", "Exterior", "Interior", "Ambos"] }),
T(V, "Construção", "Função", "FUNCTION_PARAM", "lista", { campo: "funcao", padrao: "Exterior", opcoes: ["Interior", "Exterior"], escrita: "ajustarTipo.valores.funcao", ifc: Y("Pset_WallCommon", "IsExternal") }),
T(V, "Materiais e acabamentos", "Material estrutural", "STRUCTURAL_MATERIAL_PARAM", "material", { calc: "paredeMaterialNucleo" })
]
},
laje: {
nome: "Pisos", ifc: "IFCSLAB", inventario: "piso_laje", familia: "Piso", prefixo: "L", comum: true,
defs: [
T(U, "Restrições", "Nível", "LEVEL_PARAM", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "ajustar.restricoes.nivelBase", leitura: false }),
T(U, "Restrições", "Altura do deslocamento do nível", "FLOOR_HEIGHTABOVELEVEL_PARAM", "comprimento", { calc: "lajeDeslocNivel", escrita: "ajustar.restricoes.deslocBase", leitura: false }),
T(U, "Cotas", "Elevação no topo", "STRUCTURAL_ELEVATION_AT_TOP", "comprimento", { calc: "lajeTopo" }),
T(U, "Cotas", "Elevação no núcleo superior", "STRUCTURAL_ELEVATION_AT_TOP_CORE", "comprimento", { calc: "lajeTopo" }),
T(U, "Cotas", "Elevação no núcleo inferior", "STRUCTURAL_ELEVATION_AT_BOTTOM_CORE", "comprimento", { calc: "lajeFundo" }),
T(U, "Cotas", "Elevação na parte inferior", "STRUCTURAL_ELEVATION_AT_BOTTOM", "comprimento", { calc: "lajeFundo" }),
T(U, "Construção", "Tipo de piso", "RA_LAJE_TIPO_PISO", "lista", { calc: "lajeTipoPiso", escrita: "ajustar.tipoPiso", leitura: false, opcoes: ["Automático", "Contrapiso sobre solo", "Radier", "Laje estrutural"] }),
T(U, "Restrições", "Seguir as paredes", "RA_LAJE_SEGUIR", "lista", { calc: "pcSeguir", escrita: "laje.seguir", leitura: false, opcoes: ["Sim", "Não"] }),
T(U, "Restrições", "Arestas que seguem paredes", "RA_LAJE_SEGUIR_ARESTAS", "texto", { calc: "pcSeguirN" }),
T(U, "Cotas", "Espessura", "FLOOR_ATTR_THICKNESS_PARAM", "comprimento", { calc: "lajeEspessura", ifc: Y("Qto_SlabBaseQuantities", "Width") }),
T(U, "Cotas", "Perímetro", "HOST_PERIMETER_COMPUTED", "comprimento", { calc: "lajePerimetro", ifc: Y("Qto_SlabBaseQuantities", "Perimeter"), orc: Z("comprimento") }),
T(U, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "lajeArea", ifc: Y("Qto_SlabBaseQuantities", "NetArea"), orc: Z("area") }),
T(U, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "lajeVolume", ifc: Y("Qto_SlabBaseQuantities", "NetVolume"), orc: Z("volume") }),
T(U, "Cotas", "Área dos furos", "RA_LAJE_AREA_FUROS", "area", { calc: "lajeAreaFuros", ifc: Y("OrcaPRO_Laje", "AreaFuros") }),
T(U, "Cotas", "Área de fôrma", "RA_LAJE_AREA_FORMA", "area", { calc: "lajeAreaForma", ifc: Y("OrcaPRO_Laje", "AreaForma"), orc: Z("areaForma") }),
T(U, "Materiais e acabamentos", "Área pintada", "RA_LAJE_AREA_PINTADA", "area", { calc: "areaPintada", ifc: Y("OrcaPRO_Pintura", "AreaPintada") }),
T(U, "Materiais e acabamentos", "Pintura (faces)", "RA_LAJE_PINTURA", "texto", { calc: "pinturaTexto", filtro: false, ifc: Y("OrcaPRO_Pintura", "Faces") }),
T(U, "Materiais e acabamentos", "Área revestida", "RA_LAJE_AREA_REVESTIDA", "area", { calc: "areaRevestida", ifc: Y("OrcaPRO_Revestimento", "AreaRevestida") }),
T(U, "Materiais e acabamentos", "Revestimentos (faces)", "RA_LAJE_REVESTIMENTO", "texto", { calc: "revestTexto", filtro: false, ifc: Y("OrcaPRO_Revestimento", "Faces") }),
T(U, "Outros", "Unida a (geometria)", "RA_UNIAO_GEOMETRIA", "texto", { calc: "uniaoGeo", filtro: false }),
T(V, "Construção", "Estrutura", "FLOOR_STRUCTURE_ID_PARAM", "texto", { calc: "lajeEstrutura" }),
T(V, "Construção", "Espessura-padrão", "FLOOR_ATTR_DEFAULT_THICKNESS_PARAM", "comprimento", { calc: "lajeEspessura", campo: "espessura", escrita: "ajustarTipo.valores.espessura", leitura: false, faixa: t.lajeEspessura }),
T(V, "Construção", "Função", "FUNCTION_PARAM", "lista", { campo: "funcao", padrao: "Interior", opcoes: ["Interior", "Exterior"], escrita: "ajustarTipo.valores.funcao" }),
T(V, "Materiais e acabamentos", "Material estrutural", "STRUCTURAL_MATERIAL_PARAM", "material", { calc: "concretoArmado" })
].concat(W(true))
},
pilar: {
nome: "Pilares estruturais", ifc: "IFCCOLUMN", inventario: "pilar_estrutural", familia: "Pilar por perfil", prefixo: "P", comum: true,
defs: [
T(U, "Restrições", "Nível base", "FAMILY_BASE_LEVEL_PARAM", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "ajustar.restricoes.nivelBase", leitura: false }),
T(U, "Restrições", "Deslocamento da base", "FAMILY_BASE_LEVEL_OFFSET_PARAM", "comprimento", { calc: "pilarDeslocBase", escrita: "ajustar.restricoes.deslocBase", leitura: false }),
T(U, "Restrições", "Nível superior", "FAMILY_TOP_LEVEL_PARAM", "nivel", { calc: "pilarNivelSup", escrita: "ajustar.restricoes.restricaoSuperior", leitura: false }),
T(U, "Restrições", "Deslocamento superior", "FAMILY_TOP_LEVEL_OFFSET_PARAM", "comprimento", { calc: "pilarDeslocSup", escrita: "ajustar.restricoes.deslocSuperior", leitura: false }),
T(U, "Restrições", "Altura do pilar", "RA_PILAR_ALTURA", "comprimento", { campo: "altura", faixa: t.pilarAltura, escrita: "ajustar.restricoes.alturaNaoConectada" }),
T(U, "Restrições", "Delimitação de ambientes", "RA_PILAR_DELIMITA", "simnao", { calc: "pecaDelimita", escrita: "delimitar.delimita", leitura: false }),
T(U, "Restrições", "Seguir as paredes", "RA_PILAR_SEGUIR", "lista", { calc: "imaSeguir", escrita: "ima.seguir", leitura: false, opcoes: ["Sim", "Não"] }),
T(U, "Restrições", "Paredes do canto que o pilar segue", "RA_PILAR_SEGUIR_N", "texto", { calc: "imaSeguirN" }),
T(U, "Materiais e acabamentos", "Material estrutural", "STRUCTURAL_MATERIAL_PARAM", "material", { calc: "materialRotulo", escrita: "ajustarTipo.valores.material", leitura: false }),
T(U, "Estrutural", "Peso", "STEEL_ELEM_WEIGHT", "massa", { calc: "acoPeso", ifc: Y("OrcaPRO_Perfil", "Peso") }),
T(U, "Estrutural", "Peso exato", "STEEL_ELEM_EXACT_WEIGHT", "massa", { calc: "acoPesoExato", ifc: Y("Qto_ColumnBaseQuantities", "NetWeight"), orc: Z("massa"), orcSoAco: true }),
T(U, "Estrutural", "Área de pintura", "STEEL_ELEM_PAINT_AREA", "area", { calc: "acoAreaPintura", ifc: Y("Qto_ColumnBaseQuantities", "OuterSurfaceArea"), orc: Z("areaForma"), orcSoAco: true }),
T(U, "Cotas", "Comprimento do sistema", "INSTANCE_LENGTH_PARAM", "comprimento", { calc: "pilarComprimento", ifc: Y("Qto_ColumnBaseQuantities", "Length"), orc: Z("comprimento") }),
T(U, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "pecaVolume", ifc: Y("Qto_ColumnBaseQuantities", "NetVolume"), orc: Z("volume") }),
T(U, "Cotas", "Área de fôrma", "RA_PECA_AREA_FORMA", "area", { calc: "concretoAreaForma", ifc: Y("OrcaPRO_Perfil", "AreaForma"), orc: Z("areaForma") }),
T(U, "Cotas", "Área de superfície", "RA_PECA_AREA_SUPERFICIE", "area", { calc: "madeiraAreaSuperficie", ifc: Y("OrcaPRO_Perfil", "AreaForma"), orc: Z("areaForma") }),
T(U, "Outros", "Unida a (geometria)", "RA_UNIAO_GEOMETRIA", "texto", { calc: "uniaoGeo", filtro: false })
].concat(W(false)).concat(ca("Qto_ColumnBaseQuantities"))
},
viga: {
nome: "Quadro estrutural", ifc: "IFCBEAM", inventario: "viga", familia: "Viga por perfil", prefixo: "V", comum: true,
defs: [
T(U, "Restrições", "Nível de referência", "INSTANCE_REFERENCE_LEVEL_PARAM", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "ajustar.restricoes.nivelBase", leitura: false }),
T(U, "Restrições", "Elevação do nível de referência", "STRUCTURAL_REFERENCE_LEVEL_ELEVATION", "comprimento", { calc: "vigaElevNivel" }),
T(U, "Restrições", "Plano de trabalho", "SKETCH_PLANE_PARAM", "texto", { calc: "vigaPlano" }),
T(U, "Restrições", "Seguir as paredes", "RA_VIGA_SEGUIR", "lista", { calc: "imaSeguir", escrita: "ima.seguir", leitura: false, opcoes: ["Sim", "Não"] }),
T(U, "Restrições", "Pontas que seguem paredes", "RA_VIGA_SEGUIR_N", "texto", { calc: "imaSeguirN" }),
T(U, "Restrições", "Deslocamento do nível inicial", "STRUCTURAL_BEAM_END0_ELEVATION", "comprimento", { calc: "vigaDeslocNivel", escrita: "ajustar.restricoes.deslocBase", leitura: false }),
T(U, "Restrições", "Deslocamento do nível final", "STRUCTURAL_BEAM_END1_ELEVATION", "comprimento", { calc: "vigaDeslocNivel", escrita: "ajustar.restricoes.deslocBase", leitura: false }),
T(U, "Posição geométrica", "Justificação z", "Z_JUSTIFICATION", "texto", { calc: "vigaJustZ" }),
T(U, "Materiais e acabamentos", "Material estrutural", "STRUCTURAL_MATERIAL_PARAM", "material", { calc: "materialRotulo", escrita: "ajustarTipo.valores.material", leitura: false }),
T(U, "Estrutural", "Peso", "STEEL_ELEM_WEIGHT", "massa", { calc: "acoPeso", ifc: Y("OrcaPRO_Perfil", "Peso") }),
T(U, "Estrutural", "Peso exato", "STEEL_ELEM_EXACT_WEIGHT", "massa", { calc: "acoPesoExato", ifc: Y("Qto_BeamBaseQuantities", "NetWeight"), orc: Z("massa"), orcSoAco: true }),
T(U, "Estrutural", "Área de pintura", "STEEL_ELEM_PAINT_AREA", "area", { calc: "acoAreaPintura", ifc: Y("Qto_BeamBaseQuantities", "OuterSurfaceArea"), orc: Z("areaForma"), orcSoAco: true }),
T(U, "Cotas", "Comprimento do corte", "STRUCTURAL_FRAME_CUT_LENGTH", "comprimento", { calc: "vigaCorte", ifc: Y("Qto_BeamBaseQuantities", "Length"), orc: Z("comprimento") }),
T(U, "Cotas", "Comprimento do sistema", "INSTANCE_LENGTH_PARAM", "comprimento", { calc: "vigaSistema" }),
T(U, "Cotas", "Elevação no topo", "STRUCTURAL_ELEVATION_AT_TOP", "comprimento", { calc: "vigaTopo" }),
T(U, "Cotas", "Elevação na parte inferior", "STRUCTURAL_ELEVATION_AT_BOTTOM", "comprimento", { calc: "vigaFundo" }),
T(U, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "pecaVolume", ifc: Y("Qto_BeamBaseQuantities", "NetVolume"), orc: Z("volume") }),
T(U, "Cotas", "Área de fôrma", "RA_PECA_AREA_FORMA", "area", { calc: "concretoAreaForma", ifc: Y("OrcaPRO_Perfil", "AreaForma"), orc: Z("areaForma") }),
T(U, "Cotas", "Área de superfície", "RA_PECA_AREA_SUPERFICIE", "area", { calc: "madeiraAreaSuperficie", ifc: Y("OrcaPRO_Perfil", "AreaForma"), orc: Z("areaForma") }),
T(U, "Outros", "Unida a (geometria)", "RA_UNIAO_GEOMETRIA", "texto", { calc: "uniaoGeo", filtro: false })
].concat(W(false)).concat(ca("Qto_BeamBaseQuantities"))
},
escada: {
nome: "Escadas", ifc: "IFCSTAIR", inventario: "escada", familia: "Escada moldada", prefixo: "E", comum: true,
defs: [
T(U, "Restrições", "Nível base", "STAIRS_BASE_LEVEL_PARAM", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "ajustar.restricoes.nivelBase", leitura: false }),
T(U, "Restrições", "Deslocamento da base", "STAIRS_BASE_OFFSET", "comprimento", { calc: "escadaDeslocBase", escrita: "ajustar.escada.base", leitura: false }),
T(U, "Restrições", "Nível superior", "STAIRS_TOP_LEVEL_PARAM", "nivel", { calc: "escadaNivelSup", escrita: "ajustar.restricoes.restricaoSuperior", leitura: false }),
T(U, "Restrições", "Altura desejada da escada", "STAIRS_STAIRS_HEIGHT", "comprimento", { calc: "escadaDesnivel", escrita: "ajustar.escada.desnivel", leitura: false, faixa: t.escadaDesnivel }),
T(U, "Cotas", "Número desejado de espelhos", "STAIRS_DESIRED_NUMBER_OF_RISERS", "inteiro", { calc: "escadaNDesejado", escrita: "ajustar.escada.n", leitura: false }),
T(U, "Cotas", "Número real de espelhos", "STAIRS_ACTUAL_NUM_RISERS", "inteiro", { calc: "escadaN", ifc: Y("Pset_StairCommon", "NumberOfRiser") }),
T(U, "Cotas", "Altura real do espelho", "STAIRS_ACTUAL_RISER_HEIGHT", "comprimento", { calc: "escadaE", ifc: Y("Pset_StairCommon", "RiserHeight") }),
T(U, "Cotas", "Profundidade real do piso", "STAIRS_ACTUAL_TREAD_DEPTH", "comprimento", { calc: "escadaP", escrita: "ajustar.escada.piso", leitura: false, ifc: Y("Pset_StairCommon", "TreadLength") }),
T(U, "Cotas", "Largura do lance", "RA_ESCADA_LARGURA", "comprimento", { calc: "escadaLargura", escrita: "ajustar.escada.largura", leitura: false, faixa: t.escadaLargura }),
T(U, "Cotas", "Número de pisos", "RA_ESCADA_PISOS", "inteiro", { calc: "escadaPisos", ifc: Y("Pset_StairCommon", "NumberOfTreads") }),
T(U, "Cotas", "Volume", "RA_ESCADA_VOLUME", "volume", { calc: "escadaVolume", ifc: Y("OrcaPRO_Escada", "Volume"), orc: Z("volume") }),
T(U, "Cotas", "Área de piso", "RA_ESCADA_AREA_PISO", "area", { calc: "escadaAreaPiso", ifc: Y("OrcaPRO_Escada", "AreaPiso"), orc: Z("area") }),
T(U, "Cotas", "Área de espelho", "RA_ESCADA_AREA_ESPELHO", "area", { calc: "escadaAreaEspelho", ifc: Y("OrcaPRO_Escada", "AreaEspelho") }),
T(U, "Cotas", "Área de fôrma", "RA_ESCADA_AREA_FORMA", "area", { calc: "escadaAreaForma", ifc: Y("OrcaPRO_Escada", "AreaForma"), orc: Z("areaForma") }),
T(U, "Cotas", "Comprimento do percurso", "RA_ESCADA_PERCURSO", "comprimento", { calc: "escadaPercurso", ifc: Y("OrcaPRO_Escada", "Comprimento"), orc: Z("comprimento") }),
T(V, "Regras de cálculo", "Altura máxima do espelho", "STAIRS_ATTR_MAX_RISER_HEIGHT", "comprimento", { calc: "escadaEmax", campo: "emax", escrita: "ajustarTipo.valores.emax", leitura: false, faixa: t.escadaEmax }),
T(V, "Regras de cálculo", "Profundidade mínima do piso", "STAIRS_ATTR_MINIMUM_TREAD_DEPTH", "comprimento", { calc: "escadaPmin", campo: "pmin", escrita: "ajustarTipo.valores.pmin", leitura: false, faixa: t.escadaPmin }),
T(V, "Regras de cálculo", "Largura mínima do lance", "STAIRSTYPE_MINIMUM_RUN_WIDTH", "comprimento", { calc: "escadaLarguraMin", campo: "larguraMin", escrita: "ajustarTipo.valores.larguraMin", leitura: false }),
T(V, "Regras de cálculo", "Regras de cálculo", "STAIRSTYPE_CALCULATION_RULES", "texto", { calc: "escadaRegra" }),
T(V, "Construção", "Tipo de trecho", "STAIRSTYPE_RUN_TYPE", "texto", { calc: "escadaTrecho" }),
T(V, "Construção", "Tipo de segmento de conexão", "STAIRSTYPE_LANDING_TYPE", "texto", { calc: "escadaPatamarTipo" }),
T(V, "Construção", "Função", "FUNCTION_PARAM", "lista", { campo: "funcao", padrao: "Interior", opcoes: ["Interior", "Exterior"], escrita: "ajustarTipo.valores.funcao" })
]
},
lance: {
nome: "Escadas: Lances", ifc: "IFCSTAIRFLIGHT", inventario: "lance_escada", familia: "Lance monolítico", prefixo: null, comum: "leitura", virtual: true,
defs: [
T(U, "Construção", "Começar com espelho", "STAIRS_RUN_BEGIN_WITH_RISER", "simnao", { calc: "verdadeiro" }),
T(U, "Construção", "Finalizar com espelho", "STAIRS_RUN_END_WITH_RISER", "simnao", { calc: "verdadeiro" }),
T(U, "Restrições", "Linha de localização", "STAIRS_RUN_LOCATIONPATH_JUSTFICATION", "texto", { calc: "lanceLocalizacao" }),
T(U, "Restrições", "Altura da base relativa", "STAIRS_RUN_BOTTOM_ELEVATION", "comprimento", { calc: "lanceBaseRel" }),
T(U, "Restrições", "Altura da parte superior relativa", "STAIRS_RUN_TOP_ELEVATION", "comprimento", { calc: "lanceTopoRel" }),
T(U, "Restrições", "Altura do trecho", "STAIRS_RUN_HEIGHT", "comprimento", { calc: "lanceAltura" }),
T(U, "Cotas", "Largura real do lance", "STAIRS_RUN_ACTUAL_RUN_WIDTH", "comprimento", { calc: "lanceLargura" }),
T(U, "Cotas", "Número real de espelhos", "STAIRS_RUN_ACTUAL_NUMBER_OF_RISERS", "inteiro", { calc: "lanceK", ifc: Y("Pset_StairFlightCommon", "NumberOfRiser") }),
T(U, "Cotas", "Número real de pisos", "STAIRS_RUN_ACTUAL_NUMBER_OF_TREADS", "inteiro", { calc: "lancePisos", ifc: Y("Pset_StairFlightCommon", "NumberOfTreads") }),
T(U, "Cotas", "Altura real do espelho", "STAIRS_RUN_ACTUAL_RISER_HEIGHT", "comprimento", { calc: "escadaE", ifc: Y("Pset_StairFlightCommon", "RiserHeight") }),
T(U, "Cotas", "Profundidade real do piso", "STAIRS_RUN_ACTUAL_TREAD_DEPTH", "comprimento", { calc: "escadaP", ifc: Y("Pset_StairFlightCommon", "TreadLength") }),
T(U, "Cotas", "Volume", "RA_LANCE_VOLUME", "volume", { calc: "lanceVolume", ifc: Y("Qto_StairFlightBaseQuantities", "NetVolume") })
]
},
patamar: {
nome: "Escadas: Patamares", ifc: "IFCSLAB", inventario: "patamar", familia: "Patamar de laje maciça", prefixo: null, comum: "leitura", virtual: true,
defs: [
T(U, "Restrições", "Altura relativa", "STAIRS_LANDING_BASE_ELEVATION", "comprimento", { calc: "patamarAltura" }),
T(U, "Cotas", "Espessura total", "STAIRS_LANDING_THICKNESS", "comprimento", { calc: "patamarEspessura", ifc: Y("Qto_SlabBaseQuantities", "Width") }),
T(U, "Cotas", "Área", "RA_PATAMAR_AREA", "area", { calc: "patamarArea", ifc: Y("Qto_SlabBaseQuantities", "NetArea") }),
T(U, "Cotas", "Volume", "RA_PATAMAR_VOLUME", "volume", { calc: "patamarVolume", ifc: Y("Qto_SlabBaseQuantities", "NetVolume") })
]
},
guarda: {
nome: "Guarda-corpos", ifc: "IFCRAILING", inventario: "guarda_corpo", familia: "Guarda-corpo", prefixo: "GC", comum: true,
defs: [
T(U, "Restrições", "Nível base", "STAIRS_RAILING_BASE_LEVEL_PARAM", "nivel", { calc: "nivelNome" }),
T(U, "Restrições", "Deslocamento da base", "STAIRS_RAILING_HEIGHT_OFFSET", "comprimento", { calc: "guardaDeslocBase" }),
T(U, "Cotas", "Comprimento", "CURVE_ELEM_LENGTH", "comprimento", { calc: "guardaComprimento", ifc: Y("Qto_RailingBaseQuantities", "Length"), orc: Z("comprimento") }),
T(U, "Cotas", "Montantes", "RA_GUARDA_MONTANTES", "inteiro", { calc: "guardaMontantes", ifc: Y("OrcaPRO_GuardaCorpo", "Montantes") }),
T(U, "Cotas", "Comprimento dos montantes", "RA_GUARDA_COMP_MONTANTES", "comprimento", { calc: "guardaCompMontantes", ifc: Y("OrcaPRO_GuardaCorpo", "ComprimentoMontantes") }),
T(U, "Cotas", "Área", "RA_GUARDA_AREA", "area", { calc: "guardaArea", ifc: Y("OrcaPRO_GuardaCorpo", "Area"), orc: Z("area") }),
T(V, "Construção", "Altura do guarda-corpo", "STAIRS_RAILING_HEIGHT", "comprimento", { calc: "guardaAltura", ifc: Y("Pset_RailingCommon", "Height") }),
T(V, "Construção", "Colocação do balaústre", "STAIRS_RAILING_BALUSTER_PLACEMENT", "texto", { calc: "guardaColocacao" }),
T(V, "Construção", "Vão máximo entre montantes", "RA_GUARDA_ESPAC", "comprimento", { calc: "guardaEspac", campo: "espac", escrita: "ajustarTipo.valores.espac", leitura: false, faixa: t.guardaEspac }),
T(V, "Corrimão superior", "Usar guarda-corpo superior", "RAILING_SYSTEM_HAS_TOP_RAIL", "simnao", { calc: "verdadeiro" }),
T(V, "Corrimão superior", "Altura", "RAILING_SYSTEM_TOP_RAIL_HEIGHT_PARAM", "comprimento", { calc: "guardaAltura", campo: "altura", escrita: "ajustarTipo.valores.altura", leitura: false, faixa: t.guardaAltura }),
T(V, "Corrimão superior", "Tipo", "RAILING_SYSTEM_TOP_RAIL_TYPES_PARAM", "texto", { calc: "guardaCorrimao" })
]
},
volume: {
nome: "Volumes", ifc: "IFCBUILDINGELEMENTPROXY", inventario: null, familia: "Volume modelado", prefixo: null, comum: false, semTipo: true,
defs: [
T(U, "Água dentro", "Tem água", "RA_AGUA_LIGADA", "simnao", { calc: "volTemAgua", escrita: "volagua.ligada", leitura: false, filtro: false }),
T(U, "Água dentro", "Altura da água", "RA_AGUA_ALTURA", "comprimento", { calc: "volAguaAltura", escrita: "volagua.altura", leitura: false, casas: 3, faixa: { min: 0, max: 100 }, filtro: false }),
T(U, "Água dentro", "Litros de água", "RA_AGUA_LITROS", "numero", { calc: "volAguaLitros", escrita: "volagua.litros", leitura: false, un: "L", casas: 0, faixa: { min: 0, max: 1e9 }, filtro: false }),
T(U, "Água dentro", "Porcentagem cheia", "RA_AGUA_PCT", "numero", { calc: "volAguaPct", escrita: "volagua.pct", leitura: false, un: "%", casas: 1, faixa: { min: 0, max: 100 }, filtro: false }),
T(U, "Água dentro", "Capacidade até a borda", "RA_AGUA_CAPACIDADE", "numero", { calc: "volAguaCapacidade", un: "L", casas: 0, filtro: false }),
T(U, "Água dentro", "Peso da água", "RA_AGUA_PESO", "massa", { calc: "volAguaPeso", casas: 0, filtro: false }),
T(U, "Água dentro", "Aviso", "RA_AGUA_AVISO", "texto", { calc: "volAguaAviso", filtro: false }),
T(U, "Materiais e acabamentos", "Material", "RA_VOL_MATERIAL", "texto", { calc: "volMaterial", filtro: false }),
T(U, "Cotas", "Volume", "RA_VOL_VOLUME", "volume", { calc: "volVolume", filtro: false }),
T(U, "Cotas", "Área", "RA_VOL_AREA", "area", { calc: "volArea", filtro: false })
]
},
cobertura: {
nome: "Telhados", ifc: "IFCROOF", inventario: null, familia: "Cobertura por águas", prefixo: "C", comum: true,
defs: [
T(U, "Restrições", "Nível base", "RA_COB_NIVEL_BASE", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "ajustar.restricoes.nivelBase", leitura: false, revit: { bip: null, pendente: "B.3 — telhado a coletar" } }),
T(U, "Restrições", "Deslocamento da base do nível", "RA_COB_DESLOC_BASE", "comprimento", { calc: "cobDeslocBase", escrita: "ajustar.restricoes.deslocBase", leitura: false, revit: { bip: null, pendente: "B.3 — telhado a coletar" } }),
T(U, "Cotas", "Inclinação", "ROOF_SLOPE", "inclinacao", { calc: "cobInclinacao", faixa: t.coberturaInclinacao }),
T(U, "Cotas", "Espessura", "RA_COB_ESPESSURA", "comprimento", { calc: "cobEspessura", faixa: t.coberturaEspessura, revit: { bip: null, pendente: "B.3 — telhado a coletar" } }),
T(U, "Cotas", "Beiral", "RA_COB_BEIRAL", "comprimento", { calc: "cobBeiral", faixa: t.coberturaBeiral }),
T(U, "Cotas", "Número de águas", "RA_COB_AGUAS", "inteiro", { calc: "cobAguas" }),
T(U, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "cobArea", ifc: Y("Qto_RoofBaseQuantities", "NetArea"), orc: Z("area") }),
T(U, "Cotas", "Área de projeção", "RA_COB_AREA_PROJECAO", "area", { calc: "cobProjecao", ifc: Y("Qto_RoofBaseQuantities", "ProjectedArea"), orc: Z("areaProjecao") }),
T(U, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "cobVolume", ifc: Y("OrcaPRO_Cobertura", "Volume"), orc: Z("volume") }),
T(U, "Cotas", "Comprimento da cumeeira", "RA_COB_CUMEEIRA", "comprimento", { calc: "cobCumeeira", ifc: Y("OrcaPRO_Cobertura", "ComprimentoCumeeira"), orc: Z("comprimento") })
]
},
rodape: {
nome: "Rodapés", ifc: "IFCCOVERING", inventario: null, familia: "Rodapé", prefixo: "RO", comum: false,
defs: [
T(U, "Cotas", "Altura", "RA_RODAPE_ALTURA", "comprimento", { calc: "rodapeAltura", escrita: "rodape.altura", leitura: false, casas: 3, faixa: { min: 0.02, max: 0.5 }, padrao: 0.07, ifc: Y("OrcaPRO_Rodape", "Altura") }),
T(U, "Cotas", "Espessura", "RA_RODAPE_ESPESSURA", "comprimento", { calc: "rodapeEspessura", escrita: "rodape.espessura", leitura: false, casas: 3, faixa: { min: 0.003, max: 0.1 }, padrao: 0.015, ifc: Y("OrcaPRO_Rodape", "Espessura") }),
T(U, "Construção", "Embutido", "RA_RODAPE_EMBUTIDO", "simnao", { calc: "rodapeEmbutido", escrita: "rodape.embutido", leitura: false, padrao: false }),
T(U, "Construção", "Face", "RA_RODAPE_FACE", "lista", { calc: "rodapeFace", escrita: "rodape.face", leitura: false, opcoes: ["Dentro", "Fora", "Ambas"] }),
T(U, "Materiais e acabamentos", "Material", "RA_RODAPE_MATERIAL", "texto", { calc: "rodapeMaterial", escrita: "rodape.material", leitura: false, filtro: false }),
T(U, "Materiais e acabamentos", "Material em uso neste trecho", "RA_RODAPE_MATERIAL_EF", "texto", { calc: "rodapeMaterialEfetivo", filtro: false }),
T(U, "Cotas", "Comprimento", "RA_RODAPE_COMPRIMENTO", "comprimento", { calc: "rodapeComprimento", ifc: Y("OrcaPRO_Rodape", "Comprimento"), orc: Z("comprimento") }),
T(U, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "rodapeArea", ifc: Y("Qto_CoveringBaseQuantities", "NetArea"), orc: Z("area") }),
T(U, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "rodapeVolume", ifc: Y("OrcaPRO_Rodape", "Volume"), orc: Z("volume"), revit: { bip: null, pendente: "Rodapé: peça própria do OrçaPRO" } }),
T(U, "Restrições", "Parede", "RA_RODAPE_PAREDE", "texto", { calc: "rodapeParede" }),
T(U, "Restrições", "Lado da parede", "RA_RODAPE_LADO", "texto", { calc: "rodapeFaceDaParede" }),
T(U, "Restrições", "Ambiente (piso em contato)", "RA_RODAPE_AMBIENTE", "texto", { calc: "rodapeAmbiente" })
]
},
forro: {
nome: "Forros", ifc: "IFCCOVERING", inventario: "forro", familia: "Forro composto", prefixo: "FO", comum: true,
defs: [
T(U, "Restrições", "Nível", "LEVEL_PARAM", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "forro.nivelId", leitura: false }),
T(U, "Restrições", "Altura do deslocamento do nível", "CEILING_HEIGHTABOVELEVEL_PARAM", "comprimento", { calc: "forroDeslocNivel", escrita: "forro.deslocNivel", leitura: false, padrao: 2.6, faixa: t.forroDesloc }),
T(U, "Restrições", "Delimitação de ambientes", "WALL_ATTR_ROOM_BOUNDING", "simnao", { calc: "pecaDelimita", escrita: "forro.delimitaAmbiente", leitura: false, padrao: true }),
T(U, "Restrições", "Contorno", "RA_FORRO_MODO", "texto", { calc: "forroModo" }),
T(U, "Restrições", "Seguir as paredes", "RA_FORRO_SEGUIR", "lista", { calc: "pcSeguir", escrita: "forro.seguir", leitura: false, opcoes: ["Sim", "Não"] }),
T(U, "Restrições", "Arestas que seguem paredes", "RA_FORRO_SEGUIR_ARESTAS", "texto", { calc: "pcSeguirN" }),
T(U, "Cotas", "Inclinação", "ROOF_SLOPE", "angulo", { calc: "forroInclinacao", escrita: "forro.inclinacao", leitura: false, faixa: t.forroInclinacao }),
T(U, "Cotas", "Direção da inclinação", "RA_FORRO_DIR_INCLINACAO", "angulo", { calc: "forroDirInclinacao", escrita: "forro.dirInclinacao", leitura: false }),
T(U, "Cotas", "Perímetro", "HOST_PERIMETER_COMPUTED", "comprimento", { calc: "forroPerimetro", ifc: Y("OrcaPRO_Forro", "Perimetro"), orc: Z("comprimento") }),
T(U, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "forroArea", ifc: Y("Qto_CoveringBaseQuantities", "NetArea"), orc: Z("area") }),
T(U, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "forroVolume", ifc: Y("OrcaPRO_Forro", "Volume"), orc: Z("volume"), revit: { bip: null, pendente: "P2-B — forro composto: o inventário traz o básico (sem volume)" } }),
T(U, "Cotas", "Área bruta", "RA_FORRO_AREA_BRUTA", "area", { calc: "forroAreaBruta", ifc: Y("Qto_CoveringBaseQuantities", "GrossArea"), orc: Z("areaBruta") }),
T(U, "Cotas", "Área dos furos", "RA_FORRO_AREA_FUROS", "area", { calc: "forroAreaFuros", ifc: Y("OrcaPRO_Forro", "AreaFuros") }),
T(U, "Cotas", "Elevação da face inferior", "RA_FORRO_COTA", "comprimento", { calc: "forroCota" }),
T(V, "Construção", "Estrutura", "RA_FORRO_ESTRUTURA", "texto", { calc: "forroEstrutura" }),
T(V, "Construção", "Espessura", "RA_FORRO_ESPESSURA", "comprimento", { calc: "forroEspessura", casas: 4, ifc: Y("Qto_CoveringBaseQuantities", "Width") }),
T(V, "Materiais e acabamentos", "Material", "MATERIAL_ID_PARAM", "material", { calc: "forroMaterial" })
]
},
telhado: {
nome: "Telhados", ifc: "IFCROOF", inventario: null, familia: "Telhado básico", prefixo: "TL", comum: true, semTipo: true,
defs: [
T(U, "Restrições", "Nível base", "ROOF_BASE_LEVEL_PARAM", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "telhado.nivelId", leitura: false, revit: X }),
T(U, "Restrições", "Deslocamento da base do nível", "ROOF_LEVEL_OFFSET_PARAM", "comprimento", { calc: "teDesloc", escrita: "telhado.deslocBase", leitura: false, faixa: t.telhadoDesloc, revit: X }),
T(U, "Construção", "Corte de caibro", "ROOF_EAVE_CUT_PARAM", "texto", { calc: "teCorte", revit: X }),
T(U, "Construção", "Beiral (projeção na parede)", "RA_TELHADO_BEIRAL", "comprimento", { calc: "teBeiral", escrita: "telhado.beiral", leitura: false, faixa: t.coberturaBeiral, ifc: Y("OrcaPRO_Telhado", "Beiral") }),
T(U, "Construção", "Modo", "RA_TELHADO_MODO", "texto", { calc: "teModo" }),
T(U, "Construção", "Unido ao telhado", "RA_TELHADO_UNIR", "texto", { calc: "teUnir", escrita: "telhado.unir", leitura: false, ifc: Y("OrcaPRO_Telhado", "UnidoA") }),
T(U, "Construção", "Seguir as paredes", "RA_TELHADO_SEGUIR", "lista", { calc: "teSeguir", escrita: "telhado.seguir", leitura: false, opcoes: ["Sim", "Não"] }),
T(U, "Construção", "Arestas que seguem paredes", "RA_TELHADO_SEGUIR_ARESTAS", "texto", { calc: "teSeguirN" }),
T(U, "Construção", "Modelo (estrutura e telhas)", "RA_TELHADO_MODELO", "texto", { calc: "teModelo", filtro: false }),
T(U, "Construção", "Avisos do modelo", "RA_TELHADO_AVISOS_MODELO", "texto", { calc: "teAvisosModelo", filtro: false }),
T(U, "Cotas", "Inclinação", "ROOF_SLOPE", "inclinacao", { calc: "teInclinacao", escrita: "telhado.inclinacao", leitura: false, faixa: t.coberturaInclinacao, ifc: Y("OrcaPRO_Telhado", "Inclinacao") }),
T(U, "Cotas", "Inclinação por aresta (%)", "RA_TELHADO_INCLINACOES", "texto", { calc: "teInclinacoes", escrita: "telhado.inclinacoes", leitura: false, filtro: false, ifc: Y("OrcaPRO_Telhado", "InclinacaoPorAresta") }),
T(U, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "teArea", ifc: Y("Qto_RoofBaseQuantities", "NetArea"), orc: Z("area") }),
T(U, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "teVolume", ifc: Y("OrcaPRO_Telhado", "Volume"), orc: Z("volume") }),
T(U, "Cotas", "Aço da trama de terças (conjunto)", "RA_TELHADO_ACO_KG", "massa", { calc: "teAcoKgConj", orc: Z("acoKg"), filtro: false, so: "conjunto" }),
T(U, "Cotas", "Aço do X e das correntes (conjunto)", "RA_TELHADO_CONTRAVENTO_KG", "massa", { calc: "teContraventoKg", orc: Z("contraventoKg"), filtro: false, so: "conjunto" }),
T(U, "Cotas", "Aço dos calços (conjunto)", "RA_TELHADO_CALCO_KG", "massa", { calc: "teCalcoKg", orc: Z("calcoKg"), filtro: false, so: "conjunto" }),
T(U, "Cotas", "Contrarrufo de encontro (conjunto)", "RA_TELHADO_CONTRARRUFO", "comprimento", { calc: "teContrarrufoM", orc: Z("contrarrufoM"), filtro: false, so: "conjunto" }),
T(U, "Cotas", "Área de projeção", "RA_TELHADO_PROJECAO", "area", { calc: "teProjecao", ifc: Y("Qto_RoofBaseQuantities", "ProjectedArea"), orc: Z("areaProjecao") }),
T(U, "Cotas", "Número de águas", "RA_TELHADO_AGUAS", "inteiro", { calc: "teAguas", ifc: Y("OrcaPRO_Telhado", "Aguas") }),
T(U, "Cotas", "Comprimento da cumeeira", "RA_TELHADO_CUMEEIRA", "comprimento", { calc: "teCumeeira", ifc: Y("OrcaPRO_Telhado", "Cumeeira"), orc: Z("comprimento") }),
T(U, "Cotas", "Comprimento dos espigões", "RA_TELHADO_ESPIGAO", "comprimento", { calc: "teEspigao", ifc: Y("OrcaPRO_Telhado", "Espigoes"), orc: Z("espigao") }),
T(U, "Cotas", "Comprimento dos rincões", "RA_TELHADO_RINCAO", "comprimento", { calc: "teRincao", ifc: Y("OrcaPRO_Telhado", "Rincoes"), orc: Z("rincao") }),
T(U, "Cotas", "Comprimento do beiral", "RA_TELHADO_BEIRAL_COMP", "comprimento", { calc: "teBeiralComp", ifc: Y("OrcaPRO_Telhado", "ComprimentoBeiral"), orc: Z("beiral") }),
T(U, "Cotas", "Comprimento das empenas", "RA_TELHADO_EMPENA", "comprimento", { calc: "teEmpena", ifc: Y("OrcaPRO_Telhado", "ComprimentoEmpenas"), orc: Z("empena") }),
T(U, "Cotas", "Cota do apoio", "RA_TELHADO_COTA_APOIO", "comprimento", { calc: "teCotaApoio" }),
T(U, "Cotas", "Altura máxima do cume", "ACTUAL_MAX_RIDGE_HEIGHT_PARAM", "comprimento", { calc: "teCotaCumeeira", revit: X }),
T(U, "Cotas", "Área recortada pela união", "RA_TELHADO_AREA_UNIAO", "area", { calc: "teAreaRemovida" }),
T(V, "Construção", "Estrutura", "ROOF_STRUCTURE_ID_PARAM", "texto", { calc: "teEstrutura", revit: X }),
T(V, "Construção", "Espessura padrão", "ROOF_ATTR_DEFAULT_THICKNESS_PARAM", "comprimento", { calc: "teEspessura", casas: 4, revit: X }),
T(V, "Materiais e acabamentos", "Material", "RA_TELHADO_MATERIAL", "material", { calc: "teMaterial" })
]
},
platibanda: {
nome: "Platibandas", ifc: "IFCWALL", inventario: null, familia: "Platibanda", prefixo: "PL", comum: true, semTipo: true,
defs: [
T(U, "Construção", "Material", "RA_PLATIBANDA_MATERIAL", "texto", { calc: "plMaterial", ifc: Y("OrcaPRO_Platibanda", "Material") }),
T(U, "Outros", "ID de hospedeiro", "HOST_ID_PARAM", "texto", { calc: "plTelhado" }),
T(U, "Cotas", "Espessura", "RA_PLATIBANDA_ESPESSURA", "comprimento", { calc: "plEspessura", escrita: "platibanda.espessura", leitura: false, ifc: Y("OrcaPRO_Platibanda", "Espessura") }),
T(U, "Cotas", "Altura", "RA_PLATIBANDA_ALTURA", "comprimento", { calc: "plAltura", escrita: "platibanda.altura", leitura: false, ifc: Y("OrcaPRO_Platibanda", "Altura") }),
T(U, "Restrições", "Cota da base", "RA_PLATIBANDA_BASE", "comprimento", { calc: "plBase", escrita: "platibanda.base", leitura: false, ifc: Y("OrcaPRO_Platibanda", "CotaBase") }),
T(U, "Cotas", "Cota do topo", "RA_PLATIBANDA_TOPO", "comprimento", { calc: "plTopo", escrita: "platibanda.topo", leitura: false, ifc: Y("OrcaPRO_Platibanda", "CotaTopo") }),
T(U, "Cotas", "Comprimento", "CURVE_ELEM_LENGTH", "comprimento", { calc: "plComprimento", ifc: Y("Qto_WallBaseQuantities", "Length"), orc: Z("comprimento") }),
T(U, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "plArea", ifc: Y("Qto_WallBaseQuantities", "NetSideArea"), orc: Z("area") }),
T(U, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "plVolume", ifc: Y("Qto_WallBaseQuantities", "NetVolume"), orc: Z("volume") })
]
},
borda: {
nome: "Bordas do telhado", ifc: "IFCCOVERING", inventario: null, familia: null, prefixo: "BT", comum: true, semTipo: true,
defs: [
T(U, "Restrições", "Tipo de borda", "RA_BORDA_TIPO", "texto", { calc: "boTipo" }),
T(U, "Restrições", "Arestas do telhado", "RA_BORDA_ARESTAS", "texto", { calc: "boArestas" }),
T(U, "Outros", "ID de hospedeiro", "HOST_ID_PARAM", "texto", { calc: "boTelhado" }),
T(U, "Cotas", "Comprimento", "CURVE_ELEM_LENGTH", "comprimento", { calc: "boComprimento", ifc: Y("OrcaPRO_Borda", "Comprimento"), orc: Z("comprimento") }),
T(U, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "boArea", ifc: Y("OrcaPRO_Borda", "Area"), orc: Z("area") }),
T(U, "Cotas", "Largura do perfil", "RA_BORDA_LARGURA", "comprimento", { calc: "boLargura", escrita: "borda.largura", leitura: false, ifc: Y("OrcaPRO_Borda", "LarguraPerfil") }),
T(U, "Cotas", "Altura do perfil", "RA_BORDA_ALTURA", "comprimento", { calc: "boAltura", escrita: "borda.altura", leitura: false, ifc: Y("OrcaPRO_Borda", "AlturaPerfil") })
]
},
fundacao: {
nome: "Fundações estruturais", ifc: "IFCFOOTING", inventario: null, familia: null, prefixo: "F", comum: true, semTipo: true,
defs: [
T(U, "Restrições", "Nível", "FAMILY_LEVEL_PARAM", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "fundacao.nivelId", leitura: false }),
T(U, "Restrições", "Deslocamento do topo", "RA_FUND_DESLOC_TOPO", "comprimento", { calc: "fuDesloc", escrita: "fundacao.deslocTopo", leitura: false, faixa: t.fundDesloc }),
T(U, "Construção", "Tipo de fundação", "RA_FUND_TIPO", "texto", { calc: "fuTipo", ifc: Y("OrcaPRO_Fundacao", "Tipo") }),
T(U, "Cotas", "Largura", "RA_FUND_LARGURA", "comprimento", { calc: "fuLargura", escrita: "fundacao.largura", leitura: false, faixa: t.fundDim, ifc: Y("OrcaPRO_Fundacao", "Largura") }),
T(U, "Cotas", "Comprimento", "RA_FUND_COMPRIMENTO", "comprimento", { calc: "fuComprimento", escrita: "fundacao.comprimento", leitura: false, faixa: t.fundDim, ifc: Y("OrcaPRO_Fundacao", "Comprimento") }),
T(U, "Cotas", "Altura (espessura da fundação)", "RA_FUND_ALTURA", "comprimento", { calc: "fuAltura", escrita: "fundacao.altura", leitura: false, faixa: t.fundAltura, ifc: Y("OrcaPRO_Fundacao", "Altura") }),
T(U, "Cotas", "Altura do rodapé (chanfrada)", "RA_FUND_ALTURA_BASE", "comprimento", { calc: "fuAlturaBase", escrita: "fundacao.alturaBase", leitura: false }),
T(U, "Cotas", "Largura do topo (chanfrada)", "RA_FUND_LARGURA_TOPO", "comprimento", { calc: "fuLarguraTopo", escrita: "fundacao.larguraTopo", leitura: false }),
T(U, "Cotas", "Comprimento do topo (chanfrada)", "RA_FUND_COMPRIMENTO_TOPO", "comprimento", { calc: "fuComprimentoTopo", escrita: "fundacao.comprimentoTopo", leitura: false }),
T(U, "Cotas", "Número de estacas", "RA_FUND_N_ESTACAS", "inteiro", { calc: "fuNEstacas", escrita: "fundacao.nEstacas", leitura: false, ifc: Y("OrcaPRO_Fundacao", "NumeroEstacas") }),
T(U, "Cotas", "Diâmetro da estaca", "RA_FUND_DIAMETRO", "comprimento", { calc: "fuDiametro", escrita: "fundacao.diametro", leitura: false, ifc: Y("OrcaPRO_Fundacao", "DiametroEstaca") }),
T(U, "Cotas", "Comprimento da estaca", "RA_FUND_COMP_ESTACA", "comprimento", { calc: "fuCompEstaca", escrita: "fundacao.comprimentoEstaca", leitura: false, ifc: Y("OrcaPRO_Fundacao", "ComprimentoEstaca") }),
T(U, "Cotas", "Espaçamento das estacas", "RA_FUND_ESPACAMENTO", "comprimento", { calc: "fuEspacamento", escrita: "fundacao.espacamento", leitura: false }),
T(U, "Cotas", "Elevação no topo", "STRUCTURAL_ELEVATION_AT_TOP", "comprimento", { calc: "fuTopo" }),
T(U, "Cotas", "Elevação na parte inferior", "STRUCTURAL_ELEVATION_AT_BOTTOM", "comprimento", { calc: "fuFundo" }),
T(U, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "fuVolume", ifc: Y("OrcaPRO_Fundacao", "Volume"), orc: Z("volume") }),
T(U, "Cotas", "Área da base", "RA_FUND_AREA_BASE", "area", { calc: "fuAreaBase", ifc: Y("OrcaPRO_Fundacao", "AreaBase"), orc: Z("area") }),
T(U, "Cotas", "Área de fôrma", "RA_FUND_AREA_FORMA", "area", { calc: "fuForma", ifc: Y("OrcaPRO_Fundacao", "AreaForma"), orc: Z("areaForma") }),
T(U, "Cotas", "Comprimento (baldrame, estaca; perímetro do radier)", "RA_FUND_COMPRIMENTO_PECA", "comprimento", { calc: "fuComprimentoPeca", ifc: Y("OrcaPRO_Fundacao", "ComprimentoPeca"), orc: Z("comprimento") }),
T(U, "Cotas", "Estacas (comprimento total)", "RA_FUND_ESTACAS", "comprimento", { calc: "fuEstacas", ifc: Y("OrcaPRO_Fundacao", "EstacasComprimento"), orc: Z("estacas") }),
T(U, "Cotas", "Estacas (volume)", "RA_FUND_VOL_ESTACAS", "volume", { calc: "fuVolEstacas", ifc: Y("OrcaPRO_Fundacao", "EstacasVolume"), orc: Z("volumeEstacas") }),
T(U, "Cotas", "Escavação", "RA_FUND_ESCAVACAO", "volume", { calc: "fuEscavacao", ifc: Y("OrcaPRO_Fundacao", "Escavacao"), orc: Z("escavacao") }),
T(U, "Cotas", "Profundidade da escavação", "RA_FUND_PROF_ESC", "comprimento", { calc: "fuProfEsc" }),
T(U, "Cotas", "Reaterro", "RA_FUND_REATERRO", "volume", { calc: "fuReaterro", ifc: Y("OrcaPRO_Fundacao", "Reaterro"), orc: Z("reaterro") }),
T(U, "Cotas", "Lastro (volume)", "RA_FUND_LASTRO", "volume", { calc: "fuLastro", ifc: Y("OrcaPRO_Fundacao", "LastroVolume"), orc: Z("lastro") }),
T(U, "Cotas", "Lastro (área)", "RA_FUND_LASTRO_AREA", "area", { calc: "fuLastroArea", ifc: Y("OrcaPRO_Fundacao", "LastroArea"), orc: Z("lastroArea") }),
T(U, "Construção", "Espessura do lastro", "RA_FUND_LASTRO_ESP", "comprimento", { calc: "fuLastroEsp", escrita: "fundacao.lastro", leitura: false }),
T(U, "Construção", "Folga da escavação (cada lado)", "RA_FUND_FOLGA", "comprimento", { calc: "fuFolga", escrita: "fundacao.folga", leitura: false }),
T(U, "Construção", "Cota do terreno (em relação ao nível)", "RA_FUND_TERRENO", "comprimento", { calc: "fuTerreno", escrita: "fundacao.terreno", leitura: false }),
T(U, "Estrutural", "Taxa de aço", "RA_FUND_TAXA_ACO", "numero", { calc: "fuTaxa", escrita: "fundacao.taxaAco", leitura: false, un: "kg/m³", casas: 1, ifc: Y("OrcaPRO_Fundacao", "TaxaAco") }),
T(U, "Estrutural", "Aço (pela taxa)", "RA_FUND_ACO", "massa", { calc: "fuAco", ifc: Y("OrcaPRO_Fundacao", "Aco"), orc: Z("aco") }),
T(U, "Estrutural", "Taxa de aço das estacas", "RA_FUND_TAXA_ACO_ESTACA", "numero", { calc: "fuTaxaEstaca", escrita: "fundacao.taxaAcoEstaca", leitura: false, un: "kg/m³", casas: 1 }),
T(U, "Estrutural", "Aço das estacas (pela taxa)", "RA_FUND_ACO_ESTACAS", "massa", { calc: "fuAcoEstacas", ifc: Y("OrcaPRO_Fundacao", "AcoEstacas"), orc: Z("acoEstacas") }),
T(U, "Materiais e acabamentos", "Material estrutural", "STRUCTURAL_MATERIAL_PARAM", "material", { calc: "fuMaterial" })
].concat(W(true, true))
},
porta: {
nome: "Portas", ifc: "IFCDOOR", inventario: "porta", familia: null, prefixo: "P", comum: true, grupoFamilia: true,
defs: da("porta")
},
janela: {
nome: "Janelas", ifc: "IFCWINDOW", inventario: "janela", familia: null, prefixo: "J", comum: true, grupoFamilia: true,
defs: da("janela")
},
generico: {
nome: "Modelos genéricos", ifc: "IFCBUILDINGELEMENTPROXY", inventario: null, familia: null, prefixo: "G", comum: true, grupoFamilia: true,
defs: da("generico")
},
tubo: {
nome: "Tubulação", ifc: "IFCPIPESEGMENT", inventario: "tubo", familia: null, prefixo: null, comum: false, mep: true,
defs: [
T(U, "Restrições", "Elevação central do início", "RBS_START_OFFSET_PARAM", "comprimento", { calc: "mepElevIni", casas: 3, escrita: "instCota.p1", leitura: false }),
T(U, "Restrições", "Elevação central de término", "RBS_END_OFFSET_PARAM", "comprimento", { calc: "mepElevFim", casas: 3, escrita: "instCota.p2", leitura: false }),
T(U, "Restrições", "Inclinação", "RBS_PIPE_SLOPE", "inclinacao", { calc: "mepInclinacao", casas: 2 }),
T(U, "Mecânica", "Classificação do sistema", "RBS_SYSTEM_CLASSIFICATION_PARAM", "texto", { calc: "mepSistema" }),
T(U, "Mecânica", "Tipo de sistema", "RBS_PIPING_SYSTEM_TYPE_PARAM", "texto", { calc: "mepTipoSistema" }),
T(U, "Mecânica", "Nome do sistema", "RBS_SYSTEM_NAME_PARAM", "texto", { calc: "mepNomeSistema", escrita: "instSistema.nome", leitura: false }),
T(U, "Mecânica", "Abreviatura do sistema", "RBS_DUCT_PIPE_SYSTEM_ABBREVIATION_PARAM", "texto", { calc: "mepAbrev" }),
T(U, "Mecânica", "Material", "RBS_PIPE_MATERIAL_PARAM", "texto", { calc: "mepMaterial" }),
T(U, "Mecânica", "Segmento de tubulação", "RBS_PIPE_SEGMENT_PARAM", "texto", { calc: "mepSegmento" }),
T(U, "Cotas", "Diâmetro", "RBS_PIPE_DIAMETER_PARAM", "inteiro", { calc: "mepDn", un: "mm", escrita: "instAlterar.dn", leitura: false }),
T(U, "Cotas", "Tamanho", "RBS_CALCULATED_SIZE", "texto", { calc: "mepTamanho" }),
T(U, "Cotas", "Comprimento", "CURVE_ELEM_LENGTH", "comprimento", { calc: "mepComprimento", casas: 3, ifc: Y("Qto_PipeSegmentBaseQuantities", "Length") }),
T(U, "Cotas", "Comprimento em planta", "RA_MEP_COMPRIMENTO_PLANTA", "comprimento", { calc: "mepComprimentoH", casas: 3 }),
T(U, "Cotas", "Desnível", "RA_MEP_DESNIVEL", "comprimento", { calc: "mepDesnivel", casas: 3 }),
T(U, "Dados de identidade", "Aplicação (SINAPI)", "RA_MEP_APLICACAO", "texto", { calc: "mepAplicacao" }),
T(U, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigo" })
]
},
conexao_tubo: {
nome: "Conexões de tubo", ifc: "IFCPIPEFITTING", inventario: "conexao_tubo", familia: null, prefixo: null, comum: false, mep: true,
defs: [
T(U, "Mecânica", "Classificação do sistema", "RBS_SYSTEM_CLASSIFICATION_PARAM", "texto", { calc: "mepSistema" }),
T(U, "Mecânica", "Tipo de sistema", "RBS_PIPING_SYSTEM_TYPE_PARAM", "texto", { calc: "mepTipoSistema" }),
T(U, "Mecânica", "Nome do sistema", "RBS_SYSTEM_NAME_PARAM", "texto", { calc: "mepNomeSistema" }),
T(U, "Mecânica", "Abreviatura do sistema", "RBS_DUCT_PIPE_SYSTEM_ABBREVIATION_PARAM", "texto", { calc: "mepAbrev" }),
T(U, "Cotas", "Ângulo", "RA_MEP_ANGULO", "angulo", { calc: "mepAngulo", revit: { bip: null, nome: "Angle" } }),
T(U, "Cotas", "Diâmetro nominal", "RBS_PIPE_DIAMETER_PARAM", "inteiro", { calc: "mepDn", un: "mm", escrita: "instAlterar.dn", leitura: false, revit: { bip: null, nome: "Nominal Diameter" } }),
T(U, "Cotas", "Tamanho", "RBS_CALCULATED_SIZE", "texto", { calc: "mepTamanho" }),
T(U, "Dados de identidade", "Conexão", "RA_MEP_CONEXAO", "texto", { calc: "mepTipoConexao" }),
T(U, "Dados de identidade", "Trechos", "RA_MEP_TRECHOS", "texto", { calc: "mepTrechos" }),
T(U, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigo" })
]
},
acessorio_tubo: {
nome: "Acessórios do tubo", ifc: "IFCVALVE", inventario: null, familia: null, prefixo: null, comum: false, mep: true,
defs: [
T(U, "Mecânica", "Classificação do sistema", "RBS_SYSTEM_CLASSIFICATION_PARAM", "texto", { calc: "mepSistema" }),
T(U, "Mecânica", "Tipo de sistema", "RBS_PIPING_SYSTEM_TYPE_PARAM", "texto", { calc: "mepTipoSistema" }),
T(U, "Mecânica", "Nome do sistema", "RBS_SYSTEM_NAME_PARAM", "texto", { calc: "mepNomeSistema" }),
T(U, "Mecânica", "Abreviatura do sistema", "RBS_DUCT_PIPE_SYSTEM_ABBREVIATION_PARAM", "texto", { calc: "mepAbrev" }),
T(U, "Cotas", "Tamanho", "RBS_CALCULATED_SIZE", "texto", { calc: "mepTamanho" }),
T(U, "Cotas", "Face a face", "RA_MEP_FACE_A_FACE", "comprimento", { calc: "mepFaceAFace", casas: 3 }),
T(U, "Dados de identidade", "Variante", "RA_MEP_VARIANTE", "texto", { calc: "mepVariante" }),
T(U, "Dados de identidade", "Trechos", "RA_MEP_TRECHOS", "texto", { calc: "mepTrechos" }),
T(U, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigo" })
]
},
eletroduto: {
nome: "Conduites", ifc: "IFCCABLECARRIERSEGMENT", inventario: null, familia: null, prefixo: null, comum: false, mep: true,
defs: [
T(U, "Restrições", "Elevação central do início", "RBS_START_OFFSET_PARAM", "comprimento", { calc: "mepElevIni", casas: 3 }),
T(U, "Restrições", "Elevação central de término", "RBS_END_OFFSET_PARAM", "comprimento", { calc: "mepElevFim", casas: 3 }),
T(U, "Elétrica", "Material", "RA_MEP_MATERIAL", "texto", { calc: "mepMaterial" }),
T(U, "Elétrica", "Nome do sistema", "RA_MEP_NOME_SISTEMA", "texto", { calc: "mepNomeSistema", escrita: "instSistema.nome", leitura: false }),
T(U, "Cotas", "Diâmetro (tamanho comercial)", "RA_MEP_DN", "inteiro", { calc: "mepDn", un: "mm", escrita: "instAlterar.dn", leitura: false }),
T(U, "Cotas", "Tamanho", "RBS_CALCULATED_SIZE", "texto", { calc: "mepTamanho" }),
T(U, "Cotas", "Comprimento", "CURVE_ELEM_LENGTH", "comprimento", { calc: "mepComprimento", casas: 3 }),
T(U, "Dados de identidade", "Aplicação (SINAPI)", "RA_MEP_APLICACAO", "texto", { calc: "mepAplicacao" }),
T(U, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigo" })
]
},
conexao_eletroduto: {
nome: "Conexões do conduite", ifc: "IFCCABLECARRIERFITTING", inventario: null, familia: null, prefixo: null, comum: false, mep: true,
defs: [
T(U, "Elétrica", "Nome do sistema", "RA_MEP_NOME_SISTEMA", "texto", { calc: "mepNomeSistema" }),
T(U, "Cotas", "Tamanho", "RBS_CALCULATED_SIZE", "texto", { calc: "mepTamanho" }),
T(U, "Dados de identidade", "Conexão", "RA_MEP_CONEXAO", "texto", { calc: "mepTipoConexao" }),
T(U, "Dados de identidade", "Trechos", "RA_MEP_TRECHOS", "texto", { calc: "mepTrechos" }),
T(U, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigo" })
]
},
bandeja: {
nome: "Bandejas de cabos", ifc: "IFCCABLECARRIERSEGMENT", inventario: null, familia: null, prefixo: null, comum: false, mep: true,
defs: [
T(U, "Restrições", "Elevação central do início", "RBS_START_OFFSET_PARAM", "comprimento", { calc: "mepElevIni", casas: 3 }),
T(U, "Restrições", "Elevação central de término", "RBS_END_OFFSET_PARAM", "comprimento", { calc: "mepElevFim", casas: 3 }),
T(U, "Elétrica", "Nome do sistema", "RA_MEP_NOME_SISTEMA", "texto", { calc: "mepNomeSistema", escrita: "instSistema.nome", leitura: false }),
T(U, "Cotas", "Largura", "RA_MEP_LARGURA", "comprimento", { calc: "mepLargura", casas: 3 }),
T(U, "Cotas", "Altura", "RA_MEP_ALTURA", "comprimento", { calc: "mepAltura", casas: 3 }),
T(U, "Cotas", "Tamanho", "RBS_CALCULATED_SIZE", "texto", { calc: "mepTamanho" }),
T(U, "Cotas", "Comprimento", "CURVE_ELEM_LENGTH", "comprimento", { calc: "mepComprimento", casas: 3 }),
T(U, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigo" })
]
},
conexao_bandeja: {
nome: "Conexões da bandeja de cabos", ifc: "IFCCABLECARRIERFITTING", inventario: null, familia: null, prefixo: null, comum: false, mep: true,
defs: [
T(U, "Elétrica", "Nome do sistema", "RA_MEP_NOME_SISTEMA", "texto", { calc: "mepNomeSistema" }),
T(U, "Cotas", "Tamanho", "RBS_CALCULATED_SIZE", "texto", { calc: "mepTamanho" }),
T(U, "Dados de identidade", "Conexão", "RA_MEP_CONEXAO", "texto", { calc: "mepTipoConexao" }),
T(U, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigo" })
]
},
dispositivo_eletrico: { nome: "Dispositivos elétricos", ifc: "IFCOUTLET", inventario: null, familia: null, prefixo: "DE", comum: true, grupoFamilia: true, defs: da("dispositivo_eletrico").concat(ea()) },
luminaria: { nome: "Luminárias", ifc: "IFCLIGHTFIXTURE", inventario: null, familia: null, prefixo: "LU", comum: true, grupoFamilia: true, defs: da("luminaria").concat(ea()) },
equipamento_eletrico: { nome: "Equipamento elétrico", ifc: "IFCELECTRICDISTRIBUTIONBOARD", inventario: null, familia: null, prefixo: "QD", comum: true, grupoFamilia: true, defs: da("equipamento_eletrico").concat(ea()) },
ambiente: {
nome: "Ambientes", ifc: "IFCSPACE", inventario: "ambiente", familia: null, prefixo: null, comum: false, semTipo: true,
defs: [
T(U, "Restrições", "Nível", "ROOM_LEVEL_ID", "nivel", { calc: "ambNivel" }),
T(U, "Restrições", "Limite superior", "ROOM_UPPER_LEVEL", "nivel", { calc: "ambLimiteSup", escrita: "ajustarAmbiente.limiteSuperior", leitura: false }),
T(U, "Restrições", "Deslocamento do limite", "ROOM_UPPER_OFFSET", "comprimento", { calc: "ambDeslocLimite", escrita: "ajustarAmbiente.deslocLimite", leitura: false }),
T(U, "Restrições", "Deslocamento da base", "ROOM_LOWER_OFFSET", "comprimento", { calc: "ambDeslocBase", escrita: "ajustarAmbiente.deslocBase", leitura: false }),
T(U, "Cotas", "Área", "ROOM_AREA", "area", { calc: "ambArea", ifc: Y("Qto_SpaceBaseQuantities", "NetFloorArea"), orc: Z("area") }),
T(U, "Cotas", "Perímetro", "ROOM_PERIMETER", "comprimento", { calc: "ambPerimetro", ifc: Y("Qto_SpaceBaseQuantities", "NetPerimeter"), orc: Z("comprimento") }),
T(U, "Cotas", "Volume", "ROOM_VOLUME", "volume", { calc: "ambVolume", ifc: Y("Qto_SpaceBaseQuantities", "NetVolume"), orc: Z("volume") }),
T(U, "Cotas", "Altura não delimitada", "ROOM_HEIGHT", "comprimento", { calc: "ambAltura", ifc: Y("Qto_SpaceBaseQuantities", "Height") }),
T(U, "Cotas", "Cálculo da altura", "ROOM_COMPUTATION_HEIGHT", "comprimento", { calc: "ambCalcAltura" }),
T(U, "Cotas", "Situação", "RA_AMBIENTE_SITUACAO", "texto", { calc: "ambSituacao" }),
T(U, "Cotas", "Limite de cálculo de área", "RA_AMBIENTE_REGRA", "texto", { calc: "ambRegra", filtro: false }),
T(U, "Dados de identidade", "Número", "ROOM_NUMBER", "texto", { calc: "ambNumero", escrita: "ajustarAmbiente.numero", leitura: false, identificador: true, ifc: { atributo: "Name" } }),
T(U, "Dados de identidade", "Nome", "ROOM_NAME", "texto", { campo: "nome", padrao: "Ambiente", escrita: "ajustarAmbiente.nome", identificador: true, ifc: { atributo: "LongName" } }),
T(U, "Dados de identidade", "Acabamento do piso", "ROOM_FINISH_FLOOR", "texto", { campo: "acabPiso", escrita: "ajustarAmbiente.acabPiso", identificador: true, ifc: Y("Pset_SpaceCoveringRequirements", "FloorCovering") }),
T(U, "Dados de identidade", "Acabamento base", "ROOM_FINISH_BASE", "texto", { campo: "acabBase", escrita: "ajustarAmbiente.acabBase", identificador: true, ifc: Y("Pset_SpaceCoveringRequirements", "SkirtingBoard") }),
T(U, "Dados de identidade", "Acabamento da parede", "ROOM_FINISH_WALL", "texto", { campo: "acabParede", escrita: "ajustarAmbiente.acabParede", identificador: true, ifc: Y("Pset_SpaceCoveringRequirements", "WallCovering") }),
T(U, "Dados de identidade", "Acabamento do forro", "ROOM_FINISH_CEILING", "texto", { campo: "acabForro", escrita: "ajustarAmbiente.acabForro", identificador: true, ifc: Y("Pset_SpaceCoveringRequirements", "CeilingCovering") }),
T(U, "Dados de identidade", "Ocupação", "ROOM_OCCUPANCY", "texto", { campo: "ocupacao", escrita: "ajustarAmbiente.ocupacao", ifc: Y("Pset_SpaceOccupancyRequirements", "OccupancyType") }),
T(U, "Dados de identidade", "Ocupante", "RA_AMBIENTE_OCUPANTE", "texto", { campo: "ocupante", escrita: "ajustarAmbiente.ocupante", revit: { bip: null, nome: "Ocupante" } }),
T(U, "Dados de identidade", "Departamento", "ROOM_DEPARTMENT", "texto", { campo: "departamento", escrita: "ajustarAmbiente.departamento", ifc: Y("OrcaPRO_Ambiente", "Departamento") }),
T(U, "Dados de identidade", "Comentários", "ALL_MODEL_INSTANCE_COMMENTS", "texto", { campo: "comentarios", escrita: "ajustarAmbiente.comentarios", identificador: true, ifc: Y("OrcaPRO_Identidade", "Comentarios") }),
T(U, "Dados de identidade", "Imagem", "ALL_MODEL_IMAGE", "texto", { campo: "imagem", escrita: "ajustarAmbiente.imagem", filtro: false }),
T(U, "Fases", "Fase", "ROOM_PHASE", "fase", { calc: "faseNova" }),
T(U, "Outros", "Categoria", "ELEM_CATEGORY_PARAM", "texto", { calc: "categoriaNome" }),
T(U, "Parâmetros IFC", "Exportar para IFC", "IFC_EXPORT_ELEMENT", "texto", { calc: "ifcExporta", tabela: false }),
T(U, "Parâmetros IFC", "Exportar para IFC como", "IFC_EXPORT_ELEMENT_AS", "texto", { calc: "ifcEntidade" }),
T(U, "Parâmetros IFC", "IfcGUID", "IFC_GUID", "texto", { calc: "ifcGuid", filtro: false })
]
}
};
(function () {
var Sa = "P11 — nome PT-BR a conferir na próxima coleta do inventário; o par nome × BIP confere na coleta";
function Ta(Xa) { Xa.revit = { bip: null, pendente: Sa }; return Xa; }
function Ua(Xa, Ya, Za) { Za = Za || {}; Za.escrita = "p11." + Xa + "." + Ya; Za.leitura = false; return Za; }
var Va = "OrcaPRO_Terreno", Wa = "OrcaPRO_Terraplenagem";
ba.topossolido = {
nome: "Sólido topográfico", ifc: "IFCGEOGRAPHICELEMENT", inventario: null, familia: "Sólido topográfico", prefixo: "TS", comum: true, semTipo: true,
defs: [
T(U, "Cotas", "Área projetada", "PROJECTED_SURFACE_AREA", "area", Ta({ calc: "topoAreaProj", ifc: Y(Va, "AreaProjetada"), orc: Z("areaProjecao") })),
T(U, "Cotas", "Área da superfície", "SURFACE_AREA", "area", Ta({ calc: "topoAreaSup", ifc: Y(Va, "AreaSuperficie"), orc: Z("area") })),
T(U, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", Ta({ calc: "topoVolume", ifc: Y(Va, "Volume"), orc: Z("volume") })),
T(U, "Cotas", "Cota mínima", "RA_TOPO_COTA_MIN", "comprimento", { calc: "topoCotaMin", ifc: Y(Va, "CotaMinima") }),
T(U, "Cotas", "Cota máxima", "RA_TOPO_COTA_MAX", "comprimento", { calc: "topoCotaMax", ifc: Y(Va, "CotaMaxima") }),
T(U, "Cotas", "Cota do fundo", "RA_TOPO_COTA_FUNDO", "comprimento", { calc: "topoCotaFundo" }),
T(U, "Construção", "Espessura", "RA_TOPO_ESPESSURA", "comprimento", Ua("topossolido", "espessura", { calc: "topoEspessura", faixa: { min: 0.05, max: 100 }, padrao: 1 })),
T(U, "Construção", "Intervalo das curvas de nível", "RA_TOPO_PASSO", "comprimento", Ua("topossolido", "passoCurvas", { calc: "topoPasso", faixa: { min: 0.05, max: 50 }, padrao: 1 })),
T(U, "Construção", "Rotular curvas mestras", "RA_TOPO_ROTULAR", "simnao", Ua("topossolido", "rotularMestras", { campo: "rotularMestras", padrao: false })),
T(U, "Materiais e acabamentos", "Material", "RA_TOPO_MATERIAL", "texto", Ua("topossolido", "material", { calc: "terrenoMaterial" })),
T(U, "Dados de identidade", "Nome", "RA_TOPO_NOME", "texto", Ua("topossolido", "nome", { calc: "terrenoNome", identificador: true })),
T(U, "Outros", "Origem", "RA_TOPO_ORIGEM", "texto", { calc: "topoOrigem" }),
T(U, "Outros", "Pontos", "RA_TOPO_PONTOS", "inteiro", { calc: "topoPontos" }),
T(U, "Outros", "Triângulos", "RA_TOPO_TRIANGULOS", "inteiro", { calc: "topoTriangulos" })
]
};
ba.subregiao = {
nome: "Subdivisões", ifc: "IFCGEOGRAPHICELEMENT", inventario: null, familia: "Subdivisão do sólido topográfico", prefixo: "SR", comum: true, semTipo: true,
defs: [
T(U, "Cotas", "Área projetada", "PROJECTED_SURFACE_AREA", "area", Ta({ calc: "topoAreaProj", ifc: Y(Va, "AreaProjetada"), orc: Z("areaProjecao") })),
T(U, "Cotas", "Área da superfície", "SURFACE_AREA", "area", Ta({ calc: "topoAreaSup", ifc: Y(Va, "AreaSuperficie"), orc: Z("area") })),
T(U, "Materiais e acabamentos", "Material", "RA_SUB_MATERIAL", "texto", Ua("subregiao", "material", { calc: "terrenoMaterial" })),
T(U, "Dados de identidade", "Nome", "RA_SUB_NOME", "texto", Ua("subregiao", "nome", { calc: "terrenoNome", identificador: true })),
T(U, "Outros", "Sólido topográfico", "RA_TERRENO_HOST", "texto", { calc: "terrenoHost" })
]
};
ba.plataforma = {
nome: "Plataformas", ifc: "IFCGEOGRAPHICELEMENT", inventario: null, familia: "Plataforma", prefixo: "PL", comum: true, semTipo: true,
defs: [
T(U, "Restrições", "Nível", "LEVEL_PARAM", "nivel", Ta(Ua("plataforma", "nivelId", { calc: "platNivel" }))),
T(U, "Restrições", "Altura do deslocamento do nível", "BUILDINGPAD_HEIGHTABOVELEVEL_PARAM", "comprimento", Ta(Ua("plataforma", "deslocNivel", { calc: "platDesloc", faixa: { min: -1000, max: 1000 }, padrao: 0 }))),
T(U, "Restrições", "Cota da plataforma", "RA_PLAT_COTA", "comprimento", { calc: "platCota", ifc: Y(Wa, "Cota") }),
T(U, "Cotas", "Área projetada", "PROJECTED_SURFACE_AREA", "area", Ta({ calc: "platAreaProj", ifc: Y(Wa, "AreaProjetada"), orc: Z("areaProjecao") })),
T(U, "Cotas", "Perímetro", "HOST_PERIMETER_COMPUTED", "comprimento", Ta({ calc: "platPerimetro", ifc: Y(Wa, "Perimetro"), orc: Z("comprimento") })),
T(U, "Cotas", "Corte", "VOLUME_CUT", "volume", Ta({ calc: "platCorte", ifc: Y(Wa, "Corte"), orc: Z("corte") })),
T(U, "Cotas", "Preenchimento", "VOLUME_FILL", "volume", Ta({ calc: "platAterro", ifc: Y(Wa, "Aterro"), orc: Z("aterro") })),
T(U, "Cotas", "Corte/Preenchimento líquido", "VOLUME_NET", "volume", Ta({ calc: "platLiquido", ifc: Y(Wa, "CorteAterroLiquido") })),
T(U, "Cotas", "Área em corte", "RA_PLAT_AREA_CORTE", "area", { calc: "platAreaCorte" }),
T(U, "Cotas", "Área em aterro", "RA_PLAT_AREA_ATERRO", "area", { calc: "platAreaAterro" }),
T(U, "Cotas", "Área fora do terreno", "RA_PLAT_AREA_FORA", "area", { calc: "platAreaFora" }),
T(U, "Cotas", "Solo no corte (sondagem)", "RA_PLAT_SOLO", "texto", { calc: "platSolo", filtro: false }),
T(U, "Dados de identidade", "Nome", "RA_PLAT_NOME", "texto", Ua("plataforma", "nome", { calc: "terrenoNome", identificador: true })),
T(U, "Outros", "Sólido topográfico", "RA_TERRENO_HOST", "texto", { calc: "terrenoHost" })
]
};
ba.divisa = {
nome: "Linhas de divisa", ifc: "IFCSITE", inventario: null, familia: "Linha de propriedade", prefixo: "LD", comum: true, semTipo: true,
defs: [
T(U, "Cotas", "Área", "PROPERTY_AREA", "area", Ta({ calc: "divArea", ifc: Y("Qto_SiteBaseQuantities", "GrossArea"), orc: Z("area") })),
T(U, "Cotas", "Perímetro", "RA_DIVISA_PERIMETRO", "comprimento", { calc: "divPerimetro", ifc: Y("Qto_SiteBaseQuantities", "GrossPerimeter"), orc: Z("comprimento") }),
T(U, "Cotas", "Rumos e distâncias", "RA_DIVISA_RUMOS", "texto", { calc: "divSegmentos", filtro: false }),
T(U, "Dados de identidade", "Nome", "RA_DIVISA_NOME", "texto", Ua("divisa", "nome", { calc: "terrenoNome", identificador: true }))
]
};
ba.componente_terreno = {
nome: "Componentes de terreno", ifc: "IFCBUILDINGELEMENTPROXY", inventario: null, familia: "Componente de terreno", prefixo: "CT", comum: true, semTipo: true,
defs: [
T(U, "Restrições", "Elevação", "RA_COMP_ELEVACAO", "comprimento", { calc: "compElevacao" }),
T(U, "Cotas", "Altura", "RA_COMP_ALTURA", "comprimento", Ua("compTerreno", "altura", { calc: "compAltura", faixa: { min: 0.05, max: 100 } })),
T(U, "Dados de identidade", "Componente", "RA_COMP_TIPO", "texto", { calc: "compTipo", identificador: true })
]
};
})();
function ca(Sa) {
var Ta = { escrita: "ajustarTipo.valores.perfil", leitura: false };
return [
T(V, "Estrutural", "Forma da seção", "STRUCTURAL_SECTION_SHAPE", "texto", { calc: "secaoForma" }),
T(V, "Dados de identidade", "Chave do nome do corte", "STRUCTURAL_SECTION_NAME_KEY", "texto", { calc: "secaoChave" }),
T(V, "Geometria do corte estrutural", "Altura", "STRUCTURAL_SECTION_COMMON_HEIGHT", "comprimento", { calc: "secaoAltura", escrita: Ta.escrita, leitura: false, casas: 3 }),
T(V, "Geometria do corte estrutural", "Largura", "STRUCTURAL_SECTION_COMMON_WIDTH", "comprimento", { calc: "secaoLargura", escrita: Ta.escrita, leitura: false, casas: 3 }),
T(V, "Geometria do corte estrutural", "Espessura da teia", "STRUCTURAL_SECTION_ISHAPE_WEBTHICKNESS", "comprimento", { calc: "secaoAlma", escrita: Ta.escrita, leitura: false, casas: 4 }),
T(V, "Geometria do corte estrutural", "Espessura do flange", "STRUCTURAL_SECTION_ISHAPE_FLANGETHICKNESS", "comprimento", { calc: "secaoMesa", escrita: Ta.escrita, leitura: false, casas: 4 }),
T(V, "Geometria do corte estrutural", "Concordância da teia", "STRUCTURAL_SECTION_ISHAPE_WEBFILLET", "comprimento", { calc: "secaoRaio", casas: 4 }),
T(V, "Geometria do corte estrutural", "Centróide horizontal", "STRUCTURAL_SECTION_COMMON_CENTROID_HORIZ", "comprimento", { calc: "secaoCentroH", casas: 4 }),
T(V, "Geometria do corte estrutural", "Centróide vertical", "STRUCTURAL_SECTION_COMMON_CENTROID_VERTICAL", "comprimento", { calc: "secaoCentroV", casas: 4 }),
T(V, "Análise estrutural", "Área de corte", "STRUCTURAL_SECTION_AREA", "secao", { calc: "secaoArea", un: "cm²", ifc: Y(Sa, "CrossSectionArea") }),
T(V, "Análise estrutural", "Perímetro", "STRUCTURAL_SECTION_COMMON_PERIMETER", "secao", { calc: "secaoPerimetro", un: "m²/m" }),
T(V, "Análise estrutural", "Peso nominal", "STRUCTURAL_SECTION_COMMON_NOMINAL_WEIGHT", "secao", { calc: "secaoPesoNominal", un: "kg/m" }),
T(V, "Análise estrutural", "Eixo forte do momento de inércia", "STRUCTURAL_SECTION_COMMON_MOMENT_OF_INERTIA_STRONG_AXIS", "secao", { calc: "secaoIx", un: "cm⁴" }),
T(V, "Análise estrutural", "Eixo fraco do momento de inércia", "STRUCTURAL_SECTION_COMMON_MOMENT_OF_INERTIA_WEAK_AXIS", "secao", { calc: "secaoIy", un: "cm⁴" }),
T(V, "Análise estrutural", "Eixo forte do módulo de elasticidade", "STRUCTURAL_SECTION_COMMON_ELASTIC_MODULUS_STRONG_AXIS", "secao", { calc: "secaoWx", un: "cm³" }),
T(V, "Análise estrutural", "Eixo fraco do módulo de elasticidade", "STRUCTURAL_SECTION_COMMON_ELASTIC_MODULUS_WEAK_AXIS", "secao", { calc: "secaoWy", un: "cm³" }),
T(V, "Análise estrutural", "Eixo forte do módulo plástico", "STRUCTURAL_SECTION_COMMON_PLASTIC_MODULUS_STRONG_AXIS", "secao", { calc: "secaoZx", un: "cm³" }),
T(V, "Análise estrutural", "Eixo fraco do módulo plástico", "STRUCTURAL_SECTION_COMMON_PLASTIC_MODULUS_WEAK_AXIS", "secao", { calc: "secaoZy", un: "cm³" }),
T(V, "Análise estrutural", "Momento de inércia de torção", "STRUCTURAL_SECTION_COMMON_TORSIONAL_MOMENT_OF_INERTIA", "secao", { calc: "secaoJ", un: "cm⁴" }),
T(V, "Análise estrutural", "Constante da empena", "STRUCTURAL_SECTION_COMMON_WARPING_CONSTANT", "secao", { calc: "secaoCw", un: "cm⁶", casas: 1 })
];
}
function da(Sa) {
var Ta = Sa === "porta" || Sa === "janela", Ua = Sa === "porta" ? "Qto_DoorBaseQuantities" : "Qto_WindowBaseQuantities";
var Va = [
T(U, "Restrições", "Nível", "FAMILY_LEVEL_PARAM", "nivel", { calc: "nivelNome" })
];
if (Ta) Va.push(
T(U, "Restrições", "Altura do peitoril", "INSTANCE_SILL_HEIGHT_PARAM", "comprimento", { calc: "famPeitoril", escrita: Sa === "janela" ? "instancia.inst.Peitoril" : null, leitura: Sa !== "janela" }),
T(U, "Restrições", "Altura da extremidade", "INSTANCE_HEAD_HEIGHT_PARAM", "comprimento", { calc: "famTopoVao" }),
T(U, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "famAreaVao", ifc: Y(Ua, "Area"), orc: Z("area") }),
T(U, "Outros", "ID de hospedeiro", "HOST_ID_PARAM", "texto", { calc: "hospedeiro" })
);
Va.push(T(U, "Cotas", "Volume", Ta ? "HOST_VOLUME_COMPUTED" : "RA_FAM_VOLUME", "volume", { calc: "famVolume" }));
Va.push(T(U, "Cotas", "Quantidade da família", "RA_FAM_QUANTIDADE", "numero", { calc: "famQuantidade", ifc: Y("OrcaPRO_Quantitativo", "Quantidade"), orc: Z("quantidade") }));
Va.push(T(U, "Cotas", "Unidade da quantidade", "RA_FAM_UNIDADE", "texto", { calc: "famUnidade", ifc: Y("OrcaPRO_Quantitativo", "Unidade") }));
Va.push(T(V, "Dados de identidade", "Código de orçamento", "RA_FAM_CODIGO", "texto", { calc: "famCodigo", ifc: Y("OrcaPRO_Quantitativo", "CodigoOrcamento") }));
Va.push(T(V, "Cotas", "Largura", "GENERIC_WIDTH", "comprimento", { calc: "famLargura", escrita: "família (tipo)", leitura: false }));
Va.push(T(V, "Cotas", "Altura", Ta ? "DOOR_HEIGHT" : "RA_FAM_ALTURA", "comprimento", { calc: "famAltura", escrita: "família (tipo)", leitura: false }));
if (Sa === "generico") Va.push(T(V, "Cotas", "Profundidade", "RA_FAM_PROFUNDIDADE", "comprimento", { calc: "famProfundidade", escrita: "família (tipo)", leitura: false }));
if (Ta) Va.push(
T(V, "Cotas", "Largura bruta", "FAMILY_ROUGH_WIDTH_PARAM", "comprimento", { calc: "famLarguraBruta", ifc: Y(Ua, "Width") }),
T(V, "Cotas", "Altura bruta", "FAMILY_ROUGH_HEIGHT_PARAM", "comprimento", { calc: "famAlturaBruta", ifc: Y(Ua, "Height") })
);
if (Sa === "porta") Va.push(
T(V, "Cotas", "Espessura", "DOOR_THICKNESS", "comprimento", { calc: "famEspessuraFolha", escrita: "família (tipo)", leitura: false }),
T(V, "Construção", "Função", "FUNCTION_PARAM", "lista", { campo: "funcao", padrao: "Interior", opcoes: ["Interior", "Exterior"], escrita: "ajustarTipo.valores.funcao" }),
T(V, "Materiais e acabamentos", "Material da porta", "RA_PORTA_MATERIAL", "material", { calc: "famMaterialFolha", campo: "Material_folha", escrita: "ajustarTipo.valores.fam:Material_folha", leitura: false, revit: { bip: null, nome: "Material da porta" } }),
T(V, "Materiais e acabamentos", "Material da moldura", "RA_PORTA_MATERIAL_MOLDURA", "material", { calc: "famMaterialBatente", campo: "Material_batente", escrita: "ajustarTipo.valores.fam:Material_batente", leitura: false, revit: { bip: null, nome: "Material da moldura" } })
);
if (Sa === "janela") Va.push(
T(V, "Materiais e acabamentos", "Caixilho", "RA_JANELA_CAIXILHO", "material", { calc: "famMaterialMarco", campo: "Material_marco", escrita: "ajustarTipo.valores.fam:Material_marco", leitura: false, revit: { bip: null, nome: "Caixilho" } }),
T(V, "Materiais e acabamentos", "Material do painel de vidro", "RA_JANELA_VIDRO", "material", { calc: "famMaterialVidro", campo: "Material_vidro", escrita: "ajustarTipo.valores.fam:Material_vidro", leitura: false, revit: { bip: null, nome: "Material do painel de vidro" } })
);
return Va;
}
function ea() {
return [
T(U, "Dados de identidade", "Item SINAPI (mapa)", "RA_MEP_ITEM", "texto", { calc: "mepItemFam" }),
T(U, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigoFam" })
];
}
var fa = { largura: 1, altura: 1, profundidade: 1, espessura_folha: 1, material_folha: 1, material_batente: 1, material_marco: 1, material_vidro: 1, peitoril: 1 };
var ga = { material_folha: "porta", material_batente: "porta", material_marco: "janela", material_vidro: "janela" };
function ha(Sa, Ta) { var Ua = String(Sa).toLowerCase(), Va = ga[Ua]; return !!fa[Ua] && !(Va && Ta && Ta.categoria !== Va); }
function ia(Sa) {
if (Sa && typeof Sa === "object" && !Object.isFrozen(Sa)) { Object.freeze(Sa); Object.keys(Sa).forEach(function (Ta) { ia(Sa[Ta]); }); }
return Sa;
}
(function Sa() {
function Ta() { return b("BimEstrut", "./bimestrut.js"); }
function Ua() { return b("BimArq", "./bimarq.js"); }
function Va(fb) { var gb = u(fb), hb = Ta(); return hb && gb.perfil ? hb.propsSecao(gb.perfil, gb.material) : null; }
function Wa(fb) { return fb == null || fb === "" || !e(Number(fb)) ? null : Number(fb); }
var Xa = { bip: null, pendente: "P9 — rampa: parâmetros do tipo de rampa a conferir na próxima coleta do inventário" };
["Ix", "Iy", "Wx", "Wy", "Zx", "Zy", "J"].forEach(function (fb) {
var gb = Q["secao" + fb];
Q["secao" + fb] = function (hb) { var ib = gb(hb); if (ib != null) return ib; var jb = Va(hb); return jb && jb[fb] != null ? jb[fb] : null; };
});
var Ya = Q.secaoPesoNominal;
Q.secaoPesoNominal = function (fb) { var gb = Ya(fb); if (gb != null) return gb; var hb = Va(fb); return hb && hb.peso != null ? hb.peso : null; };
Q.p9PerfilFonte = function (fb) { var gb = Va(fb); return gb ? gb.fonte : null; };
Q.p9PerfilCodigo = function (fb) { var gb = Va(fb); return gb && gb.fabricante ? (gb.fabricante === "AISC" ? "AISC 15.0" : gb.fabricante) : null; };
Q.p9Fabricante = function (fb) { var gb = (u(fb).tipo === "pilar" || u(fb).tipo === "viga") ? Va(fb) : null; return gb && gb.fabricante ? gb.fabricante : null; };
function Za(fb, gb, hb) { var ib = Ta(); return ib ? ib.rotuloDe(fb(ib), ib.idDe(fb(ib), gb, hb)) : null; }
Q.vigaJustY = function (fb) { return Za(function (gb) { return gb.JUST_Y; }, u(fb).justY, "origem"); };
Q.vigaJustZ = function (fb) { return Za(function (gb) { return gb.JUST_Z; }, u(fb).justZ, "topo"); };
Q.vigaJustYZ = function () { return "Uniforme"; };
Q.vigaDespY = function (fb) { return d(u(fb).despY, 0); };
Q.vigaDespZ = function (fb) { return d(u(fb).despZ, 0); };
Q.vigaDeslocIni = function (fb) { return g(J(fb, H(fb)) + d(u(fb).dIni, 0)); };
Q.vigaDeslocFim = function (fb) { return g(J(fb, H(fb)) + d(u(fb).dFim, 0)); };
Q.vigaExtIni = function (fb) { return d(u(fb).extIni, 0); };
Q.vigaExtFim = function (fb) { return d(u(fb).extFim, 0); };
Q.vigaRecorteUniao = function (fb) { var gb = Ua(); return B(fb) && gb ? gb.RECUO_JUNTA_ACO : 0; };
Q.pilarEstilo = function (fb) { var gb = Ta(); return gb ? gb.rotuloDe(gb.ESTILOS_PILAR, gb.inclinado(u(fb)) ? "inclinado" : "vertical") : "Vertical"; };
Q.pilarMarcaLocal = function (fb) { return u(fb).marcaLocal ? m(u(fb).marcaLocal) : null; };
Q.pilarMoveEixos = function (fb) { return u(fb).moveComEixos !== false; };
Q.pilarTopoDx = function (fb) { return d(u(fb).topoDx, 0); };
Q.pilarTopoDz = function (fb) { return d(u(fb).topoDz, 0); };
Q.escadaRegraNome = function (fb) { var gb = Ua(); return gb && gb.REGRAS_ESCADA ? gb.REGRAS_ESCADA[gb.regraEscada(L(fb).regra)] : null; };
Q.escadaFormaNome = function (fb) { var gb = L(fb).forma; return gb === "L" || gb === "U" ? gb : "reta"; };
Q.escadaVao = function (fb) { return L(fb).forma === "U" ? d(L(fb).vao, 0) : null; };
Q.escadaComeca = function (fb) { return L(fb).comecaEspelho !== false; };
Q.escadaTermina = function (fb) { return L(fb).terminaEspelho !== false; };
Q.escadaRevPiso = function (fb) { return Wa(L(fb).revPiso); };
Q.escadaRevEspelho = function (fb) { return Wa(L(fb).revEspelho); };
Q.escadaMatPiso = function (fb) { return L(fb).matPiso ? m(L(fb).matPiso) : "<Por categoria>"; };
Q.escadaMatEspelho = function (fb) { return L(fb).matEspelho ? m(L(fb).matEspelho) : "<Por categoria>"; };
Q.escadaVolRevPiso = function (fb) { return v(fb).volRevPiso != null ? v(fb).volRevPiso : null; };
Q.escadaVolRevEspelho = function (fb) { return v(fb).volRevEspelho != null ? v(fb).volRevEspelho : null; };
Q.lanceComeca = function (fb) { return fb.sub ? !fb.sub.semIni : null; };
Q.lanceTermina = function (fb) { return fb.sub ? !fb.sub.semFim : null; };
Q.guardaC1Altura = function (fb) { return Wa(M(fb).c1Altura); };
Q.guardaC1Desloc = function (fb) { return M(fb).c1Altura != null ? d(M(fb).c1Desloc, 0) : null; };
Q.guardaC2Altura = function (fb) { return Wa(M(fb).c2Altura); };
Q.guardaC2Desloc = function (fb) { return M(fb).c2Altura != null ? d(M(fb).c2Desloc, 0) : null; };
Q.guardaDeslocCaminho = function (fb) { return d(M(fb).deslocCaminho, 0); };
Q.guardaCompCorrimaos = function (fb) { return v(fb).comprimentoCorrimao != null ? v(fb).comprimentoCorrimao : null; };
function _a(fb) { var gb = u(fb); return (gb.rampa && gb.rampa.par) || {}; }
function $a(fb) { var gb = u(fb); return (gb.rampa && gb.rampa.calc) || {}; }
Q.rampaBase = function (fb) { return J(fb, d(_a(fb).base, 0)); };
Q.rampaDesnivel = function (fb) { return Wa(_a(fb).desnivel); };
Q.rampaLargura = function (fb) { return Wa(_a(fb).largura); };
Q.rampaInclinacao = function (fb) { return Wa(_a(fb).inclinacao); };
Q.rampaEspessura = function (fb) { return Wa(_a(fb).espessura); };
Q.rampaPatamar = function (fb) { return Wa(_a(fb).patamar); };
Q.rampaForma = function (fb) { return _a(fb).forma === "U" ? "Em U" : "Reta"; };
Q.rampaSegmentos = function (fb) { return e($a(fb).segmentos) ? $a(fb).segmentos : null; };
Q.rampaHSeg = function (fb) { return e($a(fb).h) ? $a(fb).h : null; };
Q.rampaLSeg = function (fb) { return e($a(fb).comprimentoSegmento) ? $a(fb).comprimentoSegmento : null; };
Q.rampaFaixa = function (fb) { return $a(fb).faixa ? "Inclinação " + $a(fb).faixa + ": até " + String($a(fb).hMax).replace(".", ",") + " m por segmento (NBR 9050 — conferir)" : null; };
Q.rampaAvisos = function (fb) { var gb = $a(fb); return l(gb.avisos).concat(l(gb.conferir)).join(" ") || null; };
Q.rampaVolume = function (fb) { return v(fb).volume != null ? v(fb).volume : null; };
Q.rampaArea = function (fb) { return v(fb).area != null ? v(fb).area : null; };
Q.rampaProjecao = function (fb) { return v(fb).areaProjecao != null ? v(fb).areaProjecao : null; };
Q.rampaForma2 = function (fb) { return v(fb).areaForma != null ? v(fb).areaForma : null; };
Q.rampaPercurso = function (fb) { return v(fb).comprimento != null ? v(fb).comprimento : null; };
function ab(fb, gb, hb) { var ib = ba[fb].defs; for (var jb = 0; jb < ib.length; jb++) if (ib[jb].id === gb) { ib[jb] = hb; return; } ib.push(hb); }
var bb = ["Origem", "Esquerda", "Centro", "Direita"], cb = ["Topo", "Centro", "Origem", "Inferior"];
for (var db = 0; db < _.length; db++) if (_[db].id === "ALL_MODEL_MANUFACTURER") _[db] = T(V, "Dados de identidade", "Fabricante", "ALL_MODEL_MANUFACTURER", "texto", { fonte: "tipo", campo: "fabricante", calc: "p9Fabricante", escrita: "ajustarTipo.valores.fabricante", leitura: false });
["pilar", "viga"].forEach(function (fb) {
ba[fb].defs.push(
T(V, "Dados de identidade", "Nome do código", "STRUCTURAL_FAMILY_CODE_NAME", "texto", { calc: "p9PerfilCodigo" }),
T(V, "Dados de identidade", "Fonte da tabela do perfil", "RA_PERFIL_FONTE", "texto", { calc: "p9PerfilFonte", filtro: false })
);
});
ab("viga", "STRUCTURAL_BEAM_END0_ELEVATION", T(U, "Restrições", "Deslocamento do nível inicial", "STRUCTURAL_BEAM_END0_ELEVATION", "comprimento", { calc: "vigaDeslocIni", escrita: "ajustar.estrut.deslocNivelIni", leitura: false }));
ab("viga", "STRUCTURAL_BEAM_END1_ELEVATION", T(U, "Restrições", "Deslocamento do nível final", "STRUCTURAL_BEAM_END1_ELEVATION", "comprimento", { calc: "vigaDeslocFim", escrita: "ajustar.estrut.deslocNivelFim", leitura: false }));
ab("viga", "Z_JUSTIFICATION", T(U, "Posição geométrica", "Justificação z", "Z_JUSTIFICATION", "lista", { calc: "vigaJustZ", opcoes: cb, escrita: "ajustar.estrut.justZ", leitura: false }));
ba.viga.defs.push(
T(U, "Posição geométrica", "Justificação y", "Y_JUSTIFICATION", "lista", { calc: "vigaJustY", opcoes: bb, escrita: "ajustar.estrut.justY", leitura: false }),
T(U, "Posição geométrica", "Justificação yz", "YZ_JUSTIFICATION", "texto", { calc: "vigaJustYZ" }),
T(U, "Posição geométrica", "Valor do deslocamento y", "Y_OFFSET_VALUE", "comprimento", { calc: "vigaDespY", escrita: "ajustar.estrut.despY", leitura: false }),
T(U, "Posição geométrica", "Valor do deslocamento z", "Z_OFFSET_VALUE", "comprimento", { calc: "vigaDespZ", escrita: "ajustar.estrut.despZ", leitura: false }),
T(U, "Posição geométrica", "Extensão inicial", "START_EXTENSION", "comprimento", { calc: "vigaExtIni", escrita: "ajustar.estrut.extIni", leitura: false }),
T(U, "Posição geométrica", "Extensão final", "END_EXTENSION", "comprimento", { calc: "vigaExtFim", escrita: "ajustar.estrut.extFim", leitura: false }),
T(U, "Posição geométrica", "Recorte do início da união", "START_JOIN_CUTBACK", "comprimento", { calc: "vigaRecorteUniao", casas: 4 })
);
ba.pilar.defs.push(
T(U, "Restrições", "Estilo de coluna", "SLANTED_COLUMN_TYPE_PARAM", "lista", { calc: "pilarEstilo", opcoes: ["Vertical", "Inclinado - Conduzido por ponto final"], escrita: "ajustar.estrut.estilo", leitura: false }),
T(U, "Restrições", "Deslocamento do topo em X", "RA_PILAR_TOPO_DX", "comprimento", { calc: "pilarTopoDx", escrita: "ajustar.estrut.topoDx", leitura: false }),
T(U, "Restrições", "Deslocamento do topo em Y", "RA_PILAR_TOPO_DZ", "comprimento", { calc: "pilarTopoDz", escrita: "ajustar.estrut.topoDz", leitura: false }),
T(U, "Restrições", "Marca da localização da coluna", "COLUMN_LOCATION_MARK", "texto", { calc: "pilarMarcaLocal", identificador: true, ifc: Y("OrcaPRO_Perfil", "MarcaLocalizacao") }),
T(U, "Restrições", "Move com eixos", "INSTANCE_MOVES_WITH_GRID_PARAM", "simnao", { calc: "pilarMoveEixos", escrita: "ajustar.estrut.moveComEixos", leitura: false })
);
ab("escada", "STAIRSTYPE_CALCULATION_RULES", T(V, "Regras de cálculo", "Regras de cálculo", "STAIRSTYPE_CALCULATION_RULES", "lista", { calc: "escadaRegraNome", opcoes: ["Regras do tipo: piso mínimo do tipo", "Blondel RA: 2e + p entre 63 e 64 cm"], escrita: "ajustarTipo.valores.regra", leitura: false }));
ab("escada", "RA_ESCADA_AREA_ESPELHO", T(U, "Cotas", "Área de espelho", "RA_ESCADA_AREA_ESPELHO", "area", { calc: "escadaAreaEspelho", ifc: Y("OrcaPRO_Escada", "AreaEspelho"), orc: Z("areaEspelho") }));
ba.escada.defs.push(
T(U, "Construção", "Forma", "RA_ESCADA_FORMA", "lista", { calc: "escadaFormaNome", opcoes: ["reta", "L", "U"], escrita: "ajustar.escada.forma", leitura: false }),
T(U, "Construção", "Vão entre os lances (U)", "RA_ESCADA_VAO", "comprimento", { calc: "escadaVao", escrita: "ajustar.escada.vao", leitura: false }),
T(U, "Construção", "Começar com espelho", "RA_ESCADA_COMECA_ESPELHO", "simnao", { calc: "escadaComeca", escrita: "ajustar.escada.comecaEspelho", leitura: false }),
T(U, "Construção", "Finalizar com espelho", "RA_ESCADA_TERMINA_ESPELHO", "simnao", { calc: "escadaTermina", escrita: "ajustar.escada.terminaEspelho", leitura: false }),
T(U, "Materiais e acabamentos", "Revestimento do piso (espessura)", "RA_ESCADA_REV_PISO", "comprimento", { calc: "escadaRevPiso", escrita: "ajustar.escada.revPiso", leitura: false, casas: 3 }),
T(U, "Materiais e acabamentos", "Revestimento do espelho (espessura)", "RA_ESCADA_REV_ESPELHO", "comprimento", { calc: "escadaRevEspelho", escrita: "ajustar.escada.revEspelho", leitura: false, casas: 3 }),
T(U, "Materiais e acabamentos", "Material do piso", "RA_ESCADA_MAT_PISO", "texto", { calc: "escadaMatPiso", escrita: "ajustar.escada.matPiso", leitura: false }),
T(U, "Materiais e acabamentos", "Material do espelho", "RA_ESCADA_MAT_ESPELHO", "texto", { calc: "escadaMatEspelho", escrita: "ajustar.escada.matEspelho", leitura: false }),
T(U, "Cotas", "Volume do revestimento do piso", "RA_ESCADA_VOL_REV_PISO", "volume", { calc: "escadaVolRevPiso", ifc: Y("OrcaPRO_Escada", "VolumeRevestimentoPiso") }),
T(U, "Cotas", "Volume do revestimento do espelho", "RA_ESCADA_VOL_REV_ESPELHO", "volume", { calc: "escadaVolRevEspelho", ifc: Y("OrcaPRO_Escada", "VolumeRevestimentoEspelho") })
);
ab("lance", "STAIRS_RUN_BEGIN_WITH_RISER", T(U, "Construção", "Começar com espelho", "STAIRS_RUN_BEGIN_WITH_RISER", "simnao", { calc: "lanceComeca" }));
ab("lance", "STAIRS_RUN_END_WITH_RISER", T(U, "Construção", "Finalizar com espelho", "STAIRS_RUN_END_WITH_RISER", "simnao", { calc: "lanceTermina" }));
ba.lance.defs.push(
T(V, "Pisos", "Espessura do piso", "STAIRS_TRISERTYPE_TREAD_THICKNESS", "comprimento", { calc: "escadaRevPiso", casas: 3 }),
T(V, "Espelhos", "Espessura do espelho", "STAIRS_TRISERTYPE_RISER_THICKNESS", "comprimento", { calc: "escadaRevEspelho", casas: 3 }),
T(V, "Materiais e acabamentos", "Material do piso", "STAIRS_TRISERTYPE_TREAD_MATERIAL", "material", { calc: "escadaMatPiso" }),
T(V, "Materiais e acabamentos", "Material do espelho", "STAIRS_TRISERTYPE_RISER_MATERIAL", "material", { calc: "escadaMatEspelho" })
);
ba.guarda.defs.push(
T(U, "Restrições", "Deslocamento a partir do caminho", "STAIRS_RAILING_PLACEMENT_OFFSET", "comprimento", { calc: "guardaDeslocCaminho", escrita: "ajustar.guarda.deslocCaminho", leitura: false }),
T(V, "Corrimão 1", "Altura", "RAILING_SYSTEM_HANDRAILS_HEIGHT_PARAM", "comprimento", { calc: "guardaC1Altura", campo: "c1Altura", escrita: "ajustarTipo.valores.c1Altura", leitura: false }),
T(V, "Corrimão 1", "Deslocamento lateral", "RAILING_SYSTEM_HANDRAILS_LATTERAL_OFFSET", "comprimento", { calc: "guardaC1Desloc", campo: "c1Desloc", escrita: "ajustarTipo.valores.c1Desloc", leitura: false }),
T(V, "Corrimão 2", "Altura", "RAILING_SYSTEM_SECONDARY_HANDRAILS_HEIGHT_PARAM", "comprimento", { calc: "guardaC2Altura", campo: "c2Altura", escrita: "ajustarTipo.valores.c2Altura", leitura: false }),
T(V, "Corrimão 2", "Deslocamento lateral", "RAILING_SYSTEM_SECONDARY_HANDRAILS_LATTERAL_OFFSET", "comprimento", { calc: "guardaC2Desloc", campo: "c2Desloc", escrita: "ajustarTipo.valores.c2Desloc", leitura: false }),
T(U, "Cotas", "Comprimento dos corrimãos", "RA_GUARDA_COMP_CORRIMAOS", "comprimento", { calc: "guardaCompCorrimaos", ifc: Y("OrcaPRO_GuardaCorpo", "ComprimentoCorrimaos"), orc: Z("comprimentoCorrimao") })
);
function eb(fb, gb, hb, ib, jb, kb) { kb = kb || {}; kb.revit = Xa; return T(fb, gb, hb, ib, jb, kb); }
ba.rampa = {
nome: "Rampas", ifc: "IFCRAMP", inventario: null, familia: "Rampa", prefixo: "R", comum: true,
defs: [
eb(U, "Restrições", "Nível base", "RA_RAMPA_NIVEL", "nivel", { calc: "nivelNome" }),
eb(U, "Restrições", "Deslocamento da base", "RA_RAMPA_BASE", "comprimento", { calc: "rampaBase" }),
eb(U, "Restrições", "Desnível da rampa", "RA_RAMPA_DESNIVEL", "comprimento", { calc: "rampaDesnivel", escrita: "ajustar.rampa.desnivel", leitura: false, faixa: { min: 0.05, max: 6 } }),
eb(U, "Construção", "Forma", "RA_RAMPA_FORMA", "lista", { calc: "rampaForma", opcoes: ["Reta", "Em U"], escrita: "ajustar.rampa.forma", leitura: false }),
eb(U, "Cotas", "Largura", "RA_RAMPA_LARGURA", "comprimento", { calc: "rampaLargura", escrita: "ajustar.rampa.largura", leitura: false, faixa: { min: 0.8, max: 6 } }),
eb(U, "Cotas", "Inclinação", "RA_RAMPA_INCLINACAO", "inclinacao", { calc: "rampaInclinacao", escrita: "ajustar.rampa.inclinacao", leitura: false, faixa: { min: 0.5, max: 8.33 } }),
eb(U, "Cotas", "Comprimento do patamar", "RA_RAMPA_PATAMAR", "comprimento", { calc: "rampaPatamar", escrita: "ajustar.rampa.patamar", leitura: false, faixa: { min: 0.8, max: 6 } }),
eb(U, "Cotas", "Espessura", "RA_RAMPA_ESPESSURA", "comprimento", { calc: "rampaEspessura", escrita: "ajustar.rampa.espessura", leitura: false, faixa: { min: 0.06, max: 0.4 } }),
eb(U, "Cotas", "Segmentos", "RA_RAMPA_SEGMENTOS", "inteiro", { calc: "rampaSegmentos", ifc: Y("OrcaPRO_Rampa", "Segmentos") }),
eb(U, "Cotas", "Desnível de cada segmento", "RA_RAMPA_H_SEG", "comprimento", { calc: "rampaHSeg" }),
eb(U, "Cotas", "Comprimento de cada segmento", "RA_RAMPA_L_SEG", "comprimento", { calc: "rampaLSeg" }),
eb(U, "Cotas", "Volume", "RA_RAMPA_VOLUME", "volume", { calc: "rampaVolume", ifc: Y("OrcaPRO_Rampa", "Volume"), orc: Z("volume") }),
eb(U, "Cotas", "Área de piso", "RA_RAMPA_AREA", "area", { calc: "rampaArea", ifc: Y("OrcaPRO_Rampa", "AreaPiso"), orc: Z("area") }),
eb(U, "Cotas", "Área de projeção", "RA_RAMPA_PROJECAO", "area", { calc: "rampaProjecao", ifc: Y("OrcaPRO_Rampa", "AreaProjecao"), orc: Z("areaProjecao") }),
eb(U, "Cotas", "Área de fôrma", "RA_RAMPA_AREA_FORMA", "area", { calc: "rampaForma2", ifc: Y("OrcaPRO_Rampa", "AreaForma"), orc: Z("areaForma") }),
eb(U, "Cotas", "Comprimento do percurso", "RA_RAMPA_PERCURSO", "comprimento", { calc: "rampaPercurso", ifc: Y("OrcaPRO_Rampa", "Comprimento"), orc: Z("comprimento") }),
eb(U, "Regras de cálculo", "NBR 9050 — faixa de inclinação", "RA_RAMPA_FAIXA", "texto", { calc: "rampaFaixa", filtro: false }),
eb(U, "Regras de cálculo", "Avisos e conferências", "RA_RAMPA_AVISOS", "texto", { calc: "rampaAvisos", filtro: false, tabela: false })
]
};
})();
ia(_); ia(ba); ia(q); ia(r); ia(t); ia(s); ia($);
var ja = { parede: "parede", laje: "laje", pilar: "pilar", viga: "viga", escada: "escada", guarda: "guarda", rampa: "rampa" };
function ka(Sa, Ta) {
var Ua = null;
if (Ta && typeof Ta.categoriaFam === "function") Ua = Ta.categoriaFam(Sa.famId);
else if (Ta && typeof Ta.familia === "function") { var Va = Ta.familia(Sa.famId); Ua = Va && Va.categoria; }
if (Ua === "dispositivo_eletrico" || Ua === "luminaria" || Ua === "equipamento_eletrico") return Ua;
return Ua === "porta" || Ua === "janela" ? Ua : "generico";
}
function la(Sa, Ta) {
var Ua = [];
l(Sa && Sa.caixas).forEach(function (Ya) {
if (!Ya) return;
var Za = ja[Ya.tipo]; if (!Za) return;
Ua.push({ id: String(Ya.id), categoria: Za, origem: "caixa", el: Ya });
if (Za === "escada" && Ya.escada) {
l(Ya.escada.lances).forEach(function (_a, $a) { Ua.push({ id: Ya.id + ":lance:" + $a, categoria: "lance", origem: "escada", el: Ya, sub: _a, hospedeiro: String(Ya.id) }); });
l(Ya.escada.prismas).filter(function (_a) { return _a.papel === "patamar"; }).forEach(function (_a, $a) { Ua.push({ id: Ya.id + ":patamar:" + $a, categoria: "patamar", origem: "escada", el: Ya, sub: _a, hospedeiro: String(Ya.id) }); });
if (Ya.escada.patamar) Ua.push({ id: Ya.id + ":patamar", categoria: "patamar", origem: "escada", el: Ya, sub: Ya.escada.patamar, hospedeiro: String(Ya.id) });
}
});
l(Sa && Sa.coberturas).forEach(function (Ya) { if (Ya) Ua.push({ id: String(Ya.id), categoria: "cobertura", origem: "cobertura", el: Ya }); });
l(Sa && Sa.forros).forEach(function (Ya) { if (Ya) Ua.push({ id: String(Ya.id), categoria: "forro", origem: "forro", el: Ya }); });
l(Sa && Sa.rodapes).forEach(function (Ya) { if (Ya && Ya.id != null) Ua.push({ id: String(Ya.id), categoria: "rodape", origem: "rodape", el: Ya }); });
l(Sa && Sa.telhados).forEach(function (Ya) { if (Ya) Ua.push({ id: String(Ya.id), categoria: "telhado", origem: "telhado", el: Ya }); });
l(Sa && Sa.bordas).forEach(function (Ya) { if (Ya) Ua.push({ id: String(Ya.id), categoria: "borda", origem: "borda", el: Ya }); });
l(Sa && Sa.platibandas).forEach(function (Ya) { if (Ya && Ya.ok) Ua.push({ id: String(Ya.id), categoria: "platibanda", origem: "platibanda", el: Ya }); });
l(Sa && Sa.fundacoes).forEach(function (Ya) { if (Ya) Ua.push({ id: String(Ya.id), categoria: "fundacao", origem: "fundacao", el: Ya }); });
l(Sa && Sa.familias).forEach(function (Ya) { if (Ya) Ua.push({ id: String(Ya.id), categoria: ka(Ya, Ta), origem: "familia", el: Ya }); });
if (Ta && Ta.volumes) l(Sa && Sa.volumes).forEach(function (Ya) { if (Ya && Ya.id != null) Ua.push({ id: String(Ya.id), categoria: "volume", origem: "volume", el: Ya }); });
l(Sa && Sa.ambientes).forEach(function (Ya) { if (Ya && Ya.id != null) Ua.push({ id: String(Ya.id), categoria: "ambiente", origem: "ambiente", el: Ya }); });
if (Ta && Ta.mep) {
var Va = b("BimInst", "./biminst.js");
if (Va && Va.pecasRegistro) Va.pecasRegistro(Sa, Ta.avaliarFam).forEach(function (Ya) { Ua.push({ id: Ya.id, categoria: Ya.categoria, origem: "mep", el: Ya.el }); });
}
var Wa = Sa && Sa.terreno, Xa = { topossolido: "topossolido", subregiao: "subregiao", plataforma: "plataforma", divisa: "divisa", compTerreno: "componente_terreno" };
if (Wa) [].concat(l(Wa.topos), l(Wa.subregioes), l(Wa.plataformas), l(Wa.divisas), l(Wa.componentes)).forEach(function (Ya) { if (Ya && Ya.id != null && Xa[Ya.tipo]) Ua.push({ id: String(Ya.id), categoria: Xa[Ya.tipo], origem: "terreno", el: Ya }); });
return Ua;
}
function ma(Sa) { return String(Math.round(Sa * 1000) / 10).replace(".", ","); }
function na(Sa, Ta, Ua) {
if (!Sa) return null;
if (Sa._mep) return m(Sa._mep.tipoId);
if (Sa.famId != null && Sa.tipoNomeado != null) return String(Sa.tipoNomeado);
if (Ta === "porta" || Ta === "janela" || Ta === "generico" || Ta === "dispositivo_eletrico" || Ta === "luminaria" || Ta === "equipamento_eletrico") return String(Sa.famId) + "|" + (Ua && Ua.tipo ? Ua.tipo.id : m(Sa.tipoId));
if (Sa.tipoNomeado != null) return String(Sa.tipoNomeado);
if (Ta === "parede") return Sa.tipoParede && Sa.tipoParede.id ? String(Sa.tipoParede.id) : "auto:e" + ma(d(Sa.espessura, 0));
if (Ta === "laje") return Sa.tipoLaje && Sa.tipoLaje.id ? String(Sa.tipoLaje.id) : "auto:e" + ma(d(Sa.altura, 0));
if (Ta === "pilar" || Ta === "viga") return "auto:" + (Sa.material || "concreto") + "|" + (Sa.perfilRotulo || (Sa.perfil && Sa.perfil.cat) || (Sa.perfil ? Sa.perfil.forma : ma(d(Sa.comprimento, 0)) + "x" + ma(d(Sa.espessura, 0))));
if (Ta === "escada") { var Va = Sa.escada && Sa.escada.par; return Va && Va.tipoId ? String(Va.tipoId) : "auto:escada"; }
if (Ta === "guarda") return "auto:guarda";
if (Ta === "cobertura") return "auto:cobertura";
if (Ta === "forro") return Sa.tipoForro && Sa.tipoForro.id ? String(Sa.tipoForro.id) : (Sa.tipoId ? String(Sa.tipoId) : "auto:forro");
if (Ta === "telhado") return Sa.tipoTelhado && Sa.tipoTelhado.id ? String(Sa.tipoTelhado.id) : (Sa.tipoId ? String(Sa.tipoId) : "auto:telhado");
if (Ta === "borda") return "auto:borda:" + m(Sa.tipoBorda);
if (Ta === "platibanda") return "auto:platibanda";
if (Ta === "rodape") return "auto:rodape";
if (Ta === "volume") return "auto:volume";
if (Ta === "fundacao") return "auto:" + m(Sa.tipoFundacao) + "|" + pa(Sa);
return "auto:" + Ta;
}
function oa(Sa, Ta, Ua, Va) {
var Wa = b("BimArq", "./bimarq.js");
if (Sa && Sa._mep) return m(Sa._mep.tipoNome);
if (Ta === "dispositivo_eletrico" || Ta === "luminaria" || Ta === "equipamento_eletrico") return Ua && Ua.tipo ? m(Ua.tipo.nome) : m(Sa.tipoId);
if (Ta === "porta" || Ta === "janela" || Ta === "generico") return Ua && Ua.tipo ? m(Ua.tipo.nome) : m(Sa.tipoId);
if (Ta === "parede") return Sa.tipoParede && Sa.tipoParede.rotulo ? m(Sa.tipoParede.rotulo) : "Parede " + ma(d(Sa.espessura, 0)) + " cm";
if (Ta === "laje") return Sa.tipoLaje && Sa.tipoLaje.rotulo ? m(Sa.tipoLaje.rotulo) : "Laje " + ma(d(Sa.altura, 0)) + " cm";
if (Ta === "pilar" || Ta === "viga") {
if (Sa.perfilRotulo) return m(Sa.perfilRotulo);
return ma(d(Sa.comprimento, 0)) + " × " + ma(d(Ta === "pilar" ? Sa.espessura : Sa.altura, 0)) + " cm";
}
if (Ta === "escada") { var Xa = Sa.escada && Sa.escada.par; return Wa && Wa.tipoEscada ? Wa.tipoEscada(Xa && Xa.tipoId).rotulo : "Escada"; }
if (Ta === "guarda") { var Ya = Sa.guarda && Sa.guarda.par; return "Guarda-corpo " + ma(d(Ya && Ya.altura, 1.1)) + " cm"; }
if (Ta === "cobertura") return "Cobertura " + ma(d(Sa.espessura, 0)) + " cm";
if (Ta === "forro") return Sa.tipoForro && Sa.tipoForro.rotulo ? m(Sa.tipoForro.rotulo) : "Forro";
if (Ta === "rampa") { var Za = Sa.rampa && Sa.rampa.par; return "Rampa " + String(d(Za && Za.inclinacao, 8.33)).replace(".", ",") + " %"; }
if (Ta === "telhado") return Sa.tipoTelhado && Sa.tipoTelhado.rotulo ? m(Sa.tipoTelhado.rotulo) : "Telhado";
if (Ta === "platibanda") return "Platibanda";
if (Ta === "rodape") return "Rodapé";
if (Ta === "volume") return m(Sa.nome) || "Volume";
if (Ta === "borda") return ({ calha: "Calha", rufo: "Rufo", testeira: "Testeira", intradorso: "Intradorso" })[Sa.tipoBorda] || "Borda";
if (Ta === "fundacao") return (Sa.rotuloTipo || "Fundação") + " " + pa(Sa);
return Ta;
}
function pa(Sa) {
var Ta = Sa.tipoFundacao;
if (Ta === "estaca") return "Ø " + ma(d(Sa.diametro, 0)) + " cm × " + String(f(d(Sa.comprimentoEstaca, 0))).replace(".", ",") + " m";
if (Ta === "tubulao") return "fuste Ø " + ma(d(Sa.diametro, 0)) + " cm, base " + ma(d(Sa.comprimento, 0)) + " cm × " + String(f(d(Sa.comprimentoEstaca, 0))).replace(".", ",") + " m";
if (Ta === "radier") return "e = " + ma(d(Sa.altura, 0)) + " cm";
if (Ta === "baldrame" || Ta === "corrida") return ma(d(Sa.largura, 0)) + " × " + ma(d(Sa.altura, 0)) + " cm";
var Ua = ma(d(Sa.largura, 0)) + " × " + ma(d(Sa.comprimento, 0)) + " × " + ma(d(Sa.altura, 0)) + " cm";
if (Ta === "bloco") Ua += ", " + Math.round(d(Sa.nEstacas, 1)) + " estaca(s) Ø " + ma(d(Sa.diametro, 0));
return Ua;
}
function qa(Sa) {
if (!Sa) return null;
if (Sa.perfil) { var Ta = b("PerfisAco", "./perfisaco.js"); return Ta ? Ta.paraPerfil(Sa.perfil) : null; }
var Ua = b("BimArq", "./bimarq.js");
if (Sa.forma && Ua && Ua.PERFIS[Sa.forma]) {
var Va = { forma: Sa.forma };
Ua.PERFIS[Sa.forma].campos.forEach(function (Wa) { if (e(Number(Sa[Wa[0]]))) Va[Wa[0]] = Number(Sa[Wa[0]]); });
return Ua.secao(Va).ok ? Va : null;
}
return null;
}
function ra(Sa, Ta, Ua) {
var Va = b("BimArq", "./bimarq.js"), Wa = (Ua && Ua.valores) || {};
if (!Va || !Sa || !Sa.b2) return false;
if (Ta === "pilar" || Ta === "viga") {
var Xa = {}, Ya = qa(Wa);
if (Ya) Xa.perfil = Ya;
if (Wa.material && Va.MATERIAIS[Wa.material]) Xa.material = Wa.material;
return Object.keys(Xa).length ? Va.ajustar(Sa, Xa) : false;
}
if (Ta === "laje" && e(Number(Wa.espessura)) && Number(Wa.espessura) >= 0.03) return Va.ajustar(Sa, { tipoLaje: { id: Ua.id, rotulo: Ua.nome || "", espessura: Number(Wa.espessura) } });
if (Ta === "parede" && (Wa.wfEspac != null || Wa.wfOsbE != null || Wa.wfCanto != null || Wa.wfPregoBorda != null)) {
var Za = {};
if (Wa.wfEspac != null && Wa.wfEspac !== "") Za.espac = Number(String(Wa.wfEspac).replace(",", "."));
if (Wa.wfPregoBorda != null && Wa.wfPregoBorda !== "") Za.espOsbBorda = Number(String(Wa.wfPregoBorda).replace(",", "."));
if (Wa.wfOsbE != null && Wa.wfOsbE !== "") Za.osbE = Number(String(Wa.wfOsbE).replace(",", "."));
if (Wa.wfCanto != null && Wa.wfCanto !== "") Za.canto = /bloco/i.test(String(Wa.wfCanto)) ? "bloco" : "3montantes";
var _a = Object.keys(Za).length ? Va.ajustar(Sa, { wf: Za }) : false;
if (_a) return _a;
}
if (Ta === "parede" && (Wa.virarExtremidades != null || Wa.virarInsercoes != null)) {
var $a = {}; if (Wa.virarExtremidades != null) $a.ext = Wa.virarExtremidades; if (Wa.virarInsercoes != null) $a.ins = Wa.virarInsercoes;
return Va.ajustar(Sa, { virar: $a });
}
if (Ta === "escada") {
var ab = {};
["emax", "pmin", "piso", "larguraMin"].forEach(function (cb) { if (e(Number(Wa[cb])) && Wa[cb] !== null && Wa[cb] !== "") ab[cb] = Number(Wa[cb]); });
if (Wa.regra != null && Wa.regra !== "") ab.regra = String(Wa.regra);
return Object.keys(ab).length ? Va.ajustar(Sa, { escada: ab }) : false;
}
if (Ta === "guarda") {
var bb = {};
["altura", "espac"].forEach(function (cb) { if (e(Number(Wa[cb])) && Wa[cb] !== null && Wa[cb] !== "") bb[cb] = Number(Wa[cb]); });
["c1Altura", "c1Desloc", "c2Altura", "c2Desloc"].forEach(function (cb) { if (e(Number(Wa[cb])) && Wa[cb] !== null && Wa[cb] !== "") bb[cb] = Number(Wa[cb]); });
return Object.keys(bb).length ? Va.ajustar(Sa, { guarda: bb }) : false;
}
return false;
}
function sa(Sa, Ta) { return (Sa.caixas && Sa.caixas[Ta]) || (Sa.fams && Sa.fams[Ta]) || (Sa.cobs && Sa.cobs[Ta]) || (Sa.vols && Sa.vols[Ta]) || (Sa.forros && Sa.forros[Ta]) || (Sa.p11 && Sa.p11.el[Ta]) ||
(Sa.telhados && Sa.telhados[Ta]) || (Sa.bordas && Sa.bordas[Ta]) || (Sa.fundacoes && Sa.fundacoes[Ta]) || (Sa.cob && Sa.cob.plat && Sa.cob.plat[Ta]) || null; }
function ta(Sa) { if (!Sa) return null; if (Sa.planos) return "cobertura"; if (!Sa.tipo && Sa.telhado != null && !Sa.contorno && !Sa.tipoBorda && !Sa.arestasCalha) return "platibanda"; if (Sa.tipo === "forro" || Sa.tipo === "rodape" || Sa.tipo === "telhado" || Sa.tipo === "borda" || Sa.tipo === "fundacao") return Sa.tipo; return ja[Sa.tipo] || null; }
var ua = ["marca", "comentarios", "imagem", "faseCriada", "faseDemolida", "materialProj"];
var va = { marca: 24, comentarios: 300, imagem: 300, faseCriada: 40, faseDemolida: 40, materialProj: 60 };
function wa(Sa) { return Sa < 10 ? "0" + Sa : String(Sa); }
function xa(Sa, Ta) {
var Ua = b("BimConstruirDemolir", "./bimconstruirdemolir.js"), Va = Ta && typeof Ta.avaliarFam === "function" ? Ta.avaliarFam : null;
if (!Ua || !Ua.codigos || !Sa || !l(Sa.familias).length) return null;
try { return Ua.codigos(Sa, { avaliarFam: Va, deps: Ta }); } catch (Wa) { return null; }
}
function ya(Sa, Ta) {
var Ua = {}, Va = {}, Wa = [];
Sa.forEach(function (Xa) { var Ya = ba[Xa.categoria]; if (!Ya || !Ya.prefixo || Ya.virtual) return; (Ua[Xa.categoria] = Ua[Xa.categoria] || []).push(Xa); });
Object.keys(Ua).forEach(function (Xa) {
var Ya = {}, Za = ba[Xa].prefixo, _a = 1;
function $a(ab) { return Ta && Ta[ab] ? Ta[ab].chave : null; }
Ua[Xa].forEach(function (ab) {
var bb = ab.el && ab.el.marca && !(ab.el.marcaLote && $a(ab.id)) ? m(ab.el.marca) : "";
if (!bb) return;
if (Ya[bb]) { if (!$a(ab.id) || $a(ab.id) !== $a(Ya[bb])) Wa.push("Marca \"" + bb + "\" repetida em " + ba[Xa].nome + " (" + Ya[bb] + " e " + ab.id + ")" + ($a(ab.id) ? ", que são de modelo ou medida diferente." : ".")); }
else Ya[bb] = ab.id;
});
Ua[Xa].forEach(function (ab) {
if ($a(ab.id)) { Va[ab.id] = Ta[ab.id].daPeca || Ta[ab.id].marca; return; }
if (ab.el && ab.el.marca) return;
while (Ya[Za + wa(_a)]) _a++;
Va[ab.id] = Za + wa(_a); Ya[Za + wa(_a)] = ab.id; _a++;
});
});
return { marcas: Va, avisos: Wa };
}
function za(Sa) { return /^[A-Za-zÀ-ÿ_][A-Za-zÀ-ÿ0-9_]*$/.test(m(Sa)); }
function Aa(Sa) {
var Ta = b("Familia", "./familia.js"), Ua = l(Sa), Va = {}, Wa = [], Xa = {};
Ua.forEach(function ($a) {
if (!$a || !za($a.nome)) { Wa.push("global com nome inválido: \"" + m($a && $a.nome) + "\""); return; }
var ab = String($a.nome).toLowerCase();
if (Va[ab]) { Wa.push("global \"" + $a.nome + "\" repetida"); return; }
Va[ab] = $a;
});
var Ya = {};
function Za($a, ab) {
if (Ya[$a] === 2) return;
if (Ya[$a] === 1) { Wa.push("as globais dependem umas das outras em círculo: " + ab.concat([$a]).join(" → ")); Xa[$a] = NaN; return; }
Ya[$a] = 1;
var bb = Va[$a], cb;
if (bb.formula != null && String(bb.formula).trim() !== "") {
if (!Ta) { Wa.push("o avaliador de fórmula (js/familia.js) não carregou"); cb = NaN; }
else {
try {
Ta.referencias(String(bb.formula)).forEach(function (eb) { var fb = eb.toLowerCase(); if (Va[fb]) Za(fb, ab.concat([$a])); });
var db = {}; Object.keys(Xa).forEach(function (eb) { if (e(Xa[eb])) db[eb] = Xa[eb]; });
cb = Ta.formula(String(bb.formula), db);
} catch (eb) { Wa.push("global \"" + bb.nome + "\": " + (eb && eb.message)); cb = NaN; }
}
} else cb = d(bb.valor, NaN);
Xa[$a] = cb; Ya[$a] = 2;
}
Object.keys(Va).forEach(function ($a) { Za($a, []); });
var _a = {};
Object.keys(Va).forEach(function ($a) { _a[Va[$a].nome] = Xa[$a]; });
return { ok: !Wa.length, valores: _a, erros: Wa };
}
function Ba(Sa) {
Sa = Sa || {};
var Ta = [], Ua = [], Va = {}, Wa = {};
l(Sa.parametros).forEach(function (Ya, Za) {
var _a = "parâmetro " + (Za + 1);
if (!Ya || !m(Ya.nome).trim()) { Ua.push(_a + ": sem nome"); return; }
var $a = m(Ya.id || Ya.nome).trim().replace(/\s+/g, "_").slice(0, 40);
if (!r[Ya.dado]) { Ua.push(_a + " (\"" + Ya.nome + "\"): tipo de dado \"" + m(Ya.dado) + "\" desconhecido"); return; }
if (Ya.lado !== "tipo" && Ya.lado !== "instancia") { Ua.push(_a + " (\"" + Ya.nome + "\"): lado deve ser tipo ou instancia"); return; }
var ab = l(Ya.categorias).filter(function (bb) { return ba[bb] && !ba[bb].virtual; });
if (!ab.length) { Ua.push(_a + " (\"" + Ya.nome + "\"): nenhuma categoria válida"); return; }
if (Va[$a] || Wa[m(Ya.nome).trim().toLowerCase()]) { Ua.push(_a + " (\"" + Ya.nome + "\"): repetido"); return; }
Va[$a] = 1; Wa[m(Ya.nome).trim().toLowerCase()] = 1;
Ta.push({ id: $a, nome: m(Ya.nome).trim().slice(0, 80), dado: Ya.dado, lado: Ya.lado, categorias: ab,
grupo: q.indexOf(Ya.grupo) >= 0 ? Ya.grupo : "Parâmetros do projeto",
padrao: p(Ya.padrao) ? Ya.padrao : null, formula: Ya.formula != null && String(Ya.formula).trim() ? String(Ya.formula).slice(0, 300) : null });
});
var Xa = l(Sa.globais).filter(function (Ya) { return Ya && za(Ya.nome); }).map(function (Ya) {
var Za = { nome: String(Ya.nome) };
if (Ya.formula != null && String(Ya.formula).trim()) Za.formula = String(Ya.formula).slice(0, 300); else Za.valor = d(Ya.valor, 0);
return Za;
});
return { parametros: Ta, globais: Xa, erros: Ua };
}
function Ca(Sa) {
return ia({
id: "PROJ:" + Sa.id, nome: Sa.nome, grupo: Sa.grupo, lado: Sa.lado, dado: Sa.dado, un: r[Sa.dado].un,
leitura: !!Sa.formula, fonte: "projeto", campo: Sa.id, calc: null, faixa: null, padrao: Sa.padrao, opcoes: null, casas: null,
ifc: { pset: "Pset_OrcaPRO_Projeto", prop: Sa.nome }, orc: null, tabela: true, filtro: true, identificador: false,
escrita: Sa.formula ? null : (Sa.lado === "tipo" ? "ajustarTipo.valores.param:" + Sa.id : "marcar.params." + Sa.id), revit: null, formula: Sa.formula
});
}
function Da(Sa, Ta, Ua, Va) {
return ia({ id: Sa, nome: Ta, grupo: "Dados de identidade", lado: "tipo", dado: "texto", un: "", leitura: true, fonte: "autoria", campo: Ua, calc: null, faixa: null, padrao: null, opcoes: null,
casas: null, ifc: { pset: "OrcaPRO_Identidade", prop: Va }, orc: null, tabela: true, filtro: false, identificador: false, escrita: null, revit: null });
}
var Ea = [Da("ORCAPRO_FAMILIA_CRIADA_NO", "Criada no", "app", "CriadaNo"), Da("ORCAPRO_FAMILIA_CRIADOR", "Criador", "criador", "Criador")];
var Fa = { Nivel_altura: ["Altura da água", null, 3], Nivel_litros: ["Litros de água", "L", 0], Nivel_pct: ["Porcentagem cheia", "%", 1], Agua_capacidade_L: ["Capacidade", "L", 0], Mostrar_agua: ["Mostrar a água", null, null] };
function Ga(Sa) {
return l(Sa && Sa.parametros).filter(function (Ta) { return Ta && za(Ta.nome) && (!ha(Ta.nome, Sa) || (!!Sa.medidasNaPeca && Ta.escopo === "instancia")); }).map(function (Ta) {
var Ua = r[Ta.tipoDado] ? Ta.tipoDado : "numero";
var Va = !!Ta.importado, Wa = (Va || !!Ta.opcoes) && Array.isArray(Ta.opcoes) && Ta.opcoes.length, Xa = !!Ta.formula || (Va && !!Ta.somenteLeitura);
if (Wa) Ua = "lista";
var Ya = !Va && Ta.grupo === "Água" && Object.prototype.hasOwnProperty.call(Fa, Ta.nome) ? Fa[Ta.nome] : null;
return ia({
id: "FAM:" + Ta.nome, nome: Ya ? Ya[0] : Va && Ta.rotulo ? String(Ta.rotulo) : String(Ta.nome).replace(/_/g, " "), grupo: m(Ta.grupo) || "Outros", lado: Ta.escopo === "tipo" ? "tipo" : "instancia",
dado: Ua, un: Ya && Ya[1] ? Ya[1] : Va && Ua === "numero" && Ta.unidade ? String(Ta.unidade) : r[Ua].un, leitura: Xa, fonte: "familia", campo: Ta.nome, calc: null, faixa: null, padrao: null, opcoes: Wa ? Ta.opcoes.slice() : null, casas: Ya ? Ya[2] : null,
ifc: null, orc: null, tabela: true, filtro: true, identificador: false,
escrita: Xa ? null : (Ta.escopo === "tipo" ? "ajustarTipo.valores.fam:" + Ta.nome : "instancia.inst." + Ta.nome), revit: null
});
});
}
function Ha(Sa, Ta) {
var Ua = (Math.round(Sa * Math.pow(10, Ta)) / Math.pow(10, Ta)).toFixed(Ta), Va = Ua.charAt(0) === "-";
if (Va) Ua = Ua.slice(1);
var Wa = Ua.split("."), Xa = Wa[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (Va ? "-" : "") + Xa + (Wa[1] ? "," + Wa[1] : "");
}
function Ia(Sa, Ta) {
if (Sa == null || Sa === "") return "";
var Ua = r[Ta && Ta.dado] || r.texto;
if (Ta && Ta.dado === "simnao") return Sa ? "Sim" : "Não";
if (!Ua.num) return String(Sa);
var Va = Number(Sa); if (!isFinite(Va)) return "";
var Wa = Ta.casas != null ? Ta.casas : Ua.casas;
if (Ta.dado === "comprimento" && Ta.casas == null && Math.abs(Va * 100 - Math.round(Va * 100)) > 1e-6) Wa = 3;
var Xa = Ta.un != null ? Ta.un : Ua.un;
return Ha(Va, Wa) + (Xa ? (Xa === "°" ? "" : " ") + Xa : "");
}
function Ja(Sa, Ta) {
if (Ta == null) return null;
var Ua = l(Sa); for (var Va = 0; Va < Ua.length; Va++) if (Ua[Va] && String(Ua[Va].id) === String(Ta)) return Ua[Va];
return null;
}
function Ka(Sa) { return (Sa && Sa.projeto && Sa.projeto.tipos) || {}; }
function La(Sa, Ta, Ua) {
var Va = l(Ka(Sa)[Ta]); for (var Wa = 0; Wa < Va.length; Wa++) if (String(Va[Wa].id) === String(Ua)) return Va[Wa];
return null;
}
function Ma(Sa, Ta) {
var Ua = ba[Sa]; if (!Ua) return [];
var Va = Ua.comum === true ? _ : (Ua.comum === "leitura" ? _.filter(function (Wa) { return Wa.fonte === "derivado" && Wa.leitura; }) : []);
return Ua.defs.concat(Va).concat(Ta || []);
}
function Na(Sa, Ta) {
var Ua;
if (Sa.fonte === "derivado") Ua = Q[Sa.calc] ? Q[Sa.calc](Ta) : null;
else if (Sa.fonte === "op") { var Va = Ta.el || {}; Ua = Sa.campo && o(Va, Sa.campo) ? Va[Sa.campo] : null; if ((Ua == null || Ua === "") && Sa.padrao != null) Ua = Sa.padrao; }
else if (Sa.fonte === "tipo") {
var Wa = Ta.tipo && Ta.tipo.valores;
if (Sa.campo && Wa && o(Wa, Sa.campo) && Wa[Sa.campo] !== null && Wa[Sa.campo] !== "") Ua = Wa[Sa.campo];
else if (Sa.calc && Q[Sa.calc]) Ua = Q[Sa.calc](Ta);
else Ua = Sa.padrao;
} else if (Sa.fonte === "projeto") {
if (Sa.formula) {
var Xa = b("Familia", "./familia.js");
try { Ua = Xa ? Xa.formula(Sa.formula, Ta.globais || {}) : null; } catch (_a) { Ua = null; }
} else if (Sa.lado === "tipo") { var Ya = Ta.tipo && Ta.tipo.valores; Ua = Ya && o(Ya, "param:" + Sa.campo) ? Ya["param:" + Sa.campo] : Sa.padrao; }
else { var Za = Ta.el && Ta.el.params; Ua = Za && o(Za, Sa.campo) ? Za[Sa.campo] : Sa.padrao; }
} else if (Sa.fonte === "familia") Ua = Ta.av && Ta.av.valores && o(Ta.av.valores, Sa.campo) ? Ta.av.valores[Sa.campo] : null;
else if (Sa.fonte === "autoria") Ua = Ta.autoria && Ta.autoria[Sa.campo] ? Ta.autoria[Sa.campo] : null;
return Ua === undefined ? null : Ua;
}
function Oa(Sa) { return Sa != null && Sa !== ""; }
function Pa(Sa, Ta) {
if (Sa.fonte === "op") return !!Sa.campo && o(Ta.el || {}, Sa.campo) && Oa(Ta.el[Sa.campo]);
if (Sa.fonte === "tipo") { var Ua = Ta.tipo && Ta.tipo.valores; return !!Sa.campo && !!Ua && o(Ua, Sa.campo) && Oa(Ua[Sa.campo]); }
if (Sa.fonte === "projeto") return !Sa.formula;
if (Sa.fonte === "familia") return !!Ta.av && !!Ta.av.valores && o(Ta.av.valores, Sa.campo);
return false;
}
var Qa = ["area", "areaBruta", "volume", "comprimento", "areaForma", "areaProjecao", "areaFora", "areaDentro", "massa", "quantidade"];
var Ra = {
GRUPOS: q, DADOS: r, FASES: s, FAIXA: t, COMUM: _, REGISTRO: ba, CALC: Q, FORA: $,
catFamilia: ka,
categorias: function () { return Object.keys(ba); },
definicoes: function (Sa) { return Ma(Sa); },
definicao: function (Sa, Ta) { var Ua = Ma(Sa); for (var Va = 0; Va < Ua.length; Va++) if (Ua[Va].id === Ta) return Ua[Va]; return null; },
porMedida: function (Sa, Ta) { return Ma(Sa).filter(function (Ua) { return Ua.orc && Ua.orc.medida === Ta; })[0] || null; },
defsMedida: function (Sa, Ta) { return Ma(Sa).filter(function (Ua) { return Ua.orc && Ua.orc.medida === Ta; }); },
medidasOrc: function (Sa, Ta) {
var Ua = {}; Ma(Sa).forEach(function (Va) { if (Va.orc && Va.orc.medida && (!Va.so || Ta)) Ua[Va.orc.medida] = 1; });
return Qa.filter(function (Va) { return Ua[Va]; }).concat(Object.keys(Ua).filter(function (Va) { return Qa.indexOf(Va) < 0; }));
},
quantidade: function (Sa, Ta) {
var Ua = l(Sa && Sa.params);
for (var Va = 0; Va < Ua.length; Va++) { var Wa = Ua[Va]; if (Wa.def.orc && Wa.def.orc.medida === Ta && e(Wa.valor) && !(Wa.def.orcSoAco && !e(Wa.valorOrc))) return { def: Wa.def, valor: Wa.valor, valorOrc: e(Wa.valorOrc) ? Wa.valorOrc : Wa.valor }; }
return null;
},
formatar: Ia,
tipoIdDe: na,
perfilDoTipo: qa,
aplicarTipo: ra,
pecas: la,
resolver: function (Sa, Ta) {
Ta = Ta || {};
var Ua = b("BimEdit", "./bimedit.js"), Va = b("BimArq", "./bimarq.js"), Wa = b("PerfisAco", "./perfisaco.js"), Xa = b("BimPintar", "./bimpintar.js");
var Ya = typeof Ta.avaliarFam === "function" ? Ta.avaliarFam : null;
var Za = Ua && Ya ? Ua.vaosDasParedes(Sa, Ya) : {};
if (Ta.areaVaos) Object.keys(Ta.areaVaos).forEach(function (qb) { if (e(Ta.areaVaos[qb])) Za[qb] = { areaVaos: Ta.areaVaos[qb] }; });
var _a = b("BimGraute", "./bimgraute.js"), $a = null;
try { if (_a && _a.calcular && l(Sa && Sa.caixas).some(function (qb) { return qb && qb.graute && qb.graute.ativo; })) $a = _a.calcular(Sa, Za); } catch (qb) { $a = null; }
var ab = la(Sa, Ta), bb = xa(Sa, Ta), cb = ya(ab, bb), db = cb.avisos.slice();
var eb = Ba(Ta.projeto || {}), fb = Aa(eb.globais);
eb.erros.forEach(function (qb) { db.push(qb); }); fb.erros.forEach(function (qb) { db.push(qb); });
var gb = {}; Object.keys(fb.valores).forEach(function (qb) { if (e(fb.valores[qb])) gb[qb] = fb.valores[qb]; });
var hb = {}; eb.parametros.forEach(function (qb) { qb.categorias.forEach(function (rb) { (hb[rb] = hb[rb] || []).push(Ca(qb)); }); });
var ib = {}, jb = {};
function kb(qb, rb, sb, tb) {
var ub = ba[qb]; if (!ub || !ub.prefixo) return null;
var vb = qb + "|" + rb; if (jb[vb]) return jb[vb];
if (bb && bb[tb] && bb[tb].auto && !(sb && sb.valores && sb.valores.marcaTipo)) return (jb[vb] = bb[tb].auto);
var wb = ib[qb] || (ib[qb] = { n: 0, usadas: {} });
l(Ka(Sa)[qb]).forEach(function (xb) { if (xb.valores && xb.valores.marcaTipo) wb.usadas[m(xb.valores.marcaTipo)] = 1; });
if (sb && sb.valores && sb.valores.marcaTipo) return (jb[vb] = m(sb.valores.marcaTipo));
do { wb.n++; } while (wb.usadas[ub.prefixo + "-" + wb.n]);
wb.usadas[ub.prefixo + "-" + wb.n] = 1;
return (jb[vb] = ub.prefixo + "-" + wb.n);
}
var lb = null; function mb(qb) { if (!lb) { lb = new Map(); l(Sa.caixas).forEach(function (rb) { if (rb && !lb.has(String(rb.id))) lb.set(String(rb.id), rb); }); } return lb.get(String(qb)); }
var nb = {}, ob = [], pb = {};
ab.forEach(function (qb) {
var rb = qb.el, sb = ba[qb.categoria], tb = null;
if (qb.origem === "familia" && Ya) {
var ub = JSON.stringify([rb.famId, rb.tipoId, rb.inst]);
tb = o(nb, ub) ? nb[ub] : (nb[ub] = Ya(rb.famId, rb.tipoId, rb.inst));
}
var vb = na(rb, qb.categoria === "lance" || qb.categoria === "patamar" ? "escada" : qb.categoria, tb);
var wb = La(Sa, qb.categoria, vb);
var xb = qb.origem === "familia" && rb.host && Sa ? (function () { var Kb = mb(rb.host.id); return Kb ? Kb.nivelId : null; })() : rb.nivelId;
var yb = {
el: rb, sub: qb.sub || null, cat: qb.categoria, reg: sb, av: tb,
m: qb.origem === "familia" || qb.origem === "volume" || qb.origem === "ambiente" || qb.origem === "mep" || !Ua ? null : Ua.medidasDe(rb, Za[rb.id] ? Za[rb.id].areaVaos : 0, true),
areaVaos: Za[rb.id] ? Za[rb.id].areaVaos : 0,
camadas: qb.categoria === "parede" && Va && rb.tipoParede ? Va.camadasDe(rb, Za[rb.id] ? Za[rb.id].areaVaos : 0, Za[rb.id] ? Za[rb.id].aceitos : null) : null,
virada: qb.categoria === "parede" && Va && Va.areasVirada && rb.virar ? Va.areasVirada(rb, Za[rb.id] ? Za[rb.id].aceitos : null) : null,
linhasLoc: Va && Va.LINHAS_LOC ? Va.LINHAS_LOC : null,
pinturas: rb && (rb.pinturas || rb.revests) && Xa ? Xa.regioes(rb, Za[rb.id] ? Za[rb.id].aceitos : null) : null,
graute: qb.categoria === "parede" && $a && rb ? $a.paredes[rb.id] || null : null,
sec: (qb.categoria === "pilar" || qb.categoria === "viga") && rb.perfil && Va ? Va.secao(rb.perfil) : null,
catPerfil: (qb.categoria === "pilar" || qb.categoria === "viga") && rb.perfil && rb.perfil.cat && Wa ? Wa.obter(rb.perfil.cat) : null,
perfis: Va ? Va.PERFIS : {}, materiais: Va ? Va.MATERIAIS : {},
nivel: Ja(Ta.niveis, xb), nivelSup: Ja(Ta.niveis, qb.origem === "ambiente" ? (rb.calc && rb.calc.limiteSuperior) : rb.restricaoSuperior),
tipo: wb, tipoId: vb,
tipoNome: wb && wb.nome ? wb.nome : oa(rb, qb.categoria === "lance" || qb.categoria === "patamar" ? "escada" : qb.categoria, tb, Ta),
familiaNome: rb && rb.tipoParede && rb.tipoParede.fech ? "Fechamento de fachada" : sb && sb.familia ? sb.familia : (qb.origem === "familia" ? (typeof Ta.nomeFam === "function" ? Ta.nomeFam(rb.famId) : null) || m(rb.famId) : (rb && rb._mep ? m(rb._mep.familia) : null)),
marcaAuto: cb.marcas[qb.id] || null, marcaDaPlanta: !!(bb && bb[qb.id] && (qb.categoria === "porta" || qb.categoria === "janela")),
marcaTipoAuto: kb(qb.categoria, vb, wb, qb.id),
ifcGuid: typeof Ta.ifcGuid === "function" ? Ta.ifcGuid(qb) : null,
globais: gb
};
if (qb.origem !== "familia" && qb.origem !== "ambiente" && qb.origem !== "mep" && (qb.categoria === "pilar" || qb.categoria === "viga" || qb.categoria === "laje" || qb.categoria === "fundacao")) {
if (typeof Ta.concAco === "function" && qb.categoria !== "fundacao") { try { yb.concAco = Ta.concAco(qb.id); } catch (Kb) { yb.concAco = null; } }
if (typeof Ta.pesoUsuario === "function") yb.pesoUsuarioDe = Ta.pesoUsuario;
if (typeof Ta.nomeMaterialProj === "function" && rb && rb.materialProj) { try { yb.materialNome = Ta.nomeMaterialProj(rb.materialProj); } catch (Kb) { yb.materialNome = null; } }
}
if (qb.categoria === "patamar" && qb.sub && Va) yb.subArea = Math.abs(Va.areaSinal(l(qb.sub.pts).map(function (Kb) { return [Kb.x, Kb.z]; })));
var zb = (hb[qb.categoria] || []).slice();
if (qb.origem === "familia" && typeof Ta.familia === "function") {
var Ab = Ta.familia(rb.famId), Bb = Ab ? b("FamAutoria", "./famautoria.js") : null;
zb = zb.concat(Ga(Ab)); if (Bb) { yb.autoria = Bb.de(Ab); zb = zb.concat(Ea); }
}
var Cb = null;
function Db() {
if (Cb) return Cb;
Cb = {}; Object.keys(yb).forEach(function (Kb) { Cb[Kb] = yb[Kb]; });
Cb.m = qb.origem === "familia" || !Ua ? null : Ua.medidasDe(rb, Za[rb.id] ? Za[rb.id].areaVaos : 0);
Cb.regua = true;
return Cb;
}
var Eb = !!(rb && rb.tipoParede && rb.tipoParede.fech);
var Fb = Ma(qb.categoria, zb).filter(function (Kb) { return !(Eb && w.test(Kb.id)) && (!Kb.so || (Kb.so === "conjunto" && !!(rb && rb.conjunto)) || (Kb.so === "concreto" && !!C(yb))); }).map(function (Kb) {
var Lb = Na(Kb, yb), Mb = { def: Kb, valor: Lb, texto: Ia(Lb, Kb), usuario: Pa(Kb, yb) };
if (Kb.orc && e(Lb) && !(Kb.orcSoAco && !B(yb))) Mb.valorOrc = Na(Kb, Db());
return Mb;
});
if (tb && tb.importada) {
var Gb = {};
Fb.forEach(function (Kb) { var Lb = String(Kb.def.nome).toLowerCase() + "|" + Kb.def.lado; (Gb[Lb] = Gb[Lb] || []).push(Kb); });
var Hb = [];
Object.keys(Gb).forEach(function (Kb) {
var Lb = Gb[Kb]; if (Lb.length < 2) return;
var Mb = function (Ob) { return Ob.valor != null && Ob.valor !== ""; };
var Nb = Lb.filter(function (Ob) { return Ob.def.fonte !== "familia" && Mb(Ob) && (Ob.usuario || Ob.def.fonte === "derivado"); })[0] ||
Lb.filter(function (Ob) { return Ob.def.fonte === "familia"; })[0] || Lb[0];
Lb.forEach(function (Ob) { if (Ob !== Nb) Hb.push(Ob); });
});
if (Hb.length) Fb = Fb.filter(function (Kb) { return Hb.indexOf(Kb) < 0; });
}
var Ib = {}; Fb.forEach(function (Kb) { Ib[Kb.def.id] = Kb; });
if (tb && tb.importada && l(tb.avisos).length) l(tb.avisos).forEach(function (Kb) { db.push("Família importada (peça " + qb.id + "): " + Kb + "."); });
var Jb = { id: qb.id, categoria: qb.categoria, nomeCategoria: sb ? sb.nome : qb.categoria, origem: qb.origem, hospedeiro: qb.hospedeiro || null,
tipoId: vb, tipoNome: yb.tipoNome, marca: Ib.ALL_MODEL_MARK ? Ib.ALL_MODEL_MARK.valor : null, params: Fb, porId: Ib };
if (bb && bb[qb.id] && (qb.categoria === "porta" || qb.categoria === "janela")) Jb.chaveMarca = bb[qb.id].chave;
ob.push(Jb); pb[qb.id] = Jb;
});
return { pecas: ob, porId: pb, avisos: db, globais: fb.valores };
},
secoes: function (Sa, Ta) {
var Ua = (Ta && Ta.lado) || "instancia", Va = {}, Wa = [];
l(Sa && Sa.params).forEach(function (Xa) {
if (Ua !== "todos" && Xa.def.lado !== Ua) return;
if (!Va[Xa.def.grupo]) { Va[Xa.def.grupo] = []; Wa.push(Xa.def.grupo); }
Va[Xa.def.grupo].push(Xa);
});
Wa.sort(function (Xa, Ya) {
var Za = q.indexOf(Xa), _a = q.indexOf(Ya);
if (Za < 0) Za = q.length; if (_a < 0) _a = q.length;
return Za - _a;
});
return Wa.map(function (Xa) { return { grupo: Xa, itens: Va[Xa] }; });
},
valor: function (Sa, Ta) { var Ua = Sa && Sa.porId && Sa.porId[Ta]; return Ua ? Ua.valor : undefined; },
texto: function (Sa, Ta) { var Ua = Sa && Sa.porId && Sa.porId[Ta]; return Ua ? Ua.texto : undefined; },
tipos: function (Sa, Ta, Ua) {
var Va = [], Wa = {};
l(Ka(Sa)[Ta]).forEach(function (Xa) { Wa[Xa.id] = Va.length; Va.push({ id: Xa.id, nome: Xa.nome, valores: n(Xa.valores || {}), projeto: true, instancias: [] }); });
la(Sa, Ua).forEach(function (Xa) {
if (Xa.categoria !== Ta) return;
var Ya = Xa.origem === "familia" && Ua && Ua.avaliarFam ? Ua.avaliarFam(Xa.el.famId, Xa.el.tipoId, Xa.el.inst) : null;
var Za = na(Xa.el, Ta, Ya);
if (!o(Wa, Za)) { Wa[Za] = Va.length; Va.push({ id: Za, nome: oa(Xa.el, Ta, Ya, Ua), valores: {}, projeto: false, instancias: [] }); }
Va[Wa[Za]].instancias.push(Xa.id);
});
return Va;
},
editarTipo: function (Sa, Ta, Ua, Va, Wa, Xa) {
if (!ba[Ta] || ba[Ta].virtual || ba[Ta].semTipo) return { ok: false, motivo: "Categoria sem tipo editável: " + Ta + "." };
var Ya = Va || {}, Za = Object.keys(Ya).filter(function (bb) { return !p(Ya[bb]); });
if (Za.length) return { ok: false, motivo: "Valor de tipo tem de ser simples (número, texto, sim/não): " + Za.join(", ") + "." };
if ((Ta === "pilar" || Ta === "viga") && (Ya.perfil || Ya.forma) && !qa(Ya)) return { ok: false, motivo: "Perfil não encontrado ou medidas inválidas." };
var _a = Ra.tipos(Sa, Ta, Xa), $a = _a.filter(function (bb) { return String(bb.id) === String(Ua); })[0];
if (!$a) return { ok: false, motivo: "Tipo não encontrado: " + Ua + "." };
var ab = { op: "ajustarTipo", categoria: Ta, tipoId: String(Ua) };
if (!$a.projeto) {
ab.tipoId = Ra.novoTipoId(Sa, Ta, Wa || $a.nome);
ab.nome = String(Wa || $a.nome).slice(0, 80);
ab.ids = $a.instancias.slice();
} else if (Wa) ab.nome = String(Wa).slice(0, 80);
if (Object.keys(Ya).length) ab.valores = n(Ya);
return { ok: true, op: ab, instancias: $a.instancias.slice() };
},
criarTipo: function (Sa, Ta, Ua, Va, Wa) {
if (!ba[Ta] || ba[Ta].virtual || ba[Ta].semTipo) return { ok: false, motivo: "Categoria sem tipo editável: " + Ta + "." };
if (!m(Ua).trim()) return { ok: false, motivo: "O tipo precisa de nome." };
var Xa = { op: "ajustarTipo", categoria: Ta, tipoId: Ra.novoTipoId(Sa, Ta, Ua), nome: String(Ua).trim().slice(0, 80) };
if (Va && Object.keys(Va).length) Xa.valores = n(Va);
if (l(Wa).length) Xa.ids = l(Wa).map(String);
return { ok: true, op: Xa };
},
novoTipoId: function (Sa, Ta, Ua) {
var Va = Ta + "-" + (m(Ua).toLowerCase().normalize ? m(Ua).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "") : m(Ua).toLowerCase()).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 30);
var Wa = {}; l(Ka(Sa)[Ta]).forEach(function (Za) { Wa[Za.id] = 1; });
var Xa = Va || Ta + "-tipo", Ya = 2;
while (Wa[Xa]) Xa = Va + "-" + (Ya++);
return Xa;
},
opMarcar: function (Sa, Ta, Ua) {
var Va = Sa && Sa.porId && Sa.porId[Ta];
if (!Va) return { ok: false, motivo: "Peça não encontrada: " + Ta + "." };
if (ba[Va.categoria] && ba[Va.categoria].virtual) return { ok: false, motivo: "Lance e patamar levam a marca da escada." };
var Wa = m(Ua).trim().slice(0, 24);
if (Wa) {
var Xa = l(Sa.pecas).filter(function (Ya) { return Ya.id !== Ta && Ya.categoria === Va.categoria && Ya.marca === Wa && !(Va.chaveMarca && Va.chaveMarca === Ya.chaveMarca); })[0];
if (Xa) return { ok: false, motivo: "A marca \"" + Wa + "\" já é de outra peça (" + Xa.id + ") em " + Va.nomeCategoria + (Va.chaveMarca ? ", de outro modelo ou medida." : ".") };
}
return { ok: true, op: { op: "marcar", id: Va.id, marca: Wa } };
},
opRenumerar: function (Sa, Ta) {
var Ua = ba[Ta]; if (!Ua || !Ua.prefixo) return { ok: false, motivo: "Categoria sem marca: " + Ta + "." };
var Va = {}, Wa = 0;
l(Sa && Sa.pecas).forEach(function (Xa) { if (Xa.categoria === Ta) { Wa++; Va[Xa.id] = Xa.chaveMarca ? "" : Ua.prefixo + wa(Wa); } });
if (!Wa) return { ok: false, motivo: "Nenhuma peça em " + Ua.nome + "." };
return { ok: true, op: { op: "marcar", marcas: Va } };
},
marcasAuto: function (Sa, Ta) { return ya(la(Sa, Ta), xa(Sa, Ta)); },
sanearProjeto: Ba,
avaliarGlobais: Aa,
aplicarOp: function (Sa, Ta) {
if (!Sa || !Ta) return false;
var Ua = b("BimEdit", "./bimedit.js");
if (Ua && Ua.opParamValida && !Ua.opParamValida(Sa)) return false;
var Va = Ta.param || (Ta.param = { tipos: {}, ordem: {} });
if (Sa.op === "ajustarTipo") {
var Wa = String(Sa.categoria), Xa = String(Sa.tipoId);
if (!ba[Wa] || ba[Wa].virtual || ba[Wa].semTipo) return false;
var Ya = Va.tipos[Wa] || (Va.tipos[Wa] = {}), Za = Va.ordem[Wa] || (Va.ordem[Wa] = []);
if (Sa.apagar === true) {
if (!Ya[Xa]) return false;
var _a = ["caixas", "fams", "cobs", "vols", "forros"].some(function (cb) { var db = Ta[cb] || {}; return Object.keys(db).some(function (eb) { return db[eb] && db[eb].tipoNomeado === Xa && (ta(db[eb]) === Wa || db[eb].famId != null); }); });
if (_a) return false;
delete Ya[Xa]; Va.ordem[Wa] = Za.filter(function (cb) { return cb !== Xa; });
return true;
}
var $a = Ya[Xa];
if (!$a) { $a = Ya[Xa] = { id: Xa, nome: Xa, valores: {} }; Za.push(Xa); }
if (Sa.nome != null && m(Sa.nome).trim()) $a.nome = m(Sa.nome).trim().slice(0, 80);
if (Sa.valores) Object.keys(Sa.valores).forEach(function (cb) {
var db = Sa.valores[cb];
if (db === null) delete $a.valores[cb]; else $a.valores[cb] = typeof db === "string" ? db.slice(0, 300) : db;
});
l(Sa.ids).forEach(function (cb) { var db = sa(Ta, cb); if (db && (ta(db) === Wa || (db.famId != null && Ta.fams && Ta.fams[cb] === db))) db.tipoNomeado = Xa; });
return true;
}
if (Sa.op === "marcar") {
if (Sa.marcas) {
Object.keys(Sa.marcas).forEach(function (cb) { var db = sa(Ta, cb); if (!db) return; var eb = m(Sa.marcas[cb]).trim().slice(0, 24); if (eb) { db.marca = eb; db.marcaLote = true; } else { delete db.marca; delete db.marcaLote; } });
return true;
}
var ab = sa(Ta, Sa.id); if (!ab) return false;
ua.forEach(function (cb) {
if (Sa[cb] == null) return;
if (cb === "marca") delete ab.marcaLote;
var db = m(Sa[cb]).trim().slice(0, va[cb]);
if (db) ab[cb] = db; else delete ab[cb];
});
if (Sa.params) {
var bb = ab.params || (ab.params = {});
Object.keys(Sa.params).forEach(function (cb) { if (Sa.params[cb] === null) delete bb[cb]; else bb[cb] = typeof Sa.params[cb] === "string" ? Sa.params[cb].slice(0, 300) : Sa.params[cb]; });
}
return true;
}
return false;
},
antesDerivar: function (Sa, Ta) {
if (!Sa || !Sa.param || !Ta) return;
var Ua = Sa.param, Va = {};
Object.keys(Ua.tipos).forEach(function (Wa) { Va[Wa] = Ua.ordem[Wa].map(function (Xa) { return n(Ua.tipos[Wa][Xa]); }); });
l(Ta.caixas).forEach(function (Wa) {
var Xa = ta(Wa); if (!Xa || !Ua.tipos[Xa]) return;
var Ya = Ua.tipos[Xa][na(Wa, Xa, null)];
if (Ya) ra(Wa, Xa, Ya);
});
l(Ta.familias).forEach(function (Wa) {
if (!Wa || Wa.tipoNomeado == null) return;
var Xa = null;
Object.keys(Ua.tipos).forEach(function (Ya) {
var Za = Ua.tipos[Ya][String(Wa.tipoNomeado)]; if (!Za || !Za.valores) return;
Object.keys(Za.valores).forEach(function (_a) { if (_a.indexOf("fam:") === 0 && Za.valores[_a] !== null) { Xa = Xa || {}; Xa[_a.slice(4)] = Za.valores[_a]; } });
});
if (Xa) { Wa.inst = Wa.inst || {}; Wa.inst.$tipo = Xa; }
});
Ta.projeto = { tipos: Va };
}
};
a.BimParam = Ra;
if (typeof module !== "undefined" && module.exports) module.exports = Ra;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
