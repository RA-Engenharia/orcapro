/*RA:b7df54430f828debd25dc192bac5c62c:d1493d2a8d9125f1b06250a81311c082*/
(function (a) {
"use strict";
var b = {
fina: { rotulo: "Fina", corte: 1.32, vista: 0.5, cota: 0.5, marca: 0.5 },
media: { rotulo: "Média", corte: 1.89, vista: 0.68, cota: 0.68, marca: 0.68 },
grossa: { rotulo: "Grossa", corte: 2.65, vista: 0.95, cota: 0.95, marca: 0.95 }
};
var c = { fina: 0.7, media: 1, grossa: 1.4 };
function d(ld) { return c[ld] || 1; }
var e = {
hachura: "Hachura diagonal 45°", cruzada: "Hachura cruzada", concreto: "Concreto (pontos e triângulos)", tijolo: "Tijolo",
cinza: "Cinza sólido", preto: "Preto sólido", vazio: "Branco (vazio, só contorno)", solido: "Sólido escuro"
};
var f = { solido: "#3a3a3a", preto: "#111111", cinza: "#cfd3d8" };
var g = { hachura: "d2-hach", cruzada: "d2-hach-x", concreto: "d2-hach-c", tijolo: "d2-hach-t" };
function h(ld, md) {
var nd = "#000000", od = function (pd) { return ia(pd * md); };
if (ld === "cruzada") return '<pattern id="d2-hach-x" patternUnits="userSpaceOnUse" width="' + od(2.4) + '" height="' + od(2.4) + '" patternTransform="rotate(45)">' +
'<line x1="0" y1="0" x2="0" y2="' + od(2.4) + '" stroke="' + nd + '" stroke-width="' + od(0.16) + '"/><line x1="0" y1="0" x2="' + od(2.4) + '" y2="0" stroke="' + nd + '" stroke-width="' + od(0.16) + '"/></pattern>';
if (ld === "concreto") return '<pattern id="d2-hach-c" patternUnits="userSpaceOnUse" width="' + od(4) + '" height="' + od(4) + '">' +
'<circle cx="' + od(0.9) + '" cy="' + od(1.1) + '" r="' + od(0.22) + '" fill="' + nd + '"/><circle cx="' + od(3.1) + '" cy="' + od(3) + '" r="' + od(0.18) + '" fill="' + nd + '"/>' +
'<polygon points="' + od(2.5) + "," + od(0.5) + " " + od(3.4) + "," + od(1.5) + " " + od(1.9) + "," + od(1.6) + '" fill="none" stroke="' + nd + '" stroke-width="' + od(0.14) + '"/>' +
'<polygon points="' + od(0.6) + "," + od(2.6) + " " + od(1.5) + "," + od(2.4) + " " + od(1.1) + "," + od(3.5) + '" fill="none" stroke="' + nd + '" stroke-width="' + od(0.14) + '"/></pattern>';
if (ld === "tijolo") return '<pattern id="d2-hach-t" patternUnits="userSpaceOnUse" width="' + od(4) + '" height="' + od(2.4) + '">' +
'<line x1="0" y1="0" x2="' + od(4) + '" y2="0" stroke="' + nd + '" stroke-width="' + od(0.14) + '"/><line x1="0" y1="' + od(1.2) + '" x2="' + od(4) + '" y2="' + od(1.2) + '" stroke="' + nd + '" stroke-width="' + od(0.14) + '"/>' +
'<line x1="0" y1="0" x2="0" y2="' + od(1.2) + '" stroke="' + nd + '" stroke-width="' + od(0.14) + '"/><line x1="' + od(2) + '" y1="' + od(1.2) + '" x2="' + od(2) + '" y2="' + od(2.4) + '" stroke="' + nd + '" stroke-width="' + od(0.14) + '"/></pattern>';
return "";
}
var i = {
cinza: { rotulo: "Cinza com hachura fina", alv: "#dcdcdc", risco: "#a6a6a6", conc: "#9a9a9a", alvMt: "#efefef", concMt: "#d9d9d9" },
lisa: { rotulo: "Cinza liso", alv: "#c9c9c9", risco: null, conc: "#858585", alvMt: "#ebebeb", concMt: "#d9d9d9" },
preta: { rotulo: "Preto cheio", alv: "#1c1c1c", risco: null, conc: "#1c1c1c", alvMt: "#c4c4c4", concMt: "#c4c4c4" },
branca: { rotulo: "Branca com hachura fina", alv: "#ffffff", risco: "#5a5a5a", conc: "#a6a6a6", alvMt: "#ffffff", concMt: "#e2e2e2" }
};
var j = { alvenaria: 1, bloco: 1, celular: 1 }, k = { concreto: 1 }, l = { argamassa: 1, ceramica: 1 }, m = 1.6 , n = 0.13, o = 50, p = 25;
function q(ld, md, nd) {
var od = ld && i[ld.parede]; if (!od) return null;
if (k[md]) return { cor: nd ? od.concMt : od.conc, risco: null };
if (!j[md]) return null;
return { cor: nd ? od.alvMt : od.alv, risco: !nd && od.risco && ld.escala <= o ? od.risco : null };
}
function r(ld, md, nd, od) {
if (!nd || nd.corCat || nd.corPreench || O(md).cam) return null; if (md.corteForcado && /wall|parede/i.test(od)) return null;
return q(md, nd.preench, nd.meioTom || (ld.tipo === "planta" && !/column|pilar|wall/i.test(od)));
}
function s(ld) { return ld.risco ? "url(#d2-nm-alv)" : ld.cor; }
function t(ld, md) {
var nd = q(ld, "alvenaria"); if (!nd || !nd.risco) return "";
var od = ia(m * md);
return '<pattern id="d2-nm-alv" patternUnits="userSpaceOnUse" width="' + od + '" height="' + od + '" patternTransform="rotate(45)"><rect width="' + od + '" height="' + od + '" fill="' + nd.cor + '"/>' +
'<line x1="0" y1="0" x2="0" y2="' + od + '" stroke="' + nd.risco + '" stroke-width="' + ia(n * md) + '" style="stroke:' + nd.risco + '"/></pattern>' +
'<pattern id="d2-nm-alv-s" patternUnits="userSpaceOnUse" width="' + od + '" height="' + od + '" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="' + od + '" stroke="' + nd.risco + '" stroke-width="' + ia(n * md) + '" style="stroke:' + nd.risco + '"/></pattern>';
}
function u(ld, md) {
if (!md || !i[md.parede] || O(md).cam) return null;
var nd = { resto: [], corpos: [], uniao: [] };
ld.forEach(function (od) {
var pd = (od.itens || []).filter(function (sd) { return sd.k === "camada" && sd.hach !== "fino"; }), qd = null;
pd.forEach(function (sd) { if (!qd && (j[sd.hach] || k[sd.hach])) qd = k[sd.hach] ? "concreto" : "alvenaria"; });
if (!qd || !pd.every(function (sd) { return j[sd.hach] || k[sd.hach] || l[sd.hach]; })) { nd.resto.push(od); nd.uniao.push(od); return; }
var rd = md.escala > p;
pd.forEach(function (sd) { if (rd || !l[sd.hach]) nd.corpos.push({ id: od.id, mat: l[sd.hach] || j[sd.hach] ? (l[sd.hach] ? qd : "alvenaria") : "concreto", pts: sd.pts }); });
if (!rd) nd.resto.push({ id: od.id, camadas: od.camadas, itens: (od.itens || []).filter(function (sd) { return !(j[sd.hach] || k[sd.hach]); }) });
nd.uniao.push({ itens: pd.map(function (sd) { var td = {}; Object.keys(sd).forEach(function (ud) { td[ud] = sd[ud]; }); if (rd) { td.camada = "corpo"; td.hach = qd; } return td; }) });
});
if (md.escala > p) gb(nd);
return nd;
}
function v(ld) { return f[ld] || (g[ld] ? "url(#" + g[ld] + ")" : "none"); }
var w = [["", "Padrão (preto)"], ["#111111", "Preto"], ["#d00000", "Vermelho"], ["#0b5fff", "Azul"], ["#1f8a3b", "Verde"]];
function x(ld) {
var md = w.map(function (od) { return { id: od[0], rotulo: od[1] }; }), nd = String(ld || "").toLowerCase();
if (nd && !md.some(function (od) { return od.id === nd; })) md.push({ id: nd, rotulo: "Personalizada (" + nd + ")" });
return md;
}
function y(ld, md) {
if (typeof document === "undefined") return false;
var nd = document.createElement("input"); nd.type = "color"; nd.value = /^#[0-9a-fA-F]{6}$/.test(String(ld || "")) ? ld : "#d00000";
nd.style.cssText = "position:fixed;left:-100px;top:-100px;opacity:0";
nd.addEventListener("change", function () { try { md(String(nd.value).toLowerCase()); } finally { if (nd.parentNode) nd.parentNode.removeChild(nd); } });
nd.addEventListener("blur", function () { setTimeout(function () { if (nd.parentNode) nd.parentNode.removeChild(nd); }, 400); });
document.body.appendChild(nd); nd.click(); return true;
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
function O(ld) { var md = (ld && G[ld.estiloVista]) || {}; return ld && ld.visual ? (md.piso ? { piso: 1 } : {}) : md; }
var P = null, Q = 1;
function R() {
if (a.BimVisual) return a.BimVisual;
if (typeof window === "undefined" && typeof require === "function") { try { return require("./bimvisual.js"); } catch (ld) { return null; } }
return null;
}
function S(ld) { var md = ld && ld.visual ? R() : null; var nd = md && md.ler ? md.ler(ld.visual, ld.visualTipo, ld.visualTudo) : null; return nd && +ld.letraMin > 0 ? md.comLetra(nd, +ld.letraMin) : nd; }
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
function V(ld) {
var md = U(), nd = {};
Object.keys(md).forEach(function (rd) { nd[rd] = (ld && ld[rd] != null) ? ld[rd] : md[rd]; });
if (!b[nd.pena]) nd.pena = "media";
if (!e[nd.preenchimento]) nd.preenchimento = "hachura";
if (!z[nd.marcaCota]) nd.marcaCota = "obliquo";
if (!A[nd.unidade]) nd.unidade = "m";
nd.escala = Math.max(1, +nd.escala || 50);
nd.textoCota = Math.max(1, Math.min(6, +nd.textoCota || 3));
nd.casas = Math.max(0, Math.min(3, Math.round(+nd.casas)));
if (isNaN(nd.casas)) nd.casas = 2;
nd.cotas = !!nd.cotas; nd.cotaParcial = !!nd.cotaParcial; nd.niveis = !!nd.niveis; nd.marcasCorte = !!nd.marcasCorte; nd.titulo = !!nd.titulo;
nd.identAmbiente = nd.identAmbiente !== false && nd.identAmbiente !== "false";
if (!C[nd.esquemaCores]) nd.esquemaCores = "nenhum";
if (!D[nd.convencao]) nd.convencao = "padrao";
if (nd.convencao === "padrao") delete nd.convencao;
if (ld && +ld.letraMin > 0) { nd.letraMin = Math.min(6, +ld.letraMin); nd.textoCota = Math.max(nd.textoCota, nd.letraMin); }
if (ld && i[ld.parede]) nd.parede = ld.parede;
if (ld && ld.grafico) nd.grafico = 1;
nd.corteForcado = nd.corteForcado === true || nd.corteForcado === "true"; if (!nd.corteForcado) delete nd.corteForcado;
nd.corCotas = /^#[0-9a-fA-F]{6}$/.test(String(nd.corCotas || "")) ? String(nd.corCotas).toLowerCase() : ""; if (!nd.corCotas) delete nd.corCotas;
nd.niveisOcultos = Array.isArray(nd.niveisOcultos) ? nd.niveisOcultos.filter(function (rd) { return typeof rd === "string" && rd; }).slice(0, 400) : []; if (!nd.niveisOcultos.length) delete nd.niveisOcultos;
if (ld && G[ld.estiloVista]) nd.estiloVista = ld.estiloVista;
if (ld && ld.estiloEscolhido === true) nd.estiloEscolhido = true;
if (ld && (ld.caimentoTelha === true || ld.caimentoTelha === false)) nd.caimentoTelha = ld.caimentoTelha;
if (ld && (ld.blocosPlanta === "1" || ld.blocosPlanta === "2" || ld.blocosPlanta === "12")) nd.blocosPlanta = ld.blocosPlanta;
if (ld && (ld.blocosCotas === true || ld.blocosCotas === "sim")) nd.blocosCotas = true;
if (ld && (ld.blocosGraute === true || ld.blocosGraute === "sim")) nd.blocosGraute = true;
if (ld && (ld.telaAmarracao === false || ld.telaAmarracao === "nao")) nd.telaAmarracao = false;
if (ld && (ld.alvMontagem === true || ld.alvMontagem === "true" || ld.alvMontagem === "sim")) nd.alvMontagem = true;
if (ld && (ld.marcaEsquadrias === true || ld.marcaEsquadrias === false)) nd.marcaEsquadrias = ld.marcaEsquadrias;
if (ld && (ld.setaEscoamento === true || ld.setaEscoamento === false)) nd.setaEscoamento = ld.setaEscoamento;
if (ld && (ld.cotaFundo === true || ld.cotaFundo === false)) nd.cotaFundo = ld.cotaFundo;
if (ld && ld.visual) {
var od = R();
if (od && od.existe(ld.visual)) {
nd.visual = ld.visual; nd.visualTipo = { planta: 1, corte: 1, elevacao: 1 }[ld.visualTipo] ? ld.visualTipo : "planta"; if (ld.visualTudo === true) nd.visualTudo = true; if (ld.visualCotas === true || ld.visualCotas === false) nd.visualCotas = ld.visualCotas;
var pd = od.ler(nd.visual, nd.visualTipo), qd = "visual:" + nd.visual; i[qd] = od.parede(pd); nd.parede = qd; nd.grafico = 1; delete nd.corteForcado;
nd.corCotas = pd.cota.cor; nd.marcaCota = pd.cota.marca; nd.textoCota = Math.max(pd.cota.texto, nd.letraMin || 0); if (pd.cota.unidade) { nd.unidade = pd.cota.unidade; nd.casas = pd.cota.casas != null ? pd.cota.casas : nd.casas; }
if (!(nd.visualCotas != null ? nd.visualCotas : pd.cota.ver)) nd.cotas = false; if (!(nd.visualCotas != null ? nd.visualCotas : pd.nivel.ver)) nd.niveis = false;
}
}
["eleComoProjeto", "eleEletrodutos", "eleFiacao", "eleTextos"].forEach(function (rd) { if (ld && (ld[rd] === true || ld[rd] === false)) nd[rd] = ld[rd]; });
return nd;
}
function W(ld, md) { return ld && ld.letraMin > md ? ld.letraMin : md; }
function X(ld, md, nd) { return ld && ld.letraMin > nd ? ld.letraMin * 0.358 : md; }
function Y(ld, md) {
var nd = (Math.round(ld * Math.pow(10, md)) / Math.pow(10, md)).toFixed(md);
var od = nd.charAt(0) === "-"; if (od) nd = nd.slice(1);
var pd = nd.split("."), qd = pd[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (od ? "-" : "") + qd + (pd[1] ? "," + pd[1] : "");
}
function Z(ld, md) {
var nd = V(md);
if (nd.unidade === "cm") return Y(ld * 100, nd.casas > 1 ? 0 : nd.casas);
if (nd.unidade === "mm") return Y(ld * 1000, 0);
return Y(ld, nd.casas);
}
function _(ld) { return (ld > 0.0005 ? "+" : ld < -0.0005 ? "" : "±") + Y(Math.abs(ld) < 0.0005 ? 0 : ld, 2); }
function $(ld, md) {
var nd = ld.slice().sort(function (qd, rd) { return qd - rd; }), od = [], pd = [];
nd.forEach(function (qd) {
if (pd.length && qd - pd[pd.length - 1] > md) { od.push(aa(pd)); pd = []; }
pd.push(qd);
});
if (pd.length) od.push(aa(pd));
return od;
}
function aa(ld) { var md = 0; ld.forEach(function (nd) { md += nd; }); return md / ld.length; }
function ba(ld) {
var md = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
function nd(od, pd) { if (od < md.x0) md.x0 = od; if (od > md.x1) md.x1 = od; if (pd < md.y0) md.y0 = pd; if (pd > md.y1) md.y1 = pd; }
(ld.cortes || []).forEach(function (od) { (od.pts || []).forEach(function (pd) { nd(pd[0], pd[1]); }); });
(ld.linhas || []).forEach(function (od) { nd(od[0], od[1]); nd(od[2], od[3]); });
(ld.portas || []).forEach(function (od) { rb(od).forEach(function (pd) { nd(pd[0], pd[1]); }); });
(ld.acima || []).forEach(function (od) {
if (!od) return;
(od.pts || []).forEach(function (pd) { nd(pd[0], pd[1]); });
(od.segs || []).forEach(function (pd) { nd(pd[0], pd[1]); nd(pd[2], pd[3]); });
});
if (md.x0 === Infinity) return null;
return md;
}
function ca(ld, md, nd, od) {
var pd = [], qd = nd ? (ba({ cortes: ld.cortes }) || ba(ld)) : null, rd = od || 0.8;
(ld.cortes || []).forEach(function (sd) {
if (qd) {
var td = Infinity, ud = -Infinity, vd = Infinity, wd = -Infinity;
(sd.pts || []).forEach(function (Gd) { if (Gd[0] < vd) vd = Gd[0]; if (Gd[0] > wd) wd = Gd[0]; if (Gd[1] < td) td = Gd[1]; if (Gd[1] > ud) ud = Gd[1]; });
if (nd === "cima" && td > qd.y0 + rd) return;
if (nd === "baixo" && ud < qd.y1 - rd) return;
if (nd === "esq" && vd > qd.x0 + rd) return;
if (nd === "dir" && wd < qd.x1 - rd) return;
}
var xd = sd.pts || [], yd = xd.length, zd = sd.fechado ? yd : yd - 1;
for (var Ad = 0; Ad < zd; Ad++) {
var Bd = xd[Ad], Cd = xd[(Ad + 1) % yd];
var Dd = Math.abs(Cd[0] - Bd[0]), Ed = Math.abs(Cd[1] - Bd[1]), Fd = Math.sqrt(Dd * Dd + Ed * Ed);
if (Fd < 0.05) continue;
if (md === "x" && Dd < 0.012) pd.push((Bd[0] + Cd[0]) / 2);
if (md === "y" && Ed < 0.012) pd.push((Bd[1] + Cd[1]) / 2);
}
});
return $(pd, 0.015);
}
var da = 10;
function ea(ld) {
var md = ld.map(function (wd) {
var xd = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
(wd.pts || []).forEach(function (yd) { if (yd[0] < xd.x0) xd.x0 = yd[0]; if (yd[0] > xd.x1) xd.x1 = yd[0]; if (yd[1] < xd.y0) xd.y0 = yd[1]; if (yd[1] > xd.y1) xd.y1 = yd[1]; });
return xd;
}), nd = md.map(function (wd, xd) { return xd; });
function od(wd) { while (nd[wd] !== wd) { nd[wd] = nd[nd[wd]]; wd = nd[wd]; } return wd; }
var pd = md.map(function (wd, xd) { return xd; }).filter(function (wd) { return md[wd].x0 !== Infinity; }).sort(function (wd, xd) { return md[wd].x0 - md[xd].x0; });
for (var qd = 0; qd < pd.length; qd++) {
var rd = pd[qd];
for (var sd = qd + 1; sd < pd.length; sd++) {
var td = pd[sd];
if (md[td].x0 - da > md[rd].x1) break;
if (md[rd].y0 - da <= md[td].y1 && md[td].y0 - da <= md[rd].y1) nd[od(td)] = od(rd);
}
}
var ud = {}, vd = [];
ld.forEach(function (wd, xd) { if (md[xd].x0 === Infinity) return; var yd = od(xd); if (!ud[yd]) { ud[yd] = []; vd.push(ud[yd]); } ud[yd].push(wd); });
return vd;
}
function fa(ld, md) {
var nd = { x0: md.x0, y0: md.y0, x1: md.x1, y1: md.y1 }, od = da / 2;
function pd(qd) {
var rd = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
qd.forEach(function (sd) { if (sd[0] < rd.x0) rd.x0 = sd[0]; if (sd[0] > rd.x1) rd.x1 = sd[0]; if (sd[1] < rd.y0) rd.y0 = sd[1]; if (sd[1] > rd.y1) rd.y1 = sd[1]; });
if (rd.x0 === Infinity || rd.x0 > md.x1 + od || rd.x1 < md.x0 - od || rd.y0 > md.y1 + od || rd.y1 < md.y0 - od) return;
if (rd.x0 < nd.x0) nd.x0 = rd.x0; if (rd.x1 > nd.x1) nd.x1 = rd.x1; if (rd.y0 < nd.y0) nd.y0 = rd.y0; if (rd.y1 > nd.y1) nd.y1 = rd.y1;
}
(ld.linhas || []).forEach(function (qd) { if (qd) pd([[qd[0], qd[1]], [qd[2], qd[3]]]); });
(ld.portas || []).forEach(function (qd) { pd(rb(qd)); });
(ld.acima || []).forEach(function (qd) {
if (!qd) return;
var rd = (qd.pts || []).slice(); (qd.segs || []).forEach(function (sd) { rd.push([sd[0], sd[1]], [sd[2], sd[3]]); });
pd(rd);
});
return nd;
}
function ga(ld, md, nd) {
var od = V(md), pd = ba(ld), qd = [];
if (!pd || !od.cotas) return qd;
if (ld.detalhe) return qd;
var rd = [], sd = nd || (Ha(ld, od) ? Ga(ld.esquadrias, ld.portas, od.escala / 1000, ld.cortes, od) : []);
sd.forEach(function (Ld, Md) { var Nd = wa(ld.esquadrias[Md] && ld.esquadrias[Md].off); Ld.caixas.forEach(function (Od) { rd.push([Od[0] + Nd.dx, Od[1] + Nd.dz, Od[2] + Nd.dx, Od[3] + Nd.dz]); }); });
var td = function (Ld) { return !!(Ld && (Ld.inst || (Ld.k && String(Ld.k).indexOf("|inst:") >= 0))); };
var ud = function (Ld) { return td(Ld) || (!!Ld && /^IFC(DOOR|WINDOW)/i.test(String(Ld.ifc || Ld.t || ""))); };
if ((ld.cortes || []).some(ud)) { var vd = ld; ld = {}; Object.keys(vd).forEach(function (Ld) { ld[Ld] = vd[Ld]; }); ld.cortes = (vd.cortes || []).filter(function (Ld) { return !ud(Ld); }); }
var wd = od.escala / 1000, xd = (od.letraMin ? 10 : 7) * wd, yd = 9 * wd;
var zd = yd;
function Ad(Ld, Md, Nd, Od) {
var Pd = 0, Qd = Ld === "h" ? 0 : 1, Rd = Ld === "h" ? 1 : 0;
rd.forEach(function (Sd) { if (Sd[Qd + 2] < Nd || Sd[Qd] > Od || Md - Sd[Rd] > 30 * wd) return; Pd = Math.max(Pd, Md - Sd[Rd]); });
return Pd;
}
function Bd(Ld, Md, Nd, Od, Pd, Qd, Rd, Sd) {
yd = zd;
if (rd.length && Od < 0 && Sd == null) yd = Math.max(zd, Ad(Ld, Nd, Qd, Rd) + 2.2 * wd);
var Td = Nd + Od * ((Sd != null ? Sd * wd : yd) + xd * Pd);
if (Md.length >= 3 && od.cotaParcial && Md.length <= 80) {
for (var Ud = 0; Ud + 1 < Md.length; Ud++) {
var Vd = Md[Ud], Wd = Md[Ud + 1];
if (Wd - Vd < 0.04) continue;
qd.push({ eixo: Ld, a: Vd, b: Wd, base: Nd, linha: Td, valor: Wd - Vd, parcial: true });
}
Td = Nd + Od * (yd + xd * (Pd + 1));
}
if (Rd - Qd > 0.02) qd.push({ eixo: Ld, a: Qd, b: Rd, base: Nd, linha: Td, valor: Rd - Qd, parcial: false });
}
if (ld.tipo === "corte") {
var Cd = null;
(ld.niveis || []).forEach(function (Ld) { if (Ld.y >= pd.y0 - 0.01 && Ld.y <= pd.y1 + 0.01 && (Cd == null || Ld.y > Cd)) Cd = Ld.y; });
var Dd = Cd != null ? Cd : pd.y1;
var Ed = [pd.x0, pd.x1], Fd = null;
if (od.grafico && Cd != null && pd.y1 - Dd < 2.5) Fd = ba({ cortes: (ld.cortes || []).filter(function (Ld) { return !/^IFC(FURNISHING|BUILDINGELEMENTPROXY|GEOGRAPHIC|SITE)/i.test(String(Ld.ifc || Ld.t || "")); }) });
if (Fd && Fd.x1 - Fd.x0 > 1) Bd("h", [Fd.x0, Fd.x1], pd.y1, +1, 0, Fd.x0, Fd.x1, 6);
else Bd("h", $(Ed, 0.015), Dd, +1, 0, pd.x0, pd.x1, Cd != null ? 12 : null);
var Gd = ca(ld, "y", "dir", 1.5).filter(function (Ld) { return Ld <= Dd + 0.01; });
(ld.niveis || []).forEach(function (Ld) { if (Ld.y >= pd.y0 - 0.01 && Ld.y <= Dd + 0.01) Gd.push(Ld.y); });
Gd = $(Gd.concat([pd.y0, Dd]), 0.03);
Bd("v", Gd, pd.x1, +1, 0, pd.y0, Dd);
} else {
var Hd = ea(ld.cortes || []);
if (Hd.length <= 1) {
var Id = ba({ cortes: ld.cortes }) || pd;
var Jd = $(ca(ld, "x", "cima", 0.8).concat([Id.x0, Id.x1]), 0.015);
Bd("h", Jd, pd.y0, -1, 0, Id.x0, Id.x1);
var Kd = $(ca(ld, "y", "esq", 0.8).concat([Id.y0, Id.y1]), 0.015);
Bd("v", Kd, pd.x0, -1, 0, Id.y0, Id.y1);
} else Hd.forEach(function (Ld) {
var Md = { cortes: Ld }, Nd = ba(Md);
if (!Nd) return;
var Od = fa(ld, Nd);
if (Nd.x1 - Nd.x0 >= 1) {
var Pd = $(ca(Md, "x", "cima", 0.8).concat([Nd.x0, Nd.x1]), 0.015);
Bd("h", Pd, Od.y0, -1, 0, Nd.x0, Nd.x1);
}
if (Nd.y1 - Nd.y0 >= 1) {
var Qd = $(ca(Md, "y", "esq", 0.8).concat([Nd.y0, Nd.y1]), 0.015);
Bd("v", Qd, Od.x0, -1, 0, Nd.y0, Nd.y1);
}
});
}
return qd;
}
function ha(ld) { return String(ld == null ? "" : ld).replace(/[&<>"]/g, function (md) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[md]; }); }
function ia(ld) { return Math.round(ld * 10000) / 10000; }
function ja(ld, md, nd) {
if (!ld || ld.length < 2) return "";
var od = "M" + ia(ld[0][0]) + " " + ia(ld[0][1]);
if (!nd) { for (var pd = 1; pd < ld.length; pd++) od += "L" + ia(ld[pd][0]) + " " + ia(ld[pd][1]); return od + (md ? "Z" : ""); }
var qd = ld.length, rd = md ? qd : qd - 1, sd = 0;
while (sd < rd) {
var td = nd[sd], ud = td && td.n > 0 ? td.n : 1, vd = (sd + ud) % qd, wd = ld[vd];
if (td && td.r > 0) od += "A" + ia(td.r) + " " + ia(td.r) + " 0 " + (td.grande ? 1 : 0) + " " + (td.horario ? 1 : 0) + " " + ia(wd[0]) + " " + ia(wd[1]);
else if (!(md && vd === 0)) od += "L" + ia(wd[0]) + " " + ia(wd[1]);
sd += ud;
}
return od + (md ? "Z" : "");
}
var ka = 'vector-effect="non-scaling-stroke"';
var la = 5 / 3;
function ma(ld) {
return (ld || []).map(function (md) { var nd = Math.abs(+md || 0) * la; return Math.round(Math.max(1, nd) * 1000) / 1000; }).join(" ");
}
function na(ld, md) { return ' stroke-dasharray="' + ma(ld) + '" data-traco="' + md + '"'; }
function oa(ld, md) { return na(ld, ld.map(function (nd) { return ia(nd * md); }).join(" ")); }
function pa(ld, md, nd, od, pd, qd, rd, sd) {
var td = nd / 100;
return '<text x="0" y="0" font-size="100"' + (qd ? ' text-anchor="' + qd + '"' : "") +
' transform="translate(' + ia(ld) + " " + ia(md) + ")" + (rd ? " rotate(" + rd + ")" : "") + " scale(" + (Q !== 1 ? (Math.round(td * Q * 1e7) / 1e7) + " " : "") + (Math.round(td * 1e7) / 1e7) + ')" class="' + pd + '"' + (sd || "") + ">" + od + "</text>";
}
function qa(ld, md, nd, od) {
var pd = md.escala / 1000, qd = md.textoCota * pd, rd = 3 * pd, sd = 2 * pd, td = 1.5 * pd;
var ud = md.corCotas ? ' style="stroke:' + md.corCotas + '"' : "", vd = md.corCotas ? ' style="fill:' + md.corCotas + '"' : "";
var wd = md.afastaCota > 0 ? +md.afastaCota : 0.8, xd = md.afastaCota > 0 ? ' data-mm="' + md.penaCotaMm + '"' : "", yd = md.afastaCota > 0 ? ' data-mm="' + md.penaTiqueMm + '"' : "";
var zd = "", Ad = ha(Z(ld.valor, md)), Bd = (ld.a + ld.b) / 2, Cd = ld.linha >= ld.base ? 1 : -1;
var Dd = String(Z(ld.valor, md)).length * qd * 0.56, Ed = Dd + qd * 0.5 > Math.abs(ld.b - ld.a), Fd = Math.max(ld.a, ld.b), Gd = Math.min(ld.a, ld.b);
var Hd = null;
if (Ed && od) {
var Id = ld.eixo + "|" + Math.round(ld.linha * 1e4) + "|2", Jd = od[Id] || (od[Id] = []), Kd = qd * 0.25;
if (!Jd.some(function (Yd) { return Bd - Dd / 2 - Kd < Yd[1] && Bd + Dd / 2 + Kd > Yd[0]; })) {
Jd.push([Bd - Dd / 2, Bd + Dd / 2]); Ed = false;
Hd = Cd < 0 ? -(rd + 0.4 * pd) : rd + 0.4 * pd + qd * 0.716;
}
}
if (Ed) Bd = Fd + rd + qd * 0.4 + Dd / 2;
var Ld = false, Md = ld.eixo + "|" + Math.round(ld.linha * 1e4), Nd = qd * 0.3;
if (od && Hd === null) {
var Od = od[Md] || (od[Md] = []);
var Pd = function (Yd) { return Od.some(function (Zd) { return Yd - Dd / 2 - Nd < Zd[1] && Yd + Dd / 2 + Nd > Zd[0]; }); };
if (Ed && Pd(Bd)) {
var Qd = Gd - rd - qd * 0.4 - Dd / 2;
if (!Pd(Qd)) Bd = Qd;
else if (md.letraMin) { Bd = (ld.a + ld.b) / 2; Ed = false; Ld = true; Hd = Cd < 0 ? -(rd + 0.4 * pd) : rd + 0.4 * pd + qd * 0.716; }
else { var Rd = Bd; for (var Sd = 0; Sd < 40 && Pd(Rd); Sd++) Rd += Dd * 0.5 + Nd; Bd = Rd; }
}
if (!Ld) Od.push([Bd - Dd / 2, Bd + Dd / 2]);
}
var Td = vd; if (md.letraMin) Td += ' data-d2-alvo="' + (ld.eixo === "h" ? ia((ld.a + ld.b) / 2) + " " + ia(ld.linha) : ia(ld.linha) + " " + ia((ld.a + ld.b) / 2)) + '"';
function Ud(Yd, Zd, _d, $d, ae, be) { return '<line x1="' + ia(Yd) + '" y1="' + ia(Zd) + '" x2="' + ia(_d) + '" y2="' + ia($d) + '" stroke-width="' + ae + '"' + (be || xd) + " " + ka + ud + "/>"; }
function Vd(Yd, Zd, _d) {
if (md.marcaCota === "ponto") return '<circle cx="' + ia(Yd) + '" cy="' + ia(Zd) + '" r="' + ia(0.7 * pd) + '" class="d2-cota-pt"' + vd + "/>";
if (md.marcaCota === "seta") {
var $d = 2.6 * pd, ae = 0.9 * pd, be = Math.cos(_d), ce = Math.sin(_d);
var de = [Yd - be * $d - ce * ae, Zd - ce * $d + be * ae], ee = [Yd - be * $d + ce * ae, Zd - ce * $d - be * ae];
return '<path d="M' + ia(Yd) + " " + ia(Zd) + "L" + ia(de[0]) + " " + ia(de[1]) + "L" + ia(ee[0]) + " " + ia(ee[1]) + 'Z" class="d2-cota-pt"' + vd + "/>";
}
return Ud(Yd - td * 0.7071, Zd + td * 0.7071, Yd + td * 0.7071, Zd - td * 0.7071, nd.marca, yd);
}
if (ld.eixo === "h") {
var Wd = ld.linha;
zd += Ud(ld.a, ld.base + Cd * sd, ld.a, Wd + Cd * rd, nd.cota) + Ud(ld.b, ld.base + Cd * sd, ld.b, Wd + Cd * rd, nd.cota);
zd += Ud(ld.a - (md.marcaCota === "obliquo" ? rd : 0), Wd, ld.b + (md.marcaCota === "obliquo" ? rd : 0), Wd, nd.cota);
if (Ed) zd += Bd > Fd ? Ud(Fd, Wd, Bd + Dd / 2, Wd, nd.cota) : Ud(Bd - Dd / 2, Wd, Gd, Wd, nd.cota);
zd += Vd(ld.a, Wd, Math.PI) + Vd(ld.b, Wd, 0);
zd += pa(Bd, Hd === null ? Wd - wd * pd : Wd + Hd, qd, Ad, "d2-cota-tx", "middle", 0, Td);
} else {
var Xd = ld.linha;
zd += Ud(ld.base + Cd * sd, ld.a, Xd + Cd * rd, ld.a, nd.cota) + Ud(ld.base + Cd * sd, ld.b, Xd + Cd * rd, ld.b, nd.cota);
zd += Ud(Xd, ld.a - (md.marcaCota === "obliquo" ? rd : 0), Xd, ld.b + (md.marcaCota === "obliquo" ? rd : 0), nd.cota);
if (Ed) zd += Bd > Fd ? Ud(Xd, Fd, Xd, Bd + Dd / 2, nd.cota) : Ud(Xd, Bd - Dd / 2, Xd, Gd, nd.cota);
zd += Vd(Xd, ld.a, -Math.PI / 2) + Vd(Xd, ld.b, Math.PI / 2);
zd += pa(Hd === null ? Xd - wd * pd : Xd + Hd, Bd, qd, Ad, "d2-cota-tx", "middle", -90, Td);
}
return '<g class="d2-cota' + (ld.parcial ? " d2-parcial" : "") + '">' + zd + "</g>";
}
function ra(ld, md, nd) {
var od = ld.b[0] - ld.a[0], pd = ld.b[1] - ld.a[1], qd = Math.sqrt(od * od + pd * pd); if (!(qd > 1e-6)) return "";
var rd = md.escala / 1000, sd = md.textoCota * rd, td = od / qd, ud = pd / qd, vd = pd / qd, wd = -od / qd, xd = +ld.off || 0, yd = xd >= 0 ? 1 : -1, zd = 2.1213 * rd, Ad = 2 * rd, Bd = 3 * rd;
var Cd = [ld.a[0] + vd * xd, ld.a[1] + wd * xd], Dd = [ld.b[0] + vd * xd, ld.b[1] + wd * xd];
var Ed = md.corCotas ? ' style="stroke:' + md.corCotas + '"' : "", Fd = md.corCotas ? ' style="fill:' + md.corCotas + '"' : "";
function Gd(Od, Pd, Qd, Rd, Sd) { return '<line x1="' + ia(Od) + '" y1="' + ia(Pd) + '" x2="' + ia(Qd) + '" y2="' + ia(Rd) + '" stroke-width="' + Sd + '" ' + ka + Ed + "/>"; }
var Hd = Gd(ld.a[0] + vd * Ad * yd, ld.a[1] + wd * Ad * yd, Cd[0] + vd * Bd * yd, Cd[1] + wd * Bd * yd, nd.cota) +
Gd(ld.b[0] + vd * Ad * yd, ld.b[1] + wd * Ad * yd, Dd[0] + vd * Bd * yd, Dd[1] + wd * Bd * yd, nd.cota) +
(md.marcaCota === "obliquo" ? Gd(Cd[0] - td * Bd, Cd[1] - ud * Bd, Dd[0] + td * Bd, Dd[1] + ud * Bd, nd.cota) : Gd(Cd[0], Cd[1], Dd[0], Dd[1], nd.cota));
[[Cd, -1], [Dd, 1]].forEach(function (Od) {
var Pd = Od[0], Qd = Od[1];
if (md.marcaCota === "ponto") { Hd += '<circle cx="' + ia(Pd[0]) + '" cy="' + ia(Pd[1]) + '" r="' + ia(0.7 * rd) + '" class="d2-cota-pt"' + Fd + "/>"; return; }
if (md.marcaCota === "seta") {
var Rd = 2.6 * rd, Sd = 0.9 * rd, Td = td * Qd, Ud = ud * Qd;
var Vd = [Pd[0] - Td * Rd - Ud * Sd, Pd[1] - Ud * Rd + Td * Sd], Wd = [Pd[0] - Td * Rd + Ud * Sd, Pd[1] - Ud * Rd - Td * Sd];
Hd += '<path d="M' + ia(Pd[0]) + " " + ia(Pd[1]) + "L" + ia(Vd[0]) + " " + ia(Vd[1]) + "L" + ia(Wd[0]) + " " + ia(Wd[1]) + 'Z" class="d2-cota-pt"' + Fd + "/>"; return;
}
Hd += Gd(Pd[0] - (td + vd) * zd * 0.5, Pd[1] - (ud + wd) * zd * 0.5, Pd[0] + (td + vd) * zd * 0.5, Pd[1] + (ud + wd) * zd * 0.5, nd.marca);
});
var Id = Math.atan2(ud, td) * 180 / Math.PI; if (Id >= 89) Id -= 180; else if (Id < -91) Id += 180;
var Jd = Id * Math.PI / 180, Kd = Math.sin(Jd), Ld = -Math.cos(Jd);
var Md = (Cd[0] + Dd[0]) / 2 + Kd * 0.8 * rd, Nd = (Cd[1] + Dd[1]) / 2 + Ld * 0.8 * rd;
Hd += pa(Md, Nd, sd, ha(Z(ld.valor != null ? ld.valor : qd, md)), "d2-cota-tx", "middle", ia(Id), Fd);
return '<g class="d2-cota d2-cota-modelo"' + (ld.id != null ? ' data-cm="' + ha(String(ld.id)) + '"' : "") + ">" + Hd + "</g>";
}
function sa(ld, md, nd, od) {
od = od || {}; var pd = "";
function qd(sd) { return ' data-mm="' + sd + '" stroke-width="' + ia(sd * L) + '" ' + ka; }
function rd(sd) { return ' style="fill:' + (sd.f || "none") + ";stroke:" + (sd.c && sd.w ? sd.c : "none") + '"'; }
ld.forEach(function (sd) {
var td, ud;
if (sd.l) {
td = md(sd.l[0], sd.l[1]); ud = md(sd.l[2], sd.l[3]);
if (sd.reto) { var vd = (td[0] + ud[0]) / 2, wd = (td[1] + ud[1]) / 2, xd = Math.abs(sd.l[2] - sd.l[0]) * nd / 2; td = [vd - xd, wd]; ud = [vd + xd, wd]; }
pd += '<line x1="' + ia(td[0]) + '" y1="' + ia(td[1]) + '" x2="' + ia(ud[0]) + '" y2="' + ia(ud[1]) + '"' + qd(sd.w || 0.13) + (sd.tr ? oa(sd.tr, nd) : "") + ' class="' + (od.l || "d2-vs-l") + '" style="stroke:' + sd.c + '"/>'; }
else if (sd.p) pd += '<path d="M' + sd.p.map(function (yd) { td = md(yd[0], yd[1]); return ia(td[0]) + " " + ia(td[1]); }).join("L") + 'Z"' + (sd.c && sd.w ? qd(sd.w) : "") + ' class="' + (od.p || "d2-vs-p") + '"' + rd(sd) + "/>";
else if (sd.o) { td = md(sd.o[0], sd.o[1]); pd += '<circle cx="' + ia(td[0]) + '" cy="' + ia(td[1]) + '" r="' + ia(sd.o[2] * nd) + '"' + (sd.c && sd.w ? qd(sd.w) : "") + ' class="' + (od.o || "d2-vs-o") + '"' + rd(sd) + "/>"; }
else if (sd.t != null && sd.t !== "") {
td = md(sd.x, sd.y);
pd += pa(td[0], td[1] + (sd.meio ? sd.h * 0.358 : sd.acima ? -sd.h * 0.22 : sd.abaixo ? sd.h * 0.93 : 0) * nd, sd.h * nd, ha(sd.t), (od.t || "d2-vs-t") + (sd.b ? " d2-vs-b" : ""), sd.an || "start", 0, (sd.b ? ' font-weight="bold"' : "") + ' style="fill:' + sd.c + (sd.halo ? "" : ";stroke:none") + '"');
}
});
return pd;
}
function ta(ld, md, nd, od) {
var pd = Math.abs(ld[1] - md[1]) < 0.02, qd = pd ? 0 : 1; if (!pd && Math.abs(ld[0] - md[0]) > 0.02) return ld;
var rd = ld[qd] > md[qd] ? 1 : -1, sd = ld.slice(), td = null;
nd.forEach(function (ud) {
if (ud.eixo !== (pd ? "v" : "h") || ld[1 - qd] < ud.a || ld[1 - qd] > ud.b || (ud.linha - md[qd]) * rd <= 0) return;
if ((ld[qd] - ud.linha) * rd < -40 * od || (ld[qd] - ud.linha) * rd > 4 * od) return;
if (td == null || (ud.linha - td) * rd > 0) td = ud.linha;
});
if (td != null) sd[qd] = rd > 0 ? Math.max(ld[qd], td + 5 * od) : Math.min(ld[qd], td - 5 * od);
return sd;
}
function ua(ld, md, nd, od) {
var pd = md.escala / 1000, qd = 4 * pd, rd = ld.a, sd = ld.b;
if (md.grafico && od && od.length) { rd = ta(rd, sd, od, pd); sd = ta(sd, rd, od, pd); }
var td = sd[0] - rd[0], ud = sd[1] - rd[1], vd = Math.sqrt(td * td + ud * ud) || 1, wd = td / vd, xd = ud / vd;
var yd = (ld.olhar && ld.olhar[0]) || -xd, zd = (ld.olhar && ld.olhar[1]) || wd;
if (P) {
var Ad = R(), Bd = P.secao, Cd = '<line x1="' + ia(rd[0]) + '" y1="' + ia(rd[1]) + '" x2="' + ia(sd[0]) + '" y2="' + ia(sd[1]) + '" data-mm="' + Bd.pena + '" stroke-width="' + ia(Bd.pena * L) + '" ' + ka + oa(Bd.traco, pd) + ' class="d2-eixo" style="stroke:' + Bd.cor + '"/>';
[[rd, -1, "ini"], [sd, 1, "fim"]].forEach(function (Ed) { Cd += sa(Ad.secao(P, ld, Ed[2]), function (Fd, Gd) { return [Ed[0][0] + (wd * Ed[1] * Fd + yd * Gd) * pd, Ed[0][1] + (xd * Ed[1] * Fd + zd * Gd) * pd]; }, pd, { t: "d2-marca-tx", o: "d2-marca-circ", p: "d2-marca-seta", l: "d2-eixo" }); });
return '<g class="d2-marca" data-d2-corte="' + ha(ld.id) + '">' + Cd + "</g>";
}
var Dd = '<line x1="' + ia(rd[0]) + '" y1="' + ia(rd[1]) + '" x2="' + ia(sd[0]) + '" y2="' + ia(sd[1]) + '" stroke-width="' + nd.marca + '" ' + ka + oa([8, 1.5, 1, 1.5], pd) + ' class="d2-eixo"/>';
[rd, sd].forEach(function (Ed, Fd) {
var Gd = Ed[0] - (Fd ? -1 : 1) * wd * qd * 1.2, Hd = Ed[1] - (Fd ? -1 : 1) * xd * qd * 1.2;
var Id = [Gd + yd * qd * 1.9, Hd + zd * qd * 1.9], Jd = [Gd + wd * qd * 0.9, Hd + xd * qd * 0.9], Kd = [Gd - wd * qd * 0.9, Hd - xd * qd * 0.9];
Dd += '<path d="M' + ia(Jd[0]) + " " + ia(Jd[1]) + "L" + ia(Id[0]) + " " + ia(Id[1]) + "L" + ia(Kd[0]) + " " + ia(Kd[1]) + 'Z" class="d2-marca-seta"/>';
Dd += '<circle cx="' + ia(Gd) + '" cy="' + ia(Hd) + '" r="' + ia(qd) + '" stroke-width="' + nd.marca + '" ' + ka + ' class="d2-marca-circ"/>';
Dd += pa(Gd, Hd + X(md, 1.1, 3.2) * pd, W(md, 3.2) * pd, ha(ld.letra), "d2-marca-tx", "middle");
});
return '<g class="d2-marca" data-d2-corte="' + ha(ld.id) + '">' + Dd + "</g>";
}
function va(ld, md, nd) {
var od = md.escala / 1000, pd = 6 * od, qd = "#c00000", rd = "";
ld.forEach(function (sd) {
var td = sd.centro.x, ud = sd.centro.z, vd = sd.sentido.x, wd = sd.sentido.z;
var xd = td - vd * pd, yd = ud - wd * pd, zd = td + vd * pd, Ad = ud + wd * pd, Bd = 2.2 * od, Cd = 0.9 * od;
var Dd = zd - vd * Bd, Ed = Ad - wd * Bd;
rd += '<line x1="' + ia(xd) + '" y1="' + ia(yd) + '" x2="' + ia(Dd) + '" y2="' + ia(Ed) + '" stroke="' + qd + '" stroke-width="' + nd.marca + '" ' + ka + ' class="d2-caim-l"/>';
rd += '<path d="M' + ia(zd) + " " + ia(Ad) + "L" + ia(Dd - wd * Cd) + " " + ia(Ed + vd * Cd) + "L" + ia(Dd + wd * Cd) + " " + ia(Ed - vd * Cd) + 'Z" fill="' + qd + '" class="d2-caim-p"/>';
var Fd = ' fill="' + qd + '" font-family="Arial,Helvetica,sans-serif" font-weight="bold" stroke="#ffffff" stroke-width="' + ia(0.7 * od) + '" paint-order="stroke"';
rd += pa(td, Math.min(yd, Ad) - 1.6 * od, W(md, 2.6) * od, ha(sd.texto), "d2-caim-tx", "middle", 0, Fd);
if (sd.rotulo) rd += pa(td, Math.max(yd, Ad) + (md.letraMin ? 2 + md.letraMin * 0.716 : 3.4) * od, W(md, 2) * od, ha(sd.rotulo), "d2-caim-tx", "middle", 0, Fd);
});
return '<g class="d2-caimentos">' + rd + "</g>";
}
function wa(ld) { return { dx: ld && isFinite(ld.dx) ? +ld.dx : 0, dz: ld && isFinite(ld.dz) ? +ld.dz : 0 }; }
function xa(ld, md, nd, od, pd, qd, rd) {
var sd = nd - ld, td = od - md, ud = Math.sqrt(sd * sd + td * td);
if (ud < pd * 2.5) return "";
return '<line x1="' + ia(ld) + '" y1="' + ia(md) + '" x2="' + ia(nd - sd / ud * pd) + '" y2="' + ia(od - td / ud * pd) + '" stroke="#000000" stroke-width="' + qd.cota + '" ' + ka + ' class="d2-rotulo-chamada"/>';
}
function ya(ld) { return W(ld, 2.4) / 2.4; }
function za(ld, md, nd) { return Math.max(2.6, String(ld || "").length * 0.72 + 0.4) * md * (nd || 1); }
function Aa(ld, md, nd, od, pd) {
var qd = (ld.normal ? ld.normal.x : 0) * md, rd = (ld.normal ? ld.normal.z : 1) * md, sd = ya(pd), td = 2.6 * nd * sd, ud = W(pd, 2.2) * nd, vd = za(ld.marca, nd, sd), wd = (ld.esp || 0.15) / 2 + (pd && pd.letraMin ? 2.6 * sd + 1 : 3.6) * nd + Math.abs(qd) * (vd - td);
var xd = ld.centro.x + qd * wd - rd * md * (od || 0), yd = ld.centro.z + rd * wd + qd * md * (od || 0);
var zd = String(ld.texto || "").length, Ad = rd < -0.3 ? yd - td - 0.9 * nd : yd + td + ud + 0.4 * nd, Bd = xd + (Math.abs(rd) <= 0.3 ? qd * zd * 0.62 * ud / 2 : 0), Cd = zd * 0.56 * ud, Dd = 0.35 * nd;
var Ed = [[xd - vd - Dd, yd - td - Dd, xd + vd + Dd, yd + td + Dd]];
if (zd) Ed.push([Bd - Cd / 2 - Dd, Ad - 0.74 * ud - Dd, Bd + Cd / 2 + Dd, Ad + 0.04 * ud + Dd]);
return { cx: xd, cy: yd, tx: Bd, ty: Ad, caixas: Ed, lado: md };
}
function Ba(ld, md) {
var nd = ld[2] - ld[0], od = ld[3] - ld[1], pd = 0, qd = 1, rd = [-nd, nd, -od, od], sd = [ld[0] - md[0], md[2] - ld[0], ld[1] - md[1], md[3] - ld[1]], td, ud;
for (td = 0; td < 4; td++) {
if (Math.abs(rd[td]) < 1e-12) { if (sd[td] < 0) return false; continue; }
ud = sd[td] / rd[td]; if (rd[td] < 0) { if (ud > qd) return false; if (ud > pd) pd = ud; } else { if (ud < pd) return false; if (ud < qd) qd = ud; }
}
return true;
}
function Ca(ld) {
var md = [];
(ld || []).forEach(function (nd) {
if (!nd) return;
(nd.folhas || []).forEach(function (od) { for (var pd = 0; pd < od.length; pd++) { var qd = od[pd], rd = od[(pd + 1) % od.length]; md.push([qd[0], qd[1], rd[0], rd[1]]); } });
(nd.linhas || []).forEach(function (od) { md.push([od[0], od[1], od[2], od[3]]); });
(nd.arcos || []).forEach(function (od) {
if (!od || !od.c || !od.de || !od.ate || !(od.r > 0)) return;
var pd = Math.atan2(od.de[1] - od.c[1], od.de[0] - od.c[0]), qd = Math.atan2(od.ate[1] - od.c[1], od.ate[0] - od.c[0]) - pd, rd, sd = od.de, td;
while (qd > Math.PI) qd -= 2 * Math.PI; while (qd < -Math.PI) qd += 2 * Math.PI;
for (rd = 1; rd <= 10; rd++) { td = [od.c[0] + od.r * Math.cos(pd + qd * rd / 10), od.c[1] + od.r * Math.sin(pd + qd * rd / 10)]; md.push([sd[0], sd[1], td[0], td[1]]); sd = td; }
});
});
return md;
}
var Da = [[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 2], [1, -2], [-1, 2], [-1, -2]];
function Ea(ld) {
var md = {}, nd = [], od = [];
function pd(qd, rd) {
var sd = Math.floor(qd[0] / ld), td = Math.floor(qd[2] / ld), ud = Math.floor(qd[1] / ld), vd = Math.floor(qd[3] / ld), wd, xd;
if (!((td - sd + 1) * (vd - ud + 1) <= 100)) return false;
for (wd = sd; wd <= td; wd++) for (xd = ud; xd <= vd; xd++) if (rd(wd + ":" + xd)) return true;
return true;
}
return {
por: function (qd, rd) { nd.push(rd); if (!pd(qd, function (sd) { (md[sd] || (md[sd] = [])).push(rd); })) od.push(rd); },
algum: function (qd, rd) {
var sd = false; if (od.some(rd)) return true;
return pd(qd, function (td) { sd = sd || !!(md[td] && md[td].some(rd)); return sd; }) ? sd : nd.some(rd);
}
};
}
function Fa(ld) { return [Math.min(ld[0], ld[2]), Math.min(ld[1], ld[3]), Math.max(ld[0], ld[2]), Math.max(ld[1], ld[3])]; }
function Ga(ld, md, nd, od, pd) {
var qd = Math.max(1, 12 * nd), rd = Ea(qd), sd = Ea(qd), td = null;
Ca(md).forEach(function (wd) { rd.por(Fa(wd), wd); });
function ud(wd) {
if (!td) {
td = Ea(qd);
(od || []).forEach(function (xd) { var yd = xd.pts || [], zd, Ad, Bd, Cd; for (zd = 0; zd < yd.length; zd++) { Ad = yd[zd]; Bd = yd[(zd + 1) % yd.length]; if (zd + 1 < yd.length || xd.fechado) { Cd = [Ad[0], Ad[1], Bd[0], Bd[1]]; td.por(Fa(Cd), Cd); } } });
}
return !wd.caixas.some(function (xd) { return td.algum(xd, function (yd) { return Ba(yd, xd); }); });
}
function vd(wd) {
return !wd.caixas.some(function (xd) {
return rd.algum(xd, function (yd) { return Ba(yd, xd); }) || sd.algum(xd, function (yd) { return xd[0] < yd[2] && yd[0] < xd[2] && xd[1] < yd[3] && yd[1] < xd[3]; });
});
}
return ld.map(function (wd) {
var xd = Aa(wd, 1, nd, 0, pd), yd, zd, Ad = ya(pd);
if (!(wd.off && !wd.off.b) && !vd(xd)) {
yd = Aa(wd, -1, nd, 0, pd);
if (vd(yd)) xd = yd;
else for (zd = 0; zd < Da.length; zd++) { yd = Aa(wd, Da[zd][0], nd, Da[zd][1] * 4.5 * nd * Ad, pd); if (vd(yd) && ud(yd)) { xd = yd; break; } }
}
if (!wd.off) xd.caixas.forEach(function (Bd) { sd.por(Bd, Bd); });
return xd;
});
}
function Ha(ld, md) { return !!(ld.tipo === "planta" && ld.esquadrias && ld.esquadrias.length && md.marcaEsquadrias !== false); }
function Ia(ld, md, nd, od) {
var pd = md.escala / 1000, qd = ya(md), rd = 2.6 * pd * qd, sd = W(md, 2.2) * pd, td = "#000000", ud = "";
ld.forEach(function (vd, wd) {
var xd = od[wd], yd = wa(vd.off), zd = xd.cx + yd.dx, Ad = xd.cy + yd.dz, Bd = "";
if (yd.dx || yd.dz) Bd += xa(vd.centro.x, vd.centro.z, zd, Ad, rd, nd, pd);
var Cd = ' fill="' + td + '" font-family="Arial,Helvetica,sans-serif" stroke="#ffffff" stroke-width="' + ia(0.7 * pd) + '" paint-order="stroke"';
var Dd = za(vd.marca, pd, qd), Ed = ' fill="#ffffff" stroke="' + td + '" stroke-width="' + nd.marca + '" ' + ka + ' class="d2-esq-c"/>';
Bd += Dd > rd + 1e-9 ? '<rect x="' + ia(zd - Dd) + '" y="' + ia(Ad - rd) + '" width="' + ia(2 * Dd) + '" height="' + ia(2 * rd) + '" rx="' + ia(rd) + '"' + Ed : '<circle cx="' + ia(zd) + '" cy="' + ia(Ad) + '" r="' + ia(rd) + '"' + Ed;
Bd += pa(zd, Ad + X(md, 0.85, 2.4) * pd, W(md, 2.4) * pd, ha(vd.marca), "d2-esq-tx", "middle", 0, Cd + ' font-weight="bold"');
if (vd.texto) {
Bd += pa(xd.tx + yd.dx, xd.ty + yd.dz, sd, ha(vd.texto), "d2-esq-tx", "middle", 0, Cd);
}
ud += '<g class="d2-esq-g d2-rotulo' + (md.letraMin && vd.off ? " d2-parado" : "") + '" data-d2-rotulo="esq:' + ha(vd.id) + '"' + (md.letraMin ? ' data-d2-vao="' + ia(vd.centro.x) + " " + ia(vd.centro.z) + '"' : "") + ">" + Bd + "</g>";
});
return '<g class="d2-esquadrias">' + ud + "</g>";
}
function Ja(ld, md, nd, od) {
var pd = nd.escala / 1000, qd = 4 * pd, rd = "", sd = ld.a, td = ld.b, ud = [];
if (!sd) { sd = [ld.x, md.y1 + 4 * pd]; td = [ld.x, md.y0 - 4 * pd]; }
var vd = td[0] - sd[0], wd = td[1] - sd[1], xd = Math.sqrt(vd * vd + wd * wd) || 1, yd = vd / xd, zd = wd / xd;
if (P) {
var Ad = P.eixo, Bd = R(), Cd = [], Dd = Ad.r * pd;
if (ld.a) Cd = [[sd[0] - yd * Dd, sd[1] - zd * Dd], [td[0] + yd * Dd, td[1] + zd * Dd]]; else { sd = [ld.x, md.y1 + (Ad.onde === "alto" ? 4 : 24) * pd]; if (Ad.onde !== "baixo") Cd.push([td[0], td[1] - Dd]); if (Ad.onde !== "alto") Cd.push([sd[0], sd[1] + Dd]); }
rd = '<line x1="' + ia(sd[0]) + '" y1="' + ia(sd[1]) + '" x2="' + ia(td[0]) + '" y2="' + ia(td[1]) + '" data-mm="' + Ad.pena + '" stroke-width="' + ia(Ad.pena * L) + '" ' + ka + oa(Ad.traco, pd) + ' class="d2-eixo"/>';
Cd.forEach(function (Ed) { rd += sa(Bd.eixo(P, ld.nome, 0, 0), function (Fd, Gd) { return [Ed[0] + Fd * pd, Ed[1] + Gd * pd]; }, pd, { t: "d2-marca-tx", o: "d2-marca-circ", p: "d2-vs-p" }); });
return '<g class="d2-eixo-g" data-d2-eixo="' + ha(ld.id || ld.nome) + '">' + rd + "</g>";
}
rd += '<line x1="' + ia(sd[0]) + '" y1="' + ia(sd[1]) + '" x2="' + ia(td[0]) + '" y2="' + ia(td[1]) + '" stroke-width="' + od.marca + '" ' + ka + oa([12.7, 3.175, 3.175, 3.175], pd) + ' class="d2-eixo"/>';
if (ld.a) ud = [[sd[0] - yd * qd, sd[1] - zd * qd], [td[0] + yd * qd, td[1] + zd * qd]]; else ud = [[td[0], td[1] - qd]];
ud.forEach(function (Ed) {
rd += '<circle cx="' + ia(Ed[0]) + '" cy="' + ia(Ed[1]) + '" r="' + ia(qd) + '" stroke-width="' + od.marca + '" ' + ka + ' class="d2-marca-circ"/>';
rd += pa(Ed[0], Ed[1] + X(nd, 1.1, 3.2) * pd, W(nd, 3.2) * pd, ha(ld.nome), "d2-marca-tx", "middle");
});
return '<g class="d2-eixo-g" data-d2-eixo="' + ha(ld.id || ld.nome) + '">' + rd + "</g>";
}
function Ka(ld) { return String(ld.nome == null ? "" : ld.nome) + "|" + ia(ld.cota != null ? +ld.cota : -ld.y); }
function La(ld, md) {
var nd = {}, od = [], pd = {};
((md && md.niveisOcultos) || []).forEach(function (qd) { pd[qd] = 1; });
(ld.niveis || []).forEach(function (qd) {
if (!qd || !isFinite(+qd.y)) return;
var rd = Ka(qd); if (nd[rd]) return; nd[rd] = 1;
od.push({ chave: rd, nome: qd.nome, y: +qd.y, cota: qd.cota != null ? +qd.cota : -qd.y, oculto: !!pd[rd] });
});
return od.sort(function (qd, rd) { return qd.y - rd.y; });
}
function Ma(ld, md, nd) {
var od = W(nd, 2.5) * md, pd = od * 1.3, qd = ld.map(function (vd) { return vd.y - 1.6 * md; }), rd = [], sd = [];
for (var td = 0; td < ld.length; td++) rd[td] = td ? Math.max(qd[td], rd[td - 1] + pd) : qd[td];
for (var ud = 0; ud < ld.length; ud++) sd[ud] = Math.abs(rd[ud] - qd[ud]) > 1e-9 || (ud > 0 && qd[ud] - qd[ud - 1] < pd) || (ud < ld.length - 1 && qd[ud + 1] - qd[ud] < pd);
return ld.map(function (vd, wd) { return { by: rd[wd], desloc: sd[wd] }; });
}
function Na(ld, md, nd, od, pd) {
var qd = nd.escala / 1000, rd = md.x1 + 22 * qd, sd = "", td = W(nd, 2.5) * qd, ud = pd || { by: ld.y - 1.6 * qd, desloc: false };
sd += '<line x1="' + ia(md.x0 - 3 * qd) + '" y1="' + ia(ld.y) + '" x2="' + ia(rd + 12 * qd) + '" y2="' + ia(ld.y) + '" stroke-width="' + od.cota + '" ' + ka + oa([20, 5, 10, 5], qd) + ' class="d2-nivel-l"/>';
var vd = 1.8 * qd, wd = ha(ld.nome) + " " + ha(_(ld.cota != null ? ld.cota : -ld.y));
function xd(zd, Ad) { return '<path d="M' + ia(zd) + " " + ia(Ad) + "L" + ia(zd - vd) + " " + ia(Ad - vd * 1.4) + "L" + ia(zd + vd) + " " + ia(Ad - vd * 1.4) + 'Z" class="d2-nivel-tri"/>'; }
if (ud.desloc) {
var yd = rd + 14 * qd + vd;
sd += '<line x1="' + ia(rd + 12 * qd) + '" y1="' + ia(ld.y) + '" x2="' + ia(rd + 14 * qd) + '" y2="' + ia(ud.by - vd * 0.7) + '" stroke-width="' + od.cota + '" ' + ka + ' class="d2-nivel-l"/>';
sd += xd(yd, ud.by) + pa(yd + vd + 0.8 * qd, ud.by, td, wd, "d2-nivel-tx");
} else sd += xd(rd, ld.y) + pa(rd + 2.6 * qd, ud.by, td, wd, "d2-nivel-tx");
return '<g class="d2-nivel" data-d2-nivel="' + ha(ld.chave || Ka(ld)) + '">' + sd + "</g>";
}
function Oa(ld, md) {
var nd = ld.map(function (sd) { return { c: sd, n: 1 }; }), od, pd, qd;
for (od = 1; od < nd.length;) {
pd = nd[od - 1]; qd = nd[od];
if (qd.c - pd.c < md * (pd.n + qd.n) / 2 - 1e-9) { nd.splice(od - 1, 2, { c: (pd.c * pd.n + qd.c * qd.n) / (pd.n + qd.n), n: pd.n + qd.n }); od = Math.max(1, od - 1); } else od++;
}
var rd = []; nd.forEach(function (sd) { for (var td = 0; td < sd.n; td++) rd.push(sd.c + (td - (sd.n - 1) / 2) * md); }); return rd;
}
function Pa(ld, md) { return La(ld, md).filter(function (nd) { return !nd.oculto; }).map(function (nd) { return { n: nd, p: { nome: nd.nome, cota: _(nd.cota) } }; }); }
function Qa(ld, md) { var nd = R(), od = 0; if (md.niveis && !ld.detalhe) Pa(ld, md).forEach(function (pd) { od = Math.max(od, nd.nivel(P, pd.p, "dir").larg); }); return od; }
function Ra(ld, md, nd) {
var od = md.escala / 1000, pd = R(), qd = P.nivel, rd = Pa(ld, md), sd = rd.map(function () { return ""; }), td; if (!rd.length) return "";
td = pd.nivel(P, rd[0].p, "dir");
var ud = Oa(rd.map(function (xd) { return xd.n.y; }), (td.alto + td.baixo + 0.7) * od), vd = qd.lados === 2 ? ["esq", "dir"] : ["dir"], wd = ' data-mm="' + qd.pena + '" stroke-width="' + ia(qd.pena * L) + '" ' + ka;
rd.forEach(function (xd, yd) {
sd[yd] += '<line x1="' + ia(nd.esq) + '" y1="' + ia(xd.n.y) + '" x2="' + ia(nd.dir) + '" y2="' + ia(xd.n.y) + '"' + wd + oa(qd.traco, od) + ' class="d2-nivel-l"/>';
vd.forEach(function (zd) {
var Ad = zd === "esq" ? -1 : 1, Bd = nd[zd], Cd = Bd + Ad * 4 * od;
sd[yd] += '<line x1="' + ia(Bd) + '" y1="' + ia(xd.n.y) + '" x2="' + ia(Cd) + '" y2="' + ia(ud[yd]) + '"' + wd + ' class="d2-nivel-l"/>' +
sa(pd.nivel(P, xd.p, zd).pecas, function (Dd, Ed) { return [Cd + Dd * od, ud[yd] + Ed * od]; }, od, { t: "d2-nivel-tx", p: "d2-nivel-tri", o: "d2-nivel-tri", l: "d2-nivel-l" });
});
sd[yd] = '<g class="d2-nivel" data-d2-nivel="' + ha(xd.n.chave) + '">' + sd[yd] + "</g>";
});
return sd.join("");
}
function Sa(ld, md, nd) {
var od = nd.escala / 1000, pd = R(), qd = P.secao, rd = md.y0 - 9 * od, sd = md.y1 + 3 * od;
return ld.map(function (td) {
var ud = '<line x1="' + ia(td.x) + '" y1="' + ia(rd) + '" x2="' + ia(td.x) + '" y2="' + ia(sd) + '" data-mm="' + ia(qd.pena * 0.7) + '" stroke-width="' + ia(qd.pena * 0.7 * L) + '" ' + ka + oa(qd.traco, od) + ' class="d2-eixo" style="stroke:' + qd.cor + '"/>';
[[rd, -1, "ini"], [sd, 1, "fim"]].forEach(function (vd) { ud += sa(pd.secao(P, td, vd[2]), function (wd, xd) { return [td.x + td.olha * xd * od, vd[0] + vd[1] * wd * od]; }, od, { t: "d2-marca-tx", o: "d2-marca-circ", p: "d2-marca-seta", l: "d2-eixo" }); });
return '<g class="d2-marca" data-d2-corte="' + ha(td.id) + '">' + ud + "</g>";
}).join("");
}
function Ta(ld, md) {
var nd = md.escala / 1000, od = R();
return '<g class="d2-ambientes">' + ld.map(function (pd) {
var qd = od.pisoNoCorte(P, pd.nome, _(pd.cota)), rd = 0; qd.forEach(function (sd) { if (sd.t) rd = Math.max(rd, od.largura(P, sd.t, sd.h)); });
if (rd * nd > pd.x1 - pd.x0 - 0.1) return "";
return sa(qd, function (sd, td) { return [(pd.x0 + pd.x1) / 2 + sd * nd, pd.y + td * nd]; }, nd, { t: "d2-amb-tx" });
}).join("") + "</g>";
}
function Ua(ld, md, nd, od) {
var pd = nd.escala / 1000, qd = La(ld, nd).filter(function (td) { return !td.oculto; }), rd = Ma(qd, pd, nd), sd = "";
qd.forEach(function (td, ud) { sd += Na(td, md, nd, od, rd[ud]); });
return sd;
}
function Va(ld, md, nd) {
var od = P, pd = Q, qd = S(md);
if (!qd) { P = null; Q = 1; try { return Wa(ld, md, nd); } finally { P = od; Q = pd; } }
var rd = R(), sd = {}, td; for (td in nd || {}) sd[td] = nd[td]; if (sd.p6) sd.p6 = rd.vestirP6(sd.p6, qd);
P = qd; Q = qd.letra.estreita || 1;
try { var ud = Wa(ld, md, sd); ud.svg = rd.vestirSvg(ud.svg, qd).replace(/^<svg /, '<svg data-d2-visual="' + qd.id + '" style="--d2-papel:' + qd.papel + ";--d2-tinta:" + qd.tinta + ";--d2-fraco:" + qd.tinta + ";--d2-meiotom:" + qd.meio + ";--d2-hach:" + qd.tinta + ";--d2-divisa:" + qd.tinta + ";--d2-acima:" + qd.meio + ";--d2-t-piso:" + qd.meio + '" '); return ud; }
finally { P = od; Q = pd; }
}
function Wa(ld, md, nd) {
var od = V(md), pd = b[od.pena], qd = od.escala / 1000, rd = O(od);
if (P) { var sd = ia(P.cota.pena * L); pd = { rotulo: pd.rotulo, corte: pd.corte, vista: M, cota: sd, marca: ia(Math.max(P.cota.pena * 1.6, 0.18) * L) }; ld = Jb(ld, od); }
if (rd.cota) {
od.corCotas = H; od.unidade = "cm"; od.casas = 0; od.textoCota = W(od, 1.8); od.marcaCota = "obliquo";
pd = { rotulo: pd.rotulo, corte: pd.corte, vista: pd.vista, cota: M, marca: M };
}
var td = ba(ld) || (ld.area && ld.area.x1 > ld.area.x0 && ld.area.y1 > ld.area.y0 ? { x0: ld.area.x0, y0: ld.area.y0, x1: ld.area.x1, y1: ld.area.y1 } : null) || { x0: 0, y0: 0, x1: 1, y1: 1 };
var ud = Ha(ld, od) ? Ga(ld.esquadrias, ld.portas, qd, ld.cortes, od) : [];
var vd = ga(ld, od, ud);
if (P && ld.tipo === "corte" && ld.chao && ld.chao.segs && ld.chao.segs.length) {
var wd = Math.max.apply(null, ld.chao.segs.map(function (We) { return Math.max(We[1], We[3]); })) + (/^(pontos|cheio)$/.test(P.chao.modelo) ? P.chao.prof + 1.5 : 0) * qd, xd = wd - td.y1;
if (xd > 0) { vd.forEach(function (We) { if (We.eixo === "h") { We.base += xd; We.linha += xd; } }); td.y1 = wd; }
}
var yd = 32 * qd;
if (ud.length) vd.forEach(function (We) { yd = Math.max(yd, Math.abs(We.linha - We.base) + 9 * qd); });
var zd = od.convencao === "reforma" ? E : (od.convencao === "construirDemolir" ? F : null);
var Ad = !!(zd && (zd.legenda === false || (nd && nd.semLegenda))), Bd = zd ? (zd.novo.hachura ? "url(#d2-hach-n)" : zd.novo.fill) : null;
var Cd = { x: td.x0 - yd, y: td.y0 - yd, w: Math.max((td.x1 - td.x0) + 2 * yd + (ld.tipo === "corte" && od.niveis && !ld.detalhe ? 88 * qd : 0), zd && !Ad ? 118 * qd : 0), h: (td.y1 - td.y0) + 2 * yd + (od.titulo ? 10 * qd : 0) + (zd && !Ad ? 22 * qd : 0) };
var Dd = null;
if (P && ld.tipo === "corte") {
var Ed = Qa(ld, od), Fd = td.x1 + 6 * qd, Gd = td.x0 - 6 * qd, Hd = td.y1; vd.forEach(function (We) { if (We.eixo === "v") { Fd = Math.max(Fd, We.linha + 6 * qd); Gd = Math.min(Gd, We.linha - 6 * qd); } else Hd = Math.max(Hd, We.linha + 4 * qd); });
Dd = { dir: Fd, esq: P.nivel.lados === 2 ? Gd : td.x0 - 3 * qd };
var Id = Ed ? Fd + (6 + Ed) * qd : Fd, Jd = Ed && P.nivel.lados === 2 ? Gd - (6 + Ed) * qd : td.x0 - 8 * qd, Kd = td.y0 - (P.secao.noCorte && ld.cortesCruzados && ld.cortesCruzados.length ? 22 : 12) * qd, Ld = Math.max(Hd + 4 * qd, td.y1 + (P.chao.modelo === "pontos" || P.chao.modelo === "cheio" ? P.chao.prof + 5 : 8) * qd) + (od.titulo ? 14 * qd : 0);
Cd = { x: Jd, y: Kd, w: Math.max(Id - Jd, zd && !Ad ? 118 * qd : 0), h: Ld - Kd + (zd && !Ad ? 22 * qd : 0) };
}
var Md = ld.cad || [], Nd = "", Od = "", Pd = null;
if (Md.length) {
var Qd = { x0: Cd.x, y0: Cd.y, x1: Cd.x + Cd.w, y1: Cd.y + Cd.h };
Md.forEach(function (We) {
if (We.norte && ld.tipo === "planta") { Pd = We.norte; return; }
var Xe = We.seg || [];
for (var Ye = 0; Ye + 3 < Xe.length; Ye += 4) {
Nd += "M" + ia(Xe[Ye]) + " " + ia(Xe[Ye + 1]) + "L" + ia(Xe[Ye + 2]) + " " + ia(Xe[Ye + 3]);
if (Xe[Ye] < Qd.x0) Qd.x0 = Xe[Ye]; if (Xe[Ye] > Qd.x1) Qd.x1 = Xe[Ye]; if (Xe[Ye + 2] < Qd.x0) Qd.x0 = Xe[Ye + 2]; if (Xe[Ye + 2] > Qd.x1) Qd.x1 = Xe[Ye + 2];
if (Xe[Ye + 1] < Qd.y0) Qd.y0 = Xe[Ye + 1]; if (Xe[Ye + 1] > Qd.y1) Qd.y1 = Xe[Ye + 1]; if (Xe[Ye + 3] < Qd.y0) Qd.y0 = Xe[Ye + 3]; if (Xe[Ye + 3] > Qd.y1) Qd.y1 = Xe[Ye + 3];
}
(We.tx || []).forEach(function (Ze) {
var _e = od.grafico && Ze[3], $e = W(od, 2.2) * qd; if (!_e) { Od += pa(Ze[0], Ze[1], $e, ha(Ze[2]), "d2-cad-tx"); return; }
if (_e.canto) { Od += pa(Ze[0] + _e.nx * 4 * qd, Ze[1] + _e.ny * 4 * qd + (_e.ny > 0 ? $e * 0.72 : 0), $e, ha(Ze[2]), "d2-cad-tx", _e.nx < 0 ? "end" : "start"); return; }
var af = Math.atan2(_e.uy, _e.ux) * 180 / Math.PI; if (af > 90.001) af -= 180; if (af <= -89.999) af += 180;
var bf = af * Math.PI / 180, cf = -Math.sin(bf), df = Math.cos(bf), ef = _e.nx * cf + _e.ny * df > 0 ? 1.2 * qd + $e * 0.72 : -1.2 * qd;
Od += pa(Ze[0] + cf * ef, Ze[1] + df * ef, $e, ha(Ze[2]), "d2-cad-tx", "middle", ia(af));
});
});
Cd = { x: Qd.x0, y: Qd.y0, w: Qd.x1 - Qd.x0, h: Qd.y1 - Qd.y0 };
}
var Rd = ld.eixos || [];
if (Rd.length) {
var Sd = { x0: Cd.x, y0: Cd.y, x1: Cd.x + Cd.w, y1: Cd.y + Cd.h }, Td = 9 * qd;
Rd.forEach(function (We) {
(We.a ? [We.a, We.b] : [[We.x, td.y0 - 4 * qd - 2 * Td]].concat(P && P.eixo.onde !== "alto" ? [[We.x, td.y1 + 34 * qd]] : [])).forEach(function (Xe) {
if (Xe[0] - Td < Sd.x0) Sd.x0 = Xe[0] - Td; if (Xe[0] + Td > Sd.x1) Sd.x1 = Xe[0] + Td;
if (Xe[1] - Td < Sd.y0) Sd.y0 = Xe[1] - Td; if (Xe[1] + Td > Sd.y1) Sd.y1 = Xe[1] + Td;
});
});
Cd = { x: Sd.x0, y: Sd.y0, w: Sd.x1 - Sd.x0, h: Sd.y1 - Sd.y0 };
}
var Ud = (ld.tipo === "planta" && ld.ambientes) ? ld.ambientes : null, Vd = Ud && Ud.legenda && (Ud.legenda.itens || []).length ? Ud.legenda : null, Wd = 0, Xd = td.y0;
var Yd = 6 * qd, Zd = td.x1 + 14 * qd + Yd, _d = td.y0 + 6 * qd + Yd;
if (Pd) {
Xd = _d + Yd + 9 * qd;
var $d = { x1: Math.max(Cd.x + Cd.w, Zd + Yd + 6 * qd), y1: Math.max(Cd.y + Cd.h, Xd) };
Cd = { x: Cd.x, y: Cd.y, w: $d.x1 - Cd.x, h: $d.y1 - Cd.y };
}
if (Vd) {
Wd = td.x1 + 14 * qd;
var ae = Math.max(String(Vd.titulo || "").length, Vd.itens.reduce(function (We, Xe) { return Math.max(We, String(Xe.rotulo || "").length + 6); }, 0));
var be = W(od, 2.6) * qd * 0.62 * ae + 4 * qd, ce = 9 * qd + Vd.itens.length * 6 * qd;
var de = { x0: Cd.x, y0: Cd.y, x1: Math.max(Cd.x + Cd.w, Wd + be), y1: Math.max(Cd.y + Cd.h, Xd + ce) };
Cd = { x: de.x0, y: de.y0, w: de.x1 - de.x0, h: de.y1 - de.y0 };
}
var ee = (ld.tipo === "planta" && !(nd && nd.semLegenda)) ? Kc(ld.acima) : [], fe = 0, ge = 0;
if (ee.length) {
fe = Vd ? Wd : td.x1 + 14 * qd; ge = Xd + (Vd ? 9 * qd + Vd.itens.length * 6 * qd + 6 * qd : 0);
var he = 10 * qd + W(od, 2.4) * qd * 0.62 * 27, ie = 9 * qd + ee.length * 6 * qd;
var je = { x0: Cd.x, y0: Cd.y, x1: Math.max(Cd.x + Cd.w, fe + he), y1: Math.max(Cd.y + Cd.h, ge + ie) };
Cd = { x: je.x0, y: je.y0, w: je.x1 - je.x0, h: je.y1 - je.y0 };
}
var ke = ld.anotP7 && a.BimAnotP7 ? a.BimAnotP7 : null, le = ke ? ke.caixa(ld.anotP7, od) : null;
if (le) { var me = Math.min(Cd.x, le.x0), ne = Math.min(Cd.y, le.y0); Cd = { x: me, y: ne, w: Math.max(Cd.x + Cd.w, le.x1) - me, h: Math.max(Cd.y + Cd.h, le.y1) - ne }; }
var oe = Dd ? Cd.y + Cd.h - 7 * qd : td.y1 + yd * 0.62 + 6 * qd;
if (od.titulo && nd && nd.titulo && le && ld.tipo === "corte" && le.y1 > oe - 5 * qd) { oe = le.y1 + 7 * qd; Cd = { x: Cd.x, y: Cd.y, w: Cd.w, h: Math.max(Cd.h, oe + 8 * qd - Cd.y) }; }
if (ld.marcasP6 && ld.marcasP6.length) Cd = tc(ld.marcasP6, Cd, qd);
var pe = (!zd && ld.tipo === "planta" && ld.blocos) ? Xa(ld.blocos, od, pd, ld.blocosX) : null;
var qe = !zd && ld.tipo === "planta" && ld.telas && ld.telas.length ? ld.telas : null, re = null;
if (qe && !(od.titulo && nd && nd.titulo)) { re = Cd.y + Cd.h + 3 * qd; Cd = { x: Cd.x, y: Cd.y, w: Math.max(Cd.w, td.x0 + (od.letraMin ? 8 + 27 * 0.72 * od.letraMin : 80) * qd - Cd.x), h: Cd.h + 5 * qd }; }
if (pe && pe.caixa) {
var se = pe.caixa, te = Math.min(Cd.x, se.x0 - 3 * qd), ue = Math.min(Cd.y, se.y0 - 3 * qd);
Cd = { x: te, y: ue, w: Math.max(Cd.x + Cd.w, se.x1 + 3 * qd) - te, h: Math.max(Cd.y + Cd.h, se.y1 + 3 * qd) - ue };
}
var ve = !zd && ld.tipo === "corte" && ld.alvMontagem && ld.alvMontagem.ok ? a.AlvCorte : null, we = ve ? ve.svg(ld.alvMontagem, { k: qd, px: L, ns: ka }) : null, xe = null;
if (we && !(nd && nd.semLegenda)) { xe = ve.legenda(ld.alvMontagem, { k: qd, px: L, ns: ka, x: td.x0, y: Cd.y + Cd.h + 1 * qd, w: td.x1 - td.x0 }); Cd = { x: Cd.x, y: Cd.y, w: Math.max(Cd.w, td.x0 + xe.w - Cd.x), h: Cd.h + xe.h + 3 * qd }; }
var ye = [];
var ze = nd && nd.p6 ? pc(ld, od, nd.p6, we ? we.frente : "") : null;
ye.push('<svg xmlns="http://www.w3.org/2000/svg" class="d2-svg" data-d2-tipo="' + ha(ld.tipo) + '" viewBox="' + ia(Cd.x) + " " + ia(Cd.y) + " " + ia(Cd.w) + " " + ia(Cd.h) + '" preserveAspectRatio="xMidYMid meet"' + (ze ? ' data-d2-p6="1"' : "") + ">");
ye.push("<defs>" +
'<pattern id="d2-hach" patternUnits="userSpaceOnUse" width="' + ia(1.6 * qd) + '" height="' + ia(1.6 * qd) + '" patternTransform="rotate(45)">' +
'<line x1="0" y1="0" x2="0" y2="' + ia(1.6 * qd) + '" stroke="#1a1a1a" stroke-width="' + ia(0.18 * qd) + '"/></pattern>' +
(rd.cam ? '<pattern id="d2-hach-ex" patternUnits="userSpaceOnUse" width="' + ia(1.6 * qd) + '" height="' + ia(1.6 * qd) + '" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="' + ia(1.6 * qd) + '" stroke="' + K + '" stroke-width="' + ia(0.25 * qd) + '"/></pattern>' : "") +
(zd && zd.pisoHachura ? '<pattern id="d2-hach-piso" patternUnits="userSpaceOnUse" width="' + ia(2 * qd) + '" height="' + ia(2 * qd) + '" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="' + ia(2 * qd) + '" stroke="' + zd.pisoHachura + '" stroke-width="' + ia(0.25 * qd) + '"/></pattern>' : "") +
(zd && zd.novo.hachura ? '<pattern id="d2-hach-n" patternUnits="userSpaceOnUse" width="' + ia(1.6 * qd) + '" height="' + ia(1.6 * qd) + '" patternTransform="rotate(45)"><rect width="' + ia(1.6 * qd) + '" height="' + ia(1.6 * qd) + '" fill="' + zd.novo.fill + '"/><line x1="0" y1="0" x2="0" y2="' + ia(1.6 * qd) + '" stroke="' + zd.novo.hachura + '" stroke-width="' + ia(0.22 * qd) + '"/></pattern>' : "") +
(od.preenchimento === "cruzada" || od.preenchimento === "concreto" || od.preenchimento === "tijolo" ? h(od.preenchimento, qd) : "") +
t(od, qd) +
(P && P.chao.modelo === "pontos" ? '<pattern id="d2-hach-vp" patternUnits="userSpaceOnUse" width="' + ia(1.3 * qd) + '" height="' + ia(1.3 * qd) + '"><circle cx="' + ia(0.33 * qd) + '" cy="' + ia(0.33 * qd) + '" r="' + ia(0.13 * qd) + '" fill="' + P.chao.cor + '"/><circle cx="' + ia(0.98 * qd) + '" cy="' + ia(0.98 * qd) + '" r="' + ia(0.13 * qd) + '" fill="' + P.chao.cor + '"/></pattern>' : "") +
(ze ? ze.defs : "") + "</defs>");
ye.push('<rect x="' + ia(Cd.x) + '" y="' + ia(Cd.y) + '" width="' + ia(Cd.w) + '" height="' + ia(Cd.h) + '" class="d2-papel"/>');
if (P) { if (ld.chao && ld.tipo === "corte") ye.push(Hb(ld.chao, od)); if (ld.fundoImg) ye.push(Ib(ld.fundoImg)); }
if (Nd) ye.push('<g class="d2-cad"><path d="' + Nd + '" class="d2-cad-l" stroke-width="' + ia(pd.vista * 0.8) + '" ' + ka + "/>" + Od + "</g>");
if (Ud) ye.push(wb(Ud));
if (Ud && Ud.paginacao) ye.push(Gb(Ud.paginacao, od, pd));
if (ld.tipo === "planta" && ld.subj) ye.push(mc(ld.subj));
if (ld.tipo === "planta" && ld.acima && ld.acima.length) ye.push(id(ld.acima, od, pd, ld.acimaRotulo, nd && nd.p6 ? nd.p6 : null, ed(ld.esquadrias, ud)));
if (ze) ye.push(ze.corpo); else {
var Ae = "", Be = !!(nd && nd.porCategoria);
if (Be) {
var Ce = {}, De = [];
(ld.linhas || []).forEach(function (We, Xe) { var Ye = (ld.linhasK && ld.linhasK[Xe]) || "_"; if (!(Ye in Ce)) { Ce[Ye] = ""; De.push(Ye); } Ce[Ye] += "M" + ia(We[0]) + " " + ia(We[1]) + "L" + ia(We[2]) + " " + ia(We[3]); });
De.forEach(function (We) { ye.push('<path d="' + Ce[We] + '" class="d2-vista" data-cat="' + ha(We) + '" stroke-width="' + pd.vista + '" ' + ka + "/>"); });
} else {
(ld.linhas || []).forEach(function (We) { Ae += "M" + ia(We[0]) + " " + ia(We[1]) + "L" + ia(We[2]) + " " + ia(We[3]); });
if (Ae) ye.push('<path d="' + Ae + '" class="d2-vista" stroke-width="' + pd.vista + '" ' + ka + "/>");
}
if (we && we.frente) ye.push(we.frente);
var Ee = v(od.preenchimento), Fe = !zd && !od.corteForcado && !rd.cam ? q(od, "alvenaria") : null; if (Fe) Ee = s(Fe);
var Ge = "", He = "", Ie = {}, Je = {}, Ke = "";
(ld.cortes || []).forEach(function (We) {
if (We.fase) { var Xe = Ie[We.fase] || (Ie[We.fase] = { f: "", a: "" }); if (We.fechado) { if (We.semContorno) Xe.s = (Xe.s || "") + ja(We.pts, true); else Xe.f += ja(We.pts, true); } else Xe.a += ja(We.pts, false); return; }
if (We.fechado && We.semContorno && !Be) { Ke += ja(We.pts, true); return; }
if (We.fechado) Ge += ja(We.pts, true, We.arcos); else He += ja(We.pts, false, We.arcos);
if (Be) { var Ye = We.k || "_"; var Ze = Je[Ye] || (Je[Ye] = { f: "", a: "" }); if (We.fechado && We.semContorno) Ze.s = (Ze.s || "") + ja(We.pts, true); else if (We.fechado) Ze.f += ja(We.pts, true, We.arcos); else Ze.a += ja(We.pts, false, We.arcos); }
});
var Le = zd ? ' style="stroke:' + zd.novo.cor + '"' : "";
if (Be) {
Object.keys(Je).forEach(function (We) {
var Xe = Je[We], Ye = ' data-cat="' + ha(We) + '"';
if (Xe.s) ye.push('<path d="' + Xe.s + '" fill="' + (zd ? Bd : Ee) + '" fill-rule="evenodd" class="d2-corte' + (zd ? " d2-corte-novo" : "") + '"' + Ye + ' stroke-opacity="0"' + Le + ' stroke-width="' + pd.corte + '" ' + ka + "/>");
if (Xe.f) ye.push('<path d="' + Xe.f + '" fill="' + (zd ? Bd : Ee) + '" fill-rule="evenodd" class="d2-corte' + (zd ? " d2-corte-novo" : "") + '"' + Ye + Le + ' stroke-width="' + pd.corte + '" ' + ka + "/>");
if (Xe.a) ye.push('<path d="' + Xe.a + '" fill="none" class="d2-corte' + (zd ? " d2-corte-novo" : "") + '"' + Ye + Le + ' stroke-width="' + pd.corte + '" ' + ka + "/>");
});
} else {
if (Ke) ye.push('<path d="' + Ke + '" fill="' + (zd ? Bd : Ee) + '" fill-rule="evenodd" class="d2-corte' + (zd ? " d2-corte-novo" : "") + '" stroke-opacity="0"' + Le + ' stroke-width="' + pd.corte + '" ' + ka + "/>");
if (Ge) ye.push('<path d="' + Ge + '" fill="' + (zd ? Bd : Ee) + '" fill-rule="evenodd" class="d2-corte' + (zd ? " d2-corte-novo" : "") + '"' + Le + ' stroke-width="' + pd.corte + '" ' + ka + "/>");
if (He) ye.push('<path d="' + He + '" fill="none" class="d2-corte' + (zd ? " d2-corte-novo" : "") + '"' + Le + ' stroke-width="' + pd.corte + '" ' + ka + "/>");
}
}
if (zd && ze) {
var Me = "", Ne = "", Oe = "";
Ie = {};
(ld.cortes || []).forEach(function (We) {
var Xe = nd.p6.estilos && We.k ? nd.p6.estilos[We.k] : null; if (Xe && (Xe.visivel === false || Xe.oculto)) return;
var Ye = T.test(String(We.t || We.ifc || "IFCWALL"));
var Ze = We.fechado && We.semContorno;
if (We.fase) { var _e = Ie[We.fase] || (Ie[We.fase] = { f: "", a: "" }); if (Ze) { if (Ye) _e.s = (_e.s || "") + ja(We.pts, true); } else if (We.fechado && Ye) _e.f += ja(We.pts, true, We.arcos); else _e.a += ja(We.pts, !!We.fechado, We.arcos); return; }
if (!Ye) return; if (Ze) Oe += ja(We.pts, true); else if (We.fechado) Me += ja(We.pts, true, We.arcos); else Ne += ja(We.pts, false, We.arcos); });
if (Oe) ye.push('<path d="' + Oe + '" fill="' + Bd + '" fill-rule="evenodd" class="d2-corte d2-corte-novo" stroke-opacity="0" style="stroke:' + zd.novo.cor + '" stroke-width="' + pd.corte + '" ' + ka + "/>");
if (Me) ye.push('<path d="' + Me + '" fill="' + Bd + '" fill-rule="evenodd" class="d2-corte d2-corte-novo" style="stroke:' + zd.novo.cor + '" stroke-width="' + pd.corte + '" ' + ka + "/>");
if (Ne) ye.push('<path d="' + Ne + '" fill="none" class="d2-corte d2-corte-novo" style="stroke:' + zd.novo.cor + '" stroke-width="' + pd.corte + '" ' + ka + "/>");
}
ye.push(pb(Ie, ld.linhasFase, pd, qd, zd));
if (zd && !Ad) ye.push(qb(zd, Cd, qd, pd, od));
if (ld.portas && ld.portas.length) ye.push(tb(ld.portas, od, pd, nd && nd.p6 ? nd.p6 : null));
if (!zd && ld.tipo === "planta" && ld.wf && ld.wf.length) ye.push((ld.wfFundo ? '<g opacity="0.32">' : "") + mb(ld.wf, od, pd, nd && nd.p6 && nd.p6.nivelDetalhe ? nd.p6.nivelDetalhe : "alto", nd && nd.p6 && nd.p6.penas) + (ld.wfFundo ? "</g>" : ""));
if (pe) ye.push(pe.svg);
if (qe) ye.push(Za(qe, pd) + (re != null ? Ya(td.x0, re, qd, pd, od) : ""));
if (we && we.corte) ye.push(we.corte);
if (xe) ye.push(xe.svg);
if (ze && ze.cima) ye.push('<g class="d2-p6 d2-p6-cima">' + ze.cima + "</g>");
if (!ze && ld.instImagens) ye.push(Pb(ld.instImagens, ld.instClip));
if (ld.inst) ye.push(Rb(ld.inst, qd, pd, od));
if (ld.eleRef && ld.eleRef.itens && ld.eleRef.itens.length) ye.push(Sb(ld.eleRef, qd, od));
if (ld.detalhe) ye.push(nc(ld.detalhe, qd, nd && nd.p6 ? nd.p6.penas : null));
if (ke) ye.push(ke.svg(ld.anotP7, od, pd, "fundo"));
if (ld.chao && ld.tipo === "corte") ye.push(Kb(ld.chao, od, pd));
if (ld.tipo === "corte" && od.niveis && !ld.detalhe) { var Pe = Dd ? Ra(ld, od, Dd) : Ua(ld, td, od, pd); if (Pe) ye.push(Pe); }
if (P && ld.tipo === "corte" && !ld.detalhe) { if (P.secao.noCorte && ld.cortesCruzados && ld.cortesCruzados.length) ye.push(Sa(ld.cortesCruzados, td, od)); if (P.ambiente.noCorte && ld.comodosCorte && ld.comodosCorte.length) ye.push(Ta(ld.comodosCorte, od)); }
if (ld.tipo === "planta" && od.marcasCorte) (ld.marcas || []).forEach(function (We) { ye.push(ua(We, od, pd, vd)); });
if (ld.tipo === "planta" && ld.caimentos && ld.caimentos.length && od.caimentoTelha !== false) ye.push(va(ld.caimentos, od, pd));
if (ud.length) ye.push(Ia(ld.esquadrias, od, pd, ud));
if (ld.marcasP6 && ld.marcasP6.length) ye.push(sc(ld.marcasP6, od, pd));
Rd.forEach(function (We) { ye.push(Ja(We, td, od, pd)); });
var Qe = false; try { Qe = !!(a.BimPrevia && typeof a.BimPrevia.hidro === "function" && !a.BimPrevia.hidro()); } catch (We) { Qe = false; }
var Re = Qe ? null : {};
var Se = new Array(vd.length);
vd.map(function (We, Xe) { return { c: We, i: Xe }; }).sort(function (We, Xe) { return Math.abs(Xe.c.b - Xe.c.a) - Math.abs(We.c.b - We.c.a) || We.i - Xe.i; })
.forEach(function (We) { Se[We.i] = qa(We.c, od, pd, Re); });
Se.forEach(function (We) { ye.push(We); });
if (ld.tipo === "planta" && od.cotas) (ld.cotasModelo || []).forEach(function (We) { ye.push(ra(We, od, pd)); });
yb = rd.etq ? ud.map(function (We, Xe) { return { L: We, texto: ld.esquadrias[Xe].texto }; }) : [];
if (Ud) ye.push(Cb(Ud, od, pd, ld, ud));
if (Ud && rd.etq && Ud.acab && Ud.acab.length) ye.push(Eb(Ud.acab, od, pd));
if (Pd) ye.push(Lb(Pd, Zd, _d, Yd, qd, pd, od));
if (Vd) ye.push(Nb(Vd, Wd, Xd, qd, pd, od));
if (ee.length) ye.push(Mb(ee, fe, ge, qd, pd, od));
if (ke) ye.push(ke.svg(ld.anotP7, od, pd, "frente"));
if (ld.tipo === "planta" && ld.anotacao) {
var Te = a.BimAnot || (typeof require === "function" ? (function () { try { return require("./bimanot.js"); } catch (We) { return null; } })() : null);
if (Te && Te.svgPlanta) ye.push(Te.svgPlanta(ld.anotacao, od, pd));
}
if (od.titulo && nd && nd.titulo && P) {
var Ue = R().titulo(P, nd.titulo, "ESC 1:" + od.escala, (td.x1 - td.x0) / qd);
ye.push('<g class="d2-titulo">' + sa(Ue.pecas, function (We, Xe) { return [td.x0 + We * qd, oe + Xe * qd]; }, qd, { t: "d2-tit-tx", l: "d2-tit-l" }) + (qe ? Ya(td.x0 + 20 * qd, oe + 4.6 * qd, qd, pd, od) : "") + "</g>");
} else if (od.titulo && nd && nd.titulo) {
var Ve = oe;
ye.push('<g class="d2-titulo">' + pa(td.x0, Ve, W(od, 3.4) * qd, ha(String(nd.titulo).toUpperCase()), "d2-tit-tx") +
'<line x1="' + ia(td.x0) + '" y1="' + ia(Ve + 1.2 * qd) + '" x2="' + ia(td.x0 + Math.max(40 * qd, (td.x1 - td.x0) * 0.4)) + '" y2="' + ia(Ve + 1.2 * qd) + '" stroke-width="' + pd.corte + '" ' + ka + ' class="d2-tit-l"/>' +
pa(td.x0, Ve + 4.6 * qd, W(od, 2.4) * qd, "ESC 1:" + od.escala, "d2-tit-esc") +
(qe ? Ya(td.x0 + 20 * qd, Ve + 4.6 * qd, qd, pd, od) : "") + "</g>");
}
ye.push("</svg>");
return { svg: ye.join(""), caixa: td, vb: Cd, cotas: vd, estilo: od };
}
function Xa(ld, md, nd, od) {
var pd = a.AlvPlanta;
if (!pd && typeof require === "function") { try { pd = require("./alvplanta.js"); } catch (td) {} }
if (!pd) return { svg: "", caixa: null };
var qd = md.escala / 1000, rd = od || {};
var sd = pd.svgCorpo(ld, rd.graute, { k: qd, fina: ia(nd.vista * 0.6), pena: nd.vista, ns: ka, cotas: rd.cotas, legenda: rd.legenda,
traco: function (td) { return oa(td, qd); } });
return { svg: '<g class="d2-bloco-planta">' + sd.svg + "</g>", caixa: sd.caixa };
}
function Ya(ld, md, nd, od, pd) {
return '<path class="d2-tela-leg" d="M' + ia(ld) + " " + ia(md - 1.7 * nd) + "h" + ia(6 * nd) + "v" + ia(1.6 * nd) + "h" + ia(-6 * nd) + 'z" fill="#B0127B" fill-opacity="0.45" stroke="#B0127B" stroke-width="' + od.vista + '" ' + ka + "/>" +
pa(ld + 7.5 * nd, md, W(pd, 2.4) * nd, "TELA DE AMARRAÇÃO NA JUNTA", "d2-tit-esc");
}
function Za(ld, md) {
return '<g class="d2-telas" style="pointer-events:none">' + ld.map(function (nd) {
return '<path class="d2-tela" data-tela="' + ha(nd.id) + '" d="M' + nd.pts.map(function (od) { return ia(od[0]) + " " + ia(od[1]); }).join("L") + 'Z" fill="#B0127B" fill-opacity="0.45" stroke="#B0127B" stroke-width="' + md.vista + '" ' + ka + "/>";
}).join("") + "</g>";
}
function _a(ld) {
function md(od) { return ia(od * ld); }
var nd = '#1a1a1a';
return '<defs>' +
'<pattern id="d2-wf-osb" patternUnits="userSpaceOnUse" width="' + md(2.6) + '" height="' + md(2.6) + '"><rect width="' + md(2.6) + '" height="' + md(2.6) + '" fill="#fff"/><path d="M' + md(0.2) + ' ' + md(0.6) + 'L' + md(1.4) + ' ' + md(0.2) + 'M' + md(1.5) + ' ' + md(1.9) + 'L' + md(2.5) + ' ' + md(1.1) + 'M' + md(0.3) + ' ' + md(2.4) + 'L' + md(1.0) + ' ' + md(1.6) + '" stroke="' + nd + '" stroke-width="' + md(0.16) + '" fill="none"/></pattern>' +
'<pattern id="d2-wf-la" patternUnits="userSpaceOnUse" width="' + md(3) + '" height="' + md(2.4) + '"><rect width="' + md(3) + '" height="' + md(2.4) + '" fill="#fff"/><path d="M0 ' + md(1.2) + 'Q' + md(0.75) + ' ' + md(0.1) + ' ' + md(1.5) + ' ' + md(1.2) + 'T' + md(3) + ' ' + md(1.2) + '" stroke="' + nd + '" stroke-width="' + md(0.14) + '" fill="none"/></pattern>' +
'<pattern id="d2-wf-gesso" patternUnits="userSpaceOnUse" width="' + md(1.4) + '" height="' + md(1.4) + '"><rect width="' + md(1.4) + '" height="' + md(1.4) + '" fill="#fff"/><circle cx="' + md(0.35) + '" cy="' + md(0.35) + '" r="' + md(0.13) + '" fill="' + nd + '"/><circle cx="' + md(1.05) + '" cy="' + md(1.05) + '" r="' + md(0.13) + '" fill="' + nd + '"/></pattern>' +
'<pattern id="d2-wf-cimenticia" patternUnits="userSpaceOnUse" width="' + md(1.1) + '" height="' + md(1.1) + '" patternTransform="rotate(45)"><rect width="' + md(1.1) + '" height="' + md(1.1) + '" fill="#fff"/><line x1="0" y1="0" x2="0" y2="' + md(1.1) + '" stroke="' + nd + '" stroke-width="' + md(0.16) + '"/></pattern>' +
'<pattern id="d2-wf-ripa" patternUnits="userSpaceOnUse" width="' + md(1.6) + '" height="' + md(1.6) + '"><rect width="' + md(1.6) + '" height="' + md(1.6) + '" fill="#fff"/><line x1="' + md(0.4) + '" y1="0" x2="' + md(0.4) + '" y2="' + md(1.6) + '" stroke="' + nd + '" stroke-width="' + md(0.14) + '"/></pattern>' +
'<pattern id="d2-wf-madeira" patternUnits="userSpaceOnUse" width="' + md(2.2) + '" height="' + md(2.2) + '" patternTransform="rotate(45)"><rect width="' + md(2.2) + '" height="' + md(2.2) + '" fill="#fff"/><line x1="0" y1="0" x2="0" y2="' + md(2.2) + '" stroke="' + nd + '" stroke-width="' + md(0.16) + '"/><line x1="0" y1="' + md(1.1) + '" x2="' + md(2.2) + '" y2="' + md(1.1) + '" stroke="' + nd + '" stroke-width="' + md(0.16) + '"/></pattern>' +
'<pattern id="d2-wf-alvenaria" patternUnits="userSpaceOnUse" width="' + md(1.5) + '" height="' + md(1.5) + '" patternTransform="rotate(45)"><rect width="' + md(1.5) + '" height="' + md(1.5) + '" fill="#fff"/><line x1="0" y1="0" x2="0" y2="' + md(1.5) + '" stroke="' + nd + '" stroke-width="' + md(0.14) + '"/></pattern>' +
'<pattern id="d2-wf-bloco" patternUnits="userSpaceOnUse" width="' + md(2) + '" height="' + md(2) + '" patternTransform="rotate(45)"><rect width="' + md(2) + '" height="' + md(2) + '" fill="#fff"/><line x1="0" y1="0" x2="0" y2="' + md(2) + '" stroke="' + nd + '" stroke-width="' + md(0.14) + '"/><circle cx="' + md(1) + '" cy="' + md(1) + '" r="' + md(0.12) + '" fill="' + nd + '"/></pattern>' +
'<pattern id="d2-wf-concreto" patternUnits="userSpaceOnUse" width="' + md(3) + '" height="' + md(3) + '"><rect width="' + md(3) + '" height="' + md(3) + '" fill="#fff"/><circle cx="' + md(0.5) + '" cy="' + md(0.7) + '" r="' + md(0.12) + '" fill="' + nd + '"/><circle cx="' + md(2.2) + '" cy="' + md(2.4) + '" r="' + md(0.1) + '" fill="' + nd + '"/><path d="M' + md(1.6) + ' ' + md(0.4) + 'L' + md(2.3) + ' ' + md(1.1) + 'L' + md(1.4) + ' ' + md(1.2) + 'Z M' + md(0.4) + ' ' + md(1.9) + 'L' + md(1.0) + ' ' + md(2.6) + 'L' + md(0.2) + ' ' + md(2.7) + 'Z" stroke="' + nd + '" stroke-width="' + md(0.1) + '" fill="none"/></pattern>' +
'<pattern id="d2-wf-argamassa" patternUnits="userSpaceOnUse" width="' + md(0.8) + '" height="' + md(0.8) + '"><rect width="' + md(0.8) + '" height="' + md(0.8) + '" fill="#fff"/><circle cx="' + md(0.2) + '" cy="' + md(0.2) + '" r="' + md(0.07) + '" fill="' + nd + '"/><circle cx="' + md(0.6) + '" cy="' + md(0.6) + '" r="' + md(0.07) + '" fill="' + nd + '"/></pattern>' +
'<pattern id="d2-wf-eps" patternUnits="userSpaceOnUse" width="' + md(2.4) + '" height="' + md(2.4) + '"><rect width="' + md(2.4) + '" height="' + md(2.4) + '" fill="#fff"/><circle cx="' + md(0.6) + '" cy="' + md(0.6) + '" r="' + md(0.1) + '" fill="' + nd + '"/><circle cx="' + md(1.8) + '" cy="' + md(1.8) + '" r="' + md(0.1) + '" fill="' + nd + '"/></pattern>' +
'<pattern id="d2-wf-celular" patternUnits="userSpaceOnUse" width="' + md(2) + '" height="' + md(2) + '"><rect width="' + md(2) + '" height="' + md(2) + '" fill="#fff"/><circle cx="' + md(0.6) + '" cy="' + md(0.6) + '" r="' + md(0.35) + '" stroke="' + nd + '" stroke-width="' + md(0.1) + '" fill="none"/><circle cx="' + md(1.5) + '" cy="' + md(1.4) + '" r="' + md(0.25) + '" stroke="' + nd + '" stroke-width="' + md(0.1) + '" fill="none"/></pattern>' +
'</defs>';
}
function $a(ld) {
var md = 1e-3, nd = 4e-4, od = 2e-4, pd = {}, qd = [], rd = { ext: [], int: [] };
(ld || []).forEach(function (Ad) {
var Bd = Ad.pts || [], Cd = Bd.length, Dd, Ed = 0; if (Cd > 1 && Math.abs(Bd[0][0] - Bd[Cd - 1][0]) < 1e-9 && Math.abs(Bd[0][1] - Bd[Cd - 1][1]) < 1e-9) Cd--; if (Cd < 3) return;
var Fd = [Infinity, Infinity, -Infinity, -Infinity];
for (Dd = 0; Dd < Cd; Dd++) { var Gd = Bd[Dd], Hd = Bd[(Dd + 1) % Cd]; Ed += Gd[0] * Hd[1] - Hd[0] * Gd[1]; Fd[0] = Math.min(Fd[0], Gd[0]); Fd[1] = Math.min(Fd[1], Gd[1]); Fd[2] = Math.max(Fd[2], Gd[0]); Fd[3] = Math.max(Fd[3], Gd[1]); }
if (!(Math.abs(Ed) > 1e-9)) return; qd.push({ P: Bd, n: Cd, bx: Fd, g: Ad.g, A: Ed, it: Ad });
});
var sd = {}; qd.forEach(function (Ad) { if (Ad.g != null) (sd[Ad.g] = sd[Ad.g] || []).push(Ad); });
qd.forEach(function (Ad) {
var Bd = Ad.P, Cd = Ad.n, Dd = Ad.A, Ed = Ad.it, Fd, Gd = false, Hd = Ad.g != null ? sd[Ad.g] : null; if (Ed.soCorpo) return;
if (Hd && Hd.length > 1) {
var Id = Bd[1][0] - Bd[0][0], Jd = Bd[1][1] - Bd[0][1], Kd = Math.sqrt(Id * Id + Jd * Jd) || 1, Ld = Dd > 0 ? 1e-3 : -1e-3, Md = (Bd[0][0] + Bd[1][0]) / 2 - Jd / Kd * Ld, Nd = (Bd[0][1] + Bd[1][1]) / 2 + Id / Kd * Ld;
Hd.forEach(function (Zd) { if (Zd !== Ad && wd(Zd, Md, Nd)) Gd = !Gd; });
}
if (Gd) Dd = -Dd;
for (Fd = 0; Fd < Cd; Fd++) {
var Od = Bd[Fd], Pd = Bd[(Fd + 1) % Cd], Qd = Pd[0] - Od[0], Rd = Pd[1] - Od[1], Sd = Math.sqrt(Qd * Qd + Rd * Rd), Td = Dd > 0 ? 1 : -1; if (!(Sd > od)) continue;
Qd /= Sd; Rd /= Sd; if (Qd < -1e-6 || (Math.abs(Qd) <= 1e-6 && Rd < 0)) { Qd = -Qd; Rd = -Rd; Td = -Td; }
var Ud = Math.atan2(Rd, Qd), Vd = Math.round(Math.PI / 2 / md), Wd;
if (Ud < -Math.PI / 2 + md / 2) { Qd = -Qd; Rd = -Rd; Td = -Td; Wd = Vd; } else Wd = Ud > Math.PI / 2 - md / 2 ? Vd : Math.round(Ud / md);
var Xd = Od[0] * Qd + Od[1] * Rd, Yd = Pd[0] * Qd + Pd[1] * Rd;
(pd[Wd] = pd[Wd] || []).push({ o: Qd * Od[1] - Rd * Od[0], t0: Math.min(Xd, Yd), t1: Math.max(Xd, Yd), s: Td, dx: Qd, dy: Rd, h: String(Ed.camada || "") + "|" + String(Ed.hach || "") });
}
});
var td = 2, ud = {};
qd.forEach(function (Ad, Bd) { for (var Cd = Math.floor((Ad.bx[0] - 1e-3) / td); Cd <= Math.floor((Ad.bx[2] + 1e-3) / td); Cd++) for (var Dd = Math.floor((Ad.bx[1] - 1e-3) / td); Dd <= Math.floor((Ad.bx[3] + 1e-3) / td); Dd++) (ud[Cd + "," + Dd] = ud[Cd + "," + Dd] || []).push(Bd); });
function vd(Ad, Bd, Cd, Dd) {
var Ed = Math.floor(Ad / td), Fd = Math.floor(Cd / td), Gd = Math.floor(Bd / td), Hd = Math.floor(Dd / td); if (Ed === Fd && Gd === Hd) return ud[Ed + "," + Gd] || [];
var Id = {}, Jd = []; for (var Kd = Ed; Kd <= Fd; Kd++) for (var Ld = Gd; Ld <= Hd; Ld++) (ud[Kd + "," + Ld] || []).forEach(function (Md) { if (!Id[Md]) { Id[Md] = 1; Jd.push(Md); } }); return Jd;
}
function wd(Ad, Bd, Cd) {
var Dd = Ad.bx, Ed = false; if (Bd < Dd[0] || Bd > Dd[2] || Cd < Dd[1] || Cd > Dd[3]) return false;
for (var Fd = 0, Gd = Ad.n - 1; Fd < Ad.n; Gd = Fd++) { var Hd = Ad.P[Fd], Id = Ad.P[Gd]; if ((Hd[1] > Cd) !== (Id[1] > Cd) && Bd < (Id[0] - Hd[0]) * (Cd - Hd[1]) / (Id[1] - Hd[1]) + Hd[0]) Ed = !Ed; }
return Ed;
}
function xd(Ad, Bd) {
var Cd = vd(Ad, Bd, Ad, Bd), Dd = null, Ed, Fd;
for (Ed = 0; Ed < Cd.length; Ed++) {
Fd = qd[Cd[Ed]]; if (!wd(Fd, Ad, Bd)) continue; if (Fd.g == null) return true;
Dd = Dd || {}; Dd[Fd.g] = !Dd[Fd.g];
}
if (Dd) for (Ed in Dd) if (Dd[Ed]) return true;
return false;
}
function yd(Ad, Bd, Cd) {
var Dd = Ad.g, Ed = function (Ld) { return -Dd.dy * Ad.o + Dd.dx * Ld; }, Fd = function (Ld) { return Dd.dx * Ad.o + Dd.dy * Ld; }, Gd = Math.min(Ed(Bd), Ed(Cd)) - 1e-3, Hd = Math.max(Ed(Bd), Ed(Cd)) + 1e-3, Id = Math.min(Fd(Bd), Fd(Cd)) - 1e-3, Jd = Math.max(Fd(Bd), Fd(Cd)) + 1e-3, Kd = [];
vd(Gd, Id, Hd, Jd).forEach(function (Ld) {
var Md = qd[Ld]; if (Md.bx[0] > Hd || Md.bx[2] < Gd || Md.bx[1] > Jd || Md.bx[3] < Id) return;
for (var Nd = 0; Nd < Md.n; Nd++) {
var Od = Md.P[Nd], Pd = Md.P[(Nd + 1) % Md.n], Qd = Dd.dx * Od[1] - Dd.dy * Od[0] - Ad.o, Rd = Dd.dx * Pd[1] - Dd.dy * Pd[0] - Ad.o; if (!(Qd > 6e-4 && Rd < -6e-4) && !(Qd < -6e-4 && Rd > 6e-4)) continue;
var Sd = Qd / (Qd - Rd), Td = (Od[0] + (Pd[0] - Od[0]) * Sd) * Dd.dx + (Od[1] + (Pd[1] - Od[1]) * Sd) * Dd.dy; if (Td > Bd + od && Td < Cd - od) Kd.push(Td);
}
});
return Kd;
}
function zd(Ad, Bd, Cd, Dd) { var Ed = Bd.g, Fd = -Ed.dy * Bd.o, Gd = Ed.dx * Bd.o; Ad.push([Fd + Ed.dx * Cd, Gd + Ed.dy * Cd, Fd + Ed.dx * Dd, Gd + Ed.dy * Dd]); }
Object.keys(pd).forEach(function (Ad) {
var Bd = pd[Ad].sort(function (Ud, Vd) { return Ud.o - Vd.o; }), Cd = 0;
while (Cd < Bd.length) {
var Dd = Cd + 1; while (Dd < Bd.length && Bd[Dd].o - Bd[Dd - 1].o <= nd) Dd++;
var Ed = Bd.slice(Cd, Dd), Fd = [], Gd = 0; Cd = Dd; Ed.forEach(function (Ud) { Fd.push(Ud.t0, Ud.t1); Gd += Ud.o; }); Gd /= Ed.length; Fd.sort(function (Ud, Vd) { return Ud - Vd; });
var Hd = null, Id = { g: Ed[0], o: Gd }, Jd = [];
for (var Kd = 0; Kd + 1 < Fd.length; Kd++) if (Fd[Kd + 1] - Fd[Kd] > od) Jd = Jd.concat(yd(Id, Fd[Kd], Fd[Kd + 1]));
if (Jd.length) Fd = Fd.concat(Jd).sort(function (Ud, Vd) { return Ud - Vd; });
for (Kd = 0; Kd + 1 < Fd.length; Kd++) {
var Ld = Fd[Kd], Md = Fd[Kd + 1]; if (Md - Ld < od) continue;
var Nd = (Ld + Md) / 2, Od = null, Pd = null; Ed.forEach(function (Ud) { if (Ud.t0 <= Nd && Ud.t1 >= Nd) { if (Ud.s > 0) Od = Ud; else Pd = Ud; } });
var Qd = Od && Pd ? (Od.h === Pd.h ? null : "int") : (Od || Pd ? "ext" : null);
if (Qd === "ext") { var Rd = -Id.g.dy * Gd + Id.g.dx * Nd, Sd = Id.g.dx * Gd + Id.g.dy * Nd, Td = Od ? -6e-4 : 6e-4; if (xd(Rd - Id.g.dy * Td, Sd + Id.g.dx * Td)) Qd = null; }
if (Hd && Hd.tipo === Qd && Ld - Hd.t1 < od) { Hd.t1 = Md; continue; }
if (Hd) zd(rd[Hd.tipo], Id, Hd.t0, Hd.t1); Hd = Qd ? { tipo: Qd, t0: Ld, t1: Md } : null;
}
if (Hd) zd(rd[Hd.tipo], Id, Hd.t0, Hd.t1);
}
});
return rd;
}
var ab = 0.045, bb = 6000;
function cb(ld, md, nd) {
if (!ld || !ld.length || ld.length > bb) return null;
function od(td) {
var ud = 1e-6; function vd(wd, xd) { return Math.abs(td[wd] - xd) < ud && Math.abs(td[wd + 2] - xd) < ud; }
return vd(0, md.x0) || vd(0, md.x1) || vd(1, md.y0) || vd(1, md.y1);
}
var pd = "", qd = ld.map(function (td) {
var ud = td.pts || [], vd = ud.length, wd = 0, xd = 0, yd, zd, Ad; for (yd = 0; yd < vd; yd++) { zd = ud[yd]; Ad = ud[(yd + 1) % vd]; wd += zd[0] * Ad[1] - Ad[0] * zd[1]; xd += Math.sqrt((Ad[0] - zd[0]) * (Ad[0] - zd[0]) + (Ad[1] - zd[1]) * (Ad[1] - zd[1])); }
if (td.arcos) pd += ja(ud, true, td.arcos);
return { pts: ud, camada: xd > 0 && Math.abs(wd) / xd <= ab ? "revest" : "corpo", hach: "", g: td.u != null ? String(td.u) : null, soCorpo: !!td.arcos };
}), rd = $a(qd);
if (nd) rd.ext = eb(rd.ext);
if (md) { rd.ext = rd.ext.filter(function (td) { return !od(td); }); rd.int = rd.int.filter(function (td) { return !od(td); }); }
function sd(td) { return td.map(function (ud) { return "M" + ia(ud[0]) + " " + ia(ud[1]) + "L" + ia(ud[2]) + " " + ia(ud[3]); }).join(""); }
return { ext: sd(rd.ext) + pd, int: sd(rd.int), segs: rd };
}
var db = 0.004;
function eb(ld) {
var md = {}, nd = [];
ld.forEach(function (od) {
var pd = od[2] - od[0], qd = od[3] - od[1], rd = Math.sqrt(pd * pd + qd * qd); if (rd <= db) return; pd /= rd; qd /= rd; if (pd < -1e-3 || (pd <= 1e-3 && qd < 0)) { pd = -pd; qd = -qd; }
var sd = Math.round(Math.atan2(qd, pd) / 2e-3), td = md[sd] || (md[sd] = { dx: pd, dy: qd, L: [] }), ud = od[0] * td.dx + od[1] * td.dy, vd = od[2] * td.dx + od[3] * td.dy;
td.L.push({ o: td.dx * od[1] - td.dy * od[0], a: Math.min(ud, vd), b: Math.max(ud, vd), l: od, tira: [] });
});
Object.keys(md).forEach(function (od) {
var pd = md[od], qd = pd.L.sort(function (rd, sd) { return rd.o - sd.o; });
qd.forEach(function (rd, sd) { for (var td = sd + 1; td < qd.length && qd[td].o - rd.o <= db; td++) { var ud = Math.max(rd.a, qd[td].a), vd = Math.min(rd.b, qd[td].b); if (vd - ud > 1e-4) { rd.tira.push([ud, vd]); qd[td].tira.push([ud, vd]); } } });
qd.forEach(function (rd) {
if (!rd.tira.length) { nd.push(rd.l); return; }
var sd = rd.a; rd.tira.sort(function (td, ud) { return td[0] - ud[0]; }).concat([[rd.b, rd.b]]).forEach(function (td) {
if (td[0] - sd > db) nd.push([sd * pd.dx - rd.o * pd.dy, sd * pd.dy + rd.o * pd.dx, td[0] * pd.dx - rd.o * pd.dy, td[0] * pd.dy + rd.o * pd.dx]); sd = Math.max(sd, td[1]);
});
});
});
return nd;
}
var fb = 0.03;
function gb(ld) {
var md = []; ld.uniao.forEach(function (qd) { (qd.itens || []).forEach(function (rd) { if (rd.k === "camada" && rd.hach !== "fino") md.push(rd); }); }); if (!md.length) return;
var nd = eb($a(md).ext).map(function (qd) { var rd = qd[2] - qd[0], sd = qd[3] - qd[1], td = Math.sqrt(rd * rd + sd * sd); return { l: qd, ux: rd / td, uy: sd / td, c: td }; }), od = [];
function pd(qd, rd) { return ld.corpos.some(function (sd) { var td = sd.pts, ud = false, vd, wd; for (vd = 0, wd = td.length - 1; vd < td.length; wd = vd++) if ((td[vd][1] > rd) !== (td[wd][1] > rd) && qd < (td[wd][0] - td[vd][0]) * (rd - td[vd][1]) / (td[wd][1] - td[vd][1]) + td[vd][0]) ud = !ud; return ud; }); }
nd.forEach(function (qd, rd) {
if (qd.c > 0.3) return;
nd.forEach(function (sd, td) {
if (rd === td || (sd.c <= 0.3 && td < rd)) return; if (Math.abs(qd.ux * sd.uy - qd.uy * sd.ux) > 1e-2) return;
var ud = sd.l[0] - qd.l[0], vd = sd.l[1] - qd.l[1], wd = qd.ux * vd - qd.uy * ud; if (Math.abs(wd) <= db || Math.abs(wd) > fb) return;
var xd = ud * qd.ux + vd * qd.uy, yd = (sd.l[2] - qd.l[0]) * qd.ux + (sd.l[3] - qd.l[1]) * qd.uy, zd = Math.max(0, Math.min(xd, yd)), Ad = Math.min(qd.c, Math.max(xd, yd)); if (Ad - zd < 0.02) return;
var Bd = -qd.uy * wd, Cd = qd.ux * wd, Dd = function (Hd) { return qd.l[0] + qd.ux * Hd; }, Ed = function (Hd) { return qd.l[1] + qd.uy * Hd; }, Fd = (zd + Ad) / 2, Gd = 0.004;
if (pd(Dd(Fd) + Bd / 2, Ed(Fd) + Cd / 2) || !pd(Dd(zd - Gd) + Bd / 2, Ed(zd - Gd) + Cd / 2) && !pd(Dd(Ad + Gd) + Bd / 2, Ed(Ad + Gd) + Cd / 2)) return;
if (!pd(Dd(Fd) - Bd * 0.2, Ed(Fd) - Cd * 0.2) || !pd(Dd(Fd) + Bd * 1.2, Ed(Fd) + Cd * 1.2)) return;
od.push([[Dd(zd), Ed(zd)], [Dd(Ad), Ed(Ad)], [Dd(Ad) + Bd, Ed(Ad) + Cd], [Dd(zd) + Bd, Ed(zd) + Cd]]);
});
});
od.forEach(function (qd) { ld.corpos.push({ id: "", mat: "alvenaria", pts: qd }); ld.uniao.push({ itens: [{ k: "camada", camada: "corpo", hach: "alvenaria", pts: qd }] }); });
}
var hb = 0.5, ib = 0.18, jb = 4, kb = 1;
function lb(ld, md, nd) {
var od = [], pd, qd = "", rd = nd ? Yb(nd, jb, md) : hb, sd = nd ? Yb(nd, kb, md) : ib; ld.forEach(function (vd) { (vd.itens || []).forEach(function (wd) { if (wd.k === "camada" && wd.hach !== "fino") od.push(wd); }); }); if (!od.length) return "";
pd = $a(od); if (i[md.parede]) pd.ext = eb(pd.ext);
var td = P ? P.corte.contorno : "#000000"; if (P && P.inst && nd) rd = Yb(nd, P.corte.pena, md);
function ud(vd) { return vd.map(function (wd) { return "M" + ia(wd[0]) + " " + ia(wd[1]) + "L" + ia(wd[2]) + " " + ia(wd[3]); }).join(""); }
if (pd.int.length) qd += '<path d="' + ud(pd.int) + '" fill="none" class="d2-wf-divisa" data-mm="' + sd + '" stroke="' + td + '" stroke-width="' + ia(sd * 96 / 25.4) + '" ' + ka + "/>";
if (pd.ext.length) qd += '<path d="' + ud(pd.ext) + '" fill="none" class="d2-wf-contorno" data-mm="' + rd + '" stroke="' + td + '" stroke-linecap="square" stroke-width="' + ia(rd * 96 / 25.4) + '" ' + ka + "/>";
return qd;
}
function mb(ld, md, nd, od, pd) {
if (!ld || !ld.length || od === "baixo") return "";
var qd = md.escala / 1000, rd = od !== "medio", sd = !!O(md).cam, td = '<g class="d2-wf' + (sd ? " d2-wf-cad" : "") + '" data-wf-nivel="' + (rd ? "alto" : "medio") + '">' + _a(qd);
var ud = { osb: 1, la: 1, gesso: 1, cimenticia: 1, ripa: 1, madeira: 1, alvenaria: 1, bloco: 1, concreto: 1, argamassa: 1, eps: 1, celular: 1 };
var vd = u(ld, md), wd = ld;
if (vd) {
var xd = {}; vd.corpos.forEach(function (zd) { xd[zd.mat] = (xd[zd.mat] || "") + ja(zd.pts, true); });
Object.keys(xd).sort().forEach(function (zd) { td += '<path d="' + xd[zd] + '" fill="' + s(q(md, zd)) + '" class="d2-wf-corpo" data-hach="' + zd + '" stroke="none"/>'; });
ld = vd.resto; wd = vd.uniao;
}
var yd = { imper: "#222", aco: "#111", ceramica: "#8a8a8a", solido: "#e6e6e6", vazio: "#fff" };
ld.forEach(function (zd) {
var Ad = '<g class="d2-wf-parede" data-wf="' + ha(zd.id) + '"' + (zd.camadas ? ' data-camadas="1"' : "") + '>';
(zd.itens || []).forEach(function (Gd) {
if (Gd.k === "camada") {
if (Gd.hach === "fino") return;
var Hd = ud[Gd.hach] ? "url(#d2-wf-" + Gd.hach + ")" : (yd[Gd.hach] || "#e6e6e6");
if (sd) {
var Id = Gd.face === "nucleo";
Ad += '<path d="' + ja(Gd.pts, true) + '" fill="' + (Id && zd.existente ? "url(#d2-hach-ex)" : "#ffffff") + '" class="d2-wf-camada d2-wf-linha-camada" data-camada="' + ha(Gd.camada) + '" data-hach="' + ha(Gd.hach) + '" data-face="' + ha(Gd.face || "") + '" data-mm="' + (Id ? "0.5" : "0.13") + '" stroke-width="' + ia(Id ? N : M) + '" ' + ka + ' style="stroke:#000000;fill:' + (Id && zd.existente ? "url(#d2-hach-ex)" : "#ffffff") + '"/>';
return;
}
Ad += '<path d="' + ja(Gd.pts, true) + '" fill="' + Hd + '" class="d2-wf-camada" data-camada="' + ha(Gd.camada) + '" data-hach="' + ha(Gd.hach) + '" stroke="none"/>';
} else if (Gd.k === "linha") {
var Jd = Gd.hach === "vapor" ? oa([0.35, 0.7], qd) : oa([1.4, 0.8], qd);
Ad += '<path d="M' + ia(Gd.a[0]) + " " + ia(Gd.a[1]) + "L" + ia(Gd.b[0]) + " " + ia(Gd.b[1]) + '" fill="none" class="d2-wf-linha" data-camada="' + ha(Gd.camada) + '" stroke="#1a1a1a" stroke-width="' + nd.corte * 0.7 + '" ' + ka + Jd + "/>";
}
});
if (rd) {
(zd.itens || []).forEach(function (Gd) {
if (Gd.k !== "montante") return;
if (Gd.aco) { Ad += '<path d="' + ja(Gd.pts, true) + '" fill="#111" class="d2-wf-montante d2-aco" data-tipo="' + ha(Gd.tipo) + '" stroke="#000" stroke-width="' + nd.vista + '" ' + ka + "/>"; return; }
Ad += '<path d="' + ja(Gd.pts, true) + '" fill="url(#d2-wf-madeira)" class="d2-wf-montante" data-tipo="' + ha(Gd.tipo) + '" stroke="#000" stroke-width="' + nd.corte + '" ' + ka + "/>";
});
var Bd = 1.4 * qd, Cd = md.letraMin ? md.textoCota * qd : (md.textoCota || 2.5) * qd * 0.9, Dd = (zd.metade || 0.06) + 6 * qd, Ed = (zd.n || [0, 1])[0], Fd = (zd.n || [0, 1])[1];
(zd.cotas || []).forEach(function (Gd) {
var Hd = Gd.b[0] - Gd.a[0], Id = Gd.b[1] - Gd.a[1], Jd = Math.sqrt(Hd * Hd + Id * Id); if (!(Jd > 1e-6)) return;
if (Jd < (md.letraMin ? 7 : 5.5) * qd) return;
var Kd = Hd / Jd, Ld = Id / Jd, Md = [Gd.a[0] + Ed * Dd, Gd.a[1] + Fd * Dd], Nd = [Gd.b[0] + Ed * Dd, Gd.b[1] + Fd * Dd];
function Od(Sd, Td, Ud, Vd) { return '<line x1="' + ia(Sd) + '" y1="' + ia(Td) + '" x2="' + ia(Ud) + '" y2="' + ia(Vd) + '" stroke="' + (md.corCotas || "#1a1a1a") + '" stroke-width="' + nd.cota + '" ' + ka + "/>"; }
var Pd = Math.atan2(Ld, Kd) * 180 / Math.PI; if (Pd >= 89) Pd -= 180; else if (Pd < -91) Pd += 180;
var Qd = (Md[0] + Nd[0]) / 2 + Ed * 0.9 * qd, Rd = (Md[1] + Nd[1]) / 2 + Fd * 0.9 * qd;
Ad += '<g class="d2-wf-cota">' + Od(Gd.a[0] + Ed * (zd.metade || 0.06) * 1.0, Gd.a[1] + Fd * (zd.metade || 0.06) * 1.0, Md[0] + Ed * 1.2 * qd, Md[1] + Fd * 1.2 * qd) +
Od(Gd.b[0] + Ed * (zd.metade || 0.06) * 1.0, Gd.b[1] + Fd * (zd.metade || 0.06) * 1.0, Nd[0] + Ed * 1.2 * qd, Nd[1] + Fd * 1.2 * qd) +
Od(Md[0], Md[1], Nd[0], Nd[1]) + Od(Md[0] - (Kd + Ed) * Bd * 0.5, Md[1] - (Ld + Fd) * Bd * 0.5, Md[0] + (Kd + Ed) * Bd * 0.5, Md[1] + (Ld + Fd) * Bd * 0.5) +
Od(Nd[0] - (Kd + Ed) * Bd * 0.5, Nd[1] - (Ld + Fd) * Bd * 0.5, Nd[0] + (Kd + Ed) * Bd * 0.5, Nd[1] + (Ld + Fd) * Bd * 0.5) +
pa(Qd, Rd, Cd, ha(Gd.texto), "d2-cota-tx d2-wf-cota-tx", "middle", ia(Pd), md.corCotas ? ' style="fill:' + md.corCotas + '"' : "") + '</g>';
});
}
td += Ad + "</g>";
});
return td + (sd ? "" : lb(wd, md, pd)) + "</g>";
}
var nb = {
existente: { cor: "#8a8a8a", fill: "#e4e4e4", tr: "" },
demolido: { cor: "#3a3a3a", fill: "none", px: "6 4", mm: [1.5, 1] },
temporario: { cor: "#3a3a3a", fill: "none", px: "9 3 2 3", mm: [8, 1.5, 1, 1.5] }
};
function ob(ld, md) {
if (ld.tr != null) return ld.tr;
return ' stroke-dasharray="' + ld.px + '" data-traco="' + ld.mm.map(function (nd) { return ia(nd * (md > 0 ? md : 0.05)); }).join(" ") + '"';
}
function pb(ld, md, nd, od, pd) {
var qd = "";
function rd(sd) {
if (!pd) return nb[sd] || nb.existente;
var td = pd[sd === "temporario" ? "demolido" : sd] || pd.existente;
return td.tracejado ? { cor: td.cor, fill: td.fill, px: "6 4", mm: td.tracejado } : { cor: td.cor, fill: td.fill, tr: "" };
}
Object.keys(md || {}).forEach(function (sd) {
var td = rd(sd), ud = "";
(md[sd] || []).forEach(function (vd) { ud += "M" + ia(vd[0]) + " " + ia(vd[1]) + "L" + ia(vd[2]) + " " + ia(vd[3]); });
if (ud) qd += '<path d="' + ud + '" fill="none" class="d2-fase d2-fase-' + sd + '" stroke="' + td.cor + '"' + (pd ? ' style="stroke:' + td.cor + '"' : "") + ob(td, od) + ' stroke-width="' + nd.vista + '" ' + ka + "/>";
});
Object.keys(ld || {}).forEach(function (sd) {
var td = rd(sd), ud = ld[sd], vd = pd ? ' style="stroke:' + td.cor + '"' : "";
if (ud.s && td.fill !== "none") qd += '<path d="' + ud.s + '" fill="' + td.fill + '" fill-rule="evenodd" class="d2-fase d2-fase-' + sd + '" stroke="' + td.cor + '" stroke-opacity="0"' + vd + ' stroke-width="' + nd.corte + '" ' + ka + "/>";
if (ud.f) qd += '<path d="' + ud.f + '" fill="' + td.fill + '" fill-rule="evenodd" class="d2-fase d2-fase-' + sd + '" stroke="' + td.cor + '"' + vd + ob(td, od) + ' stroke-width="' + nd.corte + '" ' + ka + "/>";
if (ud.a) qd += '<path d="' + ud.a + '" fill="none" class="d2-fase d2-fase-' + sd + '" stroke="' + td.cor + '"' + vd + ob(td, od) + ' stroke-width="' + nd.corte + '" ' + ka + "/>";
});
return qd;
}
function qb(ld, md, nd, od, pd) {
var qd = md.x + 4 * nd, rd = md.y + md.h - 19 * nd, sd = '<g class="d2-legenda-reforma" data-d2-conv="reforma">';
sd += pa(qd, rd, W(pd, 2.6) * nd, "LEGENDA", "d2-leg-tit");
[["novo", "A CONSTRUIR"], ["demolido", "A DEMOLIR"], ["existente", "EXISTENTE A MANTER"]].forEach(function (td, ud) {
var vd = ld[td[0]], wd = rd + 3 * nd + ud * 5.4 * nd, xd = 14 * nd, yd = 3.6 * nd;
sd += '<rect x="' + ia(qd) + '" y="' + ia(wd) + '" width="' + ia(xd) + '" height="' + ia(yd) + '" fill="' + (td[0] === "novo" ? "url(#d2-hach-n)" : vd.fill) + '" stroke="' + vd.cor + '" style="stroke:' + vd.cor + '"' +
(vd.tracejado ? oa(vd.tracejado, nd) : "") + ' stroke-width="' + od.vista + '" ' + ka + ' data-d2-conv-item="' + td[0] + '"/>';
sd += pa(qd + xd + 3 * nd, wd + yd * 0.75, W(pd, 2.4) * nd, ha(td[1]), "d2-leg-tx");
});
return sd + "</g>";
}
function rb(ld) {
var md = [];
if (!ld) return md;
(ld.folhas || []).forEach(function (nd) { (nd || []).forEach(function (od) { md.push(od); }); });
(ld.arcos || []).forEach(function (nd) {
if (!nd || !nd.c || !nd.de || !nd.ate) return;
md.push(nd.de, nd.ate);
var od = (nd.de[0] + nd.ate[0]) / 2 - nd.c[0], pd = (nd.de[1] + nd.ate[1]) / 2 - nd.c[1], qd = Math.sqrt(od * od + pd * pd) || 1;
md.push([nd.c[0] + od / qd * nd.r, nd.c[1] + pd / qd * nd.r]);
});
(ld.linhas || []).forEach(function (nd) { md.push([nd[0], nd[1]], [nd[2], nd[3]]); });
(ld.detalhes || []).forEach(function (nd) { (nd || []).forEach(function (od) { md.push(od); }); });
return md;
}
function sb(ld) {
if (!ld || !(ld.r > 0) || !ld.c || !ld.de || !ld.ate) return "";
var md = (ld.de[0] - ld.c[0]) * (ld.ate[1] - ld.c[1]) - (ld.de[1] - ld.c[1]) * (ld.ate[0] - ld.c[0]);
return "M" + ia(ld.de[0]) + " " + ia(ld.de[1]) + "A" + ia(ld.r) + " " + ia(ld.r) + " 0 0 " + (md > 0 ? 1 : 0) + " " + ia(ld.ate[0]) + " " + ia(ld.ate[1]);
}
function tb(ld, md, nd, od) {
var pd = {}, qd = "";
ld.forEach(function (rd) {
if (!rd) return;
var sd = od ? (rd.k || "_") : "_", td = pd[sd] || (pd[sd] = { f: "", g: "", d: "" });
(rd.folhas || []).forEach(function (ud) { td.f += ja(ud, true); });
(rd.arcos || []).forEach(function (ud) { td.g += sb(ud); });
(rd.linhas || []).forEach(function (ud) { td.g += "M" + ia(ud[0]) + " " + ia(ud[1]) + "L" + ia(ud[2]) + " " + ia(ud[3]); });
(rd.detalhes || []).forEach(function (ud) { td.d += ja(ud, true); });
});
Object.keys(pd).sort().forEach(function (rd) {
var sd = pd[rd], td = nd.marca, ud = nd.vista, vd = "", wd = "";
if (od) {
var xd = od.estilos || {}, yd = xd[rd] || xd._ || { proj: 2, cor: "#000000" };
if (yd.visivel === false) return;
var zd = Math.max(1, Math.min(16, Math.round(+yd.proj) || 2)), Ad = Yb(od.penas, zd, md), Bd = Yb(od.penas, Math.min(16, zd + 1), md);
ud = Zb(Ad, od.penas); td = Zb(Bd, od.penas);
wd = ' data-cat="' + ha(rd) + '" data-mm="' + Ad + '" style="stroke:' + dc(yd) + '"';
vd = ' data-cat="' + ha(rd) + '" data-mm="' + Bd + '" style="stroke:' + dc(yd) + '"';
}
if (sd.f) qd += '<path d="' + sd.f + '" fill="none" class="d2-vista d2-porta-folha"' + vd + ' stroke-width="' + td + '" ' + ka + "/>";
if (sd.g) qd += '<path d="' + sd.g + '" fill="none" class="d2-vista d2-porta-giro"' + wd + ' stroke-width="' + ud + '" ' + ka + "/>";
if (sd.d) qd += '<path d="' + sd.d + '" fill="none" class="d2-vista d2-porta-ferragem"' + wd + ' stroke-width="' + ud + '" ' + ka + "/>";
});
return qd ? '<g class="d2-porta">' + qd + "</g>" : "";
}
function ub(ld) {
var md = Ob(ld.cor);
return 'fill="' + md + '"' + (/^--[\w-]+$/.test(String(ld.token || "")) ? ' style="fill:var(' + ld.token + "," + md + ')"' : "");
}
function vb(ld) { var md = ja(ld.pts, true); (ld.furos || []).forEach(function (nd) { md += ja(nd, true); }); return md; }
function wb(ld) {
var md = "";
(ld.itens || []).forEach(function (nd) {
if (nd.hachura === "piso" && nd.pts && nd.pts.length >= 3) { md += '<path d="' + vb(nd) + '" fill="url(#d2-hach-piso)" fill-rule="evenodd" class="d2-amb-cor d2-piso-remover" data-d2-amb-cor="' + ha(nd.id) + '"/>'; return; }
if (!nd.cor || !nd.pts || nd.pts.length < 3) return;
md += '<path d="' + vb(nd) + '" ' + ub(nd) + ' fill-rule="evenodd" class="d2-amb-cor" data-d2-amb-cor="' + ha(nd.id) + '"/>';
});
return md ? '<g class="d2-amb-cores">' + md + "</g>" : "";
}
var xb = [], yb = [];
function zb(ld, md, nd, od) {
var pd, qd, rd, sd, td = ld && ld.length > 2 ? ld : null;
function ud(Bd, Cd) { var Dd = false, Ed, Fd; for (var Gd = 0, Hd = td.length - 1; Gd < td.length; Hd = Gd++) { Ed = td[Gd]; Fd = td[Hd]; if ((Ed[1] > Cd) !== (Fd[1] > Cd) && Bd < (Fd[0] - Ed[0]) * (Cd - Ed[1]) / (Fd[1] - Ed[1]) + Ed[0]) Dd = !Dd; } return Dd; }
function vd(Bd) {
if (!td) return true; var Cd = (Bd[0] + Bd[2]) / 2; if (!ud(Cd, (Bd[1] + Bd[3]) / 2)) return false; Bd = [Math.max(Bd[0], Cd - nd), Bd[1], Math.min(Bd[2], Cd + nd), Bd[3]];
for (var Dd = 0; Dd < td.length; Dd++) { var Ed = td[Dd], Fd = td[(Dd + 1) % td.length]; if (Ba([Ed[0], Ed[1], Fd[0], Fd[1]], Bd)) return false; }
return true;
}
function wd(Bd, Cd) { return [md[0] + Bd, md[1] + Cd, md[2] + Bd, md[3] + Cd]; }
if (!od(md, 0)) return null;
for (var xd = 0; xd < 4; xd++) for (rd = xd ? 0 : 1; rd <= 22; rd++) for (sd = 0; sd < 16; sd++) {
qd = sd % 2 ? (sd + 1) / 2 : -sd / 2; pd = -Math.PI / 2 + qd * Math.PI / 8;
var yd = Math.cos(pd) * rd * 0.15, zd = Math.sin(pd) * rd * 0.15, Ad = wd(yd, zd);
if (!od(Ad, xd) && vd(Ad)) return [yd, zd];
}
return null;
}
var Ab = /^OST_(Furniture|FurnitureSystems|Casework|PlumbingFixtures|SpecialityEquipment|FoodServiceEquipment|Stairs|StairsRailing|StructuralColumns|Columns)(\||$)/, Bb = /^OST_GenericModel(\||$)/;
function Cb(ld, md, nd, od, pd) {
if (P && P.inst && P.inst.disc === "eletrica" && od && od.eleRef && (od.eleRef.itens || []).some(function (Ad) { return Ad.camada === "ambientes" && Ad.tipo === "texto"; })) return "";
var qd = md.escala / 1000, rd = "", sd = "", td = [], ud = null, vd = null, wd = null, xd = null;
function yd(Ad) {
var Bd = Ea(1), Cd = od.linhas || [], Dd = od.linhasK || [], Ed;
for (Ed = 0; Ed < Cd.length; Ed++) if (Ad.test(Dd[Ed] || "")) Bd.por(Fa(Cd[Ed]), Cd[Ed]);
return Bd;
}
function zd(Ad, Bd) {
if (!ud) { ud = ed(od.esquadrias, pd); vd = Ea(1); Ca(od.portas).forEach(function (Ed) { vd.por(Fa(Ed), Ed); }); }
function Cd(Ed) { return Ad[0] < Ed[2] && Ed[0] < Ad[2] && Ad[1] < Ed[3] && Ed[1] < Ad[3]; }
function Dd(Ed) { return Ba(Ed, Ad); }
if (ud.some(Cd) || td.some(Cd)) return true;
if (Bd > 2) return false;
if (vd.algum(Ad, Dd)) return true;
if (Bd > 1) return false;
if (!wd) wd = yd(Ab);
if (wd.algum(Ad, Dd)) return true;
if (Bd > 0) return false;
if (!xd) xd = yd(Bb);
return xd.algum(Ad, Dd);
}
xb = [];
(ld.separadores || []).forEach(function (Ad) { sd += "M" + ia(Ad[0]) + " " + ia(Ad[1]) + "L" + ia(Ad[2]) + " " + ia(Ad[3]); });
if (sd) rd += '<path d="' + sd + '" class="d2-amb-sep" fill="none" stroke-width="' + nd.vista + '" ' + ka + "/>";
(ld.itens || []).forEach(function (Ad) {
if (Ad.sel && Ad.pts && Ad.pts.length >= 3)
rd += '<path d="' + vb(Ad) + '" fill="none" class="d2-amb-sel-l" stroke-width="' + ia(nd.marca * 1.6) + '" ' + ka + oa([3, 1.5], qd) + "/>";
if (!md.identAmbiente || !isFinite(Ad.x) || !isFinite(Ad.y)) return;
if (O(md).etq && Ad.cod) { rd += Db(Ad, md, nd); return; }
var Bd = W(md, 3) * qd, Cd = W(md, 2.5) * qd, Dd = String(Ad.linha1 || ""), Ed = String(Ad.linha2 || "");
var Fd = "", Gd = 0;
if (md.letraMin && Ad.pts && Ad.pts.length > 2 && Dd.indexOf(" ") > 0) {
var Hd = Infinity, Id = -Infinity; Ad.pts.forEach(function (Rd) { Hd = Math.min(Hd, Rd[0]); Id = Math.max(Id, Rd[0]); });
if (Dd.length * Bd * 0.6 > Id - Hd - 2 * qd) {
var Jd = -1; Dd.replace(/ /g, function (Rd, Sd) { if (Jd < 0 || Math.abs(Sd - Dd.length / 2) < Math.abs(Jd - Dd.length / 2)) Jd = Sd; return Rd; });
Fd = Dd.slice(0, Jd); Dd = Dd.slice(Jd + 1); Gd = Bd * 1.02;
}
}
var Kd = Math.max(Fd.length * Bd * 0.6, Dd.length * Bd * 0.6, Ed.length * Cd * 0.58, 8 * qd);
var Ld = wa(Ad.off), Md = Ad.x + Ld.dx, Nd = Ad.y + Ld.dz;
var Od = "";
if (md.grafico && !md.letraMin && od) {
var Pd = [Md - Kd / 2, Nd - Bd, Md + Kd / 2, Nd + Cd + 0.8 * qd], Qd = Ld.dx || Ld.dz ? null : zb(Ad.pts, Pd, Dd.length * Bd * 0.29, zd);
if (Qd) { Od = ' data-d2-auto="' + ia(Qd[0]) + " " + ia(Qd[1]) + '"'; Md += Qd[0]; Nd += Qd[1]; Pd = [Pd[0] + Qd[0], Pd[1] + Qd[1], Pd[2] + Qd[0], Pd[3] + Qd[1]]; }
td.push(Pd);
}
if (Ld.dx || Ld.dz) rd += xa(Ad.x, Ad.y, Md, Nd, 6 * qd, nd, qd);
rd += '<g class="d2-amb-tag d2-rotulo' + (md.letraMin && (Ld.dx || Ld.dz) ? " d2-parado" : "") + (Ad.sel ? " d2-amb-sel" : "") + (Ad.aviso ? " d2-amb-aviso" : "") + '" data-d2-amb="' + ha(Ad.id) + '" data-d2-rotulo="amb:' + ha(Ad.id) + '"' + Od + '>' +
'<rect x="' + ia(Md - Kd / 2 - qd) + '" y="' + ia(Nd - Bd - Gd - 1.2 * qd) + '" width="' + ia(Kd + 2 * qd) + '" height="' + ia(Bd + Gd + Cd + 3.4 * qd) + '" class="d2-amb-alvo"/>' +
(P ? sa(R().ambiente(P, (Fd ? Fd + " " : "") + Dd, Ed, Bd / qd, Cd / qd), function (Rd, Sd) { return [Md + Rd * qd, Nd + Sd * qd]; }, qd, { t: "d2-amb-tx d2-amb-nome" }) + "</g>" : (Fd ? pa(Md, Nd - 0.4 * qd - Gd, Bd, ha(Fd), "d2-amb-tx d2-amb-nome", "middle") : "") +
pa(Md, Nd - 0.4 * qd, Bd, ha(Dd), "d2-amb-tx d2-amb-nome", "middle") +
pa(Md, Nd + Cd + 0.6 * qd, Cd, ha(Ed), "d2-amb-tx d2-amb-num" + (Ad.aviso ? " d2-amb-av" : ""), "middle") + "</g>");
});
return rd ? '<g class="d2-ambientes">' + rd + "</g>" : "";
}
function Db(ld, md, nd) {
var od = md.escala / 1000, pd = ld.cod, qd = wa(ld.off), rd = ld.x + qd.dx, sd = ld.y + qd.dz;
var td = String(ld.linha1 || "").toUpperCase(), ud = W(md, 2.0) * od, vd = W(md, 1.8) * od, wd = (md.letraMin ? vd * 1.45 / od : 2.6) * od, xd = W(md, 1.4) * od, yd = (md.letraMin ? 4 * 0.6 * md.letraMin + 3 : 11) * od, zd = 'style="fill:#111111"';
var Ad = "H = " + pd.h + "cm", Bd = "A = " + pd.a + " m\u00b2";
var Cd = Math.max(12 * od, Ad.length * vd * 0.6 + 3 * od, Bd.length * vd * 0.6 + 3 * od), Dd = td.length * ud * 0.62, Ed = ia(M);
var Fd = Math.min(-Cd / 2, -Dd / 2, -4 * od - 1.3 * od) - 0.4 * od, Gd = Math.max(Cd / 2, Dd / 2, -4 * od + 1.3 * od * 1.6 + yd) + 0.4 * od, Hd = -ud - 0.6 * od, Id = 1.0 * od + 3 * wd + 2.4 * od + 1.2 * od + 0.5 * od + (md.letraMin ? 1.5 * od : 0);
function Jd(_d, $d) { return [rd + _d + Fd, sd + $d + Hd, rd + _d + Gd, sd + $d + Id]; }
function Kd(_d, $d, ae, be) { var ce = Math.max(_d[0], Math.min($d, _d[2])), de = Math.max(_d[1], Math.min(ae, _d[3])); return ($d - ce) * ($d - ce) + (ae - de) * (ae - de) < be * be; }
function Ld(_d, $d) { return _d[0] < $d[2] && $d[0] < _d[2] && _d[1] < $d[3] && $d[1] < _d[3]; }
function Md(_d, $d) {
var ae = Jd(_d, $d), be;
for (be = 0; be < xb.length; be++) if (Ld(ae, xb[be])) return false;
for (be = 0; be < yb.length; be++) {
var ce = yb[be], de = ce.L.cx, ee = ce.L.cy;
if (Kd(ae, de, ee, 3.4 * od)) return false;
if (ce.texto && Ld(ae, [de - 5 * od, ee - 3.6 * od, de + 5 * od, ee + 6.6 * od])) return false;
}
return true;
}
var Nd = -(Hd + Id) / 2, Od = 0, Pd = Md(0, Nd);
if (!Pd) {
var Qd = [], Rd;
for (var Sd = -16; Sd <= 16; Sd++) for (var Td = -16; Td <= 16; Td++) Qd.push([Td * 0.5 * od, Nd + Sd * 0.5 * od]);
Qd.sort(function (_d, $d) { return (_d[0] * _d[0] + (_d[1] - Nd) * (_d[1] - Nd)) - ($d[0] * $d[0] + ($d[1] - Nd) * ($d[1] - Nd)); });
for (Rd = 0; Rd < Qd.length; Rd++) if (Md(Qd[Rd][0], Qd[Rd][1])) { Od = Qd[Rd][0]; Nd = Qd[Rd][1]; Pd = true; break; }
}
rd += Od; sd += Nd;
var Ud = rd - Cd / 2, Vd = sd + 1.0 * od;
function Wd(_d, $d, ae, be) { return '<line x1="' + ia(_d) + '" y1="' + ia($d) + '" x2="' + ia(ae) + '" y2="' + ia(be) + '" stroke-width="' + Ed + '" ' + ka + ' style="stroke:#111111"/>'; }
var Rd = '<g class="d2-amb-tag d2-rotulo d2-amb-cad' + (ld.sel ? " d2-amb-sel" : "") + (ld.aviso ? " d2-amb-aviso" : "") + '" data-d2-amb="' + ha(ld.id) + '" data-d2-rotulo="amb:' + ha(ld.id) + '">' +
'<rect x="' + ia(Math.min(Ud, rd - Dd / 2) - od) + '" y="' + ia(sd - ud - 1.4 * od) + '" width="' + ia(Math.max(Cd, Dd) + 2 * od) + '" height="' + ia(ud + 1.4 * od + 3 * wd + 10 * od) + '" class="d2-amb-alvo"/>';
Rd += pa(rd, sd, ud, ha(td), "d2-amb-tx d2-amb-nome", "middle", 0, zd) + Wd(rd - Dd / 2, sd - ud * 0.98, rd + Dd / 2, sd - ud * 0.98);
Rd += '<rect x="' + ia(Ud) + '" y="' + ia(Vd) + '" width="' + ia(Cd) + '" height="' + ia(3 * wd) + '" fill="none" stroke-width="' + Ed + '" ' + ka + ' style="stroke:#111111"/>' +
Wd(Ud, Vd + wd, Ud + Cd, Vd + wd) + Wd(Ud, Vd + 2 * wd, Ud + Cd, Vd + 2 * wd) + Wd(rd, Vd, rd, Vd + wd);
Rd += pa(rd - Cd / 4, Vd + wd * 0.72, vd, ha(pd.piso || "\u2014"), "d2-amb-tx", "middle", 0, zd) + pa(rd + Cd / 4, Vd + wd * 0.72, vd, ha(pd.teto || "\u2014"), "d2-amb-tx", "middle", 0, zd) +
pa(rd, Vd + wd * 1.72, vd, ha(Ad), "d2-amb-tx", "middle", 0, zd) + pa(rd, Vd + wd * 2.72, vd, ha(Bd), "d2-amb-tx", "middle", 0, zd);
var Xd = Vd + 3 * wd + (md.letraMin ? 3.6 : 2.4) * od, Yd = 1.2 * od, Zd = rd - 4 * od;
xb.push(Jd(0, 0));
Rd += '<g class="d2-amb-nivel"><circle cx="' + ia(Zd) + '" cy="' + ia(Xd) + '" r="' + ia(Yd) + '" fill="#ffffff" stroke-width="' + Ed + '" ' + ka + ' style="stroke:#111111"/>' +
'<path d="M' + ia(Zd) + " " + ia(Xd) + "L" + ia(Zd + Yd) + " " + ia(Xd) + "A" + ia(Yd) + " " + ia(Yd) + " 0 0 0 " + ia(Zd) + " " + ia(Xd - Yd) + "ZM" + ia(Zd) + " " + ia(Xd) + "L" + ia(Zd - Yd) + " " + ia(Xd) + "A" + ia(Yd) + " " + ia(Yd) + " 0 0 0 " + ia(Zd) + " " + ia(Xd + Yd) + 'Z" style="fill:#111111;stroke:none"/>' +
Wd(Zd + Yd * 1.2, Xd + Yd * 0.1, Zd + Yd * 1.2 + yd, Xd + Yd * 0.1) + pa(Zd + Yd * 1.6, Xd - 0.4 * od, xd, ha(pd.nivel || "0.00"), "d2-amb-tx", "start", 0, zd) + "</g>";
return Rd + "</g>";
}
function Eb(ld, md, nd) {
var od = md.escala / 1000, pd = "", qd = W(md, 1.6) / 1.6, rd = 5 * od * qd, sd = 4.4 * od * qd, td = Math.max(rd, sd) / 2 + 0.5 * od, ud = [];
function vd(wd, xd) {
var yd;
for (yd = 0; yd < xb.length; yd++) { var zd = xb[yd], Ad = Math.max(zd[0], Math.min(wd, zd[2])), Bd = Math.max(zd[1], Math.min(xd, zd[3])); if ((wd - Ad) * (wd - Ad) + (xd - Bd) * (xd - Bd) < td * td) return false; }
for (yd = 0; yd < ud.length; yd++) if (Math.pow(wd - ud[yd][0], 2) + Math.pow(xd - ud[yd][1], 2) < 4 * td * td) return false;
return true;
}
ld.forEach(function (wd) {
if (!wd || !isFinite(wd.x) || !isFinite(wd.y)) return;
var xd = +wd.ang || 0, yd = Math.abs(xd) > 90 ? 180 : 0, zd = sd / 2 + 0.8 * od, Ad = +wd.nx || 0, Bd = +wd.ny || 0, Cd = wd.x + Ad * zd, Dd = wd.y + Bd * zd;
if (!vd(Cd, Dd)) {
var Ed = isFinite(wd.len) ? Math.max(0, wd.len / 2 - rd / 2) : 0, Fd = 0.75 * od, Gd = false;
for (var Hd = 1; Hd * Fd <= Ed && !Gd; Hd++) [1, -1].some(function (Id) {
var Jd = wd.x + Ad * zd - Bd * Id * Hd * Fd, Kd = wd.y + Bd * zd + Ad * Id * Hd * Fd;
if (vd(Jd, Kd)) { Cd = Jd; Dd = Kd; Gd = true; return true; } return false;
});
}
ud.push([Cd, Dd]);
pd += '<g class="d2-acab-tri" data-cod="' + ha(wd.cod) + '" transform="translate(' + ia(Cd) + " " + ia(Dd) + ") rotate(" + ia(xd) + ')">' +
'<path d="M' + ia(-rd / 2) + " " + ia(-sd / 2) + "L" + ia(rd / 2) + " " + ia(-sd / 2) + "L0 " + ia(sd / 2) + 'Z" fill="#ffffff" stroke-width="' + ia(M) + '" ' + ka + ' style="stroke:#111111"/>' +
pa(0, -sd * 0.12, W(md, 1.6) * od, ha(wd.cod), "d2-amb-tx", "middle", yd, 'style="fill:#111111"') + "</g>";
});
return pd ? '<g class="d2-acab">' + pd + "</g>" : "";
}
function Fb(ld, md) {
var nd = "", od = ld.length, pd = 0, qd;
for (qd = 0; qd < od; qd++) { var rd = ld[qd], sd = ld[(qd + 1) % od]; pd += rd[0] * sd[1] - sd[0] * rd[1]; }
var td = pd >= 0 ? 1 : -1, ud = 0.045;
for (var vd = 0; vd < od; vd++) {
var wd = ld[vd], xd = ld[(vd + 1) % od], yd = xd[0] - wd[0], zd = xd[1] - wd[1], Ad = Math.sqrt(yd * yd + zd * zd); if (!(Ad > 1e-6)) continue;
var Bd = yd / Ad, Cd = zd / Ad, Dd = [], Ed = -Cd * td * ud, Fd = Bd * td * ud;
(md || []).forEach(function (Hd) {
var Id = (Hd[0] - wd[0]) * Bd + (Hd[1] - wd[1]) * Cd, Jd = (Hd[2] - wd[0]) * Bd + (Hd[3] - wd[1]) * Cd;
var Kd = Math.abs((Hd[0] - wd[0]) * Cd - (Hd[1] - wd[1]) * Bd), Ld = Math.abs((Hd[2] - wd[0]) * Cd - (Hd[3] - wd[1]) * Bd);
if (Kd > 0.02 || Ld > 0.02) return;
var Md = Math.max(0, Math.min(Id, Jd)), Nd = Math.min(Ad, Math.max(Id, Jd)); if (Nd - Md > 1e-4) Dd.push([Md, Nd]);
});
Dd.sort(function (Hd, Id) { return Hd[0] - Id[0]; });
var Gd = 0;
Dd.concat([[Ad, Ad]]).forEach(function (Hd) {
if (Hd[0] - Gd > 1e-4) nd += "M" + ia(wd[0] + Ed + Bd * Gd) + " " + ia(wd[1] + Fd + Cd * Gd) + "L" + ia(wd[0] + Ed + Bd * Hd[0]) + " " + ia(wd[1] + Fd + Cd * Hd[0]);
Gd = Math.max(Gd, Hd[1]);
});
}
return nd;
}
function Gb(ld, md, nd) {
var od = md.escala / 1000, pd = "", qd = ia(nd.vista * 0.7);
(ld.pisos || []).forEach(function (rd) {
var sd = "", td = "", ud = "";
(rd.pecas || []).forEach(function (Dd) {
if (!Dd || !Dd.pts || Dd.pts.length < 3) return;
var Ed = ja(Dd.pts, true);
if (Dd.t === "b") ud += Ed; else if (Dd.t === "r") td += Ed; else sd += Ed;
});
var vd = '<g class="d2-pag' + (rd.velha ? " d2-pag-velha" : "") + '" data-d2-pag="' + ha(rd.id) + '" data-d2-pag-n="' + (rd.pecas || []).length + '"><title>Duplo clique para alterar a paginação</title>';
if (O(md).piso) {
var wd = 0, xd = "";
(rd.pecas || []).forEach(function (Dd) { if (!Dd || !Dd.pts || Dd.pts.length < 3 || Dd.t === "r" || Dd.t === "b") return; xd += '<path d="' + ja(Dd.pts, true) + '" fill="' + I[(wd * 7 + (wd >> 2) * 5) % 3] + '" stroke="none" class="d2-pag-cinza"/>'; wd++; });
vd += xd;
if (rd.contorno && rd.contorno.length >= 3) vd += '<path d="' + Fb(rd.contorno, rd.portas) + '" fill="none" class="d2-pag-rodape" data-mm="1.1" stroke-width="4.2" ' + ka + ' style="stroke:' + J + '"/>';
}
if (td) vd += '<path d="' + td + '" fill="none" class="d2-pag-rec"/>';
if (ud) vd += '<path d="' + ud + '" fill="none" class="d2-pag-bol"/>';
if (sd + td + ud) vd += '<path d="' + sd + td + ud + '" fill="none" class="d2-pag-pc" stroke-width="' + qd + '" ' + ka + (rd.velha ? oa([1.2, 0.8], od) : "") + "/>";
if (rd.partida && isFinite(rd.partida[0]) && isFinite(rd.partida[1])) {
var yd = rd.partida[0], zd = rd.partida[1], Ad = 1.4 * od;
if (O(md).piso) {
var Bd = 8 * od, Cd = 1.6 * od;
vd += '<g class="d2-pag-setas"><path d="M' + ia(yd) + " " + ia(zd) + "L" + ia(yd + Bd) + " " + ia(zd) + "M" + ia(yd + Bd - Cd) + " " + ia(zd - Cd * 0.6) + "L" + ia(yd + Bd) + " " + ia(zd) + "L" + ia(yd + Bd - Cd) + " " + ia(zd + Cd * 0.6) +
"M" + ia(yd) + " " + ia(zd) + "L" + ia(yd) + " " + ia(zd + Bd) + "M" + ia(yd - Cd * 0.6) + " " + ia(zd + Bd - Cd) + "L" + ia(yd) + " " + ia(zd + Bd) + "L" + ia(yd + Cd * 0.6) + " " + ia(zd + Bd - Cd) +
'" fill="none" stroke-width="' + ia(N) + '" ' + ka + ' style="stroke:#111111"/><circle cx="' + ia(yd) + '" cy="' + ia(zd) + '" r="' + ia(0.7 * od) + '" style="fill:#111111;stroke:none"/></g>';
}
vd += '<g class="d2-pag-part" data-d2-pag-part="1"><circle cx="' + ia(yd) + '" cy="' + ia(zd) + '" r="' + ia(Ad) + '" fill="none" stroke-width="' + ia(nd.marca || nd.vista) + '" ' + ka + "/>" +
'<path d="M' + ia(yd - 2 * Ad) + " " + ia(zd) + "L" + ia(yd + 2 * Ad) + " " + ia(zd) + "M" + ia(yd) + " " + ia(zd - 2 * Ad) + "L" + ia(yd) + " " + ia(zd + 2 * Ad) + '" fill="none" stroke-width="' + ia(nd.vista) + '" ' + ka + "/></g>";
}
if (rd.velha && rd.aviso && isFinite(rd.aviso[0]) && isFinite(rd.aviso[1]) && ((!md.estiloVista && !md.estiloEscolhido) || O(md).piso))
vd += pa(rd.aviso[0], rd.aviso[1] + 7.5 * od, W(md, 2.2) * od, ha("PAGINAÇÃO DESATUALIZADA"), "d2-pag-aviso", "middle") +
pa(rd.aviso[0], rd.aviso[1] + (md.letraMin ? 12 : 10.5) * od, W(md, 2.2) * od, ha("— REPAGINAR"), "d2-pag-aviso", "middle");
pd += vd + "</g>";
});
(ld.paredes || []).forEach(function (rd) {
if (!rd || !rd.a || !rd.b) return;
var sd = "M" + ia(rd.a[0]) + " " + ia(rd.a[1]) + "L" + ia(rd.b[0]) + " " + ia(rd.b[1]);
(rd.marcas || []).forEach(function (td) { sd += "M" + ia(td[0]) + " " + ia(td[1]) + "L" + ia(td[2]) + " " + ia(td[3]); });
pd += '<g class="d2-pag-par' + (rd.velha ? " d2-pag-velha" : "") + '" data-d2-pag-par="' + ha(rd.id) + '"><path d="' + sd + '" fill="none" class="d2-pag-rev" stroke-width="' + ia(nd.vista) + '" ' + ka + (rd.velha ? oa([1.2, 0.8], od) : "") + "/></g>";
});
return pd ? '<g class="d2-paginacao">' + pd + "</g>" : "";
}
function Hb(ld, md) {
var nd = md.escala / 1000, od = R(), pd = P.chao;
return od.chao(P, (ld.segs || []).filter(function (qd) { return !qd[4]; }).map(function (qd) { return [qd[0] / nd, qd[1] / nd, qd[2] / nd, qd[3] / nd]; })).corpos.map(function (qd) {
var rd = "M" + qd.map(function (sd) { return ia(sd[0] * nd) + " " + ia(sd[1] * nd); }).join("L") + "Z";
return (pd.fundo ? '<path d="' + rd + '" fill="' + pd.fundo + '" class="d2-vs-chao" style="stroke:none"/>' : "") + (pd.modelo === "pontos" ? '<path d="' + rd + '" fill="url(#d2-hach-vp)" class="d2-vs-chao" style="stroke:none"/>' : "");
}).join("");
}
function Ib(ld) {
return '<image class="d2-fundo-img" x="' + ia(ld.x) + '" y="' + ia(ld.y) + '" width="' + ia(ld.w) + '" height="' + ia(ld.h) + '" preserveAspectRatio="none"' + (ld.chave ? ' data-im="' + ha(ld.chave) + '"' : "") + ' style="pointer-events:none" href="' + ld.url + '"/>';
}
function Jb(ld, md) {
if (ld.tipo === "corte" && ld.chao && ld.chao.segs && ld.chao.segs.length && ld.linhasK && ld.linhasK.length === (ld.linhas || []).length) {
var nd = Math.min.apply(null, ld.chao.segs.map(function (wd) { return Math.min(wd[1], wd[3]); })) - 0.005, od = {}, pd; for (pd in ld) od[pd] = ld[pd]; od.linhas = []; od.linhasK = [];
ld.linhas.forEach(function (wd, xd) { if ((md.visualTipo === "elevacao" || /^OST_Structural(Foundation|Columns|Framing)\b/.test(ld.linhasK[xd] || "")) && wd[1] > nd && wd[3] > nd) return; od.linhas.push(wd); od.linhasK.push(ld.linhasK[xd]); });
if (P.chao.modelo === "linha") od.cortes = (ld.cortes || []).filter(function (wd) { return !/^IFC(FOOTING|PILE)/i.test(String(wd.ifc || wd.t || "")) || !wd.pts.every(function (xd) { return xd[1] > nd; }); });
ld = od;
}
var qd = ld.anotP7; if (!qd || !qd.itens) return ld;
var rd = {}, sd = {}, td, ud = P.cota, vd = md.cotas !== false || (md.visualCotas != null ? md.visualCotas : ud.ver); for (td in ld) rd[td] = ld[td]; for (td in qd) sd[td] = qd[td];
sd.itens = qd.itens.filter(function (wd) { return vd || !wd || !wd.it || wd.it.tipo !== "cota"; }).map(function (wd) {
if (!wd || !wd.it || wd.it.tipo !== "cota" || !wd.t) return wd; var xd = {}, yd = {}, zd; for (zd in wd) xd[zd] = wd[zd]; for (zd in wd.t) yd[zd] = wd.t[zd];
if (yd.marca !== "nenhuma") yd.marca = ud.marca; yd.texto = Math.max(ud.texto, md.letraMin || 0); if (ud.unidade && yd.unidade && /^(linear|alinhada|radial|diametro|arco)?$/.test(wd.it.cota || "")) { yd.unidade = ud.unidade; yd.casas = ud.casas != null ? ud.casas : yd.casas; } delete yd.cor; xd.t = yd; return xd;
});
rd.anotP7 = sd; return rd;
}
function Kb(ld, md, nd) {
var od = md.escala / 1000, pd = "", qd = "", rd = "", sd = 2 * od, td = 9 * od, ud = ld.tira || [];
function vd(wd, xd) { return !ud.some(function (yd) { return wd + sd * 0.5 > yd[0] && wd - sd * 1.5 < yd[1] && xd < yd[3] && xd + sd > yd[2]; }); }
(ld.segs || []).forEach(function (wd) {
if (wd[4]) { rd += "M" + ia(wd[0]) + " " + ia(wd[1]) + "L" + ia(wd[2]) + " " + ia(wd[3]); return; }
pd += "M" + ia(wd[0]) + " " + ia(wd[1]) + "L" + ia(wd[2]) + " " + ia(wd[3]);
var xd = wd[2] - wd[0], yd, zd, Ad, Bd;
for (yd = Math.ceil(wd[0] / td); yd * td <= wd[2]; yd++) for (Bd = 0; Bd < 3; Bd++) {
zd = yd * td + Bd * 1.1 * od; if (zd < wd[0] + sd || zd > wd[2]) continue; Ad = wd[1] + (wd[3] - wd[1]) * (zd - wd[0]) / xd;
if (vd(zd, Ad)) qd += "M" + ia(zd) + " " + ia(Ad) + "L" + ia(zd - sd) + " " + ia(Ad + sd);
}
});
rd = rd ? '<path d="' + rd + '" fill="none" class="d2-vista" data-mm="0.13" stroke-width="' + (P ? M : nd.vista) + '" ' + ka + "/>" : "";
if (P) return '<g class="d2-chao">' + rd + (qd && P.chao.modelo === "tracinhos" ? '<path d="' + qd + '" fill="none" class="d2-chao-t" stroke-width="' + M + '" ' + ka + "/>" : "") + '<path d="' + pd + '" fill="none" class="d2-chao-l" data-mm="' + P.chao.pena + '" stroke-width="' + ia(P.chao.pena * L) + '" ' + ka + "/></g>";
return '<g class="d2-chao">' + rd + (qd ? '<path d="' + qd + '" fill="none" class="d2-chao-t" stroke-width="' + nd.vista + '" ' + ka + "/>" : "") + '<path d="' + pd + '" fill="none" class="d2-chao-l" stroke-width="' + ia(nd.corte * 1.4) + '" ' + ka + "/></g>";
}
function Lb(ld, md, nd, od, pd, qd, rd) {
var sd = Math.sqrt(ld.dx * ld.dx + ld.dz * ld.dz) || 1, td = ld.dx / sd, ud = ld.dz / sd, vd = W(rd, 3) * pd;
function wd(Bd, Cd) { return ia(md + td * Bd * od - ud * Cd * od) + " " + ia(nd + ud * Bd * od + td * Cd * od); }
var xd = wd(0.9, 0), yd = wd(-0.35, 0), zd = ia(qd.marca || qd.cota), Ad = od + vd * 0.95;
return '<g class="d2-norte"><circle cx="' + ia(md) + '" cy="' + ia(nd) + '" r="' + ia(od) + '" class="d2-norte-c" stroke-width="' + zd + '" ' + ka + "/>" +
'<path d="M' + xd + "L" + wd(-0.7, -0.5) + "L" + yd + 'Z" class="d2-norte-p" stroke-width="' + zd + '" ' + ka + "/>" +
'<path d="M' + xd + "L" + wd(-0.7, 0.5) + "L" + yd + 'Z" class="d2-norte-c" stroke-width="' + zd + '" ' + ka + "/>" +
pa(md + td * Ad, nd + ud * Ad + vd * 0.36, vd, "N", "d2-norte-tx", "middle") + "</g>";
}
function Mb(ld, md, nd, od, pd, qd) {
var rd = pa(md, nd + 3 * od, W(qd, 2.8) * od, "PROJEÇÕES", "d2-amb-leg-tit"), sd = Math.round(pd.vista * 1.25 * 1000) / 1000;
(ld || []).forEach(function (td, ud) {
var vd = Gc[td]; if (!vd) return;
var wd = nd + 7 * od + ud * 6 * od + 2.1 * od;
rd += '<path d="M' + ia(md) + " " + ia(wd) + "L" + ia(md + 8 * od) + " " + ia(wd) + '" fill="none" stroke="' + vd.cor + '" style="stroke:' + (P ? P.meio : Bc) + '" stroke-width="' + sd + '" ' + ka + oa(vd.traco, od) + ' class="d2-proj-leg-l" data-d2-proj-leg="' + td + '"/>';
rd += pa(md + 10 * od, wd + 1.2 * od, W(qd, 2.4) * od, ha(vd.rotulo), "d2-amb-leg-tx");
});
return '<g class="d2-proj-legenda">' + rd + "</g>";
}
function Nb(ld, md, nd, od, pd, qd) {
var rd = pa(md, nd + 3 * od, W(qd, 2.8) * od, ha(String(ld.titulo || "").toUpperCase()), "d2-amb-leg-tit");
ld.itens.forEach(function (sd, td) {
var ud = nd + 7 * od + td * 6 * od;
rd += '<rect x="' + ia(md) + '" y="' + ia(ud) + '" width="' + ia(8 * od) + '" height="' + ia(4.2 * od) + '" ' + ub(sd) + ' stroke-width="' + pd.cota + '" ' + ka + ' class="d2-amb-leg-cor"/>';
rd += pa(md + 10 * od, ud + 3.3 * od, W(qd, 2.4) * od, ha(sd.rotulo), "d2-amb-leg-tx");
});
return '<g class="d2-amb-legenda">' + rd + "</g>";
}
function Ob(ld) { return /^#[0-9a-fA-F]{3,8}$/.test(String(ld || "")) ? ld : "#333333"; }
function Pb(ld, md) {
var nd = "";
(ld || []).forEach(function (pd) {
if (!pd || !pd.href) return;
nd += '<image href="' + ha(pd.href) + '" x="' + ia(pd.x) + '" y="' + ia(pd.y) + '" width="' + ia(pd.w) + '" height="' + ia(pd.h) + '" preserveAspectRatio="none"' + (pd.fundo ? ' opacity="0.35" style="filter:grayscale(1)" data-d2-fundo="1"' : "") +
(Math.abs(+pd.ang || 0) > 1e-6 ? ' transform="rotate(' + ia(+pd.ang) + ')"' : "") + (pd.u ? ' data-d2-inst-img="' + ha(pd.u) + '"' : "") + "/>";
});
if (!nd) return "";
if (md) {
var od = "d2ic" + (++Pb.n);
return '<defs><clipPath id="' + od + '"><rect x="' + ia(md[0]) + '" y="' + ia(md[1]) + '" width="' + ia(md[2] - md[0]) + '" height="' + ia(md[3] - md[1]) + '"/></clipPath></defs>' +
'<g class="d2-inst-img" clip-path="url(#' + od + ')">' + nd + "</g>";
}
return '<g class="d2-inst-img">' + nd + "</g>";
}
Pb.n = 0;
function Qb(ld) { var md = ld && ld.visual ? R() : null, nd = md && md.existe(ld.visual) ? md.ler(ld.visual, ld.visualTipo, ld.visualTudo) : null, od = nd && nd.inst ? a.BimVisualInst || null : null; return od ? { V: nd, I: od } : null; }
function Rb(ld, md, nd, od) {
var pd = '<g class="d2-inst">', qd = Qb(od);
if (qd) { var rd = ld; ld = {}; ["linhas", "simbolos", "setas", "textos"].forEach(function (sd) { ld[sd] = (rd[sd] || []).filter(function (td) { return td.sistema ? !qd.I.esconde(qd.V, td.sistema) : qd.V.tudo || qd.V.inst.disc !== "eletrica"; }).map(function (td) { if (td.aviso) return td; var ud = td.sistema ? (sd === "textos" ? qd.I.corRotulo : qd.I.corTubo)(qd.V, td.sistema, td.cor) : qd.V.inst.rotulo || td.cor, vd; if (ud === td.cor) return td; vd = {}; for (var wd in td) vd[wd] = td[wd]; vd.cor = ud; return vd; }); }); }
(ld.linhas || []).forEach(function (sd) {
var td = sd.seg || [];
pd += '<line x1="' + ia(td[0]) + '" y1="' + ia(td[1]) + '" x2="' + ia(td[2]) + '" y2="' + ia(td[3]) + '" stroke="' + Ob(sd.cor) + '"' + (sd.fundo ? ' style="stroke:var(--d2-meiotom,#9aa0a6)" data-d2-fundo="1"' : "") + ' stroke-width="' + ia(sd.chamada || sd.fina ? nd.vista * 0.7 : nd.corte * 0.8) + '" ' + ka +
(sd.tracejado ? oa([3, 1.5], md) : "") + (sd.chamada ? ' data-d2-chamada="1"' : "") + ' data-d2-inst="' + ha(sd.id) + '"/>';
});
(ld.simbolos || []).forEach(function (sd) {
var td = sd.fundo ? "#9aa0a6" : Ob(sd.cor), ud = Math.max(+sd.r || 0, 0.6 * md);
if (sd.tipo === "caixa") pd += '<rect x="' + ia(sd.x - ud) + '" y="' + ia(sd.y - ud) + '" width="' + ia(2 * ud) + '" height="' + ia(2 * ud) + '" fill="none" stroke="' + td + '" stroke-width="' + nd.vista + '" ' + ka + ' data-d2-inst="' + ha(sd.id) + '"/>';
else pd += '<circle cx="' + ia(sd.x) + '" cy="' + ia(sd.y) + '" r="' + ia(ud) + '" fill="' + (sd.tipo === "conexao" ? td : "none") + '" stroke="' + td + '" stroke-width="' + nd.vista + '" ' + ka + ' data-d2-inst="' + ha(sd.id) + '"/>';
});
(ld.setas || []).forEach(function (sd) {
var td = sd.fundo ? "#9aa0a6" : Ob(sd.cor);
pd += '<polygon points="' + (sd.pts || []).map(function (ud) { return ia(ud[0]) + "," + ia(ud[1]); }).join(" ") + '" fill="' + td + '" stroke="' + td + '" stroke-width="' + nd.vista + '" ' + ka + ' class="d2-seta-esc" data-d2-inst="' + ha(sd.id) + '"/>';
});
(ld.textos || []).forEach(function (sd) {
var td = W(od, 1.8) * md, ud = td / 100;
pd += '<text x="0" y="0" font-size="100" text-anchor="middle" fill="' + Ob(sd.cor) + '" class="d2-inst-tx" transform="translate(' + ia(sd.x) + " " + ia(sd.y - 0.6 * md) + ") rotate(" + ia(+sd.rot || 0) + ") scale(" + ia(ud) + ')">' + ha(sd.t) + "</text>";
});
return pd + "</g>";
}
function Sb(ld, md, nd) {
var od = '<g class="d2-eleref">', pd = Qb(nd);
function qd(rd) { return (rd || []).map(function (sd) { return ia(sd[0]) + "," + ia(sd[1]); }).join(" "); }
(ld.itens || []).forEach(function (rd) {
var sd = ' data-d2-eleref="' + ha(rd.camada || "") + '"' + (rd.peca != null ? ' data-d2-peca="edit:' + ha(rd.peca) + '"' : ""), td = Ob(pd ? pd.I.corEle(pd.V, rd.camada, rd.cor) : rd.cor), ud = Zb(pd ? pd.I.penaEle(pd.V, rd.camada, +rd.peso || 0.18) : +rd.peso || 0.18);
if (rd.tipo === "linha" || rd.tipo === "arco") od += "<" + (rd.fechado ? "polygon" : "polyline") + ' points="' + qd(rd.pts) + '" fill="none" stroke="' + td + '" stroke-width="' + ud + '" ' + ka + (rd.traco && rd.traco.length ? oa(rd.traco, md) : "") + (rd.tipo === "arco" ? ' data-d2-arco="1"' : "") + sd + "/>";
else if (rd.tipo === "poligono") od += '<polygon points="' + qd(rd.pts) + '" fill="' + td + '" stroke="none"' + sd + "/>";
else if (rd.tipo === "circulo" && rd.c) od += '<circle cx="' + ia(rd.c[0]) + '" cy="' + ia(rd.c[1]) + '" r="' + ia(+rd.r || 0) + '" fill="' + (rd.cheio ? td : "none") + '" stroke="' + td + '" stroke-width="' + ud + '" ' + ka + sd + "/>";
else if (rd.tipo === "texto") {
var vd = rd.al === "C" ? "middle" : (rd.al === "D" ? "end" : "start");
od += '<text x="0" y="0" font-size="100" text-anchor="' + vd + '" fill="' + td + '" class="d2-eleref-tx"' + sd + ' transform="translate(' + ia(rd.x) + " " + ia(rd.z) + ")" + (rd.rot ? " rotate(" + ia(+rd.rot) + ")" : "") + " scale(" + ia((nd && nd.letraMin ? Math.max(+rd.altura || 0.1, nd.letraMin * md) : (+rd.altura || 0.1)) / 100) + ')">' + ha(rd.texto) + "</text>";
}
});
return od + "</g>";
}
function Tb(ld, md) {
var nd = Math.max(ld * 1000 / 800, md * 1000 / 560);
for (var od = 0; od < B.length; od++) if (B[od] >= 50 && B[od] >= nd) return B[od];
return B[B.length - 1];
}
function Ub(ld) {
var md = {}; (ld || []).forEach(function (pd) { md[String(pd).toUpperCase()] = 1; });
for (var nd = 0; nd < 702; nd++) {
var od = nd < 26 ? String.fromCharCode(65 + nd) : String.fromCharCode(64 + Math.floor(nd / 26)) + String.fromCharCode(65 + (nd % 26));
if (!md[od]) return od;
}
return "?";
}
var Vb = 96 / 25.4;
function Wb(ld, md) {
var nd = (ld && ld.escalas) || [], od = null, pd = Infinity;
nd.forEach(function (qd) { var rd = Math.abs(Math.log(qd) - Math.log(md)); if (rd < pd - 1e-12) { pd = rd; od = qd; } });
return od;
}
function Xb(ld, md, nd) {
var od = Wb(ld, nd), pd = ld && ld.tabela && ld.tabela[String(od)];
md = Math.max(1, Math.min(16, Math.round(+md) || 1));
return pd && pd[md - 1] != null ? pd[md - 1] : 0.25;
}
function Yb(ld, md, nd) {
var od = Xb(ld, md, nd.escala), pd = d(nd.pena);
return pd === 1 ? od : Math.round(od * pd * 10000) / 10000;
}
function Zb(ld, md) {
var nd = ld * ((md && md.pxPorMm) || Vb), od = (md && md.pxMinimo) || 0.5;
return Math.round(Math.max(od, nd) * 1000) / 1000;
}
function _b(ld, md, nd) {
var od = ld && ld[md]; if (!od || !od.mm || !od.mm.length) return "";
var pd = nd / 1000;
return od.mm.map(function (qd) { return ia(Math.max(0.0001, Math.abs(+qd) * pd)); }).join(" ");
}
var $b = "var(--d2-tinta,#111111)", ac = "var(--d2-meiotom,#9aa0a6)";
function bc(ld) { var md = Math.round(+ld.transp || 0); return md > 0 && md <= 100 ? ' opacity="' + ia(Math.max(0, 1 - md / 100)) + '"' : ""; }
var cc = { "#2f3338": "esq", "#3d4248": "cob", "#4a4f55": "esc", "#5f656c": "lou", "#6b7178": "piso" };
function dc(ld) {
if (ld.meioTom) return ld.corMeio || ac; var md = ld.cor && String(ld.cor).toLowerCase(); if (!md || md === "#000000") return $b;
return cc[md] ? "var(--d2-t-" + cc[md] + "," + md + ")" : Ob(ld.cor);
}
function ec(ld) { return ld && ld.corCorte && !ld.meioTom && ld.cor === ld.corBase ? ld.corCorte : ld && ld.cor; }
function fc(ld) { return ld.meioTom ? ld.corMeio || ac : dc({ cor: ec(ld) }); }
function gc(ld) {
if (ld.meioTom) return 255; var md = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(ld.cor || ""));
return md ? Math.round((parseInt(md[1], 16) * 299 + parseInt(md[2], 16) * 587 + parseInt(md[3], 16) * 114) / 1000) : 0;
}
function hc(ld, md, nd, od, pd) {
if (!md || md.tipo !== "padrao" || !(md.w > 0) || !(md.h > 0)) return "";
var qd = od ? ac : (pd ? Ob(pd) : $b), rd = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s-]*$/;
var sd = rd.test(md.traco || "") ? md.traco : "", td = rd.test(md.cheio || "") ? md.cheio : "";
return '<pattern id="d2p6-' + ha(ld) + (od ? "-mt" : "") + (pd && !od ? "-c" + ha(String(pd).replace("#", "")) : "") + '" patternUnits="userSpaceOnUse" width="' + ia(md.w * nd) + '" height="' + ia(md.h * nd) + '"' +
(md.rot ? ' patternTransform="rotate(' + (+md.rot || 0) + ')"' : "") + '><g transform="scale(' + (Math.round(nd * 1e7) / 1e7) + ')">' +
(sd ? '<path d="' + sd + '" fill="none" stroke-width="' + (+md.espessura || 0.09) + '" style="stroke:' + qd + '"/>' : "") +
(td ? '<path d="' + td + '" style="fill:' + qd + '"/>' : "") + "</g></pattern>";
}
var ic = "M1.2 1.9L1.8 1.5L2 2.1L1.5 2.4Z M6.7 .9L7.5 1.2L6.9 1.6Z M11.9 3.1L12.3 3.7L11.6 3.6Z M3.9 5.8L4.6 5.3L4.7 5.9Z M9.6 6.8L10.1 6.7L10.3 7.2L9.8 7.3Z M.9 8.9L1.4 9.5L.7 9.6Z M7.3 9.5L8 9.4L7.8 10Z M13.3 8.5L13.7 8.3L14 8.9L13.5 9.2Z";
var jc = "M4.3 1.2L4.6 1.4 M9.3 2.3L9.4 2.7 M13.9 1.1L14.3 .9 M2.1 4.3L2.5 4.2 M7.4 4.1L7.7 4.4 M14.2 5.4L14.3 5.8 M6.3 7.3L6.7 7.2 M2.9 7.4L3.1 7.7 M12.1 6.2L12.4 6.5 M4.5 9.1L4.8 9.3 M10.8 9.8L11.2 9.7 M.6 6.1L.8 5.8 M5.4 2.9L5.5 3 M10.3 4.9L10.4 5";
var kc = "M3.2 .6L3.8 .8L3.2 1.1Z M11.3 1.1L11.9 .8L11.9 1.4Z M7.2 1.3L7.5 1.4 M14.3 .6L14.6 .8 M.8 1.5L1.1 1.3";
function lc(ld, md, nd, od, pd, qd, rd) {
return '<pattern id="' + ld + '" patternUnits="userSpaceOnUse" width="' + ia(nd * md) + '" height="' + ia(od * md) + '">' + (rd ? "" : '<rect width="' + ia(nd * md) + '" height="' + ia(od * md) + '" fill="#e8e8e8"/>') +
'<g transform="scale(' + (Math.round(md * 1e7) / 1e7) + ')"><path d="' + pd + (qd ? " " + qd : "") + '" fill="none" stroke="#7d7d7d" stroke-width="0.07" style="stroke:#7d7d7d;fill:none"/></g></pattern>';
}
function mc(ld) {
var md = "", nd = "";
((ld && ld.linhas) || []).forEach(function (od) { md += "M" + ia(od[0]) + " " + ia(od[1]) + "L" + ia(od[2]) + " " + ia(od[3]); });
((ld && ld.cortes) || []).forEach(function (od) { nd += ja(od.pts, !!od.fechado, od.arcos); });
if (!md && !nd) return "";
return '<g class="d2-subj" opacity="0.5" style="pointer-events:none">' +
(md ? '<path d="' + md + '" fill="none" stroke-width="0.7" ' + ka + ' style="stroke:var(--d2-meiotom,#9aa0a6)"/>' : "") +
(nd ? '<path d="' + nd + '" fill="none" stroke-width="1" ' + ka + ' style="stroke:var(--d2-meiotom,#9aa0a6)"/>' : "") + "</g>";
}
function nc(ld, md, nd) {
var od = a.DetalheCorte; if (!ld || !od) return "";
function pd(sd) { return ' stroke-width="' + Zb(sd, nd) + '" ' + ka; }
function qd(sd, td, ud, vd, wd, xd, yd) {
return '<rect x="' + ia(sd) + '" y="' + ia(ud) + '" width="' + ia(td - sd) + '" height="' + ia(vd - ud) + '" fill="' + wd + '" class="' + yd + '"' + pd(xd) + ' style="stroke:' + $b + '"/>';
}
var rd = "";
(ld.camadas || []).forEach(function (sd) { rd += qd(sd.x0, sd.x1, sd.y0, sd.y1, sd.nucleo ? "none" : "#ffffff", 0.18, sd.nucleo ? "d2-det-nucleo" : "d2-det-camada"); });
if ((ld.faixa || []).length) rd += "<defs>" + lc("d2p6-det-piso", md, 15, 2.2, kc, "") + "</defs>";
(ld.faixa || []).forEach(function (sd) {
rd += '<rect x="' + ia(sd.x0) + '" y="' + ia(sd.y0) + '" width="' + ia(sd.x1 - sd.x0) + '" height="' + ia(sd.y1 - sd.y0) + '" fill="url(#d2p6-det-piso)" class="d2-det-piso"' + pd(0.18) + ' style="stroke:#8c8c8c"/>';
});
(ld.pontas || []).forEach(function (sd) {
var td = od.pontaSVG(sd), ud = Ob(sd.cor);
rd += '<path d="' + td.recuo + '" fill="#ffffff" stroke="none" class="d2-det-recuo"/>' +
'<path d="' + td.lobo + '" fill="' + ud + '" stroke="none" class="d2-det-lobo"/>' +
'<path d="' + td.boca + '" fill="#ffffff" class="d2-det-boca"' + pd(0.25) + ' style="stroke:' + $b + '"/>' +
'<path d="' + td.contorno + '" fill="none" class="d2-det-s"' + pd(0.25) + ' style="stroke:' + $b + '"/>';
});
(ld.quebras || []).forEach(function (sd) {
rd += '<path d="' + ja(sd, false) + '" fill="none" class="d2-det-quebra" stroke-linejoin="miter"' + pd(0.5) + ' style="stroke:' + $b + '"/>';
});
return '<g class="d2-detalhe" style="pointer-events:none">' + rd + "</g>";
}
function oc(ld, md) {
var nd = {}, od = {}; if (O(md).cam) return od;
(ld.cortes || []).forEach(function (pd) {
if (!pd.fechado || (md.convencao && pd.fase)) return;
var qd = pd.k || "_"; if (/^OST_Walls/.test(qd) && qd.indexOf("|inst:") < 0) (nd[qd] = nd[qd] || []).push(pd);
});
if (md && i[md.parede]) Object.keys(nd).forEach(function (pd) {
nd[pd] = nd[pd].filter(function (qd) {
if (qd.pts.length > 5 || qd.arcos) return true; var rd = qd.pts.map(function (vd) { return vd[0]; }), sd = qd.pts.map(function (vd) { return vd[1]; }), td = Math.max.apply(null, rd) - Math.min.apply(null, rd), ud = Math.max.apply(null, sd) - Math.min.apply(null, sd);
return Math.min(td, ud) > fb || Math.max(td, ud) > 0.3 || !nd[pd].some(function (vd) { return vd !== qd && vd.u === qd.u && vd.pts.length > 4; });
});
});
Object.keys(nd).forEach(function (pd) { var qd = cb(nd[pd], ld.p6Recorte, !!(md && i[md.parede])); if (qd) od[pd] = qd; });
return od;
}
function pc(ld, md, nd, od) {
var pd = md.escala / 1000, qd = nd.estilos || {}, rd = nd.penas, sd = {}, td = {}, ud = {}, vd = {}, wd = "", xd = oc(ld, md), yd = {}, zd = {}, Ad = {};
function Bd(Sd) { return qd[Sd] || qd._ || { proj: 2, corte: 3, cor: "#000000", padrao: "continua", preench: "vazio" }; }
(ld.linhas || []).forEach(function (Sd, Td) {
var Ud = (ld.linhasK && ld.linhasK[Td]) || "_";
sd[Ud] = (sd[Ud] || "") + "M" + ia(Sd[0]) + " " + ia(Sd[1]) + "L" + ia(Sd[2]) + " " + ia(Sd[3]);
});
(ld.cortes || []).forEach(function (Sd) {
if (md.convencao && Sd.fase) return;
var Td = Sd.k || "_";
var Ud = /^OST_Walls/.test(Td) && Td.indexOf("|inst:") < 0, Vd = ja(Sd.pts, !!Sd.fechado, Sd.arcos);
if (Sd.fechado) { td[Td] = (td[Td] || "") + Vd; if (Sd.semContorno) Ad[Td] = 1; else yd[Td] = (yd[Td] || "") + Vd; }
else if (Sd.doRecorte && Ud) zd[Td] = (zd[Td] || "") + Vd;
else ud[Td] = (ud[Td] || "") + Vd;
});
Object.keys(zd).forEach(function (Sd) { if (!xd[Sd]) ud[Sd] = (ud[Sd] || "") + zd[Sd]; });
function Cd(Sd, Td, Ud, Vd, Wd, Xd, Yd) {
var Zd = xd[Sd], _d = "", $d = Math.min(Td, Yb(rd, kb, md));
if (Zd.int && !(i[md.parede] && md.escala > p)) _d += '<path d="' + Zd.int + '" fill="none" class="d2-p6-divisa' + Xd + '" data-cat="' + ha(Sd) + '" data-mm="' + $d + '" stroke-width="' + Zb($d, rd) + '" ' + ka + Wd + ' style="stroke:' + Vd + Yd + '"/>';
if (Zd.ext) _d += '<path d="' + Zd.ext + '" fill="none" class="d2-p6-contorno' + Xd + '" data-cat="' + ha(Sd) + '" data-mm="' + Td + '" stroke-linecap="square" stroke-width="' + Ud + '" ' + ka + Wd + ' style="stroke:' + Vd + Yd + '"/>';
return _d;
}
var Dd = "", Ed = -1;
function Fd() { if (Ed < 0) Ed = Dd.length; }
function Gd(Sd) {
var Td = Bd(Sd); if (Td.visivel === false || !sd[Sd]) return;
var Ud = Yb(rd, Td.proj, md), Vd = _b(nd.padroes, Td.padrao, md.escala), Wd = nd.padroes && nd.padroes[Td.padrao];
Dd += '<path d="' + sd[Sd] + '" class="d2-vista d2-p6-l" data-cat="' + ha(Sd) + '" data-mm="' + Ud + '" stroke-width="' + Zb(Ud, rd) + '" ' + ka +
(Vd ? na(Wd.mm, Vd) : "") + bc(Td) + ' style="stroke:' + dc(Td) + '"/>';
}
var Hd = function (Sd) { return Sd.indexOf("|inst:") >= 0; };
Object.keys(sd).sort(function (Sd, Td) { return gc(Bd(Td)) - gc(Bd(Sd)) || (Sd < Td ? -1 : Sd > Td ? 1 : 0); }).forEach(function (Sd) { if (!Hd(Sd)) Gd(Sd); });
if (od) Dd += od;
var Id = {}, Jd = !(ld.instImagens && ld.instImagens.length); Object.keys(td).concat(Object.keys(ud)).forEach(function (Sd) { Id[Sd] = 1; });
var Kd = function (Sd) { var Td = Sd.indexOf("|inst:"); return Td >= 0 ? Sd.slice(Td + 6) : Sd; };
Object.keys(Id).sort(function (Sd, Td) { var Ud = Hd(Sd) ? 1 : 0, Vd = Hd(Td) ? 1 : 0; if (Ud !== Vd) return Ud - Vd; var Wd = Kd(Sd), Xd = Kd(Td); return Wd < Xd ? -1 : Wd > Xd ? 1 : (Sd < Td ? -1 : Sd > Td ? 1 : 0); }).forEach(function (Sd) {
if (Hd(Sd)) Fd();
if (!Jd && Hd(Sd)) { Jd = true; Dd += Pb(ld.instImagens, ld.instClip); }
var Td = Bd(Sd); if (Td.visivel === false) return;
if (Td.oculto) {
if (td[Sd]) Dd += '<path d="' + td[Sd] + '" fill="#000" fill-opacity="0" stroke="none" class="d2-p6-alvo" data-cat="' + ha(Sd) + '"/>';
return;
}
var Ud = Yb(rd, Td.corte, md), Vd = Zb(Ud, rd), Wd = fc(Td);
var Xd = (nd.preenchimentos || {})[Td.preench], Yd = "none";
var Zd = !!ld.detalhe && Td.preench === "concreto";
if (Zd) { Wd = "#8c8c8c"; Ud = 0.18; Vd = Zb(Ud, rd); }
if ((nd.nivelDetalhe !== "baixo" || Td.corCat) && Xd && !(ld.detalhe && Td.preench === "concreto")) {
if (Xd.tipo === "solido") Yd = Td.meioTom ? "#cfd3d8" : Ob(Td.corPreench || Xd.cor);
else if (Xd.tipo === "padrao") {
var _d = String(Td.preench) + (Td.meioTom ? "-mt" : (Td.corPreench ? "-c" + String(Td.corPreench).replace("#", "") : ""));
if (!vd[_d]) { vd[_d] = 1; wd += hc(Td.preench, Xd, pd, !!Td.meioTom, Td.corPreench); }
Yd = "url(#d2p6-" + ha(_d) + ")";
}
}
if (Zd) { if (!vd._detConc) { vd._detConc = 1; wd += lc("d2p6-det-concreto", pd, 15, 10.6, ic, jc) + lc("d2p6-det-concreto-s", pd, 15, 10.6, ic, jc, true); } Yd = "url(#d2p6-det-concreto)"; }
var $d = !Zd ? r(ld, md, Td, Sd) : null;
if ($d) Yd = s($d);
if (O(md).cam && /wall|parede/i.test(Sd)) Yd = /\|fmt/.test(Sd) ? "url(#d2-hach-ex)" : "#ffffff";
if (md.corteForcado && !O(md).cam && /wall|parede/i.test(Sd)) {
Yd = v(md.preenchimento);
if (g[md.preenchimento] && md.preenchimento !== "hachura" && !vd["_corte"]) { vd["_corte"] = 1; wd += h(md.preenchimento, pd); }
}
if (td[Sd]) Dd += '<path d="' + td[Sd] + '" fill="' + Yd + '" fill-rule="evenodd" class="d2-corte d2-p6-c" data-cat="' + ha(Sd) + '" data-mm="' + Ud + '" stroke-width="' + Vd + '" ' + ka + bc(Td) + (xd[Sd] || Ad[Sd] ? ' stroke-opacity="0"' : "") + ' style="stroke:' + Wd + '"/>' + (xd[Sd] ? Cd(Sd, Ud, Vd, Wd, bc(Td), "", "") :
(Ad[Sd] && yd[Sd] ? '<path d="' + yd[Sd] + '" fill="none" class="d2-corte d2-p6-c" data-cat="' + ha(Sd) + '" data-mm="' + Ud + '" stroke-width="' + Vd + '" ' + ka + bc(Td) + ' style="stroke:' + Wd + '"/>' : ""));
if (ud[Sd]) Dd += '<path d="' + ud[Sd] + '" fill="none" class="d2-corte d2-p6-c" data-cat="' + ha(Sd) + '" data-mm="' + Ud + '" stroke-width="' + Vd + '" ' + ka + bc(Td) + ' style="stroke:' + Wd + '"/>';
});
Fd();
if (!Jd) { Jd = true; Dd += Pb(ld.instImagens, ld.instClip); }
Object.keys(sd).sort(function (Sd, Td) { var Ud = Kd(Sd), Vd = Kd(Td); return Ud < Vd ? -1 : Ud > Vd ? 1 : 0; }).forEach(function (Sd) { if (Hd(Sd)) Gd(Sd); });
if (Object.keys(td).some(Hd)) Object.keys(td).sort().forEach(function (Sd) {
if (Hd(Sd)) return; var Td = Bd(Sd); if (Td.visivel === false || Td.oculto) return;
var Ud = Yb(rd, Td.corte, md), Vd = Zb(Ud, rd), Wd = fc(Td), Xd = (nd.preenchimentos || {})[Td.preench], Yd = "none";
if (ld.detalhe && Td.preench === "concreto") { Wd = "#8c8c8c"; Ud = 0.18; Vd = Zb(Ud, rd); }
if (nd.nivelDetalhe !== "baixo" && Xd && Xd.tipo === "padrao") { var Zd = String(Td.preench) + (Td.meioTom ? "-mt" : (Td.corPreench ? "-c" + String(Td.corPreench).replace("#", "") : "")); if (vd[Zd]) Yd = "url(#d2p6-" + ha(Zd) + ")"; }
if (ld.detalhe && Td.preench === "concreto" && vd._detConc) Yd = "url(#d2p6-det-concreto-s)";
var _d = !ld.detalhe ? r(ld, md, Td, Sd) : null; if (_d) Yd = _d.risco ? "url(#d2-nm-alv-s)" : "none";
Dd += '<path d="' + td[Sd] + '" fill="' + Yd + '" fill-opacity="' + (Yd === "none" ? 0 : _d ? 1 : 0.35) + '" fill-rule="evenodd" class="d2-corte d2-p6-sobre" data-cat="' + ha(Sd) + '" stroke-width="' + Vd + '" ' + ka + (xd[Sd] || Ad[Sd] ? ' stroke-opacity="0"' : "") + ' style="stroke:' + Wd + ';pointer-events:none"/>' + (xd[Sd] ? Cd(Sd, Ud, Vd, Wd, "", " d2-p6-sobre", ";pointer-events:none") :
(Ad[Sd] ? '<path d="' + (yd[Sd] || "") + (ud[Sd] || "") + '" fill="none" class="d2-corte d2-p6-sobre" data-cat="' + ha(Sd) + '" stroke-width="' + Vd + '" ' + ka + ' style="stroke:' + Wd + ';pointer-events:none"/>' : ""));
});
var Ld = function (Sd) { var Td = Bd(Sd); return Sd.indexOf("|fundo:") >= 0 && !(Td && Td.visivel === false); };
var Md = "stroke-dasharray:" + ia(1.2 * md.escala / 1000 * 2) + " " + ia(0.8 * md.escala / 1000 * 2);
var Nd = !ld.detalhe && Object.keys(td).concat(Object.keys(sd)).some(function (Sd) { return Hd(Sd) && Bd(Sd).visivel !== false; });
if (Nd) Object.keys(td).concat(Object.keys(ud)).filter(function (Sd, Td, Ud) { return Ud.indexOf(Sd) === Td && Ld(Sd); }).forEach(function (Sd) {
var Td = Zb(Yb(rd, Bd(Sd).corte, md), rd);
if (td[Sd]) Dd += '<path d="' + td[Sd] + '" fill="none" class="d2-p6-sobre-louca" data-cat="' + ha(Sd) + '" stroke-width="' + Td + '" ' + ka + ' style="stroke:#6b7280;' + Md + ';pointer-events:none"/>';
if (ud[Sd]) Dd += '<path d="' + ud[Sd] + '" fill="none" class="d2-p6-sobre-louca" data-cat="' + ha(Sd) + '" stroke-width="' + Td + '" ' + ka + ' style="stroke:#6b7280;' + Md + ';pointer-events:none"/>';
});
if (Nd) Object.keys(sd).filter(Ld).forEach(function (Sd) {
var Td = Bd(Sd), Ud = Zb(Yb(rd, Td.proj, md), rd);
Dd += '<path d="' + sd[Sd] + '" fill="none" class="d2-p6-sobre-louca" data-cat="' + ha(Sd) + '" stroke-width="' + Ud + '" ' + ka + ' style="stroke:#6b7280;' + Md + ';pointer-events:none"/>';
});
var Od = "";
var Pd = !!(ld.blocos && ld.blocos.length), Qd = !!(ld.wf && ld.wf.length);
var Rd = ld.tipo === "corte" && !!(ld.alvMontagem && ld.alvMontagem.corte && ld.alvMontagem.corte.length);
if ((((Pd || Qd) && ld.tipo === "planta") || Rd) && !md.convencao) {
Od = Dd.slice(Ed); Dd = Dd.slice(0, Ed);
if (Pd || i[md.parede]) Object.keys(td).sort().forEach(function (Sd) {
var Td = Bd(Sd); if (Hd(Sd) || Td.visivel === false || Td.oculto || !/column|pilar/i.test(Sd)) return;
var Ud = q(md, "concreto", Td.meioTom);
var Vd = Yb(rd, Td.corte, md); if (Ud) Vd = Math.min(0.25, Vd);
Od += '<path d="' + td[Sd] + '" fill="' + (Ud && Td.preench === "concreto" ? Ud.cor : "#8d8d8d") + '" fill-rule="evenodd" class="d2-corte d2-p6-c" data-cat="' + ha(Sd) + '" ' + (Ud ? 'data-mm="' + Vd + '" ' : "") + 'stroke-width="' + Zb(Vd, rd) + '" ' + ka + ' style="stroke:' + fc(Td) + '"/>';
});
}
return { defs: wd, corpo: '<g class="d2-p6">' + Dd + "</g>", cima: Od };
}
function qc(ld, md, nd, od) {
var pd = 4 * md, qd = +ld.x, rd = +ld.y, sd = +(ld.dir && ld.dir[0]) || 0, td = +(ld.dir && ld.dir[1]) || 1, ud = Math.sqrt(sd * sd + td * td) || 1; sd /= ud; td /= ud;
var vd = -td, wd = sd, xd = [qd + sd * pd * 1.75, rd + td * pd * 1.75], yd = [qd + vd * pd * 0.98 + sd * pd * 0.2, rd + wd * pd * 0.98 + td * pd * 0.2], zd = [qd - vd * pd * 0.98 + sd * pd * 0.2, rd - wd * pd * 0.98 + td * pd * 0.2];
return '<g class="d2-p6-elev" data-d2-vista="' + ha(ld.id) + '">' +
'<path d="M' + ia(yd[0]) + " " + ia(yd[1]) + "L" + ia(xd[0]) + " " + ia(xd[1]) + "L" + ia(zd[0]) + " " + ia(zd[1]) + 'Z" class="d2-marca-seta"/>' +
'<circle cx="' + ia(qd) + '" cy="' + ia(rd) + '" r="' + ia(pd) + '" stroke-width="' + nd.marca + '" ' + ka + ' class="d2-marca-circ"/>' +
pa(qd, rd + X(od, 1.1, 3) * md, W(od, 3) * md, ha(ld.rotulo || ""), "d2-marca-tx", "middle") + "</g>";
}
function rc(ld, md, nd, od) {
var pd = Math.min(ld.x0, ld.x1), qd = Math.max(ld.x0, ld.x1), rd = Math.min(ld.y0, ld.y1), sd = Math.max(ld.y0, ld.y1), td = Math.min(2.5 * md, (qd - pd) / 4, (sd - rd) / 4), ud = (od && od.letraMin ? 5 : 3.5) * md;
var vd = qd + 7 * md, wd = rd - 7 * md, xd = ld.forma === "circulo" && ld.circ && ld.circ.r > 0 ? ld.circ : null, yd = "";
if (xd) {
var zd = 0.7071, Ad = xd.cx + xd.r * zd, Bd = xd.cy - xd.r * zd;
vd = Ad + 7 * md * zd; wd = Bd - 7 * md * zd;
yd += '<circle cx="' + ia(xd.cx) + '" cy="' + ia(xd.cy) + '" r="' + ia(xd.r) + '" fill="none" stroke-width="' + nd.marca + '" ' + ka + ' class="d2-p6-chamada-l"/>' +
'<line x1="' + ia(Ad) + '" y1="' + ia(Bd) + '" x2="' + ia(vd - ud * zd) + '" y2="' + ia(wd + ud * zd) + '" stroke-width="' + nd.cota + '" ' + ka + ' class="d2-p6-chamada-l"/>';
} else {
yd += '<rect x="' + ia(pd) + '" y="' + ia(rd) + '" width="' + ia(qd - pd) + '" height="' + ia(sd - rd) + '" rx="' + ia(td) + '" ry="' + ia(td) + '" fill="none" stroke-width="' + nd.marca + '" ' + ka + ' class="d2-p6-chamada-l"/>' +
'<line x1="' + ia(qd) + '" y1="' + ia(rd) + '" x2="' + ia(vd - ud * 0.7071) + '" y2="' + ia(wd + ud * 0.7071) + '" stroke-width="' + nd.cota + '" ' + ka + ' class="d2-p6-chamada-l"/>';
}
yd += '<circle cx="' + ia(vd) + '" cy="' + ia(wd) + '" r="' + ia(ud) + '" stroke-width="' + nd.marca + '" ' + ka + ' class="d2-marca-circ"/>';
if (ld.folha) {
yd += '<line x1="' + ia(vd - ud) + '" y1="' + ia(wd) + '" x2="' + ia(vd + ud) + '" y2="' + ia(wd) + '" stroke-width="' + nd.cota + '" ' + ka + ' class="d2-p6-chamada-l"/>' +
pa(vd, wd - (od && od.letraMin ? 0.8 : 0.5) * md, W(od, 2.2) * md, ha(ld.rotulo || ""), "d2-marca-tx", "middle") + pa(vd, wd + (od && od.letraMin ? 0.8 + od.letraMin * 0.716 : 2.4) * md, W(od, 1.8) * md, ha(ld.folha), "d2-marca-tx", "middle");
} else yd += pa(vd, wd + X(od, 1.0, 2.8) * md, W(od, 2.8) * md, ha(ld.rotulo || ""), "d2-marca-tx", "middle");
return '<g class="d2-p6-chamada' + (xd ? " d2-p6-chamada-circ" : "") + '" data-d2-vista="' + ha(ld.id) + '">' + yd + "</g>";
}
function sc(ld, md, nd) {
var od = md.escala / 1000, pd = "";
(ld || []).forEach(function (qd) {
if (!qd) return;
if (qd.tipo === "elevacao") pd += qc(qd, od, nd, md);
else if (qd.tipo === "chamada") pd += rc(qd, od, nd, md);
else if (qd.tipo === "corte" && qd.a && qd.b) pd += ua(qd, md, nd).replace('data-d2-corte="', 'data-d2-vista="');
else if (qd.tipo === "recorte") pd += '<rect x="' + ia(Math.min(qd.x0, qd.x1)) + '" y="' + ia(Math.min(qd.y0, qd.y1)) + '" width="' + ia(Math.abs(qd.x1 - qd.x0)) + '" height="' + ia(Math.abs(qd.y1 - qd.y0)) +
'" fill="none" stroke-width="' + nd.cota + '" ' + ka + oa([4, 1.5], od) + ' class="d2-p6-recorte"/>';
});
return '<g class="d2-p6-marcas">' + pd + "</g>";
}
function tc(ld, md, nd) {
var od = { x0: md.x, y0: md.y, x1: md.x + md.w, y1: md.y + md.h }, pd = 9 * nd;
function qd(rd, sd, td) { if (!isFinite(rd) || !isFinite(sd)) return; if (rd - td < od.x0) od.x0 = rd - td; if (rd + td > od.x1) od.x1 = rd + td; if (sd - td < od.y0) od.y0 = sd - td; if (sd + td > od.y1) od.y1 = sd + td; }
(ld || []).forEach(function (rd) {
if (!rd) return;
if (rd.tipo === "elevacao") qd(+rd.x, +rd.y, pd);
else if (rd.tipo === "chamada") { if (rd.forma === "circulo" && rd.circ) qd(rd.circ.cx + rd.circ.r * 0.7071 + 5 * nd, rd.circ.cy - rd.circ.r * 0.7071 - 5 * nd, 5 * nd); else qd(Math.max(rd.x0, rd.x1) + 7 * nd, Math.min(rd.y0, rd.y1) - 7 * nd, 5 * nd); qd(rd.x0, rd.y0, 0); qd(rd.x1, rd.y1, 0); }
else if (rd.tipo === "corte" && rd.a && rd.b) { qd(rd.a[0], rd.a[1], pd); qd(rd.b[0], rd.b[1], pd); }
else if (rd.tipo === "recorte") { qd(rd.x0, rd.y0, nd); qd(rd.x1, rd.y1, nd); }
});
return { x: od.x0, y: od.y0, w: od.x1 - od.x0, h: od.y1 - od.y0 };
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
cobertura: { cor: "#000000", traco: [6, 2.5, 1, 2.5], dxf: "TRACO-PONTO", rotulo: "Projeção da cobertura", seta: "PROJEÇÃO DA COBERTURA" },
janela: { cor: "#000000", traco: [2, 1.2], dxf: "PROJECAO", rotulo: "Projeção da janela", texto: "PROJEÇÃO DA JANELA", retangulo: true }
};
var Hc = 0.6;
function Ic(ld) { return Fc[String(ld || "").toUpperCase()] || null; }
function Jc(ld, md, nd, od) {
var pd = Lc(ld), qd = null; if (!pd.on) return null;
md = +md || 0;
(od || []).forEach(function (rd) { var sd = rd ? +rd.y : NaN; if (isFinite(sd) && sd > md + 0.05 && (qd == null || sd < qd)) qd = sd; });
if (qd == null) return 1e6;
qd += Hc;
return qd > nd + 0.01 ? Math.round(qd * 10000) / 10000 : null;
}
function Kc(ld) {
var md = {}; (ld || []).forEach(function (nd) { if (nd && nd.cat && Gc[nd.cat]) md[nd.cat] = 1; });
return ["laje", "cobertura", "janela"].filter(function (nd) { return md[nd]; });
}
function Lc(ld) {
ld = ld || {};
var md = +ld.altura;
return { on: ld.on !== false && ld.on !== "false" && ld.on !== 0,
modo: wc[ld.modo] ? ld.modo : "nivel",
altura: isFinite(md) && md > 0 ? Math.max(0.2, Math.min(50, Math.round(md * 1000) / 1000)) : Ec,
rotulo: xc[ld.rotulo] ? ld.rotulo : "fundo" };
}
function Mc(ld, md, nd, od) {
var pd = Lc(ld), qd = null; if (!pd.on) return null;
md = +md || 0;
if (pd.modo === "altura") qd = md + pd.altura;
else {
(od || []).forEach(function (rd) { var sd = rd ? +rd.y : NaN; if (isFinite(sd) && sd > md + 0.05 && (qd == null || sd < qd)) qd = sd; });
if (qd == null) qd = md + Ec;
}
return qd > nd + 0.01 ? Math.round(qd * 10000) / 10000 : null;
}
function Nc(ld, md, nd, od) {
var pd = 0.005;
if (ld <= nd + pd && md >= nd - pd) return "cortado";
if (md < nd) return "abaixo";
if (od != null && ld < od - pd) return "acima";
return "fora";
}
function Oc(ld, md, nd) {
var od = String(ld || "").toUpperCase();
md = +md || 0; nd = +nd || 0;
if (Math.max(md, nd) < 0.05) return false;
if (uc[od]) return true;
if (vc[od]) return od === "IFCPLATE" ? md >= 1.0 : (md >= 1.0 && md >= 3 * nd);
return false;
}
function Pc(ld) { var md = String(ld || "").toUpperCase(); return !!(uc[md] || vc[md]); }
function Qc(ld) {
var md = (ld || []).filter(function (td) { return td && isFinite(td[0]) && isFinite(td[1]); }).map(function (td) { return [td[0], td[1]]; });
md.sort(function (td, ud) { return td[0] - ud[0] || td[1] - ud[1]; });
var nd = [];
md.forEach(function (td) { if (!nd.length || Math.abs(nd[nd.length - 1][0] - td[0]) > 1e-9 || Math.abs(nd[nd.length - 1][1] - td[1]) > 1e-9) nd.push(td); });
if (nd.length < 3) return nd;
function od(td, ud, vd) { return (ud[0] - td[0]) * (vd[1] - td[1]) - (ud[1] - td[1]) * (vd[0] - td[0]); }
var pd = [], qd = [];
nd.forEach(function (td) { while (pd.length >= 2 && od(pd[pd.length - 2], pd[pd.length - 1], td) <= 1e-12) pd.pop(); pd.push(td); });
for (var rd = nd.length - 1; rd >= 0; rd--) { var sd = nd[rd]; while (qd.length >= 2 && od(qd[qd.length - 2], qd[qd.length - 1], sd) <= 1e-12) qd.pop(); qd.push(sd); }
pd.pop(); qd.pop();
return pd.concat(qd);
}
function Rc(ld) { var md = 0, nd = (ld || []).length; for (var od = 0, pd = nd - 1; od < nd; pd = od++) md += (ld[pd][0] + ld[od][0]) * (ld[pd][1] - ld[od][1]); return Math.abs(md / 2); }
function Sc(ld) {
if (!ld || !ld.length) return null;
if (ld.length < 3) {
var md = ld[0], nd = ld[ld.length - 1], od = nd[0] - md[0], pd = nd[1] - md[1], qd = Math.sqrt(od * od + pd * pd);
return { cx: (md[0] + nd[0]) / 2, cy: (md[1] + nd[1]) / 2, ux: qd > 1e-9 ? od / qd : 1, uy: qd > 1e-9 ? pd / qd : 0, L: qd, W: 0 };
}
var rd = null;
for (var sd = 0; sd < ld.length; sd++) {
var td = ld[sd], ud = ld[(sd + 1) % ld.length], vd = ud[0] - td[0], wd = ud[1] - td[1], xd = Math.sqrt(vd * vd + wd * wd);
if (xd < 1e-9) continue;
var yd = vd / xd, zd = wd / xd, Ad = Infinity, Bd = -Infinity, Cd = Infinity, Dd = -Infinity;
ld.forEach(function (Hd) { var Id = Hd[0] * yd + Hd[1] * zd, Jd = -Hd[0] * zd + Hd[1] * yd; if (Id < Ad) Ad = Id; if (Id > Bd) Bd = Id; if (Jd < Cd) Cd = Jd; if (Jd > Dd) Dd = Jd; });
var Ed = (Bd - Ad) * (Dd - Cd);
if (!rd || Ed < rd.A - 1e-12) rd = { A: Ed, ux: yd, uy: zd, s: (Ad + Bd) / 2, t: (Cd + Dd) / 2, Ls: Bd - Ad, Lt: Dd - Cd };
}
if (!rd) return null;
var Fd = rd.s * rd.ux - rd.t * rd.uy, Gd = rd.s * rd.uy + rd.t * rd.ux;
if (rd.Lt > rd.Ls) return { cx: Fd, cy: Gd, ux: -rd.uy, uy: rd.ux, L: rd.Lt, W: rd.Ls };
return { cx: Fd, cy: Gd, ux: rd.ux, uy: rd.uy, L: rd.Ls, W: rd.Lt };
}
function Tc(ld) {
if (!ld) return null;
var md = Qc(ld.pts), nd = Sc(md); if (!nd) return null;
var od = ld.cat && Gc[ld.cat] ? ld.cat : null;
if ((ld.forcar || od) ? Math.max(nd.L, nd.W) < 0.05 : !Oc(ld.t, nd.L, nd.W)) return null;
var pd = { u: String(ld.u || ""), t: String(ld.t || ""), eixo: { cx: ia(nd.cx), cy: ia(nd.cy), ux: ia(nd.ux), uy: ia(nd.uy), L: ia(nd.L), W: ia(nd.W) },
fundo: Math.round((+ld.fundo || 0) * 1000) / 1000, topo: Math.round((+ld.topo || 0) * 1000) / 1000, marca: String(ld.marca || "").slice(0, 24) };
if (od) {
pd.cat = od; pd.marca = "";
if (ld.segs && ld.segs.length && !Gc[od].retangulo) pd.segs = ld.segs.map(function (sd) { return [ia(sd[0]), ia(sd[1]), ia(sd[2]), ia(sd[3])]; });
else pd.pts = md.map(function (sd) { return [ia(sd[0]), ia(sd[1])]; });
return pd;
}
var qd = Rc(md), rd = +ld.areaBaixo || 0;
if (ld.segs && ld.segs.length && rd > 1e-6 && qd > rd * 1.15) pd.segs = ld.segs.map(function (sd) { return [ia(sd[0]), ia(sd[1]), ia(sd[2]), ia(sd[3])]; });
else pd.pts = md.map(function (sd) { return [ia(sd[0]), ia(sd[1])]; });
return pd;
}
function Uc(ld, md) {
md = md || {}; var nd = Math.floor((ld || []).length / 6); if (!nd) return [];
var od = Infinity, pd = Infinity, qd = -Infinity, rd = -Infinity, sd;
for (sd = 0; sd < nd * 6; sd += 2) { var td = ld[sd], ud = ld[sd + 1]; if (td < od) od = td; if (td > qd) qd = td; if (ud < pd) pd = ud; if (ud > rd) rd = ud; }
var vd = Math.max(qd - od, rd - pd); if (!(vd > 1e-6)) return [];
var wd = Math.max(+md.celula || 0.02, vd / (+md.maxCelulas || 1200));
var xd = Math.max(0, Math.round((md.abrir != null ? +md.abrir : 0) / wd)), yd = xd + 2;
od -= wd * yd; pd -= wd * yd; var zd = Math.ceil((qd - od) / wd) + yd + 2, Ad = Math.ceil((rd - pd) / wd) + yd + 2, Bd = new Uint8Array(zd * Ad);
for (var Cd = 0; Cd < nd; Cd++) {
var Dd = Cd * 6, Ed = [[ld[Dd], ld[Dd + 1]], [ld[Dd + 2], ld[Dd + 3]], [ld[Dd + 4], ld[Dd + 5]]];
var Fd = Math.min(Ed[0][1], Ed[1][1], Ed[2][1]), Gd = Math.max(Ed[0][1], Ed[1][1], Ed[2][1]);
var Hd = Math.max(0, Math.ceil((Fd - pd) / wd - 0.5)), Id = Math.min(Ad - 1, Math.floor((Gd - pd) / wd - 0.5));
for (var Jd = Hd; Jd <= Id; Jd++) {
var Kd = pd + (Jd + 0.5) * wd, Ld = Infinity, Md = -Infinity;
for (var Nd = 0; Nd < 3; Nd++) {
var Od = Ed[Nd], Pd = Ed[(Nd + 1) % 3];
if ((Od[1] <= Kd && Pd[1] >= Kd) || (Pd[1] <= Kd && Od[1] >= Kd)) {
if (Math.abs(Pd[1] - Od[1]) < 1e-12) { Ld = Math.min(Ld, Od[0], Pd[0]); Md = Math.max(Md, Od[0], Pd[0]); }
else { var Qd = Od[0] + (Kd - Od[1]) * (Pd[0] - Od[0]) / (Pd[1] - Od[1]); if (Qd < Ld) Ld = Qd; if (Qd > Md) Md = Qd; }
}
}
if (Md < Ld) continue;
var Rd = Math.max(0, Math.ceil((Ld - od) / wd - 0.5)), Sd = Math.min(zd - 1, Math.floor((Md - od) / wd - 0.5));
for (var Td = Rd; Td <= Sd; Td++) Bd[Jd * zd + Td] = 1;
}
}
if (xd > 0) {
var Ud = new Uint8Array(zd * Ad), Vd, Wd, Xd, Yd, Zd = xd;
var _d = function (he, ie, je, ke) {
for (Xd = 0; Xd < Ad; Xd++) for (Wd = 0; Wd < zd; Wd++) {
Yd = ke ? 1 : 0;
for (Vd = -Zd; Vd <= Zd; Vd++) {
var le = je ? Wd + Vd : Wd, me = je ? Xd : Xd + Vd, ne = (le < 0 || me < 0 || le >= zd || me >= Ad) ? 0 : he[me * zd + le];
if (ke) { if (!ne) { Yd = 0; break; } } else if (ne) { Yd = 1; break; }
}
ie[Xd * zd + Wd] = Yd;
}
};
Zd = 1; _d(Bd, Ud, true, false); _d(Ud, Bd, false, false); _d(Bd, Ud, true, true); _d(Ud, Bd, false, true);
Zd = xd;
_d(Bd, Ud, true, true); _d(Ud, Bd, false, true);
_d(Bd, Ud, true, false); _d(Ud, Bd, false, false);
}
function $d(he, ie) { return he >= 0 && ie >= 0 && he < zd && ie < Ad && Bd[ie * zd + he] === 1; }
var ae = {}, be = function (he, ie) { return he + "," + ie; };
function ce(he, ie, je, ke) { var le = be(he, ie); (ae[le] = ae[le] || []).push([je, ke]); }
for (var de = 0; de < Ad; de++) for (var ee = 0; ee < zd; ee++) {
if (!$d(ee, de)) continue;
if (!$d(ee, de - 1)) ce(ee, de, ee + 1, de);
if (!$d(ee + 1, de)) ce(ee + 1, de, ee + 1, de + 1);
if (!$d(ee, de + 1)) ce(ee + 1, de + 1, ee, de + 1);
if (!$d(ee - 1, de)) ce(ee, de + 1, ee, de);
}
var fe = [], ge = wd * (+md.tolCelulas || 1.5);
Object.keys(ae).forEach(function (he) {
while (ae[he] && ae[he].length) {
var ie = he.split(",").map(Number), je = ie, ke = [], le = 0;
do {
ke.push([od + je[0] * wd, pd + je[1] * wd]);
var me = ae[be(je[0], je[1])]; if (!me || !me.length) break;
je = me.pop();
} while ((je[0] !== ie[0] || je[1] !== ie[1]) && ++le < 2e6);
Object.keys(ae).forEach(function (oe) { if (ae[oe] && !ae[oe].length) delete ae[oe]; });
if (ke.length >= 4) { var ne = Vc(ke, ge); if (ne.length >= 3 && Math.abs(Rc(ne)) > wd * wd * 4) fe.push(ne); }
}
});
fe.sort(function (he, ie) { return Math.abs(Rc(ie)) - Math.abs(Rc(he)); });
return fe;
}
function Vc(ld, md) {
var nd = ld.length, od = 0, pd = 0, qd = -1, rd;
for (rd = 1; rd < nd; rd++) { var sd = Math.pow(ld[rd][0] - ld[0][0], 2) + Math.pow(ld[rd][1] - ld[0][1], 2); if (sd > qd) { qd = sd; pd = rd; } }
function td(vd, wd, xd) {
var yd = ld[vd], zd = ld[wd % nd], Ad = zd[0] - yd[0], Bd = zd[1] - yd[1], Cd = Math.sqrt(Ad * Ad + Bd * Bd) || 1e-12, Dd = -1, Ed = -1;
for (var Fd = vd + 1; Fd < wd; Fd++) { var Gd = ld[Fd % nd], Hd = Math.abs((Gd[0] - yd[0]) * Bd - (Gd[1] - yd[1]) * Ad) / Cd; if (Hd > Ed) { Ed = Hd; Dd = Fd; } }
if (Ed > md && Dd > 0) { td(vd, Dd, xd); td(Dd, wd, xd); } else xd.push(yd);
}
var ud = []; td(od, pd, ud); td(pd, nd, ud);
return ud.map(function (vd) { return [ia(vd[0]), ia(vd[1])]; });
}
var Wc = [], Xc = { acertos: 0, erros: 0 };
function Yc(ld, md, nd, od) {
var pd = ld.length, qd = 5381, rd = 7919, sd, td;
for (sd = 0; sd < pd; sd++) {
td = Math.round(ld[sd] * 1e6) | 0;
qd = (qd * 31 + td) | 0;
rd = (rd * 1000003 + td + sd) | 0;
}
return pd + "|" + qd + "|" + rd + "|" + String(md) + "|" + (+nd) + "|" + (+od);
}
function Zc(ld, md) {
if (!ld || !md || ld.length !== md.length) return false;
for (var nd = 0; nd < ld.length; nd++) if (ld[nd] !== md[nd]) return false;
return true;
}
function _c(ld, md, nd, od) {
var pd = Yc(ld, md, nd, od), qd;
for (qd = 0; qd < Wc.length; qd++) if (Wc[qd].ch === pd && Zc(Wc[qd].t, ld)) { Xc.acertos++; return Wc[qd].js === null ? null : JSON.parse(Wc[qd].js); }
Xc.erros++;
var rd = $c(ld, md, nd, od);
Wc.push({ ch: pd, t: Array.prototype.slice.call(ld), js: rd ? JSON.stringify(rd) : null }); if (Wc.length > 4) Wc.shift();
return rd;
}
function $c(ld, md, nd, od) {
var pd = Uc(ld, { abrir: 0.10 }); if (!pd.length) return null;
var qd = [], rd = [];
pd.forEach(function (td) { for (var ud = 0; ud < td.length; ud++) { var vd = td[ud], wd = td[(ud + 1) % td.length]; qd.push([vd[0], vd[1], wd[0], wd[1]]); rd.push(vd); } });
var sd = Tc({ u: md || "cobertura", t: "IFCROOF", pts: rd, segs: qd, fundo: nd, topo: od, cat: "cobertura" });
if (sd) sd.lacos = pd.length;
return sd;
}
function ad(ld, md, nd, od, pd, qd) {
var rd = ld.segs || [], sd = null, td = 0, ud = -1e9, vd = 0, wd = 0, xd = 0;
rd.forEach(function (Vd) { vd += Vd[0]; wd += Vd[1]; xd++; });
if (!xd) return ""; vd /= xd; wd /= xd;
var yd = 0, zd = 0;
rd.forEach(function (Vd) {
var Wd = Math.sqrt(Math.pow(Vd[2] - Vd[0], 2) + Math.pow(Vd[3] - Vd[1], 2)); if (Wd < 6 * nd) return;
var Xd = -(Vd[3] - Vd[1]) / Wd, Yd = (Vd[2] - Vd[0]) / Wd, Zd = (Vd[0] + Vd[2]) / 2, _d = (Vd[1] + Vd[3]) / 2;
if ((Zd - vd) * Xd + (_d - wd) * Yd < 0) { Xd = -Xd; Yd = -Yd; }
var $d = (Yd > 0.5 ? 2 : Xd > 0.5 ? 1 : 0) * 1e6 + Wd;
if ($d > ud) { ud = $d; sd = Vd; td = Wd; yd = Xd; zd = Yd; }
});
if (!sd) return "";
var Ad = (sd[2] - sd[0]) / td, Bd = (sd[3] - sd[1]) / td, Cd = yd, Dd = zd;
var Ed = sd[0] + (sd[2] - sd[0]) * 0.3, Fd = sd[1] + (sd[3] - sd[1]) * 0.3;
if (Ad < 0) { Ad = -Ad; Bd = -Bd; }
var Gd = 7 * nd, Hd = Ed + Cd * Gd + Ad * Gd * 0.6, Id = Fd + Dd * Gd + Bd * Gd * 0.6;
var Jd = Hd >= Ed ? 1 : -1, Kd = String(md.seta).length * od * 0.62, Ld = Hd + Jd * (Kd + 1.5 * nd);
var Md = 2.2 * nd, Nd = 0.8 * nd, Od = Ed - Hd, Pd = Fd - Id, Qd = Math.sqrt(Od * Od + Pd * Pd) || 1; Od /= Qd; Pd /= Qd;
var Rd = Ed - Od * Md - Pd * Nd, Sd = Fd - Pd * Md + Od * Nd, Td = Ed - Od * Md + Pd * Nd, Ud = Fd - Pd * Md - Od * Nd;
return '<g class="d2-acima-seta" data-d2-proj-seta="' + ld.cat + '"><path d="M' + ia(Ed) + " " + ia(Fd) + "L" + ia(Hd) + " " + ia(Id) + "L" + ia(Ld) + " " + ia(Id) + '" fill="none" stroke="' + pd + '" stroke-width="' + (+qd || 1) + '" ' + ka + "/>" +
'<path d="M' + ia(Ed) + " " + ia(Fd) + "L" + ia(Rd) + " " + ia(Sd) + "L" + ia(Td) + " " + ia(Ud) + 'Z" fill="' + pd + '" stroke="none"/>' +
pa(Jd > 0 ? Hd + 0.8 * nd : Hd - 0.8 * nd, Id - 0.8 * nd, od, ha(md.seta), "d2-acima-tx d2-proj-seta-tx", Jd > 0 ? "start" : "end", 0, ' style="fill:' + pd + '"') + "</g>";
}
function bd(ld, md) {
var nd = xc[md] ? md : "fundo"; if (nd === "nenhum") return "";
var od = [];
if (ld.marca) od.push(ld.marca);
if (nd === "fundo" || nd === "ambos") od.push("fundo " + _(+ld.fundo || 0));
if (nd === "topo" || nd === "ambos") od.push("topo " + _(+ld.topo || 0));
return od.join(" · ");
}
var cd = { fina: 0.13, media: 0.18, grossa: 0.25 };
function dd(ld, md, nd, od, pd) {
var qd = nd * 0.62 * od / 2, rd = Math.abs(Math.cos(pd)), sd = Math.abs(Math.sin(pd)), td = qd * rd + od * 0.45 * sd, ud = qd * sd + od * 0.45 * rd, vd = ld + Math.sin(pd) * od * 0.36, wd = md - Math.cos(pd) * od * 0.36;
return [vd - td, wd - ud, vd + td, wd + ud];
}
function ed(ld, md) {
var nd = [];
(md || []).forEach(function (od, pd) { var qd = wa(ld[pd].off); od.caixas.forEach(function (rd) { nd.push([rd[0] + qd.dx, rd[1] + qd.dz, rd[2] + qd.dx, rd[3] + qd.dz]); }); });
return nd;
}
var fd = 50, gd = "#6b7178", hd = "var(--d2-t-piso,#6b7178)";
function id(ld, md, nd, od, pd, qd) {
var rd = md.escala / 1000, sd = oa(yc, rd), td = nd.vista, ud = ' data-mm="' + (cd[md.pena] || 0.18) + '"';
if (pd && pd.penas) { var vd = Yb(pd.penas, Cc, md); td = Zb(vd, pd.penas); ud = ' data-mm="' + vd + '"'; }
var wd = md.grafico ? gd : Ac, xd = md.grafico ? hd : Bc;
var yd = "", zd = "", Ad = W(md, zc) * rd, Bd = md.letraMin ? W(md, 2.5) * rd : Ad * 1.25;
(ld || []).forEach(function (Cd) {
if (!Cd) return;
var Dd = "";
if (Cd.segs && Cd.segs.length) Cd.segs.forEach(function (Rd) { Dd += "M" + ia(Rd[0]) + " " + ia(Rd[1]) + "L" + ia(Rd[2]) + " " + ia(Rd[3]); });
else if (Cd.pts && Cd.pts.length >= 2) Dd = ja(Cd.pts, Cd.pts.length > 2);
if (!Dd) return;
var Ed = Cd.cat ? Gc[Cd.cat] : null, Fd = Ed ? (md.grafico ? wd : Ed.cor) : (Cd.cor && /^#[0-9a-fA-F]{6}$/.test(Cd.cor) ? Cd.cor : (md.grafico ? wd : null));
yd += '<path d="' + Dd + '" fill="none" stroke="' + (Fd || wd) + '" class="d2-acima-l' + (Ed ? " d2-acima-" + Cd.cat : "") + '" data-d2-acima="' + ha(Cd.u) + '"' + (Ed ? ' data-d2-proj="' + Cd.cat + '"' : "") + ud + ' stroke-width="' + td + '" ' + ka + (Ed ? oa(Ed.traco, rd) : sd) + (Fd ? ' style="stroke:' + (Ed || Fd === wd ? xd : Fd) + '"' : "") + "/>";
if (Ed && Ed.seta && Cd.segs && Cd.lacos) { zd += ad(Cd, Ed, rd, Bd, xd, td); return; }
if (Ed && !Ed.texto) return;
var Gd = Ed ? Ed.texto : bd(Cd, od), Hd = Cd.eixo; if (!Gd || !Hd) return;
if (!Ed && (md.letraMin || md.grafico) && md.escala > fd) return;
if (Ed && md.grafico && Gd.length * Ad * 0.56 > (+Hd.L || 0) + 2 * rd) return;
var Id = Math.atan2(Hd.uy, Hd.ux) * 180 / Math.PI; if (Id > 90.001) Id -= 180; if (Id <= -89.999) Id += 180;
var Jd = Id * Math.PI / 180, Kd = Math.cos(Jd), Ld = Math.sin(Jd), Md = -Ld, Nd = Kd, Od = (+Hd.W || 0) / 2 + 1.0 * rd + Ad * 0.8;
var Pd = function (Rd) { var Sd = dd(Hd.cx + Md * Rd, Hd.cy + Nd * Rd, Gd.length, Ad, Jd); return (qd || []).some(function (Td) { return Sd[0] < Td[2] && Td[0] < Sd[2] && Sd[1] < Td[3] && Td[1] < Sd[3]; }); };
if (Pd(Od)) { var Qd = -((+Hd.W || 0) / 2 + 1.0 * rd + Ad * 0.1); if (!Pd(Qd)) Od = Qd; }
zd += pa(Hd.cx + Md * Od, Hd.cy + Nd * Od, Ad, ha(Gd), "d2-acima-tx", "middle", Math.abs(Id) > 1e-6 ? ia(Id) : 0,
md.letraMin ? ' data-d2-peca="' + [Hd.cx, Hd.cy, Hd.ux, Hd.uy, Hd.L, Hd.W].map(function (Rd) { return ia(+Rd || 0); }).join(" ") + '"' : "");
});
if (!yd) return "";
return '<g class="d2-acima' + (md.grafico ? " d2-acima-cz" : "") + '">' + yd + (zd ? '<g class="d2-acima-rot" fill="' + wd + '">' + zd + "</g>" : "") + "</g>";
}
var jd = { TIPOS: uc, MODOS: wc, ROTULOS: xc, TRACO_MM: yc, TRACO_PX: Dc, TEXTO_MM: zc, PENA_RA: Cc, COR: Ac, PAPEL_MM: cd,
PROJ: Fc, PROJ_ESTILO: Gc, projCat: Ic, topoCob: Jc, projPresentes: Kc, svgLegenda: Mb,
cfg: Lc, topo: Mc, classificar: Nc, elegivel: Oc, tipoPode: Pc, casco: Qc, area: Rc, retMin: Sc, peca: Tc, cobertura: _c, coberturaStat: function () { return Xc; }, coberturaMemoLimpar: function () { Wc.length = 0; Xc.acertos = 0; Xc.erros = 0; }, contornoDeTriangulos: Uc, texto: bd, svg: id };
var kd = {
ESTILOS_VISTA: G, FASE_SVG: nb, Acima: jd, TRACO_PX_POR_MM: la, tracoPx: ma, tracoAttr: na, tracoK: oa,
PENAS: b, FATOR_PENA: c, fatorPena: d, CONVENCOES: D, CONV_REFORMA: E, CONV_CD: F, PREENCHIMENTOS: e, MARCAS_COTA: z, UNIDADES: A, ESCALAS: B, ESQUEMAS: C,
estiloPadrao: U, normEstilo: V, svgEleRef: Sb,
fmtNum: Y, fmtMedida: Z, fmtCota: _, agrupar: $,
caixa: ba, PALETA_COTA: w, opcoesCor: x, escolherCor: y, cotas: ga, niveisDaVista: La, layoutNiveis: Ma, chaveNivel: Ka, svg: Va, svgWoodFrame: mb, bordasCamadas: $a, PAREDES_FOLHA: i, paredeFolha: q, paredeDaChave: r, camadasFolha: u, fechaFrestas: eb, PASSO_RISCO: m, pontosPorta: rb, arcoPorta: sb, proximaLetra: Ub, escalaQueCabe: Tb, cotaAlinhada: ra,
DENTRO_DO_COMODO: Ab,
P6: { corDeCorte: ec, colunaEscala: Wb, penaMm: Xb, penaEf: Yb, px: Zb, traco: _b, corpo: pc, marcas: sc, caixa: tc, padrao: hc, paredes: oc }
};
a.Desenho2D = kd;
if (typeof module !== "undefined" && module.exports) module.exports = kd;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
