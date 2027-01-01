/*RA:7a928b9657f00ebc3d205289be64113c:506c4b07372ee812c209edbb0b0f81d6*/
(function (a) {
"use strict";
var b = {
fina: { rotulo: "Fina", corte: 1.32, vista: 0.5, cota: 0.5, marca: 0.5 },
media: { rotulo: "Média", corte: 1.89, vista: 0.68, cota: 0.68, marca: 0.68 },
grossa: { rotulo: "Grossa", corte: 2.65, vista: 0.95, cota: 0.95, marca: 0.95 }
};
var c = { fina: 0.7, media: 1, grossa: 1.4 };
function d(pd) { return c[pd] || 1; }
var e = {
hachura: "Hachura diagonal 45°", cruzada: "Hachura cruzada", concreto: "Concreto (pontos e triângulos)", tijolo: "Tijolo",
cinza: "Cinza sólido", preto: "Preto sólido", vazio: "Branco (vazio, só contorno)", solido: "Sólido escuro"
};
var f = { solido: "#3a3a3a", preto: "#111111", cinza: "#cfd3d8" };
var g = { hachura: "d2-hach", cruzada: "d2-hach-x", concreto: "d2-hach-c", tijolo: "d2-hach-t" };
function h(pd, qd) {
var rd = "#000000", sd = function (td) { return ja(td * qd); };
if (pd === "cruzada") return '<pattern id="d2-hach-x" patternUnits="userSpaceOnUse" width="' + sd(2.4) + '" height="' + sd(2.4) + '" patternTransform="rotate(45)">' +
'<line x1="0" y1="0" x2="0" y2="' + sd(2.4) + '" stroke="' + rd + '" stroke-width="' + sd(0.16) + '"/><line x1="0" y1="0" x2="' + sd(2.4) + '" y2="0" stroke="' + rd + '" stroke-width="' + sd(0.16) + '"/></pattern>';
if (pd === "concreto") return '<pattern id="d2-hach-c" patternUnits="userSpaceOnUse" width="' + sd(4) + '" height="' + sd(4) + '">' +
'<circle cx="' + sd(0.9) + '" cy="' + sd(1.1) + '" r="' + sd(0.22) + '" fill="' + rd + '"/><circle cx="' + sd(3.1) + '" cy="' + sd(3) + '" r="' + sd(0.18) + '" fill="' + rd + '"/>' +
'<polygon points="' + sd(2.5) + "," + sd(0.5) + " " + sd(3.4) + "," + sd(1.5) + " " + sd(1.9) + "," + sd(1.6) + '" fill="none" stroke="' + rd + '" stroke-width="' + sd(0.14) + '"/>' +
'<polygon points="' + sd(0.6) + "," + sd(2.6) + " " + sd(1.5) + "," + sd(2.4) + " " + sd(1.1) + "," + sd(3.5) + '" fill="none" stroke="' + rd + '" stroke-width="' + sd(0.14) + '"/></pattern>';
if (pd === "tijolo") return '<pattern id="d2-hach-t" patternUnits="userSpaceOnUse" width="' + sd(4) + '" height="' + sd(2.4) + '">' +
'<line x1="0" y1="0" x2="' + sd(4) + '" y2="0" stroke="' + rd + '" stroke-width="' + sd(0.14) + '"/><line x1="0" y1="' + sd(1.2) + '" x2="' + sd(4) + '" y2="' + sd(1.2) + '" stroke="' + rd + '" stroke-width="' + sd(0.14) + '"/>' +
'<line x1="0" y1="0" x2="0" y2="' + sd(1.2) + '" stroke="' + rd + '" stroke-width="' + sd(0.14) + '"/><line x1="' + sd(2) + '" y1="' + sd(1.2) + '" x2="' + sd(2) + '" y2="' + sd(2.4) + '" stroke="' + rd + '" stroke-width="' + sd(0.14) + '"/></pattern>';
return "";
}
var i = {
cinza: { rotulo: "Cinza com hachura fina", alv: "#dcdcdc", risco: "#a6a6a6", conc: "#9a9a9a", alvMt: "#efefef", concMt: "#d9d9d9" },
lisa: { rotulo: "Cinza liso", alv: "#c9c9c9", risco: null, conc: "#858585", alvMt: "#ebebeb", concMt: "#d9d9d9" },
preta: { rotulo: "Preto cheio", alv: "#1c1c1c", risco: null, conc: "#1c1c1c", alvMt: "#c4c4c4", concMt: "#c4c4c4" },
branca: { rotulo: "Branca com hachura fina", alv: "#ffffff", risco: "#5a5a5a", conc: "#a6a6a6", alvMt: "#ffffff", concMt: "#e2e2e2" }
};
var j = { alvenaria: 1, bloco: 1, celular: 1 }, k = { concreto: 1 }, l = { argamassa: 1, ceramica: 1 }, m = 1.6 , n = 0.13, o = 50, p = 25;
function q(pd, qd, rd) {
var sd = pd && i[pd.parede]; if (!sd) return null;
if (k[qd]) return { cor: rd ? sd.concMt : sd.conc, risco: null };
if (!j[qd]) return null;
return { cor: rd ? sd.alvMt : sd.alv, risco: !rd && sd.risco && pd.escala <= o ? sd.risco : null };
}
function r(pd, qd, rd, sd) {
if (!rd || rd.corCat || rd.corPreench || O(qd).cam) return null; if (qd.corteForcado && /wall|parede/i.test(sd)) return null;
return q(qd, rd.preench, rd.meioTom || (pd.tipo === "planta" && !/column|pilar|wall/i.test(sd)));
}
function s(pd) { return pd.risco ? "url(#d2-nm-alv)" : pd.cor; }
function t(pd, qd) {
var rd = q(pd, "alvenaria"); if (!rd || !rd.risco) return "";
var sd = ja(m * qd);
return '<pattern id="d2-nm-alv" patternUnits="userSpaceOnUse" width="' + sd + '" height="' + sd + '" patternTransform="rotate(45)"><rect width="' + sd + '" height="' + sd + '" fill="' + rd.cor + '"/>' +
'<line x1="0" y1="0" x2="0" y2="' + sd + '" stroke="' + rd.risco + '" stroke-width="' + ja(n * qd) + '" style="stroke:' + rd.risco + '"/></pattern>' +
'<pattern id="d2-nm-alv-s" patternUnits="userSpaceOnUse" width="' + sd + '" height="' + sd + '" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="' + sd + '" stroke="' + rd.risco + '" stroke-width="' + ja(n * qd) + '" style="stroke:' + rd.risco + '"/></pattern>';
}
function u(pd, qd) {
if (!qd || !i[qd.parede] || O(qd).cam) return null;
var rd = { resto: [], corpos: [], uniao: [] };
pd.forEach(function (sd) {
var td = (sd.itens || []).filter(function (wd) { return wd.k === "camada" && wd.hach !== "fino"; }), ud = null;
td.forEach(function (wd) { if (!ud && (j[wd.hach] || k[wd.hach])) ud = k[wd.hach] ? "concreto" : "alvenaria"; });
if (!ud || !td.every(function (wd) { return j[wd.hach] || k[wd.hach] || l[wd.hach]; })) { rd.resto.push(sd); rd.uniao.push(sd); return; }
var vd = qd.escala > p;
td.forEach(function (wd) { if (vd || !l[wd.hach]) rd.corpos.push({ id: sd.id, mat: l[wd.hach] || j[wd.hach] ? (l[wd.hach] ? ud : "alvenaria") : "concreto", pts: wd.pts }); });
if (!vd) rd.resto.push({ id: sd.id, camadas: sd.camadas, itens: (sd.itens || []).filter(function (wd) { return !(j[wd.hach] || k[wd.hach]); }) });
rd.uniao.push({ itens: td.map(function (wd) { var xd = {}; Object.keys(wd).forEach(function (yd) { xd[yd] = wd[yd]; }); if (vd) { xd.camada = "corpo"; xd.hach = ud; } return xd; }) });
});
if (qd.escala > p) hb(rd);
return rd;
}
function v(pd) { return f[pd] || (g[pd] ? "url(#" + g[pd] + ")" : "none"); }
var w = [["", "Padrão (preto)"], ["#111111", "Preto"], ["#d00000", "Vermelho"], ["#0b5fff", "Azul"], ["#1f8a3b", "Verde"]];
function x(pd) {
var qd = w.map(function (sd) { return { id: sd[0], rotulo: sd[1] }; }), rd = String(pd || "").toLowerCase();
if (rd && !qd.some(function (sd) { return sd.id === rd; })) qd.push({ id: rd, rotulo: "Personalizada (" + rd + ")" });
return qd;
}
function y(pd, qd) {
if (typeof document === "undefined") return false;
var rd = document.createElement("input"); rd.type = "color"; rd.value = /^#[0-9a-fA-F]{6}$/.test(String(pd || "")) ? pd : "#d00000";
rd.style.cssText = "position:fixed;left:-100px;top:-100px;opacity:0";
rd.addEventListener("change", function () { try { qd(String(rd.value).toLowerCase()); } finally { if (rd.parentNode) rd.parentNode.removeChild(rd); } });
rd.addEventListener("blur", function () { setTimeout(function () { if (rd.parentNode) rd.parentNode.removeChild(rd); }, 400); });
document.body.appendChild(rd); rd.click(); return true;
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
function O(pd) { var qd = (pd && G[pd.estiloVista]) || {}; if (pd && pd.visual) return qd.piso ? { piso: 1 } : {}; return pd && pd.revit ? P(qd, pd.revit) : qd; }
function P(pd, qd) { var rd = {}; Object.keys(pd).forEach(function (sd) { if (sd !== "cota" && (sd !== "cam" || +qd === 2)) rd[sd] = pd[sd]; }); return rd; }
var Q = null, R = 1;
function S() {
if (a.BimVisual) return a.BimVisual;
if (typeof window === "undefined" && typeof require === "function") { try { return require("./bimvisual.js"); } catch (pd) { return null; } }
return null;
}
function T(pd) { var qd = pd && pd.visual ? S() : null; var rd = qd && qd.ler ? qd.ler(pd.visual, pd.visualTipo, pd.visualTudo) : null; return rd && +pd.letraMin > 0 ? qd.comLetra(rd, +pd.letraMin) : rd; }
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
function W(pd) {
var qd = V(), rd = {};
Object.keys(qd).forEach(function (vd) { rd[vd] = (pd && pd[vd] != null) ? pd[vd] : qd[vd]; });
if (!b[rd.pena]) rd.pena = "media";
if (!e[rd.preenchimento]) rd.preenchimento = "hachura";
if (!z[rd.marcaCota]) rd.marcaCota = "obliquo";
if (!A[rd.unidade]) rd.unidade = "m";
rd.escala = Math.max(1, +rd.escala || 50);
rd.textoCota = Math.max(1, Math.min(6, +rd.textoCota || 3));
rd.casas = Math.max(0, Math.min(3, Math.round(+rd.casas)));
if (isNaN(rd.casas)) rd.casas = 2;
rd.cotas = !!rd.cotas; rd.cotaParcial = !!rd.cotaParcial; rd.niveis = !!rd.niveis; rd.marcasCorte = !!rd.marcasCorte; rd.titulo = !!rd.titulo;
rd.identAmbiente = rd.identAmbiente !== false && rd.identAmbiente !== "false";
if (!C[rd.esquemaCores]) rd.esquemaCores = "nenhum";
if (!D[rd.convencao]) rd.convencao = "padrao";
if (rd.convencao === "padrao") delete rd.convencao;
if (pd && +pd.letraMin > 0) { rd.letraMin = Math.min(6, +pd.letraMin); rd.textoCota = Math.max(rd.textoCota, rd.letraMin); }
if (pd && i[pd.parede]) rd.parede = pd.parede;
if (pd && +pd.afastaCota > 0) { rd.afastaCota = +pd.afastaCota; rd.penaCotaMm = +pd.penaCotaMm || 0.18; rd.penaTiqueMm = +pd.penaTiqueMm || 0.18; }
if (pd && pd.revit) rd.revit = +pd.revit === 2 ? 2 : 1;
if (pd && pd.grafico) rd.grafico = 1;
rd.corteForcado = rd.corteForcado === true || rd.corteForcado === "true"; if (!rd.corteForcado) delete rd.corteForcado;
rd.corCotas = /^#[0-9a-fA-F]{6}$/.test(String(rd.corCotas || "")) ? String(rd.corCotas).toLowerCase() : ""; if (!rd.corCotas) delete rd.corCotas;
rd.niveisOcultos = Array.isArray(rd.niveisOcultos) ? rd.niveisOcultos.filter(function (vd) { return typeof vd === "string" && vd; }).slice(0, 400) : []; if (!rd.niveisOcultos.length) delete rd.niveisOcultos;
if (pd && G[pd.estiloVista]) rd.estiloVista = pd.estiloVista;
if (pd && pd.estiloEscolhido === true) rd.estiloEscolhido = true;
if (pd && (pd.caimentoTelha === true || pd.caimentoTelha === false)) rd.caimentoTelha = pd.caimentoTelha;
if (pd && (pd.blocosPlanta === "1" || pd.blocosPlanta === "2" || pd.blocosPlanta === "12")) rd.blocosPlanta = pd.blocosPlanta;
if (pd && (pd.blocosCotas === true || pd.blocosCotas === "sim")) rd.blocosCotas = true;
if (pd && (pd.blocosGraute === true || pd.blocosGraute === "sim")) rd.blocosGraute = true;
if (pd && (pd.telaAmarracao === false || pd.telaAmarracao === "nao")) rd.telaAmarracao = false;
if (pd && (pd.alvMontagem === true || pd.alvMontagem === "true" || pd.alvMontagem === "sim")) rd.alvMontagem = true;
if (pd && (pd.marcaEsquadrias === true || pd.marcaEsquadrias === false)) rd.marcaEsquadrias = pd.marcaEsquadrias;
if (pd && (pd.setaEscoamento === true || pd.setaEscoamento === false)) rd.setaEscoamento = pd.setaEscoamento;
if (pd && (pd.cotaFundo === true || pd.cotaFundo === false)) rd.cotaFundo = pd.cotaFundo;
if (pd && pd.visual) {
var sd = S();
if (sd && sd.existe(pd.visual)) {
rd.visual = pd.visual; rd.visualTipo = { planta: 1, corte: 1, elevacao: 1 }[pd.visualTipo] ? pd.visualTipo : "planta"; if (pd.visualTudo === true) rd.visualTudo = true; if (pd.visualCotas === true || pd.visualCotas === false) rd.visualCotas = pd.visualCotas;
var td = sd.ler(rd.visual, rd.visualTipo), ud = "visual:" + rd.visual; i[ud] = sd.parede(td); rd.parede = ud; rd.grafico = 1; delete rd.corteForcado;
rd.corCotas = td.cota.cor; rd.marcaCota = td.cota.marca; rd.textoCota = Math.max(td.cota.texto, rd.letraMin || 0); if (td.cota.unidade) { rd.unidade = td.cota.unidade; rd.casas = td.cota.casas != null ? td.cota.casas : rd.casas; }
if (!(rd.visualCotas != null ? rd.visualCotas : td.cota.ver)) rd.cotas = false; if (!(rd.visualCotas != null ? rd.visualCotas : td.nivel.ver)) rd.niveis = false;
}
}
["eleComoProjeto", "eleEletrodutos", "eleFiacao", "eleTextos"].forEach(function (vd) { if (pd && (pd[vd] === true || pd[vd] === false)) rd[vd] = pd[vd]; });
return rd;
}
function X(pd, qd) { return pd && pd.letraMin > qd ? pd.letraMin : qd; }
function Y(pd, qd, rd) { return pd && pd.letraMin > rd ? pd.letraMin * 0.358 : qd; }
function Z(pd, qd) {
var rd = (Math.round(pd * Math.pow(10, qd)) / Math.pow(10, qd)).toFixed(qd);
var sd = rd.charAt(0) === "-"; if (sd) rd = rd.slice(1);
var td = rd.split("."), ud = td[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (sd ? "-" : "") + ud + (td[1] ? "," + td[1] : "");
}
function _(pd, qd) {
var rd = W(qd);
var sd = rd.unidade === "cm" ? Z(pd * 100, rd.casas > 1 ? 0 : rd.casas) : rd.unidade === "mm" ? Z(pd * 1000, 0) : Z(pd, rd.casas);
return rd.revit ? sd.replace(/\./g, "") : sd;
}
function $(pd) { return (pd > 0.0005 ? "+" : pd < -0.0005 ? "" : "±") + Z(Math.abs(pd) < 0.0005 ? 0 : pd, 2); }
function aa(pd, qd) {
var rd = pd.slice().sort(function (ud, vd) { return ud - vd; }), sd = [], td = [];
rd.forEach(function (ud) {
if (td.length && ud - td[td.length - 1] > qd) { sd.push(ba(td)); td = []; }
td.push(ud);
});
if (td.length) sd.push(ba(td));
return sd;
}
function ba(pd) { var qd = 0; pd.forEach(function (rd) { qd += rd; }); return qd / pd.length; }
function ca(pd) {
var qd = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
function rd(sd, td) { if (sd < qd.x0) qd.x0 = sd; if (sd > qd.x1) qd.x1 = sd; if (td < qd.y0) qd.y0 = td; if (td > qd.y1) qd.y1 = td; }
(pd.cortes || []).forEach(function (sd) { (sd.pts || []).forEach(function (td) { rd(td[0], td[1]); }); });
(pd.linhas || []).forEach(function (sd) { rd(sd[0], sd[1]); rd(sd[2], sd[3]); });
(pd.portas || []).forEach(function (sd) { sb(sd).forEach(function (td) { rd(td[0], td[1]); }); });
(pd.acima || []).forEach(function (sd) {
if (!sd) return;
(sd.pts || []).forEach(function (td) { rd(td[0], td[1]); });
(sd.segs || []).forEach(function (td) { rd(td[0], td[1]); rd(td[2], td[3]); });
});
if (qd.x0 === Infinity) return null;
return qd;
}
function da(pd, qd, rd, sd) {
var td = [], ud = rd ? (ca({ cortes: pd.cortes }) || ca(pd)) : null, vd = sd || 0.8;
(pd.cortes || []).forEach(function (wd) {
if (ud) {
var xd = Infinity, yd = -Infinity, zd = Infinity, Ad = -Infinity;
(wd.pts || []).forEach(function (Kd) { if (Kd[0] < zd) zd = Kd[0]; if (Kd[0] > Ad) Ad = Kd[0]; if (Kd[1] < xd) xd = Kd[1]; if (Kd[1] > yd) yd = Kd[1]; });
if (rd === "cima" && xd > ud.y0 + vd) return;
if (rd === "baixo" && yd < ud.y1 - vd) return;
if (rd === "esq" && zd > ud.x0 + vd) return;
if (rd === "dir" && Ad < ud.x1 - vd) return;
}
var Bd = wd.pts || [], Cd = Bd.length, Dd = wd.fechado ? Cd : Cd - 1;
for (var Ed = 0; Ed < Dd; Ed++) {
var Fd = Bd[Ed], Gd = Bd[(Ed + 1) % Cd];
var Hd = Math.abs(Gd[0] - Fd[0]), Id = Math.abs(Gd[1] - Fd[1]), Jd = Math.sqrt(Hd * Hd + Id * Id);
if (Jd < 0.05) continue;
if (qd === "x" && Hd < 0.012) td.push((Fd[0] + Gd[0]) / 2);
if (qd === "y" && Id < 0.012) td.push((Fd[1] + Gd[1]) / 2);
}
});
return aa(td, 0.015);
}
var ea = 10;
function fa(pd) {
var qd = pd.map(function (Ad) {
var Bd = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
(Ad.pts || []).forEach(function (Cd) { if (Cd[0] < Bd.x0) Bd.x0 = Cd[0]; if (Cd[0] > Bd.x1) Bd.x1 = Cd[0]; if (Cd[1] < Bd.y0) Bd.y0 = Cd[1]; if (Cd[1] > Bd.y1) Bd.y1 = Cd[1]; });
return Bd;
}), rd = qd.map(function (Ad, Bd) { return Bd; });
function sd(Ad) { while (rd[Ad] !== Ad) { rd[Ad] = rd[rd[Ad]]; Ad = rd[Ad]; } return Ad; }
var td = qd.map(function (Ad, Bd) { return Bd; }).filter(function (Ad) { return qd[Ad].x0 !== Infinity; }).sort(function (Ad, Bd) { return qd[Ad].x0 - qd[Bd].x0; });
for (var ud = 0; ud < td.length; ud++) {
var vd = td[ud];
for (var wd = ud + 1; wd < td.length; wd++) {
var xd = td[wd];
if (qd[xd].x0 - ea > qd[vd].x1) break;
if (qd[vd].y0 - ea <= qd[xd].y1 && qd[xd].y0 - ea <= qd[vd].y1) rd[sd(xd)] = sd(vd);
}
}
var yd = {}, zd = [];
pd.forEach(function (Ad, Bd) { if (qd[Bd].x0 === Infinity) return; var Cd = sd(Bd); if (!yd[Cd]) { yd[Cd] = []; zd.push(yd[Cd]); } yd[Cd].push(Ad); });
return zd;
}
function ga(pd, qd) {
var rd = { x0: qd.x0, y0: qd.y0, x1: qd.x1, y1: qd.y1 }, sd = ea / 2;
function td(ud) {
var vd = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
ud.forEach(function (wd) { if (wd[0] < vd.x0) vd.x0 = wd[0]; if (wd[0] > vd.x1) vd.x1 = wd[0]; if (wd[1] < vd.y0) vd.y0 = wd[1]; if (wd[1] > vd.y1) vd.y1 = wd[1]; });
if (vd.x0 === Infinity || vd.x0 > qd.x1 + sd || vd.x1 < qd.x0 - sd || vd.y0 > qd.y1 + sd || vd.y1 < qd.y0 - sd) return;
if (vd.x0 < rd.x0) rd.x0 = vd.x0; if (vd.x1 > rd.x1) rd.x1 = vd.x1; if (vd.y0 < rd.y0) rd.y0 = vd.y0; if (vd.y1 > rd.y1) rd.y1 = vd.y1;
}
(pd.linhas || []).forEach(function (ud) { if (ud) td([[ud[0], ud[1]], [ud[2], ud[3]]]); });
(pd.portas || []).forEach(function (ud) { td(sb(ud)); });
(pd.acima || []).forEach(function (ud) {
if (!ud) return;
var vd = (ud.pts || []).slice(); (ud.segs || []).forEach(function (wd) { vd.push([wd[0], wd[1]], [wd[2], wd[3]]); });
td(vd);
});
return rd;
}
function ha(pd, qd, rd) {
var sd = W(qd), td = ca(pd), ud = [];
if (!td || !sd.cotas) return ud;
if (pd.detalhe) return ud;
var vd = [], wd = rd || (Ia(pd, sd) ? Ha(pd.esquadrias, pd.portas, sd.escala / 1000, pd.cortes, sd) : []);
wd.forEach(function (Pd, Qd) { var Rd = xa(pd.esquadrias[Qd] && pd.esquadrias[Qd].off); Pd.caixas.forEach(function (Sd) { vd.push([Sd[0] + Rd.dx, Sd[1] + Rd.dz, Sd[2] + Rd.dx, Sd[3] + Rd.dz]); }); });
var xd = function (Pd) { return !!(Pd && (Pd.inst || (Pd.k && String(Pd.k).indexOf("|inst:") >= 0))); };
var yd = function (Pd) { return xd(Pd) || (!!Pd && /^IFC(DOOR|WINDOW)/i.test(String(Pd.ifc || Pd.t || ""))); };
if ((pd.cortes || []).some(yd)) { var zd = pd; pd = {}; Object.keys(zd).forEach(function (Pd) { pd[Pd] = zd[Pd]; }); pd.cortes = (zd.cortes || []).filter(function (Pd) { return !yd(Pd); }); }
var Ad = sd.escala / 1000, Bd = (sd.letraMin ? 10 : 7) * Ad, Cd = 9 * Ad;
var Dd = Cd;
function Ed(Pd, Qd, Rd, Sd) {
var Td = 0, Ud = Pd === "h" ? 0 : 1, Vd = Pd === "h" ? 1 : 0;
vd.forEach(function (Wd) { if (Wd[Ud + 2] < Rd || Wd[Ud] > Sd || Qd - Wd[Vd] > 30 * Ad) return; Td = Math.max(Td, Qd - Wd[Vd]); });
return Td;
}
function Fd(Pd, Qd, Rd, Sd, Td, Ud, Vd, Wd) {
Cd = Dd;
if (vd.length && Sd < 0 && Wd == null) Cd = Math.max(Dd, Ed(Pd, Rd, Ud, Vd) + 2.2 * Ad);
var Xd = Rd + Sd * ((Wd != null ? Wd * Ad : Cd) + Bd * Td);
if (Qd.length >= 3 && sd.cotaParcial && Qd.length <= 80) {
for (var Yd = 0; Yd + 1 < Qd.length; Yd++) {
var Zd = Qd[Yd], _d = Qd[Yd + 1];
if (_d - Zd < 0.04) continue;
ud.push({ eixo: Pd, a: Zd, b: _d, base: Rd, linha: Xd, valor: _d - Zd, parcial: true });
}
Xd = Rd + Sd * (Cd + Bd * (Td + 1));
}
if (Vd - Ud > 0.02) ud.push({ eixo: Pd, a: Ud, b: Vd, base: Rd, linha: Xd, valor: Vd - Ud, parcial: false });
}
if (pd.tipo === "corte") {
var Gd = null;
(pd.niveis || []).forEach(function (Pd) { if (Pd.y >= td.y0 - 0.01 && Pd.y <= td.y1 + 0.01 && (Gd == null || Pd.y > Gd)) Gd = Pd.y; });
var Hd = Gd != null ? Gd : td.y1;
var Id = [td.x0, td.x1], Jd = null;
if (sd.grafico && Gd != null && td.y1 - Hd < 2.5) Jd = ca({ cortes: (pd.cortes || []).filter(function (Pd) { return !/^IFC(FURNISHING|BUILDINGELEMENTPROXY|GEOGRAPHIC|SITE)/i.test(String(Pd.ifc || Pd.t || "")); }) });
if (Jd && Jd.x1 - Jd.x0 > 1) Fd("h", [Jd.x0, Jd.x1], td.y1, +1, 0, Jd.x0, Jd.x1, 6);
else Fd("h", aa(Id, 0.015), Hd, +1, 0, td.x0, td.x1, Gd != null ? 12 : null);
var Kd = da(pd, "y", "dir", 1.5).filter(function (Pd) { return Pd <= Hd + 0.01; });
(pd.niveis || []).forEach(function (Pd) { if (Pd.y >= td.y0 - 0.01 && Pd.y <= Hd + 0.01) Kd.push(Pd.y); });
Kd = aa(Kd.concat([td.y0, Hd]), 0.03);
Fd("v", Kd, td.x1, +1, 0, td.y0, Hd);
} else {
var Ld = fa(pd.cortes || []);
if (Ld.length <= 1) {
var Md = ca({ cortes: pd.cortes }) || td;
var Nd = aa(da(pd, "x", "cima", 0.8).concat([Md.x0, Md.x1]), 0.015);
Fd("h", Nd, td.y0, -1, 0, Md.x0, Md.x1);
var Od = aa(da(pd, "y", "esq", 0.8).concat([Md.y0, Md.y1]), 0.015);
Fd("v", Od, td.x0, -1, 0, Md.y0, Md.y1);
} else Ld.forEach(function (Pd) {
var Qd = { cortes: Pd }, Rd = ca(Qd);
if (!Rd) return;
var Sd = ga(pd, Rd);
if (Rd.x1 - Rd.x0 >= 1) {
var Td = aa(da(Qd, "x", "cima", 0.8).concat([Rd.x0, Rd.x1]), 0.015);
Fd("h", Td, Sd.y0, -1, 0, Rd.x0, Rd.x1);
}
if (Rd.y1 - Rd.y0 >= 1) {
var Ud = aa(da(Qd, "y", "esq", 0.8).concat([Rd.y0, Rd.y1]), 0.015);
Fd("v", Ud, Sd.x0, -1, 0, Rd.y0, Rd.y1);
}
});
}
return ud;
}
function ia(pd) { return String(pd == null ? "" : pd).replace(/[&<>"]/g, function (qd) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[qd]; }); }
function ja(pd) { return Math.round(pd * 10000) / 10000; }
function ka(pd, qd, rd) {
if (!pd || pd.length < 2) return "";
var sd = "M" + ja(pd[0][0]) + " " + ja(pd[0][1]);
if (!rd) { for (var td = 1; td < pd.length; td++) sd += "L" + ja(pd[td][0]) + " " + ja(pd[td][1]); return sd + (qd ? "Z" : ""); }
var ud = pd.length, vd = qd ? ud : ud - 1, wd = 0;
while (wd < vd) {
var xd = rd[wd], yd = xd && xd.n > 0 ? xd.n : 1, zd = (wd + yd) % ud, Ad = pd[zd];
if (xd && xd.r > 0) sd += "A" + ja(xd.r) + " " + ja(xd.r) + " 0 " + (xd.grande ? 1 : 0) + " " + (xd.horario ? 1 : 0) + " " + ja(Ad[0]) + " " + ja(Ad[1]);
else if (!(qd && zd === 0)) sd += "L" + ja(Ad[0]) + " " + ja(Ad[1]);
wd += yd;
}
return sd + (qd ? "Z" : "");
}
var la = 'vector-effect="non-scaling-stroke"';
var ma = 5 / 3;
function na(pd) {
return (pd || []).map(function (qd) { var rd = Math.abs(+qd || 0) * ma; return Math.round(Math.max(1, rd) * 1000) / 1000; }).join(" ");
}
function oa(pd, qd) { return ' stroke-dasharray="' + na(pd) + '" data-traco="' + qd + '"'; }
function pa(pd, qd) { return oa(pd, pd.map(function (rd) { return ja(rd * qd); }).join(" ")); }
function qa(pd, qd, rd, sd, td, ud, vd, wd) {
var xd = rd / 100;
return '<text x="0" y="0" font-size="100"' + (ud ? ' text-anchor="' + ud + '"' : "") +
' transform="translate(' + ja(pd) + " " + ja(qd) + ")" + (vd ? " rotate(" + vd + ")" : "") + " scale(" + (R !== 1 ? (Math.round(xd * R * 1e7) / 1e7) + " " : "") + (Math.round(xd * 1e7) / 1e7) + ')" class="' + td + '"' + (wd || "") + ">" + sd + "</text>";
}
function ra(pd, qd, rd, sd) {
var td = qd.escala / 1000, ud = qd.textoCota * td, vd = 3 * td, wd = 2 * td, xd = 1.5 * td;
var yd = qd.corCotas ? ' style="stroke:' + qd.corCotas + '"' : "", zd = qd.corCotas ? ' style="fill:' + qd.corCotas + '"' : "";
var Ad = qd.afastaCota > 0 ? +qd.afastaCota : 0.8, Bd = qd.afastaCota > 0 ? ' data-mm="' + qd.penaCotaMm + '"' : "", Cd = qd.afastaCota > 0 ? ' data-mm="' + qd.penaTiqueMm + '"' : "";
var Dd = "", Ed = ia(_(pd.valor, qd)), Fd = (pd.a + pd.b) / 2, Gd = pd.linha >= pd.base ? 1 : -1;
var Hd = String(_(pd.valor, qd)).length * ud * 0.56, Id = Hd + ud * 0.5 > Math.abs(pd.b - pd.a), Jd = Math.max(pd.a, pd.b), Kd = Math.min(pd.a, pd.b);
var Ld = null;
if (Id && sd) {
var Md = pd.eixo + "|" + Math.round(pd.linha * 1e4) + "|2", Nd = sd[Md] || (sd[Md] = []), Od = ud * 0.25;
if (!Nd.some(function (ee) { return Fd - Hd / 2 - Od < ee[1] && Fd + Hd / 2 + Od > ee[0]; })) {
Nd.push([Fd - Hd / 2, Fd + Hd / 2]); Id = false;
Ld = Gd < 0 ? -(vd + 0.4 * td) : vd + 0.4 * td + ud * 0.716;
} else if (qd.afastaCota > 0) {
for (var Pd = 0; Pd < 2 && Id; Pd++) {
var Qd = pd.eixo + "|" + Math.round(pd.linha * 1e4) + "|o" + Pd, Rd = sd[Qd] || (sd[Qd] = []);
if (Rd.some(function (ee) { return Fd - Hd / 2 - Od < ee[1] && Fd + Hd / 2 + Od > ee[0]; })) continue;
Rd.push([Fd - Hd / 2, Fd + Hd / 2]); Id = false; var Sd = 1.6 * td + Pd * ud * 1.15;
Ld = Gd < 0 ? Sd + ud * 0.716 : -Sd;
}
}
}
if (Id) Fd = Jd + vd + ud * 0.4 + Hd / 2;
var Td = false, Ud = pd.eixo + "|" + Math.round(pd.linha * 1e4), Vd = ud * 0.3;
if (sd && Ld === null) {
var Wd = sd[Ud] || (sd[Ud] = []);
var Xd = function (ee) { return Wd.some(function (fe) { return ee - Hd / 2 - Vd < fe[1] && ee + Hd / 2 + Vd > fe[0]; }); };
if (Id && Xd(Fd)) {
var Yd = Kd - vd - ud * 0.4 - Hd / 2;
if (!Xd(Yd)) Fd = Yd;
else if (qd.letraMin) { Fd = (pd.a + pd.b) / 2; Id = false; Td = true; Ld = Gd < 0 ? -(vd + 0.4 * td) : vd + 0.4 * td + ud * 0.716; }
else { var Zd = Fd; for (var _d = 0; _d < 40 && Xd(Zd); _d++) Zd += Hd * 0.5 + Vd; Fd = Zd; }
}
if (!Td) Wd.push([Fd - Hd / 2, Fd + Hd / 2]);
}
var $d = zd; if (qd.letraMin) $d += ' data-d2-alvo="' + (pd.eixo === "h" ? ja((pd.a + pd.b) / 2) + " " + ja(pd.linha) : ja(pd.linha) + " " + ja((pd.a + pd.b) / 2)) + '"';
function ae(ee, fe, ge, he, ie, je) { return '<line x1="' + ja(ee) + '" y1="' + ja(fe) + '" x2="' + ja(ge) + '" y2="' + ja(he) + '" stroke-width="' + ie + '"' + (je || Bd) + " " + la + yd + "/>"; }
function be(ee, fe, ge) {
if (qd.marcaCota === "ponto") return '<circle cx="' + ja(ee) + '" cy="' + ja(fe) + '" r="' + ja(0.7 * td) + '" class="d2-cota-pt"' + zd + "/>";
if (qd.marcaCota === "seta") {
var he = 2.6 * td, ie = 0.9 * td, je = Math.cos(ge), ke = Math.sin(ge);
var le = [ee - je * he - ke * ie, fe - ke * he + je * ie], me = [ee - je * he + ke * ie, fe - ke * he - je * ie];
return '<path d="M' + ja(ee) + " " + ja(fe) + "L" + ja(le[0]) + " " + ja(le[1]) + "L" + ja(me[0]) + " " + ja(me[1]) + 'Z" class="d2-cota-pt"' + zd + "/>";
}
return ae(ee - xd * 0.7071, fe + xd * 0.7071, ee + xd * 0.7071, fe - xd * 0.7071, rd.marca, Cd);
}
if (pd.eixo === "h") {
var ce = pd.linha;
Dd += ae(pd.a, pd.base + Gd * wd, pd.a, ce + Gd * vd, rd.cota) + ae(pd.b, pd.base + Gd * wd, pd.b, ce + Gd * vd, rd.cota);
Dd += ae(pd.a - (qd.marcaCota === "obliquo" ? vd : 0), ce, pd.b + (qd.marcaCota === "obliquo" ? vd : 0), ce, rd.cota);
if (Id) Dd += Fd > Jd ? ae(Jd, ce, Fd + Hd / 2, ce, rd.cota) : ae(Fd - Hd / 2, ce, Kd, ce, rd.cota);
Dd += be(pd.a, ce, Math.PI) + be(pd.b, ce, 0);
Dd += qa(Fd, Ld === null ? ce - Ad * td : ce + Ld, ud, Ed, "d2-cota-tx", "middle", 0, $d);
} else {
var de = pd.linha;
Dd += ae(pd.base + Gd * wd, pd.a, de + Gd * vd, pd.a, rd.cota) + ae(pd.base + Gd * wd, pd.b, de + Gd * vd, pd.b, rd.cota);
Dd += ae(de, pd.a - (qd.marcaCota === "obliquo" ? vd : 0), de, pd.b + (qd.marcaCota === "obliquo" ? vd : 0), rd.cota);
if (Id) Dd += Fd > Jd ? ae(de, Jd, de, Fd + Hd / 2, rd.cota) : ae(de, Fd - Hd / 2, de, Kd, rd.cota);
Dd += be(de, pd.a, -Math.PI / 2) + be(de, pd.b, Math.PI / 2);
Dd += qa(Ld === null ? de - Ad * td : de + Ld, Fd, ud, Ed, "d2-cota-tx", "middle", -90, $d);
}
return '<g class="d2-cota' + (pd.parcial ? " d2-parcial" : "") + '">' + Dd + "</g>";
}
function sa(pd, qd, rd) {
var sd = pd.b[0] - pd.a[0], td = pd.b[1] - pd.a[1], ud = Math.sqrt(sd * sd + td * td); if (!(ud > 1e-6)) return "";
var vd = qd.escala / 1000, wd = qd.textoCota * vd, xd = sd / ud, yd = td / ud, zd = td / ud, Ad = -sd / ud, Bd = +pd.off || 0, Cd = Bd >= 0 ? 1 : -1, Dd = 2.1213 * vd, Ed = 2 * vd, Fd = 3 * vd;
var Gd = [pd.a[0] + zd * Bd, pd.a[1] + Ad * Bd], Hd = [pd.b[0] + zd * Bd, pd.b[1] + Ad * Bd];
var Id = qd.corCotas ? ' style="stroke:' + qd.corCotas + '"' : "", Jd = qd.corCotas ? ' style="fill:' + qd.corCotas + '"' : "";
function Kd(Sd, Td, Ud, Vd, Wd) { return '<line x1="' + ja(Sd) + '" y1="' + ja(Td) + '" x2="' + ja(Ud) + '" y2="' + ja(Vd) + '" stroke-width="' + Wd + '" ' + la + Id + "/>"; }
var Ld = Kd(pd.a[0] + zd * Ed * Cd, pd.a[1] + Ad * Ed * Cd, Gd[0] + zd * Fd * Cd, Gd[1] + Ad * Fd * Cd, rd.cota) +
Kd(pd.b[0] + zd * Ed * Cd, pd.b[1] + Ad * Ed * Cd, Hd[0] + zd * Fd * Cd, Hd[1] + Ad * Fd * Cd, rd.cota) +
(qd.marcaCota === "obliquo" ? Kd(Gd[0] - xd * Fd, Gd[1] - yd * Fd, Hd[0] + xd * Fd, Hd[1] + yd * Fd, rd.cota) : Kd(Gd[0], Gd[1], Hd[0], Hd[1], rd.cota));
[[Gd, -1], [Hd, 1]].forEach(function (Sd) {
var Td = Sd[0], Ud = Sd[1];
if (qd.marcaCota === "ponto") { Ld += '<circle cx="' + ja(Td[0]) + '" cy="' + ja(Td[1]) + '" r="' + ja(0.7 * vd) + '" class="d2-cota-pt"' + Jd + "/>"; return; }
if (qd.marcaCota === "seta") {
var Vd = 2.6 * vd, Wd = 0.9 * vd, Xd = xd * Ud, Yd = yd * Ud;
var Zd = [Td[0] - Xd * Vd - Yd * Wd, Td[1] - Yd * Vd + Xd * Wd], _d = [Td[0] - Xd * Vd + Yd * Wd, Td[1] - Yd * Vd - Xd * Wd];
Ld += '<path d="M' + ja(Td[0]) + " " + ja(Td[1]) + "L" + ja(Zd[0]) + " " + ja(Zd[1]) + "L" + ja(_d[0]) + " " + ja(_d[1]) + 'Z" class="d2-cota-pt"' + Jd + "/>"; return;
}
Ld += Kd(Td[0] - (xd + zd) * Dd * 0.5, Td[1] - (yd + Ad) * Dd * 0.5, Td[0] + (xd + zd) * Dd * 0.5, Td[1] + (yd + Ad) * Dd * 0.5, rd.marca);
});
var Md = Math.atan2(yd, xd) * 180 / Math.PI; if (Md >= 89) Md -= 180; else if (Md < -91) Md += 180;
var Nd = Md * Math.PI / 180, Od = Math.sin(Nd), Pd = -Math.cos(Nd);
var Qd = (Gd[0] + Hd[0]) / 2 + Od * 0.8 * vd, Rd = (Gd[1] + Hd[1]) / 2 + Pd * 0.8 * vd;
Ld += qa(Qd, Rd, wd, ia(_(pd.valor != null ? pd.valor : ud, qd)), "d2-cota-tx", "middle", ja(Md), Jd);
return '<g class="d2-cota d2-cota-modelo"' + (pd.id != null ? ' data-cm="' + ia(String(pd.id)) + '"' : "") + ">" + Ld + "</g>";
}
function ta(pd, qd, rd, sd) {
sd = sd || {}; var td = "";
function ud(wd) { return ' data-mm="' + wd + '" stroke-width="' + ja(wd * L) + '" ' + la; }
function vd(wd) { return ' style="fill:' + (wd.f || "none") + ";stroke:" + (wd.c && wd.w ? wd.c : "none") + '"'; }
pd.forEach(function (wd) {
var xd, yd;
if (wd.l) {
xd = qd(wd.l[0], wd.l[1]); yd = qd(wd.l[2], wd.l[3]);
if (wd.reto) { var zd = (xd[0] + yd[0]) / 2, Ad = (xd[1] + yd[1]) / 2, Bd = Math.abs(wd.l[2] - wd.l[0]) * rd / 2; xd = [zd - Bd, Ad]; yd = [zd + Bd, Ad]; }
td += '<line x1="' + ja(xd[0]) + '" y1="' + ja(xd[1]) + '" x2="' + ja(yd[0]) + '" y2="' + ja(yd[1]) + '"' + ud(wd.w || 0.13) + (wd.tr ? pa(wd.tr, rd) : "") + ' class="' + (sd.l || "d2-vs-l") + '" style="stroke:' + wd.c + '"/>'; }
else if (wd.p) td += '<path d="M' + wd.p.map(function (Cd) { xd = qd(Cd[0], Cd[1]); return ja(xd[0]) + " " + ja(xd[1]); }).join("L") + 'Z"' + (wd.c && wd.w ? ud(wd.w) : "") + ' class="' + (sd.p || "d2-vs-p") + '"' + vd(wd) + "/>";
else if (wd.o) { xd = qd(wd.o[0], wd.o[1]); td += '<circle cx="' + ja(xd[0]) + '" cy="' + ja(xd[1]) + '" r="' + ja(wd.o[2] * rd) + '"' + (wd.c && wd.w ? ud(wd.w) : "") + ' class="' + (sd.o || "d2-vs-o") + '"' + vd(wd) + "/>"; }
else if (wd.t != null && wd.t !== "") {
xd = qd(wd.x, wd.y);
td += qa(xd[0], xd[1] + (wd.meio ? wd.h * 0.358 : wd.acima ? -wd.h * 0.22 : wd.abaixo ? wd.h * 0.93 : 0) * rd, wd.h * rd, ia(wd.t), (sd.t || "d2-vs-t") + (wd.b ? " d2-vs-b" : ""), wd.an || "start", 0, (wd.b ? ' font-weight="bold"' : "") + ' style="fill:' + wd.c + (wd.halo ? "" : ";stroke:none") + '"');
}
});
return td;
}
function ua(pd, qd, rd, sd) {
var td = Math.abs(pd[1] - qd[1]) < 0.02, ud = td ? 0 : 1; if (!td && Math.abs(pd[0] - qd[0]) > 0.02) return pd;
var vd = pd[ud] > qd[ud] ? 1 : -1, wd = pd.slice(), xd = null;
rd.forEach(function (yd) {
if (yd.eixo !== (td ? "v" : "h") || pd[1 - ud] < yd.a || pd[1 - ud] > yd.b || (yd.linha - qd[ud]) * vd <= 0) return;
if ((pd[ud] - yd.linha) * vd < -40 * sd || (pd[ud] - yd.linha) * vd > 4 * sd) return;
if (xd == null || (yd.linha - xd) * vd > 0) xd = yd.linha;
});
if (xd != null) wd[ud] = vd > 0 ? Math.max(pd[ud], xd + 5 * sd) : Math.min(pd[ud], xd - 5 * sd);
return wd;
}
function va(pd, qd, rd, sd) {
var td = qd.escala / 1000, ud = 4 * td, vd = pd.a, wd = pd.b;
if (qd.grafico && sd && sd.length) { vd = ua(vd, wd, sd, td); wd = ua(wd, vd, sd, td); }
var xd = wd[0] - vd[0], yd = wd[1] - vd[1], zd = Math.sqrt(xd * xd + yd * yd) || 1, Ad = xd / zd, Bd = yd / zd;
var Cd = (pd.olhar && pd.olhar[0]) || -Bd, Dd = (pd.olhar && pd.olhar[1]) || Ad;
if (Q) {
var Ed = S(), Fd = Q.secao, Gd = '<line x1="' + ja(vd[0]) + '" y1="' + ja(vd[1]) + '" x2="' + ja(wd[0]) + '" y2="' + ja(wd[1]) + '" data-mm="' + Fd.pena + '" stroke-width="' + ja(Fd.pena * L) + '" ' + la + pa(Fd.traco, td) + ' class="d2-eixo" style="stroke:' + Fd.cor + '"/>';
[[vd, -1, "ini"], [wd, 1, "fim"]].forEach(function (Id) { Gd += ta(Ed.secao(Q, pd, Id[2]), function (Jd, Kd) { return [Id[0][0] + (Ad * Id[1] * Jd + Cd * Kd) * td, Id[0][1] + (Bd * Id[1] * Jd + Dd * Kd) * td]; }, td, { t: "d2-marca-tx", o: "d2-marca-circ", p: "d2-marca-seta", l: "d2-eixo" }); });
return '<g class="d2-marca" data-d2-corte="' + ia(pd.id) + '">' + Gd + "</g>";
}
var Hd = '<line x1="' + ja(vd[0]) + '" y1="' + ja(vd[1]) + '" x2="' + ja(wd[0]) + '" y2="' + ja(wd[1]) + '" stroke-width="' + rd.marca + '" ' + la + pa([8, 1.5, 1, 1.5], td) + ' class="d2-eixo"/>';
[vd, wd].forEach(function (Id, Jd) {
var Kd = Id[0] - (Jd ? -1 : 1) * Ad * ud * 1.2, Ld = Id[1] - (Jd ? -1 : 1) * Bd * ud * 1.2;
var Md = [Kd + Cd * ud * 1.9, Ld + Dd * ud * 1.9], Nd = [Kd + Ad * ud * 0.9, Ld + Bd * ud * 0.9], Od = [Kd - Ad * ud * 0.9, Ld - Bd * ud * 0.9];
Hd += '<path d="M' + ja(Nd[0]) + " " + ja(Nd[1]) + "L" + ja(Md[0]) + " " + ja(Md[1]) + "L" + ja(Od[0]) + " " + ja(Od[1]) + 'Z" class="d2-marca-seta"/>';
Hd += '<circle cx="' + ja(Kd) + '" cy="' + ja(Ld) + '" r="' + ja(ud) + '" stroke-width="' + rd.marca + '" ' + la + ' class="d2-marca-circ"/>';
Hd += qa(Kd, Ld + Y(qd, 1.1, 3.2) * td, X(qd, 3.2) * td, ia(pd.letra), "d2-marca-tx", "middle");
});
return '<g class="d2-marca" data-d2-corte="' + ia(pd.id) + '">' + Hd + "</g>";
}
function wa(pd, qd, rd) {
var sd = qd.escala / 1000, td = 6 * sd, ud = "#c00000", vd = "";
pd.forEach(function (wd) {
var xd = wd.centro.x, yd = wd.centro.z, zd = wd.sentido.x, Ad = wd.sentido.z;
var Bd = xd - zd * td, Cd = yd - Ad * td, Dd = xd + zd * td, Ed = yd + Ad * td, Fd = 2.2 * sd, Gd = 0.9 * sd;
var Hd = Dd - zd * Fd, Id = Ed - Ad * Fd;
vd += '<line x1="' + ja(Bd) + '" y1="' + ja(Cd) + '" x2="' + ja(Hd) + '" y2="' + ja(Id) + '" stroke="' + ud + '" stroke-width="' + rd.marca + '" ' + la + ' class="d2-caim-l"/>';
vd += '<path d="M' + ja(Dd) + " " + ja(Ed) + "L" + ja(Hd - Ad * Gd) + " " + ja(Id + zd * Gd) + "L" + ja(Hd + Ad * Gd) + " " + ja(Id - zd * Gd) + 'Z" fill="' + ud + '" class="d2-caim-p"/>';
var Jd = ' fill="' + ud + '" font-family="Arial,Helvetica,sans-serif" font-weight="bold" stroke="#ffffff" stroke-width="' + ja(0.7 * sd) + '" paint-order="stroke"';
vd += qa(xd, Math.min(Cd, Ed) - 1.6 * sd, X(qd, 2.6) * sd, ia(wd.texto), "d2-caim-tx", "middle", 0, Jd);
if (wd.rotulo) vd += qa(xd, Math.max(Cd, Ed) + (qd.letraMin ? 2 + qd.letraMin * 0.716 : 3.4) * sd, X(qd, 2) * sd, ia(wd.rotulo), "d2-caim-tx", "middle", 0, Jd);
});
return '<g class="d2-caimentos">' + vd + "</g>";
}
function xa(pd) { return { dx: pd && isFinite(pd.dx) ? +pd.dx : 0, dz: pd && isFinite(pd.dz) ? +pd.dz : 0 }; }
function ya(pd, qd, rd, sd, td, ud, vd) {
var wd = rd - pd, xd = sd - qd, yd = Math.sqrt(wd * wd + xd * xd);
if (yd < td * 2.5) return "";
return '<line x1="' + ja(pd) + '" y1="' + ja(qd) + '" x2="' + ja(rd - wd / yd * td) + '" y2="' + ja(sd - xd / yd * td) + '" stroke="#000000" stroke-width="' + ud.cota + '" ' + la + ' class="d2-rotulo-chamada"/>';
}
function za(pd) { return X(pd, 2.4) / 2.4; }
function Aa(pd, qd, rd) { return Math.max(2.6, String(pd || "").length * 0.72 + 0.4) * qd * (rd || 1); }
function Ba(pd, qd, rd, sd, td) {
var ud = (pd.normal ? pd.normal.x : 0) * qd, vd = (pd.normal ? pd.normal.z : 1) * qd, wd = za(td), xd = 2.6 * rd * wd, yd = X(td, 2.2) * rd, zd = Aa(pd.marca, rd, wd), Ad = (pd.esp || 0.15) / 2 + (td && td.letraMin ? 2.6 * wd + 1 : 3.6) * rd + Math.abs(ud) * (zd - xd);
var Bd = pd.centro.x + ud * Ad - vd * qd * (sd || 0), Cd = pd.centro.z + vd * Ad + ud * qd * (sd || 0);
var Dd = String(pd.texto || "").length, Ed = vd < -0.3 ? Cd - xd - 0.9 * rd : Cd + xd + yd + 0.4 * rd, Fd = Bd + (Math.abs(vd) <= 0.3 ? ud * Dd * 0.62 * yd / 2 : 0), Gd = Dd * 0.56 * yd, Hd = 0.35 * rd;
var Id = [[Bd - zd - Hd, Cd - xd - Hd, Bd + zd + Hd, Cd + xd + Hd]];
if (Dd) Id.push([Fd - Gd / 2 - Hd, Ed - 0.74 * yd - Hd, Fd + Gd / 2 + Hd, Ed + 0.04 * yd + Hd]);
return { cx: Bd, cy: Cd, tx: Fd, ty: Ed, caixas: Id, lado: qd };
}
function Ca(pd, qd) {
var rd = pd[2] - pd[0], sd = pd[3] - pd[1], td = 0, ud = 1, vd = [-rd, rd, -sd, sd], wd = [pd[0] - qd[0], qd[2] - pd[0], pd[1] - qd[1], qd[3] - pd[1]], xd, yd;
for (xd = 0; xd < 4; xd++) {
if (Math.abs(vd[xd]) < 1e-12) { if (wd[xd] < 0) return false; continue; }
yd = wd[xd] / vd[xd]; if (vd[xd] < 0) { if (yd > ud) return false; if (yd > td) td = yd; } else { if (yd < td) return false; if (yd < ud) ud = yd; }
}
return true;
}
function Da(pd) {
var qd = [];
(pd || []).forEach(function (rd) {
if (!rd) return;
(rd.folhas || []).forEach(function (sd) { for (var td = 0; td < sd.length; td++) { var ud = sd[td], vd = sd[(td + 1) % sd.length]; qd.push([ud[0], ud[1], vd[0], vd[1]]); } });
(rd.linhas || []).forEach(function (sd) { qd.push([sd[0], sd[1], sd[2], sd[3]]); });
(rd.arcos || []).forEach(function (sd) {
if (!sd || !sd.c || !sd.de || !sd.ate || !(sd.r > 0)) return;
var td = Math.atan2(sd.de[1] - sd.c[1], sd.de[0] - sd.c[0]), ud = Math.atan2(sd.ate[1] - sd.c[1], sd.ate[0] - sd.c[0]) - td, vd, wd = sd.de, xd;
while (ud > Math.PI) ud -= 2 * Math.PI; while (ud < -Math.PI) ud += 2 * Math.PI;
for (vd = 1; vd <= 10; vd++) { xd = [sd.c[0] + sd.r * Math.cos(td + ud * vd / 10), sd.c[1] + sd.r * Math.sin(td + ud * vd / 10)]; qd.push([wd[0], wd[1], xd[0], xd[1]]); wd = xd; }
});
});
return qd;
}
var Ea = [[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 2], [1, -2], [-1, 2], [-1, -2]];
function Fa(pd) {
var qd = {}, rd = [], sd = [];
function td(ud, vd) {
var wd = Math.floor(ud[0] / pd), xd = Math.floor(ud[2] / pd), yd = Math.floor(ud[1] / pd), zd = Math.floor(ud[3] / pd), Ad, Bd;
if (!((xd - wd + 1) * (zd - yd + 1) <= 100)) return false;
for (Ad = wd; Ad <= xd; Ad++) for (Bd = yd; Bd <= zd; Bd++) if (vd(Ad + ":" + Bd)) return true;
return true;
}
return {
por: function (ud, vd) { rd.push(vd); if (!td(ud, function (wd) { (qd[wd] || (qd[wd] = [])).push(vd); })) sd.push(vd); },
algum: function (ud, vd) {
var wd = false; if (sd.some(vd)) return true;
return td(ud, function (xd) { wd = wd || !!(qd[xd] && qd[xd].some(vd)); return wd; }) ? wd : rd.some(vd);
}
};
}
function Ga(pd) { return [Math.min(pd[0], pd[2]), Math.min(pd[1], pd[3]), Math.max(pd[0], pd[2]), Math.max(pd[1], pd[3])]; }
function Ha(pd, qd, rd, sd, td) {
var ud = Math.max(1, 12 * rd), vd = Fa(ud), wd = Fa(ud), xd = null;
Da(qd).forEach(function (Ad) { vd.por(Ga(Ad), Ad); });
function yd(Ad) {
if (!xd) {
xd = Fa(ud);
(sd || []).forEach(function (Bd) { var Cd = Bd.pts || [], Dd, Ed, Fd, Gd; for (Dd = 0; Dd < Cd.length; Dd++) { Ed = Cd[Dd]; Fd = Cd[(Dd + 1) % Cd.length]; if (Dd + 1 < Cd.length || Bd.fechado) { Gd = [Ed[0], Ed[1], Fd[0], Fd[1]]; xd.por(Ga(Gd), Gd); } } });
}
return !Ad.caixas.some(function (Bd) { return xd.algum(Bd, function (Cd) { return Ca(Cd, Bd); }); });
}
function zd(Ad) {
return !Ad.caixas.some(function (Bd) {
return vd.algum(Bd, function (Cd) { return Ca(Cd, Bd); }) || wd.algum(Bd, function (Cd) { return Bd[0] < Cd[2] && Cd[0] < Bd[2] && Bd[1] < Cd[3] && Cd[1] < Bd[3]; });
});
}
return pd.map(function (Ad) {
var Bd = Ba(Ad, 1, rd, 0, td), Cd, Dd, Ed = za(td);
if (!(Ad.off && !Ad.off.b) && !zd(Bd)) {
Cd = Ba(Ad, -1, rd, 0, td);
if (zd(Cd)) Bd = Cd;
else for (Dd = 0; Dd < Ea.length; Dd++) { Cd = Ba(Ad, Ea[Dd][0], rd, Ea[Dd][1] * 4.5 * rd * Ed, td); if (zd(Cd) && yd(Cd)) { Bd = Cd; break; } }
}
if (!Ad.off) Bd.caixas.forEach(function (Fd) { wd.por(Fd, Fd); });
return Bd;
});
}
function Ia(pd, qd) { return !!(pd.tipo === "planta" && pd.esquadrias && pd.esquadrias.length && qd.marcaEsquadrias !== false); }
function Ja(pd, qd, rd, sd) {
var td = qd.escala / 1000, ud = za(qd), vd = 2.6 * td * ud, wd = X(qd, 2.2) * td, xd = "#000000", yd = "";
pd.forEach(function (zd, Ad) {
var Bd = sd[Ad], Cd = xa(zd.off), Dd = Bd.cx + Cd.dx, Ed = Bd.cy + Cd.dz, Fd = "";
if (Cd.dx || Cd.dz) Fd += ya(zd.centro.x, zd.centro.z, Dd, Ed, vd, rd, td);
var Gd = ' fill="' + xd + '" font-family="Arial,Helvetica,sans-serif" stroke="#ffffff" stroke-width="' + ja(0.7 * td) + '" paint-order="stroke"';
var Hd = Aa(zd.marca, td, ud), Id = ' fill="#ffffff" stroke="' + xd + '" stroke-width="' + rd.marca + '" ' + la + ' class="d2-esq-c"/>';
Fd += Hd > vd + 1e-9 ? '<rect x="' + ja(Dd - Hd) + '" y="' + ja(Ed - vd) + '" width="' + ja(2 * Hd) + '" height="' + ja(2 * vd) + '" rx="' + ja(vd) + '"' + Id : '<circle cx="' + ja(Dd) + '" cy="' + ja(Ed) + '" r="' + ja(vd) + '"' + Id;
Fd += qa(Dd, Ed + Y(qd, 0.85, 2.4) * td, X(qd, 2.4) * td, ia(zd.marca), "d2-esq-tx", "middle", 0, Gd + ' font-weight="bold"');
if (zd.texto) {
Fd += qa(Bd.tx + Cd.dx, Bd.ty + Cd.dz, wd, ia(zd.texto), "d2-esq-tx", "middle", 0, Gd);
}
yd += '<g class="d2-esq-g d2-rotulo' + (qd.letraMin && zd.off ? " d2-parado" : "") + '" data-d2-rotulo="esq:' + ia(zd.id) + '"' + (qd.letraMin ? ' data-d2-vao="' + ja(zd.centro.x) + " " + ja(zd.centro.z) + '"' : "") + ">" + Fd + "</g>";
});
return '<g class="d2-esquadrias">' + yd + "</g>";
}
function Ka(pd, qd, rd, sd) {
var td = rd.escala / 1000, ud = 4 * td, vd = "", wd = pd.a, xd = pd.b, yd = [];
if (!wd) { wd = [pd.x, qd.y1 + 4 * td]; xd = [pd.x, qd.y0 - 4 * td]; }
var zd = xd[0] - wd[0], Ad = xd[1] - wd[1], Bd = Math.sqrt(zd * zd + Ad * Ad) || 1, Cd = zd / Bd, Dd = Ad / Bd;
if (Q) {
var Ed = Q.eixo, Fd = S(), Gd = [], Hd = Ed.r * td;
if (pd.a) Gd = [[wd[0] - Cd * Hd, wd[1] - Dd * Hd], [xd[0] + Cd * Hd, xd[1] + Dd * Hd]]; else { wd = [pd.x, qd.y1 + (Ed.onde === "alto" ? 4 : 24) * td]; if (Ed.onde !== "baixo") Gd.push([xd[0], xd[1] - Hd]); if (Ed.onde !== "alto") Gd.push([wd[0], wd[1] + Hd]); }
vd = '<line x1="' + ja(wd[0]) + '" y1="' + ja(wd[1]) + '" x2="' + ja(xd[0]) + '" y2="' + ja(xd[1]) + '" data-mm="' + Ed.pena + '" stroke-width="' + ja(Ed.pena * L) + '" ' + la + pa(Ed.traco, td) + ' class="d2-eixo"/>';
Gd.forEach(function (Id) { vd += ta(Fd.eixo(Q, pd.nome, 0, 0), function (Jd, Kd) { return [Id[0] + Jd * td, Id[1] + Kd * td]; }, td, { t: "d2-marca-tx", o: "d2-marca-circ", p: "d2-vs-p" }); });
return '<g class="d2-eixo-g" data-d2-eixo="' + ia(pd.id || pd.nome) + '">' + vd + "</g>";
}
vd += '<line x1="' + ja(wd[0]) + '" y1="' + ja(wd[1]) + '" x2="' + ja(xd[0]) + '" y2="' + ja(xd[1]) + '" stroke-width="' + sd.marca + '" ' + la + pa([12.7, 3.175, 3.175, 3.175], td) + ' class="d2-eixo"/>';
if (pd.a) yd = [[wd[0] - Cd * ud, wd[1] - Dd * ud], [xd[0] + Cd * ud, xd[1] + Dd * ud]]; else yd = [[xd[0], xd[1] - ud]];
yd.forEach(function (Id) {
vd += '<circle cx="' + ja(Id[0]) + '" cy="' + ja(Id[1]) + '" r="' + ja(ud) + '" stroke-width="' + sd.marca + '" ' + la + ' class="d2-marca-circ"/>';
vd += qa(Id[0], Id[1] + Y(rd, 1.1, 3.2) * td, X(rd, 3.2) * td, ia(pd.nome), "d2-marca-tx", "middle");
});
return '<g class="d2-eixo-g" data-d2-eixo="' + ia(pd.id || pd.nome) + '">' + vd + "</g>";
}
function La(pd) { return String(pd.nome == null ? "" : pd.nome) + "|" + ja(pd.cota != null ? +pd.cota : -pd.y); }
function Ma(pd, qd) {
var rd = {}, sd = [], td = {};
((qd && qd.niveisOcultos) || []).forEach(function (ud) { td[ud] = 1; });
(pd.niveis || []).forEach(function (ud) {
if (!ud || !isFinite(+ud.y)) return;
var vd = La(ud); if (rd[vd]) return; rd[vd] = 1;
sd.push({ chave: vd, nome: ud.nome, y: +ud.y, cota: ud.cota != null ? +ud.cota : -ud.y, oculto: !!td[vd] });
});
return sd.sort(function (ud, vd) { return ud.y - vd.y; });
}
function Na(pd, qd, rd) {
var sd = X(rd, 2.5) * qd, td = sd * 1.3, ud = pd.map(function (zd) { return zd.y - 1.6 * qd; }), vd = [], wd = [];
for (var xd = 0; xd < pd.length; xd++) vd[xd] = xd ? Math.max(ud[xd], vd[xd - 1] + td) : ud[xd];
for (var yd = 0; yd < pd.length; yd++) wd[yd] = Math.abs(vd[yd] - ud[yd]) > 1e-9 || (yd > 0 && ud[yd] - ud[yd - 1] < td) || (yd < pd.length - 1 && ud[yd + 1] - ud[yd] < td);
return pd.map(function (zd, Ad) { return { by: vd[Ad], desloc: wd[Ad] }; });
}
function Oa(pd, qd, rd, sd, td) {
var ud = rd.escala / 1000, vd = qd.x1 + 22 * ud, wd = "", xd = X(rd, 2.5) * ud, yd = td || { by: pd.y - 1.6 * ud, desloc: false };
wd += '<line x1="' + ja(qd.x0 - 3 * ud) + '" y1="' + ja(pd.y) + '" x2="' + ja(vd + 12 * ud) + '" y2="' + ja(pd.y) + '" stroke-width="' + sd.cota + '" ' + la + pa([20, 5, 10, 5], ud) + ' class="d2-nivel-l"/>';
var zd = 1.8 * ud, Ad = ia(pd.nome) + " " + ia($(pd.cota != null ? pd.cota : -pd.y));
function Bd(Dd, Ed) { return '<path d="M' + ja(Dd) + " " + ja(Ed) + "L" + ja(Dd - zd) + " " + ja(Ed - zd * 1.4) + "L" + ja(Dd + zd) + " " + ja(Ed - zd * 1.4) + 'Z" class="d2-nivel-tri"/>'; }
if (yd.desloc) {
var Cd = vd + 14 * ud + zd;
wd += '<line x1="' + ja(vd + 12 * ud) + '" y1="' + ja(pd.y) + '" x2="' + ja(vd + 14 * ud) + '" y2="' + ja(yd.by - zd * 0.7) + '" stroke-width="' + sd.cota + '" ' + la + ' class="d2-nivel-l"/>';
wd += Bd(Cd, yd.by) + qa(Cd + zd + 0.8 * ud, yd.by, xd, Ad, "d2-nivel-tx");
} else wd += Bd(vd, pd.y) + qa(vd + 2.6 * ud, yd.by, xd, Ad, "d2-nivel-tx");
return '<g class="d2-nivel" data-d2-nivel="' + ia(pd.chave || La(pd)) + '">' + wd + "</g>";
}
function Pa(pd, qd) {
var rd = pd.map(function (wd) { return { c: wd, n: 1 }; }), sd, td, ud;
for (sd = 1; sd < rd.length;) {
td = rd[sd - 1]; ud = rd[sd];
if (ud.c - td.c < qd * (td.n + ud.n) / 2 - 1e-9) { rd.splice(sd - 1, 2, { c: (td.c * td.n + ud.c * ud.n) / (td.n + ud.n), n: td.n + ud.n }); sd = Math.max(1, sd - 1); } else sd++;
}
var vd = []; rd.forEach(function (wd) { for (var xd = 0; xd < wd.n; xd++) vd.push(wd.c + (xd - (wd.n - 1) / 2) * qd); }); return vd;
}
function Qa(pd, qd) { return Ma(pd, qd).filter(function (rd) { return !rd.oculto; }).map(function (rd) { return { n: rd, p: { nome: rd.nome, cota: $(rd.cota) } }; }); }
function Ra(pd, qd) { var rd = S(), sd = 0; if (qd.niveis && !pd.detalhe) Qa(pd, qd).forEach(function (td) { sd = Math.max(sd, rd.nivel(Q, td.p, "dir").larg); }); return sd; }
function Sa(pd, qd, rd) {
var sd = qd.escala / 1000, td = S(), ud = Q.nivel, vd = Qa(pd, qd), wd = vd.map(function () { return ""; }), xd; if (!vd.length) return "";
xd = td.nivel(Q, vd[0].p, "dir");
var yd = Pa(vd.map(function (Bd) { return Bd.n.y; }), (xd.alto + xd.baixo + 0.7) * sd), zd = ud.lados === 2 ? ["esq", "dir"] : ["dir"], Ad = ' data-mm="' + ud.pena + '" stroke-width="' + ja(ud.pena * L) + '" ' + la;
vd.forEach(function (Bd, Cd) {
wd[Cd] += '<line x1="' + ja(rd.esq) + '" y1="' + ja(Bd.n.y) + '" x2="' + ja(rd.dir) + '" y2="' + ja(Bd.n.y) + '"' + Ad + pa(ud.traco, sd) + ' class="d2-nivel-l"/>';
zd.forEach(function (Dd) {
var Ed = Dd === "esq" ? -1 : 1, Fd = rd[Dd], Gd = Fd + Ed * 4 * sd;
wd[Cd] += '<line x1="' + ja(Fd) + '" y1="' + ja(Bd.n.y) + '" x2="' + ja(Gd) + '" y2="' + ja(yd[Cd]) + '"' + Ad + ' class="d2-nivel-l"/>' +
ta(td.nivel(Q, Bd.p, Dd).pecas, function (Hd, Id) { return [Gd + Hd * sd, yd[Cd] + Id * sd]; }, sd, { t: "d2-nivel-tx", p: "d2-nivel-tri", o: "d2-nivel-tri", l: "d2-nivel-l" });
});
wd[Cd] = '<g class="d2-nivel" data-d2-nivel="' + ia(Bd.n.chave) + '">' + wd[Cd] + "</g>";
});
return wd.join("");
}
function Ta(pd, qd, rd) {
var sd = rd.escala / 1000, td = S(), ud = Q.secao, vd = qd.y0 - 9 * sd, wd = qd.y1 + 3 * sd;
return pd.map(function (xd) {
var yd = '<line x1="' + ja(xd.x) + '" y1="' + ja(vd) + '" x2="' + ja(xd.x) + '" y2="' + ja(wd) + '" data-mm="' + ja(ud.pena * 0.7) + '" stroke-width="' + ja(ud.pena * 0.7 * L) + '" ' + la + pa(ud.traco, sd) + ' class="d2-eixo" style="stroke:' + ud.cor + '"/>';
[[vd, -1, "ini"], [wd, 1, "fim"]].forEach(function (zd) { yd += ta(td.secao(Q, xd, zd[2]), function (Ad, Bd) { return [xd.x + xd.olha * Bd * sd, zd[0] + zd[1] * Ad * sd]; }, sd, { t: "d2-marca-tx", o: "d2-marca-circ", p: "d2-marca-seta", l: "d2-eixo" }); });
return '<g class="d2-marca" data-d2-corte="' + ia(xd.id) + '">' + yd + "</g>";
}).join("");
}
function Ua(pd, qd) {
var rd = qd.escala / 1000, sd = S();
return '<g class="d2-ambientes">' + pd.map(function (td) {
var ud = sd.pisoNoCorte(Q, td.nome, $(td.cota)), vd = 0; ud.forEach(function (wd) { if (wd.t) vd = Math.max(vd, sd.largura(Q, wd.t, wd.h)); });
if (vd * rd > td.x1 - td.x0 - 0.1) return "";
return ta(ud, function (wd, xd) { return [(td.x0 + td.x1) / 2 + wd * rd, td.y + xd * rd]; }, rd, { t: "d2-amb-tx" });
}).join("") + "</g>";
}
function Va(pd, qd, rd, sd) {
var td = rd.escala / 1000, ud = Ma(pd, rd).filter(function (xd) { return !xd.oculto; }), vd = Na(ud, td, rd), wd = "";
ud.forEach(function (xd, yd) { wd += Oa(xd, qd, rd, sd, vd[yd]); });
return wd;
}
function Wa(pd, qd, rd) {
var sd = Q, td = R, ud = T(qd);
if (!ud) { Q = null; R = 1; try { return Xa(pd, qd, rd); } finally { Q = sd; R = td; } }
var vd = S(), wd = {}, xd; for (xd in rd || {}) wd[xd] = rd[xd]; if (wd.p6) wd.p6 = vd.vestirP6(wd.p6, ud);
Q = ud; R = ud.letra.estreita || 1;
try { var yd = Xa(pd, qd, wd); yd.svg = vd.vestirSvg(yd.svg, ud).replace(/^<svg /, '<svg data-d2-visual="' + ud.id + '" style="--d2-papel:' + ud.papel + ";--d2-tinta:" + ud.tinta + ";--d2-fraco:" + ud.tinta + ";--d2-meiotom:" + ud.meio + ";--d2-hach:" + ud.tinta + ";--d2-divisa:" + ud.tinta + ";--d2-acima:" + ud.meio + ";--d2-t-piso:" + ud.meio + '" '); return yd; }
finally { Q = sd; R = td; }
}
function Xa(pd, qd, rd) {
var sd = W(qd), td = b[sd.pena], ud = sd.escala / 1000, vd = O(sd);
if (Q) { var wd = ja(Q.cota.pena * L); td = { rotulo: td.rotulo, corte: td.corte, vista: M, cota: wd, marca: ja(Math.max(Q.cota.pena * 1.6, 0.18) * L) }; pd = Kb(pd, sd); }
if (vd.cota) {
sd.corCotas = H; sd.unidade = "cm"; sd.casas = 0; sd.textoCota = X(sd, 1.8); sd.marcaCota = "obliquo";
td = { rotulo: td.rotulo, corte: td.corte, vista: td.vista, cota: M, marca: M };
}
var xd = ca(pd) || (pd.area && pd.area.x1 > pd.area.x0 && pd.area.y1 > pd.area.y0 ? { x0: pd.area.x0, y0: pd.area.y0, x1: pd.area.x1, y1: pd.area.y1 } : null) || { x0: 0, y0: 0, x1: 1, y1: 1 };
var yd = Ia(pd, sd) ? Ha(pd.esquadrias, pd.portas, ud, pd.cortes, sd) : [];
var zd = ha(pd, sd, yd);
if (Q && pd.tipo === "corte" && pd.chao && pd.chao.segs && pd.chao.segs.length) {
var Ad = Math.max.apply(null, pd.chao.segs.map(function (_e) { return Math.max(_e[1], _e[3]); })) + (/^(pontos|cheio)$/.test(Q.chao.modelo) ? Q.chao.prof + 1.5 : 0) * ud, Bd = Ad - xd.y1;
if (Bd > 0) { zd.forEach(function (_e) { if (_e.eixo === "h") { _e.base += Bd; _e.linha += Bd; } }); xd.y1 = Ad; }
}
var Cd = 32 * ud;
if (yd.length) zd.forEach(function (_e) { Cd = Math.max(Cd, Math.abs(_e.linha - _e.base) + 9 * ud); });
var Dd = sd.convencao === "reforma" ? E : (sd.convencao === "construirDemolir" ? F : null);
var Ed = !!(Dd && (Dd.legenda === false || (rd && rd.semLegenda))), Fd = Dd ? (Dd.novo.hachura ? "url(#d2-hach-n)" : Dd.novo.fill) : null;
var Gd = { x: xd.x0 - Cd, y: xd.y0 - Cd, w: Math.max((xd.x1 - xd.x0) + 2 * Cd + (pd.tipo === "corte" && sd.niveis && !pd.detalhe ? 88 * ud : 0), Dd && !Ed ? 118 * ud : 0), h: (xd.y1 - xd.y0) + 2 * Cd + (sd.titulo ? 10 * ud : 0) + (Dd && !Ed ? 22 * ud : 0) };
var Hd = null;
if (Q && pd.tipo === "corte") {
var Id = Ra(pd, sd), Jd = xd.x1 + 6 * ud, Kd = xd.x0 - 6 * ud, Ld = xd.y1; zd.forEach(function (_e) { if (_e.eixo === "v") { Jd = Math.max(Jd, _e.linha + 6 * ud); Kd = Math.min(Kd, _e.linha - 6 * ud); } else Ld = Math.max(Ld, _e.linha + 4 * ud); });
Hd = { dir: Jd, esq: Q.nivel.lados === 2 ? Kd : xd.x0 - 3 * ud };
var Md = Id ? Jd + (6 + Id) * ud : Jd, Nd = Id && Q.nivel.lados === 2 ? Kd - (6 + Id) * ud : xd.x0 - 8 * ud, Od = xd.y0 - (Q.secao.noCorte && pd.cortesCruzados && pd.cortesCruzados.length ? 22 : 12) * ud, Pd = Math.max(Ld + 4 * ud, xd.y1 + (Q.chao.modelo === "pontos" || Q.chao.modelo === "cheio" ? Q.chao.prof + 5 : 8) * ud) + (sd.titulo ? 14 * ud : 0);
Gd = { x: Nd, y: Od, w: Math.max(Md - Nd, Dd && !Ed ? 118 * ud : 0), h: Pd - Od + (Dd && !Ed ? 22 * ud : 0) };
}
var Qd = pd.cad || [], Rd = "", Sd = "", Td = null;
if (Qd.length) {
var Ud = { x0: Gd.x, y0: Gd.y, x1: Gd.x + Gd.w, y1: Gd.y + Gd.h };
Qd.forEach(function (_e) {
if (_e.norte && pd.tipo === "planta") { Td = _e.norte; return; }
var $e = _e.seg || [];
for (var af = 0; af + 3 < $e.length; af += 4) {
Rd += "M" + ja($e[af]) + " " + ja($e[af + 1]) + "L" + ja($e[af + 2]) + " " + ja($e[af + 3]);
if ($e[af] < Ud.x0) Ud.x0 = $e[af]; if ($e[af] > Ud.x1) Ud.x1 = $e[af]; if ($e[af + 2] < Ud.x0) Ud.x0 = $e[af + 2]; if ($e[af + 2] > Ud.x1) Ud.x1 = $e[af + 2];
if ($e[af + 1] < Ud.y0) Ud.y0 = $e[af + 1]; if ($e[af + 1] > Ud.y1) Ud.y1 = $e[af + 1]; if ($e[af + 3] < Ud.y0) Ud.y0 = $e[af + 3]; if ($e[af + 3] > Ud.y1) Ud.y1 = $e[af + 3];
}
(_e.tx || []).forEach(function (bf) {
var cf = sd.grafico && bf[3], df = X(sd, 2.2) * ud; if (!cf) { Sd += qa(bf[0], bf[1], df, ia(bf[2]), "d2-cad-tx"); return; }
if (cf.canto) { Sd += qa(bf[0] + cf.nx * 4 * ud, bf[1] + cf.ny * 4 * ud + (cf.ny > 0 ? df * 0.72 : 0), df, ia(bf[2]), "d2-cad-tx", cf.nx < 0 ? "end" : "start"); return; }
var ef = Math.atan2(cf.uy, cf.ux) * 180 / Math.PI; if (ef > 90.001) ef -= 180; if (ef <= -89.999) ef += 180;
var ff = ef * Math.PI / 180, gf = -Math.sin(ff), hf = Math.cos(ff), jf = cf.nx * gf + cf.ny * hf > 0 ? 1.2 * ud + df * 0.72 : -1.2 * ud;
Sd += qa(bf[0] + gf * jf, bf[1] + hf * jf, df, ia(bf[2]), "d2-cad-tx", "middle", ja(ef));
});
});
Gd = { x: Ud.x0, y: Ud.y0, w: Ud.x1 - Ud.x0, h: Ud.y1 - Ud.y0 };
}
var Vd = pd.eixos || [];
if (Vd.length) {
var Wd = { x0: Gd.x, y0: Gd.y, x1: Gd.x + Gd.w, y1: Gd.y + Gd.h }, Xd = 9 * ud;
Vd.forEach(function (_e) {
(_e.a ? [_e.a, _e.b] : [[_e.x, xd.y0 - 4 * ud - 2 * Xd]].concat(Q && Q.eixo.onde !== "alto" ? [[_e.x, xd.y1 + 34 * ud]] : [])).forEach(function ($e) {
if ($e[0] - Xd < Wd.x0) Wd.x0 = $e[0] - Xd; if ($e[0] + Xd > Wd.x1) Wd.x1 = $e[0] + Xd;
if ($e[1] - Xd < Wd.y0) Wd.y0 = $e[1] - Xd; if ($e[1] + Xd > Wd.y1) Wd.y1 = $e[1] + Xd;
});
});
Gd = { x: Wd.x0, y: Wd.y0, w: Wd.x1 - Wd.x0, h: Wd.y1 - Wd.y0 };
}
var Yd = (pd.tipo === "planta" && pd.ambientes) ? pd.ambientes : null, Zd = Yd && Yd.legenda && (Yd.legenda.itens || []).length ? Yd.legenda : null, _d = 0, $d = xd.y0;
var ae = 6 * ud, be = xd.x1 + 14 * ud + ae, ce = xd.y0 + 6 * ud + ae;
if (Td) {
$d = ce + ae + 9 * ud;
var de = { x1: Math.max(Gd.x + Gd.w, be + ae + 6 * ud), y1: Math.max(Gd.y + Gd.h, $d) };
Gd = { x: Gd.x, y: Gd.y, w: de.x1 - Gd.x, h: de.y1 - Gd.y };
}
if (Zd) {
_d = xd.x1 + 14 * ud;
var ee = Math.max(String(Zd.titulo || "").length, Zd.itens.reduce(function (_e, $e) { return Math.max(_e, String($e.rotulo || "").length + 6); }, 0));
var fe = X(sd, 2.6) * ud * 0.62 * ee + 4 * ud, ge = 9 * ud + Zd.itens.length * 6 * ud;
var he = { x0: Gd.x, y0: Gd.y, x1: Math.max(Gd.x + Gd.w, _d + fe), y1: Math.max(Gd.y + Gd.h, $d + ge) };
Gd = { x: he.x0, y: he.y0, w: he.x1 - he.x0, h: he.y1 - he.y0 };
}
var ie = (pd.tipo === "planta" && !(rd && rd.semLegenda)) ? Oc(pd.acima) : [], je = 0, ke = 0;
if (ie.length) {
je = Zd ? _d : xd.x1 + 14 * ud; ke = $d + (Zd ? 9 * ud + Zd.itens.length * 6 * ud + 6 * ud : 0);
var le = 10 * ud + X(sd, 2.4) * ud * 0.62 * 27, me = 9 * ud + ie.length * 6 * ud;
var ne = { x0: Gd.x, y0: Gd.y, x1: Math.max(Gd.x + Gd.w, je + le), y1: Math.max(Gd.y + Gd.h, ke + me) };
Gd = { x: ne.x0, y: ne.y0, w: ne.x1 - ne.x0, h: ne.y1 - ne.y0 };
}
var oe = pd.anotP7 && a.BimAnotP7 ? a.BimAnotP7 : null, pe = oe ? oe.caixa(pd.anotP7, sd) : null;
if (pe) { var qe = Math.min(Gd.x, pe.x0), re = Math.min(Gd.y, pe.y0); Gd = { x: qe, y: re, w: Math.max(Gd.x + Gd.w, pe.x1) - qe, h: Math.max(Gd.y + Gd.h, pe.y1) - re }; }
var se = Hd ? Gd.y + Gd.h - 7 * ud : xd.y1 + Cd * 0.62 + 6 * ud;
if (sd.titulo && rd && rd.titulo && pe && pd.tipo === "corte" && pe.y1 > se - 5 * ud) { se = pe.y1 + 7 * ud; Gd = { x: Gd.x, y: Gd.y, w: Gd.w, h: Math.max(Gd.h, se + 8 * ud - Gd.y) }; }
if (pd.marcasP6 && pd.marcasP6.length) Gd = uc(pd.marcasP6, Gd, ud);
var te = (!Dd && pd.tipo === "planta" && pd.blocos) ? Ya(pd.blocos, sd, td, pd.blocosX) : null;
var ue = !Dd && pd.tipo === "planta" && pd.telas && pd.telas.length ? pd.telas : null, ve = null;
if (ue && !(sd.titulo && rd && rd.titulo)) { ve = Gd.y + Gd.h + 3 * ud; Gd = { x: Gd.x, y: Gd.y, w: Math.max(Gd.w, xd.x0 + (sd.letraMin ? 8 + 27 * 0.72 * sd.letraMin : 80) * ud - Gd.x), h: Gd.h + 5 * ud }; }
if (te && te.caixa) {
var we = te.caixa, xe = Math.min(Gd.x, we.x0 - 3 * ud), ye = Math.min(Gd.y, we.y0 - 3 * ud);
Gd = { x: xe, y: ye, w: Math.max(Gd.x + Gd.w, we.x1 + 3 * ud) - xe, h: Math.max(Gd.y + Gd.h, we.y1 + 3 * ud) - ye };
}
var ze = !Dd && pd.tipo === "corte" && pd.alvMontagem && pd.alvMontagem.ok ? a.AlvCorte : null, Ae = ze ? ze.svg(pd.alvMontagem, { k: ud, px: L, ns: la }) : null, Be = null;
if (Ae && !(rd && rd.semLegenda)) { Be = ze.legenda(pd.alvMontagem, { k: ud, px: L, ns: la, x: xd.x0, y: Gd.y + Gd.h + 1 * ud, w: xd.x1 - xd.x0 }); Gd = { x: Gd.x, y: Gd.y, w: Math.max(Gd.w, xd.x0 + Be.w - Gd.x), h: Gd.h + Be.h + 3 * ud }; }
var Ce = [];
var De = rd && rd.p6 ? qc(pd, sd, rd.p6, Ae ? Ae.frente : "") : null;
Ce.push('<svg xmlns="http://www.w3.org/2000/svg" class="d2-svg" data-d2-tipo="' + ia(pd.tipo) + '" viewBox="' + ja(Gd.x) + " " + ja(Gd.y) + " " + ja(Gd.w) + " " + ja(Gd.h) + '" preserveAspectRatio="xMidYMid meet"' + (De ? ' data-d2-p6="1"' : "") + ">");
Ce.push("<defs>" +
'<pattern id="d2-hach" patternUnits="userSpaceOnUse" width="' + ja(1.6 * ud) + '" height="' + ja(1.6 * ud) + '" patternTransform="rotate(45)">' +
'<line x1="0" y1="0" x2="0" y2="' + ja(1.6 * ud) + '" stroke="#1a1a1a" stroke-width="' + ja(0.18 * ud) + '"/></pattern>' +
(vd.cam ? '<pattern id="d2-hach-ex" patternUnits="userSpaceOnUse" width="' + ja(1.6 * ud) + '" height="' + ja(1.6 * ud) + '" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="' + ja(1.6 * ud) + '" stroke="' + K + '" stroke-width="' + ja(0.25 * ud) + '"/></pattern>' : "") +
(Dd && Dd.pisoHachura ? '<pattern id="d2-hach-piso" patternUnits="userSpaceOnUse" width="' + ja(2 * ud) + '" height="' + ja(2 * ud) + '" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="' + ja(2 * ud) + '" stroke="' + Dd.pisoHachura + '" stroke-width="' + ja(0.25 * ud) + '"/></pattern>' : "") +
(Dd && Dd.novo.hachura ? '<pattern id="d2-hach-n" patternUnits="userSpaceOnUse" width="' + ja(1.6 * ud) + '" height="' + ja(1.6 * ud) + '" patternTransform="rotate(45)"><rect width="' + ja(1.6 * ud) + '" height="' + ja(1.6 * ud) + '" fill="' + Dd.novo.fill + '"/><line x1="0" y1="0" x2="0" y2="' + ja(1.6 * ud) + '" stroke="' + Dd.novo.hachura + '" stroke-width="' + ja(0.22 * ud) + '"/></pattern>' : "") +
(sd.preenchimento === "cruzada" || sd.preenchimento === "concreto" || sd.preenchimento === "tijolo" ? h(sd.preenchimento, ud) : "") +
t(sd, ud) +
(Q && Q.chao.modelo === "pontos" ? '<pattern id="d2-hach-vp" patternUnits="userSpaceOnUse" width="' + ja(1.3 * ud) + '" height="' + ja(1.3 * ud) + '"><circle cx="' + ja(0.33 * ud) + '" cy="' + ja(0.33 * ud) + '" r="' + ja(0.13 * ud) + '" fill="' + Q.chao.cor + '"/><circle cx="' + ja(0.98 * ud) + '" cy="' + ja(0.98 * ud) + '" r="' + ja(0.13 * ud) + '" fill="' + Q.chao.cor + '"/></pattern>' : "") +
(De ? De.defs : "") + "</defs>");
Ce.push('<rect x="' + ja(Gd.x) + '" y="' + ja(Gd.y) + '" width="' + ja(Gd.w) + '" height="' + ja(Gd.h) + '" class="d2-papel"/>');
if (Q) { if (pd.chao && pd.tipo === "corte") Ce.push(Ib(pd.chao, sd)); if (pd.fundoImg) Ce.push(Jb(pd.fundoImg)); }
if (Rd) Ce.push('<g class="d2-cad"><path d="' + Rd + '" class="d2-cad-l" stroke-width="' + ja(td.vista * 0.8) + '" ' + la + "/>" + Sd + "</g>");
if (Yd) Ce.push(xb(Yd));
if (Yd && Yd.paginacao) Ce.push(Hb(Yd.paginacao, sd, td));
if (pd.tipo === "planta" && pd.subj) Ce.push(nc(pd.subj));
if (pd.tipo === "planta" && pd.acima && pd.acima.length) Ce.push(md(pd.acima, sd, td, pd.acimaRotulo, rd && rd.p6 ? rd.p6 : null, id(pd.esquadrias, yd)));
if (De) Ce.push(De.corpo); else {
var Ee = "", Fe = !!(rd && rd.porCategoria);
if (Fe) {
var Ge = {}, He = [];
(pd.linhas || []).forEach(function (_e, $e) { var af = (pd.linhasK && pd.linhasK[$e]) || "_"; if (!(af in Ge)) { Ge[af] = ""; He.push(af); } Ge[af] += "M" + ja(_e[0]) + " " + ja(_e[1]) + "L" + ja(_e[2]) + " " + ja(_e[3]); });
He.forEach(function (_e) { Ce.push('<path d="' + Ge[_e] + '" class="d2-vista" data-cat="' + ia(_e) + '" stroke-width="' + td.vista + '" ' + la + "/>"); });
} else {
(pd.linhas || []).forEach(function (_e) { Ee += "M" + ja(_e[0]) + " " + ja(_e[1]) + "L" + ja(_e[2]) + " " + ja(_e[3]); });
if (Ee) Ce.push('<path d="' + Ee + '" class="d2-vista" stroke-width="' + td.vista + '" ' + la + "/>");
}
if (Ae && Ae.frente) Ce.push(Ae.frente);
var Ie = v(sd.preenchimento), Je = !Dd && !sd.corteForcado && !vd.cam ? q(sd, "alvenaria") : null; if (Je) Ie = s(Je);
var Ke = "", Le = "", Me = {}, Ne = {}, Oe = "";
(pd.cortes || []).forEach(function (_e) {
if (_e.fase) { var $e = Me[_e.fase] || (Me[_e.fase] = { f: "", a: "" }); if (_e.fechado) { if (_e.semContorno) $e.s = ($e.s || "") + ka(_e.pts, true); else $e.f += ka(_e.pts, true); } else $e.a += ka(_e.pts, false); return; }
if (_e.fechado && _e.semContorno && !Fe) { Oe += ka(_e.pts, true); return; }
if (_e.fechado) Ke += ka(_e.pts, true, _e.arcos); else Le += ka(_e.pts, false, _e.arcos);
if (Fe) { var af = _e.k || "_"; var bf = Ne[af] || (Ne[af] = { f: "", a: "" }); if (_e.fechado && _e.semContorno) bf.s = (bf.s || "") + ka(_e.pts, true); else if (_e.fechado) bf.f += ka(_e.pts, true, _e.arcos); else bf.a += ka(_e.pts, false, _e.arcos); }
});
var Pe = Dd ? ' style="stroke:' + Dd.novo.cor + '"' : "";
if (Fe) {
Object.keys(Ne).forEach(function (_e) {
var $e = Ne[_e], af = ' data-cat="' + ia(_e) + '"';
if ($e.s) Ce.push('<path d="' + $e.s + '" fill="' + (Dd ? Fd : Ie) + '" fill-rule="evenodd" class="d2-corte' + (Dd ? " d2-corte-novo" : "") + '"' + af + ' stroke-opacity="0"' + Pe + ' stroke-width="' + td.corte + '" ' + la + "/>");
if ($e.f) Ce.push('<path d="' + $e.f + '" fill="' + (Dd ? Fd : Ie) + '" fill-rule="evenodd" class="d2-corte' + (Dd ? " d2-corte-novo" : "") + '"' + af + Pe + ' stroke-width="' + td.corte + '" ' + la + "/>");
if ($e.a) Ce.push('<path d="' + $e.a + '" fill="none" class="d2-corte' + (Dd ? " d2-corte-novo" : "") + '"' + af + Pe + ' stroke-width="' + td.corte + '" ' + la + "/>");
});
} else {
if (Oe) Ce.push('<path d="' + Oe + '" fill="' + (Dd ? Fd : Ie) + '" fill-rule="evenodd" class="d2-corte' + (Dd ? " d2-corte-novo" : "") + '" stroke-opacity="0"' + Pe + ' stroke-width="' + td.corte + '" ' + la + "/>");
if (Ke) Ce.push('<path d="' + Ke + '" fill="' + (Dd ? Fd : Ie) + '" fill-rule="evenodd" class="d2-corte' + (Dd ? " d2-corte-novo" : "") + '"' + Pe + ' stroke-width="' + td.corte + '" ' + la + "/>");
if (Le) Ce.push('<path d="' + Le + '" fill="none" class="d2-corte' + (Dd ? " d2-corte-novo" : "") + '"' + Pe + ' stroke-width="' + td.corte + '" ' + la + "/>");
}
}
if (Dd && De) {
var Qe = "", Re = "", Se = "";
Me = {};
(pd.cortes || []).forEach(function (_e) {
var $e = rd.p6.estilos && _e.k ? rd.p6.estilos[_e.k] : null; if ($e && ($e.visivel === false || $e.oculto)) return;
var af = U.test(String(_e.t || _e.ifc || "IFCWALL"));
var bf = _e.fechado && _e.semContorno;
if (_e.fase) { var cf = Me[_e.fase] || (Me[_e.fase] = { f: "", a: "" }); if (bf) { if (af) cf.s = (cf.s || "") + ka(_e.pts, true); } else if (_e.fechado && af) cf.f += ka(_e.pts, true, _e.arcos); else cf.a += ka(_e.pts, !!_e.fechado, _e.arcos); return; }
if (!af) return; if (bf) Se += ka(_e.pts, true); else if (_e.fechado) Qe += ka(_e.pts, true, _e.arcos); else Re += ka(_e.pts, false, _e.arcos); });
if (Se) Ce.push('<path d="' + Se + '" fill="' + Fd + '" fill-rule="evenodd" class="d2-corte d2-corte-novo" stroke-opacity="0" style="stroke:' + Dd.novo.cor + '" stroke-width="' + td.corte + '" ' + la + "/>");
if (Qe) Ce.push('<path d="' + Qe + '" fill="' + Fd + '" fill-rule="evenodd" class="d2-corte d2-corte-novo" style="stroke:' + Dd.novo.cor + '" stroke-width="' + td.corte + '" ' + la + "/>");
if (Re) Ce.push('<path d="' + Re + '" fill="none" class="d2-corte d2-corte-novo" style="stroke:' + Dd.novo.cor + '" stroke-width="' + td.corte + '" ' + la + "/>");
}
Ce.push(qb(Me, pd.linhasFase, td, ud, Dd));
if (Dd && !Ed) Ce.push(rb(Dd, Gd, ud, td, sd));
if (pd.portas && pd.portas.length) Ce.push(ub(pd.portas, sd, td, rd && rd.p6 ? rd.p6 : null));
if (!Dd && pd.tipo === "planta" && pd.wf && pd.wf.length) Ce.push((pd.wfFundo ? '<g opacity="0.32">' : "") + nb(pd.wf, sd, td, rd && rd.p6 && rd.p6.nivelDetalhe ? rd.p6.nivelDetalhe : "alto", rd && rd.p6 && rd.p6.penas) + (pd.wfFundo ? "</g>" : ""));
if (te) Ce.push(te.svg);
if (ue) Ce.push(_a(ue, td) + (ve != null ? Za(xd.x0, ve, ud, td, sd) : ""));
if (Ae && Ae.corte) Ce.push(Ae.corte);
if (Be) Ce.push(Be.svg);
if (De && De.cima) Ce.push('<g class="d2-p6 d2-p6-cima">' + De.cima + "</g>");
if (!De && pd.instImagens) Ce.push(Qb(pd.instImagens, pd.instClip));
if (pd.inst) Ce.push(Sb(pd.inst, ud, td, sd));
if (pd.eleRef && pd.eleRef.itens && pd.eleRef.itens.length) Ce.push(Tb(pd.eleRef, ud, sd));
if (pd.detalhe) Ce.push(oc(pd.detalhe, ud, rd && rd.p6 ? rd.p6.penas : null));
if (oe) Ce.push(oe.svg(pd.anotP7, sd, td, "fundo"));
if (pd.chao && pd.tipo === "corte") Ce.push(Lb(pd.chao, sd, td));
if (pd.tipo === "corte" && sd.niveis && !pd.detalhe) { var Te = Hd ? Sa(pd, sd, Hd) : Va(pd, xd, sd, td); if (Te) Ce.push(Te); }
if (Q && pd.tipo === "corte" && !pd.detalhe) { if (Q.secao.noCorte && pd.cortesCruzados && pd.cortesCruzados.length) Ce.push(Ta(pd.cortesCruzados, xd, sd)); if (Q.ambiente.noCorte && pd.comodosCorte && pd.comodosCorte.length) Ce.push(Ua(pd.comodosCorte, sd)); }
if (pd.tipo === "planta" && sd.marcasCorte) (pd.marcas || []).forEach(function (_e) { Ce.push(va(_e, sd, td, zd)); });
if (pd.tipo === "planta" && pd.caimentos && pd.caimentos.length && sd.caimentoTelha !== false) Ce.push(wa(pd.caimentos, sd, td));
if (yd.length) Ce.push(Ja(pd.esquadrias, sd, td, yd));
if (pd.marcasP6 && pd.marcasP6.length) Ce.push(tc(pd.marcasP6, sd, td));
Vd.forEach(function (_e) { Ce.push(Ka(_e, xd, sd, td)); });
var Ue = false; try { Ue = !!(a.BimPrevia && typeof a.BimPrevia.hidro === "function" && !a.BimPrevia.hidro()); } catch (_e) { Ue = false; }
var Ve = Ue ? null : {};
var We = new Array(zd.length);
zd.map(function (_e, $e) { return { c: _e, i: $e }; }).sort(function (_e, $e) { return Math.abs($e.c.b - $e.c.a) - Math.abs(_e.c.b - _e.c.a) || _e.i - $e.i; })
.forEach(function (_e) { We[_e.i] = ra(_e.c, sd, td, Ve); });
We.forEach(function (_e) { Ce.push(_e); });
if (pd.tipo === "planta" && sd.cotas) (pd.cotasModelo || []).forEach(function (_e) { Ce.push(sa(_e, sd, td)); });
zb = vd.etq ? yd.map(function (_e, $e) { return { L: _e, texto: pd.esquadrias[$e].texto }; }) : [];
if (Yd) Ce.push(Db(Yd, sd, td, pd, yd));
if (Yd && vd.etq && Yd.acab && Yd.acab.length) Ce.push(Fb(Yd.acab, sd, td));
if (Td) Ce.push(Mb(Td, be, ce, ae, ud, td, sd));
if (Zd) Ce.push(Ob(Zd, _d, $d, ud, td, sd));
if (ie.length) Ce.push(Nb(ie, je, ke, ud, td, sd));
if (oe) Ce.push(oe.svg(pd.anotP7, sd, td, "frente"));
if (pd.tipo === "planta" && pd.anotacao) {
var Xe = a.BimAnot || (typeof require === "function" ? (function () { try { return require("./bimanot.js"); } catch (_e) { return null; } })() : null);
if (Xe && Xe.svgPlanta) Ce.push(Xe.svgPlanta(pd.anotacao, sd, td));
}
if (sd.titulo && rd && rd.titulo && Q) {
var Ye = S().titulo(Q, rd.titulo, "ESC 1:" + sd.escala, (xd.x1 - xd.x0) / ud);
Ce.push('<g class="d2-titulo">' + ta(Ye.pecas, function (_e, $e) { return [xd.x0 + _e * ud, se + $e * ud]; }, ud, { t: "d2-tit-tx", l: "d2-tit-l" }) + (ue ? Za(xd.x0 + 20 * ud, se + 4.6 * ud, ud, td, sd) : "") + "</g>");
} else if (sd.titulo && rd && rd.titulo) {
var Ze = se;
Ce.push('<g class="d2-titulo">' + qa(xd.x0, Ze, X(sd, 3.4) * ud, ia(String(rd.titulo).toUpperCase()), "d2-tit-tx") +
'<line x1="' + ja(xd.x0) + '" y1="' + ja(Ze + 1.2 * ud) + '" x2="' + ja(xd.x0 + Math.max(40 * ud, (xd.x1 - xd.x0) * 0.4)) + '" y2="' + ja(Ze + 1.2 * ud) + '" stroke-width="' + td.corte + '" ' + la + ' class="d2-tit-l"/>' +
qa(xd.x0, Ze + 4.6 * ud, X(sd, 2.4) * ud, "ESC 1:" + sd.escala, "d2-tit-esc") +
(ue ? Za(xd.x0 + 20 * ud, Ze + 4.6 * ud, ud, td, sd) : "") + "</g>");
}
Ce.push("</svg>");
return { svg: Ce.join(""), caixa: xd, vb: Gd, cotas: zd, estilo: sd };
}
function Ya(pd, qd, rd, sd) {
var td = a.AlvPlanta;
if (!td && typeof require === "function") { try { td = require("./alvplanta.js"); } catch (xd) {} }
if (!td) return { svg: "", caixa: null };
var ud = qd.escala / 1000, vd = sd || {};
var wd = td.svgCorpo(pd, vd.graute, { k: ud, fina: ja(rd.vista * 0.6), pena: rd.vista, ns: la, cotas: vd.cotas, legenda: vd.legenda,
traco: function (xd) { return pa(xd, ud); } });
return { svg: '<g class="d2-bloco-planta">' + wd.svg + "</g>", caixa: wd.caixa };
}
function Za(pd, qd, rd, sd, td) {
return '<path class="d2-tela-leg" d="M' + ja(pd) + " " + ja(qd - 1.7 * rd) + "h" + ja(6 * rd) + "v" + ja(1.6 * rd) + "h" + ja(-6 * rd) + 'z" fill="#B0127B" fill-opacity="0.45" stroke="#B0127B" stroke-width="' + sd.vista + '" ' + la + "/>" +
qa(pd + 7.5 * rd, qd, X(td, 2.4) * rd, "TELA DE AMARRAÇÃO NA JUNTA", "d2-tit-esc");
}
function _a(pd, qd) {
return '<g class="d2-telas" style="pointer-events:none">' + pd.map(function (rd) {
return '<path class="d2-tela" data-tela="' + ia(rd.id) + '" d="M' + rd.pts.map(function (sd) { return ja(sd[0]) + " " + ja(sd[1]); }).join("L") + 'Z" fill="#B0127B" fill-opacity="0.45" stroke="#B0127B" stroke-width="' + qd.vista + '" ' + la + "/>";
}).join("") + "</g>";
}
function $a(pd) {
function qd(sd) { return ja(sd * pd); }
var rd = '#1a1a1a';
return '<defs>' +
'<pattern id="d2-wf-osb" patternUnits="userSpaceOnUse" width="' + qd(2.6) + '" height="' + qd(2.6) + '"><rect width="' + qd(2.6) + '" height="' + qd(2.6) + '" fill="#fff"/><path d="M' + qd(0.2) + ' ' + qd(0.6) + 'L' + qd(1.4) + ' ' + qd(0.2) + 'M' + qd(1.5) + ' ' + qd(1.9) + 'L' + qd(2.5) + ' ' + qd(1.1) + 'M' + qd(0.3) + ' ' + qd(2.4) + 'L' + qd(1.0) + ' ' + qd(1.6) + '" stroke="' + rd + '" stroke-width="' + qd(0.16) + '" fill="none"/></pattern>' +
'<pattern id="d2-wf-la" patternUnits="userSpaceOnUse" width="' + qd(3) + '" height="' + qd(2.4) + '"><rect width="' + qd(3) + '" height="' + qd(2.4) + '" fill="#fff"/><path d="M0 ' + qd(1.2) + 'Q' + qd(0.75) + ' ' + qd(0.1) + ' ' + qd(1.5) + ' ' + qd(1.2) + 'T' + qd(3) + ' ' + qd(1.2) + '" stroke="' + rd + '" stroke-width="' + qd(0.14) + '" fill="none"/></pattern>' +
'<pattern id="d2-wf-gesso" patternUnits="userSpaceOnUse" width="' + qd(1.4) + '" height="' + qd(1.4) + '"><rect width="' + qd(1.4) + '" height="' + qd(1.4) + '" fill="#fff"/><circle cx="' + qd(0.35) + '" cy="' + qd(0.35) + '" r="' + qd(0.13) + '" fill="' + rd + '"/><circle cx="' + qd(1.05) + '" cy="' + qd(1.05) + '" r="' + qd(0.13) + '" fill="' + rd + '"/></pattern>' +
'<pattern id="d2-wf-cimenticia" patternUnits="userSpaceOnUse" width="' + qd(1.1) + '" height="' + qd(1.1) + '" patternTransform="rotate(45)"><rect width="' + qd(1.1) + '" height="' + qd(1.1) + '" fill="#fff"/><line x1="0" y1="0" x2="0" y2="' + qd(1.1) + '" stroke="' + rd + '" stroke-width="' + qd(0.16) + '"/></pattern>' +
'<pattern id="d2-wf-ripa" patternUnits="userSpaceOnUse" width="' + qd(1.6) + '" height="' + qd(1.6) + '"><rect width="' + qd(1.6) + '" height="' + qd(1.6) + '" fill="#fff"/><line x1="' + qd(0.4) + '" y1="0" x2="' + qd(0.4) + '" y2="' + qd(1.6) + '" stroke="' + rd + '" stroke-width="' + qd(0.14) + '"/></pattern>' +
'<pattern id="d2-wf-madeira" patternUnits="userSpaceOnUse" width="' + qd(2.2) + '" height="' + qd(2.2) + '" patternTransform="rotate(45)"><rect width="' + qd(2.2) + '" height="' + qd(2.2) + '" fill="#fff"/><line x1="0" y1="0" x2="0" y2="' + qd(2.2) + '" stroke="' + rd + '" stroke-width="' + qd(0.16) + '"/><line x1="0" y1="' + qd(1.1) + '" x2="' + qd(2.2) + '" y2="' + qd(1.1) + '" stroke="' + rd + '" stroke-width="' + qd(0.16) + '"/></pattern>' +
'<pattern id="d2-wf-alvenaria" patternUnits="userSpaceOnUse" width="' + qd(1.5) + '" height="' + qd(1.5) + '" patternTransform="rotate(45)"><rect width="' + qd(1.5) + '" height="' + qd(1.5) + '" fill="#fff"/><line x1="0" y1="0" x2="0" y2="' + qd(1.5) + '" stroke="' + rd + '" stroke-width="' + qd(0.14) + '"/></pattern>' +
'<pattern id="d2-wf-bloco" patternUnits="userSpaceOnUse" width="' + qd(2) + '" height="' + qd(2) + '" patternTransform="rotate(45)"><rect width="' + qd(2) + '" height="' + qd(2) + '" fill="#fff"/><line x1="0" y1="0" x2="0" y2="' + qd(2) + '" stroke="' + rd + '" stroke-width="' + qd(0.14) + '"/><circle cx="' + qd(1) + '" cy="' + qd(1) + '" r="' + qd(0.12) + '" fill="' + rd + '"/></pattern>' +
'<pattern id="d2-wf-concreto" patternUnits="userSpaceOnUse" width="' + qd(3) + '" height="' + qd(3) + '"><rect width="' + qd(3) + '" height="' + qd(3) + '" fill="#fff"/><circle cx="' + qd(0.5) + '" cy="' + qd(0.7) + '" r="' + qd(0.12) + '" fill="' + rd + '"/><circle cx="' + qd(2.2) + '" cy="' + qd(2.4) + '" r="' + qd(0.1) + '" fill="' + rd + '"/><path d="M' + qd(1.6) + ' ' + qd(0.4) + 'L' + qd(2.3) + ' ' + qd(1.1) + 'L' + qd(1.4) + ' ' + qd(1.2) + 'Z M' + qd(0.4) + ' ' + qd(1.9) + 'L' + qd(1.0) + ' ' + qd(2.6) + 'L' + qd(0.2) + ' ' + qd(2.7) + 'Z" stroke="' + rd + '" stroke-width="' + qd(0.1) + '" fill="none"/></pattern>' +
'<pattern id="d2-wf-argamassa" patternUnits="userSpaceOnUse" width="' + qd(0.8) + '" height="' + qd(0.8) + '"><rect width="' + qd(0.8) + '" height="' + qd(0.8) + '" fill="#fff"/><circle cx="' + qd(0.2) + '" cy="' + qd(0.2) + '" r="' + qd(0.07) + '" fill="' + rd + '"/><circle cx="' + qd(0.6) + '" cy="' + qd(0.6) + '" r="' + qd(0.07) + '" fill="' + rd + '"/></pattern>' +
'<pattern id="d2-wf-eps" patternUnits="userSpaceOnUse" width="' + qd(2.4) + '" height="' + qd(2.4) + '"><rect width="' + qd(2.4) + '" height="' + qd(2.4) + '" fill="#fff"/><circle cx="' + qd(0.6) + '" cy="' + qd(0.6) + '" r="' + qd(0.1) + '" fill="' + rd + '"/><circle cx="' + qd(1.8) + '" cy="' + qd(1.8) + '" r="' + qd(0.1) + '" fill="' + rd + '"/></pattern>' +
'<pattern id="d2-wf-celular" patternUnits="userSpaceOnUse" width="' + qd(2) + '" height="' + qd(2) + '"><rect width="' + qd(2) + '" height="' + qd(2) + '" fill="#fff"/><circle cx="' + qd(0.6) + '" cy="' + qd(0.6) + '" r="' + qd(0.35) + '" stroke="' + rd + '" stroke-width="' + qd(0.1) + '" fill="none"/><circle cx="' + qd(1.5) + '" cy="' + qd(1.4) + '" r="' + qd(0.25) + '" stroke="' + rd + '" stroke-width="' + qd(0.1) + '" fill="none"/></pattern>' +
'</defs>';
}
function ab(pd) {
var qd = 1e-3, rd = 4e-4, sd = 2e-4, td = {}, ud = [], vd = { ext: [], int: [] };
(pd || []).forEach(function (Ed) {
var Fd = Ed.pts || [], Gd = Fd.length, Hd, Id = 0; if (Gd > 1 && Math.abs(Fd[0][0] - Fd[Gd - 1][0]) < 1e-9 && Math.abs(Fd[0][1] - Fd[Gd - 1][1]) < 1e-9) Gd--; if (Gd < 3) return;
var Jd = [Infinity, Infinity, -Infinity, -Infinity];
for (Hd = 0; Hd < Gd; Hd++) { var Kd = Fd[Hd], Ld = Fd[(Hd + 1) % Gd]; Id += Kd[0] * Ld[1] - Ld[0] * Kd[1]; Jd[0] = Math.min(Jd[0], Kd[0]); Jd[1] = Math.min(Jd[1], Kd[1]); Jd[2] = Math.max(Jd[2], Kd[0]); Jd[3] = Math.max(Jd[3], Kd[1]); }
if (!(Math.abs(Id) > 1e-9)) return; ud.push({ P: Fd, n: Gd, bx: Jd, g: Ed.g, A: Id, it: Ed });
});
var wd = {}; ud.forEach(function (Ed) { if (Ed.g != null) (wd[Ed.g] = wd[Ed.g] || []).push(Ed); });
ud.forEach(function (Ed) {
var Fd = Ed.P, Gd = Ed.n, Hd = Ed.A, Id = Ed.it, Jd, Kd = false, Ld = Ed.g != null ? wd[Ed.g] : null; if (Id.soCorpo) return;
if (Ld && Ld.length > 1) {
var Md = Fd[1][0] - Fd[0][0], Nd = Fd[1][1] - Fd[0][1], Od = Math.sqrt(Md * Md + Nd * Nd) || 1, Pd = Hd > 0 ? 1e-3 : -1e-3, Qd = (Fd[0][0] + Fd[1][0]) / 2 - Nd / Od * Pd, Rd = (Fd[0][1] + Fd[1][1]) / 2 + Md / Od * Pd;
Ld.forEach(function (be) { if (be !== Ed && Ad(be, Qd, Rd)) Kd = !Kd; });
}
if (Kd) Hd = -Hd;
for (Jd = 0; Jd < Gd; Jd++) {
var Sd = Fd[Jd], Td = Fd[(Jd + 1) % Gd], Ud = Td[0] - Sd[0], Vd = Td[1] - Sd[1], Wd = Math.sqrt(Ud * Ud + Vd * Vd), Xd = Hd > 0 ? 1 : -1; if (!(Wd > sd)) continue;
Ud /= Wd; Vd /= Wd; if (Ud < -1e-6 || (Math.abs(Ud) <= 1e-6 && Vd < 0)) { Ud = -Ud; Vd = -Vd; Xd = -Xd; }
var Yd = Math.atan2(Vd, Ud), Zd = Math.round(Math.PI / 2 / qd), _d;
if (Yd < -Math.PI / 2 + qd / 2) { Ud = -Ud; Vd = -Vd; Xd = -Xd; _d = Zd; } else _d = Yd > Math.PI / 2 - qd / 2 ? Zd : Math.round(Yd / qd);
var $d = Sd[0] * Ud + Sd[1] * Vd, ae = Td[0] * Ud + Td[1] * Vd;
(td[_d] = td[_d] || []).push({ o: Ud * Sd[1] - Vd * Sd[0], t0: Math.min($d, ae), t1: Math.max($d, ae), s: Xd, dx: Ud, dy: Vd, h: String(Id.camada || "") + "|" + String(Id.hach || "") });
}
});
var xd = 2, yd = {};
ud.forEach(function (Ed, Fd) { for (var Gd = Math.floor((Ed.bx[0] - 1e-3) / xd); Gd <= Math.floor((Ed.bx[2] + 1e-3) / xd); Gd++) for (var Hd = Math.floor((Ed.bx[1] - 1e-3) / xd); Hd <= Math.floor((Ed.bx[3] + 1e-3) / xd); Hd++) (yd[Gd + "," + Hd] = yd[Gd + "," + Hd] || []).push(Fd); });
function zd(Ed, Fd, Gd, Hd) {
var Id = Math.floor(Ed / xd), Jd = Math.floor(Gd / xd), Kd = Math.floor(Fd / xd), Ld = Math.floor(Hd / xd); if (Id === Jd && Kd === Ld) return yd[Id + "," + Kd] || [];
var Md = {}, Nd = []; for (var Od = Id; Od <= Jd; Od++) for (var Pd = Kd; Pd <= Ld; Pd++) (yd[Od + "," + Pd] || []).forEach(function (Qd) { if (!Md[Qd]) { Md[Qd] = 1; Nd.push(Qd); } }); return Nd;
}
function Ad(Ed, Fd, Gd) {
var Hd = Ed.bx, Id = false; if (Fd < Hd[0] || Fd > Hd[2] || Gd < Hd[1] || Gd > Hd[3]) return false;
for (var Jd = 0, Kd = Ed.n - 1; Jd < Ed.n; Kd = Jd++) { var Ld = Ed.P[Jd], Md = Ed.P[Kd]; if ((Ld[1] > Gd) !== (Md[1] > Gd) && Fd < (Md[0] - Ld[0]) * (Gd - Ld[1]) / (Md[1] - Ld[1]) + Ld[0]) Id = !Id; }
return Id;
}
function Bd(Ed, Fd) {
var Gd = zd(Ed, Fd, Ed, Fd), Hd = null, Id, Jd;
for (Id = 0; Id < Gd.length; Id++) {
Jd = ud[Gd[Id]]; if (!Ad(Jd, Ed, Fd)) continue; if (Jd.g == null) return true;
Hd = Hd || {}; Hd[Jd.g] = !Hd[Jd.g];
}
if (Hd) for (Id in Hd) if (Hd[Id]) return true;
return false;
}
function Cd(Ed, Fd, Gd) {
var Hd = Ed.g, Id = function (Pd) { return -Hd.dy * Ed.o + Hd.dx * Pd; }, Jd = function (Pd) { return Hd.dx * Ed.o + Hd.dy * Pd; }, Kd = Math.min(Id(Fd), Id(Gd)) - 1e-3, Ld = Math.max(Id(Fd), Id(Gd)) + 1e-3, Md = Math.min(Jd(Fd), Jd(Gd)) - 1e-3, Nd = Math.max(Jd(Fd), Jd(Gd)) + 1e-3, Od = [];
zd(Kd, Md, Ld, Nd).forEach(function (Pd) {
var Qd = ud[Pd]; if (Qd.bx[0] > Ld || Qd.bx[2] < Kd || Qd.bx[1] > Nd || Qd.bx[3] < Md) return;
for (var Rd = 0; Rd < Qd.n; Rd++) {
var Sd = Qd.P[Rd], Td = Qd.P[(Rd + 1) % Qd.n], Ud = Hd.dx * Sd[1] - Hd.dy * Sd[0] - Ed.o, Vd = Hd.dx * Td[1] - Hd.dy * Td[0] - Ed.o; if (!(Ud > 6e-4 && Vd < -6e-4) && !(Ud < -6e-4 && Vd > 6e-4)) continue;
var Wd = Ud / (Ud - Vd), Xd = (Sd[0] + (Td[0] - Sd[0]) * Wd) * Hd.dx + (Sd[1] + (Td[1] - Sd[1]) * Wd) * Hd.dy; if (Xd > Fd + sd && Xd < Gd - sd) Od.push(Xd);
}
});
return Od;
}
function Dd(Ed, Fd, Gd, Hd) { var Id = Fd.g, Jd = -Id.dy * Fd.o, Kd = Id.dx * Fd.o; Ed.push([Jd + Id.dx * Gd, Kd + Id.dy * Gd, Jd + Id.dx * Hd, Kd + Id.dy * Hd]); }
Object.keys(td).forEach(function (Ed) {
var Fd = td[Ed].sort(function (Yd, Zd) { return Yd.o - Zd.o; }), Gd = 0;
while (Gd < Fd.length) {
var Hd = Gd + 1; while (Hd < Fd.length && Fd[Hd].o - Fd[Hd - 1].o <= rd) Hd++;
var Id = Fd.slice(Gd, Hd), Jd = [], Kd = 0; Gd = Hd; Id.forEach(function (Yd) { Jd.push(Yd.t0, Yd.t1); Kd += Yd.o; }); Kd /= Id.length; Jd.sort(function (Yd, Zd) { return Yd - Zd; });
var Ld = null, Md = { g: Id[0], o: Kd }, Nd = [];
for (var Od = 0; Od + 1 < Jd.length; Od++) if (Jd[Od + 1] - Jd[Od] > sd) Nd = Nd.concat(Cd(Md, Jd[Od], Jd[Od + 1]));
if (Nd.length) Jd = Jd.concat(Nd).sort(function (Yd, Zd) { return Yd - Zd; });
for (Od = 0; Od + 1 < Jd.length; Od++) {
var Pd = Jd[Od], Qd = Jd[Od + 1]; if (Qd - Pd < sd) continue;
var Rd = (Pd + Qd) / 2, Sd = null, Td = null; Id.forEach(function (Yd) { if (Yd.t0 <= Rd && Yd.t1 >= Rd) { if (Yd.s > 0) Sd = Yd; else Td = Yd; } });
var Ud = Sd && Td ? (Sd.h === Td.h ? null : "int") : (Sd || Td ? "ext" : null);
if (Ud === "ext") { var Vd = -Md.g.dy * Kd + Md.g.dx * Rd, Wd = Md.g.dx * Kd + Md.g.dy * Rd, Xd = Sd ? -6e-4 : 6e-4; if (Bd(Vd - Md.g.dy * Xd, Wd + Md.g.dx * Xd)) Ud = null; }
if (Ld && Ld.tipo === Ud && Pd - Ld.t1 < sd) { Ld.t1 = Qd; continue; }
if (Ld) Dd(vd[Ld.tipo], Md, Ld.t0, Ld.t1); Ld = Ud ? { tipo: Ud, t0: Pd, t1: Qd } : null;
}
if (Ld) Dd(vd[Ld.tipo], Md, Ld.t0, Ld.t1);
}
});
return vd;
}
var bb = 0.045, cb = 6000;
function db(pd, qd, rd) {
if (!pd || !pd.length || pd.length > cb) return null;
function sd(xd) {
var yd = 1e-6; function zd(Ad, Bd) { return Math.abs(xd[Ad] - Bd) < yd && Math.abs(xd[Ad + 2] - Bd) < yd; }
return zd(0, qd.x0) || zd(0, qd.x1) || zd(1, qd.y0) || zd(1, qd.y1);
}
var td = "", ud = pd.map(function (xd) {
var yd = xd.pts || [], zd = yd.length, Ad = 0, Bd = 0, Cd, Dd, Ed; for (Cd = 0; Cd < zd; Cd++) { Dd = yd[Cd]; Ed = yd[(Cd + 1) % zd]; Ad += Dd[0] * Ed[1] - Ed[0] * Dd[1]; Bd += Math.sqrt((Ed[0] - Dd[0]) * (Ed[0] - Dd[0]) + (Ed[1] - Dd[1]) * (Ed[1] - Dd[1])); }
if (xd.arcos) td += ka(yd, true, xd.arcos);
return { pts: yd, camada: Bd > 0 && Math.abs(Ad) / Bd <= bb ? "revest" : "corpo", hach: "", g: xd.u != null ? String(xd.u) : null, soCorpo: !!xd.arcos };
}), vd = ab(ud);
if (rd) vd.ext = fb(vd.ext);
if (qd) { vd.ext = vd.ext.filter(function (xd) { return !sd(xd); }); vd.int = vd.int.filter(function (xd) { return !sd(xd); }); }
function wd(xd) { return xd.map(function (yd) { return "M" + ja(yd[0]) + " " + ja(yd[1]) + "L" + ja(yd[2]) + " " + ja(yd[3]); }).join(""); }
return { ext: wd(vd.ext) + td, int: wd(vd.int), segs: vd };
}
var eb = 0.004;
function fb(pd) {
var qd = {}, rd = [];
pd.forEach(function (sd) {
var td = sd[2] - sd[0], ud = sd[3] - sd[1], vd = Math.sqrt(td * td + ud * ud); if (vd <= eb) return; td /= vd; ud /= vd; if (td < -1e-3 || (td <= 1e-3 && ud < 0)) { td = -td; ud = -ud; }
var wd = Math.round(Math.atan2(ud, td) / 2e-3), xd = qd[wd] || (qd[wd] = { dx: td, dy: ud, L: [] }), yd = sd[0] * xd.dx + sd[1] * xd.dy, zd = sd[2] * xd.dx + sd[3] * xd.dy;
xd.L.push({ o: xd.dx * sd[1] - xd.dy * sd[0], a: Math.min(yd, zd), b: Math.max(yd, zd), l: sd, tira: [] });
});
Object.keys(qd).forEach(function (sd) {
var td = qd[sd], ud = td.L.sort(function (vd, wd) { return vd.o - wd.o; });
ud.forEach(function (vd, wd) { for (var xd = wd + 1; xd < ud.length && ud[xd].o - vd.o <= eb; xd++) { var yd = Math.max(vd.a, ud[xd].a), zd = Math.min(vd.b, ud[xd].b); if (zd - yd > 1e-4) { vd.tira.push([yd, zd]); ud[xd].tira.push([yd, zd]); } } });
ud.forEach(function (vd) {
if (!vd.tira.length) { rd.push(vd.l); return; }
var wd = vd.a; vd.tira.sort(function (xd, yd) { return xd[0] - yd[0]; }).concat([[vd.b, vd.b]]).forEach(function (xd) {
if (xd[0] - wd > eb) rd.push([wd * td.dx - vd.o * td.dy, wd * td.dy + vd.o * td.dx, xd[0] * td.dx - vd.o * td.dy, xd[0] * td.dy + vd.o * td.dx]); wd = Math.max(wd, xd[1]);
});
});
});
return rd;
}
var gb = 0.03;
function hb(pd) {
var qd = []; pd.uniao.forEach(function (ud) { (ud.itens || []).forEach(function (vd) { if (vd.k === "camada" && vd.hach !== "fino") qd.push(vd); }); }); if (!qd.length) return;
var rd = fb(ab(qd).ext).map(function (ud) { var vd = ud[2] - ud[0], wd = ud[3] - ud[1], xd = Math.sqrt(vd * vd + wd * wd); return { l: ud, ux: vd / xd, uy: wd / xd, c: xd }; }), sd = [];
function td(ud, vd) { return pd.corpos.some(function (wd) { var xd = wd.pts, yd = false, zd, Ad; for (zd = 0, Ad = xd.length - 1; zd < xd.length; Ad = zd++) if ((xd[zd][1] > vd) !== (xd[Ad][1] > vd) && ud < (xd[Ad][0] - xd[zd][0]) * (vd - xd[zd][1]) / (xd[Ad][1] - xd[zd][1]) + xd[zd][0]) yd = !yd; return yd; }); }
rd.forEach(function (ud, vd) {
if (ud.c > 0.3) return;
rd.forEach(function (wd, xd) {
if (vd === xd || (wd.c <= 0.3 && xd < vd)) return; if (Math.abs(ud.ux * wd.uy - ud.uy * wd.ux) > 1e-2) return;
var yd = wd.l[0] - ud.l[0], zd = wd.l[1] - ud.l[1], Ad = ud.ux * zd - ud.uy * yd; if (Math.abs(Ad) <= eb || Math.abs(Ad) > gb) return;
var Bd = yd * ud.ux + zd * ud.uy, Cd = (wd.l[2] - ud.l[0]) * ud.ux + (wd.l[3] - ud.l[1]) * ud.uy, Dd = Math.max(0, Math.min(Bd, Cd)), Ed = Math.min(ud.c, Math.max(Bd, Cd)); if (Ed - Dd < 0.02) return;
var Fd = -ud.uy * Ad, Gd = ud.ux * Ad, Hd = function (Ld) { return ud.l[0] + ud.ux * Ld; }, Id = function (Ld) { return ud.l[1] + ud.uy * Ld; }, Jd = (Dd + Ed) / 2, Kd = 0.004;
if (td(Hd(Jd) + Fd / 2, Id(Jd) + Gd / 2) || !td(Hd(Dd - Kd) + Fd / 2, Id(Dd - Kd) + Gd / 2) && !td(Hd(Ed + Kd) + Fd / 2, Id(Ed + Kd) + Gd / 2)) return;
if (!td(Hd(Jd) - Fd * 0.2, Id(Jd) - Gd * 0.2) || !td(Hd(Jd) + Fd * 1.2, Id(Jd) + Gd * 1.2)) return;
sd.push([[Hd(Dd), Id(Dd)], [Hd(Ed), Id(Ed)], [Hd(Ed) + Fd, Id(Ed) + Gd], [Hd(Dd) + Fd, Id(Dd) + Gd]]);
});
});
sd.forEach(function (ud) { pd.corpos.push({ id: "", mat: "alvenaria", pts: ud }); pd.uniao.push({ itens: [{ k: "camada", camada: "corpo", hach: "alvenaria", pts: ud }] }); });
}
var ib = 0.5, jb = 0.18, kb = 4, lb = 1;
function mb(pd, qd, rd) {
var sd = [], td, ud = "", vd = rd ? Zb(rd, kb, qd) : ib, wd = rd ? Zb(rd, lb, qd) : jb; pd.forEach(function (zd) { (zd.itens || []).forEach(function (Ad) { if (Ad.k === "camada" && Ad.hach !== "fino") sd.push(Ad); }); }); if (!sd.length) return "";
td = ab(sd); if (i[qd.parede]) td.ext = fb(td.ext);
var xd = Q ? Q.corte.contorno : "#000000"; if (Q && Q.inst && rd) vd = Zb(rd, Q.corte.pena, qd);
function yd(zd) { return zd.map(function (Ad) { return "M" + ja(Ad[0]) + " " + ja(Ad[1]) + "L" + ja(Ad[2]) + " " + ja(Ad[3]); }).join(""); }
if (td.int.length) ud += '<path d="' + yd(td.int) + '" fill="none" class="d2-wf-divisa" data-mm="' + wd + '" stroke="' + xd + '" stroke-width="' + ja(wd * 96 / 25.4) + '" ' + la + "/>";
if (td.ext.length) ud += '<path d="' + yd(td.ext) + '" fill="none" class="d2-wf-contorno" data-mm="' + vd + '" stroke="' + xd + '" stroke-linecap="square" stroke-width="' + ja(vd * 96 / 25.4) + '" ' + la + "/>";
return ud;
}
function nb(pd, qd, rd, sd, td) {
if (!pd || !pd.length || sd === "baixo") return "";
var ud = qd.escala / 1000, vd = sd !== "medio", wd = !!O(qd).cam, xd = '<g class="d2-wf' + (wd ? " d2-wf-cad" : "") + '" data-wf-nivel="' + (vd ? "alto" : "medio") + '">' + $a(ud);
var yd = { osb: 1, la: 1, gesso: 1, cimenticia: 1, ripa: 1, madeira: 1, alvenaria: 1, bloco: 1, concreto: 1, argamassa: 1, eps: 1, celular: 1 };
var zd = u(pd, qd), Ad = pd;
if (zd) {
var Bd = {}; zd.corpos.forEach(function (Dd) { Bd[Dd.mat] = (Bd[Dd.mat] || "") + ka(Dd.pts, true); });
Object.keys(Bd).sort().forEach(function (Dd) { xd += '<path d="' + Bd[Dd] + '" fill="' + s(q(qd, Dd)) + '" class="d2-wf-corpo" data-hach="' + Dd + '" stroke="none"/>'; });
pd = zd.resto; Ad = zd.uniao;
}
var Cd = { imper: "#222", aco: "#111", ceramica: "#8a8a8a", solido: "#e6e6e6", vazio: "#fff" };
pd.forEach(function (Dd) {
var Ed = '<g class="d2-wf-parede" data-wf="' + ia(Dd.id) + '"' + (Dd.camadas ? ' data-camadas="1"' : "") + '>';
(Dd.itens || []).forEach(function (Kd) {
if (Kd.k === "camada") {
if (Kd.hach === "fino") return;
var Ld = yd[Kd.hach] ? "url(#d2-wf-" + Kd.hach + ")" : (Cd[Kd.hach] || "#e6e6e6");
if (wd) {
var Md = Kd.face === "nucleo";
Ed += '<path d="' + ka(Kd.pts, true) + '" fill="' + (Md && Dd.existente ? "url(#d2-hach-ex)" : "#ffffff") + '" class="d2-wf-camada d2-wf-linha-camada" data-camada="' + ia(Kd.camada) + '" data-hach="' + ia(Kd.hach) + '" data-face="' + ia(Kd.face || "") + '" data-mm="' + (Md ? "0.5" : "0.13") + '" stroke-width="' + ja(Md ? N : M) + '" ' + la + ' style="stroke:#000000;fill:' + (Md && Dd.existente ? "url(#d2-hach-ex)" : "#ffffff") + '"/>';
return;
}
Ed += '<path d="' + ka(Kd.pts, true) + '" fill="' + Ld + '" class="d2-wf-camada" data-camada="' + ia(Kd.camada) + '" data-hach="' + ia(Kd.hach) + '" stroke="none"/>';
} else if (Kd.k === "linha") {
var Nd = Kd.hach === "vapor" ? pa([0.35, 0.7], ud) : pa([1.4, 0.8], ud);
Ed += '<path d="M' + ja(Kd.a[0]) + " " + ja(Kd.a[1]) + "L" + ja(Kd.b[0]) + " " + ja(Kd.b[1]) + '" fill="none" class="d2-wf-linha" data-camada="' + ia(Kd.camada) + '" stroke="#1a1a1a" stroke-width="' + rd.corte * 0.7 + '" ' + la + Nd + "/>";
}
});
if (vd) {
(Dd.itens || []).forEach(function (Kd) {
if (Kd.k !== "montante") return;
if (Kd.aco) { Ed += '<path d="' + ka(Kd.pts, true) + '" fill="#111" class="d2-wf-montante d2-aco" data-tipo="' + ia(Kd.tipo) + '" stroke="#000" stroke-width="' + rd.vista + '" ' + la + "/>"; return; }
Ed += '<path d="' + ka(Kd.pts, true) + '" fill="url(#d2-wf-madeira)" class="d2-wf-montante" data-tipo="' + ia(Kd.tipo) + '" stroke="#000" stroke-width="' + rd.corte + '" ' + la + "/>";
});
var Fd = 1.4 * ud, Gd = qd.letraMin ? qd.textoCota * ud : (qd.textoCota || 2.5) * ud * 0.9, Hd = (Dd.metade || 0.06) + 6 * ud, Id = (Dd.n || [0, 1])[0], Jd = (Dd.n || [0, 1])[1];
(Dd.cotas || []).forEach(function (Kd) {
var Ld = Kd.b[0] - Kd.a[0], Md = Kd.b[1] - Kd.a[1], Nd = Math.sqrt(Ld * Ld + Md * Md); if (!(Nd > 1e-6)) return;
if (Nd < (qd.letraMin ? 7 : 5.5) * ud) return;
var Od = Ld / Nd, Pd = Md / Nd, Qd = [Kd.a[0] + Id * Hd, Kd.a[1] + Jd * Hd], Rd = [Kd.b[0] + Id * Hd, Kd.b[1] + Jd * Hd];
function Sd(Wd, Xd, Yd, Zd) { return '<line x1="' + ja(Wd) + '" y1="' + ja(Xd) + '" x2="' + ja(Yd) + '" y2="' + ja(Zd) + '" stroke="' + (qd.corCotas || "#1a1a1a") + '" stroke-width="' + rd.cota + '" ' + la + "/>"; }
var Td = Math.atan2(Pd, Od) * 180 / Math.PI; if (Td >= 89) Td -= 180; else if (Td < -91) Td += 180;
var Ud = (Qd[0] + Rd[0]) / 2 + Id * 0.9 * ud, Vd = (Qd[1] + Rd[1]) / 2 + Jd * 0.9 * ud;
Ed += '<g class="d2-wf-cota">' + Sd(Kd.a[0] + Id * (Dd.metade || 0.06) * 1.0, Kd.a[1] + Jd * (Dd.metade || 0.06) * 1.0, Qd[0] + Id * 1.2 * ud, Qd[1] + Jd * 1.2 * ud) +
Sd(Kd.b[0] + Id * (Dd.metade || 0.06) * 1.0, Kd.b[1] + Jd * (Dd.metade || 0.06) * 1.0, Rd[0] + Id * 1.2 * ud, Rd[1] + Jd * 1.2 * ud) +
Sd(Qd[0], Qd[1], Rd[0], Rd[1]) + Sd(Qd[0] - (Od + Id) * Fd * 0.5, Qd[1] - (Pd + Jd) * Fd * 0.5, Qd[0] + (Od + Id) * Fd * 0.5, Qd[1] + (Pd + Jd) * Fd * 0.5) +
Sd(Rd[0] - (Od + Id) * Fd * 0.5, Rd[1] - (Pd + Jd) * Fd * 0.5, Rd[0] + (Od + Id) * Fd * 0.5, Rd[1] + (Pd + Jd) * Fd * 0.5) +
qa(Ud, Vd, Gd, ia(Kd.texto), "d2-cota-tx d2-wf-cota-tx", "middle", ja(Td), qd.corCotas ? ' style="fill:' + qd.corCotas + '"' : "") + '</g>';
});
}
xd += Ed + "</g>";
});
return xd + (wd ? "" : mb(Ad, qd, td)) + "</g>";
}
var ob = {
existente: { cor: "#8a8a8a", fill: "#e4e4e4", tr: "" },
demolido: { cor: "#3a3a3a", fill: "none", px: "6 4", mm: [1.5, 1] },
temporario: { cor: "#3a3a3a", fill: "none", px: "9 3 2 3", mm: [8, 1.5, 1, 1.5] }
};
function pb(pd, qd) {
if (pd.tr != null) return pd.tr;
return ' stroke-dasharray="' + pd.px + '" data-traco="' + pd.mm.map(function (rd) { return ja(rd * (qd > 0 ? qd : 0.05)); }).join(" ") + '"';
}
function qb(pd, qd, rd, sd, td) {
var ud = "";
function vd(wd) {
if (!td) return ob[wd] || ob.existente;
var xd = td[wd === "temporario" ? "demolido" : wd] || td.existente;
return xd.tracejado ? { cor: xd.cor, fill: xd.fill, px: "6 4", mm: xd.tracejado } : { cor: xd.cor, fill: xd.fill, tr: "" };
}
Object.keys(qd || {}).forEach(function (wd) {
var xd = vd(wd), yd = "";
(qd[wd] || []).forEach(function (zd) { yd += "M" + ja(zd[0]) + " " + ja(zd[1]) + "L" + ja(zd[2]) + " " + ja(zd[3]); });
if (yd) ud += '<path d="' + yd + '" fill="none" class="d2-fase d2-fase-' + wd + '" stroke="' + xd.cor + '"' + (td ? ' style="stroke:' + xd.cor + '"' : "") + pb(xd, sd) + ' stroke-width="' + rd.vista + '" ' + la + "/>";
});
Object.keys(pd || {}).forEach(function (wd) {
var xd = vd(wd), yd = pd[wd], zd = td ? ' style="stroke:' + xd.cor + '"' : "";
if (yd.s && xd.fill !== "none") ud += '<path d="' + yd.s + '" fill="' + xd.fill + '" fill-rule="evenodd" class="d2-fase d2-fase-' + wd + '" stroke="' + xd.cor + '" stroke-opacity="0"' + zd + ' stroke-width="' + rd.corte + '" ' + la + "/>";
if (yd.f) ud += '<path d="' + yd.f + '" fill="' + xd.fill + '" fill-rule="evenodd" class="d2-fase d2-fase-' + wd + '" stroke="' + xd.cor + '"' + zd + pb(xd, sd) + ' stroke-width="' + rd.corte + '" ' + la + "/>";
if (yd.a) ud += '<path d="' + yd.a + '" fill="none" class="d2-fase d2-fase-' + wd + '" stroke="' + xd.cor + '"' + zd + pb(xd, sd) + ' stroke-width="' + rd.corte + '" ' + la + "/>";
});
return ud;
}
function rb(pd, qd, rd, sd, td) {
var ud = qd.x + 4 * rd, vd = qd.y + qd.h - 19 * rd, wd = '<g class="d2-legenda-reforma" data-d2-conv="reforma">';
wd += qa(ud, vd, X(td, 2.6) * rd, "LEGENDA", "d2-leg-tit");
[["novo", "A CONSTRUIR"], ["demolido", "A DEMOLIR"], ["existente", "EXISTENTE A MANTER"]].forEach(function (xd, yd) {
var zd = pd[xd[0]], Ad = vd + 3 * rd + yd * 5.4 * rd, Bd = 14 * rd, Cd = 3.6 * rd;
wd += '<rect x="' + ja(ud) + '" y="' + ja(Ad) + '" width="' + ja(Bd) + '" height="' + ja(Cd) + '" fill="' + (xd[0] === "novo" ? "url(#d2-hach-n)" : zd.fill) + '" stroke="' + zd.cor + '" style="stroke:' + zd.cor + '"' +
(zd.tracejado ? pa(zd.tracejado, rd) : "") + ' stroke-width="' + sd.vista + '" ' + la + ' data-d2-conv-item="' + xd[0] + '"/>';
wd += qa(ud + Bd + 3 * rd, Ad + Cd * 0.75, X(td, 2.4) * rd, ia(xd[1]), "d2-leg-tx");
});
return wd + "</g>";
}
function sb(pd) {
var qd = [];
if (!pd) return qd;
(pd.folhas || []).forEach(function (rd) { (rd || []).forEach(function (sd) { qd.push(sd); }); });
(pd.arcos || []).forEach(function (rd) {
if (!rd || !rd.c || !rd.de || !rd.ate) return;
qd.push(rd.de, rd.ate);
var sd = (rd.de[0] + rd.ate[0]) / 2 - rd.c[0], td = (rd.de[1] + rd.ate[1]) / 2 - rd.c[1], ud = Math.sqrt(sd * sd + td * td) || 1;
qd.push([rd.c[0] + sd / ud * rd.r, rd.c[1] + td / ud * rd.r]);
});
(pd.linhas || []).forEach(function (rd) { qd.push([rd[0], rd[1]], [rd[2], rd[3]]); });
(pd.detalhes || []).forEach(function (rd) { (rd || []).forEach(function (sd) { qd.push(sd); }); });
return qd;
}
function tb(pd) {
if (!pd || !(pd.r > 0) || !pd.c || !pd.de || !pd.ate) return "";
var qd = (pd.de[0] - pd.c[0]) * (pd.ate[1] - pd.c[1]) - (pd.de[1] - pd.c[1]) * (pd.ate[0] - pd.c[0]);
return "M" + ja(pd.de[0]) + " " + ja(pd.de[1]) + "A" + ja(pd.r) + " " + ja(pd.r) + " 0 0 " + (qd > 0 ? 1 : 0) + " " + ja(pd.ate[0]) + " " + ja(pd.ate[1]);
}
function ub(pd, qd, rd, sd) {
var td = {}, ud = "";
pd.forEach(function (vd) {
if (!vd) return;
var wd = sd ? (vd.k || "_") : "_", xd = td[wd] || (td[wd] = { f: "", g: "", d: "" });
(vd.folhas || []).forEach(function (yd) { xd.f += ka(yd, true); });
(vd.arcos || []).forEach(function (yd) { xd.g += tb(yd); });
(vd.linhas || []).forEach(function (yd) { xd.g += "M" + ja(yd[0]) + " " + ja(yd[1]) + "L" + ja(yd[2]) + " " + ja(yd[3]); });
(vd.detalhes || []).forEach(function (yd) { xd.d += ka(yd, true); });
});
Object.keys(td).sort().forEach(function (vd) {
var wd = td[vd], xd = rd.marca, yd = rd.vista, zd = "", Ad = "";
if (sd) {
var Bd = sd.estilos || {}, Cd = Bd[vd] || Bd._ || { proj: 2, cor: "#000000" };
if (Cd.visivel === false) return;
var Dd = Math.max(1, Math.min(16, Math.round(+Cd.proj) || 2)), Ed = Zb(sd.penas, Dd, qd), Fd = Zb(sd.penas, Math.min(16, Dd + 1), qd);
yd = _b(Ed, sd.penas); xd = _b(Fd, sd.penas);
Ad = ' data-cat="' + ia(vd) + '" data-mm="' + Ed + '" style="stroke:' + ec(Cd) + '"';
zd = ' data-cat="' + ia(vd) + '" data-mm="' + Fd + '" style="stroke:' + ec(Cd) + '"';
}
if (wd.f) ud += '<path d="' + wd.f + '" fill="none" class="d2-vista d2-porta-folha"' + zd + ' stroke-width="' + xd + '" ' + la + "/>";
if (wd.g) ud += '<path d="' + wd.g + '" fill="none" class="d2-vista d2-porta-giro"' + Ad + ' stroke-width="' + yd + '" ' + la + "/>";
if (wd.d) ud += '<path d="' + wd.d + '" fill="none" class="d2-vista d2-porta-ferragem"' + Ad + ' stroke-width="' + yd + '" ' + la + "/>";
});
return ud ? '<g class="d2-porta">' + ud + "</g>" : "";
}
function vb(pd) {
var qd = Pb(pd.cor);
return 'fill="' + qd + '"' + (/^--[\w-]+$/.test(String(pd.token || "")) ? ' style="fill:var(' + pd.token + "," + qd + ')"' : "");
}
function wb(pd) { var qd = ka(pd.pts, true); (pd.furos || []).forEach(function (rd) { qd += ka(rd, true); }); return qd; }
function xb(pd) {
var qd = "";
(pd.itens || []).forEach(function (rd) {
if (rd.hachura === "piso" && rd.pts && rd.pts.length >= 3) { qd += '<path d="' + wb(rd) + '" fill="url(#d2-hach-piso)" fill-rule="evenodd" class="d2-amb-cor d2-piso-remover" data-d2-amb-cor="' + ia(rd.id) + '"/>'; return; }
if (!rd.cor || !rd.pts || rd.pts.length < 3) return;
qd += '<path d="' + wb(rd) + '" ' + vb(rd) + ' fill-rule="evenodd" class="d2-amb-cor" data-d2-amb-cor="' + ia(rd.id) + '"/>';
});
return qd ? '<g class="d2-amb-cores">' + qd + "</g>" : "";
}
var yb = [], zb = [];
function Ab(pd, qd, rd, sd, td) {
td = td || 0.15; var ud = Math.round(3.3 / td), vd, wd, xd, yd, zd = pd && pd.length > 2 ? pd : null;
function Ad(Hd, Id) { var Jd = false, Kd, Ld; for (var Md = 0, Nd = zd.length - 1; Md < zd.length; Nd = Md++) { Kd = zd[Md]; Ld = zd[Nd]; if ((Kd[1] > Id) !== (Ld[1] > Id) && Hd < (Ld[0] - Kd[0]) * (Id - Kd[1]) / (Ld[1] - Kd[1]) + Kd[0]) Jd = !Jd; } return Jd; }
function Bd(Hd) {
if (!zd) return true; var Id = (Hd[0] + Hd[2]) / 2; if (!Ad(Id, (Hd[1] + Hd[3]) / 2)) return false; Hd = [Math.max(Hd[0], Id - rd), Hd[1], Math.min(Hd[2], Id + rd), Hd[3]];
for (var Jd = 0; Jd < zd.length; Jd++) { var Kd = zd[Jd], Ld = zd[(Jd + 1) % zd.length]; if (Ca([Kd[0], Kd[1], Ld[0], Ld[1]], Hd)) return false; }
return true;
}
function Cd(Hd, Id) { return [qd[0] + Hd, qd[1] + Id, qd[2] + Hd, qd[3] + Id]; }
if (!sd(qd, 0)) return null;
for (var Dd = 0; Dd < 4; Dd++) for (xd = Dd ? 0 : 1; xd <= ud; xd++) for (yd = 0; yd < 16; yd++) {
wd = yd % 2 ? (yd + 1) / 2 : -yd / 2; vd = -Math.PI / 2 + wd * Math.PI / 8;
var Ed = Math.cos(vd) * xd * td, Fd = Math.sin(vd) * xd * td, Gd = Cd(Ed, Fd);
if (!sd(Gd, Dd) && Bd(Gd)) return [Ed, Fd];
}
return null;
}
var Bb = /^OST_(Furniture|FurnitureSystems|Casework|PlumbingFixtures|SpecialityEquipment|FoodServiceEquipment|Stairs|StairsRailing|StructuralColumns|Columns)(\||$)/, Cb = /^OST_GenericModel(\||$)/;
function Db(pd, qd, rd, sd, td) {
if (Q && Q.inst && Q.inst.disc === "eletrica" && sd && sd.eleRef && (sd.eleRef.itens || []).some(function (Fd) { return Fd.camada === "ambientes" && Fd.tipo === "texto"; })) return "";
var ud = qd.escala / 1000, vd = "", wd = "", xd = [], yd = null, zd = null, Ad = null, Bd = null, Cd = null;
function Dd(Fd) {
var Gd = Fa(1), Hd = sd.linhas || [], Id = sd.linhasK || [], Jd;
for (Jd = 0; Jd < Hd.length; Jd++) if (Fd.test(Id[Jd] || "")) Gd.por(Ga(Hd[Jd]), Hd[Jd]);
return Gd;
}
function Ed(Fd, Gd) {
if (!yd) { yd = id(sd.esquadrias, td); zd = Fa(1); Da(sd.portas).forEach(function (Kd) { zd.por(Ga(Kd), Kd); }); }
function Hd(Kd) { return Fd[0] < Kd[2] && Kd[0] < Fd[2] && Fd[1] < Kd[3] && Kd[1] < Fd[3]; }
function Id(Kd) { return Ca(Kd, Fd); }
if (yd.some(Hd) || xd.some(Hd)) return true;
if (qd.revit) {
if (!Cd) { var Jd = a.BimAnotP7; Cd = Jd && Jd.ocupaCotas && sd.anotP7 ? Jd.ocupaCotas(sd.anotP7, qd) : { numeros: [], linhas: [] }; }
if (Cd.numeros.some(Hd) || (Gd < 1 && Cd.linhas.some(Id))) return true;
}
if (Gd > 2) return false;
if (zd.algum(Fd, Id)) return true;
if (Gd > 1) return false;
if (!Ad) Ad = Dd(Bb);
if (Ad.algum(Fd, Id)) return true;
if (Gd > 0) return false;
if (!Bd) Bd = Dd(Cb);
return Bd.algum(Fd, Id);
}
yb = [];
(pd.separadores || []).forEach(function (Fd) { wd += "M" + ja(Fd[0]) + " " + ja(Fd[1]) + "L" + ja(Fd[2]) + " " + ja(Fd[3]); });
if (wd) vd += '<path d="' + wd + '" class="d2-amb-sep" fill="none" stroke-width="' + rd.vista + '" ' + la + "/>";
(pd.itens || []).forEach(function (Fd) {
if (Fd.sel && Fd.pts && Fd.pts.length >= 3)
vd += '<path d="' + wb(Fd) + '" fill="none" class="d2-amb-sel-l" stroke-width="' + ja(rd.marca * 1.6) + '" ' + la + pa([3, 1.5], ud) + "/>";
if (!qd.identAmbiente || !isFinite(Fd.x) || !isFinite(Fd.y)) return;
if (O(qd).etq && Fd.cod) { vd += Eb(Fd, qd, rd, sd && qd.revit && !qd.letraMin ? { bate: Ed, postos: xd } : null); return; }
var Gd = X(qd, 3) * ud, Hd = X(qd, 2.5) * ud, Id = String(Fd.linha1 || ""), Jd = String(Fd.linha2 || "");
var Kd = "", Ld = 0;
if (qd.letraMin && Fd.pts && Fd.pts.length > 2 && Id.indexOf(" ") > 0) {
var Md = Infinity, Nd = -Infinity; Fd.pts.forEach(function (Wd) { Md = Math.min(Md, Wd[0]); Nd = Math.max(Nd, Wd[0]); });
if (Id.length * Gd * 0.6 > Nd - Md - 2 * ud) {
var Od = -1; Id.replace(/ /g, function (Wd, Xd) { if (Od < 0 || Math.abs(Xd - Id.length / 2) < Math.abs(Od - Id.length / 2)) Od = Xd; return Wd; });
Kd = Id.slice(0, Od); Id = Id.slice(Od + 1); Ld = Gd * 1.02;
}
}
var Pd = Math.max(Kd.length * Gd * 0.6, Id.length * Gd * 0.6, Jd.length * Hd * 0.58, 8 * ud);
var Qd = xa(Fd.off), Rd = Fd.x + Qd.dx, Sd = Fd.y + Qd.dz;
var Td = "";
if (qd.grafico && !qd.letraMin && sd) {
var Ud = [Rd - Pd / 2, Sd - Gd, Rd + Pd / 2, Sd + Hd + 0.8 * ud], Vd = Qd.dx || Qd.dz ? null : Ab(Fd.pts, Ud, Id.length * Gd * 0.29, Ed);
if (Vd) { Td = ' data-d2-auto="' + ja(Vd[0]) + " " + ja(Vd[1]) + '"'; Rd += Vd[0]; Sd += Vd[1]; Ud = [Ud[0] + Vd[0], Ud[1] + Vd[1], Ud[2] + Vd[0], Ud[3] + Vd[1]]; }
xd.push(Ud);
}
if (Qd.dx || Qd.dz) vd += ya(Fd.x, Fd.y, Rd, Sd, 6 * ud, rd, ud);
vd += '<g class="d2-amb-tag d2-rotulo' + (qd.letraMin && (Qd.dx || Qd.dz) ? " d2-parado" : "") + (Fd.sel ? " d2-amb-sel" : "") + (Fd.aviso ? " d2-amb-aviso" : "") + '" data-d2-amb="' + ia(Fd.id) + '" data-d2-rotulo="amb:' + ia(Fd.id) + '"' + Td + '>' +
'<rect x="' + ja(Rd - Pd / 2 - ud) + '" y="' + ja(Sd - Gd - Ld - 1.2 * ud) + '" width="' + ja(Pd + 2 * ud) + '" height="' + ja(Gd + Ld + Hd + 3.4 * ud) + '" class="d2-amb-alvo"/>' +
(Q ? ta(S().ambiente(Q, (Kd ? Kd + " " : "") + Id, Jd, Gd / ud, Hd / ud), function (Wd, Xd) { return [Rd + Wd * ud, Sd + Xd * ud]; }, ud, { t: "d2-amb-tx d2-amb-nome" }) + "</g>" : (Kd ? qa(Rd, Sd - 0.4 * ud - Ld, Gd, ia(Kd), "d2-amb-tx d2-amb-nome", "middle") : "") +
qa(Rd, Sd - 0.4 * ud, Gd, ia(Id), "d2-amb-tx d2-amb-nome", "middle") +
qa(Rd, Sd + Hd + 0.6 * ud, Hd, ia(Jd), "d2-amb-tx d2-amb-num" + (Fd.aviso ? " d2-amb-av" : ""), "middle") + "</g>");
});
return vd ? '<g class="d2-ambientes">' + vd + "</g>" : "";
}
function Eb(pd, qd, rd, sd) {
var td = qd.escala / 1000, ud = pd.cod, vd = xa(pd.off), wd = pd.x + vd.dx, xd = pd.y + vd.dz;
var yd = String(pd.linha1 || "").toUpperCase(), zd = X(qd, 2.0) * td, Ad = X(qd, 1.8) * td, Bd = (qd.letraMin ? Ad * 1.45 / td : 2.6) * td, Cd = X(qd, 1.4) * td, Dd = (qd.letraMin ? 4 * 0.6 * qd.letraMin + 3 : 11) * td, Ed = 'style="fill:#111111"';
var Fd = "H = " + ud.h + "cm", Gd = "A = " + ud.a + " m\u00b2";
var Hd = Math.max(12 * td, Fd.length * Ad * 0.6 + 3 * td, Gd.length * Ad * 0.6 + 3 * td), Id = yd.length * zd * 0.62, Jd = ja(M);
var Kd = Math.min(-Hd / 2, -Id / 2, -4 * td - 1.3 * td) - 0.4 * td, Ld = Math.max(Hd / 2, Id / 2, -4 * td + 1.3 * td * 1.6 + Dd) + 0.4 * td, Md = -zd - 0.6 * td, Nd = 1.0 * td + 3 * Bd + 2.4 * td + 1.2 * td + 0.5 * td + (qd.letraMin ? 1.5 * td : 0);
function Od(he, ie) { return [wd + he + Kd, xd + ie + Md, wd + he + Ld, xd + ie + Nd]; }
function Pd(he, ie, je, ke) { var le = Math.max(he[0], Math.min(ie, he[2])), me = Math.max(he[1], Math.min(je, he[3])); return (ie - le) * (ie - le) + (je - me) * (je - me) < ke * ke; }
function Qd(he, ie) { return he[0] < ie[2] && ie[0] < he[2] && he[1] < ie[3] && ie[1] < he[3]; }
function Rd(he, ie) {
var je = Od(he, ie), ke;
for (ke = 0; ke < yb.length; ke++) if (Qd(je, yb[ke])) return false;
for (ke = 0; ke < zb.length; ke++) {
var le = zb[ke], me = le.L.cx, ne = le.L.cy;
if (Pd(je, me, ne, 3.4 * td)) return false;
if (le.texto && Qd(je, [me - 5 * td, ne - 3.6 * td, me + 5 * td, ne + 6.6 * td])) return false;
}
return true;
}
var Sd = -(Md + Nd) / 2, Td = 0, Ud = Rd(0, Sd), Vd = "";
if (sd) {
var Wd = Math.max(Hd, Id) / 2 + 0.2 * td, Xd = function (he) { var ie = wd + (he[0] - wd - Kd); return [ie - Wd, he[1], ie + Wd, he[3]]; };
Ud = true;
var Yd = vd.dx || vd.dz ? null : Ab(pd.pts, Xd(Od(0, Sd)), Math.max(Hd, Id) / 2, function (he, ie) { return yb.some(function (je) { return Qd(he, je); }) || sd.bate(he, ie); }, 0.05);
if (Yd) { Td = Yd[0]; Sd += Yd[1]; Vd = ' data-d2-auto="' + ja(Yd[0]) + " " + ja(Yd[1]) + '"'; }
sd.postos.push(Xd(Od(Td, Sd)));
}
if (!Ud) {
var Zd = [], _d;
for (var $d = -16; $d <= 16; $d++) for (var ae = -16; ae <= 16; ae++) Zd.push([ae * 0.5 * td, Sd + $d * 0.5 * td]);
Zd.sort(function (he, ie) { return (he[0] * he[0] + (he[1] - Sd) * (he[1] - Sd)) - (ie[0] * ie[0] + (ie[1] - Sd) * (ie[1] - Sd)); });
for (_d = 0; _d < Zd.length; _d++) if (Rd(Zd[_d][0], Zd[_d][1])) { Td = Zd[_d][0]; Sd = Zd[_d][1]; Ud = true; break; }
}
wd += Td; xd += Sd;
var be = wd - Hd / 2, ce = xd + 1.0 * td;
function de(he, ie, je, ke) { return '<line x1="' + ja(he) + '" y1="' + ja(ie) + '" x2="' + ja(je) + '" y2="' + ja(ke) + '" stroke-width="' + Jd + '" ' + la + ' style="stroke:#111111"/>'; }
var _d = '<g class="d2-amb-tag d2-rotulo d2-amb-cad' + (pd.sel ? " d2-amb-sel" : "") + (pd.aviso ? " d2-amb-aviso" : "") + '" data-d2-amb="' + ia(pd.id) + '" data-d2-rotulo="amb:' + ia(pd.id) + '"' + Vd + '>' +
'<rect x="' + ja(Math.min(be, wd - Id / 2) - td) + '" y="' + ja(xd - zd - 1.4 * td) + '" width="' + ja(Math.max(Hd, Id) + 2 * td) + '" height="' + ja(zd + 1.4 * td + 3 * Bd + 10 * td) + '" class="d2-amb-alvo"/>';
_d += qa(wd, xd, zd, ia(yd), "d2-amb-tx d2-amb-nome", "middle", 0, Ed) + de(wd - Id / 2, xd - zd * 0.98, wd + Id / 2, xd - zd * 0.98);
_d += '<rect x="' + ja(be) + '" y="' + ja(ce) + '" width="' + ja(Hd) + '" height="' + ja(3 * Bd) + '" fill="none" stroke-width="' + Jd + '" ' + la + ' style="stroke:#111111"/>' +
de(be, ce + Bd, be + Hd, ce + Bd) + de(be, ce + 2 * Bd, be + Hd, ce + 2 * Bd) + de(wd, ce, wd, ce + Bd);
_d += qa(wd - Hd / 4, ce + Bd * 0.72, Ad, ia(ud.piso || "\u2014"), "d2-amb-tx", "middle", 0, Ed) + qa(wd + Hd / 4, ce + Bd * 0.72, Ad, ia(ud.teto || "\u2014"), "d2-amb-tx", "middle", 0, Ed) +
qa(wd, ce + Bd * 1.72, Ad, ia(Fd), "d2-amb-tx", "middle", 0, Ed) + qa(wd, ce + Bd * 2.72, Ad, ia(Gd), "d2-amb-tx", "middle", 0, Ed);
var ee = ce + 3 * Bd + (qd.letraMin ? 3.6 : 2.4) * td, fe = 1.2 * td, ge = wd - 4 * td;
yb.push(Od(0, 0));
_d += '<g class="d2-amb-nivel"><circle cx="' + ja(ge) + '" cy="' + ja(ee) + '" r="' + ja(fe) + '" fill="#ffffff" stroke-width="' + Jd + '" ' + la + ' style="stroke:#111111"/>' +
'<path d="M' + ja(ge) + " " + ja(ee) + "L" + ja(ge + fe) + " " + ja(ee) + "A" + ja(fe) + " " + ja(fe) + " 0 0 0 " + ja(ge) + " " + ja(ee - fe) + "ZM" + ja(ge) + " " + ja(ee) + "L" + ja(ge - fe) + " " + ja(ee) + "A" + ja(fe) + " " + ja(fe) + " 0 0 0 " + ja(ge) + " " + ja(ee + fe) + 'Z" style="fill:#111111;stroke:none"/>' +
de(ge + fe * 1.2, ee + fe * 0.1, ge + fe * 1.2 + Dd, ee + fe * 0.1) + qa(ge + fe * 1.6, ee - 0.4 * td, Cd, ia(ud.nivel || "0.00"), "d2-amb-tx", "start", 0, Ed) + "</g>";
return _d + "</g>";
}
function Fb(pd, qd, rd) {
var sd = qd.escala / 1000, td = "", ud = X(qd, 1.6) / 1.6, vd = 5 * sd * ud, wd = 4.4 * sd * ud, xd = Math.max(vd, wd) / 2 + 0.5 * sd, yd = [];
function zd(Ad, Bd) {
var Cd;
for (Cd = 0; Cd < yb.length; Cd++) { var Dd = yb[Cd], Ed = Math.max(Dd[0], Math.min(Ad, Dd[2])), Fd = Math.max(Dd[1], Math.min(Bd, Dd[3])); if ((Ad - Ed) * (Ad - Ed) + (Bd - Fd) * (Bd - Fd) < xd * xd) return false; }
for (Cd = 0; Cd < yd.length; Cd++) if (Math.pow(Ad - yd[Cd][0], 2) + Math.pow(Bd - yd[Cd][1], 2) < 4 * xd * xd) return false;
return true;
}
pd.forEach(function (Ad) {
if (!Ad || !isFinite(Ad.x) || !isFinite(Ad.y)) return;
var Bd = +Ad.ang || 0, Cd = Math.abs(Bd) > 90 ? 180 : 0, Dd = wd / 2 + 0.8 * sd, Ed = +Ad.nx || 0, Fd = +Ad.ny || 0, Gd = Ad.x + Ed * Dd, Hd = Ad.y + Fd * Dd;
if (!zd(Gd, Hd)) {
var Id = isFinite(Ad.len) ? Math.max(0, Ad.len / 2 - vd / 2) : 0, Jd = 0.75 * sd, Kd = false;
for (var Ld = 1; Ld * Jd <= Id && !Kd; Ld++) [1, -1].some(function (Md) {
var Nd = Ad.x + Ed * Dd - Fd * Md * Ld * Jd, Od = Ad.y + Fd * Dd + Ed * Md * Ld * Jd;
if (zd(Nd, Od)) { Gd = Nd; Hd = Od; Kd = true; return true; } return false;
});
}
yd.push([Gd, Hd]);
td += '<g class="d2-acab-tri" data-cod="' + ia(Ad.cod) + '" transform="translate(' + ja(Gd) + " " + ja(Hd) + ") rotate(" + ja(Bd) + ')">' +
'<path d="M' + ja(-vd / 2) + " " + ja(-wd / 2) + "L" + ja(vd / 2) + " " + ja(-wd / 2) + "L0 " + ja(wd / 2) + 'Z" fill="#ffffff" stroke-width="' + ja(M) + '" ' + la + ' style="stroke:#111111"/>' +
qa(0, -wd * 0.12, X(qd, 1.6) * sd, ia(Ad.cod), "d2-amb-tx", "middle", Cd, 'style="fill:#111111"') + "</g>";
});
return td ? '<g class="d2-acab">' + td + "</g>" : "";
}
function Gb(pd, qd) {
var rd = "", sd = pd.length, td = 0, ud;
for (ud = 0; ud < sd; ud++) { var vd = pd[ud], wd = pd[(ud + 1) % sd]; td += vd[0] * wd[1] - wd[0] * vd[1]; }
var xd = td >= 0 ? 1 : -1, yd = 0.045;
for (var zd = 0; zd < sd; zd++) {
var Ad = pd[zd], Bd = pd[(zd + 1) % sd], Cd = Bd[0] - Ad[0], Dd = Bd[1] - Ad[1], Ed = Math.sqrt(Cd * Cd + Dd * Dd); if (!(Ed > 1e-6)) continue;
var Fd = Cd / Ed, Gd = Dd / Ed, Hd = [], Id = -Gd * xd * yd, Jd = Fd * xd * yd;
(qd || []).forEach(function (Ld) {
var Md = (Ld[0] - Ad[0]) * Fd + (Ld[1] - Ad[1]) * Gd, Nd = (Ld[2] - Ad[0]) * Fd + (Ld[3] - Ad[1]) * Gd;
var Od = Math.abs((Ld[0] - Ad[0]) * Gd - (Ld[1] - Ad[1]) * Fd), Pd = Math.abs((Ld[2] - Ad[0]) * Gd - (Ld[3] - Ad[1]) * Fd);
if (Od > 0.02 || Pd > 0.02) return;
var Qd = Math.max(0, Math.min(Md, Nd)), Rd = Math.min(Ed, Math.max(Md, Nd)); if (Rd - Qd > 1e-4) Hd.push([Qd, Rd]);
});
Hd.sort(function (Ld, Md) { return Ld[0] - Md[0]; });
var Kd = 0;
Hd.concat([[Ed, Ed]]).forEach(function (Ld) {
if (Ld[0] - Kd > 1e-4) rd += "M" + ja(Ad[0] + Id + Fd * Kd) + " " + ja(Ad[1] + Jd + Gd * Kd) + "L" + ja(Ad[0] + Id + Fd * Ld[0]) + " " + ja(Ad[1] + Jd + Gd * Ld[0]);
Kd = Math.max(Kd, Ld[1]);
});
}
return rd;
}
function Hb(pd, qd, rd) {
var sd = qd.escala / 1000, td = "", ud = ja(rd.vista * 0.7);
(pd.pisos || []).forEach(function (vd) {
var wd = "", xd = "", yd = "";
(vd.pecas || []).forEach(function (Hd) {
if (!Hd || !Hd.pts || Hd.pts.length < 3) return;
var Id = ka(Hd.pts, true);
if (Hd.t === "b") yd += Id; else if (Hd.t === "r") xd += Id; else wd += Id;
});
var zd = '<g class="d2-pag' + (vd.velha ? " d2-pag-velha" : "") + '" data-d2-pag="' + ia(vd.id) + '" data-d2-pag-n="' + (vd.pecas || []).length + '"><title>Duplo clique para alterar a paginação</title>';
if (O(qd).piso) {
var Ad = 0, Bd = "";
(vd.pecas || []).forEach(function (Hd) { if (!Hd || !Hd.pts || Hd.pts.length < 3 || Hd.t === "r" || Hd.t === "b") return; Bd += '<path d="' + ka(Hd.pts, true) + '" fill="' + I[(Ad * 7 + (Ad >> 2) * 5) % 3] + '" stroke="none" class="d2-pag-cinza"/>'; Ad++; });
zd += Bd;
if (vd.contorno && vd.contorno.length >= 3) zd += '<path d="' + Gb(vd.contorno, vd.portas) + '" fill="none" class="d2-pag-rodape" data-mm="1.1" stroke-width="4.2" ' + la + ' style="stroke:' + J + '"/>';
}
if (xd) zd += '<path d="' + xd + '" fill="none" class="d2-pag-rec"/>';
if (yd) zd += '<path d="' + yd + '" fill="none" class="d2-pag-bol"/>';
if (wd + xd + yd) zd += '<path d="' + wd + xd + yd + '" fill="none" class="d2-pag-pc" stroke-width="' + ud + '" ' + la + (vd.velha ? pa([1.2, 0.8], sd) : "") + "/>";
if (vd.partida && isFinite(vd.partida[0]) && isFinite(vd.partida[1])) {
var Cd = vd.partida[0], Dd = vd.partida[1], Ed = 1.4 * sd;
if (O(qd).piso) {
var Fd = 8 * sd, Gd = 1.6 * sd;
zd += '<g class="d2-pag-setas"><path d="M' + ja(Cd) + " " + ja(Dd) + "L" + ja(Cd + Fd) + " " + ja(Dd) + "M" + ja(Cd + Fd - Gd) + " " + ja(Dd - Gd * 0.6) + "L" + ja(Cd + Fd) + " " + ja(Dd) + "L" + ja(Cd + Fd - Gd) + " " + ja(Dd + Gd * 0.6) +
"M" + ja(Cd) + " " + ja(Dd) + "L" + ja(Cd) + " " + ja(Dd + Fd) + "M" + ja(Cd - Gd * 0.6) + " " + ja(Dd + Fd - Gd) + "L" + ja(Cd) + " " + ja(Dd + Fd) + "L" + ja(Cd + Gd * 0.6) + " " + ja(Dd + Fd - Gd) +
'" fill="none" stroke-width="' + ja(N) + '" ' + la + ' style="stroke:#111111"/><circle cx="' + ja(Cd) + '" cy="' + ja(Dd) + '" r="' + ja(0.7 * sd) + '" style="fill:#111111;stroke:none"/></g>';
}
zd += '<g class="d2-pag-part" data-d2-pag-part="1"><circle cx="' + ja(Cd) + '" cy="' + ja(Dd) + '" r="' + ja(Ed) + '" fill="none" stroke-width="' + ja(rd.marca || rd.vista) + '" ' + la + "/>" +
'<path d="M' + ja(Cd - 2 * Ed) + " " + ja(Dd) + "L" + ja(Cd + 2 * Ed) + " " + ja(Dd) + "M" + ja(Cd) + " " + ja(Dd - 2 * Ed) + "L" + ja(Cd) + " " + ja(Dd + 2 * Ed) + '" fill="none" stroke-width="' + ja(rd.vista) + '" ' + la + "/></g>";
}
if (vd.velha && vd.aviso && isFinite(vd.aviso[0]) && isFinite(vd.aviso[1]) && ((!qd.estiloVista && !qd.estiloEscolhido) || O(qd).piso))
zd += qa(vd.aviso[0], vd.aviso[1] + 7.5 * sd, X(qd, 2.2) * sd, ia("PAGINAÇÃO DESATUALIZADA"), "d2-pag-aviso", "middle") +
qa(vd.aviso[0], vd.aviso[1] + (qd.letraMin ? 12 : 10.5) * sd, X(qd, 2.2) * sd, ia("— REPAGINAR"), "d2-pag-aviso", "middle");
td += zd + "</g>";
});
(pd.paredes || []).forEach(function (vd) {
if (!vd || !vd.a || !vd.b) return;
var wd = "M" + ja(vd.a[0]) + " " + ja(vd.a[1]) + "L" + ja(vd.b[0]) + " " + ja(vd.b[1]);
(vd.marcas || []).forEach(function (xd) { wd += "M" + ja(xd[0]) + " " + ja(xd[1]) + "L" + ja(xd[2]) + " " + ja(xd[3]); });
td += '<g class="d2-pag-par' + (vd.velha ? " d2-pag-velha" : "") + '" data-d2-pag-par="' + ia(vd.id) + '"><path d="' + wd + '" fill="none" class="d2-pag-rev" stroke-width="' + ja(rd.vista) + '" ' + la + (vd.velha ? pa([1.2, 0.8], sd) : "") + "/></g>";
});
return td ? '<g class="d2-paginacao">' + td + "</g>" : "";
}
function Ib(pd, qd) {
var rd = qd.escala / 1000, sd = S(), td = Q.chao;
return sd.chao(Q, (pd.segs || []).filter(function (ud) { return !ud[4]; }).map(function (ud) { return [ud[0] / rd, ud[1] / rd, ud[2] / rd, ud[3] / rd]; })).corpos.map(function (ud) {
var vd = "M" + ud.map(function (wd) { return ja(wd[0] * rd) + " " + ja(wd[1] * rd); }).join("L") + "Z";
return (td.fundo ? '<path d="' + vd + '" fill="' + td.fundo + '" class="d2-vs-chao" style="stroke:none"/>' : "") + (td.modelo === "pontos" ? '<path d="' + vd + '" fill="url(#d2-hach-vp)" class="d2-vs-chao" style="stroke:none"/>' : "");
}).join("");
}
function Jb(pd) {
return '<image class="d2-fundo-img" x="' + ja(pd.x) + '" y="' + ja(pd.y) + '" width="' + ja(pd.w) + '" height="' + ja(pd.h) + '" preserveAspectRatio="none"' + (pd.chave ? ' data-im="' + ia(pd.chave) + '"' : "") + ' style="pointer-events:none" href="' + pd.url + '"/>';
}
function Kb(pd, qd) {
if (pd.tipo === "corte" && pd.chao && pd.chao.segs && pd.chao.segs.length && pd.linhasK && pd.linhasK.length === (pd.linhas || []).length) {
var rd = Math.min.apply(null, pd.chao.segs.map(function (Ad) { return Math.min(Ad[1], Ad[3]); })) - 0.005, sd = {}, td; for (td in pd) sd[td] = pd[td]; sd.linhas = []; sd.linhasK = [];
pd.linhas.forEach(function (Ad, Bd) { if ((qd.visualTipo === "elevacao" || /^OST_Structural(Foundation|Columns|Framing)\b/.test(pd.linhasK[Bd] || "")) && Ad[1] > rd && Ad[3] > rd) return; sd.linhas.push(Ad); sd.linhasK.push(pd.linhasK[Bd]); });
if (Q.chao.modelo === "linha") sd.cortes = (pd.cortes || []).filter(function (Ad) { return !/^IFC(FOOTING|PILE)/i.test(String(Ad.ifc || Ad.t || "")) || !Ad.pts.every(function (Bd) { return Bd[1] > rd; }); });
pd = sd;
}
var ud = pd.anotP7; if (!ud || !ud.itens) return pd;
var vd = {}, wd = {}, xd, yd = Q.cota, zd = qd.cotas !== false || (qd.visualCotas != null ? qd.visualCotas : yd.ver); for (xd in pd) vd[xd] = pd[xd]; for (xd in ud) wd[xd] = ud[xd];
wd.itens = ud.itens.filter(function (Ad) { return zd || !Ad || !Ad.it || Ad.it.tipo !== "cota"; }).map(function (Ad) {
if (!Ad || !Ad.it || Ad.it.tipo !== "cota" || !Ad.t) return Ad; var Bd = {}, Cd = {}, Dd; for (Dd in Ad) Bd[Dd] = Ad[Dd]; for (Dd in Ad.t) Cd[Dd] = Ad.t[Dd];
if (Cd.marca !== "nenhuma") Cd.marca = yd.marca; Cd.texto = Math.max(yd.texto, qd.letraMin || 0); if (yd.unidade && Cd.unidade && /^(linear|alinhada|radial|diametro|arco)?$/.test(Ad.it.cota || "")) { Cd.unidade = yd.unidade; Cd.casas = yd.casas != null ? yd.casas : Cd.casas; } delete Cd.cor; Bd.t = Cd; return Bd;
});
vd.anotP7 = wd; return vd;
}
function Lb(pd, qd, rd) {
var sd = qd.escala / 1000, td = "", ud = "", vd = "", wd = 2 * sd, xd = 9 * sd, yd = pd.tira || [];
function zd(Ad, Bd) { return !yd.some(function (Cd) { return Ad + wd * 0.5 > Cd[0] && Ad - wd * 1.5 < Cd[1] && Bd < Cd[3] && Bd + wd > Cd[2]; }); }
(pd.segs || []).forEach(function (Ad) {
if (Ad[4]) { vd += "M" + ja(Ad[0]) + " " + ja(Ad[1]) + "L" + ja(Ad[2]) + " " + ja(Ad[3]); return; }
td += "M" + ja(Ad[0]) + " " + ja(Ad[1]) + "L" + ja(Ad[2]) + " " + ja(Ad[3]);
var Bd = Ad[2] - Ad[0], Cd, Dd, Ed, Fd;
for (Cd = Math.ceil(Ad[0] / xd); Cd * xd <= Ad[2]; Cd++) for (Fd = 0; Fd < 3; Fd++) {
Dd = Cd * xd + Fd * 1.1 * sd; if (Dd < Ad[0] + wd || Dd > Ad[2]) continue; Ed = Ad[1] + (Ad[3] - Ad[1]) * (Dd - Ad[0]) / Bd;
if (zd(Dd, Ed)) ud += "M" + ja(Dd) + " " + ja(Ed) + "L" + ja(Dd - wd) + " " + ja(Ed + wd);
}
});
vd = vd ? '<path d="' + vd + '" fill="none" class="d2-vista" data-mm="0.13" stroke-width="' + (Q ? M : rd.vista) + '" ' + la + "/>" : "";
if (Q) return '<g class="d2-chao">' + vd + (ud && Q.chao.modelo === "tracinhos" ? '<path d="' + ud + '" fill="none" class="d2-chao-t" stroke-width="' + M + '" ' + la + "/>" : "") + '<path d="' + td + '" fill="none" class="d2-chao-l" data-mm="' + Q.chao.pena + '" stroke-width="' + ja(Q.chao.pena * L) + '" ' + la + "/></g>";
return '<g class="d2-chao">' + vd + (ud ? '<path d="' + ud + '" fill="none" class="d2-chao-t" stroke-width="' + rd.vista + '" ' + la + "/>" : "") + '<path d="' + td + '" fill="none" class="d2-chao-l" stroke-width="' + ja(rd.corte * 1.4) + '" ' + la + "/></g>";
}
function Mb(pd, qd, rd, sd, td, ud, vd) {
var wd = Math.sqrt(pd.dx * pd.dx + pd.dz * pd.dz) || 1, xd = pd.dx / wd, yd = pd.dz / wd, zd = X(vd, 3) * td;
function Ad(Fd, Gd) { return ja(qd + xd * Fd * sd - yd * Gd * sd) + " " + ja(rd + yd * Fd * sd + xd * Gd * sd); }
var Bd = Ad(0.9, 0), Cd = Ad(-0.35, 0), Dd = ja(ud.marca || ud.cota), Ed = sd + zd * 0.95;
return '<g class="d2-norte"><circle cx="' + ja(qd) + '" cy="' + ja(rd) + '" r="' + ja(sd) + '" class="d2-norte-c" stroke-width="' + Dd + '" ' + la + "/>" +
'<path d="M' + Bd + "L" + Ad(-0.7, -0.5) + "L" + Cd + 'Z" class="d2-norte-p" stroke-width="' + Dd + '" ' + la + "/>" +
'<path d="M' + Bd + "L" + Ad(-0.7, 0.5) + "L" + Cd + 'Z" class="d2-norte-c" stroke-width="' + Dd + '" ' + la + "/>" +
qa(qd + xd * Ed, rd + yd * Ed + zd * 0.36, zd, "N", "d2-norte-tx", "middle") + "</g>";
}
function Nb(pd, qd, rd, sd, td, ud) {
var vd = qa(qd, rd + 3 * sd, X(ud, 2.8) * sd, "PROJEÇÕES", "d2-amb-leg-tit"), wd = Math.round(td.vista * 1.25 * 1000) / 1000;
(pd || []).forEach(function (xd, yd) {
var zd = Hc[xd]; if (!zd) return;
var Ad = rd + 7 * sd + yd * 6 * sd + 2.1 * sd;
vd += '<path d="M' + ja(qd) + " " + ja(Ad) + "L" + ja(qd + 8 * sd) + " " + ja(Ad) + '" fill="none" stroke="' + zd.cor + '" style="stroke:' + (Q ? Q.meio : Cc) + '" stroke-width="' + wd + '" ' + la + pa(zd.traco, sd) + ' class="d2-proj-leg-l" data-d2-proj-leg="' + xd + '"/>';
vd += qa(qd + 10 * sd, Ad + 1.2 * sd, X(ud, 2.4) * sd, ia(zd.rotulo), "d2-amb-leg-tx");
});
return '<g class="d2-proj-legenda">' + vd + "</g>";
}
function Ob(pd, qd, rd, sd, td, ud) {
var vd = qa(qd, rd + 3 * sd, X(ud, 2.8) * sd, ia(String(pd.titulo || "").toUpperCase()), "d2-amb-leg-tit");
pd.itens.forEach(function (wd, xd) {
var yd = rd + 7 * sd + xd * 6 * sd;
vd += '<rect x="' + ja(qd) + '" y="' + ja(yd) + '" width="' + ja(8 * sd) + '" height="' + ja(4.2 * sd) + '" ' + vb(wd) + ' stroke-width="' + td.cota + '" ' + la + ' class="d2-amb-leg-cor"/>';
vd += qa(qd + 10 * sd, yd + 3.3 * sd, X(ud, 2.4) * sd, ia(wd.rotulo), "d2-amb-leg-tx");
});
return '<g class="d2-amb-legenda">' + vd + "</g>";
}
function Pb(pd) { return /^#[0-9a-fA-F]{3,8}$/.test(String(pd || "")) ? pd : "#333333"; }
function Qb(pd, qd) {
var rd = "";
(pd || []).forEach(function (td) {
if (!td || !td.href) return;
rd += '<image href="' + ia(td.href) + '" x="' + ja(td.x) + '" y="' + ja(td.y) + '" width="' + ja(td.w) + '" height="' + ja(td.h) + '" preserveAspectRatio="none"' + (td.fundo ? ' opacity="0.35" style="filter:grayscale(1)" data-d2-fundo="1"' : "") +
(Math.abs(+td.ang || 0) > 1e-6 ? ' transform="rotate(' + ja(+td.ang) + ')"' : "") + (td.u ? ' data-d2-inst-img="' + ia(td.u) + '"' : "") + "/>";
});
if (!rd) return "";
if (qd) {
var sd = "d2ic" + (++Qb.n);
return '<defs><clipPath id="' + sd + '"><rect x="' + ja(qd[0]) + '" y="' + ja(qd[1]) + '" width="' + ja(qd[2] - qd[0]) + '" height="' + ja(qd[3] - qd[1]) + '"/></clipPath></defs>' +
'<g class="d2-inst-img" clip-path="url(#' + sd + ')">' + rd + "</g>";
}
return '<g class="d2-inst-img">' + rd + "</g>";
}
Qb.n = 0;
function Rb(pd) { var qd = pd && pd.visual ? S() : null, rd = qd && qd.existe(pd.visual) ? qd.ler(pd.visual, pd.visualTipo, pd.visualTudo) : null, sd = rd && rd.inst ? a.BimVisualInst || null : null; return sd ? { V: rd, I: sd } : null; }
function Sb(pd, qd, rd, sd) {
var td = '<g class="d2-inst">', ud = Rb(sd);
if (ud) { var vd = pd; pd = {}; ["linhas", "simbolos", "setas", "textos"].forEach(function (wd) { pd[wd] = (vd[wd] || []).filter(function (xd) { return xd.sistema ? !ud.I.esconde(ud.V, xd.sistema) : ud.V.tudo || ud.V.inst.disc !== "eletrica"; }).map(function (xd) { if (xd.aviso) return xd; var yd = xd.sistema ? (wd === "textos" ? ud.I.corRotulo : ud.I.corTubo)(ud.V, xd.sistema, xd.cor) : ud.V.inst.rotulo || xd.cor, zd; if (yd === xd.cor) return xd; zd = {}; for (var Ad in xd) zd[Ad] = xd[Ad]; zd.cor = yd; return zd; }); }); }
(pd.linhas || []).forEach(function (wd) {
var xd = wd.seg || [];
td += '<line x1="' + ja(xd[0]) + '" y1="' + ja(xd[1]) + '" x2="' + ja(xd[2]) + '" y2="' + ja(xd[3]) + '" stroke="' + Pb(wd.cor) + '"' + (wd.fundo ? ' style="stroke:var(--d2-meiotom,#9aa0a6)" data-d2-fundo="1"' : "") + ' stroke-width="' + ja(wd.chamada || wd.fina ? rd.vista * 0.7 : rd.corte * 0.8) + '" ' + la +
(wd.tracejado ? pa([3, 1.5], qd) : "") + (wd.chamada ? ' data-d2-chamada="1"' : "") + ' data-d2-inst="' + ia(wd.id) + '"/>';
});
(pd.simbolos || []).forEach(function (wd) {
var xd = wd.fundo ? "#9aa0a6" : Pb(wd.cor), yd = Math.max(+wd.r || 0, 0.6 * qd);
if (wd.tipo === "caixa") td += '<rect x="' + ja(wd.x - yd) + '" y="' + ja(wd.y - yd) + '" width="' + ja(2 * yd) + '" height="' + ja(2 * yd) + '" fill="none" stroke="' + xd + '" stroke-width="' + rd.vista + '" ' + la + ' data-d2-inst="' + ia(wd.id) + '"/>';
else td += '<circle cx="' + ja(wd.x) + '" cy="' + ja(wd.y) + '" r="' + ja(yd) + '" fill="' + (wd.tipo === "conexao" ? xd : "none") + '" stroke="' + xd + '" stroke-width="' + rd.vista + '" ' + la + ' data-d2-inst="' + ia(wd.id) + '"/>';
});
(pd.setas || []).forEach(function (wd) {
var xd = wd.fundo ? "#9aa0a6" : Pb(wd.cor);
td += '<polygon points="' + (wd.pts || []).map(function (yd) { return ja(yd[0]) + "," + ja(yd[1]); }).join(" ") + '" fill="' + xd + '" stroke="' + xd + '" stroke-width="' + rd.vista + '" ' + la + ' class="d2-seta-esc" data-d2-inst="' + ia(wd.id) + '"/>';
});
(pd.textos || []).forEach(function (wd) {
var xd = X(sd, 1.8) * qd, yd = xd / 100;
td += '<text x="0" y="0" font-size="100" text-anchor="middle" fill="' + Pb(wd.cor) + '" class="d2-inst-tx" transform="translate(' + ja(wd.x) + " " + ja(wd.y - 0.6 * qd) + ") rotate(" + ja(+wd.rot || 0) + ") scale(" + ja(yd) + ')">' + ia(wd.t) + "</text>";
});
return td + "</g>";
}
function Tb(pd, qd, rd) {
var sd = '<g class="d2-eleref">', td = Rb(rd);
function ud(vd) { return (vd || []).map(function (wd) { return ja(wd[0]) + "," + ja(wd[1]); }).join(" "); }
(pd.itens || []).forEach(function (vd) {
var wd = ' data-d2-eleref="' + ia(vd.camada || "") + '"' + (vd.peca != null ? ' data-d2-peca="edit:' + ia(vd.peca) + '"' : ""), xd = Pb(td ? td.I.corEle(td.V, vd.camada, vd.cor) : vd.cor), yd = _b(td ? td.I.penaEle(td.V, vd.camada, +vd.peso || 0.18) : +vd.peso || 0.18);
if (vd.tipo === "linha" || vd.tipo === "arco") sd += "<" + (vd.fechado ? "polygon" : "polyline") + ' points="' + ud(vd.pts) + '" fill="none" stroke="' + xd + '" stroke-width="' + yd + '" ' + la + (vd.traco && vd.traco.length ? pa(vd.traco, qd) : "") + (vd.tipo === "arco" ? ' data-d2-arco="1"' : "") + wd + "/>";
else if (vd.tipo === "poligono") sd += '<polygon points="' + ud(vd.pts) + '" fill="' + xd + '" stroke="none"' + wd + "/>";
else if (vd.tipo === "circulo" && vd.c) sd += '<circle cx="' + ja(vd.c[0]) + '" cy="' + ja(vd.c[1]) + '" r="' + ja(+vd.r || 0) + '" fill="' + (vd.cheio ? xd : "none") + '" stroke="' + xd + '" stroke-width="' + yd + '" ' + la + wd + "/>";
else if (vd.tipo === "texto") {
var zd = vd.al === "C" ? "middle" : (vd.al === "D" ? "end" : "start");
sd += '<text x="0" y="0" font-size="100" text-anchor="' + zd + '" fill="' + xd + '" class="d2-eleref-tx"' + wd + ' transform="translate(' + ja(vd.x) + " " + ja(vd.z) + ")" + (vd.rot ? " rotate(" + ja(+vd.rot) + ")" : "") + " scale(" + ja((rd && rd.letraMin ? Math.max(+vd.altura || 0.1, rd.letraMin * qd) : (+vd.altura || 0.1)) / 100) + ')">' + ia(vd.texto) + "</text>";
}
});
return sd + "</g>";
}
function Ub(pd, qd) {
var rd = Math.max(pd * 1000 / 800, qd * 1000 / 560);
for (var sd = 0; sd < B.length; sd++) if (B[sd] >= 50 && B[sd] >= rd) return B[sd];
return B[B.length - 1];
}
function Vb(pd) {
var qd = {}; (pd || []).forEach(function (td) { qd[String(td).toUpperCase()] = 1; });
for (var rd = 0; rd < 702; rd++) {
var sd = rd < 26 ? String.fromCharCode(65 + rd) : String.fromCharCode(64 + Math.floor(rd / 26)) + String.fromCharCode(65 + (rd % 26));
if (!qd[sd]) return sd;
}
return "?";
}
var Wb = 96 / 25.4;
function Xb(pd, qd) {
var rd = (pd && pd.escalas) || [], sd = null, td = Infinity;
rd.forEach(function (ud) { var vd = Math.abs(Math.log(ud) - Math.log(qd)); if (vd < td - 1e-12) { td = vd; sd = ud; } });
return sd;
}
function Yb(pd, qd, rd) {
var sd = Xb(pd, rd), td = pd && pd.tabela && pd.tabela[String(sd)];
qd = Math.max(1, Math.min(16, Math.round(+qd) || 1));
return td && td[qd - 1] != null ? td[qd - 1] : 0.25;
}
function Zb(pd, qd, rd) {
var sd = Yb(pd, qd, rd.escala), td = d(rd.pena);
return td === 1 ? sd : Math.round(sd * td * 10000) / 10000;
}
function _b(pd, qd) {
var rd = pd * ((qd && qd.pxPorMm) || Wb), sd = (qd && qd.pxMinimo) || 0.5;
return Math.round(Math.max(sd, rd) * 1000) / 1000;
}
function $b(pd, qd, rd) {
var sd = pd && pd[qd]; if (!sd || !sd.mm || !sd.mm.length) return "";
var td = rd / 1000;
return sd.mm.map(function (ud) { return ja(Math.max(0.0001, Math.abs(+ud) * td)); }).join(" ");
}
var ac = "var(--d2-tinta,#111111)", bc = "var(--d2-meiotom,#9aa0a6)";
function cc(pd) { var qd = Math.round(+pd.transp || 0); return qd > 0 && qd <= 100 ? ' opacity="' + ja(Math.max(0, 1 - qd / 100)) + '"' : ""; }
var dc = { "#2f3338": "esq", "#3d4248": "cob", "#4a4f55": "esc", "#5f656c": "lou", "#6b7178": "piso" };
function ec(pd) {
if (pd.meioTom) return pd.corMeio || bc; var qd = pd.cor && String(pd.cor).toLowerCase(); if (!qd || qd === "#000000") return ac;
return dc[qd] ? "var(--d2-t-" + dc[qd] + "," + qd + ")" : Pb(pd.cor);
}
function fc(pd) { return pd && pd.corCorte && !pd.meioTom && pd.cor === pd.corBase ? pd.corCorte : pd && pd.cor; }
function gc(pd) { return pd.meioTom ? pd.corMeio || bc : ec({ cor: fc(pd) }); }
function hc(pd) {
if (pd.meioTom) return 255; var qd = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(pd.cor || ""));
return qd ? Math.round((parseInt(qd[1], 16) * 299 + parseInt(qd[2], 16) * 587 + parseInt(qd[3], 16) * 114) / 1000) : 0;
}
function ic(pd, qd, rd, sd, td) {
if (!qd || qd.tipo !== "padrao" || !(qd.w > 0) || !(qd.h > 0)) return "";
var ud = sd ? bc : (td ? Pb(td) : ac), vd = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s-]*$/;
var wd = vd.test(qd.traco || "") ? qd.traco : "", xd = vd.test(qd.cheio || "") ? qd.cheio : "";
return '<pattern id="d2p6-' + ia(pd) + (sd ? "-mt" : "") + (td && !sd ? "-c" + ia(String(td).replace("#", "")) : "") + '" patternUnits="userSpaceOnUse" width="' + ja(qd.w * rd) + '" height="' + ja(qd.h * rd) + '"' +
(qd.rot ? ' patternTransform="rotate(' + (+qd.rot || 0) + ')"' : "") + '><g transform="scale(' + (Math.round(rd * 1e7) / 1e7) + ')">' +
(wd ? '<path d="' + wd + '" fill="none" stroke-width="' + (+qd.espessura || 0.09) + '" style="stroke:' + ud + '"/>' : "") +
(xd ? '<path d="' + xd + '" style="fill:' + ud + '"/>' : "") + "</g></pattern>";
}
var jc = "M1.2 1.9L1.8 1.5L2 2.1L1.5 2.4Z M6.7 .9L7.5 1.2L6.9 1.6Z M11.9 3.1L12.3 3.7L11.6 3.6Z M3.9 5.8L4.6 5.3L4.7 5.9Z M9.6 6.8L10.1 6.7L10.3 7.2L9.8 7.3Z M.9 8.9L1.4 9.5L.7 9.6Z M7.3 9.5L8 9.4L7.8 10Z M13.3 8.5L13.7 8.3L14 8.9L13.5 9.2Z";
var kc = "M4.3 1.2L4.6 1.4 M9.3 2.3L9.4 2.7 M13.9 1.1L14.3 .9 M2.1 4.3L2.5 4.2 M7.4 4.1L7.7 4.4 M14.2 5.4L14.3 5.8 M6.3 7.3L6.7 7.2 M2.9 7.4L3.1 7.7 M12.1 6.2L12.4 6.5 M4.5 9.1L4.8 9.3 M10.8 9.8L11.2 9.7 M.6 6.1L.8 5.8 M5.4 2.9L5.5 3 M10.3 4.9L10.4 5";
var lc = "M3.2 .6L3.8 .8L3.2 1.1Z M11.3 1.1L11.9 .8L11.9 1.4Z M7.2 1.3L7.5 1.4 M14.3 .6L14.6 .8 M.8 1.5L1.1 1.3";
function mc(pd, qd, rd, sd, td, ud, vd) {
return '<pattern id="' + pd + '" patternUnits="userSpaceOnUse" width="' + ja(rd * qd) + '" height="' + ja(sd * qd) + '">' + (vd ? "" : '<rect width="' + ja(rd * qd) + '" height="' + ja(sd * qd) + '" fill="#e8e8e8"/>') +
'<g transform="scale(' + (Math.round(qd * 1e7) / 1e7) + ')"><path d="' + td + (ud ? " " + ud : "") + '" fill="none" stroke="#7d7d7d" stroke-width="0.07" style="stroke:#7d7d7d;fill:none"/></g></pattern>';
}
function nc(pd) {
var qd = "", rd = "";
((pd && pd.linhas) || []).forEach(function (sd) { qd += "M" + ja(sd[0]) + " " + ja(sd[1]) + "L" + ja(sd[2]) + " " + ja(sd[3]); });
((pd && pd.cortes) || []).forEach(function (sd) { rd += ka(sd.pts, !!sd.fechado, sd.arcos); });
if (!qd && !rd) return "";
return '<g class="d2-subj" opacity="0.5" style="pointer-events:none">' +
(qd ? '<path d="' + qd + '" fill="none" stroke-width="0.7" ' + la + ' style="stroke:var(--d2-meiotom,#9aa0a6)"/>' : "") +
(rd ? '<path d="' + rd + '" fill="none" stroke-width="1" ' + la + ' style="stroke:var(--d2-meiotom,#9aa0a6)"/>' : "") + "</g>";
}
function oc(pd, qd, rd) {
var sd = a.DetalheCorte; if (!pd || !sd) return "";
function td(wd) { return ' stroke-width="' + _b(wd, rd) + '" ' + la; }
function ud(wd, xd, yd, zd, Ad, Bd, Cd) {
return '<rect x="' + ja(wd) + '" y="' + ja(yd) + '" width="' + ja(xd - wd) + '" height="' + ja(zd - yd) + '" fill="' + Ad + '" class="' + Cd + '"' + td(Bd) + ' style="stroke:' + ac + '"/>';
}
var vd = "";
(pd.camadas || []).forEach(function (wd) { vd += ud(wd.x0, wd.x1, wd.y0, wd.y1, wd.nucleo ? "none" : "#ffffff", 0.18, wd.nucleo ? "d2-det-nucleo" : "d2-det-camada"); });
if ((pd.faixa || []).length) vd += "<defs>" + mc("d2p6-det-piso", qd, 15, 2.2, lc, "") + "</defs>";
(pd.faixa || []).forEach(function (wd) {
vd += '<rect x="' + ja(wd.x0) + '" y="' + ja(wd.y0) + '" width="' + ja(wd.x1 - wd.x0) + '" height="' + ja(wd.y1 - wd.y0) + '" fill="url(#d2p6-det-piso)" class="d2-det-piso"' + td(0.18) + ' style="stroke:#8c8c8c"/>';
});
(pd.pontas || []).forEach(function (wd) {
var xd = sd.pontaSVG(wd), yd = Pb(wd.cor);
vd += '<path d="' + xd.recuo + '" fill="#ffffff" stroke="none" class="d2-det-recuo"/>' +
'<path d="' + xd.lobo + '" fill="' + yd + '" stroke="none" class="d2-det-lobo"/>' +
'<path d="' + xd.boca + '" fill="#ffffff" class="d2-det-boca"' + td(0.25) + ' style="stroke:' + ac + '"/>' +
'<path d="' + xd.contorno + '" fill="none" class="d2-det-s"' + td(0.25) + ' style="stroke:' + ac + '"/>';
});
(pd.quebras || []).forEach(function (wd) {
vd += '<path d="' + ka(wd, false) + '" fill="none" class="d2-det-quebra" stroke-linejoin="miter"' + td(0.5) + ' style="stroke:' + ac + '"/>';
});
return '<g class="d2-detalhe" style="pointer-events:none">' + vd + "</g>";
}
function pc(pd, qd) {
var rd = {}, sd = {}; if (O(qd).cam) return sd;
(pd.cortes || []).forEach(function (td) {
if (!td.fechado || (qd.convencao && td.fase)) return;
var ud = td.k || "_"; if (/^OST_Walls/.test(ud) && ud.indexOf("|inst:") < 0) (rd[ud] = rd[ud] || []).push(td);
});
if (qd && i[qd.parede]) Object.keys(rd).forEach(function (td) {
rd[td] = rd[td].filter(function (ud) {
if (ud.pts.length > 5 || ud.arcos) return true; var vd = ud.pts.map(function (zd) { return zd[0]; }), wd = ud.pts.map(function (zd) { return zd[1]; }), xd = Math.max.apply(null, vd) - Math.min.apply(null, vd), yd = Math.max.apply(null, wd) - Math.min.apply(null, wd);
return Math.min(xd, yd) > gb || Math.max(xd, yd) > 0.3 || !rd[td].some(function (zd) { return zd !== ud && zd.u === ud.u && zd.pts.length > 4; });
});
});
Object.keys(rd).forEach(function (td) { var ud = db(rd[td], pd.p6Recorte, !!(qd && i[qd.parede])); if (ud) sd[td] = ud; });
return sd;
}
function qc(pd, qd, rd, sd) {
var td = qd.escala / 1000, ud = rd.estilos || {}, vd = rd.penas, wd = {}, xd = {}, yd = {}, zd = {}, Ad = "", Bd = pc(pd, qd), Cd = {}, Dd = {}, Ed = {};
function Fd(Wd) { return ud[Wd] || ud._ || { proj: 2, corte: 3, cor: "#000000", padrao: "continua", preench: "vazio" }; }
(pd.linhas || []).forEach(function (Wd, Xd) {
var Yd = (pd.linhasK && pd.linhasK[Xd]) || "_";
wd[Yd] = (wd[Yd] || "") + "M" + ja(Wd[0]) + " " + ja(Wd[1]) + "L" + ja(Wd[2]) + " " + ja(Wd[3]);
});
(pd.cortes || []).forEach(function (Wd) {
if (qd.convencao && Wd.fase) return;
var Xd = Wd.k || "_";
var Yd = /^OST_Walls/.test(Xd) && Xd.indexOf("|inst:") < 0, Zd = ka(Wd.pts, !!Wd.fechado, Wd.arcos);
if (Wd.fechado) { xd[Xd] = (xd[Xd] || "") + Zd; if (Wd.semContorno) Ed[Xd] = 1; else Cd[Xd] = (Cd[Xd] || "") + Zd; }
else if (Wd.doRecorte && Yd) Dd[Xd] = (Dd[Xd] || "") + Zd;
else yd[Xd] = (yd[Xd] || "") + Zd;
});
Object.keys(Dd).forEach(function (Wd) { if (!Bd[Wd]) yd[Wd] = (yd[Wd] || "") + Dd[Wd]; });
function Gd(Wd, Xd, Yd, Zd, _d, $d, ae) {
var be = Bd[Wd], ce = "", de = Math.min(Xd, Zb(vd, lb, qd));
if (be.int && !(i[qd.parede] && qd.escala > p)) ce += '<path d="' + be.int + '" fill="none" class="d2-p6-divisa' + $d + '" data-cat="' + ia(Wd) + '" data-mm="' + de + '" stroke-width="' + _b(de, vd) + '" ' + la + _d + ' style="stroke:' + Zd + ae + '"/>';
if (be.ext) ce += '<path d="' + be.ext + '" fill="none" class="d2-p6-contorno' + $d + '" data-cat="' + ia(Wd) + '" data-mm="' + Xd + '" stroke-linecap="square" stroke-width="' + Yd + '" ' + la + _d + ' style="stroke:' + Zd + ae + '"/>';
return ce;
}
var Hd = "", Id = -1;
function Jd() { if (Id < 0) Id = Hd.length; }
function Kd(Wd) {
var Xd = Fd(Wd); if (Xd.visivel === false || !wd[Wd]) return;
var Yd = Zb(vd, Xd.proj, qd), Zd = $b(rd.padroes, Xd.padrao, qd.escala), _d = rd.padroes && rd.padroes[Xd.padrao];
Hd += '<path d="' + wd[Wd] + '" class="d2-vista d2-p6-l" data-cat="' + ia(Wd) + '" data-mm="' + Yd + '" stroke-width="' + _b(Yd, vd) + '" ' + la +
(Zd ? oa(_d.mm, Zd) : "") + cc(Xd) + ' style="stroke:' + ec(Xd) + '"/>';
}
var Ld = function (Wd) { return Wd.indexOf("|inst:") >= 0; };
Object.keys(wd).sort(function (Wd, Xd) { return hc(Fd(Xd)) - hc(Fd(Wd)) || (Wd < Xd ? -1 : Wd > Xd ? 1 : 0); }).forEach(function (Wd) { if (!Ld(Wd)) Kd(Wd); });
if (sd) Hd += sd;
var Md = {}, Nd = !(pd.instImagens && pd.instImagens.length); Object.keys(xd).concat(Object.keys(yd)).forEach(function (Wd) { Md[Wd] = 1; });
var Od = function (Wd) { var Xd = Wd.indexOf("|inst:"); return Xd >= 0 ? Wd.slice(Xd + 6) : Wd; };
Object.keys(Md).sort(function (Wd, Xd) { var Yd = Ld(Wd) ? 1 : 0, Zd = Ld(Xd) ? 1 : 0; if (Yd !== Zd) return Yd - Zd; var _d = Od(Wd), $d = Od(Xd); return _d < $d ? -1 : _d > $d ? 1 : (Wd < Xd ? -1 : Wd > Xd ? 1 : 0); }).forEach(function (Wd) {
if (Ld(Wd)) Jd();
if (!Nd && Ld(Wd)) { Nd = true; Hd += Qb(pd.instImagens, pd.instClip); }
var Xd = Fd(Wd); if (Xd.visivel === false) return;
if (Xd.oculto) {
if (xd[Wd]) Hd += '<path d="' + xd[Wd] + '" fill="#000" fill-opacity="0" stroke="none" class="d2-p6-alvo" data-cat="' + ia(Wd) + '"/>';
return;
}
var Yd = Zb(vd, Xd.corte, qd), Zd = _b(Yd, vd), _d = gc(Xd);
var $d = (rd.preenchimentos || {})[Xd.preench], ae = "none";
var be = !!pd.detalhe && Xd.preench === "concreto";
if (be) { _d = "#8c8c8c"; Yd = 0.18; Zd = _b(Yd, vd); }
if ((rd.nivelDetalhe !== "baixo" || Xd.corCat) && $d && !(pd.detalhe && Xd.preench === "concreto")) {
if ($d.tipo === "solido") ae = Xd.meioTom ? "#cfd3d8" : Pb(Xd.corPreench || $d.cor);
else if ($d.tipo === "padrao") {
var ce = String(Xd.preench) + (Xd.meioTom ? "-mt" : (Xd.corPreench ? "-c" + String(Xd.corPreench).replace("#", "") : ""));
if (!zd[ce]) { zd[ce] = 1; Ad += ic(Xd.preench, $d, td, !!Xd.meioTom, Xd.corPreench); }
ae = "url(#d2p6-" + ia(ce) + ")";
}
}
if (be) { if (!zd._detConc) { zd._detConc = 1; Ad += mc("d2p6-det-concreto", td, 15, 10.6, jc, kc) + mc("d2p6-det-concreto-s", td, 15, 10.6, jc, kc, true); } ae = "url(#d2p6-det-concreto)"; }
var de = !be ? r(pd, qd, Xd, Wd) : null;
if (de) ae = s(de);
if (O(qd).cam && /wall|parede/i.test(Wd)) ae = /\|fmt/.test(Wd) ? "url(#d2-hach-ex)" : "#ffffff";
if (qd.corteForcado && !O(qd).cam && /wall|parede/i.test(Wd)) {
ae = v(qd.preenchimento);
if (g[qd.preenchimento] && qd.preenchimento !== "hachura" && !zd["_corte"]) { zd["_corte"] = 1; Ad += h(qd.preenchimento, td); }
}
if (xd[Wd]) Hd += '<path d="' + xd[Wd] + '" fill="' + ae + '" fill-rule="evenodd" class="d2-corte d2-p6-c" data-cat="' + ia(Wd) + '" data-mm="' + Yd + '" stroke-width="' + Zd + '" ' + la + cc(Xd) + (Bd[Wd] || Ed[Wd] ? ' stroke-opacity="0"' : "") + ' style="stroke:' + _d + '"/>' + (Bd[Wd] ? Gd(Wd, Yd, Zd, _d, cc(Xd), "", "") :
(Ed[Wd] && Cd[Wd] ? '<path d="' + Cd[Wd] + '" fill="none" class="d2-corte d2-p6-c" data-cat="' + ia(Wd) + '" data-mm="' + Yd + '" stroke-width="' + Zd + '" ' + la + cc(Xd) + ' style="stroke:' + _d + '"/>' : ""));
if (yd[Wd]) Hd += '<path d="' + yd[Wd] + '" fill="none" class="d2-corte d2-p6-c" data-cat="' + ia(Wd) + '" data-mm="' + Yd + '" stroke-width="' + Zd + '" ' + la + cc(Xd) + ' style="stroke:' + _d + '"/>';
});
Jd();
if (!Nd) { Nd = true; Hd += Qb(pd.instImagens, pd.instClip); }
Object.keys(wd).sort(function (Wd, Xd) { var Yd = Od(Wd), Zd = Od(Xd); return Yd < Zd ? -1 : Yd > Zd ? 1 : 0; }).forEach(function (Wd) { if (Ld(Wd)) Kd(Wd); });
if (Object.keys(xd).some(Ld)) Object.keys(xd).sort().forEach(function (Wd) {
if (Ld(Wd)) return; var Xd = Fd(Wd); if (Xd.visivel === false || Xd.oculto) return;
var Yd = Zb(vd, Xd.corte, qd), Zd = _b(Yd, vd), _d = gc(Xd), $d = (rd.preenchimentos || {})[Xd.preench], ae = "none";
if (pd.detalhe && Xd.preench === "concreto") { _d = "#8c8c8c"; Yd = 0.18; Zd = _b(Yd, vd); }
if (rd.nivelDetalhe !== "baixo" && $d && $d.tipo === "padrao") { var be = String(Xd.preench) + (Xd.meioTom ? "-mt" : (Xd.corPreench ? "-c" + String(Xd.corPreench).replace("#", "") : "")); if (zd[be]) ae = "url(#d2p6-" + ia(be) + ")"; }
if (pd.detalhe && Xd.preench === "concreto" && zd._detConc) ae = "url(#d2p6-det-concreto-s)";
var ce = !pd.detalhe ? r(pd, qd, Xd, Wd) : null; if (ce) ae = ce.risco ? "url(#d2-nm-alv-s)" : "none";
Hd += '<path d="' + xd[Wd] + '" fill="' + ae + '" fill-opacity="' + (ae === "none" ? 0 : ce ? 1 : 0.35) + '" fill-rule="evenodd" class="d2-corte d2-p6-sobre" data-cat="' + ia(Wd) + '" stroke-width="' + Zd + '" ' + la + (Bd[Wd] || Ed[Wd] ? ' stroke-opacity="0"' : "") + ' style="stroke:' + _d + ';pointer-events:none"/>' + (Bd[Wd] ? Gd(Wd, Yd, Zd, _d, "", " d2-p6-sobre", ";pointer-events:none") :
(Ed[Wd] ? '<path d="' + (Cd[Wd] || "") + (yd[Wd] || "") + '" fill="none" class="d2-corte d2-p6-sobre" data-cat="' + ia(Wd) + '" stroke-width="' + Zd + '" ' + la + ' style="stroke:' + _d + ';pointer-events:none"/>' : ""));
});
var Pd = function (Wd) { var Xd = Fd(Wd); return Wd.indexOf("|fundo:") >= 0 && !(Xd && Xd.visivel === false); };
var Qd = "stroke-dasharray:" + ja(1.2 * qd.escala / 1000 * 2) + " " + ja(0.8 * qd.escala / 1000 * 2);
var Rd = !pd.detalhe && Object.keys(xd).concat(Object.keys(wd)).some(function (Wd) { return Ld(Wd) && Fd(Wd).visivel !== false; });
if (Rd) Object.keys(xd).concat(Object.keys(yd)).filter(function (Wd, Xd, Yd) { return Yd.indexOf(Wd) === Xd && Pd(Wd); }).forEach(function (Wd) {
var Xd = _b(Zb(vd, Fd(Wd).corte, qd), vd);
if (xd[Wd]) Hd += '<path d="' + xd[Wd] + '" fill="none" class="d2-p6-sobre-louca" data-cat="' + ia(Wd) + '" stroke-width="' + Xd + '" ' + la + ' style="stroke:#6b7280;' + Qd + ';pointer-events:none"/>';
if (yd[Wd]) Hd += '<path d="' + yd[Wd] + '" fill="none" class="d2-p6-sobre-louca" data-cat="' + ia(Wd) + '" stroke-width="' + Xd + '" ' + la + ' style="stroke:#6b7280;' + Qd + ';pointer-events:none"/>';
});
if (Rd) Object.keys(wd).filter(Pd).forEach(function (Wd) {
var Xd = Fd(Wd), Yd = _b(Zb(vd, Xd.proj, qd), vd);
Hd += '<path d="' + wd[Wd] + '" fill="none" class="d2-p6-sobre-louca" data-cat="' + ia(Wd) + '" stroke-width="' + Yd + '" ' + la + ' style="stroke:#6b7280;' + Qd + ';pointer-events:none"/>';
});
var Sd = "";
var Td = !!(pd.blocos && pd.blocos.length), Ud = !!(pd.wf && pd.wf.length);
var Vd = pd.tipo === "corte" && !!(pd.alvMontagem && pd.alvMontagem.corte && pd.alvMontagem.corte.length);
if ((((Td || Ud) && pd.tipo === "planta") || Vd) && !qd.convencao) {
Sd = Hd.slice(Id); Hd = Hd.slice(0, Id);
if (Td || i[qd.parede]) Object.keys(xd).sort().forEach(function (Wd) {
var Xd = Fd(Wd); if (Ld(Wd) || Xd.visivel === false || Xd.oculto || !/column|pilar/i.test(Wd)) return;
var Yd = q(qd, "concreto", Xd.meioTom);
var Zd = Zb(vd, Xd.corte, qd); if (Yd) Zd = Math.min(0.25, Zd);
Sd += '<path d="' + xd[Wd] + '" fill="' + (Yd && Xd.preench === "concreto" ? Yd.cor : "#8d8d8d") + '" fill-rule="evenodd" class="d2-corte d2-p6-c" data-cat="' + ia(Wd) + '" ' + (Yd ? 'data-mm="' + Zd + '" ' : "") + 'stroke-width="' + _b(Zd, vd) + '" ' + la + ' style="stroke:' + gc(Xd) + '"/>';
});
}
return { defs: Ad, corpo: '<g class="d2-p6">' + Hd + "</g>", cima: Sd };
}
function rc(pd, qd, rd, sd) {
var td = 4 * qd, ud = +pd.x, vd = +pd.y, wd = +(pd.dir && pd.dir[0]) || 0, xd = +(pd.dir && pd.dir[1]) || 1, yd = Math.sqrt(wd * wd + xd * xd) || 1; wd /= yd; xd /= yd;
var zd = -xd, Ad = wd, Bd = [ud + wd * td * 1.75, vd + xd * td * 1.75], Cd = [ud + zd * td * 0.98 + wd * td * 0.2, vd + Ad * td * 0.98 + xd * td * 0.2], Dd = [ud - zd * td * 0.98 + wd * td * 0.2, vd - Ad * td * 0.98 + xd * td * 0.2];
return '<g class="d2-p6-elev" data-d2-vista="' + ia(pd.id) + '">' +
'<path d="M' + ja(Cd[0]) + " " + ja(Cd[1]) + "L" + ja(Bd[0]) + " " + ja(Bd[1]) + "L" + ja(Dd[0]) + " " + ja(Dd[1]) + 'Z" class="d2-marca-seta"/>' +
'<circle cx="' + ja(ud) + '" cy="' + ja(vd) + '" r="' + ja(td) + '" stroke-width="' + rd.marca + '" ' + la + ' class="d2-marca-circ"/>' +
qa(ud, vd + Y(sd, 1.1, 3) * qd, X(sd, 3) * qd, ia(pd.rotulo || ""), "d2-marca-tx", "middle") + "</g>";
}
function sc(pd, qd, rd, sd) {
var td = Math.min(pd.x0, pd.x1), ud = Math.max(pd.x0, pd.x1), vd = Math.min(pd.y0, pd.y1), wd = Math.max(pd.y0, pd.y1), xd = Math.min(2.5 * qd, (ud - td) / 4, (wd - vd) / 4), yd = (sd && sd.letraMin ? 5 : 3.5) * qd;
var zd = ud + 7 * qd, Ad = vd - 7 * qd, Bd = pd.forma === "circulo" && pd.circ && pd.circ.r > 0 ? pd.circ : null, Cd = "";
if (Bd) {
var Dd = 0.7071, Ed = Bd.cx + Bd.r * Dd, Fd = Bd.cy - Bd.r * Dd;
zd = Ed + 7 * qd * Dd; Ad = Fd - 7 * qd * Dd;
Cd += '<circle cx="' + ja(Bd.cx) + '" cy="' + ja(Bd.cy) + '" r="' + ja(Bd.r) + '" fill="none" stroke-width="' + rd.marca + '" ' + la + ' class="d2-p6-chamada-l"/>' +
'<line x1="' + ja(Ed) + '" y1="' + ja(Fd) + '" x2="' + ja(zd - yd * Dd) + '" y2="' + ja(Ad + yd * Dd) + '" stroke-width="' + rd.cota + '" ' + la + ' class="d2-p6-chamada-l"/>';
} else {
Cd += '<rect x="' + ja(td) + '" y="' + ja(vd) + '" width="' + ja(ud - td) + '" height="' + ja(wd - vd) + '" rx="' + ja(xd) + '" ry="' + ja(xd) + '" fill="none" stroke-width="' + rd.marca + '" ' + la + ' class="d2-p6-chamada-l"/>' +
'<line x1="' + ja(ud) + '" y1="' + ja(vd) + '" x2="' + ja(zd - yd * 0.7071) + '" y2="' + ja(Ad + yd * 0.7071) + '" stroke-width="' + rd.cota + '" ' + la + ' class="d2-p6-chamada-l"/>';
}
Cd += '<circle cx="' + ja(zd) + '" cy="' + ja(Ad) + '" r="' + ja(yd) + '" stroke-width="' + rd.marca + '" ' + la + ' class="d2-marca-circ"/>';
if (pd.folha) {
Cd += '<line x1="' + ja(zd - yd) + '" y1="' + ja(Ad) + '" x2="' + ja(zd + yd) + '" y2="' + ja(Ad) + '" stroke-width="' + rd.cota + '" ' + la + ' class="d2-p6-chamada-l"/>' +
qa(zd, Ad - (sd && sd.letraMin ? 0.8 : 0.5) * qd, X(sd, 2.2) * qd, ia(pd.rotulo || ""), "d2-marca-tx", "middle") + qa(zd, Ad + (sd && sd.letraMin ? 0.8 + sd.letraMin * 0.716 : 2.4) * qd, X(sd, 1.8) * qd, ia(pd.folha), "d2-marca-tx", "middle");
} else Cd += qa(zd, Ad + Y(sd, 1.0, 2.8) * qd, X(sd, 2.8) * qd, ia(pd.rotulo || ""), "d2-marca-tx", "middle");
return '<g class="d2-p6-chamada' + (Bd ? " d2-p6-chamada-circ" : "") + '" data-d2-vista="' + ia(pd.id) + '">' + Cd + "</g>";
}
function tc(pd, qd, rd) {
var sd = qd.escala / 1000, td = "";
(pd || []).forEach(function (ud) {
if (!ud) return;
if (ud.tipo === "elevacao") td += rc(ud, sd, rd, qd);
else if (ud.tipo === "chamada") td += sc(ud, sd, rd, qd);
else if (ud.tipo === "corte" && ud.a && ud.b) td += va(ud, qd, rd).replace('data-d2-corte="', 'data-d2-vista="');
else if (ud.tipo === "recorte") td += '<rect x="' + ja(Math.min(ud.x0, ud.x1)) + '" y="' + ja(Math.min(ud.y0, ud.y1)) + '" width="' + ja(Math.abs(ud.x1 - ud.x0)) + '" height="' + ja(Math.abs(ud.y1 - ud.y0)) +
'" fill="none" stroke-width="' + rd.cota + '" ' + la + pa([4, 1.5], sd) + ' class="d2-p6-recorte"/>';
});
return '<g class="d2-p6-marcas">' + td + "</g>";
}
function uc(pd, qd, rd) {
var sd = { x0: qd.x, y0: qd.y, x1: qd.x + qd.w, y1: qd.y + qd.h }, td = 9 * rd;
function ud(vd, wd, xd) { if (!isFinite(vd) || !isFinite(wd)) return; if (vd - xd < sd.x0) sd.x0 = vd - xd; if (vd + xd > sd.x1) sd.x1 = vd + xd; if (wd - xd < sd.y0) sd.y0 = wd - xd; if (wd + xd > sd.y1) sd.y1 = wd + xd; }
(pd || []).forEach(function (vd) {
if (!vd) return;
if (vd.tipo === "elevacao") ud(+vd.x, +vd.y, td);
else if (vd.tipo === "chamada") { if (vd.forma === "circulo" && vd.circ) ud(vd.circ.cx + vd.circ.r * 0.7071 + 5 * rd, vd.circ.cy - vd.circ.r * 0.7071 - 5 * rd, 5 * rd); else ud(Math.max(vd.x0, vd.x1) + 7 * rd, Math.min(vd.y0, vd.y1) - 7 * rd, 5 * rd); ud(vd.x0, vd.y0, 0); ud(vd.x1, vd.y1, 0); }
else if (vd.tipo === "corte" && vd.a && vd.b) { ud(vd.a[0], vd.a[1], td); ud(vd.b[0], vd.b[1], td); }
else if (vd.tipo === "recorte") { ud(vd.x0, vd.y0, rd); ud(vd.x1, vd.y1, rd); }
});
return { x: sd.x0, y: sd.y0, w: sd.x1 - sd.x0, h: sd.y1 - sd.y0 };
}
var vc = { IFCBEAM: 1, IFCMEMBER: 1, IFCCOLUMN: 1, IFCSTAIR: 1, IFCSTAIRFLIGHT: 1, IFCRAMP: 1, IFCRAMPFLIGHT: 1, IFCRAILING: 1 };
var wc = { IFCPLATE: 1, IFCBUILDINGELEMENTPROXY: 1, IFCELEMENTASSEMBLY: 1, "": 1 };
var xc = { nivel: "Até o nível de cima", altura: "Até uma altura do piso" };
var yc = { fundo: "Marca · fundo", topo: "Marca · topo", ambos: "Marca · fundo e topo", nenhum: "Sem rótulo" };
var zc = [2.38, 1.59], Ac = 2, Bc = "#000000", Cc = "var(--d2-tinta,#000000)", Dc = 1;
var Ec = [9, 6];
var Fc = 3;
var Gc = { IFCSLAB: "laje", IFCROOF: "cobertura", IFCWINDOW: "janela" };
var Hc = {
laje: { cor: "#000000", traco: [2.38, 1.59], dxf: "PROJECAO", rotulo: "Projeção da laje superior" },
cobertura: { cor: "#000000", traco: [2.38, 1.59], dxf: "PROJECAO", rotulo: "Projeção da cobertura", seta: "PROJEÇÃO DA COBERTURA" },
janela: { cor: "#000000", traco: [2.38, 1.59], dxf: "PROJECAO", rotulo: "Projeção da janela", texto: "PROJEÇÃO DA JANELA", retangulo: true },
bancada: { cor: "#000000", traco: [2.38, 1.59], dxf: "PROJECAO", rotulo: "Projeção da bancada", texto: "BANCADA" }
};
var Ic = { so: "Só cobertura e bancada", todas: "Todas (viga, laje, janela)" };
function Jc(pd, qd, rd) {
if (rd === "todas" || /^estrutur|^metal/.test(String(qd || ""))) return pd || [];
return (pd || []).filter(function (sd) { return sd && (sd.cat === "cobertura" || sd.cat === "bancada"); });
}
function Kc(pd, qd) {
var rd = []; (qd || []).forEach(function (vd) { rd.push([vd[0], vd[1]], [vd[2], vd[3]]); });
var sd = rd.length > 2 ? Xc({ u: pd, t: "IFCFURNISHINGELEMENT", pts: rd, cat: "bancada" }) : null; if (!sd || !sd.pts || sd.pts.length < 3) return null;
function td(vd, wd) {
for (var xd = 0; xd < sd.pts.length; xd++) {
var yd = sd.pts[xd], zd = sd.pts[(xd + 1) % sd.pts.length], Ad = zd[0] - yd[0], Bd = zd[1] - yd[1], Cd = Ad * Ad + Bd * Bd || 1e-9, Dd = Math.max(0, Math.min(1, ((vd - yd[0]) * Ad + (wd - yd[1]) * Bd) / Cd)), Ed = yd[0] + Dd * Ad - vd, Fd = yd[1] + Dd * Bd - wd;
if (Ed * Ed + Fd * Fd < 0.03 * 0.03) return true;
}
return false;
}
var ud = []; qd.forEach(function (vd, wd) { if (td(vd[0], vd[1]) && td(vd[2], vd[3]) && td((vd[0] + vd[2]) / 2, (vd[1] + vd[3]) / 2)) ud.push(wd); });
return { item: sd, tira: ud };
}
var Lc = 0.6;
function Mc(pd) { return Gc[String(pd || "").toUpperCase()] || null; }
function Nc(pd, qd, rd, sd) {
var td = Pc(pd), ud = null; if (!td.on) return null;
qd = +qd || 0;
(sd || []).forEach(function (vd) { var wd = vd ? +vd.y : NaN; if (isFinite(wd) && wd > qd + 0.05 && (ud == null || wd < ud)) ud = wd; });
if (ud == null) return 1e6;
ud += Lc;
return ud > rd + 0.01 ? Math.round(ud * 10000) / 10000 : null;
}
function Oc(pd) {
var qd = {}; (pd || []).forEach(function (rd) { if (rd && rd.cat && Hc[rd.cat]) qd[rd.cat] = 1; });
return ["laje", "cobertura", "janela", "bancada"].filter(function (rd) { return qd[rd]; });
}
function Pc(pd) {
pd = pd || {};
var qd = +pd.altura, rd = { on: pd.on !== false && pd.on !== "false" && pd.on !== 0,
modo: xc[pd.modo] ? pd.modo : "nivel",
altura: isFinite(qd) && qd > 0 ? Math.max(0.2, Math.min(50, Math.round(qd * 1000) / 1000)) : Fc,
rotulo: yc[pd.rotulo] ? pd.rotulo : "fundo" };
if (pd.quais === "todas") rd.quais = "todas";
return rd;
}
function Qc(pd, qd, rd, sd) {
var td = Pc(pd), ud = null; if (!td.on) return null;
qd = +qd || 0;
if (td.modo === "altura") ud = qd + td.altura;
else {
(sd || []).forEach(function (vd) { var wd = vd ? +vd.y : NaN; if (isFinite(wd) && wd > qd + 0.05 && (ud == null || wd < ud)) ud = wd; });
if (ud == null) ud = qd + Fc;
}
return ud > rd + 0.01 ? Math.round(ud * 10000) / 10000 : null;
}
function Rc(pd, qd, rd, sd) {
var td = 0.005;
if (pd <= rd + td && qd >= rd - td) return "cortado";
if (qd < rd) return "abaixo";
if (sd != null && pd < sd - td) return "acima";
return "fora";
}
function Sc(pd, qd, rd) {
var sd = String(pd || "").toUpperCase();
qd = +qd || 0; rd = +rd || 0;
if (Math.max(qd, rd) < 0.05) return false;
if (vc[sd]) return true;
if (wc[sd]) return sd === "IFCPLATE" ? qd >= 1.0 : (qd >= 1.0 && qd >= 3 * rd);
return false;
}
function Tc(pd) { var qd = String(pd || "").toUpperCase(); return !!(vc[qd] || wc[qd]); }
function Uc(pd) {
var qd = (pd || []).filter(function (xd) { return xd && isFinite(xd[0]) && isFinite(xd[1]); }).map(function (xd) { return [xd[0], xd[1]]; });
qd.sort(function (xd, yd) { return xd[0] - yd[0] || xd[1] - yd[1]; });
var rd = [];
qd.forEach(function (xd) { if (!rd.length || Math.abs(rd[rd.length - 1][0] - xd[0]) > 1e-9 || Math.abs(rd[rd.length - 1][1] - xd[1]) > 1e-9) rd.push(xd); });
if (rd.length < 3) return rd;
function sd(xd, yd, zd) { return (yd[0] - xd[0]) * (zd[1] - xd[1]) - (yd[1] - xd[1]) * (zd[0] - xd[0]); }
var td = [], ud = [];
rd.forEach(function (xd) { while (td.length >= 2 && sd(td[td.length - 2], td[td.length - 1], xd) <= 1e-12) td.pop(); td.push(xd); });
for (var vd = rd.length - 1; vd >= 0; vd--) { var wd = rd[vd]; while (ud.length >= 2 && sd(ud[ud.length - 2], ud[ud.length - 1], wd) <= 1e-12) ud.pop(); ud.push(wd); }
td.pop(); ud.pop();
return td.concat(ud);
}
function Vc(pd) { var qd = 0, rd = (pd || []).length; for (var sd = 0, td = rd - 1; sd < rd; td = sd++) qd += (pd[td][0] + pd[sd][0]) * (pd[td][1] - pd[sd][1]); return Math.abs(qd / 2); }
function Wc(pd) {
if (!pd || !pd.length) return null;
if (pd.length < 3) {
var qd = pd[0], rd = pd[pd.length - 1], sd = rd[0] - qd[0], td = rd[1] - qd[1], ud = Math.sqrt(sd * sd + td * td);
return { cx: (qd[0] + rd[0]) / 2, cy: (qd[1] + rd[1]) / 2, ux: ud > 1e-9 ? sd / ud : 1, uy: ud > 1e-9 ? td / ud : 0, L: ud, W: 0 };
}
var vd = null;
for (var wd = 0; wd < pd.length; wd++) {
var xd = pd[wd], yd = pd[(wd + 1) % pd.length], zd = yd[0] - xd[0], Ad = yd[1] - xd[1], Bd = Math.sqrt(zd * zd + Ad * Ad);
if (Bd < 1e-9) continue;
var Cd = zd / Bd, Dd = Ad / Bd, Ed = Infinity, Fd = -Infinity, Gd = Infinity, Hd = -Infinity;
pd.forEach(function (Ld) { var Md = Ld[0] * Cd + Ld[1] * Dd, Nd = -Ld[0] * Dd + Ld[1] * Cd; if (Md < Ed) Ed = Md; if (Md > Fd) Fd = Md; if (Nd < Gd) Gd = Nd; if (Nd > Hd) Hd = Nd; });
var Id = (Fd - Ed) * (Hd - Gd);
if (!vd || Id < vd.A - 1e-12) vd = { A: Id, ux: Cd, uy: Dd, s: (Ed + Fd) / 2, t: (Gd + Hd) / 2, Ls: Fd - Ed, Lt: Hd - Gd };
}
if (!vd) return null;
var Jd = vd.s * vd.ux - vd.t * vd.uy, Kd = vd.s * vd.uy + vd.t * vd.ux;
if (vd.Lt > vd.Ls) return { cx: Jd, cy: Kd, ux: -vd.uy, uy: vd.ux, L: vd.Lt, W: vd.Ls };
return { cx: Jd, cy: Kd, ux: vd.ux, uy: vd.uy, L: vd.Ls, W: vd.Lt };
}
function Xc(pd) {
if (!pd) return null;
var qd = Uc(pd.pts), rd = Wc(qd); if (!rd) return null;
var sd = pd.cat && Hc[pd.cat] ? pd.cat : null;
if ((pd.forcar || sd) ? Math.max(rd.L, rd.W) < 0.05 : !Sc(pd.t, rd.L, rd.W)) return null;
var td = { u: String(pd.u || ""), t: String(pd.t || ""), eixo: { cx: ja(rd.cx), cy: ja(rd.cy), ux: ja(rd.ux), uy: ja(rd.uy), L: ja(rd.L), W: ja(rd.W) },
fundo: Math.round((+pd.fundo || 0) * 1000) / 1000, topo: Math.round((+pd.topo || 0) * 1000) / 1000, marca: String(pd.marca || "").slice(0, 24) };
if (sd) {
td.cat = sd; td.marca = "";
if (pd.segs && pd.segs.length && !Hc[sd].retangulo) td.segs = pd.segs.map(function (wd) { return [ja(wd[0]), ja(wd[1]), ja(wd[2]), ja(wd[3])]; });
else td.pts = qd.map(function (wd) { return [ja(wd[0]), ja(wd[1])]; });
return td;
}
var ud = Vc(qd), vd = +pd.areaBaixo || 0;
if (pd.segs && pd.segs.length && vd > 1e-6 && ud > vd * 1.15) td.segs = pd.segs.map(function (wd) { return [ja(wd[0]), ja(wd[1]), ja(wd[2]), ja(wd[3])]; });
else td.pts = qd.map(function (wd) { return [ja(wd[0]), ja(wd[1])]; });
return td;
}
function Yc(pd, qd) {
qd = qd || {}; var rd = Math.floor((pd || []).length / 6); if (!rd) return [];
var sd = Infinity, td = Infinity, ud = -Infinity, vd = -Infinity, wd;
for (wd = 0; wd < rd * 6; wd += 2) { var xd = pd[wd], yd = pd[wd + 1]; if (xd < sd) sd = xd; if (xd > ud) ud = xd; if (yd < td) td = yd; if (yd > vd) vd = yd; }
var zd = Math.max(ud - sd, vd - td); if (!(zd > 1e-6)) return [];
var Ad = Math.max(+qd.celula || 0.02, zd / (+qd.maxCelulas || 1200));
var Bd = Math.max(0, Math.round((qd.abrir != null ? +qd.abrir : 0) / Ad)), Cd = Bd + 2;
sd -= Ad * Cd; td -= Ad * Cd; var Dd = Math.ceil((ud - sd) / Ad) + Cd + 2, Ed = Math.ceil((vd - td) / Ad) + Cd + 2, Fd = new Uint8Array(Dd * Ed);
for (var Gd = 0; Gd < rd; Gd++) {
var Hd = Gd * 6, Id = [[pd[Hd], pd[Hd + 1]], [pd[Hd + 2], pd[Hd + 3]], [pd[Hd + 4], pd[Hd + 5]]];
var Jd = Math.min(Id[0][1], Id[1][1], Id[2][1]), Kd = Math.max(Id[0][1], Id[1][1], Id[2][1]);
var Ld = Math.max(0, Math.ceil((Jd - td) / Ad - 0.5)), Md = Math.min(Ed - 1, Math.floor((Kd - td) / Ad - 0.5));
for (var Nd = Ld; Nd <= Md; Nd++) {
var Od = td + (Nd + 0.5) * Ad, Pd = Infinity, Qd = -Infinity;
for (var Rd = 0; Rd < 3; Rd++) {
var Sd = Id[Rd], Td = Id[(Rd + 1) % 3];
if ((Sd[1] <= Od && Td[1] >= Od) || (Td[1] <= Od && Sd[1] >= Od)) {
if (Math.abs(Td[1] - Sd[1]) < 1e-12) { Pd = Math.min(Pd, Sd[0], Td[0]); Qd = Math.max(Qd, Sd[0], Td[0]); }
else { var Ud = Sd[0] + (Od - Sd[1]) * (Td[0] - Sd[0]) / (Td[1] - Sd[1]); if (Ud < Pd) Pd = Ud; if (Ud > Qd) Qd = Ud; }
}
}
if (Qd < Pd) continue;
var Vd = Math.max(0, Math.ceil((Pd - sd) / Ad - 0.5)), Wd = Math.min(Dd - 1, Math.floor((Qd - sd) / Ad - 0.5));
for (var Xd = Vd; Xd <= Wd; Xd++) Fd[Nd * Dd + Xd] = 1;
}
}
if (Bd > 0) {
var Yd = new Uint8Array(Dd * Ed), Zd, _d, $d, ae, be = Bd;
var ce = function (le, me, ne, oe) {
for ($d = 0; $d < Ed; $d++) for (_d = 0; _d < Dd; _d++) {
ae = oe ? 1 : 0;
for (Zd = -be; Zd <= be; Zd++) {
var pe = ne ? _d + Zd : _d, qe = ne ? $d : $d + Zd, re = (pe < 0 || qe < 0 || pe >= Dd || qe >= Ed) ? 0 : le[qe * Dd + pe];
if (oe) { if (!re) { ae = 0; break; } } else if (re) { ae = 1; break; }
}
me[$d * Dd + _d] = ae;
}
};
be = 1; ce(Fd, Yd, true, false); ce(Yd, Fd, false, false); ce(Fd, Yd, true, true); ce(Yd, Fd, false, true);
be = Bd;
ce(Fd, Yd, true, true); ce(Yd, Fd, false, true);
ce(Fd, Yd, true, false); ce(Yd, Fd, false, false);
}
function de(le, me) { return le >= 0 && me >= 0 && le < Dd && me < Ed && Fd[me * Dd + le] === 1; }
var ee = {}, fe = function (le, me) { return le + "," + me; };
function ge(le, me, ne, oe) { var pe = fe(le, me); (ee[pe] = ee[pe] || []).push([ne, oe]); }
for (var he = 0; he < Ed; he++) for (var ie = 0; ie < Dd; ie++) {
if (!de(ie, he)) continue;
if (!de(ie, he - 1)) ge(ie, he, ie + 1, he);
if (!de(ie + 1, he)) ge(ie + 1, he, ie + 1, he + 1);
if (!de(ie, he + 1)) ge(ie + 1, he + 1, ie, he + 1);
if (!de(ie - 1, he)) ge(ie, he + 1, ie, he);
}
var je = [], ke = Ad * (+qd.tolCelulas || 1.5);
Object.keys(ee).forEach(function (le) {
while (ee[le] && ee[le].length) {
var me = le.split(",").map(Number), ne = me, oe = [], pe = 0;
do {
oe.push([sd + ne[0] * Ad, td + ne[1] * Ad]);
var qe = ee[fe(ne[0], ne[1])]; if (!qe || !qe.length) break;
ne = qe.pop();
} while ((ne[0] !== me[0] || ne[1] !== me[1]) && ++pe < 2e6);
Object.keys(ee).forEach(function (se) { if (ee[se] && !ee[se].length) delete ee[se]; });
if (oe.length >= 4) { var re = Zc(oe, ke); if (re.length >= 3 && Math.abs(Vc(re)) > Ad * Ad * 4) je.push(re); }
}
});
je.sort(function (le, me) { return Math.abs(Vc(me)) - Math.abs(Vc(le)); });
return je;
}
function Zc(pd, qd) {
var rd = pd.length, sd = 0, td = 0, ud = -1, vd;
for (vd = 1; vd < rd; vd++) { var wd = Math.pow(pd[vd][0] - pd[0][0], 2) + Math.pow(pd[vd][1] - pd[0][1], 2); if (wd > ud) { ud = wd; td = vd; } }
function xd(zd, Ad, Bd) {
var Cd = pd[zd], Dd = pd[Ad % rd], Ed = Dd[0] - Cd[0], Fd = Dd[1] - Cd[1], Gd = Math.sqrt(Ed * Ed + Fd * Fd) || 1e-12, Hd = -1, Id = -1;
for (var Jd = zd + 1; Jd < Ad; Jd++) { var Kd = pd[Jd % rd], Ld = Math.abs((Kd[0] - Cd[0]) * Fd - (Kd[1] - Cd[1]) * Ed) / Gd; if (Ld > Id) { Id = Ld; Hd = Jd; } }
if (Id > qd && Hd > 0) { xd(zd, Hd, Bd); xd(Hd, Ad, Bd); } else Bd.push(Cd);
}
var yd = []; xd(sd, td, yd); xd(td, rd, yd);
return yd.map(function (zd) { return [ja(zd[0]), ja(zd[1])]; });
}
var _c = [], $c = { acertos: 0, erros: 0 };
function ad(pd, qd, rd, sd) {
var td = pd.length, ud = 5381, vd = 7919, wd, xd;
for (wd = 0; wd < td; wd++) {
xd = Math.round(pd[wd] * 1e6) | 0;
ud = (ud * 31 + xd) | 0;
vd = (vd * 1000003 + xd + wd) | 0;
}
return td + "|" + ud + "|" + vd + "|" + String(qd) + "|" + (+rd) + "|" + (+sd);
}
function bd(pd, qd) {
if (!pd || !qd || pd.length !== qd.length) return false;
for (var rd = 0; rd < pd.length; rd++) if (pd[rd] !== qd[rd]) return false;
return true;
}
function cd(pd, qd, rd, sd) {
var td = ad(pd, qd, rd, sd), ud;
for (ud = 0; ud < _c.length; ud++) if (_c[ud].ch === td && bd(_c[ud].t, pd)) { $c.acertos++; return _c[ud].js === null ? null : JSON.parse(_c[ud].js); }
$c.erros++;
var vd = dd(pd, qd, rd, sd);
_c.push({ ch: td, t: Array.prototype.slice.call(pd), js: vd ? JSON.stringify(vd) : null }); if (_c.length > 4) _c.shift();
return vd;
}
function dd(pd, qd, rd, sd) {
var td = Yc(pd, { abrir: 0.10 }); if (!td.length) return null;
var ud = [], vd = [];
td.forEach(function (xd) { for (var yd = 0; yd < xd.length; yd++) { var zd = xd[yd], Ad = xd[(yd + 1) % xd.length]; ud.push([zd[0], zd[1], Ad[0], Ad[1]]); vd.push(zd); } });
var wd = Xc({ u: qd || "cobertura", t: "IFCROOF", pts: vd, segs: ud, fundo: rd, topo: sd, cat: "cobertura" });
if (wd) wd.lacos = td.length;
return wd;
}
function ed(pd, qd, rd, sd, td, ud) {
var vd = pd.segs || [], wd = null, xd = 0, yd = -1e9, zd = 0, Ad = 0, Bd = 0;
vd.forEach(function (Zd) { zd += Zd[0]; Ad += Zd[1]; Bd++; });
if (!Bd) return ""; zd /= Bd; Ad /= Bd;
var Cd = 0, Dd = 0;
vd.forEach(function (Zd) {
var _d = Math.sqrt(Math.pow(Zd[2] - Zd[0], 2) + Math.pow(Zd[3] - Zd[1], 2)); if (_d < 6 * rd) return;
var $d = -(Zd[3] - Zd[1]) / _d, ae = (Zd[2] - Zd[0]) / _d, be = (Zd[0] + Zd[2]) / 2, ce = (Zd[1] + Zd[3]) / 2;
if ((be - zd) * $d + (ce - Ad) * ae < 0) { $d = -$d; ae = -ae; }
var de = (ae > 0.5 ? 2 : $d > 0.5 ? 1 : 0) * 1e6 + _d;
if (de > yd) { yd = de; wd = Zd; xd = _d; Cd = $d; Dd = ae; }
});
if (!wd) return "";
var Ed = (wd[2] - wd[0]) / xd, Fd = (wd[3] - wd[1]) / xd, Gd = Cd, Hd = Dd;
var Id = wd[0] + (wd[2] - wd[0]) * 0.3, Jd = wd[1] + (wd[3] - wd[1]) * 0.3;
if (Ed < 0) { Ed = -Ed; Fd = -Fd; }
var Kd = 7 * rd, Ld = Id + Gd * Kd + Ed * Kd * 0.6, Md = Jd + Hd * Kd + Fd * Kd * 0.6;
var Nd = Ld >= Id ? 1 : -1, Od = String(qd.seta).length * sd * 0.62, Pd = Ld + Nd * (Od + 1.5 * rd);
var Qd = 2.2 * rd, Rd = 0.8 * rd, Sd = Id - Ld, Td = Jd - Md, Ud = Math.sqrt(Sd * Sd + Td * Td) || 1; Sd /= Ud; Td /= Ud;
var Vd = Id - Sd * Qd - Td * Rd, Wd = Jd - Td * Qd + Sd * Rd, Xd = Id - Sd * Qd + Td * Rd, Yd = Jd - Td * Qd - Sd * Rd;
return '<g class="d2-acima-seta" data-d2-proj-seta="' + pd.cat + '"><path d="M' + ja(Id) + " " + ja(Jd) + "L" + ja(Ld) + " " + ja(Md) + "L" + ja(Pd) + " " + ja(Md) + '" fill="none" stroke="' + td + '" stroke-width="' + (+ud || 1) + '" ' + la + "/>" +
'<path d="M' + ja(Id) + " " + ja(Jd) + "L" + ja(Vd) + " " + ja(Wd) + "L" + ja(Xd) + " " + ja(Yd) + 'Z" fill="' + td + '" stroke="none"/>' +
qa(Nd > 0 ? Ld + 0.8 * rd : Ld - 0.8 * rd, Md - 0.8 * rd, sd, ia(qd.seta), "d2-acima-tx d2-proj-seta-tx", Nd > 0 ? "start" : "end", 0, ' style="fill:' + td + '"') + "</g>";
}
function fd(pd, qd) {
var rd = yc[qd] ? qd : "fundo"; if (rd === "nenhum") return "";
var sd = [];
if (pd.marca) sd.push(pd.marca);
if (rd === "fundo" || rd === "ambos") sd.push("fundo " + $(+pd.fundo || 0));
if (rd === "topo" || rd === "ambos") sd.push("topo " + $(+pd.topo || 0));
return sd.join(" · ");
}
var gd = { fina: 0.13, media: 0.18, grossa: 0.25 };
function hd(pd, qd, rd, sd, td) {
var ud = rd * 0.62 * sd / 2, vd = Math.abs(Math.cos(td)), wd = Math.abs(Math.sin(td)), xd = ud * vd + sd * 0.45 * wd, yd = ud * wd + sd * 0.45 * vd, zd = pd + Math.sin(td) * sd * 0.36, Ad = qd - Math.cos(td) * sd * 0.36;
return [zd - xd, Ad - yd, zd + xd, Ad + yd];
}
function id(pd, qd) {
var rd = [];
(qd || []).forEach(function (sd, td) { var ud = xa(pd[td].off); sd.caixas.forEach(function (vd) { rd.push([vd[0] + ud.dx, vd[1] + ud.dz, vd[2] + ud.dx, vd[3] + ud.dz]); }); });
return rd;
}
var jd = 50, kd = "#6b7178", ld = "var(--d2-t-piso,#6b7178)";
function md(pd, qd, rd, sd, td, ud) {
var vd = qd.escala / 1000, wd = pa(zc, vd), xd = rd.vista, yd = ' data-mm="' + (gd[qd.pena] || 0.18) + '"';
if (td && td.penas) { var zd = Zb(td.penas, Dc, qd); xd = _b(zd, td.penas); yd = ' data-mm="' + zd + '"'; }
var Ad = qd.grafico ? kd : Bc, Bd = qd.grafico ? ld : Cc;
var Cd = "", Dd = "", Ed = X(qd, Ac) * vd, Fd = qd.letraMin ? X(qd, 2.5) * vd : Ed * 1.25;
(pd || []).forEach(function (Gd) {
if (!Gd) return;
var Hd = "";
if (Gd.segs && Gd.segs.length) Gd.segs.forEach(function (Vd) { Hd += "M" + ja(Vd[0]) + " " + ja(Vd[1]) + "L" + ja(Vd[2]) + " " + ja(Vd[3]); });
else if (Gd.pts && Gd.pts.length >= 2) Hd = ka(Gd.pts, Gd.pts.length > 2);
if (!Hd) return;
var Id = Gd.cat ? Hc[Gd.cat] : null, Jd = Id ? (qd.grafico ? Ad : Id.cor) : (Gd.cor && /^#[0-9a-fA-F]{6}$/.test(Gd.cor) ? Gd.cor : (qd.grafico ? Ad : null));
Cd += '<path d="' + Hd + '" fill="none" stroke="' + (Jd || Ad) + '" class="d2-acima-l' + (Id ? " d2-acima-" + Gd.cat : "") + '" data-d2-acima="' + ia(Gd.u) + '"' + (Id ? ' data-d2-proj="' + Gd.cat + '"' : "") + yd + ' stroke-width="' + xd + '" ' + la + (Id ? pa(Id.traco, vd) : wd) + (Jd ? ' style="stroke:' + (Id || Jd === Ad ? Bd : Jd) + '"' : "") + "/>";
if (Id && Id.seta && Gd.segs && Gd.lacos) { Dd += ed(Gd, Id, vd, Fd, Bd, xd); return; }
if (Id && !Id.texto) return;
var Kd = Id ? Id.texto : fd(Gd, sd), Ld = Gd.eixo; if (!Kd || !Ld) return;
if (!Id && (qd.letraMin || qd.grafico) && qd.escala > jd) return;
if (Id && qd.grafico && Kd.length * Ed * 0.56 > (+Ld.L || 0) + 2 * vd) return;
var Md = Math.atan2(Ld.uy, Ld.ux) * 180 / Math.PI; if (Md > 90.001) Md -= 180; if (Md <= -89.999) Md += 180;
var Nd = Md * Math.PI / 180, Od = Math.cos(Nd), Pd = Math.sin(Nd), Qd = -Pd, Rd = Od, Sd = (+Ld.W || 0) / 2 + 1.0 * vd + Ed * 0.8;
var Td = function (Vd) { var Wd = hd(Ld.cx + Qd * Vd, Ld.cy + Rd * Vd, Kd.length, Ed, Nd); return (ud || []).some(function (Xd) { return Wd[0] < Xd[2] && Xd[0] < Wd[2] && Wd[1] < Xd[3] && Xd[1] < Wd[3]; }); };
if (Td(Sd)) { var Ud = -((+Ld.W || 0) / 2 + 1.0 * vd + Ed * 0.1); if (!Td(Ud)) Sd = Ud; }
Dd += qa(Ld.cx + Qd * Sd, Ld.cy + Rd * Sd, Ed, ia(Kd), "d2-acima-tx", "middle", Math.abs(Md) > 1e-6 ? ja(Md) : 0,
qd.letraMin ? ' data-d2-peca="' + [Ld.cx, Ld.cy, Ld.ux, Ld.uy, Ld.L, Ld.W].map(function (Vd) { return ja(+Vd || 0); }).join(" ") + '"' : "");
});
if (!Cd) return "";
return '<g class="d2-acima' + (qd.grafico ? " d2-acima-cz" : "") + '">' + Cd + (Dd ? '<g class="d2-acima-rot" fill="' + Ad + '">' + Dd + "</g>" : "") + "</g>";
}
var nd = { TIPOS: vc, MODOS: xc, ROTULOS: yc, TRACO_MM: zc, TRACO_PX: Ec, TEXTO_MM: Ac, PENA_RA: Dc, COR: Bc, PAPEL_MM: gd,
PROJ: Gc, PROJ_ESTILO: Hc, projCat: Mc, soPedidas: Jc, QUAIS: Ic, bancada: Kc, topoCob: Nc, projPresentes: Oc, svgLegenda: Nb,
cfg: Pc, topo: Qc, classificar: Rc, elegivel: Sc, tipoPode: Tc, casco: Uc, area: Vc, retMin: Wc, peca: Xc, cobertura: cd, coberturaStat: function () { return $c; }, coberturaMemoLimpar: function () { _c.length = 0; $c.acertos = 0; $c.erros = 0; }, contornoDeTriangulos: Yc, texto: fd, svg: md };
var od = {
ESTILOS_VISTA: G, FASE_SVG: ob, Acima: nd, TRACO_PX_POR_MM: ma, tracoPx: na, tracoAttr: oa, tracoK: pa,
PENAS: b, FATOR_PENA: c, fatorPena: d, CONVENCOES: D, CONV_REFORMA: E, CONV_CD: F, PREENCHIMENTOS: e, MARCAS_COTA: z, UNIDADES: A, ESCALAS: B, ESQUEMAS: C,
estiloPadrao: V, normEstilo: W, svgEleRef: Tb,
fmtNum: Z, fmtMedida: _, fmtCota: $, agrupar: aa,
caixa: ca, PALETA_COTA: w, opcoesCor: x, escolherCor: y, cotas: ha, niveisDaVista: Ma, layoutNiveis: Na, chaveNivel: La, svg: Wa, svgWoodFrame: nb, bordasCamadas: ab, PAREDES_FOLHA: i, paredeFolha: q, paredeDaChave: r, camadasFolha: u, fechaFrestas: fb, PASSO_RISCO: m, pontosPorta: sb, arcoPorta: tb, proximaLetra: Vb, escalaQueCabe: Ub, cotaAlinhada: sa,
DENTRO_DO_COMODO: Bb,
P6: { corDeCorte: fc, colunaEscala: Xb, penaMm: Yb, penaEf: Zb, px: _b, traco: $b, corpo: qc, marcas: tc, caixa: uc, padrao: ic, paredes: pc }
};
a.Desenho2D = od;
if (typeof module !== "undefined" && module.exports) module.exports = od;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
