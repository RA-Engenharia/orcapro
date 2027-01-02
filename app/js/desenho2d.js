/*RA:457b33ac453bbb0504510285b8227899:65f2fca2648d5028a7c9c24148ebe0ad*/
(function (a) {
"use strict";
var b = {
fina: { rotulo: "Fina", corte: 1.32, vista: 0.5, cota: 0.5, marca: 0.5 },
media: { rotulo: "Média", corte: 1.89, vista: 0.68, cota: 0.68, marca: 0.68 },
grossa: { rotulo: "Grossa", corte: 2.65, vista: 0.95, cota: 0.95, marca: 0.95 }
};
var c = { fina: 0.7, media: 1, grossa: 1.4 };
function d(Ed) { return c[Ed] || 1; }
var e = {
hachura: "Hachura diagonal 45°", cruzada: "Hachura cruzada", concreto: "Concreto (pontos e triângulos)", tijolo: "Tijolo",
cinza: "Cinza sólido", preto: "Preto sólido", vazio: "Branco (vazio, só contorno)", solido: "Sólido escuro"
};
var f = { solido: "#3a3a3a", preto: "#111111", cinza: "#cfd3d8" };
var g = { hachura: "d2-hach", cruzada: "d2-hach-x", concreto: "d2-hach-c", tijolo: "d2-hach-t" };
function h(Ed, Fd) {
var Gd = "#000000", Hd = function (Id) { return ka(Id * Fd); };
if (Ed === "cruzada") return '<pattern id="d2-hach-x" patternUnits="userSpaceOnUse" width="' + Hd(2.4) + '" height="' + Hd(2.4) + '" patternTransform="rotate(45)">' +
'<line x1="0" y1="0" x2="0" y2="' + Hd(2.4) + '" stroke="' + Gd + '" stroke-width="' + Hd(0.16) + '"/><line x1="0" y1="0" x2="' + Hd(2.4) + '" y2="0" stroke="' + Gd + '" stroke-width="' + Hd(0.16) + '"/></pattern>';
if (Ed === "concreto") return '<pattern id="d2-hach-c" patternUnits="userSpaceOnUse" width="' + Hd(4) + '" height="' + Hd(4) + '">' +
'<circle cx="' + Hd(0.9) + '" cy="' + Hd(1.1) + '" r="' + Hd(0.22) + '" fill="' + Gd + '"/><circle cx="' + Hd(3.1) + '" cy="' + Hd(3) + '" r="' + Hd(0.18) + '" fill="' + Gd + '"/>' +
'<polygon points="' + Hd(2.5) + "," + Hd(0.5) + " " + Hd(3.4) + "," + Hd(1.5) + " " + Hd(1.9) + "," + Hd(1.6) + '" fill="none" stroke="' + Gd + '" stroke-width="' + Hd(0.14) + '"/>' +
'<polygon points="' + Hd(0.6) + "," + Hd(2.6) + " " + Hd(1.5) + "," + Hd(2.4) + " " + Hd(1.1) + "," + Hd(3.5) + '" fill="none" stroke="' + Gd + '" stroke-width="' + Hd(0.14) + '"/></pattern>';
if (Ed === "tijolo") return '<pattern id="d2-hach-t" patternUnits="userSpaceOnUse" width="' + Hd(4) + '" height="' + Hd(2.4) + '">' +
'<line x1="0" y1="0" x2="' + Hd(4) + '" y2="0" stroke="' + Gd + '" stroke-width="' + Hd(0.14) + '"/><line x1="0" y1="' + Hd(1.2) + '" x2="' + Hd(4) + '" y2="' + Hd(1.2) + '" stroke="' + Gd + '" stroke-width="' + Hd(0.14) + '"/>' +
'<line x1="0" y1="0" x2="0" y2="' + Hd(1.2) + '" stroke="' + Gd + '" stroke-width="' + Hd(0.14) + '"/><line x1="' + Hd(2) + '" y1="' + Hd(1.2) + '" x2="' + Hd(2) + '" y2="' + Hd(2.4) + '" stroke="' + Gd + '" stroke-width="' + Hd(0.14) + '"/></pattern>';
return "";
}
var i = {
cinza: { rotulo: "Cinza com hachura fina", alv: "#dcdcdc", risco: "#a6a6a6", conc: "#9a9a9a", alvMt: "#efefef", concMt: "#d9d9d9" },
lisa: { rotulo: "Cinza liso", alv: "#c9c9c9", risco: null, conc: "#858585", alvMt: "#ebebeb", concMt: "#d9d9d9" },
preta: { rotulo: "Preto cheio", alv: "#1c1c1c", risco: null, conc: "#1c1c1c", alvMt: "#c4c4c4", concMt: "#c4c4c4" },
branca: { rotulo: "Branca com hachura fina", alv: "#ffffff", risco: "#5a5a5a", conc: "#a6a6a6", alvMt: "#ffffff", concMt: "#e2e2e2" }
};
var j = { alvenaria: 1, bloco: 1, celular: 1 }, k = { concreto: 1 }, l = { argamassa: 1, ceramica: 1 }, m = 1.6 , n = 0.13, o = 50, p = 25;
function q(Ed, Fd, Gd) {
var Hd = Ed && i[Ed.parede]; if (!Hd) return null;
if (k[Fd]) return { cor: Gd ? Hd.concMt : Hd.conc, risco: null };
if (!j[Fd]) return null;
return { cor: Gd ? Hd.alvMt : Hd.alv, risco: !Gd && Hd.risco && Ed.escala <= o ? Hd.risco : null };
}
function r(Ed, Fd, Gd, Hd) {
if (!Gd || Gd.corCat || Gd.corPreench || O(Fd).cam) return null; if (Fd.corteForcado && /wall|parede/i.test(Hd)) return null;
return q(Fd, Gd.preench, Gd.meioTom || (Ed.tipo === "planta" && !/column|pilar|wall/i.test(Hd)));
}
function s(Ed) { return Ed.risco ? "url(#d2-nm-alv)" : Ed.cor; }
function t(Ed, Fd) {
var Gd = q(Ed, "alvenaria"); if (!Gd || !Gd.risco) return "";
var Hd = ka(m * Fd);
return '<pattern id="d2-nm-alv" patternUnits="userSpaceOnUse" width="' + Hd + '" height="' + Hd + '" patternTransform="rotate(45)"><rect width="' + Hd + '" height="' + Hd + '" fill="' + Gd.cor + '"/>' +
'<line x1="0" y1="0" x2="0" y2="' + Hd + '" stroke="' + Gd.risco + '" stroke-width="' + ka(n * Fd) + '" style="stroke:' + Gd.risco + '"/></pattern>' +
'<pattern id="d2-nm-alv-s" patternUnits="userSpaceOnUse" width="' + Hd + '" height="' + Hd + '" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="' + Hd + '" stroke="' + Gd.risco + '" stroke-width="' + ka(n * Fd) + '" style="stroke:' + Gd.risco + '"/></pattern>';
}
function u(Ed, Fd) {
if (!Fd || !i[Fd.parede] || O(Fd).cam) return null;
var Gd = { resto: [], corpos: [], uniao: [] };
Ed.forEach(function (Hd) {
var Id = (Hd.itens || []).filter(function (Ld) { return Ld.k === "camada" && Ld.hach !== "fino"; }), Jd = null;
Id.forEach(function (Ld) { if (!Jd && (j[Ld.hach] || k[Ld.hach])) Jd = k[Ld.hach] ? "concreto" : "alvenaria"; });
if (!Jd || !Id.every(function (Ld) { return j[Ld.hach] || k[Ld.hach] || l[Ld.hach]; })) { Gd.resto.push(Hd); Gd.uniao.push(Hd); return; }
var Kd = Fd.escala > p;
Id.forEach(function (Ld) { if (Kd || !l[Ld.hach]) Gd.corpos.push({ id: Hd.id, mat: l[Ld.hach] || j[Ld.hach] ? (l[Ld.hach] ? Jd : "alvenaria") : "concreto", pts: Ld.pts }); });
if (!Kd) Gd.resto.push({ id: Hd.id, camadas: Hd.camadas, itens: (Hd.itens || []).filter(function (Ld) { return !(j[Ld.hach] || k[Ld.hach]); }) });
Gd.uniao.push({ itens: Id.map(function (Ld) { var Md = {}; Object.keys(Ld).forEach(function (Nd) { Md[Nd] = Ld[Nd]; }); if (Kd) { Md.camada = "corpo"; Md.hach = Jd; } return Md; }) });
});
if (Fd.escala > p) lb(Gd);
return Gd;
}
function v(Ed) { return f[Ed] || (g[Ed] ? "url(#" + g[Ed] + ")" : "none"); }
var w = [["", "Padrão (preto)"], ["#111111", "Preto"], ["#d00000", "Vermelho"], ["#0b5fff", "Azul"], ["#1f8a3b", "Verde"]];
function x(Ed) {
var Fd = w.map(function (Hd) { return { id: Hd[0], rotulo: Hd[1] }; }), Gd = String(Ed || "").toLowerCase();
if (Gd && !Fd.some(function (Hd) { return Hd.id === Gd; })) Fd.push({ id: Gd, rotulo: "Personalizada (" + Gd + ")" });
return Fd;
}
function y(Ed, Fd) {
if (typeof document === "undefined") return false;
var Gd = document.createElement("input"); Gd.type = "color"; Gd.value = /^#[0-9a-fA-F]{6}$/.test(String(Ed || "")) ? Ed : "#d00000";
Gd.style.cssText = "position:fixed;left:-100px;top:-100px;opacity:0";
Gd.addEventListener("change", function () { try { Fd(String(Gd.value).toLowerCase()); } finally { if (Gd.parentNode) Gd.parentNode.removeChild(Gd); } });
Gd.addEventListener("blur", function () { setTimeout(function () { if (Gd.parentNode) Gd.parentNode.removeChild(Gd); }, 400); });
document.body.appendChild(Gd); Gd.click(); return true;
}
var z = { obliquo: "Traço oblíquo", seta: "Seta", ponto: "Ponto" };
var A = { m: "metros (3,45)", cm: "centímetros (345)", mm: "milímetros (3450)" };
var B = [20, 25, 50, 75, 100, 125, 200];
var C = { nenhum: "Nenhum", nome: "Por nome", departamento: "Por departamento" };
var D = { padrao: "Padrão (sem convenção de reforma)", reforma: "Reforma: construir, demolir, existente", construirDemolir: "Construir e demolir (prancha de reforma)" };
var E = {
novo: { rotulo: "A CONSTRUIR", cor: "#d00000", fill: "#f6c9c9", hachura: "#d00000", tracejado: null },
demolido: { rotulo: "A DEMOLIR", cor: "#f0a800", fill: "#fff2b8", hachura: null, tracejado: [1.5, 1] },
existente: { rotulo: "EXISTENTE A MANTER", cor: "#1a1a1a", fill: "#bdbdbd", hachura: null, tracejado: null }
};
var F = {
novo: { rotulo: "ALVENARIA NOVA", cor: "#d00000", fill: "#d00000", hachura: null, tracejado: null },
demolido: { rotulo: "PAREDE A DEMOLIR", cor: "#1f8a3b", fill: "none", hachura: null, tracejado: [1.5, 1] },
existente: { rotulo: "EXISTENTE A MANTER", cor: "#6b6b6b", fill: "#bdbdbd", hachura: null, tracejado: null },
legenda: false, pisoHachura: "#333333"
};
var G = { arq: { cam: 1, etq: 1 }, caderno: { cam: 1, etq: 1, cota: 1 }, exec: { cam: 1, etq: 1, cota: 1 }, piso: { piso: 1 }, "corte-exec": { cota: 1 } };
var H = "#c50606", I = ["#d7d7d7", "#9a9a9a", "#555555"], J = "#ff8000", K = "#e9e9e9";
var L = 3.7795, M = 0.13 * L, N = 0.5 * L;
function O(Ed) { var Fd = (Ed && G[Ed.estiloVista]) || {}; if (Ed && Ed.visual) return Fd.piso ? { piso: 1 } : {}; return Ed && Ed.revit ? P(Fd, Ed.revit) : Fd; }
function P(Ed, Fd) { var Gd = {}; Object.keys(Ed).forEach(function (Hd) { if (Hd !== "cota" && (Hd !== "cam" || +Fd === 2)) Gd[Hd] = Ed[Hd]; }); return Gd; }
var Q = null, R = 1;
function S() {
if (a.BimVisual) return a.BimVisual;
if (typeof window === "undefined" && typeof require === "function") { try { return require("./bimvisual.js"); } catch (Ed) { return null; } }
return null;
}
function T(Ed) { var Fd = Ed && Ed.visual ? S() : null; var Gd = Fd && Fd.ler ? Fd.ler(Ed.visual, Ed.visualTipo, Ed.visualTudo) : null; return Gd && +Ed.letraMin > 0 ? Fd.comLetra(Gd, +Ed.letraMin) : Gd; }
var U = /^(IFC(WALL|COLUMN|BEAM|SLAB|ROOF|STAIR|RAMP|RAILING|FOOTING|PILE|MEMBER|PLATE|CURTAINWALL|DOOR|WINDOW|COVERING|BUILDINGELEMENTPART)|PAREDE|PILAR|VIGA|LAJE)/i;
function V() {
return { escala: 50, pena: "media", preenchimento: "hachura", cotas: true, marcaCota: "obliquo",
textoCota: 3, unidade: "m", casas: 2, cotaParcial: true, niveis: true, marcasCorte: true, titulo: true,
identAmbiente: true, esquemaCores: "nenhum",
convencao: "padrao",
corteForcado: false,
corCotas: "",
niveisOcultos: [] };
}
function W(Ed) {
var Fd = V(), Gd = {};
Object.keys(Fd).forEach(function (Kd) { Gd[Kd] = (Ed && Ed[Kd] != null) ? Ed[Kd] : Fd[Kd]; });
if (!b[Gd.pena]) Gd.pena = "media";
if (!e[Gd.preenchimento]) Gd.preenchimento = "hachura";
if (!z[Gd.marcaCota]) Gd.marcaCota = "obliquo";
if (!A[Gd.unidade]) Gd.unidade = "m";
Gd.escala = Math.max(1, +Gd.escala || 50);
Gd.textoCota = Math.max(1, Math.min(6, +Gd.textoCota || 3));
Gd.casas = Math.max(0, Math.min(3, Math.round(+Gd.casas)));
if (isNaN(Gd.casas)) Gd.casas = 2;
Gd.cotas = !!Gd.cotas; Gd.cotaParcial = !!Gd.cotaParcial; Gd.niveis = !!Gd.niveis; Gd.marcasCorte = !!Gd.marcasCorte; Gd.titulo = !!Gd.titulo;
Gd.identAmbiente = Gd.identAmbiente !== false && Gd.identAmbiente !== "false";
if (!C[Gd.esquemaCores]) Gd.esquemaCores = "nenhum";
if (!D[Gd.convencao]) Gd.convencao = "padrao";
if (Gd.convencao === "padrao") delete Gd.convencao;
if (Ed && +Ed.letraMin > 0) { Gd.letraMin = Math.min(6, +Ed.letraMin); Gd.textoCota = Math.max(Gd.textoCota, Gd.letraMin); }
if (Ed && i[Ed.parede]) Gd.parede = Ed.parede;
if (Ed && +Ed.afastaCota > 0) { Gd.afastaCota = +Ed.afastaCota; Gd.penaCotaMm = +Ed.penaCotaMm || 0.18; Gd.penaTiqueMm = +Ed.penaTiqueMm || 0.18; }
if (Ed && Ed.revit) Gd.revit = +Ed.revit === 2 ? 2 : 1;
if (Ed && Ed.grafico) Gd.grafico = 1;
Gd.corteForcado = Gd.corteForcado === true || Gd.corteForcado === "true"; if (!Gd.corteForcado) delete Gd.corteForcado;
Gd.corCotas = /^#[0-9a-fA-F]{6}$/.test(String(Gd.corCotas || "")) ? String(Gd.corCotas).toLowerCase() : ""; if (!Gd.corCotas) delete Gd.corCotas;
Gd.niveisOcultos = Array.isArray(Gd.niveisOcultos) ? Gd.niveisOcultos.filter(function (Kd) { return typeof Kd === "string" && Kd; }).slice(0, 400) : []; if (!Gd.niveisOcultos.length) delete Gd.niveisOcultos;
if (Ed && G[Ed.estiloVista]) Gd.estiloVista = Ed.estiloVista;
if (Ed && Ed.estiloEscolhido === true) Gd.estiloEscolhido = true;
if (Ed && (Ed.caimentoTelha === true || Ed.caimentoTelha === false)) Gd.caimentoTelha = Ed.caimentoTelha;
if (Ed && (Ed.blocosPlanta === "1" || Ed.blocosPlanta === "2" || Ed.blocosPlanta === "12")) Gd.blocosPlanta = Ed.blocosPlanta;
if (Ed && (Ed.blocosCotas === true || Ed.blocosCotas === "sim")) Gd.blocosCotas = true;
if (Ed && (Ed.blocosGraute === true || Ed.blocosGraute === "sim")) Gd.blocosGraute = true;
if (Ed && (Ed.telaAmarracao === false || Ed.telaAmarracao === "nao")) Gd.telaAmarracao = false;
if (Ed && (Ed.alvMontagem === true || Ed.alvMontagem === "true" || Ed.alvMontagem === "sim")) Gd.alvMontagem = true;
if (Ed && (Ed.marcaEsquadrias === true || Ed.marcaEsquadrias === false)) Gd.marcaEsquadrias = Ed.marcaEsquadrias;
if (Ed && (Ed.setaEscoamento === true || Ed.setaEscoamento === false)) Gd.setaEscoamento = Ed.setaEscoamento;
if (Ed && (Ed.cotaFundo === true || Ed.cotaFundo === false)) Gd.cotaFundo = Ed.cotaFundo;
if (Ed && Ed.visual) {
var Hd = S();
if (Hd && Hd.existe(Ed.visual)) {
Gd.visual = Ed.visual; Gd.visualTipo = { planta: 1, corte: 1, elevacao: 1 }[Ed.visualTipo] ? Ed.visualTipo : "planta"; if (Ed.visualTudo === true) Gd.visualTudo = true; if (Ed.visualCotas === true || Ed.visualCotas === false) Gd.visualCotas = Ed.visualCotas;
var Id = Hd.ler(Gd.visual, Gd.visualTipo), Jd = "visual:" + Gd.visual; i[Jd] = Hd.parede(Id); Gd.parede = Jd; Gd.grafico = 1; delete Gd.corteForcado;
Gd.corCotas = Id.cota.cor; Gd.marcaCota = Id.cota.marca; Gd.textoCota = Math.max(Id.cota.texto, Gd.letraMin || 0); if (Id.cota.unidade) { Gd.unidade = Id.cota.unidade; Gd.casas = Id.cota.casas != null ? Id.cota.casas : Gd.casas; }
if (!(Gd.visualCotas != null ? Gd.visualCotas : Id.cota.ver)) Gd.cotas = false; if (!(Gd.visualCotas != null ? Gd.visualCotas : Id.nivel.ver)) Gd.niveis = false;
}
}
["eleComoProjeto", "eleEletrodutos", "eleFiacao", "eleTextos"].forEach(function (Kd) { if (Ed && (Ed[Kd] === true || Ed[Kd] === false)) Gd[Kd] = Ed[Kd]; });
return Gd;
}
function X(Ed, Fd) { return Ed && Ed.letraMin > Fd ? Ed.letraMin : Fd; }
function Y(Ed, Fd, Gd) { return Ed && Ed.letraMin > Gd ? Ed.letraMin * 0.358 : Fd; }
function Z(Ed, Fd) {
var Gd = (Math.round(Ed * Math.pow(10, Fd)) / Math.pow(10, Fd)).toFixed(Fd);
var Hd = Gd.charAt(0) === "-"; if (Hd) Gd = Gd.slice(1);
var Id = Gd.split("."), Jd = Id[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (Hd ? "-" : "") + Jd + (Id[1] ? "," + Id[1] : "");
}
function _(Ed, Fd) {
var Gd = W(Fd);
var Hd = Gd.unidade === "cm" ? Z(Ed * 100, Gd.casas > 1 ? 0 : Gd.casas) : Gd.unidade === "mm" ? Z(Ed * 1000, 0) : Z(Ed, Gd.casas);
return Gd.revit ? Hd.replace(/\./g, "") : Hd;
}
function $(Ed) { return (Ed > 0.0005 ? "+" : Ed < -0.0005 ? "" : "±") + Z(Math.abs(Ed) < 0.0005 ? 0 : Ed, 2); }
function aa(Ed, Fd) {
var Gd = Ed.slice().sort(function (Jd, Kd) { return Jd - Kd; }), Hd = [], Id = [];
Gd.forEach(function (Jd) {
if (Id.length && Jd - Id[Id.length - 1] > Fd) { Hd.push(ba(Id)); Id = []; }
Id.push(Jd);
});
if (Id.length) Hd.push(ba(Id));
return Hd;
}
function ba(Ed) { var Fd = 0; Ed.forEach(function (Gd) { Fd += Gd; }); return Fd / Ed.length; }
function ca(Ed) {
var Fd = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
function Gd(Hd, Id) { if (Hd < Fd.x0) Fd.x0 = Hd; if (Hd > Fd.x1) Fd.x1 = Hd; if (Id < Fd.y0) Fd.y0 = Id; if (Id > Fd.y1) Fd.y1 = Id; }
(Ed.cortes || []).forEach(function (Hd) { (Hd.pts || []).forEach(function (Id) { Gd(Id[0], Id[1]); }); });
(Ed.linhas || []).forEach(function (Hd) { Gd(Hd[0], Hd[1]); Gd(Hd[2], Hd[3]); });
(Ed.portas || []).forEach(function (Hd) { yb(Hd).forEach(function (Id) { Gd(Id[0], Id[1]); }); });
(Ed.acima || []).forEach(function (Hd) {
if (!Hd) return;
(Hd.pts || []).forEach(function (Id) { Gd(Id[0], Id[1]); });
(Hd.segs || []).forEach(function (Id) { Gd(Id[0], Id[1]); Gd(Id[2], Id[3]); });
});
if (Fd.x0 === Infinity) return null;
return Fd;
}
function da(Ed, Fd, Gd, Hd) {
var Id = [], Jd = Gd ? (ca({ cortes: Ed.cortes }) || ca(Ed)) : null, Kd = Hd || 0.8;
(Ed.cortes || []).forEach(function (Ld) {
if (Jd) {
var Md = Infinity, Nd = -Infinity, Od = Infinity, Pd = -Infinity;
(Ld.pts || []).forEach(function (Zd) { if (Zd[0] < Od) Od = Zd[0]; if (Zd[0] > Pd) Pd = Zd[0]; if (Zd[1] < Md) Md = Zd[1]; if (Zd[1] > Nd) Nd = Zd[1]; });
if (Gd === "cima" && Md > Jd.y0 + Kd) return;
if (Gd === "baixo" && Nd < Jd.y1 - Kd) return;
if (Gd === "esq" && Od > Jd.x0 + Kd) return;
if (Gd === "dir" && Pd < Jd.x1 - Kd) return;
}
var Qd = Ld.pts || [], Rd = Qd.length, Sd = Ld.fechado ? Rd : Rd - 1;
for (var Td = 0; Td < Sd; Td++) {
var Ud = Qd[Td], Vd = Qd[(Td + 1) % Rd];
var Wd = Math.abs(Vd[0] - Ud[0]), Xd = Math.abs(Vd[1] - Ud[1]), Yd = Math.sqrt(Wd * Wd + Xd * Xd);
if (Yd < 0.05) continue;
if (Fd === "x" && Wd < 0.012) Id.push((Ud[0] + Vd[0]) / 2);
if (Fd === "y" && Xd < 0.012) Id.push((Ud[1] + Vd[1]) / 2);
}
});
return aa(Id, 0.015);
}
var ea = 10;
function fa(Ed) {
var Fd = Ed.map(function (Pd) {
var Qd = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
(Pd.pts || []).forEach(function (Rd) { if (Rd[0] < Qd.x0) Qd.x0 = Rd[0]; if (Rd[0] > Qd.x1) Qd.x1 = Rd[0]; if (Rd[1] < Qd.y0) Qd.y0 = Rd[1]; if (Rd[1] > Qd.y1) Qd.y1 = Rd[1]; });
return Qd;
}), Gd = Fd.map(function (Pd, Qd) { return Qd; });
function Hd(Pd) { while (Gd[Pd] !== Pd) { Gd[Pd] = Gd[Gd[Pd]]; Pd = Gd[Pd]; } return Pd; }
var Id = Fd.map(function (Pd, Qd) { return Qd; }).filter(function (Pd) { return Fd[Pd].x0 !== Infinity; }).sort(function (Pd, Qd) { return Fd[Pd].x0 - Fd[Qd].x0; });
for (var Jd = 0; Jd < Id.length; Jd++) {
var Kd = Id[Jd];
for (var Ld = Jd + 1; Ld < Id.length; Ld++) {
var Md = Id[Ld];
if (Fd[Md].x0 - ea > Fd[Kd].x1) break;
if (Fd[Kd].y0 - ea <= Fd[Md].y1 && Fd[Md].y0 - ea <= Fd[Kd].y1) Gd[Hd(Md)] = Hd(Kd);
}
}
var Nd = {}, Od = [];
Ed.forEach(function (Pd, Qd) { if (Fd[Qd].x0 === Infinity) return; var Rd = Hd(Qd); if (!Nd[Rd]) { Nd[Rd] = []; Od.push(Nd[Rd]); } Nd[Rd].push(Pd); });
return Od;
}
function ga(Ed, Fd) {
var Gd = { x0: Fd.x0, y0: Fd.y0, x1: Fd.x1, y1: Fd.y1 }, Hd = ea / 2;
function Id(Jd) {
var Kd = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
Jd.forEach(function (Ld) { if (Ld[0] < Kd.x0) Kd.x0 = Ld[0]; if (Ld[0] > Kd.x1) Kd.x1 = Ld[0]; if (Ld[1] < Kd.y0) Kd.y0 = Ld[1]; if (Ld[1] > Kd.y1) Kd.y1 = Ld[1]; });
if (Kd.x0 === Infinity || Kd.x0 > Fd.x1 + Hd || Kd.x1 < Fd.x0 - Hd || Kd.y0 > Fd.y1 + Hd || Kd.y1 < Fd.y0 - Hd) return;
if (Kd.x0 < Gd.x0) Gd.x0 = Kd.x0; if (Kd.x1 > Gd.x1) Gd.x1 = Kd.x1; if (Kd.y0 < Gd.y0) Gd.y0 = Kd.y0; if (Kd.y1 > Gd.y1) Gd.y1 = Kd.y1;
}
(Ed.linhas || []).forEach(function (Jd) { if (Jd) Id([[Jd[0], Jd[1]], [Jd[2], Jd[3]]]); });
(Ed.portas || []).forEach(function (Jd) { Id(yb(Jd)); });
(Ed.acima || []).forEach(function (Jd) {
if (!Jd) return;
var Kd = (Jd.pts || []).slice(); (Jd.segs || []).forEach(function (Ld) { Kd.push([Ld[0], Ld[1]], [Ld[2], Ld[3]]); });
Id(Kd);
});
return Gd;
}
function ha(Ed, Fd, Gd, Hd, Id, Jd) {
var Kd = typeof a.CotasCasa !== "undefined" ? a.CotasCasa : null, Ld = Ed.ambientes && Ed.ambientes.itens;
if (!Kd && typeof window === "undefined" && typeof require === "function") { try { Kd = require("./cotascasa.js"); } catch (Nd) { Kd = null; } }
if (!Kd || !Ld || !Ld.length || !O(Fd).etq) return null;
var Md = (Ed.linhas || []).slice(); (Ed.cortes || []).forEach(function (Nd) { var Od = Nd.pts || [], Pd; for (Pd = 1; Pd < Od.length; Pd++) Md.push([Od[Pd - 1][0], Od[Pd - 1][1], Od[Pd][0], Od[Pd][1]]); });
(Ed.cad || []).forEach(function (Nd) { var Od = Nd.seg || [], Pd; for (Pd = 0; Pd + 3 < Od.length; Pd += 4) Md.push([Od[Pd], Od[Pd + 1], Od[Pd + 2], Od[Pd + 3]]); });
return Kd.calcular({ cortes: Ed.cortes || [], ambientes: Ld, esquadrias: Ed.esquadrias || [], caixa: Gd, tracos: Md, marcas: Hd, k: Id, passo: Jd, parcial: Fd.cotaParcial !== false });
}
function ia(Ed, Fd, Gd) {
var Hd = W(Fd), Id = ca(Ed), Jd = [];
if (!Id || !Hd.cotas) return Jd;
if (Ed.detalhe) return Jd;
var Kd = [], Ld = Gd || (La(Ed, Hd) ? Ka(Ed.esquadrias, Ed.portas, Hd.escala / 1000, Ed.cortes, Hd, Ed) : []);
Ld.forEach(function (de, ee) { var fe = ya(Ed.esquadrias[ee] && Ed.esquadrias[ee].off); de.caixas.forEach(function (ge) { Kd.push([ge[0] + fe.dx, ge[1] + fe.dz, ge[2] + fe.dx, ge[3] + fe.dz]); }); });
var Md = function (de) { return !!(de && (de.inst || (de.k && String(de.k).indexOf("|inst:") >= 0))); };
var Nd = function (de) { return Md(de) || (!!de && /^IFC(DOOR|WINDOW)/i.test(String(de.ifc || de.t || ""))); };
if ((Ed.cortes || []).some(Nd)) { var Od = Ed; Ed = {}; Object.keys(Od).forEach(function (de) { Ed[de] = Od[de]; }); Ed.cortes = (Od.cortes || []).filter(function (de) { return !Nd(de); }); }
var Pd = Hd.escala / 1000, Qd = (Hd.letraMin ? 10 : 7) * Pd, Rd = 9 * Pd;
var Sd = Rd, Td = null;
function Ud(de, ee, fe, ge) {
var he = 0, ie = de === "h" ? 0 : 1, je = de === "h" ? 1 : 0;
Kd.forEach(function (ke) { if (ke[ie + 2] < fe || ke[ie] > ge || ee - ke[je] > 30 * Pd) return; he = Math.max(he, ee - ke[je]); });
return he;
}
function Vd(de, ee, fe, ge, he, ie, je, ke) {
Rd = Sd;
if (Kd.length && ge < 0 && ke == null) Rd = Math.max(Sd, Ud(de, fe, ie, je) + 2.2 * Pd);
var le = fe + ge * ((ke != null ? ke * Pd : Rd) + Qd * he);
if (ee.length >= 3 && Hd.cotaParcial && ee.length <= 80) {
for (var me = 0; me + 1 < ee.length; me++) {
var ne = ee[me], oe = ee[me + 1];
if (oe - ne < 0.04) continue;
Jd.push({ eixo: de, a: ne, b: oe, base: fe, linha: le, valor: oe - ne, parcial: true });
}
le = fe + ge * (Rd + Qd * (he + 1));
}
if (je - ie > 0.02) Jd.push({ eixo: de, a: ie, b: je, base: fe, linha: le, valor: je - ie, parcial: false });
}
if (Ed.tipo === "corte") {
var Wd = null;
(Ed.niveis || []).forEach(function (de) { if (de.y >= Id.y0 - 0.01 && de.y <= Id.y1 + 0.01 && (Wd == null || de.y > Wd)) Wd = de.y; });
var Xd = Wd != null ? Wd : Id.y1;
var Yd = [Id.x0, Id.x1], Zd = null;
if (Hd.grafico && Wd != null && Id.y1 - Xd < 2.5) Zd = ca({ cortes: (Ed.cortes || []).filter(function (de) { return !/^IFC(FURNISHING|BUILDINGELEMENTPROXY|GEOGRAPHIC|SITE)/i.test(String(de.ifc || de.t || "")); }) });
if (Zd && Zd.x1 - Zd.x0 > 1) Vd("h", [Zd.x0, Zd.x1], Id.y1, +1, 0, Zd.x0, Zd.x1, 6);
else Vd("h", aa(Yd, 0.015), Xd, +1, 0, Id.x0, Id.x1, Wd != null ? 12 : null);
var _d = da(Ed, "y", "dir", 1.5).filter(function (de) { return de <= Xd + 0.01; });
(Ed.niveis || []).forEach(function (de) { if (de.y >= Id.y0 - 0.01 && de.y <= Xd + 0.01) _d.push(de.y); });
_d = aa(_d.concat([Id.y0, Xd]), 0.03);
Vd("v", _d, Id.x1, +1, 0, Id.y0, Xd);
} else if ((Td = ha(Ed, Hd, Id, Kd, Pd, Qd))) Jd = Td;
else {
var $d = fa(Ed.cortes || []);
if ($d.length <= 1) {
var ae = ca({ cortes: Ed.cortes }) || Id;
var be = aa(da(Ed, "x", "cima", 0.8).concat([ae.x0, ae.x1]), 0.015);
Vd("h", be, Id.y0, -1, 0, ae.x0, ae.x1);
var ce = aa(da(Ed, "y", "esq", 0.8).concat([ae.y0, ae.y1]), 0.015);
Vd("v", ce, Id.x0, -1, 0, ae.y0, ae.y1);
} else $d.forEach(function (de) {
var ee = { cortes: de }, fe = ca(ee);
if (!fe) return;
var ge = ga(Ed, fe);
if (fe.x1 - fe.x0 >= 1) {
var he = aa(da(ee, "x", "cima", 0.8).concat([fe.x0, fe.x1]), 0.015);
Vd("h", he, ge.y0, -1, 0, fe.x0, fe.x1);
}
if (fe.y1 - fe.y0 >= 1) {
var ie = aa(da(ee, "y", "esq", 0.8).concat([fe.y0, fe.y1]), 0.015);
Vd("v", ie, ge.x0, -1, 0, fe.y0, fe.y1);
}
});
}
return Jd;
}
function ja(Ed) { return String(Ed == null ? "" : Ed).replace(/[&<>"]/g, function (Fd) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[Fd]; }); }
function ka(Ed) { return Math.round(Ed * 10000) / 10000; }
function la(Ed, Fd, Gd) {
if (!Ed || Ed.length < 2) return "";
var Hd = "M" + ka(Ed[0][0]) + " " + ka(Ed[0][1]);
if (!Gd) { for (var Id = 1; Id < Ed.length; Id++) Hd += "L" + ka(Ed[Id][0]) + " " + ka(Ed[Id][1]); return Hd + (Fd ? "Z" : ""); }
var Jd = Ed.length, Kd = Fd ? Jd : Jd - 1, Ld = 0;
while (Ld < Kd) {
var Md = Gd[Ld], Nd = Md && Md.n > 0 ? Md.n : 1, Od = (Ld + Nd) % Jd, Pd = Ed[Od];
if (Md && Md.r > 0) Hd += "A" + ka(Md.r) + " " + ka(Md.r) + " 0 " + (Md.grande ? 1 : 0) + " " + (Md.horario ? 1 : 0) + " " + ka(Pd[0]) + " " + ka(Pd[1]);
else if (!(Fd && Od === 0)) Hd += "L" + ka(Pd[0]) + " " + ka(Pd[1]);
Ld += Nd;
}
return Hd + (Fd ? "Z" : "");
}
var ma = 'vector-effect="non-scaling-stroke"';
var na = 5 / 3;
function oa(Ed) {
return (Ed || []).map(function (Fd) { var Gd = Math.abs(+Fd || 0) * na; return Math.round(Math.max(1, Gd) * 1000) / 1000; }).join(" ");
}
function pa(Ed, Fd) { return ' stroke-dasharray="' + oa(Ed) + '" data-traco="' + Fd + '"'; }
function qa(Ed, Fd) { return pa(Ed, Ed.map(function (Gd) { return ka(Gd * Fd); }).join(" ")); }
function ra(Ed, Fd, Gd, Hd, Id, Jd, Kd, Ld) {
var Md = Gd / 100;
return '<text x="0" y="0" font-size="100"' + (Jd ? ' text-anchor="' + Jd + '"' : "") +
' transform="translate(' + ka(Ed) + " " + ka(Fd) + ")" + (Kd ? " rotate(" + Kd + ")" : "") + " scale(" + (R !== 1 ? (Math.round(Md * R * 1e7) / 1e7) + " " : "") + (Math.round(Md * 1e7) / 1e7) + ')" class="' + Id + '"' + (Ld || "") + ">" + Hd + "</text>";
}
function sa(Ed, Fd, Gd, Hd) {
var Id = Fd.escala / 1000, Jd = Fd.textoCota * Id, Kd = 3 * Id, Ld = 2 * Id, Md = 1.5 * Id;
var Nd = Fd.corCotas ? ' style="stroke:' + Fd.corCotas + '"' : "", Od = Fd.corCotas ? ' style="fill:' + Fd.corCotas + '"' : "";
var Pd = Fd.afastaCota > 0 ? +Fd.afastaCota : 0.8, Qd = Fd.afastaCota > 0 ? ' data-mm="' + Fd.penaCotaMm + '"' : "", Rd = Fd.afastaCota > 0 ? ' data-mm="' + Fd.penaTiqueMm + '"' : "";
var Sd = "", Td = ja(_(Ed.valor, Fd)), Ud = (Ed.a + Ed.b) / 2, Vd = Ed.linha >= Ed.base ? 1 : -1;
var Wd = String(_(Ed.valor, Fd)).length * Jd * 0.56, Xd = Wd + Jd * 0.5 > Math.abs(Ed.b - Ed.a), Yd = Math.max(Ed.a, Ed.b), Zd = Math.min(Ed.a, Ed.b);
var _d = null;
if (Xd && Hd) {
var $d = Ed.eixo + "|" + Math.round(Ed.linha * 1e4) + "|2", ae = Hd[$d] || (Hd[$d] = []), be = Jd * 0.25;
if (!ae.some(function (te) { return Ud - Wd / 2 - be < te[1] && Ud + Wd / 2 + be > te[0]; })) {
ae.push([Ud - Wd / 2, Ud + Wd / 2]); Xd = false;
_d = Vd < 0 ? -(Kd + 0.4 * Id) : Kd + 0.4 * Id + Jd * 0.716;
} else if (Fd.afastaCota > 0) {
for (var ce = 0; ce < 2 && Xd; ce++) {
var de = Ed.eixo + "|" + Math.round(Ed.linha * 1e4) + "|o" + ce, ee = Hd[de] || (Hd[de] = []);
if (ee.some(function (te) { return Ud - Wd / 2 - be < te[1] && Ud + Wd / 2 + be > te[0]; })) continue;
ee.push([Ud - Wd / 2, Ud + Wd / 2]); Xd = false; var fe = 1.6 * Id + ce * Jd * 1.15;
_d = Vd < 0 ? fe + Jd * 0.716 : -fe;
}
}
}
if (Xd) Ud = Yd + Kd + Jd * 0.4 + Wd / 2;
var ge = false, he = Ed.eixo + "|" + Math.round(Ed.linha * 1e4), ie = Jd * 0.3;
if (Hd && _d === null) {
var je = Hd[he] || (Hd[he] = []);
var ke = function (te) { return je.some(function (ue) { return te - Wd / 2 - ie < ue[1] && te + Wd / 2 + ie > ue[0]; }); };
if (Xd && ke(Ud)) {
var le = Zd - Kd - Jd * 0.4 - Wd / 2;
if (!ke(le)) Ud = le;
else if (Fd.letraMin) { Ud = (Ed.a + Ed.b) / 2; Xd = false; ge = true; _d = Vd < 0 ? -(Kd + 0.4 * Id) : Kd + 0.4 * Id + Jd * 0.716; }
else { var me = Ud; for (var ne = 0; ne < 40 && ke(me); ne++) me += Wd * 0.5 + ie; Ud = me; }
}
if (!ge) je.push([Ud - Wd / 2, Ud + Wd / 2]);
}
var oe = Od; if (Fd.letraMin) oe += ' data-d2-alvo="' + (Ed.eixo === "h" ? ka((Ed.a + Ed.b) / 2) + " " + ka(Ed.linha) : ka(Ed.linha) + " " + ka((Ed.a + Ed.b) / 2)) + '"';
function pe(te, ue, ve, we, xe, ye) { return '<line x1="' + ka(te) + '" y1="' + ka(ue) + '" x2="' + ka(ve) + '" y2="' + ka(we) + '" stroke-width="' + xe + '"' + (ye || Qd) + " " + ma + Nd + "/>"; }
function qe(te, ue, ve) {
if (Fd.marcaCota === "ponto") return '<circle cx="' + ka(te) + '" cy="' + ka(ue) + '" r="' + ka(0.7 * Id) + '" class="d2-cota-pt"' + Od + "/>";
if (Fd.marcaCota === "seta") {
var we = 2.6 * Id, xe = 0.9 * Id, ye = Math.cos(ve), ze = Math.sin(ve);
var Ae = [te - ye * we - ze * xe, ue - ze * we + ye * xe], Be = [te - ye * we + ze * xe, ue - ze * we - ye * xe];
return '<path d="M' + ka(te) + " " + ka(ue) + "L" + ka(Ae[0]) + " " + ka(Ae[1]) + "L" + ka(Be[0]) + " " + ka(Be[1]) + 'Z" class="d2-cota-pt"' + Od + "/>";
}
return pe(te - Md * 0.7071, ue + Md * 0.7071, te + Md * 0.7071, ue - Md * 0.7071, Gd.marca, Rd);
}
if (Ed.eixo === "h") {
var re = Ed.linha;
Sd += pe(Ed.a, Ed.base + Vd * Ld, Ed.a, re + Vd * Kd, Gd.cota) + pe(Ed.b, Ed.base + Vd * Ld, Ed.b, re + Vd * Kd, Gd.cota);
Sd += pe(Ed.a - (Fd.marcaCota === "obliquo" ? Kd : 0), re, Ed.b + (Fd.marcaCota === "obliquo" ? Kd : 0), re, Gd.cota);
if (Xd) Sd += Ud > Yd ? pe(Yd, re, Ud + Wd / 2, re, Gd.cota) : pe(Ud - Wd / 2, re, Zd, re, Gd.cota);
Sd += qe(Ed.a, re, Math.PI) + qe(Ed.b, re, 0);
Sd += ra(Ud, _d === null ? re - Pd * Id : re + _d, Jd, Td, "d2-cota-tx", "middle", 0, oe);
} else {
var se = Ed.linha;
Sd += pe(Ed.base + Vd * Ld, Ed.a, se + Vd * Kd, Ed.a, Gd.cota) + pe(Ed.base + Vd * Ld, Ed.b, se + Vd * Kd, Ed.b, Gd.cota);
Sd += pe(se, Ed.a - (Fd.marcaCota === "obliquo" ? Kd : 0), se, Ed.b + (Fd.marcaCota === "obliquo" ? Kd : 0), Gd.cota);
if (Xd) Sd += Ud > Yd ? pe(se, Yd, se, Ud + Wd / 2, Gd.cota) : pe(se, Ud - Wd / 2, se, Zd, Gd.cota);
Sd += qe(se, Ed.a, -Math.PI / 2) + qe(se, Ed.b, Math.PI / 2);
Sd += ra(_d === null ? se - Pd * Id : se + _d, Ud, Jd, Td, "d2-cota-tx", "middle", -90, oe);
}
return '<g class="d2-cota' + (Ed.parcial ? " d2-parcial" : "") + '">' + Sd + "</g>";
}
function ta(Ed, Fd, Gd) {
var Hd = Ed.b[0] - Ed.a[0], Id = Ed.b[1] - Ed.a[1], Jd = Math.sqrt(Hd * Hd + Id * Id); if (!(Jd > 1e-6)) return "";
var Kd = Fd.escala / 1000, Ld = Fd.textoCota * Kd, Md = Hd / Jd, Nd = Id / Jd, Od = Id / Jd, Pd = -Hd / Jd, Qd = +Ed.off || 0, Rd = Qd >= 0 ? 1 : -1, Sd = 2.1213 * Kd, Td = 2 * Kd, Ud = 3 * Kd;
var Vd = [Ed.a[0] + Od * Qd, Ed.a[1] + Pd * Qd], Wd = [Ed.b[0] + Od * Qd, Ed.b[1] + Pd * Qd];
var Xd = Fd.corCotas ? ' style="stroke:' + Fd.corCotas + '"' : "", Yd = Fd.corCotas ? ' style="fill:' + Fd.corCotas + '"' : "";
function Zd(fe, ge, he, ie, je) { return '<line x1="' + ka(fe) + '" y1="' + ka(ge) + '" x2="' + ka(he) + '" y2="' + ka(ie) + '" stroke-width="' + je + '" ' + ma + Xd + "/>"; }
var _d = Zd(Ed.a[0] + Od * Td * Rd, Ed.a[1] + Pd * Td * Rd, Vd[0] + Od * Ud * Rd, Vd[1] + Pd * Ud * Rd, Gd.cota) +
Zd(Ed.b[0] + Od * Td * Rd, Ed.b[1] + Pd * Td * Rd, Wd[0] + Od * Ud * Rd, Wd[1] + Pd * Ud * Rd, Gd.cota) +
(Fd.marcaCota === "obliquo" ? Zd(Vd[0] - Md * Ud, Vd[1] - Nd * Ud, Wd[0] + Md * Ud, Wd[1] + Nd * Ud, Gd.cota) : Zd(Vd[0], Vd[1], Wd[0], Wd[1], Gd.cota));
[[Vd, -1], [Wd, 1]].forEach(function (fe) {
var ge = fe[0], he = fe[1];
if (Fd.marcaCota === "ponto") { _d += '<circle cx="' + ka(ge[0]) + '" cy="' + ka(ge[1]) + '" r="' + ka(0.7 * Kd) + '" class="d2-cota-pt"' + Yd + "/>"; return; }
if (Fd.marcaCota === "seta") {
var ie = 2.6 * Kd, je = 0.9 * Kd, ke = Md * he, le = Nd * he;
var me = [ge[0] - ke * ie - le * je, ge[1] - le * ie + ke * je], ne = [ge[0] - ke * ie + le * je, ge[1] - le * ie - ke * je];
_d += '<path d="M' + ka(ge[0]) + " " + ka(ge[1]) + "L" + ka(me[0]) + " " + ka(me[1]) + "L" + ka(ne[0]) + " " + ka(ne[1]) + 'Z" class="d2-cota-pt"' + Yd + "/>"; return;
}
_d += Zd(ge[0] - (Md + Od) * Sd * 0.5, ge[1] - (Nd + Pd) * Sd * 0.5, ge[0] + (Md + Od) * Sd * 0.5, ge[1] + (Nd + Pd) * Sd * 0.5, Gd.marca);
});
var $d = Math.atan2(Nd, Md) * 180 / Math.PI; if ($d >= 89) $d -= 180; else if ($d < -91) $d += 180;
var ae = $d * Math.PI / 180, be = Math.sin(ae), ce = -Math.cos(ae);
var de = (Vd[0] + Wd[0]) / 2 + be * 0.8 * Kd, ee = (Vd[1] + Wd[1]) / 2 + ce * 0.8 * Kd;
_d += ra(de, ee, Ld, ja(_(Ed.valor != null ? Ed.valor : Jd, Fd)), "d2-cota-tx", "middle", ka($d), Yd);
return '<g class="d2-cota d2-cota-modelo"' + (Ed.id != null ? ' data-cm="' + ja(String(Ed.id)) + '"' : "") + ">" + _d + "</g>";
}
function ua(Ed, Fd, Gd, Hd) {
Hd = Hd || {}; var Id = "";
function Jd(Ld) { return ' data-mm="' + Ld + '" stroke-width="' + ka(Ld * L) + '" ' + ma; }
function Kd(Ld) { return ' style="fill:' + (Ld.f || "none") + ";stroke:" + (Ld.c && Ld.w ? Ld.c : "none") + '"'; }
Ed.forEach(function (Ld) {
var Md, Nd;
if (Ld.l) {
Md = Fd(Ld.l[0], Ld.l[1]); Nd = Fd(Ld.l[2], Ld.l[3]);
if (Ld.reto) { var Od = (Md[0] + Nd[0]) / 2, Pd = (Md[1] + Nd[1]) / 2, Qd = Math.abs(Ld.l[2] - Ld.l[0]) * Gd / 2; Md = [Od - Qd, Pd]; Nd = [Od + Qd, Pd]; }
Id += '<line x1="' + ka(Md[0]) + '" y1="' + ka(Md[1]) + '" x2="' + ka(Nd[0]) + '" y2="' + ka(Nd[1]) + '"' + Jd(Ld.w || 0.13) + (Ld.tr ? qa(Ld.tr, Gd) : "") + ' class="' + (Hd.l || "d2-vs-l") + '" style="stroke:' + Ld.c + '"/>'; }
else if (Ld.p) Id += '<path d="M' + Ld.p.map(function (Rd) { Md = Fd(Rd[0], Rd[1]); return ka(Md[0]) + " " + ka(Md[1]); }).join("L") + 'Z"' + (Ld.c && Ld.w ? Jd(Ld.w) : "") + ' class="' + (Hd.p || "d2-vs-p") + '"' + Kd(Ld) + "/>";
else if (Ld.o) { Md = Fd(Ld.o[0], Ld.o[1]); Id += '<circle cx="' + ka(Md[0]) + '" cy="' + ka(Md[1]) + '" r="' + ka(Ld.o[2] * Gd) + '"' + (Ld.c && Ld.w ? Jd(Ld.w) : "") + ' class="' + (Hd.o || "d2-vs-o") + '"' + Kd(Ld) + "/>"; }
else if (Ld.t != null && Ld.t !== "") {
Md = Fd(Ld.x, Ld.y);
Id += ra(Md[0], Md[1] + (Ld.meio ? Ld.h * 0.358 : Ld.acima ? -Ld.h * 0.22 : Ld.abaixo ? Ld.h * 0.93 : 0) * Gd, Ld.h * Gd, ja(Ld.t), (Hd.t || "d2-vs-t") + (Ld.b ? " d2-vs-b" : ""), Ld.an || "start", 0, (Ld.b ? ' font-weight="bold"' : "") + ' style="fill:' + Ld.c + (Ld.halo ? "" : ";stroke:none") + '"');
}
});
return Id;
}
function va(Ed, Fd, Gd, Hd) {
var Id = Math.abs(Ed[1] - Fd[1]) < 0.02, Jd = Id ? 0 : 1; if (!Id && Math.abs(Ed[0] - Fd[0]) > 0.02) return Ed;
var Kd = Ed[Jd] > Fd[Jd] ? 1 : -1, Ld = Ed.slice(), Md = null;
Gd.forEach(function (Nd) {
if (Nd.eixo !== (Id ? "v" : "h") || Ed[1 - Jd] < Nd.a || Ed[1 - Jd] > Nd.b || (Nd.linha - Fd[Jd]) * Kd <= 0) return;
if ((Ed[Jd] - Nd.linha) * Kd < -40 * Hd || (Ed[Jd] - Nd.linha) * Kd > 4 * Hd) return;
if (Md == null || (Nd.linha - Md) * Kd > 0) Md = Nd.linha;
});
if (Md != null) Ld[Jd] = Kd > 0 ? Math.max(Ed[Jd], Md + 5 * Hd) : Math.min(Ed[Jd], Md - 5 * Hd);
return Ld;
}
function wa(Ed, Fd, Gd, Hd) {
var Id = Fd.escala / 1000, Jd = 4 * Id, Kd = Ed.a, Ld = Ed.b;
if (Fd.grafico && Hd && Hd.length) { Kd = va(Kd, Ld, Hd, Id); Ld = va(Ld, Kd, Hd, Id); }
var Md = Ld[0] - Kd[0], Nd = Ld[1] - Kd[1], Od = Math.sqrt(Md * Md + Nd * Nd) || 1, Pd = Md / Od, Qd = Nd / Od;
var Rd = (Ed.olhar && Ed.olhar[0]) || -Qd, Sd = (Ed.olhar && Ed.olhar[1]) || Pd;
if (Q) {
var Td = S(), Ud = Q.secao, Vd = '<line x1="' + ka(Kd[0]) + '" y1="' + ka(Kd[1]) + '" x2="' + ka(Ld[0]) + '" y2="' + ka(Ld[1]) + '" data-mm="' + Ud.pena + '" stroke-width="' + ka(Ud.pena * L) + '" ' + ma + qa(Ud.traco, Id) + ' class="d2-eixo" style="stroke:' + Ud.cor + '"/>';
[[Kd, -1, "ini"], [Ld, 1, "fim"]].forEach(function (Xd) { Vd += ua(Td.secao(Q, Ed, Xd[2]), function (Yd, Zd) { return [Xd[0][0] + (Pd * Xd[1] * Yd + Rd * Zd) * Id, Xd[0][1] + (Qd * Xd[1] * Yd + Sd * Zd) * Id]; }, Id, { t: "d2-marca-tx", o: "d2-marca-circ", p: "d2-marca-seta", l: "d2-eixo" }); });
return '<g class="d2-marca" data-d2-corte="' + ja(Ed.id) + '">' + Vd + "</g>";
}
var Wd = '<line x1="' + ka(Kd[0]) + '" y1="' + ka(Kd[1]) + '" x2="' + ka(Ld[0]) + '" y2="' + ka(Ld[1]) + '" stroke-width="' + Gd.marca + '" ' + ma + qa([8, 1.5, 1, 1.5], Id) + ' class="d2-eixo"/>';
[Kd, Ld].forEach(function (Xd, Yd) {
var Zd = Xd[0] - (Yd ? -1 : 1) * Pd * Jd * 1.2, _d = Xd[1] - (Yd ? -1 : 1) * Qd * Jd * 1.2;
var $d = [Zd + Rd * Jd * 1.9, _d + Sd * Jd * 1.9], ae = [Zd + Pd * Jd * 0.9, _d + Qd * Jd * 0.9], be = [Zd - Pd * Jd * 0.9, _d - Qd * Jd * 0.9];
Wd += '<path d="M' + ka(ae[0]) + " " + ka(ae[1]) + "L" + ka($d[0]) + " " + ka($d[1]) + "L" + ka(be[0]) + " " + ka(be[1]) + 'Z" class="d2-marca-seta"/>';
Wd += '<circle cx="' + ka(Zd) + '" cy="' + ka(_d) + '" r="' + ka(Jd) + '" stroke-width="' + Gd.marca + '" ' + ma + ' class="d2-marca-circ"/>';
Wd += ra(Zd, _d + Y(Fd, 1.1, 3.2) * Id, X(Fd, 3.2) * Id, ja(Ed.letra), "d2-marca-tx", "middle");
});
return '<g class="d2-marca" data-d2-corte="' + ja(Ed.id) + '">' + Wd + "</g>";
}
function xa(Ed, Fd, Gd) {
var Hd = Fd.escala / 1000, Id = 6 * Hd, Jd = "#c00000", Kd = "";
Ed.forEach(function (Ld) {
var Md = Ld.centro.x, Nd = Ld.centro.z, Od = Ld.sentido.x, Pd = Ld.sentido.z;
var Qd = Md - Od * Id, Rd = Nd - Pd * Id, Sd = Md + Od * Id, Td = Nd + Pd * Id, Ud = 2.2 * Hd, Vd = 0.9 * Hd;
var Wd = Sd - Od * Ud, Xd = Td - Pd * Ud;
Kd += '<line x1="' + ka(Qd) + '" y1="' + ka(Rd) + '" x2="' + ka(Wd) + '" y2="' + ka(Xd) + '" stroke="' + Jd + '" stroke-width="' + Gd.marca + '" ' + ma + ' class="d2-caim-l"/>';
Kd += '<path d="M' + ka(Sd) + " " + ka(Td) + "L" + ka(Wd - Pd * Vd) + " " + ka(Xd + Od * Vd) + "L" + ka(Wd + Pd * Vd) + " " + ka(Xd - Od * Vd) + 'Z" fill="' + Jd + '" class="d2-caim-p"/>';
var Yd = ' fill="' + Jd + '" font-family="Arial,Helvetica,sans-serif" font-weight="bold" stroke="#ffffff" stroke-width="' + ka(0.7 * Hd) + '" paint-order="stroke"';
Kd += ra(Md, Math.min(Rd, Td) - 1.6 * Hd, X(Fd, 2.6) * Hd, ja(Ld.texto), "d2-caim-tx", "middle", 0, Yd);
if (Ld.rotulo) Kd += ra(Md, Math.max(Rd, Td) + (Fd.letraMin ? 2 + Fd.letraMin * 0.716 : 3.4) * Hd, X(Fd, 2) * Hd, ja(Ld.rotulo), "d2-caim-tx", "middle", 0, Yd);
});
return '<g class="d2-caimentos">' + Kd + "</g>";
}
function ya(Ed) { return { dx: Ed && isFinite(Ed.dx) ? +Ed.dx : 0, dz: Ed && isFinite(Ed.dz) ? +Ed.dz : 0 }; }
function za(Ed, Fd, Gd, Hd, Id, Jd, Kd) {
var Ld = Gd - Ed, Md = Hd - Fd, Nd = Math.sqrt(Ld * Ld + Md * Md);
if (Nd < Id * 2.5) return "";
return '<line x1="' + ka(Ed) + '" y1="' + ka(Fd) + '" x2="' + ka(Gd - Ld / Nd * Id) + '" y2="' + ka(Hd - Md / Nd * Id) + '" stroke="#000000" stroke-width="' + Jd.cota + '" ' + ma + ' class="d2-rotulo-chamada"/>';
}
function Aa(Ed) { return X(Ed, 2.4) / 2.4; }
function Ba(Ed, Fd, Gd) { return Math.max(2.6, String(Ed || "").length * 0.72 + 0.4) * Fd * (Gd || 1); }
function Ca(Ed, Fd, Gd, Hd, Id) {
var Jd = (Ed.normal ? Ed.normal.x : 0) * Fd, Kd = (Ed.normal ? Ed.normal.z : 1) * Fd, Ld = Aa(Id), Md = 2.6 * Gd * Ld, Nd = X(Id, 2.2) * Gd, Od = Ba(Ed.marca, Gd, Ld), Pd = (Ed.esp || 0.15) / 2 + (Id && Id.letraMin ? 2.6 * Ld + 1 : 3.6) * Gd + Math.abs(Jd) * (Od - Md);
var Qd = Ed.centro.x + Jd * Pd - Kd * Fd * (Hd || 0), Rd = Ed.centro.z + Kd * Pd + Jd * Fd * (Hd || 0);
var Sd = String(Ed.texto || "").length, Td = Kd < -0.3 ? Rd - Md - 0.9 * Gd : Rd + Md + Nd + 0.4 * Gd, Ud = Sd * 0.56 * Nd, Vd = 0.35 * Gd,
Wd = Qd + (Math.abs(Kd) <= 0.3 ? (Jd < 0 ? -1 : 1) * Math.max(0, Ud / 2 - (Pd - (Ed.esp || 0.15) / 2 - 1 * Gd)) : 0);
var Xd = [[Qd - Od - Vd, Rd - Md - Vd, Qd + Od + Vd, Rd + Md + Vd]];
if (Sd) Xd.push([Wd - Ud / 2 - Vd, Td - 0.74 * Nd - Vd, Wd + Ud / 2 + Vd, Td + 0.04 * Nd + Vd]);
return { cx: Qd, cy: Rd, tx: Wd, ty: Td, caixas: Xd, lado: Fd };
}
function Da(Ed, Fd) {
var Gd = Ed[2] - Ed[0], Hd = Ed[3] - Ed[1], Id = 0, Jd = 1, Kd = [-Gd, Gd, -Hd, Hd], Ld = [Ed[0] - Fd[0], Fd[2] - Ed[0], Ed[1] - Fd[1], Fd[3] - Ed[1]], Md, Nd;
for (Md = 0; Md < 4; Md++) {
if (Math.abs(Kd[Md]) < 1e-12) { if (Ld[Md] < 0) return false; continue; }
Nd = Ld[Md] / Kd[Md]; if (Kd[Md] < 0) { if (Nd > Jd) return false; if (Nd > Id) Id = Nd; } else { if (Nd < Id) return false; if (Nd < Jd) Jd = Nd; }
}
return true;
}
function Ea(Ed, Fd) {
var Gd = Ed[2] - Ed[0], Hd = Ed[3] - Ed[1], Id = 0, Jd = 1, Kd = [-Gd, Gd, -Hd, Hd], Ld = [Ed[0] - Fd[0], Fd[2] - Ed[0], Ed[1] - Fd[1], Fd[3] - Ed[1]], Md, Nd;
for (Md = 0; Md < 4; Md++) {
if (Math.abs(Kd[Md]) < 1e-12) { if (Ld[Md] < 0) return 0; continue; }
Nd = Ld[Md] / Kd[Md]; if (Kd[Md] < 0) { if (Nd > Id) Id = Nd; } else if (Nd < Jd) Jd = Nd;
}
return Jd > Id ? (Jd - Id) * Math.sqrt(Gd * Gd + Hd * Hd) : 0;
}
function Fa(Ed) {
var Fd = [];
(Ed || []).forEach(function (Gd) {
if (!Gd) return;
(Gd.folhas || []).forEach(function (Hd) { for (var Id = 0; Id < Hd.length; Id++) { var Jd = Hd[Id], Kd = Hd[(Id + 1) % Hd.length]; Fd.push([Jd[0], Jd[1], Kd[0], Kd[1]]); } });
(Gd.linhas || []).forEach(function (Hd) { Fd.push([Hd[0], Hd[1], Hd[2], Hd[3]]); });
(Gd.arcos || []).forEach(function (Hd) {
if (!Hd || !Hd.c || !Hd.de || !Hd.ate || !(Hd.r > 0)) return;
var Id = Math.atan2(Hd.de[1] - Hd.c[1], Hd.de[0] - Hd.c[0]), Jd = Math.atan2(Hd.ate[1] - Hd.c[1], Hd.ate[0] - Hd.c[0]) - Id, Kd, Ld = Hd.de, Md;
while (Jd > Math.PI) Jd -= 2 * Math.PI; while (Jd < -Math.PI) Jd += 2 * Math.PI;
for (Kd = 1; Kd <= 10; Kd++) { Md = [Hd.c[0] + Hd.r * Math.cos(Id + Jd * Kd / 10), Hd.c[1] + Hd.r * Math.sin(Id + Jd * Kd / 10)]; Fd.push([Ld[0], Ld[1], Md[0], Md[1]]); Ld = Md; }
});
});
return Fd;
}
var Ga = [[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 2], [1, -2], [-1, 2], [-1, -2]];
function Ha(Ed) {
var Fd = {}, Gd = [], Hd = [];
function Id(Jd, Kd) {
var Ld = Math.floor(Jd[0] / Ed), Md = Math.floor(Jd[2] / Ed), Nd = Math.floor(Jd[1] / Ed), Od = Math.floor(Jd[3] / Ed), Pd, Qd;
if (!((Md - Ld + 1) * (Od - Nd + 1) <= 100)) return false;
for (Pd = Ld; Pd <= Md; Pd++) for (Qd = Nd; Qd <= Od; Qd++) if (Kd(Pd + ":" + Qd)) return true;
return true;
}
return {
por: function (Jd, Kd) { Gd.push(Kd); if (!Id(Jd, function (Ld) { (Fd[Ld] || (Fd[Ld] = [])).push(Kd); })) Hd.push(Kd); },
algum: function (Jd, Kd) {
var Ld = false; if (Hd.some(Kd)) return true;
return Id(Jd, function (Md) { Ld = Ld || !!(Fd[Md] && Fd[Md].some(Kd)); return Ld; }) ? Ld : Gd.some(Kd);
}
};
}
function Ia(Ed) { return [Math.min(Ed[0], Ed[2]), Math.min(Ed[1], Ed[3]), Math.max(Ed[0], Ed[2]), Math.max(Ed[1], Ed[3])]; }
function Ja(Ed) {
var Fd = Ha(1);
(Ed || []).forEach(function (Gd) { var Hd = Gd.pts || [], Id, Jd, Kd, Ld; for (Id = 0; Id < Hd.length; Id++) { Jd = Hd[Id]; Kd = Hd[(Id + 1) % Hd.length]; if (Id + 1 < Hd.length || Gd.fechado) { Ld = [Jd[0], Jd[1], Kd[0], Kd[1]]; Fd.por(Ia(Ld), Ld); } } });
return Fd;
}
function Ka(Ed, Fd, Gd, Hd, Id, Jd) {
var Kd = Math.max(1, 12 * Gd), Ld = Ha(Kd), Md = Ha(Kd), Nd = null;
Fa(Fd).forEach(function (Sd) { Ld.por(Ia(Sd), Sd); });
function Od(Sd) {
if (!Nd) Nd = Ja(Hd);
return !Sd.caixas.some(function (Td) { return Nd.algum(Td, function (Ud) { return Da(Ud, Td); }); });
}
function Pd(Sd) {
return !Sd.caixas.some(function (Td) {
return Ld.algum(Td, function (Ud) { return Da(Ud, Td); }) || Md.algum(Td, function (Ud) { return Td[0] < Ud[2] && Ud[0] < Td[2] && Td[1] < Ud[3] && Ud[1] < Td[3]; });
});
}
var Qd = null;
function Rd(Sd) {
if (!Qd) { Qd = Ha(Kd); ((Jd && Jd.linhas) || []).forEach(function (Td, Ud) { var Vd = (Jd.linhasK || [])[Ud] || ""; if (Ob.test(Vd) || /^OST_(Mechanical|Plumbing)Equipment(\||$)/.test(Vd)) Qd.por(Ia(Td), Td); }); }
return Sd.caixas.some(function (Td) { return Qd.algum(Td, function (Ud) { return Da(Ud, Td); }); });
}
return Ed.map(function (Sd) {
var Td = Ca(Sd, 1, Gd, 0, Id), Ud, Vd, Wd = Aa(Id), Xd = Id && Id.grafico && !Sd.off ? (parseFloat(String(Sd.texto || "")) || 0) / 200 : 0, Yd;
if (Xd && Pd(Td) && Rd(Td)) for (Vd = 1; Vd < 40; Vd++) {
Yd = (Vd % 2 ? -1 : 1) * Math.ceil(Vd / 2) * 2 * Gd; if (Math.abs(Yd) > Xd) break;
Ud = Ca(Sd, 1, Gd, Yd, Id); if (Pd(Ud) && Od(Ud) && !Rd(Ud)) { Ud.caixas.forEach(function (Zd) { Md.por(Zd, Zd); }); return Ud; }
}
if (!(Sd.off && !Sd.off.b) && !Pd(Td)) {
Ud = Ca(Sd, -1, Gd, 0, Id);
if (Pd(Ud)) Td = Ud;
else for (Vd = 0; Vd < Ga.length; Vd++) { Ud = Ca(Sd, Ga[Vd][0], Gd, Ga[Vd][1] * 4.5 * Gd * Wd, Id); if (Pd(Ud) && Od(Ud)) { Td = Ud; break; } }
}
if (!Sd.off) Td.caixas.forEach(function (Zd) { Md.por(Zd, Zd); });
return Td;
});
}
function La(Ed, Fd) { return !!(Ed.tipo === "planta" && Ed.esquadrias && Ed.esquadrias.length && Fd.marcaEsquadrias !== false); }
function Ma(Ed, Fd, Gd, Hd) {
var Id = Fd.escala / 1000, Jd = Aa(Fd), Kd = 2.6 * Id * Jd, Ld = X(Fd, 2.2) * Id, Md = "#000000", Nd = "";
Ed.forEach(function (Od, Pd) {
var Qd = Hd[Pd], Rd = ya(Od.off), Sd = Qd.cx + Rd.dx, Td = Qd.cy + Rd.dz, Ud = "";
if (Rd.dx || Rd.dz) Ud += za(Od.centro.x, Od.centro.z, Sd, Td, Kd, Gd, Id);
var Vd = ' fill="' + Md + '" font-family="Arial,Helvetica,sans-serif" stroke="#ffffff" stroke-width="' + ka(0.7 * Id) + '" paint-order="stroke"';
var Wd = Ba(Od.marca, Id, Jd), Xd = ' fill="#ffffff" stroke="' + Md + '" stroke-width="' + Gd.marca + '" ' + ma + ' class="d2-esq-c"/>';
Ud += Wd > Kd + 1e-9 ? '<rect x="' + ka(Sd - Wd) + '" y="' + ka(Td - Kd) + '" width="' + ka(2 * Wd) + '" height="' + ka(2 * Kd) + '" rx="' + ka(Kd) + '"' + Xd : '<circle cx="' + ka(Sd) + '" cy="' + ka(Td) + '" r="' + ka(Kd) + '"' + Xd;
Ud += ra(Sd, Td + Y(Fd, 0.85, 2.4) * Id, X(Fd, 2.4) * Id, ja(Od.marca), "d2-esq-tx", "middle", 0, Vd + ' font-weight="bold"');
if (Od.texto) {
Ud += ra(Qd.tx + Rd.dx, Qd.ty + Rd.dz, Ld, ja(Od.texto), "d2-esq-tx", "middle", 0, Vd);
}
Nd += '<g class="d2-esq-g d2-rotulo' + (Fd.letraMin && Od.off ? " d2-parado" : "") + '" data-d2-rotulo="esq:' + ja(Od.id) + '"' + (Fd.letraMin ? ' data-d2-vao="' + ka(Od.centro.x) + " " + ka(Od.centro.z) + '"' : "") + ">" + Ud + "</g>";
});
return '<g class="d2-esquadrias">' + Nd + "</g>";
}
function Na(Ed, Fd, Gd, Hd) {
var Id = Gd.escala / 1000, Jd = 4 * Id, Kd = "", Ld = Ed.a, Md = Ed.b, Nd = [];
if (!Ld) { Ld = [Ed.x, Fd.y1 + 4 * Id]; Md = [Ed.x, Fd.y0 - 4 * Id]; }
var Od = Md[0] - Ld[0], Pd = Md[1] - Ld[1], Qd = Math.sqrt(Od * Od + Pd * Pd) || 1, Rd = Od / Qd, Sd = Pd / Qd;
if (Q) {
var Td = Q.eixo, Ud = S(), Vd = [], Wd = Td.r * Id;
if (Ed.a) Vd = [[Ld[0] - Rd * Wd, Ld[1] - Sd * Wd], [Md[0] + Rd * Wd, Md[1] + Sd * Wd]]; else { Ld = [Ed.x, Fd.y1 + (Td.onde === "alto" ? 4 : 24) * Id]; if (Td.onde !== "baixo") Vd.push([Md[0], Md[1] - Wd]); if (Td.onde !== "alto") Vd.push([Ld[0], Ld[1] + Wd]); }
Kd = '<line x1="' + ka(Ld[0]) + '" y1="' + ka(Ld[1]) + '" x2="' + ka(Md[0]) + '" y2="' + ka(Md[1]) + '" data-mm="' + Td.pena + '" stroke-width="' + ka(Td.pena * L) + '" ' + ma + qa(Td.traco, Id) + ' class="d2-eixo"/>';
Vd.forEach(function (Xd) { Kd += ua(Ud.eixo(Q, Ed.nome, 0, 0), function (Yd, Zd) { return [Xd[0] + Yd * Id, Xd[1] + Zd * Id]; }, Id, { t: "d2-marca-tx", o: "d2-marca-circ", p: "d2-vs-p" }); });
return '<g class="d2-eixo-g" data-d2-eixo="' + ja(Ed.id || Ed.nome) + '">' + Kd + "</g>";
}
Kd += '<line x1="' + ka(Ld[0]) + '" y1="' + ka(Ld[1]) + '" x2="' + ka(Md[0]) + '" y2="' + ka(Md[1]) + '" stroke-width="' + Hd.marca + '" ' + ma + qa([12.7, 3.175, 3.175, 3.175], Id) + ' class="d2-eixo"/>';
if (Ed.a) Nd = [[Ld[0] - Rd * Jd, Ld[1] - Sd * Jd], [Md[0] + Rd * Jd, Md[1] + Sd * Jd]]; else Nd = [[Md[0], Md[1] - Jd]];
Nd.forEach(function (Xd) {
Kd += '<circle cx="' + ka(Xd[0]) + '" cy="' + ka(Xd[1]) + '" r="' + ka(Jd) + '" stroke-width="' + Hd.marca + '" ' + ma + ' class="d2-marca-circ"/>';
Kd += ra(Xd[0], Xd[1] + Y(Gd, 1.1, 3.2) * Id, X(Gd, 3.2) * Id, ja(Ed.nome), "d2-marca-tx", "middle");
});
return '<g class="d2-eixo-g" data-d2-eixo="' + ja(Ed.id || Ed.nome) + '">' + Kd + "</g>";
}
function Oa(Ed) { return String(Ed.nome == null ? "" : Ed.nome) + "|" + ka(Ed.cota != null ? +Ed.cota : -Ed.y); }
function Pa(Ed, Fd) {
var Gd = {}, Hd = [], Id = {};
((Fd && Fd.niveisOcultos) || []).forEach(function (Jd) { Id[Jd] = 1; });
(Ed.niveis || []).forEach(function (Jd) {
if (!Jd || !isFinite(+Jd.y)) return;
var Kd = Oa(Jd); if (Gd[Kd]) return; Gd[Kd] = 1;
Hd.push({ chave: Kd, nome: Jd.nome, y: +Jd.y, cota: Jd.cota != null ? +Jd.cota : -Jd.y, oculto: !!Id[Kd] });
});
return Hd.sort(function (Jd, Kd) { return Jd.y - Kd.y; });
}
function Qa(Ed, Fd, Gd) {
var Hd = X(Gd, 2.5) * Fd, Id = Hd * 1.3, Jd = Ed.map(function (Od) { return Od.y - 1.6 * Fd; }), Kd = [], Ld = [];
for (var Md = 0; Md < Ed.length; Md++) Kd[Md] = Md ? Math.max(Jd[Md], Kd[Md - 1] + Id) : Jd[Md];
for (var Nd = 0; Nd < Ed.length; Nd++) Ld[Nd] = Math.abs(Kd[Nd] - Jd[Nd]) > 1e-9 || (Nd > 0 && Jd[Nd] - Jd[Nd - 1] < Id) || (Nd < Ed.length - 1 && Jd[Nd + 1] - Jd[Nd] < Id);
return Ed.map(function (Od, Pd) { return { by: Kd[Pd], desloc: Ld[Pd] }; });
}
function Ra(Ed, Fd, Gd, Hd, Id) {
var Jd = Gd.escala / 1000, Kd = Fd.x1 + 22 * Jd, Ld = "", Md = X(Gd, 2.5) * Jd, Nd = Id || { by: Ed.y - 1.6 * Jd, desloc: false };
Ld += '<line x1="' + ka(Fd.x0 - 3 * Jd) + '" y1="' + ka(Ed.y) + '" x2="' + ka(Kd + 12 * Jd) + '" y2="' + ka(Ed.y) + '" stroke-width="' + Hd.cota + '" ' + ma + qa([20, 5, 10, 5], Jd) + ' class="d2-nivel-l"/>';
var Od = 1.8 * Jd, Pd = ja(Ed.nome) + " " + ja($(Ed.cota != null ? Ed.cota : -Ed.y));
function Qd(Sd, Td) { return '<path d="M' + ka(Sd) + " " + ka(Td) + "L" + ka(Sd - Od) + " " + ka(Td - Od * 1.4) + "L" + ka(Sd + Od) + " " + ka(Td - Od * 1.4) + 'Z" class="d2-nivel-tri"/>'; }
if (Nd.desloc) {
var Rd = Kd + 14 * Jd + Od;
Ld += '<line x1="' + ka(Kd + 12 * Jd) + '" y1="' + ka(Ed.y) + '" x2="' + ka(Kd + 14 * Jd) + '" y2="' + ka(Nd.by - Od * 0.7) + '" stroke-width="' + Hd.cota + '" ' + ma + ' class="d2-nivel-l"/>';
Ld += Qd(Rd, Nd.by) + ra(Rd + Od + 0.8 * Jd, Nd.by, Md, Pd, "d2-nivel-tx");
} else Ld += Qd(Kd, Ed.y) + ra(Kd + 2.6 * Jd, Nd.by, Md, Pd, "d2-nivel-tx");
return '<g class="d2-nivel" data-d2-nivel="' + ja(Ed.chave || Oa(Ed)) + '">' + Ld + "</g>";
}
function Sa(Ed, Fd) {
var Gd = Ed.map(function (Ld) { return { c: Ld, n: 1 }; }), Hd, Id, Jd;
for (Hd = 1; Hd < Gd.length;) {
Id = Gd[Hd - 1]; Jd = Gd[Hd];
if (Jd.c - Id.c < Fd * (Id.n + Jd.n) / 2 - 1e-9) { Gd.splice(Hd - 1, 2, { c: (Id.c * Id.n + Jd.c * Jd.n) / (Id.n + Jd.n), n: Id.n + Jd.n }); Hd = Math.max(1, Hd - 1); } else Hd++;
}
var Kd = []; Gd.forEach(function (Ld) { for (var Md = 0; Md < Ld.n; Md++) Kd.push(Ld.c + (Md - (Ld.n - 1) / 2) * Fd); }); return Kd;
}
function Ta(Ed, Fd) { return Pa(Ed, Fd).filter(function (Gd) { return !Gd.oculto; }).map(function (Gd) { return { n: Gd, p: { nome: Gd.nome, cota: $(Gd.cota) } }; }); }
function Ua(Ed, Fd) { var Gd = S(), Hd = 0; if (Fd.niveis && !Ed.detalhe) Ta(Ed, Fd).forEach(function (Id) { Hd = Math.max(Hd, Gd.nivel(Q, Id.p, "dir").larg); }); return Hd; }
function Va(Ed, Fd, Gd) {
var Hd = Fd.escala / 1000, Id = S(), Jd = Q.nivel, Kd = Ta(Ed, Fd), Ld = Kd.map(function () { return ""; }), Md; if (!Kd.length) return "";
Md = Id.nivel(Q, Kd[0].p, "dir");
var Nd = Sa(Kd.map(function (Qd) { return Qd.n.y; }), (Md.alto + Md.baixo + 0.7) * Hd), Od = Jd.lados === 2 ? ["esq", "dir"] : ["dir"], Pd = ' data-mm="' + Jd.pena + '" stroke-width="' + ka(Jd.pena * L) + '" ' + ma;
Kd.forEach(function (Qd, Rd) {
Ld[Rd] += '<line x1="' + ka(Gd.esq) + '" y1="' + ka(Qd.n.y) + '" x2="' + ka(Gd.dir) + '" y2="' + ka(Qd.n.y) + '"' + Pd + qa(Jd.traco, Hd) + ' class="d2-nivel-l"/>';
Od.forEach(function (Sd) {
var Td = Sd === "esq" ? -1 : 1, Ud = Gd[Sd], Vd = Ud + Td * 4 * Hd;
Ld[Rd] += '<line x1="' + ka(Ud) + '" y1="' + ka(Qd.n.y) + '" x2="' + ka(Vd) + '" y2="' + ka(Nd[Rd]) + '"' + Pd + ' class="d2-nivel-l"/>' +
ua(Id.nivel(Q, Qd.p, Sd).pecas, function (Wd, Xd) { return [Vd + Wd * Hd, Nd[Rd] + Xd * Hd]; }, Hd, { t: "d2-nivel-tx", p: "d2-nivel-tri", o: "d2-nivel-tri", l: "d2-nivel-l" });
});
Ld[Rd] = '<g class="d2-nivel" data-d2-nivel="' + ja(Qd.n.chave) + '">' + Ld[Rd] + "</g>";
});
return Ld.join("");
}
function Wa(Ed, Fd, Gd) {
var Hd = Gd.escala / 1000, Id = S(), Jd = Q.secao, Kd = Fd.y0 - 9 * Hd, Ld = Fd.y1 + 3 * Hd;
return Ed.map(function (Md) {
var Nd = '<line x1="' + ka(Md.x) + '" y1="' + ka(Kd) + '" x2="' + ka(Md.x) + '" y2="' + ka(Ld) + '" data-mm="' + ka(Jd.pena * 0.7) + '" stroke-width="' + ka(Jd.pena * 0.7 * L) + '" ' + ma + qa(Jd.traco, Hd) + ' class="d2-eixo" style="stroke:' + Jd.cor + '"/>';
[[Kd, -1, "ini"], [Ld, 1, "fim"]].forEach(function (Od) { Nd += ua(Id.secao(Q, Md, Od[2]), function (Pd, Qd) { return [Md.x + Md.olha * Qd * Hd, Od[0] + Od[1] * Pd * Hd]; }, Hd, { t: "d2-marca-tx", o: "d2-marca-circ", p: "d2-marca-seta", l: "d2-eixo" }); });
return '<g class="d2-marca" data-d2-corte="' + ja(Md.id) + '">' + Nd + "</g>";
}).join("");
}
function Xa(Ed, Fd) {
var Gd = Fd.escala / 1000, Hd = S();
return '<g class="d2-ambientes">' + Ed.map(function (Id) {
var Jd = Hd.pisoNoCorte(Q, Id.nome, $(Id.cota)), Kd = 0; Jd.forEach(function (Ld) { if (Ld.t) Kd = Math.max(Kd, Hd.largura(Q, Ld.t, Ld.h)); });
if (Kd * Gd > Id.x1 - Id.x0 - 0.1) return "";
return ua(Jd, function (Ld, Md) { return [(Id.x0 + Id.x1) / 2 + Ld * Gd, Id.y + Md * Gd]; }, Gd, { t: "d2-amb-tx" });
}).join("") + "</g>";
}
function Ya(Ed, Fd, Gd, Hd) {
var Id = Gd.escala / 1000, Jd = Pa(Ed, Gd).filter(function (Md) { return !Md.oculto; }), Kd = Qa(Jd, Id, Gd), Ld = "";
Jd.forEach(function (Md, Nd) { Ld += Ra(Md, Fd, Gd, Hd, Kd[Nd]); });
return Ld;
}
function Za(Ed, Fd, Gd) {
var Hd = Q, Id = R, Jd = T(Fd);
if (!Jd) { Q = null; R = 1; try { return _a(Ed, Fd, Gd); } finally { Q = Hd; R = Id; } }
var Kd = S(), Ld = {}, Md; for (Md in Gd || {}) Ld[Md] = Gd[Md]; if (Ld.p6) Ld.p6 = Kd.vestirP6(Ld.p6, Jd);
Q = Jd; R = Jd.letra.estreita || 1;
try { var Nd = _a(Ed, Fd, Ld); Nd.svg = Kd.vestirSvg(Nd.svg, Jd).replace(/^<svg /, '<svg data-d2-visual="' + Jd.id + '" style="--d2-papel:' + Jd.papel + ";--d2-tinta:" + Jd.tinta + ";--d2-fraco:" + Jd.tinta + ";--d2-meiotom:" + Jd.meio + ";--d2-hach:" + Jd.tinta + ";--d2-divisa:" + Jd.tinta + ";--d2-acima:" + Jd.meio + ";--d2-t-piso:" + Jd.meio + '" '); return Nd; }
finally { Q = Hd; R = Id; }
}
function _a(Ed, Fd, Gd) {
var Hd = W(Fd), Id = b[Hd.pena], Jd = Hd.escala / 1000, Kd = O(Hd);
if (Q) { var Ld = ka(Q.cota.pena * L); Id = { rotulo: Id.rotulo, corte: Id.corte, vista: M, cota: Ld, marca: ka(Math.max(Q.cota.pena * 1.6, 0.18) * L) }; Ed = Zb(Ed, Hd); }
if (Kd.cota) {
Hd.corCotas = H; Hd.unidade = "cm"; Hd.casas = 0; Hd.textoCota = X(Hd, 1.8); Hd.marcaCota = "obliquo";
Id = { rotulo: Id.rotulo, corte: Id.corte, vista: Id.vista, cota: M, marca: M };
}
var Md = ca(Ed) || (Ed.area && Ed.area.x1 > Ed.area.x0 && Ed.area.y1 > Ed.area.y0 ? { x0: Ed.area.x0, y0: Ed.area.y0, x1: Ed.area.x1, y1: Ed.area.y1 } : null) || { x0: 0, y0: 0, x1: 1, y1: 1 };
var Nd = La(Ed, Hd) ? Ka(Ed.esquadrias, Ed.portas, Jd, Ed.cortes, Hd, Ed) : [];
var Od = ia(Ed, Hd, Nd);
if (Q && Ed.tipo === "corte" && Ed.chao && Ed.chao.segs && Ed.chao.segs.length) {
var Pd = Math.max.apply(null, Ed.chao.segs.map(function (rf) { return Math.max(rf[1], rf[3]); })) + (/^(pontos|cheio)$/.test(Q.chao.modelo) ? Q.chao.prof + 1.5 : 0) * Jd, Qd = Pd - Md.y1;
if (Qd > 0) { Od.forEach(function (rf) { if (rf.eixo === "h") { rf.base += Qd; rf.linha += Qd; } }); Md.y1 = Pd; }
}
Kb = Od.filter(function (rf) { return rf.casa; }).map(function (rf) { var sf = rf.linha < rf.base ? [rf.linha - 6 * Jd, rf.base] : [rf.base, rf.linha + 6 * Jd]; return rf.eixo === "h" ? [rf.a, sf[0], rf.b, sf[1]] : [sf[0], rf.a, sf[1], rf.b]; });
var Rd = 32 * Jd;
if (Nd.length) Od.forEach(function (rf) { Rd = Math.max(Rd, (rf.casa ? (rf.eixo === "h" ? Math.max(Md.y0 - rf.linha, rf.linha - Md.y1) : Math.max(Md.x0 - rf.linha, rf.linha - Md.x1)) : Math.abs(rf.linha - rf.base)) + 9 * Jd); });
var Sd = Md.x1; if (Ed.tipo === "planta") Od.forEach(function (rf) { if (rf.casa && rf.eixo === "v") Sd = Math.max(Sd, rf.linha); });
var Td = Hd.convencao === "reforma" ? E : (Hd.convencao === "construirDemolir" ? F : null);
var Ud = !!(Td && (Td.legenda === false || (Gd && Gd.semLegenda))), Vd = Td ? (Td.novo.hachura ? "url(#d2-hach-n)" : Td.novo.fill) : null;
var Wd = { x: Md.x0 - Rd, y: Md.y0 - Rd, w: Math.max((Md.x1 - Md.x0) + 2 * Rd + (Ed.tipo === "corte" && Hd.niveis && !Ed.detalhe ? 88 * Jd : 0), Td && !Ud ? 118 * Jd : 0), h: (Md.y1 - Md.y0) + 2 * Rd + (Hd.titulo ? 10 * Jd : 0) + (Td && !Ud ? 22 * Jd : 0) };
var Xd = null;
if (Q && Ed.tipo === "corte") {
var Yd = Ua(Ed, Hd), Zd = Md.x1 + 6 * Jd, _d = Md.x0 - 6 * Jd, $d = Md.y1; Od.forEach(function (rf) { if (rf.eixo === "v") { Zd = Math.max(Zd, rf.linha + 6 * Jd); _d = Math.min(_d, rf.linha - 6 * Jd); } else $d = Math.max($d, rf.linha + 4 * Jd); });
Xd = { dir: Zd, esq: Q.nivel.lados === 2 ? _d : Md.x0 - 3 * Jd };
var ae = Yd ? Zd + (6 + Yd) * Jd : Zd, be = Yd && Q.nivel.lados === 2 ? _d - (6 + Yd) * Jd : Md.x0 - 8 * Jd, ce = Md.y0 - (Q.secao.noCorte && Ed.cortesCruzados && Ed.cortesCruzados.length ? 22 : 12) * Jd, de = Math.max($d + 4 * Jd, Md.y1 + (Q.chao.modelo === "pontos" || Q.chao.modelo === "cheio" ? Q.chao.prof + 5 : 8) * Jd) + (Hd.titulo ? 14 * Jd : 0);
Wd = { x: be, y: ce, w: Math.max(ae - be, Td && !Ud ? 118 * Jd : 0), h: de - ce + (Td && !Ud ? 22 * Jd : 0) };
}
var ee = Ed.cad || [], fe = "", ge = "", he = null;
if (ee.length) {
var ie = { x0: Wd.x, y0: Wd.y, x1: Wd.x + Wd.w, y1: Wd.y + Wd.h };
ee.forEach(function (rf) {
if (rf.norte && Ed.tipo === "planta") { he = rf.norte; return; }
var sf = rf.seg || [];
for (var tf = 0; tf + 3 < sf.length; tf += 4) {
fe += "M" + ka(sf[tf]) + " " + ka(sf[tf + 1]) + "L" + ka(sf[tf + 2]) + " " + ka(sf[tf + 3]);
if (sf[tf] < ie.x0) ie.x0 = sf[tf]; if (sf[tf] > ie.x1) ie.x1 = sf[tf]; if (sf[tf + 2] < ie.x0) ie.x0 = sf[tf + 2]; if (sf[tf + 2] > ie.x1) ie.x1 = sf[tf + 2];
if (sf[tf + 1] < ie.y0) ie.y0 = sf[tf + 1]; if (sf[tf + 1] > ie.y1) ie.y1 = sf[tf + 1]; if (sf[tf + 3] < ie.y0) ie.y0 = sf[tf + 3]; if (sf[tf + 3] > ie.y1) ie.y1 = sf[tf + 3];
}
(rf.tx || []).forEach(function (uf) {
var vf = Hd.grafico && uf[3], wf = X(Hd, 2.2) * Jd; if (!vf) { ge += ra(uf[0], uf[1], wf, ja(uf[2]), "d2-cad-tx"); return; }
if (vf.canto) { var xf = Math.max(4 * Jd, 0.3 + 1.2 * Jd); ge += ra(uf[0] + vf.nx * xf, uf[1] + vf.ny * xf + (vf.ny > 0 ? wf * 0.72 : 0), wf, ja(uf[2]), "d2-cad-tx", vf.nx < 0 ? "end" : "start"); return; }
var yf = Math.atan2(vf.uy, vf.ux) * 180 / Math.PI; if (yf > 90.001) yf -= 180; if (yf <= -89.999) yf += 180;
var zf = yf * Math.PI / 180, Af = -Math.sin(zf), Bf = Math.cos(zf), Cf = vf.nx * Af + vf.ny * Bf > 0 ? 1.2 * Jd + wf * 0.72 : -1.2 * Jd;
ge += ra(uf[0] + Af * Cf, uf[1] + Bf * Cf, wf, ja(uf[2]), "d2-cad-tx", "middle", ka(yf));
});
});
Wd = { x: ie.x0, y: ie.y0, w: ie.x1 - ie.x0, h: ie.y1 - ie.y0 };
}
var je = Ed.eixos || [];
if (je.length) {
var ke = { x0: Wd.x, y0: Wd.y, x1: Wd.x + Wd.w, y1: Wd.y + Wd.h }, le = 9 * Jd;
je.forEach(function (rf) {
(rf.a ? [rf.a, rf.b] : [[rf.x, Md.y0 - 4 * Jd - 2 * le]].concat(Q && Q.eixo.onde !== "alto" ? [[rf.x, Md.y1 + 34 * Jd]] : [])).forEach(function (sf) {
if (sf[0] - le < ke.x0) ke.x0 = sf[0] - le; if (sf[0] + le > ke.x1) ke.x1 = sf[0] + le;
if (sf[1] - le < ke.y0) ke.y0 = sf[1] - le; if (sf[1] + le > ke.y1) ke.y1 = sf[1] + le;
});
});
Wd = { x: ke.x0, y: ke.y0, w: ke.x1 - ke.x0, h: ke.y1 - ke.y0 };
}
var me = (Ed.tipo === "planta" && Ed.ambientes) ? Ed.ambientes : null, ne = me && me.legenda && (me.legenda.itens || []).length ? me.legenda : null, oe = 0, pe = Md.y0;
var qe = 6 * Jd, re = Sd + 14 * Jd + qe, se = Md.y0 + 6 * Jd + qe;
if (he) {
pe = se + qe + 9 * Jd;
var te = { x1: Math.max(Wd.x + Wd.w, re + qe + 6 * Jd), y1: Math.max(Wd.y + Wd.h, pe) };
Wd = { x: Wd.x, y: Wd.y, w: te.x1 - Wd.x, h: te.y1 - Wd.y };
}
if (ne) {
oe = Sd + 14 * Jd;
var ue = Math.max(String(ne.titulo || "").length, ne.itens.reduce(function (rf, sf) { return Math.max(rf, String(sf.rotulo || "").length + 6); }, 0));
var ve = X(Hd, 2.6) * Jd * 0.62 * ue + 4 * Jd, we = 9 * Jd + ne.itens.length * 6 * Jd;
var xe = { x0: Wd.x, y0: Wd.y, x1: Math.max(Wd.x + Wd.w, oe + ve), y1: Math.max(Wd.y + Wd.h, pe + we) };
Wd = { x: xe.x0, y: xe.y0, w: xe.x1 - xe.x0, h: xe.y1 - xe.y0 };
}
var ye = (Ed.tipo === "planta" && !(Gd && Gd.semLegenda)) ? bd(Ed.acima) : [], ze = 0, Ae = 0;
if (ye.length) {
ze = ne ? oe : Sd + 14 * Jd; Ae = pe + (ne ? 9 * Jd + ne.itens.length * 6 * Jd + 6 * Jd : 0);
var Be = 10 * Jd + X(Hd, 2.4) * Jd * 0.62 * 27, Ce = 9 * Jd + ye.length * 6 * Jd;
var De = { x0: Wd.x, y0: Wd.y, x1: Math.max(Wd.x + Wd.w, ze + Be), y1: Math.max(Wd.y + Wd.h, Ae + Ce) };
Wd = { x: De.x0, y: De.y0, w: De.x1 - De.x0, h: De.y1 - De.y0 };
}
var Ee = Ed.anotP7 && a.BimAnotP7 ? a.BimAnotP7 : null, Fe = Ee ? Ee.caixa(Ed.anotP7, Hd) : null;
if (Fe) { var Ge = Math.min(Wd.x, Fe.x0), He = Math.min(Wd.y, Fe.y0); Wd = { x: Ge, y: He, w: Math.max(Wd.x + Wd.w, Fe.x1) - Ge, h: Math.max(Wd.y + Wd.h, Fe.y1) - He }; }
var Ie = Xd ? Wd.y + Wd.h - 7 * Jd : Md.y1 + Rd * 0.62 + 6 * Jd;
if (Hd.titulo && Gd && Gd.titulo && Fe && Ed.tipo === "corte" && Fe.y1 > Ie - 5 * Jd) { Ie = Fe.y1 + 7 * Jd; Wd = { x: Wd.x, y: Wd.y, w: Wd.w, h: Math.max(Wd.h, Ie + 8 * Jd - Wd.y) }; }
if (Ed.marcasP6 && Ed.marcasP6.length) Wd = Jc(Ed.marcasP6, Wd, Jd);
var Je = (!Td && Ed.tipo === "planta" && Ed.blocos) ? $a(Ed.blocos, Hd, Id, Ed.blocosX) : null;
var Ke = !Td && Ed.tipo === "planta" && Ed.telas && Ed.telas.length ? Ed.telas : null, Le = null;
if (Ke && !(Hd.titulo && Gd && Gd.titulo)) { Le = Wd.y + Wd.h + 3 * Jd; Wd = { x: Wd.x, y: Wd.y, w: Math.max(Wd.w, Md.x0 + (Hd.letraMin ? 8 + 27 * 0.72 * Hd.letraMin : 80) * Jd - Wd.x), h: Wd.h + 5 * Jd }; }
if (Je && Je.caixa) {
var Me = Je.caixa, Ne = Math.min(Wd.x, Me.x0 - 3 * Jd), Oe = Math.min(Wd.y, Me.y0 - 3 * Jd);
Wd = { x: Ne, y: Oe, w: Math.max(Wd.x + Wd.w, Me.x1 + 3 * Jd) - Ne, h: Math.max(Wd.y + Wd.h, Me.y1 + 3 * Jd) - Oe };
}
var Pe = !Td && Ed.tipo === "corte" && Ed.alvMontagem && Ed.alvMontagem.ok ? a.AlvCorte : null, Qe = Pe ? Pe.svg(Ed.alvMontagem, { k: Jd, px: L, ns: ma }) : null, Re = null;
if (Qe && !(Gd && Gd.semLegenda)) { Re = Pe.legenda(Ed.alvMontagem, { k: Jd, px: L, ns: ma, x: Md.x0, y: Wd.y + Wd.h + 1 * Jd, w: Md.x1 - Md.x0 }); Wd = { x: Wd.x, y: Wd.y, w: Math.max(Wd.w, Md.x0 + Re.w - Wd.x), h: Wd.h + Re.h + 3 * Jd }; }
var Se = [];
var Te = Gd && Gd.p6 ? Fc(Ed, Hd, Gd.p6, Qe ? Qe.frente : "") : null;
Se.push('<svg xmlns="http://www.w3.org/2000/svg" class="d2-svg" data-d2-tipo="' + ja(Ed.tipo) + '" viewBox="' + ka(Wd.x) + " " + ka(Wd.y) + " " + ka(Wd.w) + " " + ka(Wd.h) + '" preserveAspectRatio="xMidYMid meet"' + (Te ? ' data-d2-p6="1"' : "") + ">");
Se.push("<defs>" +
'<pattern id="d2-hach" patternUnits="userSpaceOnUse" width="' + ka(1.6 * Jd) + '" height="' + ka(1.6 * Jd) + '" patternTransform="rotate(45)">' +
'<line x1="0" y1="0" x2="0" y2="' + ka(1.6 * Jd) + '" stroke="#1a1a1a" stroke-width="' + ka(0.18 * Jd) + '"/></pattern>' +
(Kd.cam ? '<pattern id="d2-hach-ex" patternUnits="userSpaceOnUse" width="' + ka(1.6 * Jd) + '" height="' + ka(1.6 * Jd) + '" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="' + ka(1.6 * Jd) + '" stroke="' + K + '" stroke-width="' + ka(0.25 * Jd) + '"/></pattern>' : "") +
(Td && Td.pisoHachura ? '<pattern id="d2-hach-piso" patternUnits="userSpaceOnUse" width="' + ka(2 * Jd) + '" height="' + ka(2 * Jd) + '" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="' + ka(2 * Jd) + '" stroke="' + Td.pisoHachura + '" stroke-width="' + ka(0.25 * Jd) + '"/></pattern>' : "") +
(Td && Td.novo.hachura ? '<pattern id="d2-hach-n" patternUnits="userSpaceOnUse" width="' + ka(1.6 * Jd) + '" height="' + ka(1.6 * Jd) + '" patternTransform="rotate(45)"><rect width="' + ka(1.6 * Jd) + '" height="' + ka(1.6 * Jd) + '" fill="' + Td.novo.fill + '"/><line x1="0" y1="0" x2="0" y2="' + ka(1.6 * Jd) + '" stroke="' + Td.novo.hachura + '" stroke-width="' + ka(0.22 * Jd) + '"/></pattern>' : "") +
(Hd.preenchimento === "cruzada" || Hd.preenchimento === "concreto" || Hd.preenchimento === "tijolo" ? h(Hd.preenchimento, Jd) : "") +
t(Hd, Jd) +
(Q && Q.chao.modelo === "pontos" ? '<pattern id="d2-hach-vp" patternUnits="userSpaceOnUse" width="' + ka(1.3 * Jd) + '" height="' + ka(1.3 * Jd) + '"><circle cx="' + ka(0.33 * Jd) + '" cy="' + ka(0.33 * Jd) + '" r="' + ka(0.13 * Jd) + '" fill="' + Q.chao.cor + '"/><circle cx="' + ka(0.98 * Jd) + '" cy="' + ka(0.98 * Jd) + '" r="' + ka(0.13 * Jd) + '" fill="' + Q.chao.cor + '"/></pattern>' : "") +
(Te ? Te.defs : "") + "</defs>");
Se.push('<rect x="' + ka(Wd.x) + '" y="' + ka(Wd.y) + '" width="' + ka(Wd.w) + '" height="' + ka(Wd.h) + '" class="d2-papel"/>');
if (Q) { if (Ed.chao && Ed.tipo === "corte") Se.push(Xb(Ed.chao, Hd)); if (Ed.fundoImg) Se.push(Yb(Ed.fundoImg)); }
if (fe) Se.push('<g class="d2-cad"><path d="' + fe + '" class="d2-cad-l" stroke-width="' + ka(Id.vista * 0.8) + '" ' + ma + "/>" + ge + "</g>");
if (me) Se.push(Ib(me));
if (me && me.paginacao) Se.push(Wb(me.paginacao, Hd, Id));
if (Ed.tipo === "planta" && Ed.subj) Se.push(Cc(Ed.subj));
Mb = Lb = null;
var Ue = me ? Qb(me, Hd, Id, Ed, Nd) : "";
if (Ed.tipo === "planta" && Ed.acima && Ed.acima.length) Se.push(Bd(Ed.acima, Hd, Id, Ed.acimaRotulo, Gd && Gd.p6 ? Gd.p6 : null, xd(Ed.esquadrias, Nd), Ed.cortes));
if (Te) Se.push(Te.corpo); else {
var Ve = "", We = !!(Gd && Gd.porCategoria);
if (We) {
var Xe = {}, Ye = [];
(Ed.linhas || []).forEach(function (rf, sf) { var tf = (Ed.linhasK && Ed.linhasK[sf]) || "_"; if (!(tf in Xe)) { Xe[tf] = ""; Ye.push(tf); } Xe[tf] += "M" + ka(rf[0]) + " " + ka(rf[1]) + "L" + ka(rf[2]) + " " + ka(rf[3]); });
Ye.forEach(function (rf) { Se.push('<path d="' + Xe[rf] + '" class="d2-vista" data-cat="' + ja(rf) + '" stroke-width="' + Id.vista + '" ' + ma + "/>"); });
} else {
(Ed.linhas || []).forEach(function (rf) { Ve += "M" + ka(rf[0]) + " " + ka(rf[1]) + "L" + ka(rf[2]) + " " + ka(rf[3]); });
if (Ve) Se.push('<path d="' + Ve + '" class="d2-vista" stroke-width="' + Id.vista + '" ' + ma + "/>");
}
if (Qe && Qe.frente) Se.push(Qe.frente);
var Ze = v(Hd.preenchimento), _e = !Td && !Hd.corteForcado && !Kd.cam ? q(Hd, "alvenaria") : null; if (_e) Ze = s(_e);
var $e = "", af = "", bf = {}, cf = {}, df = "";
(Ed.cortes || []).forEach(function (rf) {
if (rf.fase) { var sf = bf[rf.fase] || (bf[rf.fase] = { f: "", a: "" }); if (rf.fechado) { if (rf.semContorno) sf.s = (sf.s || "") + la(rf.pts, true); else sf.f += la(rf.pts, true); } else sf.a += la(rf.pts, false); return; }
if (rf.fechado && rf.semContorno && !We) { df += la(rf.pts, true); return; }
if (rf.fechado) $e += la(rf.pts, true, rf.arcos); else af += la(rf.pts, false, rf.arcos);
if (We) { var tf = rf.k || "_"; var uf = cf[tf] || (cf[tf] = { f: "", a: "" }); if (rf.fechado && rf.semContorno) uf.s = (uf.s || "") + la(rf.pts, true); else if (rf.fechado) uf.f += la(rf.pts, true, rf.arcos); else uf.a += la(rf.pts, false, rf.arcos); }
});
var ef = Td ? ' style="stroke:' + Td.novo.cor + '"' : "";
if (We) {
Object.keys(cf).forEach(function (rf) {
var sf = cf[rf], tf = ' data-cat="' + ja(rf) + '"';
if (sf.s) Se.push('<path d="' + sf.s + '" fill="' + (Td ? Vd : Ze) + '" fill-rule="evenodd" class="d2-corte' + (Td ? " d2-corte-novo" : "") + '"' + tf + ' stroke-opacity="0"' + ef + ' stroke-width="' + Id.corte + '" ' + ma + "/>");
if (sf.f) Se.push('<path d="' + sf.f + '" fill="' + (Td ? Vd : Ze) + '" fill-rule="evenodd" class="d2-corte' + (Td ? " d2-corte-novo" : "") + '"' + tf + ef + ' stroke-width="' + Id.corte + '" ' + ma + "/>");
if (sf.a) Se.push('<path d="' + sf.a + '" fill="none" class="d2-corte' + (Td ? " d2-corte-novo" : "") + '"' + tf + ef + ' stroke-width="' + Id.corte + '" ' + ma + "/>");
});
} else {
if (df) Se.push('<path d="' + df + '" fill="' + (Td ? Vd : Ze) + '" fill-rule="evenodd" class="d2-corte' + (Td ? " d2-corte-novo" : "") + '" stroke-opacity="0"' + ef + ' stroke-width="' + Id.corte + '" ' + ma + "/>");
if ($e) Se.push('<path d="' + $e + '" fill="' + (Td ? Vd : Ze) + '" fill-rule="evenodd" class="d2-corte' + (Td ? " d2-corte-novo" : "") + '"' + ef + ' stroke-width="' + Id.corte + '" ' + ma + "/>");
if (af) Se.push('<path d="' + af + '" fill="none" class="d2-corte' + (Td ? " d2-corte-novo" : "") + '"' + ef + ' stroke-width="' + Id.corte + '" ' + ma + "/>");
}
}
if (Td && Te) {
var ff = "", gf = "", hf = "";
bf = {};
(Ed.cortes || []).forEach(function (rf) {
var sf = Gd.p6.estilos && rf.k ? Gd.p6.estilos[rf.k] : null; if (sf && (sf.visivel === false || sf.oculto)) return;
var tf = U.test(String(rf.t || rf.ifc || "IFCWALL"));
var uf = rf.fechado && rf.semContorno;
if (rf.fase) { var vf = bf[rf.fase] || (bf[rf.fase] = { f: "", a: "" }); if (uf) { if (tf) vf.s = (vf.s || "") + la(rf.pts, true); } else if (rf.fechado && tf) vf.f += la(rf.pts, true, rf.arcos); else vf.a += la(rf.pts, !!rf.fechado, rf.arcos); return; }
if (!tf) return; if (uf) hf += la(rf.pts, true); else if (rf.fechado) ff += la(rf.pts, true, rf.arcos); else gf += la(rf.pts, false, rf.arcos); });
if (hf) Se.push('<path d="' + hf + '" fill="' + Vd + '" fill-rule="evenodd" class="d2-corte d2-corte-novo" stroke-opacity="0" style="stroke:' + Td.novo.cor + '" stroke-width="' + Id.corte + '" ' + ma + "/>");
if (ff) Se.push('<path d="' + ff + '" fill="' + Vd + '" fill-rule="evenodd" class="d2-corte d2-corte-novo" style="stroke:' + Td.novo.cor + '" stroke-width="' + Id.corte + '" ' + ma + "/>");
if (gf) Se.push('<path d="' + gf + '" fill="none" class="d2-corte d2-corte-novo" style="stroke:' + Td.novo.cor + '" stroke-width="' + Id.corte + '" ' + ma + "/>");
}
Se.push(wb(bf, Ed.linhasFase, Id, Jd, Td));
if (Td && !Ud) Se.push(xb(Td, Wd, Jd, Id, Hd));
if (Ed.portas && Ed.portas.length) Se.push(Ab(Ed.portas, Hd, Id, Gd && Gd.p6 ? Gd.p6 : null));
if (Ed.tipo === "planta" && Ed.escadas && Ed.escadas.length) Se.push(Fb(Ed.escadas, Hd, Id, Gd && Gd.p6 ? Gd.p6 : null));
if (me && me.vazios && me.vazios.length) Se.push(Db(me.vazios, Hd, Id));
if (!Td && Ed.tipo === "planta" && Ed.wf && Ed.wf.length) Se.push((Ed.wfFundo ? '<g opacity="0.32">' : "") + tb(Ed.wf, Hd, Id, Gd && Gd.p6 && Gd.p6.nivelDetalhe ? Gd.p6.nivelDetalhe : "alto", Gd && Gd.p6 && Gd.p6.penas, Ed.cortes) + (Ed.wfFundo ? "</g>" : ""));
if (Je) Se.push(Je.svg);
if (Ke) Se.push(bb(Ke, Id) + (Le != null ? ab(Md.x0, Le, Jd, Id, Hd) : ""));
if (Qe && Qe.corte) Se.push(Qe.corte);
if (Re) Se.push(Re.svg);
if (Te && Te.cima) Se.push('<g class="d2-p6 d2-p6-cima">' + Te.cima + "</g>");
if (!Te && Ed.instImagens) Se.push(dc(Ed.instImagens, Ed.instClip));
if (Ed.inst) Se.push(fc(Ed.inst, Jd, Id, Hd));
if (Ed.eleRef && Ed.eleRef.itens && Ed.eleRef.itens.length) Se.push(gc(Ed.eleRef, Jd, Hd));
if (Ed.detalhe) Se.push(Dc(Ed.detalhe, Jd, Gd && Gd.p6 ? Gd.p6.penas : null));
if (Ee) Se.push(Ee.svg(Ed.anotP7, Hd, Id, "fundo"));
if (Ed.chao && Ed.tipo === "corte") Se.push(_b(Ed.chao, Hd, Id));
if (Ed.tipo === "corte" && Hd.niveis && !Ed.detalhe) { var jf = Xd ? Va(Ed, Hd, Xd) : Ya(Ed, Md, Hd, Id); if (jf) Se.push(jf); }
if (Q && Ed.tipo === "corte" && !Ed.detalhe) { if (Q.secao.noCorte && Ed.cortesCruzados && Ed.cortesCruzados.length) Se.push(Wa(Ed.cortesCruzados, Md, Hd)); if (Q.ambiente.noCorte && Ed.comodosCorte && Ed.comodosCorte.length) Se.push(Xa(Ed.comodosCorte, Hd)); }
if (Ed.tipo === "planta" && Hd.marcasCorte) (Ed.marcas || []).forEach(function (rf) { Se.push(wa(rf, Hd, Id, Od)); });
if (Ed.tipo === "planta" && Ed.caimentos && Ed.caimentos.length && Hd.caimentoTelha !== false) Se.push(xa(Ed.caimentos, Hd, Id));
if (Nd.length) Se.push(Ma(Ed.esquadrias, Hd, Id, Nd));
if (Ed.marcasP6 && Ed.marcasP6.length) Se.push(Ic(Ed.marcasP6, Hd, Id));
je.forEach(function (rf) { Se.push(Na(rf, Md, Hd, Id)); });
var kf = false; try { kf = !!(a.BimPrevia && typeof a.BimPrevia.hidro === "function" && !a.BimPrevia.hidro()); } catch (rf) { kf = false; }
var lf = kf ? null : {};
var mf = new Array(Od.length);
Od.map(function (rf, sf) { return { c: rf, i: sf }; }).sort(function (rf, sf) { return Math.abs(sf.c.b - sf.c.a) - Math.abs(rf.c.b - rf.c.a) || rf.i - sf.i; })
.forEach(function (rf) { mf[rf.i] = sa(rf.c, Hd, Id, lf); });
mf.forEach(function (rf) { Se.push(rf); });
if (Ed.tipo === "planta" && Hd.cotas) (Ed.cotasModelo || []).forEach(function (rf) { Se.push(ta(rf, Hd, Id)); });
if (me) Se.push(Ue);
if (me && Kd.etq && me.acab && me.acab.length) Se.push(Ub(me.acab, Hd, Id, Ed.cortes));
if (he) Se.push($b(he, re, se, qe, Jd, Id, Hd));
if (ne) Se.push(bc(ne, oe, pe, Jd, Id, Hd));
if (ye.length) Se.push(ac(ye, ze, Ae, Jd, Id, Hd));
if (Ee) Se.push(Ee.svg(Ed.anotP7, Hd, Id, "frente"));
if (Ed.tipo === "planta" && Ed.anotacao) {
var nf = a.BimAnot || (typeof require === "function" ? (function () { try { return require("./bimanot.js"); } catch (rf) { return null; } })() : null);
if (nf && nf.svgPlanta) Se.push(nf.svgPlanta(Ed.anotacao, Hd, Id));
}
if (Hd.titulo && Gd && Gd.titulo && Q) {
var pf = S().titulo(Q, Gd.titulo, "ESC 1:" + Hd.escala, (Md.x1 - Md.x0) / Jd);
Se.push('<g class="d2-titulo">' + ua(pf.pecas, function (rf, sf) { return [Md.x0 + rf * Jd, Ie + sf * Jd]; }, Jd, { t: "d2-tit-tx", l: "d2-tit-l" }) + (Ke ? ab(Md.x0 + 20 * Jd, Ie + 4.6 * Jd, Jd, Id, Hd) : "") + "</g>");
} else if (Hd.titulo && Gd && Gd.titulo) {
var qf = Ie;
Se.push('<g class="d2-titulo">' + ra(Md.x0, qf, X(Hd, 3.4) * Jd, ja(String(Gd.titulo).toUpperCase()), "d2-tit-tx") +
'<line x1="' + ka(Md.x0) + '" y1="' + ka(qf + 1.2 * Jd) + '" x2="' + ka(Md.x0 + Math.max(40 * Jd, (Md.x1 - Md.x0) * 0.4)) + '" y2="' + ka(qf + 1.2 * Jd) + '" stroke-width="' + Id.corte + '" ' + ma + ' class="d2-tit-l"/>' +
ra(Md.x0, qf + 4.6 * Jd, X(Hd, 2.4) * Jd, "ESC 1:" + Hd.escala, "d2-tit-esc") +
(Ke ? ab(Md.x0 + 20 * Jd, qf + 4.6 * Jd, Jd, Id, Hd) : "") + "</g>");
}
Se.push("</svg>");
return { svg: Se.join(""), caixa: Md, vb: Wd, cotas: Od, estilo: Hd };
}
function $a(Ed, Fd, Gd, Hd) {
var Id = a.AlvPlanta;
if (!Id && typeof require === "function") { try { Id = require("./alvplanta.js"); } catch (Md) {} }
if (!Id) return { svg: "", caixa: null };
var Jd = Fd.escala / 1000, Kd = Hd || {};
var Ld = Id.svgCorpo(Ed, Kd.graute, { k: Jd, fina: ka(Gd.vista * 0.6), pena: Gd.vista, ns: ma, cotas: Kd.cotas, legenda: Kd.legenda,
traco: function (Md) { return qa(Md, Jd); } });
return { svg: '<g class="d2-bloco-planta">' + Ld.svg + "</g>", caixa: Ld.caixa };
}
function ab(Ed, Fd, Gd, Hd, Id) {
return '<path class="d2-tela-leg" d="M' + ka(Ed) + " " + ka(Fd - 1.7 * Gd) + "h" + ka(6 * Gd) + "v" + ka(1.6 * Gd) + "h" + ka(-6 * Gd) + 'z" fill="#B0127B" fill-opacity="0.45" stroke="#B0127B" stroke-width="' + Hd.vista + '" ' + ma + "/>" +
ra(Ed + 7.5 * Gd, Fd, X(Id, 2.4) * Gd, "TELA DE AMARRAÇÃO NA JUNTA", "d2-tit-esc");
}
function bb(Ed, Fd) {
return '<g class="d2-telas" style="pointer-events:none">' + Ed.map(function (Gd) {
return '<path class="d2-tela" data-tela="' + ja(Gd.id) + '" d="M' + Gd.pts.map(function (Hd) { return ka(Hd[0]) + " " + ka(Hd[1]); }).join("L") + 'Z" fill="#B0127B" fill-opacity="0.45" stroke="#B0127B" stroke-width="' + Fd.vista + '" ' + ma + "/>";
}).join("") + "</g>";
}
function cb(Ed) {
function Fd(Hd) { return ka(Hd * Ed); }
var Gd = '#1a1a1a';
return '<defs>' +
'<pattern id="d2-wf-osb" patternUnits="userSpaceOnUse" width="' + Fd(2.6) + '" height="' + Fd(2.6) + '"><rect width="' + Fd(2.6) + '" height="' + Fd(2.6) + '" fill="#fff"/><path d="M' + Fd(0.2) + ' ' + Fd(0.6) + 'L' + Fd(1.4) + ' ' + Fd(0.2) + 'M' + Fd(1.5) + ' ' + Fd(1.9) + 'L' + Fd(2.5) + ' ' + Fd(1.1) + 'M' + Fd(0.3) + ' ' + Fd(2.4) + 'L' + Fd(1.0) + ' ' + Fd(1.6) + '" stroke="' + Gd + '" stroke-width="' + Fd(0.16) + '" fill="none"/></pattern>' +
'<pattern id="d2-wf-la" patternUnits="userSpaceOnUse" width="' + Fd(3) + '" height="' + Fd(2.4) + '"><rect width="' + Fd(3) + '" height="' + Fd(2.4) + '" fill="#fff"/><path d="M0 ' + Fd(1.2) + 'Q' + Fd(0.75) + ' ' + Fd(0.1) + ' ' + Fd(1.5) + ' ' + Fd(1.2) + 'T' + Fd(3) + ' ' + Fd(1.2) + '" stroke="' + Gd + '" stroke-width="' + Fd(0.14) + '" fill="none"/></pattern>' +
'<pattern id="d2-wf-gesso" patternUnits="userSpaceOnUse" width="' + Fd(1.4) + '" height="' + Fd(1.4) + '"><rect width="' + Fd(1.4) + '" height="' + Fd(1.4) + '" fill="#fff"/><circle cx="' + Fd(0.35) + '" cy="' + Fd(0.35) + '" r="' + Fd(0.13) + '" fill="' + Gd + '"/><circle cx="' + Fd(1.05) + '" cy="' + Fd(1.05) + '" r="' + Fd(0.13) + '" fill="' + Gd + '"/></pattern>' +
'<pattern id="d2-wf-cimenticia" patternUnits="userSpaceOnUse" width="' + Fd(1.1) + '" height="' + Fd(1.1) + '" patternTransform="rotate(45)"><rect width="' + Fd(1.1) + '" height="' + Fd(1.1) + '" fill="#fff"/><line x1="0" y1="0" x2="0" y2="' + Fd(1.1) + '" stroke="' + Gd + '" stroke-width="' + Fd(0.16) + '"/></pattern>' +
'<pattern id="d2-wf-ripa" patternUnits="userSpaceOnUse" width="' + Fd(1.6) + '" height="' + Fd(1.6) + '"><rect width="' + Fd(1.6) + '" height="' + Fd(1.6) + '" fill="#fff"/><line x1="' + Fd(0.4) + '" y1="0" x2="' + Fd(0.4) + '" y2="' + Fd(1.6) + '" stroke="' + Gd + '" stroke-width="' + Fd(0.14) + '"/></pattern>' +
'<pattern id="d2-wf-madeira" patternUnits="userSpaceOnUse" width="' + Fd(2.2) + '" height="' + Fd(2.2) + '" patternTransform="rotate(45)"><rect width="' + Fd(2.2) + '" height="' + Fd(2.2) + '" fill="#fff"/><line x1="0" y1="0" x2="0" y2="' + Fd(2.2) + '" stroke="' + Gd + '" stroke-width="' + Fd(0.16) + '"/><line x1="0" y1="' + Fd(1.1) + '" x2="' + Fd(2.2) + '" y2="' + Fd(1.1) + '" stroke="' + Gd + '" stroke-width="' + Fd(0.16) + '"/></pattern>' +
'<pattern id="d2-wf-alvenaria" patternUnits="userSpaceOnUse" width="' + Fd(1.5) + '" height="' + Fd(1.5) + '" patternTransform="rotate(45)"><rect width="' + Fd(1.5) + '" height="' + Fd(1.5) + '" fill="#fff"/><line x1="0" y1="0" x2="0" y2="' + Fd(1.5) + '" stroke="' + Gd + '" stroke-width="' + Fd(0.14) + '"/></pattern>' +
'<pattern id="d2-wf-bloco" patternUnits="userSpaceOnUse" width="' + Fd(2) + '" height="' + Fd(2) + '" patternTransform="rotate(45)"><rect width="' + Fd(2) + '" height="' + Fd(2) + '" fill="#fff"/><line x1="0" y1="0" x2="0" y2="' + Fd(2) + '" stroke="' + Gd + '" stroke-width="' + Fd(0.14) + '"/><circle cx="' + Fd(1) + '" cy="' + Fd(1) + '" r="' + Fd(0.12) + '" fill="' + Gd + '"/></pattern>' +
'<pattern id="d2-wf-concreto" patternUnits="userSpaceOnUse" width="' + Fd(3) + '" height="' + Fd(3) + '"><rect width="' + Fd(3) + '" height="' + Fd(3) + '" fill="#fff"/><circle cx="' + Fd(0.5) + '" cy="' + Fd(0.7) + '" r="' + Fd(0.12) + '" fill="' + Gd + '"/><circle cx="' + Fd(2.2) + '" cy="' + Fd(2.4) + '" r="' + Fd(0.1) + '" fill="' + Gd + '"/><path d="M' + Fd(1.6) + ' ' + Fd(0.4) + 'L' + Fd(2.3) + ' ' + Fd(1.1) + 'L' + Fd(1.4) + ' ' + Fd(1.2) + 'Z M' + Fd(0.4) + ' ' + Fd(1.9) + 'L' + Fd(1.0) + ' ' + Fd(2.6) + 'L' + Fd(0.2) + ' ' + Fd(2.7) + 'Z" stroke="' + Gd + '" stroke-width="' + Fd(0.1) + '" fill="none"/></pattern>' +
'<pattern id="d2-wf-argamassa" patternUnits="userSpaceOnUse" width="' + Fd(0.8) + '" height="' + Fd(0.8) + '"><rect width="' + Fd(0.8) + '" height="' + Fd(0.8) + '" fill="#fff"/><circle cx="' + Fd(0.2) + '" cy="' + Fd(0.2) + '" r="' + Fd(0.07) + '" fill="' + Gd + '"/><circle cx="' + Fd(0.6) + '" cy="' + Fd(0.6) + '" r="' + Fd(0.07) + '" fill="' + Gd + '"/></pattern>' +
'<pattern id="d2-wf-eps" patternUnits="userSpaceOnUse" width="' + Fd(2.4) + '" height="' + Fd(2.4) + '"><rect width="' + Fd(2.4) + '" height="' + Fd(2.4) + '" fill="#fff"/><circle cx="' + Fd(0.6) + '" cy="' + Fd(0.6) + '" r="' + Fd(0.1) + '" fill="' + Gd + '"/><circle cx="' + Fd(1.8) + '" cy="' + Fd(1.8) + '" r="' + Fd(0.1) + '" fill="' + Gd + '"/></pattern>' +
'<pattern id="d2-wf-celular" patternUnits="userSpaceOnUse" width="' + Fd(2) + '" height="' + Fd(2) + '"><rect width="' + Fd(2) + '" height="' + Fd(2) + '" fill="#fff"/><circle cx="' + Fd(0.6) + '" cy="' + Fd(0.6) + '" r="' + Fd(0.35) + '" stroke="' + Gd + '" stroke-width="' + Fd(0.1) + '" fill="none"/><circle cx="' + Fd(1.5) + '" cy="' + Fd(1.4) + '" r="' + Fd(0.25) + '" stroke="' + Gd + '" stroke-width="' + Fd(0.1) + '" fill="none"/></pattern>' +
'</defs>';
}
function db(Ed) {
var Fd = 1e-3, Gd = 4e-4, Hd = 2e-4, Id = {}, Jd = [], Kd = { ext: [], int: [] };
(Ed || []).forEach(function (Td) {
var Ud = Td.pts || [], Vd = Ud.length, Wd, Xd = 0; if (Vd > 1 && Math.abs(Ud[0][0] - Ud[Vd - 1][0]) < 1e-9 && Math.abs(Ud[0][1] - Ud[Vd - 1][1]) < 1e-9) Vd--; if (Vd < 3) return;
var Yd = [Infinity, Infinity, -Infinity, -Infinity];
for (Wd = 0; Wd < Vd; Wd++) { var Zd = Ud[Wd], _d = Ud[(Wd + 1) % Vd]; Xd += Zd[0] * _d[1] - _d[0] * Zd[1]; Yd[0] = Math.min(Yd[0], Zd[0]); Yd[1] = Math.min(Yd[1], Zd[1]); Yd[2] = Math.max(Yd[2], Zd[0]); Yd[3] = Math.max(Yd[3], Zd[1]); }
if (!(Math.abs(Xd) > 1e-9)) return; Jd.push({ P: Ud, n: Vd, bx: Yd, g: Td.g, A: Xd, it: Td });
});
var Ld = {}; Jd.forEach(function (Td) { if (Td.g != null) (Ld[Td.g] = Ld[Td.g] || []).push(Td); });
Jd.forEach(function (Td) {
var Ud = Td.P, Vd = Td.n, Wd = Td.A, Xd = Td.it, Yd, Zd = false, _d = Td.g != null ? Ld[Td.g] : null; if (Xd.soCorpo) return;
if (_d && _d.length > 1) {
var $d = Ud[1][0] - Ud[0][0], ae = Ud[1][1] - Ud[0][1], be = Math.sqrt($d * $d + ae * ae) || 1, ce = Wd > 0 ? 1e-3 : -1e-3, de = (Ud[0][0] + Ud[1][0]) / 2 - ae / be * ce, ee = (Ud[0][1] + Ud[1][1]) / 2 + $d / be * ce;
_d.forEach(function (qe) { if (qe !== Td && Pd(qe, de, ee)) Zd = !Zd; });
}
if (Zd) Wd = -Wd;
for (Yd = 0; Yd < Vd; Yd++) {
var fe = Ud[Yd], ge = Ud[(Yd + 1) % Vd], he = ge[0] - fe[0], ie = ge[1] - fe[1], je = Math.sqrt(he * he + ie * ie), ke = Wd > 0 ? 1 : -1; if (!(je > Hd)) continue;
he /= je; ie /= je; if (he < -1e-6 || (Math.abs(he) <= 1e-6 && ie < 0)) { he = -he; ie = -ie; ke = -ke; }
var le = Math.atan2(ie, he), me = Math.round(Math.PI / 2 / Fd), ne;
if (le < -Math.PI / 2 + Fd / 2) { he = -he; ie = -ie; ke = -ke; ne = me; } else ne = le > Math.PI / 2 - Fd / 2 ? me : Math.round(le / Fd);
var oe = fe[0] * he + fe[1] * ie, pe = ge[0] * he + ge[1] * ie;
(Id[ne] = Id[ne] || []).push({ o: he * fe[1] - ie * fe[0], t0: Math.min(oe, pe), t1: Math.max(oe, pe), s: ke, dx: he, dy: ie, h: String(Xd.camada || "") + "|" + String(Xd.hach || "") });
}
});
var Md = 2, Nd = {};
Jd.forEach(function (Td, Ud) { for (var Vd = Math.floor((Td.bx[0] - 1e-3) / Md); Vd <= Math.floor((Td.bx[2] + 1e-3) / Md); Vd++) for (var Wd = Math.floor((Td.bx[1] - 1e-3) / Md); Wd <= Math.floor((Td.bx[3] + 1e-3) / Md); Wd++) (Nd[Vd + "," + Wd] = Nd[Vd + "," + Wd] || []).push(Ud); });
function Od(Td, Ud, Vd, Wd) {
var Xd = Math.floor(Td / Md), Yd = Math.floor(Vd / Md), Zd = Math.floor(Ud / Md), _d = Math.floor(Wd / Md); if (Xd === Yd && Zd === _d) return Nd[Xd + "," + Zd] || [];
var $d = {}, ae = []; for (var be = Xd; be <= Yd; be++) for (var ce = Zd; ce <= _d; ce++) (Nd[be + "," + ce] || []).forEach(function (de) { if (!$d[de]) { $d[de] = 1; ae.push(de); } }); return ae;
}
function Pd(Td, Ud, Vd) {
var Wd = Td.bx, Xd = false; if (Ud < Wd[0] || Ud > Wd[2] || Vd < Wd[1] || Vd > Wd[3]) return false;
for (var Yd = 0, Zd = Td.n - 1; Yd < Td.n; Zd = Yd++) { var _d = Td.P[Yd], $d = Td.P[Zd]; if ((_d[1] > Vd) !== ($d[1] > Vd) && Ud < ($d[0] - _d[0]) * (Vd - _d[1]) / ($d[1] - _d[1]) + _d[0]) Xd = !Xd; }
return Xd;
}
function Qd(Td, Ud) {
var Vd = Od(Td, Ud, Td, Ud), Wd = null, Xd, Yd;
for (Xd = 0; Xd < Vd.length; Xd++) {
Yd = Jd[Vd[Xd]]; if (!Pd(Yd, Td, Ud)) continue; if (Yd.g == null) return true;
Wd = Wd || {}; Wd[Yd.g] = !Wd[Yd.g];
}
if (Wd) for (Xd in Wd) if (Wd[Xd]) return true;
return false;
}
function Rd(Td, Ud, Vd) {
var Wd = Td.g, Xd = function (ce) { return -Wd.dy * Td.o + Wd.dx * ce; }, Yd = function (ce) { return Wd.dx * Td.o + Wd.dy * ce; }, Zd = Math.min(Xd(Ud), Xd(Vd)) - 1e-3, _d = Math.max(Xd(Ud), Xd(Vd)) + 1e-3, $d = Math.min(Yd(Ud), Yd(Vd)) - 1e-3, ae = Math.max(Yd(Ud), Yd(Vd)) + 1e-3, be = [];
Od(Zd, $d, _d, ae).forEach(function (ce) {
var de = Jd[ce]; if (de.bx[0] > _d || de.bx[2] < Zd || de.bx[1] > ae || de.bx[3] < $d) return;
for (var ee = 0; ee < de.n; ee++) {
var fe = de.P[ee], ge = de.P[(ee + 1) % de.n], he = Wd.dx * fe[1] - Wd.dy * fe[0] - Td.o, ie = Wd.dx * ge[1] - Wd.dy * ge[0] - Td.o; if (!(he > 6e-4 && ie < -6e-4) && !(he < -6e-4 && ie > 6e-4)) continue;
var je = he / (he - ie), ke = (fe[0] + (ge[0] - fe[0]) * je) * Wd.dx + (fe[1] + (ge[1] - fe[1]) * je) * Wd.dy; if (ke > Ud + Hd && ke < Vd - Hd) be.push(ke);
}
});
return be;
}
function Sd(Td, Ud, Vd, Wd) { var Xd = Ud.g, Yd = -Xd.dy * Ud.o, Zd = Xd.dx * Ud.o; Td.push([Yd + Xd.dx * Vd, Zd + Xd.dy * Vd, Yd + Xd.dx * Wd, Zd + Xd.dy * Wd]); }
Object.keys(Id).forEach(function (Td) {
var Ud = Id[Td].sort(function (le, me) { return le.o - me.o; }), Vd = 0;
while (Vd < Ud.length) {
var Wd = Vd + 1; while (Wd < Ud.length && Ud[Wd].o - Ud[Wd - 1].o <= Gd) Wd++;
var Xd = Ud.slice(Vd, Wd), Yd = [], Zd = 0; Vd = Wd; Xd.forEach(function (le) { Yd.push(le.t0, le.t1); Zd += le.o; }); Zd /= Xd.length; Yd.sort(function (le, me) { return le - me; });
var _d = null, $d = { g: Xd[0], o: Zd }, ae = [];
for (var be = 0; be + 1 < Yd.length; be++) if (Yd[be + 1] - Yd[be] > Hd) ae = ae.concat(Rd($d, Yd[be], Yd[be + 1]));
if (ae.length) Yd = Yd.concat(ae).sort(function (le, me) { return le - me; });
for (be = 0; be + 1 < Yd.length; be++) {
var ce = Yd[be], de = Yd[be + 1]; if (de - ce < Hd) continue;
var ee = (ce + de) / 2, fe = null, ge = null; Xd.forEach(function (le) { if (le.t0 <= ee && le.t1 >= ee) { if (le.s > 0) fe = le; else ge = le; } });
var he = fe && ge ? (fe.h === ge.h ? null : "int") : (fe || ge ? "ext" : null);
if (he === "ext") { var ie = -$d.g.dy * Zd + $d.g.dx * ee, je = $d.g.dx * Zd + $d.g.dy * ee, ke = fe ? -6e-4 : 6e-4; if (Qd(ie - $d.g.dy * ke, je + $d.g.dx * ke)) he = null; }
if (_d && _d.tipo === he && ce - _d.t1 < Hd) { _d.t1 = de; continue; }
if (_d) Sd(Kd[_d.tipo], $d, _d.t0, _d.t1); _d = he ? { tipo: he, t0: ce, t1: de } : null;
}
if (_d) Sd(Kd[_d.tipo], $d, _d.t0, _d.t1);
}
});
return Kd;
}
var eb = 0.045, fb = 6000;
function gb(Ed) {
var Fd = Ed.length, Gd, Hd, Id, Jd, Kd, Ld, Md, Nd = true;
while (Nd && Fd >= 7) {
Nd = false;
for (Gd = 0; Gd < Fd && !Nd; Gd++) for (Id = 2; Id <= 5 && !Nd; Id++) {
Jd = Ed[Gd]; Kd = Ed[(Gd + Id) % Fd]; if (Math.abs(Jd[0] - Kd[0]) > ib || Math.abs(Jd[1] - Kd[1]) > ib) continue;
for (Ld = 0, Md = 0, Hd = 0; Hd <= Id; Hd++) { Jd = Ed[(Gd + Hd) % Fd]; Kd = Ed[(Gd + (Hd === Id ? 0 : Hd + 1)) % Fd]; Ld += Jd[0] * Kd[1] - Kd[0] * Jd[1]; Md += Math.abs(Kd[0] - Jd[0]) + Math.abs(Kd[1] - Jd[1]); }
Nd = Md >= 4 * ib && Math.abs(Ld) / Md <= ib / 2;
if (Nd) { var Od = Gd, Pd = Id, Qd = Fd; Ed = Ed.filter(function (Rd, Sd) { var Td = (Sd - Od + Qd) % Qd; return Td < 1 || Td > Pd; }); Fd = Ed.length; }
}
}
return Ed;
}
function hb(Ed, Fd, Gd) {
if (!Ed || !Ed.length || Ed.length > fb) return null;
function Hd(Md) {
var Nd = 1e-6; function Od(Pd, Qd) { return Math.abs(Md[Pd] - Qd) < Nd && Math.abs(Md[Pd + 2] - Qd) < Nd; }
return Od(0, Fd.x0) || Od(0, Fd.x1) || Od(1, Fd.y0) || Od(1, Fd.y1);
}
var Id = "", Jd = Ed.map(function (Md) {
var Nd = Md.arcos ? Md.pts || [] : gb(Md.pts || []), Od = Nd.length, Pd = 0, Qd = 0, Rd, Sd, Td; for (Rd = 0; Rd < Od; Rd++) { Sd = Nd[Rd]; Td = Nd[(Rd + 1) % Od]; Pd += Sd[0] * Td[1] - Td[0] * Sd[1]; Qd += Math.sqrt((Td[0] - Sd[0]) * (Td[0] - Sd[0]) + (Td[1] - Sd[1]) * (Td[1] - Sd[1])); }
if (Md.arcos) Id += la(Nd, true, Md.arcos);
return { pts: Nd, camada: Qd > 0 && Math.abs(Pd) / Qd <= eb ? "revest" : "corpo", hach: "", g: Md.u != null ? String(Md.u) : null, soCorpo: !!Md.arcos };
}), Kd = db(Jd);
if (Gd) Kd.ext = jb(Kd.ext);
if (Fd) { Kd.ext = Kd.ext.filter(function (Md) { return !Hd(Md); }); Kd.int = Kd.int.filter(function (Md) { return !Hd(Md); }); }
function Ld(Md) { return Md.map(function (Nd) { return "M" + ka(Nd[0]) + " " + ka(Nd[1]) + "L" + ka(Nd[2]) + " " + ka(Nd[3]); }).join(""); }
return { ext: Ld(Kd.ext) + Id, int: Ld(Kd.int), segs: Kd };
}
var ib = 0.004;
function jb(Ed) {
var Fd = {}, Gd = [];
Ed.forEach(function (Hd) {
var Id = Hd[2] - Hd[0], Jd = Hd[3] - Hd[1], Kd = Math.sqrt(Id * Id + Jd * Jd); if (Kd <= ib) return; Id /= Kd; Jd /= Kd; if (Id < -1e-3 || (Id <= 1e-3 && Jd < 0)) { Id = -Id; Jd = -Jd; }
var Ld = Math.round(Math.atan2(Jd, Id) / 2e-3), Md = Fd[Ld] || (Fd[Ld] = { dx: Id, dy: Jd, L: [] }), Nd = Hd[0] * Md.dx + Hd[1] * Md.dy, Od = Hd[2] * Md.dx + Hd[3] * Md.dy;
Md.L.push({ o: Md.dx * Hd[1] - Md.dy * Hd[0], a: Math.min(Nd, Od), b: Math.max(Nd, Od), l: Hd, tira: [] });
});
Object.keys(Fd).forEach(function (Hd) {
var Id = Fd[Hd], Jd = Id.L.sort(function (Kd, Ld) { return Kd.o - Ld.o; });
Jd.forEach(function (Kd, Ld) { for (var Md = Ld + 1; Md < Jd.length && Jd[Md].o - Kd.o <= ib; Md++) { var Nd = Math.max(Kd.a, Jd[Md].a), Od = Math.min(Kd.b, Jd[Md].b); if (Od - Nd > 1e-4) { Kd.tira.push([Nd, Od]); Jd[Md].tira.push([Nd, Od]); } } });
Jd.forEach(function (Kd) {
if (!Kd.tira.length) { Gd.push(Kd.l); return; }
var Ld = Kd.a; Kd.tira.sort(function (Md, Nd) { return Md[0] - Nd[0]; }).concat([[Kd.b, Kd.b]]).forEach(function (Md) {
if (Md[0] - Ld > ib) Gd.push([Ld * Id.dx - Kd.o * Id.dy, Ld * Id.dy + Kd.o * Id.dx, Md[0] * Id.dx - Kd.o * Id.dy, Md[0] * Id.dy + Kd.o * Id.dx]); Ld = Math.max(Ld, Md[1]);
});
});
});
return Gd;
}
var kb = 0.03;
function lb(Ed) {
var Fd = []; Ed.uniao.forEach(function (Jd) { (Jd.itens || []).forEach(function (Kd) { if (Kd.k === "camada" && Kd.hach !== "fino") Fd.push(Kd); }); }); if (!Fd.length) return;
var Gd = jb(db(Fd).ext).map(function (Jd) { var Kd = Jd[2] - Jd[0], Ld = Jd[3] - Jd[1], Md = Math.sqrt(Kd * Kd + Ld * Ld); return { l: Jd, ux: Kd / Md, uy: Ld / Md, c: Md }; }), Hd = [];
function Id(Jd, Kd) { return Ed.corpos.some(function (Ld) { var Md = Ld.pts, Nd = false, Od, Pd; for (Od = 0, Pd = Md.length - 1; Od < Md.length; Pd = Od++) if ((Md[Od][1] > Kd) !== (Md[Pd][1] > Kd) && Jd < (Md[Pd][0] - Md[Od][0]) * (Kd - Md[Od][1]) / (Md[Pd][1] - Md[Od][1]) + Md[Od][0]) Nd = !Nd; return Nd; }); }
Gd.forEach(function (Jd, Kd) {
if (Jd.c > 0.3) return;
Gd.forEach(function (Ld, Md) {
if (Kd === Md || (Ld.c <= 0.3 && Md < Kd)) return; if (Math.abs(Jd.ux * Ld.uy - Jd.uy * Ld.ux) > 1e-2) return;
var Nd = Ld.l[0] - Jd.l[0], Od = Ld.l[1] - Jd.l[1], Pd = Jd.ux * Od - Jd.uy * Nd; if (Math.abs(Pd) <= ib || Math.abs(Pd) > kb) return;
var Qd = Nd * Jd.ux + Od * Jd.uy, Rd = (Ld.l[2] - Jd.l[0]) * Jd.ux + (Ld.l[3] - Jd.l[1]) * Jd.uy, Sd = Math.max(0, Math.min(Qd, Rd)), Td = Math.min(Jd.c, Math.max(Qd, Rd)); if (Td - Sd < 0.02) return;
var Ud = -Jd.uy * Pd, Vd = Jd.ux * Pd, Wd = function (_d) { return Jd.l[0] + Jd.ux * _d; }, Xd = function (_d) { return Jd.l[1] + Jd.uy * _d; }, Yd = (Sd + Td) / 2, Zd = 0.004;
if (Id(Wd(Yd) + Ud / 2, Xd(Yd) + Vd / 2) || !Id(Wd(Sd - Zd) + Ud / 2, Xd(Sd - Zd) + Vd / 2) && !Id(Wd(Td + Zd) + Ud / 2, Xd(Td + Zd) + Vd / 2)) return;
if (!Id(Wd(Yd) - Ud * 0.2, Xd(Yd) - Vd * 0.2) || !Id(Wd(Yd) + Ud * 1.2, Xd(Yd) + Vd * 1.2)) return;
Hd.push([[Wd(Sd), Xd(Sd)], [Wd(Td), Xd(Td)], [Wd(Td) + Ud, Xd(Td) + Vd], [Wd(Sd) + Ud, Xd(Sd) + Vd]]);
});
});
Hd.forEach(function (Jd) { Ed.corpos.push({ id: "", mat: "alvenaria", pts: Jd }); Ed.uniao.push({ itens: [{ k: "camada", camada: "corpo", hach: "alvenaria", pts: Jd }] }); });
}
var mb = 0.5, nb = 0.18, ob = 4, pb = 1;
function qb(Ed) { return (Ed || []).reduce(function (Fd, Gd) { return Gd && Gd.dentes ? Fd.concat(Gd.dentes) : Fd; }, []); }
function rb(Ed, Fd) {
(Fd || []).forEach(function (Gd) {
var Hd = []; Ed.forEach(function (Id) {
var Jd = Id[2] - Id[0], Kd = Id[3] - Id[1], Ld = Math.sqrt(Jd * Jd + Kd * Kd); if (!(Ld > 1e-9)) { Hd.push(Id); return; } Jd /= Ld; Kd /= Ld;
function Md(Qd) { return (Qd[0] - Id[0]) * Jd + (Qd[1] - Id[1]) * Kd; } function Nd(Qd) { return Math.abs((Qd[0] - Id[0]) * Kd - (Qd[1] - Id[1]) * Jd); }
var Od = Math.max(0, Math.min(Md(Gd[0]), Md(Gd[1]))), Pd = Math.min(Ld, Math.max(Md(Gd[0]), Md(Gd[1]))); if (Nd(Gd[0]) > 0.022 || Nd(Gd[1]) > 0.022 || Pd - Od < 1e-4) { Hd.push(Id); return; }
if (Od > 1e-4) Hd.push([Id[0], Id[1], Id[0] + Jd * Od, Id[1] + Kd * Od]); if (Ld - Pd > 1e-4) Hd.push([Id[0] + Jd * Pd, Id[1] + Kd * Pd, Id[2], Id[3]]);
}); Ed = Hd;
});
return Ed;
}
function sb(Ed, Fd, Gd, Hd) {
var Id = [], Jd, Kd = "", Ld = Gd ? mc(Gd, ob, Fd) : mb, Md = Gd ? mc(Gd, pb, Fd) : nb; Ed.forEach(function (Pd) { (Pd.itens || []).forEach(function (Qd) { if (Qd.k === "camada" && Qd.hach !== "fino") Id.push(Qd); }); }); if (!Id.length) return "";
Jd = db(Id); if (i[Fd.parede]) Jd.ext = jb(Jd.ext); Jd.ext = rb(Jd.ext, Hd);
var Nd = Q ? Q.corte.contorno : "#000000"; if (Q && Q.inst && Gd) Ld = mc(Gd, Q.corte.pena, Fd);
function Od(Pd) { return Pd.map(function (Qd) { return "M" + ka(Qd[0]) + " " + ka(Qd[1]) + "L" + ka(Qd[2]) + " " + ka(Qd[3]); }).join(""); }
if (Jd.int.length) Kd += '<path d="' + Od(Jd.int) + '" fill="none" class="d2-wf-divisa" data-mm="' + Md + '" stroke="' + Nd + '" stroke-width="' + ka(Md * 96 / 25.4) + '" ' + ma + "/>";
if (Jd.ext.length) Kd += '<path d="' + Od(Jd.ext) + '" fill="none" class="d2-wf-contorno" data-mm="' + Ld + '" stroke="' + Nd + '" stroke-linecap="square" stroke-width="' + ka(Ld * 96 / 25.4) + '" ' + ma + "/>";
return Kd;
}
function tb(Ed, Fd, Gd, Hd, Id, Jd) {
if (!Ed || !Ed.length || Hd === "baixo") return "";
var Kd = Fd.escala / 1000, Ld = Hd !== "medio", Md = !!O(Fd).cam, Nd = '<g class="d2-wf' + (Md ? " d2-wf-cad" : "") + '" data-wf-nivel="' + (Ld ? "alto" : "medio") + '">' + cb(Kd);
var Od = { osb: 1, la: 1, gesso: 1, cimenticia: 1, ripa: 1, madeira: 1, alvenaria: 1, bloco: 1, concreto: 1, argamassa: 1, eps: 1, celular: 1 };
var Pd = u(Ed, Fd), Qd = Ed;
if (Pd) {
var Rd = {}; Pd.corpos.forEach(function (Td) { Rd[Td.mat] = (Rd[Td.mat] || "") + la(Td.pts, true); });
Object.keys(Rd).sort().forEach(function (Td) { Nd += '<path d="' + Rd[Td] + '" fill="' + s(q(Fd, Td)) + '" class="d2-wf-corpo" data-hach="' + Td + '" stroke="none"/>'; });
Ed = Pd.resto; Qd = Pd.uniao;
}
var Sd = { imper: "#222", aco: "#111", ceramica: "#8a8a8a", solido: "#e6e6e6", vazio: "#fff" };
Ed.forEach(function (Td) {
var Ud = '<g class="d2-wf-parede" data-wf="' + ja(Td.id) + '"' + (Td.camadas ? ' data-camadas="1"' : "") + '>';
(Td.itens || []).forEach(function (_d) {
if (_d.k === "camada") {
if (_d.hach === "fino") return;
var $d = Od[_d.hach] ? "url(#d2-wf-" + _d.hach + ")" : (Sd[_d.hach] || "#e6e6e6");
if (Md) {
var ae = _d.face === "nucleo";
Ud += '<path d="' + la(_d.pts, true) + '" fill="' + (ae && Td.existente ? "url(#d2-hach-ex)" : "#ffffff") + '" class="d2-wf-camada d2-wf-linha-camada" data-camada="' + ja(_d.camada) + '" data-hach="' + ja(_d.hach) + '" data-face="' + ja(_d.face || "") + '" data-mm="' + (ae ? "0.5" : "0.13") + '" stroke-width="' + ka(ae ? N : M) + '" ' + ma + ' style="stroke:#000000;fill:' + (ae && Td.existente ? "url(#d2-hach-ex)" : "#ffffff") + '"/>';
return;
}
Ud += '<path d="' + la(_d.pts, true) + '" fill="' + $d + '" class="d2-wf-camada" data-camada="' + ja(_d.camada) + '" data-hach="' + ja(_d.hach) + '" stroke="none"/>';
} else if (_d.k === "linha") {
var be = _d.hach === "vapor" ? qa([0.35, 0.7], Kd) : qa([1.4, 0.8], Kd);
Ud += '<path d="M' + ka(_d.a[0]) + " " + ka(_d.a[1]) + "L" + ka(_d.b[0]) + " " + ka(_d.b[1]) + '" fill="none" class="d2-wf-linha" data-camada="' + ja(_d.camada) + '" stroke="#1a1a1a" stroke-width="' + Gd.corte * 0.7 + '" ' + ma + be + "/>";
}
});
if (Ld) {
(Td.itens || []).forEach(function (_d) {
if (_d.k !== "montante") return;
if (_d.aco) { Ud += '<path d="' + la(_d.pts, true) + '" fill="#111" class="d2-wf-montante d2-aco" data-tipo="' + ja(_d.tipo) + '" stroke="#000" stroke-width="' + Gd.vista + '" ' + ma + "/>"; return; }
Ud += '<path d="' + la(_d.pts, true) + '" fill="url(#d2-wf-madeira)" class="d2-wf-montante" data-tipo="' + ja(_d.tipo) + '" stroke="#000" stroke-width="' + Gd.corte + '" ' + ma + "/>";
});
var Vd = 1.4 * Kd, Wd = Fd.letraMin ? Fd.textoCota * Kd : (Fd.textoCota || 2.5) * Kd * 0.9, Xd = (Td.metade || 0.06) + 6 * Kd, Yd = (Td.n || [0, 1])[0], Zd = (Td.n || [0, 1])[1];
(Td.cotas || []).forEach(function (_d) {
var $d = _d.b[0] - _d.a[0], ae = _d.b[1] - _d.a[1], be = Math.sqrt($d * $d + ae * ae); if (!(be > 1e-6)) return;
if (be < (Fd.letraMin ? 7 : 5.5) * Kd) return;
var ce = $d / be, de = ae / be, ee = [_d.a[0] + Yd * Xd, _d.a[1] + Zd * Xd], fe = [_d.b[0] + Yd * Xd, _d.b[1] + Zd * Xd];
function ge(ke, le, me, ne) { return '<line x1="' + ka(ke) + '" y1="' + ka(le) + '" x2="' + ka(me) + '" y2="' + ka(ne) + '" stroke="' + (Fd.corCotas || "#1a1a1a") + '" stroke-width="' + Gd.cota + '" ' + ma + "/>"; }
var he = Math.atan2(de, ce) * 180 / Math.PI; if (he >= 89) he -= 180; else if (he < -91) he += 180;
var ie = (ee[0] + fe[0]) / 2 + Yd * 0.9 * Kd, je = (ee[1] + fe[1]) / 2 + Zd * 0.9 * Kd;
Ud += '<g class="d2-wf-cota">' + ge(_d.a[0] + Yd * (Td.metade || 0.06) * 1.0, _d.a[1] + Zd * (Td.metade || 0.06) * 1.0, ee[0] + Yd * 1.2 * Kd, ee[1] + Zd * 1.2 * Kd) +
ge(_d.b[0] + Yd * (Td.metade || 0.06) * 1.0, _d.b[1] + Zd * (Td.metade || 0.06) * 1.0, fe[0] + Yd * 1.2 * Kd, fe[1] + Zd * 1.2 * Kd) +
ge(ee[0], ee[1], fe[0], fe[1]) + ge(ee[0] - (ce + Yd) * Vd * 0.5, ee[1] - (de + Zd) * Vd * 0.5, ee[0] + (ce + Yd) * Vd * 0.5, ee[1] + (de + Zd) * Vd * 0.5) +
ge(fe[0] - (ce + Yd) * Vd * 0.5, fe[1] - (de + Zd) * Vd * 0.5, fe[0] + (ce + Yd) * Vd * 0.5, fe[1] + (de + Zd) * Vd * 0.5) +
ra(ie, je, Wd, ja(_d.texto), "d2-cota-tx d2-wf-cota-tx", "middle", ka(he), Fd.corCotas ? ' style="fill:' + Fd.corCotas + '"' : "") + '</g>';
});
}
Nd += Ud + "</g>";
});
return Nd + (Md ? "" : sb(Qd, Fd, Id, qb(Jd))) + "</g>";
}
var ub = {
existente: { cor: "#8a8a8a", fill: "#e4e4e4", tr: "" },
demolido: { cor: "#3a3a3a", fill: "none", px: "6 4", mm: [1.5, 1] },
temporario: { cor: "#3a3a3a", fill: "none", px: "9 3 2 3", mm: [8, 1.5, 1, 1.5] }
};
function vb(Ed, Fd) {
if (Ed.tr != null) return Ed.tr;
return ' stroke-dasharray="' + Ed.px + '" data-traco="' + Ed.mm.map(function (Gd) { return ka(Gd * (Fd > 0 ? Fd : 0.05)); }).join(" ") + '"';
}
function wb(Ed, Fd, Gd, Hd, Id) {
var Jd = "";
function Kd(Ld) {
if (!Id) return ub[Ld] || ub.existente;
var Md = Id[Ld === "temporario" ? "demolido" : Ld] || Id.existente;
return Md.tracejado ? { cor: Md.cor, fill: Md.fill, px: "6 4", mm: Md.tracejado } : { cor: Md.cor, fill: Md.fill, tr: "" };
}
Object.keys(Fd || {}).forEach(function (Ld) {
var Md = Kd(Ld), Nd = "";
(Fd[Ld] || []).forEach(function (Od) { Nd += "M" + ka(Od[0]) + " " + ka(Od[1]) + "L" + ka(Od[2]) + " " + ka(Od[3]); });
if (Nd) Jd += '<path d="' + Nd + '" fill="none" class="d2-fase d2-fase-' + Ld + '" stroke="' + Md.cor + '"' + (Id ? ' style="stroke:' + Md.cor + '"' : "") + vb(Md, Hd) + ' stroke-width="' + Gd.vista + '" ' + ma + "/>";
});
Object.keys(Ed || {}).forEach(function (Ld) {
var Md = Kd(Ld), Nd = Ed[Ld], Od = Id ? ' style="stroke:' + Md.cor + '"' : "";
if (Nd.s && Md.fill !== "none") Jd += '<path d="' + Nd.s + '" fill="' + Md.fill + '" fill-rule="evenodd" class="d2-fase d2-fase-' + Ld + '" stroke="' + Md.cor + '" stroke-opacity="0"' + Od + ' stroke-width="' + Gd.corte + '" ' + ma + "/>";
if (Nd.f) Jd += '<path d="' + Nd.f + '" fill="' + Md.fill + '" fill-rule="evenodd" class="d2-fase d2-fase-' + Ld + '" stroke="' + Md.cor + '"' + Od + vb(Md, Hd) + ' stroke-width="' + Gd.corte + '" ' + ma + "/>";
if (Nd.a) Jd += '<path d="' + Nd.a + '" fill="none" class="d2-fase d2-fase-' + Ld + '" stroke="' + Md.cor + '"' + Od + vb(Md, Hd) + ' stroke-width="' + Gd.corte + '" ' + ma + "/>";
});
return Jd;
}
function xb(Ed, Fd, Gd, Hd, Id) {
var Jd = Fd.x + 4 * Gd, Kd = Fd.y + Fd.h - 19 * Gd, Ld = '<g class="d2-legenda-reforma" data-d2-conv="reforma">';
Ld += ra(Jd, Kd, X(Id, 2.6) * Gd, "LEGENDA", "d2-leg-tit");
[["novo", "A CONSTRUIR"], ["demolido", "A DEMOLIR"], ["existente", "EXISTENTE A MANTER"]].forEach(function (Md, Nd) {
var Od = Ed[Md[0]], Pd = Kd + 3 * Gd + Nd * 5.4 * Gd, Qd = 14 * Gd, Rd = 3.6 * Gd;
Ld += '<rect x="' + ka(Jd) + '" y="' + ka(Pd) + '" width="' + ka(Qd) + '" height="' + ka(Rd) + '" fill="' + (Md[0] === "novo" ? "url(#d2-hach-n)" : Od.fill) + '" stroke="' + Od.cor + '" style="stroke:' + Od.cor + '"' +
(Od.tracejado ? qa(Od.tracejado, Gd) : "") + ' stroke-width="' + Hd.vista + '" ' + ma + ' data-d2-conv-item="' + Md[0] + '"/>';
Ld += ra(Jd + Qd + 3 * Gd, Pd + Rd * 0.75, X(Id, 2.4) * Gd, ja(Md[1]), "d2-leg-tx");
});
return Ld + "</g>";
}
function yb(Ed) {
var Fd = [];
if (!Ed) return Fd;
(Ed.folhas || []).forEach(function (Gd) { (Gd || []).forEach(function (Hd) { Fd.push(Hd); }); });
(Ed.arcos || []).forEach(function (Gd) {
if (!Gd || !Gd.c || !Gd.de || !Gd.ate) return;
Fd.push(Gd.de, Gd.ate);
var Hd = (Gd.de[0] + Gd.ate[0]) / 2 - Gd.c[0], Id = (Gd.de[1] + Gd.ate[1]) / 2 - Gd.c[1], Jd = Math.sqrt(Hd * Hd + Id * Id) || 1;
Fd.push([Gd.c[0] + Hd / Jd * Gd.r, Gd.c[1] + Id / Jd * Gd.r]);
});
(Ed.linhas || []).forEach(function (Gd) { Fd.push([Gd[0], Gd[1]], [Gd[2], Gd[3]]); });
(Ed.detalhes || []).forEach(function (Gd) { (Gd || []).forEach(function (Hd) { Fd.push(Hd); }); });
return Fd;
}
function zb(Ed) {
if (!Ed || !(Ed.r > 0) || !Ed.c || !Ed.de || !Ed.ate) return "";
var Fd = (Ed.de[0] - Ed.c[0]) * (Ed.ate[1] - Ed.c[1]) - (Ed.de[1] - Ed.c[1]) * (Ed.ate[0] - Ed.c[0]);
return "M" + ka(Ed.de[0]) + " " + ka(Ed.de[1]) + "A" + ka(Ed.r) + " " + ka(Ed.r) + " 0 0 " + (Fd > 0 ? 1 : 0) + " " + ka(Ed.ate[0]) + " " + ka(Ed.ate[1]);
}
function Ab(Ed, Fd, Gd, Hd) {
var Id = {}, Jd = "";
Ed.forEach(function (Kd) {
if (!Kd) return;
var Ld = Hd ? (Kd.k || "_") : "_", Md = Id[Ld] || (Id[Ld] = { f: "", g: "", d: "" });
(Kd.folhas || []).forEach(function (Nd) { Md.f += la(Nd, true); });
(Kd.arcos || []).forEach(function (Nd) { Md.g += zb(Nd); });
(Kd.linhas || []).forEach(function (Nd) { Md.g += "M" + ka(Nd[0]) + " " + ka(Nd[1]) + "L" + ka(Nd[2]) + " " + ka(Nd[3]); });
(Kd.detalhes || []).forEach(function (Nd) { Md.d += la(Nd, true); });
});
Object.keys(Id).sort().forEach(function (Kd) {
var Ld = Id[Kd], Md = Gd.marca, Nd = Gd.vista, Od = "", Pd = "";
if (Hd) {
var Qd = Hd.estilos || {}, Rd = Qd[Kd] || Qd._ || { proj: 2, cor: "#000000" };
if (Rd.visivel === false) return;
var Sd = Math.max(1, Math.min(16, Math.round(+Rd.proj) || 2)), Td = mc(Hd.penas, Sd, Fd), Ud = mc(Hd.penas, Math.min(16, Sd + 1), Fd);
Nd = nc(Td, Hd.penas); Md = nc(Ud, Hd.penas);
Pd = ' data-cat="' + ja(Kd) + '" data-mm="' + Td + '" style="stroke:' + tc(Rd) + '"';
Od = ' data-cat="' + ja(Kd) + '" data-mm="' + Ud + '" style="stroke:' + tc(Rd) + '"';
}
if (Ld.f) Jd += '<path d="' + Ld.f + '" fill="none" class="d2-vista d2-porta-folha"' + Od + ' stroke-width="' + Md + '" ' + ma + "/>";
if (Ld.g) Jd += '<path d="' + Ld.g + '" fill="none" class="d2-vista d2-porta-giro"' + Pd + ' stroke-width="' + Nd + '" ' + ma + "/>";
if (Ld.d) Jd += '<path d="' + Ld.d + '" fill="none" class="d2-vista d2-porta-ferragem"' + Pd + ' stroke-width="' + Nd + '" ' + ma + "/>";
});
return Jd ? '<g class="d2-porta">' + Jd + "</g>" : "";
}
function Bb(Ed, Fd) {
var Gd = Fd.escala / 1000, Hd = X(Fd, 1.8), Id = Ed.numeros || [], Jd = Id.length ? Id[Id.length - 1].n : 0;
function Kd(Nd, Od) { var Pd = Math.abs(Nd.uy) > 0.7; return Od * Ed.p / Gd >= (Pd ? Hd * 0.72 + 0.5 : String(Nd.n).length * Hd * 0.56 + 0.6); }
var Ld = Id.every(function (Nd) { return Kd(Nd, 1); }), Md = Ld || Id.every(function (Nd) { return Kd(Nd, 2); });
return Id.filter(function (Nd) { return Md || Nd.n === 1 || Nd.n === Jd || Nd.n % 5 === 0; }).map(function (Nd) {
var Od = !Ld && Md && Nd.n % 2 === 0; return { n: Nd.n, x: Od ? Nd.x2 : Nd.x, y: Od ? Nd.y2 : Nd.y, h: Hd, quebra: Nd.quebra };
});
}
function Cb(Ed, Fd) {
if (!Ed.palavra) return null; var Gd = Fd.escala / 1000, Hd = Ed.palavra, Id = X(Fd, 2.2), Jd = Hd.t.length * Id * 0.64, Kd = Math.abs(Hd.uy) > Math.abs(Hd.ux), Ld = Kd ? Id * 0.36 + 1.6 : Jd / 2 + 1.6;
return { t: Hd.t, h: Id, L: Jd, x: Hd.x + Hd.ux * Ld * Gd, y: Hd.y + Hd.uy * Ld * Gd };
}
function Db(Ed, Fd, Gd) {
var Hd = typeof a.VazioPav !== "undefined" ? a.VazioPav : null, Id = Fd.escala / 1000, Jd = X(Fd, 2.2), Kd = ""; if (!Hd) return "";
Ed.forEach(function (Ld) {
var Md = Hd.tracado(Ld, (Jd * 1.6 + 1) * Id, (Jd * 0.5 + 0.6) * Id); if (!Md) return;
Kd += '<path d="' + Md.segs.map(function (Nd) { return "M" + ka(Nd[0]) + " " + ka(Nd[1]) + "L" + ka(Nd[2]) + " " + ka(Nd[3]); }).join("") + '" class="d2-amb-sep d2-pd-vazio" fill="none" data-mm="0.13" stroke-width="' + ka(Gd.vista) + '" ' + ma + qa([3, 1.5], Id) + "/>";
if (Md.cabe) Kd += ra(Md.x, Md.z + Jd * 0.358 * Id, Jd * Id, "VAZIO", "d2-amb-tx", "middle");
});
return Kd ? '<g class="d2-ambientes d2-pd-vazios" style="pointer-events:none">' + Kd + "</g>" : "";
}
function Eb(Ed, Fd) {
var Gd = Fd.escala / 1000, Hd = [];
(Ed || []).forEach(function (Id) {
Bb(Id, Fd).forEach(function (Kd) { var Ld = String(Kd.n).length * Kd.h * 0.28 * Gd + 0.3 * Gd, Md = Kd.h * 0.4 * Gd; Hd.push([Kd.x - Ld, Kd.y - Md, Kd.x + Ld, Kd.y + Md]); });
var Jd = Cb(Id, Fd); if (Jd) Hd.push([Jd.x - Jd.L / 2 * Gd, Jd.y - Jd.h * 0.45 * Gd, Jd.x + Jd.L / 2 * Gd, Jd.y + Jd.h * 0.45 * Gd]);
});
return Hd;
}
function Fb(Ed, Fd, Gd, Hd) {
var Id = Fd.escala / 1000, Jd = "";
(Ed || []).forEach(function (Kd) {
if (!Kd) return; var Ld = (Hd && Hd.estilos) || {}, Md = Hd ? Ld[Kd.k] || Ld._ || null : null; if (Md && (Md.visivel === false || Md.oculto)) return;
var Nd = !!(Md && Md.meioTom), Od = Nd ? tc(Md) : "var(--d2-tinta,#000000)", Pd = 0.13, Qd = M, Rd = Md ? tc(Md) : Od, Sd, Td = "";
if (Hd && Hd.penas && Md) { Pd = mc(Hd.penas, Math.max(1, Math.min(16, Math.round(+Md.proj) || 1)), Fd); Qd = nc(Pd, Hd.penas); }
Sd = function (ce, de, ee, fe) { return '" fill="none" class="d2-vista ' + ce + '" data-cat="' + ja(Kd.k || "_") + '" data-mm="' + fe + '" stroke-width="' + ka(ee) + '" ' + ma; };
function Ud(ce) { return (ce || []).map(function (de) { return "M" + ka(de[0]) + " " + ka(de[1]) + "L" + ka(de[2]) + " " + ka(de[3]); }).join(""); }
if (Kd.trac && Kd.trac.length) Td += '<path d="' + Ud(Kd.trac) + Sd("d2-esc-acima", Rd, Qd, Pd) + qa([1.6, 1.1], Id) + ' style="stroke:' + Rd + '"/>';
if (Kd.corte && Kd.corte.length) Td += '<path d="' + Ud(Kd.corte) + Sd("d2-esc-quebra", Od, M * 1.4, 0.18) + ' style="stroke:' + Od + '"/>';
if (Kd.eixo && Kd.eixo.length) Td += '<path d="' + Ud(Kd.eixo) + Sd("d2-esc-eixo", Od, M, 0.13) + ' style="stroke:' + Od + '"/>';
if (Kd.inicio) { var Vd = ka(0.8 * Id), Wd = Kd.inicio[0], Xd = ka(Kd.inicio[1]), Yd = "A" + Vd + " " + Vd + " 0 1 0 "; Td += '<path d="M' + ka(Wd - 0.8 * Id) + " " + Xd + Yd + ka(Wd + 0.8 * Id) + " " + Xd + Yd + ka(Wd - 0.8 * Id) + " " + Xd + 'Z' + Sd("d2-esc-inicio", Od, M * 1.4, 0.18) + ' style="stroke:' + Od + ';fill:var(--d2-papel,#ffffff)"/>'; }
if (Kd.seta) { var Zd = Kd.seta[0], _d = Kd.seta[1], $d = Kd.seta[2], ae = Kd.seta[3]; Td += '<path d="M' + ka(Zd) + " " + ka(_d) + "L" + ka(Zd - ($d * 2.8 + ae * 0.9) * Id) + " " + ka(_d - (ae * 2.8 - $d * 0.9) * Id) + "L" + ka(Zd - ($d * 2.8 - ae * 0.9) * Id) + " " + ka(_d - (ae * 2.8 + $d * 0.9) * Id) + 'Z" class="d2-esc-seta" data-cat="' + ja(Kd.k || "_") + '" style="fill:' + Od + ';stroke:none"/>'; }
Bb(Kd, Fd).forEach(function (ce) {
var de = String(ce.n).length * ce.h * 0.28 * Id + 0.35 * Id, ee = ce.h * 0.36 * Id + 0.35 * Id;
if (ce.quebra) Td += '<rect x="' + ka(ce.x - de) + '" y="' + ka(ce.y - ee) + '" width="' + ka(2 * de) + '" height="' + ka(2 * ee) + '" class="d2-esc-fundo" style="fill:var(--d2-papel,#ffffff);stroke:none"/>';
Td += ra(ce.x, ce.y + ce.h * 0.358 * Id, ce.h * Id, String(ce.n), "d2-esc-tx", "middle", 0, ' style="fill:' + Od + '"');
});
var be = Cb(Kd, Fd); if (be) Td += ra(be.x, be.y + be.h * 0.358 * Id, be.h * Id, ja(be.t), "d2-esc-tx d2-esc-sentido", "middle", 0, ' style="fill:' + Od + '"');
Jd += '<g class="d2-escada" data-d2-escada="' + ja(Kd.id) + '">' + Td + "</g>";
});
return Jd ? '<g class="d2-escadas" style="pointer-events:none">' + Jd + "</g>" : "";
}
function Gb(Ed) {
var Fd = cc(Ed.cor);
return 'fill="' + Fd + '"' + (/^--[\w-]+$/.test(String(Ed.token || "")) ? ' style="fill:var(' + Ed.token + "," + Fd + ')"' : "");
}
function Hb(Ed) { var Fd = la(Ed.pts, true); (Ed.furos || []).forEach(function (Gd) { Fd += la(Gd, true); }); return Fd; }
function Ib(Ed) {
var Fd = "";
(Ed.itens || []).forEach(function (Gd) {
if (Gd.hachura === "piso" && Gd.pts && Gd.pts.length >= 3) { Fd += '<path d="' + Hb(Gd) + '" fill="url(#d2-hach-piso)" fill-rule="evenodd" class="d2-amb-cor d2-piso-remover" data-d2-amb-cor="' + ja(Gd.id) + '"/>'; return; }
if (!Gd.cor || !Gd.pts || Gd.pts.length < 3) return;
Fd += '<path d="' + Hb(Gd) + '" ' + Gb(Gd) + ' fill-rule="evenodd" class="d2-amb-cor" data-d2-amb-cor="' + ja(Gd.id) + '"/>';
});
return Fd ? '<g class="d2-amb-cores">' + Fd + "</g>" : "";
}
var Jb = [], Kb = [], Lb = null, Mb = null;
function Nb(Ed, Fd, Gd, Hd, Id, Jd, Kd) {
Id = Id || 0.15; var Ld = Math.round(3.3 / Id), Md, Nd, Od, Pd, Qd = Ed && Ed.length > 2 ? Ed : null;
function Rd(Zd, _d) { var $d = false, ae, be; for (var ce = 0, de = Qd.length - 1; ce < Qd.length; de = ce++) { ae = Qd[ce]; be = Qd[de]; if ((ae[1] > _d) !== (be[1] > _d) && Zd < (be[0] - ae[0]) * (_d - ae[1]) / (be[1] - ae[1]) + ae[0]) $d = !$d; } return $d; }
function Sd(Zd) {
if (!Qd) return true; var _d = (Zd[0] + Zd[2]) / 2; if (!Rd(_d, (Zd[1] + Zd[3]) / 2)) return false; Zd = [Math.max(Zd[0], _d - Gd), Zd[1], Math.min(Zd[2], _d + Gd), Zd[3]];
for (var $d = 0; $d < Qd.length; $d++) { var ae = Qd[$d], be = Qd[($d + 1) % Qd.length]; if (Da([ae[0], ae[1], be[0], be[1]], Zd)) return false; }
return true;
}
function Td(Zd, _d) { return [Fd[0] + Zd, Fd[1] + _d, Fd[2] + Zd, Fd[3] + _d]; }
if (Kd && !Hd(Fd, 0) && Sd(Fd)) return [0, 0];
if (!Kd && !Hd(Fd, 0)) return null;
function Ud() {
var Zd = Qd.map(function (ke) { return ke[0]; }), _d = Qd.map(function (ke) { return ke[1]; }), $d = (Fd[0] + Fd[2]) / 2, ae = (Fd[1] + Fd[3]) / 2, be = null;
function ce(ke, le) {
var me = Td(ke, le), ne = 0.03 * Math.sqrt(ke * ke + le * le); if (be && ne >= be.v) return;
if (!Sd(me) || Hd(me, 3)) return; ne += Jd(me); if (!be || ne < be.v) be = { v: ne, d: [ke, le] };
}
var de, ee, fe = Math.max.apply(null, Zd), ge = Math.max.apply(null, _d), he, ie, je; ce(0, 0);
for (de = Math.min.apply(null, Zd) + 0.1; de < fe; de += 0.2) for (ee = Math.min.apply(null, _d) + 0.1; ee < ge; ee += 0.2) ce(de - $d, ee - ae);
if (be) { je = be.d; for (he = -2; he <= 2; he++) for (ie = -2; ie <= 2; ie++) ce(je[0] + he * 0.05, je[1] + ie * 0.05); }
return be && be.d;
}
for (var Vd = 0; Vd < (Kd ? 1 : 4); Vd++) for (Od = Vd ? 0 : 1; Od <= Ld; Od++) for (Pd = 0; Pd < 16; Pd++) {
if (Vd === 1 && Od === 0 && Pd === 0 && Jd && Qd) return Ud();
Nd = Pd % 2 ? (Pd + 1) / 2 : -Pd / 2; Md = -Math.PI / 2 + Nd * Math.PI / 8;
var Wd = Math.cos(Md) * Od * Id, Xd = Math.sin(Md) * Od * Id, Yd = Td(Wd, Xd);
if (!Hd(Yd, Vd) && Sd(Yd)) return [Wd, Xd];
}
return null;
}
var Ob = /^OST_(Furniture|FurnitureSystems|Casework|PlumbingFixtures|SpecialityEquipment|FoodServiceEquipment|Stairs|StairsRailing|StructuralColumns|Columns)(\||$)/, Pb = /^OST_GenericModel(\||$)/;
function Qb(Ed, Fd, Gd, Hd, Id) {
if (Q && Q.inst && Q.inst.disc === "eletrica" && Hd && Hd.eleRef && (Hd.eleRef.itens || []).some(function (ae) { return ae.camada === "ambientes" && ae.tipo === "texto"; })) return "";
var Jd = Fd.escala / 1000, Kd = "", Ld = "", Md = [], Nd = null, Od = null, Pd = null, Qd = null, Rd = null, Sd = null, Td = null, Ud = null, Vd = null;
function Wd(ae) {
var be = Ha(1), ce = Hd.linhas || [], de = Hd.linhasK || [], ee;
for (ee = 0; ee < ce.length; ee++) if (ae.test(de[ee] || "")) be.por(Ia(ce[ee]), ce[ee]);
return be;
}
function Xd() {
if (Pd) return; Pd = Wd(Ob);
(Hd.escadas || []).forEach(function (ae) { (ae ? [].concat(ae.eixo || [], ae.trac || [], ae.corte || []) : []).forEach(function (be) { Pd.por(Ia(be), be); }); });
}
function Yd(ae, be) {
if (!Nd) { Nd = xd(Hd.esquadrias, Id); Od = Ha(1); Fa(Hd.portas).forEach(function (fe) { Od.por(Ia(fe), fe); }); }
function ce(fe) { return ae[0] < fe[2] && fe[0] < ae[2] && ae[1] < fe[3] && fe[1] < ae[3]; }
function de(fe) { return Da(fe, ae); }
if (Nd.some(ce) || Md.some(ce) || Kb.some(ce)) return true;
if (!Ud) Ud = Eb(Hd.escadas, Fd);
if (Ud.some(ce)) return true;
if (be < 1 && Zd().some(de)) return true;
if (Fd.revit) {
if (!Rd) { var ee = a.BimAnotP7; Rd = ee && ee.ocupaCotas && Hd.anotP7 ? ee.ocupaCotas(Hd.anotP7, Fd) : { numeros: [], linhas: [] }; }
if (Rd.numeros.some(ce) || (be < 1 && Rd.linhas.some(de))) return true;
}
if (be > 2) return false;
if (Od.algum(ae, de)) return true;
if (be > 1) return false;
Xd();
if (Pd.algum(ae, de)) return true;
if (be > 0) return false;
if (!Qd) Qd = Wd(Pb);
return Qd.algum(ae, de);
}
function Zd() {
if (!Vd) Vd = (Hd.marcas || []).filter(function (ae) { return ae && ae.a && ae.b && ae.a.length > 1 && ae.b.length > 1; }).map(function (ae) { return [ae.a[0], ae.a[1], ae.b[0], ae.b[1]]; });
return Vd;
}
function _d(ae) {
var be = 0, ce = function (ie) { be += Ea(ie, ae); return false; };
Xd();
if (!Qd) Qd = Wd(Pb);
Pd.algum(ae, ce); Od.algum(ae, ce); if (Rd) Rd.linhas.forEach(ce); Zd().forEach(ce);
var de = be; be = 0; Qd.algum(ae, ce); be = de + be * 0.3;
var ee = (ae[0] + ae[2]) / 2, fe = (ae[1] + ae[3]) / 2, ge = 0.005, he = 1.3;
if ([[ee, fe - ge, ee + he, fe + ge], [ee - he, fe - ge, ee, fe + ge], [ee - ge, fe, ee + ge, fe + he], [ee - ge, fe - he, ee + ge, fe]].every(function (ie) { return Pd.algum(ie, function (je) { return Da(je, ie); }); }) || $d(ae)) be += 3;
return be;
}
function $d(ae) {
Xd();
function be(ke, le) { return Math.round(ke * 500) + "," + Math.round(le * 500); }
function ce(ke) { while (Sd[ke] !== ke) ke = Sd[ke] = Sd[Sd[ke]]; return ke; }
if (!Sd) {
Sd = {};
var de = {}, ee = function (ke, le) {
var me = be(ke, le); if (Sd[me]) return me; Sd[me] = me;
var ne = Math.round(ke / 0.03), oe = Math.round(le / 0.03), pe, qe, re; for (pe = -1; pe <= 1; pe++) for (qe = -1; qe <= 1; qe++) { re = de[(ne + pe) + ":" + (oe + qe)]; if (re) Sd[ce(me)] = ce(re); }
de[ne + ":" + oe] = me; return me;
};
(Hd.linhas || []).forEach(function (ke, le) { if (!Ob.test((Hd.linhasK || [])[le] || "")) return; var me = ee(ke[0], ke[1]), ne = ee(ke[2], ke[3]); Sd[ce(me)] = ce(ne); });
Td = {}; (Hd.linhas || []).forEach(function (ke, le) { if (!Ob.test((Hd.linhasK || [])[le] || "")) return; var me = ce(be(ke[0], ke[1])), ne = Td[me] || (Td[me] = [Infinity, Infinity, -Infinity, -Infinity]); ne[0] = Math.min(ne[0], ke[0], ke[2]); ne[1] = Math.min(ne[1], ke[1], ke[3]); ne[2] = Math.max(ne[2], ke[0], ke[2]); ne[3] = Math.max(ne[3], ke[1], ke[3]); });
}
var fe = (ae[0] + ae[2]) / 2, ge = (ae[1] + ae[3]) / 2, he = 0.005, ie = 3, je = null;
[[fe, ge - he, fe + ie, ge + he], [fe - ie, ge - he, fe, ge + he], [fe - he, ge, fe + he, ge + ie], [fe - he, ge - ie, fe + he, ge]].forEach(function (ke) {
var le = {}; Pd.algum(ke, function (me) { if (Da(me, ke)) { var ne = ce(be(me[0], me[1])); if (!je || je[ne]) le[ne] = 1; } return false; }); je = le;
});
return Object.keys(je).some(function (ke) { var le = Td[ke]; return !le || (le[2] - le[0]) * (le[3] - le[1]) <= 5; });
}
Jb = []; Mb = Hd ? Yd : null; Lb = Hd ? _d : null;
(Ed.separadores || []).forEach(function (ae) { Ld += "M" + ka(ae[0]) + " " + ka(ae[1]) + "L" + ka(ae[2]) + " " + ka(ae[3]); });
if (Ld) Kd += '<path d="' + Ld + '" class="d2-amb-sep" fill="none" stroke-width="' + Gd.vista + '" ' + ma + (O(Fd).etq ? qa([2, 1.5], Jd) : "") + "/>";
(Ed.itens || []).forEach(function (ae) {
if (ae.sel && ae.pts && ae.pts.length >= 3)
Kd += '<path d="' + Hb(ae) + '" fill="none" class="d2-amb-sel-l" stroke-width="' + ka(Gd.marca * 1.6) + '" ' + ma + qa([3, 1.5], Jd) + "/>";
if (!Fd.identAmbiente || !isFinite(ae.x) || !isFinite(ae.y)) return;
if (O(Fd).etq && ae.cod && Rb()) { Kd += Sb(ae, Fd, Gd, { bate: function (re, se) { return Yd(re, se) || (se === 0 && $d(re)); }, postos: Md, tinta: _d, escada: function (re) { return !!re && (Hd.escadas || []).some(function (se) { var te = se && Bb(se, Fd), ue = te && te[te.length >> 1]; return !!ue && Tb(re, ue.x, ue.y); }); } }); return; }
var be = X(Fd, 3) * Jd, ce = X(Fd, 2.5) * Jd, de = String(ae.linha1 || ""), ee = String(ae.linha2 || "");
var fe = "", ge = 0;
if (Fd.letraMin && ae.pts && ae.pts.length > 2 && de.indexOf(" ") > 0) {
var he = Infinity, ie = -Infinity; ae.pts.forEach(function (re) { he = Math.min(he, re[0]); ie = Math.max(ie, re[0]); });
if (de.length * be * 0.6 > ie - he - 2 * Jd) {
var je = -1; de.replace(/ /g, function (re, se) { if (je < 0 || Math.abs(se - de.length / 2) < Math.abs(je - de.length / 2)) je = se; return re; });
fe = de.slice(0, je); de = de.slice(je + 1); ge = be * 1.02;
}
}
var ke = Math.max(fe.length * be * 0.6, de.length * be * 0.6, ee.length * ce * 0.58, 8 * Jd);
var le = ya(ae.off), me = ae.x + le.dx, ne = ae.y + le.dz;
var oe = "";
if (Fd.grafico && !Fd.letraMin && Hd) {
var pe = [me - ke / 2, ne - be, me + ke / 2, ne + ce + 0.8 * Jd], qe = le.dx || le.dz ? null : Nb(ae.pts, pe, de.length * be * 0.29, Yd);
if (qe) { oe = ' data-d2-auto="' + ka(qe[0]) + " " + ka(qe[1]) + '"'; me += qe[0]; ne += qe[1]; pe = [pe[0] + qe[0], pe[1] + qe[1], pe[2] + qe[0], pe[3] + qe[1]]; }
Md.push(pe);
}
if (le.dx || le.dz) Kd += za(ae.x, ae.y, me, ne, 6 * Jd, Gd, Jd);
Kd += '<g class="d2-amb-tag d2-rotulo' + (Fd.letraMin && (le.dx || le.dz) ? " d2-parado" : "") + (ae.sel ? " d2-amb-sel" : "") + (ae.aviso ? " d2-amb-aviso" : "") + '" data-d2-amb="' + ja(ae.id) + '" data-d2-rotulo="amb:' + ja(ae.id) + '"' + oe + '>' +
'<rect x="' + ka(me - ke / 2 - Jd) + '" y="' + ka(ne - be - ge - 1.2 * Jd) + '" width="' + ka(ke + 2 * Jd) + '" height="' + ka(be + ge + ce + 3.4 * Jd) + '" class="d2-amb-alvo"/>' +
(Q ? ua(S().ambiente(Q, (fe ? fe + " " : "") + de, ee, be / Jd, ce / Jd), function (re, se) { return [me + re * Jd, ne + se * Jd]; }, Jd, { t: "d2-amb-tx d2-amb-nome" }) + "</g>" : (fe ? ra(me, ne - 0.4 * Jd - ge, be, ja(fe), "d2-amb-tx d2-amb-nome", "middle") : "") +
ra(me, ne - 0.4 * Jd, be, ja(de), "d2-amb-tx d2-amb-nome", "middle") +
ra(me, ne + ce + 0.6 * Jd, ce, ja(ee), "d2-amb-tx d2-amb-num" + (ae.aviso ? " d2-amb-av" : ""), "middle") + "</g>");
});
return Kd ? '<g class="d2-ambientes">' + Kd + "</g>" : "";
}
function Rb() {
if (a.EtiquetaAmb) return a.EtiquetaAmb;
if (typeof window === "undefined" && typeof require === "function") { try { return require("./etiquetaamb.js"); } catch (Ed) { return null; } }
return null;
}
function Sb(Ed, Fd, Gd, Hd) {
var Id = Fd.escala / 1000, Jd = Ed.cod, Kd = ya(Ed.off), Ld = Ed.x + Kd.dx, Md = Ed.y + Kd.dz, Nd = Rb(), Od = Kd.dx || Kd.dz, Pd = Ed.pts && Ed.pts.length > 2 ? Ed.pts : null, Qd = Pd && Pd.map(function (fe) { return fe[0]; });
var Rd = Nd.variantes({ nome: Ed.linha1, area: Jd.a, h: Jd.h, piso: Jd.piso, teto: Jd.teto, nivel: Jd.nivel }, { hN: X(Fd, 2.2), hT: X(Fd, 1.8), sala: Qd ? (Math.max.apply(null, Qd) - Math.min.apply(null, Qd)) / Id : 0 });
function Sd(fe, ge, he, ie) { ie = (ie || 0) * Id; return [ge - fe.w * Id / 2 - ie, he - fe.h * Id / 2 - ie, ge + fe.w * Id / 2 + ie, he + fe.h * Id / 2 + ie]; }
var Td = null, Ud = [0, 0], Vd, Wd, Xd = "";
for (Vd = 0; Vd < Rd.length && !Td; Vd++) { Wd = Nb(Pd, Sd(Rd[Vd], Ed.x, Ed.y, 0.7), Rd[Vd].w * Id / 2 + 0.9 * Id, Hd.bate, 0.05, null, true); if (Wd) { Td = Rd[Vd]; Ud = Wd; } }
if (!Td) {
Td = Rd[Rd.length - 1]; Wd = Nb(Pd, Sd(Td, Ed.x, Ed.y, 0.2), Td.w * Id / 2 + 0.2 * Id, Hd.bate, 0.05, Hd.tinta);
if (!Wd && Jd.a) { var Yd = Nd.variantes({ nome: Ed.linha1 }, { hN: X(Fd, 2.2), hT: X(Fd, 1.8), sala: Qd ? (Math.max.apply(null, Qd) - Math.min.apply(null, Qd)) / Id : 0 }); Yd = Yd[Yd.length - 1]; Wd = Yd && Nb(Pd, Sd(Yd, Ed.x, Ed.y, 0.2), Yd.w * Id / 2 + 0.2 * Id, Hd.bate, 0.05, Hd.tinta); if (Wd) Td = Yd; else if (!Od && !Ed.sel && Hd.escada && Hd.escada(Pd)) return ""; }
if (Wd) Ud = Wd;
}
if (Od) Ud = [0, 0]; else if (Ud[0] || Ud[1]) Xd = ' data-d2-auto="' + ka(Ud[0]) + " " + ka(Ud[1]) + '"';
Ld += Ud[0]; Md += Ud[1];
var Zd = Sd(Td, Ld, Md, 0), _d = Zd[1], $d = ' style="fill:#111111"', ae = ka(M), be = "", ce = "", de = "", ee = "";
Hd.postos.push(Sd(Td, Ld, Md, 0.5)); Jb.push(Sd(Td, Ld, Md, 0.5));
Td.pecas.forEach(function (fe) {
if (fe.t === "linha") ee += "M" + ka(Ld + fe.x1 * Id) + " " + ka(_d + fe.y1 * Id) + "L" + ka(Ld + fe.x2 * Id) + " " + ka(_d + fe.y2 * Id);
else if (fe.t === "circulo") be += '<circle cx="' + ka(Ld + fe.x * Id) + '" cy="' + ka(_d + fe.y * Id) + '" r="' + ka(fe.r * Id) + '" fill="#ffffff" stroke-width="' + ae + '" ' + ma + ' style="stroke:#111111"/>';
else if (fe.t === "cheio") ce += "M" + fe.pts.map(function (ge) { return ka(Ld + ge[0] * Id) + " " + ka(_d + ge[1] * Id); }).join("L") + "Z";
else de += ra(Ld + fe.x * Id, _d + fe.y * Id, fe.h * Id, ja(fe.tx), "d2-amb-tx" + (fe.nome ? " d2-amb-nome" : ""), fe.nome ? "middle" : "start", 0, (fe.nome ? ' font-weight="bold"' : "") + $d);
});
return '<g class="d2-amb-tag d2-rotulo d2-amb-cad' + (Ed.sel ? " d2-amb-sel" : "") + (Ed.aviso ? " d2-amb-aviso" : "") + '" data-d2-amb="' + ja(Ed.id) + '" data-d2-rotulo="amb:' + ja(Ed.id) + '" data-d2-etq="' + Td.id + '"' + Xd + '>' +
'<rect x="' + ka(Zd[0] - Id) + '" y="' + ka(Zd[1] - Id) + '" width="' + ka(Zd[2] - Zd[0] + 2 * Id) + '" height="' + ka(Zd[3] - Zd[1] + 2 * Id) + '" class="d2-amb-alvo"/>' +
(ee ? '<path d="' + ee + '" fill="none" stroke-width="' + ae + '" ' + ma + ' class="d2-amb-traco" style="stroke:#111111"/>' : "") + be + (ce ? '<path d="' + ce + '" class="d2-amb-cheio" style="fill:#111111;stroke:none"/>' : "") + de + "</g>";
}
function Tb(Ed, Fd, Gd) { var Hd = false, Id, Jd; for (Id = 0, Jd = Ed.length - 1; Id < Ed.length; Jd = Id++) if ((Ed[Id][1] > Gd) !== (Ed[Jd][1] > Gd) && Fd < (Ed[Jd][0] - Ed[Id][0]) * (Gd - Ed[Id][1]) / (Ed[Jd][1] - Ed[Id][1]) + Ed[Id][0]) Hd = !Hd; return Hd; }
function Ub(Ed, Fd, Gd, Hd) {
var Id = Fd.escala / 1000, Jd = "", Kd = X(Fd, 1.6), Ld = Rb(), Md = Mb || function () { return false; }, Nd = [], Od = Ja(Hd);
function Pd(Rd) { return Od.algum(Rd, function (Sd) { return Da(Sd, Rd); }); }
function Qd(Rd, Sd, Td) {
return [-0.3, 0.3].every(function (Ud) { var Vd = Sd - Rd.nx * 0.03 - Rd.ny * Ud * Kd * Id, Wd = Td - Rd.ny * 0.03 + Rd.nx * Ud * Kd * Id; return (Hd || []).some(function (Xd) { return Xd.fechado && Xd.pts && Tb(Xd.pts, Vd, Wd); }); });
}
Ed.forEach(function (Rd) {
if (!Rd || !isFinite(Rd.x) || !isFinite(Rd.y)) return;
var Sd = (Rd.faces && Rd.faces.length ? Rd.faces : [Rd]), Td = null, Ud = Rd.amb != null && Ed.some(function (Vd) { return Vd !== Rd && Vd.amb === Rd.amb && Vd.cod === Rd.cod && Vd.len > Rd.len; });
[[0, 0], [0, 1], [2, 0], [3, 0]].some(function (Vd) {
var Wd = Vd[0]; if ((Wd || Vd[1]) && Ud) return false;
Sd.some(function (Xd) {
var Yd = [Ld.parede(Xd, Rd.cod, Kd), Ld.parede(Xd, Rd.cod, Kd, null, -1)], Zd = isFinite(Xd.len) ? Math.max(0, Xd.len / 2 - Kd * 0.5 * Id) : 0, _d = 0.06, $d, ae, be;
function ce(ee, fe, ge) {
var he = fe.caixa, ie = Xd.x - (+Xd.ny || 0) * ee, je = Xd.y + (+Xd.nx || 0) * ee, ke = ie + (+Xd.nx || 0) * (ge || 0), le = je + (+Xd.ny || 0) * (ge || 0), me = [ke + he[0] * Id, le + he[1] * Id, ke + he[2] * Id, le + he[3] * Id], ne;
if (Nd.some(function (oe) { return me[0] < oe[2] && oe[0] < me[2] && me[1] < oe[3] && oe[1] < me[3]; }) || Md(me, Wd) || Pd(me) || (Wd < 3 && Hd && Hd.length && !Qd(Xd, ie, je))) return false;
ne = Wd && Lb ? Lb(me) : 0; if (!Td || ne < Td.v - 1e-6) Td = { x: ke, y: le, g: fe, c: me, v: ne };
return !ne;
}
if (Vd[1]) {
for (var de = 0.3; de < 1; de += 0.05) for ($d = 0; $d * 0.1 <= Zd; $d++) for (ae = 1; ae >= ($d ? -1 : 1); ae -= 2) for (be = 0; be < 2; be++) if (ce(ae * $d * 0.1, Yd[be], de)) return true;
return false;
}
for ($d = 0; $d * _d <= Zd; $d++) for (ae = 1; ae >= ($d ? -1 : 1); ae -= 2) for (be = 0; be < 2; be++) if (ce(ae * $d * _d, Yd[be])) return true;
return false;
});
return !!Td;
});
if (!Td) return;
Nd.push(Td.c);
Jd += '<g class="d2-acab-tri" data-cod="' + ja(Rd.cod) + '"><path d="M' + Td.g.tri.map(function (Vd) { return ka(Td.x + Vd[0] * Id) + " " + ka(Td.y + Vd[1] * Id); }).join("L") + 'Z" style="fill:#111111;stroke:none"/>' +
ra(Td.x + Td.g.tx.x * Id, Td.y + Td.g.tx.y * Id, Kd * Id, ja(Rd.cod), "d2-amb-tx", Td.g.tx.anc, 0, ' style="fill:#111111"') + "</g>";
});
return Jd ? '<g class="d2-acab">' + Jd + "</g>" : "";
}
function Vb(Ed, Fd) {
var Gd = "", Hd = Ed.length, Id = 0, Jd;
for (Jd = 0; Jd < Hd; Jd++) { var Kd = Ed[Jd], Ld = Ed[(Jd + 1) % Hd]; Id += Kd[0] * Ld[1] - Ld[0] * Kd[1]; }
var Md = Id >= 0 ? 1 : -1, Nd = 0.045;
for (var Od = 0; Od < Hd; Od++) {
var Pd = Ed[Od], Qd = Ed[(Od + 1) % Hd], Rd = Qd[0] - Pd[0], Sd = Qd[1] - Pd[1], Td = Math.sqrt(Rd * Rd + Sd * Sd); if (!(Td > 1e-6)) continue;
var Ud = Rd / Td, Vd = Sd / Td, Wd = [], Xd = -Vd * Md * Nd, Yd = Ud * Md * Nd;
(Fd || []).forEach(function (_d) {
var $d = (_d[0] - Pd[0]) * Ud + (_d[1] - Pd[1]) * Vd, ae = (_d[2] - Pd[0]) * Ud + (_d[3] - Pd[1]) * Vd;
var be = Math.abs((_d[0] - Pd[0]) * Vd - (_d[1] - Pd[1]) * Ud), ce = Math.abs((_d[2] - Pd[0]) * Vd - (_d[3] - Pd[1]) * Ud);
if (be > 0.02 || ce > 0.02) return;
var de = Math.max(0, Math.min($d, ae)), ee = Math.min(Td, Math.max($d, ae)); if (ee - de > 1e-4) Wd.push([de, ee]);
});
Wd.sort(function (_d, $d) { return _d[0] - $d[0]; });
var Zd = 0;
Wd.concat([[Td, Td]]).forEach(function (_d) {
if (_d[0] - Zd > 1e-4) Gd += "M" + ka(Pd[0] + Xd + Ud * Zd) + " " + ka(Pd[1] + Yd + Vd * Zd) + "L" + ka(Pd[0] + Xd + Ud * _d[0]) + " " + ka(Pd[1] + Yd + Vd * _d[0]);
Zd = Math.max(Zd, _d[1]);
});
}
return Gd;
}
function Wb(Ed, Fd, Gd) {
var Hd = Fd.escala / 1000, Id = "", Jd = ka(Gd.vista * 0.7);
(Ed.pisos || []).forEach(function (Kd) {
var Ld = "", Md = "", Nd = "";
(Kd.pecas || []).forEach(function (Wd) {
if (!Wd || !Wd.pts || Wd.pts.length < 3) return;
var Xd = la(Wd.pts, true);
if (Wd.t === "b") Nd += Xd; else if (Wd.t === "r") Md += Xd; else Ld += Xd;
});
var Od = '<g class="d2-pag' + (Kd.velha ? " d2-pag-velha" : "") + '" data-d2-pag="' + ja(Kd.id) + '" data-d2-pag-n="' + (Kd.pecas || []).length + '"><title>Duplo clique para alterar a paginação</title>';
if (O(Fd).piso) {
var Pd = 0, Qd = "";
(Kd.pecas || []).forEach(function (Wd) { if (!Wd || !Wd.pts || Wd.pts.length < 3 || Wd.t === "r" || Wd.t === "b") return; Qd += '<path d="' + la(Wd.pts, true) + '" fill="' + I[(Pd * 7 + (Pd >> 2) * 5) % 3] + '" stroke="none" class="d2-pag-cinza"/>'; Pd++; });
Od += Qd;
if (Kd.contorno && Kd.contorno.length >= 3) Od += '<path d="' + Vb(Kd.contorno, Kd.portas) + '" fill="none" class="d2-pag-rodape" data-mm="1.1" stroke-width="4.2" ' + ma + ' style="stroke:' + J + '"/>';
}
if (Md) Od += '<path d="' + Md + '" fill="none" class="d2-pag-rec"/>';
if (Nd) Od += '<path d="' + Nd + '" fill="none" class="d2-pag-bol"/>';
if (Ld + Md + Nd) Od += '<path d="' + Ld + Md + Nd + '" fill="none" class="d2-pag-pc" stroke-width="' + Jd + '" ' + ma + (Kd.velha ? qa([1.2, 0.8], Hd) : "") + "/>";
if (Kd.partida && isFinite(Kd.partida[0]) && isFinite(Kd.partida[1])) {
var Rd = Kd.partida[0], Sd = Kd.partida[1], Td = 1.4 * Hd;
if (O(Fd).piso) {
var Ud = 8 * Hd, Vd = 1.6 * Hd;
Od += '<g class="d2-pag-setas"><path d="M' + ka(Rd) + " " + ka(Sd) + "L" + ka(Rd + Ud) + " " + ka(Sd) + "M" + ka(Rd + Ud - Vd) + " " + ka(Sd - Vd * 0.6) + "L" + ka(Rd + Ud) + " " + ka(Sd) + "L" + ka(Rd + Ud - Vd) + " " + ka(Sd + Vd * 0.6) +
"M" + ka(Rd) + " " + ka(Sd) + "L" + ka(Rd) + " " + ka(Sd + Ud) + "M" + ka(Rd - Vd * 0.6) + " " + ka(Sd + Ud - Vd) + "L" + ka(Rd) + " " + ka(Sd + Ud) + "L" + ka(Rd + Vd * 0.6) + " " + ka(Sd + Ud - Vd) +
'" fill="none" stroke-width="' + ka(N) + '" ' + ma + ' style="stroke:#111111"/><circle cx="' + ka(Rd) + '" cy="' + ka(Sd) + '" r="' + ka(0.7 * Hd) + '" style="fill:#111111;stroke:none"/></g>';
}
Od += '<g class="d2-pag-part" data-d2-pag-part="1"><circle cx="' + ka(Rd) + '" cy="' + ka(Sd) + '" r="' + ka(Td) + '" fill="none" stroke-width="' + ka(Gd.marca || Gd.vista) + '" ' + ma + "/>" +
'<path d="M' + ka(Rd - 2 * Td) + " " + ka(Sd) + "L" + ka(Rd + 2 * Td) + " " + ka(Sd) + "M" + ka(Rd) + " " + ka(Sd - 2 * Td) + "L" + ka(Rd) + " " + ka(Sd + 2 * Td) + '" fill="none" stroke-width="' + ka(Gd.vista) + '" ' + ma + "/></g>";
}
if (Kd.velha && Kd.aviso && isFinite(Kd.aviso[0]) && isFinite(Kd.aviso[1]) && ((!Fd.estiloVista && !Fd.estiloEscolhido) || O(Fd).piso))
Od += ra(Kd.aviso[0], Kd.aviso[1] + 7.5 * Hd, X(Fd, 2.2) * Hd, ja("PAGINAÇÃO DESATUALIZADA"), "d2-pag-aviso", "middle") +
ra(Kd.aviso[0], Kd.aviso[1] + (Fd.letraMin ? 12 : 10.5) * Hd, X(Fd, 2.2) * Hd, ja("— REPAGINAR"), "d2-pag-aviso", "middle");
Id += Od + "</g>";
});
(Ed.paredes || []).forEach(function (Kd) {
if (!Kd || !Kd.a || !Kd.b) return;
var Ld = "M" + ka(Kd.a[0]) + " " + ka(Kd.a[1]) + "L" + ka(Kd.b[0]) + " " + ka(Kd.b[1]);
(Kd.marcas || []).forEach(function (Md) { Ld += "M" + ka(Md[0]) + " " + ka(Md[1]) + "L" + ka(Md[2]) + " " + ka(Md[3]); });
Id += '<g class="d2-pag-par' + (Kd.velha ? " d2-pag-velha" : "") + '" data-d2-pag-par="' + ja(Kd.id) + '"><path d="' + Ld + '" fill="none" class="d2-pag-rev" stroke-width="' + ka(Gd.vista) + '" ' + ma + (Kd.velha ? qa([1.2, 0.8], Hd) : "") + "/></g>";
});
return Id ? '<g class="d2-paginacao">' + Id + "</g>" : "";
}
function Xb(Ed, Fd) {
var Gd = Fd.escala / 1000, Hd = S(), Id = Q.chao;
return Hd.chao(Q, (Ed.segs || []).filter(function (Jd) { return !Jd[4]; }).map(function (Jd) { return [Jd[0] / Gd, Jd[1] / Gd, Jd[2] / Gd, Jd[3] / Gd]; })).corpos.map(function (Jd) {
var Kd = "M" + Jd.map(function (Ld) { return ka(Ld[0] * Gd) + " " + ka(Ld[1] * Gd); }).join("L") + "Z";
return (Id.fundo ? '<path d="' + Kd + '" fill="' + Id.fundo + '" class="d2-vs-chao" style="stroke:none"/>' : "") + (Id.modelo === "pontos" ? '<path d="' + Kd + '" fill="url(#d2-hach-vp)" class="d2-vs-chao" style="stroke:none"/>' : "");
}).join("");
}
function Yb(Ed) {
return '<image class="d2-fundo-img" x="' + ka(Ed.x) + '" y="' + ka(Ed.y) + '" width="' + ka(Ed.w) + '" height="' + ka(Ed.h) + '" preserveAspectRatio="none"' + (Ed.chave ? ' data-im="' + ja(Ed.chave) + '"' : "") + ' style="pointer-events:none" href="' + Ed.url + '"/>';
}
function Zb(Ed, Fd) {
if (Ed.tipo === "corte" && Ed.chao && Ed.chao.segs && Ed.chao.segs.length && Ed.linhasK && Ed.linhasK.length === (Ed.linhas || []).length) {
var Gd = Math.min.apply(null, Ed.chao.segs.map(function (Pd) { return Math.min(Pd[1], Pd[3]); })) - 0.005, Hd = {}, Id; for (Id in Ed) Hd[Id] = Ed[Id]; Hd.linhas = []; Hd.linhasK = [];
Ed.linhas.forEach(function (Pd, Qd) { if ((Fd.visualTipo === "elevacao" || /^OST_Structural(Foundation|Columns|Framing)\b/.test(Ed.linhasK[Qd] || "")) && Pd[1] > Gd && Pd[3] > Gd) return; Hd.linhas.push(Pd); Hd.linhasK.push(Ed.linhasK[Qd]); });
if (Q.chao.modelo === "linha") Hd.cortes = (Ed.cortes || []).filter(function (Pd) { return !/^IFC(FOOTING|PILE)/i.test(String(Pd.ifc || Pd.t || "")) || !Pd.pts.every(function (Qd) { return Qd[1] > Gd; }); });
Ed = Hd;
}
var Jd = Ed.anotP7; if (!Jd || !Jd.itens) return Ed;
var Kd = {}, Ld = {}, Md, Nd = Q.cota, Od = Fd.cotas !== false || (Fd.visualCotas != null ? Fd.visualCotas : Nd.ver); for (Md in Ed) Kd[Md] = Ed[Md]; for (Md in Jd) Ld[Md] = Jd[Md];
Ld.itens = Jd.itens.filter(function (Pd) { return Od || !Pd || !Pd.it || Pd.it.tipo !== "cota"; }).map(function (Pd) {
if (!Pd || !Pd.it || Pd.it.tipo !== "cota" || !Pd.t) return Pd; var Qd = {}, Rd = {}, Sd; for (Sd in Pd) Qd[Sd] = Pd[Sd]; for (Sd in Pd.t) Rd[Sd] = Pd.t[Sd];
if (Rd.marca !== "nenhuma") Rd.marca = Nd.marca; Rd.texto = Math.max(Nd.texto, Fd.letraMin || 0); if (Nd.unidade && Rd.unidade && /^(linear|alinhada|radial|diametro|arco)?$/.test(Pd.it.cota || "")) { Rd.unidade = Nd.unidade; Rd.casas = Nd.casas != null ? Nd.casas : Rd.casas; } delete Rd.cor; Qd.t = Rd; return Qd;
});
Kd.anotP7 = Ld; return Kd;
}
function _b(Ed, Fd, Gd) {
var Hd = Fd.escala / 1000, Id = "", Jd = "", Kd = "", Ld = 2 * Hd, Md = 9 * Hd, Nd = Ed.tira || [];
function Od(Pd, Qd) { return !Nd.some(function (Rd) { return Pd + Ld * 0.5 > Rd[0] && Pd - Ld * 1.5 < Rd[1] && Qd < Rd[3] && Qd + Ld > Rd[2]; }); }
(Ed.segs || []).forEach(function (Pd) {
if (Pd[4]) { Kd += "M" + ka(Pd[0]) + " " + ka(Pd[1]) + "L" + ka(Pd[2]) + " " + ka(Pd[3]); return; }
Id += "M" + ka(Pd[0]) + " " + ka(Pd[1]) + "L" + ka(Pd[2]) + " " + ka(Pd[3]);
var Qd = Pd[2] - Pd[0], Rd, Sd, Td, Ud;
for (Rd = Math.ceil(Pd[0] / Md); Rd * Md <= Pd[2]; Rd++) for (Ud = 0; Ud < 3; Ud++) {
Sd = Rd * Md + Ud * 1.1 * Hd; if (Sd < Pd[0] + Ld || Sd > Pd[2]) continue; Td = Pd[1] + (Pd[3] - Pd[1]) * (Sd - Pd[0]) / Qd;
if (Od(Sd, Td)) Jd += "M" + ka(Sd) + " " + ka(Td) + "L" + ka(Sd - Ld) + " " + ka(Td + Ld);
}
});
Kd = Kd ? '<path d="' + Kd + '" fill="none" class="d2-vista" data-mm="0.13" stroke-width="' + (Q ? M : Gd.vista) + '" ' + ma + "/>" : "";
if (Q) return '<g class="d2-chao">' + Kd + (Jd && Q.chao.modelo === "tracinhos" ? '<path d="' + Jd + '" fill="none" class="d2-chao-t" stroke-width="' + M + '" ' + ma + "/>" : "") + '<path d="' + Id + '" fill="none" class="d2-chao-l" data-mm="' + Q.chao.pena + '" stroke-width="' + ka(Q.chao.pena * L) + '" ' + ma + "/></g>";
return '<g class="d2-chao">' + Kd + (Jd ? '<path d="' + Jd + '" fill="none" class="d2-chao-t" stroke-width="' + Gd.vista + '" ' + ma + "/>" : "") + '<path d="' + Id + '" fill="none" class="d2-chao-l" stroke-width="' + ka(Gd.corte * 1.4) + '" ' + ma + "/></g>";
}
function $b(Ed, Fd, Gd, Hd, Id, Jd, Kd) {
var Ld = Math.sqrt(Ed.dx * Ed.dx + Ed.dz * Ed.dz) || 1, Md = Ed.dx / Ld, Nd = Ed.dz / Ld, Od = X(Kd, 3) * Id;
function Pd(Ud, Vd) { return ka(Fd + Md * Ud * Hd - Nd * Vd * Hd) + " " + ka(Gd + Nd * Ud * Hd + Md * Vd * Hd); }
var Qd = Pd(0.9, 0), Rd = Pd(-0.35, 0), Sd = ka(Jd.marca || Jd.cota), Td = Hd + Od * 0.95;
return '<g class="d2-norte"><circle cx="' + ka(Fd) + '" cy="' + ka(Gd) + '" r="' + ka(Hd) + '" class="d2-norte-c" stroke-width="' + Sd + '" ' + ma + "/>" +
'<path d="M' + Qd + "L" + Pd(-0.7, -0.5) + "L" + Rd + 'Z" class="d2-norte-p" stroke-width="' + Sd + '" ' + ma + "/>" +
'<path d="M' + Qd + "L" + Pd(-0.7, 0.5) + "L" + Rd + 'Z" class="d2-norte-c" stroke-width="' + Sd + '" ' + ma + "/>" +
ra(Fd + Md * Td, Gd + Nd * Td + Od * 0.36, Od, "N", "d2-norte-tx", "middle") + "</g>";
}
function ac(Ed, Fd, Gd, Hd, Id, Jd) {
var Kd = ra(Fd, Gd + 3 * Hd, X(Jd, 2.8) * Hd, "PROJEÇÕES", "d2-amb-leg-tit"), Ld = Math.round(Id.vista * 1.25 * 1000) / 1000;
(Ed || []).forEach(function (Md, Nd) {
var Od = Wc[Md]; if (!Od) return;
var Pd = Gd + 7 * Hd + Nd * 6 * Hd + 2.1 * Hd;
Kd += '<path d="M' + ka(Fd) + " " + ka(Pd) + "L" + ka(Fd + 8 * Hd) + " " + ka(Pd) + '" fill="none" stroke="' + Od.cor + '" style="stroke:' + (Q ? Q.meio : Rc) + '" stroke-width="' + Ld + '" ' + ma + qa(Od.traco, Hd) + ' class="d2-proj-leg-l" data-d2-proj-leg="' + Md + '"/>';
Kd += ra(Fd + 10 * Hd, Pd + 1.2 * Hd, X(Jd, 2.4) * Hd, ja(Od.rotulo), "d2-amb-leg-tx");
});
return '<g class="d2-proj-legenda">' + Kd + "</g>";
}
function bc(Ed, Fd, Gd, Hd, Id, Jd) {
var Kd = ra(Fd, Gd + 3 * Hd, X(Jd, 2.8) * Hd, ja(String(Ed.titulo || "").toUpperCase()), "d2-amb-leg-tit");
Ed.itens.forEach(function (Ld, Md) {
var Nd = Gd + 7 * Hd + Md * 6 * Hd;
Kd += '<rect x="' + ka(Fd) + '" y="' + ka(Nd) + '" width="' + ka(8 * Hd) + '" height="' + ka(4.2 * Hd) + '" ' + Gb(Ld) + ' stroke-width="' + Id.cota + '" ' + ma + ' class="d2-amb-leg-cor"/>';
Kd += ra(Fd + 10 * Hd, Nd + 3.3 * Hd, X(Jd, 2.4) * Hd, ja(Ld.rotulo), "d2-amb-leg-tx");
});
return '<g class="d2-amb-legenda">' + Kd + "</g>";
}
function cc(Ed) { return /^#[0-9a-fA-F]{3,8}$/.test(String(Ed || "")) ? Ed : "#333333"; }
function dc(Ed, Fd) {
var Gd = "";
(Ed || []).forEach(function (Id) {
if (!Id || !Id.href) return;
Gd += '<image href="' + ja(Id.href) + '" x="' + ka(Id.x) + '" y="' + ka(Id.y) + '" width="' + ka(Id.w) + '" height="' + ka(Id.h) + '" preserveAspectRatio="none"' + (Id.fundo ? ' opacity="0.35" style="filter:grayscale(1)" data-d2-fundo="1"' : "") +
(Math.abs(+Id.ang || 0) > 1e-6 ? ' transform="rotate(' + ka(+Id.ang) + ')"' : "") + (Id.u ? ' data-d2-inst-img="' + ja(Id.u) + '"' : "") + "/>";
});
if (!Gd) return "";
if (Fd) {
var Hd = "d2ic" + (++dc.n);
return '<defs><clipPath id="' + Hd + '"><rect x="' + ka(Fd[0]) + '" y="' + ka(Fd[1]) + '" width="' + ka(Fd[2] - Fd[0]) + '" height="' + ka(Fd[3] - Fd[1]) + '"/></clipPath></defs>' +
'<g class="d2-inst-img" clip-path="url(#' + Hd + ')">' + Gd + "</g>";
}
return '<g class="d2-inst-img">' + Gd + "</g>";
}
dc.n = 0;
function ec(Ed) { var Fd = Ed && Ed.visual ? S() : null, Gd = Fd && Fd.existe(Ed.visual) ? Fd.ler(Ed.visual, Ed.visualTipo, Ed.visualTudo) : null, Hd = Gd && Gd.inst ? a.BimVisualInst || null : null; return Hd ? { V: Gd, I: Hd } : null; }
function fc(Ed, Fd, Gd, Hd) {
var Id = '<g class="d2-inst">', Jd = ec(Hd);
if (Jd) { var Kd = Ed; Ed = {}; ["linhas", "simbolos", "setas", "textos"].forEach(function (Ld) { Ed[Ld] = (Kd[Ld] || []).filter(function (Md) { return Md.sistema ? !Jd.I.esconde(Jd.V, Md.sistema) : Jd.V.tudo || Jd.V.inst.disc !== "eletrica"; }).map(function (Md) { if (Md.aviso) return Md; var Nd = Md.sistema ? (Ld === "textos" ? Jd.I.corRotulo : Jd.I.corTubo)(Jd.V, Md.sistema, Md.cor) : Jd.V.inst.rotulo || Md.cor, Od; if (Nd === Md.cor) return Md; Od = {}; for (var Pd in Md) Od[Pd] = Md[Pd]; Od.cor = Nd; return Od; }); }); }
(Ed.linhas || []).forEach(function (Ld) {
var Md = Ld.seg || [];
Id += '<line x1="' + ka(Md[0]) + '" y1="' + ka(Md[1]) + '" x2="' + ka(Md[2]) + '" y2="' + ka(Md[3]) + '" stroke="' + cc(Ld.cor) + '"' + (Ld.fundo ? ' style="stroke:var(--d2-meiotom,#9aa0a6)" data-d2-fundo="1"' : "") + ' stroke-width="' + ka(Ld.chamada || Ld.fina ? Gd.vista * 0.7 : Gd.corte * 0.8) + '" ' + ma +
(Ld.tracejado ? qa([3, 1.5], Fd) : "") + (Ld.chamada ? ' data-d2-chamada="1"' : "") + ' data-d2-inst="' + ja(Ld.id) + '"/>';
});
(Ed.simbolos || []).forEach(function (Ld) {
var Md = Ld.fundo ? "#9aa0a6" : cc(Ld.cor), Nd = Math.max(+Ld.r || 0, 0.6 * Fd);
if (Ld.tipo === "caixa") Id += '<rect x="' + ka(Ld.x - Nd) + '" y="' + ka(Ld.y - Nd) + '" width="' + ka(2 * Nd) + '" height="' + ka(2 * Nd) + '" fill="none" stroke="' + Md + '" stroke-width="' + Gd.vista + '" ' + ma + ' data-d2-inst="' + ja(Ld.id) + '"/>';
else Id += '<circle cx="' + ka(Ld.x) + '" cy="' + ka(Ld.y) + '" r="' + ka(Nd) + '" fill="' + (Ld.tipo === "conexao" ? Md : "none") + '" stroke="' + Md + '" stroke-width="' + Gd.vista + '" ' + ma + ' data-d2-inst="' + ja(Ld.id) + '"/>';
});
(Ed.setas || []).forEach(function (Ld) {
var Md = Ld.fundo ? "#9aa0a6" : cc(Ld.cor);
Id += '<polygon points="' + (Ld.pts || []).map(function (Nd) { return ka(Nd[0]) + "," + ka(Nd[1]); }).join(" ") + '" fill="' + Md + '" stroke="' + Md + '" stroke-width="' + Gd.vista + '" ' + ma + ' class="d2-seta-esc" data-d2-inst="' + ja(Ld.id) + '"/>';
});
(Ed.textos || []).forEach(function (Ld) {
var Md = X(Hd, 1.8) * Fd, Nd = Md / 100;
Id += '<text x="0" y="0" font-size="100" text-anchor="middle" fill="' + cc(Ld.cor) + '" class="d2-inst-tx" transform="translate(' + ka(Ld.x) + " " + ka(Ld.y - 0.6 * Fd) + ") rotate(" + ka(+Ld.rot || 0) + ") scale(" + ka(Nd) + ')">' + ja(Ld.t) + "</text>";
});
return Id + "</g>";
}
function gc(Ed, Fd, Gd) {
var Hd = '<g class="d2-eleref">', Id = ec(Gd);
function Jd(Kd) { return (Kd || []).map(function (Ld) { return ka(Ld[0]) + "," + ka(Ld[1]); }).join(" "); }
(Ed.itens || []).forEach(function (Kd) {
var Ld = ' data-d2-eleref="' + ja(Kd.camada || "") + '"' + (Kd.peca != null ? ' data-d2-peca="edit:' + ja(Kd.peca) + '"' : ""), Md = cc(Id ? Id.I.corEle(Id.V, Kd.camada, Kd.cor) : Kd.cor), Nd = nc(Id ? Id.I.penaEle(Id.V, Kd.camada, +Kd.peso || 0.18) : +Kd.peso || 0.18);
if (Kd.tipo === "linha" || Kd.tipo === "arco") Hd += "<" + (Kd.fechado ? "polygon" : "polyline") + ' points="' + Jd(Kd.pts) + '" fill="none" stroke="' + Md + '" stroke-width="' + Nd + '" ' + ma + (Kd.traco && Kd.traco.length ? qa(Kd.traco, Fd) : "") + (Kd.tipo === "arco" ? ' data-d2-arco="1"' : "") + Ld + "/>";
else if (Kd.tipo === "poligono") Hd += '<polygon points="' + Jd(Kd.pts) + '" fill="' + Md + '" stroke="none"' + Ld + "/>";
else if (Kd.tipo === "circulo" && Kd.c) Hd += '<circle cx="' + ka(Kd.c[0]) + '" cy="' + ka(Kd.c[1]) + '" r="' + ka(+Kd.r || 0) + '" fill="' + (Kd.cheio ? Md : "none") + '" stroke="' + Md + '" stroke-width="' + Nd + '" ' + ma + Ld + "/>";
else if (Kd.tipo === "texto") {
var Od = Kd.al === "C" ? "middle" : (Kd.al === "D" ? "end" : "start");
Hd += '<text x="0" y="0" font-size="100" text-anchor="' + Od + '" fill="' + Md + '" class="d2-eleref-tx"' + Ld + ' transform="translate(' + ka(Kd.x) + " " + ka(Kd.z) + ")" + (Kd.rot ? " rotate(" + ka(+Kd.rot) + ")" : "") + " scale(" + ka((Gd && Gd.letraMin ? Math.max(+Kd.altura || 0.1, Gd.letraMin * Fd) : (+Kd.altura || 0.1)) / 100) + ')">' + ja(Kd.texto) + "</text>";
}
});
return Hd + "</g>";
}
function hc(Ed, Fd) {
var Gd = Math.max(Ed * 1000 / 800, Fd * 1000 / 560);
for (var Hd = 0; Hd < B.length; Hd++) if (B[Hd] >= 50 && B[Hd] >= Gd) return B[Hd];
return B[B.length - 1];
}
function ic(Ed) {
var Fd = {}; (Ed || []).forEach(function (Id) { Fd[String(Id).toUpperCase()] = 1; });
for (var Gd = 0; Gd < 702; Gd++) {
var Hd = Gd < 26 ? String.fromCharCode(65 + Gd) : String.fromCharCode(64 + Math.floor(Gd / 26)) + String.fromCharCode(65 + (Gd % 26));
if (!Fd[Hd]) return Hd;
}
return "?";
}
var jc = 96 / 25.4;
function kc(Ed, Fd) {
var Gd = (Ed && Ed.escalas) || [], Hd = null, Id = Infinity;
Gd.forEach(function (Jd) { var Kd = Math.abs(Math.log(Jd) - Math.log(Fd)); if (Kd < Id - 1e-12) { Id = Kd; Hd = Jd; } });
return Hd;
}
function lc(Ed, Fd, Gd) {
var Hd = kc(Ed, Gd), Id = Ed && Ed.tabela && Ed.tabela[String(Hd)];
Fd = Math.max(1, Math.min(16, Math.round(+Fd) || 1));
return Id && Id[Fd - 1] != null ? Id[Fd - 1] : 0.25;
}
function mc(Ed, Fd, Gd) {
var Hd = lc(Ed, Fd, Gd.escala), Id = d(Gd.pena);
return Id === 1 ? Hd : Math.round(Hd * Id * 10000) / 10000;
}
function nc(Ed, Fd) {
var Gd = Ed * ((Fd && Fd.pxPorMm) || jc), Hd = (Fd && Fd.pxMinimo) || 0.5;
return Math.round(Math.max(Hd, Gd) * 1000) / 1000;
}
function oc(Ed, Fd, Gd) {
var Hd = Ed && Ed[Fd]; if (!Hd || !Hd.mm || !Hd.mm.length) return "";
var Id = Gd / 1000;
return Hd.mm.map(function (Jd) { return ka(Math.max(0.0001, Math.abs(+Jd) * Id)); }).join(" ");
}
var pc = "var(--d2-tinta,#111111)", qc = "var(--d2-meiotom,#9aa0a6)";
function rc(Ed) { var Fd = Math.round(+Ed.transp || 0); return Fd > 0 && Fd <= 100 ? ' opacity="' + ka(Math.max(0, 1 - Fd / 100)) + '"' : ""; }
var sc = { "#2f3338": "esq", "#3d4248": "cob", "#4a4f55": "esc", "#5f656c": "lou", "#6b7178": "piso" };
function tc(Ed) {
if (Ed.meioTom) return Ed.corMeio || qc; var Fd = Ed.cor && String(Ed.cor).toLowerCase(); if (!Fd || Fd === "#000000") return pc;
return sc[Fd] ? "var(--d2-t-" + sc[Fd] + "," + Fd + ")" : cc(Ed.cor);
}
function uc(Ed) { return Ed && Ed.corCorte && !Ed.meioTom && Ed.cor === Ed.corBase ? Ed.corCorte : Ed && Ed.cor; }
function vc(Ed) { return Ed.meioTom ? Ed.corMeio || qc : tc({ cor: uc(Ed) }); }
function wc(Ed) {
if (Ed.meioTom) return 255; var Fd = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(Ed.cor || ""));
return Fd ? Math.round((parseInt(Fd[1], 16) * 299 + parseInt(Fd[2], 16) * 587 + parseInt(Fd[3], 16) * 114) / 1000) : 0;
}
function xc(Ed, Fd, Gd, Hd, Id) {
if (!Fd || Fd.tipo !== "padrao" || !(Fd.w > 0) || !(Fd.h > 0)) return "";
var Jd = Hd ? qc : (Id ? cc(Id) : pc), Kd = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s-]*$/;
var Ld = Kd.test(Fd.traco || "") ? Fd.traco : "", Md = Kd.test(Fd.cheio || "") ? Fd.cheio : "";
return '<pattern id="d2p6-' + ja(Ed) + (Hd ? "-mt" : "") + (Id && !Hd ? "-c" + ja(String(Id).replace("#", "")) : "") + '" patternUnits="userSpaceOnUse" width="' + ka(Fd.w * Gd) + '" height="' + ka(Fd.h * Gd) + '"' +
(Fd.rot ? ' patternTransform="rotate(' + (+Fd.rot || 0) + ')"' : "") + '><g transform="scale(' + (Math.round(Gd * 1e7) / 1e7) + ')">' +
(Ld ? '<path d="' + Ld + '" fill="none" stroke-width="' + (+Fd.espessura || 0.09) + '" style="stroke:' + Jd + '"/>' : "") +
(Md ? '<path d="' + Md + '" style="fill:' + Jd + '"/>' : "") + "</g></pattern>";
}
var yc = "M1.2 1.9L1.8 1.5L2 2.1L1.5 2.4Z M6.7 .9L7.5 1.2L6.9 1.6Z M11.9 3.1L12.3 3.7L11.6 3.6Z M3.9 5.8L4.6 5.3L4.7 5.9Z M9.6 6.8L10.1 6.7L10.3 7.2L9.8 7.3Z M.9 8.9L1.4 9.5L.7 9.6Z M7.3 9.5L8 9.4L7.8 10Z M13.3 8.5L13.7 8.3L14 8.9L13.5 9.2Z";
var zc = "M4.3 1.2L4.6 1.4 M9.3 2.3L9.4 2.7 M13.9 1.1L14.3 .9 M2.1 4.3L2.5 4.2 M7.4 4.1L7.7 4.4 M14.2 5.4L14.3 5.8 M6.3 7.3L6.7 7.2 M2.9 7.4L3.1 7.7 M12.1 6.2L12.4 6.5 M4.5 9.1L4.8 9.3 M10.8 9.8L11.2 9.7 M.6 6.1L.8 5.8 M5.4 2.9L5.5 3 M10.3 4.9L10.4 5";
var Ac = "M3.2 .6L3.8 .8L3.2 1.1Z M11.3 1.1L11.9 .8L11.9 1.4Z M7.2 1.3L7.5 1.4 M14.3 .6L14.6 .8 M.8 1.5L1.1 1.3";
function Bc(Ed, Fd, Gd, Hd, Id, Jd, Kd) {
return '<pattern id="' + Ed + '" patternUnits="userSpaceOnUse" width="' + ka(Gd * Fd) + '" height="' + ka(Hd * Fd) + '">' + (Kd ? "" : '<rect width="' + ka(Gd * Fd) + '" height="' + ka(Hd * Fd) + '" fill="#e8e8e8"/>') +
'<g transform="scale(' + (Math.round(Fd * 1e7) / 1e7) + ')"><path d="' + Id + (Jd ? " " + Jd : "") + '" fill="none" stroke="#7d7d7d" stroke-width="0.07" style="stroke:#7d7d7d;fill:none"/></g></pattern>';
}
function Cc(Ed) {
var Fd = "", Gd = "";
((Ed && Ed.linhas) || []).forEach(function (Hd) { Fd += "M" + ka(Hd[0]) + " " + ka(Hd[1]) + "L" + ka(Hd[2]) + " " + ka(Hd[3]); });
((Ed && Ed.cortes) || []).forEach(function (Hd) { Gd += la(Hd.pts, !!Hd.fechado, Hd.arcos); });
if (!Fd && !Gd) return "";
return '<g class="d2-subj" opacity="0.5" style="pointer-events:none">' +
(Fd ? '<path d="' + Fd + '" fill="none" stroke-width="0.7" ' + ma + ' style="stroke:var(--d2-meiotom,#9aa0a6)"/>' : "") +
(Gd ? '<path d="' + Gd + '" fill="none" stroke-width="1" ' + ma + ' style="stroke:var(--d2-meiotom,#9aa0a6)"/>' : "") + "</g>";
}
function Dc(Ed, Fd, Gd) {
var Hd = a.DetalheCorte; if (!Ed || !Hd) return "";
function Id(Ld) { return ' stroke-width="' + nc(Ld, Gd) + '" ' + ma; }
function Jd(Ld, Md, Nd, Od, Pd, Qd, Rd) {
return '<rect x="' + ka(Ld) + '" y="' + ka(Nd) + '" width="' + ka(Md - Ld) + '" height="' + ka(Od - Nd) + '" fill="' + Pd + '" class="' + Rd + '"' + Id(Qd) + ' style="stroke:' + pc + '"/>';
}
var Kd = "";
(Ed.camadas || []).forEach(function (Ld) { Kd += Jd(Ld.x0, Ld.x1, Ld.y0, Ld.y1, Ld.nucleo ? "none" : "#ffffff", 0.18, Ld.nucleo ? "d2-det-nucleo" : "d2-det-camada"); });
if ((Ed.faixa || []).length) Kd += "<defs>" + Bc("d2p6-det-piso", Fd, 15, 2.2, Ac, "") + "</defs>";
(Ed.faixa || []).forEach(function (Ld) {
Kd += '<rect x="' + ka(Ld.x0) + '" y="' + ka(Ld.y0) + '" width="' + ka(Ld.x1 - Ld.x0) + '" height="' + ka(Ld.y1 - Ld.y0) + '" fill="url(#d2p6-det-piso)" class="d2-det-piso"' + Id(0.18) + ' style="stroke:#8c8c8c"/>';
});
(Ed.pontas || []).forEach(function (Ld) {
var Md = Hd.pontaSVG(Ld), Nd = cc(Ld.cor);
Kd += '<path d="' + Md.recuo + '" fill="#ffffff" stroke="none" class="d2-det-recuo"/>' +
'<path d="' + Md.lobo + '" fill="' + Nd + '" stroke="none" class="d2-det-lobo"/>' +
'<path d="' + Md.boca + '" fill="#ffffff" class="d2-det-boca"' + Id(0.25) + ' style="stroke:' + pc + '"/>' +
'<path d="' + Md.contorno + '" fill="none" class="d2-det-s"' + Id(0.25) + ' style="stroke:' + pc + '"/>';
});
(Ed.quebras || []).forEach(function (Ld) {
Kd += '<path d="' + la(Ld, false) + '" fill="none" class="d2-det-quebra" stroke-linejoin="miter"' + Id(0.5) + ' style="stroke:' + pc + '"/>';
});
return '<g class="d2-detalhe" style="pointer-events:none">' + Kd + "</g>";
}
function Ec(Ed, Fd) {
var Gd = {}, Hd = {}; if (O(Fd).cam) return Hd;
(Ed.cortes || []).forEach(function (Id) {
if (!Id.fechado || (Fd.convencao && Id.fase)) return;
var Jd = Id.k || "_"; if (/^OST_Walls/.test(Jd) && Jd.indexOf("|inst:") < 0) (Gd[Jd] = Gd[Jd] || []).push(Id);
});
if (Fd && i[Fd.parede]) Object.keys(Gd).forEach(function (Id) {
Gd[Id] = Gd[Id].filter(function (Jd) {
if (Jd.pts.length > 5 || Jd.arcos) return true; var Kd = Jd.pts.map(function (Od) { return Od[0]; }), Ld = Jd.pts.map(function (Od) { return Od[1]; }), Md = Math.max.apply(null, Kd) - Math.min.apply(null, Kd), Nd = Math.max.apply(null, Ld) - Math.min.apply(null, Ld);
return Math.min(Md, Nd) > kb || Math.max(Md, Nd) > 0.3 || !Gd[Id].some(function (Od) { return Od !== Jd && Od.u === Jd.u && Od.pts.length > 4; });
});
});
Object.keys(Gd).forEach(function (Id) { var Jd = hb(Gd[Id], Ed.p6Recorte, !!(Fd && i[Fd.parede])); if (Jd) Hd[Id] = Jd; });
return Hd;
}
function Fc(Ed, Fd, Gd, Hd) {
var Id = Fd.escala / 1000, Jd = Gd.estilos || {}, Kd = Gd.penas, Ld = {}, Md = {}, Nd = {}, Od = {}, Pd = "", Qd = Ec(Ed, Fd), Rd = {}, Sd = {}, Td = {};
function Ud(je) { return Jd[je] || Jd._ || { proj: 2, corte: 3, cor: "#000000", padrao: "continua", preench: "vazio" }; }
(Ed.linhas || []).forEach(function (je, ke) {
var le = (Ed.linhasK && Ed.linhasK[ke]) || "_";
Ld[le] = (Ld[le] || "") + "M" + ka(je[0]) + " " + ka(je[1]) + "L" + ka(je[2]) + " " + ka(je[3]);
});
(Ed.cortes || []).forEach(function (je) {
if (Fd.convencao && je.fase) return;
var ke = je.k || "_";
var le = /^OST_Walls/.test(ke) && ke.indexOf("|inst:") < 0, me = la(je.pts, !!je.fechado, je.arcos);
if (je.fechado) { Md[ke] = (Md[ke] || "") + me; if (je.semContorno) Td[ke] = 1; else Rd[ke] = (Rd[ke] || "") + me; }
else if (je.doRecorte && le) Sd[ke] = (Sd[ke] || "") + me;
else Nd[ke] = (Nd[ke] || "") + me;
});
Object.keys(Sd).forEach(function (je) { if (!Qd[je]) Nd[je] = (Nd[je] || "") + Sd[je]; });
function Vd(je, ke, le, me, ne, oe, pe) {
var qe = Qd[je], re = "", se = Math.min(ke, mc(Kd, pb, Fd));
if (qe.int && !(i[Fd.parede] && Fd.escala > p)) re += '<path d="' + qe.int + '" fill="none" class="d2-p6-divisa' + oe + '" data-cat="' + ja(je) + '" data-mm="' + se + '" stroke-width="' + nc(se, Kd) + '" ' + ma + ne + ' style="stroke:' + me + pe + '"/>';
if (qe.ext) re += '<path d="' + qe.ext + '" fill="none" class="d2-p6-contorno' + oe + '" data-cat="' + ja(je) + '" data-mm="' + ke + '" stroke-linecap="square" stroke-width="' + le + '" ' + ma + ne + ' style="stroke:' + me + pe + '"/>';
return re;
}
var Wd = "", Xd = -1;
function Yd() { if (Xd < 0) Xd = Wd.length; }
function Zd(je) {
var ke = Ud(je); if (ke.visivel === false || !Ld[je]) return;
var le = mc(Kd, ke.proj, Fd), me = oc(Gd.padroes, ke.padrao, Fd.escala), ne = Gd.padroes && Gd.padroes[ke.padrao];
Wd += '<path d="' + Ld[je] + '" class="d2-vista d2-p6-l" data-cat="' + ja(je) + '" data-mm="' + le + '" stroke-width="' + nc(le, Kd) + '" ' + ma +
(me ? pa(ne.mm, me) : "") + rc(ke) + ' style="stroke:' + tc(ke) + '"/>';
}
var _d = function (je) { return je.indexOf("|inst:") >= 0; };
Object.keys(Ld).sort(function (je, ke) { return wc(Ud(ke)) - wc(Ud(je)) || (je < ke ? -1 : je > ke ? 1 : 0); }).forEach(function (je) { if (!_d(je)) Zd(je); });
if (Hd) Wd += Hd;
var $d = {}, ae = !(Ed.instImagens && Ed.instImagens.length); Object.keys(Md).concat(Object.keys(Nd)).forEach(function (je) { $d[je] = 1; });
var be = function (je) { var ke = je.indexOf("|inst:"); return ke >= 0 ? je.slice(ke + 6) : i[Fd.parede] && /^OST_(Structural)?Columns/.test(je) ? "OST_Walls~" + je : je; };
Object.keys($d).sort(function (je, ke) { var le = _d(je) ? 1 : 0, me = _d(ke) ? 1 : 0; if (le !== me) return le - me; var ne = be(je), oe = be(ke); return ne < oe ? -1 : ne > oe ? 1 : (je < ke ? -1 : je > ke ? 1 : 0); }).forEach(function (je) {
if (_d(je)) Yd();
if (!ae && _d(je)) { ae = true; Wd += dc(Ed.instImagens, Ed.instClip); }
var ke = Ud(je); if (ke.visivel === false) return;
if (ke.oculto) {
if (Md[je]) Wd += '<path d="' + Md[je] + '" fill="#000" fill-opacity="0" stroke="none" class="d2-p6-alvo" data-cat="' + ja(je) + '"/>';
return;
}
var le = mc(Kd, ke.corte, Fd), me = nc(le, Kd), ne = vc(ke);
var oe = (Gd.preenchimentos || {})[ke.preench], pe = "none";
var qe = !!Ed.detalhe && ke.preench === "concreto";
if (qe) { ne = "#8c8c8c"; le = 0.18; me = nc(le, Kd); }
if ((Gd.nivelDetalhe !== "baixo" || ke.corCat) && oe && !(Ed.detalhe && ke.preench === "concreto")) {
if (oe.tipo === "solido") pe = ke.meioTom ? "#cfd3d8" : cc(ke.corPreench || oe.cor);
else if (oe.tipo === "padrao") {
var re = String(ke.preench) + (ke.meioTom ? "-mt" : (ke.corPreench ? "-c" + String(ke.corPreench).replace("#", "") : ""));
if (!Od[re]) { Od[re] = 1; Pd += xc(ke.preench, oe, Id, !!ke.meioTom, ke.corPreench); }
pe = "url(#d2p6-" + ja(re) + ")";
}
}
if (qe) { if (!Od._detConc) { Od._detConc = 1; Pd += Bc("d2p6-det-concreto", Id, 15, 10.6, yc, zc) + Bc("d2p6-det-concreto-s", Id, 15, 10.6, yc, zc, true); } pe = "url(#d2p6-det-concreto)"; }
var se = !qe ? r(Ed, Fd, ke, je) : null;
if (se) pe = s(se);
if (O(Fd).cam && /wall|parede/i.test(je)) pe = /\|fmt/.test(je) ? "url(#d2-hach-ex)" : "#ffffff";
if (Fd.corteForcado && !O(Fd).cam && /wall|parede/i.test(je)) {
pe = v(Fd.preenchimento);
if (g[Fd.preenchimento] && Fd.preenchimento !== "hachura" && !Od["_corte"]) { Od["_corte"] = 1; Pd += h(Fd.preenchimento, Id); }
}
if (Md[je]) Wd += '<path d="' + Md[je] + '" fill="' + pe + '" fill-rule="evenodd" class="d2-corte d2-p6-c" data-cat="' + ja(je) + '" data-mm="' + le + '" stroke-width="' + me + '" ' + ma + rc(ke) + (Qd[je] || Td[je] ? ' stroke-opacity="0"' : "") + ' style="stroke:' + ne + '"/>' + (Qd[je] ? Vd(je, le, me, ne, rc(ke), "", "") :
(Td[je] && Rd[je] ? '<path d="' + Rd[je] + '" fill="none" class="d2-corte d2-p6-c" data-cat="' + ja(je) + '" data-mm="' + le + '" stroke-width="' + me + '" ' + ma + rc(ke) + ' style="stroke:' + ne + '"/>' : ""));
if (Nd[je]) Wd += '<path d="' + Nd[je] + '" fill="none" class="d2-corte d2-p6-c" data-cat="' + ja(je) + '" data-mm="' + le + '" stroke-width="' + me + '" ' + ma + rc(ke) + ' style="stroke:' + ne + '"/>';
});
Yd();
if (!ae) { ae = true; Wd += dc(Ed.instImagens, Ed.instClip); }
Object.keys(Ld).sort(function (je, ke) { var le = be(je), me = be(ke); return le < me ? -1 : le > me ? 1 : 0; }).forEach(function (je) { if (_d(je)) Zd(je); });
if (Object.keys(Md).some(_d)) Object.keys(Md).sort().forEach(function (je) {
if (_d(je)) return; var ke = Ud(je); if (ke.visivel === false || ke.oculto) return;
var le = mc(Kd, ke.corte, Fd), me = nc(le, Kd), ne = vc(ke), oe = (Gd.preenchimentos || {})[ke.preench], pe = "none";
if (Ed.detalhe && ke.preench === "concreto") { ne = "#8c8c8c"; le = 0.18; me = nc(le, Kd); }
if (Gd.nivelDetalhe !== "baixo" && oe && oe.tipo === "padrao") { var qe = String(ke.preench) + (ke.meioTom ? "-mt" : (ke.corPreench ? "-c" + String(ke.corPreench).replace("#", "") : "")); if (Od[qe]) pe = "url(#d2p6-" + ja(qe) + ")"; }
if (Ed.detalhe && ke.preench === "concreto" && Od._detConc) pe = "url(#d2p6-det-concreto-s)";
var re = !Ed.detalhe ? r(Ed, Fd, ke, je) : null; if (re) pe = re.risco ? "url(#d2-nm-alv-s)" : "none";
Wd += '<path d="' + Md[je] + '" fill="' + pe + '" fill-opacity="' + (pe === "none" ? 0 : re ? 1 : 0.35) + '" fill-rule="evenodd" class="d2-corte d2-p6-sobre" data-cat="' + ja(je) + '" stroke-width="' + me + '" ' + ma + (Qd[je] || Td[je] ? ' stroke-opacity="0"' : "") + ' style="stroke:' + ne + ';pointer-events:none"/>' + (Qd[je] ? Vd(je, le, me, ne, "", " d2-p6-sobre", ";pointer-events:none") :
(Td[je] ? '<path d="' + (Rd[je] || "") + (Nd[je] || "") + '" fill="none" class="d2-corte d2-p6-sobre" data-cat="' + ja(je) + '" stroke-width="' + me + '" ' + ma + ' style="stroke:' + ne + ';pointer-events:none"/>' : ""));
});
var ce = function (je) { var ke = Ud(je); return je.indexOf("|fundo:") >= 0 && !(ke && ke.visivel === false); };
var de = "stroke-dasharray:" + ka(1.2 * Fd.escala / 1000 * 2) + " " + ka(0.8 * Fd.escala / 1000 * 2);
var ee = !Ed.detalhe && Object.keys(Md).concat(Object.keys(Ld)).some(function (je) { return _d(je) && Ud(je).visivel !== false; });
if (ee) Object.keys(Md).concat(Object.keys(Nd)).filter(function (je, ke, le) { return le.indexOf(je) === ke && ce(je); }).forEach(function (je) {
var ke = nc(mc(Kd, Ud(je).corte, Fd), Kd);
if (Md[je]) Wd += '<path d="' + Md[je] + '" fill="none" class="d2-p6-sobre-louca" data-cat="' + ja(je) + '" stroke-width="' + ke + '" ' + ma + ' style="stroke:#6b7280;' + de + ';pointer-events:none"/>';
if (Nd[je]) Wd += '<path d="' + Nd[je] + '" fill="none" class="d2-p6-sobre-louca" data-cat="' + ja(je) + '" stroke-width="' + ke + '" ' + ma + ' style="stroke:#6b7280;' + de + ';pointer-events:none"/>';
});
if (ee) Object.keys(Ld).filter(ce).forEach(function (je) {
var ke = Ud(je), le = nc(mc(Kd, ke.proj, Fd), Kd);
Wd += '<path d="' + Ld[je] + '" fill="none" class="d2-p6-sobre-louca" data-cat="' + ja(je) + '" stroke-width="' + le + '" ' + ma + ' style="stroke:#6b7280;' + de + ';pointer-events:none"/>';
});
var fe = "";
var ge = !!(Ed.blocos && Ed.blocos.length), he = !!(Ed.wf && Ed.wf.length);
var ie = Ed.tipo === "corte" && !!(Ed.alvMontagem && Ed.alvMontagem.corte && Ed.alvMontagem.corte.length);
if ((((ge || he) && Ed.tipo === "planta") || ie) && !Fd.convencao) {
fe = Wd.slice(Xd); Wd = Wd.slice(0, Xd);
if (ge || i[Fd.parede]) Object.keys(Md).sort().forEach(function (je) {
var ke = Ud(je); if (_d(je) || ke.visivel === false || ke.oculto || !/column|pilar/i.test(je)) return;
var le = q(Fd, "concreto", ke.meioTom);
var me = mc(Kd, ke.corte, Fd); if (le) me = Math.min(0.25, me);
fe += '<path d="' + Md[je] + '" fill="' + (le && ke.preench === "concreto" ? le.cor : "#8d8d8d") + '" fill-rule="evenodd" class="d2-corte d2-p6-c" data-cat="' + ja(je) + '" ' + (le ? 'data-mm="' + me + '" ' : "") + 'stroke-width="' + nc(me, Kd) + '" ' + ma + ' style="stroke:' + vc(ke) + '"/>';
});
}
return { defs: Pd, corpo: '<g class="d2-p6">' + Wd + "</g>", cima: fe };
}
function Gc(Ed, Fd, Gd, Hd) {
var Id = 4 * Fd, Jd = +Ed.x, Kd = +Ed.y, Ld = +(Ed.dir && Ed.dir[0]) || 0, Md = +(Ed.dir && Ed.dir[1]) || 1, Nd = Math.sqrt(Ld * Ld + Md * Md) || 1; Ld /= Nd; Md /= Nd;
var Od = -Md, Pd = Ld, Qd = [Jd + Ld * Id * 1.75, Kd + Md * Id * 1.75], Rd = [Jd + Od * Id * 0.98 + Ld * Id * 0.2, Kd + Pd * Id * 0.98 + Md * Id * 0.2], Sd = [Jd - Od * Id * 0.98 + Ld * Id * 0.2, Kd - Pd * Id * 0.98 + Md * Id * 0.2];
return '<g class="d2-p6-elev" data-d2-vista="' + ja(Ed.id) + '">' +
'<path d="M' + ka(Rd[0]) + " " + ka(Rd[1]) + "L" + ka(Qd[0]) + " " + ka(Qd[1]) + "L" + ka(Sd[0]) + " " + ka(Sd[1]) + 'Z" class="d2-marca-seta"/>' +
'<circle cx="' + ka(Jd) + '" cy="' + ka(Kd) + '" r="' + ka(Id) + '" stroke-width="' + Gd.marca + '" ' + ma + ' class="d2-marca-circ"/>' +
ra(Jd, Kd + Y(Hd, 1.1, 3) * Fd, X(Hd, 3) * Fd, ja(Ed.rotulo || ""), "d2-marca-tx", "middle") + "</g>";
}
function Hc(Ed, Fd, Gd, Hd) {
var Id = Math.min(Ed.x0, Ed.x1), Jd = Math.max(Ed.x0, Ed.x1), Kd = Math.min(Ed.y0, Ed.y1), Ld = Math.max(Ed.y0, Ed.y1), Md = Math.min(2.5 * Fd, (Jd - Id) / 4, (Ld - Kd) / 4), Nd = (Hd && Hd.letraMin ? 5 : 3.5) * Fd;
var Od = Jd + 7 * Fd, Pd = Kd - 7 * Fd, Qd = Ed.forma === "circulo" && Ed.circ && Ed.circ.r > 0 ? Ed.circ : null, Rd = "";
if (Qd) {
var Sd = 0.7071, Td = Qd.cx + Qd.r * Sd, Ud = Qd.cy - Qd.r * Sd;
Od = Td + 7 * Fd * Sd; Pd = Ud - 7 * Fd * Sd;
Rd += '<circle cx="' + ka(Qd.cx) + '" cy="' + ka(Qd.cy) + '" r="' + ka(Qd.r) + '" fill="none" stroke-width="' + Gd.marca + '" ' + ma + ' class="d2-p6-chamada-l"/>' +
'<line x1="' + ka(Td) + '" y1="' + ka(Ud) + '" x2="' + ka(Od - Nd * Sd) + '" y2="' + ka(Pd + Nd * Sd) + '" stroke-width="' + Gd.cota + '" ' + ma + ' class="d2-p6-chamada-l"/>';
} else {
Rd += '<rect x="' + ka(Id) + '" y="' + ka(Kd) + '" width="' + ka(Jd - Id) + '" height="' + ka(Ld - Kd) + '" rx="' + ka(Md) + '" ry="' + ka(Md) + '" fill="none" stroke-width="' + Gd.marca + '" ' + ma + ' class="d2-p6-chamada-l"/>' +
'<line x1="' + ka(Jd) + '" y1="' + ka(Kd) + '" x2="' + ka(Od - Nd * 0.7071) + '" y2="' + ka(Pd + Nd * 0.7071) + '" stroke-width="' + Gd.cota + '" ' + ma + ' class="d2-p6-chamada-l"/>';
}
Rd += '<circle cx="' + ka(Od) + '" cy="' + ka(Pd) + '" r="' + ka(Nd) + '" stroke-width="' + Gd.marca + '" ' + ma + ' class="d2-marca-circ"/>';
if (Ed.folha) {
Rd += '<line x1="' + ka(Od - Nd) + '" y1="' + ka(Pd) + '" x2="' + ka(Od + Nd) + '" y2="' + ka(Pd) + '" stroke-width="' + Gd.cota + '" ' + ma + ' class="d2-p6-chamada-l"/>' +
ra(Od, Pd - (Hd && Hd.letraMin ? 0.8 : 0.5) * Fd, X(Hd, 2.2) * Fd, ja(Ed.rotulo || ""), "d2-marca-tx", "middle") + ra(Od, Pd + (Hd && Hd.letraMin ? 0.8 + Hd.letraMin * 0.716 : 2.4) * Fd, X(Hd, 1.8) * Fd, ja(Ed.folha), "d2-marca-tx", "middle");
} else Rd += ra(Od, Pd + Y(Hd, 1.0, 2.8) * Fd, X(Hd, 2.8) * Fd, ja(Ed.rotulo || ""), "d2-marca-tx", "middle");
return '<g class="d2-p6-chamada' + (Qd ? " d2-p6-chamada-circ" : "") + '" data-d2-vista="' + ja(Ed.id) + '">' + Rd + "</g>";
}
function Ic(Ed, Fd, Gd) {
var Hd = Fd.escala / 1000, Id = "";
(Ed || []).forEach(function (Jd) {
if (!Jd) return;
if (Jd.tipo === "elevacao") Id += Gc(Jd, Hd, Gd, Fd);
else if (Jd.tipo === "chamada") Id += Hc(Jd, Hd, Gd, Fd);
else if (Jd.tipo === "corte" && Jd.a && Jd.b) Id += wa(Jd, Fd, Gd).replace('data-d2-corte="', 'data-d2-vista="');
else if (Jd.tipo === "recorte") Id += '<rect x="' + ka(Math.min(Jd.x0, Jd.x1)) + '" y="' + ka(Math.min(Jd.y0, Jd.y1)) + '" width="' + ka(Math.abs(Jd.x1 - Jd.x0)) + '" height="' + ka(Math.abs(Jd.y1 - Jd.y0)) +
'" fill="none" stroke-width="' + Gd.cota + '" ' + ma + qa([4, 1.5], Hd) + ' class="d2-p6-recorte"/>';
});
return '<g class="d2-p6-marcas">' + Id + "</g>";
}
function Jc(Ed, Fd, Gd) {
var Hd = { x0: Fd.x, y0: Fd.y, x1: Fd.x + Fd.w, y1: Fd.y + Fd.h }, Id = 9 * Gd;
function Jd(Kd, Ld, Md) { if (!isFinite(Kd) || !isFinite(Ld)) return; if (Kd - Md < Hd.x0) Hd.x0 = Kd - Md; if (Kd + Md > Hd.x1) Hd.x1 = Kd + Md; if (Ld - Md < Hd.y0) Hd.y0 = Ld - Md; if (Ld + Md > Hd.y1) Hd.y1 = Ld + Md; }
(Ed || []).forEach(function (Kd) {
if (!Kd) return;
if (Kd.tipo === "elevacao") Jd(+Kd.x, +Kd.y, Id);
else if (Kd.tipo === "chamada") { if (Kd.forma === "circulo" && Kd.circ) Jd(Kd.circ.cx + Kd.circ.r * 0.7071 + 5 * Gd, Kd.circ.cy - Kd.circ.r * 0.7071 - 5 * Gd, 5 * Gd); else Jd(Math.max(Kd.x0, Kd.x1) + 7 * Gd, Math.min(Kd.y0, Kd.y1) - 7 * Gd, 5 * Gd); Jd(Kd.x0, Kd.y0, 0); Jd(Kd.x1, Kd.y1, 0); }
else if (Kd.tipo === "corte" && Kd.a && Kd.b) { Jd(Kd.a[0], Kd.a[1], Id); Jd(Kd.b[0], Kd.b[1], Id); }
else if (Kd.tipo === "recorte") { Jd(Kd.x0, Kd.y0, Gd); Jd(Kd.x1, Kd.y1, Gd); }
});
return { x: Hd.x0, y: Hd.y0, w: Hd.x1 - Hd.x0, h: Hd.y1 - Hd.y0 };
}
var Kc = { IFCBEAM: 1, IFCMEMBER: 1, IFCCOLUMN: 1, IFCSTAIR: 1, IFCSTAIRFLIGHT: 1, IFCRAMP: 1, IFCRAMPFLIGHT: 1, IFCRAILING: 1 };
var Lc = { IFCPLATE: 1, IFCBUILDINGELEMENTPROXY: 1, IFCELEMENTASSEMBLY: 1, "": 1 };
var Mc = { nivel: "Até o nível de cima", altura: "Até uma altura do piso" };
var Nc = { fundo: "Marca · fundo", topo: "Marca · topo", ambos: "Marca · fundo e topo", nenhum: "Sem rótulo" };
var Oc = [2.38, 1.59], Pc = 2, Qc = "#000000", Rc = "var(--d2-tinta,#000000)", Sc = 1;
var Tc = [9, 6];
var Uc = 3;
var Vc = { IFCSLAB: "laje", IFCROOF: "cobertura", IFCWINDOW: "janela" };
var Wc = {
laje: { cor: "#000000", traco: [2.38, 1.59], dxf: "PROJECAO", rotulo: "Projeção da laje superior" },
cobertura: { cor: "#000000", traco: [2.38, 1.59], dxf: "PROJECAO", rotulo: "Projeção da cobertura", seta: "PROJEÇÃO DA COBERTURA" },
janela: { cor: "#000000", traco: [2.38, 1.59], dxf: "PROJECAO", rotulo: "Projeção da janela", texto: "PROJEÇÃO DA JANELA", retangulo: true },
bancada: { cor: "#000000", traco: [2.38, 1.59], dxf: "PROJECAO", rotulo: "Projeção da bancada", texto: "BANCADA" }
};
var Xc = { so: "Só cobertura e bancada", todas: "Todas (viga, laje, janela)" };
function Yc(Ed, Fd, Gd) {
if (Gd === "todas" || /^estrutur|^metal/.test(String(Fd || ""))) return Ed || [];
return (Ed || []).filter(function (Hd) { return Hd && (Hd.cat === "cobertura" || Hd.cat === "bancada"); });
}
function Zc(Ed, Fd) {
var Gd = []; (Fd || []).forEach(function (Kd) { Gd.push([Kd[0], Kd[1]], [Kd[2], Kd[3]]); });
var Hd = Gd.length > 2 ? kd({ u: Ed, t: "IFCFURNISHINGELEMENT", pts: Gd, cat: "bancada" }) : null; if (!Hd || !Hd.pts || Hd.pts.length < 3) return null;
function Id(Kd, Ld) {
for (var Md = 0; Md < Hd.pts.length; Md++) {
var Nd = Hd.pts[Md], Od = Hd.pts[(Md + 1) % Hd.pts.length], Pd = Od[0] - Nd[0], Qd = Od[1] - Nd[1], Rd = Pd * Pd + Qd * Qd || 1e-9, Sd = Math.max(0, Math.min(1, ((Kd - Nd[0]) * Pd + (Ld - Nd[1]) * Qd) / Rd)), Td = Nd[0] + Sd * Pd - Kd, Ud = Nd[1] + Sd * Qd - Ld;
if (Td * Td + Ud * Ud < 0.03 * 0.03) return true;
}
return false;
}
var Jd = []; Fd.forEach(function (Kd, Ld) { if (Id(Kd[0], Kd[1]) && Id(Kd[2], Kd[3]) && Id((Kd[0] + Kd[2]) / 2, (Kd[1] + Kd[3]) / 2)) Jd.push(Ld); });
return { item: Hd, tira: Jd };
}
var _c = 0.6;
function $c(Ed) { return Vc[String(Ed || "").toUpperCase()] || null; }
function ad(Ed, Fd, Gd, Hd) {
var Id = cd(Ed), Jd = null; if (!Id.on) return null;
Fd = +Fd || 0;
(Hd || []).forEach(function (Kd) { var Ld = Kd ? +Kd.y : NaN; if (isFinite(Ld) && Ld > Fd + 0.05 && (Jd == null || Ld < Jd)) Jd = Ld; });
if (Jd == null) return 1e6;
Jd += _c;
return Jd > Gd + 0.01 ? Math.round(Jd * 10000) / 10000 : null;
}
function bd(Ed) {
var Fd = {}; (Ed || []).forEach(function (Gd) { if (Gd && Gd.cat && Wc[Gd.cat]) Fd[Gd.cat] = 1; });
return ["laje", "cobertura", "janela", "bancada"].filter(function (Gd) { return Fd[Gd]; });
}
function cd(Ed) {
Ed = Ed || {};
var Fd = +Ed.altura, Gd = { on: Ed.on !== false && Ed.on !== "false" && Ed.on !== 0,
modo: Mc[Ed.modo] ? Ed.modo : "nivel",
altura: isFinite(Fd) && Fd > 0 ? Math.max(0.2, Math.min(50, Math.round(Fd * 1000) / 1000)) : Uc,
rotulo: Nc[Ed.rotulo] ? Ed.rotulo : "fundo" };
if (Ed.quais === "todas") Gd.quais = "todas";
return Gd;
}
function dd(Ed, Fd, Gd, Hd) {
var Id = cd(Ed), Jd = null; if (!Id.on) return null;
Fd = +Fd || 0;
if (Id.modo === "altura") Jd = Fd + Id.altura;
else {
(Hd || []).forEach(function (Kd) { var Ld = Kd ? +Kd.y : NaN; if (isFinite(Ld) && Ld > Fd + 0.05 && (Jd == null || Ld < Jd)) Jd = Ld; });
if (Jd == null) Jd = Fd + Uc;
}
return Jd > Gd + 0.01 ? Math.round(Jd * 10000) / 10000 : null;
}
function ed(Ed, Fd, Gd, Hd) {
var Id = 0.005;
if (Ed <= Gd + Id && Fd >= Gd - Id) return "cortado";
if (Fd < Gd) return "abaixo";
if (Hd != null && Ed < Hd - Id) return "acima";
return "fora";
}
function fd(Ed, Fd, Gd) {
var Hd = String(Ed || "").toUpperCase();
Fd = +Fd || 0; Gd = +Gd || 0;
if (Math.max(Fd, Gd) < 0.05) return false;
if (Kc[Hd]) return true;
if (Lc[Hd]) return Hd === "IFCPLATE" ? Fd >= 1.0 : (Fd >= 1.0 && Fd >= 3 * Gd);
return false;
}
function gd(Ed) { var Fd = String(Ed || "").toUpperCase(); return !!(Kc[Fd] || Lc[Fd]); }
function hd(Ed) {
var Fd = (Ed || []).filter(function (Md) { return Md && isFinite(Md[0]) && isFinite(Md[1]); }).map(function (Md) { return [Md[0], Md[1]]; });
Fd.sort(function (Md, Nd) { return Md[0] - Nd[0] || Md[1] - Nd[1]; });
var Gd = [];
Fd.forEach(function (Md) { if (!Gd.length || Math.abs(Gd[Gd.length - 1][0] - Md[0]) > 1e-9 || Math.abs(Gd[Gd.length - 1][1] - Md[1]) > 1e-9) Gd.push(Md); });
if (Gd.length < 3) return Gd;
function Hd(Md, Nd, Od) { return (Nd[0] - Md[0]) * (Od[1] - Md[1]) - (Nd[1] - Md[1]) * (Od[0] - Md[0]); }
var Id = [], Jd = [];
Gd.forEach(function (Md) { while (Id.length >= 2 && Hd(Id[Id.length - 2], Id[Id.length - 1], Md) <= 1e-12) Id.pop(); Id.push(Md); });
for (var Kd = Gd.length - 1; Kd >= 0; Kd--) { var Ld = Gd[Kd]; while (Jd.length >= 2 && Hd(Jd[Jd.length - 2], Jd[Jd.length - 1], Ld) <= 1e-12) Jd.pop(); Jd.push(Ld); }
Id.pop(); Jd.pop();
return Id.concat(Jd);
}
function id(Ed) { var Fd = 0, Gd = (Ed || []).length; for (var Hd = 0, Id = Gd - 1; Hd < Gd; Id = Hd++) Fd += (Ed[Id][0] + Ed[Hd][0]) * (Ed[Id][1] - Ed[Hd][1]); return Math.abs(Fd / 2); }
function jd(Ed) {
if (!Ed || !Ed.length) return null;
if (Ed.length < 3) {
var Fd = Ed[0], Gd = Ed[Ed.length - 1], Hd = Gd[0] - Fd[0], Id = Gd[1] - Fd[1], Jd = Math.sqrt(Hd * Hd + Id * Id);
return { cx: (Fd[0] + Gd[0]) / 2, cy: (Fd[1] + Gd[1]) / 2, ux: Jd > 1e-9 ? Hd / Jd : 1, uy: Jd > 1e-9 ? Id / Jd : 0, L: Jd, W: 0 };
}
var Kd = null;
for (var Ld = 0; Ld < Ed.length; Ld++) {
var Md = Ed[Ld], Nd = Ed[(Ld + 1) % Ed.length], Od = Nd[0] - Md[0], Pd = Nd[1] - Md[1], Qd = Math.sqrt(Od * Od + Pd * Pd);
if (Qd < 1e-9) continue;
var Rd = Od / Qd, Sd = Pd / Qd, Td = Infinity, Ud = -Infinity, Vd = Infinity, Wd = -Infinity;
Ed.forEach(function (_d) { var $d = _d[0] * Rd + _d[1] * Sd, ae = -_d[0] * Sd + _d[1] * Rd; if ($d < Td) Td = $d; if ($d > Ud) Ud = $d; if (ae < Vd) Vd = ae; if (ae > Wd) Wd = ae; });
var Xd = (Ud - Td) * (Wd - Vd);
if (!Kd || Xd < Kd.A - 1e-12) Kd = { A: Xd, ux: Rd, uy: Sd, s: (Td + Ud) / 2, t: (Vd + Wd) / 2, Ls: Ud - Td, Lt: Wd - Vd };
}
if (!Kd) return null;
var Yd = Kd.s * Kd.ux - Kd.t * Kd.uy, Zd = Kd.s * Kd.uy + Kd.t * Kd.ux;
if (Kd.Lt > Kd.Ls) return { cx: Yd, cy: Zd, ux: -Kd.uy, uy: Kd.ux, L: Kd.Lt, W: Kd.Ls };
return { cx: Yd, cy: Zd, ux: Kd.ux, uy: Kd.uy, L: Kd.Ls, W: Kd.Lt };
}
function kd(Ed) {
if (!Ed) return null;
var Fd = hd(Ed.pts), Gd = jd(Fd); if (!Gd) return null;
var Hd = Ed.cat && Wc[Ed.cat] ? Ed.cat : null;
if ((Ed.forcar || Hd) ? Math.max(Gd.L, Gd.W) < 0.05 : !fd(Ed.t, Gd.L, Gd.W)) return null;
var Id = { u: String(Ed.u || ""), t: String(Ed.t || ""), eixo: { cx: ka(Gd.cx), cy: ka(Gd.cy), ux: ka(Gd.ux), uy: ka(Gd.uy), L: ka(Gd.L), W: ka(Gd.W) },
fundo: Math.round((+Ed.fundo || 0) * 1000) / 1000, topo: Math.round((+Ed.topo || 0) * 1000) / 1000, marca: String(Ed.marca || "").slice(0, 24) };
if (Hd) {
Id.cat = Hd; Id.marca = "";
if (Ed.segs && Ed.segs.length && !Wc[Hd].retangulo) Id.segs = Ed.segs.map(function (Ld) { return [ka(Ld[0]), ka(Ld[1]), ka(Ld[2]), ka(Ld[3])]; });
else Id.pts = Fd.map(function (Ld) { return [ka(Ld[0]), ka(Ld[1])]; });
return Id;
}
var Jd = id(Fd), Kd = +Ed.areaBaixo || 0;
if (Ed.segs && Ed.segs.length && Kd > 1e-6 && Jd > Kd * 1.15) Id.segs = Ed.segs.map(function (Ld) { return [ka(Ld[0]), ka(Ld[1]), ka(Ld[2]), ka(Ld[3])]; });
else Id.pts = Fd.map(function (Ld) { return [ka(Ld[0]), ka(Ld[1])]; });
return Id;
}
function ld(Ed, Fd) {
Fd = Fd || {}; var Gd = Math.floor((Ed || []).length / 6); if (!Gd) return [];
var Hd = Infinity, Id = Infinity, Jd = -Infinity, Kd = -Infinity, Ld;
for (Ld = 0; Ld < Gd * 6; Ld += 2) { var Md = Ed[Ld], Nd = Ed[Ld + 1]; if (Md < Hd) Hd = Md; if (Md > Jd) Jd = Md; if (Nd < Id) Id = Nd; if (Nd > Kd) Kd = Nd; }
var Od = Math.max(Jd - Hd, Kd - Id); if (!(Od > 1e-6)) return [];
var Pd = Math.max(+Fd.celula || 0.02, Od / (+Fd.maxCelulas || 1200));
var Qd = Math.max(0, Math.round((Fd.abrir != null ? +Fd.abrir : 0) / Pd)), Rd = Qd + 2;
Hd -= Pd * Rd; Id -= Pd * Rd; var Sd = Math.ceil((Jd - Hd) / Pd) + Rd + 2, Td = Math.ceil((Kd - Id) / Pd) + Rd + 2, Ud = new Uint8Array(Sd * Td);
for (var Vd = 0; Vd < Gd; Vd++) {
var Wd = Vd * 6, Xd = [[Ed[Wd], Ed[Wd + 1]], [Ed[Wd + 2], Ed[Wd + 3]], [Ed[Wd + 4], Ed[Wd + 5]]];
var Yd = Math.min(Xd[0][1], Xd[1][1], Xd[2][1]), Zd = Math.max(Xd[0][1], Xd[1][1], Xd[2][1]);
var _d = Math.max(0, Math.ceil((Yd - Id) / Pd - 0.5)), $d = Math.min(Td - 1, Math.floor((Zd - Id) / Pd - 0.5));
for (var ae = _d; ae <= $d; ae++) {
var be = Id + (ae + 0.5) * Pd, ce = Infinity, de = -Infinity;
for (var ee = 0; ee < 3; ee++) {
var fe = Xd[ee], ge = Xd[(ee + 1) % 3];
if ((fe[1] <= be && ge[1] >= be) || (ge[1] <= be && fe[1] >= be)) {
if (Math.abs(ge[1] - fe[1]) < 1e-12) { ce = Math.min(ce, fe[0], ge[0]); de = Math.max(de, fe[0], ge[0]); }
else { var he = fe[0] + (be - fe[1]) * (ge[0] - fe[0]) / (ge[1] - fe[1]); if (he < ce) ce = he; if (he > de) de = he; }
}
}
if (de < ce) continue;
var ie = Math.max(0, Math.ceil((ce - Hd) / Pd - 0.5)), je = Math.min(Sd - 1, Math.floor((de - Hd) / Pd - 0.5));
for (var ke = ie; ke <= je; ke++) Ud[ae * Sd + ke] = 1;
}
}
if (Qd > 0) {
var le = new Uint8Array(Sd * Td), me, ne, oe, pe, qe = Qd;
var re = function (Ae, Be, Ce, De) {
for (oe = 0; oe < Td; oe++) for (ne = 0; ne < Sd; ne++) {
pe = De ? 1 : 0;
for (me = -qe; me <= qe; me++) {
var Ee = Ce ? ne + me : ne, Fe = Ce ? oe : oe + me, Ge = (Ee < 0 || Fe < 0 || Ee >= Sd || Fe >= Td) ? 0 : Ae[Fe * Sd + Ee];
if (De) { if (!Ge) { pe = 0; break; } } else if (Ge) { pe = 1; break; }
}
Be[oe * Sd + ne] = pe;
}
};
qe = 1; re(Ud, le, true, false); re(le, Ud, false, false); re(Ud, le, true, true); re(le, Ud, false, true);
qe = Qd;
re(Ud, le, true, true); re(le, Ud, false, true);
re(Ud, le, true, false); re(le, Ud, false, false);
}
function se(Ae, Be) { return Ae >= 0 && Be >= 0 && Ae < Sd && Be < Td && Ud[Be * Sd + Ae] === 1; }
var te = {}, ue = function (Ae, Be) { return Ae + "," + Be; };
function ve(Ae, Be, Ce, De) { var Ee = ue(Ae, Be); (te[Ee] = te[Ee] || []).push([Ce, De]); }
for (var we = 0; we < Td; we++) for (var xe = 0; xe < Sd; xe++) {
if (!se(xe, we)) continue;
if (!se(xe, we - 1)) ve(xe, we, xe + 1, we);
if (!se(xe + 1, we)) ve(xe + 1, we, xe + 1, we + 1);
if (!se(xe, we + 1)) ve(xe + 1, we + 1, xe, we + 1);
if (!se(xe - 1, we)) ve(xe, we + 1, xe, we);
}
var ye = [], ze = Pd * (+Fd.tolCelulas || 1.5);
Object.keys(te).forEach(function (Ae) {
while (te[Ae] && te[Ae].length) {
var Be = Ae.split(",").map(Number), Ce = Be, De = [], Ee = 0;
do {
De.push([Hd + Ce[0] * Pd, Id + Ce[1] * Pd]);
var Fe = te[ue(Ce[0], Ce[1])]; if (!Fe || !Fe.length) break;
Ce = Fe.pop();
} while ((Ce[0] !== Be[0] || Ce[1] !== Be[1]) && ++Ee < 2e6);
Object.keys(te).forEach(function (He) { if (te[He] && !te[He].length) delete te[He]; });
if (De.length >= 4) { var Ge = md(De, ze); if (Ge.length >= 3 && Math.abs(id(Ge)) > Pd * Pd * 4) ye.push(Ge); }
}
});
ye.sort(function (Ae, Be) { return Math.abs(id(Be)) - Math.abs(id(Ae)); });
return ye;
}
function md(Ed, Fd) {
var Gd = Ed.length, Hd = 0, Id = 0, Jd = -1, Kd;
for (Kd = 1; Kd < Gd; Kd++) { var Ld = Math.pow(Ed[Kd][0] - Ed[0][0], 2) + Math.pow(Ed[Kd][1] - Ed[0][1], 2); if (Ld > Jd) { Jd = Ld; Id = Kd; } }
function Md(Od, Pd, Qd) {
var Rd = Ed[Od], Sd = Ed[Pd % Gd], Td = Sd[0] - Rd[0], Ud = Sd[1] - Rd[1], Vd = Math.sqrt(Td * Td + Ud * Ud) || 1e-12, Wd = -1, Xd = -1;
for (var Yd = Od + 1; Yd < Pd; Yd++) { var Zd = Ed[Yd % Gd], _d = Math.abs((Zd[0] - Rd[0]) * Ud - (Zd[1] - Rd[1]) * Td) / Vd; if (_d > Xd) { Xd = _d; Wd = Yd; } }
if (Xd > Fd && Wd > 0) { Md(Od, Wd, Qd); Md(Wd, Pd, Qd); } else Qd.push(Rd);
}
var Nd = []; Md(Hd, Id, Nd); Md(Id, Gd, Nd);
return Nd.map(function (Od) { return [ka(Od[0]), ka(Od[1])]; });
}
var nd = [], od = { acertos: 0, erros: 0 };
function pd(Ed, Fd, Gd, Hd) {
var Id = Ed.length, Jd = 5381, Kd = 7919, Ld, Md;
for (Ld = 0; Ld < Id; Ld++) {
Md = Math.round(Ed[Ld] * 1e6) | 0;
Jd = (Jd * 31 + Md) | 0;
Kd = (Kd * 1000003 + Md + Ld) | 0;
}
return Id + "|" + Jd + "|" + Kd + "|" + String(Fd) + "|" + (+Gd) + "|" + (+Hd);
}
function qd(Ed, Fd) {
if (!Ed || !Fd || Ed.length !== Fd.length) return false;
for (var Gd = 0; Gd < Ed.length; Gd++) if (Ed[Gd] !== Fd[Gd]) return false;
return true;
}
function rd(Ed, Fd, Gd, Hd) {
var Id = pd(Ed, Fd, Gd, Hd), Jd;
for (Jd = 0; Jd < nd.length; Jd++) if (nd[Jd].ch === Id && qd(nd[Jd].t, Ed)) { od.acertos++; return nd[Jd].js === null ? null : JSON.parse(nd[Jd].js); }
od.erros++;
var Kd = sd(Ed, Fd, Gd, Hd);
nd.push({ ch: Id, t: Array.prototype.slice.call(Ed), js: Kd ? JSON.stringify(Kd) : null }); if (nd.length > 4) nd.shift();
return Kd;
}
function sd(Ed, Fd, Gd, Hd) {
var Id = ld(Ed, { abrir: 0.10 }); if (!Id.length) return null;
var Jd = [], Kd = [];
Id.forEach(function (Md) { for (var Nd = 0; Nd < Md.length; Nd++) { var Od = Md[Nd], Pd = Md[(Nd + 1) % Md.length]; Jd.push([Od[0], Od[1], Pd[0], Pd[1]]); Kd.push(Od); } });
var Ld = kd({ u: Fd || "cobertura", t: "IFCROOF", pts: Kd, segs: Jd, fundo: Gd, topo: Hd, cat: "cobertura" });
if (Ld) Ld.lacos = Id.length;
return Ld;
}
function td(Ed, Fd, Gd, Hd, Id, Jd) {
var Kd = Ed.segs || [], Ld = null, Md = 0, Nd = -1e9, Od = 0, Pd = 0, Qd = 0;
Kd.forEach(function (me) { Od += me[0]; Pd += me[1]; Qd++; });
if (!Qd) return ""; Od /= Qd; Pd /= Qd;
var Rd = 0, Sd = 0;
Kd.forEach(function (me) {
var ne = Math.sqrt(Math.pow(me[2] - me[0], 2) + Math.pow(me[3] - me[1], 2)); if (ne < 6 * Gd) return;
var oe = -(me[3] - me[1]) / ne, pe = (me[2] - me[0]) / ne, qe = (me[0] + me[2]) / 2, re = (me[1] + me[3]) / 2;
if ((qe - Od) * oe + (re - Pd) * pe < 0) { oe = -oe; pe = -pe; }
var se = (pe > 0.5 ? 2 : oe > 0.5 ? 1 : 0) * 1e6 + ne;
if (se > Nd) { Nd = se; Ld = me; Md = ne; Rd = oe; Sd = pe; }
});
if (!Ld) return "";
var Td = (Ld[2] - Ld[0]) / Md, Ud = (Ld[3] - Ld[1]) / Md, Vd = Rd, Wd = Sd;
var Xd = Ld[0] + (Ld[2] - Ld[0]) * 0.3, Yd = Ld[1] + (Ld[3] - Ld[1]) * 0.3;
if (Td < 0) { Td = -Td; Ud = -Ud; }
var Zd = 7 * Gd, _d = Xd + Vd * Zd + Td * Zd * 0.6, $d = Yd + Wd * Zd + Ud * Zd * 0.6;
var ae = _d >= Xd ? 1 : -1, be = String(Fd.seta).length * Hd * 0.62, ce = _d + ae * (be + 1.5 * Gd);
var de = 2.2 * Gd, ee = 0.8 * Gd, fe = Xd - _d, ge = Yd - $d, he = Math.sqrt(fe * fe + ge * ge) || 1; fe /= he; ge /= he;
var ie = Xd - fe * de - ge * ee, je = Yd - ge * de + fe * ee, ke = Xd - fe * de + ge * ee, le = Yd - ge * de - fe * ee;
return '<g class="d2-acima-seta" data-d2-proj-seta="' + Ed.cat + '"><path d="M' + ka(Xd) + " " + ka(Yd) + "L" + ka(_d) + " " + ka($d) + "L" + ka(ce) + " " + ka($d) + '" fill="none" stroke="' + Id + '" stroke-width="' + (+Jd || 1) + '" ' + ma + "/>" +
'<path d="M' + ka(Xd) + " " + ka(Yd) + "L" + ka(ie) + " " + ka(je) + "L" + ka(ke) + " " + ka(le) + 'Z" fill="' + Id + '" stroke="none"/>' +
ra(ae > 0 ? _d + 0.8 * Gd : _d - 0.8 * Gd, $d - 0.8 * Gd, Hd, ja(Fd.seta), "d2-acima-tx d2-proj-seta-tx", ae > 0 ? "start" : "end", 0, ' style="fill:' + Id + '"') + "</g>";
}
function ud(Ed, Fd) {
var Gd = Nc[Fd] ? Fd : "fundo"; if (Gd === "nenhum") return "";
var Hd = [];
if (Ed.marca) Hd.push(Ed.marca);
if (Gd === "fundo" || Gd === "ambos") Hd.push("fundo " + $(+Ed.fundo || 0));
if (Gd === "topo" || Gd === "ambos") Hd.push("topo " + $(+Ed.topo || 0));
return Hd.join(" · ");
}
var vd = { fina: 0.13, media: 0.18, grossa: 0.25 };
function wd(Ed, Fd, Gd, Hd, Id) {
var Jd = Gd * 0.62 * Hd / 2, Kd = Math.abs(Math.cos(Id)), Ld = Math.abs(Math.sin(Id)), Md = Jd * Kd + Hd * 0.45 * Ld, Nd = Jd * Ld + Hd * 0.45 * Kd, Od = Ed + Math.sin(Id) * Hd * 0.36, Pd = Fd - Math.cos(Id) * Hd * 0.36;
return [Od - Md, Pd - Nd, Od + Md, Pd + Nd];
}
function xd(Ed, Fd) {
var Gd = [];
(Fd || []).forEach(function (Hd, Id) { var Jd = ya(Ed[Id].off); Hd.caixas.forEach(function (Kd) { Gd.push([Kd[0] + Jd.dx, Kd[1] + Jd.dz, Kd[2] + Jd.dx, Kd[3] + Jd.dz]); }); });
return Gd;
}
var yd = 50, zd = "#6b7178", Ad = "var(--d2-t-piso,#6b7178)";
function Bd(Ed, Fd, Gd, Hd, Id, Jd, Kd) {
var Ld = null;
var Md = Fd.escala / 1000, Nd = qa(Oc, Md), Od = Gd.vista, Pd = ' data-mm="' + (vd[Fd.pena] || 0.18) + '"';
if (Id && Id.penas) { var Qd = mc(Id.penas, Sc, Fd); Od = nc(Qd, Id.penas); Pd = ' data-mm="' + Qd + '"'; }
var Rd = Fd.grafico ? zd : Qc, Sd = Fd.grafico ? Ad : Rc;
var Td = "", Ud = "", Vd = X(Fd, Pc) * Md, Wd = Fd.letraMin ? X(Fd, 2.5) * Md : Vd * 1.25;
(Ed || []).forEach(function (Xd) {
if (!Xd) return;
var Yd = "";
if (Xd.segs && Xd.segs.length) Xd.segs.forEach(function (me) { Yd += "M" + ka(me[0]) + " " + ka(me[1]) + "L" + ka(me[2]) + " " + ka(me[3]); });
else if (Xd.pts && Xd.pts.length >= 2) Yd = la(Xd.pts, Xd.pts.length > 2);
if (!Yd) return;
var Zd = Xd.cat ? Wc[Xd.cat] : null, _d = Zd ? (Fd.grafico ? Rd : Zd.cor) : (Xd.cor && /^#[0-9a-fA-F]{6}$/.test(Xd.cor) ? Xd.cor : (Fd.grafico ? Rd : null));
Td += '<path d="' + Yd + '" fill="none" stroke="' + (_d || Rd) + '" class="d2-acima-l' + (Zd ? " d2-acima-" + Xd.cat : "") + '" data-d2-acima="' + ja(Xd.u) + '"' + (Zd ? ' data-d2-proj="' + Xd.cat + '"' : "") + Pd + ' stroke-width="' + Od + '" ' + ma + (Zd ? qa(Zd.traco, Md) : Nd) + (_d ? ' style="stroke:' + (Zd || _d === Rd ? Sd : _d) + '"' : "") + "/>";
if (Zd && Zd.seta && Xd.segs && Xd.lacos) { Ud += td(Xd, Zd, Md, Wd, Sd, Od); return; }
if (Zd && !Zd.texto) return;
var $d = Zd ? Zd.texto : ud(Xd, Hd), ae = Xd.eixo; if (!$d || !ae) return;
if (!Zd && (Fd.letraMin || Fd.grafico) && Fd.escala > yd) return;
if (Zd && Fd.grafico && $d.length * Vd * 0.56 > (+ae.L || 0) + 2 * Md) return;
var be = Math.atan2(ae.uy, ae.ux) * 180 / Math.PI; if (be > 90.001) be -= 180; if (be <= -89.999) be += 180;
var ce = be * Math.PI / 180, de = Math.cos(ce), ee = Math.sin(ce), fe = -ee, ge = de, he = (+ae.W || 0) / 2 + 1.0 * Md + Vd * 0.8;
var ie = function (me) { var ne = wd(ae.cx + fe * me, ae.cy + ge * me, $d.length, Vd, ce); return (Jd || []).some(function (oe) { return ne[0] < oe[2] && oe[0] < ne[2] && ne[1] < oe[3] && oe[1] < ne[3]; }); };
var je = Xd.cat === "bancada" && Fd.grafico && Mb;
if (je) {
if (!Ld) Ld = Ja(Kd);
var ke = [he, -((+ae.W || 0) / 2 + 1.0 * Md + Vd * 0.1)].filter(function (me) { var ne = wd(ae.cx + fe * me, ae.cy + ge * me, $d.length, Vd, ce); return !Mb(ne, 1) && !Ld.algum(ne, function (oe) { return Da(oe, ne); }); });
if (!ke.length) return; he = ke[0];
Kb.push(wd(ae.cx + fe * he, ae.cy + ge * he, $d.length, Vd, ce));
} else if (ie(he)) { var le = -((+ae.W || 0) / 2 + 1.0 * Md + Vd * 0.1); if (!ie(le)) he = le; }
Ud += ra(ae.cx + fe * he, ae.cy + ge * he, Vd, ja($d), "d2-acima-tx", "middle", Math.abs(be) > 1e-6 ? ka(be) : 0,
Fd.letraMin && !je ? ' data-d2-peca="' + [ae.cx, ae.cy, ae.ux, ae.uy, ae.L, ae.W].map(function (me) { return ka(+me || 0); }).join(" ") + '"' : "");
});
if (!Td) return "";
return '<g class="d2-acima' + (Fd.grafico ? " d2-acima-cz" : "") + '">' + Td + (Ud ? '<g class="d2-acima-rot" fill="' + Rd + '">' + Ud + "</g>" : "") + "</g>";
}
var Cd = { TIPOS: Kc, MODOS: Mc, ROTULOS: Nc, TRACO_MM: Oc, TRACO_PX: Tc, TEXTO_MM: Pc, PENA_RA: Sc, COR: Qc, PAPEL_MM: vd,
PROJ: Vc, PROJ_ESTILO: Wc, projCat: $c, soPedidas: Yc, QUAIS: Xc, bancada: Zc, topoCob: ad, projPresentes: bd, svgLegenda: ac,
cfg: cd, topo: dd, classificar: ed, elegivel: fd, tipoPode: gd, casco: hd, area: id, retMin: jd, peca: kd, cobertura: rd, coberturaStat: function () { return od; }, coberturaMemoLimpar: function () { nd.length = 0; od.acertos = 0; od.erros = 0; }, contornoDeTriangulos: ld, texto: ud, svg: Bd };
var Dd = {
numerosEscada: Bb, palavraEscada: Cb, svgEscadas: Fb,
ESTILOS_VISTA: G, FASE_SVG: ub, Acima: Cd, TRACO_PX_POR_MM: na, tracoPx: oa, tracoAttr: pa, tracoK: qa,
PENAS: b, FATOR_PENA: c, fatorPena: d, CONVENCOES: D, CONV_REFORMA: E, CONV_CD: F, PREENCHIMENTOS: e, MARCAS_COTA: z, UNIDADES: A, ESCALAS: B, ESQUEMAS: C,
estiloPadrao: V, normEstilo: W, svgEleRef: gc,
fmtNum: Z, fmtMedida: _, fmtCota: $, agrupar: aa,
caixa: ca, PALETA_COTA: w, opcoesCor: x, escolherCor: y, cotas: ia, niveisDaVista: Pa, layoutNiveis: Qa, chaveNivel: Oa, svg: Za, svgWoodFrame: tb, bordasCamadas: db, semDentes: rb, dentesDe: qb, PAREDES_FOLHA: i, paredeFolha: q, paredeDaChave: r, camadasFolha: u, fechaFrestas: jb, PASSO_RISCO: m, pontosPorta: yb, arcoPorta: zb, proximaLetra: ic, escalaQueCabe: hc, cotaAlinhada: ta,
DENTRO_DO_COMODO: Ob,
P6: { corDeCorte: uc, colunaEscala: kc, penaMm: lc, penaEf: mc, px: nc, traco: oc, corpo: Fc, marcas: Ic, caixa: Jc, padrao: xc, paredes: Ec }
};
a.Desenho2D = Dd;
if (typeof module !== "undefined" && module.exports) module.exports = Dd;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
