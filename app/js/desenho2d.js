/*RA:aebaeb2a14f388328900f9e8d7241e20:10b4d4bcda10b2cf83c6aa2b2c763d1b*/
(function (a) {
"use strict";
var b = {
fina: { rotulo: "Fina", corte: 1.32, vista: 0.5, cota: 0.5, marca: 0.5 },
media: { rotulo: "Média", corte: 1.89, vista: 0.68, cota: 0.68, marca: 0.68 },
grossa: { rotulo: "Grossa", corte: 2.65, vista: 0.95, cota: 0.95, marca: 0.95 }
};
var c = { fina: 0.7, media: 1, grossa: 1.4 };
function d(od) { return c[od] || 1; }
var e = {
hachura: "Hachura diagonal 45°", cruzada: "Hachura cruzada", concreto: "Concreto (pontos e triângulos)", tijolo: "Tijolo",
cinza: "Cinza sólido", preto: "Preto sólido", vazio: "Branco (vazio, só contorno)", solido: "Sólido escuro"
};
var f = { solido: "#3a3a3a", preto: "#111111", cinza: "#cfd3d8" };
var g = { hachura: "d2-hach", cruzada: "d2-hach-x", concreto: "d2-hach-c", tijolo: "d2-hach-t" };
function h(od, pd) {
var qd = "#000000", rd = function (sd) { return ia(sd * pd); };
if (od === "cruzada") return '<pattern id="d2-hach-x" patternUnits="userSpaceOnUse" width="' + rd(2.4) + '" height="' + rd(2.4) + '" patternTransform="rotate(45)">' +
'<line x1="0" y1="0" x2="0" y2="' + rd(2.4) + '" stroke="' + qd + '" stroke-width="' + rd(0.16) + '"/><line x1="0" y1="0" x2="' + rd(2.4) + '" y2="0" stroke="' + qd + '" stroke-width="' + rd(0.16) + '"/></pattern>';
if (od === "concreto") return '<pattern id="d2-hach-c" patternUnits="userSpaceOnUse" width="' + rd(4) + '" height="' + rd(4) + '">' +
'<circle cx="' + rd(0.9) + '" cy="' + rd(1.1) + '" r="' + rd(0.22) + '" fill="' + qd + '"/><circle cx="' + rd(3.1) + '" cy="' + rd(3) + '" r="' + rd(0.18) + '" fill="' + qd + '"/>' +
'<polygon points="' + rd(2.5) + "," + rd(0.5) + " " + rd(3.4) + "," + rd(1.5) + " " + rd(1.9) + "," + rd(1.6) + '" fill="none" stroke="' + qd + '" stroke-width="' + rd(0.14) + '"/>' +
'<polygon points="' + rd(0.6) + "," + rd(2.6) + " " + rd(1.5) + "," + rd(2.4) + " " + rd(1.1) + "," + rd(3.5) + '" fill="none" stroke="' + qd + '" stroke-width="' + rd(0.14) + '"/></pattern>';
if (od === "tijolo") return '<pattern id="d2-hach-t" patternUnits="userSpaceOnUse" width="' + rd(4) + '" height="' + rd(2.4) + '">' +
'<line x1="0" y1="0" x2="' + rd(4) + '" y2="0" stroke="' + qd + '" stroke-width="' + rd(0.14) + '"/><line x1="0" y1="' + rd(1.2) + '" x2="' + rd(4) + '" y2="' + rd(1.2) + '" stroke="' + qd + '" stroke-width="' + rd(0.14) + '"/>' +
'<line x1="0" y1="0" x2="0" y2="' + rd(1.2) + '" stroke="' + qd + '" stroke-width="' + rd(0.14) + '"/><line x1="' + rd(2) + '" y1="' + rd(1.2) + '" x2="' + rd(2) + '" y2="' + rd(2.4) + '" stroke="' + qd + '" stroke-width="' + rd(0.14) + '"/></pattern>';
return "";
}
var i = {
cinza: { rotulo: "Cinza com hachura fina", alv: "#dcdcdc", risco: "#a6a6a6", conc: "#9a9a9a", alvMt: "#efefef", concMt: "#d9d9d9" },
lisa: { rotulo: "Cinza liso", alv: "#c9c9c9", risco: null, conc: "#858585", alvMt: "#ebebeb", concMt: "#d9d9d9" },
preta: { rotulo: "Preto cheio", alv: "#1c1c1c", risco: null, conc: "#1c1c1c", alvMt: "#c4c4c4", concMt: "#c4c4c4" },
branca: { rotulo: "Branca com hachura fina", alv: "#ffffff", risco: "#5a5a5a", conc: "#a6a6a6", alvMt: "#ffffff", concMt: "#e2e2e2" }
};
var j = { alvenaria: 1, bloco: 1, celular: 1 }, k = { concreto: 1 }, l = { argamassa: 1, ceramica: 1 }, m = 1.6 , n = 0.13, o = 50, p = 25;
function q(od, pd, qd) {
var rd = od && i[od.parede]; if (!rd) return null;
if (k[pd]) return { cor: qd ? rd.concMt : rd.conc, risco: null };
if (!j[pd]) return null;
return { cor: qd ? rd.alvMt : rd.alv, risco: !qd && rd.risco && od.escala <= o ? rd.risco : null };
}
function r(od, pd, qd, rd) {
if (!qd || qd.corCat || qd.corPreench || O(pd).cam) return null; if (pd.corteForcado && /wall|parede/i.test(rd)) return null;
return q(pd, qd.preench, qd.meioTom || (od.tipo === "planta" && !/column|pilar|wall/i.test(rd)));
}
function s(od) { return od.risco ? "url(#d2-nm-alv)" : od.cor; }
function t(od, pd) {
var qd = q(od, "alvenaria"); if (!qd || !qd.risco) return "";
var rd = ia(m * pd);
return '<pattern id="d2-nm-alv" patternUnits="userSpaceOnUse" width="' + rd + '" height="' + rd + '" patternTransform="rotate(45)"><rect width="' + rd + '" height="' + rd + '" fill="' + qd.cor + '"/>' +
'<line x1="0" y1="0" x2="0" y2="' + rd + '" stroke="' + qd.risco + '" stroke-width="' + ia(n * pd) + '" style="stroke:' + qd.risco + '"/></pattern>' +
'<pattern id="d2-nm-alv-s" patternUnits="userSpaceOnUse" width="' + rd + '" height="' + rd + '" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="' + rd + '" stroke="' + qd.risco + '" stroke-width="' + ia(n * pd) + '" style="stroke:' + qd.risco + '"/></pattern>';
}
function u(od, pd) {
if (!pd || !i[pd.parede] || O(pd).cam) return null;
var qd = { resto: [], corpos: [], uniao: [] };
od.forEach(function (rd) {
var sd = (rd.itens || []).filter(function (vd) { return vd.k === "camada" && vd.hach !== "fino"; }), td = null;
sd.forEach(function (vd) { if (!td && (j[vd.hach] || k[vd.hach])) td = k[vd.hach] ? "concreto" : "alvenaria"; });
if (!td || !sd.every(function (vd) { return j[vd.hach] || k[vd.hach] || l[vd.hach]; })) { qd.resto.push(rd); qd.uniao.push(rd); return; }
var ud = pd.escala > p;
sd.forEach(function (vd) { if (ud || !l[vd.hach]) qd.corpos.push({ id: rd.id, mat: l[vd.hach] || j[vd.hach] ? (l[vd.hach] ? td : "alvenaria") : "concreto", pts: vd.pts }); });
if (!ud) qd.resto.push({ id: rd.id, camadas: rd.camadas, itens: (rd.itens || []).filter(function (vd) { return !(j[vd.hach] || k[vd.hach]); }) });
qd.uniao.push({ itens: sd.map(function (vd) { var wd = {}; Object.keys(vd).forEach(function (xd) { wd[xd] = vd[xd]; }); if (ud) { wd.camada = "corpo"; wd.hach = td; } return wd; }) });
});
if (pd.escala > p) gb(qd);
return qd;
}
function v(od) { return f[od] || (g[od] ? "url(#" + g[od] + ")" : "none"); }
var w = [["", "Padrão (preto)"], ["#111111", "Preto"], ["#d00000", "Vermelho"], ["#0b5fff", "Azul"], ["#1f8a3b", "Verde"]];
function x(od) {
var pd = w.map(function (rd) { return { id: rd[0], rotulo: rd[1] }; }), qd = String(od || "").toLowerCase();
if (qd && !pd.some(function (rd) { return rd.id === qd; })) pd.push({ id: qd, rotulo: "Personalizada (" + qd + ")" });
return pd;
}
function y(od, pd) {
if (typeof document === "undefined") return false;
var qd = document.createElement("input"); qd.type = "color"; qd.value = /^#[0-9a-fA-F]{6}$/.test(String(od || "")) ? od : "#d00000";
qd.style.cssText = "position:fixed;left:-100px;top:-100px;opacity:0";
qd.addEventListener("change", function () { try { pd(String(qd.value).toLowerCase()); } finally { if (qd.parentNode) qd.parentNode.removeChild(qd); } });
qd.addEventListener("blur", function () { setTimeout(function () { if (qd.parentNode) qd.parentNode.removeChild(qd); }, 400); });
document.body.appendChild(qd); qd.click(); return true;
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
function O(od) { var pd = (od && G[od.estiloVista]) || {}; return od && od.visual ? (pd.piso ? { piso: 1 } : {}) : pd; }
var P = null, Q = 1;
function R() {
if (a.BimVisual) return a.BimVisual;
if (typeof window === "undefined" && typeof require === "function") { try { return require("./bimvisual.js"); } catch (od) { return null; } }
return null;
}
function S(od) { var pd = od && od.visual ? R() : null; var qd = pd && pd.ler ? pd.ler(od.visual, od.visualTipo, od.visualTudo) : null; return qd && +od.letraMin > 0 ? pd.comLetra(qd, +od.letraMin) : qd; }
var T = /^(IFC(WALL|COLUMN|BEAM|SLAB|ROOF|STAIR|RAMP|RAILING|FOOTING|PILE|MEMBER|PLATE|CURTAINWALL|DOOR|WINDOW|COVERING|BUILDINGELEMENTPART)|PAREDE|PILAR|VIGA|LAJE)/i;
function U() {
return { escala: 50, pena: "media", preenchimento: "hachura", cotas: true, marcaCota: "obliquo",
textoCota: 3, unidade: "m", casas: 2, cotaParcial: true, niveis: true, marcasCorte: true, titulo: true,
identAmbiente: true, esquemaCores: "nenhum",
convencao: "padrao",
corteForcado: false,
corCotas: "",
niveisOcultos: [] };
}
function V(od) {
var pd = U(), qd = {};
Object.keys(pd).forEach(function (ud) { qd[ud] = (od && od[ud] != null) ? od[ud] : pd[ud]; });
if (!b[qd.pena]) qd.pena = "media";
if (!e[qd.preenchimento]) qd.preenchimento = "hachura";
if (!z[qd.marcaCota]) qd.marcaCota = "obliquo";
if (!A[qd.unidade]) qd.unidade = "m";
qd.escala = Math.max(1, +qd.escala || 50);
qd.textoCota = Math.max(1, Math.min(6, +qd.textoCota || 3));
qd.casas = Math.max(0, Math.min(3, Math.round(+qd.casas)));
if (isNaN(qd.casas)) qd.casas = 2;
qd.cotas = !!qd.cotas; qd.cotaParcial = !!qd.cotaParcial; qd.niveis = !!qd.niveis; qd.marcasCorte = !!qd.marcasCorte; qd.titulo = !!qd.titulo;
qd.identAmbiente = qd.identAmbiente !== false && qd.identAmbiente !== "false";
if (!C[qd.esquemaCores]) qd.esquemaCores = "nenhum";
if (!D[qd.convencao]) qd.convencao = "padrao";
if (qd.convencao === "padrao") delete qd.convencao;
if (od && +od.letraMin > 0) { qd.letraMin = Math.min(6, +od.letraMin); qd.textoCota = Math.max(qd.textoCota, qd.letraMin); }
if (od && i[od.parede]) qd.parede = od.parede;
if (od && +od.afastaCota > 0) { qd.afastaCota = +od.afastaCota; qd.penaCotaMm = +od.penaCotaMm || 0.18; qd.penaTiqueMm = +od.penaTiqueMm || 0.18; }
if (od && od.grafico) qd.grafico = 1;
qd.corteForcado = qd.corteForcado === true || qd.corteForcado === "true"; if (!qd.corteForcado) delete qd.corteForcado;
qd.corCotas = /^#[0-9a-fA-F]{6}$/.test(String(qd.corCotas || "")) ? String(qd.corCotas).toLowerCase() : ""; if (!qd.corCotas) delete qd.corCotas;
qd.niveisOcultos = Array.isArray(qd.niveisOcultos) ? qd.niveisOcultos.filter(function (ud) { return typeof ud === "string" && ud; }).slice(0, 400) : []; if (!qd.niveisOcultos.length) delete qd.niveisOcultos;
if (od && G[od.estiloVista]) qd.estiloVista = od.estiloVista;
if (od && od.estiloEscolhido === true) qd.estiloEscolhido = true;
if (od && (od.caimentoTelha === true || od.caimentoTelha === false)) qd.caimentoTelha = od.caimentoTelha;
if (od && (od.blocosPlanta === "1" || od.blocosPlanta === "2" || od.blocosPlanta === "12")) qd.blocosPlanta = od.blocosPlanta;
if (od && (od.blocosCotas === true || od.blocosCotas === "sim")) qd.blocosCotas = true;
if (od && (od.blocosGraute === true || od.blocosGraute === "sim")) qd.blocosGraute = true;
if (od && (od.telaAmarracao === false || od.telaAmarracao === "nao")) qd.telaAmarracao = false;
if (od && (od.alvMontagem === true || od.alvMontagem === "true" || od.alvMontagem === "sim")) qd.alvMontagem = true;
if (od && (od.marcaEsquadrias === true || od.marcaEsquadrias === false)) qd.marcaEsquadrias = od.marcaEsquadrias;
if (od && (od.setaEscoamento === true || od.setaEscoamento === false)) qd.setaEscoamento = od.setaEscoamento;
if (od && (od.cotaFundo === true || od.cotaFundo === false)) qd.cotaFundo = od.cotaFundo;
if (od && od.visual) {
var rd = R();
if (rd && rd.existe(od.visual)) {
qd.visual = od.visual; qd.visualTipo = { planta: 1, corte: 1, elevacao: 1 }[od.visualTipo] ? od.visualTipo : "planta"; if (od.visualTudo === true) qd.visualTudo = true; if (od.visualCotas === true || od.visualCotas === false) qd.visualCotas = od.visualCotas;
var sd = rd.ler(qd.visual, qd.visualTipo), td = "visual:" + qd.visual; i[td] = rd.parede(sd); qd.parede = td; qd.grafico = 1; delete qd.corteForcado;
qd.corCotas = sd.cota.cor; qd.marcaCota = sd.cota.marca; qd.textoCota = Math.max(sd.cota.texto, qd.letraMin || 0); if (sd.cota.unidade) { qd.unidade = sd.cota.unidade; qd.casas = sd.cota.casas != null ? sd.cota.casas : qd.casas; }
if (!(qd.visualCotas != null ? qd.visualCotas : sd.cota.ver)) qd.cotas = false; if (!(qd.visualCotas != null ? qd.visualCotas : sd.nivel.ver)) qd.niveis = false;
}
}
["eleComoProjeto", "eleEletrodutos", "eleFiacao", "eleTextos"].forEach(function (ud) { if (od && (od[ud] === true || od[ud] === false)) qd[ud] = od[ud]; });
return qd;
}
function W(od, pd) { return od && od.letraMin > pd ? od.letraMin : pd; }
function X(od, pd, qd) { return od && od.letraMin > qd ? od.letraMin * 0.358 : pd; }
function Y(od, pd) {
var qd = (Math.round(od * Math.pow(10, pd)) / Math.pow(10, pd)).toFixed(pd);
var rd = qd.charAt(0) === "-"; if (rd) qd = qd.slice(1);
var sd = qd.split("."), td = sd[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (rd ? "-" : "") + td + (sd[1] ? "," + sd[1] : "");
}
function Z(od, pd) {
var qd = V(pd);
if (qd.unidade === "cm") return Y(od * 100, qd.casas > 1 ? 0 : qd.casas);
if (qd.unidade === "mm") return Y(od * 1000, 0);
return Y(od, qd.casas);
}
function _(od) { return (od > 0.0005 ? "+" : od < -0.0005 ? "" : "±") + Y(Math.abs(od) < 0.0005 ? 0 : od, 2); }
function $(od, pd) {
var qd = od.slice().sort(function (td, ud) { return td - ud; }), rd = [], sd = [];
qd.forEach(function (td) {
if (sd.length && td - sd[sd.length - 1] > pd) { rd.push(aa(sd)); sd = []; }
sd.push(td);
});
if (sd.length) rd.push(aa(sd));
return rd;
}
function aa(od) { var pd = 0; od.forEach(function (qd) { pd += qd; }); return pd / od.length; }
function ba(od) {
var pd = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
function qd(rd, sd) { if (rd < pd.x0) pd.x0 = rd; if (rd > pd.x1) pd.x1 = rd; if (sd < pd.y0) pd.y0 = sd; if (sd > pd.y1) pd.y1 = sd; }
(od.cortes || []).forEach(function (rd) { (rd.pts || []).forEach(function (sd) { qd(sd[0], sd[1]); }); });
(od.linhas || []).forEach(function (rd) { qd(rd[0], rd[1]); qd(rd[2], rd[3]); });
(od.portas || []).forEach(function (rd) { rb(rd).forEach(function (sd) { qd(sd[0], sd[1]); }); });
(od.acima || []).forEach(function (rd) {
if (!rd) return;
(rd.pts || []).forEach(function (sd) { qd(sd[0], sd[1]); });
(rd.segs || []).forEach(function (sd) { qd(sd[0], sd[1]); qd(sd[2], sd[3]); });
});
if (pd.x0 === Infinity) return null;
return pd;
}
function ca(od, pd, qd, rd) {
var sd = [], td = qd ? (ba({ cortes: od.cortes }) || ba(od)) : null, ud = rd || 0.8;
(od.cortes || []).forEach(function (vd) {
if (td) {
var wd = Infinity, xd = -Infinity, yd = Infinity, zd = -Infinity;
(vd.pts || []).forEach(function (Jd) { if (Jd[0] < yd) yd = Jd[0]; if (Jd[0] > zd) zd = Jd[0]; if (Jd[1] < wd) wd = Jd[1]; if (Jd[1] > xd) xd = Jd[1]; });
if (qd === "cima" && wd > td.y0 + ud) return;
if (qd === "baixo" && xd < td.y1 - ud) return;
if (qd === "esq" && yd > td.x0 + ud) return;
if (qd === "dir" && zd < td.x1 - ud) return;
}
var Ad = vd.pts || [], Bd = Ad.length, Cd = vd.fechado ? Bd : Bd - 1;
for (var Dd = 0; Dd < Cd; Dd++) {
var Ed = Ad[Dd], Fd = Ad[(Dd + 1) % Bd];
var Gd = Math.abs(Fd[0] - Ed[0]), Hd = Math.abs(Fd[1] - Ed[1]), Id = Math.sqrt(Gd * Gd + Hd * Hd);
if (Id < 0.05) continue;
if (pd === "x" && Gd < 0.012) sd.push((Ed[0] + Fd[0]) / 2);
if (pd === "y" && Hd < 0.012) sd.push((Ed[1] + Fd[1]) / 2);
}
});
return $(sd, 0.015);
}
var da = 10;
function ea(od) {
var pd = od.map(function (zd) {
var Ad = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
(zd.pts || []).forEach(function (Bd) { if (Bd[0] < Ad.x0) Ad.x0 = Bd[0]; if (Bd[0] > Ad.x1) Ad.x1 = Bd[0]; if (Bd[1] < Ad.y0) Ad.y0 = Bd[1]; if (Bd[1] > Ad.y1) Ad.y1 = Bd[1]; });
return Ad;
}), qd = pd.map(function (zd, Ad) { return Ad; });
function rd(zd) { while (qd[zd] !== zd) { qd[zd] = qd[qd[zd]]; zd = qd[zd]; } return zd; }
var sd = pd.map(function (zd, Ad) { return Ad; }).filter(function (zd) { return pd[zd].x0 !== Infinity; }).sort(function (zd, Ad) { return pd[zd].x0 - pd[Ad].x0; });
for (var td = 0; td < sd.length; td++) {
var ud = sd[td];
for (var vd = td + 1; vd < sd.length; vd++) {
var wd = sd[vd];
if (pd[wd].x0 - da > pd[ud].x1) break;
if (pd[ud].y0 - da <= pd[wd].y1 && pd[wd].y0 - da <= pd[ud].y1) qd[rd(wd)] = rd(ud);
}
}
var xd = {}, yd = [];
od.forEach(function (zd, Ad) { if (pd[Ad].x0 === Infinity) return; var Bd = rd(Ad); if (!xd[Bd]) { xd[Bd] = []; yd.push(xd[Bd]); } xd[Bd].push(zd); });
return yd;
}
function fa(od, pd) {
var qd = { x0: pd.x0, y0: pd.y0, x1: pd.x1, y1: pd.y1 }, rd = da / 2;
function sd(td) {
var ud = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
td.forEach(function (vd) { if (vd[0] < ud.x0) ud.x0 = vd[0]; if (vd[0] > ud.x1) ud.x1 = vd[0]; if (vd[1] < ud.y0) ud.y0 = vd[1]; if (vd[1] > ud.y1) ud.y1 = vd[1]; });
if (ud.x0 === Infinity || ud.x0 > pd.x1 + rd || ud.x1 < pd.x0 - rd || ud.y0 > pd.y1 + rd || ud.y1 < pd.y0 - rd) return;
if (ud.x0 < qd.x0) qd.x0 = ud.x0; if (ud.x1 > qd.x1) qd.x1 = ud.x1; if (ud.y0 < qd.y0) qd.y0 = ud.y0; if (ud.y1 > qd.y1) qd.y1 = ud.y1;
}
(od.linhas || []).forEach(function (td) { if (td) sd([[td[0], td[1]], [td[2], td[3]]]); });
(od.portas || []).forEach(function (td) { sd(rb(td)); });
(od.acima || []).forEach(function (td) {
if (!td) return;
var ud = (td.pts || []).slice(); (td.segs || []).forEach(function (vd) { ud.push([vd[0], vd[1]], [vd[2], vd[3]]); });
sd(ud);
});
return qd;
}
function ga(od, pd, qd) {
var rd = V(pd), sd = ba(od), td = [];
if (!sd || !rd.cotas) return td;
if (od.detalhe) return td;
var ud = [], vd = qd || (Ha(od, rd) ? Ga(od.esquadrias, od.portas, rd.escala / 1000, od.cortes, rd) : []);
vd.forEach(function (Od, Pd) { var Qd = wa(od.esquadrias[Pd] && od.esquadrias[Pd].off); Od.caixas.forEach(function (Rd) { ud.push([Rd[0] + Qd.dx, Rd[1] + Qd.dz, Rd[2] + Qd.dx, Rd[3] + Qd.dz]); }); });
var wd = function (Od) { return !!(Od && (Od.inst || (Od.k && String(Od.k).indexOf("|inst:") >= 0))); };
var xd = function (Od) { return wd(Od) || (!!Od && /^IFC(DOOR|WINDOW)/i.test(String(Od.ifc || Od.t || ""))); };
if ((od.cortes || []).some(xd)) { var yd = od; od = {}; Object.keys(yd).forEach(function (Od) { od[Od] = yd[Od]; }); od.cortes = (yd.cortes || []).filter(function (Od) { return !xd(Od); }); }
var zd = rd.escala / 1000, Ad = (rd.letraMin ? 10 : 7) * zd, Bd = 9 * zd;
var Cd = Bd;
function Dd(Od, Pd, Qd, Rd) {
var Sd = 0, Td = Od === "h" ? 0 : 1, Ud = Od === "h" ? 1 : 0;
ud.forEach(function (Vd) { if (Vd[Td + 2] < Qd || Vd[Td] > Rd || Pd - Vd[Ud] > 30 * zd) return; Sd = Math.max(Sd, Pd - Vd[Ud]); });
return Sd;
}
function Ed(Od, Pd, Qd, Rd, Sd, Td, Ud, Vd) {
Bd = Cd;
if (ud.length && Rd < 0 && Vd == null) Bd = Math.max(Cd, Dd(Od, Qd, Td, Ud) + 2.2 * zd);
var Wd = Qd + Rd * ((Vd != null ? Vd * zd : Bd) + Ad * Sd);
if (Pd.length >= 3 && rd.cotaParcial && Pd.length <= 80) {
for (var Xd = 0; Xd + 1 < Pd.length; Xd++) {
var Yd = Pd[Xd], Zd = Pd[Xd + 1];
if (Zd - Yd < 0.04) continue;
td.push({ eixo: Od, a: Yd, b: Zd, base: Qd, linha: Wd, valor: Zd - Yd, parcial: true });
}
Wd = Qd + Rd * (Bd + Ad * (Sd + 1));
}
if (Ud - Td > 0.02) td.push({ eixo: Od, a: Td, b: Ud, base: Qd, linha: Wd, valor: Ud - Td, parcial: false });
}
if (od.tipo === "corte") {
var Fd = null;
(od.niveis || []).forEach(function (Od) { if (Od.y >= sd.y0 - 0.01 && Od.y <= sd.y1 + 0.01 && (Fd == null || Od.y > Fd)) Fd = Od.y; });
var Gd = Fd != null ? Fd : sd.y1;
var Hd = [sd.x0, sd.x1], Id = null;
if (rd.grafico && Fd != null && sd.y1 - Gd < 2.5) Id = ba({ cortes: (od.cortes || []).filter(function (Od) { return !/^IFC(FURNISHING|BUILDINGELEMENTPROXY|GEOGRAPHIC|SITE)/i.test(String(Od.ifc || Od.t || "")); }) });
if (Id && Id.x1 - Id.x0 > 1) Ed("h", [Id.x0, Id.x1], sd.y1, +1, 0, Id.x0, Id.x1, 6);
else Ed("h", $(Hd, 0.015), Gd, +1, 0, sd.x0, sd.x1, Fd != null ? 12 : null);
var Jd = ca(od, "y", "dir", 1.5).filter(function (Od) { return Od <= Gd + 0.01; });
(od.niveis || []).forEach(function (Od) { if (Od.y >= sd.y0 - 0.01 && Od.y <= Gd + 0.01) Jd.push(Od.y); });
Jd = $(Jd.concat([sd.y0, Gd]), 0.03);
Ed("v", Jd, sd.x1, +1, 0, sd.y0, Gd);
} else {
var Kd = ea(od.cortes || []);
if (Kd.length <= 1) {
var Ld = ba({ cortes: od.cortes }) || sd;
var Md = $(ca(od, "x", "cima", 0.8).concat([Ld.x0, Ld.x1]), 0.015);
Ed("h", Md, sd.y0, -1, 0, Ld.x0, Ld.x1);
var Nd = $(ca(od, "y", "esq", 0.8).concat([Ld.y0, Ld.y1]), 0.015);
Ed("v", Nd, sd.x0, -1, 0, Ld.y0, Ld.y1);
} else Kd.forEach(function (Od) {
var Pd = { cortes: Od }, Qd = ba(Pd);
if (!Qd) return;
var Rd = fa(od, Qd);
if (Qd.x1 - Qd.x0 >= 1) {
var Sd = $(ca(Pd, "x", "cima", 0.8).concat([Qd.x0, Qd.x1]), 0.015);
Ed("h", Sd, Rd.y0, -1, 0, Qd.x0, Qd.x1);
}
if (Qd.y1 - Qd.y0 >= 1) {
var Td = $(ca(Pd, "y", "esq", 0.8).concat([Qd.y0, Qd.y1]), 0.015);
Ed("v", Td, Rd.x0, -1, 0, Qd.y0, Qd.y1);
}
});
}
return td;
}
function ha(od) { return String(od == null ? "" : od).replace(/[&<>"]/g, function (pd) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[pd]; }); }
function ia(od) { return Math.round(od * 10000) / 10000; }
function ja(od, pd, qd) {
if (!od || od.length < 2) return "";
var rd = "M" + ia(od[0][0]) + " " + ia(od[0][1]);
if (!qd) { for (var sd = 1; sd < od.length; sd++) rd += "L" + ia(od[sd][0]) + " " + ia(od[sd][1]); return rd + (pd ? "Z" : ""); }
var td = od.length, ud = pd ? td : td - 1, vd = 0;
while (vd < ud) {
var wd = qd[vd], xd = wd && wd.n > 0 ? wd.n : 1, yd = (vd + xd) % td, zd = od[yd];
if (wd && wd.r > 0) rd += "A" + ia(wd.r) + " " + ia(wd.r) + " 0 " + (wd.grande ? 1 : 0) + " " + (wd.horario ? 1 : 0) + " " + ia(zd[0]) + " " + ia(zd[1]);
else if (!(pd && yd === 0)) rd += "L" + ia(zd[0]) + " " + ia(zd[1]);
vd += xd;
}
return rd + (pd ? "Z" : "");
}
var ka = 'vector-effect="non-scaling-stroke"';
var la = 5 / 3;
function ma(od) {
return (od || []).map(function (pd) { var qd = Math.abs(+pd || 0) * la; return Math.round(Math.max(1, qd) * 1000) / 1000; }).join(" ");
}
function na(od, pd) { return ' stroke-dasharray="' + ma(od) + '" data-traco="' + pd + '"'; }
function oa(od, pd) { return na(od, od.map(function (qd) { return ia(qd * pd); }).join(" ")); }
function pa(od, pd, qd, rd, sd, td, ud, vd) {
var wd = qd / 100;
return '<text x="0" y="0" font-size="100"' + (td ? ' text-anchor="' + td + '"' : "") +
' transform="translate(' + ia(od) + " " + ia(pd) + ")" + (ud ? " rotate(" + ud + ")" : "") + " scale(" + (Q !== 1 ? (Math.round(wd * Q * 1e7) / 1e7) + " " : "") + (Math.round(wd * 1e7) / 1e7) + ')" class="' + sd + '"' + (vd || "") + ">" + rd + "</text>";
}
function qa(od, pd, qd, rd) {
var sd = pd.escala / 1000, td = pd.textoCota * sd, ud = 3 * sd, vd = 2 * sd, wd = 1.5 * sd;
var xd = pd.corCotas ? ' style="stroke:' + pd.corCotas + '"' : "", yd = pd.corCotas ? ' style="fill:' + pd.corCotas + '"' : "";
var zd = pd.afastaCota > 0 ? +pd.afastaCota : 0.8, Ad = pd.afastaCota > 0 ? ' data-mm="' + pd.penaCotaMm + '"' : "", Bd = pd.afastaCota > 0 ? ' data-mm="' + pd.penaTiqueMm + '"' : "";
var Cd = "", Dd = ha(Z(od.valor, pd)), Ed = (od.a + od.b) / 2, Fd = od.linha >= od.base ? 1 : -1;
var Gd = String(Z(od.valor, pd)).length * td * 0.56, Hd = Gd + td * 0.5 > Math.abs(od.b - od.a), Id = Math.max(od.a, od.b), Jd = Math.min(od.a, od.b);
var Kd = null;
if (Hd && rd) {
var Ld = od.eixo + "|" + Math.round(od.linha * 1e4) + "|2", Md = rd[Ld] || (rd[Ld] = []), Nd = td * 0.25;
if (!Md.some(function (de) { return Ed - Gd / 2 - Nd < de[1] && Ed + Gd / 2 + Nd > de[0]; })) {
Md.push([Ed - Gd / 2, Ed + Gd / 2]); Hd = false;
Kd = Fd < 0 ? -(ud + 0.4 * sd) : ud + 0.4 * sd + td * 0.716;
} else if (pd.afastaCota > 0) {
for (var Od = 0; Od < 2 && Hd; Od++) {
var Pd = od.eixo + "|" + Math.round(od.linha * 1e4) + "|o" + Od, Qd = rd[Pd] || (rd[Pd] = []);
if (Qd.some(function (de) { return Ed - Gd / 2 - Nd < de[1] && Ed + Gd / 2 + Nd > de[0]; })) continue;
Qd.push([Ed - Gd / 2, Ed + Gd / 2]); Hd = false; var Rd = 1.6 * sd + Od * td * 1.15;
Kd = Fd < 0 ? Rd + td * 0.716 : -Rd;
}
}
}
if (Hd) Ed = Id + ud + td * 0.4 + Gd / 2;
var Sd = false, Td = od.eixo + "|" + Math.round(od.linha * 1e4), Ud = td * 0.3;
if (rd && Kd === null) {
var Vd = rd[Td] || (rd[Td] = []);
var Wd = function (de) { return Vd.some(function (ee) { return de - Gd / 2 - Ud < ee[1] && de + Gd / 2 + Ud > ee[0]; }); };
if (Hd && Wd(Ed)) {
var Xd = Jd - ud - td * 0.4 - Gd / 2;
if (!Wd(Xd)) Ed = Xd;
else if (pd.letraMin) { Ed = (od.a + od.b) / 2; Hd = false; Sd = true; Kd = Fd < 0 ? -(ud + 0.4 * sd) : ud + 0.4 * sd + td * 0.716; }
else { var Yd = Ed; for (var Zd = 0; Zd < 40 && Wd(Yd); Zd++) Yd += Gd * 0.5 + Ud; Ed = Yd; }
}
if (!Sd) Vd.push([Ed - Gd / 2, Ed + Gd / 2]);
}
var _d = yd; if (pd.letraMin) _d += ' data-d2-alvo="' + (od.eixo === "h" ? ia((od.a + od.b) / 2) + " " + ia(od.linha) : ia(od.linha) + " " + ia((od.a + od.b) / 2)) + '"';
function $d(de, ee, fe, ge, he, ie) { return '<line x1="' + ia(de) + '" y1="' + ia(ee) + '" x2="' + ia(fe) + '" y2="' + ia(ge) + '" stroke-width="' + he + '"' + (ie || Ad) + " " + ka + xd + "/>"; }
function ae(de, ee, fe) {
if (pd.marcaCota === "ponto") return '<circle cx="' + ia(de) + '" cy="' + ia(ee) + '" r="' + ia(0.7 * sd) + '" class="d2-cota-pt"' + yd + "/>";
if (pd.marcaCota === "seta") {
var ge = 2.6 * sd, he = 0.9 * sd, ie = Math.cos(fe), je = Math.sin(fe);
var ke = [de - ie * ge - je * he, ee - je * ge + ie * he], le = [de - ie * ge + je * he, ee - je * ge - ie * he];
return '<path d="M' + ia(de) + " " + ia(ee) + "L" + ia(ke[0]) + " " + ia(ke[1]) + "L" + ia(le[0]) + " " + ia(le[1]) + 'Z" class="d2-cota-pt"' + yd + "/>";
}
return $d(de - wd * 0.7071, ee + wd * 0.7071, de + wd * 0.7071, ee - wd * 0.7071, qd.marca, Bd);
}
if (od.eixo === "h") {
var be = od.linha;
Cd += $d(od.a, od.base + Fd * vd, od.a, be + Fd * ud, qd.cota) + $d(od.b, od.base + Fd * vd, od.b, be + Fd * ud, qd.cota);
Cd += $d(od.a - (pd.marcaCota === "obliquo" ? ud : 0), be, od.b + (pd.marcaCota === "obliquo" ? ud : 0), be, qd.cota);
if (Hd) Cd += Ed > Id ? $d(Id, be, Ed + Gd / 2, be, qd.cota) : $d(Ed - Gd / 2, be, Jd, be, qd.cota);
Cd += ae(od.a, be, Math.PI) + ae(od.b, be, 0);
Cd += pa(Ed, Kd === null ? be - zd * sd : be + Kd, td, Dd, "d2-cota-tx", "middle", 0, _d);
} else {
var ce = od.linha;
Cd += $d(od.base + Fd * vd, od.a, ce + Fd * ud, od.a, qd.cota) + $d(od.base + Fd * vd, od.b, ce + Fd * ud, od.b, qd.cota);
Cd += $d(ce, od.a - (pd.marcaCota === "obliquo" ? ud : 0), ce, od.b + (pd.marcaCota === "obliquo" ? ud : 0), qd.cota);
if (Hd) Cd += Ed > Id ? $d(ce, Id, ce, Ed + Gd / 2, qd.cota) : $d(ce, Ed - Gd / 2, ce, Jd, qd.cota);
Cd += ae(ce, od.a, -Math.PI / 2) + ae(ce, od.b, Math.PI / 2);
Cd += pa(Kd === null ? ce - zd * sd : ce + Kd, Ed, td, Dd, "d2-cota-tx", "middle", -90, _d);
}
return '<g class="d2-cota' + (od.parcial ? " d2-parcial" : "") + '">' + Cd + "</g>";
}
function ra(od, pd, qd) {
var rd = od.b[0] - od.a[0], sd = od.b[1] - od.a[1], td = Math.sqrt(rd * rd + sd * sd); if (!(td > 1e-6)) return "";
var ud = pd.escala / 1000, vd = pd.textoCota * ud, wd = rd / td, xd = sd / td, yd = sd / td, zd = -rd / td, Ad = +od.off || 0, Bd = Ad >= 0 ? 1 : -1, Cd = 2.1213 * ud, Dd = 2 * ud, Ed = 3 * ud;
var Fd = [od.a[0] + yd * Ad, od.a[1] + zd * Ad], Gd = [od.b[0] + yd * Ad, od.b[1] + zd * Ad];
var Hd = pd.corCotas ? ' style="stroke:' + pd.corCotas + '"' : "", Id = pd.corCotas ? ' style="fill:' + pd.corCotas + '"' : "";
function Jd(Rd, Sd, Td, Ud, Vd) { return '<line x1="' + ia(Rd) + '" y1="' + ia(Sd) + '" x2="' + ia(Td) + '" y2="' + ia(Ud) + '" stroke-width="' + Vd + '" ' + ka + Hd + "/>"; }
var Kd = Jd(od.a[0] + yd * Dd * Bd, od.a[1] + zd * Dd * Bd, Fd[0] + yd * Ed * Bd, Fd[1] + zd * Ed * Bd, qd.cota) +
Jd(od.b[0] + yd * Dd * Bd, od.b[1] + zd * Dd * Bd, Gd[0] + yd * Ed * Bd, Gd[1] + zd * Ed * Bd, qd.cota) +
(pd.marcaCota === "obliquo" ? Jd(Fd[0] - wd * Ed, Fd[1] - xd * Ed, Gd[0] + wd * Ed, Gd[1] + xd * Ed, qd.cota) : Jd(Fd[0], Fd[1], Gd[0], Gd[1], qd.cota));
[[Fd, -1], [Gd, 1]].forEach(function (Rd) {
var Sd = Rd[0], Td = Rd[1];
if (pd.marcaCota === "ponto") { Kd += '<circle cx="' + ia(Sd[0]) + '" cy="' + ia(Sd[1]) + '" r="' + ia(0.7 * ud) + '" class="d2-cota-pt"' + Id + "/>"; return; }
if (pd.marcaCota === "seta") {
var Ud = 2.6 * ud, Vd = 0.9 * ud, Wd = wd * Td, Xd = xd * Td;
var Yd = [Sd[0] - Wd * Ud - Xd * Vd, Sd[1] - Xd * Ud + Wd * Vd], Zd = [Sd[0] - Wd * Ud + Xd * Vd, Sd[1] - Xd * Ud - Wd * Vd];
Kd += '<path d="M' + ia(Sd[0]) + " " + ia(Sd[1]) + "L" + ia(Yd[0]) + " " + ia(Yd[1]) + "L" + ia(Zd[0]) + " " + ia(Zd[1]) + 'Z" class="d2-cota-pt"' + Id + "/>"; return;
}
Kd += Jd(Sd[0] - (wd + yd) * Cd * 0.5, Sd[1] - (xd + zd) * Cd * 0.5, Sd[0] + (wd + yd) * Cd * 0.5, Sd[1] + (xd + zd) * Cd * 0.5, qd.marca);
});
var Ld = Math.atan2(xd, wd) * 180 / Math.PI; if (Ld >= 89) Ld -= 180; else if (Ld < -91) Ld += 180;
var Md = Ld * Math.PI / 180, Nd = Math.sin(Md), Od = -Math.cos(Md);
var Pd = (Fd[0] + Gd[0]) / 2 + Nd * 0.8 * ud, Qd = (Fd[1] + Gd[1]) / 2 + Od * 0.8 * ud;
Kd += pa(Pd, Qd, vd, ha(Z(od.valor != null ? od.valor : td, pd)), "d2-cota-tx", "middle", ia(Ld), Id);
return '<g class="d2-cota d2-cota-modelo"' + (od.id != null ? ' data-cm="' + ha(String(od.id)) + '"' : "") + ">" + Kd + "</g>";
}
function sa(od, pd, qd, rd) {
rd = rd || {}; var sd = "";
function td(vd) { return ' data-mm="' + vd + '" stroke-width="' + ia(vd * L) + '" ' + ka; }
function ud(vd) { return ' style="fill:' + (vd.f || "none") + ";stroke:" + (vd.c && vd.w ? vd.c : "none") + '"'; }
od.forEach(function (vd) {
var wd, xd;
if (vd.l) {
wd = pd(vd.l[0], vd.l[1]); xd = pd(vd.l[2], vd.l[3]);
if (vd.reto) { var yd = (wd[0] + xd[0]) / 2, zd = (wd[1] + xd[1]) / 2, Ad = Math.abs(vd.l[2] - vd.l[0]) * qd / 2; wd = [yd - Ad, zd]; xd = [yd + Ad, zd]; }
sd += '<line x1="' + ia(wd[0]) + '" y1="' + ia(wd[1]) + '" x2="' + ia(xd[0]) + '" y2="' + ia(xd[1]) + '"' + td(vd.w || 0.13) + (vd.tr ? oa(vd.tr, qd) : "") + ' class="' + (rd.l || "d2-vs-l") + '" style="stroke:' + vd.c + '"/>'; }
else if (vd.p) sd += '<path d="M' + vd.p.map(function (Bd) { wd = pd(Bd[0], Bd[1]); return ia(wd[0]) + " " + ia(wd[1]); }).join("L") + 'Z"' + (vd.c && vd.w ? td(vd.w) : "") + ' class="' + (rd.p || "d2-vs-p") + '"' + ud(vd) + "/>";
else if (vd.o) { wd = pd(vd.o[0], vd.o[1]); sd += '<circle cx="' + ia(wd[0]) + '" cy="' + ia(wd[1]) + '" r="' + ia(vd.o[2] * qd) + '"' + (vd.c && vd.w ? td(vd.w) : "") + ' class="' + (rd.o || "d2-vs-o") + '"' + ud(vd) + "/>"; }
else if (vd.t != null && vd.t !== "") {
wd = pd(vd.x, vd.y);
sd += pa(wd[0], wd[1] + (vd.meio ? vd.h * 0.358 : vd.acima ? -vd.h * 0.22 : vd.abaixo ? vd.h * 0.93 : 0) * qd, vd.h * qd, ha(vd.t), (rd.t || "d2-vs-t") + (vd.b ? " d2-vs-b" : ""), vd.an || "start", 0, (vd.b ? ' font-weight="bold"' : "") + ' style="fill:' + vd.c + (vd.halo ? "" : ";stroke:none") + '"');
}
});
return sd;
}
function ta(od, pd, qd, rd) {
var sd = Math.abs(od[1] - pd[1]) < 0.02, td = sd ? 0 : 1; if (!sd && Math.abs(od[0] - pd[0]) > 0.02) return od;
var ud = od[td] > pd[td] ? 1 : -1, vd = od.slice(), wd = null;
qd.forEach(function (xd) {
if (xd.eixo !== (sd ? "v" : "h") || od[1 - td] < xd.a || od[1 - td] > xd.b || (xd.linha - pd[td]) * ud <= 0) return;
if ((od[td] - xd.linha) * ud < -40 * rd || (od[td] - xd.linha) * ud > 4 * rd) return;
if (wd == null || (xd.linha - wd) * ud > 0) wd = xd.linha;
});
if (wd != null) vd[td] = ud > 0 ? Math.max(od[td], wd + 5 * rd) : Math.min(od[td], wd - 5 * rd);
return vd;
}
function ua(od, pd, qd, rd) {
var sd = pd.escala / 1000, td = 4 * sd, ud = od.a, vd = od.b;
if (pd.grafico && rd && rd.length) { ud = ta(ud, vd, rd, sd); vd = ta(vd, ud, rd, sd); }
var wd = vd[0] - ud[0], xd = vd[1] - ud[1], yd = Math.sqrt(wd * wd + xd * xd) || 1, zd = wd / yd, Ad = xd / yd;
var Bd = (od.olhar && od.olhar[0]) || -Ad, Cd = (od.olhar && od.olhar[1]) || zd;
if (P) {
var Dd = R(), Ed = P.secao, Fd = '<line x1="' + ia(ud[0]) + '" y1="' + ia(ud[1]) + '" x2="' + ia(vd[0]) + '" y2="' + ia(vd[1]) + '" data-mm="' + Ed.pena + '" stroke-width="' + ia(Ed.pena * L) + '" ' + ka + oa(Ed.traco, sd) + ' class="d2-eixo" style="stroke:' + Ed.cor + '"/>';
[[ud, -1, "ini"], [vd, 1, "fim"]].forEach(function (Hd) { Fd += sa(Dd.secao(P, od, Hd[2]), function (Id, Jd) { return [Hd[0][0] + (zd * Hd[1] * Id + Bd * Jd) * sd, Hd[0][1] + (Ad * Hd[1] * Id + Cd * Jd) * sd]; }, sd, { t: "d2-marca-tx", o: "d2-marca-circ", p: "d2-marca-seta", l: "d2-eixo" }); });
return '<g class="d2-marca" data-d2-corte="' + ha(od.id) + '">' + Fd + "</g>";
}
var Gd = '<line x1="' + ia(ud[0]) + '" y1="' + ia(ud[1]) + '" x2="' + ia(vd[0]) + '" y2="' + ia(vd[1]) + '" stroke-width="' + qd.marca + '" ' + ka + oa([8, 1.5, 1, 1.5], sd) + ' class="d2-eixo"/>';
[ud, vd].forEach(function (Hd, Id) {
var Jd = Hd[0] - (Id ? -1 : 1) * zd * td * 1.2, Kd = Hd[1] - (Id ? -1 : 1) * Ad * td * 1.2;
var Ld = [Jd + Bd * td * 1.9, Kd + Cd * td * 1.9], Md = [Jd + zd * td * 0.9, Kd + Ad * td * 0.9], Nd = [Jd - zd * td * 0.9, Kd - Ad * td * 0.9];
Gd += '<path d="M' + ia(Md[0]) + " " + ia(Md[1]) + "L" + ia(Ld[0]) + " " + ia(Ld[1]) + "L" + ia(Nd[0]) + " " + ia(Nd[1]) + 'Z" class="d2-marca-seta"/>';
Gd += '<circle cx="' + ia(Jd) + '" cy="' + ia(Kd) + '" r="' + ia(td) + '" stroke-width="' + qd.marca + '" ' + ka + ' class="d2-marca-circ"/>';
Gd += pa(Jd, Kd + X(pd, 1.1, 3.2) * sd, W(pd, 3.2) * sd, ha(od.letra), "d2-marca-tx", "middle");
});
return '<g class="d2-marca" data-d2-corte="' + ha(od.id) + '">' + Gd + "</g>";
}
function va(od, pd, qd) {
var rd = pd.escala / 1000, sd = 6 * rd, td = "#c00000", ud = "";
od.forEach(function (vd) {
var wd = vd.centro.x, xd = vd.centro.z, yd = vd.sentido.x, zd = vd.sentido.z;
var Ad = wd - yd * sd, Bd = xd - zd * sd, Cd = wd + yd * sd, Dd = xd + zd * sd, Ed = 2.2 * rd, Fd = 0.9 * rd;
var Gd = Cd - yd * Ed, Hd = Dd - zd * Ed;
ud += '<line x1="' + ia(Ad) + '" y1="' + ia(Bd) + '" x2="' + ia(Gd) + '" y2="' + ia(Hd) + '" stroke="' + td + '" stroke-width="' + qd.marca + '" ' + ka + ' class="d2-caim-l"/>';
ud += '<path d="M' + ia(Cd) + " " + ia(Dd) + "L" + ia(Gd - zd * Fd) + " " + ia(Hd + yd * Fd) + "L" + ia(Gd + zd * Fd) + " " + ia(Hd - yd * Fd) + 'Z" fill="' + td + '" class="d2-caim-p"/>';
var Id = ' fill="' + td + '" font-family="Arial,Helvetica,sans-serif" font-weight="bold" stroke="#ffffff" stroke-width="' + ia(0.7 * rd) + '" paint-order="stroke"';
ud += pa(wd, Math.min(Bd, Dd) - 1.6 * rd, W(pd, 2.6) * rd, ha(vd.texto), "d2-caim-tx", "middle", 0, Id);
if (vd.rotulo) ud += pa(wd, Math.max(Bd, Dd) + (pd.letraMin ? 2 + pd.letraMin * 0.716 : 3.4) * rd, W(pd, 2) * rd, ha(vd.rotulo), "d2-caim-tx", "middle", 0, Id);
});
return '<g class="d2-caimentos">' + ud + "</g>";
}
function wa(od) { return { dx: od && isFinite(od.dx) ? +od.dx : 0, dz: od && isFinite(od.dz) ? +od.dz : 0 }; }
function xa(od, pd, qd, rd, sd, td, ud) {
var vd = qd - od, wd = rd - pd, xd = Math.sqrt(vd * vd + wd * wd);
if (xd < sd * 2.5) return "";
return '<line x1="' + ia(od) + '" y1="' + ia(pd) + '" x2="' + ia(qd - vd / xd * sd) + '" y2="' + ia(rd - wd / xd * sd) + '" stroke="#000000" stroke-width="' + td.cota + '" ' + ka + ' class="d2-rotulo-chamada"/>';
}
function ya(od) { return W(od, 2.4) / 2.4; }
function za(od, pd, qd) { return Math.max(2.6, String(od || "").length * 0.72 + 0.4) * pd * (qd || 1); }
function Aa(od, pd, qd, rd, sd) {
var td = (od.normal ? od.normal.x : 0) * pd, ud = (od.normal ? od.normal.z : 1) * pd, vd = ya(sd), wd = 2.6 * qd * vd, xd = W(sd, 2.2) * qd, yd = za(od.marca, qd, vd), zd = (od.esp || 0.15) / 2 + (sd && sd.letraMin ? 2.6 * vd + 1 : 3.6) * qd + Math.abs(td) * (yd - wd);
var Ad = od.centro.x + td * zd - ud * pd * (rd || 0), Bd = od.centro.z + ud * zd + td * pd * (rd || 0);
var Cd = String(od.texto || "").length, Dd = ud < -0.3 ? Bd - wd - 0.9 * qd : Bd + wd + xd + 0.4 * qd, Ed = Ad + (Math.abs(ud) <= 0.3 ? td * Cd * 0.62 * xd / 2 : 0), Fd = Cd * 0.56 * xd, Gd = 0.35 * qd;
var Hd = [[Ad - yd - Gd, Bd - wd - Gd, Ad + yd + Gd, Bd + wd + Gd]];
if (Cd) Hd.push([Ed - Fd / 2 - Gd, Dd - 0.74 * xd - Gd, Ed + Fd / 2 + Gd, Dd + 0.04 * xd + Gd]);
return { cx: Ad, cy: Bd, tx: Ed, ty: Dd, caixas: Hd, lado: pd };
}
function Ba(od, pd) {
var qd = od[2] - od[0], rd = od[3] - od[1], sd = 0, td = 1, ud = [-qd, qd, -rd, rd], vd = [od[0] - pd[0], pd[2] - od[0], od[1] - pd[1], pd[3] - od[1]], wd, xd;
for (wd = 0; wd < 4; wd++) {
if (Math.abs(ud[wd]) < 1e-12) { if (vd[wd] < 0) return false; continue; }
xd = vd[wd] / ud[wd]; if (ud[wd] < 0) { if (xd > td) return false; if (xd > sd) sd = xd; } else { if (xd < sd) return false; if (xd < td) td = xd; }
}
return true;
}
function Ca(od) {
var pd = [];
(od || []).forEach(function (qd) {
if (!qd) return;
(qd.folhas || []).forEach(function (rd) { for (var sd = 0; sd < rd.length; sd++) { var td = rd[sd], ud = rd[(sd + 1) % rd.length]; pd.push([td[0], td[1], ud[0], ud[1]]); } });
(qd.linhas || []).forEach(function (rd) { pd.push([rd[0], rd[1], rd[2], rd[3]]); });
(qd.arcos || []).forEach(function (rd) {
if (!rd || !rd.c || !rd.de || !rd.ate || !(rd.r > 0)) return;
var sd = Math.atan2(rd.de[1] - rd.c[1], rd.de[0] - rd.c[0]), td = Math.atan2(rd.ate[1] - rd.c[1], rd.ate[0] - rd.c[0]) - sd, ud, vd = rd.de, wd;
while (td > Math.PI) td -= 2 * Math.PI; while (td < -Math.PI) td += 2 * Math.PI;
for (ud = 1; ud <= 10; ud++) { wd = [rd.c[0] + rd.r * Math.cos(sd + td * ud / 10), rd.c[1] + rd.r * Math.sin(sd + td * ud / 10)]; pd.push([vd[0], vd[1], wd[0], wd[1]]); vd = wd; }
});
});
return pd;
}
var Da = [[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 2], [1, -2], [-1, 2], [-1, -2]];
function Ea(od) {
var pd = {}, qd = [], rd = [];
function sd(td, ud) {
var vd = Math.floor(td[0] / od), wd = Math.floor(td[2] / od), xd = Math.floor(td[1] / od), yd = Math.floor(td[3] / od), zd, Ad;
if (!((wd - vd + 1) * (yd - xd + 1) <= 100)) return false;
for (zd = vd; zd <= wd; zd++) for (Ad = xd; Ad <= yd; Ad++) if (ud(zd + ":" + Ad)) return true;
return true;
}
return {
por: function (td, ud) { qd.push(ud); if (!sd(td, function (vd) { (pd[vd] || (pd[vd] = [])).push(ud); })) rd.push(ud); },
algum: function (td, ud) {
var vd = false; if (rd.some(ud)) return true;
return sd(td, function (wd) { vd = vd || !!(pd[wd] && pd[wd].some(ud)); return vd; }) ? vd : qd.some(ud);
}
};
}
function Fa(od) { return [Math.min(od[0], od[2]), Math.min(od[1], od[3]), Math.max(od[0], od[2]), Math.max(od[1], od[3])]; }
function Ga(od, pd, qd, rd, sd) {
var td = Math.max(1, 12 * qd), ud = Ea(td), vd = Ea(td), wd = null;
Ca(pd).forEach(function (zd) { ud.por(Fa(zd), zd); });
function xd(zd) {
if (!wd) {
wd = Ea(td);
(rd || []).forEach(function (Ad) { var Bd = Ad.pts || [], Cd, Dd, Ed, Fd; for (Cd = 0; Cd < Bd.length; Cd++) { Dd = Bd[Cd]; Ed = Bd[(Cd + 1) % Bd.length]; if (Cd + 1 < Bd.length || Ad.fechado) { Fd = [Dd[0], Dd[1], Ed[0], Ed[1]]; wd.por(Fa(Fd), Fd); } } });
}
return !zd.caixas.some(function (Ad) { return wd.algum(Ad, function (Bd) { return Ba(Bd, Ad); }); });
}
function yd(zd) {
return !zd.caixas.some(function (Ad) {
return ud.algum(Ad, function (Bd) { return Ba(Bd, Ad); }) || vd.algum(Ad, function (Bd) { return Ad[0] < Bd[2] && Bd[0] < Ad[2] && Ad[1] < Bd[3] && Bd[1] < Ad[3]; });
});
}
return od.map(function (zd) {
var Ad = Aa(zd, 1, qd, 0, sd), Bd, Cd, Dd = ya(sd);
if (!(zd.off && !zd.off.b) && !yd(Ad)) {
Bd = Aa(zd, -1, qd, 0, sd);
if (yd(Bd)) Ad = Bd;
else for (Cd = 0; Cd < Da.length; Cd++) { Bd = Aa(zd, Da[Cd][0], qd, Da[Cd][1] * 4.5 * qd * Dd, sd); if (yd(Bd) && xd(Bd)) { Ad = Bd; break; } }
}
if (!zd.off) Ad.caixas.forEach(function (Ed) { vd.por(Ed, Ed); });
return Ad;
});
}
function Ha(od, pd) { return !!(od.tipo === "planta" && od.esquadrias && od.esquadrias.length && pd.marcaEsquadrias !== false); }
function Ia(od, pd, qd, rd) {
var sd = pd.escala / 1000, td = ya(pd), ud = 2.6 * sd * td, vd = W(pd, 2.2) * sd, wd = "#000000", xd = "";
od.forEach(function (yd, zd) {
var Ad = rd[zd], Bd = wa(yd.off), Cd = Ad.cx + Bd.dx, Dd = Ad.cy + Bd.dz, Ed = "";
if (Bd.dx || Bd.dz) Ed += xa(yd.centro.x, yd.centro.z, Cd, Dd, ud, qd, sd);
var Fd = ' fill="' + wd + '" font-family="Arial,Helvetica,sans-serif" stroke="#ffffff" stroke-width="' + ia(0.7 * sd) + '" paint-order="stroke"';
var Gd = za(yd.marca, sd, td), Hd = ' fill="#ffffff" stroke="' + wd + '" stroke-width="' + qd.marca + '" ' + ka + ' class="d2-esq-c"/>';
Ed += Gd > ud + 1e-9 ? '<rect x="' + ia(Cd - Gd) + '" y="' + ia(Dd - ud) + '" width="' + ia(2 * Gd) + '" height="' + ia(2 * ud) + '" rx="' + ia(ud) + '"' + Hd : '<circle cx="' + ia(Cd) + '" cy="' + ia(Dd) + '" r="' + ia(ud) + '"' + Hd;
Ed += pa(Cd, Dd + X(pd, 0.85, 2.4) * sd, W(pd, 2.4) * sd, ha(yd.marca), "d2-esq-tx", "middle", 0, Fd + ' font-weight="bold"');
if (yd.texto) {
Ed += pa(Ad.tx + Bd.dx, Ad.ty + Bd.dz, vd, ha(yd.texto), "d2-esq-tx", "middle", 0, Fd);
}
xd += '<g class="d2-esq-g d2-rotulo' + (pd.letraMin && yd.off ? " d2-parado" : "") + '" data-d2-rotulo="esq:' + ha(yd.id) + '"' + (pd.letraMin ? ' data-d2-vao="' + ia(yd.centro.x) + " " + ia(yd.centro.z) + '"' : "") + ">" + Ed + "</g>";
});
return '<g class="d2-esquadrias">' + xd + "</g>";
}
function Ja(od, pd, qd, rd) {
var sd = qd.escala / 1000, td = 4 * sd, ud = "", vd = od.a, wd = od.b, xd = [];
if (!vd) { vd = [od.x, pd.y1 + 4 * sd]; wd = [od.x, pd.y0 - 4 * sd]; }
var yd = wd[0] - vd[0], zd = wd[1] - vd[1], Ad = Math.sqrt(yd * yd + zd * zd) || 1, Bd = yd / Ad, Cd = zd / Ad;
if (P) {
var Dd = P.eixo, Ed = R(), Fd = [], Gd = Dd.r * sd;
if (od.a) Fd = [[vd[0] - Bd * Gd, vd[1] - Cd * Gd], [wd[0] + Bd * Gd, wd[1] + Cd * Gd]]; else { vd = [od.x, pd.y1 + (Dd.onde === "alto" ? 4 : 24) * sd]; if (Dd.onde !== "baixo") Fd.push([wd[0], wd[1] - Gd]); if (Dd.onde !== "alto") Fd.push([vd[0], vd[1] + Gd]); }
ud = '<line x1="' + ia(vd[0]) + '" y1="' + ia(vd[1]) + '" x2="' + ia(wd[0]) + '" y2="' + ia(wd[1]) + '" data-mm="' + Dd.pena + '" stroke-width="' + ia(Dd.pena * L) + '" ' + ka + oa(Dd.traco, sd) + ' class="d2-eixo"/>';
Fd.forEach(function (Hd) { ud += sa(Ed.eixo(P, od.nome, 0, 0), function (Id, Jd) { return [Hd[0] + Id * sd, Hd[1] + Jd * sd]; }, sd, { t: "d2-marca-tx", o: "d2-marca-circ", p: "d2-vs-p" }); });
return '<g class="d2-eixo-g" data-d2-eixo="' + ha(od.id || od.nome) + '">' + ud + "</g>";
}
ud += '<line x1="' + ia(vd[0]) + '" y1="' + ia(vd[1]) + '" x2="' + ia(wd[0]) + '" y2="' + ia(wd[1]) + '" stroke-width="' + rd.marca + '" ' + ka + oa([12.7, 3.175, 3.175, 3.175], sd) + ' class="d2-eixo"/>';
if (od.a) xd = [[vd[0] - Bd * td, vd[1] - Cd * td], [wd[0] + Bd * td, wd[1] + Cd * td]]; else xd = [[wd[0], wd[1] - td]];
xd.forEach(function (Hd) {
ud += '<circle cx="' + ia(Hd[0]) + '" cy="' + ia(Hd[1]) + '" r="' + ia(td) + '" stroke-width="' + rd.marca + '" ' + ka + ' class="d2-marca-circ"/>';
ud += pa(Hd[0], Hd[1] + X(qd, 1.1, 3.2) * sd, W(qd, 3.2) * sd, ha(od.nome), "d2-marca-tx", "middle");
});
return '<g class="d2-eixo-g" data-d2-eixo="' + ha(od.id || od.nome) + '">' + ud + "</g>";
}
function Ka(od) { return String(od.nome == null ? "" : od.nome) + "|" + ia(od.cota != null ? +od.cota : -od.y); }
function La(od, pd) {
var qd = {}, rd = [], sd = {};
((pd && pd.niveisOcultos) || []).forEach(function (td) { sd[td] = 1; });
(od.niveis || []).forEach(function (td) {
if (!td || !isFinite(+td.y)) return;
var ud = Ka(td); if (qd[ud]) return; qd[ud] = 1;
rd.push({ chave: ud, nome: td.nome, y: +td.y, cota: td.cota != null ? +td.cota : -td.y, oculto: !!sd[ud] });
});
return rd.sort(function (td, ud) { return td.y - ud.y; });
}
function Ma(od, pd, qd) {
var rd = W(qd, 2.5) * pd, sd = rd * 1.3, td = od.map(function (yd) { return yd.y - 1.6 * pd; }), ud = [], vd = [];
for (var wd = 0; wd < od.length; wd++) ud[wd] = wd ? Math.max(td[wd], ud[wd - 1] + sd) : td[wd];
for (var xd = 0; xd < od.length; xd++) vd[xd] = Math.abs(ud[xd] - td[xd]) > 1e-9 || (xd > 0 && td[xd] - td[xd - 1] < sd) || (xd < od.length - 1 && td[xd + 1] - td[xd] < sd);
return od.map(function (yd, zd) { return { by: ud[zd], desloc: vd[zd] }; });
}
function Na(od, pd, qd, rd, sd) {
var td = qd.escala / 1000, ud = pd.x1 + 22 * td, vd = "", wd = W(qd, 2.5) * td, xd = sd || { by: od.y - 1.6 * td, desloc: false };
vd += '<line x1="' + ia(pd.x0 - 3 * td) + '" y1="' + ia(od.y) + '" x2="' + ia(ud + 12 * td) + '" y2="' + ia(od.y) + '" stroke-width="' + rd.cota + '" ' + ka + oa([20, 5, 10, 5], td) + ' class="d2-nivel-l"/>';
var yd = 1.8 * td, zd = ha(od.nome) + " " + ha(_(od.cota != null ? od.cota : -od.y));
function Ad(Cd, Dd) { return '<path d="M' + ia(Cd) + " " + ia(Dd) + "L" + ia(Cd - yd) + " " + ia(Dd - yd * 1.4) + "L" + ia(Cd + yd) + " " + ia(Dd - yd * 1.4) + 'Z" class="d2-nivel-tri"/>'; }
if (xd.desloc) {
var Bd = ud + 14 * td + yd;
vd += '<line x1="' + ia(ud + 12 * td) + '" y1="' + ia(od.y) + '" x2="' + ia(ud + 14 * td) + '" y2="' + ia(xd.by - yd * 0.7) + '" stroke-width="' + rd.cota + '" ' + ka + ' class="d2-nivel-l"/>';
vd += Ad(Bd, xd.by) + pa(Bd + yd + 0.8 * td, xd.by, wd, zd, "d2-nivel-tx");
} else vd += Ad(ud, od.y) + pa(ud + 2.6 * td, xd.by, wd, zd, "d2-nivel-tx");
return '<g class="d2-nivel" data-d2-nivel="' + ha(od.chave || Ka(od)) + '">' + vd + "</g>";
}
function Oa(od, pd) {
var qd = od.map(function (vd) { return { c: vd, n: 1 }; }), rd, sd, td;
for (rd = 1; rd < qd.length;) {
sd = qd[rd - 1]; td = qd[rd];
if (td.c - sd.c < pd * (sd.n + td.n) / 2 - 1e-9) { qd.splice(rd - 1, 2, { c: (sd.c * sd.n + td.c * td.n) / (sd.n + td.n), n: sd.n + td.n }); rd = Math.max(1, rd - 1); } else rd++;
}
var ud = []; qd.forEach(function (vd) { for (var wd = 0; wd < vd.n; wd++) ud.push(vd.c + (wd - (vd.n - 1) / 2) * pd); }); return ud;
}
function Pa(od, pd) { return La(od, pd).filter(function (qd) { return !qd.oculto; }).map(function (qd) { return { n: qd, p: { nome: qd.nome, cota: _(qd.cota) } }; }); }
function Qa(od, pd) { var qd = R(), rd = 0; if (pd.niveis && !od.detalhe) Pa(od, pd).forEach(function (sd) { rd = Math.max(rd, qd.nivel(P, sd.p, "dir").larg); }); return rd; }
function Ra(od, pd, qd) {
var rd = pd.escala / 1000, sd = R(), td = P.nivel, ud = Pa(od, pd), vd = ud.map(function () { return ""; }), wd; if (!ud.length) return "";
wd = sd.nivel(P, ud[0].p, "dir");
var xd = Oa(ud.map(function (Ad) { return Ad.n.y; }), (wd.alto + wd.baixo + 0.7) * rd), yd = td.lados === 2 ? ["esq", "dir"] : ["dir"], zd = ' data-mm="' + td.pena + '" stroke-width="' + ia(td.pena * L) + '" ' + ka;
ud.forEach(function (Ad, Bd) {
vd[Bd] += '<line x1="' + ia(qd.esq) + '" y1="' + ia(Ad.n.y) + '" x2="' + ia(qd.dir) + '" y2="' + ia(Ad.n.y) + '"' + zd + oa(td.traco, rd) + ' class="d2-nivel-l"/>';
yd.forEach(function (Cd) {
var Dd = Cd === "esq" ? -1 : 1, Ed = qd[Cd], Fd = Ed + Dd * 4 * rd;
vd[Bd] += '<line x1="' + ia(Ed) + '" y1="' + ia(Ad.n.y) + '" x2="' + ia(Fd) + '" y2="' + ia(xd[Bd]) + '"' + zd + ' class="d2-nivel-l"/>' +
sa(sd.nivel(P, Ad.p, Cd).pecas, function (Gd, Hd) { return [Fd + Gd * rd, xd[Bd] + Hd * rd]; }, rd, { t: "d2-nivel-tx", p: "d2-nivel-tri", o: "d2-nivel-tri", l: "d2-nivel-l" });
});
vd[Bd] = '<g class="d2-nivel" data-d2-nivel="' + ha(Ad.n.chave) + '">' + vd[Bd] + "</g>";
});
return vd.join("");
}
function Sa(od, pd, qd) {
var rd = qd.escala / 1000, sd = R(), td = P.secao, ud = pd.y0 - 9 * rd, vd = pd.y1 + 3 * rd;
return od.map(function (wd) {
var xd = '<line x1="' + ia(wd.x) + '" y1="' + ia(ud) + '" x2="' + ia(wd.x) + '" y2="' + ia(vd) + '" data-mm="' + ia(td.pena * 0.7) + '" stroke-width="' + ia(td.pena * 0.7 * L) + '" ' + ka + oa(td.traco, rd) + ' class="d2-eixo" style="stroke:' + td.cor + '"/>';
[[ud, -1, "ini"], [vd, 1, "fim"]].forEach(function (yd) { xd += sa(sd.secao(P, wd, yd[2]), function (zd, Ad) { return [wd.x + wd.olha * Ad * rd, yd[0] + yd[1] * zd * rd]; }, rd, { t: "d2-marca-tx", o: "d2-marca-circ", p: "d2-marca-seta", l: "d2-eixo" }); });
return '<g class="d2-marca" data-d2-corte="' + ha(wd.id) + '">' + xd + "</g>";
}).join("");
}
function Ta(od, pd) {
var qd = pd.escala / 1000, rd = R();
return '<g class="d2-ambientes">' + od.map(function (sd) {
var td = rd.pisoNoCorte(P, sd.nome, _(sd.cota)), ud = 0; td.forEach(function (vd) { if (vd.t) ud = Math.max(ud, rd.largura(P, vd.t, vd.h)); });
if (ud * qd > sd.x1 - sd.x0 - 0.1) return "";
return sa(td, function (vd, wd) { return [(sd.x0 + sd.x1) / 2 + vd * qd, sd.y + wd * qd]; }, qd, { t: "d2-amb-tx" });
}).join("") + "</g>";
}
function Ua(od, pd, qd, rd) {
var sd = qd.escala / 1000, td = La(od, qd).filter(function (wd) { return !wd.oculto; }), ud = Ma(td, sd, qd), vd = "";
td.forEach(function (wd, xd) { vd += Na(wd, pd, qd, rd, ud[xd]); });
return vd;
}
function Va(od, pd, qd) {
var rd = P, sd = Q, td = S(pd);
if (!td) { P = null; Q = 1; try { return Wa(od, pd, qd); } finally { P = rd; Q = sd; } }
var ud = R(), vd = {}, wd; for (wd in qd || {}) vd[wd] = qd[wd]; if (vd.p6) vd.p6 = ud.vestirP6(vd.p6, td);
P = td; Q = td.letra.estreita || 1;
try { var xd = Wa(od, pd, vd); xd.svg = ud.vestirSvg(xd.svg, td).replace(/^<svg /, '<svg data-d2-visual="' + td.id + '" style="--d2-papel:' + td.papel + ";--d2-tinta:" + td.tinta + ";--d2-fraco:" + td.tinta + ";--d2-meiotom:" + td.meio + ";--d2-hach:" + td.tinta + ";--d2-divisa:" + td.tinta + ";--d2-acima:" + td.meio + ";--d2-t-piso:" + td.meio + '" '); return xd; }
finally { P = rd; Q = sd; }
}
function Wa(od, pd, qd) {
var rd = V(pd), sd = b[rd.pena], td = rd.escala / 1000, ud = O(rd);
if (P) { var vd = ia(P.cota.pena * L); sd = { rotulo: sd.rotulo, corte: sd.corte, vista: M, cota: vd, marca: ia(Math.max(P.cota.pena * 1.6, 0.18) * L) }; od = Jb(od, rd); }
if (ud.cota) {
rd.corCotas = H; rd.unidade = "cm"; rd.casas = 0; rd.textoCota = W(rd, 1.8); rd.marcaCota = "obliquo";
sd = { rotulo: sd.rotulo, corte: sd.corte, vista: sd.vista, cota: M, marca: M };
}
var wd = ba(od) || (od.area && od.area.x1 > od.area.x0 && od.area.y1 > od.area.y0 ? { x0: od.area.x0, y0: od.area.y0, x1: od.area.x1, y1: od.area.y1 } : null) || { x0: 0, y0: 0, x1: 1, y1: 1 };
var xd = Ha(od, rd) ? Ga(od.esquadrias, od.portas, td, od.cortes, rd) : [];
var yd = ga(od, rd, xd);
if (P && od.tipo === "corte" && od.chao && od.chao.segs && od.chao.segs.length) {
var zd = Math.max.apply(null, od.chao.segs.map(function (Ze) { return Math.max(Ze[1], Ze[3]); })) + (/^(pontos|cheio)$/.test(P.chao.modelo) ? P.chao.prof + 1.5 : 0) * td, Ad = zd - wd.y1;
if (Ad > 0) { yd.forEach(function (Ze) { if (Ze.eixo === "h") { Ze.base += Ad; Ze.linha += Ad; } }); wd.y1 = zd; }
}
var Bd = 32 * td;
if (xd.length) yd.forEach(function (Ze) { Bd = Math.max(Bd, Math.abs(Ze.linha - Ze.base) + 9 * td); });
var Cd = rd.convencao === "reforma" ? E : (rd.convencao === "construirDemolir" ? F : null);
var Dd = !!(Cd && (Cd.legenda === false || (qd && qd.semLegenda))), Ed = Cd ? (Cd.novo.hachura ? "url(#d2-hach-n)" : Cd.novo.fill) : null;
var Fd = { x: wd.x0 - Bd, y: wd.y0 - Bd, w: Math.max((wd.x1 - wd.x0) + 2 * Bd + (od.tipo === "corte" && rd.niveis && !od.detalhe ? 88 * td : 0), Cd && !Dd ? 118 * td : 0), h: (wd.y1 - wd.y0) + 2 * Bd + (rd.titulo ? 10 * td : 0) + (Cd && !Dd ? 22 * td : 0) };
var Gd = null;
if (P && od.tipo === "corte") {
var Hd = Qa(od, rd), Id = wd.x1 + 6 * td, Jd = wd.x0 - 6 * td, Kd = wd.y1; yd.forEach(function (Ze) { if (Ze.eixo === "v") { Id = Math.max(Id, Ze.linha + 6 * td); Jd = Math.min(Jd, Ze.linha - 6 * td); } else Kd = Math.max(Kd, Ze.linha + 4 * td); });
Gd = { dir: Id, esq: P.nivel.lados === 2 ? Jd : wd.x0 - 3 * td };
var Ld = Hd ? Id + (6 + Hd) * td : Id, Md = Hd && P.nivel.lados === 2 ? Jd - (6 + Hd) * td : wd.x0 - 8 * td, Nd = wd.y0 - (P.secao.noCorte && od.cortesCruzados && od.cortesCruzados.length ? 22 : 12) * td, Od = Math.max(Kd + 4 * td, wd.y1 + (P.chao.modelo === "pontos" || P.chao.modelo === "cheio" ? P.chao.prof + 5 : 8) * td) + (rd.titulo ? 14 * td : 0);
Fd = { x: Md, y: Nd, w: Math.max(Ld - Md, Cd && !Dd ? 118 * td : 0), h: Od - Nd + (Cd && !Dd ? 22 * td : 0) };
}
var Pd = od.cad || [], Qd = "", Rd = "", Sd = null;
if (Pd.length) {
var Td = { x0: Fd.x, y0: Fd.y, x1: Fd.x + Fd.w, y1: Fd.y + Fd.h };
Pd.forEach(function (Ze) {
if (Ze.norte && od.tipo === "planta") { Sd = Ze.norte; return; }
var _e = Ze.seg || [];
for (var $e = 0; $e + 3 < _e.length; $e += 4) {
Qd += "M" + ia(_e[$e]) + " " + ia(_e[$e + 1]) + "L" + ia(_e[$e + 2]) + " " + ia(_e[$e + 3]);
if (_e[$e] < Td.x0) Td.x0 = _e[$e]; if (_e[$e] > Td.x1) Td.x1 = _e[$e]; if (_e[$e + 2] < Td.x0) Td.x0 = _e[$e + 2]; if (_e[$e + 2] > Td.x1) Td.x1 = _e[$e + 2];
if (_e[$e + 1] < Td.y0) Td.y0 = _e[$e + 1]; if (_e[$e + 1] > Td.y1) Td.y1 = _e[$e + 1]; if (_e[$e + 3] < Td.y0) Td.y0 = _e[$e + 3]; if (_e[$e + 3] > Td.y1) Td.y1 = _e[$e + 3];
}
(Ze.tx || []).forEach(function (af) {
var bf = rd.grafico && af[3], cf = W(rd, 2.2) * td; if (!bf) { Rd += pa(af[0], af[1], cf, ha(af[2]), "d2-cad-tx"); return; }
if (bf.canto) { Rd += pa(af[0] + bf.nx * 4 * td, af[1] + bf.ny * 4 * td + (bf.ny > 0 ? cf * 0.72 : 0), cf, ha(af[2]), "d2-cad-tx", bf.nx < 0 ? "end" : "start"); return; }
var df = Math.atan2(bf.uy, bf.ux) * 180 / Math.PI; if (df > 90.001) df -= 180; if (df <= -89.999) df += 180;
var ef = df * Math.PI / 180, ff = -Math.sin(ef), gf = Math.cos(ef), hf = bf.nx * ff + bf.ny * gf > 0 ? 1.2 * td + cf * 0.72 : -1.2 * td;
Rd += pa(af[0] + ff * hf, af[1] + gf * hf, cf, ha(af[2]), "d2-cad-tx", "middle", ia(df));
});
});
Fd = { x: Td.x0, y: Td.y0, w: Td.x1 - Td.x0, h: Td.y1 - Td.y0 };
}
var Ud = od.eixos || [];
if (Ud.length) {
var Vd = { x0: Fd.x, y0: Fd.y, x1: Fd.x + Fd.w, y1: Fd.y + Fd.h }, Wd = 9 * td;
Ud.forEach(function (Ze) {
(Ze.a ? [Ze.a, Ze.b] : [[Ze.x, wd.y0 - 4 * td - 2 * Wd]].concat(P && P.eixo.onde !== "alto" ? [[Ze.x, wd.y1 + 34 * td]] : [])).forEach(function (_e) {
if (_e[0] - Wd < Vd.x0) Vd.x0 = _e[0] - Wd; if (_e[0] + Wd > Vd.x1) Vd.x1 = _e[0] + Wd;
if (_e[1] - Wd < Vd.y0) Vd.y0 = _e[1] - Wd; if (_e[1] + Wd > Vd.y1) Vd.y1 = _e[1] + Wd;
});
});
Fd = { x: Vd.x0, y: Vd.y0, w: Vd.x1 - Vd.x0, h: Vd.y1 - Vd.y0 };
}
var Xd = (od.tipo === "planta" && od.ambientes) ? od.ambientes : null, Yd = Xd && Xd.legenda && (Xd.legenda.itens || []).length ? Xd.legenda : null, Zd = 0, _d = wd.y0;
var $d = 6 * td, ae = wd.x1 + 14 * td + $d, be = wd.y0 + 6 * td + $d;
if (Sd) {
_d = be + $d + 9 * td;
var ce = { x1: Math.max(Fd.x + Fd.w, ae + $d + 6 * td), y1: Math.max(Fd.y + Fd.h, _d) };
Fd = { x: Fd.x, y: Fd.y, w: ce.x1 - Fd.x, h: ce.y1 - Fd.y };
}
if (Yd) {
Zd = wd.x1 + 14 * td;
var de = Math.max(String(Yd.titulo || "").length, Yd.itens.reduce(function (Ze, _e) { return Math.max(Ze, String(_e.rotulo || "").length + 6); }, 0));
var ee = W(rd, 2.6) * td * 0.62 * de + 4 * td, fe = 9 * td + Yd.itens.length * 6 * td;
var ge = { x0: Fd.x, y0: Fd.y, x1: Math.max(Fd.x + Fd.w, Zd + ee), y1: Math.max(Fd.y + Fd.h, _d + fe) };
Fd = { x: ge.x0, y: ge.y0, w: ge.x1 - ge.x0, h: ge.y1 - ge.y0 };
}
var he = (od.tipo === "planta" && !(qd && qd.semLegenda)) ? Nc(od.acima) : [], ie = 0, je = 0;
if (he.length) {
ie = Yd ? Zd : wd.x1 + 14 * td; je = _d + (Yd ? 9 * td + Yd.itens.length * 6 * td + 6 * td : 0);
var ke = 10 * td + W(rd, 2.4) * td * 0.62 * 27, le = 9 * td + he.length * 6 * td;
var me = { x0: Fd.x, y0: Fd.y, x1: Math.max(Fd.x + Fd.w, ie + ke), y1: Math.max(Fd.y + Fd.h, je + le) };
Fd = { x: me.x0, y: me.y0, w: me.x1 - me.x0, h: me.y1 - me.y0 };
}
var ne = od.anotP7 && a.BimAnotP7 ? a.BimAnotP7 : null, oe = ne ? ne.caixa(od.anotP7, rd) : null;
if (oe) { var pe = Math.min(Fd.x, oe.x0), qe = Math.min(Fd.y, oe.y0); Fd = { x: pe, y: qe, w: Math.max(Fd.x + Fd.w, oe.x1) - pe, h: Math.max(Fd.y + Fd.h, oe.y1) - qe }; }
var re = Gd ? Fd.y + Fd.h - 7 * td : wd.y1 + Bd * 0.62 + 6 * td;
if (rd.titulo && qd && qd.titulo && oe && od.tipo === "corte" && oe.y1 > re - 5 * td) { re = oe.y1 + 7 * td; Fd = { x: Fd.x, y: Fd.y, w: Fd.w, h: Math.max(Fd.h, re + 8 * td - Fd.y) }; }
if (od.marcasP6 && od.marcasP6.length) Fd = tc(od.marcasP6, Fd, td);
var se = (!Cd && od.tipo === "planta" && od.blocos) ? Xa(od.blocos, rd, sd, od.blocosX) : null;
var te = !Cd && od.tipo === "planta" && od.telas && od.telas.length ? od.telas : null, ue = null;
if (te && !(rd.titulo && qd && qd.titulo)) { ue = Fd.y + Fd.h + 3 * td; Fd = { x: Fd.x, y: Fd.y, w: Math.max(Fd.w, wd.x0 + (rd.letraMin ? 8 + 27 * 0.72 * rd.letraMin : 80) * td - Fd.x), h: Fd.h + 5 * td }; }
if (se && se.caixa) {
var ve = se.caixa, we = Math.min(Fd.x, ve.x0 - 3 * td), xe = Math.min(Fd.y, ve.y0 - 3 * td);
Fd = { x: we, y: xe, w: Math.max(Fd.x + Fd.w, ve.x1 + 3 * td) - we, h: Math.max(Fd.y + Fd.h, ve.y1 + 3 * td) - xe };
}
var ye = !Cd && od.tipo === "corte" && od.alvMontagem && od.alvMontagem.ok ? a.AlvCorte : null, ze = ye ? ye.svg(od.alvMontagem, { k: td, px: L, ns: ka }) : null, Ae = null;
if (ze && !(qd && qd.semLegenda)) { Ae = ye.legenda(od.alvMontagem, { k: td, px: L, ns: ka, x: wd.x0, y: Fd.y + Fd.h + 1 * td, w: wd.x1 - wd.x0 }); Fd = { x: Fd.x, y: Fd.y, w: Math.max(Fd.w, wd.x0 + Ae.w - Fd.x), h: Fd.h + Ae.h + 3 * td }; }
var Be = [];
var Ce = qd && qd.p6 ? pc(od, rd, qd.p6, ze ? ze.frente : "") : null;
Be.push('<svg xmlns="http://www.w3.org/2000/svg" class="d2-svg" data-d2-tipo="' + ha(od.tipo) + '" viewBox="' + ia(Fd.x) + " " + ia(Fd.y) + " " + ia(Fd.w) + " " + ia(Fd.h) + '" preserveAspectRatio="xMidYMid meet"' + (Ce ? ' data-d2-p6="1"' : "") + ">");
Be.push("<defs>" +
'<pattern id="d2-hach" patternUnits="userSpaceOnUse" width="' + ia(1.6 * td) + '" height="' + ia(1.6 * td) + '" patternTransform="rotate(45)">' +
'<line x1="0" y1="0" x2="0" y2="' + ia(1.6 * td) + '" stroke="#1a1a1a" stroke-width="' + ia(0.18 * td) + '"/></pattern>' +
(ud.cam ? '<pattern id="d2-hach-ex" patternUnits="userSpaceOnUse" width="' + ia(1.6 * td) + '" height="' + ia(1.6 * td) + '" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="' + ia(1.6 * td) + '" stroke="' + K + '" stroke-width="' + ia(0.25 * td) + '"/></pattern>' : "") +
(Cd && Cd.pisoHachura ? '<pattern id="d2-hach-piso" patternUnits="userSpaceOnUse" width="' + ia(2 * td) + '" height="' + ia(2 * td) + '" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="' + ia(2 * td) + '" stroke="' + Cd.pisoHachura + '" stroke-width="' + ia(0.25 * td) + '"/></pattern>' : "") +
(Cd && Cd.novo.hachura ? '<pattern id="d2-hach-n" patternUnits="userSpaceOnUse" width="' + ia(1.6 * td) + '" height="' + ia(1.6 * td) + '" patternTransform="rotate(45)"><rect width="' + ia(1.6 * td) + '" height="' + ia(1.6 * td) + '" fill="' + Cd.novo.fill + '"/><line x1="0" y1="0" x2="0" y2="' + ia(1.6 * td) + '" stroke="' + Cd.novo.hachura + '" stroke-width="' + ia(0.22 * td) + '"/></pattern>' : "") +
(rd.preenchimento === "cruzada" || rd.preenchimento === "concreto" || rd.preenchimento === "tijolo" ? h(rd.preenchimento, td) : "") +
t(rd, td) +
(P && P.chao.modelo === "pontos" ? '<pattern id="d2-hach-vp" patternUnits="userSpaceOnUse" width="' + ia(1.3 * td) + '" height="' + ia(1.3 * td) + '"><circle cx="' + ia(0.33 * td) + '" cy="' + ia(0.33 * td) + '" r="' + ia(0.13 * td) + '" fill="' + P.chao.cor + '"/><circle cx="' + ia(0.98 * td) + '" cy="' + ia(0.98 * td) + '" r="' + ia(0.13 * td) + '" fill="' + P.chao.cor + '"/></pattern>' : "") +
(Ce ? Ce.defs : "") + "</defs>");
Be.push('<rect x="' + ia(Fd.x) + '" y="' + ia(Fd.y) + '" width="' + ia(Fd.w) + '" height="' + ia(Fd.h) + '" class="d2-papel"/>');
if (P) { if (od.chao && od.tipo === "corte") Be.push(Hb(od.chao, rd)); if (od.fundoImg) Be.push(Ib(od.fundoImg)); }
if (Qd) Be.push('<g class="d2-cad"><path d="' + Qd + '" class="d2-cad-l" stroke-width="' + ia(sd.vista * 0.8) + '" ' + ka + "/>" + Rd + "</g>");
if (Xd) Be.push(wb(Xd));
if (Xd && Xd.paginacao) Be.push(Gb(Xd.paginacao, rd, sd));
if (od.tipo === "planta" && od.subj) Be.push(mc(od.subj));
if (od.tipo === "planta" && od.acima && od.acima.length) Be.push(ld(od.acima, rd, sd, od.acimaRotulo, qd && qd.p6 ? qd.p6 : null, hd(od.esquadrias, xd)));
if (Ce) Be.push(Ce.corpo); else {
var De = "", Ee = !!(qd && qd.porCategoria);
if (Ee) {
var Fe = {}, Ge = [];
(od.linhas || []).forEach(function (Ze, _e) { var $e = (od.linhasK && od.linhasK[_e]) || "_"; if (!($e in Fe)) { Fe[$e] = ""; Ge.push($e); } Fe[$e] += "M" + ia(Ze[0]) + " " + ia(Ze[1]) + "L" + ia(Ze[2]) + " " + ia(Ze[3]); });
Ge.forEach(function (Ze) { Be.push('<path d="' + Fe[Ze] + '" class="d2-vista" data-cat="' + ha(Ze) + '" stroke-width="' + sd.vista + '" ' + ka + "/>"); });
} else {
(od.linhas || []).forEach(function (Ze) { De += "M" + ia(Ze[0]) + " " + ia(Ze[1]) + "L" + ia(Ze[2]) + " " + ia(Ze[3]); });
if (De) Be.push('<path d="' + De + '" class="d2-vista" stroke-width="' + sd.vista + '" ' + ka + "/>");
}
if (ze && ze.frente) Be.push(ze.frente);
var He = v(rd.preenchimento), Ie = !Cd && !rd.corteForcado && !ud.cam ? q(rd, "alvenaria") : null; if (Ie) He = s(Ie);
var Je = "", Ke = "", Le = {}, Me = {}, Ne = "";
(od.cortes || []).forEach(function (Ze) {
if (Ze.fase) { var _e = Le[Ze.fase] || (Le[Ze.fase] = { f: "", a: "" }); if (Ze.fechado) { if (Ze.semContorno) _e.s = (_e.s || "") + ja(Ze.pts, true); else _e.f += ja(Ze.pts, true); } else _e.a += ja(Ze.pts, false); return; }
if (Ze.fechado && Ze.semContorno && !Ee) { Ne += ja(Ze.pts, true); return; }
if (Ze.fechado) Je += ja(Ze.pts, true, Ze.arcos); else Ke += ja(Ze.pts, false, Ze.arcos);
if (Ee) { var $e = Ze.k || "_"; var af = Me[$e] || (Me[$e] = { f: "", a: "" }); if (Ze.fechado && Ze.semContorno) af.s = (af.s || "") + ja(Ze.pts, true); else if (Ze.fechado) af.f += ja(Ze.pts, true, Ze.arcos); else af.a += ja(Ze.pts, false, Ze.arcos); }
});
var Oe = Cd ? ' style="stroke:' + Cd.novo.cor + '"' : "";
if (Ee) {
Object.keys(Me).forEach(function (Ze) {
var _e = Me[Ze], $e = ' data-cat="' + ha(Ze) + '"';
if (_e.s) Be.push('<path d="' + _e.s + '" fill="' + (Cd ? Ed : He) + '" fill-rule="evenodd" class="d2-corte' + (Cd ? " d2-corte-novo" : "") + '"' + $e + ' stroke-opacity="0"' + Oe + ' stroke-width="' + sd.corte + '" ' + ka + "/>");
if (_e.f) Be.push('<path d="' + _e.f + '" fill="' + (Cd ? Ed : He) + '" fill-rule="evenodd" class="d2-corte' + (Cd ? " d2-corte-novo" : "") + '"' + $e + Oe + ' stroke-width="' + sd.corte + '" ' + ka + "/>");
if (_e.a) Be.push('<path d="' + _e.a + '" fill="none" class="d2-corte' + (Cd ? " d2-corte-novo" : "") + '"' + $e + Oe + ' stroke-width="' + sd.corte + '" ' + ka + "/>");
});
} else {
if (Ne) Be.push('<path d="' + Ne + '" fill="' + (Cd ? Ed : He) + '" fill-rule="evenodd" class="d2-corte' + (Cd ? " d2-corte-novo" : "") + '" stroke-opacity="0"' + Oe + ' stroke-width="' + sd.corte + '" ' + ka + "/>");
if (Je) Be.push('<path d="' + Je + '" fill="' + (Cd ? Ed : He) + '" fill-rule="evenodd" class="d2-corte' + (Cd ? " d2-corte-novo" : "") + '"' + Oe + ' stroke-width="' + sd.corte + '" ' + ka + "/>");
if (Ke) Be.push('<path d="' + Ke + '" fill="none" class="d2-corte' + (Cd ? " d2-corte-novo" : "") + '"' + Oe + ' stroke-width="' + sd.corte + '" ' + ka + "/>");
}
}
if (Cd && Ce) {
var Pe = "", Qe = "", Re = "";
Le = {};
(od.cortes || []).forEach(function (Ze) {
var _e = qd.p6.estilos && Ze.k ? qd.p6.estilos[Ze.k] : null; if (_e && (_e.visivel === false || _e.oculto)) return;
var $e = T.test(String(Ze.t || Ze.ifc || "IFCWALL"));
var af = Ze.fechado && Ze.semContorno;
if (Ze.fase) { var bf = Le[Ze.fase] || (Le[Ze.fase] = { f: "", a: "" }); if (af) { if ($e) bf.s = (bf.s || "") + ja(Ze.pts, true); } else if (Ze.fechado && $e) bf.f += ja(Ze.pts, true, Ze.arcos); else bf.a += ja(Ze.pts, !!Ze.fechado, Ze.arcos); return; }
if (!$e) return; if (af) Re += ja(Ze.pts, true); else if (Ze.fechado) Pe += ja(Ze.pts, true, Ze.arcos); else Qe += ja(Ze.pts, false, Ze.arcos); });
if (Re) Be.push('<path d="' + Re + '" fill="' + Ed + '" fill-rule="evenodd" class="d2-corte d2-corte-novo" stroke-opacity="0" style="stroke:' + Cd.novo.cor + '" stroke-width="' + sd.corte + '" ' + ka + "/>");
if (Pe) Be.push('<path d="' + Pe + '" fill="' + Ed + '" fill-rule="evenodd" class="d2-corte d2-corte-novo" style="stroke:' + Cd.novo.cor + '" stroke-width="' + sd.corte + '" ' + ka + "/>");
if (Qe) Be.push('<path d="' + Qe + '" fill="none" class="d2-corte d2-corte-novo" style="stroke:' + Cd.novo.cor + '" stroke-width="' + sd.corte + '" ' + ka + "/>");
}
Be.push(pb(Le, od.linhasFase, sd, td, Cd));
if (Cd && !Dd) Be.push(qb(Cd, Fd, td, sd, rd));
if (od.portas && od.portas.length) Be.push(tb(od.portas, rd, sd, qd && qd.p6 ? qd.p6 : null));
if (!Cd && od.tipo === "planta" && od.wf && od.wf.length) Be.push((od.wfFundo ? '<g opacity="0.32">' : "") + mb(od.wf, rd, sd, qd && qd.p6 && qd.p6.nivelDetalhe ? qd.p6.nivelDetalhe : "alto", qd && qd.p6 && qd.p6.penas) + (od.wfFundo ? "</g>" : ""));
if (se) Be.push(se.svg);
if (te) Be.push(Za(te, sd) + (ue != null ? Ya(wd.x0, ue, td, sd, rd) : ""));
if (ze && ze.corte) Be.push(ze.corte);
if (Ae) Be.push(Ae.svg);
if (Ce && Ce.cima) Be.push('<g class="d2-p6 d2-p6-cima">' + Ce.cima + "</g>");
if (!Ce && od.instImagens) Be.push(Pb(od.instImagens, od.instClip));
if (od.inst) Be.push(Rb(od.inst, td, sd, rd));
if (od.eleRef && od.eleRef.itens && od.eleRef.itens.length) Be.push(Sb(od.eleRef, td, rd));
if (od.detalhe) Be.push(nc(od.detalhe, td, qd && qd.p6 ? qd.p6.penas : null));
if (ne) Be.push(ne.svg(od.anotP7, rd, sd, "fundo"));
if (od.chao && od.tipo === "corte") Be.push(Kb(od.chao, rd, sd));
if (od.tipo === "corte" && rd.niveis && !od.detalhe) { var Se = Gd ? Ra(od, rd, Gd) : Ua(od, wd, rd, sd); if (Se) Be.push(Se); }
if (P && od.tipo === "corte" && !od.detalhe) { if (P.secao.noCorte && od.cortesCruzados && od.cortesCruzados.length) Be.push(Sa(od.cortesCruzados, wd, rd)); if (P.ambiente.noCorte && od.comodosCorte && od.comodosCorte.length) Be.push(Ta(od.comodosCorte, rd)); }
if (od.tipo === "planta" && rd.marcasCorte) (od.marcas || []).forEach(function (Ze) { Be.push(ua(Ze, rd, sd, yd)); });
if (od.tipo === "planta" && od.caimentos && od.caimentos.length && rd.caimentoTelha !== false) Be.push(va(od.caimentos, rd, sd));
if (xd.length) Be.push(Ia(od.esquadrias, rd, sd, xd));
if (od.marcasP6 && od.marcasP6.length) Be.push(sc(od.marcasP6, rd, sd));
Ud.forEach(function (Ze) { Be.push(Ja(Ze, wd, rd, sd)); });
var Te = false; try { Te = !!(a.BimPrevia && typeof a.BimPrevia.hidro === "function" && !a.BimPrevia.hidro()); } catch (Ze) { Te = false; }
var Ue = Te ? null : {};
var Ve = new Array(yd.length);
yd.map(function (Ze, _e) { return { c: Ze, i: _e }; }).sort(function (Ze, _e) { return Math.abs(_e.c.b - _e.c.a) - Math.abs(Ze.c.b - Ze.c.a) || Ze.i - _e.i; })
.forEach(function (Ze) { Ve[Ze.i] = qa(Ze.c, rd, sd, Ue); });
Ve.forEach(function (Ze) { Be.push(Ze); });
if (od.tipo === "planta" && rd.cotas) (od.cotasModelo || []).forEach(function (Ze) { Be.push(ra(Ze, rd, sd)); });
yb = ud.etq ? xd.map(function (Ze, _e) { return { L: Ze, texto: od.esquadrias[_e].texto }; }) : [];
if (Xd) Be.push(Cb(Xd, rd, sd, od, xd));
if (Xd && ud.etq && Xd.acab && Xd.acab.length) Be.push(Eb(Xd.acab, rd, sd));
if (Sd) Be.push(Lb(Sd, ae, be, $d, td, sd, rd));
if (Yd) Be.push(Nb(Yd, Zd, _d, td, sd, rd));
if (he.length) Be.push(Mb(he, ie, je, td, sd, rd));
if (ne) Be.push(ne.svg(od.anotP7, rd, sd, "frente"));
if (od.tipo === "planta" && od.anotacao) {
var We = a.BimAnot || (typeof require === "function" ? (function () { try { return require("./bimanot.js"); } catch (Ze) { return null; } })() : null);
if (We && We.svgPlanta) Be.push(We.svgPlanta(od.anotacao, rd, sd));
}
if (rd.titulo && qd && qd.titulo && P) {
var Xe = R().titulo(P, qd.titulo, "ESC 1:" + rd.escala, (wd.x1 - wd.x0) / td);
Be.push('<g class="d2-titulo">' + sa(Xe.pecas, function (Ze, _e) { return [wd.x0 + Ze * td, re + _e * td]; }, td, { t: "d2-tit-tx", l: "d2-tit-l" }) + (te ? Ya(wd.x0 + 20 * td, re + 4.6 * td, td, sd, rd) : "") + "</g>");
} else if (rd.titulo && qd && qd.titulo) {
var Ye = re;
Be.push('<g class="d2-titulo">' + pa(wd.x0, Ye, W(rd, 3.4) * td, ha(String(qd.titulo).toUpperCase()), "d2-tit-tx") +
'<line x1="' + ia(wd.x0) + '" y1="' + ia(Ye + 1.2 * td) + '" x2="' + ia(wd.x0 + Math.max(40 * td, (wd.x1 - wd.x0) * 0.4)) + '" y2="' + ia(Ye + 1.2 * td) + '" stroke-width="' + sd.corte + '" ' + ka + ' class="d2-tit-l"/>' +
pa(wd.x0, Ye + 4.6 * td, W(rd, 2.4) * td, "ESC 1:" + rd.escala, "d2-tit-esc") +
(te ? Ya(wd.x0 + 20 * td, Ye + 4.6 * td, td, sd, rd) : "") + "</g>");
}
Be.push("</svg>");
return { svg: Be.join(""), caixa: wd, vb: Fd, cotas: yd, estilo: rd };
}
function Xa(od, pd, qd, rd) {
var sd = a.AlvPlanta;
if (!sd && typeof require === "function") { try { sd = require("./alvplanta.js"); } catch (wd) {} }
if (!sd) return { svg: "", caixa: null };
var td = pd.escala / 1000, ud = rd || {};
var vd = sd.svgCorpo(od, ud.graute, { k: td, fina: ia(qd.vista * 0.6), pena: qd.vista, ns: ka, cotas: ud.cotas, legenda: ud.legenda,
traco: function (wd) { return oa(wd, td); } });
return { svg: '<g class="d2-bloco-planta">' + vd.svg + "</g>", caixa: vd.caixa };
}
function Ya(od, pd, qd, rd, sd) {
return '<path class="d2-tela-leg" d="M' + ia(od) + " " + ia(pd - 1.7 * qd) + "h" + ia(6 * qd) + "v" + ia(1.6 * qd) + "h" + ia(-6 * qd) + 'z" fill="#B0127B" fill-opacity="0.45" stroke="#B0127B" stroke-width="' + rd.vista + '" ' + ka + "/>" +
pa(od + 7.5 * qd, pd, W(sd, 2.4) * qd, "TELA DE AMARRAÇÃO NA JUNTA", "d2-tit-esc");
}
function Za(od, pd) {
return '<g class="d2-telas" style="pointer-events:none">' + od.map(function (qd) {
return '<path class="d2-tela" data-tela="' + ha(qd.id) + '" d="M' + qd.pts.map(function (rd) { return ia(rd[0]) + " " + ia(rd[1]); }).join("L") + 'Z" fill="#B0127B" fill-opacity="0.45" stroke="#B0127B" stroke-width="' + pd.vista + '" ' + ka + "/>";
}).join("") + "</g>";
}
function _a(od) {
function pd(rd) { return ia(rd * od); }
var qd = '#1a1a1a';
return '<defs>' +
'<pattern id="d2-wf-osb" patternUnits="userSpaceOnUse" width="' + pd(2.6) + '" height="' + pd(2.6) + '"><rect width="' + pd(2.6) + '" height="' + pd(2.6) + '" fill="#fff"/><path d="M' + pd(0.2) + ' ' + pd(0.6) + 'L' + pd(1.4) + ' ' + pd(0.2) + 'M' + pd(1.5) + ' ' + pd(1.9) + 'L' + pd(2.5) + ' ' + pd(1.1) + 'M' + pd(0.3) + ' ' + pd(2.4) + 'L' + pd(1.0) + ' ' + pd(1.6) + '" stroke="' + qd + '" stroke-width="' + pd(0.16) + '" fill="none"/></pattern>' +
'<pattern id="d2-wf-la" patternUnits="userSpaceOnUse" width="' + pd(3) + '" height="' + pd(2.4) + '"><rect width="' + pd(3) + '" height="' + pd(2.4) + '" fill="#fff"/><path d="M0 ' + pd(1.2) + 'Q' + pd(0.75) + ' ' + pd(0.1) + ' ' + pd(1.5) + ' ' + pd(1.2) + 'T' + pd(3) + ' ' + pd(1.2) + '" stroke="' + qd + '" stroke-width="' + pd(0.14) + '" fill="none"/></pattern>' +
'<pattern id="d2-wf-gesso" patternUnits="userSpaceOnUse" width="' + pd(1.4) + '" height="' + pd(1.4) + '"><rect width="' + pd(1.4) + '" height="' + pd(1.4) + '" fill="#fff"/><circle cx="' + pd(0.35) + '" cy="' + pd(0.35) + '" r="' + pd(0.13) + '" fill="' + qd + '"/><circle cx="' + pd(1.05) + '" cy="' + pd(1.05) + '" r="' + pd(0.13) + '" fill="' + qd + '"/></pattern>' +
'<pattern id="d2-wf-cimenticia" patternUnits="userSpaceOnUse" width="' + pd(1.1) + '" height="' + pd(1.1) + '" patternTransform="rotate(45)"><rect width="' + pd(1.1) + '" height="' + pd(1.1) + '" fill="#fff"/><line x1="0" y1="0" x2="0" y2="' + pd(1.1) + '" stroke="' + qd + '" stroke-width="' + pd(0.16) + '"/></pattern>' +
'<pattern id="d2-wf-ripa" patternUnits="userSpaceOnUse" width="' + pd(1.6) + '" height="' + pd(1.6) + '"><rect width="' + pd(1.6) + '" height="' + pd(1.6) + '" fill="#fff"/><line x1="' + pd(0.4) + '" y1="0" x2="' + pd(0.4) + '" y2="' + pd(1.6) + '" stroke="' + qd + '" stroke-width="' + pd(0.14) + '"/></pattern>' +
'<pattern id="d2-wf-madeira" patternUnits="userSpaceOnUse" width="' + pd(2.2) + '" height="' + pd(2.2) + '" patternTransform="rotate(45)"><rect width="' + pd(2.2) + '" height="' + pd(2.2) + '" fill="#fff"/><line x1="0" y1="0" x2="0" y2="' + pd(2.2) + '" stroke="' + qd + '" stroke-width="' + pd(0.16) + '"/><line x1="0" y1="' + pd(1.1) + '" x2="' + pd(2.2) + '" y2="' + pd(1.1) + '" stroke="' + qd + '" stroke-width="' + pd(0.16) + '"/></pattern>' +
'<pattern id="d2-wf-alvenaria" patternUnits="userSpaceOnUse" width="' + pd(1.5) + '" height="' + pd(1.5) + '" patternTransform="rotate(45)"><rect width="' + pd(1.5) + '" height="' + pd(1.5) + '" fill="#fff"/><line x1="0" y1="0" x2="0" y2="' + pd(1.5) + '" stroke="' + qd + '" stroke-width="' + pd(0.14) + '"/></pattern>' +
'<pattern id="d2-wf-bloco" patternUnits="userSpaceOnUse" width="' + pd(2) + '" height="' + pd(2) + '" patternTransform="rotate(45)"><rect width="' + pd(2) + '" height="' + pd(2) + '" fill="#fff"/><line x1="0" y1="0" x2="0" y2="' + pd(2) + '" stroke="' + qd + '" stroke-width="' + pd(0.14) + '"/><circle cx="' + pd(1) + '" cy="' + pd(1) + '" r="' + pd(0.12) + '" fill="' + qd + '"/></pattern>' +
'<pattern id="d2-wf-concreto" patternUnits="userSpaceOnUse" width="' + pd(3) + '" height="' + pd(3) + '"><rect width="' + pd(3) + '" height="' + pd(3) + '" fill="#fff"/><circle cx="' + pd(0.5) + '" cy="' + pd(0.7) + '" r="' + pd(0.12) + '" fill="' + qd + '"/><circle cx="' + pd(2.2) + '" cy="' + pd(2.4) + '" r="' + pd(0.1) + '" fill="' + qd + '"/><path d="M' + pd(1.6) + ' ' + pd(0.4) + 'L' + pd(2.3) + ' ' + pd(1.1) + 'L' + pd(1.4) + ' ' + pd(1.2) + 'Z M' + pd(0.4) + ' ' + pd(1.9) + 'L' + pd(1.0) + ' ' + pd(2.6) + 'L' + pd(0.2) + ' ' + pd(2.7) + 'Z" stroke="' + qd + '" stroke-width="' + pd(0.1) + '" fill="none"/></pattern>' +
'<pattern id="d2-wf-argamassa" patternUnits="userSpaceOnUse" width="' + pd(0.8) + '" height="' + pd(0.8) + '"><rect width="' + pd(0.8) + '" height="' + pd(0.8) + '" fill="#fff"/><circle cx="' + pd(0.2) + '" cy="' + pd(0.2) + '" r="' + pd(0.07) + '" fill="' + qd + '"/><circle cx="' + pd(0.6) + '" cy="' + pd(0.6) + '" r="' + pd(0.07) + '" fill="' + qd + '"/></pattern>' +
'<pattern id="d2-wf-eps" patternUnits="userSpaceOnUse" width="' + pd(2.4) + '" height="' + pd(2.4) + '"><rect width="' + pd(2.4) + '" height="' + pd(2.4) + '" fill="#fff"/><circle cx="' + pd(0.6) + '" cy="' + pd(0.6) + '" r="' + pd(0.1) + '" fill="' + qd + '"/><circle cx="' + pd(1.8) + '" cy="' + pd(1.8) + '" r="' + pd(0.1) + '" fill="' + qd + '"/></pattern>' +
'<pattern id="d2-wf-celular" patternUnits="userSpaceOnUse" width="' + pd(2) + '" height="' + pd(2) + '"><rect width="' + pd(2) + '" height="' + pd(2) + '" fill="#fff"/><circle cx="' + pd(0.6) + '" cy="' + pd(0.6) + '" r="' + pd(0.35) + '" stroke="' + qd + '" stroke-width="' + pd(0.1) + '" fill="none"/><circle cx="' + pd(1.5) + '" cy="' + pd(1.4) + '" r="' + pd(0.25) + '" stroke="' + qd + '" stroke-width="' + pd(0.1) + '" fill="none"/></pattern>' +
'</defs>';
}
function $a(od) {
var pd = 1e-3, qd = 4e-4, rd = 2e-4, sd = {}, td = [], ud = { ext: [], int: [] };
(od || []).forEach(function (Dd) {
var Ed = Dd.pts || [], Fd = Ed.length, Gd, Hd = 0; if (Fd > 1 && Math.abs(Ed[0][0] - Ed[Fd - 1][0]) < 1e-9 && Math.abs(Ed[0][1] - Ed[Fd - 1][1]) < 1e-9) Fd--; if (Fd < 3) return;
var Id = [Infinity, Infinity, -Infinity, -Infinity];
for (Gd = 0; Gd < Fd; Gd++) { var Jd = Ed[Gd], Kd = Ed[(Gd + 1) % Fd]; Hd += Jd[0] * Kd[1] - Kd[0] * Jd[1]; Id[0] = Math.min(Id[0], Jd[0]); Id[1] = Math.min(Id[1], Jd[1]); Id[2] = Math.max(Id[2], Jd[0]); Id[3] = Math.max(Id[3], Jd[1]); }
if (!(Math.abs(Hd) > 1e-9)) return; td.push({ P: Ed, n: Fd, bx: Id, g: Dd.g, A: Hd, it: Dd });
});
var vd = {}; td.forEach(function (Dd) { if (Dd.g != null) (vd[Dd.g] = vd[Dd.g] || []).push(Dd); });
td.forEach(function (Dd) {
var Ed = Dd.P, Fd = Dd.n, Gd = Dd.A, Hd = Dd.it, Id, Jd = false, Kd = Dd.g != null ? vd[Dd.g] : null; if (Hd.soCorpo) return;
if (Kd && Kd.length > 1) {
var Ld = Ed[1][0] - Ed[0][0], Md = Ed[1][1] - Ed[0][1], Nd = Math.sqrt(Ld * Ld + Md * Md) || 1, Od = Gd > 0 ? 1e-3 : -1e-3, Pd = (Ed[0][0] + Ed[1][0]) / 2 - Md / Nd * Od, Qd = (Ed[0][1] + Ed[1][1]) / 2 + Ld / Nd * Od;
Kd.forEach(function (ae) { if (ae !== Dd && zd(ae, Pd, Qd)) Jd = !Jd; });
}
if (Jd) Gd = -Gd;
for (Id = 0; Id < Fd; Id++) {
var Rd = Ed[Id], Sd = Ed[(Id + 1) % Fd], Td = Sd[0] - Rd[0], Ud = Sd[1] - Rd[1], Vd = Math.sqrt(Td * Td + Ud * Ud), Wd = Gd > 0 ? 1 : -1; if (!(Vd > rd)) continue;
Td /= Vd; Ud /= Vd; if (Td < -1e-6 || (Math.abs(Td) <= 1e-6 && Ud < 0)) { Td = -Td; Ud = -Ud; Wd = -Wd; }
var Xd = Math.atan2(Ud, Td), Yd = Math.round(Math.PI / 2 / pd), Zd;
if (Xd < -Math.PI / 2 + pd / 2) { Td = -Td; Ud = -Ud; Wd = -Wd; Zd = Yd; } else Zd = Xd > Math.PI / 2 - pd / 2 ? Yd : Math.round(Xd / pd);
var _d = Rd[0] * Td + Rd[1] * Ud, $d = Sd[0] * Td + Sd[1] * Ud;
(sd[Zd] = sd[Zd] || []).push({ o: Td * Rd[1] - Ud * Rd[0], t0: Math.min(_d, $d), t1: Math.max(_d, $d), s: Wd, dx: Td, dy: Ud, h: String(Hd.camada || "") + "|" + String(Hd.hach || "") });
}
});
var wd = 2, xd = {};
td.forEach(function (Dd, Ed) { for (var Fd = Math.floor((Dd.bx[0] - 1e-3) / wd); Fd <= Math.floor((Dd.bx[2] + 1e-3) / wd); Fd++) for (var Gd = Math.floor((Dd.bx[1] - 1e-3) / wd); Gd <= Math.floor((Dd.bx[3] + 1e-3) / wd); Gd++) (xd[Fd + "," + Gd] = xd[Fd + "," + Gd] || []).push(Ed); });
function yd(Dd, Ed, Fd, Gd) {
var Hd = Math.floor(Dd / wd), Id = Math.floor(Fd / wd), Jd = Math.floor(Ed / wd), Kd = Math.floor(Gd / wd); if (Hd === Id && Jd === Kd) return xd[Hd + "," + Jd] || [];
var Ld = {}, Md = []; for (var Nd = Hd; Nd <= Id; Nd++) for (var Od = Jd; Od <= Kd; Od++) (xd[Nd + "," + Od] || []).forEach(function (Pd) { if (!Ld[Pd]) { Ld[Pd] = 1; Md.push(Pd); } }); return Md;
}
function zd(Dd, Ed, Fd) {
var Gd = Dd.bx, Hd = false; if (Ed < Gd[0] || Ed > Gd[2] || Fd < Gd[1] || Fd > Gd[3]) return false;
for (var Id = 0, Jd = Dd.n - 1; Id < Dd.n; Jd = Id++) { var Kd = Dd.P[Id], Ld = Dd.P[Jd]; if ((Kd[1] > Fd) !== (Ld[1] > Fd) && Ed < (Ld[0] - Kd[0]) * (Fd - Kd[1]) / (Ld[1] - Kd[1]) + Kd[0]) Hd = !Hd; }
return Hd;
}
function Ad(Dd, Ed) {
var Fd = yd(Dd, Ed, Dd, Ed), Gd = null, Hd, Id;
for (Hd = 0; Hd < Fd.length; Hd++) {
Id = td[Fd[Hd]]; if (!zd(Id, Dd, Ed)) continue; if (Id.g == null) return true;
Gd = Gd || {}; Gd[Id.g] = !Gd[Id.g];
}
if (Gd) for (Hd in Gd) if (Gd[Hd]) return true;
return false;
}
function Bd(Dd, Ed, Fd) {
var Gd = Dd.g, Hd = function (Od) { return -Gd.dy * Dd.o + Gd.dx * Od; }, Id = function (Od) { return Gd.dx * Dd.o + Gd.dy * Od; }, Jd = Math.min(Hd(Ed), Hd(Fd)) - 1e-3, Kd = Math.max(Hd(Ed), Hd(Fd)) + 1e-3, Ld = Math.min(Id(Ed), Id(Fd)) - 1e-3, Md = Math.max(Id(Ed), Id(Fd)) + 1e-3, Nd = [];
yd(Jd, Ld, Kd, Md).forEach(function (Od) {
var Pd = td[Od]; if (Pd.bx[0] > Kd || Pd.bx[2] < Jd || Pd.bx[1] > Md || Pd.bx[3] < Ld) return;
for (var Qd = 0; Qd < Pd.n; Qd++) {
var Rd = Pd.P[Qd], Sd = Pd.P[(Qd + 1) % Pd.n], Td = Gd.dx * Rd[1] - Gd.dy * Rd[0] - Dd.o, Ud = Gd.dx * Sd[1] - Gd.dy * Sd[0] - Dd.o; if (!(Td > 6e-4 && Ud < -6e-4) && !(Td < -6e-4 && Ud > 6e-4)) continue;
var Vd = Td / (Td - Ud), Wd = (Rd[0] + (Sd[0] - Rd[0]) * Vd) * Gd.dx + (Rd[1] + (Sd[1] - Rd[1]) * Vd) * Gd.dy; if (Wd > Ed + rd && Wd < Fd - rd) Nd.push(Wd);
}
});
return Nd;
}
function Cd(Dd, Ed, Fd, Gd) { var Hd = Ed.g, Id = -Hd.dy * Ed.o, Jd = Hd.dx * Ed.o; Dd.push([Id + Hd.dx * Fd, Jd + Hd.dy * Fd, Id + Hd.dx * Gd, Jd + Hd.dy * Gd]); }
Object.keys(sd).forEach(function (Dd) {
var Ed = sd[Dd].sort(function (Xd, Yd) { return Xd.o - Yd.o; }), Fd = 0;
while (Fd < Ed.length) {
var Gd = Fd + 1; while (Gd < Ed.length && Ed[Gd].o - Ed[Gd - 1].o <= qd) Gd++;
var Hd = Ed.slice(Fd, Gd), Id = [], Jd = 0; Fd = Gd; Hd.forEach(function (Xd) { Id.push(Xd.t0, Xd.t1); Jd += Xd.o; }); Jd /= Hd.length; Id.sort(function (Xd, Yd) { return Xd - Yd; });
var Kd = null, Ld = { g: Hd[0], o: Jd }, Md = [];
for (var Nd = 0; Nd + 1 < Id.length; Nd++) if (Id[Nd + 1] - Id[Nd] > rd) Md = Md.concat(Bd(Ld, Id[Nd], Id[Nd + 1]));
if (Md.length) Id = Id.concat(Md).sort(function (Xd, Yd) { return Xd - Yd; });
for (Nd = 0; Nd + 1 < Id.length; Nd++) {
var Od = Id[Nd], Pd = Id[Nd + 1]; if (Pd - Od < rd) continue;
var Qd = (Od + Pd) / 2, Rd = null, Sd = null; Hd.forEach(function (Xd) { if (Xd.t0 <= Qd && Xd.t1 >= Qd) { if (Xd.s > 0) Rd = Xd; else Sd = Xd; } });
var Td = Rd && Sd ? (Rd.h === Sd.h ? null : "int") : (Rd || Sd ? "ext" : null);
if (Td === "ext") { var Ud = -Ld.g.dy * Jd + Ld.g.dx * Qd, Vd = Ld.g.dx * Jd + Ld.g.dy * Qd, Wd = Rd ? -6e-4 : 6e-4; if (Ad(Ud - Ld.g.dy * Wd, Vd + Ld.g.dx * Wd)) Td = null; }
if (Kd && Kd.tipo === Td && Od - Kd.t1 < rd) { Kd.t1 = Pd; continue; }
if (Kd) Cd(ud[Kd.tipo], Ld, Kd.t0, Kd.t1); Kd = Td ? { tipo: Td, t0: Od, t1: Pd } : null;
}
if (Kd) Cd(ud[Kd.tipo], Ld, Kd.t0, Kd.t1);
}
});
return ud;
}
var ab = 0.045, bb = 6000;
function cb(od, pd, qd) {
if (!od || !od.length || od.length > bb) return null;
function rd(wd) {
var xd = 1e-6; function yd(zd, Ad) { return Math.abs(wd[zd] - Ad) < xd && Math.abs(wd[zd + 2] - Ad) < xd; }
return yd(0, pd.x0) || yd(0, pd.x1) || yd(1, pd.y0) || yd(1, pd.y1);
}
var sd = "", td = od.map(function (wd) {
var xd = wd.pts || [], yd = xd.length, zd = 0, Ad = 0, Bd, Cd, Dd; for (Bd = 0; Bd < yd; Bd++) { Cd = xd[Bd]; Dd = xd[(Bd + 1) % yd]; zd += Cd[0] * Dd[1] - Dd[0] * Cd[1]; Ad += Math.sqrt((Dd[0] - Cd[0]) * (Dd[0] - Cd[0]) + (Dd[1] - Cd[1]) * (Dd[1] - Cd[1])); }
if (wd.arcos) sd += ja(xd, true, wd.arcos);
return { pts: xd, camada: Ad > 0 && Math.abs(zd) / Ad <= ab ? "revest" : "corpo", hach: "", g: wd.u != null ? String(wd.u) : null, soCorpo: !!wd.arcos };
}), ud = $a(td);
if (qd) ud.ext = eb(ud.ext);
if (pd) { ud.ext = ud.ext.filter(function (wd) { return !rd(wd); }); ud.int = ud.int.filter(function (wd) { return !rd(wd); }); }
function vd(wd) { return wd.map(function (xd) { return "M" + ia(xd[0]) + " " + ia(xd[1]) + "L" + ia(xd[2]) + " " + ia(xd[3]); }).join(""); }
return { ext: vd(ud.ext) + sd, int: vd(ud.int), segs: ud };
}
var db = 0.004;
function eb(od) {
var pd = {}, qd = [];
od.forEach(function (rd) {
var sd = rd[2] - rd[0], td = rd[3] - rd[1], ud = Math.sqrt(sd * sd + td * td); if (ud <= db) return; sd /= ud; td /= ud; if (sd < -1e-3 || (sd <= 1e-3 && td < 0)) { sd = -sd; td = -td; }
var vd = Math.round(Math.atan2(td, sd) / 2e-3), wd = pd[vd] || (pd[vd] = { dx: sd, dy: td, L: [] }), xd = rd[0] * wd.dx + rd[1] * wd.dy, yd = rd[2] * wd.dx + rd[3] * wd.dy;
wd.L.push({ o: wd.dx * rd[1] - wd.dy * rd[0], a: Math.min(xd, yd), b: Math.max(xd, yd), l: rd, tira: [] });
});
Object.keys(pd).forEach(function (rd) {
var sd = pd[rd], td = sd.L.sort(function (ud, vd) { return ud.o - vd.o; });
td.forEach(function (ud, vd) { for (var wd = vd + 1; wd < td.length && td[wd].o - ud.o <= db; wd++) { var xd = Math.max(ud.a, td[wd].a), yd = Math.min(ud.b, td[wd].b); if (yd - xd > 1e-4) { ud.tira.push([xd, yd]); td[wd].tira.push([xd, yd]); } } });
td.forEach(function (ud) {
if (!ud.tira.length) { qd.push(ud.l); return; }
var vd = ud.a; ud.tira.sort(function (wd, xd) { return wd[0] - xd[0]; }).concat([[ud.b, ud.b]]).forEach(function (wd) {
if (wd[0] - vd > db) qd.push([vd * sd.dx - ud.o * sd.dy, vd * sd.dy + ud.o * sd.dx, wd[0] * sd.dx - ud.o * sd.dy, wd[0] * sd.dy + ud.o * sd.dx]); vd = Math.max(vd, wd[1]);
});
});
});
return qd;
}
var fb = 0.03;
function gb(od) {
var pd = []; od.uniao.forEach(function (td) { (td.itens || []).forEach(function (ud) { if (ud.k === "camada" && ud.hach !== "fino") pd.push(ud); }); }); if (!pd.length) return;
var qd = eb($a(pd).ext).map(function (td) { var ud = td[2] - td[0], vd = td[3] - td[1], wd = Math.sqrt(ud * ud + vd * vd); return { l: td, ux: ud / wd, uy: vd / wd, c: wd }; }), rd = [];
function sd(td, ud) { return od.corpos.some(function (vd) { var wd = vd.pts, xd = false, yd, zd; for (yd = 0, zd = wd.length - 1; yd < wd.length; zd = yd++) if ((wd[yd][1] > ud) !== (wd[zd][1] > ud) && td < (wd[zd][0] - wd[yd][0]) * (ud - wd[yd][1]) / (wd[zd][1] - wd[yd][1]) + wd[yd][0]) xd = !xd; return xd; }); }
qd.forEach(function (td, ud) {
if (td.c > 0.3) return;
qd.forEach(function (vd, wd) {
if (ud === wd || (vd.c <= 0.3 && wd < ud)) return; if (Math.abs(td.ux * vd.uy - td.uy * vd.ux) > 1e-2) return;
var xd = vd.l[0] - td.l[0], yd = vd.l[1] - td.l[1], zd = td.ux * yd - td.uy * xd; if (Math.abs(zd) <= db || Math.abs(zd) > fb) return;
var Ad = xd * td.ux + yd * td.uy, Bd = (vd.l[2] - td.l[0]) * td.ux + (vd.l[3] - td.l[1]) * td.uy, Cd = Math.max(0, Math.min(Ad, Bd)), Dd = Math.min(td.c, Math.max(Ad, Bd)); if (Dd - Cd < 0.02) return;
var Ed = -td.uy * zd, Fd = td.ux * zd, Gd = function (Kd) { return td.l[0] + td.ux * Kd; }, Hd = function (Kd) { return td.l[1] + td.uy * Kd; }, Id = (Cd + Dd) / 2, Jd = 0.004;
if (sd(Gd(Id) + Ed / 2, Hd(Id) + Fd / 2) || !sd(Gd(Cd - Jd) + Ed / 2, Hd(Cd - Jd) + Fd / 2) && !sd(Gd(Dd + Jd) + Ed / 2, Hd(Dd + Jd) + Fd / 2)) return;
if (!sd(Gd(Id) - Ed * 0.2, Hd(Id) - Fd * 0.2) || !sd(Gd(Id) + Ed * 1.2, Hd(Id) + Fd * 1.2)) return;
rd.push([[Gd(Cd), Hd(Cd)], [Gd(Dd), Hd(Dd)], [Gd(Dd) + Ed, Hd(Dd) + Fd], [Gd(Cd) + Ed, Hd(Cd) + Fd]]);
});
});
rd.forEach(function (td) { od.corpos.push({ id: "", mat: "alvenaria", pts: td }); od.uniao.push({ itens: [{ k: "camada", camada: "corpo", hach: "alvenaria", pts: td }] }); });
}
var hb = 0.5, ib = 0.18, jb = 4, kb = 1;
function lb(od, pd, qd) {
var rd = [], sd, td = "", ud = qd ? Yb(qd, jb, pd) : hb, vd = qd ? Yb(qd, kb, pd) : ib; od.forEach(function (yd) { (yd.itens || []).forEach(function (zd) { if (zd.k === "camada" && zd.hach !== "fino") rd.push(zd); }); }); if (!rd.length) return "";
sd = $a(rd); if (i[pd.parede]) sd.ext = eb(sd.ext);
var wd = P ? P.corte.contorno : "#000000"; if (P && P.inst && qd) ud = Yb(qd, P.corte.pena, pd);
function xd(yd) { return yd.map(function (zd) { return "M" + ia(zd[0]) + " " + ia(zd[1]) + "L" + ia(zd[2]) + " " + ia(zd[3]); }).join(""); }
if (sd.int.length) td += '<path d="' + xd(sd.int) + '" fill="none" class="d2-wf-divisa" data-mm="' + vd + '" stroke="' + wd + '" stroke-width="' + ia(vd * 96 / 25.4) + '" ' + ka + "/>";
if (sd.ext.length) td += '<path d="' + xd(sd.ext) + '" fill="none" class="d2-wf-contorno" data-mm="' + ud + '" stroke="' + wd + '" stroke-linecap="square" stroke-width="' + ia(ud * 96 / 25.4) + '" ' + ka + "/>";
return td;
}
function mb(od, pd, qd, rd, sd) {
if (!od || !od.length || rd === "baixo") return "";
var td = pd.escala / 1000, ud = rd !== "medio", vd = !!O(pd).cam, wd = '<g class="d2-wf' + (vd ? " d2-wf-cad" : "") + '" data-wf-nivel="' + (ud ? "alto" : "medio") + '">' + _a(td);
var xd = { osb: 1, la: 1, gesso: 1, cimenticia: 1, ripa: 1, madeira: 1, alvenaria: 1, bloco: 1, concreto: 1, argamassa: 1, eps: 1, celular: 1 };
var yd = u(od, pd), zd = od;
if (yd) {
var Ad = {}; yd.corpos.forEach(function (Cd) { Ad[Cd.mat] = (Ad[Cd.mat] || "") + ja(Cd.pts, true); });
Object.keys(Ad).sort().forEach(function (Cd) { wd += '<path d="' + Ad[Cd] + '" fill="' + s(q(pd, Cd)) + '" class="d2-wf-corpo" data-hach="' + Cd + '" stroke="none"/>'; });
od = yd.resto; zd = yd.uniao;
}
var Bd = { imper: "#222", aco: "#111", ceramica: "#8a8a8a", solido: "#e6e6e6", vazio: "#fff" };
od.forEach(function (Cd) {
var Dd = '<g class="d2-wf-parede" data-wf="' + ha(Cd.id) + '"' + (Cd.camadas ? ' data-camadas="1"' : "") + '>';
(Cd.itens || []).forEach(function (Jd) {
if (Jd.k === "camada") {
if (Jd.hach === "fino") return;
var Kd = xd[Jd.hach] ? "url(#d2-wf-" + Jd.hach + ")" : (Bd[Jd.hach] || "#e6e6e6");
if (vd) {
var Ld = Jd.face === "nucleo";
Dd += '<path d="' + ja(Jd.pts, true) + '" fill="' + (Ld && Cd.existente ? "url(#d2-hach-ex)" : "#ffffff") + '" class="d2-wf-camada d2-wf-linha-camada" data-camada="' + ha(Jd.camada) + '" data-hach="' + ha(Jd.hach) + '" data-face="' + ha(Jd.face || "") + '" data-mm="' + (Ld ? "0.5" : "0.13") + '" stroke-width="' + ia(Ld ? N : M) + '" ' + ka + ' style="stroke:#000000;fill:' + (Ld && Cd.existente ? "url(#d2-hach-ex)" : "#ffffff") + '"/>';
return;
}
Dd += '<path d="' + ja(Jd.pts, true) + '" fill="' + Kd + '" class="d2-wf-camada" data-camada="' + ha(Jd.camada) + '" data-hach="' + ha(Jd.hach) + '" stroke="none"/>';
} else if (Jd.k === "linha") {
var Md = Jd.hach === "vapor" ? oa([0.35, 0.7], td) : oa([1.4, 0.8], td);
Dd += '<path d="M' + ia(Jd.a[0]) + " " + ia(Jd.a[1]) + "L" + ia(Jd.b[0]) + " " + ia(Jd.b[1]) + '" fill="none" class="d2-wf-linha" data-camada="' + ha(Jd.camada) + '" stroke="#1a1a1a" stroke-width="' + qd.corte * 0.7 + '" ' + ka + Md + "/>";
}
});
if (ud) {
(Cd.itens || []).forEach(function (Jd) {
if (Jd.k !== "montante") return;
if (Jd.aco) { Dd += '<path d="' + ja(Jd.pts, true) + '" fill="#111" class="d2-wf-montante d2-aco" data-tipo="' + ha(Jd.tipo) + '" stroke="#000" stroke-width="' + qd.vista + '" ' + ka + "/>"; return; }
Dd += '<path d="' + ja(Jd.pts, true) + '" fill="url(#d2-wf-madeira)" class="d2-wf-montante" data-tipo="' + ha(Jd.tipo) + '" stroke="#000" stroke-width="' + qd.corte + '" ' + ka + "/>";
});
var Ed = 1.4 * td, Fd = pd.letraMin ? pd.textoCota * td : (pd.textoCota || 2.5) * td * 0.9, Gd = (Cd.metade || 0.06) + 6 * td, Hd = (Cd.n || [0, 1])[0], Id = (Cd.n || [0, 1])[1];
(Cd.cotas || []).forEach(function (Jd) {
var Kd = Jd.b[0] - Jd.a[0], Ld = Jd.b[1] - Jd.a[1], Md = Math.sqrt(Kd * Kd + Ld * Ld); if (!(Md > 1e-6)) return;
if (Md < (pd.letraMin ? 7 : 5.5) * td) return;
var Nd = Kd / Md, Od = Ld / Md, Pd = [Jd.a[0] + Hd * Gd, Jd.a[1] + Id * Gd], Qd = [Jd.b[0] + Hd * Gd, Jd.b[1] + Id * Gd];
function Rd(Vd, Wd, Xd, Yd) { return '<line x1="' + ia(Vd) + '" y1="' + ia(Wd) + '" x2="' + ia(Xd) + '" y2="' + ia(Yd) + '" stroke="' + (pd.corCotas || "#1a1a1a") + '" stroke-width="' + qd.cota + '" ' + ka + "/>"; }
var Sd = Math.atan2(Od, Nd) * 180 / Math.PI; if (Sd >= 89) Sd -= 180; else if (Sd < -91) Sd += 180;
var Td = (Pd[0] + Qd[0]) / 2 + Hd * 0.9 * td, Ud = (Pd[1] + Qd[1]) / 2 + Id * 0.9 * td;
Dd += '<g class="d2-wf-cota">' + Rd(Jd.a[0] + Hd * (Cd.metade || 0.06) * 1.0, Jd.a[1] + Id * (Cd.metade || 0.06) * 1.0, Pd[0] + Hd * 1.2 * td, Pd[1] + Id * 1.2 * td) +
Rd(Jd.b[0] + Hd * (Cd.metade || 0.06) * 1.0, Jd.b[1] + Id * (Cd.metade || 0.06) * 1.0, Qd[0] + Hd * 1.2 * td, Qd[1] + Id * 1.2 * td) +
Rd(Pd[0], Pd[1], Qd[0], Qd[1]) + Rd(Pd[0] - (Nd + Hd) * Ed * 0.5, Pd[1] - (Od + Id) * Ed * 0.5, Pd[0] + (Nd + Hd) * Ed * 0.5, Pd[1] + (Od + Id) * Ed * 0.5) +
Rd(Qd[0] - (Nd + Hd) * Ed * 0.5, Qd[1] - (Od + Id) * Ed * 0.5, Qd[0] + (Nd + Hd) * Ed * 0.5, Qd[1] + (Od + Id) * Ed * 0.5) +
pa(Td, Ud, Fd, ha(Jd.texto), "d2-cota-tx d2-wf-cota-tx", "middle", ia(Sd), pd.corCotas ? ' style="fill:' + pd.corCotas + '"' : "") + '</g>';
});
}
wd += Dd + "</g>";
});
return wd + (vd ? "" : lb(zd, pd, sd)) + "</g>";
}
var nb = {
existente: { cor: "#8a8a8a", fill: "#e4e4e4", tr: "" },
demolido: { cor: "#3a3a3a", fill: "none", px: "6 4", mm: [1.5, 1] },
temporario: { cor: "#3a3a3a", fill: "none", px: "9 3 2 3", mm: [8, 1.5, 1, 1.5] }
};
function ob(od, pd) {
if (od.tr != null) return od.tr;
return ' stroke-dasharray="' + od.px + '" data-traco="' + od.mm.map(function (qd) { return ia(qd * (pd > 0 ? pd : 0.05)); }).join(" ") + '"';
}
function pb(od, pd, qd, rd, sd) {
var td = "";
function ud(vd) {
if (!sd) return nb[vd] || nb.existente;
var wd = sd[vd === "temporario" ? "demolido" : vd] || sd.existente;
return wd.tracejado ? { cor: wd.cor, fill: wd.fill, px: "6 4", mm: wd.tracejado } : { cor: wd.cor, fill: wd.fill, tr: "" };
}
Object.keys(pd || {}).forEach(function (vd) {
var wd = ud(vd), xd = "";
(pd[vd] || []).forEach(function (yd) { xd += "M" + ia(yd[0]) + " " + ia(yd[1]) + "L" + ia(yd[2]) + " " + ia(yd[3]); });
if (xd) td += '<path d="' + xd + '" fill="none" class="d2-fase d2-fase-' + vd + '" stroke="' + wd.cor + '"' + (sd ? ' style="stroke:' + wd.cor + '"' : "") + ob(wd, rd) + ' stroke-width="' + qd.vista + '" ' + ka + "/>";
});
Object.keys(od || {}).forEach(function (vd) {
var wd = ud(vd), xd = od[vd], yd = sd ? ' style="stroke:' + wd.cor + '"' : "";
if (xd.s && wd.fill !== "none") td += '<path d="' + xd.s + '" fill="' + wd.fill + '" fill-rule="evenodd" class="d2-fase d2-fase-' + vd + '" stroke="' + wd.cor + '" stroke-opacity="0"' + yd + ' stroke-width="' + qd.corte + '" ' + ka + "/>";
if (xd.f) td += '<path d="' + xd.f + '" fill="' + wd.fill + '" fill-rule="evenodd" class="d2-fase d2-fase-' + vd + '" stroke="' + wd.cor + '"' + yd + ob(wd, rd) + ' stroke-width="' + qd.corte + '" ' + ka + "/>";
if (xd.a) td += '<path d="' + xd.a + '" fill="none" class="d2-fase d2-fase-' + vd + '" stroke="' + wd.cor + '"' + yd + ob(wd, rd) + ' stroke-width="' + qd.corte + '" ' + ka + "/>";
});
return td;
}
function qb(od, pd, qd, rd, sd) {
var td = pd.x + 4 * qd, ud = pd.y + pd.h - 19 * qd, vd = '<g class="d2-legenda-reforma" data-d2-conv="reforma">';
vd += pa(td, ud, W(sd, 2.6) * qd, "LEGENDA", "d2-leg-tit");
[["novo", "A CONSTRUIR"], ["demolido", "A DEMOLIR"], ["existente", "EXISTENTE A MANTER"]].forEach(function (wd, xd) {
var yd = od[wd[0]], zd = ud + 3 * qd + xd * 5.4 * qd, Ad = 14 * qd, Bd = 3.6 * qd;
vd += '<rect x="' + ia(td) + '" y="' + ia(zd) + '" width="' + ia(Ad) + '" height="' + ia(Bd) + '" fill="' + (wd[0] === "novo" ? "url(#d2-hach-n)" : yd.fill) + '" stroke="' + yd.cor + '" style="stroke:' + yd.cor + '"' +
(yd.tracejado ? oa(yd.tracejado, qd) : "") + ' stroke-width="' + rd.vista + '" ' + ka + ' data-d2-conv-item="' + wd[0] + '"/>';
vd += pa(td + Ad + 3 * qd, zd + Bd * 0.75, W(sd, 2.4) * qd, ha(wd[1]), "d2-leg-tx");
});
return vd + "</g>";
}
function rb(od) {
var pd = [];
if (!od) return pd;
(od.folhas || []).forEach(function (qd) { (qd || []).forEach(function (rd) { pd.push(rd); }); });
(od.arcos || []).forEach(function (qd) {
if (!qd || !qd.c || !qd.de || !qd.ate) return;
pd.push(qd.de, qd.ate);
var rd = (qd.de[0] + qd.ate[0]) / 2 - qd.c[0], sd = (qd.de[1] + qd.ate[1]) / 2 - qd.c[1], td = Math.sqrt(rd * rd + sd * sd) || 1;
pd.push([qd.c[0] + rd / td * qd.r, qd.c[1] + sd / td * qd.r]);
});
(od.linhas || []).forEach(function (qd) { pd.push([qd[0], qd[1]], [qd[2], qd[3]]); });
(od.detalhes || []).forEach(function (qd) { (qd || []).forEach(function (rd) { pd.push(rd); }); });
return pd;
}
function sb(od) {
if (!od || !(od.r > 0) || !od.c || !od.de || !od.ate) return "";
var pd = (od.de[0] - od.c[0]) * (od.ate[1] - od.c[1]) - (od.de[1] - od.c[1]) * (od.ate[0] - od.c[0]);
return "M" + ia(od.de[0]) + " " + ia(od.de[1]) + "A" + ia(od.r) + " " + ia(od.r) + " 0 0 " + (pd > 0 ? 1 : 0) + " " + ia(od.ate[0]) + " " + ia(od.ate[1]);
}
function tb(od, pd, qd, rd) {
var sd = {}, td = "";
od.forEach(function (ud) {
if (!ud) return;
var vd = rd ? (ud.k || "_") : "_", wd = sd[vd] || (sd[vd] = { f: "", g: "", d: "" });
(ud.folhas || []).forEach(function (xd) { wd.f += ja(xd, true); });
(ud.arcos || []).forEach(function (xd) { wd.g += sb(xd); });
(ud.linhas || []).forEach(function (xd) { wd.g += "M" + ia(xd[0]) + " " + ia(xd[1]) + "L" + ia(xd[2]) + " " + ia(xd[3]); });
(ud.detalhes || []).forEach(function (xd) { wd.d += ja(xd, true); });
});
Object.keys(sd).sort().forEach(function (ud) {
var vd = sd[ud], wd = qd.marca, xd = qd.vista, yd = "", zd = "";
if (rd) {
var Ad = rd.estilos || {}, Bd = Ad[ud] || Ad._ || { proj: 2, cor: "#000000" };
if (Bd.visivel === false) return;
var Cd = Math.max(1, Math.min(16, Math.round(+Bd.proj) || 2)), Dd = Yb(rd.penas, Cd, pd), Ed = Yb(rd.penas, Math.min(16, Cd + 1), pd);
xd = Zb(Dd, rd.penas); wd = Zb(Ed, rd.penas);
zd = ' data-cat="' + ha(ud) + '" data-mm="' + Dd + '" style="stroke:' + dc(Bd) + '"';
yd = ' data-cat="' + ha(ud) + '" data-mm="' + Ed + '" style="stroke:' + dc(Bd) + '"';
}
if (vd.f) td += '<path d="' + vd.f + '" fill="none" class="d2-vista d2-porta-folha"' + yd + ' stroke-width="' + wd + '" ' + ka + "/>";
if (vd.g) td += '<path d="' + vd.g + '" fill="none" class="d2-vista d2-porta-giro"' + zd + ' stroke-width="' + xd + '" ' + ka + "/>";
if (vd.d) td += '<path d="' + vd.d + '" fill="none" class="d2-vista d2-porta-ferragem"' + zd + ' stroke-width="' + xd + '" ' + ka + "/>";
});
return td ? '<g class="d2-porta">' + td + "</g>" : "";
}
function ub(od) {
var pd = Ob(od.cor);
return 'fill="' + pd + '"' + (/^--[\w-]+$/.test(String(od.token || "")) ? ' style="fill:var(' + od.token + "," + pd + ')"' : "");
}
function vb(od) { var pd = ja(od.pts, true); (od.furos || []).forEach(function (qd) { pd += ja(qd, true); }); return pd; }
function wb(od) {
var pd = "";
(od.itens || []).forEach(function (qd) {
if (qd.hachura === "piso" && qd.pts && qd.pts.length >= 3) { pd += '<path d="' + vb(qd) + '" fill="url(#d2-hach-piso)" fill-rule="evenodd" class="d2-amb-cor d2-piso-remover" data-d2-amb-cor="' + ha(qd.id) + '"/>'; return; }
if (!qd.cor || !qd.pts || qd.pts.length < 3) return;
pd += '<path d="' + vb(qd) + '" ' + ub(qd) + ' fill-rule="evenodd" class="d2-amb-cor" data-d2-amb-cor="' + ha(qd.id) + '"/>';
});
return pd ? '<g class="d2-amb-cores">' + pd + "</g>" : "";
}
var xb = [], yb = [];
function zb(od, pd, qd, rd) {
var sd, td, ud, vd, wd = od && od.length > 2 ? od : null;
function xd(Ed, Fd) { var Gd = false, Hd, Id; for (var Jd = 0, Kd = wd.length - 1; Jd < wd.length; Kd = Jd++) { Hd = wd[Jd]; Id = wd[Kd]; if ((Hd[1] > Fd) !== (Id[1] > Fd) && Ed < (Id[0] - Hd[0]) * (Fd - Hd[1]) / (Id[1] - Hd[1]) + Hd[0]) Gd = !Gd; } return Gd; }
function yd(Ed) {
if (!wd) return true; var Fd = (Ed[0] + Ed[2]) / 2; if (!xd(Fd, (Ed[1] + Ed[3]) / 2)) return false; Ed = [Math.max(Ed[0], Fd - qd), Ed[1], Math.min(Ed[2], Fd + qd), Ed[3]];
for (var Gd = 0; Gd < wd.length; Gd++) { var Hd = wd[Gd], Id = wd[(Gd + 1) % wd.length]; if (Ba([Hd[0], Hd[1], Id[0], Id[1]], Ed)) return false; }
return true;
}
function zd(Ed, Fd) { return [pd[0] + Ed, pd[1] + Fd, pd[2] + Ed, pd[3] + Fd]; }
if (!rd(pd, 0)) return null;
for (var Ad = 0; Ad < 4; Ad++) for (ud = Ad ? 0 : 1; ud <= 22; ud++) for (vd = 0; vd < 16; vd++) {
td = vd % 2 ? (vd + 1) / 2 : -vd / 2; sd = -Math.PI / 2 + td * Math.PI / 8;
var Bd = Math.cos(sd) * ud * 0.15, Cd = Math.sin(sd) * ud * 0.15, Dd = zd(Bd, Cd);
if (!rd(Dd, Ad) && yd(Dd)) return [Bd, Cd];
}
return null;
}
var Ab = /^OST_(Furniture|FurnitureSystems|Casework|PlumbingFixtures|SpecialityEquipment|FoodServiceEquipment|Stairs|StairsRailing|StructuralColumns|Columns)(\||$)/, Bb = /^OST_GenericModel(\||$)/;
function Cb(od, pd, qd, rd, sd) {
if (P && P.inst && P.inst.disc === "eletrica" && rd && rd.eleRef && (rd.eleRef.itens || []).some(function (Dd) { return Dd.camada === "ambientes" && Dd.tipo === "texto"; })) return "";
var td = pd.escala / 1000, ud = "", vd = "", wd = [], xd = null, yd = null, zd = null, Ad = null;
function Bd(Dd) {
var Ed = Ea(1), Fd = rd.linhas || [], Gd = rd.linhasK || [], Hd;
for (Hd = 0; Hd < Fd.length; Hd++) if (Dd.test(Gd[Hd] || "")) Ed.por(Fa(Fd[Hd]), Fd[Hd]);
return Ed;
}
function Cd(Dd, Ed) {
if (!xd) { xd = hd(rd.esquadrias, sd); yd = Ea(1); Ca(rd.portas).forEach(function (Hd) { yd.por(Fa(Hd), Hd); }); }
function Fd(Hd) { return Dd[0] < Hd[2] && Hd[0] < Dd[2] && Dd[1] < Hd[3] && Hd[1] < Dd[3]; }
function Gd(Hd) { return Ba(Hd, Dd); }
if (xd.some(Fd) || wd.some(Fd)) return true;
if (Ed > 2) return false;
if (yd.algum(Dd, Gd)) return true;
if (Ed > 1) return false;
if (!zd) zd = Bd(Ab);
if (zd.algum(Dd, Gd)) return true;
if (Ed > 0) return false;
if (!Ad) Ad = Bd(Bb);
return Ad.algum(Dd, Gd);
}
xb = [];
(od.separadores || []).forEach(function (Dd) { vd += "M" + ia(Dd[0]) + " " + ia(Dd[1]) + "L" + ia(Dd[2]) + " " + ia(Dd[3]); });
if (vd) ud += '<path d="' + vd + '" class="d2-amb-sep" fill="none" stroke-width="' + qd.vista + '" ' + ka + "/>";
(od.itens || []).forEach(function (Dd) {
if (Dd.sel && Dd.pts && Dd.pts.length >= 3)
ud += '<path d="' + vb(Dd) + '" fill="none" class="d2-amb-sel-l" stroke-width="' + ia(qd.marca * 1.6) + '" ' + ka + oa([3, 1.5], td) + "/>";
if (!pd.identAmbiente || !isFinite(Dd.x) || !isFinite(Dd.y)) return;
if (O(pd).etq && Dd.cod) { ud += Db(Dd, pd, qd); return; }
var Ed = W(pd, 3) * td, Fd = W(pd, 2.5) * td, Gd = String(Dd.linha1 || ""), Hd = String(Dd.linha2 || "");
var Id = "", Jd = 0;
if (pd.letraMin && Dd.pts && Dd.pts.length > 2 && Gd.indexOf(" ") > 0) {
var Kd = Infinity, Ld = -Infinity; Dd.pts.forEach(function (Ud) { Kd = Math.min(Kd, Ud[0]); Ld = Math.max(Ld, Ud[0]); });
if (Gd.length * Ed * 0.6 > Ld - Kd - 2 * td) {
var Md = -1; Gd.replace(/ /g, function (Ud, Vd) { if (Md < 0 || Math.abs(Vd - Gd.length / 2) < Math.abs(Md - Gd.length / 2)) Md = Vd; return Ud; });
Id = Gd.slice(0, Md); Gd = Gd.slice(Md + 1); Jd = Ed * 1.02;
}
}
var Nd = Math.max(Id.length * Ed * 0.6, Gd.length * Ed * 0.6, Hd.length * Fd * 0.58, 8 * td);
var Od = wa(Dd.off), Pd = Dd.x + Od.dx, Qd = Dd.y + Od.dz;
var Rd = "";
if (pd.grafico && !pd.letraMin && rd) {
var Sd = [Pd - Nd / 2, Qd - Ed, Pd + Nd / 2, Qd + Fd + 0.8 * td], Td = Od.dx || Od.dz ? null : zb(Dd.pts, Sd, Gd.length * Ed * 0.29, Cd);
if (Td) { Rd = ' data-d2-auto="' + ia(Td[0]) + " " + ia(Td[1]) + '"'; Pd += Td[0]; Qd += Td[1]; Sd = [Sd[0] + Td[0], Sd[1] + Td[1], Sd[2] + Td[0], Sd[3] + Td[1]]; }
wd.push(Sd);
}
if (Od.dx || Od.dz) ud += xa(Dd.x, Dd.y, Pd, Qd, 6 * td, qd, td);
ud += '<g class="d2-amb-tag d2-rotulo' + (pd.letraMin && (Od.dx || Od.dz) ? " d2-parado" : "") + (Dd.sel ? " d2-amb-sel" : "") + (Dd.aviso ? " d2-amb-aviso" : "") + '" data-d2-amb="' + ha(Dd.id) + '" data-d2-rotulo="amb:' + ha(Dd.id) + '"' + Rd + '>' +
'<rect x="' + ia(Pd - Nd / 2 - td) + '" y="' + ia(Qd - Ed - Jd - 1.2 * td) + '" width="' + ia(Nd + 2 * td) + '" height="' + ia(Ed + Jd + Fd + 3.4 * td) + '" class="d2-amb-alvo"/>' +
(P ? sa(R().ambiente(P, (Id ? Id + " " : "") + Gd, Hd, Ed / td, Fd / td), function (Ud, Vd) { return [Pd + Ud * td, Qd + Vd * td]; }, td, { t: "d2-amb-tx d2-amb-nome" }) + "</g>" : (Id ? pa(Pd, Qd - 0.4 * td - Jd, Ed, ha(Id), "d2-amb-tx d2-amb-nome", "middle") : "") +
pa(Pd, Qd - 0.4 * td, Ed, ha(Gd), "d2-amb-tx d2-amb-nome", "middle") +
pa(Pd, Qd + Fd + 0.6 * td, Fd, ha(Hd), "d2-amb-tx d2-amb-num" + (Dd.aviso ? " d2-amb-av" : ""), "middle") + "</g>");
});
return ud ? '<g class="d2-ambientes">' + ud + "</g>" : "";
}
function Db(od, pd, qd) {
var rd = pd.escala / 1000, sd = od.cod, td = wa(od.off), ud = od.x + td.dx, vd = od.y + td.dz;
var wd = String(od.linha1 || "").toUpperCase(), xd = W(pd, 2.0) * rd, yd = W(pd, 1.8) * rd, zd = (pd.letraMin ? yd * 1.45 / rd : 2.6) * rd, Ad = W(pd, 1.4) * rd, Bd = (pd.letraMin ? 4 * 0.6 * pd.letraMin + 3 : 11) * rd, Cd = 'style="fill:#111111"';
var Dd = "H = " + sd.h + "cm", Ed = "A = " + sd.a + " m\u00b2";
var Fd = Math.max(12 * rd, Dd.length * yd * 0.6 + 3 * rd, Ed.length * yd * 0.6 + 3 * rd), Gd = wd.length * xd * 0.62, Hd = ia(M);
var Id = Math.min(-Fd / 2, -Gd / 2, -4 * rd - 1.3 * rd) - 0.4 * rd, Jd = Math.max(Fd / 2, Gd / 2, -4 * rd + 1.3 * rd * 1.6 + Bd) + 0.4 * rd, Kd = -xd - 0.6 * rd, Ld = 1.0 * rd + 3 * zd + 2.4 * rd + 1.2 * rd + 0.5 * rd + (pd.letraMin ? 1.5 * rd : 0);
function Md(be, ce) { return [ud + be + Id, vd + ce + Kd, ud + be + Jd, vd + ce + Ld]; }
function Nd(be, ce, de, ee) { var fe = Math.max(be[0], Math.min(ce, be[2])), ge = Math.max(be[1], Math.min(de, be[3])); return (ce - fe) * (ce - fe) + (de - ge) * (de - ge) < ee * ee; }
function Od(be, ce) { return be[0] < ce[2] && ce[0] < be[2] && be[1] < ce[3] && ce[1] < be[3]; }
function Pd(be, ce) {
var de = Md(be, ce), ee;
for (ee = 0; ee < xb.length; ee++) if (Od(de, xb[ee])) return false;
for (ee = 0; ee < yb.length; ee++) {
var fe = yb[ee], ge = fe.L.cx, he = fe.L.cy;
if (Nd(de, ge, he, 3.4 * rd)) return false;
if (fe.texto && Od(de, [ge - 5 * rd, he - 3.6 * rd, ge + 5 * rd, he + 6.6 * rd])) return false;
}
return true;
}
var Qd = -(Kd + Ld) / 2, Rd = 0, Sd = Pd(0, Qd);
if (!Sd) {
var Td = [], Ud;
for (var Vd = -16; Vd <= 16; Vd++) for (var Wd = -16; Wd <= 16; Wd++) Td.push([Wd * 0.5 * rd, Qd + Vd * 0.5 * rd]);
Td.sort(function (be, ce) { return (be[0] * be[0] + (be[1] - Qd) * (be[1] - Qd)) - (ce[0] * ce[0] + (ce[1] - Qd) * (ce[1] - Qd)); });
for (Ud = 0; Ud < Td.length; Ud++) if (Pd(Td[Ud][0], Td[Ud][1])) { Rd = Td[Ud][0]; Qd = Td[Ud][1]; Sd = true; break; }
}
ud += Rd; vd += Qd;
var Xd = ud - Fd / 2, Yd = vd + 1.0 * rd;
function Zd(be, ce, de, ee) { return '<line x1="' + ia(be) + '" y1="' + ia(ce) + '" x2="' + ia(de) + '" y2="' + ia(ee) + '" stroke-width="' + Hd + '" ' + ka + ' style="stroke:#111111"/>'; }
var Ud = '<g class="d2-amb-tag d2-rotulo d2-amb-cad' + (od.sel ? " d2-amb-sel" : "") + (od.aviso ? " d2-amb-aviso" : "") + '" data-d2-amb="' + ha(od.id) + '" data-d2-rotulo="amb:' + ha(od.id) + '">' +
'<rect x="' + ia(Math.min(Xd, ud - Gd / 2) - rd) + '" y="' + ia(vd - xd - 1.4 * rd) + '" width="' + ia(Math.max(Fd, Gd) + 2 * rd) + '" height="' + ia(xd + 1.4 * rd + 3 * zd + 10 * rd) + '" class="d2-amb-alvo"/>';
Ud += pa(ud, vd, xd, ha(wd), "d2-amb-tx d2-amb-nome", "middle", 0, Cd) + Zd(ud - Gd / 2, vd - xd * 0.98, ud + Gd / 2, vd - xd * 0.98);
Ud += '<rect x="' + ia(Xd) + '" y="' + ia(Yd) + '" width="' + ia(Fd) + '" height="' + ia(3 * zd) + '" fill="none" stroke-width="' + Hd + '" ' + ka + ' style="stroke:#111111"/>' +
Zd(Xd, Yd + zd, Xd + Fd, Yd + zd) + Zd(Xd, Yd + 2 * zd, Xd + Fd, Yd + 2 * zd) + Zd(ud, Yd, ud, Yd + zd);
Ud += pa(ud - Fd / 4, Yd + zd * 0.72, yd, ha(sd.piso || "\u2014"), "d2-amb-tx", "middle", 0, Cd) + pa(ud + Fd / 4, Yd + zd * 0.72, yd, ha(sd.teto || "\u2014"), "d2-amb-tx", "middle", 0, Cd) +
pa(ud, Yd + zd * 1.72, yd, ha(Dd), "d2-amb-tx", "middle", 0, Cd) + pa(ud, Yd + zd * 2.72, yd, ha(Ed), "d2-amb-tx", "middle", 0, Cd);
var _d = Yd + 3 * zd + (pd.letraMin ? 3.6 : 2.4) * rd, $d = 1.2 * rd, ae = ud - 4 * rd;
xb.push(Md(0, 0));
Ud += '<g class="d2-amb-nivel"><circle cx="' + ia(ae) + '" cy="' + ia(_d) + '" r="' + ia($d) + '" fill="#ffffff" stroke-width="' + Hd + '" ' + ka + ' style="stroke:#111111"/>' +
'<path d="M' + ia(ae) + " " + ia(_d) + "L" + ia(ae + $d) + " " + ia(_d) + "A" + ia($d) + " " + ia($d) + " 0 0 0 " + ia(ae) + " " + ia(_d - $d) + "ZM" + ia(ae) + " " + ia(_d) + "L" + ia(ae - $d) + " " + ia(_d) + "A" + ia($d) + " " + ia($d) + " 0 0 0 " + ia(ae) + " " + ia(_d + $d) + 'Z" style="fill:#111111;stroke:none"/>' +
Zd(ae + $d * 1.2, _d + $d * 0.1, ae + $d * 1.2 + Bd, _d + $d * 0.1) + pa(ae + $d * 1.6, _d - 0.4 * rd, Ad, ha(sd.nivel || "0.00"), "d2-amb-tx", "start", 0, Cd) + "</g>";
return Ud + "</g>";
}
function Eb(od, pd, qd) {
var rd = pd.escala / 1000, sd = "", td = W(pd, 1.6) / 1.6, ud = 5 * rd * td, vd = 4.4 * rd * td, wd = Math.max(ud, vd) / 2 + 0.5 * rd, xd = [];
function yd(zd, Ad) {
var Bd;
for (Bd = 0; Bd < xb.length; Bd++) { var Cd = xb[Bd], Dd = Math.max(Cd[0], Math.min(zd, Cd[2])), Ed = Math.max(Cd[1], Math.min(Ad, Cd[3])); if ((zd - Dd) * (zd - Dd) + (Ad - Ed) * (Ad - Ed) < wd * wd) return false; }
for (Bd = 0; Bd < xd.length; Bd++) if (Math.pow(zd - xd[Bd][0], 2) + Math.pow(Ad - xd[Bd][1], 2) < 4 * wd * wd) return false;
return true;
}
od.forEach(function (zd) {
if (!zd || !isFinite(zd.x) || !isFinite(zd.y)) return;
var Ad = +zd.ang || 0, Bd = Math.abs(Ad) > 90 ? 180 : 0, Cd = vd / 2 + 0.8 * rd, Dd = +zd.nx || 0, Ed = +zd.ny || 0, Fd = zd.x + Dd * Cd, Gd = zd.y + Ed * Cd;
if (!yd(Fd, Gd)) {
var Hd = isFinite(zd.len) ? Math.max(0, zd.len / 2 - ud / 2) : 0, Id = 0.75 * rd, Jd = false;
for (var Kd = 1; Kd * Id <= Hd && !Jd; Kd++) [1, -1].some(function (Ld) {
var Md = zd.x + Dd * Cd - Ed * Ld * Kd * Id, Nd = zd.y + Ed * Cd + Dd * Ld * Kd * Id;
if (yd(Md, Nd)) { Fd = Md; Gd = Nd; Jd = true; return true; } return false;
});
}
xd.push([Fd, Gd]);
sd += '<g class="d2-acab-tri" data-cod="' + ha(zd.cod) + '" transform="translate(' + ia(Fd) + " " + ia(Gd) + ") rotate(" + ia(Ad) + ')">' +
'<path d="M' + ia(-ud / 2) + " " + ia(-vd / 2) + "L" + ia(ud / 2) + " " + ia(-vd / 2) + "L0 " + ia(vd / 2) + 'Z" fill="#ffffff" stroke-width="' + ia(M) + '" ' + ka + ' style="stroke:#111111"/>' +
pa(0, -vd * 0.12, W(pd, 1.6) * rd, ha(zd.cod), "d2-amb-tx", "middle", Bd, 'style="fill:#111111"') + "</g>";
});
return sd ? '<g class="d2-acab">' + sd + "</g>" : "";
}
function Fb(od, pd) {
var qd = "", rd = od.length, sd = 0, td;
for (td = 0; td < rd; td++) { var ud = od[td], vd = od[(td + 1) % rd]; sd += ud[0] * vd[1] - vd[0] * ud[1]; }
var wd = sd >= 0 ? 1 : -1, xd = 0.045;
for (var yd = 0; yd < rd; yd++) {
var zd = od[yd], Ad = od[(yd + 1) % rd], Bd = Ad[0] - zd[0], Cd = Ad[1] - zd[1], Dd = Math.sqrt(Bd * Bd + Cd * Cd); if (!(Dd > 1e-6)) continue;
var Ed = Bd / Dd, Fd = Cd / Dd, Gd = [], Hd = -Fd * wd * xd, Id = Ed * wd * xd;
(pd || []).forEach(function (Kd) {
var Ld = (Kd[0] - zd[0]) * Ed + (Kd[1] - zd[1]) * Fd, Md = (Kd[2] - zd[0]) * Ed + (Kd[3] - zd[1]) * Fd;
var Nd = Math.abs((Kd[0] - zd[0]) * Fd - (Kd[1] - zd[1]) * Ed), Od = Math.abs((Kd[2] - zd[0]) * Fd - (Kd[3] - zd[1]) * Ed);
if (Nd > 0.02 || Od > 0.02) return;
var Pd = Math.max(0, Math.min(Ld, Md)), Qd = Math.min(Dd, Math.max(Ld, Md)); if (Qd - Pd > 1e-4) Gd.push([Pd, Qd]);
});
Gd.sort(function (Kd, Ld) { return Kd[0] - Ld[0]; });
var Jd = 0;
Gd.concat([[Dd, Dd]]).forEach(function (Kd) {
if (Kd[0] - Jd > 1e-4) qd += "M" + ia(zd[0] + Hd + Ed * Jd) + " " + ia(zd[1] + Id + Fd * Jd) + "L" + ia(zd[0] + Hd + Ed * Kd[0]) + " " + ia(zd[1] + Id + Fd * Kd[0]);
Jd = Math.max(Jd, Kd[1]);
});
}
return qd;
}
function Gb(od, pd, qd) {
var rd = pd.escala / 1000, sd = "", td = ia(qd.vista * 0.7);
(od.pisos || []).forEach(function (ud) {
var vd = "", wd = "", xd = "";
(ud.pecas || []).forEach(function (Gd) {
if (!Gd || !Gd.pts || Gd.pts.length < 3) return;
var Hd = ja(Gd.pts, true);
if (Gd.t === "b") xd += Hd; else if (Gd.t === "r") wd += Hd; else vd += Hd;
});
var yd = '<g class="d2-pag' + (ud.velha ? " d2-pag-velha" : "") + '" data-d2-pag="' + ha(ud.id) + '" data-d2-pag-n="' + (ud.pecas || []).length + '"><title>Duplo clique para alterar a paginação</title>';
if (O(pd).piso) {
var zd = 0, Ad = "";
(ud.pecas || []).forEach(function (Gd) { if (!Gd || !Gd.pts || Gd.pts.length < 3 || Gd.t === "r" || Gd.t === "b") return; Ad += '<path d="' + ja(Gd.pts, true) + '" fill="' + I[(zd * 7 + (zd >> 2) * 5) % 3] + '" stroke="none" class="d2-pag-cinza"/>'; zd++; });
yd += Ad;
if (ud.contorno && ud.contorno.length >= 3) yd += '<path d="' + Fb(ud.contorno, ud.portas) + '" fill="none" class="d2-pag-rodape" data-mm="1.1" stroke-width="4.2" ' + ka + ' style="stroke:' + J + '"/>';
}
if (wd) yd += '<path d="' + wd + '" fill="none" class="d2-pag-rec"/>';
if (xd) yd += '<path d="' + xd + '" fill="none" class="d2-pag-bol"/>';
if (vd + wd + xd) yd += '<path d="' + vd + wd + xd + '" fill="none" class="d2-pag-pc" stroke-width="' + td + '" ' + ka + (ud.velha ? oa([1.2, 0.8], rd) : "") + "/>";
if (ud.partida && isFinite(ud.partida[0]) && isFinite(ud.partida[1])) {
var Bd = ud.partida[0], Cd = ud.partida[1], Dd = 1.4 * rd;
if (O(pd).piso) {
var Ed = 8 * rd, Fd = 1.6 * rd;
yd += '<g class="d2-pag-setas"><path d="M' + ia(Bd) + " " + ia(Cd) + "L" + ia(Bd + Ed) + " " + ia(Cd) + "M" + ia(Bd + Ed - Fd) + " " + ia(Cd - Fd * 0.6) + "L" + ia(Bd + Ed) + " " + ia(Cd) + "L" + ia(Bd + Ed - Fd) + " " + ia(Cd + Fd * 0.6) +
"M" + ia(Bd) + " " + ia(Cd) + "L" + ia(Bd) + " " + ia(Cd + Ed) + "M" + ia(Bd - Fd * 0.6) + " " + ia(Cd + Ed - Fd) + "L" + ia(Bd) + " " + ia(Cd + Ed) + "L" + ia(Bd + Fd * 0.6) + " " + ia(Cd + Ed - Fd) +
'" fill="none" stroke-width="' + ia(N) + '" ' + ka + ' style="stroke:#111111"/><circle cx="' + ia(Bd) + '" cy="' + ia(Cd) + '" r="' + ia(0.7 * rd) + '" style="fill:#111111;stroke:none"/></g>';
}
yd += '<g class="d2-pag-part" data-d2-pag-part="1"><circle cx="' + ia(Bd) + '" cy="' + ia(Cd) + '" r="' + ia(Dd) + '" fill="none" stroke-width="' + ia(qd.marca || qd.vista) + '" ' + ka + "/>" +
'<path d="M' + ia(Bd - 2 * Dd) + " " + ia(Cd) + "L" + ia(Bd + 2 * Dd) + " " + ia(Cd) + "M" + ia(Bd) + " " + ia(Cd - 2 * Dd) + "L" + ia(Bd) + " " + ia(Cd + 2 * Dd) + '" fill="none" stroke-width="' + ia(qd.vista) + '" ' + ka + "/></g>";
}
if (ud.velha && ud.aviso && isFinite(ud.aviso[0]) && isFinite(ud.aviso[1]) && ((!pd.estiloVista && !pd.estiloEscolhido) || O(pd).piso))
yd += pa(ud.aviso[0], ud.aviso[1] + 7.5 * rd, W(pd, 2.2) * rd, ha("PAGINAÇÃO DESATUALIZADA"), "d2-pag-aviso", "middle") +
pa(ud.aviso[0], ud.aviso[1] + (pd.letraMin ? 12 : 10.5) * rd, W(pd, 2.2) * rd, ha("— REPAGINAR"), "d2-pag-aviso", "middle");
sd += yd + "</g>";
});
(od.paredes || []).forEach(function (ud) {
if (!ud || !ud.a || !ud.b) return;
var vd = "M" + ia(ud.a[0]) + " " + ia(ud.a[1]) + "L" + ia(ud.b[0]) + " " + ia(ud.b[1]);
(ud.marcas || []).forEach(function (wd) { vd += "M" + ia(wd[0]) + " " + ia(wd[1]) + "L" + ia(wd[2]) + " " + ia(wd[3]); });
sd += '<g class="d2-pag-par' + (ud.velha ? " d2-pag-velha" : "") + '" data-d2-pag-par="' + ha(ud.id) + '"><path d="' + vd + '" fill="none" class="d2-pag-rev" stroke-width="' + ia(qd.vista) + '" ' + ka + (ud.velha ? oa([1.2, 0.8], rd) : "") + "/></g>";
});
return sd ? '<g class="d2-paginacao">' + sd + "</g>" : "";
}
function Hb(od, pd) {
var qd = pd.escala / 1000, rd = R(), sd = P.chao;
return rd.chao(P, (od.segs || []).filter(function (td) { return !td[4]; }).map(function (td) { return [td[0] / qd, td[1] / qd, td[2] / qd, td[3] / qd]; })).corpos.map(function (td) {
var ud = "M" + td.map(function (vd) { return ia(vd[0] * qd) + " " + ia(vd[1] * qd); }).join("L") + "Z";
return (sd.fundo ? '<path d="' + ud + '" fill="' + sd.fundo + '" class="d2-vs-chao" style="stroke:none"/>' : "") + (sd.modelo === "pontos" ? '<path d="' + ud + '" fill="url(#d2-hach-vp)" class="d2-vs-chao" style="stroke:none"/>' : "");
}).join("");
}
function Ib(od) {
return '<image class="d2-fundo-img" x="' + ia(od.x) + '" y="' + ia(od.y) + '" width="' + ia(od.w) + '" height="' + ia(od.h) + '" preserveAspectRatio="none"' + (od.chave ? ' data-im="' + ha(od.chave) + '"' : "") + ' style="pointer-events:none" href="' + od.url + '"/>';
}
function Jb(od, pd) {
if (od.tipo === "corte" && od.chao && od.chao.segs && od.chao.segs.length && od.linhasK && od.linhasK.length === (od.linhas || []).length) {
var qd = Math.min.apply(null, od.chao.segs.map(function (zd) { return Math.min(zd[1], zd[3]); })) - 0.005, rd = {}, sd; for (sd in od) rd[sd] = od[sd]; rd.linhas = []; rd.linhasK = [];
od.linhas.forEach(function (zd, Ad) { if ((pd.visualTipo === "elevacao" || /^OST_Structural(Foundation|Columns|Framing)\b/.test(od.linhasK[Ad] || "")) && zd[1] > qd && zd[3] > qd) return; rd.linhas.push(zd); rd.linhasK.push(od.linhasK[Ad]); });
if (P.chao.modelo === "linha") rd.cortes = (od.cortes || []).filter(function (zd) { return !/^IFC(FOOTING|PILE)/i.test(String(zd.ifc || zd.t || "")) || !zd.pts.every(function (Ad) { return Ad[1] > qd; }); });
od = rd;
}
var td = od.anotP7; if (!td || !td.itens) return od;
var ud = {}, vd = {}, wd, xd = P.cota, yd = pd.cotas !== false || (pd.visualCotas != null ? pd.visualCotas : xd.ver); for (wd in od) ud[wd] = od[wd]; for (wd in td) vd[wd] = td[wd];
vd.itens = td.itens.filter(function (zd) { return yd || !zd || !zd.it || zd.it.tipo !== "cota"; }).map(function (zd) {
if (!zd || !zd.it || zd.it.tipo !== "cota" || !zd.t) return zd; var Ad = {}, Bd = {}, Cd; for (Cd in zd) Ad[Cd] = zd[Cd]; for (Cd in zd.t) Bd[Cd] = zd.t[Cd];
if (Bd.marca !== "nenhuma") Bd.marca = xd.marca; Bd.texto = Math.max(xd.texto, pd.letraMin || 0); if (xd.unidade && Bd.unidade && /^(linear|alinhada|radial|diametro|arco)?$/.test(zd.it.cota || "")) { Bd.unidade = xd.unidade; Bd.casas = xd.casas != null ? xd.casas : Bd.casas; } delete Bd.cor; Ad.t = Bd; return Ad;
});
ud.anotP7 = vd; return ud;
}
function Kb(od, pd, qd) {
var rd = pd.escala / 1000, sd = "", td = "", ud = "", vd = 2 * rd, wd = 9 * rd, xd = od.tira || [];
function yd(zd, Ad) { return !xd.some(function (Bd) { return zd + vd * 0.5 > Bd[0] && zd - vd * 1.5 < Bd[1] && Ad < Bd[3] && Ad + vd > Bd[2]; }); }
(od.segs || []).forEach(function (zd) {
if (zd[4]) { ud += "M" + ia(zd[0]) + " " + ia(zd[1]) + "L" + ia(zd[2]) + " " + ia(zd[3]); return; }
sd += "M" + ia(zd[0]) + " " + ia(zd[1]) + "L" + ia(zd[2]) + " " + ia(zd[3]);
var Ad = zd[2] - zd[0], Bd, Cd, Dd, Ed;
for (Bd = Math.ceil(zd[0] / wd); Bd * wd <= zd[2]; Bd++) for (Ed = 0; Ed < 3; Ed++) {
Cd = Bd * wd + Ed * 1.1 * rd; if (Cd < zd[0] + vd || Cd > zd[2]) continue; Dd = zd[1] + (zd[3] - zd[1]) * (Cd - zd[0]) / Ad;
if (yd(Cd, Dd)) td += "M" + ia(Cd) + " " + ia(Dd) + "L" + ia(Cd - vd) + " " + ia(Dd + vd);
}
});
ud = ud ? '<path d="' + ud + '" fill="none" class="d2-vista" data-mm="0.13" stroke-width="' + (P ? M : qd.vista) + '" ' + ka + "/>" : "";
if (P) return '<g class="d2-chao">' + ud + (td && P.chao.modelo === "tracinhos" ? '<path d="' + td + '" fill="none" class="d2-chao-t" stroke-width="' + M + '" ' + ka + "/>" : "") + '<path d="' + sd + '" fill="none" class="d2-chao-l" data-mm="' + P.chao.pena + '" stroke-width="' + ia(P.chao.pena * L) + '" ' + ka + "/></g>";
return '<g class="d2-chao">' + ud + (td ? '<path d="' + td + '" fill="none" class="d2-chao-t" stroke-width="' + qd.vista + '" ' + ka + "/>" : "") + '<path d="' + sd + '" fill="none" class="d2-chao-l" stroke-width="' + ia(qd.corte * 1.4) + '" ' + ka + "/></g>";
}
function Lb(od, pd, qd, rd, sd, td, ud) {
var vd = Math.sqrt(od.dx * od.dx + od.dz * od.dz) || 1, wd = od.dx / vd, xd = od.dz / vd, yd = W(ud, 3) * sd;
function zd(Ed, Fd) { return ia(pd + wd * Ed * rd - xd * Fd * rd) + " " + ia(qd + xd * Ed * rd + wd * Fd * rd); }
var Ad = zd(0.9, 0), Bd = zd(-0.35, 0), Cd = ia(td.marca || td.cota), Dd = rd + yd * 0.95;
return '<g class="d2-norte"><circle cx="' + ia(pd) + '" cy="' + ia(qd) + '" r="' + ia(rd) + '" class="d2-norte-c" stroke-width="' + Cd + '" ' + ka + "/>" +
'<path d="M' + Ad + "L" + zd(-0.7, -0.5) + "L" + Bd + 'Z" class="d2-norte-p" stroke-width="' + Cd + '" ' + ka + "/>" +
'<path d="M' + Ad + "L" + zd(-0.7, 0.5) + "L" + Bd + 'Z" class="d2-norte-c" stroke-width="' + Cd + '" ' + ka + "/>" +
pa(pd + wd * Dd, qd + xd * Dd + yd * 0.36, yd, "N", "d2-norte-tx", "middle") + "</g>";
}
function Mb(od, pd, qd, rd, sd, td) {
var ud = pa(pd, qd + 3 * rd, W(td, 2.8) * rd, "PROJEÇÕES", "d2-amb-leg-tit"), vd = Math.round(sd.vista * 1.25 * 1000) / 1000;
(od || []).forEach(function (wd, xd) {
var yd = Gc[wd]; if (!yd) return;
var zd = qd + 7 * rd + xd * 6 * rd + 2.1 * rd;
ud += '<path d="M' + ia(pd) + " " + ia(zd) + "L" + ia(pd + 8 * rd) + " " + ia(zd) + '" fill="none" stroke="' + yd.cor + '" style="stroke:' + (P ? P.meio : Bc) + '" stroke-width="' + vd + '" ' + ka + oa(yd.traco, rd) + ' class="d2-proj-leg-l" data-d2-proj-leg="' + wd + '"/>';
ud += pa(pd + 10 * rd, zd + 1.2 * rd, W(td, 2.4) * rd, ha(yd.rotulo), "d2-amb-leg-tx");
});
return '<g class="d2-proj-legenda">' + ud + "</g>";
}
function Nb(od, pd, qd, rd, sd, td) {
var ud = pa(pd, qd + 3 * rd, W(td, 2.8) * rd, ha(String(od.titulo || "").toUpperCase()), "d2-amb-leg-tit");
od.itens.forEach(function (vd, wd) {
var xd = qd + 7 * rd + wd * 6 * rd;
ud += '<rect x="' + ia(pd) + '" y="' + ia(xd) + '" width="' + ia(8 * rd) + '" height="' + ia(4.2 * rd) + '" ' + ub(vd) + ' stroke-width="' + sd.cota + '" ' + ka + ' class="d2-amb-leg-cor"/>';
ud += pa(pd + 10 * rd, xd + 3.3 * rd, W(td, 2.4) * rd, ha(vd.rotulo), "d2-amb-leg-tx");
});
return '<g class="d2-amb-legenda">' + ud + "</g>";
}
function Ob(od) { return /^#[0-9a-fA-F]{3,8}$/.test(String(od || "")) ? od : "#333333"; }
function Pb(od, pd) {
var qd = "";
(od || []).forEach(function (sd) {
if (!sd || !sd.href) return;
qd += '<image href="' + ha(sd.href) + '" x="' + ia(sd.x) + '" y="' + ia(sd.y) + '" width="' + ia(sd.w) + '" height="' + ia(sd.h) + '" preserveAspectRatio="none"' + (sd.fundo ? ' opacity="0.35" style="filter:grayscale(1)" data-d2-fundo="1"' : "") +
(Math.abs(+sd.ang || 0) > 1e-6 ? ' transform="rotate(' + ia(+sd.ang) + ')"' : "") + (sd.u ? ' data-d2-inst-img="' + ha(sd.u) + '"' : "") + "/>";
});
if (!qd) return "";
if (pd) {
var rd = "d2ic" + (++Pb.n);
return '<defs><clipPath id="' + rd + '"><rect x="' + ia(pd[0]) + '" y="' + ia(pd[1]) + '" width="' + ia(pd[2] - pd[0]) + '" height="' + ia(pd[3] - pd[1]) + '"/></clipPath></defs>' +
'<g class="d2-inst-img" clip-path="url(#' + rd + ')">' + qd + "</g>";
}
return '<g class="d2-inst-img">' + qd + "</g>";
}
Pb.n = 0;
function Qb(od) { var pd = od && od.visual ? R() : null, qd = pd && pd.existe(od.visual) ? pd.ler(od.visual, od.visualTipo, od.visualTudo) : null, rd = qd && qd.inst ? a.BimVisualInst || null : null; return rd ? { V: qd, I: rd } : null; }
function Rb(od, pd, qd, rd) {
var sd = '<g class="d2-inst">', td = Qb(rd);
if (td) { var ud = od; od = {}; ["linhas", "simbolos", "setas", "textos"].forEach(function (vd) { od[vd] = (ud[vd] || []).filter(function (wd) { return wd.sistema ? !td.I.esconde(td.V, wd.sistema) : td.V.tudo || td.V.inst.disc !== "eletrica"; }).map(function (wd) { if (wd.aviso) return wd; var xd = wd.sistema ? (vd === "textos" ? td.I.corRotulo : td.I.corTubo)(td.V, wd.sistema, wd.cor) : td.V.inst.rotulo || wd.cor, yd; if (xd === wd.cor) return wd; yd = {}; for (var zd in wd) yd[zd] = wd[zd]; yd.cor = xd; return yd; }); }); }
(od.linhas || []).forEach(function (vd) {
var wd = vd.seg || [];
sd += '<line x1="' + ia(wd[0]) + '" y1="' + ia(wd[1]) + '" x2="' + ia(wd[2]) + '" y2="' + ia(wd[3]) + '" stroke="' + Ob(vd.cor) + '"' + (vd.fundo ? ' style="stroke:var(--d2-meiotom,#9aa0a6)" data-d2-fundo="1"' : "") + ' stroke-width="' + ia(vd.chamada || vd.fina ? qd.vista * 0.7 : qd.corte * 0.8) + '" ' + ka +
(vd.tracejado ? oa([3, 1.5], pd) : "") + (vd.chamada ? ' data-d2-chamada="1"' : "") + ' data-d2-inst="' + ha(vd.id) + '"/>';
});
(od.simbolos || []).forEach(function (vd) {
var wd = vd.fundo ? "#9aa0a6" : Ob(vd.cor), xd = Math.max(+vd.r || 0, 0.6 * pd);
if (vd.tipo === "caixa") sd += '<rect x="' + ia(vd.x - xd) + '" y="' + ia(vd.y - xd) + '" width="' + ia(2 * xd) + '" height="' + ia(2 * xd) + '" fill="none" stroke="' + wd + '" stroke-width="' + qd.vista + '" ' + ka + ' data-d2-inst="' + ha(vd.id) + '"/>';
else sd += '<circle cx="' + ia(vd.x) + '" cy="' + ia(vd.y) + '" r="' + ia(xd) + '" fill="' + (vd.tipo === "conexao" ? wd : "none") + '" stroke="' + wd + '" stroke-width="' + qd.vista + '" ' + ka + ' data-d2-inst="' + ha(vd.id) + '"/>';
});
(od.setas || []).forEach(function (vd) {
var wd = vd.fundo ? "#9aa0a6" : Ob(vd.cor);
sd += '<polygon points="' + (vd.pts || []).map(function (xd) { return ia(xd[0]) + "," + ia(xd[1]); }).join(" ") + '" fill="' + wd + '" stroke="' + wd + '" stroke-width="' + qd.vista + '" ' + ka + ' class="d2-seta-esc" data-d2-inst="' + ha(vd.id) + '"/>';
});
(od.textos || []).forEach(function (vd) {
var wd = W(rd, 1.8) * pd, xd = wd / 100;
sd += '<text x="0" y="0" font-size="100" text-anchor="middle" fill="' + Ob(vd.cor) + '" class="d2-inst-tx" transform="translate(' + ia(vd.x) + " " + ia(vd.y - 0.6 * pd) + ") rotate(" + ia(+vd.rot || 0) + ") scale(" + ia(xd) + ')">' + ha(vd.t) + "</text>";
});
return sd + "</g>";
}
function Sb(od, pd, qd) {
var rd = '<g class="d2-eleref">', sd = Qb(qd);
function td(ud) { return (ud || []).map(function (vd) { return ia(vd[0]) + "," + ia(vd[1]); }).join(" "); }
(od.itens || []).forEach(function (ud) {
var vd = ' data-d2-eleref="' + ha(ud.camada || "") + '"' + (ud.peca != null ? ' data-d2-peca="edit:' + ha(ud.peca) + '"' : ""), wd = Ob(sd ? sd.I.corEle(sd.V, ud.camada, ud.cor) : ud.cor), xd = Zb(sd ? sd.I.penaEle(sd.V, ud.camada, +ud.peso || 0.18) : +ud.peso || 0.18);
if (ud.tipo === "linha" || ud.tipo === "arco") rd += "<" + (ud.fechado ? "polygon" : "polyline") + ' points="' + td(ud.pts) + '" fill="none" stroke="' + wd + '" stroke-width="' + xd + '" ' + ka + (ud.traco && ud.traco.length ? oa(ud.traco, pd) : "") + (ud.tipo === "arco" ? ' data-d2-arco="1"' : "") + vd + "/>";
else if (ud.tipo === "poligono") rd += '<polygon points="' + td(ud.pts) + '" fill="' + wd + '" stroke="none"' + vd + "/>";
else if (ud.tipo === "circulo" && ud.c) rd += '<circle cx="' + ia(ud.c[0]) + '" cy="' + ia(ud.c[1]) + '" r="' + ia(+ud.r || 0) + '" fill="' + (ud.cheio ? wd : "none") + '" stroke="' + wd + '" stroke-width="' + xd + '" ' + ka + vd + "/>";
else if (ud.tipo === "texto") {
var yd = ud.al === "C" ? "middle" : (ud.al === "D" ? "end" : "start");
rd += '<text x="0" y="0" font-size="100" text-anchor="' + yd + '" fill="' + wd + '" class="d2-eleref-tx"' + vd + ' transform="translate(' + ia(ud.x) + " " + ia(ud.z) + ")" + (ud.rot ? " rotate(" + ia(+ud.rot) + ")" : "") + " scale(" + ia((qd && qd.letraMin ? Math.max(+ud.altura || 0.1, qd.letraMin * pd) : (+ud.altura || 0.1)) / 100) + ')">' + ha(ud.texto) + "</text>";
}
});
return rd + "</g>";
}
function Tb(od, pd) {
var qd = Math.max(od * 1000 / 800, pd * 1000 / 560);
for (var rd = 0; rd < B.length; rd++) if (B[rd] >= 50 && B[rd] >= qd) return B[rd];
return B[B.length - 1];
}
function Ub(od) {
var pd = {}; (od || []).forEach(function (sd) { pd[String(sd).toUpperCase()] = 1; });
for (var qd = 0; qd < 702; qd++) {
var rd = qd < 26 ? String.fromCharCode(65 + qd) : String.fromCharCode(64 + Math.floor(qd / 26)) + String.fromCharCode(65 + (qd % 26));
if (!pd[rd]) return rd;
}
return "?";
}
var Vb = 96 / 25.4;
function Wb(od, pd) {
var qd = (od && od.escalas) || [], rd = null, sd = Infinity;
qd.forEach(function (td) { var ud = Math.abs(Math.log(td) - Math.log(pd)); if (ud < sd - 1e-12) { sd = ud; rd = td; } });
return rd;
}
function Xb(od, pd, qd) {
var rd = Wb(od, qd), sd = od && od.tabela && od.tabela[String(rd)];
pd = Math.max(1, Math.min(16, Math.round(+pd) || 1));
return sd && sd[pd - 1] != null ? sd[pd - 1] : 0.25;
}
function Yb(od, pd, qd) {
var rd = Xb(od, pd, qd.escala), sd = d(qd.pena);
return sd === 1 ? rd : Math.round(rd * sd * 10000) / 10000;
}
function Zb(od, pd) {
var qd = od * ((pd && pd.pxPorMm) || Vb), rd = (pd && pd.pxMinimo) || 0.5;
return Math.round(Math.max(rd, qd) * 1000) / 1000;
}
function _b(od, pd, qd) {
var rd = od && od[pd]; if (!rd || !rd.mm || !rd.mm.length) return "";
var sd = qd / 1000;
return rd.mm.map(function (td) { return ia(Math.max(0.0001, Math.abs(+td) * sd)); }).join(" ");
}
var $b = "var(--d2-tinta,#111111)", ac = "var(--d2-meiotom,#9aa0a6)";
function bc(od) { var pd = Math.round(+od.transp || 0); return pd > 0 && pd <= 100 ? ' opacity="' + ia(Math.max(0, 1 - pd / 100)) + '"' : ""; }
var cc = { "#2f3338": "esq", "#3d4248": "cob", "#4a4f55": "esc", "#5f656c": "lou", "#6b7178": "piso" };
function dc(od) {
if (od.meioTom) return od.corMeio || ac; var pd = od.cor && String(od.cor).toLowerCase(); if (!pd || pd === "#000000") return $b;
return cc[pd] ? "var(--d2-t-" + cc[pd] + "," + pd + ")" : Ob(od.cor);
}
function ec(od) { return od && od.corCorte && !od.meioTom && od.cor === od.corBase ? od.corCorte : od && od.cor; }
function fc(od) { return od.meioTom ? od.corMeio || ac : dc({ cor: ec(od) }); }
function gc(od) {
if (od.meioTom) return 255; var pd = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(od.cor || ""));
return pd ? Math.round((parseInt(pd[1], 16) * 299 + parseInt(pd[2], 16) * 587 + parseInt(pd[3], 16) * 114) / 1000) : 0;
}
function hc(od, pd, qd, rd, sd) {
if (!pd || pd.tipo !== "padrao" || !(pd.w > 0) || !(pd.h > 0)) return "";
var td = rd ? ac : (sd ? Ob(sd) : $b), ud = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s-]*$/;
var vd = ud.test(pd.traco || "") ? pd.traco : "", wd = ud.test(pd.cheio || "") ? pd.cheio : "";
return '<pattern id="d2p6-' + ha(od) + (rd ? "-mt" : "") + (sd && !rd ? "-c" + ha(String(sd).replace("#", "")) : "") + '" patternUnits="userSpaceOnUse" width="' + ia(pd.w * qd) + '" height="' + ia(pd.h * qd) + '"' +
(pd.rot ? ' patternTransform="rotate(' + (+pd.rot || 0) + ')"' : "") + '><g transform="scale(' + (Math.round(qd * 1e7) / 1e7) + ')">' +
(vd ? '<path d="' + vd + '" fill="none" stroke-width="' + (+pd.espessura || 0.09) + '" style="stroke:' + td + '"/>' : "") +
(wd ? '<path d="' + wd + '" style="fill:' + td + '"/>' : "") + "</g></pattern>";
}
var ic = "M1.2 1.9L1.8 1.5L2 2.1L1.5 2.4Z M6.7 .9L7.5 1.2L6.9 1.6Z M11.9 3.1L12.3 3.7L11.6 3.6Z M3.9 5.8L4.6 5.3L4.7 5.9Z M9.6 6.8L10.1 6.7L10.3 7.2L9.8 7.3Z M.9 8.9L1.4 9.5L.7 9.6Z M7.3 9.5L8 9.4L7.8 10Z M13.3 8.5L13.7 8.3L14 8.9L13.5 9.2Z";
var jc = "M4.3 1.2L4.6 1.4 M9.3 2.3L9.4 2.7 M13.9 1.1L14.3 .9 M2.1 4.3L2.5 4.2 M7.4 4.1L7.7 4.4 M14.2 5.4L14.3 5.8 M6.3 7.3L6.7 7.2 M2.9 7.4L3.1 7.7 M12.1 6.2L12.4 6.5 M4.5 9.1L4.8 9.3 M10.8 9.8L11.2 9.7 M.6 6.1L.8 5.8 M5.4 2.9L5.5 3 M10.3 4.9L10.4 5";
var kc = "M3.2 .6L3.8 .8L3.2 1.1Z M11.3 1.1L11.9 .8L11.9 1.4Z M7.2 1.3L7.5 1.4 M14.3 .6L14.6 .8 M.8 1.5L1.1 1.3";
function lc(od, pd, qd, rd, sd, td, ud) {
return '<pattern id="' + od + '" patternUnits="userSpaceOnUse" width="' + ia(qd * pd) + '" height="' + ia(rd * pd) + '">' + (ud ? "" : '<rect width="' + ia(qd * pd) + '" height="' + ia(rd * pd) + '" fill="#e8e8e8"/>') +
'<g transform="scale(' + (Math.round(pd * 1e7) / 1e7) + ')"><path d="' + sd + (td ? " " + td : "") + '" fill="none" stroke="#7d7d7d" stroke-width="0.07" style="stroke:#7d7d7d;fill:none"/></g></pattern>';
}
function mc(od) {
var pd = "", qd = "";
((od && od.linhas) || []).forEach(function (rd) { pd += "M" + ia(rd[0]) + " " + ia(rd[1]) + "L" + ia(rd[2]) + " " + ia(rd[3]); });
((od && od.cortes) || []).forEach(function (rd) { qd += ja(rd.pts, !!rd.fechado, rd.arcos); });
if (!pd && !qd) return "";
return '<g class="d2-subj" opacity="0.5" style="pointer-events:none">' +
(pd ? '<path d="' + pd + '" fill="none" stroke-width="0.7" ' + ka + ' style="stroke:var(--d2-meiotom,#9aa0a6)"/>' : "") +
(qd ? '<path d="' + qd + '" fill="none" stroke-width="1" ' + ka + ' style="stroke:var(--d2-meiotom,#9aa0a6)"/>' : "") + "</g>";
}
function nc(od, pd, qd) {
var rd = a.DetalheCorte; if (!od || !rd) return "";
function sd(vd) { return ' stroke-width="' + Zb(vd, qd) + '" ' + ka; }
function td(vd, wd, xd, yd, zd, Ad, Bd) {
return '<rect x="' + ia(vd) + '" y="' + ia(xd) + '" width="' + ia(wd - vd) + '" height="' + ia(yd - xd) + '" fill="' + zd + '" class="' + Bd + '"' + sd(Ad) + ' style="stroke:' + $b + '"/>';
}
var ud = "";
(od.camadas || []).forEach(function (vd) { ud += td(vd.x0, vd.x1, vd.y0, vd.y1, vd.nucleo ? "none" : "#ffffff", 0.18, vd.nucleo ? "d2-det-nucleo" : "d2-det-camada"); });
if ((od.faixa || []).length) ud += "<defs>" + lc("d2p6-det-piso", pd, 15, 2.2, kc, "") + "</defs>";
(od.faixa || []).forEach(function (vd) {
ud += '<rect x="' + ia(vd.x0) + '" y="' + ia(vd.y0) + '" width="' + ia(vd.x1 - vd.x0) + '" height="' + ia(vd.y1 - vd.y0) + '" fill="url(#d2p6-det-piso)" class="d2-det-piso"' + sd(0.18) + ' style="stroke:#8c8c8c"/>';
});
(od.pontas || []).forEach(function (vd) {
var wd = rd.pontaSVG(vd), xd = Ob(vd.cor);
ud += '<path d="' + wd.recuo + '" fill="#ffffff" stroke="none" class="d2-det-recuo"/>' +
'<path d="' + wd.lobo + '" fill="' + xd + '" stroke="none" class="d2-det-lobo"/>' +
'<path d="' + wd.boca + '" fill="#ffffff" class="d2-det-boca"' + sd(0.25) + ' style="stroke:' + $b + '"/>' +
'<path d="' + wd.contorno + '" fill="none" class="d2-det-s"' + sd(0.25) + ' style="stroke:' + $b + '"/>';
});
(od.quebras || []).forEach(function (vd) {
ud += '<path d="' + ja(vd, false) + '" fill="none" class="d2-det-quebra" stroke-linejoin="miter"' + sd(0.5) + ' style="stroke:' + $b + '"/>';
});
return '<g class="d2-detalhe" style="pointer-events:none">' + ud + "</g>";
}
function oc(od, pd) {
var qd = {}, rd = {}; if (O(pd).cam) return rd;
(od.cortes || []).forEach(function (sd) {
if (!sd.fechado || (pd.convencao && sd.fase)) return;
var td = sd.k || "_"; if (/^OST_Walls/.test(td) && td.indexOf("|inst:") < 0) (qd[td] = qd[td] || []).push(sd);
});
if (pd && i[pd.parede]) Object.keys(qd).forEach(function (sd) {
qd[sd] = qd[sd].filter(function (td) {
if (td.pts.length > 5 || td.arcos) return true; var ud = td.pts.map(function (yd) { return yd[0]; }), vd = td.pts.map(function (yd) { return yd[1]; }), wd = Math.max.apply(null, ud) - Math.min.apply(null, ud), xd = Math.max.apply(null, vd) - Math.min.apply(null, vd);
return Math.min(wd, xd) > fb || Math.max(wd, xd) > 0.3 || !qd[sd].some(function (yd) { return yd !== td && yd.u === td.u && yd.pts.length > 4; });
});
});
Object.keys(qd).forEach(function (sd) { var td = cb(qd[sd], od.p6Recorte, !!(pd && i[pd.parede])); if (td) rd[sd] = td; });
return rd;
}
function pc(od, pd, qd, rd) {
var sd = pd.escala / 1000, td = qd.estilos || {}, ud = qd.penas, vd = {}, wd = {}, xd = {}, yd = {}, zd = "", Ad = oc(od, pd), Bd = {}, Cd = {}, Dd = {};
function Ed(Vd) { return td[Vd] || td._ || { proj: 2, corte: 3, cor: "#000000", padrao: "continua", preench: "vazio" }; }
(od.linhas || []).forEach(function (Vd, Wd) {
var Xd = (od.linhasK && od.linhasK[Wd]) || "_";
vd[Xd] = (vd[Xd] || "") + "M" + ia(Vd[0]) + " " + ia(Vd[1]) + "L" + ia(Vd[2]) + " " + ia(Vd[3]);
});
(od.cortes || []).forEach(function (Vd) {
if (pd.convencao && Vd.fase) return;
var Wd = Vd.k || "_";
var Xd = /^OST_Walls/.test(Wd) && Wd.indexOf("|inst:") < 0, Yd = ja(Vd.pts, !!Vd.fechado, Vd.arcos);
if (Vd.fechado) { wd[Wd] = (wd[Wd] || "") + Yd; if (Vd.semContorno) Dd[Wd] = 1; else Bd[Wd] = (Bd[Wd] || "") + Yd; }
else if (Vd.doRecorte && Xd) Cd[Wd] = (Cd[Wd] || "") + Yd;
else xd[Wd] = (xd[Wd] || "") + Yd;
});
Object.keys(Cd).forEach(function (Vd) { if (!Ad[Vd]) xd[Vd] = (xd[Vd] || "") + Cd[Vd]; });
function Fd(Vd, Wd, Xd, Yd, Zd, _d, $d) {
var ae = Ad[Vd], be = "", ce = Math.min(Wd, Yb(ud, kb, pd));
if (ae.int && !(i[pd.parede] && pd.escala > p)) be += '<path d="' + ae.int + '" fill="none" class="d2-p6-divisa' + _d + '" data-cat="' + ha(Vd) + '" data-mm="' + ce + '" stroke-width="' + Zb(ce, ud) + '" ' + ka + Zd + ' style="stroke:' + Yd + $d + '"/>';
if (ae.ext) be += '<path d="' + ae.ext + '" fill="none" class="d2-p6-contorno' + _d + '" data-cat="' + ha(Vd) + '" data-mm="' + Wd + '" stroke-linecap="square" stroke-width="' + Xd + '" ' + ka + Zd + ' style="stroke:' + Yd + $d + '"/>';
return be;
}
var Gd = "", Hd = -1;
function Id() { if (Hd < 0) Hd = Gd.length; }
function Jd(Vd) {
var Wd = Ed(Vd); if (Wd.visivel === false || !vd[Vd]) return;
var Xd = Yb(ud, Wd.proj, pd), Yd = _b(qd.padroes, Wd.padrao, pd.escala), Zd = qd.padroes && qd.padroes[Wd.padrao];
Gd += '<path d="' + vd[Vd] + '" class="d2-vista d2-p6-l" data-cat="' + ha(Vd) + '" data-mm="' + Xd + '" stroke-width="' + Zb(Xd, ud) + '" ' + ka +
(Yd ? na(Zd.mm, Yd) : "") + bc(Wd) + ' style="stroke:' + dc(Wd) + '"/>';
}
var Kd = function (Vd) { return Vd.indexOf("|inst:") >= 0; };
Object.keys(vd).sort(function (Vd, Wd) { return gc(Ed(Wd)) - gc(Ed(Vd)) || (Vd < Wd ? -1 : Vd > Wd ? 1 : 0); }).forEach(function (Vd) { if (!Kd(Vd)) Jd(Vd); });
if (rd) Gd += rd;
var Ld = {}, Md = !(od.instImagens && od.instImagens.length); Object.keys(wd).concat(Object.keys(xd)).forEach(function (Vd) { Ld[Vd] = 1; });
var Nd = function (Vd) { var Wd = Vd.indexOf("|inst:"); return Wd >= 0 ? Vd.slice(Wd + 6) : Vd; };
Object.keys(Ld).sort(function (Vd, Wd) { var Xd = Kd(Vd) ? 1 : 0, Yd = Kd(Wd) ? 1 : 0; if (Xd !== Yd) return Xd - Yd; var Zd = Nd(Vd), _d = Nd(Wd); return Zd < _d ? -1 : Zd > _d ? 1 : (Vd < Wd ? -1 : Vd > Wd ? 1 : 0); }).forEach(function (Vd) {
if (Kd(Vd)) Id();
if (!Md && Kd(Vd)) { Md = true; Gd += Pb(od.instImagens, od.instClip); }
var Wd = Ed(Vd); if (Wd.visivel === false) return;
if (Wd.oculto) {
if (wd[Vd]) Gd += '<path d="' + wd[Vd] + '" fill="#000" fill-opacity="0" stroke="none" class="d2-p6-alvo" data-cat="' + ha(Vd) + '"/>';
return;
}
var Xd = Yb(ud, Wd.corte, pd), Yd = Zb(Xd, ud), Zd = fc(Wd);
var _d = (qd.preenchimentos || {})[Wd.preench], $d = "none";
var ae = !!od.detalhe && Wd.preench === "concreto";
if (ae) { Zd = "#8c8c8c"; Xd = 0.18; Yd = Zb(Xd, ud); }
if ((qd.nivelDetalhe !== "baixo" || Wd.corCat) && _d && !(od.detalhe && Wd.preench === "concreto")) {
if (_d.tipo === "solido") $d = Wd.meioTom ? "#cfd3d8" : Ob(Wd.corPreench || _d.cor);
else if (_d.tipo === "padrao") {
var be = String(Wd.preench) + (Wd.meioTom ? "-mt" : (Wd.corPreench ? "-c" + String(Wd.corPreench).replace("#", "") : ""));
if (!yd[be]) { yd[be] = 1; zd += hc(Wd.preench, _d, sd, !!Wd.meioTom, Wd.corPreench); }
$d = "url(#d2p6-" + ha(be) + ")";
}
}
if (ae) { if (!yd._detConc) { yd._detConc = 1; zd += lc("d2p6-det-concreto", sd, 15, 10.6, ic, jc) + lc("d2p6-det-concreto-s", sd, 15, 10.6, ic, jc, true); } $d = "url(#d2p6-det-concreto)"; }
var ce = !ae ? r(od, pd, Wd, Vd) : null;
if (ce) $d = s(ce);
if (O(pd).cam && /wall|parede/i.test(Vd)) $d = /\|fmt/.test(Vd) ? "url(#d2-hach-ex)" : "#ffffff";
if (pd.corteForcado && !O(pd).cam && /wall|parede/i.test(Vd)) {
$d = v(pd.preenchimento);
if (g[pd.preenchimento] && pd.preenchimento !== "hachura" && !yd["_corte"]) { yd["_corte"] = 1; zd += h(pd.preenchimento, sd); }
}
if (wd[Vd]) Gd += '<path d="' + wd[Vd] + '" fill="' + $d + '" fill-rule="evenodd" class="d2-corte d2-p6-c" data-cat="' + ha(Vd) + '" data-mm="' + Xd + '" stroke-width="' + Yd + '" ' + ka + bc(Wd) + (Ad[Vd] || Dd[Vd] ? ' stroke-opacity="0"' : "") + ' style="stroke:' + Zd + '"/>' + (Ad[Vd] ? Fd(Vd, Xd, Yd, Zd, bc(Wd), "", "") :
(Dd[Vd] && Bd[Vd] ? '<path d="' + Bd[Vd] + '" fill="none" class="d2-corte d2-p6-c" data-cat="' + ha(Vd) + '" data-mm="' + Xd + '" stroke-width="' + Yd + '" ' + ka + bc(Wd) + ' style="stroke:' + Zd + '"/>' : ""));
if (xd[Vd]) Gd += '<path d="' + xd[Vd] + '" fill="none" class="d2-corte d2-p6-c" data-cat="' + ha(Vd) + '" data-mm="' + Xd + '" stroke-width="' + Yd + '" ' + ka + bc(Wd) + ' style="stroke:' + Zd + '"/>';
});
Id();
if (!Md) { Md = true; Gd += Pb(od.instImagens, od.instClip); }
Object.keys(vd).sort(function (Vd, Wd) { var Xd = Nd(Vd), Yd = Nd(Wd); return Xd < Yd ? -1 : Xd > Yd ? 1 : 0; }).forEach(function (Vd) { if (Kd(Vd)) Jd(Vd); });
if (Object.keys(wd).some(Kd)) Object.keys(wd).sort().forEach(function (Vd) {
if (Kd(Vd)) return; var Wd = Ed(Vd); if (Wd.visivel === false || Wd.oculto) return;
var Xd = Yb(ud, Wd.corte, pd), Yd = Zb(Xd, ud), Zd = fc(Wd), _d = (qd.preenchimentos || {})[Wd.preench], $d = "none";
if (od.detalhe && Wd.preench === "concreto") { Zd = "#8c8c8c"; Xd = 0.18; Yd = Zb(Xd, ud); }
if (qd.nivelDetalhe !== "baixo" && _d && _d.tipo === "padrao") { var ae = String(Wd.preench) + (Wd.meioTom ? "-mt" : (Wd.corPreench ? "-c" + String(Wd.corPreench).replace("#", "") : "")); if (yd[ae]) $d = "url(#d2p6-" + ha(ae) + ")"; }
if (od.detalhe && Wd.preench === "concreto" && yd._detConc) $d = "url(#d2p6-det-concreto-s)";
var be = !od.detalhe ? r(od, pd, Wd, Vd) : null; if (be) $d = be.risco ? "url(#d2-nm-alv-s)" : "none";
Gd += '<path d="' + wd[Vd] + '" fill="' + $d + '" fill-opacity="' + ($d === "none" ? 0 : be ? 1 : 0.35) + '" fill-rule="evenodd" class="d2-corte d2-p6-sobre" data-cat="' + ha(Vd) + '" stroke-width="' + Yd + '" ' + ka + (Ad[Vd] || Dd[Vd] ? ' stroke-opacity="0"' : "") + ' style="stroke:' + Zd + ';pointer-events:none"/>' + (Ad[Vd] ? Fd(Vd, Xd, Yd, Zd, "", " d2-p6-sobre", ";pointer-events:none") :
(Dd[Vd] ? '<path d="' + (Bd[Vd] || "") + (xd[Vd] || "") + '" fill="none" class="d2-corte d2-p6-sobre" data-cat="' + ha(Vd) + '" stroke-width="' + Yd + '" ' + ka + ' style="stroke:' + Zd + ';pointer-events:none"/>' : ""));
});
var Od = function (Vd) { var Wd = Ed(Vd); return Vd.indexOf("|fundo:") >= 0 && !(Wd && Wd.visivel === false); };
var Pd = "stroke-dasharray:" + ia(1.2 * pd.escala / 1000 * 2) + " " + ia(0.8 * pd.escala / 1000 * 2);
var Qd = !od.detalhe && Object.keys(wd).concat(Object.keys(vd)).some(function (Vd) { return Kd(Vd) && Ed(Vd).visivel !== false; });
if (Qd) Object.keys(wd).concat(Object.keys(xd)).filter(function (Vd, Wd, Xd) { return Xd.indexOf(Vd) === Wd && Od(Vd); }).forEach(function (Vd) {
var Wd = Zb(Yb(ud, Ed(Vd).corte, pd), ud);
if (wd[Vd]) Gd += '<path d="' + wd[Vd] + '" fill="none" class="d2-p6-sobre-louca" data-cat="' + ha(Vd) + '" stroke-width="' + Wd + '" ' + ka + ' style="stroke:#6b7280;' + Pd + ';pointer-events:none"/>';
if (xd[Vd]) Gd += '<path d="' + xd[Vd] + '" fill="none" class="d2-p6-sobre-louca" data-cat="' + ha(Vd) + '" stroke-width="' + Wd + '" ' + ka + ' style="stroke:#6b7280;' + Pd + ';pointer-events:none"/>';
});
if (Qd) Object.keys(vd).filter(Od).forEach(function (Vd) {
var Wd = Ed(Vd), Xd = Zb(Yb(ud, Wd.proj, pd), ud);
Gd += '<path d="' + vd[Vd] + '" fill="none" class="d2-p6-sobre-louca" data-cat="' + ha(Vd) + '" stroke-width="' + Xd + '" ' + ka + ' style="stroke:#6b7280;' + Pd + ';pointer-events:none"/>';
});
var Rd = "";
var Sd = !!(od.blocos && od.blocos.length), Td = !!(od.wf && od.wf.length);
var Ud = od.tipo === "corte" && !!(od.alvMontagem && od.alvMontagem.corte && od.alvMontagem.corte.length);
if ((((Sd || Td) && od.tipo === "planta") || Ud) && !pd.convencao) {
Rd = Gd.slice(Hd); Gd = Gd.slice(0, Hd);
if (Sd || i[pd.parede]) Object.keys(wd).sort().forEach(function (Vd) {
var Wd = Ed(Vd); if (Kd(Vd) || Wd.visivel === false || Wd.oculto || !/column|pilar/i.test(Vd)) return;
var Xd = q(pd, "concreto", Wd.meioTom);
var Yd = Yb(ud, Wd.corte, pd); if (Xd) Yd = Math.min(0.25, Yd);
Rd += '<path d="' + wd[Vd] + '" fill="' + (Xd && Wd.preench === "concreto" ? Xd.cor : "#8d8d8d") + '" fill-rule="evenodd" class="d2-corte d2-p6-c" data-cat="' + ha(Vd) + '" ' + (Xd ? 'data-mm="' + Yd + '" ' : "") + 'stroke-width="' + Zb(Yd, ud) + '" ' + ka + ' style="stroke:' + fc(Wd) + '"/>';
});
}
return { defs: zd, corpo: '<g class="d2-p6">' + Gd + "</g>", cima: Rd };
}
function qc(od, pd, qd, rd) {
var sd = 4 * pd, td = +od.x, ud = +od.y, vd = +(od.dir && od.dir[0]) || 0, wd = +(od.dir && od.dir[1]) || 1, xd = Math.sqrt(vd * vd + wd * wd) || 1; vd /= xd; wd /= xd;
var yd = -wd, zd = vd, Ad = [td + vd * sd * 1.75, ud + wd * sd * 1.75], Bd = [td + yd * sd * 0.98 + vd * sd * 0.2, ud + zd * sd * 0.98 + wd * sd * 0.2], Cd = [td - yd * sd * 0.98 + vd * sd * 0.2, ud - zd * sd * 0.98 + wd * sd * 0.2];
return '<g class="d2-p6-elev" data-d2-vista="' + ha(od.id) + '">' +
'<path d="M' + ia(Bd[0]) + " " + ia(Bd[1]) + "L" + ia(Ad[0]) + " " + ia(Ad[1]) + "L" + ia(Cd[0]) + " " + ia(Cd[1]) + 'Z" class="d2-marca-seta"/>' +
'<circle cx="' + ia(td) + '" cy="' + ia(ud) + '" r="' + ia(sd) + '" stroke-width="' + qd.marca + '" ' + ka + ' class="d2-marca-circ"/>' +
pa(td, ud + X(rd, 1.1, 3) * pd, W(rd, 3) * pd, ha(od.rotulo || ""), "d2-marca-tx", "middle") + "</g>";
}
function rc(od, pd, qd, rd) {
var sd = Math.min(od.x0, od.x1), td = Math.max(od.x0, od.x1), ud = Math.min(od.y0, od.y1), vd = Math.max(od.y0, od.y1), wd = Math.min(2.5 * pd, (td - sd) / 4, (vd - ud) / 4), xd = (rd && rd.letraMin ? 5 : 3.5) * pd;
var yd = td + 7 * pd, zd = ud - 7 * pd, Ad = od.forma === "circulo" && od.circ && od.circ.r > 0 ? od.circ : null, Bd = "";
if (Ad) {
var Cd = 0.7071, Dd = Ad.cx + Ad.r * Cd, Ed = Ad.cy - Ad.r * Cd;
yd = Dd + 7 * pd * Cd; zd = Ed - 7 * pd * Cd;
Bd += '<circle cx="' + ia(Ad.cx) + '" cy="' + ia(Ad.cy) + '" r="' + ia(Ad.r) + '" fill="none" stroke-width="' + qd.marca + '" ' + ka + ' class="d2-p6-chamada-l"/>' +
'<line x1="' + ia(Dd) + '" y1="' + ia(Ed) + '" x2="' + ia(yd - xd * Cd) + '" y2="' + ia(zd + xd * Cd) + '" stroke-width="' + qd.cota + '" ' + ka + ' class="d2-p6-chamada-l"/>';
} else {
Bd += '<rect x="' + ia(sd) + '" y="' + ia(ud) + '" width="' + ia(td - sd) + '" height="' + ia(vd - ud) + '" rx="' + ia(wd) + '" ry="' + ia(wd) + '" fill="none" stroke-width="' + qd.marca + '" ' + ka + ' class="d2-p6-chamada-l"/>' +
'<line x1="' + ia(td) + '" y1="' + ia(ud) + '" x2="' + ia(yd - xd * 0.7071) + '" y2="' + ia(zd + xd * 0.7071) + '" stroke-width="' + qd.cota + '" ' + ka + ' class="d2-p6-chamada-l"/>';
}
Bd += '<circle cx="' + ia(yd) + '" cy="' + ia(zd) + '" r="' + ia(xd) + '" stroke-width="' + qd.marca + '" ' + ka + ' class="d2-marca-circ"/>';
if (od.folha) {
Bd += '<line x1="' + ia(yd - xd) + '" y1="' + ia(zd) + '" x2="' + ia(yd + xd) + '" y2="' + ia(zd) + '" stroke-width="' + qd.cota + '" ' + ka + ' class="d2-p6-chamada-l"/>' +
pa(yd, zd - (rd && rd.letraMin ? 0.8 : 0.5) * pd, W(rd, 2.2) * pd, ha(od.rotulo || ""), "d2-marca-tx", "middle") + pa(yd, zd + (rd && rd.letraMin ? 0.8 + rd.letraMin * 0.716 : 2.4) * pd, W(rd, 1.8) * pd, ha(od.folha), "d2-marca-tx", "middle");
} else Bd += pa(yd, zd + X(rd, 1.0, 2.8) * pd, W(rd, 2.8) * pd, ha(od.rotulo || ""), "d2-marca-tx", "middle");
return '<g class="d2-p6-chamada' + (Ad ? " d2-p6-chamada-circ" : "") + '" data-d2-vista="' + ha(od.id) + '">' + Bd + "</g>";
}
function sc(od, pd, qd) {
var rd = pd.escala / 1000, sd = "";
(od || []).forEach(function (td) {
if (!td) return;
if (td.tipo === "elevacao") sd += qc(td, rd, qd, pd);
else if (td.tipo === "chamada") sd += rc(td, rd, qd, pd);
else if (td.tipo === "corte" && td.a && td.b) sd += ua(td, pd, qd).replace('data-d2-corte="', 'data-d2-vista="');
else if (td.tipo === "recorte") sd += '<rect x="' + ia(Math.min(td.x0, td.x1)) + '" y="' + ia(Math.min(td.y0, td.y1)) + '" width="' + ia(Math.abs(td.x1 - td.x0)) + '" height="' + ia(Math.abs(td.y1 - td.y0)) +
'" fill="none" stroke-width="' + qd.cota + '" ' + ka + oa([4, 1.5], rd) + ' class="d2-p6-recorte"/>';
});
return '<g class="d2-p6-marcas">' + sd + "</g>";
}
function tc(od, pd, qd) {
var rd = { x0: pd.x, y0: pd.y, x1: pd.x + pd.w, y1: pd.y + pd.h }, sd = 9 * qd;
function td(ud, vd, wd) { if (!isFinite(ud) || !isFinite(vd)) return; if (ud - wd < rd.x0) rd.x0 = ud - wd; if (ud + wd > rd.x1) rd.x1 = ud + wd; if (vd - wd < rd.y0) rd.y0 = vd - wd; if (vd + wd > rd.y1) rd.y1 = vd + wd; }
(od || []).forEach(function (ud) {
if (!ud) return;
if (ud.tipo === "elevacao") td(+ud.x, +ud.y, sd);
else if (ud.tipo === "chamada") { if (ud.forma === "circulo" && ud.circ) td(ud.circ.cx + ud.circ.r * 0.7071 + 5 * qd, ud.circ.cy - ud.circ.r * 0.7071 - 5 * qd, 5 * qd); else td(Math.max(ud.x0, ud.x1) + 7 * qd, Math.min(ud.y0, ud.y1) - 7 * qd, 5 * qd); td(ud.x0, ud.y0, 0); td(ud.x1, ud.y1, 0); }
else if (ud.tipo === "corte" && ud.a && ud.b) { td(ud.a[0], ud.a[1], sd); td(ud.b[0], ud.b[1], sd); }
else if (ud.tipo === "recorte") { td(ud.x0, ud.y0, qd); td(ud.x1, ud.y1, qd); }
});
return { x: rd.x0, y: rd.y0, w: rd.x1 - rd.x0, h: rd.y1 - rd.y0 };
}
var uc = { IFCBEAM: 1, IFCMEMBER: 1, IFCCOLUMN: 1, IFCSTAIR: 1, IFCSTAIRFLIGHT: 1, IFCRAMP: 1, IFCRAMPFLIGHT: 1, IFCRAILING: 1 };
var vc = { IFCPLATE: 1, IFCBUILDINGELEMENTPROXY: 1, IFCELEMENTASSEMBLY: 1, "": 1 };
var wc = { nivel: "Até o nível de cima", altura: "Até uma altura do piso" };
var xc = { fundo: "Marca · fundo", topo: "Marca · topo", ambos: "Marca · fundo e topo", nenhum: "Sem rótulo" };
var yc = [2.38, 1.59], zc = 2, Ac = "#000000", Bc = "var(--d2-tinta,#000000)", Cc = 1;
var Dc = [9, 6];
var Ec = 3;
var Fc = { IFCSLAB: "laje", IFCROOF: "cobertura", IFCWINDOW: "janela" };
var Gc = {
laje: { cor: "#000000", traco: [2.38, 1.59], dxf: "PROJECAO", rotulo: "Projeção da laje superior" },
cobertura: { cor: "#000000", traco: [2.38, 1.59], dxf: "PROJECAO", rotulo: "Projeção da cobertura", seta: "PROJEÇÃO DA COBERTURA" },
janela: { cor: "#000000", traco: [2.38, 1.59], dxf: "PROJECAO", rotulo: "Projeção da janela", texto: "PROJEÇÃO DA JANELA", retangulo: true },
bancada: { cor: "#000000", traco: [2.38, 1.59], dxf: "PROJECAO", rotulo: "Projeção da bancada", texto: "BANCADA" }
};
var Hc = { so: "Só cobertura e bancada", todas: "Todas (viga, laje, janela)" };
function Ic(od, pd, qd) {
if (qd === "todas" || /^estrutur|^metal/.test(String(pd || ""))) return od || [];
return (od || []).filter(function (rd) { return rd && (rd.cat === "cobertura" || rd.cat === "bancada"); });
}
function Jc(od, pd) {
var qd = []; (pd || []).forEach(function (ud) { qd.push([ud[0], ud[1]], [ud[2], ud[3]]); });
var rd = qd.length > 2 ? Wc({ u: od, t: "IFCFURNISHINGELEMENT", pts: qd, cat: "bancada" }) : null; if (!rd || !rd.pts || rd.pts.length < 3) return null;
function sd(ud, vd) {
for (var wd = 0; wd < rd.pts.length; wd++) {
var xd = rd.pts[wd], yd = rd.pts[(wd + 1) % rd.pts.length], zd = yd[0] - xd[0], Ad = yd[1] - xd[1], Bd = zd * zd + Ad * Ad || 1e-9, Cd = Math.max(0, Math.min(1, ((ud - xd[0]) * zd + (vd - xd[1]) * Ad) / Bd)), Dd = xd[0] + Cd * zd - ud, Ed = xd[1] + Cd * Ad - vd;
if (Dd * Dd + Ed * Ed < 0.03 * 0.03) return true;
}
return false;
}
var td = []; pd.forEach(function (ud, vd) { if (sd(ud[0], ud[1]) && sd(ud[2], ud[3]) && sd((ud[0] + ud[2]) / 2, (ud[1] + ud[3]) / 2)) td.push(vd); });
return { item: rd, tira: td };
}
var Kc = 0.6;
function Lc(od) { return Fc[String(od || "").toUpperCase()] || null; }
function Mc(od, pd, qd, rd) {
var sd = Oc(od), td = null; if (!sd.on) return null;
pd = +pd || 0;
(rd || []).forEach(function (ud) { var vd = ud ? +ud.y : NaN; if (isFinite(vd) && vd > pd + 0.05 && (td == null || vd < td)) td = vd; });
if (td == null) return 1e6;
td += Kc;
return td > qd + 0.01 ? Math.round(td * 10000) / 10000 : null;
}
function Nc(od) {
var pd = {}; (od || []).forEach(function (qd) { if (qd && qd.cat && Gc[qd.cat]) pd[qd.cat] = 1; });
return ["laje", "cobertura", "janela", "bancada"].filter(function (qd) { return pd[qd]; });
}
function Oc(od) {
od = od || {};
var pd = +od.altura, qd = { on: od.on !== false && od.on !== "false" && od.on !== 0,
modo: wc[od.modo] ? od.modo : "nivel",
altura: isFinite(pd) && pd > 0 ? Math.max(0.2, Math.min(50, Math.round(pd * 1000) / 1000)) : Ec,
rotulo: xc[od.rotulo] ? od.rotulo : "fundo" };
if (od.quais === "todas") qd.quais = "todas";
return qd;
}
function Pc(od, pd, qd, rd) {
var sd = Oc(od), td = null; if (!sd.on) return null;
pd = +pd || 0;
if (sd.modo === "altura") td = pd + sd.altura;
else {
(rd || []).forEach(function (ud) { var vd = ud ? +ud.y : NaN; if (isFinite(vd) && vd > pd + 0.05 && (td == null || vd < td)) td = vd; });
if (td == null) td = pd + Ec;
}
return td > qd + 0.01 ? Math.round(td * 10000) / 10000 : null;
}
function Qc(od, pd, qd, rd) {
var sd = 0.005;
if (od <= qd + sd && pd >= qd - sd) return "cortado";
if (pd < qd) return "abaixo";
if (rd != null && od < rd - sd) return "acima";
return "fora";
}
function Rc(od, pd, qd) {
var rd = String(od || "").toUpperCase();
pd = +pd || 0; qd = +qd || 0;
if (Math.max(pd, qd) < 0.05) return false;
if (uc[rd]) return true;
if (vc[rd]) return rd === "IFCPLATE" ? pd >= 1.0 : (pd >= 1.0 && pd >= 3 * qd);
return false;
}
function Sc(od) { var pd = String(od || "").toUpperCase(); return !!(uc[pd] || vc[pd]); }
function Tc(od) {
var pd = (od || []).filter(function (wd) { return wd && isFinite(wd[0]) && isFinite(wd[1]); }).map(function (wd) { return [wd[0], wd[1]]; });
pd.sort(function (wd, xd) { return wd[0] - xd[0] || wd[1] - xd[1]; });
var qd = [];
pd.forEach(function (wd) { if (!qd.length || Math.abs(qd[qd.length - 1][0] - wd[0]) > 1e-9 || Math.abs(qd[qd.length - 1][1] - wd[1]) > 1e-9) qd.push(wd); });
if (qd.length < 3) return qd;
function rd(wd, xd, yd) { return (xd[0] - wd[0]) * (yd[1] - wd[1]) - (xd[1] - wd[1]) * (yd[0] - wd[0]); }
var sd = [], td = [];
qd.forEach(function (wd) { while (sd.length >= 2 && rd(sd[sd.length - 2], sd[sd.length - 1], wd) <= 1e-12) sd.pop(); sd.push(wd); });
for (var ud = qd.length - 1; ud >= 0; ud--) { var vd = qd[ud]; while (td.length >= 2 && rd(td[td.length - 2], td[td.length - 1], vd) <= 1e-12) td.pop(); td.push(vd); }
sd.pop(); td.pop();
return sd.concat(td);
}
function Uc(od) { var pd = 0, qd = (od || []).length; for (var rd = 0, sd = qd - 1; rd < qd; sd = rd++) pd += (od[sd][0] + od[rd][0]) * (od[sd][1] - od[rd][1]); return Math.abs(pd / 2); }
function Vc(od) {
if (!od || !od.length) return null;
if (od.length < 3) {
var pd = od[0], qd = od[od.length - 1], rd = qd[0] - pd[0], sd = qd[1] - pd[1], td = Math.sqrt(rd * rd + sd * sd);
return { cx: (pd[0] + qd[0]) / 2, cy: (pd[1] + qd[1]) / 2, ux: td > 1e-9 ? rd / td : 1, uy: td > 1e-9 ? sd / td : 0, L: td, W: 0 };
}
var ud = null;
for (var vd = 0; vd < od.length; vd++) {
var wd = od[vd], xd = od[(vd + 1) % od.length], yd = xd[0] - wd[0], zd = xd[1] - wd[1], Ad = Math.sqrt(yd * yd + zd * zd);
if (Ad < 1e-9) continue;
var Bd = yd / Ad, Cd = zd / Ad, Dd = Infinity, Ed = -Infinity, Fd = Infinity, Gd = -Infinity;
od.forEach(function (Kd) { var Ld = Kd[0] * Bd + Kd[1] * Cd, Md = -Kd[0] * Cd + Kd[1] * Bd; if (Ld < Dd) Dd = Ld; if (Ld > Ed) Ed = Ld; if (Md < Fd) Fd = Md; if (Md > Gd) Gd = Md; });
var Hd = (Ed - Dd) * (Gd - Fd);
if (!ud || Hd < ud.A - 1e-12) ud = { A: Hd, ux: Bd, uy: Cd, s: (Dd + Ed) / 2, t: (Fd + Gd) / 2, Ls: Ed - Dd, Lt: Gd - Fd };
}
if (!ud) return null;
var Id = ud.s * ud.ux - ud.t * ud.uy, Jd = ud.s * ud.uy + ud.t * ud.ux;
if (ud.Lt > ud.Ls) return { cx: Id, cy: Jd, ux: -ud.uy, uy: ud.ux, L: ud.Lt, W: ud.Ls };
return { cx: Id, cy: Jd, ux: ud.ux, uy: ud.uy, L: ud.Ls, W: ud.Lt };
}
function Wc(od) {
if (!od) return null;
var pd = Tc(od.pts), qd = Vc(pd); if (!qd) return null;
var rd = od.cat && Gc[od.cat] ? od.cat : null;
if ((od.forcar || rd) ? Math.max(qd.L, qd.W) < 0.05 : !Rc(od.t, qd.L, qd.W)) return null;
var sd = { u: String(od.u || ""), t: String(od.t || ""), eixo: { cx: ia(qd.cx), cy: ia(qd.cy), ux: ia(qd.ux), uy: ia(qd.uy), L: ia(qd.L), W: ia(qd.W) },
fundo: Math.round((+od.fundo || 0) * 1000) / 1000, topo: Math.round((+od.topo || 0) * 1000) / 1000, marca: String(od.marca || "").slice(0, 24) };
if (rd) {
sd.cat = rd; sd.marca = "";
if (od.segs && od.segs.length && !Gc[rd].retangulo) sd.segs = od.segs.map(function (vd) { return [ia(vd[0]), ia(vd[1]), ia(vd[2]), ia(vd[3])]; });
else sd.pts = pd.map(function (vd) { return [ia(vd[0]), ia(vd[1])]; });
return sd;
}
var td = Uc(pd), ud = +od.areaBaixo || 0;
if (od.segs && od.segs.length && ud > 1e-6 && td > ud * 1.15) sd.segs = od.segs.map(function (vd) { return [ia(vd[0]), ia(vd[1]), ia(vd[2]), ia(vd[3])]; });
else sd.pts = pd.map(function (vd) { return [ia(vd[0]), ia(vd[1])]; });
return sd;
}
function Xc(od, pd) {
pd = pd || {}; var qd = Math.floor((od || []).length / 6); if (!qd) return [];
var rd = Infinity, sd = Infinity, td = -Infinity, ud = -Infinity, vd;
for (vd = 0; vd < qd * 6; vd += 2) { var wd = od[vd], xd = od[vd + 1]; if (wd < rd) rd = wd; if (wd > td) td = wd; if (xd < sd) sd = xd; if (xd > ud) ud = xd; }
var yd = Math.max(td - rd, ud - sd); if (!(yd > 1e-6)) return [];
var zd = Math.max(+pd.celula || 0.02, yd / (+pd.maxCelulas || 1200));
var Ad = Math.max(0, Math.round((pd.abrir != null ? +pd.abrir : 0) / zd)), Bd = Ad + 2;
rd -= zd * Bd; sd -= zd * Bd; var Cd = Math.ceil((td - rd) / zd) + Bd + 2, Dd = Math.ceil((ud - sd) / zd) + Bd + 2, Ed = new Uint8Array(Cd * Dd);
for (var Fd = 0; Fd < qd; Fd++) {
var Gd = Fd * 6, Hd = [[od[Gd], od[Gd + 1]], [od[Gd + 2], od[Gd + 3]], [od[Gd + 4], od[Gd + 5]]];
var Id = Math.min(Hd[0][1], Hd[1][1], Hd[2][1]), Jd = Math.max(Hd[0][1], Hd[1][1], Hd[2][1]);
var Kd = Math.max(0, Math.ceil((Id - sd) / zd - 0.5)), Ld = Math.min(Dd - 1, Math.floor((Jd - sd) / zd - 0.5));
for (var Md = Kd; Md <= Ld; Md++) {
var Nd = sd + (Md + 0.5) * zd, Od = Infinity, Pd = -Infinity;
for (var Qd = 0; Qd < 3; Qd++) {
var Rd = Hd[Qd], Sd = Hd[(Qd + 1) % 3];
if ((Rd[1] <= Nd && Sd[1] >= Nd) || (Sd[1] <= Nd && Rd[1] >= Nd)) {
if (Math.abs(Sd[1] - Rd[1]) < 1e-12) { Od = Math.min(Od, Rd[0], Sd[0]); Pd = Math.max(Pd, Rd[0], Sd[0]); }
else { var Td = Rd[0] + (Nd - Rd[1]) * (Sd[0] - Rd[0]) / (Sd[1] - Rd[1]); if (Td < Od) Od = Td; if (Td > Pd) Pd = Td; }
}
}
if (Pd < Od) continue;
var Ud = Math.max(0, Math.ceil((Od - rd) / zd - 0.5)), Vd = Math.min(Cd - 1, Math.floor((Pd - rd) / zd - 0.5));
for (var Wd = Ud; Wd <= Vd; Wd++) Ed[Md * Cd + Wd] = 1;
}
}
if (Ad > 0) {
var Xd = new Uint8Array(Cd * Dd), Yd, Zd, _d, $d, ae = Ad;
var be = function (ke, le, me, ne) {
for (_d = 0; _d < Dd; _d++) for (Zd = 0; Zd < Cd; Zd++) {
$d = ne ? 1 : 0;
for (Yd = -ae; Yd <= ae; Yd++) {
var oe = me ? Zd + Yd : Zd, pe = me ? _d : _d + Yd, qe = (oe < 0 || pe < 0 || oe >= Cd || pe >= Dd) ? 0 : ke[pe * Cd + oe];
if (ne) { if (!qe) { $d = 0; break; } } else if (qe) { $d = 1; break; }
}
le[_d * Cd + Zd] = $d;
}
};
ae = 1; be(Ed, Xd, true, false); be(Xd, Ed, false, false); be(Ed, Xd, true, true); be(Xd, Ed, false, true);
ae = Ad;
be(Ed, Xd, true, true); be(Xd, Ed, false, true);
be(Ed, Xd, true, false); be(Xd, Ed, false, false);
}
function ce(ke, le) { return ke >= 0 && le >= 0 && ke < Cd && le < Dd && Ed[le * Cd + ke] === 1; }
var de = {}, ee = function (ke, le) { return ke + "," + le; };
function fe(ke, le, me, ne) { var oe = ee(ke, le); (de[oe] = de[oe] || []).push([me, ne]); }
for (var ge = 0; ge < Dd; ge++) for (var he = 0; he < Cd; he++) {
if (!ce(he, ge)) continue;
if (!ce(he, ge - 1)) fe(he, ge, he + 1, ge);
if (!ce(he + 1, ge)) fe(he + 1, ge, he + 1, ge + 1);
if (!ce(he, ge + 1)) fe(he + 1, ge + 1, he, ge + 1);
if (!ce(he - 1, ge)) fe(he, ge + 1, he, ge);
}
var ie = [], je = zd * (+pd.tolCelulas || 1.5);
Object.keys(de).forEach(function (ke) {
while (de[ke] && de[ke].length) {
var le = ke.split(",").map(Number), me = le, ne = [], oe = 0;
do {
ne.push([rd + me[0] * zd, sd + me[1] * zd]);
var pe = de[ee(me[0], me[1])]; if (!pe || !pe.length) break;
me = pe.pop();
} while ((me[0] !== le[0] || me[1] !== le[1]) && ++oe < 2e6);
Object.keys(de).forEach(function (re) { if (de[re] && !de[re].length) delete de[re]; });
if (ne.length >= 4) { var qe = Yc(ne, je); if (qe.length >= 3 && Math.abs(Uc(qe)) > zd * zd * 4) ie.push(qe); }
}
});
ie.sort(function (ke, le) { return Math.abs(Uc(le)) - Math.abs(Uc(ke)); });
return ie;
}
function Yc(od, pd) {
var qd = od.length, rd = 0, sd = 0, td = -1, ud;
for (ud = 1; ud < qd; ud++) { var vd = Math.pow(od[ud][0] - od[0][0], 2) + Math.pow(od[ud][1] - od[0][1], 2); if (vd > td) { td = vd; sd = ud; } }
function wd(yd, zd, Ad) {
var Bd = od[yd], Cd = od[zd % qd], Dd = Cd[0] - Bd[0], Ed = Cd[1] - Bd[1], Fd = Math.sqrt(Dd * Dd + Ed * Ed) || 1e-12, Gd = -1, Hd = -1;
for (var Id = yd + 1; Id < zd; Id++) { var Jd = od[Id % qd], Kd = Math.abs((Jd[0] - Bd[0]) * Ed - (Jd[1] - Bd[1]) * Dd) / Fd; if (Kd > Hd) { Hd = Kd; Gd = Id; } }
if (Hd > pd && Gd > 0) { wd(yd, Gd, Ad); wd(Gd, zd, Ad); } else Ad.push(Bd);
}
var xd = []; wd(rd, sd, xd); wd(sd, qd, xd);
return xd.map(function (yd) { return [ia(yd[0]), ia(yd[1])]; });
}
var Zc = [], _c = { acertos: 0, erros: 0 };
function $c(od, pd, qd, rd) {
var sd = od.length, td = 5381, ud = 7919, vd, wd;
for (vd = 0; vd < sd; vd++) {
wd = Math.round(od[vd] * 1e6) | 0;
td = (td * 31 + wd) | 0;
ud = (ud * 1000003 + wd + vd) | 0;
}
return sd + "|" + td + "|" + ud + "|" + String(pd) + "|" + (+qd) + "|" + (+rd);
}
function ad(od, pd) {
if (!od || !pd || od.length !== pd.length) return false;
for (var qd = 0; qd < od.length; qd++) if (od[qd] !== pd[qd]) return false;
return true;
}
function bd(od, pd, qd, rd) {
var sd = $c(od, pd, qd, rd), td;
for (td = 0; td < Zc.length; td++) if (Zc[td].ch === sd && ad(Zc[td].t, od)) { _c.acertos++; return Zc[td].js === null ? null : JSON.parse(Zc[td].js); }
_c.erros++;
var ud = cd(od, pd, qd, rd);
Zc.push({ ch: sd, t: Array.prototype.slice.call(od), js: ud ? JSON.stringify(ud) : null }); if (Zc.length > 4) Zc.shift();
return ud;
}
function cd(od, pd, qd, rd) {
var sd = Xc(od, { abrir: 0.10 }); if (!sd.length) return null;
var td = [], ud = [];
sd.forEach(function (wd) { for (var xd = 0; xd < wd.length; xd++) { var yd = wd[xd], zd = wd[(xd + 1) % wd.length]; td.push([yd[0], yd[1], zd[0], zd[1]]); ud.push(yd); } });
var vd = Wc({ u: pd || "cobertura", t: "IFCROOF", pts: ud, segs: td, fundo: qd, topo: rd, cat: "cobertura" });
if (vd) vd.lacos = sd.length;
return vd;
}
function dd(od, pd, qd, rd, sd, td) {
var ud = od.segs || [], vd = null, wd = 0, xd = -1e9, yd = 0, zd = 0, Ad = 0;
ud.forEach(function (Yd) { yd += Yd[0]; zd += Yd[1]; Ad++; });
if (!Ad) return ""; yd /= Ad; zd /= Ad;
var Bd = 0, Cd = 0;
ud.forEach(function (Yd) {
var Zd = Math.sqrt(Math.pow(Yd[2] - Yd[0], 2) + Math.pow(Yd[3] - Yd[1], 2)); if (Zd < 6 * qd) return;
var _d = -(Yd[3] - Yd[1]) / Zd, $d = (Yd[2] - Yd[0]) / Zd, ae = (Yd[0] + Yd[2]) / 2, be = (Yd[1] + Yd[3]) / 2;
if ((ae - yd) * _d + (be - zd) * $d < 0) { _d = -_d; $d = -$d; }
var ce = ($d > 0.5 ? 2 : _d > 0.5 ? 1 : 0) * 1e6 + Zd;
if (ce > xd) { xd = ce; vd = Yd; wd = Zd; Bd = _d; Cd = $d; }
});
if (!vd) return "";
var Dd = (vd[2] - vd[0]) / wd, Ed = (vd[3] - vd[1]) / wd, Fd = Bd, Gd = Cd;
var Hd = vd[0] + (vd[2] - vd[0]) * 0.3, Id = vd[1] + (vd[3] - vd[1]) * 0.3;
if (Dd < 0) { Dd = -Dd; Ed = -Ed; }
var Jd = 7 * qd, Kd = Hd + Fd * Jd + Dd * Jd * 0.6, Ld = Id + Gd * Jd + Ed * Jd * 0.6;
var Md = Kd >= Hd ? 1 : -1, Nd = String(pd.seta).length * rd * 0.62, Od = Kd + Md * (Nd + 1.5 * qd);
var Pd = 2.2 * qd, Qd = 0.8 * qd, Rd = Hd - Kd, Sd = Id - Ld, Td = Math.sqrt(Rd * Rd + Sd * Sd) || 1; Rd /= Td; Sd /= Td;
var Ud = Hd - Rd * Pd - Sd * Qd, Vd = Id - Sd * Pd + Rd * Qd, Wd = Hd - Rd * Pd + Sd * Qd, Xd = Id - Sd * Pd - Rd * Qd;
return '<g class="d2-acima-seta" data-d2-proj-seta="' + od.cat + '"><path d="M' + ia(Hd) + " " + ia(Id) + "L" + ia(Kd) + " " + ia(Ld) + "L" + ia(Od) + " " + ia(Ld) + '" fill="none" stroke="' + sd + '" stroke-width="' + (+td || 1) + '" ' + ka + "/>" +
'<path d="M' + ia(Hd) + " " + ia(Id) + "L" + ia(Ud) + " " + ia(Vd) + "L" + ia(Wd) + " " + ia(Xd) + 'Z" fill="' + sd + '" stroke="none"/>' +
pa(Md > 0 ? Kd + 0.8 * qd : Kd - 0.8 * qd, Ld - 0.8 * qd, rd, ha(pd.seta), "d2-acima-tx d2-proj-seta-tx", Md > 0 ? "start" : "end", 0, ' style="fill:' + sd + '"') + "</g>";
}
function ed(od, pd) {
var qd = xc[pd] ? pd : "fundo"; if (qd === "nenhum") return "";
var rd = [];
if (od.marca) rd.push(od.marca);
if (qd === "fundo" || qd === "ambos") rd.push("fundo " + _(+od.fundo || 0));
if (qd === "topo" || qd === "ambos") rd.push("topo " + _(+od.topo || 0));
return rd.join(" · ");
}
var fd = { fina: 0.13, media: 0.18, grossa: 0.25 };
function gd(od, pd, qd, rd, sd) {
var td = qd * 0.62 * rd / 2, ud = Math.abs(Math.cos(sd)), vd = Math.abs(Math.sin(sd)), wd = td * ud + rd * 0.45 * vd, xd = td * vd + rd * 0.45 * ud, yd = od + Math.sin(sd) * rd * 0.36, zd = pd - Math.cos(sd) * rd * 0.36;
return [yd - wd, zd - xd, yd + wd, zd + xd];
}
function hd(od, pd) {
var qd = [];
(pd || []).forEach(function (rd, sd) { var td = wa(od[sd].off); rd.caixas.forEach(function (ud) { qd.push([ud[0] + td.dx, ud[1] + td.dz, ud[2] + td.dx, ud[3] + td.dz]); }); });
return qd;
}
var id = 50, jd = "#6b7178", kd = "var(--d2-t-piso,#6b7178)";
function ld(od, pd, qd, rd, sd, td) {
var ud = pd.escala / 1000, vd = oa(yc, ud), wd = qd.vista, xd = ' data-mm="' + (fd[pd.pena] || 0.18) + '"';
if (sd && sd.penas) { var yd = Yb(sd.penas, Cc, pd); wd = Zb(yd, sd.penas); xd = ' data-mm="' + yd + '"'; }
var zd = pd.grafico ? jd : Ac, Ad = pd.grafico ? kd : Bc;
var Bd = "", Cd = "", Dd = W(pd, zc) * ud, Ed = pd.letraMin ? W(pd, 2.5) * ud : Dd * 1.25;
(od || []).forEach(function (Fd) {
if (!Fd) return;
var Gd = "";
if (Fd.segs && Fd.segs.length) Fd.segs.forEach(function (Ud) { Gd += "M" + ia(Ud[0]) + " " + ia(Ud[1]) + "L" + ia(Ud[2]) + " " + ia(Ud[3]); });
else if (Fd.pts && Fd.pts.length >= 2) Gd = ja(Fd.pts, Fd.pts.length > 2);
if (!Gd) return;
var Hd = Fd.cat ? Gc[Fd.cat] : null, Id = Hd ? (pd.grafico ? zd : Hd.cor) : (Fd.cor && /^#[0-9a-fA-F]{6}$/.test(Fd.cor) ? Fd.cor : (pd.grafico ? zd : null));
Bd += '<path d="' + Gd + '" fill="none" stroke="' + (Id || zd) + '" class="d2-acima-l' + (Hd ? " d2-acima-" + Fd.cat : "") + '" data-d2-acima="' + ha(Fd.u) + '"' + (Hd ? ' data-d2-proj="' + Fd.cat + '"' : "") + xd + ' stroke-width="' + wd + '" ' + ka + (Hd ? oa(Hd.traco, ud) : vd) + (Id ? ' style="stroke:' + (Hd || Id === zd ? Ad : Id) + '"' : "") + "/>";
if (Hd && Hd.seta && Fd.segs && Fd.lacos) { Cd += dd(Fd, Hd, ud, Ed, Ad, wd); return; }
if (Hd && !Hd.texto) return;
var Jd = Hd ? Hd.texto : ed(Fd, rd), Kd = Fd.eixo; if (!Jd || !Kd) return;
if (!Hd && (pd.letraMin || pd.grafico) && pd.escala > id) return;
if (Hd && pd.grafico && Jd.length * Dd * 0.56 > (+Kd.L || 0) + 2 * ud) return;
var Ld = Math.atan2(Kd.uy, Kd.ux) * 180 / Math.PI; if (Ld > 90.001) Ld -= 180; if (Ld <= -89.999) Ld += 180;
var Md = Ld * Math.PI / 180, Nd = Math.cos(Md), Od = Math.sin(Md), Pd = -Od, Qd = Nd, Rd = (+Kd.W || 0) / 2 + 1.0 * ud + Dd * 0.8;
var Sd = function (Ud) { var Vd = gd(Kd.cx + Pd * Ud, Kd.cy + Qd * Ud, Jd.length, Dd, Md); return (td || []).some(function (Wd) { return Vd[0] < Wd[2] && Wd[0] < Vd[2] && Vd[1] < Wd[3] && Wd[1] < Vd[3]; }); };
if (Sd(Rd)) { var Td = -((+Kd.W || 0) / 2 + 1.0 * ud + Dd * 0.1); if (!Sd(Td)) Rd = Td; }
Cd += pa(Kd.cx + Pd * Rd, Kd.cy + Qd * Rd, Dd, ha(Jd), "d2-acima-tx", "middle", Math.abs(Ld) > 1e-6 ? ia(Ld) : 0,
pd.letraMin ? ' data-d2-peca="' + [Kd.cx, Kd.cy, Kd.ux, Kd.uy, Kd.L, Kd.W].map(function (Ud) { return ia(+Ud || 0); }).join(" ") + '"' : "");
});
if (!Bd) return "";
return '<g class="d2-acima' + (pd.grafico ? " d2-acima-cz" : "") + '">' + Bd + (Cd ? '<g class="d2-acima-rot" fill="' + zd + '">' + Cd + "</g>" : "") + "</g>";
}
var md = { TIPOS: uc, MODOS: wc, ROTULOS: xc, TRACO_MM: yc, TRACO_PX: Dc, TEXTO_MM: zc, PENA_RA: Cc, COR: Ac, PAPEL_MM: fd,
PROJ: Fc, PROJ_ESTILO: Gc, projCat: Lc, soPedidas: Ic, QUAIS: Hc, bancada: Jc, topoCob: Mc, projPresentes: Nc, svgLegenda: Mb,
cfg: Oc, topo: Pc, classificar: Qc, elegivel: Rc, tipoPode: Sc, casco: Tc, area: Uc, retMin: Vc, peca: Wc, cobertura: bd, coberturaStat: function () { return _c; }, coberturaMemoLimpar: function () { Zc.length = 0; _c.acertos = 0; _c.erros = 0; }, contornoDeTriangulos: Xc, texto: ed, svg: ld };
var nd = {
ESTILOS_VISTA: G, FASE_SVG: nb, Acima: md, TRACO_PX_POR_MM: la, tracoPx: ma, tracoAttr: na, tracoK: oa,
PENAS: b, FATOR_PENA: c, fatorPena: d, CONVENCOES: D, CONV_REFORMA: E, CONV_CD: F, PREENCHIMENTOS: e, MARCAS_COTA: z, UNIDADES: A, ESCALAS: B, ESQUEMAS: C,
estiloPadrao: U, normEstilo: V, svgEleRef: Sb,
fmtNum: Y, fmtMedida: Z, fmtCota: _, agrupar: $,
caixa: ba, PALETA_COTA: w, opcoesCor: x, escolherCor: y, cotas: ga, niveisDaVista: La, layoutNiveis: Ma, chaveNivel: Ka, svg: Va, svgWoodFrame: mb, bordasCamadas: $a, PAREDES_FOLHA: i, paredeFolha: q, paredeDaChave: r, camadasFolha: u, fechaFrestas: eb, PASSO_RISCO: m, pontosPorta: rb, arcoPorta: sb, proximaLetra: Ub, escalaQueCabe: Tb, cotaAlinhada: ra,
DENTRO_DO_COMODO: Ab,
P6: { corDeCorte: ec, colunaEscala: Wb, penaMm: Xb, penaEf: Yb, px: Zb, traco: _b, corpo: pc, marcas: sc, caixa: tc, padrao: hc, paredes: oc }
};
a.Desenho2D = nd;
if (typeof module !== "undefined" && module.exports) module.exports = nd;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
