/*RA:66a7d2a8471ae73e17085e65d6204ee8:777afe945d8db989d0d1977ec16bfd6f*/
(function (a) {
"use strict";
function b(Pa, Qa) {
if (a[Pa]) return a[Pa];
if (typeof require === "function") { try { return require(Qa); } catch (Ra) {} }
return null;
}
function c() { return b("BimIma", "./bimima.js"); }
function d(Pa, Qa) { if (Pa == null || Pa === "") return Qa; var Ra = Number(Pa); return isFinite(Ra) ? Ra : Qa; }
function e(Pa) { return typeof Pa === "number" && isFinite(Pa); }
function f(Pa) { return Math.round(Pa * 10000) / 10000; }
function g(Pa) { return Math.round(Pa * 1e6) / 1e6; }
function h(Pa, Qa) { return Pa && Pa.regua ? f(Qa) : Qa; }
function i(Pa, Qa) { return l(Pa.pinturas).filter(function (Ra) { return !!Ra.rev === Qa; }); }
function j(Pa, Qa) { var Ra = i(Pa, Qa); return Ra.length ? h(Pa, Ra.reduce(function (Sa, Ta) { return Sa + d(Ta.area, 0); }, 0)) : null; }
function k(Pa, Qa) {
var Ra = i(Pa, Qa); if (!Ra.length) return null;
return Ra.map(function (Sa) { return m(Sa.rotuloFace) + ": " + m(Sa.material) + " " + String(f(Sa.area)).replace(".", ",") + " m²"; }).join("; ");
}
function l(Pa) { return Array.isArray(Pa) ? Pa : []; }
function m(Pa) { return Pa == null ? "" : String(Pa); }
function n(Pa) { return Pa == null ? Pa : JSON.parse(JSON.stringify(Pa)); }
function o(Pa, Qa) { return !!Pa && Object.prototype.hasOwnProperty.call(Pa, Qa); }
function p(Pa) { return Pa === null || typeof Pa === "string" || typeof Pa === "boolean" || e(Pa); }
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
function u(Pa) { return Pa.el || {}; }
function v(Pa) { return Pa.m || {}; }
function w(Pa) { return !!(u(Pa).graute && u(Pa).graute.ativo); }
function x(Pa) {
var Qa = b("BimGraute", "./bimgraute.js");
return Qa && Qa.config ? Qa.config(u(Pa)) : { familia: null, espacamento: null, bitola: 0, barras: null, fgk: null, transpasse: null, areaFuro: null, origem: {} };
}
function y(Pa) { return Pa.nivel && e(Number(Pa.nivel.elevacao)) ? Number(Pa.nivel.elevacao) : 0; }
function z(Pa) { return Pa.nivel ? m(Pa.nivel.nome) : null; }
function A(Pa) { return u(Pa).material === "aco"; }
function B(Pa) {
if (!Pa || Pa.regua) { var Qa = b("ConcProps", "./concprops.js"); return Qa && Pa ? Qa.fisica(Pa) : null; }
if (Pa._cf !== undefined) return Pa._cf;
var Ra = b("ConcProps", "./concprops.js");
Pa._cf = Ra ? Ra.fisica(Pa) : null;
return Pa._cf;
}
function C(Pa, Qa) { return Pa.catPerfil && e(Pa.catPerfil[Qa]) ? Pa.catPerfil[Qa] : null; }
function D(Pa, Qa) { var Ra = u(Pa).perfil; return Ra && e(Number(Ra[Qa])) ? Number(Ra[Qa]) : null; }
function E(Pa) { var Qa = u(Pa); return d(Qa.cy, 0) - d(Qa.altura, 0) / 2; }
function F(Pa) { var Qa = u(Pa); return Qa.basePilar != null ? d(Qa.basePilar, 0) : d(Qa.cy, 0) - d(Qa.altura, 0) / 2; }
function G(Pa) { var Qa = u(Pa); return Qa.topoViga != null ? d(Qa.topoViga, 0) : d(Qa.cy, 0) + d(Qa.altura, 0) / 2; }
function H(Pa) { var Qa = u(Pa); return d(Qa.cy, 0) + d(Qa.altura, 0) / 2; }
function I(Pa, Qa) { var Ra = u(Pa); return e(Ra.deslocBase) ? Ra.deslocBase : f(Qa - y(Pa)); }
function J(Pa) { var Qa = u(Pa); return (Qa.escada && Qa.escada.calc) || {}; }
function K(Pa) { var Qa = u(Pa); return (Qa.escada && Qa.escada.par) || {}; }
function L(Pa) { var Qa = u(Pa); return (Qa.guarda && Qa.guarda.par) || {}; }
function M(Pa) { return (Pa.av && Pa.av.abertura) || null; }
function N(Pa, Qa) { var Ra = Pa.av && Pa.av.valores; return Ra && o(Ra, Qa) ? Ra[Qa] : null; }
function O(Pa) { return String(Math.round(Pa * 10000) / 10).replace(".", ","); }
var P = {
materialProjeto: function (Pa) {
var Qa = m(u(Pa).materialProj); if (!Qa) return "<Por categoria>";
var Ra = a.BimMateriaisUI, Sa = null;
try { Sa = Ra && Ra.porId ? Ra.porId(Qa) : null; } catch (Ta) { Sa = null; }
return Sa ? m(Sa.nome) : Qa;
},
mepComprimento: function (Pa) { return e(u(Pa).comprimento) ? u(Pa).comprimento : null; },
mepComprimentoH: function (Pa) { return e(u(Pa).comprimentoH) ? u(Pa).comprimentoH : null; },
mepDesnivel: function (Pa) { return e(u(Pa).desnivel) ? u(Pa).desnivel : null; },
mepInclinacao: function (Pa) { return e(u(Pa).inclinacao) ? u(Pa).inclinacao : null; },
mepElevIni: function (Pa) { return e(u(Pa).elevIni) ? f(u(Pa).elevIni) : null; },
mepElevFim: function (Pa) { return e(u(Pa).elevFim) ? f(u(Pa).elevFim) : null; },
mepDn: function (Pa) { return e(u(Pa).dn) ? u(Pa).dn : null; },
mepTamanho: function (Pa) { return u(Pa).tamanho != null ? m(u(Pa).tamanho) : null; },
mepLargura: function (Pa) { return e(u(Pa).largura) ? u(Pa).largura : null; },
mepAltura: function (Pa) { return e(u(Pa).altura) ? u(Pa).altura : null; },
mepAngulo: function (Pa) { return e(u(Pa).angulo) ? u(Pa).angulo : null; },
mepFaceAFace: function (Pa) { return e(u(Pa).faceAFace) ? u(Pa).faceAFace : null; },
mepSistema: function (Pa) { return m(u(Pa).sistemaNome) || null; },
mepAbrev: function (Pa) { return m(u(Pa).sistemaAbrev) || null; },
mepNomeSistema: function (Pa) { return m(u(Pa).nomeSistema) || null; },
mepCodigoSistema: function (Pa) { return m(u(Pa).codigoSistema) || null; },
mepMaterial: function (Pa) { return m(u(Pa).material) || null; },
mepSegmento: function (Pa) { return m(u(Pa).segmento) || null; },
mepAplicacao: function (Pa) { return m(u(Pa).aplicacao) || null; },
mepTipoConexao: function (Pa) { return m(u(Pa).tipoConexao) || null; },
mepVariante: function (Pa) { return m(u(Pa).variante) || null; },
mepTrechos: function (Pa) { return m(u(Pa).ramos || u(Pa).trechos) || null; },
mepCodigo: function (Pa) { var Qa = u(Pa); return Qa.codigo ? m(Qa.codigo) : (Qa.situacao === "pendente" ? "pendente" : null); },
mepTipoSistema: function (Pa) { return m(u(Pa).sistemaNome) || null; },
mepCodigoFam: function (Pa) {
var Qa = b("BimInst", "./biminst.js"); if (!Qa || !Qa.familiaMep || !Pa.av) return null;
var Ra = Qa.familiaMep(Pa.av, Pa.el); if (!Ra) return null;
var Sa = Qa.sinapiDe(Ra); return Sa.status === "ok" ? Sa.codigo : "pendente";
},
mepItemFam: function (Pa) {
var Qa = b("BimInst", "./biminst.js"); if (!Qa || !Qa.familiaMep || !Pa.av) return null;
var Ra = Qa.familiaMep(Pa.av, Pa.el); return Ra ? Qa.rotuloItem(Ra) : null;
},
marca: function (Pa) { var Qa = u(Pa); return Qa.marca && !Pa.marcaDaPlanta ? m(Qa.marca) : (Pa.marcaAuto || null); },
marcaTipo: function (Pa) { var Qa = Pa.tipo && Pa.tipo.valores; return Qa && Qa.marcaTipo ? m(Qa.marcaTipo) : (Pa.marcaTipoAuto || null); },
tipoNome: function (Pa) { return Pa.tipoNome || null; },
tipoId: function (Pa) { return Pa.tipoId || null; },
categoriaNome: function (Pa) { return Pa.reg ? Pa.reg.nome : null; },
familiaNome: function (Pa) { return Pa.familiaNome || null; },
familiaETipo: function (Pa) { return (Pa.familiaNome || "") + ": " + (Pa.tipoNome || ""); },
ifcEntidade: function (Pa) { return Pa.reg ? Pa.reg.ifc : null; },
ifcExporta: function () { return "Por tipo"; },
ifcGuid: function (Pa) { return Pa.ifcGuid || null; },
hospedeiro: function (Pa) { var Qa = u(Pa); return Qa.host && Qa.host.id != null ? String(Qa.host.id) : null; },
nivelNome: z,
paredeComprimento: function (Pa) { return h(Pa, d(u(Pa).comprimento, 0)); },
paredeComprimentoLiq: function (Pa) { return v(Pa).comprimento != null ? v(Pa).comprimento : null; },
paredeArea: function (Pa) { return v(Pa).area != null ? v(Pa).area : null; },
paredeVolume: function (Pa) { return v(Pa).volume != null ? v(Pa).volume : null; },
paredeAreaFora: function (Pa) { return v(Pa).areaFora != null ? h(Pa, v(Pa).areaFora + (Pa.virada ? Pa.virada.fora : 0)) : null; },
paredeAreaDentro: function (Pa) { return v(Pa).areaDentro != null ? h(Pa, v(Pa).areaDentro + (Pa.virada ? Pa.virada.dentro : 0)) : null; },
paredeLinhaLoc: function (Pa) { var Qa = u(Pa).linhaLoc, Ra = Pa.linhasLoc || []; for (var Sa = 0; Sa < Ra.length; Sa++) if (Ra[Sa].v === (Qa || 0)) return Ra[Sa].nome; return "Linha central da parede"; },
paredeWfEspac: function (Pa) { var Qa = Pa.tipo && Pa.tipo.valores, Ra = u(Pa).tipoParede && u(Pa).tipoParede.wf; if (Qa && Qa.wfEspac != null && Qa.wfEspac !== "") return m(Qa.wfEspac); return Ra ? String(Ra.espac) : null; },
paredeWfPregoBorda: function (Pa) { var Qa = Pa.tipo && Pa.tipo.valores, Ra = u(Pa).tipoParede && u(Pa).tipoParede.wf; if (Qa && Qa.wfPregoBorda != null && Qa.wfPregoBorda !== "") return m(Qa.wfPregoBorda); return Ra ? String(Ra.espOsbBorda != null ? Ra.espOsbBorda : 150) : null; },
paredeWfOsb: function (Pa) { var Qa = Pa.tipo && Pa.tipo.valores, Ra = u(Pa).tipoParede && u(Pa).tipoParede.wf; if (Qa && Qa.wfOsbE != null && Qa.wfOsbE !== "") return m(Qa.wfOsbE); return Ra ? String(Ra.osbE).replace(".", ",") : null; },
paredeWfCanto: function (Pa) { var Qa = Pa.tipo && Pa.tipo.valores, Ra = u(Pa).tipoParede && u(Pa).tipoParede.wf, Sa = Qa && Qa.wfCanto ? Qa.wfCanto : (Ra ? Ra.canto : null); return Sa ? (Sa === "bloco" ? "Bloco" : "3 montantes") : null; },
paredeVirarExt: function (Pa) { var Qa = Pa.tipo && Pa.tipo.valores, Ra = u(Pa).virar; if (Qa && Qa.virarExtremidades) return m(Qa.virarExtremidades); return Ra && Ra.ext ? (Ra.ext === "fora" ? "Exterior" : "Interior") : "Nenhum"; },
paredeVirarIns: function (Pa) { var Qa = Pa.tipo && Pa.tipo.valores, Ra = u(Pa).virar; if (Qa && Qa.virarInsercoes) return m(Qa.virarInsercoes); return Ra && Ra.ins ? ({ fora: "Exterior", dentro: "Interior", ambos: "Ambos" })[Ra.ins] || "Não virar" : "Não virar"; },
paredeAreaVirada: function (Pa) { var Qa = Pa.virada; return Qa && (Qa.fora + Qa.dentro) > 0 ? h(Pa, Qa.fora + Qa.dentro) : null; },
uniaoGeo: function (Pa) {
var Qa = l(u(Pa).uniaoGeo), Ra = l(u(Pa).avisosUniao);
if (!Qa.length && !Ra.length) return null;
return Qa.map(function (Sa) { return (Sa.corta ? "corta " : "cortada por ") + m(Sa.com) + " (" + String(f(Sa.volume)).replace(".", ",") + " m³)"; }).concat(Ra).join("; ");
},
areaPintada: function (Pa) { return j(Pa, false); },
pinturaTexto: function (Pa) { return k(Pa, false); },
areaRevestida: function (Pa) { return j(Pa, true); },
revestTexto: function (Pa) { return k(Pa, true); },
paredeAreaVaos: function (Pa) { return h(Pa, d(Pa.areaVaos, 0)); },
grauteAtivo: function (Pa) { return !!(u(Pa).graute && u(Pa).graute.ativo); },
grauteFamilia: function (Pa) { return w(Pa) ? x(Pa).familia : null; },
grauteEspacamento: function (Pa) { return w(Pa) ? x(Pa).espacamento : null; },
grauteBitola: function (Pa) { var Qa = d(x(Pa).bitola, 0); return w(Pa) && Qa > 0 ? Qa.toFixed(1).replace(".", ",") + " mm" : null; },
grauteBarras: function (Pa) { return w(Pa) ? x(Pa).barras : null; },
grauteFgk: function (Pa) { var Qa = x(Pa).fgk; return w(Pa) && Qa != null ? Qa + " MPa" : null; },
grauteTranspasse: function (Pa) { var Qa = x(Pa).transpasse; return w(Pa) && Qa != null ? Qa : null; },
grauteAreaFuro: function (Pa) { var Qa = x(Pa).areaFuro; return w(Pa) && Qa != null ? Qa : null; },
grautePontos: function (Pa) { return Pa.graute ? Pa.graute.n : null; },
grauteVolume: function (Pa) { return Pa.graute ? h(Pa, Pa.graute.volumeExato || 0) : null; },
grauteAcoComprimento: function (Pa) { return Pa.graute ? h(Pa, Pa.graute.acoComprimentoExato || 0) : null; },
grauteAcoPeso: function (Pa) { return Pa.graute ? h(Pa, Pa.graute.acoKgExato || 0) : null; },
grauteConferir: function (Pa) {
if (!Pa.graute) return null;
var Qa = x(Pa).origem || {}, Ra = [];
["espacamento", "transpasse", "areaFuro"].forEach(function (Sa) { if (Qa[Sa] && Qa[Sa] !== "projeto") Ra.push(Sa === "espacamento" ? "espaçamento (padrão)" : Sa === "transpasse" ? "transpasse (" + Qa[Sa] + ")" : "área do furo (" + Qa[Sa] + ")"); });
return (Ra.length ? "Conferir na NBR 16868-1 e no projeto: " + Ra.join("; ") : "Valores informados pelo projeto") + (Pa.graute.avisos && Pa.graute.avisos.length ? ". " + Pa.graute.avisos.join("; ") : "");
},
paredeAreaBruta: function (Pa) { return v(Pa).areaBruta != null ? v(Pa).areaBruta : null; },
paredeAreaForma: function (Pa) { return v(Pa).areaForma != null ? v(Pa).areaForma : null; },
paredeDeslocBase: function (Pa) { return I(Pa, E(Pa)); },
paredeRestricaoSuperior: function (Pa) { return Pa.nivelSup ? m(Pa.nivelSup.nome) : "Não conectada"; },
paredeDeslocSuperior: function (Pa) { var Qa = u(Pa); return e(Qa.deslocSuperior) ? Qa.deslocSuperior : 0; },
paredeTopoAnexado: function (Pa) { return !!u(Pa).anexarTopo; },
pecaDelimita: function (Pa) { return u(Pa).delimitaAmbiente !== false; },
falso: function () { return false; },
verdadeiro: function () { return true; },
paredeLargura: function (Pa) { return f(d(u(Pa).espessura, 0)); },
paredeEstrutura: function (Pa) {
var Qa = u(Pa).tipoParede;
if (!Qa || !l(Qa.camadas).length) return "Núcleo " + O(d(u(Pa).espessura, 0)) + " mm";
return l(Qa.camadas).map(function (Ra) { return m(Ra.rotulo) + " " + O(d(Ra.e, 0)) + " mm"; }).join(" + ");
},
paredeMaterialNucleo: function (Pa) {
var Qa = u(Pa).tipoParede, Ra = Qa && l(Qa.camadas).filter(function (Sa) { return Sa.face === "nucleo"; })[0];
return Ra && Ra.material ? m(Ra.material) : "<Por categoria>";
},
paredeCamadas: function (Pa) {
return l(Pa.camadas).map(function (Qa) { return m(Qa.rotulo) + " (" + Qa.face + "): " + String(f(Qa.area)).replace(".", ",") + " m²"; }).join("; ") || null;
},
lajeArea: function (Pa) { return v(Pa).area != null ? v(Pa).area : null; },
lajeVolume: function (Pa) { return v(Pa).volume != null ? v(Pa).volume : null; },
lajePerimetro: function (Pa) { return v(Pa).comprimento != null ? v(Pa).comprimento : null; },
lajeEspessura: function (Pa) { return f(d(u(Pa).altura, 0)); },
lajeTopo: function (Pa) { return f(H(Pa)); },
lajeFundo: function (Pa) { return f(H(Pa) - d(u(Pa).altura, 0)); },
lajeDeslocNivel: function (Pa) { return I(Pa, H(Pa)); },
lajeTipoPiso: function (Pa) { var Qa = u(Pa).tipoPiso; return Qa === "contrapiso" ? "Contrapiso sobre solo" : Qa === "radier" ? "Radier" : Qa === "laje" ? "Laje estrutural" : "Automático"; },
lajeEstrutura: function (Pa) { return "Laje maciça " + O(d(u(Pa).altura, 0)) + " mm"; },
lajeAreaFuros: function (Pa) { var Qa = u(Pa), Ra = !Pa.regua && Qa._exato; return Qa.areaFuros != null ? (Ra && e(Ra.areaFuros) ? Ra.areaFuros : h(Pa, d(Qa.areaFuros, 0))) : 0; },
lajeAreaForma: function (Pa) { return v(Pa).areaForma != null ? v(Pa).areaForma : null; },
concretoArmado: function () { return "Concreto armado"; },
forroArea: function (Pa) { return v(Pa).area != null ? v(Pa).area : null; },
forroAreaBruta: function (Pa) { return v(Pa).areaBruta != null ? v(Pa).areaBruta : null; },
forroPerimetro: function (Pa) { return v(Pa).comprimento != null ? v(Pa).comprimento : null; },
forroVolume: function (Pa) { return v(Pa).volume != null ? v(Pa).volume : null; },
forroAreaFuros: function (Pa) { return e(u(Pa).areaFuros) ? u(Pa).areaFuros : null; },
forroDeslocNivel: function (Pa) { return e(u(Pa).deslocNivelEf) ? u(Pa).deslocNivelEf : null; },
forroCota: function (Pa) { return e(u(Pa).cota) ? f(u(Pa).cota) : null; },
forroInclinacao: function (Pa) { return e(u(Pa).inclinacao) ? u(Pa).inclinacao : 0; },
forroDirInclinacao: function (Pa) { return e(u(Pa).dirInclinacao) ? u(Pa).dirInclinacao : 0; },
forroModo: function (Pa) { return u(Pa).modo === "automatico" ? "Automático (pelas paredes)" : "Desenhado (contorno)"; },
forroEspessura: function (Pa) { var Qa = u(Pa).tipoForro; return Qa && e(Qa.espessura) ? Qa.espessura : null; },
rodapeAltura: function (Pa) { return e(u(Pa).altura) ? u(Pa).altura : null; },
rodapeEspessura: function (Pa) { return e(u(Pa).espessura) ? u(Pa).espessura : null; },
rodapeEmbutido: function (Pa) { return !!u(Pa).embutido; },
rodapeFace: function (Pa) { var Qa = u(Pa).conjuntoFace; return Qa === "ambas" ? "Ambas" : (Qa === "fora" ? "Fora" : "Dentro"); },
rodapeMaterial: function (Pa) { var Qa = u(Pa); return Qa.conjuntoMaterial && Qa.conjuntoMaterial !== "piso" ? m(Qa.conjuntoMaterial) : "Igual ao piso"; },
rodapeMaterialEfetivo: function (Pa) { var Qa = m(u(Pa).material); return Qa || "<Sem piso nomeado: neutro>"; },
rodapeArea: function (Pa) { return v(Pa).area != null ? v(Pa).area : null; },
rodapeVolume: function (Pa) { return v(Pa).volume != null ? v(Pa).volume : null; },
rodapeComprimento: function (Pa) { return e(u(Pa).comprimento) ? u(Pa).comprimento : null; },
rodapeFaceDaParede: function (Pa) { return u(Pa).face === "fora" ? "Fora" : "Dentro"; },
rodapeParede: function (Pa) { return m(u(Pa).paredeId); },
rodapeAmbiente: function (Pa) { return u(Pa).ambienteId != null ? m(u(Pa).ambienteId) : "—"; },
forroEstrutura: function (Pa) {
var Qa = u(Pa).tipoForro;
return Qa ? l(Qa.camadas).map(function (Ra) { return m(Ra.rotulo) + " " + O(d(Ra.e, 0)) + " mm"; }).join(" + ") : null;
},
forroMaterial: function (Pa) { var Qa = u(Pa).tipoForro, Ra = Qa && l(Qa.camadas)[0]; return Ra && Ra.material ? m(Ra.material) : "<Por categoria>"; },
teDesloc: function (Pa) { return e(u(Pa).deslocBaseEf) ? u(Pa).deslocBaseEf : 0; },
teBeiral: function (Pa) { return u(Pa).modo === "extrusao" ? null : (e(u(Pa).beiralEf) ? u(Pa).beiralEf : d(u(Pa).beiral, 0)); },
teModo: function (Pa) { return u(Pa).modo === "extrusao" ? "Por extrusão" : "Por perímetro"; },
teCorte: function () { return "Corte em prumo"; },
teInclinacao: function (Pa) { return u(Pa).modo === "extrusao" ? null : d(u(Pa).inclinacao, 30); },
teInclinacoes: function (Pa) {
var Qa = u(Pa); if (Qa.modo === "extrusao") return null;
return l(Qa.contorno).map(function (Ra) { return Ra && Ra.d === false ? "-" : String(e(Number(Ra && Ra.i)) && Ra.i !== null ? Number(Ra.i) : d(Qa.inclinacao, 30)).replace(".", ","); }).join(";") || null;
},
teArea: function (Pa) { return v(Pa).area != null ? v(Pa).area : null; },
teProjecao: function (Pa) { return v(Pa).areaProjecao != null ? v(Pa).areaProjecao : null; },
teVolume: function (Pa) { return v(Pa).volume != null ? v(Pa).volume : null; },
teAcoKgConj: function (Pa) { return u(Pa).conjunto && v(Pa).acoKg != null ? v(Pa).acoKg : null; },
teContraventoKg: function (Pa) { return u(Pa).conjunto && v(Pa).contraventoKg != null ? v(Pa).contraventoKg : null; },
teCalcoKg: function (Pa) { return u(Pa).conjunto && v(Pa).calcoKg != null ? v(Pa).calcoKg : null; },
teContrarrufoM: function (Pa) { return u(Pa).conjunto && v(Pa).contrarrufoM != null ? v(Pa).contrarrufoM : null; },
teCumeeira: function (Pa) { return v(Pa).comprimento != null ? v(Pa).comprimento : null; },
teEspigao: function (Pa) { return v(Pa).espigao != null ? v(Pa).espigao : null; },
teRincao: function (Pa) { return v(Pa).rincao != null ? v(Pa).rincao : null; },
teBeiralComp: function (Pa) { return v(Pa).beiral != null ? v(Pa).beiral : null; },
teEmpena: function (Pa) { return v(Pa).empena != null ? v(Pa).empena : null; },
teAguas: function (Pa) { return e(u(Pa).nAguas) ? u(Pa).nAguas : null; },
teCotaCumeeira: function (Pa) { return e(u(Pa).cotaCumeeira) ? u(Pa).cotaCumeeira : null; },
teCotaApoio: function (Pa) { return e(u(Pa).cotaApoio) ? u(Pa).cotaApoio : null; },
teUnir: function (Pa) { return u(Pa).unir != null ? m(u(Pa).unir) : null; },
teSeguir: function (Pa) { var Qa = u(Pa); if (Qa.modo === "extrusao") return null; return l(Qa.contorno).some(function (Ra) { return Ra && Ra.pr != null && Ra.pr !== ""; }) ? "Sim" : "Não"; },
pcSeguir: function (Pa) { var Qa = u(Pa); if (Qa.modo === "automatico" || l(Qa.contorno).length < 3 || l(Qa.contorno).some(function (Ra) { return Ra && Ra.m; })) return null; return l(Qa.contorno).some(function (Ra) { return Ra && Ra.pr != null && Ra.pr !== ""; }) ? "Sim" : "Não"; },
pcSeguirN: function (Pa) { var Qa = u(Pa); if (Qa.modo === "automatico" || l(Qa.contorno).length < 3 || l(Qa.contorno).some(function (Sa) { return Sa && Sa.m; })) return null; var Ra = l(Qa.contorno).filter(function (Sa) { return Sa && Sa.pr != null && Sa.pr !== ""; }).length; return Ra + " de " + l(Qa.contorno).length + " arestas seguem paredes"; },
imaSeguir: function (Pa) { var Qa = c(); var Ra = u(Pa); if (!Qa || !Qa.tipoDe || !Qa.tipoDe(Ra)) return null; return Qa.temIma(Ra) ? "Sim" : "Não"; },
imaSeguirN: function (Pa) { var Qa = c(); var Ra = u(Pa); if (!Qa || !Qa.tipoDe || !Qa.tipoDe(Ra)) return null; var Sa = Qa.resumo(Ra); return Sa.ligadas + " de " + Sa.total + (Qa.tipoDe(Ra) === "pilar" ? " paredes do canto" : " pontas") + " seguem paredes"; },
teSeguirN: function (Pa) { var Qa = u(Pa); if (Qa.modo === "extrusao") return null; var Ra = l(Qa.contorno).filter(function (Sa) { return Sa && Sa.pr != null && Sa.pr !== ""; }).length; return Ra + " de " + l(Qa.contorno).length + " arestas seguem paredes"; },
teModelo: function (Pa) { var Qa = u(Pa).pacote; return Qa && Qa.rotulo ? m(Qa.rotulo) : (u(Pa).modelo ? m(u(Pa).modelo) : "sem estrutura (só o telhado)"); },
teAvisosModelo: function (Pa) { var Qa = u(Pa).pacote; return Qa && l(Qa.avisos).length ? l(Qa.avisos).join(" | ") : null; },
teAreaRemovida: function (Pa) { return e(u(Pa).areaRemovidaUniao) ? u(Pa).areaRemovidaUniao : null; },
teEspessura: function (Pa) { var Qa = u(Pa).tipoTelhado; return Qa && e(Qa.espessura) ? Qa.espessura : null; },
teEstrutura: function (Pa) { var Qa = u(Pa).tipoTelhado; return Qa ? l(Qa.camadas).map(function (Ra) { return m(Ra.rotulo) + " " + O(d(Ra.e, 0)) + " mm"; }).join(" + ") : null; },
teMaterial: function (Pa) { var Qa = u(Pa).tipoTelhado, Ra = Qa && l(Qa.camadas)[0]; return Ra && Ra.material ? m(Ra.material) : "<Por categoria>"; },
plMaterial: function (Pa) { var Qa = u(Pa), Ra = l(Qa.camadas).filter(function (Sa) { return Sa && Sa.face === "nucleo"; })[0] || l(Qa.camadas)[0]; return Ra && Ra.material ? m(Ra.material) : (Qa.herdar ? "Da parede de baixo" : "Alvenaria"); },
plEspessura: function (Pa) { return u(Pa).espessuraEf != null ? u(Pa).espessuraEf : null; },
plAltura: function (Pa) { var Qa = u(Pa); return e(Qa.topo) && e(Qa.base) ? Qa.topo - Qa.base : null; },
plBase: function (Pa) { return u(Pa).base != null ? u(Pa).base : null; },
plTopo: function (Pa) { return u(Pa).topo != null ? u(Pa).topo : null; },
plComprimento: function (Pa) { return u(Pa).comprimento != null ? u(Pa).comprimento : null; },
plArea: function (Pa) { return u(Pa).area != null ? u(Pa).area : null; },
plVolume: function (Pa) { return u(Pa).volume != null ? u(Pa).volume : null; },
plTelhado: function (Pa) { return u(Pa).telhado != null ? m(u(Pa).telhado) : null; },
boTipo: function (Pa) { var Qa = { calha: "Calha", rufo: "Rufo", testeira: "Testeira", intradorso: "Intradorso (forro do beiral)" }; return Qa[u(Pa).tipoBorda] || null; },
boTelhado: function (Pa) { return u(Pa).telhado != null ? m(u(Pa).telhado) : null; },
boArestas: function (Pa) { return l(u(Pa).arestas).map(function (Qa) { return String(Number(Qa) + 1); }).join(", ") || null; },
boComprimento: function (Pa) { return v(Pa).comprimento != null ? v(Pa).comprimento : null; },
boArea: function (Pa) { return v(Pa).area != null ? v(Pa).area : null; },
boLargura: function (Pa) { return e(u(Pa).larguraEf) ? u(Pa).larguraEf : null; },
boAltura: function (Pa) { return e(u(Pa).alturaEf) ? u(Pa).alturaEf : null; },
fuTipo: function (Pa) { return u(Pa).rotuloTipo || null; },
fuDesloc: function (Pa) { return d(u(Pa).deslocTopo, 0); },
fuTopo: function (Pa) { return e(u(Pa).cotaTopo) ? u(Pa).cotaTopo : null; },
fuFundo: function (Pa) { return e(u(Pa).cotaFundo) ? u(Pa).cotaFundo : null; },
fuLargura: function (Pa) { return e(Number(u(Pa).largura)) ? Number(u(Pa).largura) : null; },
fuComprimento: function (Pa) { return e(Number(u(Pa).comprimento)) ? Number(u(Pa).comprimento) : null; },
fuAltura: function (Pa) { return e(Number(u(Pa).altura)) ? Number(u(Pa).altura) : null; },
fuAlturaBase: function (Pa) { return u(Pa).chanfrada ? u(Pa).alturaBaseEf : null; },
fuLarguraTopo: function (Pa) { return u(Pa).chanfrada ? u(Pa).larguraTopoEf : null; },
fuComprimentoTopo: function (Pa) { return u(Pa).chanfrada ? u(Pa).comprimentoTopoEf : null; },
fuNEstacas: function (Pa) { return e(u(Pa).nEstacasEf) ? u(Pa).nEstacasEf : null; },
fuDiametro: function (Pa) { return e(u(Pa).diametroEf) ? u(Pa).diametroEf : null; },
fuCompEstaca: function (Pa) { return e(u(Pa).comprimentoEstacaEf) ? u(Pa).comprimentoEstacaEf : null; },
fuEspacamento: function (Pa) { return e(u(Pa).espacamentoEf) ? u(Pa).espacamentoEf : null; },
fuVolume: function (Pa) { return v(Pa).volume != null ? v(Pa).volume : null; },
fuForma: function (Pa) { return v(Pa).areaForma != null ? v(Pa).areaForma : null; },
fuAreaBase: function (Pa) { return v(Pa).area != null ? v(Pa).area : null; },
fuComprimentoPeca: function (Pa) { return v(Pa).comprimento != null && v(Pa).comprimento > 0 ? v(Pa).comprimento : null; },
fuEscavacao: function (Pa) { return v(Pa).escavacao != null ? v(Pa).escavacao : null; },
fuReaterro: function (Pa) { return v(Pa).reaterro != null ? v(Pa).reaterro : null; },
fuLastro: function (Pa) { return v(Pa).lastro != null ? v(Pa).lastro : null; },
fuLastroArea: function (Pa) { return v(Pa).lastroArea != null ? v(Pa).lastroArea : null; },
fuAco: function (Pa) { return v(Pa).aco != null ? v(Pa).aco : null; },
fuEstacas: function (Pa) { return v(Pa).estacas != null ? v(Pa).estacas : (u(Pa).tipoFundacao === "estaca" && v(Pa).comprimento != null ? v(Pa).comprimento : null); },
fuVolEstacas: function (Pa) { return v(Pa).volumeEstacas != null ? v(Pa).volumeEstacas : null; },
fuAcoEstacas: function (Pa) { return v(Pa).acoEstacas != null ? v(Pa).acoEstacas : null; },
fuProfEsc: function (Pa) { return e(u(Pa).profundidadeEscavacao) ? u(Pa).profundidadeEscavacao : null; },
fuTaxa: function (Pa) { return e(Number(u(Pa).taxaAco)) && u(Pa).taxaAco !== null ? Number(u(Pa).taxaAco) : null; },
fuTaxaEstaca: function (Pa) { return e(Number(u(Pa).taxaAcoEstaca)) && u(Pa).taxaAcoEstaca !== null ? Number(u(Pa).taxaAcoEstaca) : null; },
fuLastroEsp: function (Pa) { return e(u(Pa).lastroEf) ? u(Pa).lastroEf : null; },
fuFolga: function (Pa) { return e(u(Pa).folgaEf) ? u(Pa).folgaEf : 0; },
fuTerreno: function (Pa) { return d(u(Pa).terreno, 0); },
fuMaterial: function () { return "Concreto armado"; },
materialRotulo: function (Pa) { var Qa = Pa.materiais || {}, Ra = u(Pa).material || "concreto"; return Qa[Ra] ? Qa[Ra].rotulo : Ra; },
pilarComprimento: function (Pa) { return v(Pa).comprimento != null ? v(Pa).comprimento : null; },
pecaVolume: function (Pa) { return v(Pa).volume != null ? v(Pa).volume : null; },
pilarDeslocBase: function (Pa) { return I(Pa, F(Pa)); },
pilarNivelSup: function (Pa) { return Pa.nivelSup ? m(Pa.nivelSup.nome) : null; },
pilarDeslocSup: function (Pa) {
if (!Pa.nivelSup) return null;
var Qa = u(Pa); return e(Qa.deslocSuperior) ? Qa.deslocSuperior : f(F(Pa) + d(Qa.altura, 0) - d(Pa.nivelSup.elevacao, 0));
},
acoPeso: function (Pa) {
if (!A(Pa)) { var Qa = B(Pa); return Qa && Qa.pesoNominalKg != null ? h(Pa, Qa.pesoNominalKg) : null; }
var Ra = C(Pa, "A") != null ? C(Pa, "A") * 1e-6 : d(u(Pa).secaoArea, 0), Sa = Pa.materiais && Pa.materiais.aco ? d(Pa.materiais.aco.rho, 7850) : 7850;
var Ta = u(Pa).tipo === "pilar" ? d(u(Pa).comprimentoPilar, 0) : d(u(Pa).comprimentoViga, 0);
return h(Pa, Ra * Ta * Sa);
},
acoPesoExato: function (Pa) { if (A(Pa)) return v(Pa).massa != null ? v(Pa).massa : null; var Qa = B(Pa); return Qa && Qa.pesoKg != null ? Qa.pesoKg : null; },
acoAreaPintura: function (Pa) { if (A(Pa)) return v(Pa).areaForma != null ? v(Pa).areaForma : null; var Qa = B(Pa); return Qa && Qa.areaPintura != null ? Qa.areaPintura : null; },
cfPeso: function (Pa) { var Qa = B(Pa); return Qa && Qa.pesoKg != null ? h(Pa, Qa.pesoKg) : null; },
cfPesoKN: function (Pa) { var Qa = B(Pa); return Qa && Qa.pesoKN != null ? Qa.pesoKN : null; },
cfPesoT: function (Pa) { var Qa = B(Pa); return Qa && Qa.pesoT != null ? Qa.pesoT : null; },
cfGama: function (Pa) { var Qa = B(Pa); return Qa ? Qa.gama.kNm3 : null; },
cfGamaFonte: function (Pa) { var Qa = B(Pa); return Qa ? Qa.gama.origem + " — " + Qa.gama.ref : null; },
cfGamaTipo: function (Pa) { var Qa = B(Pa), Ra = Pa.tipo && Pa.tipo.valores; return Qa && Ra && e(Number(Ra.pesoEsp)) && Number(Ra.pesoEsp) > 0 ? Number(Ra.pesoEsp) : null; },
cfAreaPintura: function (Pa) { var Qa = B(Pa); return Qa && Qa.areaPintura != null ? Qa.areaPintura : null; },
cfBasePintura: function (Pa) { var Qa = B(Pa); return Qa ? Qa.basePintura : null; },
cfAcoKg: function (Pa) { var Qa = B(Pa); return Qa && Qa.aco ? Qa.aco.kg : null; },
cfAcoOrigem: function (Pa) { var Qa = B(Pa); return Qa && Qa.aco ? Qa.aco.texto : null; },
cfTaxa: function (Pa) { var Qa = B(Pa); return Qa && Qa.aco ? Qa.aco.taxa : null; },
cfPesoTotal: function (Pa) { var Qa = B(Pa); return Qa && Qa.totalKg != null ? Qa.totalKg : null; },
concretoAreaForma: function (Pa) { return !A(Pa) && u(Pa).material !== "madeira" && v(Pa).areaForma != null ? v(Pa).areaForma : null; },
madeiraAreaSuperficie: function (Pa) { return u(Pa).material === "madeira" && v(Pa).areaForma != null ? v(Pa).areaForma : null; },
secaoForma: function (Pa) { var Qa = Pa.perfis || {}, Ra = u(Pa).perfil && u(Pa).perfil.forma; return Ra && Qa[Ra] ? Qa[Ra].rotulo : null; },
secaoAltura: function (Pa) { return Pa.sec && Pa.sec.ok ? g(Pa.sec.alt) : null; },
secaoLargura: function (Pa) { return Pa.sec && Pa.sec.ok ? g(Pa.sec.larg) : null; },
secaoAlma: function (Pa) { return D(Pa, "tw"); },
secaoMesa: function (Pa) { return D(Pa, "tf"); },
secaoRaio: function (Pa) { return D(Pa, "r"); },
secaoArea: function (Pa) { var Qa = C(Pa, "A"); if (Qa != null) return f(Qa / 100); return Pa.sec && Pa.sec.ok ? f(Pa.sec.area * 1e4) : null; },
secaoPerimetro: function (Pa) { var Qa = C(Pa, "per"); if (Qa != null) return Qa; return Pa.sec && Pa.sec.ok ? f(Pa.sec.perimetro) : null; },
secaoPesoNominal: function (Pa) { return C(Pa, "massa"); },
secaoIx: function (Pa) { var Qa = C(Pa, "Ix"); return Qa != null ? f(Qa / 1e4) : null; },
secaoIy: function (Pa) { var Qa = C(Pa, "Iy"); return Qa != null ? f(Qa / 1e4) : null; },
secaoWx: function (Pa) { var Qa = C(Pa, "Wx"); return Qa != null ? f(Qa / 1e3) : null; },
secaoWy: function (Pa) { var Qa = C(Pa, "Wy"); return Qa != null ? f(Qa / 1e3) : null; },
secaoZx: function (Pa) { var Qa = C(Pa, "Zx"); return Qa != null ? f(Qa / 1e3) : null; },
secaoZy: function (Pa) { var Qa = C(Pa, "Zy"); return Qa != null ? f(Qa / 1e3) : null; },
secaoJ: function (Pa) { var Qa = C(Pa, "J"); return Qa != null ? f(Qa / 1e4) : null; },
secaoCw: function (Pa) { var Qa = C(Pa, "Cw"); return Qa != null ? f(Qa / 1e6) : null; },
secaoCentroH: function (Pa) {
var Qa = u(Pa).perfil && u(Pa).perfil.forma; if (!(Pa.sec && Pa.sec.ok)) return null;
if (Qa === "U") { var Ra = C(Pa, "xc"); return Ra != null ? g(Ra / 1000) : null; }
return Qa === "L" ? null : g(Pa.sec.larg / 2);
},
secaoCentroV: function (Pa) { var Qa = u(Pa).perfil && u(Pa).perfil.forma; return Pa.sec && Pa.sec.ok && Qa !== "L" ? g(Pa.sec.alt / 2) : null; },
secaoChave: function (Pa) { var Qa = u(Pa).perfil; return Qa && Qa.cat ? m(Qa.cat) : null; },
vigaCorte: function (Pa) { return v(Pa).comprimento != null ? v(Pa).comprimento : null; },
vigaSistema: function (Pa) { return f(d(u(Pa).comprimento, 0)); },
vigaTopo: function (Pa) { return f(G(Pa)); },
vigaFundo: function (Pa) { return f(G(Pa) - d(u(Pa).altura, 0)); },
vigaDeslocNivel: function (Pa) { return I(Pa, G(Pa)); },
vigaElevNivel: function (Pa) { return Pa.nivel ? f(y(Pa)) : null; },
vigaPlano: function (Pa) { return Pa.nivel ? "Nível : " + m(Pa.nivel.nome) : null; },
vigaJustZ: function () { return "Topo"; },
escadaDesnivel: function (Pa) { return e(Number(K(Pa).desnivel)) ? Number(K(Pa).desnivel) : null; },
escadaDeslocBase: function (Pa) { return I(Pa, d(K(Pa).base, 0)); },
escadaNivelSup: function (Pa) { return Pa.nivelSup ? m(Pa.nivelSup.nome) : null; },
escadaNDesejado: function (Pa) { var Qa = K(Pa).n; return e(Number(Qa)) && Qa != null ? Math.round(Number(Qa)) : (e(J(Pa).n) ? J(Pa).n : null); },
escadaN: function (Pa) { return e(J(Pa).n) ? J(Pa).n : null; },
escadaE: function (Pa) { return e(J(Pa).e) ? g(J(Pa).e) : null; },
escadaP: function (Pa) { return e(J(Pa).p) ? g(J(Pa).p) : null; },
escadaEmax: function (Pa) { return e(J(Pa).emax) ? J(Pa).emax : null; },
escadaPmin: function (Pa) { return e(J(Pa).pmin) ? J(Pa).pmin : null; },
escadaLarguraMin: function (Pa) { return e(J(Pa).larguraMin) ? J(Pa).larguraMin : null; },
escadaRegra: function () { return "Espelho e piso pelo tipo (Blondel 63 a 64 cm é aviso)"; },
escadaTrecho: function () { return "Lance monolítico (laje dentada)"; },
escadaPatamarTipo: function () { return "Patamar de laje maciça"; },
escadaVolume: function (Pa) { return v(Pa).volume != null ? v(Pa).volume : null; },
escadaAreaPiso: function (Pa) { return v(Pa).area != null ? v(Pa).area : null; },
escadaAreaEspelho: function (Pa) { return v(Pa).areaEspelho != null ? v(Pa).areaEspelho : null; },
escadaAreaForma: function (Pa) { return v(Pa).areaForma != null ? v(Pa).areaForma : null; },
escadaPercurso: function (Pa) { return v(Pa).comprimento != null ? v(Pa).comprimento : null; },
escadaPisos: function (Pa) { return v(Pa).pisos != null ? v(Pa).pisos : null; },
escadaLargura: function (Pa) { return e(Number(K(Pa).largura)) ? Number(K(Pa).largura) : null; },
lanceLargura: function (Pa) { return Pa.sub ? d(Pa.sub.largura, 0) : null; },
lanceK: function (Pa) { return Pa.sub ? Pa.sub.k : null; },
lancePisos: function (Pa) { return Pa.sub ? Math.max(0, Pa.sub.k - 1) : null; },
lanceBaseRel: function (Pa) { return Pa.sub ? g(d(Pa.sub.y, 0) - d(K(Pa).base, 0)) : null; },
lanceTopoRel: function (Pa) { return Pa.sub ? g(d(Pa.sub.y, 0) - d(K(Pa).base, 0) + Pa.sub.k * d(J(Pa).e, 0)) : null; },
lanceAltura: function (Pa) { return Pa.sub ? g(Pa.sub.k * d(J(Pa).e, 0)) : null; },
lanceLocalizacao: function () { return "Lance: Centro"; },
lanceVolume: function (Pa) { return Pa.sub ? d(Pa.sub.area, 0) * d(Pa.sub.largura, 0) : null; },
patamarEspessura: function (Pa) { return Pa.sub ? g(d(Pa.sub.y1, 0) - d(Pa.sub.y0, 0)) : null; },
patamarAltura: function (Pa) { return Pa.sub ? g(d(Pa.sub.y1, 0) - d(K(Pa).base, 0)) : null; },
patamarArea: function (Pa) { return Pa.sub && e(Pa.subArea) ? h(Pa, Pa.subArea) : null; },
patamarVolume: function (Pa) { return Pa.sub && e(Pa.subArea) ? Pa.subArea * (d(Pa.sub.y1, 0) - d(Pa.sub.y0, 0)) : null; },
guardaComprimento: function (Pa) { return v(Pa).comprimento != null ? v(Pa).comprimento : null; },
guardaMontantes: function (Pa) { return v(Pa).montantes != null ? v(Pa).montantes : null; },
guardaCompMontantes: function (Pa) { return v(Pa).comprimentoMontantes != null ? v(Pa).comprimentoMontantes : null; },
guardaArea: function (Pa) { return v(Pa).area != null ? v(Pa).area : null; },
guardaAltura: function (Pa) { return e(Number(L(Pa).altura)) ? Number(L(Pa).altura) : null; },
guardaEspac: function (Pa) { return e(Number(L(Pa).espac)) ? Number(L(Pa).espac) : null; },
guardaColocacao: function (Pa) { return e(Number(L(Pa).espac)) ? "Vão máximo de " + String(f(Number(L(Pa).espac))).replace(".", ",") + " m entre montantes" : null; },
guardaCorrimao: function (Pa) { return e(Number(L(Pa).secCorrimao)) ? "Seção " + O(Number(L(Pa).secCorrimao)) + " mm" : null; },
guardaDeslocBase: function (Pa) { var Qa = l(u(Pa).guarda && u(Pa).guarda.pts)[0]; return Qa ? f(d(Qa.y, 0) - y(Pa)) : null; },
cobArea: function (Pa) { return v(Pa).area != null ? v(Pa).area : null; },
cobProjecao: function (Pa) { return v(Pa).areaProjecao != null ? v(Pa).areaProjecao : null; },
cobVolume: function (Pa) { return v(Pa).volume != null ? v(Pa).volume : null; },
cobCumeeira: function (Pa) { return v(Pa).comprimento != null ? v(Pa).comprimento : null; },
cobInclinacao: function (Pa) { return e(Number(u(Pa).inclinacao)) ? Number(u(Pa).inclinacao) : null; },
cobEspessura: function (Pa) { return e(Number(u(Pa).espessura)) ? Number(u(Pa).espessura) : null; },
cobBeiral: function (Pa) { return e(Number(u(Pa).beiral)) ? Number(u(Pa).beiral) : null; },
cobAguas: function (Pa) { return e(Number(u(Pa).aguas)) ? Number(u(Pa).aguas) : null; },
cobDeslocBase: function (Pa) { return I(Pa, d(u(Pa).base, 0)); },
famPeitoril: function (Pa) { var Qa = M(Pa); return Qa ? f(d(Qa.peitoril, 0)) : null; },
famTopoVao: function (Pa) { var Qa = M(Pa); return Qa ? f(d(Qa.peitoril, 0) + d(Qa.altura, 0)) : null; },
famAreaVao: function (Pa) { var Qa = M(Pa); return Qa ? h(Pa, d(Qa.largura, 0) * d(Qa.altura, 0)) : null; },
famLarguraBruta: function (Pa) { var Qa = M(Pa); return Qa ? h(Pa, d(Qa.largura, 0)) : null; },
famAlturaBruta: function (Pa) { var Qa = M(Pa); return Qa ? h(Pa, d(Qa.altura, 0)) : null; },
famVolume: function (Pa) { return Pa.av ? Q(Pa.av.solidos) : null; },
famLargura: function (Pa) { return N(Pa, "Largura"); },
famAltura: function (Pa) { return N(Pa, "Altura"); },
famProfundidade: function (Pa) { return N(Pa, "Profundidade"); },
famEspessuraFolha: function (Pa) { return N(Pa, "Espessura_folha"); },
famMaterialFolha: function (Pa) { return N(Pa, "Material_folha"); },
famMaterialBatente: function (Pa) { return N(Pa, "Material_batente"); },
famMaterialMarco: function (Pa) { return N(Pa, "Material_marco"); },
famMaterialVidro: function (Pa) { return N(Pa, "Material_vidro"); },
famQuantidade: function (Pa) { return Pa.av && Pa.av.quantitativo ? Pa.av.quantitativo.quantidade : null; },
famUnidade: function (Pa) { return Pa.av && Pa.av.quantitativo ? m(Pa.av.quantitativo.unidade) : null; },
famCodigo: function (Pa) { return Pa.av && Pa.av.quantitativo ? (m(Pa.av.quantitativo.codigo) || null) : null; },
ambArea: function (Pa) { var Qa = u(Pa).calc; return Qa && e(Qa.area) ? Qa.area : null; },
ambPerimetro: function (Pa) { var Qa = u(Pa).calc; return Qa && e(Qa.perimetro) ? Qa.perimetro : null; },
ambVolume: function (Pa) { var Qa = u(Pa).calc; return Qa && e(Qa.volume) ? Qa.volume : null; },
ambAltura: function (Pa) { var Qa = u(Pa).calc; return Qa && e(Qa.altura) ? Qa.altura : null; },
ambCalcAltura: function () { return 0; },
ambNivel: function (Pa) { return Pa.nivel ? m(Pa.nivel.nome) : ((u(Pa).calc && u(Pa).calc.nivelNome) || null); },
ambLimiteSup: function (Pa) {
var Qa = u(Pa).calc; if (Pa.nivelSup) return m(Pa.nivelSup.nome);
return Qa && Qa.limiteSuperiorNome ? Qa.limiteSuperiorNome : (Pa.nivel ? m(Pa.nivel.nome) : null);
},
ambDeslocLimite: function (Pa) { var Qa = u(Pa).calc; return e(u(Pa).deslocLimite) ? u(Pa).deslocLimite : (Qa && e(Qa.deslocLimite) ? Qa.deslocLimite : null); },
ambDeslocBase: function (Pa) { return e(u(Pa).deslocBase) ? u(Pa).deslocBase : 0; },
ambNumero: function (Pa) { var Qa = u(Pa); return Qa.numero ? m(Qa.numero) : ((Qa.calc && Qa.calc.numeroAuto) || null); },
ambSituacao: function (Pa) { var Qa = u(Pa).calc, Ra = { delimitado: "Delimitado", naoDelimitado: "Não delimitado", redundante: "Redundante" }; return Qa ? Ra[Qa.estado] || null : null; },
ambRegra: function (Pa) { var Qa = u(Pa).calc; return Qa && Qa.regraNome ? Qa.regraNome : null; },
faseNova: function () { return "Construção nova"; },
opcaoDesenho: function (Pa) { var Qa = u(Pa); return Qa._opcaoNome ? m(Qa._opcaoNome) : "Modelo principal"; }
};
(function (Pa) {
var Qa = Pa.paredeComprimento;
Pa.paredeComprimento = function (Ra) {
var Sa = u(Ra), Ta = Sa && Sa.arco ? b("BimCurva", "./bimcurva.js") : null, Ua = Ta ? Ta.comprimentoLocalizacao(Sa) : null;
return Ua != null ? h(Ra, Ua) : Qa(Ra);
};
})(P);
(function (Pa) {
function Qa(Sa, Ta) { var Ua = u(Sa); return e(Ua[Ta]) ? h(Sa, Ua[Ta]) : null; }
function Ra(Sa) { return (Math.round(Sa * 100) / 100).toFixed(2).replace(".", ","); }
Pa.topoAreaProj = function (Sa) { return Qa(Sa, "areaProjetada"); };
Pa.topoAreaSup = function (Sa) { return Qa(Sa, "areaSuperficie"); };
Pa.topoVolume = function (Sa) { return Qa(Sa, "volume"); };
Pa.topoCotaMin = function (Sa) { return Qa(Sa, "cotaMin"); };
Pa.topoCotaMax = function (Sa) { return Qa(Sa, "cotaMax"); };
Pa.topoCotaFundo = function (Sa) { return Qa(Sa, "cotaFundo"); };
Pa.topoEspessura = function (Sa) { return e(u(Sa).espessura) ? u(Sa).espessura : null; };
Pa.topoPasso = function (Sa) { return e(u(Sa).passoCurvas) ? u(Sa).passoCurvas : null; };
Pa.topoPontos = function (Sa) { return e(u(Sa).nPontos) ? u(Sa).nPontos : null; };
Pa.topoTriangulos = function (Sa) { return e(u(Sa).nTriangulos) ? u(Sa).nTriangulos : null; };
Pa.topoOrigem = function (Sa) { var Ta = u(Sa).origem; return Ta === "dxf" ? "Curvas de nível (DXF)" : (Ta === "csv" ? "Pontos do levantamento (CSV)" : "Pontos"); };
Pa.terrenoMaterial = function (Sa) { return m(u(Sa).material) || null; };
Pa.terrenoHost = function (Sa) { return u(Sa).topoHost != null ? String(u(Sa).topoHost) : null; };
Pa.terrenoNome = function (Sa) { return m(u(Sa).nome) || null; };
Pa.platDesloc = function (Sa) { return e(u(Sa).deslocNivelEf) ? u(Sa).deslocNivelEf : 0; };
Pa.platCota = function (Sa) { return Qa(Sa, "cota"); };
Pa.platAreaProj = function (Sa) { return Qa(Sa, "areaProjetada"); };
Pa.platPerimetro = function (Sa) { return Qa(Sa, "perimetro"); };
Pa.platCorte = function (Sa) { return u(Sa).ok === false ? null : Qa(Sa, "corte"); };
Pa.platAterro = function (Sa) { return u(Sa).ok === false ? null : Qa(Sa, "aterro"); };
Pa.platLiquido = function (Sa) { return u(Sa).ok === false ? null : Qa(Sa, "liquido"); };
Pa.platAreaCorte = function (Sa) { return Qa(Sa, "areaCorte"); };
Pa.platAreaAterro = function (Sa) { return Qa(Sa, "areaAterro"); };
Pa.platAreaFora = function (Sa) { return e(u(Sa).areaFora) ? h(Sa, u(Sa).areaFora) : 0; };
Pa.platNivel = function (Sa) { return u(Sa).nivelNome || (Sa.nivel ? m(Sa.nivel.nome) : null); };
Pa.platSolo = function (Sa) {
var Ta = u(Sa).solo; if (!Ta || !Ta.furo) return null;
return "Furo " + Ta.furo.id + ": " + (l(Ta.camadas).map(function (Ua) { return m(Ua.nome) + " " + Ra(Ua.volume) + " m³"; }).join("; ") || "corte acima das camadas");
};
Pa.divArea = function (Sa) { return Qa(Sa, "area"); };
Pa.divPerimetro = function (Sa) { return Qa(Sa, "perimetro"); };
Pa.divSegmentos = function (Sa) { return l(u(Sa).segmentos).map(function (Ta) { return Ta.de + "-" + Ta.para + ": " + Ta.rumo + " " + Ra(Ta.distancia) + " m"; }).join("; ") || null; };
Pa.compTipo = function (Sa) { return m(u(Sa).rotulo) || null; };
Pa.compElevacao = function (Sa) { return Qa(Sa, "y"); };
Pa.compAltura = function (Sa) { return e(u(Sa).alturaEf) ? u(Sa).alturaEf : null; };
})(P);
function Q(Pa) {
var Qa = 0, Ra = false;
l(Pa).forEach(function (Sa) {
if (Sa.forma === "malha") { if (Sa.volume == null) Ra = true; else Qa += d(Sa.volume, 0); }
else if (Sa.forma === "caixa") Qa += d(Sa.dx, 0) * d(Sa.dy, 0) * d(Sa.dz, 0);
else if (Sa.forma === "cilindro") Qa += Math.PI * d(Sa.raio, 0) * d(Sa.raio, 0) * d(Sa.altura, 0);
else {
var Ta = l(Sa.contorno), Ua = 0;
for (var Va = 0; Va < Ta.length; Va++) { var Wa = Ta[Va], Xa = Ta[(Va + 1) % Ta.length]; Ua += Wa[0] * Xa[1] - Xa[0] * Wa[1]; }
Qa += Math.abs(Ua) / 2 * d(Sa.altura, 0);
}
});
return Ra ? null : Qa;
}
function R(Pa, Qa, Ra, Sa, Ta, Ua) {
Ua = Ua || {};
var Va = {
id: Sa, nome: Ra, grupo: Qa, lado: Pa === "t" ? "tipo" : "instancia", dado: Ta,
un: Ua.un != null ? Ua.un : (r[Ta] ? r[Ta].un : ""),
leitura: Ua.leitura != null ? !!Ua.leitura : !!Ua.calc && !Ua.escrita,
fonte: Ua.fonte || (Ua.calc ? "derivado" : (Pa === "t" ? "tipo" : "op")),
campo: Ua.campo || null, calc: Ua.calc || null,
faixa: Ua.faixa || null, padrao: Ua.padrao != null ? Ua.padrao : null,
opcoes: Ua.opcoes || null, casas: Ua.casas != null ? Ua.casas : null,
ifc: Ua.ifc || null, orc: Ua.orc || null, orcSoAco: !!Ua.orcSoAco,
tabela: Ua.tabela !== false, filtro: Ua.filtro !== false, identificador: !!Ua.identificador, so: Ua.so || null,
escrita: Ua.escrita || null,
revit: Ua.revit !== undefined ? Ua.revit : (/^RA_/.test(Sa) ? null : { bip: Sa })
};
return Va;
}
var S = "i", T = "t";
function U(Pa, Qa) {
var Ra = [];
if (Pa) {
Ra.push(R(S, "Estrutural", "Peso", "RA_CONC_PESO", "massa", { calc: "cfPeso", so: "concreto" }));
if (!Qa) Ra.push(R(S, "Materiais e acabamentos", "Área de pintura", "RA_CONC_AREA_PINTURA", "area", { calc: "cfAreaPintura", so: "concreto" }));
}
Ra.push(
R(S, "Estrutural", "Peso específico", "RA_CONC_PESO_ESP", "numero", { calc: "cfGama", escrita: "marcar.params.pesoEsp", leitura: false, un: "kN/m³", casas: 2, faixa: { min: 1, max: 100 }, so: "concreto" }),
R(S, "Estrutural", "Fonte do peso específico", "RA_CONC_PESO_ESP_FONTE", "texto", { calc: "cfGamaFonte", filtro: false, so: "concreto" }),
R(S, "Estrutural", "Peso (kN)", "RA_CONC_PESO_KN", "numero", { calc: "cfPesoKN", un: "kN", casas: 3, so: "concreto" }),
R(S, "Estrutural", "Peso (t)", "RA_CONC_PESO_T", "numero", { calc: "cfPesoT", un: "t", casas: 4, so: "concreto" }),
R(S, "Estrutural", "Aço da peça", "RA_CONC_ACO", "massa", { calc: "cfAcoKg", so: "concreto" }),
R(S, "Estrutural", "Origem do aço", "RA_CONC_ACO_ORIGEM", "texto", { calc: "cfAcoOrigem", filtro: false, so: "concreto" }),
R(S, "Estrutural", "Taxa de aço da peça", "RA_CONC_TAXA", "numero", { calc: "cfTaxa", un: "kg/m³", casas: 1, so: "concreto" }),
R(S, "Estrutural", "Peso total (concreto + aço)", "RA_CONC_PESO_TOTAL", "massa", { calc: "cfPesoTotal", so: "concreto" })
);
if (!Qa) Ra.push(R(S, "Materiais e acabamentos", "Base da área de pintura", "RA_CONC_BASE_PINTURA", "texto", { calc: "cfBasePintura", filtro: false, so: "concreto" }));
if (!Qa) Ra.push(R(T, "Estrutural", "Peso específico do tipo", "RA_CONC_PESO_ESP_TIPO", "numero", { calc: "cfGamaTipo", campo: "pesoEsp", escrita: "ajustarTipo.valores.pesoEsp", leitura: false, un: "kN/m³", casas: 2, faixa: { min: 1, max: 100 }, so: "concreto" }));
return Ra;
}
var V = { bip: null, pendente: "P3 — telhado não coletado no inventário: nome PT-BR a conferir na próxima coleta do inventário" };
function W(Pa, Qa) { return { pset: Pa, prop: Qa }; }
function X(Pa) { return { quantidade: true, medida: Pa }; }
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
var Pa = "P11 — nome PT-BR a conferir na próxima coleta do inventário; o par nome × BIP confere na coleta";
function Qa(Ua) { Ua.revit = { bip: null, pendente: Pa }; return Ua; }
function Ra(Ua, Va, Wa) { Wa = Wa || {}; Wa.escrita = "p11." + Ua + "." + Va; Wa.leitura = false; return Wa; }
var Sa = "OrcaPRO_Terreno", Ta = "OrcaPRO_Terraplenagem";
$.topossolido = {
nome: "Sólido topográfico", ifc: "IFCGEOGRAPHICELEMENT", inventario: null, familia: "Sólido topográfico", prefixo: "TS", comum: true, semTipo: true,
defs: [
R(S, "Cotas", "Área projetada", "PROJECTED_SURFACE_AREA", "area", Qa({ calc: "topoAreaProj", ifc: W(Sa, "AreaProjetada"), orc: X("areaProjecao") })),
R(S, "Cotas", "Área da superfície", "SURFACE_AREA", "area", Qa({ calc: "topoAreaSup", ifc: W(Sa, "AreaSuperficie"), orc: X("area") })),
R(S, "Cotas", "Volume", "HOST_VOLUME_COMPUTED", "volume", Qa({ calc: "topoVolume", ifc: W(Sa, "Volume"), orc: X("volume") })),
R(S, "Cotas", "Cota mínima", "RA_TOPO_COTA_MIN", "comprimento", { calc: "topoCotaMin", ifc: W(Sa, "CotaMinima") }),
R(S, "Cotas", "Cota máxima", "RA_TOPO_COTA_MAX", "comprimento", { calc: "topoCotaMax", ifc: W(Sa, "CotaMaxima") }),
R(S, "Cotas", "Cota do fundo", "RA_TOPO_COTA_FUNDO", "comprimento", { calc: "topoCotaFundo" }),
R(S, "Construção", "Espessura", "RA_TOPO_ESPESSURA", "comprimento", Ra("topossolido", "espessura", { calc: "topoEspessura", faixa: { min: 0.05, max: 100 }, padrao: 1 })),
R(S, "Construção", "Intervalo das curvas de nível", "RA_TOPO_PASSO", "comprimento", Ra("topossolido", "passoCurvas", { calc: "topoPasso", faixa: { min: 0.05, max: 50 }, padrao: 1 })),
R(S, "Construção", "Rotular curvas mestras", "RA_TOPO_ROTULAR", "simnao", Ra("topossolido", "rotularMestras", { campo: "rotularMestras", padrao: false })),
R(S, "Materiais e acabamentos", "Material", "RA_TOPO_MATERIAL", "texto", Ra("topossolido", "material", { calc: "terrenoMaterial" })),
R(S, "Dados de identidade", "Nome", "RA_TOPO_NOME", "texto", Ra("topossolido", "nome", { calc: "terrenoNome", identificador: true })),
R(S, "Outros", "Origem", "RA_TOPO_ORIGEM", "texto", { calc: "topoOrigem" }),
R(S, "Outros", "Pontos", "RA_TOPO_PONTOS", "inteiro", { calc: "topoPontos" }),
R(S, "Outros", "Triângulos", "RA_TOPO_TRIANGULOS", "inteiro", { calc: "topoTriangulos" })
]
};
$.subregiao = {
nome: "Subdivisões", ifc: "IFCGEOGRAPHICELEMENT", inventario: null, familia: "Subdivisão do sólido topográfico", prefixo: "SR", comum: true, semTipo: true,
defs: [
R(S, "Cotas", "Área projetada", "PROJECTED_SURFACE_AREA", "area", Qa({ calc: "topoAreaProj", ifc: W(Sa, "AreaProjetada"), orc: X("areaProjecao") })),
R(S, "Cotas", "Área da superfície", "SURFACE_AREA", "area", Qa({ calc: "topoAreaSup", ifc: W(Sa, "AreaSuperficie"), orc: X("area") })),
R(S, "Materiais e acabamentos", "Material", "RA_SUB_MATERIAL", "texto", Ra("subregiao", "material", { calc: "terrenoMaterial" })),
R(S, "Dados de identidade", "Nome", "RA_SUB_NOME", "texto", Ra("subregiao", "nome", { calc: "terrenoNome", identificador: true })),
R(S, "Outros", "Sólido topográfico", "RA_TERRENO_HOST", "texto", { calc: "terrenoHost" })
]
};
$.plataforma = {
nome: "Plataformas", ifc: "IFCGEOGRAPHICELEMENT", inventario: null, familia: "Plataforma", prefixo: "PL", comum: true, semTipo: true,
defs: [
R(S, "Restrições", "Nível", "LEVEL_PARAM", "nivel", Qa(Ra("plataforma", "nivelId", { calc: "platNivel" }))),
R(S, "Restrições", "Altura do deslocamento do nível", "BUILDINGPAD_HEIGHTABOVELEVEL_PARAM", "comprimento", Qa(Ra("plataforma", "deslocNivel", { calc: "platDesloc", faixa: { min: -1000, max: 1000 }, padrao: 0 }))),
R(S, "Restrições", "Cota da plataforma", "RA_PLAT_COTA", "comprimento", { calc: "platCota", ifc: W(Ta, "Cota") }),
R(S, "Cotas", "Área projetada", "PROJECTED_SURFACE_AREA", "area", Qa({ calc: "platAreaProj", ifc: W(Ta, "AreaProjetada"), orc: X("areaProjecao") })),
R(S, "Cotas", "Perímetro", "HOST_PERIMETER_COMPUTED", "comprimento", Qa({ calc: "platPerimetro", ifc: W(Ta, "Perimetro"), orc: X("comprimento") })),
R(S, "Cotas", "Corte", "VOLUME_CUT", "volume", Qa({ calc: "platCorte", ifc: W(Ta, "Corte"), orc: X("corte") })),
R(S, "Cotas", "Preenchimento", "VOLUME_FILL", "volume", Qa({ calc: "platAterro", ifc: W(Ta, "Aterro"), orc: X("aterro") })),
R(S, "Cotas", "Corte/Preenchimento líquido", "VOLUME_NET", "volume", Qa({ calc: "platLiquido", ifc: W(Ta, "CorteAterroLiquido") })),
R(S, "Cotas", "Área em corte", "RA_PLAT_AREA_CORTE", "area", { calc: "platAreaCorte" }),
R(S, "Cotas", "Área em aterro", "RA_PLAT_AREA_ATERRO", "area", { calc: "platAreaAterro" }),
R(S, "Cotas", "Área fora do terreno", "RA_PLAT_AREA_FORA", "area", { calc: "platAreaFora" }),
R(S, "Cotas", "Solo no corte (sondagem)", "RA_PLAT_SOLO", "texto", { calc: "platSolo", filtro: false }),
R(S, "Dados de identidade", "Nome", "RA_PLAT_NOME", "texto", Ra("plataforma", "nome", { calc: "terrenoNome", identificador: true })),
R(S, "Outros", "Sólido topográfico", "RA_TERRENO_HOST", "texto", { calc: "terrenoHost" })
]
};
$.divisa = {
nome: "Linhas de divisa", ifc: "IFCSITE", inventario: null, familia: "Linha de propriedade", prefixo: "LD", comum: true, semTipo: true,
defs: [
R(S, "Cotas", "Área", "PROPERTY_AREA", "area", Qa({ calc: "divArea", ifc: W("Qto_SiteBaseQuantities", "GrossArea"), orc: X("area") })),
R(S, "Cotas", "Perímetro", "RA_DIVISA_PERIMETRO", "comprimento", { calc: "divPerimetro", ifc: W("Qto_SiteBaseQuantities", "GrossPerimeter"), orc: X("comprimento") }),
R(S, "Cotas", "Rumos e distâncias", "RA_DIVISA_RUMOS", "texto", { calc: "divSegmentos", filtro: false }),
R(S, "Dados de identidade", "Nome", "RA_DIVISA_NOME", "texto", Ra("divisa", "nome", { calc: "terrenoNome", identificador: true }))
]
};
$.componente_terreno = {
nome: "Componentes de terreno", ifc: "IFCBUILDINGELEMENTPROXY", inventario: null, familia: "Componente de terreno", prefixo: "CT", comum: true, semTipo: true,
defs: [
R(S, "Restrições", "Elevação", "RA_COMP_ELEVACAO", "comprimento", { calc: "compElevacao" }),
R(S, "Cotas", "Altura", "RA_COMP_ALTURA", "comprimento", Ra("compTerreno", "altura", { calc: "compAltura", faixa: { min: 0.05, max: 100 } })),
R(S, "Dados de identidade", "Componente", "RA_COMP_TIPO", "texto", { calc: "compTipo", identificador: true })
]
};
})();
function aa(Pa) {
var Qa = { escrita: "ajustarTipo.valores.perfil", leitura: false };
return [
R(T, "Estrutural", "Forma da seção", "STRUCTURAL_SECTION_SHAPE", "texto", { calc: "secaoForma" }),
R(T, "Dados de identidade", "Chave do nome do corte", "STRUCTURAL_SECTION_NAME_KEY", "texto", { calc: "secaoChave" }),
R(T, "Geometria do corte estrutural", "Altura", "STRUCTURAL_SECTION_COMMON_HEIGHT", "comprimento", { calc: "secaoAltura", escrita: Qa.escrita, leitura: false, casas: 3 }),
R(T, "Geometria do corte estrutural", "Largura", "STRUCTURAL_SECTION_COMMON_WIDTH", "comprimento", { calc: "secaoLargura", escrita: Qa.escrita, leitura: false, casas: 3 }),
R(T, "Geometria do corte estrutural", "Espessura da teia", "STRUCTURAL_SECTION_ISHAPE_WEBTHICKNESS", "comprimento", { calc: "secaoAlma", escrita: Qa.escrita, leitura: false, casas: 4 }),
R(T, "Geometria do corte estrutural", "Espessura do flange", "STRUCTURAL_SECTION_ISHAPE_FLANGETHICKNESS", "comprimento", { calc: "secaoMesa", escrita: Qa.escrita, leitura: false, casas: 4 }),
R(T, "Geometria do corte estrutural", "Concordância da teia", "STRUCTURAL_SECTION_ISHAPE_WEBFILLET", "comprimento", { calc: "secaoRaio", casas: 4 }),
R(T, "Geometria do corte estrutural", "Centróide horizontal", "STRUCTURAL_SECTION_COMMON_CENTROID_HORIZ", "comprimento", { calc: "secaoCentroH", casas: 4 }),
R(T, "Geometria do corte estrutural", "Centróide vertical", "STRUCTURAL_SECTION_COMMON_CENTROID_VERTICAL", "comprimento", { calc: "secaoCentroV", casas: 4 }),
R(T, "Análise estrutural", "Área de corte", "STRUCTURAL_SECTION_AREA", "secao", { calc: "secaoArea", un: "cm²", ifc: W(Pa, "CrossSectionArea") }),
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
function ba(Pa) {
var Qa = Pa === "porta" || Pa === "janela", Ra = Pa === "porta" ? "Qto_DoorBaseQuantities" : "Qto_WindowBaseQuantities";
var Sa = [
R(S, "Restrições", "Nível", "FAMILY_LEVEL_PARAM", "nivel", { calc: "nivelNome" })
];
if (Qa) Sa.push(
R(S, "Restrições", "Altura do peitoril", "INSTANCE_SILL_HEIGHT_PARAM", "comprimento", { calc: "famPeitoril", escrita: Pa === "janela" ? "instancia.inst.Peitoril" : null, leitura: Pa !== "janela" }),
R(S, "Restrições", "Altura da extremidade", "INSTANCE_HEAD_HEIGHT_PARAM", "comprimento", { calc: "famTopoVao" }),
R(S, "Cotas", "Área", "HOST_AREA_COMPUTED", "area", { calc: "famAreaVao", ifc: W(Ra, "Area"), orc: X("area") }),
R(S, "Outros", "ID de hospedeiro", "HOST_ID_PARAM", "texto", { calc: "hospedeiro" })
);
Sa.push(R(S, "Cotas", "Volume", Qa ? "HOST_VOLUME_COMPUTED" : "RA_FAM_VOLUME", "volume", { calc: "famVolume" }));
Sa.push(R(S, "Cotas", "Quantidade da família", "RA_FAM_QUANTIDADE", "numero", { calc: "famQuantidade", ifc: W("OrcaPRO_Quantitativo", "Quantidade"), orc: X("quantidade") }));
Sa.push(R(S, "Cotas", "Unidade da quantidade", "RA_FAM_UNIDADE", "texto", { calc: "famUnidade", ifc: W("OrcaPRO_Quantitativo", "Unidade") }));
Sa.push(R(T, "Dados de identidade", "Código de orçamento", "RA_FAM_CODIGO", "texto", { calc: "famCodigo", ifc: W("OrcaPRO_Quantitativo", "CodigoOrcamento") }));
Sa.push(R(T, "Cotas", "Largura", "GENERIC_WIDTH", "comprimento", { calc: "famLargura", escrita: "família (tipo)", leitura: false }));
Sa.push(R(T, "Cotas", "Altura", Qa ? "DOOR_HEIGHT" : "RA_FAM_ALTURA", "comprimento", { calc: "famAltura", escrita: "família (tipo)", leitura: false }));
if (Pa === "generico") Sa.push(R(T, "Cotas", "Profundidade", "RA_FAM_PROFUNDIDADE", "comprimento", { calc: "famProfundidade", escrita: "família (tipo)", leitura: false }));
if (Qa) Sa.push(
R(T, "Cotas", "Largura bruta", "FAMILY_ROUGH_WIDTH_PARAM", "comprimento", { calc: "famLarguraBruta", ifc: W(Ra, "Width") }),
R(T, "Cotas", "Altura bruta", "FAMILY_ROUGH_HEIGHT_PARAM", "comprimento", { calc: "famAlturaBruta", ifc: W(Ra, "Height") })
);
if (Pa === "porta") Sa.push(
R(T, "Cotas", "Espessura", "DOOR_THICKNESS", "comprimento", { calc: "famEspessuraFolha", escrita: "família (tipo)", leitura: false }),
R(T, "Construção", "Função", "FUNCTION_PARAM", "lista", { campo: "funcao", padrao: "Interior", opcoes: ["Interior", "Exterior"], escrita: "ajustarTipo.valores.funcao" }),
R(T, "Materiais e acabamentos", "Material da porta", "RA_PORTA_MATERIAL", "material", { calc: "famMaterialFolha", campo: "Material_folha", escrita: "ajustarTipo.valores.fam:Material_folha", leitura: false, revit: { bip: null, nome: "Material da porta" } }),
R(T, "Materiais e acabamentos", "Material da moldura", "RA_PORTA_MATERIAL_MOLDURA", "material", { calc: "famMaterialBatente", campo: "Material_batente", escrita: "ajustarTipo.valores.fam:Material_batente", leitura: false, revit: { bip: null, nome: "Material da moldura" } })
);
if (Pa === "janela") Sa.push(
R(T, "Materiais e acabamentos", "Caixilho", "RA_JANELA_CAIXILHO", "material", { calc: "famMaterialMarco", campo: "Material_marco", escrita: "ajustarTipo.valores.fam:Material_marco", leitura: false, revit: { bip: null, nome: "Caixilho" } }),
R(T, "Materiais e acabamentos", "Material do painel de vidro", "RA_JANELA_VIDRO", "material", { calc: "famMaterialVidro", campo: "Material_vidro", escrita: "ajustarTipo.valores.fam:Material_vidro", leitura: false, revit: { bip: null, nome: "Material do painel de vidro" } })
);
return Sa;
}
function ca() {
return [
R(S, "Dados de identidade", "Item SINAPI (mapa)", "RA_MEP_ITEM", "texto", { calc: "mepItemFam" }),
R(S, "Dados de identidade", "Código SINAPI (mapa)", "RA_MEP_CODIGO", "texto", { calc: "mepCodigoFam" })
];
}
var da = { largura: 1, altura: 1, profundidade: 1, espessura_folha: 1, material_folha: 1, material_batente: 1, material_marco: 1, material_vidro: 1, peitoril: 1 };
var ea = { material_folha: "porta", material_batente: "porta", material_marco: "janela", material_vidro: "janela" };
function fa(Pa, Qa) { var Ra = String(Pa).toLowerCase(), Sa = ea[Ra]; return !!da[Ra] && !(Sa && Qa && Qa.categoria !== Sa); }
function ga(Pa) {
if (Pa && typeof Pa === "object" && !Object.isFrozen(Pa)) { Object.freeze(Pa); Object.keys(Pa).forEach(function (Qa) { ga(Pa[Qa]); }); }
return Pa;
}
(function Pa() {
function Qa() { return b("BimEstrut", "./bimestrut.js"); }
function Ra() { return b("BimArq", "./bimarq.js"); }
function Sa(cb) { var db = u(cb), eb = Qa(); return eb && db.perfil ? eb.propsSecao(db.perfil, db.material) : null; }
function Ta(cb) { return cb == null || cb === "" || !e(Number(cb)) ? null : Number(cb); }
var Ua = { bip: null, pendente: "P9 — rampa: parâmetros do tipo de rampa a conferir na próxima coleta do inventário" };
["Ix", "Iy", "Wx", "Wy", "Zx", "Zy", "J"].forEach(function (cb) {
var db = P["secao" + cb];
P["secao" + cb] = function (eb) { var fb = db(eb); if (fb != null) return fb; var gb = Sa(eb); return gb && gb[cb] != null ? gb[cb] : null; };
});
var Va = P.secaoPesoNominal;
P.secaoPesoNominal = function (cb) { var db = Va(cb); if (db != null) return db; var eb = Sa(cb); return eb && eb.peso != null ? eb.peso : null; };
P.p9PerfilFonte = function (cb) { var db = Sa(cb); return db ? db.fonte : null; };
P.p9PerfilCodigo = function (cb) { var db = Sa(cb); return db && db.fabricante ? (db.fabricante === "AISC" ? "AISC 15.0" : db.fabricante) : null; };
P.p9Fabricante = function (cb) { var db = (u(cb).tipo === "pilar" || u(cb).tipo === "viga") ? Sa(cb) : null; return db && db.fabricante ? db.fabricante : null; };
function Wa(cb, db, eb) { var fb = Qa(); return fb ? fb.rotuloDe(cb(fb), fb.idDe(cb(fb), db, eb)) : null; }
P.vigaJustY = function (cb) { return Wa(function (db) { return db.JUST_Y; }, u(cb).justY, "origem"); };
P.vigaJustZ = function (cb) { return Wa(function (db) { return db.JUST_Z; }, u(cb).justZ, "topo"); };
P.vigaJustYZ = function () { return "Uniforme"; };
P.vigaDespY = function (cb) { return d(u(cb).despY, 0); };
P.vigaDespZ = function (cb) { return d(u(cb).despZ, 0); };
P.vigaDeslocIni = function (cb) { return g(I(cb, G(cb)) + d(u(cb).dIni, 0)); };
P.vigaDeslocFim = function (cb) { return g(I(cb, G(cb)) + d(u(cb).dFim, 0)); };
P.vigaExtIni = function (cb) { return d(u(cb).extIni, 0); };
P.vigaExtFim = function (cb) { return d(u(cb).extFim, 0); };
P.vigaRecorteUniao = function (cb) { var db = Ra(); return A(cb) && db ? db.RECUO_JUNTA_ACO : 0; };
P.pilarEstilo = function (cb) { var db = Qa(); return db ? db.rotuloDe(db.ESTILOS_PILAR, db.inclinado(u(cb)) ? "inclinado" : "vertical") : "Vertical"; };
P.pilarMarcaLocal = function (cb) { return u(cb).marcaLocal ? m(u(cb).marcaLocal) : null; };
P.pilarMoveEixos = function (cb) { return u(cb).moveComEixos !== false; };
P.pilarTopoDx = function (cb) { return d(u(cb).topoDx, 0); };
P.pilarTopoDz = function (cb) { return d(u(cb).topoDz, 0); };
P.escadaRegraNome = function (cb) { var db = Ra(); return db && db.REGRAS_ESCADA ? db.REGRAS_ESCADA[db.regraEscada(K(cb).regra)] : null; };
P.escadaFormaNome = function (cb) { var db = K(cb).forma; return db === "L" || db === "U" ? db : "reta"; };
P.escadaVao = function (cb) { return K(cb).forma === "U" ? d(K(cb).vao, 0) : null; };
P.escadaComeca = function (cb) { return K(cb).comecaEspelho !== false; };
P.escadaTermina = function (cb) { return K(cb).terminaEspelho !== false; };
P.escadaRevPiso = function (cb) { return Ta(K(cb).revPiso); };
P.escadaRevEspelho = function (cb) { return Ta(K(cb).revEspelho); };
P.escadaMatPiso = function (cb) { return K(cb).matPiso ? m(K(cb).matPiso) : "<Por categoria>"; };
P.escadaMatEspelho = function (cb) { return K(cb).matEspelho ? m(K(cb).matEspelho) : "<Por categoria>"; };
P.escadaVolRevPiso = function (cb) { return v(cb).volRevPiso != null ? v(cb).volRevPiso : null; };
P.escadaVolRevEspelho = function (cb) { return v(cb).volRevEspelho != null ? v(cb).volRevEspelho : null; };
P.lanceComeca = function (cb) { return cb.sub ? !cb.sub.semIni : null; };
P.lanceTermina = function (cb) { return cb.sub ? !cb.sub.semFim : null; };
P.guardaC1Altura = function (cb) { return Ta(L(cb).c1Altura); };
P.guardaC1Desloc = function (cb) { return L(cb).c1Altura != null ? d(L(cb).c1Desloc, 0) : null; };
P.guardaC2Altura = function (cb) { return Ta(L(cb).c2Altura); };
P.guardaC2Desloc = function (cb) { return L(cb).c2Altura != null ? d(L(cb).c2Desloc, 0) : null; };
P.guardaDeslocCaminho = function (cb) { return d(L(cb).deslocCaminho, 0); };
P.guardaCompCorrimaos = function (cb) { return v(cb).comprimentoCorrimao != null ? v(cb).comprimentoCorrimao : null; };
function Xa(cb) { var db = u(cb); return (db.rampa && db.rampa.par) || {}; }
function Ya(cb) { var db = u(cb); return (db.rampa && db.rampa.calc) || {}; }
P.rampaBase = function (cb) { return I(cb, d(Xa(cb).base, 0)); };
P.rampaDesnivel = function (cb) { return Ta(Xa(cb).desnivel); };
P.rampaLargura = function (cb) { return Ta(Xa(cb).largura); };
P.rampaInclinacao = function (cb) { return Ta(Xa(cb).inclinacao); };
P.rampaEspessura = function (cb) { return Ta(Xa(cb).espessura); };
P.rampaPatamar = function (cb) { return Ta(Xa(cb).patamar); };
P.rampaForma = function (cb) { return Xa(cb).forma === "U" ? "Em U" : "Reta"; };
P.rampaSegmentos = function (cb) { return e(Ya(cb).segmentos) ? Ya(cb).segmentos : null; };
P.rampaHSeg = function (cb) { return e(Ya(cb).h) ? Ya(cb).h : null; };
P.rampaLSeg = function (cb) { return e(Ya(cb).comprimentoSegmento) ? Ya(cb).comprimentoSegmento : null; };
P.rampaFaixa = function (cb) { return Ya(cb).faixa ? "Inclinação " + Ya(cb).faixa + ": até " + String(Ya(cb).hMax).replace(".", ",") + " m por segmento (NBR 9050 — conferir)" : null; };
P.rampaAvisos = function (cb) { var db = Ya(cb); return l(db.avisos).concat(l(db.conferir)).join(" ") || null; };
P.rampaVolume = function (cb) { return v(cb).volume != null ? v(cb).volume : null; };
P.rampaArea = function (cb) { return v(cb).area != null ? v(cb).area : null; };
P.rampaProjecao = function (cb) { return v(cb).areaProjecao != null ? v(cb).areaProjecao : null; };
P.rampaForma2 = function (cb) { return v(cb).areaForma != null ? v(cb).areaForma : null; };
P.rampaPercurso = function (cb) { return v(cb).comprimento != null ? v(cb).comprimento : null; };
function Za(cb, db, eb) { var fb = $[cb].defs; for (var gb = 0; gb < fb.length; gb++) if (fb[gb].id === db) { fb[gb] = eb; return; } fb.push(eb); }
var _a = ["Origem", "Esquerda", "Centro", "Direita"], $a = ["Topo", "Centro", "Origem", "Inferior"];
for (var ab = 0; ab < Y.length; ab++) if (Y[ab].id === "ALL_MODEL_MANUFACTURER") Y[ab] = R(T, "Dados de identidade", "Fabricante", "ALL_MODEL_MANUFACTURER", "texto", { fonte: "tipo", campo: "fabricante", calc: "p9Fabricante", escrita: "ajustarTipo.valores.fabricante", leitura: false });
["pilar", "viga"].forEach(function (cb) {
$[cb].defs.push(
R(T, "Dados de identidade", "Nome do código", "STRUCTURAL_FAMILY_CODE_NAME", "texto", { calc: "p9PerfilCodigo" }),
R(T, "Dados de identidade", "Fonte da tabela do perfil", "RA_PERFIL_FONTE", "texto", { calc: "p9PerfilFonte", filtro: false })
);
});
Za("viga", "STRUCTURAL_BEAM_END0_ELEVATION", R(S, "Restrições", "Deslocamento do nível inicial", "STRUCTURAL_BEAM_END0_ELEVATION", "comprimento", { calc: "vigaDeslocIni", escrita: "ajustar.estrut.deslocNivelIni", leitura: false }));
Za("viga", "STRUCTURAL_BEAM_END1_ELEVATION", R(S, "Restrições", "Deslocamento do nível final", "STRUCTURAL_BEAM_END1_ELEVATION", "comprimento", { calc: "vigaDeslocFim", escrita: "ajustar.estrut.deslocNivelFim", leitura: false }));
Za("viga", "Z_JUSTIFICATION", R(S, "Posição geométrica", "Justificação z", "Z_JUSTIFICATION", "lista", { calc: "vigaJustZ", opcoes: $a, escrita: "ajustar.estrut.justZ", leitura: false }));
$.viga.defs.push(
R(S, "Posição geométrica", "Justificação y", "Y_JUSTIFICATION", "lista", { calc: "vigaJustY", opcoes: _a, escrita: "ajustar.estrut.justY", leitura: false }),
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
Za("escada", "STAIRSTYPE_CALCULATION_RULES", R(T, "Regras de cálculo", "Regras de cálculo", "STAIRSTYPE_CALCULATION_RULES", "lista", { calc: "escadaRegraNome", opcoes: ["Regras do tipo: piso mínimo do tipo", "Blondel RA: 2e + p entre 63 e 64 cm"], escrita: "ajustarTipo.valores.regra", leitura: false }));
Za("escada", "RA_ESCADA_AREA_ESPELHO", R(S, "Cotas", "Área de espelho", "RA_ESCADA_AREA_ESPELHO", "area", { calc: "escadaAreaEspelho", ifc: W("OrcaPRO_Escada", "AreaEspelho"), orc: X("areaEspelho") }));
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
Za("lance", "STAIRS_RUN_BEGIN_WITH_RISER", R(S, "Construção", "Começar com espelho", "STAIRS_RUN_BEGIN_WITH_RISER", "simnao", { calc: "lanceComeca" }));
Za("lance", "STAIRS_RUN_END_WITH_RISER", R(S, "Construção", "Finalizar com espelho", "STAIRS_RUN_END_WITH_RISER", "simnao", { calc: "lanceTermina" }));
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
function bb(cb, db, eb, fb, gb, hb) { hb = hb || {}; hb.revit = Ua; return R(cb, db, eb, fb, gb, hb); }
$.rampa = {
nome: "Rampas", ifc: "IFCRAMP", inventario: null, familia: "Rampa", prefixo: "R", comum: true,
defs: [
bb(S, "Restrições", "Nível base", "RA_RAMPA_NIVEL", "nivel", { calc: "nivelNome" }),
bb(S, "Restrições", "Deslocamento da base", "RA_RAMPA_BASE", "comprimento", { calc: "rampaBase" }),
bb(S, "Restrições", "Desnível da rampa", "RA_RAMPA_DESNIVEL", "comprimento", { calc: "rampaDesnivel", escrita: "ajustar.rampa.desnivel", leitura: false, faixa: { min: 0.05, max: 6 } }),
bb(S, "Construção", "Forma", "RA_RAMPA_FORMA", "lista", { calc: "rampaForma", opcoes: ["Reta", "Em U"], escrita: "ajustar.rampa.forma", leitura: false }),
bb(S, "Cotas", "Largura", "RA_RAMPA_LARGURA", "comprimento", { calc: "rampaLargura", escrita: "ajustar.rampa.largura", leitura: false, faixa: { min: 0.8, max: 6 } }),
bb(S, "Cotas", "Inclinação", "RA_RAMPA_INCLINACAO", "inclinacao", { calc: "rampaInclinacao", escrita: "ajustar.rampa.inclinacao", leitura: false, faixa: { min: 0.5, max: 8.33 } }),
bb(S, "Cotas", "Comprimento do patamar", "RA_RAMPA_PATAMAR", "comprimento", { calc: "rampaPatamar", escrita: "ajustar.rampa.patamar", leitura: false, faixa: { min: 0.8, max: 6 } }),
bb(S, "Cotas", "Espessura", "RA_RAMPA_ESPESSURA", "comprimento", { calc: "rampaEspessura", escrita: "ajustar.rampa.espessura", leitura: false, faixa: { min: 0.06, max: 0.4 } }),
bb(S, "Cotas", "Segmentos", "RA_RAMPA_SEGMENTOS", "inteiro", { calc: "rampaSegmentos", ifc: W("OrcaPRO_Rampa", "Segmentos") }),
bb(S, "Cotas", "Desnível de cada segmento", "RA_RAMPA_H_SEG", "comprimento", { calc: "rampaHSeg" }),
bb(S, "Cotas", "Comprimento de cada segmento", "RA_RAMPA_L_SEG", "comprimento", { calc: "rampaLSeg" }),
bb(S, "Cotas", "Volume", "RA_RAMPA_VOLUME", "volume", { calc: "rampaVolume", ifc: W("OrcaPRO_Rampa", "Volume"), orc: X("volume") }),
bb(S, "Cotas", "Área de piso", "RA_RAMPA_AREA", "area", { calc: "rampaArea", ifc: W("OrcaPRO_Rampa", "AreaPiso"), orc: X("area") }),
bb(S, "Cotas", "Área de projeção", "RA_RAMPA_PROJECAO", "area", { calc: "rampaProjecao", ifc: W("OrcaPRO_Rampa", "AreaProjecao"), orc: X("areaProjecao") }),
bb(S, "Cotas", "Área de fôrma", "RA_RAMPA_AREA_FORMA", "area", { calc: "rampaForma2", ifc: W("OrcaPRO_Rampa", "AreaForma"), orc: X("areaForma") }),
bb(S, "Cotas", "Comprimento do percurso", "RA_RAMPA_PERCURSO", "comprimento", { calc: "rampaPercurso", ifc: W("OrcaPRO_Rampa", "Comprimento"), orc: X("comprimento") }),
bb(S, "Regras de cálculo", "NBR 9050 — faixa de inclinação", "RA_RAMPA_FAIXA", "texto", { calc: "rampaFaixa", filtro: false }),
bb(S, "Regras de cálculo", "Avisos e conferências", "RA_RAMPA_AVISOS", "texto", { calc: "rampaAvisos", filtro: false, tabela: false })
]
};
})();
ga(Y); ga($); ga(q); ga(r); ga(t); ga(s); ga(Z);
var ha = { parede: "parede", laje: "laje", pilar: "pilar", viga: "viga", escada: "escada", guarda: "guarda", rampa: "rampa" };
function ia(Pa, Qa) {
var Ra = null;
if (Qa && typeof Qa.categoriaFam === "function") Ra = Qa.categoriaFam(Pa.famId);
else if (Qa && typeof Qa.familia === "function") { var Sa = Qa.familia(Pa.famId); Ra = Sa && Sa.categoria; }
if (Ra === "dispositivo_eletrico" || Ra === "luminaria" || Ra === "equipamento_eletrico") return Ra;
return Ra === "porta" || Ra === "janela" ? Ra : "generico";
}
function ja(Pa, Qa) {
var Ra = [];
l(Pa && Pa.caixas).forEach(function (Va) {
if (!Va) return;
var Wa = ha[Va.tipo]; if (!Wa) return;
Ra.push({ id: String(Va.id), categoria: Wa, origem: "caixa", el: Va });
if (Wa === "escada" && Va.escada) {
l(Va.escada.lances).forEach(function (Xa, Ya) { Ra.push({ id: Va.id + ":lance:" + Ya, categoria: "lance", origem: "escada", el: Va, sub: Xa, hospedeiro: String(Va.id) }); });
l(Va.escada.prismas).filter(function (Xa) { return Xa.papel === "patamar"; }).forEach(function (Xa, Ya) { Ra.push({ id: Va.id + ":patamar:" + Ya, categoria: "patamar", origem: "escada", el: Va, sub: Xa, hospedeiro: String(Va.id) }); });
if (Va.escada.patamar) Ra.push({ id: Va.id + ":patamar", categoria: "patamar", origem: "escada", el: Va, sub: Va.escada.patamar, hospedeiro: String(Va.id) });
}
});
l(Pa && Pa.coberturas).forEach(function (Va) { if (Va) Ra.push({ id: String(Va.id), categoria: "cobertura", origem: "cobertura", el: Va }); });
l(Pa && Pa.forros).forEach(function (Va) { if (Va) Ra.push({ id: String(Va.id), categoria: "forro", origem: "forro", el: Va }); });
l(Pa && Pa.rodapes).forEach(function (Va) { if (Va && Va.id != null) Ra.push({ id: String(Va.id), categoria: "rodape", origem: "rodape", el: Va }); });
l(Pa && Pa.telhados).forEach(function (Va) { if (Va) Ra.push({ id: String(Va.id), categoria: "telhado", origem: "telhado", el: Va }); });
l(Pa && Pa.bordas).forEach(function (Va) { if (Va) Ra.push({ id: String(Va.id), categoria: "borda", origem: "borda", el: Va }); });
l(Pa && Pa.platibandas).forEach(function (Va) { if (Va && Va.ok) Ra.push({ id: String(Va.id), categoria: "platibanda", origem: "platibanda", el: Va }); });
l(Pa && Pa.fundacoes).forEach(function (Va) { if (Va) Ra.push({ id: String(Va.id), categoria: "fundacao", origem: "fundacao", el: Va }); });
l(Pa && Pa.familias).forEach(function (Va) { if (Va) Ra.push({ id: String(Va.id), categoria: ia(Va, Qa), origem: "familia", el: Va }); });
l(Pa && Pa.ambientes).forEach(function (Va) { if (Va && Va.id != null) Ra.push({ id: String(Va.id), categoria: "ambiente", origem: "ambiente", el: Va }); });
if (Qa && Qa.mep) {
var Sa = b("BimInst", "./biminst.js");
if (Sa && Sa.pecasRegistro) Sa.pecasRegistro(Pa, Qa.avaliarFam).forEach(function (Va) { Ra.push({ id: Va.id, categoria: Va.categoria, origem: "mep", el: Va.el }); });
}
var Ta = Pa && Pa.terreno, Ua = { topossolido: "topossolido", subregiao: "subregiao", plataforma: "plataforma", divisa: "divisa", compTerreno: "componente_terreno" };
if (Ta) [].concat(l(Ta.topos), l(Ta.subregioes), l(Ta.plataformas), l(Ta.divisas), l(Ta.componentes)).forEach(function (Va) { if (Va && Va.id != null && Ua[Va.tipo]) Ra.push({ id: String(Va.id), categoria: Ua[Va.tipo], origem: "terreno", el: Va }); });
return Ra;
}
function ka(Pa) { return String(Math.round(Pa * 1000) / 10).replace(".", ","); }
function la(Pa, Qa, Ra) {
if (!Pa) return null;
if (Pa._mep) return m(Pa._mep.tipoId);
if (Pa.famId != null && Pa.tipoNomeado != null) return String(Pa.tipoNomeado);
if (Qa === "porta" || Qa === "janela" || Qa === "generico" || Qa === "dispositivo_eletrico" || Qa === "luminaria" || Qa === "equipamento_eletrico") return String(Pa.famId) + "|" + (Ra && Ra.tipo ? Ra.tipo.id : m(Pa.tipoId));
if (Pa.tipoNomeado != null) return String(Pa.tipoNomeado);
if (Qa === "parede") return Pa.tipoParede && Pa.tipoParede.id ? String(Pa.tipoParede.id) : "auto:e" + ka(d(Pa.espessura, 0));
if (Qa === "laje") return Pa.tipoLaje && Pa.tipoLaje.id ? String(Pa.tipoLaje.id) : "auto:e" + ka(d(Pa.altura, 0));
if (Qa === "pilar" || Qa === "viga") return "auto:" + (Pa.material || "concreto") + "|" + (Pa.perfilRotulo || (Pa.perfil && Pa.perfil.cat) || (Pa.perfil ? Pa.perfil.forma : ka(d(Pa.comprimento, 0)) + "x" + ka(d(Pa.espessura, 0))));
if (Qa === "escada") { var Sa = Pa.escada && Pa.escada.par; return Sa && Sa.tipoId ? String(Sa.tipoId) : "auto:escada"; }
if (Qa === "guarda") return "auto:guarda";
if (Qa === "cobertura") return "auto:cobertura";
if (Qa === "forro") return Pa.tipoForro && Pa.tipoForro.id ? String(Pa.tipoForro.id) : (Pa.tipoId ? String(Pa.tipoId) : "auto:forro");
if (Qa === "telhado") return Pa.tipoTelhado && Pa.tipoTelhado.id ? String(Pa.tipoTelhado.id) : (Pa.tipoId ? String(Pa.tipoId) : "auto:telhado");
if (Qa === "borda") return "auto:borda:" + m(Pa.tipoBorda);
if (Qa === "platibanda") return "auto:platibanda";
if (Qa === "rodape") return "auto:rodape";
if (Qa === "fundacao") return "auto:" + m(Pa.tipoFundacao) + "|" + na(Pa);
return "auto:" + Qa;
}
function ma(Pa, Qa, Ra, Sa) {
var Ta = b("BimArq", "./bimarq.js");
if (Pa && Pa._mep) return m(Pa._mep.tipoNome);
if (Qa === "dispositivo_eletrico" || Qa === "luminaria" || Qa === "equipamento_eletrico") return Ra && Ra.tipo ? m(Ra.tipo.nome) : m(Pa.tipoId);
if (Qa === "porta" || Qa === "janela" || Qa === "generico") return Ra && Ra.tipo ? m(Ra.tipo.nome) : m(Pa.tipoId);
if (Qa === "parede") return Pa.tipoParede && Pa.tipoParede.rotulo ? m(Pa.tipoParede.rotulo) : "Parede " + ka(d(Pa.espessura, 0)) + " cm";
if (Qa === "laje") return Pa.tipoLaje && Pa.tipoLaje.rotulo ? m(Pa.tipoLaje.rotulo) : "Laje " + ka(d(Pa.altura, 0)) + " cm";
if (Qa === "pilar" || Qa === "viga") {
if (Pa.perfilRotulo) return m(Pa.perfilRotulo);
return ka(d(Pa.comprimento, 0)) + " × " + ka(d(Qa === "pilar" ? Pa.espessura : Pa.altura, 0)) + " cm";
}
if (Qa === "escada") { var Ua = Pa.escada && Pa.escada.par; return Ta && Ta.tipoEscada ? Ta.tipoEscada(Ua && Ua.tipoId).rotulo : "Escada"; }
if (Qa === "guarda") { var Va = Pa.guarda && Pa.guarda.par; return "Guarda-corpo " + ka(d(Va && Va.altura, 1.1)) + " cm"; }
if (Qa === "cobertura") return "Cobertura " + ka(d(Pa.espessura, 0)) + " cm";
if (Qa === "forro") return Pa.tipoForro && Pa.tipoForro.rotulo ? m(Pa.tipoForro.rotulo) : "Forro";
if (Qa === "rampa") { var Wa = Pa.rampa && Pa.rampa.par; return "Rampa " + String(d(Wa && Wa.inclinacao, 8.33)).replace(".", ",") + " %"; }
if (Qa === "telhado") return Pa.tipoTelhado && Pa.tipoTelhado.rotulo ? m(Pa.tipoTelhado.rotulo) : "Telhado";
if (Qa === "platibanda") return "Platibanda";
if (Qa === "rodape") return "Rodapé";
if (Qa === "borda") return ({ calha: "Calha", rufo: "Rufo", testeira: "Testeira", intradorso: "Intradorso" })[Pa.tipoBorda] || "Borda";
if (Qa === "fundacao") return (Pa.rotuloTipo || "Fundação") + " " + na(Pa);
return Qa;
}
function na(Pa) {
var Qa = Pa.tipoFundacao;
if (Qa === "estaca") return "Ø " + ka(d(Pa.diametro, 0)) + " cm × " + String(f(d(Pa.comprimentoEstaca, 0))).replace(".", ",") + " m";
if (Qa === "tubulao") return "fuste Ø " + ka(d(Pa.diametro, 0)) + " cm, base " + ka(d(Pa.comprimento, 0)) + " cm × " + String(f(d(Pa.comprimentoEstaca, 0))).replace(".", ",") + " m";
if (Qa === "radier") return "e = " + ka(d(Pa.altura, 0)) + " cm";
if (Qa === "baldrame" || Qa === "corrida") return ka(d(Pa.largura, 0)) + " × " + ka(d(Pa.altura, 0)) + " cm";
var Ra = ka(d(Pa.largura, 0)) + " × " + ka(d(Pa.comprimento, 0)) + " × " + ka(d(Pa.altura, 0)) + " cm";
if (Qa === "bloco") Ra += ", " + Math.round(d(Pa.nEstacas, 1)) + " estaca(s) Ø " + ka(d(Pa.diametro, 0));
return Ra;
}
function oa(Pa) {
if (!Pa) return null;
if (Pa.perfil) { var Qa = b("PerfisAco", "./perfisaco.js"); return Qa ? Qa.paraPerfil(Pa.perfil) : null; }
var Ra = b("BimArq", "./bimarq.js");
if (Pa.forma && Ra && Ra.PERFIS[Pa.forma]) {
var Sa = { forma: Pa.forma };
Ra.PERFIS[Pa.forma].campos.forEach(function (Ta) { if (e(Number(Pa[Ta[0]]))) Sa[Ta[0]] = Number(Pa[Ta[0]]); });
return Ra.secao(Sa).ok ? Sa : null;
}
return null;
}
function pa(Pa, Qa, Ra) {
var Sa = b("BimArq", "./bimarq.js"), Ta = (Ra && Ra.valores) || {};
if (!Sa || !Pa || !Pa.b2) return false;
if (Qa === "pilar" || Qa === "viga") {
var Ua = {}, Va = oa(Ta);
if (Va) Ua.perfil = Va;
if (Ta.material && Sa.MATERIAIS[Ta.material]) Ua.material = Ta.material;
return Object.keys(Ua).length ? Sa.ajustar(Pa, Ua) : false;
}
if (Qa === "laje" && e(Number(Ta.espessura)) && Number(Ta.espessura) >= 0.03) return Sa.ajustar(Pa, { tipoLaje: { id: Ra.id, rotulo: Ra.nome || "", espessura: Number(Ta.espessura) } });
if (Qa === "parede" && (Ta.wfEspac != null || Ta.wfOsbE != null || Ta.wfCanto != null || Ta.wfPregoBorda != null)) {
var Wa = {};
if (Ta.wfEspac != null && Ta.wfEspac !== "") Wa.espac = Number(String(Ta.wfEspac).replace(",", "."));
if (Ta.wfPregoBorda != null && Ta.wfPregoBorda !== "") Wa.espOsbBorda = Number(String(Ta.wfPregoBorda).replace(",", "."));
if (Ta.wfOsbE != null && Ta.wfOsbE !== "") Wa.osbE = Number(String(Ta.wfOsbE).replace(",", "."));
if (Ta.wfCanto != null && Ta.wfCanto !== "") Wa.canto = /bloco/i.test(String(Ta.wfCanto)) ? "bloco" : "3montantes";
var Xa = Object.keys(Wa).length ? Sa.ajustar(Pa, { wf: Wa }) : false;
if (Xa) return Xa;
}
if (Qa === "parede" && (Ta.virarExtremidades != null || Ta.virarInsercoes != null)) {
var Ya = {}; if (Ta.virarExtremidades != null) Ya.ext = Ta.virarExtremidades; if (Ta.virarInsercoes != null) Ya.ins = Ta.virarInsercoes;
return Sa.ajustar(Pa, { virar: Ya });
}
if (Qa === "escada") {
var Za = {};
["emax", "pmin", "piso", "larguraMin"].forEach(function ($a) { if (e(Number(Ta[$a])) && Ta[$a] !== null && Ta[$a] !== "") Za[$a] = Number(Ta[$a]); });
if (Ta.regra != null && Ta.regra !== "") Za.regra = String(Ta.regra);
return Object.keys(Za).length ? Sa.ajustar(Pa, { escada: Za }) : false;
}
if (Qa === "guarda") {
var _a = {};
["altura", "espac"].forEach(function ($a) { if (e(Number(Ta[$a])) && Ta[$a] !== null && Ta[$a] !== "") _a[$a] = Number(Ta[$a]); });
["c1Altura", "c1Desloc", "c2Altura", "c2Desloc"].forEach(function ($a) { if (e(Number(Ta[$a])) && Ta[$a] !== null && Ta[$a] !== "") _a[$a] = Number(Ta[$a]); });
return Object.keys(_a).length ? Sa.ajustar(Pa, { guarda: _a }) : false;
}
return false;
}
function qa(Pa, Qa) { return (Pa.caixas && Pa.caixas[Qa]) || (Pa.fams && Pa.fams[Qa]) || (Pa.cobs && Pa.cobs[Qa]) || (Pa.vols && Pa.vols[Qa]) || (Pa.forros && Pa.forros[Qa]) || (Pa.p11 && Pa.p11.el[Qa]) ||
(Pa.telhados && Pa.telhados[Qa]) || (Pa.bordas && Pa.bordas[Qa]) || (Pa.fundacoes && Pa.fundacoes[Qa]) || (Pa.cob && Pa.cob.plat && Pa.cob.plat[Qa]) || null; }
function ra(Pa) { if (!Pa) return null; if (Pa.planos) return "cobertura"; if (!Pa.tipo && Pa.telhado != null && !Pa.contorno && !Pa.tipoBorda && !Pa.arestasCalha) return "platibanda"; if (Pa.tipo === "forro" || Pa.tipo === "rodape" || Pa.tipo === "telhado" || Pa.tipo === "borda" || Pa.tipo === "fundacao") return Pa.tipo; return ha[Pa.tipo] || null; }
var sa = ["marca", "comentarios", "imagem", "faseCriada", "faseDemolida", "materialProj"];
var ta = { marca: 24, comentarios: 300, imagem: 300, faseCriada: 40, faseDemolida: 40, materialProj: 60 };
function ua(Pa) { return Pa < 10 ? "0" + Pa : String(Pa); }
function va(Pa, Qa) {
var Ra = b("BimConstruirDemolir", "./bimconstruirdemolir.js"), Sa = Qa && typeof Qa.avaliarFam === "function" ? Qa.avaliarFam : null;
if (!Ra || !Ra.codigos || !Pa || !l(Pa.familias).length) return null;
try { return Ra.codigos(Pa, { avaliarFam: Sa, deps: Qa }); } catch (Ta) { return null; }
}
function wa(Pa, Qa) {
var Ra = {}, Sa = {}, Ta = [];
Pa.forEach(function (Ua) { var Va = $[Ua.categoria]; if (!Va || !Va.prefixo || Va.virtual) return; (Ra[Ua.categoria] = Ra[Ua.categoria] || []).push(Ua); });
Object.keys(Ra).forEach(function (Ua) {
var Va = {}, Wa = $[Ua].prefixo, Xa = 1;
function Ya(Za) { return Qa && Qa[Za] ? Qa[Za].chave : null; }
Ra[Ua].forEach(function (Za) {
var _a = Za.el && Za.el.marca && !(Za.el.marcaLote && Ya(Za.id)) ? m(Za.el.marca) : "";
if (!_a) return;
if (Va[_a]) { if (!Ya(Za.id) || Ya(Za.id) !== Ya(Va[_a])) Ta.push("Marca \"" + _a + "\" repetida em " + $[Ua].nome + " (" + Va[_a] + " e " + Za.id + ")" + (Ya(Za.id) ? ", que são de modelo ou medida diferente." : ".")); }
else Va[_a] = Za.id;
});
Ra[Ua].forEach(function (Za) {
if (Ya(Za.id)) { Sa[Za.id] = Qa[Za.id].daPeca || Qa[Za.id].marca; return; }
if (Za.el && Za.el.marca) return;
while (Va[Wa + ua(Xa)]) Xa++;
Sa[Za.id] = Wa + ua(Xa); Va[Wa + ua(Xa)] = Za.id; Xa++;
});
});
return { marcas: Sa, avisos: Ta };
}
function xa(Pa) { return /^[A-Za-zÀ-ÿ_][A-Za-zÀ-ÿ0-9_]*$/.test(m(Pa)); }
function ya(Pa) {
var Qa = b("Familia", "./familia.js"), Ra = l(Pa), Sa = {}, Ta = [], Ua = {};
Ra.forEach(function (Ya) {
if (!Ya || !xa(Ya.nome)) { Ta.push("global com nome inválido: \"" + m(Ya && Ya.nome) + "\""); return; }
var Za = String(Ya.nome).toLowerCase();
if (Sa[Za]) { Ta.push("global \"" + Ya.nome + "\" repetida"); return; }
Sa[Za] = Ya;
});
var Va = {};
function Wa(Ya, Za) {
if (Va[Ya] === 2) return;
if (Va[Ya] === 1) { Ta.push("as globais dependem umas das outras em círculo: " + Za.concat([Ya]).join(" → ")); Ua[Ya] = NaN; return; }
Va[Ya] = 1;
var _a = Sa[Ya], $a;
if (_a.formula != null && String(_a.formula).trim() !== "") {
if (!Qa) { Ta.push("o avaliador de fórmula (js/familia.js) não carregou"); $a = NaN; }
else {
try {
Qa.referencias(String(_a.formula)).forEach(function (bb) { var cb = bb.toLowerCase(); if (Sa[cb]) Wa(cb, Za.concat([Ya])); });
var ab = {}; Object.keys(Ua).forEach(function (bb) { if (e(Ua[bb])) ab[bb] = Ua[bb]; });
$a = Qa.formula(String(_a.formula), ab);
} catch (bb) { Ta.push("global \"" + _a.nome + "\": " + (bb && bb.message)); $a = NaN; }
}
} else $a = d(_a.valor, NaN);
Ua[Ya] = $a; Va[Ya] = 2;
}
Object.keys(Sa).forEach(function (Ya) { Wa(Ya, []); });
var Xa = {};
Object.keys(Sa).forEach(function (Ya) { Xa[Sa[Ya].nome] = Ua[Ya]; });
return { ok: !Ta.length, valores: Xa, erros: Ta };
}
function za(Pa) {
Pa = Pa || {};
var Qa = [], Ra = [], Sa = {}, Ta = {};
l(Pa.parametros).forEach(function (Va, Wa) {
var Xa = "parâmetro " + (Wa + 1);
if (!Va || !m(Va.nome).trim()) { Ra.push(Xa + ": sem nome"); return; }
var Ya = m(Va.id || Va.nome).trim().replace(/\s+/g, "_").slice(0, 40);
if (!r[Va.dado]) { Ra.push(Xa + " (\"" + Va.nome + "\"): tipo de dado \"" + m(Va.dado) + "\" desconhecido"); return; }
if (Va.lado !== "tipo" && Va.lado !== "instancia") { Ra.push(Xa + " (\"" + Va.nome + "\"): lado deve ser tipo ou instancia"); return; }
var Za = l(Va.categorias).filter(function (_a) { return $[_a] && !$[_a].virtual; });
if (!Za.length) { Ra.push(Xa + " (\"" + Va.nome + "\"): nenhuma categoria válida"); return; }
if (Sa[Ya] || Ta[m(Va.nome).trim().toLowerCase()]) { Ra.push(Xa + " (\"" + Va.nome + "\"): repetido"); return; }
Sa[Ya] = 1; Ta[m(Va.nome).trim().toLowerCase()] = 1;
Qa.push({ id: Ya, nome: m(Va.nome).trim().slice(0, 80), dado: Va.dado, lado: Va.lado, categorias: Za,
grupo: q.indexOf(Va.grupo) >= 0 ? Va.grupo : "Parâmetros do projeto",
padrao: p(Va.padrao) ? Va.padrao : null, formula: Va.formula != null && String(Va.formula).trim() ? String(Va.formula).slice(0, 300) : null });
});
var Ua = l(Pa.globais).filter(function (Va) { return Va && xa(Va.nome); }).map(function (Va) {
var Wa = { nome: String(Va.nome) };
if (Va.formula != null && String(Va.formula).trim()) Wa.formula = String(Va.formula).slice(0, 300); else Wa.valor = d(Va.valor, 0);
return Wa;
});
return { parametros: Qa, globais: Ua, erros: Ra };
}
function Aa(Pa) {
return ga({
id: "PROJ:" + Pa.id, nome: Pa.nome, grupo: Pa.grupo, lado: Pa.lado, dado: Pa.dado, un: r[Pa.dado].un,
leitura: !!Pa.formula, fonte: "projeto", campo: Pa.id, calc: null, faixa: null, padrao: Pa.padrao, opcoes: null, casas: null,
ifc: { pset: "Pset_OrcaPRO_Projeto", prop: Pa.nome }, orc: null, tabela: true, filtro: true, identificador: false,
escrita: Pa.formula ? null : (Pa.lado === "tipo" ? "ajustarTipo.valores.param:" + Pa.id : "marcar.params." + Pa.id), revit: null, formula: Pa.formula
});
}
function Ba(Pa, Qa, Ra, Sa) {
return ga({ id: Pa, nome: Qa, grupo: "Dados de identidade", lado: "tipo", dado: "texto", un: "", leitura: true, fonte: "autoria", campo: Ra, calc: null, faixa: null, padrao: null, opcoes: null,
casas: null, ifc: { pset: "OrcaPRO_Identidade", prop: Sa }, orc: null, tabela: true, filtro: false, identificador: false, escrita: null, revit: null });
}
var Ca = [Ba("ORCAPRO_FAMILIA_CRIADA_NO", "Criada no", "app", "CriadaNo"), Ba("ORCAPRO_FAMILIA_CRIADOR", "Criador", "criador", "Criador")];
function Da(Pa) {
return l(Pa && Pa.parametros).filter(function (Qa) { return Qa && xa(Qa.nome) && (!fa(Qa.nome, Pa) || (!!Pa.medidasNaPeca && Qa.escopo === "instancia")); }).map(function (Qa) {
var Ra = r[Qa.tipoDado] ? Qa.tipoDado : "numero";
var Sa = !!Qa.importado, Ta = (Sa || !!Qa.opcoes) && Array.isArray(Qa.opcoes) && Qa.opcoes.length, Ua = !!Qa.formula || (Sa && !!Qa.somenteLeitura);
if (Ta) Ra = "lista";
return ga({
id: "FAM:" + Qa.nome, nome: Sa && Qa.rotulo ? String(Qa.rotulo) : String(Qa.nome).replace(/_/g, " "), grupo: m(Qa.grupo) || "Outros", lado: Qa.escopo === "tipo" ? "tipo" : "instancia",
dado: Ra, un: Sa && Ra === "numero" && Qa.unidade ? String(Qa.unidade) : r[Ra].un, leitura: Ua, fonte: "familia", campo: Qa.nome, calc: null, faixa: null, padrao: null, opcoes: Ta ? Qa.opcoes.slice() : null, casas: null,
ifc: null, orc: null, tabela: true, filtro: true, identificador: false,
escrita: Ua ? null : (Qa.escopo === "tipo" ? "ajustarTipo.valores.fam:" + Qa.nome : "instancia.inst." + Qa.nome), revit: null
});
});
}
function Ea(Pa, Qa) {
var Ra = (Math.round(Pa * Math.pow(10, Qa)) / Math.pow(10, Qa)).toFixed(Qa), Sa = Ra.charAt(0) === "-";
if (Sa) Ra = Ra.slice(1);
var Ta = Ra.split("."), Ua = Ta[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (Sa ? "-" : "") + Ua + (Ta[1] ? "," + Ta[1] : "");
}
function Fa(Pa, Qa) {
if (Pa == null || Pa === "") return "";
var Ra = r[Qa && Qa.dado] || r.texto;
if (Qa && Qa.dado === "simnao") return Pa ? "Sim" : "Não";
if (!Ra.num) return String(Pa);
var Sa = Number(Pa); if (!isFinite(Sa)) return "";
var Ta = Qa.casas != null ? Qa.casas : Ra.casas;
if (Qa.dado === "comprimento" && Qa.casas == null && Math.abs(Sa * 100 - Math.round(Sa * 100)) > 1e-6) Ta = 3;
var Ua = Qa.un != null ? Qa.un : Ra.un;
return Ea(Sa, Ta) + (Ua ? (Ua === "°" ? "" : " ") + Ua : "");
}
function Ga(Pa, Qa) {
if (Qa == null) return null;
var Ra = l(Pa); for (var Sa = 0; Sa < Ra.length; Sa++) if (Ra[Sa] && String(Ra[Sa].id) === String(Qa)) return Ra[Sa];
return null;
}
function Ha(Pa) { return (Pa && Pa.projeto && Pa.projeto.tipos) || {}; }
function Ia(Pa, Qa, Ra) {
var Sa = l(Ha(Pa)[Qa]); for (var Ta = 0; Ta < Sa.length; Ta++) if (String(Sa[Ta].id) === String(Ra)) return Sa[Ta];
return null;
}
function Ja(Pa, Qa) {
var Ra = $[Pa]; if (!Ra) return [];
var Sa = Ra.comum === true ? Y : (Ra.comum === "leitura" ? Y.filter(function (Ta) { return Ta.fonte === "derivado" && Ta.leitura; }) : []);
return Ra.defs.concat(Sa).concat(Qa || []);
}
function Ka(Pa, Qa) {
var Ra;
if (Pa.fonte === "derivado") Ra = P[Pa.calc] ? P[Pa.calc](Qa) : null;
else if (Pa.fonte === "op") { var Sa = Qa.el || {}; Ra = Pa.campo && o(Sa, Pa.campo) ? Sa[Pa.campo] : null; if ((Ra == null || Ra === "") && Pa.padrao != null) Ra = Pa.padrao; }
else if (Pa.fonte === "tipo") {
var Ta = Qa.tipo && Qa.tipo.valores;
if (Pa.campo && Ta && o(Ta, Pa.campo) && Ta[Pa.campo] !== null && Ta[Pa.campo] !== "") Ra = Ta[Pa.campo];
else if (Pa.calc && P[Pa.calc]) Ra = P[Pa.calc](Qa);
else Ra = Pa.padrao;
} else if (Pa.fonte === "projeto") {
if (Pa.formula) {
var Ua = b("Familia", "./familia.js");
try { Ra = Ua ? Ua.formula(Pa.formula, Qa.globais || {}) : null; } catch (Xa) { Ra = null; }
} else if (Pa.lado === "tipo") { var Va = Qa.tipo && Qa.tipo.valores; Ra = Va && o(Va, "param:" + Pa.campo) ? Va["param:" + Pa.campo] : Pa.padrao; }
else { var Wa = Qa.el && Qa.el.params; Ra = Wa && o(Wa, Pa.campo) ? Wa[Pa.campo] : Pa.padrao; }
} else if (Pa.fonte === "familia") Ra = Qa.av && Qa.av.valores && o(Qa.av.valores, Pa.campo) ? Qa.av.valores[Pa.campo] : null;
else if (Pa.fonte === "autoria") Ra = Qa.autoria && Qa.autoria[Pa.campo] ? Qa.autoria[Pa.campo] : null;
return Ra === undefined ? null : Ra;
}
function La(Pa) { return Pa != null && Pa !== ""; }
function Ma(Pa, Qa) {
if (Pa.fonte === "op") return !!Pa.campo && o(Qa.el || {}, Pa.campo) && La(Qa.el[Pa.campo]);
if (Pa.fonte === "tipo") { var Ra = Qa.tipo && Qa.tipo.valores; return !!Pa.campo && !!Ra && o(Ra, Pa.campo) && La(Ra[Pa.campo]); }
if (Pa.fonte === "projeto") return !Pa.formula;
if (Pa.fonte === "familia") return !!Qa.av && !!Qa.av.valores && o(Qa.av.valores, Pa.campo);
return false;
}
var Na = ["area", "areaBruta", "volume", "comprimento", "areaForma", "areaProjecao", "areaFora", "areaDentro", "massa", "quantidade"];
var Oa = {
GRUPOS: q, DADOS: r, FASES: s, FAIXA: t, COMUM: Y, REGISTRO: $, CALC: P, FORA: Z,
catFamilia: ia,
categorias: function () { return Object.keys($); },
definicoes: function (Pa) { return Ja(Pa); },
definicao: function (Pa, Qa) { var Ra = Ja(Pa); for (var Sa = 0; Sa < Ra.length; Sa++) if (Ra[Sa].id === Qa) return Ra[Sa]; return null; },
porMedida: function (Pa, Qa) { return Ja(Pa).filter(function (Ra) { return Ra.orc && Ra.orc.medida === Qa; })[0] || null; },
defsMedida: function (Pa, Qa) { return Ja(Pa).filter(function (Ra) { return Ra.orc && Ra.orc.medida === Qa; }); },
medidasOrc: function (Pa, Qa) {
var Ra = {}; Ja(Pa).forEach(function (Sa) { if (Sa.orc && Sa.orc.medida && (!Sa.so || Qa)) Ra[Sa.orc.medida] = 1; });
return Na.filter(function (Sa) { return Ra[Sa]; }).concat(Object.keys(Ra).filter(function (Sa) { return Na.indexOf(Sa) < 0; }));
},
quantidade: function (Pa, Qa) {
var Ra = l(Pa && Pa.params);
for (var Sa = 0; Sa < Ra.length; Sa++) { var Ta = Ra[Sa]; if (Ta.def.orc && Ta.def.orc.medida === Qa && e(Ta.valor) && !(Ta.def.orcSoAco && !e(Ta.valorOrc))) return { def: Ta.def, valor: Ta.valor, valorOrc: e(Ta.valorOrc) ? Ta.valorOrc : Ta.valor }; }
return null;
},
formatar: Fa,
tipoIdDe: la,
perfilDoTipo: oa,
aplicarTipo: pa,
pecas: ja,
resolver: function (Pa, Qa) {
Qa = Qa || {};
var Ra = b("BimEdit", "./bimedit.js"), Sa = b("BimArq", "./bimarq.js"), Ta = b("PerfisAco", "./perfisaco.js"), Ua = b("BimPintar", "./bimpintar.js");
var Va = typeof Qa.avaliarFam === "function" ? Qa.avaliarFam : null;
var Wa = Ra && Va ? Ra.vaosDasParedes(Pa, Va) : {};
if (Qa.areaVaos) Object.keys(Qa.areaVaos).forEach(function (lb) { if (e(Qa.areaVaos[lb])) Wa[lb] = { areaVaos: Qa.areaVaos[lb] }; });
var Xa = b("BimGraute", "./bimgraute.js"), Ya = null;
try { if (Xa && Xa.calcular && l(Pa && Pa.caixas).some(function (lb) { return lb && lb.graute && lb.graute.ativo; })) Ya = Xa.calcular(Pa, Wa); } catch (lb) { Ya = null; }
var Za = ja(Pa, Qa), _a = va(Pa, Qa), $a = wa(Za, _a), ab = $a.avisos.slice();
var bb = za(Qa.projeto || {}), cb = ya(bb.globais);
bb.erros.forEach(function (lb) { ab.push(lb); }); cb.erros.forEach(function (lb) { ab.push(lb); });
var db = {}; Object.keys(cb.valores).forEach(function (lb) { if (e(cb.valores[lb])) db[lb] = cb.valores[lb]; });
var eb = {}; bb.parametros.forEach(function (lb) { lb.categorias.forEach(function (mb) { (eb[mb] = eb[mb] || []).push(Aa(lb)); }); });
var fb = {}, gb = {};
function hb(lb, mb, nb, ob) {
var pb = $[lb]; if (!pb || !pb.prefixo) return null;
var qb = lb + "|" + mb; if (gb[qb]) return gb[qb];
if (_a && _a[ob] && _a[ob].auto && !(nb && nb.valores && nb.valores.marcaTipo)) return (gb[qb] = _a[ob].auto);
var rb = fb[lb] || (fb[lb] = { n: 0, usadas: {} });
l(Ha(Pa)[lb]).forEach(function (sb) { if (sb.valores && sb.valores.marcaTipo) rb.usadas[m(sb.valores.marcaTipo)] = 1; });
if (nb && nb.valores && nb.valores.marcaTipo) return (gb[qb] = m(nb.valores.marcaTipo));
do { rb.n++; } while (rb.usadas[pb.prefixo + "-" + rb.n]);
rb.usadas[pb.prefixo + "-" + rb.n] = 1;
return (gb[qb] = pb.prefixo + "-" + rb.n);
}
var ib = {}, jb = [], kb = {};
Za.forEach(function (lb) {
var mb = lb.el, nb = $[lb.categoria], ob = null;
if (lb.origem === "familia" && Va) {
var pb = JSON.stringify([mb.famId, mb.tipoId, mb.inst]);
ob = o(ib, pb) ? ib[pb] : (ib[pb] = Va(mb.famId, mb.tipoId, mb.inst));
}
var qb = la(mb, lb.categoria === "lance" || lb.categoria === "patamar" ? "escada" : lb.categoria, ob);
var rb = Ia(Pa, lb.categoria, qb);
var sb = lb.origem === "familia" && mb.host && Pa ? (function () { var Eb = l(Pa.caixas).filter(function (Fb) { return Fb && String(Fb.id) === String(mb.host.id); })[0]; return Eb ? Eb.nivelId : null; })() : mb.nivelId;
var tb = {
el: mb, sub: lb.sub || null, cat: lb.categoria, reg: nb, av: ob,
m: lb.origem === "familia" || lb.origem === "ambiente" || lb.origem === "mep" || !Ra ? null : Ra.medidasDe(mb, Wa[mb.id] ? Wa[mb.id].areaVaos : 0, true),
areaVaos: Wa[mb.id] ? Wa[mb.id].areaVaos : 0,
camadas: lb.categoria === "parede" && Sa && mb.tipoParede ? Sa.camadasDe(mb, Wa[mb.id] ? Wa[mb.id].areaVaos : 0, Wa[mb.id] ? Wa[mb.id].aceitos : null) : null,
virada: lb.categoria === "parede" && Sa && Sa.areasVirada && mb.virar ? Sa.areasVirada(mb, Wa[mb.id] ? Wa[mb.id].aceitos : null) : null,
linhasLoc: Sa && Sa.LINHAS_LOC ? Sa.LINHAS_LOC : null,
pinturas: mb && (mb.pinturas || mb.revests) && Ua ? Ua.regioes(mb, Wa[mb.id] ? Wa[mb.id].aceitos : null) : null,
graute: lb.categoria === "parede" && Ya && mb ? Ya.paredes[mb.id] || null : null,
sec: (lb.categoria === "pilar" || lb.categoria === "viga") && mb.perfil && Sa ? Sa.secao(mb.perfil) : null,
catPerfil: (lb.categoria === "pilar" || lb.categoria === "viga") && mb.perfil && mb.perfil.cat && Ta ? Ta.obter(mb.perfil.cat) : null,
perfis: Sa ? Sa.PERFIS : {}, materiais: Sa ? Sa.MATERIAIS : {},
nivel: Ga(Qa.niveis, sb), nivelSup: Ga(Qa.niveis, lb.origem === "ambiente" ? (mb.calc && mb.calc.limiteSuperior) : mb.restricaoSuperior),
tipo: rb, tipoId: qb,
tipoNome: rb && rb.nome ? rb.nome : ma(mb, lb.categoria === "lance" || lb.categoria === "patamar" ? "escada" : lb.categoria, ob, Qa),
familiaNome: nb && nb.familia ? nb.familia : (lb.origem === "familia" ? (typeof Qa.nomeFam === "function" ? Qa.nomeFam(mb.famId) : null) || m(mb.famId) : (mb && mb._mep ? m(mb._mep.familia) : null)),
marcaAuto: $a.marcas[lb.id] || null, marcaDaPlanta: !!(_a && _a[lb.id] && (lb.categoria === "porta" || lb.categoria === "janela")),
marcaTipoAuto: hb(lb.categoria, qb, rb, lb.id),
ifcGuid: typeof Qa.ifcGuid === "function" ? Qa.ifcGuid(lb) : null,
globais: db
};
if (lb.origem !== "familia" && lb.origem !== "ambiente" && lb.origem !== "mep" && (lb.categoria === "pilar" || lb.categoria === "viga" || lb.categoria === "laje" || lb.categoria === "fundacao")) {
if (typeof Qa.concAco === "function" && lb.categoria !== "fundacao") { try { tb.concAco = Qa.concAco(lb.id); } catch (Eb) { tb.concAco = null; } }
if (typeof Qa.pesoUsuario === "function") tb.pesoUsuarioDe = Qa.pesoUsuario;
if (typeof Qa.nomeMaterialProj === "function" && mb && mb.materialProj) { try { tb.materialNome = Qa.nomeMaterialProj(mb.materialProj); } catch (Eb) { tb.materialNome = null; } }
}
if (lb.categoria === "patamar" && lb.sub && Sa) tb.subArea = Math.abs(Sa.areaSinal(l(lb.sub.pts).map(function (Eb) { return [Eb.x, Eb.z]; })));
var ub = (eb[lb.categoria] || []).slice();
if (lb.origem === "familia" && typeof Qa.familia === "function") {
var vb = Qa.familia(mb.famId), wb = vb ? b("FamAutoria", "./famautoria.js") : null;
ub = ub.concat(Da(vb)); if (wb) { tb.autoria = wb.de(vb); ub = ub.concat(Ca); }
}
var xb = null;
function yb() {
if (xb) return xb;
xb = {}; Object.keys(tb).forEach(function (Eb) { xb[Eb] = tb[Eb]; });
xb.m = lb.origem === "familia" || !Ra ? null : Ra.medidasDe(mb, Wa[mb.id] ? Wa[mb.id].areaVaos : 0);
xb.regua = true;
return xb;
}
var zb = Ja(lb.categoria, ub).filter(function (Eb) { return !Eb.so || (Eb.so === "conjunto" && !!(mb && mb.conjunto)) || (Eb.so === "concreto" && !!B(tb)); }).map(function (Eb) {
var Fb = Ka(Eb, tb), Gb = { def: Eb, valor: Fb, texto: Fa(Fb, Eb), usuario: Ma(Eb, tb) };
if (Eb.orc && e(Fb) && !(Eb.orcSoAco && !A(tb))) Gb.valorOrc = Ka(Eb, yb());
return Gb;
});
if (ob && ob.importada) {
var Ab = {};
zb.forEach(function (Eb) { var Fb = String(Eb.def.nome).toLowerCase() + "|" + Eb.def.lado; (Ab[Fb] = Ab[Fb] || []).push(Eb); });
var Bb = [];
Object.keys(Ab).forEach(function (Eb) {
var Fb = Ab[Eb]; if (Fb.length < 2) return;
var Gb = function (Ib) { return Ib.valor != null && Ib.valor !== ""; };
var Hb = Fb.filter(function (Ib) { return Ib.def.fonte !== "familia" && Gb(Ib) && (Ib.usuario || Ib.def.fonte === "derivado"); })[0] ||
Fb.filter(function (Ib) { return Ib.def.fonte === "familia"; })[0] || Fb[0];
Fb.forEach(function (Ib) { if (Ib !== Hb) Bb.push(Ib); });
});
if (Bb.length) zb = zb.filter(function (Eb) { return Bb.indexOf(Eb) < 0; });
}
var Cb = {}; zb.forEach(function (Eb) { Cb[Eb.def.id] = Eb; });
if (ob && ob.importada && l(ob.avisos).length) l(ob.avisos).forEach(function (Eb) { ab.push("Família importada (peça " + lb.id + "): " + Eb + "."); });
var Db = { id: lb.id, categoria: lb.categoria, nomeCategoria: nb ? nb.nome : lb.categoria, origem: lb.origem, hospedeiro: lb.hospedeiro || null,
tipoId: qb, tipoNome: tb.tipoNome, marca: Cb.ALL_MODEL_MARK ? Cb.ALL_MODEL_MARK.valor : null, params: zb, porId: Cb };
if (_a && _a[lb.id] && (lb.categoria === "porta" || lb.categoria === "janela")) Db.chaveMarca = _a[lb.id].chave;
jb.push(Db); kb[lb.id] = Db;
});
return { pecas: jb, porId: kb, avisos: ab, globais: cb.valores };
},
secoes: function (Pa, Qa) {
var Ra = (Qa && Qa.lado) || "instancia", Sa = {}, Ta = [];
l(Pa && Pa.params).forEach(function (Ua) {
if (Ra !== "todos" && Ua.def.lado !== Ra) return;
if (!Sa[Ua.def.grupo]) { Sa[Ua.def.grupo] = []; Ta.push(Ua.def.grupo); }
Sa[Ua.def.grupo].push(Ua);
});
Ta.sort(function (Ua, Va) {
var Wa = q.indexOf(Ua), Xa = q.indexOf(Va);
if (Wa < 0) Wa = q.length; if (Xa < 0) Xa = q.length;
return Wa - Xa;
});
return Ta.map(function (Ua) { return { grupo: Ua, itens: Sa[Ua] }; });
},
valor: function (Pa, Qa) { var Ra = Pa && Pa.porId && Pa.porId[Qa]; return Ra ? Ra.valor : undefined; },
texto: function (Pa, Qa) { var Ra = Pa && Pa.porId && Pa.porId[Qa]; return Ra ? Ra.texto : undefined; },
tipos: function (Pa, Qa, Ra) {
var Sa = [], Ta = {};
l(Ha(Pa)[Qa]).forEach(function (Ua) { Ta[Ua.id] = Sa.length; Sa.push({ id: Ua.id, nome: Ua.nome, valores: n(Ua.valores || {}), projeto: true, instancias: [] }); });
ja(Pa, Ra).forEach(function (Ua) {
if (Ua.categoria !== Qa) return;
var Va = Ua.origem === "familia" && Ra && Ra.avaliarFam ? Ra.avaliarFam(Ua.el.famId, Ua.el.tipoId, Ua.el.inst) : null;
var Wa = la(Ua.el, Qa, Va);
if (!o(Ta, Wa)) { Ta[Wa] = Sa.length; Sa.push({ id: Wa, nome: ma(Ua.el, Qa, Va, Ra), valores: {}, projeto: false, instancias: [] }); }
Sa[Ta[Wa]].instancias.push(Ua.id);
});
return Sa;
},
editarTipo: function (Pa, Qa, Ra, Sa, Ta, Ua) {
if (!$[Qa] || $[Qa].virtual || $[Qa].semTipo) return { ok: false, motivo: "Categoria sem tipo editável: " + Qa + "." };
var Va = Sa || {}, Wa = Object.keys(Va).filter(function (_a) { return !p(Va[_a]); });
if (Wa.length) return { ok: false, motivo: "Valor de tipo tem de ser simples (número, texto, sim/não): " + Wa.join(", ") + "." };
if ((Qa === "pilar" || Qa === "viga") && (Va.perfil || Va.forma) && !oa(Va)) return { ok: false, motivo: "Perfil não encontrado ou medidas inválidas." };
var Xa = Oa.tipos(Pa, Qa, Ua), Ya = Xa.filter(function (_a) { return String(_a.id) === String(Ra); })[0];
if (!Ya) return { ok: false, motivo: "Tipo não encontrado: " + Ra + "." };
var Za = { op: "ajustarTipo", categoria: Qa, tipoId: String(Ra) };
if (!Ya.projeto) {
Za.tipoId = Oa.novoTipoId(Pa, Qa, Ta || Ya.nome);
Za.nome = String(Ta || Ya.nome).slice(0, 80);
Za.ids = Ya.instancias.slice();
} else if (Ta) Za.nome = String(Ta).slice(0, 80);
if (Object.keys(Va).length) Za.valores = n(Va);
return { ok: true, op: Za, instancias: Ya.instancias.slice() };
},
criarTipo: function (Pa, Qa, Ra, Sa, Ta) {
if (!$[Qa] || $[Qa].virtual || $[Qa].semTipo) return { ok: false, motivo: "Categoria sem tipo editável: " + Qa + "." };
if (!m(Ra).trim()) return { ok: false, motivo: "O tipo precisa de nome." };
var Ua = { op: "ajustarTipo", categoria: Qa, tipoId: Oa.novoTipoId(Pa, Qa, Ra), nome: String(Ra).trim().slice(0, 80) };
if (Sa && Object.keys(Sa).length) Ua.valores = n(Sa);
if (l(Ta).length) Ua.ids = l(Ta).map(String);
return { ok: true, op: Ua };
},
novoTipoId: function (Pa, Qa, Ra) {
var Sa = Qa + "-" + (m(Ra).toLowerCase().normalize ? m(Ra).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "") : m(Ra).toLowerCase()).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 30);
var Ta = {}; l(Ha(Pa)[Qa]).forEach(function (Wa) { Ta[Wa.id] = 1; });
var Ua = Sa || Qa + "-tipo", Va = 2;
while (Ta[Ua]) Ua = Sa + "-" + (Va++);
return Ua;
},
opMarcar: function (Pa, Qa, Ra) {
var Sa = Pa && Pa.porId && Pa.porId[Qa];
if (!Sa) return { ok: false, motivo: "Peça não encontrada: " + Qa + "." };
if ($[Sa.categoria] && $[Sa.categoria].virtual) return { ok: false, motivo: "Lance e patamar levam a marca da escada." };
var Ta = m(Ra).trim().slice(0, 24);
if (Ta) {
var Ua = l(Pa.pecas).filter(function (Va) { return Va.id !== Qa && Va.categoria === Sa.categoria && Va.marca === Ta && !(Sa.chaveMarca && Sa.chaveMarca === Va.chaveMarca); })[0];
if (Ua) return { ok: false, motivo: "A marca \"" + Ta + "\" já é de outra peça (" + Ua.id + ") em " + Sa.nomeCategoria + (Sa.chaveMarca ? ", de outro modelo ou medida." : ".") };
}
return { ok: true, op: { op: "marcar", id: Sa.id, marca: Ta } };
},
opRenumerar: function (Pa, Qa) {
var Ra = $[Qa]; if (!Ra || !Ra.prefixo) return { ok: false, motivo: "Categoria sem marca: " + Qa + "." };
var Sa = {}, Ta = 0;
l(Pa && Pa.pecas).forEach(function (Ua) { if (Ua.categoria === Qa) { Ta++; Sa[Ua.id] = Ua.chaveMarca ? "" : Ra.prefixo + ua(Ta); } });
if (!Ta) return { ok: false, motivo: "Nenhuma peça em " + Ra.nome + "." };
return { ok: true, op: { op: "marcar", marcas: Sa } };
},
marcasAuto: function (Pa, Qa) { return wa(ja(Pa, Qa), va(Pa, Qa)); },
sanearProjeto: za,
avaliarGlobais: ya,
aplicarOp: function (Pa, Qa) {
if (!Pa || !Qa) return false;
var Ra = b("BimEdit", "./bimedit.js");
if (Ra && Ra.opParamValida && !Ra.opParamValida(Pa)) return false;
var Sa = Qa.param || (Qa.param = { tipos: {}, ordem: {} });
if (Pa.op === "ajustarTipo") {
var Ta = String(Pa.categoria), Ua = String(Pa.tipoId);
if (!$[Ta] || $[Ta].virtual || $[Ta].semTipo) return false;
var Va = Sa.tipos[Ta] || (Sa.tipos[Ta] = {}), Wa = Sa.ordem[Ta] || (Sa.ordem[Ta] = []);
if (Pa.apagar === true) {
if (!Va[Ua]) return false;
var Xa = ["caixas", "fams", "cobs", "vols", "forros"].some(function ($a) { var ab = Qa[$a] || {}; return Object.keys(ab).some(function (bb) { return ab[bb] && ab[bb].tipoNomeado === Ua && (ra(ab[bb]) === Ta || ab[bb].famId != null); }); });
if (Xa) return false;
delete Va[Ua]; Sa.ordem[Ta] = Wa.filter(function ($a) { return $a !== Ua; });
return true;
}
var Ya = Va[Ua];
if (!Ya) { Ya = Va[Ua] = { id: Ua, nome: Ua, valores: {} }; Wa.push(Ua); }
if (Pa.nome != null && m(Pa.nome).trim()) Ya.nome = m(Pa.nome).trim().slice(0, 80);
if (Pa.valores) Object.keys(Pa.valores).forEach(function ($a) {
var ab = Pa.valores[$a];
if (ab === null) delete Ya.valores[$a]; else Ya.valores[$a] = typeof ab === "string" ? ab.slice(0, 300) : ab;
});
l(Pa.ids).forEach(function ($a) { var ab = qa(Qa, $a); if (ab && (ra(ab) === Ta || (ab.famId != null && Qa.fams && Qa.fams[$a] === ab))) ab.tipoNomeado = Ua; });
return true;
}
if (Pa.op === "marcar") {
if (Pa.marcas) {
Object.keys(Pa.marcas).forEach(function ($a) { var ab = qa(Qa, $a); if (!ab) return; var bb = m(Pa.marcas[$a]).trim().slice(0, 24); if (bb) { ab.marca = bb; ab.marcaLote = true; } else { delete ab.marca; delete ab.marcaLote; } });
return true;
}
var Za = qa(Qa, Pa.id); if (!Za) return false;
sa.forEach(function ($a) {
if (Pa[$a] == null) return;
if ($a === "marca") delete Za.marcaLote;
var ab = m(Pa[$a]).trim().slice(0, ta[$a]);
if (ab) Za[$a] = ab; else delete Za[$a];
});
if (Pa.params) {
var _a = Za.params || (Za.params = {});
Object.keys(Pa.params).forEach(function ($a) { if (Pa.params[$a] === null) delete _a[$a]; else _a[$a] = typeof Pa.params[$a] === "string" ? Pa.params[$a].slice(0, 300) : Pa.params[$a]; });
}
return true;
}
return false;
},
antesDerivar: function (Pa, Qa) {
if (!Pa || !Pa.param || !Qa) return;
var Ra = Pa.param, Sa = {};
Object.keys(Ra.tipos).forEach(function (Ta) { Sa[Ta] = Ra.ordem[Ta].map(function (Ua) { return n(Ra.tipos[Ta][Ua]); }); });
l(Qa.caixas).forEach(function (Ta) {
var Ua = ra(Ta); if (!Ua || !Ra.tipos[Ua]) return;
var Va = Ra.tipos[Ua][la(Ta, Ua, null)];
if (Va) pa(Ta, Ua, Va);
});
l(Qa.familias).forEach(function (Ta) {
if (!Ta || Ta.tipoNomeado == null) return;
var Ua = null;
Object.keys(Ra.tipos).forEach(function (Va) {
var Wa = Ra.tipos[Va][String(Ta.tipoNomeado)]; if (!Wa || !Wa.valores) return;
Object.keys(Wa.valores).forEach(function (Xa) { if (Xa.indexOf("fam:") === 0 && Wa.valores[Xa] !== null) { Ua = Ua || {}; Ua[Xa.slice(4)] = Wa.valores[Xa]; } });
});
if (Ua) { Ta.inst = Ta.inst || {}; Ta.inst.$tipo = Ua; }
});
Qa.projeto = { tipos: Sa };
}
};
a.BimParam = Oa;
if (typeof module !== "undefined" && module.exports) module.exports = Oa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
