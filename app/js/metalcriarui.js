/*RA:8fc2988323c653a04025379454484b9a:fa1af950a123a47e29a39abfab140177*/
(function (a) {
"use strict";
var b = { "met-pilar": "pilar", "met-viga": "viga", "met-diagonal": "diagonal", "met-terca": "terca", "met-chapa-cliques": "chapa" };
var c = { pilar: "met-pilar", viga: "met-viga", diagonal: "met-diagonal", terca: "met-terca", chapa: "met-chapa-cliques" };
var d = "orcapro:metal:criar:v1";
var e = ["ASTM A572 Gr.50", "ASTM A36", "ASTM A992", "ASTM A500 Gr.B", "SAE 1020", "ZAR 345", "ZAR 230"];
var f = ["ASTM A36", "ASTM A572 Gr.50", "SAE 1020", "SAE 1045", "Inox AISI 304"];
function g() { return a.MetalCriar || null; }
function h() { return a.BimMetal || null; }
function i() { return a.BIM || null; }
function j() { return a.BimPlano || null; }
function k() { return a.BimArqUI || null; }
function l() { return a.BimBarraOpcoes || null; }
function m() { return a.BimPrecisao || null; }
function n() { return a.BimPlantaModelar || null; }
function o() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (ca) { return false; } }
function p(ca, da) { if (ca == null || ca === "") return da; var ea = Number(String(ca).replace(",", ".")); return isFinite(ea) ? ea : da; }
function q(ca) { return Array.isArray(ca) ? ca : []; }
function r(ca) { return typeof ca === "number" && isFinite(ca); }
function s(ca) { return String(ca == null ? "" : ca).replace(/[&<>"]/g, function (da) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[da]; }); }
function t(ca, da) { da = da == null ? 2 : da; return (Math.round(p(ca, 0) * Math.pow(10, da)) / Math.pow(10, da)).toFixed(da).replace(".", ","); }
function u(ca) { return (ca >= 0 ? "+" : "−") + t(Math.abs(ca)); }
function v(ca) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(ca); } catch (da) {} }
function w(ca, da, ea) { try { if (a.UI && a.UI.toast) a.UI.toast(ca, da || "info", ea || 6000); } catch (fa) {} }
function x(ca) { return ca == null ? ca : JSON.parse(JSON.stringify(ca)); }
function y(ca) { var da = m(); return da && da.lerNumero ? da.lerNumero(ca) : p(ca, null); }
function z(ca, da) {
try { var ea = a.getComputedStyle(a.document.documentElement).getPropertyValue(ca).trim(); if (ea) return ea; } catch (fa) {}
return da;
}
function A() {
var ca = g() ? g().FERRAMENTAS : {};
function da(ea) { return ca[ea] || {}; }
return {
pilar: { cat: da("pilar").perfil || "W250X32.7", giro: 0, just: "centro", lado: "centro", espelhar: false, aco: "ASTM A572 Gr.50", nivelBase: "", deslBase: 0, topo: "acima", deslTopo: 0, altura: 0 },
viga: { cat: da("viga").perfil || "W250X25.3", giro: 0, just: "topo", lado: "centro", espelhar: false, aco: "ASTM A572 Gr.50", ref: "acima", desl: 0, encadear: false,
vpModo: "auto", vpTopo: "ferramenta", vpMax: 12, vpEmenda: "pilar" },
diagonal: { cat: da("diagonal").perfil || "L51X51X4.8", giro: 0, just: "centro", lado: "centro", espelhar: false, aco: "ASTM A36", ref: "atual", desl: 0, encadear: false },
terca: { cat: da("terca").perfil || "Ue 150 x 60 x 20 x 3,00", giro: 0, just: "base", lado: "centro", espelhar: false, aco: "ASTM A36", ref: "acima", desl: 0, encadear: false },
chapa: { t: 0.0125, lado: "acima", aco: "ASTM A36", ref: "atual", desl: 0, naFace: true },
encaixe: true, cotasEixos: true, niveis3d: false
};
}
function B(ca, da) {
if (!da || typeof da !== "object") return ca;
Object.keys(ca).forEach(function (ea) {
if (ca[ea] && typeof ca[ea] === "object") { if (da[ea] && typeof da[ea] === "object") Object.keys(ca[ea]).forEach(function (fa) { if (da[ea][fa] != null && typeof da[ea][fa] === typeof ca[ea][fa]) ca[ea][fa] = da[ea][fa]; }); }
else if (da[ea] != null && typeof da[ea] === typeof ca[ea]) ca[ea] = da[ea];
});
return ca;
}
var C = null;
function D() {
if (!C) { var ca = null; try { ca = JSON.parse(a.localStorage.getItem(d) || "null"); } catch (da) { ca = null; } C = B(A(), ca); }
return C;
}
function E() { try { a.localStorage.setItem(d, JSON.stringify(C)); } catch (ca) { } }
function F(ca) { var da = D()[ca], ea = g(); var fa = da && da.cat && ea ? ea.perfilCat(da.cat) : null; return fa || (ea ? ea.perfilCat(A()[ca].cat) : null); }
function G() {
try { var ca = k(); return ca && ca.niveis ? ca.niveis().map(function (da) { return { id: String(da.id), nome: da.nome, elevacao: +da.elevacao || 0, peDireito: da.peDireito != null ? +da.peDireito : null }; }) : []; } catch (da) { return []; }
}
function H() {
try { var ca = k(), da = ca && ca.nivelAtivo ? ca.nivelAtivo() : null; return da ? { id: String(da.id), nome: da.nome, elevacao: +da.elevacao || 0, peDireito: da.peDireito != null ? +da.peDireito : null } : null; } catch (ea) { return null; }
}
function I(ca) { return G().filter(function (da) { return da.id === String(ca); })[0] || null; }
function J(ca) { if (!ca) return null; return G().filter(function (da) { return da.elevacao > ca.elevacao + 1e-6; }).sort(function (da, ea) { return da.elevacao - ea.elevacao; })[0] || null; }
function K() { var ca = i(); try { return ca && ca.editarBase ? ca.editarBase() : 0; } catch (da) { return 0; } }
function L(ca) { return ca && ca.peDireito > 0 ? ca.peDireito : 3; }
function M(ca) {
var da = D()[ca];
if (ca === "viga") { try { var ea = k(); if (ea && ea.vigaTopo && ea.vigaTopo() === "nivel") return "atual"; } catch (fa) {} }
return da.ref;
}
function N(ca) {
var da = D()[ca], ea = H(), fa = p(da.desl, 0), ga = M(ca);
if (!ea) return K() + (ga === "acima" ? 3 : 0) + fa;
if (ga === "acima") { var ha = J(ea); return (ha ? ha.elevacao : ea.elevacao + L(ea)) + fa; }
if (ga && ga !== "atual") { var ia = I(ga); if (ia) return ia.elevacao + fa; }
return ea.elevacao + fa;
}
function O(ca) { var da = D()[ca], ea = H(); return { ref: M(ca), nivel: ea ? ea.id : null, desl: p(da.desl, 0) }; }
function P() {
var ca = D().pilar, da = H(), ea = ca.nivelBase ? (I(ca.nivelBase) || da) : da;
var fa = (ea ? ea.elevacao : K()) + p(ca.deslBase, 0), ga, ha = ca.altura > 0 ? ca.altura : L(ea);
if (!ea || ca.topo === "altura") ga = fa + ha;
else if (ca.topo === "acima") { var ia = J(ea); ga = ia ? ia.elevacao + p(ca.deslTopo, 0) : fa + ha; }
else { var ja = I(ca.topo); ga = ja ? ja.elevacao + p(ca.deslTopo, 0) : fa + ha; }
return { base: fa, topo: ga, nivel: { base: ea ? ea.id : null, deslBase: p(ca.deslBase, 0), topo: ca.topo, deslTopo: p(ca.deslTopo, 0) } };
}
function Q(ca) {
var da = G().filter(function (fa) { return Math.abs(fa.elevacao - ca) < 1e-4; })[0];
if (da) return da.nome + " (" + u(ca) + " m)";
var ea = H(); if (ea) return ea.nome + " " + u(ca - ea.elevacao) + " m (cota " + u(ca) + ")";
return "cota " + u(ca) + " m";
}
function R(ca) { return { o: [0, ca, 0], u: [1, 0, 0], v: [0, 0, -1], n: [0, 1, 0], horizontal: true, y: ca }; }
function S(ca) {
var da = j(), ea = da && da.ativo ? da.ativo() : null;
if (ea) { var fa = { o: ea.o, u: ea.u, v: ea.v, n: ea.n, horizontal: !!ea.horizontal, y: ea.horizontal ? ea.o[1] : null, definido: true, rotulo: ea.rotulo }; return fa; }
var ga = ca === "pilar" ? P().base : N(ca || "viga"), ha = R(ga);
ha.rotulo = Q(ga);
return ha;
}
function T(ca, da, ea, fa) {
var ga = g(), ha = D()[ca]; if (!ga) return { erro: "O motor de criar (js/metalcriar.js) não carregou." };
if (ca === "pilar") {
var ia = P();
return ga.pilar(ea, { cat: F("pilar"), giro: ha.giro, just: ha.just, lado: ha.lado, espelhar: ha.espelhar, aco: ha.aco, base: ia.base, topo: ia.topo, nivel: ia.nivel });
}
if (!da.length) return null;
if (ca === "chapa") return ga.chapa(da[0], ea, fa, { t: ha.t, lado: ha.lado, aco: ha.aco, nivel: O("chapa") });
return ga.barra(da[0], ea, { ferr: ca, cat: F(ca), giro: ha.giro, just: ha.just, lado: ha.lado, espelhar: ha.espelhar, aco: ha.aco, nivel: O(ca) });
}
function U(ca, da) {
var ea = a.MetalVigasPilares, fa = D().viga; if (!ea || !ca || !da || !o()) return null;
try { return ea.planoLinha(Y().caixas, ca, da, { cat: F("viga"), modo: fa.vpModo, topo: fa.vpTopo, max: fa.vpMax, emenda: fa.vpEmenda }); } catch (ga) { return null; }
}
var V = { auto: "Dividir nos pilares", continua: "Contínua sobre os pilares", nao: "Não dividir" };
function W() { var ca = a.BimMetalUI; return ca && ca.novoId ? ca.novoId() : "met-" + Date.now().toString(36) + "-" + Math.round(Math.random() * 1e6).toString(36); }
function X(ca, da) {
var ea = i(); if (!ea || !ea.editarLote || !ca.length) return false;
return !!ea.editarLote({ op: "lote", id: "mcr-" + Date.now().toString(36) + Math.round(Math.random() * 1e4).toString(36), origem: "metal-criar", pedido: String(da || "").slice(0, 300), ops: ca });
}
function Y() { var ca = i(); try { var da = ca && ca.editarEstado ? ca.editarEstado() : null; return da ? da.estado : { caixas: [], eixos: [] }; } catch (ea) { return { caixas: [], eixos: [] }; } }
function Z(ca) { return (Y().caixas || []).filter(function (da) { return String(da.id) === String(ca); })[0] || null; }
function _(ca) {
var da = ca.metal || {};
if (da.kind === "chapa") return "Chapa " + Math.round((da.dim ? da.dim.L : 0) * 1000) + " × " + Math.round((da.dim ? da.dim.B : 0) * 1000) + " × " + t(da.t * 1000, 1) + " mm";
return da.papel + " " + (da.perfilRotulo || (da.perfil && da.perfil.cat) || "") + " · " + t(da.L) + " m";
}
var $ = { pilar: "Pilar", viga: "Viga", diagonal: "Diagonal", terca: "Terça", chapa: "Chapa" };
var aa = {
pilar: "clique onde o pilar nasce (encaixa nos eixos, nas pontas e nos meios). Coordenadas… digita o ponto.",
viga: "clique o início e o fim (encaixe nos pilares, eixos e pontas); digite o comprimento e Tab o ângulo.",
diagonal: "clique as duas pontas (encaixa nas pontas das barras, inclusive em cotas diferentes).",
terca: "clique o início e o fim; a base da terça fica na linha (apoia em cima da viga).",
chapa: "clique dois cantos opostos — no plano de trabalho ou numa face de uma peça."
};
var ba = {
SUBS: b, SUB_DE: c, ACOS_PERFIL: e, ACOS_CHAPA: f,
cfg: function () { return D(); },
guardar: E,
ferramentaDe: function (ca) { return b[ca] || null; },
querEixos: function (ca) { return !!b[ca]; },
planoFerr: S, cotasPilar: P, cotaRef: N, construir: T, nomeCota: Q,
registrar: function (ca) {
if (!o()) return false;
var da = this, ea = l();
if (ea && ea.declarar) Object.keys(b).forEach(function (ga) { var ha = b[ga]; ea.declarar(ga, { rotulo: $[ha], traco: ha !== "pilar" && ha !== "chapa" }); });
Object.keys(b).forEach(function (ga) {
ca[ga] = function (ha) {
var ia = i(); if (!ia || !ia.editarArmar) return false;
if (ha && ha.ligado === false) { ia.editarArmar(null); v("Ferramenta desligada."); return true; }
return da.armar(b[ga]);
};
});
ca["met-plano"] = function () { da.dialogoPlano(); return true; };
ca["met-eixo"] = function () { var ga = i(); if (ga && ga.editarArmar) ga.editarArmar("eixo"); v("Eixo: clique as duas pontas (número na vertical, letra na horizontal). Grade de eixos cria tudo de uma vez."); return true; };
ca["met-grade-eixos"] = function () { da.dialogoGrade(); return true; };
ca["met-niveis-3d"] = function (ga) { D().niveis3d = ga && ga.ligado != null ? !!ga.ligado : !D().niveis3d; E(); da._redesenhar(); v(D().niveis3d ? "Níveis no 3D: cada nível é um plano com o nome e a cota." : "Níveis no 3D desligados."); return true; };
ca["met-cotas-eixos"] = function (ga) { D().cotasEixos = ga && ga.ligado != null ? !!ga.ligado : !D().cotasEixos; E(); da._redesenhar(); da._atualizarPlantas(); v(D().cotasEixos ? "Cotas entre os eixos ligadas (3D e planta)." : "Cotas entre os eixos desligadas."); return true; };
try { var fa = a.BimRibbon; if (fa) { Object.keys(b).forEach(function (ga) { if (fa._EXCLUSIVOS.indexOf(ga) < 0) fa._EXCLUSIVOS.push(ga); }); if (D().niveis3d) fa.setAtivo("met-niveis-3d", true); if (D().cotasEixos) fa.setAtivo("met-cotas-eixos", true); } } catch (ga) {}
return true;
},
armar: function (ca) {
var da = i(); if (!da || !da.editarArmar) return false;
var ea = da.editarArmar(c[ca]);
return ea !== false;
},
cotasEixosPlanta: function () {
if (!o() || !D().cotasEixos || !g()) return [];
return g().cotasEixos(Y().eixos || []).map(function (ca) { return { a: ca.a, b: ca.b, off: 0, valor: ca.valor }; });
},
_atualizarPlantas: function () {
try { var ca = a.Bim2D; if (ca && ca.plantasAbertas) ca.plantasAbertas().forEach(function (da) { ca.atualizar(da); }); } catch (da) {}
},
_busca: { ferr: null, texto: "" },
_opcoesPerfil: function (ca, da, ea) {
var fa = g(); if (!fa) return [];
var ga = da ? fa.buscarPerfis(da, { limite: 60 }) : [], ha = {}, ia = [];
if (ea) { ia.push({ id: ea, rotulo: ea + " (atual)" }); ha[ea] = 1; }
if (!da) {
["W150X13", "W200X15", "W200X26.6", "W250X25.3", "W250X32.7", "W310X38.7", "W360X44", "C150X12.2", "C200X17.1", "L51X51X4.8", "L64X64X6.4", "L76X76X6.4",
"Ue 150 x 60 x 20 x 3,00", "Ue 200 x 75 x 25 x 3,00", "HSS101.6X101.6X6.4", "HSS152.4X152.4X6.4", "HSS101.6X6.4"].forEach(function (ja) { var ka = fa.perfilCat(ja); if (ka) ga.push({ nome: ka, rotuloSerie: "Mais usados" }); });
}
ga.forEach(function (ja) { if (ha[ja.nome]) return; ha[ja.nome] = 1; ia.push({ id: ja.nome, rotulo: ja.nome + (ja.massa ? " — " + t(ja.massa, 1) + " kg/m" : ""), grupo: ja.rotuloSerie }); });
return ia;
},
_secPerfil: function (ca, da, ea, fa) {
var ga = g(), ha = a.PerfisAco, ia = ea && ha ? ha.obter(ea) : null, ja = [];
ja.push({ id: da + "busca", rotulo: "Buscar perfil", tipo: "texto", valor: fa || "", motivo: "Nome, série ou fabricante: w250, ue 150, gerdau, tubo 100, cantoneira" });
ja.push({ id: da + "cat", rotulo: "Perfil", tipo: "lista", valor: ea || "", opcoes: this._opcoesPerfil(ca, fa, ea) });
var ka = ga && ea ? ga.dimSecao(a.PerfisAco.paraPerfil(ea)) : null;
ja.push({ id: da + "info", rotulo: "Seção", leitura: true, valor: ka ? Math.round(ka.alt * 1000) + " × " + Math.round(ka.larg * 1000) + " mm" + (ia && r(ia.massa) ? " · " + t(ia.massa, 1) + " kg/m" : "") : "—" });
if (ia && ia.fabricante) ja.push({ id: da + "fab", rotulo: "Fonte", leitura: true, valor: ia.fabricante });
var la = a.PerfilDesenho, ma = la && ia ? la.blocoHtml(ia.nome, { largura: 250 }) : "";
if (ma) ja.push({ id: da + "desenho", rotulo: "Desenho da seção", tipo: "desenho", html: ma });
return { nome: "Perfil", params: ja };
},
_opcoesNivel: function (ca, da) {
var ea = G(), fa = [{ id: "atual", rotulo: "Nível atual" }];
if (ca) fa.push({ id: "acima", rotulo: "Nível acima" });
if (da) fa.push({ id: "altura", rotulo: "Altura não conectada" });
return fa.concat(ea.map(function (ga) { return { id: ga.id, rotulo: ga.nome + " (" + u(ga.elevacao) + " m)" }; }));
},
esquemaFerramenta: function (ca) {
var da = this, ea = D()[ca], fa = [], ga = "mcrf:";
if (ca !== "chapa") {
fa.push(this._secPerfil(ca, ga, F(ca), this._busca.ferr === ca ? this._busca.texto : ""));
fa.push({ nome: "Posição da seção", params: [
{ id: ga + "giro", rotulo: "Giro", unidade: "°", tipo: "numero", passo: "15", valor: ea.giro },
{ id: ga + "just", rotulo: ca === "pilar" ? "Ponto na altura da seção (d)" : "Justificação vertical", tipo: "lista", valor: ea.just, opcoes: [{ id: "topo", rotulo: ca === "pilar" ? "Face +d" : "Topo" }, { id: "centro", rotulo: "Centro" }, { id: "base", rotulo: ca === "pilar" ? "Face −d" : "Base" }] },
{ id: ga + "lado", rotulo: ca === "pilar" ? "Ponto na largura (bf)" : "Justificação lateral", tipo: "lista", valor: ea.lado, opcoes: [{ id: "esquerda", rotulo: ca === "pilar" ? "Face −b" : "Esquerda" }, { id: "centro", rotulo: "Centro" }, { id: "direita", rotulo: ca === "pilar" ? "Face +b" : "Direita" }] },
{ id: ga + "espelhar", rotulo: "Espelhar a seção", tipo: "sim-nao", valor: !!ea.espelhar }
] });
} else {
fa.push({ nome: "Chapa", params: [
{ id: ga + "t", rotulo: "Espessura", unidade: "mm", tipo: "numero", passo: "0.5", valor: Math.round(ea.t * 10000) / 10 },
{ id: ga + "ladoC", rotulo: "Espessura para", tipo: "lista", valor: ea.lado, opcoes: [{ id: "acima", rotulo: "Fora do plano (normal)" }, { id: "abaixo", rotulo: "Dentro do plano" }, { id: "centro", rotulo: "Centrada no plano" }] },
{ id: ga + "naFace", rotulo: "1º clique numa face: a chapa vai na face", tipo: "sim-nao", valor: ea.naFace !== false }
] });
}
var ha = G(), ia = [];
if (ca === "pilar") {
var ja = P();
if (ha.length) ia.push({ id: ga + "nivelBase", rotulo: "Nível base", tipo: "lista", valor: ea.nivelBase || "atual", opcoes: this._opcoesNivel(false, false) });
ia.push({ id: ga + "deslBase", rotulo: "Deslocamento da base", unidade: "m", tipo: "numero", passo: "0.05", valor: ea.deslBase });
if (ha.length) ia.push({ id: ga + "topo", rotulo: "Topo", tipo: "lista", valor: ea.topo, opcoes: this._opcoesNivel(true, true).filter(function (oa) { return oa.id !== "atual"; }) });
if (!ha.length || ea.topo === "altura") ia.push({ id: ga + "altura", rotulo: "Altura", unidade: "m", tipo: "numero", passo: "0.05", valor: ea.altura > 0 ? ea.altura : t(ja.topo - ja.base) });
else ia.push({ id: ga + "deslTopo", rotulo: "Deslocamento do topo", unidade: "m", tipo: "numero", passo: "0.05", valor: ea.deslTopo });
ia.push({ id: ga + "cotas", rotulo: "Base → topo", leitura: true, valor: u(ja.base) + " → " + u(ja.topo) + " m (" + t(ja.topo - ja.base) + " m)" });
} else {
var ka = k(), la = ca === "viga" && ka && ka.vigaTopo ? ka.vigaTopo() : null;
if (la) ia.push({ id: ga + "vigaTopo", rotulo: "Topo da viga (" + (ka.contextoVista() === "estrutural" ? "planta estrutural" : "planta de piso e 3D") + ")", tipo: "lista", valor: la, opcoes: Object.keys(ka.VIGA_TOPO).map(function (oa) { return { id: oa, rotulo: ka.VIGA_TOPO[oa] }; }) });
if (ha.length && la === "nivel") ia.push({ id: ga + "refNivel", rotulo: "Nível de referência", leitura: true, valor: (H() || {}).nome + " (o nível da vista)" });
else if (ha.length) ia.push({ id: ga + "ref", rotulo: ca === "chapa" || ca === "diagonal" ? "Nível" : "Nível de referência", tipo: "lista", valor: ea.ref, opcoes: this._opcoesNivel(true, false) });
ia.push({ id: ga + "desl", rotulo: ca === "viga" ? "Deslocamento do topo" : "Deslocamento", unidade: "m", tipo: "numero", passo: "0.05", valor: ea.desl });
ia.push({ id: ga + "cotaLinha", rotulo: ca === "viga" ? "Topo da viga na cota" : "Linha na cota", leitura: true, valor: u(N(ca)) + " m" });
}
fa.push({ nome: "Restrições", params: ia });
if (ca === "viga") fa.push({ nome: "Entre pilares", params: [
{ id: ga + "vpModo", rotulo: "Linha que atravessa pilares", tipo: "lista", valor: ea.vpModo, opcoes: Object.keys(V).map(function (oa) { return { id: oa, rotulo: V[oa] }; }) },
{ id: ga + "vpTopo", rotulo: "Topo da viga", tipo: "lista", valor: ea.vpTopo, opcoes: [{ id: "ferramenta", rotulo: "Na cota da ferramenta" }, { id: "pilar", rotulo: "No topo do pilar" }] },
{ id: ga + "vpMax", rotulo: "Comprimento máximo da barra", unidade: "m", tipo: "numero", passo: "0.5", valor: ea.vpMax, motivo: "12 m = barra comercial do laminado; 6 m também é comum" },
{ id: ga + "vpEmenda", rotulo: "Emenda (passou do máximo)", tipo: "lista", valor: ea.vpEmenda, opcoes: [{ id: "pilar", rotulo: "Sobre o pilar (a viga deixa de ser contínua)" }, { id: "continuidade", rotulo: "De continuidade (0,2·L do apoio, talas)" }] }
] });
var ma = a.MetalLigAutoUI && a.MetalLigAutoUI.cfg ? a.MetalLigAutoUI.cfg() : null;
if (ca === "viga" && ma) fa.push({ nome: "Ligações", params: [
{ id: ga + "ligAuto", rotulo: "Ligações ao lançar", tipo: "lista", valor: ma.aoLancar, opcoes: [{ id: "parafusada", rotulo: "Parafusada" }, { id: "soldada", rotulo: "Soldada" }, { id: "nao", rotulo: "Não colocar" }], motivo: "a viga que encosta num pilar ou noutra viga já sai com a ligação (mesa × alma), pré-dimensionada pelo peso próprio e A CONFIRMAR NO CÁLCULO — vale para esta obra" }
] });
var na = S(ca);
fa.push({ nome: "Plano de trabalho", params: [
{ id: ga + "plano", rotulo: "Plano", leitura: true, valor: (na.definido ? na.rotulo : "horizontal · " + na.rotulo) },
{ id: ga + "planoTrocar", rotulo: "Trocar o plano", tipo: "botao", rotuloBotao: "Trocar…", fn: function () { da.dialogoPlano(); } }
] });
fa.push({ nome: "Material", params: [{ id: ga + "aco", rotulo: "Aço", tipo: "lista", valor: ea.aco, opcoes: (ca === "chapa" ? f : e).map(function (oa) { return { id: oa, rotulo: oa }; }) }] });
fa.push({ nome: "Inserir", params: [{ id: ga + "coord", rotulo: "Ponto por coordenadas", tipo: "botao", rotuloBotao: "Coordenadas…", fn: function () { da.dialogoCoordenadas(); } }] });
return { titulo: $[ca] + " — " + (ca === "chapa" ? "chapa por dois cantos" : "perfil do catálogo"), icone: ca === "pilar" ? "pilar" : "estrutura", semEditarTipo: true, secoes: fa,
onMudar: function (oa, pa) { da.mudarFerramenta(ca, oa, pa); return da.esquemaFerramenta(ca); } };
},
mudarFerramenta: function (ca, da, ea) {
var fa = D()[ca], ga = String(da).replace(/^mcrf:/, "");
if (ga === "busca") { this._busca = { ferr: ca, texto: String(ea || "").slice(0, 60) }; return; }
if (ga === "cat") { var ha = g() ? g().perfilCat(ea) : null; if (ha) { fa.cat = ha; this._busca = { ferr: null, texto: "" }; v($[ca] + ": perfil " + ha + "."); } }
else if (ga === "giro") { var ia = p(ea, NaN); if (r(ia)) fa.giro = Math.round((((ia % 360) + 540) % 360 - 180) * 1e4) / 1e4; }
else if (ga === "just" || ga === "lado") fa[ga] = String(ea);
else if (ga === "ladoC") fa.lado = String(ea);
else if (ga === "espelhar" || ga === "naFace") fa[ga] = !!ea;
else if (ga === "t") { var ja = p(ea, NaN); if (ja >= 0.5 && ja <= 300) fa.t = ja / 1000; }
else if (ga === "nivelBase") fa.nivelBase = ea === "atual" ? "" : String(ea);
else if (ga === "topo") fa.topo = String(ea);
else if (ga === "ref") fa.ref = String(ea);
else if (ga === "vigaTopo") { var ka = k(); if (ka && ka.definirVigaTopo) ka.definirVigaTopo(String(ea)); }
else if (ga === "deslBase" || ga === "deslTopo" || ga === "desl") { var la = p(ea, NaN); if (r(la) && Math.abs(la) <= 200) fa[ga] = la; }
else if (ga === "altura") { var ma = p(ea, NaN); if (ma > 0.05 && ma <= 60) fa.altura = ma; }
else if (ga === "aco") fa.aco = String(ea);
else if (ga === "vpModo") { if (V[String(ea)]) fa.vpModo = String(ea); }
else if (ga === "vpTopo") fa.vpTopo = ea === "pilar" ? "pilar" : "ferramenta";
else if (ga === "vpMax") { var na = p(ea, NaN); if (na >= 1 && na <= 60) fa.vpMax = Math.round(na * 100) / 100; }
else if (ga === "vpEmenda") fa.vpEmenda = ea === "continuidade" ? "continuidade" : "pilar";
else if (ga === "ligAuto") { if (a.MetalLigAutoUI) a.MetalLigAutoUI.definir("aoLancar", String(ea)); }
E();
if (this._3d) this._3d.aoMudarCfg();
this.pintarBarra();
},
ehPecaMetal: function (ca) {
if (!o() || !/^edit:/.test(String(ca || ""))) return false;
var da = Z(String(ca).slice(5)); return !!(da && da.tipo === "metal" && da.metal && (da.metal.kind === "perfil" || da.metal.kind === "chapa" || da.metal.kind === "parafuso" || da.metal.kind === "mecanica"));
},
_selMetal: function (ca) {
var da = i(), ea = [];
try { ea = da && da.precisao && da.precisao() ? da.precisao().selecao().map(String) : []; } catch (fa) { ea = []; }
if (ea.indexOf(String(ca)) < 0) return [];
return ea.filter(function (fa) { var ga = Z(fa); return !!(ga && ga.tipo === "metal" && ga.metal && (ga.metal.kind === "perfil" || ga.metal.kind === "chapa" || ga.metal.kind === "parafuso" || ga.metal.kind === "mecanica")); });
},
propsLote: function (ca, da, ea) {
var fa = this, ga = g(), ha = ea.map(Z).filter(Boolean), ia = "mcrl:", ja = "‹vários›";
var ka = function (Da, Ea, Fa) { return { id: ia + Da, rotulo: Ea, leitura: true, valor: Fa == null || Fa === "" ? "—" : Fa }; };
function la(Da) { var Ea = Da(ha[0]); return ha.every(function (Fa) { return Da(Fa) === Ea; }) ? Ea : null; }
var ma = la(function (Da) { return Da.metal.kind; }), na = {}, oa = 0;
ha.forEach(function (Da) { na[Da.metal.papel] = (na[Da.metal.papel] || 0) + 1; oa += p(Da.massa, 0); });
var pa = [{ nome: "Seleção", params: [ka("n", "Selecionados", ha.length + " peças metálicas"), ka("papeis", "Peças", Object.keys(na).map(function (Da) { return na[Da] + " × " + Da; }).join(" · ")), ka("massa", "Peso total", t(oa, 2) + " kg")] }];
if (ma === "perfil") {
var qa = la(function (Da) { return (Da.metal.perfil && Da.metal.perfil.cat) || ""; });
var ra = this._secPerfil(null, ia, qa || "", this._buscaLote || "");
if (!qa) {
ra.params.forEach(function (Da) { if (Da.id === ia + "cat") { Da.opcoes = [{ id: "", rotulo: ja }].concat(Da.opcoes || []); Da.valor = ""; } });
ra.params = ra.params.filter(function (Da) { return Da.id !== ia + "info" && Da.id !== ia + "fab"; });
}
pa.push(ra);
var sa = la(function (Da) { return Math.round(ga.linhaAtual(Da).giro * 100) / 100; });
pa.push({ nome: "Posição da seção", params: [{ id: ia + "giro", rotulo: "Giro", unidade: "°", tipo: "numero", passo: "15", valor: sa == null ? "" : sa, motivo: sa == null ? ja : "" }] });
}
var ta = la(function (Da) { return Da.metal.aco; }), ua = ma === "chapa" ? f : e, va = ua.slice();
ha.forEach(function (Da) { if (Da.metal.aco && va.indexOf(Da.metal.aco) < 0) va.push(Da.metal.aco); });
if (ha.every(function (Da) { return Da.metal.kind === "perfil" || Da.metal.kind === "chapa"; })) pa.push({ nome: "Material", params: [{ id: ia + "aco", rotulo: "Aço", tipo: "lista", valor: ta || "", opcoes: (ta ? [] : [{ id: "", rotulo: ja }]).concat(va.map(function (Da) { return { id: Da, rotulo: Da }; })) }] });
var wa = this._secIma(ia, ha); if (wa) pa.push(wa);
var xa = this._secAcab(ia, ha); if (xa) pa.push(xa);
try { var ya = a.BimElevarUI && a.BimElevarUI.secao ? a.BimElevarUI.secao(ea) : null; if (ya) pa.push(ya); } catch (Da) {}
try { var za = a.MetalElemento, Aa = a.MetalElementoUI; if (za && Aa && Aa.secao) { var Ba = za.chave(ha[0]); if (Ba && ha.every(function (Da) { return za.chave(Da) === Ba; })) { var Ca = Aa.secao(ha[0].id, "mell:"); if (Ca) pa.unshift(Ca); } } } catch (Da) {}
return { daPeca: true, uid: ca.uid, semEditarTipo: true, lote: ha.length, titulo: ha.length + " selecionados", icone: "estrutura", secoes: pa,
onMudar: function (Da, Ea) { fa.mudarLote(ea, Da, Ea); return da && da._bimPropsPeca ? da._bimPropsPeca(ca) : fa.propsPeca(ca, da); } };
},
_secIma: function (ca, da) {
var ea = a.BimIma, fa = this; if (!ea || !ea.tipoDe || !da.length) return null;
if (!da.every(function (oa) { return !!ea.tipoDe(oa); })) return null;
var ga = "‹vários›", ha = da.map(function (oa) { return ea.temIma(oa) ? "Sim" : "Não"; }), ia = ha[0], ja = ha.every(function (oa) { return oa === ia; });
var ka = da.map(function (oa) { return String(oa.id); }), la = [{ id: ca + "ima:seguir", rotulo: "Seguir as paredes", tipo: "lista", valor: ja ? ia : "__var",
opcoes: (ja ? [] : [{ id: "__var", rotulo: ga }]).concat([{ id: "Sim", rotulo: "Sim" }, { id: "Não", rotulo: "Não" }]),
motivo: "Sim: a ponta da viga, a aresta da chapa ou o canto do pilar acompanham a face da parede onde apoiam (puxou a parede, a peça se refaz). Não: a peça fica parada." }];
if (da.length === 1) {
var ma = ea.resumo(da[0]), na = ea.tipoDe(da[0]);
la.push({ id: ca + "ima:n", rotulo: na === "chapa" ? "Arestas que seguem paredes" : (na === "pilar" ? "Paredes do canto" : "Pontas que seguem paredes"), leitura: true, valor: ma.ligadas + " de " + ma.total });
}
la.push({ id: ca + "ima:agora", rotulo: "Ajustar às paredes agora", tipo: "botao", rotuloBotao: "Ajustar agora", fn: function () { fa._imaAgora(ka); } });
return { nome: "Seguir as paredes", params: la };
},
_imaAgora: function (ca) { return this._mudarIma(ca, "Sim"); },
_mudarIma: function (ca, da) {
var ea = a.BimIma; if (!ea) { v("O motor do ímã (js/bimima.js) não carregou."); return false; }
if (da === "__var") return true;
var fa = [], ga = [], ha = Y();
ca.forEach(function (ia) {
var ja = Z(ia); if (!ja) return;
if (da === "Não") { var ka = ea.soltar(ja); if (ka) fa.push(ka); return; }
var la = ea.ajustarPeca(ha, ia);
if (la.ok) fa.push(la.op); else ga.push((la.motivo || "") + " " + (la.corrigir || ""));
});
if (!fa.length) { v(ga.length ? ga[0] : "Nada mudou."); return false; }
if (!X(fa, da === "Não" ? "Soltar das paredes — " + fa.length + " peça(s)" : "Ajustar às paredes — " + fa.length + " peça(s)")) { v("O editor recusou a mudança."); return false; }
v(da === "Não" ? fa.length + " peça(s) soltas das paredes (Ctrl+Z desfaz)." : fa.length + " peça(s) seguem as paredes: puxou a parede, a peça se refaz (Ctrl+Z desfaz)" + (ga.length ? "; " + ga.length + " sem parede perto" : "") + ".");
return true;
},
_secAcab: function (ca, da) {
var ea = a.BimMetalAcab; if (!ea || !da.length) return null;
var fa = "‹vários›", ga = da.map(function (sa) { return sa.acab ? ea.normalizar(sa.acab, ea.acoDe(sa)) : null; });
function ha(sa) { var ta = sa(ga[0]); return ga.every(function (ua) { return sa(ua) === ta; }) ? ta : "__var"; }
var ia = da.every(function (sa) { return ea.ehInox(ea.acoDe(sa)); });
var ja = ha(function (sa) { return sa ? sa.tipo : ""; });
var ka = [{ id: "", rotulo: "Herdar do projeto" }].concat(ea.ACABAMENTOS.filter(function (sa) { return sa.id !== "inox" || ia; }).map(function (sa) { return { id: sa.id, rotulo: sa.nome }; }));
if (ja === "__var") ka.unshift({ id: "__var", rotulo: fa });
var la = [{ id: ca + "acabTipo", rotulo: "Acabamento", tipo: "lista", valor: ja, opcoes: ka,
motivo: "Vale só para esta(s) peça(s); sem acabamento próprio, vale a proteção do projeto (Orçamento › Proteção). Inox só para aço inox." }];
if (ja === "pintura" || ja === "duplex") {
var ma = ha(function (sa) { return sa ? (sa.ral || (sa.cor ? "outra" : "")) : ""; });
var na = ea.RAL.map(function (sa) { return { id: sa.ral, rotulo: "RAL " + sa.ral + " — " + sa.nome }; }).concat([{ id: "outra", rotulo: "Outra (hex livre)" }]);
if (ma === "__var") na.unshift({ id: "__var", rotulo: fa });
la.push({ id: ca + "acabCor", rotulo: "Cor", tipo: "lista", valor: ma, opcoes: na });
if (ma === "outra") la.push({ id: ca + "acabHex", rotulo: "Cor (hex #rrggbb)", tipo: "texto", valor: ha(function (sa) { return sa ? sa.cor : ""; }) === "__var" ? "" : ga[0].cor });
var oa = ha(function (sa) { return sa ? String(sa.sistema || "") : ""; }), pa = ea.SISTEMAS.map(function (sa) { return { id: sa.id, rotulo: sa.nome }; });
if (oa === "__var") pa.unshift({ id: "__var", rotulo: fa });
la.push({ id: ca + "acabSis", rotulo: "Sistema de pintura", tipo: "lista", valor: oa, opcoes: pa, motivo: "Herda o do projeto (Orçamento › Proteção); troque aqui só se esta peça leva outro." });
var qa = ha(function (sa) { return sa ? sa.brilho : ""; }), ra = ea.BRILHOS.map(function (sa) { return { id: sa.id, rotulo: sa.nome }; });
if (qa === "__var") ra.unshift({ id: "__var", rotulo: fa });
la.push({ id: ca + "acabBrilho", rotulo: "Brilho", tipo: "lista", valor: qa, opcoes: ra });
} else if (ja === "galvanizado") la.push({ id: ca + "acabCorFixa", rotulo: "Cor", leitura: true, valor: "Cinza zincado (fixa)" });
else if (ja === "inox") la.push({ id: ca + "acabCorFixa", rotulo: "Cor", leitura: true, valor: "Inox natural (fixa)" });
else if (ja === "bruto") la.push({ id: ca + "acabCorFixa", rotulo: "Cor", leitura: true, valor: "Aço natural (sem proteção)" });
return { nome: "Acabamento", params: la };
},
_mudarAcab: function (ca, da, ea) {
var fa = a.BimMetalAcab; if (!fa) return false;
ea = ea == null ? "" : String(ea); if (ea === "__var") return true;
var ga = {}, ha = [], ia = 0, ja = 0;
ca.forEach(function (la) {
var ma = Z(la); if (!ma || !fa.ehPecaMetal(ma)) return;
var na = ma.acab ? fa.normalizar(ma.acab, fa.acoDe(ma)) : null, oa = na ? JSON.parse(JSON.stringify(na)) : null;
if (da === "acabTipo") {
if (ea === "") oa = null;
else oa = { tipo: ea, ral: na ? na.ral : "", cor: na ? na.cor : "", sistema: na ? na.sistema : null, brilho: na ? na.brilho : "fosco" };
} else {
if (!oa || (oa.tipo !== "pintura" && oa.tipo !== "duplex")) return;
if (da === "acabCor") { if (ea === "outra") { oa.ral = ""; } else { oa.ral = ea; oa.cor = ""; } }
else if (da === "acabHex") { if (!/^#[0-9a-fA-F]{6}$/.test(ea.trim())) return; oa.ral = ""; oa.cor = ea.trim().toLowerCase(); }
else if (da === "acabSis") oa.sistema = ea === "epoxi" || ea === "alquidico" ? ea : null;
else if (da === "acabBrilho") oa.brilho = ea;
else return;
}
if (oa) { oa = fa.normalizar(oa, fa.acoDe(ma)); if (!oa) { ia++; return; } }
var pa = oa ? fa.chave(oa) : "(herdar)"; ja++;
if (!ga[pa]) { ga[pa] = { acab: oa, ids: [] }; ha.push(pa); }
ga[pa].ids.push(String(la));
});
if (!ha.length) { v(ia ? "O acabamento Inox só vale para peça de aço inox." : "Nada mudou."); return false; }
var ka = ha.map(function (la) { return fa.opAcabamento(ga[la].ids, ga[la].acab); });
if (!X(ka, "Acabamento e cor — " + ja + " peça(s) metálica(s)")) { v("O editor recusou a mudança."); return false; }
v(ja + " peça(s) metálica(s) com o acabamento atualizado (Ctrl+Z desfaz de uma vez)" + (ia ? "; " + ia + " recusaram (inox só em aço inox)" : "") + ".");
return true;
},
_buscaLote: null,
mudarLote: function (ca, da, ea) {
if (/^elev:/.test(String(da)) && a.BimElevarUI) return a.BimElevarUI.mudarCampo(ca, da, ea).ok;
var fa = g(), ga = String(da).replace(/^mcrl:/, ""), ha = {};
if (!fa) return false;
if (ga === "busca") { this._buscaLote = String(ea || "").slice(0, 60); return true; }
if (ga === "ima:seguir") return this._mudarIma(ca, String(ea));
if (/^acab/.test(ga)) return this._mudarAcab(ca, ga, ea);
if (ga === "cat") { if (!ea) return false; ha.cat = String(ea); }
else if (ga === "aco") { if (!ea) return false; ha.aco = String(ea); }
else if (ga === "giro") { var ia = p(ea, NaN); if (!r(ia)) { v("Valor inválido."); return false; } ha.giro = ia; }
else return false;
var ja = [], ka = 0;
ca.forEach(function (la) {
var ma = Z(la); if (!ma || !ma.metal || (ma.metal.kind !== "perfil" && ma.metal.kind !== "chapa")) return;
if ((ha.cat != null || ha.giro != null) && ma.metal.kind !== "perfil") return;
var na = fa.editar(ma, ha); if (!na || na.erro) { ka++; return; }
ja.push(fa.opAjustar(la, na.caixa));
});
if (!ja.length) { v("Nada mudou" + (ka ? " (" + ka + " peça(s) recusaram a mudança)" : "") + "."); return false; }
if (!X(ja, "Propriedades em lote — " + ja.length + " peças metálicas")) { v("O editor recusou a mudança."); return false; }
if (ga === "cat") this._buscaLote = null;
v(ja.length + " peças metálicas atualizadas (Ctrl+Z desfaz de uma vez)" + (ka ? "; " + ka + " recusaram" : "") + ".");
return true;
},
propsPeca: function (ca, da) {
var ea = this, fa = String(ca.uid).slice(5), ga = Z(fa), ha = g(), ia = h();
if (!ga || !ha || !ia) return null;
var ja = this._selMetal(fa);
if (ja.length > 1) return this.propsLote(ca, da, ja);
if (ga.metal.kind === "parafuso" || ga.metal.kind === "mecanica") return this._propsSimples(ca, da, fa, ga);
var ka = ga.metal, la = "mcrp:", ma = [], na = function (Ka, La, Ma) { return { id: la + Ka, rotulo: La, leitura: true, valor: Ma == null || Ma === "" ? "—" : Ma }; };
var oa = (ka.lig ? 1 : 0) + ((ga.metalFuros || []).length ? 1 : 0) + (Y().caixas || []).filter(function (Ka) { return Ka.metal && String(Ka.metal.soldadaEm) === String(fa); }).length;
ma.push({ nome: "Identidade", params: [na("papel", "Peça", ka.papel), na("marca", "Marca", ga.marca || "(sem marca — Fabricação › Numerar)"), na("id", "Identificador", fa)]
.concat(oa ? [na("lig", "Ligações", "esta peça tem ligação: ao trocar perfil ou medida, as chapas e os furos da ligação NÃO acompanham — use Desfazer ligação e aplique de novo")] : [])
.concat(ba._linhasVP(ka, na)) });
try { var pa = a.MetalElementoUI && a.MetalElementoUI.secao ? a.MetalElementoUI.secao(fa) : null; if (pa) ma.unshift(pa); } catch (Ka) {}
if (ka.kind === "perfil") {
var qa = ha.linhaAtual(ga), ra = Math.abs(qa.b[1] - qa.a[1]) > 0.999 * Math.sqrt(Math.pow(qa.b[0] - qa.a[0], 2) + Math.pow(qa.b[1] - qa.a[1], 2) + Math.pow(qa.b[2] - qa.a[2], 2));
var sa = this._buscaPeca && this._buscaPeca.id === fa ? this._buscaPeca.texto : "";
var ta = this._secPerfil(null, la, ka.perfil && ka.perfil.cat ? ka.perfil.cat : "", sa);
if (!(ka.perfil && ka.perfil.cat)) ta.params = [na("perfilRot", "Perfil", ka.perfilRotulo || ka.perfil.forma)].concat(ta.params.slice(0, 2));
ma.push(ta);
ma.push({ nome: "Posição da seção", params: [
{ id: la + "giro", rotulo: "Giro", unidade: "°", tipo: "numero", passo: "15", valor: Math.round(qa.giro * 100) / 100 },
{ id: la + "just", rotulo: "Justificação vertical", tipo: "lista", valor: qa.just, opcoes: [{ id: "topo", rotulo: "Topo" }, { id: "centro", rotulo: "Centro" }, { id: "base", rotulo: "Base" }] },
{ id: la + "lado", rotulo: "Justificação lateral", tipo: "lista", valor: qa.lado, opcoes: [{ id: "esquerda", rotulo: "Esquerda" }, { id: "centro", rotulo: "Centro" }, { id: "direita", rotulo: "Direita" }] },
{ id: la + "espelhar", rotulo: "Espelhar a seção", tipo: "sim-nao", valor: !!qa.espelhar }
] });
var ua = [], va = a.BimElevarUI, wa = va && va.secao ? va.secao([fa]) : null;
if (wa) { if (!ra) ua.push({ id: la + "comprimento", rotulo: "Comprimento", unidade: "m", tipo: "numero", passo: "0.01", valor: Math.round(ka.L * 1e4) / 1e4 }); ua = ua.concat(wa.params); }
else if (ra) {
var xa = qa.a[1] <= qa.b[1] ? qa.a : qa.b, ya = qa.a[1] <= qa.b[1] ? qa.b : qa.a;
ua.push({ id: la + "base", rotulo: "Cota da base", unidade: "m", tipo: "numero", passo: "0.05", valor: Math.round(xa[1] * 1e4) / 1e4 });
ua.push({ id: la + "topo", rotulo: "Cota do topo", unidade: "m", tipo: "numero", passo: "0.05", valor: Math.round(ya[1] * 1e4) / 1e4 });
var za = G(); if (za.length) ua.push({ id: la + "nivelBase", rotulo: "Base no nível", tipo: "lista", valor: "", opcoes: [{ id: "", rotulo: "— escolher —" }].concat(za.map(function (Ka) { return { id: Ka.id, rotulo: Ka.nome + " (" + u(Ka.elevacao) + " m)" }; })) });
} else {
ua.push({ id: la + "comprimento", rotulo: "Comprimento", unidade: "m", tipo: "numero", passo: "0.01", valor: Math.round(ka.L * 1e4) / 1e4 });
ua.push({ id: la + "elevacao", rotulo: "Cota da linha (ponta mais alta)", unidade: "m", tipo: "numero", passo: "0.05", valor: Math.round(Math.max(qa.a[1], qa.b[1]) * 1e4) / 1e4 });
}
var Aa = ka.cria && ka.cria.nivel, Ba = function (Ka) { var La = I(Ka); return La ? La.nome : "?"; };
ua.push(na("nivelInfo", "Acompanha o nível", !Aa ? "não — cota fixa" : (ra ? (Aa.base != null ? Ba(Aa.base) : "?") + " → " + (Aa.topo === "acima" ? "nível acima" : (Aa.topo === "altura" || !Aa.topo ? "altura fixa" : Ba(Aa.topo)))
: (Aa.ref === "acima" ? "nível acima de " + Ba(Aa.nivel) : (Aa.ref === "atual" || !Aa.ref ? Ba(Aa.nivel) : Ba(Aa.ref))) + (Aa.desl ? " " + u(Aa.desl) + " m" : ""))));
ma.push({ nome: "Cotas", params: ua });
ma.push({ nome: "Posição (início da linha)", params: [
{ id: la + "x", rotulo: "X", unidade: "m", tipo: "numero", passo: "0.05", valor: Math.round(qa.a[0] * 1e4) / 1e4 },
{ id: la + "y", rotulo: "Cota (Y)", unidade: "m", tipo: "numero", passo: "0.05", valor: Math.round(qa.a[1] * 1e4) / 1e4 },
{ id: la + "z", rotulo: "Z", unidade: "m", tipo: "numero", passo: "0.05", valor: Math.round(qa.a[2] * 1e4) / 1e4 }
] });
if (!ra && a.MetalLigAutoUI) {
var Ca = qa.livre || {}, Da = [{ id: "apoiada", rotulo: "Apoiada" }, { id: "livre", rotulo: "Livre (balanço)" }];
var Ea = [{ id: la + "livre:a", rotulo: "Ponta inicial", tipo: "lista", valor: Ca.a ? "livre" : "apoiada", opcoes: Da }, { id: la + "livre:b", rotulo: "Ponta final", tipo: "lista", valor: Ca.b ? "livre" : "apoiada", opcoes: Da }];
if (Ca.a || Ca.b || (ka.cria && ka.cria.balanco)) Ea.push({ id: la + "balanco", rotulo: "Viga em balanço", tipo: "botao", rotuloBotao: "Soluções do balanço…", fn: function () { a.MetalLigAutoUI.balanco(fa); } });
ma.push({ nome: "Pontas (balanço)", params: Ea });
}
ma.push({ nome: "Vínculos", params: [
{ id: la + "vinc:a", rotulo: "Ponta inicial acompanha ao mover", tipo: "sim-nao", valor: !(ga.vinculoSolto && ga.vinculoSolto.a) },
{ id: la + "vinc:b", rotulo: "Ponta final acompanha ao mover", tipo: "sim-nao", valor: !(ga.vinculoSolto && ga.vinculoSolto.b) }
] });
ma.push({ nome: "Material", params: [{ id: la + "aco", rotulo: "Aço", tipo: "lista", valor: ka.aco, opcoes: e.concat(e.indexOf(ka.aco) < 0 ? [ka.aco] : []).map(function (Ka) { return { id: Ka, rotulo: Ka }; }) }] });
} else {
var Fa = ia.quadro(ga);
ma.push({ nome: "Chapa", params: [
{ id: la + "L", rotulo: "Comprimento", unidade: "mm", tipo: "numero", passo: "1", valor: Math.round((ka.dim ? ka.dim.L : 0) * 1000) },
{ id: la + "B", rotulo: "Largura", unidade: "mm", tipo: "numero", passo: "1", valor: Math.round((ka.dim ? ka.dim.B : 0) * 1000) },
{ id: la + "t", rotulo: "Espessura", unidade: "mm", tipo: "numero", passo: "0.5", valor: Math.round(ka.t * 10000) / 10 },
na("furos", "Furos", String((ka.furos || []).length))
] });
ma.push({ nome: "Posição (canto de origem)", params: [
{ id: la + "x", rotulo: "X", unidade: "m", tipo: "numero", passo: "0.05", valor: Math.round(Fa.O[0] * 1e4) / 1e4 },
{ id: la + "y", rotulo: "Cota (Y)", unidade: "m", tipo: "numero", passo: "0.05", valor: Math.round(Fa.O[1] * 1e4) / 1e4 },
{ id: la + "z", rotulo: "Z", unidade: "m", tipo: "numero", passo: "0.05", valor: Math.round(Fa.O[2] * 1e4) / 1e4 }
] });
ma.push({ nome: "Material", params: [{ id: la + "aco", rotulo: "Aço", tipo: "lista", valor: ka.aco, opcoes: f.concat(f.indexOf(ka.aco) < 0 ? [ka.aco] : []).map(function (Ka) { return { id: Ka, rotulo: Ka }; }) }] });
}
var Ga = this._secIma(la, [ga]); if (Ga) ma.push(Ga);
var Ha = this._secAcab(la, [ga]); if (Ha) ma.push(Ha);
var Ia = ga.medidas || {};
ma.push({ nome: "Quantidades", params: [na("massa", "Peso", t(ga.massa, 2) + " kg"), na("area", "Área de pintura", t(Ia.area, 3) + " m²"), na("vol", "Volume", t(Ia.volume, 5) + " m³")] });
var Ja = [];
try { if (da && da._orcSecaoProps) Ja = da._orcSecaoProps(ca) || []; } catch (Ka) { Ja = []; }
return { daPeca: true, uid: ca.uid, semEditarTipo: true, titulo: _(ga), icone: ka.kind === "chapa" ? "quadrado" : "estrutura", secoes: ma.concat(Ja),
onMudar: function (Ka, La) {
if (String(Ka).indexOf("orc:") === 0) { try { if (a.OrcModeloUI) a.OrcModeloUI.mudar(ca.uid, Ka, La); } catch (Ma) {} }
else ea.mudarPeca(fa, Ka, La);
return da && da._bimPropsPeca ? da._bimPropsPeca(ca) : ea.propsPeca(ca, da);
} };
},
_buscaPeca: null,
_linhasVP: function (ca, da) {
var ea = ca && ca.cria, fa = ea && ea.vp; if (!fa) return [];
var ga = [], ha = ea.recuo || {}, ia = { pilar: "na face do pilar", apoio: "apoiada no topo do pilar", "emenda-pilar": "emenda sobre o pilar", "emenda-continuidade": "emenda de continuidade" };
["a", "b"].forEach(function (ja) {
var ka = fa.pontas && fa.pontas[ja], la = fa.pilares && fa.pilares[ja];
ga.push(da("vp" + ja, ja === "a" ? "Ponta inicial" : "Ponta final", (ia[ka] || ka || "—") + (la ? " " + la : "") + (fa.faces && fa.faces[ja] ? " (" + fa.faces[ja] + ")" : "") + (ha[ja] ? " · recuo " + t(ha[ja] * 1000, 1) + " mm do eixo" : "") + (fa.pend && fa.pend[ja] ? " · " + fa.pend[ja] : "")));
});
if (fa.calc && (fa.calc.ini === "rotulada" || fa.calc.fim === "rotulada")) ga.push(da("vpRot", "Cálculo", "nesta emenda a viga deixa de ser contínua: a ponta é rótula (biapoiada no pilar)"));
ga.push(da("vpNo", "Nó do cálculo", "no eixo do pilar (a linha vai de eixo a eixo; o sólido para na face)"));
return ga;
},
_propsSimples: function (ca, da, ea, fa) {
var ga = this, ha = fa.metal, ia = "mcrp:", ja = function (na, oa, pa) { return { id: ia + na, rotulo: oa, leitura: true, valor: pa == null || pa === "" ? "—" : pa }; };
var ka = [ja("papel", "Peça", ha.papel), ja("marca", "Marca", fa.marca || "—"), ja("id", "Identificador", ea)];
if (ha.kind === "parafuso") ka.push(ja("par", "Parafuso", (ha.id || "") + (ha.Lmm ? " × " + ha.Lmm + " mm" : "") + (ha.classe ? " — classe " + ha.classe : "")));
else ka.push(ja("mec", "Peça mecânica", (ha.tipoMec || "") + (ha.D ? " Ø" + t(ha.D * 1000, 1) + " mm" : "")));
var la = [{ nome: "Identidade", params: ka }], ma = this._secAcab(ia, [fa]);
if (ma) la.push(ma);
la.push({ nome: "Quantidades", params: [ja("massa", "Peso", t(fa.massa, 2) + " kg")] });
return { daPeca: true, uid: ca.uid, semEditarTipo: true, titulo: h() ? h().nome(fa) : "Peça metálica", icone: "estrutura", secoes: la,
onMudar: function (na, oa) { var pa = String(na).replace(/^mcrp:/, ""); if (/^acab/.test(pa)) ga._mudarAcab([ea], pa, oa); return da && da._bimPropsPeca ? da._bimPropsPeca(ca) : ga._propsSimples(ca, da, ea, Z(ea) || fa); } };
},
secaoPaleta: function (ca) {
var da = a.BimMetalAcab; if (!da || !o()) return null;
var ea = q(ca).map(function (ia) { return Z(ia); });
if (!ea.length || !ea.every(function (ia) { return da.ehAcoArq(ia); })) return null;
var fa = this, ga = ea.map(function (ia) { return String(ia.id); }), ha = this._secAcab("mcra:", ea);
if (!ha) return null;
ha.params.forEach(function (ia) { if (!ia.leitura) { var ja = String(ia.id).replace(/^mcra:/, ""); ia.aoMudar = function (ka) { fa._mudarAcab(ga, ja, ka); }; } });
return ha;
},
mudarPeca: function (ca, da, ea) {
var fa = Z(ca), ga = g(); if (!fa || !ga) return false;
if (/^elev:/.test(String(da)) && a.BimElevarUI) return a.BimElevarUI.mudarCampo([ca], da, ea).ok;
var ha = String(da).replace(/^mcrp:/, ""), ia = {};
if (ha === "busca") { this._buscaPeca = { id: ca, texto: String(ea || "").slice(0, 60) }; return true; }
if (ha === "ima:seguir") return this._mudarIma([ca], String(ea));
if (/^acab/.test(ha)) return this._mudarAcab([ca], ha, ea);
if (ha === "vinc:a" || ha === "vinc:b") {
var ja = a.BimVinculos, ka = ja ? ja.opPonta(Y(), ca, ha.slice(5), !ea) : { erro: "O motor dos vínculos (js/bimvinculos.js) não carregou." };
if (ka.erro) { v(ka.erro); return false; }
if (!X([ka.op], "Vínculo da ponta")) { v("O editor recusou a mudança."); return false; }
v((ha === "vinc:a" ? "Ponta inicial" : "Ponta final") + (ea ? " ligada: acompanha a peça em que está presa." : " desligada: não acompanha mais (Ctrl+Z desfaz)."));
return true;
}
if (ha === "livre:a" || ha === "livre:b") {
var la = x((ga.linhaAtual(fa) || {}).livre || {}) || {}, ma = ha.slice(6), na = String(ea) === "livre";
if (na) la[ma] = true; else delete la[ma];
var oa = ga.editar(fa, { livre: la.a || la.b ? la : null });
if (oa.erro) { v(oa.erro); return false; }
if (!X([ga.opAjustar(ca, oa.caixa)], "Ponta " + (ma === "a" ? "inicial" : "final") + (na ? " livre (balanço)" : " apoiada"))) { v("O editor recusou a mudança."); return false; }
v((ma === "a" ? "Ponta inicial" : "Ponta final") + (na ? " marcada LIVRE (balanço)." : " apoiada.") + " Ctrl+Z desfaz.");
if (na && a.MetalLigAutoUI) { try { a.MetalLigAutoUI.balanco(ca, { ponta: ma }); } catch (Ca) {} }
return true;
}
if (ha === "cat") ia.cat = ea;
else if (ha === "giro" || ha === "comprimento" || ha === "base" || ha === "topo" || ha === "elevacao" || ha === "L" || ha === "B") { var pa = p(ea, NaN); if (!r(pa)) { v("Valor inválido."); return false; } ia[ha] = (ha === "L" || ha === "B") ? pa / 1000 : pa; }
else if (ha === "t") { var qa = p(ea, NaN); if (!(qa >= 0.5 && qa <= 300)) { v("Espessura entre 0,5 e 300 mm."); return false; } ia.t = qa / 1000; }
else if (ha === "just" || ha === "lado" || ha === "aco") ia[ha] = String(ea);
else if (ha === "espelhar") ia.espelhar = !!ea;
else if (ha === "nivelBase") {
var ra = I(ea); if (!ra) return false; ia.base = ra.elevacao;
var sa = fa.metal.cria || {}, ta = sa.nivel || {};
ia.nivel = { base: ra.id, deslBase: 0, topo: ta.topo || "altura", deslTopo: p(ta.deslTopo, 0) };
if (ia.nivel.topo === "acima") { var ua = J(ra); if (ua) ia.topo = ua.elevacao + ia.nivel.deslTopo; }
}
else if (ha === "x" || ha === "y" || ha === "z") {
var va = p(ea, NaN); if (!r(va)) { v("Coordenada inválida."); return false; }
var wa = fa.metal.kind === "perfil" ? ga.linhaAtual(fa).a : h().quadro(fa).O, xa = { x: 0, y: 1, z: 2 }[ha];
ia["d" + ha] = va - wa[xa];
} else return false;
var ya = (ia.base != null || ia.topo != null || ia.elevacao != null || (ia.dy && Math.abs(ia.dy) > 1e-9)) && ia.nivel === undefined && fa.metal.cria && fa.metal.cria.nivel;
if (ya) ia.nivel = null;
var za = a.MetalElementoUI, Aa = za && za.opsDaEdicao ? za.opsDaEdicao(ca, ia, ga.editar) : null;
if (Aa && Aa.ids.length > 1) {
if (!X(Aa.ops, "Tipo " + Aa.tipo + ": " + ha + " em " + Aa.ids.length + " elementos")) { v("O editor recusou a mudança."); return false; }
if (ha === "cat") this._buscaPeca = null;
v("Tipo " + Aa.tipo + ": a mesma peça atualizada nos " + Aa.ids.length + " elementos iguais (Ctrl+Z desfaz). Para mudar só este, Separar este nas Propriedades.");
return true;
}
var Ba = ga.editar(fa, ia);
if (Ba.erro) { v(Ba.erro); w(Ba.erro, "aviso"); return false; }
if (!X([ga.opAjustar(ca, Ba.caixa)].concat(Aa ? Aa.ops.filter(function (Ca) { return Ca.op === "metalElemento"; }) : []), "Propriedades da peça metálica")) { v("O editor recusou a mudança."); return false; }
if (ha === "cat") this._buscaPeca = null;
v(_(Ba.caixa) + " — atualizada" + (ya ? "; com a cota digitada ela não acompanha mais o nível" : "") + " (Ctrl+Z desfaz).");
return true;
},
_barra: null,
pintarBarra: function () {
var ca = this._barra, da = this._sub, ea = l();
if (!ca) return;
if (!da || !b[da]) { ca.style.display = "none"; return; }
var fa = b[da], ga = D()[fa], ha = ea && ea.slot ? ea.slot() : null;
if (ha && ca.parentNode !== ha) ha.appendChild(ca);
var ia = S(fa), ja = "";
if (fa !== "chapa") ja += '<label class="mcr-campo mcr-perfil" title="Perfil do catálogo: digite parte do nome, a série ou o fabricante (w250, ue 150, gerdau, tubo 100)">Perfil <input data-mcr="perfil" autocomplete="off" spellcheck="false" value="' + s(F(fa) || "") + '"></label>' +
'<label class="mcr-campo" title="Giro da seção em volta do eixo da peça">Giro <input data-mcr="giro" inputmode="decimal" value="' + s(t(ga.giro, 0)) + '" style="width:3.2em"> °</label>';
else ja += '<label class="mcr-campo" title="Espessura da chapa">Espessura <input data-mcr="t" inputmode="decimal" value="' + s(t(ga.t * 1000, 1)) + '" style="width:3.6em"> mm</label>';
ja += '<label class="mcr-campo" title="Onde a peça é desenhada: o plano de trabalho">Plano <select data-mcr="plano">' +
'<option value="nivel"' + (ia.definido ? "" : " selected") + '>' + s(ia.definido ? "Horizontal no nível" : "Horizontal · " + ia.rotulo) + "</option>" +
(ia.definido ? '<option value="definido" selected>' + s(ia.rotulo) + "</option>" : "") +
'<option value="face">Face de uma peça…</option><option value="linha">Vertical por dois pontos…</option></select></label>';
if (fa === "viga") {
var ka = function (ma, na, oa) { return '<select data-mcr="' + ma + '">' + na.map(function (pa) { return '<option value="' + pa[0] + '"' + (pa[0] === oa ? " selected" : "") + ">" + s(pa[1]) + "</option>"; }).join("") + "</select>"; };
ja += '<label class="mcr-campo" title="A linha que atravessa 2 ou mais pilares (com pilar no meio dela): uma viga por vão, de eixo a eixo, parada na face de cada pilar com a ligação parafusada — ou contínua por cima deles">Pilares ' + ka("vpModo", Object.keys(V).map(function (ma) { return [ma, V[ma]]; }), ga.vpModo) + "</label>" +
'<label class="mcr-campo" title="Topo da viga entre pilares: na cota da ferramenta (nível + deslocamento) ou no topo do pilar">Topo ' + ka("vpTopo", [["ferramenta", "da ferramenta"], ["pilar", "do pilar"]], ga.vpTopo) + "</label>" +
'<label class="mcr-campo" title="Comprimento máximo de uma barra (12 m é a barra comercial do laminado; 6 m também é comum). Passou: a viga é emendada">Máx. <input data-mcr="vpMax" list="mcr-vpmax" inputmode="decimal" autocomplete="off" value="' + s(t(ga.vpMax, 1)) + '" style="width:3.4em"> m<datalist id="mcr-vpmax"><option value="6,0"><option value="12,0"></datalist></label>' +
'<label class="mcr-campo" title="Onde vai a emenda quando a barra passa do máximo: sobre o pilar (a viga deixa de ser contínua ali) ou de continuidade a 0,2·L do apoio, com talas">Emenda ' + ka("vpEmenda", [["pilar", "sobre o pilar"], ["continuidade", "de continuidade"]], ga.vpEmenda) + "</label>";
}
if (fa === "viga" && a.MetalLigAutoUI && a.MetalLigAutoUI.cfg) {
var la = a.MetalLigAutoUI.cfg().aoLancar;
ja += '<label class="mcr-campo" title="Ligações ao lançar (desta obra): a viga que encosta num pilar ou noutra viga já sai com a ligação, pré-dimensionada pelo peso próprio e A CONFIRMAR NO CÁLCULO">Ligações <select data-mcr="ligAuto">' + [["parafusada", "parafusada"], ["soldada", "soldada"], ["nao", "não colocar"]].map(function (ma) { return '<option value="' + ma[0] + '"' + (ma[0] === la ? " selected" : "") + ">" + ma[1] + "</option>"; }).join("") + "</select></label>";
}
if (fa !== "pilar" && fa !== "chapa") ja += '<button type="button" class="bbo-liga" data-mcr="encadear" aria-pressed="' + (ga.encadear ? "true" : "false") + '" title="Cada peça começa no fim da anterior (Esc encerra)"><span>Encadear</span></button>';
ja += '<button type="button" class="btn sm ghost mcr-bt" data-mcr="coord" title="Digitar X, cota e Z do próximo ponto">Coordenadas…</button>';
ca.innerHTML = ja; ca.style.display = "flex";
},
_montarBarra: function () {
if (this._barra || typeof document === "undefined") return this._barra;
var ca = this, da = document.createElement("span");
da.className = "mcr-barra"; da.setAttribute("data-mcr", "barra"); da.style.display = "none";
var ea = null, fa = false;
function ga() { if (ea && ea.parentNode) ea.parentNode.removeChild(ea); ea = null; }
function ha(ka) {
var la = b[ca._sub]; if (!la || !g()) return;
var ma = g().buscarPerfis(ka.value, { limite: 30 });
ga();
ea = document.createElement("div"); ea.className = "mcr-pop"; ea.setAttribute("role", "listbox"); ea.setAttribute("data-mcr", "pop");
var na;
if (!ma.length) na = '<div class="mcr-pop-vazio">Nenhum perfil com "' + s(ka.value) + '". Tente a série (W, U, L, Ue, tubo) ou o fabricante.</div>';
else { var oa = null; na = ma.map(function (ta) { var ua = ta.rotuloSerie !== oa ? '<div class="mcr-pop-grupo">' + s(ta.rotuloSerie) + "</div>" : ""; oa = ta.rotuloSerie; return ua + '<button type="button" class="mcr-pop-item" role="option" data-mcr-cat="' + s(ta.nome) + '">' + s(ta.nome) + (ta.massa ? '<span class="mcr-pop-kg">' + t(ta.massa, 1) + " kg/m</span>" : "") + "</button>"; }).join(""); }
ea.innerHTML = '<div class="mcr-pop-lista">' + na + '</div><div class="mcr-pop-sec" data-mcr="pop-sec" aria-live="polite"></div>';
var pa = ka.getBoundingClientRect(), qa = da.getBoundingClientRect();
ea.style.left = Math.max(0, pa.left - qa.left) + "px";
da.appendChild(ea);
var ra = F(la), sa = ra && ea.querySelector('[data-mcr-cat="' + (a.CSS && CSS.escape ? CSS.escape(ra) : ra.replace(/"/g, '\\"')) + '"]');
ia(sa ? ra : (ma[0] && ma[0].nome));
}
function ia(ka) {
var la = ea && ea.querySelector('[data-mcr="pop-sec"]'), ma = a.PerfilDesenho; if (!la || !ma || !ka) return;
if (la.getAttribute("data-pfd-nome") === ka) return;
la.setAttribute("data-pfd-nome", ka); la.innerHTML = ma.blocoHtml(ka, { largura: 262 });
}
function ja(ka) {
var la = b[ca._sub]; if (!la) return;
ca.mudarFerramenta(la, "mcrf:cat", ka); ga();
try { if (a.BimShell) a.BimShell.pintarProps(ca.esquemaFerramenta(la)); } catch (ma) {}
}
da.addEventListener("input", function (ka) { if (ka.target && ka.target.getAttribute("data-mcr") === "perfil") ha(ka.target); });
da.addEventListener("focusin", function (ka) {
if (ka.target && ka.target.getAttribute("data-mcr") === "perfil") { if (fa) { fa = false; return; } ka.target.select(); ha(ka.target); return; }
if (ka.target && ka.target.hasAttribute && ka.target.hasAttribute("data-mcr-cat")) ia(ka.target.getAttribute("data-mcr-cat"));
});
da.addEventListener("mouseover", function (ka) { var la = ka.target && ka.target.closest ? ka.target.closest("[data-mcr-cat]") : null; if (la) ia(la.getAttribute("data-mcr-cat")); });
da.addEventListener("keydown", function (ka) {
ka.stopPropagation();
var la = ka.target;
if (la && la.hasAttribute && la.hasAttribute("data-mcr-cat") && ea) {
var ma = Array.prototype.slice.call(ea.querySelectorAll("[data-mcr-cat]")), na = ma.indexOf(la);
if (ka.key === "ArrowDown" && na < ma.length - 1) { ka.preventDefault(); ma[na + 1].focus(); }
else if (ka.key === "ArrowUp") { ka.preventDefault(); if (na > 0) ma[na - 1].focus(); else { var oa = da.querySelector('[data-mcr="perfil"]'); if (oa) oa.focus(); } }
else if (ka.key === "Escape") { ka.preventDefault(); var pa = da.querySelector('[data-mcr="perfil"]'); ga(); if (pa) { pa.value = F(b[ca._sub]) || ""; fa = true; pa.focus(); } }
return;
}
if (!la || la.getAttribute("data-mcr") !== "perfil") return;
if (ka.key === "Escape") { ga(); la.value = F(b[ca._sub]) || ""; la.blur(); }
if (ka.key === "Enter") { var qa = ea && ea.querySelector("[data-mcr-cat]"); if (qa) { ka.preventDefault(); ja(qa.getAttribute("data-mcr-cat")); } }
if (ka.key === "ArrowDown" && ea) { var ra = ea.querySelector("[data-mcr-cat]"); if (ra) { ka.preventDefault(); ra.focus(); } }
});
da.addEventListener("click", function (ka) {
var la = ka.target && ka.target.closest ? ka.target.closest("[data-mcr-cat],[data-mcr]") : null; if (!la) return;
if (la.hasAttribute("data-mcr-cat")) { ja(la.getAttribute("data-mcr-cat")); return; }
var ma = la.getAttribute("data-mcr"), na = b[ca._sub]; if (!na) return;
if (ma === "encadear") { D()[na].encadear = !D()[na].encadear; E(); ca.pintarBarra(); v(D()[na].encadear ? "Encadear: cada peça começa no fim da anterior (Esc encerra)." : "Encadear desligado."); }
if (ma === "coord") ca.dialogoCoordenadas();
});
da.addEventListener("change", function (ka) {
var la = ka.target, ma = la && la.getAttribute("data-mcr"), na = b[ca._sub]; if (!ma || !na) return;
if (ma === "giro") { ca.mudarFerramenta(na, "mcrf:giro", la.value); }
if (ma === "t") { ca.mudarFerramenta(na, "mcrf:t", la.value); }
if (ma === "plano") { ca.trocarPlano(la.value); }
if (ma === "vpModo" || ma === "vpTopo" || ma === "vpMax" || ma === "vpEmenda" || ma === "ligAuto") { ca.mudarFerramenta(na, "mcrf:" + ma, la.value); }
try { if (a.BimShell) a.BimShell.pintarProps(ca.esquemaFerramenta(na)); } catch (oa) {}
});
document.addEventListener("pointerdown", function (ka) { if (ea && !da.contains(ka.target)) ga(); }, true);
this._barra = da;
return da;
},
trocarPlano: function (ca) {
var da = j(); if (!da) return false;
if (ca === "nivel") { da.limpar(); v("Plano de trabalho: horizontal no nível da ferramenta."); }
else if (ca === "face") { if (this._3d) this._3d.modoPlano("face"); v("Plano de trabalho: clique numa FACE plana de uma peça (topo da laje, face do pilar, alma da viga)."); }
else if (ca === "linha") { if (this._3d) this._3d.modoPlano("linha"); v("Plano de trabalho vertical: clique os dois pontos da linha (encaixa nos eixos e nas pontas)."); }
if (this._3d) this._3d.aoMudarCfg();
this.pintarBarra();
return true;
},
dialogoPlano: function () {
var ca = this, da = j(); if (!da || !a.UI) return false;
var ea = b[this._sub] || "viga", fa = S(ea), ga = G();
var ha = '<div data-mcr="dlg-plano"><p class="muted" style="margin:0 0 10px">O plano de trabalho é onde o próximo clique cai: a grade dele aparece no 3D com o nome. Agora: <b>' + s(fa.definido ? fa.rotulo : "horizontal · " + fa.rotulo) + "</b>.</p>" +
'<div style="display:flex;gap:8px;flex-wrap:wrap">' +
'<button type="button" class="btn sm" data-mcr-pl="nivel">Horizontal no nível da ferramenta</button>' +
'<button type="button" class="btn sm" data-mcr-pl="face">Face de uma peça (clique no 3D)</button>' +
'<button type="button" class="btn sm" data-mcr-pl="linha">Vertical por dois pontos</button></div>' +
(ga.length ? '<p class="muted" style="margin:10px 0 0">Níveis da obra: ' + ga.map(function (ja) { return s(ja.nome) + " " + u(ja.elevacao) + " m"; }).join(" · ") + ". O nível atual é escolhido na barra de opções ou em Propriedades.</p>" : '<p class="muted" style="margin:10px 0 0">A obra não tem níveis: o plano horizontal fica na cota do modelo + deslocamento (Propriedades).</p>') +
"</div>";
UI.modal("Plano de trabalho", ha, [{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
var ia = document.querySelector('[data-mcr="dlg-plano"]');
if (ia) ia.addEventListener("click", function (ja) {
var ka = ja.target && ja.target.closest ? ja.target.closest("[data-mcr-pl]") : null; if (!ka) return;
UI.fecharModal();
if (!b[ca._sub]) ca.armar("viga");
ca.trocarPlano(ka.getAttribute("data-mcr-pl"));
});
return true;
},
dialogoCoordenadas: function () {
var ca = this, da = b[this._sub]; if (!da || !a.UI) { w("Escolha uma ferramenta (Pilar, Viga…) antes.", "aviso"); return false; }
var ea = this._3d, fa = ea ? ea.pontos().length : 0, ga = ea ? ea.ultimo() : null, ha = S(da);
var ia = da === "pilar" ? P().base : (ha.horizontal ? ha.y : (ga ? ga[1] : 0));
var ja = ga ? ga[0] : 0, ka = ga ? ga[2] : 0;
var la = da === "pilar" ? "do pilar (a base)" : (fa ? "do FIM" : "do INÍCIO");
var ma = '<div data-mcr="dlg-coord"><p class="muted" style="margin:0 0 10px">Ponto ' + la + " em metros. X e Z na planta; a cota é a altura" + (da === "pilar" ? " (a base vem das Restrições)" : "") + ".</p>" +
'<div style="display:flex;gap:10px;flex-wrap:wrap">' +
'<label>X <input class="inp" data-mcr-c="x" inputmode="decimal" style="width:6em" value="' + s(t(ja, 3)) + '"></label>' +
'<label>Cota (Y) <input class="inp" data-mcr-c="y" inputmode="decimal" style="width:6em" value="' + s(t(ia, 3)) + '"' + (da === "pilar" ? " disabled" : "") + "></label>" +
'<label>Z <input class="inp" data-mcr-c="z" inputmode="decimal" style="width:6em" value="' + s(t(ka, 3)) + '"></label></div>' +
'<p class="muted" data-mcr="coord-erro" style="color:var(--vermelho);min-height:1.2em;margin:8px 0 0"></p></div>';
UI.modal("Coordenadas — " + $[da], ma, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Usar o ponto", classe: "primary", onClick: function () {
function na(sa) { var ta = document.querySelector('[data-mcr-c="' + sa + '"]'); return ta ? y(ta.value) : null; }
var oa = na("x"), pa = na("y"), qa = na("z"), ra = document.querySelector('[data-mcr="coord-erro"]');
if (oa == null || qa == null || (da !== "pilar" && pa == null)) { if (ra) ra.textContent = "Digite números em metros (2,50 ou 250 cm)."; return; }
UI.fecharModal();
if (ca._3d) ca._3d.pontoDigitado([oa, da === "pilar" ? ia : pa, qa]);
} }
]);
return true;
},
dialogoGrade: function () {
var ca = this, da = g(), ea = i(); if (!da || !a.UI || !ea) return false;
var fa = Y().eixos || [], ga = {}; fa.forEach(function (ka) { ga[String(ka.nome).toUpperCase()] = 1; });
var ha = 1; while (ga[String(ha)]) ha++;
var ia = 0; while (ga[da.letra(ia)]) ia++;
var ja = '<div data-mcr="dlg-grade"><p class="muted" style="margin:0 0 10px">Os eixos numerados correm na vertical da planta (Z) e os de letra na horizontal (X). Espaçamentos em metros: <b>6; 6; 6</b> ou <b>3x6</b> (três vãos de 6). Depois, Mover arrasta um eixo e o pilar sobre ele vai junto.</p>' +
'<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px 12px">' +
'<label style="display:flex;flex-direction:column;gap:3px">Vãos entre os eixos numerados (m)<input class="inp" data-mcr-g="espX" value="3x6"></label>' +
'<label style="display:flex;flex-direction:column;gap:3px">Vãos entre os eixos com letra (m)<input class="inp" data-mcr-g="espZ" value="12"></label>' +
'<label style="display:flex;flex-direction:column;gap:3px">Origem X (m)<input class="inp" data-mcr-g="x0" inputmode="decimal" value="0"></label>' +
'<label style="display:flex;flex-direction:column;gap:3px">Origem Z (m)<input class="inp" data-mcr-g="z0" inputmode="decimal" value="0"></label>' +
'<label style="display:flex;flex-direction:column;gap:3px">Eixo além da grade (m)<input class="inp" data-mcr-g="ext" inputmode="decimal" value="1,5"></label>' +
'<label style="display:flex;flex-direction:column;gap:3px">Começa no número / letra<span style="display:flex;gap:6px"><input class="inp" data-mcr-g="n1" style="width:4em" value="' + ha + '"><input class="inp" data-mcr-g="l1" style="width:4em" value="' + da.letra(ia) + '"></span></label></div>' +
'<p class="muted" data-mcr="grade-erro" style="color:var(--vermelho);min-height:1.2em;margin:8px 0 0"></p></div>';
UI.modal("Grade de eixos", ja, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Criar a grade", classe: "primary", onClick: function () {
function ka(ya) { var za = document.querySelector('[data-mcr-g="' + ya + '"]'); return za ? za.value : ""; }
var la = document.querySelector('[data-mcr="grade-erro"]'), ma = da.lerEspacamentos(ka("espX")), na = da.lerEspacamentos(ka("espZ"));
var oa = y(ka("x0")), pa = y(ka("z0")), qa = y(ka("ext")), ra = parseInt(ka("n1"), 10), sa = String(ka("l1") || "A").trim().toUpperCase();
if (!ma || !na || (!ma.length && !na.length)) { if (la) la.textContent = "Espaçamentos inválidos: use números separados por ponto e vírgula (6; 6) ou 3x6."; return; }
if (oa == null || pa == null || qa == null || !(ra >= 1)) { if (la) la.textContent = "Origem, extensão e número inicial precisam ser números."; return; }
var ta = 0; while (ta < 700 && da.letra(ta) !== sa) ta++;
var ua = da.gradeEixos({ x0: oa, z0: pa, espX: ma, espZ: na, ext: qa, numero1: ra, letra1: ta < 700 ? ta : 0 });
var va = ua.filter(function (ya) { return ga[String(ya.nome).toUpperCase()]; });
if (va.length) { if (la) la.textContent = "Já existem eixos com estes nomes: " + va.map(function (ya) { return ya.nome; }).join(", ") + ". Mude o número ou a letra inicial."; return; }
UI.fecharModal();
var wa = Date.now().toString(36), xa = ua.map(function (ya, za) { return { op: "eixo", id: "mcr-eixo-" + wa + "-" + za, eixo: ya }; });
if (!X(xa, "Grade de eixos")) { w("O editor recusou a grade.", "erro"); return; }
ca._atualizarPlantas();
v("Grade de eixos: " + ua.length + " eixos (" + ua.map(function (ya) { return ya.nome; }).join(", ") + "). As cotas entre eixos aparecem no 3D e na planta. Ctrl+Z desfaz.");
} }
]);
return true;
},
_sub: null, _3d: null,
aoSub: function (ca) {
var da = this._sub; this._sub = ca || null;
this._montarBarra(); this.pintarBarra();
var ea = b[ca];
if (ea) {
try { if (a.BimShell) a.BimShell.pintarProps(this.esquemaFerramenta(ea)); } catch (ha) {}
var fa = S(ea);
v($[ea] + " " + (F(ea) || "") + ": " + aa[ea] + " Plano: " + (fa.definido ? fa.rotulo : fa.rotulo) + ".");
} else if (b[da]) {
try { var ga = a.BimRibbon; if (ga) { ga.setAtivo(da, false); if (a.BimShell && a.BimShell.pintarFita) a.BimShell.pintarFita(); } } catch (ha) {}
}
},
_redesenhar: function () { if (this._3d) this._3d.redesenhar(); },
planoVP: U,
lancarPlano: function (ca) {
var da = a.MetalVigasPilares, ea = D().viga; if (!da || !ca) return { ok: false, motivo: "O motor das vigas entre pilares (js/metalvigaspilares.js) não carregou." };
var fa = ca.modo === "dividir" && ea.vpTopo !== "pilar" ? O("viga") : null, ga;
try { ga = da.executar(Y().caixas, ca, { cat: F("viga"), nivel: fa, aco: ea.aco, novoId: W }); } catch (ha) { return { ok: false, motivo: "Vigas entre pilares: " + (ha && ha.message ? ha.message : ha) }; }
this._ultimoVP = ga;
if (!ga.ops.length) return { ok: false, motivo: ga.resumo, ex: ga };
if (!X(ga.ops, (ca.modo === "continua" ? "Viga contínua sobre os pilares — " : "Vigas entre pilares — ") + ga.resumo)) return { ok: false, motivo: "O editor recusou as vigas.", ex: ga };
return { ok: true, ex: ga };
},
ultimoVP: function () { return this._ultimoVP || null; },
montar3d: function (ca) {
if (!ca || !ca.THREE || !ca.scene) return null;
var da = this, ea = ca.THREE, fa = ca.edit;
var ga = { pts: [], cur: null, sn: null, modo: null, linhaA: null, facePlano: null, ultEv: null, t: 0, geo3: null, geoPr: null, geoY: null };
var ha = new ea.Group(); ha.name = "metal-criar-previa"; ca.scene.add(ha);
var ia = new ea.Group(); ia.name = "metal-criar-plano"; ca.scene.add(ia);
var ja = new ea.Group(); ja.name = "metal-criar-niveis"; ca.scene.add(ja);
var ka = new ea.Group(); ka.name = "metal-criar-cotas-eixos"; ca.scene.add(ka);
var la = new ea.Group(); la.name = "metal-vigas-pilares-previa"; ca.scene.add(la);
var ma = [];
if (ca.S && ca.S._tickExtra) ca.S._tickExtra.push(function () { for (var Ta = 0; Ta < ma.length; Ta++) if (ma[Ta].parent) ca.reescalar(ma[Ta]); });
function na() { return b[fa.sub] || null; }
function oa() { return o() && fa.on && !!na() && ca.S.alive !== false; }
function pa(Ta, Ua) { var Va = new ea.Color(); try { Va.set(z(Ta, Ua)); } catch (Wa) { Va.set(Ua); } return Va; }
function qa(Ta) { Ta.children.slice().forEach(function (Ua) { Ta.remove(Ua); if (Ua.geometry) Ua.geometry.dispose(); if (Ua.material) { if (Ua.material.map) Ua.material.map.dispose(); Ua.material.dispose(); } var Va = ma.indexOf(Ua); if (Va >= 0) ma.splice(Va, 1); }); }
function ra(Ta, Ua, Va, Wa) {
if (!Ta.length) return null;
var Xa = new ea.BufferGeometry(); Xa.setAttribute("position", new ea.Float32BufferAttribute(Ta, 3));
var Ya = Wa ? new ea.LineDashedMaterial({ color: Ua, dashSize: Wa, gapSize: Wa * 0.6, depthTest: false, transparent: true, opacity: Va == null ? 1 : Va })
: new ea.LineBasicMaterial({ color: Ua, depthTest: false, transparent: true, opacity: Va == null ? 1 : Va });
var Za = new ea.LineSegments(Xa, Ya); if (Wa) Za.computeLineDistances();
Za.renderOrder = 996; Za.frustumCulled = false; Za.raycast = function () {};
return Za;
}
function sa(Ta, Ua) {
var Va = document.createElement("canvas"), Wa = 40, Xa = 14, Ya = Va.getContext("2d");
Ya.font = "600 " + Wa + "px sans-serif"; Va.width = Math.ceil(Ya.measureText(Ta).width) + Xa * 2; Va.height = Wa + Xa * 2;
Ya = Va.getContext("2d"); Ya.font = "600 " + Wa + "px sans-serif";
Ya.fillStyle = z("--surface", "#ffffff"); Ya.globalAlpha = 0.92; Ya.fillRect(0, 0, Va.width, Va.height); Ya.globalAlpha = 1;
Ya.strokeStyle = z(Ua || "--aco", "#2e6f9e"); Ya.lineWidth = 5; Ya.strokeRect(2.5, 2.5, Va.width - 5, Va.height - 5);
Ya.fillStyle = z("--texto", "#14273b"); Ya.textBaseline = "middle"; Ya.fillText(Ta, Xa, Va.height / 2 + 2);
var Za = new ea.CanvasTexture(Va); Za.minFilter = ea.LinearFilter;
if (ea.SRGBColorSpace) Za.colorSpace = ea.SRGBColorSpace;
var _a = new ea.Sprite(new ea.SpriteMaterial({ map: Za, depthTest: false, transparent: true }));
_a.userData._ratio = Va.width / Va.height; _a.userData._sc = 0.024; _a.renderOrder = 999; _a.raycast = function () {};
ma.push(_a);
return _a;
}
function ta(Ta) {
var Ua = h(), Va = [];
if (!Ua || !Ta || Ta.erro) return Va;
Ua.solidos(Ta).forEach(function (Wa) {
var Xa = Wa.poli.length;
for (var Ya = 0; Ya < Xa; Ya++) {
var Za = Wa.poli[Ya], _a = Wa.poli[(Ya + 1) % Xa], $a = Wa.ponto(Za[0], Za[1], Wa.z0), ab = Wa.ponto(_a[0], _a[1], Wa.z0), bb = Wa.ponto(Za[0], Za[1], Wa.z1), cb = Wa.ponto(_a[0], _a[1], Wa.z1);
Va.push($a[0], $a[1], $a[2], ab[0], ab[1], ab[2], bb[0], bb[1], bb[2], cb[0], cb[1], cb[2]);
if (Xa <= 16 || Ya % 3 === 0) Va.push($a[0], $a[1], $a[2], bb[0], bb[1], bb[2]);
}
});
return Va;
}
var ua = document.createElement("div"); ua.className = "mcr-digita"; ua.setAttribute("data-mcr", "digita"); ua.style.display = "none";
ua.innerHTML = '<span class="mcr-vivo" data-mcr="vivo"></span><label data-mcr="l-comp">Comprimento <input data-mcr="comp" inputmode="decimal" autocomplete="off" aria-label="Comprimento em metros"></label>' +
'<label data-mcr="l-ang">Ângulo <input data-mcr="ang" inputmode="decimal" autocomplete="off" aria-label="Ângulo em graus"></label>';
var va = ua.querySelector('[data-mcr="comp"]'), wa = ua.querySelector('[data-mcr="ang"]');
function xa() { var Ta = ca.host(); if (Ta && ua.parentNode !== Ta) Ta.appendChild(ua); }
function ya(Ta, Ua) { var Va = ca.host().getBoundingClientRect(); ua.style.left = (Ta - Va.left + 18) + "px"; ua.style.top = (Ua - Va.top + 14) + "px"; }
function za() { ua.style.display = "none"; va.value = ""; wa.value = ""; if (ua.contains(document.activeElement)) document.activeElement.blur(); }
function Aa() { return ua.style.display !== "none" && ua.contains(document.activeElement); }
ua.addEventListener("keydown", function (Ta) {
Ta.stopPropagation();
if (Ta.key === "Tab") { Ta.preventDefault(); (document.activeElement === va ? wa : va).focus(); return; }
if (Ta.key === "Escape") { Ta.preventDefault(); za(); return; }
if (Ta.key !== "Enter") return;
Ta.preventDefault();
var Ua = na(); if (!Ua || !ga.pts.length) return;
var Va = g(), Wa = va.value.trim() ? y(va.value) : null, Xa = wa.value.trim() ? (m() ? m().lerAngulo(wa.value) : p(wa.value, null)) : null;
if (wa.value.trim() && Xa == null) { ca.hint("Ângulo inválido: use graus (30 ou −45)."); return; }
var Ya = ga.facePlano || S(Ua), Za = ga.pts[0];
if (Wa == null) { if (!ga.cur) return; Wa = Va.medidaTraco(Za, ga.cur, Ya).dist; }
if (!(Wa > 0.005)) { ca.hint("Comprimento inválido: use metros (2,50) ou 250 cm."); return; }
var _a = Va.pontoDigitado(Za, ga.cur, Wa, Xa, Ya);
za();
if (_a) Ka(_a, null);
});
function Ba() { var Ta = na(); return ga.facePlano || S(Ta); }
function Ca(Ta) { var Ua = ca.telaDe(Ta[0], Ta[1], Ta[2]); return Ua ? { x: Ua.x, y: Ua.y, atras: Ua.atras } : null; }
function Da(Ta) {
var Ua = Y();
if (!ga.geo3 || ga.geoY !== Ta || ga.geoSt !== Ua) { ga.geo3 = g().pontosNotaveis(Ua, { y: Ta }); ga.geoY = Ta; ga.geoSt = Ua; ga.geoPr = null; }
return ga.geo3;
}
function Ea() {
if (!ga.geoPr && m()) { var Ta = Y(); ga.geoPr = m().geometria(Ta, { eixos: true, avaliar: ca.avaliar, excluir: (Ta.caixas || []).filter(function (Ua) { return Ua.tipo === "metal"; }).map(function (Ua) { return Ua.id; }) }); }
return ga.geoPr;
}
function Fa(Ta) {
var Ua = Ba(), Va = ca.raio(Ta.clientX, Ta.clientY), Wa = j(); if (!Va || !Wa) return null;
var Xa = Wa.pontoNoPlano(Va, Ua); if (!Xa) return null;
var Ya = { x: Ta.clientX, y: Ta.clientY }, Za = Ta.pointerType === "touch" ? 30 : 14, _a = null, $a = g();
var ab = l(), bb = ab ? ab.cfg(fa.sub) : null, cb = {};
((m() && m().TIPOS) || ["fim", "intersecao", "meio", "centro", "perpendicular", "extensao", "proximo", "grade"]).forEach(function (pb) { cb[pb] = !bb || !bb.tipos || bb.tipos[pb] !== false; });
var db = na() === "chapa" ? null : (ga.pts[0] || null);
if (bb ? bb.snap !== false : D().encaixe) {
var eb = Ua.horizontal ? Ua.y : Xa[1];
var fb = $a.snap3d(Ya, Da(eb), Ca, { tol: Za, ref: db, raio: Va, tipos: cb });
var gb = null;
if (Ua.horizontal && m()) {
var hb = Wa.pontoNoPlano(ca.raio(Ta.clientX + Za, Ta.clientY), Ua), ib = hb ? Math.max(0.005, Math.min(2, Math.sqrt(Math.pow(hb[0] - Xa[0], 2) + Math.pow(hb[2] - Xa[2], 2)))) : 0.2;
var jb = m().snap({ x: Xa[0], z: Xa[2] }, Ea(), { tol: ib, tipos: cb, ref: db ? { x: db[0], z: db[2] } : null, grade: bb && bb.grade ? bb.passo : 0, prefereCentro: na() === "pilar" });
if (jb) { var kb = [jb.p.x, Ua.y, jb.p.z], lb = Ca(kb); gb = { p: kb, tipo: jb.tipo, classe: m().CLASSE[jb.sub || jb.tipo], d: lb ? Math.sqrt(Math.pow(lb.x - Ya.x, 2) + Math.pow(lb.y - Ya.y, 2)) : 99, guias: jb.guias }; }
}
_a = $a.combinar(fb, gb);
}
var mb = _a ? _a.p.slice() : Xa.slice();
var nb = na();
if (ga.pts.length && (nb === "viga" || nb === "terca") && Ua.horizontal && !(_a && ($a.CLASSE[_a.tipo] === 0) && !_a.eixo && _a.classe == null)) mb[1] = Ua.y;
if (ga.pts.length && Ua.horizontal && nb !== "chapa" && l() && !(_a && (_a.classe != null ? _a.classe : $a.CLASSE[_a.tipo]) === 0)) {
var ob = l().ajustarPonto(fa.sub, { x: ga.pts[0][0], z: ga.pts[0][2] }, { x: mb[0], z: mb[2] }, !!Ta.shiftKey, { grade: !_a || _a.tipo === "grade" });
if (ob && ob.travado) { mb[0] = ob.p.x; mb[2] = ob.p.z; if (_a && _a.tipo !== "grade") _a = null; }
}
return { p: mb, sn: _a, plano: Ua };
}
function Ga(Ta) {
if (Ta && Ta.sn && Ta.sn.tipo) ca.marca({ p: new ea.Vector3(Ta.p[0], Ta.p[1], Ta.p[2]), tipo: Ta.sn.tipo, editor: true, cor: { fim: "var(--verde)", intersecao: "var(--vermelho)", meio: "var(--amarelo)", centro: "var(--aco)", perpendicular: "var(--aco)", extensao: "var(--amarelo)", proximo: "var(--texto-fraco)", grade: "var(--texto-fraco)" }[Ta.sn.tipo] || "var(--aco)" });
else ca.marcaEsconder();
}
function Ha(Ta) {
qa(ha);
var Ua = na(); if (!Ua || !Ta) return;
var Va = Ua === "viga" && ga.pts.length ? U(ga.pts[0], Ta.p) : null;
ga.vp = Va ? { n: Va.pecas.length, modo: Va.modo, pend: Va.pendentes.length, emendas: Va.emendas.length, existentes: Va.existentes, texto: Va.pendentes.length ? Va.pendentes[0].texto : null } : null;
if (Va) {
var Wa = a.MetalVigasPilares, Xa = pa("--aco-claro", "#5b9bd5"), Ya = [];
Wa.previa(Va, { cat: F("viga") }).forEach(function (jb) { Ya = Ya.concat(ta(jb)); });
var Za = ra(Ya, Xa, 0.95); if (Za) ha.add(Za);
var _a = ga.pts[0], $a = ra([_a[0], _a[1], _a[2], Ta.p[0], Ta.p[1], Ta.p[2]], pa("--verde", "#15803d"), 1, 0.2); if ($a) ha.add($a);
var ab = []; Va.emendas.forEach(function (jb) { var kb = jb.P, lb = 0.25; ab.push(kb[0] - lb, kb[1] + lb, kb[2] - lb, kb[0] + lb, kb[1] - lb, kb[2] + lb, kb[0] - lb, kb[1] - lb, kb[2] + lb, kb[0] + lb, kb[1] + lb, kb[2] - lb); });
var bb = ra(ab, pa("--vermelho", "#c62828"), 1); if (bb) ha.add(bb);
ga.prevErro = ga.vp.texto;
return;
}
var cb = T(Ua, ga.pts, Ta.p, Ba());
var db = pa("--aco-claro", "#5b9bd5");
if (cb && !cb.erro) { var eb = ra(ta(cb), db, 0.95); if (eb) ha.add(eb); }
if (ga.pts.length) { var fb = ga.pts[0], gb = ra([fb[0], fb[1], fb[2], Ta.p[0], Ta.p[1], Ta.p[2]], pa("--verde", "#15803d"), 1); if (gb) ha.add(gb); }
if (Ta.sn && Ta.sn.guias && Ta.sn.guias.length) {
var hb = []; Ta.sn.guias.forEach(function (jb) { hb.push(jb.a.x, Ta.plano.y, jb.a.z, jb.b.x, Ta.plano.y, jb.b.z); });
var ib = ra(hb, pa("--amarelo", "#d99a1e"), 0.9, 0.15); if (ib) ha.add(ib);
}
ga.prevErro = cb && cb.erro ? cb.erro : null;
}
function Ia(Ta, Ua) {
var Va = na(); xa();
if (!ga.pts.length || !Ua || Va === "pilar") { if (!Aa()) ua.style.display = "none"; return; }
var Wa = g(), Xa = Wa.medidaTraco(ga.pts[0], Ua.p, Ua.plano), Ya = ua.querySelector('[data-mcr="vivo"]');
if (Va === "chapa") { var Za = T(Va, ga.pts, Ua.p, Ba()); Ya.textContent = Za && !Za.erro && Za.metal.dim ? Math.round(Za.metal.dim.L * 1000) + " × " + Math.round(Za.metal.dim.B * 1000) + " mm" : "sem área: afaste o canto"; }
else Ya.textContent = t(Xa.dist) + " m · " + t(Xa.graus, 1) + "°" + (Math.abs(Ua.p[1] - ga.pts[0][1]) > 0.005 ? " · Δcota " + u(Ua.p[1] - ga.pts[0][1]) : "") +
(ga.vp ? " · " + ga.vp.n + (ga.vp.modo === "continua" ? " viga(s) contínua(s)" : " viga(s) entre pilares") + (ga.vp.emendas ? ", " + ga.vp.emendas + " emenda(s)" : "") + (ga.vp.pend ? " · " + ga.vp.pend + " pendência(s)" : "") : "");
ua.querySelector('[data-mcr="l-comp"]').style.display = Va === "chapa" ? "none" : "";
ua.querySelector('[data-mcr="l-ang"]').style.display = Va === "chapa" ? "none" : "";
ua.style.display = "flex";
if (!Aa() && Ta) ya(Ta.clientX, Ta.clientY);
}
function Ja() {
if (!ga.pts.length) { fa.p1 = null; return; }
var Ta = ga.pts[0]; fa.p1 = new ea.Vector3(Ta[0], Ta[1], Ta[2]);
}
function Ka(Ta, Ua) {
var Va = na(); if (!Va) return;
var Wa = g();
if (Va === "chapa" && !ga.pts.length && D().chapa.naFace !== false && Ua && Ua.face && Ua.object && j() && !(j().ativo && j().ativo())) {
var Xa = Ua.face.normal.clone().transformDirection(Ua.object.matrixWorld), Ya = j().deFace([Ua.point.x, Ua.point.y, Ua.point.z], [Xa.x, Xa.y, Xa.z]);
if (Ya.pl) {
ga.facePlano = { o: Ya.pl.o, u: Ya.pl.u, v: Ya.pl.v, n: Ya.pl.n, horizontal: !!Ya.horiz, y: Ya.horiz ? Ya.pl.o[1] : null, rotulo: "face clicada" };
var Za = Ya.pl.n, _a = (Ta[0] - Ya.pl.o[0]) * Za[0] + (Ta[1] - Ya.pl.o[1]) * Za[1] + (Ta[2] - Ya.pl.o[2]) * Za[2];
Ta = [Ta[0] - Za[0] * _a, Ta[1] - Za[1] * _a, Ta[2] - Za[2] * _a]; ga.faceBaixo = !!(Ya.horiz && Xa.y < 0);
}
}
if (Va === "viga" && ga.pts.length === 1) {
var $a = U(ga.pts[0], Ta);
if ($a) {
var ab = da.lancarPlano($a);
if (!ab.ok) { var bb = ab.motivo || "nenhuma viga lançada"; ca.hint(bb); v(bb); w(bb, "aviso", 9000); return; }
var cb = Ta.slice(); ga.pts = []; ga.facePlano = null; if (D().viga.encadear) ga.pts = [cb];
Ja(); qa(ha); za(); ga.vp = null;
var db = ab.ex.resumo + (ab.ex.pendentes.length ? " " + ab.ex.pendentes[0].texto : "") + " Ctrl+Z desfaz.";
ca.hint(db); v(db); if (ab.ex.aDimensionar || ab.ex.pendentes.length) w(db, "aviso", 9000);
if (ca.fechou) ca.fechou();
return;
}
}
if (Va === "pilar" || ga.pts.length + 1 >= Wa.FERRAMENTAS[Va].cliques) {
var eb = T(Va, ga.pts, Ta, Ba());
if (Va === "chapa" && ga.faceBaixo && eb && !eb.erro) { var fb = D().chapa; eb = Wa.chapa(ga.pts[0], Ta, Ba(), { t: fb.t, lado: fb.lado === "acima" ? "abaixo" : fb.lado, aco: fb.aco, nivel: O("chapa") }); }
ga.faceBaixo = false;
if (!eb || eb.erro) { ca.hint((eb && eb.erro) || "Não deu para criar a peça."); v((eb && eb.erro) || ""); return; }
var gb = W(), hb = [{ op: "criar", id: gb, caixa: eb }], ib = null, jb = a.MetalLigAutoUI;
if (Va === "viga" && jb && jb.aoLancar) { try { eb.id = gb; ib = jb.aoLancar(Y().caixas, eb); if (ib && ib.ops && ib.ops.length) hb = ib.ops; } catch (nb) { ib = null; v("Ligação ao lançar: " + (nb && nb.message ? nb.message : nb)); } }
if (!X(hb, $[Va] + " " + _(eb) + (ib && ib.ligacoes.length ? " + " + ib.ligacoes.length + " ligação(ões) a confirmar" : ""))) { ca.hint("O editor recusou a peça."); return; }
var kb = ga.pts.length ? Ta : null;
ga.pts = []; ga.facePlano = null;
if (kb && D()[Va] && D()[Va].encadear) ga.pts = [kb.slice()];
Ja(); qa(ha); za();
var lb = $[Va] + " criad" + (Va === "chapa" || Va === "viga" || Va === "diagonal" || Va === "terca" ? "a" : "o") + ": " + _(eb) + ". " + (ga.pts.length ? "Continua do fim — clique o próximo ponto, ou Esc." : (Va === "pilar" ? "Clique para outro, ou Esc." : "Clique o início da próxima, ou Esc.")) + " Ctrl+Z desfaz.";
if (ib && (ib.ligacoes.length || ib.pendentes.length || ib.balanco)) lb = lb.replace(/ Ctrl\+Z desfaz\.$/, "") + " " + ib.resumo + " Ctrl+Z desfaz.";
ca.hint(lb); v(lb);
if (ib && jb && jb.depoisDeLancar) { try { jb.depoisDeLancar(ib); } catch (nb) {} }
if (ca.fechou) ca.fechou();
return;
}
ga.pts.push(Ta.slice()); Ja();
var mb = $[Va] + ": agora " + (Va === "chapa" ? "o canto OPOSTO" : "o FIM") + " — ou digite o comprimento (Tab: ângulo) e Enter.";
ca.hint(mb); v(mb);
}
function La(Ta, Ua) {
var Va = j(), Wa = na();
if (ga.modo === "face") {
if (!Ua || !Ua.face) { ca.hint("Clique em cima de uma face plana de uma peça."); return; }
var Xa = Ua.face.normal.clone().transformDirection(Ua.object.matrixWorld), Ya = Ua.object.userData || {};
var Za = Va.definir({ tipo: "face", ponto: [Ua.point.x, Ua.point.y, Ua.point.z], normal: [Xa.x, Xa.y, Xa.z], elementoId: Ya.mid === "edit" ? Ya.expressID : null, rotulo: (Math.abs(Xa.y) > 0.98 ? "face horizontal" : "face vertical") + (Ya.mid === "edit" ? " da peça " + Ya.expressID : "") });
if (!Za.ok) { ca.hint(Za.erro); return; }
ga.modo = null; da.pintarBarra(); Na();
ca.hint(Va.rotulo() + ". " + (Wa ? $[Wa] + ": " + aa[Wa] : "")); v(Va.rotulo() + ".");
return;
}
if (ga.modo === "linha") {
if (!Ta) return;
if (!ga.linhaA) { ga.linhaA = Ta.p.slice(); ca.hint("Plano vertical: agora o segundo ponto da linha."); return; }
var _a = Va.definir({ tipo: "linha", a: [ga.linhaA[0], ga.linhaA[2]], b: [Ta.p[0], Ta.p[2]], y: Math.min(ga.linhaA[1], Ta.p[1]), rotulo: "vertical por dois pontos" });
ga.linhaA = null;
if (!_a.ok) { ca.hint(_a.erro); return; }
ga.modo = null; da.pintarBarra(); Na();
ca.hint(Va.rotulo() + ". " + (Wa ? $[Wa] + ": " + aa[Wa] : "")); v(Va.rotulo() + ".");
}
}
function Ma() {
var Ta = Y(), Ua = [Infinity, Infinity], Va = [-Infinity, -Infinity];
function Wa($a, ab) { if (!r($a) || !r(ab)) return; Ua[0] = Math.min(Ua[0], $a); Ua[1] = Math.min(Ua[1], ab); Va[0] = Math.max(Va[0], $a); Va[1] = Math.max(Va[1], ab); }
(Ta.caixas || []).forEach(function ($a) { var ab = Math.max(p($a.comprimento, 0), p($a.espessura, 0)) / 2; Wa(p($a.cx, 0) - ab, p($a.cz, 0) - ab); Wa(p($a.cx, 0) + ab, p($a.cz, 0) + ab); });
(Ta.eixos || []).forEach(function ($a) { Wa($a.x0, $a.z0); Wa($a.x1, $a.z1); });
if (!r(Ua[0])) { var Xa = ca.alvo ? ca.alvo() : null; var Ya = Xa ? Xa.x : 0, Za = Xa ? Xa.z : 0; return { x0: Ya - 10, z0: Za - 10, x1: Ya + 10, z1: Za + 10 }; }
var _a = 3; return { x0: Math.floor(Ua[0] - _a), z0: Math.floor(Ua[1] - _a), x1: Math.ceil(Va[0] + _a), z1: Math.ceil(Va[1] + _a) };
}
function Na() {
qa(ia);
var Ta = na(); if (!Ta || !o() || !fa.on) return;
var Ua = Ba(), Va = j(), Wa = !!(Ua.definido && Va && Va.grade && Va.grade());
var Xa = pa("--linha-forte", "#9db4c8"), Ya = pa("--aco", "#2e6f9e"), Za = [], _a = [];
if (Ua.horizontal) {
var $a = Ma(), ab = Ua.y + 0.002, bb, cb;
if (!Wa) {
for (bb = Math.ceil($a.x0); bb <= $a.x1 + 1e-9; bb++) (bb % 5 === 0 ? _a : Za).push(bb, ab, $a.z0, bb, ab, $a.z1);
for (cb = Math.ceil($a.z0); cb <= $a.z1 + 1e-9; cb++) (cb % 5 === 0 ? _a : Za).push($a.x0, ab, cb, $a.x1, ab, cb);
}
var db = [$a.x0, ab, $a.z0, $a.x1, ab, $a.z0, $a.x1, ab, $a.z0, $a.x1, ab, $a.z1, $a.x1, ab, $a.z1, $a.x0, ab, $a.z1, $a.x0, ab, $a.z1, $a.x0, ab, $a.z0];
var eb = ra(Za, Xa, 0.35), fb = ra(_a, Ya, 0.45), gb = ra(db, Ya, 0.9);
[eb, fb, gb].forEach(function (vb) { if (vb) { vb.renderOrder = 1; ia.add(vb); } });
var hb = sa("Plano de trabalho: " + (Ua.definido ? Ua.rotulo : Ua.rotulo)); hb.position.set($a.x0, ab, $a.z1); ia.add(hb); ca.reescalar(hb);
} else {
var ib = Ua.o, jb = Ua.u, kb = Ua.v, lb;
function P3(vb, wb) { return [ib[0] + jb[0] * vb + kb[0] * wb, ib[1] + jb[1] * vb + kb[1] * wb, ib[2] + jb[2] * vb + kb[2] * wb]; }
for (lb = -6; lb <= 6; lb++) { var mb = P3(lb, -1), nb = P3(lb, 8); (lb % 5 === 0 ? _a : Za).push(mb[0], mb[1], mb[2], nb[0], nb[1], nb[2]); }
for (lb = -1; lb <= 8; lb++) { var ob = P3(-6, lb), pb = P3(6, lb); (lb % 5 === 0 ? _a : Za).push(ob[0], ob[1], ob[2], pb[0], pb[1], pb[2]); }
if (Wa) { Za = []; _a = []; }
var qb = P3(-6, -1), rb = P3(6, -1), sb = P3(6, 8), tb = P3(-6, 8);
[ra(Za, Xa, 0.35), ra(_a, Ya, 0.45), ra([].concat(qb, rb, rb, sb, sb, tb, tb, qb), Ya, 0.9)].forEach(function (vb) { if (vb) ia.add(vb); });
var ub = sa("Plano de trabalho: " + Ua.rotulo); ub.position.set(tb[0], tb[1], tb[2]); ia.add(ub); ca.reescalar(ub);
}
}
function Oa() {
qa(ja);
if (!o() || !D().niveis3d) return;
var Ta = G(), Ua = H(); if (!Ta.length) return;
var Va = Ma(), Wa = pa("--aco", "#2e6f9e"), Xa = pa("--texto-fraco", "#516375");
Ta.forEach(function (Ya) {
var Za = Ya.elevacao, _a = Ua && Ua.id === Ya.id;
var $a = [Va.x0, Za, Va.z0, Va.x1, Za, Va.z0, Va.x1, Za, Va.z0, Va.x1, Za, Va.z1, Va.x1, Za, Va.z1, Va.x0, Za, Va.z1, Va.x0, Za, Va.z1, Va.x0, Za, Va.z0];
var ab = ra($a, _a ? Wa : Xa, _a ? 0.9 : 0.6, _a ? 0 : 0.4); if (ab) ja.add(ab);
var bb = sa(Ya.nome + " " + u(Za) + " m", _a ? "--aco" : "--linha-forte"); bb.position.set(Va.x1, Za, Va.z0); ja.add(bb); ca.reescalar(bb);
});
}
function Pa() {
qa(ka);
if (!o() || !D().cotasEixos || !g()) return;
var Ta = Y(), Ua = g().cotasEixos(Ta.eixos || []); if (!Ua.length) return;
var Va = H(), Wa = (Va ? Va.elevacao : K()) + 0.01, Xa = pa("--aco", "#2e6f9e"), Ya = [];
Ua.forEach(function (_a) {
var $a = _a.b[0] - _a.a[0], ab = _a.b[1] - _a.a[1], bb = Math.sqrt($a * $a + ab * ab) || 1, cb = $a / bb, db = ab / bb, eb = 0.12;
Ya.push(_a.a[0], Wa, _a.a[1], _a.b[0], Wa, _a.b[1]);
[_a.a, _a.b].forEach(function (gb) { Ya.push(gb[0] - (cb - db) * eb, Wa, gb[1] - (db + cb) * eb, gb[0] + (cb - db) * eb, Wa, gb[1] + (db + cb) * eb); });
var fb = sa(t(_a.valor) + (_a.total ? " (total)" : ""), "--aco"); fb.position.set((_a.a[0] + _a.b[0]) / 2, Wa, (_a.a[1] + _a.b[1]) / 2); fb.userData._sc = 0.021; ka.add(fb); ca.reescalar(fb);
});
var Za = ra(Ya, Xa, 0.95); if (Za) ka.add(Za);
}
function Qa() { try { Na(); } catch (Ta) {} try { Oa(); } catch (Ta) {} try { Pa(); } catch (Ta) {} }
if (j() && j().ouvir) j().ouvir(function () { ga.geo3 = null; setTimeout(function () { Na(); da.pintarBarra(); }, 0); });
function Ra() { var Ta = n(); try { return !!(Ta && Ta._def && Ta._def(Ta._vistaAtiva())); } catch (Ua) { return false; } }
document.addEventListener("keydown", function (Ta) {
if (!oa() || Ta.ctrlKey || Ta.metaKey || Ta.altKey) return;
var Ua = Ta.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(Ua.tagName || "") || Ua.isContentEditable) return;
if (ga.pts.length && /^[0-9.,-]$/.test(Ta.key) && !Ra() && na() !== "chapa") {
Ta.preventDefault(); Ta.stopImmediatePropagation();
xa(); ua.style.display = "flex"; if (ga.ultEv) ya(ga.ultEv.x, ga.ultEv.y);
va.focus(); va.value = Ta.key;
}
}, true);
var Sa = {
ativo: oa,
mover: function (Ta) {
if (!oa()) return false;
var Ua = performance.now(); if (Ua - ga.t < 30) return true; ga.t = Ua;
ga.ultEv = { x: Ta.clientX, y: Ta.clientY };
var Va = Fa(Ta); if (!Va) { ca.marcaEsconder(); return true; }
ga.cur = Va.p; ga.sn = Va.sn; Ga(Va);
if (ga.modo) { qa(ha); return true; }
Ha(Va); Ia(Ta, Va);
return true;
},
clique: function (Ta, Ua, Va) {
if (!oa()) return false;
var Wa = na();
if (Va) {
var Xa = Ba(), Ya = Xa.horizontal ? Xa.y : Va.y;
var Za = [Va.x, Ya, Va.z];
if (ga.modo) { La({ p: Za, plano: Xa }, null); return true; }
Ka(Za, null); return true;
}
var _a = ca.hits ? ca.hits() : [], $a = _a && _a[0];
var ab = Fa(Ta);
if (ga.modo) { La(ab, $a); return true; }
if (!ab) { ca.hint("Não achei o ponto no plano de trabalho — gire a vista ou troque o plano."); return true; }
Ka(ab.p, Wa === "chapa" && !ga.pts.length && $a && $a.face ? $a : null);
return true;
},
cancelar: function () { ga.pts = []; ga.linhaA = null; ga.facePlano = null; ga.faceBaixo = false; qa(ha); za(); },
aoSub: function (Ta) {
da.aoSub(Ta);
ga.pts = []; ga.modo = null; ga.linhaA = null; ga.facePlano = null; ga.faceBaixo = false; ga.geo3 = null; ga.geoPr = null;
qa(ha); za();
Na();
if (!b[Ta]) ca.marcaEsconder();
},
aposRebuild: function () { ga.geo3 = null; ga.geoPr = null; Qa(); },
aoMudarCfg: function () { ga.geo3 = null; Na(); },
modoPlano: function (Ta) { ga.modo = Ta === "face" || Ta === "linha" ? Ta : null; ga.linhaA = null; qa(ha); },
redesenhar: Qa,
pontos: function () { return ga.pts.map(function (Ta) { return Ta.slice(); }); },
ultimo: function () { return ga.pts.length ? ga.pts[ga.pts.length - 1].slice() : (ga.cur ? ga.cur.slice() : null); },
pontoDigitado: function (Ta) { if (!oa()) return false; Ka(Ta, null); return true; },
previaVP: function (Ta, Ua) {
qa(la); if (!Ta || !Ta.length) return 0;
var Va = []; Ta.forEach(function (Za) { Va = Va.concat(ta(Za)); });
var Wa = ra(Va, pa("--verde", "#15803d"), 0.95); if (Wa) la.add(Wa);
var Xa = []; (Ua || []).forEach(function (Za) { var _a = Za.P, $a = 0.25; Xa.push(_a[0] - $a, _a[1] + $a, _a[2] - $a, _a[0] + $a, _a[1] - $a, _a[2] + $a, _a[0] - $a, _a[1] - $a, _a[2] + $a, _a[0] + $a, _a[1] + $a, _a[2] - $a); });
var Ya = ra(Xa, pa("--vermelho", "#c62828"), 1); if (Ya) la.add(Ya);
return la.children.length;
},
estado: function () {
return { ferramenta: na(), pts: ga.pts.length, cur: ga.cur, modo: ga.modo, snap: ga.sn ? ga.sn.tipo : null, plano: Ba().rotulo, horizontal: !!Ba().horizontal, y: Ba().y,
previa: ha.children.length, gradePlano: ia.children.length, niveis: ja.children.length, cotasEixos: ka.children.filter(function (Ta) { return Ta.isSprite; }).length,
caixa: ua.style.display !== "none", erro: ga.prevErro || null, vp: ga.vp || null, previaVP: la.children.length };
},
_resolver: function (Ta, Ua) { var Va = Fa({ clientX: Ta, clientY: Ua }); return Va ? { p: Va.p, tipo: Va.sn ? Va.sn.tipo : null } : null; }
};
this._3d = Sa;
setTimeout(Qa, 0);
return Sa;
}
};
a.MetalCriarUI = ba;
if (typeof module !== "undefined" && module.exports) module.exports = ba;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
