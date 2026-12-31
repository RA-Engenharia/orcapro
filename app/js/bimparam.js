/*RA:400214f06f3b8d7497c827076c98b34b:ee401b32e8040fefbf8fdfb4aef5e461*/
(function (a) {
"use strict";
function b(Na, Oa) {
if (a[Na]) return a[Na];
if (typeof require === "function") { try { return require(Oa); } catch (Pa) {} }
return null;
}
function c() { return b("BimIma", "./bimima.js"); }
function d(Na, Oa) { if (Na == null || Na === "") return Oa; var Pa = Number(Na); return isFinite(Pa) ? Pa : Oa; }
function e(Na) { return typeof Na === "number" && isFinite(Na); }
function f(Na) { return Math.round(Na * 10000) / 10000; }
function g(Na) { return Math.round(Na * 1e6) / 1e6; }
function h(Na, Oa) { return Na && Na.regua ? f(Oa) : Oa; }
function i(Na, Oa) { return l(Na.pinturas).filter(function (Pa) { return !!Pa.rev === Oa; }); }
function j(Na, Oa) { var Pa = i(Na, Oa); return Pa.length ? h(Na, Pa.reduce(function (Qa, Ra) { return Qa + d(Ra.area, 0); }, 0)) : null; }
function k(Na, Oa) {
var Pa = i(Na, Oa); if (!Pa.length) return null;
return Pa.map(function (Qa) { return m(Qa.rotuloFace) + ": " + m(Qa.material) + " " + String(f(Qa.area)).replace(".", ",") + " m²"; }).join("; ");
}
function l(Na) { return Array.isArray(Na) ? Na : []; }
function m(Na) { return Na == null ? "" : String(Na); }
function n(Na) { return Na == null ? Na : JSON.parse(JSON.stringify(Na)); }
function o(Na, Oa) { return !!Na && Object.prototype.hasOwnProperty.call(Na, Oa); }
function p(Na) { return Na === null || typeof Na === "string" || typeof Na === "boolean" || e(Na); }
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
function u(Na) { return Na.el || {}; }
function v(Na) { return Na.m || {}; }
function w(Na) { return !!(u(Na).graute && u(Na).graute.ativo); }
function x(Na) {
var Oa = b("BimGraute", "./bimgraute.js");
return Oa && Oa.config ? Oa.config(u(Na)) : { familia: null, espacamento: null, bitola: 0, barras: null, fgk: null, transpasse: null, areaFuro: null, origem: {} };
}
function y(Na) { return Na.nivel && e(Number(Na.nivel.elevacao)) ? Number(Na.nivel.elevacao) : 0; }
function z(Na) { return Na.nivel ? m(Na.nivel.nome) : null; }
function A(Na) { return u(Na).material === "aco"; }
function B(Na) {
if (!Na || Na.regua) { var Oa = b("ConcProps", "./concprops.js"); return Oa && Na ? Oa.fisica(Na) : null; }
if (Na._cf !== undefined) return Na._cf;
var Pa = b("ConcProps", "./concprops.js");
Na._cf = Pa ? Pa.fisica(Na) : null;
return Na._cf;
}
function C(Na, Oa) { return Na.catPerfil && e(Na.catPerfil[Oa]) ? Na.catPerfil[Oa] : null; }
function D(Na, Oa) { var Pa = u(Na).perfil; return Pa && e(Number(Pa[Oa])) ? Number(Pa[Oa]) : null; }
function E(Na) { var Oa = u(Na); return d(Oa.cy, 0) - d(Oa.altura, 0) / 2; }
function F(Na) { var Oa = u(Na); return Oa.basePilar != null ? d(Oa.basePilar, 0) : d(Oa.cy, 0) - d(Oa.altura, 0) / 2; }
function G(Na) { var Oa = u(Na); return Oa.topoViga != null ? d(Oa.topoViga, 0) : d(Oa.cy, 0) + d(Oa.altura, 0) / 2; }
function H(Na) { var Oa = u(Na); return d(Oa.cy, 0) + d(Oa.altura, 0) / 2; }
function I(Na, Oa) { var Pa = u(Na); return e(Pa.deslocBase) ? Pa.deslocBase : f(Oa - y(Na)); }
function J(Na) { var Oa = u(Na); return (Oa.escada && Oa.escada.calc) || {}; }
function K(Na) { var Oa = u(Na); return (Oa.escada && Oa.escada.par) || {}; }
function L(Na) { var Oa = u(Na); return (Oa.guarda && Oa.guarda.par) || {}; }
function M(Na) { return (Na.av && Na.av.abertura) || null; }
function N(Na, Oa) { var Pa = Na.av && Na.av.valores; return Pa && o(Pa, Oa) ? Pa[Oa] : null; }
function O(Na) { return String(Math.round(Na * 10000) / 10).replace(".", ","); }
var P = {
materialProjeto: function (Na) {
var Oa = m(u(Na).materialProj); if (!Oa) return "<Por categoria>";
var Pa = a.BimMateriaisUI, Qa = null;
try { Qa = Pa && Pa.porId ? Pa.porId(Oa) : null; } catch (Ra) { Qa = null; }
return Qa ? m(Qa.nome) : Oa;
},
mepComprimento: function (Na) { return e(u(Na).comprimento) ? u(Na).comprimento : null; },
mepComprimentoH: function (Na) { return e(u(Na).comprimentoH) ? u(Na).comprimentoH : null; },
mepDesnivel: function (Na) { return e(u(Na).desnivel) ? u(Na).desnivel : null; },
mepInclinacao: function (Na) { return e(u(Na).inclinacao) ? u(Na).inclinacao : null; },
mepElevIni: function (Na) { return e(u(Na).elevIni) ? f(u(Na).elevIni) : null; },
mepElevFim: function (Na) { return e(u(Na).elevFim) ? f(u(Na).elevFim) : null; },
mepDn: function (Na) { return e(u(Na).dn) ? u(Na).dn : null; },
mepTamanho: function (Na) { return u(Na).tamanho != null ? m(u(Na).tamanho) : null; },
mepLargura: function (Na) { return e(u(Na).largura) ? u(Na).largura : null; },
mepAltura: function (Na) { return e(u(Na).altura) ? u(Na).altura : null; },
mepAngulo: function (Na) { return e(u(Na).angulo) ? u(Na).angulo : null; },
mepFaceAFace: function (Na) { return e(u(Na).faceAFace) ? u(Na).faceAFace : null; },
mepSistema: function (Na) { return m(u(Na).sistemaNome) || null; },
mepAbrev: function (Na) { return m(u(Na).sistemaAbrev) || null; },
mepNomeSistema: function (Na) { return m(u(Na).nomeSistema) || null; },
mepCodigoSistema: function (Na) { return m(u(Na).codigoSistema) || null; },
mepMaterial: function (Na) { return m(u(Na).material) || null; },
mepSegmento: function (Na) { return m(u(Na).segmento) || null; },
mepAplicacao: function (Na) { return m(u(Na).aplicacao) || null; },
mepTipoConexao: function (Na) { return m(u(Na).tipoConexao) || null; },
mepVariante: function (Na) { return m(u(Na).variante) || null; },
mepTrechos: function (Na) { return m(u(Na).ramos || u(Na).trechos) || null; },
mepCodigo: function (Na) { var Oa = u(Na); return Oa.codigo ? m(Oa.codigo) : (Oa.situacao === "pendente" ? "pendente" : null); },
mepTipoSistema: function (Na) { return m(u(Na).sistemaNome) || null; },
mepCodigoFam: function (Na) {
var Oa = b("BimInst", "./biminst.js"); if (!Oa || !Oa.familiaMep || !Na.av) return null;
var Pa = Oa.familiaMep(Na.av, Na.el); if (!Pa) return null;
var Qa = Oa.sinapiDe(Pa); return Qa.status === "ok" ? Qa.codigo : "pendente";
},
mepItemFam: function (Na) {
var Oa = b("BimInst", "./biminst.js"); if (!Oa || !Oa.familiaMep || !Na.av) return null;
var Pa = Oa.familiaMep(Na.av, Na.el); return Pa ? Oa.rotuloItem(Pa) : null;
},
marca: function (Na) { var Oa = u(Na); return Oa.marca && !Na.marcaDaPlanta ? m(Oa.marca) : (Na.marcaAuto || null); },
marcaTipo: function (Na) { var Oa = Na.tipo && Na.tipo.valores; return Oa && Oa.marcaTipo ? m(Oa.marcaTipo) : (Na.marcaTipoAuto || null); },
tipoNome: function (Na) { return Na.tipoNome || null; },
tipoId: function (Na) { return Na.tipoId || null; },
categoriaNome: function (Na) { return Na.reg ? Na.reg.nome : null; },
familiaNome: function (Na) { return Na.familiaNome || null; },
familiaETipo: function (Na) { return (Na.familiaNome || "") + ": " + (Na.tipoNome || ""); },
ifcEntidade: function (Na) { return Na.reg ? Na.reg.ifc : null; },
ifcExporta: function () { return "Por tipo"; },
ifcGuid: function (Na) { return Na.ifcGuid || null; },
hospedeiro: function (Na) { var Oa = u(Na); return Oa.host && Oa.host.id != null ? String(Oa.host.id) : null; },
nivelNome: z,
paredeComprimento: function (Na) { return h(Na, d(u(Na).comprimento, 0)); },
paredeComprimentoLiq: function (Na) { return v(Na).comprimento != null ? v(Na).comprimento : null; },
paredeArea: function (Na) { return v(Na).area != null ? v(Na).area : null; },
paredeVolume: function (Na) { return v(Na).volume != null ? v(Na).volume : null; },
paredeAreaFora: function (Na) { return v(Na).areaFora != null ? h(Na, v(Na).areaFora + (Na.virada ? Na.virada.fora : 0)) : null; },
paredeAreaDentro: function (Na) { return v(Na).areaDentro != null ? h(Na, v(Na).areaDentro + (Na.virada ? Na.virada.dentro : 0)) : null; },
paredeLinhaLoc: function (Na) { var Oa = u(Na).linhaLoc, Pa = Na.linhasLoc || []; for (var Qa = 0; Qa < Pa.length; Qa++) if (Pa[Qa].v === (Oa || 0)) return Pa[Qa].nome; return "Linha central da parede"; },
paredeWfEspac: function (Na) { var Oa = Na.tipo && Na.tipo.valores, Pa = u(Na).tipoParede && u(Na).tipoParede.wf; if (Oa && Oa.wfEspac != null && Oa.wfEspac !== "") return m(Oa.wfEspac); return Pa ? String(Pa.espac) : null; },
paredeWfPregoBorda: function (Na) { var Oa = Na.tipo && Na.tipo.valores, Pa = u(Na).tipoParede && u(Na).tipoParede.wf; if (Oa && Oa.wfPregoBorda != null && Oa.wfPregoBorda !== "") return m(Oa.wfPregoBorda); return Pa ? String(Pa.espOsbBorda != null ? Pa.espOsbBorda : 150) : null; },
paredeWfOsb: function (Na) { var Oa = Na.tipo && Na.tipo.valores, Pa = u(Na).tipoParede && u(Na).tipoParede.wf; if (Oa && Oa.wfOsbE != null && Oa.wfOsbE !== "") return m(Oa.wfOsbE); return Pa ? String(Pa.osbE).replace(".", ",") : null; },
paredeWfCanto: function (Na) { var Oa = Na.tipo && Na.tipo.valores, Pa = u(Na).tipoParede && u(Na).tipoParede.wf, Qa = Oa && Oa.wfCanto ? Oa.wfCanto : (Pa ? Pa.canto : null); return Qa ? (Qa === "bloco" ? "Bloco" : "3 montantes") : null; },
paredeVirarExt: function (Na) { var Oa = Na.tipo && Na.tipo.valores, Pa = u(Na).virar; if (Oa && Oa.virarExtremidades) return m(Oa.virarExtremidades); return Pa && Pa.ext ? (Pa.ext === "fora" ? "Exterior" : "Interior") : "Nenhum"; },
paredeVirarIns: function (Na) { var Oa = Na.tipo && Na.tipo.valores, Pa = u(Na).virar; if (Oa && Oa.virarInsercoes) return m(Oa.virarInsercoes); return Pa && Pa.ins ? ({ fora: "Exterior", dentro: "Interior", ambos: "Ambos" })[Pa.ins] || "Não virar" : "Não virar"; },
paredeAreaVirada: function (Na) { var Oa = Na.virada; return Oa && (Oa.fora + Oa.dentro) > 0 ? h(Na, Oa.fora + Oa.dentro) : null; },
uniaoGeo: function (Na) {
var Oa = l(u(Na).uniaoGeo), Pa = l(u(Na).avisosUniao);
if (!Oa.length && !Pa.length) return null;
return Oa.map(function (Qa) { return (Qa.corta ? "corta " : "cortada por ") + m(Qa.com) + " (" + String(f(Qa.volume)).replace(".", ",") + " m³)"; }).concat(Pa).join("; ");
},
areaPintada: function (Na) { return j(Na, false); },
pinturaTexto: function (Na) { return k(Na, false); },
areaRevestida: function (Na) { return j(Na, true); },
revestTexto: function (Na) { return k(Na, true); },
paredeAreaVaos: function (Na) { return h(Na, d(Na.areaVaos, 0)); },
grauteAtivo: function (Na) { return !!(u(Na).graute && u(Na).graute.ativo); },
grauteFamilia: function (Na) { return w(Na) ? x(Na).familia : null; },
grauteEspacamento: function (Na) { return w(Na) ? x(Na).espacamento : null; },
grauteBitola: function (Na) { var Oa = d(x(Na).bitola, 0); return w(Na) && Oa > 0 ? Oa.toFixed(1).replace(".", ",") + " mm" : null; },
grauteBarras: function (Na) { return w(Na) ? x(Na).barras : null; },
grauteFgk: function (Na) { var Oa = x(Na).fgk; return w(Na) && Oa != null ? Oa + " MPa" : null; },
grauteTranspasse: function (Na) { var Oa = x(Na).transpasse; return w(Na) && Oa != null ? Oa : null; },
grauteAreaFuro: function (Na) { var Oa = x(Na).areaFuro; return w(Na) && Oa != null ? Oa : null; },
grautePontos: function (Na) { return Na.graute ? Na.graute.n : null; },
grauteVolume: function (Na) { return Na.graute ? h(Na, Na.graute.volumeExato || 0) : null; },
grauteAcoComprimento: function (Na) { return Na.graute ? h(Na, Na.graute.acoComprimentoExato || 0) : null; },
grauteAcoPeso: function (Na) { return Na.graute ? h(Na, Na.graute.acoKgExato || 0) : null; },
grauteConferir: function (Na) {
if (!Na.graute) return null;
var Oa = x(Na).origem || {}, Pa = [];
["espacamento", "transpasse", "areaFuro"].forEach(function (Qa) { if (Oa[Qa] && Oa[Qa] !== "projeto") Pa.push(Qa === "espacamento" ? "espaçamento (padrão)" : Qa === "transpasse" ? "transpasse (" + Oa[Qa] + ")" : "área do furo (" + Oa[Qa] + ")"); });
return (Pa.length ? "Conferir na NBR 16868-1 e no projeto: " + Pa.join("; ") : "Valores informados pelo projeto") + (Na.graute.avisos && Na.graute.avisos.length ? ". " + Na.graute.avisos.join("; ") : "");
},
paredeAreaBruta: function (Na) { return v(Na).areaBruta != null ? v(Na).areaBruta : null; },
paredeAreaForma: function (Na) { return v(Na).areaForma != null ? v(Na).areaForma : null; },
paredeDeslocBase: function (Na) { return I(Na, E(Na)); },
paredeRestricaoSuperior: function (Na) { return Na.nivelSup ? m(Na.nivelSup.nome) : "Não conectada"; },
paredeDeslocSuperior: function (Na) { var Oa = u(Na); return e(Oa.deslocSuperior) ? Oa.deslocSuperior : 0; },
paredeTopoAnexado: function (Na) { return !!u(Na).anexarTopo; },
pecaDelimita: function (Na) { return u(Na).delimitaAmbiente !== false; },
falso: function () { return false; },
verdadeiro: function () { return true; },
paredeLargura: function (Na) { return f(d(u(Na).espessura, 0)); },
paredeEstrutura: function (Na) {
var Oa = u(Na).tipoParede;
if (!Oa || !l(Oa.camadas).length) return "Núcleo " + O(d(u(Na).espessura, 0)) + " mm";
return l(Oa.camadas).map(function (Pa) { return m(Pa.rotulo) + " " + O(d(Pa.e, 0)) + " mm"; }).join(" + ");
},
paredeMaterialNucleo: function (Na) {
var Oa = u(Na).tipoParede, Pa = Oa && l(Oa.camadas).filter(function (Qa) { return Qa.face === "nucleo"; })[0];
return Pa && Pa.material ? m(Pa.material) : "<Por categoria>";
},
paredeCamadas: function (Na) {
return l(Na.camadas).map(function (Oa) { return m(Oa.rotulo) + " (" + Oa.face + "): " + String(f(Oa.area)).replace(".", ",") + " m²"; }).join("; ") || null;
},
lajeArea: function (Na) { return v(Na).area != null ? v(Na).area : null; },
lajeVolume: function (Na) { return v(Na).volume != null ? v(Na).volume : null; },
lajePerimetro: function (Na) { return v(Na).comprimento != null ? v(Na).comprimento : null; },
lajeEspessura: function (Na) { return f(d(u(Na).altura, 0)); },
lajeTopo: function (Na) { return f(H(Na)); },
lajeFundo: function (Na) { return f(H(Na) - d(u(Na).altura, 0)); },
lajeDeslocNivel: function (Na) { return I(Na, H(Na)); },
lajeTipoPiso: function (Na) { var Oa = u(Na).tipoPiso; return Oa === "contrapiso" ? "Contrapiso sobre solo" : Oa === "radier" ? "Radier" : Oa === "laje" ? "Laje estrutural" : "Automático"; },
lajeEstrutura: function (Na) { return "Laje maciça " + O(d(u(Na).altura, 0)) + " mm"; },
lajeAreaFuros: function (Na) { var Oa = u(Na), Pa = !Na.regua && Oa._exato; return Oa.areaFuros != null ? (Pa && e(Pa.areaFuros) ? Pa.areaFuros : h(Na, d(Oa.areaFuros, 0))) : 0; },
lajeAreaForma: function (Na) { return v(Na).areaForma != null ? v(Na).areaForma : null; },
concretoArmado: function () { return "Concreto armado"; },
forroArea: function (Na) { return v(Na).area != null ? v(Na).area : null; },
forroAreaBruta: function (Na) { return v(Na).areaBruta != null ? v(Na).areaBruta : null; },
forroPerimetro: function (Na) { return v(Na).comprimento != null ? v(Na).comprimento : null; },
forroVolume: function (Na) { return v(Na).volume != null ? v(Na).volume : null; },
forroAreaFuros: function (Na) { return e(u(Na).areaFuros) ? u(Na).areaFuros : null; },
forroDeslocNivel: function (Na) { return e(u(Na).deslocNivelEf) ? u(Na).deslocNivelEf : null; },
forroCota: function (Na) { return e(u(Na).cota) ? f(u(Na).cota) : null; },
forroInclinacao: function (Na) { return e(u(Na).inclinacao) ? u(Na).inclinacao : 0; },
forroDirInclinacao: function (Na) { return e(u(Na).dirInclinacao) ? u(Na).dirInclinacao : 0; },
forroModo: function (Na) { return u(Na).modo === "automatico" ? "Automático (pelas paredes)" : "Desenhado (contorno)"; },
forroEspessura: function (Na) { var Oa = u(Na).tipoForro; return Oa && e(Oa.espessura) ? Oa.espessura : null; },
rodapeAltura: function (Na) { return e(u(Na).altura) ? u(Na).altura : null; },
rodapeEspessura: function (Na) { return e(u(Na).espessura) ? u(Na).espessura : null; },
rodapeEmbutido: function (Na) { return !!u(Na).embutido; },
rodapeFace: function (Na) { var Oa = u(Na).conjuntoFace; return Oa === "ambas" ? "Ambas" : (Oa === "fora" ? "Fora" : "Dentro"); },
rodapeMaterial: function (Na) { var Oa = u(Na); return Oa.conjuntoMaterial && Oa.conjuntoMaterial !== "piso" ? m(Oa.conjuntoMaterial) : "Igual ao piso"; },
rodapeMaterialEfetivo: function (Na) { var Oa = m(u(Na).material); return Oa || "<Sem piso nomeado: neutro>"; },
rodapeArea: function (Na) { return v(Na).area != null ? v(Na).area : null; },
rodapeVolume: function (Na) { return v(Na).volume != null ? v(Na).volume : null; },
rodapeComprimento: function (Na) { return e(u(Na).comprimento) ? u(Na).comprimento : null; },
rodapeFaceDaParede: function (Na) { return u(Na).face === "fora" ? "Fora" : "Dentro"; },
rodapeParede: function (Na) { return m(u(Na).paredeId); },
rodapeAmbiente: function (Na) { return u(Na).ambienteId != null ? m(u(Na).ambienteId) : "—"; },
forroEstrutura: function (Na) {
var Oa = u(Na).tipoForro;
return Oa ? l(Oa.camadas).map(function (Pa) { return m(Pa.rotulo) + " " + O(d(Pa.e, 0)) + " mm"; }).join(" + ") : null;
},
forroMaterial: function (Na) { var Oa = u(Na).tipoForro, Pa = Oa && l(Oa.camadas)[0]; return Pa && Pa.material ? m(Pa.material) : "<Por categoria>"; },
teDesloc: function (Na) { return e(u(Na).deslocBaseEf) ? u(Na).deslocBaseEf : 0; },
teBeiral: function (Na) { return u(Na).modo === "extrusao" ? null : (e(u(Na).beiralEf) ? u(Na).beiralEf : d(u(Na).beiral, 0)); },
teModo: function (Na) { return u(Na).modo === "extrusao" ? "Por extrusão" : "Por perímetro"; },
teCorte: function () { return "Corte em prumo"; },
teInclinacao: function (Na) { return u(Na).modo === "extrusao" ? null : d(u(Na).inclinacao, 30); },
teInclinacoes: function (Na) {
var Oa = u(Na); if (Oa.modo === "extrusao") return null;
return l(Oa.contorno).map(function (Pa) { return Pa && Pa.d === false ? "-" : String(e(Number(Pa && Pa.i)) && Pa.i !== null ? Number(Pa.i) : d(Oa.inclinacao, 30)).replace(".", ","); }).join(";") || null;
},
teArea: function (Na) { return v(Na).area != null ? v(Na).area : null; },
teProjecao: function (Na) { return v(Na).areaProjecao != null ? v(Na).areaProjecao : null; },
teVolume: function (Na) { return v(Na).volume != null ? v(Na).volume : null; },
teAcoKgConj: function (Na) { return u(Na).conjunto && v(Na).acoKg != null ? v(Na).acoKg : null; },
teContraventoKg: function (Na) { return u(Na).conjunto && v(Na).contraventoKg != null ? v(Na).contraventoKg : null; },
teCalcoKg: function (Na) { return u(Na).conjunto && v(Na).calcoKg != null ? v(Na).calcoKg : null; },
teContrarrufoM: function (Na) { return u(Na).conjunto && v(Na).contrarrufoM != null ? v(Na).contrarrufoM : null; },
teCumeeira: function (Na) { return v(Na).comprimento != null ? v(Na).comprimento : null; },
teEspigao: function (Na) { return v(Na).espigao != null ? v(Na).espigao : null; },
teRincao: function (Na) { return v(Na).rincao != null ? v(Na).rincao : null; },
teBeiralComp: function (Na) { return v(Na).beiral != null ? v(Na).beiral : null; },
teEmpena: function (Na) { return v(Na).empena != null ? v(Na).empena : null; },
teAguas: function (Na) { return e(u(Na).nAguas) ? u(Na).nAguas : null; },
teCotaCumeeira: function (Na) { return e(u(Na).cotaCumeeira) ? u(Na).cotaCumeeira : null; },
teCotaApoio: function (Na) { return e(u(Na).cotaApoio) ? u(Na).cotaApoio : null; },
teUnir: function (Na) { return u(Na).unir != null ? m(u(Na).unir) : null; },
teSeguir: function (Na) { var Oa = u(Na); if (Oa.modo === "extrusao") return null; return l(Oa.contorno).some(function (Pa) { return Pa && Pa.pr != null && Pa.pr !== ""; }) ? "Sim" : "Não"; },
pcSeguir: function (Na) { var Oa = u(Na); if (Oa.modo === "automatico" || l(Oa.contorno).length < 3 || l(Oa.contorno).some(function (Pa) { return Pa && Pa.m; })) return null; return l(Oa.contorno).some(function (Pa) { return Pa && Pa.pr != null && Pa.pr !== ""; }) ? "Sim" : "Não"; },
pcSeguirN: function (Na) { var Oa = u(Na); if (Oa.modo === "automatico" || l(Oa.contorno).length < 3 || l(Oa.contorno).some(function (Qa) { return Qa && Qa.m; })) return null; var Pa = l(Oa.contorno).filter(function (Qa) { return Qa && Qa.pr != null && Qa.pr !== ""; }).length; return Pa + " de " + l(Oa.contorno).length + " arestas seguem paredes"; },
imaSeguir: function (Na) { var Oa = c(); var Pa = u(Na); if (!Oa || !Oa.tipoDe || !Oa.tipoDe(Pa)) return null; return Oa.temIma(Pa) ? "Sim" : "Não"; },
imaSeguirN: function (Na) { var Oa = c(); var Pa = u(Na); if (!Oa || !Oa.tipoDe || !Oa.tipoDe(Pa)) return null; var Qa = Oa.resumo(Pa); return Qa.ligadas + " de " + Qa.total + (Oa.tipoDe(Pa) === "pilar" ? " paredes do canto" : " pontas") + " seguem paredes"; },
teSeguirN: function (Na) { var Oa = u(Na); if (Oa.modo === "extrusao") return null; var Pa = l(Oa.contorno).filter(function (Qa) { return Qa && Qa.pr != null && Qa.pr !== ""; }).length; return Pa + " de " + l(Oa.contorno).length + " arestas seguem paredes"; },
teModelo: function (Na) { var Oa = u(Na).pacote; return Oa && Oa.rotulo ? m(Oa.rotulo) : (u(Na).modelo ? m(u(Na).modelo) : "sem estrutura (só o telhado)"); },
teAvisosModelo: function (Na) { var Oa = u(Na).pacote; return Oa && l(Oa.avisos).length ? l(Oa.avisos).join(" | ") : null; },
teAreaRemovida: function (Na) { return e(u(Na).areaRemovidaUniao) ? u(Na).areaRemovidaUniao : null; },
teEspessura: function (Na) { var Oa = u(Na).tipoTelhado; return Oa && e(Oa.espessura) ? Oa.espessura : null; },
teEstrutura: function (Na) { var Oa = u(Na).tipoTelhado; return Oa ? l(Oa.camadas).map(function (Pa) { return m(Pa.rotulo) + " " + O(d(Pa.e, 0)) + " mm"; }).join(" + ") : null; },
teMaterial: function (Na) { var Oa = u(Na).tipoTelhado, Pa = Oa && l(Oa.camadas)[0]; return Pa && Pa.material ? m(Pa.material) : "<Por categoria>"; },
plMaterial: function (Na) { var Oa = u(Na), Pa = l(Oa.camadas).filter(function (Qa) { return Qa && Qa.face === "nucleo"; })[0] || l(Oa.camadas)[0]; return Pa && Pa.material ? m(Pa.material) : (Oa.herdar ? "Da parede de baixo" : "Alvenaria"); },
plEspessura: function (Na) { return u(Na).espessuraEf != null ? u(Na).espessuraEf : null; },
plAltura: function (Na) { var Oa = u(Na); return e(Oa.topo) && e(Oa.base) ? Oa.topo - Oa.base : null; },
plBase: function (Na) { return u(Na).base != null ? u(Na).base : null; },
plTopo: function (Na) { return u(Na).topo != null ? u(Na).topo : null; },
plComprimento: function (Na) { return u(Na).comprimento != null ? u(Na).comprimento : null; },
plArea: function (Na) { return u(Na).area != null ? u(Na).area : null; },
plVolume: function (Na) { return u(Na).volume != null ? u(Na).volume : null; },
plTelhado: function (Na) { return u(Na).telhado != null ? m(u(Na).telhado) : null; },
boTipo: function (Na) { var Oa = { calha: "Calha", rufo: "Rufo", testeira: "Testeira", intradorso: "Intradorso (forro do beiral)" }; return Oa[u(Na).tipoBorda] || null; },
boTelhado: function (Na) { return u(Na).telhado != null ? m(u(Na).telhado) : null; },
boArestas: function (Na) { return l(u(Na).arestas).map(function (Oa) { return String(Number(Oa) + 1); }).join(", ") || null; },
boComprimento: function (Na) { return v(Na).comprimento != null ? v(Na).comprimento : null; },
boArea: function (Na) { return v(Na).area != null ? v(Na).area : null; },
boLargura: function (Na) { return e(u(Na).larguraEf) ? u(Na).larguraEf : null; },
boAltura: function (Na) { return e(u(Na).alturaEf) ? u(Na).alturaEf : null; },
fuTipo: function (Na) { return u(Na).rotuloTipo || null; },
fuDesloc: function (Na) { return d(u(Na).deslocTopo, 0); },
fuTopo: function (Na) { return e(u(Na).cotaTopo) ? u(Na).cotaTopo : null; },
fuFundo: function (Na) { return e(u(Na).cotaFundo) ? u(Na).cotaFundo : null; },
fuLargura: function (Na) { return e(Number(u(Na).largura)) ? Number(u(Na).largura) : null; },
fuComprimento: function (Na) { return e(Number(u(Na).comprimento)) ? Number(u(Na).comprimento) : null; },
fuAltura: function (Na) { return e(Number(u(Na).altura)) ? Number(u(Na).altura) : null; },
fuAlturaBase: function (Na) { return u(Na).chanfrada ? u(Na).alturaBaseEf : null; },
fuLarguraTopo: function (Na) { return u(Na).chanfrada ? u(Na).larguraTopoEf : null; },
fuComprimentoTopo: function (Na) { return u(Na).chanfrada ? u(Na).comprimentoTopoEf : null; },
fuNEstacas: function (Na) { return e(u(Na).nEstacasEf) ? u(Na).nEstacasEf : null; },
fuDiametro: function (Na) { return e(u(Na).diametroEf) ? u(Na).diametroEf : null; },
fuCompEstaca: function (Na) { return e(u(Na).comprimentoEstacaEf) ? u(Na).comprimentoEstacaEf : null; },
fuEspacamento: function (Na) { return e(u(Na).espacamentoEf) ? u(Na).espacamentoEf : null; },
fuVolume: function (Na) { return v(Na).volume != null ? v(Na).volume : null; },
fuForma: function (Na) { return v(Na).areaForma != null ? v(Na).areaForma : null; },
fuAreaBase: function (Na) { return v(Na).area != null ? v(Na).area : null; },
fuComprimentoPeca: function (Na) { return v(Na).comprimento != null && v(Na).comprimento > 0 ? v(Na).comprimento : null; },
fuEscavacao: function (Na) { return v(Na).escavacao != null ? v(Na).escavacao : null; },
fuReaterro: function (Na) { return v(Na).reaterro != null ? v(Na).reaterro : null; },
fuLastro: function (Na) { return v(Na).lastro != null ? v(Na).lastro : null; },
fuLastroArea: function (Na) { return v(Na).lastroArea != null ? v(Na).lastroArea : null; },
fuAco: function (Na) { return v(Na).aco != null ? v(Na).aco : null; },
fuEstacas: function (Na) { return v(Na).estacas != null ? v(Na).estacas : (u(Na).tipoFundacao === "estaca" && v(Na).comprimento != null ? v(Na).comprimento : null); },
fuVolEstacas: function (Na) { return v(Na).volumeEstacas != null ? v(Na).volumeEstacas : null; },
fuAcoEstacas: function (Na) { return v(Na).acoEstacas != null ? v(Na).acoEstacas : null; },
fuProfEsc: function (Na) { return e(u(Na).profundidadeEscavacao) ? u(Na).profundidadeEscavacao : null; },
fuTaxa: function (Na) { return e(Number(u(Na).taxaAco)) && u(Na).taxaAco !== null ? Number(u(Na).taxaAco) : null; },
fuTaxaEstaca: function (Na) { return e(Number(u(Na).taxaAcoEstaca)) && u(Na).taxaAcoEstaca !== null ? Number(u(Na).taxaAcoEstaca) : null; },
fuLastroEsp: function (Na) { return e(u(Na).lastroEf) ? u(Na).lastroEf : null; },
fuFolga: function (Na) { return e(u(Na).folgaEf) ? u(Na).folgaEf : 0; },
fuTerreno: function (Na) { return d(u(Na).terreno, 0); },
fuMaterial: function () { return "Concreto armado"; },
materialRotulo: function (Na) { var Oa = Na.materiais || {}, Pa = u(Na).material || "concreto"; return Oa[Pa] ? Oa[Pa].rotulo : Pa; },
pilarComprimento: function (Na) { return v(Na).comprimento != null ? v(Na).comprimento : null; },
pecaVolume: function (Na) { return v(Na).volume != null ? v(Na).volume : null; },
pilarDeslocBase: function (Na) { return I(Na, F(Na)); },
pilarNivelSup: function (Na) { return Na.nivelSup ? m(Na.nivelSup.nome) : null; },
pilarDeslocSup: function (Na) {
if (!Na.nivelSup) return null;
var Oa = u(Na); return e(Oa.deslocSuperior) ? Oa.deslocSuperior : f(F(Na) + d(Oa.altura, 0) - d(Na.nivelSup.elevacao, 0));
},
acoPeso: function (Na) {
if (!A(Na)) { var Oa = B(Na); return Oa && Oa.pesoNominalKg != null ? h(Na, Oa.pesoNominalKg) : null; }
var Pa = C(Na, "A") != null ? C(Na, "A") * 1e-6 : d(u(Na).secaoArea, 0), Qa = Na.materiais && Na.materiais.aco ? d(Na.materiais.aco.rho, 7850) : 7850;
var Ra = u(Na).tipo === "pilar" ? d(u(Na).comprimentoPilar, 0) : d(u(Na).comprimentoViga, 0);
return h(Na, Pa * Ra * Qa);
},
acoPesoExato: function (Na) { if (A(Na)) return v(Na).massa != null ? v(Na).massa : null; var Oa = B(Na); return Oa && Oa.pesoKg != null ? Oa.pesoKg : null; },
acoAreaPintura: function (Na) { if (A(Na)) return v(Na).areaForma != null ? v(Na).areaForma : null; var Oa = B(Na); return Oa && Oa.areaPintura != null ? Oa.areaPintura : null; },
cfPeso: function (Na) { var Oa = B(Na); return Oa && Oa.pesoKg != null ? h(Na, Oa.pesoKg) : null; },
cfPesoKN: function (Na) { var Oa = B(Na); return Oa && Oa.pesoKN != null ? Oa.pesoKN : null; },
cfPesoT: function (Na) { var Oa = B(Na); return Oa && Oa.pesoT != null ? Oa.pesoT : null; },
cfGama: function (Na) { var Oa = B(Na); return Oa ? Oa.gama.kNm3 : null; },
cfGamaFonte: function (Na) { var Oa = B(Na); return Oa ? Oa.gama.origem + " — " + Oa.gama.ref : null; },
cfGamaTipo: function (Na) { var Oa = B(Na), Pa = Na.tipo && Na.tipo.valores; return Oa && Pa && e(Number(Pa.pesoEsp)) && Number(Pa.pesoEsp) > 0 ? Number(Pa.pesoEsp) : null; },
cfAreaPintura: function (Na) { var Oa = B(Na); return Oa && Oa.areaPintura != null ? Oa.areaPintura : null; },
cfBasePintura: function (Na) { var Oa = B(Na); return Oa ? Oa.basePintura : null; },
cfAcoKg: function (Na) { var Oa = B(Na); return Oa && Oa.aco ? Oa.aco.kg : null; },
cfAcoOrigem: function (Na) { var Oa = B(Na); return Oa && Oa.aco ? Oa.aco.texto : null; },
cfTaxa: function (Na) { var Oa = B(Na); return Oa && Oa.aco ? Oa.aco.taxa : null; },
cfPesoTotal: function (Na) { var Oa = B(Na); return Oa && Oa.totalKg != null ? Oa.totalKg : null; },
concretoAreaForma: function (Na) { return !A(Na) && u(Na).material !== "madeira" && v(Na).areaForma != null ? v(Na).areaForma : null; },
madeiraAreaSuperficie: function (Na) { return u(Na).material === "madeira" && v(Na).areaForma != null ? v(Na).areaForma : null; },
secaoForma: function (Na) { var Oa = Na.perfis || {}, Pa = u(Na).perfil && u(Na).perfil.forma; return Pa && Oa[Pa] ? Oa[Pa].rotulo : null; },
secaoAltura: function (Na) { return Na.sec && Na.sec.ok ? g(Na.sec.alt) : null; },
secaoLargura: function (Na) { return Na.sec && Na.sec.ok ? g(Na.sec.larg) : null; },
secaoAlma: function (Na) { return D(Na, "tw"); },
secaoMesa: function (Na) { return D(Na, "tf"); },
secaoRaio: function (Na) { return D(Na, "r"); },
secaoArea: function (Na) { var Oa = C(Na, "A"); if (Oa != null) return f(Oa / 100); return Na.sec && Na.sec.ok ? f(Na.sec.area * 1e4) : null; },
secaoPerimetro: function (Na) { var Oa = C(Na, "per"); if (Oa != null) return Oa; return Na.sec && Na.sec.ok ? f(Na.sec.perimetro) : null; },
secaoPesoNominal: function (Na) { return C(Na, "massa"); },
secaoIx: function (Na) { var Oa = C(Na, "Ix"); return Oa != null ? f(Oa / 1e4) : null; },
secaoIy: function (Na) { var Oa = C(Na, "Iy"); return Oa != null ? f(Oa / 1e4) : null; },
secaoWx: function (Na) { var Oa = C(Na, "Wx"); return Oa != null ? f(Oa / 1e3) : null; },
secaoWy: function (Na) { var Oa = C(Na, "Wy"); return Oa != null ? f(Oa / 1e3) : null; },
secaoZx: function (Na) { var Oa = C(Na, "Zx"); return Oa != null ? f(Oa / 1e3) : null; },
secaoZy: function (Na) { var Oa = C(Na, "Zy"); return Oa != null ? f(Oa / 1e3) : null; },
secaoJ: function (Na) { var Oa = C(Na, "J"); return Oa != null ? f(Oa / 1e4) : null; },
secaoCw: function (Na) { var Oa = C(Na, "Cw"); return Oa != null ? f(Oa / 1e6) : null; },
secaoCentroH: function (Na) {
var Oa = u(Na).perfil && u(Na).perfil.forma; if (!(Na.sec && Na.sec.ok)) return null;
if (Oa === "U") { var Pa = C(Na, "xc"); return Pa != null ? g(Pa / 1000) : null; }
return Oa === "L" ? null : g(Na.sec.larg / 2);
},
secaoCentroV: function (Na) { var Oa = u(Na).perfil && u(Na).perfil.forma; return Na.sec && Na.sec.ok && Oa !== "L" ? g(Na.sec.alt / 2) : null; },
secaoChave: function (Na) { var Oa = u(Na).perfil; return Oa && Oa.cat ? m(Oa.cat) : null; },
vigaCorte: function (Na) { return v(Na).comprimento != null ? v(Na).comprimento : null; },
vigaSistema: function (Na) { return f(d(u(Na).comprimento, 0)); },
vigaTopo: function (Na) { return f(G(Na)); },
vigaFundo: function (Na) { return f(G(Na) - d(u(Na).altura, 0)); },
vigaDeslocNivel: function (Na) { return I(Na, G(Na)); },
vigaElevNivel: function (Na) { return Na.nivel ? f(y(Na)) : null; },
vigaPlano: function (Na) { return Na.nivel ? "Nível : " + m(Na.nivel.nome) : null; },
vigaJustZ: function () { return "Topo"; },
escadaDesnivel: function (Na) { return e(Number(K(Na).desnivel)) ? Number(K(Na).desnivel) : null; },
escadaDeslocBase: function (Na) { return I(Na, d(K(Na).base, 0)); },
escadaNivelSup: function (Na) { return Na.nivelSup ? m(Na.nivelSup.nome) : null; },
escadaNDesejado: function (Na) { var Oa = K(Na).n; return e(Number(Oa)) && Oa != null ? Math.round(Number(Oa)) : (e(J(Na).n) ? J(Na).n : null); },
escadaN: function (Na) { return e(J(Na).n) ? J(Na).n : null; },
escadaE: function (Na) { return e(J(Na).e) ? g(J(Na).e) : null; },
escadaP: function (Na) { return e(J(Na).p) ? g(J(Na).p) : null; },
escadaEmax: function (Na) { return e(J(Na).emax) ? J(Na).emax : null; },
escadaPmin: function (Na) { return e(J(Na).pmin) ? J(Na).pmin : null; },
escadaLarguraMin: function (Na) { return e(J(Na).larguraMin) ? J(Na).larguraMin : null; },
escadaRegra: function () { return "Espelho e piso pelo tipo (Blondel 63 a 64 cm é aviso)"; },
escadaTrecho: function () { return "Lance monolítico (laje dentada)"; },
escadaPatamarTipo: function () { return "Patamar de laje maciça"; },
escadaVolume: function (Na) { return v(Na).volume != null ? v(Na).volume : null; },
escadaAreaPiso: function (Na) { return v(Na).area != null ? v(Na).area : null; },
escadaAreaEspelho: function (Na) { return v(Na).areaEspelho != null ? v(Na).areaEspelho : null; },
escadaAreaForma: function (Na) { return v(Na).areaForma != null ? v(Na).areaForma : null; },
escadaPercurso: function (Na) { return v(Na).comprimento != null ? v(Na).comprimento : null; },
escadaPisos: function (Na) { return v(Na).pisos != null ? v(Na).pisos : null; },
escadaLargura: function (Na) { return e(Number(K(Na).largura)) ? Number(K(Na).largura) : null; },
lanceLargura: function (Na) { return Na.sub ? d(Na.sub.largura, 0) : null; },
lanceK: function (Na) { return Na.sub ? Na.sub.k : null; },
lancePisos: function (Na) { return Na.sub ? Math.max(0, Na.sub.k - 1) : null; },
lanceBaseRel: function (Na) { return Na.sub ? g(d(Na.sub.y, 0) - d(K(Na).base, 0)) : null; },
lanceTopoRel: function (Na) { return Na.sub ? g(d(Na.sub.y, 0) - d(K(Na).base, 0) + Na.sub.k * d(J(Na).e, 0)) : null; },
lanceAltura: function (Na) { return Na.sub ? g(Na.sub.k * d(J(Na).e, 0)) : null; },
lanceLocalizacao: function () { return "Lance: Centro"; },
lanceVolume: function (Na) { return Na.sub ? d(Na.sub.area, 0) * d(Na.sub.largura, 0) : null; },
patamarEspessura: function (Na) { return Na.sub ? g(d(Na.sub.y1, 0) - d(Na.sub.y0, 0)) : null; },
patamarAltura: function (Na) { return Na.sub ? g(d(Na.sub.y1, 0) - d(K(Na).base, 0)) : null; },
patamarArea: function (Na) { return Na.sub && e(Na.subArea) ? h(Na, Na.subArea) : null; },
patamarVolume: function (Na) { return Na.sub && e(Na.subArea) ? Na.subArea * (d(Na.sub.y1, 0) - d(Na.sub.y0, 0)) : null; },
guardaComprimento: function (Na) { return v(Na).comprimento != null ? v(Na).comprimento : null; },
guardaMontantes: function (Na) { return v(Na).montantes != null ? v(Na).montantes : null; },
guardaCompMontantes: function (Na) { return v(Na).comprimentoMontantes != null ? v(Na).comprimentoMontantes : null; },
guardaArea: function (Na) { return v(Na).area != null ? v(Na).area : null; },
guardaAltura: function (Na) { return e(Number(L(Na).altura)) ? Number(L(Na).altura) : null; },
guardaEspac: function (Na) { return e(Number(L(Na).espac)) ? Number(L(Na).espac) : null; },
guardaColocacao: function (Na) { return e(Number(L(Na).espac)) ? "Vão máximo de " + String(f(Number(L(Na).espac))).replace(".", ",") + " m entre montantes" : null; },
guardaCorrimao: function (Na) { return e(Number(L(Na).secCorrimao)) ? "Seção " + O(Number(L(Na).secCorrimao)) + " mm" : null; },
guardaDeslocBase: function (Na) { var Oa = l(u(Na).guarda && u(Na).guarda.pts)[0]; return Oa ? f(d(Oa.y, 0) - y(Na)) : null; },
cobArea: function (Na) { return v(Na).area != null ? v(Na).area : null; },
cobProjecao: function (Na) { return v(Na).areaProjecao != null ? v(Na).areaProjecao : null; },
cobVolume: function (Na) { return v(Na).volume != null ? v(Na).volume : null; },
cobCumeeira: function (Na) { return v(Na).comprimento != null ? v(Na).comprimento : null; },
cobInclinacao: function (Na) { return e(Number(u(Na).inclinacao)) ? Number(u(Na).inclinacao) : null; },
cobEspessura: function (Na) { return e(Number(u(Na).espessura)) ? Number(u(Na).espessura) : null; },
cobBeiral: function (Na) { return e(Number(u(Na).beiral)) ? Number(u(Na).beiral) : null; },
cobAguas: function (Na) { return e(Number(u(Na).aguas)) ? Number(u(Na).aguas) : null; },
cobDeslocBase: function (Na) { return I(Na, d(u(Na).base, 0)); },
famPeitoril: function (Na) { var Oa = M(Na); return Oa ? f(d(Oa.peitoril, 0)) : null; },
famTopoVao: function (Na) { var Oa = M(Na); return Oa ? f(d(Oa.peitoril, 0) + d(Oa.altura, 0)) : null; },
famAreaVao: function (Na) { var Oa = M(Na); return Oa ? h(Na, d(Oa.largura, 0) * d(Oa.altura, 0)) : null; },
famLarguraBruta: function (Na) { var Oa = M(Na); return Oa ? h(Na, d(Oa.largura, 0)) : null; },
famAlturaBruta: function (Na) { var Oa = M(Na); return Oa ? h(Na, d(Oa.altura, 0)) : null; },
famVolume: function (Na) { return Na.av ? Q(Na.av.solidos) : null; },
famLargura: function (Na) { return N(Na, "Largura"); },
famAltura: function (Na) { return N(Na, "Altura"); },
famProfundidade: function (Na) { return N(Na, "Profundidade"); },
famEspessuraFolha: function (Na) { return N(Na, "Espessura_folha"); },
famMaterialFolha: function (Na) { return N(Na, "Material_folha"); },
famMaterialBatente: function (Na) { return N(Na, "Material_batente"); },
famMaterialMarco: function (Na) { return N(Na, "Material_marco"); },
famMaterialVidro: function (Na) { return N(Na, "Material_vidro"); },
famQuantidade: function (Na) { return Na.av && Na.av.quantitativo ? Na.av.quantitativo.quantidade : null; },
famUnidade: function (Na) { return Na.av && Na.av.quantitativo ? m(Na.av.quantitativo.unidade) : null; },
famCodigo: function (Na) { return Na.av && Na.av.quantitativo ? (m(Na.av.quantitativo.codigo) || null) : null; },
ambArea: function (Na) { var Oa = u(Na).calc; return Oa && e(Oa.area) ? Oa.area : null; },
ambPerimetro: function (Na) { var Oa = u(Na).calc; return Oa && e(Oa.perimetro) ? Oa.perimetro : null; },
ambVolume: function (Na) { var Oa = u(Na).calc; return Oa && e(Oa.volume) ? Oa.volume : null; },
ambAltura: function (Na) { var Oa = u(Na).calc; return Oa && e(Oa.altura) ? Oa.altura : null; },
ambCalcAltura: function () { return 0; },
ambNivel: function (Na) { return Na.nivel ? m(Na.nivel.nome) : ((u(Na).calc && u(Na).calc.nivelNome) || null); },
ambLimiteSup: function (Na) {
var Oa = u(Na).calc; if (Na.nivelSup) return m(Na.nivelSup.nome);
return Oa && Oa.limiteSuperiorNome ? Oa.limiteSuperiorNome : (Na.nivel ? m(Na.nivel.nome) : null);
},
ambDeslocLimite: function (Na) { var Oa = u(Na).calc; return e(u(Na).deslocLimite) ? u(Na).deslocLimite : (Oa && e(Oa.deslocLimite) ? Oa.deslocLimite : null); },
ambDeslocBase: function (Na) { return e(u(Na).deslocBase) ? u(Na).deslocBase : 0; },
ambNumero: function (Na) { var Oa = u(Na); return Oa.numero ? m(Oa.numero) : ((Oa.calc && Oa.calc.numeroAuto) || null); },
ambSituacao: function (Na) { var Oa = u(Na).calc, Pa = { delimitado: "Delimitado", naoDelimitado: "Não delimitado", redundante: "Redundante" }; return Oa ? Pa[Oa.estado] || null : null; },
ambRegra: function (Na) { var Oa = u(Na).calc; return Oa && Oa.regraNome ? Oa.regraNome : null; },
faseNova: function () { return "Construção nova"; },
opcaoDesenho: function (Na) { var Oa = u(Na); return Oa._opcaoNome ? m(Oa._opcaoNome) : "Modelo principal"; }
};
(function (Na) {
var Oa = Na.paredeComprimento;
Na.paredeComprimento = function (Pa) {
var Qa = u(Pa), Ra = Qa && Qa.arco ? b("BimCurva", "./bimcurva.js") : null, Sa = Ra ? Ra.comprimentoLocalizacao(Qa) : null;
return Sa != null ? h(Pa, Sa) : Oa(Pa);
};
})(P);
(function (Na) {
function Oa(Qa, Ra) { var Sa = u(Qa); return e(Sa[Ra]) ? h(Qa, Sa[Ra]) : null; }
function Pa(Qa) { return (Math.round(Qa * 100) / 100).toFixed(2).replace(".", ","); }
Na.topoAreaProj = function (Qa) { return Oa(Qa, "areaProjetada"); };
Na.topoAreaSup = function (Qa) { return Oa(Qa, "areaSuperficie"); };
Na.topoVolume = function (Qa) { return Oa(Qa, "volume"); };
Na.topoCotaMin = function (Qa) { return Oa(Qa, "cotaMin"); };
Na.topoCotaMax = function (Qa) { return Oa(Qa, "cotaMax"); };
Na.topoCotaFundo = function (Qa) { return Oa(Qa, "cotaFundo"); };
Na.topoEspessura = function (Qa) { return e(u(Qa).espessura) ? u(Qa).espessura : null; };
Na.topoPasso = function (Qa) { return e(u(Qa).passoCurvas) ? u(Qa).passoCurvas : null; };
Na.topoPontos = function (Qa) { return e(u(Qa).nPontos) ? u(Qa).nPontos : null; };
Na.topoTriangulos = function (Qa) { return e(u(Qa).nTriangulos) ? u(Qa).nTriangulos : null; };
Na.topoOrigem = function (Qa) { var Ra = u(Qa).origem; return Ra === "dxf" ? "Curvas de nível (DXF)" : (Ra === "csv" ? "Pontos do levantamento (CSV)" : "Pontos"); };
Na.terrenoMaterial = function (Qa) { return m(u(Qa).material) || null; };
Na.terrenoHost = function (Qa) { return u(Qa).topoHost != null ? String(u(Qa).topoHost) : null; };
Na.terrenoNome = function (Qa) { return m(u(Qa).nome) || null; };
Na.platDesloc = function (Qa) { return e(u(Qa).deslocNivelEf) ? u(Qa).deslocNivelEf : 0; };
Na.platCota = function (Qa) { return Oa(Qa, "cota"); };
Na.platAreaProj = function (Qa) { return Oa(Qa, "areaProjetada"); };
Na.platPerimetro = function (Qa) { return Oa(Qa, "perimetro"); };
Na.platCorte = function (Qa) { return u(Qa).ok === false ? null : Oa(Qa, "corte"); };
Na.platAterro = function (Qa) { return u(Qa).ok === false ? null : Oa(Qa, "aterro"); };
Na.platLiquido = function (Qa) { return u(Qa).ok === false ? null : Oa(Qa, "liquido"); };
Na.platAreaCorte = function (Qa) { return Oa(Qa, "areaCorte"); };
Na.platAreaAterro = function (Qa) { return Oa(Qa, "areaAterro"); };
Na.platAreaFora = function (Qa) { return e(u(Qa).areaFora) ? h(Qa, u(Qa).areaFora) : 0; };
Na.platNivel = function (Qa) { return u(Qa).nivelNome || (Qa.nivel ? m(Qa.nivel.nome) : null); };
Na.platSolo = function (Qa) {
var Ra = u(Qa).solo; if (!Ra || !Ra.furo) return null;
return "Furo " + Ra.furo.id + ": " + (l(Ra.camadas).map(function (Sa) { return m(Sa.nome) + " " + Pa(Sa.volume) + " m³"; }).join("; ") || "corte acima das camadas");
};
Na.divArea = function (Qa) { return Oa(Qa, "area"); };
Na.divPerimetro = function (Qa) { return Oa(Qa, "perimetro"); };
Na.divSegmentos = function (Qa) { return l(u(Qa).segmentos).map(function (Ra) { return Ra.de + "-" + Ra.para + ": " + Ra.rumo + " " + Pa(Ra.distancia) + " m"; }).join("; ") || null; };
Na.compTipo = function (Qa) { return m(u(Qa).rotulo) || null; };
Na.compElevacao = function (Qa) { return Oa(Qa, "y"); };
Na.compAltura = function (Qa) { return e(u(Qa).alturaEf) ? u(Qa).alturaEf : null; };
})(P);
function Q(Na) {
var Oa = 0, Pa = false;
l(Na).forEach(function (Qa) {
if (Qa.forma === "malha") { if (Qa.volume == null) Pa = true; else Oa += d(Qa.volume, 0); }
else if (Qa.forma === "caixa") Oa += d(Qa.dx, 0) * d(Qa.dy, 0) * d(Qa.dz, 0);
else if (Qa.forma === "cilindro") Oa += Math.PI * d(Qa.raio, 0) * d(Qa.raio, 0) * d(Qa.altura, 0);
else {
var Ra = l(Qa.contorno), Sa = 0;
for (var Ta = 0; Ta < Ra.length; Ta++) { var Ua = Ra[Ta], Va = Ra[(Ta + 1) % Ra.length]; Sa += Ua[0] * Va[1] - Va[0] * Ua[1]; }
Oa += Math.abs(Sa) / 2 * d(Qa.altura, 0);
}
});
return Pa ? null : Oa;
}
function R(Na, Oa, Pa, Qa, Ra, Sa) {
Sa = Sa || {};
var Ta = {
id: Qa, nome: Pa, grupo: Oa, lado: Na === "t" ? "tipo" : "instancia", dado: Ra,
un: Sa.un != null ? Sa.un : (r[Ra] ? r[Ra].un : ""),
leitura: Sa.leitura != null ? !!Sa.leitura : !!Sa.calc && !Sa.escrita,
fonte: Sa.fonte || (Sa.calc ? "derivado" : (Na === "t" ? "tipo" : "op")),
campo: Sa.campo || null, calc: Sa.calc || null,
faixa: Sa.faixa || null, padrao: Sa.padrao != null ? Sa.padrao : null,
opcoes: Sa.opcoes || null, casas: Sa.casas != null ? Sa.casas : null,
ifc: Sa.ifc || null, orc: Sa.orc || null, orcSoAco: !!Sa.orcSoAco,
tabela: Sa.tabela !== false, filtro: Sa.filtro !== false, identificador: !!Sa.identificador, so: Sa.so || null,
escrita: Sa.escrita || null,
revit: Sa.revit !== undefined ? Sa.revit : (/^RA_/.test(Qa) ? null : { bip: Qa })
};
return Ta;
}
var S = "i", T = "t";
function U(Na, Oa) {
var Pa = [];
if (Na) {
Pa.push(R(S, "Estrutural", "Peso", "RA_CONC_PESO", "massa", { calc: "cfPeso", so: "concreto" }));
if (!Oa) Pa.push(R(S, "Materiais e acabamentos", "Área de pintura", "RA_CONC_AREA_PINTURA", "area", { calc: "cfAreaPintura", so: "concreto" }));
}
Pa.push(
R(S, "Estrutural", "Peso específico", "RA_CONC_PESO_ESP", "numero", { calc: "cfGama", escrita: "marcar.params.pesoEsp", leitura: false, un: "kN/m³", casas: 2, faixa: { min: 1, max: 100 }, so: "concreto" }),
R(S, "Estrutural", "Fonte do peso específico", "RA_CONC_PESO_ESP_FONTE", "texto", { calc: "cfGamaFonte", filtro: false, so: "concreto" }),
R(S, "Estrutural", "Peso (kN)", "RA_CONC_PESO_KN", "numero", { calc: "cfPesoKN", un: "kN", casas: 3, so: "concreto" }),
R(S, "Estrutural", "Peso (t)", "RA_CONC_PESO_T", "numero", { calc: "cfPesoT", un: "t", casas: 4, so: "concreto" }),
R(S, "Estrutural", "Aço da peça", "RA_CONC_ACO", "massa", { calc: "cfAcoKg", so: "concreto" }),
R(S, "Estrutural", "Origem do aço", "RA_CONC_ACO_ORIGEM", "texto", { calc: "cfAcoOrigem", filtro: false, so: "concreto" }),
R(S, "Estrutural", "Taxa de aço da peça", "RA_CONC_TAXA", "numero", { calc: "cfTaxa", un: "kg/m³", casas: 1, so: "concreto" }),
R(S, "Estrutural", "Peso total (concreto + aço)", "RA_CONC_PESO_TOTAL", "massa", { calc: "cfPesoTotal", so: "concreto" })
);
if (!Oa) Pa.push(R(S, "Materiais e acabamentos", "Base da área de pintura", "RA_CONC_BASE_PINTURA", "texto", { calc: "cfBasePintura", filtro: false, so: "concreto" }));
if (!Oa) Pa.push(R(T, "Estrutural", "Peso específico do tipo", "RA_CONC_PESO_ESP_TIPO", "numero", { calc: "cfGamaTipo", campo: "pesoEsp", escrita: "ajustarTipo.valores.pesoEsp", leitura: false, un: "kN/m³", casas: 2, faixa: { min: 1, max: 100 }, so: "concreto" }));
return Pa;
}
var V = { bip: null, pendente: "P3 — telhado não coletado no inventário: nome PT-BR a conferir na próxima coleta do inventário" };
function W(Na, Oa) { return { pset: Na, prop: Oa }; }
function X(Na) { return { quantidade: true, medida: Na }; }
var Y = [
R(S, "Dados de identidade", "Comentários", "ALL_MODEL_INSTANCE_COMMENTS", "texto", { campo: "comentarios", escrita: "marcar.comentarios", identificador: true, ifc: W("OrcaPRO_Identidade", "Comentarios") }),
R(S, "Dados de identidade", "Imagem", "ALL_MODEL_IMAGE", "texto", { campo: "imagem", escrita: "marcar.imagem", filtro: false }),
R(S, "Dados de identidade", "Marca", "ALL_MODEL_MARK", "texto", { calc: "marca", escrita: "marcar.marca", leitura: false, identificador: true, ifc: { atributo: "Tag" } }),
R(S, "Fases", "Fase criada", "PHASE_CREATED", "fase", { campo: "faseCriada", padrao: "Construção nova", opcoes: s, escrita: "marcar.faseCriada", ifc: W("Fases", "Fase criada") }),
R(S, "Fases", "Fase demolida", "PHASE_DEMOLISHED", "fase", { campo: "faseDemolida", padrao: "Nenhum", opcoes: ["Nenhum"].concat(s), escrita: "marcar.faseDemolida", ifc: { pset: "Fases", prop: "Fase demolida", omitir: "Nenhum" } }),
R(S, "Dados de identidade", "Opção de desenho", "DESIGN_OPTION_ID", "texto", { calc: "opcaoDesenho" }),
R(S, "Outros", "Categoria", "ELEM_CATEGORY_PARAM", "texto", { calc: "categoriaNome" }),
R(S, "Outros", "Família", "ELEM_FAMILY_PARAM", "texto", { calc: "familiaNome" }),
R(S, "Outros", "Família e tipo", "ELEM_FAMILY_AND_TYPE_PARAM", "texto", { calc: "familiaETipo", escrita: "ajustarTipo.ids", leitura: false }),
R(S, "Outros", "Tipo", "ELEM_TYPE_PARAM", "texto", { calc: "tipoNome", escrita: "ajustarTipo.ids", leitura: false, identificador: true }),
R(S, "Outros", "ID de tipo", "SYMBOL_ID_PARAM", "texto", { calc: "tipoId", tabela: false }),
R(S, "Parâmetros IFC", "Exportar para IFC", "IFC_EXPORT_ELEMENT", "texto", { calc: "ifcExporta", tabela: false }),
R(S, "Parâmetros IFC", "Exportar para IFC como", "IFC_EXPORT_ELEMENT_AS", "texto", { calc: "ifcEntidade" }),
R(S, "Parâmetros IFC", "IfcGUID", "IFC_GUID", "texto", { calc: "ifcGuid", filtro: false }),
R(T, "Dados de identidade", "Nome do tipo", "SYMBOL_NAME_PARAM", "texto", { calc: "tipoNome", escrita: "ajustarTipo.nome", leitura: false, identificador: true }),
R(T, "Dados de identidade", "Marca de tipo", "ALL_MODEL_TYPE_MARK", "texto", { calc: "marcaTipo", campo: "marcaTipo", escrita: "ajustarTipo.valores.marcaTipo", leitura: false, identificador: true, ifc: W("OrcaPRO_Identidade", "MarcaTipo") }),
R(T, "Dados de identidade", "Comentários de tipos", "ALL_MODEL_TYPE_COMMENTS", "texto", { campo: "comentariosTipo", escrita: "ajustarTipo.valores.comentariosTipo" }),
R(T, "Dados de identidade", "Descrição", "ALL_MODEL_DESCRIPTION", "texto", { campo: "descricao", escrita: "ajustarTipo.valores.descricao", identificador: true }),
R(T, "Dados de identidade", "Fabricante", "ALL_MODEL_MANUFACTURER", "texto", { campo: "fabricante", escrita: "ajustarTipo.valores.fabricante" }),
R(T, "Dados de identidade", "Modelo", "ALL_MODEL_MODEL", "texto", { campo: "modelo", escrita: "ajustarTipo.valores.modelo" }),
R(T, "Dados de identidade", "URL", "ALL_MODEL_URL", "texto", { campo: "url", escrita: "ajustarTipo.valores.url", filtro: false }),
R(T, "Dados de identidade", "Nota-chave", "KEYNOTE_PARAM", "texto", { campo: "notaChave", escrita: "ajustarTipo.valores.notaChave" }),
R(T, "Dados de identidade", "Tipo de imagem", "ALL_MODEL_TYPE_IMAGE", "texto", { campo: "imagemTipo", escrita: "ajustarTipo.valores.imagemTipo", filtro: false }),
R(T, "Dados de identidade", "Código de montagem", "ASSEMBLY_CODE", "texto", { campo: "codigoMontagem", escrita: "ajustarTipo.valores.codigoMontagem" }),
R(T, "Outros", "Nome da família", "SYMBOL_FAMILY_NAME_PARAM", "texto", { calc: "familiaNome" }),
R(S, "Materiais e acabamentos", "Material", "RA_MATERIAL_PROJETO", "materialProjeto", { calc: "materialProjeto", campo: "materialProj", escrita: "marcar.materialProj", leitura: false, filtro: false })
];
var Z = {
ALL_MODEL_COST: "Custo: o preço vem da base vigente no orçamento, nunca do tipo (orcmodelo.js, regra 3)",
ASSEMBLY_DESCRIPTION: "Descrição de montagem: vem da base de composições, não do modelo"
};
var _ = t.paredeAltura;
var $ = {
parede: {
nome: "Paredes", ifc: "IFCWALL", inventario: "parede", familia: "Parede básica", prefixo: "PA", comum: true,
defs: [
R(S, "Restrições", "Linha de localização", "WALL_KEY_REF_PARAM", "lista", { calc: "paredeLinhaLoc", escrita: "ajustar.linhaLoc", leitura: false,
opcoes: ["Linha central da parede", "Linha central do núcleo", "Face de acabamento: Externa", "Face de acabamento: Interna", "Face do núcleo: externa", "Face do núcleo: interna"] }),
R(S, "Restrições", "Restrição da base", "WALL_BASE_CONSTRAINT", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "ajustar.restricoes.nivelBase", leitura: false }),
R(S, "Restrições", "Deslocamento da base", "WALL_BASE_OFFSET", "comprimento", { calc: "paredeDeslocBase", escrita: "ajustar.restricoes.deslocBase", leitura: false, orc: null }),
R(S, "Restrições", "A base está anexada", "WALL_BOTTOM_IS_ATTACHED", "simnao", { calc: "falso" }),
R(S, "Restrições", "Restrição superior", "WALL_HEIGHT_TYPE", "nivel", { calc: "paredeRestricaoSuperior", escrita: "ajustar.restricoes.restricaoSuperior", leitura: false }),
R(S, "Restrições", "Altura não conectada", "WALL_USER_HEIGHT_PARAM", "comprimento", { campo: "altura", faixa: _, padrao: 2.8, ifc: W("Qto_WallBaseQuantities", "Height"), escrita: "ajustar.restricoes.alturaNaoConectada" }),
R(S, "Restrições", "Deslocamento superior", "WALL_TOP_OFFSET", "comprimento", { calc: "paredeDeslocSuperior", escrita: "ajustar.restricoes.deslocSuperior", leitura: false }),
R(S, "Restrições", "O topo está anexado", "WALL_TOP_IS_ATTACHED", "simnao", { calc: "paredeTopoAnexado", escrita: "ajustar.anexarTopo", leitura: true }),
R(S, "Restrições", "Delimitação de ambientes", "WALL_ATTR_ROOM_BOUNDING", "simnao", { calc: "pecaDelimita", escrita: "delimitar.delimita", leitura: false }),
R(S, "Cotas", "Comprimento", "CURVE_ELEM_LENGTH", "comprimento", { calc: "paredeComprimento", ifc: W("Qto_WallBaseQuantities", "Length") }),
R(S, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "paredeArea", ifc: W("Qto_WallBaseQuantities", "NetSideArea"), orc: X("area") }),
R(S, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "paredeVolume", ifc: W("Qto_WallBaseQuantities", "NetVolume"), orc: X("volume") }),
R(S, "Cotas", "Área bruta", "RA_PAREDE_AREA_BRUTA", "area", { calc: "paredeAreaBruta", ifc: W("Qto_WallBaseQuantities", "GrossSideArea"), orc: X("areaBruta") }),
R(S, "Cotas", "Comprimento líquido", "RA_PAREDE_COMPRIMENTO_LIQ", "comprimento", { calc: "paredeComprimentoLiq", ifc: W("OrcaPRO_Parede", "ComprimentoLiquido"), orc: X("comprimento") }),
R(S, "Cotas", "Área da face externa", "RA_PAREDE_AREA_FORA", "area", { calc: "paredeAreaFora", ifc: W("OrcaPRO_Parede", "AreaFaceFora"), orc: X("areaFora") }),
R(S, "Cotas", "Área da face interna", "RA_PAREDE_AREA_DENTRO", "area", { calc: "paredeAreaDentro", ifc: W("OrcaPRO_Parede", "AreaFaceDentro"), orc: X("areaDentro") }),
R(S, "Cotas", "Área de fôrma", "RA_PAREDE_AREA_FORMA", "area", { calc: "paredeAreaForma", ifc: W("OrcaPRO_Parede", "AreaForma"), orc: X("areaForma") }),
R(S, "Cotas", "Área dos vãos", "RA_PAREDE_AREA_VAOS", "area", { calc: "paredeAreaVaos", ifc: W("OrcaPRO_Parede", "AreaVaos") }),
R(S, "Cotas", "Camadas (área por camada)", "RA_PAREDE_CAMADAS", "texto", { calc: "paredeCamadas", filtro: false }),
R(S, "Cotas", "Área virada das camadas", "RA_PAREDE_AREA_VIRADA", "area", { calc: "paredeAreaVirada", ifc: W("OrcaPRO_Parede", "AreaVirada") }),
R(S, "Materiais e acabamentos", "Área pintada", "RA_PAREDE_AREA_PINTADA", "area", { calc: "areaPintada", ifc: W("OrcaPRO_Pintura", "AreaPintada") }),
R(S, "Materiais e acabamentos", "Pintura (faces)", "RA_PAREDE_PINTURA", "texto", { calc: "pinturaTexto", filtro: false, ifc: W("OrcaPRO_Pintura", "Faces") }),
R(S, "Materiais e acabamentos", "Área revestida", "RA_PAREDE_AREA_REVESTIDA", "area", { calc: "areaRevestida", ifc: W("OrcaPRO_Revestimento", "AreaRevestida") }),
R(S, "Materiais e acabamentos", "Revestimentos (faces)", "RA_PAREDE_REVESTIMENTO", "texto", { calc: "revestTexto", filtro: false, ifc: W("OrcaPRO_Revestimento", "Faces") }),
R(S, "Outros", "Unida a (geometria)", "RA_UNIAO_GEOMETRIA", "texto", { calc: "uniaoGeo", filtro: false }),
R(S, "Estrutural", "Alvenaria estrutural (graute e armadura)", "RA_GRAUTE_ATIVO", "simnao", { calc: "grauteAtivo", escrita: "graute.ativo", leitura: false, ifc: { pset: "OrcaPRO_Graute", prop: "AlvenariaEstrutural", omitir: false } }),
R(S, "Estrutural", "Família do bloco (furos)", "RA_GRAUTE_FAMILIA", "lista", { calc: "grauteFamilia", escrita: "graute.familia", leitura: false, opcoes: ["29", "39-14", "39-19"], ifc: W("OrcaPRO_Graute", "FamiliaBloco") }),
R(S, "Estrutural", "Espaçamento máximo do graute", "RA_GRAUTE_ESPACAMENTO", "comprimento", { calc: "grauteEspacamento", escrita: "graute.espacamento", leitura: false, faixa: { min: 0.15, max: 6 }, ifc: W("OrcaPRO_Graute", "EspacamentoMaximo") }),
R(S, "Estrutural", "Bitola da armadura vertical", "RA_GRAUTE_BITOLA", "lista", { calc: "grauteBitola", escrita: "graute.bitola", leitura: false, opcoes: ["6,3 mm", "8,0 mm", "10,0 mm", "12,5 mm", "16,0 mm", "20,0 mm"], ifc: W("OrcaPRO_Graute", "Bitola") }),
R(S, "Estrutural", "Barras por ponto", "RA_GRAUTE_BARRAS", "inteiro", { calc: "grauteBarras", escrita: "graute.barras", leitura: false, faixa: { min: 0, max: 4 }, ifc: W("OrcaPRO_Graute", "BarrasPorPonto") }),
R(S, "Estrutural", "fgk do graute", "RA_GRAUTE_FGK", "lista", { calc: "grauteFgk", escrita: "graute.fgk", leitura: false, opcoes: ["15 MPa", "20 MPa", "25 MPa", "30 MPa", "35 MPa"], ifc: W("OrcaPRO_Graute", "Fgk") }),
R(S, "Estrutural", "Transpasse da armadura (× φ)", "RA_GRAUTE_TRANSPASSE", "numero", { calc: "grauteTranspasse", escrita: "graute.transpasse", leitura: false, faixa: { min: 0, max: 100 }, casas: 1, ifc: W("OrcaPRO_Graute", "TranspasseVezesDiametro") }),
R(S, "Estrutural", "Área do furo", "RA_GRAUTE_AREA_FURO", "area", { calc: "grauteAreaFuro", escrita: "graute.areaFuro", leitura: false, faixa: { min: 0.001, max: 0.1 }, casas: 4, ifc: W("OrcaPRO_Graute", "AreaFuro") }),
R(S, "Estrutural", "Pontos grauteados", "RA_GRAUTE_PONTOS", "inteiro", { calc: "grautePontos", ifc: W("OrcaPRO_Graute", "PontosGrauteados") }),
R(S, "Estrutural", "Volume de graute", "RA_GRAUTE_VOLUME", "volume", { calc: "grauteVolume", casas: 4, ifc: W("OrcaPRO_Graute", "VolumeGraute") }),
R(S, "Estrutural", "Comprimento da armadura vertical", "RA_GRAUTE_ACO_COMPRIMENTO", "comprimento", { calc: "grauteAcoComprimento", ifc: W("OrcaPRO_Graute", "ComprimentoArmadura") }),
R(S, "Estrutural", "Peso da armadura vertical", "RA_GRAUTE_ACO_PESO", "massa", { calc: "grauteAcoPeso", ifc: W("OrcaPRO_Graute", "PesoArmadura") }),
R(S, "Estrutural", "Graute: valores a conferir", "RA_GRAUTE_CONFERIR", "texto", { calc: "grauteConferir", filtro: false }),
R(T, "Construção", "Estrutura", "WALL_STRUCTURE_ID_PARAM", "texto", { calc: "paredeEstrutura", escrita: "ajustar.tipoParede", leitura: false }),
R(T, "Construção", "Largura", "WALL_ATTR_WIDTH_PARAM", "comprimento", { calc: "paredeLargura", ifc: W("Qto_WallBaseQuantities", "Width") }),
R(T, "Construção", "Wood Frame: espaçamento dos montantes (mm)", "RA_WF_ESPAC", "lista", { calc: "paredeWfEspac", campo: "wfEspac", escrita: "ajustarTipo.valores.wfEspac", leitura: false, opcoes: ["300", "400", "600"] }),
R(T, "Construção", "Wood Frame: espaçamento do prego de borda do OSB (mm)", "RA_WF_PREGO_BORDA", "lista", { calc: "paredeWfPregoBorda", campo: "wfPregoBorda", escrita: "ajustarTipo.valores.wfPregoBorda", leitura: false, opcoes: ["50", "75", "100", "150"] }),
R(T, "Construção", "Wood Frame: espessura do OSB (mm)", "RA_WF_OSB", "lista", { calc: "paredeWfOsb", campo: "wfOsbE", escrita: "ajustarTipo.valores.wfOsbE", leitura: false, opcoes: ["9,5", "11,1"] }),
R(T, "Construção", "Wood Frame: canto em L", "RA_WF_CANTO", "lista", { calc: "paredeWfCanto", campo: "wfCanto", escrita: "ajustarTipo.valores.wfCanto", leitura: false, opcoes: ["3 montantes", "Bloco"] }),
R(T, "Construção", "Virar nas extremidades", "WRAPPING_AT_ENDS_PARAM", "lista", { calc: "paredeVirarExt", campo: "virarExtremidades", escrita: "ajustarTipo.valores.virarExtremidades", leitura: false, opcoes: ["Nenhum", "Exterior", "Interior"] }),
R(T, "Construção", "Virar nas inserções", "WRAPPING_AT_INSERTS_PARAM", "lista", { calc: "paredeVirarIns", campo: "virarInsercoes", escrita: "ajustarTipo.valores.virarInsercoes", leitura: false, opcoes: ["Não virar", "Exterior", "Interior", "Ambos"] }),
R(T, "Construção", "Função", "FUNCTION_PARAM", "lista", { campo: "funcao", padrao: "Exterior", opcoes: ["Interior", "Exterior"], escrita: "ajustarTipo.valores.funcao", ifc: W("Pset_WallCommon", "IsExternal") }),
R(T, "Materiais e acabamentos", "Material estrutural", "STRUCTURAL_MATERIAL_PARAM", "material", { calc: "paredeMaterialNucleo" })
]
},
laje: {
nome: "Pisos", ifc: "IFCSLAB", inventario: "piso_laje", familia: "Piso", prefixo: "L", comum: true,
defs: [
R(S, "Restrições", "Nível", "LEVEL_PARAM", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "ajustar.restricoes.nivelBase", leitura: false }),
R(S, "Restrições", "Altura do deslocamento do nível", "FLOOR_HEIGHTABOVELEVEL_PARAM", "comprimento", { calc: "lajeDeslocNivel", escrita: "ajustar.restricoes.deslocBase", leitura: false }),
R(S, "Cotas", "Elevação no topo", "STRUCTURAL_ELEVATION_AT_TOP", "comprimento", { calc: "lajeTopo" }),
R(S, "Cotas", "Elevação no núcleo superior", "STRUCTURAL_ELEVATION_AT_TOP_CORE", "comprimento", { calc: "lajeTopo" }),
R(S, "Cotas", "Elevação no núcleo inferior", "STRUCTURAL_ELEVATION_AT_BOTTOM_CORE", "comprimento", { calc: "lajeFundo" }),
R(S, "Cotas", "Elevação na parte inferior", "STRUCTURAL_ELEVATION_AT_BOTTOM", "comprimento", { calc: "lajeFundo" }),
R(S, "Construção", "Tipo de piso", "RA_LAJE_TIPO_PISO", "lista", { calc: "lajeTipoPiso", escrita: "ajustar.tipoPiso", leitura: false, opcoes: ["Automático", "Contrapiso sobre solo", "Radier", "Laje estrutural"] }),
R(S, "Restrições", "Seguir as paredes", "RA_LAJE_SEGUIR", "lista", { calc: "pcSeguir", escrita: "laje.seguir", leitura: false, opcoes: ["Sim", "Não"] }),
R(S, "Restrições", "Arestas que seguem paredes", "RA_LAJE_SEGUIR_ARESTAS", "texto", { calc: "pcSeguirN" }),
R(S, "Cotas", "Espessura", "FLOOR_ATTR_THICKNESS_PARAM", "comprimento", { calc: "lajeEspessura", ifc: W("Qto_SlabBaseQuantities", "Width") }),
R(S, "Cotas", "Perímetro", "HOST_PERIMETER_COMPUTED", "comprimento", { calc: "lajePerimetro", ifc: W("Qto_SlabBaseQuantities", "Perimeter"), orc: X("comprimento") }),
R(S, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "lajeArea", ifc: W("Qto_SlabBaseQuantities", "NetArea"), orc: X("area") }),
R(S, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "lajeVolume", ifc: W("Qto_SlabBaseQuantities", "NetVolume"), orc: X("volume") }),
R(S, "Cotas", "Área dos furos", "RA_LAJE_AREA_FUROS", "area", { calc: "lajeAreaFuros", ifc: W("OrcaPRO_Laje", "AreaFuros") }),
R(S, "Cotas", "Área de fôrma", "RA_LAJE_AREA_FORMA", "area", { calc: "lajeAreaForma", ifc: W("OrcaPRO_Laje", "AreaForma"), orc: X("areaForma") }),
R(S, "Materiais e acabamentos", "Área pintada", "RA_LAJE_AREA_PINTADA", "area", { calc: "areaPintada", ifc: W("OrcaPRO_Pintura", "AreaPintada") }),
R(S, "Materiais e acabamentos", "Pintura (faces)", "RA_LAJE_PINTURA", "texto", { calc: "pinturaTexto", filtro: false, ifc: W("OrcaPRO_Pintura", "Faces") }),
R(S, "Materiais e acabamentos", "Área revestida", "RA_LAJE_AREA_REVESTIDA", "area", { calc: "areaRevestida", ifc: W("OrcaPRO_Revestimento", "AreaRevestida") }),
R(S, "Materiais e acabamentos", "Revestimentos (faces)", "RA_LAJE_REVESTIMENTO", "texto", { calc: "revestTexto", filtro: false, ifc: W("OrcaPRO_Revestimento", "Faces") }),
R(S, "Outros", "Unida a (geometria)", "RA_UNIAO_GEOMETRIA", "texto", { calc: "uniaoGeo", filtro: false }),
R(T, "Construção", "Estrutura", "FLOOR_STRUCTURE_ID_PARAM", "texto", { calc: "lajeEstrutura" }),
R(T, "Construção", "Espessura-padrão", "FLOOR_ATTR_DEFAULT_THICKNESS_PARAM", "comprimento", { calc: "lajeEspessura", campo: "espessura", escrita: "ajustarTipo.valores.espessura", leitura: false, faixa: t.lajeEspessura }),
R(T, "Construção", "Função", "FUNCTION_PARAM", "lista", { campo: "funcao", padrao: "Interior", opcoes: ["Interior", "Exterior"], escrita: "ajustarTipo.valores.funcao" }),
R(T, "Materiais e acabamentos", "Material estrutural", "STRUCTURAL_MATERIAL_PARAM", "material", { calc: "concretoArmado" })
].concat(U(true))
},
pilar: {
nome: "Pilares estruturais", ifc: "IFCCOLUMN", inventario: "pilar_estrutural", familia: "Pilar por perfil", prefixo: "P", comum: true,
defs: [
R(S, "Restrições", "Nível base", "FAMILY_BASE_LEVEL_PARAM", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "ajustar.restricoes.nivelBase", leitura: false }),
R(S, "Restrições", "Deslocamento da base", "FAMILY_BASE_LEVEL_OFFSET_PARAM", "comprimento", { calc: "pilarDeslocBase", escrita: "ajustar.restricoes.deslocBase", leitura: false }),
R(S, "Restrições", "Nível superior", "FAMILY_TOP_LEVEL_PARAM", "nivel", { calc: "pilarNivelSup", escrita: "ajustar.restricoes.restricaoSuperior", leitura: false }),
R(S, "Restrições", "Deslocamento superior", "FAMILY_TOP_LEVEL_OFFSET_PARAM", "comprimento", { calc: "pilarDeslocSup", escrita: "ajustar.restricoes.deslocSuperior", leitura: false }),
R(S, "Restrições", "Altura do pilar", "RA_PILAR_ALTURA", "comprimento", { campo: "altura", faixa: t.pilarAltura, escrita: "ajustar.restricoes.alturaNaoConectada" }),
R(S, "Restrições", "Delimitação de ambientes", "RA_PILAR_DELIMITA", "simnao", { calc: "pecaDelimita", escrita: "delimitar.delimita", leitura: false }),
R(S, "Restrições", "Seguir as paredes", "RA_PILAR_SEGUIR", "lista", { calc: "imaSeguir", escrita: "ima.seguir", leitura: false, opcoes: ["Sim", "Não"] }),
R(S, "Restrições", "Paredes do canto que o pilar segue", "RA_PILAR_SEGUIR_N", "texto", { calc: "imaSeguirN" }),
R(S, "Materiais e acabamentos", "Material estrutural", "STRUCTURAL_MATERIAL_PARAM", "material", { calc: "materialRotulo", escrita: "ajustarTipo.valores.material", leitura: false }),
R(S, "Estrutural", "Peso", "STEEL_ELEM_WEIGHT", "massa", { calc: "acoPeso", ifc: W("OrcaPRO_Perfil", "Peso") }),
R(S, "Estrutural", "Peso exato", "STEEL_ELEM_EXACT_WEIGHT", "massa", { calc: "acoPesoExato", ifc: W("Qto_ColumnBaseQuantities", "NetWeight"), orc: X("massa"), orcSoAco: true }),
R(S, "Estrutural", "Área de pintura", "STEEL_ELEM_PAINT_AREA", "area", { calc: "acoAreaPintura", ifc: W("Qto_ColumnBaseQuantities", "OuterSurfaceArea"), orc: X("areaForma"), orcSoAco: true }),
R(S, "Cotas", "Comprimento do sistema", "INSTANCE_LENGTH_PARAM", "comprimento", { calc: "pilarComprimento", ifc: W("Qto_ColumnBaseQuantities", "Length"), orc: X("comprimento") }),
R(S, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "pecaVolume", ifc: W("Qto_ColumnBaseQuantities", "NetVolume"), orc: X("volume") }),
R(S, "Cotas", "Área de fôrma", "RA_PECA_AREA_FORMA", "area", { calc: "concretoAreaForma", ifc: W("OrcaPRO_Perfil", "AreaForma"), orc: X("areaForma") }),
R(S, "Cotas", "Área de superfície", "RA_PECA_AREA_SUPERFICIE", "area", { calc: "madeiraAreaSuperficie", ifc: W("OrcaPRO_Perfil", "AreaForma"), orc: X("areaForma") }),
R(S, "Outros", "Unida a (geometria)", "RA_UNIAO_GEOMETRIA", "texto", { calc: "uniaoGeo", filtro: false })
].concat(U(false)).concat(aa("Qto_ColumnBaseQuantities"))
},
viga: {
nome: "Quadro estrutural", ifc: "IFCBEAM", inventario: "viga", familia: "Viga por perfil", prefixo: "V", comum: true,
defs: [
R(S, "Restrições", "Nível de referência", "INSTANCE_REFERENCE_LEVEL_PARAM", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "ajustar.restricoes.nivelBase", leitura: false }),
R(S, "Restrições", "Elevação do nível de referência", "STRUCTURAL_REFERENCE_LEVEL_ELEVATION", "comprimento", { calc: "vigaElevNivel" }),
R(S, "Restrições", "Plano de trabalho", "SKETCH_PLANE_PARAM", "texto", { calc: "vigaPlano" }),
R(S, "Restrições", "Seguir as paredes", "RA_VIGA_SEGUIR", "lista", { calc: "imaSeguir", escrita: "ima.seguir", leitura: false, opcoes: ["Sim", "Não"] }),
R(S, "Restrições", "Pontas que seguem paredes", "RA_VIGA_SEGUIR_N", "texto", { calc: "imaSeguirN" }),
R(S, "Restrições", "Deslocamento do nível inicial", "STRUCTURAL_BEAM_END0_ELEVATION", "comprimento", { calc: "vigaDeslocNivel", escrita: "ajustar.restricoes.deslocBase", leitura: false }),
R(S, "Restrições", "Deslocamento do nível final", "STRUCTURAL_BEAM_END1_ELEVATION", "comprimento", { calc: "vigaDeslocNivel", escrita: "ajustar.restricoes.deslocBase", leitura: false }),
R(S, "Posição geométrica", "Justificação z", "Z_JUSTIFICATION", "texto", { calc: "vigaJustZ" }),
R(S, "Materiais e acabamentos", "Material estrutural", "STRUCTURAL_MATERIAL_PARAM", "material", { calc: "materialRotulo", escrita: "ajustarTipo.valores.material", leitura: false }),
R(S, "Estrutural", "Peso", "STEEL_ELEM_WEIGHT", "massa", { calc: "acoPeso", ifc: W("OrcaPRO_Perfil", "Peso") }),
R(S, "Estrutural", "Peso exato", "STEEL_ELEM_EXACT_WEIGHT", "massa", { calc: "acoPesoExato", ifc: W("Qto_BeamBaseQuantities", "NetWeight"), orc: X("massa"), orcSoAco: true }),
R(S, "Estrutural", "Área de pintura", "STEEL_ELEM_PAINT_AREA", "area", { calc: "acoAreaPintura", ifc: W("Qto_BeamBaseQuantities", "OuterSurfaceArea"), orc: X("areaForma"), orcSoAco: true }),
R(S, "Cotas", "Comprimento do corte", "STRUCTURAL_FRAME_CUT_LENGTH", "comprimento", { calc: "vigaCorte", ifc: W("Qto_BeamBaseQuantities", "Length"), orc: X("comprimento") }),
R(S, "Cotas", "Comprimento do sistema", "INSTANCE_LENGTH_PARAM", "comprimento", { calc: "vigaSistema" }),
R(S, "Cotas", "Elevação no topo", "STRUCTURAL_ELEVATION_AT_TOP", "comprimento", { calc: "vigaTopo" }),
R(S, "Cotas", "Elevação na parte inferior", "STRUCTURAL_ELEVATION_AT_BOTTOM", "comprimento", { calc: "vigaFundo" }),
R(S, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "pecaVolume", ifc: W("Qto_BeamBaseQuantities", "NetVolume"), orc: X("volume") }),
R(S, "Cotas", "Área de fôrma", "RA_PECA_AREA_FORMA", "area", { calc: "concretoAreaForma", ifc: W("OrcaPRO_Perfil", "AreaForma"), orc: X("areaForma") }),
R(S, "Cotas", "Área de superfície", "RA_PECA_AREA_SUPERFICIE", "area", { calc: "madeiraAreaSuperficie", ifc: W("OrcaPRO_Perfil", "AreaForma"), orc: X("areaForma") }),
R(S, "Outros", "Unida a (geometria)", "RA_UNIAO_GEOMETRIA", "texto", { calc: "uniaoGeo", filtro: false })
].concat(U(false)).concat(aa("Qto_BeamBaseQuantities"))
},
escada: {
nome: "Escadas", ifc: "IFCSTAIR", inventario: "escada", familia: "Escada moldada", prefixo: "E", comum: true,
defs: [
R(S, "Restrições", "Nível base", "STAIRS_BASE_LEVEL_PARAM", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "ajustar.restricoes.nivelBase", leitura: false }),
R(S, "Restrições", "Deslocamento da base", "STAIRS_BASE_OFFSET", "comprimento", { calc: "escadaDeslocBase", escrita: "ajustar.escada.base", leitura: false }),
R(S, "Restrições", "Nível superior", "STAIRS_TOP_LEVEL_PARAM", "nivel", { calc: "escadaNivelSup", escrita: "ajustar.restricoes.restricaoSuperior", leitura: false }),
R(S, "Restrições", "Altura desejada da escada", "STAIRS_STAIRS_HEIGHT", "comprimento", { calc: "escadaDesnivel", escrita: "ajustar.escada.desnivel", leitura: false, faixa: t.escadaDesnivel }),
R(S, "Cotas", "Número desejado de espelhos", "STAIRS_DESIRED_NUMBER_OF_RISERS", "inteiro", { calc: "escadaNDesejado", escrita: "ajustar.escada.n", leitura: false }),
R(S, "Cotas", "Número real de espelhos", "STAIRS_ACTUAL_NUM_RISERS", "inteiro", { calc: "escadaN", ifc: W("Pset_StairCommon", "NumberOfRiser") }),
R(S, "Cotas", "Altura real do espelho", "STAIRS_ACTUAL_RISER_HEIGHT", "comprimento", { calc: "escadaE", ifc: W("Pset_StairCommon", "RiserHeight") }),
R(S, "Cotas", "Profundidade real do piso", "STAIRS_ACTUAL_TREAD_DEPTH", "comprimento", { calc: "escadaP", escrita: "ajustar.escada.piso", leitura: false, ifc: W("Pset_StairCommon", "TreadLength") }),
R(S, "Cotas", "Largura do lance", "RA_ESCADA_LARGURA", "comprimento", { calc: "escadaLargura", escrita: "ajustar.escada.largura", leitura: false, faixa: t.escadaLargura }),
R(S, "Cotas", "Número de pisos", "RA_ESCADA_PISOS", "inteiro", { calc: "escadaPisos", ifc: W("Pset_StairCommon", "NumberOfTreads") }),
R(S, "Cotas", "Volume", "RA_ESCADA_VOLUME", "volume", { calc: "escadaVolume", ifc: W("OrcaPRO_Escada", "Volume"), orc: X("volume") }),
R(S, "Cotas", "Área de piso", "RA_ESCADA_AREA_PISO", "area", { calc: "escadaAreaPiso", ifc: W("OrcaPRO_Escada", "AreaPiso"), orc: X("area") }),
R(S, "Cotas", "Área de espelho", "RA_ESCADA_AREA_ESPELHO", "area", { calc: "escadaAreaEspelho", ifc: W("OrcaPRO_Escada", "AreaEspelho") }),
R(S, "Cotas", "Área de fôrma", "RA_ESCADA_AREA_FORMA", "area", { calc: "escadaAreaForma", ifc: W("OrcaPRO_Escada", "AreaForma"), orc: X("areaForma") }),
R(S, "Cotas", "Comprimento do percurso", "RA_ESCADA_PERCURSO", "comprimento", { calc: "escadaPercurso", ifc: W("OrcaPRO_Escada", "Comprimento"), orc: X("comprimento") }),
R(T, "Regras de cálculo", "Altura máxima do espelho", "STAIRS_ATTR_MAX_RISER_HEIGHT", "comprimento", { calc: "escadaEmax", campo: "emax", escrita: "ajustarTipo.valores.emax", leitura: false, faixa: t.escadaEmax }),
R(T, "Regras de cálculo", "Profundidade mínima do piso", "STAIRS_ATTR_MINIMUM_TREAD_DEPTH", "comprimento", { calc: "escadaPmin", campo: "pmin", escrita: "ajustarTipo.valores.pmin", leitura: false, faixa: t.escadaPmin }),
R(T, "Regras de cálculo", "Largura mínima do lance", "STAIRSTYPE_MINIMUM_RUN_WIDTH", "comprimento", { calc: "escadaLarguraMin", campo: "larguraMin", escrita: "ajustarTipo.valores.larguraMin", leitura: false }),
R(T, "Regras de cálculo", "Regras de cálculo", "STAIRSTYPE_CALCULATION_RULES", "texto", { calc: "escadaRegra" }),
R(T, "Construção", "Tipo de trecho", "STAIRSTYPE_RUN_TYPE", "texto", { calc: "escadaTrecho" }),
R(T, "Construção", "Tipo de segmento de conexão", "STAIRSTYPE_LANDING_TYPE", "texto", { calc: "escadaPatamarTipo" }),
R(T, "Construção", "Função", "FUNCTION_PARAM", "lista", { campo: "funcao", padrao: "Interior", opcoes: ["Interior", "Exterior"], escrita: "ajustarTipo.valores.funcao" })
]
},
lance: {
nome: "Escadas: Lances", ifc: "IFCSTAIRFLIGHT", inventario: "lance_escada", familia: "Lance monolítico", prefixo: null, comum: "leitura", virtual: true,
defs: [
R(S, "Construção", "Começar com espelho", "STAIRS_RUN_BEGIN_WITH_RISER", "simnao", { calc: "verdadeiro" }),
R(S, "Construção", "Finalizar com espelho", "STAIRS_RUN_END_WITH_RISER", "simnao", { calc: "verdadeiro" }),
R(S, "Restrições", "Linha de localização", "STAIRS_RUN_LOCATIONPATH_JUSTFICATION", "texto", { calc: "lanceLocalizacao" }),
R(S, "Restrições", "Altura da base relativa", "STAIRS_RUN_BOTTOM_ELEVATION", "comprimento", { calc: "lanceBaseRel" }),
R(S, "Restrições", "Altura da parte superior relativa", "STAIRS_RUN_TOP_ELEVATION", "comprimento", { calc: "lanceTopoRel" }),
R(S, "Restrições", "Altura do trecho", "STAIRS_RUN_HEIGHT", "comprimento", { calc: "lanceAltura" }),
R(S, "Cotas", "Largura real do lance", "STAIRS_RUN_ACTUAL_RUN_WIDTH", "comprimento", { calc: "lanceLargura" }),
R(S, "Cotas", "Número real de espelhos", "STAIRS_RUN_ACTUAL_NUMBER_OF_RISERS", "inteiro", { calc: "lanceK", ifc: W("Pset_StairFlightCommon", "NumberOfRiser") }),
R(S, "Cotas", "Número real de pisos", "STAIRS_RUN_ACTUAL_NUMBER_OF_TREADS", "inteiro", { calc: "lancePisos", ifc: W("Pset_StairFlightCommon", "NumberOfTreads") }),
R(S, "Cotas", "Altura real do espelho", "STAIRS_RUN_ACTUAL_RISER_HEIGHT", "comprimento", { calc: "escadaE", ifc: W("Pset_StairFlightCommon", "RiserHeight") }),
R(S, "Cotas", "Profundidade real do piso", "STAIRS_RUN_ACTUAL_TREAD_DEPTH", "comprimento", { calc: "escadaP", ifc: W("Pset_StairFlightCommon", "TreadLength") }),
R(S, "Cotas", "Volume", "RA_LANCE_VOLUME", "volume", { calc: "lanceVolume", ifc: W("Qto_StairFlightBaseQuantities", "NetVolume") })
]
},
patamar: {
nome: "Escadas: Patamares", ifc: "IFCSLAB", inventario: "patamar", familia: "Patamar de laje maciça", prefixo: null, comum: "leitura", virtual: true,
defs: [
R(S, "Restrições", "Altura relativa", "STAIRS_LANDING_BASE_ELEVATION", "comprimento", { calc: "patamarAltura" }),
R(S, "Cotas", "Espessura total", "STAIRS_LANDING_THICKNESS", "comprimento", { calc: "patamarEspessura", ifc: W("Qto_SlabBaseQuantities", "Width") }),
R(S, "Cotas", "Área", "RA_PATAMAR_AREA", "area", { calc: "patamarArea", ifc: W("Qto_SlabBaseQuantities", "NetArea") }),
R(S, "Cotas", "Volume", "RA_PATAMAR_VOLUME", "volume", { calc: "patamarVolume", ifc: W("Qto_SlabBaseQuantities", "NetVolume") })
]
},
guarda: {
nome: "Guarda-corpos", ifc: "IFCRAILING", inventario: "guarda_corpo", familia: "Guarda-corpo", prefixo: "GC", comum: true,
defs: [
R(S, "Restrições", "Nível base", "STAIRS_RAILING_BASE_LEVEL_PARAM", "nivel", { calc: "nivelNome" }),
R(S, "Restrições", "Deslocamento da base", "STAIRS_RAILING_HEIGHT_OFFSET", "comprimento", { calc: "guardaDeslocBase" }),
R(S, "Cotas", "Comprimento", "CURVE_ELEM_LENGTH", "comprimento", { calc: "guardaComprimento", ifc: W("Qto_RailingBaseQuantities", "Length"), orc: X("comprimento") }),
R(S, "Cotas", "Montantes", "RA_GUARDA_MONTANTES", "inteiro", { calc: "guardaMontantes", ifc: W("OrcaPRO_GuardaCorpo", "Montantes") }),
R(S, "Cotas", "Comprimento dos montantes", "RA_GUARDA_COMP_MONTANTES", "comprimento", { calc: "guardaCompMontantes", ifc: W("OrcaPRO_GuardaCorpo", "ComprimentoMontantes") }),
R(S, "Cotas", "Área", "RA_GUARDA_AREA", "area", { calc: "guardaArea", ifc: W("OrcaPRO_GuardaCorpo", "Area"), orc: X("area") }),
R(T, "Construção", "Altura do guarda-corpo", "STAIRS_RAILING_HEIGHT", "comprimento", { calc: "guardaAltura", ifc: W("Pset_RailingCommon", "Height") }),
R(T, "Construção", "Colocação do balaústre", "STAIRS_RAILING_BALUSTER_PLACEMENT", "texto", { calc: "guardaColocacao" }),
R(T, "Construção", "Vão máximo entre montantes", "RA_GUARDA_ESPAC", "comprimento", { calc: "guardaEspac", campo: "espac", escrita: "ajustarTipo.valores.espac", leitura: false, faixa: t.guardaEspac }),
R(T, "Corrimão superior", "Usar guarda-corpo superior", "RAILING_SYSTEM_HAS_TOP_RAIL", "simnao", { calc: "verdadeiro" }),
R(T, "Corrimão superior", "Altura", "RAILING_SYSTEM_TOP_RAIL_HEIGHT_PARAM", "comprimento", { calc: "guardaAltura", campo: "altura", escrita: "ajustarTipo.valores.altura", leitura: false, faixa: t.guardaAltura }),
R(T, "Corrimão superior", "Tipo", "RAILING_SYSTEM_TOP_RAIL_TYPES_PARAM", "texto", { calc: "guardaCorrimao" })
]
},
cobertura: {
nome: "Telhados", ifc: "IFCROOF", inventario: null, familia: "Cobertura por águas", prefixo: "C", comum: true,
defs: [
R(S, "Restrições", "Nível base", "RA_COB_NIVEL_BASE", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "ajustar.restricoes.nivelBase", leitura: false, revit: { bip: null, pendente: "B.3 — telhado a coletar" } }),
R(S, "Restrições", "Deslocamento da base do nível", "RA_COB_DESLOC_BASE", "comprimento", { calc: "cobDeslocBase", escrita: "ajustar.restricoes.deslocBase", leitura: false, revit: { bip: null, pendente: "B.3 — telhado a coletar" } }),
R(S, "Cotas", "Inclinação", "ROOF_SLOPE", "inclinacao", { calc: "cobInclinacao", faixa: t.coberturaInclinacao }),
R(S, "Cotas", "Espessura", "RA_COB_ESPESSURA", "comprimento", { calc: "cobEspessura", faixa: t.coberturaEspessura, revit: { bip: null, pendente: "B.3 — telhado a coletar" } }),
R(S, "Cotas", "Beiral", "RA_COB_BEIRAL", "comprimento", { calc: "cobBeiral", faixa: t.coberturaBeiral }),
R(S, "Cotas", "Número de águas", "RA_COB_AGUAS", "inteiro", { calc: "cobAguas" }),
R(S, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "cobArea", ifc: W("Qto_RoofBaseQuantities", "NetArea"), orc: X("area") }),
R(S, "Cotas", "Área de projeção", "RA_COB_AREA_PROJECAO", "area", { calc: "cobProjecao", ifc: W("Qto_RoofBaseQuantities", "ProjectedArea"), orc: X("areaProjecao") }),
R(S, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "cobVolume", ifc: W("OrcaPRO_Cobertura", "Volume"), orc: X("volume") }),
R(S, "Cotas", "Comprimento da cumeeira", "RA_COB_CUMEEIRA", "comprimento", { calc: "cobCumeeira", ifc: W("OrcaPRO_Cobertura", "ComprimentoCumeeira"), orc: X("comprimento") })
]
},
rodape: {
nome: "Rodapés", ifc: "IFCCOVERING", inventario: null, familia: "Rodapé", prefixo: "RO", comum: false,
defs: [
R(S, "Cotas", "Altura", "RA_RODAPE_ALTURA", "comprimento", { calc: "rodapeAltura", escrita: "rodape.altura", leitura: false, casas: 3, faixa: { min: 0.02, max: 0.5 }, padrao: 0.07, ifc: W("OrcaPRO_Rodape", "Altura") }),
R(S, "Cotas", "Espessura", "RA_RODAPE_ESPESSURA", "comprimento", { calc: "rodapeEspessura", escrita: "rodape.espessura", leitura: false, casas: 3, faixa: { min: 0.003, max: 0.1 }, padrao: 0.015, ifc: W("OrcaPRO_Rodape", "Espessura") }),
R(S, "Construção", "Embutido", "RA_RODAPE_EMBUTIDO", "simnao", { calc: "rodapeEmbutido", escrita: "rodape.embutido", leitura: false, padrao: false }),
R(S, "Construção", "Face", "RA_RODAPE_FACE", "lista", { calc: "rodapeFace", escrita: "rodape.face", leitura: false, opcoes: ["Dentro", "Fora", "Ambas"] }),
R(S, "Materiais e acabamentos", "Material", "RA_RODAPE_MATERIAL", "texto", { calc: "rodapeMaterial", escrita: "rodape.material", leitura: false, filtro: false }),
R(S, "Materiais e acabamentos", "Material em uso neste trecho", "RA_RODAPE_MATERIAL_EF", "texto", { calc: "rodapeMaterialEfetivo", filtro: false }),
R(S, "Cotas", "Comprimento", "RA_RODAPE_COMPRIMENTO", "comprimento", { calc: "rodapeComprimento", ifc: W("OrcaPRO_Rodape", "Comprimento"), orc: X("comprimento") }),
R(S, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "rodapeArea", ifc: W("Qto_CoveringBaseQuantities", "NetArea"), orc: X("area") }),
R(S, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "rodapeVolume", ifc: W("OrcaPRO_Rodape", "Volume"), orc: X("volume"), revit: { bip: null, pendente: "Rodapé: peça própria do OrçaPRO" } }),
R(S, "Restrições", "Parede", "RA_RODAPE_PAREDE", "texto", { calc: "rodapeParede" }),
R(S, "Restrições", "Lado da parede", "RA_RODAPE_LADO", "texto", { calc: "rodapeFaceDaParede" }),
R(S, "Restrições", "Ambiente (piso em contato)", "RA_RODAPE_AMBIENTE", "texto", { calc: "rodapeAmbiente" })
]
},
forro: {
nome: "Forros", ifc: "IFCCOVERING", inventario: "forro", familia: "Forro composto", prefixo: "FO", comum: true,
defs: [
R(S, "Restrições", "Nível", "LEVEL_PARAM", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "forro.nivelId", leitura: false }),
R(S, "Restrições", "Altura do deslocamento do nível", "CEILING_HEIGHTABOVELEVEL_PARAM", "comprimento", { calc: "forroDeslocNivel", escrita: "forro.deslocNivel", leitura: false, padrao: 2.6, faixa: t.forroDesloc }),
R(S, "Restrições", "Delimitação de ambientes", "WALL_ATTR_ROOM_BOUNDING", "simnao", { calc: "pecaDelimita", escrita: "forro.delimitaAmbiente", leitura: false, padrao: true }),
R(S, "Restrições", "Contorno", "RA_FORRO_MODO", "texto", { calc: "forroModo" }),
R(S, "Restrições", "Seguir as paredes", "RA_FORRO_SEGUIR", "lista", { calc: "pcSeguir", escrita: "forro.seguir", leitura: false, opcoes: ["Sim", "Não"] }),
R(S, "Restrições", "Arestas que seguem paredes", "RA_FORRO_SEGUIR_ARESTAS", "texto", { calc: "pcSeguirN" }),
R(S, "Cotas", "Inclinação", "ROOF_SLOPE", "angulo", { calc: "forroInclinacao", escrita: "forro.inclinacao", leitura: false, faixa: t.forroInclinacao }),
R(S, "Cotas", "Direção da inclinação", "RA_FORRO_DIR_INCLINACAO", "angulo", { calc: "forroDirInclinacao", escrita: "forro.dirInclinacao", leitura: false }),
R(S, "Cotas", "Perímetro", "HOST_PERIMETER_COMPUTED", "comprimento", { calc: "forroPerimetro", ifc: W("OrcaPRO_Forro", "Perimetro"), orc: X("comprimento") }),
R(S, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "forroArea", ifc: W("Qto_CoveringBaseQuantities", "NetArea"), orc: X("area") }),
R(S, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "forroVolume", ifc: W("OrcaPRO_Forro", "Volume"), orc: X("volume"), revit: { bip: null, pendente: "P2-B — forro composto: o inventário traz o básico (sem volume)" } }),
R(S, "Cotas", "Área bruta", "RA_FORRO_AREA_BRUTA", "area", { calc: "forroAreaBruta", ifc: W("Qto_CoveringBaseQuantities", "GrossArea"), orc: X("areaBruta") }),
R(S, "Cotas", "Área dos furos", "RA_FORRO_AREA_FUROS", "area", { calc: "forroAreaFuros", ifc: W("OrcaPRO_Forro", "AreaFuros") }),
R(S, "Cotas", "Elevação da face inferior", "RA_FORRO_COTA", "comprimento", { calc: "forroCota" }),
R(T, "Construção", "Estrutura", "RA_FORRO_ESTRUTURA", "texto", { calc: "forroEstrutura" }),
R(T, "Construção", "Espessura", "RA_FORRO_ESPESSURA", "comprimento", { calc: "forroEspessura", casas: 4, ifc: W("Qto_CoveringBaseQuantities", "Width") }),
R(T, "Materiais e acabamentos", "Material", "MATERIAL_ID_PARAM", "material", { calc: "forroMaterial" })
]
},
telhado: {
nome: "Telhados", ifc: "IFCROOF", inventario: null, familia: "Telhado básico", prefixo: "TL", comum: true, semTipo: true,
defs: [
R(S, "Restrições", "Nível base", "ROOF_BASE_LEVEL_PARAM", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "telhado.nivelId", leitura: false, revit: V }),
R(S, "Restrições", "Deslocamento da base do nível", "ROOF_LEVEL_OFFSET_PARAM", "comprimento", { calc: "teDesloc", escrita: "telhado.deslocBase", leitura: false, faixa: t.telhadoDesloc, revit: V }),
R(S, "Construção", "Corte de caibro", "ROOF_EAVE_CUT_PARAM", "texto", { calc: "teCorte", revit: V }),
R(S, "Construção", "Beiral (projeção na parede)", "RA_TELHADO_BEIRAL", "comprimento", { calc: "teBeiral", escrita: "telhado.beiral", leitura: false, faixa: t.coberturaBeiral, ifc: W("OrcaPRO_Telhado", "Beiral") }),
R(S, "Construção", "Modo", "RA_TELHADO_MODO", "texto", { calc: "teModo" }),
R(S, "Construção", "Unido ao telhado", "RA_TELHADO_UNIR", "texto", { calc: "teUnir", escrita: "telhado.unir", leitura: false, ifc: W("OrcaPRO_Telhado", "UnidoA") }),
R(S, "Construção", "Seguir as paredes", "RA_TELHADO_SEGUIR", "lista", { calc: "teSeguir", escrita: "telhado.seguir", leitura: false, opcoes: ["Sim", "Não"] }),
R(S, "Construção", "Arestas que seguem paredes", "RA_TELHADO_SEGUIR_ARESTAS", "texto", { calc: "teSeguirN" }),
R(S, "Construção", "Modelo (estrutura e telhas)", "RA_TELHADO_MODELO", "texto", { calc: "teModelo", filtro: false }),
R(S, "Construção", "Avisos do modelo", "RA_TELHADO_AVISOS_MODELO", "texto", { calc: "teAvisosModelo", filtro: false }),
R(S, "Cotas", "Inclinação", "ROOF_SLOPE", "inclinacao", { calc: "teInclinacao", escrita: "telhado.inclinacao", leitura: false, faixa: t.coberturaInclinacao, ifc: W("OrcaPRO_Telhado", "Inclinacao") }),
R(S, "Cotas", "Inclinação por aresta (%)", "RA_TELHADO_INCLINACOES", "texto", { calc: "teInclinacoes", escrita: "telhado.inclinacoes", leitura: false, filtro: false, ifc: W("OrcaPRO_Telhado", "InclinacaoPorAresta") }),
R(S, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "teArea", ifc: W("Qto_RoofBaseQuantities", "NetArea"), orc: X("area") }),
R(S, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "teVolume", ifc: W("OrcaPRO_Telhado", "Volume"), orc: X("volume") }),
R(S, "Cotas", "Aço da trama de terças (conjunto)", "RA_TELHADO_ACO_KG", "massa", { calc: "teAcoKgConj", orc: X("acoKg"), filtro: false, so: "conjunto" }),
R(S, "Cotas", "Aço do X e das correntes (conjunto)", "RA_TELHADO_CONTRAVENTO_KG", "massa", { calc: "teContraventoKg", orc: X("contraventoKg"), filtro: false, so: "conjunto" }),
R(S, "Cotas", "Aço dos calços (conjunto)", "RA_TELHADO_CALCO_KG", "massa", { calc: "teCalcoKg", orc: X("calcoKg"), filtro: false, so: "conjunto" }),
R(S, "Cotas", "Contrarrufo de encontro (conjunto)", "RA_TELHADO_CONTRARRUFO", "comprimento", { calc: "teContrarrufoM", orc: X("contrarrufoM"), filtro: false, so: "conjunto" }),
R(S, "Cotas", "Área de projeção", "RA_TELHADO_PROJECAO", "area", { calc: "teProjecao", ifc: W("Qto_RoofBaseQuantities", "ProjectedArea"), orc: X("areaProjecao") }),
R(S, "Cotas", "Número de águas", "RA_TELHADO_AGUAS", "inteiro", { calc: "teAguas", ifc: W("OrcaPRO_Telhado", "Aguas") }),
R(S, "Cotas", "Comprimento da cumeeira", "RA_TELHADO_CUMEEIRA", "comprimento", { calc: "teCumeeira", ifc: W("OrcaPRO_Telhado", "Cumeeira"), orc: X("comprimento") }),
R(S, "Cotas", "Comprimento dos espigões", "RA_TELHADO_ESPIGAO", "comprimento", { calc: "teEspigao", ifc: W("OrcaPRO_Telhado", "Espigoes"), orc: X("espigao") }),
R(S, "Cotas", "Comprimento dos rincões", "RA_TELHADO_RINCAO", "comprimento", { calc: "teRincao", ifc: W("OrcaPRO_Telhado", "Rincoes"), orc: X("rincao") }),
R(S, "Cotas", "Comprimento do beiral", "RA_TELHADO_BEIRAL_COMP", "comprimento", { calc: "teBeiralComp", ifc: W("OrcaPRO_Telhado", "ComprimentoBeiral"), orc: X("beiral") }),
R(S, "Cotas", "Comprimento das empenas", "RA_TELHADO_EMPENA", "comprimento", { calc: "teEmpena", ifc: W("OrcaPRO_Telhado", "ComprimentoEmpenas"), orc: X("empena") }),
R(S, "Cotas", "Cota do apoio", "RA_TELHADO_COTA_APOIO", "comprimento", { calc: "teCotaApoio" }),
R(S, "Cotas", "Altura máxima do cume", "ACTUAL_MAX_RIDGE_HEIGHT_PARAM", "comprimento", { calc: "teCotaCumeeira", revit: V }),
R(S, "Cotas", "Área recortada pela união", "RA_TELHADO_AREA_UNIAO", "area", { calc: "teAreaRemovida" }),
R(T, "Construção", "Estrutura", "ROOF_STRUCTURE_ID_PARAM", "texto", { calc: "teEstrutura", revit: V }),
R(T, "Construção", "Espessura padrão", "ROOF_ATTR_DEFAULT_THICKNESS_PARAM", "comprimento", { calc: "teEspessura", casas: 4, revit: V }),
R(T, "Materiais e acabamentos", "Material", "RA_TELHADO_MATERIAL", "material", { calc: "teMaterial" })
]
},
platibanda: {
nome: "Platibandas", ifc: "IFCWALL", inventario: null, familia: "Platibanda", prefixo: "PL", comum: true, semTipo: true,
defs: [
R(S, "Construção", "Material", "RA_PLATIBANDA_MATERIAL", "texto", { calc: "plMaterial", ifc: W("OrcaPRO_Platibanda", "Material") }),
R(S, "Outros", "ID de hospedeiro", "HOST_ID_PARAM", "texto", { calc: "plTelhado" }),
R(S, "Cotas", "Espessura", "RA_PLATIBANDA_ESPESSURA", "comprimento", { calc: "plEspessura", escrita: "platibanda.espessura", leitura: false, ifc: W("OrcaPRO_Platibanda", "Espessura") }),
R(S, "Cotas", "Altura", "RA_PLATIBANDA_ALTURA", "comprimento", { calc: "plAltura", escrita: "platibanda.altura", leitura: false, ifc: W("OrcaPRO_Platibanda", "Altura") }),
R(S, "Restrições", "Cota da base", "RA_PLATIBANDA_BASE", "comprimento", { calc: "plBase", escrita: "platibanda.base", leitura: false, ifc: W("OrcaPRO_Platibanda", "CotaBase") }),
R(S, "Cotas", "Cota do topo", "RA_PLATIBANDA_TOPO", "comprimento", { calc: "plTopo", escrita: "platibanda.topo", leitura: false, ifc: W("OrcaPRO_Platibanda", "CotaTopo") }),
R(S, "Cotas", "Comprimento", "CURVE_ELEM_LENGTH", "comprimento", { calc: "plComprimento", ifc: W("Qto_WallBaseQuantities", "Length"), orc: X("comprimento") }),
R(S, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "plArea", ifc: W("Qto_WallBaseQuantities", "NetSideArea"), orc: X("area") }),
R(S, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "plVolume", ifc: W("Qto_WallBaseQuantities", "NetVolume"), orc: X("volume") })
]
},
borda: {
nome: "Bordas do telhado", ifc: "IFCCOVERING", inventario: null, familia: null, prefixo: "BT", comum: true, semTipo: true,
defs: [
R(S, "Restrições", "Tipo de borda", "RA_BORDA_TIPO", "texto", { calc: "boTipo" }),
R(S, "Restrições", "Arestas do telhado", "RA_BORDA_ARESTAS", "texto", { calc: "boArestas" }),
R(S, "Outros", "ID de hospedeiro", "HOST_ID_PARAM", "texto", { calc: "boTelhado" }),
R(S, "Cotas", "Comprimento", "CURVE_ELEM_LENGTH", "comprimento", { calc: "boComprimento", ifc: W("OrcaPRO_Borda", "Comprimento"), orc: X("comprimento") }),
R(S, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "boArea", ifc: W("OrcaPRO_Borda", "Area"), orc: X("area") }),
R(S, "Cotas", "Largura do perfil", "RA_BORDA_LARGURA", "comprimento", { calc: "boLargura", escrita: "borda.largura", leitura: false, ifc: W("OrcaPRO_Borda", "LarguraPerfil") }),
R(S, "Cotas", "Altura do perfil", "RA_BORDA_ALTURA", "comprimento", { calc: "boAltura", escrita: "borda.altura", leitura: false, ifc: W("OrcaPRO_Borda", "AlturaPerfil") })
]
},
fundacao: {
nome: "Fundações estruturais", ifc: "IFCFOOTING", inventario: null, familia: null, prefixo: "F", comum: true, semTipo: true,
defs: [
R(S, "Restrições", "Nível", "FAMILY_LEVEL_PARAM", "nivel", { calc: "nivelNome", campo: "nivelId", escrita: "fundacao.nivelId", leitura: false }),
R(S, "Restrições", "Deslocamento do topo", "RA_FUND_DESLOC_TOPO", "comprimento", { calc: "fuDesloc", escrita: "fundacao.deslocTopo", leitura: false, faixa: t.fundDesloc }),
R(S, "Construção", "Tipo de fundação", "RA_FUND_TIPO", "texto", { calc: "fuTipo", ifc: W("OrcaPRO_Fundacao", "Tipo") }),
R(S, "Cotas", "Largura", "RA_FUND_LARGURA", "comprimento", { calc: "fuLargura", escrita: "fundacao.largura", leitura: false, faixa: t.fundDim, ifc: W("OrcaPRO_Fundacao", "Largura") }),
R(S, "Cotas", "Comprimento", "RA_FUND_COMPRIMENTO", "comprimento", { calc: "fuComprimento", escrita: "fundacao.comprimento", leitura: false, faixa: t.fundDim, ifc: W("OrcaPRO_Fundacao", "Comprimento") }),
R(S, "Cotas", "Altura (espessura da fundação)", "RA_FUND_ALTURA", "comprimento", { calc: "fuAltura", escrita: "fundacao.altura", leitura: false, faixa: t.fundAltura, ifc: W("OrcaPRO_Fundacao", "Altura") }),
R(S, "Cotas", "Altura do rodapé (chanfrada)", "RA_FUND_ALTURA_BASE", "comprimento", { calc: "fuAlturaBase", escrita: "fundacao.alturaBase", leitura: false }),
R(S, "Cotas", "Largura do topo (chanfrada)", "RA_FUND_LARGURA_TOPO", "comprimento", { calc: "fuLarguraTopo", escrita: "fundacao.larguraTopo", leitura: false }),
R(S, "Cotas", "Comprimento do topo (chanfrada)", "RA_FUND_COMPRIMENTO_TOPO", "comprimento", { calc: "fuComprimentoTopo", escrita: "fundacao.comprimentoTopo", leitura: false }),
R(S, "Cotas", "Número de estacas", "RA_FUND_N_ESTACAS", "inteiro", { calc: "fuNEstacas", escrita: "fundacao.nEstacas", leitura: false, ifc: W("OrcaPRO_Fundacao", "NumeroEstacas") }),
R(S, "Cotas", "Diâmetro da estaca", "RA_FUND_DIAMETRO", "comprimento", { calc: "fuDiametro", escrita: "fundacao.diametro", leitura: false, ifc: W("OrcaPRO_Fundacao", "DiametroEstaca") }),
R(S, "Cotas", "Comprimento da estaca", "RA_FUND_COMP_ESTACA", "comprimento", { calc: "fuCompEstaca", escrita: "fundacao.comprimentoEstaca", leitura: false, ifc: W("OrcaPRO_Fundacao", "ComprimentoEstaca") }),
R(S, "Cotas", "Espaçamento das estacas", "RA_FUND_ESPACAMENTO", "comprimento", { calc: "fuEspacamento", escrita: "fundacao.espacamento", leitura: false }),
R(S, "Cotas", "Elevação no topo", "STRUCTURAL_ELEVATION_AT_TOP", "comprimento", { calc: "fuTopo" }),
R(S, "Cotas", "Elevação na parte inferior", "STRUCTURAL_ELEVATION_AT_BOTTOM", "comprimento", { calc: "fuFundo" }),
R(S, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", { calc: "fuVolume", ifc: W("OrcaPRO_Fundacao", "Volume"), orc: X("volume") }),
R(S, "Cotas", "Área da base", "RA_FUND_AREA_BASE", "area", { calc: "fuAreaBase", ifc: W("OrcaPRO_Fundacao", "AreaBase"), orc: X("area") }),
R(S, "Cotas", "Área de fôrma", "RA_FUND_AREA_FORMA", "area", { calc: "fuForma", ifc: W("OrcaPRO_Fundacao", "AreaForma"), orc: X("areaForma") }),
R(S, "Cotas", "Comprimento (baldrame, estaca; perímetro do radier)", "RA_FUND_COMPRIMENTO_PECA", "comprimento", { calc: "fuComprimentoPeca", ifc: W("OrcaPRO_Fundacao", "ComprimentoPeca"), orc: X("comprimento") }),
R(S, "Cotas", "Estacas (comprimento total)", "RA_FUND_ESTACAS", "comprimento", { calc: "fuEstacas", ifc: W("OrcaPRO_Fundacao", "EstacasComprimento"), orc: X("estacas") }),
R(S, "Cotas", "Estacas (volume)", "RA_FUND_VOL_ESTACAS", "volume", { calc: "fuVolEstacas", ifc: W("OrcaPRO_Fundacao", "EstacasVolume"), orc: X("volumeEstacas") }),
R(S, "Cotas", "Escavação", "RA_FUND_ESCAVACAO", "volume", { calc: "fuEscavacao", ifc: W("OrcaPRO_Fundacao", "Escavacao"), orc: X("escavacao") }),
R(S, "Cotas", "Profundidade da escavação", "RA_FUND_PROF_ESC", "comprimento", { calc: "fuProfEsc" }),
R(S, "Cotas", "Reaterro", "RA_FUND_REATERRO", "volume", { calc: "fuReaterro", ifc: W("OrcaPRO_Fundacao", "Reaterro"), orc: X("reaterro") }),
R(S, "Cotas", "Lastro (volume)", "RA_FUND_LASTRO", "volume", { calc: "fuLastro", ifc: W("OrcaPRO_Fundacao", "LastroVolume"), orc: X("lastro") }),
R(S, "Cotas", "Lastro (área)", "RA_FUND_LASTRO_AREA", "area", { calc: "fuLastroArea", ifc: W("OrcaPRO_Fundacao", "LastroArea"), orc: X("lastroArea") }),
R(S, "Construção", "Espessura do lastro", "RA_FUND_LASTRO_ESP", "comprimento", { calc: "fuLastroEsp", escrita: "fundacao.lastro", leitura: false }),
R(S, "Construção", "Folga da escavação (cada lado)", "RA_FUND_FOLGA", "comprimento", { calc: "fuFolga", escrita: "fundacao.folga", leitura: false }),
R(S, "Construção", "Cota do terreno (em relação ao nível)", "RA_FUND_TERRENO", "comprimento", { calc: "fuTerreno", escrita: "fundacao.terreno", leitura: false }),
R(S, "Estrutural", "Taxa de aço", "RA_FUND_TAXA_ACO", "numero", { calc: "fuTaxa", escrita: "fundacao.taxaAco", leitura: false, un: "kg/m³", casas: 1, ifc: W("OrcaPRO_Fundacao", "TaxaAco") }),
R(S, "Estrutural", "Aço (pela taxa)", "RA_FUND_ACO", "massa", { calc: "fuAco", ifc: W("OrcaPRO_Fundacao", "Aco"), orc: X("aco") }),
R(S, "Estrutural", "Taxa de aço das estacas", "RA_FUND_TAXA_ACO_ESTACA", "numero", { calc: "fuTaxaEstaca", escrita: "fundacao.taxaAcoEstaca", leitura: false, un: "kg/m³", casas: 1 }),
R(S, "Estrutural", "Aço das estacas (pela taxa)", "RA_FUND_ACO_ESTACAS", "massa", { calc: "fuAcoEstacas", ifc: W("OrcaPRO_Fundacao", "AcoEstacas"), orc: X("acoEstacas") }),
R(S, "Materiais e acabamentos", "Material estrutural", "STRUCTURAL_MATERIAL_PARAM", "material", { calc: "fuMaterial" })
].concat(U(true, true))
},
porta: {
nome: "Portas", ifc: "IFCDOOR", inventario: "porta", familia: null, prefixo: "P", comum: true, grupoFamilia: true,
defs: ba("porta")
},
janela: {
nome: "Janelas", ifc: "IFCWINDOW", inventario: "janela", familia: null, prefixo: "J", comum: true, grupoFamilia: true,
defs: ba("janela")
},
generico: {
nome: "Modelos genéricos", ifc: "IFCBUILDINGELEMENTPROXY", inventario: null, familia: null, prefixo: "G", comum: true, grupoFamilia: true,
defs: ba("generico")
},
tubo: {
nome: "Tubulação", ifc: "IFCPIPESEGMENT", inventario: "tubo", familia: null, prefixo: null, comum: false, mep: true,
defs: [
R(S, "Restrições", "Elevação central do início", "RBS_START_OFFSET_PARAM", "comprimento", { calc: "mepElevIni", casas: 3, escrita: "instCota.p1", leitura: false }),
R(S, "Restrições", "Elevação central de término", "RBS_END_OFFSET_PARAM", "comprimento", { calc: "mepElevFim", casas: 3, escrita: "instCota.p2", leitura: false }),
R(S, "Restrições", "Inclinação", "RBS_PIPE_SLOPE", "inclinacao", { calc: "mepInclinacao", casas: 2 }),
R(S, "Mecânica", "Classificação do sistema", "RBS_SYSTEM_CLASSIFICATION_PARAM", "texto", { calc: "mepSistema" }),
R(S, "Mecânica", "Tipo de sistema", "RBS_PIPING_SYSTEM_TYPE_PARAM", "texto", { calc: "mepTipoSistema" }),
R(S, "Mecânica", "Nome do sistema", "RBS_SYSTEM_NAME_PARAM", "texto", { calc: "mepNomeSistema", escrita: "instSistema.nome", leitura: false }),
R(S, "Mecânica", "Abreviatura do sistema", "RBS_DUCT_PIPE_SYSTEM_ABBREVIATION_PARAM", "texto", { calc: "mepAbrev" }),
R(S, "Mecânica", "Material", "RBS_PIPE_MATERIAL_PARAM", "texto", { calc: "mepMaterial" }),
R(S, "Mecânica", "Segmento de tubulação", "RBS_PIPE_SEGMENT_PARAM", "texto", { calc: "mepSegmento" }),
R(S, "Cotas", "Diâmetro", "RBS_PIPE_DIAMETER_PARAM", "inteiro", { calc: "mepDn", un: "mm", escrita: "instAlterar.dn", leitura: false }),
R(S, "Cotas", "Tamanho", "RBS_CALCULATED_SIZE", "texto", { calc: "mepTamanho" }),
R(S, "Cotas", "Comprimento", "CURVE_ELEM_LENGTH", "comprimento", { calc: "mepComprimento", casas: 3, ifc: W("Qto_PipeSegmentBaseQuantities", "Length") }),
R(S, "Cotas", "Comprimento em planta", "RA_MEP_COMPRIMENTO_PLANTA", "comprimento", { calc: "mepComprimentoH", casas: 3 }),
R(S, "Cotas", "Desnível", "RA_MEP_DESNIVEL", "comprimento", { calc: "mepDesnivel", casas: 3 }),
R(S, "Dados de identidade", "Aplicação (SINAPI)", "RA_MEP_APLICACAO", "texto", { calc: "mepAplicacao" }),
R(S, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigo" })
]
},
conexao_tubo: {
nome: "Conexões de tubo", ifc: "IFCPIPEFITTING", inventario: "conexao_tubo", familia: null, prefixo: null, comum: false, mep: true,
defs: [
R(S, "Mecânica", "Classificação do sistema", "RBS_SYSTEM_CLASSIFICATION_PARAM", "texto", { calc: "mepSistema" }),
R(S, "Mecânica", "Tipo de sistema", "RBS_PIPING_SYSTEM_TYPE_PARAM", "texto", { calc: "mepTipoSistema" }),
R(S, "Mecânica", "Nome do sistema", "RBS_SYSTEM_NAME_PARAM", "texto", { calc: "mepNomeSistema" }),
R(S, "Mecânica", "Abreviatura do sistema", "RBS_DUCT_PIPE_SYSTEM_ABBREVIATION_PARAM", "texto", { calc: "mepAbrev" }),
R(S, "Cotas", "Ângulo", "RA_MEP_ANGULO", "angulo", { calc: "mepAngulo", revit: { bip: null, nome: "Angle" } }),
R(S, "Cotas", "Diâmetro nominal", "RBS_PIPE_DIAMETER_PARAM", "inteiro", { calc: "mepDn", un: "mm", escrita: "instAlterar.dn", leitura: false, revit: { bip: null, nome: "Nominal Diameter" } }),
R(S, "Cotas", "Tamanho", "RBS_CALCULATED_SIZE", "texto", { calc: "mepTamanho" }),
R(S, "Dados de identidade", "Conexão", "RA_MEP_CONEXAO", "texto", { calc: "mepTipoConexao" }),
R(S, "Dados de identidade", "Trechos", "RA_MEP_TRECHOS", "texto", { calc: "mepTrechos" }),
R(S, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigo" })
]
},
acessorio_tubo: {
nome: "Acessórios do tubo", ifc: "IFCVALVE", inventario: null, familia: null, prefixo: null, comum: false, mep: true,
defs: [
R(S, "Mecânica", "Classificação do sistema", "RBS_SYSTEM_CLASSIFICATION_PARAM", "texto", { calc: "mepSistema" }),
R(S, "Mecânica", "Tipo de sistema", "RBS_PIPING_SYSTEM_TYPE_PARAM", "texto", { calc: "mepTipoSistema" }),
R(S, "Mecânica", "Nome do sistema", "RBS_SYSTEM_NAME_PARAM", "texto", { calc: "mepNomeSistema" }),
R(S, "Mecânica", "Abreviatura do sistema", "RBS_DUCT_PIPE_SYSTEM_ABBREVIATION_PARAM", "texto", { calc: "mepAbrev" }),
R(S, "Cotas", "Tamanho", "RBS_CALCULATED_SIZE", "texto", { calc: "mepTamanho" }),
R(S, "Cotas", "Face a face", "RA_MEP_FACE_A_FACE", "comprimento", { calc: "mepFaceAFace", casas: 3 }),
R(S, "Dados de identidade", "Variante", "RA_MEP_VARIANTE", "texto", { calc: "mepVariante" }),
R(S, "Dados de identidade", "Trechos", "RA_MEP_TRECHOS", "texto", { calc: "mepTrechos" }),
R(S, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigo" })
]
},
eletroduto: {
nome: "Conduites", ifc: "IFCCABLECARRIERSEGMENT", inventario: null, familia: null, prefixo: null, comum: false, mep: true,
defs: [
R(S, "Restrições", "Elevação central do início", "RBS_START_OFFSET_PARAM", "comprimento", { calc: "mepElevIni", casas: 3 }),
R(S, "Restrições", "Elevação central de término", "RBS_END_OFFSET_PARAM", "comprimento", { calc: "mepElevFim", casas: 3 }),
R(S, "Elétrica", "Material", "RA_MEP_MATERIAL", "texto", { calc: "mepMaterial" }),
R(S, "Elétrica", "Nome do sistema", "RA_MEP_NOME_SISTEMA", "texto", { calc: "mepNomeSistema", escrita: "instSistema.nome", leitura: false }),
R(S, "Cotas", "Diâmetro (tamanho comercial)", "RA_MEP_DN", "inteiro", { calc: "mepDn", un: "mm", escrita: "instAlterar.dn", leitura: false }),
R(S, "Cotas", "Tamanho", "RBS_CALCULATED_SIZE", "texto", { calc: "mepTamanho" }),
R(S, "Cotas", "Comprimento", "CURVE_ELEM_LENGTH", "comprimento", { calc: "mepComprimento", casas: 3 }),
R(S, "Dados de identidade", "Aplicação (SINAPI)", "RA_MEP_APLICACAO", "texto", { calc: "mepAplicacao" }),
R(S, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigo" })
]
},
conexao_eletroduto: {
nome: "Conexões do conduite", ifc: "IFCCABLECARRIERFITTING", inventario: null, familia: null, prefixo: null, comum: false, mep: true,
defs: [
R(S, "Elétrica", "Nome do sistema", "RA_MEP_NOME_SISTEMA", "texto", { calc: "mepNomeSistema" }),
R(S, "Cotas", "Tamanho", "RBS_CALCULATED_SIZE", "texto", { calc: "mepTamanho" }),
R(S, "Dados de identidade", "Conexão", "RA_MEP_CONEXAO", "texto", { calc: "mepTipoConexao" }),
R(S, "Dados de identidade", "Trechos", "RA_MEP_TRECHOS", "texto", { calc: "mepTrechos" }),
R(S, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigo" })
]
},
bandeja: {
nome: "Bandejas de cabos", ifc: "IFCCABLECARRIERSEGMENT", inventario: null, familia: null, prefixo: null, comum: false, mep: true,
defs: [
R(S, "Restrições", "Elevação central do início", "RBS_START_OFFSET_PARAM", "comprimento", { calc: "mepElevIni", casas: 3 }),
R(S, "Restrições", "Elevação central de término", "RBS_END_OFFSET_PARAM", "comprimento", { calc: "mepElevFim", casas: 3 }),
R(S, "Elétrica", "Nome do sistema", "RA_MEP_NOME_SISTEMA", "texto", { calc: "mepNomeSistema", escrita: "instSistema.nome", leitura: false }),
R(S, "Cotas", "Largura", "RA_MEP_LARGURA", "comprimento", { calc: "mepLargura", casas: 3 }),
R(S, "Cotas", "Altura", "RA_MEP_ALTURA", "comprimento", { calc: "mepAltura", casas: 3 }),
R(S, "Cotas", "Tamanho", "RBS_CALCULATED_SIZE", "texto", { calc: "mepTamanho" }),
R(S, "Cotas", "Comprimento", "CURVE_ELEM_LENGTH", "comprimento", { calc: "mepComprimento", casas: 3 }),
R(S, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigo" })
]
},
conexao_bandeja: {
nome: "Conexões da bandeja de cabos", ifc: "IFCCABLECARRIERFITTING", inventario: null, familia: null, prefixo: null, comum: false, mep: true,
defs: [
R(S, "Elétrica", "Nome do sistema", "RA_MEP_NOME_SISTEMA", "texto", { calc: "mepNomeSistema" }),
R(S, "Cotas", "Tamanho", "RBS_CALCULATED_SIZE", "texto", { calc: "mepTamanho" }),
R(S, "Dados de identidade", "Conexão", "RA_MEP_CONEXAO", "texto", { calc: "mepTipoConexao" }),
R(S, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigo" })
]
},
dispositivo_eletrico: { nome: "Dispositivos elétricos", ifc: "IFCOUTLET", inventario: null, familia: null, prefixo: "DE", comum: true, grupoFamilia: true, defs: ba("dispositivo_eletrico").concat(ca()) },
luminaria: { nome: "Luminárias", ifc: "IFCLIGHTFIXTURE", inventario: null, familia: null, prefixo: "LU", comum: true, grupoFamilia: true, defs: ba("luminaria").concat(ca()) },
equipamento_eletrico: { nome: "Equipamento elétrico", ifc: "IFCELECTRICDISTRIBUTIONBOARD", inventario: null, familia: null, prefixo: "QD", comum: true, grupoFamilia: true, defs: ba("equipamento_eletrico").concat(ca()) },
ambiente: {
nome: "Ambientes", ifc: "IFCSPACE", inventario: "ambiente", familia: null, prefixo: null, comum: false, semTipo: true,
defs: [
R(S, "Restrições", "Nível", "ROOM_LEVEL_ID", "nivel", { calc: "ambNivel" }),
R(S, "Restrições", "Limite superior", "ROOM_UPPER_LEVEL", "nivel", { calc: "ambLimiteSup", escrita: "ajustarAmbiente.limiteSuperior", leitura: false }),
R(S, "Restrições", "Deslocamento do limite", "ROOM_UPPER_OFFSET", "comprimento", { calc: "ambDeslocLimite", escrita: "ajustarAmbiente.deslocLimite", leitura: false }),
R(S, "Restrições", "Deslocamento da base", "ROOM_LOWER_OFFSET", "comprimento", { calc: "ambDeslocBase", escrita: "ajustarAmbiente.deslocBase", leitura: false }),
R(S, "Cotas", "Área", "ROOM_AREA", "area", { calc: "ambArea", ifc: W("Qto_SpaceBaseQuantities", "NetFloorArea"), orc: X("area") }),
R(S, "Cotas", "Perímetro", "ROOM_PERIMETER", "comprimento", { calc: "ambPerimetro", ifc: W("Qto_SpaceBaseQuantities", "NetPerimeter"), orc: X("comprimento") }),
R(S, "Cotas", "Volume", "ROOM_VOLUME", "volume", { calc: "ambVolume", ifc: W("Qto_SpaceBaseQuantities", "NetVolume"), orc: X("volume") }),
R(S, "Cotas", "Altura não delimitada", "ROOM_HEIGHT", "comprimento", { calc: "ambAltura", ifc: W("Qto_SpaceBaseQuantities", "Height") }),
R(S, "Cotas", "Cálculo da altura", "ROOM_COMPUTATION_HEIGHT", "comprimento", { calc: "ambCalcAltura" }),
R(S, "Cotas", "Situação", "RA_AMBIENTE_SITUACAO", "texto", { calc: "ambSituacao" }),
R(S, "Cotas", "Limite de cálculo de área", "RA_AMBIENTE_REGRA", "texto", { calc: "ambRegra", filtro: false }),
R(S, "Dados de identidade", "Número", "ROOM_NUMBER", "texto", { calc: "ambNumero", escrita: "ajustarAmbiente.numero", leitura: false, identificador: true, ifc: { atributo: "Name" } }),
R(S, "Dados de identidade", "Nome", "ROOM_NAME", "texto", { campo: "nome", padrao: "Ambiente", escrita: "ajustarAmbiente.nome", identificador: true, ifc: { atributo: "LongName" } }),
R(S, "Dados de identidade", "Acabamento do piso", "ROOM_FINISH_FLOOR", "texto", { campo: "acabPiso", escrita: "ajustarAmbiente.acabPiso", identificador: true, ifc: W("Pset_SpaceCoveringRequirements", "FloorCovering") }),
R(S, "Dados de identidade", "Acabamento base", "ROOM_FINISH_BASE", "texto", { campo: "acabBase", escrita: "ajustarAmbiente.acabBase", identificador: true, ifc: W("Pset_SpaceCoveringRequirements", "SkirtingBoard") }),
R(S, "Dados de identidade", "Acabamento da parede", "ROOM_FINISH_WALL", "texto", { campo: "acabParede", escrita: "ajustarAmbiente.acabParede", identificador: true, ifc: W("Pset_SpaceCoveringRequirements", "WallCovering") }),
R(S, "Dados de identidade", "Acabamento do forro", "ROOM_FINISH_CEILING", "texto", { campo: "acabForro", escrita: "ajustarAmbiente.acabForro", identificador: true, ifc: W("Pset_SpaceCoveringRequirements", "CeilingCovering") }),
R(S, "Dados de identidade", "Ocupação", "ROOM_OCCUPANCY", "texto", { campo: "ocupacao", escrita: "ajustarAmbiente.ocupacao", ifc: W("Pset_SpaceOccupancyRequirements", "OccupancyType") }),
R(S, "Dados de identidade", "Ocupante", "RA_AMBIENTE_OCUPANTE", "texto", { campo: "ocupante", escrita: "ajustarAmbiente.ocupante", revit: { bip: null, nome: "Ocupante" } }),
R(S, "Dados de identidade", "Departamento", "ROOM_DEPARTMENT", "texto", { campo: "departamento", escrita: "ajustarAmbiente.departamento", ifc: W("OrcaPRO_Ambiente", "Departamento") }),
R(S, "Dados de identidade", "Comentários", "ALL_MODEL_INSTANCE_COMMENTS", "texto", { campo: "comentarios", escrita: "ajustarAmbiente.comentarios", identificador: true, ifc: W("OrcaPRO_Identidade", "Comentarios") }),
R(S, "Dados de identidade", "Imagem", "ALL_MODEL_IMAGE", "texto", { campo: "imagem", escrita: "ajustarAmbiente.imagem", filtro: false }),
R(S, "Fases", "Fase", "ROOM_PHASE", "fase", { calc: "faseNova" }),
R(S, "Outros", "Categoria", "ELEM_CATEGORY_PARAM", "texto", { calc: "categoriaNome" }),
R(S, "Parâmetros IFC", "Exportar para IFC", "IFC_EXPORT_ELEMENT", "texto", { calc: "ifcExporta", tabela: false }),
R(S, "Parâmetros IFC", "Exportar para IFC como", "IFC_EXPORT_ELEMENT_AS", "texto", { calc: "ifcEntidade" }),
R(S, "Parâmetros IFC", "IfcGUID", "IFC_GUID", "texto", { calc: "ifcGuid", filtro: false })
]
}
};
(function () {
var Na = "P11 — nome PT-BR a conferir na próxima coleta do inventário; o par nome × BIP confere na coleta";
function Oa(Sa) { Sa.revit = { bip: null, pendente: Na }; return Sa; }
function Pa(Sa, Ta, Ua) { Ua = Ua || {}; Ua.escrita = "p11." + Sa + "." + Ta; Ua.leitura = false; return Ua; }
var Qa = "OrcaPRO_Terreno", Ra = "OrcaPRO_Terraplenagem";
$.topossolido = {
nome: "Sólido topográfico", ifc: "IFCGEOGRAPHICELEMENT", inventario: null, familia: "Sólido topográfico", prefixo: "TS", comum: true, semTipo: true,
defs: [
R(S, "Cotas", "Área projetada", "PROJECTED_SURFACE_AREA", "area", Oa({ calc: "topoAreaProj", ifc: W(Qa, "AreaProjetada"), orc: X("areaProjecao") })),
R(S, "Cotas", "Área da superfície", "SURFACE_AREA", "area", Oa({ calc: "topoAreaSup", ifc: W(Qa, "AreaSuperficie"), orc: X("area") })),
R(S, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", Oa({ calc: "topoVolume", ifc: W(Qa, "Volume"), orc: X("volume") })),
R(S, "Cotas", "Cota mínima", "RA_TOPO_COTA_MIN", "comprimento", { calc: "topoCotaMin", ifc: W(Qa, "CotaMinima") }),
R(S, "Cotas", "Cota máxima", "RA_TOPO_COTA_MAX", "comprimento", { calc: "topoCotaMax", ifc: W(Qa, "CotaMaxima") }),
R(S, "Cotas", "Cota do fundo", "RA_TOPO_COTA_FUNDO", "comprimento", { calc: "topoCotaFundo" }),
R(S, "Construção", "Espessura", "RA_TOPO_ESPESSURA", "comprimento", Pa("topossolido", "espessura", { calc: "topoEspessura", faixa: { min: 0.05, max: 100 }, padrao: 1 })),
R(S, "Construção", "Intervalo das curvas de nível", "RA_TOPO_PASSO", "comprimento", Pa("topossolido", "passoCurvas", { calc: "topoPasso", faixa: { min: 0.05, max: 50 }, padrao: 1 })),
R(S, "Construção", "Rotular curvas mestras", "RA_TOPO_ROTULAR", "simnao", Pa("topossolido", "rotularMestras", { campo: "rotularMestras", padrao: false })),
R(S, "Materiais e acabamentos", "Material", "RA_TOPO_MATERIAL", "texto", Pa("topossolido", "material", { calc: "terrenoMaterial" })),
R(S, "Dados de identidade", "Nome", "RA_TOPO_NOME", "texto", Pa("topossolido", "nome", { calc: "terrenoNome", identificador: true })),
R(S, "Outros", "Origem", "RA_TOPO_ORIGEM", "texto", { calc: "topoOrigem" }),
R(S, "Outros", "Pontos", "RA_TOPO_PONTOS", "inteiro", { calc: "topoPontos" }),
R(S, "Outros", "Triângulos", "RA_TOPO_TRIANGULOS", "inteiro", { calc: "topoTriangulos" })
]
};
$.subregiao = {
nome: "Subdivisões", ifc: "IFCGEOGRAPHICELEMENT", inventario: null, familia: "Subdivisão do sólido topográfico", prefixo: "SR", comum: true, semTipo: true,
defs: [
R(S, "Cotas", "Área projetada", "PROJECTED_SURFACE_AREA", "area", Oa({ calc: "topoAreaProj", ifc: W(Qa, "AreaProjetada"), orc: X("areaProjecao") })),
R(S, "Cotas", "Área da superfície", "SURFACE_AREA", "area", Oa({ calc: "topoAreaSup", ifc: W(Qa, "AreaSuperficie"), orc: X("area") })),
R(S, "Materiais e acabamentos", "Material", "RA_SUB_MATERIAL", "texto", Pa("subregiao", "material", { calc: "terrenoMaterial" })),
R(S, "Dados de identidade", "Nome", "RA_SUB_NOME", "texto", Pa("subregiao", "nome", { calc: "terrenoNome", identificador: true })),
R(S, "Outros", "Sólido topográfico", "RA_TERRENO_HOST", "texto", { calc: "terrenoHost" })
]
};
$.plataforma = {
nome: "Plataformas", ifc: "IFCGEOGRAPHICELEMENT", inventario: null, familia: "Plataforma", prefixo: "PL", comum: true, semTipo: true,
defs: [
R(S, "Restrições", "Nível", "LEVEL_PARAM", "nivel", Oa(Pa("plataforma", "nivelId", { calc: "platNivel" }))),
R(S, "Restrições", "Altura do deslocamento do nível", "BUILDINGPAD_HEIGHTABOVELEVEL_PARAM", "comprimento", Oa(Pa("plataforma", "deslocNivel", { calc: "platDesloc", faixa: { min: -1000, max: 1000 }, padrao: 0 }))),
R(S, "Restrições", "Cota da plataforma", "RA_PLAT_COTA", "comprimento", { calc: "platCota", ifc: W(Ra, "Cota") }),
R(S, "Cotas", "Área projetada", "PROJECTED_SURFACE_AREA", "area", Oa({ calc: "platAreaProj", ifc: W(Ra, "AreaProjetada"), orc: X("areaProjecao") })),
R(S, "Cotas", "Perímetro", "HOST_PERIMETER_COMPUTED", "comprimento", Oa({ calc: "platPerimetro", ifc: W(Ra, "Perimetro"), orc: X("comprimento") })),
R(S, "Cotas", "Corte", "VOLUME_CUT", "volume", Oa({ calc: "platCorte", ifc: W(Ra, "Corte"), orc: X("corte") })),
R(S, "Cotas", "Preenchimento", "VOLUME_FILL", "volume", Oa({ calc: "platAterro", ifc: W(Ra, "Aterro"), orc: X("aterro") })),
R(S, "Cotas", "Corte/Preenchimento líquido", "VOLUME_NET", "volume", Oa({ calc: "platLiquido", ifc: W(Ra, "CorteAterroLiquido") })),
R(S, "Cotas", "Área em corte", "RA_PLAT_AREA_CORTE", "area", { calc: "platAreaCorte" }),
R(S, "Cotas", "Área em aterro", "RA_PLAT_AREA_ATERRO", "area", { calc: "platAreaAterro" }),
R(S, "Cotas", "Área fora do terreno", "RA_PLAT_AREA_FORA", "area", { calc: "platAreaFora" }),
R(S, "Cotas", "Solo no corte (sondagem)", "RA_PLAT_SOLO", "texto", { calc: "platSolo", filtro: false }),
R(S, "Dados de identidade", "Nome", "RA_PLAT_NOME", "texto", Pa("plataforma", "nome", { calc: "terrenoNome", identificador: true })),
R(S, "Outros", "Sólido topográfico", "RA_TERRENO_HOST", "texto", { calc: "terrenoHost" })
]
};
$.divisa = {
nome: "Linhas de divisa", ifc: "IFCSITE", inventario: null, familia: "Linha de propriedade", prefixo: "LD", comum: true, semTipo: true,
defs: [
R(S, "Cotas", "Área", "PROPERTY_AREA", "area", Oa({ calc: "divArea", ifc: W("Qto_SiteBaseQuantities", "GrossArea"), orc: X("area") })),
R(S, "Cotas", "Perímetro", "RA_DIVISA_PERIMETRO", "comprimento", { calc: "divPerimetro", ifc: W("Qto_SiteBaseQuantities", "GrossPerimeter"), orc: X("comprimento") }),
R(S, "Cotas", "Rumos e distâncias", "RA_DIVISA_RUMOS", "texto", { calc: "divSegmentos", filtro: false }),
R(S, "Dados de identidade", "Nome", "RA_DIVISA_NOME", "texto", Pa("divisa", "nome", { calc: "terrenoNome", identificador: true }))
]
};
$.componente_terreno = {
nome: "Componentes de terreno", ifc: "IFCBUILDINGELEMENTPROXY", inventario: null, familia: "Componente de terreno", prefixo: "CT", comum: true, semTipo: true,
defs: [
R(S, "Restrições", "Elevação", "RA_COMP_ELEVACAO", "comprimento", { calc: "compElevacao" }),
R(S, "Cotas", "Altura", "RA_COMP_ALTURA", "comprimento", Pa("compTerreno", "altura", { calc: "compAltura", faixa: { min: 0.05, max: 100 } })),
R(S, "Dados de identidade", "Componente", "RA_COMP_TIPO", "texto", { calc: "compTipo", identificador: true })
]
};
})();
function aa(Na) {
var Oa = { escrita: "ajustarTipo.valores.perfil", leitura: false };
return [
R(T, "Estrutural", "Forma da seção", "STRUCTURAL_SECTION_SHAPE", "texto", { calc: "secaoForma" }),
R(T, "Dados de identidade", "Chave do nome do corte", "STRUCTURAL_SECTION_NAME_KEY", "texto", { calc: "secaoChave" }),
R(T, "Geometria do corte estrutural", "Altura", "STRUCTURAL_SECTION_COMMON_HEIGHT", "comprimento", { calc: "secaoAltura", escrita: Oa.escrita, leitura: false, casas: 3 }),
R(T, "Geometria do corte estrutural", "Largura", "STRUCTURAL_SECTION_COMMON_WIDTH", "comprimento", { calc: "secaoLargura", escrita: Oa.escrita, leitura: false, casas: 3 }),
R(T, "Geometria do corte estrutural", "Espessura da teia", "STRUCTURAL_SECTION_ISHAPE_WEBTHICKNESS", "comprimento", { calc: "secaoAlma", escrita: Oa.escrita, leitura: false, casas: 4 }),
R(T, "Geometria do corte estrutural", "Espessura do flange", "STRUCTURAL_SECTION_ISHAPE_FLANGETHICKNESS", "comprimento", { calc: "secaoMesa", escrita: Oa.escrita, leitura: false, casas: 4 }),
R(T, "Geometria do corte estrutural", "Concordância da teia", "STRUCTURAL_SECTION_ISHAPE_WEBFILLET", "comprimento", { calc: "secaoRaio", casas: 4 }),
R(T, "Geometria do corte estrutural", "Centróide horizontal", "STRUCTURAL_SECTION_COMMON_CENTROID_HORIZ", "comprimento", { calc: "secaoCentroH", casas: 4 }),
R(T, "Geometria do corte estrutural", "Centróide vertical", "STRUCTURAL_SECTION_COMMON_CENTROID_VERTICAL", "comprimento", { calc: "secaoCentroV", casas: 4 }),
R(T, "Análise estrutural", "Área de corte", "STRUCTURAL_SECTION_AREA", "secao", { calc: "secaoArea", un: "cm²", ifc: W(Na, "CrossSectionArea") }),
R(T, "Análise estrutural", "Perímetro", "STRUCTURAL_SECTION_COMMON_PERIMETER", "secao", { calc: "secaoPerimetro", un: "m²/m" }),
R(T, "Análise estrutural", "Peso nominal", "STRUCTURAL_SECTION_COMMON_NOMINAL_WEIGHT", "secao", { calc: "secaoPesoNominal", un: "kg/m" }),
R(T, "Análise estrutural", "Eixo forte do momento de inércia", "STRUCTURAL_SECTION_COMMON_MOMENT_OF_INERTIA_STRONG_AXIS", "secao", { calc: "secaoIx", un: "cm⁴" }),
R(T, "Análise estrutural", "Eixo fraco do momento de inércia", "STRUCTURAL_SECTION_COMMON_MOMENT_OF_INERTIA_WEAK_AXIS", "secao", { calc: "secaoIy", un: "cm⁴" }),
R(T, "Análise estrutural", "Eixo forte do módulo de elasticidade", "STRUCTURAL_SECTION_COMMON_ELASTIC_MODULUS_STRONG_AXIS", "secao", { calc: "secaoWx", un: "cm³" }),
R(T, "Análise estrutural", "Eixo fraco do módulo de elasticidade", "STRUCTURAL_SECTION_COMMON_ELASTIC_MODULUS_WEAK_AXIS", "secao", { calc: "secaoWy", un: "cm³" }),
R(T, "Análise estrutural", "Eixo forte do módulo plástico", "STRUCTURAL_SECTION_COMMON_PLASTIC_MODULUS_STRONG_AXIS", "secao", { calc: "secaoZx", un: "cm³" }),
R(T, "Análise estrutural", "Eixo fraco do módulo plástico", "STRUCTURAL_SECTION_COMMON_PLASTIC_MODULUS_WEAK_AXIS", "secao", { calc: "secaoZy", un: "cm³" }),
R(T, "Análise estrutural", "Momento de inércia de torção", "STRUCTURAL_SECTION_COMMON_TORSIONAL_MOMENT_OF_INERTIA", "secao", { calc: "secaoJ", un: "cm⁴" }),
R(T, "Análise estrutural", "Constante da empena", "STRUCTURAL_SECTION_COMMON_WARPING_CONSTANT", "secao", { calc: "secaoCw", un: "cm⁶", casas: 1 })
];
}
function ba(Na) {
var Oa = Na === "porta" || Na === "janela", Pa = Na === "porta" ? "Qto_DoorBaseQuantities" : "Qto_WindowBaseQuantities";
var Qa = [
R(S, "Restrições", "Nível", "FAMILY_LEVEL_PARAM", "nivel", { calc: "nivelNome" })
];
if (Oa) Qa.push(
R(S, "Restrições", "Altura do peitoril", "INSTANCE_SILL_HEIGHT_PARAM", "comprimento", { calc: "famPeitoril", escrita: Na === "janela" ? "instancia.inst.Peitoril" : null, leitura: Na !== "janela" }),
R(S, "Restrições", "Altura da extremidade", "INSTANCE_HEAD_HEIGHT_PARAM", "comprimento", { calc: "famTopoVao" }),
R(S, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "famAreaVao", ifc: W(Pa, "Area"), orc: X("area") }),
R(S, "Outros", "ID de hospedeiro", "HOST_ID_PARAM", "texto", { calc: "hospedeiro" })
);
Qa.push(R(S, "Cotas", "Volume", Oa ? "HOST_VOLUME_COMPUTED" : "RA_FAM_VOLUME", "volume", { calc: "famVolume" }));
Qa.push(R(S, "Cotas", "Quantidade da família", "RA_FAM_QUANTIDADE", "numero", { calc: "famQuantidade", ifc: W("OrcaPRO_Quantitativo", "Quantidade"), orc: X("quantidade") }));
Qa.push(R(S, "Cotas", "Unidade da quantidade", "RA_FAM_UNIDADE", "texto", { calc: "famUnidade", ifc: W("OrcaPRO_Quantitativo", "Unidade") }));
Qa.push(R(T, "Dados de identidade", "Código de orçamento", "RA_FAM_CODIGO", "texto", { calc: "famCodigo", ifc: W("OrcaPRO_Quantitativo", "CodigoOrcamento") }));
Qa.push(R(T, "Cotas", "Largura", "GENERIC_WIDTH", "comprimento", { calc: "famLargura", escrita: "família (tipo)", leitura: false }));
Qa.push(R(T, "Cotas", "Altura", Oa ? "DOOR_HEIGHT" : "RA_FAM_ALTURA", "comprimento", { calc: "famAltura", escrita: "família (tipo)", leitura: false }));
if (Na === "generico") Qa.push(R(T, "Cotas", "Profundidade", "RA_FAM_PROFUNDIDADE", "comprimento", { calc: "famProfundidade", escrita: "família (tipo)", leitura: false }));
if (Oa) Qa.push(
R(T, "Cotas", "Largura bruta", "FAMILY_ROUGH_WIDTH_PARAM", "comprimento", { calc: "famLarguraBruta", ifc: W(Pa, "Width") }),
R(T, "Cotas", "Altura bruta", "FAMILY_ROUGH_HEIGHT_PARAM", "comprimento", { calc: "famAlturaBruta", ifc: W(Pa, "Height") })
);
if (Na === "porta") Qa.push(
R(T, "Cotas", "Espessura", "DOOR_THICKNESS", "comprimento", { calc: "famEspessuraFolha", escrita: "família (tipo)", leitura: false }),
R(T, "Construção", "Função", "FUNCTION_PARAM", "lista", { campo: "funcao", padrao: "Interior", opcoes: ["Interior", "Exterior"], escrita: "ajustarTipo.valores.funcao" }),
R(T, "Materiais e acabamentos", "Material da porta", "RA_PORTA_MATERIAL", "material", { calc: "famMaterialFolha", revit: { bip: null, nome: "Material da porta" } }),
R(T, "Materiais e acabamentos", "Material da moldura", "RA_PORTA_MATERIAL_MOLDURA", "material", { calc: "famMaterialBatente", revit: { bip: null, nome: "Material da moldura" } })
);
if (Na === "janela") Qa.push(
R(T, "Materiais e acabamentos", "Caixilho", "RA_JANELA_CAIXILHO", "material", { calc: "famMaterialMarco", revit: { bip: null, nome: "Caixilho" } }),
R(T, "Materiais e acabamentos", "Material do painel de vidro", "RA_JANELA_VIDRO", "material", { calc: "famMaterialVidro", revit: { bip: null, nome: "Material do painel de vidro" } })
);
return Qa;
}
function ca() {
return [
R(S, "Dados de identidade", "Item SINAPI (mapa)", "RA_MEP_ITEM", "texto", { calc: "mepItemFam" }),
R(S, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigoFam" })
];
}
var da = { largura: 1, altura: 1, profundidade: 1, espessura_folha: 1, material_folha: 1, material_batente: 1, material_marco: 1, material_vidro: 1, peitoril: 1 };
function ea(Na) {
if (Na && typeof Na === "object" && !Object.isFrozen(Na)) { Object.freeze(Na); Object.keys(Na).forEach(function (Oa) { ea(Na[Oa]); }); }
return Na;
}
(function Na() {
function Oa() { return b("BimEstrut", "./bimestrut.js"); }
function Pa() { return b("BimArq", "./bimarq.js"); }
function Qa(ab) { var bb = u(ab), cb = Oa(); return cb && bb.perfil ? cb.propsSecao(bb.perfil, bb.material) : null; }
function Ra(ab) { return ab == null || ab === "" || !e(Number(ab)) ? null : Number(ab); }
var Sa = { bip: null, pendente: "P9 — rampa: parâmetros do tipo de rampa a conferir na próxima coleta do inventário" };
["Ix", "Iy", "Wx", "Wy", "Zx", "Zy", "J"].forEach(function (ab) {
var bb = P["secao" + ab];
P["secao" + ab] = function (cb) { var db = bb(cb); if (db != null) return db; var eb = Qa(cb); return eb && eb[ab] != null ? eb[ab] : null; };
});
var Ta = P.secaoPesoNominal;
P.secaoPesoNominal = function (ab) { var bb = Ta(ab); if (bb != null) return bb; var cb = Qa(ab); return cb && cb.peso != null ? cb.peso : null; };
P.p9PerfilFonte = function (ab) { var bb = Qa(ab); return bb ? bb.fonte : null; };
P.p9PerfilCodigo = function (ab) { var bb = Qa(ab); return bb && bb.fabricante ? (bb.fabricante === "AISC" ? "AISC 15.0" : bb.fabricante) : null; };
P.p9Fabricante = function (ab) { var bb = (u(ab).tipo === "pilar" || u(ab).tipo === "viga") ? Qa(ab) : null; return bb && bb.fabricante ? bb.fabricante : null; };
function Ua(ab, bb, cb) { var db = Oa(); return db ? db.rotuloDe(ab(db), db.idDe(ab(db), bb, cb)) : null; }
P.vigaJustY = function (ab) { return Ua(function (bb) { return bb.JUST_Y; }, u(ab).justY, "origem"); };
P.vigaJustZ = function (ab) { return Ua(function (bb) { return bb.JUST_Z; }, u(ab).justZ, "topo"); };
P.vigaJustYZ = function () { return "Uniforme"; };
P.vigaDespY = function (ab) { return d(u(ab).despY, 0); };
P.vigaDespZ = function (ab) { return d(u(ab).despZ, 0); };
P.vigaDeslocIni = function (ab) { return g(I(ab, G(ab)) + d(u(ab).dIni, 0)); };
P.vigaDeslocFim = function (ab) { return g(I(ab, G(ab)) + d(u(ab).dFim, 0)); };
P.vigaExtIni = function (ab) { return d(u(ab).extIni, 0); };
P.vigaExtFim = function (ab) { return d(u(ab).extFim, 0); };
P.vigaRecorteUniao = function (ab) { var bb = Pa(); return A(ab) && bb ? bb.RECUO_JUNTA_ACO : 0; };
P.pilarEstilo = function (ab) { var bb = Oa(); return bb ? bb.rotuloDe(bb.ESTILOS_PILAR, bb.inclinado(u(ab)) ? "inclinado" : "vertical") : "Vertical"; };
P.pilarMarcaLocal = function (ab) { return u(ab).marcaLocal ? m(u(ab).marcaLocal) : null; };
P.pilarMoveEixos = function (ab) { return u(ab).moveComEixos !== false; };
P.pilarTopoDx = function (ab) { return d(u(ab).topoDx, 0); };
P.pilarTopoDz = function (ab) { return d(u(ab).topoDz, 0); };
P.escadaRegraNome = function (ab) { var bb = Pa(); return bb && bb.REGRAS_ESCADA ? bb.REGRAS_ESCADA[bb.regraEscada(K(ab).regra)] : null; };
P.escadaFormaNome = function (ab) { var bb = K(ab).forma; return bb === "L" || bb === "U" ? bb : "reta"; };
P.escadaVao = function (ab) { return K(ab).forma === "U" ? d(K(ab).vao, 0) : null; };
P.escadaComeca = function (ab) { return K(ab).comecaEspelho !== false; };
P.escadaTermina = function (ab) { return K(ab).terminaEspelho !== false; };
P.escadaRevPiso = function (ab) { return Ra(K(ab).revPiso); };
P.escadaRevEspelho = function (ab) { return Ra(K(ab).revEspelho); };
P.escadaMatPiso = function (ab) { return K(ab).matPiso ? m(K(ab).matPiso) : "<Por categoria>"; };
P.escadaMatEspelho = function (ab) { return K(ab).matEspelho ? m(K(ab).matEspelho) : "<Por categoria>"; };
P.escadaVolRevPiso = function (ab) { return v(ab).volRevPiso != null ? v(ab).volRevPiso : null; };
P.escadaVolRevEspelho = function (ab) { return v(ab).volRevEspelho != null ? v(ab).volRevEspelho : null; };
P.lanceComeca = function (ab) { return ab.sub ? !ab.sub.semIni : null; };
P.lanceTermina = function (ab) { return ab.sub ? !ab.sub.semFim : null; };
P.guardaC1Altura = function (ab) { return Ra(L(ab).c1Altura); };
P.guardaC1Desloc = function (ab) { return L(ab).c1Altura != null ? d(L(ab).c1Desloc, 0) : null; };
P.guardaC2Altura = function (ab) { return Ra(L(ab).c2Altura); };
P.guardaC2Desloc = function (ab) { return L(ab).c2Altura != null ? d(L(ab).c2Desloc, 0) : null; };
P.guardaDeslocCaminho = function (ab) { return d(L(ab).deslocCaminho, 0); };
P.guardaCompCorrimaos = function (ab) { return v(ab).comprimentoCorrimao != null ? v(ab).comprimentoCorrimao : null; };
function Va(ab) { var bb = u(ab); return (bb.rampa && bb.rampa.par) || {}; }
function Wa(ab) { var bb = u(ab); return (bb.rampa && bb.rampa.calc) || {}; }
P.rampaBase = function (ab) { return I(ab, d(Va(ab).base, 0)); };
P.rampaDesnivel = function (ab) { return Ra(Va(ab).desnivel); };
P.rampaLargura = function (ab) { return Ra(Va(ab).largura); };
P.rampaInclinacao = function (ab) { return Ra(Va(ab).inclinacao); };
P.rampaEspessura = function (ab) { return Ra(Va(ab).espessura); };
P.rampaPatamar = function (ab) { return Ra(Va(ab).patamar); };
P.rampaForma = function (ab) { return Va(ab).forma === "U" ? "Em U" : "Reta"; };
P.rampaSegmentos = function (ab) { return e(Wa(ab).segmentos) ? Wa(ab).segmentos : null; };
P.rampaHSeg = function (ab) { return e(Wa(ab).h) ? Wa(ab).h : null; };
P.rampaLSeg = function (ab) { return e(Wa(ab).comprimentoSegmento) ? Wa(ab).comprimentoSegmento : null; };
P.rampaFaixa = function (ab) { return Wa(ab).faixa ? "Inclinação " + Wa(ab).faixa + ": até " + String(Wa(ab).hMax).replace(".", ",") + " m por segmento (NBR 9050 — conferir)" : null; };
P.rampaAvisos = function (ab) { var bb = Wa(ab); return l(bb.avisos).concat(l(bb.conferir)).join(" ") || null; };
P.rampaVolume = function (ab) { return v(ab).volume != null ? v(ab).volume : null; };
P.rampaArea = function (ab) { return v(ab).area != null ? v(ab).area : null; };
P.rampaProjecao = function (ab) { return v(ab).areaProjecao != null ? v(ab).areaProjecao : null; };
P.rampaForma2 = function (ab) { return v(ab).areaForma != null ? v(ab).areaForma : null; };
P.rampaPercurso = function (ab) { return v(ab).comprimento != null ? v(ab).comprimento : null; };
function Xa(ab, bb, cb) { var db = $[ab].defs; for (var eb = 0; eb < db.length; eb++) if (db[eb].id === bb) { db[eb] = cb; return; } db.push(cb); }
var Ya = ["Origem", "Esquerda", "Centro", "Direita"], Za = ["Topo", "Centro", "Origem", "Inferior"];
for (var _a = 0; _a < Y.length; _a++) if (Y[_a].id === "ALL_MODEL_MANUFACTURER") Y[_a] = R(T, "Dados de identidade", "Fabricante", "ALL_MODEL_MANUFACTURER", "texto", { fonte: "tipo", campo: "fabricante", calc: "p9Fabricante", escrita: "ajustarTipo.valores.fabricante", leitura: false });
["pilar", "viga"].forEach(function (ab) {
$[ab].defs.push(
R(T, "Dados de identidade", "Nome do código", "STRUCTURAL_FAMILY_CODE_NAME", "texto", { calc: "p9PerfilCodigo" }),
R(T, "Dados de identidade", "Fonte da tabela do perfil", "RA_PERFIL_FONTE", "texto", { calc: "p9PerfilFonte", filtro: false })
);
});
Xa("viga", "STRUCTURAL_BEAM_END0_ELEVATION", R(S, "Restrições", "Deslocamento do nível inicial", "STRUCTURAL_BEAM_END0_ELEVATION", "comprimento", { calc: "vigaDeslocIni", escrita: "ajustar.estrut.deslocNivelIni", leitura: false }));
Xa("viga", "STRUCTURAL_BEAM_END1_ELEVATION", R(S, "Restrições", "Deslocamento do nível final", "STRUCTURAL_BEAM_END1_ELEVATION", "comprimento", { calc: "vigaDeslocFim", escrita: "ajustar.estrut.deslocNivelFim", leitura: false }));
Xa("viga", "Z_JUSTIFICATION", R(S, "Posição geométrica", "Justificação z", "Z_JUSTIFICATION", "lista", { calc: "vigaJustZ", opcoes: Za, escrita: "ajustar.estrut.justZ", leitura: false }));
$.viga.defs.push(
R(S, "Posição geométrica", "Justificação y", "Y_JUSTIFICATION", "lista", { calc: "vigaJustY", opcoes: Ya, escrita: "ajustar.estrut.justY", leitura: false }),
R(S, "Posição geométrica", "Justificação yz", "YZ_JUSTIFICATION", "texto", { calc: "vigaJustYZ" }),
R(S, "Posição geométrica", "Valor do deslocamento y", "Y_OFFSET_VALUE", "comprimento", { calc: "vigaDespY", escrita: "ajustar.estrut.despY", leitura: false }),
R(S, "Posição geométrica", "Valor do deslocamento z", "Z_OFFSET_VALUE", "comprimento", { calc: "vigaDespZ", escrita: "ajustar.estrut.despZ", leitura: false }),
R(S, "Posição geométrica", "Extensão inicial", "START_EXTENSION", "comprimento", { calc: "vigaExtIni", escrita: "ajustar.estrut.extIni", leitura: false }),
R(S, "Posição geométrica", "Extensão final", "END_EXTENSION", "comprimento", { calc: "vigaExtFim", escrita: "ajustar.estrut.extFim", leitura: false }),
R(S, "Posição geométrica", "Recorte do início da união", "START_JOIN_CUTBACK", "comprimento", { calc: "vigaRecorteUniao", casas: 4 })
);
$.pilar.defs.push(
R(S, "Restrições", "Estilo de coluna", "SLANTED_COLUMN_TYPE_PARAM", "lista", { calc: "pilarEstilo", opcoes: ["Vertical", "Inclinado - Conduzido por ponto final"], escrita: "ajustar.estrut.estilo", leitura: false }),
R(S, "Restrições", "Deslocamento do topo em X", "RA_PILAR_TOPO_DX", "comprimento", { calc: "pilarTopoDx", escrita: "ajustar.estrut.topoDx", leitura: false }),
R(S, "Restrições", "Deslocamento do topo em Y", "RA_PILAR_TOPO_DZ", "comprimento", { calc: "pilarTopoDz", escrita: "ajustar.estrut.topoDz", leitura: false }),
R(S, "Restrições", "Marca da localização da coluna", "COLUMN_LOCATION_MARK", "texto", { calc: "pilarMarcaLocal", identificador: true, ifc: W("OrcaPRO_Perfil", "MarcaLocalizacao") }),
R(S, "Restrições", "Move com eixos", "INSTANCE_MOVES_WITH_GRID_PARAM", "simnao", { calc: "pilarMoveEixos", escrita: "ajustar.estrut.moveComEixos", leitura: false })
);
Xa("escada", "STAIRSTYPE_CALCULATION_RULES", R(T, "Regras de cálculo", "Regras de cálculo", "STAIRSTYPE_CALCULATION_RULES", "lista", { calc: "escadaRegraNome", opcoes: ["Regras do tipo: piso mínimo do tipo", "Blondel RA: 2e + p entre 63 e 64 cm"], escrita: "ajustarTipo.valores.regra", leitura: false }));
Xa("escada", "RA_ESCADA_AREA_ESPELHO", R(S, "Cotas", "Área de espelho", "RA_ESCADA_AREA_ESPELHO", "area", { calc: "escadaAreaEspelho", ifc: W("OrcaPRO_Escada", "AreaEspelho"), orc: X("areaEspelho") }));
$.escada.defs.push(
R(S, "Construção", "Forma", "RA_ESCADA_FORMA", "lista", { calc: "escadaFormaNome", opcoes: ["reta", "L", "U"], escrita: "ajustar.escada.forma", leitura: false }),
R(S, "Construção", "Vão entre os lances (U)", "RA_ESCADA_VAO", "comprimento", { calc: "escadaVao", escrita: "ajustar.escada.vao", leitura: false }),
R(S, "Construção", "Começar com espelho", "RA_ESCADA_COMECA_ESPELHO", "simnao", { calc: "escadaComeca", escrita: "ajustar.escada.comecaEspelho", leitura: false }),
R(S, "Construção", "Finalizar com espelho", "RA_ESCADA_TERMINA_ESPELHO", "simnao", { calc: "escadaTermina", escrita: "ajustar.escada.terminaEspelho", leitura: false }),
R(S, "Materiais e acabamentos", "Revestimento do piso (espessura)", "RA_ESCADA_REV_PISO", "comprimento", { calc: "escadaRevPiso", escrita: "ajustar.escada.revPiso", leitura: false, casas: 3 }),
R(S, "Materiais e acabamentos", "Revestimento do espelho (espessura)", "RA_ESCADA_REV_ESPELHO", "comprimento", { calc: "escadaRevEspelho", escrita: "ajustar.escada.revEspelho", leitura: false, casas: 3 }),
R(S, "Materiais e acabamentos", "Material do piso", "RA_ESCADA_MAT_PISO", "texto", { calc: "escadaMatPiso", escrita: "ajustar.escada.matPiso", leitura: false }),
R(S, "Materiais e acabamentos", "Material do espelho", "RA_ESCADA_MAT_ESPELHO", "texto", { calc: "escadaMatEspelho", escrita: "ajustar.escada.matEspelho", leitura: false }),
R(S, "Cotas", "Volume do revestimento do piso", "RA_ESCADA_VOL_REV_PISO", "volume", { calc: "escadaVolRevPiso", ifc: W("OrcaPRO_Escada", "VolumeRevestimentoPiso") }),
R(S, "Cotas", "Volume do revestimento do espelho", "RA_ESCADA_VOL_REV_ESPELHO", "volume", { calc: "escadaVolRevEspelho", ifc: W("OrcaPRO_Escada", "VolumeRevestimentoEspelho") })
);
Xa("lance", "STAIRS_RUN_BEGIN_WITH_RISER", R(S, "Construção", "Começar com espelho", "STAIRS_RUN_BEGIN_WITH_RISER", "simnao", { calc: "lanceComeca" }));
Xa("lance", "STAIRS_RUN_END_WITH_RISER", R(S, "Construção", "Finalizar com espelho", "STAIRS_RUN_END_WITH_RISER", "simnao", { calc: "lanceTermina" }));
$.lance.defs.push(
R(T, "Pisos", "Espessura do piso", "STAIRS_TRISERTYPE_TREAD_THICKNESS", "comprimento", { calc: "escadaRevPiso", casas: 3 }),
R(T, "Espelhos", "Espessura do espelho", "STAIRS_TRISERTYPE_RISER_THICKNESS", "comprimento", { calc: "escadaRevEspelho", casas: 3 }),
R(T, "Materiais e acabamentos", "Material do piso", "STAIRS_TRISERTYPE_TREAD_MATERIAL", "material", { calc: "escadaMatPiso" }),
R(T, "Materiais e acabamentos", "Material do espelho", "STAIRS_TRISERTYPE_RISER_MATERIAL", "material", { calc: "escadaMatEspelho" })
);
$.guarda.defs.push(
R(S, "Restrições", "Deslocamento a partir do caminho", "STAIRS_RAILING_PLACEMENT_OFFSET", "comprimento", { calc: "guardaDeslocCaminho", escrita: "ajustar.guarda.deslocCaminho", leitura: false }),
R(T, "Corrimão 1", "Altura", "RAILING_SYSTEM_HANDRAILS_HEIGHT_PARAM", "comprimento", { calc: "guardaC1Altura", campo: "c1Altura", escrita: "ajustarTipo.valores.c1Altura", leitura: false }),
R(T, "Corrimão 1", "Deslocamento lateral", "RAILING_SYSTEM_HANDRAILS_LATTERAL_OFFSET", "comprimento", { calc: "guardaC1Desloc", campo: "c1Desloc", escrita: "ajustarTipo.valores.c1Desloc", leitura: false }),
R(T, "Corrimão 2", "Altura", "RAILING_SYSTEM_SECONDARY_HANDRAILS_HEIGHT_PARAM", "comprimento", { calc: "guardaC2Altura", campo: "c2Altura", escrita: "ajustarTipo.valores.c2Altura", leitura: false }),
R(T, "Corrimão 2", "Deslocamento lateral", "RAILING_SYSTEM_SECONDARY_HANDRAILS_LATTERAL_OFFSET", "comprimento", { calc: "guardaC2Desloc", campo: "c2Desloc", escrita: "ajustarTipo.valores.c2Desloc", leitura: false }),
R(S, "Cotas", "Comprimento dos corrimãos", "RA_GUARDA_COMP_CORRIMAOS", "comprimento", { calc: "guardaCompCorrimaos", ifc: W("OrcaPRO_GuardaCorpo", "ComprimentoCorrimaos"), orc: X("comprimentoCorrimao") })
);
function $a(ab, bb, cb, db, eb, fb) { fb = fb || {}; fb.revit = Sa; return R(ab, bb, cb, db, eb, fb); }
$.rampa = {
nome: "Rampas", ifc: "IFCRAMP", inventario: null, familia: "Rampa", prefixo: "R", comum: true,
defs: [
$a(S, "Restrições", "Nível base", "RA_RAMPA_NIVEL", "nivel", { calc: "nivelNome" }),
$a(S, "Restrições", "Deslocamento da base", "RA_RAMPA_BASE", "comprimento", { calc: "rampaBase" }),
$a(S, "Restrições", "Desnível da rampa", "RA_RAMPA_DESNIVEL", "comprimento", { calc: "rampaDesnivel", escrita: "ajustar.rampa.desnivel", leitura: false, faixa: { min: 0.05, max: 6 } }),
$a(S, "Construção", "Forma", "RA_RAMPA_FORMA", "lista", { calc: "rampaForma", opcoes: ["Reta", "Em U"], escrita: "ajustar.rampa.forma", leitura: false }),
$a(S, "Cotas", "Largura", "RA_RAMPA_LARGURA", "comprimento", { calc: "rampaLargura", escrita: "ajustar.rampa.largura", leitura: false, faixa: { min: 0.8, max: 6 } }),
$a(S, "Cotas", "Inclinação", "RA_RAMPA_INCLINACAO", "inclinacao", { calc: "rampaInclinacao", escrita: "ajustar.rampa.inclinacao", leitura: false, faixa: { min: 0.5, max: 8.33 } }),
$a(S, "Cotas", "Comprimento do patamar", "RA_RAMPA_PATAMAR", "comprimento", { calc: "rampaPatamar", escrita: "ajustar.rampa.patamar", leitura: false, faixa: { min: 0.8, max: 6 } }),
$a(S, "Cotas", "Espessura", "RA_RAMPA_ESPESSURA", "comprimento", { calc: "rampaEspessura", escrita: "ajustar.rampa.espessura", leitura: false, faixa: { min: 0.06, max: 0.4 } }),
$a(S, "Cotas", "Segmentos", "RA_RAMPA_SEGMENTOS", "inteiro", { calc: "rampaSegmentos", ifc: W("OrcaPRO_Rampa", "Segmentos") }),
$a(S, "Cotas", "Desnível de cada segmento", "RA_RAMPA_H_SEG", "comprimento", { calc: "rampaHSeg" }),
$a(S, "Cotas", "Comprimento de cada segmento", "RA_RAMPA_L_SEG", "comprimento", { calc: "rampaLSeg" }),
$a(S, "Cotas", "Volume", "RA_RAMPA_VOLUME", "volume", { calc: "rampaVolume", ifc: W("OrcaPRO_Rampa", "Volume"), orc: X("volume") }),
$a(S, "Cotas", "Área de piso", "RA_RAMPA_AREA", "area", { calc: "rampaArea", ifc: W("OrcaPRO_Rampa", "AreaPiso"), orc: X("area") }),
$a(S, "Cotas", "Área de projeção", "RA_RAMPA_PROJECAO", "area", { calc: "rampaProjecao", ifc: W("OrcaPRO_Rampa", "AreaProjecao"), orc: X("areaProjecao") }),
$a(S, "Cotas", "Área de fôrma", "RA_RAMPA_AREA_FORMA", "area", { calc: "rampaForma2", ifc: W("OrcaPRO_Rampa", "AreaForma"), orc: X("areaForma") }),
$a(S, "Cotas", "Comprimento do percurso", "RA_RAMPA_PERCURSO", "comprimento", { calc: "rampaPercurso", ifc: W("OrcaPRO_Rampa", "Comprimento"), orc: X("comprimento") }),
$a(S, "Regras de cálculo", "NBR 9050 — faixa de inclinação", "RA_RAMPA_FAIXA", "texto", { calc: "rampaFaixa", filtro: false }),
$a(S, "Regras de cálculo", "Avisos e conferências", "RA_RAMPA_AVISOS", "texto", { calc: "rampaAvisos", filtro: false, tabela: false })
]
};
})();
ea(Y); ea($); ea(q); ea(r); ea(t); ea(s); ea(Z);
var fa = { parede: "parede", laje: "laje", pilar: "pilar", viga: "viga", escada: "escada", guarda: "guarda", rampa: "rampa" };
function ga(Na, Oa) {
var Pa = null;
if (Oa && typeof Oa.categoriaFam === "function") Pa = Oa.categoriaFam(Na.famId);
else if (Oa && typeof Oa.familia === "function") { var Qa = Oa.familia(Na.famId); Pa = Qa && Qa.categoria; }
if (Pa === "dispositivo_eletrico" || Pa === "luminaria" || Pa === "equipamento_eletrico") return Pa;
return Pa === "porta" || Pa === "janela" ? Pa : "generico";
}
function ha(Na, Oa) {
var Pa = [];
l(Na && Na.caixas).forEach(function (Ta) {
if (!Ta) return;
var Ua = fa[Ta.tipo]; if (!Ua) return;
Pa.push({ id: String(Ta.id), categoria: Ua, origem: "caixa", el: Ta });
if (Ua === "escada" && Ta.escada) {
l(Ta.escada.lances).forEach(function (Va, Wa) { Pa.push({ id: Ta.id + ":lance:" + Wa, categoria: "lance", origem: "escada", el: Ta, sub: Va, hospedeiro: String(Ta.id) }); });
l(Ta.escada.prismas).filter(function (Va) { return Va.papel === "patamar"; }).forEach(function (Va, Wa) { Pa.push({ id: Ta.id + ":patamar:" + Wa, categoria: "patamar", origem: "escada", el: Ta, sub: Va, hospedeiro: String(Ta.id) }); });
if (Ta.escada.patamar) Pa.push({ id: Ta.id + ":patamar", categoria: "patamar", origem: "escada", el: Ta, sub: Ta.escada.patamar, hospedeiro: String(Ta.id) });
}
});
l(Na && Na.coberturas).forEach(function (Ta) { if (Ta) Pa.push({ id: String(Ta.id), categoria: "cobertura", origem: "cobertura", el: Ta }); });
l(Na && Na.forros).forEach(function (Ta) { if (Ta) Pa.push({ id: String(Ta.id), categoria: "forro", origem: "forro", el: Ta }); });
l(Na && Na.rodapes).forEach(function (Ta) { if (Ta && Ta.id != null) Pa.push({ id: String(Ta.id), categoria: "rodape", origem: "rodape", el: Ta }); });
l(Na && Na.telhados).forEach(function (Ta) { if (Ta) Pa.push({ id: String(Ta.id), categoria: "telhado", origem: "telhado", el: Ta }); });
l(Na && Na.bordas).forEach(function (Ta) { if (Ta) Pa.push({ id: String(Ta.id), categoria: "borda", origem: "borda", el: Ta }); });
l(Na && Na.platibandas).forEach(function (Ta) { if (Ta && Ta.ok) Pa.push({ id: String(Ta.id), categoria: "platibanda", origem: "platibanda", el: Ta }); });
l(Na && Na.fundacoes).forEach(function (Ta) { if (Ta) Pa.push({ id: String(Ta.id), categoria: "fundacao", origem: "fundacao", el: Ta }); });
l(Na && Na.familias).forEach(function (Ta) { if (Ta) Pa.push({ id: String(Ta.id), categoria: ga(Ta, Oa), origem: "familia", el: Ta }); });
l(Na && Na.ambientes).forEach(function (Ta) { if (Ta && Ta.id != null) Pa.push({ id: String(Ta.id), categoria: "ambiente", origem: "ambiente", el: Ta }); });
if (Oa && Oa.mep) {
var Qa = b("BimInst", "./biminst.js");
if (Qa && Qa.pecasRegistro) Qa.pecasRegistro(Na, Oa.avaliarFam).forEach(function (Ta) { Pa.push({ id: Ta.id, categoria: Ta.categoria, origem: "mep", el: Ta.el }); });
}
var Ra = Na && Na.terreno, Sa = { topossolido: "topossolido", subregiao: "subregiao", plataforma: "plataforma", divisa: "divisa", compTerreno: "componente_terreno" };
if (Ra) [].concat(l(Ra.topos), l(Ra.subregioes), l(Ra.plataformas), l(Ra.divisas), l(Ra.componentes)).forEach(function (Ta) { if (Ta && Ta.id != null && Sa[Ta.tipo]) Pa.push({ id: String(Ta.id), categoria: Sa[Ta.tipo], origem: "terreno", el: Ta }); });
return Pa;
}
function ia(Na) { return String(Math.round(Na * 1000) / 10).replace(".", ","); }
function ja(Na, Oa, Pa) {
if (!Na) return null;
if (Na._mep) return m(Na._mep.tipoId);
if (Na.famId != null && Na.tipoNomeado != null) return String(Na.tipoNomeado);
if (Oa === "porta" || Oa === "janela" || Oa === "generico" || Oa === "dispositivo_eletrico" || Oa === "luminaria" || Oa === "equipamento_eletrico") return String(Na.famId) + "|" + (Pa && Pa.tipo ? Pa.tipo.id : m(Na.tipoId));
if (Na.tipoNomeado != null) return String(Na.tipoNomeado);
if (Oa === "parede") return Na.tipoParede && Na.tipoParede.id ? String(Na.tipoParede.id) : "auto:e" + ia(d(Na.espessura, 0));
if (Oa === "laje") return Na.tipoLaje && Na.tipoLaje.id ? String(Na.tipoLaje.id) : "auto:e" + ia(d(Na.altura, 0));
if (Oa === "pilar" || Oa === "viga") return "auto:" + (Na.material || "concreto") + "|" + (Na.perfilRotulo || (Na.perfil && Na.perfil.cat) || (Na.perfil ? Na.perfil.forma : ia(d(Na.comprimento, 0)) + "x" + ia(d(Na.espessura, 0))));
if (Oa === "escada") { var Qa = Na.escada && Na.escada.par; return Qa && Qa.tipoId ? String(Qa.tipoId) : "auto:escada"; }
if (Oa === "guarda") return "auto:guarda";
if (Oa === "cobertura") return "auto:cobertura";
if (Oa === "forro") return Na.tipoForro && Na.tipoForro.id ? String(Na.tipoForro.id) : (Na.tipoId ? String(Na.tipoId) : "auto:forro");
if (Oa === "telhado") return Na.tipoTelhado && Na.tipoTelhado.id ? String(Na.tipoTelhado.id) : (Na.tipoId ? String(Na.tipoId) : "auto:telhado");
if (Oa === "borda") return "auto:borda:" + m(Na.tipoBorda);
if (Oa === "platibanda") return "auto:platibanda";
if (Oa === "rodape") return "auto:rodape";
if (Oa === "fundacao") return "auto:" + m(Na.tipoFundacao) + "|" + la(Na);
return "auto:" + Oa;
}
function ka(Na, Oa, Pa, Qa) {
var Ra = b("BimArq", "./bimarq.js");
if (Na && Na._mep) return m(Na._mep.tipoNome);
if (Oa === "dispositivo_eletrico" || Oa === "luminaria" || Oa === "equipamento_eletrico") return Pa && Pa.tipo ? m(Pa.tipo.nome) : m(Na.tipoId);
if (Oa === "porta" || Oa === "janela" || Oa === "generico") return Pa && Pa.tipo ? m(Pa.tipo.nome) : m(Na.tipoId);
if (Oa === "parede") return Na.tipoParede && Na.tipoParede.rotulo ? m(Na.tipoParede.rotulo) : "Parede " + ia(d(Na.espessura, 0)) + " cm";
if (Oa === "laje") return Na.tipoLaje && Na.tipoLaje.rotulo ? m(Na.tipoLaje.rotulo) : "Laje " + ia(d(Na.altura, 0)) + " cm";
if (Oa === "pilar" || Oa === "viga") {
if (Na.perfilRotulo) return m(Na.perfilRotulo);
return ia(d(Na.comprimento, 0)) + " × " + ia(d(Oa === "pilar" ? Na.espessura : Na.altura, 0)) + " cm";
}
if (Oa === "escada") { var Sa = Na.escada && Na.escada.par; return Ra && Ra.tipoEscada ? Ra.tipoEscada(Sa && Sa.tipoId).rotulo : "Escada"; }
if (Oa === "guarda") { var Ta = Na.guarda && Na.guarda.par; return "Guarda-corpo " + ia(d(Ta && Ta.altura, 1.1)) + " cm"; }
if (Oa === "cobertura") return "Cobertura " + ia(d(Na.espessura, 0)) + " cm";
if (Oa === "forro") return Na.tipoForro && Na.tipoForro.rotulo ? m(Na.tipoForro.rotulo) : "Forro";
if (Oa === "rampa") { var Ua = Na.rampa && Na.rampa.par; return "Rampa " + String(d(Ua && Ua.inclinacao, 8.33)).replace(".", ",") + " %"; }
if (Oa === "telhado") return Na.tipoTelhado && Na.tipoTelhado.rotulo ? m(Na.tipoTelhado.rotulo) : "Telhado";
if (Oa === "platibanda") return "Platibanda";
if (Oa === "rodape") return "Rodapé";
if (Oa === "borda") return ({ calha: "Calha", rufo: "Rufo", testeira: "Testeira", intradorso: "Intradorso" })[Na.tipoBorda] || "Borda";
if (Oa === "fundacao") return (Na.rotuloTipo || "Fundação") + " " + la(Na);
return Oa;
}
function la(Na) {
var Oa = Na.tipoFundacao;
if (Oa === "estaca") return "Ø " + ia(d(Na.diametro, 0)) + " cm × " + String(f(d(Na.comprimentoEstaca, 0))).replace(".", ",") + " m";
if (Oa === "tubulao") return "fuste Ø " + ia(d(Na.diametro, 0)) + " cm, base " + ia(d(Na.comprimento, 0)) + " cm × " + String(f(d(Na.comprimentoEstaca, 0))).replace(".", ",") + " m";
if (Oa === "radier") return "e = " + ia(d(Na.altura, 0)) + " cm";
if (Oa === "baldrame" || Oa === "corrida") return ia(d(Na.largura, 0)) + " × " + ia(d(Na.altura, 0)) + " cm";
var Pa = ia(d(Na.largura, 0)) + " × " + ia(d(Na.comprimento, 0)) + " × " + ia(d(Na.altura, 0)) + " cm";
if (Oa === "bloco") Pa += ", " + Math.round(d(Na.nEstacas, 1)) + " estaca(s) Ø " + ia(d(Na.diametro, 0));
return Pa;
}
function ma(Na) {
if (!Na) return null;
if (Na.perfil) { var Oa = b("PerfisAco", "./perfisaco.js"); return Oa ? Oa.paraPerfil(Na.perfil) : null; }
var Pa = b("BimArq", "./bimarq.js");
if (Na.forma && Pa && Pa.PERFIS[Na.forma]) {
var Qa = { forma: Na.forma };
Pa.PERFIS[Na.forma].campos.forEach(function (Ra) { if (e(Number(Na[Ra[0]]))) Qa[Ra[0]] = Number(Na[Ra[0]]); });
return Pa.secao(Qa).ok ? Qa : null;
}
return null;
}
function na(Na, Oa, Pa) {
var Qa = b("BimArq", "./bimarq.js"), Ra = (Pa && Pa.valores) || {};
if (!Qa || !Na || !Na.b2) return false;
if (Oa === "pilar" || Oa === "viga") {
var Sa = {}, Ta = ma(Ra);
if (Ta) Sa.perfil = Ta;
if (Ra.material && Qa.MATERIAIS[Ra.material]) Sa.material = Ra.material;
return Object.keys(Sa).length ? Qa.ajustar(Na, Sa) : false;
}
if (Oa === "laje" && e(Number(Ra.espessura)) && Number(Ra.espessura) >= 0.03) return Qa.ajustar(Na, { tipoLaje: { id: Pa.id, rotulo: Pa.nome || "", espessura: Number(Ra.espessura) } });
if (Oa === "parede" && (Ra.wfEspac != null || Ra.wfOsbE != null || Ra.wfCanto != null || Ra.wfPregoBorda != null)) {
var Ua = {};
if (Ra.wfEspac != null && Ra.wfEspac !== "") Ua.espac = Number(String(Ra.wfEspac).replace(",", "."));
if (Ra.wfPregoBorda != null && Ra.wfPregoBorda !== "") Ua.espOsbBorda = Number(String(Ra.wfPregoBorda).replace(",", "."));
if (Ra.wfOsbE != null && Ra.wfOsbE !== "") Ua.osbE = Number(String(Ra.wfOsbE).replace(",", "."));
if (Ra.wfCanto != null && Ra.wfCanto !== "") Ua.canto = /bloco/i.test(String(Ra.wfCanto)) ? "bloco" : "3montantes";
var Va = Object.keys(Ua).length ? Qa.ajustar(Na, { wf: Ua }) : false;
if (Va) return Va;
}
if (Oa === "parede" && (Ra.virarExtremidades != null || Ra.virarInsercoes != null)) {
var Wa = {}; if (Ra.virarExtremidades != null) Wa.ext = Ra.virarExtremidades; if (Ra.virarInsercoes != null) Wa.ins = Ra.virarInsercoes;
return Qa.ajustar(Na, { virar: Wa });
}
if (Oa === "escada") {
var Xa = {};
["emax", "pmin", "piso", "larguraMin"].forEach(function (Za) { if (e(Number(Ra[Za])) && Ra[Za] !== null && Ra[Za] !== "") Xa[Za] = Number(Ra[Za]); });
if (Ra.regra != null && Ra.regra !== "") Xa.regra = String(Ra.regra);
return Object.keys(Xa).length ? Qa.ajustar(Na, { escada: Xa }) : false;
}
if (Oa === "guarda") {
var Ya = {};
["altura", "espac"].forEach(function (Za) { if (e(Number(Ra[Za])) && Ra[Za] !== null && Ra[Za] !== "") Ya[Za] = Number(Ra[Za]); });
["c1Altura", "c1Desloc", "c2Altura", "c2Desloc"].forEach(function (Za) { if (e(Number(Ra[Za])) && Ra[Za] !== null && Ra[Za] !== "") Ya[Za] = Number(Ra[Za]); });
return Object.keys(Ya).length ? Qa.ajustar(Na, { guarda: Ya }) : false;
}
return false;
}
function oa(Na, Oa) { return (Na.caixas && Na.caixas[Oa]) || (Na.fams && Na.fams[Oa]) || (Na.cobs && Na.cobs[Oa]) || (Na.vols && Na.vols[Oa]) || (Na.forros && Na.forros[Oa]) || (Na.p11 && Na.p11.el[Oa]) ||
(Na.telhados && Na.telhados[Oa]) || (Na.bordas && Na.bordas[Oa]) || (Na.fundacoes && Na.fundacoes[Oa]) || (Na.cob && Na.cob.plat && Na.cob.plat[Oa]) || null; }
function pa(Na) { if (!Na) return null; if (Na.planos) return "cobertura"; if (!Na.tipo && Na.telhado != null && !Na.contorno && !Na.tipoBorda && !Na.arestasCalha) return "platibanda"; if (Na.tipo === "forro" || Na.tipo === "rodape" || Na.tipo === "telhado" || Na.tipo === "borda" || Na.tipo === "fundacao") return Na.tipo; return fa[Na.tipo] || null; }
var qa = ["marca", "comentarios", "imagem", "faseCriada", "faseDemolida", "materialProj"];
var ra = { marca: 24, comentarios: 300, imagem: 300, faseCriada: 40, faseDemolida: 40, materialProj: 60 };
function sa(Na) { return Na < 10 ? "0" + Na : String(Na); }
function ta(Na, Oa) {
var Pa = b("BimConstruirDemolir", "./bimconstruirdemolir.js"), Qa = Oa && typeof Oa.avaliarFam === "function" ? Oa.avaliarFam : null;
if (!Pa || !Pa.codigos || !Na || !l(Na.familias).length) return null;
try { return Pa.codigos(Na, { avaliarFam: Qa, deps: Oa }); } catch (Ra) { return null; }
}
function ua(Na, Oa) {
var Pa = {}, Qa = {}, Ra = [];
Na.forEach(function (Sa) { var Ta = $[Sa.categoria]; if (!Ta || !Ta.prefixo || Ta.virtual) return; (Pa[Sa.categoria] = Pa[Sa.categoria] || []).push(Sa); });
Object.keys(Pa).forEach(function (Sa) {
var Ta = {}, Ua = $[Sa].prefixo, Va = 1;
function Wa(Xa) { return Oa && Oa[Xa] ? Oa[Xa].chave : null; }
Pa[Sa].forEach(function (Xa) {
var Ya = Xa.el && Xa.el.marca && !(Xa.el.marcaLote && Wa(Xa.id)) ? m(Xa.el.marca) : "";
if (!Ya) return;
if (Ta[Ya]) { if (!Wa(Xa.id) || Wa(Xa.id) !== Wa(Ta[Ya])) Ra.push("Marca \"" + Ya + "\" repetida em " + $[Sa].nome + " (" + Ta[Ya] + " e " + Xa.id + ")" + (Wa(Xa.id) ? ", que são de modelo ou medida diferente." : ".")); }
else Ta[Ya] = Xa.id;
});
Pa[Sa].forEach(function (Xa) {
if (Wa(Xa.id)) { Qa[Xa.id] = Oa[Xa.id].daPeca || Oa[Xa.id].marca; return; }
if (Xa.el && Xa.el.marca) return;
while (Ta[Ua + sa(Va)]) Va++;
Qa[Xa.id] = Ua + sa(Va); Ta[Ua + sa(Va)] = Xa.id; Va++;
});
});
return { marcas: Qa, avisos: Ra };
}
function va(Na) { return /^[A-Za-zÀ-ÿ_][A-Za-zÀ-ÿ0-9_]*$/.test(m(Na)); }
function wa(Na) {
var Oa = b("Familia", "./familia.js"), Pa = l(Na), Qa = {}, Ra = [], Sa = {};
Pa.forEach(function (Wa) {
if (!Wa || !va(Wa.nome)) { Ra.push("global com nome inválido: \"" + m(Wa && Wa.nome) + "\""); return; }
var Xa = String(Wa.nome).toLowerCase();
if (Qa[Xa]) { Ra.push("global \"" + Wa.nome + "\" repetida"); return; }
Qa[Xa] = Wa;
});
var Ta = {};
function Ua(Wa, Xa) {
if (Ta[Wa] === 2) return;
if (Ta[Wa] === 1) { Ra.push("as globais dependem umas das outras em círculo: " + Xa.concat([Wa]).join(" → ")); Sa[Wa] = NaN; return; }
Ta[Wa] = 1;
var Ya = Qa[Wa], Za;
if (Ya.formula != null && String(Ya.formula).trim() !== "") {
if (!Oa) { Ra.push("o avaliador de fórmula (js/familia.js) não carregou"); Za = NaN; }
else {
try {
Oa.referencias(String(Ya.formula)).forEach(function ($a) { var ab = $a.toLowerCase(); if (Qa[ab]) Ua(ab, Xa.concat([Wa])); });
var _a = {}; Object.keys(Sa).forEach(function ($a) { if (e(Sa[$a])) _a[$a] = Sa[$a]; });
Za = Oa.formula(String(Ya.formula), _a);
} catch ($a) { Ra.push("global \"" + Ya.nome + "\": " + ($a && $a.message)); Za = NaN; }
}
} else Za = d(Ya.valor, NaN);
Sa[Wa] = Za; Ta[Wa] = 2;
}
Object.keys(Qa).forEach(function (Wa) { Ua(Wa, []); });
var Va = {};
Object.keys(Qa).forEach(function (Wa) { Va[Qa[Wa].nome] = Sa[Wa]; });
return { ok: !Ra.length, valores: Va, erros: Ra };
}
function xa(Na) {
Na = Na || {};
var Oa = [], Pa = [], Qa = {}, Ra = {};
l(Na.parametros).forEach(function (Ta, Ua) {
var Va = "parâmetro " + (Ua + 1);
if (!Ta || !m(Ta.nome).trim()) { Pa.push(Va + ": sem nome"); return; }
var Wa = m(Ta.id || Ta.nome).trim().replace(/\s+/g, "_").slice(0, 40);
if (!r[Ta.dado]) { Pa.push(Va + " (\"" + Ta.nome + "\"): tipo de dado \"" + m(Ta.dado) + "\" desconhecido"); return; }
if (Ta.lado !== "tipo" && Ta.lado !== "instancia") { Pa.push(Va + " (\"" + Ta.nome + "\"): lado deve ser tipo ou instancia"); return; }
var Xa = l(Ta.categorias).filter(function (Ya) { return $[Ya] && !$[Ya].virtual; });
if (!Xa.length) { Pa.push(Va + " (\"" + Ta.nome + "\"): nenhuma categoria válida"); return; }
if (Qa[Wa] || Ra[m(Ta.nome).trim().toLowerCase()]) { Pa.push(Va + " (\"" + Ta.nome + "\"): repetido"); return; }
Qa[Wa] = 1; Ra[m(Ta.nome).trim().toLowerCase()] = 1;
Oa.push({ id: Wa, nome: m(Ta.nome).trim().slice(0, 80), dado: Ta.dado, lado: Ta.lado, categorias: Xa,
grupo: q.indexOf(Ta.grupo) >= 0 ? Ta.grupo : "Parâmetros do projeto",
padrao: p(Ta.padrao) ? Ta.padrao : null, formula: Ta.formula != null && String(Ta.formula).trim() ? String(Ta.formula).slice(0, 300) : null });
});
var Sa = l(Na.globais).filter(function (Ta) { return Ta && va(Ta.nome); }).map(function (Ta) {
var Ua = { nome: String(Ta.nome) };
if (Ta.formula != null && String(Ta.formula).trim()) Ua.formula = String(Ta.formula).slice(0, 300); else Ua.valor = d(Ta.valor, 0);
return Ua;
});
return { parametros: Oa, globais: Sa, erros: Pa };
}
function ya(Na) {
return ea({
id: "PROJ:" + Na.id, nome: Na.nome, grupo: Na.grupo, lado: Na.lado, dado: Na.dado, un: r[Na.dado].un,
leitura: !!Na.formula, fonte: "projeto", campo: Na.id, calc: null, faixa: null, padrao: Na.padrao, opcoes: null, casas: null,
ifc: { pset: "Pset_OrcaPRO_Projeto", prop: Na.nome }, orc: null, tabela: true, filtro: true, identificador: false,
escrita: Na.formula ? null : (Na.lado === "tipo" ? "ajustarTipo.valores.param:" + Na.id : "marcar.params." + Na.id), revit: null, formula: Na.formula
});
}
function za(Na, Oa, Pa, Qa) {
return ea({ id: Na, nome: Oa, grupo: "Dados de identidade", lado: "tipo", dado: "texto", un: "", leitura: true, fonte: "autoria", campo: Pa, calc: null, faixa: null, padrao: null, opcoes: null,
casas: null, ifc: { pset: "OrcaPRO_Identidade", prop: Qa }, orc: null, tabela: true, filtro: false, identificador: false, escrita: null, revit: null });
}
var Aa = [za("ORCAPRO_FAMILIA_CRIADA_NO", "Criada no", "app", "CriadaNo"), za("ORCAPRO_FAMILIA_CRIADOR", "Criador", "criador", "Criador")];
function Ba(Na) {
return l(Na && Na.parametros).filter(function (Oa) { return Oa && va(Oa.nome) && (!da[String(Oa.nome).toLowerCase()] || (!!Na.medidasNaPeca && Oa.escopo === "instancia")); }).map(function (Oa) {
var Pa = r[Oa.tipoDado] ? Oa.tipoDado : "numero";
var Qa = !!Oa.importado, Ra = (Qa || !!Oa.opcoes) && Array.isArray(Oa.opcoes) && Oa.opcoes.length, Sa = !!Oa.formula || (Qa && !!Oa.somenteLeitura);
if (Ra) Pa = "lista";
return ea({
id: "FAM:" + Oa.nome, nome: Qa && Oa.rotulo ? String(Oa.rotulo) : String(Oa.nome).replace(/_/g, " "), grupo: m(Oa.grupo) || "Outros", lado: Oa.escopo === "tipo" ? "tipo" : "instancia",
dado: Pa, un: Qa && Pa === "numero" && Oa.unidade ? String(Oa.unidade) : r[Pa].un, leitura: Sa, fonte: "familia", campo: Oa.nome, calc: null, faixa: null, padrao: null, opcoes: Ra ? Oa.opcoes.slice() : null, casas: null,
ifc: null, orc: null, tabela: true, filtro: true, identificador: false,
escrita: Sa ? null : (Oa.escopo === "tipo" ? "ajustarTipo.valores.fam:" + Oa.nome : "instancia.inst." + Oa.nome), revit: null
});
});
}
function Ca(Na, Oa) {
var Pa = (Math.round(Na * Math.pow(10, Oa)) / Math.pow(10, Oa)).toFixed(Oa), Qa = Pa.charAt(0) === "-";
if (Qa) Pa = Pa.slice(1);
var Ra = Pa.split("."), Sa = Ra[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (Qa ? "-" : "") + Sa + (Ra[1] ? "," + Ra[1] : "");
}
function Da(Na, Oa) {
if (Na == null || Na === "") return "";
var Pa = r[Oa && Oa.dado] || r.texto;
if (Oa && Oa.dado === "simnao") return Na ? "Sim" : "Não";
if (!Pa.num) return String(Na);
var Qa = Number(Na); if (!isFinite(Qa)) return "";
var Ra = Oa.casas != null ? Oa.casas : Pa.casas;
if (Oa.dado === "comprimento" && Oa.casas == null && Math.abs(Qa * 100 - Math.round(Qa * 100)) > 1e-6) Ra = 3;
var Sa = Oa.un != null ? Oa.un : Pa.un;
return Ca(Qa, Ra) + (Sa ? (Sa === "°" ? "" : " ") + Sa : "");
}
function Ea(Na, Oa) {
if (Oa == null) return null;
var Pa = l(Na); for (var Qa = 0; Qa < Pa.length; Qa++) if (Pa[Qa] && String(Pa[Qa].id) === String(Oa)) return Pa[Qa];
return null;
}
function Fa(Na) { return (Na && Na.projeto && Na.projeto.tipos) || {}; }
function Ga(Na, Oa, Pa) {
var Qa = l(Fa(Na)[Oa]); for (var Ra = 0; Ra < Qa.length; Ra++) if (String(Qa[Ra].id) === String(Pa)) return Qa[Ra];
return null;
}
function Ha(Na, Oa) {
var Pa = $[Na]; if (!Pa) return [];
var Qa = Pa.comum === true ? Y : (Pa.comum === "leitura" ? Y.filter(function (Ra) { return Ra.fonte === "derivado" && Ra.leitura; }) : []);
return Pa.defs.concat(Qa).concat(Oa || []);
}
function Ia(Na, Oa) {
var Pa;
if (Na.fonte === "derivado") Pa = P[Na.calc] ? P[Na.calc](Oa) : null;
else if (Na.fonte === "op") { var Qa = Oa.el || {}; Pa = Na.campo && o(Qa, Na.campo) ? Qa[Na.campo] : null; if ((Pa == null || Pa === "") && Na.padrao != null) Pa = Na.padrao; }
else if (Na.fonte === "tipo") {
var Ra = Oa.tipo && Oa.tipo.valores;
if (Na.campo && Ra && o(Ra, Na.campo) && Ra[Na.campo] !== null && Ra[Na.campo] !== "") Pa = Ra[Na.campo];
else if (Na.calc && P[Na.calc]) Pa = P[Na.calc](Oa);
else Pa = Na.padrao;
} else if (Na.fonte === "projeto") {
if (Na.formula) {
var Sa = b("Familia", "./familia.js");
try { Pa = Sa ? Sa.formula(Na.formula, Oa.globais || {}) : null; } catch (Va) { Pa = null; }
} else if (Na.lado === "tipo") { var Ta = Oa.tipo && Oa.tipo.valores; Pa = Ta && o(Ta, "param:" + Na.campo) ? Ta["param:" + Na.campo] : Na.padrao; }
else { var Ua = Oa.el && Oa.el.params; Pa = Ua && o(Ua, Na.campo) ? Ua[Na.campo] : Na.padrao; }
} else if (Na.fonte === "familia") Pa = Oa.av && Oa.av.valores && o(Oa.av.valores, Na.campo) ? Oa.av.valores[Na.campo] : null;
else if (Na.fonte === "autoria") Pa = Oa.autoria && Oa.autoria[Na.campo] ? Oa.autoria[Na.campo] : null;
return Pa === undefined ? null : Pa;
}
function Ja(Na) { return Na != null && Na !== ""; }
function Ka(Na, Oa) {
if (Na.fonte === "op") return !!Na.campo && o(Oa.el || {}, Na.campo) && Ja(Oa.el[Na.campo]);
if (Na.fonte === "tipo") { var Pa = Oa.tipo && Oa.tipo.valores; return !!Na.campo && !!Pa && o(Pa, Na.campo) && Ja(Pa[Na.campo]); }
if (Na.fonte === "projeto") return !Na.formula;
if (Na.fonte === "familia") return !!Oa.av && !!Oa.av.valores && o(Oa.av.valores, Na.campo);
return false;
}
var La = ["area", "areaBruta", "volume", "comprimento", "areaForma", "areaProjecao", "areaFora", "areaDentro", "massa", "quantidade"];
var Ma = {
GRUPOS: q, DADOS: r, FASES: s, FAIXA: t, COMUM: Y, REGISTRO: $, CALC: P, FORA: Z,
catFamilia: ga,
categorias: function () { return Object.keys($); },
definicoes: function (Na) { return Ha(Na); },
definicao: function (Na, Oa) { var Pa = Ha(Na); for (var Qa = 0; Qa < Pa.length; Qa++) if (Pa[Qa].id === Oa) return Pa[Qa]; return null; },
porMedida: function (Na, Oa) { return Ha(Na).filter(function (Pa) { return Pa.orc && Pa.orc.medida === Oa; })[0] || null; },
defsMedida: function (Na, Oa) { return Ha(Na).filter(function (Pa) { return Pa.orc && Pa.orc.medida === Oa; }); },
medidasOrc: function (Na, Oa) {
var Pa = {}; Ha(Na).forEach(function (Qa) { if (Qa.orc && Qa.orc.medida && (!Qa.so || Oa)) Pa[Qa.orc.medida] = 1; });
return La.filter(function (Qa) { return Pa[Qa]; }).concat(Object.keys(Pa).filter(function (Qa) { return La.indexOf(Qa) < 0; }));
},
quantidade: function (Na, Oa) {
var Pa = l(Na && Na.params);
for (var Qa = 0; Qa < Pa.length; Qa++) { var Ra = Pa[Qa]; if (Ra.def.orc && Ra.def.orc.medida === Oa && e(Ra.valor) && !(Ra.def.orcSoAco && !e(Ra.valorOrc))) return { def: Ra.def, valor: Ra.valor, valorOrc: e(Ra.valorOrc) ? Ra.valorOrc : Ra.valor }; }
return null;
},
formatar: Da,
tipoIdDe: ja,
perfilDoTipo: ma,
aplicarTipo: na,
pecas: ha,
resolver: function (Na, Oa) {
Oa = Oa || {};
var Pa = b("BimEdit", "./bimedit.js"), Qa = b("BimArq", "./bimarq.js"), Ra = b("PerfisAco", "./perfisaco.js"), Sa = b("BimPintar", "./bimpintar.js");
var Ta = typeof Oa.avaliarFam === "function" ? Oa.avaliarFam : null;
var Ua = Pa && Ta ? Pa.vaosDasParedes(Na, Ta) : {};
if (Oa.areaVaos) Object.keys(Oa.areaVaos).forEach(function (jb) { if (e(Oa.areaVaos[jb])) Ua[jb] = { areaVaos: Oa.areaVaos[jb] }; });
var Va = b("BimGraute", "./bimgraute.js"), Wa = null;
try { if (Va && Va.calcular && l(Na && Na.caixas).some(function (jb) { return jb && jb.graute && jb.graute.ativo; })) Wa = Va.calcular(Na, Ua); } catch (jb) { Wa = null; }
var Xa = ha(Na, Oa), Ya = ta(Na, Oa), Za = ua(Xa, Ya), _a = Za.avisos.slice();
var $a = xa(Oa.projeto || {}), ab = wa($a.globais);
$a.erros.forEach(function (jb) { _a.push(jb); }); ab.erros.forEach(function (jb) { _a.push(jb); });
var bb = {}; Object.keys(ab.valores).forEach(function (jb) { if (e(ab.valores[jb])) bb[jb] = ab.valores[jb]; });
var cb = {}; $a.parametros.forEach(function (jb) { jb.categorias.forEach(function (kb) { (cb[kb] = cb[kb] || []).push(ya(jb)); }); });
var db = {}, eb = {};
function fb(jb, kb, lb, mb) {
var nb = $[jb]; if (!nb || !nb.prefixo) return null;
var ob = jb + "|" + kb; if (eb[ob]) return eb[ob];
if (Ya && Ya[mb] && Ya[mb].auto && !(lb && lb.valores && lb.valores.marcaTipo)) return (eb[ob] = Ya[mb].auto);
var pb = db[jb] || (db[jb] = { n: 0, usadas: {} });
l(Fa(Na)[jb]).forEach(function (qb) { if (qb.valores && qb.valores.marcaTipo) pb.usadas[m(qb.valores.marcaTipo)] = 1; });
if (lb && lb.valores && lb.valores.marcaTipo) return (eb[ob] = m(lb.valores.marcaTipo));
do { pb.n++; } while (pb.usadas[nb.prefixo + "-" + pb.n]);
pb.usadas[nb.prefixo + "-" + pb.n] = 1;
return (eb[ob] = nb.prefixo + "-" + pb.n);
}
var gb = {}, hb = [], ib = {};
Xa.forEach(function (jb) {
var kb = jb.el, lb = $[jb.categoria], mb = null;
if (jb.origem === "familia" && Ta) {
var nb = JSON.stringify([kb.famId, kb.tipoId, kb.inst]);
mb = o(gb, nb) ? gb[nb] : (gb[nb] = Ta(kb.famId, kb.tipoId, kb.inst));
}
var ob = ja(kb, jb.categoria === "lance" || jb.categoria === "patamar" ? "escada" : jb.categoria, mb);
var pb = Ga(Na, jb.categoria, ob);
var qb = jb.origem === "familia" && kb.host && Na ? (function () { var Cb = l(Na.caixas).filter(function (Db) { return Db && String(Db.id) === String(kb.host.id); })[0]; return Cb ? Cb.nivelId : null; })() : kb.nivelId;
var rb = {
el: kb, sub: jb.sub || null, cat: jb.categoria, reg: lb, av: mb,
m: jb.origem === "familia" || jb.origem === "ambiente" || jb.origem === "mep" || !Pa ? null : Pa.medidasDe(kb, Ua[kb.id] ? Ua[kb.id].areaVaos : 0, true),
areaVaos: Ua[kb.id] ? Ua[kb.id].areaVaos : 0,
camadas: jb.categoria === "parede" && Qa && kb.tipoParede ? Qa.camadasDe(kb, Ua[kb.id] ? Ua[kb.id].areaVaos : 0, Ua[kb.id] ? Ua[kb.id].aceitos : null) : null,
virada: jb.categoria === "parede" && Qa && Qa.areasVirada && kb.virar ? Qa.areasVirada(kb, Ua[kb.id] ? Ua[kb.id].aceitos : null) : null,
linhasLoc: Qa && Qa.LINHAS_LOC ? Qa.LINHAS_LOC : null,
pinturas: kb && (kb.pinturas || kb.revests) && Sa ? Sa.regioes(kb, Ua[kb.id] ? Ua[kb.id].aceitos : null) : null,
graute: jb.categoria === "parede" && Wa && kb ? Wa.paredes[kb.id] || null : null,
sec: (jb.categoria === "pilar" || jb.categoria === "viga") && kb.perfil && Qa ? Qa.secao(kb.perfil) : null,
catPerfil: (jb.categoria === "pilar" || jb.categoria === "viga") && kb.perfil && kb.perfil.cat && Ra ? Ra.obter(kb.perfil.cat) : null,
perfis: Qa ? Qa.PERFIS : {}, materiais: Qa ? Qa.MATERIAIS : {},
nivel: Ea(Oa.niveis, qb), nivelSup: Ea(Oa.niveis, jb.origem === "ambiente" ? (kb.calc && kb.calc.limiteSuperior) : kb.restricaoSuperior),
tipo: pb, tipoId: ob,
tipoNome: pb && pb.nome ? pb.nome : ka(kb, jb.categoria === "lance" || jb.categoria === "patamar" ? "escada" : jb.categoria, mb, Oa),
familiaNome: lb && lb.familia ? lb.familia : (jb.origem === "familia" ? (typeof Oa.nomeFam === "function" ? Oa.nomeFam(kb.famId) : null) || m(kb.famId) : (kb && kb._mep ? m(kb._mep.familia) : null)),
marcaAuto: Za.marcas[jb.id] || null, marcaDaPlanta: !!(Ya && Ya[jb.id] && (jb.categoria === "porta" || jb.categoria === "janela")),
marcaTipoAuto: fb(jb.categoria, ob, pb, jb.id),
ifcGuid: typeof Oa.ifcGuid === "function" ? Oa.ifcGuid(jb) : null,
globais: bb
};
if (jb.origem !== "familia" && jb.origem !== "ambiente" && jb.origem !== "mep" && (jb.categoria === "pilar" || jb.categoria === "viga" || jb.categoria === "laje" || jb.categoria === "fundacao")) {
if (typeof Oa.concAco === "function" && jb.categoria !== "fundacao") { try { rb.concAco = Oa.concAco(jb.id); } catch (Cb) { rb.concAco = null; } }
if (typeof Oa.pesoUsuario === "function") rb.pesoUsuarioDe = Oa.pesoUsuario;
if (typeof Oa.nomeMaterialProj === "function" && kb && kb.materialProj) { try { rb.materialNome = Oa.nomeMaterialProj(kb.materialProj); } catch (Cb) { rb.materialNome = null; } }
}
if (jb.categoria === "patamar" && jb.sub && Qa) rb.subArea = Math.abs(Qa.areaSinal(l(jb.sub.pts).map(function (Cb) { return [Cb.x, Cb.z]; })));
var sb = (cb[jb.categoria] || []).slice();
if (jb.origem === "familia" && typeof Oa.familia === "function") {
var tb = Oa.familia(kb.famId), ub = tb ? b("FamAutoria", "./famautoria.js") : null;
sb = sb.concat(Ba(tb)); if (ub) { rb.autoria = ub.de(tb); sb = sb.concat(Aa); }
}
var vb = null;
function wb() {
if (vb) return vb;
vb = {}; Object.keys(rb).forEach(function (Cb) { vb[Cb] = rb[Cb]; });
vb.m = jb.origem === "familia" || !Pa ? null : Pa.medidasDe(kb, Ua[kb.id] ? Ua[kb.id].areaVaos : 0);
vb.regua = true;
return vb;
}
var xb = Ha(jb.categoria, sb).filter(function (Cb) { return !Cb.so || (Cb.so === "conjunto" && !!(kb && kb.conjunto)) || (Cb.so === "concreto" && !!B(rb)); }).map(function (Cb) {
var Db = Ia(Cb, rb), Eb = { def: Cb, valor: Db, texto: Da(Db, Cb), usuario: Ka(Cb, rb) };
if (Cb.orc && e(Db) && !(Cb.orcSoAco && !A(rb))) Eb.valorOrc = Ia(Cb, wb());
return Eb;
});
if (mb && mb.importada) {
var yb = {};
xb.forEach(function (Cb) { var Db = String(Cb.def.nome).toLowerCase() + "|" + Cb.def.lado; (yb[Db] = yb[Db] || []).push(Cb); });
var zb = [];
Object.keys(yb).forEach(function (Cb) {
var Db = yb[Cb]; if (Db.length < 2) return;
var Eb = function (Gb) { return Gb.valor != null && Gb.valor !== ""; };
var Fb = Db.filter(function (Gb) { return Gb.def.fonte !== "familia" && Eb(Gb) && (Gb.usuario || Gb.def.fonte === "derivado"); })[0] ||
Db.filter(function (Gb) { return Gb.def.fonte === "familia"; })[0] || Db[0];
Db.forEach(function (Gb) { if (Gb !== Fb) zb.push(Gb); });
});
if (zb.length) xb = xb.filter(function (Cb) { return zb.indexOf(Cb) < 0; });
}
var Ab = {}; xb.forEach(function (Cb) { Ab[Cb.def.id] = Cb; });
if (mb && mb.importada && l(mb.avisos).length) l(mb.avisos).forEach(function (Cb) { _a.push("Família importada (peça " + jb.id + "): " + Cb + "."); });
var Bb = { id: jb.id, categoria: jb.categoria, nomeCategoria: lb ? lb.nome : jb.categoria, origem: jb.origem, hospedeiro: jb.hospedeiro || null,
tipoId: ob, tipoNome: rb.tipoNome, marca: Ab.ALL_MODEL_MARK ? Ab.ALL_MODEL_MARK.valor : null, params: xb, porId: Ab };
if (Ya && Ya[jb.id] && (jb.categoria === "porta" || jb.categoria === "janela")) Bb.chaveMarca = Ya[jb.id].chave;
hb.push(Bb); ib[jb.id] = Bb;
});
return { pecas: hb, porId: ib, avisos: _a, globais: ab.valores };
},
secoes: function (Na, Oa) {
var Pa = (Oa && Oa.lado) || "instancia", Qa = {}, Ra = [];
l(Na && Na.params).forEach(function (Sa) {
if (Pa !== "todos" && Sa.def.lado !== Pa) return;
if (!Qa[Sa.def.grupo]) { Qa[Sa.def.grupo] = []; Ra.push(Sa.def.grupo); }
Qa[Sa.def.grupo].push(Sa);
});
Ra.sort(function (Sa, Ta) {
var Ua = q.indexOf(Sa), Va = q.indexOf(Ta);
if (Ua < 0) Ua = q.length; if (Va < 0) Va = q.length;
return Ua - Va;
});
return Ra.map(function (Sa) { return { grupo: Sa, itens: Qa[Sa] }; });
},
valor: function (Na, Oa) { var Pa = Na && Na.porId && Na.porId[Oa]; return Pa ? Pa.valor : undefined; },
texto: function (Na, Oa) { var Pa = Na && Na.porId && Na.porId[Oa]; return Pa ? Pa.texto : undefined; },
tipos: function (Na, Oa, Pa) {
var Qa = [], Ra = {};
l(Fa(Na)[Oa]).forEach(function (Sa) { Ra[Sa.id] = Qa.length; Qa.push({ id: Sa.id, nome: Sa.nome, valores: n(Sa.valores || {}), projeto: true, instancias: [] }); });
ha(Na, Pa).forEach(function (Sa) {
if (Sa.categoria !== Oa) return;
var Ta = Sa.origem === "familia" && Pa && Pa.avaliarFam ? Pa.avaliarFam(Sa.el.famId, Sa.el.tipoId, Sa.el.inst) : null;
var Ua = ja(Sa.el, Oa, Ta);
if (!o(Ra, Ua)) { Ra[Ua] = Qa.length; Qa.push({ id: Ua, nome: ka(Sa.el, Oa, Ta, Pa), valores: {}, projeto: false, instancias: [] }); }
Qa[Ra[Ua]].instancias.push(Sa.id);
});
return Qa;
},
editarTipo: function (Na, Oa, Pa, Qa, Ra, Sa) {
if (!$[Oa] || $[Oa].virtual || $[Oa].semTipo) return { ok: false, motivo: "Categoria sem tipo editável: " + Oa + "." };
var Ta = Qa || {}, Ua = Object.keys(Ta).filter(function (Ya) { return !p(Ta[Ya]); });
if (Ua.length) return { ok: false, motivo: "Valor de tipo tem de ser simples (número, texto, sim/não): " + Ua.join(", ") + "." };
if ((Oa === "pilar" || Oa === "viga") && (Ta.perfil || Ta.forma) && !ma(Ta)) return { ok: false, motivo: "Perfil não encontrado ou medidas inválidas." };
var Va = Ma.tipos(Na, Oa, Sa), Wa = Va.filter(function (Ya) { return String(Ya.id) === String(Pa); })[0];
if (!Wa) return { ok: false, motivo: "Tipo não encontrado: " + Pa + "." };
var Xa = { op: "ajustarTipo", categoria: Oa, tipoId: String(Pa) };
if (!Wa.projeto) {
Xa.tipoId = Ma.novoTipoId(Na, Oa, Ra || Wa.nome);
Xa.nome = String(Ra || Wa.nome).slice(0, 80);
Xa.ids = Wa.instancias.slice();
} else if (Ra) Xa.nome = String(Ra).slice(0, 80);
if (Object.keys(Ta).length) Xa.valores = n(Ta);
return { ok: true, op: Xa, instancias: Wa.instancias.slice() };
},
criarTipo: function (Na, Oa, Pa, Qa, Ra) {
if (!$[Oa] || $[Oa].virtual || $[Oa].semTipo) return { ok: false, motivo: "Categoria sem tipo editável: " + Oa + "." };
if (!m(Pa).trim()) return { ok: false, motivo: "O tipo precisa de nome." };
var Sa = { op: "ajustarTipo", categoria: Oa, tipoId: Ma.novoTipoId(Na, Oa, Pa), nome: String(Pa).trim().slice(0, 80) };
if (Qa && Object.keys(Qa).length) Sa.valores = n(Qa);
if (l(Ra).length) Sa.ids = l(Ra).map(String);
return { ok: true, op: Sa };
},
novoTipoId: function (Na, Oa, Pa) {
var Qa = Oa + "-" + (m(Pa).toLowerCase().normalize ? m(Pa).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "") : m(Pa).toLowerCase()).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 30);
var Ra = {}; l(Fa(Na)[Oa]).forEach(function (Ua) { Ra[Ua.id] = 1; });
var Sa = Qa || Oa + "-tipo", Ta = 2;
while (Ra[Sa]) Sa = Qa + "-" + (Ta++);
return Sa;
},
opMarcar: function (Na, Oa, Pa) {
var Qa = Na && Na.porId && Na.porId[Oa];
if (!Qa) return { ok: false, motivo: "Peça não encontrada: " + Oa + "." };
if ($[Qa.categoria] && $[Qa.categoria].virtual) return { ok: false, motivo: "Lance e patamar levam a marca da escada." };
var Ra = m(Pa).trim().slice(0, 24);
if (Ra) {
var Sa = l(Na.pecas).filter(function (Ta) { return Ta.id !== Oa && Ta.categoria === Qa.categoria && Ta.marca === Ra && !(Qa.chaveMarca && Qa.chaveMarca === Ta.chaveMarca); })[0];
if (Sa) return { ok: false, motivo: "A marca \"" + Ra + "\" já é de outra peça (" + Sa.id + ") em " + Qa.nomeCategoria + (Qa.chaveMarca ? ", de outro modelo ou medida." : ".") };
}
return { ok: true, op: { op: "marcar", id: Qa.id, marca: Ra } };
},
opRenumerar: function (Na, Oa) {
var Pa = $[Oa]; if (!Pa || !Pa.prefixo) return { ok: false, motivo: "Categoria sem marca: " + Oa + "." };
var Qa = {}, Ra = 0;
l(Na && Na.pecas).forEach(function (Sa) { if (Sa.categoria === Oa) { Ra++; Qa[Sa.id] = Sa.chaveMarca ? "" : Pa.prefixo + sa(Ra); } });
if (!Ra) return { ok: false, motivo: "Nenhuma peça em " + Pa.nome + "." };
return { ok: true, op: { op: "marcar", marcas: Qa } };
},
marcasAuto: function (Na, Oa) { return ua(ha(Na, Oa), ta(Na, Oa)); },
sanearProjeto: xa,
avaliarGlobais: wa,
aplicarOp: function (Na, Oa) {
if (!Na || !Oa) return false;
var Pa = b("BimEdit", "./bimedit.js");
if (Pa && Pa.opParamValida && !Pa.opParamValida(Na)) return false;
var Qa = Oa.param || (Oa.param = { tipos: {}, ordem: {} });
if (Na.op === "ajustarTipo") {
var Ra = String(Na.categoria), Sa = String(Na.tipoId);
if (!$[Ra] || $[Ra].virtual || $[Ra].semTipo) return false;
var Ta = Qa.tipos[Ra] || (Qa.tipos[Ra] = {}), Ua = Qa.ordem[Ra] || (Qa.ordem[Ra] = []);
if (Na.apagar === true) {
if (!Ta[Sa]) return false;
var Va = ["caixas", "fams", "cobs", "vols", "forros"].some(function (Za) { var _a = Oa[Za] || {}; return Object.keys(_a).some(function ($a) { return _a[$a] && _a[$a].tipoNomeado === Sa && (pa(_a[$a]) === Ra || _a[$a].famId != null); }); });
if (Va) return false;
delete Ta[Sa]; Qa.ordem[Ra] = Ua.filter(function (Za) { return Za !== Sa; });
return true;
}
var Wa = Ta[Sa];
if (!Wa) { Wa = Ta[Sa] = { id: Sa, nome: Sa, valores: {} }; Ua.push(Sa); }
if (Na.nome != null && m(Na.nome).trim()) Wa.nome = m(Na.nome).trim().slice(0, 80);
if (Na.valores) Object.keys(Na.valores).forEach(function (Za) {
var _a = Na.valores[Za];
if (_a === null) delete Wa.valores[Za]; else Wa.valores[Za] = typeof _a === "string" ? _a.slice(0, 300) : _a;
});
l(Na.ids).forEach(function (Za) { var _a = oa(Oa, Za); if (_a && (pa(_a) === Ra || (_a.famId != null && Oa.fams && Oa.fams[Za] === _a))) _a.tipoNomeado = Sa; });
return true;
}
if (Na.op === "marcar") {
if (Na.marcas) {
Object.keys(Na.marcas).forEach(function (Za) { var _a = oa(Oa, Za); if (!_a) return; var $a = m(Na.marcas[Za]).trim().slice(0, 24); if ($a) { _a.marca = $a; _a.marcaLote = true; } else { delete _a.marca; delete _a.marcaLote; } });
return true;
}
var Xa = oa(Oa, Na.id); if (!Xa) return false;
qa.forEach(function (Za) {
if (Na[Za] == null) return;
if (Za === "marca") delete Xa.marcaLote;
var _a = m(Na[Za]).trim().slice(0, ra[Za]);
if (_a) Xa[Za] = _a; else delete Xa[Za];
});
if (Na.params) {
var Ya = Xa.params || (Xa.params = {});
Object.keys(Na.params).forEach(function (Za) { if (Na.params[Za] === null) delete Ya[Za]; else Ya[Za] = typeof Na.params[Za] === "string" ? Na.params[Za].slice(0, 300) : Na.params[Za]; });
}
return true;
}
return false;
},
antesDerivar: function (Na, Oa) {
if (!Na || !Na.param || !Oa) return;
var Pa = Na.param, Qa = {};
Object.keys(Pa.tipos).forEach(function (Ra) { Qa[Ra] = Pa.ordem[Ra].map(function (Sa) { return n(Pa.tipos[Ra][Sa]); }); });
l(Oa.caixas).forEach(function (Ra) {
var Sa = pa(Ra); if (!Sa || !Pa.tipos[Sa]) return;
var Ta = Pa.tipos[Sa][ja(Ra, Sa, null)];
if (Ta) na(Ra, Sa, Ta);
});
l(Oa.familias).forEach(function (Ra) {
if (!Ra || Ra.tipoNomeado == null) return;
var Sa = null;
Object.keys(Pa.tipos).forEach(function (Ta) {
var Ua = Pa.tipos[Ta][String(Ra.tipoNomeado)]; if (!Ua || !Ua.valores) return;
Object.keys(Ua.valores).forEach(function (Va) { if (Va.indexOf("fam:") === 0 && Ua.valores[Va] !== null) { Sa = Sa || {}; Sa[Va.slice(4)] = Ua.valores[Va]; } });
});
if (Sa) { Ra.inst = Ra.inst || {}; Ra.inst.$tipo = Sa; }
});
Oa.projeto = { tipos: Qa };
}
};
a.BimParam = Ma;
if (typeof module !== "undefined" && module.exports) module.exports = Ma;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
