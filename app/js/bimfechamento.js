/*RA:2b4c471d932bb369a134d6301c1d3ad8:8f50ab306d6d517e3e21e3825c7d8371*/
(function (a) {
"use strict";
function b(ja, ka) { ja = Number(ja); return isFinite(ja) ? ja : (ka || 0); }
function c(ja) { return Array.isArray(ja) ? ja : []; }
function d(ja) { return ja == null ? ja : JSON.parse(JSON.stringify(ja)); }
function e(ja) { return Math.round(ja * 1e4) / 1e4; }
function f(ja) { return Math.round(ja * 1e6) / 1e6; }
function g(ja) { return String(Math.round(ja * 100) / 100).replace(".", ","); }
function h(ja, ka) { if (a[ja]) return a[ja]; if (typeof require === "function") { try { return require(ka); } catch (la) { return null; } } return null; }
function i() { return h("BimArq", "./bimarq.js"); }
function j() { return h("BimCurva", "./bimcurva.js"); }
var k = "Fechamento de fachada";
var l = 0.004;
var m = [
{ id: "madeira_mel", rotulo: "Madeira mel", mat: "Madeira mel", madeira: true },
{ id: "madeira_clara", rotulo: "Madeira clara (freijó)", mat: "Madeira clara", madeira: true },
{ id: "madeira_nogueira", rotulo: "Madeira nogueira", mat: "Madeira nogueira", madeira: true },
{ id: "madeira_escura", rotulo: "Madeira escura", mat: "Madeira escura", madeira: true },
{ id: "aluminio_branco", rotulo: "Alumínio branco", mat: "Alumínio branco" },
{ id: "aluminio_preto", rotulo: "Alumínio preto", mat: "Alumínio preto" },
{ id: "aluminio_natural", rotulo: "Alumínio natural", mat: "Alumínio" },
{ id: "aluminio_bronze", rotulo: "Alumínio bronze", mat: "Alumínio bronze" },
{ id: "concreto", rotulo: "Concreto aparente", mat: "Concreto claro" },
{ id: "ceramica", rotulo: "Cerâmica natural", mat: "Ceramica terracota" },
{ id: "branco", rotulo: "Pintado de branco", mat: "Branco" }
];
function n(ja) { for (var ka = 0; ka < m.length; ka++) if (m[ka].id === ja) return m[ka]; return m[0]; }
var o = "vão entre as peças: escolha do projeto, sem medida de catálogo";
var p = "travessa de fixação: seção e distância são ponto de partida, a conferir com o fornecedor";
var q = "fixação só nas pontas: altura livre e peça de fixação a conferir com o fornecedor";
var r = "espessura da nervura do cobogó: estimada, o catálogo só dá o bloco por fora";
var s = "junta de 10 mm: ponto de partida";
var t = "SINAPI, insumo ";
var u = { on: true, larg: 50, prof: 25, max: 800 };
function v() { var ja = d(u); ja.on = false; return ja; }
function w(ja, ka, la, ma, na, oa, pa) {
var qa = { el: "ripa", familia: "Ripado", sentido: "v", larg: ka, prof: la, passo: ka + ma, ang: 0, cor: "madeira_mel", trav: d(u), fonte: na, pend: [o, p] };
if (oa) qa.insumo = oa;
Object.keys(pa || {}).forEach(function (ra) { qa[ra] = pa[ra]; });
return { rotulo: ja, fech: qa };
}
function x(ja, ka, la, ma, na, oa, pa, qa, ra, sa) {
var ta = { el: "cobogo", familia: "Cobogó", larg: ka, alt: la, prof: ma, nx: na, ny: oa, nerv: pa, junta: 10, cor: qa, fonte: ra, pend: [r, s] };
Object.keys(sa || {}).forEach(function (ua) { ta[ua] = sa[ua]; });
return { rotulo: ja, fech: ta };
}
var y = "catálogo Lesco, brise de madeira plástica";
var z = { on: true, larg: 40, prof: 25, max: 1250 };
var A = {
"fech-rip-60x80": w("Ripado vertical de madeira 6 × 8 cm, sem travessa", 60, 80, 60, t + "20212 (caibro aparelhado 6 × 8 cm)", { cod: "20212", un: "M" }, { trav: v(), pend: [o, q] }),
"fech-rip-60x120": w("Ripado vertical de madeira 6 × 12 cm, sem travessa", 60, 120, 60, t + "20213 (viga aparelhada 6 × 12 cm)", { cod: "20213", un: "M" }, { trav: v(), pend: [o, q] }),
"fech-rip-25x50": w("Ripado vertical de madeira 2,5 × 5 cm", 25, 50, 25, t + "4415 (sarrafo 2,5 × 5 cm)", { cod: "4415", un: "M" }),
"fech-rip-50x15": w("Ripado vertical de madeira 5 × 1,5 cm (ripa deitada na face)", 50, 15, 20, t + "20205 (ripa aparelhada 1,5 × 5 cm)", { cod: "20205", un: "M" }),
"fech-rip-20x100": w("Ripado vertical de madeira 2 × 10 cm (de cutelo)", 20, 100, 40, t + "20206 (sarrafo aparelhado 2 × 10 cm)", { cod: "20206", un: "M" }),
"fech-rip-25x70": w("Ripado vertical de madeira 2,5 × 7 cm", 25, 70, 30, t + "4417 (sarrafo 2,5 × 7 cm)", { cod: "4417", un: "M" }),
"fech-rip-50x50": w("Ripado vertical de madeira 5 × 5 cm", 50, 50, 50, t + "4513 (caibro 5 × 5 cm)", { cod: "4513", un: "M" }),
"fech-rip-h-50x15": w("Ripado horizontal de madeira 5 × 1,5 cm", 50, 15, 20, t + "20205 (ripa aparelhada 1,5 × 5 cm)", { cod: "20205", un: "M" }, { sentido: "h" }),
"fech-rip-h-25x50": w("Ripado horizontal de madeira 2,5 × 5 cm", 25, 50, 25, t + "4415 (sarrafo 2,5 × 5 cm)", { cod: "4415", un: "M" }, { sentido: "h" }),
"fech-wpc-25x25": w("Ripado vertical de madeira plástica 25 × 25 mm", 25, 25, 25, y + " (25 × 25 mm, 0,43 kg/m, estrutura a cada 80 cm, vão de 25 mm do exemplo)", null, { kgm: 0.43, composto: true, pend: ["travessa de fixação: a distância é do catálogo, a seção não"] }),
"fech-wpc-25x50": w("Ripado vertical de madeira plástica 25 × 50 mm", 25, 50, 25, y + " (50 × 25 mm, 0,94 kg/m, estrutura a cada 80 cm)", null, { kgm: 0.94, composto: true, pend: [o, "travessa de fixação: a distância é do catálogo, a seção não"] }),
"fech-wpc-50x50": w("Ripado vertical de madeira plástica 50 × 50 mm", 50, 50, 50, y + " (50 × 50 mm, 1,31 kg/m, estrutura a cada 80 cm)", null, { kgm: 1.31, composto: true, pend: [o, "travessa de fixação: a distância é do catálogo, a seção não"] }),
"fech-wpc-50x100": w("Ripado vertical de madeira plástica 50 × 100 mm", 50, 100, 50, y + " (100 × 50 mm, 2,63 kg/m, estrutura a cada 80 cm)", null, { kgm: 2.63, composto: true, pend: [o, "travessa de fixação: a distância é do catálogo, a seção não"] }),
"fech-trelica-25": w("Treliça (muxarabi) de madeira 2,5 × 2,5 cm", 25, 25, 25, "", null, { sentido: "g", familia: "Treliça", trav: { on: false, larg: 50, prof: 25, max: 800 }, pend: ["seção e malha da treliça: escolha do projeto, sem catálogo"] }),
"fech-brise-b57": { rotulo: "Brise metálico horizontal B57 (57,5 × 51 mm)", fech: { el: "ripa", familia: "Brise", sentido: "h", larg: 57.5, prof: 51, chapa: 0.5, passo: 115, ang: 0, cor: "aluminio_branco", kgm2: 7.39, trav: d(z), fonte: "SINAPI, insumo 45096 (seção U 57,5 × 51 mm, 0,5 mm, a cada 115 mm)", comp: { cod: "104941", un: "M2" }, pend: ["porta-painel: distância de 1,25 m de catálogo, seção não"] } },
"fech-brise-b30": { rotulo: "Brise metálico horizontal B30 (30 × 26,6 mm)", fech: { el: "ripa", familia: "Brise", sentido: "h", larg: 30, prof: 26.6, chapa: 0.5, passo: 60, ang: 0, cor: "aluminio_natural", trav: d(z), fonte: "catálogo Hunter Douglas (30 × 26,6 mm) e Sulmetais (a cada 60 ou 100 mm)", pend: ["espessura da chapa do B30", "porta-painel: distância de 1,25 m de catálogo, seção não"] } },
"fech-brise-sl4": { rotulo: "Brise metálico horizontal SL4 a 45° (84 × 16 mm)", fech: { el: "ripa", familia: "Brise", sentido: "h", larg: 16, prof: 84, chapaPlana: 0.4, passo: 86, ang: 45, cor: "aluminio_branco", trav: d(z), fonte: "SINAPI, insumo 45097 (84 × 16 mm, 0,4 mm, a cada 86 mm, 45 graus)", comp: { cod: "104942", un: "M2", ang: 45 }, pend: ["porta-painel: distância de 1,25 m de catálogo, seção não"] } },
"fech-brise-tubo": { rotulo: "Brise tubular de alumínio vertical 25 × 50 mm", fech: { el: "ripa", familia: "Brise", sentido: "v", larg: 25, prof: 50, passo: 79, ang: 0, cor: "aluminio_preto", oco: true, trav: d(z), fonte: "SINAPI, insumo 45098 (tubo de 25 × 50 mm a cada 79 mm)", pend: ["parede do tubo", p] } },
"fech-brise-termo150": { rotulo: "Brise termoacústico vertical 150 × 38 mm", fech: { el: "ripa", familia: "Brise", sentido: "v", larg: 38, prof: 150, passo: 150, ang: 0, cor: "aluminio_natural", oco: true, vaoMax: { v: 4, h: 2.5 }, trav: { on: false, larg: 50, prof: 25, max: 4000 }, fonte: "catálogo Hunter Douglas, Termobrise 150 (150 × 38 mm, até 4,0 m em pé e 2,5 m deitado)", pend: [o] } },
"fech-brise-termo335": { rotulo: "Brise termoacústico vertical 335 × 58 mm", fech: { el: "ripa", familia: "Brise", sentido: "v", larg: 58, prof: 335, passo: 335, ang: 0, cor: "aluminio_natural", oco: true, vaoMax: { v: 4, h: 3 }, trav: { on: false, larg: 50, prof: 25, max: 4000 }, fonte: "catálogo Hunter Douglas, Termobrise 335 (335 × 58 mm, até 4,0 m em pé e 3,0 m deitado)", pend: [o] } },
"fech-brise-madeira": { rotulo: "Brise vertical de madeira 2,5 × 15 cm", fech: { el: "ripa", familia: "Brise", sentido: "v", larg: 25, prof: 150, passo: 150, ang: 0, cor: "madeira_mel", trav: { on: false, larg: 50, prof: 25, max: 800 }, fonte: t + "3993 (tábua aparelhada 2,5 × 15 cm)", insumo: { cod: "3993", un: "M" }, pend: [o] } },
"fech-cob-cer-20": x("Cobogó cerâmico 20 × 20 × 7 cm", 200, 200, 70, 1, 1, 20, "ceramica", "SINAPI, composição 101162 (7 × 20 × 20 cm)", { comp: { cod: "101162", un: "M2" } }),
"fech-cob-con-50": x("Cobogó de concreto 50 × 50 × 7 cm, 16 furos", 500, 500, 70, 4, 4, 20, "concreto", "SINAPI, composição 101161 (7 × 50 × 50 cm, 16 furos)", { comp: { cod: "101161", un: "M2" } }),
"fech-cob-con-40": x("Cobogó de concreto 40 × 40 × 7 cm, 16 furos", 400, 400, 70, 4, 4, 18, "concreto", t + "666"),
"fech-cob-con-33": x("Cobogó de concreto 33 × 33 × 10 cm, 16 furos", 330, 330, 100, 4, 4, 16, "concreto", t + "10578"),
"fech-cob-con-29": x("Cobogó de concreto 29 × 29 × 6 cm, 16 furos", 290, 290, 60, 4, 4, 14, "concreto", t + "668"),
"fech-cob-con-20": x("Cobogó de concreto 20 × 20 × 6,5 cm, 1 furo", 200, 200, 65, 1, 1, 20, "concreto", t + "672"),
"fech-cob-con-10": x("Cobogó de concreto 10 × 10 × 10 cm, 1 furo", 100, 100, 100, 1, 1, 12, "concreto", t + "10605"),
"fech-cob-ven-39": x("Cobogó veneziana de concreto 39 × 29 × 10 cm", 390, 290, 100, 1, 1, 20, "concreto", t + "10579", { desenho: "veneziana", aletas: 4, pend: [r, s, "quantidade e inclinação das aletas"] })
};
Object.keys(A).forEach(function (ja) { var ka = A[ja].fech; ka.v = 1; ka.base = ja; ka.topo = "auto"; if (!ka.mold) ka.mold = { on: false, larg: 50, prof: 0 }; if (ka.folga == null) ka.folga = 0; });
function B(ja) { return ja && ja.tipo === "parede" && ja.tipoParede && ja.tipoParede.fech ? ja.tipoParede.fech : null; }
function C(ja) { return !!B(ja); }
function D(ja) {
var ka = b(ja.ang, 0) * Math.PI / 180, la = Math.abs(Math.cos(ka)), ma = Math.abs(Math.sin(ka));
return { larg: b(ja.larg) * la + b(ja.prof) * ma, prof: b(ja.prof) * la + b(ja.larg) * ma };
}
function E(ja) {
var ka = ja.el === "cobogo" ? b(ja.prof) : (ja.sentido === "g" ? 2 * b(ja.prof) : D(ja).prof);
if (ja.el !== "cobogo" && ja.sentido !== "g" && ja.trav && ja.trav.on) ka += b(ja.trav.prof);
if (ja.mold && ja.mold.on) ka = Math.max(ka, b(ja.mold.prof));
return Math.round(ka * 10) / 10;
}
function F(ja) {
ja = ja || {};
var ka = [], la = ja.el === "cobogo";
if (!la) ka.push({ k: "sentido", r: "Sentido", op: [["v", "Em pé"], ["h", "Deitado"], ["g", "Grade (cruzado)"]] });
ka.push({ k: "larg", r: la ? "Largura do bloco (mm)" : "Largura vista da peça (mm)", min: la ? 50 : 5, max: 1000 });
if (la) ka.push({ k: "alt", r: "Altura do bloco (mm)", min: 50, max: 1000 });
ka.push({ k: "prof", r: la ? "Espessura do bloco (mm)" : "Profundidade da peça (mm)", min: 5, max: 600 });
if (!la) {
ka.push({ k: "vao", r: "Vão livre entre peças (mm)", min: 0, max: 2000 });
if (ja.sentido !== "g") ka.push({ k: "ang", r: "Inclinação da peça (graus)", min: -80, max: 80 });
if (ja.sentido !== "g") {
ka.push({ k: "trav.on", r: "Fixação por trás", op: [["sim", "Travessa atrás das peças"], ["nao", "Sem travessa (fixa nas pontas)"]] });
if (ja.trav && ja.trav.on) ka.push({ k: "trav.larg", r: "Travessa: largura (mm)", min: 10, max: 300 }, { k: "trav.prof", r: "Travessa: profundidade (mm)", min: 5, max: 300 }, { k: "trav.max", r: "Travessa: distância máxima (mm)", min: 200, max: 6000 });
}
} else {
if (ja.desenho === "veneziana") ka.push({ k: "aletas", r: "Aletas por bloco", min: 1, max: 20, int: true });
else ka.push({ k: "nx", r: "Furos na largura", min: 1, max: 12, int: true }, { k: "ny", r: "Furos na altura", min: 1, max: 12, int: true });
ka.push({ k: "nerv", r: "Nervura (mm)", min: 3, max: 200 }, { k: "junta", r: "Junta de argamassa (mm)", min: 0, max: 40 });
}
ka.push({ k: "mold.on", r: "Moldura em volta", op: [["nao", "Sem moldura"], ["sim", "Com moldura"]] });
if (ja.mold && ja.mold.on) ka.push({ k: "mold.larg", r: "Moldura: largura vista (mm)", min: 10, max: 500 }, { k: "mold.prof", r: "Moldura: profundidade (mm)", min: 0, max: 600 });
ka.push({ k: "cor", r: "Material e cor", op: m.map(function (ma) { return [ma.id, ma.rotulo]; }) });
ka.push({ k: "topo", r: "Topo", op: [["auto", "Até o fundo da laje ou viga"], ["altura", "Altura da parede"]] });
ka.push({ k: "folga", r: "Folga no topo (mm)", min: 0, max: 500 });
return ka;
}
function G(ja, ka) {
if (ka === "vao") return Math.round((b(ja.passo) - D(ja).larg) * 100) / 100;
var la = ka.split("."), ma = la.length === 2 ? (ja[la[0]] || {})[la[1]] : ja[ka];
return la[1] === "on" ? (ma ? "sim" : "nao") : ma;
}
function H(ja, ka, la) {
var ma = F(ja).filter(function (va) { return va.k === ka; })[0];
if (!ma) return { ok: false, motivo: "Parâmetro desconhecido: " + ka + "." };
var na = d(ja), oa = G(ja, "vao");
if (ma.op) {
var pa = ma.op.filter(function (va) { return String(va[0]) === String(la) || va[1] === la; })[0];
if (!pa) return { ok: false, motivo: ma.r + ": opção desconhecida." };
la = pa[0];
} else {
la = Number(String(la).replace(",", "."));
if (!isFinite(la) || la < ma.min || la > ma.max) return { ok: false, motivo: ma.r + ": use um valor entre " + ma.min + " e " + ma.max + "." };
if (ma.int) la = Math.round(la);
}
var qa = ka.split(".");
if (ka === "vao") na.passo = D(na).larg + la;
else if (qa.length === 2) { na[qa[0]] = na[qa[0]] || {}; na[qa[0]][qa[1]] = qa[1] === "on" ? la === "sim" : la; }
else na[ka] = la;
if (na.el !== "cobogo" && (ka === "larg" || ka === "prof" || ka === "ang")) na.passo = Math.round((D(na).larg + Math.max(0, oa)) * 100) / 100;
if (ka === "sentido" && la === "g") na.ang = 0;
if (na.el === "cobogo") {
var ra = (na.larg - (b(na.nx, 1) + 1) * na.nerv) / b(na.nx, 1), sa = (na.alt - (b(na.ny, 1) + 1) * na.nerv) / b(na.ny, 1);
if (ra < 5 || sa < 5) return { ok: false, motivo: "Com essa nervura e essa quantidade de furos não sobra furo no bloco. Diminua a nervura ou os furos." };
}
if (/^(larg|alt|prof|nx|ny|aletas|vao|ang|nerv)$/.test(ka)) {
var ta = A[na.base] && A[na.base].fech, ua = !!ta;
if (ta) ["larg", "alt", "prof", "nx", "ny", "passo", "ang"].forEach(function (va) { if (b(ta[va]) !== b(na[va])) ua = false; });
na.editado = !ua; if (ua) delete na.editado;
}
return { ok: true, fech: na };
}
function I(ja) {
if (!ja || !ja.comp) return null;
return ja.editado ? null : d(ja.comp);
}
function J(ja) {
var ka = ja && ja.insumo && A[ja.base] && A[ja.base].fech;
return ka && b(ka.larg) === b(ja.larg) && b(ka.prof) === b(ja.prof) ? d(ja.insumo) : null;
}
function K(ja) {
var ka = c(ja && ja.pend).slice();
if (ja && ja.editado) ka.unshift("medidas alteradas: deixaram de ser as do catálogo");
return ka;
}
function L(ja) {
if (!ja) return "";
var ka = n(ja.cor).rotulo.toLowerCase();
if (ja.el === "cobogo") return "Cobogó " + (ja.desenho === "veneziana" ? "veneziana " : "") + g(ja.larg / 10) + " × " + g(ja.alt / 10) + " × " + g(ja.prof / 10) + " cm, " + ka;
return (ja.familia || "Ripado") + " " + (ja.sentido === "h" ? "horizontal" : ja.sentido === "g" ? "em grade" : "vertical") + " " + g(ja.larg) + " × " + g(ja.prof) + " mm, vão de " + g(G(ja, "vao")) + " mm" + (b(ja.ang) ? ", a " + g(ja.ang) + "°" : "") + ", " + ka;
}
function M(ja) { var ka = 5381, la; for (la = 0; la < ja.length; la++) ka = ((ka << 5) + ka + ja.charCodeAt(la)) >>> 0; return ka.toString(36); }
function N(ja, ka, la) {
ja = d(ja);
var ma = A[ja.base], na = ma && JSON.stringify(ma.fech) === JSON.stringify(ja);
return { id: ka || (na ? ja.base : "custom:" + (ja.base || "fech") + "#" + M(JSON.stringify(ja))),
rotulo: la || (na ? ma.rotulo : L(ja)), espessura: f(E(ja) / 1000), camadas: [], funcao: "vedacao", fech: ja };
}
function O(ja) { return A[ja] ? N(A[ja].fech, ja, A[ja].rotulo) : null; }
function P(ja, ka) {
var la = [], ma = b(ka.cy) - b(ka.altura) / 2;
c(ja && ja.caixas).forEach(function (na) {
if (!na || na === ka || na.id === ka.id || na.arco) return;
if (na.tipo !== "viga" && na.tipo !== "parede") return;
var oa = b(na.cy) - b(na.altura) / 2;
if (na.tipo === "parede" && !(oa > ma + 0.5)) return;
var pa = b(na.comprimento) / 2, qa = b(na.espessura) / 2, ra = Math.cos(b(na.rotY)), sa = Math.sin(b(na.rotY)), ta = b(na.cx), ua = b(na.cz);
if (na.tipo === "viga" && na.perfil && i()) { var va = i().secao(na.perfil); if (va && va.ok) { qa = va.larg / 2; oa = b(na.cy) - va.alt / 2; } }
if (!(pa > 0 && qa > 0)) return;
function wa(za, Aa) { return [ta + za * ra + Aa * sa, ua - za * sa + Aa * ra]; }
var xa = 0.5, ya = [[wa(-pa - xa, -qa), wa(pa + xa, -qa)], [wa(-pa - xa, qa), wa(pa + xa, qa)], [wa(-pa, -qa - xa), wa(-pa, qa + xa)], [wa(pa, -qa - xa), wa(pa, qa + xa)]];
la.push({ id: na.id, viga: na.tipo === "viga", bordas: ya, dobras: [], y: function () { return oa; },
cobre: function (za, Aa, Ba) {
var Ca = za - ta, Da = Aa - ua, Ea = Ca * ra - Da * sa, Fa = Ca * sa + Da * ra, Ga = Math.max(0, (Ba || 0) - 0.01);
return Math.abs(Ea) <= pa + 1e-7 && Math.abs(Fa) <= qa + Ga + 1e-7;
} });
});
return la;
}
function Q(ja, ka) {
if (ka.arco) return [];
var la = [], ma = Math.cos(b(ka.rotY)), na = Math.sin(b(ka.rotY)), oa = b(ka.espessura) / 2, pa = b(ka.comprimento) / 2;
var qa = b(ka.cy) - b(ka.altura) / 2;
c(ja && ja.caixas).forEach(function (ra) {
if (!ra || ra.tipo !== "pilar") return;
if (b(ra.cy) + b(ra.altura) / 2 < qa + 0.1 || b(ra.cy) - b(ra.altura) / 2 > qa + 0.5) return;
var sa = b(ra.comprimento) / 2, ta = b(ra.espessura) / 2;
if (ra.perfil && i()) { var ua = i().secao(ra.perfil); if (ua && ua.ok) { sa = ua.larg / 2; ta = ua.alt / 2; } }
var va = Math.cos(b(ra.rotY)), wa = Math.sin(b(ra.rotY)), xa = [], ya = [];
[[-sa, -ta], [sa, -ta], [sa, ta], [-sa, ta]].forEach(function (Da) {
var Ea = b(ra.cx) + Da[0] * va + Da[1] * wa - b(ka.cx), Fa = b(ra.cz) - Da[0] * wa + Da[1] * va - b(ka.cz);
xa.push(Ea * ma - Fa * na); ya.push(Ea * na + Fa * ma);
});
var za = Math.min.apply(null, xa), Aa = Math.max.apply(null, xa), Ba = Math.min.apply(null, ya), Ca = Math.max.apply(null, ya);
if (Ca < -oa + 0.01 || Ba > oa - 0.01 || Aa < -pa - 0.001 || za > pa + 0.001) return;
la.push({ u0: f(za), u1: f(Aa), id: ra.id });
});
return la;
}
function R(ja, ka) {
var la = i(), ma = j(), na = la.pecasParede(ja, ka || []), oa = null, pa = [];
if (!ja.arco) oa = { cx: b(ja.cx), cz: b(ja.cz), co: Math.cos(b(ja.rotY)), si: Math.sin(b(ja.rotY)) };
var qa = ja.arco && ma ? ma.modelo(ja) : null, ra = b((B(ja) || {}).folga) / 1000;
var sa = {};
c(na.pecas).forEach(function (ua) {
var va = ua.q.map(function (za) { if (qa) return qa.local(za); var Aa = za[0] - oa.cx, Ba = za[1] - oa.cz; return [Aa * oa.co - Ba * oa.si, Aa * oa.si + Ba * oa.co]; });
var wa, xa;
if (va.length === 4 && !qa) { wa = Math.max(va[0][0], va[3][0]); xa = Math.min(va[1][0], va[2][0]); }
else { wa = Math.min.apply(null, va.map(function (za) { return za[0]; })); xa = Math.max.apply(null, va.map(function (za) { return za[0]; })); }
if (xa - wa < l) return;
var ya = !c(ka).some(function (za) { return wa >= b(za.x0) - 1e-6 && xa <= b(za.x1) + 1e-6 && Math.abs(ua.lin.b) < 1e-12 && Math.abs(ua.lin.a - (b(ja.cy) - b(ja.altura) / 2 + b(za.y0))) < 1e-6; });
pa.push({ u0: wa, u1: xa, y0: ua.y0, a: ua.lin.a - (ya ? ra : 0), b: ua.lin.b });
});
c(ja.fechPilares).forEach(function (ua) {
var va = [];
pa.forEach(function (wa) {
if (ua.u1 <= wa.u0 || ua.u0 >= wa.u1) { va.push(wa); return; }
if (ua.u0 - wa.u0 > l) va.push({ u0: wa.u0, u1: ua.u0, y0: wa.y0, a: wa.a, b: wa.b });
if (wa.u1 - ua.u1 > l) va.push({ u0: ua.u1, u1: wa.u1, y0: wa.y0, a: wa.a, b: wa.b });
});
pa = va;
});
pa = pa.filter(function (ua) { return Math.max(ua.a + ua.b * ua.u0, ua.a + ua.b * ua.u1) - ua.y0 > l; });
pa.sort(function (ua, va) { return ua.u0 - va.u0 || ua.y0 - va.y0; });
var ta = [];
pa.forEach(function (ua) {
for (var va = 0; va < ta.length; va++) { var wa = ta[va]; if (Math.abs(wa.u1 - ua.u0) < 1e-5 && Math.abs(wa.y0 - ua.y0) < 1e-5 && Math.abs(wa.a - ua.a) < 1e-5 && Math.abs(wa.b - ua.b) < 1e-7) { wa.u1 = ua.u1; return; } }
ta.push({ u0: ua.u0, u1: ua.u1, y0: ua.y0, a: ua.a, b: ua.b });
});
return ta;
}
function S(ja, ka) { return ja.a + ja.b * ka; }
function T(ja, ka, la, ma) {
var na = ka - ja, oa, pa;
if (na <= 0) return { pos: [], passo: ma };
if (na <= la + 1e-9) return { pos: [(ja + ka) / 2], passo: ma };
oa = Math.ceil((na - la) / ma - 1e-6) + 1; pa = (na - la) / (oa - 1);
if (pa < la && oa > 2) { oa--; pa = (na - la) / (oa - 1); }
if (pa < la) return { pos: [(ja + ka) / 2], passo: ma };
var qa = []; for (var ra = 0; ra < oa; ra++) qa.push(ja + la / 2 + ra * pa);
return { pos: qa, passo: pa };
}
function U(ja) {
var ka = [];
ja.forEach(function (la) { var ma = ka[ka.length - 1]; if (ma && la.u0 <= ma.u1 + 1e-4) { ma.u1 = Math.max(ma.u1, la.u1); ma.p.push(la); } else ka.push({ u0: la.u0, u1: la.u1, p: [la] }); });
return ka;
}
function V(ja, ka) {
var la = B(ja); if (!la || !i()) return null;
var ma = R(ja, ka), na = [], oa = 0, pa = b(ja.espessura), qa = !!ja.inverterFaces, ra = 0;
function sa(Ya) { return qa ? pa / 2 - Ya : -pa / 2 + Ya; }
function ta(Ya, Za, _a, $a, ab, bb, cb, db, eb) { na.push({ g: Ya, n: eb == null ? ++oa : eb, q: [[Za, sa($a)], [_a, sa($a)], [_a, sa(ab)], [Za, sa(ab)]], y0: bb, yt: [cb, db, db, cb] }); }
var ua = ja.arco && j() ? (j().modelo(ja) || {}).R : 0, va = ua > 0 ? Math.sqrt(8 * ua * 0.002) : 0;
function wa(Ya, Za, _a, $a, ab) {
ab = ab == null ? ++oa : ab;
var bb = va > 0 ? Math.max(1, Math.ceil((_a - Za) / va)) : 1;
for (var cb = 0; cb < bb; cb++) na.push({ g: Ya, n: ab, u0: Za + (_a - Za) * cb / bb, u1: Za + (_a - Za) * (cb + 1) / bb, s: $a });
}
function xa(Ya, Za, _a, $a) { return [[sa(Ya), _a], [sa(Za), _a], [sa(Za), $a], [sa(Ya), $a]]; }
var ya = la.mold && la.mold.on ? b(la.mold.larg) / 1000 : 0, za = ya ? (b(la.mold.prof) > 0 ? b(la.mold.prof) / 1000 : pa) : 0;
if (ya > 0) {
var Aa = ma.map(function (Ya) { return { u0: Ya.u0, u1: Ya.u1, y0: Ya.y0, a: Ya.a, b: Ya.b }; });
var Ba = function (Ya, Za) {
var _a = Ya.y0, $a = S(Ya, Za), ab = [];
Aa.forEach(function (db) { if (db !== Ya && (Math.abs(db.u1 - Za) < 1e-4 || Math.abs(db.u0 - Za) < 1e-4) && !(Math.abs(db.u0 - Ya.u0) < 1e-4 && Math.abs(db.u1 - Ya.u1) < 1e-4)) ab.push([Math.max(_a, db.y0), Math.min($a, S(db, Za))]); });
ab.sort(function (db, eb) { return db[0] - eb[0]; });
var bb = _a, cb = 0; ab.forEach(function (db) { if (db[1] <= db[0]) return; if (db[0] > bb) cb += db[0] - bb; bb = Math.max(bb, db[1]); });
if ($a > bb) cb += $a - bb;
return cb > 0.01;
};
ma.forEach(function (Ya, Za) {
var _a = Aa[Za], $a = Ba(_a, _a.u0), ab = Ba(_a, _a.u1), bb = _a.u1 - _a.u0, cb = Math.min(ya, bb / 2);
if ($a) { ta("mold", _a.u0, _a.u0 + cb, 0, za, _a.y0, S(_a, _a.u0), S(_a, _a.u0 + cb)); Ya.u0 += cb; }
if (ab) { ta("mold", _a.u1 - cb, _a.u1, 0, za, _a.y0, S(_a, _a.u1 - cb), S(_a, _a.u1)); Ya.u1 -= cb; }
});
ma = ma.filter(function (Ya) { return Ya.u1 - Ya.u0 > l; });
ma.forEach(function (Ya) {
var Za = Math.min(S(Ya, Ya.u0), S(Ya, Ya.u1)) - Ya.y0, _a = Math.min(ya, Za / 2);
if (!(_a > 0)) return;
var $a = va > 0 ? Math.max(1, Math.ceil((Ya.u1 - Ya.u0) / va)) : 1, ab = ++oa, bb = ++oa;
for (var cb = 0; cb < $a; cb++) {
var db = Ya.u0 + (Ya.u1 - Ya.u0) * cb / $a, eb = Ya.u0 + (Ya.u1 - Ya.u0) * (cb + 1) / $a;
ta("mold", db, eb, 0, za, Ya.y0, Ya.y0 + _a, Ya.y0 + _a, ab);
na.push({ g: "mold", n: bb, q: [[db, sa(0)], [eb, sa(0)], [eb, sa(za)], [db, sa(za)]], y0: [S(Ya, db) - _a, S(Ya, eb) - _a, S(Ya, eb) - _a, S(Ya, db) - _a], yt: [S(Ya, db), S(Ya, eb), S(Ya, eb), S(Ya, db)] });
}
Ya.y0 += _a; Ya.a -= _a;
});
}
var Ca = U(ma);
function Da(Ya, Za, _a, $a, ab) {
var bb = [];
Za.p.forEach(function (db) {
if (_a - $a / 2 < db.y0 - 1e-6) return;
var eb = db.u0, fb = db.u1, gb = _a + $a / 2 - 1e-6;
if (Math.abs(db.b) < 1e-9) { if (gb > db.a) return; }
else { var hb = (gb - db.a) / db.b; if (db.b > 0) eb = Math.max(eb, hb); else fb = Math.min(fb, hb); }
if (fb - eb > l) bb.push([eb, fb]);
});
bb.sort(function (db, eb) { return db[0] - eb[0]; });
var cb = []; bb.forEach(function (db) { var eb = cb[cb.length - 1]; if (eb && db[0] <= eb[1] + 1e-4) eb[1] = Math.max(eb[1], db[1]); else cb.push(db.slice()); });
cb.forEach(function (db) { c(ab).forEach(function (eb, fb) { wa(Ya, db[0], db[1], eb, fb ? oa : null); }); });
}
function Ea(Ya, Za, _a) {
var $a = Ya.p.reduce(function (fb, gb) { var hb = S(gb, (gb.u0 + gb.u1) / 2) - gb.y0; var ib = (gb.u1 - gb.u0) * Math.min(hb, 1); return !fb || ib > fb.k ? { p: gb, k: ib } : fb; }, null).p;
var ab = Math.min.apply(null, Ya.p.map(function (fb) { return fb.y0; })), bb = Math.max.apply(null, Ya.p.map(function (fb) { return Math.max(S(fb, fb.u0), S(fb, fb.u1)); }));
var cb = Math.abs($a.b) > 1e-9 ? bb : $a.a, db = T(ab, cb, Za, _a), eb = db.pos.slice();
if (eb.length > 1) { while (eb[eb.length - 1] + db.passo + Za / 2 <= bb + 1e-6) eb.push(eb[eb.length - 1] + db.passo); ra = ra || db.passo; }
return eb;
}
function Fa(Ya, Za, _a, $a, ab) {
var bb = null;
Za.p.forEach(function (cb) {
var db = Math.max(cb.u0, _a - $a / 2), eb = Math.min(cb.u1, _a + $a / 2);
if (eb - db < Math.min(l, $a / 2)) return;
if (Math.max(S(cb, db), S(cb, eb)) - cb.y0 < l) return;
bb = ++oa; ab(cb, db, eb, bb);
});
}
if (la.el === "cobogo") { Wa(); return Xa(); }
var Ga = b(la.larg) / 1000, Ha = b(la.prof) / 1000, Ia = D(la), Ja = Ia.larg / 1000, Ka = Ia.prof / 1000, La = Math.max(b(la.passo) / 1000, Ga * 0.5), Ma = b(la.ang) * Math.PI / 180;
function Na() {
var Ya = b(la.chapa) > 0 ? Math.max(b(la.chapa), 1) / 1000 : 0;
var Za = Ya > 0 ? [[-Ga / 2, Ga / 2, 0, Ya], [-Ga / 2, -Ga / 2 + Ya, Ya, Ha], [Ga / 2 - Ya, Ga / 2, Ya, Ha]] : [[-Ga / 2, Ga / 2, 0, Ha]];
var _a = Math.cos(Ma), $a = Math.sin(Ma);
return Za.map(function (ab) { return [[ab[0], ab[2]], [ab[1], ab[2]], [ab[1], ab[3]], [ab[0], ab[3]]].map(function (bb) { var cb = bb[0], db = bb[1] - Ha / 2; return [cb * _a + db * $a, -cb * $a + db * _a + Ka / 2]; }); });
}
var Oa = Na(), Pa = Math.abs(Ma) > 1e-9;
function Qa(Ya) {
Ca.forEach(function (Za) {
var _a = T(Za.u0, Za.u1, Ja, La); ra = ra || _a.passo;
_a.pos.forEach(function ($a) {
Fa("elem", Za, $a, Ja, function (ab, bb, cb, db) {
if (Pa || Oa.length > 1) {
if (Pa && cb - bb < Ja * 0.6) return;
Oa.forEach(function (eb) {
var fb = eb.map(function (gb) { return Math.min(ab.u1, Math.max(ab.u0, $a + gb[0])); });
na.push({ g: "elem", n: db, q: eb.map(function (gb, hb) { return [fb[hb], sa(Ya + gb[1])]; }), y0: ab.y0, yt: fb.map(function (gb) { return S(ab, gb); }) });
});
} else ta("elem", bb, cb, Ya, Ya + Ha, ab.y0, S(ab, bb), S(ab, cb), db);
});
});
});
}
function Ra(Ya) {
Ca.forEach(function (Za) {
Ea(Za, Ja, La).forEach(function (_a) {
Da("elem", Za, _a, Ja, Oa.map(function ($a) { return $a.map(function (ab) { return [sa(Ya + ab[1]), _a + ab[0]]; }); }));
});
});
}
if (la.sentido === "g") { Qa(0); ra = 0; Ra(Ha); }
else if (la.sentido === "h") Ra(0);
else Qa(0);
if (la.sentido !== "g" && la.trav && la.trav.on) {
var Sa = b(la.trav.larg) / 1000, Ta = b(la.trav.prof) / 1000, Ua = Math.max(0.1, b(la.trav.max) / 1000), Va = ra;
Ca.forEach(function (Ya) {
if (la.sentido === "h") T(Ya.u0, Ya.u1, Sa, Ua).pos.forEach(function (Za) { Fa("trav", Ya, Za, Sa, function (_a, $a, ab, bb) { ta("trav", $a, ab, Ka, Ka + Ta, _a.y0, S(_a, $a), S(_a, ab), bb); }); });
else Ea(Ya, Sa, Ua).forEach(function (Za) { Da("trav", Ya, Za, Sa, [xa(Ka, Ka + Ta, Za - Sa / 2, Za + Sa / 2)]); });
});
ra = Va;
}
return Xa();
function Wa() {
var Ya = b(la.larg) / 1000, Za = b(la.alt) / 1000, _a = b(la.junta) / 1000, $a = b(la.nerv) / 1000, ab = b(la.prof) / 1000, bb = Math.max(1, b(la.nx, 1)), cb = Math.max(1, b(la.ny, 1)), db = la.desenho === "veneziana";
var eb = (Ya - (bb + 1) * $a) / bb, fb = (Za - (cb + 1) * $a) / cb, gb = Math.min(0.004, ab / 8);
if (!(eb > 0 && fb > 0)) return;
ra = Ya + _a;
function hb(jb, kb, lb, mb, nb, ob, pb, qb, rb) {
var sb = Math.max(kb.u0, lb), tb = Math.min(kb.u1, mb), ub = Math.max(kb.y0, nb); if (tb - sb < 1e-4) return false;
var vb = Math.min(ob, S(kb, sb)), wb = Math.min(ob, S(kb, tb)); if (Math.max(vb, wb) - ub < 1e-4) return false;
ta(jb, sb, tb, qb, rb, ub, Math.max(ub, vb), Math.max(ub, wb), pb); return true;
}
Ca.forEach(function (jb) {
var kb = Math.min.apply(null, jb.p.map(function (lb) { return lb.y0; }));
jb.p.forEach(function (lb) {
var mb = Math.floor((lb.u0 - jb.u0) / (Ya + _a) + 1e-6), nb = Math.ceil((lb.u1 - jb.u0) / (Ya + _a) - 1e-6), ob = Math.max(S(lb, lb.u0), S(lb, lb.u1));
var pb = Math.floor((lb.y0 - kb) / (Za + _a) + 1e-6), qb = Math.ceil((ob - kb) / (Za + _a) - 1e-6), rb, sb, tb, ub;
for (sb = pb; sb < qb; sb++) {
var vb = kb + sb * (Za + _a);
if (_a > 0) hb("junta", lb, lb.u0, lb.u1, vb + Za, vb + Za + _a, 0, gb, ab - gb);
for (rb = mb; rb < nb; rb++) {
var wb = jb.u0 + rb * (Ya + _a), xb = ++oa, yb = na.length;
if (_a > 0) hb("junta", lb, wb + Ya, wb + Ya + _a, vb, vb + Za, 0, gb, ab - gb);
for (ub = 0; ub <= cb; ub++) hb("elem", lb, wb, wb + Ya, vb + ub * (fb + $a), vb + ub * (fb + $a) + $a, xb, 0, ab);
for (ub = 0; ub < cb; ub++) for (tb = 0; tb <= bb; tb++) hb("elem", lb, wb + tb * (eb + $a), wb + tb * (eb + $a) + $a, vb + ub * (fb + $a) + $a, vb + (ub + 1) * (fb + $a), xb, 0, ab);
if (db) ib(lb, wb + $a, wb + Ya - $a, vb + $a, vb + Za - $a, xb);
var zb = wb >= lb.u0 - 1e-6 && wb + Ya <= lb.u1 + 1e-6 && vb >= lb.y0 - 1e-6 && vb + Za <= Math.min(S(lb, Math.max(lb.u0, wb)), S(lb, Math.min(lb.u1, wb + Ya))) + 1e-6;
if (na.slice(yb).some(function (Ab) { return Ab.g === "elem"; })) na[na.length - 1].bloco = zb ? "inteiro" : "cortado";
}
}
});
});
function ib(jb, kb, lb, mb, nb, ob) {
var pb = Math.max(1, b(la.aletas, 4)), qb = (nb - mb) / pb, rb = Math.min($a * 0.6, qb * 0.4), sb, tb = Math.max(kb, jb.u0), ub = Math.min(lb, jb.u1);
if (ub - tb < l) return;
for (sb = 0; sb < pb; sb++) {
var vb = mb + sb * qb, wb = vb + qb - rb;
if (wb + rb > Math.min(S(jb, tb), S(jb, ub)) || vb < jb.y0) continue;
na.push({ g: "elem", n: ob, u0: tb, u1: ub, s: [[sa(0), vb], [sa(ab), wb], [sa(ab), wb + rb], [sa(0), vb + rb]] });
}
}
}
function Xa() { return { ok: na.length > 0, itens: na, passoReal: ra, fech: la, paineis: ma }; }
}
function W(ja) { var ka = 0, la, ma; for (la = 0; la < ja.length; la++) { ma = (la + 1) % ja.length; ka += ja[la][0] * ja[ma][1] - ja[ma][0] * ja[la][1]; } return Math.abs(ka) / 2; }
function X(ja) { var ka = 0, la, ma; for (la = 0; la < ja.length; la++) { ma = (la + 1) % ja.length; ka += Math.sqrt(Math.pow(ja[la][0] - ja[ma][0], 2) + Math.pow(ja[la][1] - ja[ma][1], 2)); } return ka; }
function Y(ja) {
if (ja.s) { var ka = ja.u1 - ja.u0; return { comp: ka, vol: W(ja.s) * ka, per: X(ja.s) }; }
var la = 0, ma; for (ma = 0; ma < 4; ma++) la += (ja.yt[ma] - (Array.isArray(ja.y0) ? ja.y0[ma] : ja.y0)) / 4;
return { comp: la, vol: W(ja.q) * la, per: X(ja.q) };
}
function Z(ja, ka) {
var la = V(ja, ka); if (!la) return null;
var ma = la.fech, na = {}, oa = {}, pa = {}, qa = { area: 0, pecas: 0, metros: 0, travessas: 0, metrosTravessa: 0, metrosMoldura: 0, volume: 0, volumeMadeira: 0, areaPintura: 0, blocos: 0, blocosCortados: 0, passoReal: e(la.passoReal) };
_(ja, ka).forEach(function (ua) { qa.area += ua; });
la.itens.forEach(function (ua) {
var va = Y(ua);
if (ua.g === "elem") {
if (ua.bloco) { if (ua.bloco === "inteiro") qa.blocos++; else qa.blocosCortados++; }
if (ma.el === "cobogo") { qa.volume += va.vol; return; }
var wa = na[ua.n] !== ua.n + "|" + (ua.u0 != null ? f(ua.u0) : "p"); if (ua.u0 != null ? wa : !na[ua.n]) { qa.metros += va.comp; if (!na[ua.n]) qa.pecas++; na[ua.n] = ua.n + "|" + (ua.u0 != null ? f(ua.u0) : "p"); }
} else if (ua.g === "trav") { qa.metrosTravessa += va.comp; if (!oa[ua.n]) { oa[ua.n] = 1; qa.travessas++; } qa.volume += va.vol; qa.areaPintura += va.per * va.comp; }
else if (ua.g === "mold") {
var xa = Math.abs(ua.q[1][0] - ua.q[0][0]) > va.comp; qa.metrosMoldura += xa ? Math.abs(ua.q[1][0] - ua.q[0][0]) : va.comp; qa.volume += va.vol; pa[ua.n] = 1;
}
});
if (ma.el !== "cobogo") {
var ra = b(ma.larg) / 1000, sa = b(ma.prof) / 1000, ta = ra * sa;
if (b(ma.chapa) > 0) ta = (ra + 2 * sa) * b(ma.chapa) / 1000;
else if (b(ma.chapaPlana) > 0 || ma.oco) ta = 0;
qa.volume += ta * qa.metros;
qa.areaPintura += 2 * (ra + sa) * qa.metros;
if (b(ma.kgm) > 0 && !ma.editado) qa.massa = e(b(ma.kgm) * qa.metros);
else if (b(ma.kgm2) > 0 && !ma.editado) qa.massa = e(b(ma.kgm2) * qa.area);
if (n(ma.cor).madeira && !ma.composto) qa.volumeMadeira = qa.volume;
if (!n(ma.cor).madeira || ma.composto) qa.areaPintura = 0;
} else qa.areaPintura = 0;
["area", "metros", "metrosTravessa", "metrosMoldura", "areaPintura"].forEach(function (ua) { qa[ua] = e(qa[ua]); });
qa.volume = f(qa.volume); qa.volumeMadeira = f(qa.volumeMadeira);
qa.comp = I(ma); qa.insumo = J(ma); qa.descricao = L(ma);
qa.termos = ma.el === "cobogo" ? ["cobogo"] : ma.familia === "Brise" ? ["brise"] : n(ma.cor).madeira && !ma.composto ? ["ripa", "madeira"] : null;
qa.avisos = $(ja, la);
return qa;
}
function _(ja, ka) { return R(ja, ka).map(function (la) { return (la.u1 - la.u0) * ((S(la, la.u0) + S(la, la.u1)) / 2 - la.y0); }); }
function $(ja, ka) {
var la = ka.fech, ma = [];
if (la.vaoMax && (la.sentido === "v" || la.sentido === "h")) {
var na = b(la.vaoMax[la.sentido]), oa = 0; ka.itens.forEach(function (pa) { if (pa.g === "elem") oa = Math.max(oa, Y(pa).comp); });
if (na > 0 && oa > na + 1e-6) ma.push("Peça com " + g(oa) + " m: o catálogo limita a " + g(na) + " m " + (la.sentido === "v" ? "em pé" : "deitada") + ". Divida o painel ou ponha apoio no meio.");
}
return ma;
}
var aa = [[0, 1, 2, 3], [4, 7, 6, 5], [0, 4, 5, 1], [1, 5, 6, 2], [2, 6, 7, 3], [3, 7, 4, 0]];
function ba(ja) {
if (ja.arco && j()) { var ka = j().modelo(ja); return ka.pt; }
var la = b(ja.cx), ma = b(ja.cz), na = Math.cos(b(ja.rotY)), oa = Math.sin(b(ja.rotY));
return function (pa, qa) { return [la + pa * na + qa * oa, ma - pa * oa + qa * na]; };
}
function ca(ja, ka) {
var la = [], ma, na;
if (ja.s) { [ja.u0, ja.u1].forEach(function (oa) { for (ma = 0; ma < 4; ma++) { na = ka(oa, ja.s[ma][0]); la.push([na[0], ja.s[ma][1], na[1]]); } }); return la; }
for (ma = 0; ma < 4; ma++) { na = ka(ja.q[ma][0], ja.q[ma][1]); la.push([na[0], Array.isArray(ja.y0) ? ja.y0[ma] : ja.y0, na[1]]); }
for (ma = 0; ma < 4; ma++) { na = ka(ja.q[ma][0], ja.q[ma][1]); la.push([na[0], ja.yt[ma], na[1]]); }
return la;
}
function da(ja) {
var ka = [0, 0, 0], la = [];
ja.forEach(function (ma) { ka[0] += ma[0] / 8; ka[1] += ma[1] / 8; ka[2] += ma[2] / 8; });
aa.forEach(function (ma) {
var na = ja[ma[0]], oa = ja[ma[1]], pa = ja[ma[2]], qa = ja[ma[3]];
var ra = pa[0] - na[0], sa = pa[1] - na[1], ta = pa[2] - na[2], ua = qa[0] - oa[0], va = qa[1] - oa[1], wa = qa[2] - oa[2];
var xa = sa * wa - ta * va, ya = ta * ua - ra * wa, za = ra * va - sa * ua, Aa = Math.sqrt(xa * xa + ya * ya + za * za); if (Aa < 1e-12) return;
xa /= Aa; ya /= Aa; za /= Aa;
var Ba = (na[0] + oa[0] + pa[0] + qa[0]) / 4 - ka[0], Ca = (na[1] + oa[1] + pa[1] + qa[1]) / 4 - ka[1], Da = (na[2] + oa[2] + pa[2] + qa[2]) / 4 - ka[2];
var Ea = [na, oa, pa, qa]; if (Ba * xa + Ca * ya + Da * za < 0) { xa = -xa; ya = -ya; za = -za; Ea = [na, qa, pa, oa]; }
Ea.n = [xa, ya, za]; la.push(Ea);
});
return la;
}
function ea(ja, ka) {
var la = V(ja, ka); if (!la) return null;
var ma = ba(ja), na = {}, oa = la.fech.el !== "cobogo";
la.itens.forEach(function (pa) {
var qa = pa.s && oa && pa.g !== "mold" ? pa.g + "H" : pa.g, ra = na[qa] || (na[qa] = { pos: [], nor: [], idx: [] });
da(ca(pa, ma)).forEach(function (sa) {
var ta = ra.pos.length / 3, ua = sa.n; sa.forEach(function (va) { ra.pos.push(va[0], va[1], va[2]); ra.nor.push(ua[0], ua[1], ua[2]); });
ra.idx.push(ta, ta + 1, ta + 2, ta, ta + 2, ta + 3);
});
});
return { grupos: na, pecas: la };
}
function fa(ja, ka) {
var la = V(ja, ka); if (!la) return null;
var ma = ba(ja);
return la.itens.map(function (na) { return { g: na.g, faces: da(ca(na, ma)) }; });
}
function ga(ja, ka, la) {
var ma = V(ja, ka), na = ba(ja), oa = []; if (!ma) return oa;
ma.itens.forEach(function (pa) {
if (pa.s) {
var qa = pa.s.map(function (va) { return va[1]; }), ra = pa.s.map(function (va) { return va[0]; });
if (la < Math.min.apply(null, qa) || la > Math.max.apply(null, qa)) return;
var sa = Math.min.apply(null, ra), ta = Math.max.apply(null, ra);
oa.push({ g: pa.g, pts: [na(pa.u0, sa), na(pa.u1, sa), na(pa.u1, ta), na(pa.u0, ta)] }); return;
}
var ua = Array.isArray(pa.y0) ? Math.min.apply(null, pa.y0) : pa.y0; if (la < ua || la > Math.max.apply(null, pa.yt)) return;
oa.push({ g: pa.g, pts: pa.q.map(function (va) { return na(va[0], va[1]); }) });
});
return oa;
}
function ha(ja, ka) {
return JSON.stringify([ja.cx, ja.cy, ja.cz, ja.rotY, ja.comprimento, ja.altura, ja.espessura, ja.arco || 0, ja.inverterFaces ? 1 : 0, ja.uniao ? [ja.uniao.ini, ja.uniao.fim, ja.uniao.cruz] : 0, ja.topo, ja.fechPilares || 0, ja.tipoParede.fech,
c(ka).map(function (la) { return [la.x0, la.x1, la.y0, la.y1]; })]);
}
var ia = {
GRUPO: k, TIPOS: A, MATERIAIS: m, material: n,
eh: C, fechDe: B, espessura: E, ocupa: D, campos: F, ler: G, trocar: H, foto: N, fotoDe: O,
descricao: L, pendencias: K, codigo: I, insumo: J,
superficies: P, pilares: Q, paineis: R, distribuir: T,
pecas: V, resumo: Z, malha: ea, solidos: fa, planta: ga, chave: ha, medirItem: Y
};
ia.registrar = function (ja) {
if (!ja || !ja.TIPOS || !ja.NUCLEOS) return false;
Object.keys(A).forEach(function (ka) {
var la = A[ka], ma = la.fech, na = ma.el === "cobogo" ? "fech_cobogo" : ma.familia === "Brise" ? "fech_brise" : "fech_ripado";
if (!ja.NUCLEOS[na]) ja.NUCLEOS[na] = { rotulo: ma.el === "cobogo" ? "Cobogó" : ma.familia === "Brise" ? "Brise" : "Ripado", e: E(ma), familia: "fechamento", tipo: "fechamento", peso: 0, fonte: "" };
ja.TIPOS[ka] = { rotulo: la.rotulo, funcao: "vedacao", nucleo: na, dentro: [], fora: [], espessuraNucleo: E(ma), grupoLista: k, interna: true, fech: d(ma), nota: (ma.fonte ? "Medidas: " + ma.fonte + ". " : "") + (K(ma).length ? "Pendente: " + K(ma).join("; ") + "." : "") };
});
return true;
};
a.BimFechamento = ia;
if (a.AlvTipos) ia.registrar(a.AlvTipos);
if (typeof module !== "undefined" && module.exports) module.exports = ia;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
