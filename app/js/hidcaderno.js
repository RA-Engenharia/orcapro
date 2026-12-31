/*RA:3523becc7f01db2f5aefd2d40de0694d:15e74c149d780bce5de8a2aebaae9f21*/
(function (a) {
"use strict";
function b(fb, gb) {
if (a[fb]) return a[fb];
if (typeof require === "function") { try { return require(gb); } catch (hb) { } }
return null;
}
function c() { return b("HidPranchas", "./hidpranchas.js"); }
function d() { var fb = c(); return fb && fb._int ? fb._int : null; }
function e() { return b("SvgPdf", "./svgpdf.js"); }
function f() { return b("BimInst", "./biminst.js"); }
function g() { return b("ArqGeo", "./arqgeo.js"); }
function h(fb) { return Array.isArray(fb) ? fb : []; }
function i(fb) { return fb == null ? "" : String(fb); }
function j(fb, gb) { var hb = Number(fb); return fb != null && fb !== "" && isFinite(hb) ? hb : gb; }
var k = {
cabCurto: { "Abrev.": "Abr.", "DN (mm)": "DN", "Compr. (m)": "m", "Descrição": "Descr.", "Código": "Cód." },
cor: { tinta: "#2E4050", offwhite: "#F1EDE4", areia: "#D4C3A0", terracota: "#B5694A", terracotaEsc: "#9C4F36", grafite: "#2b2b2b", cinza: "#7a7a7a", faixa: "#E7E2D6" },
A3: [420, 297], margem: 10, cabecalho: 15, rodape: 12,
denComShaft: 25,
escalasPlanta: [20, 25, 50, 75, 100], colunaPlanta: 15, colunaPlantaSem: 3,
baloesNaPlanta: false,
foraDaPlanta: /janela|porta|cortina|lustre|luminaria|coifa|tapete|espelho|(^|-)tv|painel|ripado|carro|piscina|^hid-pisc|^hid-tubo|^hid-conex/i,
limpeza: { tuboMinM: 0.5, sobrepoe: 0.5 },
pontosVistaMin: 2, folgaPlanta: 0.15, folgaAmbMax: 1.1, plantaMax: { x: 5.2, z: 3.6 },
colunas: [0.30, 0.43, 0.27], gapBloco: 4, hTitBloco: 11, tituloK: 0.45,
perspKMax: 70, perspMargem: 4, faixaTituloIso: 9, folgaTituloIso: 8,
denAlvo: 50, gapFolha: 6,
maxElevacoes: 3, folgaCelula: 0.5,
ladoALado: 150, fracPlanta: 0.44,
semTabela: 0.52,
semTabelaOpcoes: [0.52, 0.56, 0.60, 0.64],
denPlantaBoa: 25,
fTElev: 0.60,
folgaSob: 6,
folgaIso: 14,
detalhe: { cortaY: 2.4, denMin: 20, colunas: [0.36, 0.38, 0.26], fPlanta: 0.50, fVista: 0.38, perspKMax: 110 },
linhaTab: 4.6, notaH: 2.5, entreLinhas: 1.35,
ptAltura: 0.6,
cotaLocacao: true,
cotaLocOff0: 6, cotaLocPasso: 6,
cotaLocMargem: 12,
cotaLocFolgaTexto: 3, cotaLocTentativas: 4, cotaLocFora: 3.5,
cotaLocChamada: 2.5,
cotaLocMinCm: 10,
cotaLocFolgaTraco: 2.6,
cotaLocAlcance: 0.3,
cotaLocPeca: /^(ralo|caixa_sifonada)/,
cotaLocCx: /^(joelho|curva|juncao|te)/,
qr: 22, qrFolga: 3, qrTexto: 2.6, qrRotY: 0.28, qrPagY: 0.72,
etiqTela: { folga: 0.3 },
tetoPonto: 0.3, tetoLaje: 0.2
};
var l = { agua_fria: "F", agua_quente: "Q", esgoto: "E", ventilacao: "E", pluvial: "E", gas: "G", industrial: "I", incendio: "N" };
var m = ["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial", "gas", "industrial", "incendio"];
var n = { agua_fria: "Água fria", agua_quente: "Água quente", esgoto: "Esgoto", ventilacao: "Ventilação", pluvial: "Águas pluviais", gas: "Gás GLP", industrial: "Fluido industrial", incendio: "Incêndio" };
var o = { agua_fria: "AF", agua_quente: "AQ", esgoto: "ES", ventilacao: "VE", pluvial: "AP", gas: "GAS", industrial: "IND", incendio: "IN" };
function p() { var fb = new Date(); function gb(hb) { return ("0" + hb).slice(-2); } return gb(fb.getDate()) + "/" + gb(fb.getMonth() + 1) + "/" + fb.getFullYear(); }
function q(fb) { return ("0" + fb).slice(-2); }
function r(fb, gb) { if (fb == null || !isFinite(fb)) return "-"; return (Math.round(fb * Math.pow(10, gb)) / Math.pow(10, gb)).toFixed(gb).replace(".", ","); }
function s(fb) { return i(fb).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function t(fb) { return (typeof fb === "number" && isFinite(fb)) ? String(Math.round(fb * 1000) / 1000) : "NaN"; }
function u(fb, gb, hb, ib) {
var jb = i(gb).split(/\s+/), kb = [], lb = "";
jb.forEach(function (mb) {
var nb = lb ? lb + " " + mb : mb;
if (fb.larg(nb, hb) <= ib || !lb) lb = nb; else { kb.push(lb); lb = mb; }
});
if (lb) kb.push(lb);
return kb;
}
function v(fb, gb) {
var hb = fb.slice();
function ib(jb, kb, lb) {
var mb = [];
for (var nb = 0; nb < jb.length; nb++) {
var ob = jb[nb], pb = jb[(nb + 1) % jb.length], qb = kb(ob), rb = kb(pb);
if (qb) mb.push(ob);
if (qb !== rb) mb.push(lb(ob, pb));
}
return mb;
}
hb = ib(hb, function (jb) { return jb[0] >= gb.x0; }, function (jb, kb) { var lb = (gb.x0 - jb[0]) / (kb[0] - jb[0]); return [gb.x0, jb[1] + lb * (kb[1] - jb[1])]; });
if (hb.length) hb = ib(hb, function (jb) { return jb[0] <= gb.x1; }, function (jb, kb) { var lb = (gb.x1 - jb[0]) / (kb[0] - jb[0]); return [gb.x1, jb[1] + lb * (kb[1] - jb[1])]; });
if (hb.length) hb = ib(hb, function (jb) { return jb[1] >= gb.z0; }, function (jb, kb) { var lb = (gb.z0 - jb[1]) / (kb[1] - jb[1]); return [jb[0] + lb * (kb[0] - jb[0]), gb.z0]; });
if (hb.length) hb = ib(hb, function (jb) { return jb[1] <= gb.z1; }, function (jb, kb) { var lb = (gb.z1 - jb[1]) / (kb[1] - jb[1]); return [jb[0] + lb * (kb[0] - jb[0]), gb.z1]; });
return hb;
}
function w(fb, gb, hb, ib, jb) {
var kb = 0, lb = 1, mb = hb - fb, nb = ib - gb, ob = [-mb, mb, -nb, nb], pb = [fb - jb.x0, jb.x1 - fb, gb - jb.z0, jb.z1 - gb];
for (var qb = 0; qb < 4; qb++) {
if (ob[qb] === 0) { if (pb[qb] < 0) return null; continue; }
var rb = pb[qb] / ob[qb]; if (ob[qb] < 0) { if (rb > lb) return null; if (rb > kb) kb = rb; } else { if (rb < kb) return null; if (rb < lb) lb = rb; }
}
return [fb + kb * mb, gb + kb * nb, fb + lb * mb, gb + lb * nb];
}
function x(fb) { var gb = fb.map(function (ib) { return ib[0]; }), hb = fb.map(function (ib) { return ib[1]; }); return { x0: Math.min.apply(null, gb), x1: Math.max.apply(null, gb), z0: Math.min.apply(null, hb), z1: Math.max.apply(null, hb) }; }
function y(fb) { return Math.max(0, fb.x1 - fb.x0) * Math.max(0, fb.z1 - fb.z0); }
function z(fb, gb) {
var hb = Math.min(fb.x1, gb.x1) - Math.max(fb.x0, gb.x0), ib = Math.min(fb.z1, gb.z1) - Math.max(fb.z0, gb.z0);
if (!(hb > 0 && ib > 0)) return 0;
var jb = Math.min(y(fb), y(gb));
return jb > 0 ? (hb * ib) / jb : 1;
}
function A(fb) {
var gb = [];
h(fb).forEach(function (hb) {
var ib = null;
gb.forEach(function (kb) {
if (ib) return;
if (kb.pavCota !== hb.pavCota) return;
var lb = hb.ambienteBim != null && kb.ambienteBim != null && hb.ambienteBim === kb.ambienteBim;
if (lb || (i(kb.nome).toUpperCase() === i(hb.nome).toUpperCase() && z(kb, hb) >= k.limpeza.sobrepoe)) ib = kb;
});
if (!ib) { gb.push(hb); return; }
ib.x0 = Math.min(ib.x0, hb.x0); ib.x1 = Math.max(ib.x1, hb.x1); ib.z0 = Math.min(ib.z0, hb.z0); ib.z1 = Math.max(ib.z1, hb.z1);
var jb = {}; h(ib.aparelhos).concat(h(hb.aparelhos)).forEach(function (kb) { jb[i(kb)] = kb; });
ib.aparelhos = Object.keys(jb).map(function (kb) { return jb[kb]; });
if (ib.pontos != null || hb.pontos != null) ib.pontos = ib.aparelhos.length;
if (ib.sala && hb.sala) ib.sala = { x0: Math.min(ib.sala.x0, hb.sala.x0), x1: Math.max(ib.sala.x1, hb.sala.x1), z0: Math.min(ib.sala.z0, hb.sala.z0), z1: Math.max(ib.sala.z1, hb.sala.z1) };
ib.unificados = (ib.unificados || 1) + 1;
});
return gb;
}
function B(fb, gb) {
if (!gb) return Infinity;
var hb = isFinite(+gb.pe) ? +gb.pe : 0, ib = fb.modelo && fb.modelo.estado;
h(ib && ib.ambientes).forEach(function (jb) { if (jb && String(jb.id) === String(gb.id) && jb.calc && +jb.calc.altura > hb) hb = +jb.calc.altura; });
return hb > 0 && isFinite(+gb.base) ? +gb.base + hb : Infinity;
}
function C(fb, gb, hb) {
var ib = k.folgaPlanta, jb = [];
ca(fb, gb, hb, P(fb, gb, hb), { x0: gb.x0 - ib, x1: gb.x1 + ib, z0: gb.z0 - ib, z1: gb.z1 + ib }, jb);
jb.sort(function (kb, lb) { return kb.t - lb.t; }).forEach(function (kb) {
var lb = kb.eixo + (kb.lado === "a" ? "0" : "1"), mb = kb.face + (kb.lado === "a" ? -ib : ib);
if ((kb.lado === "a" ? gb[lb] - mb : mb - gb[lb]) <= 0) return;
if ((kb.lado === "a" ? gb[kb.eixo + "1"] - mb : mb - gb[kb.eixo + "0"]) <= k.plantaMax[kb.eixo]) gb[lb] = mb;
});
gb.ate = d().caixaCom(gb, P(fb, gb, hb).trs);
return gb;
}
function D(fb, gb) {
var hb = d(), ib = hb.listasArq(fb, gb), jb = g(), kb = [];
if (!ib) return kb;
var lb = fb.rede, mb = gb.base != null ? gb.base : gb.cota - 0.6, nb = gb.sup != null ? gb.sup : gb.topo;
var ob = {}; h(lb.trechos).forEach(function (Bb) { ob[Bb.id] = Bb; });
var pb = [], qb = [], rb = {}, sb = fb.modelo && fb.modelo.estado;
h(sb && sb.familias).forEach(function (Bb) { rb[Bb.id] = Bb; });
function tb(Bb) { var Cb = rb[$(Bb)]; return !!(Cb && /caixa-dagua|reservatorio/.test(i(Cb.famId))); }
function ub(Bb) { var Cb = rb[$(Bb)]; return !!(Cb && (hb.RE_CAIXA_REDE.test(i(Cb.famId)) || /hidrometro/.test(i(Cb.famId)))); }
var vb = hb.donoDaPeca(fb), wb = {}; h(ib.ambientes).forEach(function (Bb) { wb[String(Bb.id)] = 1; });
function xb(Bb, Cb) { return Bb.dono != null && wb[Bb.dono] ? Bb.dono === String(Cb.id) : jb.pontoEmPol([Bb.x, Bb.z], Cb.pts); }
h(lb.ligacoes).forEach(function (Bb) { if (Bb.tipo === "aparelho" && Bb.y >= mb - 0.05 && Bb.y < nb && !tb(Bb.alvo) && !/^bar-/.test(i(Bb.alvo))) pb.push({ x: Bb.x, z: Bb.z, y: Bb.y, tipo: Bb.tipo, id: Bb.alvo, dono: vb(Bb.famInst || $(Bb.alvo)) }); });
h(lb.pecas).forEach(function (Bb) { if (Bb.y >= mb - 0.05 && Bb.y < nb && Bb.sistema === "esgoto" && /^(ralo|caixa_sifonada)/.test(i(Bb.peca))) qb.push({ x: Bb.x, z: Bb.z, y: Bb.y, tipo: "peca", id: Bb.id }); });
var yb = h(fb.ambientes).filter(function (Bb) { return Bb && Bb.chamada; });
if (yb.length) {
yb.forEach(function (Bb) {
if (isFinite(Bb.pavCota) && !(Bb.pavCota >= mb - 0.05 && Bb.pavCota < nb)) return;
var Cb = pb.concat(qb).filter(function (Eb) { return Eb.x >= Bb.x0 && Eb.x <= Bb.x1 && Eb.z >= Bb.z0 && Eb.z <= Bb.z1; });
if (!Cb.length) return;
var Db = { x0: Bb.x0, x1: Bb.x1, z0: Bb.z0, z1: Bb.z1 };
kb.push({ id: Bb.id, nome: i(Bb.nome).toUpperCase(), x0: Bb.x0, x1: Bb.x1, z0: Bb.z0, z1: Bb.z1, sala: Db, area: (Bb.x1 - Bb.x0) * (Bb.z1 - Bb.z0), pontos: Cb.length,
aparelhos: Cb.map(function (Eb) { return Eb.id; }), arq: null, chamada: Bb.chamada, numero: Bb.numero, sistemas: h(Bb.sistemas) });
});
return kb;
}
ib.ambientes.forEach(function (Bb) {
var Cb = B(fb, Bb) + k.tetoPonto, Db = pb.filter(function (Jb) { return Jb.y <= Cb && xb(Jb, Bb); });
if (!Db.some(function (Jb) { return !ub(Jb.id); })) return;
Db = Db.concat(qb.filter(function (Jb) { return Jb.y <= Cb && jb.pontoEmPol([Jb.x, Jb.z], Bb.pts); }));
var Eb = x(Bb.pts), Fb = Db.map(function (Jb) { return Jb.x; }), Gb = Db.map(function (Jb) { return Jb.z; });
var Hb = k.folgaAmbMax, Ib = { x0: Math.max(Eb.x0 - 0.15, Math.min.apply(null, Fb) - Hb), x1: Math.min(Eb.x1 + 0.15, Math.max.apply(null, Fb) + Hb), z0: Math.max(Eb.z0 - 0.15, Math.min.apply(null, Gb) - Hb), z1: Math.min(Eb.z1 + 0.15, Math.max.apply(null, Gb) + Hb) };
kb.push(C(fb, { id: "amb-" + Bb.id, nome: i(Bb.nome).toUpperCase(), x0: Ib.x0, x1: Ib.x1, z0: Ib.z0, z1: Ib.z1, sala: Eb, area: Bb.area, pontos: Db.length, aparelhos: Db.map(function (Jb) { return Jb.id; }), arq: Bb }, gb));
});
kb = A(kb);
var zb = {}; kb.forEach(function (Bb) { zb[Bb.nome] = (zb[Bb.nome] || 0) + 1; });
var Ab = {}; kb.forEach(function (Bb) { if (zb[Bb.nome] > 1) { Ab[Bb.nome] = (Ab[Bb.nome] || 0) + 1; Bb.nome = Bb.nome + " " + Ab[Bb.nome]; } });
return kb.sort(function (Bb, Cb) { return Bb.z0 - Cb.z0 || Bb.x0 - Cb.x0; });
}
function E(fb) { return i(fb).toUpperCase().normalize ? i(fb).toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g, "") : i(fb).toUpperCase(); }
function F(fb, gb, hb, ib) {
if (!ib.length) return hb;
var jb = d(), kb = jb.listasArq(fb, gb), lb = g();
ib.forEach(function (mb) {
var nb = null; hb.forEach(function (ob) { if (!nb && E(ob.nome).indexOf(E(mb.ambiente)) === 0) nb = ob; });
if (!nb && kb) h(kb.ambientes).forEach(function (ob) { if (!nb && lb.pontoEmPol([mb.x, mb.z], ob.pts)) {
var pb = x(ob.pts), qb = k.folgaAmbMax;
nb = { id: "amb-" + ob.id, nome: i(ob.nome).toUpperCase(), x0: pb.x0 - 0.1, x1: pb.x1 + 0.1, z0: pb.z0 - 0.1, z1: pb.z1 + 0.1, sala: pb, area: ob.area, pontos: 0, aparelhos: [], arq: ob, semRede: true, pendentes: [] };
hb.push(nb); } });
if (nb) { (nb.pendentes = nb.pendentes || []).push(mb); } else fb.avisos.push("Ponto pendente \"" + mb.nome + "\": nenhum ambiente do modelo o contém.");
});
return hb.sort(function (mb, nb) { return mb.z0 - nb.z0 || mb.x0 - nb.x0; });
}
function G(fb, gb, hb, ib) {
var jb = ib[0] - hb[0], kb = ib[1] - hb[1], lb = jb * jb + kb * kb, mb = lb > 0 ? ((fb - hb[0]) * jb + (gb - hb[1]) * kb) / lb : 0;
mb = Math.max(0, Math.min(1, mb)); return Math.sqrt(Math.pow(fb - (hb[0] + mb * jb), 2) + Math.pow(gb - (hb[1] + mb * kb), 2));
}
function H(fb, gb, hb, ib) {
var jb = null, kb = Infinity;
h(fb && fb.ambientes).forEach(function (lb) {
var mb = h(lb.pts), nb;
if (mb.length < 3) return;
if (gb.pontoEmPol([hb, ib], mb)) nb = 0; else { nb = Infinity; for (var ob = 0; ob < mb.length; ob++) nb = Math.min(nb, G(hb, ib, mb[ob], mb[(ob + 1) % mb.length])); }
if (nb < kb) { kb = nb; jb = lb.id; }
});
return kb <= 0.35 ? jb : null;
}
function I(fb, gb, hb, ib) {
var jb = ib.tipo === "aparelho" ? d().donoDaPeca(fb)(ib.famInst || $(ib.alvo)) : null, kb = null;
if (jb != null) h(gb && gb.ambientes).forEach(function (lb) { if (String(lb.id) === jb) kb = lb.id; });
return kb != null ? kb : H(gb, hb, ib.x, ib.z);
}
var J = [
{ id: "agua", nome: "ÁGUA", sis: ["agua_fria", "agua_quente"] },
{ id: "esgoto", nome: "ESGOTO E VENTILAÇÃO", sis: ["esgoto", "ventilacao"] },
{ id: "pluvial", nome: "ÁGUAS PLUVIAIS", sis: ["pluvial"] },
{ id: "gas", nome: "GÁS", sis: ["gas"] }
];
function K(fb) { var gb = null; J.forEach(function (hb) { if (hb.id === fb) gb = hb; }); return gb; }
function L(fb, gb) {
var hb = K(gb); if (!hb) return fb;
var ib = fb.rede, jb = {}, kb = {}; hb.sis.forEach(function (rb) { kb[rb] = 1; });
var lb = h(ib.trechos).filter(function (rb) { return kb[rb.sistema]; }); lb.forEach(function (rb) { jb[rb.id] = 1; });
var mb = {}; h(ib.trechos).forEach(function (rb) { mb[rb.id] = rb; });
var nb = {}; for (var ob in ib) if (Object.prototype.hasOwnProperty.call(ib, ob)) nb[ob] = ib[ob];
nb.trechos = lb;
nb.conexoes = h(ib.conexoes).filter(function (rb) { return kb[rb.sistema]; });
nb.pecas = h(ib.pecas).filter(function (rb) { return kb[rb.sistema]; });
nb.acessorios = h(ib.acessorios).filter(function (rb) { return kb[rb.sistema]; });
nb.ligacoes = h(ib.ligacoes).filter(function (rb) { var sb = mb[rb.trecho]; return sb ? !!kb[sb.sistema] : (gb === "esgoto" && rb.tipo === "peca"); });
var pb = {}; for (var qb in fb) if (Object.prototype.hasOwnProperty.call(fb, qb)) pb[qb] = fb[qb];
pb.rede = nb; pb.redeTotal = fb.redeTotal || ib; pb.grupo = hb; pb.denMin = k.detalhe.denMin; pb.cortaY = k.detalhe.cortaY;
return pb;
}
function M(fb, gb, hb, ib) {
var jb = P(fb, gb, hb), kb = {}; ib.sis.forEach(function (mb) { kb[mb] = 1; });
var lb = 0; jb.trs.forEach(function (mb) { if (kb[mb.sistema] && !mb.passante) lb += T(mb); });
return { tuboM: lb, pecas: jb.pecas.filter(function (mb) { return kb[mb.sistema]; }).length, acess: jb.acess.filter(function (mb) { return !mb.sistema || kb[mb.sistema]; }).length };
}
function N(fb) { return fb.tuboM >= k.limpeza.tuboMinM || fb.pecas > 0 || fb.acess > 0; }
function O(fb, gb, hb) {
if (gb.semRede) return [];
var ib = P(fb, gb, hb), jb = [];
J.forEach(function (kb) { if (ib.trs.some(function (lb) { return kb.sis.indexOf(lb.sistema) >= 0; }) && N(M(fb, gb, hb, kb))) jb.push(kb); });
return jb;
}
function P(fb, gb, hb) {
var ib = d(), jb = fb.rede, kb = f(), lb = 0.05, mb = hb.base != null ? hb.base : hb.cota - 0.6, nb = hb.sup != null ? hb.sup : hb.topo, ob = 0.12;
function pb(Bb) { return Bb.x >= gb.x0 - ob && Bb.x <= gb.x1 + ob && Bb.z >= gb.z0 - ob && Bb.z <= gb.z1 + ob; }
if (gb.arq) nb = Math.min(nb, B(fb, gb.arq) + k.tetoLaje);
var qb = ib.tubosDoComodo(fb, gb, hb, jb, { folga: ob, teto: true }), rb = ib.pecasDoComodo(jb, qb);
var sb = qb.trs.filter(function (Bb) { return !(/^rede-pred-/.test(i(Bb.id)) && T(Bb) > 2.5); });
var tb = h(jb.conexoes).filter(function (Bb) { return Bb.y >= mb - lb && Bb.y < nb && Bb.sistema !== "incendio" && rb.cx(Bb, pb(Bb)); });
var ub = h(jb.pecas).filter(function (Bb) { return Bb.y >= mb - lb && Bb.y < nb && rb.pc(Bb, pb(Bb)); });
var vb = h(jb.acessorios).filter(function (Bb) { return Bb.centro && Bb.centro.y >= mb - lb && Bb.centro.y < nb && rb.ac(Bb, pb(Bb.centro)); });
var wb = ib.listasArq(fb, hb), xb = g(), yb = gb.arq && gb.arq.id;
var zb = h(jb.ligacoes).filter(function (Bb) { if (!(pb(Bb) && Bb.y >= mb - lb && Bb.y < nb)) return false; var Cb = yb && wb ? I(fb, wb, xb, Bb) : null; return Cb == null || Cb === yb; });
var Ab = {}; h(jb.trechos).forEach(function (Bb) { Ab[Bb.id] = Bb; });
return { trs: sb, cxs: tb, pecas: ub, acess: vb, ligs: zb, trPorId: Ab, esconder: rb.uids, B: kb, II: ib };
}
function Q(fb, gb) { var hb = fb && fb.MATERIAIS ? fb.MATERIAIS[gb] : null; return hb && hb.nome ? hb.nome : i(gb).replace(/_/g, " "); }
function R(fb) {
var gb = fb && fb.modelo, hb = f(); if (!gb || !gb.estado || !hb || !hb.qto) return {};
if (gb._hidQtoFator && gb._hidQtoFator.estado === gb.estado) return gb._hidQtoFator.f;
var ib = {}, jb = null; try { jb = hb.qto(gb.estado, gb.avaliarFam); } catch (lb) { jb = null; }
var kb = {}; h(jb && jb.rede && jb.rede.trechos).forEach(function (lb) { kb[lb.id] = lb; });
h(jb && jb.tubos).forEach(function (lb) {
if (typeof lb.metros !== "number") return;
var mb = h(lb.trechos).map(function (ob) { return kb[ob]; }).filter(Boolean), nb = 0;
mb.forEach(function (ob) { nb += T(ob); });
if (nb > 1e-9) mb.forEach(function (ob) { ib[ob.id] = lb.metros / nb; });
});
try { gb._hidQtoFator = { estado: gb.estado, f: ib }; } catch (lb) { }
return ib;
}
function S(fb, gb) { var hb = R(fb)[gb.id]; return T(gb) * (typeof hb === "number" ? hb : 1); }
function T(fb) { return Math.sqrt(Math.pow(fb.p1.x - fb.p2.x, 2) + Math.pow(fb.p1.y - fb.p2.y, 2) + Math.pow(fb.p1.z - fb.p2.z, 2)); }
function U(fb, gb) {
var hb = gb.II, ib = gb.B, jb = {}, kb = [], lb = {}, mb = {};
function nb(vb, wb) {
if (jb[vb]) return jb[vb]; if (/\|curva_transposicao\|/.test(vb)) { jb[vb] = hb.K2.simbCx.sigla; return jb[vb]; }
var xb = l[wb] || "X"; lb[xb] = (lb[xb] || 0) + 1; jb[vb] = xb + lb[xb]; return jb[vb];
}
var ob = {}, pb = [];
function qb(vb, wb, xb, yb) { if (!ob[vb]) { ob[vb] = { chave: vb, sistema: wb, nome: xb, qtd: 0, acima: 0, ord: m.indexOf(wb) }; pb.push(vb); } ob[vb].qtd++; if (fb.yCorte != null && yb != null && yb > fb.yCorte + 0.05) ob[vb].acima++; }
gb.cxs.forEach(function (vb) {
var wb = i(vb.dn) + (vb.dn2 ? " x " + vb.dn2 : "");
var xb = i(vb.nome || vb.tipo) + " " + Q(ib, vb.material) + " DN " + wb;
var yb = [vb.sistema, vb.tipo, vb.material, vb.dn, vb.dn2].join("|");
qb(yb, vb.sistema, xb, vb.y); mb[vb.id] = yb;
});
gb.pecas.forEach(function (vb) {
var wb = (ib && ib.PECAS && ib.PECAS[vb.peca] && ib.PECAS[vb.peca].nome) || i(vb.peca).replace(/_/g, " "), xb = hb.rotuloPecaPlanta(fb.rede, vb.id);
var yb = ["peca", vb.sistema, vb.peca, vb.dn].join("|");
qb(yb, vb.sistema, xb ? xb + " (" + wb.toLowerCase() + ")" : wb + " " + Q(ib, vb.material) + (vb.dn ? " DN " + i(vb.dn) : ""), vb.y); mb["peca:" + vb.id] = yb;
});
pb.sort(function (vb, wb) { return ob[vb].ord - ob[wb].ord; });
pb.forEach(function (vb) { var wb = ob[vb]; wb.codigo = nb(vb, wb.sistema); kb.push([String(wb.qtd), wb.nome + (wb.acima ? (wb.acima === wb.qtd ? " *" : " (" + wb.acima + " *)") : ""), wb.codigo]); });
var rb = {};
gb.acess.forEach(function (vb) { var wb = ({ registro_gaveta: "RG", registro_esfera: "RE", registro_pressao: "RP", valvula_retencao: "VR" })[vb.acessorio] || "RG", xb = wb + "|" + vb.dn + "|" + vb.material; if (!rb[xb]) rb[xb] = { qtd: 0, nome: i(vb.nome || vb.acessorio) + " DN " + vb.dn + " " + Q(ib, vb.material), sigla: wb }; rb[xb].qtd++; });
Object.keys(rb).forEach(function (vb) { kb.push([String(rb[vb].qtd), rb[vb].nome, rb[vb].sigla]); });
var sb = {}, tb = [];
gb.trs.forEach(function (vb) {
var wb = [vb.sistema, vb.material, vb.dn].join("|");
if (!sb[wb]) { sb[wb] = { sistema: vb.sistema, material: vb.material, dn: vb.dn, L: 0, ord: m.indexOf(vb.sistema) }; tb.push(wb); }
sb[wb].L += S(fb, vb);
});
tb.sort(function (vb, wb) { return sb[vb].ord - sb[wb].ord || sb[vb].dn - sb[wb].dn; });
var ub = tb.map(function (vb) { var wb = sb[vb]; return [(n[wb.sistema] || wb.sistema) + " - " + Q(ib, wb.material).replace(/ série normal/i, "").replace(/^PVC /, "PVC "), o[wb.sistema] || "", i(wb.dn), r(wb.L, 2)]; });
return { linhasCx: kb, linhasTb: ub, codigoDe: function (vb, wb) { var xb = mb[wb === "peca" ? "peca:" + vb.id : vb.id]; return xb ? ob[xb].codigo : null; }, grupos: ob, ordem: pb };
}
function V(fb, gb, hb, ib, jb, kb, lb) {
var mb = c() && c()._int, nb = mb && mb.tituloVistaRv;
if (!nb) return fb.AP.tituloVista(gb, hb, ib, jb, kb, lb);
var ob = gb._tituloK; gb._tituloK = k.tituloK;
try { return lb === false ? nb(gb, hb, ib, jb, false, kb) : nb(gb, hb, ib, jb, kb, lb); } finally { gb._tituloK = ob; }
}
function W(fb, gb, hb, ib, jb, kb, lb, mb, nb) {
fb.add('<rect x="' + t(gb) + '" y="' + t(hb) + '" width="' + t(ib) + '" height="' + t(jb) + '" fill="' + lb + '" stroke="none"/>');
fb.texto(gb + ib / 2, hb + jb / 2, kb, nb, { al: "C", meio: true, cor: mb, peso: 0.14 });
}
function X(fb, gb, hb, ib, jb, kb, lb, mb, nb, ob) {
var pb = d(), qb = 5.2, rb = gb.E.T;
W(gb, hb, ib, jb, qb, kb, "#ffffff", "#000000", Math.min(3.0, rb.tabelaCab));
gb.ret(hb, ib, jb, qb, "MET-TABELA");
var sb = nb.map(function (yb, zb) { return { w: jb * yb, t: lb[zb], al: (ob && ob.al && ob.al[zb]) || "C" }; });
var tb = ob && ob.fs || 2.5, ub = Math.min(tb, 2.1) * 0.7, vb = 1.6;
if (pb && pb.larg) {
mb.forEach(function (yb) { sb.forEach(function (zb, Ab) { var Bb = i(yb[Ab]); while (tb > ub && pb.larg(Bb, tb) > zb.w - vb) tb = Math.max(ub, tb - 0.05); }); });
mb = mb.map(function (yb) { return yb.map(function (zb, Ab) { var Bb = i(zb), Cb = sb[Ab] ? sb[Ab].w - vb : 999; if (pb.larg(Bb, tb) <= Cb) return zb; while (Bb.length > 3 && pb.larg(Bb + "…", tb) > Cb) Bb = Bb.slice(0, -1); return Bb + "…"; }); });
}
var wb = 2.5;
if (pb && pb.larg) {
sb.forEach(function (yb) { while (wb > 2.3 * 0.7 && pb.larg(i(yb.t), wb) > yb.w - vb) wb = Math.max(2.3 * 0.7, wb - 0.05); });
sb.forEach(function (yb) { if (pb.larg(i(yb.t), wb) > yb.w - vb && k.cabCurto[yb.t]) yb.t = k.cabCurto[yb.t]; });
}
var xb = gb.tabela(hb, ib + qb, sb, mb.length ? mb : [sb.map(function () { return ""; })], { fs: tb, fsc: wb, hl: ob && ob.hl || k.linhaTab });
return qb + xb.h;
}
function Y(fb, gb, hb, ib, jb, kb, lb, mb) {
var nb = u(fb, kb, lb, jb), ob = ib;
nb.forEach(function (pb, qb) { gb.texto(hb, ob + lb, pb, lb, { cor: mb }); ob += lb * 1.5; });
return ob - ib + lb * 0.5;
}
function Z(fb, gb, hb, ib, jb, kb) { var lb = d(); return fb && fb.s && lb && lb.blocoVista ? lb.blocoVista(fb, gb, hb, ib, jb, kb) : jb(); }
function _(fb, gb, hb, ib, jb) { var kb = b("HidPranchasEdit", "./hidpranchasedit.js"); return kb ? kb.chaveVista(gb, hb && hb.grupo, ib, fb + (jb || "")) : ""; }
function $(fb) { return /^(?:[^:]|::)*/.exec(i(fb))[0]; }
function aa(fb, gb) {
var hb = d(), ib = $(gb), jb = null, kb = fb.nomeAp(gb);
h(fb.modelo && fb.modelo.estado && fb.modelo.estado.familias).forEach(function (mb) { if (mb.id === ib) jb = mb; });
if (kb && i(kb) !== i(gb) && i(kb) !== ib) return i(kb);
var lb = jb ? hb.nomeFamilia(jb.famId) : ""; if (lb) return lb.toUpperCase();
return "PONTO";
}
function ba(fb, gb, hb, ib) {
var jb = [], kb = {};
var lb = ib && ib.chamada && h(ib.aparelhos).length ? ib.aparelhos : null;
gb.ligs.forEach(function (mb) {
if (mb.tipo !== "aparelho") return;
if (lb) { var nb = $(mb.famInst || mb.alvo); if (!lb.some(function (sb) { return $(sb) === nb; })) return; }
var ob = gb.trPorId[mb.trecho], pb = ob ? ob.sistema : "";
var qb = aa(fb, mb.famInst || mb.alvo), rb = qb + "|" + pb + "|" + Math.round(mb.y * 100);
if (kb[rb]) return; kb[rb] = 1;
jb.push({ nome: qb, sistema: pb, alt: mb.y - hb.cota, x: mb.x, z: mb.z, id: mb.alvo });
});
return jb.sort(function (mb, nb) { return mb.nome < nb.nome ? -1 : (mb.nome > nb.nome ? 1 : m.indexOf(mb.sistema) - m.indexOf(nb.sistema)); });
}
function ca(fb, gb, hb, ib, jb, kb) {
var lb = d(), mb = lb.listasArq(fb, hb), nb = g(), ob = [];
if (!mb || !h(mb.paredes).length || !k.cotaLocacao) return ob;
var pb = gb.sala || { x0: gb.x0, x1: gb.x1, z0: gb.z0, z1: gb.z1 }, qb = k.cotaLocAlcance;
var rb = { x0: pb.x0 - qb, x1: pb.x1 + qb, z0: pb.z0 - qb, z1: pb.z1 + qb };
var sb = gb.arq && gb.arq.pts ? gb.arq.pts : null, tb = {}, ub = [];
function vb(zb, Ab) { return sb ? nb.pontoEmPol([zb, Ab], sb) : (zb >= pb.x0 && zb <= pb.x1 && Ab >= pb.z0 && Ab <= pb.z1); }
function wb(zb, Ab) { if (!isFinite(zb) || !isFinite(Ab) || !vb(zb, Ab)) return; var Bb = Math.round(zb * 100) + "|" + Math.round(Ab * 100); if (tb[Bb]) return; tb[Bb] = 1; ub.push({ x: zb, z: Ab }); }
h(ib.ligs).forEach(function (zb) { if (zb.tipo === "aparelho") wb(zb.x, zb.z); });
h(ib.pecas).forEach(function (zb) { if (k.cotaLocPeca.test(i(zb.peca)) && zb.sistema === "esgoto") wb(zb.x, zb.z); });
h(ib.cxs).forEach(function (zb) { if (zb.sistema === "esgoto" && k.cotaLocCx.test(i(zb.tipo))) wb(zb.x, zb.z); });
function xb(zb, Ab, Bb, Cb) {
var Db = null;
mb.paredes.forEach(function (Gb) {
var Hb = Gb.pts;
for (var Ib = 0; Ib < Hb.length; Ib++) {
var Jb = Hb[Ib], Kb = Hb[(Ib + 1) % Hb.length], Lb = Kb[0] - Jb[0], Mb = Kb[1] - Jb[1], Nb = Bb * Mb - Cb * Lb;
if (Math.abs(Nb) < 1e-12) continue;
var Ob = ((Jb[0] - zb) * Mb - (Jb[1] - Ab) * Lb) / Nb, Pb = ((Jb[0] - zb) * Cb - (Jb[1] - Ab) * Bb) / Nb;
if (Ob > 1e-6 && Pb >= 0 && Pb <= 1 && (Db == null || Ob < Db)) Db = Ob;
}
});
if (Db == null) return null;
if (mb.paredes.some(function (Gb) { return nb.pontoEmPol([zb + Bb * Db / 2, Ab + Cb * Db / 2], Gb.pts); })) return null;
var Eb = zb + Bb * Db, Fb = Ab + Cb * Db;
return Eb < rb.x0 || Eb > rb.x1 || Fb < rb.z0 || Fb > rb.z1 ? null : { t: Db, fora: !!jb && (Eb < jb.x0 || Eb > jb.x1 || Fb < jb.z0 || Fb > jb.z1) };
}
var yb = {};
ub.forEach(function (zb) {
if (mb.paredes.some(function (Ab) { return nb.pontoEmPol([zb.x, zb.z], Ab.pts); })) return;
[["x", [-1, 0], [1, 0], zb.x], ["z", [0, -1], [0, 1], zb.z]].forEach(function (Ab) {
var Bb = xb(zb.x, zb.z, Ab[1][0], Ab[1][1]), Cb = xb(zb.x, zb.z, Ab[2][0], Ab[2][1]);
var Db = Bb && !Bb.fora ? Bb.t : null, Eb = Cb && !Cb.fora ? Cb.t : null, Fb = Db == null && Eb == null;
if (Fb) { Db = Bb ? Bb.t : null; Eb = Cb ? Cb.t : null; if (Db == null && Eb == null) return; }
var Gb = Eb == null || (Db != null && Db <= Eb) ? "a" : "b", Hb = Gb === "a" ? Db : Eb, Ib = Ab[3] + (Gb === "a" ? -Hb : Hb);
if (Fb) { if (kb) kb.push({ eixo: Ab[0], lado: Gb, face: Ib, t: Hb }); return; }
var Jb = Ab[0] + Gb + Math.round(Ib * 100), Kb = yb[Jb] || (yb[Jb] = { eixo: Ab[0], lado: Gb, face: Ib, cm: [] });
var Lb = Math.round(Hb * 100);
if (Lb >= k.cotaLocMinCm && !Kb.cm.some(function (Mb) { return Math.abs(Mb - Lb) < k.cotaLocMinCm; })) Kb.cm.push(Lb);
});
});
Object.keys(yb).forEach(function (zb) {
var Ab = yb[zb]; Ab.cm.sort(function (Bb, Cb) { return Bb - Cb; });
Ab.valores = Ab.cm.map(function (Bb, Cb) { return r((Bb - (Cb ? Ab.cm[Cb - 1] : 0)) / 100, 2); });
ob.push(Ab);
});
return ob.sort(function (zb, Ab) { return zb.eixo < Ab.eixo ? -1 : zb.eixo > Ab.eixo ? 1 : zb.lado < Ab.lado ? -1 : zb.lado > Ab.lado ? 1 : zb.face - Ab.face; });
}
function da(fb, gb, hb) {
var ib = d();
return fb.map(function (jb) {
var kb = [], lb = 0;
jb.cm.forEach(function (ob) {
var pb = r((ob - lb) / 100, 2), qb = ib.larg(pb, hb);
if ((ob - lb) / 100 * gb >= qb + k.cotaLocFolgaTraco) { kb.push(ob); lb = ob; }
});
var mb = {}; for (var nb in jb) mb[nb] = jb[nb];
mb.cm = kb; mb.valores = kb.map(function (ob, pb) { return r((ob - (pb ? kb[pb - 1] : 0)) / 100, 2); });
return mb;
}).filter(function (jb) { return jb.cm.length; });
}
function ea(fb) {
var gb = { x: { a: 0, b: 0 }, z: { a: 0, b: 0 } };
fb.forEach(function (ib) { gb[ib.eixo][ib.lado]++; });
function hb(ib) { return ib ? k.cotaLocMargem + (ib - 1) * k.cotaLocPasso : 0; }
return { cima: hb(gb.x.a), baixo: hb(gb.x.b), esq: hb(gb.z.a), dir: hb(gb.z.b) };
}
function fa(fb, gb, hb, ib, jb, kb, lb, mb) {
var nb = { x: { a: 0, b: 0 }, z: { a: 0, b: 0 } }, ob = {};
gb.forEach(function (pb) {
var qb = nb[pb.eixo][pb.lado]++, rb = k.cotaLocOff0 + qb * k.cotaLocPasso, sb, tb = pb.lado === "a" ? 1 : -1;
var ub = [pb.face].concat(pb.cm.map(function (Hb) { return pb.face + tb * Hb / 100; }));
if (pb.eixo === "x") { var vb = (pb.lado === "a" ? hb.z0 : hb.z1) * ib + kb; sb = ub.map(function (Hb) { return [Hb * ib + jb, vb]; }); }
else { var wb = (pb.lado === "a" ? hb.x0 : hb.x1) * ib + jb; sb = ub.map(function (Hb) { return [wb, Hb * ib + kb]; }); }
var xb = Infinity, yb = -Infinity, zb = pb.eixo === "x";
sb.forEach(function (Hb) { var Ib = Hb[zb ? 0 : 1]; if (Ib < xb) xb = Ib; if (Ib > yb) yb = Ib; });
xb -= k.cotaLocFolgaTexto; yb += k.cotaLocFolgaTexto;
[0, pb.valores.length - 1].forEach(function (Hb) {
var Ib = Hb ? sb.length - 2 : 0, Jb = pb.valores[Hb], Kb = Jb ? d().larg(Jb, fb.E.T.cota) : 0, Lb = Math.abs(sb[Ib + 1][zb ? 0 : 1] - sb[Ib][zb ? 0 : 1]);
var Mb = fb.E.tique && fb.E.tique.L ? 2 * fb.E.tique.L / Math.SQRT2 + 0.4 : 1.6;
if (!Kb || sb.length < 3 || Kb + Mb <= Lb) return;
var Nb = sb[Hb ? sb.length - 1 : 0][zb ? 0 : 1], Ob = (Hb ? 1 : -1) * (sb[sb.length - 1][zb ? 0 : 1] >= sb[0][zb ? 0 : 1] ? 1 : -1);
if (Ob < 0) xb = Math.min(xb, Nb - Kb - k.cotaLocFolgaTexto); else yb = Math.max(yb, Nb + Kb + k.cotaLocFolgaTexto);
});
function Ab(Hb) {
var Ib = Hb - k.cotaLocFolgaTexto, Jb = Hb + k.cotaLocFolgaTexto, Kb = zb ? sb[0][1] : sb[0][0];
var Lb = zb ? (pb.lado === "a" ? -1 : 1) : (pb.lado === "a" ? -1 : 1), Mb = Kb + Lb * (Ib - k.cotaLocChamada), Nb = Kb + Lb * Jb, Ob = Math.min(Mb, Nb), Pb = Math.max(Mb, Nb);
return !h(fb.caixas).some(function (Qb) {
var Rb = h(Qb.p).map(function (Xb) { return Xb[0]; }), Sb = h(Qb.p).map(function (Xb) { return Xb[1]; });
if (!Rb.length) return false;
var Tb = zb ? Math.min.apply(null, Rb) : Math.min.apply(null, Sb), Ub = zb ? Math.max.apply(null, Rb) : Math.max.apply(null, Sb), Vb = zb ? Math.min.apply(null, Sb) : Math.min.apply(null, Rb), Wb = zb ? Math.max.apply(null, Sb) : Math.max.apply(null, Rb);
return Tb < yb && Ub > xb && Vb < Pb && Wb > Ob;
});
}
var Bb = ob[pb.eixo + pb.lado] != null ? ob[pb.eixo + pb.lado] + k.cotaLocPasso : rb;
rb = Math.max(rb, Bb);
function Cb(Hb) {
if (!mb) return true;
var Ib = zb ? sb[0][1] : sb[0][0], Jb = Ib + (pb.lado === "a" ? -1 : 1) * Hb, Kb = zb ? mb.y : mb.x, Lb = zb ? mb.y + mb.h : mb.x + mb.w;
return Jb - k.cotaLocFora >= Kb && Jb + k.cotaLocFora <= Lb;
}
for (var Db = 0; Db < k.cotaLocTentativas && !Ab(rb) && Cb(rb + k.cotaLocPasso); Db++) rb += k.cotaLocPasso;
ob[pb.eixo + pb.lado] = rb;
var Eb = pb.eixo === "x" ? rb : -rb, Fb = fb.sg ? fb.sg.length : 0;
fb.cadeia(sb, Eb, pb.valores, { desde: sb.map(function () { return Math.max(0.5, rb - k.cotaLocChamada); }), attrs: pb.valores.map(function () { return ' data-cota="locacao"'; }) });
if (fb.sg) for (var Gb = Fb; Gb < fb.sg.length; Gb++) lb.cotas.push(fb.sg[Gb]);
});
}
function ga(fb, gb, hb, ib, jb, kb) {
var lb = d(), mb = b("HidIsometrico", "./hidisometrico.js"), nb = {}, ob = null, pb = [], qb = 1000 / ib;
if (!lb || !lb.etiquetasDoPav || !mb || !mb.largTexto || !gb || !h(gb.trs).length) return nb;
try { ob = lb.etiquetasDoPav(fb, gb.trs, hb, ib); } catch (wb) { ob = null; }
if (!ob) return nb;
var rb = mb.K.hPeq, sb = rb * mb.K.caixaAlt, tb = [], ub = b("HidEtiquetas", "./hidetiquetas.js");
var vb = [];
h(gb.trs).forEach(function (wb) {
if (!wb || !wb.p1 || !wb.p2) return;
var xb = Math.sqrt(Math.pow(wb.p2.x - wb.p1.x, 2) + Math.pow(wb.p2.z - wb.p1.z, 2)); if (!(xb > 0)) return;
vb.push({ id: String(wb.id), sg: [wb.p1.x * qb, wb.p1.z * qb, wb.p2.x * qb, wb.p2.z * qb], m: (+wb.diametro || 0) / 2 * qb });
});
Object.keys(ob).sort().forEach(function (wb) {
var xb = ob[wb], yb = mb.largTexto(xb.s, rb), zb = [xb.x - yb / 2, xb.y - sb / 2, xb.x + yb / 2, xb.y + sb / 2];
var Ab = zb[0] >= jb.x0 * qb && zb[2] <= jb.x1 * qb && zb[1] >= jb.z0 * qb && zb[3] <= jb.z1 * qb;
var Bb = tb.some(function (Db) { return Math.min(zb[2], Db[2]) - Math.max(zb[0], Db[0]) > k.etiqTela.folga && Math.min(zb[3], Db[3]) - Math.max(zb[1], Db[1]) > k.etiqTela.folga; });
var Cb = !!ub && !!ub.segNaCaixa && vb.some(function (Db) { var Eb = Db.id === String(wb) ? 0 : Db.m; return ub.segNaCaixa(Db.sg, [zb[0] - Eb, zb[1] - Eb, zb[2] + Eb, zb[3] + Eb]); });
if (!Ab || Bb || Cb) { pb.push(wb); return; }
tb.push(zb); nb[wb] = xb;
});
if (pb.length) fb.avisos.push("Ambiente " + kb.nome + ": " + pb.length + (pb.length === 1 ? " etiqueta da tela ficou" : " etiquetas da tela ficaram") + " fora do recorte do ambiente ou em cima de outra (etiqueta ou tubo) (" + pb.join(", ") + "): o tubo usa o rótulo automático.");
return nb;
}
var ha = [20, 25, 50, 75, 100], ia = [0.5, 0.45, 0.55, 0.4, 0.6, 0.35, 0.65, 0.52, 0.48, 0.58, 0.62, 0.64, 0.67], ja = [0.35, 0.4, 0.43, 0.45, 0.46, 0.47, 0.48, 0.5, 0.52, 0.53, 0.54, 0.55, 0.57, 0.6, 0.65];
function ka(fb, gb, hb) {
var ib = gb._tam || (gb._tam = {}), jb; gb.louca = true; gb.cotaV = d().K2.elev.cotaV;
if (!ib[hb]) { jb = va(d().desenhoCorte(fb, gb, 1000 / hb)); ib[hb] = { w: jb.x1 - jb.x0, h: jb.y1 - jb.y0 }; }
return ib[hb];
}
function la(fb) {
var gb = d().K2.elev, hb = d().K2.tituloVista, ib = Math.max(k.tituloK * (fb._kFolha || 1), hb.kMin), jb = hb.r * ib;
return gb.folgaH + gb.folgaTit * 2 + Math.max(jb, (hb.sobeNome + 0.76 * hb.hNome) * ib) + 0.4 + Math.max(jb, (hb.desceEsc + hb.hEsc) * ib);
}
function ma(fb, gb) { var hb = (!gb && fb.ate) || fb, ib = k.folgaPlanta; return { x0: hb.x0 - ib, x1: hb.x1 + ib, z0: hb.z0 - ib, z1: hb.z1 + ib }; }
function na(fb, gb, hb, ib) { return ib._mgPl || (ib._mgPl = ea(ib.trs.length ? ca(fb, gb, hb, ib, ma(gb, true)) : [])); }
function oa(fb, gb, hb, ib, jb, kb) {
if (!fb.ate) return true;
var lb = ma(fb), mb = 1000 / kb;
return (lb.x1 - lb.x0) * mb <= ib - 4 - gb.esq - gb.dir && (lb.z1 - lb.z0) * mb <= jb - hb - 3 - gb.cima - gb.baixo;
}
function pa(fb, gb, hb, ib, jb, kb, lb, mb, nb, ob) {
var pb = d(), qb = pb.K2.elev, rb = mb + nb, sb = ma(ib, true), tb = { w: sb.x1 - sb.x0, h: sb.z1 - sb.z0 }, ub = gb.E.T.titulo * 0.76 + gb.E.T.escala * 1.3 + 2.6, vb = la(gb);
var wb = na(fb, ib, jb, kb), xb = lb.map(function (Eb) { return ha.map(function (Fb) { var Gb = ka(fb, Eb, Fb); return [Gb.w, Gb.h]; }); });
function yb(Eb, Fb) { var Gb = null; k.escalasPlanta.forEach(function (Hb) { var Ib = 1000 / Hb; if (Gb == null && Hb >= (fb.denMin || 0) && tb.w * Ib <= Fb - 4 - wb.esq - wb.dir && tb.h * Ib <= Eb - ub - 3 - wb.cima - wb.baixo) Gb = Hb; }); return Gb || 200; }
function zb(Eb, Fb) { var Gb = (Eb - 7) / lb.length, Hb = 0; xb.forEach(function (Ib) { var Jb = 200; for (var Kb = ha.length - 1; Kb >= 0; Kb--) if (Ib[Kb][0] + 2 * (qb.cotaV + qb.margemV) <= Fb && Ib[Kb][1] + vb + 6 <= Gb) Jb = ha[Kb]; Hb = Math.max(Hb, Jb); }); return Hb; }
var Ab = null;
function Bb(Eb, Fb, Gb, Hb, Ib) {
var Jb = k.denPlantaBoa, Kb = yb(Gb, Fb), Lb = [Kb >= 200 ? 1 : 0, Math.max(Kb, Hb), Math.max(Kb, Jb) + Math.max(Hb, Jb), Kb, oa(ib, wb, ub, Fb, Gb, Kb) ? 0 : 1];
if (!Ab || qa(Lb, Ab.n)) Ab = { n: Lb, f: Eb, lado: Ib, den: [Kb, Hb] };
}
var Cb = k.escalasPlanta.map(function (Eb) { return (tb.w * 1000 / Eb + 4 + wb.esq + wb.dir + 0.2) / hb.w; }).filter(function (Eb) { return Eb > 0.25 && Eb < 0.75; });
if (ob) [k.fracPlanta].concat(ia, Cb).forEach(function (Eb) { Bb(Eb, hb.w * Eb, hb.h, zb(hb.h, hb.w * (1 - Eb) - ob), true); });
var Db = k.escalasPlanta.map(function (Eb) { return (tb.h * 1000 / Eb + ub + 3 + wb.cima + wb.baixo + 0.2) / (hb.h * rb); }).filter(function (Eb) { return Eb > 0.25 && Eb < 0.85; });
[mb / rb].concat(ia, Db).forEach(function (Eb) { Bb(Eb, hb.w, hb.h * rb * Eb, zb(hb.h * rb * (1 - Eb), hb.w), false); });
return { fPl: rb * Ab.f, fVi: rb * (1 - Ab.f), lado: Ab.lado, f: Ab.f, den: Ab.den };
}
function qa(fb, gb) { for (var hb = 0; hb < fb.length; hb++) if (fb[hb] !== gb[hb]) return fb[hb] < gb[hb]; return false; }
function ra(fb, gb, hb, ib, jb, kb, lb, mb, nb) {
var ob = d().K2.elev, pb = k.gapBloco, qb = la(gb) + k.folgaCelula * 2, rb = 2 * (ob.cotaV + ob.margemV), sb = k.denAlvo, tb = ma(ib, true), ub = na(fb, ib, jb, kb);
var vb = tb.x1 - tb.x0, wb = tb.z1 - tb.z0, xb = gb.E.T.titulo * 0.76 + gb.E.T.escala * 1.3 + 2.6;
var yb = lb.map(function (Kb) { var Lb = {}; ha.forEach(function (Mb) { var Nb = ka(fb, Kb, Mb); Lb[Mb] = { w: Nb.w + rb, h: Nb.h + qb }; }); return Lb; });
var zb = pa(fb, gb, hb, ib, jb, kb, lb.slice(0, 1), mb, nb, pb).den, Ab = Math.max(sb, zb[0]), Bb = Math.max(sb, zb[1]), Cb = null, Db;
function Eb(Kb, Lb, Mb, Nb) {
var Ob = hb.w * Mb, Pb = hb.w - Ob - pb;
k.escalasPlanta.forEach(function (Qb, Rb) {
var Sb = wb * 1000 / Qb + xb + 3 + ub.cima + ub.baixo;
if (Qb < (fb.denMin || 0) || Qb > Ab || vb * 1000 / Qb + 4 + ub.esq + ub.dir > Ob || Sb > hb.h) return;
ha.forEach(function (Tb, Ub) {
var Vb = pb * (Lb - 1), Wb = Tb <= Bb && Ub >= Rb - 1, Xb, Yb;
for (Xb = 0; Xb < Kb && Wb; Xb++) { if (Xb < Lb) { Vb += yb[Xb][Tb].h; Wb = yb[Xb][Tb].w <= Pb; } else Wb = yb[Xb][Tb].w <= Ob && Sb + pb + yb[Xb][Tb].h <= hb.h; }
if (!Wb || Vb > hb.h) return;
Yb = [Math.max(Qb, Tb), Qb + Tb, Qb, oa(ib, ub, xb, Ob, hb.h, Qb) ? 0 : 1, Kb - Lb, Nb];
if (!Cb || qa(Yb, Cb.nota)) Cb = { nota: Yb, n: Kb, nD: Lb, eP: Qb, eV: Tb, hP: Sb, wl: Ob, wr: Pb, sobra: (hb.h - Vb) / Lb };
});
});
}
function Fb(Kb) { [Kb, Kb - 1].forEach(function (Lb) { [k.fracPlanta].concat(ia).forEach(function (Mb, Nb) { Eb(Kb, Lb, Mb, Nb); }); }); }
for (Db = lb.length; Db > 1 && !Cb; Db--) Fb(Db);
if (!Cb) return null;
var Gb = { planta: { x: hb.x, y: hb.y, w: Cb.wl, h: hb.h }, cel: [], den: Cb.eV, dens: [Cb.eP, Cb.eV] }, Hb = hb.y, Ib, Jb;
for (Ib = 0; Ib < Cb.nD; Ib++) { Jb = yb[Ib][Cb.eV].h + Cb.sobra; Gb.cel.push({ x: hb.x + Cb.wl + pb, y: Hb, w: Cb.wr, h: Jb }); Hb += Jb + pb; }
if (Cb.nD < Cb.n) {
Jb = yb[Cb.nD][Cb.eV].h; Jb += (hb.h - Cb.hP - pb - Jb) / 2;
Gb.planta.h = hb.h - pb - Jb; Gb.cel.push({ x: hb.x, y: hb.y + Gb.planta.h + pb, w: Cb.wl, h: Jb });
}
return Gb;
}
function sa(fb, gb, hb, ib, jb) {
var kb = d(), lb = kb.perspectivaDe(fb, gb, hb); if (!lb) return 0;
var mb = kb.limitesIso(lb), nb = Math.min((ib - 2 * k.perspMargem) / Math.max(mb.u1 - mb.u0, 1e-6), jb ? jb.perspKMax : k.perspKMax);
return (mb.v1 - mb.v0) * nb + 2 * k.perspMargem + k.folgaIso + k.faixaTituloIso + (jb ? 4 : 0);
}
function ta(fb, gb, hb, ib, jb, kb) {
var lb = hb.R1, mb = hb.R2, nb = k.gapBloco, ob = d().K2.elev, pb = 2 * (ob.cotaV + ob.margemV), qb = la(gb) + k.folgaCelula * 2, rb = [];
if (fb._hIso == null || fb._hIsoW !== mb.w) { fb._hIso = sa(fb.cg, fb.am, ib, mb.w, fb.DT); fb._hIsoW = mb.w; }
var sb = mb.h - fb._hIso - nb; if (!fb._hIso || sb <= qb) return rb;
fb.phs.forEach(function (tb, ub) {
var vb = null; ha.forEach(function (Db) { var Eb = ka(fb.cg, tb, Db); if (vb == null && Eb.w + pb <= mb.w && Eb.h + qb + k.folgaSob <= sb) vb = Db; });
if (vb == null) return;
var wb = fb.phs.filter(function (Db) { return Db !== tb; }), xb = null, yb, zb, Ab = 0;
if (wb.length > 1) xb = ra(fb.cg, gb, lb, fb.am, ib, fb.d, wb, jb, kb);
if (xb) { zb = xb.dens; Ab = wb.length - xb.cel.length; }
else { yb = pa(fb.cg, gb, lb, fb.am, ib, fb.d, wb.slice(0, 1), wb.length ? jb : 1, wb.length ? kb : 0, wb.length && lb.w >= k.ladoALado ? nb : 0); zb = wb.length ? yb.den : [yb.den[0]]; Ab = Math.max(0, wb.length - 1); }
var Bb = ha.indexOf(zb[0]), Cb = Bb > 0 ? Math.max(vb, ha[Bb - 1]) : vb;
rb.push({ ph: tb, phs: wb.slice(0, xb ? xb.cel.length : 1), h: fb._hIso, den: Cb, dens: [zb[0], Math.max.apply(null, zb.slice(1).concat([Cb]))], fo: Ab, gr: xb });
});
return rb;
}
function ua(fb, gb, hb, ib, jb, kb, lb, mb) {
var nb = d(), ob = fb.avisos;
var pb = gb.E.T.titulo * 0.76 + gb.E.T.escala * 1.3 + 2.6;
function qb(ec, fc) {
var gc = ib.semRede || !fc.trs.length ? [] : ca(fb, ib, jb, fc, ec), hc = ea(gc);
var ic = { w: hb.w - 4 - hc.esq - hc.dir, h: hb.h - pb - 3 - hc.cima - hc.baixo }, jc = null;
k.escalasPlanta.forEach(function (lc) { if (lc < (fb.denMin || 0)) return; var mc = 1000 / lc; if (jc == null && (ec.x1 - ec.x0) * mc <= ic.w && (ec.z1 - ec.z0) * mc <= ic.h) jc = lc; });
var kc = jc != null;
if (!kc) jc = k.escalasPlanta[k.escalasPlanta.length - 1];
return { box: ec, locCh: gc, mg: hc, disp: ic, den: jc, coube: kc };
}
var rb = qb(ma(ib, true), kb);
if (ib.ate) {
var sb = qb(ma(ib), kb);
if (sb.coube && sb.den <= Math.max(rb.den, k.denComShaft)) rb = sb;
else if (kb.trs.some(function (ec) { return ec.externo; })) {
var tb = {}; for (var ub in kb) if (Object.prototype.hasOwnProperty.call(kb, ub)) tb[ub] = kb[ub];
tb.trs = kb.trs.filter(function (ec) { return !ec.externo; }); kb = tb;
rb = qb(rb.box, kb);
}
}
var vb = rb.box, wb = rb.locCh, xb = rb.mg, yb = rb.disp, zb = rb.den;
var Ab = 1000 / zb, Bb = (vb.x1 - vb.x0) * Ab, Cb = (vb.z1 - vb.z0) * Ab;
var Db = hb.x + 2 + xb.esq + (yb.w - Bb) / 2 - vb.x0 * Ab, Eb = hb.y + 1 + xb.cima + (yb.h - Cb) / 2 - vb.z0 * Ab;
V(fb, gb, hb.x + 1, Eb + vb.z1 * Ab + 2 + xb.baixo, "PLANTA DO AMBIENTE", "ESC 1:" + zb + " - alturas em m do piso acabado");
var Fb = "cpamb" + (fb.__clipN = (fb.__clipN || 0) + 1) + "_" + Math.round(hb.x * 10) + "_" + Math.round(hb.y * 10);
gb.add('<clipPath id="' + Fb + '"><rect x="' + t(vb.x0 * Ab + Db) + '" y="' + t(vb.z0 * Ab + Eb) + '" width="' + t((vb.x1 - vb.x0) * Ab) + '" height="' + t((vb.z1 - vb.z0) * Ab) + '"/></clipPath><g clip-path="url(#' + Fb + ')">');
var Gb = null;
if (!ib.semRede && kb.trs.length && nb.fotoPlanta) Gb = nb.fotoPlanta(fb, fb.grupo ? String(fb.grupo.id) : "", kb.trs, jb, { x0: vb.x0 * Ab, x1: vb.x1 * Ab, y0: vb.z0 * Ab, y1: vb.z1 * Ab }, Ab, { ocultar: kb.esconder });
if (Gb) gb.add('<image data-im="' + Gb.key + '" x="' + t(vb.x0 * Ab + Db) + '" y="' + t(vb.z0 * Ab + Eb) + '" width="' + t((vb.x1 - vb.x0) * Ab) + '" height="' + t((vb.z1 - vb.z0) * Ab) + '" preserveAspectRatio="none" href="' + Gb.href + '"/>');
var Hb = nb.listasArq(fb, jb);
if (Hb) {
var Ib = { paredes: [], pilares: [], vaos: [], moveis: [], ambientes: [] };
Hb.paredes.forEach(function (ec) { var fc = v(ec.pts, vb); if (fc.length >= 3) { var gc = {}; for (var hc in ec) gc[hc] = ec[hc]; gc.pts = fc; Ib.paredes.push(gc); } });
Hb.pilares.forEach(function (ec) { var fc = v(ec.pts, vb); if (fc.length >= 3) { var gc = {}; for (var hc in ec) gc[hc] = ec[hc]; gc.pts = fc; Ib.pilares.push(gc); } });
Hb.vaos.forEach(function (ec) { if (ec.x >= vb.x0 && ec.x <= vb.x1 && ec.z >= vb.z0 && ec.z <= vb.z1) Ib.vaos.push(ec); });
Hb.moveis.forEach(function (ec) { if (ec.x >= vb.x0 && ec.x <= vb.x1 && ec.z >= vb.z0 && ec.z <= vb.z1) Ib.moveis.push(ec); });
if (Gb) nb.arqDaFoto(gb, fb, Hb, vb, Ab, Db, Eb, [], null, true);
else { var Jb = nb.fundoArquitetura(fb, { paredes: Ib.paredes, pilares: Ib.pilares, vaos: Ib.vaos, moveis: Ib.moveis, ambientes: Ib.ambientes }, Ab, Db, Eb);
gb.add(Jb.svg); if (gb.caixas) Jb.textos.forEach(function (ec) { gb.caixas.push(ec); }); }
}
var Kb = nb.ehLoucaDe ? nb.ehLoucaDe(fb.redeTotal || fb.rede) : function (ec) { return nb.APARELHO_RE.test(i(ec.famId)); };
try {
nb.linhasLoucas(fb.modelo.estado, fb.modelo.avaliarFam, [0, 1, 0], function (ec) { return Kb(ec) && !(nb.caixaAcima && nb.caixaAcima(ec, jb)) && ec.x >= vb.x0 && ec.x <= vb.x1 && ec.z >= vb.z0 && ec.z <= vb.z1 && ec.y >= jb.cota - 0.7 && ec.y < jb.topo; })
.forEach(function (ec) { var fc = [ec[0][0], ec[1][0]], gc = [ec[0][2], ec[1][2]]; if (fc[0] < vb.x0 || fc[0] > vb.x1 || fc[1] < vb.x0 || fc[1] > vb.x1 || gc[0] < vb.z0 || gc[0] > vb.z1 || gc[1] < vb.z0 || gc[1] > vb.z1) return; gb.linha(ec[0][0] * Ab + Db, ec[0][2] * Ab + Eb, ec[1][0] * Ab + Db, ec[1][2] * Ab + Eb, "HID-LOUCA"); });
} catch (ec) { fb.avisos.push("Ambiente " + ib.nome + ": louças pelo contorno real falharam (" + (ec && ec.message) + ")."); }
gb.add("</g>");
h(ib.pendentes).forEach(function (ec) {
if (ec.x < vb.x0 || ec.x > vb.x1 || ec.z < vb.z0 || ec.z > vb.z1) return;
var fc = ec.x * Ab + Db, gc = ec.z * Ab + Eb;
gb.circ(fc, gc, 2.2, "HID-PEND"); gb.circ(fc, gc, 0.6, "HID-PEND");
gb.texto(fc + 3.2, gc + 0.8, ec.nome + "  " + (ec.alt >= 0 ? "+" : "") + r(ec.alt, 2) + " - A LIGAR", 2.1, { cor: "#c00000" });
});
function Lb() {
h(fb.modelo && fb.modelo.estado && fb.modelo.estado.familias).forEach(function (ec) {
if (!ec || ec.famId !== "hid-caixa-gordura" || ec.x < vb.x0 || ec.x > vb.x1 || ec.z < vb.z0 || ec.z > vb.z1) return;
var fc = ec.inst || {}, gc = Number(fc.Diametro) || 0.3, hc = ec.x * Ab + Db, ic = ec.z * Ab + Eb, jc = gc >= 0.4 - 1e-9;
gb.circ(hc, ic, gc / 2 * Ab, "HID-SIMBOLO");
var kc = String(fc.Nome || "CG").split(" ")[0], lc = kc.length * 1.1, mc = gc / 2 * Ab, nc = 1.1;
function oc(rc) {
var sc = true;
h(gb.caixas).forEach(function (tc) { var uc = h(tc.p).map(function (wc) { return wc[0]; }), vc = h(tc.p).map(function (wc) { return wc[1]; }); if (uc.length && Math.min.apply(null, uc) < rc[2] && Math.max.apply(null, uc) > rc[0] && Math.min.apply(null, vc) < rc[3] && Math.max.apply(null, vc) > rc[1]) sc = false; });
h(mb && mb.tubos).forEach(function (tc) {
var uc = rc[0] - 0.6, vc = rc[2] + 0.6, wc = rc[1] - 0.6, xc = rc[3] + 0.6, yc = tc[2] - tc[0], zc = tc[3] - tc[1], Ac = 0, Bc = 1, Cc = [-yc, yc, -zc, zc], Dc = [tc[0] - uc, vc - tc[0], tc[1] - wc, xc - tc[1]], Ec, Fc = true;
for (Ec = 0; Ec < 4; Ec++) { if (Cc[Ec] === 0) { if (Dc[Ec] < 0) Fc = false; } else { var Gc = Dc[Ec] / Cc[Ec]; if (Cc[Ec] < 0) { if (Gc > Bc) Fc = false; else if (Gc > Ac) Ac = Gc; } else { if (Gc < Ac) Fc = false; else if (Gc < Bc) Bc = Gc; } } }
if (Fc && Ac <= Bc) sc = false;
});
return sc;
}
var pc = [{ r: [hc - mc - 1 - lc, ic - nc, hc - mc - 1, ic + nc], x: hc - mc - 1, al: "D" }, { r: [hc + mc + 1, ic - nc, hc + mc + 1 + lc, ic + nc], x: hc + mc + 1, al: "E" },
{ r: [hc - lc / 2, ic - mc - 1 - 2 * nc, hc + lc / 2, ic - mc - 1], x: hc, y: ic - mc - 1 - nc, al: "C" }, { r: [hc - lc / 2, ic + mc + 1, hc + lc / 2, ic + mc + 1 + 2 * nc], x: hc, y: ic + mc + 1 + nc, al: "C" }];
var qc = pc.filter(function (rc) { return oc(rc.r); })[0];
if (qc) gb.texto(qc.x, qc.y != null ? qc.y : ic, kc, 1.8, { al: qc.al, meio: true, cor: k.cor.tinta, peso: 0.2 });
else fb.avisos.push("Ambiente " + ib.nome + ": o nome " + kc + " da caixa de gordura não coube na planta (consta na lista e nas notas).");
});
}
if (ib.semRede || !kb.trs.length) { Lb(); return { den: zb }; }
var Mb = {}; for (var Nb in fb) if (Object.prototype.hasOwnProperty.call(fb, Nb)) Mb[Nb] = fb[Nb];
Mb.pv = jb; Mb.n = 0; Mb.D = gb;
var Ob = {}; for (var Pb in fb.rede) if (Object.prototype.hasOwnProperty.call(fb.rede, Pb)) Ob[Pb] = fb.rede[Pb];
Ob.pecas = kb.pecas; Ob.conexoes = kb.cxs; Mb.rede = Ob;
var Qb = [], Rb = [], Sb = {};
kb.trs.forEach(function (ec) { Sb[ec.sistema === "ventilacao" ? "esgoto" : ec.sistema] = 1; });
Object.keys(Sb).forEach(function (ec) {
var fc = kb.trs.filter(function (hc) { return hc.sistema === ec || (ec === "esgoto" && hc.sistema === "ventilacao"); });
Mb.sis = ec; Mb.trs = fc;
var gc = nb.formasDe(Mb, fc); if (gc) { Qb = Qb.concat(gc.polys); Rb = Rb.concat(gc.segs); }
});
var Tb = { polys: Qb, segs: Rb };
gb.add('<g clip-path="url(#' + Fb + ')">');
if (!Gb) nb.formasPlanta(gb, Mb, kb.trs, Ab, Db, Eb, Tb);
nb.marcarVistos(gb, kb.trs);
gb.add("</g>");
var Ub = { x0: vb.x0 * Ab + Db, x1: vb.x1 * Ab + Db, z0: vb.z0 * Ab + Eb, z1: vb.z1 * Ab + Eb };
nb.bordasTubo(Tb, Ab, Db, Eb).forEach(function (ec) { var fc = w(ec[0], ec[1], ec[2], ec[3], Ub); if (fc) { fc.id = ec.id; mb.tubos.push(fc); } });
var Vb = {};
kb.ligs.forEach(function (ec) { if (ec.tipo !== "aparelho") return; var fc = kb.trPorId[ec.trecho]; (Vb[ec.alvo] = Vb[ec.alvo] || []).push({ s: fc ? fc.sistema : "", alt: ec.y - jb.cota }); });
function Wb(ec, fc) {
var gc = Vb[ec.alvo]; if (!gc || !gc.length) return fc;
var hc = []; gc.forEach(function (ic) { var jc = (o[ic.s === "ventilacao" ? "esgoto" : ic.s] || "") + " " + (ic.alt >= 0 ? "+" : "") + r(ic.alt, 2); if (hc.indexOf(jc) < 0) hc.push(jc); });
return fc + "  " + hc.join(" · ");
}
var Xb = ga(fb, kb, jb, zb, vb, ib);
var Yb = [], Zb = { x: { a: 0, b: 0 }, z: { a: 0, b: 0 } }, _b = k.cotaLocFolgaTexto;
wb.forEach(function (ec) {
var fc = k.cotaLocOff0 + (Zb[ec.eixo][ec.lado]++) * k.cotaLocPasso, gc = ec.lado === "a" ? 1 : -1, hc = [ec.face].concat(ec.cm.map(function (mc) { return ec.face + gc * mc / 100; })).map(function (mc) { return mc * Ab; });
var ic = Math.min.apply(null, hc) - _b, jc = Math.max.apply(null, hc) + _b;
if (ec.eixo === "x") { var kc = (ec.lado === "a" ? vb.z0 * Ab - fc : vb.z1 * Ab + fc); Yb.push([ic, kc - _b, jc, kc + _b]); }
else { var lc = (ec.lado === "a" ? vb.x0 * Ab - fc : vb.x1 * Ab + fc); Yb.push([lc - _b, ic, lc + _b, jc]); }
});
var $b = [];
Object.keys(Sb).forEach(function (ec) { if (nb.cotasFundoDoPav) $b = $b.concat(nb.cotasFundoDoPav(fb, ec, jb, zb, true).filter(function (fc) { return fc.x >= ib.x0 && fc.x <= ib.x1 && fc.y >= ib.z0 && fc.y <= ib.z1; })); });
var ac = nb.plantaPrim(fb.rede, fb.ix, "", kb.trs, fb.pavs, Ab, { medio: true, nome: fb.nomeAp, colunas: fb.colunas, cotasFundo: $b, obstaculos: nb.obstaculosFormas(Tb, Ab).concat(Yb, nb.pegadaRegistros(fb.rede, kb.trs, Ab, function (ec, fc) { return kb.acess.indexOf(fc) >= 0; })), limite: { x0: hb.x - Db, y0: hb.y - Eb, x1: hb.x + hb.w - Db, y1: hb.y + hb.h - Eb }, segExtra: nb.bordasTubo(Tb, Ab, 0, 0), deTubo: nb.deTubo, textoPonto: Wb, etiquetas: Xb,
noPapel: function (ec, fc) { return (fc ? kb.acess : kb.ligs).indexOf(fc || ec) >= 0; } });
h(ac.avisos).forEach(function (ec) { ob.push("Ambiente " + ib.nome + ": " + ec); });
if (Gb) {
var bc = { tubos: [], cotas: mb.cotas, pecas: mb.pecas }, cc = { x0: (ib.x0 - 0.12) * Ab + Db, x1: (ib.x1 + 0.12) * Ab + Db, z0: (ib.z0 - 0.12) * Ab + Eb, z1: (ib.z1 + 0.12) * Ab + Eb };
nb.desenhar(gb, ac, Db, Eb, bc);
bc.tubos.forEach(function (ec) { var fc = w(ec[0], ec[1], ec[2], ec[3], cc); if (fc) mb.tubos.push(fc); });
if (bc.pecas && !mb.pecas) mb.pecas = bc.pecas;
} else {
var dc = { tubos: [], cotas: mb.cotas, pecas: mb.pecas };
nb.desenhar(gb, ac, Db, Eb, dc);
dc.tubos.forEach(function (ec) { var fc = w(ec[0], ec[1], ec[2], ec[3], Ub); if (fc) { fc.id = ec.id; mb.tubos.push(fc); } });
if (dc.pecas && !mb.pecas) mb.pecas = dc.pecas;
}
fb.prims.push(ac);
fa(gb, da(wb, Ab, gb.E.T.cota), vb, Ab, Db, Eb, mb, hb);
return { den: zb, rotularCg: Lb };
}
function va(fb) {
var gb = Infinity, hb = Infinity, ib = -Infinity, jb = -Infinity;
function kb(lb, mb) { if (lb < gb) gb = lb; if (lb > ib) ib = lb; if (mb < hb) hb = mb; if (mb > jb) jb = mb; }
h(fb.linhas).forEach(function (lb) { if (lb.oculto) return; kb(lb.x1, lb.y1); kb(lb.x2, lb.y2); });
h(fb.simbolos).forEach(function (lb) { if (lb.box) { kb(lb.box[0], lb.box[1]); kb(lb.box[2], lb.box[3]); } });
h(fb.textos).forEach(function (lb) { if (lb.box) { kb(lb.box[0], lb.box[1]); kb(lb.box[2], lb.box[3]); } });
return { x0: gb, y0: hb, x1: ib, y1: jb };
}
function wa(fb, gb, hb, ib) {
var jb = d(), kb = [], lb = 0.45, mb = false;
try {
jb.paredesHidraulicas(fb, hb).forEach(function (nb) {
var ob = nb.w, pb = ob.c[0] + ob.n[0] * nb.lado * (ob.esp / 2 + 0.2), qb = ob.c[1] + ob.n[1] * nb.lado * (ob.esp / 2 + 0.2);
var rb = jb.listasArq(fb, hb), sb = g(), tb = gb.arq && gb.arq.id;
if (tb != null && nb.comodo != null) { if (String(nb.comodo) !== String(tb)) return; }
else if (pb < gb.x0 - lb || pb > gb.x1 + lb || qb < gb.z0 - lb || qb > gb.z1 + lb) return;
nb.pv = hb; nb.nPontosTodos = nb.pts.filter(function (ub) { return ub.tipo === "aparelho"; }).length;
nb.nPontos = nb.pts.filter(function (ub) { if (ub.tipo !== "aparelho") return false; var vb = tb && rb ? I(fb, rb, sb, ub) : null; return vb == null || vb === tb; }).length;
kb.push(nb);
});
mb = kb.some(function (nb) { return nb.nPontos > 0; });
if (mb) kb = kb.filter(function (nb) { return nb.nPontos > 0; });
else kb.forEach(function (nb) { nb.nPontos = nb.nPontosTodos; });
} catch (nb) { fb.avisos.push("Ambiente " + gb.nome + ": paredes hidráulicas para a vista cotada falharam (" + (nb && nb.message) + ")."); }
kb.sort(function (nb, ob) { return (ob.nPontos * 6 + ob.trs.length + ob.w.L * 0.05) - (nb.nPontos * 6 + nb.trs.length + nb.w.L * 0.05); });
kb = kb.slice(0, ib && mb ? k.maxElevacoes : 1);
if (gb && gb.chamada) kb = kb.map(function (nb) { return xa(nb, gb); }).filter(Boolean);
return kb;
}
function xa(fb, gb) {
var hb = fb.parede || fb.w, ib = 0.1;
if (!hb || !hb.u || !hb.c) return fb;
var jb = function (yb) { return (yb.x - hb.c[0]) * hb.u[0] + (yb.z - hb.c[1]) * hb.u[1]; };
var kb = [[gb.x0, gb.z0], [gb.x1, gb.z0], [gb.x0, gb.z1], [gb.x1, gb.z1]].map(function (yb) { return jb({ x: yb[0], z: yb[1] }); });
var lb = Math.max(-hb.L / 2, Math.min.apply(null, kb) - ib), mb = Math.min(hb.L / 2, Math.max.apply(null, kb) + ib);
if (fb.faixa) { lb = Math.max(lb, fb.faixa[0]); mb = Math.min(mb, fb.faixa[1]); }
if (!(mb - lb > 0.05)) return null;
var nb = function (yb) { var zb = jb(yb); return zb >= lb - 1e-6 && zb <= mb + 1e-6; };
var ob = h(fb.pts).filter(nb), pb = h(fb.acess).filter(function (yb) { return yb.centro && nb(yb.centro); });
if (!ob.some(function (yb) { return yb.tipo === "aparelho"; })) return null;
var qb = function (yb) {
var zb = jb(yb.p1), Ab = jb(yb.p2), Bb = Math.min(zb, Ab), Cb = Math.max(zb, Ab);
if (Cb < lb - 1e-6 || Bb > mb + 1e-6) return null;
if (Bb >= lb - 1e-6 && Cb <= mb + 1e-6) return yb;
var Db = function (Gb) { var Hb = (Gb - zb) / (Ab - zb); return { x: yb.p1.x + (yb.p2.x - yb.p1.x) * Hb, y: yb.p1.y + (yb.p2.y - yb.p1.y) * Hb, z: yb.p1.z + (yb.p2.z - yb.p1.z) * Hb }; };
var Eb = {}; for (var Fb in yb) if (Object.prototype.hasOwnProperty.call(yb, Fb)) Eb[Fb] = yb[Fb];
Eb.p1 = zb < lb ? Db(lb) : (zb > mb ? Db(mb) : yb.p1); Eb.p2 = Ab < lb ? Db(lb) : (Ab > mb ? Db(mb) : yb.p2);
return Eb;
};
var rb = h(fb.trs).map(qb).filter(Boolean);
if (!rb.length) return null;
var sb = {}; for (var tb in fb) if (Object.prototype.hasOwnProperty.call(fb, tb)) sb[tb] = fb[tb];
var ub = {}; for (var vb in fb.w) if (Object.prototype.hasOwnProperty.call(fb.w, vb)) ub[vb] = fb.w[vb]; ub.L = mb - lb;
var wb = (lb + mb) / 2, xb = function (yb) { return (yb.x - hb.c[0]) * hb.n[0] + (yb.z - hb.c[1]) * hb.n[1]; };
sb.w = ub; sb.faixa = [lb, mb]; sb.loc = function (yb) { return { s: jb(yb) - wb, d: xb(yb) }; };
sb.pts = ob; sb.acess = pb; sb.trs = rb; sb.nPontos = sb.nPontosTodos = ob.filter(function (yb) { return yb.tipo === "aparelho"; }).length; sb.recorteChamada = true;
return sb;
}
function ya(fb, gb, hb, ib, jb, kb, lb, mb) {
mb = mb || {};
var nb = d(), ob = fb.avisos, pb = lb.length, qb = (hb.h - 7) / pb, rb = "VISTA COTADA", sb = mb.grade && mb.grade.cel.length >= pb ? mb.grade : null;
void rb;
lb.forEach(function (tb, ub) {
var vb = sb ? sb.cel[ub] : { x: hb.x, y: hb.y + 6 + ub * qb, w: hb.w, h: qb }, wb = sb ? k.folgaCelula * 2 : 6;
tb.louca = true; tb.cotaV = nb.K2.elev.cotaV; tb.n = ub + 1;
var xb = ha.indexOf(mb.denPlanta), yb = nb.K2.elev, zb = null, Ab = null, Bb = null, Cb = sb ? ha.slice(ha.indexOf(sb.den)) : xb > 1 ? ha.slice(xb - 1) : ha, Db = yb.cotaV + yb.margemV, Eb = Db, Fb = la(gb);
for (var Gb = 0; Gb < Cb.length && zb == null; Gb++) {
var Hb = nb.desenhoCorte(fb, tb, 1000 / Cb[Gb]), Ib = va(Hb);
if (Ib.x1 - Ib.x0 + Db + Eb <= vb.w + 1e-6 && Ib.y1 - Ib.y0 + Fb + wb <= vb.h + 1e-6) { zb = Cb[Gb]; Ab = Hb; Bb = Ib; }
}
if (zb == null) { zb = Cb[Cb.length - 1]; Ab = nb.desenhoCorte(fb, tb, 1000 / zb); Bb = va(Ab); ob.push("Ambiente " + ib.nome + ": a vista cotada não coube nem na 1:" + zb + "."); }
var Jb = vb.x + Db + (vb.w - Db - Eb - (Bb.x1 - Bb.x0)) / 2 - Bb.x0, Kb = vb.y + 2 - Bb.y0;
Z(gb, "elevacao", "1:" + zb, vb, function () {
nb.desenhar(gb, Ab, Jb, Kb, kb);
var Lb = 1000 / zb;
var Mb = nb.cadeiasElevacao(gb, Ab, tb, Lb, Jb, Kb, kb, { folgaH: yb.folgaH, semCotaV: !!mb.semCotaV });
var Nb = Ab.yFundo + Kb + yb.folgaH + yb.folgaTit * 2; if (Mb && isFinite(Mb.yMax)) Nb = Math.max(Nb, Mb.yMax + yb.folgaTit / 2);
var Ob = yb.titulo + " - " + i(ib.nome).toUpperCase() + (tb.letra ? " - PAREDE " + tb.letra : ""),
Pb = nb.K2.tituloVista, Qb = Math.max(k.tituloK * (gb._kFolha || 1), Pb.kMin);
var Rb = (2 * Pb.r + Pb.folgaNome) * Qb + nb.larguraNota(Ob, Pb.hNome * Qb) + 4, Sb = Math.max(vb.x + 1, Math.min(Jb + Bb.x0, vb.x + vb.w - 1 - Rb)), Tb = gb._tituloMaxW;
gb._tituloMaxW = vb.x + vb.w - Sb - 1;
try { V(fb, gb, Sb, Nb, Ob, "ESC 1:" + zb + " - cotas em m"); } finally { gb._tituloMaxW = Tb; }
if (nb.referenciaElev) nb.referenciaElev(gb, tb);
});
h(Ab.avisos).forEach(function (Lb) { ob.push("Ambiente " + ib.nome + " (vista): " + Lb); });
fb.prims.push(Ab);
});
return { n: pb };
}
function za(fb, gb, hb, ib, jb, kb, lb, mb) {
var nb = d();
var ob = fb.grupo && fb.vistasIso ? (fb.vistasIso[(ib.id || ib.nomeBase || ib.nome) + "|" + fb.grupo.id] || null) : null;
if (ob && ob.hidIso) {
var pb = {}; for (var qb in fb) if (Object.prototype.hasOwnProperty.call(fb, qb)) pb[qb] = fb[qb];
pb.cfg = {}; for (var rb in fb.cfg) if (Object.prototype.hasOwnProperty.call(fb.cfg, rb)) pb.cfg[rb] = fb.cfg[rb];
pb.cfg.perspectiva = { vista: ob.hidIso.quadrante || "SE", ambientes: h(fb.cfg && fb.cfg.perspectiva && fb.cfg.perspectiva.ambientes) };
fb = pb; ib = Aa(ib, ob);
}
var sb = nb.perspectivaDe(fb, ib, jb);
if (sb) {
var tb = {}; for (var ub in fb) if (Object.prototype.hasOwnProperty.call(fb, ub)) tb[ub] = fb[ub];
tb.vistaIso = ob;
tb.raster = fb.grupo && fb.rasters ? (fb.rasters[(ib.id || ib.nomeBase || ib.nome) + "|" + fb.grupo.id] || null) : null; if (!tb.raster && nb.rasterDe) tb.raster = nb.rasterDe(sb); tb.agruparBaloes = !!(fb.grupo && (tb.raster || fb.agruparBaloes)); tb.D = gb; tb.persp = sb; tb.areaPersp = { x: hb.x, y: hb.y, w: hb.w, h: hb.h - k.faixaTituloIso - (mb ? 4 : 0) }; tb.semLegenda = true; tb.perspKMax = mb ? mb.perspKMax : k.perspKMax; tb.perspMargem = k.perspMargem; tb.chk = lb; tb.titulo = "";
var vb = {}, wb = 0;
tb.destaque = function (Db, Eb) {
if (wb >= 4) return null;
if (tb.codigoConexao(Db)) return null;
var Fb = null;
if (Eb === "cx" && /^(reducao|te_reducao|te_inspecao|uniao|cruzeta)/.test(i(Db.tipo))) Fb = i(Db.nome || Db.tipo) + " " + i(Db.dn) + (Db.dn2 ? " x " + Db.dn2 : "") + " mm";
else if (Eb === "peca" && /^(caixa_sifonada|ralo|terminal_ventilacao|caixa_gordura)/.test(i(Db.peca))) Fb = (nb.rotuloPecaPlanta(fb.rede, Db.id) || i(Db.peca).replace(/_/g, " ")).replace(/^\w/, function (Gb) { return Gb.toUpperCase(); });
if (!Fb || vb[Fb]) return null;
vb[Fb] = 1; wb++; return Fb;
};
tb.codigoConexao = function (Db) { return Db && Db.peca ? kb.codigoDe(Db, "peca") : kb.codigoDe(Db, "cx"); };
var xb = h(gb.s).length;
nb.folhaPerspectiva(tb);
var yb = nb.caixaDoSvg(h(gb.s).slice(xb).join("")), zb = yb ? yb.y1 : Infinity, Ab = /<text\b[^>]*? y="([\d.]+)"/g, Bb, Cb = h(gb.s).slice(xb).join("");
while ((Bb = Ab.exec(Cb))) if (zb < +Bb[1]) zb = +Bb[1];
V(fb, gb, hb.x + 1, Math.min(hb.y + hb.h - k.faixaTituloIso, zb + k.folgaTituloIso), "ISOMÉTRICO 30°", "SEM ESCALA (vista " + (sb.vistaNome || sb.vista) + ")");
lb.nBaloes = tb.nBaloes; lb.nBaloesPecas = tb.nBaloesPecas;
if (tb.vistaRes) { lb.vistaRes = tb.vistaRes; lb.nBaloes = tb.vistaRes.itens.filter(function (Db) { return Db.tipo === "codigo"; }).length; lb.kUsado = tb.kUsado; }
} else fb.avisos.push("Ambiente " + ib.nome + ": sem tubulação para o isométrico.");
}
function Aa(fb, gb) {
var hb = gb && gb.hidIso && gb.hidIso.caixa, ib = {}; for (var jb in fb) if (Object.prototype.hasOwnProperty.call(fb, jb)) ib[jb] = fb[jb];
if (hb && isFinite(hb.x0) && isFinite(hb.x1) && isFinite(hb.z0) && isFinite(hb.z1) && hb.x1 > hb.x0 && hb.z1 > hb.z0) { ib.x0 = hb.x0; ib.x1 = hb.x1; ib.z0 = hb.z0; ib.z1 = hb.z1; }
return ib;
}
function Ba(fb, gb, hb, ib) {
var jb = d(), kb = ib.hidIso.grupo, lb = K(kb); if (!lb) return null;
var mb = L(fb, kb), nb = {}; for (var ob in gb) if (Object.prototype.hasOwnProperty.call(gb, ob)) nb[ob] = gb[ob];
nb.nomeBase = gb.nome; nb.nome = gb.nome + " - " + lb.nome;
var pb = jb.perspectivaDe(mb, nb, hb); if (!pb) return null;
mb.yCorte = pb.yT;
var qb = {}; for (var rb in mb) if (Object.prototype.hasOwnProperty.call(mb, rb)) qb[rb] = mb[rb];
qb.cfg = {}; for (var sb in fb.cfg) if (Object.prototype.hasOwnProperty.call(fb.cfg, sb)) qb.cfg[sb] = fb.cfg[sb];
qb.cfg.perspectiva = { vista: ib.hidIso.quadrante || "SE", ambientes: h(fb.cfg && fb.cfg.perspectiva && fb.cfg.perspectiva.ambientes) };
var tb = Aa(nb, ib), ub = jb.perspectivaDe(qb, tb, hb);
return ub ? { cg: qb, am: tb, pz: ub, chave: (nb.id || nb.nomeBase || nb.nome) + "|" + kb } : null;
}
function Ca(fb, gb, hb, ib) {
var jb = d(), kb = ib && ib.hidIso || {}, lb = ma(gb);
var mb = jb.listasArq(fb, hb), nb = [], ob = [], pb = [], qb = [], rb = c().K2;
if (mb) {
h(mb.paredes).forEach(function (tb) { var ub = v(tb.pts, lb); if (ub.length >= 3) nb.push({ pts: ub }); });
h(mb.pilares).forEach(function (tb) { var ub = v(tb.pts, lb); if (ub.length >= 3) ob.push({ pts: ub }); });
}
var sb = j(kb.corte, 1.2);
try {
jb.linhasLoucas(fb.modelo.estado, fb.modelo.avaliarFam, [0, 1, 0], function (tb) {
var ub = i(tb.famId), vb = jb.APARELHO_RE.test(ub), wb = !vb && !k.foraDaPlanta.test(ub) && tb.y < hb.cota + sb;
if (jb.famForaDoGrupo && jb.famForaDoGrupo(ub, K(kb.grupo))) return false;
return (vb || wb) && tb.x >= lb.x0 && tb.x <= lb.x1 && tb.z >= lb.z0 && tb.z <= lb.z1 && tb.y >= hb.cota - 0.7 && tb.y < hb.topo; }
, K(kb.grupo)).forEach(function (tb) { var ub = w(tb[0][0], tb[0][2], tb[1][0], tb[1][2], lb); if (!ub) return; pb.push([[ub[0], hb.cota + sb - 0.01, ub[1]], [ub[2], hb.cota + sb - 0.01, ub[3]]]); });
} catch (tb) { qb.push("louças pelo contorno real falharam (" + (tb && tb.message) + ")"); }
return { box: lb, paredes: nb, pilares: ob, loucas: pb, cotaPiso: hb.cota, yCorte: hb.cota + sb, arqCor: (rb && rb.arq && rb.arq.preench) || "#e4e4e4", arqContorno: (rb && rb.arq && rb.arq.contorno) || "#8c8c8c", corLouca: (rb && rb.arq && rb.arq.louca) || "#9a9a9a", avisos: qb };
}
function Da(fb, gb, hb, ib) {
var jb = { nome: ib.nome, hidIso: {} }; for (var kb in ib.hidIso) if (Object.prototype.hasOwnProperty.call(ib.hidIso, kb)) jb.hidIso[kb] = ib.hidIso[kb];
jb.hidIso.quadrante = "SE"; return Ba(fb, gb, hb, jb);
}
function Ea() { return b("AcoPranchas", "./acopranchas.js"); }
function Fa(fb, gb, hb, ib, jb, kb, lb, mb, nb, ob) {
var pb = d(), qb = fb.avisos, rb = Ca(fb, ib, jb, nb), sb = rb.box, tb = a.HidVistaIso || (typeof require === "function" ? require("./hidvistaiso.js") : null);
var ub = k.baloesNaPlanta ? k.colunaPlanta : k.colunaPlantaSem, vb = gb.E.T.titulo * 0.76 + gb.E.T.escala * 1.3 + 2.6, wb = { w: hb.w - 4 - 2 * ub, h: hb.h - vb - 3 }, xb = null;
k.escalasPlanta.forEach(function (Xb) { if (Xb < (fb.denMin || 0)) return; var Yb = 1000 / Xb; if (xb == null && (sb.x1 - sb.x0) * Yb <= wb.w && (sb.z1 - sb.z0) * Yb <= wb.h) xb = Xb; });
if (xb == null) xb = k.escalasPlanta[k.escalasPlanta.length - 1];
var yb = 1000 / xb, zb = (sb.x1 - sb.x0) * yb, Ab = (sb.z1 - sb.z0) * yb, Bb = hb.x + 2 + ub + (wb.w - zb) / 2 - sb.x0 * yb, Cb = hb.y + vb + (wb.h - Ab) / 2 - sb.z0 * yb;
V(fb, gb, hb.x + 1, hb.y, "PLANTA DO AMBIENTE", "ESC 1:" + xb + " - plano de corte a " + r(j(nb.hidIso.corte, 1.2), 2) + " m do piso acabado");
var Db = sb.x0 * yb + Bb, Eb = sb.z0 * yb + Cb;
gb.add('<rect x="' + t(Db) + '" y="' + t(Eb) + '" width="' + t(zb) + '" height="' + t(Ab) + '" fill="#ffffff" stroke="none"/>');
gb.add('<image data-im="' + ob.key + '" x="' + t(Db) + '" y="' + t(Eb) + '" width="' + t(zb) + '" height="' + t(Ab) + '" preserveAspectRatio="none" href="' + ob.href + '"/>');
var Fb = {};
kb.ligs.forEach(function (Xb) { if (Xb.tipo !== "aparelho") return; var Yb = kb.trPorId[Xb.trecho]; (Fb[Xb.alvo] = Fb[Xb.alvo] || []).push({ s: Yb ? Yb.sistema : "", alt: Xb.y - jb.cota }); });
function Gb(Xb, Yb) {
var Zb = Fb[Xb.alvo]; if (!Zb || !Zb.length) return Yb;
var _b = []; Zb.forEach(function ($b) { var ac = (o[$b.s === "ventilacao" ? "esgoto" : $b.s] || "") + " " + ($b.alt >= 0 ? "+" : "") + r($b.alt, 2); if (_b.indexOf(ac) < 0) _b.push(ac); });
return Yb + "  " + _b.join(" · ");
}
var Hb = {}; for (var Ib in fb.rede) if (Object.prototype.hasOwnProperty.call(fb.rede, Ib)) Hb[Ib] = fb.rede[Ib];
Hb.pecas = kb.pecas; Hb.conexoes = kb.cxs;
var Jb = ga(fb, kb, jb, xb, sb, ib);
var Kb = pb.plantaPrim(Hb, fb.ix, "", kb.trs, fb.pavs, yb, { medio: true, nome: fb.nomeAp, colunas: fb.colunas, deTubo: pb.deTubo, textoPonto: Gb, devolverPend: true, etiquetas: Jb });
h(Kb.avisos).forEach(function (Xb) { qb.push("Ambiente " + ib.nome + ": " + Xb); });
var Lb = h(Kb.pend).map(function (Xb) { var Yb = {}; for (var Zb in Xb) if (Object.prototype.hasOwnProperty.call(Xb, Zb)) Yb[Zb] = Xb[Zb]; Yb.anchors = h(Xb.anchors).map(function (_b) { return [_b[0] + Bb, _b[1] + Cb]; }); return Yb; });
h(Kb.simbolos).forEach(function (Xb) { if (Xb.tipo === "seta" && Xb.pts) gb.cheio(Xb.pts.map(function (Yb) { return [Yb[0] + Bb, Yb[1] + Cb]; }), "#000"); });
var Mb = [];
h(kb.cxs).forEach(function (Xb) { var Yb = lb.codigoDe(Xb, "cx"); if (Yb) Mb.push({ cod: Yb, p: [Xb.x * yb + Bb, Xb.z * yb + Cb], id: Xb.id }); });
h(kb.pecas).forEach(function (Xb) { var Yb = lb.codigoDe(Xb, "peca"); if (Yb) Mb.push({ cod: Yb, p: [Xb.x * yb + Bb, Xb.z * yb + Cb], id: Xb.id }); });
var Nb = [3, 5, 8, 12, 18, 26, 38], Ob = [];
for (var Pb = 0; Pb < Nb.length; Pb++) {
Ob = [];
Mb.forEach(function (Xb) { var Yb = null; Ob.forEach(function (Zb) { if (!Yb && Zb.cod === Xb.cod && Math.hypot(Zb.p[0] - Xb.p[0], Zb.p[1] - Xb.p[1]) <= Nb[Pb]) Yb = Zb; }); if (Yb) { Yb.n++; Yb.ids.push(Xb.id); } else Ob.push({ cod: Xb.cod, p: Xb.p, n: 1, ids: [Xb.id] }); });
if (Ob.length <= 14) break;
}
if (k.baloesNaPlanta) Ob.forEach(function (Xb) { Lb.push({ s: Xb.n > 1 ? Xb.cod + " x" + Xb.n : Xb.cod, cod: Xb.cod, n: Xb.n, ids: Xb.ids, tipo: "codigo", anchors: [Xb.p], trecho: Xb.ids[0] }); });
var Qb = [], Rb = [];
h(kb.trs).forEach(function (Xb) {
var Yb = Xb.vertical ? [Xb.p1.x, Xb.p1.z, Xb.p2.x, Xb.p2.z] : w(Xb.p1.x, Xb.p1.z, Xb.p2.x, Xb.p2.z, sb); if (!Yb) return;
var Zb = Math.max(pb.deTubo(Xb) / 1000 * yb / 2, 0.4), _b = [Yb[0] * yb + Bb, Yb[1] * yb + Cb], $b = [Yb[2] * yb + Bb, Yb[3] * yb + Cb];
if (Xb.vertical) Rb.push([_b[0] - Zb, _b[1] - Zb, _b[0] + Zb, _b[1] + Zb]); else {
Qb.push([_b[0], _b[1], $b[0], $b[1], Zb]);
var ac = w(Xb.p1.x, Xb.p1.z, Xb.p2.x, Xb.p2.z, { x0: ib.x0 - 0.12, x1: ib.x1 + 0.12, z0: ib.z0 - 0.12, z1: ib.z1 + 0.12 });
if (ac) mb.tubos.push([ac[0] * yb + Bb, ac[1] * yb + Cb, ac[2] * yb + Bb, ac[3] * yb + Cb]);
}
});
h(kb.cxs).forEach(function (Xb) { var Yb = Math.max((Xb.dn || 50) / 1000 * yb * 0.8, 1); Rb.push([Xb.x * yb + Bb - Yb, Xb.z * yb + Cb - Yb, Xb.x * yb + Bb + Yb, Xb.z * yb + Cb + Yb]); });
h(kb.pecas).forEach(function (Xb) { var Yb = Math.max(0.1 * yb, 1.6); Rb.push([Xb.x * yb + Bb - Yb, Xb.z * yb + Cb - Yb, Xb.x * yb + Bb + Yb, Xb.z * yb + Cb + Yb]); });
var Sb = [];
rb.paredes.concat(rb.pilares).forEach(function (Xb) { var Yb = Xb.pts.map(function (_b) { return _b[0] * yb + Bb; }), Zb = Xb.pts.map(function (_b) { return _b[1] * yb + Cb; }); Sb.push([Math.min.apply(null, Yb), Math.min.apply(null, Zb), Math.max.apply(null, Yb), Math.max.apply(null, Zb)]); });
var Tb = b("HidIsometrico", "./hidisometrico.js");
Object.keys(Jb).forEach(function (Xb) {
var Yb = Jb[Xb], Zb = Tb.largTexto(Yb.s, Tb.K.hPeq), _b = Tb.K.hPeq * Tb.K.caixaAlt;
Rb.push([Yb.x + Bb - Zb / 2, Yb.y + Cb - _b / 2, Yb.x + Bb + Zb / 2, Yb.y + Cb + _b / 2]);
});
var Ub = j(nb.hidIso.k, null), Vb = function (Xb, Yb) { var Zb = Ea(); return Zb && Zb.largTexto ? Zb.largTexto(Xb, Yb) : i(Xb).length * Yb * 0.6; };
var Wb = tb.compor(gb, nb, { pend: Lb, obst: Rb, obstParede: Sb, seg: Qb, area: { x: hb.x, y: hb.y + vb, w: hb.w, h: hb.h - vb }, bbox: { x0: Db, y0: Eb, x1: Db + zb, y1: Eb + Ab }, larg: Vb, compacto: true, escala: Ub ? yb / Ub : 1 });
Wb.avisos.forEach(function (Xb) { qb.push("Vista " + (nb.nome || "planta") + ": " + Xb); });
Object.keys(Jb).forEach(function (Xb) {
var Yb = Jb[Xb], Zb = Tb.K.hPeq, _b = Tb.largTexto(Yb.s, Zb), $b = Zb * Tb.K.caixaAlt, ac = Yb.y + Cb - $b / 2;
gb.texto(Yb.x + Bb, ac + Zb * Tb.K.base, Yb.s, Zb, { al: "C", evitar: true, attr: ' data-rotulo="dn" data-etiqueta="tela"' });
if (Yb.ch || Math.sqrt((Yb.x - Yb.mx) * (Yb.x - Yb.mx) + (Yb.y - Yb.my) * (Yb.y - Yb.my)) > Math.max($b, _b / 2) + Tb.K.chamadaMin) {
var bc = Math.max(Yb.x + Bb - _b / 2, Math.min(Yb.mx + Bb, Yb.x + Bb + _b / 2)), cc = Math.max(ac, Math.min(Yb.my + Cb, ac + $b));
gb.linha(Yb.mx + Bb, Yb.my + Cb, bc, cc, "HID-CHAMADA", "");
}
});
if (fb.prims) fb.prims.push({ linhas: [], simbolos: [], textos: [], trechos: h(kb.trs).map(function (Xb) { return Xb.id; }) });
return { den: xb, vistaRes: Wb, k: yb };
}
function Ga(fb, gb, hb, ib, jb) {
jb = jb || {}; var kb = d(), lb = fb.AP, mb = fb.E, nb = ib.hidIso.grupo, ob = K(nb); if (!ob) return { ok: false, avisos: ["Grupo de sistema desconhecido: " + nb] };
var pb = L(fb, nb), qb = {}; for (var rb in gb) if (Object.prototype.hasOwnProperty.call(gb, rb)) qb[rb] = gb[rb];
qb.nomeBase = gb.nome; qb.nome = gb.nome + " - " + ob.nome;
var sb = kb.perspectivaDe(pb, qb, hb); pb.yCorte = sb ? sb.yT : null; pb.avisos = []; pb.prims = [];
var tb = P(pb, qb, hb), ub = U(pb, tb), vb = jb.largura || 150, wb = jb.altura || 120, xb = kb.marcarCamadas(new lb.Desenho(mb, [])), yb = { tubos: [], cotas: [] };
var zb = jb.rasters && jb.rasters[(qb.id || qb.nomeBase || qb.nome) + "|" + nb + "|planta"];
if (!zb) return { ok: false, avisos: ["Sem o render da planta (a vista superior das malhas do modelo): o 3D do BIM precisa estar aberto."] };
var Ab = Fa(pb, xb, { x: 0, y: 0, w: vb, h: wb }, qb, hb, tb, ub, yb, ib, zb);
return { ok: true, svg: Ua(vb, wb, xb, ib.nome || "Planta do ambiente").replace('fill="' + k.cor.offwhite + '"', 'fill="#ffffff"'), W: vb, H: wb, den: Ab.den, res: Ab.vistaRes, k: Ab.k, avisos: pb.avisos };
}
function Ha(fb, gb, hb, ib, jb) {
jb = jb || {}; var kb = d(), lb = fb.AP, mb = fb.E, nb = ib.hidIso.grupo, ob = K(nb), pb = k.detalhe;
if (!ob) return { ok: false, avisos: ["Grupo de sistema desconhecido: " + nb] };
var qb = L(fb, nb), rb = {}; for (var sb in gb) if (Object.prototype.hasOwnProperty.call(gb, sb)) rb[sb] = gb[sb];
rb.nomeBase = gb.nome; rb.nome = gb.nome + " - " + ob.nome;
var tb = kb.perspectivaDe(qb, rb, hb); if (!tb) return { ok: false, avisos: ["Sem tubulação do grupo neste ambiente."] };
qb.yCorte = tb.yT; qb.rasters = jb.rasters || null; qb.vistasIso = {}; qb.vistasIso[(rb.id || rb.nomeBase || rb.nome) + "|" + nb] = ib; qb.agruparBaloes = true;
var ub = P(qb, rb, hb), vb = U(qb, ub);
var wb = jb.largura || 243, xb = jb.altura || 178, yb = kb.marcarCamadas(new lb.Desenho(mb, [])), zb = { tubos: [], cotas: [] };
qb.avisos = []; za(qb, yb, { x: 0, y: 0, w: wb, h: xb }, rb, hb, vb, zb, pb);
var Ab = Ua(wb, xb, yb, ib.nome || "Isométrico do ambiente");
var Bb = zb.vistaRes || null;
return { ok: true, svg: Ab, W: wb, H: xb, res: Bb, k: zb.kUsado || null, avisos: qb.avisos, pz: tb, tb: vb, D: yb, chk: zb };
}
function Ia(fb, gb, hb, ib) {
var jb = ib || k.semTabela, kb = k.gapBloco, lb = { x: fb.x, y: fb.y + k.hTitBloco + kb, w: fb.w, h: fb.h - k.hTitBloco - kb };
var mb = gb ? [jb * (lb.w - kb), (1 - jb) * (lb.w - kb), 0] : (hb ? hb.colunas : k.colunas).map(function (nb) { return nb * (lb.w - 2 * kb); });
return { corpo: lb, cw: mb, R1: { x: lb.x, y: lb.y, w: mb[0], h: lb.h }, R2: { x: lb.x + mb[0] + kb, y: lb.y, w: mb[1], h: lb.h }, R3: { x: lb.x + mb[0] + mb[1] + 2 * kb, y: lb.y, w: mb[2], h: lb.h } };
}
function Ja(fb, gb, hb, ib, jb, kb) {
kb = kb || {};
var lb = kb.grupo ? K(kb.grupo) : null, mb = lb ? k.detalhe : null;
if (lb) { fb = L(fb, lb.id); ib = (function (jc) { var kc = {}; for (var lc in jc) if (Object.prototype.hasOwnProperty.call(jc, lc)) kc[lc] = jc[lc]; kc.nomeBase = jc.nome; kc.nome = jc.nome + " - " + lb.nome; return kc; })(ib); }
var nb = d(), ob = kb.chk || { tubos: [], cotas: [] }, pb = gb.E.T;
if (lb) { var qb = nb.perspectivaDe(fb, ib, jb); fb.yCorte = qb ? qb.yT : null; }
var rb = P(fb, ib, jb), sb = U(fb, rb), tb = ba(fb, rb, jb, ib);
var ub = k.hTitBloco, vb = k.gapBloco;
var wb = []; rb.trs.forEach(function (jc) { var kc = jc.sistema === "ventilacao" ? "esgoto" : jc.sistema; if (wb.indexOf(kc) < 0) wb.push(kc); });
wb.sort(function (jc, kc) { return m.indexOf(jc) - m.indexOf(kc); });
gb.texto(hb.x + 1, hb.y + ub / 2, (kb.numero ? kb.numero + "  " : "") + ib.nome, pb.titulo * 0.9, { meio: true, cor: "#000000" });
gb.linha(hb.x, hb.y + ub, hb.x + hb.w, hb.y + ub, c() && c()._int ? "HID-TITULO-FINO" : "MET-TABELA");
gb.texto(hb.x + hb.w - 1, hb.y + ub / 2, "HIDROSSANITÁRIO - " + wb.map(function (jc) { return (n[jc] || jc).toUpperCase(); }).join(" - "), 2.4, { meio: true, al: "D", cor: "#7f7f7f" });
var xb = Ia(hb, !!kb.colTab, mb, kb.paredes && kb.paredes.fT), yb = xb.corpo, zb = xb.cw, Ab = xb.R1, Bb = xb.R2, Cb = xb.R3;
if (ib.semRede) {
var Db = { x: Ab.x, y: Ab.y, w: Ab.w + zb[1] * 0.35, h: Ab.h * 0.9 };
Z(gb, "planta", function (jc) { return jc && jc.den ? "1:" + jc.den : "sem"; }, Db, function () { return ua(fb, gb, Db, ib, jb, rb, [], ob); }, _("planta", ib, fb, jb));
var Eb = Ab.x + Ab.w + zb[1] * 0.35 + vb, Fb = yb.x + yb.w - Eb, Gb = Ab.y;
gb.texto(Eb, Gb + 3, "PONTOS DE UTILIZAÇÃO A LIGAR", 3.2, { peso: 0.25, cor: "#c00000" }); Gb += 8;
h(ib.pendentes).forEach(function (jc) {
Gb += Y(nb, gb, Eb, Gb, Fb, jc.nome + " - x " + r(jc.x, 2) + " m, z " + r(jc.z, 2) + " m, altura " + (jc.alt >= 0 ? "+" : "") + r(jc.alt, 2) + " m do piso acabado.", 2.5, k.cor.grafite) + 1;
Gb += Y(nb, gb, Eb, Gb, Fb, jc.motivo || "Ligação de água fria, esgoto (caixa de gordura) e ventilação ainda não traçada no modelo.", 2.3, "#c00000") + 3;
});
gb.texto(Eb, Gb + 3, "NOTAS DE EXECUÇÃO", 2.8, { peso: 0.2, cor: k.cor.tinta }); Gb += 8;
(kb.notas || []).forEach(function (jc) { Gb += Y(nb, gb, Eb, Gb, Fb, jc, k.notaH, k.cor.grafite) + 0.8; });
fb.avisos.push("Ambiente " + ib.nome + ": ponto lançado sem rede traçada (pendência de projeto, ver página).");
return { den: 0, codigos: 0, tubos: 0 };
}
var Hb = kb.semVista ? [] : (kb.paredes ? kb.paredes.phs : wa(fb, ib, jb)), Ib = kb.colTab && kb.paredes && kb.paredes.grade || null;
var Jb = kb.colTab && Hb.length && kb.paredes && kb.paredes.sob || null, Kb = Jb ? Hb[Hb.length - 1] : null, Lb = null; if (Jb) Hb = Hb.slice(0, -1);
var Mb = Hb.length ? Na(mb) : Jb ? 1 : 0.62, Nb = Hb.length ? Oa(mb) : 0;
if (kb.colTab && Hb.length) { var Ob = (Ab.h - 3) / Ab.h / (Mb + Nb); Mb *= Ob; Nb *= Ob; }
var Pb = !!(kb.colTab && Hb.length && Ab.w >= k.ladoALado), Qb = null;
if (Hb.length && !Ib) { try { Qb = pa(fb, gb, Ab, ib, jb, rb, Hb, Mb, Nb, Pb ? vb : 0); } catch (jc) { Qb = null; } if (Qb) { Mb = Qb.fPl; Nb = Qb.fVi; Pb = Qb.lado; } }
var Rb = Pb ? Ab.w * (Qb ? Qb.f : k.fracPlanta) : Ab.w; if (Pb) Mb = 1;
var Sb = Ib ? Ib.planta : { x: Ab.x, y: Ab.y, w: Rb, h: Ab.h * Mb };
var Tb = Z(gb, "planta", function (jc) { return jc && jc.den ? "1:" + jc.den : "sem"; }, Sb, function () { return ua(fb, gb, Sb, ib, jb, rb, tb, ob); }, _("planta", ib, fb, jb));
var Ub = Ab.y + Sb.h + 3;
if (Hb.length) {
var Vb = gb.sg ? gb.sg.length : 0, Wb = Ub + Ab.h * Nb;
kb.denPlanta = Tb && Tb.den; kb.grade = Ib;
ya(fb, gb, Pb ? { x: Ab.x + Rb + vb, y: Ab.y, w: Ab.w - Rb - vb, h: Ab.h } : { x: Ab.x, y: Ub, w: Ab.w, h: Ab.h * Nb }, ib, jb, ob, Hb, kb);
if (gb.sg) for (var Xb = Vb; Xb < gb.sg.length; Xb++) Wb = Math.max(Wb, gb.sg[Xb][1], gb.sg[Xb][3]);
Ub = Wb + 4;
}
else if (!Jb) fb.avisos.push("Ambiente " + ib.nome + ": sem parede hidráulica com ponto para a vista cotada.");
if (Jb) { Lb = { x: Bb.x, y: Bb.y + Jb.h + vb, w: Bb.w, h: Bb.h - Jb.h - vb }; Bb = { x: Bb.x, y: Bb.y, w: Bb.w, h: Jb.h }; }
var Yb = 2.5, Zb = tb.map(function (jc) { return (o[jc.sistema === "ventilacao" ? "esgoto" : jc.sistema] || "") + "  " + jc.nome + "  " + (jc.alt >= 0 ? "+" : "") + r(jc.alt, 2); });
var _b = Zb.reduce(function (jc, kc) { return Math.max(jc, kc.length * Yb * 0.62 + 4); }, 1);
function $b(jc, kc) { var lc = Math.max(0, Math.floor((jc.y + jc.h - kc - 5.2) / (Yb * 1.55))), mc = Math.max(1, Math.floor((jc.w - 1) / _b)); return { n: lc, total: lc * mc }; }
function ac(jc, kc) {
var lc = $b(jc, kc); if (!lc.n) return kc;
gb.texto(jc.x + 1, kc + 2.4, "PONTOS E ALTURAS (m do piso acabado)", 2.4, { peso: 0.2, cor: k.cor.tinta }); kc += 5.2;
Zb.slice(0, lc.total).forEach(function (mc, nc) { gb.texto(jc.x + 1 + Math.floor(nc / lc.n) * _b, kc + Yb * 1.55 * (nc % lc.n) + Yb, mc, Yb, {}); });
return kc + Yb * 1.55 * Math.min(lc.n, Zb.length) + 3;
}
var bc = !kb.colTab && $b(Ab, Ub).total >= Zb.length;
if (bc) ac(Ab, Ub);
Z(gb, "iso", "sem", Bb, function () { za(fb, gb, Bb, ib, jb, sb, ob, mb); }, _("persp", ib, fb, jb));
if (Jb) ya(fb, gb, Lb, ib, jb, ob, [Kb], { grade: { cel: [Lb], den: Jb.den }, denPlanta: Tb && Tb.den, semCotaV: kb.semCotaV });
if (kb.colTab) { Cb = { x: kb.colTab.x, y: kb.colTab.yLivre, w: kb.colTab.w, h: kb.colTab.y + kb.colTab.h - kb.colTab.yLivre }; }
var cc = Cb.y;
cc += X(fb, gb, Cb.x, cc, Cb.w, "TUBOS - " + (ib.nomeBase || ib.nome), ["Descrição", "Abrev.", "DN (mm)", "Compr. (m)"], rb.trs.length ? sb.linhasTb : [], [0.52, 0.12, 0.16, 0.20], { al: ["E", "C", "C", "C"] }) + 3;
cc += X(fb, gb, Cb.x, cc, Cb.w, "CONEXÕES E PEÇAS - " + (ib.nomeBase || ib.nome), ["Qtd.", "Descrição", "Código"], sb.linhasCx, [0.12, 0.69, 0.19], { al: ["C", "E", "C"] }) + 3;
if (!bc) {
var dc = $b(Cb, cc).total; if (dc < Zb.length) fb.avisos.push("Ambiente " + ib.nome + ": " + (Zb.length - dc) + " ponto(s) a mais que a lista cabe (ver planta).");
cc = ac(Cb, cc);
}
var ec = cc, fc = k.notaH, gc = Cb.y + Cb.h - ec;
if (kb.colTab) kb.colTab.yLivre = cc + 3;
if (gc > 14 && !kb.semNotas && !(kb.colTab && !kb.ultimo)) {
gb.texto(Cb.x + 1, ec + 2.4, "NOTAS DE EXECUÇÃO", 2.4, { peso: 0.2, cor: k.cor.tinta }); ec += 4.4;
var hc = sb.ordem.some(function (jc) { return sb.grupos[jc].acima; }), ic = (kb.notas || []).filter(function (jc) { return hc || !/^\*/.test(jc); });
ic.forEach(function (jc) { if (ec + fc * 1.6 > Cb.y + Cb.h) return; ec += Y(nb, gb, Cb.x + 1, ec, Cb.w - 2, jc, fc, k.cor.grafite) + 0.8; });
}
if (Tb.rotularCg) Tb.rotularCg();
return { den: Tb.den, codigos: sb.ordem.length, tubos: rb.trs.length };
}
function Ka(fb, gb) {
var hb = d(), ib = [];
h(gb && gb.pendentes).forEach(function (jb) { if (!gb.semRede) ib.push("PENDENTE: " + jb.nome + " (x " + r(jb.x, 2) + " m, z " + r(jb.z, 2) + " m, +" + r(jb.alt, 2) + " m) - " + (jb.motivo || "ligação não traçada no modelo") + "."); });
ib.push("Cotas dos pontos em metros, do piso acabado do pavimento; comprimentos em metros (medidos na rede do modelo).");
ib.push("Os códigos Fn, En (balões do isométrico) são os da tabela de conexões; a lista de material do ambiente é a soma dos tubos e peças desenhados.");
ib.push("Esgoto e ventilação conforme a planta de esgoto; conferir caimento e DN nas pranchas HID antes de executar.");
ib.push("* Peça modelada acima do recorte do isométrico (prumo de ventilação interrompido): consta na tabela, não no desenho.");
return ib;
}
function La(fb, gb, hb, ib, jb) {
var kb = ib ? K(ib) : null, lb = kb ? L(fb, kb.id) : fb, mb = d().marcarCamadas(new fb.AP.Desenho(fb.D.E, []));
if (kb) { var nb = d().perspectivaDe(lb, gb, hb); lb.yCorte = nb ? nb.yT : null; }
var ob = P(lb, gb, hb), pb = U(lb, ob), qb = ba(lb, ob, hb, gb).length;
return X(lb, mb, 0, 0, jb, "TUBOS", ["Descrição", "Abrev.", "DN (mm)", "Compr. (m)"], ob.trs.length ? pb.linhasTb : [], [0.52, 0.12, 0.16, 0.20], { al: ["E", "C", "C", "C"] }) +
X(lb, mb, 0, 0, jb, "CONEXÕES E PEÇAS", ["Qtd.", "Descrição", "Código"], pb.linhasCx, [0.12, 0.69, 0.19], { al: ["C", "E", "C"] }) + 6 + (qb ? 5.2 + 2.1 * 1.55 * qb + 6 : 3);
}
function Ma(fb, gb, hb) { var ib = { texto: function () {}, add: function () {}, linha: function () {} }, jb = 8; gb.forEach(function (kb) { jb += Y(fb, ib, 0, 0, hb - 2, kb, k.notaH, "#000") + 0.8; }); return jb; }
function Na(fb) { return fb ? fb.fPlanta : 0.36; }
function Oa(fb) { return fb ? fb.fVista : 0.42; }
function Pa(fb, gb, hb, ib) {
var jb = k.gapFolha, kb = (fb.h - jb * (gb - 1)) / gb, lb = fb.y, mb; if (!ib || ib.length !== gb) return { x: fb.x, y: fb.y + hb * (kb + jb), w: fb.w, h: kb };
for (mb = 0; mb < hb; mb++) lb += ib[mb] + jb;
return { x: fb.x, y: lb, w: fb.w, h: ib[hb] };
}
function Qa(fb, gb) {
var hb = gb.rectColuna, ib = gb._faixa, jb = h(gb.ambientes), kb = 0, lb = 0; if (ib && ib.rc === hb) return ib;
ib = gb._faixa = { rc: hb || null, cabe: false, semNotas: false };
if (!hb || jb.some(function (mb) { return mb.semRede || h(mb.pendentes).length; })) return ib;
try { jb.forEach(function (mb, nb) { kb += La(fb, mb, gb.pv, gb.grupos ? gb.grupos[nb] : null, hb.w); }); lb = Ma(d(), Ka(fb, jb[0]), hb.w); } catch (mb) { kb = Infinity; }
ib.cabe = kb <= hb.h; ib.semNotas = ib.cabe && kb + lb > hb.h;
return ib;
}
function Ra(fb, gb) {
var hb = h(gb.ambientes), ib = hb.length, jb = fb.geo.area, kb = Qa(fb, gb), lb = jb.h - k.gapFolha * (ib - 1), mb = null;
var nb = hb.map(function (ub, vb) {
var wb = gb.grupos ? gb.grupos[vb] : null, xb = wb ? L(fb, wb) : fb; if (ub.semRede) return null;
return { am: ub, cg: xb, DT: wb ? k.detalhe : null, d: P(xb, ub, gb.pv), phs: wa(xb, ub, gb.pv, true) };
});
function ob(ub, vb, wb) { return [ub, Math.max.apply(null, vb.concat(k.denAlvo)), vb.reduce(function (xb, yb) { return xb + Math.max(yb, k.denAlvo); }, 0), Math.max(vb[0], k.denPlantaBoa), wb, vb[0]]; }
function pb(ub) {
var vb = 0, wb = 0, xb = 0, yb = 0, zb = 0, Ab = nb.map(function (Bb, Cb) {
if (!Bb) return { phs: [], grade: null };
var Db = Pa(jb, ib, Cb, ub), Eb = Na(Bb.DT), Fb = Oa(Bb.DT), Gb = null;
if (kb.cabe) { var Hb = Ia(Db, true, Bb.DT).R1.h, Ib = (Hb - 3) / Hb / (Eb + Fb); Eb *= Ib; Fb *= Ib; }
(kb.cabe && Bb.phs.length ? k.semTabelaOpcoes : [k.semTabela]).forEach(function (Jb) {
var Kb = Ia(Db, kb.cabe, Bb.DT, Jb).R1, Lb = null, Mb, Nb, Ob;
if (kb.cabe && Bb.phs.length > 1) Lb = ra(Bb.cg, fb.D, Kb, Bb.am, gb.pv, Bb.d, Bb.phs, Eb, Fb);
Mb = Lb ? Lb.dens : Bb.phs.length ? pa(Bb.cg, fb.D, Kb, Bb.am, gb.pv, Bb.d, Bb.phs.slice(0, 1), Eb, Fb, Kb.w >= k.ladoALado ? k.gapBloco : 0).den : [0];
Nb = Bb.phs.length - (Lb ? Lb.cel.length : Math.min(1, Bb.phs.length));
var Pb = Mb.slice(1).reduce(function (Qb, Rb) { return Qb + (Jb <= k.fTElev ? Rb : Math.max(Rb, k.denAlvo)); }, 0);
Ob = ob(Nb, Mb, Pb);
if (!Gb || qa(Ob, Gb.nt)) Gb = { nt: Ob, gr: Lb, dn: Mb, fo: Nb, fT: Jb, elvO: Pb };
if (ib === 1 && kb.cabe && Bb.phs.length) ta(Bb, fb.D, Ia(Db, true, Bb.DT, Jb), gb.pv, Eb, Fb).forEach(function (Qb) {
var Rb = Math.max(Qb.dens[1], k.denPlantaBoa), Sb = ob(Qb.fo, Qb.dens, Rb);
if (qa(Sb, Gb.nt)) Gb = { nt: Sb, gr: Qb.gr, dn: Qb.dens, fo: Qb.fo, fT: Jb, elvO: Rb, sob: Qb };
});
});
vb += Gb.fo;
Gb.dn.forEach(function (Jb) { wb = Math.max(wb, Jb, k.denAlvo); xb += Math.max(Jb, k.denAlvo); });
yb += Math.max(Gb.dn[0], k.denPlantaBoa) * Bb.d.trs.reduce(function (Jb, Kb) { return Jb + T(Kb); }, 0); zb += Gb.elvO;
if (Gb.sob) return { phs: Gb.sob.phs.concat([Gb.sob.ph]), grade: Gb.gr, fT: Gb.fT, sob: { h: Gb.sob.h, den: Gb.sob.den } };
return { phs: Bb.phs.slice(0, Gb.gr ? Gb.gr.cel.length : 1), grade: Gb.gr, fT: Gb.fT };
});
return { out: Ab, nota: [vb, wb, xb, yb, zb] };
}
gb.escalaPior = null;
if (ib !== 2 || !kb.cabe || !nb[0] || !nb[1]) { var qb = pb(null); gb.escalaPior = qb.nota[1]; return qb.out; }
var rb = nb[0].d.trs.length + nb[0].d.ligs.length, sb = nb[1].d.trs.length + nb[1].d.ligs.length, tb = Math.max(ja[0], Math.min(ja[ja.length - 1], rb / Math.max(rb + sb, 1)));
ja.forEach(function (ub) {
var vb = [lb * ub, lb * (1 - ub)], wb = pb(vb), xb; wb.nota.push(Math.abs(ub - tb)); wb.alts = vb;
if (mb) for (xb = 0; xb < wb.nota.length && Math.abs(wb.nota[xb] - mb.nota[xb]) < 1e-9; xb++);
if (!mb || (xb < wb.nota.length && wb.nota[xb] < mb.nota[xb])) mb = wb;
});
gb.alturas = mb.alts; gb.escalaPior = mb.nota[1];
return mb.out;
}
function Sa(fb, gb) {
var hb = fb.D, ib = fb.geo.area, jb = gb.ambientes, kb = gb.pv;
var lb = [], mb = null, nb = Qa(fb, gb), ob = nb.rc;
if (nb.cabe) { mb = { x: ob.x, y: ob.y, w: ob.w, h: ob.h, yLivre: ob.y }; gb.usaColuna = true; }
jb.forEach(function (pb, qb) {
var rb = Pa(ib, jb.length, qb, gb.alturas);
var sb = Ja(fb, hb, rb, pb, kb, { numero: gb.numeros ? gb.numeros[qb] : "", chk: fb.chk, notas: Ka(fb, pb), grupo: gb.grupos ? gb.grupos[qb] : null, colTab: mb, ultimo: qb === jb.length - 1, semNotas: nb.semNotas, paredes: gb.paredes ? gb.paredes[qb] : null });
lb.push("1:" + sb.den);
});
return { escala: "SEM ESCALA / " + lb.join(" ") };
}
function Ta(fb, gb, hb, ib, jb, kb, lb, mb) {
fb.add('<rect x="0" y="' + t(hb - k.rodape) + '" width="' + t(gb) + '" height="' + t(k.rodape) + '" fill="' + k.cor.tinta + '" stroke="none"/>');
fb.texto(k.margem, hb - k.rodape / 2, "RA ENGENHARIA ESPECIAL LTDA · " + ib.obra + " · Hidrossanitário " + ib.rev, 2.6, { meio: true, cor: "#ffffff" });
fb.texto(gb / 2, hb - k.rodape / 2, jb, 2.8, { meio: true, al: "C", cor: k.cor.areia, peso: 0.18 });
if (mb && mb.url) {
var nb = d(), ob = gb - k.margem - k.qr, pb = hb - k.qr - k.qrFolga / 3, qb = ob - k.qrFolga;
if (nb.desenharQr(fb, mb.url, ob, pb, k.qr)) {
fb.texto(qb, hb - k.rodape * (1 - k.qrRotY), nb.rotuloQrAmb(mb.nomes, k.qrTexto, qb - gb / 2 - k.margem * 4), k.qrTexto, { meio: true, al: "D", cor: k.cor.areia });
fb.texto(qb, hb - k.rodape * (1 - k.qrPagY), "Página " + kb + " de " + lb, 2.8, { meio: true, al: "D", cor: "#ffffff", peso: 0.18 });
return;
}
}
fb.texto(gb - k.margem, hb - k.rodape / 2, "Página " + kb + " de " + lb, 2.8, { meio: true, al: "D", cor: "#ffffff", peso: 0.18 });
}
function Ua(fb, gb, hb, ib, jb) {
return '<svg xmlns="http://www.w3.org/2000/svg" width="' + t(fb) + 'mm" height="' + t(gb) + 'mm" viewBox="0 0 ' + t(fb) + " " + t(gb) + '" font-family="' + s(d().FONTE) + '"' + (jb && jb.url ? ' data-qr="' + s(jb.url) + '" data-qr-ambiente="' + s(jb.ids.join(d().K2.qrSep)) + '"' : "") + '><title>' + s(ib) + '</title>' +
'<rect x="0" y="0" width="' + t(fb) + '" height="' + t(gb) + '" fill="' + k.cor.offwhite + '"/>' + '<g data-corpo="1">' + hb.svg() + "</g></svg>";
}
function Va(fb, gb, hb, ib) {
var jb = k.A3[0], kb = k.A3[1], lb = d().marcarCamadas(new ib.Desenho(hb, [])), mb = lb.E.T;
lb.add('<rect x="0" y="0" width="' + t(jb) + '" height="' + t(kb) + '" fill="' + k.cor.tinta + '" stroke="none"/>');
lb.add('<rect x="0" y="' + t(kb * 0.70) + '" width="' + t(jb) + '" height="' + t(kb * 0.30) + '" fill="' + k.cor.offwhite + '" stroke="none"/>');
lb.add('<polygon points="0,' + t(kb * 0.70) + " " + t(jb * 0.34) + "," + t(kb * 0.70) + " 0," + t(kb * 0.70 + 22) + '" fill="' + k.cor.terracota + '" stroke="none"/>');
lb.texto(k.margem + 6, 40, "RA ENGENHARIA ESPECIAL", 5.5, { cor: k.cor.areia, peso: 0.2 });
lb.texto(k.margem + 6, 110, "CADERNO HIDROSSANITÁRIO", 21, { cor: "#ffffff", peso: 0.5 });
var nb = {}; h(fb.rede && fb.rede.trechos).forEach(function (qb) { nb[qb.sistema] = true; });
var ob = [["agua_fria", "água"], ["esgoto", "esgoto"], ["ventilacao", "ventilação"], ["pluvial", "águas pluviais"], ["gas", "gás"]].filter(function (qb) { return nb[qb[0]] || (qb[0] === "agua_fria" && nb.agua_quente); }).map(function (qb) { return qb[1]; });
var pb = ob.length > 1 ? ob.slice(0, -1).join(", ") + " e " + ob[ob.length - 1] : (ob[0] || "água e esgoto");
lb.texto(k.margem + 6, 128, "Instalações de " + pb + " - por ambiente", 6.2, { cor: k.cor.areia, peso: 0.2 });
lb.texto(k.margem + 6, kb * 0.70 + 36, gb.obra.toUpperCase(), 9.5, { cor: k.cor.tinta, peso: 0.35 });
lb.texto(k.margem + 6, kb * 0.70 + 48, gb.local, 4.6, { cor: k.cor.grafite });
lb.texto(k.margem + 6, kb * 0.70 + 58, "Proprietário: " + gb.proprietario, 4.2, { cor: k.cor.grafite });
lb.texto(jb - k.margem - 6, kb * 0.70 + 36, "Revisão " + gb.rev, 6, { al: "D", cor: k.cor.terracotaEsc, peso: 0.3 });
lb.texto(jb - k.margem - 6, kb * 0.70 + 48, gb.data, 4.6, { al: "D", cor: k.cor.grafite });
lb.texto(jb - k.margem - 6, kb * 0.70 + 58, gb.responsavel + (gb.registro ? " - " + gb.registro : ""), 3.6, { al: "D", cor: k.cor.grafite });
if (gb.status) ib.quebrar(gb.status, 4.2, jb - 2 * k.margem - 12).forEach(function (qb, rb) { lb.texto(k.margem + 6, kb * 0.70 + 76 + rb * 6, qb, 4.2, { cor: k.cor.terracotaEsc, peso: 0.3 }); });
return { D: lb, tit: "Capa", W: jb, H: kb, capa: true };
}
function Wa(fb, gb, hb, ib, jb, kb, lb) {
var mb = k.A3[0], nb = k.A3[1], ob = kb.marcarCamadas(new ib.Desenho(hb, [])), pb = k.margem, qb = k.margem, rb = 3.1, sb = 3.4;
ob.texto(pb, qb + 9, "LEGENDA, SISTEMAS E RESERVATÓRIOS", 8, { cor: k.cor.tinta, peso: 0.32 });
ob.add('<rect x="' + t(pb) + '" y="' + t(qb + 13) + '" width="70" height="1.2" fill="' + k.cor.terracota + '" stroke="none"/>');
var tb = kb.legendaItens(fb.r), ub = qb + 28;
ob.texto(pb, ub, "LEGENDA DE SÍMBOLOS", 4, { peso: 0.25, cor: k.cor.tinta }); ub += 8;
tb.forEach(function (Bb) {
kb.simboloLeg(ob, Bb[0], pb + 7, ub - 0.9);
var Cb = u(kb, Bb[1], rb, 112);
Cb.forEach(function (Db, Eb) { ob.texto(pb + 16, ub + Eb * 4.2, Db, rb, {}); });
ub += Math.max(6.4, Cb.length * 4.2 + 2);
});
var vb = pb + 150, wb = qb + 28;
ob.texto(vb, wb, "SISTEMAS (rede do modelo)", 4, { peso: 0.25, cor: k.cor.tinta }); wb += 8;
var xb = {};
h(fb.rede.trechos).forEach(function (Bb) { var Cb = Bb.sistema; (xb[Cb] = xb[Cb] || { L: 0, n: 0, dn: {} }); xb[Cb].L += T(Bb); xb[Cb].n++; xb[Cb].dn[Bb.dn] = 1; });
m.concat(Object.keys(xb).filter(function (Bb) { return m.indexOf(Bb) < 0; })).forEach(function (Bb) {
if (!xb[Bb]) return;
ob.linha(vb, wb - 1.2, vb + 10, wb - 1.2, "HID-" + (kb.CAMADA_SIS[Bb] || "AF") + "-TUBO");
var Cb = Object.keys(xb[Bb].dn).map(Number).sort(function (Fb, Gb) { return Fb - Gb; }).join(", ");
var Db = fb.r && fb.r.sistemas && fb.r.sistemas[Bb] && h(fb.r.sistemas[Bb].trechos).length;
var Eb = Db && Db !== xb[Bb].n ? (Db + " trecho(s) no cálculo + " + (xb[Bb].n - Db) + " fora do cálculo (" + (Bb === "agua_fria" ? "extravasor, limpeza, respiro e alimentação das caixas d'água: sem vazão de distribuição" : "sem vazão de projeto") + ")") : xb[Bb].n + " trecho(s)";
ob.texto(vb + 14, wb, (n[Bb] || Bb) + ": " + r(xb[Bb].L, 1) + " m, " + Eb + ", DN " + Cb, sb, {}); wb += 6.2;
});
wb += 6;
ob.texto(vb, wb, "RESERVAÇÃO E ABASTECIMENTO", 4, { peso: 0.25, cor: k.cor.tinta }); wb += 8;
var yb = h(fb.r && fb.r.reservatorios && fb.r.reservatorios.modelo);
if (!yb.length) ob.texto(vb, wb, "Sem caixa d'água no modelo.", sb, {});
yb.forEach(function (Bb, Cb) {
var Db = "Caixa " + (Cb + 1) + " (" + Bb.id + "): " + (Bb.volume_L ? Bb.volume_L + " L" : "volume a informar") + (Bb.diametro_m ? ", Ø " + r(Bb.diametro_m, 2) + " m" : "") + (Bb.ySaida_m != null ? ", saída a " + r(Bb.ySaida_m, 2) + " m do fundo" : "") + (Bb.dnEntrada ? ", entrada DN " + Bb.dnEntrada : "");
u(kb, Db, sb, 118).forEach(function (Eb, Fb) { ob.texto(vb, wb + Fb * 4.4, Eb, sb, {}); wb += Fb ? 4.4 : 0; }); wb += 6.2;
});
var zb = fb.r && fb.r.programa && fb.r.programa.populacao;
if (zb && zb.valor) { ob.texto(vb, wb, "População de projeto: " + zb.valor + " pessoas (" + i(h(zb.passos)[0]).replace(/→.*$/, "").slice(0, 60) + ")", sb, {}); wb += 6.2; }
var Ab = Math.max(ub, wb) + 12;
ob.texto(pb, Ab, "ÍNDICE POR AMBIENTE", 4.6, { peso: 0.25, cor: k.cor.tinta }); Ab += 9;
jb.forEach(function (Bb, Cb) {
var Db = pb + (Cb % 3) * 130, Eb = Ab + Math.floor(Cb / 3) * 8;
ob.texto(Db, Eb, q(lb && lb[Cb] ? lb[Cb] : Cb + 3), 4, { cor: k.cor.terracotaEsc, peso: 0.3 });
ob.texto(Db + 11, Eb, Bb.nome, 4, { cor: k.cor.grafite });
});
ob.texto(pb, nb - k.rodape - 12, "Cada página de ambiente traz: planta do ambiente (fundo de arquitetura em meio-tom), alturas dos pontos, isométrico 30° com balões de código, tabelas de tubos e conexões e notas de execução.", 3, { cor: k.cor.cinza });
return { D: ob, tit: "Legenda, sistemas e reservatórios", W: mb, H: nb };
}
function Xa(fb, gb, hb, ib, jb, kb, lb, mb, nb) {
function ob(tb) { return tb.rotuloCota + tb.sobreposicoes + tb.rotuloTubo; }
var pb = Ya(fb, gb, hb, ib, jb, kb, lb, mb, 0, nb);
if (ob(pb) > 0) {
var qb = Ya(fb, gb, hb, ib, jb, kb, lb, mb, 1, nb), rb = ob(qb) < ob(pb) ? qb : pb;
if (ob(rb) > 0) { var sb = Ya(fb, gb, hb, ib, jb, kb, lb, mb, 2, nb); if (ob(sb) < ob(rb)) rb = sb; }
if (rb !== pb) fb.avisos.push("Ambiente " + jb.nome + ": a vista cotada foi simplificada para não colidir com rótulo (nível " + (rb === qb ? "1: sem cota vertical" : "2: sem vista") + ").");
return rb;
}
return pb;
}
function Ya(fb, gb, hb, ib, jb, kb, lb, mb, nb, ob) {
var pb = k.A3[0], qb = k.A3[1], rb = lb.marcarCamadas(new ib.Desenho(hb, [])), sb = { tubos: [], cotas: [] };
var tb = { x: k.margem, y: k.margem, w: pb - 2 * k.margem, h: qb - 2 * k.margem - k.rodape - 2 };
var ub = {}; for (var vb in fb) if (Object.prototype.hasOwnProperty.call(fb, vb)) ub[vb] = fb[vb];
ub.prims = fb.prims;
var wb = Ja(ub, rb, tb, jb, kb, { numero: q(mb), chk: sb, notas: Ka(fb, jb), semCotaV: nb >= 1, semVista: nb >= 2, grupo: ob || null });
var xb = rb.caixas || [], yb = ib.sobreposicoes(xb), zb = lb.conferirFolha(xb, sb);
return { D: rb, tit: jb.nome + (ob ? " - " + (K(ob) || {}).nome : ""), W: pb, H: qb, sobreposicoes: yb.length, pares: yb.slice(0, 5), rotuloTubo: zb.rotuloTubo.length, exTubo: zb.rotuloTubo.slice(0, 4), rotuloCota: zb.rotuloCota.length, info: wb, ambiente: jb.nome, qr: Za(fb, jb) };
}
function Za(fb, gb) {
var hb = d(), ib = hb ? hb.linkAmbientes(hb.portalDe(fb && fb.cfg), [gb.id || gb.nome]) : "";
return ib ? { url: ib, nomes: [gb.nomeBase || gb.nome], ids: [gb.id || gb.nome] } : null;
}
function _a(fb, gb, hb, ib, jb, kb, lb, mb, nb, ob) {
var pb = fb.E.T, qb = ib * 0.30, rb = ib * 0.30, sb = ib - qb - rb;
fb.add('<rect x="' + t(gb) + '" y="' + t(hb) + '" width="' + t(ib) + '" height="' + t(jb) + '" fill="#ffffff" stroke="' + k.cor.tinta + '" stroke-width="0.35"/>');
fb.add('<line x1="' + t(gb + qb) + '" y1="' + t(hb) + '" x2="' + t(gb + qb) + '" y2="' + t(hb + jb) + '" stroke="' + k.cor.tinta + '" stroke-width="0.25"/>');
fb.add('<line x1="' + t(gb + qb + sb) + '" y1="' + t(hb) + '" x2="' + t(gb + qb + sb) + '" y2="' + t(hb + jb) + '" stroke="' + k.cor.tinta + '" stroke-width="0.25"/>');
fb.add('<rect x="' + t(gb) + '" y="' + t(hb) + '" width="' + t(qb) + '" height="' + t(jb) + '" fill="' + k.cor.tinta + '" stroke="none"/>');
fb.texto(gb + 5, hb + 9, "RA ENGENHARIA ESPECIAL LTDA", 4.2, { cor: "#ffffff", peso: 0.3 });
fb.texto(gb + 5, hb + jb - 9, kb.responsavel + (kb.registro ? " - " + kb.registro : ""), 2.2, { cor: "#ffffff" });
fb.texto(gb + 5, hb + jb - 4.5, "Hidrossanitário - " + kb.rev + " - " + kb.data, 2.2, { cor: k.cor.areia });
fb.texto(gb + qb + sb / 2, hb + jb * 0.42, lb, 8.6, { al: "C", cor: k.cor.tinta, peso: 0.35 });
fb.texto(gb + qb + sb / 2, hb + jb * 0.78, "ESCALA " + mb, 3.2, { al: "C", cor: k.cor.grafite });
fb.texto(gb + qb + sb + 4, hb + 7, "Cliente: " + (kb.proprietario || "-"), 2.6, { cor: k.cor.grafite });
fb.texto(gb + qb + sb + 4, hb + 13, "Obra: " + kb.obra, 2.6, { cor: k.cor.grafite });
fb.texto(gb + qb + sb + 4, hb + 19, kb.local || "", 2.2, { cor: k.cor.cinza });
fb.texto(gb + ib - 6, hb + jb - 5, "Folha " + nb, 5.2, { al: "D", cor: k.cor.tinta, peso: 0.3 });
if (ob && ob.url) {
var tb = d(), ub = gb + qb - k.qr - k.qrFolga, vb = hb + (jb - k.qr) / 2;
if (tb.desenharQr(fb, ob.url, ub, vb, k.qr)) fb.texto(ub - k.qrFolga, hb + jb / 2, tb.rotuloQrAmb(ob.nomes, k.qrTexto, qb - k.qr - 3 * k.qrFolga - 5 * k.qrTexto), k.qrTexto, { meio: true, al: "D", cor: "#ffffff" });
}
}
function $a(fb, gb, hb, ib, jb, kb, lb, mb, nb) {
var ob = k.A3[0], pb = k.A3[1], qb = lb.marcarCamadas(new ib.Desenho(hb, [])), rb = { tubos: [], cotas: [] }, sb = K(mb), tb = k.detalhe;
var ub = L(fb, mb), vb = {}; for (var wb in jb) if (Object.prototype.hasOwnProperty.call(jb, wb)) vb[wb] = jb[wb];
vb.nomeBase = jb.nome; vb.nome = jb.nome + " - " + sb.nome;
var xb = lb.perspectivaDe(ub, vb, kb); ub.yCorte = xb ? xb.yT : null;
var yb = P(ub, vb, kb), zb = U(ub, yb), Ab = ba(ub, yb, kb, vb);
var Bb = 8, Cb = 190, Db = 26, Eb = pb - Bb - Db;
qb.add('<rect x="' + t(Bb) + '" y="' + t(Bb) + '" width="' + t(ob - 2 * Bb) + '" height="' + t(pb - 2 * Bb) + '" fill="#ffffff" stroke="' + k.cor.tinta + '" stroke-width="0.5"/>');
var Fb = wa(ub, vb, kb).filter(function (Vb) { return Vb.nPontos >= k.pontosVistaMin; });
var Gb = { x: Bb + 3, y: Bb + 3, w: 150, h: Fb.length ? 92 : Cb - Bb - 6 };
var Hb = fb.vistasPlanta && fb.rasters ? fb.vistasPlanta[(jb.id || jb.nome) + "|" + mb] : null, Ib = Hb && fb.rasters ? fb.rasters[(jb.id || jb.nome) + "|" + mb + "|planta"] : null;
var Jb = Hb && Ib ? Fa(ub, qb, Gb, vb, kb, yb, zb, rb, Hb, Ib) : ua(ub, qb, Gb, vb, kb, yb, Ab, rb);
if (Jb.vistaRes) rb.vistaPlanta = Jb.vistaRes;
if (Fb.length) ya(ub, qb, { x: Bb + 3, y: Bb + 98, w: 150, h: Cb - Bb - 100 }, vb, kb, rb, Fb, {});
var Kb = { x: Bb + 158, y: Bb + 3, w: ob - 2 * Bb - 161, h: Cb - Bb - 4 };
za(ub, qb, Kb, vb, kb, zb, rb, tb);
var Lb = Cb + 1;
qb.add('<line x1="' + t(Bb) + '" y1="' + t(Cb - 1) + '" x2="' + t(ob - Bb) + '" y2="' + t(Cb - 1) + '" stroke="' + k.cor.tinta + '" stroke-width="0.3"/>');
var Mb = X(ub, qb, Bb + 3, Lb, 150, "TUBOS RÍGIDOS - " + vb.nomeBase + " (" + sb.nome + ")", ["Descrição", "Abrev.", "DN (mm)", "Compr. (m)"], zb.linhasTb, [0.52, 0.12, 0.16, 0.20], { al: ["E", "C", "C", "C"], fs: 1.9, hl: 3.6 });
var Nb = zb.linhasCx.length, Ob = zb.linhasCx.slice(0, Math.ceil(Nb / 2)), Pb = zb.linhasCx.slice(Math.ceil(Nb / 2));
var Qb = (ob - 2 * Bb - 161 - 4) / 2;
X(ub, qb, Kb.x, Lb, Qb, "CONEXÕES - " + vb.nomeBase, ["Qtd.", "Descrição", "Cód."], Ob, [0.10, 0.74, 0.16], { al: ["C", "E", "C"], fs: 1.8, hl: 3.6 });
if (Pb.length) X(ub, qb, Kb.x + Qb + 4, Lb, Qb, "CONEXÕES - " + vb.nomeBase + " (cont.)", ["Qtd.", "Descrição", "Cód."], Pb, [0.10, 0.74, 0.16], { al: ["C", "E", "C"], fs: 1.8, hl: 3.6 });
var Rb = Lb + Mb + 4;
qb.texto(Bb + 3, Rb + 2.4, "NOTAS", 2.4, { peso: 0.2, cor: k.cor.tinta }); Rb += 4.6;
Ka(fb, jb).slice(0, 5).forEach(function (Vb) { if (Rb + 6 < Eb - 2) Rb += Y(lb, qb, Bb + 3, Rb, 148, Vb, k.notaH, k.cor.grafite) + 0.6; });
_a(qb, Bb, Eb, ob - 2 * Bb, Db, gb, (sb.id === "esgoto" ? "ESGOTO" : sb.nome) + " - " + vb.nomeBase, "1:" + (Jb.den || 25), nb || "01 / 01", Za(fb, jb));
var Sb = qb.caixas || [], Tb = ib.sobreposicoes(Sb), Ub = lb.conferirFolha(Sb, rb);
return { D: qb, qr: Za(fb, jb), tit: vb.nome, W: ob, H: pb, sobreposicoes: Tb.length, pares: Tb.slice(0, 5), rotuloTubo: Ub.rotuloTubo.length, exTubo: Ub.rotuloTubo.slice(0, 4), rotuloCota: Ub.rotuloCota.length, ambiente: vb.nome, den: Jb.den, tb: zb, nBaloes: rb.nBaloes, nBaloesPecas: rb.nBaloesPecas };
}
function ab(fb, gb, hb) {
var ib = d(); hb = hb || {};
if (!ib) return { ok: false, paginas: [], avisos: ["HidPranchas não carregou."] };
var jb = ib.ctxBase(fb, gb, hb, "A3"), kb = jb.AP, lb = jb.E, mb = jb.avisos, nb = jb.pavs[0];
jb.rasters = hb.rasters || null; jb.agruparBaloes = true; jb.vistasIso = hb.vistas || null; jb.vistasPlanta = hb.vistasPlanta || null;
var ob = { obra: i(hb.obra) || "Obra", local: i(hb.local), proprietario: i(hb.proprietario), rev: i(hb.revisao) || "R03", data: i(hb.data) || p(), responsavel: i(hb.responsavel), registro: i(hb.registro) };
var pb = D(jb, nb), qb = i(hb.ambiente).toUpperCase(), rb = null;
pb.forEach(function (vb) { if (!rb && i(vb.nome).toUpperCase() === qb) rb = vb; });
if (!rb) return { ok: false, paginas: [], avisos: ["Ambiente não achado: " + qb + " (" + pb.map(function (vb) { return vb.nome; }).join(", ") + ")."] };
var sb = $a(jb, ob, lb, kb, rb, nb, ib, hb.grupo || "esgoto");
var tb = Ua(sb.W, sb.H, sb.D, "PRÉVIA - " + sb.tit + " - " + ob.rev, sb.qr);
if (/NaN|undefined/.test(tb.replace(/href="data:[^"]*"/g, ""))) mb.push("Valor inválido (NaN/undefined) no desenho.");
if (sb.sobreposicoes) mb.push(sb.sobreposicoes + " par(es) de textos sobrepostos (ex.: " + sb.pares.slice(0, 3).map(function (vb) { return vb[0] + " x " + vb[1]; }).join("; ") + ").");
if (sb.rotuloTubo) mb.push(sb.rotuloTubo + " rótulo(s) sobre tubo.");
var ub = {}; h(Object.keys(hb.rasters || {})).forEach(function (vb) { var wb = hb.rasters[vb]; if (wb && wb.jpeg) ub[wb.key] = { jpeg: wb.jpeg, pxW: wb.pxW, pxH: wb.pxH }; });
return { ok: true, paginas: [{ numero: "PREVIA-01", titulo: sb.tit, tipo: "ambiente", svg: tb }], avisos: mb, imagensPorChave: ub, verificacao: { sobreposicoes: sb.sobreposicoes, rotuloTubo: sb.rotuloTubo, rotuloCota: sb.rotuloCota, exTubo: sb.exTubo, pares: sb.pares }, den: sb.den, nBaloes: sb.nBaloes, nBaloesPecas: sb.nBaloesPecas, rev: ob.rev };
}
function bb(fb, gb, hb, ib, jb, kb) {
var lb = k.A3[0], mb = k.A3[1], nb = jb.marcarCamadas(new ib.Desenho(hb, [])), ob = k.margem, pb = k.margem + 8;
nb.texto(ob, pb, "NOTAS GERAIS, NORMAS E PENDÊNCIAS", 7, { cor: k.cor.tinta, peso: 0.3 }); pb += 12;
var qb = jb.notasDe({ r: kb, cfg: fb.cfg }), rb = 0, sb = pb;
qb.forEach(function (tb) {
var ub = h(tb.itens).map(function (xb) { return typeof xb === "string" ? { t: xb } : xb; });
var vb = 7 + ub.length * 6; if (pb + Math.min(vb, 40) > mb - k.rodape - 8) { rb++; pb = sb; }
var wb = ob + rb * 135;
nb.texto(wb, pb, i(tb.titulo), 3.4, { peso: 0.25, cor: /PEND|CONFIRM/i.test(i(tb.titulo)) ? "#c00000" : k.cor.tinta }); pb += 6;
ub.forEach(function (xb, yb) {
var zb = u(jb, (yb + 1) + "  " + i(xb.t || xb.s || xb), 2.3, 125);
zb.forEach(function (Ab, Bb) { if (pb > mb - k.rodape - 6) { rb++; pb = sb + 6; } nb.texto(ob + rb * 135, pb, Ab, 2.3, { cor: xb.cor || k.cor.grafite }); pb += 3.6; });
pb += 0.8;
});
pb += 4;
});
return { D: nb, tit: "Notas gerais, normas e pendências", W: lb, H: mb };
}
function cb(fb, gb, hb) {
var ib = d(); hb = hb || {};
if (!ib) return { ok: false, paginas: [], avisos: ["HidPranchas não carregou (js/hidpranchas.js)."] };
var jb = ib.ctxBase(fb, gb, hb, "A3"), kb = jb.AP, lb = jb.E, mb = jb.avisos, nb = jb.pavs[0];
var ob = { obra: i(hb.obra) || "Obra", local: i(hb.local), proprietario: i(hb.proprietario), rev: i(hb.revisao) || "R01", data: i(hb.data) || p(), responsavel: i(hb.responsavel), registro: i(hb.registro), status: i(hb.statusEmissao) };
var pb = !!hb.rasters; jb.rasters = hb.rasters || null; jb.agruparBaloes = pb; jb.vistasIso = hb.vistas || null; jb.vistasPlanta = hb.vistasPlanta || null;
var qb = D(jb, nb);
qb = F(jb, nb, qb, h(hb.pontosPendentes));
if (!qb.length) mb.push("Nenhum ambiente do modelo com instalação hidráulica: o caderno sai só com a capa e as notas.");
else if (!ib.portalDe(jb.cfg)) mb.push(ib.K2.avisoSemPortal);
var rb = [];
rb.push(Va(jb, ob, lb, kb));
var sb = [], tb = [];
qb.forEach(function (yb) {
var zb = []; try { zb = O(jb, yb, nb); } catch (Ab) { mb.push("Ambiente " + yb.nome + ": grupos de sistema falharam (" + (Ab && Ab.message) + ")."); }
tb.push(sb.length + 3);
if (!zb.length) sb.push({ am: yb, g: null }); else zb.forEach(function (Ab) { sb.push({ am: yb, g: Ab.id }); });
});
rb.push(Wa(jb, ob, lb, kb, qb, ib, tb));
sb.forEach(function (yb, zb) { try {
var Ab = (yb.am.id || yb.am.nome) + "|" + yb.g;
if (pb && yb.g && jb.rasters[Ab] && jb.vistasIso && jb.vistasIso[Ab]) { var Bb = $a(jb, ob, lb, kb, yb.am, nb, ib, yb.g, q(zb + 1) + " / " + q(sb.length)); Bb.folhaModelo = true; Bb.tit = yb.am.nome + " - " + (K(yb.g) || {}).nome; rb.push(Bb); return; }
if (pb && yb.g) mb.push("Ambiente " + yb.am.nome + " (" + yb.g + "): sem vista salva do modelo 3D — página no desenho anterior.");
rb.push(Xa(jb, ob, lb, kb, yb.am, nb, ib, zb + 1, yb.g)); } catch (Cb) { mb.push("Ambiente " + yb.am.nome + ": " + (Cb && Cb.stack ? Cb.stack.split("\n").slice(0, 3).join(" | ") : Cb)); } });
rb.push(bb(jb, ob, lb, kb, ib, fb));
var ub = rb.length, vb = { sobreposicoes: 0, rotuloTubo: 0, rotuloCota: 0, paginas: [] };
var wb = rb.map(function (yb, zb) {
var Ab = "CAD-" + q(zb + 1);
if (!yb.capa && !yb.folhaModelo) Ta(yb.D, yb.W, yb.H, ob, yb.tit.toUpperCase(), zb + 1, ub, yb.qr);
var Bb = Ua(yb.W, yb.H, yb.D, Ab + " - " + yb.tit + " - " + ob.rev, yb.qr);
if (/NaN|undefined/.test(Bb)) mb.push("Página " + Ab + ": valor inválido (NaN/undefined) no desenho.");
vb.sobreposicoes += yb.sobreposicoes || 0; vb.rotuloTubo += yb.rotuloTubo || 0; vb.rotuloCota += yb.rotuloCota || 0;
vb.paginas.push({ numero: Ab, titulo: yb.tit, sobreposicoes: yb.sobreposicoes || 0, pares: yb.pares || [], rotuloTubo: yb.rotuloTubo || 0, exTubo: yb.exTubo || [], rotuloCota: yb.rotuloCota || 0 });
if (yb.sobreposicoes) mb.push("Página " + Ab + " (" + yb.tit + "): " + yb.sobreposicoes + " par(es) de textos sobrepostos (ex.: " + (yb.pares || []).slice(0, 3).map(function (Cb) { return Cb[0] + " x " + Cb[1]; }).join("; ") + ").");
if (yb.rotuloTubo) mb.push("Página " + Ab + " (" + yb.tit + "): " + yb.rotuloTubo + " rótulo(s) sobre tubo (ex.: " + (yb.exTubo || []).slice(0, 3).map(function (Cb) { return Cb[0]; }).join("; ") + ").");
return { numero: Ab, titulo: yb.tit, tipo: yb.capa ? "capa" : (yb.ambiente ? "ambiente" : "geral"), svg: Bb, qr: yb.qr ? yb.qr.url : "", qrAmbientes: yb.qr ? yb.qr.ids : [] };
});
var xb = {}; h(Object.keys(hb.rasters || {})).forEach(function (yb) { var zb = hb.rasters[yb]; if (zb && zb.jpeg) xb[zb.key] = { jpeg: zb.jpeg, pxW: zb.pxW, pxH: zb.pxH }; });
return { ok: true, paginas: wb, ambientes: qb.map(function (yb) { return yb.nome; }), avisos: mb, verificacao: vb, rev: ob.rev, imagensPorChave: xb };
}
function db(fb, gb) {
if (!fb || !fb.ok) return null;
if (gb === "svg") return fb.paginas.map(function (ib) { return { nome: ib.numero + " " + ib.titulo + ".svg", svg: ib.svg }; });
if (gb === "pdf") { var hb = e(); return hb ? hb.pdf(fb.paginas.map(function (ib) { return ib.svg; }), { titulo: "Caderno hidrossanitário", imagensPorChave: fb.imagensPorChave || {} }) : null; }
return null;
}
var eb = { VERSAO: 1, tabelaCaderno: X, comprimentoEfetivo: S, K: k, gerar: cb, exportar: db, ambientesDoModelo: D, blocoAmbiente: Ja, previa: ab, vistaIsoTela: Ha, vistaPlantaTela: Ga, insumosPlanta: Ca, pzDaPlanta: Da, pzDaVista: Ba, amDaVista: Aa, folhaAmbientes: Sa, paredesDaFolha: Ra, tabelasNaFaixa: Qa, notasDoAmbiente: Ka, tabelasDe: U, dadosAmbiente: P, cotasLocacao: ca, afinarLocacao: da, GRUPOS: J, contextoGrupo: L, gruposDoAmbiente: O, paredesDoAmbiente: wa, tetoDoComodo: B, unificarAmbientes: A, conteudoGrupo: M };
a.HidCaderno = eb;
if (typeof module !== "undefined" && module.exports) module.exports = eb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
