/*RA:75087b29a6564fdc54dca64d22459621:8e70692efd345f905a9a48f58c9c3fc2*/
(function (a) {
"use strict";
function b(db, eb) {
if (a[db]) return a[db];
if (typeof require === "function") { try { return require(eb); } catch (fb) { } }
return null;
}
function c() { return b("ArqPranchas", "./arqpranchas.js"); }
function d() { return b("ArqDesenho", "./arqdesenho.js"); }
function e() { return b("AcoPranchas", "./acopranchas.js"); }
function f() { return b("ArqPlantas", "./arqplantas.js"); }
function g() { return b("ArqCortes", "./arqcortes.js"); }
function h() { return b("ArqQuadros", "./arqquadros.js"); }
function i() { return b("ArqGeo", "./arqgeo.js"); }
function j() { return b("SvgPdf", "./svgpdf.js"); }
function k() { return b("BimFases", "./bimfases.js"); }
function l() { return b("ArqEstilo", "./arqestilo.js"); }
function m() { return b("HidPranchas", "./hidpranchas.js"); }
function n() { return b("ArqDetalhes", "./arqdetalhes.js"); }
function o() { return b("ArqCadPlantasInst", "./arqcadplantasinst.js"); }
function p() { return b("ArqCadPlantas", "./arqcadplantas.js"); }
function q() { return b("ArqCadMarmoraria", "./arqcadmarmoraria.js"); }
function r() { return b("ArqCadMarcenaria", "./arqcadmarcenaria.js"); }
function s() { return b("ArqCadEsquadrias", "./arqcadesquadrias.js"); }
function t() { return b("ArqCadParedes", "./arqcadparedes.js"); }
function u() { return b("ArqCadAmbientes", "./arqcadambientes.js"); }
function v(db) { return Array.isArray(db) ? db : []; }
function w(db) { return db == null ? "" : String(db); }
function x(db, eb) { var fb = Number(db); return db != null && db !== "" && isFinite(fb) ? fb : eb; }
function y(db) { var eb = String(db); return eb.length < 2 ? "0" + eb : eb; }
function z() { var db = new Date(); return y(db.getDate()) + "/" + y(db.getMonth() + 1) + "/" + db.getFullYear(); }
function A(db) { return w(db).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function B(db) { return (typeof db === "number" && isFinite(db)) ? String(Math.round(db * 1000) / 1000) : "NaN"; }
function C(db, eb) { if (db == null || !isFinite(db)) return "-"; return (Math.round(db * Math.pow(10, eb)) / Math.pow(10, eb)).toFixed(eb).replace(".", ","); }
function D(db) { var eb = w(db); return eb.normalize ? eb.normalize("NFD").replace(/[̀-ͯ]/g, "") : eb; }
var E = "#c00000";
var F = {
corCota: "#C50606",
A3: [420, 297], margem: 10, margemEsq: 12 , topo: 8, rodape: 12, folgaV: 4,
paletaPadrao: { primaria: "#2E4050", secundaria: "#D4C3A0", fundo: "#F1EDE4" },
pena: {
paredeContorno: 0.35, paredeHachuraClaro: "#e8e8e8" , paredeHachuraEsq: "#8a8a8a" , vista: 0.13,
chamada: "#9b2626" , chamadaMm: 0.18, chamadaTraco: "1.6 0.8",
forro: "#df0000" , forroMm: 0.13, forroHachura: "#f8f8f8"
},
escalaMapa: 50,
linhasIndiceMax: 26
};
var G = {
capa: "CAPA E ÍNDICE", situacao: "SITUAÇÃO E LOCALIZAÇÃO - QUADRO DE ÁREAS", planta: "PLANTA-BAIXA", cortes: "CORTES", fachadas: "FACHADAS", "fachadas-det": "DETALHAMENTO DE FACHADAS", "paredes-det": "DETALHAMENTO DE PAREDES", "vistas-int": "VISTAS INTERNAS", molhada: "ÁREA MOLHADA", "esq-item": "DETALHAMENTO DE ESQUADRIAS", "pag-parede": "PAGINAÇÃO DE PAREDE", marmoraria: "MARMORARIA", marcenaria: "MARCENARIA",
esquadrias: "PLANTA-BAIXA DE ESQUADRIAS", "mapa-portas": "MAPA DE PORTAS", "mapa-janelas": "MAPA DE JANELAS", escada: "ESCADA", guarda: "GUARDA-CORPO", sacada: "SACADA",
gas: "CASA DO GÁS", lareira: "LAREIRA", churrasqueira: "CHURRASQUEIRA E FOGÃO A LENHA", forro: "FORRO DE GESSO", pontos: "PONTOS ELÉTRICOS E HIDRÁULICOS", renders: "RENDERS", checklist: "CHECK-LIST DE ENTREGA"
};
function H(db) { return /^#?[0-9a-f]{6}$/i.test(w(db).trim()); }
function I(db) { var eb = w(db).trim(); return (eb.charAt(0) === "#" ? eb : "#" + eb).toLowerCase(); }
function J(db) { var eb = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(I(db)); if (!eb) return 0; function fb(gb) { var hb = parseInt(gb, 16) / 255; return hb <= 0.03928 ? hb / 12.92 : Math.pow((hb + 0.055) / 1.055, 2.4); } return 0.2126 * fb(eb[1]) + 0.7152 * fb(eb[2]) + 0.0722 * fb(eb[3]); }
function K(db, eb) { var fb = J(db), gb = J(eb), hb = Math.max(fb, gb), ib = Math.min(fb, gb); return (hb + 0.05) / (ib + 0.05); }
function L(db) {
var eb = db && db.paleta && typeof db.paleta === "object" ? db.paleta : {}, fb = db && db.coresFachada && typeof db.coresFachada === "object" ? db.coresFachada : {}, gb = { primaria: F.paletaPadrao.primaria, secundaria: F.paletaPadrao.secundaria, fundo: F.paletaPadrao.fundo, origem: "padrão da casa" };
if (H(eb.primaria)) { gb.primaria = I(eb.primaria); gb.origem = "obra"; }
else if (fb.novo && H(fb.novo.cor)) { gb.primaria = I(fb.novo.cor); gb.origem = "cor de fachada da obra"; }
if (H(eb.secundaria)) { gb.secundaria = I(eb.secundaria); gb.origem = "obra"; }
else if (fb.existente && H(fb.existente.cor) && gb.origem !== "padrão da casa") gb.secundaria = I(fb.existente.cor);
if (H(eb.fundo)) gb.fundo = I(eb.fundo);
gb.sobreFaixa = J(gb.primaria) < 0.4 ? "#ffffff" : "#1a1a1a";
gb.acento = K(gb.primaria, gb.secundaria) >= 3 ? gb.secundaria : gb.sobreFaixa;
return gb;
}
function M() {
var db = F.A3[0], eb = F.A3[1], fb = F.margemEsq, gb = F.topo, hb = eb - F.rodape - F.folgaV, ib = db - F.margem;
return { papel: { w: db, h: eb }, moldura: { x: fb, y: gb, w: ib - fb, h: hb - gb }, area: { x: fb, y: gb, w: ib - fb, h: hb - gb },
coluna: { x: ib, y: gb, w: 0, h: hb - gb }, carimbo: { x: fb, y: hb, w: ib - fb, h: 0 }, semColuna: true };
}
function N(db, eb) { var fb = D(db).toUpperCase().replace(/[^A-Z0-9]+/g, "-").replace(/^-+|-+$/g, ""); return fb || eb; }
function O(db, eb) {
var fb = db || {}, gb = w(fb.revisao).trim().toUpperCase() || "R00", hb = /(\d+)/.exec(gb), ib = hb ? y(+hb[1]) : "00";
return "PE_" + N(fb.proprietario || fb.contratante, "CLIENTE") + "_" + N(eb || "CADERNO EXECUTIVO ARQUITETURA", "CADERNO") + "_R" + ib;
}
var P = { capa: 0, "cp-inicio": 2, situacao: 10, planta: 100, renders: 101, "cp-cd": 101, "cp-construtiva": 102, "cp-piso": 103, "cp-lumino": 104, "cp-eletrico": 105, forro: 105, "cp-forro": 105,
"cp-hidro": 108, "cp-clima": 109, pontos: 110, "vistas-int": 200, cortes: 300, fachadas: 310, "fachadas-det": 311, "paredes-det": 320, escada: 330, guarda: 331, sacada: 332, gas: 333, lareira: 334, churrasqueira: 335,
molhada: 402, "pag-parede": 412, marcenaria: 500, marmoraria: 600, esquadrias: 700, "mapa-portas": 701, "mapa-janelas": 702, "esq-item": 710, checklist: 999 };
function Q(db, eb) {
var fb = db.serie != null && isFinite(+db.serie) ? +db.serie : (P[db.tipo] != null ? P[db.tipo] : 900), gb = fb;
while (eb[gb]) gb++;
eb[gb] = 1; return gb;
}
function R(db) { var eb = String(db); while (eb.length < 3) eb = "0" + eb; return eb; }
function S(db, eb) {
return !(v(db.paredes).some(function (fb) { return fb.pav === eb && !fb.muro && fb.status !== "demolido"; }) || v(db.ambientes).some(function (fb) { return fb.pav === eb && fb.status !== "demolido"; }) || v(db.vaos).some(function (fb) { return fb.pav === eb && fb.status !== "demolido"; }));
}
var T = /sacada|varanda|balc[aã]o/i, U = /casa (do|de) g[aá]s|central de g[aá]s|abrigo (do|de) g[aá]s|abrigo.*glp|central.*glp/i,
V = /lareira/i, W = /churrasq|fog[aã]o (a|à) lenha|forno (a|à) lenha|fog[aã]o de lenha/i, X = /gesso/i;
function Y(db, eb) { var fb = 0, gb; for (gb = 0; gb < db.length; gb++) if (eb >= x(db[gb].cota, 0) - 0.3) fb = gb; return fb; }
function Z(db) {
var eb = x(db.cx, 0), fb = x(db.cz, 0), gb = x(db.comprimento, 0), hb = x(db.espessura, 0), ib = x(db.rotY, 0) * Math.PI / 180, jb = Math.cos(ib), kb = Math.sin(ib);
return [[-gb / 2, -hb / 2], [gb / 2, -hb / 2], [gb / 2, hb / 2], [-gb / 2, hb / 2]].map(function (lb) { return [eb + lb[0] * jb - lb[1] * kb, fb + lb[0] * kb + lb[1] * jb]; });
}
function _(db, eb) { var fb = k(); if (!fb || !fb.statusDe) return true; var gb = ""; try { gb = fb.statusDe(db, eb.fase, eb.lista); } catch (hb) { gb = ""; } return gb !== "demolido" && gb !== "passado" && gb !== "futuro"; }
function $(db, eb, fb, gb) {
var hb = i(), ib = null;
v(db.ambientes).forEach(function (jb) { if (!ib && (gb == null || jb.pav === gb) && hb.pontoEmPol && hb.pontoEmPol([eb, fb], jb.pts)) ib = jb; });
return ib;
}
function aa(db, eb) {
var fb = (db && db.estado) || {}, gb = v(eb.pavimentos), hb = { escada: [], guarda: [], sacada: [], gas: [], lareira: [], churrasqueira: [], forro: [] };
v(fb.caixas).forEach(function (ib) {
if (!ib || !_(ib, eb)) return;
if (ib.tipo === "escada" && ib.escada) {
var jb = ib.escada.par || {}, kb = ib.escada.calc || {};
hb.escada.push({ id: String(ib.id), nome: "Escada " + w(ib.id), pav: Y(gb, x(jb.base, 0)), pts: Z(ib), cx: ib, par: jb, calc: kb, med: ib.medidas || {} });
} else if (ib.tipo === "guarda") {
hb.guarda.push({ id: String(ib.id), nome: "Guarda-corpo " + w(ib.id), pav: Y(gb, x(ib.cy, 0) - x(ib.altura, 0) / 2), pts: Z(ib), cx: ib, med: ib.medidas || {} });
}
var lb = [ib.nome, ib.marca, ib.comentarios].map(w).join(" ");
if (ib.tipo !== "escada" && ib.tipo !== "guarda" && lb.trim()) {
var mb = { id: String(ib.id), nome: w(ib.nome || ib.marca || ib.comentarios).slice(0, 60), pav: Y(gb, x(ib.cy, 0)), pts: Z(ib), cx: ib };
if (U.test(lb)) hb.gas.push(mb); else if (W.test(lb)) hb.churrasqueira.push(mb); else if (V.test(lb)) hb.lareira.push(mb); else if (T.test(lb)) hb.sacada.push(mb);
}
});
v(eb.moveis).forEach(function (ib) {
if (ib.status === "demolido") return;
var jb = [ib.famId, ib.nome].map(w).join(" "), kb = { id: ib.id, nome: w(ib.nome || ib.famId), pav: ib.pav, pts: v(ib.pts).length >= 3 ? ib.pts : [[ib.x - 0.3, ib.z - 0.3], [ib.x + 0.3, ib.z - 0.3], [ib.x + 0.3, ib.z + 0.3], [ib.x - 0.3, ib.z + 0.3]], movel: ib };
if (U.test(jb)) hb.gas.push(kb); else if (W.test(jb)) hb.churrasqueira.push(kb); else if (V.test(jb)) hb.lareira.push(kb);
});
v(eb.ambientes).forEach(function (ib) {
if (ib.status === "demolido") return;
var jb = { id: ib.id, nome: w(ib.nome), pav: ib.pav, pts: ib.pts, ambiente: ib };
if (U.test(ib.nome)) hb.gas.push(jb); else if (W.test(ib.nome)) hb.churrasqueira.push(jb); else if (V.test(ib.nome)) hb.lareira.push(jb); else if (T.test(ib.nome)) hb.sacada.push(jb);
});
v(eb.forros).forEach(function (ib) { if (ib.status !== "demolido" && X.test(w(ib.tipo))) hb.forro.push({ id: ib.id, nome: w(ib.tipo), pav: ba(eb, ib.ambienteId), pts: ib.pts, forro: ib }); });
return hb;
}
function ba(db, eb) { var fb = 0; v(db.ambientes).forEach(function (gb) { if (gb.id === eb) fb = gb.pav; }); return fb; }
function ca(db) {
var eb = D(w(db.famId) + " " + w(db.nome)).toLowerCase();
if (/correr/.test(eb)) return "Correr"; if (/giro/.test(eb)) return /2f|duas/.test(eb) ? "Giro (2 folhas)" : "Giro"; if (/basculante/.test(eb)) return "Basculante"; if (/maxim/.test(eb)) return "Maxim-ar"; if (/pivot/.test(eb)) return "Pivotante";
return "";
}
function da(db) { return db ? db : { t: "informe", cor: E }; }
function ea(db, eb) {
var fb = d().novo(db, eb === false ? false : true);
return fb;
}
function fa(db) {
var eb = d().estilo(db.padrao), fb = F.pena;
var gb = eb.camadas["MET-COTA"] || {}; eb.camadas["MET-COTA"] = { mm: 0.13, dash: null, cor: F.corCota };
eb.camadas["ARQ-HACHURA-CAD"] = { mm: 0.13, dash: null, cor: "#E9E9E9" };
eb.camadas["CAD-CHAMADA"] = { mm: fb.chamadaMm, dash: fb.chamadaTraco, cor: fb.chamada };
eb.camadas["CAD-FORRO"] = { mm: fb.forroMm, dash: null, cor: fb.forro };
eb.camadas["CAD-VISTA"] = { mm: fb.vista, dash: null, cor: "#000" };
return eb;
}
function ga(db, eb, fb, gb, hb, ib, jb, kb, lb, mb) {
var nb = b("ArqCadCarimbo", "./arqcadcarimbo.js");
if (nb) nb.desenhar(db, eb, fb, { op: hb.op, pagina: jb, total: kb, titulo: ib, prancha: mb });
}
function ha(db, eb, fb, gb) {
var hb = m(), ib = hb && hb._int ? hb._int : null, jb = w(gb.qrUrl);
if (!jb || !ib || !ib.desenharQr) return;
var kb = 9; try { db.add('<rect x="' + B(eb / 2 + 40 - 0.8) + '" y="' + B((F.cabecalho - kb) / 2 - 0.8) + '" width="' + B(kb + 1.6) + '" height="' + B(kb + 1.6) + '" fill="#fff" stroke="none"/>'); ib.desenharQr(db, jb, eb / 2 + 40, (F.cabecalho - kb) / 2, kb); } catch (lb) { }
}
function ia(db, eb, fb, gb, hb, ib, jb) {
return '<svg xmlns="http://www.w3.org/2000/svg" width="' + B(db) + 'mm" height="' + B(eb) + 'mm" viewBox="0 0 ' + B(db) + " " + B(eb) + '" font-family="' + A(fb) + '"' + (jb ? ' data-qr="' + A(jb) + '"' : "") + "><title>" + A(gb) + "</title>" +
'<rect x="0" y="0" width="' + B(db) + '" height="' + B(eb) + '" fill="#fff"/>' + ib + "</svg>";
}
var ja = "Capa: empresa não cadastrada: informe o nome da empresa.";
function ka(db, eb, fb, gb, hb, ib, jb) {
var kb = F.margemEsq + 14, lb = 70, mb = l();
if (hb.empresa) db.texto(kb, 34, hb.empresa.toUpperCase(), 4, { cor: "#404040" });
else { db.texto(kb, 34, "EMPRESA: informe", 4, { cor: E }); if (hb.avisos && hb.avisos.indexOf(ja) < 0) hb.avisos.push(ja); }
db.texto(kb, lb, "CADERNO EXECUTIVO", 12, { negrito: true });
db.texto(kb, lb + 15, "DE ARQUITETURA", 12, { negrito: true });
db.add('<line x1="' + B(kb) + '" y1="' + B(lb + 21) + '" x2="' + B(kb + 150) + '" y2="' + B(lb + 21) + '" stroke="#000" stroke-width="0.35"/>');
db.texto(kb, lb + 30, "PROJETO EXECUTIVO", 4, { cor: "#404040" });
var nb = lb + 62;
function ob(qb, rb) { db.texto(kb, nb, qb, 2.2, { cor: "#404040" }); db.texto(kb, nb + 6.2, rb || "informe", 4.2, { negrito: true, cor: rb ? "#000" : E }); nb += 17; }
ob("OBRA", hb.obra && hb.obra !== "Obra" ? hb.obra.toUpperCase() : "");
ob("PROPRIETÁRIO", hb.proprietario ? hb.proprietario.toUpperCase() : "");
ob("REVISÃO", hb.rev);
ob("DATA", hb.data);
var pb = fb - F.rodape - F.folgaV - 14;
db.texto(kb, pb, "RESPONSÁVEL TÉCNICO: " + (hb.responsavel ? (hb.responsavel + (hb.registro ? " - " + hb.registro : "")).toUpperCase() : "informe"), 2.8, { cor: hb.responsavel ? "#000" : E });
if (hb.local) db.texto(kb, pb + 6, hb.local.toUpperCase(), 2.6, { cor: "#404040" });
void ib; void jb; void mb; void gb;
}
var la = [["SIGLA", 15], ["QTD", 12], ["L x A (cm)", 26], ["PEITORIL", 18], ["TIPO DE ABERTURA", 34], ["MATERIAL", 30], ["SÍMBOLO EM PLANTA", 40], ["VISTA FRONTAL (1:50)", 48], ["ACAB. INT.", 40], ["ACAB. EXT.", 40]];
function ma(db, eb) {
var fb = la.filter(function (ib) { return db || ib[0] !== "PEITORIL"; }), gb = 0; fb.forEach(function (ib) { gb += ib[1]; });
var hb = 0; return fb.map(function (ib) { var jb = ib[1] / gb * eb, kb = { t: ib[0], x: hb, w: jb }; hb += jb; return kb; });
}
function na(db) { var eb = 1000 / F.escalaMapa; return Math.max(26, (x(db.peitoril, 0) + x(db.altura, 1)) * eb + 18); }
function oa(db, eb) {
var fb = [], gb = [], hb = 0;
db.forEach(function (ib) { var jb = na(ib); if (gb.length && hb + jb > eb) { fb.push(gb); gb = []; hb = 0; } gb.push(ib); hb += jb; });
if (gb.length) fb.push(gb);
return fb;
}
function pa(db, eb) {
var fb = null; v(db.vaos).forEach(function (hb) { if (!fb && hb.status !== "demolido" && v(eb.ids).indexOf(hb.id) >= 0) fb = hb; });
if (!fb) v(db.vaos).forEach(function (hb) { if (!fb && v(eb.ids).indexOf(hb.id) >= 0) fb = hb; });
var gb = null; v(db.paredes).forEach(function (hb) { if (fb && !gb && hb.id === fb.parede) gb = hb; });
return gb;
}
function qa(db, eb, fb, gb, hb, ib, jb) {
var kb = 1, lb = 9, mb = x(eb.largura, 0.8) * ib;
if (jb && mb + 2 * lb > jb) kb = Math.max(0.15, jb / (mb + 2 * lb));
var nb = mb * kb, ob = Math.max(2.4 * kb, hb * ib * kb), pb = fb - nb / 2 - lb * kb, qb = fb + nb / 2, rb = F.pena.paredeHachuraEsq;
function sb(vb, wb) { db.fundo(vb, gb, wb, ob, rb); db.ret(vb, gb, wb, ob, "ARQ-PAREDE"); }
sb(pb, lb * kb); sb(qb, lb * kb);
if (eb.tipo === "porta") {
var tb = /correr/i.test(w(eb.famId) + " " + w(eb.nome));
if (tb) { db.ret(fb - nb / 2, gb + 0.2, nb * 0.55, 0.9, "ARQ-BATENTE"); db.ret(fb - nb * 0.05, gb + ob - 1.1, nb * 0.55, 0.9, "ARQ-BATENTE"); }
else {
db.ret(fb - nb / 2, gb + ob, 0.9, nb, "ARQ-BATENTE");
var ub = db.estilo("ARQ-ARCO");
db.add('<path d="M ' + B(fb - nb / 2 + 0.45) + "," + B(gb + ob + nb) + " A " + B(nb) + " " + B(nb) + " 0 0 0 " + B(fb + nb / 2) + "," + B(gb + ob) + '" fill="none"' + ub + "/>");
}
} else {
db.linha(fb - nb / 2, gb, fb + nb / 2, gb, "ARQ-VAO"); db.linha(fb - nb / 2, gb + ob, fb + nb / 2, gb + ob, "ARQ-VAO");
db.linha(fb - nb / 2, gb + ob / 2, fb + nb / 2, gb + ob / 2, "ARQ-FINA");
if (/correr/i.test(w(eb.famId) + " " + w(eb.nome))) db.linha(fb, gb, fb, gb + ob, "ARQ-FINA");
}
}
function ra(db, eb, fb, gb, hb) {
var ib = d(), jb = x(eb.largura, 0.8) * hb, kb = x(eb.peitoril, 0), lb = x(eb.altura, 2.1) * hb, mb = fb - jb / 2, nb = gb - kb * hb, ob = nb - lb, pb = /correr/i.test(w(eb.famId) + " " + w(eb.nome));
db.linha(mb - 6, gb, mb + jb + 6, gb, "ARQ-TERRENO");
db.ret(mb, ob, jb, lb, "ARQ-VAO"); db.ret(mb + 0.8, ob + 0.8, jb - 1.6, lb - 1.6, "ARQ-FINA");
if (pb) {
db.linha(mb + jb / 2, ob + 0.8, mb + jb / 2, nb - 0.8, "ARQ-FINA");
var qb = (ob + nb) / 2; db.linha(mb + 3, qb, mb + jb / 2 - 3, qb, "ARQ-FINA"); db.cheio([[mb + jb / 2 - 3, qb], [mb + jb / 2 - 5, qb - 0.8], [mb + jb / 2 - 5, qb + 0.8]], "#000");
db.linha(mb + jb / 2 + 3, qb, mb + jb - 3, qb, "ARQ-FINA"); db.cheio([[mb + jb / 2 + 3, qb], [mb + jb / 2 + 5, qb - 0.8], [mb + jb / 2 + 5, qb + 0.8]], "#000");
} else if (/giro|basculante|maxim/i.test(w(eb.famId) + " " + w(eb.nome))) {
db.linha(mb + 0.8, ob + 0.8, mb + jb - 0.8, (ob + nb) / 2, "ARQ-OCULTA"); db.linha(mb + 0.8, nb - 0.8, mb + jb - 0.8, (ob + nb) / 2, "ARQ-OCULTA");
}
db.cota(mb, gb + 4.5, mb + jb, gb + 4.5, 0, ib.cotaTxt(+eb.largura), { desde: [false, false], semExt: true });
var rb = mb - 6, sb = kb > 0.005 ? [[rb, gb], [rb, nb], [rb, ob]] : [[rb, gb], [rb, ob]], tb = kb > 0.005 ? [ib.cotaTxt(kb), ib.cotaTxt(+eb.altura)] : [ib.cotaTxt(+eb.altura)];
db.cadeia(sb, 0, tb, { offs: [4.5], desde: sb.map(function () { return false; }), semExt: true });
}
function sa(db, eb, fb, gb, hb, ib) {
var jb = db.A, kb = d(), lb = eb.E.T, mb = kb.titulo(eb, jb.x + 4, jb.y + 2, (fb ? "MAPA DE JANELAS" : "MAPA DE PORTAS") + (ib > 1 ? " (" + hb + "/" + ib + ")" : ""), "ESC 1:" + F.escalaMapa, 1);
var nb = jb.x + 2, ob = jb.w - 4, pb = ma(fb, ob), qb = jb.y + 2 + mb + 6, rb = 1000 / F.escalaMapa, sb = 9, tb = qb;
pb.forEach(function (vb) { eb.fundo(nb + vb.x, qb, vb.w, sb, "#ececec"); eb.texto(nb + vb.x + vb.w / 2, qb + sb / 2, vb.t, lb.tabelaCab * 0.8, { al: "C", meio: true }); });
eb.ret(nb, qb, ob, sb, "ARQ-TABELA"); qb += sb;
var ub = 0;
gb.forEach(function (vb) {
var wb = na(vb), xb = pa(db.dados, vb), yb = ca(vb), zb = {};
pb.forEach(function (Eb) { zb[Eb.t] = Eb; });
function Ab(Eb) { var Fb = zb[Eb]; return nb + Fb.x + Fb.w / 2; }
function Bb(Eb, Fb, Gb) { if (!zb[Eb]) return; eb.texto(Ab(Eb), qb + wb / 2, Fb, lb.tabela, { al: "C", meio: true, cor: Gb }); }
Bb("SIGLA", vb.cod); Bb("QTD", String((vb.qtd.novo || 0) + (vb.qtd.existente || 0)));
var Cb = vb.folha || vb;
Bb("L x A (cm)", Math.round(Cb.largura * 100) + " x " + Math.round(Cb.altura * 100), vb.dimPadrao ? E : null);
if (vb.folha) eb.texto(Ab("L x A (cm)"), qb + wb / 2 + 4.6, "vão " + Math.round(vb.largura * 100) + " x " + Math.round(vb.altura * 100), lb.tabela * 0.8, { al: "C" });
if (zb["PEITORIL"]) Bb("PEITORIL", String(Math.round(vb.peitoril * 100)));
Bb("TIPO DE ABERTURA", yb || "informe", yb ? null : E);
Bb("MATERIAL", w(vb.material) || "informe", w(vb.material) ? null : E);
Bb("ACAB. INT.", "informe", E); Bb("ACAB. EXT.", "informe", E);
var Db = qb + wb - 11 - 0; qa(eb, vb, Ab("SÍMBOLO EM PLANTA"), qb + 6, xb ? xb.espessura : 0.15, rb, zb["SÍMBOLO EM PLANTA"].w - 4);
ra(eb, vb, Ab("VISTA FRONTAL (1:50)"), Db, rb);
if (vb.dimPadrao) eb.texto(nb + zb["L x A (cm)"].x + zb["L x A (cm)"].w / 2, qb + wb / 2 + 4.6, "conferir medida", lb.tabela * 0.8, { al: "C", cor: E });
eb.linha(nb, qb + wb, nb + ob, qb + wb, "ARQ-TABELA"); qb += wb; ub++;
});
pb.forEach(function (vb, wb) { eb.linha(nb + vb.x, tb, nb + vb.x, qb, "ARQ-TABELA"); void wb; });
eb.linha(nb + ob, tb, nb + ob, qb, "ARQ-TABELA");
return { escala: "1:" + F.escalaMapa, y: qb, linhas: ub };
}
function ta(db, eb, fb, gb, hb) {
var ib = h(), jb = db.dados, kb = db.idx, lb = eb.E.T, mb = v(jb.pavimentos), nb = gb;
function ob(Bb) { return C(Bb, 2); }
var pb = v(db.depois.ambientes).filter(function (Bb) { return Bb.status !== "demolido"; }), qb = 0, rb = [];
pb.forEach(function (Bb) { qb += x(Bb.area, 0); rb.push([w(Bb.numero), w(Bb.nome).toUpperCase(), mb.length > 1 ? w((mb[Bb.pav] || {}).nome).toUpperCase() : "", ob(Bb.area)]); });
if (!rb.length) rb.push([{ t: "sem ambiente no modelo", cor: E }, "", "", ""]);
else rb.push({ total: ["", { t: "ÁREA ÚTIL TOTAL (SOMA)", cor: null }, "", ob(qb)] });
var sb = ib.tabela(eb, fb, nb, hb, "ÁREAS DOS AMBIENTES (m²)", [{ t: "Nº", f: 0.8 }, { t: "AMBIENTE", f: 3.4, al: "E" }, { t: "PAVIMENTO", f: 2, al: "E" }, { t: ["ÁREA", "(m²)"], f: 1.3, al: "D" }], rb);
nb += sb.h + 6;
var tb = v(kb.porPavimento).map(function (Bb) { return [w(Bb.nome).toUpperCase(), ob(Bb.existente), ob(Bb.demolir), ob(Bb.construir), ob(Bb.total)]; });
if (!tb.length) tb = [[{ t: "sem pavimento no modelo", cor: E }, "", "", "", ""]];
else tb.push({ total: [{ t: "TOTAL CONSTRUÍDO", cor: null }, ob(kb.areas.existente), ob(kb.areas.demolir), ob(kb.areas.construir), ob(kb.areas.total)] });
var ub = ib.tabela(eb, fb, nb, hb, "ÁREA CONSTRUÍDA POR PAVIMENTO (m²)", [{ t: "PAVIMENTO", f: 2.4, al: "E" }, { t: ["EXIST.", "MANTER"], f: 1.2, al: "D" }, { t: ["A", "DEMOLIR"], f: 1.2, al: "D" }, { t: ["A", "CONSTR."], f: 1.2, al: "D" }, { t: "TOTAL", f: 1.2, al: "D" }], tb);
nb += ub.h + 6;
var vb = kb.terreno || {}, wb = kb.ocupacaoPct, xb = kb.aproveitamento;
var yb = [["ÁREA DO LOTE", vb.area != null ? ob(vb.area) : { t: "informe", cor: E }], ["ÁREA CONSTRUÍDA TOTAL", ob(kb.areas.total)], ["PROJEÇÃO DA EDIFICAÇÃO", ob(kb.projecao.depois)],
["TAXA DE OCUPAÇÃO (%)", wb != null ? C(wb, 1) : { t: "informe", cor: E }], ["ÍNDICE DE APROVEITAMENTO", xb != null ? C(xb, 2) : { t: "informe", cor: E }],
["ÁREA PERMEÁVEL (m²)", ob(kb.permeavel && kb.permeavel.area)], ["TAXA DE PERMEABILIDADE (%)", kb.permeavelPct != null ? C(kb.permeavelPct, 1) : { t: "informe", cor: E }]];
var zb = ib.tabela(eb, fb, nb, hb, "LOTE E ÍNDICES", [{ t: "DISCRIMINAÇÃO", f: 4.2, al: "E" }, { t: "VALOR", f: 1.4, al: "D" }], yb);
nb += zb.h + 4;
var Ab = kb.limites;
if (!(Ab && (Ab.ocupacaoMax != null || Ab.permeavelMin != null || Ab.aproveitamentoMax != null))) { eb.texto(fb, nb + lb.nota * 0.8, "Limites do município: informe (taxa de ocupação, permeabilidade, aproveitamento).", lb.nota * 0.9, { cor: E }); nb += lb.nota * 1.6 + 3; }
else if (Ab.conferir) { eb.texto(fb, nb + lb.nota * 0.8, "Limites de EXEMPLO: CONFERIR NA LEI e no zoneamento do lote.", lb.nota * 0.9, { cor: E }); nb += lb.nota * 1.6 + 3; }
db._quadro = { soma: Math.round(qb * 1000) / 1000, ambientes: pb.map(function (Bb) { return { id: Bb.id, nome: Bb.nome, area: Bb.area }; }), total: kb.areas.total, ocupacaoPct: kb.ocupacaoPct, aproveitamento: kb.aproveitamento };
return { soma: qb, y: nb, ambientes: pb.length };
}
function ua(db, eb) {
var fb = db.dados, gb = db.idx, hb = eb.op, ib = v(fb.esquadrias), jb = [];
function kb(qb, rb, sb, tb) { jb.push({ grupo: qb, rotulo: rb, ok: !!sb, obs: tb || "" }); }
var lb = function (qb) { return eb.ids[qb] ? true : false; };
kb("1 Capa e índice", "Capa com obra, proprietário, revisão e data", !!(hb.obra && hb.proprietario), !(hb.obra && hb.proprietario) ? "informe obra e proprietário no cadastro" : "");
kb("1 Capa e índice", "Responsável técnico e registro no carimbo", !!(hb.responsavel && hb.registro), !(hb.responsavel && hb.registro) ? "informe RT e CREA no cadastro da empresa" : "");
kb("2 Situação", "Lote (divisa) do modelo e norte", !!(fb.terreno && fb.terreno.divisa) && gb.terreno && gb.terreno.contorno, "");
kb("2 Situação", "Nome da rua", !!w(hb.rua).trim(), "informe a rua");
kb("2 Quadro de áreas", "Ambientes do modelo (soma de áreas)", v(db.depois.ambientes).length > 0, "");
kb("2 Quadro de áreas", "Limites do município (ocupação, permeabilidade, aproveitamento)", !!(gb.limites && (gb.limites.ocupacaoMax != null || gb.limites.permeavelMin != null || gb.limites.aproveitamentoMax != null)) && !(gb.limites && gb.limites.conferir), "informe os limites da lei do lote");
kb("3 Planta-baixa", "Planta de cada pavimento", lb("planta"), "");
kb("3 Planta-baixa", "Mobiliário na planta", v(fb.moveis).length > 0, "o modelo não tem móveis");
kb("4 Cortes", "Cortes AA e BB", lb("cortes"), "");
kb("4 Cortes", "Terreno do modelo (talude)", v(fb.terreno && fb.terreno.topos).length > 0, "sem topossólido: terreno plano");
kb("5 Fachadas", "Fachadas", lb("fachadas"), "");
kb("6 Detalhamento de fachadas", "Tintas e revestimentos informados", !!(hb.coresFachada && (hb.coresFachada.novo || hb.coresFachada.existente || hb.coresFachada.muro)), "informe as cores da fachada");
kb("7 Esquadrias", "Planta de esquadrias", lb("esquadrias"), "");
kb("8 Mapas", "Material de todas as esquadrias", ib.length > 0 && ib.every(function (qb) { return !!qb.material; }), "material não informado em " + ib.filter(function (qb) { return !qb.material; }).length + " sigla(s)");
kb("8 Mapas", "Dimensões das esquadrias avaliadas (não padrão)", ib.length > 0 && ib.every(function (qb) { return !qb.dimPadrao; }), "conferir medida em " + ib.filter(function (qb) { return qb.dimPadrao; }).length + " sigla(s)");
kb("8 Mapas", "Acabamento interno e externo das esquadrias", false, "o modelo não traz: informe");
[["escada", "Escada"], ["guarda", "Guarda-corpo"], ["sacada", "Sacada"], ["gas", "Casa do gás"], ["lareira", "Lareira"], ["churrasqueira", "Churrasqueira / fogão a lenha"], ["forro", "Forro de gesso"]].forEach(function (qb) {
if (eb.cond[qb[0]] && eb.cond[qb[0]].length) kb("10 Detalhamentos condicionais", qb[1] + " (no modelo)", lb(qb[0]), "");
});
kb("11 Pontos", "Pontos elétricos e hidráulicos do modelo", lb("pontos"), "o modelo não traz pontos: a página não sai");
kb("12 Renders", "Fotos do 3D", lb("renders"), "3D fechado: abra o modelo para gerar as imagens");
var mb = v(eb.paginasConferidas), nb = eb.paginasTotal || 0, ob = nb > 0 && mb.length >= nb, pb = v(eb.paginasOcorrencia);
kb("Conferência", "Nenhum texto sobreposto em nenhuma página", ob && eb.verificacaoTotal === 0,
!ob ? "conferência incompleta: só as páginas " + (mb.join(", ") || "(nenhuma)") + " foram conferidas" : eb.verificacaoTotal + " ocorrência(s)" + (pb.length ? " nas páginas " + pb.join(", ") : ""));
return jb;
}
function va(db, eb) {
var fb = [];
db.forEach(function (gb) {
var hb = eb[gb.id]; if (!hb) return;
var ib = v(hb.avisos).map(function (kb) { return w(kb).replace(/^(Folha|Página)\s+[^:(]*(\([^)]*\))?:\s*/, ""); });
v(hb.res && hb.res.pendencias).forEach(function (kb) { if (kb && kb.texto) ib.push(w(kb.texto)); });
var jb = {}; ib = ib.filter(function (kb) { if (!kb || jb[kb]) return false; jb[kb] = 1; return true; });
if (ib.length) fb.push({ numero: gb.numero, titulo: gb.titulo, itens: ib });
});
return fb;
}
function wa(db, eb, fb) {
var gb = {}, hb = [], ib = {};
eb.forEach(function (jb) { var kb = fb[jb.id]; if (kb) v(kb.avisos).forEach(function (lb) { gb[lb] = (gb[lb] || 0) + 1; }); });
v(db).forEach(function (jb) {
if (gb[jb] > 0) { gb[jb]--; return; }
var kb = w(jb).trim(); if (!kb || ib[kb]) return; ib[kb] = 1; hb.push(kb);
});
return hb;
}
var xa = { h: 2.3, passo: 4.6, topo: 26 };
function ya(db, eb, fb, gb, hb) {
var ib = (gb - 14) / 2, jb = [], kb = "", lb = eb.filter(function (nb) { return nb.ok; }).length, mb = e();
eb.forEach(function (nb) {
if (nb.grupo !== kb) { jb.push({ k: "grupo", t: nb.grupo.toUpperCase() }); kb = nb.grupo; }
jb.push({ k: "item", ok: nb.ok, t: nb.rotulo, obs: !nb.ok && nb.obs ? nb.obs : "" });
});
if (fb.length) {
jb.push({ k: "grupo", t: "PENDÊNCIAS QUE SAÍRAM DAS FOLHAS (POR PRANCHA)" });
fb.forEach(function (nb) {
jb.push({ k: "grupo2", t: "PRANCHA " + nb.numero + " - " + nb.titulo });
nb.itens.forEach(function (ob) { mb.quebrar("- " + ob, xa.h, ib - 8).forEach(function (pb, qb) { jb.push({ k: "pend", t: qb ? "  " + pb : pb }); }); });
});
}
if (v(hb).length) {
jb.push({ k: "grupo", t: "GERAL (AVISOS DO CADERNO QUE NÃO SÃO DE UMA FOLHA)" });
hb.forEach(function (nb) { mb.quebrar("- " + nb, xa.h, ib - 8).forEach(function (ob, pb) { jb.push({ k: "pend", t: pb ? "  " + ob : ob }); }); });
}
return { linhas: jb, feitos: lb, total: eb.length, itens: eb, pendencias: fb, gerais: v(hb) };
}
function za(db, eb) {
var fb = Math.max(8, Math.floor((eb - xa.topo - 6) / xa.passo)), gb = fb * 2, hb = [], ib;
for (ib = 0; ib < db.length; ib += gb) hb.push(db.slice(ib, ib + gb));
if (!hb.length) hb.push([]);
hb.col = fb; return hb;
}
function Aa(db, eb, fb, gb, hb, ib) {
var jb = db.A, kb = jb.x + 6, lb = jb.y + 8, mb = (jb.w - 14) / 2, nb = Math.max(8, Math.floor((jb.h - xa.topo - 6) / xa.passo));
eb.texto(kb, lb + 4, "CHECK-LIST DE ENTREGA - USO INTERNO" + (hb > 1 ? " (" + (gb + 1) + "/" + hb + ")" : ""), 5, { negrito: true });
eb.add('<line x1="' + B(kb) + '" y1="' + B(lb + 6.2) + '" x2="' + B(kb + 150) + '" y2="' + B(lb + 6.2) + '" stroke="#000" stroke-width="0.13"/>');
eb.texto(kb, lb + 11, ib.feitos + " de " + ib.total + " itens conferidos pelo modelo. Marca automática: onde o modelo comprova; o resto é pendência. As pendências das folhas estão no fim, por prancha.", 2.4, {});
fb.forEach(function (ob, pb) {
var qb = Math.floor(pb / nb), rb = pb % nb, sb = kb + qb * (mb + 8), tb = jb.y + xa.topo + 6 + rb * xa.passo;
if (ob.k === "grupo") eb.texto(sb, tb, ob.t, 2.6, { negrito: true });
else if (ob.k === "grupo2") eb.texto(sb + 2, tb, ob.t, 2.4, { negrito: true, cor: "#404040" });
else if (ob.k === "pend") eb.texto(sb + 6, tb, ob.t, xa.h, { cor: E });
else {
eb.ret(sb + 2, tb - 2.8, 3.2, 3.2, "ARQ-TABELA");
if (ob.ok) { eb.linha(sb + 2.5, tb - 1.2, sb + 3.4, tb - 0.1, "ARQ-FINA"); eb.linha(sb + 3.4, tb - 0.1, sb + 4.9, tb - 2.6, "ARQ-FINA"); }
var ub = xa.h, vb = ob.t, wb = d().largTexto(vb, ub);
eb.texto(sb + 8, tb, vb, ub, {});
if (ob.obs) { var xb = Math.min(2.1, ub), yb = sb + 8 + wb + 4, zb = "PENDENTE: " + ob.obs; while (xb > 1.4 && yb + d().largTexto(zb, xb) > sb + mb) xb -= 0.1; eb.texto(yb, tb, zb, xb, { cor: E }); }
}
});
return { escala: "SEM ESCALA", feitos: ib.feitos, total: ib.total };
}
var Ba = { notaRegistro: [
"PADRÃO DE EXECUÇÃO (conferir no projeto hidrossanitário):",
"Padrão de execução da empresa; não foi lido do modelo.",
"Registros de água: dentro do box nos banheiros.",
"Lavabos: o registro fica na parede contrária à da bacia e à da cuba.",
"Cozinha e gourmet: o registro fica a 2,10 m de altura, sobre a geladeira."] };
function Ca(db, eb) {
var fb = eb || {}, gb = c();
if (!gb || !gb._cad) return { ok: false, paginas: [], avisos: ["js/arqpranchas.js não carregou: o caderno executivo precisa dos desenhos das pranchas."] };
if (!d() || !e() || !f() || !g() || !h()) return { ok: false, paginas: [], avisos: ["Os motores de desenho de arquitetura não carregaram (js/arq*.js)."] };
var hb = M(), ib = L(fb), jb = fb.versao !== "cliente" && fb.completa !== false;
var kb = l(), lb = kb && kb.escalaComEspaco, mb = kb && kb.corCota, nb = kb && kb.cotaCm, ob = kb && kb.tiqueInclinado, pb = kb && kb.paredeCaderno, qb = d(), rb = qb && qb.K.topoPlanta, sb;
if (kb) { kb.escalaComEspaco = true; kb.corCota = F.corCota; kb.cotaCm = true; kb.tiqueInclinado = true; kb.paredeCaderno = true; }
if (qb) qb.K.topoPlanta = 4;
try {
var tb = {}, ub = {}, vb, wb, xb;
for (vb = 0; vb < 13; vb++) {
xb = fb; if (vb) { xb = {}; Object.keys(fb).forEach(function (yb) { xb[yb] = fb[yb]; }); xb._pontosPartes = tb; }
sb = gb._cad(db, xb, hb, function (yb, zb) { return Da(db, xb, hb, ib, jb, yb, zb); });
wb = false;
if (sb && sb.ok !== false && sb.pontosRel) Object.keys(sb.pontosRel).forEach(function (yb) {
var zb = sb.pontosRel[yb], Ab = zb.pgs[zb.partes - 1], Bb = Ab ? zb.total - Ab.fim : 0, Cb = zb.partes > 1 && Ab && Ab.fim > Ab.ini ? Ab.fim - Ab.ini : Qa, Db = 0, Eb;
if (Ab && Bb > 0) { (ub[yb] = ub[yb] || {})[zb.partes] = 1; tb[yb] = zb.partes + Math.max(1, Math.ceil(Bb / Math.max(1, Math.min(Qa, Cb)))); wb = true; }
else {
for (Eb = zb.pgs.length - 1; Eb > 0 && zb.pgs[Eb] && zb.pgs[Eb].fim <= zb.pgs[Eb].ini; Eb--) Db++;
if (Db > 0 && !(ub[yb] && ub[yb][zb.partes - Db])) { tb[yb] = zb.partes - Db; wb = true; }
}
});
if (!wb) break;
}
}
finally { if (kb) { kb.escalaComEspaco = lb; kb.corCota = mb; kb.cotaCm = nb; kb.tiqueInclinado = ob; kb.paredeCaderno = pb; } if (qb) qb.K.topoPlanta = rb; }
if (!sb || sb.ok === false) return { ok: false, paginas: [], avisos: v(sb && sb.avisos) };
return sb;
}
function Da(db, eb, fb, gb, hb, ib, jb) {
var kb = fa(eb), lb = ib.dados, mb = ib.avisos, nb = fb.area, ob = fb.papel.w, pb = fb.papel.h, qb = [nb.x - 1, nb.y - 1, nb.x + nb.w + 1, nb.y + nb.h + 1];
(function () {
var vc = v(ib.depois && ib.depois.ambientes), wc = {}, xc = {}, yc = 1;
vc.forEach(function (zc) { if (zc.numeroManual && w(zc.numero)) wc[w(zc.numero)] = 1; });
vc.slice().sort(function (zc, Ac) { return (zc.pav || 0) - (Ac.pav || 0) || vc.indexOf(zc) - vc.indexOf(Ac); }).forEach(function (zc) {
if (zc.numeroManual) return; while (wc[String(yc)]) yc++; xc[zc.id] = String(yc); wc[String(yc)] = 1; yc++;
});
[ib.depois, ib.antes].forEach(function (zc) { v(zc && zc.ambientes).forEach(function (Ac) { if (!Ac.numeroManual && xc[Ac.id] != null) Ac.numero = xc[Ac.id]; }); });
})();
ib.E = kb; ib.emBlocos = true; ib.avaliarFam = db && db.avaliarFam; ib.modelo = db; ib.tituloEmbaixo = true;
var rb = "Arial, Helvetica, 'Liberation Sans', sans-serif";
var sb = eb.empresa, tb = sb && typeof sb === "object" ? w(sb.nome) : w(sb);
var ub = { empresa: tb, obra: w(eb.obra) || "Obra", proprietario: w(eb.proprietario), local: w(eb.local), rev: w(ib.cfg.revisao) || "R00", data: w(eb.data).trim() || z(), responsavel: w(eb.responsavel), registro: w(eb.registro), interno: hb, op: eb, avisos: mb };
var vb = v(lb.pavimentos), wb = aa(db, lb), xb = { op: eb, ids: {}, cond: wb, verificacaoTotal: 0 };
var yb = [];
function zb(vc) { yb.push(vc); return vc; }
zb({ id: "capa", tipo: "capa", titulo: "CAPA" });
if (p()) p().planejarInicio(zb);
zb({ id: "situacao", tipo: "situacao", titulo: "SITUAÇÃO E LOCALIZAÇÃO - QUADRO DE ÁREAS" });
vb.forEach(function (vc, wc) { if (S(lb, wc)) return; zb({ id: "planta-" + wc, tipo: "planta", pav: wc, titulo: "PLANTA-BAIXA" + (vb.length > 1 ? " - " + w(vc.nome).toUpperCase() : "") }); });
if (p()) p().planejar(zb, lb, vb, db && db.estado);
v(ib.cortes).forEach(function (vc, wc) { zb({ id: "cortes-" + wc, tipo: "cortes", ct: vc, titulo: "CORTE " + vc.letra + vc.letra }); });
zb({ id: "fachadas", tipo: "fachadas", titulo: "FACHADAS" });
var Ab = eb && eb.coresFachada && typeof eb.coresFachada === "object" ? eb.coresFachada : null;
if (Ab && (Ab.novo || Ab.existente || Ab.muro)) zb({ id: "fachadas-det", tipo: "fachadas-det", titulo: "DETALHAMENTO DE FACHADAS" });
var Bb = t() ? t().tipos(db, lb) : [];
if (Bb.length) {
var Cb = t().planejar(Bb, nb.h - 4);
Cb.forEach(function (vc, wc) { zb({ id: "paredes-det-" + wc, tipo: "paredes-det", titulo: "DETALHAMENTO DE PAREDES" + (Cb.length > 1 ? " (" + (wc + 1) + "/" + Cb.length + ")" : ""), lista: vc, parte: wc + 1, partes: Cb.length }); });
}
var Db = t() ? t().semCamadas(db, lb) : 0;
if (Db) mb.push("Detalhamento de paredes: " + Db + " parede(s) sem tipo com camadas no modelo não entram (nada é inventado).");
var Eb = v(lb.esquadrias), Fb = Eb.filter(function (vc) { return vc.tipo === "porta"; }), Gb = Eb.filter(function (vc) { return vc.tipo === "janela"; });
if (Eb.length) vb.forEach(function (vc, wc) { if (S(lb, wc)) return; zb({ id: "esquadrias-" + wc, tipo: "esquadrias", pav: wc, titulo: "PLANTA-BAIXA DE ESQUADRIAS" + (vb.length > 1 ? " - " + w(vc.nome).toUpperCase() : "") }); });
var Hb = nb.h - 40;
[["mapa-portas", "MAPA DE PORTAS", Fb, false], ["mapa-janelas", "MAPA DE JANELAS", Gb, true]].forEach(function (vc) {
if (!vc[2].length) return;
var wc = oa(vc[2], Hb);
wc.forEach(function (xc, yc) { zb({ id: vc[0] + "-" + yc, tipo: vc[0], titulo: vc[1] + (wc.length > 1 ? " (" + (yc + 1) + "/" + wc.length + ")" : ""), lista: xc, parte: yc + 1, partes: wc.length, ehJanela: vc[3] }); });
});
var Ib = {};
if (s()) s().itens(lb).forEach(function (vc) {
var wc = "esq-item-" + String(vc.cod).replace(/[^A-Za-z0-9]+/g, "-"), xc = Ib[wc] = (Ib[wc] || 0) + 1;
zb({ id: xc > 1 ? wc + "-" + xc : wc, tipo: "esq-item", titulo: "DETALHAMENTO DE ESQUADRIA - " + vc.cod, q: vc });
});
var Jb = u() ? u().planejarMolhadas(ib, Ta(db, lb, vb, null, ib)) : [];
Jb.forEach(function (vc) { zb({ id: vc.id, tipo: "molhada", titulo: vc.tituloPag || ("ÁREA MOLHADA - " + vc.nome), mo: vc }); });
var Kb = u() ? u().planejarPaginacao(ib, nb) : [];
var Lb = u() ? u().planejarVistas(ib, nb) : [];
Lb.forEach(function (vc) { zb({ id: vc.id, tipo: "vistas-int", titulo: (vc.molhada ? "DETALHE - " + vc.nome + " - VISTAS INTERNAS" : "VISTAS INTERNAS - " + vc.nome) + (vc.partes > 1 ? " (" + vc.parte + "/" + vc.partes + ")" : ""), pv: vc }); });
if (q()) q().bancadas(lb).forEach(function (vc) { zb({ id: vc.id, tipo: "marmoraria", titulo: "MARMORARIA - " + vc.rotulo + " - " + vc.nome, b: vc }); });
if (r()) r().moveis(lb).forEach(function (vc) { zb({ id: vc.id, tipo: "marcenaria", titulo: "MARCENARIA - " + vc.rotulo + " - " + vc.nome, b: vc }); });
Kb.forEach(function (vc) { zb({ id: vc.id, tipo: "pag-parede", titulo: "PAGINAÇÃO DE PAREDE - " + vc.nome + (vc.partes > 1 ? " (" + vc.parte + "/" + vc.partes + ")" : ""), pv: vc }); });
wb.escada.forEach(function (vc, wc) { zb({ id: "escada-" + wc, tipo: "escada", titulo: "ESCADA" + (wb.escada.length > 1 ? " " + (wc + 1) : ""), el: vc }); });
if (wb.guarda.length) zb({ id: "guarda", tipo: "guarda", titulo: "GUARDA-CORPO", els: wb.guarda });
[["sacada", "SACADA"], ["gas", "CASA DO GÁS"], ["lareira", "LAREIRA"], ["churrasqueira", "CHURRASQUEIRA E FOGÃO A LENHA"]].forEach(function (vc) {
var wc = wb[vc[0]], xc = wc.filter(function (zc) { return zc.movel || zc.cx; }), yc = xc.length ? xc : wc;
yc.forEach(function (zc, Ac) { zb({ id: vc[0] + (yc.length > 1 ? "-" + Ac : ""), tipo: vc[0], titulo: vc[1] + (yc.length > 1 ? " " + (Ac + 1) : ""), els: [zc], det: true }); });
});
var Mb = {}; wb.forro.forEach(function (vc) { Mb[vc.pav] = 1; });
Object.keys(Mb).sort().forEach(function (vc) { var wc = +vc; zb({ id: "forro-" + wc, tipo: "forro", pav: wc, titulo: "FORRO DE GESSO" + (vb.length > 1 ? " - " + w((vb[wc] || {}).nome).toUpperCase() : "") }); });
var Nb = Ta(db, lb, vb, mb, ib);
vb.forEach(function (vc, wc) {
var xc = Nb.filter(function (Fc) { return Fc.pav === wc; }).length;
if (!xc) return;
var yc = Xa(nb, 0), zc = Xa(nb, 1), Ac = 9, Bc = 1, Cc, Dc = eb._pontosPartes && eb._pontosPartes[wc], Ec = xc - yc;
if (xc > yc - Ac) { Bc = 2; while (Ec > zc - Ac) { Ec -= zc; Bc++; } }
if (Dc != null) Bc = Dc;
for (Cc = 0; Cc < Bc; Cc++) zb({ id: "pontos-" + wc + (Cc ? "-" + (Cc + 1) : ""), tipo: "pontos", pav: wc, parte: Cc, partes: Bc, titulo: "PONTOS ELÉTRICOS E HIDRÁULICOS" + (vb.length > 1 ? " - " + w(vc.nome).toUpperCase() : "") + (Bc > 1 ? " (" + (Cc + 1) + "/" + Bc + ")" : "") });
});
if (jb.temFoto) zb({ id: "renders", tipo: "renders", titulo: "RENDERS" });
else mb.push("Página RENDERS: não gerada — " + jb.MOTIVO_SEM_FOTO);
if (hb) zb({ id: "checklist", tipo: "checklist", titulo: "CHECK-LIST DE ENTREGA (USO INTERNO)" });
var Ob = {};
function Pb(vc) { vc.serie = Q(vc, Ob); vc.numero = R(vc.serie); }
yb.forEach(function (vc, wc) { vc.ordem0 = wc; Pb(vc); });
yb.sort(function (vc, wc) { return vc.serie - wc.serie || vc.ordem0 - wc.ordem0; });
yb.forEach(function (vc, wc) { vc.pagina = wc + 1; });
yb.forEach(function (vc) { if (!jb.numMap[vc.tipo === "planta" ? "layout" : vc.tipo]) jb.numMap[vc.tipo === "planta" ? "layout" : vc.tipo] = vc.numero; });
jb.numMap.quadros = jb.numMap["mapa-portas"] || jb.numMap["mapa-janelas"] || jb.numMap.esquadrias || "(não gerada)";
yb.forEach(function (vc) { jb.numMap["id:" + vc.id] = vc.numero; });
ib.total = yb.length;
var Qb = [], Rb = e(), Sb = {};
function Tb() { var vc = d().novo(kb, true); vc._capturaTitulo = true; vc._titulos = []; return vc; }
function Ub(vc, wc, xc) {
var yc = wc.y, zc = wc.y + wc.h + 1;
vc.sg.forEach(function (Ac) { var Bc = Math.min(Ac[0], Ac[2]), Cc = Math.max(Ac[0], Ac[2]), Dc = Math.max(Ac[1], Ac[3]); if (Bc < wc.x + xc && Cc > wc.x && Dc <= zc && Dc > yc) yc = Dc; });
vc.tb.forEach(function (Ac) { if (Ac[0] < wc.x + xc && Ac[2] > wc.x && Ac[3] <= zc && Ac[3] > yc) yc = Ac[3]; });
return yc;
}
function Vb(vc, wc) {
var xc = vc._titulos || [], yc = l(); vc._titulos = []; vc._capturaTitulo = false;
if (!xc.length || !yc || !yc.tituloEmbaixo) return;
if (xc.length === 1) {
var zc = xc[0], Ac = yc.maiusc(zc.nome), Bc = Math.max(yc.largTexto(Ac, yc.TITULO_CADERNO.nome), 60), Cc = yc.TITULO_CADERNO.nome * 0.94 + yc.TITULO_CADERNO.entre + yc.TITULO_CADERNO.escala * 0.94;
var Dc = wc.x + 6, Ec = Ub(vc, wc, Bc + 8) + 4, Fc = wc.y + wc.h - Cc - 0.5, Gc = 0;
if (Ec > Fc) Ec = Fc;
while (Gc++ < 40 && !vc.livre([Dc - 0.3, Ec - 0.3, Dc + Bc + 0.3, Ec + Cc + 0.3], 0.2) && Ec < Fc) Ec += 1;
yc.tituloEmbaixo(vc, Dc, Ec, zc.nome, zc.escala); return;
}
xc.forEach(function (Hc) { yc.tituloEmbaixo(vc, Hc.x, Hc.y, Hc.nome, Hc.escala); });
}
function Wb(vc, wc, xc, yc) {
var zc = { id: vc.id, tipo: xc || vc.tipo, sub: vc.tipo, pav: vc.pav, titulo: vc.titulo, numero: vc.numero }, Ac = null, Bc = yc || [[1, 1], [1.05, 1], [1.1, 1], [0.88, 0.88], [0.76, 0.76], [0.64, 0.64]], Cc;
for (Cc = 0; Cc < Bc.length; Cc++) {
var Dc = Tb(), Ec = {}, Fc = mb.length;
ib.A = { x: nb.x, y: nb.y, w: nb.w * Bc[Cc][0], h: nb.h * Bc[Cc][1] }; ib.D = Dc; ib.def = zc; ib.avisos = mb;
try { Ec = wc(Dc, zc, Cc) || {}; }
catch (Lc) { mb.push("Página " + vc.numero + " (" + vc.titulo + "): " + (Lc && Lc.message ? Lc.message : String(Lc))); Dc.texto(nb.x + 10, nb.y + 20, "ERRO AO DESENHAR ESTA PÁGINA - ver avisos", Dc.E.T.titulo, { cor: E }); }
ib.A = nb;
Vb(Dc, { x: nb.x, y: nb.y, w: nb.w * Bc[Cc][0], h: nb.h * Bc[Cc][1] });
var Gc = d().conferir(Dc, [qb[0], qb[1], nb.x + nb.w * Bc[Cc][0] + 1, qb[3]]), Hc = mb.splice(Fc);
if (!Ac || Gc.total < Ac.conf.total) Ac = { D: Dc, res: Ec, conf: Gc, avisos: Hc, fat: Bc[Cc][0] };
if (eb.depurarTentativas) mb.push("tent " + vc.id + " " + Bc[Cc][0] + " " + Ec.escala + " " + Gc.total + " " + JSON.stringify((Gc.detalhe || []).map(function (Lc) { return [Lc.t, Lc.cam]; })) + JSON.stringify(Gc.textoTexto));
if (Gc.total === 0) break;
}
Ac.avisos.forEach(function (Lc) { mb.push(Lc); });
var Ic = Ac.D, Jc = Ac.res, Kc = Ac.conf;
ib.avisosFolha[zc.id] = Ac.avisos.map(function (Lc) { return Lc.replace(/ARQ-\d\d/g, vc.numero); });
xb.ids[vc.tipo] = (xb.ids[vc.tipo] || 0) + 1;
Qb.push({ p: vc, D: Ic, conf: Kc, escala: w(Jc.escala) || "INDICADA", res: Jc, avisos: Ac.avisos.slice() });
}
yb.forEach(function (vc) {
if (vc.tipo === "capa" || vc.tipo === "checklist" || vc.tipo === "cp-inicio") return;
var wc = ib.escalaSit;
if (vc.tipo === "situacao") Wb(vc, function (Bc, Cc, Dc) {
var Ec = [wc, 150, 175, 200, 225, 250, 300, 350, 400, 500].filter(function (Jc, Kc) { return Kc === 0 || Jc > wc; }); ib.escalaSit = Ec[Math.min(Dc || 0, Ec.length - 1)];
ib.implantacaoSemDivisa = true;
var Fc = f(), Gc = ib.A, Hc = Fc.situacao(ib), Ic = Math.min(176, Math.max(140, Gc.w * 0.34));
ta(ib, Bc, Gc.x + Gc.w - Ic - 2, Gc.y + 14, Ic - 2);
void Cc; return Hc;
}, "situacao", [[1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1]]);
else if (vc.tipo === "planta") Wb(vc, function (Bc, Cc) {
var Dc = { id: Cc.id, pav: vc.pav, titulo: vc.titulo, numero: vc.numero };
function Ec(Gc) { if (t() && Gc && Gc.M) { var Hc = t().losangos(Bc, Gc.M, db, ib.dados, vc.pav || 0); if (Hc.semLugar.length) mb.push("Página " + vc.numero + ": sem lugar livre para o losango de parede " + Hc.semLugar.join(", ") + " (o tipo está no detalhamento de paredes)."); } }
if (p()) return p().layout(ib, Bc, Dc, jb, Ec);
var Fc = jb.desenharDef({ id: Dc.id, tipo: "layout", pav: vc.pav, titulo: vc.titulo, numero: vc.numero }); Ec(Fc); return Fc;
}, "layout");
else if (vc.tipo === "cortes") Wb(vc, function () { var Bc = ib.cortes; ib.cortes = [vc.ct]; try { return g().cortes(ib); } finally { ib.cortes = Bc; } });
else if (vc.tipo === "fachadas") Wb(vc, function (Bc) {
var Cc = eb && eb.coresFachada && typeof eb.coresFachada === "object" ? eb.coresFachada : null;
return Cc && (Cc.novo || Cc.existente || Cc.muro) ? g().fachadas(ib) : Fa(ib, Bc, eb);
}, "fachadas");
else if (vc.tipo === "fachadas-det") Wb(vc, function (Bc) { return Fa(ib, Bc, eb); }, "fachadas");
else if (vc.tipo === "marmoraria") Wb(vc, function (Bc) { return q().desenhar(ib, Bc, vc.b, jb); }, "layout");
else if (vc.tipo === "marcenaria") Wb(vc, function (Bc) { return r().desenhar(ib, Bc, vc.b, jb); }, "layout");
else if (vc.tipo === "esq-item") Wb(vc, function (Bc) { return s().desenhar(ib, Bc, vc.q, { simboloPlanta: qa, elevacao: ra, paredeDoVao: pa, tipoAbertura: ca, pocheCor: F.pena.paredeHachuraEsq }); }, "layout");
else if (vc.tipo === "paredes-det") Wb(vc, function (Bc) { return t().desenhar(ib, Bc, vc.lista, vc.parte, vc.partes); }, "paredes");
else if (vc.tipo === "molhada") Wb(vc, function (Bc, Cc, Dc) { ib.molhadaAntes = (Dc % 2) === 1; var Ec = {}; yb.forEach(function (Fc) { if (Fc.tipo === "vistas-int" && Fc.pv.amb.id === vc.mo.amb.id && (Fc.numero || Fc.pagina)) v(Fc.pv.vistas).forEach(function (Gc) { Ec[Gc.letra] = Fc.numero || Fc.pagina; }); }); return u().desenharMolhada(ib, Bc, vc.mo, jb, Object.keys(Ec).length ? Ec : null); }
, "int-planta", [[1, 1], [1, 1], [1.05, 1], [1.05, 1], [1.1, 1], [1.1, 1], [0.88, 0.88], [0.88, 0.88], [0.76, 0.76], [0.76, 0.76], [0.64, 0.64], [0.64, 0.64]]);
else if (vc.tipo === "pag-parede") Wb(vc, function (Bc) { return u().desenharVistas(ib, Bc, vc.pv); }, "int-vistas");
else if (vc.tipo === "vistas-int") Wb(vc, function (Bc) { return u().desenharVistas(ib, Bc, vc.pv); }, "int-vistas");
else if (vc.tipo === "esquadrias") Wb(vc, function (Bc) { return Ea(ib, Bc, vc); }, "layout");
else if (vc.tipo === "mapa-portas" || vc.tipo === "mapa-janelas") Wb(vc, function (Bc) { return sa(ib, Bc, vc.ehJanela, vc.lista, vc.parte, vc.partes); }, "mapa");
else if (p() && p().ehMeu(vc.tipo)) Wb(vc, function (Bc) { return p().desenhar(ib, Bc, vc, jb); }, p().tipoNotas(vc.tipo));
else if (vc.tipo === "forro") Wb(vc, function (Bc, Cc) { return jb.desenharDef({ id: Cc.id, tipo: "forro", pav: vc.pav, titulo: vc.titulo, numero: vc.numero, porPavimento: true }); }, "forro");
else if (vc.tipo === "pontos") {
Wb(vc, function (Bc) { return Za(ib, Bc, vc, Nb); }, "pontos");
var xc = Qb[Qb.length - 1], yc = xc && xc.p === vc ? xc.res : null;
if (yc && yc.ptsFim != null) {
((ib._ptsOk = ib._ptsOk || {})[vc.pav] = ib._ptsOk[vc.pav] || {})[vc.parte || 0] = yc.ptsFim;
var zc = (Sb[vc.pav] = Sb[vc.pav] || { total: yc.ptsTotal, partes: vc.partes || 1, pgs: [] });
zc.pgs[vc.parte || 0] = { ini: yc.ptsIni, fim: yc.ptsFim, nums: yc.ptsNums || [], contSemNum: yc.ptsContSemNum || 0 };
if (yc.ptsCorteNoPonto != null) { var Ac = "Página " + vc.numero + ": o ponto " + yc.ptsCorteNoPonto + " tem texto maior que a área da tabela de pontos e continua na folha seguinte (linha marcada \"(cont.)\"). Reduza a descrição da peça."; if (mb.indexOf(Ac) < 0) mb.push(Ac); }
}
}
else if (vc.tipo === "renders") Wb(vc, function (Bc) { return Ga(ib, Bc, jb); }, "renders");
else Wb(vc, function (Bc) { return ab(ib, Bc, vc, wb, db); }, "cond");
});
var Xb = {}; Qb.forEach(function (vc) { Xb[vc.p.id] = vc; });
Object.keys(Sb).forEach(function (vc) {
var wc = Sb[vc], xc = {}, yc = [], zc = [], Ac = Nb.filter(function (Dc) { return Dc.pav === +vc; }).length, Bc;
var Cc = 0;
wc.pgs.forEach(function (Dc) { Cc += Dc ? (Dc.contSemNum || 0) : 0; v(Dc && Dc.nums).forEach(function (Ec) { if (/ \(cont\.\)$/.test(Ec)) return; if (xc[Ec]) yc.push(Ec); xc[Ec] = 1; }); });
if (Cc) mb.push("Tabela de pontos de " + w((vb[+vc] || {}).nome) + ": " + Cc + " linha(s) de continuação SEM o número do ponto. Gere de novo.");
for (Bc = 1; Bc <= Ac; Bc++) if (!xc[String(Bc)]) zc.push(Bc);
if (zc.length || yc.length) mb.push("Tabela de pontos de " + w((vb[+vc] || {}).nome) + ": " + (zc.length ? "ponto(s) " + zc.slice(0, 12).join(", ") + (zc.length > 12 ? "…" : "") + " numerado(s) na planta SEM linha na tabela" : "") + (zc.length && yc.length ? "; " : "") + (yc.length ? "ponto(s) " + yc.slice(0, 12).join(", ") + " repetido(s) na tabela" : "") + ". Gere de novo ou reduza o texto das peças.");
});
var Yb = yb.filter(function (vc) { return vc.tipo === "capa" || vc.tipo === "checklist" || vc.tipo === "cp-inicio" || Xb[vc.id]; });
var Zb = { total: 0, textoTexto: 0, textoLinha: 0, foraJanela: 0, porPagina: [] };
Qb.forEach(function (vc) { Zb.total += vc.conf.total; });
xb.verificacaoTotal = Zb.total;
var _b = null, $b = [];
if (hb && !ub.empresa && Yb.some(function (vc) { return vc.tipo === "capa"; }) && mb.indexOf(ja) < 0) mb.push(ja);
if (hb) {
var ac = va(Yb, Xb), bc = wa(mb, Yb, Xb);
_b = ya(ib, ua(ib, xb), ac, nb.w, bc);
$b = za(_b.linhas, nb.h);
var cc = -1; Yb.forEach(function (vc, wc) { if (vc.tipo === "checklist") cc = wc; });
if (cc >= 0) {
var dc = Yb[cc], ec = [], fc;
for (fc = 0; fc < $b.length; fc++) ec.push({ id: "checklist" + (fc ? "-" + (fc + 1) : ""), tipo: "checklist", titulo: "CHECK-LIST DE ENTREGA (USO INTERNO)" + ($b.length > 1 ? " (" + (fc + 1) + "/" + $b.length + ")" : ""), serie: 999 - ($b.length - 1 - fc), numero: R(999 - ($b.length - 1 - fc)), ck: fc });
Yb.splice.apply(Yb, [cc, 1].concat(ec)); void dc;
}
}
Yb.forEach(function (vc, wc) { vc.pagina = wc + 1; });
var gc = Yb.length;
var hc = Yb.map(function (vc) { return { pagina: vc.pagina, numero: vc.numero, titulo: vc.titulo, tipo: vc.tipo }; });
var ic = [];
var jc = Yb.map(function (vc, wc) {
var xc = d().novo(kb, true), yc = "", zc = "SEM ESCALA", Ac = null;
ga(xc, ob, pb, gb, ub, vc.titulo, vc.pagina, gc, false, vc.numero);
if (vc.tipo === "capa") {
var Bc = d().novo(kb, true); ka(Bc, ob, pb, gb, ub, hc, Bc.E.T); Ac = d().conferir(Bc, [0, 0, ob, pb]);
var Cc = d().conferir(xc, [0, 0, ob, pb]); Zb.total += Cc.total;
yc = '<g data-corpo="1">' + Bc.svg() + "</g>" + '<g data-cabecalho="1">' + xc.svg() + "</g>";
return Ic(vc, yc, Ac, null);
}
if (vc.tipo === "cp-inicio") {
var Dc = d().novo(kb, true), Ec = p().desenharInicio(ib, Dc, hc, ub);
Ac = d().conferir(Dc, qb); Zb.total += Ac.total; zc = Ec.escala;
yc = '<g data-corpo="1">' + Dc.svg() + "</g>" + '<g data-cabecalho="1">' + xc.svg() + "</g>";
var Fc = d().conferir(xc, [0, 0, ob, pb]); Zb.total += Fc.total;
Zb.porPagina.push({ numero: vc.numero, titulo: vc.titulo, textoTexto: Ac.textoTexto, textoLinha: Ac.textoLinha, foraJanela: Ac.foraJanela, cabecalho: Fc.total });
return sc(vc, yc, zc);
}
if (vc.tipo === "checklist") { ic.push({ i: wc, p: vc, Hd: xc }); return null; }
var Gc = Xb[vc.id];
ha(xc, ob, pb, eb);
var Hc = d().conferir(xc, [0, 0, ob, pb]); Zb.total += Hc.total;
Zb.textoTexto += Gc.conf.textoTexto.length; Zb.textoLinha += Gc.conf.textoLinha.length; Zb.foraJanela += Gc.conf.foraJanela.length;
Zb.porPagina.push({ numero: vc.numero, titulo: vc.titulo, textoTexto: Gc.conf.textoTexto, textoLinha: Gc.conf.textoLinha, foraJanela: Gc.conf.foraJanela, cabecalho: Hc.total });
yc = '<g data-corpo="1">' + Gc.D.svg() + "</g><g data-cabecalho=\"1\">" + xc.svg() + "</g>";
return sc(vc, yc, Gc.escala);
function Ic(Jc, Kc, Lc) {
Zb.textoTexto += Lc.textoTexto.length; Zb.textoLinha += Lc.textoLinha.length; Zb.foraJanela += Lc.foraJanela.length; Zb.total += Lc.total;
Zb.porPagina.push({ numero: Jc.numero, titulo: Jc.titulo, textoTexto: Lc.textoTexto, textoLinha: Lc.textoLinha, foraJanela: Lc.foraJanela, cabecalho: 0 });
return sc(Jc, Kc, "SEM ESCALA");
}
});
if (ic.length) {
var kc = Zb.porPagina.map(function (vc) { return vc.numero; }), lc = Zb.porPagina.filter(function (vc) { return v(vc.textoTexto).length + v(vc.textoLinha).length + v(vc.foraJanela).length + (vc.cabecalho || 0) > 0; }).map(function (vc) { return vc.numero; });
var mc = Yb.filter(function (vc) { return vc.tipo === "capa"; }).map(function (vc) { return vc.numero; });
kc = kc.concat(mc.filter(function (vc) { return kc.indexOf(vc) < 0; }));
var nc = va(Yb, Xb), oc = wa(mb, Yb, Xb);
var pc = function () {
_b = ya(ib, ua(ib, xb), nc, nb.w, oc);
var vc = za(_b.linhas, nb.h);
if (vc.length !== $b.length) mb.push("Check-list: o número de folhas mudou depois da conferência (" + $b.length + " → " + vc.length + "); revise a série.");
return ic.map(function (wc) {
var xc = d().novo(kb, true), yc = Aa(ib, xc, vc[wc.p.ck || 0] || [], wc.p.ck || 0, $b.length, _b), zc = d().conferir(xc, qb), Ac = d().conferir(wc.Hd, [0, 0, ob, pb]);
return { dq: wc, Dk: xc, rk: yc, conf: zc, cab: Ac };
});
};
xb.paginasTotal = Yb.length; xb.verificacaoTotal = Zb.total; xb.paginasOcorrencia = lc;
xb.paginasConferidas = kc.concat(ic.map(function (vc) { return vc.p.numero; }));
var qc = pc(), rc = 0;
qc.forEach(function (vc) { rc += vc.conf.total + vc.cab.total; });
if (rc) {
xb.verificacaoTotal = Zb.total + rc;
xb.paginasOcorrencia = lc.concat(qc.filter(function (vc) { return vc.conf.total + vc.cab.total > 0; }).map(function (vc) { return vc.dq.p.numero; }));
qc = pc();
}
qc.forEach(function (vc) {
var wc = vc.dq.p;
Zb.total += vc.conf.total + vc.cab.total;
Zb.porPagina.push({ numero: wc.numero, titulo: wc.titulo, textoTexto: vc.conf.textoTexto, textoLinha: vc.conf.textoLinha, foraJanela: vc.conf.foraJanela, cabecalho: vc.cab.total, checklist: { feitos: _b.feitos, total: _b.total, itens: _b.itens } });
jc[vc.dq.i] = sc(wc, '<g data-corpo="1">' + vc.Dk.svg() + "</g>" + '<g data-cabecalho="1">' + vc.dq.Hd.svg() + "</g>", vc.rk.escala);
});
}
function sc(vc, wc, xc) {
var yc = vc.numero + " - " + vc.titulo + " - " + ub.rev, zc = ia(ob, pb, rb, yc, gb, wc, w(eb.qrUrl));
if (/NaN|undefined/.test(zc.replace(/(?:xlink:)?href="data:[^"]*"/g, ""))) mb.push("Página " + vc.numero + ": há valor inválido (NaN/undefined) no desenho.");
return { numero: vc.numero, pagina: vc.pagina, titulo: vc.titulo, tipo: vc.tipo, id: vc.id, formato: "A3", escala: xc, svg: zc };
}
var tc = O({ proprietario: ub.proprietario, revisao: ub.rev });
var uc = []; Qb.forEach(function (vc) { if (Xb[vc.p.id] === vc && vc.res && vc.res.pendencias) vc.res.pendencias.forEach(function (wc) { var xc = {}; Object.keys(wc).forEach(function (yc) { xc[yc] = wc[yc]; }); xc.pagina = vc.p.numero; uc.push(xc); }); });
return { ok: true, pendenciasDetalhes: uc, paginas: jc, indice: hc, verificacao: Zb, rev: ub.rev, paleta: gb, completa: hb, nomeArquivo: tc, quadroAreas: ib._quadro || null, pontosRel: Sb, total: gc, formato: "A3", escalaPlanta: ib.plano.escala, indices: ib.idx, checklist: hb ? ua(ib, xb) : null, ctx: ub };
}
function Ea(db, eb, fb) {
var gb = f(), hb = db.A, ib = gb.planta(db, { modo: "layout", pav: fb.pav, titulo: fb.titulo, cotas: true, cotasInt: false, completo: false, esquadrias: true }), jb = eb.E.T;
var kb = Math.min(ib.y + 12, hb.y + hb.h - 6);
eb.texto(hb.x + 4, kb, "Aferir as dimensões das aberturas no local antes de produzir.", jb.nota * 1.05, { cor: E, peso: 0.2 });
return ib;
}
function Fa(db, eb, fb) {
var gb = fb.coresFachada && typeof fb.coresFachada === "object" ? fb.coresFachada : null, hb = db.op.coresFachada;
var ib = db.A, jb = 52, kb = eb.E.T, lb = h(), mb = [], nb = !!(gb && (gb.novo || gb.existente || gb.muro));
db.op.coresFachada = gb;
db.A = { x: ib.x, y: ib.y, w: ib.w, h: ib.h - jb - 4 };
var ob;
try { ob = g().fachadas(db); } finally { db.A = ib; db.op.coresFachada = hb; }
var pb = v(db.dados.paredes).filter(function (wb) { return wb.status !== "demolido"; }), qb = v(db.dados.vaos).filter(function (wb) { return wb.status !== "demolido"; });
var rb = [["muro", "C1 - MURO"], ["novo", "C2 - PAREDE NOVA"], ["existente", "C3 - PAREDE EXISTENTE"]];
rb.forEach(function (wb) {
var xb = pb.filter(function (Fb) { return (Fb.muro ? "muro" : (Fb.status === "novo" ? "novo" : "existente")) === wb[0]; });
if (!xb.length) return;
var yb = 0, zb = 0, Ab = {}; xb.forEach(function (Fb) { yb += x(Fb.comprimento, 0); zb += x(Fb.comprimento, 0) * x(Fb.altura, 0); Ab[Fb.id] = 1; });
var Bb = 0; qb.forEach(function (Fb) { if (Ab[Fb.parede]) Bb += x(Fb.largura, 0) * x(Fb.altura, 0); });
var Cb = gb && gb[wb[0]], Db = Cb && Cb.nome ? Cb.nome : "", Eb = Cb && Cb.cor ? Cb.cor : "";
mb.push([wb[1], Db ? Db.toUpperCase() : { t: "informe", cor: E }, Eb ? Eb.toUpperCase() : { t: "informe", cor: E }, C(yb, 2), C(zb, 2), C(Bb, 2), C(Math.max(0, zb - Bb), 2)]);
});
if (!mb.length) mb = [[{ t: "sem parede no modelo", cor: E }, "", "", "", "", "", ""]];
var sb = ib.x + 4, tb = ib.y + ib.h - jb;
var ub = lb.tabela(eb, sb, tb, Math.min(ib.w - 8, 300), "ACABAMENTOS E QUANTIDADES DA FACHADA", [{ t: "CLASSE", f: 2.2, al: "E" }, { t: "TINTA / REVESTIMENTO", f: 3, al: "E" }, { t: "COR", f: 1.4 }, { t: ["COMPR.", "(m)"], f: 1.2, al: "D" }, { t: ["ÁREA", "BRUTA m²"], f: 1.3, al: "D" }, { t: ["VÃOS", "m²"], f: 1.1, al: "D" }, { t: ["ÁREA", "LÍQ. m²"], f: 1.3, al: "D" }], mb);
tb += ub.h + 3;
var vb = ["Área bruta = comprimento x altura de cada parede da classe (uma face); vãos = largura x altura das esquadrias hospedadas nessas paredes. Conferir na obra: parede interna entra na soma da sua classe."];
if (!nb) vb.unshift("Tintas e revestimentos: informe no cadastro da obra (nada é assumido) - sem eles a fachada sai sem linha de chamada.");
vb.forEach(function (wb) { e().quebrar(wb, kb.nota, ib.w - 10).forEach(function (xb) { if (tb < ib.y + ib.h - 1) { eb.texto(sb, tb + kb.nota * 0.8, xb, kb.nota, { cor: /informe/.test(wb) ? E : null }); tb += kb.nota * 1.45; } }); });
return ob;
}
function Ga(db, eb, fb) {
var gb = db.A, hb = d(), ib = fb.caixaModelo(db.dados), jb = gb.w / 2 - 4, kb = gb.h / 2 - 4;
fb.VISTAS_ISO.forEach(function (lb, mb) {
var nb = fb.argsIso(ib, lb.az), ob = fb.fotoDe(lb.id, nb);
if (!ob) { db.avisos.push("Página RENDERS: a foto da " + lb.nome.toLowerCase() + " não saiu (o 3D do BIM não respondeu)."); return; }
var pb = gb.x + 2 + (mb % 2) * (gb.w / 2), qb = gb.y + 2 + Math.floor(mb / 2) * (gb.h / 2), rb = hb.titulo(eb, pb, qb, lb.nome, "SEM ESCALA", mb + 1), sb = qb + rb + 2, tb = kb - rb - 4;
var ub = Math.min(jb, tb * ob.w / ob.h), vb = ub * ob.h / ob.w;
eb.add('<image data-im="' + ob.key + '" x="' + B(pb) + '" y="' + B(sb) + '" width="' + B(ub) + '" height="' + B(vb) + '" preserveAspectRatio="none" href="' + ob.href + '"/>');
eb.ret(pb, sb, ub, vb, "ARQ-FINA");
});
return { escala: "SEM ESCALA" };
}
var Ha = 0.2;
function Ia(db, eb, fb) {
var gb = i(), hb = v(db.pts), ib = Infinity, jb;
for (jb = 0; jb < hb.length; jb++) ib = Math.min(ib, gb.distPontoSeg([eb, fb], hb[jb], hb[(jb + 1) % hb.length]));
return ib;
}
function Ja(db, eb) {
return v(eb).map(function (fb, gb) {
var hb = x(fb.cota, 0), ib = 0, jb = 0, kb = null;
v(db.ambientes).forEach(function (mb) { if (mb.pav === gb && x(mb.pe, 0) > ib) ib = x(mb.pe, 0); });
v(eb).forEach(function (mb) { var nb = x(mb.cota, 0); if (nb > hb + 0.01 && (kb === null || nb < kb)) kb = nb; });
v(db.lajes).forEach(function (mb) { var nb = x(mb.topo, NaN); if (isFinite(nb) && Math.abs(nb - (hb + ib)) <= 0.6 && x(mb.espessura, 0) > jb) jb = x(mb.espessura, 0); });
var lb = ib || null;
if (!ib && kb !== null) ib = Math.max(0, kb - hb - (jb || Ha));
return { cota: hb, pd: lb, topo: ib ? hb + ib + (jb || Ha) : Infinity };
});
}
function Ka(db, eb, fb, gb) {
var hb = i(), ib = null;
v(db.paredes).forEach(function (jb) {
var kb = v(jb.pts); if (kb.length < 3 || jb.status === "demolido") return;
if (jb.pav != null && gb != null && jb.pav !== gb) return;
var lb = hb.pontoEmPol([eb, fb], kb) ? 0 : Ia({ pts: kb }, eb, fb);
if (!ib || lb < ib.d) ib = { d: lb, e: x(jb.espessura, 0) };
});
return ib && ib.d <= 0.5 ? ib.e : 0;
}
function La(db, eb, fb, gb, hb) {
var ib = i(), jb = [], kb = [];
var lb = v(db.ambientes).filter(function (mb) {
if (v(mb.pts).length < 3) return false;
if (gb != null && mb.pav !== gb) return false;
if (hb && isFinite(hb.y)) { var nb = hb.fx[mb.pav]; if (!nb || Na(nb, hb.y) > 0.5) return false; }
return true;
});
lb.forEach(function (mb) { if (ib.pontoEmPol([eb, fb], mb.pts)) jb.push(mb); });
if (jb.length) return { lista: jb, empate: false };
lb.forEach(function (mb) { var nb = Ia(mb, eb, fb), ob = 0.05 + Ka(db, eb, fb, mb.pav); if (nb <= ob) kb.push({ a: mb, d: nb }); });
kb.sort(function (mb, nb) { return mb.d - nb.d; });
if (!kb.length) return { lista: [], empate: false };
if (kb.length > 1 && kb[1].d - kb[0].d < 0.02) return { lista: kb.map(function (mb) { return mb.a; }), empate: true };
return { lista: [kb[0].a], empate: false };
}
function Ma(db, eb, fb, gb) {
var hb = v(db.ambientesSemContorno), ib = i(), jb = eb.ponto && isFinite(eb.ponto[0]) ? eb.ponto : [eb.cx, eb.cz], kb = Math.sqrt(Math.pow(fb - jb[0], 2) + Math.pow(gb - jb[1], 2)), lb;
for (lb = 0; lb < hb.length; lb++) {
var mb = hb[lb]; if (mb.pav !== eb.pav || !ib.pontoEmPol([mb.x, mb.z], eb.pts)) continue;
if (Math.sqrt(Math.pow(fb - mb.x, 2) + Math.pow(gb - mb.z, 2)) < kb) return mb;
}
return null;
}
function Na(db, eb) { return eb < db.cota ? db.cota - eb : (eb > db.topo ? eb - db.topo : 0); }
function Oa(db, eb, fb, gb, hb, ib, jb) {
var kb, lb = -1, mb = Infinity, nb, ob;
function pb(wb, xb, yb, zb, Ab) {
var Bb = !!xb && !yb && !zb;
return { pav: wb, amb: xb || null, ambiguo: zb ? { de: xb, com: zb } : null, confirmado: Bb, motivo: Bb ? "" : (Ab || (yb ? "ponto entre dois ambientes" : (zb ? zb.nome : "fora de qualquer ambiente"))), cota: eb[wb] ? eb[wb].cota : 0 };
}
function qb(wb, xb) {
if (!wb.lista.length) return pb(xb, null, false, null, "fora de qualquer ambiente");
if (wb.empate || wb.lista.length > 1) return pb(xb, wb.lista[0], true, null, "ponto entre dois ambientes");
return pb(xb, wb.lista[0], false, Ma(db, wb.lista[0], fb, gb), "");
}
if (ib != null) return qb(La(db, fb, gb, ib, null), ib);
if (isFinite(hb) && eb.length) {
var rb = [];
for (kb = 0; kb < eb.length; kb++) { if (Na(eb[kb], hb) <= 1e-6) { rb.push(kb); lb = kb; } }
if (lb < 0) for (kb = 0; kb < eb.length; kb++) { var sb = Na(eb[kb], hb); if (sb < mb) { mb = sb; lb = kb; } }
if (!rb.length) rb.push(lb);
var tb = [];
rb.forEach(function (wb) { var xb = La(db, fb, gb, wb, null); if (xb.lista.length) tb.push({ fi: wb, rf: xb }); });
if (tb.length === 1) return qb(tb[0].rf, tb[0].fi);
if (tb.length > 1) return pb(lb, null, false, null, "posição em mais de um pavimento (faixas de cota sobrepostas)");
nb = { lista: [] };
if (!jb) return pb(lb, null, false, null, "sem ambiente neste pavimento");
nb = La(db, fb, gb, null, { fx: eb, y: hb });
if (nb.lista.length) { var ub = {}; nb.lista.forEach(function (wb) { ub[wb.pav] = 1; }); if (Object.keys(ub).length === 1) return qb(nb, nb.lista[0].pav); }
return pb(lb, null, false, null, "fora de qualquer ambiente");
}
ob = La(db, fb, gb, null, null);
var vb = {}; ob.lista.forEach(function (wb) { vb[wb.pav] = 1; });
if (!ob.lista.length || Object.keys(vb).length !== 1) return null;
return qb(ob, ob.lista[0].pav);
}
var Pa = 4, Qa = 30;
var Ra = /bacia|lavatorio|chuveiro|tanque|pia|torneira|ducha|vaso[ _-]?sanit|mictorio|bide/i;
var Sa = { agua_fria: "ÁGUA FRIA", agua_quente: "ÁGUA QUENTE", esgoto: "ESGOTO" };
function Ta(db, eb, fb, gb, hb) {
var ib = (db && db.estado) || {}, jb = [], kb = Ja(eb, fb), lb = {};
function mb(Ib, Jb) {
if (Jb == null || !(Ib.altura != null && isFinite(Ib.altura)) || Ib.altura <= Jb + 0.02) return;
lb[Ib.pav] = lb[Ib.pav] || { n: 0, pd: Jb }; lb[Ib.pav].n++; Ib.altModelo = Ib.altura; Ib.altura = Jb;
}
function nb(Ib, Jb, Kb, Lb) {
var Mb = Oa(eb, kb, Ib.x, Ib.z, Jb, Kb, Lb);
if (Mb) { if (Kb == null) Ib.pav = Mb.pav; Ib.ambiente = Mb.confirmado ? w(Mb.amb.nome) : ""; if (!Mb.confirmado) Ib.ambInforme = Mb.motivo; Ib.pdAmb = Mb.confirmado && x(Mb.amb.pe, 0) ? x(Mb.amb.pe, 0) : null; Ib.semPd = !!(Mb.confirmado && !Ib.pdAmb); }
else { Ib.ambiente = ""; Ib.ambInforme = "posição sem ambiente e sem pavimento definidos"; Ib.pdAmb = null; }
return Mb;
}
v(eb.eletricos).forEach(function (Ib) {
if (Ib.status === "demolido") return;
var Jb = { id: Ib.id, x: Ib.x, z: Ib.z, pav: Ib.pav != null ? Ib.pav : 0, sistema: "Elétrica", rotulo: Ib.tipo === "interruptor" ? "Interruptor" : (Ib.tipo === "tomada" ? "Tomada" : "Dispositivo"), altura: Ib.alt, origem: "familia", detalhe: w(Ib.sub), daPeca: Ib.origem === "instalacao" };
nb(Jb, NaN, Ib.pav != null ? Ib.pav : null); jb.push(Jb);
});
v(eb.luminarias).forEach(function (Ib) {
if (Ib.status === "demolido") return;
var Jb = { id: Ib.id, x: Ib.x, z: Ib.z, pav: Ib.pav != null ? Ib.pav : 0, sistema: "Elétrica", rotulo: "Ponto de luz", altura: Ib.alt != null ? Ib.alt : null, origem: "familia", detalhe: "", comando: w(Ib.comando), teto: true };
nb(Jb, NaN, Ib.pav != null ? Ib.pav : null); mb(Jb, Jb.pdAmb); jb.push(Jb);
});
var ob = [], pb = o(), qb = hb && hb.estadoDepois && typeof hb.avaliarFam === "function" ? hb : { estadoDepois: ib, avaliarFam: db && db.avaliarFam }, rb = v(eb.moveis).filter(function (Ib) { return Ib.status !== "demolido" && Ra.test(w(Ib.famId) + " " + w(Ib.nome)); }), sb = {};
try { ob = pb && pb.conectoresLouca ? pb.conectoresLouca(qb) : []; } catch (Ib) { ob = []; }
v(ob).forEach(function (Ib) { if (Ib && Ib.famInst != null && Sa[Ib.sistema] && Ib.papel !== "respiro" && isFinite(Ib.x) && isFinite(Ib.z)) (sb[String(Ib.famInst)] = sb[String(Ib.famInst)] || []).push(Ib); });
rb.forEach(function (Ib) {
var Jb = sb[String(Ib.id)] || [], Kb = { x: Ib.x, z: Ib.z, pav: Ib.pav != null ? Ib.pav : 0 }, Lb = nb(Kb, NaN, Ib.pav != null ? Ib.pav : null), Mb = Kb.pav, Nb = kb[Mb] ? kb[Mb].cota : 0, Ob = {};
if (!Jb.length) { jb.push({ id: Ib.id, x: Ib.x, z: Ib.z, pav: Mb, sistema: "Hidráulica", rotulo: w(Ib.nome || Ib.famId), altura: null, origem: "familia", detalhe: "", ambiente: Kb.ambiente, ambInforme: Kb.ambInforme }); return; }
Jb.forEach(function (Pb) {
if (Pb.id != null && Ob[String(Pb.id)]) return; if (Pb.id != null) Ob[String(Pb.id)] = 1;
var Qb = isFinite(Number(Pb.y)) ? Number(Pb.y) - Nb : null;
jb.push({ id: w(Pb.id || Ib.id), x: Pb.x, z: Pb.z, pav: Mb, sistema: "Hidráulica", rotulo: w(Ib.nome || Ib.famId), peca: "conector", altura: Qb, origem: "familia", detalhe: Sa[Pb.sistema] + (x(Pb.dn, 0) > 0 ? " \u00b7 DN " + w(Pb.dn) : ""), ambiente: Kb.ambiente, ambInforme: Kb.ambInforme });
});
void Lb;
});
v(ib.instalacoes && ib.instalacoes.pecas).forEach(function (Ib) {
if (!Ib || Ib.fase === "demolido") return;
var Jb = o() && o().pavDaPeca ? o().pavDaPeca(fb, Ib) : null, Kb = Ib.sistema === "eletrica";
if (Ib.peca === "caixa_octogonal" && o() && o().pavDaPeca && typeof Ib.pav !== "number" && (Ib.nivelId == null || Ib.nivelId === "") && !(Ib.alturaPiso != null && Ib.alturaPiso !== "" && isFinite(Number(Ib.alturaPiso))) && Ib.y != null && Ib.y !== "" && isFinite(Number(Ib.y))) {
var Lb = {}, Mb; for (Mb in Ib) if (Object.prototype.hasOwnProperty.call(Ib, Mb)) Lb[Mb] = Ib[Mb];
Lb.y = Number(Ib.y) - 0.15; Lb.alturaPiso = null;
var Nb = o().pavDaPeca(fb, Lb);
if (Nb) Jb = { pav: Nb.pav, alt: Number(Ib.y) - x(((fb || [])[Nb.pav] || {}).cota, 0) };
}
if (!Jb) { if (gb) gb.push("Ponto " + w(Ib.id) + " (" + w(Ib.peca).replace(/_/g, " ") + "): sem cota e sem pavimento no modelo; não entra nas folhas de pontos nem no mapa. Atribua o pavimento."); return; }
var Ob = null, Pb = Jb.pav, Qb = Jb.alt, Rb = "", Sb = kb[Pb] ? kb[Pb].pd : null, Tb = Ib.y != null && Ib.y !== "" && isFinite(Number(Ib.y)) ? Number(Ib.y) : NaN, Ub = Ib.alturaPiso != null && Ib.alturaPiso !== "" && isFinite(Number(Ib.alturaPiso)) ? Number(Ib.alturaPiso) : null;
var Vb = typeof Ib.pav === "number" || (Ib.nivelId != null && Ib.nivelId !== ""), Wb = Number(Ib.x), Xb = Number(Ib.z);
if (isFinite(Wb) && isFinite(Xb)) {
var Yb = Oa(eb, kb, Wb, Xb, isFinite(Tb) ? (Ub != null ? Tb - Ub : Tb) : NaN, Vb ? Jb.pav : null, Ib.peca === "caixa_octogonal"); Ob = Yb;
Sb = null;
if (Yb && Yb.amb) {
if (Yb.confirmado) { Rb = w(Yb.amb.nome); Sb = x(Yb.amb.pe, 0) || null; }
if (!Vb) { Pb = Yb.pav; Qb = Ub != null ? Ub : (isFinite(Tb) ? Tb - Yb.cota : Jb.alt); }
}
}
var Zb = { caixa_4x2: "Caixa 4x2", caixa_4x4: "Caixa 4x4", caixa_octogonal: "Caixa octogonal (luz)", ralo_sifonado: "Ralo sifonado", ralo_seco: "Ralo seco", caixa_sifonada: "Caixa sifonada", espera_maquina: "Espera da máquina de lavar roupa", terminal_ventilacao: "Terminal de ventilação", valvula_bloqueio: "Registro / válvula", caixa_inspecao: "Caixa de inspeção" };
var _b = { id: Ib.id, x: Ib.x, z: Ib.z, pav: Pb, sistema: Kb ? "Elétrica" : "Hidráulica", rotulo: Zb[Ib.peca] || w(Ib.peca).replace(/_/g, " "), peca: w(Ib.peca), altura: Qb != null && isFinite(Qb) ? Qb : null, origem: "instalacao", detalhe: !Kb && /\d/.test(w(Ib.dn)) ? "DN " + w(Ib.dn) : "", ambiente: Rb, teto: Ib.peca === "caixa_octogonal" };
if (Ob && Ob.confirmado && !Sb) _b.semPd = true;
if (Ob && !Ob.confirmado) _b.ambInforme = Ob.motivo;
else if (!Ob) _b.ambInforme = "posição sem ambiente";
if (_b.teto && Rb) mb(_b, Sb);
jb.push(_b);
});
var tb = {};
jb.forEach(function (Ib) { if (Ib.origem === "instalacao" && Ib.sistema === "Elétrica") tb[String(Ib.id)] = 1; });
var ub = jb.filter(function (Ib) { return Ib.origem === "familia" && Ib.sistema === "Elétrica" && Ib.teto; }), vb = {}, wb = {};
function xb(Ib) { var Jb = Ib.altModelo != null ? Ib.altModelo : Ib.altura; return Jb != null && isFinite(Jb) ? Jb : null; }
function yb(Ib) { return String(Ib.id) + "|" + Ib.x + "|" + Ib.z; }
var zb = jb.filter(function (Ib) { return Ib.origem === "instalacao" && Ib.sistema === "Elétrica" && Ib.peca === "caixa_octogonal"; });
zb.forEach(function (Ib) {
ub.forEach(function (Jb) { if (!vb[String(Jb.id)] && Jb.pav === Ib.pav && String(Ib.id) === "elecl-" + String(Jb.id) && Math.sqrt(Math.pow(Jb.x - Ib.x, 2) + Math.pow(Jb.z - Ib.z, 2)) <= 0.06) { vb[String(Jb.id)] = 1; wb[yb(Ib)] = 1; } });
});
function Ab(Ib) {
return ub.filter(function (Jb) {
if (vb[String(Jb.id)] || Jb.pav !== Ib.pav || Math.sqrt(Math.pow(Jb.x - Ib.x, 2) + Math.pow(Jb.z - Ib.z, 2)) > 0.06) return false;
var Kb = xb(Jb), Lb = xb(Ib); return Kb != null && Lb != null && Math.abs(Kb - Lb) <= 0.15;
});
}
var Bb = zb.filter(function (Ib) { return !wb[yb(Ib)]; }), Cb = [];
Bb.forEach(function (Ib) {
var Jb = Ab(Ib);
if (Jb.length !== 1) return;
var Kb = Bb.filter(function (Lb) { return Ab(Lb).some(function (Mb) { return Mb === Jb[0]; }); });
if (Kb.length === 1) Cb.push([Ib, Jb[0]]);
});
Cb.forEach(function (Ib) { vb[String(Ib[1].id)] = 1; wb[yb(Ib[0])] = 1; });
zb.forEach(function (Ib) {
if (wb[yb(Ib)] || !/^elecl-/.test(String(Ib.id))) return;
var Jb = ub.filter(function (Kb) { return String(Ib.id) === "elecl-" + String(Kb.id) && Kb.pav === Ib.pav; })[0];
if (Jb && gb) gb.push("Caixa octogonal " + w(Ib.id) + " vinculada à luminária " + w(Jb.id) + " está a " + Math.round(Math.sqrt(Math.pow(Jb.x - Ib.x, 2) + Math.pow(Jb.z - Ib.z, 2)) * 100) + " cm dela: não foi fundida (duas linhas na tabela). Confira a posição.");
});
jb = jb.filter(function (Ib) { return !(Ib.origem === "instalacao" && wb[yb(Ib)]); });
Object.keys(lb).forEach(function (Ib) {
var Jb = lb[Ib]; if (gb) gb.push("Pontos de teto de " + w((fb[+Ib] || {}).nome) + ": " + Jb.n + " ponto(s) com a cota do modelo acima do pé-direito (" + C(Jb.pd, 2) + " m); a tabela mostra o pé-direito. Confira a cota da laje ou da luminária no modelo.");
});
var Db = 0, Eb = 0, Fb = 0;
jb.forEach(function (Ib) {
if (Ib.altura == null || !isFinite(Ib.altura)) return;
if (Ib.altura < -0.005) Eb++;
else if (!Ib.ambiente && Ib.altModelo == null && kb[Ib.pav] && kb[Ib.pav].pd != null && Ib.altura > kb[Ib.pav].pd + 0.02) Db++;
if (Ib.teto && Ib.semPd) Fb++;
});
if (gb && Fb) gb.push(Fb + " ponto(s) de teto em ambiente SEM pé-direito informado: a tabela mostra a altura do modelo, sem limitar. Informe o pé-direito do ambiente.");
if (gb && Db) gb.push(Db + " ponto(s) sem ambiente confirmado com altura do modelo acima do pé-direito do pavimento; a tabela mostra a altura do modelo sem limitar. Confira a cota do ponto ou delimite o ambiente.");
if (gb && Eb) gb.push(Eb + " ponto(s) com altura NEGATIVA (abaixo do piso do pavimento) no modelo; a tabela mostra o valor com sinal. Confira a cota do ponto.");
var Gb = {}, Hb = 0; jb.forEach(function (Ib) { if (Ib.ambInforme && !Ib.ambiente) { Hb++; Gb[Ib.ambInforme] = 1; } });
if (Hb && gb) gb.push(Hb + " ponto(s) da tabela de pontos ficaram com o AMBIENTE \"informe\" (motivo: " + Object.keys(Gb).join("; ") + "): a posição do ponto não permite dizer em qual ambiente ele está (entre dois ambientes, fora de qualquer contorno ou com ambiente sem contorno por perto). Delimite o ambiente (ou separe as paredes) e gere de novo.");
return jb.filter(function (Ib) { return !(Ib.daPeca && tb[String(Ib.id)]); });
}
var Ua = 4.65, Va = 142, Wa = 30;
function Xa(db, eb) { return Math.max(4, Math.floor((db.h - (eb ? 6 : 2) - Wa) / Ua)); }
function Ya(db, eb, fb, gb, hb, ib) {
var jb = d().largTexto, kb = eb.map(function (tb, ub) { return jb(tb, ib) + 2.6; }), lb = 0, mb, nb = [0, 1, 4];
db.forEach(function (tb) { for (mb = 0; mb < tb.length; mb++) { var ub = tb[mb], vb = ub && typeof ub === "object" ? w(ub.t) : w(ub); if (vb) kb[mb] = Math.max(kb[mb], jb(vb, hb) + 2.6); } });
kb.forEach(function (tb) { lb += tb; });
if (lb >= gb) {
var ob = 0, pb = Math.max.apply(null, kb), qb = pb, rb;
for (rb = 0; rb < 40; rb++) { qb = (ob + pb) / 2; var sb = 0; kb.forEach(function (tb) { sb += Math.min(tb, qb); }); if (sb > gb) pb = qb; else ob = qb; }
return kb.map(function (tb) { return Math.min(tb, ob); });
}
return kb.map(function (tb) { return tb + (gb - lb) * tb / lb; });
}
function Za(db, eb, fb, gb) {
var hb = db.A, ib = eb.E.T, jb = i(), kb = fb.parte || 0, lb = null, mb = null, nb = null, ob = p(), pb = kb === (fb.partes || 1) - 1;
var qb = gb.filter(function ($b) { return $b.pav === fb.pav; }), rb = [], sb = 0, tb = null;
if (!kb) {
var ub = d().K, vb = ub.margemCotas;
ub.margemCotas = 14;
try { var wb = ob.plantaBase(db, eb, fb, { modo: "layout", esquadrias: true, cotas: false, semEtiquetasVaos: true, wQ: Va + 4 }); lb = wb.res; nb = wb.prep; mb = lb.M; }
finally { ub.margemCotas = vb; }
}
try {
try { tb = o() && o().mapaComandosDoPav ? o().mapaComandosDoPav(db, fb.pav) : null; } catch ($b) { tb = null; }
function obsDe($b) {
if ($b.comando) {
var ac = tb ? tb.rotulo($b.comando) : "", bc = tb && tb.legenda ? tb.legenda[ac] : "";
if (ac && !/^cmd-/i.test(ac)) return bc ? ac + " · " + bc : ac;
return "";
}
return w($b.detalhe).replace(/^cmd-[^\s]*/i, "");
}
qb.forEach(function ($b) {
sb++; var ac = $b.sistema === "Elétrica" ? "#c00000" : "#1a5fb4";
if (mb) {
var bc = mb.Pp([$b.x, $b.z]);
eb.add('<circle cx="' + B(bc[0]) + '" cy="' + B(bc[1]) + '" r="1.3" fill="' + ac + '" stroke="none"/>');
var cc = d().largTexto(String(sb), ib.nota) + 0.6, dc = ib.nota * 1.2, ec = null, fc, gc;
var hc = [[2.2, -1.2, 0], [-2.2 - cc, -1.2, 0], [2.2, 3.6, 0], [-2.2 - cc, 3.6, 0], [-0.5, -4, 0], [-0.5, 5.5, 0]], ic, jc;
for (ic = 6; ic <= 12; ic += 3) for (jc = 0; jc < 8; jc++) hc.push([Math.cos(jc * Math.PI / 4) * ic - cc / 2, Math.sin(jc * Math.PI / 4) * ic + dc * 0.3, 1]);
for (fc = 0; fc < hc.length && !ec; fc++) { var kc = [bc[0] + hc[fc][0], bc[1] + hc[fc][1] - dc * 0.8, bc[0] + hc[fc][0] + cc, bc[1] + hc[fc][1] + dc * 0.3]; if (eb.livre(kc, 0.25)) { ec = hc[fc]; gc = kc; } }
if (ec) {
eb.texto(bc[0] + ec[0], bc[1] + ec[1], String(sb), ib.nota, { cor: ac, peso: 0.2 });
if (ec[2]) eb.linha(bc[0], bc[1], Math.max(gc[0], Math.min(gc[2], bc[0])), Math.max(gc[1], Math.min(gc[3], bc[1])), "ARQ-FINA");
} else db.avisos.push("Página " + fb.numero + ": sem lugar livre para a chamada do ponto " + sb + " (ver a tabela).");
}
rb.push([String(sb), $b.sistema.toUpperCase(), w($b.rotulo).toUpperCase(), (!$b.ambiente ? { t: "informe", cor: E } : w($b.ambiente).toUpperCase()), $b.altura != null && isFinite($b.altura) ? C($b.altura, 2) : { t: "informe", cor: E }, obsDe($b)]);
});
var xb = Va + 2, yb = ["Nº", "SISTEMA", "PONTO", "AMBIENTE", "ALTURA", "OBS"], zb = Ya(rb, yb, [0.45, 1.1, 4.4, 1.5, 0.85, 1.9], xb, ib.tabela, ib.tabelaCab * 0.85), Ab = [], Bb = [];
(function () {
var $b = d().largTexto, ac = [];
rb.forEach(function (bc) {
var cc = {}, dc = 1;
[2, 3, 5].forEach(function (fc) { var gc = bc[fc], hc = gc && typeof gc === "object" ? w(gc.t) : w(gc); if (hc && $b(hc, ib.tabela) > (zb[fc] - 2.6) * 1.2) { var ic = e().quebrar(hc, ib.tabela, zb[fc] - 2.6); if (ic.length > 1) { cc[fc] = ic; dc = Math.max(dc, ic.length); } } });
Ab.push(ac.length);
if (dc === 1) { ac.push(bc); Bb.push({ k: String(bc[0]), cont: false }); return; }
for (var ec = 0; ec < dc; ec++) Bb.push({ k: String(bc[0]), cont: ec > 0 });
for (var ec = 0; ec < dc; ec++) ac.push(bc.map(function (fc, gc) { if (!cc[gc]) return ec === 0 ? fc : ""; return cc[gc][ec] || ""; }));
});
rb = ac;
})();
var Cb = (db._ptsOk = db._ptsOk || {}), Db = (Cb[fb.pav] = Cb[fb.pav] || {});
var Eb = kb ? (Db[kb - 1] != null ? Db[kb - 1] : Xa(hb, 0) + (kb - 1) * Xa(hb, 1)) : 0;
var Fb = nb ? nb.xQ : hb.x + 4, Gb = nb ? nb.wQ : hb.w - 8, Hb = nb ? nb.yQ : hb.y + 6, Ib = Va + 2;
var Jb = gb.filter(function ($b) { return $b.pav === fb.pav && $b.peca === "valvula_bloqueio" && $b.altura != null && isFinite($b.altura); }).map(function ($b) {
return "Registro lido do modelo" + ($b.ambiente ? " (" + w($b.ambiente) + ")" : "") + ": h=" + Math.round($b.altura * 100) + " cm do piso.";
});
if (Jb.length > 4) Jb = Jb.slice(0, 4).concat(["Mais " + (Jb.length - 4) + " registro(s) lido(s) do modelo (ver a tabela)."]);
var Kb = Ba.notaRegistro.concat(Jb), Lb = !nb && (hb.x + hb.w - 4) - (Fb + Ib + 8) >= 120, Mb = nb ? Ib : (Lb ? (hb.x + hb.w - 4) - (Fb + Ib + 8) : hb.w - 12), Nb = 0;
if (pb) Kb.forEach(function ($b) { Nb += e().quebrar($b, ib.nota, Mb).length; });
var Ob = pb && !Lb ? Math.ceil((Nb * ib.nota * 1.45 + 6) / Ua) : 0;
var Pb = null, Qb = Math.max(1, Math.floor((hb.y + hb.h - Hb - Wa) / Ua) - Ob), Rb = pb ? rb.length : Math.min(rb.length, Eb + Qb);
if (!pb && Rb < rb.length && Rb > Eb) {
var Sb = Rb; while (Sb > Eb && Ab.indexOf(Sb) < 0) Sb--;
if (Sb > Eb) Rb = Sb;
else Pb = Bb[Math.min(Rb, rb.length) - 1] ? Bb[Math.min(Rb, rb.length) - 1].k : null;
}
var Tb = rb.slice(Eb, Math.min(Rb, Eb + Qb)), Ub = 0;
if (Tb.length && Bb[Eb] && Bb[Eb].cont) { Tb[0] = Tb[0].slice(); Tb[0][0] = Bb[Eb].k + " (cont.)"; if (!Tb[0][0] || Tb[0][0] === " (cont.)") Ub++; }
var Vb = h().tabela(eb, Fb, Hb, Ib, "PONTOS DO MODELO (chamada nº, altura do piso ao centro)" + (fb.partes > 1 ? " - " + (kb + 1) + "/" + fb.partes : ""),
[{ t: "Nº", f: zb[0] }, { t: "SISTEMA", f: zb[1], al: "E" }, { t: "PONTO", f: zb[2], al: "E" }, { t: "AMBIENTE", f: zb[3], al: "E" }, { t: ["ALTURA", "(m)"], f: zb[4], al: "D" }, { t: "OBS", f: zb[5], al: "E" }], Tb);
var Wb = Eb + Tb.length;
if (pb && rb.length - Eb > Tb.length) db.avisos.push("Página " + fb.numero + ": a tabela de pontos não coube: " + (rb.length - Eb - Tb.length) + " linha(s) ficaram de fora desta página.");
var Xb = Hb + Vb.h + 4;
if (pb) {
var Yb = nb ? Fb : (Lb ? Fb + Ib + 8 : Fb), Zb = nb ? Xb : (Lb ? Hb : Xb);
Kb.forEach(function ($b) { e().quebrar($b, ib.nota, Mb).forEach(function (ac) { if (Zb < hb.y + hb.h - 16) { eb.texto(Yb, Zb + ib.nota * 0.8, ac, ib.nota); Zb += ib.nota * 1.45; } }); });
if (!Lb) Xb = Zb;
}
var _b = []; Tb.forEach(function ($b) { var ac = $b[0]; if (ac != null && ac !== "") _b.push(String(ac)); });
return { escala: lb ? lb.escala : "SEM ESCALA", y: Xb, ptsIni: Eb, ptsFim: Wb, ptsTotal: rb.length, ptsMaxL: Qb, ptsNums: _b, ptsCorteNoPonto: Pb, ptsContSemNum: Ub };
} finally { if (nb) nb.restaurar(); }
}
function _a(db, eb, fb, gb, hb, ib, jb) {
var kb = f(), lb = db.A, mb = db.plano, nb = mb.caixa, ob = i(), pb = 300, qb = eb.E.T, rb = lb.h - (gb - lb.y), sb = jb ? jb.w : 100, tb = jb ? jb.h : 110;
var ub = [75, 100, 125, 150, 200, 250, 300], vb, wb = false;
for (vb = 0; vb < ub.length && !wb; vb++) { pb = ub[vb]; var xb = 1000 / pb; wb = (nb[2] - nb[0]) * xb + sb <= lb.w && (nb[3] - nb[1]) * xb + tb <= rb; }
db.plano = { k: 1000 / pb, escala: pb, caixa: nb }; db.A = { x: lb.x, y: gb, w: lb.w, h: rb };
var yb, zb = d().K, Ab = zb.margemCotas;
if (jb && jb.mc != null) zb.margemCotas = jb.mc;
try { yb = kb.planta(db, { modo: "layout", pav: fb, titulo: ib, cotas: false, cotasInt: false, completo: false, esquadrias: true }); } finally { zb.margemCotas = Ab; db.A = lb; db.plano = mb; }
var Bb = yb.M, Cb = F.pena, Db = 0;
hb.forEach(function (Eb) {
if (v(Eb.pts).length < 3) return;
var Fb = Eb.pts.map(function (Sb) { return Bb.Pp(Sb); }), Gb = ob.bbox(Fb), Hb = 2.2, Ib = [Gb[0] - Hb, Gb[1] - Hb, Gb[2] + Hb, Gb[3] + Hb];
[[Ib[0], Ib[1], Ib[2], Ib[1]], [Ib[2], Ib[1], Ib[2], Ib[3]], [Ib[2], Ib[3], Ib[0], Ib[3]], [Ib[0], Ib[3], Ib[0], Ib[1]]].forEach(function (Sb) {
var Tb = [Math.min(Sb[0], Sb[2]) - 0.1, Math.min(Sb[1], Sb[3]) - 0.1, Math.max(Sb[0], Sb[2]) + 0.1, Math.max(Sb[1], Sb[3]) + 0.1];
if (!eb.livre(Tb, 0.15)) return;
eb.add('<line x1="' + B(Sb[0]) + '" y1="' + B(Sb[1]) + '" x2="' + B(Sb[2]) + '" y2="' + B(Sb[3]) + '" stroke="' + Cb.chamada + '" stroke-width="' + B(Cb.chamadaMm) + '" stroke-dasharray="' + Cb.chamadaTraco + '" data-cam="CAD-CHAMADA"/>');
});
var Jb = (++Db) + " - " + w(Eb.nome).toUpperCase().slice(0, 30), Kb = d().largTexto(Jb, qb.nota) + 1, Lb = qb.nota * 1.3, Mb = [[Ib[0], Ib[1] - Lb - 2.6], [Ib[0], Ib[3] + 2.6], [Ib[2] + 3, Ib[1]], [Ib[0] - Kb - 3, Ib[1]]], Nb = null, Ob;
for (Ob = 0; Ob < Mb.length && !Nb; Ob++) { var Pb = [Mb[Ob][0], Mb[Ob][1], Mb[Ob][0] + Kb, Mb[Ob][1] + Lb]; if (eb.livre(Pb, 0.3)) Nb = Mb[Ob]; }
if (Nb) {
eb.texto(Nb[0], Nb[1] + Lb * 0.8, Jb, qb.nota, { cor: Cb.chamada, peso: 0.15 });
var Qb = Nb[0] + (Nb[0] > Ib[2] ? 0 : (Nb[0] < Ib[0] ? Kb : 0)), Rb = Nb[1] + (Nb[1] > Ib[3] ? 0 : Lb);
eb.add('<line x1="' + B(Qb) + '" y1="' + B(Rb) + '" x2="' + B((Ib[0] + Ib[2]) / 2) + '" y2="' + B((Ib[1] + Ib[3]) / 2) + '" stroke="' + Cb.chamada + '" stroke-width="' + B(Cb.chamadaMm) + '" stroke-dasharray="' + Cb.chamadaTraco + '" data-cam="CAD-CHAMADA"/>');
eb.add('<circle cx="' + B((Ib[0] + Ib[2]) / 2) + '" cy="' + B((Ib[1] + Ib[3]) / 2) + '" r="0.7" fill="' + Cb.chamada + '" stroke="none" data-cam="CAD-CHAMADA"/>');
} else db.avisos.push("Página " + (db.def && db.def.numero) + ": sem lugar livre para o rótulo de " + w(Eb.nome) + " na planta (o nome está na ficha).");
});
return yb;
}
function $a(db, eb, fb, gb) {
var hb = db.A, ib = eb.E.T, jb = d(), kb = hb.y + 2, lb = fb.els[0], mb = n(), nb = h();
if (!mb) { db.avisos.push("Página " + fb.numero + ": o motor dos detalhes (js/arqdetalhes.js) não carregou."); return { escala: "SEM ESCALA" }; }
var ob = Math.min(134, Math.floor((hb.y + hb.h - kb) * 0.58)), pb = mb.desenhar(db, eb, { x: hb.x + 4, y: kb, w: hb.w - 8, h: ob }, fb.tipo, lb, gb);
var qb = 108, rb = kb + Math.max(pb.alt, 40) + 4, sb = hb.w - 8 - pb.larg - 8, tb = sb >= 96;
var ub = nb.tabela(eb, hb.x + 4, rb, qb, "FICHA DO ELEMENTO (dados do modelo)", [{ t: "ITEM", f: 3, al: "E" }, { t: "VALOR", f: 2, al: "D" }], pb.ficha); rb += ub.h + 4;
pb.pendencias.forEach(function (yb) {
db.avisos.push("Página " + fb.numero + " (" + fb.titulo + "): " + yb);
});
var vb = lb.pav || 0, wb = db.A, xb = "POSIÇÃO NA PLANTA" + (db.dados.pavimentos.length > 1 ? " - " + w((db.dados.pavimentos[vb] || {}).nome).toUpperCase() : "");
db.A = tb ? { x: hb.x + 4 + pb.larg + 8, y: kb, w: sb, h: hb.y + hb.h - kb } : { x: hb.x + 4 + qb + 8, y: kb + Math.max(pb.alt, 40) + 4, w: hb.w - 8 - qb - 8, h: hb.y + hb.h - (kb + Math.max(pb.alt, 40) + 4) };
try { _a(db, eb, vb, db.A.y, [lb], xb, { w: 44, h: 64, mc: 8 }); } finally { db.A = wb; }
return { escala: pb.escala, pendencias: pb.pendencias.map(function (yb) { return { pagina: fb.numero, tipo: fb.tipo, elemento: w(lb.nome), texto: yb }; }) };
}
function ab(db, eb, fb, gb, hb) {
if (fb.det) return $a(db, eb, fb, gb);
var ib = db.A, jb = eb.E.T, kb = d(), lb = kb.titulo(eb, ib.x + 4, ib.y + 2, fb.titulo, "SEM ESCALA", 1), mb = ib.x + 4, nb = ib.y + 2 + lb + 6, ob = h(), pb = i();
var qb = fb.els || [fb.el], rb = [], sb = nb;
function tb(Rb, Sb) { return Rb != null && isFinite(Rb) ? Sb(Rb) : { t: "informe", cor: E }; }
if (fb.tipo === "escada") {
var ub = fb.el, vb = ub.par || {}, wb = ub.calc || {}, xb = ub.med || {};
rb = [["Largura (m)", tb(vb.largura, function (Rb) { return C(Rb, 2); })], ["Desnível a vencer (m)", tb(vb.desnivel, function (Rb) { return C(Rb, 2); })], ["Forma", w(vb.forma) || { t: "informe", cor: E }],
["Nº de espelhos", tb(xb.espelhos, String)], ["Nº de pisos", tb(xb.pisos, String)], ["Altura do espelho e (m)", tb(wb.e, function (Rb) { return C(Rb, 3); })], ["Piso p (m)", tb(wb.p, function (Rb) { return C(Rb, 3); })],
["Blondel 2e + p (m)", tb(wb.blondel, function (Rb) { return C(Rb, 3); })], ["Guarda-corpo", w(vb.guarda) || { t: "informe", cor: E }]];
var yb = ob.tabela(eb, mb, nb, 120, "FICHA DA ESCADA (dados do modelo)", [{ t: "ITEM", f: 3, al: "E" }, { t: "VALOR", f: 2, al: "D" }], rb);
sb = nb + yb.h;
if (wb.ok && wb.n > 0 && wb.e > 0 && wb.p > 0) {
var zb = Math.min(20, (ib.w - 190) / (wb.n * wb.p + 0.6), 56 / (wb.n * wb.e + 0.4)), Ab = mb + 150, Bb = nb + 12 + wb.n * wb.e * zb, Cb, Db = [[Ab, Bb]];
eb.texto(Ab, nb + 5, "PERFIL (ESC 1:" + Math.round(1000 / zb) + ")", jb.tabelaCab, { peso: 0.2 });
for (Cb = 0; Cb < wb.n; Cb++) { Db.push([Ab + Cb * wb.p * zb, Bb - (Cb + 1) * wb.e * zb]); Db.push([Ab + (Cb + 1) * wb.p * zb, Bb - (Cb + 1) * wb.e * zb]); }
Db.pop(); eb.poli(Db, "ARQ-PAREDE", false);
eb.linha(Ab - 6, Bb, Ab + wb.n * wb.p * zb + 6, Bb, "ARQ-TERRENO");
eb.cota(Ab, Bb + 6, Ab + wb.n * wb.p * zb, Bb + 6, 0, kb.cotaTxt(wb.n * wb.p), { desde: [false, false], semExt: true });
eb.cadeia([[Ab - 8, Bb], [Ab - 8, Bb - wb.n * wb.e * zb]], 0, [kb.cotaTxt(wb.n * wb.e)], { offs: [4.5], desde: [false, false], semExt: true });
sb = Math.max(sb, Bb + 12);
}
} else if (fb.tipo === "guarda") {
rb = qb.map(function (Rb) { var Sb = Rb.med || {}; return [w(Rb.id), tb(Rb.cx && Rb.cx.altura, function (Tb) { return C(Tb, 2); }), tb(Sb.comprimento != null ? Sb.comprimento : (Rb.cx && Rb.cx.comprimento), function (Tb) { return C(Tb, 2); }), tb(Sb.montantes, String)]; });
var Eb = ob.tabela(eb, mb, nb, 120, "GUARDA-CORPO (dados do modelo)", [{ t: "ID", f: 2, al: "E" }, { t: ["ALTURA", "(m)"], f: 1.3, al: "D" }, { t: ["COMPR.", "(m)"], f: 1.3, al: "D" }, { t: "MONTANTES", f: 1.4, al: "D" }], rb);
sb = nb + Eb.h;
var Fb = qb[0], Gb = Fb.med && Fb.med.comprimento != null ? Fb.med.comprimento : x(Fb.cx && Fb.cx.comprimento, 0), Hb = x(Fb.cx && Fb.cx.altura, 1.05), Ib = Fb.med && Fb.med.montantes ? Fb.med.montantes : 0;
if (Gb > 0 && Hb > 0) {
var Jb = Math.min(20, (ib.w - 190) / Gb, 40 / Hb), Kb = mb + 150, Lb = nb + 12 + Hb * Jb;
eb.texto(Kb, nb + 5, "ELEVAÇÃO ESQUEMÁTICA DO " + w(Fb.id).toUpperCase() + " (ESC 1:" + Math.round(1000 / Jb) + ")", jb.tabelaCab, { peso: 0.2 });
eb.linha(Kb, Lb, Kb + Gb * Jb, Lb, "ARQ-TERRENO"); eb.linha(Kb, Lb - Hb * Jb, Kb + Gb * Jb, Lb - Hb * Jb, "ARQ-PAREDE");
for (var Mb = 0; Mb < Ib; Mb++) { var Nb = Ib > 1 ? Kb + Mb * (Gb * Jb) / (Ib - 1) : Kb; eb.linha(Nb, Lb, Nb, Lb - Hb * Jb, "ARQ-FINA"); }
eb.cota(Kb, Lb + 5, Kb + Gb * Jb, Lb + 5, 0, kb.cotaTxt(Gb), { desde: [false, false], semExt: true });
sb = Math.max(sb, Lb + 12);
}
} else {
rb = qb.map(function (Rb) { var Sb = Rb.ambiente || $(db.dados, Rb.pts[0][0], Rb.pts[0][1], Rb.pav), Tb = pb.bbox(Rb.pts); return [w(Rb.nome).toUpperCase(), Sb ? w(Sb.nome).toUpperCase() : "", Rb.pav != null && db.dados.pavimentos[Rb.pav] ? w(db.dados.pavimentos[Rb.pav].nome).toUpperCase() : "", C(Tb[2] - Tb[0], 2) + " x " + C(Tb[3] - Tb[1], 2)]; });
var Ob = ob.tabela(eb, mb, nb, 200, fb.titulo + " - ELEMENTOS DO MODELO", [{ t: "ELEMENTO", f: 3, al: "E" }, { t: "AMBIENTE", f: 2, al: "E" }, { t: "PAVIMENTO", f: 1.6, al: "E" }, { t: "DIMENSÕES (m)", f: 1.6, al: "D" }], rb);
sb = nb + Ob.h;
}
var Pb = qb[0].pav || 0, Qb = _a(db, eb, Pb, sb + 8, qb.filter(function (Rb) { return (Rb.pav || 0) === Pb; }), "POSIÇÃO NA PLANTA" + (db.dados.pavimentos.length > 1 ? " - " + w((db.dados.pavimentos[Pb] || {}).nome).toUpperCase() : ""));
void hb; void gb;
return { escala: Qb && Qb.escala ? Qb.escala : "SEM ESCALA" };
}
function bb(db, eb) {
if (!db || !db.ok) return null;
if (eb === "svg") return db.paginas.map(function (gb) { return { nome: db.nomeArquivo + "_" + gb.numero + ".svg", svg: gb.svg }; });
if (eb === "pdf") { var fb = j(); return fb ? fb.pdf(db.paginas.map(function (gb) { return gb.svg; }), { titulo: "Caderno executivo de arquitetura", imagensPorChave: db.imagensPorChave || {} }) : null; }
return null;
}
var cb = { VERSAO: 1, K: F, gerar: Ca, exportar: bb, nomeArquivo: O, paletaDe: L, elementosCondicionais: aa, pontosDoModelo: Ta, itensChecklist: ua, ROTULO_PAG: G, geometria: M, tipoAbertura: ca, paredeDoVao: pa, simboloPlanta: qa };
a.ArqCaderno = cb;
if (typeof module !== "undefined" && module.exports) module.exports = cb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
