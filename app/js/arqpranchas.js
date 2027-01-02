/*RA:62452d5591a8b41ebadc6806bbeff744:913c3179246ad8564779b77286dc804a*/
(function (a) {
"use strict";
function b(gb, hb) {
if (a[gb]) return a[gb];
if (typeof require === "function") { try { return require(hb); } catch (ib) { } }
return null;
}
function c() { return b("Prancha", "./prancha.js"); }
function d() { return b("AcoPranchas", "./acopranchas.js"); }
function e() { return b("ArqDesenho", "./arqdesenho.js"); }
function f() { return b("ArqEstilo", "./arqestilo.js"); }
function g() { return b("ArqModelo", "./arqmodelo.js"); }
function h() { return b("ArqIndices", "./arqindices.js"); }
function i() { return b("ArqPlantas", "./arqplantas.js"); }
function j() { return b("ArqCortes", "./arqcortes.js"); }
function k() { return b("ArqQuadros", "./arqquadros.js"); }
function l() { return b("ArqInteriores", "./arqinteriores.js"); }
function m() { return b("ArqGeo", "./arqgeo.js"); }
function n() { return b("ArqDetalhes", "./arqdetalhes.js"); }
function o() { return b("BimFases", "./bimfases.js"); }
function p() { return b("BimEdit", "./bimedit.js"); }
function q() { return b("SvgPdf", "./svgpdf.js"); }
function r() { return b("BimDxf", "./bimdxf.js"); }
function s() { return b("ArqDiagrama", "./arqdiagrama.js"); }
function t() { return b("ArqExecutiva", "./arqexecutiva.js"); }
function u(gb) { return Array.isArray(gb) ? gb : []; }
function v(gb) { return gb == null ? "" : String(gb); }
function w(gb, hb) { var ib = Number(gb); return gb != null && gb !== "" && isFinite(ib) ? ib : hb; }
function x(gb) { return (typeof gb === "number" && isFinite(gb)) ? String(Math.round(gb * 1000) / 1000) : "NaN"; }
function y(gb) { return v(gb).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function z(gb) { return ("0" + gb).slice(-2); }
function A() { var gb = new Date(); return z(gb.getDate()) + "/" + z(gb.getMonth() + 1) + "/" + gb.getFullYear(); }
function B() { return f() ? f().FONTE.css : "Verdana, Arial, sans-serif"; }
var C = "#c00000";
var D = ["situacao", "existente", "demolir", "layout", "cobertura", "forro", "cortes", "fachadas", "piso", "quadros", "humanizada", "renders"];
var E = { situacao: "Situação e implantação (índices, recuos, norte)", existente: "Planta existente (cotada)", demolir: "Planta de demolir / construir (convenção de reforma)",
layout: "Planta proposta / layout (cotas, ambientes, esquadrias)", cobertura: "Planta de cobertura", forro: "Planta de forro", cortes: "Cortes AA e BB", fachadas: "Fachadas",
piso: "Paginação de piso", quadros: "Quadros: esquadrias, acabamentos e lista de folhas", humanizada: "Planta humanizada (apresentação ao cliente)", renders: "Renders: fotos do modelo 3D (planta e perspectivas), no fim do caderno", executiva: "Folha executiva de cortes (dois cortes completos, perspectivado e 3D, detalhe 1:25, quadros e legenda)" };
var F = { situacao: "SITUAÇÃO E IMPLANTAÇÃO", existente: "PLANTA EXISTENTE", demolir: "PLANTA DE DEMOLIR E CONSTRUIR", layout: "PLANTA BAIXA PROPOSTA - LAYOUT", cobertura: "PLANTA DE COBERTURA",
forro: "PLANTA DE FORRO", cortes: "CORTES AA E BB", fachadas: "FACHADAS", piso: "PAGINAÇÃO DE PISO", quadros: "QUADRO DE ESQUADRIAS E ACABAMENTOS", humanizada: "PLANTA HUMANIZADA", renders: "IMAGENS DO MODELO 3D (RENDERS)",
esquadrias: "PLANTA-BAIXA DE ESQUADRIAS", executiva: "CORTES, DETALHE, CORTE PERSPECTIVADO E 3D, QUADROS E LEGENDA" };
var G = ["AUTO", "A0", "A1", "A2", "A3"];
function H() {
var gb = {}; D.forEach(function (hb) { gb[hb] = true; });
gb.capa = true;
return { jogo: "executivo", formato: "AUTO", arranjo: "auto", fixos: {}, formatosFolha: {}, escala: "auto", prefixo: "ARQ", revisao: "R00", descricaoRevisao: "EMISSÃO INICIAL - PROJETO EXECUTIVO", conjuntos: gb, interiores: { ativo: false, ambientes: null, prefixo: "INT", formato: "AUTO" },
municipio: "", limites: { nome: "", ocupacaoMax: null, permeavelMin: null, aproveitamentoMax: null, conferir: false }, rua: "", cotasInternas: true, beiralNaProjecao: false, fatores: { deckVazado: 1 } };
}
function I(gb) {
var hb = H(), ib = gb || {}, jb = {};
jb.jogo = { legal: "legal", bombeiro: "bombeiro", acessibilidade: "acessibilidade", escadas: "escadas" }[v(ib.jogo).toLowerCase()] || "executivo";
jb.formato = G.indexOf(v(ib.formato).toUpperCase()) >= 0 ? v(ib.formato).toUpperCase() : hb.formato;
jb.arranjo = v(ib.arranjo).toLowerCase() === "serie" ? "serie" : "auto";
jb.fixos = {}; Object.keys(ib.fixos && typeof ib.fixos === "object" ? ib.fixos : {}).forEach(function (rb) { var sb = ib.fixos[rb]; if (sb && isFinite(+sb.folha) && isFinite(+sb.x) && isFinite(+sb.y)) jb.fixos[rb] = { folha: Math.max(1, Math.round(+sb.folha)), x: +sb.x, y: +sb.y }; });
jb.arranjoFormato = G.indexOf(v(ib.arranjoFormato).toUpperCase()) > 0 ? v(ib.arranjoFormato).toUpperCase() : null;
jb.formatosFolha = {}; Object.keys(ib.formatosFolha && typeof ib.formatosFolha === "object" ? ib.formatosFolha : {}).forEach(function (rb) { var sb = v(ib.formatosFolha[rb]).toUpperCase(); if (/^[1-9][0-9]{0,1}$/.test(rb) && ["A0", "A1", "A2", "A3", "A4"].indexOf(sb) >= 0) jb.formatosFolha[rb] = sb; });
jb.escala = ib.escala === "auto" || ib.escala == null ? "auto" : (isFinite(+ib.escala) && +ib.escala > 0 ? +ib.escala : "auto");
jb.prefixo = (v(ib.prefixo).trim() || hb.prefixo).toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 12) || hb.prefixo;
jb.revisao = (v(ib.revisao).trim() || hb.revisao).toUpperCase();
jb.descricaoRevisao = v(ib.descricaoRevisao).trim() || hb.descricaoRevisao;
jb.conjuntos = {}; D.forEach(function (rb) { jb.conjuntos[rb] = !ib.conjuntos || ib.conjuntos[rb] !== false; });
jb.conjuntos.esquadrias = !!(ib.conjuntos && ib.conjuntos.esquadrias === true);
jb.conjuntos.capa = !!(ib.conjuntos && ib.conjuntos.capa === true);
jb.conjuntos.executiva = !!(ib.conjuntos && ib.conjuntos.executiva === true);
var kb = ib.interiores && typeof ib.interiores === "object" ? ib.interiores : {};
var lb = {}; Object.keys(kb.folhas && typeof kb.folhas === "object" ? kb.folhas : {}).forEach(function (rb) { lb[rb] = !!kb.folhas[rb]; });
jb.interiores = { ativo: kb.ativo === true, ambientes: Array.isArray(kb.ambientes) ? kb.ambientes.map(String) : null, folhas: lb, prefixo: (v(kb.prefixo).trim() || "INT").toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 12) || "INT",
formato: ["AUTO", "A3", "A2", "A1", "A0"].indexOf(v(kb.formato).toUpperCase()) >= 0 ? v(kb.formato).toUpperCase() : "AUTO" };
jb.municipio = v(ib.municipio).trim();
var mb = ib.limites && typeof ib.limites === "object" ? ib.limites : {};
jb.limites = { nome: v(mb.nome), ocupacaoMax: mb.ocupacaoMax != null && mb.ocupacaoMax !== "" && isFinite(+mb.ocupacaoMax) ? +mb.ocupacaoMax : null, permeavelMin: mb.permeavelMin != null && mb.permeavelMin !== "" && isFinite(+mb.permeavelMin) ? +mb.permeavelMin : null,
aproveitamentoMax: mb.aproveitamentoMax != null && mb.aproveitamentoMax !== "" && isFinite(+mb.aproveitamentoMax) ? +mb.aproveitamentoMax : null, conferir: !!mb.conferir };
jb.rua = v(ib.rua).trim(); jb.cotasInternas = ib.cotasInternas !== false; jb.beiralNaProjecao = !!ib.beiralNaProjecao;
if (ib.legal && typeof ib.legal === "object") { var nb = b("LegalMun", "./legalmun.js"); jb.legal = nb ? nb.normalizar(ib.legal) : ib.legal; }
if (ib.bombeiro && typeof ib.bombeiro === "object") { var ob = b("Pscip", "./pscip.js"); jb.bombeiro = ob ? ob.normalizar(ib.bombeiro) : ib.bombeiro; }
if (ib.acessibilidade && typeof ib.acessibilidade === "object") { var pb = b("AcsFolhas", "./acsfolhas.js"); jb.acessibilidade = pb ? pb.normalizar(ib.acessibilidade) : ib.acessibilidade; }
if (ib.escadas && typeof ib.escadas === "object") { var qb = b("EscFolhas", "./escfolhas.js"); jb.escadas = qb ? qb.normalizar(ib.escadas) : ib.escadas; }
jb.fatores = { deckVazado: ib.fatores && isFinite(+ib.fatores.deckVazado) ? +ib.fatores.deckVazado : 1 };
return jb;
}
var J = ["situacao", "demolir", "layout", "cortes", "fachadas"];
function K(gb) {
if (!gb || gb.jogo !== "legal") return gb;
var hb = {}; Object.keys(gb).forEach(function (ib) { hb[ib] = gb[ib]; });
hb.conjuntos = {}; D.forEach(function (ib) { hb.conjuntos[ib] = J.indexOf(ib) >= 0 && gb.conjuntos[ib] !== false; });
hb.conjuntos.esquadrias = false; hb.conjuntos.capa = false;
hb.interiores = { ativo: false, ambientes: null, folhas: {}, prefixo: gb.interiores ? gb.interiores.prefixo : "INT", formato: "AUTO" };
if (hb.prefixo === "ARQ") hb.prefixo = "LEG";
return hb;
}
var L = { legal: "Arquitetura - projeto legal", executivo: "Arquitetura - projeto executivo" };
function M(gb) { var hb = v(gb); return hb.normalize ? hb.normalize("NFD").replace(/[̀-ͯ]/g, "") : hb; }
function N(gb, hb) { var ib = M(gb).toUpperCase().replace(/\s+/g, "-").replace(/[^A-Z0-9-]/g, "").replace(/-+/g, "-").replace(/^-+|-+$/g, ""); return ib || hb; }
function O(gb) { var hb = /(\d+)/.exec(v(gb)); return "R" + (hb ? z(Math.min(99, +hb[1])) : "00"); }
function P(gb, hb, ib) { return "PE_" + N(gb, "CLIENTE") + "_" + N(hb, "PRANCHA") + "_" + O(ib); }
function Q(gb, hb) {
var ib = o(), jb = { novo: {}, demolido: {} };
if (!ib) return jb;
var kb = ib.lista(gb), lb = hb.fase;
ib.pecas(gb, { categoriaFam: g().categoriaFam }).forEach(function (mb) {
var nb = ib.statusDe(mb.el, lb, kb); if (nb === "novo") jb.novo[mb.id] = 1; else if (nb === "demolido") jb.demolido[mb.id] = 1;
});
u(gb.telhados).concat(u(gb.forros)).forEach(function (mb) { if (mb && mb.id != null) { var nb = ib.statusDe(mb, lb, kb); if (nb === "novo") jb.novo[String(mb.id)] = 1; else if (nb === "demolido") jb.demolido[String(mb.id)] = 1; } });
return jb;
}
function R(gb, hb, ib) {
var jb = p(); if (!jb || !u(gb.ops).length) return null;
var kb = u(gb.ops).filter(function (lb) {
if (!lb) return false;
if (lb.id != null && hb[String(lb.id)] && lb.op !== "ambiente" && lb.op !== "ajustarAmbiente") return false;
if (lb.host && lb.host.id != null && hb[String(lb.host.id)]) return false;
return true;
});
try { return jb.aplicar(kb, ib); } catch (lb) { return null; }
}
function S(gb, hb, ib, jb) {
var kb = g(), lb = Q(gb.estado, hb), mb = null, nb = null, ob = gb.estado;
if (Object.keys(lb.demolido).length || Object.keys(lb.novo).length) {
var pb = R(gb, lb.demolido), qb = R(gb, lb.novo);
if (pb) { nb = kb.extrair({ estado: pb, avaliarFam: gb.avaliarFam, codigosEsq: hb.codigosEsq }, ib); ob = pb; }
if (qb) mb = kb.extrair({ estado: qb, avaliarFam: gb.avaliarFam, codigosEsq: hb.codigosEsq }, ib);
if (!pb || !qb) jb.push("Sem a lista de operações do modelo (ops): os ambientes das plantas existente e proposta saem do modelo inteiro, sem refazer o contorno pelas paredes que ficam.");
}
return { antes: mb || hb, depois: nb || hb, estadoDepois: ob };
}
var T = [50, 75, 100, 125, 150];
function U(gb, hb) {
var ib = m(), jb = [], kb = [];
function lb(mb) { u(mb).forEach(function (nb) { jb.push(nb[0]); kb.push(nb[1]); }); }
gb.paredes.forEach(function (mb) { if (!(hb && mb.muro)) lb(mb.pts); }); gb.pilares.forEach(function (mb) { lb(mb.pts); }); gb.lajes.forEach(function (mb) { lb(mb.pts); });
gb.telhados.forEach(function (mb) { lb(mb.pBeiral || mb.pts); });
if (!jb.length) return gb.caixa;
void ib;
return [Math.min.apply(null, jb), Math.min.apply(null, kb), Math.max.apply(null, jb), Math.max.apply(null, kb)];
}
function V(gb, hb, ib, jb) {
var kb = e(), lb = 1000 / ib, mb = gb.area, nb = kb.K.margemCotas;
return (hb[2] - hb[0]) * lb + 2 * nb + 12 <= mb.w && (hb[3] - hb[1]) * lb + 2 * nb + 16 + 34 + (jb || 0) <= mb.h;
}
function W(gb, hb, ib) {
var jb = 1000 / ib, kb = gb.area, lb = hb.caixa[2] - hb.caixa[0] + 1.8, mb = 0;
hb.paredes.forEach(function (nb) { mb = Math.max(mb, nb.topo); }); hb.telhados.forEach(function (nb) { mb = Math.max(mb, nb.cotaCumeeira); });
return lb * jb + 44 <= kb.w / 2 - 4 && (mb + 0.3) * jb + 32 <= kb.h / 2 - 2;
}
function X(gb, hb, ib, jb) {
var kb = c(), lb = U(gb), mb = hb.formato === "AUTO" ? ["A2", "A1", "A0"] : [hb.formato], nb = hb.escala === "auto" ? T : [hb.escala];
var ob = null;
for (var pb = 0; pb < nb.length && !ob; pb++) for (var qb = 0; qb < mb.length && !ob; qb++) {
var rb = kb.geometria(mb[qb], "paisagem", "RA");
if (V(rb, lb, nb[pb]) && (hb.formato !== "AUTO" || W(rb, gb, Math.max(nb[pb], 75)))) ob = { formato: mb[qb], escala: nb[pb], caixa: lb };
}
if (!ob) {
var sb = mb[mb.length - 1], tb = nb[nb.length - 1];
ob = { formato: sb, escala: tb, caixa: lb, estourou: true };
ib.push("A planta não cabe em " + sb + " nem em 1:" + tb + ": use a folha maior ou reduza a escala (a planta sai cortada pela moldura).");
} else if (hb.formato === "AUTO" && hb.escala === "auto" && ob.escala !== 50) ib.push("A planta saiu em 1:" + ob.escala + " (1:50 não cabe em " + ob.formato + "): use A0 para 1:50.");
if (jb && hb.escala === "auto" && !ob.estourou && ob.escala === 50) {
var ub = kb.geometria(ob.formato, "paisagem", "RA"), vb = u(gb.ambientes).length, wb = e().K.margemCotas, xb = U(gb, true);
var yb = V(ub, xb, 25, 40 + (vb + 2) * 5.5), zb = V(ub, xb, 25, 0) && (xb[2] - xb[0]) * 40 + 2 * wb + 12 + 140 <= ub.area.w;
if (yb || zb) {
ob.escala = 25;
if (!V(ub, lb, 25, 40 + (vb + 2) * 5.5)) { ob.caixa = xb; ob.semMuros = true; ib.push("Plantas em 1:25: o muro de divisa e a cadeia do lote não cabem nessa escala e ficam na planta de situação e nas fachadas."); }
}
}
return ob;
}
function Y(gb, hb) {
var ib = gb.terreno && gb.terreno.contorno ? m().bbox(gb.terreno.contorno) : null, jb = hb.area, kb = Math.min(176, Math.max(140, jb.w * 0.34)), lb = [100, 125, 150, 200, 250, 300, 400, 500, 750, 1000];
if (!ib) return 200;
for (var mb = 0; mb < lb.length; mb++) { var nb = 1000 / lb[mb]; if ((ib[2] - ib[0]) * nb + 70 <= jb.w - kb - 10 && (ib[3] - ib[1]) * nb + 100 <= jb.h) return lb[mb]; }
return lb[lb.length - 1];
}
function Z() {
var gb = e().conv();
return [{ t: gb.demolido.rotulo, fill: gb.demolido.fill, tracejado: gb.demolido.tracejado }, { t: gb.novo.rotulo, fill: gb.novo.fill }, { t: gb.existente.rotulo, fill: gb.existente.fill }];
}
var _ = [
"Cotas, níveis e áreas em metros / metros quadrados. Níveis referidos ao piso acabado do térreo (±0,00).",
"Prevalecem as cotas sobre o desenho. Conferir no local todas as medidas existentes antes de executar.",
"Representação conforme a NBR 6492 (projetos de arquitetura); simbologia da RA Engenharia."
];
function $() {
var gb = f() && f().visual && f().visual.cota.ver ? { mm: "milímetros", cm: "centímetros" }[f().visual.cota.unidade] : null; if (!gb) return _;
return ["Cotas em " + gb + "; níveis e áreas em metros / metros quadrados. Níveis referidos ao piso acabado do térreo (±0,00)."].concat(_.slice(1));
}
var aa = { situacao: "SITUAÇÃO", cobertura: "COBERTURA", forro: "FORRO", piso: "PISO", layout: "LAYOUT", existente: "EXISTENTE", demolir: "DEMOLIR/CONSTRUIR" };
function ba(gb, hb) {
if (!(hb.tipos && hb.tipos.length)) return da(gb, hb);
var ib = hb.defs && hb.defs.length ? hb.defs : hb.tipos.map(function (qb) { return { id: hb.id, tipo: qb, numero: hb.numero }; }), jb = [], kb = null, lb = [], mb = {};
ib.forEach(function (qb) {
da(gb, qb).forEach(function (rb) {
if (rb.titulo === "NOTAS GERAIS") { kb = rb; return; }
if (rb.titulo === "PENDÊNCIAS") { lb = lb.concat(rb.itens); return; }
var sb = (rb.titulo || "#quadro") + "|" + JSON.stringify(rb.itens || rb.quadro);
if (mb[sb]) return; mb[sb] = 1;
rb._tipo = qb.tipo; jb.push(rb);
});
});
var nb = {}; jb.forEach(function (qb) { if (qb.titulo) nb[qb.titulo] = (nb[qb.titulo] || 0) + 1; });
jb.forEach(function (qb) { if (qb.titulo && nb[qb.titulo] > 1) qb.titulo = qb.titulo + " - " + (aa[qb._tipo] || v(qb._tipo).toUpperCase()); });
if (kb) jb.push(kb);
var ob = {}, pb = []; lb.forEach(function (qb) { var rb = qb && typeof qb === "object" ? qb.t : qb; if (!ob[rb]) { ob[rb] = 1; pb.push(qb); } });
if (pb.length) jb.push({ titulo: "PENDÊNCIAS", itens: pb.slice(0, 8) });
return jb;
}
function ca(gb, hb) {
var ib = gb.dados, jb = [], kb = function (sb) { return hb === "existente" ? (sb.status === "existente" || sb.status === "demolido") : (hb === "demolir" ? true : sb.status !== "demolido"); };
var lb = u(ib.paredes).filter(kb), mb = lb.filter(function (sb) { return sb.muro; }), nb = lb.filter(function (sb) { return !sb.muro; });
var ob = hb === "layout" && !!(gb.vista && gb.vista.daTela);
if (nb.length) jb.push(hb === "demolir" ? "Parede: a cor diz a fase (quadro de legendas acima); contorno preto." : (f() && f().visual ? "Parede cortada: na cor do modelo de vista, com contorno; encontros fechados (emendados)." : (ob ? "Parede cortada: branca por dentro com contorno preto; concreto em cinza;" : "Parede cortada: poché cinza com contorno preto;") + " encontros fechados (emendados)."));
if (mb.length) jb.push((f() && f().visual ? "Muro de divisa: na cor da parede cortada, com o rótulo MURO H= (altura do modelo)." : (ob ? "Muro de divisa: contorno preto, com" : "Muro de divisa: poché cinza, com") + " o rótulo MURO H= (altura do modelo)."));
if (u(ib.pilares).filter(kb).length && !(gb.cfg && gb.cfg.jogo === "legal")) jb.push("Pilar: quadrado ou retângulo cheio na seção do modelo.");
var pb = u(ib.vaos).filter(kb), qb = pb.filter(function (sb) { return sb.tipo === "porta"; }).length, rb = pb.filter(function (sb) { return sb.tipo === "janela"; }).length;
if (qb) jb.push("Porta (P01, P02…): vão aberto na parede, folha a 90° e arco do giro; a mão e o lado vêm da família.");
if (rb) jb.push("Janela (J01, J02…): vão aberto na parede com os traços do caixilho.");
if (hb === "layout" && u(ib.moveis).filter(kb).length) jb.push(ob ? "Linha fina: mobiliário e louças do modelo." : f() && f().grafico ? "Linha fina cinza: mobiliário e louças do modelo." : "Linha fina cinza: mobiliário e louças pela pegada do modelo.");
if (hb === "layout" && gb.vista) jb.push("Linha tracejada: projeção do que está acima do corte (laje, viga, beiral).");
if (hb === "layout" && u(ib.telhados).some(function (sb) { return sb.status !== "demolido" && u(sb.pBeiral).length >= 3; })) jb.push("Linha tracejada: projeção do beiral.");
if (hb === "layout" && u(gb.cortes).length) jb.push((f() && f().visual ? "Círculo com ponta cheia: marca do plano de corte e do sentido em que se olha." : "Círculo com seta: marca do plano de corte e do sentido em que se olha."));
if (u(((hb === "existente" ? gb.antes : gb.depois) || ib).ambientes).length) jb.push("Nome e área (m²) de cada ambiente; nível do piso acabado em m.");
return jb;
}
function da(gb, hb) {
var ib = [];
if (hb.tipo === "demolir") ib.push({ quadro: { itens: Z() } });
if (hb.tipo === "layout" || hb.tipo === "existente" || hb.tipo === "demolir") { var jb = ca(gb, hb.tipo); if (jb.length) ib.push({ titulo: "LEGENDA DOS ELEMENTOS", itens: jb }); }
if (hb.tipo === "layout" || hb.tipo === "existente" || hb.tipo === "demolir") ib.push({ titulo: "SÍMBOLOS", itens: ["P01, P02… portas e J01, J02… janelas" + (gb.numeroDe("quadros") === "(não gerada)" ? "." : ": ver o quadro de esquadrias (folha " + gb.numeroDe("quadros") + ")."), "AA e BB: planos de corte" + (gb.numeroDe("cortes") === "(não gerada)" ? "." : " (folha " + gb.numeroDe("cortes") + ").")] });
var kb = !!(f() && f().grafico);
if (hb.tipo === "cobertura" && kb && !u(gb.dados.telhados).some(function (mb) { return mb.status !== "demolido"; })) ib.push({ titulo: "LEGENDA", itens: ["Cobertura vista de cima: lajes, platibandas e marquises do modelo.", "Nível: face de cima da laje."].concat(u(gb.dados.calhas).length ? ["Retângulo tracejado junto à platibanda: calha embutida. Círculo cheio: descida pluvial."] : []) });
else if (hb.tipo === "cobertura") ib.push({ titulo: "LEGENDA", itens: ["Linha grossa: cumeeira. Linha média: espigão e rincão. Tracejado: beiral e projeção das paredes.", "Seta e %: sentido e inclinação do caimento de cada água."].concat(u(gb.dados.calhas).length ? ["Retângulo tracejado junto à platibanda: calha embutida. Círculo cheio: descida pluvial. Quadrado: buzinote e ladrão da área técnica (laje descoberta com caimento de 1 % para eles)."] : []) });
if (hb.tipo === "forro" && kb && !u(gb.depois.forros).length) ib.push({ titulo: "LEGENDA", itens: ["Círculo com cruz: luminária de teto.", "PD: pé-direito, do piso acabado ao forro.", "Tipo de forro: o acabamento de teto de cada ambiente."] });
else if (hb.tipo === "forro") ib.push({ titulo: "LEGENDA", itens: ["Círculo com cruz: luminária de teto.", "Linha tracejada interna: sanca (recuo de 15 cm do contorno do forro).", "Nível: face de baixo do forro acabado."] });
if (hb.tipo === "piso") ib.push({ titulo: "LEGENDA", itens: [kb ? "Linha clara: peça inteira. Linha escura: peça cortada." : "Linha cheia: peça inteira. Linha vermelha: peça cortada.", "Quantidade com reserva de 10 % (receita da paginação do ambiente)."] });
if (hb.tipo === "situacao") ib.push({ titulo: "LEGENDA", itens: ["Linha traço-ponto: divisa do lote.", "Hachura verde: área permeável (solo natural).", kb ? "Edificação e jardim vistos de cima." : "Cobertura vista de cima, edificação tracejada por baixo."] });
if (hb.tipo === "int-planta") ib.push({ titulo: "SÍMBOLOS", itens: ["Marcador de vista: a letra é a vista e PR nn é a folha onde ela está.", "Linha tracejada: armário aéreo em projeção.", "Cotas de posição: da parede até a marcenaria, a partir do canto."] });
if (hb.tipo === "int-vistas") ib.push({ titulo: "NOTAS DE MATERIAL", itens: ["Cada nota sai dos parâmetros de material da família do móvel.", "Texto em vermelho: dado que o modelo não traz; informar antes de emitir."] });
if (hb.tipo === "int-cortes") ib.push({ titulo: "CORTES 1:20", itens: ["Seção da peça no plano do marcador de corte; a parede fica ao fundo.", "Cotas verticais: todas as alturas internas. Horizontais: profundidade e espessuras.", "Espessura de chapa: a da família; vermelho = informar."] });
if (hb.tipo === "int-ele-planta" || hb.tipo === "int-ele-vistas") ib.push({ titulo: "ELÉTRICO", itens: ["Pontos do modelo (tomadas, interruptores e caixas); altura do piso ao centro da caixa.", "Cotas de posição de eixo a eixo. Vistas: cota de altura de cada ponto."] });
if (hb.tipo === "int-luz") ib.push({ titulo: "LUMINOTÉCNICO", itens: ["Luminárias, fitas e interruptores do modelo em vermelho.", "A letra junto do ponto é o circuito ou o comando; cotas de eixo a eixo."] });
if (hb.tipo === "int-pedras") ib.push({ titulo: "PEDRAS", itens: ["Bancadas de pedra do modelo; o material sai da família (vermelho = informar)."] });
if (hb.tipo === "int-imagens") ib.push({ titulo: "IMAGENS", itens: ["Espaço reservado para os renders do ambiente."] });
if (hb.tipo === "cond" && n() && n().NOTAS[hb.sub]) { ib.push({ titulo: "DETALHE", itens: n().NOTAS[hb.sub] }); ib.push({ titulo: "LEGENDA", itens: n().NOTAS.comum }); }
if (hb.tipo === "cortes" && gb.usouPerfil) ib.push({ titulo: "TERRENO", itens: ["Hachura: solo. A linha do terreno é o perfil do topossólido do modelo (talude), tirado ao longo da linha de cada corte."] });
if (hb.tipo === "executiva") ib.push({ titulo: "LEGENDA", itens: ["Cortes AA e BB tirados do modelo: laje, viga e pilar de concreto cortados em vermelho; terreno hachurado.", "Chamada com linha: só para o que o modelo tem e o plano de corte atravessa.", "Cotas verticais encadeadas: piso, peitoril, verga, forro, laje, platibanda e cobertura.", "Detalhe 1:25: recorte de um dos cortes, marcado no corte pelo círculo número / folha.", "Quadros: as quantidades são as do modelo e do orçamento."] });
if (hb.tipo === "renders") ib.push({ titulo: "IMAGENS DO MODELO", itens: ["Fotos da própria cena 3D da obra (câmera ortográfica): perspectivas isométricas. Nada é desenhado por fora do modelo.", "Mostra o modelo como está no 3D, com todas as fases visíveis; não substitui as pranchas executivas."] });
if (hb.tipo === "humanizada") ib.push({ titulo: "APRESENTAÇÃO", itens: ["Planta ilustrativa para apresentação ao cliente; não substitui as pranchas executivas."] });
ib.push({ titulo: "NOTAS GERAIS", numerar: true, itens: $() });
var lb = u(gb.avisosFolha[hb.id]).concat(hb.tipo === "situacao" ? u(gb.idx.avisos) : []);
if (lb.length && !(f() && f().grafico)) ib.push({ titulo: "PENDÊNCIAS", itens: lb.slice(0, 8).map(function (mb) { return { t: mb, cor: C }; }) });
return ib;
}
function ea(gb, hb, ib, jb, kb, lb, mb, nb, ob) {
var pb = e().novo(ob, false), qb = nb.papel.w, rb = nb.papel.h, sb = nb.moldura, tb = d();
pb.ret(sb.x, sb.y, sb.w, sb.h, "ARQ-MOLDURA");
var ub = e().colunaNotas(pb, nb, ba(gb, hb));
if (!ub) gb.avisos.push(hb.numero + ": as notas não cabem na coluna com a letra mínima do padrão: conferir.");
var vb = f(), wb = vb && vb.visual, xb = function (Ab) { return wb ? vb._motorVisual().vestirFolha(Ab, wb) : Ab; }, yb = wb ? xb(pb.s.join("")) : null; if (wb) pb.s = [];
tb.carimbo(pb, kb, lb, nb, gb.empObj, gb.op.logo || null, hb.carimboFolha || (mb + "/" + z(gb.total)));
var zb = hb.numero || (gb.prefixo + "-" + mb);
return '<svg xmlns="http://www.w3.org/2000/svg" width="' + x(qb) + 'mm" height="' + x(rb) + 'mm" viewBox="0 0 ' + x(qb) + " " + x(rb) + '" font-family="' + B() + '" data-folha="' + hb.id + '" data-numero="' + y(zb) + '">' +
"<title>" + y(zb + " - " + hb.titulo + " - " + gb.rev) + "</title>" + '<rect x="0" y="0" width="' + x(qb) + '" height="' + x(rb) + '" fill="' + (wb ? wb.papel : "#fff") + '"/>' +
'<g data-corpo="1">' + xb(ib.svg()) + '</g><g data-folha-moldura="1">' + (yb || "") + pb.svg() + "</g></svg>";
}
var fa = null, ga = null, ha = null;
var ia = [{ id: "iso1", az: 45, nome: "PERSPECTIVA ISOMÉTRICA 1" }, { id: "iso2", az: 135, nome: "PERSPECTIVA ISOMÉTRICA 2" }, { id: "iso3", az: 225, nome: "PERSPECTIVA ISOMÉTRICA 3" }, { id: "iso4", az: 315, nome: "PERSPECTIVA ISOMÉTRICA 4" }];
var ja = { planta: false, corte: 1.5, abaixo: 0.25, largPx: 2000, margem: 0.03, mmIso: 400, elev: Math.atan(1 / Math.sqrt(2)) };
var ka = "as imagens saem da própria cena 3D do BIM (BIM.fotoIso) e o 3D não está aberto; nada é desenhado por fora.";
function la(gb, hb) {
var ib = U(gb, !!hb), jb = 0, kb = 3;
u(gb.paredes).forEach(function (lb) { jb = Math.min(jb, w(lb.base, 0)); kb = Math.max(kb, w(lb.topo, 0)); });
u(gb.telhados).forEach(function (lb) { kb = Math.max(kb, w(lb.cotaCumeeira, 0)); });
return { x0: ib[0] - 0.5, z0: ib[1] - 0.5, x1: ib[2] + 0.5, z1: ib[3] + 0.5, y0: jb - 0.1, y1: kb + 0.3 };
}
function ma(gb, hb) {
var ib = hb * Math.PI / 180, jb = ja.elev, kb = Math.cos(jb), lb = Math.sin(jb), mb = Math.sin(ib), nb = Math.cos(ib);
var ob = [kb * mb, lb, kb * nb], pb = [nb, 0, -mb], qb = [-lb * mb, kb, -lb * nb], rb = [], sb = [];
[gb.x0, gb.x1].forEach(function (zb) { [gb.y0, gb.y1].forEach(function (Ab) { [gb.z0, gb.z1].forEach(function (Bb) { rb.push(pb[0] * zb + pb[1] * Ab + pb[2] * Bb); sb.push(-(qb[0] * zb + qb[1] * Ab + qb[2] * Bb)); }); }); });
var tb = Math.min.apply(null, rb), ub = Math.max.apply(null, rb), vb = Math.min.apply(null, sb), wb = Math.max.apply(null, sb), xb = Math.max(ub - tb, wb - vb) * ja.margem;
tb -= xb; ub += xb; vb -= xb; wb += xb;
var yb = [(gb.x0 + gb.x1) / 2, (gb.y0 + gb.y1) / 2, (gb.z0 + gb.z1) / 2];
return { R: pb, U: qb, V: ob, T: yb, uT: pb[0] * yb[0] + pb[1] * yb[1] + pb[2] * yb[2], vT: -(qb[0] * yb[0] + qb[1] * yb[1] + qb[2] * yb[2]), u0: tb, u1: ub, v0: vb, v1: wb, largura: ja.largPx,
min: [gb.x0, gb.y0, gb.z0], max: [gb.x1, gb.y1, gb.z1], instalacoes: false, razao: (ub - tb) / (wb - vb) };
}
function na(gb, hb) {
var ib = [(gb.x0 + gb.x1) / 2, hb + 0.6, (gb.z0 + gb.z1) / 2];
return { R: [1, 0, 0], U: [0, 0, -1], V: [0, 1, 0], T: ib, uT: ib[0], vT: ib[2], u0: gb.x0, u1: gb.x1, v0: gb.z0, v1: gb.z1, largura: ja.largPx,
min: [gb.x0, hb - ja.abaixo, gb.z0], max: [gb.x1, hb + ja.corte, gb.z1], instalacoes: false, razao: (gb.x1 - gb.x0) / (gb.z1 - gb.z0) };
}
function oa(gb) { var hb = String(gb).replace(/^data:image\/jpeg;base64,/, ""); return typeof atob === "function" ? atob(hb) : (typeof Buffer !== "undefined" ? Buffer.from(hb, "base64").toString("binary") : null); }
function pa(gb, hb) {
if (!fa) return null;
if (ha && ha[gb] !== undefined) return ha[gb];
var ib = null, jb = null;
try { ib = fa(hb); } catch (mb) { ib = null; }
if (ib && ib.ok && ib.url) {
var kb = oa(ib.url);
if (kb) { ga = ga || {}; var lb = "f" + (Object.keys(ga).length + 1); ga[lb] = { jpeg: kb, pxW: ib.w, pxH: ib.h }; jb = { key: lb, href: ib.url, w: ib.w, h: ib.h }; }
}
if (ha) ha[gb] = jb;
return jb;
}
function qa(gb, hb) {
var ib = gb.D, jb = gb.A, kb = e(), lb = gb.bloco || function (qb, rb) { return rb(); }, mb = la(gb.dados), nb = u(gb.dados.pavimentos), ob = 0;
function pb(qb, rb, sb, tb) {
var ub = jb.x + 4, vb = jb.y + 4, wb = tb * sb.h / sb.w, xb = kb.titulo(ib, ub, vb, qb, rb, ++ob), yb = vb + xb + 1;
ib.add('<image data-im="' + sb.key + '" x="' + x(ub) + '" y="' + x(yb) + '" width="' + x(tb) + '" height="' + x(wb) + '" preserveAspectRatio="none" href="' + sb.href + '"/>');
ib.ret(ub, yb, tb, wb, "ARQ-FINA");
}
(ja.planta ? nb : []).forEach(function (qb, rb) {
lb("planta-" + rb, function () {
var sb = w(qb.cota, 0), tb = na(mb, sb), ub = pa("planta-" + rb, tb), vb = "PLANTA DO MODELO" + (nb.length > 1 ? " - " + v(qb.nome).toUpperCase() : "") + " (CORTE A 1,50 M)";
if (!ub) { gb.avisos.push("Folha " + hb.titulo + ": a foto da planta de " + v(qb.nome) + " não saiu (o 3D do BIM não respondeu)."); return null; }
var wb = gb.plano.k, xb = (mb.x1 - mb.x0) * wb, yb = (mb.z1 - mb.z0) * wb, zb = jb.w - 8, Ab = jb.h - 24, Bb = Math.min(1, zb / xb, Ab / yb), Cb = Bb >= 0.999 ? "ESC 1:" + gb.plano.escala : "SEM ESCALA";
pb(vb, Cb, ub, xb * Bb);
return null;
}, "PLANTA DO MODELO");
});
ia.forEach(function (qb) {
lb(qb.id, function () {
var rb = ma(mb, qb.az), sb = pa(qb.id, rb);
if (!sb) { gb.avisos.push("Folha " + hb.titulo + ": a foto da " + qb.nome.toLowerCase() + " não saiu (o 3D do BIM não respondeu)."); return null; }
var tb = Math.min(ja.mmIso, jb.w / 2 - 8, (jb.h / 2 - 16) * rb.razao);
pb(qb.nome, "SEM ESCALA", sb, tb);
return null;
}, qb.nome);
});
return { escala: "SEM ESCALA" };
}
function ra(gb, hb) {
var ib = hb || {}, jb;
if (v(ib.jogo).toLowerCase() === "legal" && ib.legal && ib.legal.prefeitura) { var kb = b("LegalMun", "./legalmun.js"); if (kb) return kb.gerar(gb, hb); }
if (v(ib.jogo).toLowerCase() === "bombeiro") { var lb = b("Pscip", "./pscip.js"); if (lb) return lb.gerar(gb, hb); }
if (v(ib.jogo).toLowerCase() === "acessibilidade") { var mb = b("AcsFolhas", "./acsfolhas.js"); if (mb) return mb.gerar(gb, hb); }
if (v(ib.jogo).toLowerCase() === "escadas") { var nb = b("EscFolhas", "./escfolhas.js"); if (nb) return nb.gerar(gb, hb); }
fa = typeof ib.foto3d === "function" ? ib.foto3d : null; ga = {}; ha = {};
if (k()) k().faltas = 0;
var ob = ib.grafico && ib.vista && ib.vista.visual ? b("BimVisual", "./bimvisual.js") : null, pb = ib.vista && ib.vista.visual, qb = f(), rb = null, sb = !!(ob && pb && ob.existe(pb.id) && qb);
if (sb) {
ib.vista.guardar = function (ub, vb, wb) { var xb = oa(ub), yb; if (!xb) return null; yb = "f" + (Object.keys(ga).length + 1); ga[yb] = { jpeg: xb, pxW: vb, pxH: wb }; return yb; };
rb = qb.ligarVisual({ planta: ob.comCotas(ob.ler(pb.id, "planta"), pb.cotas, 2.5), corte: ob.comCotas(ob.ler(pb.id, "corte"), pb.cotas, 2.5) });
}
var tb = e() ? e().ligarGrafico(!!ib.grafico) : false;
try {
jb = sa(gb, hb);
if (jb.ok && K(I(hb)).conjuntos.executiva) jb = wa(jb, gb, hb);
if (jb.ok && ib.grafico && k() && k().faltas) jb.avisos.push("Há campos dos quadros sem dado no modelo (material, rodapé, forro ou limite do município): saem com um traço na folha até serem preenchidos.");
jb.imagensPorChave = ga; jb.jogo = I(hb).jogo; jb.cliente = v(ib.proprietario || ib.contratante);
}
finally { fa = null; ga = null; ha = null; if (e()) e().ligarGrafico(tb); if (sb) qb.ligarVisual(rb); }
return jb;
}
function sa(gb, hb) {
var ib = K(I(hb)), jb = hb || {}, kb = [], lb = c(), mb = g();
if (!gb || !gb.estado) return { ok: false, folhas: [], avisos: ["Modelo vazio: não há o que apresentar."] };
if (!lb || !lb.carimboRA || !d() || !e() || !mb || !h() || !i() || !j() || !k()) return { ok: false, folhas: [], avisos: ["Os motores das pranchas de arquitetura não carregaram (js/arq*.js, js/prancha.js, js/acopranchas.js)."] };
var nb = mb.extrair(gb, { pavimentos: jb.pavimentos, fase: jb.fase });
nb.avisos.forEach(function ($b) { kb.push($b); });
if (!nb.paredes.length) return { ok: false, folhas: [], avisos: kb.concat(["O modelo não tem paredes na fase de agora: não há planta para gerar."]) };
var ob = S(gb, nb, { pavimentos: jb.pavimentos, fase: jb.fase }, kb);
var pb = {}; Object.keys(nb).forEach(function ($b) { pb[$b] = nb[$b]; });
pb.ambientes = u(ob.depois.ambientes).concat(u(ob.antes.ambientes).filter(function ($b) { return $b.status === "demolido"; }));
var qb = h().limitesDe(ib.limites && (ib.limites.ocupacaoMax != null || ib.limites.permeavelMin != null || ib.limites.aproveitamentoMax != null) ? ib.limites : (ib.municipio || {}));
var rb = h().calcular(pb, { limites: qb, contornoLote: jb.contornoLote, areaTerreno: jb.areaTerreno, permeaveis: jb.permeaveis, fatores: ib.fatores, beiralNaProjecao: ib.beiralNaProjecao, frente: jb.frente });
rb.avisos.forEach(function ($b) { kb.push($b); });
if (ib.arranjo !== "serie" && s()) return Ra(gb, jb, ib, nb, ob, rb, kb);
var sb = X(nb, ib, kb, true), tb = lb.geometria(sb.formato, "paisagem", "RA");
var ub = e().estilo(jb.padrao);
var vb = ib.prefixo, wb = ib.revisao, xb = v(jb.data).trim() || A();
var yb = jb.empresa, zb = yb && typeof yb === "object" ? yb : null;
var Ab = { E: ub, geo: tb, A: tb.area, dados: nb, antes: ob.antes, depois: ob.depois, estadoDepois: ob.estadoDepois, idx: rb, op: { rua: ib.rua, logo: jb.logo, estiloCorte: jb.estiloCorte, passeio: jb.passeio, ruaMeia: jb.ruaMeia, coresFachada: jb.coresFachada, situacao: jb.situacao, baldrame: jb.baldrame }, cfg: ib, vista: jb.vista || null, avisos: kb, avisosFolha: {},
plano: { k: 1000 / sb.escala, escala: sb.escala, caixa: sb.caixa, semMuros: !!sb.semMuros }, escalaSit: Y(rb, tb), cortes: j().escolherCortes(nb, ob.depois, jb.cortes), prefixo: vb, rev: wb, empObj: zb, total: 0, formatoNome: sb.formato, numeroDe: function () { return "?"; } };
var Bb = [], Cb = nb.pavimentos, Db = ib.conjuntos;
function Eb($b, ac) {
var bc = Cb.length > 1 && ac != null, cc = $b + (bc ? "-p" + (ac + 1) : "");
Bb.push({ id: cc, tipo: $b, pav: ac, titulo: F[$b] + (bc ? " - " + v(Cb[ac].nome).toUpperCase() : "") });
}
D.forEach(function ($b) {
if (!Db[$b]) return;
if ($b === "existente" || $b === "demolir" || $b === "layout" || $b === "forro" || $b === "piso" || $b === "humanizada") { for (var ac = 0; ac < Cb.length; ac++) Eb($b, ac); }
else Eb($b, null);
});
if (Db.esquadrias) for (var Fb = 0; Fb < Cb.length; Fb++) Eb("esquadrias", Fb);
Bb = Bb.filter(function ($b) { if ($b.tipo === "renders" && !fa) { kb.push("Folha " + $b.titulo + ": não gerada — " + ka); return false; } return true; });
Bb = Bb.filter(function ($b) { var ac = Ga({ dados: nb, depois: ob.depois }, $b); if (ac) kb.push("Folha " + $b.titulo + ": não gerada — " + ac); return !ac; });
if (!Bb.length && !ib.interiores.ativo) return { ok: false, folhas: [], avisos: kb.concat(["Nenhuma folha marcada para gerar."]) };
Bb.forEach(function ($b, ac) { $b.rotulo = z(ac + 1); $b.numero = vb + "-" + $b.rotulo; });
Ab.total = Bb.length;
Ab.numeroDe = function ($b) { for (var ac = 0; ac < Bb.length; ac++) if (Bb[ac].tipo === $b) return vb + "-" + Bb[ac].rotulo; return "(não gerada)"; };
var Gb = [], Hb = null;
if (ib.interiores && ib.interiores.ativo) {
if (!l()) kb.push("O motor do caderno de interiores (js/arqinteriores.js) não carregou.");
else {
Hb = lb.geometria("A3", "paisagem", "RA"); Ab.depurar = jb.depurar;
try { var Ib = l().montar(Ab, ib.interiores, Hb, ub); Gb = Ib.itens; Ib.avisos.forEach(function ($b) { kb.push($b); }); }
catch ($b) { kb.push("Caderno de interiores: " + ($b && $b.message ? $b.message : String($b))); }
}
}
Ab.intItens = Gb;
var Jb = i(), Kb = j(), Lb = k(), Mb = {}, Nb = Bb.filter(function ($b) { return $b.tipo !== "quadros"; }).concat(Bb.filter(function ($b) { return $b.tipo === "quadros"; }));
Nb.forEach(function ($b) {
var ac = e().novo(ub, jb.depurar === false ? false : true), bc = {}, cc = Ab;
cc.D = ac; cc.def = $b; cc.avisos = kb;
var dc = kb.length;
try {
if ($b.tipo === "esquadrias") bc = Jb.planta(cc, { modo: "layout", pav: $b.pav, titulo: $b.titulo, cotas: true, cotasInt: false, completo: false, esquadrias: true });
else if ($b.tipo === "situacao") bc = Sa(cc, $b);
else if ($b.tipo === "existente") bc = Jb.planta(cc, { modo: "existente", pav: $b.pav, titulo: $b.titulo, cotas: true, cotasInt: Ab.cfg.cotasInternas, completo: false });
else if ($b.tipo === "demolir") bc = Jb.planta(cc, { modo: "demolir", pav: $b.pav, titulo: $b.titulo, cotas: true, cotasInt: Ab.cfg.cotasInternas, completo: false });
else if ($b.tipo === "layout") bc = Ta(cc, $b);
else if ($b.tipo === "cobertura") bc = Jb.cobertura(cc);
else if ($b.tipo === "forro") bc = Ua(cc, $b);
else if ($b.tipo === "cortes") bc = Kb.cortes(cc);
else if ($b.tipo === "fachadas") bc = Kb.fachadas(cc);
else if ($b.tipo === "piso") bc = Jb.paginacao(cc);
else if ($b.tipo === "quadros") bc = Va(cc, $b, Bb, Mb);
else if ($b.tipo === "humanizada") bc = Jb.humanizada(cc);
else if ($b.tipo === "renders") bc = qa(cc, $b);
} catch (ec) {
kb.push("Folha " + $b.numero + " (" + $b.titulo + "): " + (ec && ec.message ? ec.message : String(ec)));
ac.texto(cc.A.x + 10, cc.A.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", ub.T.titulo, { cor: C });
}
Ab.avisosFolha[$b.id] = kb.slice(dc).filter(function (ec) { return ec.indexOf($b.numero) === 0 || /^ARQ-\d\d|^Folha|^ARQ-/.test(ec) || ec.indexOf("Humanizada") === 0; });
Mb[$b.id] = { D: ac, escala: (bc && bc.escala) || "INDICADA", res: bc };
});
var Ob = zb ? "" : v(yb), Pb = wb.replace(/^R/i, "") || "00";
var Qb = lb.normalizar({ id: "arqpranchas", nome: L[ib.jogo] || L.executivo, formato: sb.formato, orientacao: "paisagem", origem: "arquitetura",
carimbo: { modelo: "RA", empresa: Ob, responsavel: v(jb.responsavel), registro: v(jb.registro), titulo: v(jb.tituloProfissional), obra: v(jb.obra), proprietario: v(jb.proprietario),
contratante: v(jb.contratante), local: v(jb.local), codigo: vb, data: xb, revisoes: [[Pb, ib.descricaoRevisao, xb]] },
folhas: Bb.map(function ($b, ac) { return { id: $b.id, n: ac + 1, conteudo: $b.titulo, escala: Mb[$b.id].escala, numero: vb + " " + wb }; }) });
var Rb = { total: 0, textoTexto: 0, textoLinha: 0, foraJanela: 0, porFolha: [] };
var Sb = tb.area, Tb = [Sb.x - 1, Sb.y - 1, Sb.x + Sb.w + 1, Sb.y + Sb.h + 1];
var Ub = Bb.map(function ($b, ac) {
var bc = Mb[$b.id], cc = e().conferir(bc.D, Tb);
Rb.textoTexto += cc.textoTexto.length; Rb.textoLinha += cc.textoLinha.length; Rb.foraJanela += cc.foraJanela.length; Rb.total += cc.total;
Rb.porFolha.push({ numero: $b.numero, textoTexto: cc.textoTexto, textoLinha: cc.textoLinha, foraJanela: cc.foraJanela });
var dc = ea(Ab, $b, bc.D, bc.res, Qb, Qb.folhas[ac], $b.rotulo, tb, ub);
var ec = { id: $b.id, tipo: $b.tipo, rotulo: $b.rotulo, numero: $b.numero, titulo: $b.titulo, formato: sb.formato, escala: bc.escala, svg: dc };
if (jb.depurar) ec.caixasTexto = bc.D.caixas;
return ec;
});
if (Gb.length) {
var Vb = ib.interiores.prefixo, Wb = {}; Object.keys(Ab).forEach(function ($b) { Wb[$b] = Ab[$b]; }); Wb.geo = Hb; Wb.A = Hb.area; Wb.prefixo = Vb; Wb.total = Gb.length; Wb.avisosFolha = {};
var Xb = lb.normalizar({ id: "arqinteriores", nome: "Arquitetura - caderno de interiores", formato: "A3", orientacao: "paisagem", origem: "arquitetura",
carimbo: { modelo: "RA", empresa: Ob, responsavel: v(jb.responsavel), registro: v(jb.registro), titulo: v(jb.tituloProfissional), obra: v(jb.obra), proprietario: v(jb.proprietario),
contratante: v(jb.contratante), local: v(jb.local), codigo: Vb, data: xb, revisoes: [[Pb, ib.descricaoRevisao, xb]] },
folhas: Gb.map(function ($b, ac) { return { id: $b.def.id, n: ac + 1, conteudo: $b.def.titulo, escala: $b.escala, numero: Vb + " " + wb }; }) });
var Yb = Hb.area, Zb = [Yb.x - 1, Yb.y - 1, Yb.x + Yb.w + 1, Yb.y + Yb.h + 1];
Gb.forEach(function ($b, ac) {
var bc = e().conferir($b.D, Zb);
Rb.textoTexto += bc.textoTexto.length; Rb.textoLinha += bc.textoLinha.length; Rb.foraJanela += bc.foraJanela.length; Rb.total += bc.total;
Rb.porFolha.push({ numero: $b.def.numero, textoTexto: bc.textoTexto, textoLinha: bc.textoLinha, foraJanela: bc.foraJanela, detalhe: bc.detalhe || [] });
Wb.avisosFolha[$b.def.id] = kb.filter(function (ec) { return ec.indexOf($b.def.numero) === 0; });
var cc = ea(Wb, $b.def, $b.D, $b.res, Xb, Xb.folhas[ac], $b.def.rotulo, Hb, ub);
var dc = { id: $b.def.id, tipo: $b.def.tipo, rotulo: $b.def.rotulo, numero: $b.def.numero, titulo: $b.def.titulo, formato: "A3", escala: $b.escala, svg: cc, ambienteId: $b.def.ambienteId, carimboFolha: $b.def.carimboFolha };
if (jb.depurar) dc.caixasTexto = $b.D.caixas;
Ub.push(dc);
});
}
Ub.forEach(function ($b) { if (/NaN|undefined/.test($b.svg)) kb.push("Folha " + $b.numero + ": há valor inválido (NaN/undefined) no desenho."); });
var _b = Ub.map(function ($b) { return { numero: $b.numero, titulo: $b.titulo, formato: $b.formato, escala: $b.escala }; });
return { ok: true, folhas: Ub, formato: sb.formato, escalaPlanta: sb.escala, indices: rb, lista: _b, avisos: kb, verificacao: Rb, prefixo: vb, revisao: wb };
}
function ta(gb, hb, ib) {
var jb = hb || {}, kb = K(I(hb)), lb = c(), mb = t(), nb = [];
if (!mb || !lb) return { ok: false, folhas: [], avisos: ["O motor da folha executiva (js/arqexecutiva.js) não carregou."] };
var ob = ib || {}, pb = kb.prefixo, qb = ob.numero || (pb + "-01"), rb = qb.replace(/^.*-/, ""), sb = v(jb.data).trim() || A(), tb = kb.revisao, ub = tb.replace(/^R/i, "") || "00";
var vb = jb.empresa, wb = vb && typeof vb === "object" ? vb : null, xb = wb ? "" : v(vb), yb = ob.total || 1;
var zb = kb.formato === "AUTO" ? ["A1", "A0"] : [kb.formato], Ab = null, Bb = [];
for (var Cb = 0; Cb < zb.length && !Ab; Cb++) {
var Db = lb.geometria(zb[Cb], "paisagem", "RA"), Eb = zb[Cb];
var Fb = za(gb, hb, Db, function (Nb, Ob) {
var Pb = mb.montar(Nb, Ob, Db, { numeroFolha: qb });
if (!Pb.ok) return { ok: false, motivo: Pb.motivo };
var Qb = { id: "executiva", tipo: "executiva", titulo: F.executiva, numero: qb, rotulo: rb, carimboFolha: rb + "/" + z(yb) };
Nb.total = yb; Nb.prefixo = pb; Nb.formatoNome = Eb;
Pb.avisos.forEach(function (Ub) { Nb.avisos.push(Ub); });
Nb.avisosFolha[Qb.id] = Pb.avisos.slice();
var Rb = "1:" + Pb.escCorte + (Pb.detalhe ? " / 1:25" : "");
var Sb = lb.normalizar({ id: "arqexecutiva", nome: L[kb.jogo] || L.executivo, formato: Eb, orientacao: "paisagem", origem: "arquitetura",
carimbo: { modelo: "RA", empresa: xb, responsavel: v(jb.responsavel), registro: v(jb.registro), titulo: v(jb.tituloProfissional), obra: v(jb.obra), proprietario: v(jb.proprietario),
contratante: v(jb.contratante), local: v(jb.local), codigo: pb, data: sb, revisoes: [[ub, kb.descricaoRevisao, sb]] },
folhas: [{ id: Qb.id, n: 1, conteudo: Qb.titulo, escala: Rb, numero: pb + " " + tb }] });
var Tb = ea(Nb, Qb, Pb.D, {}, Sb, Sb.folhas[0], rb, Db, Nb.E);
return { ok: true, m: Pb, svg: Tb, def: Qb, escala: Rb, idx: Nb.idx };
});
if (Fb.ok && Fb.svg) Ab = { o: Fb, fmt: Eb }; else Bb.push(Eb + ": " + v(Fb.motivo || (Fb.avisos && Fb.avisos[0]) || "não coube"));
}
if (!Ab) return { ok: false, folhas: [], avisos: nb.concat(["Folha executiva de cortes: não gerada — " + Bb.join(" | ")]) };
var Gb = Ab.o, Hb = Gb.m, Ib = lb.geometria(Ab.fmt, "paisagem", "RA").area, Jb = { id: "executiva", tipo: "executiva", rotulo: rb, numero: qb, titulo: F.executiva, formato: Ab.fmt, escala: Gb.escala, svg: Gb.svg, blocos: Object.keys(Hb.escalas).concat(Hb.colocados.map(function (Nb) { return Nb.id; })).filter(function (Nb, Ob, Pb) { return Pb.indexOf(Nb) === Ob; }) };
if (jb.depurar) Jb.caixasTexto = Hb.D.caixas;
var Kb = Hb.conferencia, Lb = Hb.blocos, Mb = { total: Kb.total + Lb.total, textoTexto: Kb.textoTexto.length, textoLinha: Kb.textoLinha.length, foraJanela: Kb.foraJanela.length, blocosSobrepostos: Lb.sobrepostos.length, blocosCortados: Lb.cortados.length, blocosPerto: Lb.pertoDemais.length,
porFolha: [{ numero: qb, textoTexto: Kb.textoTexto, textoLinha: Kb.textoLinha, foraJanela: Kb.foraJanela, detalhe: Kb.detalhe || [], blocos: Lb }] };
void Ib;
return { ok: true, folhas: [Jb], formato: Ab.fmt, indices: Gb.idx, lista: [{ numero: qb, titulo: Jb.titulo, formato: Ab.fmt, escala: Gb.escala }], avisos: Gb.avisos || [], verificacao: Mb, prefixo: pb, revisao: tb,
executiva: { fatos: Hb.fatos, quantitativos: Hb.quantitativos, chamadas: Hb.chamadas, chamadasDetalhe: Hb.chamadasDetalhe, leaders: Hb.leaders, leadersDetalhe: Hb.leadersDetalhe, ocupacao: Hb.ocupacao, moveisVista: Hb.moveisVista, aberturas: Hb.aberturas, tagsPos: Hb.tagsPos, desenho: Hb.D, colocados: Hb.colocados.map(function (Nb) { return { id: Nb.id, x: Nb.x, y: Nb.y, w: Nb.w, h: Nb.h }; }), tags: Hb.tags, detalhe: Hb.detalhe, pend3d: Hb.pend3d, escCorte: Hb.escCorte, escalas: Hb.escalas, cortes: Hb.cortes.map(function (Nb) { return { letra: Nb.letra, eixo: Nb.eixo, coord: Nb.coord }; }), tabelas: Hb.tabelasIds } };
}
function ua(gb) { return v(gb).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
function va(gb, hb) {
var ib = new RegExp("^" + ua(hb) + "-(\\d+)$"), jb = 0;
u(gb).forEach(function (kb) { var lb = ib.exec(v(kb && kb.numero)); if (lb) jb = Math.max(jb, +lb[1]); });
return jb + 1;
}
function wa(gb, hb, ib) {
var jb = gb.prefixo, kb = va(gb.folhas, jb), lb = ta(hb, ib, { numero: jb + "-" + z(kb), total: kb });
(lb.avisos || []).forEach(function (mb) { gb.avisos.push(mb); });
if (!lb.ok) return gb;
lb.folhas.forEach(function (mb) { gb.folhas.push(mb); });
lb.lista.forEach(function (mb) { gb.lista.push(mb); });
gb.verificacao.total += lb.verificacao.total; gb.verificacao.textoTexto += lb.verificacao.textoTexto; gb.verificacao.textoLinha += lb.verificacao.textoLinha; gb.verificacao.foraJanela += lb.verificacao.foraJanela;
["blocosSobrepostos", "blocosCortados", "blocosPerto"].forEach(function (mb) { if (gb.verificacao[mb] != null) gb.verificacao[mb] += lb.verificacao[mb]; });
lb.verificacao.porFolha.forEach(function (mb) { gb.verificacao.porFolha.push(mb); });
gb.executiva = lb.executiva;
return gb;
}
function xa(gb, hb, ib) {
var jb = hb || {}, kb, lb = ib || (jb.numeroFolha ? { numero: v(jb.numeroFolha) } : null);
fa = typeof jb.foto3d === "function" ? jb.foto3d : null; ga = {}; ha = {};
try {
if (!gb || !gb.estado) return { ok: false, folhas: [], avisos: ["Modelo vazio: não há o que apresentar."] };
kb = ta(gb, hb, lb); kb.imagensPorChave = ga; kb.jogo = I(hb).jogo; kb.cliente = v(jb.proprietario || jb.contratante);
} finally { fa = null; ga = null; ha = null; }
return kb;
}
var ya = [50, 75, 100, 125, 150, 200, 250, 300];
function za(gb, hb, ib, jb) {
var kb = hb || {}, lb = I(hb), mb = [], nb = g(), ob = c(), pb, qb = ga !== null;
if (!qb) { fa = typeof kb.foto3d === "function" ? kb.foto3d : null; ga = {}; ha = {}; }
try {
if (!gb || !gb.estado) return { ok: false, avisos: ["Modelo vazio: não há o que apresentar."] };
if (!ob || !d() || !e() || !nb || !h() || !i() || !j() || !k()) return { ok: false, avisos: ["Os motores das pranchas de arquitetura não carregaram (js/arq*.js)."] };
var rb = nb.extrair(gb, { pavimentos: kb.pavimentos, fase: kb.fase });
rb.avisos.forEach(function (Fb) { mb.push(Fb); });
if (!rb.paredes.length) return { ok: false, avisos: mb.concat(["O modelo não tem paredes na fase de agora: não há planta para gerar."]) };
var sb = S(gb, rb, { pavimentos: kb.pavimentos, fase: kb.fase }, mb);
var tb = {}; Object.keys(rb).forEach(function (Fb) { tb[Fb] = rb[Fb]; });
tb.ambientes = u(sb.depois.ambientes).concat(u(sb.antes.ambientes).filter(function (Fb) { return Fb.status === "demolido"; }));
var ub = h().limitesDe(lb.limites && (lb.limites.ocupacaoMax != null || lb.limites.permeavelMin != null || lb.limites.aproveitamentoMax != null) ? lb.limites : (lb.municipio || {}));
var vb = h().calcular(tb, { limites: ub, contornoLote: kb.contornoLote, areaTerreno: kb.areaTerreno, permeaveis: kb.permeaveis, fatores: lb.fatores, beiralNaProjecao: lb.beiralNaProjecao, frente: kb.frente });
vb.avisos.forEach(function (Fb) { mb.push(Fb); });
var wb = U(rb), xb = null;
for (var yb = 0; yb < ya.length && !xb; yb++) if (V({ area: ib.area }, wb, ya[yb])) xb = ya[yb];
if (!xb) { xb = ya[ya.length - 1]; mb.push("A planta não cabe na página do caderno nem em 1:" + xb + ": confira o contorno do modelo."); }
var zb = e().estilo(kb.padrao), Ab = kb.empresa, Bb = Ab && typeof Ab === "object" ? Ab : null, Cb = {};
var Db = { E: zb, geo: ib, A: ib.area, dados: rb, antes: sb.antes, depois: sb.depois, estadoDepois: sb.estadoDepois, idx: vb, op: { rua: lb.rua, logo: kb.logo, estiloCorte: kb.estiloCorte, passeio: kb.passeio, ruaMeia: kb.ruaMeia, coresFachada: kb.coresFachada, situacao: kb.situacao, baldrame: kb.baldrame }, cfg: lb, vista: f() && f().grafico ? kb.vista || null : null, avisos: mb, avisosFolha: {},
plano: { k: 1000 / xb, escala: xb, caixa: wb }, escalaSit: Y(vb, ib), cortes: j().escolherCortes(rb, sb.depois, kb.cortes), prefixo: "CAD", rev: lb.revisao, empObj: Bb, total: 0, formatoNome: "A3",
numeroDe: function (Fb) { return Cb[Fb] || "(não gerada)"; }, depurar: kb.depurar };
var Eb = { numMap: Cb, desenharDef: function (Fb) { return Ea(Db, Fb, []); }, desenharSituacao: Sa, desenharRenders: qa, blocosNotas: ba, aviso: C, hoje: A, MOTIVO_SEM_FOTO: ka, caixaModelo: la, fotoDe: pa, argsIso: ma, argsPlanta: na, VISTAS_ISO: ia, K_FOTO: ja, temFoto: !!fa };
pb = jb(Db, Eb) || {};
pb.imagensPorChave = ga; pb.avisos = mb; pb.ok = pb.ok !== false;
return pb;
} finally { if (!qb) { fa = null; ga = null; ha = null; } }
}
var Aa = { situacao: "situacao", existente: "reforma", demolir: "reforma", layout: "projeto", cortes: "projeto", fachadas: "projeto", cobertura: "complementar", forro: "complementar", piso: "complementar", quadros: "quadros", humanizada: "humanizada", esquadrias: "projeto", renders: "renders" };
var Ba = { "01": "situacao", "05": "cobertura", "06": "forro", "07": "cortes", "08": "fachadas", "09": "piso" };
var Ca = 30;
function Da(gb, hb) {
var ib = [], jb = gb.conjuntos;
function kb(mb, nb) {
var ob = hb.length > 1 && nb != null, pb = mb + (ob ? "-p" + (nb + 1) : "");
ib.push({ id: pb, tipo: mb, pav: nb, titulo: F[mb] + (ob ? " - " + v(hb[nb].nome).toUpperCase() : "") });
}
D.forEach(function (mb) {
if (!jb[mb]) return;
if (mb === "existente" || mb === "demolir" || mb === "layout" || mb === "forro" || mb === "piso" || mb === "humanizada") { for (var nb = 0; nb < hb.length; nb++) kb(mb, nb); }
else kb(mb, null);
});
if (jb.esquadrias) for (var lb = 0; lb < hb.length; lb++) kb("esquadrias", lb);
return ib;
}
function Ea(gb, hb, ib) {
var jb = i(), kb = j(), lb = gb;
if (hb.tipo === "situacao") return Sa(lb, hb);
if (hb.tipo === "existente") return jb.planta(lb, { modo: "existente", pav: hb.pav, titulo: hb.titulo, cotas: true, cotasInt: lb.cfg.cotasInternas, completo: false });
if (hb.tipo === "demolir") return jb.planta(lb, { modo: "demolir", pav: hb.pav, titulo: hb.titulo, cotas: true, cotasInt: lb.cfg.cotasInternas, completo: false });
if (hb.tipo === "layout") return Ta(lb, hb);
if (hb.tipo === "esquadrias") return jb.planta(lb, { modo: "layout", pav: hb.pav, titulo: hb.titulo, cotas: true, cotasInt: false, completo: false, esquadrias: true });
if (hb.tipo === "cobertura") return jb.cobertura(lb);
if (hb.tipo === "forro") return Ua(lb, hb);
if (hb.tipo === "cortes") return kb.cortes(lb);
if (hb.tipo === "fachadas") return kb.fachadas(lb);
if (hb.tipo === "piso") return jb.paginacao(lb);
if (hb.tipo === "quadros") return Va(lb, hb, ib, {});
if (hb.tipo === "humanizada") return jb.humanizada(lb);
if (hb.tipo === "renders") return qa(lb, hb);
return {};
}
var Fa = { s: 0, sg: 0, tb: 0, cx: 0 };
function Ga(gb, hb) {
if (hb.tipo === "renders") return fa ? "" : ka;
if (hb.pav != null && /^(layout|forro|piso|humanizada|esquadrias)$/.test(hb.tipo)) {
var ib = gb.dados, jb = function (qb) { return qb.pav === hb.pav; }, kb = u(gb.depois && gb.depois.ambientes).filter(jb);
var lb = u(ib.paredes).some(function (qb) { return !qb.muro && jb(qb) && qb.status !== "demolido"; });
if (!lb) return "o pavimento não tem parede nesta fase.";
if (hb.tipo === "forro" && !(u(gb.depois && gb.depois.forros).some(function (qb) { return qb.status !== "demolido" && (qb.pav == null ? hb.pav === 0 : qb.pav === hb.pav); }) || kb.length)) return "o pavimento não tem ambiente nem forro.";
if ((hb.tipo === "piso" || hb.tipo === "humanizada") && !kb.length) return "o pavimento não tem ambiente delimitado.";
}
if (hb.tipo !== "existente" && hb.tipo !== "demolir") return "";
var mb = gb.dados, nb = function (qb) { return hb.pav == null || qb.pav === hb.pav; };
var ob = u(mb.paredes).filter(function (qb) { return !qb.muro && nb(qb); }).concat(u(mb.pilares).filter(nb)).concat(u(mb.lajes).filter(nb));
function pb(qb) { return ob.some(function (rb) { return rb.status === qb; }); }
if (hb.tipo === "existente") return pb("existente") || pb("demolido") ? "" : "o modelo não tem nada existente (obra nova).";
return pb("demolido") || (pb("existente") && pb("novo")) ? "" : (pb("existente") ? "o modelo só tem elementos existentes: não há demolição nem construção nova (a planta existente já mostra o levantamento)." : "o modelo não tem demolição nem reforma (tudo é a construir).");
}
function Ha(gb, hb, ib, jb) {
var kb = s(), lb = gb.novoC(hb, ib, jb), mb = gb.defs.map(function (pb) { var qb = {}; Object.keys(pb).forEach(function (rb) { qb[rb] = pb[rb]; }); return qb; }), nb = [];
var ob = mb.filter(function (pb) { return pb.tipo !== "quadros"; }).concat(mb.filter(function (pb) { return pb.tipo === "quadros"; }));
ob.forEach(function (pb) {
var qb = Ga(lb, pb);
if (qb) { jb.push("Folha " + pb.titulo + ": não gerada — " + qb); pb.vazio = true; return; }
var rb = e().novo(gb.E, true), sb = {}, tb = [], ub = jb.length;
lb.D = rb; lb.def = pb;
lb.bloco = function (yb, zb, Ab) { var Bb = kb.capturar(rb, zb); Bb.sub = yb; Bb.tituloBloco = Ab || pb.titulo; tb.push(Bb); return Bb.res; };
try { sb = Ea(lb, pb, gb.defs) || {}; }
catch (yb) { jb.push("Folha " + pb.titulo + ": " + (yb && yb.message ? yb.message : String(yb))); rb.texto(lb.A.x + 10, lb.A.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", gb.E.T.titulo, { cor: C }); }
lb.bloco = null;
var vb = tb.slice();
if (tb.length) { var wb = kb.resto(rb, tb.map(function (yb) { return yb.faixa; })); if (wb.box) { wb.sub = "resto"; wb.tituloBloco = pb.titulo; vb.push(wb); } }
else { var xb = kb.recorte(rb, Fa, kb.marca(rb)); xb.sub = ""; xb.tituloBloco = pb.titulo; vb.push(xb); }
pb.avisos = jb.slice(ub).filter(function (yb) { return /^ARQ-\d\d|^Folha|^ARQ-|^Humanizada/.test(yb); });
pb.idx = ob.indexOf(pb);
vb.forEach(function (yb, zb) {
if (!yb.box) return;
var Ab = /^(quadro|esquadrias|acabamentos|lista)/.test(yb.sub || "");
nb.push({ id: pb.id + (yb.sub ? ":" + yb.sub : ""), defId: pb.id, tipo: pb.tipo, titulo: pb.titulo, tituloBloco: yb.tituloBloco, escala: Ab ? "SEM ESCALA" : v(sb && sb.escala) || "INDICADA", grupo: Aa[pb.tipo] || pb.id,
ordem: gb.defs.map(function (Bb) { return Bb.id; }).indexOf(pb.id) * 10 + zb, w: yb.box[2] - yb.box[0], h: yb.box[3] - yb.box[1], bloco: yb, fixo: gb.fixos[pb.id + (yb.sub ? ":" + yb.sub : "")] || null });
});
});
return { c: lb, blocos: nb, defs: mb };
}
function Ia(gb, hb, ib) {
var jb = s(), kb = k(), lb = hb.A, mb = [], nb = Math.max(1, Math.ceil(ib.length / Ca)), ob = [{ t: "FOLHA", f: 1.2, al: "E" }, { t: "TÍTULO", f: 6.4, al: "E" }, { t: "FORMATO", f: 1.2 }, { t: "ESCALA", f: 1.4 }];
for (var pb = 0; pb < nb; pb++) {
var qb = e().novo(gb.E, true), rb = ib.slice(pb * Ca, (pb + 1) * Ca), sb = jb.capturar(qb, function () { return kb.tabela(qb, lb.x + 4, lb.y + 2, Math.min(lb.w - 8, 330), "LISTA DE FOLHAS" + (nb > 1 ? " (" + (pb + 1) + "/" + nb + ")" : ""), ob, rb); });
if (!sb.box) continue;
mb.push({ id: "quadros:lista-" + (pb + 1), defId: "lista", tipo: "lista", titulo: "LISTA DE FOLHAS", tituloBloco: "LISTA DE FOLHAS", escala: "SEM ESCALA", grupo: "quadros", ordem: 9999 + pb, w: sb.box[2] - sb.box[0], h: sb.box[3] - sb.box[1], bloco: sb, fixo: gb.fixos["quadros:lista-" + (pb + 1)] || null });
}
return mb;
}
function Ja(gb) {
var hb = [], ib = true;
gb.forEach(function (jb) { var kb = v(jb.escala); if (kb && kb !== "SEM ESCALA" && hb.indexOf(kb) < 0) { hb.push(kb); ib = false; } });
return ib ? "SEM ESCALA" : hb.join(" / ");
}
function Ka(gb) {
var hb = [], ib = {};
gb.forEach(function (jb) { var kb = jb.lastIndexOf(" - "), lb = kb > 0 ? jb.slice(0, kb) : jb, mb = kb > 0 ? jb.slice(kb + 3) : ""; if (!ib[lb]) { ib[lb] = []; hb.push(lb); } if (mb) ib[lb].push(mb); });
return hb.map(function (jb) { var kb = ib[jb]; return !kb.length ? jb : jb + " - " + (kb.length > 1 ? kb.slice(0, -1).join(", ") + " E " + kb[kb.length - 1] : kb[0]); });
}
function La(gb, hb) {
var ib = [], jb = {};
hb.forEach(function (nb) { (jb[nb.defId] = jb[nb.defId] || []).push(nb.id); });
var kb = {}, lb = gb.slice().sort(function (nb, ob) { return nb.ordem - ob.ordem; });
lb.forEach(function (nb) {
var ob = jb[nb.defId] || [], pb = ob.every(function (rb) { return lb.some(function (sb) { return sb.id === rb; }); });
var qb = pb ? nb.titulo : nb.tituloBloco;
if (qb && !kb[qb]) { kb[qb] = 1; ib.push(qb); }
});
if (e().S.grafico) ib = Ka(ib);
var mb = ib.join(" / ");
while (mb.length > 96 && ib.length > 2) { ib.pop(); mb = ib.join(" / ") + " E OUTROS"; }
return mb;
}
var Ma = { situacao: "implantacao", cobertura: "implantacao", existente: "reforma", demolir: "reforma", layout: "layout", esquadrias: "esquadrias", forro: "forro", piso: "piso", cortes: "cortes", fachadas: "fachadas", quadros: "quadros", lista: "quadros", humanizada: "humanizada", renders: "renders" };
var Na = ["implantacao", "reforma", "layout", "cortes", "fachadas", "esquadrias", "piso", "forro", "quadros", "humanizada", "renders"];
function Oa(gb, hb, ib) {
var jb = [], kb = {}, lb = null;
hb.slice().sort(function (pb, qb) { return pb.ordem - qb.ordem; }).forEach(function (pb) { var qb = Ma[pb.tipo] || pb.tipo; if (!kb[qb]) { kb[qb] = { t: qb, b: [] }; jb.push(kb[qb]); } kb[qb].b.push(pb); });
function mb(pb) { return gb.empacotar(pb.map(function (qb) { return { id: qb.id, w: qb.w, h: qb.h, grupo: qb.grupo, ordem: qb.ordem }; }), ib); }
function nb(pb) { var qb = Na.indexOf(pb); return qb < 0 ? 99 : qb; }
jb.sort(function (pb, qb) { return nb(pb.t) - nb(qb.t); });
var ob = 0; jb.forEach(function (pb) { pb.b.forEach(function (qb) { qb.ordem = ++ob; }); });
jb.forEach(function (pb) {
if (lb && pb.t !== "renders") { var qb = lb.b.concat(pb.b), rb = mb(qb); if (rb.folhas.length === 1 && !rb.naoCabe.length) { lb.b = qb; pb.b.forEach(function (sb) { sb.tema = lb.t; }); return; } }
lb = pb; pb.b.forEach(function (sb) { sb.tema = pb.t; });
});
return hb;
}
function Pa(gb, hb, ib, jb) {
var kb = u(hb).filter(function (pb) { return pb.tipo === "renders"; }), lb = u(hb).filter(function (pb) { return pb.tipo !== "renders"; });
if (!kb.length || !lb.length) return gb.empacotar(hb, ib, jb);
var mb = gb.empacotar(lb, ib, jb), nb = gb.empacotar(kb, ib, jb), ob = mb.folhas.concat(nb.folhas);
return { folhas: ob, naoCabe: mb.naoCabe.concat(nb.naoCabe), avisos: mb.avisos.concat(nb.avisos), area: mb.area || nb.area, ocupacaoMedia: ob.length ? ob.reduce(function (pb, qb) { return pb + qb.ocupacao; }, 0) / ob.length : 0 };
}
function Qa(gb, hb, ib, jb, kb, lb) {
var mb = gb.A, nb = hb.E.T, ob = k(), pb = mb.x + 6, qb = mb.y + 14, rb = mb.w - 12;
function sb(Db, Eb) {
hb.texto(pb, qb, Db, nb.tabelaCab, { peso: 0.2 });
var Fb = v(Eb).trim();
hb.texto(pb + 42, qb, Fb || "informe", nb.tabela * 1.15, Fb ? {} : { cor: C });
qb += nb.tabela * 2.1;
}
hb.texto(pb, qb + 6, "PROJETO EXECUTIVO DE ARQUITETURA", nb.titulo * 2.2, { peso: 0.5 }); qb += 20;
hb.texto(pb, qb, v(jb.descricaoRevisao).toUpperCase() + " - REVISÃO " + jb.revisao, nb.tabela * 1.2, {}); qb += 12;
hb.linha(pb, qb - 6, pb + Math.min(rb, 330), qb - 6, "ARQ-HACHURA"); qb += 4;
var tb = ib.empresa && typeof ib.empresa === "object" ? ib.empresa : null;
sb("OBRA", ib.obra); sb("PROPRIETÁRIO", ib.proprietario); sb("LOCAL", ib.local);
sb("EMPRESA", tb ? tb.nome : ib.empresa); sb("RESPONSÁVEL TÉCNICO", [v(ib.responsavel), v(ib.registro)].join(" ").trim()); sb("DATA", lb);
qb += 6;
var ub = [{ t: "FOLHA", f: 1.2, al: "E" }, { t: "TÍTULO", f: 6.4, al: "E" }, { t: "FORMATO", f: 1.2 }, { t: "ESCALA", f: 1.4 }], vb = Math.max(1, Math.ceil(kb.length / Ca)), wb = Math.min(330, (rb - (vb - 1) * 6) / vb), xb = pb, yb = qb, zb = 0;
for (var Ab = 0; Ab < vb; Ab++) {
var Bb = kb.slice(Ab * Ca, (Ab + 1) * Ca);
var Cb = ob.tabela(hb, xb, yb, wb, "ÍNDICE DE FOLHAS" + (vb > 1 ? " (" + (Ab + 1) + "/" + vb + ")" : ""), ub, Bb);
zb = Math.max(zb, Cb.h); xb += wb + 6;
}
return { escala: "SEM ESCALA", altura: yb + zb - mb.y, colunas: vb };
}
function Ra(gb, hb, ib, jb, kb, lb, mb) {
var nb = c(), ob = s(), pb = e().estilo(hb.padrao), qb = ib.prefixo, rb = ib.revisao, sb = v(hb.data).trim() || A(), tb = hb.empresa, ub = tb && typeof tb === "object" ? tb : null, vb = ub ? "" : v(tb), wb = rb.replace(/^R/i, "") || "00";
var xb = Da(ib, jb.pavimentos);
if (!xb.length && !ib.interiores.ativo) return { ok: false, folhas: [], avisos: mb.concat(["Nenhuma folha marcada para gerar."]) };
var yb = ib.fixos || {}, zb = {}, Ab = ib.formatosFolha || {};
var Bb = { areas: {} };
Object.keys(Ab).forEach(function (Vc) { var Wc = nb.geometria(Ab[Vc], "paisagem", "RA"); Bb.areas[Vc] = { w: Wc.area.w, h: Wc.area.h }; });
var Cb = { E: pb, defs: xb, fixos: yb };
Cb.novoC = function (Vc, Wc, Xc) {
var Yc = nb.geometria(Vc, "paisagem", "RA");
return { E: pb, geo: Yc, A: Yc.area, dados: jb, antes: kb.antes, depois: kb.depois, estadoDepois: kb.estadoDepois, idx: lb, op: { rua: ib.rua, logo: hb.logo, estiloCorte: hb.estiloCorte, passeio: hb.passeio, ruaMeia: hb.ruaMeia, coresFachada: hb.coresFachada, situacao: hb.situacao, baldrame: hb.baldrame }, cfg: ib, vista: hb.vista || null, avisos: Xc, avisosFolha: {},
plano: { k: 1000 / Wc.escala, escala: Wc.escala, caixa: Wc.caixa }, escalaSit: Y(lb, Yc), cortes: j().escolherCortes(jb, kb.depois, hb.cortes), prefixo: qb, rev: rb, empObj: ub, total: 0, formatoNome: Vc,
numeroDe: function (Zc) { return zb[Zc] || "(não gerada)"; }, emBlocos: true, depurar: hb.depurar,
temTipo: function (Zc) { return xb.some(function (_c) { return _c.tipo === Zc; }); } };
};
var Db = [];
var Eb = [], Fb = [], Gb = null, Hb = ib.interiores.formato === "AUTO" ? "A3" : (ib.interiores.formato || "A3");
if (ib.interiores && ib.interiores.ativo) {
var Ib = l();
if (!Ib || !Ib.montarBlocos) mb.push("O motor do caderno de interiores (js/arqinteriores.js) não carregou.");
else {
var Jb = ib.interiores.formato === "AUTO" ? ["A3", "A2"] : [Hb], Kb = null;
Jb.forEach(function (Vc) {
var Wc = nb.geometria(Vc, "paisagem", "RA"), Xc = [], Yc = Cb.novoC(Vc, { escala: 50, caixa: jb.caixa }, Xc), Zc = null;
try { Zc = Ib.montarBlocos(Yc, ib.interiores, Wc, pb, { fixos: yb }); } catch (bd) { mb.push("Caderno de interiores: " + (bd && bd.message ? bd.message : String(bd))); return; }
var _c = Wc.area, $c = Zc.itens.length ? Zc.itens.reduce(function (bd, cd) { var dd = 0; cd.blocos.forEach(function (ed) { dd += ed.w * ed.h; }); return bd + dd / (_c.w * _c.h); }, 0) / Zc.itens.length : 0;
var ad = { fm: Vc, g: Wc, ri: Zc, n: Zc.itens.length, med: $c, ok: $c >= 0.30 };
if (!Kb || (ad.ok && !Kb.ok) || (ad.ok === Kb.ok && (ad.n < Kb.n || (ad.n === Kb.n && ad.med > Kb.med)))) Kb = ad;
Db.push({ formato: Vc, folhas: ad.n, ocupacaoMedia: $c });
});
if (Kb) { Hb = Kb.fm; Gb = Kb.g; Eb = Kb.ri.itens; Fb = Kb.ri.blocos; Kb.ri.avisos.forEach(function (Vc) { mb.push(Vc); }); }
}
}
var Lb = Eb.map(function (Vc) { return [Vc.def.numero, Vc.def.titulo, Hb, Vc.escala]; });
var Mb = [], Nb = {}, Ob = null, Pb = null;
if (xb.length) {
var Qb = ib.formato === "AUTO", Rb = Qb ? ["A3", "A2", "A1", "A0"] : [ib.formato];
if (Qb && ib.arranjoFormato && (Object.keys(Ab).length || Object.keys(yb).some(function (Vc) { return !/^int:/.test(Vc); }))) Rb = [ib.arranjoFormato];
var Sb = null;
var Tb = function (Vc) { Vc.forEach(function (Wc) {
var Xc = [], Yc = X(jb, { formato: Wc, escala: ib.escala }, Xc), Zc = !Yc.estourou && (!Qb || Yc.escala <= 100);
if (Qb && !Zc && Rb.length > 1 && Wc !== Rb[Rb.length - 1]) { Mb.push({ formato: Wc, res: { folhas: [], naoCabe: ["escala"], ocupacaoMedia: 0 }, ok: false }); return; }
var _c = Ha(Cb, Wc, Yc, Xc), $c = _c.c.geo, ad = { w: $c.area.w, h: $c.area.h }, bd = Pa(ob, _c.blocos, ad, Bb);
var cd = []; for (var dd = 0; dd < bd.folhas.length; dd++) cd.push(["ARQ-00", "TÍTULO DA FOLHA", Wc, "1:50"]);
bd = Pa(ob, _c.blocos.concat(Ia(Cb, _c.c, cd.concat(Lb))), ad, Bb);
Nb[Wc] = { rr: _c, fe: Yc, av: Xc, geo: $c, ok: Zc };
Mb.push({ formato: Wc, res: bd, ok: Zc });
Sb = Wc;
}); };
var Ub = hb.vista && hb.vista.visual && hb.vista.semModelo && f() && f().visual && Rb.length > 1 ? hb.vista : null;
if (Ub) {
var Vb = f().ligarVisual(null);
try { hb.vista = Ub.semModelo(); Tb(Rb); } finally { hb.vista = Ub; f().ligarVisual(Vb); }
Pb = ob.escolherFormato(Mb.filter(function (Vc) { return Nb[Vc.formato]; }));
if (Pb.formato) {
var Wb = 0; Mb.forEach(function (Vc) { if (Vc.formato === Pb.formato) Wb = Vc.res.naoCabe.length; });
Tb([Pb.formato]);
if (Mb[Mb.length - 1].res.naoCabe.length > Wb) { Mb = []; Nb = {}; Tb(Rb); }
else Pb.motivo += " (sem o modelo de vista)";
}
} else Tb(Rb);
if (!Ub || !Mb.length || !/sem o modelo/.test(Pb.motivo || "")) Pb = ob.escolherFormato(Mb.filter(function (Vc) { return Nb[Vc.formato]; }));
if (!Pb.formato) Pb = { formato: Sb, candidatos: [], motivo: "único formato" };
}
var Xb = Pb ? Pb.formato : null, Yb = Xb ? Nb[Xb] : null, Zb = [], _b = { total: 0, textoTexto: 0, textoLinha: 0, foraJanela: 0, blocosSobrepostos: 0, blocosCortados: 0, blocosPerto: 0, porFolha: [] };
var $b = { arranjo: "auto", formato: Xb, motivo: Pb ? Pb.motivo : "", candidatos: Pb ? Pb.candidatos : [], meta: ob.META, folhas: [], interiores: { formato: Hb, candidatos: Db, grupos: [], ocupacaoMedia: 0 } };
var ac = null, bc = null, cc = [], dc = [], ec = null;
if (Yb) {
var fc = Yb.rr, gc = Yb.geo, hc = { w: gc.area.w, h: gc.area.h }, ic = !!hb.grafico && ib.arranjo !== "serie";
var jc = function (Vc) { return ic ? Oa(ob, Vc, hc) : Vc; };
ac = fc.c;
var kc = Pa(ob, jc(fc.blocos), hc, Bb), lc = kc.folhas.length, mc = null;
function linhasFalsas(Vc) { var Wc = []; for (var Xc = 0; Xc < Vc; Xc++) Wc.push(["ARQ-00", "TÍTULO DA FOLHA", Xb, "1:50"]); return Wc.concat(Lb); }
var nc = 0;
for (var oc = 0; oc < 6; oc++) {
var pc = Ia(Cb, ac, linhasFalsas(lc));
bc = Pa(ob, jc(fc.blocos.concat(pc)), hc, Bb);
nc = Math.max(nc, bc.folhas.length);
if (bc.folhas.length === lc) break;
lc = oc > 3 ? nc : bc.folhas.length;
}
var qc = lc, rc = {}; fc.blocos.forEach(function (Vc) { rc[Vc.id] = Vc; });
var sc = bc.folhas;
function numF(Vc) { return qb + "-" + z(Vc + 1); }
sc.forEach(function (Vc, Wc) { Vc.itens.forEach(function (Xc) { var Yc = rc[Xc.id]; if (Yc && !zb[Yc.tipo] && (Yc.tipo !== "quadros" || /:esquadrias$/.test(Yc.id))) zb[Yc.tipo] = numF(Wc); }); });
var tc = [];
var uc = sc.map(function (Vc) { return Vc.itens.map(function (Wc) { return rc[Wc.id] || { id: Wc.id, defId: "lista", tipo: "lista", titulo: "LISTA DE FOLHAS", tituloBloco: "LISTA DE FOLHAS", escala: "SEM ESCALA", ordem: 9999 }; }); });
uc.forEach(function (Vc, Wc) { tc.push([numF(Wc), La(Vc, fc.blocos.concat([{ id: "quadros:lista-1", defId: "lista", titulo: "LISTA DE FOLHAS", tituloBloco: "LISTA DE FOLHAS", ordem: 9999 }])), Ab[String(Wc + 1)] || Xb, Ja(Vc)]); });
while (tc.length < qc) tc.push(["", "", "", ""]);
var vc = Ia(Cb, ac, tc.concat(Lb));
vc.forEach(function (Vc) { rc[Vc.id] = Vc; });
var wc = vc.every(function (Vc) { var Wc = null; sc.forEach(function (Xc) { Xc.itens.forEach(function (Yc) { if (Yc.id === Vc.id) Wc = Yc; }); }); return Wc && Math.abs(Wc.w - Vc.w) < 0.05 && Math.abs(Wc.h - Vc.h) < 0.05; });
if (!wc) bc = Pa(ob, jc(fc.blocos.concat(vc)), hc, Bb);
cc = fc.blocos.concat(vc);
var xc = {}; cc.forEach(function (Vc) { xc[Vc.id] = Vc; });
zb = {}; bc.folhas.forEach(function (Vc, Wc) { Vc.itens.forEach(function (Xc) { var Yc = xc[Xc.id]; if (Yc && !zb[Yc.tipo] && (Yc.tipo !== "quadros" || /:esquadrias$/.test(Yc.id))) zb[Yc.tipo] = numF(Wc); }); });
ac.total = bc.folhas.length;
function mkPr(Vc) { return nb.normalizar({ id: "arqpranchas", nome: L[ib.jogo] || L.executivo, formato: Vc, orientacao: "paisagem", origem: "arquitetura",
carimbo: { modelo: "RA", empresa: vb, responsavel: v(hb.responsavel), registro: v(hb.registro), titulo: v(hb.tituloProfissional), obra: v(hb.obra), proprietario: v(hb.proprietario),
contratante: v(hb.contratante), local: v(hb.local), codigo: qb, data: sb, revisoes: [[wb, ib.descricaoRevisao, sb]] },
folhas: bc.folhas.map(function (Wc, Xc) { var Yc = Wc.itens.map(function (Zc) { return xc[Zc.id]; }).filter(Boolean); return { id: "folha-" + z(Xc + 1), n: Xc + 1, conteudo: La(Yc, cc), escala: Ja(Yc), numero: qb + " " + rb }; }) }); }
ec = mkPr(Xb);
var yc = {}, zc = {}, Ac = {};
var Bc = {}; cc.forEach(function (Vc) { yc[Vc.id] = Vc.bloco; Bc[Vc.id] = Vc.escala; });
bc.folhas.forEach(function (Vc, Wc) {
var Xc = Ab[String(Wc + 1)] || Xb;
if (!Ac[Xc]) { Ac[Xc] = nb.geometria(Xc, "paisagem", "RA"); zc[Xc] = Xc === Xb ? ec : mkPr(Xc); }
var Yc = Ac[Xc], Zc = zc[Xc], _c = Yc.area, $c = [_c.x - 1, _c.y - 1, _c.x + _c.w + 1, _c.y + _c.h + 1];
var ad = Vc.itens.map(function (nd) { return xc[nd.id]; }).filter(Boolean), bd = z(Wc + 1), cd = e().novo(pb, true), dd = ob.compor(cd, Vc, yc, _c, { escalas: Bc, soDesenhos: !!(f() && f().grafico) });
var ed = e().conferir(cd, $c), fd = ob.conferir(dd.colocados, _c);
_b.textoTexto += ed.textoTexto.length; _b.textoLinha += ed.textoLinha.length; _b.foraJanela += ed.foraJanela.length;
_b.blocosSobrepostos += fd.sobrepostos.length; _b.blocosCortados += fd.cortados.length; _b.blocosPerto += fd.pertoDemais.length;
_b.total += ed.total + fd.total;
_b.porFolha.push({ numero: numF(Wc), textoTexto: ed.textoTexto, textoLinha: ed.textoLinha, foraJanela: ed.foraJanela, detalhe: ed.detalhe || [], blocos: fd });
var gd = [], hd = [], id = [], jd = {};
ad.slice().sort(function (nd, od) { return nd.ordem - od.ordem; }).forEach(function (nd) {
if (gd.indexOf(nd.tipo) < 0) gd.push(nd.tipo);
if (!jd[nd.defId]) { jd[nd.defId] = 1; var od = null; fc.defs.forEach(function (pd) { if (pd.id === nd.defId) od = pd; }); if (od) { hd.push({ id: od.id, tipo: od.tipo, numero: numF(Wc) }); id = id.concat(od.avisos || []); } }
});
if (!hd.length) hd.push({ id: "lista", tipo: "lista", numero: numF(Wc) });
var kd = { id: "folha-" + bd, tipo: "arranjo", tipos: gd, defs: hd, titulo: La(ad, cc), rotulo: bd, numero: numF(Wc) };
hd.forEach(function (nd) { var od = null; fc.defs.forEach(function (pd) { if (pd.id === nd.id) od = pd; }); ac.avisosFolha[nd.id] = od ? (od.avisos || []).map(function (pd) { return pd.replace(/^ARQ-(\d\d)(?=:)/, function (qd, rd) { return zb[Ba[rd]] || qd; }); }) : []; });
var ld = ea(ac, kd, cd, {}, Zc, Zc.folhas[Wc], bd, Yc, pb);
var md = { id: kd.id, tipo: "arranjo", tipos: gd, rotulo: bd, numero: kd.numero, titulo: kd.titulo, formato: Xc, escala: Ja(ad), svg: ld, blocos: ad.map(function (nd) { return nd.id; }), ocupacao: Vc.ocupacao };
if (hb.depurar) md.caixasTexto = cd.caixas;
Zb.push(md);
$b.folhas.push({ numero: kd.numero, formato: Xc, area: { w: _c.w, h: _c.h }, ocupacao: Vc.ocupacao, blocos: Vc.itens.map(function (nd) { var od = xc[nd.id] || {}; return { id: nd.id, tipo: od.tipo, titulo: od.tituloBloco || od.titulo, x: nd.x, y: nd.y, w: nd.w, h: nd.h, fixo: !!nd.fixo, grupo: od.grupo }; }) });
});
if (ib.conjuntos.capa) {
var Cc = bc.folhas.map(function (Vc, Wc) { var Xc = Vc.itens.map(function (Yc) { return xc[Yc.id]; }).filter(Boolean); return [numF(Wc), La(Xc, cc), Ab[String(Wc + 1)] || Xb, Ja(Xc)]; });
var Dc = [[qb + "-00", "CAPA E ÍNDICE DE FOLHAS", Xb, "SEM ESCALA"]].concat(Cc).concat(Lb);
var Ec = Ac[Xb] || gc, Fc = zc[Xb] || ec, Gc = e().novo(pb, true), Hc = { id: "capa", tipo: "capa", titulo: "CAPA E ÍNDICE DE FOLHAS", rotulo: "00", numero: qb + "-00", carimboFolha: "00/" + z(bc.folhas.length) };
var Ic = null;
try { Ic = Qa({ A: Ec.area, E: pb }, Gc, hb, ib, Dc, sb); }
catch (Vc) { mb.push("Capa: " + (Vc && Vc.message ? Vc.message : String(Vc))); Gc.texto(Ec.area.x + 10, Ec.area.y + 20, "ERRO AO DESENHAR A CAPA - ver avisos", pb.T.titulo, { cor: C }); }
var Jc = e().conferir(Gc, [Ec.area.x - 1, Ec.area.y - 1, Ec.area.x + Ec.area.w + 1, Ec.area.y + Ec.area.h + 1]);
_b.textoTexto += Jc.textoTexto.length; _b.textoLinha += Jc.textoLinha.length; _b.foraJanela += Jc.foraJanela.length; _b.total += Jc.total;
_b.porFolha.unshift({ numero: Hc.numero, textoTexto: Jc.textoTexto, textoLinha: Jc.textoLinha, foraJanela: Jc.foraJanela, blocos: { sobrepostos: [], pertoDemais: [], cortados: [], total: 0 } });
var Kc = {}; Object.keys(ac).forEach(function (Vc) { Kc[Vc] = ac[Vc]; }); Kc.avisosFolha = {}; Kc.total = bc.folhas.length;
var Lc = nb.normalizar({ id: "arqcapa", nome: "Arquitetura - capa", formato: Xb, orientacao: "paisagem", origem: "arquitetura",
carimbo: { modelo: "RA", empresa: vb, responsavel: v(hb.responsavel), registro: v(hb.registro), titulo: v(hb.tituloProfissional), obra: v(hb.obra), proprietario: v(hb.proprietario), contratante: v(hb.contratante), local: v(hb.local), codigo: qb, data: sb, revisoes: [[wb, ib.descricaoRevisao, sb]] },
folhas: [{ id: "capa", n: 0, conteudo: Hc.titulo, escala: "SEM ESCALA", numero: qb + " " + rb }] });
void Fc;
var Mc = ea(Kc, Hc, Gc, {}, Lc, Lc.folhas[0], "00", Ec, pb);
var Nc = { id: "capa", tipo: "capa", tipos: ["capa"], rotulo: "00", numero: Hc.numero, titulo: Hc.titulo, formato: Xb, escala: "SEM ESCALA", svg: Mc, blocos: [], ocupacao: Ic ? Math.min(1, Ic.altura / Ec.area.h) : 0 };
if (hb.depurar) Nc.caixasTexto = Gc.caixas;
Zb.unshift(Nc);
}
$b.ocupacaoMedia = bc.folhas.reduce(function (Vc, Wc) { return Vc + Wc.ocupacao; }, 0) / (bc.folhas.length || 1);
$b.layout = ob.layoutDe(bc, { formato: Xb });
$b.area = { w: hc.w, h: hc.h }; $b.formatosFolha = Ab;
$b.blocos = cc.map(function (Vc) { return { id: Vc.id, tipo: Vc.tipo, titulo: Vc.tituloBloco || Vc.titulo, w: Vc.w, h: Vc.h, grupo: Vc.grupo, ordem: Vc.ordem }; });
$b.naoCabe = bc.naoCabe;
Yb.av.forEach(function (Vc) { mb.push(Vc.replace(/^ARQ-(\d\d)(?=:)/, function (Wc, Xc) { return zb[Ba[Xc]] || Wc; })); });
bc.avisos.forEach(function (Vc) { mb.push("Arranjo: " + Vc); });
bc.naoCabe.forEach(function (Vc) { mb.push("Arranjo: o bloco " + Vc + " não cabe na folha " + Xb + " na escala escolhida: use um formato maior."); });
}
if (Eb.length) {
var Oc = ib.interiores.prefixo, Pc = Cb.novoC(Hb, { escala: 50, caixa: jb.caixa }, mb); Pc.geo = Gb; Pc.A = Gb.area; Pc.prefixo = Oc; Pc.total = Eb.length; Pc.avisosFolha = {};
var Qc = nb.normalizar({ id: "arqinteriores", nome: "Arquitetura - caderno de interiores", formato: Hb, orientacao: "paisagem", origem: "arquitetura",
carimbo: { modelo: "RA", empresa: vb, responsavel: v(hb.responsavel), registro: v(hb.registro), titulo: v(hb.tituloProfissional), obra: v(hb.obra), proprietario: v(hb.proprietario),
contratante: v(hb.contratante), local: v(hb.local), codigo: Oc, data: sb, revisoes: [[wb, ib.descricaoRevisao, sb]] },
folhas: Eb.map(function (Vc, Wc) { return { id: Vc.def.id, n: Wc + 1, conteudo: Vc.def.titulo, escala: Vc.escala, numero: Oc + " " + rb }; }) });
var Rc = Gb.area, Sc = [Rc.x - 1, Rc.y - 1, Rc.x + Rc.w + 1, Rc.y + Rc.h + 1];
Eb.forEach(function (Vc, Wc) {
var Xc = e().conferir(Vc.D, Sc), Yc = Vc.conf || { sobrepostos: [], pertoDemais: [], cortados: [], total: 0 };
_b.textoTexto += Xc.textoTexto.length; _b.textoLinha += Xc.textoLinha.length; _b.foraJanela += Xc.foraJanela.length;
_b.blocosSobrepostos += Yc.sobrepostos.length; _b.blocosCortados += Yc.cortados.length; _b.blocosPerto += Yc.pertoDemais.length; _b.total += Xc.total + Yc.total;
_b.porFolha.push({ numero: Vc.def.numero, textoTexto: Xc.textoTexto, textoLinha: Xc.textoLinha, foraJanela: Xc.foraJanela, detalhe: Xc.detalhe || [], blocos: Yc });
Pc.avisosFolha[Vc.def.id] = mb.filter(function ($c) { return $c.indexOf(Vc.def.numero) === 0; });
var Zc = ea(Pc, Vc.def, Vc.D, Vc.res, Qc, Qc.folhas[Wc], Vc.def.rotulo, Gb, pb);
var _c = { id: Vc.def.id, tipo: Vc.def.tipo, tipos: Vc.def.tipos, rotulo: Vc.def.rotulo, numero: Vc.def.numero, titulo: Vc.def.titulo, formato: Hb, escala: Vc.escala, svg: Zc, ambienteId: Vc.def.ambienteId, carimboFolha: Vc.def.carimboFolha, blocos: Vc.def.blocos };
if (hb.depurar) _c.caixasTexto = Vc.D.caixas;
Zb.push(_c);
});
var Tc = {};
Fb.forEach(function (Vc) { var Wc = (Tc[Vc.grupo] = Tc[Vc.grupo] || { grupo: Vc.grupo, folhas: [], blocos: Vc.blocos.map(function (Xc) { return { id: Xc.id, w: Xc.w, h: Xc.h, grupo: Xc.grupo, ordem: Xc.ordem, tipo: Xc.tipo }; }) }); Wc.folhas.push({ numero: Vc.folha, k: Vc.k, ocupacao: (Vc.res.folhas.filter(function (Xc) { return Xc.itens.some(function (Yc) { return Vc.blocos.some(function (Zc) { return Zc.id === Yc.id; }); }); })[0] || { ocupacao: 0 }).ocupacao }); });
$b.interiores.grupos = Object.keys(Tc).map(function (Vc) { return Tc[Vc]; });
$b.interiores.folhas = Eb.map(function (Vc) { var Wc = Gb.area, Xc = 0; Vc.blocos.forEach(function (Yc) { Xc += Yc.w * Yc.h; }); return { numero: Vc.def.numero, ocupacao: Xc / (Wc.w * Wc.h), blocos: Vc.def.blocos }; });
$b.interiores.ocupacaoMedia = $b.interiores.folhas.length ? $b.interiores.folhas.reduce(function (Vc, Wc) { return Vc + Wc.ocupacao; }, 0) / $b.interiores.folhas.length : 0;
}
if (!Zb.length) return { ok: false, folhas: [], avisos: mb.concat(["Nenhuma folha gerada."]) };
Zb.forEach(function (Vc) { if (/NaN|undefined/.test(Vc.svg)) mb.push("Folha " + Vc.numero + ": há valor inválido (NaN/undefined) no desenho."); });
var Uc = Zb.map(function (Vc) { return { numero: Vc.numero, titulo: Vc.titulo, formato: Vc.formato, escala: Vc.escala }; });
return { ok: true, folhas: Zb, formato: Xb || Hb, escalaPlanta: Yb ? Yb.fe.escala : null, indices: lb, lista: Uc, avisos: mb, verificacao: _b, prefixo: qb, revisao: rb, diagrama: $b };
}
function Sa(gb, hb) {
var ib = i(), jb = k(), kb = gb.D, lb = gb.A, mb = gb.bloco || function (rb, sb) { return sb(); }, nb = mb("desenho", function () { return ib.situacao(gb); });
var ob = Math.min(176, Math.max(140, lb.w * 0.34)), pb = lb.x + lb.w - ob - 2, qb = lb.y + 14;
mb("quadros", function () {
var rb = jb.quadroAreas(kb, pb, qb, ob - 2, gb.idx); qb += rb.h + 8;
var sb = jb.quadroIndices(kb, pb, qb, ob - 2, gb.idx); qb += sb.h + 6;
var tb = gb.idx.limites;
if (f() && f().grafico) { if (tb && tb.conferir) { var ub = "ARQ-01: os limites do município são de EXEMPLO (" + v(tb.nome) + "): conferir na lei e no zoneamento do lote."; if (u(gb.avisos).indexOf(ub) < 0) gb.avisos.push(ub); } }
else if (tb && tb.conferir) { var vb = d().quebrar("Limites de EXEMPLO (" + v(tb.nome) + "): CONFERIR NA LEI e no zoneamento do lote.", kb.E.T.nota * 0.9, ob - 4); vb.forEach(function (xb) { kb.texto(pb, qb + kb.E.T.nota * 0.8, xb, kb.E.T.nota * 0.9, { cor: C }); qb += kb.E.T.nota * 1.4; }); qb += 3; }
else if (!(tb && (tb.ocupacaoMax != null || tb.permeavelMin != null || tb.aproveitamentoMax != null))) { kb.texto(pb, qb + kb.E.T.nota * 0.8, "Limites do município: informe (taxa de ocupação, permeabilidade).", kb.E.T.nota * 0.9, { cor: C }); qb += kb.E.T.nota * 1.6 + 3; }
var wb = jb.quadroRecuos(kb, pb, qb, ob - 2, gb.idx);
});
return nb;
}
function Ta(gb, hb) {
var ib = i(), jb = k(), kb = gb.D, lb = gb.A, mb = gb.plano;
var nb = gb.emBlocos && gb.cfg.jogo === "legal" && typeof gb.bloco === "function";
var ob = function () { return ib.planta(gb, { modo: "layout", pav: hb.pav, titulo: hb.titulo, cotas: true, cotasInt: gb.cfg.cotasInternas, completo: true, cortes: true }); };
var pb = nb ? gb.bloco("planta", ob) : ob();
if (nb) {
var qb = u(gb.depois.ambientes).filter(function (Ab) { return Ab.status !== "demolido" && (hb.pav == null || Ab.pav === hb.pav); }), rb = hb.pav != null && u(gb.dados.pavimentos).length > 1 ? " - " + v(gb.dados.pavimentos[hb.pav].nome).toUpperCase() : "";
if (qb.length && jb.quadroAreasAmbientes) gb.bloco("quadro-areas", function () { jb.quadroAreasAmbientes(kb, lb.x + 4, lb.y + 4, 128, qb, "QUADRO DE ÁREAS" + rb); }, "QUADRO DE ÁREAS" + rb);
else gb.avisos.push(hb.numero + ": o modelo não tem ambiente delimitado neste pavimento: o quadro de áreas por ambiente não saiu (o total está na folha de situação).");
return pb;
}
var sb = pb.y + 14, tb = u(gb.dados.esquadrias).length, ub = Math.max(4.4, kb.E.T.tabela * 1.85), vb = (tb + 1) * ub + kb.E.T.tabelaCab * 2 + 4;
if (!gb.emBlocos && jb.quadroAreasAmbientes) {
var wb = u(gb.depois.ambientes).filter(function (Ab) { return Ab.status !== "demolido" && (hb.pav == null || Ab.pav === hb.pav); }), xb = (wb.length + 2) * ub + kb.E.T.tabelaCab * 2 + 6, yb = sb + 22;
if (wb.length && yb + xb <= lb.y + lb.h - 2 && lb.w > 200) jb.quadroAreasAmbientes(kb, lb.x + 4, yb, 128, wb, "QUADRO DE ÁREAS" + (hb.pav != null && u(gb.dados.pavimentos).length > 1 ? " - " + v(gb.dados.pavimentos[hb.pav].nome).toUpperCase() : ""));
else if (wb.length && pb.M && lb.w > 200) {
var zb = pb.M.ox + pb.M.larg + e().K.margemCotas + 6;
if (zb + 128 <= lb.x + lb.w - 2 && lb.y + 16 + xb <= lb.y + lb.h - 2) jb.quadroAreasAmbientes(kb, zb, lb.y + 16, 128, wb, "QUADRO DE ÁREAS" + (hb.pav != null && u(gb.dados.pavimentos).length > 1 ? " - " + v(gb.dados.pavimentos[hb.pav].nome).toUpperCase() : ""));
else gb.avisos.push(hb.numero + ": o quadro de áreas por ambiente não coube na folha (use formato maior).");
}
else if (wb.length) gb.avisos.push(hb.numero + ": o quadro de áreas por ambiente não coube sob a planta (use escala menor ou formato maior).");
}
if (gb.emBlocos) { }
else if (gb.cfg && gb.cfg.jogo === "legal") { }
else if (tb && sb + vb <= lb.y + lb.h - 2 && lb.w > 200) jb.quadroEsquadrias(kb, lb.x + 140, sb - 8, Math.min(lb.w - 144, 330), gb.dados.esquadrias);
else if (tb) gb.avisos.push(hb.numero + ": o quadro de esquadrias não coube sob a planta; está na folha " + gb.numeroDe("quadros") + ".");
void mb;
return pb;
}
function Ua(gb, hb) {
var ib = i(), jb = k(), kb = gb.D, lb = gb.A, mb = gb.bloco || function (sb, tb) { return tb(); }, nb = mb("planta", function () { return ib.forro(gb, hb && hb.porPavimento ? { porPavimento: true, pav: hb.pav } : null); });
var ob = nb.M.oy + nb.M.alt + e().K.margemCotas + 12, pb = u(gb.depois.ambientes), qb = nb.forros.length, rb = Math.max(4.4, kb.E.T.tabela * 1.85);
if (ob + (qb + 2) * rb + 14 <= lb.y + lb.h - 2) mb("quadro", function () { jb.quadroForros(kb, lb.x + 130, ob - 8, Math.min(lb.w - 134, 220), nb.forros, pb, (nb.luminarias || u(gb.dados.luminarias).filter(function (sb) { return sb.status !== "demolido"; })).length); });
return nb;
}
function Va(gb, hb, ib, jb) {
var kb = k(), lb = gb.D, mb = gb.A, nb = lb.E.T, ob = mb.y + 4, pb = mb.w - 8;
if (gb.emBlocos) {
gb.bloco("esquadrias", function () { kb.quadroEsquadrias(lb, mb.x + 4, mb.y + 4, Math.min(pb, 330), gb.dados.esquadrias); });
gb.bloco("acabamentos", function () { kb.quadroAcabamentos(lb, mb.x + 4, mb.y + mb.h / 2, Math.min(pb, 300), gb.depois.ambientes); });
var qb = u(gb.dados.esquadrias), rb = mb.h - 8, sb = [], tb = [];
qb.forEach(function (zb) {
var Ab = tb.concat([zb]);
if (tb.length && kb.detalheEsquadrias(lb, mb.x + 4, mb.y + 4, Math.min(pb, 330), Ab, { medir: true }).h > rb) { sb.push(tb); tb = [zb]; } else tb = Ab;
});
if (tb.length) sb.push(tb);
sb.forEach(function (zb, Ab) { gb.bloco(Ab ? "detalhes-" + (Ab + 1) : "detalhes", function () { kb.detalheEsquadrias(lb, mb.x + 4, mb.y + 4, Math.min(pb, 330), zb, Ab ? { continuacao: true } : null); }, e().S.grafico ? "DETALHE DAS ESQUADRIAS" : undefined); });
return { escala: "SEM ESCALA" };
}
e().titulo(lb, mb.x + 4, mb.y + 2, hb.titulo, "SEM ESCALA", 1); ob += 14;
var ub = kb.quadroEsquadrias(lb, mb.x + 4, ob, pb, gb.dados.esquadrias); ob += ub.h + 10;
var vb = kb.quadroAcabamentos(lb, mb.x + 4, ob, pb, gb.depois.ambientes); ob += vb.h + 10;
var wb = u(gb.dados.esquadrias).length ? kb.detalheEsquadrias(lb, mb.x + 4, ob, Math.min(pb, 330), gb.dados.esquadrias, { medir: true }).h : 0;
if (wb && ob + wb + 12 + (u(ib).length + 3) * Math.max(4.4, nb.tabela * 1.85) <= mb.y + mb.h - 2) { ob += kb.detalheEsquadrias(lb, mb.x + 4, ob, Math.min(pb, 330), gb.dados.esquadrias).h + 10; }
else if (wb) gb.avisos.push(hb.numero + ": o detalhe das esquadrias não coube nesta folha (use o arranjo automático).");
var xb = ib.map(function (zb) { return [zb.numero, zb.titulo, gb.formatoNome, (jb[zb.id] && jb[zb.id].escala) || "SEM ESCALA"]; });
u(gb.intItens).forEach(function (zb) { xb.push([zb.def.numero, zb.def.titulo, "A3", zb.escala]); });
var yb = [{ t: "FOLHA", f: 1.2, al: "E" }, { t: "TÍTULO", f: 6, al: "E" }, { t: "FORMATO", f: 1.2 }, { t: "ESCALA", f: 1.2 }];
kb.tabela(lb, mb.x + 4, ob, Math.min(pb, 300), "LISTA DE FOLHAS", yb, xb);
void nb;
return { escala: "SEM ESCALA" };
}
var Wa = [[1, "#ff0000"], [2, "#ffff00"], [3, "#00ff00"], [4, "#00ffff"], [5, "#0000ff"], [6, "#ff00ff"], [7, "#000000"], [8, "#808080"], [9, "#c0c0c0"], [30, "#ff7f00"]];
function Xa(gb) {
var hb = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(v(gb)); if (!hb) return 7;
var ib = parseInt(hb[1], 16), jb = parseInt(hb[2], 16), kb = parseInt(hb[3], 16), lb = 7, mb = Infinity;
Wa.forEach(function (nb) { var ob = /^#(..)(..)(..)$/.exec(nb[1]), pb = Math.pow(ib - parseInt(ob[1], 16), 2) + Math.pow(jb - parseInt(ob[2], 16), 2) + Math.pow(kb - parseInt(ob[3], 16), 2); if (pb < mb) { mb = pb; lb = nb[0]; } });
return lb;
}
function Ya(gb) { var hb = {}, ib = /([\w:-]+)="([^"]*)"/g, jb; while ((jb = ib.exec(gb))) hb[jb[1]] = jb[2]; return hb; }
function Za(gb) { return v(gb).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&amp;/g, "&"); }
var _a = { "MET-COTA": "ARQ-COTA", "MET-FINA": "ARQ-FINA", "MET-TABELA": "ARQ-TABELA", "MET-TITULO": "ARQ-TITULO", "MET-HACHURA": "ARQ-HACHURA", "MET-EIXO": "ARQ-EIXO" };
function $a(gb) {
var hb = r(); if (!hb || !gb || !gb.ok || !gb.folhas.length) return null;
var ib = hb.novoDoc({ unidade: "mm" }), jb = e().estilo(), kb = 50;
ib.escala = 1;
function lb(nb, ob, pb) {
var qb = _a[nb] || v(nb), rb = jb.camadas[v(nb)] || {}, sb = pb.stroke && pb.stroke !== "none" ? pb.stroke : pb.fill;
if (ob) qb = /MOLDURA/.test(qb) ? "FOLHA-MOLDURA" : "FOLHA-CARIMBO";
else if (!/^(ARQ|ACS|INC)-/.test(qb)) qb = "ARQ-SIMBOLO";
ib.especificar(qb, rb.mm || +pb["stroke-width"] || 0.18, (pb["stroke-dasharray"] || rb.dash) ? "TRACEJADO" : null, Xa(rb.cor || sb || "#000"));
return ib.camada(qb);
}
var mb = 0;
gb.folhas.forEach(function (nb) {
var ob = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(nb.svg) || [], pb = +ob[1] || 0, qb = +ob[2] || 0, rb = nb.svg.indexOf('<g data-folha-moldura="1">');
function sb(Wb, Xb) { return [mb + (+Wb), qb - (+Xb)]; }
var tb = /<(line|polygon|polyline|rect|circle|text|path)\b([^>]*?)(\/?)>([^<]*)/g, ub;
while ((ub = tb.exec(nb.svg))) {
var vb = ub[1], wb = Ya(ub[2]), xb = wb.fill, yb = wb.stroke && wb.stroke !== "none" ? wb.stroke : null, zb = rb >= 0 && ub.index > rb, Ab = wb["data-cam"];
if (vb === "line" && yb) { var Bb = sb(wb.x1, wb.y1), Cb = sb(wb.x2, wb.y2); ib.linha(lb(Ab, zb, wb), Bb[0], Bb[1], Cb[0], Cb[1]); }
else if (vb === "path") {
var Db = b("ArqCad", "./arqcad.js"), Eb = Db && Db.partesPath ? Db.partesPath(wb.d) : null; if (!Eb) continue; Eb = Eb.map(function (Wb) { return Wb.map(function (Xb) { return sb(Xb[0], Xb[1]); }); });
if (xb && xb !== "none" && !/^#f+$/i.test(xb)) ib.hachura(ib.camada("ARQ-FUNDO-CHEIO", 0.13, null, Xa(xb)), Eb, 1, true); if (yb) Eb.forEach(function (Wb) { ib.poli(lb(Ab, zb, wb), Wb, false); });
}
else if (vb === "polygon" || vb === "polyline") {
var Fb = v(wb.points).trim().split(/\s+/).map(function (Wb) { var Xb = Wb.split(","); return sb(Xb[0], Xb[1]); });
if (vb === "polygon" && xb && xb !== "none" && Fb.length > 2 && !/^#f+$/i.test(xb)) ib.hachura(ib.camada((zb ? "FOLHA" : "ARQ-FUNDO") + "-CHEIO", 0.13, null, Xa(xb)), [Fb], 1, true);
if (yb) ib.poli(lb(Ab, zb, wb), Fb, vb === "polygon");
} else if (vb === "rect") {
var Gb = +wb.x, Hb = +wb.y, Ib = +wb.width, Jb = +wb.height, Kb = [sb(Gb, Hb), sb(Gb + Ib, Hb), sb(Gb + Ib, Hb + Jb), sb(Gb, Hb + Jb)];
if (yb) ib.poli(lb(Ab, zb, wb), Kb, true);
else if (xb && xb !== "none" && !/^#f+$/i.test(xb)) ib.hachura(ib.camada((zb ? "FOLHA" : "ARQ-FUNDO") + "-CHEIO", 0.13, null, Xa(xb)), [Kb], 1, true);
} else if (vb === "circle") {
var Lb = sb(wb.cx, wb.cy); if (yb) ib.circulo(lb(Ab, zb, wb), Lb[0], Lb[1], +wb.r);
} else if (vb === "text" && ub[3] !== "/") {
var Mb = Za(ub[4]); if (!Mb.trim()) continue;
var Nb = sb(wb.x, wb.y), Ob = /rotate\(([-\d.eE]+)/.exec(wb.transform || ""), Pb = wb["text-anchor"], Qb = +wb["font-size"], Rb = Ob ? -(+Ob[1]) : 0;
var Sb = wb.fill && wb.fill !== "#000" && wb.fill !== "none";
var Tb = ib.camada(zb ? (Sb ? "FOLHA-TEXTO-PEND" : "FOLHA-TEXTO") : (Sb ? "ARQ-TEXTO-PEND" : "ARQ-TEXTO"), 0.18, null, Sb ? Xa(wb.fill) : 7);
if (Pb === "end") { var Ub = d().largTexto(Mb, Qb), Vb = Rb * Math.PI / 180; Nb = [Nb[0] - Ub * Math.cos(Vb), Nb[1] - Ub * Math.sin(Vb)]; }
ib.texto(Tb, Nb[0], Nb[1], Qb * 0.7, Mb, Rb, Pb === "middle");
}
}
mb += pb + kb;
});
return hb.escrever(ib);
}
function ab(gb) { return { legal: "JOGO-LEGAL", bombeiro: "JOGO-BOMBEIRO", acessibilidade: "JOGO-ACESSIBILIDADE", escadas: "JOGO-ESCADAS" }[gb && gb.jogo] || "JOGO-EXECUTIVO"; }
function bb(gb, hb) {
if (!gb || !gb.ok) return null;
if (hb === "svg") return gb.folhas.map(function (kb) { return { nome: kb.numero + " " + kb.titulo + ".svg", svg: kb.svg }; });
if (hb === "pdf") { var ib = q(); return ib ? ib.pdf(gb.folhas.map(function (kb) { return kb.svg; }), { titulo: gb.tituloPdf || "Projeto de arquitetura", imagensPorChave: gb.imagensPorChave || {} }) : null; }
if (hb === "dxf") return $a(gb);
if (hb === "cad") { var jb = b("ArqCad", "./arqcad.js"); return jb ? jb.zip(gb, { dxfNome: P(gb.cliente, ab(gb), gb.revisao) + ".dxf" }) : null; }
return null;
}
function cb(gb, hb) {
var ib = q(), jb = hb || {}; if (!gb || !gb.ok || !ib) return [];
var kb = v(jb.cliente || gb.cliente), lb = jb.revisao || gb.revisao, mb = {};
return gb.folhas.map(function (nb) {
var ob = P(kb, nb.numero, lb), pb = ob, qb = 1;
while (mb[pb]) { qb++; pb = ob + "-" + qb; }
mb[pb] = 1;
return { nome: pb + ".pdf", numero: nb.numero, titulo: nb.titulo, dados: ib.pdf([nb.svg], { titulo: nb.numero + " - " + nb.titulo, imagensPorChave: gb.imagensPorChave || {} }) };
});
}
function db(gb, hb) {
var ib = b("BimBcf", "./bimbcf.js"), jb = cb(gb, hb); if (!ib || !ib.zipEscrever || !jb.length) return null;
var kb = {}; jb.forEach(function (lb) { kb[lb.nome] = lb.dados; });
return ib.zipEscrever(kb);
}
function eb(gb, hb) {
var ib = g(), jb = l(), kb = [];
if (!ib || !jb || !gb || !gb.estado) return { lista: [], avisos: [] };
var lb = hb || {}, mb = ib.extrair(gb, { pavimentos: lb.pavimentos, fase: lb.fase }), nb = S(gb, mb, { pavimentos: lb.pavimentos, fase: lb.fase }, kb);
return { lista: jb.listarAmbientes(mb, nb.depois), avisos: kb };
}
var fb = { VERSAO: 1, gerar: ra, gerarExecutiva: xa, proximoNumero: va, nomeArquivo: P, nomeJogo: ab, arquivosPorFolha: cb, zipDasFolhas: db, JOGO_LEGAL: J, aplicarJogo: K, ambientesInteriores: eb, exportar: bb, configPadrao: H, normalizarConfig: I, paraDxf: $a, CONJUNTOS: D, ROTULO_CONJUNTO: E, FORMATOS: G,
_cad: za,
_int: { K_FOTO: ja, argsPlanta: na, argsIso: ma, situacoes: S, estadoSem: R, idsPorStatus: Q, escolherFormatoEscala: X, caixaPlano: U, blocosNotas: ba, temasDosBlocos: Oa, juntarPavimentos: Ka } };
a.ArqPranchas = fb;
if (typeof module !== "undefined" && module.exports) module.exports = fb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
