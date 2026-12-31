/*RA:d87ba93661abeef22a9313af93ff5134:698b4de91450abd5af05d8548efa47eb*/
(function (a) {
"use strict";
function b(lc, mc) {
if (a[lc]) return a[lc];
if (typeof require === "function") { try { return require(mc); } catch (nc) { } }
return null;
}
function c() { return b("AcoPranchas", "./acopranchas.js"); }
function d() { return b("Prancha", "./prancha.js"); }
function e() { return b("Andaime", "./andaime.js"); }
function f() { return b("AndaimeDocs", "./andaimedocs.js"); }
function g() { return b("Andaime", "./andaime.js"); }
function h() { return b("FamiliasAndaime", "./familiasandaime.js"); }
function i(lc, mc) { if (lc == null || lc === "") return mc; var nc = Number(lc); return isFinite(nc) ? nc : mc; }
function j(lc) { return Array.isArray(lc) ? lc : []; }
function k(lc) { return lc == null ? "" : String(lc); }
function l(lc) { return (typeof lc === "number" && isFinite(lc)) ? String(Math.round(lc * 1000) / 1000) : "NaN"; }
function m(lc) { return k(lc).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function n(lc, mc) { return Math.sqrt(lc * lc + mc * mc); }
function o(lc) { return ("0" + lc).slice(-2); }
function p(lc, mc) {
if (lc == null || !isFinite(lc)) return "-";
mc = mc == null ? 2 : mc;
var nc = (Math.round(lc * Math.pow(10, mc)) / Math.pow(10, mc)).toFixed(mc), oc = nc.charAt(0) === "-";
if (oc) nc = nc.slice(1);
if (/^0(\.0*)?$/.test(nc)) oc = false;
var pc = nc.split("."), qc = pc[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (oc ? "-" : "") + qc + (pc[1] ? "," + pc[1] : "");
}
function q(lc) { return String(Math.round(lc * 1000)); }
function r(lc) { return (lc >= 0 ? "+" : "-") + p(Math.abs(lc), 2) + "m"; }
function s(lc, mc, nc) { try { var oc = h(); return oc && oc.cota ? oc.cota(lc, mc) : nc; } catch (pc) { return nc; } }
function t() { var lc = new Date(); return o(lc.getDate()) + "/" + o(lc.getMonth() + 1) + "/" + lc.getFullYear(); }
var u = "#c00000", v = "#1e6b2f";
var w = false, x = "roseta", y = {};
function z(lc) { return !!lc && String(lc.sistema) === "multidirecional"; }
function A() { return b("AndaimeMulti", "./andaimemulti.js"); }
function B() { return b("FamiliasAndaimeMDados", "./familiasandaimemdados.js"); }
function C(lc, mc, nc) {
try { var oc = B(), pc = oc && oc.pecas && oc.pecas[lc] && oc.pecas[lc].cotas && oc.pecas[lc].cotas[mc]; if (!pc || typeof pc.v !== "number") return nc; if (pc.g === "e") y[lc + "." + mc] = 1; return pc.v; } catch (qc) { return nc; }
}
function D(lc, mc) { try { var nc = B(), oc = nc.pecas[lc].cotas[mc]; return oc && oc.g === "e" ? "*" : ""; } catch (pc) { return ""; } }
function E(lc, mc, nc, oc) { var pc = C(lc, mc, nc); return (oc ? p(pc, oc) : String(Math.round(pc))) + D(lc, mc); }
var F = {
versao: "2.14", chave: "andaime", data: "27/10/2026",
folhas: { pequeno: ["PLANTA, ELEVAÇÕES, ISOMÉTRICO, NOTAS E RELAÇÃO DE MATERIAIS"],
grande: ["PLANTA E CORTES", "ELEVAÇÕES", "ISOMÉTRICO E DETALHES TÍPICOS", "RELAÇÃO DE PEÇAS, PESOS, REAÇÕES E ANCORAGENS", "MEMORIAL DE CÁLCULO, CHECKLIST E LIBERAÇÃO"] },
escalas: [100, 75, 50, 25], escalasExtra: [125, 150, 200, 250, 300, 400, 500],
marcas: { PT: "pontalete (montante)", LG: "longitudinal (travessa e guarda-corpo)", TR: "transversal", DG: "diagonal", PR: "pranchão de madeira", PM: "piso metálico",
RD: "rodapé", BS: "base sapata / regulável", CL: "calço", LV: "luva", AF: "abraçadeira fixa", AG: "abraçadeira giratória", AR: "abraçadeira de rodapé",
AN: "ancoragem", ES: "escada", EC: "lance de escada coletiva", PD: "plataforma de descanso", CN: "cancela", AL: "alçapão / portinhola", ARC: "arco do marinheiro" },
penas: { "MET-SECUNDARIO": 0.35, "MET-PRINCIPAL": 0.5, "MET-HACHURA": 0.13, "MET-COTA": 0.18 },
normas: ["NR-18 (Portaria MTE 836/2026).", "NR-35.", "ABNT NBR 6494:1990 (vigência a conferir; exemplar não licenciado).", "ABNT NBR 8800:2008.", "ABNT NBR 6123:2023 (vento).", "ABNT NBR 8681."],
conferencia: ["quantidades da relação = do modelo", "cada vista tem as cotas de vão, levante, largura e guarda-corpo", "um balão por tipo de peça; todo ITEM aparece em alguma vista ou detalhe",
"quadro de verificações sem falha; não verificado listado", "nenhum texto sobre outro", "carimbo RA intocado; campo de liberação e de ART presentes"]
};
var G = { PO: "poste com roseta (nó a cada 0,50 m)", TV: "travessa de cunha (longitudinal, transversal e guarda-corpo)", DM: "diagonal articulada", PM: "piso metálico com garra e trava", AL: "piso com alçapão e escada incorporada",
RM: "rodapé metálico de encaixe", PB: "peça base", BR: "base regulável", CL: "calço de madeira", PN: "pino trava do espigão", GA: "gancho de ancoragem", TA: "tubo de amarração", AF: "abraçadeira fixa", OL: "parafuso olhal", CH: "chumbador", ES: "escada externa" };
var H = { poste: "PO", travessa: "TV", diagonal: "DM", piso: "PM", pisoAlcapao: "AL", rodape: "RM", pecaBase: "PB", baseRegulavel: "BR", baseArticulada: "BR", calco: "CL", emenda: "PN", ganchoCurto: "GA", ganchoLongo: "GA", tuboAnc: "TA", abracFixa: "AF", olhal: "OL", chumbador: "CH", escadaExterna: "ES", tela: "" };
function I() { return w ? G : F.marcas; }
var J = { montante: "Pontalete", travessa: "Longitudinal", varredor: "Longitudinal", guarda: "Longitudinal", intermediaria: "Longitudinal", transversal: "Transversal", diagonal: "Diagonal",
diagonalTransv: "Diagonal", ancoragem: "Tubo de Amarração", travaTopo: "Longitudinal", transversalTopo: "Transversal", posteGuarda: "Poste de Guarda-corpo" };
var K = { "Pontalete": "PT", "Longitudinal": "LG", "Transversal": "TR", "Diagonal": "DG", "Tubo de Amarração": "AN", "Poste de Guarda-corpo": "PT", "Tubo": "" };
var L = { bracFixa: "AF", bracGiratoria: "AG", luva: "LV", baseRegulavel: "BS", baseFixa: "BS", rodizio: "", calco: "CL", pranchaMadeira: "PR", pisoMetalico: "PM", alcapao: "AL",
rodapeMadeira: "RD", abracRodape: "AR", presilhaPrancha: "", escadaMao: "ES", escadaMarinheiro: "ES", escadaColetiva: "EC", plataformaDescanso: "PD", fixacaoMarinheiro: "", cancela: "CN", olhal: "AN", tela: "" };
function M(lc) {
var mc = c(), nc = mc.estilo(lc);
Object.keys(F.penas).forEach(function (oc) { if (nc.camadas[oc]) nc.camadas[oc].mm = F.penas[oc]; });
return nc;
}
function N(lc, mc) {
var nc = (lc.trechos && lc.trechos[mc || 0]) || {}, oc = nc.ns || [0, -1];
var pc = [oc[0], oc[1]], qc = [oc[1], -oc[0]];
return { e1: qc, e2: pc, P: function (rc) { return [qc[0] * rc[0] + qc[1] * rc[2], rc[1], pc[0] * rc[0] + pc[1] * rc[2]]; } };
}
function O(lc, mc) { return lc + "|" + (mc == null ? "" : (Math.round(mc * 100) / 100).toFixed(2)); }
function P(lc) {
var mc = {};
lc.forEach(function (nc) {
if (nc.cod === "tubo") mc["tubo|" + nc.papelTubo + "|" + (Math.round(nc.comp * 100) / 100).toFixed(2)] = nc.item;
else { var oc = O(nc.cod, nc.comp); if (mc[oc] == null) mc[oc] = nc.item; }
});
return mc;
}
function Q(lc, mc, nc) {
var oc = N(lc, nc), pc = oc.P, qc = P(mc), rc = lc.par || {}, sc = lc.medidas || {}, tc = g().todos(lc), uc = z(lc);
function vc(Oc) { var Pc = J[Oc.papel] || "Tubo"; return qc["tubo|" + Pc + "|" + (Math.round(Oc.L * 100) / 100).toFixed(2)]; }
function wc(Oc, Pc, Qc) {
var Rc = null;
mc.forEach(function (Sc) { if (Rc != null || Sc.cod !== Oc) return; if (Pc != null && Sc.comp != null && Math.abs(Sc.comp - Pc) > 0.006) return; if (Qc && Sc.refCatalogo && Sc.refCatalogo !== Qc) return; Rc = Sc.item; });
return Rc;
}
var xc = { B: oc, ix: qc, tubos: [], pranchas: [], rodapes: [], bases: [], calcos: [], ancs: [], acessos: [], conexoes: [], par: rc, M: sc, modelo: lc, lista: mc, multi: uc, linha: uc ? String(lc.linha || rc.linha || "roseta") : null, nos: [], espigoes: [] };
tc.barras.forEach(function (Oc) {
xc.tubos.push({ id: Oc.id, papel: uc && Oc.papel === "poste" ? "montante" : Oc.papel, papel0: Oc.papel, a: pc(Oc.a), b: pc(Oc.b), L: Oc.L, nivel: Oc.nivel, poste: Oc.poste, linha: Oc.linha, torre: !!Oc.torre, patamar: !!Oc.patamar,
item: uc ? (wc(Oc.cod, Oc.L, Oc.codCat) || (Oc.papel === "ancoragem" ? wc("tuboAnc", null) : null)) : vc(Oc) });
});
tc.pranchas.forEach(function (Oc) {
var Pc = uc ? (Oc.tipo === "alcapao" ? "pisoAlcapao" : "piso") : (Oc.tipo === "metalico" ? "pisoMetalico" : (Oc.tipo === "alcapao" ? "alcapao" : "pranchaMadeira"));
xc.pranchas.push({ id: Oc.id, tipo: Oc.tipo, a: pc(Oc.a), b: pc(Oc.b), larg: Oc.larg, esp: Oc.esp, yTopo: Oc.yTopo, nivel: Oc.nivel, L: Oc.L, item: qc[O(Pc, Oc.L)], torre: !!Oc.torre, patamar: !!Oc.patamar, lance: Oc.lance });
});
j(lc.rodapes).forEach(function (Oc) { xc.rodapes.push({ id: Oc.id, a: pc(Oc.a), b: pc(Oc.b), alt: Oc.alt, esp: Oc.esp, yTopo: Oc.yTopo, nivel: Oc.nivel, L: Oc.L, item: qc[O(uc ? "rodape" : "rodapeMadeira", Oc.L)] }); });
tc.bases.forEach(function (Oc) { xc.bases.push({ id: Oc.id, cod: Oc.cod, pos: pc(Oc.pos), y0: Oc.y0, h: Oc.h, rosca: Oc.rosca, item: qc[O(Oc.cod, null)], torre: !!Oc.torre }); });
xc.itemPecaBase = uc ? wc("pecaBase", null) : null; xc.itemAbrac = uc ? wc("abracFixa", null) : null; xc.itemChumb = uc ? wc("chumbador", null) : null;
tc.calcos.forEach(function (Oc) {
var Pc = Oc.u || [1, 0], Qc = [oc.e1[0] * Pc[0] + oc.e1[1] * Pc[1], oc.e2[0] * Pc[0] + oc.e2[1] * Pc[1]];
xc.calcos.push({ id: Oc.id, pos: pc(Oc.pos), L: Oc.L, larg: Oc.larg, esp: Oc.esp, u: Qc, item: qc[O("calco", 0.5)] });
});
j(lc.ancoragens).forEach(function (Oc) { xc.ancs.push({ id: Oc.id, y: Oc.y, nivel: Oc.nivel, topo: !!Oc.topo, pos: pc(Oc.olhal && Oc.olhal.pos ? Oc.olhal.pos : [0, Oc.y, 0]), item: qc[O("olhal", null)], gancho: Oc.gancho, itemGancho: uc ? wc(Oc.gancho === "tubo" ? "tuboAnc" : Oc.gancho, null) : null }); });
tc.acessos.forEach(function (Oc) {
var Pc = Oc.u || [1, 0], Qc = uc ? (Oc.incorporada ? wc("pisoAlcapao", null) : wc("escadaExterna", null)) : qc[O(Oc.cod, Oc.L)];
xc.acessos.push({ id: Oc.id, tipo: Oc.tipo, cod: Oc.cod, a: pc(Oc.a), b: pc(Oc.b), u: [oc.e1[0] * Pc[0] + oc.e1[1] * Pc[1], oc.e2[0] * Pc[0] + oc.e2[1] * Pc[1]], larg: Oc.larg, L: Oc.L, nivel: Oc.nivel, lance: Oc.lance, dir: Oc.dir, angulo: Oc.angulo, nDegraus: Oc.nDegraus, externa: Oc.externa, incorporada: !!Oc.incorporada, torre: !!Oc.torre, item: Qc });
});
xc.ti = nc || 0; xc.torre = !!lc.torre; xc.acessoModo = lc.acessoInfo ? lc.acessoInfo.modo : null;
j(lc.conexoes).forEach(function (Oc) {
if (uc) { if (Oc.tipo === "espigao") xc.espigoes.push({ id: Oc.id, pos: pc(Oc.pos), item: wc("emenda", null) }); return; }
var Pc = { fixa: "bracFixa", giratoria: "bracGiratoria", luva: "luva", rodape: "abracRodape", prancha: "presilhaPrancha" }[Oc.tipo];
if (!Pc) return;
xc.conexoes.push({ id: Oc.id, tipo: Oc.tipo, pos: pc(Oc.pos), item: qc[O(Pc, null)] });
});
xc.itemTela = qc[O("tela", null)];
xc.gd = uc ? { g: i(sc.guardaReal, 1.0), it: i(sc.guardaReal, 1.0) / 2, rd: i(j(lc.rodapes)[0] && lc.rodapes[0].alt, 0.2) } : { g: i(rc.guarda, 1.2), it: i(rc.intermediaria, 0.7), rd: i(rc.rodape, 0.2) };
var yc = { x0: 1e9, x1: -1e9, y0: 0, y1: 0, z0: 1e9, z1: -1e9 };
function zc(Oc) { yc.x0 = Math.min(yc.x0, Oc[0]); yc.x1 = Math.max(yc.x1, Oc[0]); yc.y1 = Math.max(yc.y1, Oc[1]); yc.z0 = Math.min(yc.z0, Oc[2]); yc.z1 = Math.max(yc.z1, Oc[2]); }
xc.tubos.forEach(function (Oc) { zc(Oc.a); zc(Oc.b); });
xc.pranchas.forEach(function (Oc) { zc(Oc.a); zc(Oc.b); });
xc.bases.forEach(function (Oc) { zc(Oc.pos); });
xc.acessos.forEach(function (Oc) { zc(Oc.a); zc(Oc.b); });
xc.calcos.forEach(function (Oc) { zc([Oc.pos[0] - 0.25, 0, Oc.pos[2]]); zc([Oc.pos[0] + 0.25, 0, Oc.pos[2]]); });
xc.ancs.forEach(function (Oc) { zc(Oc.pos); });
if (!isFinite(yc.x0)) { yc.x0 = 0; yc.x1 = 1; yc.z0 = 0; yc.z1 = 1; }
xc.box = yc;
var Ac = j(lc.niveis), Bc = [];
Ac.forEach(function (Oc) { var Pc = Oc.yPiso != null ? Oc.yPiso : null; if (Pc != null) Bc.push(Pc); });
if (!Bc.length) Bc.push(i(sc.alturaPiso, 2));
xc.yPisos = Bc; xc.yTopo = Bc[Bc.length - 1];
xc.yMax = Math.max(yc.y1, xc.yTopo + xc.gd.g, (xc.telaY = lc.tela && lc.tela.area > 0 ? { y0: uc ? Bc[0] : xc.yTopo, y1: uc ? xc.yTopo + 2.0 : xc.yTopo + i(lc.tela.altura, 2) } : null) ? xc.telaY.y1 : 0);
var Cc = [], Dc = [];
j(lc.postes).forEach(function (Oc) { var Pc = pc([Oc.x, 0, Oc.z]); Cc.push(Pc[0]); Dc.push(Pc[2]); });
function Ec(Oc) { Oc.sort(function (Qc, Rc) { return Qc - Rc; }); var Pc = []; Oc.forEach(function (Qc) { if (!Pc.length || Math.abs(Qc - Pc[Pc.length - 1]) > 0.001) Pc.push(Qc); }); return Pc; }
xc.xsPostes = Ec(Cc); xc.ysPostes = Ec(Dc);
xc.xsAnc = Ec(xc.ancs.map(function (Oc) { return Oc.pos[0]; }));
xc.ysAnc = Ec(xc.ancs.map(function (Oc) { return Oc.y; }));
var Fc = e(), Gc = null, Hc = !!rc.fechado;
try {
var Ic = Fc ? Fc.lerCaminho(rc.contorno) : [], Jc = Fc ? Fc.lerCaminho(rc.caminho) : [];
if (Ic.length >= 3) { Gc = Ic; Hc = true; } else if (Jc.length >= 2) Gc = Jc;
} catch (Oc) { Gc = null; }
if (!Gc) Gc = [[0, 0], [i(rc.comprimento, i(sc.comprimento, 6)), 0]];
xc.face = Gc.map(function (Oc) { var Pc = pc([Oc[0], 0, Oc[1]]); return [Pc[0], Pc[2]]; }); xc.faceFechada = Hc;
if (uc) {
var Kc = lc.vertical || {}, Lc = i(Kc.y0, 0), Mc = i(Kc.passo, 0.5), Nc = {};
xc.tubos.forEach(function (Oc) {
if (Oc.papel0 !== "poste") return;
var Pc = Math.min(Oc.a[1], Oc.b[1]), Qc = Math.max(Oc.a[1], Oc.b[1]);
for (var Rc = Math.ceil((Pc - Lc) / Mc - 1e-6); Lc + Rc * Mc <= Qc + 1e-6; Rc++) {
var Sc = Math.round((Lc + Rc * Mc) * 1000) / 1000, Tc = Math.round(Oc.a[0] * 1000) + "," + Math.round(Oc.a[2] * 1000) + "," + Math.round(Sc * 1000);
if (Nc[Tc]) continue; Nc[Tc] = 1; xc.nos.push({ p: [Oc.a[0], Sc, Oc.a[2]], k: Rc });
}
});
}
return xc;
}
function R(lc, mc, nc) {
var oc = 0, pc = 1;
for (var qc = 0; qc < nc.length; qc++) {
var rc = nc[qc], sc = rc[0] * lc[0] + rc[1] * lc[1] - rc[2], tc = rc[0] * mc[0] + rc[1] * mc[1] - rc[2];
if (sc > 0 && tc > 0) return null;
if (sc <= 0 && tc <= 0) continue;
var uc = sc / (sc - tc);
if (sc > 0) { if (uc > oc) oc = uc; } else { if (uc < pc) pc = uc; }
if (oc > pc) return null;
}
return pc - oc > 1e-9 ? [oc, pc] : null;
}
function S(lc, mc, nc, oc) {
var pc = mc[0] - lc[0], qc = mc[1] - lc[1], rc = lc[0] - nc[0], sc = lc[1] - nc[1];
var tc = pc * pc + qc * qc, uc = 2 * (rc * pc + sc * qc), vc = rc * rc + sc * sc - oc * oc;
if (tc < 1e-12) return vc <= 0 ? [0, 1] : null;
var wc = uc * uc - 4 * tc * vc; if (wc < 0) return null;
var xc = Math.sqrt(wc), yc = (-uc - xc) / (2 * tc), zc = (-uc + xc) / (2 * tc);
yc = Math.max(0, yc); zc = Math.min(1, zc);
return zc - yc > 1e-9 ? [yc, zc] : null;
}
function T(lc) { var mc = null; lc.forEach(function (nc) { if (!nc) return; if (!mc) mc = [nc[0], nc[1]]; else { mc[0] = Math.min(mc[0], nc[0]); mc[1] = Math.max(mc[1], nc[1]); } }); return mc; }
function U(lc, mc) {
var nc = Math.cos(lc), oc = Math.sin(lc), pc = Math.SQRT1_2;
var qc = mc ? -1 : 1;
return function (rc) {
var sc = rc[0], tc = rc[1], uc = rc[2];
var vc = (-sc + uc) * pc, wc = (sc + uc) * pc;
return [wc * qc, tc * nc - vc * oc, tc * oc + vc * nc];
};
}
function V(lc, mc, nc, oc) {
var pc = [], qc = 25, rc = {};
function sc(uc, vc) { return uc + "," + vc; }
function tc(uc) {
var vc = Math.floor(uc.bb[0] / qc), wc = Math.floor(uc.bb[2] / qc), xc = Math.floor(uc.bb[1] / qc), yc = Math.floor(uc.bb[3] / qc);
for (var zc = vc; zc <= wc; zc++) for (var Ac = xc; Ac <= yc; Ac++) { var Bc = sc(zc, Ac); (rc[Bc] = rc[Bc] || []).push(uc); }
}
mc.forEach(function (uc, vc) { uc.idx = vc; tc(uc); });
lc.forEach(function (uc) {
var vc = [uc.a[0] * nc, -uc.a[1] * nc], wc = [uc.b[0] * nc, -uc.b[1] * nc], xc = uc.a[2], yc = uc.b[2];
var zc = [Math.min(vc[0], wc[0]), Math.min(vc[1], wc[1]), Math.max(vc[0], wc[0]), Math.max(vc[1], wc[1])];
var Ac = {}, Bc = [];
for (var Cc = Math.floor(zc[0] / qc); Cc <= Math.floor(zc[2] / qc); Cc++) for (var Dc = Math.floor(zc[1] / qc); Dc <= Math.floor(zc[3] / qc); Dc++) {
var Ec = rc[sc(Cc, Dc)]; if (!Ec) continue;
for (var Fc = 0; Fc < Ec.length; Fc++) if (!Ac[Ec[Fc].idx]) { Ac[Ec[Fc].idx] = 1; Bc.push(Ec[Fc]); }
}
var Gc = [];
Bc.forEach(function (Mc) {
if (Mc.dono === uc.dono) return;
if (Mc.bb[2] < zc[0] || Mc.bb[0] > zc[2] || Mc.bb[3] < zc[1] || Mc.bb[1] > zc[3]) return;
var Nc = Mc.tipo === "tubo" ? Kc(Mc) : Lc(Mc);
if (!Nc) return;
var Oc = 8;
for (var Pc = 0; Pc < Oc; Pc++) {
var Qc = Nc[0] + (Nc[1] - Nc[0]) * Pc / Oc, Rc = Nc[0] + (Nc[1] - Nc[0]) * (Pc + 1) / Oc, Sc = (Qc + Rc) / 2;
var Tc = vc[0] + (wc[0] - vc[0]) * Sc, Uc = vc[1] + (wc[1] - vc[1]) * Sc, Vc = xc + (yc - xc) * Sc, Wc, Xc;
if (Mc.tipo === "tubo") {
var Yc = Mc.b[0] - Mc.a[0], Zc = Mc.b[1] - Mc.a[1], _c = Yc * Yc + Zc * Zc, $c = _c > 1e-12 ? ((Tc - Mc.a[0]) * Yc + (Uc - Mc.a[1]) * Zc) / _c : 0;
$c = Math.max(0, Math.min(1, $c)); Wc = Mc.da + (Mc.db - Mc.da) * $c; Xc = Mc.rm + (uc.r || 0) + 0.004;
} else { Wc = Mc.d0 + Mc.gx * (Tc - Mc.x0) + Mc.gy * (Uc - Mc.y0); Xc = 0.004; }
if (Wc - Vc > Xc) Gc.push([Qc, Rc]);
}
});
Gc.sort(function (Mc, Nc) { return Mc[0] - Nc[0]; });
var Hc = [], Ic = 0;
Gc.forEach(function (Mc) { if (Mc[0] > Ic + 1e-9) Hc.push([Ic, Mc[0]]); if (Mc[1] > Ic) Ic = Mc[1]; });
if (Ic < 1 - 1e-9) Hc.push([Ic, 1]);
var Jc = n(wc[0] - vc[0], wc[1] - vc[1]);
Hc.forEach(function (Mc) {
if ((Mc[1] - Mc[0]) * Jc < 0.15) return;
pc.push({ x1: vc[0] + (wc[0] - vc[0]) * Mc[0], y1: vc[1] + (wc[1] - vc[1]) * Mc[0], x2: vc[0] + (wc[0] - vc[0]) * Mc[1], y2: vc[1] + (wc[1] - vc[1]) * Mc[1], cam: uc.cam, attr: uc.attr, dono: uc.dono });
});
function Kc(Mc) {
var Nc = Mc.a, Oc = Mc.b, Pc = Oc[0] - Nc[0], Qc = Oc[1] - Nc[1], Rc = n(Pc, Qc), Sc = Mc.w + oc;
if (Rc < 1e-6) return S(vc, wc, Nc, Sc);
var Tc = Pc / Rc, Uc = Qc / Rc, Vc = -Uc, Wc = Tc;
var Xc = [[Vc, Wc, Vc * Nc[0] + Wc * Nc[1] + Sc], [-Vc, -Wc, -(Vc * Nc[0] + Wc * Nc[1]) + Sc], [Tc, Uc, Tc * Nc[0] + Uc * Nc[1] + Rc], [-Tc, -Uc, -(Tc * Nc[0] + Uc * Nc[1])]];
return T([R(vc, wc, Xc), S(vc, wc, Nc, Sc), S(vc, wc, Oc, Sc)]);
}
function Lc(Mc) { return R(vc, wc, Mc.planos); }
});
return pc;
}
function W(lc, mc, nc, oc, pc, qc) {
var rc = [lc[0] * oc, -lc[1] * oc], sc = [mc[0] * oc, -mc[1] * oc], tc = nc * oc;
return { tipo: "tubo", a: rc, b: sc, da: lc[2], db: mc[2], w: tc, rm: nc, dono: qc, bb: [Math.min(rc[0], sc[0]) - tc - pc, Math.min(rc[1], sc[1]) - tc - pc, Math.max(rc[0], sc[0]) + tc + pc, Math.max(rc[1], sc[1]) + tc + pc] };
}
function X(lc, mc, nc, oc) {
var pc = lc.map(function (Mc) { return [Mc[0] * mc, -Mc[1] * mc, Mc[2]]; });
var qc = 0; for (var rc = 0; rc < 4; rc++) { var sc = (rc + 1) % 4; qc += pc[rc][0] * pc[sc][1] - pc[sc][0] * pc[rc][1]; }
if (Math.abs(qc) < 0.05) return null;
var tc = qc > 0 ? 1 : -1, uc = [];
for (var vc = 0; vc < 4; vc++) {
var wc = pc[vc], xc = pc[(vc + 1) % 4], yc = xc[0] - wc[0], zc = xc[1] - wc[1], Ac = n(yc, zc);
if (Ac < 1e-9) continue;
var Bc = zc / Ac * tc, Cc = -yc / Ac * tc;
uc.push([Bc, Cc, Bc * wc[0] + Cc * wc[1] + nc]);
}
var Dc = pc[1][0] - pc[0][0], Ec = pc[1][1] - pc[0][1], Fc = pc[3][0] - pc[0][0], Gc = pc[3][1] - pc[0][1], Hc = Dc * Gc - Ec * Fc;
if (Math.abs(Hc) < 1e-9) return null;
var Ic = pc[1][2] - pc[0][2], Jc = pc[3][2] - pc[0][2];
var Kc = pc.map(function (Mc) { return Mc[0]; }), Lc = pc.map(function (Mc) { return Mc[1]; });
return { tipo: "face", planos: uc, x0: pc[0][0], y0: pc[0][1], d0: pc[0][2], gx: (Ic * Gc - Jc * Ec) / Hc, gy: (Dc * Jc - Fc * Ic) / Hc, dono: oc,
bb: [Math.min.apply(null, Kc) - nc, Math.min.apply(null, Lc) - nc, Math.max.apply(null, Kc) + nc, Math.max.apply(null, Lc) + nc] };
}
function Y(lc, mc, nc, oc, pc) {
var qc = -mc[1], rc = mc[0], sc = [];
[-1, 1].forEach(function (tc) { [-1, 1].forEach(function (uc) { [-1, 1].forEach(function (vc) {
sc.push([lc[0] + mc[0] * nc * tc + qc * oc * uc, lc[1] + pc * vc, lc[2] + mc[1] * nc * tc + rc * oc * uc]);
}); }); });
return sc;
}
var Z = [
[[4, 5, 7, 6], [1, 0, 0]], [[0, 1, 3, 2], [-1, 0, 0]], [[2, 3, 7, 6], [0, 1, 0]], [[0, 1, 5, 4], [0, -1, 0]], [[1, 3, 7, 5], [0, 0, 1]], [[0, 2, 6, 4], [0, 0, -1]]
];
function _(lc, mc, nc, oc, pc, qc) {
var rc = Y(lc, mc, nc, oc, pc), sc = -mc[1], tc = mc[0], uc = [];
Z.forEach(function (vc) {
var wc = vc[1], xc = [mc[0] * wc[0] + sc * wc[1], wc[2], mc[1] * wc[0] + tc * wc[1]];
var yc = qc([0, 0, 0]), zc = qc(xc), Ac = zc[2] - yc[2];
if (Ac > 1e-6) uc.push(vc[0].map(function (Bc) { return rc[Bc]; }));
});
return uc;
}
function $() { this.k = {}; }
$.prototype.novo = function (lc, mc, nc, oc) {
var pc = [Math.round(lc * 20), Math.round(mc * 20)], qc = [Math.round(nc * 20), Math.round(oc * 20)];
var rc = (pc[0] < qc[0] || (pc[0] === qc[0] && pc[1] <= qc[1])) ? pc + "|" + qc : qc + "|" + pc;
if (this.k[rc]) return false; this.k[rc] = 1; return true;
};
function aa(lc) {
var mc = 0, nc, oc; for (nc = 0; nc < lc.length; nc++) { oc = (nc + 1) % lc.length; mc += lc[nc][0] * lc[oc][1] - lc[oc][0] * lc[nc][1]; }
var pc = mc > 0 ? 1 : -1, qc = [];
for (nc = 0; nc < lc.length; nc++) {
oc = (nc + 1) % lc.length; var rc = lc[oc][0] - lc[nc][0], sc = lc[oc][1] - lc[nc][1], tc = n(rc, sc); if (tc < 1e-9) continue;
var uc = sc / tc * pc, vc = -rc / tc * pc; qc.push([uc, vc, uc * lc[nc][0] + vc * lc[nc][1]]);
}
return qc;
}
function ba(lc, mc, nc, oc) {
var pc = mc.map(function (Ac) { return Ac[0]; }), qc = mc.map(function (Ac) { return Ac[1]; });
var rc = Math.min.apply(null, pc), sc = Math.max.apply(null, pc), tc = Math.min.apply(null, qc), uc = Math.max.apply(null, qc), vc = aa(mc);
nc = Math.max(nc || 1.5, 0.9);
for (var wc = rc - (uc - tc) + nc / 2; wc < sc + (uc - tc); wc += nc) {
var xc = [wc, uc], yc = [wc + (uc - tc), tc], zc = R(xc, yc, vc);
if (zc && (zc[1] - zc[0]) * n(yc[0] - xc[0], yc[1] - xc[1]) > 0.4) lc.linha(xc[0] + (yc[0] - xc[0]) * zc[0], xc[1] + (yc[1] - xc[1]) * zc[0], xc[0] + (yc[0] - xc[0]) * zc[1], xc[1] + (yc[1] - xc[1]) * zc[1], oc || "MET-HACHURA");
}
}
function ca(lc, mc, nc, oc, pc) {
var qc = mc.map(function (Bc) { return Bc[0]; }), rc = mc.map(function (Bc) { return Bc[1]; });
var sc = Math.min.apply(null, qc), tc = Math.max.apply(null, qc), uc = Math.min.apply(null, rc), vc = Math.max.apply(null, rc), wc = aa(mc);
nc = Math.max(nc || 1.5, 0.9);
for (var xc = sc - (vc - uc) + nc / 2; xc < tc + (vc - uc); xc += nc) {
var yc = pc ? [xc, uc] : [xc, vc], zc = pc ? [xc + (vc - uc), vc] : [xc + (vc - uc), uc], Ac = R(yc, zc, wc);
if (Ac && (Ac[1] - Ac[0]) * n(zc[0] - yc[0], zc[1] - yc[1]) > 0.4) lc.linha(yc[0] + (zc[0] - yc[0]) * Ac[0], yc[1] + (zc[1] - yc[1]) * Ac[0], yc[0] + (zc[0] - yc[0]) * Ac[1], yc[1] + (zc[1] - yc[1]) * Ac[1], oc || "MET-HACHURA");
}
}
function da(lc, mc, nc, oc) { ca(lc, mc, nc || 2.2, oc, false); ca(lc, mc, nc || 2.2, oc, true); }
function ea(lc, mc) {
var nc = mc.map(function (tc) { return tc[0]; }), oc = mc.map(function (tc) { return tc[1]; });
var pc = Math.min.apply(null, nc), qc = Math.max.apply(null, nc), rc = Math.min.apply(null, oc), sc = Math.max.apply(null, oc);
if (qc - pc > 3 && sc - rc > 0.9) { lc.linha(pc, (rc + sc) / 2, qc, (rc + sc) / 2, "MET-FINA"); lc.linha(pc + 0.9, rc, pc + 0.9, sc, "MET-FINA"); lc.linha(qc - 0.9, rc, qc - 0.9, sc, "MET-FINA"); }
}
function fa(lc, mc, nc, oc) { if (lc.multi) ea(mc, nc); else ba(mc, nc, oc); }
function ga(lc, mc, nc, oc, pc) {
var qc = Math.max(0.6, Math.min(1.5, 0.062 * pc));
if (oc === "estribo") { lc.ret(mc - qc * 0.8, nc - qc * 0.8, qc * 1.6, qc * 1.6, "MET-FINA"); lc.ponto(mc, nc, 0.25); }
else { lc.circ(mc, nc, qc, "MET-FINA"); lc.linha(mc - qc, nc, mc + qc, nc, "MET-FINA"); lc.linha(mc, nc - qc, mc, nc + qc, "MET-FINA"); }
}
function ha(lc, mc, nc, oc, pc, qc, rc, sc) {
var tc = 0.019 * qc, uc = Math.max(i(pc.h, 0.25), 0.05), vc = pc.y0 + 0.008, wc = pc.y0 + uc, xc = i((lc.modelo.vertical || {}).y0, wc + 0.065), yc = 0.0242 * qc;
nc.linha(oc - tc, rc(vc), oc - tc, rc(wc), "MET-FINA"); nc.linha(oc + tc, rc(vc), oc + tc, rc(wc), "MET-FINA");
nc.linha(oc - yc, rc(wc), oc - yc, rc(xc), "MET-SECUNDARIO"); nc.linha(oc + yc, rc(wc), oc + yc, rc(xc), "MET-SECUNDARIO");
sc(mc.itemPecaBase, oc, rc((wc + xc) / 2));
}
function ia(lc, mc, nc, oc, pc, qc) { var rc = -oc, sc = nc; return [[lc - nc * pc - rc * qc, mc - oc * pc - sc * qc], [lc + nc * pc - rc * qc, mc + oc * pc - sc * qc], [lc + nc * pc + rc * qc, mc + oc * pc + sc * qc], [lc - nc * pc + rc * qc, mc - oc * pc + sc * qc]]; }
var ja = {
frontal: { l: 40, r: 52, t: 25, b: 36 }, lateral: { l: 28, r: 52, t: 25, b: 36 }, planta: { l: 16, r: 36, t: 33, b: 36 }, corte: { l: 28, r: 52, t: 25, b: 36 }
};
function ka(lc, mc, nc) {
var oc = mc.box, pc = ja[lc], qc, rc;
if (lc === "frontal" && mc.ysAnc.length < 2) pc = { l: 28, r: pc.r, t: pc.t, b: pc.b };
if (lc === "frontal") { qc = (oc.x1 - oc.x0) * nc; rc = mc.yMax * nc; }
else if (lc === "lateral" || lc === "corte") { qc = (oc.z1 - oc.z0) * nc; rc = mc.yMax * nc; }
else { qc = (oc.x1 - oc.x0) * nc; rc = (oc.z1 - oc.z0) * nc; }
return { w: qc + pc.l + pc.r, h: rc + pc.t + pc.b, bw: qc, bh: rc, m: pc };
}
function la(lc, mc, nc, oc, pc, qc) {
qc = qc || {};
var rc = qc.tipo || mc, sc = qc.C || lc.C, tc = ka(rc, sc, pc);
this.C = sc; this.tipo = rc; this.lat = rc === "lateral" || rc === "corte"; this.flip = !!qc.flip; this.titulo = qc.titulo || null;
this.ctx = lc; this.nome = mc; this.s = pc; this.e = tc; this.x = nc; this.y = oc; this.x0 = nc + tc.m.l; this.y0 = oc + tc.m.t; this.anc = {}; this.ded = new $(); this.dedN = new $(); this.dedE = new $(); this.dedC = { fixa: new $(), giratoria: new $(), luva: new $(), rodape: new $(), prancha: new $() };
this.rect = [nc, oc, nc + tc.w, oc + tc.h];
}
la.prototype.reg = function (lc, mc, nc) { if (lc == null) return; (this.anc[lc] = this.anc[lc] || []).push([mc, nc]); };
la.prototype.H = function (lc) {
var mc = this.C.box, nc = this.lat ? (this.flip ? mc.z1 - lc : lc - mc.z0) : (this.flip ? mc.x1 - lc : lc - mc.x0);
return this.x0 + nc * this.s;
};
la.prototype.V = function (lc) { return this.y0 + (this.tipo === "planta" ? (lc - this.C.box.z0) : (this.C.yMax - lc)) * this.s; };
function ma(lc, mc, nc) {
var oc = c(); oc.tituloVista(lc.D, mc.x + 2, mc.y, mc.titulo || nc, "ESC 1:" + Math.round(1000 / mc.s));
}
function na(lc, mc) {
var nc = mc.C, oc = lc.D, pc = mc.s, qc = mc.lat, rc = nc.box;
function sc(Bc) { return qc ? mc.H(Bc[2]) : mc.H(Bc[0]); }
function tc(Bc) { return mc.V(Bc[1]); }
var uc = mc.x0, vc = mc.x0 + mc.e.bw, wc = mc.flip ? -1 : 1;
oc.linha(uc - 6, mc.V(0), vc + 6, mc.V(0), "MET-PRINCIPAL");
if (qc) {
var xc = mc.H(0);
oc.linha(xc, mc.V(0), xc, mc.V(nc.yMax), "MET-OCULTA");
oc.texto(xc - 1.3 * wc, mc.V(nc.yMax * 0.55), "FACE DA ESTRUTURA EXISTENTE", lc.E.T.nota * 0.9, { al: "C", rot: -90 });
}
if (!qc && lc.modelo.tela && lc.modelo.tela.area > 0) {
var yc = nc.telaY ? nc.telaY.y0 : nc.yTopo, zc = nc.telaY ? nc.telaY.y1 : nc.yTopo + i(lc.modelo.tela.altura, 2);
oc.poli([[uc, mc.V(yc)], [vc, mc.V(yc)], [vc, mc.V(zc)], [uc, mc.V(zc)]], "MET-OCULTA", true);
oc.texto((uc + vc) / 2, mc.V((yc + zc) / 2), "TELA DE PROTEÇÃO", lc.E.T.nota, { al: "C", meio: true });
mc.reg(nc.itemTela, uc + (vc - uc) * 0.18, mc.V(yc + (zc - yc) * 0.3));
}
nc.calcos.forEach(function (Bc) {
var Cc = Math.abs(qc ? Bc.u[1] : Bc.u[0]) * Bc.L / 2 + Math.abs(qc ? Bc.u[0] : Bc.u[1]) * Bc.larg / 2, Dc = qc ? mc.H(Bc.pos[2]) : mc.H(Bc.pos[0]);
if (!mc.ded.novo(Dc - Cc * pc, 0, Dc + Cc * pc, 1)) return;
var Ec = Dc - Cc * pc, Fc = mc.V(Bc.esp), Gc = 2 * Cc * pc, Hc = Bc.esp * pc;
oc.ret(Ec, Fc, Gc, Math.max(Hc, 0.5), "MET-SECUNDARIO"); if (Gc > 1.5 && Hc > 0.7) ba(oc, [[Ec, Fc], [Ec + Gc, Fc], [Ec + Gc, Fc + Math.max(Hc, 0.5)], [Ec, Fc + Math.max(Hc, 0.5)]], 1.2);
mc.reg(Bc.item, Dc, Fc + Hc / 2);
});
nc.bases.forEach(function (Bc) {
var Cc = sc(Bc.pos), Dc = (nc.multi ? 0.15 : 0.12) * pc, Ec = Bc.y0, Fc = 0.008;
if (!mc.ded.novo(Cc, mc.V(Ec), Cc + 1, mc.V(Ec))) return;
oc.ret(Cc - Dc / 2, mc.V(Ec + Fc), Dc, Math.max(Fc * pc, 0.4), "MET-PRINCIPAL");
mc.reg(Bc.item, Cc, mc.V(Ec + Fc / 2));
if (nc.multi) ha(lc, nc, oc, Cc, Bc, pc, function (Gc) { return mc.V(Gc); }, function (Gc, Hc, Ic) { mc.reg(Gc, Hc, Ic); });
});
nc.ancs.forEach(function (Bc) { mc.reg(Bc.item, qc ? mc.H(0) : mc.H(Bc.pos[0]), mc.V(Bc.y)); if (nc.multi) { mc.reg(nc.itemChumb, qc ? mc.H(0) : mc.H(Bc.pos[0]), mc.V(Bc.y)); mc.reg(Bc.itemGancho, qc ? mc.H(0) : mc.H(Bc.pos[0]), mc.V(Bc.y)); } });
nc.tubos.forEach(function (Bc) {
var Cc = sc(Bc.a), Dc = tc(Bc.a), Ec = sc(Bc.b), Fc = tc(Bc.b);
if (n(Ec - Cc, Fc - Dc) < 0.4) {
if (Bc.papel === "ancoragem" && mc.ded.novo(Cc, Dc, Cc + 0.01, Dc)) { oc.circ(Cc, Dc, 1.3, "MET-FINA"); oc.linha(Cc - 2, Dc, Cc + 2, Dc, "MET-FINA"); oc.linha(Cc, Dc - 2, Cc, Dc + 2, "MET-FINA"); mc.reg(Bc.item, Cc, Dc); }
return;
}
if (!mc.ded.novo(Cc, Dc, Ec, Fc)) return;
oc.linha(Cc, Dc, Ec, Fc, "MET-SECUNDARIO");
mc.reg(Bc.item, (Cc + Ec) / 2, (Dc + Fc) / 2);
});
if (nc.multi) {
nc.nos.forEach(function (Bc) { var Cc = sc(Bc.p), Dc = tc(Bc.p); if (!mc.dedN.novo(Cc, Dc, Cc + 0.01, Dc + 0.01)) return; ga(oc, Cc, Dc, nc.linha, pc); });
nc.espigoes.forEach(function (Bc) { var Cc = sc(Bc.pos), Dc = tc(Bc.pos); if (!mc.dedE.novo(Cc, Dc, Cc + 0.02, Dc + 0.02)) return; oc.linha(Cc - 1.6, Dc, Cc + 1.6, Dc, "MET-PRINCIPAL"); mc.reg(Bc.item, Cc, Dc); });
}
nc.pranchas.forEach(function (Bc) {
var Cc = Bc.yTopo, Dc = Bc.yTopo - Bc.esp;
if (!qc) {
var Ec = mc.H(Bc.a[0]), Fc = mc.H(Bc.b[0]); if (Ec > Fc) { var Gc = Ec; Ec = Fc; Fc = Gc; }
if (!mc.ded.novo(Ec, mc.V(Cc), Fc, mc.V(Dc))) return;
var Hc = Math.max(Bc.esp * pc, 0.5); oc.ret(Ec, mc.V(Cc), Fc - Ec, Hc, "MET-SECUNDARIO"); if (Hc > 1.1 && Fc - Ec > 2) fa(nc, oc, [[Ec, mc.V(Cc)], [Fc, mc.V(Cc)], [Fc, mc.V(Cc) + Hc], [Ec, mc.V(Cc) + Hc]], 1.2);
mc.reg(Bc.item, (Ec + Fc) / 2, mc.V(Cc));
} else {
var Ic = [Bc.b[0] - Bc.a[0], Bc.b[2] - Bc.a[2]], Jc = n(Ic[0], Ic[1]) || 1, Kc = -Ic[1] / Jc, Lc = Ic[0] / Jc;
var Mc = Bc.a[2] - Lc * Bc.larg / 2, Nc = Bc.a[2] + Lc * Bc.larg / 2; if (Mc > Nc) { var Oc = Mc; Mc = Nc; Nc = Oc; }
var Pc = mc.H(Mc), Qc = mc.H(Nc);
if (!mc.ded.novo(Pc, mc.V(Cc), Qc, mc.V(Dc))) return;
var Rc = Math.max(Bc.esp * pc, 0.5); oc.ret(Pc, mc.V(Cc), Qc - Pc, Rc, "MET-SECUNDARIO"); if (Rc > 1.1 && Qc - Pc > 2) fa(nc, oc, [[Pc, mc.V(Cc)], [Qc, mc.V(Cc)], [Qc, mc.V(Cc) + Rc], [Pc, mc.V(Cc) + Rc]], 1.2);
mc.reg(Bc.item, (Pc + Qc) / 2, mc.V(Cc));
}
});
nc.rodapes.forEach(function (Bc) {
var Cc = Bc.yTopo, Dc = Bc.yTopo - Bc.alt;
if (!qc) {
var Ec = mc.H(Bc.a[0]), Fc = mc.H(Bc.b[0]); if (Ec > Fc) { var Gc = Ec; Ec = Fc; Fc = Gc; }
if (!mc.ded.novo(Ec, mc.V(Cc), Fc, mc.V(Dc)) || Fc - Ec < 0.5) return;
oc.ret(Ec, mc.V(Cc), Fc - Ec, Bc.alt * pc, "MET-SECUNDARIO"); fa(nc, oc, [[Ec, mc.V(Cc)], [Fc, mc.V(Cc)], [Fc, mc.V(Dc)], [Ec, mc.V(Dc)]], 1.4);
mc.reg(Bc.item, (Ec + Fc) / 2, (mc.V(Cc) + mc.V(Dc)) / 2);
} else {
var Hc = mc.H((Bc.a[2] + Bc.b[2]) / 2);
if (!mc.ded.novo(Hc, mc.V(Cc), Hc + 0.5, mc.V(Dc))) return;
var Ic = Math.abs(Bc.b[2] - Bc.a[2]) * pc;
if (Ic > 0.6) { oc.ret(Math.min(mc.H(Bc.a[2]), mc.H(Bc.b[2])), mc.V(Cc), Ic, Bc.alt * pc, "MET-SECUNDARIO"); }
else { oc.linha(Hc, mc.V(Cc), Hc, mc.V(Dc), "MET-PRINCIPAL"); }
mc.reg(Bc.item, Hc, (mc.V(Cc) + mc.V(Dc)) / 2);
}
});
nc.acessos.forEach(function (Bc) {
var Cc = Bc.larg * pc / 2, Dc = sc(Bc.a), Ec = sc(Bc.b), Fc = tc(Bc.a), Gc = tc(Bc.b), Hc = Math.max(2, Bc.nDegraus || Math.floor(Math.abs(Bc.b[1] - Bc.a[1]) / 0.275)), Ic, Jc;
if (!mc.ded.novo(Math.min(Dc, Ec) - Cc, Math.min(Fc, Gc), Math.max(Dc, Ec) + Cc, Math.max(Fc, Gc) + 0.01 * (Bc.lance || 0))) return;
var Kc = Bc.torre ? "MET-SECUNDARIO" : "MET-SECUNDARIO";
var Lc = Math.abs(Bc.b[0] - Bc.a[0]) > Math.abs(Bc.b[2] - Bc.a[2]);
if (qc ? !Lc : Lc) {
oc.linha(Dc, Fc, Ec, Gc, Kc);
var Mc = Ec - Dc, Nc = Gc - Fc, Oc = n(Mc, Nc) || 1, Pc = -Nc / Oc, Qc = Mc / Oc;
for (Ic = 1; Ic < Hc; Ic++) { Jc = Ic / Hc; oc.linha(Dc + Mc * Jc - Pc * 1.2, Fc + Nc * Jc - Qc * 1.2, Dc + Mc * Jc + Pc * 1.2, Fc + Nc * Jc + Qc * 1.2, "MET-FINA"); }
} else {
var Rc = (Dc + Ec) / 2;
oc.linha(Rc - Cc, Fc, Rc - Cc, Gc, Kc); oc.linha(Rc + Cc, Fc, Rc + Cc, Gc, Kc);
for (Ic = 1; Ic < Hc; Ic++) { Jc = Ic / Hc; oc.linha(Rc - Cc, Fc + (Gc - Fc) * Jc, Rc + Cc, Fc + (Gc - Fc) * Jc, "MET-FINA"); }
Dc = Rc; Ec = Rc;
}
mc.reg(Bc.item, (Dc + Ec) / 2 + (qc ? Cc : 0), (Fc + Gc) / 2);
});
nc.conexoes.forEach(function (Bc) {
var Cc = sc(Bc.pos), Dc = tc(Bc.pos);
var Ec = mc.dedC[Bc.tipo]; if (!Ec || !Ec.novo(Cc, Dc, Cc + 0.01, Dc + 0.01)) return;
if (Bc.tipo === "fixa") oc.ponto(Cc, Dc, 0.5);
else if (Bc.tipo === "giratoria") oc.circ(Cc, Dc, 0.9, "MET-FINA");
else if (Bc.tipo === "luva") oc.ret(Cc - 0.9, Dc - 1.5, 1.8, 3, "MET-PRINCIPAL");
mc.reg(Bc.item, Cc, Dc);
});
var Ac = oc.sg.length; oa(lc, mc); mc.cotaSg = oc.sg.slice(Ac);
ma(lc, mc, qc ? "ELEVAÇÃO LATERAL" : "ELEVAÇÃO FRONTAL");
}
function oa(lc, mc) {
var nc = mc.C, oc = lc.D, pc = mc.lat, qc = nc.par, rc = mc.s, sc = mc.V(0), tc = mc.x0, uc = mc.x0 + mc.e.bw;
if (!pc) {
var vc = mc.flip ? nc.xsPostes.slice().reverse() : nc.xsPostes;
if (vc.length > 1) {
var wc = vc.map(function (Qc) { return [mc.H(Qc), sc]; }), xc = [], yc;
for (yc = 0; yc + 1 < vc.length; yc++) xc.push(q(Math.abs(vc[yc + 1] - vc[yc])));
oc.cadeia(wc, -22, xc, { attrs: xc.map(function () { return ' data-cota="vao"'; }) });
oc.cota(mc.H(vc[0]), sc, mc.H(vc[vc.length - 1]), sc, -31, q(Math.abs(vc[vc.length - 1] - vc[0])), { attrs: [' data-cota="comprimento"'] });
}
} else {
var zc = [0].concat(nc.ysPostes.filter(function (Qc) { return Qc > 0.001; })); if (mc.flip) zc = zc.slice().reverse();
if (zc.length > 1) {
var Ac = zc.map(function (Qc) { return [mc.H(Qc), sc]; }), Bc = [];
for (var Cc = 0; Cc + 1 < zc.length; Cc++) Bc.push(q(Math.abs(zc[Cc + 1] - zc[Cc])));
oc.cadeia(Ac, -22, Bc, { attrs: Bc.map(function () { return ' data-cota="largura"'; }) });
oc.cota(mc.H(zc[0]), sc, mc.H(zc[zc.length - 1]), sc, -31, q(Math.abs(zc[zc.length - 1] - zc[0])), { attrs: [' data-cota="afastamento-largura"'] });
}
}
var Dc = nc.yPisos, Ec = [[tc, sc]].concat(Dc.map(function (Qc) { return [tc, mc.V(Qc)]; })), Fc = [], Gc;
for (Gc = 0; Gc < Dc.length; Gc++) Fc.push(q(Dc[Gc] - (Gc ? Dc[Gc - 1] : 0)));
oc.cadeia(Ec, 22, Fc, { attrs: Fc.map(function () { return ' data-cota="levante"'; }) });
if (!pc && nc.ysAnc.length > 1) {
var Hc = [0].concat(nc.ysAnc), Ic = Hc.map(function (Qc) { return [tc, mc.V(Qc)]; }), Jc = [];
for (Gc = 0; Gc + 1 < Hc.length; Gc++) Jc.push(q(Hc[Gc + 1] - Hc[Gc]));
oc.cadeia(Ic, 33, Jc, { attrs: Jc.map(function () { return ' data-cota="malha-v"'; }) });
}
var Kc = nc.yTopo, Lc = nc.gd.g, Mc = nc.gd.it, Nc = nc.gd.rd;
oc.cota(uc, mc.V(Kc), uc, mc.V(Kc + Nc), -20, q(Nc), { attrs: [' data-cota="rodape"'] });
oc.cota(uc, mc.V(Kc), uc, mc.V(Kc + Mc), -27, q(Mc), { attrs: [' data-cota="intermediario"'] });
oc.cota(uc, mc.V(Kc), uc, mc.V(Kc + Lc), -34, q(Lc), { attrs: [' data-cota="guarda-corpo"'] });
var Oc = uc + 39, Pc = [0].concat(nc.multi && i((nc.modelo.vertical || {}).y0, 0) > 0.01 ? [i(nc.modelo.vertical.y0, 0)] : []).concat(Dc).concat([Kc + Lc]);
Pc.forEach(function (Qc) { oc.linha(uc + 2, mc.V(Qc), Oc, mc.V(Qc), "MET-FINA"); oc.nivel(Oc, mc.V(Qc), r(Qc), 1); });
}
function pa(lc, mc) {
var nc = mc.C, oc = lc.D, pc = mc.s, qc = nc.box;
var rc = -1; nc.tubos.forEach(function (Ic) { if (!Ic.torre && isFinite(Ic.nivel) && Ic.nivel > rc) rc = Ic.nivel; });
function sc(Ic) { return mc.H(Ic[0]); } function tc(Ic) { return mc.V(Ic[2]); }
var uc = nc.face.map(function (Ic) { return [mc.H(Ic[0]), mc.V(Ic[1])]; });
oc.poli(uc, "MET-OCULTA", nc.faceFechada);
oc.texto(uc[0][0] - 1.6, uc[0][1], "FACE", lc.E.T.nota * 0.9, { al: "D", meio: true });
nc.pranchas.forEach(function (Ic) {
if (Ic.nivel !== rc || Ic.patamar) return;
var Jc = mc.H(Ic.a[0]), Kc = mc.V(Ic.a[2]), Lc = mc.H(Ic.b[0]), Mc = mc.V(Ic.b[2]), Nc = n(Lc - Jc, Mc - Kc); if (Nc < 0.5) return;
var Oc = (Lc - Jc) / Nc, Pc = (Mc - Kc) / Nc, Qc = ia((Jc + Lc) / 2, (Kc + Mc) / 2, Oc, Pc, Nc / 2, Ic.larg * pc / 2);
oc.poli(Qc, "MET-SECUNDARIO", true);
if (Ic.tipo === "alcapao") { oc.linha(Qc[0][0], Qc[0][1], Qc[2][0], Qc[2][1], "MET-FINA"); oc.linha(Qc[1][0], Qc[1][1], Qc[3][0], Qc[3][1], "MET-FINA"); }
else if (nc.multi) da(oc, Qc, 2.2);
else ba(oc, Qc, 1.6);
mc.reg(Ic.item, (Jc + Lc) / 2, (Kc + Mc) / 2);
});
nc.tubos.forEach(function (Ic) {
if (Ic.papel === "montante" || Ic.papel === "diagonal" || Ic.papel === "diagonalTransv") return;
if (Ic.nivel !== rc) return;
var Jc = sc(Ic.a), Kc = tc(Ic.a), Lc = sc(Ic.b), Mc = tc(Ic.b); if (n(Lc - Jc, Mc - Kc) < 0.4 || !mc.ded.novo(Jc, Kc, Lc, Mc)) return;
oc.linha(Jc, Kc, Lc, Mc, "MET-SECUNDARIO"); mc.reg(Ic.item, (Jc + Lc) / 2, (Kc + Mc) / 2);
});
nc.rodapes.forEach(function (Ic) {
if (Ic.nivel !== rc) return;
var Jc = mc.H(Ic.a[0]), Kc = mc.V(Ic.a[2]), Lc = mc.H(Ic.b[0]), Mc = mc.V(Ic.b[2]); if (n(Lc - Jc, Mc - Kc) < 0.4 || !mc.ded.novo(Jc, Kc, Lc, Mc)) return;
oc.linha(Jc, Kc, Lc, Mc, "MET-PRINCIPAL"); mc.reg(Ic.item, (Jc + Lc) / 2, (Kc + Mc) / 2);
});
nc.tubos.forEach(function (Ic) {
if (Ic.papel !== "montante") return;
var Jc = sc(Ic.a), Kc = tc(Ic.a); if (!mc.ded.novo(Jc, Kc, Jc + 0.01, Kc)) return;
var Lc = Math.max(0.0241 * pc, 0.55); oc.circ(Jc, Kc, Lc, "MET-PRINCIPAL"); oc.ponto(Jc, Kc, Lc * 0.8); mc.reg(Ic.item, Jc, Kc);
if (nc.multi) oc.circ(Jc, Kc, Math.max(0.062 * pc, Lc + 0.5), "MET-FINA");
});
if (nc.multi) nc.tubos.forEach(function (Ic) {
if (Ic.papel0 !== "ancoragem") return;
var Jc = sc(Ic.a), Kc = tc(Ic.a), Lc = sc(Ic.b), Mc = tc(Ic.b); if (n(Lc - Jc, Mc - Kc) < 0.4 || !mc.ded.novo(Jc, Kc, Lc, Mc)) return;
oc.linha(Jc, Kc, Lc, Mc, "MET-PRINCIPAL"); mc.reg(Ic.item, (Jc + Lc) / 2, (Kc + Mc) / 2);
oc.ret(Jc - 1.3, Kc - 1.3, 2.6, 2.6, "MET-FINA"); mc.reg(nc.itemAbrac, Jc, Kc);
});
nc.acessos.forEach(function (Ic) {
if (Ic.torre && Ic.nivel !== rc && Ic.nivel !== rc - 1) return;
var Jc = sc(Ic.a), Kc = tc(Ic.a), Lc = sc(Ic.b), Mc = tc(Ic.b), Nc = n(Lc - Jc, Mc - Kc), Oc = Ic.larg * pc / 2;
if (!mc.ded.novo(Jc, Kc, Lc + 0.05, Mc)) return;
if (Ic.tipo === "marinheiro" || Nc < 0.8) { oc.ret(Jc - Oc, Kc - 0.6, 2 * Oc, 1.2, "MET-SECUNDARIO"); mc.reg(Ic.item, Jc, Kc); return; }
var Pc = (Lc - Jc) / Nc, Qc = (Mc - Kc) / Nc, Rc = ia((Jc + Lc) / 2, (Kc + Mc) / 2, Pc, Qc, Nc / 2, Oc), Sc = Ic.nivel === rc;
oc.poli(Rc, Sc ? "MET-SECUNDARIO" : "MET-OCULTA", true);
if (Sc) { oc.linha(Jc, Kc, Lc, Mc, "MET-FINA"); oc.linha(Lc, Mc, Lc - Pc * 2.2 - Qc * 1.1, Mc - Qc * 2.2 + Pc * 1.1, "MET-FINA"); oc.linha(Lc, Mc, Lc - Pc * 2.2 + Qc * 1.1, Mc - Qc * 2.2 - Pc * 1.1, "MET-FINA"); mc.reg(Ic.item, (Jc + Lc) / 2, (Kc + Mc) / 2); }
});
nc.ancs.forEach(function (Ic) {
var Jc = mc.H(Ic.pos[0]), Kc = mc.V(Ic.pos[2]); if (!mc.ded.novo(Jc, Kc, Jc + 0.07, Kc)) return;
oc.circ(Jc, Kc, 1.3, "MET-FINA"); oc.linha(Jc - 2, Kc, Jc + 2, Kc, "MET-FINA"); oc.linha(Jc, Kc - 2, Jc, Kc + 2, "MET-FINA"); mc.reg(Ic.item, Jc, Kc); if (nc.multi) mc.reg(nc.itemChumb, Jc, Kc);
});
var vc = oc.sg.length, wc = nc.xsPostes, xc = mc.V(qc.z1), yc = mc.x0 + mc.e.bw, zc = mc.V(qc.z0);
if (wc.length > 1) {
var Ac = wc.map(function (Ic) { return [mc.H(Ic), xc]; }), Bc = [], Cc;
for (Cc = 0; Cc + 1 < wc.length; Cc++) Bc.push(q(wc[Cc + 1] - wc[Cc]));
oc.cadeia(Ac, -22, Bc, { attrs: Bc.map(function () { return ' data-cota="vao"'; }) });
oc.cota(mc.H(wc[0]), xc, mc.H(wc[wc.length - 1]), xc, -31, q(wc[wc.length - 1] - wc[0]), { attrs: [' data-cota="comprimento"'] });
}
if (nc.xsAnc.length > 1) {
var Dc = nc.xsAnc.map(function (Ic) { return [mc.H(Ic), zc]; }), Ec = [];
for (Cc = 0; Cc + 1 < nc.xsAnc.length; Cc++) Ec.push(q(nc.xsAnc[Cc + 1] - nc.xsAnc[Cc]));
oc.cadeia(Dc, 17, Ec, { attrs: Ec.map(function () { return ' data-cota="malha-h"'; }) });
}
var Fc = [0].concat(nc.ysPostes.filter(function (Ic) { return Ic > 0.001; }));
if (Fc.length > 1) {
var Gc = Fc.map(function (Ic) { return [yc, mc.V(Ic)]; }), Hc = [];
for (Cc = 0; Cc + 1 < Fc.length; Cc++) Hc.push(q(Fc[Cc + 1] - Fc[Cc]));
oc.cadeia(Gc, 20, Hc, { attrs: Hc.map(function () { return ' data-cota="largura"'; }) });
oc.cota(yc, mc.V(Fc[0]), yc, mc.V(Fc[Fc.length - 1]), 29, q(Fc[Fc.length - 1] - Fc[0]), { attrs: [' data-cota="afastamento-largura"'] });
}
mc.cotaSg = oc.sg.slice(vc);
ma(lc, mc, "PLANTA BAIXA - PISO " + r(nc.yTopo));
}
function qa(lc, mc, nc, oc) {
function pc(uc, vc, wc) { return (vc[0] - uc[0]) * (wc[1] - uc[1]) - (vc[1] - uc[1]) * (wc[0] - uc[0]); }
var qc = pc(lc, mc, nc), rc = pc(lc, mc, oc), sc = pc(nc, oc, lc), tc = pc(nc, oc, mc);
return qc * rc < -1e-9 && sc * tc < -1e-9;
}
function ra(lc, mc, nc) {
var oc = nc[0] - mc[0], pc = nc[1] - mc[1], qc = oc * oc + pc * pc, rc = qc > 0 ? Math.max(0, Math.min(1, ((lc[0] - mc[0]) * oc + (lc[1] - mc[1]) * pc) / qc)) : 0;
return n(lc[0] - (mc[0] + oc * rc), lc[1] - (mc[1] + pc * rc));
}
var sa = ["esq", "dir", "topo", "base"];
function ta(lc) {
var mc = lc.D, nc = c(), oc = lc.lista.map(function (zc) { return zc.item; }), pc = {}, qc = [], rc = mc.raioBalao("88"), sc = 45, tc = [], uc = [], vc = sc;
var wc = nc.Desenho.prototype;
function xc(zc) {
var Ac = [];
lc.vistas.forEach(function (Bc) {
var Cc = [Bc.x0, Bc.y0, Bc.x0 + Bc.e.bw, Bc.y0 + Bc.e.bh];
j(Bc.anc[zc]).forEach(function (Dc) {
var Ec = { esq: Dc[0] - Cc[0], dir: Cc[2] - Dc[0], topo: Dc[1] - Cc[1], base: Cc[3] - Dc[1] };
sa.forEach(function (Fc) { if (Ec[Fc] >= -0.5 && Ec[Fc] <= (Bc.tipo === "iso" ? 420 : sc) - rc) Ac.push({ v: Bc, p: Dc, lado: Fc, len: Math.max(0, Ec[Fc]) }); });
});
});
Ac.sort(function (Bc, Cc) { return Bc.len - Cc.len; });
return Ac.slice(0, 60);
}
function yc(zc, Ac) {
var Bc = Ac.v, Cc = Ac.p, Dc = [Bc.x0, Bc.y0, Bc.x0 + Bc.e.bw, Bc.y0 + Bc.e.bh], Ec = Ac.lado === "esq" || Ac.lado === "dir";
var Fc = Ac.lado === "esq" ? Dc[0] - 6 : (Ac.lado === "dir" ? Dc[2] + 6 : (Ac.lado === "topo" ? Dc[1] - 6 : Dc[3] + 6)), Gc = Ec ? Cc[1] : Cc[0];
var Hc = Bc.tipo === "iso" ? 420 : 70, Ic = { sg: [], tb: [] }, Jc;
for (Jc = 0; Jc < mc.sg.length; Jc++) { var Kc = mc.sg[Jc]; if (Math.max(Kc[0], Kc[2]) >= Cc[0] - Hc && Math.min(Kc[0], Kc[2]) <= Cc[0] + Hc && Math.max(Kc[1], Kc[3]) >= Cc[1] - Hc && Math.min(Kc[1], Kc[3]) <= Cc[1] + Hc) Ic.sg.push(Kc); }
for (Jc = 0; Jc < mc.tb.length; Jc++) { var Lc = mc.tb[Jc]; if (Lc[2] >= Cc[0] - Hc && Lc[0] <= Cc[0] + Hc && Lc[3] >= Cc[1] - Hc && Lc[1] <= Cc[1] + Hc) Ic.tb.push(Lc); }
var Mc = j(Bc.cotaSg);
for (var Nc = 0; Nc <= 60; Nc += 1.5) for (var Oc = (Nc ? -1 : 1); Oc <= 1; Oc += 2) {
var Pc = Gc + Nc * Oc, Qc = Ec ? Fc : Pc, Rc = Ec ? Pc : Fc;
if (Qc - rc < Bc.rect[0] + 0.5 || Qc + rc > Bc.rect[2] - 0.5 || Rc - rc < Bc.rect[1] + 12 || Rc + rc > Bc.rect[3] - 0.5) continue;
var Sc = Cc[0] - Qc, Tc = Cc[1] - Rc, Uc = n(Sc, Tc); if (Uc < rc + 0.3) continue;
var Vc = [Qc + Sc / Uc * rc, Rc + Tc / Uc * rc];
if (n(Cc[0] - Vc[0], Cc[1] - Vc[1]) > (Bc.tipo === "iso" ? 420 : sc)) continue;
if (!wc.livre.call(Ic, [Qc - rc, Rc - rc, Qc + rc, Rc + rc], 0.5)) continue;
if (wc.cortaTexto.call(Ic, Vc[0], Vc[1], Cc[0], Cc[1])) continue;
var Wc = false, Xc;
for (Xc = 0; Xc < uc.length && !Wc; Xc++) if (qa(Vc, Cc, uc[Xc][0], uc[Xc][1])) Wc = true;
for (Xc = 0; Xc < Mc.length && !Wc; Xc++) if (qa(Vc, Cc, [Mc[Xc][0], Mc[Xc][1]], [Mc[Xc][2], Mc[Xc][3]])) Wc = true;
for (Xc = 0; Xc < tc.length && !Wc; Xc++) if (ra(tc[Xc], Vc, Cc) < rc + 0.8) Wc = true;
if (Wc) continue;
mc.balao(Qc, Rc, String(zc), ' data-item="' + zc + '"');
mc.linha(Vc[0], Vc[1], Cc[0], Cc[1], "MET-FINA", ' data-chamada="' + zc + '"'); mc.ponto(Cc[0], Cc[1], 0.45);
uc.push([Vc, Cc]); tc.push([Qc, Rc]);
return true;
}
return false;
}
[45, 85, 420].forEach(function (zc) {
sc = zc;
oc.forEach(function (Ac) {
if (pc[Ac]) return;
var Bc = xc(Ac);
for (var Cc = 0; Cc < Bc.length; Cc++) if (yc(Ac, Bc[Cc])) { pc[Ac] = Bc[Cc].v.nome; return; }
});
});
oc.forEach(function (zc) { if (!pc[zc]) qc.push(zc); });
lc.baloes = pc; lc.semBalao = qc;
}
var ua = 0.02415;
function va(lc, mc) {
var nc = [], oc = [], pc = new wa();
function qc(sc, tc, uc, vc, wc, xc) { if (pc.novo(sc, tc)) nc.push({ a3: sc, b3: tc, cam: uc, r: vc || 0, dono: wc, attr: xc || "" }); }
lc.tubos.forEach(function (sc) { qc(sc.a, sc.b, "MET-SECUNDARIO", ua, "T" + sc.id); oc.push({ tipo: "tubo", a: sc.a, b: sc.b, r: ua, dono: "T" + sc.id }); });
function rc(sc, tc, uc, vc, wc, xc, yc) {
var zc = _(sc, tc, uc, vc, wc, mc);
zc.forEach(function (Ac) { for (var Bc = 0; Bc < 4; Bc++) qc(Ac[Bc], Ac[(Bc + 1) % 4], "MET-SECUNDARIO", 0, xc); oc.push({ tipo: "face", q: Ac, dono: xc }); });
return zc;
}
lc.pranchas.forEach(function (sc) {
var tc = sc.b[0] - sc.a[0], uc = sc.b[2] - sc.a[2], vc = n(tc, uc); if (vc < 1e-6) return;
var wc = [tc / vc, uc / vc], xc = [(sc.a[0] + sc.b[0]) / 2, (sc.a[1] + sc.b[1]) / 2, (sc.a[2] + sc.b[2]) / 2], yc = "P" + sc.id;
rc(xc, wc, vc / 2, sc.larg / 2, sc.esp / 2, yc);
if (sc.tipo === "alcapao") return;
nc.push({ hach: true, c: xc, d: wc, hl: vc / 2, hw: sc.larg / 2, yTop: sc.yTopo, dono: yc, cruz: !!lc.multi });
});
lc.rodapes.forEach(function (sc) {
var tc = sc.b[0] - sc.a[0], uc = sc.b[2] - sc.a[2], vc = n(tc, uc); if (vc < 1e-6) return;
var wc = [tc / vc, uc / vc], xc = [(sc.a[0] + sc.b[0]) / 2, (sc.a[1] + sc.b[1]) / 2, (sc.a[2] + sc.b[2]) / 2];
rc(xc, wc, vc / 2, sc.esp / 2, sc.alt / 2, "R" + sc.id);
});
lc.calcos.forEach(function (sc) { var tc = n(sc.u[0], sc.u[1]) > 0 ? [sc.u[0] / n(sc.u[0], sc.u[1]), sc.u[1] / n(sc.u[0], sc.u[1])] : [1, 0]; rc([sc.pos[0], sc.esp / 2, sc.pos[2]], tc, sc.L / 2, sc.larg / 2, sc.esp / 2, "C" + sc.id); });
lc.bases.forEach(function (sc) { rc([sc.pos[0], sc.y0 + 0.004, sc.pos[2]], [1, 0], 0.06, 0.06, 0.004, "B" + sc.id); });
lc.acessos.forEach(function (sc) {
var tc = sc.larg / 2, uc = 1, vc = 0;
if (sc.u && n(sc.u[0], sc.u[1]) > 0) { uc = sc.u[0] / n(sc.u[0], sc.u[1]); vc = sc.u[1] / n(sc.u[0], sc.u[1]); }
var wc = [sc.a[0] - uc * tc, sc.a[1], sc.a[2] - vc * tc], xc = [sc.a[0] + uc * tc, sc.a[1], sc.a[2] + vc * tc], yc = [sc.b[0] - uc * tc, sc.b[1], sc.b[2] - vc * tc], zc = [sc.b[0] + uc * tc, sc.b[1], sc.b[2] + vc * tc];
var Ac = "E" + sc.id; qc(wc, yc, "MET-SECUNDARIO", 0.016, Ac); qc(xc, zc, "MET-SECUNDARIO", 0.016, Ac);
var Bc = Math.max(2, Math.floor(Math.abs(sc.b[1] - sc.a[1]) / 0.275));
for (var Cc = 1; Cc < Bc; Cc++) { var Dc = Cc / Bc; qc([wc[0] + (yc[0] - wc[0]) * Dc, wc[1] + (yc[1] - wc[1]) * Dc, wc[2] + (yc[2] - wc[2]) * Dc], [xc[0] + (zc[0] - xc[0]) * Dc, xc[1] + (zc[1] - xc[1]) * Dc, xc[2] + (zc[2] - xc[2]) * Dc], "MET-FINA", 0, Ac); }
});
return { segs: nc, occ3: oc };
}
function wa() { this.k = {}; }
wa.prototype.novo = function (lc, mc) {
function nc(rc) { return Math.round(rc[0] * 1000) + "," + Math.round(rc[1] * 1000) + "," + Math.round(rc[2] * 1000); }
var oc = nc(lc), pc = nc(mc), qc = oc < pc ? oc + "|" + pc : pc + "|" + oc;
if (this.k[qc]) return false; this.k[qc] = 1; return true;
};
function xa(lc, mc, nc, oc, pc, qc, rc) {
rc = rc || {};
var sc = lc.C, tc = lc.D, uc = Math.atan(1 / Math.SQRT2), vc = U(uc, false), wc = va(sc, vc);
var xc = 1e9, yc = -1e9, zc = 1e9, Ac = -1e9;
function Bc(Qc) { var Rc = vc(Qc); xc = Math.min(xc, Rc[0]); yc = Math.max(yc, Rc[0]); zc = Math.min(zc, Rc[1]); Ac = Math.max(Ac, Rc[1]); }
wc.segs.forEach(function (Qc) { if (Qc.hach) return; Bc(Qc.a3); Bc(Qc.b3); });
if (!isFinite(xc)) return { escala: 0 };
var Cc = c().tituloVista(tc, mc + 2, nc, qc || "ISOMÉTRICO", rc.escalaTxt || "SEM ESCALA"), Dc = rc.pad || 6;
var Ec = oc - 2 * Dc, Fc = pc - Cc - 2 * Dc, Gc = Math.min(Ec / Math.max(1e-6, yc - xc), Fc / Math.max(1e-6, Ac - zc));
var Hc = mc + Dc + (Ec - (yc - xc) * Gc) / 2 - xc * Gc, Ic = nc + Cc + Dc + (Fc - (Ac - zc) * Gc) / 2 + Ac * Gc;
var Jc = [];
wc.segs.forEach(function (Qc) {
if (!Qc.hach) { Jc.push({ a: vc(Qc.a3), b: vc(Qc.b3), r: Qc.r, dono: Qc.dono, cam: Qc.cam, attr: "" }); return; }
var Rc = Math.max(2.0, 1.0) / Gc, Sc = Math.max(1, Math.floor(2 * Qc.hl / Rc)), Tc = -Qc.d[1], Uc = Qc.d[0];
for (var Vc = 1; Vc < Sc; Vc++) {
var Wc = -Qc.hl + 2 * Qc.hl * Vc / Sc, Xc = Qc.c[0] + Qc.d[0] * Wc, Yc = Qc.c[2] + Qc.d[1] * Wc;
Jc.push({ a: vc([Xc - Tc * Qc.hw, Qc.yTop, Yc - Uc * Qc.hw]), b: vc([Xc + Tc * Qc.hw, Qc.yTop, Yc + Uc * Qc.hw]), r: 0, dono: Qc.dono, cam: "MET-HACHURA", attr: "" });
}
if (Qc.cruz) {
var Zc = 3;
for (var _c = 1; _c < Zc; _c++) {
var $c = -Qc.hw + 2 * Qc.hw * _c / Zc;
Jc.push({ a: vc([Qc.c[0] - Qc.d[0] * Qc.hl + Tc * $c, Qc.yTop, Qc.c[2] - Qc.d[1] * Qc.hl + Uc * $c]), b: vc([Qc.c[0] + Qc.d[0] * Qc.hl + Tc * $c, Qc.yTop, Qc.c[2] + Qc.d[1] * Qc.hl + Uc * $c]), r: 0, dono: Qc.dono, cam: "MET-HACHURA", attr: "" });
}
}
});
var Kc = 1.0, Lc = [];
wc.occ3.forEach(function (Qc) {
if (Qc.tipo === "tubo") Lc.push(W(vc(Qc.a), vc(Qc.b), Qc.r, Gc, Kc, Qc.dono));
else { var Rc = X(Qc.q.map(vc), Gc, Kc, Qc.dono); if (Rc) Lc.push(Rc); }
});
var Mc = V(Jc, Lc, Gc, Kc);
var Nc = null;
if (rc.vista) { Nc = { nome: "iso", tipo: "iso", x0: mc, y0: nc + Cc, e: { bw: oc, bh: pc - Cc }, rect: [mc, nc, mc + oc, nc + pc], anc: {}, cotaSg: [], s: 1, x: mc, y: nc }; }
var Oc = {};
sc.tubos.forEach(function (Qc) { Oc["T" + Qc.id] = Qc.item; }); sc.pranchas.forEach(function (Qc) { Oc["P" + Qc.id] = Qc.item; }); sc.rodapes.forEach(function (Qc) { Oc["R" + Qc.id] = Qc.item; });
sc.calcos.forEach(function (Qc) { Oc["C" + Qc.id] = Qc.item; }); sc.bases.forEach(function (Qc) { Oc["B" + Qc.id] = Qc.item; }); sc.acessos.forEach(function (Qc) { Oc["E" + Qc.id] = Qc.item; });
var Pc = [1e9, 1e9, -1e9, -1e9];
Mc.forEach(function (Qc) {
tc.linha(Hc + Qc.x1, Ic + Qc.y1, Hc + Qc.x2, Ic + Qc.y2, Qc.cam);
Pc[0] = Math.min(Pc[0], Hc + Qc.x1, Hc + Qc.x2); Pc[1] = Math.min(Pc[1], Ic + Qc.y1, Ic + Qc.y2); Pc[2] = Math.max(Pc[2], Hc + Qc.x1, Hc + Qc.x2); Pc[3] = Math.max(Pc[3], Ic + Qc.y1, Ic + Qc.y2);
if (Nc && Qc.dono && Oc[Qc.dono] != null && n(Qc.x2 - Qc.x1, Qc.y2 - Qc.y1) > 3) { var Rc = Oc[Qc.dono], Sc = Nc.anc[Rc] = Nc.anc[Rc] || []; if (Sc.length < 6) Sc.push([Hc + (Qc.x1 + Qc.x2) / 2, Ic + (Qc.y1 + Qc.y2) / 2]); }
});
if (Nc && isFinite(Pc[0])) { Nc.x0 = Pc[0]; Nc.y0 = Pc[1]; Nc.e = { bw: Pc[2] - Pc[0], bh: Pc[3] - Pc[1] }; }
if (Nc && lc.vistas) lc.vistas.push(Nc);
return { escala: Gc, folga: Kc, ocupacao: ((yc - xc) * Gc * (Ac - zc) * Gc) / Math.max(1, oc * pc), segmentos: Mc.length, total: Jc.length, retangulo: [mc, nc, mc + oc, nc + pc] };
}
function ya(lc, mc, nc, oc, pc, qc, rc) {
this.ctx = lc; this.D = lc.D; this.T = lc.E.T; this.x = mc; this.y = nc; this.w = oc; this.h = pc; this.k = qc;
rc = rc || [[-100, 100], [-100, 100]];
this.ox = mc + oc / 2 - (rc[0][0] + rc[0][1]) / 2 * qc; this.oy = nc + (pc - 14) / 2 + (rc[1][0] + rc[1][1]) / 2 * qc;
}
ya.prototype.X = function (lc) { return this.ox + lc * this.k; };
ya.prototype.Y = function (lc) { return this.oy - lc * this.k; };
ya.prototype.linha = function (lc, mc, nc, oc, pc) { this.D.linha(this.X(lc), this.Y(mc), this.X(nc), this.Y(oc), pc || "MET-SECUNDARIO"); };
ya.prototype.ret = function (lc, mc, nc, oc, pc) { var qc = this.X(Math.min(lc, nc)), rc = this.X(Math.max(lc, nc)), sc = this.Y(Math.max(mc, oc)), tc = this.Y(Math.min(mc, oc)); this.D.ret(qc, sc, rc - qc, tc - sc, pc || "MET-SECUNDARIO"); return [[qc, sc], [rc, sc], [rc, tc], [qc, tc]]; };
ya.prototype.hach = function (lc, mc) { ba(this.D, lc, mc || 1.6); };
ya.prototype.tuboV = function (lc, mc, nc, oc, pc) { this.linha(lc - oc / 2, mc, lc - oc / 2, nc, pc); this.linha(lc + oc / 2, mc, lc + oc / 2, nc, pc); };
ya.prototype.tuboH = function (lc, mc, nc, oc, pc) { this.linha(lc, nc - oc / 2, mc, nc - oc / 2, pc); this.linha(lc, nc + oc / 2, mc, nc + oc / 2, pc); };
ya.prototype.secao = function (lc, mc, nc, oc) { this.D.circ(this.X(lc), this.Y(mc), nc / 2 * this.k, "MET-PRINCIPAL"); this.D.circ(this.X(lc), this.Y(mc), (nc / 2 - oc) * this.k, "MET-SECUNDARIO"); };
ya.prototype.cotaH = function (lc, mc, nc, oc, pc) { this.D.cota(this.X(lc), this.Y(nc), this.X(mc), this.Y(nc), oc, pc, {}); };
ya.prototype.cotaV = function (lc, mc, nc, oc, pc) { this.D.cota(this.X(lc), this.Y(mc), this.X(lc), this.Y(nc), oc, pc, {}); };
ya.prototype.marca = function (lc, mc, nc, oc, pc) { this.D.chamada(this.X(lc), this.Y(mc), this.X(nc), this.Y(oc), pc, { alternativas: [[this.X(nc), this.Y(oc) - 8], [this.X(nc), this.Y(oc) + 8]] }); };
ya.prototype.nota = function (lc) { this.D.textos(this.x + 3, this.y + this.h - 9.5, lc, this.T.nota * 0.9, { wmax: this.w - 6 }); };
function za(lc, mc, nc) { return i(lc[mc], nc); }
var Aa = 48.3;
function Ba(lc) {
var mc = s("ra-andaime-tubo", "diametroExterno", 48.3), nc = s("ra-andaime-tubo", "parede", 3), oc = s("ra-andaime-abracadeira-fixa", "distanciaEixosTubos", 54), pc = s("ra-andaime-abracadeira-fixa", "larguraCalhaAoLongoDoTubo_forjada", 37);
var qc = s("ra-andaime-abracadeira-fixa", "espessuraChapaCorpo", 5), rc = s("ra-andaime-abracadeira-fixa", "porcaChave", 22), sc = s("ra-andaime-abracadeira-fixa", "porcaAltura", 11);
var tc = 0, uc = pc + 6, vc = mc / 2;
lc.linha(-vc, -110, -vc, tc - vc, "MET-SECUNDARIO"); lc.linha(vc, -110, vc, tc - vc, "MET-SECUNDARIO");
lc.linha(-vc, tc + vc, -vc, 130, "MET-SECUNDARIO"); lc.linha(vc, tc + vc, vc, 130, "MET-SECUNDARIO");
lc.tuboH(-105, 105, tc, mc, "MET-SECUNDARIO");
lc.secao(oc + vc - 2, uc, mc, nc);
[tc, uc].forEach(function (wc) {
lc.ret(-vc - qc, wc - pc / 2, vc + qc, wc + pc / 2, "MET-PRINCIPAL");
lc.ret(-vc - qc - sc, wc - rc / 2, -vc - qc, wc + rc / 2, "MET-SECUNDARIO"); lc.ret(vc + qc, wc - rc / 2, vc + qc + sc, wc + rc / 2, "MET-SECUNDARIO");
});
lc.cotaH(0, oc, tc - mc / 2 - 14, -9, String(Math.round(oc)));
lc.cotaV(-vc - qc - sc - 4, tc - pc / 2, tc + pc / 2, 8, String(Math.round(pc)));
lc.cotaV(115, tc - vc, tc + vc, -9, "Ø" + p(mc, 1).replace(".", ","));
lc.marca(0, 62, 62, 105, ["PT - PONTALETE"]); lc.marca(-70, tc + vc, -92, 62, ["LG - LONGITUDINAL"]); lc.marca(oc + vc - 2, uc + vc, oc + 56, 62, ["TR - TRANSVERSAL"]); lc.marca(-vc - qc, uc, -78, 28, ["AF - ABRAÇ. FIXA"]);
lc.nota(["Duas abraçadeiras fixas por nó (uma por tubo); parafuso M14 em U, porca sextavada chave 22.", "Torque máx. 50 N.m (catálogo)."]);
}
function Ca(lc) {
var mc = s("ra-andaime-tubo", "diametroExterno", 48.3), nc = s("ra-andaime-luva", "comprimentoTotal", 148), oc = s("ra-andaime-luva", "distanciaEntreParafusos", 75), pc = s("ra-andaime-luva", "espessuraChapa", 5), qc = mc / 2;
lc.linha(-qc, -115, -qc, 115, "MET-SECUNDARIO"); lc.linha(qc, -115, qc, 115, "MET-SECUNDARIO");
lc.linha(-qc, -2, qc, -2, "MET-FINA"); lc.linha(-qc, 2, qc, 2, "MET-FINA");
lc.ret(-qc - pc, -nc / 2, qc + pc, nc / 2, "MET-PRINCIPAL");
[-oc / 2, oc / 2].forEach(function (rc) { lc.ret(qc + pc, rc - 8, qc + pc + 9, rc + 8, "MET-SECUNDARIO"); lc.linha(-qc - pc, rc, qc + pc, rc, "MET-FINA"); });
lc.cotaV(-qc - pc - 12, -nc / 2, nc / 2, 8, String(Math.round(nc)));
lc.cotaV(qc + pc + 22, -oc / 2, oc / 2, -9, String(Math.round(oc)));
lc.cotaH(-qc, qc, -nc / 2 - 12, -9, "Ø" + p(mc, 1).replace(".", ","));
lc.marca(qc + pc, 40, 70, 80, ["LV - LUVA"]); lc.marca(qc, 95, 60, 105, ["PT - PONTALETE"]);
lc.nota(["Emendas desencontradas em ≥ 500 entre pontaletes vizinhos; luva em tubo tracionado não recomendada (secundária)."]);
}
function Da(lc) {
var mc = lc.ctx.C.M, nc = lc.ctx.C.par;
var oc = s("ra-andaime-base-regulavel", "placaLargura", 120), pc = s("ra-andaime-base-regulavel", "placaEspessura", 8), qc = s("ra-andaime-base-regulavel", "hasteDiametroRosca", 38.1);
var rc = s("ra-andaime-base-regulavel", "porcaBorboletaEnvergadura", 140), sc = s("ra-andaime-base-regulavel", "porcaBorboletaAltura", 32), tc = s("ra-andaime-calco", "comprimento", 500), uc = s("ra-andaime-calco", "espessura", 38);
var vc = s("ra-andaime-tubo", "diametroExterno", 48.3), wc = Math.round(i(mc.hBase, 0.2) * 1000), xc = Math.round(i(nc.roscaBase, i(mc.roscaBase, 0.1)) * 1000), yc = uc + pc, zc = yc + xc;
var Ac = tc / 2 + 22;
lc.linha(-Ac, 0, Ac, 0, "MET-PRINCIPAL");
var Bc = lc.ret(-tc / 2, 0, tc / 2, uc, "MET-SECUNDARIO"); lc.hach(Bc, 1.2);
lc.ret(-oc / 2, uc, oc / 2, yc, "MET-PRINCIPAL");
lc.tuboV(0, yc, yc + wc - pc, qc, "MET-SECUNDARIO");
for (var Cc = yc + 6; Cc < zc; Cc += 8) lc.linha(-qc / 2, Cc, qc / 2, Cc + 3, "MET-FINA");
lc.ret(-rc / 2, zc, rc / 2, zc + sc, "MET-PRINCIPAL");
lc.tuboV(0, yc + wc, yc + wc + 130, vc, "MET-SECUNDARIO");
lc.cotaH(-tc / 2, tc / 2, -12, -9, String(Math.round(tc)));
lc.cotaH(-oc / 2, oc / 2, yc + 2, 0, "");
lc.cotaV(-Ac + 4, 0, uc, 8, String(Math.round(uc)));
lc.cotaV(-rc / 2 - 14, yc, zc, 8, String(xc));
lc.cotaH(-rc / 2, rc / 2, zc + sc + 6, 9, String(Math.round(rc)));
lc.marca(tc / 2 - 8, uc / 2, Ac - 6, 40, ["CL - CALÇO"]); lc.marca(oc / 2, yc - 3, 108, 74, ["BS - BASE"]); lc.marca(vc / 2, yc + wc + 80, 80, yc + wc + 118, ["PT - PONTALETE"]);
lc.nota(["Rosca exposta de projeto: " + p(xc / 1000, 2) + " m; nunca além do limite do fabricante. Calço sem compensado; placa " + Math.round(oc) + " x " + Math.round(oc) + " x " + Math.round(pc) + "."]);
}
function Ea(lc) {
var mc = lc.ctx.C, nc = Math.round(i(mc.par.afastamento, 0.2) * 1000), oc = s("ra-andaime-tubo", "diametroExterno", 48.3), pc = oc / 2;
var qc = s("ra-andaime-olhal", "olhalDiametroExterno", 39), rc = s("ra-andaime-olhal", "olhalDiametroInterno", 23), sc = s("ra-andaime-olhal", "buchaDiametro", 12.7), tc = s("ra-andaime-abracadeira-fixa", "larguraCalhaAoLongoDoTubo_forjada", 37);
var uc = 520, vc = -60;
var wc = lc.ret(vc - 70, -90, 0, 90, "MET-SECUNDARIO"); lc.hach(wc, 2);
lc.linha(vc + 20 - 40, 0, 0, 0, "MET-FINA");
lc.ret(vc - 40, -sc / 2, 0, sc / 2, "MET-SECUNDARIO");
lc.ret(0, -qc / 2, qc, qc / 2, "MET-PRINCIPAL"); lc.ret(4, -rc / 2, qc - 6, rc / 2, "MET-FINA");
lc.tuboH(qc + 4, uc, 0, oc, "MET-SECUNDARIO");
lc.secao(nc, 0, oc, 3);
[nc - 52, nc + 52].forEach(function (xc) { lc.ret(xc - tc / 2, -pc - 5, xc + tc / 2, pc + 5, "MET-PRINCIPAL"); });
lc.cotaH(0, nc, -pc - 22, -9, String(nc));
lc.cotaH(0, uc, -pc - 38, -9, String(Math.round(uc)));
lc.cotaV(qc + 26, -qc / 2, qc / 2, -9, String(Math.round(qc)));
lc.marca(qc / 2, -qc / 2, 60, -78, ["OLHAL PARABOLT M12"]); lc.marca(nc, pc + 5, nc + 30, 70, ["PT - PONTALETE"]); lc.marca(nc - 52, pc + 5, nc - 150, 92, ["AF - 2 ABRAÇ. FIXAS"]); lc.marca(300, pc, 360, 70, ["AN - TUBO DE AMARRAÇÃO"]);
lc.nota(["Ancoragem em tubo + 2 abraçadeiras fixas; olhal fixado na estrutura existente (resistência e ensaio de arrancamento: RT)."]);
}
function Fa(lc) {
var mc = lc.ctx.C, nc = Math.round(i(mc.par.guarda, 1.2) * 1000), oc = Math.round(i(mc.par.intermediaria, 0.7) * 1000), pc = Math.round(i(mc.par.rodape, 0.2) * 1000), qc = Math.round(i(mc.par.rodapeEsp, 0.025) * 1000);
var rc = s("ra-andaime-tubo", "diametroExterno", 48.3), sc = s("ra-andaime-tubo", "parede", 3), tc = rc / 2, uc = s("ra-andaime-pranchao", "espessura", 38), vc = 300;
var wc = lc.ret(-vc / 2 - 40, -uc, vc / 2 - 40, 0, "MET-SECUNDARIO"); lc.hach(wc, 1.4);
lc.secao(-vc / 2 - 40 + 10, -uc - tc, rc, sc);
lc.tuboV(vc / 2 - 40 + tc + 4, -uc - 4, nc + 60, rc, "MET-SECUNDARIO");
var xc = vc / 2 - 40 + tc + 4;
lc.secao(xc - 70, nc, rc, sc); lc.secao(xc - 70, oc, rc, sc);
var yc = lc.ret(vc / 2 - 40 + 2, 0, vc / 2 - 40 + 2 + qc, pc, "MET-SECUNDARIO"); lc.hach(yc, 1.1);
lc.ret(vc / 2 - 40 - 6, pc / 2 - 18, vc / 2 - 40 + 2 + qc + 4, pc / 2 + 18, "MET-PRINCIPAL");
lc.cotaV(-vc / 2 - 70, 0, pc, 8, String(pc)); lc.cotaV(-vc / 2 - 84, 0, oc, 8, String(oc)); lc.cotaV(-vc / 2 - 98, 0, nc, 8, String(nc));
lc.marca(xc - 70, nc + tc, xc + 40, nc + 70, ["LG - TRAVESSÃO"]); lc.marca(xc - 70, oc + tc, xc + 40, oc + 90, ["LG - INTERMEDIÁRIO"]); lc.marca(vc / 2 - 40 + 2 + qc, pc * 0.8, xc + 60, 130, ["RD - RODAPÉ"]); lc.marca(vc / 2 - 40, pc / 2, xc + 60, 30, ["AR - ABRAÇ. RODAPÉ"]);
lc.marca(-vc / 2 - 40 + 60, 0, -vc / 2 - 40 + 60, 75, ["PR - PRANCHÃO"]);
lc.nota(["Medidas a partir do piso de trabalho. Rodapé ≥ 150 (NR-18 18.9.4.2); guarda-corpo resiste a 350 N pontual (NBR 6494 3.2.1)."]);
}
function Ga(lc) {
var mc = lc.ctx.C, nc = Math.round(i(mc.M.balancoPranchaoMax, 0.15) * 1000), oc = s("ra-andaime-tubo", "diametroExterno", 48.3), pc = s("ra-andaime-pranchao", "largura", 300);
var qc = 380, rc = 0;
[0, 1].forEach(function (sc) {
var tc = -pc + sc * pc;
var uc = lc.ret(-qc, tc, rc - 3, tc + pc, "MET-SECUNDARIO"), vc = lc.ret(rc + 3, tc, qc, tc + pc, "MET-SECUNDARIO");
lc.hach(uc, 1.6); lc.hach(vc, 1.6);
});
lc.tuboV(-oc / 2 - 1, -pc - 30, pc + 30, oc, "MET-OCULTA"); lc.tuboV(oc / 2 + 1, -pc - 30, pc + 30, oc, "MET-OCULTA");
lc.tuboH(-qc - 24, qc + 24, -pc - 30, oc, "MET-SECUNDARIO"); lc.tuboH(-qc - 24, qc + 24, pc + 30, oc, "MET-SECUNDARIO");
lc.tuboV(qc - nc, -pc - 30, pc + 30, oc, "MET-OCULTA");
lc.cotaH(qc - nc, qc, pc + 30 + oc / 2 + 14, -9, String(nc));
lc.cotaV(-qc - 40, -pc, pc, 8, String(Math.round(2 * pc)));
lc.cotaH(-oc - 2, oc + 2, -pc - 30 - oc / 2 - 12, -9, String(Math.round(2 * oc + 4)));
lc.marca(qc / 2, pc / 2, qc / 2 + 40, 20, ["PR - PRANCHÃO"]); lc.marca(oc / 2 + 1, -pc - 20, 120, -pc - 80, ["TR - TRANSVERSAL DUPLA"]); lc.marca(qc - nc, pc + 30, qc - 330, pc + 110, ["TR - ÚLTIMA"]);
lc.nota(["Emenda por justaposição sobre transversais duplas, sem sobreposição; balanço máximo " + nc + " (limite 200, NBR 6494 3.1.8.4); pranchões lado a lado cobrindo toda a largura."]);
}
function Ha(lc) {
var mc = lc.ctx.C, nc = mc.acessoModo, oc = s("ra-andaime-escada", "largura", 400), pc = s("ra-andaime-escada", "degrauEspacamento", 275), qc = lc.ctx.modelo, rc = qc.par || {};
var sc = i(qc.medidas && qc.medidas.alturaPiso, 2) / Math.max(1, i(qc.medidas && qc.medidas.nLevantes, 1)) * 1000, tc = 38, uc;
if (nc === "escada" || nc === null || nc === undefined || nc === "nenhum") {
var vc = j(qc.acessos).filter(function (Wc) { return Wc.tipo === "escada"; })[0], wc = (vc ? i(vc.angulo, 75) : 75) * Math.PI / 180, xc = (vc ? vc.L : 3.25) * 1000, yc = 600, zc = yc / 2 - sc / Math.tan(wc), Ac = zc + xc * Math.cos(wc), Bc = xc * Math.sin(wc);
lc.hach(lc.ret(-300, -tc, 1200, 0, "MET-PRINCIPAL"), 1.4);
var Cc = sc;
lc.hach(lc.ret(-300, Cc - tc, 0, Cc, "MET-SECUNDARIO"), 1.4);
lc.ret(0, Cc - tc, yc, Cc, "MET-FINA"); lc.linha(0, Cc - tc, yc, Cc, "MET-FINA"); lc.linha(0, Cc, yc, Cc - tc, "MET-FINA");
lc.hach(lc.ret(yc, Cc - tc, 1200, Cc, "MET-SECUNDARIO"), 1.4);
lc.linha(zc, 0, Ac, Bc, "MET-PRINCIPAL"); lc.linha(zc + 18, 0, Ac + 18, Bc, "MET-SECUNDARIO");
var Dc = vc ? vc.nDegraus || 10 : 10; for (var Ec = 1; Ec < Dc; Ec++) { var Fc = Ec / Dc; lc.linha(zc + (Ac - zc) * Fc, Bc * Fc, zc + (Ac - zc) * Fc + 18, Bc * Fc, "MET-FINA"); }
lc.cotaV(Ac + 120, Cc, Bc, -9, "ULTRAPASSA " + Math.round(Bc - Cc)); lc.cotaV(-340, 0, sc, 9, String(Math.round(sc)));
lc.marca(zc + (Ac - zc) * 0.5, Bc * 0.5, Ac + 260, Bc * 0.45, ["ES - ESCADA " + Math.round(xc) + " mm A " + Math.round(wc * 180 / Math.PI) + "°"]); lc.marca(yc / 2, Cc - tc / 2, -80, Cc + 480, ["AL - PORTINHOLA 600"]);
lc.nota(["Corte através da largura. Escada de mão por levante: 50° a 75° (NR-18 18.8.2 b), até 7 m (18.8.6.13), ultrapassa o piso em 1,00 m, passa pela portinhola de catálogo (0,60 × 2,50 m); o pé do lance de cima fica na faixa de piso maciço."]);
return;
}
if (nc === "coletiva") {
var Gc = j(qc.torre && qc.torre.acessos)[0] || {}, Hc = (Gc.espelho || 0.2) * 1000, Ic = Gc.nDegraus || 5, Jc = (Gc.piso || 0.25) * 1000;
for (var Kc = 0; Kc < Ic; Kc++) { lc.linha(Kc * Jc, Kc * Hc, (Kc + 1) * Jc, Kc * Hc, "MET-PRINCIPAL"); lc.linha((Kc + 1) * Jc, Kc * Hc, (Kc + 1) * Jc, (Kc + 1) * Hc, "MET-PRINCIPAL"); }
lc.linha(0, 0, Ic * Jc, Ic * Hc, "MET-SECUNDARIO"); lc.linha(0, 900, Ic * Jc, Ic * Hc + 900, "MET-SECUNDARIO");
lc.cotaH(0, Jc, -20, -8, String(Math.round(Jc))); lc.cotaV(Ic * Jc + 40, (Ic - 1) * Hc, Ic * Hc, -8, String(Math.round(Hc)));
lc.marca(Ic * Jc * 0.5, Ic * Hc * 0.5, Ic * Jc + 120, Ic * Hc * 0.2, ["EC - LANCE DE ESCADA COLETIVA"]);
lc.nota(["Torre de escada de uso coletivo: lance de 0,60 m, corrimão dos dois lados, espelho ≤ 0,20 m, patamar a cada meio levante (NR-18 18.12.14 b; 18.8.6.1)."]);
return;
}
var Lc = 1100, Mc = oc / 2, Nc = s("ra-andaime-escada", "banzoTuboDiametro", 31.75);
lc.tuboV(-Mc, 0, Lc, Nc, "MET-SECUNDARIO"); lc.tuboV(Mc, 0, Lc, Nc, "MET-SECUNDARIO");
for (var Oc = pc * 0.6; Oc < Lc; Oc += pc) lc.linha(-Mc + Nc / 2, Oc, Mc - Nc / 2, Oc, "MET-FINA");
lc.linha(-Mc, Lc, -Mc, Lc + 60, "MET-SECUNDARIO"); lc.linha(Mc, Lc, Mc, Lc + 60, "MET-SECUNDARIO");
var Pc = s("ra-andaime-marinheiro", "arcoDiametro", 725), Qc = s("ra-andaime-marinheiro", "arcoEspacamentoVertical", 1000);
var Rc = [], Sc = Mc + 70 + Pc / 2, Tc = Qc * 0.55;
for (var Uc = 0; Uc <= 24; Uc++) { var Vc = (40 + 280 * Uc / 24) * Math.PI / 180; Rc.push([lc.X(Sc + Pc / 2 * Math.cos(Vc)), lc.Y(Tc + Pc / 2 * Math.sin(Vc))]); }
lc.D.poli(Rc, "MET-SECUNDARIO", false);
lc.cotaH(Sc - Pc / 2, Sc + Pc / 2, Tc - Pc / 2 - 14, -8, String(Math.round(Pc)));
lc.marca(Sc + Pc / 2 * 0.7, Tc + Pc / 2 * 0.7, Sc + Pc / 2 + 20, Tc + Pc / 2 + 60, ["ARC - ARCO Ø" + Math.round(Pc)]);
lc.cotaH(-Mc, Mc, -14, -8, String(Math.round(oc))); lc.cotaV(Mc + 36, pc * 0.6, pc * 1.6, -8, String(Math.round(pc)));
lc.marca(Mc, 330, Mc + 90, 420, ["ES - ESCADA MARINHEIRO"]);
lc.nota(["Marinheiro (NR-18 18.8.6.2): largura 0,40 m, lance até 6 m entre plataformas de descanso 0,60 × 0,60 m, ultrapassa 1,10–1,20 m, fixação a cada 3 m; SPIQ acima de 2 m (18.8.6.3)."]);
}
var Ia = [
{ n: 1, titulo: "NÓ DE 3 - MONTANTE X LONGITUDINAL X TRANSVERSAL", esc: 5, fn: Ba, ext: [[-120, 150], [-120, 150]] }, { n: 2, titulo: "EMENDA DO MONTANTE COM LUVA", esc: 5, fn: Ca, ext: [[-100, 100], [-135, 135]] },
{ n: 3, titulo: "BASE - CALÇO E BASE REGULÁVEL", esc: 5, fn: Da, ext: [[-290, 290], [-30, 340]] }, { n: 4, titulo: "ANCORAGEM - TUBO DE AMARRAÇÃO E OLHAL", esc: 5, fn: Ea, ext: [[-130, 540], [-100, 100]] },
{ n: 5, titulo: "GUARDA-CORPO, INTERMEDIÁRIO E RODAPÉ", esc: 10, fn: Fa, ext: [[-230, 200], [-70, 1280]] }, { n: 6, titulo: "PISO - PRANCHÕES E EMENDA POR JUSTAPOSIÇÃO", esc: 10, fn: Ga, ext: [[-440, 440], [-400, 400]] },
{ n: 7, titulo: "ACESSO - ESCADA / TORRE / MARINHEIRO", esc: 30, fn: Ha, ext: [[-340, 1560], [-60, 3400]] }
];
var Ja = { poste: "ra-andaime-m-poste", trav: "ra-andaime-m-travessa", piso: "ra-andaime-m-piso", alc: "ra-andaime-m-alcapao", rod: "ra-andaime-m-rodape", pb: "ra-andaime-m-peca-base", br: "ra-andaime-m-base-regulavel",
gan: "ra-andaime-m-gancho-ancoragem", estr: "ra-andaime-m-estribo-no", pinca: "ra-andaime-m-pinca-chaveta", pino: "ra-andaime-m-pino-trava" };
ya.prototype.circ = function (lc, mc, nc, oc) { this.D.circ(this.X(lc), this.Y(mc), nc / 2 * this.k, oc || "MET-SECUNDARIO"); };
ya.prototype.poli = function (lc, mc, nc) { var oc = this; this.D.poli(lc.map(function (pc) { return [oc.X(pc[0]), oc.Y(pc[1])]; }), mc || "MET-SECUNDARIO", nc !== false); };
ya.prototype.hachM = function (lc, mc) { da(this.D, lc, mc || 2.0); };
function Ka(lc) { return lc + (Object.keys(y).length ? " * = cota estimada (grau «e» do catálogo): conferir com a peça real." : ""); }
function La(lc) {
if (lc.ctx.C.linha === "estribo") return Ma(lc);
var mc = C(Ja.poste, "diametroExterno", 48.3), nc = mc / 2, oc = C(Ja.poste, "roseta_diametroExterno", 124), pc = C(Ja.poste, "roseta_espessura", 9);
var qc = C(Ja.trav, "cabecaAltura", 72), rc = C(Ja.trav, "cabecaComprimento", 50), sc = C(Ja.trav, "cunhaComprimento", 140), tc = C(Ja.trav, "cunhaLarguraNoTopo", 27), uc = C(Ja.trav, "cunhaLarguraNaPonta", 10);
var vc = nc + 1, wc = nc + 30, xc = qc / 2 + 24, yc = xc - sc;
lc.linha(-nc, -112, -nc, 126, "MET-SECUNDARIO"); lc.linha(nc, -112, nc, 126, "MET-SECUNDARIO");
lc.ret(-oc / 2, vc - pc / 2, oc / 2, vc + pc / 2, "MET-PRINCIPAL");
lc.ret(nc, -qc / 2, nc + rc, qc / 2, "MET-PRINCIPAL");
lc.tuboH(nc + rc, 235, 0, mc, "MET-SECUNDARIO");
lc.poli([[wc - tc / 2, xc], [wc + tc / 2, xc], [wc + uc / 2, yc], [wc - uc / 2, yc]], "MET-PRINCIPAL", true);
lc.cotaH(-oc / 2, oc / 2, -qc / 2 - 4, -9, "Ø" + E(Ja.poste, "roseta_diametroExterno", 124));
lc.cotaV(-oc / 2 - 4, vc - pc / 2, vc + pc / 2, 8, E(Ja.poste, "roseta_espessura", 9));
lc.cotaV(nc + rc + 2, -qc / 2, qc / 2, -9, E(Ja.trav, "cabecaAltura", 72));
lc.cotaV(wc + tc / 2 + 3, yc, xc, -15, E(Ja.trav, "cunhaComprimento", 140));
lc.cotaH(nc, nc + rc, -qc / 2 - 20, -9, E(Ja.trav, "cabecaComprimento", 50));
lc.marca(-nc, 100, -100, 118, ["PO - POSTE"]); lc.marca(-oc / 2 + 6, vc, -118, 12, ["RS - ROSETA"]); lc.marca(nc + rc / 2, qc / 2, 85, 78, ["TV - CABEÇA DA TRAVESSA"]);
lc.marca(wc, xc - 6, 62, 116, ["CU - CUNHA"]); lc.marca(190, -nc, 170, -62, ["TV - TRAVESSA"]);
lc.nota([Ka("Travessa encaixada na roseta por cunha batida até o fim (M02 p.14); a cunha trava a cabeça ao disco."), "Eixo do tubo da travessa abaixo do plano da roseta (piso assenta por cima)."]);
}
function Ma(lc) {
var mc = C(Ja.estr, "posteDiametro", 48.2), nc = mc / 2, oc = C(Ja.estr, "lacoLargura", 32), pc = C(Ja.estr, "lacoProjecaoAlemDoTubo", 38), qc = C(Ja.estr, "lacoAlturaAoLongoDoPoste", 41), rc = C(Ja.estr, "lacoRasgoLargura", 12), sc = C(Ja.estr, "lacoRasgoAltura", 8);
var tc = C(Ja.pinca, "pincaLargura", 30), uc = C(Ja.pinca, "pincaProfundidade", 26), vc = C(Ja.pinca, "chavetaComprimento", 120), wc = C(Ja.pinca, "chavetaLargura", 11);
lc.linha(-nc, -112, -nc, 126, "MET-SECUNDARIO"); lc.linha(nc, -112, nc, 126, "MET-SECUNDARIO");
lc.ret(nc, -qc / 2, nc + pc, qc / 2, "MET-PRINCIPAL"); lc.ret(nc + (pc - rc) / 2, -sc / 2, nc + (pc + rc) / 2, sc / 2, "MET-FINA");
lc.ret(nc + pc, -uc / 2, nc + pc + tc, uc / 2, "MET-PRINCIPAL");
lc.tuboH(nc + pc + tc, 235, 0, mc, "MET-SECUNDARIO");
lc.ret(nc + pc / 2 - wc / 2, -vc / 2, nc + pc / 2 + wc / 2, vc / 2, "MET-PRINCIPAL");
lc.cotaV(nc + pc / 2 + 22, -qc / 2, qc / 2, -9, E(Ja.estr, "lacoAlturaAoLongoDoPoste", 41));
lc.cotaH(nc, nc + pc, -vc / 2 - 4, -9, E(Ja.estr, "lacoProjecaoAlemDoTubo", 38));
lc.cotaV(-nc - 6, -vc / 2, vc / 2, 8, E(Ja.pinca, "chavetaComprimento", 120));
lc.cotaH(nc + pc, nc + pc + tc, -vc / 2 - 22, -9, E(Ja.pinca, "pincaLargura", 30));
lc.marca(-nc, 100, -100, 118, ["PO - POSTE"]); lc.marca(nc + pc / 2, qc / 2, 40, 80, ["NÓ - LAÇO DO ESTRIBO"]); lc.marca(nc + pc + tc / 2, uc / 2, 110, 70, ["PINÇA"]); lc.marca(nc + pc / 2, vc / 2, 40, 110, ["CHAVETA"]); lc.marca(190, -nc, 170, -62, ["TV - TRAVESSA"]);
lc.nota([Ka("Travessa engata no laço do estribo pela pinça e é travada pela chaveta (M01 p.4)."), "Quatro estribos por nó."]);
}
function Na(lc) {
var mc = C(Ja.poste, "diametroExterno", 48.3), nc = mc / 2, oc = C(Ja.poste, "roseta_diametroExterno", 124), pc = C(Ja.poste, "roseta_espessura", 9), qc = C(Ja.poste, "espigaoComprimentoLivre", 175), rc = C(Ja.poste, "espigaoDiametroExterno", 38);
var sc = C(Ja.poste, "espigaoFuroPosicao", 35), tc = C(Ja.poste, "espigaoFuroPinoDiametro", 13), uc = C(Ja.poste, "soqueteInferiorComprimento", 165), vc = C(Ja.poste, "distanciaUltimaRosetaAteOmbroDoEspigao", 100), wc = C(Ja.pino, "arameDiametro", 9);
lc.tuboV(0, -192, 0, mc, "MET-SECUNDARIO"); lc.tuboV(0, 0, 212, mc, "MET-SECUNDARIO");
lc.linha(-nc, 0, nc, 0, "MET-FINA");
lc.ret(-oc / 2, -vc - pc / 2, oc / 2, -vc + pc / 2, "MET-PRINCIPAL");
lc.tuboV(0, 0, qc, rc, "MET-OCULTA"); lc.linha(-nc, uc, nc, uc, "MET-FINA");
var xc = qc - sc;
lc.ret(-46, xc - wc / 2, 46, xc + wc / 2, "MET-PRINCIPAL"); lc.circ(58, xc, 20, "MET-PRINCIPAL");
lc.cotaV(-nc - 4, -vc, 0, 8, E(Ja.poste, "distanciaUltimaRosetaAteOmbroDoEspigao", 100));
lc.cotaV(nc + 2, 0, qc, -9, E(Ja.poste, "espigaoComprimentoLivre", 175));
lc.cotaV(nc + 2, xc, qc, -26, E(Ja.poste, "espigaoFuroPosicao", 35));
lc.cotaV(-nc - 4, 0, uc, 8, E(Ja.poste, "soqueteInferiorComprimento", 165));
lc.marca(0, -150, 70, -165, ["PO - POSTE DE BAIXO"]); lc.marca(nc, 196, 70, 205, ["PO - POSTE DE CIMA (SOQUETE)"]); lc.marca(0, qc * 0.45, 80, 70, ["ESPIGÃO Ø" + E(Ja.poste, "espigaoDiametroExterno", 38)]);
lc.marca(58, xc, 84, xc - 26, ["PN - PINO TRAVA"]); lc.marca(oc / 2 - 6, -vc, 84, -vc + 24, ["RS - ROSETA"]);
lc.nota([Ka("Pino trava obrigatório em toda união de postes (M02 p.17); emendas desencontradas: interno 2,00 m e externo 3,00 m."), "Furo do pino Ø" + E(Ja.poste, "espigaoFuroPinoDiametro", 13) + "."]);
}
function Oa(lc) {
var mc = lc.ctx.C.M, nc = 500, oc = 38, pc = C(Ja.br, "placaLado", 150), qc = C(Ja.br, "placaEspessura", 8), rc = C(Ja.br, "hasteDiametroDaRosca", 38), sc = C(Ja.br, "porcaBorboletaDiametro", 205), tc = C(Ja.br, "porcaBorboletaAltura", 32);
var uc = C(Ja.br, "limiteDeRegulagem", 250), vc = C(Ja.pb, "alturaTotal", 235), wc = C(Ja.pb, "posicaoDaRosetaAPartirDaBase", 65), xc = C(Ja.pb, "luvaDiametro", 57), yc = C(Ja.pb, "luvaComprimento", 80), zc = C(Ja.poste, "roseta_diametroExterno", 124), Ac = C(Ja.poste, "roseta_espessura", 9), Bc = 48.3;
var Cc = Math.min(uc, Math.max(20, Math.round(i(mc.regulagemBase, 0.1) * 1000))), Dc = oc + qc, Ec = Dc + Cc, Fc = nc / 2 + 22;
lc.linha(-Fc, 0, Fc, 0, "MET-PRINCIPAL");
var Gc = lc.ret(-nc / 2, 0, nc / 2, oc, "MET-SECUNDARIO"); lc.hach(Gc, 1.2);
lc.ret(-pc / 2, oc, pc / 2, Dc, "MET-PRINCIPAL");
lc.tuboV(0, Dc, Ec, rc, "MET-SECUNDARIO");
for (var Hc = Dc + 8; Hc < Ec - 40; Hc += 14) lc.linha(-rc / 2, Hc, rc / 2, Hc + 4, "MET-FINA");
lc.ret(-sc / 2, Ec - tc, sc / 2, Ec, "MET-PRINCIPAL");
lc.ret(-xc / 2, Ec, xc / 2, Ec + yc, "MET-PRINCIPAL");
lc.tuboV(0, Ec + yc, Ec + vc, Bc, "MET-SECUNDARIO"); lc.tuboV(0, Ec + vc, Ec + vc + 130, Bc, "MET-SECUNDARIO");
lc.ret(-zc / 2, Ec + wc - Ac / 2, zc / 2, Ec + wc + Ac / 2, "MET-PRINCIPAL");
lc.cotaH(-nc / 2, nc / 2, -12, -9, String(nc));
lc.cotaV(-Fc + 4, 0, oc, 8, String(oc));
lc.cotaV(-sc / 2 - 14, Dc, Ec, 8, String(Cc));
lc.cotaV(xc / 2 + 12, Ec, Ec + vc, -9, E(Ja.pb, "alturaTotal", 235));
lc.cotaV(xc / 2 + 12, Ec, Ec + wc, -30, E(Ja.pb, "posicaoDaRosetaAPartirDaBase", 65));
lc.cotaH(-pc / 2, pc / 2, Dc + 2, 9, E(Ja.br, "placaLado", 150));
lc.marca(nc / 2 - 8, oc / 2, Fc - 6, 120, ["CL - CALÇO"]); lc.marca(pc / 2, oc + qc / 2, 150, 90, ["BR - BASE REGULÁVEL"]);
lc.marca(xc / 2, Ec + yc / 2, 150, Ec + 150, ["PB - PEÇA BASE"]); lc.marca(zc / 2 - 4, Ec + wc, 160, Ec + wc + 40, ["RS - 1ª ROSETA (1º NÓ)"]);
lc.nota([Ka("Rosca exposta de projeto " + p(Cc / 1000, 2) + " m; curso máximo " + p(uc / 1000, 2) + " m (M02 p.10; checklist item 15). Calço de madeira sem compensado.")]);
}
function Pa(lc) {
var mc = lc.ctx.C, nc = Math.round(i(mc.par.afastamento, 0.15) * 1000), oc = 48.3, pc = oc / 2, qc = j(mc.modelo.ancoragens)[0] || {}, rc = qc.gancho === "ganchoLongo" ? 500 : 250;
var sc = C(Ja.gan, "chumbadorFuroDiametro", 20), tc = C(Ja.gan, "chumbadorFuroProfundidade", 70), uc = C(Ja.gan, "chumbadorDiametroNominal", 15.9), vc = C(Ja.gan, "olhalAbertura", 23), wc = C(Ja.gan, "olhalBarraDiametro", 8), xc = C(Ja.gan, "ganchoBarraDiametro", 18);
var yc = s("ra-andaime-abracadeira-fixa", "larguraCalhaAoLongoDoTubo_forjada", 37), zc = vc + 2 * wc;
var Ac = lc.ret(-150, -90, 0, 90, "MET-SECUNDARIO"); lc.hach(Ac, 2);
lc.ret(-tc, -sc / 2, 0, sc / 2, "MET-FINA"); lc.ret(-tc + 4, -uc / 2, 6, uc / 2, "MET-SECUNDARIO");
lc.ret(6, -6, 22, 6, "MET-SECUNDARIO"); lc.circ(22 + zc / 2, 0, zc, "MET-PRINCIPAL"); lc.circ(22 + zc / 2, 0, vc, "MET-FINA");
lc.tuboH(22 + zc / 2, 22 + rc, 0, xc, "MET-SECUNDARIO");
lc.tuboH(22 + rc - 140, 22 + rc, 0, oc, "MET-SECUNDARIO");
lc.secao(nc, 0, oc, 3);
lc.ret(nc - yc / 2, -pc - 5, nc + yc / 2, pc + 5, "MET-PRINCIPAL");
lc.cotaH(0, nc, -pc - 22, -9, String(nc));
lc.cotaH(22, 22 + rc, pc + 18, 9, String(rc));
lc.cotaV(-tc - 8, -sc / 2, sc / 2, 8, "Ø" + E(Ja.gan, "chumbadorFuroDiametro", 20)); lc.cotaH(-tc, 0, -sc / 2 - 10, -9, E(Ja.gan, "chumbadorFuroProfundidade", 70));
lc.marca(-tc / 2, 0, -100, 62, ["CH - CHUMBADOR 5/8\""]); lc.marca(30, zc / 2, 12, 70, ["OL - OLHAL"]); lc.marca(22 + zc + 40, 0, 120, -62, ["GA - GANCHO " + rc]); lc.marca(nc, pc + 5, nc + 40, 80, ["AF - ABRAÇ. FIXA"]); lc.marca(nc + pc, -pc, nc + 120, 40, ["PO - POSTE"]);
lc.nota([Ka("Gancho preso ao poste por abraçadeira fixa; olhal no chumbador PBI 5/8\" em furo Ø" + E(Ja.gan, "chumbadorFuroDiametro", 20) + " × " + E(Ja.gan, "chumbadorFuroProfundidade", 70) + " (M02 p.22). Afastamento acima de 0,45 m: tubo de 1,00 m + 2 abraçadeiras fixas."), "Resistência e ensaio de arrancamento: RT."]);
}
function Qa(lc) {
var mc = lc.ctx.C, nc = Math.round(mc.gd.g * 1000), oc = Math.round(mc.gd.it * 1000), pc = Math.round(mc.gd.rd * 1000), qc = Math.round(i(mc.M.largura, 0.8) * 1000), rc = C(Ja.piso, "largura", 320), sc = C(Ja.rod, "perfilProfundidade", 30);
var tc = 48.3, uc = tc / 2, vc = qc / 2, wc = C(Ja.piso, "alturaDoPerfil", 76);
[[-rc, 0], [0, rc]].forEach(function (yc) { var zc = lc.ret(yc[0], -wc, yc[1], 0, "MET-SECUNDARIO"); lc.linha(yc[0], -wc + 12, yc[1], -wc + 12, "MET-FINA"); });
lc.tuboV(vc, -120, nc + 80, tc, "MET-SECUNDARIO"); lc.tuboV(-vc, -120, 40, tc, "MET-SECUNDARIO");
lc.circ(vc, -uc - 1, tc, "MET-PRINCIPAL"); lc.circ(-vc, -uc - 1, tc, "MET-PRINCIPAL");
lc.circ(vc, nc, tc, "MET-PRINCIPAL"); lc.circ(vc, oc, tc, "MET-PRINCIPAL");
var xc = lc.ret(vc + uc + 2, 0, vc + uc + 2 + sc, pc, "MET-PRINCIPAL"); lc.linha(vc + uc + 2 + sc / 2, 0, vc + uc + 2 + sc / 2, pc, "MET-FINA");
lc.cotaV(-vc - uc - 30, 0, pc, 8, String(pc)); lc.cotaV(-vc - uc - 44, 0, oc, 8, String(oc)); lc.cotaV(-vc - uc - 58, 0, nc, 8, String(nc));
lc.cotaH(-rc, rc, -wc - 20, -9, String(Math.round(2 * rc))); lc.cotaH(-vc, vc, -wc - 20, -18, String(qc));
lc.marca(vc, nc + uc, vc + 90, nc + 90, ["TV - TRAVESSÃO"]); lc.marca(vc, oc + uc, vc + 90, oc + 70, ["TV - INTERMEDIÁRIO"]); lc.marca(vc + uc + 2 + sc, pc * 0.7, vc + 110, 150, ["RM - RODAPÉ METÁLICO"]);
lc.marca(rc / 2, -wc / 2, rc / 2 + 40, -wc - 80, ["PM - PISO"]); lc.marca(vc, -uc - 1, vc + 60, -90, ["TV - TRAVESSA"]);
lc.nota(["Guarda-corpo do multi: travessão a " + p(nc / 1000, 2) + " m e intermediário a " + p(oc / 1000, 2) + " m do piso, rodapé de " + p(pc / 1000, 2) + " m (NR-18 18.12.15.2); encaixados nas rosetas antes de estender os postes."]);
}
function Ra(lc) {
var mc = lc.ctx.C, nc = Math.round(j(mc.modelo.barras).filter(function (Ec) { return Ec.papel === "travessa"; })[0] ? mc.modelo.barras.filter(function (Ec) { return Ec.papel === "travessa"; })[0].L * 1000 : 800);
var oc = C(Ja.piso, "largura", 320), pc = C(Ja.piso, "comprimentoDoPisoMenosNominal", 42), qc = C(Ja.piso, "garraLarguraNaPlanta", 35), rc = C(Ja.piso, "garraRecuoNaLateral", 32), sc = C(Ja.piso, "travaLargura", 10), tc = C(Ja.piso, "travaComprimento", 40);
var uc = C(Ja.piso, "perfuracaoPassoNaLargura", 24.7), vc = C(Ja.piso, "perfuracaoPassoNoComprimento", 19.6), wc = C(Ja.piso, "perfuracaoDiametroDoFuro", 15), xc = 48.3;
var yc = nc - pc, zc = pc / 2, Ac = nc - pc / 2, Bc = oc / 2, Cc, Dc;
lc.tuboV(0, -Bc - 60, Bc + 60, xc, "MET-SECUNDARIO"); lc.tuboV(nc, -Bc - 60, Bc + 60, xc, "MET-SECUNDARIO");
lc.ret(zc, -Bc, Ac, Bc, "MET-PRINCIPAL");
[-1, 1].forEach(function (Ec) {
var Fc = Ec < 0 ? -Bc + rc : Bc - rc - qc;
lc.ret(zc - 14, Fc, zc + 4, Fc + qc, "MET-PRINCIPAL"); lc.ret(Ac - 4, Fc, Ac + 14, Fc + qc, "MET-PRINCIPAL");
});
lc.ret(Ac - 22, -tc / 2, Ac - 22 + sc, tc / 2, "MET-PRINCIPAL");
for (Cc = 0; Cc < 6; Cc++) for (Dc = 0; Dc < 4; Dc++) lc.circ(zc + 40 + Cc * vc, -Bc + 36 + Dc * uc, wc, "MET-FINA");
lc.cotaV(Ac + 34, -Bc, Bc, -9, E(Ja.piso, "largura", 320));
lc.cotaH(zc, Ac, Bc + 62, 9, String(yc)); lc.cotaH(0, nc, Bc + 90, 9, String(nc));
lc.cotaH(zc + 40, zc + 40 + vc, -Bc + 36 + 3 * uc + 22, -9, E(Ja.piso, "perfuracaoPassoNoComprimento", 19.6, 1)); lc.cotaV(zc + 36, -Bc + 36, -Bc + 36 + uc, 8, E(Ja.piso, "perfuracaoPassoNaLargura", 24.7, 1));
lc.marca(zc + 40 + 2 * vc, -Bc + 36 + uc, zc + 200, -Bc + 70, ["PERFURAÇÃO Ø" + E(Ja.piso, "perfuracaoDiametroDoFuro", 15)]); lc.marca(zc - 5, Bc - rc - qc / 2, 40, Bc - 130, ["GARRA " + E(Ja.piso, "garraLarguraNaPlanta", 35)]);
lc.marca(Ac - 22 + sc / 2, tc / 2, Ac - 150, 20, ["TRAVA CONTRA LEVANTAMENTO"]); lc.marca(nc, Bc + 40, nc - 120, Bc + 40, ["TV - TRANSVERSAL"]);
lc.nota([Ka("Piso = travessa nominal − " + Math.round(pc) + " mm; engata com as garras na travessa e a trava impede o levantamento (M02 p.18). A perfuração cobre toda a chapa (só um trecho desenhado).")]);
}
function Sa(lc) {
var mc = lc.ctx.C, nc = j(mc.modelo.acessos)[0] || {}, oc = Math.round(i(j(mc.yPisos)[0], 2) * 1000);
if (nc.incorporada === false) {
var pc = 400, qc = pc / 2, rc = oc + 1000, sc = 275;
lc.tuboV(-qc, 0, rc, 31.75, "MET-SECUNDARIO"); lc.tuboV(qc, 0, rc, 31.75, "MET-SECUNDARIO");
for (var tc = sc * 0.6; tc < rc; tc += sc) lc.linha(-qc, tc, qc, tc, "MET-FINA");
lc.hach(lc.ret(-900, oc - 45, -qc - 100, oc, "MET-PRINCIPAL"), 1.4);
lc.cotaH(-qc, qc, -14, -9, String(pc)); lc.cotaV(qc + 40, 0, oc, -9, String(oc)); lc.cotaV(qc + 40, oc, rc, -9, "1000");
lc.marca(qc, rc * 0.6, qc + 250, rc * 0.6, ["ES - ESCADA EXTERNA Ø48"]);
lc.nota(["Escada externa por levante, ultrapassando o piso em 1,00 m (NR-18 18.12.14); alçapão não usado neste projeto."]);
return;
}
var uc = C(Ja.alc, "aberturaDaTampaComprimento", 710), vc = C(Ja.alc, "escada_comprimento", 2230), wc = C(Ja.alc, "escada_passoDosDegraus", 280), xc = C(Ja.alc, "escada_largura", 300), yc = Math.asin(Math.min(0.97, oc / vc)), zc = 45;
var Ac = 200, Bc = Ac + uc, Cc = (Ac + Bc) / 2, Dc = Cc + oc / Math.tan(yc), Ec = Math.floor(vc / wc);
lc.hachM(lc.ret(-300, -zc, Ac, 0, "MET-PRINCIPAL"), 1.6); lc.hachM(lc.ret(Bc, -zc, Bc + 900, 0, "MET-PRINCIPAL"), 1.6);
lc.hachM(lc.ret(-300, oc - zc, Ac, oc, "MET-PRINCIPAL"), 1.6); lc.hachM(lc.ret(Bc, oc - zc, Bc + 900, oc, "MET-PRINCIPAL"), 1.6);
lc.linha(Ac, oc - zc, Bc, oc, "MET-FINA"); lc.linha(Ac, oc, Bc, oc - zc, "MET-FINA");
lc.linha(Dc, 0, Cc, oc, "MET-PRINCIPAL"); lc.linha(Dc + 40, 0, Cc + 40, oc, "MET-SECUNDARIO");
for (var Fc = 1; Fc < Ec; Fc++) { var Gc = Fc / Ec; lc.linha(Dc + (Cc - Dc) * Gc, oc * Gc, Dc + (Cc - Dc) * Gc + 40, oc * Gc, "MET-FINA"); }
lc.cotaV(-340, 0, oc, 9, String(oc)); lc.cotaH(Ac, Bc, oc + 120, 9, E(Ja.alc, "aberturaDaTampaComprimento", 710));
lc.cotaV(Bc + 950, 0, oc, -9, String(oc));
lc.marca(Dc + (Cc - Dc) * 0.5, oc * 0.5, Bc + 520, oc * 0.55, ["AL - ESCADA " + E(Ja.alc, "escada_comprimento", 2230) + " (" + Ec + " DEGRAUS" + D(Ja.alc, "escada_numeroDeDegraus") + ")"]); lc.marca(Cc, oc - zc / 2, -230, oc + 400, ["AL - ALÇAPÃO " + E(Ja.alc, "aberturaDaTampaComprimento", 710)]);
lc.nota([Ka("Piso com alçapão e escada incorporada (PI07): alçapões alternados nos níveis, tampa fechada após a passagem (M02 p.18; NR-18 18.12.14)."), "Passo dos degraus " + E(Ja.alc, "escada_passoDosDegraus", 280) + ", largura da escada " + E(Ja.alc, "escada_largura", 300) + "."]);
}
var Ta = [
{ n: 1, titulo: function (lc) { return lc && lc.linha === "estribo" ? "NÓ DE ESTRIBO - LAÇO, PINÇA E CHAVETA" : "NÓ DE ROSETA - POSTE, CABEÇA E CUNHA"; }, esc: 5, fn: La, ext: [[-150, 300], [-115, 130]] },
{ n: 2, titulo: "EMENDA DO POSTE - ESPIGÃO E PINO TRAVA", esc: 5, fn: Na, ext: [[-130, 170], [-200, 225]] },
{ n: 3, titulo: "BASE - CALÇO, BASE REGULÁVEL E PEÇA BASE", esc: 10, fn: Oa, ext: [[-280, 340], [-30, 640]] },
{ n: 4, titulo: "ANCORAGEM - GANCHO, ABRAÇADEIRA FIXA E OLHAL", esc: 5, fn: Pa, ext: [[-170, 300], [-95, 105]] },
{ n: 5, titulo: "GUARDA-CORPO 1,00 / 0,50 E RODAPÉ METÁLICO", esc: 20, fn: Qa, ext: [[-560, 520], [-130, 1160]] },
{ n: 6, titulo: "PISO METÁLICO - GARRA, TRAVA E PERFURAÇÃO", esc: 10, fn: Ra, ext: [[-30, 840], [-250, 270]] },
{ n: 7, titulo: "ACESSO - ALÇAPÃO COM ESCADA / ESCADA EXTERNA", esc: 30, fn: Sa, ext: [[-360, 1900], [-60, 2250]] }
];
function Ua() { return w ? Ta : Ia; }
function Va(lc, mc, nc) {
var oc = lc.D, pc = c(), qc = Ua(), rc = Math.ceil(qc.length / nc), sc = 4, tc = (mc[2] - sc * (nc - 1)) / nc, uc = mc[3] / rc;
qc.forEach(function (vc, wc) {
var xc = wc % nc, yc = Math.floor(wc / nc), zc = mc[0] + xc * (tc + sc), Ac = mc[1] + yc * uc;
var Bc = pc.tituloVista(oc, zc + 2, Ac, typeof vc.titulo === "function" ? vc.titulo(lc.C) : vc.titulo, "ESC 1:" + vc.esc, vc.n);
oc.ret(zc, Ac, tc, uc - 3, "MET-FINA");
var Cc = new ya(lc, zc, Ac + Bc, tc, uc - 3 - Bc, 1 / vc.esc, vc.ext);
try { vc.fn(Cc); } catch (Dc) { lc.avisos.push("Detalhe " + vc.n + ": " + (Dc && Dc.message ? Dc.message : Dc)); oc.texto(zc + 6, Ac + Bc + 12, "ERRO AO DESENHAR ESTE DETALHE", lc.E.T.nota, { cor: u }); }
});
}
function Wa(lc, mc, nc, oc, pc, qc, rc) {
rc = rc || {};
var sc = c(), tc = mc.T, uc = rc.fs || tc.tabela, vc = rc.fsc || tc.tabelaCab, wc = tc.minimo, xc = 0;
pc.forEach(function (Gc) { xc += Gc.w; });
function yc(Gc, Hc, Ic) { var Jc = 0; k(Gc).split(/\s+/).forEach(function (Kc) { Jc = Math.max(Jc, sc.largTexto(Kc, Ic)); }); return Jc > Hc ? Math.max(wc, Ic * Hc / Jc) : Ic; }
function zc(Gc, Hc, Ic) {
var Jc = (Gc && typeof Gc === "object") ? Gc : { t: k(Gc) }, Kc = Hc.w - 1.8, Lc = yc(Jc.t, Kc, Ic), Mc = sc.quebrar(Jc.t, Lc, Kc);
if (!Mc.length) Mc = [""];
return { ls: Mc, f: Lc, cor: Jc.cor, al: Jc.al || Hc.al || "E", attr: Jc.attr || "" };
}
var Ac = pc.map(function (Gc) {
var Hc = Array.isArray(Gc.t) ? Gc.t : [Gc.t], Ic = vc, Jc = [];
Hc.forEach(function (Kc) { Ic = Math.min(Ic, yc(Kc, Gc.w - 1.0, vc)); });
Hc.forEach(function (Kc) { sc.quebrar(Kc, Ic, Gc.w - 1.0).forEach(function (Lc) { Jc.push(Lc); }); });
return { ls: Jc, f: Ic };
});
var Bc = Math.max.apply(null, Ac.map(function (Gc) { return Gc.ls.length; })) * vc * 1.3 + 2.4;
var Cc = [], Dc = Bc;
j(qc).forEach(function (Gc) {
if (Gc && Gc.titulo != null) { var Hc = { titulo: Gc.titulo, cor: Gc.cor, h: uc * 1.9 }; Cc.push(Hc); Dc += Hc.h; return; }
var Ic = (Gc && Gc.total) || Gc, Jc = Ic.map(function (Nc, Oc) { return zc(Nc, pc[Oc], uc); });
var Kc = Math.max.apply(null, Jc.map(function (Nc) { return Nc.ls.length; })), Lc = Math.max.apply(null, Jc.map(function (Nc) { return Nc.f; }));
var Mc = { cs: Jc, h: Kc * Lc * 1.28 + 1.5, hf: Lc, nl: Kc, total: !!(Gc && Gc.total) }; Cc.push(Mc); Dc += Mc.h;
});
if (rc.medir || !lc) return { w: xc, h: Dc };
var Ec = nc;
pc.forEach(function (Gc, Hc) {
lc.ret(Ec, oc, Gc.w, Bc, "MET-TABELA");
var Ic = Ac[Hc], Jc = vc * 1.3, Kc = oc + Bc / 2 - (Ic.ls.length - 1) * Jc / 2;
Ic.ls.forEach(function (Lc, Mc) { lc.texto(Ec + Gc.w / 2, Kc + Mc * Jc, Lc, Ic.f, { al: "C", meio: true }); });
Ec += Gc.w;
});
var Fc = oc + Bc;
Cc.forEach(function (Gc) {
if (Gc.titulo != null) { lc.ret(nc, Fc, xc, Gc.h, "MET-TABELA"); lc.texto(nc + 1.5, Fc + Gc.h / 2, Gc.titulo, uc, { meio: true, cor: Gc.cor }); Fc += Gc.h; return; }
var Hc = nc;
Gc.cs.forEach(function (Ic, Jc) {
var Kc = pc[Jc]; lc.ret(Hc, Fc, Kc.w, Gc.h, "MET-TABELA");
var Lc = Ic.f * 1.28, Mc = Fc + Gc.h / 2 - (Ic.ls.length - 1) * Lc / 2, Nc = Ic.al === "E" ? Hc + 0.9 : (Ic.al === "D" ? Hc + Kc.w - 0.9 : Hc + Kc.w / 2);
Ic.ls.forEach(function (Oc, Pc) { if (Oc) lc.texto(Nc, Mc + Pc * Lc, Oc, Ic.f, { al: Ic.al, meio: true, cor: Ic.cor, peso: Gc.total ? 0.12 : undefined, attr: (Pc === 0 ? Ic.attr : "") + ' data-tcorpo="1"' }); });
Hc += Kc.w;
});
Fc += Gc.h;
});
return { w: xc, h: Fc - oc };
}
function Xa(lc, mc, nc, oc, pc, qc, rc, sc) {
sc = sc || {};
var tc = mc.T, uc = sc.h || tc.nota, vc = sc.hq || Math.min(tc.quadro, uc * 2.2), wc = oc;
if (qc) { if (lc) lc.texto(nc, wc + vc * 0.76, qc, vc, { peso: 0.28 }); wc += vc * 0.76 + vc * 0.55 + 1.2; }
var xc = c();
j(rc).forEach(function (yc, zc) {
var Ac = (yc && typeof yc === "object") ? yc : { t: k(yc) }, Bc = sc.numerar ? (zc + 1) + "- " : (sc.marcador === false ? "" : "- "), Cc = xc.largTexto(Bc, uc);
var Dc = xc.quebrar(Ac.t, uc, pc - Cc);
if (lc) lc.texto(nc, wc + uc * 0.76, Bc, uc, { cor: Ac.cor });
Dc.forEach(function (Ec) { if (lc) lc.texto(nc + Cc, wc + uc * 0.76, Ec, uc, { cor: Ac.cor }); wc += uc * 1.42; });
wc += 0.7;
});
return wc - oc;
}
function Ya(lc) {
if (!lc) return { c: null, passou: null };
if (lc.calc && !lc.verificacoes) return { c: lc.calc, passou: lc.passou };
return { c: lc, passou: lc.passou };
}
var Za = [
{ re: /vento paralelo/i, campo: "vento paralelo conferido pelo RT e justificativa", norma: "NBR 6123:2023 - vento paralelo" },
{ re: /V0|isopleta|latitude/i, campo: "V0 da obra (m/s) ou latitude/longitude", norma: "NBR 6123:2023 - mapa de isopletas (V0)" },
{ re: /categoria|rugosidade/i, campo: "categoria de rugosidade do terreno (I a V)", norma: "NBR 6123:2023 - categorias de terreno (S2)" },
{ re: /sombreamento|tela/i, campo: "sombreamento da tela (0 a 1) e cf da tela", norma: "NBR 6123:2023 7.5 - tela" },
{ re: /solo|sigmaSolo/i, campo: "tensão admissível do solo (kPa) e confirmação do RT", norma: "NBR 6494 4.5.1 - apoio compatível com o solo" },
{ re: /faceAte|onde ancorar|ancTopo/i, campo: "faceAte: cota até onde há face/estrutura para ancorar (m)", norma: "NBR 6494 4.5.2 - ancoragem" },
{ re: /luva|capLuva/i, campo: "capLuva: capacidade da luva à flexão (kN.m)", norma: "NR-18 18.12 - ligação do fabricante" },
{ re: /guardaLaudo|laudo/i, campo: "laudo do guarda-corpo (carga de 350 N)", norma: "NR-18 18.9.4.2; NBR 6494 3.2.1" }
];
var _a = [
{ re: /capLigAxialKgf|ligacaoAxialRT/i, campo: "capLigAxialKgf: capacidade axial da ligação travessa-roseta (kgf), da tabela do fabricante", norma: "catálogo do fabricante do locador (M01/M02) - confirmado pelo RT" },
{ re: /capNoKgf|ligação travessa.roseta/i, campo: "capNoKgf: carga admissível da ligação travessa-roseta por ponta (kgf), da tabela do fabricante", norma: "catálogo do fabricante do locador (M01/M02) - confirmado pelo RT" },
{ re: /capDiagKgf/i, campo: "capDiagKgf: carga axial admissível da diagonal e da ligação (kgf)", norma: "catálogo do fabricante do locador (M01/M02) - confirmado pelo RT" },
{ re: /capBaseMultiKgf|base regul/i, campo: "capBaseMultiKgf: carga admissível da base regulável/peça base (kgf)", norma: "catálogo do fabricante (M02 p.10) - confirmado pelo RT" },
{ re: /espigaoTracaoRT|espigão|pino trava/i, campo: "espigaoTracaoRT (tração do espigão/pino trava) e justificativa do RT", norma: "fabricante do locador; sem fonte pública" },
{ re: /cunhaContinua/i, campo: "cunhaContinua + justificativa do RT (rigidez da ligação pela cunha)", norma: "tabela do fabricante da ligação" },
{ re: /paraleloInternoRT/i, campo: "paraleloInternoRT + justificativa do RT (flambagem paralela da linha interna)", norma: "NBR 8800 - conferência do RT" }
];
function $a(lc, mc) {
var nc = Ya(lc).c, oc = [], pc = {}, qc = z(mc) ? _a.concat(Za) : Za;
function rc(sc) {
var tc = (sc && typeof sc === "object") ? sc : null, uc = tc ? k(tc.rotulo || tc.texto || tc.titulo || tc.motivo || tc.campo) : k(sc), vc = null;
qc.forEach(function (yc) { if (!vc && yc.re.test(uc + (tc ? " " + k(tc.campo) : ""))) vc = yc; });
var wc = tc && tc.campo ? k(tc.campo) + (tc.tipo === "numero" ? " (número)" : (tc.tipo === "marca" ? " (marcar + justificativa)" : (tc.tipo === "confirma" ? " (confirmar)" : ""))) : (vc ? vc.campo : "decisão do responsável técnico (descrita ao lado)");
var xc = tc && tc.campo ? k(tc.campo) : (vc ? vc.campo : uc.slice(0, 60)); if (pc[xc]) return; pc[xc] = 1;
oc.push({ texto: uc, campo: wc, norma: tc && tc.fonte ? k(tc.fonte) : (vc ? vc.norma : "ver a verificação no memorial") });
}
if (!nc) return oc;
j(nc.verificacoes).forEach(function (sc) { if (sc.estado === "nao_verificado") rc(k(j(sc.ressalvas)[0] || sc.texto || sc.titulo || sc.id)); });
j(nc.pendencias).forEach(function (sc) { rc(sc); });
j(mc && mc.pendencias).forEach(function (sc) { rc(sc); });
return oc;
}
function ab(lc, mc) {
var nc = Ya(lc), oc = nc.c;
if (!oc || !j(oc.verificacoes).length) return { liberado: false, pendente: false, pendencias: [], motivo: "cálculo não executado", faixa: "NÃO LIBERADO - CÁLCULO NÃO EXECUTADO", falhas: [] };
var pc = oc.verificacoes.filter(function (rc) { return rc.estado === "falha"; }), qc = $a(lc, mc);
if (pc.length || nc.passou === false) return { liberado: false, pendente: qc.length > 0, pendencias: qc, motivo: "verificação com falha", faixa: "NÃO LIBERADO - VERIFICAÇÃO COM FALHA", falhas: pc.map(function (rc) { return rc.titulo || rc.id; }) };
if (qc.length) return { liberado: false, pendente: true, pendencias: qc, motivo: "pendências do responsável técnico abertas", faixa: "PENDENTE - NÃO LIBERAR ATÉ O RESPONSÁVEL TÉCNICO RESOLVER AS PENDÊNCIAS (ver AND-05)", falhas: [] };
return { liberado: true, pendente: false, pendencias: [], motivo: "", faixa: "", falhas: [] };
} var bb = { ok: "ATENDE", atencao: "ATENÇÃO", falha: "NÃO ATENDE", nao_verificado: "NÃO VERIFICADO" };
function cb(lc) { return lc.uso == null || !isFinite(lc.uso) ? "-" : p(Math.min(lc.uso, 99.99) * 100, 0) + " %"; }
function db(lc) {
var mc = Ya(lc).c;
return j(mc && mc.verificacoes).map(function (nc) {
return { id: nc.id, peca: k(nc.titulo || nc.id), esforco: k(nc.solicitante), resistencia: k(nc.resistente), uso: cb(nc), usoNum: nc.uso, estado: nc.estado, situacao: bb[nc.estado] || k(nc.estado) };
});
}
function eb(lc) {
var mc = Ya(lc).c;
return j(mc && mc.reacoes).map(function (nc) {
return { base: nc.base, poste: nc.poste, servico_kN: p(nc.servico_kN, 2), servico_kgf: p(nc.servico_kgf, 0), elu_kN: p(nc.elu_kN, 2), elu_kgf: p(nc.elu_kgf, 0), kN: nc.servico_kN };
});
}
function fb(lc) {
lc = k(lc).toLowerCase();
return lc === "todos" ? "todos os pisos com a carga cheia" : (lc === "topo" ? "só o piso do topo com a carga cheia" : "piso do topo com a carga cheia e os demais com 50 %");
}
function gb(lc, mc) {
var nc = Ya(lc).c, oc = mc && mc.qServ != null ? i(mc.qServ, null) : (nc && nc.parametros && nc.parametros.qServ != null ? nc.parametros.qServ : null);
var pc = mc && mc.pisosCarregados != null ? mc.pisosCarregados : (nc && nc.parametros ? nc.parametros.pisosCarregados : null);
return { q: oc, kgf: oc == null ? null : oc * 101.9716, pisos: pc };
}
var hb = [["capNoKgf", "Ligação travessa-roseta (capNoKgf)", "kgf"], ["capLigAxialKgf", "Ligação axial travessa-roseta (capLigAxialKgf)", "kgf"], ["capDiagKgf", "Diagonal e ligação (capDiagKgf)", "kgf"], ["capBaseMultiKgf", "Base regulável (capBaseMultiKgf)", "kgf"], ["espigaoTracaoRT", "Espigão/pino trava à tração (espigaoTracaoRT)", ""]];
function ib(lc) {
var mc = [];
hb.forEach(function (nc) { if (lc[nc[0]] != null && isFinite(lc[nc[0]]) && Number(lc[nc[0]]) > 0) mc.push(nc[1] + ": " + p(lc[nc[0]], 1) + (nc[2] ? " " + nc[2] : "") + " (informado pelo RT)"); });
Object.keys(lc).forEach(function (nc) { if (nc.charAt(0) !== "_" && typeof lc[nc] === "string" && /Justificativa$/.test(nc) && k(lc[nc]).trim()) mc.push(nc.replace(/Justificativa$/, "") + ": " + k(lc[nc]).trim()); });
return mc;
}
function jb(lc) {
var mc = lc.M, nc = Ya(lc.calc).c, oc = (nc && nc.parametros) || {}, pc = gb(lc.calc, lc.opcoes), qc = nc && nc.vento, rc = [], sc = lc.modelo, tc = sc.vertical || {}, uc = lc.C.par;
rc.push(["Tipo", "andaime multidirecional, linha " + (sc.linha === "estribo" ? "estribo (laço, pinça e chaveta)" : "roseta (disco a cada 0,50 m, travessa de cunha)") + "; peças de catálogo do locador"]);
rc.push(["Dimensões", "comprimento " + p(mc.comprimento, 2) + " m; módulo (entre eixos) " + p(mc.largura, 2) + " m; piso do topo a " + p(mc.alturaPiso, 2) + " m"]);
rc.push(["Vãos / levantes / pisos", mc.nVaos + " / " + mc.nLevantes + " / " + (mc.nLevantes)]);
rc.push(["Nós do poste", "passo " + p(i(tc.passo, 0.5), 2) + " m; 1º nó a " + p(i(tc.y0, 0), 3) + " m (calço + base regulável + peça base)"]);
rc.push(["Carga de trabalho admissível (NBR 6494 3.1.4)", pc.q == null ? { t: "[CARGA DE SERVIÇO - definir no cálculo]", cor: u } : p(pc.q, 2) + " kN/m² (" + p(pc.kgf, 0) + " kgf/m²) por piso; " + fb(pc.pisos)]);
rc.push(["Vento (NBR 6123:2023)", qc && qc.ok ? "V0 = " + p(qc.V0, 0) + " m/s; categoria " + k(qc.categoria) + "; S1 = " + p(qc.S1, 2) + "; S3 = " + p(qc.S3, 2) : { t: "não informado - vento NÃO VERIFICADO (V0 da obra)", cor: u }]);
rc.push(["Aço do tubo", oc.fy ? "fy = " + p(oc.fy, 0) + " MPa; fu = " + p(oc.fu, 0) + " MPa" : "-"]);
rc.push(["Ancoragem", "gancho (ou tubo de amarração com 2 abraçadeiras fixas) + olhal + chumbador 5/8\"; malha " + p(uc.ancH, 2) + " x " + p(uc.ancV, 2) + " m; capacidade adotada " + p(oc.capAncoragem, 2) + " kN (confirmar pelo RT)"]);
rc.push(["Apoio", oc.sigmaSolo != null ? "tensão admissível do solo " + p(oc.sigmaSolo, 0) + " kPa" + (oc.sigmaSoloConfirmado ? " (confirmada pelo RT)" : " (NÃO confirmada)") : { t: "tensão admissível do solo NÃO informada", cor: u }]);
rc.push(["Tela de proteção", sc.tela && sc.tela.area > 0 ? p(sc.tela.area, 2) + " m²" : "sem tela no projeto"]);
var vc = lc.tabela.total.pesoTotal;
rc.push(["Peso do andaime (lista de locação)", vc == null ? { t: "peso total sem fonte em alguma peça (ver a relação); " + lc.tabela.total.qtd + " peças", cor: u } : p(vc, 0) + " kg; " + lc.tabela.total.qtd + " peças"]);
var wc = ib(oc);
rc.push(["Premissas do RT", wc.length ? wc.join(" | ") : { t: "nenhuma informada (ver COMO LIBERAR)", cor: u }]);
return rc;
}
function kb(lc) {
if (z(lc.modelo)) return jb(lc);
var mc = lc.M, nc = lc.C.par, oc = Ya(lc.calc).c, pc = (oc && oc.parametros) || {}, qc = gb(lc.calc, lc.opcoes), rc = oc && oc.vento, sc = [];
sc.push(["Tipo", "tubo-roll / tubo equipado (tubo e abraçadeira), " + k(lc.modelo.tubo && lc.modelo.tubo.rotulo ? lc.modelo.tubo.rotulo : "Tubo Ø48,3 × 3,0 mm")]);
sc.push(["Dimensões", "comprimento " + p(mc.comprimento, 2) + " m; largura " + p(mc.largura, 2) + " m; piso do topo a " + p(mc.alturaPiso, 2) + " m"]);
sc.push(["Vãos / levantes / pisos", mc.nVaos + " / " + mc.nLevantes + " / " + mc.nPisos]);
sc.push(["Carga de trabalho admissível (NBR 6494 3.1.4)", qc.q == null ? { t: "[CARGA DE SERVIÇO - definir no cálculo]", cor: u } : p(qc.q, 2) + " kN/m² (" + p(qc.kgf, 0) + " kgf/m²) por piso; " + fb(qc.pisos)]);
sc.push(["Vento (NBR 6123:2023)", rc && rc.ok ? "V0 = " + p(rc.V0, 0) + " m/s; categoria " + k(rc.categoria) + "; S1 = " + p(rc.S1, 2) + "; S3 = " + p(rc.S3, 2) : { t: "não informado - vento NÃO VERIFICADO (V0 da obra)", cor: u }]);
sc.push(["Aço do tubo", pc.fy ? "fy = " + p(pc.fy, 0) + " MPa; fu = " + p(pc.fu, 0) + " MPa" : "-"]);
sc.push(["Ancoragem", nc.ancoragem === "tubo" ? "tubo de amarração; malha " + p(nc.ancH, 2) + " x " + p(nc.ancV, 2) + " m; capacidade adotada " + p(pc.capAncoragem, 2) + " kN (confirmar pelo RT)" : k(nc.ancoragem)]);
sc.push(["Apoio", pc.sigmaSolo != null ? "tensão admissível do solo " + p(pc.sigmaSolo, 0) + " kPa" + (pc.sigmaSoloConfirmado ? " (confirmada pelo RT)" : " (NÃO confirmada)") : { t: "tensão admissível do solo NÃO informada", cor: u }]);
sc.push(["Tela de proteção", lc.modelo.tela && lc.modelo.tela.area > 0 ? p(lc.modelo.tela.area, 2) + " m²" : "sem tela no projeto"]);
sc.push(["Peso do andaime (lista de locação)", p(lc.tabela.total.pesoTotal, 0) + " kg; " + lc.tabela.total.qtd + " peças"]);
return sc;
}
function lb(lc) { return (lc[1] && typeof lc[1] === "object") ? lc[1].t : lc[1]; }
function mb(lc, mc) {
var nc = lc.C.par, oc = e() && e().CATALOGO ? e().CATALOGO.pecas : {};
if (lc.C.multi) return k(mc.dimensoes).replace(/×/g, "x") + (mc.refCatalogo ? " (ref. " + mc.refCatalogo + ")" : "");
if (mc.cod === "tubo") return "Tubo Ø48,3x3,0 - L=" + q(mc.comp);
if (mc.cod === "pranchaMadeira") { var pc = oc.pranchaMadeira || { largura: 0.3, esp: 0.038 }; return "Pranchão " + p(mc.comp, 2) + " x " + p(pc.largura, 2) + " x " + p(pc.esp, 3) + " m"; }
if (mc.cod === "rodapeMadeira") return "Rodapé " + p(mc.comp, 2) + " x " + p(nc.rodape, 2) + " x " + p(nc.rodapeEsp, 3) + " m";
if (mc.cod === "alcapao") return "Portinhola " + p(mc.comp, 2) + " x 0,60 m";
if (mc.cod === "pisoMetalico") return "Piso metálico " + p(mc.comp, 2) + " x 0,37 m";
if (mc.cod === "calco") return "0,30 x 0,038 x 0,50 m";
if (mc.cod === "escadaMao") return "Escada " + p(mc.comp, 2) + " x 0,40 m";
return k(mc.dimensoes).replace(/×/g, "x");
}
function nb(lc) { if (w) return H[lc.cod] || ""; return lc.cod === "tubo" ? (K[lc.papelTubo] || "") : (L[lc.cod] || ""); }
function ob(lc) {
var mc = [], nc = 0, oc = false;
lc.lista.forEach(function (qc) {
var rc = nb(qc), sc = qc.cod === "tela" ? p(qc.qtd, 2) : String(qc.qtd);
if (qc.cod !== "tela" && qc.comp != null) nc += qc.comp * qc.qtd;
if (qc.pesoTotal == null) oc = true;
mc.push([{ t: String(qc.item), al: "C" }, { t: sc, al: "C", attr: " data-rel-item=\"" + qc.item + "\"" }, qc.peca + (rc ? " (" + rc + ")" : ""), mb(lc, qc), { t: qc.comp == null ? "" : p(qc.comp, 2), al: "D" }, { t: qc.area == null ? "" : p(qc.area, 2), al: "D" },
{ t: qc.pesoUnit == null ? "-" : p(qc.pesoUnit, 2), al: "D", cor: qc.pesoUnit == null ? u : undefined }, { t: qc.pesoTotal == null ? "-" : p(qc.pesoTotal, 2), al: "D", cor: qc.pesoTotal == null ? u : undefined }]);
});
var pc = lc.tabela.total;
mc.push({ total: [{ t: "", al: "C" }, { t: String(pc.qtd), al: "C" }, "TOTAL GERAL", "", { t: p(nc, 2), al: "D" }, { t: p(pc.area, 2), al: "D" }, "", { t: p(pc.pesoTotal, 2), al: "D" }] });
return { rows: mc, semPeso: oc };
}
var pb = [["ITEM", 6], ["QNT.", 7], ["PEÇA", 40], ["DIMENSÕES", 46], [["COMP.", "(m)"], 9], [["ÁREA", "(m²)"], 9], [["PESO UNIT.", "(kg)"], 10], [["PESO TOTAL", "(kg)"], 11]];
function qb(lc, mc) { return pb.map(function (nc, oc) { return { t: nc[0], w: nc[1] * lc * ((oc === 2 || oc === 3) && mc ? mc : 1), al: "E" }; }); }
function rb(lc, mc, nc, oc, pc, qc, rc) {
var sc = lc.D, tc = lc.E, uc = ob(lc), vc = qb(oc, lc.wfRel), wc = uc.rows, xc = wc.pop(), yc = Math.ceil(wc.length / pc), zc = 0, Ac = 0, Bc = 4, Cc, Dc = 0;
var Ec = vc.reduce(function (Pc, Qc) { return Pc + Qc.w; }, 0), Fc = 0;
var Gc = tc.T, Hc = Gc.nota * 1.15;
var Ic = [];
for (Cc = 0; Cc < pc; Cc++) {
var Jc = wc.slice(Cc * yc, (Cc + 1) * yc); if (Cc === pc - 1) Jc = Jc.concat([xc]);
Ic.push(Jc);
}
var Kc = rc ? { fs: rc, fsc: Math.max(tc.T.minimo, rc * 1.2) } : {};
var Lc = Ic.map(function (Pc) { return Wa(sc, tc, 0, 0, vc, Pc, { medir: true, fs: Kc.fs, fsc: Kc.fsc }).h; });
Ac = Math.max.apply(null, Lc); Dc = Hc * 1.5 + 2;
var Mc = uc.semPeso ? lc.tabela.avisoPeso || "Linhas sem peso de fonte não entram no total." : "";
var Nc = Mc && lc.notaBaixo ? 5 : 0;
var Oc = { w: Ec * pc + Bc * (pc - 1), h: Dc + Ac + Nc + 2, linhas: wc.length + 1 };
if (qc) return Oc;
sc.texto(mc + 1, nc + Hc * 0.9, "RELAÇÃO DE MATERIAIS (PEDIDO DE LOCAÇÃO)", Hc, { peso: 0.2, attr: ' data-titulo="1"' });
Ic.forEach(function (Pc, Qc) { Wa(sc, tc, mc + Qc * (Ec + Bc), nc + Dc, vc, Pc, Kc); });
if (Mc && lc.notaBaixo) sc.texto(mc + 1, nc + Dc + Ac + 3.4, Mc, Gc.minimo, { cor: u }); else if (Mc) sc.texto(mc + Oc.w - 1, nc + Hc * 0.9, Mc, Gc.minimo, { al: "D", cor: u });
return Oc;
}
function sb(lc) {
var mc = lc.C.par, nc = lc.M, oc = gb(lc.calc, lc.opcoes), pc = lc.sit, qc = [];
qc.push("Nunca alterar o andaime sem comunicação prévia ao responsável técnico; qualquer problema na montagem → consultar para revisão do projeto.");
qc.push("Todas as medidas em milímetros e níveis em metros, salvo indicação. Não medir no desenho.");
qc.push(oc.q == null ? { t: "Carga de trabalho admissível: [CARGA DE SERVIÇO - definir no cálculo] por piso (NBR 6494 3.1.4). Não empilhar material.", cor: u }
: "Carga de trabalho admissível: " + p(oc.q, 2) + " kN/m² (" + p(oc.kgf, 0) + " kgf/m²) por piso, " + fb(oc.pisos) + " (NBR 6494 3.1.4). Não empilhar material.");
qc.push("Montagem e desmontagem por trabalhadores capacitados, com SPIQ, ferramentas amarradas e área isolada e sinalizada (NR-18 18.12.6); nunca um montador só (NBR 6494 3.3.5).");
qc.push("Uso somente após o registro formal de liberação assinado (NR-18 18.12.4) e cartão verde no acesso.");
if (lc.C.multi) {
qc.push("Andaime multidirecional (linha " + lc.C.linha + "): peças de catálogo do locador; travessa encaixada em cada nó por cunha batida até o fim (nós a cada 0,50 m); pino trava em toda emenda de poste; nunca trocar peça por tubo comum.");
qc.push("Guarda-corpo: travessão a " + p(lc.C.gd.g, 2) + " m e intermediário a " + p(lc.C.gd.it, 2) + " m do piso, rodapé de " + p(lc.C.gd.rd, 2) + " m (NR-18 18.12.15.2); montar o do nível de cima antes de estender os postes.");
} else qc.push("Andaime tipo " + k(lc.opcoes.tipo || "tubo-roll") + ": tubo Ø48,3 x " + p(e() && e().CATALOGO ? e().CATALOGO.tubo.paredeNominalMm : 3, 1) + " mm, abraçadeiras forjadas/prensadas conforme catálogo do locador.");
qc.push("Ancoragens conforme planta, no máximo 6,00 m entre si e uma a cada 36 m² (NBR 6494 4.5.2); não retirar ancoragem antes de desmontar o levante de cima.");
if (!pc.liberado) qc.push({ t: "ANDAIME NÃO LIBERADO (" + pc.motivo + "). Não montar nem usar até o responsável técnico corrigir o projeto e refazer o cálculo.", cor: u });
var rc = j(Ya(lc.calc).c && Ya(lc.calc).c.pendencias);
if (rc.length) qc.push({ t: "Pendências do cálculo para o responsável técnico: ver " + (lc.compacto ? "o quadro COMO LIBERAR" : "AND-05 / memorial") + " (" + rc.length + ").", cor: u });
qc.push("Marca CONFIRMAR PELO RESPONSÁVEL TÉCNICO em valores de fonte secundária (peso e capacidade de peça de locador, apostilas).");
var sc = Object.keys(I()).map(function (xc) { return xc + " " + I()[xc]; }).join("; ") + ".";
var tc = kb(lc);
if (lc.compacto) tc = tc.filter(function (xc) { return /^(Dimensões|Vãos|Peso)/.test(xc[0]) || (!(lc.sit.pendencias && lc.sit.pendencias.length) && /^(Vento|Apoio)/.test(xc[0])); });
var uc = tc.map(function (xc) { var yc = lb(xc); return (xc[1] && typeof xc[1] === "object") ? { t: xc[0] + ": " + yc, cor: xc[1].cor } : xc[0] + ": " + yc; });
var vc = lc.compacto ? [F.normas.map(function (xc) { return xc.replace(/\.$/, ""); }).join("; ") + "."] : F.normas;
var wc = [{ titulo: "NOTAS GERAIS", itens: qc, numerar: true }, { titulo: "NORMAS UTILIZADAS", itens: vc, numerar: !lc.compacto }, { titulo: "MARCAS DAS PEÇAS", itens: [sc], numerar: false },
{ titulo: "DADOS DO PROJETO", itens: uc, numerar: false }];
if (lc.compacto && pc.pendencias && pc.pendencias.length) wc.push({ titulo: "COMO LIBERAR (PENDÊNCIAS DO RT)", numerar: true, itens: pc.pendencias.map(function (xc) { return { t: xc.campo + " - " + xc.norma, cor: u }; }) });
return wc;
}
function tb(lc, mc, nc, oc) {
var pc = nc.area.x, qc = nc.area.y, rc = nc.area.w, sc = 7.4;
var tc = mc.T.titulo; while (tc > mc.T.nota && c().largTexto(oc, tc) > rc - 6) tc -= 0.1;
lc.ret(pc, qc, rc, sc, "MET-PEND");
lc.texto(pc + rc / 2, qc + sc / 2, oc, tc, { al: "C", meio: true, cor: u, peso: 0.2, attr: ' data-faixa="' + (/^PENDENTE/.test(oc) ? "pendente" : "nao-liberado") + '"' });
return sc + 2;
}
function ub(lc) { if (lc.length <= 1) return [lc.slice()]; var mc = []; lc.forEach(function (nc, oc) { ub(lc.slice(0, oc).concat(lc.slice(oc + 1))).forEach(function (pc) { mc.push([nc].concat(pc)); }); }); return mc; }
function vb(lc, mc, nc, oc) {
var pc = null, qc = Object.keys(lc);
ub(qc).forEach(function (rc) {
for (var sc = 0; sc < (1 << (rc.length - 1)); sc++) {
var tc = [[rc[0]]], uc;
for (uc = 1; uc < rc.length; uc++) { if (sc & (1 << (uc - 1))) tc.push([rc[uc]]); else tc[tc.length - 1].push(rc[uc]); }
var vc = true, wc = 0, xc = 0;
tc.forEach(function (zc) {
var Ac = (zc.length - 1) * oc, Bc = 0; zc.forEach(function (Cc) { Ac += lc[Cc].w; Bc = Math.max(Bc, lc[Cc].h); });
if (Ac > mc + 1e-6) vc = false; wc += Bc; xc = Math.max(xc, Ac);
});
wc += (tc.length - 1) * oc;
if (!vc || wc > nc + 1e-6) continue;
var yc = wc + tc.length * 2 + (mc - xc) * 0.05;
if (!pc || yc < pc.score) pc = { rows: tc, score: yc, h: wc };
}
});
return pc;
}
function wb(lc, mc, nc, oc) {
var pc = {}, qc = Math.max(0, nc.h - lc.h), rc = oc + Math.min(14, qc / Math.max(1, lc.rows.length)), sc = nc.y;
lc.rows.forEach(function (tc) {
var uc = 0, vc = 0; tc.forEach(function (zc) { uc += mc[zc].w; vc = Math.max(vc, mc[zc].h); });
var wc = Math.max(0, nc.w - uc - (tc.length - 1) * oc), xc = oc + Math.min(30, tc.length > 1 ? wc / (tc.length - 1) : 0), yc = nc.x + (tc.length > 1 ? 0 : Math.min(20, wc / 2));
tc.forEach(function (zc) { pc[zc] = [yc, sc]; yc += mc[zc].w + xc; });
sc += vc + rc;
});
return pc;
}
function xb() { return [25, 50, 75, 100].concat(F.escalasExtra); }
function yb(lc) {
var mc = lc.geo, nc = { x: mc.area.x, y: mc.area.y, w: mc.area.w, h: mc.area.h };
if (!lc.sit.liberado) { var oc = tb(lc.D, lc.E, mc, lc.sit.faixa); nc.y += oc; nc.h -= oc; }
return nc;
}
function zb(lc, mc, nc, oc, pc, qc) {
var rc = new la(lc, mc, nc, oc, pc, qc);
if (rc.tipo === "planta") pa(lc, rc); else if (rc.tipo === "corte") Kb(lc, rc, qc); else na(lc, rc);
lc.vistas.push(rc);
return rc;
}
function Ab(lc, mc, nc) {
var oc = 5, pc = xb(), qc, rc = null;
for (qc = 0; qc < pc.length; qc++) {
var sc = 1000 / pc[qc], tc = nc(sc);
for (var uc = 0; uc < tc.length; uc++) {
var vc = vb(tc[uc], mc.w, mc.h, oc);
if (vc) return { esc: pc[qc], s: sc, blocos: tc[uc], lay: vc, pos: wb(vc, tc[uc], mc, oc) };
}
rc = { esc: pc[qc], s: sc, variantes: tc };
}
return null;
}
function Bb(lc) {
var mc = U(Math.atan(1 / Math.SQRT2), false), nc = 1e9, oc = -1e9, pc = 1e9, qc = -1e9;
lc.tubos.forEach(function (rc) { [rc.a, rc.b].forEach(function (sc) { var tc = mc(sc); nc = Math.min(nc, tc[0]); oc = Math.max(oc, tc[0]); pc = Math.min(pc, tc[1]); qc = Math.max(qc, tc[1]); }); });
return isFinite(nc) && qc > pc ? (oc - nc) / (qc - pc) : 1;
}
function Cb(lc, mc, nc, oc, pc) {
var qc = null; lc.rows.forEach(function (wc) { if (wc.indexOf("iso") >= 0) qc = wc; });
if (!qc) return;
var rc = qc.filter(function (wc) { return wc !== "iso"; }), sc = 0, tc = 0;
rc.forEach(function (wc) { sc += mc[wc].w; tc = Math.max(tc, mc[wc].h); });
var uc = nc.w - sc - oc * (qc.length - 1), vc = Math.max(0, nc.h - lc.h);
mc.iso.h = Math.max(mc.iso.h, tc) + vc;
mc.iso.w = Math.max(mc.iso.w, Math.min(uc, pc * (mc.iso.h - 23) + 14));
lc.h += vc; lc.esticado = true;
}
function Db(lc, mc, nc, oc) {
var pc = lc.E.T, qc = c(), rc = lc.blocosNotas, sc = 5, tc = (mc.w - 2 * sc) / 3, uc = [pc.nota, pc.nota * 0.92, pc.nota * 0.84, pc.minimo], vc, wc = null;
function xc(Dc) {
var Ec = [], Fc = Dc * 1.5;
rc.forEach(function (Gc) {
Ec.push({ tipo: "t", txt: Gc.titulo, h: Fc * 0.76 + Fc * 0.55 + 1.2, hq: Fc });
j(Gc.itens).forEach(function (Hc, Ic) {
var Jc = (Hc && typeof Hc === "object") ? Hc : { t: k(Hc) }, Kc = Gc.numerar ? (Ic + 1) + "- " : "- ", Lc = qc.largTexto(Kc, Dc), Mc = qc.quebrar(Jc.t, Dc, tc - Lc);
Ec.push({ tipo: "i", pre: Kc, rec: Lc, ls: Mc, cor: Jc.cor, h: Mc.length * Dc * 1.42 + 0.7, f: Dc });
});
Ec.push({ tipo: "g", h: 2.5 });
});
return Ec;
}
function yc(Dc, Ec) {
var Fc = [[]], Gc = [0];
Dc.forEach(function (Hc, Ic) {
var Jc = Fc.length - 1, Kc = Dc[Ic + 1], Lc = Hc.h + (Hc.tipo === "t" && Kc ? Kc.h : 0);
if (Gc[Jc] + Lc > Ec && Jc < 2 && Gc[Jc] > 0) { Fc.push([]); Gc.push(0); Jc++; }
if (Hc.tipo === "g" && !Gc[Jc]) return;
Fc[Jc].push(Hc); Gc[Jc] += Hc.h;
});
return { cols: Fc, h: Math.max.apply(null, Gc) };
}
for (vc = 0; vc < uc.length; vc++) {
var zc = xc(uc[vc]), Ac = zc.reduce(function (Dc, Ec) { return Dc + Ec.h; }, 0), Bc = null;
for (var Cc = Ac / 3; Cc <= Ac / 3 + 40; Cc += 2) { Bc = yc(zc, Cc); if (Bc.cols.length <= 3 && Bc.h <= Cc + 20) break; }
wc = { f: uc[vc], h: Bc.h, cols: Bc.cols }; if (Bc.h <= 66 && Bc.cols.length <= 3) break;
}
if (nc) wc.cols.forEach(function (Dc, Ec) {
var Fc = mc.x + Ec * (tc + sc), Gc = oc;
Dc.forEach(function (Hc) {
if (Hc.tipo === "t") Eb(lc.D, Fc, Gc + Hc.hq * 0.76, Hc.txt, Hc.hq, 0.28);
else if (Hc.tipo === "i") { lc.D.texto(Fc, Gc + Hc.f * 0.76, Hc.pre, Hc.f, { cor: Hc.cor }); Hc.ls.forEach(function (Ic, Jc) { lc.D.texto(Fc + Hc.rec, Gc + Hc.f * 0.76 + Jc * Hc.f * 1.42, Ic, Hc.f, { cor: Hc.cor }); }); }
Gc += Hc.h;
});
});
return wc;
}
function Eb(lc, mc, nc, oc, pc, qc) { lc.texto(mc, nc, oc, pc, { peso: qc }); } function Fb(lc) {
var mc = yb(lc), nc = lc.C, oc = 4;
var pc = Bb(nc), qc = Db(lc, mc, false), rc = qc.h + oc, sc = { x: mc.x, y: mc.y, w: mc.w, h: mc.h - rc };
var tc = Ab(lc, sc, function (yc) {
return [{ frontal: ka("frontal", nc, yc), lateral: ka("lateral", nc, yc), planta: ka("planta", nc, yc), iso: { w: Math.max(70, Math.min(150, pc * 62 + 14)), h: 85 } }];
});
if (!tc) { lc.avisos.push("Nenhuma escala de [25…500] coube na A3: o andaime é grande para uma folha só."); return { escala: "INDICADA" }; }
Cb(tc.lay, tc.blocos, sc, 5, pc);
tc.pos = wb(tc.lay, tc.blocos, sc, 5);
var uc = tc.pos, vc = tc.s, wc = tc.blocos;
["frontal", "lateral", "planta"].forEach(function (yc) { zb(lc, yc, uc[yc][0], uc[yc][1], vc); });
var xc = xa(lc, uc.iso[0], uc.iso[1], wc.iso.w, wc.iso.h, "ISOMÉTRICO", {});
ta(lc);
Db(lc, mc, true, mc.y + mc.h - qc.h);
Gb(lc, mc, qc.h);
lc.escalaVista = tc.esc; lc.isoInfo = xc;
return { escala: "1:" + tc.esc };
}
function Gb(lc, mc, nc) { lc.D.linha(mc.x, mc.y + mc.h - nc - 2.5, mc.x + mc.w, mc.y + mc.h - nc - 2.5, "MET-FINA"); }
function Hb(lc, mc, nc) {
var oc = nc.coluna, pc = nc.carimbo, qc = oc.x + 3, rc = oc.y + 4, sc = oc.w - 6, tc = pb.reduce(function (zc, Ac) { return zc + Ac[1]; }, 0), uc = sc / tc, vc = mc.E.T.minimo;
var wc = { D: lc, E: mc.E, C: mc.C, lista: mc.lista, tabela: mc.tabela, modelo: mc.modelo, notaBaixo: true }, xc = rb(wc, qc, rc, uc, 1, true, vc);
lc.linha(oc.x, oc.y, oc.x, pc.y, "MET-MOLDURA");
rb(wc, qc, rc, uc, 1, false, vc);
var yc = rc + xc.h + 4;
(mc.naColuna || []).forEach(function (zc) { yc += Xa(lc, mc.E, qc, yc, sc, zc.titulo, zc.itens, { h: mc.fonteColuna, hq: mc.fonteColuna * 1.5, numerar: zc.numerar }) + 3; });
return xc.h <= pc.y - 3 - rc;
}
function Ib(lc, mc, nc, oc, pc, qc, rc) {
var sc = mc.coluna, tc = mc.carimbo, uc = sc.w - 6, vc = pb.reduce(function (Ec, Fc) { return Ec + Fc[1]; }, 0), wc = nc.T;
var xc = { D: null, E: nc, C: oc, lista: pc, tabela: qc, modelo: rc, notaBaixo: true }, yc = rb(xc, 0, 0, uc / vc, 1, true, wc.minimo), zc = tc.y - 3 - (sc.y + 4 + yc.h) - 4;
var Ac = lc.filter(function (Ec) { return Ec.titulo === "NORMAS UTILIZADAS" || Ec.titulo === "MARCAS DAS PEÇAS"; }), Bc = [wc.nota * 0.84, wc.minimo], Cc;
for (Cc = 0; Cc < Bc.length; Cc++) {
var Dc = 0; Ac.forEach(function (Ec) { Dc += Xa(null, nc, 0, 0, uc, Ec.titulo, Ec.itens, { h: Bc[Cc], hq: Bc[Cc] * 1.5, numerar: Ec.numerar }) + 3; });
if (Dc <= zc) return { naColuna: Ac, fonte: Bc[Cc] };
}
return { naColuna: [], fonte: wc.minimo };
}
function Jb(lc) { return Math.abs(lc.b[0] - lc.a[0]) > 0.05; }
function Kb(lc, mc, nc) {
var oc = mc.C, pc = lc.D, qc = mc.s, rc = lc.E.T, sc = nc.sc, tc = nc.win[0], uc = nc.win[1], vc = 0.0483, wc = mc.x0, xc = mc.x0 + mc.e.bw;
function yc(Kc) { return mc.H(Kc); } function zc(Kc) { return mc.V(Kc); }
function Ac(Kc) { return Kc >= tc - 1e-6 && Kc <= uc + 1e-6; }
pc.linha(wc - 6, zc(0), xc + 6, zc(0), "MET-PRINCIPAL");
ba(pc, [[wc - 6, zc(0)], [xc + 6, zc(0)], [xc + 6, zc(0) + 4.5], [wc - 6, zc(0) + 4.5]], 1.7);
var Bc = yc(0), Cc = Math.min(12, 0.30 * qc);
pc.ret(Bc - Cc, zc(oc.yMax), Cc, zc(0) - zc(oc.yMax), "MET-PRINCIPAL"); ba(pc, [[Bc - Cc, zc(oc.yMax)], [Bc, zc(oc.yMax)], [Bc, zc(0)], [Bc - Cc, zc(0)]], 1.9);
pc.texto(Bc - Cc / 2, zc(oc.yMax * 0.5), "FACE DA ESTRUTURA EXISTENTE", rc.nota * 0.9, { al: "C", rot: -90, meio: true });
oc.calcos.forEach(function (Kc) { if (Kc.torre || !Ac(Kc.pos[0])) return; var Lc = yc(Kc.pos[2]), Mc = Math.max(Kc.larg * qc, 1), Nc = Math.max(Kc.esp * qc, 0.6); pc.ret(Lc - Mc / 2, zc(Kc.esp), Mc, Nc, "MET-SECUNDARIO"); ba(pc, [[Lc - Mc / 2, zc(Kc.esp)], [Lc + Mc / 2, zc(Kc.esp)], [Lc + Mc / 2, zc(Kc.esp) + Nc], [Lc - Mc / 2, zc(Kc.esp) + Nc]], 1.2); });
oc.bases.forEach(function (Kc) {
if (Kc.torre || !Ac(Kc.pos[0])) return; var Lc = yc(Kc.pos[2]), Mc = (oc.multi ? 0.15 : 0.12) * qc, Nc = Kc.y0; pc.ret(Lc - Mc / 2, zc(Nc + 0.008), Mc, Math.max(0.008 * qc, 0.5), "MET-PRINCIPAL");
if (oc.multi) { ha(lc, oc, pc, Lc, Kc, qc, zc, function () {}); return; }
pc.linha(Lc - 0.012 * qc, zc(Nc + 0.008), Lc - 0.012 * qc, zc(Nc + Kc.h), "MET-FINA"); pc.linha(Lc + 0.012 * qc, zc(Nc + 0.008), Lc + 0.012 * qc, zc(Nc + Kc.h), "MET-FINA");
});
oc.tubos.forEach(function (Kc) {
if (Kc.torre) return;
var Lc = Kc.a[1], Mc = Kc.b[1], Nc = Kc.a[2], Oc = Kc.b[2];
if (Kc.papel === "montante" || Kc.papel === "posteGuarda") {
if (!Ac(Kc.a[0])) return;
var Pc = yc(Nc); pc.linha(Pc - vc / 2 * qc, zc(Lc), Pc - vc / 2 * qc, zc(Mc), "MET-SECUNDARIO"); pc.linha(Pc + vc / 2 * qc, zc(Lc), Pc + vc / 2 * qc, zc(Mc), "MET-SECUNDARIO"); return;
}
if (!Jb(Kc)) {
if (!Ac(Kc.a[0])) return;
if (Kc.papel === "diagonalTransv") { pc.linha(yc(Nc), zc(Lc), yc(Oc), zc(Mc), "MET-SECUNDARIO"); return; }
var Qc = vc / 2 * qc; pc.linha(yc(Nc), zc(Lc) - Qc, yc(Oc), zc(Mc) - Qc, "MET-SECUNDARIO"); pc.linha(yc(Nc), zc(Lc) + Qc, yc(Oc), zc(Mc) + Qc, "MET-SECUNDARIO");
if (Kc.papel === "ancoragem") { var Rc = yc(Math.min(Nc, Oc)); pc.circ(Rc, zc(Lc), Math.max(1.0, 0.03 * qc), "MET-FINA"); pc.linha(Rc - 2.2, zc(Lc), Rc + 2.2, zc(Lc), "MET-FINA"); }
return;
}
var Sc = Math.min(Kc.a[0], Kc.b[0]), Tc = Math.max(Kc.a[0], Kc.b[0]); if (sc < Sc - 1e-6 || sc > Tc + 1e-6) return;
var Uc = (sc - Kc.a[0]) / (Kc.b[0] - Kc.a[0]), Vc = Lc + (Mc - Lc) * Uc, Wc = Nc + (Oc - Nc) * Uc, Xc = Math.max(vc / 2 * qc, 0.7), Yc = yc(Wc), Zc = zc(Vc);
pc.circ(Yc, Zc, Xc, "MET-PRINCIPAL"); pc.ponto(Yc, Zc, Xc * 0.75);
});
if (oc.multi) oc.nos.forEach(function (Kc) { if (!Ac(Kc.p[0])) return; ga(pc, yc(Kc.p[2]), zc(Kc.p[1]), oc.linha, qc); });
var Dc = null;
oc.pranchas.forEach(function (Kc) {
if (Kc.torre) return;
var Lc = Math.min(Kc.a[0], Kc.b[0]), Mc = Math.max(Kc.a[0], Kc.b[0]); if (sc < Lc - 1e-6 || sc > Mc + 1e-6) return;
var Nc = Kc.a[2] - Kc.larg / 2, Oc = Kc.a[2] + Kc.larg / 2, Pc = Math.max(Kc.esp * qc, 0.6), Qc = yc(Nc), Rc = yc(Oc), Sc = zc(Kc.yTopo);
pc.ret(Qc, Sc, Rc - Qc, Pc, "MET-SECUNDARIO");
if (Kc.tipo === "alcapao") { pc.linha(Qc, Sc, Rc, Sc + Pc, "MET-FINA"); pc.linha(Qc, Sc + Pc, Rc, Sc, "MET-FINA"); } else fa(oc, pc, [[Qc, Sc], [Rc, Sc], [Rc, Sc + Pc], [Qc, Sc + Pc]], 1.1);
});
oc.rodapes.forEach(function (Kc) {
var Lc = Math.min(Kc.a[0], Kc.b[0]), Mc = Math.max(Kc.a[0], Kc.b[0]); if (sc < Lc - 1e-6 || sc > Mc + 1e-6) return;
var Nc = yc(Kc.a[2] - Kc.esp / 2), Oc = yc(Kc.a[2] + Kc.esp / 2), Pc = zc(Kc.yTopo), Qc = Math.max(Kc.alt * qc, 0.8); pc.ret(Nc, Pc, Math.max(Oc - Nc, 0.8), Qc, "MET-SECUNDARIO"); fa(oc, pc, [[Nc, Pc], [Nc + Math.max(Oc - Nc, 0.8), Pc], [Nc + Math.max(Oc - Nc, 0.8), Pc + Qc], [Nc, Pc + Qc]], 1.0);
});
var Ec = -1e9; oc.ysPostes.forEach(function (Kc) { Ec = Math.max(Ec, Kc); });
if (lc.modelo.tela && lc.modelo.tela.area > 0) { var Fc = oc.yPisos[0], Gc = oc.telaY ? oc.telaY.y1 : oc.yTopo + i(lc.modelo.tela.altura, 2); pc.linha(yc(Ec + 0.03), zc(Fc), yc(Ec + 0.03), zc(Gc), "MET-OCULTA"); pc.texto(yc(Ec + 0.03) + 2.2, zc((Fc + Gc) / 2), "TELA", rc.nota * 0.9, { rot: -90, al: "C", meio: true }); }
if (nc.tag === "BB") oc.acessos.forEach(function (Kc) {
if (Kc.torre) return;
var Lc = yc(Kc.a[2]), Mc = yc(Kc.b[2]), Nc = zc(Kc.a[1]), Oc = zc(Kc.b[1]), Pc = Math.max(2, Kc.nDegraus || 10), Qc = Mc - Lc, Rc = Oc - Nc, Sc = n(Qc, Rc) || 1, Tc = -Rc / Sc, Uc = Qc / Sc;
pc.linha(Lc, Nc, Mc, Oc, "MET-PRINCIPAL");
for (var Vc = 1; Vc < Pc; Vc++) { var Wc = Vc / Pc; pc.linha(Lc + Qc * Wc - Tc * 1.4, Nc + Rc * Wc - Uc * 1.4, Lc + Qc * Wc + Tc * 1.4, Nc + Rc * Wc + Uc * 1.4, "MET-FINA"); }
});
var Hc = pc.sg.length; oa(lc, mc); mc.cotaSg = pc.sg.slice(Hc);
if (nc.tag === "BB") {
var Ic = oc.yPisos[0], Jc = oc.acessos.filter(function (Kc) { return !Kc.torre; })[0];
pc.texto(xc - 1, zc(Ic) - 3, oc.multi ? (Jc && Jc.incorporada ? "ALÇAPÃO COM ESCADA" : "ESCADA EXTERNA") : "PORTINHOLA", rc.nota * 0.9, { al: "D" });
}
ma(lc, mc, nc.titulo || "CORTE");
}
function Lb(lc, mc, nc) {
var oc = lc.D, pc = lc.E.T, qc = mc.V(mc.C.box.z0) - 7, rc = mc.V(mc.C.box.z1) + 7;
nc.forEach(function (sc) {
var tc = mc.H(sc.sc);
oc.linha(tc, qc, tc, rc, "MET-OCULTA");
[[qc, 1], [rc, -1]].forEach(function (uc) {
oc.linha(tc, uc[0], tc + 4.5, uc[0], "MET-PRINCIPAL"); oc.linha(tc + 4.5, uc[0], tc + 2.7, uc[0] - 1.1 * uc[1], "MET-PRINCIPAL"); oc.linha(tc + 4.5, uc[0], tc + 2.7, uc[0] + 1.1 * uc[1], "MET-PRINCIPAL");
oc.texto(tc - 2.4, uc[0] + (uc[1] > 0 ? -1.0 : 3.6), sc.letra, pc.nota * 1.3, { al: "D", peso: 0.28 });
});
});
}
function Mb(lc, mc, nc) {
var oc = [], pc = {};
mc.forEach(function (tc) { if (oc.indexOf(tc.grupo) < 0) { oc.push(tc.grupo); pc[tc.grupo] = tc.escalas; } j(tc.mais).forEach(function (uc) { if (oc.indexOf(uc.grupo) < 0) { oc.push(uc.grupo); pc[uc.grupo] = uc.escalas; } }); });
var qc = null, rc = {};
function sc(tc) {
if (tc === oc.length) {
var uc = {}, vc = 0, wc = {}; oc.forEach(function (Cc) { wc[Cc] = 1000 / rc[Cc]; });
mc.forEach(function (Cc) { var Dc = wc[Cc.grupo], Ec = Cc.ext(Dc, wc); uc[Cc.nome] = { w: Ec.w, h: Ec.h, e: Ec, s: Dc, esc: rc[Cc.grupo], S: wc, soma: Ec.soma == null ? Ec.w * Ec.h : Ec.soma }; vc += uc[Cc.nome].soma; });
var xc = vc / (lc.w * lc.h), yc = 0; oc.forEach(function (Cc) { if (Cc !== "q") yc += 1000 / rc[Cc]; });
var zc = xc >= 0.62, Ac = qc && qc.oc >= 0.62;
if (qc && (Ac ? !(zc && yc > qc.somaS + 1e-9) : (zc ? false : xc <= qc.oc + 1e-9))) return;
var Bc = vb(uc, lc.w, lc.h, nc); if (!Bc) return;
qc = { oc: xc, blocos: uc, lay: Bc, esc: JSON.parse(JSON.stringify(rc)), somaS: yc };
return;
}
pc[oc[tc]].forEach(function (Cc) { rc[oc[tc]] = Cc; sc(tc + 1); });
}
sc(0);
if (qc) qc.pos = wb(qc.lay, qc.blocos, lc, nc);
return qc;
}
var Nb = [20, 25, 50, 75, 100, 125, 150, 200, 250, 300, 400, 500], Ob = [20, 25];
var Pb = [20, 25, 30, 40, 50, 75, 100, 125, 150, 200, 250, 300, 400, 500];
function Qb(lc, mc) {
var nc = lc.xsPostes.slice(), oc = mc.acessos.filter(function (uc) { return !uc.torre && uc.tipo === "escada"; })[0], pc = oc && mc === lc ? (oc.a[0] + oc.b[0]) / 2 : null, qc = null, rc;
for (rc = 0; rc + 1 < nc.length; rc++) { var sc = (nc[rc] + nc[rc + 1]) / 2, tc = pc == null ? -Math.abs(sc - (nc[0] + nc[nc.length - 1]) / 2) : Math.abs(sc - pc); if (!qc || tc > qc.d + 1e-9) qc = { d: tc, sc: sc, w1: nc[rc + 1] }; }
return qc ? { sc: qc.sc, win: [qc.sc, qc.w1 + 0.30] } : { sc: (lc.box.x0 + lc.box.x1) / 2, win: [lc.box.x0, lc.box.x1] };
}
function Rb(lc, mc) {
var nc = lc.xsPostes.slice(), oc = lc.acessos.filter(function (uc) { return !uc.torre && uc.tipo === "escada"; })[0], pc = 0, qc;
if (!oc) return { sc: mc.sc, win: mc.win.slice() };
var rc = lc.yPisos[0], sc = (rc - oc.a[1]) / ((oc.b[1] - oc.a[1]) || 1), tc = oc.a[0] + (oc.b[0] - oc.a[0]) * sc;
for (qc = 0; qc + 1 < nc.length; qc++) if (tc >= nc[qc] - 1e-6 && tc <= nc[qc + 1] + 1e-6) pc = qc;
return { sc: tc, win: [tc - 0.05, (nc[pc + 1] != null ? nc[pc + 1] : tc) + 0.30] };
}
function Sb(lc) {
var mc = null; j(lc.modelo.acessos).forEach(function (nc) { if (!mc && nc.tipo === "escada") mc = nc; });
if (!mc || !mc.trecho) return lc.C;
return Q(lc.modelo, lc.lista, mc.trecho);
}
function Tb(lc, mc, nc, oc, pc, qc) { (lc.rets = lc.rets || []).push({ nome: qc, x: mc, y: nc, w: oc, h: pc }); }
function Ub(lc) {
var mc = lc.C, nc = mc.par, oc = lc.M, pc = [], qc = mc.yPisos.slice(), rc, sc = 0;
if (mc.multi) {
pc.push(["Chão (apoio do calço)", { t: "+0,00", al: "D" }, "-", "calço de madeira + base regulável (até 0,25) + peça base"]);
pc.push(["1º nó do poste", { t: r(i((lc.modelo.vertical || {}).y0, 0)).replace("m", ""), al: "D" }, "-", "nós de roseta a cada " + p(i((lc.modelo.vertical || {}).passo, 0.5), 2) + " m"]);
} else pc.push(["Apoio (topo do calço)", { t: "+0,00", al: "D" }, "-", "base regulável sobre calço de madeira"]);
for (rc = 0; rc < qc.length; rc++) { pc.push(["Piso " + (rc + 1) + (rc === qc.length - 1 ? " (topo)" : ""), { t: r(qc[rc]).replace("m", ""), al: "D" }, { t: p(qc[rc] - sc, 2), al: "D" }, "travessão em " + r(qc[rc] + mc.gd.g).replace("m", "")]); sc = qc[rc]; }
pc.push([mc.multi ? "Topo do poste / tela" : "Topo do montante / tela", { t: r(mc.yMax).replace("m", ""), al: "D" }, "-", lc.modelo.tela && lc.modelo.tela.area > 0 ? "tela até 2,00 m acima do último piso" : "sem tela"]);
var tc;
if (mc.multi) {
tc = [["Afastamento da face", p(i(nc.afastamento, 0.15), 2) + " m (eixo do poste interno)"], ["Módulo (entre eixos) / piso útil", p(i(oc.largura, 0), 2) + " m / " + p(i(oc.larguraUtil, 0), 2) + " m (pisos metálicos de 0,32 m)"],
["Guarda-corpo (travessão)", p(mc.gd.g, 2) + " m acima do piso (NR-18 18.12.15.2)"], ["Travessão intermediário", p(mc.gd.it, 2) + " m (NR-18 18.12.15.2)"], ["Rodapé metálico", p(mc.gd.rd, 2) + " m de encaixe, mínimo 0,15 m (NR-18 18.9.4.2 c)"]];
tc.push(lc.modelo.par && lc.modelo.par.acesso === "escada" ? ["Acesso", "escada externa Ø48 × 2,00 m por levante, ultrapassa o piso em 1,00 m (NR-18 18.12.14)"] : ["Acesso", "alçapão com escada incorporada em cada nível, alternados (M02 p.18; NR-18 18.12.14)"]);
} else {
tc = [["Afastamento da face", p(i(nc.afastamento, 0.2), 2) + " m (eixo do montante interno)"], ["Largura do piso de trabalho", p(i(oc.largura, 0), 2) + " m"], ["Guarda-corpo (travessão)", p(i(nc.guarda, 1.2), 2) + " m acima do piso (NR-18 18.9.4.2 a)"], ["Travessão intermediário", p(i(nc.intermediaria, 0.7), 2) + " m (18.9.4.2 b)"], ["Rodapé", p(i(nc.rodape, 0.2), 2) + " m, mínimo 0,15 m (18.9.4.2 c)"]];
var uc = lc.modelo.acessoInfo; if (uc && uc.modo === "escada") tc.push(["Escada de mão", "um lance por levante, 75°, ultrapassa o piso em ≥ 1,00 m; portinhola 0,60 m (18.8.6.13; 18.12.14)"]);
}
return { rows: pc, medidas: tc };
}
function Vb(lc, mc, nc, oc, pc) {
var qc = lc.E, rc = qc.T, sc = lc.D, tc = Ub(lc), uc = rc.tabela * oc, vc = rc.tabelaCab * oc, wc = oc, xc = rc.nota * 1.15, yc = 0, zc = 0;
var Ac = [["NÍVEL", 54], [["COTA", "(m)"], 22, "D"], [["LEVANTE", "(m)"], 24, "D"], ["OBSERVAÇÃO", 86]].map(function (Ic) { return { t: Ic[0], w: Ic[1] * wc, al: Ic[2] || "E" }; });
var Bc = [["MEDIDA", 62], ["VALOR / REGRA", 124]].map(function (Ic) { return { t: Ic[0], w: Ic[1] * wc, al: "E" }; });
var Cc = Wa(null, qc, 0, 0, Ac, tc.rows, { medir: true, fs: uc, fsc: vc }), Dc = Wa(null, qc, 0, 0, Bc, tc.medidas, { medir: true, fs: uc, fsc: vc });
var Ec = { w: Math.max(Cc.w, Dc.w), h: xc * 1.5 + 1 + Cc.h + 6 + xc * 1.5 + 1 + Dc.h };
if (pc) return Ec;
sc.texto(mc, nc + xc * 0.9, "QUADRO DE NÍVEIS DOS CORTES", xc, { peso: 0.2 }); var Fc = nc + xc * 1.5 + 1; var Gc = Wa(sc, qc, mc, Fc, Ac, tc.rows, { fs: uc, fsc: vc });
var Hc = Fc + Gc.h + 6; sc.texto(mc, Hc + xc * 0.9, "MEDIDAS E REGRAS MOSTRADAS NOS CORTES", xc, { peso: 0.2 }); Wa(sc, qc, mc, Hc + xc * 1.5 + 1, Bc, tc.medidas, { fs: uc, fsc: vc });
return Ec;
}
var Wb = ["Hachura a 45°: madeira cortada pelo plano (pranchão, rodapé) e a face da estrutura existente.", "Círculo cheio: tubo cortado pelo plano (longitudinal, travessão, intermediário, diagonal da fachada).",
"Linhas duplas: tubo visto no pórtico logo atrás do plano de corte (pontalete, transversal, ancoragem).", "Quadrado com diagonais: portinhola (alçapão) do piso; os banzos da escada ficam verticais porque ela se inclina ao longo do andaime.",
"Linha tracejada: tela de proteção, da 1ª plataforma até 2,00 m acima da última (NR-18 18.12.15).", "Níveis em m (+0,00 = apoio sobre o calço); demais cotas em mm. Corte A-A no vão corrente; corte B-B no vão de acesso (planta: marcas A e B)."];
var Xb = ["Hachura a 45°: calço de madeira e a face da estrutura existente (corte).", "Círculo com cruz: nó de roseta no poste, a cada 0,50 m (estribo: quadrado com ponto).",
"Círculo cheio: travessa / guarda-corpo cortado pelo plano; linhas duplas: tubo visto no pórtico atrás do plano.", "Piso e rodapé METÁLICOS: contorno com a dobra no meio (sem a hachura da madeira); na planta o piso leva hachura CRUZADA.",
"Linha tracejada: tela de proteção, da 1ª plataforma até 2,00 m acima da última (NR-18 18.12.15.1).", "Níveis em m (+0,00 = chão); demais cotas em mm. Corte A-A no vão corrente; corte B-B no vão de acesso (planta: marcas A e B)."];
function Yb(lc, mc, nc, oc) {
var pc = lc.E.T, qc = c(), rc = pc.nota * 1.15, sc = 188, tc = 6, uc = [[], [], []], vc = [0, 0, 0], wc;
(lc.C.multi ? Xb : Wb).forEach(function (zc, Ac) { var Bc = Ac % 3, Cc = qc.quebrar((Ac + 1) + "- " + zc, rc, sc); uc[Bc].push(Cc); vc[Bc] += Cc.length * rc * 1.42 + 1.6; });
var xc = Math.max.apply(null, vc) + rc * 2.2, yc = 3 * sc + 2 * tc;
if (oc) return { w: yc, h: xc };
lc.D.texto(mc, nc + rc * 0.9, "CONVENÇÕES DOS CORTES", rc * 1.2, { peso: 0.2 });
uc.forEach(function (zc, Ac) { var Bc = nc + rc * 2.2; zc.forEach(function (Cc) { Cc.forEach(function (Dc) { lc.D.texto(mc + Ac * (sc + tc), Bc + rc * 0.76, Dc, rc); Bc += rc * 1.42; }); Bc += 1.6; }); });
return { w: yc, h: xc };
}
function Zb(lc) {
var mc = yb(lc), nc = lc.C, oc = Sb(lc), pc = Qb(nc, oc), qc = Rb(oc, pc);
var rc = [100], sc = {}; rc.forEach(function (Cc) { sc[Cc] = Vb(lc, 0, 0, 100 / Cc, true); });
var tc = [{ nome: "comp", grupo: "p", escalas: Nb, mais: [{ grupo: "q", escalas: rc }], ext: function (Cc, Dc) { var Ec = ka("planta", nc, Cc), Fc = sc[Math.round(1000 / Dc.q)]; return { w: Math.max(Ec.w, Fc.w + 6), h: Ec.h + 4 + Fc.h + 6, ep: Ec, eq: Fc, soma: Ec.w * Ec.h + (Fc.w + 6) * (Fc.h + 6) }; } },
{ nome: "corteAA", grupo: "c", escalas: Ob, ext: function (Cc) { return ka("corte", nc, Cc); } },
{ nome: "corteBB", grupo: "c", escalas: Ob, ext: function (Cc) { return ka("corte", oc, Cc); } },
{ nome: "legenda", grupo: "l", escalas: [100], ext: function () { var Cc = Yb(lc, 0, 0, true); return { w: Cc.w + 4, h: Cc.h + 4 }; } }];
var uc = Mb(mc, tc, 5);
if (!uc) { lc.avisos.push("Nenhuma combinação de escalas coube a planta e os cortes na A1: o andaime é maior que a folha."); return { escala: "INDICADA" }; }
Yb(lc, uc.pos.legenda[0] + 2, uc.pos.legenda[1] + 2, false); Tb(lc, uc.pos.legenda[0], uc.pos.legenda[1], uc.blocos.legenda.w, uc.blocos.legenda.h, "legenda");
var vc = uc.blocos.comp, wc = uc.pos.comp[0], xc = uc.pos.comp[1], yc = vc.S.p, zc = vc.S.q;
var Ac = zb(lc, "planta", wc, xc, yc);
zb(lc, "corteAA", uc.pos.corteAA[0], uc.pos.corteAA[1], uc.blocos.corteAA.s, { tipo: "corte", tag: "AA", C: nc, sc: pc.sc, win: pc.win, titulo: "CORTE A-A (VÃO CORRENTE)" });
zb(lc, "corteBB", uc.pos.corteBB[0], uc.pos.corteBB[1], uc.blocos.corteBB.s, { tipo: "corte", tag: "BB", C: oc, sc: qc.sc, win: qc.win, titulo: "CORTE B-B (VÃO DE ACESSO)" });
var Bc = xc + vc.e.ep.h + 4; Vb(lc, wc + 3, Bc + 3, 100 / Math.round(1000 / zc), false);
Lb(lc, Ac, [{ sc: pc.sc, letra: "A" }].concat(oc === nc ? [{ sc: qc.sc, letra: "B" }] : []));
Tb(lc, wc, xc, vc.e.ep.w, vc.e.ep.h, "planta"); Tb(lc, wc, Bc, vc.e.eq.w + 6, vc.e.eq.h + 6, "quadro");
["corteAA", "corteBB"].forEach(function (Cc) { Tb(lc, uc.pos[Cc][0], uc.pos[Cc][1], uc.blocos[Cc].w, uc.blocos[Cc].h, Cc); });
ta(lc);
lc.escalaVista = uc.esc.p;
lc.escalas = { planta: uc.esc.p, cortes: uc.esc.c };
return { escala: "1:" + uc.esc.p + " / 1:" + uc.esc.c };
}
function _b(lc) {
var mc = yb(lc), nc = lc.C, oc = !!(lc.modelo.par && lc.modelo.par.fechado), pc = j(lc.modelo.trechos).length, qc = oc || pc > 1, rc = [], sc = [];
if (qc) j(lc.modelo.trechos).forEach(function (uc, vc) {
var wc = vc === 0 ? nc : Q(lc.modelo, lc.lista, vc);
sc.push({ nome: "face" + vc, tipo: "frontal", C: wc, titulo: "ELEVAÇÃO - FACE " + (vc + 1) + (oc ? " (EXTERNA)" : "") });
});
else {
sc.push({ nome: "frontal", tipo: "frontal", C: nc, titulo: "ELEVAÇÃO FRONTAL (EXTERNA)" });
sc.push({ nome: "posterior", tipo: "frontal", C: nc, flip: true, titulo: "ELEVAÇÃO POSTERIOR (LADO DA FACE)" });
sc.push({ nome: "latE", tipo: "lateral", C: nc, titulo: "ELEVAÇÃO LATERAL - CABECEIRA INICIAL" });
sc.push({ nome: "latD", tipo: "lateral", C: nc, flip: true, titulo: "ELEVAÇÃO LATERAL - CABECEIRA FINAL" });
}
sc.forEach(function (uc) { rc.push({ nome: uc.nome, grupo: "v", escalas: w ? Pb : Nb, ext: function (vc) { return ka(uc.tipo, uc.C, vc); } }); });
var tc = Mb(mc, rc, 5);
if (!tc) { lc.avisos.push("Nenhuma escala coube as elevações na A1: o andaime é maior que a folha."); return { escala: "INDICADA" }; }
sc.forEach(function (uc) { var vc = tc.blocos[uc.nome]; zb(lc, uc.nome, tc.pos[uc.nome][0], tc.pos[uc.nome][1], vc.s, { tipo: uc.tipo, C: uc.C, flip: uc.flip, titulo: uc.titulo }); Tb(lc, tc.pos[uc.nome][0], tc.pos[uc.nome][1], vc.w, vc.h, uc.nome); });
ta(lc);
lc.escalaVista = tc.esc.v; lc.escalas = { elevacoes: tc.esc.v };
return { escala: "1:" + tc.esc.v };
}
function $b(lc) {
var mc = yb(lc), nc = 4, oc = Ua().length, pc = Math.ceil(oc / nc), qc = 140, rc = mc.h - pc * qc - 6, sc = lc.E, tc = sc.T, uc = lc.D, vc = c(), wc = 6;
var xc = Bb(lc.C), yc = 22, zc = Math.min(mc.w * 0.62, Math.max(mc.w * 0.42, xc * (rc - 23 - 2 * yc) + 2 * yc));
var Ac = xa(lc, mc.x, mc.y, zc, rc, "ISOMÉTRICO - SEM ESCALA", { vista: true, pad: yc });
lc.isoInfo = Ac; Tb(lc, mc.x, mc.y, zc, rc, "iso");
var Bc = {}, Cc = [];
lc.lista.forEach(function (Mc) { var Nc = nb(Mc); if (!Nc) return; if (!Bc[Nc]) { Bc[Nc] = { itens: [], qtd: 0 }; Cc.push(Nc); } Bc[Nc].itens.push(Mc.item); Bc[Nc].qtd += Mc.qtd; });
var Dc = mc.x + zc + wc, Ec = mc.w - zc - wc, Fc = tc.tabela, Gc = tc.nota * 1.15;
var Hc = [{ t: "MARCA", w: Ec * 0.12, al: "E" }, { t: "PEÇA", w: Ec * 0.40, al: "E" }, { t: "BALÕES (ITENS)", w: Ec * 0.34, al: "E" }, { t: ["QNT.", "TOTAL"], w: Ec * 0.14, al: "D" }];
var Ic = Cc.map(function (Mc) { return [Mc, I()[Mc] || "", Bc[Mc].itens.join(", "), { t: String(Bc[Mc].qtd), al: "D" }]; });
uc.texto(Dc, mc.y + Gc * 0.9, "MARCAS DAS PEÇAS E OS BALÕES DO ISOMÉTRICO", Gc, { peso: 0.2 });
var Jc = Wa(uc, sc, Dc, mc.y + Gc * 1.5 + 1, Hc, Ic, { fs: Fc });
var Kc = mc.y + Gc * 1.5 + 1 + Jc.h + 4, Lc = vc.quebrar("O balão leva o número do ITEM da relação de peças (AND-04). Os itens que ficam atrás de outras peças no isométrico têm o balão nas elevações (AND-02) ou na planta (AND-01).", tc.nota, Ec);
Lc.forEach(function (Mc, Nc) { uc.texto(Dc, Kc + tc.nota * 0.9 + Nc * tc.nota * 1.42, Mc, tc.nota); });
Tb(lc, Dc, mc.y, Ec, Gc * 1.5 + 1 + Jc.h + 4 + Lc.length * tc.nota * 1.42, "marcas");
Va(lc, [mc.x, mc.y + rc + 6, mc.w, mc.h - rc - 6], nc);
Tb(lc, mc.x, mc.y + rc + 6, mc.w, mc.h - rc - 6, "detalhes");
ta(lc);
return { escala: "S/ESC - 1:5 / 1:10 / 1:30" };
}
function ac(lc) {
var mc = {}, nc = [], oc = 0, pc = false;
lc.forEach(function (qc) {
if (qc.cod === "tela") return;
var rc = qc.cod === "tubo" ? "Tubos (" + qc.peca + ")" : qc.peca; rc = qc.cod === "tubo" ? "Tubos de aço (pontaletes, longitudinais, transversais, diagonais, amarração)" : rc;
if (!mc[rc]) { mc[rc] = { nome: rc, qtd: 0, kg: 0, sem: false }; nc.push(rc); }
mc[rc].qtd += qc.qtd; if (qc.pesoTotal == null) mc[rc].sem = true; else { mc[rc].kg += qc.pesoTotal; oc += qc.pesoTotal; }
if (qc.pesoTotal == null) pc = true;
});
return { linhas: nc.map(function (qc) { return mc[qc]; }), total: oc, semPeso: pc };
}
function bc(lc, mc) {
var nc = Ya(lc).c, oc = j(nc && nc.forcasAncoragem);
if (!oc.length && nc && nc.caminho && j(nc.caminho.ancoragens).length) {
var pc = nc.parametros && nc.parametros.capAncoragem, qc = {}; j(mc && mc.ancoragens).forEach(function (rc) { qc[rc.id] = rc.nivel; });
return nc.caminho.ancoragens.map(function (rc) { return { id: rc.id, nivel: rc.topo ? "topo" : String(qc[rc.id] != null ? qc[rc.id] : "-"), y: rc.y, kN: rc.F_kN, kgf: rc.F_kN * 101.9716, uso: pc ? rc.F_kN / pc : 0 }; });
}
return oc.map(function (rc) { return { id: rc.id, nivel: rc.topo ? "topo" : String(rc.nivel), y: rc.y, kN: rc.F_kN, kgf: rc.F_kgf, uso: rc.uso }; });
}
function cc(lc, mc) {
var nc = lc.modelo, oc = lc.yPisos, pc = {}, qc = [], rc;
mc.forEach(function (xc) { var yc = xc.cod + "|" + (xc.comp == null ? "" : xc.comp.toFixed(2)) + "|"; pc[yc + (xc.refCatalogo || "")] = xc.pesoUnit; pc[yc] = xc.pesoUnit; });
function sc(xc, yc, zc) { var Ac = xc + "|" + (yc == null ? "" : yc.toFixed(2)) + "|"; return pc[Ac + (zc || "")] != null ? pc[Ac + (zc || "")] : pc[Ac]; }
for (rc = 0; rc <= oc.length; rc++) qc.push({ pecas: 0, kg: 0, sem: false });
function tc(xc) { var yc = 0; for (var zc = 0; zc < oc.length; zc++) if (oc[zc] <= xc + 1e-6) yc = zc + 1; return yc; }
function uc(xc, yc, zc, Ac, Bc) { var Cc = sc(yc, zc, Ac); qc[xc].pecas += Bc; if (Cc == null) qc[xc].sem = true; else qc[xc].kg += Cc * Bc; }
j(nc.barras).forEach(function (xc) { if (xc.papel === "ancoragem") return;
uc(xc.papel === "guarda" || xc.papel === "intermediaria" ? (xc.nivel != null ? tc(Math.min(xc.a[1], xc.b[1]) - 0.01) : 0) : tc(Math.min(xc.a[1], xc.b[1])), xc.cod, xc.L, xc.codCat, 1); });
j(nc.pranchas).forEach(function (xc) { uc(tc(xc.yTopo), xc.tipo === "alcapao" ? "pisoAlcapao" : "piso", xc.L, xc.codCat, 1); });
j(nc.rodapes).forEach(function (xc) { uc(tc(xc.yTopo - xc.alt), "rodape", xc.L, xc.codCat, 1); });
j(nc.bases).forEach(function (xc) { uc(0, xc.cod, null, "", 1); uc(0, "pecaBase", null, "", 1); });
j(nc.calcos).forEach(function (xc) { uc(0, "calco", 0.5, "", 1); });
var vc = qc.map(function (xc, yc) { return { titulo: yc === 0 ? "APOIO E 1º NÓ (calço, base, peça base, travessas niveladas)" : "NÍVEL " + yc + " (piso +" + p(oc[yc - 1], 2) + ")", totalPecas: xc.pecas, pesoKg: xc.kg, sem: xc.sem }; });
var wc = { titulo: "ANCORAGENS, PINOS TRAVA E ESCADAS EXTERNAS", totalPecas: 0, pesoKg: 0, sem: false };
mc.forEach(function (xc) { if (["ganchoCurto", "ganchoLongo", "tuboAnc", "abracFixa", "olhal", "chumbador", "escadaExterna", "emenda"].indexOf(xc.cod) < 0) return; wc.totalPecas += xc.qtd; if (xc.pesoTotal == null) wc.sem = true; else wc.pesoKg += xc.pesoTotal; });
vc.push(wc);
return vc;
}
function dc(lc) {
var mc = yb(lc), nc = lc.E, oc = nc.T, pc = lc.D, qc = 8, rc = c(), sc = ac(lc.lista), tc = eb(lc.calc), uc = bc(lc.calc, lc.modelo), vc = lc.plano;
var wc = lc.C.multi ? cc(lc.C, lc.lista) : j(vc.passos).filter(function (Dc) { return /^(levante|apoio|bases|tela|torre)/.test(Dc.id) && Dc.totalPecas != null; });
function xc(Dc, Ec, Fc, Gc, Hc) {
var Ic = oc.tabela * Ec, Jc = oc.tabelaCab * Ec, Kc = Ec, Lc = { w1: 0, h1: 0, w2: 0, h2: 0, w3: 0, h3: 0, ok: true }, Mc = oc.quadro;
function Nc(Cd) { return Cd.map(function (Dd) { return { t: Dd[0], w: Dd[1] * Kc, al: Dd[2] || "E" }; }); }
var Oc = { fs: Ic, fsc: Jc };
var Pc = rb(lc, Gc, Hc, Dc, lc.kRel || 1, !Fc, oc.tabela * Dc); Lc.w1 = Pc.w; Lc.h1 = Pc.h;
var Qc = Gc + Pc.w + qc, Rc = Hc, Sc = 0;
var Tc = Nc([["PEÇA", 78], ["QNT.", 13, "D"], [["PESO", "(kg)"], 22, "D"], ["%", 11, "D"]]);
var Uc = sc.linhas.map(function (Cd) { return [Cd.nome.length > 44 ? Cd.nome.slice(0, 41) + "..." : Cd.nome, { t: String(Cd.qtd), al: "D" }, { t: Cd.sem && !Cd.kg ? "sem fonte" : p(Cd.kg, 1) + (Cd.sem ? "+" : ""), al: "D", cor: Cd.sem ? u : undefined }, { t: sc.total > 0 ? p(Cd.kg / sc.total * 100, 1) : "-", al: "D" }]; });
Uc.push({ total: ["TOTAL (peças com peso de fonte)", { t: String(sc.linhas.reduce(function (Cd, Dd) { return Cd + Dd.qtd; }, 0)), al: "D" }, { t: p(sc.total, 1), al: "D" }, { t: "100", al: "D" }] });
var Vc = Nc([["PASSO / LEVANTE", 92], [["PEÇAS", "(un)"], 20, "D"], [["PESO", "(kg)"], 24, "D"]]), Wc = 0, Xc = 0;
var Yc = wc.map(function (Cd) { Wc += Cd.totalPecas; Xc += Cd.pesoKg; return [Cd.titulo, { t: String(Cd.totalPecas), al: "D" }, { t: p(Cd.pesoKg, 1) + (Cd.sem ? "+" : ""), al: "D", cor: Cd.sem ? u : undefined }]; });
Yc.push({ total: ["TOTAL MONTADO", { t: String(Wc), al: "D" }, { t: p(Xc, 1), al: "D" }] });
var Zc = Nc([["BASE", 22], ["MONT.", 18], [["SERV.", "(kN)"], 20, "D"], [["SERV.", "(kgf)"], 22, "D"], [["ELU", "(kN)"], 20, "D"], [["ELU", "(kgf)"], 22, "D"]]);
var _c = tc.map(function (Cd) { return [Cd.base, Cd.poste, { t: Cd.servico_kN, al: "D" }, { t: Cd.servico_kgf, al: "D" }, { t: Cd.elu_kN, al: "D" }, { t: Cd.elu_kgf, al: "D" }]; });
var $c = [["RESUMO DE PESOS POR TIPO DE PEÇA", Tc, Uc]], ad = oc.nota * 1.15;
$c.forEach(function (Cd) {
if (Fc) pc.texto(Qc, Rc + ad * 0.9, Cd[0], ad, { peso: 0.2 }); Rc += ad * 1.5 + 1;
var Dd = Wa(Fc ? pc : null, nc, Qc, Rc, Cd[1], Cd[2], Fc ? Oc : { medir: true, fs: Ic, fsc: Jc }); Rc += Dd.h + 5; Lc.w2 = Math.max(Lc.w2, Dd.w);
});
var bd = Zc.reduce(function (Cd, Dd) { return Cd + Dd.w; }, 0);
if (Fc) pc.texto(Qc, Rc + ad * 0.9, "REAÇÕES NAS BASES (SERVIÇO E ELU)", ad, { peso: 0.2 }); Rc += ad * 1.5 + 1;
if (_c.length) {
var cd = 1, dd = _c.length, ed = Wa(null, nc, 0, 0, Zc, _c, { medir: true, fs: Ic, fsc: Jc }).h, fd = mc.y + mc.h - Rc - 8;
while (ed > fd && cd < 4) { cd++; dd = Math.ceil(_c.length / cd); ed = Wa(null, nc, 0, 0, Zc, _c.slice(0, dd), { medir: true, fs: Ic, fsc: Jc }).h; }
if (ed > fd) Lc.ok = false;
for (var gd = 0; gd < cd; gd++) { var hd = Wa(Fc ? pc : null, nc, Qc + gd * (bd + 2), Rc, Zc, _c.slice(gd * dd, (gd + 1) * dd), Fc ? Oc : { medir: true, fs: Ic, fsc: Jc }); if (gd === 0) Rc += hd.h + 2; }
Lc.w2 = Math.max(Lc.w2, cd * bd + (cd - 1) * 2);
var id = tc.reduce(function (Cd, Dd) { return Dd.kN > Cd.kN ? Dd : Cd; }, tc[0]), jd = rc.quebrar("Reação máxima de serviço: " + id.servico_kN + " kN (" + id.servico_kgf + " kgf) na base " + id.base + "; " + tc.length + " bases.", Ic, Math.max(Lc.w2, 60));
jd.forEach(function (Cd, Dd) { if (Fc) pc.texto(Qc, Rc + Ic * 0.9 + Dd * Ic * 1.42, Cd, Ic); }); Rc += jd.length * Ic * 1.42 + Ic;
} else { if (Fc) pc.texto(Qc, Rc + oc.nota, "Sem reações calculadas (cálculo não executado).", oc.nota, { cor: u }); Rc += oc.nota * 2.5; }
Lc.h2 = Rc - Hc; if (Rc > mc.y + mc.h + 1e-6) Lc.ok = false;
var kd = Qc + Lc.w2 + qc, ld = Hc, md = Nc([["PONTO", 24], ["NÍVEL", 20], [["COTA", "(m)"], 20, "D"], [["F SERV.", "(kN)"], 24, "D"], [["F SERV.", "(kgf)"], 24, "D"], ["USO", 18, "D"]]);
if (Fc) pc.texto(kd, ld + ad * 0.9, lc.C.multi ? "PESOS POR NÍVEL DE NÓ (ORDEM DE MONTAGEM)" : "PESOS POR LEVANTE (ORDEM DE MONTAGEM)", ad, { peso: 0.2 }); ld += ad * 1.5 + 1;
var nd = Wa(Fc ? pc : null, nc, kd, ld, Vc, Yc, Fc ? Oc : { medir: true, fs: Ic, fsc: Jc }); ld += nd.h + 5; Lc.w3 = Math.max(Lc.w3, nd.w);
if (Fc) pc.texto(kd, ld + ad * 0.9, "FORÇAS NAS ANCORAGENS (SERVIÇO, POR PONTO)", ad, { peso: 0.2 }); ld += ad * 1.5 + 1;
var od = md.reduce(function (Cd, Dd) { return Cd + Dd.w; }, 0);
if (uc.length) {
var pd = uc.map(function (Cd) { return [Cd.id, Cd.nivel, { t: p(Cd.y, 2), al: "D" }, { t: p(Cd.kN, 2), al: "D" }, { t: p(Cd.kgf, 0), al: "D" }, { t: p(Math.min(Cd.uso, 99.99) * 100, 0) + " %", al: "D", cor: Cd.uso > 1 ? u : undefined }]; });
var qd = 1, rd = pd.length, sd = Wa(null, nc, 0, 0, md, pd, { medir: true, fs: Ic, fsc: Jc }).h, td = mc.y + mc.h * 0.55 - ld;
while (sd > td && qd < 3) { qd++; rd = Math.ceil(pd.length / qd); sd = Wa(null, nc, 0, 0, md, pd.slice(0, rd), { medir: true, fs: Ic, fsc: Jc }).h; }
var ud = null; for (var vd = 0; vd < qd; vd++) { var wd = Wa(Fc ? pc : null, nc, kd + vd * (od + 2), ld, md, pd.slice(vd * rd, (vd + 1) * rd), Fc ? Oc : { medir: true, fs: Ic, fsc: Jc }); if (vd === 0) ud = wd; }
ld += ud.h + 3; Lc.w3 = Math.max(Lc.w3, qd * od + (qd - 1) * 2);
var xd = uc.reduce(function (Cd, Dd) { return Dd.kN > Cd.kN ? Dd : Cd; }, uc[0]), yd = rc.quebrar("Maior força de serviço: " + p(xd.kN, 2) + " kN (" + p(xd.kgf, 0) + " kgf) no ponto " + xd.id + "; " + uc.length + " pontos. Capacidade: confirmar pelo RT.", Ic, Math.max(Lc.w3, 60));
yd.forEach(function (Cd, Dd) { if (Fc) pc.texto(kd, ld + Ic * 0.9 + Dd * Ic * 1.42, Cd, Ic); }); ld += yd.length * Ic * 1.42 + Ic;
} else {
var zd = rc.quebrar("NÃO VERIFICADO: informe V0 e a capacidade da ancoragem; sem isso o sistema não dá a força por ponto.", oc.nota * Dc, od); if (Fc) zd.forEach(function (Cd, Dd) { pc.texto(kd, ld + oc.nota * Dc + Dd * oc.nota * Dc * 1.4, Cd, oc.nota * Dc, { cor: u }); }); ld += zd.length * oc.nota * Dc * 1.4 + 3; Lc.w3 = Math.max(Lc.w3, od);
}
ld += 3;
if (Fc) pc.texto(kd, ld + ad * 0.9, "PLANO DE MONTAGEM (RESUMO)", ad, { peso: 0.2 }); ld += ad * 1.5 + 1;
var Ad = oc.nota * Dc, Bd = Math.max(Lc.w3, od);
if (lc.C.multi && !j(vc.passos).length) { rc.quebrar("Sequência de montagem do multidirecional: ver o plano de montagem do sistema (Documentos) - base, postes desencontrados, pisos, guarda-corpo do nível de cima, diagonais, ancoragens e alçapões (M02 8.1-8.6).", Ad, Bd - 2).forEach(function (Cd) { if (Fc) pc.texto(kd, ld + Ad * 0.76, Cd, Ad, { cor: u }); ld += Ad * 1.42; }); }
j(vc.passos).forEach(function (Cd) {
var Dd = rc.quebrar(Cd.n + ". " + Cd.titulo.toUpperCase() + (Cd.totalPecas ? " (" + Cd.totalPecas + " peças, " + p(Cd.pesoKg, 1) + " kg)" : ""), Ad, Bd - 2);
Dd.forEach(function (Ed) { if (Fc) pc.texto(kd, ld + Ad * 0.76, Ed, Ad); ld += Ad * 1.42; }); ld += 1.4;
});
j(vc.desmontagem && vc.desmontagem.avisos).slice(0, 1).forEach(function (Cd) { rc.quebrar(Cd.replace(/^⚠\s*/, ""), Ad, Bd - 2).forEach(function (Dd) { if (Fc) pc.texto(kd, ld + Ad * 0.76, Dd, Ad, { cor: u }); ld += Ad * 1.42; }); });
Lc.w3 = Math.max(Lc.w3, od); Lc.h3 = ld - Hc;
if (ld > mc.y + mc.h + 1e-6 || Lc.h1 > mc.h + 1e-6) Lc.ok = false;
if (Lc.w1 + Lc.w2 + Lc.w3 + 2 * qc > mc.w + 1e-6) Lc.ok = false;
return Lc;
}
var yc = 1, zc = 1, Ac = null, Bc = null;
[1, 2].forEach(function (Dc) {
[1.0, 0.85, 0.7, 0.6, 0.5].forEach(function (Ec) {
lc.wfRel = Ec; lc.kRel = Dc;
var Fc = xc(1, 1, false, 0, 0); if (!Fc.ok) return;
var Gc = Fc.w1 * Fc.h1 + Fc.w2 * Fc.h2 + Fc.w3 * Fc.h3; if (!Bc || Gc > Bc.ar + 1e-6) Bc = { ar: Gc, wf: Ec, kr: Dc, m: Fc };
});
});
if (Bc) { lc.wfRel = Bc.wf; lc.kRel = Bc.kr; Ac = Bc.m; } else { lc.wfRel = 0.5; lc.kRel = 2; Ac = xc(1, 1, false, 0, 0); lc.avisos.push("As tabelas da AND-04 não couberam por extenso na letra do padrão: ver a lista de locação e o memorial."); }
var Cc = xc(yc, zc, true, mc.x, mc.y);
Tb(lc, mc.x, mc.y, Cc.w1, Cc.h1, "relacao"); Tb(lc, mc.x + Cc.w1 + qc, mc.y, Cc.w2, Cc.h2, "pesos-reacoes"); Tb(lc, mc.x + Cc.w1 + Cc.w2 + 2 * qc, mc.y, Cc.w3, Cc.h3, "ancoragens-plano");
lc.escalas = { tabelas: 1, colunasRelacao: lc.wfRel };
return { escala: "S/ESC" };
}
function ec(lc) {
var mc = yb(lc), nc = lc.E, oc = nc.T, pc = lc.D, qc = 8, rc = c(), sc = mc.w, tc = Math.min(232, sc * 0.36), uc = sc - tc - qc, vc = mc.x + tc + qc;
var wc = db(lc.calc), xc = kb(lc), yc = Ya(lc.calc).c;
var zc = 54, Ac = mc.h - zc - qc;
var Bc = ["Resistência do solo, da laje ou do piso onde o andaime apoia (depende de dado do local).", "Resistência da estrutura onde os olhais são fixados e ensaio de arrancamento em campo.", "Estado real do material do locador (certificados, inspeção de recebimento).", "Montagem em campo: prumo, esquadro, torque e travamentos (checklist antes da liberação)."];
j(yc && yc.naoVerificado).forEach(function (pd) { if (Bc.indexOf(pd) < 0) Bc.push(pd); });
wc.forEach(function (pd) { if (pd.estado === "nao_verificado") Bc.push("Não verificado: " + pd.peca + "."); });
var Cc = []; j(yc && yc.pendencias).forEach(function (pd) { Cc.push(pd); }); j(lc.modelo.pendencias).forEach(function (pd) { if (Cc.indexOf(pd) < 0) Cc.push(pd); });
var Dc = {}; j(yc && yc.verificacoes).forEach(function (pd) { j(pd.confirmarRT).forEach(function (qd) { Dc[qd] = 1; }); });
if (Object.keys(Dc).length) Cc.push("Confirmar pelo responsável técnico: " + Object.keys(Dc).join("; ") + ".");
if (!yc) Cc.push("Cálculo não executado: nenhuma verificação foi feita - NÃO LIBERAR.");
var Ec = [oc.tabela, oc.minimo], Fc, Gc = oc.minimo, Hc = null;
for (Fc = 0; Fc < Ec.length; Fc++) {
Gc = Ec[Fc];
var Ic = [{ t: "DADO", w: 62 }, { t: "VALOR", w: tc - 62 }], Jc = Wa(null, nc, 0, 0, Ic, xc.map(function (pd) { return [pd[0], pd[1]]; }), { medir: true, fs: Gc }).h + oc.quadro * 1.4;
var Kc = Xa(null, nc, 0, 0, tc, "O QUE NÃO FOI VERIFICADO", Bc, { h: Gc }), Lc = Xa(null, nc, 0, 0, tc, "PENDÊNCIAS PARA O RESPONSÁVEL TÉCNICO", Cc.map(function (pd) { return { t: pd, cor: u }; }), { h: Gc });
if (Jc + Kc + Lc + 8 <= Ac) { Hc = { f: Gc, colsD: Ic }; break; }
}
if (!Hc) { Hc = { f: oc.minimo, colsD: [{ t: "DADO", w: 62 }, { t: "VALOR", w: tc - 62 }] }; lc.avisos.push("O memorial resumido da AND-05 não coube por extenso com a letra mínima do padrão: ver o memorial completo."); }
Gc = Hc.f;
var Mc = mc.y;
pc.texto(mc.x, Mc + oc.quadro * 0.76, "DADOS DO PROJETO", oc.quadro, { peso: 0.28 }); Mc += oc.quadro * 1.4;
var Nc = Wa(pc, nc, mc.x, Mc, Hc.colsD, xc.map(function (pd) { return [pd[0], pd[1]]; }), { fs: Gc }); Mc += Nc.h + 6;
Mc += Xa(pc, nc, mc.x, Mc, tc, "O QUE NÃO FOI VERIFICADO", Bc, { h: Gc }) + 5;
Xa(pc, nc, mc.x, Mc, tc, "PENDÊNCIAS PARA O RESPONSÁVEL TÉCNICO", Cc.map(function (pd) { return { t: pd, cor: u }; }), { h: Gc });
Tb(lc, mc.x, mc.y, tc, Ac, "dados");
var Oc = uc / 231, Pc = [["PEÇA / VERIFICAÇÃO", 78], ["ESFORÇO SOLICITANTE", 62], ["RESISTÊNCIA", 55], ["USO", 14], ["SITUAÇÃO", 22]].map(function (pd) { return { t: pd[0], w: pd[1] * Oc, al: "E" }; });
var Qc = wc.map(function (pd) { return [pd.peca, pd.esforco, pd.resistencia, { t: pd.uso, al: "D" }, { t: pd.situacao, cor: pd.estado === "ok" ? v : (pd.estado === "atencao" ? "#a05a00" : u) }]; });
var Rc = mc.y;
pc.texto(vc, Rc + oc.quadro * 0.76, "QUADRO DE VERIFICAÇÕES (MEMORIAL DE CÁLCULO RESUMIDO)", oc.quadro, { peso: 0.28 }); Rc += oc.quadro * 1.4;
if (!wc.length) { pc.texto(vc, Rc + oc.nota, "CÁLCULO NÃO EXECUTADO - nenhuma verificação foi feita. NÃO LIBERAR.", oc.nota, { cor: u }); Rc += oc.nota * 2.5; }
else { var Sc = Gc; var Tc = Wa(pc, nc, vc, Rc, Pc, Qc, { fs: Sc }); Rc += Tc.h + 5; }
var Uc = Rc, Vc = uc * 0.5 - qc / 2, Wc = vc + uc * 0.5 + qc / 2, Xc = lc.sit.pendencias || [];
pc.texto(vc, Uc + oc.quadro * 0.76, "COMO LIBERAR O ANDAIME", oc.quadro, { peso: 0.28, attr: ' data-titulo="1"' });
var Yc = Vc / 285, Zc = [["Nº", 9], ["PENDÊNCIA (O QUE FALTA)", 108], ["CAMPO A PREENCHER", 80], ["ITEM DA NORMA", 70], ["FEITO", 18]].map(function (pd) { return { t: pd[0], w: pd[1] * Yc, al: pd[0] === "Nº" || pd[0] === "FEITO" ? "C" : "E" }; });
var _c = Xc.map(function (pd, qd) { return [{ t: String(qd + 1), al: "C" }, { t: pd.texto, cor: u }, pd.campo, pd.norma, { t: "[   ]", al: "C" }]; });
if (!_c.length) _c.push([{ t: "-", al: "C" }, "Nenhuma pendência aberta do cálculo.", "-", "-", { t: "", al: "C" }]);
_c.push([{ t: String(_c.length + 1), al: "C" }, "Refazer o cálculo com os dados acima e conferir que nenhuma verificação falha nem fica NÃO VERIFICADA.", "reemitir as pranchas em revisão nova (R01…)", "NR-18 18.12.2; NBR 6494 3.1.4", { t: "[   ]", al: "C" }]);
_c.push([{ t: String(_c.length + 1), al: "C" }, "Registro formal de liberação assinado e cartão verde no acesso.", "campo LIBERAÇÃO DE USO (abaixo)", "NR-18 18.12.4", { t: "[   ]", al: "C" }]);
var $c = Uc + oc.quadro * 1.4, ad = Wa(pc, nc, vc, $c, Zc, _c, { fs: Gc });
var bd = lc.checklist, cd = j(bd.itens).filter(function (pd) { return j(pd.momentos).indexOf("antes") >= 0; }), dd = [], ed = {};
cd.forEach(function (pd) { if (!ed[pd.grupo]) { ed[pd.grupo] = []; dd.push(pd.grupo); } ed[pd.grupo].push(pd); });
pc.texto(Wc, Uc + oc.quadro * 0.76, "CHECKLIST DE LIBERAÇÃO (ANTES DO 1º USO)", oc.quadro, { peso: 0.28 });
var fd = mc.y + Ac - (Uc + oc.quadro * 1.4), gd = oc.nota;
function hd(pd) { var qd = 0; dd.forEach(function (rd) { qd += pd * 1.6; ed[rd].forEach(function (sd) { qd += rc.quebrar(sd.texto, pd, Vc - 6).length * pd * 1.42 + 0.8; }); qd += 1.0; }); return qd; }
while (hd(gd) > fd && gd > oc.minimo) gd -= 0.1;
if (hd(gd) > fd) lc.avisos.push("O checklist não coube por extenso na folha AND-05: ver o checklist do sistema.");
var id = Uc + oc.quadro * 1.4;
dd.forEach(function (pd) {
if (id + gd * 1.6 > mc.y + Ac) return;
pc.texto(Wc, id + gd * 0.9, pd.toUpperCase(), gd, { peso: 0.16 }); id += gd * 1.6;
ed[pd].forEach(function (qd) { var rd = rc.quebrar(qd.texto, gd, Vc - 6); if (id + rd.length * gd * 1.42 > mc.y + Ac) return; pc.ret(Wc, id + 0.1, gd * 0.95, gd * 0.95, "MET-FINA"); rd.forEach(function (sd) { pc.texto(Wc + gd * 0.95 + 1.6, id + gd * 0.76, sd, gd); id += gd * 1.42; }); id += 0.8; });
id += 1.0;
});
Tb(lc, vc, mc.y, uc, Ac, "verificacoes-checklist");
var jd = mc.y + mc.h - zc, kd = (sc - 2 * qc) / 3, ld = lc.opcoes;
function md(pd, qd, rd, sd) {
pc.ret(pd, jd, kd, zc, "MET-TABELA"); pc.texto(pd + 2, jd + oc.nota * 1.05, qd, oc.nota * 1.0, { peso: 0.2 });
var td = kd / rd.length, ud = jd + oc.nota * 2.2;
rd.forEach(function (vd, wd) { pc.ret(pd + wd * td, ud, td, zc - oc.nota * 2.2, "MET-TABELA"); pc.texto(pd + wd * td + 1.2, ud + oc.nota * 0.95, vd, oc.minimo, {}); if (sd && sd[wd]) pc.texto(pd + wd * td + 1.2, ud + oc.nota * 2.8, sd[wd], oc.nota, {}); });
}
md(mc.x, "LIBERAÇÃO DE USO - REGISTRO FORMAL (NR-18 18.12.4)", ["NOME", "FUNÇÃO", "DATA", "ASSINATURA"], null);
md(mc.x + kd + qc, "RESPONSÁVEL TÉCNICO PELO PROJETO", ["NOME", "CREA / CAU", "ART Nº", "ASSINATURA"], [ld.responsavel ? k(ld.responsavel) : "", ld.registro ? k(ld.registro) : "", ld.art ? k(ld.art) : "", ""]);
var nd = mc.x + 2 * (kd + qc), od = zc / 3;
pc.ret(nd, jd, kd, zc, "MET-TABELA"); pc.texto(nd + 2, jd + oc.nota * 1.05, "CARTÃO DO ACESSO (A5 - NO PÉ DA ESCADA)", oc.nota * 1.0, { peso: 0.2 });
[["VERDE", "ANDAIME LIBERADO - uso com carga de serviço de " + (gb(lc.calc, ld).q == null ? "[definir]" : p(gb(lc.calc, ld).q, 2) + " kN/m²"), v], ["AMARELO", "ANDAIME INCOMPLETO - NÃO USAR (montagem em andamento)", "#a05a00"], ["VERMELHO", "ANDAIME EM DESMONTAGEM - NÃO USAR", u]].forEach(function (pd, qd) {
var rd = jd + oc.nota * 2.2 + qd * ((zc - oc.nota * 2.2) / 3); pc.ret(nd + 2, rd + 0.6, 12, (zc - oc.nota * 2.2) / 3 - 1.2, "MET-TABELA"); pc.texto(nd + 3.2, rd + (zc - oc.nota * 2.2) / 6, pd[0], oc.minimo, { meio: true, cor: pd[2] }); pc.texto(nd + 16, rd + (zc - oc.nota * 2.2) / 6, pd[1], oc.minimo, { meio: true });
});
Tb(lc, mc.x, jd, sc, zc, "liberacao");
return { escala: "S/ESC" };
}
function fc(lc, mc, nc, oc) {
var pc = w;
w = z(lc); y = {}; x = w ? String(lc.linha || (lc.par && lc.par.linha) || "roseta") : "roseta";
try { return gc(lc, mc, nc, oc); } finally { w = pc; }
}
function gc(lc, mc, nc, oc) {
oc = oc || {}; nc = nc || {};
var pc = [], qc = c(), rc = d(), sc = e(), tc = f();
if (!lc || !lc.ok) return { ok: false, folhas: [], avisos: [(lc && lc.erro) || "Sem modelo de andaime montado: não há pranchas para gerar."] };
if (!qc || !rc || !rc.carimboRA || !sc) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) ou do andaime não carregado."] };
var uc = sc.pecasLocacao(lc), vc = sc.tabelaLocacao(lc), wc = lc.medidas || {}, xc = ab(mc, lc);
var yc = i(wc.nVaos, 99) <= 3 && i(wc.nLevantes, 99) <= 3 && oc.jogo === "compacto";
var zc = yc ? "A3" : "A1", Ac = rc.geometria(zc, "paisagem", "RA"), Bc = M(oc.padrao), Cc = Q(lc, uc);
function Dc($c, ad, bd) { try { return $c(); } catch (cd) { if (!w) throw cd; pc.push(bd + " do multidirecional indisponível (js/andaimedocs.js): " + (cd && cd.message ? cd.message : cd)); return ad; } }
var Ec = nc.plano || (tc ? Dc(function () { return tc.planoMontagem(lc, lc.par); }, { passos: [], desmontagem: { avisos: [] } }, "Plano de montagem") : { passos: [], desmontagem: { avisos: [] } }),
Fc = nc.checklist || (tc ? Dc(function () { return tc.checklist(lc, lc.par, {}); }, { itens: [] }, "Checklist") : { itens: [] });
var Gc = k(oc.codigo).trim() || "ANDAIME", Hc = (k(oc.revisao).trim() || "R00").toUpperCase(), Ic = k(oc.data).trim() || t();
var Jc = oc.empresa, Kc = Jc && typeof Jc === "object" ? Jc : null, Lc = Hc.replace(/^R/i, "") || "00", Mc = qc.Desenho;
var Nc = yc ? [{ id: "andaime", fn: Fb, titulo: F.folhas.pequeno[0] }] : [
{ id: "planta-cortes", fn: Zb, titulo: F.folhas.grande[0] }, { id: "elevacoes", fn: _b, titulo: F.folhas.grande[1] },
{ id: "isometrico-detalhes", fn: $b, titulo: F.folhas.grande[2] }, { id: "tabelas", fn: dc, titulo: F.folhas.grande[3] },
{ id: "memorial-liberacao", fn: ec, titulo: F.folhas.grande[4] }];
if (xc.pendente && !xc.falhas.length && yc) xc.faixa = xc.faixa.replace("(ver AND-05)", "(ver as notas)");
var Oc = sb({ C: Cc, M: wc, calc: mc, opcoes: oc, sit: xc, modelo: lc, tabela: vc, compacto: yc }), Pc = yc ? Ib(Oc, Ac, Bc, Cc, uc, vc, lc) : { naColuna: [], fonte: 2.1 };
var Qc = Oc.filter(function ($c) { return Pc.naColuna.indexOf($c) < 0; });
var Rc = Nc.length, Sc = [], Tc = null, Uc = null, Vc = {}, Wc = [], Xc = [];
function Yc() { var $c = Ac.area, ad = xc.liberado ? 0 : 9.4; return { w: $c.w, h: $c.h - ad }; }
Nc.forEach(function ($c, ad) {
var bd = new Mc(Bc, oc.depurar ? [] : null), cd = { blocosNotas: Qc, naColuna: Pc.naColuna, fonteColuna: Pc.fonte, D: bd, E: Bc, C: Cc, geo: Ac, modelo: lc, lista: uc, tabela: vc, calc: mc, opcoes: oc, sit: xc, M: wc, avisos: pc, plano: Ec, checklist: Fc, vistas: [], baloes: {}, semBalao: [] };
var dd = {};
try { dd = $c.fn(cd) || {}; } catch (hd) { pc.push("Folha " + o(ad + 1) + " (" + $c.titulo + "): " + (hd && hd.message ? hd.message : String(hd)) + (hd && hd.stack ? " @ " + String(hd.stack).split("\n")[1] : "")); bd.texto(Ac.area.x + 10, Ac.area.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", Bc.T.titulo, { cor: u }); }
if (cd.escalaVista) Tc = cd.escalaVista; if (cd.isoInfo) Uc = cd.isoInfo;
Object.keys(cd.baloes || {}).forEach(function (hd) { Vc[hd] = cd.baloes[hd]; }); if (cd.vistas.length) Wc = Wc.concat(j(cd.semBalao));
var ed = Yc(), fd = 0; j(cd.rets).forEach(function (hd) { fd += hd.w * hd.h; });
var gd = yc || !cd.rets ? null : Math.round(fd / (ed.w * ed.h) * 1000) / 10; Xc.push({ id: $c.id, rotulo: o(ad + 1), pct: gd, rets: j(cd.rets).map(function (hd) { return { nome: hd.nome, x: hd.x, y: hd.y, w: hd.w, h: hd.h }; }), escalas: cd.escalas || null });
Sc.push({ def: $c, D: bd, c: cd, escala: dd.escala || "INDICADA", rotulo: o(ad + 1) });
});
Wc = uc.map(function ($c) { return $c.item; }).filter(function ($c) { return !Vc[$c]; });
if (Wc.length) pc.push("Itens da relação sem balão em nenhuma vista: " + Wc.join(", ") + ".");
var Zc = rc.normalizar({ id: "andaimepranchas", nome: w ? "Andaime multidirecional - projeto" : "Andaime tubo-roll - projeto", formato: zc, orientacao: "paisagem", origem: "andaime",
carimbo: { modelo: "RA", empresa: Kc ? "" : k(Jc), responsavel: k(oc.responsavel), registro: k(oc.registro), titulo: k(oc.tituloProfissional), obra: k(oc.obra), proprietario: k(oc.proprietario),
contratante: k(oc.contratante), local: k(oc.local), codigo: Gc, data: Ic, revisoes: [[Lc, k(oc.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO DE ANDAIME", Ic]] },
folhas: Sc.map(function ($c, ad) { return { id: $c.def.id, n: ad + 1, conteudo: $c.def.titulo, escala: $c.escala, numero: Gc + " " + Hc }; }) });
var _c = [];
Sc.forEach(function ($c, ad) {
var bd = new Mc(Bc, oc.depurar ? [] : null), cd = Zc.folhas[ad], dd = Ac.papel.w, ed = Ac.papel.h, fd = Ac.moldura;
bd.ret(fd.x, fd.y, fd.w, fd.h, "MET-MOLDURA");
if (yc) { if (!Hb(bd, $c.c, Ac)) pc.push("A relação de materiais não coube na coluna da direita com a letra mínima do padrão: conferir."); }
else if (!qc.colunaNotas(bd, Ac, ad === Rc - 1 ? Oc.filter(function (jd) { return jd.titulo !== "DADOS DO PROJETO"; }) : Oc) && ad === 0) pc.push("As notas não cabem na coluna da direita com a letra mínima do padrão: conferir.");
qc.carimbo(bd, Zc, cd, Ac, Kc, oc.logo || null, $c.rotulo + "/" + o(Rc));
var gd = (oc.codigo ? k(oc.codigo).trim() + "-" : "") + "AND-" + $c.rotulo;
var hd = '<svg xmlns="http://www.w3.org/2000/svg" width="' + l(dd) + 'mm" height="' + l(ed) + 'mm" viewBox="0 0 ' + l(dd) + " " + l(ed) + '" font-family="' + qc.FONTE + '" data-folha="' + $c.def.id + '" data-numero="' + m(gd) + '"' + (xc.liberado ? ' data-liberado="1"' : ' data-liberado="0"') + ">" +
"<title>" + m(gd + " - " + $c.def.titulo + " - " + Hc + (xc.liberado ? "" : " - " + xc.faixa)) + "</title>" +
'<rect x="0" y="0" width="' + l(dd) + '" height="' + l(ed) + '" fill="#fff"/>' + '<g data-corpo="1">' + $c.D.svg() + "</g>" + bd.svg() + "</svg>";
var id = { id: $c.def.id, rotulo: $c.rotulo, numero: gd, titulo: $c.def.titulo, formato: zc, escala: $c.escala, svg: hd, ocupacao: Xc[ad] ? Xc[ad].pct : null };
id.dxf = { familia: "andaime", pr: Zc, folha: Zc.folhas[ad], geo: Ac, empresa: Kc, rotulo: $c.rotulo + "/" + o(Rc), logo: !!oc.logo, padrao: oc.padrao || null, camadas: qc.PADRAO_ACO.camadas, tituloH: Bc.T.titulo, codigo: Gc };
if (oc.depurar) id.caixasTexto = ($c.D.caixas || []).concat(bd.caixas || []);
_c.push(id);
});
_c.forEach(function ($c) { if (/NaN|undefined/.test($c.svg)) pc.push("Folha " + $c.numero + ": há valor inválido (NaN/undefined) no desenho."); });
return { ok: true, folhas: _c, avisos: pc, pequeno: yc, liberado: xc.liberado, motivoNaoLiberado: xc.motivo, faixa: xc.faixa, escalaVista: Tc, iso: Uc, baloes: Vc, ocupacao: Xc,
itens: uc.map(function ($c) { return { item: $c.item, qtd: $c.qtd, cod: $c.cod, peca: $c.peca, comp: $c.comp }; }), semBalao: Wc };
}
function hc(lc, mc, nc, oc) {
var pc = w; w = z(lc);
try { return ic(lc, mc, nc, oc); } finally { w = pc; }
}
function ic(lc, mc, nc, oc) {
var pc = c(), qc = e(); if (!pc || !qc || !lc || !lc.ok) return "";
var rc = M(oc && oc.padrao), sc = qc.pecasLocacao(lc), tc = Q(lc, sc), uc = new pc.Desenho(rc, null), vc = { C: tc, D: uc, E: rc };
mc = mc || 180; nc = nc || 120;
var wc = xa(vc, 0, 0, mc, nc, "ISOMÉTRICO", {});
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + l(mc) + " " + l(nc) + '" font-family="' + pc.FONTE + '"><rect width="' + l(mc) + '" height="' + l(nc) + '" fill="#fff"/>' + uc.svg() + "</svg>";
}
function jc(lc, mc, nc) {
var oc = e(); if (!oc || !lc || !lc.ok) return [];
return kb({ M: lc.medidas || {}, C: { par: lc.par || {}, multi: z(lc), linha: lc.linha }, modelo: lc, calc: mc, opcoes: nc || {}, tabela: oc.tabelaLocacao(lc) });
}
var kc = { PADRAO_AND: F, MARCAS_MULTI: G, gerar: fc, pesosPorNivelMulti: cc, premissasRT: ib, situacao: ab, pendenciasRT: $a, quadroVerificacoes: db, quadroReacoes: eb, dadosProjeto: jc, textoDado: lb,
cargaTrabalho: gb, textoPisos: fb, isometricoSvg: hc, estilo: M, _i: { cenaDe: Q, baseDe: N, projIso: U, ocultarSegmentos: V, oclusorTubo: W, oclusorFace: X } };
a.AndaimePranchas = kc;
if (typeof module !== "undefined" && module.exports) module.exports = kc;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
