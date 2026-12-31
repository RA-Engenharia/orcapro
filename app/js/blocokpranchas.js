/*RA:30258cd264051a3bed830c6b71f92985:1fce78fc64840ae057292f57aee43de1*/
(function (a, b) {
if (typeof module !== "undefined" && module.exports) module.exports = b(require("./prancha.js"), require("./blocokexec.js"), require("./blocokfabrica.js"), require("./blocokmarca.js"));
else a.BlocokPranchas = b(a.Prancha, a.BlocokExec, a.BlocokFabrica, a.BlocokMarca);
})(typeof self !== "undefined" ? self : this, function (a, b, c, d) {
"use strict";
var e = {
versao: "blocok-pranchas 2.0 (14/10/2026)",
base: "Padrão RA de Detalhamento v2.4 (visual TQS, carimbo RA intocado) + leiaute das pranchas da metálica",
fonte: "RomanS, ISOCPEUR, Arial, Helvetica, sans-serif",
formato: "A1",
formatos: ["A3", "A2", "A1"],
layers: {
"EST-FORMA-VISTA": { aci: 92, pena: 0.25, lt: null, uso: "contorno da peça (concreto/face em vista) — JSON" },
"EST-FORMA-CORTE": { aci: 200, pena: 0.50, lt: null, uso: "concreto cortado: faixas de reforço, seções dos detalhes — JSON" },
"EST-HACHURA": { aci: 9, pena: 0.09, lt: null, uso: "hachura ANSI31 — JSON" },
"EST-OCULTA": { aci: 42, pena: 0.18, lt: "TRACEJADO", uso: "vãos (arestas ocultas/projeções) — JSON" },
"EST-COTA": { aci: 1, pena: 0.13, lt: null, uso: "cotas e linhas de chamada — JSON" },
"EST-EIXO": { aci: 1, pena: 0.13, lt: "TRACO-PONTO", uso: "eixos — JSON" },
"EST-TEXTO": { aci: 7, pena: 0.25, lt: null, uso: "textos e notas — JSON" },
"EST-TITULO": { aci: 150, pena: 0.35, lt: null, uso: "títulos dos desenhos — JSON" },
"EST-TABELA": { aci: 7, pena: 0.25, lt: null, uso: "tabelas — JSON" },
"EST-ARM-TEXTO": { aci: 42, pena: 0.18, lt: null, uso: "notação das barras (letra monolinha) — JSON" },
"EST-ARM-LONG": { aci: 30, pena: 0.60, lt: null, uso: "barra longitudinal/grampo (a mais grossa do desenho) — JSON" },
"EST-ARM-ESTRIBO": { aci: 150, pena: 0.35, lt: null, uso: "estribos — JSON" },
"EST-ARM-SECAO": { aci: 200, pena: 0.50, lt: null, uso: "barra em seção (ponto cheio) — JSON" },
"EST-ARM-CHAMADA": { aci: 1, pena: 0.13, lt: null, uso: "chamadas das posições — JSON" },
"EST-CONTEXTO": { aci: 8, pena: 0.13, lt: null, uso: "contexto (EPS, laje) — JSON" },
"EST-LINHA-FINA": { aci: 42, pena: 0.18, lt: null, uso: "linhas finas secundárias — JSON" },
"BLK-NUM": { aci: 42, pena: 0.18, lt: null, uso: "CRIADO: código/dimensões da peça (mesma pena de EST-ARM-TEXTO)" },
"BLK-EPS": { aci: 8, pena: 0.13, lt: null, uso: "CRIADO: núcleo de EPS nos detalhes (cinza de contexto, pena 0,13)" },
"BLK-TRATAMENTO": { aci: 150, pena: 0.35, lt: null, uso: "CRIADO: camadas do tratamento de junta (mesma pena de estribo)" },
"BLK-PENDENTE": { aci: 1, pena: 0.25, lt: null, uso: "CRIADO: texto de pendência [a definir], em vermelho (como a metálica)" },
"BLK-MOLDURA": { aci: 7, pena: 0.50, lt: null, uso: "CRIADO: moldura e linha da coluna (MET-MOLDURA da metálica, 0,5)" },
"BLK-MARCA-MARINHO": { aci: 158, pena: 0.50, lt: null, marca: "marinho", uso: "CRIADO: modelo Blocok — faixa da coluna" },
"BLK-MARCA-AZUL": { aci: 161, pena: 0.35, lt: null, marca: "azul", uso: "CRIADO: modelo Blocok — faixa de título e cabeçalho das tabelas" },
"BLK-MARCA-DOURADO": { aci: 43, pena: 0.35, lt: null, marca: "dourado", uso: "CRIADO: modelo Blocok — filete sob as faixas" },
"BLK-MARCA-TEXTO": { aci: 7, pena: 0.25, lt: null, uso: "CRIADO: modelo Blocok — texto branco sobre a faixa" },
"BLK-FAB-COMUM": { aci: 9, pena: 0.13, lt: null, hex: "#F1F3F5", uso: "CRIADO: peça comum (legenda de fabricação)" },
"BLK-FAB-REC": { aci: 51, pena: 0.13, lt: null, hex: "#FFF1B8", uso: "CRIADO: peça recortada no tamanho" },
"BLK-FAB-PIL": { aci: 82, pena: 0.13, lt: null, hex: "#C3E6C3", uso: "CRIADO: peça F de pilarete" },
"BLK-FAB-VER": { aci: 32, pena: 0.13, lt: null, hex: "#FBD5A8", uso: "CRIADO: peça F de verga" },
"BLK-FAB-CVE": { aci: 221, pena: 0.13, lt: null, hex: "#F7C6DE", uso: "CRIADO: peça F de contraverga" },
"BLK-FAB-CIN": { aci: 202, pena: 0.13, lt: null, hex: "#D8CCF4", uso: "CRIADO: peça F de cinta" },
"BLK-FAB-ENC": { aci: 132, pena: 0.13, lt: null, hex: "#BDE9E9", uso: "CRIADO: peça F de enchimento" },
"BLK-FAB-ELE": { aci: 150, pena: 0.13, lt: null, hex: "#BCD8F8", uso: "CRIADO: peça E elétrica" },
"BLK-FAB-JAN-PIL": { aci: 82, pena: 0.13, lt: null, hex: "#2F9E44", uso: "CRIADO: recorte do pilarete (faixa forte)" },
"BLK-FAB-JAN-VER": { aci: 30, pena: 0.13, lt: null, hex: "#E8590C", uso: "CRIADO: recorte da verga" },
"BLK-FAB-JAN-CVE": { aci: 220, pena: 0.13, lt: null, hex: "#C2255C", uso: "CRIADO: recorte da contraverga" },
"BLK-FAB-JAN-CIN": { aci: 200, pena: 0.13, lt: null, hex: "#6741D9", uso: "CRIADO: recorte da cinta" },
"BLK-FAB-JAN-ENC": { aci: 130, pena: 0.13, lt: null, hex: "#0C8599", uso: "CRIADO: recorte do enchimento" },
"BLK-FAB-ELE-LIN": { aci: 150, pena: 0.35, lt: null, hex: "#1971C2", uso: "CRIADO: eletroduto e caixa embutidos" }
},
textos: {
titulo: 4.2,
escala: 3.0,
nota: 2.5, cota: 2.5, tabela: 2.5, notacao: 2.5,
cabecalho: 3.1,
quadro: 7.5,
trecho: 2.1,
letraCorte: 3.4,
minimo: 1.8
},
cotas: { pontoRaio: 0.55, extensaoAlem: 1.5, afastamento: 1, textoFolga: 0.8 },
hachuras: { espaco: 2.0, fino: 1.0 },
escalas: {
paginacao: [20, 25],
paginacaoReserva: [50],
planta: [50, 100, 200],
detalhe: "1:2 (corte da peça), 1:5 (verga, cinta, pilarete, junta, encunhamento), 1:10 (canto, T)"
},
tabelas: {
aco: ["AÇO", "POS", "BIT (mm)", "QUANT", "COMPR UNIT (cm)", "COMPR TOTAL (cm)", "PESO (kg)"],
resumo: ["AÇO", "BIT (mm)", "COMPR (m)", "PESO (kg)"],
acoCodigo: "50A = CA-50; 60B = CA-60 (JSON tabelas.aco_codigo). Bitola 5,0 = 60B (NBR 7480: φ5 só existe em CA-60); demais = 50A (CRIADO, ver pendência)",
grade: "tabela com grade (célula fechada) e cabeçalho em 3,1 mm, como as tabelas da metálica"
},
tiposPeca: {
inteira: { cod: "", nome: "inteira" }, meia: { cod: "M", nome: "meia" },
recorte: { cod: "R", nome: "recorte" }, "recorte-L": { cod: "L", nome: "recorte em L" }
},
folha: {
margens: "20/10/10/10 mm (carimbo RA, js/prancha.js)",
organizacao: "CRIADO (14/10/2026): formato escolhido pelo conteúdo de cada folha (o menor de A3/A2/A1 em que tudo cabe na " +
"escala do padrão, com as notas inteiras na coluna); conteúdo centrado na área de desenho, em grade alinhada, respiro " +
"mínimo de 15 mm entre desenhos (Padrão RA); título do desenho e escala abaixo dele no canto superior esquerdo de cada " +
"desenho; coluna da direita com LEGENDA, NOTAS e NORMAS encostadas no carimbo (como a metálica).",
respiro: 15
}
};
var f = {
ra: { id: "ra", nome: "RA (padrão)", moldura: "#000", destaque: "#00406A", rotulo: "#444", cabecalho: null, sistema: "" },
blocok: { id: "blocok", nome: "Blocok", moldura: "#001B2D", destaque: "#5171FD", rotulo: "#001B2D", cabecalho: "azul", sistema: "SISTEMA BLOCOK",
cores: { marinho: "#001B2D", azul: "#5171FD", azulLogo: "#3AA7E0", azulClaro: "#66BAE6", dourado: "#C2994A", verde: null },
fontes: {
marinho: "banner-principal.png do site (cor dominante do fundo)",
azul: "logo da Blocok (logo-preta.png) = classe .bg-blue-300/.text-blue-300 do CSS do site, rgb(81 113 253)",
azulLogo: "logo da Blocok (segundo azul)",
azulClaro: "logo da Blocok = classe .bg-blue-100 do CSS do site, rgb(102 186 230)",
dourado: "selo ensaios/lg-origi.png do site",
verde: "PENDENTE: a faixa verde não aparece no CSS nem nas imagens do site; sem o hex oficial, não entra"
} }
};
var g = "#c00000", h = "#000";
function i(Gb, Hb) { var Ib = +Gb; return isFinite(Ib) ? Ib : (Hb == null ? 0 : Hb); }
function j(Gb) { return Array.isArray(Gb) ? Gb : []; }
function k(Gb) { return Gb == null ? "" : String(Gb); }
function l(Gb) { return Math.round(Gb * 100) / 100; }
function m(Gb) { return (Gb < 10 ? "0" : "") + Gb; }
function n(Gb) { return k(Gb).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function o(Gb, Hb) {
var Ib = i(Gb).toFixed(Hb == null ? 2 : Hb), Jb = Ib.split("."), Kb = Jb[0], Lb = Kb.charAt(0) === "-";
if (Lb) Kb = Kb.slice(1);
Kb = Kb.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (Lb ? "-" : "") + Kb + (Jb[1] ? "," + Jb[1] : "");
}
function p(Gb) { var Hb = Math.round(i(Gb) * 1000) / 10; return String(Hb).replace(".", ","); }
function q(Gb) { return o(Gb, 2); }
var r = [751,366,506,751,716,891,926,366,506,506,576,926,366,926,366,786,716,716,716,716,716,716,716,716,716,716,366,366,856,926,856,646,
1015,667,891,891,751,681,646,778,821,296,576,786,576,856,786,786,751,786,751,716,611,786,667,944,716,667,716,436,786,436,786,891,366,681,
681,646,681,646,436,681,681,296,366,611,296,1066,681,681,681,681,471,611,436,681,576,786,611,576,611,506,296,506,891,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,751,471,646,646,556,786,260,716,333,737,471,646,584,926,737,552,400,926,385,333,333,716,537,
333,333,333,471,646,996,996,834,646,667,667,667,667,667,667,1000,891,681,681,681,681,296,296,296,296,751,786,778,778,778,786,786,584,786,
786,786,786,786,667,751,646,681,681,681,681,681,681,889,646,646,646,646,646,401,401,401,401,681,681,681,681,681,681,681,646,716,681,681,
681,681,576,681,576];
function s(Gb, Hb) {
Gb = k(Gb); var Ib = 0;
for (var Jb = 0; Jb < Gb.length; Jb++) {
var Kb = Gb.charCodeAt(Jb), Lb = Kb >= 32 && Kb < 256 ? r[Kb - 32] : 0;
if (!Lb) Lb = (Kb === 8212 || Kb === 8230 || Kb === 8594) ? 1000 : 760;
Ib += Lb;
}
return Ib / 1000 * Hb * 1.04;
}
function t() { var Gb = new Date(); return m(Gb.getDate()) + "/" + m(Gb.getMonth() + 1) + "/" + Gb.getFullYear(); }
function u(Gb) {
if (Gb instanceof Date && !isNaN(Gb.getTime())) return m(Gb.getDate()) + "/" + m(Gb.getMonth() + 1) + "/" + Gb.getFullYear();
var Hb = k(Gb).trim(), Ib = /^(\d{4})-(\d{2})-(\d{2})/.exec(Hb);
if (Ib) return Ib[3] + "/" + Ib[2] + "/" + Ib[1];
if (/^\d{2}\/\d{2}\/\d{4}$/.test(Hb)) return Hb;
return t();
}
function v(Gb) { return /\[[^\]]+\]/.test(k(Gb)); }
function w(Gb) { return e.layers[Gb] || e.layers["EST-TEXTO"]; }
function x(Gb) { this.e = []; this.cx = []; this.cs = []; this.keep = []; this.n = 0; this.modelo = Gb || f.ra; this.zona = "corpo"; }
var y = x.prototype;
y.add = function (Gb) { this.e.push(Gb); return Gb; };
y.linha = function (Gb, Hb, Ib, Jb, Kb, Lb) {
if (Math.abs(Gb - Ib) < 1e-6 && Math.abs(Hb - Jb) < 1e-6) return;
this.add({ t: "L", c: Kb, p: [l(Gb), l(Hb), l(Ib), l(Jb)], lt: Lb || null });
};
y.poli = function (Gb, Hb, Ib, Jb) { this.add({ t: "P", c: Hb, pts: Gb.map(function (Kb) { return [l(Kb[0]), l(Kb[1])]; }), f: !!Ib, lt: Jb || null }); };
y.ret = function (Gb, Hb, Ib, Jb, Kb, Lb) { this.poli([[Gb, Hb], [Gb + Ib, Hb], [Gb + Ib, Hb + Jb], [Gb, Hb + Jb]], Kb, true, Lb); };
y.circ = function (Gb, Hb, Ib, Jb, Kb) { this.add({ t: "C", c: Jb, x: l(Gb), y: l(Hb), r: l(Ib * 100) / 100, cheio: !!Kb }); };
y.hach = function (Gb, Hb, Ib) { this.add({ t: "H", c: Hb || "EST-HACHURA", pts: Gb.map(function (Jb) { return [l(Jb[0]), l(Jb[1])]; }), esp: Ib || e.hachuras.espaco }); };
y.hachRet = function (Gb, Hb, Ib, Jb, Kb) { if (Ib > 0.2 && Jb > 0.2) this.hach([[Gb, Hb], [Gb + Ib, Hb], [Gb + Ib, Hb + Jb], [Gb, Hb + Jb]], "EST-HACHURA", Kb); };
y.fundo = function (Gb, Hb, Ib, Jb, Kb) { this.add({ t: "F", c: Kb, x: l(Gb), y: l(Hb), w: l(Ib), h: l(Jb) }); };
y.fundoPoli = function (Gb, Hb) { this.add({ t: "FP", c: Hb, pts: Gb.map(function (Ib) { return [l(Ib[0]), l(Ib[1])]; }) }); };
y.imagem = function (Gb, Hb, Ib, Jb, Kb, Lb) { this.add({ t: "I", c: "EST-TEXTO", href: Gb, x: l(Hb), y: l(Ib), w: l(Jb), h: l(Kb), op: Lb == null ? 1 : Lb }); };
function z(Gb, Hb, Ib, Jb, Kb, Lb) {
var Mb = s(Ib, Jb);
if (!Lb) { var Nb = Kb === "C" ? Gb - Mb / 2 : (Kb === "D" ? Gb - Mb : Gb); return { x0: Nb, x1: Nb + Mb, y0: Hb - 0.8 * Jb, y1: Hb + 0.25 * Jb }; }
var Ob = Kb === "C" ? Hb - Mb / 2 : (Kb === "D" ? Hb : Hb - Mb);
return { x0: Gb - 0.8 * Jb, x1: Gb + 0.25 * Jb, y0: Ob, y1: Ob + Mb };
}
y.texto = function (Gb, Hb, Ib, Jb, Kb, Lb) {
Lb = Lb || {}; Ib = k(Ib); if (!Ib.trim()) return null;
var Mb = Lb.al || "E", Nb = Lb.ang ? 90 : 0, Ob = z(Gb, Hb, Ib, Jb, Mb, Nb), Pb = !Lb.cor && v(Ib);
this.add({ t: "T", c: Pb ? "BLK-PENDENTE" : (Kb || "EST-TEXTO"), x: l(Gb), y: l(Hb), s: Ib, h: Jb, al: Mb, ang: Nb, w: s(Ib, Jb),
cor: Lb.cor || (Pb ? g : null), peso: Lb.peso != null ? Lb.peso : null });
Ob.s = Ib; Ob.g = Lb.g || null; Ob.zona = Lb.zona || this.zona; Ob.cel = Lb.cel || null; this.cx.push(Ob);
return Ob;
};
y.seg = function (Gb, Hb, Ib, Jb, Kb) { this.cs.push({ x1: Gb, y1: Hb, x2: Ib, y2: Jb, g: Kb || null }); };
y.novoGrupo = function (Gb) { return (Gb || "g") + (++this.n); };
y.ponto = function (Gb, Hb) { this.circ(Gb, Hb, e.cotas.pontoRaio, "EST-COTA", true); };
y.cotaH = function (Gb, Hb, Ib, Jb, Kb, Lb, Mb) {
Mb = Mb || {}; var Nb = e.cotas, Ob = e.textos.cota; Lb = Lb || this.novoGrupo("c");
var Pb = Ib >= Jb ? 1 : -1;
if (!Mb.semExt) {
this.linha(Gb, Jb + Pb * Nb.afastamento, Gb, Ib + Pb * Nb.extensaoAlem, "EST-COTA"); this.seg(Gb, Jb + Pb * Nb.afastamento, Gb, Ib + Pb * Nb.extensaoAlem, Lb);
this.linha(Hb, Jb + Pb * Nb.afastamento, Hb, Ib + Pb * Nb.extensaoAlem, "EST-COTA"); this.seg(Hb, Jb + Pb * Nb.afastamento, Hb, Ib + Pb * Nb.extensaoAlem, Lb);
}
this.linha(Gb, Ib, Hb, Ib, "EST-COTA"); this.seg(Gb, Ib, Hb, Ib, Lb);
this.ponto(Gb, Ib); this.ponto(Hb, Ib);
if (Kb) {
var Qb = Ib - Nb.textoFolga, Rb = s(Kb, Ob);
if (Rb <= Math.abs(Hb - Gb) - 1) this.texto((Gb + Hb) / 2, Qb, Kb, Ob, "EST-COTA", { al: "C", g: Lb });
else this.texto((Gb + Hb) / 2 + Ob * 0.3, Ib - Nb.textoFolga - 0.1, Kb, Ob, "EST-COTA", { al: "E", ang: 90, g: Lb });
}
return Lb;
};
y.cotaV = function (Gb, Hb, Ib, Jb, Kb, Lb, Mb) {
Mb = Mb || {}; var Nb = e.cotas, Ob = e.textos.cota; Lb = Lb || this.novoGrupo("c");
var Pb = Ib >= Jb ? 1 : -1;
if (!Mb.semExt) {
this.linha(Jb + Pb * Nb.afastamento, Gb, Ib + Pb * Nb.extensaoAlem, Gb, "EST-COTA"); this.seg(Jb + Pb * Nb.afastamento, Gb, Ib + Pb * Nb.extensaoAlem, Gb, Lb);
this.linha(Jb + Pb * Nb.afastamento, Hb, Ib + Pb * Nb.extensaoAlem, Hb, "EST-COTA"); this.seg(Jb + Pb * Nb.afastamento, Hb, Ib + Pb * Nb.extensaoAlem, Hb, Lb);
}
this.linha(Ib, Gb, Ib, Hb, "EST-COTA"); this.seg(Ib, Gb, Ib, Hb, Lb);
this.ponto(Ib, Gb); this.ponto(Ib, Hb);
if (Kb) this.texto(Ib - Nb.textoFolga, (Gb + Hb) / 2, Kb, Ob, "EST-COTA", { al: "C", ang: 90, g: Lb });
return Lb;
};
y.rotulo = function (Gb, Hb, Ib, Jb, Kb, Lb) {
Lb = Lb || {}; Ib = k(Ib); var Mb = this, Nb = Lb.dists || [5, 8, 12, 17, 23, 30, 40, 52, 66, 85, 110, 140, 170], Ob = (Lb.angs || []).concat([0, 180, -90, 90, -45, -135, 45, 135, -20, 200, -70, 70, -110, 110]), Pb = this.limite;
var Qb = this.novoGrupo("r"), Rb = 0.8;
function Sb(cc, dc, ec, fc, gc) {
var hc = { x0: cc.x0 - Rb, x1: cc.x1 + Rb, y0: cc.y0 - Rb, y1: cc.y1 + Rb }, ic;
for (ic = 0; ic < Mb.cx.length; ic++) if (A(hc, Mb.cx[ic], 0)) return false;
for (ic = 0; ic < Mb.cs.length; ic++) if (C(Mb.cs[ic], hc, 0)) return false;
for (ic = 0; ic < Mb.keep.length; ic++) if (A(cc, Mb.keep[ic], 0)) return false;
for (ic = 0; ic < Mb.cx.length; ic++) if (C({ x1: dc, y1: ec, x2: fc, y2: gc }, Mb.cx[ic], 0.1)) return false;
return true;
}
for (var Tb = 0; Tb < Nb.length; Tb++) for (var Ub = 0; Ub < Ob.length; Ub++) {
var Vb = Ob[Ub] * Math.PI / 180, Wb = Nb[Tb], Xb = Gb + Wb * Math.cos(Vb), Yb = Hb + Wb * Math.sin(Vb), Zb = "C", _b;
if (Math.cos(Vb) > 0.5) { Zb = "E"; } else if (Math.cos(Vb) < -0.5) { Zb = "D"; }
_b = Yb + 0.35 * Jb;
var $b = z(Xb, _b, Ib, Jb, Zb, 0);
if (Pb && ($b.x0 < Pb.x0 + 1 || $b.x1 > Pb.x1 - 1 || $b.y0 < Pb.y0 + 1 || $b.y1 > Pb.y1 - 1)) continue;
var ac = Math.max($b.x0, Math.min($b.x1, Gb)), bc = Math.max($b.y0, Math.min($b.y1, Hb));
if (ac === Gb && bc === Hb) continue;
if (!Sb($b, Gb, Hb, ac, bc)) continue;
this.texto(Xb, _b, Ib, Jb, Kb || "EST-TEXTO", { al: Zb, g: Qb });
this.linha(Gb, Hb, ac, bc, "EST-ARM-CHAMADA"); this.seg(Gb, Hb, ac, bc, Qb); this.circ(Gb, Hb, 0.5, "EST-ARM-CHAMADA", true);
return $b;
}
if (!Lb.silencioso) { this.avisos = this.avisos || []; this.avisos.push("rótulo sem lugar livre: " + Ib); }
return null;
};
y.bbox = function () {
var Gb = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
function Hb(Ib, Jb) { if (Ib < Gb.x0) Gb.x0 = Ib; if (Ib > Gb.x1) Gb.x1 = Ib; if (Jb < Gb.y0) Gb.y0 = Jb; if (Jb > Gb.y1) Gb.y1 = Jb; }
this.e.forEach(function (Ib) {
if (Ib.t === "L") { Hb(Ib.p[0], Ib.p[1]); Hb(Ib.p[2], Ib.p[3]); }
else if (Ib.t === "P" || Ib.t === "H" || Ib.t === "FP") Ib.pts.forEach(function (Jb) { Hb(Jb[0], Jb[1]); });
else if (Ib.t === "C") { Hb(Ib.x - Ib.r, Ib.y - Ib.r); Hb(Ib.x + Ib.r, Ib.y + Ib.r); }
else if (Ib.t === "F" || Ib.t === "I") { Hb(Ib.x, Ib.y); Hb(Ib.x + Ib.w, Ib.y + Ib.h); }
});
this.cx.forEach(function (Ib) { Hb(Ib.x0, Ib.y0); Hb(Ib.x1, Ib.y1); });
if (!isFinite(Gb.x0)) return { x0: 0, y0: 0, x1: 0, y1: 0, w: 0, h: 0 };
Gb.w = Gb.x1 - Gb.x0; Gb.h = Gb.y1 - Gb.y0; return Gb;
};
y.mesclar = function (Gb, Hb, Ib) {
var Jb = this;
function Kb(Lb) { return { x0: Lb.x0 + Hb, x1: Lb.x1 + Hb, y0: Lb.y0 + Ib, y1: Lb.y1 + Ib }; }
Gb.e.forEach(function (Lb) {
var Mb = {}; for (var Nb in Lb) if (Object.prototype.hasOwnProperty.call(Lb, Nb)) Mb[Nb] = Lb[Nb];
if (Mb.t === "L") Mb.p = [l(Lb.p[0] + Hb), l(Lb.p[1] + Ib), l(Lb.p[2] + Hb), l(Lb.p[3] + Ib)];
else if (Mb.t === "P" || Mb.t === "H" || Mb.t === "FP") Mb.pts = Lb.pts.map(function (Ob) { return [l(Ob[0] + Hb), l(Ob[1] + Ib)]; });
else { Mb.x = l(Lb.x + Hb); Mb.y = l(Lb.y + Ib); }
Jb.e.push(Mb);
});
Gb.cx.forEach(function (Lb) { var Mb = Kb(Lb); Mb.s = Lb.s; Mb.g = Lb.g; Mb.zona = Lb.zona; Mb.cel = Lb.cel ? Kb(Lb.cel) : null; Jb.cx.push(Mb); });
Gb.cs.forEach(function (Lb) { Jb.cs.push({ x1: Lb.x1 + Hb, y1: Lb.y1 + Ib, x2: Lb.x2 + Hb, y2: Lb.y2 + Ib, g: Lb.g }); });
Gb.keep.forEach(function (Lb) { Jb.keep.push(Kb(Lb)); });
if (Gb.avisos) { Jb.avisos = (Jb.avisos || []).concat(Gb.avisos); }
};
function A(Gb, Hb, Ib) { Ib = Ib || 0; return Gb.x0 < Hb.x1 - Ib && Gb.x1 > Hb.x0 + Ib && Gb.y0 < Hb.y1 - Ib && Gb.y1 > Hb.y0 + Ib; }
function B(Gb, Hb, Ib) { Ib = Ib || 0; return Gb.x0 >= Hb.x0 - Ib && Gb.x1 <= Hb.x1 + Ib && Gb.y0 >= Hb.y0 - Ib && Gb.y1 <= Hb.y1 + Ib; }
function C(Gb, Hb, Ib) {
Ib = Ib || 0; var Jb = Hb.x0 + Ib, Kb = Hb.x1 - Ib, Lb = Hb.y0 + Ib, Mb = Hb.y1 - Ib; if (Kb <= Jb || Mb <= Lb) return false;
var Nb = Gb.x2 - Gb.x1, Ob = Gb.y2 - Gb.y1, Pb = [-Nb, Nb, -Ob, Ob], Qb = [Gb.x1 - Jb, Kb - Gb.x1, Gb.y1 - Lb, Mb - Gb.y1], Rb = 0, Sb = 1;
for (var Tb = 0; Tb < 4; Tb++) {
if (Math.abs(Pb[Tb]) < 1e-12) { if (Qb[Tb] < 0) return false; }
else { var Ub = Qb[Tb] / Pb[Tb]; if (Pb[Tb] < 0) { if (Ub > Sb) return false; if (Ub > Rb) Rb = Ub; } else { if (Ub < Rb) return false; if (Ub < Sb) Sb = Ub; } }
}
return Sb - Rb > 1e-9;
}
function D(Gb) {
var Hb = Gb.caixasTexto || [], Ib = Gb.segmentosCota || [], Jb = [], Kb, Lb, Mb = 0.3;
for (Kb = 0; Kb < Hb.length; Kb++) for (Lb = Kb + 1; Lb < Hb.length; Lb++) if (A(Hb[Kb], Hb[Lb], 0.1)) Jb.push({ tipo: "texto-texto", a: Hb[Kb].s, b: Hb[Lb].s, x: l(Hb[Kb].x0), y: l(Hb[Kb].y0) });
for (Kb = 0; Kb < Hb.length; Kb++) for (Lb = 0; Lb < Ib.length; Lb++) if ((!Hb[Kb].g || Hb[Kb].g !== Ib[Lb].g) && C(Ib[Lb], Hb[Kb], 0.1)) Jb.push({ tipo: "texto-cota", a: Hb[Kb].s, b: Ib[Lb].g || "cota", x: l(Hb[Kb].x0), y: l(Hb[Kb].y0) });
var Nb = Gb._geo;
if (Nb) {
var Ob = { x0: Nb.area.x, x1: Nb.area.x + Nb.area.w, y0: Nb.area.y, y1: Nb.area.y + Nb.area.h }, Pb = { x0: Nb.coluna.x, x1: Nb.coluna.x + Nb.coluna.w, y0: Nb.coluna.y, y1: Nb.carimbo.y };
var Qb = { x0: Nb.carimbo.x, x1: Nb.carimbo.x + Nb.carimbo.w, y0: Nb.carimbo.y, y1: Nb.carimbo.y + Nb.carimbo.h };
Hb.forEach(function (Sb) {
var Tb = Sb.cel || (Sb.zona === "coluna" ? Pb : Ob), Ub = Sb.cel ? "célula da tabela" : (Sb.zona === "coluna" ? "coluna da direita" : "área de desenho");
if (!B(Sb, Tb, Mb)) Jb.push({ tipo: "fora-da-area", a: Sb.s, b: Ub, x: l(Sb.x0), y: l(Sb.y0) });
});
var Rb = Gb.linhasCarimbo || [];
(Gb.caixasCarimbo || []).forEach(function (Sb) {
if (!B(Sb, Qb, 0.05)) { Jb.push({ tipo: "fora-da-area", a: Sb.s, b: "carimbo", x: l(Sb.x0), y: l(Sb.y0) }); return; }
for (var Tb = 0; Tb < Rb.length; Tb++) if (C(Rb[Tb], Sb, 0.15)) { Jb.push({ tipo: "fora-da-area", a: Sb.s, b: "linha do carimbo", x: l(Sb.x0), y: l(Sb.y0) }); return; }
});
}
return Jb;
}
var E = 0;
var F = { TRACEJADO: "3 1.5", "TRACO-PONTO": "9.6 1.6 0.2 1.6" };
y.svg = function () {
var Gb = [], Hb = {}, Ib = [], Jb = this.modelo;
function Kb(Mb) { var Nb = w(Mb); if (Nb.hex) return Nb.hex; if (Nb.marca) return (Jb.cores && Jb.cores[Nb.marca]) || h; return Nb.aci === 8 ? "#777" : (Nb.aci === 9 ? "#888" : (Nb.aci === 1 && Mb === "BLK-PENDENTE" ? g : h)); }
function Lb(Mb, Nb) { var Ob = w(Mb), Pb = Nb || Ob.lt; return 'stroke="' + Kb(Mb) + '" stroke-width="' + Ob.pena + '" fill="none"' + (Pb && F[Pb] ? ' stroke-dasharray="' + F[Pb] + '"' : ""); }
this.e.forEach(function (Mb) {
if (Mb.t === "L") Gb.push('<line x1="' + Mb.p[0] + '" y1="' + Mb.p[1] + '" x2="' + Mb.p[2] + '" y2="' + Mb.p[3] + '" ' + Lb(Mb.c, Mb.lt) + "/>");
else if (Mb.t === "P") Gb.push('<polyline points="' + Mb.pts.map(function (Zb) { return Zb[0] + "," + Zb[1]; }).join(" ") + (Mb.f ? " " + Mb.pts[0][0] + "," + Mb.pts[0][1] : "") + '" ' + Lb(Mb.c, Mb.lt) + "/>");
else if (Mb.t === "C") Gb.push('<circle cx="' + Mb.x + '" cy="' + Mb.y + '" r="' + Mb.r + '" ' + (Mb.cheio ? 'fill="' + Kb(Mb.c) + '" stroke="none"' : Lb(Mb.c)) + "/>");
else if (Mb.t === "F") Gb.push('<rect x="' + Mb.x + '" y="' + Mb.y + '" width="' + Mb.w + '" height="' + Mb.h + '" fill="' + Kb(Mb.c) + '" stroke="none"/>');
else if (Mb.t === "FP") Gb.push('<polygon points="' + Mb.pts.map(function (Zb) { return Zb[0] + "," + Zb[1]; }).join(" ") + '" fill="' + Kb(Mb.c) + '" stroke="none"/>');
else if (Mb.t === "I") Gb.push('<image href="' + n(Mb.href) + '" x="' + Mb.x + '" y="' + Mb.y + '" width="' + Mb.w + '" height="' + Mb.h + '" preserveAspectRatio="xMidYMid meet"' + (Mb.op < 1 ? ' opacity="' + Mb.op + '"' : "") + "/>");
else if (Mb.t === "H") {
var Nb = Infinity, Ob = -Infinity, Pb = Infinity, Qb = -Infinity, Rb = +Mb.esp || 1, Sb = w("EST-HACHURA").pena, Tb;
Mb.pts.forEach(function (Zb) { Nb = Math.min(Nb, Zb[0]); Ob = Math.max(Ob, Zb[0]); Pb = Math.min(Pb, Zb[0] + Zb[1]); Qb = Math.max(Qb, Zb[0] + Zb[1]); });
var Ub = "hc" + (++E), Vb = "";
for (Tb = Math.floor(Pb / (Rb * Math.SQRT2)); Tb <= Math.ceil(Qb / (Rb * Math.SQRT2)); Tb++) { var Wb = Tb * Rb * Math.SQRT2; Vb += "M" + l(Nb) + " " + l(Wb - Nb) + "L" + l(Ob) + " " + l(Wb - Ob); }
Gb.push('<clipPath id="' + Ub + '"><polygon points="' + Mb.pts.map(function (Zb) { return Zb[0] + "," + Zb[1]; }).join(" ") + '"/></clipPath><path d="' + Vb + '" clip-path="url(#' + Ub + ')" stroke="#555" stroke-width="' + Sb + '" fill="none"/>');
} else if (Mb.t === "T") {
var Xb = Mb.cor || h, Yb = Mb.peso != null ? Mb.peso : Math.round(0.022 * Mb.h * 1000) / 1000;
Gb.push('<text x="' + Mb.x + '" y="' + Mb.y + '" font-size="' + Mb.h + '" fill="' + Xb + '"' + (Yb > 0 ? ' stroke="' + Xb + '" stroke-width="' + Yb + '"' : "") +
(Mb.al === "C" ? ' text-anchor="middle"' : (Mb.al === "D" ? ' text-anchor="end"' : "")) +
(Mb.ang ? ' transform="rotate(-90 ' + Mb.x + " " + Mb.y + ')"' : "") + ">" + n(Mb.s) + "</text>");
}
});
return (Ib.length ? "<defs>" + Ib.join("") + "</defs>" : "") + Gb.join("");
};
var G = 12;
function H(Gb, Hb) { return Hb ? Z(Gb, e.textos.titulo, Hb) : [Gb]; }
function I(Gb, Hb) { return G + (H(Gb, Hb).length - 1) * e.textos.titulo * 1.3; }
function J(Gb, Hb, Ib, Jb, Kb, Lb) {
var Mb = e.textos, Nb = Ib + Mb.titulo * 0.8;
H(Jb, Lb).forEach(function (Ob, Pb) { if (Pb) Nb += Mb.titulo * 1.3; Gb.texto(Hb, Nb, Ob, Mb.titulo, "EST-TITULO", { al: "E", peso: 0.16 }); });
if (Kb) Gb.texto(Hb, Nb + Mb.titulo * 0.25 + 1.4 + Mb.escala * 0.8, Kb, Mb.escala, "EST-TEXTO", { al: "E" });
return I(Jb, Lb);
}
var K = 1.3;
function L(Gb, Hb, Ib) {
Ib = Ib || {}; var Jb = e.textos, Kb = Ib.h || Jb.tabela, Lb = Ib.hc || Jb.cabecalho, Mb = Ib.hl || Math.max(4.4, Kb * 1.85), Nb = Gb.length, Ob = [], Pb;
function Qb(Vb) { return Array.isArray(Vb) ? Vb : [Vb]; }
for (Pb = 0; Pb < Nb; Pb++) {
var Rb = 0; Qb(Gb[Pb]).forEach(function (Vb) { Rb = Math.max(Rb, s(Vb, Lb)); });
Hb.forEach(function (Vb) { var Wb = Array.isArray(Vb) ? Vb[Pb] : (Vb && Vb.total ? Vb.total[Pb] : null); if (Wb != null) Rb = Math.max(Rb, s(Wb, Kb)); });
Ob.push(Rb + 2 * K);
}
if (Ib.larguras) Ib.larguras.forEach(function (Vb, Wb) { if (Vb) Ob[Wb] = Math.max(Ob[Wb], Vb); });
var Sb = Ob.reduce(function (Vb, Wb) { return Vb + Wb; }, 0);
Hb.forEach(function (Vb) { if (Vb && Vb.titulo) { var Wb = s(Vb.titulo, Kb) + 2 * K; if (Wb > Sb) { Ob[Nb - 1] += Wb - Sb; Sb = Wb; } } });
var Tb = Gb.reduce(function (Vb, Wb) { return Math.max(Vb, Qb(Wb).length); }, 1), Ub = Tb * Lb * 1.3 + 2.4;
return { w: Sb, h: Ub + Hb.length * Mb, cw: Ob, hCab: Ub, hl: Mb, h0: Kb, hc: Lb, nHc: Tb };
}
function M(Gb, Hb, Ib, Jb, Kb, Lb) {
Lb = Lb || {}; var Mb = L(Jb, Kb, Lb), Nb = Mb.cw, Ob = Jb.length, Pb = Lb.al || [], Qb = "EST-TABELA", Rb, Sb = Gb.modelo;
var Tb = Mb.h0, Ub = Mb.hc, Vb = Mb.hl, Wb = Mb.w, Xb = Mb.hCab, Yb = [Hb];
for (Rb = 0; Rb < Ob; Rb++) Yb.push(Yb[Rb] + Nb[Rb]);
function Zb(ec) { return Array.isArray(ec) ? ec : [ec]; }
function _b(ec, fc, gc, hc) { return { x0: ec, y0: fc, x1: ec + gc, y1: fc + hc }; }
var $b = Sb && Sb.cabecalho ? "BLK-MARCA-" + Sb.cabecalho.toUpperCase() : null;
if ($b) Gb.fundo(Hb, Ib, Wb, Xb, $b);
Gb.linha(Hb, Ib, Hb + Wb, Ib, Qb);
for (Rb = 0; Rb < Ob; Rb++) {
var ac = Zb(Jb[Rb]), bc = _b(Yb[Rb], Ib, Nb[Rb], Xb), cc = Ib + Xb / 2 - (ac.length - 1) * Ub * 1.3 / 2 + 0.3 * Ub;
ac.forEach(function (ec, fc) { Gb.texto((Yb[Rb] + Yb[Rb + 1]) / 2, cc + fc * Ub * 1.3, ec, Ub, $b ? "BLK-MARCA-TEXTO" : "EST-TEXTO", { al: "C", cel: bc, cor: $b ? "#fff" : null, peso: $b ? 0.06 : 0.09 }); });
}
var dc = Ib + Xb;
Gb.linha(Hb, dc, Hb + Wb, dc, Qb);
for (Rb = 0; Rb <= Ob; Rb++) Gb.linha(Yb[Rb], Ib, Yb[Rb], dc, Qb);
Kb.forEach(function (ec) {
var fc = dc + Vb / 2 + 0.3 * Tb;
if (ec && ec.titulo) {
Gb.texto(Hb + K, fc, ec.titulo, Tb, "EST-TITULO", { al: "E", cel: _b(Hb, dc, Wb, Vb), peso: 0.1 });
Gb.linha(Hb, dc, Hb, dc + Vb, Qb); Gb.linha(Hb + Wb, dc, Hb + Wb, dc + Vb, Qb);
} else {
var gc = Array.isArray(ec) ? ec : ec.total;
for (Rb = 0; Rb <= Ob; Rb++) Gb.linha(Yb[Rb], dc, Yb[Rb], dc + Vb, Qb);
for (Rb = 0; Rb < Ob; Rb++) {
var hc = gc[Rb]; if (hc == null || hc === "") continue; var ic = Pb[Rb] || "E", jc = _b(Yb[Rb], dc, Nb[Rb], Vb), kc = { al: ic, cel: jc, peso: Array.isArray(ec) ? null : 0.1 };
if (ic === "D") Gb.texto(Yb[Rb + 1] - K, fc, hc, Tb, "EST-TEXTO", kc);
else if (ic === "C") Gb.texto((Yb[Rb] + Yb[Rb + 1]) / 2, fc, hc, Tb, "EST-TEXTO", kc);
else Gb.texto(Yb[Rb] + K, fc, hc, Tb, "EST-TEXTO", kc);
}
}
dc += Vb;
Gb.linha(Hb, dc, Hb + Wb, dc, Qb);
});
return { x: Hb, y: Ib, w: Wb, h: dc - Ib, cw: Nb };
}
function N(Gb) {
var Hb = k(Gb).split("·")[0], Ib = /(\d+)\s*[φØø]\s*([\d.,]+)/.exec(Hb); if (!Ib) return null;
var Jb = /\)\s*por face/i.test(Hb), Kb = +Ib[1] * (Jb ? 2 : 1);
return { n: Kb, bit: +Ib[2].replace(",", "."), porFace: Jb, txt: Hb.replace(/\s*\(.*?\)/, "") };
}
function O(Gb) { return Math.abs(Gb - 5) < 1e-9 ? "60B" : "50A"; }
function P(Gb) { return (e.tiposPeca[Gb] || { nome: Gb }).nome; }
function Q(Gb) { return (e.tiposPeca[Gb] || { cod: "" }).cod; }
function R(Gb) { return k(Gb).replace(/φ\s*/g, "Ø "); }
function S(Gb) { return j(Gb.pag && Gb.pag.quant && Gb.pag.quant.aco); }
function T(Gb, Hb) {
var Ib = /^cinta\s+(.+?)\s+[—-]\s+(inferior|superior|lateral)/.exec(k(Hb));
if (Ib) return { id: Ib[1], papel: Ib[2] === "inferior" ? "main" : (Ib[2] === "superior" ? "sup" : "lat") };
var Jb = /^(pilarete|verga|viga|contraverga|cinta de respaldo|cinta|estribos|porta-estribo)\s+(.+)$/.exec(k(Hb));
if (!Jb) return null;
var Kb = Jb[1] === "estribos" ? "estribo" : (Jb[1] === "porta-estribo" ? "porta" : "main"), Lb = Jb[2], Mb = (Gb.pag && Gb.pag.reforcos) || {};
if (Lb === "cinta" || Lb === "cinta de respaldo") Lb = (j(Mb.cintas)[0] || { id: Lb }).id;
return { id: Lb, papel: Kb };
}
function U(Gb, Hb) {
var Ib = { all: [], main: null, estribo: null, porta: null, sup: null, lat: null };
S(Gb).forEach(function (Jb) {
var Kb = T(Gb, Jb.elemento); if (!Kb || Kb.id !== Hb) return;
var Lb = { e: Jb, papel: Kb.papel, pos: Ib.all.length + 1 }; Ib.all.push(Lb);
if (!Ib[Kb.papel]) Ib[Kb.papel] = Lb;
});
return Ib;
}
function V(Gb, Hb, Ib) {
if (Hb === "pilarete") return j(Gb.pilaretes).filter(function (Jb) { return Jb.id === Ib; })[0] || null;
if (Hb === "verga") return j(Gb.vergas).filter(function (Jb) { return Jb.id === Ib; })[0] || null;
if (Hb === "contraverga") return j(Gb.contravergas).filter(function (Jb) { return Jb.id === Ib; })[0] || null;
return Gb.cinta || null;
}
function W(Gb) {
var Hb = Gb.pag.reforcos, Ib = [];
function Jb(Kb, Lb) {
j(Lb).forEach(function (Mb) {
if (Kb === "pilarete" && Mb.dono === false) return;
var Nb = V(Gb, Kb, Mb.id), Ob = U(Gb, Mb.id), Pb = Ob.main ? Ob.main.e : null, Qb = Ob.estribo ? Ob.estribo.e : null, Rb = Ob.porta ? Ob.porta.e : null;
var Sb = Nb ? N(Nb.armadura) : null, Tb = "sem cálculo";
if (Sb && Pb) Tb = (Sb.n === Pb.barras && Math.abs(Sb.bit - Pb.bitola) < 1e-9) ? "confere" : "difere";
if (Tb === "confere" && Kb === "cinta" && Nb.arranjoNeg) {
var Ub = Ob.sup ? Ob.sup.e : null;
if (!Ub || Ub.barras !== Nb.arranjoNeg.n || Math.abs(Ub.bitola - Nb.arranjoNeg.phi) > 1e-9) Tb = "difere";
}
if (!Sb && !Pb && Kb === "verga" && Nb && Nb.naCinta) Tb = "na cinta";
Ib.push({ tipo: Kb, r: Mb, calc: Nb, arm: Sb, q: Pb, est: Qb, porta: Rb, en: Ob, status: Tb });
});
}
Jb("pilarete", Hb.pilaretes); Jb("verga", Hb.vergas); Jb("contraverga", Hb.contravergas); Jb("cinta", Hb.cintas);
return Ib;
}
function X(Gb) { return { pilarete: "pilarete", verga: "verga", contraverga: "contraverga", cinta: "cinta" }[Gb]; }
function Y(Gb, Hb) { if (Gb.indexOf(Hb) < 0) Gb.push(Hb); }
function Z(Gb, Hb, Ib) {
var Jb = k(Gb).split(/\s+/), Kb = [], Lb = "";
Jb.forEach(function (Mb) { if (!Mb) return; var Nb = Lb ? Lb + " " + Mb : Mb; if (s(Nb, Hb) > Ib && Lb) { Kb.push(Lb); Lb = Mb; } else Lb = Nb; });
if (Lb) Kb.push(Lb); return Kb;
}
var _ = 14;
function $(Gb, Hb, Ib) {
var Jb = Gb.coluna, Kb = Gb.carimbo, Lb = e.textos, Mb = Jb.w - 8, Nb = Kb.y - 3, Ob = Jb.y + 4 + (Ib && Ib.sistema ? _ + 2 : 0);
function Pb(Sb) {
var Tb = Math.min(Lb.quadro, Sb * 3), Ub = 0;
Hb.forEach(function (Vb) {
Ub += Tb * 0.8 + Tb * 0.5 + 1.5;
(Vb.itens || []).forEach(function (Wb, Xb) { var Yb = Vb.numerar ? (Xb + 1) + "- " : "- "; Ub += Z(Wb, Sb, Mb - s(Yb, Sb)).length * Sb * 1.42 + 0.7; });
if (Vb.exemplos) Ub += Vb.exemplos(null, 0, 0, Sb);
Ub += 3.5;
});
return Ub;
}
var Qb = [Lb.nota, 2.3, Lb.trecho];
for (var Rb = 0; Rb < Qb.length; Rb++) if (Pb(Qb[Rb]) <= Nb - Ob) return { cabe: true, h: Qb[Rb], tot: Pb(Qb[Rb]), yMax: Nb, wmax: Mb };
return { cabe: false, h: Qb[Qb.length - 1], tot: Pb(Qb[Qb.length - 1]), yMax: Nb, wmax: Mb };
}
function aa(Gb, Hb, Ib, Jb, Kb) {
var Lb = Hb.coluna, Mb = e.textos, Nb = Lb.x + 4, Ob = Gb.modelo, Pb = $(Hb, Ib, Ob), Qb = Pb.h, Rb = Math.min(Mb.quadro, Qb * 3), Sb = Pb.wmax;
var Tb = Gb.zona; Gb.zona = "coluna";
if (!Pb.cabe) Y(Jb, "Coluna de notas não cabe na folha " + (Kb || "") + " com a letra mínima do padrão: conferir.");
if (Ob && Ob.sistema) {
Gb.fundo(Lb.x, Lb.y, Lb.w, _, "BLK-MARCA-MARINHO");
Gb.linha(Lb.x, Lb.y + _ + 0.6, Lb.x + Lb.w, Lb.y + _ + 0.6, "BLK-MARCA-DOURADO");
Gb.texto(Nb, Lb.y + 6.6, Ob.sistema, Mb.titulo, "BLK-MARCA-TEXTO", { al: "E", cor: "#fff", peso: 0.16 });
Gb.texto(Nb, Lb.y + 11.4, "PROJETO EXECUTIVO DE ALVENARIA", Mb.nota, "BLK-MARCA-TEXTO", { al: "E", cor: "#fff", peso: 0.05 });
}
var Ub = Pb.yMax - Pb.tot;
Ib.forEach(function (Vb) {
Gb.texto(Nb, Ub + Rb * 0.8, Vb.titulo, Rb, "EST-TITULO", { al: "E", peso: 0.28 }); Ub += Rb * 0.8 + Rb * 0.5 + 1.5;
(Vb.itens || []).forEach(function (Wb, Xb) {
var Yb = Vb.numerar ? (Xb + 1) + "- " : "- ", Zb = s(Yb, Qb);
Gb.texto(Nb, Ub + Qb * 0.8, Yb, Qb, "EST-TEXTO", { al: "E" });
Z(Wb, Qb, Sb - Zb).forEach(function (_b) { Gb.texto(Nb + Zb, Ub + Qb * 0.8, _b, Qb, "EST-TEXTO", { al: "E" }); Ub += Qb * 1.42; });
Ub += 0.7;
});
if (Vb.exemplos) Ub += Vb.exemplos(Gb, Nb, Ub, Qb);
Ub += 3.5;
});
Gb.zona = Tb;
return Pb.cabe;
}
function ba(Gb, Hb) {
var Ib = Math.max(Gb.x, Hb.x), Jb = Math.max(Gb.y, Hb.y), Kb = Math.min(Gb.x + Gb.w, Hb.x + Hb.w), Lb = Math.min(Gb.y + Gb.h, Hb.y + Hb.h);
if (Kb - Ib <= 1e-9 || Lb - Jb <= 1e-9) return [Gb];
var Mb = [];
if (Ib - Gb.x > 1e-9) Mb.push({ x: Gb.x, y: Gb.y, w: Ib - Gb.x, h: Gb.h });
if (Gb.x + Gb.w - Kb > 1e-9) Mb.push({ x: Kb, y: Gb.y, w: Gb.x + Gb.w - Kb, h: Gb.h });
if (Jb - Gb.y > 1e-9) Mb.push({ x: Ib, y: Gb.y, w: Kb - Ib, h: Jb - Gb.y });
if (Gb.y + Gb.h - Lb > 1e-9) Mb.push({ x: Ib, y: Lb, w: Kb - Ib, h: Gb.y + Gb.h - Lb });
return Mb;
}
function ca(Gb, Hb) {
var Ib = null;
for (var Jb = 0; Jb < Gb.length; Jb++) {
var Kb = Gb[Jb];
if (Hb < Kb.x0 - 1e-9) return Ib ? Ib.y1 : Kb.y0;
if (Hb <= Kb.x1 + 1e-9) return Kb.x1 - Kb.x0 > 1e-12 ? Kb.y0 + (Kb.y1 - Kb.y0) * (Hb - Kb.x0) / (Kb.x1 - Kb.x0) : Kb.y0;
Ib = Kb;
}
return Ib ? Ib.y1 : 0;
}
function da(Gb, Hb, Ib) {
var Jb = Math.min(ca(Gb, Hb), ca(Gb, Ib));
Gb.forEach(function (Kb) { if (Kb.x0 > Hb && Kb.x0 < Ib) Jb = Math.min(Jb, Kb.y0); if (Kb.x1 > Hb && Kb.x1 < Ib) Jb = Math.min(Jb, Kb.y1); });
return Jb;
}
function ea(Gb) {
var Hb = Gb.corteTopo.hEsq, Ib = Gb.corteTopo.hDir, Jb = Math.min(Hb, Ib);
if (Jb >= 0.04) return { x: Gb.x, y: Gb.y, w: Gb.w, h: Jb * 0.98 };
var Kb = (Hb + Ib) / 2 * 0.98;
return Ib > Hb ? { x: Gb.x + Gb.w / 2, y: Gb.y, w: Gb.w / 2, h: Kb } : { x: Gb.x, y: Gb.y, w: Gb.w / 2, h: Kb };
}
function fa(Gb, Hb, Ib) {
var Jb = [Gb.corteTopo ? ea(Gb) : { x: Gb.x, y: Gb.y, w: Gb.w, h: Gb.h }];
j(Gb.furos).concat(Hb).forEach(function (Kb) {
var Lb = []; Jb.forEach(function (Mb) { Lb = Lb.concat(ba(Mb, Kb)); }); Jb = Lb;
});
if (Ib) Jb = Jb.map(function (Kb) { var Lb = Ib(Kb.x, Kb.x + Kb.w) - Kb.y; return Lb < Kb.h ? { x: Kb.x, y: Kb.y, w: Kb.w, h: Lb } : Kb; }).filter(function (Kb) { return Kb.h > 1e-6; });
return Jb;
}
function ga(Gb) {
var Hb = j(Gb.furos).map(function (Sb) {
var Tb = Math.max(Gb.x, Sb.x), Ub = Math.max(Gb.y, Sb.y), Vb = Math.min(Gb.x + Gb.w, Sb.x + Sb.w), Wb = Math.min(Gb.y + Gb.h, Sb.y + Sb.h);
return (Vb - Tb > 1e-6 && Wb - Ub > 1e-6) ? { x: Tb, y: Ub, w: Vb - Tb, h: Wb - Ub } : null;
}).filter(Boolean), Ib = 1e-6, Jb = Gb.x, Kb = Gb.x + Gb.w, Lb = Gb.y, Mb = Gb.y + Gb.h;
if (Gb.pts && Gb.pts.length >= 3) return { poly: Gb.pts.map(function (Sb) { return [Sb[0], Sb[1]]; }), extras: Hb };
if (Hb.length === 1) {
var Nb = Hb[0], Ob = Math.abs(Nb.x - Jb) < Ib, Pb = Math.abs(Nb.x + Nb.w - Kb) < Ib, Qb = Math.abs(Nb.y - Lb) < Ib, Rb = Math.abs(Nb.y + Nb.h - Mb) < Ib;
if ((Ob || Pb) && (Qb || Rb) && !(Ob && Pb) && !(Qb && Rb)) {
if (Ob && Qb) return { poly: [[Nb.x + Nb.w, Lb], [Kb, Lb], [Kb, Mb], [Jb, Mb], [Jb, Nb.y + Nb.h], [Nb.x + Nb.w, Nb.y + Nb.h]], extras: [] };
if (Pb && Qb) return { poly: [[Jb, Lb], [Nb.x, Lb], [Nb.x, Nb.y + Nb.h], [Kb, Nb.y + Nb.h], [Kb, Mb], [Jb, Mb]], extras: [] };
if (Ob && Rb) return { poly: [[Jb, Lb], [Kb, Lb], [Kb, Mb], [Nb.x + Nb.w, Mb], [Nb.x + Nb.w, Nb.y], [Jb, Nb.y]], extras: [] };
if (Pb && Rb) return { poly: [[Jb, Lb], [Kb, Lb], [Kb, Nb.y], [Nb.x, Nb.y], [Nb.x, Mb], [Jb, Mb]], extras: [] };
}
}
return { poly: [[Jb, Lb], [Kb, Lb], [Kb, Mb], [Jb, Mb]], extras: Hb };
}
var ha = ["CÓDIGO", "FIADA", "DIMENSÕES (cm)", "TIPO", "PESO (kg)", "REFORÇO"], ia = ["E", "C", "C", "E", "D", "E"];
var ja = ["PEÇAS", "PLACAS A COMPRAR", "ÁREA (m²)", "PESO DAS PEÇAS (kg)", "CONCRETO (m³)", "AÇO (kg)"];
function ka(Gb, Hb) {
var Ib = Gb.perfil && Gb.perfil.length ? "  |  topo inclinado " + q(ca(Gb.perfil, 0)) + " a " + q(ca(Gb.perfil, Gb.comprimento)) + " m" : "";
return "ESCALA 1:" + Hb + "  |  e = " + p(Gb.espessura / 100) + " cm  |  " + q(Gb.comprimento) + " x " + q(Gb.altura) + " m" + Ib + "  |  extremidades: início " + k(Gb.ini && Gb.ini.tipo) + ", fim " + k(Gb.fim && Gb.fim.tipo);
}
function la(Gb, Hb) {
var Ib = e.textos, Jb = 1000 / Hb, Kb = Gb.pag, Lb = [];
Kb.pecas.forEach(function (kc) { Lb.push(kc.x, kc.x + kc.w); });
var Mb = Kb.reforcos; [].concat(Mb.pilaretes, Mb.vergas, Mb.contravergas, Mb.cintas).forEach(function (kc) { Lb.push(kc.x, kc.x + kc.w); });
var Nb = Math.min.apply(null, Lb), Ob = Math.max.apply(null, Lb);
var Pb = 34, Qb = (Kb.perfil && Kb.perfil.length ? 28 : 12), Rb = (Ob - Nb) * Jb, Sb = Kb.altura * Jb, Tb = 8;
var Ub = Kb.pecas.map(function (kc) {
var lc = p(kc.w) + " x " + (kc.corteTopo ? p(kc.corteTopo.hEsq) + "/" + p(kc.corteTopo.hDir) : p(kc.h)) + (kc.tipo === "recorte-L" ? " (L)" : "") + (kc.corteTopo ? " (topo inclinado)" : "");
return [kc.cod, String(kc.fiada), lc, P(kc.tipo), o(kc.peso, 1), j(kc.reforcos).join(", ") || "-"];
});
var Vb = Kb.quant, Wb = [[String(Vb.pecas), String(Vb.placasCompra), o(Vb.areaPecas, 2), o(Vb.pesoPecasKg, 1), o(Vb.concretoM3, 3), o(Vb.acoKg, 1)]];
var Xb = L(ha, Ub), Yb = L(ja, Wb), Zb = "PAREDE " + Kb.id + (Gb.nome ? " - " + Gb.nome : ""), _b = ka(Kb, Hb);
var $b = Pb + Rb + Qb, ac = Math.max($b, Xb.w, Yb.w, s(Zb, Ib.titulo), s(_b, Ib.escala));
var bc = Math.max(1, Math.min(Ub.length, Math.floor((ac + Tb) / (Xb.w + Tb)))), cc = Math.ceil(Ub.length / bc);
bc = Math.ceil(Ub.length / cc);
var dc = L(ha, Ub.slice(0, cc), { larguras: Xb.cw }).h;
var ec = 25.5, fc = ec + Sb, gc = fc + 25, hc = gc + 4.5, ic = hc + dc + 6, jc = ic + 4.5;
return { s: Jb, esc: Hb, xmin: Nb, xmax: Ob, LM: Pb, RM: Qb, Wmm: Rb, Hmm: Sb, wElev: $b, w: ac, h: jc + Yb.h,
linhas: Ub, tot: Wb, larguras: Xb.cw, wTab: Xb.w, nB: bc, rows: cc, gap: Tb, titulo: Zb, sub: _b,
yTop: ec, yBase: fc, yTabT: gc, yTab: hc, yTotT: ic, yTot: jc };
}
function ma(Gb, Hb, Ib, Jb, Kb, Lb, Mb) {
var Nb = e.textos, Ob = Hb.pag, Pb = Ib.s, Qb = Ob.reforcos;
var Rb = Jb + Math.max(0, (Ib.w - Ib.wElev) / 2) + Ib.LM;
var Sb = Kb + Ib.yTop, Tb = Kb + Ib.yBase;
function Ub(yc) { return Rb + (yc - Ib.xmin) * Pb; }
function Vb(yc) { return Tb - yc * Pb; }
Gb.texto(Jb, Kb + Nb.titulo * 0.8, Ib.titulo, Nb.titulo, "EST-TITULO", { al: "E", peso: 0.16 });
Gb.texto(Jb, Kb + Nb.titulo * 0.8 + Nb.titulo * 0.25 + 1.4 + Nb.escala * 0.8, Ib.sub, Nb.escala, "EST-TEXTO", { al: "E" });
var Wb = [];
[["pilarete", Qb.pilaretes], ["verga", Qb.vergas], ["contraverga", Qb.contravergas], ["cinta", Qb.cintas]].forEach(function (yc) {
j(yc[1]).forEach(function (zc) { Wb.push({ tipo: yc[0], id: zc.id, x: zc.x, y: zc.y, w: zc.w, h: zc.h, horiz: zc.w > zc.h, pts: zc.pts || null, inclinada: !!zc.inclinada }); });
});
var Xb = null; Wb.forEach(function (yc) { if (yc.inclinada && yc.tipo === "cinta") Xb = yc; });
var Yb = Ob.perfilUtil && Ob.perfilUtil.length ? Ob.perfilUtil : null;
var Zb = (Xb && Yb) ? function (yc, zc) { return da(Yb, yc, zc) - Xb.h; } : null;
var _b = [];
function $b(yc) { return !yc ? "BLK-FAB-COMUM" : (yc.categoria === "E" ? "BLK-FAB-ELE" : (yc.categoria === "F" ? "BLK-FAB-" + yc.tipo.slice(2) : (yc.tipo === "recortada" ? "BLK-FAB-REC" : "BLK-FAB-COMUM"))); }
function ac(yc) { var zc = Mb && Mb.mapa[yc.cod]; return zc && zc.codigo ? zc.codigo : yc.cod; }
if (Mb) {
Ob.pecas.forEach(function (yc) { var zc = ga(yc); Gb.fundoPoli(zc.poly.map(function (Ac) { return [Ub(Ac[0]), Vb(Ac[1])]; }), $b(Mb.mapa[yc.cod])); });
Mb.pecas.forEach(function (yc) {
yc.janelas.forEach(function (Ac) { Gb.fundoPoli(Ac.pts.map(function (Bc) { return [Ub(Bc[0]), Vb(Bc[1])]; }), "BLK-FAB-JAN-" + Ac.tipo.slice(2)); });
if (yc.semPeca) { var zc = yc.janelas[0].pts.map(function (Ac) { return [Ub(Ac[0]), Vb(Ac[1])]; }); Gb.fundoPoli(zc, "BLK-FAB-ENC"); Gb.poli(zc, "EST-FORMA-VISTA", true); }
});
}
Ob.pecas.forEach(function (yc) {
var zc = ga(yc), Ac = zc.poly.map(function (Bc) { return [Ub(Bc[0]), Vb(Bc[1])]; });
Gb.poli(Ac, "EST-FORMA-VISTA", true);
zc.extras.forEach(function (Bc) { Gb.ret(Ub(Bc.x), Vb(Bc.y + Bc.h), Bc.w * Pb, Bc.h * Pb, "EST-OCULTA"); });
});
j(Ob.vaos).forEach(function (yc) {
var zc = Ub(yc.x), Ac = Vb(yc.y + yc.h), Bc = yc.w * Pb, Cc = yc.h * Pb;
Gb.ret(zc, Ac, Bc, Cc, "EST-OCULTA");
var Dc = [{ s: yc.id, h: Nb.nota }, { s: p(yc.w) + " x " + p(yc.h), h: Nb.trecho }];
if (yc.y > 0.01) Dc.push({ s: "peitoril " + p(yc.y), h: Nb.trecho });
na(Gb, { x: zc, y: Ac, w: Bc, h: Cc }, Dc, "BLK-NUM", { avisos: Lb, ctx: "vão " + yc.id });
});
var bc = Wb.filter(function (yc) { return !yc.inclinada; }).map(function (yc) { return { x: yc.x, y: yc.y, w: yc.w, h: yc.h }; });
Ob.pecas.forEach(function (yc) {
var zc = fa(yc, bc, Zb).map(function (Gc) { return { x: Ub(Gc.x), y: Vb(Gc.y + Gc.h), w: Gc.w * Pb, h: Gc.h * Pb }; });
zc.sort(function (Gc, Hc) { return Hc.w * Hc.h - Gc.w * Gc.h; });
var Ac = Q(yc.tipo), Bc = yc.tipo === "inteira" ? "" : p(yc.w) + "x" + p(yc.h) + (Ac ? " " + Ac : "");
var Cc = Mb && Mb.mapa[yc.cod], Dc = Cc && Cc.codigo ? [{ s: Cc.codigo, h: Nb.notacao }, { s: yc.cod, h: Nb.trecho }] : [{ s: yc.cod, h: Nb.notacao }]; if (Bc) Dc.push({ s: Bc, h: Nb.trecho });
var Ec = false;
for (var Fc = 0; Fc < zc.length && !Ec; Fc++) Ec = na(Gb, zc[Fc], Dc, "BLK-NUM", { silencioso: true });
if (!Ec) for (Fc = 0; Fc < zc.length && !Ec; Fc++) Ec = na(Gb, zc[Fc], Dc.slice(0, 1), "BLK-NUM", { silencioso: true });
if (!Ec) _b.push(yc);
});
var cc = _b.slice(); _b = [];
Wb.forEach(function (yc) {
if (yc.pts) {
var zc = yc.pts.map(function (hd) { return [Ub(hd[0]), Vb(hd[1])]; });
Gb.poli(zc, "EST-FORMA-CORTE", true); Gb.hach(zc, "EST-HACHURA");
if (yc.inclinada) {
var Ac = yc.x + yc.w / 2, Bc = ca(Yb || [], Ac) - yc.h / 2, Cc = s(yc.id, Nb.nota) + 2, Dc = [0, 0.14, -0.14, 0.26, -0.26, 0.36, -0.36, 0.44, -0.44], Ec, Fc = Vb(Bc) + 0.35 * Nb.nota;
for (Ec = 0; Ec < Dc.length; Ec++) {
var Gc = Vb(Bc + yc.h * Dc[Ec]) + 0.35 * Nb.nota, Hc = { x0: Ub(Ac) - Cc / 2, x1: Ub(Ac) + Cc / 2, y0: Gc - Nb.nota, y1: Gc + 0.3 * Nb.nota }, Ic = true;
Gb.cx.forEach(function (hd) { if (A(Hc, hd, 0.2)) Ic = false; });
if (Ic) { Fc = Gc; break; }
}
Gb.texto(Ub(Ac), Fc, yc.id, Nb.nota, "EST-ARM-TEXTO", { al: "C" });
}
else {
var Jc = yc.x + yc.w / 2, Kc = s(yc.id, Nb.nota) + 3, Lc = [0.5, 0.35, 0.65, 0.2, 0.8, 0.1, 0.9, 0.42, 0.58, 0.28, 0.72, 0.15, 0.85], Mc, Nc = Vb(yc.h / 2);
for (Mc = 0; Mc < Lc.length; Mc++) {
var Oc = Vb(yc.h * Lc[Mc]), Pc = { x0: Ub(Jc) - Nb.nota * 0.7, x1: Ub(Jc) + Nb.nota * 0.7, y0: Oc - Kc / 2, y1: Oc + Kc / 2 }, Qc = true;
Gb.cx.forEach(function (hd) { if (A(Pc, hd, 0.2)) Qc = false; });
if (Qc) { Nc = Oc; break; }
}
Gb.texto(Ub(Jc) + 0.35 * Nb.nota, Nc, yc.id, Nb.nota, "EST-ARM-TEXTO", { al: "C", ang: 90 });
}
return;
}
var Rc = Ub(yc.x), Sc = Vb(yc.y + yc.h), Tc = yc.w * Pb, Uc = yc.h * Pb, Vc = Nb.nota, Wc = s(yc.id, Vc) + 3, Xc = [];
Gb.ret(Rc, Sc, Tc, Uc, "EST-FORMA-CORTE");
if (!yc.horiz) {
cc = cc.filter(function (hd) {
var id = hd.x + hd.w / 2;
if (!(id >= yc.x - 1e-6 && id <= yc.x + yc.w + 1e-6)) return true;
var jd = s(ac(hd), Nb.notacao) + 3, kd = Vb(hd.y + hd.h / 2);
if (jd > hd.h * Pb - 1 || Nb.notacao * 1.2 > Tc) return true;
Gb.texto(Rc + Tc / 2 + 0.35 * Nb.notacao, kd, ac(hd), Nb.notacao, "BLK-NUM", { al: "C", ang: 90 });
Xc.push([kd - jd / 2, kd + jd / 2]);
return false;
});
}
var Yc = yc.horiz ? Tc : Uc, Zc = false, _c = 0, $c = [0.5, 0.3, 0.7, 0.15, 0.85, 0.4, 0.6, 0.22, 0.78, 0.05, 0.95, 0.1, 0.9, 0.35, 0.65, 0.25, 0.75, 0.2, 0.8, 0.45, 0.55], ad;
for (ad = 0; ad < $c.length && !Zc; ad++) {
_c = $c[ad];
var bd = yc.horiz ? { x0: Rc + Yc * _c - Wc / 2, x1: Rc + Yc * _c + Wc / 2, y0: Sc, y1: Sc + Uc } : { x0: Rc, x1: Rc + Tc, y0: Sc + Yc * _c - Wc / 2, y1: Sc + Yc * _c + Wc / 2 };
if (Yc * _c - Wc / 2 < 0.5 || Yc * _c + Wc / 2 > Yc - 0.5) continue;
Zc = true;
Wb.forEach(function (hd) {
if (hd === yc) return;
var id = { x0: Ub(hd.x), x1: Ub(hd.x) + hd.w * Pb, y0: Vb(hd.y + hd.h), y1: Vb(hd.y + hd.h) + hd.h * Pb };
if (A(bd, id, 0.2)) Zc = false;
});
Gb.cx.forEach(function (hd) { if (A(bd, hd, 0.2)) Zc = false; });
}
if (!Zc) { _c = 0.5; Y(Lb, "Parede " + Ob.id + ": faixa " + yc.id + " sem lugar livre para o rótulo."); }
var cd = Yc * _c - Wc / 2, dd = Yc * _c + Wc / 2;
if (yc.horiz) { Xc.push([Rc + cd, Rc + dd]); Gb.texto(Rc + Yc * _c, Sc + Uc / 2 + 0.35 * Vc, yc.id, Vc, "EST-ARM-TEXTO", { al: "C" }); }
else { Xc.push([Sc + cd, Sc + dd]); Gb.texto(Rc + Tc / 2 + 0.35 * Vc, Sc + Yc * _c, yc.id, Vc, "EST-ARM-TEXTO", { al: "C", ang: 90 }); }
Xc.sort(function (hd, id) { return hd[0] - id[0]; });
var ed = yc.horiz ? Rc : Sc, fd = yc.horiz ? Rc + Tc : Sc + Uc, gd = ed;
Xc.forEach(function (hd) {
if (hd[0] > gd) { if (yc.horiz) Gb.hachRet(gd, Sc, hd[0] - gd, Uc); else Gb.hachRet(Rc, gd, Tc, hd[0] - gd); }
gd = Math.max(gd, hd[1]);
});
if (fd > gd) { if (yc.horiz) Gb.hachRet(gd, Sc, fd - gd, Uc); else Gb.hachRet(Rc, gd, Tc, fd - gd); }
});
_b = cc;
Ob.fiadas.forEach(function (yc) { Gb.texto(Ub(Ib.xmax) + 3, Vb(yc.y + yc.h / 2) + 0.35 * Nb.nota, "F" + yc.n, Nb.nota, "EST-TEXTO", { al: "E" }); });
Gb.linha(Ub(Ib.xmin) - 3, Tb, Ub(Ib.xmax) + 3, Tb, "EST-FORMA-CORTE");
var dc = Ub(Ib.xmin), ec = dc - 12, fc = dc - 25, gc = Gb.novoGrupo("c"), hc = [0].concat(Ob.fiadas.map(function (yc) { return yc.y + yc.h; }));
Gb.linha(ec, Vb(hc[hc.length - 1]), ec, Vb(0), "EST-COTA"); Gb.seg(ec, Vb(hc[hc.length - 1]), ec, Vb(0), gc);
hc.forEach(function (yc) {
Gb.linha(dc - 1, Vb(yc), ec - 1.5, Vb(yc), "EST-COTA"); Gb.seg(dc - 1, Vb(yc), ec - 1.5, Vb(yc), gc); Gb.ponto(ec, Vb(yc));
if (yc > 0) { var zc = p(yc), Ac = Gb.novoGrupo("ta"); Gb.texto(ec - 0.8, Vb(yc) + 1.2 + s(zc, Nb.cota), zc, Nb.cota, "EST-COTA", { al: "E", ang: 90, g: Ac }); }
});
if (Ob.perfil && Ob.perfil.length) {
var ic = ca(Ob.perfil, 0), jc = ca(Ob.perfil, Ob.comprimento), kc = Ob.perfil, lc = [[0, ic]];
kc.forEach(function (yc) { lc.push([yc.x1, yc.y1]); });
for (var mc = 0; mc + 1 < lc.length; mc++) Gb.linha(Ub(lc[mc][0]), Vb(lc[mc][1]), Ub(lc[mc + 1][0]), Vb(lc[mc + 1][1]), "EST-FORMA-CORTE");
Gb.cotaV(Vb(ic), Tb, fc, dc, p(ic), null);
Gb.cotaV(Vb(jc), Tb, Ub(Ob.comprimento) + 20, Ub(Ob.comprimento), p(jc), null);
} else Gb.cotaV(Vb(Ob.altura), Tb, fc, dc, p(Ob.altura), null);
var nc = [0], oc;
j(Ob.vaos).slice().sort(function (yc, zc) { return yc.x - zc.x; }).forEach(function (yc) { nc.push(yc.x, yc.x + yc.w); });
nc.push(Ob.comprimento); nc = nc.filter(function (yc, zc) { return zc === 0 || yc - nc[zc - 1] > 1e-6; });
var pc = Tb + 9, qc = Tb + 20;
for (oc = 0; oc + 1 < nc.length; oc++) Gb.cotaH(Ub(nc[oc]), Ub(nc[oc + 1]), pc, Tb, p(nc[oc + 1] - nc[oc]), null, oc === 0 ? {} : { semExt: false });
Gb.cotaH(Ub(0), Ub(Ob.comprimento), qc, Tb, p(Ob.comprimento) + " (eixo a eixo)", null);
var rc = j(Qb.pilaretes).map(function (yc) { return yc.x + yc.w / 2; }).sort(function (yc, zc) { return yc - zc; }), sc = Sb - 9;
for (oc = 0; oc + 1 < rc.length; oc++) Gb.cotaH(Ub(rc[oc]), Ub(rc[oc + 1]), sc, Sb, p(rc[oc + 1] - rc[oc]), null);
if (rc.length) Gb.texto(Jb, sc - 4.5, "eixos dos pilaretes (cm)", Nb.nota, "EST-TEXTO", { al: "E" });
if (Mb) {
Mb.pecas.forEach(function (yc) {
if (!yc.semPeca) return;
var zc = { x: Ub(yc.x), y: Vb(yc.y + yc.h), w: yc.w * Pb, h: yc.h * Pb };
if (!na(Gb, zc, [{ s: yc.codigo, h: Nb.trecho }], "BLK-NUM", { silencioso: true })) Gb.rotulo(zc.x + zc.w / 2, zc.y + zc.h / 2, yc.codigo, Nb.trecho, "BLK-NUM", { angs: [-90, 90, -45, 45], silencioso: true });
});
Mb.pecas.forEach(function (yc) {
if (!yc.eletrica) return;
yc.eletrica.eletrodutos.forEach(function (zc) {
Gb.linha(Ub(zc.x0), Vb(zc.y0), Ub(zc.x1), Vb(zc.y1), "BLK-FAB-ELE-LIN");
[[zc.ponta0, zc.x0, zc.y0], [zc.ponta1, zc.x1, zc.y1]].forEach(function (Ac) {
if (Ac[0] === "macho") Gb.circ(Ub(Ac[1]), Vb(Ac[2]), 1.0, "BLK-FAB-ELE-LIN", true);
else if (Ac[0] === "fêmea") Gb.circ(Ub(Ac[1]), Vb(Ac[2]), 1.0, "BLK-FAB-ELE-LIN", false);
});
});
yc.eletrica.caixas.forEach(function (zc) { var Ac = (zc.nicho ? zc.nicho.w : 0.0508) * Pb, Bc = (zc.nicho ? zc.nicho.h : 0.1016) * Pb; Gb.ret(Ub(zc.x) - Ac / 2, Vb(zc.y) - Bc / 2, Ac, Bc, "BLK-FAB-ELE-LIN"); });
});
j(Ib.cad).forEach(function (yc, zc) {
var Ac = Ub(Ib.xmax) + 18 + 14 * zc, Bc = Ub(Ib.xmax) + 1, Cc = Yb ? ca(Yb, yc.xc) : Ob.altura;
if (yc.y0 > 0.005) Gb.cotaV(Vb(0), Vb(yc.y0), Ac, Bc, p(yc.y0), null);
Gb.cotaV(Vb(yc.y0), Vb(yc.y1), Ac, Bc, p(yc.y1 - yc.y0), null);
if (Cc - yc.y1 > 0.005) Gb.cotaV(Vb(yc.y1), Vb(Cc), Ac, Bc, p(Cc - yc.y1), null);
});
}
if (!Mb) {
Gb.texto(Jb, Kb + Ib.yTabT + Nb.cabecalho * 0.8, "PEÇAS DA PAREDE " + Ob.id, Nb.cabecalho, "EST-TITULO", { al: "E", peso: 0.12 });
var tc = Jb, uc;
for (uc = 0; uc < Ib.nB; uc++) {
var vc = Ib.linhas.slice(uc * Ib.rows, (uc + 1) * Ib.rows); if (!vc.length) break;
var wc = M(Gb, tc, Kb + Ib.yTab, ha, vc, { al: ia, larguras: Ib.larguras });
tc += wc.w + Ib.gap;
}
Gb.texto(Jb, Kb + Ib.yTotT + Nb.cabecalho * 0.8, "TOTAIS DA PAREDE " + Ob.id, Nb.cabecalho, "EST-TITULO", { al: "E", peso: 0.12 });
M(Gb, Jb, Kb + Ib.yTot, ja, Ib.tot, { al: ["C", "C", "C", "C", "C", "C"] });
}
if (_b.length) {
var xc = { x0: Ub(Ib.xmin) - 1, x1: Ub(Ib.xmax) + 1, y0: Sb - 1, y1: Tb + 1 };
Gb.keep.push(xc);
_b.forEach(function (yc) {
var zc = Ub(yc.x + yc.w / 2), Ac = Vb(yc.y + yc.h / 2), Bc = Gb.rotulo(zc, Ac, ac(yc), Nb.notacao, "BLK-NUM", { angs: yc.fiada <= 1 ? [90, 60, 120] : [-90, -60, -120] });
if (!Bc) Y(Lb, "Parede " + Ob.id + ": peça " + yc.cod + " sem lugar livre para o número.");
});
Gb.keep.pop();
}
}
function na(Gb, Hb, Ib, Jb, Kb) {
Kb = Kb || {};
var Lb = [1, 0.85, 0.72, 0.6], Mb;
for (Mb = 0; Mb < Lb.length; Mb++) {
var Nb = Ib.map(function (Sb) { return Math.max(e.textos.minimo, Sb.h * Lb[Mb]); });
if (Mb > 0 && Nb[0] < e.textos.minimo - 1e-9) break;
var Ob = 0, Pb = 0; Ib.forEach(function (Sb, Tb) { Ob = Math.max(Ob, s(Sb.s, Nb[Tb])); Pb += Nb[Tb] * 1.3; });
if (Ob <= Hb.w - 1.2 && Pb <= Hb.h - 1.2) {
var Qb = Hb.y + (Hb.h - Pb) / 2;
Ib.forEach(function (Sb, Tb) { Gb.texto(Hb.x + Hb.w / 2, Qb + Nb[Tb] * 0.95, Sb.s, Nb[Tb], Jb, { al: "C" }); Qb += Nb[Tb] * 1.3; });
return true;
}
if (Pb <= Hb.w - 1.2 && Ob <= Hb.h - 1.2) {
var Rb = Hb.x + (Hb.w - Pb) / 2;
Ib.forEach(function (Sb, Tb) { Gb.texto(Rb + Nb[Tb] * 0.95, Hb.y + Hb.h / 2, Sb.s, Nb[Tb], Jb, { al: "C", ang: 90 }); Rb += Nb[Tb] * 1.3; });
return true;
}
}
if (!Kb.silencioso && Kb.avisos) Y(Kb.avisos, "Sem lugar livre para o texto de " + (Kb.ctx || "elemento") + ".");
return false;
}
function oa(Gb) { var Hb = a.geometria(Gb, "paisagem", "RA"); Hb.formato = Gb; return Hb; }
function pa(Gb, Hb) {
var Ib = k(Gb.formato).toUpperCase();
if (a.FORMATOS[Ib] && Ib !== "A4") return [Ib];
return Hb ? e.formatos.concat(["A0"]) : e.formatos.slice();
}
var qa = e.folha.respiro;
function ra(Gb, Hb) {
var Ib = [], Jb = null, Kb = 0;
for (var Lb = 0; Lb < Gb.length; Lb++) {
var Mb = Gb[Lb];
if (Mb.w > Hb.w + 1e-6) return null;
if (Jb && Jb.w + qa + Mb.w <= Hb.w + 1e-6) { Jb.itens.push(Mb); Jb.w += qa + Mb.w; Jb.h = Math.max(Jb.h, Mb.h); continue; }
Jb = { itens: [Mb], w: Mb.w, h: Mb.h }; Ib.push(Jb);
}
Ib.forEach(function (Nb, Ob) { Kb += (Ob ? qa : 0) + Nb.h; });
if (Kb > Hb.h + 1e-6) return null;
return { linhas: Ib, h: Kb, w: Ib.reduce(function (Nb, Ob) { return Math.max(Nb, Ob.w); }, 0) };
}
function sa(Gb, Hb) {
var Ib = Gb.linhas.length, Jb = Hb.h - Gb.h, Kb = Ib > 1 ? Math.min(40, Jb / (Ib + 1)) : 0, Lb = Gb.h + Kb * (Ib - 1);
var Mb = Hb.y + (Hb.h - Lb) / 2, Nb = [];
Gb.linhas.forEach(function (Ob) {
var Pb = Ob.itens.length, Qb = Gb.w - Ob.w, Rb = Pb > 1 ? Math.min(40, Qb / (Pb - 1)) : 0, Sb = Hb.x + (Hb.w - Gb.w) / 2;
Ob.itens.forEach(function (Tb) { Nb.push({ it: Tb, x: Sb, y: Mb }); Sb += Tb.w + qa + Rb; });
Mb += Ob.h + qa + Kb;
});
return Nb;
}
function ta(Gb, Hb, Ib, Jb, Kb, Lb) {
var Mb = [], Nb = pa(Hb, false), Ob = pa(Hb, true), Pb = Nb[Nb.length - 1];
Gb.paredes.forEach(function (Vb) {
if (!Vb.pag || !Vb.pag.pecas || !Vb.pag.pecas.length) { Y(Ib, "Parede " + (Vb.id || "?") + " sem peças paginadas: sem folha de paginação."); return; }
var Wb = null, Xb = null, Yb, Zb;
function _b($b, ac) {
for (Yb = 0; Yb < $b.length && !Wb; Yb++) {
var bc = (Lb || la)(Vb, $b[Yb]);
for (Zb = 0; Zb < ac.length; Zb++) { var cc = oa(ac[Zb]).area; if (bc.w <= cc.w && bc.h <= cc.h) { Wb = bc; Xb = ac[Zb]; break; } }
}
}
_b(e.escalas.paginacao, Nb);
if (!Wb && Ob.length > Nb.length) { _b(e.escalas.paginacao, ["A0"]); if (Wb) Y(Ib, "Parede " + Vb.pag.id + ": em 1:" + Wb.esc + " só cabe no A0 (" + q(Vb.pag.comprimento) + " m)."); }
if (!Wb) { _b(e.escalas.paginacaoReserva, Ob); if (Wb) Y(Ib, "Parede " + Vb.pag.id + ": escala 1:" + Wb.esc + " (fora do 1:20/1:25 do padrão) porque o comprimento não cabe na folha."); }
if (!Wb) { Wb = (Lb || la)(Vb, 50); Xb = Ob[Ob.length - 1]; Y(Ib, "Parede " + Vb.pag.id + " não cabe nem em 1:50 no " + Xb + ": conferir."); }
Mb.push({ w: Vb, m: Wb, fmtMin: Xb, iw: Wb.w, ih: Wb.h });
});
var Qb = ["A3", "A2", "A1", "A0"];
function Rb(Vb, Wb) {
var Xb = oa(Wb), Yb = ra(Vb.map(function (Zb) { return { w: Zb.m.w, h: Zb.m.h, b: Zb }; }), Xb.area);
return Yb && $(Xb, Jb, Kb).cabe ? { g: Xb, pl: Yb } : null;
}
function Sb(Vb) {
var Wb = 0; Vb.forEach(function (_b) { Wb = Math.max(Wb, Qb.indexOf(_b.fmtMin)); });
var Xb = Ob.filter(function (_b) { return Qb.indexOf(_b) >= Wb; });
for (var Yb = 0; Yb < Xb.length; Yb++) { var Zb = Rb(Vb, Xb[Yb]); if (Zb) return Zb; }
return null;
}
var Tb = [], Ub = [];
Mb.forEach(function (Vb) {
if (!Ub.length) { Ub = [Vb]; return; }
var Wb = Ub.concat([Vb]), Xb = Sb(Wb), Yb = Qb.indexOf(Vb.fmtMin === "A0" || Ub.some(function (Zb) { return Zb.fmtMin === "A0"; }) ? "A0" : Pb);
if (Xb && Qb.indexOf(Xb.g.formato) <= Yb) Ub = Wb;
else { Tb.push(Ub); Ub = [Vb]; }
});
if (Ub.length) Tb.push(Ub);
return Tb.map(function (Vb) {
var Wb = Sb(Vb) || (function () {
var Xb = oa(Ob[Ob.length - 1]), Yb = Vb.map(function (_b) { return { w: _b.m.w, h: _b.m.h, b: _b }; });
Y(Ib, "Paginação de " + Vb.map(function (_b) { return _b.w.pag.id; }).join(", ") + " passa da folha " + Xb.formato + ": conferir.");
var Zb = Yb.map(function (_b) { return { itens: [_b], w: _b.w, h: _b.h }; });
return { g: Xb, pl: { linhas: Zb, h: Zb.reduce(function (_b, $b, ac) { return _b + $b.h + (ac ? qa : 0); }, 0), w: Zb.reduce(function (_b, $b) { return Math.max(_b, $b.w); }, 0) } };
})();
return { lista: Vb, geo: Wb.g, pl: Wb.pl };
});
}
function ua(Gb) {
var Hb = [];
Gb.paredes.forEach(function (Ib) {
if (!Ib.pag || !Ib.pag.reforcos) return;
W(Ib).forEach(function (Jb) {
var Kb = Jb.r, Lb = Jb.calc, Mb = Lb && Lb.b != null && Lb.h != null ? p(Lb.b) + " x " + p(Lb.h) : (Jb.tipo === "cinta" && Lb ? "- x " + p(Lb.h) : p(Kb.w) + " x " + p(Kb.h));
var Nb = Jb.tipo === "pilarete" ? o(Kb.x + Kb.w / 2, 2) : (o(Kb.x, 2) + " a " + o(Kb.x + Kb.w, 2));
var Ob = Jb.q ? Jb.q.barras + " Ø " + Jb.q.bitola + " C=" + Math.round(Jb.q.comprimento * 100) : "-";
if (Jb.tipo === "cinta") Ob = [Jb.en.main, Jb.en.sup, Jb.en.lat].filter(Boolean).map(function (Rb) { return Rb.e.barras + " Ø " + Rb.e.bitola + " C=" + Math.round(Rb.e.comprimento * 100); }).join(" + ") || "-";
var Pb = Lb && Lb.armadura ? Lb.armadura.replace(/\s*\([^)]*\)/g, "").replace(/φ/g, "Ø ").replace(/inferior/, "inf.").replace(/superior nos apoios/, "sup.").replace(/lateral/, "lat.") : (Lb && Lb.naCinta ? "na cinta" : "-");
var Qb = "-";
if (Jb.est) Qb = Jb.est.barras + " Ø " + Jb.est.bitola + " C=" + Math.round(Jb.est.comprimento * 100);
else if (Lb && Lb.cisalhamento && (Jb.tipo === "verga" || Jb.tipo === "cinta")) Qb = "Ø " + Lb.cisalhamento.phi + " C/" + p(Lb.cisalhamento.s) + " (calculado; fora do quantitativo)";
Hb.push([Ib.pag.id, Kb.id, X(Jb.tipo), Nb, Mb, Pb, Ob, Qb, Jb.status]);
});
});
return Hb;
}
var va = ["PAREDE", "ELEMENTO", "TIPO", ["POSIÇÃO", "(m)"], ["SEÇÃO", "(cm)"], ["ARMADURA", "CALCULADA"], ["ARMADURA NO", "QUANTITATIVO"], "ESTRIBO", "SITUAÇÃO"];
var wa = ["C", "C", "E", "C", "C", "E", "E", "E", "C"];
function xa(Gb, Hb, Ib, Jb) {
var Kb = new x(Jb), Lb = e.textos, Mb = Hb.planta && j(Hb.planta.paredes).length ? Hb.planta : null, Nb = Gb.paredes.filter(function (ec) { return ec.pag && ec.pag.comprimento > 0; });
var Ob = 1000 / Ib, Pb = [];
function Qb(ec) { return j(ec.pag.reforcos.pilaretes).filter(function (fc) { return fc.dono !== false; }); }
function Rb(ec, fc, gc, hc) {
var ic = ec.pag, jc = ic.espessura / 100, kc = ic.comprimento, lc = -hc, mc = gc;
function nc(rc, sc) { return [fc[0] + (rc * gc + sc * lc) * Ob, fc[1] + (rc * hc + sc * mc) * Ob]; }
var oc = j(ic.vaos).slice().sort(function (rc, sc) { return rc.x - sc.x; }), pc = 0;
function qc(rc, sc) { if (sc - rc > 1e-6) Kb.poli([nc(rc, -jc / 2), nc(sc, -jc / 2), nc(sc, jc / 2), nc(rc, jc / 2)], "EST-FORMA-CORTE", true); }
oc.forEach(function (rc) { qc(pc, Math.max(pc, rc.x)); pc = rc.x + rc.w; });
qc(pc, kc);
oc.forEach(function (rc) { var sc = nc(rc.x, -jc / 2), tc = nc(rc.x + rc.w, -jc / 2), uc = nc(rc.x, jc / 2), vc = nc(rc.x + rc.w, jc / 2); Kb.linha(sc[0], sc[1], tc[0], tc[1], "EST-OCULTA"); Kb.linha(uc[0], uc[1], vc[0], vc[1], "EST-OCULTA"); });
Qb(ec).forEach(function (rc) {
var sc = [nc(rc.x, -jc / 2), nc(rc.x + rc.w, -jc / 2), nc(rc.x + rc.w, jc / 2), nc(rc.x, jc / 2)];
Kb.hach(sc, "EST-HACHURA", 0.8); Kb.poli(sc, "EST-FORMA-CORTE", true);
});
}
if (Mb) {
var Sb = [], Tb = {};
j(Mb.paredes).forEach(function (ec) { Tb[ec.id] = ec; Sb.push([ec.x1, ec.y1], [ec.x2, ec.y2]); });
var Ub = Sb.map(function (ec) { return ec[0]; }), Vb = Sb.map(function (ec) { return ec[1]; });
var Wb = Math.min.apply(null, Ub), Xb = Math.max.apply(null, Ub), Yb = Math.min.apply(null, Vb), Zb = Math.max.apply(null, Vb);
var _b = (Xb - Wb) * Ob, $b = (Zb - Yb) * Ob;
Kb.limite = { x0: -70, x1: _b + 70, y0: -60, y1: $b + 60 };
var ac = function (ec, fc) { return [(ec - Wb) * Ob, (Zb - fc) * Ob]; };
function eixo(ec) { var fc = Tb[ec.pag.id]; if (!fc) return null; var gc = ac(fc.x1, fc.y1), hc = ac(fc.x2, fc.y2), ic = Math.sqrt((hc[0] - gc[0]) * (hc[0] - gc[0]) + (hc[1] - gc[1]) * (hc[1] - gc[1])); return { A: gc, B: hc, dl: ic, ux: (hc[0] - gc[0]) / ic, uy: (hc[1] - gc[1]) / ic }; }
Nb.forEach(function (ec) { var fc = eixo(ec); if (!fc) { Y(Pb, "opcoes.planta sem a parede " + ec.pag.id + ": ficou fora da planta."); return; } Rb(ec, fc.A, fc.ux, fc.uy); });
Nb.forEach(function (ec) {
var fc = eixo(ec); if (!fc) return;
Qb(ec).forEach(function (gc) { var hc = [fc.A[0] + (gc.x + gc.w / 2) * fc.ux * Ob, fc.A[1] + (gc.x + gc.w / 2) * fc.uy * Ob]; Kb.keep.push({ x0: hc[0] - 1.2, x1: hc[0] + 1.2, y0: hc[1] - 1.2, y1: hc[1] + 1.2 }); });
});
Nb.forEach(function (ec) {
var fc = eixo(ec); if (!fc) return;
function gc(jc) { return [fc.A[0] + jc * fc.ux * Ob, fc.A[1] + jc * fc.uy * Ob]; }
Qb(ec).forEach(function (jc) { var kc = gc(jc.x + jc.w / 2); Kb.rotulo(kc[0], kc[1], ec.pag.id + "-" + jc.id, Lb.nota, "EST-ARM-TEXTO", { dists: [6, 9, 13, 18, 24, 32, 42, 56] }); });
var hc = ec.pag.id + " (" + q(ec.pag.comprimento) + " m)", ic = null;
[0.5, 0.35, 0.65, 0.2, 0.8].forEach(function (jc) { if (ic) return; var kc = gc(ec.pag.comprimento * jc); ic = Kb.rotulo(kc[0], kc[1], hc, Lb.cabecalho, "EST-TITULO", { dists: [10, 16, 24, 34, 44, 56], silencioso: true }); });
if (!ic) { Kb.avisos = Kb.avisos || []; Kb.avisos.push("rótulo sem lugar livre: " + hc); }
});
} else {
var bc = Math.max.apply(null, Nb.map(function (ec) { return ec.pag.comprimento; })), cc = 30;
Kb.limite = { x0: -40, x1: bc * Ob + 30, y0: -26, y1: Nb.length * cc };
Nb.forEach(function (ec, fc) {
var gc = fc * cc;
Rb(ec, [0, gc], 1, 0);
Kb.texto(-4, gc + 0.35 * Lb.cabecalho, ec.pag.id, Lb.cabecalho, "EST-TITULO", { al: "D", peso: 0.12 });
Kb.cotaH(0, ec.pag.comprimento * Ob, gc + 10, gc + ec.pag.espessura / 200 * Ob, q(ec.pag.comprimento), null);
});
Nb.forEach(function (ec, fc) {
var gc = fc * cc;
Qb(ec).forEach(function (hc) { Kb.rotulo((hc.x + hc.w / 2) * Ob, gc - ec.pag.espessura / 200 * Ob, hc.id, Lb.nota, "EST-ARM-TEXTO", { dists: [5, 8, 11, 14, 17, 20], angs: [-90, -60, -120, -45, -135, -30, -150] }); });
});
}
Kb.avisos = (Kb.avisos || []).concat(Pb);
var dc = Kb.bbox();
return { D: Kb, b: dc, w: dc.w, h: dc.h, esc: Ib, coord: !!Mb };
}
function ya(Gb, Hb, Ib, Jb, Kb) {
var Lb = ua(Gb), Mb = {}, Nb = pa(Hb, false), Ob = pa(Hb, true);
var Pb = Hb.planta && j(Hb.planta.paredes).length ? "PLANTA DE LOCAÇÃO DOS REFORÇOS (PILARETES, VERGAS E CINTAS)" : "PLANTA ESQUEMÁTICA DOS REFORÇOS (PAREDES SEM COORDENADAS)";
var Qb = "QUADRO DE PILARETES, VERGAS, CONTRAVERGAS E CINTAS";
function Rb(dc) { return Mb[dc] || (Mb[dc] = xa(Gb, Hb, dc, Kb)); }
var Sb = L(va, Lb, {});
function Tb(dc) { var ec = Math.ceil(Lb.length / dc); return { k: dc, rows: ec, w: dc * Sb.w + (dc - 1) * qa, h: L(va, Lb.slice(0, ec), { larguras: Sb.cw }).h }; }
function Ub(dc, ec, fc) {
var gc = Math.max(dc.w, s(Pb, e.textos.titulo)), hc = Math.max(ec.w, s(Qb, e.textos.titulo));
var ic = G + dc.h, jc = G + ec.h;
var kc = [];
if (Math.max(gc, hc) <= fc.w && ic + qa + jc <= fc.h) kc.push({ tipo: "pilha", w: Math.max(gc, hc), h: ic + qa + jc, hP: ic });
if (gc + qa + hc <= fc.w && Math.max(ic, jc) <= fc.h) kc.push({ tipo: "lado", w: gc + qa + hc, h: Math.max(ic, jc), wPl: gc });
kc.forEach(function (lc) { lc.uso = Math.min(lc.w / fc.w, lc.h / fc.h); });
kc.sort(function (lc, mc) { return mc.uso - lc.uso; });
return kc[0] || null;
}
var Vb = [];
[1, 2, 3].forEach(function (dc) { e.escalas.planta.forEach(function (ec) { Nb.forEach(function (fc) { Vb.push([ec, fc, dc]); }); }); });
if (Ob.length > Nb.length) [1, 2].forEach(function (dc) { e.escalas.planta.forEach(function (ec) { Vb.push([ec, "A0", dc]); }); });
Vb.sort(function (dc, ec) { return (dc[2] - ec[2]) * 1000 + (dc[0] - ec[0]) * 10 + (["A3", "A2", "A1", "A0"].indexOf(dc[1]) - ["A3", "A2", "A1", "A0"].indexOf(ec[1])); });
Vb.sort(function (dc, ec) { return (dc[0] - ec[0]) || (dc[2] - ec[2]) || (["A3", "A2", "A1", "A0"].indexOf(dc[1]) - ["A3", "A2", "A1", "A0"].indexOf(ec[1])); });
for (var Wb = 0; Wb < Vb.length; Wb++) {
var Xb = Vb[Wb], Yb = oa(Xb[1]), Zb = Rb(Xb[0]), _b = Tb(Xb[2]), $b = Ub(Zb, _b, Yb.area);
if ($b && $(Yb, Jb, Kb).cabe) {
if (Xb[0] > 50) Y(Ib, "Planta de locação em 1:" + Xb[0] + " (o 1:50 do padrão não coube na folha).");
return { geo: Yb, planta: Zb, q: _b, arj: $b, lin: Lb, mq: Sb, tituloP: Pb, tituloQ: Qb };
}
}
var ac = oa(Ob[Ob.length - 1]), bc = Rb(e.escalas.planta[e.escalas.planta.length - 1]), cc = Tb(3);
Y(Ib, "Planta de locação e quadro de reforços não cabem juntos no " + ac.formato + ": conferir.");
return { geo: ac, planta: bc, q: cc, arj: { tipo: "pilha", w: Math.max(bc.w, cc.w), h: G * 2 + bc.h + qa + cc.h, hP: G + bc.h }, lin: Lb, mq: Sb, tituloP: Pb, tituloQ: Qb };
}
function za(Gb, Hb) {
var Ib = Hb.geo.area, Jb = Hb.arj, Kb = Ib.x + (Ib.w - Jb.w) / 2, Lb = Ib.y + (Ib.h - Jb.h) / 2, Mb = Hb.planta, Nb = Hb.q;
var Ob = Jb.tipo === "pilha" ? Kb : Kb + Jb.wPl + qa, Pb = Jb.tipo === "pilha" ? Lb + Jb.hP + qa : Lb;
J(Gb, Kb, Lb, Hb.tituloP, "ESCALA 1:" + Mb.esc);
Gb.mesclar(Mb.D, Kb - Mb.b.x0, Lb + G - Mb.b.y0);
J(Gb, Ob, Pb, Hb.tituloQ, "");
for (var Qb = 0; Qb < Nb.k; Qb++) {
var Rb = Hb.lin.slice(Qb * Nb.rows, (Qb + 1) * Nb.rows); if (!Rb.length) break;
M(Gb, Ob + Qb * (Hb.mq.w + qa), Pb + G, va, Rb, { al: wa, larguras: Hb.mq.cw });
}
return { escala: "1:" + Mb.esc };
}
function Aa(Gb) {
var Hb = {}; Gb.paredes.forEach(function (Ib) { if (Ib.pag && Ib.pag.catalogo) Hb[Ib.pag.espessura] = Ib.pag; });
return Object.keys(Hb).map(Number).sort(function (Ib, Jb) { return Ib - Jb; }).map(function (Ib) { return Hb[Ib]; });
}
function Ba(Gb, Hb, Ib, Jb) { Gb.meta = { n: Hb, titulo: "DETALHE " + Hb + " - " + Ib, escala: "ESCALA " + Jb }; }
function Ca(Gb, Hb, Ib, Jb, Kb, Lb) { Gb.ret(Hb, Ib, Jb, Kb, "EST-FORMA-CORTE"); if (Lb !== false) Gb.hachRet(Hb, Ib, Jb, Kb, 1.2); }
function Da(Gb, Hb, Ib, Jb, Kb) {
Gb.ret(Hb, Ib, Jb, Kb, "BLK-EPS");
var Lb = Math.max(2, Math.floor(Kb / 6)), Mb;
for (Mb = 0; Mb < Lb; Mb++) { var Nb = Ib + Mb * Kb / Lb, Ob = Ib + (Mb + 1) * Kb / Lb; Gb.poli([[Hb, Nb], [Hb + Jb, (Nb + Ob) / 2], [Hb, Ob]], "BLK-EPS", false); }
}
function Ea(Gb, Hb, Ib) {
var Jb = e.textos, Kb = 500, Lb = Ib[0].cfg, Mb = Lb.face, Nb = Hb.y + 32, Ob = 0.18, Pb = Hb.x + 20, Qb = [Ib[0]];
if (Ib.length > 1) Qb.push(Ib[Ib.length - 1]);
Ba(Hb, 1, "CORTE DA PEÇA (FACE / EPS / FACE)", "1:2");
Qb.forEach(function (Rb) {
var Sb = Rb.espessura / 100, Tb = Sb - 2 * Mb, Ub = Sb * Kb, Vb = Ob * Kb;
Gb.keep.push({ x0: Pb - 1, x1: Pb + Ub + 1, y0: Nb - 1, y1: Nb + Vb + 1 });
Ca(Gb, Pb, Nb, Mb * Kb, Vb); Da(Gb, Pb + Mb * Kb, Nb, Tb * Kb, Vb); Ca(Gb, Pb + (Mb + Tb) * Kb, Nb, Mb * Kb, Vb);
Gb.cotaH(Pb, Pb + Mb * Kb, Nb - 8, Nb, p(Mb), null, {}); Gb.cotaH(Pb + Mb * Kb, Pb + (Mb + Tb) * Kb, Nb - 8, Nb, p(Tb), null, { semExt: true }); Gb.cotaH(Pb + (Mb + Tb) * Kb, Pb + Ub, Nb - 8, Nb, p(Mb), null, { semExt: true });
Gb.cotaH(Pb, Pb + Ub, Nb - 17, Nb - 8, p(Sb) + " (peça " + Rb.espessura + ")", null, { semExt: true });
Gb.rotulo(Pb + (Mb + Tb / 2) * Kb, Nb + Vb * 0.7, "núcleo EPS", Jb.nota, "EST-TEXTO", { angs: [0, 180] });
Pb += Ub + 45;
});
Gb.rotulo(Hb.x + 20 + Mb * Kb / 2, Nb + Ob * Kb * 0.3, "face de microconcreto", Jb.nota, "EST-TEXTO", { angs: [-90, 90, -135, 135] });
Hb.nota = "Peça de 90 x 90 cm com faces de microconcreto de " + p(Mb) + " cm; núcleo de EPS com a espessura da peça menos " + p(2 * Mb) + " cm.";
}
function Fa(Gb, Hb, Ib) {
var Jb = e.textos, Kb = 100, Lb = Ib[Ib.length - 1], Mb = Lb.espessura / 100, Nb = Lb.cfg.face, Ob = Lb.cfg.junta, Pb = 0.60, Qb = Hb.x + 20, Rb = Hb.y + 24;
Ba(Hb, 2, "AMARRAÇÃO EM CANTO L (VISTA SUPERIOR, FIADAS ALTERNADAS)", "1:10");
function Sb(Xb, Yb, Zb, _b) {
var $b = Xb * Kb, ac = Yb * Kb, bc = Zb * Kb, cc = _b * Kb;
Gb.ret($b, ac, bc, cc, "EST-FORMA-VISTA");
if (Zb >= _b) { Gb.linha($b, ac + Nb * Kb, $b + bc, ac + Nb * Kb, "BLK-EPS"); Gb.linha($b, ac + cc - Nb * Kb, $b + bc, ac + cc - Nb * Kb, "BLK-EPS"); }
else { Gb.linha($b + Nb * Kb, ac, $b + Nb * Kb, ac + cc, "BLK-EPS"); Gb.linha($b + bc - Nb * Kb, ac, $b + bc - Nb * Kb, ac + cc, "BLK-EPS"); }
}
var Tb = [Qb, Qb + 100], Ub;
for (Ub = 0; Ub < 2; Ub++) {
var Vb = Tb[Ub] / Kb, Wb = Rb / Kb;
if (Ub === 0) { Sb(Vb, Wb, Pb, Mb); Sb(Vb, Wb + Mb + Ob, Mb, Pb); }
else { Sb(Vb, Wb, Mb, Pb); Sb(Vb + Mb + Ob, Wb, Pb - Mb - Ob, Mb); }
Gb.keep.push({ x0: Tb[Ub] - 1, x1: Tb[Ub] + Pb * Kb + 1, y0: Rb - 1, y1: Rb + (Ub === 0 ? Mb + Ob + Pb : Pb) * Kb + 1 });
Gb.texto(Tb[Ub], Rb - 6, Ub === 0 ? "FIADA ÍMPAR" : "FIADA PAR", Jb.letraCorte, "EST-TITULO", { al: "E", peso: 0.12 });
}
Gb.cotaV(Rb, Rb + Mb * Kb, Qb - 10, Qb, p(Mb), null);
Gb.rotulo(Qb + 100 + (Mb + Ob / 2) * Kb, Rb + (Mb / 2) * Kb, "junta " + p(Ob), Jb.nota, "EST-TEXTO", { angs: [-30, 30, 0] });
Hb.nota = "Em cada fiada uma parede passa e a outra encosta, com junta de " + p(Ob) + " cm; a posição inverte na fiada seguinte. Transpasse mínimo: " + Math.round(Lb.cfg.transpasseMin * 100) + " % do comprimento da peça.";
}
function Ga(Gb, Hb, Ib) {
var Jb = e.textos, Kb = 100, Lb = Ib[0], Mb = Lb.espessura / 100, Nb = Ib[Ib.length - 1].espessura / 100, Ob = Lb.cfg.face, Pb = Lb.cfg.junta, Qb = b.DIRETRIZ.ancoragemLigacao;
var Rb = Hb.x + 20, Sb = Hb.y + 26, Tb = 1.0, Ub = 0.65;
Ba(Hb, 3, "ENCONTRO EM T COM GRAMPO (VISTA SUPERIOR)", "1:10");
Gb.ret(Rb, Sb, Tb * Kb, Mb * Kb, "EST-FORMA-VISTA"); Gb.linha(Rb, Sb + Ob * Kb, Rb + Tb * Kb, Sb + Ob * Kb, "BLK-EPS"); Gb.linha(Rb, Sb + Mb * Kb - Ob * Kb, Rb + Tb * Kb, Sb + Mb * Kb - Ob * Kb, "BLK-EPS");
var Vb = Rb + (Tb - Nb) / 2 * Kb, Wb = Sb + (Mb + Pb) * Kb;
Gb.ret(Vb, Wb, Nb * Kb, Ub * Kb, "EST-FORMA-VISTA"); Gb.linha(Vb + Ob * Kb, Wb, Vb + Ob * Kb, Wb + Ub * Kb, "BLK-EPS"); Gb.linha(Vb + Nb * Kb - Ob * Kb, Wb, Vb + Nb * Kb - Ob * Kb, Wb + Ub * Kb, "BLK-EPS");
Gb.keep.push({ x0: Rb - 1, x1: Rb + Tb * Kb + 1, y0: Sb - 1, y1: Wb + Ub * Kb + 1 });
var Xb = Vb + Nb * Kb / 2, Yb = Sb + Mb * Kb / 2, Zb = Math.min(Wb + Ub * Kb - 2, Yb + (Mb / 2 + Pb + Qb) * Kb);
Gb.poli([[Xb - Qb * Kb, Yb], [Xb, Yb], [Xb, Zb]], "EST-ARM-LONG", false);
Gb.cotaH(Xb - Qb * Kb, Xb, Sb - 8, Sb, "≥ " + p(Qb), null);
Gb.cotaV(Wb, Zb, Vb + Nb * Kb + 14, Vb + Nb * Kb, "≥ " + p(Qb), null);
Gb.rotulo(Xb - Qb * Kb / 2, Yb, "grampo Ø [a definir]", Jb.nota, "EST-ARM-TEXTO", { angs: [180, 0, -90] });
Hb.nota = ["Um grampo por fiada no encontro, com ancoragem mínima de " + p(Qb) + " cm em cada parede.", "Bitola e comprimento do grampo: [a definir]."];
}
function Ha(Gb, Hb) {
if (!Gb) return null; var Ib = Gb.e;
return Ib.barras + " N" + Gb.pos + " Ø " + Ib.bitola + (Hb ? " C/" + p(Hb) : "") + " C=" + Math.round(Ib.comprimento * 100);
}
function Ia(Gb, Hb) {
if (Gb.tipo === "pilarete") return Hb.cfg.aco && Hb.cfg.aco.pilarete ? Hb.cfg.aco.pilarete.estriboEsp : 0;
return Gb.calc && Gb.calc.cisalhamento ? Gb.calc.cisalhamento.s : 0;
}
function Ja(Gb, Hb, Ib, Jb, Kb, Lb) {
var Mb = e.textos, Nb = 200, Ob = Jb.espessura / 100, Pb = Jb.cfg.face, Qb = Jb.catalogo.concreto, Rb = 0.36, Sb = Ob * Nb, Tb = Rb * Nb;
var Ub = Lb, Vb = Ib + (Rb - Ub) / 2 * Nb, Wb = Hb + (Ob - Qb) / 2 * Nb, Xb = Kb.arm;
Ca(Gb, Hb, Ib, Pb * Nb, Tb); Ca(Gb, Hb + Sb - Pb * Nb, Ib, Pb * Nb, Tb);
Da(Gb, Hb + Pb * Nb, Ib, (Ob - 2 * Pb) * Nb, Math.max(0, Vb - Ib)); Da(Gb, Hb + Pb * Nb, Vb + Ub * Nb, (Ob - 2 * Pb) * Nb, Math.max(0, Ib + Tb - Vb - Ub * Nb));
Gb.ret(Wb, Vb, Qb * Nb, Ub * Nb, "EST-FORMA-CORTE"); Gb.hachRet(Wb, Vb, Qb * Nb, Ub * Nb, 1.2);
Gb.keep.push({ x0: Hb - 1, x1: Hb + Sb + 1, y0: Ib - 1, y1: Ib + Tb + 1 });
var Yb = 0.03, Zb = Wb + Yb * Nb, _b = Vb + Yb * Nb, $b = (Qb - 2 * Yb) * Nb, ac = (Ub - 2 * Yb) * Nb;
Gb.ret(Zb, _b, $b, ac, "EST-ARM-ESTRIBO");
var bc = Xb ? Xb.n : 2, cc = Xb ? Xb.bit : 8, dc = Math.max(0.8, cc / 1000 * Nb / 2), ec, fc = [];
var gc = Kb.tipo === "cinta" && Kb.calc, hc = gc ? Kb.calc.arranjoNeg : null, ic = gc && Kb.calc.ventoHorizontal ? Kb.calc.ventoHorizontal.arranjo : null;
var jc = [], kc = [], lc = hc ? Math.max(0.8, hc.phi / 1000 * Nb / 2) : dc, mc = ic ? Math.max(0.8, ic.phi / 1000 * Nb / 2) : dc;
var nc = !gc && bc > 3 && ac > 2 * (dc * 2 + 2) ? 2 : 1, oc = nc === 2 ? Math.floor(bc / 2) : 0, pc = bc - oc;
function qc(xc, yc, zc, Ac) { if (xc === 1) { zc.push([Zb + $b / 2, yc]); return; } for (ec = 0; ec < xc; ec++) zc.push([Zb + Ac + 1 + ec * ($b - 2 * (Ac + 1)) / (xc - 1), yc]); }
qc(pc, _b + ac - dc - 1, fc, dc); if (oc) qc(oc, _b + dc + 1, fc, dc);
if (hc) qc(hc.n, _b + lc + 1, jc, lc);
if (ic) for (ec = 0; ec < ic.n; ec++) { var rc = _b + ac * (ec + 1) / (ic.n + 1); kc.push([Zb + mc + 1, rc], [Zb + $b - mc - 1, rc]); }
fc.forEach(function (xc) { Gb.circ(xc[0], xc[1], dc, "EST-ARM-SECAO", true); });
jc.forEach(function (xc) { Gb.circ(xc[0], xc[1], lc, "EST-ARM-SECAO", true); });
kc.forEach(function (xc) { Gb.circ(xc[0], xc[1], mc, "EST-ARM-SECAO", true); });
Gb.cotaH(Wb, Wb + Qb * Nb, Ib - 8, Ib, p(Qb), null, {});
Gb.cotaV(Vb, Vb + Ub * Nb, Hb + Sb + 12, Hb + Sb, p(Ub), null);
Gb.cotaH(Hb, Hb + Sb, Ib + Tb + 9, Ib + Tb, p(Ob), null);
var sc = Ha(Kb.en.main) || ((Xb ? Xb.n : "?") + " N1 Ø " + (Xb ? Xb.bit : "?") + " C=[a definir]");
Gb.rotulo(fc[0] ? fc[0][0] : Zb, fc[0] ? fc[0][1] : _b, sc, Mb.notacao, "EST-ARM-TEXTO", { angs: [180, 135, -135] });
var tc = gc ? Ha(Kb.en.sup) : null, uc = gc ? Ha(Kb.en.lat) : null;
if (tc && jc[0]) Gb.rotulo(jc[0][0], jc[0][1], tc, Mb.notacao, "EST-ARM-TEXTO", { angs: [180, 135, -135, 90] });
if (uc && kc[0]) Gb.rotulo(kc[0][0], kc[0][1], uc + " (por face)", Mb.notacao, "EST-ARM-TEXTO", { angs: [180, 160, 200] });
var vc = Ha(Kb.en.estribo, Ia(Kb, Jb)), wc = Ha(Kb.en.porta);
if (vc) Gb.rotulo(Zb + $b, _b + ac * 0.5, vc, Mb.notacao, "EST-ARM-TEXTO", { angs: [0, 30, -30] });
if (wc) Gb.rotulo(Zb + $b / 2, _b + 1, wc, Mb.notacao, "EST-ARM-TEXTO", { angs: [-90, -45, -135] });
return { w: Sb, h: Tb };
}
function Ka(Gb, Hb) {
var Ib = null;
Gb.paredes.forEach(function (Jb) { if (!Ib && Jb.pag && Jb.pag.reforcos) W(Jb).forEach(function (Kb) { if (!Ib && Kb.tipo === Hb && Kb.calc && Kb.arm) Ib = { w: Jb, x: Kb }; }); });
return Ib;
}
function La(Gb, Hb, Ib) {
var Jb = e.textos, Kb = Ka(Ib, "verga");
Ba(Hb, 4, "VERGA EMBUTIDA (CORTE TRANSVERSAL)", "1:5");
if (!Kb) { Gb.texto(Hb.x, Hb.y + 30, "Sem verga calculada nesta obra.", Jb.nota, "EST-TEXTO", { al: "E" }); return; }
Ja(Gb, Hb.x + 90, Hb.y + 30, Kb.w.pag, Kb.x, Kb.x.calc.h || Kb.x.r.h);
Hb.nota = "Seção de referência: " + Kb.x.r.id + " (parede " + Kb.w.pag.id + "), " + R(Kb.x.calc.armadura) + "; as demais vergas no quadro de reforços. Disposição das barras esquemática; cobrimento conforme NBR 6118, Tabela 7.2 (CAA " + k(Ib.parametros && Ib.parametros.caa) + ").";
}
function Ma(Gb, Hb, Ib) {
var Jb = e.textos, Kb = Ka(Ib, "cinta");
Ba(Hb, 6, "CINTA DE RESPALDO (CORTE TRANSVERSAL)", "1:5");
if (!Kb) { Gb.texto(Hb.x, Hb.y + 30, "Sem cinta calculada nesta obra.", Jb.nota, "EST-TEXTO", { al: "E" }); return; }
Ja(Gb, Hb.x + 90, Hb.y + 30, Kb.w.pag, Kb.x, Kb.x.calc.h || Kb.x.r.h);
Hb.nota = "Seção de referência: " + Kb.x.r.id + " (parede " + Kb.w.pag.id + "), " + R(Kb.x.calc.armadura) + ". Armadura inferior: momento positivo no vão; superior: momento negativo nos apoios; lateral: flexão horizontal por vento, quando não há diafragma no topo. Disposição das barras esquemática.";
}
function Na(Gb, Hb, Ib) {
var Jb = e.textos, Kb = 200, Lb = Ka(Ib, "pilarete");
Ba(Hb, 5, "PILARETE (SEÇÃO EM PLANTA)", "1:5");
if (!Lb) { Gb.texto(Hb.x, Hb.y + 30, "Sem pilarete calculado nesta obra.", Jb.nota, "EST-TEXTO", { al: "E" }); return; }
var Mb = Lb.w.pag, Nb = Mb.espessura / 100, Ob = Mb.cfg.face, Pb = Mb.catalogo.concreto, Qb = Lb.x.calc.b || Mb.cfg.pilarete.largura, Rb = 0.50, Sb = Hb.x + 60, Tb = Hb.y + 32, Ub = Lb.x.arm;
var Vb = Sb + (Rb - Qb) / 2 * Kb, Wb = Tb + (Nb - Pb) / 2 * Kb;
Ca(Gb, Sb, Tb, Rb * Kb, Ob * Kb); Ca(Gb, Sb, Tb + (Nb - Ob) * Kb, Rb * Kb, Ob * Kb);
Da(Gb, Sb, Tb + Ob * Kb, Vb - Sb, (Nb - 2 * Ob) * Kb); Da(Gb, Vb + Qb * Kb, Tb + Ob * Kb, Sb + Rb * Kb - Vb - Qb * Kb, (Nb - 2 * Ob) * Kb);
Gb.ret(Vb, Wb, Qb * Kb, Pb * Kb, "EST-FORMA-CORTE"); Gb.hachRet(Vb, Wb, Qb * Kb, Pb * Kb, 1.2);
Gb.keep.push({ x0: Sb - 1, x1: Sb + Rb * Kb + 1, y0: Tb - 1, y1: Tb + Nb * Kb + 1 });
var Xb = 0.03, Yb = Vb + Xb * Kb, Zb = Wb + Xb * Kb, _b = (Qb - 2 * Xb) * Kb, $b = (Pb - 2 * Xb) * Kb, ac = Math.max(0.9, Ub.bit / 1000 * Kb / 2);
Gb.ret(Yb, Zb, _b, $b, "EST-ARM-ESTRIBO");
var bc = [[Yb + ac + 1, Zb + ac + 1], [Yb + _b - ac - 1, Zb + ac + 1], [Yb + ac + 1, Zb + $b - ac - 1], [Yb + _b - ac - 1, Zb + $b - ac - 1]];
bc.forEach(function (fc) { Gb.circ(fc[0], fc[1], ac, "EST-ARM-SECAO", true); });
Gb.cotaH(Vb, Vb + Qb * Kb, Tb - 8, Tb, p(Qb), null, {});
Gb.cotaV(Wb, Wb + Pb * Kb, Sb + Rb * Kb + 12, Sb + Rb * Kb, p(Pb), null);
Gb.cotaV(Tb, Tb + Nb * Kb, Sb - 12, Sb, p(Nb), null);
var cc = Lb.x.q, dc = Ha(Lb.x.en.main) || (Ub.n + " N1 Ø " + Ub.bit + " C=[a definir]"), ec = Ha(Lb.x.en.estribo, Ia(Lb.x, Mb));
Gb.rotulo(bc[3][0], bc[3][1], dc, Jb.notacao, "EST-ARM-TEXTO", { angs: [30, 0, -30, 60] });
if (ec) Gb.rotulo(Yb + _b, Zb + $b * 0.5, ec, Jb.notacao, "EST-ARM-TEXTO", { angs: [-30, -60, 0, 20] });
Hb.nota = "Seção de referência: " + Lb.x.r.id + " (parede " + Mb.id + "), " + R(Lb.x.calc.armadura) + (Lb.x.status === "difere" ? "; o quantitativo traz " + (cc ? cc.barras + " Ø " + cc.bitola : "-") + " (ver quadro de reforços)." : "; os demais pilaretes no quadro de reforços.");
}
function Oa(Gb, Hb, Ib) {
var Jb = e.textos, Kb = 500, Lb = Ib[0], Mb = Lb.cfg.junta, Nb = (Lb.cfg.tratamento && Lb.cfg.tratamento.telaLarguraM) || 0.10;
Ba(Hb, 7, "TRATAMENTO DE JUNTA (CAMADAS)", "1:5 (espessuras das camadas fora de escala)");
var Ob = Hb.x + 20, Pb = Hb.y + 30, Qb = 0.14, Rb = 0.14 * Kb, Sb = Ob + Qb * Kb;
Ca(Gb, Ob, Pb, Qb * Kb, Rb, true); Ca(Gb, Sb + Mb * Kb, Pb, Qb * Kb, Rb, true);
Gb.ret(Sb, Pb, Mb * Kb, Rb, "EST-FORMA-VISTA");
Gb.keep.push({ x0: Ob - 1, x1: Sb + Mb * Kb + Qb * Kb + 1, y0: Pb - 1, y1: Pb + Rb + 1 });
var Tb = Sb + Mb * Kb / 2, Ub = Nb * Kb, Vb = Ub + 0.06 * Kb;
Gb.ret(Tb - Vb / 2, Pb - 5, Vb, 2.2, "BLK-TRATAMENTO");
Gb.ret(Tb - Ub / 2, Pb - 2.8, Ub, 1.2, "BLK-TRATAMENTO"); Gb.hachRet(Tb - Ub / 2, Pb - 2.8, Ub, 1.2, 0.8);
Gb.linha(Ob, Pb - 0.6, Sb + Mb * Kb + Qb * Kb, Pb - 0.6, "BLK-TRATAMENTO");
Gb.keep.push({ x0: Tb - Vb / 2 - 1, x1: Tb + Vb / 2 + 1, y0: Pb - 6, y1: Pb });
Gb.cotaH(Sb, Sb + Mb * Kb, Pb + Rb + 9, Pb + Rb, p(Mb), null);
Gb.cotaH(Tb - Ub / 2, Tb + Ub / 2, Pb - 16, Pb - 5, p(Nb), null);
Gb.rotulo(Tb + Vb / 4, Pb - 3.9, "1) selador; 2) AC-III; 3) tela de fibra de vidro; 4) AC-III", Jb.nota, "EST-TEXTO", { angs: [0] });
Gb.rotulo(Tb, Pb + Rb * 0.6, "argamassa de assentamento na junta", Jb.nota, "EST-TEXTO", { angs: [0, 180, -45] });
Hb.nota = ["Sequência do tratamento conforme orientação de montagem do fabricante (11/06/2026): selador, argamassa AC-III, tela de fibra de vidro com " + p(Nb) + " cm de largura e nova camada de AC-III.", "Espessura das camadas: [a definir]."];
}
function Pa(Gb, Hb, Ib) {
var Jb = e.textos, Kb = 200, Lb = Ib[Ib.length - 1], Mb = b.DIRETRIZ, Nb = Mb.encunhamentoMin, Ob = Mb.ancoragemLigacao, Pb = Lb.espessura / 100;
Ba(Hb, 8, "ENCUNHAMENTO E LIGAÇÃO À ESTRUTURA", "1:5");
var Qb = Hb.x + 40, Rb = Hb.y + 30, Sb = Pb * Kb, Tb = 0.14 * Kb, Ub = 0.30 * Kb, Vb = Rb + Tb;
Gb.ret(Qb - 25, Rb, Sb + 50, Tb, "EST-FORMA-CORTE"); Gb.hachRet(Qb - 25, Rb, Sb + 50, Tb, 1.6);
Gb.ret(Qb, Vb + Nb * Kb, Sb, Ub, "EST-FORMA-VISTA");
Gb.keep.push({ x0: Qb - 26, x1: Qb + Sb + 26, y0: Rb - 1, y1: Vb + Nb * Kb + Ub + 1 });
Gb.cotaV(Vb, Vb + Nb * Kb, Qb + Sb + 12, Qb + Sb, "≥ " + p(Nb), null);
var Wb = Qb + Sb / 2;
Gb.poli([[Wb, Rb + 3], [Wb, Vb + Nb * Kb + Ob * Kb]], "EST-ARM-LONG", false);
Gb.cotaV(Vb + Nb * Kb, Vb + Nb * Kb + Ob * Kb, Qb - 12, Qb, "≥ " + p(Ob), null);
Gb.cotaV(Rb + 3, Vb, Qb - 24, Qb, "≥ " + p(Ob), null, { semExt: true });
Gb.rotulo(Wb, Vb + Nb * Kb / 2, "encunhamento: material [a definir]", Jb.nota, "EST-TEXTO", { angs: [0, 180] });
Gb.rotulo(Qb + Sb / 2, Rb + Tb / 2, "laje / viga / cinta", Jb.nota, "EST-TEXTO", { angs: [90, 0, 180] });
Hb.nota = ["Encunhamento mínimo de " + p(Nb) + " cm. Ligação à estrutura em cada fiada, com ancoragem mínima de " + p(Ob) + " cm (Diretriz SiNAT nº 019).", "Bitola da barra de ligação e material do encunhamento: [a definir]."];
}
var Qa = [
function (Gb, Hb, Ib, Jb) { Ea(Gb, Hb, Jb); }, function (Gb, Hb, Ib, Jb) { Fa(Gb, Hb, Jb); },
function (Gb, Hb, Ib, Jb) { Ga(Gb, Hb, Jb); }, function (Gb, Hb, Ib) { La(Gb, Hb, Ib); },
function (Gb, Hb, Ib) { Na(Gb, Hb, Ib); }, function (Gb, Hb, Ib) { Ma(Gb, Hb, Ib); },
function (Gb, Hb, Ib, Jb) { Oa(Gb, Hb, Jb); }, function (Gb, Hb, Ib, Jb) { Pa(Gb, Hb, Jb); }
];
function Ra(Gb, Hb, Ib, Jb) {
var Kb = Aa(Gb);
return (Jb || Qa).map(function (Lb, Mb) {
var Nb = new x(Ib), Ob = { x: 0, y: 0, w: 300, h: 140, meta: { n: Mb + 1, titulo: "DETALHE " + (Mb + 1), escala: "" }, nota: "" };
Nb.limite = { x0: -2, x1: Ob.w + 2, y0: 0, y1: Ob.h + 4 };
try { Lb(Nb, Ob, Gb, Kb); } catch (Qb) { Y(Hb, "Detalhe " + (Mb + 1) + ": " + (Qb && Qb.message ? Qb.message : Qb)); }
var Pb = Nb.bbox();
return { D: Nb, b: Pb, w: Math.max(Pb.w, 1), h: Math.max(Pb.h, 1), meta: Ob.meta, nota: Ob.nota };
});
}
var Sa = 12, Ta = 12;
function Ua(Gb, Hb) { var Ib = []; (Array.isArray(Gb) ? Gb : (Gb ? [Gb] : [])).forEach(function (Jb) { var Kb = v(Jb); Z(Jb, e.textos.nota, Hb).forEach(function (Lb) { Ib.push({ s: Lb, pend: Kb }); }); }); return Ib; }
function Va(Gb, Hb, Ib, Jb, Kb, Lb) {
var Mb = Ra(Gb, Ib, Kb, Lb), Nb = e.textos, Ob = pa(Hb, true), Pb = null;
function Qb(Ub, Vb) {
var Wb = Math.ceil(Mb.length / Vb), Xb = (Ub.w - (Vb - 1) * Sa) / Vb, Yb = [], Zb;
for (Zb = 0; Zb < Mb.length; Zb++) if (Mb[Zb].w > Xb) return null;
for (var _b = 0; _b < Wb; _b++) {
var $b = Mb.slice(_b * Vb, (_b + 1) * Vb), ac = 0, bc = 0, cc = 0;
$b.forEach(function (ec) {
ac = Math.max(ac, I(ec.meta.titulo, Xb)); bc = Math.max(bc, ec.h);
cc = Math.max(cc, ec.nota && ec.nota.length ? Ua(ec.nota, Xb).length * Nb.nota * 1.45 + 4 : 0);
});
Yb.push({ hT: ac, hD: bc, hN: cc, h: ac + bc + cc });
}
var dc = Yb.reduce(function (ec, fc) { return ec + fc.h; }, 0) + (Wb - 1) * Ta;
return dc <= Ub.h ? { cols: Vb, rows: Wb, cw: Xb, hs: Yb, H: dc } : null;
}
for (var Rb = 0; Rb < Ob.length && !Pb; Rb++) {
var Sb = oa(Ob[Rb]); if (!$(Sb, Jb, Kb).cabe) continue;
[2, 3, 4].forEach(function (Ub) { var Vb = Qb(Sb.area, Ub); if (Vb && (!Pb || Vb.H / Sb.area.h > Pb.gr.H / Sb.area.h)) Pb = { geo: Sb, gr: Vb }; });
}
if (!Pb) {
var Tb = oa(Ob[Ob.length - 1]);
Y(Ib, "Detalhes típicos não cabem na folha " + Tb.formato + ": conferir.");
Pb = { geo: Tb, gr: Qb({ w: Tb.area.w, h: 1e9 }, 2) || { cols: 2, rows: 4, cw: (Tb.area.w - Sa) / 2, hs: [], H: 0 } };
}
return { geo: Pb.geo, gr: Pb.gr, comps: Mb };
}
function Wa(Gb, Hb) {
var Ib = Hb.geo.area, Jb = Hb.gr, Kb = e.textos, Lb = Ib.h - Jb.H, Mb = Ta + (Jb.rows > 1 ? Math.min(30, Lb / (Jb.rows + 1)) : 0);
var Nb = Ib.y + (Ib.h - (Jb.H + (Mb - Ta) * (Jb.rows - 1))) / 2;
for (var Ob = 0; Ob < Jb.rows; Ob++) {
var Pb = Jb.hs[Ob] || { hT: G, hD: 100, hN: 10, h: 120 };
for (var Qb = 0; Qb < Jb.cols; Qb++) {
var Rb = Ob * Jb.cols + Qb, Sb = Hb.comps[Rb]; if (!Sb) break;
var Tb = Ib.x + Qb * (Jb.cw + Sa);
J(Gb, Tb, Nb, Sb.meta.titulo, Sb.meta.escala, Jb.cw);
Gb.mesclar(Sb.D, Tb + (Jb.cw - Sb.w) / 2 - Sb.b.x0, Nb + Pb.hT + (Pb.hD - Sb.h) / 2 - Sb.b.y0);
if (Sb.nota && Sb.nota.length) { var Ub = Nb + Pb.hT + Pb.hD + 4; Ua(Sb.nota, Jb.cw).forEach(function (Vb, Wb) { Gb.texto(Tb, Ub + Kb.nota * 0.8 + Wb * Kb.nota * 1.45, Vb.s, Kb.nota, Vb.pend ? "BLK-PENDENTE" : "EST-TEXTO", { al: "E", cor: Vb.pend ? g : null }); }); }
}
Nb += Pb.h + Mb;
}
return { escala: "INDICADA" };
}
function Xa(Gb) {
var Hb = [], Ib = {}, Jb = { "50A": 0, "60B": 0 }, Kb = 0;
Gb.paredes.forEach(function (Lb) {
if (!Lb.pag || !Lb.pag.quant) return;
Kb += Lb.pag.quant.concretoM3;
var Mb = {}, Nb = [], Ob = {};
W(Lb).forEach(function (Pb) { Ob[Pb.r.id] = Pb.r.id + " (" + X(Pb.tipo) + ")"; });
S(Lb).forEach(function (Pb) {
var Qb = T(Lb, Pb.elemento), Rb = Qb ? Qb.id : Pb.elemento;
if (!Mb[Rb]) { Mb[Rb] = []; Nb.push(Rb); }
Mb[Rb].push(Pb);
});
Nb.forEach(function (Pb) {
var Qb = Mb[Pb];
Hb.push({ titulo: Lb.pag.id + " - " + (Ob[Pb] || Pb) });
Qb.forEach(function (Rb, Sb) {
var Tb = O(Rb.bitola), Ub = Math.round(Rb.comprimento * 100), Vb = Rb.kg;
Hb.push({ aco: Tb, pos: "N" + (Sb + 1), bit: Rb.bitola, quant: Rb.barras, unit: Ub, total: Math.round(Rb.metros * 100), kg: Vb, parede: Lb.pag.id, elemento: Pb, nome: Rb.elemento });
var Wb = Tb + "|" + Rb.bitola; Ib[Wb] = Ib[Wb] || { aco: Tb, bit: Rb.bitola, m: 0, kg: 0 };
Ib[Wb].m += Rb.metros; Ib[Wb].kg += Vb; Jb[Tb] += Vb;
});
});
});
return { linhas: Hb, resumo: Object.keys(Ib).map(function (Lb) { return Ib[Lb]; }).sort(function (Lb, Mb) { return Lb.aco === Mb.aco ? Lb.bit - Mb.bit : (Lb.aco < Mb.aco ? -1 : 1); }), pesoTotal: Jb, concretoM3: Kb };
}
function Ya(Gb) {
if (Gb.titulo) return { titulo: Gb.titulo };
return [Gb.aco, Gb.pos, String(Gb.bit).replace(".", ","), String(Gb.quant), String(Gb.unit), String(Gb.total), o(Gb.kg, 2)];
}
var Za = ["AÇO", "POS", "BIT (mm)", "QUANT", ["COMPR", "UNIT (cm)"], ["COMPR", "TOTAL (cm)"], "PESO (kg)"], _a = ["C", "C", "D", "D", "D", "D", "D"];
function $a(Gb, Hb) {
var Ib = Math.ceil(Gb.length / Hb), Jb = [], Kb = [];
Gb.forEach(function (Lb, Mb) {
var Nb = Lb.titulo !== undefined, Ob = Gb.length - Mb;
if (Kb.length && Jb.length < Hb - 1 && (Kb.length >= Ib || (Nb && Kb.length >= Ib - 2 && Ob > 2))) { Jb.push(Kb); Kb = []; }
Kb.push(Lb);
});
if (Kb.length) Jb.push(Kb);
return Jb;
}
function ab(Gb, Hb) {
var Ib = new x(Hb), Jb = e.textos, Kb = 0;
Kb += J(Ib, 0, 0, "RESUMO AÇO CA 50-60", "");
var Lb = Gb.resumo.map(function (Pb) { return [Pb.aco, String(Pb.bit).replace(".", ","), o(Pb.m, 1), o(Pb.kg, 1)]; });
var Mb = M(Ib, 0, Kb, e.tabelas.resumo, Lb, { al: ["C", "D", "D", "D"] });
Kb += Mb.h + 6;
var Nb = ["Peso Total 50A = " + o(Gb.pesoTotal["50A"], 1) + " kg", "Peso Total 60B = " + o(Gb.pesoTotal["60B"], 1) + " kg", "Volume de Concreto = " + o(Gb.concretoM3, 3) + " m3"];
Nb.forEach(function (Pb) { Ib.texto(0, Kb + Jb.tabela * 1.2 * 0.8, Pb, Jb.tabela * 1.2, "EST-TEXTO", { al: "E", peso: 0.08 }); Kb += Jb.tabela * 1.2 * 1.5; });
Kb += 2;
Z("Quantidades sem acréscimo de perda. 50A = aço CA-50; 60B = aço CA-60 (Ø 5,0 mm em CA-60).", Jb.nota, Math.max(Mb.w, 90)).forEach(function (Pb) { Ib.texto(0, Kb + Jb.nota * 0.8, Pb, Jb.nota, "EST-TEXTO", { al: "E" }); Kb += Jb.nota * 1.45; });
var Ob = Ib.bbox();
return { D: Ib, b: Ob, w: Ob.w, h: Ob.h };
}
function bb(Gb, Hb, Ib, Jb, Kb) {
var Lb = Gb.linhas.map(Ya), Mb = L(Za, Lb), Nb = ab(Gb, Kb), Ob = pa(Hb, false), Pb = Mb.hl;
function Qb($b) {
var ac = $b.area, bc = ac.h - G, cc = Math.floor((bc - Mb.hCab) / Pb);
if (cc < 6) return null;
for (var dc = Math.max(1, Math.ceil(Lb.length / cc)); dc <= 8; dc++) {
var ec = $a(Lb, dc), fc = 0, gc = true;
ec.forEach(function (ic) { var jc = Mb.hCab + ic.length * Pb; fc = Math.max(fc, jc); if (jc > bc + 1e-6) gc = false; });
if (!gc) continue;
var hc = ec.length * Mb.w + (ec.length - 1) * 8;
if (hc + qa + Nb.w <= ac.w && Math.max(fc, Nb.h - G) <= bc) return { blocos: ec, w: hc + qa + Nb.w, h: G + Math.max(fc, Nb.h - G), resumo: "lado", wTab: hc };
if (hc <= ac.w && Math.max(hc, Nb.w) <= ac.w && G + fc + qa + Nb.h <= ac.h) return { blocos: ec, w: Math.max(hc, Nb.w), h: G + fc + qa + Nb.h, resumo: "baixo", wTab: hc, hTab: fc };
if (hc > ac.w) return null;
}
return null;
}
for (var Rb = 0; Rb < Ob.length; Rb++) {
var Sb = oa(Ob[Rb]); if (!$(Sb, Jb, Kb).cabe) continue;
var Tb = Qb(Sb); if (Tb) return [{ geo: Sb, c: Tb, res: Nb, larguras: Mb.cw, n: 1, total: 1 }];
}
var Ub = oa(Ob[Ob.length - 1]), Vb = Ub.area, Wb = Math.max(8, Math.floor((Vb.h - G - Mb.hCab) / Pb)), Xb = Math.max(1, Math.floor((Vb.w + 8) / (Mb.w + 8)));
var Yb = $a(Lb, Math.ceil(Lb.length / Wb) + 1), Zb = [];
for (var _b = 0; _b < Yb.length; _b += Xb) Zb.push(Yb.slice(_b, _b + Xb));
return Zb.map(function ($b, ac) { return { geo: Ub, c: { blocos: $b, w: $b.length * Mb.w + ($b.length - 1) * 8, h: Vb.h, resumo: ac === Zb.length - 1 ? "baixo" : null }, res: Nb, larguras: Mb.cw, n: ac + 1, total: Zb.length }; });
}
function cb(Gb, Hb) {
var Ib = Hb.geo.area, Jb = Hb.c, Kb = Ib.x + (Ib.w - Jb.w) / 2, Lb = Jb.h >= Ib.h - 1 ? Ib.y : Ib.y + (Ib.h - Jb.h) / 2, Mb = e.textos;
J(Gb, Kb, Lb, "TABELA DE AÇO" + (Hb.total > 1 ? " - " + Hb.n + "/" + Hb.total : ""), "");
var Nb = Kb, Ob = 0;
Jb.blocos.forEach(function (Pb) { var Qb = M(Gb, Nb, Lb + G, Za, Pb, { al: _a, larguras: Hb.larguras }); Nb += Qb.w + 8; Ob = Math.max(Ob, Qb.h); });
if (Jb.resumo === "lado") Gb.mesclar(Hb.res.D, Kb + Jb.wTab + qa - Hb.res.b.x0, Lb - Hb.res.b.y0);
else if (Jb.resumo === "baixo") Gb.mesclar(Hb.res.D, Kb - Hb.res.b.x0, Lb + G + Ob + qa - Hb.res.b.y0);
else Gb.texto(Kb, Lb + G + Ob + 8, "continua na folha seguinte", Mb.nota, "EST-TEXTO", { al: "E" });
return { escala: "INDICADA" };
}
function db(Gb, Hb, Ib, Jb, Kb, Lb, Mb) {
var Nb = (Array.isArray(Kb) ? Kb : (Kb ? [Kb] : [])).filter(Boolean);
var Ob = a.carimboRA(Gb, Hb, null, Jb || null, Ib, { logos: Nb.length }), Pb = a.CAMADAS_CARIMBO_RA, Qb = a.ALT_MAIUSCULA, Rb = Ib.carimbo, Sb = [];
var Tb = { "RA-CARIMBO-ROTULO": Mb.rotulo, "RA-CARIMBO-DESTAQUE": Mb.destaque }, Ub = [], Vb = [];
function Wb(Xb) { return l((Pb[Xb] || [0, 0.18])[1]); }
Sb.push('<g transform="translate(' + l(Rb.x) + " " + l(Rb.y) + ')" font-family="Arial,Helvetica,sans-serif" data-carimbo="RA" data-modelo="' + Mb.id + '" style="white-space:pre">');
Sb.push('<rect x="0" y="0" width="' + l(Ob.w) + '" height="' + l(Ob.h) + '" fill="#fff"/>');
Ob.logos.forEach(function (Xb, Yb) { if (Nb[Yb]) Sb.push('<image href="' + n(Nb[Yb]) + '" x="' + l(Xb.x) + '" y="' + l(Xb.y) + '" width="' + l(Xb.w) + '" height="' + l(Xb.h) + '" preserveAspectRatio="xMidYMid meet"/>'); });
Ob.retangulos.forEach(function (Xb) {
Sb.push('<rect x="' + l(Xb.x) + '" y="' + l(Xb.y) + '" width="' + l(Xb.w) + '" height="' + l(Xb.h) + '" fill="none" stroke="#111" stroke-width="' + Wb(Xb.camada) + '"/>');
[[Xb.x, Xb.y, Xb.x + Xb.w, Xb.y], [Xb.x + Xb.w, Xb.y, Xb.x + Xb.w, Xb.y + Xb.h], [Xb.x, Xb.y + Xb.h, Xb.x + Xb.w, Xb.y + Xb.h], [Xb.x, Xb.y, Xb.x, Xb.y + Xb.h]].forEach(function (Yb) { Vb.push({ x1: Rb.x + Yb[0], y1: Rb.y + Yb[1], x2: Rb.x + Yb[2], y2: Rb.y + Yb[3] }); });
});
Ob.linhas.forEach(function (Xb) {
Sb.push('<line x1="' + l(Xb.x1) + '" y1="' + l(Xb.y1) + '" x2="' + l(Xb.x2) + '" y2="' + l(Xb.y2) + '" stroke="' + (Xb.camada === "RA-CARIMBO-DESTAQUE" ? Mb.destaque : "#111") + '" stroke-width="' + Wb(Xb.camada) + '"/>');
Vb.push({ x1: Rb.x + Xb.x1, y1: Rb.y + Xb.y1, x2: Rb.x + Xb.x2, y2: Rb.y + Xb.y2 });
});
Ob.textos.forEach(function (Xb) {
var Yb = Xb.campo === "folha" && Lb ? Lb : Xb.s;
var Zb = Xb.campo !== "aviso" && v(Yb) ? g : (Tb[Xb.camada] || "#111");
Sb.push('<text x="' + l(Xb.x) + '" y="' + l(Xb.y) + '" font-size="' + l(Xb.h / Qb) + '" text-anchor="' + (Xb.al === "C" ? "middle" : "start") + '" fill="' + Zb + '"' +
(Xb.negrito ? ' font-weight="bold"' : "") + (Xb.campo ? ' data-cr="' + Xb.campo + '"' : "") + ">" + n(Yb) + "</text>");
var _b = a.largTexto ? a.largTexto(Yb, Xb.h, Xb.negrito) : k(Yb).length * 0.6 * Xb.h / Qb, $b = Rb.x + (Xb.al === "C" ? Xb.x - _b / 2 : Xb.x), ac = Rb.y + Xb.y;
Ub.push({ s: Yb, campo: Xb.campo, x0: $b, x1: $b + _b, y0: ac - Xb.h, y1: ac + 0.29 * Xb.h });
});
Sb.push("</g>");
return { svg: Sb.join(""), caixas: Ub, linhas: Vb };
}
function eb(Gb, Hb) {
var Ib = (Gb.paredes[0] && Gb.paredes[0].pag && Gb.paredes[0].pag.cfg) || {}, Jb = Gb.parametros || {}, Kb = [], Lb = b.FONTES || {}, Mb = b.DIRETRIZ || {};
if (Hb === "pag") {
Kb.push({ titulo: "LEGENDA", exemplos: fb, itens: [
"Número da peça: parede-ordem (ex.: P1-23). Abaixo dele, em peça cortada: largura x altura em cm e o tipo: M meia, R recorte, L recorte em L (sem indicação = inteira 90 x 90).",
"Faixa hachurada com identificação: EPS retirado e concreto armado (PL pilarete, V verga, CV contraverga, CR cinta de respaldo).",
"Retângulo tracejado: vão (PT porta, JN janela). F1, F2...: número da fiada.",
"Cotas em cm; origem no eixo inicial da parede (x = 0)."
] });
}
Kb.push({ titulo: "NOTAS", numerar: true, itens: [
"Painel Blocok 90 x 90 cm: núcleo de EPS e duas faces de microconcreto de " + p(Ib.face || 0.015) + " cm; junta de " + p(Ib.junta || 0.015) + " cm nos dois sentidos; assentamento em amarração (transpasse mínimo " + Math.round((Ib.transpasseMin || 0.33) * 100) + " % da peça).",
"Concreto dos reforços fck " + k(Jb.fck) + " MPa; aço CA-50 e CA-60; CAA " + k(Jb.caa) + ". Cobrimento conforme NBR 6118, Tabela 7.2.",
"Espaçamento máximo entre elementos estruturais " + o(Mb.espacamentoEstruturaMax || 4, 1) + " m; encunhamento mínimo " + p(Mb.encunhamentoMin || 0.03) + " cm; ligação à estrutura com ancoragem mínima de " + p(Mb.ancoragemLigacao || 0.15) + " cm.",
"Pesos das peças: " + k(Lb.peso) + ".",
"A armadura do quantitativo é a calculada pela NBR 6118 para pilaretes, vergas e cinta (inferior, superior nos apoios e lateral). Contravergas e porta-estribos têm armadura construtiva. Divergência entre cálculo e quantitativo aparece na coluna SITUAÇÃO do quadro de reforços."
] });
var Nb = Gb.normas || {}, Ob = Object.keys(Nb).map(function (Pb) { return Nb[Pb]; });
if (Ob.length) Kb.push({ titulo: "NORMAS UTILIZADAS", numerar: true, itens: Ob });
return Kb;
}
function fb(Gb, Hb, Ib, Jb) {
if (!Gb) return 12;
Gb.ret(Hb, Ib + 2, 18, 6, "EST-FORMA-CORTE"); Gb.hachRet(Hb, Ib + 2, 18, 6, e.hachuras.espaco);
Gb.texto(Hb + 22, Ib + 6.6, "faixa de reforço", Jb, "EST-TEXTO", { al: "E" });
Gb.ret(Hb + 70, Ib + 2, 18, 6, "EST-OCULTA"); Gb.texto(Hb + 92, Ib + 6.6, "vão", Jb, "EST-TEXTO", { al: "E" });
return 12;
}
function gb(Gb, Hb, Ib) {
Ib = Ib || {}; var Jb = "", Kb = {}, Lb = "";
j(Gb).forEach(function (Mb) {
var Nb = (Mb._geo && Mb._geo.papel) || { w: 841, h: 594 }, Ob = "p" + Nb.w + "x" + Nb.h;
if (!Kb[Ob]) { Kb[Ob] = 1; Jb += "@page " + Ob + "{size:" + Nb.w + "mm " + Nb.h + "mm;margin:0}"; }
Lb += '<div class="f" style="page:' + Ob + ";width:" + Nb.w + "mm;height:" + Nb.h + 'mm">' + Mb.svg + "</div>";
});
return "<!doctype html><html lang=\"pt-BR\"><head><meta charset=\"utf-8\"><title>" + n(Hb || "Pranchas Blocok") + "</title><style>" + Jb +
"html,body{margin:0;padding:0;background:#fff}.f{overflow:hidden;break-after:page;page-break-after:always}.f:last-child{break-after:auto;page-break-after:auto}.f svg{display:block;width:100%;height:100%}" +
"@media screen{body{background:#666}.f{margin:10px auto;background:#fff;box-shadow:0 2px 12px rgba(0,0,0,.4)}}</style></head><body>" + Lb +
(Ib.imprimir ? "<script>setTimeout(function(){print()},500)<\/script>" : "") + "</body></html>";
}
function hb(Gb) {
var Hb = {}, Ib = [];
j(Gb.vaos).forEach(function (Jb) { var Kb = Math.round(Jb.y * 100) + "-" + Math.round((Jb.y + Jb.h) * 100); if (Hb[Kb]) return; Hb[Kb] = 1; Ib.push({ y0: Jb.y, y1: Jb.y + Jb.h, xc: Jb.x + Jb.w / 2 }); });
return Ib.slice(0, 3);
}
function ib(Gb, Hb) {
var Ib = la(Gb, Hb), Jb = Gb.pag, Kb = e.textos;
Ib.fab = true; Ib.cad = hb(Jb); Ib.titulo = "FABRICAÇÃO - " + Ib.titulo;
Ib.RM = (Jb.perfil && Jb.perfil.length ? 28 : 12) + 20 + 14 * Ib.cad.length;
Ib.wElev = Ib.LM + Ib.Wmm + Ib.RM; Ib.w = Math.max(Ib.wElev, s(Ib.titulo, Kb.titulo), s(Ib.sub, Kb.escala));
Ib.h = Ib.yBase + 26;
return Ib;
}
var jb = [["BLK-FAB-COMUM", "Comum (inteira 90 x 90)"], ["BLK-FAB-REC", "Recortada no tamanho (M, R, L)"], ["BLK-FAB-PIL", "F pilarete: EPS fora, fôrma removível"], ["BLK-FAB-VER", "F verga: EPS fora, fôrma removível"],
["BLK-FAB-CVE", "F contraverga: EPS fora, fôrma removível"], ["BLK-FAB-CIN", "F cinta: EPS fora, fôrma removível"], ["BLK-FAB-ENC", "F enchimento (ponta sem peça)"], ["BLK-FAB-ELE", "E elétrica: caixa e eletroduto embutidos"]];
function kb(Gb, Hb, Ib, Jb) {
var Kb = Math.max(Jb * 1.9, 5), Lb = jb.length + 4;
if (!Gb) return Lb * Kb + 2;
jb.forEach(function (Rb, Sb) { var Tb = Ib + Sb * Kb + 1; Gb.fundo(Hb, Tb, 12, Kb - 1.6, Rb[0]); Gb.ret(Hb, Tb, 12, Kb - 1.6, "EST-FORMA-VISTA"); Gb.texto(Hb + 15, Tb + (Kb - 1.6) / 2 + 0.35 * Jb, Rb[1], Jb, "EST-TEXTO", { al: "E" }); });
var Mb = Ib + jb.length * Kb + 1, Nb = Kb - 1.6;
Gb.fundo(Hb, Mb, 12, Nb, "BLK-FAB-JAN-PIL"); Gb.hachRet(Hb, Mb, 12, Nb, 2); Gb.ret(Hb, Mb, 12, Nb, "EST-FORMA-CORTE"); Gb.texto(Hb + 15, Mb + Nb / 2 + 0.35 * Jb, "Faixa forte hachurada: recorte do EPS", Jb, "EST-TEXTO", { al: "E" });
var Ob = Mb + Kb; Gb.ret(Hb + 3.5, Ob + 0.4, 5, Nb - 0.8, "BLK-FAB-ELE-LIN"); Gb.linha(Hb + 8.5, Ob + Nb / 2, Hb + 12, Ob + Nb / 2, "BLK-FAB-ELE-LIN"); Gb.texto(Hb + 15, Ob + Nb / 2 + 0.35 * Jb, "Caixa 4x2 / 4x4 e eletroduto embutidos", Jb, "EST-TEXTO", { al: "E" });
var Pb = Ob + Kb; Gb.circ(Hb + 6, Pb + Nb / 2, 1.0, "BLK-FAB-ELE-LIN", true); Gb.texto(Hb + 15, Pb + Nb / 2 + 0.35 * Jb, "Macho: borda de cima ou da direita", Jb, "EST-TEXTO", { al: "E" });
var Qb = Pb + Kb; Gb.circ(Hb + 6, Qb + Nb / 2, 1.0, "BLK-FAB-ELE-LIN", false); Gb.texto(Hb + 15, Qb + Nb / 2 + 0.35 * Jb, "Fêmea: borda de baixo ou da esquerda", Jb, "EST-TEXTO", { al: "E" });
return Lb * Kb + 2;
}
function lb(Gb) {
var Hb = Gb && Gb.eletrica ? Gb.eletrica.mensagem : "";
return [
{ titulo: "LEGENDA DE CORES", exemplos: kb, itens: [
"Cor da peça = tipo. Número em destaque: código de fábrica (F = com fôrma removível, E = elétrica), único na obra. Abaixo dele, o número da paginação (parede-ordem)." ] },
{ titulo: "NOTAS DE FABRICAÇÃO", numerar: true, itens: [
"Peça F: o recorte do EPS e a fôrma removível, com desmoldante, saem de fábrica; na obra não se retira EPS com maçarico nem soprador. Material da fôrma e do desmoldante: a definir pela fábrica.",
"Na obra: sacar a fôrma da peça já assentada, verificar a limpeza, posicionar a armadura e concretar; as duas faces de microconcreto são a fôrma do concreto.",
"O recorte atravessa o núcleo de EPS de face a face. Dimensões, posição na peça e volume de EPS de cada recorte: QUADRO DE FABRICAÇÃO.",
"Peça E: caixa 4x2/4x4 e eletroduto embutidos de fábrica. Montagem de baixo para cima e da esquerda para a direita: MACHO na borda de cima ou da direita da peça já assentada, FÊMEA na borda de baixo ou da esquerda da peça que chega.",
Hb,
"Numeração F e E única por obra e estável: entrar o projeto elétrico não renumera as peças F."
].filter(Boolean) }
];
}
var mb = ["Nº", "PAREDE", "PEÇA", "FIADA", "TIPO (REFORÇO)", "PEÇA (cm)", "RECORTE (cm)", ["POSIÇÃO NA PEÇA", "x ; y (cm)"], ["PROF.", "(cm)"], ["EPS", "(L)"], "FÔRMA (cm)", "ELÉT."];
var nb = ["C", "C", "C", "C", "E", "C", "C", "C", "C", "D", "C", "C"];
function ob(Gb) { return Gb.semPeca ? "sem peça" : p(Gb.w) + " x " + (Gb.corteTopo ? p(Gb.corteTopo.hEsq) + "/" + p(Gb.corteTopo.hDir) : p(Gb.h)); }
function pb(Gb) {
var Hb = [];
Gb.pecas.forEach(function (Ib) {
Ib.janelas.forEach(function (Jb, Kb) {
Hb.push([Kb ? "" : Ib.codigo, Kb ? "" : Ib.parede, Kb ? "" : (Ib.cod || "-"), Kb ? "" : String(Ib.fiada), Jb.tipo + " (" + Jb.ref + ")", Kb ? "" : ob(Ib), p(Jb.w) + " x " + p(Jb.h),
p(Jb.x - Ib.x) + " ; " + p(Jb.y - Ib.y), p(Jb.profundidade), o(Jb.volumeEpsM3 * 1000, 1), p(Jb.forma.largura) + " x " + p(Jb.forma.altura) + " x " + p(Jb.forma.profundidade), Kb ? "" : (Ib.eletrica ? "sim" : "")]);
});
});
return Hb;
}
var qb = ["Nº", "PAREDE", "PEÇA", "FIADA", "PEÇA (cm)", "ITEM", ["POSIÇÃO NA PEÇA", "x ; y (cm)"], ["DN", "(mm)"], ["COMPR.", "(cm)"], "PONTA INÍCIO", "PONTA FIM"];
var rb = ["C", "C", "C", "C", "C", "E", "C", "C", "D", "E", "E"];
function sb(Gb, Hb) {
if (Gb === "macho") return "macho (borda " + (Hb === "topo" ? "de cima" : "da direita") + ")";
if (Gb === "fêmea") return "fêmea (borda " + (Hb === "base" ? "de baixo" : "da esquerda") + ")";
if (Gb === "caixa") return "caixa";
return "espera (ponta livre)";
}
function tb(Gb) {
var Hb = [];
Gb.todas.forEach(function (Ib) {
if (!Ib.eletrica) return;
var Jb = true;
function Kb() { var Lb = Jb ? [Ib.codigo, Ib.parede, Ib.cod || "-", String(Ib.fiada), ob(Ib)] : ["", "", "", "", ""]; Jb = false; return Lb; }
Ib.eletrica.caixas.forEach(function (Lb) { Hb.push(Kb().concat(["caixa " + Lb.tipo + " (" + Lb.id + ")", p(Lb.lx) + " ; " + p(Lb.ly), "", "", "", ""])); });
Ib.eletrica.eletrodutos.forEach(function (Lb) {
Hb.push(Kb().concat(["eletroduto " + Lb.id, p(Lb.lx0) + " ; " + p(Lb.ly0) + "  a  " + p(Lb.lx1) + " ; " + p(Lb.ly1), Lb.dn != null ? String(Lb.dn) : "[a definir]", p(Lb.comprimento), sb(Lb.ponta0, Lb.borda0), sb(Lb.ponta1, Lb.borda1)]));
});
});
return Hb;
}
function ub(Gb, Hb, Ib, Jb, Kb, Lb, Mb) {
var Nb = pa(Ib, false), Ob = L(Gb, Hb, {}), Pb = Ob.hl, Qb = null, Rb;
function Sb(_b) { var $b = _b.area, ac = Math.floor(($b.w + qa) / (Ob.w + qa)), bc = Math.floor(($b.h - G - Ob.hCab - 6) / Pb) - (Mb || 0); return { k: ac, rows: bc, n: ac * bc }; }
for (Rb = 0; Rb < Nb.length && !Qb; Rb++) { var Tb = oa(Nb[Rb]), Ub = Sb(Tb); if (Ub.k >= 1 && Ub.rows >= 1 && Ub.n >= Hb.length && $(Tb, Kb, Lb).cabe) Qb = { g: Tb, c: Ub }; }
if (!Qb) {
var Vb = oa(Nb[Nb.length - 1]), Wb = Sb(Vb);
if (Wb.k < 1) { Y(Jb, "Quadro de fabricação mais largo que a folha " + Vb.formato + ": conferir."); Wb.k = 1; }
Wb.rows = Math.max(1, Wb.rows); Wb.n = Wb.k * Wb.rows; Qb = { g: Vb, c: Wb };
}
var Xb = [], Yb = Math.max(1, Math.ceil(Hb.length / Qb.c.n)), Zb;
for (Zb = 0; Zb < Yb; Zb++) Xb.push(Hb.slice(Zb * Qb.c.n, (Zb + 1) * Qb.c.n));
return { geo: Qb.g, c: Qb.c, folhas: Xb, mq: Ob, cab: Gb };
}
function vb(Gb, Hb, Ib, Jb, Kb) {
var Lb = Hb.geo.area, Mb = Hb.folhas[Ib], Nb = Math.min(Hb.c.k, Math.max(1, Math.ceil(Mb.length / Hb.c.rows))), Ob = Math.ceil(Mb.length / Nb), Pb = Lb.x + 2, Qb = Lb.y + 2, Rb;
J(Gb, Pb, Qb, Jb + (Hb.folhas.length > 1 ? " - " + (Ib + 1) + "/" + Hb.folhas.length : ""), "");
for (Rb = 0; Rb < Nb; Rb++) {
var Sb = Mb.slice(Rb * Ob, (Rb + 1) * Ob); if (!Sb.length) break;
M(Gb, Pb + Rb * (Hb.mq.w + qa), Qb + G, Hb.cab, Sb, { al: Kb, larguras: Hb.mq.cw });
}
return { escala: "INDICADA" };
}
function wb(Gb, Hb, Ib, Jb) {
var Kb = Hb.area, Lb = e.textos, Mb = Kb.x + 2;
Gb.texto(Mb, Jb + Lb.cabecalho * 0.8, "QUADRO DE FABRICAÇÃO - PEÇAS E (ELÉTRICA EMBUTIDA)", Lb.cabecalho, "EST-TITULO", { al: "E", peso: 0.12 });
var Nb = Z(Ib, Lb.nota * 1.2, Math.min(Kb.w - 20, 220)), Ob = Nb.reduce(function (Pb, Qb) { return Math.max(Pb, s(Qb, Lb.nota * 1.2)); }, 0) + 10;
Gb.ret(Mb, Jb + 6, Ob, Nb.length * Lb.nota * 1.2 * 1.5 + 6, "EST-FORMA-CORTE");
Nb.forEach(function (Pb, Qb) { Gb.texto(Mb + 5, Jb + 6 + 5.5 + Qb * Lb.nota * 1.2 * 1.5, Pb, Lb.nota * 1.2, "EST-TEXTO", { al: "E", peso: 0.06 }); });
}
function xb(Gb, Hb, Ib, Jb) {
var Kb = e.textos, Lb = 100, Mb = Jb[Jb.length - 1], Nb = (Mb.cfg.pilarete && Mb.cfg.pilarete.largura) || 0.2, Ob = Hb.x + 22, Pb = Hb.y + 30, Qb = 0.9;
Ba(Hb, 9, "PEÇA F - RECORTE DO EPS E FÔRMA REMOVÍVEL (VISTA)", "1:10");
var Rb = Qb * Lb, Sb = Qb * Lb, Tb = Ob + (Qb - Nb) / 2 * Lb;
Gb.fundoPoli([[Ob, Pb], [Ob + Rb, Pb], [Ob + Rb, Pb + Sb], [Ob, Pb + Sb]], "BLK-FAB-PIL");
Gb.fundoPoli([[Tb, Pb], [Tb + Nb * Lb, Pb], [Tb + Nb * Lb, Pb + Sb], [Tb, Pb + Sb]], "BLK-FAB-JAN-PIL");
Gb.ret(Ob, Pb, Rb, Sb, "EST-FORMA-VISTA");
Gb.ret(Tb, Pb, Nb * Lb, Sb, "EST-FORMA-CORTE"); Gb.hachRet(Tb, Pb, Nb * Lb, Sb, 1.6);
Gb.ret(Tb + Nb * Lb / 2 - 4, Pb - 6, 8, 6, "EST-FORMA-CORTE");
Gb.keep.push({ x0: Ob - 1, x1: Ob + Rb + 1, y0: Pb - 7, y1: Pb + Sb + 1 });
Gb.cotaH(Ob, Ob + Rb, Pb + Sb + 9, Pb + Sb, p(Qb), null);
Gb.cotaH(Tb, Tb + Nb * Lb, Pb - 13, Pb - 6, p(Nb), null);
Gb.cotaV(Pb, Pb + Sb, Ob - 10, Ob, p(Qb), null);
Gb.rotulo(Tb + Nb * Lb / 2, Pb + Sb * 0.55, "fôrma removível", Kb.nota, "EST-TEXTO", { angs: [0, 180, -45, 45] });
Gb.rotulo(Ob + 6, Pb + Sb * 0.3, "face e EPS da peça", Kb.nota, "EST-TEXTO", { angs: [180, -135, 135, 0] });
Gb.rotulo(Tb + Nb * Lb / 2, Pb - 3, "puxador", Kb.nota, "EST-TEXTO", { angs: [-45, 45, 0, 180] });
Hb.nota = "Peça 90 x 90 cm saindo da fábrica com o recorte do EPS (faixa de " + p(Nb) + " cm, exemplo de pilarete) ocupado pela fôrma removível, com desmoldante. O puxador da fôrma fica no topo da peça.";
}
function yb(Gb, Hb, Ib, Jb) {
var Kb = e.textos, Lb = 500, Mb = Jb[Jb.length - 1], Nb = Mb.espessura / 100, Ob = Mb.cfg.face, Pb = Nb - 2 * Ob, Qb = 0.16, Rb = Hb.x + 22, Sb = Hb.y + 40, Tb = Qb * Lb, Ub, Vb = Rb + Nb * Lb + 62;
Ba(Hb, 10, "CORTE DA PEÇA F: COM A FÔRMA E DEPOIS DE SACAR A FÔRMA", "1:2");
Ca(Gb, Rb, Sb, Ob * Lb, Tb); Gb.ret(Rb + Ob * Lb, Sb, Pb * Lb, Tb, "EST-FORMA-CORTE");
Gb.linha(Rb + Ob * Lb, Sb, Rb + (Ob + Pb) * Lb, Sb + Tb, "EST-LINHA-FINA"); Gb.linha(Rb + Ob * Lb, Sb + Tb, Rb + (Ob + Pb) * Lb, Sb, "EST-LINHA-FINA");
Ca(Gb, Rb + (Ob + Pb) * Lb, Sb, Ob * Lb, Tb);
Gb.linha(Rb + Ob * Lb + 0.6, Sb, Rb + Ob * Lb + 0.6, Sb + Tb, "BLK-TRATAMENTO"); Gb.linha(Rb + (Ob + Pb) * Lb - 0.6, Sb, Rb + (Ob + Pb) * Lb - 0.6, Sb + Tb, "BLK-TRATAMENTO");
Ca(Gb, Vb, Sb, Ob * Lb, Tb); Ca(Gb, Vb + (Ob + Pb) * Lb, Sb, Ob * Lb, Tb);
Gb.ret(Vb + Ob * Lb, Sb, Pb * Lb, Tb, "EST-FORMA-CORTE"); Gb.hachRet(Vb + Ob * Lb, Sb, Pb * Lb, Tb, 2.4);
var Wb = [Vb + Ob * Lb + 0.35 * Pb * Lb, Vb + Ob * Lb + 0.65 * Pb * Lb];
for (Ub = 0; Ub < 2; Ub++) { Gb.circ(Wb[Ub], Sb + Tb * 0.3, 1.1, "EST-ARM-SECAO", true); Gb.circ(Wb[Ub], Sb + Tb * 0.7, 1.1, "EST-ARM-SECAO", true); }
Gb.keep.push({ x0: Rb - 1, x1: Vb + Nb * Lb + 1, y0: Sb - 1, y1: Sb + Tb + 1 });
Gb.cotaH(Rb, Rb + Ob * Lb, Sb - 8, Sb, p(Ob), null, {}); Gb.cotaH(Rb + Ob * Lb, Rb + (Ob + Pb) * Lb, Sb - 8, Sb, p(Pb), null, { semExt: true }); Gb.cotaH(Rb + (Ob + Pb) * Lb, Rb + Nb * Lb, Sb - 8, Sb, p(Ob), null, { semExt: true });
Gb.cotaH(Vb + Ob * Lb, Vb + (Ob + Pb) * Lb, Sb - 8, Sb, p(Pb), null, {});
Gb.texto(Rb, Sb - 22, "COM A FÔRMA", Kb.letraCorte, "EST-TITULO", { al: "E", peso: 0.12 }); Gb.texto(Vb, Sb - 22, "FÔRMA SACADA: CONCRETO", Kb.letraCorte, "EST-TITULO", { al: "E", peso: 0.12 });
Gb.rotulo(Rb + (Ob + Pb / 2) * Lb, Sb + Tb * 0.5, "fôrma removível", Kb.nota, "EST-TEXTO", { angs: [90, 0, 180] });
Gb.rotulo(Rb + (Ob + Pb) * Lb - 0.6, Sb + Tb * 0.85, "desmoldante", Kb.nota, "EST-TEXTO", { angs: [45, -45, 0, 180] });
Gb.rotulo(Rb + Ob * Lb / 2, Sb + Tb * 0.2, "face", Kb.nota, "EST-TEXTO", { angs: [-135, 135, 180] });
Gb.rotulo(Wb[1], Sb + Tb * 0.3, "armadura", Kb.nota, "EST-TEXTO", { angs: [0, -45, 45] });
Gb.rotulo(Vb + (Ob + Pb / 2) * Lb, Sb + Tb * 0.5, "concreto", Kb.nota, "EST-TEXTO", { angs: [90, 0, 180] });
Hb.nota = "A fôrma ocupa todo o núcleo de EPS (" + p(Pb) + " cm) entre as faces de " + p(Ob) + " cm; o desmoldante nas duas interfaces solta a fôrma sem arrancar a face. Sacada a fôrma, a armadura entra e o concreto é lançado contra as próprias faces.";
}
function zb(Gb, Hb, Ib, Jb, Kb, Lb, Mb, Nb) {
var Ob = Gb.novoGrupo("r"), Pb = Kb + 0.35 * Mb, Qb = Nb === "E" ? Jb - 1.2 : Jb + 1.2;
Gb.texto(Jb, Pb, Lb, Mb, "EST-TEXTO", { al: Nb, g: Ob });
Gb.linha(Hb, Ib, Qb, Kb, "EST-ARM-CHAMADA"); Gb.seg(Hb, Ib, Qb, Kb, Ob); Gb.circ(Hb, Ib, 0.5, "EST-ARM-CHAMADA", true);
}
function Ab(Gb, Hb, Ib, Jb) {
var Kb = e.textos, Lb = 100, Mb = Jb[Jb.length - 1], Nb = (Mb.cfg.pilarete && Mb.cfg.pilarete.largura) || 0.2, Ob = Hb.x + 52, Pb = Hb.y + 56, Qb = 0.9, Rb = Qb * Lb, Sb = Qb * Lb, Tb = Ob + (Qb - Nb) / 2 * Lb, Ub = 40;
Ba(Hb, 11, "COMO SACAR A FÔRMA NA OBRA", "1:10");
Gb.ret(Ob, Pb, Rb, Sb, "EST-FORMA-VISTA"); Gb.ret(Tb, Pb, Nb * Lb, Sb, "EST-OCULTA");
Gb.ret(Tb, Pb - Ub, Nb * Lb, Sb, "EST-FORMA-CORTE"); Gb.hachRet(Tb, Pb - Ub, Nb * Lb, Sb, 1.6);
Gb.keep.push({ x0: Ob - 1, x1: Ob + Rb + 1, y0: Pb - Ub - 1, y1: Pb + Sb + 1 });
var Vb = Tb + Nb * Lb + 10;
Gb.linha(Vb, Pb + 20, Vb, Pb - Ub - 8, "EST-ARM-LONG"); Gb.linha(Vb, Pb - Ub - 8, Vb - 2.5, Pb - Ub - 3, "EST-ARM-LONG"); Gb.linha(Vb, Pb - Ub - 8, Vb + 2.5, Pb - Ub - 3, "EST-ARM-LONG");
Gb.cotaV(Pb - Ub, Pb, Ob + Rb + 10, Ob + Rb, p(Ub / Lb), null);
zb(Gb, Tb + Nb * Lb / 2, Pb - Ub + 30, Ob - 8, Pb - Ub + 30, "fôrma saindo", Kb.nota, "D");
zb(Gb, Tb + Nb * Lb / 2, Pb + Sb * 0.85, Ob - 8, Pb + Sb * 0.85, "vazio do recorte", Kb.nota, "D");
Gb.texto(Vb + 4, Pb - Ub / 2 + 0.35 * Kb.nota, "puxar para cima", Kb.nota, "EST-TEXTO", { al: "E" });
Hb.nota = ["1 - Peça F assentada e nivelada; soltar o puxador.", "2 - Sacar a fôrma para cima, sem bater na face; limpar o desmoldante que ficou.", "3 - Posicionar armadura e espaçadores; escorar o fundo da verga quando houver.", "4 - Concretar em camadas e adensar; as faces são a fôrma."];
}
function Bb(Gb, Hb, Ib, Jb) {
var Kb = e.textos, Lb = 100, Mb = Hb.x + 22, Nb = Hb.y + 22, Ob = 90, Pb = 1.5, Qb = Mb + 30, Rb = Nb, Sb = Nb + Ob + Pb, Tb = 2.2, Ub;
Ba(Hb, 12, "PEÇA E - ELETRODUTO E CAIXA EMBUTIDOS, PONTAS MACHO E FÊMEA", "1:10");
Gb.fundoPoli([[Mb, Rb], [Mb + Ob, Rb], [Mb + Ob, Rb + Ob], [Mb, Rb + Ob]], "BLK-FAB-ELE"); Gb.fundoPoli([[Mb, Sb], [Mb + Ob, Sb], [Mb + Ob, Sb + Ob], [Mb, Sb + Ob]], "BLK-FAB-ELE");
Gb.ret(Mb, Rb, Ob, Ob, "EST-FORMA-VISTA"); Gb.ret(Mb, Sb, Ob, Ob, "EST-FORMA-VISTA");
Gb.keep.push({ x0: Mb - 1, x1: Mb + Ob + 1, y0: Rb - 1, y1: Sb + Ob + 1 });
var Vb = 0.0508 * Lb, Wb = 0.1016 * Lb, Xb = Rb + 28;
Gb.ret(Qb - Vb / 2, Xb - Wb / 2, Vb, Wb, "BLK-FAB-ELE-LIN");
for (Ub = -1; Ub <= 1; Ub += 2) { Gb.linha(Qb + Ub * Tb / 2, Xb + Wb / 2, Qb + Ub * Tb / 2, Rb + Ob + 8, "BLK-FAB-ELE-LIN"); Gb.linha(Qb + Ub * Tb / 2, Rb + Ob - 8, Qb + Ub * Tb / 2, Sb + 14, "BLK-FAB-ELE-LIN"); }
Gb.ret(Qb - 4.5, Rb + Ob - 12, 9, 12, "EST-OCULTA");
Gb.circ(Qb, Sb - 1, 1.0, "BLK-FAB-ELE-LIN", true);
Gb.cotaV(Rb, Rb + Ob, Mb - 10, Mb, p(0.9), null); Gb.cotaV(Sb, Sb + Ob, Mb - 10, Mb, p(0.9), null);
var Yb = Mb + Ob + 14;
zb(Gb, Qb + 4.5, Rb + Ob - 6, Yb, Rb + Ob - 22, "FÊMEA: borda de baixo da peça que chega", Kb.nota, "E");
zb(Gb, Qb, Sb - 1, Yb, Sb + 16, "MACHO: borda de cima da peça já assentada", Kb.nota, "E");
zb(Gb, Qb + Vb / 2, Xb, Yb, Xb, "caixa 4x2 no nicho da peça", Kb.nota, "E");
Gb.texto(Mb + 4, Rb + 8, "PEÇA E DE CIMA (chega)", Kb.nota, "EST-TEXTO", { al: "E" });
Gb.texto(Mb + 4, Sb + Ob - 8, "PEÇA E DE BAIXO (assentada)", Kb.nota, "EST-TEXTO", { al: "E" });
Gb.keep.push({ x0: Mb + Ob + 1, x1: Yb + 90, y0: Rb - 1, y1: Sb + Ob + 1 });
Hb.nota = "O eletroduto já vem embutido na peça; a ponta MACHO da peça de baixo entra na FÊMEA da peça de cima e o mesmo vale para peças lado a lado (macho na borda da direita, fêmea na da esquerda). Caixa 4x2/4x4 no tamanho nominal em polegadas; consultar o fabricante da caixa.";
}
var Cb = [function (Gb, Hb, Ib, Jb) { xb(Gb, Hb, Ib, Jb); }, function (Gb, Hb, Ib, Jb) { yb(Gb, Hb, Ib, Jb); }, function (Gb, Hb, Ib, Jb) { Ab(Gb, Hb, Ib, Jb); }, function (Gb, Hb, Ib, Jb) { Bb(Gb, Hb, Ib, Jb); }];
function Db(Gb, Hb, Ib, Jb, Kb, Lb, Mb, Nb) {
var Ob = e.textos, Pb = pa(Ib, false), Qb = d && d.logoPreto, Rb = (d && d.razao) || 2.3;
function Sb(lc, mc) { return lc ? lc : "[a definir]"; }
var Tb = [["OBRA", k(Ib.obra) || "[a definir]"], ["LOCAL", k(Ib.local) || "[a definir]"], ["CONTRATANTE", k(Ib.contratante || Ib.cliente || Ib.proprietario) || "[a definir]"],
["DOCUMENTO", (k(Ib.codigo) || "BLK") + " - revisão " + (k(Ib.revisao) || "R00") + " - " + u(Ib.data)], ["SISTEMA", "Blocok Paredes Prontas - painel 90 x 90 cm, núcleo de EPS e duas faces de microconcreto"]];
var Ub = Mb.map(function (lc, mc) { return [m(mc + 1), (k(Ib.codigo) || "BLK") + "-" + m(mc + 1), lc.titulo, lc.geo.formato, lc.escala || "INDICADA"]; });
var Vb = Hb ? Hb.resumo : null, Wb = [];
if (Vb) {
Wb = [["Peças da obra", String(Vb.pecasTotal), ""], ["Comuns (inteiras)", String(Vb.comuns), ""], ["Recortadas no tamanho", String(Vb.recortadas), ""],
["F pilarete", String(Vb.F["F-PIL"]), ""], ["F verga", String(Vb.F["F-VER"]), ""], ["F contraverga", String(Vb.F["F-CVE"]), ""], ["F cinta", String(Vb.F["F-CIN"]), ""], ["F enchimento", String(Vb.F["F-ENC"]), ""],
["Peças F no total (fôrma removível)", String(Vb.totalF), o(Vb.volumeEpsM3 * 1000, 0) + " L de EPS retirado"], ["Peças E (elétrica)", String(Vb.totalE), Hb.eletrica.estado === "projetada" ? o(Vb.eletrodutoM, 1) + " m de eletroduto, " + Vb.caixas + " caixa(s)" : "aguardando projeto elétrico"]];
}
var Xb = Gb.paredes.filter(function (lc) { return lc.pag && lc.pag.pecas && lc.pag.pecas.length; }).map(function (lc, mc) {
var nc = Hb && Hb.porParede[String(lc.pag.id)], oc = nc ? nc.pecas.filter(function (qc) { return qc.categoria === "F"; }).length : 0, pc = nc ? nc.pecas.filter(function (qc) { return qc.categoria === "E"; }).length : 0;
return [String(mc + 1), String(lc.pag.id), k(lc.nome || lc.pag.nome), o(lc.pag.comprimento, 2), o(lc.pag.altura, 2), String(lc.pag.espessura), String(lc.pag.pecas.length), String(oc), String(pc)];
});
var Yb = ["Nº", "CÓDIGO", "FOLHA", "FORMATO", "ESCALA"], Zb = ["ITEM", "QUANT.", "OBSERVAÇÃO"], _b = ["Nº", "PAREDE", "NOME", "COMPR. (m)", "ALT. (m)", "ESP. (cm)", "PEÇAS", "F", "E"], $b = ["DADO", "INFORMAÇÃO"];
var ac = L(Yb, Ub, {}), bc = L(Zb, Wb, {}), cc = L(_b, Xb, {}), dc = L($b, Tb, {});
var ec = 46 + qa;
function fc(lc) {
var mc = [], nc = Math.max(ac.w, dc.w), oc = Math.max(bc.w, cc.w);
var pc = G + dc.h + qa + G + ac.h, qc = (Wb.length ? G + bc.h + qa : 0) + G + cc.h;
if (nc + qa + oc <= lc.w && ec + Math.max(pc, qc) <= lc.h) mc.push({ tipo: "lado", wE: nc, wD: oc, hE: pc, hD: qc, uso: Math.min((nc + oc) / lc.w, (ec + Math.max(pc, qc)) / lc.h) });
if (Math.max(nc, oc) <= lc.w && ec + pc + qa + qc <= lc.h) mc.push({ tipo: "pilha", wE: nc, wD: oc, hE: pc, hD: qc, uso: Math.min(Math.max(nc, oc) / lc.w, (ec + pc + qa + qc) / lc.h) });
mc.sort(function (rc, sc) { return sc.uso - rc.uso; }); return mc[0] || null;
}
var gc = null, hc;
for (hc = 0; hc < Pb.length && !gc; hc++) { var ic = oa(Pb[hc]), jc = fc(ic.area); if (jc && $(ic, Kb, Lb).cabe) gc = { g: ic, arj: jc }; }
if (!gc) { var kc = oa(Pb[Pb.length - 1]); Y(Jb, "Capa e índice não cabem juntos no " + kc.formato + ": conferir."); gc = { g: kc, arj: { tipo: "pilha", wE: Math.max(ac.w, dc.w), wD: Math.max(bc.w, cc.w) } }; }
return { geo: gc.g, arj: gc.arj, tab: { dados: Tb, idx: Ub, resumo: Wb, par: Xb }, med: { mI: ac, mR: bc, mP: cc, mD: dc }, cab: { cI: Yb, cR: Zb, cP: _b, cD: $b }, logo: Qb, razao: Rb, car: Nb };
}
function Eb(Gb, Hb) {
var Ib = Hb.geo.area, Jb = e.textos, Kb = Ib.x + 2, Lb = Ib.y + 2, Mb = Hb.arj, Nb = Hb.tab, Ob = Hb.med;
var Pb = 62;
if (Hb.logo) Gb.imagem(Hb.logo, Kb, Lb, Pb, Pb / Hb.razao, 1);
var Qb = Kb + (Hb.logo ? Pb + 10 : 0);
Gb.texto(Qb, Lb + Jb.titulo * 1.2, "PROJETO EXECUTIVO DE ALVENARIA", Jb.titulo * 1.4, "EST-TITULO", { al: "E", peso: 0.2 });
Gb.texto(Qb, Lb + Jb.titulo * 1.2 + 9, "Blocok Paredes Prontas - pranchas de paginação, fabricação e detalhes", Jb.nota * 1.2, "EST-TEXTO", { al: "E" });
Gb.texto(Qb, Lb + Jb.titulo * 1.2 + 16, "Capa e índice de folhas", Jb.nota * 1.2, "EST-TEXTO", { al: "E" });
var Rb = Lb + 46 + qa, Sb = Kb, Tb = Mb.tipo === "lado" ? Kb + Mb.wE + qa : Kb, Ub = Mb.tipo === "lado" ? Rb : null;
J(Gb, Sb, Rb, "DADOS DA OBRA", ""); M(Gb, Sb, Rb + G, Hb.cab.cD, Nb.dados, { al: ["E", "E"], larguras: Ob.mD.cw }); Rb += G + Ob.mD.h + qa;
J(Gb, Sb, Rb, "ÍNDICE DE FOLHAS", ""); M(Gb, Sb, Rb + G, Hb.cab.cI, Nb.idx, { al: ["C", "C", "E", "C", "C"], larguras: Ob.mI.cw }); Rb += G + Ob.mI.h + qa;
if (Mb.tipo === "pilha") { Ub = Rb; }
if (Nb.resumo.length) { J(Gb, Tb, Ub, "RESUMO DE FABRICAÇÃO", ""); M(Gb, Tb, Ub + G, Hb.cab.cR, Nb.resumo, { al: ["E", "C", "E"], larguras: Ob.mR.cw }); Ub += G + Ob.mR.h + qa; }
J(Gb, Tb, Ub, "ÍNDICE DAS PAREDES", ""); M(Gb, Tb, Ub + G, Hb.cab.cP, Nb.par, { al: ["C", "C", "E", "D", "D", "C", "C", "C", "C"], larguras: Ob.mP.cw });
return { escala: "-" };
}
function Fb(Gb, Hb) {
Hb = Hb || {};
var Ib = [];
if (!Gb || !Gb.paredes || !Gb.paredes.length) return { ok: false, folhas: [], avisos: ["Resultado do Blocok vazio: calcule a obra antes de gerar as pranchas."] };
if (!a || !a.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js) não carregado."] };
var Jb = f[k(Hb.modelo).toLowerCase() === "blocok" ? "blocok" : "ra"];
var Kb = k(Hb.formato).toUpperCase();
if (a.FORMATOS[Kb] && Kb !== "A1" && Kb !== "A0") Y(Ib, "Formato " + Kb + " fixo: as pranchas do Blocok escolhem o formato pelo conteúdo quando o formato é automático.");
var Lb = k(Hb.codigo).trim() || "BLK", Mb = (k(Hb.revisao).trim() || "R00").toUpperCase(), Nb = u(Hb.data);
var Ob = Hb.empresa, Pb = Ob && typeof Ob === "object" ? Ob : null, Qb = Mb.replace(/^R/i, "") || "00";
var Rb = Xa(Gb), Sb = eb(Gb, "pag"), Tb = eb(Gb, "geral");
var Ub = null;
if (c && Hb.fabricacao !== false) { try { Ub = c.gerar(Gb, { eletrica: Hb.eletrica }); j(Ub.avisos).forEach(function (vc) { Y(Ib, vc); }); } catch (vc) { Y(Ib, "Peças de fábrica: " + (vc && vc.message ? vc.message : vc)); Ub = null; } }
var Vb = Ub ? lb(Ub) : null;
var Wb = Hb.logoBlocok === false ? null : (Hb.logoBlocok || (d && d.logoPreto) || null);
var Xb = Hb.marcaDagua === false ? null : (Hb.marcaDagua || Wb);
var Yb = [], Zb = ya(Gb, Hb, Ib, Tb, Jb);
Yb.push({ id: "locacao", titulo: "LOCAÇÃO E QUADRO DOS REFORÇOS", tipo: "loc", geo: Zb.geo, escala: Zb.planta ? "1:" + Zb.planta.esc : "INDICADA", fn: function (vc) { return za(vc, Zb); } });
ta(Gb, Hb, Ib, Sb, Jb).forEach(function (vc, wc) {
var xc = vc.lista.map(function (Bc) { return Bc.w.pag.id; }), yc = vc.lista.map(function (Bc) { return Bc.m.esc; }), zc = yc.every(function (Bc) { return Bc === yc[0]; });
var Ac = xc.length > 1 ? xc.slice(0, -1).join(", ") + " E " + xc[xc.length - 1] : xc[0];
Yb.push({ id: "paginacao-" + (wc + 1), titulo: "PAGINAÇÃO - " + (xc.length > 1 ? "PAREDES " : "PAREDE ") + Ac, tipo: "pag", geo: vc.geo, escala: zc ? "1:" + yc[0] : "INDICADA",
fn: function (Bc) { sa(vc.pl, vc.geo.area).forEach(function (Cc) { ma(Bc, Cc.it.b.w, Cc.it.b.m, Cc.x, Cc.y, Ib); }); return { escala: zc ? "1:" + yc[0] : "INDICADA" }; } });
});
if (Ub) {
ta(Gb, Hb, Ib, Vb, Jb, ib).forEach(function (vc, wc) {
var xc = vc.lista.map(function (Bc) { return Bc.w.pag.id; }), yc = vc.lista.map(function (Bc) { return Bc.m.esc; }), zc = yc.every(function (Bc) { return Bc === yc[0]; });
var Ac = xc.length > 1 ? xc.slice(0, -1).join(", ") + " E " + xc[xc.length - 1] : xc[0];
Yb.push({ id: "fabricacao-" + (wc + 1), titulo: "FABRICAÇÃO - ELEVAÇÕES POR TIPO DE PEÇA - " + (xc.length > 1 ? "PAREDES " : "PAREDE ") + Ac, tipo: "fab", geo: vc.geo, escala: zc ? "1:" + yc[0] : "INDICADA", notas: Vb,
fn: function (Bc) { sa(vc.pl, vc.geo.area).forEach(function (Cc) { ma(Bc, Cc.it.b.w, Cc.it.b.m, Cc.x, Cc.y, Ib, Ub.porParede[String(Cc.it.b.w.pag.id)]); }); return { escala: zc ? "1:" + yc[0] : "INDICADA" }; } });
});
var _b = tb(Ub), $b = ub(mb, pb(Ub), Hb, Ib, Vb, Jb, _b.length ? 0 : 10);
$b.folhas.forEach(function (vc, wc) { Yb.push({ id: "quadro-f-" + (wc + 1), titulo: "QUADRO DE FABRICAÇÃO - PEÇAS F" + ($b.folhas.length > 1 ? " - " + (wc + 1) + "/" + $b.folhas.length : ""), tipo: "fab", geo: $b.geo, notas: Vb, fn: function (xc) { var yc = vb(xc, $b, wc, "QUADRO DE FABRICAÇÃO - PEÇAS F (FÔRMA REMOVÍVEL)", nb); if (wc === $b.folhas.length - 1 && !_b.length) wb(xc, $b.geo, Ub.eletrica.mensagem, $b.geo.area.y + $b.geo.area.h - 34); return yc; } }); });
if (_b.length) {
var ac = ub(qb, _b, Hb, Ib, Vb, Jb);
ac.folhas.forEach(function (vc, wc) { Yb.push({ id: "quadro-e-" + (wc + 1), titulo: "QUADRO DE FABRICAÇÃO - PEÇAS E" + (ac.folhas.length > 1 ? " - " + (wc + 1) + "/" + ac.folhas.length : ""), tipo: "fab", geo: ac.geo, notas: Vb, fn: function (xc) { return vb(xc, ac, wc, "QUADRO DE FABRICAÇÃO - PEÇAS E (ELÉTRICA EMBUTIDA)", rb); } }); });
}
}
var bc = Va(Gb, Hb, Ib, Tb, Jb);
Yb.push({ id: "detalhes", titulo: "DETALHES TÍPICOS", tipo: "det", geo: bc.geo, fn: function (vc) { return Wa(vc, bc); } });
if (Ub) {
var cc = Va(Gb, Hb, Ib, Vb, Jb, Cb);
Yb.push({ id: "detalhes-fabricacao", titulo: "DETALHES DE FABRICAÇÃO - FÔRMA REMOVÍVEL E ENCAIXE MACHO/FÊMEA", tipo: "det", geo: cc.geo, notas: Vb, fn: function (vc) { return Wa(vc, cc); } });
}
var dc = bb(Rb, Hb, Ib, Tb, Jb);
dc.forEach(function (vc) { Yb.push({ id: "aco-" + vc.n, titulo: "TABELA DE AÇO" + (vc.total > 1 ? " - " + vc.n + "/" + vc.total : ""), tipo: "aco", geo: vc.geo, fn: function (wc) { return cb(wc, vc); } }); });
var ec = Vb || Tb;
if (Ub) {
var fc = Db(Gb, Ub, Hb, Ib, ec, Jb, [{ titulo: "CAPA E ÍNDICE DE FOLHAS", geo: { formato: "-" }, escala: "-" }].concat(Yb.slice()), null);
Yb.unshift({ id: "capa", titulo: "CAPA E ÍNDICE DE FOLHAS", tipo: "fab", geo: fc.geo, escala: "-", notas: ec, fn: function (vc) { return Eb(vc, fc); } });
fc.tab.idx[0][3] = fc.geo.formato;
}
var gc = Yb.length;
var hc = Pb || {}, ic = k(Hb.tituloProfissional) || k(hc.titulo);
var jc = k(Hb.responsavel).trim() || k(hc.responsavel).trim(), kc = k(Hb.registro).trim() || (hc.crea ? a.fmtRegistro(hc.crea, ic) : "");
var lc = k(Hb.contratante).trim() || k(Hb.cliente).trim() || k(Hb.proprietario).trim();
var mc = Pb ? k(hc.nome).trim() : k(Ob).trim();
var nc = [];
function oc(vc, wc, xc) { if (vc) return vc; nc.push(xc); return wc; }
var pc = { modelo: "RA", empresa: Pb ? (mc ? "" : "[EMPRESA]") : oc(mc, "[EMPRESA]", "empresa"), titulo: ic,
responsavel: oc(jc, "[RESPONSÁVEL TÉCNICO]", "responsável técnico"), registro: oc(kc, "[REGISTRO CREA/CAU]", "registro profissional"),
obra: oc(k(Hb.obra).trim(), "[OBRA]", "obra"), proprietario: oc(k(Hb.proprietario).trim() || lc, "[PROPRIETÁRIO]", "proprietário"),
contratante: oc(lc, "[CONTRATANTE]", "contratante"), local: oc(k(Hb.local).trim(), "[LOCAL DA OBRA]", "local da obra"),
codigo: Lb, data: Nb, revisoes: [[Qb, k(Hb.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO EXECUTIVO", Nb]] };
if (Pb && !mc) nc.push("empresa");
if (nc.length) Y(Ib, "Carimbo com placeholder em vermelho (sem dado no cadastro da conta ou da obra): " + nc.join(", ") + ".");
var qc = a.normalizar({ id: "blokpranchas", nome: "Blocok - projeto executivo de alvenaria", formato: Yb[0].geo.formato, orientacao: "paisagem", origem: "blocok", carimbo: pc,
folhas: Yb.map(function (vc, wc) { return { id: vc.id, n: wc + 1, conteudo: vc.titulo, escala: vc.escala || "INDICADA", numero: Lb + "-" + m(wc + 1) + " " + Mb }; }) });
var rc = Pb ? (mc ? Pb : null) : null;
var sc = [];
Yb.forEach(function (vc, wc) {
var xc = vc.geo, yc = new x(Jb), zc = {}, Ac = m(wc + 1), Bc = xc.papel.w, Cc = xc.papel.h, Dc = xc.moldura;
try { zc = vc.fn(yc) || {}; } catch (Sc) { Y(Ib, "Folha " + Ac + " (" + vc.titulo + "): " + (Sc && Sc.message ? Sc.message : Sc) + (Sc && Sc.stack ? " @ " + String(Sc.stack).split("\n")[1] : "")); }
if (yc.avisos) yc.avisos.forEach(function (Sc) { Y(Ib, "Folha " + Ac + ": " + Sc); });
if (Jb.sistema) { yc.fundo(Dc.x, Dc.y, xc.coluna.x - Dc.x, 1.6, "BLK-MARCA-AZUL"); yc.linha(Dc.x, Dc.y + 2.2, xc.coluna.x, Dc.y + 2.2, "BLK-MARCA-DOURADO"); }
aa(yc, xc, vc.notas || (vc.tipo === "pag" ? Sb : Tb), Ib, Ac);
var Ec = qc.folhas[wc], Fc = (zc.escala || vc.escala || "INDICADA").toUpperCase();
Ec.escala = Fc;
var Gc = Lb + "-" + Ac, Hc = Ac + "/" + m(gc);
var Ic = db(qc, Ec, xc, rc, [Hb.logo || null, Wb].filter(Boolean), Hc, Jb);
var Jc = "";
if (Xb) { var Kc = xc.area, Lc = Math.min(Kc.w * 0.6, Kc.h * 0.6 * ((d && d.razao) || 2.3)), Mc = Lc / ((d && d.razao) || 2.3);
Jc = '<image data-marca="blocok" href="' + n(Xb) + '" x="' + l(Kc.x + (Kc.w - Lc) / 2) + '" y="' + l(Kc.y + (Kc.h - Mc) / 2) + '" width="' + l(Lc) + '" height="' + l(Mc) + '" opacity="0.06" preserveAspectRatio="xMidYMid meet"/>'; }
var Nc = '<rect x="' + Dc.x + '" y="' + Dc.y + '" width="' + Dc.w + '" height="' + Dc.h + '" fill="none" stroke="' + Jb.moldura + '" stroke-width="0.5"/>' +
'<line x1="' + xc.coluna.x + '" y1="' + xc.coluna.y + '" x2="' + xc.coluna.x + '" y2="' + xc.carimbo.y + '" stroke="' + Jb.moldura + '" stroke-width="0.5"/>';
var Oc = '<svg xmlns="http://www.w3.org/2000/svg" width="' + Bc + 'mm" height="' + Cc + 'mm" viewBox="0 0 ' + Bc + " " + Cc + '" font-family="' + e.fonte + '" text-rendering="geometricPrecision" data-folha="' + vc.id + '" data-numero="' + n(Gc) + '" data-formato="' + xc.formato + '" data-modelo="' + Jb.id + '">' +
"<title>" + n(Gc + " - " + vc.titulo + " - " + Mb) + "</title>" + '<rect x="0" y="0" width="' + Bc + '" height="' + Cc + '" fill="#fff"/>' + Jc +
'<g data-corpo="1">' + yc.svg() + "</g>" + Nc + Ic.svg + "</svg>";
var Pc = { id: vc.id, rotulo: Ac, numero: Gc, titulo: vc.titulo, formato: xc.formato, modelo: Jb.id, escala: Fc, svg: Oc,
entidades: yc.e, caixasTexto: yc.cx, segmentosCota: yc.cs, caixasCarimbo: Ic.caixas, linhasCarimbo: Ic.linhas, _pr: qc, _folhaPr: Ec, _geo: xc };
Pc.sobreposicoes = D(Pc);
var Qc = Pc.sobreposicoes.filter(function (Sc) { return Sc.tipo !== "fora-da-area"; }), Rc = Pc.sobreposicoes.filter(function (Sc) { return Sc.tipo === "fora-da-area"; });
if (Qc.length) Y(Ib, "Folha " + Gc + ": " + Qc.length + " sobreposição(ões) de texto (ex.: '" + Qc[0].a + "' x '" + Qc[0].b + "').");
if (Rc.length) Y(Ib, "Folha " + Gc + ": " + Rc.length + " texto(s) fora da sua caixa (ex.: '" + Rc[0].a + "' fora da " + Rc[0].b + ").");
if (/NaN|undefined/.test(Oc)) Y(Ib, "Folha " + Gc + ": há valor inválido (NaN/undefined) no desenho.");
sc.push(Pc);
});
var tc = 0, uc = 0;
Gb.paredes.forEach(function (vc) { if (vc.pag && vc.pag.reforcos) W(vc).forEach(function (wc) { if (wc.status === "difere") tc++; if (wc.status === "sem cálculo") uc++; }); });
if (tc) Y(Ib, "Armadura calculada (NBR 6118) DIFERE do quantitativo do motor executivo em " + tc + " elemento(s): a tabela de aço usa o quantitativo (confere com BlocokExec.consolidar); o quadro de reforços mostra as duas. Conferir antes de emitir.");
if (uc) Y(Ib, uc + " elemento(s) de reforço sem cálculo (ex.: contravergas): armadura só construtiva.");
Y(Ib, "Pendências do desenho: bitola/comprimento do grampo, material do encunhamento, espessura das camadas do tratamento, cobrimento exato e disposição das barras — marcados [a definir] (em vermelho) nos detalhes.");
return { ok: true, folhas: sc, avisos: Ib, dados: { aco: Rb, padrao: e, modelo: Jb.id } };
}
return { PADRAO: e, MODELOS: f, gerar: Fb, sobreposicoes: D, Desenho: x, montarAco: Xa, quadroReforcos: ua,
parseArm: N, grau: O, htmlImpressao: gb, dataBR: u, larg: s,
carimboSvg: db, tabela: M, medirTabela: L, tituloDesenho: J, quebrar: Z };
});
