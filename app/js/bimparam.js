/*RA:041e488ef99d484eb8e697570dd9105b:e57d9e8b4897d8c55d94d7d22a36007e*/
(function (a) {
"use strict";
function b(Qa, Ra) {
if (a[Qa]) return a[Qa];
if (typeof require === "function") { try { return require(Ra); } catch (Sa) {} }
return null;
}
function c() { return b("BimIma", "./bimima.js"); }
function d(Qa, Ra) { if (Qa == null || Qa === "") return Ra; var Sa = Number(Qa); return isFinite(Sa) ? Sa : Ra; }
function e(Qa) { return typeof Qa === "number" && isFinite(Qa); }
function f(Qa) { return Math.round(Qa * 10000) / 10000; }
function g(Qa) { return Math.round(Qa * 1e6) / 1e6; }
function h(Qa, Ra) { return Qa && Qa.regua ? f(Ra) : Ra; }
function i(Qa, Ra) { return l(Qa.pinturas).filter(function (Sa) { return !!Sa.rev === Ra; }); }
function j(Qa, Ra) { var Sa = i(Qa, Ra); return Sa.length ? h(Qa, Sa.reduce(function (Ta, Ua) { return Ta + d(Ua.area, 0); }, 0)) : null; }
function k(Qa, Ra) {
var Sa = i(Qa, Ra); if (!Sa.length) return null;
return Sa.map(function (Ta) { return m(Ta.rotuloFace) + ": " + m(Ta.material) + " " + String(f(Ta.area)).replace(".", ",") + " m²"; }).join("; ");
}
function l(Qa) { return Array.isArray(Qa) ? Qa : []; }
function m(Qa) { return Qa == null ? "" : String(Qa); }
function n(Qa) { return Qa == null ? Qa : JSON.parse(JSON.stringify(Qa)); }
function o(Qa, Ra) { return !!Qa && Object.prototype.hasOwnProperty.call(Qa, Ra); }
function p(Qa) { return Qa === null || typeof Qa === "string" || typeof Qa === "boolean" || e(Qa); }
var q = [
"Restrições", "Regras de cálculo", "Construção", "Gráficos", "Materiais e acabamentos", "Elétrica", "Mecânica", "Mecânica – Vazão", "Estrutural",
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
function u(Qa) { return Qa.el || {}; }
function v(Qa) { return Qa.m || {}; }
var w = /^RA_(GRAUTE_|PAREDE_(AREA_FORA|AREA_DENTRO|AREA_FORMA|CAMADAS|AREA_VIRADA|AREA_PINTADA|PINTURA|AREA_REVESTIDA|REVESTIMENTO)$)/;
function x(Qa) { return !!(u(Qa).graute && u(Qa).graute.ativo); }
function y(Qa) {
var Ra = b("BimGraute", "./bimgraute.js");
return Ra && Ra.config ? Ra.config(u(Qa)) : { familia: null, espacamento: null, bitola: 0, barras: null, fgk: null, transpasse: null, areaFuro: null, origem: {} };
}
function z(Qa) { return Qa.nivel && e(Number(Qa.nivel.elevacao)) ? Number(Qa.nivel.elevacao) : 0; }
function A(Qa) { return Qa.nivel ? m(Qa.nivel.nome) : null; }
function B(Qa) { return u(Qa).material === "aco"; }
function C(Qa) {
if (!Qa || Qa.regua) { var Ra = b("ConcProps", "./concprops.js"); return Ra && Qa ? Ra.fisica(Qa) : null; }
if (Qa._cf !== undefined) return Qa._cf;
var Sa = b("ConcProps", "./concprops.js");
Qa._cf = Sa ? Sa.fisica(Qa) : null;
return Qa._cf;
}
function D(Qa, Ra) { return Qa.catPerfil && e(Qa.catPerfil[Ra]) ? Qa.catPerfil[Ra] : null; }
function E(Qa, Ra) { var Sa = u(Qa).perfil; return Sa && e(Number(Sa[Ra])) ? Number(Sa[Ra]) : null; }
function F(Qa) { var Ra = u(Qa); return d(Ra.cy, 0) - d(Ra.altura, 0) / 2; }
function G(Qa) { var Ra = u(Qa); return Ra.basePilar != null ? d(Ra.basePilar, 0) : d(Ra.cy, 0) - d(Ra.altura, 0) / 2; }
function H(Qa) { var Ra = u(Qa); return Ra.topoViga != null ? d(Ra.topoViga, 0) : d(Ra.cy, 0) + d(Ra.altura, 0) / 2; }
function I(Qa) { var Ra = u(Qa); return d(Ra.cy, 0) + d(Ra.altura, 0) / 2; }
function J(Qa, Ra) { var Sa = u(Qa); return e(Sa.deslocBase) ? Sa.deslocBase : f(Ra - z(Qa)); }
function K(Qa) { var Ra = u(Qa); return (Ra.escada && Ra.escada.calc) || {}; }
function L(Qa) { var Ra = u(Qa); return (Ra.escada && Ra.escada.par) || {}; }
function M(Qa) { var Ra = u(Qa); return (Ra.guarda && Ra.guarda.par) || {}; }
function N(Qa) { return (Qa.av && Qa.av.abertura) || null; }
function O(Qa, Ra) { var Sa = Qa.av && Qa.av.valores; return Sa && o(Sa, Ra) ? Sa[Ra] : null; }
function P(Qa) { return String(Math.round(Qa * 10000) / 10).replace(".", ","); }
var Q = {
materialProjeto: function (Qa) {
var Ra = m(u(Qa).materialProj); if (!Ra) return "<Por categoria>";
var Sa = a.BimMateriaisUI, Ta = null;
try { Ta = Sa && Sa.porId ? Sa.porId(Ra) : null; } catch (Ua) { Ta = null; }
return Ta ? m(Ta.nome) : Ra;
},
mepComprimento: function (Qa) { return e(u(Qa).comprimento) ? u(Qa).comprimento : null; },
mepComprimentoH: function (Qa) { return e(u(Qa).comprimentoH) ? u(Qa).comprimentoH : null; },
mepDesnivel: function (Qa) { return e(u(Qa).desnivel) ? u(Qa).desnivel : null; },
mepInclinacao: function (Qa) { return e(u(Qa).inclinacao) ? u(Qa).inclinacao : null; },
mepElevIni: function (Qa) { return e(u(Qa).elevIni) ? f(u(Qa).elevIni) : null; },
mepElevFim: function (Qa) { return e(u(Qa).elevFim) ? f(u(Qa).elevFim) : null; },
mepDn: function (Qa) { return e(u(Qa).dn) ? u(Qa).dn : null; },
mepTamanho: function (Qa) { return u(Qa).tamanho != null ? m(u(Qa).tamanho) : null; },
mepLargura: function (Qa) { return e(u(Qa).largura) ? u(Qa).largura : null; },
mepAltura: function (Qa) { return e(u(Qa).altura) ? u(Qa).altura : null; },
mepAngulo: function (Qa) { return e(u(Qa).angulo) ? u(Qa).angulo : null; },
mepFaceAFace: function (Qa) { return e(u(Qa).faceAFace) ? u(Qa).faceAFace : null; },
mepSistema: function (Qa) { return m(u(Qa).sistemaNome) || null; },
mepAbrev: function (Qa) { return m(u(Qa).sistemaAbrev) || null; },
mepNomeSistema: function (Qa) { return m(u(Qa).nomeSistema) || null; },
mepCodigoSistema: function (Qa) { return m(u(Qa).codigoSistema) || null; },
mepMaterial: function (Qa) { return m(u(Qa).material) || null; },
mepSegmento: function (Qa) { return m(u(Qa).segmento) || null; },
mepAplicacao: function (Qa) { return m(u(Qa).aplicacao) || null; },
mepTipoConexao: function (Qa) { return m(u(Qa).tipoConexao) || null; },
mepVariante: function (Qa) { return m(u(Qa).variante) || null; },
mepTrechos: function (Qa) { return m(u(Qa).ramos || u(Qa).trechos) || null; },
mepCodigo: function (Qa) { var Ra = u(Qa); return Ra.codigo ? m(Ra.codigo) : (Ra.situacao === "pendente" ? "pendente" : null); },
mepTipoSistema: function (Qa) { return m(u(Qa).sistemaNome) || null; },
mepCodigoFam: function (Qa) {
var Ra = b("BimInst", "./biminst.js"); if (!Ra || !Ra.familiaMep || !Qa.av) return null;
var Sa = Ra.familiaMep(Qa.av, Qa.el); if (!Sa) return null;
var Ta = Ra.sinapiDe(Sa); return Ta.status === "ok" ? Ta.codigo : "pendente";
},
mepItemFam: function (Qa) {
var Ra = b("BimInst", "./biminst.js"); if (!Ra || !Ra.familiaMep || !Qa.av) return null;
var Sa = Ra.familiaMep(Qa.av, Qa.el); return Sa ? Ra.rotuloItem(Sa) : null;
},
marca: function (Qa) { var Ra = u(Qa); return Ra.marca && !Qa.marcaDaPlanta ? m(Ra.marca) : (Qa.marcaAuto || null); },
marcaTipo: function (Qa) { var Ra = Qa.tipo && Qa.tipo.valores; return Ra && Ra.marcaTipo ? m(Ra.marcaTipo) : (Qa.marcaTipoAuto || null); },
tipoNome: function (Qa) { return Qa.tipoNome || null; },
tipoId: function (Qa) { return Qa.tipoId || null; },
categoriaNome: function (Qa) { return Qa.reg ? Qa.reg.nome : null; },
familiaNome: function (Qa) { return Qa.familiaNome || null; },
familiaETipo: function (Qa) { return (Qa.familiaNome || "") + ": " + (Qa.tipoNome || ""); },
ifcEntidade: function (Qa) { return Qa.reg ? Qa.reg.ifc : null; },
ifcExporta: function () { return "Por tipo"; },
ifcGuid: function (Qa) { return Qa.ifcGuid || null; },
hospedeiro: function (Qa) { var Ra = u(Qa); return Ra.host && Ra.host.id != null ? String(Ra.host.id) : null; },
nivelNome: A,
paredeComprimento: function (Qa) { return h(Qa, d(u(Qa).comprimento, 0)); },
paredeComprimentoLiq: function (Qa) { return v(Qa).comprimento != null ? v(Qa).comprimento : null; },
paredeArea: function (Qa) { return v(Qa).area != null ? v(Qa).area : null; },
paredeVolume: function (Qa) { return v(Qa).volume != null ? v(Qa).volume : null; },
paredeAreaFora: function (Qa) { return v(Qa).areaFora != null ? h(Qa, v(Qa).areaFora + (Qa.virada ? Qa.virada.fora : 0)) : null; },
paredeAreaDentro: function (Qa) { return v(Qa).areaDentro != null ? h(Qa, v(Qa).areaDentro + (Qa.virada ? Qa.virada.dentro : 0)) : null; },
paredeLinhaLoc: function (Qa) { var Ra = u(Qa).linhaLoc, Sa = Qa.linhasLoc || []; for (var Ta = 0; Ta < Sa.length; Ta++) if (Sa[Ta].v === (Ra || 0)) return Sa[Ta].nome; return "Linha central da parede"; },
paredeWfEspac: function (Qa) { var Ra = Qa.tipo && Qa.tipo.valores, Sa = u(Qa).tipoParede && u(Qa).tipoParede.wf; if (Ra && Ra.wfEspac != null && Ra.wfEspac !== "") return m(Ra.wfEspac); return Sa ? String(Sa.espac) : null; },
paredeWfPregoBorda: function (Qa) { var Ra = Qa.tipo && Qa.tipo.valores, Sa = u(Qa).tipoParede && u(Qa).tipoParede.wf; if (Ra && Ra.wfPregoBorda != null && Ra.wfPregoBorda !== "") return m(Ra.wfPregoBorda); return Sa ? String(Sa.espOsbBorda != null ? Sa.espOsbBorda : 150) : null; },
paredeWfOsb: function (Qa) { var Ra = Qa.tipo && Qa.tipo.valores, Sa = u(Qa).tipoParede && u(Qa).tipoParede.wf; if (Ra && Ra.wfOsbE != null && Ra.wfOsbE !== "") return m(Ra.wfOsbE); return Sa ? String(Sa.osbE).replace(".", ",") : null; },
paredeWfCanto: function (Qa) { var Ra = Qa.tipo && Qa.tipo.valores, Sa = u(Qa).tipoParede && u(Qa).tipoParede.wf, Ta = Ra && Ra.wfCanto ? Ra.wfCanto : (Sa ? Sa.canto : null); return Ta ? (Ta === "bloco" ? "Bloco" : "3 montantes") : null; },
paredeVirarExt: function (Qa) { var Ra = Qa.tipo && Qa.tipo.valores, Sa = u(Qa).virar; if (Ra && Ra.virarExtremidades) return m(Ra.virarExtremidades); return Sa && Sa.ext ? (Sa.ext === "fora" ? "Exterior" : "Interior") : "Nenhum"; },
paredeVirarIns: function (Qa) { var Ra = Qa.tipo && Qa.tipo.valores, Sa = u(Qa).virar; if (Ra && Ra.virarInsercoes) return m(Ra.virarInsercoes); return Sa && Sa.ins ? ({ fora: "Exterior", dentro: "Interior", ambos: "Ambos" })[Sa.ins] || "Não virar" : "Não virar"; },
paredeAreaVirada: function (Qa) { var Ra = Qa.virada; return Ra && (Ra.fora + Ra.dentro) > 0 ? h(Qa, Ra.fora + Ra.dentro) : null; },
uniaoGeo: function (Qa) {
var Ra = l(u(Qa).uniaoGeo), Sa = l(u(Qa).avisosUniao);
if (!Ra.length && !Sa.length) return null;
return Ra.map(function (Ta) { return (Ta.corta ? "corta " : "cortada por ") + m(Ta.com) + " (" + String(f(Ta.volume)).replace(".", ",") + " m³)"; }).concat(Sa).join("; ");
},
areaPintada: function (Qa) { return j(Qa, false); },
pinturaTexto: function (Qa) { return k(Qa, false); },
areaRevestida: function (Qa) { return j(Qa, true); },
revestTexto: function (Qa) { return k(Qa, true); },
paredeAreaVaos: function (Qa) { return h(Qa, d(Qa.areaVaos, 0)); },
grauteAtivo: function (Qa) { return !!(u(Qa).graute && u(Qa).graute.ativo); },
grauteFamilia: function (Qa) { return x(Qa) ? y(Qa).familia : null; },
grauteEspacamento: function (Qa) { return x(Qa) ? y(Qa).espacamento : null; },
grauteBitola: function (Qa) { var Ra = d(y(Qa).bitola, 0); return x(Qa) && Ra > 0 ? Ra.toFixed(1).replace(".", ",") + " mm" : null; },
grauteBarras: function (Qa) { return x(Qa) ? y(Qa).barras : null; },
grauteFgk: function (Qa) { var Ra = y(Qa).fgk; return x(Qa) && Ra != null ? Ra + " MPa" : null; },
grauteTranspasse: function (Qa) { var Ra = y(Qa).transpasse; return x(Qa) && Ra != null ? Ra : null; },
grauteAreaFuro: function (Qa) { var Ra = y(Qa).areaFuro; return x(Qa) && Ra != null ? Ra : null; },
grautePontos: function (Qa) { return Qa.graute ? Qa.graute.n : null; },
grauteVolume: function (Qa) { return Qa.graute ? h(Qa, Qa.graute.volumeExato || 0) : null; },
grauteAcoComprimento: function (Qa) { return Qa.graute ? h(Qa, Qa.graute.acoComprimentoExato || 0) : null; },
grauteAcoPeso: function (Qa) { return Qa.graute ? h(Qa, Qa.graute.acoKgExato || 0) : null; },
grauteConferir: function (Qa) {
if (!Qa.graute) return null;
var Ra = y(Qa).origem || {}, Sa = [];
["espacamento", "transpasse", "areaFuro"].forEach(function (Ta) { if (Ra[Ta] && Ra[Ta] !== "projeto") Sa.push(Ta === "espacamento" ? "espaçamento (padrão)" : Ta === "transpasse" ? "transpasse (" + Ra[Ta] + ")" : "área do furo (" + Ra[Ta] + ")"); });
return (Sa.length ? "Conferir na NBR 16868-1 e no projeto: " + Sa.join("; ") : "Valores informados pelo projeto") + (Qa.graute.avisos && Qa.graute.avisos.length ? ". " + Qa.graute.avisos.join("; ") : "");
},
paredeAreaBruta: function (Qa) { return v(Qa).areaBruta != null ? v(Qa).areaBruta : null; },
paredeAreaForma: function (Qa) { return v(Qa).areaForma != null ? v(Qa).areaForma : null; },
paredeDeslocBase: function (Qa) { return J(Qa, F(Qa)); },
paredeRestricaoSuperior: function (Qa) { return Qa.nivelSup ? m(Qa.nivelSup.nome) : "Não conectada"; },
paredeDeslocSuperior: function (Qa) { var Ra = u(Qa); return e(Ra.deslocSuperior) ? Ra.deslocSuperior : 0; },
paredeTopoAnexado: function (Qa) { return !!u(Qa).anexarTopo; },
pecaDelimita: function (Qa) { return u(Qa).delimitaAmbiente !== false; },
falso: function () { return false; },
verdadeiro: function () { return true; },
paredeLargura: function (Qa) { return f(d(u(Qa).espessura, 0)); },
paredeEstrutura: function (Qa) {
var Ra = u(Qa).tipoParede;
if (!Ra || !l(Ra.camadas).length) return "Núcleo " + P(d(u(Qa).espessura, 0)) + " mm";
return l(Ra.camadas).map(function (Sa) { return m(Sa.rotulo) + " " + P(d(Sa.e, 0)) + " mm"; }).join(" + ");
},
paredeMaterialNucleo: function (Qa) {
var Ra = u(Qa).tipoParede, Sa = Ra && l(Ra.camadas).filter(function (Ta) { return Ta.face === "nucleo"; })[0];
return Sa && Sa.material ? m(Sa.material) : "<Por categoria>";
},
paredeCamadas: function (Qa) {
return l(Qa.camadas).map(function (Ra) { return m(Ra.rotulo) + " (" + Ra.face + "): " + String(f(Ra.area)).replace(".", ",") + " m²"; }).join("; ") || null;
},
lajeArea: function (Qa) { return v(Qa).area != null ? v(Qa).area : null; },
lajeVolume: function (Qa) { return v(Qa).volume != null ? v(Qa).volume : null; },
lajePerimetro: function (Qa) { return v(Qa).comprimento != null ? v(Qa).comprimento : null; },
lajeEspessura: function (Qa) { return f(d(u(Qa).altura, 0)); },
lajeTopo: function (Qa) { return f(I(Qa)); },
lajeFundo: function (Qa) { return f(I(Qa) - d(u(Qa).altura, 0)); },
lajeDeslocNivel: function (Qa) { return J(Qa, I(Qa)); },
lajeTipoPiso: function (Qa) { var Ra = u(Qa).tipoPiso; return Ra === "contrapiso" ? "Contrapiso sobre solo" : Ra === "radier" ? "Radier" : Ra === "laje" ? "Laje estrutural" : "Automático"; },
lajeEstrutura: function (Qa) { return "Laje maciça " + P(d(u(Qa).altura, 0)) + " mm"; },
lajeAreaFuros: function (Qa) { var Ra = u(Qa), Sa = !Qa.regua && Ra._exato; return Ra.areaFuros != null ? (Sa && e(Sa.areaFuros) ? Sa.areaFuros : h(Qa, d(Ra.areaFuros, 0))) : 0; },
lajeAreaForma: function (Qa) { return v(Qa).areaForma != null ? v(Qa).areaForma : null; },
concretoArmado: function () { return "Concreto armado"; },
forroArea: function (Qa) { return v(Qa).area != null ? v(Qa).area : null; },
forroAreaBruta: function (Qa) { return v(Qa).areaBruta != null ? v(Qa).areaBruta : null; },
forroPerimetro: function (Qa) { return v(Qa).comprimento != null ? v(Qa).comprimento : null; },
forroVolume: function (Qa) { return v(Qa).volume != null ? v(Qa).volume : null; },
forroAreaFuros: function (Qa) { return e(u(Qa).areaFuros) ? u(Qa).areaFuros : null; },
forroDeslocNivel: function (Qa) { return e(u(Qa).deslocNivelEf) ? u(Qa).deslocNivelEf : null; },
forroCota: function (Qa) { return e(u(Qa).cota) ? f(u(Qa).cota) : null; },
forroInclinacao: function (Qa) { return e(u(Qa).inclinacao) ? u(Qa).inclinacao : 0; },
forroDirInclinacao: function (Qa) { return e(u(Qa).dirInclinacao) ? u(Qa).dirInclinacao : 0; },
forroModo: function (Qa) { return u(Qa).modo === "automatico" ? "Automático (pelas paredes)" : "Desenhado (contorno)"; },
forroEspessura: function (Qa) { var Ra = u(Qa).tipoForro; return Ra && e(Ra.espessura) ? Ra.espessura : null; },
rodapeAltura: function (Qa) { return e(u(Qa).altura) ? u(Qa).altura : null; },
rodapeEspessura: function (Qa) { return e(u(Qa).espessura) ? u(Qa).espessura : null; },
rodapeEmbutido: function (Qa) { return !!u(Qa).embutido; },
rodapeFace: function (Qa) { var Ra = u(Qa).conjuntoFace; return Ra === "ambas" ? "Ambas" : (Ra === "fora" ? "Fora" : "Dentro"); },
rodapeMaterial: function (Qa) { var Ra = u(Qa); return Ra.conjuntoMaterial && Ra.conjuntoMaterial !== "piso" ? m(Ra.conjuntoMaterial) : "Igual ao piso"; },
rodapeMaterialEfetivo: function (Qa) { var Ra = m(u(Qa).material); return Ra || "<Sem piso nomeado: neutro>"; },
rodapeArea: function (Qa) { return v(Qa).area != null ? v(Qa).area : null; },
rodapeVolume: function (Qa) { return v(Qa).volume != null ? v(Qa).volume : null; },
rodapeComprimento: function (Qa) { return e(u(Qa).comprimento) ? u(Qa).comprimento : null; },
rodapeFaceDaParede: function (Qa) { return u(Qa).face === "fora" ? "Fora" : "Dentro"; },
rodapeParede: function (Qa) { return m(u(Qa).paredeId); },
rodapeAmbiente: function (Qa) { return u(Qa).ambienteId != null ? m(u(Qa).ambienteId) : "—"; },
forroEstrutura: function (Qa) {
var Ra = u(Qa).tipoForro;
return Ra ? l(Ra.camadas).map(function (Sa) { return m(Sa.rotulo) + " " + P(d(Sa.e, 0)) + " mm"; }).join(" + ") : null;
},
forroMaterial: function (Qa) { var Ra = u(Qa).tipoForro, Sa = Ra && l(Ra.camadas)[0]; return Sa && Sa.material ? m(Sa.material) : "<Por categoria>"; },
teDesloc: function (Qa) { return e(u(Qa).deslocBaseEf) ? u(Qa).deslocBaseEf : 0; },
teBeiral: function (Qa) { return u(Qa).modo === "extrusao" ? null : (e(u(Qa).beiralEf) ? u(Qa).beiralEf : d(u(Qa).beiral, 0)); },
teModo: function (Qa) { return u(Qa).modo === "extrusao" ? "Por extrusão" : "Por perímetro"; },
teCorte: function () { return "Corte em prumo"; },
teInclinacao: function (Qa) { return u(Qa).modo === "extrusao" ? null : d(u(Qa).inclinacao, 30); },
teInclinacoes: function (Qa) {
var Ra = u(Qa); if (Ra.modo === "extrusao") return null;
return l(Ra.contorno).map(function (Sa) { return Sa && Sa.d === false ? "-" : String(e(Number(Sa && Sa.i)) && Sa.i !== null ? Number(Sa.i) : d(Ra.inclinacao, 30)).replace(".", ","); }).join(";") || null;
},
teArea: function (Qa) { return v(Qa).area != null ? v(Qa).area : null; },
teProjecao: function (Qa) { return v(Qa).areaProjecao != null ? v(Qa).areaProjecao : null; },
teVolume: function (Qa) { return v(Qa).volume != null ? v(Qa).volume : null; },
teAcoKgConj: function (Qa) { return u(Qa).conjunto && v(Qa).acoKg != null ? v(Qa).acoKg : null; },
teContraventoKg: function (Qa) { return u(Qa).conjunto && v(Qa).contraventoKg != null ? v(Qa).contraventoKg : null; },
teCalcoKg: function (Qa) { return u(Qa).conjunto && v(Qa).calcoKg != null ? v(Qa).calcoKg : null; },
teContrarrufoM: function (Qa) { return u(Qa).conjunto && v(Qa).contrarrufoM != null ? v(Qa).contrarrufoM : null; },
teCumeeira: function (Qa) { return v(Qa).comprimento != null ? v(Qa).comprimento : null; },
teEspigao: function (Qa) { return v(Qa).espigao != null ? v(Qa).espigao : null; },
teRincao: function (Qa) { return v(Qa).rincao != null ? v(Qa).rincao : null; },
teBeiralComp: function (Qa) { return v(Qa).beiral != null ? v(Qa).beiral : null; },
teEmpena: function (Qa) { return v(Qa).empena != null ? v(Qa).empena : null; },
teAguas: function (Qa) { return e(u(Qa).nAguas) ? u(Qa).nAguas : null; },
teCotaCumeeira: function (Qa) { return e(u(Qa).cotaCumeeira) ? u(Qa).cotaCumeeira : null; },
teCotaApoio: function (Qa) { return e(u(Qa).cotaApoio) ? u(Qa).cotaApoio : null; },
teUnir: function (Qa) { return u(Qa).unir != null ? m(u(Qa).unir) : null; },
teSeguir: function (Qa) { var Ra = u(Qa); if (Ra.modo === "extrusao") return null; return l(Ra.contorno).some(function (Sa) { return Sa && Sa.pr != null && Sa.pr !== ""; }) ? "Sim" : "Não"; },
pcSeguir: function (Qa) { var Ra = u(Qa); if (Ra.modo === "automatico" || l(Ra.contorno).length < 3 || l(Ra.contorno).some(function (Sa) { return Sa && Sa.m; })) return null; return l(Ra.contorno).some(function (Sa) { return Sa && Sa.pr != null && Sa.pr !== ""; }) ? "Sim" : "Não"; },
pcSeguirN: function (Qa) { var Ra = u(Qa); if (Ra.modo === "automatico" || l(Ra.contorno).length < 3 || l(Ra.contorno).some(function (Ta) { return Ta && Ta.m; })) return null; var Sa = l(Ra.contorno).filter(function (Ta) { return Ta && Ta.pr != null && Ta.pr !== ""; }).length; return Sa + " de " + l(Ra.contorno).length + " arestas seguem paredes"; },
imaSeguir: function (Qa) { var Ra = c(); var Sa = u(Qa); if (!Ra || !Ra.tipoDe || !Ra.tipoDe(Sa)) return null; return Ra.temIma(Sa) ? "Sim" : "Não"; },
imaSeguirN: function (Qa) { var Ra = c(); var Sa = u(Qa); if (!Ra || !Ra.tipoDe || !Ra.tipoDe(Sa)) return null; var Ta = Ra.resumo(Sa); return Ta.ligadas + " de " + Ta.total + (Ra.tipoDe(Sa) === "pilar" ? " paredes do canto" : " pontas") + " seguem paredes"; },
teSeguirN: function (Qa) { var Ra = u(Qa); if (Ra.modo === "extrusao") return null; var Sa = l(Ra.contorno).filter(function (Ta) { return Ta && Ta.pr != null && Ta.pr !== ""; }).length; return Sa + " de " + l(Ra.contorno).length + " arestas seguem paredes"; },
teModelo: function (Qa) { var Ra = u(Qa).pacote; return Ra && Ra.rotulo ? m(Ra.rotulo) : (u(Qa).modelo ? m(u(Qa).modelo) : "sem estrutura (só o telhado)"); },
teAvisosModelo: function (Qa) { var Ra = u(Qa).pacote; return Ra && l(Ra.avisos).length ? l(Ra.avisos).join(" | ") : null; },
teAreaRemovida: function (Qa) { return e(u(Qa).areaRemovidaUniao) ? u(Qa).areaRemovidaUniao : null; },
teEspessura: function (Qa) { var Ra = u(Qa).tipoTelhado; return Ra && e(Ra.espessura) ? Ra.espessura : null; },
teEstrutura: function (Qa) { var Ra = u(Qa).tipoTelhado; return Ra ? l(Ra.camadas).map(function (Sa) { return m(Sa.rotulo) + " " + P(d(Sa.e, 0)) + " mm"; }).join(" + ") : null; },
teMaterial: function (Qa) { var Ra = u(Qa).tipoTelhado, Sa = Ra && l(Ra.camadas)[0]; return Sa && Sa.material ? m(Sa.material) : "<Por categoria>"; },
plMaterial: function (Qa) { var Ra = u(Qa), Sa = l(Ra.camadas).filter(function (Ta) { return Ta && Ta.face === "nucleo"; })[0] || l(Ra.camadas)[0]; return Sa && Sa.material ? m(Sa.material) : (Ra.herdar ? "Da parede de baixo" : "Alvenaria"); },
plEspessura: function (Qa) { return u(Qa).espessuraEf != null ? u(Qa).espessuraEf : null; },
plAltura: function (Qa) { var Ra = u(Qa); return e(Ra.topo) && e(Ra.base) ? Ra.topo - Ra.base : null; },
plBase: function (Qa) { return u(Qa).base != null ? u(Qa).base : null; },
plTopo: function (Qa) { return u(Qa).topo != null ? u(Qa).topo : null; },
plComprimento: function (Qa) { return u(Qa).comprimento != null ? u(Qa).comprimento : null; },
plArea: function (Qa) { return u(Qa).area != null ? u(Qa).area : null; },
plVolume: function (Qa) { return u(Qa).volume != null ? u(Qa).volume : null; },
plTelhado: function (Qa) { return u(Qa).telhado != null ? m(u(Qa).telhado) : null; },
boTipo: function (Qa) { var Ra = { calha: "Calha", rufo: "Rufo", testeira: "Testeira", intradorso: "Intradorso (forro do beiral)" }; return Ra[u(Qa).tipoBorda] || null; },
boTelhado: function (Qa) { return u(Qa).telhado != null ? m(u(Qa).telhado) : null; },
boArestas: function (Qa) { return l(u(Qa).arestas).map(function (Ra) { return String(Number(Ra) + 1); }).join(", ") || null; },
boComprimento: function (Qa) { return v(Qa).comprimento != null ? v(Qa).comprimento : null; },
boArea: function (Qa) { return v(Qa).area != null ? v(Qa).area : null; },
boLargura: function (Qa) { return e(u(Qa).larguraEf) ? u(Qa).larguraEf : null; },
boAltura: function (Qa) { return e(u(Qa).alturaEf) ? u(Qa).alturaEf : null; },
fuTipo: function (Qa) { return u(Qa).rotuloTipo || null; },
fuDesloc: function (Qa) { return d(u(Qa).deslocTopo, 0); },
fuTopo: function (Qa) { return e(u(Qa).cotaTopo) ? u(Qa).cotaTopo : null; },
fuFundo: function (Qa) { return e(u(Qa).cotaFundo) ? u(Qa).cotaFundo : null; },
fuLargura: function (Qa) { return e(Number(u(Qa).largura)) ? Number(u(Qa).largura) : null; },
fuComprimento: function (Qa) { return e(Number(u(Qa).comprimento)) ? Number(u(Qa).comprimento) : null; },
fuAltura: function (Qa) { return e(Number(u(Qa).altura)) ? Number(u(Qa).altura) : null; },
fuAlturaBase: function (Qa) { return u(Qa).chanfrada ? u(Qa).alturaBaseEf : null; },
fuLarguraTopo: function (Qa) { return u(Qa).chanfrada ? u(Qa).larguraTopoEf : null; },
fuComprimentoTopo: function (Qa) { return u(Qa).chanfrada ? u(Qa).comprimentoTopoEf : null; },
fuNEstacas: function (Qa) { return e(u(Qa).nEstacasEf) ? u(Qa).nEstacasEf : null; },
fuDiametro: function (Qa) { return e(u(Qa).diametroEf) ? u(Qa).diametroEf : null; },
fuCompEstaca: function (Qa) { return e(u(Qa).comprimentoEstacaEf) ? u(Qa).comprimentoEstacaEf : null; },
fuEspacamento: function (Qa) { return e(u(Qa).espacamentoEf) ? u(Qa).espacamentoEf : null; },
fuVolume: function (Qa) { return v(Qa).volume != null ? v(Qa).volume : null; },
fuForma: function (Qa) { return v(Qa).areaForma != null ? v(Qa).areaForma : null; },
fuAreaBase: function (Qa) { return v(Qa).area != null ? v(Qa).area : null; },
fuComprimentoPeca: function (Qa) { return v(Qa).comprimento != null && v(Qa).comprimento > 0 ? v(Qa).comprimento : null; },
fuEscavacao: function (Qa) { return v(Qa).escavacao != null ? v(Qa).escavacao : null; },
fuReaterro: function (Qa) { return v(Qa).reaterro != null ? v(Qa).reaterro : null; },
fuLastro: function (Qa) { return v(Qa).lastro != null ? v(Qa).lastro : null; },
fuLastroArea: function (Qa) { return v(Qa).lastroArea != null ? v(Qa).lastroArea : null; },
fuAco: function (Qa) { return v(Qa).aco != null ? v(Qa).aco : null; },
fuEstacas: function (Qa) { return v(Qa).estacas != null ? v(Qa).estacas : (u(Qa).tipoFundacao === "estaca" && v(Qa).comprimento != null ? v(Qa).comprimento : null); },
fuVolEstacas: function (Qa) { return v(Qa).volumeEstacas != null ? v(Qa).volumeEstacas : null; },
fuAcoEstacas: function (Qa) { return v(Qa).acoEstacas != null ? v(Qa).acoEstacas : null; },
fuProfEsc: function (Qa) { return e(u(Qa).profundidadeEscavacao) ? u(Qa).profundidadeEscavacao : null; },
fuTaxa: function (Qa) { return e(Number(u(Qa).taxaAco)) && u(Qa).taxaAco !== null ? Number(u(Qa).taxaAco) : null; },
fuTaxaEstaca: function (Qa) { return e(Number(u(Qa).taxaAcoEstaca)) && u(Qa).taxaAcoEstaca !== null ? Number(u(Qa).taxaAcoEstaca) : null; },
fuLastroEsp: function (Qa) { return e(u(Qa).lastroEf) ? u(Qa).lastroEf : null; },
fuFolga: function (Qa) { return e(u(Qa).folgaEf) ? u(Qa).folgaEf : 0; },
fuTerreno: function (Qa) { return d(u(Qa).terreno, 0); },
fuMaterial: function () { return "Concreto armado"; },
materialRotulo: function (Qa) { var Ra = Qa.materiais || {}, Sa = u(Qa).material || "concreto"; return Ra[Sa] ? Ra[Sa].rotulo : Sa; },
pilarComprimento: function (Qa) { return v(Qa).comprimento != null ? v(Qa).comprimento : null; },
pecaVolume: function (Qa) { return v(Qa).volume != null ? v(Qa).volume : null; },
pilarDeslocBase: function (Qa) { return J(Qa, G(Qa)); },
pilarNivelSup: function (Qa) { return Qa.nivelSup ? m(Qa.nivelSup.nome) : null; },
pilarDeslocSup: function (Qa) {
if (!Qa.nivelSup) return null;
var Ra = u(Qa); return e(Ra.deslocSuperior) ? Ra.deslocSuperior : f(G(Qa) + d(Ra.altura, 0) - d(Qa.nivelSup.elevacao, 0));
},
acoPeso: function (Qa) {
if (!B(Qa)) { var Ra = C(Qa); return Ra && Ra.pesoNominalKg != null ? h(Qa, Ra.pesoNominalKg) : null; }
var Sa = D(Qa, "A") != null ? D(Qa, "A") * 1e-6 : d(u(Qa).secaoArea, 0), Ta = Qa.materiais && Qa.materiais.aco ? d(Qa.materiais.aco.rho, 7850) : 7850;
var Ua = u(Qa).tipo === "pilar" ? d(u(Qa).comprimentoPilar, 0) : d(u(Qa).comprimentoViga, 0);
return h(Qa, Sa * Ua * Ta);
},
acoPesoExato: function (Qa) { if (B(Qa)) return v(Qa).massa != null ? v(Qa).massa : null; var Ra = C(Qa); return Ra && Ra.pesoKg != null ? Ra.pesoKg : null; },
acoAreaPintura: function (Qa) { if (B(Qa)) return v(Qa).areaForma != null ? v(Qa).areaForma : null; var Ra = C(Qa); return Ra && Ra.areaPintura != null ? Ra.areaPintura : null; },
cfPeso: function (Qa) { var Ra = C(Qa); return Ra && Ra.pesoKg != null ? h(Qa, Ra.pesoKg) : null; },
cfPesoKN: function (Qa) { var Ra = C(Qa); return Ra && Ra.pesoKN != null ? Ra.pesoKN : null; },
cfPesoT: function (Qa) { var Ra = C(Qa); return Ra && Ra.pesoT != null ? Ra.pesoT : null; },
cfGama: function (Qa) { var Ra = C(Qa); return Ra ? Ra.gama.kNm3 : null; },
cfGamaFonte: function (Qa) { var Ra = C(Qa); return Ra ? Ra.gama.origem + " — " + Ra.gama.ref : null; },
cfGamaTipo: function (Qa) { var Ra = C(Qa), Sa = Qa.tipo && Qa.tipo.valores; return Ra && Sa && e(Number(Sa.pesoEsp)) && Number(Sa.pesoEsp) > 0 ? Number(Sa.pesoEsp) : null; },
cfAreaPintura: function (Qa) { var Ra = C(Qa); return Ra && Ra.areaPintura != null ? Ra.areaPintura : null; },
cfBasePintura: function (Qa) { var Ra = C(Qa); return Ra ? Ra.basePintura : null; },
cfAcoKg: function (Qa) { var Ra = C(Qa); return Ra && Ra.aco ? Ra.aco.kg : null; },
cfAcoOrigem: function (Qa) { var Ra = C(Qa); return Ra && Ra.aco ? Ra.aco.texto : null; },
cfTaxa: function (Qa) { var Ra = C(Qa); return Ra && Ra.aco ? Ra.aco.taxa : null; },
cfPesoTotal: function (Qa) { var Ra = C(Qa); return Ra && Ra.totalKg != null ? Ra.totalKg : null; },
concretoAreaForma: function (Qa) { return !B(Qa) && u(Qa).material !== "madeira" && v(Qa).areaForma != null ? v(Qa).areaForma : null; },
madeiraAreaSuperficie: function (Qa) { return u(Qa).material === "madeira" && v(Qa).areaForma != null ? v(Qa).areaForma : null; },
secaoForma: function (Qa) { var Ra = Qa.perfis || {}, Sa = u(Qa).perfil && u(Qa).perfil.forma; return Sa && Ra[Sa] ? Ra[Sa].rotulo : null; },
secaoAltura: function (Qa) { return Qa.sec && Qa.sec.ok ? g(Qa.sec.alt) : null; },
secaoLargura: function (Qa) { return Qa.sec && Qa.sec.ok ? g(Qa.sec.larg) : null; },
secaoAlma: function (Qa) { return E(Qa, "tw"); },
secaoMesa: function (Qa) { return E(Qa, "tf"); },
secaoRaio: function (Qa) { return E(Qa, "r"); },
secaoArea: function (Qa) { var Ra = D(Qa, "A"); if (Ra != null) return f(Ra / 100); return Qa.sec && Qa.sec.ok ? f(Qa.sec.area * 1e4) : null; },
secaoPerimetro: function (Qa) { var Ra = D(Qa, "per"); if (Ra != null) return Ra; return Qa.sec && Qa.sec.ok ? f(Qa.sec.perimetro) : null; },
secaoPesoNominal: function (Qa) { return D(Qa, "massa"); },
secaoIx: function (Qa) { var Ra = D(Qa, "Ix"); return Ra != null ? f(Ra / 1e4) : null; },
secaoIy: function (Qa) { var Ra = D(Qa, "Iy"); return Ra != null ? f(Ra / 1e4) : null; },
secaoWx: function (Qa) { var Ra = D(Qa, "Wx"); return Ra != null ? f(Ra / 1e3) : null; },
secaoWy: function (Qa) { var Ra = D(Qa, "Wy"); return Ra != null ? f(Ra / 1e3) : null; },
secaoZx: function (Qa) { var Ra = D(Qa, "Zx"); return Ra != null ? f(Ra / 1e3) : null; },
secaoZy: function (Qa) { var Ra = D(Qa, "Zy"); return Ra != null ? f(Ra / 1e3) : null; },
secaoJ: function (Qa) { var Ra = D(Qa, "J"); return Ra != null ? f(Ra / 1e4) : null; },
secaoCw: function (Qa) { var Ra = D(Qa, "Cw"); return Ra != null ? f(Ra / 1e6) : null; },
secaoCentroH: function (Qa) {
var Ra = u(Qa).perfil && u(Qa).perfil.forma; if (!(Qa.sec && Qa.sec.ok)) return null;
if (Ra === "U") { var Sa = D(Qa, "xc"); return Sa != null ? g(Sa / 1000) : null; }
return Ra === "L" ? null : g(Qa.sec.larg / 2);
},
secaoCentroV: function (Qa) { var Ra = u(Qa).perfil && u(Qa).perfil.forma; return Qa.sec && Qa.sec.ok && Ra !== "L" ? g(Qa.sec.alt / 2) : null; },
secaoChave: function (Qa) { var Ra = u(Qa).perfil; return Ra && Ra.cat ? m(Ra.cat) : null; },
vigaCorte: function (Qa) { return v(Qa).comprimento != null ? v(Qa).comprimento : null; },
vigaSistema: function (Qa) { return f(d(u(Qa).comprimento, 0)); },
vigaTopo: function (Qa) { return f(H(Qa)); },
vigaFundo: function (Qa) { return f(H(Qa) - d(u(Qa).altura, 0)); },
vigaDeslocNivel: function (Qa) { return J(Qa, H(Qa)); },
vigaElevNivel: function (Qa) { return Qa.nivel ? f(z(Qa)) : null; },
vigaPlano: function (Qa) { return Qa.nivel ? "Nível : " + m(Qa.nivel.nome) : null; },
vigaJustZ: function () { return "Topo"; },
escadaDesnivel: function (Qa) { return e(Number(L(Qa).desnivel)) ? Number(L(Qa).desnivel) : null; },
escadaDeslocBase: function (Qa) { return J(Qa, d(L(Qa).base, 0)); },
escadaNivelSup: function (Qa) { return Qa.nivelSup ? m(Qa.nivelSup.nome) : null; },
escadaNDesejado: function (Qa) { var Ra = L(Qa).n; return e(Number(Ra)) && Ra != null ? Math.round(Number(Ra)) : (e(K(Qa).n) ? K(Qa).n : null); },
escadaN: function (Qa) { return e(K(Qa).n) ? K(Qa).n : null; },
escadaE: function (Qa) { return e(K(Qa).e) ? g(K(Qa).e) : null; },
escadaP: function (Qa) { return e(K(Qa).p) ? g(K(Qa).p) : null; },
escadaEmax: function (Qa) { return e(K(Qa).emax) ? K(Qa).emax : null; },
escadaPmin: function (Qa) { return e(K(Qa).pmin) ? K(Qa).pmin : null; },
escadaLarguraMin: function (Qa) { return e(K(Qa).larguraMin) ? K(Qa).larguraMin : null; },
escadaRegra: function () { return "Espelho e piso pelo tipo (Blondel 63 a 64 cm é aviso)"; },
escadaTrecho: function () { return "Lance monolítico (laje dentada)"; },
escadaPatamarTipo: function () { return "Patamar de laje maciça"; },
escadaVolume: function (Qa) { return v(Qa).volume != null ? v(Qa).volume : null; },
escadaAreaPiso: function (Qa) { return v(Qa).area != null ? v(Qa).area : null; },
escadaAreaEspelho: function (Qa) { return v(Qa).areaEspelho != null ? v(Qa).areaEspelho : null; },
escadaAreaForma: function (Qa) { return v(Qa).areaForma != null ? v(Qa).areaForma : null; },
escadaPercurso: function (Qa) { return v(Qa).comprimento != null ? v(Qa).comprimento : null; },
escadaPisos: function (Qa) { return v(Qa).pisos != null ? v(Qa).pisos : null; },
escadaLargura: function (Qa) { return e(Number(L(Qa).largura)) ? Number(L(Qa).largura) : null; },
lanceLargura: function (Qa) { return Qa.sub ? d(Qa.sub.largura, 0) : null; },
lanceK: function (Qa) { return Qa.sub ? Qa.sub.k : null; },
lancePisos: function (Qa) { return Qa.sub ? Math.max(0, Qa.sub.k - 1) : null; },
lanceBaseRel: function (Qa) { return Qa.sub ? g(d(Qa.sub.y, 0) - d(L(Qa).base, 0)) : null; },
lanceTopoRel: function (Qa) { return Qa.sub ? g(d(Qa.sub.y, 0) - d(L(Qa).base, 0) + Qa.sub.k * d(K(Qa).e, 0)) : null; },
lanceAltura: function (Qa) { return Qa.sub ? g(Qa.sub.k * d(K(Qa).e, 0)) : null; },
lanceLocalizacao: function () { return "Lance: Centro"; },
lanceVolume: function (Qa) { return Qa.sub ? d(Qa.sub.area, 0) * d(Qa.sub.largura, 0) : null; },
patamarEspessura: function (Qa) { return Qa.sub ? g(d(Qa.sub.y1, 0) - d(Qa.sub.y0, 0)) : null; },
patamarAltura: function (Qa) { return Qa.sub ? g(d(Qa.sub.y1, 0) - d(L(Qa).base, 0)) : null; },
patamarArea: function (Qa) { return Qa.sub && e(Qa.subArea) ? h(Qa, Qa.subArea) : null; },
patamarVolume: function (Qa) { return Qa.sub && e(Qa.subArea) ? Qa.subArea * (d(Qa.sub.y1, 0) - d(Qa.sub.y0, 0)) : null; },
guardaComprimento: function (Qa) { return v(Qa).comprimento != null ? v(Qa).comprimento : null; },
guardaMontantes: function (Qa) { return v(Qa).montantes != null ? v(Qa).montantes : null; },
guardaCompMontantes: function (Qa) { return v(Qa).comprimentoMontantes != null ? v(Qa).comprimentoMontantes : null; },
guardaArea: function (Qa) { return v(Qa).area != null ? v(Qa).area : null; },
guardaAltura: function (Qa) { return e(Number(M(Qa).altura)) ? Number(M(Qa).altura) : null; },
guardaEspac: function (Qa) { return e(Number(M(Qa).espac)) ? Number(M(Qa).espac) : null; },
guardaColocacao: function (Qa) { return e(Number(M(Qa).espac)) ? "Vão máximo de " + String(f(Number(M(Qa).espac))).replace(".", ",") + " m entre montantes" : null; },
guardaCorrimao: function (Qa) { return e(Number(M(Qa).secCorrimao)) ? "Seção " + P(Number(M(Qa).secCorrimao)) + " mm" : null; },
guardaDeslocBase: function (Qa) { var Ra = l(u(Qa).guarda && u(Qa).guarda.pts)[0]; return Ra ? f(d(Ra.y, 0) - z(Qa)) : null; },
cobArea: function (Qa) { return v(Qa).area != null ? v(Qa).area : null; },
cobProjecao: function (Qa) { return v(Qa).areaProjecao != null ? v(Qa).areaProjecao : null; },
cobVolume: function (Qa) { return v(Qa).volume != null ? v(Qa).volume : null; },
cobCumeeira: function (Qa) { return v(Qa).comprimento != null ? v(Qa).comprimento : null; },
cobInclinacao: function (Qa) { return e(Number(u(Qa).inclinacao)) ? Number(u(Qa).inclinacao) : null; },
cobEspessura: function (Qa) { return e(Number(u(Qa).espessura)) ? Number(u(Qa).espessura) : null; },
cobBeiral: function (Qa) { return e(Number(u(Qa).beiral)) ? Number(u(Qa).beiral) : null; },
cobAguas: function (Qa) { return e(Number(u(Qa).aguas)) ? Number(u(Qa).aguas) : null; },
cobDeslocBase: function (Qa) { return J(Qa, d(u(Qa).base, 0)); },
famPeitoril: function (Qa) { var Ra = N(Qa); return Ra ? f(d(Ra.peitoril, 0)) : null; },
famTopoVao: function (Qa) { var Ra = N(Qa); return Ra ? f(d(Ra.peitoril, 0) + d(Ra.altura, 0)) : null; },
famAreaVao: function (Qa) { var Ra = N(Qa); return Ra ? h(Qa, d(Ra.largura, 0) * d(Ra.altura, 0)) : null; },
famLarguraBruta: function (Qa) { var Ra = N(Qa); return Ra ? h(Qa, d(Ra.largura, 0)) : null; },
famAlturaBruta: function (Qa) { var Ra = N(Qa); return Ra ? h(Qa, d(Ra.altura, 0)) : null; },
famVolume: function (Qa) { return Qa.av ? R(Qa.av.solidos) : null; },
famLargura: function (Qa) { return O(Qa, "Largura"); },
famAltura: function (Qa) { return O(Qa, "Altura"); },
famProfundidade: function (Qa) { return O(Qa, "Profundidade"); },
famEspessuraFolha: function (Qa) { return O(Qa, "Espessura_folha"); },
famMaterialFolha: function (Qa) { return O(Qa, "Material_folha"); },
famMaterialBatente: function (Qa) { return O(Qa, "Material_batente"); },
famMaterialMarco: function (Qa) { return O(Qa, "Material_marco"); },
famMaterialVidro: function (Qa) { return O(Qa, "Material_vidro"); },
famQuantidade: function (Qa) { return Qa.av && Qa.av.quantitativo ? Qa.av.quantitativo.quantidade : null; },
famUnidade: function (Qa) { return Qa.av && Qa.av.quantitativo ? m(Qa.av.quantitativo.unidade) : null; },
famCodigo: function (Qa) { return Qa.av && Qa.av.quantitativo ? (m(Qa.av.quantitativo.codigo) || null) : null; },
ambArea: function (Qa) { var Ra = u(Qa).calc; return Ra && e(Ra.area) ? Ra.area : null; },
ambPerimetro: function (Qa) { var Ra = u(Qa).calc; return Ra && e(Ra.perimetro) ? Ra.perimetro : null; },
ambVolume: function (Qa) { var Ra = u(Qa).calc; return Ra && e(Ra.volume) ? Ra.volume : null; },
ambAltura: function (Qa) { var Ra = u(Qa).calc; return Ra && e(Ra.altura) ? Ra.altura : null; },
ambCalcAltura: function () { return 0; },
ambNivel: function (Qa) { return Qa.nivel ? m(Qa.nivel.nome) : ((u(Qa).calc && u(Qa).calc.nivelNome) || null); },
ambLimiteSup: function (Qa) {
var Ra = u(Qa).calc; if (Qa.nivelSup) return m(Qa.nivelSup.nome);
return Ra && Ra.limiteSuperiorNome ? Ra.limiteSuperiorNome : (Qa.nivel ? m(Qa.nivel.nome) : null);
},
ambDeslocLimite: function (Qa) { var Ra = u(Qa).calc; return e(u(Qa).deslocLimite) ? u(Qa).deslocLimite : (Ra && e(Ra.deslocLimite) ? Ra.deslocLimite : null); },
ambDeslocBase: function (Qa) { return e(u(Qa).deslocBase) ? u(Qa).deslocBase : 0; },
ambNumero: function (Qa) { var Ra = u(Qa); return Ra.numero ? m(Ra.numero) : ((Ra.calc && Ra.calc.numeroAuto) || null); },
ambSituacao: function (Qa) { var Ra = u(Qa).calc, Sa = { delimitado: "Delimitado", naoDelimitado: "Não delimitado", redundante: "Redundante" }; return Ra ? Sa[Ra.estado] || null : null; },
ambRegra: function (Qa) { var Ra = u(Qa).calc; return Ra && Ra.regraNome ? Ra.regraNome : null; },
faseNova: function () { return "Construção nova"; },
opcaoDesenho: function (Qa) { var Ra = u(Qa); return Ra._opcaoNome ? m(Ra._opcaoNome) : "Modelo principal"; }
};
(function (Qa) {
var Ra = Qa.paredeComprimento;
Qa.paredeComprimento = function (Sa) {
var Ta = u(Sa), Ua = Ta && Ta.arco ? b("BimCurva", "./bimcurva.js") : null, Va = Ua ? Ua.comprimentoLocalizacao(Ta) : null;
return Va != null ? h(Sa, Va) : Ra(Sa);
};
})(Q);
(function (Qa) {
function Ra(Ta, Ua) { var Va = u(Ta); return e(Va[Ua]) ? h(Ta, Va[Ua]) : null; }
function Sa(Ta) { return (Math.round(Ta * 100) / 100).toFixed(2).replace(".", ","); }
Qa.topoAreaProj = function (Ta) { return Ra(Ta, "areaProjetada"); };
Qa.topoAreaSup = function (Ta) { return Ra(Ta, "areaSuperficie"); };
Qa.topoVolume = function (Ta) { return Ra(Ta, "volume"); };
Qa.topoCotaMin = function (Ta) { return Ra(Ta, "cotaMin"); };
Qa.topoCotaMax = function (Ta) { return Ra(Ta, "cotaMax"); };
Qa.topoCotaFundo = function (Ta) { return Ra(Ta, "cotaFundo"); };
Qa.topoEspessura = function (Ta) { return e(u(Ta).espessura) ? u(Ta).espessura : null; };
Qa.topoPasso = function (Ta) { return e(u(Ta).passoCurvas) ? u(Ta).passoCurvas : null; };
Qa.topoPontos = function (Ta) { return e(u(Ta).nPontos) ? u(Ta).nPontos : null; };
Qa.topoTriangulos = function (Ta) { return e(u(Ta).nTriangulos) ? u(Ta).nTriangulos : null; };
Qa.topoOrigem = function (Ta) { var Ua = u(Ta).origem; return Ua === "dxf" ? "Curvas de nível (DXF)" : (Ua === "csv" ? "Pontos do levantamento (CSV)" : "Pontos"); };
Qa.terrenoMaterial = function (Ta) { return m(u(Ta).material) || null; };
Qa.terrenoHost = function (Ta) { return u(Ta).topoHost != null ? String(u(Ta).topoHost) : null; };
Qa.terrenoNome = function (Ta) { return m(u(Ta).nome) || null; };
Qa.platDesloc = function (Ta) { return e(u(Ta).deslocNivelEf) ? u(Ta).deslocNivelEf : 0; };
Qa.platCota = function (Ta) { return Ra(Ta, "cota"); };
Qa.platAreaProj = function (Ta) { return Ra(Ta, "areaProjetada"); };
Qa.platPerimetro = function (Ta) { return Ra(Ta, "perimetro"); };
Qa.platCorte = function (Ta) { return u(Ta).ok === false ? null : Ra(Ta, "corte"); };
Qa.platAterro = function (Ta) { return u(Ta).ok === false ? null : Ra(Ta, "aterro"); };
Qa.platLiquido = function (Ta) { return u(Ta).ok === false ? null : Ra(Ta, "liquido"); };
Qa.platAreaCorte = function (Ta) { return Ra(Ta, "areaCorte"); };
Qa.platAreaAterro = function (Ta) { return Ra(Ta, "areaAterro"); };
Qa.platAreaFora = function (Ta) { return e(u(Ta).areaFora) ? h(Ta, u(Ta).areaFora) : 0; };
Qa.platNivel = function (Ta) { return u(Ta).nivelNome || (Ta.nivel ? m(Ta.nivel.nome) : null); };
Qa.platSolo = function (Ta) {
var Ua = u(Ta).solo; if (!Ua || !Ua.furo) return null;
return "Furo " + Ua.furo.id + ": " + (l(Ua.camadas).map(function (Va) { return m(Va.nome) + " " + Sa(Va.volume) + " m³"; }).join("; ") || "corte acima das camadas");
};
Qa.divArea = function (Ta) { return Ra(Ta, "area"); };
Qa.divPerimetro = function (Ta) { return Ra(Ta, "perimetro"); };
Qa.divSegmentos = function (Ta) { return l(u(Ta).segmentos).map(function (Ua) { return Ua.de + "-" + Ua.para + ": " + Ua.rumo + " " + Sa(Ua.distancia) + " m"; }).join("; ") || null; };
Qa.compTipo = function (Ta) { return m(u(Ta).rotulo) || null; };
Qa.compElevacao = function (Ta) { return Ra(Ta, "y"); };
Qa.compAltura = function (Ta) { return e(u(Ta).alturaEf) ? u(Ta).alturaEf : null; };
})(Q);
function R(Qa) {
var Ra = 0, Sa = false;
l(Qa).forEach(function (Ta) {
if (Ta.forma === "malha") { if (Ta.volume == null) Sa = true; else Ra += d(Ta.volume, 0); }
else if (Ta.forma === "caixa") Ra += d(Ta.dx, 0) * d(Ta.dy, 0) * d(Ta.dz, 0);
else if (Ta.forma === "cilindro") Ra += Math.PI * d(Ta.raio, 0) * d(Ta.raio, 0) * d(Ta.altura, 0);
else {
var Ua = l(Ta.contorno), Va = 0;
for (var Wa = 0; Wa < Ua.length; Wa++) { var Xa = Ua[Wa], Ya = Ua[(Wa + 1) % Ua.length]; Va += Xa[0] * Ya[1] - Ya[0] * Xa[1]; }
Ra += Math.abs(Va) / 2 * d(Ta.altura, 0);
}
});
return Sa ? null : Ra;
}
function S(Qa, Ra, Sa, Ta, Ua, Va) {
Va = Va || {};
var Wa = {
id: Ta, nome: Sa, grupo: Ra, lado: Qa === "t" ? "tipo" : "instancia", dado: Ua,
un: Va.un != null ? Va.un : (r[Ua] ? r[Ua].un : ""),
leitura: Va.leitura != null ? !!Va.leitura : !!Va.calc && !Va.escrita,
fonte: Va.fonte || (Va.calc ? "derivado" : (Qa === "t" ? "tipo" : "op")),
campo: Va.campo || null, calc: Va.calc || null,
faixa: Va.faixa || null, padrao: Va.padrao != null ? Va.padrao : null,
opcoes: Va.opcoes || null, casas: Va.casas != null ? Va.casas : null,
ifc: Va.ifc || null, orc: Va.orc || null, orcSoAco: !!Va.orcSoAco,
tabela: Va.tabela !== false, filtro: Va.filtro !== false, identificador: !!Va.identificador, so: Va.so || null,
escrita: Va.escrita || null,
revit: Va.revit !== undefined ? Va.revit : (/^RA_/.test(Ta) ? null : { bip: Ta })
};
return Wa;
}
var T = "i", U = "t";
function V(Qa, Ra) {
var Sa = [];
if (Qa) {
Sa.push(S(T, "Estrutural", "Peso", "RA_CONC_PESO", "massa", { calc: "cfPeso", so: "concreto" }));
if (!Ra) Sa.push(S(T, "Materiais e acabamentos", "Área de pintura", "RA_CONC_AREA_PINTURA", "area", { calc: "cfAreaPintura", so: "concreto" }));
}
Sa.push(
S(T, "Estrutural", "Peso específico", "RA_CONC_PESO_ESP", "numero", { calc: "cfGama", escrita: "marcar.params.pesoEsp", leitura: false, un: "kN/m³", casas: 2, faixa: { min: 1, max: 100 }, so: "concreto" }),
S(T, "Estrutural", "Fonte do peso específico", "RA_CONC_PESO_ESP_FONTE", "texto", { calc: "cfGamaFonte", filtro: false, so: "concreto" }),
S(T, "Estrutural", "Peso (kN)", "RA_CONC_PESO_KN", "numero", { calc: "cfPesoKN", un: "kN", casas: 3, so: "concreto" }),
S(T, "Estrutural", "Peso (t)", "RA_CONC_PESO_T", "numero", { calc: "cfPesoT", un: "t", casas: 4, so: "concreto" }),
S(T, "Estrutural", "Aço da peça", "RA_CONC_ACO", "massa", { calc: "cfAcoKg", so: "concreto" }),
S(T, "Estrutural", "Origem do aço", "RA_CONC_ACO_ORIGEM", "texto", { calc: "cfAcoOrigem", filtro: false, so: "concreto" }),
S(T, "Estrutural", "Taxa de aço da peça", "RA_CONC_TAXA", "numero", { calc: "cfTaxa", un: "kg/m³", casas: 1, so: "concreto" }),
S(T, "Estrutural", "Peso total (concreto + aço)", "RA_CONC_PESO_TOTAL", "massa", { calc: "cfPesoTotal", so: "concreto" })
);
if (!Ra) Sa.push(S(T, "Materiais e acabamentos", "Base da área de pintura", "RA_CONC_BASE_PINTURA", "texto", { calc: "cfBasePintura", filtro: false, so: "concreto" }));
if (!Ra) Sa.push(S(U, "Estrutural", "Peso específico do tipo", "RA_CONC_PESO_ESP_TIPO", "numero", { calc: "cfGamaTipo", campo: "pesoEsp", escrita: "ajustarTipo.valores.pesoEsp", leitura: false, un: "kN/m³", casas: 2, faixa: { min: 1, max: 100 }, so: "concreto" }));
return Sa;
}
var W = { bip: null, pendente: "P3 — telhado não coletado no inventário: nome PT-BR a conferir na próxima coleta do inventário" };
function X(Qa, Ra) { return { pset: Qa, prop: Ra }; }
function Y(Qa) { return { quantidade: true, medida: Qa }; }
var Z = [
S(T, "Dados de identidade", "Comentários", "ALL_MODEL_INSTANCE_COMMENTS", "texto", { campo: "comentarios", escrita: "marcar.comentarios", identificador: true, ifc: X("OrcaPRO_Identidade", "Comentarios") }),
S(T, "Dados de identidade", "Imagem", "ALL_MODEL_IMAGE", "texto", { campo: "imagem", escrita: "marcar.imagem", filtro: false }),
S(T, "Dados de identidade", "Marca", "ALL_MODEL_MARK", "texto", { calc: "marca", escrita: "marcar.marca", leitura: false, identificador: true, ifc: { atributo: "Tag" } }),
S(T, "Fases", "Fase criada", "PHASE_CREATED", "fase", { campo: "faseCriada", padrao: "Construção nova", opcoes: s, escrita: "marcar.faseCriada", ifc: X("Fases", "Fase criada") }),
S(T, "Fases", "Fase demolida", "PHASE_DEMOLISHED", "fase", { campo: "faseDemolida", padrao: "Nenhum", opcoes: ["Nenhum"].concat(s), escrita: "marcar.faseDemolida", ifc: { pset: "Fases", prop: "Fase demolida", omitir: "Nenhum" } }),
S(T, "Dados de identidade", "Opção de desenho", "DESIGN_OPTION_ID", "texto", { calc: "opcaoDesenho" }),
S(T, "Outros", "Categoria", "ELEM_CATEGORY_PARAM", "texto", { calc: "categoriaNome" }),
S(T, "Outros", "Família", "ELEM_FAMILY_PARAM", "texto", { calc: "familiaNome" }),
S(T, "Outros", "Família e tipo", "ELEM_FAMILY_AND_TYPE_PARAM", "texto", { calc: "familiaETipo", escrita: "ajustarTipo.ids", leitura: false }),
S(T, "Outros", "Tipo", "ELEM_TYPE_PARAM", "texto", { calc: "tipoNome", escrita: "ajustarTipo.ids", leitura: false, identificador: true }),
S(T, "Outros", "ID de tipo", "SYMBOL_ID_PARAM", "texto", { calc: "tipoId", tabela: false }),
S(T, "Parâmetros IFC", "Exportar para IFC", "IFC_EXPORT_ELEMENT", "texto", { calc: "ifcExporta", tabela: false }),
S(T, "Parâmetros IFC", "Exportar para IFC como", "IFC_EXPORT_ELEMENT_AS", "texto", { calc: "ifcEntidade" }),
S(T, "Parâmetros IFC", "IfcGUID", "IFC_GUID", "texto", { calc: "ifcGuid", filtro: false }),
S(U, "Dados de identidade", "Nome do tipo", "SYMBOL_NAME_PARAM", "texto", { calc: "tipoNome", escrita: "ajustarTipo.nome", leitura: false, identificador: true }),
S(U, "Dados de identidade", "Marca de tipo", "ALL_MODEL_TYPE_MARK", "texto", { calc: "marcaTipo", campo: "marcaTipo", escrita: "ajustarTipo.valores.marcaTipo", leitura: false, identificador: true, ifc: X("OrcaPRO_Identidade", "MarcaTipo") }),
S(U, "Dados de identidade", "Comentários de tipos", "ALL_MODEL_TYPE_COMMENTS", "texto", { campo: "comentariosTipo", escrita: "ajustarTipo.valores.comentariosTipo" }),
S(U, "Dados de identidade", "Descrição", "ALL_MODEL_DESCRIPTION", "texto", { campo: "descricao", escrita: "ajustarTipo.valores.descricao", identificador: true }),
S(U, "Dados de identidade", "Fabricante", "ALL_MODEL_MANUFACTURER", "texto", { campo: "fabricante", escrita: "ajustarTipo.valores.fabricante" }),
S(U, "Dados de identidade", "Modelo", "ALL_MODEL_MODEL", "texto", { campo: "modelo", escrita: "ajustarTipo.valores.modelo" }),
S(U, "Dados de identidade", "URL", "ALL_MODEL_URL", "texto", { campo: "url", escrita: "ajustarTipo.valores.url", filtro: false }),
S(U, "Dados de identidade", "Nota-chave", "KEYNOTE_PARAM", "texto", { campo: "notaChave", escrita: "ajustarTipo.valores.notaChave" }),
S(U, "Dados de identidade", "Tipo de imagem", "ALL_MODEL_TYPE_IMAGE", "texto", { campo: "imagemTipo", escrita: "ajustarTipo.valores.imagemTipo", filtro: false }),
S(U, "Dados de identidade", "Código de montagem", "ASSEMBLY_CODE", "texto", { campo: "codigoMontagem", escrita: "ajustarTipo.valores.codigoMontagem" }),
S(U, "Outros", "Nome da família", "SYMBOL_FAMILY_NAME_PARAM", "texto", { calc: "familiaNome" }),
S(T, "Materiais e acabamentos", "Material", "RA_MATERIAL_PROJETO", "materialProjeto", { calc: "materialProjeto", campo: "materialProj", escrita: "marcar.materialProj", leitura: false, filtro: false })
];
var _ = {
ALL_MODEL_COST: "Custo: o preço vem da base vigente no orçamento, nunca do tipo (orcmodelo.js, regra 3)",
ASSEMBLY_DESCRIPTION: "Descrição de montagem: vem da base de composições, não do modelo"
};
var $ = t.paredeAltura;
var aa = {
parede: {
nome: "Paredes", ifc: "IFCWALL", inventario: "parede", familia: "Parede básica", prefixo: "PA", comum: true,
defs: [
S(T, "Restrições", "Linha de localização", "WALL_KEY_REF_PARAM", "lista", { calc: "paredeLinhaLoc", escrita: "ajustar.linhaLoc", leitura: false,
opcoes: ["Linha central da parede", "Linha central do núcleo", "Face de acabamento: Externa", "Face de acabamento: Interna", "Face do núcleo: externa", "Face do núcleo: interna"] }),
S(T, "Restrições", "Restrição da base", "WALL_BASE_CONSTRAINT", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "ajustar.restricoes.nivelBase", leitura: false }),
S(T, "Restrições", "Deslocamento da base", "WALL_BASE_OFFSET", "comprimento", { calc: "paredeDeslocBase", escrita: "ajustar.restricoes.deslocBase", leitura: false, orc: null }),
S(T, "Restrições", "A base está anexada", "WALL_BOTTOM_IS_ATTACHED", "simnao", { calc: "falso" }),
S(T, "Restrições", "Restrição superior", "WALL_HEIGHT_TYPE", "nivel", { calc: "paredeRestricaoSuperior", escrita: "ajustar.restricoes.restricaoSuperior", leitura: false }),
S(T, "Restrições", "Altura não conectada", "WALL_USER_HEIGHT_PARAM", "comprimento", { campo: "altura", faixa: $, padrao: 2.8, ifc: X("Qto_WallBaseQuantities", "Height"), escrita: "ajustar.restricoes.alturaNaoConectada" }),
S(T, "Restrições", "Deslocamento superior", "WALL_TOP_OFFSET", "comprimento", { calc: "paredeDeslocSuperior", escrita: "ajustar.restricoes.deslocSuperior", leitura: false }),
S(T, "Restrições", "O topo está anexado", "WALL_TOP_IS_ATTACHED", "simnao", { calc: "paredeTopoAnexado", escrita: "ajustar.anexarTopo", leitura: true }),
S(T, "Restrições", "Delimitação de ambientes", "WALL_ATTR_ROOM_BOUNDING", "simnao", { calc: "pecaDelimita", escrita: "delimitar.delimita", leitura: false }),
S(T, "Cotas", "Comprimento", "CURVE_ELEM_LENGTH", "comprimento", { calc: "paredeComprimento", ifc: X("Qto_WallBaseQuantities", "Length") }),
S(T, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "paredeArea", ifc: X("Qto_WallBaseQuantities", "NetSideArea"), orc: Y("area") }),
S(T, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "paredeVolume", ifc: X("Qto_WallBaseQuantities", "NetVolume"), orc: Y("volume") }),
S(T, "Cotas", "Área bruta", "RA_PAREDE_AREA_BRUTA", "area", { calc: "paredeAreaBruta", ifc: X("Qto_WallBaseQuantities", "GrossSideArea"), orc: Y("areaBruta") }),
S(T, "Cotas", "Comprimento líquido", "RA_PAREDE_COMPRIMENTO_LIQ", "comprimento", { calc: "paredeComprimentoLiq", ifc: X("OrcaPRO_Parede", "ComprimentoLiquido"), orc: Y("comprimento") }),
S(T, "Cotas", "Área da face externa", "RA_PAREDE_AREA_FORA", "area", { calc: "paredeAreaFora", ifc: X("OrcaPRO_Parede", "AreaFaceFora"), orc: Y("areaFora") }),
S(T, "Cotas", "Área da face interna", "RA_PAREDE_AREA_DENTRO", "area", { calc: "paredeAreaDentro", ifc: X("OrcaPRO_Parede", "AreaFaceDentro"), orc: Y("areaDentro") }),
S(T, "Cotas", "Área de fôrma", "RA_PAREDE_AREA_FORMA", "area", { calc: "paredeAreaForma", ifc: X("OrcaPRO_Parede", "AreaForma"), orc: Y("areaForma") }),
S(T, "Cotas", "Área dos vãos", "RA_PAREDE_AREA_VAOS", "area", { calc: "paredeAreaVaos", ifc: X("OrcaPRO_Parede", "AreaVaos") }),
S(T, "Cotas", "Camadas (área por camada)", "RA_PAREDE_CAMADAS", "texto", { calc: "paredeCamadas", filtro: false }),
S(T, "Cotas", "Área virada das camadas", "RA_PAREDE_AREA_VIRADA", "area", { calc: "paredeAreaVirada", ifc: X("OrcaPRO_Parede", "AreaVirada") }),
S(T, "Materiais e acabamentos", "Área pintada", "RA_PAREDE_AREA_PINTADA", "area", { calc: "areaPintada", ifc: X("OrcaPRO_Pintura", "AreaPintada") }),
S(T, "Materiais e acabamentos", "Pintura (faces)", "RA_PAREDE_PINTURA", "texto", { calc: "pinturaTexto", filtro: false, ifc: X("OrcaPRO_Pintura", "Faces") }),
S(T, "Materiais e acabamentos", "Área revestida", "RA_PAREDE_AREA_REVESTIDA", "area", { calc: "areaRevestida", ifc: X("OrcaPRO_Revestimento", "AreaRevestida") }),
S(T, "Materiais e acabamentos", "Revestimentos (faces)", "RA_PAREDE_REVESTIMENTO", "texto", { calc: "revestTexto", filtro: false, ifc: X("OrcaPRO_Revestimento", "Faces") }),
S(T, "Outros", "Unida a (geometria)", "RA_UNIAO_GEOMETRIA", "texto", { calc: "uniaoGeo", filtro: false }),
S(T, "Estrutural", "Alvenaria estrutural (graute e armadura)", "RA_GRAUTE_ATIVO", "simnao", { calc: "grauteAtivo", escrita: "graute.ativo", leitura: false, ifc: { pset: "OrcaPRO_Graute", prop: "AlvenariaEstrutural", omitir: false } }),
S(T, "Estrutural", "Família do bloco (furos)", "RA_GRAUTE_FAMILIA", "lista", { calc: "grauteFamilia", escrita: "graute.familia", leitura: false, opcoes: ["29", "39-14", "39-19"], ifc: X("OrcaPRO_Graute", "FamiliaBloco") }),
S(T, "Estrutural", "Espaçamento máximo do graute", "RA_GRAUTE_ESPACAMENTO", "comprimento", { calc: "grauteEspacamento", escrita: "graute.espacamento", leitura: false, faixa: { min: 0.15, max: 6 }, ifc: X("OrcaPRO_Graute", "EspacamentoMaximo") }),
S(T, "Estrutural", "Bitola da armadura vertical", "RA_GRAUTE_BITOLA", "lista", { calc: "grauteBitola", escrita: "graute.bitola", leitura: false, opcoes: ["6,3 mm", "8,0 mm", "10,0 mm", "12,5 mm", "16,0 mm", "20,0 mm"], ifc: X("OrcaPRO_Graute", "Bitola") }),
S(T, "Estrutural", "Barras por ponto", "RA_GRAUTE_BARRAS", "inteiro", { calc: "grauteBarras", escrita: "graute.barras", leitura: false, faixa: { min: 0, max: 4 }, ifc: X("OrcaPRO_Graute", "BarrasPorPonto") }),
S(T, "Estrutural", "fgk do graute", "RA_GRAUTE_FGK", "lista", { calc: "grauteFgk", escrita: "graute.fgk", leitura: false, opcoes: ["15 MPa", "20 MPa", "25 MPa", "30 MPa", "35 MPa"], ifc: X("OrcaPRO_Graute", "Fgk") }),
S(T, "Estrutural", "Transpasse da armadura (× φ)", "RA_GRAUTE_TRANSPASSE", "numero", { calc: "grauteTranspasse", escrita: "graute.transpasse", leitura: false, faixa: { min: 0, max: 100 }, casas: 1, ifc: X("OrcaPRO_Graute", "TranspasseVezesDiametro") }),
S(T, "Estrutural", "Área do furo", "RA_GRAUTE_AREA_FURO", "area", { calc: "grauteAreaFuro", escrita: "graute.areaFuro", leitura: false, faixa: { min: 0.001, max: 0.1 }, casas: 4, ifc: X("OrcaPRO_Graute", "AreaFuro") }),
S(T, "Estrutural", "Pontos grauteados", "RA_GRAUTE_PONTOS", "inteiro", { calc: "grautePontos", ifc: X("OrcaPRO_Graute", "PontosGrauteados") }),
S(T, "Estrutural", "Volume de graute", "RA_GRAUTE_VOLUME", "volume", { calc: "grauteVolume", casas: 4, ifc: X("OrcaPRO_Graute", "VolumeGraute") }),
S(T, "Estrutural", "Comprimento da armadura vertical", "RA_GRAUTE_ACO_COMPRIMENTO", "comprimento", { calc: "grauteAcoComprimento", ifc: X("OrcaPRO_Graute", "ComprimentoArmadura") }),
S(T, "Estrutural", "Peso da armadura vertical", "RA_GRAUTE_ACO_PESO", "massa", { calc: "grauteAcoPeso", ifc: X("OrcaPRO_Graute", "PesoArmadura") }),
S(T, "Estrutural", "Graute: valores a conferir", "RA_GRAUTE_CONFERIR", "texto", { calc: "grauteConferir", filtro: false }),
S(U, "Construção", "Estrutura", "WALL_STRUCTURE_ID_PARAM", "texto", { calc: "paredeEstrutura", escrita: "ajustar.tipoParede", leitura: false }),
S(U, "Construção", "Largura", "WALL_ATTR_WIDTH_PARAM", "comprimento", { calc: "paredeLargura", ifc: X("Qto_WallBaseQuantities", "Width") }),
S(U, "Construção", "Wood Frame: espaçamento dos montantes (mm)", "RA_WF_ESPAC", "lista", { calc: "paredeWfEspac", campo: "wfEspac", escrita: "ajustarTipo.valores.wfEspac", leitura: false, opcoes: ["300", "400", "600"] }),
S(U, "Construção", "Wood Frame: espaçamento do prego de borda do OSB (mm)", "RA_WF_PREGO_BORDA", "lista", { calc: "paredeWfPregoBorda", campo: "wfPregoBorda", escrita: "ajustarTipo.valores.wfPregoBorda", leitura: false, opcoes: ["50", "75", "100", "150"] }),
S(U, "Construção", "Wood Frame: espessura do OSB (mm)", "RA_WF_OSB", "lista", { calc: "paredeWfOsb", campo: "wfOsbE", escrita: "ajustarTipo.valores.wfOsbE", leitura: false, opcoes: ["9,5", "11,1"] }),
S(U, "Construção", "Wood Frame: canto em L", "RA_WF_CANTO", "lista", { calc: "paredeWfCanto", campo: "wfCanto", escrita: "ajustarTipo.valores.wfCanto", leitura: false, opcoes: ["3 montantes", "Bloco"] }),
S(U, "Construção", "Virar nas extremidades", "WRAPPING_AT_ENDS_PARAM", "lista", { calc: "paredeVirarExt", campo: "virarExtremidades", escrita: "ajustarTipo.valores.virarExtremidades", leitura: false, opcoes: ["Nenhum", "Exterior", "Interior"] }),
S(U, "Construção", "Virar nas inserções", "WRAPPING_AT_INSERTS_PARAM", "lista", { calc: "paredeVirarIns", campo: "virarInsercoes", escrita: "ajustarTipo.valores.virarInsercoes", leitura: false, opcoes: ["Não virar", "Exterior", "Interior", "Ambos"] }),
S(U, "Construção", "Função", "FUNCTION_PARAM", "lista", { campo: "funcao", padrao: "Exterior", opcoes: ["Interior", "Exterior"], escrita: "ajustarTipo.valores.funcao", ifc: X("Pset_WallCommon", "IsExternal") }),
S(U, "Materiais e acabamentos", "Material estrutural", "STRUCTURAL_MATERIAL_PARAM", "material", { calc: "paredeMaterialNucleo" })
]
},
laje: {
nome: "Pisos", ifc: "IFCSLAB", inventario: "piso_laje", familia: "Piso", prefixo: "L", comum: true,
defs: [
S(T, "Restrições", "Nível", "LEVEL_PARAM", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "ajustar.restricoes.nivelBase", leitura: false }),
S(T, "Restrições", "Altura do deslocamento do nível", "FLOOR_HEIGHTABOVELEVEL_PARAM", "comprimento", { calc: "lajeDeslocNivel", escrita: "ajustar.restricoes.deslocBase", leitura: false }),
S(T, "Cotas", "Elevação no topo", "STRUCTURAL_ELEVATION_AT_TOP", "comprimento", { calc: "lajeTopo" }),
S(T, "Cotas", "Elevação no núcleo superior", "STRUCTURAL_ELEVATION_AT_TOP_CORE", "comprimento", { calc: "lajeTopo" }),
S(T, "Cotas", "Elevação no núcleo inferior", "STRUCTURAL_ELEVATION_AT_BOTTOM_CORE", "comprimento", { calc: "lajeFundo" }),
S(T, "Cotas", "Elevação na parte inferior", "STRUCTURAL_ELEVATION_AT_BOTTOM", "comprimento", { calc: "lajeFundo" }),
S(T, "Construção", "Tipo de piso", "RA_LAJE_TIPO_PISO", "lista", { calc: "lajeTipoPiso", escrita: "ajustar.tipoPiso", leitura: false, opcoes: ["Automático", "Contrapiso sobre solo", "Radier", "Laje estrutural"] }),
S(T, "Restrições", "Seguir as paredes", "RA_LAJE_SEGUIR", "lista", { calc: "pcSeguir", escrita: "laje.seguir", leitura: false, opcoes: ["Sim", "Não"] }),
S(T, "Restrições", "Arestas que seguem paredes", "RA_LAJE_SEGUIR_ARESTAS", "texto", { calc: "pcSeguirN" }),
S(T, "Cotas", "Espessura", "FLOOR_ATTR_THICKNESS_PARAM", "comprimento", { calc: "lajeEspessura", ifc: X("Qto_SlabBaseQuantities", "Width") }),
S(T, "Cotas", "Perímetro", "HOST_PERIMETER_COMPUTED", "comprimento", { calc: "lajePerimetro", ifc: X("Qto_SlabBaseQuantities", "Perimeter"), orc: Y("comprimento") }),
S(T, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "lajeArea", ifc: X("Qto_SlabBaseQuantities", "NetArea"), orc: Y("area") }),
S(T, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "lajeVolume", ifc: X("Qto_SlabBaseQuantities", "NetVolume"), orc: Y("volume") }),
S(T, "Cotas", "Área dos furos", "RA_LAJE_AREA_FUROS", "area", { calc: "lajeAreaFuros", ifc: X("OrcaPRO_Laje", "AreaFuros") }),
S(T, "Cotas", "Área de fôrma", "RA_LAJE_AREA_FORMA", "area", { calc: "lajeAreaForma", ifc: X("OrcaPRO_Laje", "AreaForma"), orc: Y("areaForma") }),
S(T, "Materiais e acabamentos", "Área pintada", "RA_LAJE_AREA_PINTADA", "area", { calc: "areaPintada", ifc: X("OrcaPRO_Pintura", "AreaPintada") }),
S(T, "Materiais e acabamentos", "Pintura (faces)", "RA_LAJE_PINTURA", "texto", { calc: "pinturaTexto", filtro: false, ifc: X("OrcaPRO_Pintura", "Faces") }),
S(T, "Materiais e acabamentos", "Área revestida", "RA_LAJE_AREA_REVESTIDA", "area", { calc: "areaRevestida", ifc: X("OrcaPRO_Revestimento", "AreaRevestida") }),
S(T, "Materiais e acabamentos", "Revestimentos (faces)", "RA_LAJE_REVESTIMENTO", "texto", { calc: "revestTexto", filtro: false, ifc: X("OrcaPRO_Revestimento", "Faces") }),
S(T, "Outros", "Unida a (geometria)", "RA_UNIAO_GEOMETRIA", "texto", { calc: "uniaoGeo", filtro: false }),
S(U, "Construção", "Estrutura", "FLOOR_STRUCTURE_ID_PARAM", "texto", { calc: "lajeEstrutura" }),
S(U, "Construção", "Espessura-padrão", "FLOOR_ATTR_DEFAULT_THICKNESS_PARAM", "comprimento", { calc: "lajeEspessura", campo: "espessura", escrita: "ajustarTipo.valores.espessura", leitura: false, faixa: t.lajeEspessura }),
S(U, "Construção", "Função", "FUNCTION_PARAM", "lista", { campo: "funcao", padrao: "Interior", opcoes: ["Interior", "Exterior"], escrita: "ajustarTipo.valores.funcao" }),
S(U, "Materiais e acabamentos", "Material estrutural", "STRUCTURAL_MATERIAL_PARAM", "material", { calc: "concretoArmado" })
].concat(V(true))
},
pilar: {
nome: "Pilares estruturais", ifc: "IFCCOLUMN", inventario: "pilar_estrutural", familia: "Pilar por perfil", prefixo: "P", comum: true,
defs: [
S(T, "Restrições", "Nível base", "FAMILY_BASE_LEVEL_PARAM", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "ajustar.restricoes.nivelBase", leitura: false }),
S(T, "Restrições", "Deslocamento da base", "FAMILY_BASE_LEVEL_OFFSET_PARAM", "comprimento", { calc: "pilarDeslocBase", escrita: "ajustar.restricoes.deslocBase", leitura: false }),
S(T, "Restrições", "Nível superior", "FAMILY_TOP_LEVEL_PARAM", "nivel", { calc: "pilarNivelSup", escrita: "ajustar.restricoes.restricaoSuperior", leitura: false }),
S(T, "Restrições", "Deslocamento superior", "FAMILY_TOP_LEVEL_OFFSET_PARAM", "comprimento", { calc: "pilarDeslocSup", escrita: "ajustar.restricoes.deslocSuperior", leitura: false }),
S(T, "Restrições", "Altura do pilar", "RA_PILAR_ALTURA", "comprimento", { campo: "altura", faixa: t.pilarAltura, escrita: "ajustar.restricoes.alturaNaoConectada" }),
S(T, "Restrições", "Delimitação de ambientes", "RA_PILAR_DELIMITA", "simnao", { calc: "pecaDelimita", escrita: "delimitar.delimita", leitura: false }),
S(T, "Restrições", "Seguir as paredes", "RA_PILAR_SEGUIR", "lista", { calc: "imaSeguir", escrita: "ima.seguir", leitura: false, opcoes: ["Sim", "Não"] }),
S(T, "Restrições", "Paredes do canto que o pilar segue", "RA_PILAR_SEGUIR_N", "texto", { calc: "imaSeguirN" }),
S(T, "Materiais e acabamentos", "Material estrutural", "STRUCTURAL_MATERIAL_PARAM", "material", { calc: "materialRotulo", escrita: "ajustarTipo.valores.material", leitura: false }),
S(T, "Estrutural", "Peso", "STEEL_ELEM_WEIGHT", "massa", { calc: "acoPeso", ifc: X("OrcaPRO_Perfil", "Peso") }),
S(T, "Estrutural", "Peso exato", "STEEL_ELEM_EXACT_WEIGHT", "massa", { calc: "acoPesoExato", ifc: X("Qto_ColumnBaseQuantities", "NetWeight"), orc: Y("massa"), orcSoAco: true }),
S(T, "Estrutural", "Área de pintura", "STEEL_ELEM_PAINT_AREA", "area", { calc: "acoAreaPintura", ifc: X("Qto_ColumnBaseQuantities", "OuterSurfaceArea"), orc: Y("areaForma"), orcSoAco: true }),
S(T, "Cotas", "Comprimento do sistema", "INSTANCE_LENGTH_PARAM", "comprimento", { calc: "pilarComprimento", ifc: X("Qto_ColumnBaseQuantities", "Length"), orc: Y("comprimento") }),
S(T, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "pecaVolume", ifc: X("Qto_ColumnBaseQuantities", "NetVolume"), orc: Y("volume") }),
S(T, "Cotas", "Área de fôrma", "RA_PECA_AREA_FORMA", "area", { calc: "concretoAreaForma", ifc: X("OrcaPRO_Perfil", "AreaForma"), orc: Y("areaForma") }),
S(T, "Cotas", "Área de superfície", "RA_PECA_AREA_SUPERFICIE", "area", { calc: "madeiraAreaSuperficie", ifc: X("OrcaPRO_Perfil", "AreaForma"), orc: Y("areaForma") }),
S(T, "Outros", "Unida a (geometria)", "RA_UNIAO_GEOMETRIA", "texto", { calc: "uniaoGeo", filtro: false })
].concat(V(false)).concat(ba("Qto_ColumnBaseQuantities"))
},
viga: {
nome: "Quadro estrutural", ifc: "IFCBEAM", inventario: "viga", familia: "Viga por perfil", prefixo: "V", comum: true,
defs: [
S(T, "Restrições", "Nível de referência", "INSTANCE_REFERENCE_LEVEL_PARAM", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "ajustar.restricoes.nivelBase", leitura: false }),
S(T, "Restrições", "Elevação do nível de referência", "STRUCTURAL_REFERENCE_LEVEL_ELEVATION", "comprimento", { calc: "vigaElevNivel" }),
S(T, "Restrições", "Plano de trabalho", "SKETCH_PLANE_PARAM", "texto", { calc: "vigaPlano" }),
S(T, "Restrições", "Seguir as paredes", "RA_VIGA_SEGUIR", "lista", { calc: "imaSeguir", escrita: "ima.seguir", leitura: false, opcoes: ["Sim", "Não"] }),
S(T, "Restrições", "Pontas que seguem paredes", "RA_VIGA_SEGUIR_N", "texto", { calc: "imaSeguirN" }),
S(T, "Restrições", "Deslocamento do nível inicial", "STRUCTURAL_BEAM_END0_ELEVATION", "comprimento", { calc: "vigaDeslocNivel", escrita: "ajustar.restricoes.deslocBase", leitura: false }),
S(T, "Restrições", "Deslocamento do nível final", "STRUCTURAL_BEAM_END1_ELEVATION", "comprimento", { calc: "vigaDeslocNivel", escrita: "ajustar.restricoes.deslocBase", leitura: false }),
S(T, "Posição geométrica", "Justificação z", "Z_JUSTIFICATION", "texto", { calc: "vigaJustZ" }),
S(T, "Materiais e acabamentos", "Material estrutural", "STRUCTURAL_MATERIAL_PARAM", "material", { calc: "materialRotulo", escrita: "ajustarTipo.valores.material", leitura: false }),
S(T, "Estrutural", "Peso", "STEEL_ELEM_WEIGHT", "massa", { calc: "acoPeso", ifc: X("OrcaPRO_Perfil", "Peso") }),
S(T, "Estrutural", "Peso exato", "STEEL_ELEM_EXACT_WEIGHT", "massa", { calc: "acoPesoExato", ifc: X("Qto_BeamBaseQuantities", "NetWeight"), orc: Y("massa"), orcSoAco: true }),
S(T, "Estrutural", "Área de pintura", "STEEL_ELEM_PAINT_AREA", "area", { calc: "acoAreaPintura", ifc: X("Qto_BeamBaseQuantities", "OuterSurfaceArea"), orc: Y("areaForma"), orcSoAco: true }),
S(T, "Cotas", "Comprimento do corte", "STRUCTURAL_FRAME_CUT_LENGTH", "comprimento", { calc: "vigaCorte", ifc: X("Qto_BeamBaseQuantities", "Length"), orc: Y("comprimento") }),
S(T, "Cotas", "Comprimento do sistema", "INSTANCE_LENGTH_PARAM", "comprimento", { calc: "vigaSistema" }),
S(T, "Cotas", "Elevação no topo", "STRUCTURAL_ELEVATION_AT_TOP", "comprimento", { calc: "vigaTopo" }),
S(T, "Cotas", "Elevação na parte inferior", "STRUCTURAL_ELEVATION_AT_BOTTOM", "comprimento", { calc: "vigaFundo" }),
S(T, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "pecaVolume", ifc: X("Qto_BeamBaseQuantities", "NetVolume"), orc: Y("volume") }),
S(T, "Cotas", "Área de fôrma", "RA_PECA_AREA_FORMA", "area", { calc: "concretoAreaForma", ifc: X("OrcaPRO_Perfil", "AreaForma"), orc: Y("areaForma") }),
S(T, "Cotas", "Área de superfície", "RA_PECA_AREA_SUPERFICIE", "area", { calc: "madeiraAreaSuperficie", ifc: X("OrcaPRO_Perfil", "AreaForma"), orc: Y("areaForma") }),
S(T, "Outros", "Unida a (geometria)", "RA_UNIAO_GEOMETRIA", "texto", { calc: "uniaoGeo", filtro: false })
].concat(V(false)).concat(ba("Qto_BeamBaseQuantities"))
},
escada: {
nome: "Escadas", ifc: "IFCSTAIR", inventario: "escada", familia: "Escada moldada", prefixo: "E", comum: true,
defs: [
S(T, "Restrições", "Nível base", "STAIRS_BASE_LEVEL_PARAM", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "ajustar.restricoes.nivelBase", leitura: false }),
S(T, "Restrições", "Deslocamento da base", "STAIRS_BASE_OFFSET", "comprimento", { calc: "escadaDeslocBase", escrita: "ajustar.escada.base", leitura: false }),
S(T, "Restrições", "Nível superior", "STAIRS_TOP_LEVEL_PARAM", "nivel", { calc: "escadaNivelSup", escrita: "ajustar.restricoes.restricaoSuperior", leitura: false }),
S(T, "Restrições", "Altura desejada da escada", "STAIRS_STAIRS_HEIGHT", "comprimento", { calc: "escadaDesnivel", escrita: "ajustar.escada.desnivel", leitura: false, faixa: t.escadaDesnivel }),
S(T, "Cotas", "Número desejado de espelhos", "STAIRS_DESIRED_NUMBER_OF_RISERS", "inteiro", { calc: "escadaNDesejado", escrita: "ajustar.escada.n", leitura: false }),
S(T, "Cotas", "Número real de espelhos", "STAIRS_ACTUAL_NUM_RISERS", "inteiro", { calc: "escadaN", ifc: X("Pset_StairCommon", "NumberOfRiser") }),
S(T, "Cotas", "Altura real do espelho", "STAIRS_ACTUAL_RISER_HEIGHT", "comprimento", { calc: "escadaE", ifc: X("Pset_StairCommon", "RiserHeight") }),
S(T, "Cotas", "Profundidade real do piso", "STAIRS_ACTUAL_TREAD_DEPTH", "comprimento", { calc: "escadaP", escrita: "ajustar.escada.piso", leitura: false, ifc: X("Pset_StairCommon", "TreadLength") }),
S(T, "Cotas", "Largura do lance", "RA_ESCADA_LARGURA", "comprimento", { calc: "escadaLargura", escrita: "ajustar.escada.largura", leitura: false, faixa: t.escadaLargura }),
S(T, "Cotas", "Número de pisos", "RA_ESCADA_PISOS", "inteiro", { calc: "escadaPisos", ifc: X("Pset_StairCommon", "NumberOfTreads") }),
S(T, "Cotas", "Volume", "RA_ESCADA_VOLUME", "volume", { calc: "escadaVolume", ifc: X("OrcaPRO_Escada", "Volume"), orc: Y("volume") }),
S(T, "Cotas", "Área de piso", "RA_ESCADA_AREA_PISO", "area", { calc: "escadaAreaPiso", ifc: X("OrcaPRO_Escada", "AreaPiso"), orc: Y("area") }),
S(T, "Cotas", "Área de espelho", "RA_ESCADA_AREA_ESPELHO", "area", { calc: "escadaAreaEspelho", ifc: X("OrcaPRO_Escada", "AreaEspelho") }),
S(T, "Cotas", "Área de fôrma", "RA_ESCADA_AREA_FORMA", "area", { calc: "escadaAreaForma", ifc: X("OrcaPRO_Escada", "AreaForma"), orc: Y("areaForma") }),
S(T, "Cotas", "Comprimento do percurso", "RA_ESCADA_PERCURSO", "comprimento", { calc: "escadaPercurso", ifc: X("OrcaPRO_Escada", "Comprimento"), orc: Y("comprimento") }),
S(U, "Regras de cálculo", "Altura máxima do espelho", "STAIRS_ATTR_MAX_RISER_HEIGHT", "comprimento", { calc: "escadaEmax", campo: "emax", escrita: "ajustarTipo.valores.emax", leitura: false, faixa: t.escadaEmax }),
S(U, "Regras de cálculo", "Profundidade mínima do piso", "STAIRS_ATTR_MINIMUM_TREAD_DEPTH", "comprimento", { calc: "escadaPmin", campo: "pmin", escrita: "ajustarTipo.valores.pmin", leitura: false, faixa: t.escadaPmin }),
S(U, "Regras de cálculo", "Largura mínima do lance", "STAIRSTYPE_MINIMUM_RUN_WIDTH", "comprimento", { calc: "escadaLarguraMin", campo: "larguraMin", escrita: "ajustarTipo.valores.larguraMin", leitura: false }),
S(U, "Regras de cálculo", "Regras de cálculo", "STAIRSTYPE_CALCULATION_RULES", "texto", { calc: "escadaRegra" }),
S(U, "Construção", "Tipo de trecho", "STAIRSTYPE_RUN_TYPE", "texto", { calc: "escadaTrecho" }),
S(U, "Construção", "Tipo de segmento de conexão", "STAIRSTYPE_LANDING_TYPE", "texto", { calc: "escadaPatamarTipo" }),
S(U, "Construção", "Função", "FUNCTION_PARAM", "lista", { campo: "funcao", padrao: "Interior", opcoes: ["Interior", "Exterior"], escrita: "ajustarTipo.valores.funcao" })
]
},
lance: {
nome: "Escadas: Lances", ifc: "IFCSTAIRFLIGHT", inventario: "lance_escada", familia: "Lance monolítico", prefixo: null, comum: "leitura", virtual: true,
defs: [
S(T, "Construção", "Começar com espelho", "STAIRS_RUN_BEGIN_WITH_RISER", "simnao", { calc: "verdadeiro" }),
S(T, "Construção", "Finalizar com espelho", "STAIRS_RUN_END_WITH_RISER", "simnao", { calc: "verdadeiro" }),
S(T, "Restrições", "Linha de localização", "STAIRS_RUN_LOCATIONPATH_JUSTFICATION", "texto", { calc: "lanceLocalizacao" }),
S(T, "Restrições", "Altura da base relativa", "STAIRS_RUN_BOTTOM_ELEVATION", "comprimento", { calc: "lanceBaseRel" }),
S(T, "Restrições", "Altura da parte superior relativa", "STAIRS_RUN_TOP_ELEVATION", "comprimento", { calc: "lanceTopoRel" }),
S(T, "Restrições", "Altura do trecho", "STAIRS_RUN_HEIGHT", "comprimento", { calc: "lanceAltura" }),
S(T, "Cotas", "Largura real do lance", "STAIRS_RUN_ACTUAL_RUN_WIDTH", "comprimento", { calc: "lanceLargura" }),
S(T, "Cotas", "Número real de espelhos", "STAIRS_RUN_ACTUAL_NUMBER_OF_RISERS", "inteiro", { calc: "lanceK", ifc: X("Pset_StairFlightCommon", "NumberOfRiser") }),
S(T, "Cotas", "Número real de pisos", "STAIRS_RUN_ACTUAL_NUMBER_OF_TREADS", "inteiro", { calc: "lancePisos", ifc: X("Pset_StairFlightCommon", "NumberOfTreads") }),
S(T, "Cotas", "Altura real do espelho", "STAIRS_RUN_ACTUAL_RISER_HEIGHT", "comprimento", { calc: "escadaE", ifc: X("Pset_StairFlightCommon", "RiserHeight") }),
S(T, "Cotas", "Profundidade real do piso", "STAIRS_RUN_ACTUAL_TREAD_DEPTH", "comprimento", { calc: "escadaP", ifc: X("Pset_StairFlightCommon", "TreadLength") }),
S(T, "Cotas", "Volume", "RA_LANCE_VOLUME", "volume", { calc: "lanceVolume", ifc: X("Qto_StairFlightBaseQuantities", "NetVolume") })
]
},
patamar: {
nome: "Escadas: Patamares", ifc: "IFCSLAB", inventario: "patamar", familia: "Patamar de laje maciça", prefixo: null, comum: "leitura", virtual: true,
defs: [
S(T, "Restrições", "Altura relativa", "STAIRS_LANDING_BASE_ELEVATION", "comprimento", { calc: "patamarAltura" }),
S(T, "Cotas", "Espessura total", "STAIRS_LANDING_THICKNESS", "comprimento", { calc: "patamarEspessura", ifc: X("Qto_SlabBaseQuantities", "Width") }),
S(T, "Cotas", "Área", "RA_PATAMAR_AREA", "area", { calc: "patamarArea", ifc: X("Qto_SlabBaseQuantities", "NetArea") }),
S(T, "Cotas", "Volume", "RA_PATAMAR_VOLUME", "volume", { calc: "patamarVolume", ifc: X("Qto_SlabBaseQuantities", "NetVolume") })
]
},
guarda: {
nome: "Guarda-corpos", ifc: "IFCRAILING", inventario: "guarda_corpo", familia: "Guarda-corpo", prefixo: "GC", comum: true,
defs: [
S(T, "Restrições", "Nível base", "STAIRS_RAILING_BASE_LEVEL_PARAM", "nivel", { calc: "nivelNome" }),
S(T, "Restrições", "Deslocamento da base", "STAIRS_RAILING_HEIGHT_OFFSET", "comprimento", { calc: "guardaDeslocBase" }),
S(T, "Cotas", "Comprimento", "CURVE_ELEM_LENGTH", "comprimento", { calc: "guardaComprimento", ifc: X("Qto_RailingBaseQuantities", "Length"), orc: Y("comprimento") }),
S(T, "Cotas", "Montantes", "RA_GUARDA_MONTANTES", "inteiro", { calc: "guardaMontantes", ifc: X("OrcaPRO_GuardaCorpo", "Montantes") }),
S(T, "Cotas", "Comprimento dos montantes", "RA_GUARDA_COMP_MONTANTES", "comprimento", { calc: "guardaCompMontantes", ifc: X("OrcaPRO_GuardaCorpo", "ComprimentoMontantes") }),
S(T, "Cotas", "Área", "RA_GUARDA_AREA", "area", { calc: "guardaArea", ifc: X("OrcaPRO_GuardaCorpo", "Area"), orc: Y("area") }),
S(U, "Construção", "Altura do guarda-corpo", "STAIRS_RAILING_HEIGHT", "comprimento", { calc: "guardaAltura", ifc: X("Pset_RailingCommon", "Height") }),
S(U, "Construção", "Colocação do balaústre", "STAIRS_RAILING_BALUSTER_PLACEMENT", "texto", { calc: "guardaColocacao" }),
S(U, "Construção", "Vão máximo entre montantes", "RA_GUARDA_ESPAC", "comprimento", { calc: "guardaEspac", campo: "espac", escrita: "ajustarTipo.valores.espac", leitura: false, faixa: t.guardaEspac }),
S(U, "Corrimão superior", "Usar guarda-corpo superior", "RAILING_SYSTEM_HAS_TOP_RAIL", "simnao", { calc: "verdadeiro" }),
S(U, "Corrimão superior", "Altura", "RAILING_SYSTEM_TOP_RAIL_HEIGHT_PARAM", "comprimento", { calc: "guardaAltura", campo: "altura", escrita: "ajustarTipo.valores.altura", leitura: false, faixa: t.guardaAltura }),
S(U, "Corrimão superior", "Tipo", "RAILING_SYSTEM_TOP_RAIL_TYPES_PARAM", "texto", { calc: "guardaCorrimao" })
]
},
cobertura: {
nome: "Telhados", ifc: "IFCROOF", inventario: null, familia: "Cobertura por águas", prefixo: "C", comum: true,
defs: [
S(T, "Restrições", "Nível base", "RA_COB_NIVEL_BASE", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "ajustar.restricoes.nivelBase", leitura: false, revit: { bip: null, pendente: "B.3 — telhado a coletar" } }),
S(T, "Restrições", "Deslocamento da base do nível", "RA_COB_DESLOC_BASE", "comprimento", { calc: "cobDeslocBase", escrita: "ajustar.restricoes.deslocBase", leitura: false, revit: { bip: null, pendente: "B.3 — telhado a coletar" } }),
S(T, "Cotas", "Inclinação", "ROOF_SLOPE", "inclinacao", { calc: "cobInclinacao", faixa: t.coberturaInclinacao }),
S(T, "Cotas", "Espessura", "RA_COB_ESPESSURA", "comprimento", { calc: "cobEspessura", faixa: t.coberturaEspessura, revit: { bip: null, pendente: "B.3 — telhado a coletar" } }),
S(T, "Cotas", "Beiral", "RA_COB_BEIRAL", "comprimento", { calc: "cobBeiral", faixa: t.coberturaBeiral }),
S(T, "Cotas", "Número de águas", "RA_COB_AGUAS", "inteiro", { calc: "cobAguas" }),
S(T, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "cobArea", ifc: X("Qto_RoofBaseQuantities", "NetArea"), orc: Y("area") }),
S(T, "Cotas", "Área de projeção", "RA_COB_AREA_PROJECAO", "area", { calc: "cobProjecao", ifc: X("Qto_RoofBaseQuantities", "ProjectedArea"), orc: Y("areaProjecao") }),
S(T, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "cobVolume", ifc: X("OrcaPRO_Cobertura", "Volume"), orc: Y("volume") }),
S(T, "Cotas", "Comprimento da cumeeira", "RA_COB_CUMEEIRA", "comprimento", { calc: "cobCumeeira", ifc: X("OrcaPRO_Cobertura", "ComprimentoCumeeira"), orc: Y("comprimento") })
]
},
rodape: {
nome: "Rodapés", ifc: "IFCCOVERING", inventario: null, familia: "Rodapé", prefixo: "RO", comum: false,
defs: [
S(T, "Cotas", "Altura", "RA_RODAPE_ALTURA", "comprimento", { calc: "rodapeAltura", escrita: "rodape.altura", leitura: false, casas: 3, faixa: { min: 0.02, max: 0.5 }, padrao: 0.07, ifc: X("OrcaPRO_Rodape", "Altura") }),
S(T, "Cotas", "Espessura", "RA_RODAPE_ESPESSURA", "comprimento", { calc: "rodapeEspessura", escrita: "rodape.espessura", leitura: false, casas: 3, faixa: { min: 0.003, max: 0.1 }, padrao: 0.015, ifc: X("OrcaPRO_Rodape", "Espessura") }),
S(T, "Construção", "Embutido", "RA_RODAPE_EMBUTIDO", "simnao", { calc: "rodapeEmbutido", escrita: "rodape.embutido", leitura: false, padrao: false }),
S(T, "Construção", "Face", "RA_RODAPE_FACE", "lista", { calc: "rodapeFace", escrita: "rodape.face", leitura: false, opcoes: ["Dentro", "Fora", "Ambas"] }),
S(T, "Materiais e acabamentos", "Material", "RA_RODAPE_MATERIAL", "texto", { calc: "rodapeMaterial", escrita: "rodape.material", leitura: false, filtro: false }),
S(T, "Materiais e acabamentos", "Material em uso neste trecho", "RA_RODAPE_MATERIAL_EF", "texto", { calc: "rodapeMaterialEfetivo", filtro: false }),
S(T, "Cotas", "Comprimento", "RA_RODAPE_COMPRIMENTO", "comprimento", { calc: "rodapeComprimento", ifc: X("OrcaPRO_Rodape", "Comprimento"), orc: Y("comprimento") }),
S(T, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "rodapeArea", ifc: X("Qto_CoveringBaseQuantities", "NetArea"), orc: Y("area") }),
S(T, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "rodapeVolume", ifc: X("OrcaPRO_Rodape", "Volume"), orc: Y("volume"), revit: { bip: null, pendente: "Rodapé: peça própria do OrçaPRO" } }),
S(T, "Restrições", "Parede", "RA_RODAPE_PAREDE", "texto", { calc: "rodapeParede" }),
S(T, "Restrições", "Lado da parede", "RA_RODAPE_LADO", "texto", { calc: "rodapeFaceDaParede" }),
S(T, "Restrições", "Ambiente (piso em contato)", "RA_RODAPE_AMBIENTE", "texto", { calc: "rodapeAmbiente" })
]
},
forro: {
nome: "Forros", ifc: "IFCCOVERING", inventario: "forro", familia: "Forro composto", prefixo: "FO", comum: true,
defs: [
S(T, "Restrições", "Nível", "LEVEL_PARAM", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "forro.nivelId", leitura: false }),
S(T, "Restrições", "Altura do deslocamento do nível", "CEILING_HEIGHTABOVELEVEL_PARAM", "comprimento", { calc: "forroDeslocNivel", escrita: "forro.deslocNivel", leitura: false, padrao: 2.6, faixa: t.forroDesloc }),
S(T, "Restrições", "Delimitação de ambientes", "WALL_ATTR_ROOM_BOUNDING", "simnao", { calc: "pecaDelimita", escrita: "forro.delimitaAmbiente", leitura: false, padrao: true }),
S(T, "Restrições", "Contorno", "RA_FORRO_MODO", "texto", { calc: "forroModo" }),
S(T, "Restrições", "Seguir as paredes", "RA_FORRO_SEGUIR", "lista", { calc: "pcSeguir", escrita: "forro.seguir", leitura: false, opcoes: ["Sim", "Não"] }),
S(T, "Restrições", "Arestas que seguem paredes", "RA_FORRO_SEGUIR_ARESTAS", "texto", { calc: "pcSeguirN" }),
S(T, "Cotas", "Inclinação", "ROOF_SLOPE", "angulo", { calc: "forroInclinacao", escrita: "forro.inclinacao", leitura: false, faixa: t.forroInclinacao }),
S(T, "Cotas", "Direção da inclinação", "RA_FORRO_DIR_INCLINACAO", "angulo", { calc: "forroDirInclinacao", escrita: "forro.dirInclinacao", leitura: false }),
S(T, "Cotas", "Perímetro", "HOST_PERIMETER_COMPUTED", "comprimento", { calc: "forroPerimetro", ifc: X("OrcaPRO_Forro", "Perimetro"), orc: Y("comprimento") }),
S(T, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "forroArea", ifc: X("Qto_CoveringBaseQuantities", "NetArea"), orc: Y("area") }),
S(T, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "forroVolume", ifc: X("OrcaPRO_Forro", "Volume"), orc: Y("volume"), revit: { bip: null, pendente: "P2-B — forro composto: o inventário traz o básico (sem volume)" } }),
S(T, "Cotas", "Área bruta", "RA_FORRO_AREA_BRUTA", "area", { calc: "forroAreaBruta", ifc: X("Qto_CoveringBaseQuantities", "GrossArea"), orc: Y("areaBruta") }),
S(T, "Cotas", "Área dos furos", "RA_FORRO_AREA_FUROS", "area", { calc: "forroAreaFuros", ifc: X("OrcaPRO_Forro", "AreaFuros") }),
S(T, "Cotas", "Elevação da face inferior", "RA_FORRO_COTA", "comprimento", { calc: "forroCota" }),
S(U, "Construção", "Estrutura", "RA_FORRO_ESTRUTURA", "texto", { calc: "forroEstrutura" }),
S(U, "Construção", "Espessura", "RA_FORRO_ESPESSURA", "comprimento", { calc: "forroEspessura", casas: 4, ifc: X("Qto_CoveringBaseQuantities", "Width") }),
S(U, "Materiais e acabamentos", "Material", "MATERIAL_ID_PARAM", "material", { calc: "forroMaterial" })
]
},
telhado: {
nome: "Telhados", ifc: "IFCROOF", inventario: null, familia: "Telhado básico", prefixo: "TL", comum: true, semTipo: true,
defs: [
S(T, "Restrições", "Nível base", "ROOF_BASE_LEVEL_PARAM", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "telhado.nivelId", leitura: false, revit: W }),
S(T, "Restrições", "Deslocamento da base do nível", "ROOF_LEVEL_OFFSET_PARAM", "comprimento", { calc: "teDesloc", escrita: "telhado.deslocBase", leitura: false, faixa: t.telhadoDesloc, revit: W }),
S(T, "Construção", "Corte de caibro", "ROOF_EAVE_CUT_PARAM", "texto", { calc: "teCorte", revit: W }),
S(T, "Construção", "Beiral (projeção na parede)", "RA_TELHADO_BEIRAL", "comprimento", { calc: "teBeiral", escrita: "telhado.beiral", leitura: false, faixa: t.coberturaBeiral, ifc: X("OrcaPRO_Telhado", "Beiral") }),
S(T, "Construção", "Modo", "RA_TELHADO_MODO", "texto", { calc: "teModo" }),
S(T, "Construção", "Unido ao telhado", "RA_TELHADO_UNIR", "texto", { calc: "teUnir", escrita: "telhado.unir", leitura: false, ifc: X("OrcaPRO_Telhado", "UnidoA") }),
S(T, "Construção", "Seguir as paredes", "RA_TELHADO_SEGUIR", "lista", { calc: "teSeguir", escrita: "telhado.seguir", leitura: false, opcoes: ["Sim", "Não"] }),
S(T, "Construção", "Arestas que seguem paredes", "RA_TELHADO_SEGUIR_ARESTAS", "texto", { calc: "teSeguirN" }),
S(T, "Construção", "Modelo (estrutura e telhas)", "RA_TELHADO_MODELO", "texto", { calc: "teModelo", filtro: false }),
S(T, "Construção", "Avisos do modelo", "RA_TELHADO_AVISOS_MODELO", "texto", { calc: "teAvisosModelo", filtro: false }),
S(T, "Cotas", "Inclinação", "ROOF_SLOPE", "inclinacao", { calc: "teInclinacao", escrita: "telhado.inclinacao", leitura: false, faixa: t.coberturaInclinacao, ifc: X("OrcaPRO_Telhado", "Inclinacao") }),
S(T, "Cotas", "Inclinação por aresta (%)", "RA_TELHADO_INCLINACOES", "texto", { calc: "teInclinacoes", escrita: "telhado.inclinacoes", leitura: false, filtro: false, ifc: X("OrcaPRO_Telhado", "InclinacaoPorAresta") }),
S(T, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "teArea", ifc: X("Qto_RoofBaseQuantities", "NetArea"), orc: Y("area") }),
S(T, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "teVolume", ifc: X("OrcaPRO_Telhado", "Volume"), orc: Y("volume") }),
S(T, "Cotas", "Aço da trama de terças (conjunto)", "RA_TELHADO_ACO_KG", "massa", { calc: "teAcoKgConj", orc: Y("acoKg"), filtro: false, so: "conjunto" }),
S(T, "Cotas", "Aço do X e das correntes (conjunto)", "RA_TELHADO_CONTRAVENTO_KG", "massa", { calc: "teContraventoKg", orc: Y("contraventoKg"), filtro: false, so: "conjunto" }),
S(T, "Cotas", "Aço dos calços (conjunto)", "RA_TELHADO_CALCO_KG", "massa", { calc: "teCalcoKg", orc: Y("calcoKg"), filtro: false, so: "conjunto" }),
S(T, "Cotas", "Contrarrufo de encontro (conjunto)", "RA_TELHADO_CONTRARRUFO", "comprimento", { calc: "teContrarrufoM", orc: Y("contrarrufoM"), filtro: false, so: "conjunto" }),
S(T, "Cotas", "Área de projeção", "RA_TELHADO_PROJECAO", "area", { calc: "teProjecao", ifc: X("Qto_RoofBaseQuantities", "ProjectedArea"), orc: Y("areaProjecao") }),
S(T, "Cotas", "Número de águas", "RA_TELHADO_AGUAS", "inteiro", { calc: "teAguas", ifc: X("OrcaPRO_Telhado", "Aguas") }),
S(T, "Cotas", "Comprimento da cumeeira", "RA_TELHADO_CUMEEIRA", "comprimento", { calc: "teCumeeira", ifc: X("OrcaPRO_Telhado", "Cumeeira"), orc: Y("comprimento") }),
S(T, "Cotas", "Comprimento dos espigões", "RA_TELHADO_ESPIGAO", "comprimento", { calc: "teEspigao", ifc: X("OrcaPRO_Telhado", "Espigoes"), orc: Y("espigao") }),
S(T, "Cotas", "Comprimento dos rincões", "RA_TELHADO_RINCAO", "comprimento", { calc: "teRincao", ifc: X("OrcaPRO_Telhado", "Rincoes"), orc: Y("rincao") }),
S(T, "Cotas", "Comprimento do beiral", "RA_TELHADO_BEIRAL_COMP", "comprimento", { calc: "teBeiralComp", ifc: X("OrcaPRO_Telhado", "ComprimentoBeiral"), orc: Y("beiral") }),
S(T, "Cotas", "Comprimento das empenas", "RA_TELHADO_EMPENA", "comprimento", { calc: "teEmpena", ifc: X("OrcaPRO_Telhado", "ComprimentoEmpenas"), orc: Y("empena") }),
S(T, "Cotas", "Cota do apoio", "RA_TELHADO_COTA_APOIO", "comprimento", { calc: "teCotaApoio" }),
S(T, "Cotas", "Altura máxima do cume", "ACTUAL_MAX_RIDGE_HEIGHT_PARAM", "comprimento", { calc: "teCotaCumeeira", revit: W }),
S(T, "Cotas", "Área recortada pela união", "RA_TELHADO_AREA_UNIAO", "area", { calc: "teAreaRemovida" }),
S(U, "Construção", "Estrutura", "ROOF_STRUCTURE_ID_PARAM", "texto", { calc: "teEstrutura", revit: W }),
S(U, "Construção", "Espessura padrão", "ROOF_ATTR_DEFAULT_THICKNESS_PARAM", "comprimento", { calc: "teEspessura", casas: 4, revit: W }),
S(U, "Materiais e acabamentos", "Material", "RA_TELHADO_MATERIAL", "material", { calc: "teMaterial" })
]
},
platibanda: {
nome: "Platibandas", ifc: "IFCWALL", inventario: null, familia: "Platibanda", prefixo: "PL", comum: true, semTipo: true,
defs: [
S(T, "Construção", "Material", "RA_PLATIBANDA_MATERIAL", "texto", { calc: "plMaterial", ifc: X("OrcaPRO_Platibanda", "Material") }),
S(T, "Outros", "ID de hospedeiro", "HOST_ID_PARAM", "texto", { calc: "plTelhado" }),
S(T, "Cotas", "Espessura", "RA_PLATIBANDA_ESPESSURA", "comprimento", { calc: "plEspessura", escrita: "platibanda.espessura", leitura: false, ifc: X("OrcaPRO_Platibanda", "Espessura") }),
S(T, "Cotas", "Altura", "RA_PLATIBANDA_ALTURA", "comprimento", { calc: "plAltura", escrita: "platibanda.altura", leitura: false, ifc: X("OrcaPRO_Platibanda", "Altura") }),
S(T, "Restrições", "Cota da base", "RA_PLATIBANDA_BASE", "comprimento", { calc: "plBase", escrita: "platibanda.base", leitura: false, ifc: X("OrcaPRO_Platibanda", "CotaBase") }),
S(T, "Cotas", "Cota do topo", "RA_PLATIBANDA_TOPO", "comprimento", { calc: "plTopo", escrita: "platibanda.topo", leitura: false, ifc: X("OrcaPRO_Platibanda", "CotaTopo") }),
S(T, "Cotas", "Comprimento", "CURVE_ELEM_LENGTH", "comprimento", { calc: "plComprimento", ifc: X("Qto_WallBaseQuantities", "Length"), orc: Y("comprimento") }),
S(T, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "plArea", ifc: X("Qto_WallBaseQuantities", "NetSideArea"), orc: Y("area") }),
S(T, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "plVolume", ifc: X("Qto_WallBaseQuantities", "NetVolume"), orc: Y("volume") })
]
},
borda: {
nome: "Bordas do telhado", ifc: "IFCCOVERING", inventario: null, familia: null, prefixo: "BT", comum: true, semTipo: true,
defs: [
S(T, "Restrições", "Tipo de borda", "RA_BORDA_TIPO", "texto", { calc: "boTipo" }),
S(T, "Restrições", "Arestas do telhado", "RA_BORDA_ARESTAS", "texto", { calc: "boArestas" }),
S(T, "Outros", "ID de hospedeiro", "HOST_ID_PARAM", "texto", { calc: "boTelhado" }),
S(T, "Cotas", "Comprimento", "CURVE_ELEM_LENGTH", "comprimento", { calc: "boComprimento", ifc: X("OrcaPRO_Borda", "Comprimento"), orc: Y("comprimento") }),
S(T, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "boArea", ifc: X("OrcaPRO_Borda", "Area"), orc: Y("area") }),
S(T, "Cotas", "Largura do perfil", "RA_BORDA_LARGURA", "comprimento", { calc: "boLargura", escrita: "borda.largura", leitura: false, ifc: X("OrcaPRO_Borda", "LarguraPerfil") }),
S(T, "Cotas", "Altura do perfil", "RA_BORDA_ALTURA", "comprimento", { calc: "boAltura", escrita: "borda.altura", leitura: false, ifc: X("OrcaPRO_Borda", "AlturaPerfil") })
]
},
fundacao: {
nome: "Fundações estruturais", ifc: "IFCFOOTING", inventario: null, familia: null, prefixo: "F", comum: true, semTipo: true,
defs: [
S(T, "Restrições", "Nível", "FAMILY_LEVEL_PARAM", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "fundacao.nivelId", leitura: false }),
S(T, "Restrições", "Deslocamento do topo", "RA_FUND_DESLOC_TOPO", "comprimento", { calc: "fuDesloc", escrita: "fundacao.deslocTopo", leitura: false, faixa: t.fundDesloc }),
S(T, "Construção", "Tipo de fundação", "RA_FUND_TIPO", "texto", { calc: "fuTipo", ifc: X("OrcaPRO_Fundacao", "Tipo") }),
S(T, "Cotas", "Largura", "RA_FUND_LARGURA", "comprimento", { calc: "fuLargura", escrita: "fundacao.largura", leitura: false, faixa: t.fundDim, ifc: X("OrcaPRO_Fundacao", "Largura") }),
S(T, "Cotas", "Comprimento", "RA_FUND_COMPRIMENTO", "comprimento", { calc: "fuComprimento", escrita: "fundacao.comprimento", leitura: false, faixa: t.fundDim, ifc: X("OrcaPRO_Fundacao", "Comprimento") }),
S(T, "Cotas", "Altura (espessura da fundação)", "RA_FUND_ALTURA", "comprimento", { calc: "fuAltura", escrita: "fundacao.altura", leitura: false, faixa: t.fundAltura, ifc: X("OrcaPRO_Fundacao", "Altura") }),
S(T, "Cotas", "Altura do rodapé (chanfrada)", "RA_FUND_ALTURA_BASE", "comprimento", { calc: "fuAlturaBase", escrita: "fundacao.alturaBase", leitura: false }),
S(T, "Cotas", "Largura do topo (chanfrada)", "RA_FUND_LARGURA_TOPO", "comprimento", { calc: "fuLarguraTopo", escrita: "fundacao.larguraTopo", leitura: false }),
S(T, "Cotas", "Comprimento do topo (chanfrada)", "RA_FUND_COMPRIMENTO_TOPO", "comprimento", { calc: "fuComprimentoTopo", escrita: "fundacao.comprimentoTopo", leitura: false }),
S(T, "Cotas", "Número de estacas", "RA_FUND_N_ESTACAS", "inteiro", { calc: "fuNEstacas", escrita: "fundacao.nEstacas", leitura: false, ifc: X("OrcaPRO_Fundacao", "NumeroEstacas") }),
S(T, "Cotas", "Diâmetro da estaca", "RA_FUND_DIAMETRO", "comprimento", { calc: "fuDiametro", escrita: "fundacao.diametro", leitura: false, ifc: X("OrcaPRO_Fundacao", "DiametroEstaca") }),
S(T, "Cotas", "Comprimento da estaca", "RA_FUND_COMP_ESTACA", "comprimento", { calc: "fuCompEstaca", escrita: "fundacao.comprimentoEstaca", leitura: false, ifc: X("OrcaPRO_Fundacao", "ComprimentoEstaca") }),
S(T, "Cotas", "Espaçamento das estacas", "RA_FUND_ESPACAMENTO", "comprimento", { calc: "fuEspacamento", escrita: "fundacao.espacamento", leitura: false }),
S(T, "Cotas", "Elevação no topo", "STRUCTURAL_ELEVATION_AT_TOP", "comprimento", { calc: "fuTopo" }),
S(T, "Cotas", "Elevação na parte inferior", "STRUCTURAL_ELEVATION_AT_BOTTOM", "comprimento", { calc: "fuFundo" }),
S(T, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "fuVolume", ifc: X("OrcaPRO_Fundacao", "Volume"), orc: Y("volume") }),
S(T, "Cotas", "Área da base", "RA_FUND_AREA_BASE", "area", { calc: "fuAreaBase", ifc: X("OrcaPRO_Fundacao", "AreaBase"), orc: Y("area") }),
S(T, "Cotas", "Área de fôrma", "RA_FUND_AREA_FORMA", "area", { calc: "fuForma", ifc: X("OrcaPRO_Fundacao", "AreaForma"), orc: Y("areaForma") }),
S(T, "Cotas", "Comprimento (baldrame, estaca; perímetro do radier)", "RA_FUND_COMPRIMENTO_PECA", "comprimento", { calc: "fuComprimentoPeca", ifc: X("OrcaPRO_Fundacao", "ComprimentoPeca"), orc: Y("comprimento") }),
S(T, "Cotas", "Estacas (comprimento total)", "RA_FUND_ESTACAS", "comprimento", { calc: "fuEstacas", ifc: X("OrcaPRO_Fundacao", "EstacasComprimento"), orc: Y("estacas") }),
S(T, "Cotas", "Estacas (volume)", "RA_FUND_VOL_ESTACAS", "volume", { calc: "fuVolEstacas", ifc: X("OrcaPRO_Fundacao", "EstacasVolume"), orc: Y("volumeEstacas") }),
S(T, "Cotas", "Escavação", "RA_FUND_ESCAVACAO", "volume", { calc: "fuEscavacao", ifc: X("OrcaPRO_Fundacao", "Escavacao"), orc: Y("escavacao") }),
S(T, "Cotas", "Profundidade da escavação", "RA_FUND_PROF_ESC", "comprimento", { calc: "fuProfEsc" }),
S(T, "Cotas", "Reaterro", "RA_FUND_REATERRO", "volume", { calc: "fuReaterro", ifc: X("OrcaPRO_Fundacao", "Reaterro"), orc: Y("reaterro") }),
S(T, "Cotas", "Lastro (volume)", "RA_FUND_LASTRO", "volume", { calc: "fuLastro", ifc: X("OrcaPRO_Fundacao", "LastroVolume"), orc: Y("lastro") }),
S(T, "Cotas", "Lastro (área)", "RA_FUND_LASTRO_AREA", "area", { calc: "fuLastroArea", ifc: X("OrcaPRO_Fundacao", "LastroArea"), orc: Y("lastroArea") }),
S(T, "Construção", "Espessura do lastro", "RA_FUND_LASTRO_ESP", "comprimento", { calc: "fuLastroEsp", escrita: "fundacao.lastro", leitura: false }),
S(T, "Construção", "Folga da escavação (cada lado)", "RA_FUND_FOLGA", "comprimento", { calc: "fuFolga", escrita: "fundacao.folga", leitura: false }),
S(T, "Construção", "Cota do terreno (em relação ao nível)", "RA_FUND_TERRENO", "comprimento", { calc: "fuTerreno", escrita: "fundacao.terreno", leitura: false }),
S(T, "Estrutural", "Taxa de aço", "RA_FUND_TAXA_ACO", "numero", { calc: "fuTaxa", escrita: "fundacao.taxaAco", leitura: false, un: "kg/m³", casas: 1, ifc: X("OrcaPRO_Fundacao", "TaxaAco") }),
S(T, "Estrutural", "Aço (pela taxa)", "RA_FUND_ACO", "massa", { calc: "fuAco", ifc: X("OrcaPRO_Fundacao", "Aco"), orc: Y("aco") }),
S(T, "Estrutural", "Taxa de aço das estacas", "RA_FUND_TAXA_ACO_ESTACA", "numero", { calc: "fuTaxaEstaca", escrita: "fundacao.taxaAcoEstaca", leitura: false, un: "kg/m³", casas: 1 }),
S(T, "Estrutural", "Aço das estacas (pela taxa)", "RA_FUND_ACO_ESTACAS", "massa", { calc: "fuAcoEstacas", ifc: X("OrcaPRO_Fundacao", "AcoEstacas"), orc: Y("acoEstacas") }),
S(T, "Materiais e acabamentos", "Material estrutural", "STRUCTURAL_MATERIAL_PARAM", "material", { calc: "fuMaterial" })
].concat(V(true, true))
},
porta: {
nome: "Portas", ifc: "IFCDOOR", inventario: "porta", familia: null, prefixo: "P", comum: true, grupoFamilia: true,
defs: ca("porta")
},
janela: {
nome: "Janelas", ifc: "IFCWINDOW", inventario: "janela", familia: null, prefixo: "J", comum: true, grupoFamilia: true,
defs: ca("janela")
},
generico: {
nome: "Modelos genéricos", ifc: "IFCBUILDINGELEMENTPROXY", inventario: null, familia: null, prefixo: "G", comum: true, grupoFamilia: true,
defs: ca("generico")
},
tubo: {
nome: "Tubulação", ifc: "IFCPIPESEGMENT", inventario: "tubo", familia: null, prefixo: null, comum: false, mep: true,
defs: [
S(T, "Restrições", "Elevação central do início", "RBS_START_OFFSET_PARAM", "comprimento", { calc: "mepElevIni", casas: 3, escrita: "instCota.p1", leitura: false }),
S(T, "Restrições", "Elevação central de término", "RBS_END_OFFSET_PARAM", "comprimento", { calc: "mepElevFim", casas: 3, escrita: "instCota.p2", leitura: false }),
S(T, "Restrições", "Inclinação", "RBS_PIPE_SLOPE", "inclinacao", { calc: "mepInclinacao", casas: 2 }),
S(T, "Mecânica", "Classificação do sistema", "RBS_SYSTEM_CLASSIFICATION_PARAM", "texto", { calc: "mepSistema" }),
S(T, "Mecânica", "Tipo de sistema", "RBS_PIPING_SYSTEM_TYPE_PARAM", "texto", { calc: "mepTipoSistema" }),
S(T, "Mecânica", "Nome do sistema", "RBS_SYSTEM_NAME_PARAM", "texto", { calc: "mepNomeSistema", escrita: "instSistema.nome", leitura: false }),
S(T, "Mecânica", "Abreviatura do sistema", "RBS_DUCT_PIPE_SYSTEM_ABBREVIATION_PARAM", "texto", { calc: "mepAbrev" }),
S(T, "Mecânica", "Material", "RBS_PIPE_MATERIAL_PARAM", "texto", { calc: "mepMaterial" }),
S(T, "Mecânica", "Segmento de tubulação", "RBS_PIPE_SEGMENT_PARAM", "texto", { calc: "mepSegmento" }),
S(T, "Cotas", "Diâmetro", "RBS_PIPE_DIAMETER_PARAM", "inteiro", { calc: "mepDn", un: "mm", escrita: "instAlterar.dn", leitura: false }),
S(T, "Cotas", "Tamanho", "RBS_CALCULATED_SIZE", "texto", { calc: "mepTamanho" }),
S(T, "Cotas", "Comprimento", "CURVE_ELEM_LENGTH", "comprimento", { calc: "mepComprimento", casas: 3, ifc: X("Qto_PipeSegmentBaseQuantities", "Length") }),
S(T, "Cotas", "Comprimento em planta", "RA_MEP_COMPRIMENTO_PLANTA", "comprimento", { calc: "mepComprimentoH", casas: 3 }),
S(T, "Cotas", "Desnível", "RA_MEP_DESNIVEL", "comprimento", { calc: "mepDesnivel", casas: 3 }),
S(T, "Dados de identidade", "Aplicação (SINAPI)", "RA_MEP_APLICACAO", "texto", { calc: "mepAplicacao" }),
S(T, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigo" })
]
},
conexao_tubo: {
nome: "Conexões de tubo", ifc: "IFCPIPEFITTING", inventario: "conexao_tubo", familia: null, prefixo: null, comum: false, mep: true,
defs: [
S(T, "Mecânica", "Classificação do sistema", "RBS_SYSTEM_CLASSIFICATION_PARAM", "texto", { calc: "mepSistema" }),
S(T, "Mecânica", "Tipo de sistema", "RBS_PIPING_SYSTEM_TYPE_PARAM", "texto", { calc: "mepTipoSistema" }),
S(T, "Mecânica", "Nome do sistema", "RBS_SYSTEM_NAME_PARAM", "texto", { calc: "mepNomeSistema" }),
S(T, "Mecânica", "Abreviatura do sistema", "RBS_DUCT_PIPE_SYSTEM_ABBREVIATION_PARAM", "texto", { calc: "mepAbrev" }),
S(T, "Cotas", "Ângulo", "RA_MEP_ANGULO", "angulo", { calc: "mepAngulo", revit: { bip: null, nome: "Angle" } }),
S(T, "Cotas", "Diâmetro nominal", "RBS_PIPE_DIAMETER_PARAM", "inteiro", { calc: "mepDn", un: "mm", escrita: "instAlterar.dn", leitura: false, revit: { bip: null, nome: "Nominal Diameter" } }),
S(T, "Cotas", "Tamanho", "RBS_CALCULATED_SIZE", "texto", { calc: "mepTamanho" }),
S(T, "Dados de identidade", "Conexão", "RA_MEP_CONEXAO", "texto", { calc: "mepTipoConexao" }),
S(T, "Dados de identidade", "Trechos", "RA_MEP_TRECHOS", "texto", { calc: "mepTrechos" }),
S(T, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigo" })
]
},
acessorio_tubo: {
nome: "Acessórios do tubo", ifc: "IFCVALVE", inventario: null, familia: null, prefixo: null, comum: false, mep: true,
defs: [
S(T, "Mecânica", "Classificação do sistema", "RBS_SYSTEM_CLASSIFICATION_PARAM", "texto", { calc: "mepSistema" }),
S(T, "Mecânica", "Tipo de sistema", "RBS_PIPING_SYSTEM_TYPE_PARAM", "texto", { calc: "mepTipoSistema" }),
S(T, "Mecânica", "Nome do sistema", "RBS_SYSTEM_NAME_PARAM", "texto", { calc: "mepNomeSistema" }),
S(T, "Mecânica", "Abreviatura do sistema", "RBS_DUCT_PIPE_SYSTEM_ABBREVIATION_PARAM", "texto", { calc: "mepAbrev" }),
S(T, "Cotas", "Tamanho", "RBS_CALCULATED_SIZE", "texto", { calc: "mepTamanho" }),
S(T, "Cotas", "Face a face", "RA_MEP_FACE_A_FACE", "comprimento", { calc: "mepFaceAFace", casas: 3 }),
S(T, "Dados de identidade", "Variante", "RA_MEP_VARIANTE", "texto", { calc: "mepVariante" }),
S(T, "Dados de identidade", "Trechos", "RA_MEP_TRECHOS", "texto", { calc: "mepTrechos" }),
S(T, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigo" })
]
},
eletroduto: {
nome: "Conduites", ifc: "IFCCABLECARRIERSEGMENT", inventario: null, familia: null, prefixo: null, comum: false, mep: true,
defs: [
S(T, "Restrições", "Elevação central do início", "RBS_START_OFFSET_PARAM", "comprimento", { calc: "mepElevIni", casas: 3 }),
S(T, "Restrições", "Elevação central de término", "RBS_END_OFFSET_PARAM", "comprimento", { calc: "mepElevFim", casas: 3 }),
S(T, "Elétrica", "Material", "RA_MEP_MATERIAL", "texto", { calc: "mepMaterial" }),
S(T, "Elétrica", "Nome do sistema", "RA_MEP_NOME_SISTEMA", "texto", { calc: "mepNomeSistema", escrita: "instSistema.nome", leitura: false }),
S(T, "Cotas", "Diâmetro (tamanho comercial)", "RA_MEP_DN", "inteiro", { calc: "mepDn", un: "mm", escrita: "instAlterar.dn", leitura: false }),
S(T, "Cotas", "Tamanho", "RBS_CALCULATED_SIZE", "texto", { calc: "mepTamanho" }),
S(T, "Cotas", "Comprimento", "CURVE_ELEM_LENGTH", "comprimento", { calc: "mepComprimento", casas: 3 }),
S(T, "Dados de identidade", "Aplicação (SINAPI)", "RA_MEP_APLICACAO", "texto", { calc: "mepAplicacao" }),
S(T, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigo" })
]
},
conexao_eletroduto: {
nome: "Conexões do conduite", ifc: "IFCCABLECARRIERFITTING", inventario: null, familia: null, prefixo: null, comum: false, mep: true,
defs: [
S(T, "Elétrica", "Nome do sistema", "RA_MEP_NOME_SISTEMA", "texto", { calc: "mepNomeSistema" }),
S(T, "Cotas", "Tamanho", "RBS_CALCULATED_SIZE", "texto", { calc: "mepTamanho" }),
S(T, "Dados de identidade", "Conexão", "RA_MEP_CONEXAO", "texto", { calc: "mepTipoConexao" }),
S(T, "Dados de identidade", "Trechos", "RA_MEP_TRECHOS", "texto", { calc: "mepTrechos" }),
S(T, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigo" })
]
},
bandeja: {
nome: "Bandejas de cabos", ifc: "IFCCABLECARRIERSEGMENT", inventario: null, familia: null, prefixo: null, comum: false, mep: true,
defs: [
S(T, "Restrições", "Elevação central do início", "RBS_START_OFFSET_PARAM", "comprimento", { calc: "mepElevIni", casas: 3 }),
S(T, "Restrições", "Elevação central de término", "RBS_END_OFFSET_PARAM", "comprimento", { calc: "mepElevFim", casas: 3 }),
S(T, "Elétrica", "Nome do sistema", "RA_MEP_NOME_SISTEMA", "texto", { calc: "mepNomeSistema", escrita: "instSistema.nome", leitura: false }),
S(T, "Cotas", "Largura", "RA_MEP_LARGURA", "comprimento", { calc: "mepLargura", casas: 3 }),
S(T, "Cotas", "Altura", "RA_MEP_ALTURA", "comprimento", { calc: "mepAltura", casas: 3 }),
S(T, "Cotas", "Tamanho", "RBS_CALCULATED_SIZE", "texto", { calc: "mepTamanho" }),
S(T, "Cotas", "Comprimento", "CURVE_ELEM_LENGTH", "comprimento", { calc: "mepComprimento", casas: 3 }),
S(T, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigo" })
]
},
conexao_bandeja: {
nome: "Conexões da bandeja de cabos", ifc: "IFCCABLECARRIERFITTING", inventario: null, familia: null, prefixo: null, comum: false, mep: true,
defs: [
S(T, "Elétrica", "Nome do sistema", "RA_MEP_NOME_SISTEMA", "texto", { calc: "mepNomeSistema" }),
S(T, "Cotas", "Tamanho", "RBS_CALCULATED_SIZE", "texto", { calc: "mepTamanho" }),
S(T, "Dados de identidade", "Conexão", "RA_MEP_CONEXAO", "texto", { calc: "mepTipoConexao" }),
S(T, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigo" })
]
},
dispositivo_eletrico: { nome: "Dispositivos elétricos", ifc: "IFCOUTLET", inventario: null, familia: null, prefixo: "DE", comum: true, grupoFamilia: true, defs: ca("dispositivo_eletrico").concat(da()) },
luminaria: { nome: "Luminárias", ifc: "IFCLIGHTFIXTURE", inventario: null, familia: null, prefixo: "LU", comum: true, grupoFamilia: true, defs: ca("luminaria").concat(da()) },
equipamento_eletrico: { nome: "Equipamento elétrico", ifc: "IFCELECTRICDISTRIBUTIONBOARD", inventario: null, familia: null, prefixo: "QD", comum: true, grupoFamilia: true, defs: ca("equipamento_eletrico").concat(da()) },
ambiente: {
nome: "Ambientes", ifc: "IFCSPACE", inventario: "ambiente", familia: null, prefixo: null, comum: false, semTipo: true,
defs: [
S(T, "Restrições", "Nível", "ROOM_LEVEL_ID", "nivel", { calc: "ambNivel" }),
S(T, "Restrições", "Limite superior", "ROOM_UPPER_LEVEL", "nivel", { calc: "ambLimiteSup", escrita: "ajustarAmbiente.limiteSuperior", leitura: false }),
S(T, "Restrições", "Deslocamento do limite", "ROOM_UPPER_OFFSET", "comprimento", { calc: "ambDeslocLimite", escrita: "ajustarAmbiente.deslocLimite", leitura: false }),
S(T, "Restrições", "Deslocamento da base", "ROOM_LOWER_OFFSET", "comprimento", { calc: "ambDeslocBase", escrita: "ajustarAmbiente.deslocBase", leitura: false }),
S(T, "Cotas", "Área", "ROOM_AREA", "area", { calc: "ambArea", ifc: X("Qto_SpaceBaseQuantities", "NetFloorArea"), orc: Y("area") }),
S(T, "Cotas", "Perímetro", "ROOM_PERIMETER", "comprimento", { calc: "ambPerimetro", ifc: X("Qto_SpaceBaseQuantities", "NetPerimeter"), orc: Y("comprimento") }),
S(T, "Cotas", "Volume", "ROOM_VOLUME", "volume", { calc: "ambVolume", ifc: X("Qto_SpaceBaseQuantities", "NetVolume"), orc: Y("volume") }),
S(T, "Cotas", "Altura não delimitada", "ROOM_HEIGHT", "comprimento", { calc: "ambAltura", ifc: X("Qto_SpaceBaseQuantities", "Height") }),
S(T, "Cotas", "Cálculo da altura", "ROOM_COMPUTATION_HEIGHT", "comprimento", { calc: "ambCalcAltura" }),
S(T, "Cotas", "Situação", "RA_AMBIENTE_SITUACAO", "texto", { calc: "ambSituacao" }),
S(T, "Cotas", "Limite de cálculo de área", "RA_AMBIENTE_REGRA", "texto", { calc: "ambRegra", filtro: false }),
S(T, "Dados de identidade", "Número", "ROOM_NUMBER", "texto", { calc: "ambNumero", escrita: "ajustarAmbiente.numero", leitura: false, identificador: true, ifc: { atributo: "Name" } }),
S(T, "Dados de identidade", "Nome", "ROOM_NAME", "texto", { campo: "nome", padrao: "Ambiente", escrita: "ajustarAmbiente.nome", identificador: true, ifc: { atributo: "LongName" } }),
S(T, "Dados de identidade", "Acabamento do piso", "ROOM_FINISH_FLOOR", "texto", { campo: "acabPiso", escrita: "ajustarAmbiente.acabPiso", identificador: true, ifc: X("Pset_SpaceCoveringRequirements", "FloorCovering") }),
S(T, "Dados de identidade", "Acabamento base", "ROOM_FINISH_BASE", "texto", { campo: "acabBase", escrita: "ajustarAmbiente.acabBase", identificador: true, ifc: X("Pset_SpaceCoveringRequirements", "SkirtingBoard") }),
S(T, "Dados de identidade", "Acabamento da parede", "ROOM_FINISH_WALL", "texto", { campo: "acabParede", escrita: "ajustarAmbiente.acabParede", identificador: true, ifc: X("Pset_SpaceCoveringRequirements", "WallCovering") }),
S(T, "Dados de identidade", "Acabamento do forro", "ROOM_FINISH_CEILING", "texto", { campo: "acabForro", escrita: "ajustarAmbiente.acabForro", identificador: true, ifc: X("Pset_SpaceCoveringRequirements", "CeilingCovering") }),
S(T, "Dados de identidade", "Ocupação", "ROOM_OCCUPANCY", "texto", { campo: "ocupacao", escrita: "ajustarAmbiente.ocupacao", ifc: X("Pset_SpaceOccupancyRequirements", "OccupancyType") }),
S(T, "Dados de identidade", "Ocupante", "RA_AMBIENTE_OCUPANTE", "texto", { campo: "ocupante", escrita: "ajustarAmbiente.ocupante", revit: { bip: null, nome: "Ocupante" } }),
S(T, "Dados de identidade", "Departamento", "ROOM_DEPARTMENT", "texto", { campo: "departamento", escrita: "ajustarAmbiente.departamento", ifc: X("OrcaPRO_Ambiente", "Departamento") }),
S(T, "Dados de identidade", "Comentários", "ALL_MODEL_INSTANCE_COMMENTS", "texto", { campo: "comentarios", escrita: "ajustarAmbiente.comentarios", identificador: true, ifc: X("OrcaPRO_Identidade", "Comentarios") }),
S(T, "Dados de identidade", "Imagem", "ALL_MODEL_IMAGE", "texto", { campo: "imagem", escrita: "ajustarAmbiente.imagem", filtro: false }),
S(T, "Fases", "Fase", "ROOM_PHASE", "fase", { calc: "faseNova" }),
S(T, "Outros", "Categoria", "ELEM_CATEGORY_PARAM", "texto", { calc: "categoriaNome" }),
S(T, "Parâmetros IFC", "Exportar para IFC", "IFC_EXPORT_ELEMENT", "texto", { calc: "ifcExporta", tabela: false }),
S(T, "Parâmetros IFC", "Exportar para IFC como", "IFC_EXPORT_ELEMENT_AS", "texto", { calc: "ifcEntidade" }),
S(T, "Parâmetros IFC", "IfcGUID", "IFC_GUID", "texto", { calc: "ifcGuid", filtro: false })
]
}
};
(function () {
var Qa = "P11 — nome PT-BR a conferir na próxima coleta do inventário; o par nome × BIP confere na coleta";
function Ra(Va) { Va.revit = { bip: null, pendente: Qa }; return Va; }
function Sa(Va, Wa, Xa) { Xa = Xa || {}; Xa.escrita = "p11." + Va + "." + Wa; Xa.leitura = false; return Xa; }
var Ta = "OrcaPRO_Terreno", Ua = "OrcaPRO_Terraplenagem";
aa.topossolido = {
nome: "Sólido topográfico", ifc: "IFCGEOGRAPHICELEMENT", inventario: null, familia: "Sólido topográfico", prefixo: "TS", comum: true, semTipo: true,
defs: [
S(T, "Cotas", "Área projetada", "PROJECTED_SURFACE_AREA", "area", Ra({ calc: "topoAreaProj", ifc: X(Ta, "AreaProjetada"), orc: Y("areaProjecao") })),
S(T, "Cotas", "Área da superfície", "SURFACE_AREA", "area", Ra({ calc: "topoAreaSup", ifc: X(Ta, "AreaSuperficie"), orc: Y("area") })),
S(T, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", Ra({ calc: "topoVolume", ifc: X(Ta, "Volume"), orc: Y("volume") })),
S(T, "Cotas", "Cota mínima", "RA_TOPO_COTA_MIN", "comprimento", { calc: "topoCotaMin", ifc: X(Ta, "CotaMinima") }),
S(T, "Cotas", "Cota máxima", "RA_TOPO_COTA_MAX", "comprimento", { calc: "topoCotaMax", ifc: X(Ta, "CotaMaxima") }),
S(T, "Cotas", "Cota do fundo", "RA_TOPO_COTA_FUNDO", "comprimento", { calc: "topoCotaFundo" }),
S(T, "Construção", "Espessura", "RA_TOPO_ESPESSURA", "comprimento", Sa("topossolido", "espessura", { calc: "topoEspessura", faixa: { min: 0.05, max: 100 }, padrao: 1 })),
S(T, "Construção", "Intervalo das curvas de nível", "RA_TOPO_PASSO", "comprimento", Sa("topossolido", "passoCurvas", { calc: "topoPasso", faixa: { min: 0.05, max: 50 }, padrao: 1 })),
S(T, "Construção", "Rotular curvas mestras", "RA_TOPO_ROTULAR", "simnao", Sa("topossolido", "rotularMestras", { campo: "rotularMestras", padrao: false })),
S(T, "Materiais e acabamentos", "Material", "RA_TOPO_MATERIAL", "texto", Sa("topossolido", "material", { calc: "terrenoMaterial" })),
S(T, "Dados de identidade", "Nome", "RA_TOPO_NOME", "texto", Sa("topossolido", "nome", { calc: "terrenoNome", identificador: true })),
S(T, "Outros", "Origem", "RA_TOPO_ORIGEM", "texto", { calc: "topoOrigem" }),
S(T, "Outros", "Pontos", "RA_TOPO_PONTOS", "inteiro", { calc: "topoPontos" }),
S(T, "Outros", "Triângulos", "RA_TOPO_TRIANGULOS", "inteiro", { calc: "topoTriangulos" })
]
};
aa.subregiao = {
nome: "Subdivisões", ifc: "IFCGEOGRAPHICELEMENT", inventario: null, familia: "Subdivisão do sólido topográfico", prefixo: "SR", comum: true, semTipo: true,
defs: [
S(T, "Cotas", "Área projetada", "PROJECTED_SURFACE_AREA", "area", Ra({ calc: "topoAreaProj", ifc: X(Ta, "AreaProjetada"), orc: Y("areaProjecao") })),
S(T, "Cotas", "Área da superfície", "SURFACE_AREA", "area", Ra({ calc: "topoAreaSup", ifc: X(Ta, "AreaSuperficie"), orc: Y("area") })),
S(T, "Materiais e acabamentos", "Material", "RA_SUB_MATERIAL", "texto", Sa("subregiao", "material", { calc: "terrenoMaterial" })),
S(T, "Dados de identidade", "Nome", "RA_SUB_NOME", "texto", Sa("subregiao", "nome", { calc: "terrenoNome", identificador: true })),
S(T, "Outros", "Sólido topográfico", "RA_TERRENO_HOST", "texto", { calc: "terrenoHost" })
]
};
aa.plataforma = {
nome: "Plataformas", ifc: "IFCGEOGRAPHICELEMENT", inventario: null, familia: "Plataforma", prefixo: "PL", comum: true, semTipo: true,
defs: [
S(T, "Restrições", "Nível", "LEVEL_PARAM", "nivel", Ra(Sa("plataforma", "nivelId", { calc: "platNivel" }))),
S(T, "Restrições", "Altura do deslocamento do nível", "BUILDINGPAD_HEIGHTABOVELEVEL_PARAM", "comprimento", Ra(Sa("plataforma", "deslocNivel", { calc: "platDesloc", faixa: { min: -1000, max: 1000 }, padrao: 0 }))),
S(T, "Restrições", "Cota da plataforma", "RA_PLAT_COTA", "comprimento", { calc: "platCota", ifc: X(Ua, "Cota") }),
S(T, "Cotas", "Área projetada", "PROJECTED_SURFACE_AREA", "area", Ra({ calc: "platAreaProj", ifc: X(Ua, "AreaProjetada"), orc: Y("areaProjecao") })),
S(T, "Cotas", "Perímetro", "HOST_PERIMETER_COMPUTED", "comprimento", Ra({ calc: "platPerimetro", ifc: X(Ua, "Perimetro"), orc: Y("comprimento") })),
S(T, "Cotas", "Corte", "VOLUME_CUT", "volume", Ra({ calc: "platCorte", ifc: X(Ua, "Corte"), orc: Y("corte") })),
S(T, "Cotas", "Preenchimento", "VOLUME_FILL", "volume", Ra({ calc: "platAterro", ifc: X(Ua, "Aterro"), orc: Y("aterro") })),
S(T, "Cotas", "Corte/Preenchimento líquido", "VOLUME_NET", "volume", Ra({ calc: "platLiquido", ifc: X(Ua, "CorteAterroLiquido") })),
S(T, "Cotas", "Área em corte", "RA_PLAT_AREA_CORTE", "area", { calc: "platAreaCorte" }),
S(T, "Cotas", "Área em aterro", "RA_PLAT_AREA_ATERRO", "area", { calc: "platAreaAterro" }),
S(T, "Cotas", "Área fora do terreno", "RA_PLAT_AREA_FORA", "area", { calc: "platAreaFora" }),
S(T, "Cotas", "Solo no corte (sondagem)", "RA_PLAT_SOLO", "texto", { calc: "platSolo", filtro: false }),
S(T, "Dados de identidade", "Nome", "RA_PLAT_NOME", "texto", Sa("plataforma", "nome", { calc: "terrenoNome", identificador: true })),
S(T, "Outros", "Sólido topográfico", "RA_TERRENO_HOST", "texto", { calc: "terrenoHost" })
]
};
aa.divisa = {
nome: "Linhas de divisa", ifc: "IFCSITE", inventario: null, familia: "Linha de propriedade", prefixo: "LD", comum: true, semTipo: true,
defs: [
S(T, "Cotas", "Área", "PROPERTY_AREA", "area", Ra({ calc: "divArea", ifc: X("Qto_SiteBaseQuantities", "GrossArea"), orc: Y("area") })),
S(T, "Cotas", "Perímetro", "RA_DIVISA_PERIMETRO", "comprimento", { calc: "divPerimetro", ifc: X("Qto_SiteBaseQuantities", "GrossPerimeter"), orc: Y("comprimento") }),
S(T, "Cotas", "Rumos e distâncias", "RA_DIVISA_RUMOS", "texto", { calc: "divSegmentos", filtro: false }),
S(T, "Dados de identidade", "Nome", "RA_DIVISA_NOME", "texto", Sa("divisa", "nome", { calc: "terrenoNome", identificador: true }))
]
};
aa.componente_terreno = {
nome: "Componentes de terreno", ifc: "IFCBUILDINGELEMENTPROXY", inventario: null, familia: "Componente de terreno", prefixo: "CT", comum: true, semTipo: true,
defs: [
S(T, "Restrições", "Elevação", "RA_COMP_ELEVACAO", "comprimento", { calc: "compElevacao" }),
S(T, "Cotas", "Altura", "RA_COMP_ALTURA", "comprimento", Sa("compTerreno", "altura", { calc: "compAltura", faixa: { min: 0.05, max: 100 } })),
S(T, "Dados de identidade", "Componente", "RA_COMP_TIPO", "texto", { calc: "compTipo", identificador: true })
]
};
})();
function ba(Qa) {
var Ra = { escrita: "ajustarTipo.valores.perfil", leitura: false };
return [
S(U, "Estrutural", "Forma da seção", "STRUCTURAL_SECTION_SHAPE", "texto", { calc: "secaoForma" }),
S(U, "Dados de identidade", "Chave do nome do corte", "STRUCTURAL_SECTION_NAME_KEY", "texto", { calc: "secaoChave" }),
S(U, "Geometria do corte estrutural", "Altura", "STRUCTURAL_SECTION_COMMON_HEIGHT", "comprimento", { calc: "secaoAltura", escrita: Ra.escrita, leitura: false, casas: 3 }),
S(U, "Geometria do corte estrutural", "Largura", "STRUCTURAL_SECTION_COMMON_WIDTH", "comprimento", { calc: "secaoLargura", escrita: Ra.escrita, leitura: false, casas: 3 }),
S(U, "Geometria do corte estrutural", "Espessura da teia", "STRUCTURAL_SECTION_ISHAPE_WEBTHICKNESS", "comprimento", { calc: "secaoAlma", escrita: Ra.escrita, leitura: false, casas: 4 }),
S(U, "Geometria do corte estrutural", "Espessura do flange", "STRUCTURAL_SECTION_ISHAPE_FLANGETHICKNESS", "comprimento", { calc: "secaoMesa", escrita: Ra.escrita, leitura: false, casas: 4 }),
S(U, "Geometria do corte estrutural", "Concordância da teia", "STRUCTURAL_SECTION_ISHAPE_WEBFILLET", "comprimento", { calc: "secaoRaio", casas: 4 }),
S(U, "Geometria do corte estrutural", "Centróide horizontal", "STRUCTURAL_SECTION_COMMON_CENTROID_HORIZ", "comprimento", { calc: "secaoCentroH", casas: 4 }),
S(U, "Geometria do corte estrutural", "Centróide vertical", "STRUCTURAL_SECTION_COMMON_CENTROID_VERTICAL", "comprimento", { calc: "secaoCentroV", casas: 4 }),
S(U, "Análise estrutural", "Área de corte", "STRUCTURAL_SECTION_AREA", "secao", { calc: "secaoArea", un: "cm²", ifc: X(Qa, "CrossSectionArea") }),
S(U, "Análise estrutural", "Perímetro", "STRUCTURAL_SECTION_COMMON_PERIMETER", "secao", { calc: "secaoPerimetro", un: "m²/m" }),
S(U, "Análise estrutural", "Peso nominal", "STRUCTURAL_SECTION_COMMON_NOMINAL_WEIGHT", "secao", { calc: "secaoPesoNominal", un: "kg/m" }),
S(U, "Análise estrutural", "Eixo forte do momento de inércia", "STRUCTURAL_SECTION_COMMON_MOMENT_OF_INERTIA_STRONG_AXIS", "secao", { calc: "secaoIx", un: "cm⁴" }),
S(U, "Análise estrutural", "Eixo fraco do momento de inércia", "STRUCTURAL_SECTION_COMMON_MOMENT_OF_INERTIA_WEAK_AXIS", "secao", { calc: "secaoIy", un: "cm⁴" }),
S(U, "Análise estrutural", "Eixo forte do módulo de elasticidade", "STRUCTURAL_SECTION_COMMON_ELASTIC_MODULUS_STRONG_AXIS", "secao", { calc: "secaoWx", un: "cm³" }),
S(U, "Análise estrutural", "Eixo fraco do módulo de elasticidade", "STRUCTURAL_SECTION_COMMON_ELASTIC_MODULUS_WEAK_AXIS", "secao", { calc: "secaoWy", un: "cm³" }),
S(U, "Análise estrutural", "Eixo forte do módulo plástico", "STRUCTURAL_SECTION_COMMON_PLASTIC_MODULUS_STRONG_AXIS", "secao", { calc: "secaoZx", un: "cm³" }),
S(U, "Análise estrutural", "Eixo fraco do módulo plástico", "STRUCTURAL_SECTION_COMMON_PLASTIC_MODULUS_WEAK_AXIS", "secao", { calc: "secaoZy", un: "cm³" }),
S(U, "Análise estrutural", "Momento de inércia de torção", "STRUCTURAL_SECTION_COMMON_TORSIONAL_MOMENT_OF_INERTIA", "secao", { calc: "secaoJ", un: "cm⁴" }),
S(U, "Análise estrutural", "Constante da empena", "STRUCTURAL_SECTION_COMMON_WARPING_CONSTANT", "secao", { calc: "secaoCw", un: "cm⁶", casas: 1 })
];
}
function ca(Qa) {
var Ra = Qa === "porta" || Qa === "janela", Sa = Qa === "porta" ? "Qto_DoorBaseQuantities" : "Qto_WindowBaseQuantities";
var Ta = [
S(T, "Restrições", "Nível", "FAMILY_LEVEL_PARAM", "nivel", { calc: "nivelNome" })
];
if (Ra) Ta.push(
S(T, "Restrições", "Altura do peitoril", "INSTANCE_SILL_HEIGHT_PARAM", "comprimento", { calc: "famPeitoril", escrita: Qa === "janela" ? "instancia.inst.Peitoril" : null, leitura: Qa !== "janela" }),
S(T, "Restrições", "Altura da extremidade", "INSTANCE_HEAD_HEIGHT_PARAM", "comprimento", { calc: "famTopoVao" }),
S(T, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "famAreaVao", ifc: X(Sa, "Area"), orc: Y("area") }),
S(T, "Outros", "ID de hospedeiro", "HOST_ID_PARAM", "texto", { calc: "hospedeiro" })
);
Ta.push(S(T, "Cotas", "Volume", Ra ? "HOST_VOLUME_COMPUTED" : "RA_FAM_VOLUME", "volume", { calc: "famVolume" }));
Ta.push(S(T, "Cotas", "Quantidade da família", "RA_FAM_QUANTIDADE", "numero", { calc: "famQuantidade", ifc: X("OrcaPRO_Quantitativo", "Quantidade"), orc: Y("quantidade") }));
Ta.push(S(T, "Cotas", "Unidade da quantidade", "RA_FAM_UNIDADE", "texto", { calc: "famUnidade", ifc: X("OrcaPRO_Quantitativo", "Unidade") }));
Ta.push(S(U, "Dados de identidade", "Código de orçamento", "RA_FAM_CODIGO", "texto", { calc: "famCodigo", ifc: X("OrcaPRO_Quantitativo", "CodigoOrcamento") }));
Ta.push(S(U, "Cotas", "Largura", "GENERIC_WIDTH", "comprimento", { calc: "famLargura", escrita: "família (tipo)", leitura: false }));
Ta.push(S(U, "Cotas", "Altura", Ra ? "DOOR_HEIGHT" : "RA_FAM_ALTURA", "comprimento", { calc: "famAltura", escrita: "família (tipo)", leitura: false }));
if (Qa === "generico") Ta.push(S(U, "Cotas", "Profundidade", "RA_FAM_PROFUNDIDADE", "comprimento", { calc: "famProfundidade", escrita: "família (tipo)", leitura: false }));
if (Ra) Ta.push(
S(U, "Cotas", "Largura bruta", "FAMILY_ROUGH_WIDTH_PARAM", "comprimento", { calc: "famLarguraBruta", ifc: X(Sa, "Width") }),
S(U, "Cotas", "Altura bruta", "FAMILY_ROUGH_HEIGHT_PARAM", "comprimento", { calc: "famAlturaBruta", ifc: X(Sa, "Height") })
);
if (Qa === "porta") Ta.push(
S(U, "Cotas", "Espessura", "DOOR_THICKNESS", "comprimento", { calc: "famEspessuraFolha", escrita: "família (tipo)", leitura: false }),
S(U, "Construção", "Função", "FUNCTION_PARAM", "lista", { campo: "funcao", padrao: "Interior", opcoes: ["Interior", "Exterior"], escrita: "ajustarTipo.valores.funcao" }),
S(U, "Materiais e acabamentos", "Material da porta", "RA_PORTA_MATERIAL", "material", { calc: "famMaterialFolha", campo: "Material_folha", escrita: "ajustarTipo.valores.fam:Material_folha", leitura: false, revit: { bip: null, nome: "Material da porta" } }),
S(U, "Materiais e acabamentos", "Material da moldura", "RA_PORTA_MATERIAL_MOLDURA", "material", { calc: "famMaterialBatente", campo: "Material_batente", escrita: "ajustarTipo.valores.fam:Material_batente", leitura: false, revit: { bip: null, nome: "Material da moldura" } })
);
if (Qa === "janela") Ta.push(
S(U, "Materiais e acabamentos", "Caixilho", "RA_JANELA_CAIXILHO", "material", { calc: "famMaterialMarco", campo: "Material_marco", escrita: "ajustarTipo.valores.fam:Material_marco", leitura: false, revit: { bip: null, nome: "Caixilho" } }),
S(U, "Materiais e acabamentos", "Material do painel de vidro", "RA_JANELA_VIDRO", "material", { calc: "famMaterialVidro", campo: "Material_vidro", escrita: "ajustarTipo.valores.fam:Material_vidro", leitura: false, revit: { bip: null, nome: "Material do painel de vidro" } })
);
return Ta;
}
function da() {
return [
S(T, "Dados de identidade", "Item SINAPI (mapa)", "RA_MEP_ITEM", "texto", { calc: "mepItemFam" }),
S(T, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigoFam" })
];
}
var ea = { largura: 1, altura: 1, profundidade: 1, espessura_folha: 1, material_folha: 1, material_batente: 1, material_marco: 1, material_vidro: 1, peitoril: 1 };
var fa = { material_folha: "porta", material_batente: "porta", material_marco: "janela", material_vidro: "janela" };
function ga(Qa, Ra) { var Sa = String(Qa).toLowerCase(), Ta = fa[Sa]; return !!ea[Sa] && !(Ta && Ra && Ra.categoria !== Ta); }
function ha(Qa) {
if (Qa && typeof Qa === "object" && !Object.isFrozen(Qa)) { Object.freeze(Qa); Object.keys(Qa).forEach(function (Ra) { ha(Qa[Ra]); }); }
return Qa;
}
(function Qa() {
function Ra() { return b("BimEstrut", "./bimestrut.js"); }
function Sa() { return b("BimArq", "./bimarq.js"); }
function Ta(db) { var eb = u(db), fb = Ra(); return fb && eb.perfil ? fb.propsSecao(eb.perfil, eb.material) : null; }
function Ua(db) { return db == null || db === "" || !e(Number(db)) ? null : Number(db); }
var Va = { bip: null, pendente: "P9 — rampa: parâmetros do tipo de rampa a conferir na próxima coleta do inventário" };
["Ix", "Iy", "Wx", "Wy", "Zx", "Zy", "J"].forEach(function (db) {
var eb = Q["secao" + db];
Q["secao" + db] = function (fb) { var gb = eb(fb); if (gb != null) return gb; var hb = Ta(fb); return hb && hb[db] != null ? hb[db] : null; };
});
var Wa = Q.secaoPesoNominal;
Q.secaoPesoNominal = function (db) { var eb = Wa(db); if (eb != null) return eb; var fb = Ta(db); return fb && fb.peso != null ? fb.peso : null; };
Q.p9PerfilFonte = function (db) { var eb = Ta(db); return eb ? eb.fonte : null; };
Q.p9PerfilCodigo = function (db) { var eb = Ta(db); return eb && eb.fabricante ? (eb.fabricante === "AISC" ? "AISC 15.0" : eb.fabricante) : null; };
Q.p9Fabricante = function (db) { var eb = (u(db).tipo === "pilar" || u(db).tipo === "viga") ? Ta(db) : null; return eb && eb.fabricante ? eb.fabricante : null; };
function Xa(db, eb, fb) { var gb = Ra(); return gb ? gb.rotuloDe(db(gb), gb.idDe(db(gb), eb, fb)) : null; }
Q.vigaJustY = function (db) { return Xa(function (eb) { return eb.JUST_Y; }, u(db).justY, "origem"); };
Q.vigaJustZ = function (db) { return Xa(function (eb) { return eb.JUST_Z; }, u(db).justZ, "topo"); };
Q.vigaJustYZ = function () { return "Uniforme"; };
Q.vigaDespY = function (db) { return d(u(db).despY, 0); };
Q.vigaDespZ = function (db) { return d(u(db).despZ, 0); };
Q.vigaDeslocIni = function (db) { return g(J(db, H(db)) + d(u(db).dIni, 0)); };
Q.vigaDeslocFim = function (db) { return g(J(db, H(db)) + d(u(db).dFim, 0)); };
Q.vigaExtIni = function (db) { return d(u(db).extIni, 0); };
Q.vigaExtFim = function (db) { return d(u(db).extFim, 0); };
Q.vigaRecorteUniao = function (db) { var eb = Sa(); return B(db) && eb ? eb.RECUO_JUNTA_ACO : 0; };
Q.pilarEstilo = function (db) { var eb = Ra(); return eb ? eb.rotuloDe(eb.ESTILOS_PILAR, eb.inclinado(u(db)) ? "inclinado" : "vertical") : "Vertical"; };
Q.pilarMarcaLocal = function (db) { return u(db).marcaLocal ? m(u(db).marcaLocal) : null; };
Q.pilarMoveEixos = function (db) { return u(db).moveComEixos !== false; };
Q.pilarTopoDx = function (db) { return d(u(db).topoDx, 0); };
Q.pilarTopoDz = function (db) { return d(u(db).topoDz, 0); };
Q.escadaRegraNome = function (db) { var eb = Sa(); return eb && eb.REGRAS_ESCADA ? eb.REGRAS_ESCADA[eb.regraEscada(L(db).regra)] : null; };
Q.escadaFormaNome = function (db) { var eb = L(db).forma; return eb === "L" || eb === "U" ? eb : "reta"; };
Q.escadaVao = function (db) { return L(db).forma === "U" ? d(L(db).vao, 0) : null; };
Q.escadaComeca = function (db) { return L(db).comecaEspelho !== false; };
Q.escadaTermina = function (db) { return L(db).terminaEspelho !== false; };
Q.escadaRevPiso = function (db) { return Ua(L(db).revPiso); };
Q.escadaRevEspelho = function (db) { return Ua(L(db).revEspelho); };
Q.escadaMatPiso = function (db) { return L(db).matPiso ? m(L(db).matPiso) : "<Por categoria>"; };
Q.escadaMatEspelho = function (db) { return L(db).matEspelho ? m(L(db).matEspelho) : "<Por categoria>"; };
Q.escadaVolRevPiso = function (db) { return v(db).volRevPiso != null ? v(db).volRevPiso : null; };
Q.escadaVolRevEspelho = function (db) { return v(db).volRevEspelho != null ? v(db).volRevEspelho : null; };
Q.lanceComeca = function (db) { return db.sub ? !db.sub.semIni : null; };
Q.lanceTermina = function (db) { return db.sub ? !db.sub.semFim : null; };
Q.guardaC1Altura = function (db) { return Ua(M(db).c1Altura); };
Q.guardaC1Desloc = function (db) { return M(db).c1Altura != null ? d(M(db).c1Desloc, 0) : null; };
Q.guardaC2Altura = function (db) { return Ua(M(db).c2Altura); };
Q.guardaC2Desloc = function (db) { return M(db).c2Altura != null ? d(M(db).c2Desloc, 0) : null; };
Q.guardaDeslocCaminho = function (db) { return d(M(db).deslocCaminho, 0); };
Q.guardaCompCorrimaos = function (db) { return v(db).comprimentoCorrimao != null ? v(db).comprimentoCorrimao : null; };
function Ya(db) { var eb = u(db); return (eb.rampa && eb.rampa.par) || {}; }
function Za(db) { var eb = u(db); return (eb.rampa && eb.rampa.calc) || {}; }
Q.rampaBase = function (db) { return J(db, d(Ya(db).base, 0)); };
Q.rampaDesnivel = function (db) { return Ua(Ya(db).desnivel); };
Q.rampaLargura = function (db) { return Ua(Ya(db).largura); };
Q.rampaInclinacao = function (db) { return Ua(Ya(db).inclinacao); };
Q.rampaEspessura = function (db) { return Ua(Ya(db).espessura); };
Q.rampaPatamar = function (db) { return Ua(Ya(db).patamar); };
Q.rampaForma = function (db) { return Ya(db).forma === "U" ? "Em U" : "Reta"; };
Q.rampaSegmentos = function (db) { return e(Za(db).segmentos) ? Za(db).segmentos : null; };
Q.rampaHSeg = function (db) { return e(Za(db).h) ? Za(db).h : null; };
Q.rampaLSeg = function (db) { return e(Za(db).comprimentoSegmento) ? Za(db).comprimentoSegmento : null; };
Q.rampaFaixa = function (db) { return Za(db).faixa ? "Inclinação " + Za(db).faixa + ": até " + String(Za(db).hMax).replace(".", ",") + " m por segmento (NBR 9050 — conferir)" : null; };
Q.rampaAvisos = function (db) { var eb = Za(db); return l(eb.avisos).concat(l(eb.conferir)).join(" ") || null; };
Q.rampaVolume = function (db) { return v(db).volume != null ? v(db).volume : null; };
Q.rampaArea = function (db) { return v(db).area != null ? v(db).area : null; };
Q.rampaProjecao = function (db) { return v(db).areaProjecao != null ? v(db).areaProjecao : null; };
Q.rampaForma2 = function (db) { return v(db).areaForma != null ? v(db).areaForma : null; };
Q.rampaPercurso = function (db) { return v(db).comprimento != null ? v(db).comprimento : null; };
function _a(db, eb, fb) { var gb = aa[db].defs; for (var hb = 0; hb < gb.length; hb++) if (gb[hb].id === eb) { gb[hb] = fb; return; } gb.push(fb); }
var $a = ["Origem", "Esquerda", "Centro", "Direita"], ab = ["Topo", "Centro", "Origem", "Inferior"];
for (var bb = 0; bb < Z.length; bb++) if (Z[bb].id === "ALL_MODEL_MANUFACTURER") Z[bb] = S(U, "Dados de identidade", "Fabricante", "ALL_MODEL_MANUFACTURER", "texto", { fonte: "tipo", campo: "fabricante", calc: "p9Fabricante", escrita: "ajustarTipo.valores.fabricante", leitura: false });
["pilar", "viga"].forEach(function (db) {
aa[db].defs.push(
S(U, "Dados de identidade", "Nome do código", "STRUCTURAL_FAMILY_CODE_NAME", "texto", { calc: "p9PerfilCodigo" }),
S(U, "Dados de identidade", "Fonte da tabela do perfil", "RA_PERFIL_FONTE", "texto", { calc: "p9PerfilFonte", filtro: false })
);
});
_a("viga", "STRUCTURAL_BEAM_END0_ELEVATION", S(T, "Restrições", "Deslocamento do nível inicial", "STRUCTURAL_BEAM_END0_ELEVATION", "comprimento", { calc: "vigaDeslocIni", escrita: "ajustar.estrut.deslocNivelIni", leitura: false }));
_a("viga", "STRUCTURAL_BEAM_END1_ELEVATION", S(T, "Restrições", "Deslocamento do nível final", "STRUCTURAL_BEAM_END1_ELEVATION", "comprimento", { calc: "vigaDeslocFim", escrita: "ajustar.estrut.deslocNivelFim", leitura: false }));
_a("viga", "Z_JUSTIFICATION", S(T, "Posição geométrica", "Justificação z", "Z_JUSTIFICATION", "lista", { calc: "vigaJustZ", opcoes: ab, escrita: "ajustar.estrut.justZ", leitura: false }));
aa.viga.defs.push(
S(T, "Posição geométrica", "Justificação y", "Y_JUSTIFICATION", "lista", { calc: "vigaJustY", opcoes: $a, escrita: "ajustar.estrut.justY", leitura: false }),
S(T, "Posição geométrica", "Justificação yz", "YZ_JUSTIFICATION", "texto", { calc: "vigaJustYZ" }),
S(T, "Posição geométrica", "Valor do deslocamento y", "Y_OFFSET_VALUE", "comprimento", { calc: "vigaDespY", escrita: "ajustar.estrut.despY", leitura: false }),
S(T, "Posição geométrica", "Valor do deslocamento z", "Z_OFFSET_VALUE", "comprimento", { calc: "vigaDespZ", escrita: "ajustar.estrut.despZ", leitura: false }),
S(T, "Posição geométrica", "Extensão inicial", "START_EXTENSION", "comprimento", { calc: "vigaExtIni", escrita: "ajustar.estrut.extIni", leitura: false }),
S(T, "Posição geométrica", "Extensão final", "END_EXTENSION", "comprimento", { calc: "vigaExtFim", escrita: "ajustar.estrut.extFim", leitura: false }),
S(T, "Posição geométrica", "Recorte do início da união", "START_JOIN_CUTBACK", "comprimento", { calc: "vigaRecorteUniao", casas: 4 })
);
aa.pilar.defs.push(
S(T, "Restrições", "Estilo de coluna", "SLANTED_COLUMN_TYPE_PARAM", "lista", { calc: "pilarEstilo", opcoes: ["Vertical", "Inclinado - Conduzido por ponto final"], escrita: "ajustar.estrut.estilo", leitura: false }),
S(T, "Restrições", "Deslocamento do topo em X", "RA_PILAR_TOPO_DX", "comprimento", { calc: "pilarTopoDx", escrita: "ajustar.estrut.topoDx", leitura: false }),
S(T, "Restrições", "Deslocamento do topo em Y", "RA_PILAR_TOPO_DZ", "comprimento", { calc: "pilarTopoDz", escrita: "ajustar.estrut.topoDz", leitura: false }),
S(T, "Restrições", "Marca da localização da coluna", "COLUMN_LOCATION_MARK", "texto", { calc: "pilarMarcaLocal", identificador: true, ifc: X("OrcaPRO_Perfil", "MarcaLocalizacao") }),
S(T, "Restrições", "Move com eixos", "INSTANCE_MOVES_WITH_GRID_PARAM", "simnao", { calc: "pilarMoveEixos", escrita: "ajustar.estrut.moveComEixos", leitura: false })
);
_a("escada", "STAIRSTYPE_CALCULATION_RULES", S(U, "Regras de cálculo", "Regras de cálculo", "STAIRSTYPE_CALCULATION_RULES", "lista", { calc: "escadaRegraNome", opcoes: ["Regras do tipo: piso mínimo do tipo", "Blondel RA: 2e + p entre 63 e 64 cm"], escrita: "ajustarTipo.valores.regra", leitura: false }));
_a("escada", "RA_ESCADA_AREA_ESPELHO", S(T, "Cotas", "Área de espelho", "RA_ESCADA_AREA_ESPELHO", "area", { calc: "escadaAreaEspelho", ifc: X("OrcaPRO_Escada", "AreaEspelho"), orc: Y("areaEspelho") }));
aa.escada.defs.push(
S(T, "Construção", "Forma", "RA_ESCADA_FORMA", "lista", { calc: "escadaFormaNome", opcoes: ["reta", "L", "U"], escrita: "ajustar.escada.forma", leitura: false }),
S(T, "Construção", "Vão entre os lances (U)", "RA_ESCADA_VAO", "comprimento", { calc: "escadaVao", escrita: "ajustar.escada.vao", leitura: false }),
S(T, "Construção", "Começar com espelho", "RA_ESCADA_COMECA_ESPELHO", "simnao", { calc: "escadaComeca", escrita: "ajustar.escada.comecaEspelho", leitura: false }),
S(T, "Construção", "Finalizar com espelho", "RA_ESCADA_TERMINA_ESPELHO", "simnao", { calc: "escadaTermina", escrita: "ajustar.escada.terminaEspelho", leitura: false }),
S(T, "Materiais e acabamentos", "Revestimento do piso (espessura)", "RA_ESCADA_REV_PISO", "comprimento", { calc: "escadaRevPiso", escrita: "ajustar.escada.revPiso", leitura: false, casas: 3 }),
S(T, "Materiais e acabamentos", "Revestimento do espelho (espessura)", "RA_ESCADA_REV_ESPELHO", "comprimento", { calc: "escadaRevEspelho", escrita: "ajustar.escada.revEspelho", leitura: false, casas: 3 }),
S(T, "Materiais e acabamentos", "Material do piso", "RA_ESCADA_MAT_PISO", "texto", { calc: "escadaMatPiso", escrita: "ajustar.escada.matPiso", leitura: false }),
S(T, "Materiais e acabamentos", "Material do espelho", "RA_ESCADA_MAT_ESPELHO", "texto", { calc: "escadaMatEspelho", escrita: "ajustar.escada.matEspelho", leitura: false }),
S(T, "Cotas", "Volume do revestimento do piso", "RA_ESCADA_VOL_REV_PISO", "volume", { calc: "escadaVolRevPiso", ifc: X("OrcaPRO_Escada", "VolumeRevestimentoPiso") }),
S(T, "Cotas", "Volume do revestimento do espelho", "RA_ESCADA_VOL_REV_ESPELHO", "volume", { calc: "escadaVolRevEspelho", ifc: X("OrcaPRO_Escada", "VolumeRevestimentoEspelho") })
);
_a("lance", "STAIRS_RUN_BEGIN_WITH_RISER", S(T, "Construção", "Começar com espelho", "STAIRS_RUN_BEGIN_WITH_RISER", "simnao", { calc: "lanceComeca" }));
_a("lance", "STAIRS_RUN_END_WITH_RISER", S(T, "Construção", "Finalizar com espelho", "STAIRS_RUN_END_WITH_RISER", "simnao", { calc: "lanceTermina" }));
aa.lance.defs.push(
S(U, "Pisos", "Espessura do piso", "STAIRS_TRISERTYPE_TREAD_THICKNESS", "comprimento", { calc: "escadaRevPiso", casas: 3 }),
S(U, "Espelhos", "Espessura do espelho", "STAIRS_TRISERTYPE_RISER_THICKNESS", "comprimento", { calc: "escadaRevEspelho", casas: 3 }),
S(U, "Materiais e acabamentos", "Material do piso", "STAIRS_TRISERTYPE_TREAD_MATERIAL", "material", { calc: "escadaMatPiso" }),
S(U, "Materiais e acabamentos", "Material do espelho", "STAIRS_TRISERTYPE_RISER_MATERIAL", "material", { calc: "escadaMatEspelho" })
);
aa.guarda.defs.push(
S(T, "Restrições", "Deslocamento a partir do caminho", "STAIRS_RAILING_PLACEMENT_OFFSET", "comprimento", { calc: "guardaDeslocCaminho", escrita: "ajustar.guarda.deslocCaminho", leitura: false }),
S(U, "Corrimão 1", "Altura", "RAILING_SYSTEM_HANDRAILS_HEIGHT_PARAM", "comprimento", { calc: "guardaC1Altura", campo: "c1Altura", escrita: "ajustarTipo.valores.c1Altura", leitura: false }),
S(U, "Corrimão 1", "Deslocamento lateral", "RAILING_SYSTEM_HANDRAILS_LATTERAL_OFFSET", "comprimento", { calc: "guardaC1Desloc", campo: "c1Desloc", escrita: "ajustarTipo.valores.c1Desloc", leitura: false }),
S(U, "Corrimão 2", "Altura", "RAILING_SYSTEM_SECONDARY_HANDRAILS_HEIGHT_PARAM", "comprimento", { calc: "guardaC2Altura", campo: "c2Altura", escrita: "ajustarTipo.valores.c2Altura", leitura: false }),
S(U, "Corrimão 2", "Deslocamento lateral", "RAILING_SYSTEM_SECONDARY_HANDRAILS_LATTERAL_OFFSET", "comprimento", { calc: "guardaC2Desloc", campo: "c2Desloc", escrita: "ajustarTipo.valores.c2Desloc", leitura: false }),
S(T, "Cotas", "Comprimento dos corrimãos", "RA_GUARDA_COMP_CORRIMAOS", "comprimento", { calc: "guardaCompCorrimaos", ifc: X("OrcaPRO_GuardaCorpo", "ComprimentoCorrimaos"), orc: Y("comprimentoCorrimao") })
);
function cb(db, eb, fb, gb, hb, ib) { ib = ib || {}; ib.revit = Va; return S(db, eb, fb, gb, hb, ib); }
aa.rampa = {
nome: "Rampas", ifc: "IFCRAMP", inventario: null, familia: "Rampa", prefixo: "R", comum: true,
defs: [
cb(T, "Restrições", "Nível base", "RA_RAMPA_NIVEL", "nivel", { calc: "nivelNome" }),
cb(T, "Restrições", "Deslocamento da base", "RA_RAMPA_BASE", "comprimento", { calc: "rampaBase" }),
cb(T, "Restrições", "Desnível da rampa", "RA_RAMPA_DESNIVEL", "comprimento", { calc: "rampaDesnivel", escrita: "ajustar.rampa.desnivel", leitura: false, faixa: { min: 0.05, max: 6 } }),
cb(T, "Construção", "Forma", "RA_RAMPA_FORMA", "lista", { calc: "rampaForma", opcoes: ["Reta", "Em U"], escrita: "ajustar.rampa.forma", leitura: false }),
cb(T, "Cotas", "Largura", "RA_RAMPA_LARGURA", "comprimento", { calc: "rampaLargura", escrita: "ajustar.rampa.largura", leitura: false, faixa: { min: 0.8, max: 6 } }),
cb(T, "Cotas", "Inclinação", "RA_RAMPA_INCLINACAO", "inclinacao", { calc: "rampaInclinacao", escrita: "ajustar.rampa.inclinacao", leitura: false, faixa: { min: 0.5, max: 8.33 } }),
cb(T, "Cotas", "Comprimento do patamar", "RA_RAMPA_PATAMAR", "comprimento", { calc: "rampaPatamar", escrita: "ajustar.rampa.patamar", leitura: false, faixa: { min: 0.8, max: 6 } }),
cb(T, "Cotas", "Espessura", "RA_RAMPA_ESPESSURA", "comprimento", { calc: "rampaEspessura", escrita: "ajustar.rampa.espessura", leitura: false, faixa: { min: 0.06, max: 0.4 } }),
cb(T, "Cotas", "Segmentos", "RA_RAMPA_SEGMENTOS", "inteiro", { calc: "rampaSegmentos", ifc: X("OrcaPRO_Rampa", "Segmentos") }),
cb(T, "Cotas", "Desnível de cada segmento", "RA_RAMPA_H_SEG", "comprimento", { calc: "rampaHSeg" }),
cb(T, "Cotas", "Comprimento de cada segmento", "RA_RAMPA_L_SEG", "comprimento", { calc: "rampaLSeg" }),
cb(T, "Cotas", "Volume", "RA_RAMPA_VOLUME", "volume", { calc: "rampaVolume", ifc: X("OrcaPRO_Rampa", "Volume"), orc: Y("volume") }),
cb(T, "Cotas", "Área de piso", "RA_RAMPA_AREA", "area", { calc: "rampaArea", ifc: X("OrcaPRO_Rampa", "AreaPiso"), orc: Y("area") }),
cb(T, "Cotas", "Área de projeção", "RA_RAMPA_PROJECAO", "area", { calc: "rampaProjecao", ifc: X("OrcaPRO_Rampa", "AreaProjecao"), orc: Y("areaProjecao") }),
cb(T, "Cotas", "Área de fôrma", "RA_RAMPA_AREA_FORMA", "area", { calc: "rampaForma2", ifc: X("OrcaPRO_Rampa", "AreaForma"), orc: Y("areaForma") }),
cb(T, "Cotas", "Comprimento do percurso", "RA_RAMPA_PERCURSO", "comprimento", { calc: "rampaPercurso", ifc: X("OrcaPRO_Rampa", "Comprimento"), orc: Y("comprimento") }),
cb(T, "Regras de cálculo", "NBR 9050 — faixa de inclinação", "RA_RAMPA_FAIXA", "texto", { calc: "rampaFaixa", filtro: false }),
cb(T, "Regras de cálculo", "Avisos e conferências", "RA_RAMPA_AVISOS", "texto", { calc: "rampaAvisos", filtro: false, tabela: false })
]
};
})();
ha(Z); ha(aa); ha(q); ha(r); ha(t); ha(s); ha(_);
var ia = { parede: "parede", laje: "laje", pilar: "pilar", viga: "viga", escada: "escada", guarda: "guarda", rampa: "rampa" };
function ja(Qa, Ra) {
var Sa = null;
if (Ra && typeof Ra.categoriaFam === "function") Sa = Ra.categoriaFam(Qa.famId);
else if (Ra && typeof Ra.familia === "function") { var Ta = Ra.familia(Qa.famId); Sa = Ta && Ta.categoria; }
if (Sa === "dispositivo_eletrico" || Sa === "luminaria" || Sa === "equipamento_eletrico") return Sa;
return Sa === "porta" || Sa === "janela" ? Sa : "generico";
}
function ka(Qa, Ra) {
var Sa = [];
l(Qa && Qa.caixas).forEach(function (Wa) {
if (!Wa) return;
var Xa = ia[Wa.tipo]; if (!Xa) return;
Sa.push({ id: String(Wa.id), categoria: Xa, origem: "caixa", el: Wa });
if (Xa === "escada" && Wa.escada) {
l(Wa.escada.lances).forEach(function (Ya, Za) { Sa.push({ id: Wa.id + ":lance:" + Za, categoria: "lance", origem: "escada", el: Wa, sub: Ya, hospedeiro: String(Wa.id) }); });
l(Wa.escada.prismas).filter(function (Ya) { return Ya.papel === "patamar"; }).forEach(function (Ya, Za) { Sa.push({ id: Wa.id + ":patamar:" + Za, categoria: "patamar", origem: "escada", el: Wa, sub: Ya, hospedeiro: String(Wa.id) }); });
if (Wa.escada.patamar) Sa.push({ id: Wa.id + ":patamar", categoria: "patamar", origem: "escada", el: Wa, sub: Wa.escada.patamar, hospedeiro: String(Wa.id) });
}
});
l(Qa && Qa.coberturas).forEach(function (Wa) { if (Wa) Sa.push({ id: String(Wa.id), categoria: "cobertura", origem: "cobertura", el: Wa }); });
l(Qa && Qa.forros).forEach(function (Wa) { if (Wa) Sa.push({ id: String(Wa.id), categoria: "forro", origem: "forro", el: Wa }); });
l(Qa && Qa.rodapes).forEach(function (Wa) { if (Wa && Wa.id != null) Sa.push({ id: String(Wa.id), categoria: "rodape", origem: "rodape", el: Wa }); });
l(Qa && Qa.telhados).forEach(function (Wa) { if (Wa) Sa.push({ id: String(Wa.id), categoria: "telhado", origem: "telhado", el: Wa }); });
l(Qa && Qa.bordas).forEach(function (Wa) { if (Wa) Sa.push({ id: String(Wa.id), categoria: "borda", origem: "borda", el: Wa }); });
l(Qa && Qa.platibandas).forEach(function (Wa) { if (Wa && Wa.ok) Sa.push({ id: String(Wa.id), categoria: "platibanda", origem: "platibanda", el: Wa }); });
l(Qa && Qa.fundacoes).forEach(function (Wa) { if (Wa) Sa.push({ id: String(Wa.id), categoria: "fundacao", origem: "fundacao", el: Wa }); });
l(Qa && Qa.familias).forEach(function (Wa) { if (Wa) Sa.push({ id: String(Wa.id), categoria: ja(Wa, Ra), origem: "familia", el: Wa }); });
l(Qa && Qa.ambientes).forEach(function (Wa) { if (Wa && Wa.id != null) Sa.push({ id: String(Wa.id), categoria: "ambiente", origem: "ambiente", el: Wa }); });
if (Ra && Ra.mep) {
var Ta = b("BimInst", "./biminst.js");
if (Ta && Ta.pecasRegistro) Ta.pecasRegistro(Qa, Ra.avaliarFam).forEach(function (Wa) { Sa.push({ id: Wa.id, categoria: Wa.categoria, origem: "mep", el: Wa.el }); });
}
var Ua = Qa && Qa.terreno, Va = { topossolido: "topossolido", subregiao: "subregiao", plataforma: "plataforma", divisa: "divisa", compTerreno: "componente_terreno" };
if (Ua) [].concat(l(Ua.topos), l(Ua.subregioes), l(Ua.plataformas), l(Ua.divisas), l(Ua.componentes)).forEach(function (Wa) { if (Wa && Wa.id != null && Va[Wa.tipo]) Sa.push({ id: String(Wa.id), categoria: Va[Wa.tipo], origem: "terreno", el: Wa }); });
return Sa;
}
function la(Qa) { return String(Math.round(Qa * 1000) / 10).replace(".", ","); }
function ma(Qa, Ra, Sa) {
if (!Qa) return null;
if (Qa._mep) return m(Qa._mep.tipoId);
if (Qa.famId != null && Qa.tipoNomeado != null) return String(Qa.tipoNomeado);
if (Ra === "porta" || Ra === "janela" || Ra === "generico" || Ra === "dispositivo_eletrico" || Ra === "luminaria" || Ra === "equipamento_eletrico") return String(Qa.famId) + "|" + (Sa && Sa.tipo ? Sa.tipo.id : m(Qa.tipoId));
if (Qa.tipoNomeado != null) return String(Qa.tipoNomeado);
if (Ra === "parede") return Qa.tipoParede && Qa.tipoParede.id ? String(Qa.tipoParede.id) : "auto:e" + la(d(Qa.espessura, 0));
if (Ra === "laje") return Qa.tipoLaje && Qa.tipoLaje.id ? String(Qa.tipoLaje.id) : "auto:e" + la(d(Qa.altura, 0));
if (Ra === "pilar" || Ra === "viga") return "auto:" + (Qa.material || "concreto") + "|" + (Qa.perfilRotulo || (Qa.perfil && Qa.perfil.cat) || (Qa.perfil ? Qa.perfil.forma : la(d(Qa.comprimento, 0)) + "x" + la(d(Qa.espessura, 0))));
if (Ra === "escada") { var Ta = Qa.escada && Qa.escada.par; return Ta && Ta.tipoId ? String(Ta.tipoId) : "auto:escada"; }
if (Ra === "guarda") return "auto:guarda";
if (Ra === "cobertura") return "auto:cobertura";
if (Ra === "forro") return Qa.tipoForro && Qa.tipoForro.id ? String(Qa.tipoForro.id) : (Qa.tipoId ? String(Qa.tipoId) : "auto:forro");
if (Ra === "telhado") return Qa.tipoTelhado && Qa.tipoTelhado.id ? String(Qa.tipoTelhado.id) : (Qa.tipoId ? String(Qa.tipoId) : "auto:telhado");
if (Ra === "borda") return "auto:borda:" + m(Qa.tipoBorda);
if (Ra === "platibanda") return "auto:platibanda";
if (Ra === "rodape") return "auto:rodape";
if (Ra === "fundacao") return "auto:" + m(Qa.tipoFundacao) + "|" + oa(Qa);
return "auto:" + Ra;
}
function na(Qa, Ra, Sa, Ta) {
var Ua = b("BimArq", "./bimarq.js");
if (Qa && Qa._mep) return m(Qa._mep.tipoNome);
if (Ra === "dispositivo_eletrico" || Ra === "luminaria" || Ra === "equipamento_eletrico") return Sa && Sa.tipo ? m(Sa.tipo.nome) : m(Qa.tipoId);
if (Ra === "porta" || Ra === "janela" || Ra === "generico") return Sa && Sa.tipo ? m(Sa.tipo.nome) : m(Qa.tipoId);
if (Ra === "parede") return Qa.tipoParede && Qa.tipoParede.rotulo ? m(Qa.tipoParede.rotulo) : "Parede " + la(d(Qa.espessura, 0)) + " cm";
if (Ra === "laje") return Qa.tipoLaje && Qa.tipoLaje.rotulo ? m(Qa.tipoLaje.rotulo) : "Laje " + la(d(Qa.altura, 0)) + " cm";
if (Ra === "pilar" || Ra === "viga") {
if (Qa.perfilRotulo) return m(Qa.perfilRotulo);
return la(d(Qa.comprimento, 0)) + " × " + la(d(Ra === "pilar" ? Qa.espessura : Qa.altura, 0)) + " cm";
}
if (Ra === "escada") { var Va = Qa.escada && Qa.escada.par; return Ua && Ua.tipoEscada ? Ua.tipoEscada(Va && Va.tipoId).rotulo : "Escada"; }
if (Ra === "guarda") { var Wa = Qa.guarda && Qa.guarda.par; return "Guarda-corpo " + la(d(Wa && Wa.altura, 1.1)) + " cm"; }
if (Ra === "cobertura") return "Cobertura " + la(d(Qa.espessura, 0)) + " cm";
if (Ra === "forro") return Qa.tipoForro && Qa.tipoForro.rotulo ? m(Qa.tipoForro.rotulo) : "Forro";
if (Ra === "rampa") { var Xa = Qa.rampa && Qa.rampa.par; return "Rampa " + String(d(Xa && Xa.inclinacao, 8.33)).replace(".", ",") + " %"; }
if (Ra === "telhado") return Qa.tipoTelhado && Qa.tipoTelhado.rotulo ? m(Qa.tipoTelhado.rotulo) : "Telhado";
if (Ra === "platibanda") return "Platibanda";
if (Ra === "rodape") return "Rodapé";
if (Ra === "borda") return ({ calha: "Calha", rufo: "Rufo", testeira: "Testeira", intradorso: "Intradorso" })[Qa.tipoBorda] || "Borda";
if (Ra === "fundacao") return (Qa.rotuloTipo || "Fundação") + " " + oa(Qa);
return Ra;
}
function oa(Qa) {
var Ra = Qa.tipoFundacao;
if (Ra === "estaca") return "Ø " + la(d(Qa.diametro, 0)) + " cm × " + String(f(d(Qa.comprimentoEstaca, 0))).replace(".", ",") + " m";
if (Ra === "tubulao") return "fuste Ø " + la(d(Qa.diametro, 0)) + " cm, base " + la(d(Qa.comprimento, 0)) + " cm × " + String(f(d(Qa.comprimentoEstaca, 0))).replace(".", ",") + " m";
if (Ra === "radier") return "e = " + la(d(Qa.altura, 0)) + " cm";
if (Ra === "baldrame" || Ra === "corrida") return la(d(Qa.largura, 0)) + " × " + la(d(Qa.altura, 0)) + " cm";
var Sa = la(d(Qa.largura, 0)) + " × " + la(d(Qa.comprimento, 0)) + " × " + la(d(Qa.altura, 0)) + " cm";
if (Ra === "bloco") Sa += ", " + Math.round(d(Qa.nEstacas, 1)) + " estaca(s) Ø " + la(d(Qa.diametro, 0));
return Sa;
}
function pa(Qa) {
if (!Qa) return null;
if (Qa.perfil) { var Ra = b("PerfisAco", "./perfisaco.js"); return Ra ? Ra.paraPerfil(Qa.perfil) : null; }
var Sa = b("BimArq", "./bimarq.js");
if (Qa.forma && Sa && Sa.PERFIS[Qa.forma]) {
var Ta = { forma: Qa.forma };
Sa.PERFIS[Qa.forma].campos.forEach(function (Ua) { if (e(Number(Qa[Ua[0]]))) Ta[Ua[0]] = Number(Qa[Ua[0]]); });
return Sa.secao(Ta).ok ? Ta : null;
}
return null;
}
function qa(Qa, Ra, Sa) {
var Ta = b("BimArq", "./bimarq.js"), Ua = (Sa && Sa.valores) || {};
if (!Ta || !Qa || !Qa.b2) return false;
if (Ra === "pilar" || Ra === "viga") {
var Va = {}, Wa = pa(Ua);
if (Wa) Va.perfil = Wa;
if (Ua.material && Ta.MATERIAIS[Ua.material]) Va.material = Ua.material;
return Object.keys(Va).length ? Ta.ajustar(Qa, Va) : false;
}
if (Ra === "laje" && e(Number(Ua.espessura)) && Number(Ua.espessura) >= 0.03) return Ta.ajustar(Qa, { tipoLaje: { id: Sa.id, rotulo: Sa.nome || "", espessura: Number(Ua.espessura) } });
if (Ra === "parede" && (Ua.wfEspac != null || Ua.wfOsbE != null || Ua.wfCanto != null || Ua.wfPregoBorda != null)) {
var Xa = {};
if (Ua.wfEspac != null && Ua.wfEspac !== "") Xa.espac = Number(String(Ua.wfEspac).replace(",", "."));
if (Ua.wfPregoBorda != null && Ua.wfPregoBorda !== "") Xa.espOsbBorda = Number(String(Ua.wfPregoBorda).replace(",", "."));
if (Ua.wfOsbE != null && Ua.wfOsbE !== "") Xa.osbE = Number(String(Ua.wfOsbE).replace(",", "."));
if (Ua.wfCanto != null && Ua.wfCanto !== "") Xa.canto = /bloco/i.test(String(Ua.wfCanto)) ? "bloco" : "3montantes";
var Ya = Object.keys(Xa).length ? Ta.ajustar(Qa, { wf: Xa }) : false;
if (Ya) return Ya;
}
if (Ra === "parede" && (Ua.virarExtremidades != null || Ua.virarInsercoes != null)) {
var Za = {}; if (Ua.virarExtremidades != null) Za.ext = Ua.virarExtremidades; if (Ua.virarInsercoes != null) Za.ins = Ua.virarInsercoes;
return Ta.ajustar(Qa, { virar: Za });
}
if (Ra === "escada") {
var _a = {};
["emax", "pmin", "piso", "larguraMin"].forEach(function (ab) { if (e(Number(Ua[ab])) && Ua[ab] !== null && Ua[ab] !== "") _a[ab] = Number(Ua[ab]); });
if (Ua.regra != null && Ua.regra !== "") _a.regra = String(Ua.regra);
return Object.keys(_a).length ? Ta.ajustar(Qa, { escada: _a }) : false;
}
if (Ra === "guarda") {
var $a = {};
["altura", "espac"].forEach(function (ab) { if (e(Number(Ua[ab])) && Ua[ab] !== null && Ua[ab] !== "") $a[ab] = Number(Ua[ab]); });
["c1Altura", "c1Desloc", "c2Altura", "c2Desloc"].forEach(function (ab) { if (e(Number(Ua[ab])) && Ua[ab] !== null && Ua[ab] !== "") $a[ab] = Number(Ua[ab]); });
return Object.keys($a).length ? Ta.ajustar(Qa, { guarda: $a }) : false;
}
return false;
}
function ra(Qa, Ra) { return (Qa.caixas && Qa.caixas[Ra]) || (Qa.fams && Qa.fams[Ra]) || (Qa.cobs && Qa.cobs[Ra]) || (Qa.vols && Qa.vols[Ra]) || (Qa.forros && Qa.forros[Ra]) || (Qa.p11 && Qa.p11.el[Ra]) ||
(Qa.telhados && Qa.telhados[Ra]) || (Qa.bordas && Qa.bordas[Ra]) || (Qa.fundacoes && Qa.fundacoes[Ra]) || (Qa.cob && Qa.cob.plat && Qa.cob.plat[Ra]) || null; }
function sa(Qa) { if (!Qa) return null; if (Qa.planos) return "cobertura"; if (!Qa.tipo && Qa.telhado != null && !Qa.contorno && !Qa.tipoBorda && !Qa.arestasCalha) return "platibanda"; if (Qa.tipo === "forro" || Qa.tipo === "rodape" || Qa.tipo === "telhado" || Qa.tipo === "borda" || Qa.tipo === "fundacao") return Qa.tipo; return ia[Qa.tipo] || null; }
var ta = ["marca", "comentarios", "imagem", "faseCriada", "faseDemolida", "materialProj"];
var ua = { marca: 24, comentarios: 300, imagem: 300, faseCriada: 40, faseDemolida: 40, materialProj: 60 };
function va(Qa) { return Qa < 10 ? "0" + Qa : String(Qa); }
function wa(Qa, Ra) {
var Sa = b("BimConstruirDemolir", "./bimconstruirdemolir.js"), Ta = Ra && typeof Ra.avaliarFam === "function" ? Ra.avaliarFam : null;
if (!Sa || !Sa.codigos || !Qa || !l(Qa.familias).length) return null;
try { return Sa.codigos(Qa, { avaliarFam: Ta, deps: Ra }); } catch (Ua) { return null; }
}
function xa(Qa, Ra) {
var Sa = {}, Ta = {}, Ua = [];
Qa.forEach(function (Va) { var Wa = aa[Va.categoria]; if (!Wa || !Wa.prefixo || Wa.virtual) return; (Sa[Va.categoria] = Sa[Va.categoria] || []).push(Va); });
Object.keys(Sa).forEach(function (Va) {
var Wa = {}, Xa = aa[Va].prefixo, Ya = 1;
function Za(_a) { return Ra && Ra[_a] ? Ra[_a].chave : null; }
Sa[Va].forEach(function (_a) {
var $a = _a.el && _a.el.marca && !(_a.el.marcaLote && Za(_a.id)) ? m(_a.el.marca) : "";
if (!$a) return;
if (Wa[$a]) { if (!Za(_a.id) || Za(_a.id) !== Za(Wa[$a])) Ua.push("Marca \"" + $a + "\" repetida em " + aa[Va].nome + " (" + Wa[$a] + " e " + _a.id + ")" + (Za(_a.id) ? ", que são de modelo ou medida diferente." : ".")); }
else Wa[$a] = _a.id;
});
Sa[Va].forEach(function (_a) {
if (Za(_a.id)) { Ta[_a.id] = Ra[_a.id].daPeca || Ra[_a.id].marca; return; }
if (_a.el && _a.el.marca) return;
while (Wa[Xa + va(Ya)]) Ya++;
Ta[_a.id] = Xa + va(Ya); Wa[Xa + va(Ya)] = _a.id; Ya++;
});
});
return { marcas: Ta, avisos: Ua };
}
function ya(Qa) { return /^[A-Za-zÀ-ÿ_][A-Za-zÀ-ÿ0-9_]*$/.test(m(Qa)); }
function za(Qa) {
var Ra = b("Familia", "./familia.js"), Sa = l(Qa), Ta = {}, Ua = [], Va = {};
Sa.forEach(function (Za) {
if (!Za || !ya(Za.nome)) { Ua.push("global com nome inválido: \"" + m(Za && Za.nome) + "\""); return; }
var _a = String(Za.nome).toLowerCase();
if (Ta[_a]) { Ua.push("global \"" + Za.nome + "\" repetida"); return; }
Ta[_a] = Za;
});
var Wa = {};
function Xa(Za, _a) {
if (Wa[Za] === 2) return;
if (Wa[Za] === 1) { Ua.push("as globais dependem umas das outras em círculo: " + _a.concat([Za]).join(" → ")); Va[Za] = NaN; return; }
Wa[Za] = 1;
var $a = Ta[Za], ab;
if ($a.formula != null && String($a.formula).trim() !== "") {
if (!Ra) { Ua.push("o avaliador de fórmula (js/familia.js) não carregou"); ab = NaN; }
else {
try {
Ra.referencias(String($a.formula)).forEach(function (cb) { var db = cb.toLowerCase(); if (Ta[db]) Xa(db, _a.concat([Za])); });
var bb = {}; Object.keys(Va).forEach(function (cb) { if (e(Va[cb])) bb[cb] = Va[cb]; });
ab = Ra.formula(String($a.formula), bb);
} catch (cb) { Ua.push("global \"" + $a.nome + "\": " + (cb && cb.message)); ab = NaN; }
}
} else ab = d($a.valor, NaN);
Va[Za] = ab; Wa[Za] = 2;
}
Object.keys(Ta).forEach(function (Za) { Xa(Za, []); });
var Ya = {};
Object.keys(Ta).forEach(function (Za) { Ya[Ta[Za].nome] = Va[Za]; });
return { ok: !Ua.length, valores: Ya, erros: Ua };
}
function Aa(Qa) {
Qa = Qa || {};
var Ra = [], Sa = [], Ta = {}, Ua = {};
l(Qa.parametros).forEach(function (Wa, Xa) {
var Ya = "parâmetro " + (Xa + 1);
if (!Wa || !m(Wa.nome).trim()) { Sa.push(Ya + ": sem nome"); return; }
var Za = m(Wa.id || Wa.nome).trim().replace(/\s+/g, "_").slice(0, 40);
if (!r[Wa.dado]) { Sa.push(Ya + " (\"" + Wa.nome + "\"): tipo de dado \"" + m(Wa.dado) + "\" desconhecido"); return; }
if (Wa.lado !== "tipo" && Wa.lado !== "instancia") { Sa.push(Ya + " (\"" + Wa.nome + "\"): lado deve ser tipo ou instancia"); return; }
var _a = l(Wa.categorias).filter(function ($a) { return aa[$a] && !aa[$a].virtual; });
if (!_a.length) { Sa.push(Ya + " (\"" + Wa.nome + "\"): nenhuma categoria válida"); return; }
if (Ta[Za] || Ua[m(Wa.nome).trim().toLowerCase()]) { Sa.push(Ya + " (\"" + Wa.nome + "\"): repetido"); return; }
Ta[Za] = 1; Ua[m(Wa.nome).trim().toLowerCase()] = 1;
Ra.push({ id: Za, nome: m(Wa.nome).trim().slice(0, 80), dado: Wa.dado, lado: Wa.lado, categorias: _a,
grupo: q.indexOf(Wa.grupo) >= 0 ? Wa.grupo : "Parâmetros do projeto",
padrao: p(Wa.padrao) ? Wa.padrao : null, formula: Wa.formula != null && String(Wa.formula).trim() ? String(Wa.formula).slice(0, 300) : null });
});
var Va = l(Qa.globais).filter(function (Wa) { return Wa && ya(Wa.nome); }).map(function (Wa) {
var Xa = { nome: String(Wa.nome) };
if (Wa.formula != null && String(Wa.formula).trim()) Xa.formula = String(Wa.formula).slice(0, 300); else Xa.valor = d(Wa.valor, 0);
return Xa;
});
return { parametros: Ra, globais: Va, erros: Sa };
}
function Ba(Qa) {
return ha({
id: "PROJ:" + Qa.id, nome: Qa.nome, grupo: Qa.grupo, lado: Qa.lado, dado: Qa.dado, un: r[Qa.dado].un,
leitura: !!Qa.formula, fonte: "projeto", campo: Qa.id, calc: null, faixa: null, padrao: Qa.padrao, opcoes: null, casas: null,
ifc: { pset: "Pset_OrcaPRO_Projeto", prop: Qa.nome }, orc: null, tabela: true, filtro: true, identificador: false,
escrita: Qa.formula ? null : (Qa.lado === "tipo" ? "ajustarTipo.valores.param:" + Qa.id : "marcar.params." + Qa.id), revit: null, formula: Qa.formula
});
}
function Ca(Qa, Ra, Sa, Ta) {
return ha({ id: Qa, nome: Ra, grupo: "Dados de identidade", lado: "tipo", dado: "texto", un: "", leitura: true, fonte: "autoria", campo: Sa, calc: null, faixa: null, padrao: null, opcoes: null,
casas: null, ifc: { pset: "OrcaPRO_Identidade", prop: Ta }, orc: null, tabela: true, filtro: false, identificador: false, escrita: null, revit: null });
}
var Da = [Ca("ORCAPRO_FAMILIA_CRIADA_NO", "Criada no", "app", "CriadaNo"), Ca("ORCAPRO_FAMILIA_CRIADOR", "Criador", "criador", "Criador")];
function Ea(Qa) {
return l(Qa && Qa.parametros).filter(function (Ra) { return Ra && ya(Ra.nome) && (!ga(Ra.nome, Qa) || (!!Qa.medidasNaPeca && Ra.escopo === "instancia")); }).map(function (Ra) {
var Sa = r[Ra.tipoDado] ? Ra.tipoDado : "numero";
var Ta = !!Ra.importado, Ua = (Ta || !!Ra.opcoes) && Array.isArray(Ra.opcoes) && Ra.opcoes.length, Va = !!Ra.formula || (Ta && !!Ra.somenteLeitura);
if (Ua) Sa = "lista";
return ha({
id: "FAM:" + Ra.nome, nome: Ta && Ra.rotulo ? String(Ra.rotulo) : String(Ra.nome).replace(/_/g, " "), grupo: m(Ra.grupo) || "Outros", lado: Ra.escopo === "tipo" ? "tipo" : "instancia",
dado: Sa, un: Ta && Sa === "numero" && Ra.unidade ? String(Ra.unidade) : r[Sa].un, leitura: Va, fonte: "familia", campo: Ra.nome, calc: null, faixa: null, padrao: null, opcoes: Ua ? Ra.opcoes.slice() : null, casas: null,
ifc: null, orc: null, tabela: true, filtro: true, identificador: false,
escrita: Va ? null : (Ra.escopo === "tipo" ? "ajustarTipo.valores.fam:" + Ra.nome : "instancia.inst." + Ra.nome), revit: null
});
});
}
function Fa(Qa, Ra) {
var Sa = (Math.round(Qa * Math.pow(10, Ra)) / Math.pow(10, Ra)).toFixed(Ra), Ta = Sa.charAt(0) === "-";
if (Ta) Sa = Sa.slice(1);
var Ua = Sa.split("."), Va = Ua[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (Ta ? "-" : "") + Va + (Ua[1] ? "," + Ua[1] : "");
}
function Ga(Qa, Ra) {
if (Qa == null || Qa === "") return "";
var Sa = r[Ra && Ra.dado] || r.texto;
if (Ra && Ra.dado === "simnao") return Qa ? "Sim" : "Não";
if (!Sa.num) return String(Qa);
var Ta = Number(Qa); if (!isFinite(Ta)) return "";
var Ua = Ra.casas != null ? Ra.casas : Sa.casas;
if (Ra.dado === "comprimento" && Ra.casas == null && Math.abs(Ta * 100 - Math.round(Ta * 100)) > 1e-6) Ua = 3;
var Va = Ra.un != null ? Ra.un : Sa.un;
return Fa(Ta, Ua) + (Va ? (Va === "°" ? "" : " ") + Va : "");
}
function Ha(Qa, Ra) {
if (Ra == null) return null;
var Sa = l(Qa); for (var Ta = 0; Ta < Sa.length; Ta++) if (Sa[Ta] && String(Sa[Ta].id) === String(Ra)) return Sa[Ta];
return null;
}
function Ia(Qa) { return (Qa && Qa.projeto && Qa.projeto.tipos) || {}; }
function Ja(Qa, Ra, Sa) {
var Ta = l(Ia(Qa)[Ra]); for (var Ua = 0; Ua < Ta.length; Ua++) if (String(Ta[Ua].id) === String(Sa)) return Ta[Ua];
return null;
}
function Ka(Qa, Ra) {
var Sa = aa[Qa]; if (!Sa) return [];
var Ta = Sa.comum === true ? Z : (Sa.comum === "leitura" ? Z.filter(function (Ua) { return Ua.fonte === "derivado" && Ua.leitura; }) : []);
return Sa.defs.concat(Ta).concat(Ra || []);
}
function La(Qa, Ra) {
var Sa;
if (Qa.fonte === "derivado") Sa = Q[Qa.calc] ? Q[Qa.calc](Ra) : null;
else if (Qa.fonte === "op") { var Ta = Ra.el || {}; Sa = Qa.campo && o(Ta, Qa.campo) ? Ta[Qa.campo] : null; if ((Sa == null || Sa === "") && Qa.padrao != null) Sa = Qa.padrao; }
else if (Qa.fonte === "tipo") {
var Ua = Ra.tipo && Ra.tipo.valores;
if (Qa.campo && Ua && o(Ua, Qa.campo) && Ua[Qa.campo] !== null && Ua[Qa.campo] !== "") Sa = Ua[Qa.campo];
else if (Qa.calc && Q[Qa.calc]) Sa = Q[Qa.calc](Ra);
else Sa = Qa.padrao;
} else if (Qa.fonte === "projeto") {
if (Qa.formula) {
var Va = b("Familia", "./familia.js");
try { Sa = Va ? Va.formula(Qa.formula, Ra.globais || {}) : null; } catch (Ya) { Sa = null; }
} else if (Qa.lado === "tipo") { var Wa = Ra.tipo && Ra.tipo.valores; Sa = Wa && o(Wa, "param:" + Qa.campo) ? Wa["param:" + Qa.campo] : Qa.padrao; }
else { var Xa = Ra.el && Ra.el.params; Sa = Xa && o(Xa, Qa.campo) ? Xa[Qa.campo] : Qa.padrao; }
} else if (Qa.fonte === "familia") Sa = Ra.av && Ra.av.valores && o(Ra.av.valores, Qa.campo) ? Ra.av.valores[Qa.campo] : null;
else if (Qa.fonte === "autoria") Sa = Ra.autoria && Ra.autoria[Qa.campo] ? Ra.autoria[Qa.campo] : null;
return Sa === undefined ? null : Sa;
}
function Ma(Qa) { return Qa != null && Qa !== ""; }
function Na(Qa, Ra) {
if (Qa.fonte === "op") return !!Qa.campo && o(Ra.el || {}, Qa.campo) && Ma(Ra.el[Qa.campo]);
if (Qa.fonte === "tipo") { var Sa = Ra.tipo && Ra.tipo.valores; return !!Qa.campo && !!Sa && o(Sa, Qa.campo) && Ma(Sa[Qa.campo]); }
if (Qa.fonte === "projeto") return !Qa.formula;
if (Qa.fonte === "familia") return !!Ra.av && !!Ra.av.valores && o(Ra.av.valores, Qa.campo);
return false;
}
var Oa = ["area", "areaBruta", "volume", "comprimento", "areaForma", "areaProjecao", "areaFora", "areaDentro", "massa", "quantidade"];
var Pa = {
GRUPOS: q, DADOS: r, FASES: s, FAIXA: t, COMUM: Z, REGISTRO: aa, CALC: Q, FORA: _,
catFamilia: ja,
categorias: function () { return Object.keys(aa); },
definicoes: function (Qa) { return Ka(Qa); },
definicao: function (Qa, Ra) { var Sa = Ka(Qa); for (var Ta = 0; Ta < Sa.length; Ta++) if (Sa[Ta].id === Ra) return Sa[Ta]; return null; },
porMedida: function (Qa, Ra) { return Ka(Qa).filter(function (Sa) { return Sa.orc && Sa.orc.medida === Ra; })[0] || null; },
defsMedida: function (Qa, Ra) { return Ka(Qa).filter(function (Sa) { return Sa.orc && Sa.orc.medida === Ra; }); },
medidasOrc: function (Qa, Ra) {
var Sa = {}; Ka(Qa).forEach(function (Ta) { if (Ta.orc && Ta.orc.medida && (!Ta.so || Ra)) Sa[Ta.orc.medida] = 1; });
return Oa.filter(function (Ta) { return Sa[Ta]; }).concat(Object.keys(Sa).filter(function (Ta) { return Oa.indexOf(Ta) < 0; }));
},
quantidade: function (Qa, Ra) {
var Sa = l(Qa && Qa.params);
for (var Ta = 0; Ta < Sa.length; Ta++) { var Ua = Sa[Ta]; if (Ua.def.orc && Ua.def.orc.medida === Ra && e(Ua.valor) && !(Ua.def.orcSoAco && !e(Ua.valorOrc))) return { def: Ua.def, valor: Ua.valor, valorOrc: e(Ua.valorOrc) ? Ua.valorOrc : Ua.valor }; }
return null;
},
formatar: Ga,
tipoIdDe: ma,
perfilDoTipo: pa,
aplicarTipo: qa,
pecas: ka,
resolver: function (Qa, Ra) {
Ra = Ra || {};
var Sa = b("BimEdit", "./bimedit.js"), Ta = b("BimArq", "./bimarq.js"), Ua = b("PerfisAco", "./perfisaco.js"), Va = b("BimPintar", "./bimpintar.js");
var Wa = typeof Ra.avaliarFam === "function" ? Ra.avaliarFam : null;
var Xa = Sa && Wa ? Sa.vaosDasParedes(Qa, Wa) : {};
if (Ra.areaVaos) Object.keys(Ra.areaVaos).forEach(function (mb) { if (e(Ra.areaVaos[mb])) Xa[mb] = { areaVaos: Ra.areaVaos[mb] }; });
var Ya = b("BimGraute", "./bimgraute.js"), Za = null;
try { if (Ya && Ya.calcular && l(Qa && Qa.caixas).some(function (mb) { return mb && mb.graute && mb.graute.ativo; })) Za = Ya.calcular(Qa, Xa); } catch (mb) { Za = null; }
var _a = ka(Qa, Ra), $a = wa(Qa, Ra), ab = xa(_a, $a), bb = ab.avisos.slice();
var cb = Aa(Ra.projeto || {}), db = za(cb.globais);
cb.erros.forEach(function (mb) { bb.push(mb); }); db.erros.forEach(function (mb) { bb.push(mb); });
var eb = {}; Object.keys(db.valores).forEach(function (mb) { if (e(db.valores[mb])) eb[mb] = db.valores[mb]; });
var fb = {}; cb.parametros.forEach(function (mb) { mb.categorias.forEach(function (nb) { (fb[nb] = fb[nb] || []).push(Ba(mb)); }); });
var gb = {}, hb = {};
function ib(mb, nb, ob, pb) {
var qb = aa[mb]; if (!qb || !qb.prefixo) return null;
var rb = mb + "|" + nb; if (hb[rb]) return hb[rb];
if ($a && $a[pb] && $a[pb].auto && !(ob && ob.valores && ob.valores.marcaTipo)) return (hb[rb] = $a[pb].auto);
var sb = gb[mb] || (gb[mb] = { n: 0, usadas: {} });
l(Ia(Qa)[mb]).forEach(function (tb) { if (tb.valores && tb.valores.marcaTipo) sb.usadas[m(tb.valores.marcaTipo)] = 1; });
if (ob && ob.valores && ob.valores.marcaTipo) return (hb[rb] = m(ob.valores.marcaTipo));
do { sb.n++; } while (sb.usadas[qb.prefixo + "-" + sb.n]);
sb.usadas[qb.prefixo + "-" + sb.n] = 1;
return (hb[rb] = qb.prefixo + "-" + sb.n);
}
var jb = {}, kb = [], lb = {};
_a.forEach(function (mb) {
var nb = mb.el, ob = aa[mb.categoria], pb = null;
if (mb.origem === "familia" && Wa) {
var qb = JSON.stringify([nb.famId, nb.tipoId, nb.inst]);
pb = o(jb, qb) ? jb[qb] : (jb[qb] = Wa(nb.famId, nb.tipoId, nb.inst));
}
var rb = ma(nb, mb.categoria === "lance" || mb.categoria === "patamar" ? "escada" : mb.categoria, pb);
var sb = Ja(Qa, mb.categoria, rb);
var tb = mb.origem === "familia" && nb.host && Qa ? (function () { var Gb = l(Qa.caixas).filter(function (Hb) { return Hb && String(Hb.id) === String(nb.host.id); })[0]; return Gb ? Gb.nivelId : null; })() : nb.nivelId;
var ub = {
el: nb, sub: mb.sub || null, cat: mb.categoria, reg: ob, av: pb,
m: mb.origem === "familia" || mb.origem === "ambiente" || mb.origem === "mep" || !Sa ? null : Sa.medidasDe(nb, Xa[nb.id] ? Xa[nb.id].areaVaos : 0, true),
areaVaos: Xa[nb.id] ? Xa[nb.id].areaVaos : 0,
camadas: mb.categoria === "parede" && Ta && nb.tipoParede ? Ta.camadasDe(nb, Xa[nb.id] ? Xa[nb.id].areaVaos : 0, Xa[nb.id] ? Xa[nb.id].aceitos : null) : null,
virada: mb.categoria === "parede" && Ta && Ta.areasVirada && nb.virar ? Ta.areasVirada(nb, Xa[nb.id] ? Xa[nb.id].aceitos : null) : null,
linhasLoc: Ta && Ta.LINHAS_LOC ? Ta.LINHAS_LOC : null,
pinturas: nb && (nb.pinturas || nb.revests) && Va ? Va.regioes(nb, Xa[nb.id] ? Xa[nb.id].aceitos : null) : null,
graute: mb.categoria === "parede" && Za && nb ? Za.paredes[nb.id] || null : null,
sec: (mb.categoria === "pilar" || mb.categoria === "viga") && nb.perfil && Ta ? Ta.secao(nb.perfil) : null,
catPerfil: (mb.categoria === "pilar" || mb.categoria === "viga") && nb.perfil && nb.perfil.cat && Ua ? Ua.obter(nb.perfil.cat) : null,
perfis: Ta ? Ta.PERFIS : {}, materiais: Ta ? Ta.MATERIAIS : {},
nivel: Ha(Ra.niveis, tb), nivelSup: Ha(Ra.niveis, mb.origem === "ambiente" ? (nb.calc && nb.calc.limiteSuperior) : nb.restricaoSuperior),
tipo: sb, tipoId: rb,
tipoNome: sb && sb.nome ? sb.nome : na(nb, mb.categoria === "lance" || mb.categoria === "patamar" ? "escada" : mb.categoria, pb, Ra),
familiaNome: nb && nb.tipoParede && nb.tipoParede.fech ? "Fechamento de fachada" : ob && ob.familia ? ob.familia : (mb.origem === "familia" ? (typeof Ra.nomeFam === "function" ? Ra.nomeFam(nb.famId) : null) || m(nb.famId) : (nb && nb._mep ? m(nb._mep.familia) : null)),
marcaAuto: ab.marcas[mb.id] || null, marcaDaPlanta: !!($a && $a[mb.id] && (mb.categoria === "porta" || mb.categoria === "janela")),
marcaTipoAuto: ib(mb.categoria, rb, sb, mb.id),
ifcGuid: typeof Ra.ifcGuid === "function" ? Ra.ifcGuid(mb) : null,
globais: eb
};
if (mb.origem !== "familia" && mb.origem !== "ambiente" && mb.origem !== "mep" && (mb.categoria === "pilar" || mb.categoria === "viga" || mb.categoria === "laje" || mb.categoria === "fundacao")) {
if (typeof Ra.concAco === "function" && mb.categoria !== "fundacao") { try { ub.concAco = Ra.concAco(mb.id); } catch (Gb) { ub.concAco = null; } }
if (typeof Ra.pesoUsuario === "function") ub.pesoUsuarioDe = Ra.pesoUsuario;
if (typeof Ra.nomeMaterialProj === "function" && nb && nb.materialProj) { try { ub.materialNome = Ra.nomeMaterialProj(nb.materialProj); } catch (Gb) { ub.materialNome = null; } }
}
if (mb.categoria === "patamar" && mb.sub && Ta) ub.subArea = Math.abs(Ta.areaSinal(l(mb.sub.pts).map(function (Gb) { return [Gb.x, Gb.z]; })));
var vb = (fb[mb.categoria] || []).slice();
if (mb.origem === "familia" && typeof Ra.familia === "function") {
var wb = Ra.familia(nb.famId), xb = wb ? b("FamAutoria", "./famautoria.js") : null;
vb = vb.concat(Ea(wb)); if (xb) { ub.autoria = xb.de(wb); vb = vb.concat(Da); }
}
var yb = null;
function zb() {
if (yb) return yb;
yb = {}; Object.keys(ub).forEach(function (Gb) { yb[Gb] = ub[Gb]; });
yb.m = mb.origem === "familia" || !Sa ? null : Sa.medidasDe(nb, Xa[nb.id] ? Xa[nb.id].areaVaos : 0);
yb.regua = true;
return yb;
}
var Ab = !!(nb && nb.tipoParede && nb.tipoParede.fech);
var Bb = Ka(mb.categoria, vb).filter(function (Gb) { return !(Ab && w.test(Gb.id)) && (!Gb.so || (Gb.so === "conjunto" && !!(nb && nb.conjunto)) || (Gb.so === "concreto" && !!C(ub))); }).map(function (Gb) {
var Hb = La(Gb, ub), Ib = { def: Gb, valor: Hb, texto: Ga(Hb, Gb), usuario: Na(Gb, ub) };
if (Gb.orc && e(Hb) && !(Gb.orcSoAco && !B(ub))) Ib.valorOrc = La(Gb, zb());
return Ib;
});
if (pb && pb.importada) {
var Cb = {};
Bb.forEach(function (Gb) { var Hb = String(Gb.def.nome).toLowerCase() + "|" + Gb.def.lado; (Cb[Hb] = Cb[Hb] || []).push(Gb); });
var Db = [];
Object.keys(Cb).forEach(function (Gb) {
var Hb = Cb[Gb]; if (Hb.length < 2) return;
var Ib = function (Kb) { return Kb.valor != null && Kb.valor !== ""; };
var Jb = Hb.filter(function (Kb) { return Kb.def.fonte !== "familia" && Ib(Kb) && (Kb.usuario || Kb.def.fonte === "derivado"); })[0] ||
Hb.filter(function (Kb) { return Kb.def.fonte === "familia"; })[0] || Hb[0];
Hb.forEach(function (Kb) { if (Kb !== Jb) Db.push(Kb); });
});
if (Db.length) Bb = Bb.filter(function (Gb) { return Db.indexOf(Gb) < 0; });
}
var Eb = {}; Bb.forEach(function (Gb) { Eb[Gb.def.id] = Gb; });
if (pb && pb.importada && l(pb.avisos).length) l(pb.avisos).forEach(function (Gb) { bb.push("Família importada (peça " + mb.id + "): " + Gb + "."); });
var Fb = { id: mb.id, categoria: mb.categoria, nomeCategoria: ob ? ob.nome : mb.categoria, origem: mb.origem, hospedeiro: mb.hospedeiro || null,
tipoId: rb, tipoNome: ub.tipoNome, marca: Eb.ALL_MODEL_MARK ? Eb.ALL_MODEL_MARK.valor : null, params: Bb, porId: Eb };
if ($a && $a[mb.id] && (mb.categoria === "porta" || mb.categoria === "janela")) Fb.chaveMarca = $a[mb.id].chave;
kb.push(Fb); lb[mb.id] = Fb;
});
return { pecas: kb, porId: lb, avisos: bb, globais: db.valores };
},
secoes: function (Qa, Ra) {
var Sa = (Ra && Ra.lado) || "instancia", Ta = {}, Ua = [];
l(Qa && Qa.params).forEach(function (Va) {
if (Sa !== "todos" && Va.def.lado !== Sa) return;
if (!Ta[Va.def.grupo]) { Ta[Va.def.grupo] = []; Ua.push(Va.def.grupo); }
Ta[Va.def.grupo].push(Va);
});
Ua.sort(function (Va, Wa) {
var Xa = q.indexOf(Va), Ya = q.indexOf(Wa);
if (Xa < 0) Xa = q.length; if (Ya < 0) Ya = q.length;
return Xa - Ya;
});
return Ua.map(function (Va) { return { grupo: Va, itens: Ta[Va] }; });
},
valor: function (Qa, Ra) { var Sa = Qa && Qa.porId && Qa.porId[Ra]; return Sa ? Sa.valor : undefined; },
texto: function (Qa, Ra) { var Sa = Qa && Qa.porId && Qa.porId[Ra]; return Sa ? Sa.texto : undefined; },
tipos: function (Qa, Ra, Sa) {
var Ta = [], Ua = {};
l(Ia(Qa)[Ra]).forEach(function (Va) { Ua[Va.id] = Ta.length; Ta.push({ id: Va.id, nome: Va.nome, valores: n(Va.valores || {}), projeto: true, instancias: [] }); });
ka(Qa, Sa).forEach(function (Va) {
if (Va.categoria !== Ra) return;
var Wa = Va.origem === "familia" && Sa && Sa.avaliarFam ? Sa.avaliarFam(Va.el.famId, Va.el.tipoId, Va.el.inst) : null;
var Xa = ma(Va.el, Ra, Wa);
if (!o(Ua, Xa)) { Ua[Xa] = Ta.length; Ta.push({ id: Xa, nome: na(Va.el, Ra, Wa, Sa), valores: {}, projeto: false, instancias: [] }); }
Ta[Ua[Xa]].instancias.push(Va.id);
});
return Ta;
},
editarTipo: function (Qa, Ra, Sa, Ta, Ua, Va) {
if (!aa[Ra] || aa[Ra].virtual || aa[Ra].semTipo) return { ok: false, motivo: "Categoria sem tipo editável: " + Ra + "." };
var Wa = Ta || {}, Xa = Object.keys(Wa).filter(function ($a) { return !p(Wa[$a]); });
if (Xa.length) return { ok: false, motivo: "Valor de tipo tem de ser simples (número, texto, sim/não): " + Xa.join(", ") + "." };
if ((Ra === "pilar" || Ra === "viga") && (Wa.perfil || Wa.forma) && !pa(Wa)) return { ok: false, motivo: "Perfil não encontrado ou medidas inválidas." };
var Ya = Pa.tipos(Qa, Ra, Va), Za = Ya.filter(function ($a) { return String($a.id) === String(Sa); })[0];
if (!Za) return { ok: false, motivo: "Tipo não encontrado: " + Sa + "." };
var _a = { op: "ajustarTipo", categoria: Ra, tipoId: String(Sa) };
if (!Za.projeto) {
_a.tipoId = Pa.novoTipoId(Qa, Ra, Ua || Za.nome);
_a.nome = String(Ua || Za.nome).slice(0, 80);
_a.ids = Za.instancias.slice();
} else if (Ua) _a.nome = String(Ua).slice(0, 80);
if (Object.keys(Wa).length) _a.valores = n(Wa);
return { ok: true, op: _a, instancias: Za.instancias.slice() };
},
criarTipo: function (Qa, Ra, Sa, Ta, Ua) {
if (!aa[Ra] || aa[Ra].virtual || aa[Ra].semTipo) return { ok: false, motivo: "Categoria sem tipo editável: " + Ra + "." };
if (!m(Sa).trim()) return { ok: false, motivo: "O tipo precisa de nome." };
var Va = { op: "ajustarTipo", categoria: Ra, tipoId: Pa.novoTipoId(Qa, Ra, Sa), nome: String(Sa).trim().slice(0, 80) };
if (Ta && Object.keys(Ta).length) Va.valores = n(Ta);
if (l(Ua).length) Va.ids = l(Ua).map(String);
return { ok: true, op: Va };
},
novoTipoId: function (Qa, Ra, Sa) {
var Ta = Ra + "-" + (m(Sa).toLowerCase().normalize ? m(Sa).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "") : m(Sa).toLowerCase()).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 30);
var Ua = {}; l(Ia(Qa)[Ra]).forEach(function (Xa) { Ua[Xa.id] = 1; });
var Va = Ta || Ra + "-tipo", Wa = 2;
while (Ua[Va]) Va = Ta + "-" + (Wa++);
return Va;
},
opMarcar: function (Qa, Ra, Sa) {
var Ta = Qa && Qa.porId && Qa.porId[Ra];
if (!Ta) return { ok: false, motivo: "Peça não encontrada: " + Ra + "." };
if (aa[Ta.categoria] && aa[Ta.categoria].virtual) return { ok: false, motivo: "Lance e patamar levam a marca da escada." };
var Ua = m(Sa).trim().slice(0, 24);
if (Ua) {
var Va = l(Qa.pecas).filter(function (Wa) { return Wa.id !== Ra && Wa.categoria === Ta.categoria && Wa.marca === Ua && !(Ta.chaveMarca && Ta.chaveMarca === Wa.chaveMarca); })[0];
if (Va) return { ok: false, motivo: "A marca \"" + Ua + "\" já é de outra peça (" + Va.id + ") em " + Ta.nomeCategoria + (Ta.chaveMarca ? ", de outro modelo ou medida." : ".") };
}
return { ok: true, op: { op: "marcar", id: Ta.id, marca: Ua } };
},
opRenumerar: function (Qa, Ra) {
var Sa = aa[Ra]; if (!Sa || !Sa.prefixo) return { ok: false, motivo: "Categoria sem marca: " + Ra + "." };
var Ta = {}, Ua = 0;
l(Qa && Qa.pecas).forEach(function (Va) { if (Va.categoria === Ra) { Ua++; Ta[Va.id] = Va.chaveMarca ? "" : Sa.prefixo + va(Ua); } });
if (!Ua) return { ok: false, motivo: "Nenhuma peça em " + Sa.nome + "." };
return { ok: true, op: { op: "marcar", marcas: Ta } };
},
marcasAuto: function (Qa, Ra) { return xa(ka(Qa, Ra), wa(Qa, Ra)); },
sanearProjeto: Aa,
avaliarGlobais: za,
aplicarOp: function (Qa, Ra) {
if (!Qa || !Ra) return false;
var Sa = b("BimEdit", "./bimedit.js");
if (Sa && Sa.opParamValida && !Sa.opParamValida(Qa)) return false;
var Ta = Ra.param || (Ra.param = { tipos: {}, ordem: {} });
if (Qa.op === "ajustarTipo") {
var Ua = String(Qa.categoria), Va = String(Qa.tipoId);
if (!aa[Ua] || aa[Ua].virtual || aa[Ua].semTipo) return false;
var Wa = Ta.tipos[Ua] || (Ta.tipos[Ua] = {}), Xa = Ta.ordem[Ua] || (Ta.ordem[Ua] = []);
if (Qa.apagar === true) {
if (!Wa[Va]) return false;
var Ya = ["caixas", "fams", "cobs", "vols", "forros"].some(function (ab) { var bb = Ra[ab] || {}; return Object.keys(bb).some(function (cb) { return bb[cb] && bb[cb].tipoNomeado === Va && (sa(bb[cb]) === Ua || bb[cb].famId != null); }); });
if (Ya) return false;
delete Wa[Va]; Ta.ordem[Ua] = Xa.filter(function (ab) { return ab !== Va; });
return true;
}
var Za = Wa[Va];
if (!Za) { Za = Wa[Va] = { id: Va, nome: Va, valores: {} }; Xa.push(Va); }
if (Qa.nome != null && m(Qa.nome).trim()) Za.nome = m(Qa.nome).trim().slice(0, 80);
if (Qa.valores) Object.keys(Qa.valores).forEach(function (ab) {
var bb = Qa.valores[ab];
if (bb === null) delete Za.valores[ab]; else Za.valores[ab] = typeof bb === "string" ? bb.slice(0, 300) : bb;
});
l(Qa.ids).forEach(function (ab) { var bb = ra(Ra, ab); if (bb && (sa(bb) === Ua || (bb.famId != null && Ra.fams && Ra.fams[ab] === bb))) bb.tipoNomeado = Va; });
return true;
}
if (Qa.op === "marcar") {
if (Qa.marcas) {
Object.keys(Qa.marcas).forEach(function (ab) { var bb = ra(Ra, ab); if (!bb) return; var cb = m(Qa.marcas[ab]).trim().slice(0, 24); if (cb) { bb.marca = cb; bb.marcaLote = true; } else { delete bb.marca; delete bb.marcaLote; } });
return true;
}
var _a = ra(Ra, Qa.id); if (!_a) return false;
ta.forEach(function (ab) {
if (Qa[ab] == null) return;
if (ab === "marca") delete _a.marcaLote;
var bb = m(Qa[ab]).trim().slice(0, ua[ab]);
if (bb) _a[ab] = bb; else delete _a[ab];
});
if (Qa.params) {
var $a = _a.params || (_a.params = {});
Object.keys(Qa.params).forEach(function (ab) { if (Qa.params[ab] === null) delete $a[ab]; else $a[ab] = typeof Qa.params[ab] === "string" ? Qa.params[ab].slice(0, 300) : Qa.params[ab]; });
}
return true;
}
return false;
},
antesDerivar: function (Qa, Ra) {
if (!Qa || !Qa.param || !Ra) return;
var Sa = Qa.param, Ta = {};
Object.keys(Sa.tipos).forEach(function (Ua) { Ta[Ua] = Sa.ordem[Ua].map(function (Va) { return n(Sa.tipos[Ua][Va]); }); });
l(Ra.caixas).forEach(function (Ua) {
var Va = sa(Ua); if (!Va || !Sa.tipos[Va]) return;
var Wa = Sa.tipos[Va][ma(Ua, Va, null)];
if (Wa) qa(Ua, Va, Wa);
});
l(Ra.familias).forEach(function (Ua) {
if (!Ua || Ua.tipoNomeado == null) return;
var Va = null;
Object.keys(Sa.tipos).forEach(function (Wa) {
var Xa = Sa.tipos[Wa][String(Ua.tipoNomeado)]; if (!Xa || !Xa.valores) return;
Object.keys(Xa.valores).forEach(function (Ya) { if (Ya.indexOf("fam:") === 0 && Xa.valores[Ya] !== null) { Va = Va || {}; Va[Ya.slice(4)] = Xa.valores[Ya]; } });
});
if (Va) { Ua.inst = Ua.inst || {}; Ua.inst.$tipo = Va; }
});
Ra.projeto = { tipos: Ta };
}
};
a.BimParam = Pa;
if (typeof module !== "undefined" && module.exports) module.exports = Pa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
