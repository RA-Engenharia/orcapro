/*RA:0ae2d59b97d43c933853d76e5276c6aa:9ff1f05b93e16a4c7e72a97fa214f831*/
(function (a) {
"use strict";
function b(B, C, D) { return B + " " + (B === 1 ? C : D); }
var c = "Os cálculos elétricos fazem parte do NativBIM Elétrica & Dados: a disciplina não está liberada nesta conta.";
function d() { return a.EleCab; }
function e() { return a.EleCabDesenho; }
function f(B) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(B); else if (a.UI && a.UI.toast) a.UI.toast(B); } catch (C) { } }
function g() { try { var B = a.BimDisciplinas; return !(B && typeof B.trancada === "function" && B.trancada("eletrica")); } catch (C) { return true; } }
function h(B) { return String(B == null ? "" : B).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function i(B) { return B == null || !isFinite(B) ? "-" : (Math.round(B * 10) / 10).toFixed(1).replace(".", ","); }
function j(B) { return B == null || !isFinite(B) ? "-" : (Math.round(B * 100) / 100).toFixed(2).replace(".", ","); }
function k(B, C) { if (B && B.ok && a.NativCalc) B.assinatura = a.NativCalc.assinatura(C); return B; }
function l(B) { return '<div class="nc-destaques">' + B.map(function (C) { return "<div><b>" + h(C[1]) + "</b><span>" + h(C[0]) + "</span></div>"; }).join("") + "</div>"; }
function m(B, C, D, E, F, G) { var H = { k: B, rotulo: C, tipo: D, padrao: E, grupo: F }; for (var I in G || {}) H[I] = G[I]; return H; }
var n = ["ABNT NBR 14565 (cabeamento estruturado) — limites conferidos em material de referência (regra geral do CeTI/USP, 2024); conferir no texto oficial",
"IEEE 802.3 (distâncias de fibra e PoE af/at/bt)", "TIA-569 (caminhos e espaços) e TIA-607 (aterramento de telecomunicações)"];
var o = ["pontos", "area", "cameras", "aps", "tel", "dmin", "dmax", "dbk"];
function p(B) { try { var C = JSON.parse(B || "[]"); return Object.prototype.toString.call(C) === "[object Array]" ? C : []; } catch (D) { return []; } }
var q = [];
var r = [
{ k: "remover", rotulo: "Pavimentos na lista", tipo: "sel", padrao: "", grupo: "Lista de pavimentos", se: function (B) { q = p(B.lista); return true; },
opcoes: function () { return q.length ? q.map(function (B, C) { return [String(C), (C + 1) + ". " + B.nome + " — " + (B.pontos || 0) + " pontos, " + (B.cameras || 0) + " câmeras, " + (B.aps || 0) + " Wi-Fi, até " + B.dmax + " m"]; }) : [["", "vazia: o cálculo usa o pavimento abaixo"]]; } },
{ k: "lista", rotulo: "lista", tipo: "txt", padrao: "", se: function () { return false; } },
m("nome", "Nome do pavimento", "txt", "", "Pavimento"), m("pontos", "Tomadas de dados e voz (RJ45)", "num", "", "Pavimento"),
m("tel", "das quais, telefones alimentados por PoE", "num", "", "Pavimento"), m("cameras", "Câmeras IP", "num", "", "Pavimento"), m("aps", "Pontos de acesso Wi-Fi", "num", "", "Pavimento"),
m("area", "Área do pavimento (opcional)", "num", "", "Pavimento", { un: "m²" }),
m("dmin", "Menor distância do rack ao ponto", "num", "10", "Pavimento", { un: "m", ajuda: "pelo caminho do cabo" }),
m("dmax", "Maior distância do rack ao ponto", "num", "", "Pavimento", { un: "m" }),
m("dbk", "Distância até a sala principal (0 = é a principal)", "num", "0", "Pavimento", { un: "m" })];
var s = [
m("categoria", "Categoria do cabo", "sel", "6", "Rede", { opcoes: [["5e", "5e"], ["6", "6"], ["6a", "6A"]] }),
m("velocidade", "Velocidade até o ponto", "sel", "1", "Rede", { opcoes: [["1", "1 Gbit/s"], ["2.5", "2,5 Gbit/s"], ["10", "10 Gbit/s"]] }),
m("portas", "Portas por switch", "sel", "24", "Rede", { opcoes: [["24", "24"], ["48", "48"]] }),
m("reserva", "Reserva para crescimento", "num", "20", "Rede", { un: "%" }),
m("patch", "Patch cords (soma das duas pontas)", "num", "10", "Rede", { un: "m" }), m("folga", "Folga de cabo por lance", "num", "3", "Rede", { un: "m" }),
m("backbone", "Meio do backbone", "sel", "om3", "Rede", { opcoes: [["om3", "Fibra multimodo OM3"], ["om4", "Fibra multimodo OM4"], ["os2", "Fibra monomodo OS2"], ["utp", "Par trançado 6A"]] }),
m("velBk", "Velocidade do backbone", "sel", "10", "Rede", { opcoes: [["1", "1 Gbit/s"], ["10", "10 Gbit/s"]] }),
m("nobreak", "Nobreak no rack", "check", true, "Rede"),
m("poeSw", "Orçamento PoE de cada switch", "num", "370", "PoE e câmeras", { un: "W", ajuda: "folha do switch" }),
m("wCam", "Consumo de cada câmera", "num", "8", "PoE e câmeras", { un: "W" }), m("wAp", "Consumo de cada ponto de acesso", "num", "25", "PoE e câmeras", { un: "W" }),
m("wTel", "Consumo de cada telefone", "num", "7", "PoE e câmeras", { un: "W" }),
m("bitrate", "Taxa de gravação por câmera", "num", "4", "PoE e câmeras", { un: "Mbit/s" }), m("dias", "Dias guardados", "num", "30", "PoE e câmeras"),
m("grava", "Tempo gravando", "num", "100", "PoE e câmeras", { un: "%" })];
function t(B, C) { var D = { nome: String(B.nome || "").trim() || "Pavimento " + (C + 1) }; o.forEach(function (E) { D[E] = B[E]; }); return D; }
function u(B) {
var C = {}; s.forEach(function (E) { C[E.k] = B[E.k]; });
var D = p(B.lista);
C.pavimentos = D.length ? D : [t(B, 0)];
return C;
}
function v(B) { return [{ titulo: "Topologia", svg: e().topologia(B) }, { titulo: "Elevação dos racks", svg: e().racks(B) }]; }
function w(B) {
var C = B.tot, D = [["Cabo " + B.cat.nome + " U/UTP, caixa de 305 m", C.caixas + " cx (" + Math.round(C.cabo) + " m)"], ["Tomada RJ45 " + B.cat.nome, C.enlaces + " un"],
["Patch panel 24 portas", C.panels + " un"], ["Switch " + Math.round(B.e.portas) + " portas" + (C.poe > 0 ? " PoE" : ""), C.switches + " un"], ["Organizador de cabos 1U", C.organizadores + " un"],
["Patch cord no rack", C.enlaces + " un"], ["Patch cord na área de trabalho", C.enlaces + " un"]];
var E = {}; B.andares.forEach(function (F) { E[F.rack] = (E[F.rack] || 0) + F.racks; });
Object.keys(E).forEach(function (F) { D.push(["Rack " + F + "U", E[F] + " un"]); });
if (B.e.nobreak) D.push(["Nobreak de rack", C.nobreaks + " un"]);
if (C.distrib) D.push(["Switch de distribuição (sala principal)", C.distrib + " un"]);
if (C.caboBk > 0) D.push(["Cabo categoria 6A para o backbone, caixa de 305 m", C.caixasBk + " cx (" + Math.round(C.caboBk) + " m)"]);
if (C.fibra > 0) D.push(["Cabo " + B.bk.nome + " (" + B.andares.filter(function (F) { return F.fibras; }).map(function (F) { return F.fibras; }).join("/") + " fibras)", C.fibra + " m"], ["DIO óptico", C.dio + " un"]);
if (C.cameras) D.push(["Câmera IP", C.cameras + " un"], ["Gravador (NVR) e discos", j(B.tb) + " TB úteis"]);
if (C.aps) D.push(["Ponto de acesso Wi-Fi", C.aps + " un"]);
return D;
}
var x = {
id: "ele-cab", chave: "raerp:eletrica:", titulo: "Cabeamento estruturado, Wi-Fi e câmeras", dados: s, cargas: r, rotulos: { cargas: "Pavimentos" },
acoesCargas: [
{ rotulo: "Acrescentar à lista", fn: function (B) {
var C = p(B.lista), D = t(B, C.length);
var E = d().calcular((function () { var F = u(B); F.pavimentos = [D]; return F; })());
if (!E.ok) return { erro: E.motivo };
C.push(D); return { valores: { lista: JSON.stringify(C), nome: "" }, msg: D.nome + " entrou na lista (" + b(C.length, "pavimento", "pavimentos") + ")." };
} },
{ rotulo: "Tirar o escolhido", fn: function (B) { var C = p(B.lista), D = Number(B.remover); if (!C.length) return { erro: "A lista está vazia." }; if (B.remover === "" || !(D >= 0 && D < C.length)) D = 0; var E = C.splice(D, 1)[0]; return { valores: { lista: JSON.stringify(C), remover: "" }, msg: E.nome + " saiu da lista." }; } }],
entrada: u, calcular: function (B) { return k(d().calcular(B), B); },
resumo: function (B) {
return l([["Enlaces", String(B.tot.enlaces)], ["Caixas de cabo", String(B.tot.caixas)], ["Switches", String(B.tot.switches)], ["PoE", Math.round(B.tot.poe) + " W"], ["Gravação", B.tot.cameras ? j(B.tb) + " TB" : "sem câmeras"]]) +
'<table class="nc-tab"><thead><tr><th>Pavimento</th><th>Enlaces</th><th>Lance médio</th><th>Rack</th><th>Calha</th></tr></thead><tbody>' + B.andares.map(function (C) { return "<tr><td>" + h(C.nome) + "</td><td>" + C.enlaces + "</td><td>" + i(C.lance) + " m</td><td>" + (C.racks > 1 ? C.racks + " × " : "") + C.rack + "U</td><td>" + (C.calha ? C.calha[0] + " × " + C.calha[1] : "dividir") + "</td></tr>"; }).join("") + "</tbody></table>" +
'<table class="nc-tab"><thead><tr><th>Material</th><th>Quantidade</th></tr></thead><tbody>' + w(B).map(function (C) { return "<tr><td>" + h(C[0]) + "</td><td>" + h(C[1]) + "</td></tr>"; }).join("") + "</tbody></table>";
},
opcoes3d: [], legenda3d: function () { return '<p class="nc-nota">Esquema: piso, rack (cinza escuro), lances (azul), pontos (verde) e a prumada do backbone. Até 40 lances por piso no desenho.</p>'; },
cena: function (B) { return e().cena(B); }, figuras: v,
docsTexto: "Memorial com verificações por pavimento, topologia, elevação dos racks e lista de materiais.",
memorial: function (B) { return { titulo: "Cabeamento estruturado — " + b(B.andares.length, "pavimento", "pavimentos") + ", " + b(B.tot.enlaces, "enlace", "enlaces"), secoes: [], figuras: v(B), tituloQuantidades: "Materiais", quantitativos: w(B), fontes: n }; }
};
function y(B) { if (!g()) { f(c); return null; } return a.NativCalcUI ? a.NativCalcUI.abrir(B) : null; }
function z(B) {
var C = a.BimRibbon; if (!C || !B || !a.EleCab) return false;
C.acrescentar("instalacoes", "Instalações", "Dados e segurança", [
{ id: "ele-cab", rotulo: "Rede\nde dados", icone: "conexao", grande: true, dica: "Cabeamento estruturado: enlaces por pavimento, caixas de cabo, patch panels, switches, racks, PoE, câmeras e gravação, calhas, backbone, topologia, 3D e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
B["ele-cab"] = function () { y(x); return true; };
return true;
}
var A = { registrar: z, abrir: y, CAB: x, entrada: u, liberada: g };
a.EleCabUI = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
