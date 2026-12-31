/*RA:40bdddcc1104bd143d557bb1280ebab7:1ba8f1ffb57ce8a6449e018b819d4cbb*/
(function (a) {
"use strict";
function b() { var Sa = a.BimMetalNorma || (typeof require === "function" ? (function () { try { return require("./metalnorma.js"); } catch (Ta) { return null; } })() : null); return Sa && Sa.ed8800 ? Sa.ed8800() : "2008"; }
function c(Sa, Ta) {
if (a[Sa]) return a[Sa];
if (typeof require === "function") { try { return require(Ta); } catch (Ua) { } }
return null;
}
function d() { return c("Prancha", "./prancha.js"); }
function e() { return c("BimMetalNorma", "./metalnorma.js"); }
function f() { return c("AcoMateriais", "./acomateriais.js"); }
function g() { return c("PadraoDet", "./padraodet.js"); }
function h() { return a.PerfisAco || null; }
function i(Sa, Ta) { if (Sa == null || Sa === "") return Ta; var Ua = Number(Sa); return isFinite(Ua) ? Ua : Ta; }
function j(Sa) { return Array.isArray(Sa) ? Sa : []; }
function k(Sa) { return Sa == null ? "" : String(Sa); }
function l(Sa) { return Math.ceil(Sa / 5 - 1e-9) * 5; }
function m(Sa) { return (typeof Sa === "number" && isFinite(Sa)) ? String(Math.round(Sa * 1000) / 1000) : "NaN"; }
function n(Sa) { return k(Sa).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function o(Sa, Ta) {
if (Sa == null || !isFinite(Sa)) return "-";
Ta = Ta == null ? 2 : Ta;
var Ua = (Math.round(Sa * Math.pow(10, Ta)) / Math.pow(10, Ta)).toFixed(Ta), Va = Ua.charAt(0) === "-";
if (Va) Ua = Ua.slice(1);
if (/^0(\.0*)?$/.test(Ua)) Va = false;
var Wa = Ua.split("."), Xa = Wa[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (Va ? "-" : "") + Xa + (Wa[1] ? "," + Wa[1] : "");
}
function p(Sa) { Sa = +Sa; if (!isFinite(Sa)) return "-"; return Math.abs(Sa - Math.round(Sa)) < 1e-6 ? String(Math.round(Sa)) : o(Sa, 1); }
function q(Sa) { return Sa && i(Sa.d, 0) > 0 ? { nome: k(Sa.nome), d: i(Sa.d, 0), aco: k(Sa.aco), F: i(Sa.F, null), Rd: i(Sa.Rd, null), linhas: i(Sa.linhas, null), entre: i(Sa.entre, null), texto: k(Sa.texto) } : null; }
function r(Sa) { return "Ø " + o(Sa.d, 1); }
function s(Sa) { return Math.PI * Sa * Sa / 4 * 7850e-6; }
function t(Sa) { return String(Math.round(Sa * 1000)); }
function u(Sa) { return ("0" + Sa).slice(-2); }
function v(Sa, Ta) { return Math.sqrt(Sa * Sa + Ta * Ta); }
function w(Sa, Ta) { for (var Ua = 0; Ua < Sa.length; Ua++) if (Ta(Sa[Ua])) return Sa[Ua]; return Sa[Sa.length - 1]; }
function x(Sa) {
var Ta = j(Sa).map(function (Xa) { var Ya = /^([A-Za-z]+)(\d+)$/.exec(Xa); return Ya ? { p: Ya[1], k: +Ya[2], s: Xa } : { p: Xa, k: null, s: Xa }; });
var Ua = [], Va = 0;
while (Va < Ta.length) {
var Wa = Va;
while (Wa + 1 < Ta.length && Ta[Va].k != null && Ta[Wa + 1].k != null && Ta[Wa + 1].p === Ta[Va].p && Ta[Wa + 1].k === Ta[Wa].k + 1) Wa++;
Ua.push(Wa - Va >= 2 ? Ta[Va].s + " a " + Ta[Wa].s : (Wa > Va ? Ta[Va].s + ", " + Ta[Wa].s : Ta[Va].s));
Va = Wa + 1;
}
return Ua.join(", ");
}
function y(Sa) {
var Ta = []; Sa.forEach(function (Ua) { if (Ta.indexOf(Ua) < 0) Ta.push(Ua); });
Ta.sort(function (Ua, Va) { return Ua - Va; });
if (!Ta.length) return "";
if (Ta.length === 1) return "eixo " + Ta[0];
if (Ta.length > 2 && Ta[Ta.length - 1] - Ta[0] === Ta.length - 1) return "eixos " + Ta[0] + " a " + Ta[Ta.length - 1];
return "eixos " + Ta.slice(0, -1).join(", ") + " e " + Ta[Ta.length - 1];
}
function z(Sa) {
var Ta = []; Sa.forEach(function (Va) { if (Ta.indexOf(Va) < 0) Ta.push(Va); });
Ta.sort(function (Va, Wa) { return Va - Wa; });
var Ua = Ta.map(function (Va) { return (Va + 1) + "-" + (Va + 2); });
return (Ua.length > 1 ? "vãos " + Ua.slice(0, -1).join(", ") + " e " + Ua[Ua.length - 1] : "vão " + Ua[0]);
}
function A(Sa) { return k(Sa).replace(/\s+(Gerdau|ArcelorMittal|Usiminas|VMB|Tuper|AISC)\b.*$/i, "").trim(); }
function B(Sa) { var Ta = /^L(\d+(?:\.\d+)?)X(\d+(?:\.\d+)?)X(\d+(?:\.\d+)?)$/i.exec(k(Sa)); return Ta ? "L " + Ta[1] + " x " + Ta[2] + " x " + Ta[3].replace(".", ",") : k(Sa); }
var C = "#000", D = "#c00000", E = "#7f7f7f", F = "#a6a6a6";
var G = "RomanS, ISOCPEUR, Arial, Helvetica, sans-serif";
var H = "DIMENSÕES DE PARTIDA - CONFERIR NO MEMORIAL";
var I = {
versao: "1.0", data: "12/10/2026",
origem: "Padrão RA de detalhamento v2.x (penas, tipos de linha, alturas de texto, letra RomanS, carimbo RA intocado) + prática de projeto executivo de estrutura metálica",
cotas: { unidade: "mm", niveis: "m (2 casas)", terminal: "traço oblíquo curto (cota de fôrma do Padrão RA)",
porque: "a fábrica e a montagem de estrutura metálica trabalham em milímetros (o concreto do Padrão RA cota em cm)" },
camadas: {
"MET-PERFIL-CORTE": "EST-FORMA-CORTE", "MET-PRINCIPAL": "EST-FORMA-CORTE", "MET-PERFIL": "EST-ARM-ESTRIBO",
"MET-SECUNDARIO": "EST-FORMA-VISTA", "MET-CONTRAVENTO": "EST-FORMA-VISTA", "MET-OCULTA": "EST-OCULTA",
"MET-FINA": "EST-LINHA-FINA", "MET-COTA": "EST-COTA", "MET-EIXO": "EST-EIXO", "MET-HACHURA": "EST-HACHURA",
"MET-CONTEXTO": "EST-CONTEXTO", "MET-TABELA": "EST-TABELA", "MET-TITULO": "EST-TITULO"
},
marcas: { pilar: "P", tapamento: "CT", viga: "V", base: "PB", terca: "TC", tercaBeiral: "TB", travessaLateral: "TL", travessaOitao: "TF",
contraventoParede: "CV", contraventoCobertura: "CH", maoFrancesa: "MF", corrente: "CR" },
escalas: { planta: [50, 75, 100, 125, 150, 200, 250, 500, 1000], elevacao: [25, 50, 75, 100, 125, 150, 200, 250, 500], detalhe: [5, 10, 15, 20, 25],
locacao: [50, 75, 100, 125, 150, 200], portico: [25, 50, 75, 100, 125], oitao: [50, 75, 100, 125, 150], corteColuna: [20, 25, 50],
conjunto: [10, 15, 20, 25, 50], placa: [5, 10], secoes: [5, 10], clip: [5],
elevacaoLong: [[1, 50], [1, 75], [1, 100], [2, 75], [2, 100], [1, 125], [2, 125], [1, 150], [2, 150], [1, 200], [2, 200]] },
solda: "AWS A2.4 — símbolo na linha de referência: abaixo = lado da seta, acima = outro lado; círculo = em todo o contorno; bandeira = solda de campo",
folhas: ["LOCAÇÃO DOS PILARES E DAS BASES", "PLANTA DE COBERTURA", "PÓRTICOS", "ELEVAÇÕES LATERAIS E FRONTAIS", "DETALHES TÍPICOS DE LIGAÇÃO", "LISTA DE MATERIAIS"],
regras: [
"Uma folha por tipo (locação, cobertura, pórticos, elevações, detalhes, lista); escala a maior que cabe; respiro de 15 mm entre desenhos.",
"Perfis em elevação desenhados pelo contorno, na escala; seção cortada cheia; designação do perfil junto da peça.",
"Ligação marcada no desenho geral por balão dividido (nº do detalhe / folha).",
"Pendência (o que o cálculo não decidiu) em vermelho; ligação não dimensionada = valores de partida + nota.",
"Lista de materiais com o peso igual ao do cálculo (perfis pelo eixo, nó a nó)."
]
};
function J(Sa) {
var Ta = g(), Ua = null;
try { Ua = Ta ? Ta.normPadrao(Sa || Ta.padraoRA()) : null; } catch (Za) { Ua = null; }
var Va = {}, Wa = (Ua && Ua.estrutura_metalica) || {};
Object.keys(I.camadas).forEach(function (Za) {
var _a = I.camadas[Za], $a = null;
if (Ta && Ua) { try { $a = Ta.linhaDe(Ua, _a); } catch (bb) { $a = null; } }
var ab = (Wa.penas_por_layer || {})[_a] || {};
Va[Za] = { mm: $a ? $a.mm : i(ab.mm, 0.25), dash: $a ? $a.dash : (ab.tracejado || null) };
});
Va["MET-CONTEXTO"].cor = E; Va["MET-HACHURA"].cor = F;
Va["MET-MOLDURA"] = { mm: 0.5, dash: null };
Va["MET-PEND"] = { mm: Va["MET-OCULTA"].mm, dash: Va["MET-OCULTA"].dash || "3 1.5", cor: D };
var Xa = (Ua && Ua.textos && Ua.textos.alturas_plotadas_mm) || Wa.alturas_texto_mm || {};
function Ya(Za) { return i(Xa[Za], i((Wa.alturas_texto_mm || {})[Za], 2.5)); }
return {
camadas: Va,
T: { titulo: Ya("titulo_desenho"), escala: Ya("escala_sob_titulo"), cota: Ya("cota"), nota: Ya("nota"), tabela: Ya("tabela"),
tabelaCab: Ya("tabela_cabecalho"), eixo: Ya("balao_eixo"), marca: Ya("nome_apoio"), perfil: Ya("notacao_barra"),
nivel: Math.min(Ya("nivel"), Ya("cota") * 1.2), quadro: Ya("titulo_quadro"), detalhe: Ya("letra_corte"),
minimo: Math.min.apply(null, Object.keys(Xa).map(function (Za) { return i(Xa[Za], 99); }).concat([Ya("notacao_estribo_trecho")])) },
padraoVersao: Ua ? k(Ua.versao) : ""
};
}
var K = [751,366,506,751,716,891,926,366,506,506,576,926,366,926,366,786,716,716,716,716,716,716,716,716,716,716,366,366,856,926,856,646,
1015,667,891,891,751,681,646,778,821,296,576,786,576,856,786,786,751,786,751,716,611,786,667,944,716,667,716,436,786,436,786,891,366,681,
681,646,681,646,436,681,681,296,366,611,296,1066,681,681,681,681,471,611,436,681,576,786,611,576,611,506,296,506,891,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,751,471,646,646,556,786,260,716,333,737,471,646,584,926,737,552,400,926,385,333,333,716,537,
333,333,333,471,646,996,996,834,646,667,667,667,667,667,667,1000,891,681,681,681,681,296,296,296,296,751,786,778,778,778,786,786,584,786,
786,786,786,786,667,751,646,681,681,681,681,681,681,889,646,646,646,646,646,401,401,401,401,681,681,681,681,681,681,681,646,716,681,681,
681,681,576,681,576];
function L(Sa, Ta) {
Sa = k(Sa); var Ua = 0;
for (var Va = 0; Va < Sa.length; Va++) {
var Wa = Sa.charCodeAt(Va), Xa = Wa >= 32 && Wa < 256 ? K[Wa - 32] : 0;
if (!Xa) Xa = (Wa === 8212 || Wa === 8230 || Wa === 8594) ? 1000 : 760;
Ua += Xa;
}
return Ua / 1000 * Ta;
}
function M(Sa, Ta, Ua) {
var Va = k(Sa).split(/\s+/), Wa = [], Xa = "";
Va.forEach(function (Ya) {
if (!Ya) return;
var Za = Xa ? Xa + " " + Ya : Ya;
if (Xa && L(Za, Ta) > Ua) { Wa.push(Xa); Xa = Ya; } else Xa = Za;
});
if (Xa) Wa.push(Xa);
return Wa;
}
function N(Sa, Ta) { this.E = Sa; this.s = []; this.caixas = Ta || null; this.sg = []; this.tb = []; }
var O = N.prototype;
O.add = function (Sa) { this.s.push(Sa); };
O.estilo = function (Sa, Ta) {
var Ua = this.E.camadas[Sa] || this.E.camadas["MET-FINA"];
return (/^MET-/.test(Sa) ? ' data-cam="' + (this.E.camadas[Sa] ? Sa : "MET-FINA") + '"' : "") + ' stroke="' + (Ua.cor || C) + '" stroke-width="' + m(Ua.mm) + '"' + (Ua.dash ? ' stroke-dasharray="' + Ua.dash + '"' : "") + (Ta || "");
};
O.traco = function (Sa, Ta) { for (var Ua = 0; Ua + 1 < Sa.length; Ua++) this.sg.push([Sa[Ua][0], Sa[Ua][1], Sa[Ua + 1][0], Sa[Ua + 1][1]]); if (Ta && Sa.length > 2) this.sg.push([Sa[Sa.length - 1][0], Sa[Sa.length - 1][1], Sa[0][0], Sa[0][1]]); };
O.linha = function (Sa, Ta, Ua, Va, Wa, Xa) {
this.sg.push([Sa, Ta, Ua, Va]);
this.s.push('<line x1="' + m(Sa) + '" y1="' + m(Ta) + '" x2="' + m(Ua) + '" y2="' + m(Va) + '"' + this.estilo(Wa, Xa) + "/>");
};
function P(Sa) { return Sa.map(function (Ta) { return m(Ta[0]) + "," + m(Ta[1]); }).join(" "); }
O.poli = function (Sa, Ta, Ua, Va) {
this.traco(Sa, Ua);
this.s.push("<" + (Ua ? "polygon" : "polyline") + ' points="' + P(Sa) + '" fill="none"' + this.estilo(Ta, Va) + "/>");
};
O.ret = function (Sa, Ta, Ua, Va, Wa, Xa) {
if (Ua < 0) { Sa += Ua; Ua = -Ua; } if (Va < 0) { Ta += Va; Va = -Va; }
this.traco([[Sa, Ta], [Sa + Ua, Ta], [Sa + Ua, Ta + Va], [Sa, Ta + Va]], true);
this.s.push('<rect x="' + m(Sa) + '" y="' + m(Ta) + '" width="' + m(Ua) + '" height="' + m(Va) + '" fill="none"' + this.estilo(Wa, Xa) + "/>");
};
O.fundo = function (Sa, Ta, Ua, Va, Wa) { this.s.push('<rect x="' + m(Sa) + '" y="' + m(Ta) + '" width="' + m(Ua) + '" height="' + m(Va) + '" fill="' + (Wa || "#fff") + '" stroke="none"/>'); };
O.circ = function (Sa, Ta, Ua, Va, Wa) { var Xa = []; for (var Ya = 0; Ya < 16; Ya++) Xa.push([Sa + Ua * Math.cos(Ya * Math.PI / 8), Ta + Ua * Math.sin(Ya * Math.PI / 8)]); this.traco(Xa, true); this.s.push('<circle cx="' + m(Sa) + '" cy="' + m(Ta) + '" r="' + m(Ua) + '" fill="none"' + this.estilo(Va, Wa) + "/>"); };
O.cheio = function (Sa, Ta, Ua) { this.traco(Sa, true); this.s.push('<polygon points="' + P(Sa) + '" fill="' + (Ta || C) + '" stroke="none"' + (Ua || "") + "/>"); };
O.ponto = function (Sa, Ta, Ua, Va) { this.s.push('<circle cx="' + m(Sa) + '" cy="' + m(Ta) + '" r="' + m(Ua) + '" fill="' + (Va || C) + '" stroke="none"/>'); };
function Q(Sa) { return Sa.replace(/[—–]/g, "-").replace(/×/g, "x").replace(/·/g, ".").replace(/≥/g, ">=").replace(/≤/g, "<=").replace(/\s*Ω/g, " ohm").replace(/Δ/g, "d").replace(/→/g, "->").replace(/³/g, "3").replace(/⊥/g, "perp.").replace(/∥/g, "par.").replace(/[“”]/g, "\""); }
function R(Sa, Ta, Ua, Va, Wa) {
Wa = Wa || {};
var Xa = Wa.al || "E", Ya = L(Q(k(Ua)), Va), Za = Wa.meio ? Ta + 0.37 * Va : Ta, _a = (Wa.rot || 0) * Math.PI / 180, $a = Math.cos(_a), ab = Math.sin(_a);
var bb = Xa === "C" ? -Ya / 2 : (Xa === "D" ? -Ya : 0);
return [[bb, -0.76 * Va], [bb + Ya, -0.76 * Va], [bb + Ya, 0.18 * Va], [bb, 0.18 * Va]].map(function (cb) { return [Sa + cb[0] * $a - cb[1] * ab, Za + cb[0] * ab + cb[1] * $a]; });
}
O.livreQ = function (Sa, Ta, Ua) {
Ta = Ta == null ? 0.4 : Ta;
var Va = Ua == null ? Ta : Ua;
var Wa = Sa[0], Xa = Sa[1][0] - Wa[0], Ya = Sa[1][1] - Wa[1], Za = Sa[3][0] - Wa[0], _a = Sa[3][1] - Wa[1], $a = v(Xa, Ya), ab = v(Za, _a);
if ($a < 1e-9 || ab < 1e-9) return true;
var bb = [-Ta, -Ta, $a + Ta, ab + Ta];
function cb(mb, nb) { var ob = mb - Wa[0], pb = nb - Wa[1]; return [(ob * Xa + pb * Ya) / $a, (ob * Za + pb * _a) / ab]; }
var db = Sa.map(function (mb) { return mb[0]; }), eb = Sa.map(function (mb) { return mb[1]; }), fb = [Math.min.apply(null, db) - Ta, Math.min.apply(null, eb) - Ta, Math.max.apply(null, db) + Ta, Math.max.apply(null, eb) + Ta];
for (var gb = 0; gb < this.tb.length; gb++) { var hb = this.tb[gb]; if (hb[0] < fb[2] + Va - Ta && hb[2] > fb[0] - Va + Ta && hb[1] < fb[3] + Va - Ta && hb[3] > fb[1] - Va + Ta) return false; }
for (var ib = 0; ib < this.sg.length; ib++) {
var jb = this.sg[ib];
if (Math.max(jb[0], jb[2]) < fb[0] || Math.min(jb[0], jb[2]) > fb[2] || Math.max(jb[1], jb[3]) < fb[1] || Math.min(jb[1], jb[3]) > fb[3]) continue;
var kb = cb(jb[0], jb[1]), lb = cb(jb[2], jb[3]);
if (S([kb[0], kb[1], lb[0], lb[1]], bb)) return false;
}
return true;
};
O.texto = function (Sa, Ta, Ua, Va, Wa) {
Wa = Wa || {}; Ua = Q(k(Ua));
if (!Ua) return 0;
var Xa = Wa.al || "E", Ya = Xa === "C" ? "middle" : (Xa === "D" ? "end" : "start");
var Za = Wa.meio ? Ta + 0.37 * Va : Ta, _a = Wa.rot || 0, $a = L(Ua, Va);
var ab = Wa.peso != null ? Wa.peso : Math.round(0.022 * Va * 1000) / 1000;
if (this._semNegrito) ab = 0;
this.s.push('<text x="' + m(Sa) + '" y="' + m(Za) + '" font-size="' + m(Va) + '"' + (Ya !== "start" ? ' text-anchor="' + Ya + '"' : "") +
(_a ? ' transform="rotate(' + m(_a) + " " + m(Sa) + " " + m(Za) + ')"' : "") + (Wa.cor ? ' fill="' + Wa.cor + '"' : "") +
(ab > 0 ? ' font-weight="bold"' : "") + (Wa.attr || "") + ">" + n(Ua) + "</text>");
var bb = Ya === "middle" ? -$a / 2 : (Ya === "end" ? -$a : 0), cb = _a * Math.PI / 180, db = Math.cos(cb), eb = Math.sin(cb);
var fb = [[bb, -0.76 * Va], [bb + $a, -0.76 * Va], [bb + $a, 0.18 * Va], [bb, 0.18 * Va]].map(function (gb) { return [Sa + gb[0] * db - gb[1] * eb, Za + gb[0] * eb + gb[1] * db]; });
this.tb.push([Math.min(fb[0][0], fb[1][0], fb[2][0], fb[3][0]), Math.min(fb[0][1], fb[1][1], fb[2][1], fb[3][1]), Math.max(fb[0][0], fb[1][0], fb[2][0], fb[3][0]), Math.max(fb[0][1], fb[1][1], fb[2][1], fb[3][1])]);
if (this.caixas && !Wa.semCaixa) this.caixas.push({ s: Ua, p: fb });
return $a;
};
O.seta = function (Sa, Ta, Ua, Va, Wa) {
Wa = Wa || 2.0; var Xa = Wa * 0.3, Ya = Sa + Ua * Wa, Za = Ta + Va * Wa, _a = -Va, $a = Ua;
this.cheio([[Sa, Ta], [Ya + _a * Xa, Za + $a * Xa], [Ya - _a * Xa, Za - $a * Xa]]);
};
O.tique = function (Sa, Ta, Ua, Va) {
var Wa = (this.E && this.E.tique) || {}, Xa = Va, Ya = -Ua, Za = (Ua + Xa) / Math.SQRT2, _a = (Va + Ya) / Math.SQRT2, $a = Wa.L || 1.1;
this.linha(Sa - Za * $a, Ta - _a * $a, Sa + Za * $a, Ta + _a * $a, Wa.camada || "MET-FINA");
};
O.cadeia = function (Sa, Ta, Ua, Va) {
Va = Va || {};
if (Sa.length < 2) return;
var Wa = this, Xa = Va.h || this.E.T.cota;
var Ya = Sa[0], Za = Sa[Sa.length - 1], _a = v(Za[0] - Ya[0], Za[1] - Ya[1]);
if (_a < 1e-6) return;
var $a = (Za[0] - Ya[0]) / _a, ab = (Za[1] - Ya[1]) / _a, bb = ab, cb = -$a;
var db = Math.atan2(ab, $a) * 180 / Math.PI, eb = $a, fb = ab;
if (db > 90.01 || db < -90.01) { db = db > 0 ? db - 180 : db + 180; eb = -$a; fb = -ab; }
if (Va.leituraNorma && db > 89) { db -= 180; eb = -eb; fb = -fb; }
var gb = fb, hb = -eb, ib = Sa.length - 1;
var jb = Wa.E && Wa.E.tique && Wa.E.tique.L ? Wa.E.tique.L / Math.SQRT2 : 0, kb = jb ? 2 * jb + 0.4 : 1.6, lb = jb ? Math.max(1.6, jb + 0.6) : 1.6;
function mb(yb) {
var zb = Sa.map(function (Wb) { return [Wb[0] + bb * yb, Wb[1] + cb * yb]; }), Ab = 0, Bb = 1.2, Cb = 1.2, Db = [];
function Eb(Wb) { return Wb < 0 || Wb >= ib ? 0 : v(zb[Wb + 1][0] - zb[Wb][0], zb[Wb + 1][1] - zb[Wb][1]); }
function Fb(Wb, Xb) { var Yb = Ua[Wb], Zb = Eb(Wb), _b = Yb == null || Yb === "" ? 0 : L(Yb, Xa); return Zb > 0 && _b + 1.0 <= Zb && (Zb - _b) / 2 >= Xb + 2.4; }
for (var Gb = 0; Gb < ib; Gb++) {
var Hb = Ua[Gb]; if (Hb == null || Hb === "") continue;
var Ib = zb[Gb], Jb = zb[Gb + 1], Kb = v(Jb[0] - Ib[0], Jb[1] - Ib[1]), Lb = L(Hb, Xa), Mb = (Ib[0] + Jb[0]) / 2, Nb = (Ib[1] + Jb[1]) / 2, Ob = 0.8;
if (Lb + kb > Kb) {
if (Gb === 0 && ib > 1) { var Pb = Lb / 2 + lb; Mb = Ib[0] - $a * Pb; Nb = Ib[1] - ab * Pb; Bb = Math.max(Bb, Lb + 2.4); }
else if (Gb === ib - 1 && ib > 1) { var Qb = Lb / 2 + lb; Mb = Jb[0] + $a * Qb; Nb = Jb[1] + ab * Qb; Cb = Math.max(Cb, Lb + 2.4); }
else if (Fb(Gb + 1, Lb)) { Mb = Jb[0] + $a * (Lb / 2 + 1.6); Nb = Jb[1] + ab * (Lb / 2 + 1.6); Ab = 0; }
else if (Fb(Gb - 1, Lb)) { Mb = Ib[0] - $a * (Lb / 2 + 1.6); Nb = Ib[1] - ab * (Lb / 2 + 1.6); Ab = 0; }
else if (ib > 1) { Ab++; Ob = 0.8 + Xa * (Ab % 2 ? 1.25 : 2.5); }
else if (Va.foraSeUnico) { var Rb = Lb / 2 + lb; Mb = Jb[0] + $a * Rb; Nb = Jb[1] + ab * Rb; Cb = Math.max(Cb, Lb + 2.4); }
} else Ab = 0;
if (Va.evitar && Va.evitar.length) {
var Sb = Lb / 2 + 0.9, Tb = Va.evitar.map(function (Wb) { return (Wb[0] - Mb) * $a + (Wb[1] - Nb) * ab; });
var Ub = function (Wb) { return Tb.every(function (Xb) { return Math.abs(Xb - Wb) >= Sb; }); };
if (!Ub(0)) {
var Vb = []; Tb.forEach(function (Wb) { Vb.push(Wb - Sb, Wb + Sb); });
Vb = Vb.filter(Ub).sort(function (Wb, Xb) { return Math.abs(Wb) - Math.abs(Xb); });
if (Vb.length) { Mb += $a * Vb[0]; Nb += ab * Vb[0]; }
}
}
Db.push([Mb + gb * Ob, Nb + hb * Ob, Hb, Va.attrs ? Va.attrs[Gb] : "", Gb]);
}
return { of: yb, Q: zb, txs: Db, ext0: Bb, ext1: Cb };
}
var nb = mb(Ta);
if (Va.offs && Va.offs.length) {
var ob = [Ta].concat(Va.offs), pb = null;
for (var qb = 0; qb < ob.length && !pb; qb++) {
var rb = mb(ob[qb]);
if (rb.txs.every(function (yb) { return Wa.livreQ(R(yb[0], yb[1], yb[2], Xa, { al: "C", rot: db }), 0.3); })) pb = rb;
}
if (pb) nb = pb;
}
var sb = nb.Q, tb = nb.of >= 0 ? 1 : -1, ub = this.s.length;
var vb = this.E && this.E.delimCota, wb = nb.of; if (vb && !nb.of && Va.offs && Va.offs[0] < 0) tb = -1;
if (vb && !nb.of) wb = 0.001 * tb;
function xb(yb) {
var zb = Va.desde && typeof Va.desde[yb] === "number" ? Va.desde[yb] : 1.0, Ab = Va.semExt || (Va.desde && Va.desde[yb] === false) || Math.abs(nb.of) - zb < 0.6;
if (vb) return Ab ? Math.abs(nb.of) - vb.dentro : Math.min(zb, Math.abs(nb.of) - vb.dentro);
return Ab ? null : zb;
}
Sa.forEach(function (yb, zb) {
var Ab = xb(zb); if (Ab == null) return;
Wa.linha(yb[0] + bb * Ab * tb, yb[1] + cb * Ab * tb, sb[zb][0] + bb * 1.5 * tb, sb[zb][1] + cb * 1.5 * tb, "MET-COTA");
});
this.linha(sb[0][0] - $a * nb.ext0, sb[0][1] - ab * nb.ext0, sb[ib][0] + $a * nb.ext1, sb[ib][1] + ab * nb.ext1, "MET-COTA");
sb.forEach(function (yb) { Wa.tique(yb[0], yb[1], $a, ab); });
nb.txs.forEach(function (yb) { Wa.texto(yb[0], yb[1], yb[2], Xa, { al: "C", rot: db, attr: yb[3] }); });
this.grupoCota("cadeia", Sa, wb, nb.txs.map(function (yb) { return yb[4]; }), ub, Sa.map(function (yb, zb) { var Ab = xb(zb); return Ab == null ? "x" : m(Ab); }), nb.ext0, nb.ext1);
return nb.of;
};
O.grupoCota = function (Sa, Ta, Ua, Va, Wa, Xa, Ya, Za) {
this.s.splice(Wa, 0, '<g data-dimgrp="' + Sa + '" data-pts="' + P(Ta) + '" data-off="' + m(Ua) + '" data-seg="' + Va.join(",") + '" data-ext="' + Xa.join(",") + '" data-e="' + m(Ya) + "," + m(Za) + '">');
this.s.push("</g>");
};
O.cota = function (Sa, Ta, Ua, Va, Wa, Xa, Ya) { this.cadeia([[Sa, Ta], [Ua, Va]], Wa, [Xa], Ya); };
O.acumulada = function (Sa, Ta, Ua, Va) {
Va = Va || {};
if (Sa.length < 2) return;
var Wa = this, Xa = Va.h || this.E.T.cota;
var Ya = Sa[0], Za = Sa[Sa.length - 1], _a = v(Za[0] - Ya[0], Za[1] - Ya[1]);
var $a = (Za[0] - Ya[0]) / _a, ab = (Za[1] - Ya[1]) / _a, bb = ab, cb = -$a, db = Ta >= 0 ? 1 : -1;
var eb = Sa.map(function (nb) { return [nb[0] + bb * Ta, nb[1] + cb * Ta]; }), fb = this.s.length;
if (!Va.semExt) Sa.forEach(function (nb, ob) {
if (Math.abs(Ta) < 1.6) return;
Wa.linha(nb[0] + bb * db, nb[1] + cb * db, eb[ob][0] + bb * 1.5 * db, eb[ob][1] + cb * 1.5 * db, "MET-COTA");
});
this.linha(eb[0][0] - $a * 1.2, eb[0][1] - ab * 1.2, eb[eb.length - 1][0] + $a * 1.2, eb[eb.length - 1][1] + ab * 1.2, "MET-COTA");
this.circ(eb[0][0], eb[0][1], 0.8, "MET-FINA");
for (var gb = 1; gb < eb.length; gb++) this.tique(eb[gb][0], eb[gb][1], $a, ab);
var hb = Math.atan2(ab, $a) * 180 / Math.PI - 90, ib = hb * Math.PI / 180, jb = Math.cos(ib), kb = Math.sin(ib);
var lb = jb * bb * db + kb * cb * db > 0;
eb.forEach(function (nb, ob) {
var pb = Ua[ob]; if (pb == null || pb === "") return;
Wa.texto(nb[0] - $a * 0.8 + bb * db * 1.2, nb[1] - ab * 0.8 + cb * db * 1.2, pb, Xa, { al: lb ? "E" : "D", rot: hb, attr: Va.attrs ? Va.attrs[ob] : "" });
});
var mb = []; eb.forEach(function (nb, ob) { if (Ua[ob] != null && Ua[ob] !== "") mb.push(ob); });
this.grupoCota("acum", Sa, Ta, mb, fb, Sa.map(function () { return Math.abs(Ta) < 1.6 || Va.semExt ? "x" : "1"; }), 1.2, 1.2);
};
O.balao = function (Sa, Ta, Ua, Va) {
var Wa = this.E.T.eixo, Xa = Math.max(Wa * 1.3, L(Ua, Wa) / 2 + 1.3);
this.circ(Sa, Ta, Xa, "MET-FINA");
this.texto(Sa, Ta, Ua, Wa, { al: "C", meio: true, attr: Va });
return Xa;
};
O.raioBalao = function (Sa) { var Ta = this.E.T.eixo; return Math.max(Ta * 1.3, L(Sa, Ta) / 2 + 1.3); };
O.marcaLig = function (Sa, Ta, Ua, Va, Wa, Xa, Ya) {
var Za = 4.2, _a = this.E.T.eixo;
if (Ya && Ya.length) {
var $a = this.lugarBalao([[Sa, Ta]].concat(Ya).map(function (db) { return { cx: db[0], cy: db[1], px: Wa, py: Xa }; }), Za);
Sa = $a.cx; Ta = $a.cy;
}
if (Wa != null) {
var ab = Wa - Sa, bb = Xa - Ta, cb = v(ab, bb);
if (cb > Za + 0.5) { this.linha(Sa + ab / cb * Za, Ta + bb / cb * Za, Wa, Xa, "MET-FINA"); this.ponto(Wa, Xa, 0.45); }
}
this.circ(Sa, Ta, Za, "MET-TITULO");
this.linha(Sa - Za, Ta, Sa + Za, Ta, "MET-FINA");
this.texto(Sa, Ta - 0.8, String(Ua), _a, { al: "C", attr: ' data-lig="' + n(Ua) + '"' });
this.texto(Sa, Ta + 0.9 + _a * 0.62, Va, _a * 0.72, { al: "C" });
};
O.nivel = function (Sa, Ta, Ua, Va) {
var Wa = this.E.T.nivel, Xa = 2.2, Ya = Va || 1, Za = L(Ua, Wa);
this.poli([[Sa, Ta], [Sa - Xa * 0.6, Ta - Xa], [Sa + Xa * 0.6, Ta - Xa]], "MET-FINA", true);
this.cheio([[Sa, Ta], [Sa, Ta - Xa], [Sa + Ya * Xa * 0.6, Ta - Xa]]);
this.linha(Sa - Xa * 0.6 * Ya, Ta - Xa, Sa + Ya * (Za + 2.6), Ta - Xa, "MET-FINA");
this.texto(Sa + Ya * 1.4, Ta - Xa - 0.8, Ua, Wa, { al: Ya > 0 ? "E" : "D" });
};
O.chamada = function (Sa, Ta, Ua, Va, Wa, Xa) {
Xa = Xa || {};
var Ya = this, Za = Xa.h || this.E.T.nota;
var _a = j(Wa).map(function (lb) { return (lb && typeof lb === "object") ? lb : { t: k(lb) }; }).filter(function (lb) { return !!lb.t; });
var $a = 0; _a.forEach(function (lb) { $a = Math.max($a, L(lb.t, Za)); });
var ab = Za * 1.45;
if (Xa.alternativas && Xa.alternativas.length) {
var bb = [[Ua, Va]].concat(Xa.alternativas), cb = null;
for (var db = 0; db < bb.length && !cb; db++) {
var eb = bb[db][0], fb = bb[db][1], gb = bb[db][2] || Xa.dir || (eb >= Sa ? 1 : -1);
var hb = [gb > 0 ? eb : eb - $a - 1.6, fb - 0.9 - (_a.length - 1) * ab - 0.76 * Za, gb > 0 ? eb + $a + 1.6 : eb, fb + 0.2];
if (this.livre(hb, 0.3) && !this.cortaTexto(Sa, Ta, eb, fb)) cb = bb[db];
}
if (cb) { Ua = cb[0]; Va = cb[1]; if (cb[2]) Xa = Object.keys(Xa).reduce(function (lb, mb) { lb[mb] = Xa[mb]; return lb; }, { dir: cb[2] }); if (cb[2]) Xa.dir = cb[2]; }
}
var ib = Xa.dir || (Ua >= Sa ? 1 : -1), jb = v(Ua - Sa, Va - Ta) || 1;
if (Xa.seta) this.seta(Sa, Ta, (Ua - Sa) / jb, (Va - Ta) / jb, 1.8); else this.ponto(Sa, Ta, 0.4);
this.linha(Sa, Ta, Ua, Va, "MET-FINA");
this.linha(Ua, Va, Ua + ib * ($a + 1.6), Va, "MET-FINA");
var kb = Za * 1.45;
_a.forEach(function (lb, mb) { Ya.texto(Ua + ib * 0.8, Va - 0.9 - (_a.length - 1 - mb) * kb, lb.t, Za, { al: ib > 0 ? "E" : "D", cor: lb.cor, attr: lb.attr }); });
return { w: $a + 1.6, h: _a.length * kb };
};
O.textos = function (Sa, Ta, Ua, Va, Wa) {
Wa = Wa || {}; var Xa = this, Ya = Va * (Wa.entre || 1.45), Za = Ta;
j(Ua).forEach(function (_a) {
var $a = (_a && typeof _a === "object") ? _a : { t: k(_a) };
if (!$a.t) { Za += Ya * 0.5; return; }
var ab = Wa.wmax ? M($a.t, Va, Wa.wmax) : [$a.t];
ab.forEach(function (bb, cb) { Xa.texto(Sa + (cb ? (Wa.recuo || 0) : 0), Za + Va * 0.76, bb, Va, { cor: $a.cor, attr: cb ? "" : $a.attr, al: Wa.al }); Za += Ya; });
});
return Za - Ta;
};
O.solda = function (Sa, Ta, Ua, Va) {
Va = Va || {};
var Wa = this.E.T.cota * 0.9;
if (Va.alternativas && Va.alternativas.length) {
var Xa = this, Ya = L(k(Va.perna), Wa), Za = Va.comp ? L(Va.comp, Wa) : 0, _a = Va.lados || "seta";
var $a = [{ ang: Ua, ls: Va.ls, lr: Va.lr, esquerda: Va.esquerda }].concat(Va.alternativas), ab = null;
for (var bb = 0; bb < $a.length && !ab; bb++) {
var cb = $a[bb], db = cb.ang * Math.PI / 180, eb = cb.ls || 8, fb = cb.lr || 15, gb = cb.esquerda ? -1 : 1;
var hb = Sa + Math.cos(db) * eb, ib = Ta + Math.sin(db) * eb, jb = hb + gb * fb, kb = gb > 0 ? hb + fb * 0.45 : jb + fb * 0.45, lb = [];
lb.push([kb, ib - 2.0, kb + 2.0, ib + 2.0]);
if (_a === "seta" || _a === "ambos") lb.push([kb - 0.7 - Ya, ib + 1.9 - 0.76 * Wa, kb - 0.7, ib + 1.9 + 0.18 * Wa]);
if (_a === "outro" || _a === "ambos") lb.push([kb - 0.7 - Ya, ib - 0.55 - 0.76 * Wa, kb - 0.7, ib - 0.55 + 0.18 * Wa]);
if (Za) lb.push([kb + 2.8, ib + 1.9 - 0.76 * Wa, kb + 2.8 + Za, ib + 1.9 + 0.18 * Wa]);
if (lb.every(function (xb) { return Xa.livre(xb, 0.25); }) && !Xa.cortaTexto(Sa, Ta, hb, ib) && !Xa.cortaTexto(hb, ib, jb, ib)) ab = cb;
}
if (ab) { Ua = ab.ang; Va = Object.keys(Va).reduce(function (xb, yb) { xb[yb] = Va[yb]; return xb; }, {}); Va.ls = ab.ls; Va.lr = ab.lr; Va.esquerda = ab.esquerda; }
}
var mb = Ua * Math.PI / 180, nb = Va.ls || 8, ob = Sa + Math.cos(mb) * nb, pb = Ta + Math.sin(mb) * nb;
this.linha(Sa, Ta, ob, pb, "MET-FINA");
this.seta(Sa, Ta, Math.cos(mb), Math.sin(mb), 1.8);
var qb = Va.esquerda ? -1 : 1, rb = Va.lr || 15, sb = ob + qb * rb;
this.linha(ob, pb, sb, pb, "MET-FINA");
var tb = 2.0, ub = qb > 0 ? ob + rb * 0.45 : sb + rb * 0.45, vb = Va.lados || "seta";
if (Va.chanfro) {
if (vb === "seta" || vb === "ambos") { this.linha(ub, pb, ub, pb + tb, "MET-FINA"); this.linha(ub, pb, ub + tb, pb + tb, "MET-FINA"); }
if (vb === "outro" || vb === "ambos") { this.linha(ub, pb, ub, pb - tb, "MET-FINA"); this.linha(ub, pb, ub + tb, pb - tb, "MET-FINA"); }
} else {
if (vb === "seta" || vb === "ambos") this.poli([[ub, pb], [ub, pb + tb], [ub + tb, pb]], "MET-FINA", true);
if (vb === "outro" || vb === "ambos") this.poli([[ub, pb], [ub, pb - tb], [ub + tb, pb]], "MET-FINA", true);
}
var wb = Va.chanfro ? "" : k(Va.perna);
if (vb === "seta" || vb === "ambos") this.texto(ub - 0.7, pb + tb * 0.95, wb, Wa, { al: "D" });
if (vb === "outro" || vb === "ambos") this.texto(ub - 0.7, pb - 0.55, wb, Wa, { al: "D" });
if (Va.comp) {
if (vb === "seta" || vb === "ambos") this.texto(ub + tb + 0.8, pb + tb * 0.95, Va.comp, Wa);
if (vb === "outro") this.texto(ub + tb + 0.8, pb - 0.55, Va.comp, Wa);
}
if (Va.contorno) this.circ(ob, pb, 1.0, "MET-FINA");
if (Va.campo) { this.linha(ob, pb, ob, pb - 3.4, "MET-FINA"); this.cheio([[ob, pb - 3.4], [ob + 2.2, pb - 2.8], [ob, pb - 2.2]]); }
if (Va.cauda) {
this.linha(sb, pb, sb + qb * 1.5, pb - 1.5, "MET-FINA"); this.linha(sb, pb, sb + qb * 1.5, pb + 1.5, "MET-FINA");
this.texto(sb + qb * 2.3, pb, Va.cauda, Wa, { al: qb > 0 ? "E" : "D", meio: true });
}
};
O.quebra = function (Sa, Ta, Ua, Va) {
var Wa = v(Ua - Sa, Va - Ta); if (Wa < 1e-6) return;
var Xa = (Ua - Sa) / Wa, Ya = (Va - Ta) / Wa, Za = -Ya, _a = Xa, $a = (Sa + Ua) / 2, ab = (Ta + Va) / 2;
this.poli([[Sa - Xa * 1.5, Ta - Ya * 1.5], [$a - Xa * 1.2, ab - Ya * 1.2], [$a - Xa * 0.4 + Za * 1.6, ab - Ya * 0.4 + _a * 1.6],
[$a + Xa * 0.4 - Za * 1.6, ab + Ya * 0.4 - _a * 1.6], [$a + Xa * 1.2, ab + Ya * 1.2], [Ua + Xa * 1.5, Va + Ya * 1.5]], "MET-FINA", false);
};
function S(Sa, Ta) {
var Ua = 0, Va = 1, Wa = Sa[2] - Sa[0], Xa = Sa[3] - Sa[1], Ya = [-Wa, Wa, -Xa, Xa], Za = [Sa[0] - Ta[0], Ta[2] - Sa[0], Sa[1] - Ta[1], Ta[3] - Sa[1]];
for (var _a = 0; _a < 4; _a++) {
if (Math.abs(Ya[_a]) < 1e-12) { if (Za[_a] < 0) return null; continue; }
var $a = Za[_a] / Ya[_a]; if (Ya[_a] < 0) { if ($a > Va) return null; if ($a > Ua) Ua = $a; } else { if ($a < Ua) return null; if ($a < Va) Va = $a; }
}
return Va - Ua > 1e-9 ? [Ua, Va] : null;
}
O.livre = function (Sa, Ta) {
Ta = Ta == null ? 0.4 : Ta;
var Ua = [Sa[0] - Ta, Sa[1] - Ta, Sa[2] + Ta, Sa[3] + Ta];
for (var Va = 0; Va < this.tb.length; Va++) { var Wa = this.tb[Va]; if (Wa[0] < Ua[2] && Wa[2] > Ua[0] && Wa[1] < Ua[3] && Wa[3] > Ua[1]) return false; }
for (var Xa = 0; Xa < this.sg.length; Xa++) if (S(this.sg[Xa], Ua)) return false;
return true;
};
O.cortaTexto = function (Sa, Ta, Ua, Va) {
for (var Wa = 0; Wa < this.tb.length; Wa++) { var Xa = this.tb[Wa]; if (S([Sa, Ta, Ua, Va], [Xa[0] - 0.2, Xa[1] - 0.2, Xa[2] + 0.2, Xa[3] + 0.2])) return true; }
return false;
};
O.lugarBalao = function (Sa, Ta) {
Ta = Ta || 4.2;
for (var Ua = 0; Ua < Sa.length; Ua++) {
var Va = Sa[Ua];
if (!this.livre([Va.cx - Ta, Va.cy - Ta, Va.cx + Ta, Va.cy + Ta], 0.4)) continue;
if (Va.px == null) return Va;
var Wa = Va.px - Va.cx, Xa = Va.py - Va.cy, Ya = v(Wa, Xa);
if (Ya <= Ta + 0.5 || !this.cortaTexto(Va.cx + Wa / Ya * Ta, Va.cy + Xa / Ya * Ta, Va.px, Va.py)) return Va;
}
return Sa[0];
};
O.rotuloLinha = function (Sa, Ta, Ua) {
for (var Va = 0; Va < Ta.length; Va++) {
for (var Wa = 0; Wa < Sa.length; Wa++) {
var Xa = Sa[Wa], Ya = Xa[0] + 1.2 + Ua * 0.76, Za = Math.min(Xa[1], Xa[2]), _a = Math.max(Xa[1], Xa[2]), $a = (Za + _a) / 2;
for (var ab = 0; ab <= (_a - Za) / 2; ab += 0.5) {
var bb = ab ? [$a - ab, $a + ab] : [$a];
for (var cb = 0; cb < bb.length; cb++) if (this.livreQ(R(Ya, bb[cb], Ta[Va], Ua, { al: "C", rot: -90 }), 0.3)) { this.texto(Ya, bb[cb], Ta[Va], Ua, { al: "C", rot: -90 }); return true; }
}
}
}
return false;
};
O.procura = function (Sa, Ta, Ua, Va, Wa) {
Wa = Wa || {};
var Xa = Wa.passo || 1.0, Ya = Wa.folga == null ? 0.4 : Wa.folga, Za = null, _a = 1e18;
for (var $a = Va[1] + Ua / 2; $a <= Va[3] - Ua / 2 + 1e-9; $a += Xa)
for (var ab = Va[0] + Ta / 2; ab <= Va[2] - Ta / 2 + 1e-9; ab += Xa) {
var bb = (ab - Sa[0]) * (ab - Sa[0]) + ($a - Sa[1]) * ($a - Sa[1]);
if (bb < _a && this.livre([ab - Ta / 2, $a - Ua / 2, ab + Ta / 2, $a + Ua / 2], Ya)) { _a = bb; Za = [ab, $a]; }
}
return Za;
};
O.textoLivre = function (Sa, Ta, Ua, Va, Wa) {
Wa = Wa || {};
var Xa = L(Ta, Ua), Ya = this.procura([Sa[0], Sa[1] + 0.08 * Ua], Xa, 0.94 * Ua, Va, Wa) || [Sa[0], Sa[1] + 0.08 * Ua];
this.texto(Ya[0], Ya[1] - 0.08 * Ua, Ta, Ua, { al: "C", meio: true, cor: Wa.cor, attr: Wa.attr });
return [Ya[0] - Xa / 2, Ya[1] - 0.47 * Ua, Ya[0] + Xa / 2, Ya[1] + 0.47 * Ua];
};
O.hachura = function (Sa, Ta, Ua, Va, Wa, Xa, Ya) {
Wa = Wa || 1.5;
for (var Za = -Va + Wa / 2; Za < Ua; Za += Wa) {
var _a = Sa + Za, $a = Ta + Va, ab = Math.max(0, Sa - _a), bb = Math.min(Va, Sa + Ua - _a);
if (bb <= ab + 0.05) continue;
var cb = [_a + ab, $a - ab, _a + bb, $a - bb], db = [[0, 1]];
(Ya || []).forEach(function (gb) {
var hb = S(cb, gb); if (!hb) return;
var ib = []; db.forEach(function (jb) { if (hb[1] <= jb[0] || hb[0] >= jb[1]) ib.push(jb); else { if (hb[0] > jb[0]) ib.push([jb[0], hb[0]]); if (hb[1] < jb[1]) ib.push([hb[1], jb[1]]); } });
db = ib;
});
for (var eb = 0; eb < db.length; eb++) {
var fb = db[eb]; if ((fb[1] - fb[0]) * (bb - ab) < 0.05) continue;
this.linha(cb[0] + (cb[2] - cb[0]) * fb[0], cb[1] + (cb[3] - cb[1]) * fb[0], cb[0] + (cb[2] - cb[0]) * fb[1], cb[1] + (cb[3] - cb[1]) * fb[1], Xa || "MET-HACHURA");
}
}
};
O.secaoI = function (Sa, Ta, Ua, Va, Wa, Xa, Ya) {
Ya = Ya || {};
var Za = Ya.min || 0.25; Wa = Math.max(Wa, Za); Xa = Math.max(Xa, Za);
var _a = Va / 2, $a = Ua / 2, ab = Wa / 2, bb = $a - Xa;
var cb = [[-_a, -$a], [_a, -$a], [_a, -bb], [ab, -bb], [ab, bb], [_a, bb], [_a, $a], [-_a, $a], [-_a, bb], [-ab, bb], [-ab, -bb], [-_a, -bb]];
if (Ya.rot) cb = cb.map(function (db) { return [-db[1], db[0]]; });
this.cheio(cb.map(function (db) { return [Sa + db[0], Ta + db[1]]; }), Ya.cor, Ya.attr);
};
O.retRot = function (Sa, Ta, Ua, Va, Wa, Xa, Ya, Za) {
var _a = -Va, $a = Ua, ab = [[Sa + _a * Xa, Ta + $a * Xa], [Sa + Ua * Wa + _a * Xa, Ta + Va * Wa + $a * Xa], [Sa + Ua * Wa - _a * Xa, Ta + Va * Wa - $a * Xa], [Sa - _a * Xa, Ta - $a * Xa]];
if (Za) this.cheio(ab); else this.poli(ab, Ya || "MET-SECUNDARIO", true);
};
O.parafuso = function (Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = v(Ua - Sa, Va - Ta); if (Ya < 1e-6 || !Wa) return;
var Za = (Ua - Sa) / Ya, _a = (Va - Ta) / Ya, $a = Wa.d / 2 * Xa, ab = Wa.k * Xa, bb = Wa.s / 2 * Xa, cb = Wa.arr.h * Xa, db = Wa.arr.d2 / 2 * Xa, eb = Wa.m * Xa, fb = 3 * Wa.passo * Xa;
this.retRot(Sa - Za * ab, Ta - _a * ab, Za, _a, ab, bb, "MET-SECUNDARIO");
this.retRot(Ua, Va, Za, _a, cb, db, "MET-SECUNDARIO");
this.retRot(Ua + Za * cb, Va + _a * cb, Za, _a, eb, bb, "MET-SECUNDARIO");
var gb = Ya + cb + eb + fb, hb = -_a, ib = Za;
this.linha(Sa + hb * $a, Ta + ib * $a, Sa + Za * gb + hb * $a, Ta + _a * gb + ib * $a, "MET-SECUNDARIO");
this.linha(Sa - hb * $a, Ta - ib * $a, Sa + Za * gb - hb * $a, Ta + _a * gb - ib * $a, "MET-SECUNDARIO");
this.linha(Sa + Za * gb + hb * $a, Ta + _a * gb + ib * $a, Sa + Za * gb - hb * $a, Ta + _a * gb - ib * $a, "MET-SECUNDARIO");
};
O.furo = function (Sa, Ta, Ua) {
this.circ(Sa, Ta, Ua, "MET-SECUNDARIO");
this.linha(Sa - Ua - 0.9, Ta, Sa + Ua + 0.9, Ta, "MET-COTA");
this.linha(Sa, Ta - Ua - 0.9, Sa, Ta + Ua + 0.9, "MET-COTA");
};
O.tabela = function (Sa, Ta, Ua, Va, Wa) {
Wa = Wa || {};
var Xa = this, Ya = this.E.T, Za = Wa.fs || Ya.tabela, _a = Wa.fsc || Ya.tabelaCab, $a = Wa.hl || Math.max(4.4, Za * 1.85);
var ab = 0; Ua.forEach(function (jb) { ab += jb.w; });
var bb = 1; Ua.forEach(function (jb) { if (Array.isArray(jb.t)) bb = Math.max(bb, jb.t.length); });
var cb = j(Wa.grupos), db = cb.length ? _a * 1.5 + 2.2 : 0, eb = bb * _a * 1.3 + 2.4;
var fb = Ua.map(function () { return false; });
cb.forEach(function (jb) { for (var kb = jb.de; kb <= jb.ate; kb++) fb[kb] = true; });
function gb(jb, kb, lb) { var mb = L(jb, kb); return mb > lb - 1.0 ? Math.max(Ya.minimo || 1.5, kb * (lb - 1.0) / mb) : kb; }
var hb = Sa;
Ua.forEach(function (jb, kb) {
var lb = fb[kb] ? Ta + db : Ta, mb = fb[kb] ? eb : db + eb;
Xa.ret(hb, lb, jb.w, mb, "MET-TABELA");
var nb = Array.isArray(jb.t) ? jb.t : [jb.t], ob = _a * 1.3, pb = lb + mb / 2 - (nb.length - 1) * ob / 2;
nb.forEach(function (qb, rb) { Xa.texto(hb + jb.w / 2, pb + rb * ob, qb, gb(qb, _a, jb.w), { al: "C", meio: true }); });
hb += jb.w;
});
cb.forEach(function (jb) {
var kb = Sa, lb = 0, mb;
for (mb = 0; mb < jb.de; mb++) kb += Ua[mb].w;
for (mb = jb.de; mb <= jb.ate; mb++) lb += Ua[mb].w;
Xa.ret(kb, Ta, lb, db, "MET-TABELA");
Xa.texto(kb + lb / 2, Ta + db / 2, jb.t, gb(jb.t, _a, lb), { al: "C", meio: true });
});
var ib = Ta + db + eb;
j(Va).forEach(function (jb) {
if (jb && jb.titulo != null) {
Xa.ret(Sa, ib, ab, $a, "MET-TABELA");
Xa.texto(Sa + 1.5, ib + $a / 2, jb.titulo, Za, { meio: true, attr: jb.attr || "", cor: jb.cor });
ib += $a; return;
}
var kb = (jb && jb.total) || jb, lb = Sa;
Ua.forEach(function (mb, nb) {
var ob = kb[nb], pb = (ob && typeof ob === "object") ? k(ob.t) : k(ob), qb = ob && typeof ob === "object" ? ob.cor : null, rb = ob && typeof ob === "object" ? ob.attr : "";
Xa.ret(lb, ib, mb.w, $a, "MET-TABELA");
if (pb) {
var sb = gb(pb, Za, mb.w), tb = mb.al || "C", ub = tb === "E" ? lb + 0.9 : (tb === "D" ? lb + mb.w - 0.9 : lb + mb.w / 2);
Xa.texto(ub, ib + $a / 2, pb, sb, { al: tb, meio: true, cor: qb, attr: rb });
}
lb += mb.w;
});
ib += $a;
});
return { w: ab, h: ib - Ta };
};
O.svg = function () { return this.s.join(""); };
function T(Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = Sa.E.T, Za = Ta, _a = Ua;
if (Xa != null) {
var $a = 4.4; Sa.circ(Ta + $a, Ua + $a, $a, "MET-TITULO");
Sa.texto(Ta + $a, Ua + $a, String(Xa), Ya.detalhe, { al: "C", meio: true, attr: ' data-detalhe="' + Xa + '"' });
Za = Ta + 2 * $a + 2.4; _a = Ua + $a - (Ya.titulo * 0.76 + (Wa ? Ya.escala * 1.3 + 1.0 : 0)) / 2;
}
Sa.texto(Za, _a + Ya.titulo * 0.76, Va, Ya.titulo, { peso: 0.16, attr: ' data-titulo="1"' });
if (Wa) Sa.texto(Za, _a + Ya.titulo * 0.76 + Ya.escala * 1.3 + 0.9, Wa, Ya.escala);
return Math.max(Xa != null ? 8.8 : 0, (_a - Ua) + Ya.titulo * 0.76 + (Wa ? Ya.escala * 1.3 + 1.6 : 0.8)) + 1.0;
}
function U(Sa, Ta) {
var Ua = Sa.modelo || {}, Va = [];
var Wa = Sa[Ta + "s"] || Sa[Ta];
if (Wa && typeof Wa === "object") Va.push({ nome: Wa.perfil || Wa.nome, massa: Wa.massa });
var Xa = (Sa.grupos || {})[Ta]; if (Xa) Va.push({ nome: Xa.perfil, massa: Xa.massa });
var Ya = (Ua.secoes || {})[Ta]; if (Ya && Ya.mm) Va.push({ nome: Ya.nome, massa: Ya.massa });
var Za = ((Ua.par || {}).perfis || {})[Ta]; if (Za && Za !== "auto") Va.push({ nome: Za, massa: null });
for (var _a = 0; _a < Va.length; _a++) {
var $a = Va[_a];
if ($a.nome && !/escora|^auto$/i.test(String($a.nome))) {
var ab = i($a.massa, null);
if (ab == null && h()) { try { var bb = h().obter($a.nome); if (bb) ab = i(bb.massa, null); } catch (cb) { ab = null; } }
return { nome: String($a.nome), massa: ab };
}
}
return null;
}
function V(Sa, Ta) {
var Ua = Sa.modelo, Va = Ua.layout, Wa = Ua.modelo, Xa = Ua.par || Sa.parametros || {}, Ya = { r: Sa, G: Ua, L: Va, par: Xa };
Ya.vao = i(Va.vao, 0); Ya.Lt = i(Va.Lt, 0); Ya.H = i(Va.H, 0); Ya.i = i(Va.i, 0); Ya.aguas = i(Va.aguas, 2) === 1 ? 1 : 2;
Ya.th = i(Va.th, Math.atan(Ya.i)); Ya.co = Math.cos(Ya.th);
Ya.zs = j(Va.zs).map(Number); Ya.nV = Math.max(0, Ya.zs.length - 1); Ya.esp = i(Va.esp, Ya.nV ? Ya.Lt / Ya.nV : Ya.Lt);
Ya.nos = {}; j(Wa.nos).forEach(function (pb) { Ya.nos[pb.id] = pb; });
Ya.apoios = {}; j(Wa.apoios).forEach(function (pb) { Ya.apoios[pb.no] = pb; });
Ya.yT = function (pb) { return Ya.aguas === 2 ? Ya.H + Ya.i * Math.min(pb, Ya.vao - pb) : Ya.H + Ya.i * pb; };
Ya.meio = Ya.aguas === 2 ? Ya.vao / 2 : Ya.vao;
var Za = j(Ua.membros);
function _a(pb) { return (pb && pb.secao && pb.secao.mm) || {}; }
function $a(pb) { var qb = 0, rb = 1e9; Ya.zs.forEach(function (sb, tb) { var ub = Math.abs(sb - pb); if (ub < rb) { rb = ub; qb = tb; } }); return qb; }
var ab = Za.filter(function (pb) { return pb.papel === "pilar"; }), bb = [];
ab.forEach(function (pb) { var qb = Ya.nos[pb.nos[0]]; if (qb && !bb.some(function (rb) { return Math.abs(rb - qb.x) < 1e-6; })) bb.push(qb.x); });
bb.sort(function (pb, qb) { return pb - qb; });
Ya.filas = bb.map(function (pb, qb) { return { x: pb, letra: String.fromCharCode(65 + qb) }; });
function cb(pb) { for (var qb = 0; qb < Ya.filas.length; qb++) if (Math.abs(Ya.filas[qb].x - pb) < 1e-6) return Ya.filas[qb].letra; return "?"; }
Ya.pilares = ab.map(function (pb) {
var qb = Ya.nos[pb.nos[0]] || { x: 0, z: 0 };
return { id: pb.id, m: pb, x: qb.x, z: qb.z, k: pb.k != null ? pb.k : $a(qb.z), fila: cb(qb.x), base: pb.nos[0], sec: _a(pb), perfil: pb.secao ? pb.secao.nome : "", L: i(pb.L, 0), aco: pb.aco };
}).sort(function (pb, qb) { return (pb.x - qb.x) || (pb.z - qb.z); });
Ya.pilares.forEach(function (pb, qb) { pb.marca = "P" + (qb + 1); pb.eixo = pb.fila + "-" + (pb.k + 1); });
Ya.taps = Za.filter(function (pb) { return pb.papel === "tapamento"; }).map(function (pb) {
var qb = Ya.nos[pb.nos[0]] || { x: i(pb.x, 0), z: 0 };
return { id: pb.id, m: pb, x: qb.x, z: qb.z, k: pb.k != null ? pb.k : $a(qb.z), base: pb.nos[0], sec: _a(pb), perfil: pb.secao ? pb.secao.nome : "", L: i(pb.L, 0), aco: pb.aco };
}).sort(function (pb, qb) { return (pb.z - qb.z) || (pb.x - qb.x); });
Ya.taps.forEach(function (pb, qb) { pb.marca = "CT" + (qb + 1); pb.eixo = (pb.k + 1) + " (A+" + t(pb.x) + ")"; });
var db = {}, eb = [];
function fb(pb) { var qb = Ya.apoios[pb] || {}; return (qb.rz || qb.rx) ? "engastada" : "rotulada"; }
Ya.pilares.concat(Ya.taps).forEach(function (pb) {
pb.tipoBase = fb(pb.base);
var qb = pb.perfil + "|" + pb.tipoBase;
if (!db[qb]) { db[qb] = { marca: "PB" + (eb.length + 1), perfil: pb.perfil, sec: pb.sec, tipo: pb.tipoBase, pecas: [], bases: [], ids: [] }; eb.push(qb); }
db[qb].pecas.push(pb.marca); db[qb].bases.push(pb.base); db[qb].ids.push(pb.id); pb.marcaBase = db[qb].marca;
});
Ya.tiposBase = eb.map(function (pb) { return db[pb]; });
Ya.vigas = Za.filter(function (pb) { return pb.papel === "viga"; }).map(function (pb) {
return { id: pb.id, m: pb, k: pb.k, lado: /R$/.test(pb.id) ? 1 : 0, sec: _a(pb), perfil: pb.secao ? pb.secao.nome : "", L: i(pb.L, 0), aco: pb.aco,
mf: j(pb.maosFrancesas).map(Number), oitao: pb.k === 0 || pb.k === Ya.nV };
});
var gb = Ya.vigas.some(function (pb) { return pb.oitao; }), hb = Ya.vigas.some(function (pb) { return !pb.oitao; });
Ya.vigas.forEach(function (pb) { pb.marca = gb && hb && pb.oitao ? "V2" : "V1"; });
Ya.mf = [];
Ya.vigas.forEach(function (pb) { pb.mf.forEach(function (qb) { var rb = pb.lado ? Ya.vao - qb * Ya.co : qb * Ya.co; Ya.mf.push({ tipo: "viga", membro: pb.id, k: pb.k, lado: pb.lado, s: qb, X: rb, Z: Ya.zs[pb.k], Y: Ya.yT(rb) }); }); });
Ya.pilares.forEach(function (pb) { j(pb.m.maosFrancesas).forEach(function (qb) { Ya.mf.push({ tipo: "pilar", membro: pb.id, k: pb.k, lado: pb.fila === "A" ? 0 : 1, s: +qb, X: pb.x, Z: pb.z, Y: +qb }); }); });
Ya.cv = j(Wa.barras).filter(function (pb) { return pb.papel === "contravento"; }).map(function (pb) {
var qb = Ya.nos[pb.i], rb = Ya.nos[pb.j]; if (!qb || !rb) return null;
var sb = Math.abs(qb.x - rb.x) < 1e-6 && Math.abs(qb.y - rb.y) > 1e-6;
return { id: pb.id, a: qb, c: rb, L: v(v(rb.x - qb.x, rb.y - qb.y), rb.z - qb.z), tipo: sb ? "parede" : "cobertura", k: $a(Math.min(qb.z, rb.z)) };
}).filter(function (pb) { return !!pb; });
var ib = {}, jb = { parede: 0, cobertura: 0 };
Ya.cv.forEach(function (pb) { var qb = pb.tipo + "|" + Math.round(pb.L * 1000); if (!ib[qb]) { jb[pb.tipo]++; ib[qb] = (pb.tipo === "parede" ? "CV" : "CH") + jb[pb.tipo]; } pb.marca = ib[qb]; });
Ya.tercas = j(Ua.linhasTerca).map(function (pb) { return { x: i(pb.x, 0), beiral: !!pb.beiral, cumeeira: Ya.aguas === 2 && Math.abs(i(pb.x, 0) - Ya.vao / 2) < 1e-6 }; })
.sort(function (pb, qb) { return pb.x - qb.x; });
Ya.tercas.forEach(function (pb) { pb.marca = pb.beiral ? "TB1" : "TC1"; });
Ya.travE = j(Va.travE).map(Number); Ya.travD = j(Va.travD).map(Number); Ya.travF = j(Va.travF).map(Number); Ya.travB = j(Va.travB).map(Number);
Ya.tapF = j(Va.tapF).map(Number); Ya.tapB = j(Va.tapB).map(Number); Ya.vaosCV = j(Va.vaosCV).map(Number);
Ya.fech = Xa.fechamentos || {};
var kb = Ua.secoes || {};
Ya.secP = (kb.pilar && kb.pilar.mm) || (Ya.pilares[0] && Ya.pilares[0].sec) || {};
Ya.secV = (kb.viga && kb.viga.mm) || (Ya.vigas[0] && Ya.vigas[0].sec) || {};
Ya.secT = (kb.tapamento && kb.tapamento.mm) || (Ya.taps[0] && Ya.taps[0].sec) || {};
Ya.cvSec = kb.contravento || null;
Ya.cvNome = (kb.contravento && kb.contravento.nome) || ((Ua.grupos || {}).contravento || {}).perfil || "";
function lb(pb) { return pb && pb.perfil ? { nome: String(pb.perfil), massa: i(pb.massa, null), linhas: pb.linhas != null ? Math.max(0, Math.round(i(pb.linhas, 0))) : null, entre: i(pb.entreLinhas, null), razao: i(pb.razao, null), secao: pb.secao || null, peso: i(pb.pesoTotal, null), lt: q(pb.linhaTirante) } : null; }
var mb = Sa.travessas && typeof Sa.travessas === "object" ? Sa.travessas : null;
Ya.tercaInfo = lb(Sa.tercas); Ya.perfilTerca = Ya.tercaInfo || U(Sa, "terca");
Ya.trvLat = lb(mb && mb.lateral) || (mb ? null : U(Sa, "travessa")); Ya.trvOit = lb(mb && mb.oitao) || (mb ? null : Ya.trvLat); Ya.perfilTravessa = Ya.trvLat;
Ya.perfilMF = U(Sa, "maoFrancesa");
function nb(pb) { var qb = []; for (var rb = 1; rb <= pb; rb++) qb.push(rb / (pb + 1)); return qb; }
if (Ya.tercaInfo && Ya.tercaInfo.linhas != null) Ya.correntes = { calc: true, linhas: Ya.tercaInfo.linhas, posicoes: nb(Ya.tercaInfo.linhas), entre: Ya.tercaInfo.entre };
else { var ob = Sa.correntes || Va.correntes; Ya.correntes = ob && typeof ob === "object" ? ob : null; }
Ya.tirLat = Ya.trvLat && Ya.trvLat.linhas ? nb(Ya.trvLat.linhas) : []; Ya.tirOit = Ya.trvOit && Ya.trvOit.linhas ? nb(Ya.trvOit.linhas) : [];
Ya.ltCR = Ya.tercaInfo ? Ya.tercaInfo.lt : null; Ya.ltTR1 = Ya.trvLat && Ya.trvLat.lt ? Ya.trvLat.lt : null; Ya.ltTR2 = Ya.trvOit && Ya.trvOit.lt ? Ya.trvOit.lt : null;
return Ya;
}
function W(Sa, Ta, Ua) {
var Va = e();
if (!Va) { Ua.push("Regras de ligação (js/metalnorma.js) não carregadas: os detalhes saem sem as dimensões das ligações."); return null; }
var Wa = (Ta && Ta.ligacoes && typeof Ta.ligacoes === "object") ? Ta.ligacoes : {}, Xa = { fonte: "", calculadas: 0, partida: 0 };
function Ya(Hb) { return { calc: true, ok: Hb.ok !== false, razao: i(Hb.razao, null), governante: k(Hb.governante), resumo: k(Hb.resumo), notas: j(Hb.notas).map(k), sugestao: k(Hb.sugestao) }; }
function Za(Hb, Ib) { Object.keys(Ib).forEach(function (Jb) { Hb[Jb] = Ib[Jb]; }); return Hb; }
function _a(Hb, Ib) { return Va.parafuso(Hb) || Va.parafuso(Ib); }
function $a(Hb) {
var Ib = Va.parafuso('3/4"'), Jb = Ib.d, Kb = Va.partida(Jb, "laminada"), Lb = Math.max(Kb.borda, l(Va.bordaMin(Jb, "laminada").e));
var Mb = Math.ceil((i(Hb.bf, 100) + 150) / 10 - 1e-9) * 10, Nb = Math.ceil((i(Hb.d, 100) + 150) / 10 - 1e-9) * 10, Ob = 25;
var Pb = Va.comprimento({ id: Ib.id, aperto: Ob, arruelas: 1, ancoragem: 425 });
return { calc: false, B: Mb, N: Nb, t: Ob, e: Lb, pf: Ib, db: Jb, furo: Va.furo(Jb, "alargado").d, n: 4, classe: "ASTM F1554 Gr.36", ancoragem: 400, graute: 25, gancho: false,
Lc: Pb ? Pb.L : null, perna: Math.max(Va.soldaMin(Math.min(Ob, Math.min(i(Hb.tf, Ob), i(Hb.tw, Ob)))).perna, 5) };
}
function ab(Hb) {
var Ib = Hb.dimensoes || {}, Jb = Ib.chumbadores || {}, Kb = Hb.desenho || {}, Lb = _a(Jb.id || Kb.parafuso, '3/4"');
var Mb = i(Ib.t, 25), Nb = i(Jb.ancoragem, i(Kb.ancoragem, 0.4) * 1000), Ob = i(Kb.graute, 0.025) * 1000;
var Pb = Va.comprimento({ id: Lb.id, aperto: Mb, arruelas: 1, ancoragem: Nb + Ob });
return Za(Ya(Hb), { B: i(Ib.B, i(Kb.B, 0) * 1000), N: i(Ib.L, i(Kb.N, 0) * 1000), t: Mb, e: i(Jb.borda, i(Kb.borda, 40)), pf: Lb, db: Lb.d,
furo: Va.furo(Lb.d, Kb.furo || "alargado").d, n: i(Jb.n, i(Kb.nChumb, 4)), porLado: Math.max(2, Math.round(i(Jb.porLado, i(Kb.porLado, 2)))), classe: Jb.material || "ASTM F1554 Gr.36", ancoragem: Nb, lb: i(Jb.lb, null),
gancho: /gancho/i.test(k(Hb.resumo)), graute: Ob, Lc: Pb ? Pb.L : null, perna: i(Ib.solda, 5), cjp: /penetra/i.test(String(Ib.soldaMesas || "")) });
}
Xa.bases = {};
Sa.tiposBase.forEach(function (Hb) {
var Ib = null;
Object.keys(Wa).forEach(function (Jb) { var Kb = Wa[Jb]; if (!Ib && Kb && Kb.dimensoes && j(Kb.membros).some(function (Lb) { return Hb.ids.indexOf(Lb) >= 0; })) Ib = Kb; });
Xa.bases[Hb.marca] = Ib ? ab(Ib) : $a(Hb.sec);
});
var bb = Sa.secV, cb = Sa.secP, db = i(bb.d, 300), eb = i(bb.tf, 10);
function fb(Hb, Ib, Jb, Kb) {
var Lb = eb + Math.max(35, Hb.arr.d2 / 2 + 8), Mb = db - 2 * Lb, Nb = [];
if (Ib <= 1 || Mb <= 0) Nb.push(0); else for (var Ob = 0; Ob < Ib; Ob++) Nb.push(Mb / 2 - Ob * Mb / (Ib - 1));
if (Jb >= 2 * Kb - 1e-6) { Nb.unshift(db / 2 + Jb - Kb); Nb.push(-(db / 2 + Jb - Kb)); }
return Nb;
}
function gb(Hb) {
var Ib = Va.parafuso("M20"), Jb = Va.partida(Ib.d, "laminada"), Kb = 16;
var Lb = l(Math.max(3 * Ib.d, 0.6 * i(bb.bf, 100), i(bb.tw, 6) + 2 * i(bb.r, 0) + Ib.arr.d2));
var Mb = Math.max(i(bb.bf, 100), l(Lb + 2 * Jb.borda)), Nb = eb + Math.max(35, Ib.arr.d2 / 2 + 8), Ob = db - 2 * Nb;
var Pb = Ob > 0 ? Math.max(2, Math.min(8, Math.floor(Ob / Jb.passo + 1e-9) + 1)) : 1, Qb = fb(Ib, Pb, 0, Jb.borda);
var Rb = Va.comprimento({ id: Ib.id, aperto: Hb ? 2 * Kb : Kb + i(cb.tf, 10), arruelas: 1 });
return { calc: false, t: Kb, W: Mb, H: db / Sa.co, gage: Lb, linhas: Qb, pf: Ib, classe: "ISO 898-1 classe 8.8", furo: Va.furo(Ib.d, "padrao").d, n: Qb.length * 2,
perna: Math.max(Va.soldaMin(Math.min(Kb, Math.min(eb, i(bb.tw, Kb)))).perna, 5), L: Rb ? Rb.L : null, borda: Jb.borda, ext: 0, enrij: null };
}
function hb(Hb, Ib) {
var Jb = Hb.dimensoes || {}, Kb = Hb.desenho || {}, Lb = _a(Jb.parafuso || Kb.parafuso, "M20");
var Mb = i(Jb.ext, i(Kb.ext, 0) * 1000), Nb = i(Jb.borda, i(Kb.borda, 30)), Ob = fb(Lb, Math.round(i(Kb.linhas, 2)), Mb, Nb);
var Pb = i(Jb.t, i(Kb.t, 0.016) * 1000), Qb = Va.comprimento({ id: Lb.id, aperto: Ib ? 2 * Pb : Pb + i(cb.tf, 10), arruelas: 1 });
var Rb = parseFloat(String(Jb.soldaMesa || "").replace(",", ".").replace(/[^\d.]/g, "")), Sb = /penetra/i.test(String(Jb.soldaMesa || ""));
var Tb = Za(Ya(Hb), { t: Pb, W: i(Jb.largura, i(Kb.largura, 0) * 1000), H: i(Jb.altura, db + 2 * Mb), gage: i(Jb.gage, i(Kb.gage, 0) * 1000), linhas: Ob, pf: Lb,
classe: k(Jb.classe), furo: Va.furo(Lb.d, "padrao").d, n: i(Jb.n, Ob.length * 2), perna: isFinite(Rb) ? Rb : i(Jb.soldaAlma, 6), pernaAlma: i(Jb.soldaAlma, null), cjp: Sb, aco: k(Jb.aco) || "ASTM A36",
L: Qb ? Qb.L : null, borda: Nb, ext: Mb, enrij: Jb.enrijecedores && typeof Jb.enrijecedores === "object" ? Jb.enrijecedores : null, diagonal: Jb.diagonal || null });
if (Tb.n !== Ob.length * 2) Ua.push("Ligação " + (Ib ? "da cumeeira" : "do joelho") + ": " + Tb.n + " parafusos no cálculo, " + Ob.length * 2 + " no desenho do arranjo - conferir.");
return Tb;
}
Xa.joelho = Wa.joelho && Wa.joelho.dimensoes ? hb(Wa.joelho, false) : gb(false);
Xa.cumeeira = Wa.cumeeira && Wa.cumeeira.dimensoes ? hb(Wa.cumeeira, true) : gb(true);
function ib(Hb) {
var Ib = null;
if (h() && h().paraPerfil) { try { var Jb = h().paraPerfil(Hb); if (Jb && Jb.forma === "L") Ib = { a: Jb.a * 1000, b: Jb.b * 1000, t: Jb.t * 1000 }; } catch (Lb) { Ib = null; } }
if (!Ib) { var Kb = /^L(\d+(?:\.\d+)?)X(\d+(?:\.\d+)?)X(\d+(?:\.\d+)?)$/i.exec(k(Hb)); Ib = Kb ? { a: +Kb[1], b: +Kb[2], t: +Kb[3] } : { a: 76.2, b: 76.2, t: 6.35 }; }
return Ib;
}
if (Wa.clip && Wa.clip.dimensoes) {
var jb = Wa.clip.dimensoes, kb = jb.cat || "L76X76X6.4", lb = ib(kb), mb = _a(jb.parafuso, "M12"), nb = Math.max(1, Math.round(i(jb.n, 2)));
var ob = i(jb.comprimento, 90), pb = l(Va.bordaMin(mb.d, "serra").e), qb = nb > 1 ? Math.min(Va.partida(mb.d, "laminada").passo, (ob - 2 * pb) / (nb - 1)) : 0, rb = [];
for (var sb = 0; sb < nb; sb++) rb.push((sb - (nb - 1) / 2) * qb);
Xa.clip = Za(Ya(Wa.clip), { cat: kb, nome: B(kb), a: lb.a, b: lb.b, t: lb.t, La: ob, h: i(jb.h, l(lb.a * 0.55)), furos: rb, eS: pb, passo: qb, pf: mb,
classe: k(jb.classe), furo: Va.furo(mb.d, "padrao").d, perna: i(jb.solda, 5), duasTercas: false });
} else {
var tb = "L76X76X6.4", ub = ib(tb), vb = Va.parafuso("M12"), wb = Va.partida(vb.d, "laminada"), xb = l(Va.bordaMin(vb.d, "serra").e);
Xa.clip = { calc: false, cat: tb, nome: B(tb), a: ub.a, b: ub.b, t: ub.t, La: 2 * (xb + wb.passo + xb), h: l(Math.max(ub.a * 0.55, wb.borda + ub.t)),
furos: [-(xb + wb.passo), -xb, xb, xb + wb.passo], eS: xb, passo: wb.passo, pf: vb, classe: "ISO 898-1 classe 8.8", furo: Va.furo(vb.d, "padrao").d,
perna: Math.max(Va.soldaMin(Math.min(ub.t, eb)).perna, 5), duasTercas: true };
}
function yb(Hb) { var Ib = null, Jb = 1e9; Va.PARAFUSOS.forEach(function (Kb) { var Lb = Math.abs(Kb.d - Hb); if (Lb < Jb) { Jb = Lb; Ib = Kb; } }); return Ib; }
var zb = Math.atan2(Sa.H, Sa.esp || 1);
if (Wa.contravento && Wa.contravento.dimensoes) {
var Ab = Wa.contravento.dimensoes, Bb = Ab.chapa || {}, Cb = i(Ab.d, 12.5);
Xa.contravento = Za(Ya(Wa.contravento), { d: Cb, b: i(Bb.b, 60), t: i(Bb.t, 9.5), e: i(Bb.e, 25), furo: Va.furo(Cb, "padrao").d, perna: i(Ab.solda, 5), porca: yb(Cb),
biselada: /biselad/i.test(k(Wa.contravento.resumo)), alfa: zb });
} else {
var Db = (Sa.cvSec && Sa.cvSec.mm && i(Sa.cvSec.mm.d, 0)) || 12.5, Eb = Va.partida(Db, "laminada");
Xa.contravento = { calc: false, d: Db, b: 60, t: 9.5, e: Eb.borda + 5, furo: Va.furo(Db, "padrao").d, perna: Math.max(Va.soldaMin(Math.min(9.5, i(cb.tf, 9.5))).perna, 5),
porca: yb(Db), biselada: true, alfa: zb };
}
var Fb = Wa.maoFrancesaViga || Wa.maoFrancesaPilar;
if (Fb && Fb.dimensoes) {
var Gb = Fb.dimensoes;
Xa.mf = Za(Ya(Fb), { pf: Va.parafuso(Gb.parafuso || "M12"), classe: Gb.classe || "ISO 898-1 classe 8.8", n: i(Gb.n, 1), perfil: k(Gb.perfil), L: i(Gb.L, null),
chapa: Gb.chapa || null, perna: i(Gb.solda, null) });
if (Gb.perfil) Sa.perfilMF = { nome: k(Gb.perfil), massa: i(Gb.massa, null) };
} else Xa.mf = { calc: false, pf: Va.parafuso("M12"), classe: "ISO 898-1 classe 8.8" };
["joelho", "cumeeira", "clip", "contravento"].forEach(function (Hb) { if (Hb === "cumeeira" && Sa.aguas !== 2) return; if (Xa[Hb].calc) Xa.calculadas++; else Xa.partida++; });
Object.keys(Xa.bases).forEach(function (Hb) { if (Xa.bases[Hb].calc) Xa.calculadas++; else Xa.partida++; });
Xa.lista = j(Wa.lista);
if (Wa.aprovado === false) Ua.push("Ligações: " + i(Wa.falhas, 0) + " verificação(ões) não passa(m) no cálculo das ligações - NÃO EMITIR.");
j(Wa.avisos).forEach(function (Hb) { Ua.push("Ligações: " + Hb); });
return Xa;
}
function X(Sa, Ta) {
var Ua = (Sa.analise && Sa.analise.combinacoes) || {}, Va = j(Sa.combinacoes).filter(function (Ya) { return Ya.tipo === "ELU"; }).map(function (Ya) { return Ya.id; });
function Wa(Ya, Za) {
var _a = null;
Va.forEach(function ($a) {
var ab = Ua[$a]; if (!ab || ab.ok === false || !ab.barras || !ab.barras[Ya]) return;
var bb = j(ab.barras[Ya].estacoes); if (!bb.length) return;
var cb = Za ? bb[bb.length - 1] : bb[0];
if (!_a || Math.abs(cb.Mz) > Math.abs(_a.Mz)) _a = { Mz: i(cb.Mz, 0), V: i(cb.Vy, 0), N: i(cb.N, 0), comb: $a, barra: Ya };
});
return _a;
}
var Xa = { joelho: null, cumeeira: null, bases: {}, cv: null };
Ta.vigas.forEach(function (Ya) {
var Za = j(Ya.m.segs); if (!Za.length) return;
var _a = Wa(Za[0], false), $a = Ta.aguas === 2 ? Wa(Za[Za.length - 1], true) : null;
if (_a && (!Xa.joelho || Math.abs(_a.Mz) > Math.abs(Xa.joelho.Mz))) { Xa.joelho = _a; _a.membro = Ya.id; }
if ($a && (!Xa.cumeeira || Math.abs($a.Mz) > Math.abs(Xa.cumeeira.Mz))) { Xa.cumeeira = $a; $a.membro = Ya.id; }
});
Ta.tiposBase.forEach(function (Ya) {
var Za = { Vmax: null, Vmin: null, Hx: 0, Hz: 0, M: 0 };
Ya.bases.forEach(function (_a) {
var $a = Sa.reacoes && Sa.reacoes[_a]; if (!$a || !$a.envELU) return;
var ab = $a.envELU;
Za.Vmax = Za.Vmax == null ? ab.Fy[1] : Math.max(Za.Vmax, ab.Fy[1]); Za.Vmin = Za.Vmin == null ? ab.Fy[0] : Math.min(Za.Vmin, ab.Fy[0]);
Za.Hx = Math.max(Za.Hx, Math.abs(ab.Fx[0]), Math.abs(ab.Fx[1])); Za.Hz = Math.max(Za.Hz, Math.abs(ab.Fz[0]), Math.abs(ab.Fz[1]));
Za.M = Math.max(Za.M, Math.abs(i(ab.Mz && ab.Mz[0], 0)), Math.abs(i(ab.Mz && ab.Mz[1], 0)), Math.abs(i(ab.Mx && ab.Mx[0], 0)), Math.abs(i(ab.Mx && ab.Mx[1], 0)));
});
Xa.bases[Ya.marca] = Za;
});
if (Sa.contravento) Xa.cv = { N: i(Sa.contravento.N, 0), barra: Sa.contravento.barra, razao: Sa.contravento.verificacao ? i(Sa.contravento.verificacao.razao, null) : null };
return Xa;
}
function Y(Sa) {
var Ta = [], Ua = {};
j(Sa.casos).forEach(function (Wa) { Ua[Wa.id] = Wa.nome || Wa.id; });
Object.keys(Sa.reacoes || {}).forEach(function (Wa) { Object.keys((Sa.reacoes[Wa] || {}).porCaso || {}).forEach(function (Xa) { if (Ta.indexOf(Xa) < 0) Ta.push(Xa); }); });
var Va = j(Sa.casos).map(function (Wa) { return Wa.id; });
Ta.sort(function (Wa, Xa) { var Ya = Va.indexOf(Wa), Za = Va.indexOf(Xa); return (Ya < 0 ? 99 : Ya) - (Za < 0 ? 99 : Za); });
return Ta.map(function (Wa) { return { id: Wa, nome: Ua[Wa] || Wa, vento: /^W/i.test(Wa) }; });
}
function Z(Sa, Ta, Ua) {
var Va = [], Wa = {}, Xa = 0, Ya = [], Za = 0;
function _a(wb, xb, yb) { var zb = {}, Ab = []; wb.forEach(function (Bb) { var Cb = xb(Bb); if (!zb[Cb]) { zb[Cb] = []; Ab.push(Cb); } zb[Cb].push(Bb); }); Ab.forEach(function (Bb) { yb(zb[Bb]); }); }
function $a(wb, xb, yb, zb, Ab, Bb, Cb, Db, Eb) {
var Fb = Db != null ? Db * Cb : null, Gb = Fb != null ? Fb * Bb : null;
Va.push({ grupo: wb, marca: xb, desc: yb, perfil: zb, aco: Ab, qtd: Bb, L: Cb, massa: Db, pesoUnit: Fb, pesoTotal: Gb, pendente: Db == null, fora: !!Eb });
if (Gb != null) { if (Eb) Za += Gb; else { Xa += Gb; if (Wa[Ab] == null) { Wa[Ab] = 0; Ya.push(Ab); } Wa[Ab] += Gb; } }
}
function ab(wb) { return wb ? ["Barra redonda " + r(wb) + " mm", wb.aco, s(wb.d)] : [null, "", null]; }
function bb(wb) { return (wb && wb.aco && wb.aco.id) || ""; }
_a(Sa.pilares, function (wb) { return wb.perfil + "|" + Math.round(wb.L * 1000); }, function (wb) {
$a("PILARES", x(wb.map(function (xb) { return xb.marca; })), "Pilar do pórtico", wb[0].perfil, bb(wb[0]), wb.length, wb[0].L, i(wb[0].m.secao && wb[0].m.secao.massa, null));
});
_a(Sa.vigas, function (wb) { return wb.marca + "|" + wb.perfil + "|" + Math.round(wb.L * 1000); }, function (wb) {
$a("VIGAS DE COBERTURA", wb[0].marca, "Viga (" + y(wb.map(function (xb) { return xb.k + 1; })) + ")", wb[0].perfil, bb(wb[0]), wb.length, wb[0].L, i(wb[0].m.secao && wb[0].m.secao.massa, null));
});
_a(Sa.taps, function (wb) { return wb.perfil + "|" + Math.round(wb.L * 1000); }, function (wb) {
$a("COLUNAS DE TAPAMENTO", x(wb.map(function (xb) { return xb.marca; })), "Coluna de tapamento", wb[0].perfil, bb(wb[0]), wb.length, wb[0].L, i(wb[0].m.secao && wb[0].m.secao.massa, null));
});
var cb = (((Sa.G.grupos || {}).contravento || {}).aco || {}).id || "", db = Sa.cvSec ? i(Sa.cvSec.massa, null) : null;
_a(Sa.cv, function (wb) { return wb.marca; }, function (wb) {
$a("CONTRAVENTAMENTO", wb[0].marca, (wb[0].tipo === "parede" ? "Contraventamento vertical (" : "Contraventamento da cobertura (") + z(wb.map(function (xb) { return xb.k; })) + ")",
Sa.cvNome, cb, wb.length, wb[0].L, db);
});
var eb = Xa;
var fb = (Sa.par.acos && Sa.par.acos.frio) || "", gb = Sa.perfilTerca, hb = Sa.trvLat, ib = Sa.trvOit;
var jb = Sa.tercas.filter(function (wb) { return wb.beiral; }).length, kb = Sa.tercas.length - jb;
if (jb) $a("TERÇAS", "TB1", "Terça de beiral", gb ? gb.nome : null, fb, jb * Sa.nV, Sa.esp, gb ? gb.massa : null);
if (kb) $a("TERÇAS", "TC1", "Terça de cobertura", gb ? gb.nome : null, fb, kb * Sa.nV, Sa.esp, gb ? gb.massa : null);
var lb = (Sa.travE.length + Sa.travD.length) * Sa.nV;
if (lb) $a("TRAVESSAS", "TL1", "Travessa lateral", hb ? hb.nome : null, fb, lb, Sa.esp, hb ? hb.massa : null);
var mb = {};
[[Sa.travF, Sa.tapF], [Sa.travB, Sa.tapB]].forEach(function (wb) {
wb[0].forEach(function (xb) {
var yb = [0].concat(wb[1].filter(function (Bb) { return xb < Sa.yT(Bb) - 0.3; })).concat([Sa.vao]);
for (var zb = 0; zb + 1 < yb.length; zb++) { var Ab = Math.round((yb[zb + 1] - yb[zb]) * 1000); mb[Ab] = (mb[Ab] || 0) + 1; }
});
});
Object.keys(mb).sort(function (wb, xb) { return wb - xb; }).forEach(function (wb) { $a("TRAVESSAS", "TF1", "Travessa do oitão", ib ? ib.nome : null, fb, mb[wb], +wb / 1000, ib ? ib.massa : null); });
var nb = 0; Va.forEach(function (wb) { if ((wb.grupo === "TERÇAS" || wb.grupo === "TRAVESSAS") && wb.pesoTotal != null) nb += wb.pesoTotal; });
var ob = Sa.meio / Sa.co;
var pb = ab(Sa.ltCR), qb = ab(Sa.ltTR1), rb = ab(Sa.ltTR2);
if (Sa.correntes && Sa.correntes.calc && Sa.correntes.linhas > 0) $a("CORRENTES E TIRANTES", "CR1", "Corrente de terça (" + Sa.correntes.linhas + " por vão, a cada " + o(Sa.correntes.entre, 2) + " m)", pb[0], pb[1], Sa.correntes.linhas * Sa.nV * Sa.aguas, ob, pb[2], true);
if (Sa.tirLat.length && (Sa.travE.length || Sa.travD.length)) $a("CORRENTES E TIRANTES", "TR1", "Tirante das travessas laterais (" + Sa.tirLat.length + " por vão)", qb[0], qb[1], Sa.tirLat.length * Sa.nV * ((Sa.travE.length ? 1 : 0) + (Sa.travD.length ? 1 : 0)), Sa.H - Math.min.apply(null, Sa.travE.concat(Sa.travD)), qb[2], true);
var sb = {}, tb = i(Sa.secV.d, 300) / 2000 / Sa.co;
if (Sa.tirOit.length) [[Sa.travF, Sa.tapF], [Sa.travB, Sa.tapB]].forEach(function (wb) {
if (!wb[0].length) return;
var xb = Math.min.apply(null, wb[0]), yb = [0].concat(wb[1]).concat([Sa.vao]).sort(function (Ab, Bb) { return Ab - Bb; });
for (var zb = 0; zb + 1 < yb.length; zb++) Sa.tirOit.forEach(function (Ab) { var Bb = yb[zb] + Ab * (yb[zb + 1] - yb[zb]), Cb = Math.round((Sa.yT(Bb) - tb - xb) * 1000); if (Cb > 0) sb[Cb] = (sb[Cb] || 0) + 1; });
});
Object.keys(sb).sort(function (wb, xb) { return wb - xb; }).forEach(function (wb) { $a("CORRENTES E TIRANTES", "TR2", "Tirante das travessas do oitão", rb[0], rb[1], sb[wb], +wb / 1000, rb[2], true); });
if (Sa.mf.length) $a("MÃOS-FRANCESAS", "MF1", "Mão-francesa (" + Sa.mf.length + " posições)", Sa.perfilMF ? Sa.perfilMF.nome : null, "", Sa.mf.length, null, Sa.perfilMF ? Sa.perfilMF.massa : null);
if (Math.abs(eb - i(Ta.peso, eb)) > 0.5) Ua.push("Lista de materiais (" + o(eb, 1) + " kg) diferente do peso do cálculo (" + o(i(Ta.peso, 0), 1) + " kg).");
var ub = Sa.vao * Sa.Lt, vb = i(Sa.par.acrescimoLigacoes, 0.05);
if (Ta.pesoSecundarias != null && nb > 0 && Math.abs(nb - i(Ta.pesoSecundarias, nb)) > 0.5) Ua.push("Terças e travessas na lista (" + o(nb, 1) + " kg) diferentes do cálculo (" + o(i(Ta.pesoSecundarias, 0), 1) + " kg).");
return { linhas: Va, porAco: Wa, ordemAco: Ya, principal: eb, secundarias: nb, barras: Za, total: eb + nb, area: ub, taxa: ub > 0 ? eb / ub : null,
taxaTotal: ub > 0 ? (eb + nb) / ub : null, acrescimo: vb, ligacoes: eb * vb };
}
function _(Sa) {
var Ta = Sa.lig, Ua = Sa.d; if (!Ta) return "Parafusos e chumbadores: conforme o memorial.";
var Va = Ta.joelho, Wa = Ta.clip, Xa = Ua.tiposBase.length ? Ta.bases[Ua.tiposBase[0].marca] : null;
return "Parafusos: joelho" + (Ua.aguas === 2 ? " e cumeeira " : " ") + Va.pf.id + " " + Va.classe + "; clip de terça " + Wa.pf.id + " " + Wa.classe + (Ua.mf.length ? "; mão-francesa " + Ta.mf.pf.id + (Ta.mf.calc ? " " + Ta.mf.classe : " (partida)") : "") +
(Xa ? "; chumbadores Ø " + Xa.pf.id + " " + Xa.classe : "") + ". Furo-padrão = Ø + 1,5 mm (NBR 8800, 6.3.6); placa de base com furo alargado.";
}
function $(Sa) {
var Ta = Sa.d, Ua = Ta.r, Va = f(), Wa = Ta.G, Xa = Wa.grupos || {};
var Ya = (Xa.pilar && Xa.pilar.aco) || {}, Za = (Xa.contravento && Xa.contravento.aco) || {};
var _a = (Va && Va.aco(Va.PADRAO.chapa)) || { id: "ASTM A36", fy: 250 };
var $a = (Ta.par.acos && Ta.par.acos.frio) || (Va && Va.PADRAO.frio) || "-";
function ab(qb) { return qb && qb.id ? qb.id + (qb.fy ? " (fy = " + qb.fy + " MPa)" : "") : "-"; }
var bb = Ta.travE.length || Ta.travD.length, cb = Ta.travF.length || Ta.travB.length;
var db = [
"Cotas em milímetros e níveis em metros, salvo indicação. Não medir no desenho.",
"Aços: perfis laminados " + ab(Ya) + "; chapas de ligação " + ab(_a) + "; barras redondas " + ab(Za) + "; perfis formados a frio (terças e travessas) " + $a + ".",
_(Sa),
"Soldas: eletrodo E70XX (AWS A5.1); filete com a perna indicada (mínimo da NBR 8800, Tabela 10); simbologia AWS A2.4; soldadores e procedimentos qualificados (AWS D1.1).",
{ t: "Pintura: preparo de superfície e sistema de pintura a definir conforme a agressividade do ambiente da obra [PENDENTE].", cor: D },
Sa.lig && !Sa.lig.partida ? "Ligações dimensionadas pelo cálculo: resistências e aproveitamentos no memorial; detalhes na folha 05." : { t: "Ligações marcadas como PARTIDA ainda não dimensionadas pelo cálculo: conferir no memorial antes da fabricação.", cor: D }
];
{
var eb = [], fb = [];
(Ta.perfilTerca ? eb : fb).push(Ta.perfilTerca ? "terças " + A(Ta.perfilTerca.nome) : "terças");
if (bb) (Ta.trvLat ? eb : fb).push(Ta.trvLat ? "travessas laterais " + A(Ta.trvLat.nome) : "travessas laterais (TL1)");
if (cb) (Ta.trvOit ? eb : fb).push(Ta.trvOit ? "travessas do oitão " + A(Ta.trvOit.nome) : "travessas do oitão (TF1)");
if (eb.length) db.push(eb.join("; ").replace(/^./, function (qb) { return qb.toUpperCase(); }) + " - NBR 14762 (ver memorial).");
if (fb.length) db.push({ t: "Sem dimensionamento no resultado do cálculo: " + fb.join(", ") + " - perfil a dimensionar (NBR 14762) [PENDENTE].", cor: D });
if ((Ta.correntes && Ta.correntes.linhas) || Ta.tirLat.length || Ta.tirOit.length) {
var gb = [], hb = false;
[[Ta.correntes && Ta.correntes.linhas, "correntes CR1", Ta.ltCR], [Ta.tirLat.length, "tirantes TR1", Ta.ltTR1], [Ta.tirOit.length, "tirantes TR2", Ta.ltTR2]].forEach(function (qb) { if (!qb[0]) return; gb.push(qb[1] + " " + (qb[2] ? r(qb[2]) + " mm" : "Ø a definir")); if (!qb[2]) hb = true; });
var ib = (Ta.ltCR || Ta.ltTR1 || Ta.ltTR2 || {}).aco;
db.push(hb ? { t: "Barras redondas: " + gb.join(", ") + ", nas posições do cálculo das terças e travessas; diâmetro a definir [PENDENTE].", cor: D }
: "Barras redondas" + (ib ? " " + ib : "") + ": " + gb.join(", ") + ", nas posições e com os diâmetros do cálculo das terças e travessas (NBR 14762).");
db.push({ t: "Fixação das correntes e tirantes nas terças e travessas (furação e porcas): detalhe a incluir [PENDENTE].", cor: D });
}
if (Ta.mf.length) db.push(Sa.lig && Sa.lig.mf && Sa.lig.mf.calc ? "Mãos-francesas MF1: posições, perfil, parafusos, chapa de ligação e solda do cálculo (contenção nodal da mesa comprimida - ver memorial)."
: { t: "Mãos-francesas: posições do cálculo; perfil e ligação a dimensionar [PENDENTE].", cor: D });
}
db.push("Graute não retrátil sob as placas de base (25 mm), após o nivelamento e o prumo dos pilares.");
db.push("Contraventamentos montados junto com os pórticos e tensionados (porca e contraporca); conferir prumo, nível e alinhamento antes do aperto final.");
db.push("Conferir a locação das bases na obra antes da fabricação.");
if (Ua.aprovado === false) db.push({ t: "O cálculo tem " + i(Ua.falhas, 0) + " verificação(ões) que não passa(m): NÃO EMITIR para fabricação.", cor: D });
db.push("Projeto executivo - revisão " + Sa.rev + ".");
var jb = [
"ABNT NBR 8800:" + b() + " - estruturas de aço (edição usada em todo o dimensionamento das barras - ver memorial).",
"ABNT NBR 6120:2019 - ações para o cálculo de estruturas de edificações.",
"ABNT NBR 6123:2023 e NBR 6123:1988 - forças devidas ao vento (S3 da edição de " + (Ua.vento && Ua.vento.s3Info && Ua.vento.s3Info.edicao || "1988") + "; edição de cada fator no memorial).",
"ABNT NBR 8681 - ações e segurança nas estruturas (coeficientes conforme a NBR 8800).",
"ABNT NBR 14762:2010 - perfis formados a frio.",
"AWS A2.4 (símbolos de soldagem) e AWS D1.1 (soldagem de estruturas de aço)."
];
var kb = (Ta.par.cobertura || {}), lb = (Ta.par.cargas || Ua.parametros && Ua.parametros.cargas || {});
var mb = [
"Galpão " + o(Ta.vao, 2) + " x " + o(Ta.Lt, 2) + " m; pé-direito " + o(Ta.H, 2) + " m (eixo); inclinação " + o(Ta.i * 100, 1) + " %; " + Ta.aguas + (Ta.aguas === 2 ? " águas" : " água") + "; " + Ta.zs.length + " pórticos a cada " + o(Ta.esp, 3) + " m.",
"Bases dos pilares: " + Ta.tiposBase.map(function (qb) { return qb.marca + " " + qb.tipo; }).join("; ") + ".",
"Cobertura: " + (kb.telhaNome || "telha") + (kb.telhaVaoMax ? " (vão máx. " + o(kb.telhaVaoMax, 2) + " m)" : "") + "; telha " + o(i(lb.telhaPeso, kb.telhaPeso), 2) + " kN/m²; permanente adicional " + o(i(lb.permanenteExtra, kb.permanenteExtra), 2) + " kN/m².",
"Sobrecarga de cobertura " + o(Ua.sobrecarga ? Ua.sobrecarga.q : null, 2) + " kN/m² (NBR 6120:2019, 6.4)."
];
if (Ua.vento && typeof Ua.vento === "object") {
var nb = Ua.vento, ob = [];
[["V0", nb.V0 != null ? nb.V0 : nb.v0, " m/s"], ["S1", nb.S1 != null ? nb.S1 : nb.s1, ""], ["S2", nb.S2 != null ? nb.S2 : nb.s2, (nb.s2 && nb.s2.categoria ? " (cat. " + nb.s2.categoria + (nb.s2.classe ? ", classe " + nb.s2.classe : "") + ")" : "")], ["S3", nb.S3 != null ? nb.S3 : nb.s3, ""], ["Vk", nb.vk, " m/s"], ["q", nb.q, " kN/m²"]].forEach(function (qb) {
var rb = typeof qb[1] === "object" && qb[1] ? (qb[1].valor != null ? qb[1].valor : qb[1].v) : qb[1];
if (isFinite(+rb)) ob.push(qb[0] + " = " + o(+rb, 2) + qb[2]);
});
mb.push("Vento (NBR 6123): " + (ob.length ? ob.join("; ") : "ver memorial") + ".");
} else if (Sa.semVento) mb.push({ t: "Vento: o resultado do cálculo não traz casos de vento - refazer o cálculo com o vento antes de emitir [PENDENTE].", cor: D });
var pb = null; Object.keys(Ua.grupos || {}).forEach(function (qb) { var rb = Ua.grupos[qb]; if (rb && (!pb || rb.razao > pb.razao)) pb = { k: qb, razao: rb.razao, membro: rb.membro }; });
mb.push("Verificação das barras: " + (Ua.aprovado ? "todas aprovadas" : i(Ua.falhas, 0) + " falha(s)") + (pb ? "; maior aproveitamento " + o(pb.razao, 2) + " (" + pb.k + ", " + pb.membro + ")" : "") + ".");
mb.push("Peso da estrutura principal e do contraventamento: " + o(i(Ua.peso, 0), 0) + " kg (" + o(i(Ua.taxa, 0), 2) + " kg/m²)" + (Ua.pesoTotal != null ? "; com terças e travessas: " + o(i(Ua.pesoTotal, 0), 0) + " kg (" + o(i(Ua.pesoTotal, 0) / (Ta.vao * Ta.Lt), 2) + " kg/m²)." : "."));
return [{ titulo: "NOTAS GERAIS", itens: db, numerar: true }, { titulo: "NORMAS UTILIZADAS", itens: jb, numerar: true }, { titulo: "DADOS DO PROJETO", itens: mb, numerar: false }];
}
function aa(Sa, Ta, Ua) {
var Va = Ta.coluna, Wa = Ta.carimbo, Xa = Va.x + 4, Ya = Va.w - 7, Za = Wa.y - 3, _a = Va.y + 4;
var $a = Sa.E.T, ab = [$a.nota, $a.nota * 0.92, $a.nota * 0.84, $a.nota * 0.76, $a.nota * 0.68].filter(function (kb) { return kb >= $a.minimo - 1e-9; }), bb = null, cb = true;
if (ab[ab.length - 1] > $a.minimo + 1e-9) ab.push($a.minimo);
function db(kb, lb) {
var mb = 0;
Ua.forEach(function (nb) {
mb += lb * 0.76 + lb * 0.55 + 1.5;
nb.itens.forEach(function (ob, pb) {
var qb = (ob && typeof ob === "object") ? ob.t : ob, rb = nb.numerar ? (pb + 1) + "- " : "- ", sb = L(rb, kb);
mb += M(qb, kb, Ya - sb).length * kb * 1.42 + 0.7;
});
mb += 3.5;
});
return mb;
}
for (var eb = 0; eb < ab.length; eb++) { var fb = Math.min($a.quadro, ab[eb] * 3); if (db(ab[eb], fb) <= Za - _a) { bb = [ab[eb], fb]; break; } }
if (!bb) { bb = [ab[ab.length - 1], Math.min($a.quadro, ab[ab.length - 1] * 3)]; cb = false; }
var gb = bb[0], hb = bb[1], ib = Za - db(gb, hb);
Sa.linha(Va.x, Va.y, Va.x, Wa.y, "MET-MOLDURA");
var jb = cb;
Ua.forEach(function (kb) {
Sa.texto(Xa, ib + hb * 0.76, kb.titulo, hb, { peso: 0.28 });
ib += hb * 0.76 + hb * 0.55 + 1.5;
kb.itens.forEach(function (lb, mb) {
var nb = (lb && typeof lb === "object") ? lb : { t: k(lb) }, ob = kb.numerar ? (mb + 1) + "- " : "- ", pb = L(ob, gb);
var qb = M(nb.t, gb, Ya - pb);
Sa.texto(Xa, ib + gb * 0.76, ob, gb, { cor: nb.cor });
qb.forEach(function (rb) { Sa.texto(Xa + pb, ib + gb * 0.76, rb, gb, { cor: nb.cor }); ib += gb * 1.42; });
ib += 0.7;
});
ib += 3.5;
});
return jb;
}
var ba = "#00406A", ca = { "RA-CARIMBO-ROTULO": "#444", "RA-CARIMBO-DESTAQUE": ba };
function da(Sa, Ta, Ua, Va, Wa, Xa, Ya) {
var Za = d(), _a = Za.carimboRA(Ta, Ua, null, Wa || null, Va, { logos: Xa ? 1 : 0 }), $a = Za.CAMADAS_CARIMBO_RA, ab = Za.ALT_MAIUSCULA, bb = Va.carimbo, cb = [];
function db(eb) { return m(($a[eb] || [0, 0.18])[1]); }
cb.push('<g transform="translate(' + m(bb.x) + " " + m(bb.y) + ')" font-family="Arial,Helvetica,sans-serif" data-carimbo="RA" style="white-space:pre">');
cb.push('<rect x="0" y="0" width="' + m(_a.w) + '" height="' + m(_a.h) + '" fill="#fff"/>');
if (Xa) _a.logos.forEach(function (eb) { cb.push('<image href="' + n(Xa) + '" x="' + m(eb.x) + '" y="' + m(eb.y) + '" width="' + m(eb.w) + '" height="' + m(eb.h) + '" preserveAspectRatio="xMidYMid meet"/>'); });
_a.retangulos.forEach(function (eb) { cb.push('<rect x="' + m(eb.x) + '" y="' + m(eb.y) + '" width="' + m(eb.w) + '" height="' + m(eb.h) + '" fill="none" stroke="#111" stroke-width="' + db(eb.camada) + '"/>'); });
_a.linhas.forEach(function (eb) { cb.push('<line x1="' + m(eb.x1) + '" y1="' + m(eb.y1) + '" x2="' + m(eb.x2) + '" y2="' + m(eb.y2) + '" stroke="' + (eb.camada === "RA-CARIMBO-DESTAQUE" ? ba : "#111") + '" stroke-width="' + db(eb.camada) + '"/>'); });
_a.textos.forEach(function (eb) {
var fb = eb.campo === "folha" && Ya ? Ya : eb.s;
cb.push('<text x="' + m(eb.x) + '" y="' + m(eb.y) + '" font-size="' + m(eb.h / ab) + '" text-anchor="' + (eb.al === "C" ? "middle" : "start") + '" fill="' + (ca[eb.camada] || "#111") + '"' +
(eb.negrito ? ' font-weight="bold"' : "") + (eb.param ? ' data-pr-param="' + eb.param + '"' : "") + (eb.campo ? ' data-cr="' + eb.campo + '"' : "") + ">" + n(fb) + "</text>");
});
cb.push("</g>");
Sa.add(cb.join(""));
}
var ea = 34;
function fa(Sa, Ta, Ua, Va, Wa) {
var Xa = Va(Ta.vao), Ya = Va(0), Za = Ua(0), _a = Ua(Ta.Lt);
Ta.zs.forEach(function ($a, ab) {
var bb = Ua($a), cb = String(ab + 1), db = Sa.raioBalao(cb);
Sa.linha(bb, Xa - 30 + db, bb, Ya + 30 - db, "MET-EIXO");
Sa.balao(bb, Xa - 30, cb, ' data-eixo="' + cb + '"');
Sa.balao(bb, Ya + 30, cb);
});
Ta.filas.forEach(function ($a) {
var ab = Va($a.x), bb = Sa.raioBalao($a.letra);
Sa.linha(Za - 30 + bb, ab, _a + 30 - bb, ab, "MET-EIXO");
Sa.balao(Za - 30, ab, $a.letra, ' data-eixo="' + $a.letra + '"');
Sa.balao(_a + 30, ab, $a.letra);
});
}
function ga(Sa) { return Sa.map(function (Ta) { return Math.round(Ta * 1000); }); }
function ha(Sa) { var Ta = []; for (var Ua = 0; Ua + 1 < Sa.length; Ua++) Ta.push(String(Sa[Ua + 1] - Sa[Ua])); return Ta; }
function ia(Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = Sa.E.T, Za = Xa / 1000;
function _a(gb) { return Va + gb * Xa; }
function $a(gb) { return Wa + (Ta.vao - gb) * Xa; }
fa(Sa, Ta, _a, $a);
function ab(gb, hb, ib, jb, kb, lb, mb, nb) {
var ob = gb + kb * (lb + 1.6);
Sa.texto(ob, hb - 1.1, ib, Ya.marca, { al: kb > 0 ? "E" : "D", attr: mb });
Sa.texto(ob, hb + 1.1 + Ya.perfil * 0.76, jb, Ya.perfil, { al: kb > 0 ? "E" : "D", attr: nb });
}
Ta.pilares.forEach(function (gb) {
var hb = _a(gb.z), ib = $a(gb.x), jb = Ua.lig && Ua.lig.bases[gb.marcaBase];
if (jb) Sa.ret(hb - jb.B * Za / 2, ib - jb.N * Za / 2, jb.B * Za, jb.N * Za, "MET-SECUNDARIO");
Sa.secaoI(hb, ib, i(gb.sec.d, 300) * Za, i(gb.sec.bf, 150) * Za, i(gb.sec.tw, 6) * Za, i(gb.sec.tf, 10) * Za, { min: 0.3 });
var kb = Math.max(jb ? jb.B * Za / 2 : 0, i(gb.sec.bf, 150) * Za / 2);
ab(hb, ib, gb.marca, gb.marcaBase, gb.k === Ta.nV ? -1 : 1, kb, ' data-pilar="' + gb.marca + '"', ' data-base="' + gb.marcaBase + '"');
});
Ta.taps.forEach(function (gb) {
var hb = _a(gb.z), ib = $a(gb.x), jb = Ua.lig && Ua.lig.bases[gb.marcaBase];
if (jb) Sa.ret(hb - jb.N * Za / 2, ib - jb.B * Za / 2, jb.N * Za, jb.B * Za, "MET-SECUNDARIO");
Sa.secaoI(hb, ib, i(gb.sec.d, 150) * Za, i(gb.sec.bf, 100) * Za, i(gb.sec.tw, 5) * Za, i(gb.sec.tf, 6) * Za, { min: 0.3, rot: true });
var kb = Math.max(jb ? jb.N * Za / 2 : 0, i(gb.sec.d, 150) * Za / 2);
ab(hb, ib, gb.marca, gb.marcaBase, gb.k === Ta.nV ? -1 : 1, kb, ' data-tapamento="' + gb.marca + '"', ' data-base="' + gb.marcaBase + '"');
});
var bb = $a(Ta.vao), cb = $a(0), db = ga(Ta.zs);
var eb = Ta.zs.map(function (gb) { return [_a(gb), bb]; }), fb = Ta.zs.map(function (gb) { return [_a(gb), cb]; });
Sa.cadeia(eb, 10, ha(db), { semExt: true, attrs: ha(db).map(function () { return ' data-cota="parcial-z"'; }) });
Sa.cota(_a(0), bb, _a(Ta.Lt), bb, 18, t(Ta.Lt), { semExt: true, attrs: [' data-cota="comprimento"'], evitar: Ta.zs.map(function (gb) { return [_a(gb), bb]; }) });
Sa.acumulada(fb, -10, db.map(String), { semExt: true, attrs: db.map(function () { return ' data-cota="acumulada-z"'; }) });
[[0, Ta.tapF, 1], [Ta.Lt, Ta.tapB, -1]].forEach(function (gb) {
var hb = [0].concat(gb[1]).concat([Ta.vao]), ib = hb.map(function (kb) { return [_a(gb[0]), $a(kb)]; }), jb = ga(hb);
if (hb.length > 2) Sa.cadeia(ib, 10 * gb[2], ha(jb), { desde: hb.map(function (kb, lb) { return lb === 0 || lb === hb.length - 1 ? false : 3.0; }), attrs: ha(jb).map(function () { return ' data-cota="parcial-x"'; }) });
Sa.cota(_a(gb[0]), $a(0), _a(gb[0]), $a(Ta.vao), (hb.length > 2 ? 18 : 10) * gb[2], t(Ta.vao), { semExt: true, attrs: [gb[2] > 0 ? ' data-cota="vao"' : ""] });
});
}
function ja(Sa, Ta, Ua, Va, Wa, Xa, Ya) {
var Za = Ua.lig.bases[Va.marca], _a = Sa.E.T, $a = w([10, 15, 20, 25], function (vb) { return Math.max(Za.B, Za.N) / vb + 36 <= Ya; }), ab = 1 / $a;
var bb = T(Sa, Wa, Xa, Va.marca + " - LOCAÇÃO DOS CHUMBADORES", "ESC 1:" + $a);
var cb = Ta.taps.some(function (vb) { return vb.marcaBase === Va.marca; }) && !Ta.pilares.some(function (vb) { return vb.marcaBase === Va.marca; });
var db = (cb ? Za.N : Za.B) * ab, eb = (cb ? Za.B : Za.N) * ab;
var fb = Wa + 8 + db / 2, gb = Xa + bb + 16 + eb / 2;
Sa.linha(fb - db / 2 - 5, gb, fb + db / 2 + 2, gb, "MET-EIXO");
Sa.linha(fb, gb - eb / 2 - 2, fb, gb + eb / 2 + 5, "MET-EIXO");
var hb = Math.max(_a.minimo, _a.cota * 0.8);
Sa.texto(fb - db / 2 - 5.5, gb, "EIXO", hb, { al: "D", meio: true });
Sa.texto(fb, gb + eb / 2 + 5.8 + hb * 0.76, "EIXO", hb, { al: "C" });
Sa.ret(fb - db / 2, gb - eb / 2, db, eb, "MET-PERFIL");
Sa.secaoI(fb, gb, i(Va.sec.d, 300) * ab, i(Va.sec.bf, 150) * ab, i(Va.sec.tw, 6) * ab, i(Va.sec.tf, 10) * ab, { min: 0.3, rot: cb });
var ib = (cb ? Za.N : Za.B) / 2 - Za.e, jb = (cb ? Za.B : Za.N) / 2 - Za.e, kb = Math.max(2, i(Za.porLado, 2));
var lb = []; for (var mb = 0; mb < kb; mb++) lb.push(-1 + 2 * mb / (kb - 1));
if (!cb) lb.forEach(function (vb) { [-1, 1].forEach(function (wb) { Sa.furo(fb + vb * ib * ab, gb + wb * jb * ab, Za.furo / 2 * ab); }); });
else lb.forEach(function (vb) { [-1, 1].forEach(function (wb) { Sa.furo(fb + wb * ib * ab, gb + vb * jb * ab, Za.furo / 2 * ab); }); });
var nb = cb ? Za.N : Za.B, ob = cb ? Za.B : Za.N;
if (!cb && kb > 2) {
var pb = [[fb - db / 2, gb - eb / 2]], qb = [String(Za.e)], rb = (nb - 2 * Za.e) / (kb - 1);
lb.forEach(function (vb) { pb.push([fb + vb * ib * ab, gb - eb / 2]); });
for (var sb = 0; sb < kb - 1; sb++) qb.push(String(Math.round(rb)));
pb.push([fb + db / 2, gb - eb / 2]); qb.push(String(Za.e));
Sa.cadeia(pb, 6, qb);
} else Sa.cadeia([[fb - db / 2, gb - eb / 2], [fb - ib * ab, gb - eb / 2], [fb + ib * ab, gb - eb / 2], [fb + db / 2, gb - eb / 2]], 6, [String(Za.e), String(nb - 2 * Za.e), String(Za.e)]);
Sa.cota(fb - db / 2, gb - eb / 2, fb + db / 2, gb - eb / 2, 12, String(nb));
Sa.cadeia([[fb + db / 2, gb + eb / 2], [fb + db / 2, gb + jb * ab], [fb + db / 2, gb - jb * ab], [fb + db / 2, gb - eb / 2]], -6, [String(Za.e), String(ob - 2 * Za.e), String(Za.e)]);
Sa.cota(fb + db / 2, gb + eb / 2, fb + db / 2, gb - eb / 2, -12, String(ob));
var tb = gb + eb / 2 + 10.5;
var ub = Sa.textos(Wa + 2, tb, [Za.n + " CHUMB. Ø " + Za.pf.id + " - " + Za.classe + (Za.gancho ? " (com gancho)" : ""), "PILARES: " + x(Va.pecas), Za.calc ? { t: "Dimensionada pelo cálculo (ver detalhe 1, folha 05)." } : { t: H, cor: D }], _a.nota * 0.92, { wmax: Ya - 4 });
return tb + ub - Xa;
}
function ka(Sa) { return Sa.pilares.concat(Sa.taps).some(function (Ta) { return Ta.tipoBase === "engastada"; }); }
function la(Sa, Ta, Ua) {
var Va = 47, Wa = (ka(Sa) ? 4 : 3) * 13.5, Xa = 60, Ya = Ta.casos;
function Za(bb, cb) { return Va + bb.length * Wa + (cb ? Xa : 0); }
if (Za(Ya, true) <= Ua) return [{ casos: Ya.slice(), elu: true }];
var _a = [], $a = { casos: [], elu: true };
function ab(bb) {
bb.forEach(function (cb) { if ($a.casos.length && Za($a.casos.concat([cb]), $a.elu) > Ua) { _a.push($a); $a = { casos: [], elu: false }; } $a.casos.push(cb); });
}
ab(Ya.filter(function (bb) { return !bb.vento; }));
if ($a.casos.length || $a.elu) _a.push($a);
$a = { casos: [], elu: false };
ab(Ya.filter(function (bb) { return bb.vento; }));
if ($a.casos.length) _a.push($a);
return _a;
}
function ma(Sa, Ta, Ua, Va, Wa, Xa, Ya, Za) {
var _a = Ta.r, $a = ka(Ta), ab = Xa.length, bb = Wa, cb = 0, db = "(kN" + ($a ? "; kN.m" : "") + ")";
Ya = Ya || 0; Za = Za == null ? ab - 1 : Za;
function eb(rb) { return o(rb, 1); }
for (var fb = Ya; fb <= Za; fb++) {
var gb = Xa[fb], hb = fb < ab - 1 ? " (continua)" : "";
var ib = "QUADRO DE CARGAS NA FUNDAÇÃO " + db + (fb > 0 ? " - continuação" : "") + hb;
var jb = fb === 0 ? "Ações da estrutura sobre a fundação - valores característicos por caso e de cálculo (ELU)"
: (gb.casos.every(function (rb) { return rb.vento; }) ? "Casos de vento - valores característicos" : "Valores característicos por caso");
var kb = T(Sa, Va, bb, ib, jb);
var lb = [{ t: "BASE", w: 13 }, { t: "PILAR", w: 13 }, { t: "EIXO", w: 21 }], mb = [], nb = 13.5;
gb.casos.forEach(function (rb) {
var sb = lb.length;
lb.push({ t: "V", w: nb }, { t: "Hx", w: nb }, { t: "Hz", w: nb });
if ($a) lb.push({ t: "M", w: nb });
mb.push({ t: "CASO " + rb.id, de: sb, ate: lb.length - 1 });
});
if (gb.elu) {
var ob = lb.length;
lb.push({ t: "Vd,máx", w: 15 }, { t: "Vd,mín", w: 15 }, { t: "|Hx,d|", w: 15 }, { t: "|Hz,d|", w: 15 });
mb.push({ t: "ELU (ENVOLTÓRIA)", de: ob, ate: lb.length - 1 });
}
var pb = Ta.pilares.concat(Ta.taps).map(function (rb) {
var sb = (_a.reacoes || {})[rb.base] || {}, tb = sb.porCaso || {}, ub = sb.envELU || null;
var vb = [rb.marcaBase, { t: rb.marca, attr: fb === 0 ? ' data-reacao="' + rb.marca + '"' : ' data-reacao-cont="' + rb.marca + '"' }, rb.eixo];
gb.casos.forEach(function (wb) {
var xb = tb[wb.id];
if (!xb) { vb.push("-", "-", "-"); if ($a) vb.push("-"); return; }
vb.push(eb(i(xb[1], 0)), eb(-i(xb[0], 0)), eb(-i(xb[2], 0)));
if ($a) vb.push(eb(Math.max(Math.abs(i(xb[3], 0)), Math.abs(i(xb[5], 0)))));
});
if (gb.elu) {
if (ub) vb.push(eb(ub.Fy[1]), eb(ub.Fy[0]), eb(Math.max(Math.abs(ub.Fx[0]), Math.abs(ub.Fx[1]))), eb(Math.max(Math.abs(ub.Fz[0]), Math.abs(ub.Fz[1]))));
else vb.push("-", "-", "-", "-");
}
return vb;
});
var qb = Sa.tabela(Va, bb + kb + 1, lb, pb, { grupos: mb });
cb = Math.max(cb, qb.w);
bb += kb + 1 + qb.h + (fb < Za ? 8 : 0);
}
return { w: cb, h: bb - Wa };
}
function na(Sa, Ta) { var Ua = new N(Sa.E, null); return Ta(Ua); }
function oa(Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = Sa.E.T, Za = Wa;
Za += T(Sa, Va, Za, "QUADRO DE BASES", null) + 1;
var _a = [{ t: "TIPO", w: 12 }, { t: "PILAR", w: 26 }, { t: "VINCULAÇÃO", w: 22 }, { t: ["PLACA (mm)", "B x N x t"], w: 30 }, { t: "CHUMBADORES", w: 26 }, { t: "QUANT.", w: 13 }];
var $a = Ta.tiposBase.map(function (cb) {
var db = Ua.lig && Ua.lig.bases[cb.marca];
return [cb.marca, A(cb.perfil), cb.tipo.toUpperCase(), db ? db.B + " x " + db.N + " x " + p(db.t) : "-", db ? db.n + " Ø " + db.pf.id : "-", String(cb.pecas.length)];
});
var ab = Sa.tabela(Va, Za, _a, $a);
Za += ab.h + 2;
var bb = Ta.tiposBase.some(function (cb) { return Ua.lig && Ua.lig.bases[cb.marca] && !Ua.lig.bases[cb.marca].calc; });
Za += Sa.textos(Va, Za, [bb ? { t: H + " (ver detalhe 1, folha 05).", cor: D } : { t: "Placas e chumbadores dimensionados pelo cálculo (ver detalhe 1, folha 05 e o memorial)." }], Ya.nota * 0.92, { wmax: Xa });
return { w: Math.max(ab.w, 0), h: Za - Wa };
}
function pa(Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = Sa.E.T, Za = Wa;
Za += T(Sa, Va, Za, "CONVENÇÃO", null) + 0.5;
var _a = ["V > 0: compressão na fundação; V < 0: tração (arrancamento).", "Hx > 0: no sentido da fila A para a fila B.", "Hz > 0: no sentido do eixo 1 para o eixo " + (Ta.nV + 1) + ".",
"Valores característicos por caso; ELU = envoltória das combinações de cálculo (já majoradas)."];
Ua.casos.forEach(function (ab) { _a.push(ab.id + " - " + ab.nome + "."); });
var $a = _a.map(function (ab) { return { t: ab }; });
if (Ua.semVento) $a.push({ t: "Vento: o resultado do cálculo não traz casos de vento - refazer o cálculo com o vento antes de emitir [PENDENTE].", cor: D });
Za += Sa.textos(Va, Za, $a, Ya.nota * 0.92, { wmax: Xa });
return { w: Xa, h: Za - Wa };
}
function qa(Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = Sa.E.T;
function Za(Ib) { return Va + Ib * Xa; }
function _a(Ib) { return Wa + (Ta.vao - Ib) * Xa; }
fa(Sa, Ta, Za, _a);
var $a = _a(Ta.vao), ab = _a(0), bb = Math.max(0, Math.floor(Ta.nV / 2) - (Ta.nV % 2 === 0 ? 1 : 0));
var cb = Ta.correntes && j(Ta.correntes.posicoes).length ? j(Ta.correntes.posicoes).map(Number) : (Ta.correntes ? [] : [0.5]);
function db(Ib) { var Jb = [0].concat(cb.slice().sort(function (Mb, Nb) { return Mb - Nb; })).concat([1]), Kb = []; for (var Lb = 0; Lb + 1 < Jb.length; Lb++) Kb.push([Jb[Lb + 1] - Jb[Lb], (Jb[Lb] + Jb[Lb + 1]) / 2]); Kb.sort(function (Mb, Nb) { return (Nb[0] - Mb[0]) || (Mb[1] - Nb[1]); }); return Kb[Math.min(Ib, Kb.length - 1)][1]; }
var eb = Ta.zs[bb] + db(0) * (Ta.zs[Math.min(Ta.nV, bb + 1)] - Ta.zs[bb]);
var fb = {};
Ta.vigas.forEach(function (Ib) {
var Jb = Ta.zs[Ib.k], Kb = Ib.lado ? Ta.vao : 0, Lb = Ta.meio;
Sa.linha(Za(Jb), _a(Kb), Za(Jb), _a(Lb), "MET-PRINCIPAL", ' data-viga="' + Ib.marca + '"');
if (!fb[Ib.k] && Ib.lado === 0) {
fb[Ib.k] = 1;
var Mb = Ta.tercas.map(function (Pb) { return Pb.x; }).filter(function (Pb) { return Pb <= Ta.meio + 1e-6; }), Nb = Math.max(0, Math.floor(Mb.length * 0.6) - 1);
var Ob = Mb.length > 1 ? (Mb[Nb] + Mb[Math.min(Nb + 1, Mb.length - 1)]) / 2 : Ta.vao / 4;
Sa.texto(Za(Jb) + 1.2 + Ya.perfil * 0.76, _a(Ob), Ib.marca, Ya.perfil, { al: "C", rot: -90 });
}
});
var gb = !Ta.perfilTerca;
Ta.tercas.forEach(function (Ib) {
Sa.linha(Za(0), _a(Ib.x), Za(Ta.Lt), _a(Ib.x), "MET-PERFIL", ' data-terca="' + Ib.marca + '"');
Sa.texto(Za(eb), _a(Ib.x) - 1.0, Ib.marca, Ya.perfil, { al: "C" });
if (Ib.cumeeira) Sa.texto(Za(eb), _a(Ib.x) + 1.0 + 0.76 * Ya.perfil, "CUMEEIRA", Ya.perfil, { al: "C" });
});
var hb = {};
Ta.cv.filter(function (Ib) { return Ib.tipo === "cobertura"; }).forEach(function (Ib) {
Sa.linha(Za(Ib.a.z), _a(Ib.a.x), Za(Ib.c.z), _a(Ib.c.x), "MET-CONTRAVENTO", ' data-cv="' + Ib.marca + '"');
var Jb = Ib.k + "|" + Math.round(Math.min(Ib.a.x, Ib.c.x) * 1000) + "|" + Math.round(Math.max(Ib.a.x, Ib.c.x) * 1000);
if (!hb[Jb]) hb[Jb] = { cv: Ib, n: 0 }; hb[Jb].n++;
});
var ib = Ta.cv.filter(function (Ib) { return Ib.tipo === "cobertura"; }).map(function (Ib) { return [Za(Ib.a.z), _a(Ib.a.x), Za(Ib.c.z), _a(Ib.c.x)]; });
var jb = Ta.zs.map(Za);
for (var kb = 0; kb < Ta.nV; kb++) cb.forEach(function (Ib) { jb.push(Za(Ta.zs[kb] + Ib * (Ta.zs[kb + 1] - Ta.zs[kb]))); });
var lb = Ta.tercas.map(function (Ib) { return _a(Ib.x); }).concat([_a(0), _a(Ta.vao)]);
function mb(Ib, Jb) {
var Kb = 0, Lb = 1, Mb = Ib[2] - Ib[0], Nb = Ib[3] - Ib[1], Ob = [-Mb, Mb, -Nb, Nb], Pb = [Ib[0] - Jb[0], Jb[2] - Ib[0], Ib[1] - Jb[1], Jb[3] - Ib[1]];
for (var Qb = 0; Qb < 4; Qb++) {
if (Math.abs(Ob[Qb]) < 1e-12) { if (Pb[Qb] < 0) return false; continue; }
var Rb = Pb[Qb] / Ob[Qb]; if (Ob[Qb] < 0) { if (Rb > Lb) return false; if (Rb > Kb) Kb = Rb; } else { if (Rb < Kb) return false; if (Rb < Lb) Lb = Rb; }
}
return Lb - Kb > 1e-9;
}
function nb(Ib) {
var Jb = 0.45, Kb = [Ib[0] - Jb, Ib[1] - Jb, Ib[2] + Jb, Ib[3] + Jb];
if (lb.some(function (Lb) { return Lb > Kb[1] && Lb < Kb[3]; })) return false;
if (jb.some(function (Lb) { return Lb > Kb[0] && Lb < Kb[2]; })) return false;
return !ib.some(function (Lb) { return mb(Lb, Kb); });
}
Object.keys(hb).forEach(function (Ib) {
var Jb = hb[Ib].cv, Kb = [Za((Jb.a.z + Jb.c.z) / 2), _a((Jb.a.x + Jb.c.x) / 2)], Lb = Ya.perfil, Mb = L(Jb.marca, Lb), Nb = [];
[2.5, 3.5, 5, 7, 9].forEach(function (Ub) { Nb.push({ x: Kb[0] + Ub, y: Kb[1] + 0.37 * Lb, al: "E", bx: [Kb[0] + Ub, Kb[1] - 0.39 * Lb, Kb[0] + Ub + Mb, Kb[1] + 0.55 * Lb] }); });
[2, 3, 4.5, 6, 8].forEach(function (Ub) { Nb.push({ x: Kb[0], y: Kb[1] - Ub, al: "C", bx: [Kb[0] - Mb / 2, Kb[1] - Ub - 0.76 * Lb, Kb[0] + Mb / 2, Kb[1] - Ub + 0.18 * Lb] }); });
[2, 3, 4.5, 6, 8].forEach(function (Ub) { Nb.push({ x: Kb[0], y: Kb[1] + Ub + 0.76 * Lb, al: "C", bx: [Kb[0] - Mb / 2, Kb[1] + Ub, Kb[0] + Mb / 2, Kb[1] + Ub + 0.94 * Lb] }); });
[2.5, 3.5, 5, 7, 9].forEach(function (Ub) { Nb.push({ x: Kb[0] - Ub, y: Kb[1] + 0.37 * Lb, al: "D", bx: [Kb[0] - Ub - Mb, Kb[1] - 0.39 * Lb, Kb[0] - Ub, Kb[1] + 0.55 * Lb] }); });
var Ob = jb.filter(function (Ub) { return Ub >= Math.min(Za(Jb.a.z), Za(Jb.c.z)) - 1e-6 && Ub <= Math.max(Za(Jb.a.z), Za(Jb.c.z)) + 1e-6; }).sort(function (Ub, Vb) { return Ub - Vb; });
var Pb = lb.filter(function (Ub) { return Ub >= Math.min(_a(Jb.a.x), _a(Jb.c.x)) - 1e-6 && Ub <= Math.max(_a(Jb.a.x), _a(Jb.c.x)) + 1e-6; }).sort(function (Ub, Vb) { return Ub - Vb; }), Qb = [];
for (var Rb = 1; Rb < Ob.length; Rb++) for (var Sb = 1; Sb < Pb.length; Sb++) [0.5, 0.3, 0.7].forEach(function (Ub) { var Vb = Ob[Rb - 1] + Ub * (Ob[Rb] - Ob[Rb - 1]), Wb = (Pb[Sb - 1] + Pb[Sb]) / 2; Qb.push({ x: Vb, y: Wb + 0.37 * Lb, al: "C", bx: [Vb - Mb / 2, Wb - 0.39 * Lb, Vb + Mb / 2, Wb + 0.55 * Lb], d: Math.abs(Vb - Kb[0]) + Math.abs(Wb - Kb[1]) }); });
Qb.sort(function (Ub, Vb) { return Ub.d - Vb.d; }); Nb = Nb.concat(Qb);
var Tb = Nb.filter(function (Ub) { return nb(Ub.bx); })[0] || Nb[0];
Sa.texto(Tb.x, Tb.y, Jb.marca, Lb, { al: Tb.al });
});
var ob = !!(Ta.correntes && (Ta.correntes.calc || j(Ta.correntes.posicoes).length));
for (var pb = 0; pb < Ta.nV; pb++) {
var qb = (Ta.zs[pb] + Ta.zs[pb + 1]) / 2;
if (ob) j(Ta.correntes.posicoes).forEach(function (Ib) { var Jb = Ta.zs[pb] + i(Ib, 0.5) * (Ta.zs[pb + 1] - Ta.zs[pb]); Sa.linha(Za(Jb), ab, Za(Jb), $a, "MET-OCULTA", ' data-corrente="CR"'); });
else Sa.linha(Za(qb), ab, Za(qb), $a, "MET-PEND", ' data-corrente="CR"');
}
if (ob && j(Ta.correntes.posicoes).length && Ta.nV > 1) {
var rb = Math.min(Ta.nV - 1, bb + 1), sb = Ta.zs[rb] + Ta.correntes.posicoes[0] * (Ta.zs[rb + 1] - Ta.zs[rb]), tb = Ta.tercas.map(function (Ib) { return Ib.x; });
var ub = tb.length > 2 ? (tb[1] + tb[2]) / 2 : Ta.vao * 0.15;
Sa.texto(Za(sb) + 1.2 + Ya.perfil * 0.76, _a(ub), "CR1" + (Ta.ltCR ? " - " + r(Ta.ltCR) : ""), Ya.perfil, { al: "C", rot: -90 });
}
var vb = [];
Ta.mf.filter(function (Ib) { return Ib.tipo === "viga"; }).forEach(function (Ib) {
var Jb = Za(Ib.Z), Kb = _a(Ib.X), Lb = 1.0;
Sa.cheio([[Jb, Kb - Lb], [Jb + Lb, Kb], [Jb, Kb + Lb], [Jb - Lb, Kb]], C, ' data-mf="MF1"');
vb.push([Jb, Kb, Ib.lado]);
});
var wb = {}; Ta.cv.forEach(function (Ib) { if (Ib.tipo === "cobertura") wb[Ib.k] = 1; });
var xb = [bb - 1, bb + 1, bb, bb - 2, bb + 2, bb - 3, bb + 3].filter(function (Ib) { return Ib >= 0 && Ib < Ta.nV; });
var yb = xb.filter(function (Ib) { return !wb[Ib]; })[0]; if (yb == null) yb = Math.min(Ta.nV - 1, Math.max(0, bb - 1));
var zb = Ta.zs[yb] + db(1) * (Ta.zs[yb + 1] - Ta.zs[yb]);
function Ab(Ib, Jb) {
var Kb = _a(Ib), Lb = _a(Jb), Mb = Za(zb);
Sa.linha(Mb, Kb, Mb, Lb, "MET-SECUNDARIO"); Sa.seta(Mb, Lb, 0, Kb > Lb ? 1 : -1, 2.6);
var Nb = (Ib + Jb) / 2, Ob = Ta.tercas.map(function (Rb) { return Rb.x; }).sort(function (Rb, Sb) { return Rb - Sb; }), Pb = 0, Qb = Ta.vao;
Ob.forEach(function (Rb) { if (Rb <= Nb && Rb > Pb) Pb = Rb; if (Rb >= Nb && Rb < Qb) Qb = Rb; });
Sa.texto(Mb - 1.4, _a((Pb + Qb) / 2), "i = " + o(Ta.i * 100, 0) + " %", Ya.perfil, { al: "C", rot: -90, attr: ' data-caimento="1"' });
}
var Bb = Ta.tercas.map(function (Ib) { return Ib.x; });
function Cb(Ib, Jb) { var Kb = Bb.filter(function (Lb) { return Lb > Ib + 1e-6 && Lb < Jb - 1e-6; }); return Kb; }
if (Ta.aguas === 2) {
var Db = Cb(0, Ta.meio), Eb = Cb(Ta.meio, Ta.vao);
Ab(Db.length > 1 ? Db[Db.length - 1] - 0.15 * (Db[1] - Db[0]) : Ta.meio * 0.8, Db.length ? Db[0] * 0.5 + 0.1 : Ta.meio * 0.2);
Ab(Eb.length > 1 ? Eb[0] + 0.15 * (Eb[1] - Eb[0]) : Ta.meio * 1.2, Eb.length ? (Eb[Eb.length - 1] + Ta.vao) / 2 - 0.1 : Ta.vao * 0.9);
} else Ab(Ta.vao * 0.8, Ta.vao * 0.2);
Sa.texto(Za(eb), ab + 4.5, "BEIRAL", Ya.perfil, { al: "C" });
if (Ta.aguas === 2) Sa.texto(Za(eb), $a - 4.5, "BEIRAL", Ya.perfil, { al: "C" });
var Fb = ga(Ta.zs);
Sa.cadeia(Ta.zs.map(function (Ib) { return [Za(Ib), $a]; }), 10, ha(Fb), { semExt: true });
Sa.cota(Za(0), $a, Za(Ta.Lt), $a, 18, t(Ta.Lt), { semExt: true, evitar: Ta.zs.map(function (Ib) { return [Za(Ib), $a]; }) });
var Gb = [0].concat(Ta.tercas.map(function (Ib) { return Ib.x; })).concat([Ta.vao]).filter(function (Ib, Jb, Kb) { return !Jb || Math.abs(Ib - Kb[Jb - 1]) > 1e-6; }), Hb = ga(Gb);
Sa.cadeia(Gb.map(function (Ib) { return [Za(0), _a(Ib)]; }), 10, ha(Hb), { semExt: true });
Sa.cota(Za(0), _a(0), Za(0), _a(Ta.vao), 18, t(Ta.vao), { semExt: true });
vb.forEach(function (Ib) {
var Jb = Ya.perfil * 0.9, Kb = L("MF1", Jb);
Sa.textoLivre([Ib[0] + 1.6 + Kb / 2, Ib[2] ? Ib[1] + 1.6 + 0.47 * Jb : Ib[1] - 1.6 - 0.47 * Jb], "MF1", Jb, [Ib[0] - 16, Ib[1] - 12, Ib[0] + 16, Ib[1] + 12]);
});
return { pendTerca: gb, temCR: !!ob };
}
function ra(Sa, Ta, Ua, Va) {
var Wa = Va.s, Xa = Sa.E.T, Ya = Ta.secP, Za = Ta.secV, _a = Ta.secT, $a = !!Va.espelhar, ab = Va.tipo === "oitao";
var bb = i(Ya.d, 300) / 1000, cb = i(Za.d, 300) / 1000, db = i(_a.bf, 100) / 1000, eb = (Ua.lig ? Ua.lig.joelho.t : 16) / 1000;
var fb = cb / 2 / Ta.co, gb = Ta.meio, hb = Ta.yT, ib = Wa / 1000;
function jb(Tc) { return Va.ox + ($a ? Ta.vao - Tc : Tc) * Wa; }
function kb(Tc) { return Va.oy - Tc * Wa; }
function lb(Tc, Uc, Vc, Wc, Xc, Yc) { var Zc = jb(Tc), _c = jb(Vc); Sa.ret(Math.min(Zc, _c), Math.min(kb(Uc), kb(Wc)), Math.abs(_c - Zc), Math.abs(kb(Wc) - kb(Uc)), Xc, Yc); }
function mb(Tc, Uc, Vc, Wc) { var Xc = jb(Tc), Yc = jb(Vc); Sa.cheio([[Xc, kb(Uc)], [Yc, kb(Uc)], [Yc, kb(Wc)], [Xc, kb(Wc)]]); }
var nb = Ua.lig && Ta.pilares[0] ? Ua.lig.bases[Ta.pilares[0].marcaBase] : null, ob = Ua.lig && Ta.taps[0] ? Ua.lig.bases[Ta.taps[0].marcaBase] : null;
var pb = (nb ? nb.t : 25) / 1000, qb = (nb ? nb.graute : 25) / 1000, rb = -(pb + qb);
Sa.linha(jb(-0.5), kb(rb), jb(Ta.vao + 0.5), kb(rb), "MET-CONTEXTO");
function sb(Tc, Uc) { lb(Tc - Uc / 2, -pb, Tc + Uc / 2, 0, "MET-PERFIL"); var Vc = jb(Tc - Uc / 2 - 0.03), Wc = jb(Tc + Uc / 2 + 0.03); Sa.hachura(Math.min(Vc, Wc), kb(-pb), Math.abs(Wc - Vc), qb * Wa, 0.9); }
sb(0, nb ? nb.N / 1000 : bb + 0.15); sb(Ta.vao, nb ? nb.N / 1000 : bb + 0.15);
var tb = [{ x: 0, sg: 1 }, { x: Ta.vao, sg: -1 }], ub = [];
tb.forEach(function (Tc) {
var Uc = Tc.x + Tc.sg * bb / 2, Vc = Uc + Tc.sg * eb, Wc = hb(Uc + Tc.sg * eb / 2), Xc = hb(Vc) + fb;
ub.push(Xc);
lb(Tc.x - bb / 2, 0, Tc.x + bb / 2, Xc, "MET-PERFIL");
mb(Uc, Wc - fb, Vc, Wc + fb);
});
function vb(Tc, Uc) {
var Vc = hb(Tc), Wc = hb(Uc);
Sa.linha(jb(Tc), kb(Vc + fb), jb(Uc), kb(Wc + fb), "MET-PERFIL"); Sa.linha(jb(Tc), kb(Vc - fb), jb(Uc), kb(Wc - fb), "MET-PERFIL");
Sa.linha(jb(Tc), kb(Vc + fb), jb(Tc), kb(Vc - fb), "MET-PERFIL"); Sa.linha(jb(Uc), kb(Wc + fb), jb(Uc), kb(Wc - fb), "MET-PERFIL");
var Xc = i(Za.tf, 10) / 1000 / Ta.co;
if (Xc * Wa >= 0.35) { Sa.linha(jb(Tc), kb(Vc + fb - Xc), jb(Uc), kb(Wc + fb - Xc), "MET-FINA"); Sa.linha(jb(Tc), kb(Vc - fb + Xc), jb(Uc), kb(Wc - fb + Xc), "MET-FINA"); }
}
if (Ta.aguas === 2) {
vb(bb / 2 + eb, gb - eb); vb(gb + eb, Ta.vao - bb / 2 - eb);
mb(gb - eb, hb(gb) - fb, gb + eb, hb(gb) + fb);
} else vb(bb / 2 + eb, Ta.vao - bb / 2 - eb);
var wb = ab ? Ta.taps.filter(function (Tc) { return Tc.k === Va.k; }) : [];
wb.forEach(function (Tc) {
lb(Tc.x - db / 2, 0, Tc.x + db / 2, hb(Tc.x) - fb, "MET-PERFIL");
sb(Tc.x, ob ? ob.B / 1000 : db + 0.15);
});
var xb = 3.0 / Wa, yb = 4.4 / Wa;
tb.forEach(function (Tc) {
var Uc = Tc.x === 0 ? Ta.travE : Ta.travD, Vc = Tc.x - Tc.sg * bb / 2;
Uc.forEach(function (Wc, Xc) { lb(Vc - Tc.sg * xb, Wc - yb / 2, Vc, Wc + yb / 2, "MET-SECUNDARIO"); });
});
var zb = [];
if (ab) {
var Ab = Va.k === 0 ? Ta.travF : Ta.travB;
Ab.forEach(function (Tc) { Sa.linha(jb(bb / 2), kb(Tc), jb(Ta.vao - bb / 2), kb(Tc), "MET-PERFIL"); });
if (Ta.tirOit.length && Ab.length) {
var Bb = [0].concat(wb.map(function (Tc) { return Tc.x; })).concat([Ta.vao]).sort(function (Tc, Uc) { return Tc - Uc; });
for (var Cb = 0; Cb + 1 < Bb.length; Cb++) Ta.tirOit.forEach(function (Tc) { var Uc = Bb[Cb] + Tc * (Bb[Cb + 1] - Bb[Cb]); Sa.linha(jb(Uc), kb(hb(Uc) - fb), jb(Uc), kb(Ab[0]), "MET-OCULTA", ' data-tirante="TR2"'); zb.push([Uc, Ab[0], hb(Uc) - fb]); });
}
}
function Db(Tc) {
var Uc = (Math.abs(Tc) < 1e-6 || Math.abs(Tc - Ta.vao) < 1e-6) ? (Math.abs(Tc) < 1e-6 ? ub[0] : ub[1]) : hb(Tc) + fb;
var Vc = 0.05, Wc = Math.atan2(kb(hb(Math.min(Ta.vao, Tc + Vc))) - kb(hb(Math.max(0, Tc - Vc))), jb(Math.min(Ta.vao, Tc + Vc)) - jb(Math.max(0, Tc - Vc)));
if (Math.abs(Tc - gb) < 1e-6 && Ta.aguas === 2) Wc = 0;
var Xc = Math.cos(Wc), Yc = Math.sin(Wc), Zc = Yc, _c = -Xc; if (_c > 0) { Zc = -Zc; _c = -_c; }
var $c = jb(Tc), ad = kb(Uc), bd = 1.4, cd = 4.0;
Sa.poli([[$c - Xc * bd, ad - Yc * bd], [$c - Xc * bd + Zc * cd, ad - Yc * bd + _c * cd], [$c + Xc * bd + Zc * cd, ad + Yc * bd + _c * cd], [$c + Xc * bd, ad + Yc * bd]], "MET-SECUNDARIO", true);
return [$c + Zc * cd, ad + _c * cd];
}
var Eb = {};
Ta.tercas.forEach(function (Tc) { Eb[Tc.x] = Db(Tc.x); });
var Fb = ab ? [] : Ta.mf.filter(function (Tc) { return Tc.tipo === "viga" && Tc.k === Va.k; });
Fb.forEach(function (Tc) { Sa.linha(jb(Tc.X), kb(Tc.Y - fb), jb(Tc.X), kb(Tc.Y + fb), "MET-SECUNDARIO"); });
var Gb = kb(rb);
tb.forEach(function (Tc, Uc) {
var Vc = Uc === 0 ? Ta.filas[0] && Ta.filas[0].letra : Ta.filas[Ta.filas.length - 1] && Ta.filas[Ta.filas.length - 1].letra;
var Wc = Sa.raioBalao(Vc || "?");
Sa.linha(jb(Tc.x), kb(ub[Uc]) - 6, jb(Tc.x), Gb + 30 - Wc, "MET-EIXO");
Sa.balao(jb(Tc.x), Gb + 30, Vc || "?");
});
var Hb = [0].concat(wb.map(function (Tc) { return Tc.x; })).concat([Ta.vao]).sort(function (Tc, Uc) { return Tc - Uc; });
var Ib = Hb.map(function (Tc) { return [jb(Tc), Gb]; }); if ($a) Ib.reverse();
var Jb = ga($a ? Hb.slice().reverse().map(function (Tc) { return Ta.vao - Tc; }) : Hb);
if (Hb.length > 2) Sa.cadeia(Ib, -10, ha(Jb), { semExt: true });
Sa.cota(Ib[0][0], Gb, Ib[Ib.length - 1][0], Gb, Hb.length > 2 ? -18 : -10, t(Ta.vao), { semExt: true, attrs: [' data-cota="vao-portico"'] });
var Kb = $a ? Ta.vao : 0, Lb = $a ? 0 : Ta.vao, Mb = Kb === 0 ? Ta.travE : Ta.travD;
var Nb = [0].concat(Mb).concat([Ta.H]), Ob = Nb.map(function (Tc) { return [jb(Kb) - bb / 2 * Wa, kb(Tc)]; }), Pb = ga(Nb);
if (Nb.length > 2) Sa.cadeia(Ob, 10, ha(Pb), { desde: Nb.map(function () { return 1.0; }) });
Sa.cota(Ob[0][0], Ob[0][1], Ob[Ob.length - 1][0], Ob[Ob.length - 1][1], Nb.length > 2 ? 18 : 10, t(Ta.H), { attrs: [' data-cota="pe-direito"'] });
var Qb = Ta.aguas === 2 ? hb(gb) : hb(Ta.vao), Rb = jb(Lb) + bb / 2 * Wa;
Sa.cota(Rb, kb(0), Rb, kb(Qb), -10, t(Qb), { attrs: [' data-cota="cumeeira"'] });
var Sb = Rb + 17;
Sa.nivel(Sb, kb(0), "±0,00m"); Sa.nivel(Sb, kb(Ta.H), "+" + o(Ta.H, 2) + "m");
if (Math.abs(Qb - Ta.H) > 0.05) Sa.nivel(Sb, kb(Qb), "+" + o(Qb, 2) + "m");
if (!Va.simples) {
var Tb = Ta.tercas.map(function (Tc) { return Tc.x; }).filter(function (Tc) { return Tc <= gb + 1e-6; });
if (Tb.length > 1) {
var Ub = Tb.map(function (Tc) { return [jb(Tc), kb(hb(Tc))]; }), Vb = Tb.map(function (Tc) { return Math.round(Tc / Ta.co * 1000); });
if ($a) { Ub.reverse(); Vb = Vb.slice().reverse().map(function (Tc) { return Vb[Vb.length - 1] - Tc; }); }
var Wb = fb * Wa + 4.0 + 6.5;
var Xb = Ub[Ub.length - 1][0] - Ub[0][0], Yb = Ub[Ub.length - 1][1] - Ub[0][1], Zb = v(Xb, Yb), _b = (Yb / Zb * 1) < 0 || Xb > 0 ? 1 : -1;
var $b = -(Xb / Zb); var ac = $b < 0 ? Wb : -Wb;
Sa.cadeia(Ub, ac, ha(Vb), { semExt: true });
}
}
var bc = Xa.perfil, cc = Math.atan2(kb(hb(gb)) - kb(hb(0)), jb(gb) - jb(0)) * 180 / Math.PI;
var dc = Ta.pilares.filter(function (Tc) { return Tc.fila === (Ta.filas[0] || {}).letra && (ab ? Tc.k === Va.k : Tc.k !== 0 && Tc.k !== Ta.nV); });
var ec = Ta.pilares.filter(function (Tc) { return Tc.fila === (Ta.filas[Ta.filas.length - 1] || {}).letra && (ab ? Tc.k === Va.k : Tc.k !== 0 && Tc.k !== Ta.nV); });
var fc = ab ? (Ta.vigas.filter(function (Tc) { return Tc.oitao; })[0] || {}).marca : (Ta.vigas.filter(function (Tc) { return !Tc.oitao; })[0] || {}).marca;
function gc(Tc, Uc, Vc, Wc, Xc, Yc, Zc, _c, $c) {
var ad = [Wc].concat(Vc.filter(function (rd) { return rd > Wc + 1e-6 && rd < Xc - 1e-6; })).concat([Xc]).sort(function (rd, sd) { return rd - sd; });
var bd = []; for (var cd = 0; cd + 1 < ad.length; cd++) bd.push([ad[cd], ad[cd + 1]]);
var dd = 0.8 / Wa;
function ed(rd, sd) {
var td = 0; rd.forEach(function (wd) { td = Math.max(td, L(wd, sd) / Wa); });
var ud = null, vd = 1e9;
bd.forEach(function (wd) {
if (wd[1] - wd[0] - 2 * dd < td) return;
var xd = Math.max(wd[0] + dd + td / 2, Math.min(wd[1] - dd - td / 2, Yc)), yd = Math.abs(xd - Yc);
if (yd < vd - 1e-9) { vd = yd; ud = xd; }
});
return ud == null ? null : { c: ud, linhas: rd, h: sd };
}
var fd = ed([Zc + " - " + _c], $c) || ed([Zc, _c], $c);
for (var gd = 0.95; !fd && $c * gd >= Xa.minimo - 1e-9; gd -= 0.05) fd = ed([Zc, _c], $c * gd);
if (!fd) fd = ed([Zc, _c], Xa.minimo);
if (!fd) {
var hd = Math.max(Xa.minimo, Math.min($c, $c * 0.84)), id = Math.max(L(Zc, hd), L(_c, hd)), jd = hd * 1.45;
var kd = bd.slice().sort(function (rd, sd) { return (sd[1] - sd[0]) - (rd[1] - rd[0]); }), ld = Uc > 0 ? Tc + 1.2 : Tc - 1.2;
for (var md = 0; md < kd.length; md++) {
var nd = kb((kd[md][0] + kd[md][1]) / 2), od = Uc > 0 ? ld : ld - id;
if (Sa.livre([od, nd - jd / 2 - 0.39 * hd, od + id, nd + jd / 2 + 0.55 * hd], 0.3)) {
Sa.texto(ld, nd - jd / 2 + 0.37 * hd, Zc, hd, { al: Uc > 0 ? "E" : "D" });
Sa.texto(ld, nd + jd / 2 + 0.37 * hd, _c, hd, { al: Uc > 0 ? "E" : "D" });
return;
}
}
var pd = bd.reduce(function (rd, sd) { return sd[1] - sd[0] > rd[1] - rd[0] ? sd : rd; }, bd[0]); fd = { c: (pd[0] + pd[1]) / 2, linhas: [Zc, _c], h: Math.max(Xa.minimo, Math.min($c, $c * 0.75)) };
}
var qd = fd.linhas.length;
fd.linhas.forEach(function (rd, sd) {
var td = Uc > 0 ? sd : qd - 1 - sd;
Sa.texto(Tc + Uc * (1.2 + td * 1.45 * fd.h) + (Uc > 0 ? fd.h * 0.76 : 0), kb(fd.c), rd, fd.h, { al: "C", rot: -90 });
});
}
var hc = ab ? (Va.k === 0 ? Ta.travF : Ta.travB) : [];
[[0, dc], [Ta.vao, ec]].forEach(function (Tc) {
var Uc = Tc[0] === 0 ? 1 : -1, Vc = Tc[0] + Uc * bb / 2, Wc = (jb(Vc + Uc * 0.1) - jb(Vc)) > 0 ? 1 : -1;
gc(jb(Vc), Wc, hc, 0, hb(Vc + Uc * eb / 2) - fb, Ta.H * 0.42, x(Tc[1].map(function (Xc) { return Xc.marca; })), A(Ta.pilares[0] ? Ta.pilares[0].perfil : ""), bc);
});
function ic(Tc, Uc, Vc) {
var Wc = [Tc].concat(Vc.filter(function (_c) { return _c > Tc + 1e-6 && _c < Uc - 1e-6; }).sort(function (_c, $c) { return _c - $c; })).concat([Uc]), Xc = [Tc, Uc], Yc = -1;
for (var Zc = 0; Zc + 1 < Wc.length; Zc++) if (Wc[Zc + 1] - Wc[Zc] > Yc) { Yc = Wc[Zc + 1] - Wc[Zc]; Xc = [Wc[Zc], Wc[Zc + 1]]; }
return Xc;
}
var jc = wb.map(function (Tc) { return Tc.x; }).concat(Fb.map(function (Tc) { return Tc.X; }));
if (ab && Ta.tirOit.length) { var kc = [0].concat(wb.map(function (Tc) { return Tc.x; })).concat([Ta.vao]).sort(function (Tc, Uc) { return Tc - Uc; }); for (var lc = 0; lc + 1 < kc.length; lc++) Ta.tirOit.forEach(function (Tc) { jc.push(kc[lc] + Tc * (kc[lc + 1] - kc[lc])); }); }
var mc = ic(bb / 2 + eb, Ta.aguas === 2 ? gb - eb : Ta.vao - bb / 2 - eb, jc), nc = Ta.aguas === 2 ? ic(gb + eb, Ta.vao - bb / 2 - eb, jc) : null;
function oc(Tc) { var Uc = Math.atan2(kb(hb(Tc + 0.05)) - kb(hb(Tc - 0.05)), jb(Tc + 0.05) - jb(Tc - 0.05)) * 180 / Math.PI; if (Uc > 90) Uc -= 180; if (Uc < -90) Uc += 180; return Uc; }
function pc(Tc, Uc, Vc, Wc, Xc) {
var Yc = [], Zc = 0.05;
for (var _c = 0; _c <= (Vc - Uc) + 1e-9; _c += Zc) { [Tc + _c, Tc - _c].forEach(function (fd) { if (fd >= Uc - 1e-9 && fd <= Vc + 1e-9) Yc.push(fd); }); }
var $c = null;
for (var ad = 0; ad < Yc.length && $c == null; ad++) {
var bd = Yc[ad], cd = { al: "C", rot: oc(bd) }, dd = R(jb(bd), kb(hb(bd) - fb) + 1.2 + bc * 0.76, Wc, bc, cd);
var ed = dd.some(function (fd) { return fd[0] < Math.min(jb(Uc), jb(Vc)) || fd[0] > Math.max(jb(Uc), jb(Vc)); });
if (!ed && Sa.livreQ(dd, 0.3, Xc)) $c = bd;
}
if ($c == null) $c = Tc;
Sa.texto(jb($c), kb(hb($c) - fb) + 1.2 + bc * 0.76, Wc, bc, { al: "C", rot: oc($c) });
return $c;
}
var qc = [];
if (!(Va.simples && ab)) {
var rc = (fc || "V1") + " - " + A(Ta.vigas[0] ? Ta.vigas[0].perfil : "");
if (mc) qc.push([mc[0] + 0.38 * (mc[1] - mc[0]), bb / 2 + eb, Ta.aguas === 2 ? gb - eb : Ta.vao - bb / 2 - eb, rc]);
if (nc) qc.push([nc[1] - 0.38 * (nc[1] - nc[0]), gb + eb, Ta.vao - bb / 2 - eb, rc]);
}
var sc = !Va.simples && !ab && mc;
var tc = ab ? (Va.k === 0 ? Ta.travF : Ta.travB) : [];
wb.forEach(function (Tc) {
var Uc = hb(Tc.x) - fb, Vc = [0].concat(tc.filter(function (Zc) { return Zc < Uc; })).concat([Uc]).sort(function (Zc, _c) { return Zc - _c; }), Wc = [0, Uc], Xc = -1;
for (var Yc = 0; Yc + 1 < Vc.length; Yc++) if (Vc[Yc + 1] - Vc[Yc] > Xc) { Xc = Vc[Yc + 1] - Vc[Yc]; Wc = [Vc[Yc], Vc[Yc + 1]]; }
gc(jb(Tc.x) + db / 2 * Wa, 1, tc, 0, Uc, (Wc[0] + Wc[1]) / 2, Tc.marca, A(Tc.perfil), bc);
});
var uc = Mb.length ? Mb[Mb.length - 1] : null;
if (uc != null) {
var vc = jb(Kb) - (bb / 2 * Wa + 1.2), wc = Mb.length > 1 ? Mb[Mb.length - 2] : 0, xc = (Ta.H - uc) >= (uc - wc) || (Ta.H - uc) * Wa >= 8;
Sa.texto(vc, xc ? kb(uc) - 2.2 - 0.8 : kb(uc) + 2.2 + 0.8 + 0.743 * bc * 0.9, "TL1", bc * 0.9, { al: "D" });
}
if (ab && (Va.k === 0 ? Ta.travF : Ta.travB).length) {
var yc = (Va.k === 0 ? Ta.travF : Ta.travB)[0], zc = wb.length ? wb[0].x + 0.25 * ((wb[1] ? wb[1].x : Ta.vao) - wb[0].x) : Ta.vao * 0.3;
Sa.texto(jb(zc), kb(yc) - 1.0, "TF1", bc, { al: "C" });
}
var Ac = !Ta.perfilTerca;
var Bc = Ta.tercas.map(function (Tc) { return Tc.x; }).filter(function (Tc) { return Ta.aguas === 2 ? Tc > gb + 1e-6 : Tc > Ta.vao * 0.45 && Tc < Ta.vao - 1e-6; });
if (Bc.length && !Va.simples) {
var Cc = Bc[0], Dc = Eb[Cc];
var Ec = $a ? -1 : 1;
if (Dc) Sa.chamada(Dc[0], Dc[1], Dc[0] + Ec * 10, Dc[1] - 9, [{ t: "TC1 (TÍP.)" }].concat(Ac ? [{ t: "PERFIL A DIMENSIONAR", cor: D }] : [{ t: A(Ta.perfilTerca.nome) }]),
{ h: bc, dir: Ec, alternativas: [[Dc[0] + Ec * 10, Dc[1] - 15], [Dc[0] + Ec * 12, Dc[1] - 21], [Dc[0] + Ec * 14, Dc[1] - 27], [Dc[0] + Ec * 16, Dc[1] - 33]] });
}
var Fc = Va.folhaDet || "05";
if (!Va.simples) {
var Gc = jb(Kb) + bb / 2 * Wa;
Sa.marcaLig(Gc + 11, kb(0) - 11, "1", Fc, Gc, kb(0));
function balaoJoelho(Tc, Uc) {
var Vc = Tc + (Tc === 0 ? 1 : -1) * (bb / 2 + eb), Wc = jb(Vc) > jb(Tc) ? 1 : -1, Xc = jb(Vc), Yc = kb(hb(Vc) - fb);
Sa.marcaLig(Xc + Wc * 13, Yc + 15, Uc, Fc, Xc, Yc);
}
if (Ta.aguas === 2) { balaoJoelho(Kb, "2"); Sa.marcaLig(jb(gb) + ($a ? -12 : 12), kb(hb(gb) + fb) - 14, "3", Fc, jb(gb), kb(hb(gb) + fb)); }
else { balaoJoelho(0, "2"); balaoJoelho(Ta.vao, "3"); }
var Hc = Bc.length > 3 ? Bc[3] : (Bc.length > 1 ? Bc[Bc.length - 2] : null);
if (Hc != null && Eb[Hc]) {
var Ic = $a ? -1 : 1, Jc = [Hc].concat(Bc.slice(1)), Kc = [];
if (Ta.aguas === 2) Jc = Jc.concat(Ta.tercas.map(function (Tc) { return Tc.x; }).filter(function (Tc) { return Tc < gb - 1e-6 && Tc > 1e-6; }).reverse());
[-10, -16, -22, -28].forEach(function (Tc) { Jc.forEach(function (Uc) { var Vc = Eb[Uc]; if (Vc) [Ic, -Ic].forEach(function (Wc) { Kc.push({ cx: Vc[0] + Wc * 9, cy: Vc[1] + Tc, px: Vc[0], py: Vc[1] }); }); }); });
var Lc = Sa.lugarBalao(Kc);
Sa.marcaLig(Lc.cx, Lc.cy, "4", Fc, Lc.px, Lc.py);
}
var Mc = Fb.filter(function (Tc) { return Tc.lado === 1; })[0] || Fb[0];
if (Mc) Sa.marcaLig(jb(Mc.X) + ($a ? 10 : -10), kb(Mc.Y - fb) + 13, "6", Fc, jb(Mc.X), kb(Mc.Y - fb));
if (ab && wb.length) { var Nc = wb[wb.length - 1]; Sa.marcaLig(jb(Nc.x) + ($a ? -10 : 10), kb(0) - 11, "1", Fc, jb(Nc.x), kb(0)); }
}
var Oc = qc.map(function (Tc) { return pc(Tc[0], Tc[1], Tc[2], Tc[3], Tc[4]); });
if (zb.length) Sa.rotuloLinha(zb.map(function (Tc) { return [jb(Tc[0]), kb(Tc[1]), kb(Tc[2])]; }), ["TR2" + (Ta.ltTR2 ? " - " + r(Ta.ltTR2) : ""), "TR2"], bc * 0.9);
if (sc) {
var Pc = bb / 2 + eb, Qc = Ta.aguas === 2 ? gb - eb : Ta.vao - bb / 2 - eb, Rc = Oc.length ? Oc[0] : (Pc + Qc) / 2;
var Sc = Rc < (Pc + Qc) / 2 ? Rc + 0.45 * (Qc - Pc) : Rc - 0.45 * (Qc - Pc);
pc(Math.max(Pc, Math.min(Qc, Sc)), Pc, Qc, "i = " + o(Ta.i * 100, 0) + " %", 5);
}
return { topo: kb(Math.max(Qb + fb, ub[0], ub[1])) };
}
function sa(Sa, Ta, Ua, Va) {
var Wa = Va.s, Xa = Sa.E.T, Ya = !!Va.espelhar, Za = Va.fila === (Ta.filas[0] || {}).letra ? 0 : Ta.vao, _a = Za === 0 ? Ta.travE : Ta.travD;
function $a(Mb) { return Va.ox + (Ya ? Ta.Lt - Mb : Mb) * Wa; }
function ab(Mb) { return Va.oy - Mb * Wa; }
var bb = i(Ta.secP.bf, 150) / 1000, cb = i(Ta.secV.d, 300) / 2000 / Ta.co, db = Ta.H + cb;
var eb = Ua.lig && Ta.pilares[0] ? Ua.lig.bases[Ta.pilares[0].marcaBase] : null, fb = (eb ? eb.t : 25) / 1000, gb = (eb ? eb.graute : 25) / 1000, hb = -(fb + gb);
Sa.linha($a(-0.5), ab(hb), $a(Ta.Lt + 0.5), ab(hb), "MET-CONTEXTO");
var ib = Ta.pilares.filter(function (Mb) { return Math.abs(Mb.x - Za) < 1e-6; }), jb = null;
var kb = Ta.fech[Za === 0 ? "esquerda" : "direita"] || {}, lb = Xa.perfil;
var mb = kb.tipo === "misto" || kb.tipo === "alvenaria" || kb.tipo === "premoldado", nb = 0, ob = Math.min($a(0), $a(Ta.Lt));
if (mb) { nb = kb.tipo === "misto" ? i(kb.alturaAlvenaria, 3) : Ta.H; Sa.ret(ob, ab(nb), Ta.Lt * Wa, nb * Wa, "MET-CONTEXTO"); }
ib.forEach(function (Mb) {
var Nb = $a(Mb.z - bb / 2), Ob = $a(Mb.z + bb / 2);
Sa.ret(Math.min(Nb, Ob), ab(db), Math.abs(Ob - Nb), db * Wa, "MET-PERFIL");
var Pb = eb ? eb.B / 1000 : bb + 0.15, Qb = $a(Mb.z - Pb / 2), Rb = $a(Mb.z + Pb / 2);
Sa.ret(Math.min(Qb, Rb), ab(0), Math.abs(Rb - Qb), fb * Wa, "MET-PERFIL");
Sa.texto($a(Mb.z), ab(db) - 3.0 - 2.0, Mb.marca, Xa.marca, { al: "C" });
});
Sa.ret(Math.min($a(0), $a(Ta.Lt)), ab(db) - 3.0, Ta.Lt * Wa, 3.0, "MET-PERFIL");
_a.forEach(function (Mb) { Sa.linha($a(0), ab(Mb), $a(Ta.Lt), ab(Mb), "MET-PERFIL"); });
if (Ta.tirLat.length && _a.length) {
for (var pb = 0; pb < Ta.nV; pb++) Ta.tirLat.forEach(function (Mb) { var Nb = Ta.zs[pb] + Mb * (Ta.zs[pb + 1] - Ta.zs[pb]); Sa.linha($a(Nb), ab(Ta.H), $a(Nb), ab(_a[0]), "MET-OCULTA", ' data-tirante="TR1"'); });
jb = [];
for (var qb = 0; qb < Ta.nV; qb++) Ta.tirLat.forEach(function (Mb) { var Nb = Ta.zs[qb] + Mb * (Ta.zs[qb + 1] - Ta.zs[qb]), Ob = _a.concat([Ta.H]); for (var Pb = 0; Pb + 1 < Ob.length; Pb++) jb.push([$a(Nb), ab(Ob[Pb]), ab(Ob[Pb + 1])]); });
}
var rb = Ta.cv.filter(function (Mb) { return Mb.tipo === "parede" && Math.abs(Mb.a.x - Za) < 1e-6; }), sb = {}, tb = [];
rb.forEach(function (Mb) {
Sa.linha($a(Mb.a.z), ab(Mb.a.y), $a(Mb.c.z), ab(Mb.c.y), "MET-CONTRAVENTO", ' data-cv="' + Mb.marca + '"');
if (!sb[Mb.k]) { sb[Mb.k] = 1; tb.push(Mb); }
});
var ub = ab(hb);
Ta.zs.forEach(function (Mb, Nb) { var Ob = String(Nb + 1), Pb = Sa.raioBalao(Ob); Sa.linha($a(Mb), ab(db) - 3.0, $a(Mb), ub + 26 - Pb, "MET-EIXO"); Sa.balao($a(Mb), ub + 26, Ob); });
var vb = Ya ? Ta.zs.slice().reverse() : Ta.zs, wb = ga(Ya ? vb.map(function (Mb) { return Ta.Lt - Mb; }) : vb);
Sa.cadeia(vb.map(function (Mb) { return [$a(Mb), ub]; }), -8, ha(wb), { semExt: true });
Sa.cota($a(vb[0]), ub, $a(vb[vb.length - 1]), ub, -15, t(Ta.Lt), { semExt: true, evitar: Ta.zs.map(function (Mb) { return [$a(Mb), ub]; }) });
var xb = Math.min($a(0), $a(Ta.Lt)) - bb / 2 * Wa, yb = [0].concat(_a).concat([Ta.H]), zb = yb.map(function (Mb) { return [xb, ab(Mb)]; });
if (yb.length > 2) Sa.cadeia(zb, 8, ha(ga(yb)));
Sa.cota(xb, ab(0), xb, ab(Ta.H), yb.length > 2 ? 15 : 8, t(Ta.H));
if (_a.length) Sa.texto(Math.max($a(0), $a(Ta.Lt)) + bb / 2 * Wa + 1.2, ab(_a[_a.length - 1]) + 0.37 * lb, "TL1", lb * 0.9);
Sa.texto(Math.max($a(0), $a(Ta.Lt)) + bb / 2 * Wa + 1.2, ab(db) - 1.5 + 0.37 * lb, "TB1", lb * 0.9);
if (jb && jb.length) {
var Ab = jb.slice(Ta.tirLat.length * Math.max(1, _a.length)).concat(jb.slice(0, Ta.tirLat.length * Math.max(1, _a.length)));
Sa.rotuloLinha(Ab, ["TR1" + (Ta.ltTR1 ? " - " + r(Ta.ltTR1) : ""), "TR1"], lb * 0.9);
}
function Bb(Mb) { return [Math.min($a(Mb.a.z), $a(Mb.c.z)), Math.min(ab(Mb.a.y), ab(Mb.c.y)), Math.max($a(Mb.a.z), $a(Mb.c.z)), Math.max(ab(Mb.a.y), ab(Mb.c.y))]; }
if (rb.length && !Va.simples) {
var Cb = rb[0], Db = Cb.a.y > Cb.c.y ? Cb.a : Cb.c, Eb = $a(Db.z), Fb = ab(Db.y), Gb = Bb(Cb);
var Hb = (Cb.a.z + Cb.c.z) / 2, Ib = _a.length ? (_a[_a.length - 1] + Ta.H) / 2 : Ta.H * 0.8;
var Jb = Sa.procura([$a(Hb), ab(Ib)], 9.0, 9.0, [Gb[0] - 6, Gb[1] - 2, Gb[2] + 6, Gb[3]], { folga: 0.3 }) || [$a(Hb), ab(Ib)];
Sa.marcaLig(Jb[0], Jb[1], "5", Va.folhaDet || "05", Eb, Fb);
}
tb.forEach(function (Mb) {
var Nb = Bb(Mb), Ob = [(Nb[0] + Nb[2]) / 2, (Nb[1] + Nb[3]) / 2], Pb = L(Mb.marca, lb);
Sa.textoLivre([Ob[0] + 3.0 + Pb / 2, Ob[1]], Mb.marca, lb, [Nb[0] + 1, Nb[1] + 1, Nb[2] - 1, Nb[3] - 1]);
});
if (kb.tipo === "aberto") Sa.texto(($a(0) + $a(Ta.Lt)) / 2, ab(Ta.H * 0.5), "LATERAL ABERTA (SEM FECHAMENTO)", lb, { al: "C" });
if (mb) {
var Kb = kb.tipo === "misto" ? "ALVENARIA h = " + o(nb, 2) + " m" : (kb.tipo === "premoldado" ? "PAINEL PRÉ-MOLDADO" : "ALVENARIA");
var Lb = Sa.textoLivre([($a(0) + $a(Ta.Lt)) / 2, ab(nb / 2)], Kb, lb, [ob + 1, ab(nb) + 1, ob + Ta.Lt * Wa - 1, ab(0) - 1]);
Sa.hachura(ob, ab(nb), Ta.Lt * Wa, nb * Wa, 2.2, null, [[Lb[0] - 1.2, Lb[1] - 1.0, Lb[2] + 1.2, Lb[3] + 1.0]]);
}
}
function ta(Sa) {
var Ta = Sa.D, Ua = Sa.d, Va = Sa.geo.area, Wa = 18, Xa = Sa.lig ? 150 : 0;
var Ya = w(I.escalas.planta, function (Gb) { var Hb = 1000 / Gb; return Ua.Lt * Hb + 2 * ea + 4 <= Va.w - Xa && Ua.vao * Hb + 2 * ea + Wa <= Va.h * 0.58; });
var Za = 1000 / Ya, _a = Va.x + 4 + ea, $a = Va.y + Wa + ea;
T(Ta, Va.x + 4, Va.y + 2, "PLANTA DE LOCAÇÃO DOS PILARES E DAS BASES", "ESC 1:" + Ya);
ia(Ta, Ua, Sa, _a, $a, Za);
var ab = $a + Ua.vao * Za + ea;
if (Sa.lig) {
var bb = _a + Ua.Lt * Za + ea + 10, cb = Va.y + 2;
Ua.tiposBase.forEach(function (Gb) { cb += ja(Ta, Ua, Sa, Gb, bb, cb, Va.x + Va.w - bb) + 9; });
ab = Math.max(ab, cb - 9);
}
var db = Va.x + 4, eb = Va.x + Va.w - 3, fb = eb - db, gb = ab + 10, hb = Va.y + Va.h - 2;
var ib = la(Ua, Sa, fb), jb = [];
var kb = ib.map(function (Gb, Hb) { return na(Ta, function (Ib) { return ma(Ib, Ua, Sa, db, gb, ib, Hb, Hb); }); });
function lb(Gb, Hb) { var Ib = 0; for (var Jb = Gb; Jb <= Hb; Jb++) Ib += kb[Jb].h + (Jb < Hb ? 8 : 0); return Ib; }
function mb(Gb) { var Hb = db + Gb + 15, Ib = eb - Hb; if (Ib < 130) return null; var Jb = Math.min(175, Ib);
return { x: Hb, w: Jb, hb: na(Ta, function (Kb) { return oa(Kb, Ua, Sa, 0, 0, Jb); }).h, hc: na(Ta, function (Kb) { return pa(Kb, Ua, Sa, 0, 0, Jb); }).h }; }
var nb = Math.min(175, fb), ob = mb(kb[0].w), pb = na(Ta, function (Gb) { return oa(Gb, Ua, Sa, 0, 0, nb); }).h + 5 + na(Ta, function (Gb) { return pa(Gb, Ua, Sa, 0, 0, nb); }).h;
var qb = ob ? ob.hb + 5 + ob.hc : 0, rb = ib.length > 1 ? 8 + lb(1, ib.length - 1) : 0;
var sb = ob && gb + Math.max(kb[0].h, qb) + rb <= hb, tb = gb + lb(0, ib.length - 1) + 12 + pb <= hb;
if (sb || tb) {
ma(Ta, Ua, Sa, db, gb, ib, 0, 0);
if (sb) {
var ub = oa(Ta, Ua, Sa, ob.x, gb, ob.w).h; pa(Ta, Ua, Sa, ob.x, gb + ub + 5, ob.w);
if (ib.length > 1) ma(Ta, Ua, Sa, db, gb + Math.max(kb[0].h, qb) + 8, ib, 1, ib.length - 1);
} else {
if (ib.length > 1) ma(Ta, Ua, Sa, db, gb + kb[0].h + 8, ib, 1, ib.length - 1);
var vb = gb + lb(0, ib.length - 1) + 12, wb = oa(Ta, Ua, Sa, db, vb, nb).h; pa(Ta, Ua, Sa, db, vb + wb + 5, nb);
}
} else {
var xb = oa(Ta, Ua, Sa, db, gb, nb).h;
var yb = gb + xb + 6, zb = "ABCDEFGH";
var Ab = [], Bb = 0, Cb = Va.y + 2;
while (Bb < ib.length) {
var Db = Bb;
while (Db + 1 < ib.length && Cb + lb(Bb, Db + 1) <= hb) Db++;
Ab.push([Bb, Db]); Bb = Db + 1;
}
var Eb = Ab.map(function (Gb, Hb) { return u(Sa.n) + zb.charAt(Hb); });
var Fb = T(Ta, db, yb, "QUADRO DE CARGAS NA FUNDAÇÃO", null);
Ta.textos(db, yb + Fb + 0.5, [{ t: "Na" + (Eb.length > 1 ? "s folhas " + Eb.join(", ") : " folha " + Eb[0]) + ": " + Sa.casos.length + " casos de carga, valores característicos por caso e a envoltória ELU, com a convenção de sinais.", attr: ' data-quadro-cargas-em="' + Eb.join(",") + '"' }], Sa.D.E.T.nota, { wmax: fb });
Ab.forEach(function (Gb, Hb) {
jb.push({ sufixo: zb.charAt(Hb), id: "cargas" + (Hb ? Hb + 1 : ""), titulo: "QUADRO DE CARGAS NA FUNDAÇÃO", desenhar: function (Ib) {
var Jb = Ib.D, Kb = Va.y + 2;
var Lb = Hb === 0 ? mb(kb[Gb[0]].w) : null, Mb = Lb ? Lb.hc : 0;
if (Hb === 0 && Lb && Kb + Math.max(kb[Gb[0]].h, Mb) + (Gb[1] > Gb[0] ? 8 + lb(Gb[0] + 1, Gb[1]) : 0) <= hb) {
ma(Jb, Ua, Ib, db, Kb, ib, Gb[0], Gb[0]);
pa(Jb, Ua, Ib, Lb.x, Kb, Lb.w);
if (Gb[1] > Gb[0]) ma(Jb, Ua, Ib, db, Kb + Math.max(kb[Gb[0]].h, Mb) + 8, ib, Gb[0] + 1, Gb[1]);
} else {
var Nb = ma(Jb, Ua, Ib, db, Kb, ib, Gb[0], Gb[1]);
if (Hb === 0) pa(Jb, Ua, Ib, db, Kb + Nb.h + 12, nb);
}
return { escala: "SEM ESCALA" };
} });
});
}
return { escala: Sa.lig ? "INDICADA" : "1:" + Ya, extras: jb };
}
function ua(Sa) {
var Ta = Sa.D, Ua = Sa.d, Va = Sa.geo.area, Wa = Ta.E.T, Xa = 18;
var Ya = w(I.escalas.planta, function (ub) { var vb = 1000 / ub; return Ua.Lt * vb + 2 * ea <= Va.w - 8 && Ua.vao * vb + 2 * ea + Xa <= Va.h * 0.64; });
var Za = 1000 / Ya, _a = Va.x + 4 + ea, $a = Va.y + Xa + ea;
T(Ta, Va.x + 4, Va.y + 2, "PLANTA DE COBERTURA", "ESC 1:" + Ya);
var ab = qa(Ta, Ua, Sa, _a, $a, Za);
var bb = $a + Ua.vao * Za + ea + 10, cb = Va.x + 4;
var db = T(Ta, cb, bb, "PEÇAS DA COBERTURA", null) + 1;
var eb = [{ t: "MARCA", w: 16 }, { t: "DESCRIÇÃO", w: 76, al: "E" }, { t: "PERFIL", w: 46 }, { t: "QUANT.", w: 16 }, { t: ["COMPR.", "(mm)"], w: 18 }];
var fb = { t: "A DIMENSIONAR", cor: D };
var gb = [];
var hb = {}; Ua.vigas.forEach(function (ub) { (hb[ub.marca] = hb[ub.marca] || []).push(ub); });
Object.keys(hb).sort().forEach(function (ub) { var vb = hb[ub]; gb.push([ub, "Viga de cobertura (" + y(vb.map(function (wb) { return wb.k + 1; })) + ")", A(vb[0].perfil), String(vb.length), t(vb[0].L)]); });
var ib = Ua.tercas.filter(function (ub) { return ub.beiral; }).length, jb = Ua.tercas.length - ib;
if (ib) gb.push(["TB1", "Terça de beiral", Ua.perfilTerca ? A(Ua.perfilTerca.nome) : fb, String(ib * Ua.nV), t(Ua.esp)]);
if (jb) gb.push(["TC1", "Terça (inclusive a da cumeeira)", Ua.perfilTerca ? A(Ua.perfilTerca.nome) : fb, String(jb * Ua.nV), t(Ua.esp)]);
var kb = {}; Ua.cv.filter(function (ub) { return ub.tipo === "cobertura"; }).forEach(function (ub) { (kb[ub.marca] = kb[ub.marca] || []).push(ub); });
Object.keys(kb).sort().forEach(function (ub) { gb.push([ub, "Contraventamento da cobertura (" + z(kb[ub].map(function (vb) { return vb.k; })) + ")", Ua.cvNome, String(kb[ub].length), t(kb[ub][0].L)]); });
if (Ua.mf.length) gb.push(["MF1", "Mão-francesa (" + y(Ua.mf.map(function (ub) { return ub.k + 1; })) + ")", Ua.perfilMF ? A(Ua.perfilMF.nome) : fb, String(Ua.mf.length), "-"]);
if (ab.temCR && Ua.correntes.linhas > 0) gb.push(["CR1", "Corrente de terça (" + Ua.correntes.linhas + " por vão, a cada " + o(Ua.correntes.entre, 2) + " m)", Ua.ltCR ? "Barra redonda " + r(Ua.ltCR) + " mm" : { t: "Ø A DEFINIR", cor: D }, String(Ua.correntes.linhas * Ua.nV * Ua.aguas), t(Ua.meio / Ua.co)]);
else if (!ab.temCR) gb.push(["CR", "Corrente de terça (posição de referência)", { t: "A DEFINIR", cor: D }, "-", "-"]);
var lb = Ta.tabela(cb, bb + db, eb, gb);
var mb = cb + lb.w + 15, nb = Va.x + Va.w - mb, ob = bb;
ob += T(Ta, mb, ob, "COBERTURA", null) + 1;
var pb = Ua.par.cobertura || {}, qb = j(Ua.G.decisoes), rb = qb.filter(function (ub) { return ub.tema === "Terças"; })[0], sb = qb.filter(function (ub) { return ub.tema === "Mãos-francesas"; })[0];
var tb = [
"Telha: " + (pb.telhaNome || "-") + (pb.telhaVaoMax ? " - vão máximo " + o(pb.telhaVaoMax, 2) + " m na carga do projeto." : "."),
"Inclinação " + o(Ua.i * 100, 1) + " % (" + o(Ua.th * 180 / Math.PI, 2) + "°), " + Ua.aguas + (Ua.aguas === 2 ? " águas, caimento para os beirais." : " água."),
rb ? "Terças: " + rb.decisao + "." : "",
sb ? "Mãos-francesas: " + sb.decisao + (Ua.mf.length ? " (símbolo MF1 na planta)." : ".") : "",
ab.temCR ? (Ua.correntes.linhas > 0 ? (Ua.ltCR ? "Correntes CR1 (tracejado): barra redonda " + r(Ua.ltCR) + " mm (" + Ua.ltCR.aco + "), " + Ua.correntes.linhas + " linha(s) por vão, a cada " + o(Ua.correntes.entre, 2) + " m, do beiral à cumeeira" + (Ua.ltCR.F != null && Ua.ltCR.Rd != null ? "; força " + o(Ua.ltCR.F, 2) + " kN <= " + o(Ua.ltCR.Rd, 2) + " kN" : "") + " (cálculo das terças)."
: { t: "Correntes CR1 (tracejado): " + Ua.correntes.linhas + " linha(s) por vão, a cada " + o(Ua.correntes.entre, 2) + " m, do beiral à cumeeira (cálculo das terças); diâmetro a definir [PENDENTE].", cor: D }) : "Correntes: dispensadas pelo cálculo das terças.") :
{ t: "Correntes (CR): traço vermelho = posição de referência a meio vão; diâmetro, quantidade e fixação a definir no dimensionamento das terças (NBR 14762) [PENDENTE].", cor: D },
ab.pendTerca ? { t: "Perfil das terças a dimensionar (NBR 14762) [PENDENTE].", cor: D } : ""
].filter(function (ub) { return ub && (typeof ub === "string" ? ub : ub.t); });
Ta.textos(mb, ob, tb, Wa.nota, { wmax: Math.max(80, Math.min(nb - 4, 220)), recuo: 0 });
return { escala: "1:" + Ya };
}
function va(Sa) {
var Ta = Sa.D, Ua = Sa.d, Va = Sa.geo.area, Wa = Ta.E.T, Xa = i(Ua.secP.d, 300) / 1000, Ya = i(Ua.secV.d, 300) / 1000, Za = Ya / 2 / Ua.co;
var _a = (Ua.aguas === 2 ? Ua.yT(Ua.meio) : Ua.yT(Ua.vao)) + Za, $a = 128;
function ab(yb) { return Ua.vao * yb + Xa * yb + 30 + 48; }
function bb(yb) { return _a * yb + 26 + 0.06 * yb + 40 + 16; }
var cb = w(I.escalas.elevacao, function (yb) { var zb = 1000 / yb; return ab(zb) <= Va.w - $a && 2 * bb(zb) + 14 <= Va.h; }), db = 1000 / cb;
var eb = Va.x + 4 + 30 + Xa / 2 * db, fb = Va.y + 2;
var gb = T(Ta, Va.x + 4, fb, "PÓRTICO TÍPICO - " + y(Ua.zs.map(function (yb, zb) { return zb + 1; }).filter(function (yb) { return yb !== 1 && yb !== Ua.nV + 1; })).toUpperCase(), "ESC 1:" + cb);
var hb = Ua.mf.length ? Ua.mf[0].k : Math.min(1, Ua.nV);
var ib = fb + gb + 26 + _a * db;
ra(Ta, Ua, Sa, { ox: eb, oy: ib, s: db, tipo: "tipico", k: hb });
var jb = ib + 0.06 * db + 40 + 14;
var kb = T(Ta, Va.x + 4, jb, "PÓRTICO DE OITÃO - EIXOS 1 E " + (Ua.nV + 1), "ESC 1:" + cb);
if (Ua.taps.length) Ta.texto(Va.x + 4, jb + kb + 1.5 + Wa.nota * 0.76, "Topo das colunas de tapamento: ligação rotulada à viga (detalhe a fazer) [PENDENTE].", Wa.nota * 0.92, { cor: D });
var lb = jb + kb + 26 + _a * db;
ra(Ta, Ua, Sa, { ox: eb, oy: lb, s: db, tipo: "oitao", k: 0 });
var mb = eb + Ua.vao * db + Xa / 2 * db + 48, nb = Va.x + Va.w - mb, ob = Va.y + 2;
if (nb > 100) {
ob += T(Ta, mb, ob, "LIGAÇÕES (BALÕES)", null) + 1;
var pb = [{ t: "Nº", w: 10 }, { t: "LIGAÇÃO", w: Math.min(80, nb - 30), al: "E" }, { t: "FOLHA", w: 16 }];
var qb = [["1", "Placa de base (" + Ua.tiposBase.map(function (yb) { return yb.marca; }).join(", ") + ")", "05"], ["2", "Joelho - chapa de extremidade", "05"], ["3", Ua.aguas === 2 ? "Cumeeira - chapas de topo" : "Joelho do lado alto - chapa de extremidade", "05"], ["4", "Clip de terça", "05"], ["5", "Contraventamento (barra redonda)", "05"], ["6", Ua.mf.length ? "Mão-francesa" : "Quadro das ligações", "05"]];
var rb = Ta.tabela(mb, ob, pb, qb); ob += rb.h + 10;
ob += T(Ta, mb, ob, "PEÇAS DOS PÓRTICOS", null) + 1;
var sb = [{ t: "MARCA", w: 34 }, { t: "PERFIL", w: 28 }, { t: ["COMPR.", "(mm)"], w: 18 }, { t: "QT.", w: 10 }];
var tb = [], ub = {};
Ua.pilares.forEach(function (yb) { var zb = A(yb.perfil) + "|" + t(yb.L); (ub[zb] = ub[zb] || { m: [], p: A(yb.perfil), L: t(yb.L) }).m.push(yb.marca); });
Object.keys(ub).forEach(function (yb) { tb.push([x(ub[yb].m), ub[yb].p, ub[yb].L, String(ub[yb].m.length)]); });
var vb = {}; Ua.vigas.forEach(function (yb) { var zb = yb.marca + "|" + t(yb.L); (vb[zb] = vb[zb] || { m: yb.marca, p: A(yb.perfil), L: t(yb.L), n: 0 }).n++; });
Object.keys(vb).sort().forEach(function (yb) { tb.push([vb[yb].m, vb[yb].p, vb[yb].L, String(vb[yb].n)]); });
var wb = {}; Ua.taps.forEach(function (yb) { var zb = t(yb.L); (wb[zb] = wb[zb] || { m: [], p: A(yb.perfil), L: t(yb.L) }).m.push(yb.marca); });
Object.keys(wb).forEach(function (yb) { tb.push([x(wb[yb].m), wb[yb].p, wb[yb].L, String(wb[yb].m.length)]); });
var xb = Ta.tabela(mb, ob, sb, tb); ob += xb.h + 8;
Ta.textos(mb, ob, ["Alturas e níveis no eixo das barras; " + (Ua.aguas === 2 ? "vigas de duas águas simétricas." : "viga de uma água, do lado baixo (fila " + ((Ua.filas[0] || {}).letra || "A") + ") ao lado alto (fila " + ((Ua.filas[Ua.filas.length - 1] || {}).letra || "B") + ")."), "Comprimentos pelo eixo (de nó a nó)."], Wa.nota * 0.92, { wmax: nb - 4 });
}
return { escala: "1:" + cb };
}
function wa(Sa) {
var Ta = Sa.D, Ua = Sa.d, Va = Sa.geo.area, Wa = Ta.E.T, Xa = i(Ua.secV.d, 300) / 2000 / Ua.co, Ya = (Ua.aguas === 2 ? Ua.yT(Ua.meio) : Ua.yT(Ua.vao)) + Xa;
var Za = 36, _a = 16, $a = 36, ab = 12;
function bb(hb) { return _a + ab + (Ua.H + Xa) * hb + 5 + $a; }
function cb(hb) { return _a + ab + Ya * hb + $a; }
var db = w(I.escalas.elevacao, function (hb) {
var ib = 1000 / hb;
return Ua.Lt * ib + 2 * Za <= Va.w - 6 && 2 * (Ua.vao * ib + 2 * Za) + 12 <= Va.w - 6 && 2 * bb(ib) + cb(ib) + 24 <= Va.h;
}), eb = 1000 / db;
var fb = Va.x + 4, gb = Va.y + 2;
[{ f: (Ua.filas[0] || {}).letra || "A", esp: false }, { f: (Ua.filas[Ua.filas.length - 1] || {}).letra || "B", esp: true }].forEach(function (hb) {
var ib = T(Ta, fb, gb, "ELEVAÇÃO - FILA " + hb.f + " (VISTA EXTERNA)", "ESC 1:" + db);
var jb = gb + ib + ab + (Ua.H + Xa) * eb + 5;
sa(Ta, Ua, Sa, { ox: fb + Za, oy: jb, s: eb, fila: hb.f, espelhar: hb.esp });
gb = jb + $a + 12;
});
[{ k: 0, esp: true, nome: "EIXO 1 - OITÃO DA FRENTE (VISTA EXTERNA)" }, { k: Ua.nV, esp: false, nome: "EIXO " + (Ua.nV + 1) + " - OITÃO DO FUNDO (VISTA EXTERNA)" }].forEach(function (hb, ib) {
var jb = fb + ib * (Ua.vao * eb + 2 * Za + 12);
var kb = T(Ta, jb, gb, "ELEVAÇÃO - " + hb.nome, "ESC 1:" + db);
ra(Ta, Ua, Sa, { ox: jb + Za, oy: gb + kb + ab + Ya * eb, s: eb, tipo: "oitao", k: hb.k, espelhar: hb.esp, simples: true });
});
return { escala: "1:" + db };
}
function xa(Sa) { return o(Math.abs(i(Sa, 0)), 1); }
function ya(Sa, Ta, Ua) {
var Va = Sa.E.T.nota * 0.9, Wa = 0;
Ua.forEach(function (Xa) { var Ya = Xa && typeof Xa === "object" ? Xa.t : Xa; if (Ya) Wa += M(Ya, Va, Ta).length; });
return Wa * Va * 1.45;
}
function za(Sa, Ta, Ua, Va, Wa) { var Xa = Ua - ya(Sa, Va, Wa); Sa.textos(Ta, Xa, Wa, Sa.E.T.nota * 0.9, { wmax: Va }); return Xa; }
function Aa(Sa, Ta, Ua, Va, Wa, Xa) { var Ya = ya(Sa, Wa, Xa), Za = Math.min(Ua, Va - Ya); Sa.textos(Ta, Za, Xa, Sa.E.T.nota * 0.9, { wmax: Wa }); return Za + Ya; }
function Ba(Sa, Ta) {
if (Sa && Sa.calc) {
var Ua = "DIMENSIONADA PELO CÁLCULO (ver memorial)" + (Sa.razao != null ? ": aproveitamento " + o(Sa.razao, 2) : "") + (Sa.governante ? " - governa: " + Sa.governante.charAt(0).toLowerCase() + Sa.governante.slice(1) : "") + ".";
return [{ t: Ua, attr: ' data-dimensionada="1"', cor: Sa.ok === false ? D : null }].concat(Sa.ok === false ? [{ t: "A LIGAÇÃO NÃO PASSA" + (Sa.sugestao ? ": " + Sa.sugestao : "") + " - NÃO EMITIR.", cor: D }] : []).concat(Ta || []);
}
return [{ t: H, cor: D, attr: ' data-partida="1"' }].concat(Ta || []);
}
function Ca(Sa, Ta, Ua, Va) {
var Wa = { k: Va };
Wa.P = function (Xa, Ya) { return [Ta + Xa * Va, Ua - Ya * Va]; };
Wa.ln = function (Xa, Ya, Za, _a, $a) { var ab = Wa.P(Xa, Ya), bb = Wa.P(Za, _a); Sa.linha(ab[0], ab[1], bb[0], bb[1], $a); };
Wa.cheio = function (Xa, Ya) { Sa.cheio(Xa.map(function (Za) { return Wa.P(Za[0], Za[1]); }), Ya); };
Wa.poli = function (Xa, Ya, Za) { Sa.poli(Xa.map(function (_a) { return Wa.P(_a[0], _a[1]); }), Ya, Za); };
Wa.quebra = function (Xa, Ya, Za, _a) { var $a = Wa.P(Xa, Ya), ab = Wa.P(Za, _a); Sa.quebra($a[0], $a[1], ab[0], ab[1]); };
Wa.ret = function (Xa, Ya, Za, _a) { return [[Xa, Ya], [Za, Ya], [Za, _a], [Xa, _a]]; };
return Wa;
}
function Da(Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = Sa.E.T.detalhe * 0.85;
Sa.linha(Ta[0], Ta[1], Ua[0], Ua[1], "MET-EIXO");
[[Ta, Ua], [Ua, Ta]].forEach(function (Za) {
var _a = Za[0], $a = v(_a[0] - Za[1][0], _a[1] - Za[1][1]) || 1, ab = (_a[0] - Za[1][0]) / $a, bb = (_a[1] - Za[1][1]) / $a;
Sa.linha(_a[0], _a[1], _a[0] + Va * 3.5, _a[1] + Wa * 3.5, "MET-TITULO");
Sa.seta(_a[0] + Va * 3.5, _a[1] + Wa * 3.5, -Va, -Wa, 1.8);
Sa.texto(_a[0] + ab * (1.0 + 0.5 * Ya), _a[1] + bb * (1.0 + 0.5 * Ya), Xa, Ya, { al: "C", meio: true });
});
}
function Ea(Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = Ta.d, Za = Sa.E.T, _a = Za.nota * 0.9, $a = Ya.tiposBase[0], ab = Ta.lig.bases[$a.marca], bb = $a.sec;
var cb = Math.min(ab.ancoragem, 200), db = 60, eb = ab.pf, fb = eb.arr.h + eb.m + 3 * eb.passo;
var gb = ["Placa " + p(ab.t) + " x " + ab.B + " x " + ab.N + " (ASTM A36); " + ab.n + " chumbadores Ø " + eb.id + " " + ab.classe + (ab.gancho ? " com gancho" : "") + ", ancoragem " + ab.ancoragem + " mm, arruela e porca; graute não retrátil " + ab.graute + " mm.",
(ab.cjp ? "Mesas do pilar em penetração total (CJP) e alma com filete " + ab.perna + " mm (E70XX)." : "Solda de filete " + ab.perna + " mm em todo o contorno do pilar (E70XX).")];
var hb = [];
Ya.tiposBase.forEach(function (Pb) { var Qb = Ta.esf.bases[Pb.marca]; if (Qb && Qb.Vmax != null) hb.push("Esforços (ELU) " + Pb.marca + ": Nd,máx = " + xa(Qb.Vmax) + " kN (compr.); Nd,mín = " + o(Qb.Vmin, 1) + " kN; Hx,d = " + xa(Qb.Hx) + " kN; Hz,d = " + xa(Qb.Hz) + " kN" + (Qb.M > 0.05 ? "; Md = " + xa(Qb.M) + " kN.m" : "") + "."); });
gb = gb.concat(Ba(ab, hb.concat(["Cone de arrancamento, bloco e armadura de fretagem: projeto de fundação, com as cargas da folha 01."])));
var ib = ya(Sa, Wa - 4, gb);
function jb(Pb) { var Qb = 1 / Pb; return { w: 14 + (ab.N + 2 * db) * Qb + 70, h: 13 + 16 + ab.B * Qb + 15 + Math.max(20, fb * Qb + 8) + (ab.t + ab.graute + cb) * Qb + 12 + 22 + ib + 6 }; }
var kb = w([5, 10, 20], function (Pb) { var Qb = jb(Pb); return Qb.w <= Wa && Qb.h <= Xa; }), lb = 1 / kb;
var mb = Va + T(Sa, Ua, Va, "PLACA DE BASE - " + $a.marca + " (TÍPICA)", "ESC 1:" + kb, 1);
var nb = ab.N * lb, ob = ab.B * lb, pb = db * lb, qb = Ua + 14 + pb + nb / 2, rb = mb + 16 + ob / 2;
Sa.linha(qb - nb / 2 - 5, rb, qb + nb / 2 + 5, rb, "MET-EIXO"); Sa.linha(qb, rb - ob / 2 - 5, qb, rb + ob / 2 + 5, "MET-EIXO");
Sa.ret(qb - nb / 2, rb - ob / 2, nb, ob, "MET-PERFIL");
Sa.secaoI(qb, rb, i(bb.d, 300) * lb, i(bb.bf, 150) * lb, i(bb.tw, 6) * lb, i(bb.tf, 10) * lb, { rot: true });
var sb = ab.N / 2 - ab.e, tb = ab.B / 2 - ab.e, ub = ab.furo / 2 * lb, vb = Math.max(2, i(ab.porLado, 2));
for (var wb = 0; wb < vb; wb++) { var xb = -1 + 2 * wb / (vb - 1); [-1, 1].forEach(function (Pb) { Sa.furo(qb + Pb * sb * lb, rb + xb * tb * lb, ub); }); }
Sa.cadeia([[qb - nb / 2, rb - ob / 2], [qb - sb * lb, rb - ob / 2], [qb + sb * lb, rb - ob / 2], [qb + nb / 2, rb - ob / 2]], 6, [String(ab.e), String(ab.N - 2 * ab.e), String(ab.e)]);
Sa.cota(qb - nb / 2, rb - ob / 2, qb + nb / 2, rb - ob / 2, 12, String(ab.N));
Sa.cadeia([[qb - nb / 2, rb + ob / 2], [qb - nb / 2, rb + tb * lb], [qb - nb / 2, rb - tb * lb], [qb - nb / 2, rb - ob / 2]], 6, [String(ab.e), String(ab.B - 2 * ab.e), String(ab.e)]);
Sa.cota(qb - nb / 2, rb + ob / 2, qb - nb / 2, rb - ob / 2, 12, String(ab.B));
Sa.chamada(qb + sb * lb + ub * 0.75, rb + tb * lb + ub * 0.75, qb + nb / 2 + 9, rb + ob / 2 + 4, ["FURO Ø " + o(ab.furo, 1) + " (ALARGADO)"], { h: _a });
Sa.texto(qb, rb + ob / 2 + 6 + Za.nota * 0.76, "PLANTA", Za.nota, { al: "C" });
var yb = Math.max(20, fb * lb + 8), zb = rb + ob / 2 + 15, Ab = zb + yb, Bb = ab.t * lb, Cb = ab.graute * lb, Db = qb - nb / 2;
var Eb = i(bb.d, 300) * lb, Fb = i(bb.tf, 10) * lb;
Sa.linha(qb - Eb / 2, zb, qb - Eb / 2, Ab, "MET-PERFIL"); Sa.linha(qb + Eb / 2, zb, qb + Eb / 2, Ab, "MET-PERFIL");
if (Fb >= 0.3) { Sa.linha(qb - Eb / 2 + Fb, zb, qb - Eb / 2 + Fb, Ab, "MET-FINA"); Sa.linha(qb + Eb / 2 - Fb, zb, qb + Eb / 2 - Fb, Ab, "MET-FINA"); }
Sa.quebra(qb - Eb / 2 - 2.5, zb, qb + Eb / 2 + 2.5, zb);
Sa.texto(qb, (zb + Ab) / 2, "PILAR", _a, { al: "C", meio: true, rot: -90 });
Sa.ret(Db, Ab, nb, Bb, "MET-PERFIL");
Sa.ret(Db - pb * 0.5, Ab + Bb, nb + pb, Cb, "MET-CONTEXTO"); Sa.hachura(Db - pb * 0.5, Ab + Bb, nb + pb, Cb, 0.9);
var Gb = Ab + Bb + Cb, Hb = cb * lb, Ib = Gb + Hb + 5;
Sa.linha(Db - pb, Gb, Db + nb + pb, Gb, "MET-CONTEXTO");
Sa.linha(Db - pb, Gb, Db - pb, Ib, "MET-CONTEXTO"); Sa.linha(Db + nb + pb, Gb, Db + nb + pb, Ib, "MET-CONTEXTO");
Sa.quebra(Db - pb - 2, Ib, Db + nb + pb + 2, Ib);
var Jb = eb.d / 2 * lb;
[-1, 1].forEach(function (Pb) {
var Qb = qb + Pb * sb * lb, Rb = Ab - fb * lb;
Sa.retRot(Qb, Ab, 0, -1, eb.arr.h * lb, eb.arr.d2 / 2 * lb, "MET-SECUNDARIO");
Sa.retRot(Qb, Ab - eb.arr.h * lb, 0, -1, eb.m * lb, eb.s / 2 * lb, "MET-SECUNDARIO");
Sa.linha(Qb - Jb, Rb, Qb - Jb, Ab, "MET-SECUNDARIO"); Sa.linha(Qb + Jb, Rb, Qb + Jb, Ab, "MET-SECUNDARIO"); Sa.linha(Qb - Jb, Rb, Qb + Jb, Rb, "MET-SECUNDARIO");
Sa.linha(Qb - Jb, Ab, Qb - Jb, Ib, "MET-OCULTA"); Sa.linha(Qb + Jb, Ab, Qb + Jb, Ib, "MET-OCULTA");
});
Sa.solda(qb - Eb / 2, Ab, -125, { perna: ab.perna, contorno: !ab.cjp, lados: "seta", ls: 12, lr: 13, esquerda: true, cauda: ab.cjp ? "MESAS CJP" : undefined });
var Kb = Db + nb + pb + 4;
Sa.chamada(Db + nb - 0.6, Ab + Bb / 2, Kb, Ab - 2, ["PLACA # " + p(ab.t) + " x " + ab.B + " x " + ab.N], { h: _a });
Sa.chamada(Db + nb + pb * 0.35, Ab + Bb + Cb / 2, Kb, Ab + Bb + Cb + 7.5, ["GRAUTE e = " + ab.graute], { h: _a });
Sa.chamada(qb + sb * lb, Ab - (eb.arr.h + eb.m / 2) * lb, Kb, Ab - 11, ["ARRUELA E PORCA"], { h: _a });
Sa.chamada(qb + sb * lb + Jb, Gb + Hb * 0.75, Kb, Math.max(Gb + Hb * 0.75 + 2, Ab + Bb + Cb + 7.5 + _a * 3.4), [ab.n + " CHUMB. Ø " + eb.id, ab.gancho ? "COM GANCHO NA PONTA" : "L = " + Math.round(i(ab.Lc, 0))], { h: _a });
Sa.cadeia([[Db - pb, Ib - 5], [Db - pb, Gb], [Db - pb, Ab + Bb], [Db - pb, Ab]], 6, [String(ab.ancoragem), String(ab.graute), p(ab.t)], { semExt: true });
Sa.texto(qb, Ib + 5 + Za.nota * 0.76, "ELEVAÇÃO", Za.nota, { al: "C" });
var Lb = Ib + 12;
var Mb = [{ t: "TIPO", w: 12 }, { t: "PILAR", w: 25 }, { t: ["PLACA", "t x B x N"], w: 32 }, { t: "e", w: 9 }, { t: ["CHUMB.", "Ø"], w: 14 }, { t: "SOLDA", w: 13 }, { t: "QT.", w: 10 }];
var Nb = Ya.tiposBase.map(function (Pb) { var Qb = Ta.lig.bases[Pb.marca]; return [Pb.marca, A(Pb.perfil), p(Qb.t) + " x " + Qb.B + " x " + Qb.N, String(Qb.e), Qb.pf.id, Qb.perna + " mm", String(Pb.pecas.length)]; });
var Ob = Sa.tabela(Ua + 2, Lb, Mb, Nb, { fs: Za.tabela * 0.9, fsc: Za.tabelaCab * 0.82 });
Aa(Sa, Ua + 2, Lb + Ob.h + 8, Va + Xa - 2, Wa - 4, gb);
}
function Fa(Sa, Ta, Ua, Va, Wa, Xa, Ya) {
var Za = Ya === true, _a = Ya === "alto";
var $a = Ta.d, ab = Sa.E.T, bb = ab.nota * 0.9, cb = Za ? Ta.lig.cumeeira : Ta.lig.joelho, db = $a.secV, eb = $a.secP, fb = Za ? Ta.esf.cumeeira : Ta.esf.joelho;
var gb = i(db.d, 300), hb = i(db.bf, 100), ib = i(db.tw, 6), jb = i(db.tf, 10), kb = i(eb.d, 300), lb = i(eb.tf, 10);
var mb = gb / 2 / $a.co, nb = cb.t, ob = Math.tan($a.th) * (_a ? -1 : 1), pb = cb.pf, qb = Za ? 320 : 360, rb = Za || _a ? "B" : "A", sb = cb.H / 2;
var tb = cb.linhas.map(function (nc) { return nc / $a.co; });
var ub, vb, wb, xb;
if (!Za) { ub = -kb / 2 - 14; vb = kb / 2 + nb + qb + 16; wb = -Math.max(mb, sb) - 200 + Math.min(0, (kb / 2 + nb + qb) * ob); xb = Math.max(mb, sb) + Math.max(0, (kb / 2 + nb + qb) * ob) + 40; }
else { ub = -(nb + qb + 16); vb = nb + qb + 16; wb = -Math.max(mb, sb) - (nb + qb) * ob - 40; xb = Math.max(mb, sb) + 45; }
var yb = [(Za ? "2 chapas de topo # " : "Chapa de extremidade # ") + p(cb.t) + " x " + Math.round(cb.W) + " x " + Math.round(cb.H) + " (" + (cb.aco || "ASTM A36") + ")" + (cb.ext > 0 ? ", estendida " + Math.round(cb.ext) + " mm além das mesas" : "") + "; solda das mesas " + (cb.cjp ? "de penetração total (CJP)" : "filete " + cb.perna + " mm") + (cb.pernaAlma ? " e da alma filete " + cb.pernaAlma + " mm" : "") + " (E70XX).",
cb.n + " parafusos " + cb.pf.id + " - " + cb.classe + ", L = " + Math.round(i(cb.L, 0)) + ", com porca e arruela; furos Ø " + o(cb.furo, 1) + "."];
if (cb.enrij) yb.push("Enrijecedores no pilar: " + (cb.enrij.texto || (i(cb.enrij.n, 2) + " pares " + cb.enrij.b + " x " + p(cb.enrij.t))) + ".");
if (cb.diagonal) yb.push("Painel da alma do pilar: " + (cb.diagonal.texto || "diagonal de reforço") + ".");
var zb = [];
if (fb) zb.push("Esforços (ELU, máx. |M|): Md = " + xa(fb.Mz) + " kN.m; Vd = " + xa(fb.V) + " kN; Nd = " + xa(fb.N) + " kN (" + (fb.N < 0 ? "compressão" : "tração") + ").");
if (!Za && !cb.calc) zb.push("Enrijecedores na alma do pilar (continuidade das mesas da viga): verificar no dimensionamento da ligação.");
yb = yb.concat(Ba(cb, zb));
var Ab = ya(Sa, Wa - 4, yb);
function Bb(nc) { var oc = 1 / nc; return { w: (vb - ub) * oc + 8 + cb.W * oc + 30, h: 13 + 10 + Math.max((xb - wb) * oc, cb.H * oc + 24) + 8 + Ab }; }
var Cb = w([5, 10, 15, 20], function (nc) { var oc = Bb(nc); return oc.w <= Wa && oc.h <= Xa; }), Db = 1 / Cb;
var Eb = Va + T(Sa, Ua, Va, Za ? "LIGAÇÃO DA CUMEEIRA - CHAPAS DE TOPO" : (_a ? "JOELHO DO LADO ALTO - CHAPA DE EXTREMIDADE" : "LIGAÇÃO DO JOELHO - CHAPA DE EXTREMIDADE"), "ESC 1:" + Cb, Za || _a ? 3 : 2);
var Fb = Ua + 2 - ub * Db, Gb = Eb + 8 + xb * Db, Hb = Ca(Sa, Fb, Gb, Db);
function Ib(nc, oc, pc) {
var qc = nc + oc * qb, rc = jb / $a.co;
function sc(Dc) { return Za ? -Math.abs(Dc) * ob : Dc * ob; }
Hb.ln(nc, sc(nc) + mb, qc, sc(qc) + mb, "MET-PERFIL"); Hb.ln(nc, sc(nc) - mb, qc, sc(qc) - mb, "MET-PERFIL");
Hb.ln(nc, sc(nc) + mb, nc, sc(nc) - mb, "MET-PERFIL");
Hb.ln(nc, sc(nc) + mb - rc, qc, sc(qc) + mb - rc, "MET-FINA"); Hb.ln(nc, sc(nc) - mb + rc, qc, sc(qc) - mb + rc, "MET-FINA");
Hb.quebra(qc, sc(qc) + mb + 12, qc, sc(qc) - mb - 12);
var tc = nc + oc * (qb * 0.62 - 7.5), uc = Hb.P(tc, sc(tc)), vc = Hb.P(nc, sc(nc)), wc = Hb.P(qc, sc(qc)), xc = Math.atan2(wc[1] - vc[1], wc[0] - vc[0]) * 180 / Math.PI;
if (xc > 90) xc -= 180; if (xc < -90) xc += 180;
var yc = A($a.vigas[0] ? $a.vigas[0].perfil : ""), zc = Math.max(ab.minimo, Math.min(bb, bb * (qb * 0.6 - 15) * Db / Math.max(1, L(yc, bb))));
Sa.texto(uc[0], uc[1], yc, zc, { al: "C", meio: true, rot: xc });
if (!pc) {
var Ac = nc + oc * qb * 0.2, Bc = Hb.P(Ac, sc(Ac) + mb), Cc = Hb.P(Ac, sc(Ac) - mb);
Da(Sa, [Bc[0], Bc[1] - 3.5], [Cc[0], Cc[1] + 3.5], -oc, 0, rb);
}
return sc;
}
if (!Za) {
var Jb = kb / 2, Kb = (kb / 2 + nb / 2) * ob, Lb = Math.max(mb + (kb / 2 + nb) * ob, Kb + sb), Mb = Math.min(-mb, Kb - sb) - 200;
Hb.ln(-kb / 2, Mb, -kb / 2, Lb, "MET-PERFIL"); Hb.ln(kb / 2, Mb, kb / 2, Lb, "MET-PERFIL"); Hb.ln(-kb / 2, Lb, kb / 2, Lb, "MET-PERFIL");
Hb.ln(-kb / 2 + lb, Mb, -kb / 2 + lb, Lb, "MET-FINA"); Hb.ln(kb / 2 - lb, Mb, kb / 2 - lb, Lb, "MET-FINA");
Hb.quebra(-kb / 2 - 12, Mb, kb / 2 + 12, Mb);
Hb.cheio(Hb.ret(Jb, Kb - sb, Jb + nb, Kb + sb));
if (cb.enrij) {
var Nb = i(cb.enrij.t, 12.5);
[1, -1].forEach(function (nc) { var oc = Kb + nc * (gb / 2 - jb / 2) / $a.co; Hb.cheio(Hb.ret(-kb / 2 + lb, oc - Nb / 2, kb / 2 - lb, oc + Nb / 2)); });
}
var Ob = Ib(Jb + nb, 1);
if (cb.enrij) {
var Pb = Kb - (gb / 2 - jb / 2) / $a.co, Qb = Hb.P(kb / 2 - lb - 20, Pb - i(cb.enrij.t, 12.5) / 2), Rb = Hb.P(kb / 2 + nb + 45, Pb - mb * 0.55); Rb[1] += 3;
Sa.chamada(Qb[0], Qb[1], Rb[0], Rb[1], ["ENRIJECEDORES " + i(cb.enrij.b, 0) + " x " + p(i(cb.enrij.t, 0)), "(PAR, NAS 2 MESAS)"],
{ h: bb, dir: 1, alternativas: [[Rb[0], Rb[1] + 4], [Rb[0], Rb[1] + 8], [Rb[0] + 4, Rb[1] + 12], [Rb[0] + 4, Rb[1] + 16]] });
}
tb.forEach(function (nc) { var oc = Hb.P(Jb + nb, Kb + nc), pc = Hb.P(Jb - lb, Kb + nc); Sa.parafuso(oc[0], oc[1], pc[0], pc[1], pb, Db); });
var Sb = Hb.P(Jb + nb, Ob(Jb + nb) + mb); Sa.solda(Sb[0], Sb[1], -62, cb.cjp ? { chanfro: true, cauda: "CJP", lados: "ambos", ls: 16, lr: 14 } : { perna: cb.perna, lados: "ambos", ls: 16, lr: 14 });
var Tb = (cb.enrij ? Kb - (gb / 2) / $a.co : Math.min(-mb, Kb - sb)) - 15, Ub = "PILAR " + A($a.pilares[0] ? $a.pilares[0].perfil : "");
if (L(Ub, bb) > (Tb - Mb - 25) * Db) Ub = A($a.pilares[0] ? $a.pilares[0].perfil : "");
var Vb = Hb.P(-kb / 4, Mb + 20);
Sa.texto(Vb[0], Vb[1], Ub, bb, { al: "E", meio: true, rot: -90 });
} else {
Hb.cheio(Hb.ret(-nb, -sb, 0, sb)); Hb.cheio(Hb.ret(0, -sb, nb, sb));
var Wb = Hb.P(0, sb), Xb = Hb.P(0, -sb); Sa.add('<line x1="' + m(Wb[0]) + '" y1="' + m(Wb[1]) + '" x2="' + m(Xb[0]) + '" y2="' + m(Xb[1]) + '" stroke="#fff" stroke-width="0.15"/>');
var Yb = Ib(nb, 1, true); Ib(-nb, -1);
tb.forEach(function (nc) { var oc = Hb.P(-nb, nc), pc = Hb.P(nb, nc); Sa.parafuso(oc[0], oc[1], pc[0], pc[1], pb, Db); });
var Zb = Hb.P(nb, Yb(nb) - mb); Sa.solda(Zb[0], Zb[1], 58, { perna: cb.perna, lados: "ambos", ls: 10, lr: 14 });
var _b = Hb.P(0, Math.max(mb, sb) + 34), $b = Hb.P(0, -Math.max(mb, sb) - 22); Sa.linha(_b[0], _b[1], $b[0], $b[1], "MET-EIXO");
Sa.texto(_b[0], _b[1] - 1.2, "CUMEEIRA", bb, { al: "C" });
}
var ac = cb.W * Db, bc = cb.H * Db, cc = Ua + Wa - 2 - 16 - ac, dc = Eb + 22, ec = cc + ac / 2, fc = dc + bc / 2;
Sa.texto(ec, dc - 15.5, "CORTE " + rb + "-" + rb, ab.nota, { al: "C" });
Sa.ret(cc, dc, ac, bc, "MET-PERFIL");
Sa.secaoI(ec, fc, gb / $a.co * Db, hb * Db, ib * Db, jb / $a.co * Db);
var gc = tb.map(function (nc) { return fc - nc * Db; }), hc = cb.gage / 2 * Db;
gc.forEach(function (nc) { Sa.furo(ec - hc, nc, cb.furo / 2 * Db); Sa.furo(ec + hc, nc, cb.furo / 2 * Db); });
var ic = Math.round((cb.W - cb.gage) / 2);
Sa.cadeia([[cc, dc], [ec - hc, dc], [ec + hc, dc], [cc + ac, dc]], 5.5, [String(ic), String(Math.round(cb.gage)), String(Math.round(cb.W - cb.gage - ic))]);
Sa.cota(cc, dc, cc + ac, dc, 11, String(Math.round(cb.W)));
var jc = [dc + bc].concat(gc.slice().sort(function (nc, oc) { return oc - nc; })).concat([dc]), kc = jc.map(function (nc) { return Math.round((dc + bc - nc) / Db); }), lc = [];
for (var mc = 0; mc + 1 < kc.length; mc++) lc.push(String(kc[mc + 1] - kc[mc]));
Sa.cadeia(jc.map(function (nc) { return [cc + ac, nc]; }), -5.5, lc);
Sa.cota(cc + ac, dc + bc, cc + ac, dc, -12, String(Math.round(cb.H)));
Aa(Sa, Ua + 2, Math.max(Gb - wb * Db, dc + bc + 4) + 8, Va + Xa - 2, Wa - 4, yb);
}
function Ga(Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = Ta.d, Za = Sa.E.T, _a = Za.nota * 0.9, $a = Ta.lig.clip, ab = Ya.secV;
var bb = Ya.tercaInfo && Ya.tercaInfo.secao && i(Ya.tercaInfo.secao.bw, 0) > 0 ? Ya.tercaInfo.secao : null;
var cb = $a.a, db = $a.b, eb = $a.t, fb = i(ab.tf, 10), gb = i(ab.bf, 100), hb = i(ab.tw, 6), ib = bb ? i(bb.bw, 150) : 150, jb = bb ? i(bb.bf, 60) : 60, kb = bb ? i(bb.t, 2) : 2.0, lb = bb ? i(bb.D, 20) : 20, mb = 50;
var nb = [$a.furos.length + " parafusos " + $a.pf.id + " - " + $a.classe + ($a.duasTercas ? " (2 por terça)" : " na alma da terça") + ", furos Ø " + o($a.furo, 1) + "; clip " + $a.nome + " x " + Math.round($a.La) + " soldado na mesa superior da viga, filete " + $a.perna + " mm dos dois lados."];
nb = nb.concat(Ba($a, bb ? [] : [{ t: "Terça desenhada como referência (tracejado vermelho): o perfil sai do dimensionamento NBR 14762.", cor: D }]));
var ob = ya(Sa, Wa - 4, nb), pb = Math.max($a.La + 2 * mb, gb + 60);
function qb(Sb) { var Tb = 1 / Sb; return { w: Math.max((jb + 20 + db + 40) * Tb + 70, (pb + 20) * Tb + 30), h: 13 + 10 + (ib + 42) * Tb + 16 + (ib + 39) * Tb + 12 + ob }; }
var rb = w([2, 5, 10], function (Sb) { var Tb = qb(Sb); return Tb.w <= Wa && Tb.h <= Xa; }), sb = 1 / rb;
var tb = Va + T(Sa, Ua, Va, "CLIP DE TERÇA", "ESC 1:" + rb, 4);
var ub = Ca(Sa, Ua + 6 + (jb + 20) * sb, tb + 10 + (ib + 12) * sb, sb), vb = -jb - 20, wb = db + 40;
ub.ln(vb, 0, wb, 0, "MET-PERFIL"); ub.ln(vb, -fb, wb, -fb, "MET-PERFIL");
ub.quebra(vb, 6, vb, -fb - 6); ub.quebra(wb, 6, wb, -fb - 6);
ub.cheio([[0, 0], [db, 0], [db, eb], [eb, eb], [eb, cb], [0, cb]]);
var xb = bb ? kb : 2 * kb, yb = [[0, 0], [-jb, 0], [-jb, lb], [-jb + xb, lb], [-jb + xb, xb], [-xb, xb], [-xb, ib - xb], [-jb + xb, ib - xb], [-jb + xb, ib - lb], [-jb, ib - lb], [-jb, ib], [0, ib]];
if (bb) ub.cheio(yb); else ub.poli(yb, "MET-PEND", true);
var zb = ub.P(eb, $a.h), Ab = ub.P(-kb, $a.h); Sa.parafuso(zb[0], zb[1], Ab[0], Ab[1], $a.pf, sb);
var Bb = ub.P(db, 0); Sa.solda(Bb[0], Bb[1], -40, { perna: $a.perna, lados: "ambos", ls: 8, lr: 15, comp: String(Math.round($a.La)) });
var Cb = ub.P(eb, 0), Db = ub.P(eb, $a.h); Sa.cota(Cb[0], Cb[1], Db[0], Db[1], -9, String($a.h));
var Eb = ub.P(-jb, ib - 10); Sa.chamada(Eb[0], Eb[1], Eb[0] - 3, Eb[1] - 9, [{ t: "TERÇA TC1" }, bb ? { t: A(Ya.perfilTerca.nome) } : { t: "A DIMENSIONAR", cor: D }], { h: _a, dir: 1 });
var Fb = ub.P(eb, cb - 6); Sa.chamada(Fb[0], Fb[1], Fb[0] + 14, Fb[1] - 12, [$a.nome + " - L = " + Math.round($a.La)], { h: _a });
Sa.texto(ub.P(0, 0)[0], ub.P(0, -fb - 6)[1] + 5.5, "SEÇÃO", Za.nota, { al: "C" });
var Gb = ub.P(wb - 12, -fb / 2);
Sa.chamada(Gb[0], Gb[1], Gb[0] - 2, Gb[1] + 10, ["MESA SUPERIOR DA VIGA"], { h: _a, dir: -1, alternativas: [[Gb[0] + 3, Gb[1] + 10, 1], [Gb[0] - 2, Gb[1] + 15, -1], [Gb[0] + 3, Gb[1] + 15, 1], [Gb[0] + 6, Gb[1] - 9, 1]] });
var Hb = ub.P(0, -fb - 6)[1] + 14, Ib = Ca(Sa, Ua + Wa / 2, Hb + (ib + 14) * sb, sb);
Ib.ln(-gb / 2, 0, gb / 2, 0, "MET-PERFIL"); Ib.ln(-gb / 2, -fb, gb / 2, -fb, "MET-PERFIL");
Ib.ln(-gb / 2, 0, -gb / 2, -fb, "MET-PERFIL"); Ib.ln(gb / 2, 0, gb / 2, -fb, "MET-PERFIL");
Ib.ln(-hb / 2, -fb, -hb / 2, -25, "MET-PERFIL"); Ib.ln(hb / 2, -fb, hb / 2, -25, "MET-PERFIL"); Ib.quebra(-25, -25, 25, -25);
Ib.poli(Ib.ret(-$a.La / 2, 0, $a.La / 2, cb), "MET-PERFIL", true);
Ib.ln(-$a.La / 2, eb, $a.La / 2, eb, "MET-FINA");
var Jb = bb ? "MET-SECUNDARIO" : "MET-PEND";
if ($a.duasTercas) { Ib.poli(Ib.ret(-pb / 2, 0, -5, ib), Jb, true); Ib.poli(Ib.ret(5, 0, pb / 2, ib), Jb, true); }
else Ib.poli(Ib.ret(-pb / 2, 0, pb / 2, ib), Jb, true);
var Kb = Ib.P(0, ib + 12), Lb = Ib.P(0, -25), Mb = Ib.P(0, cb)[1] - 7, Nb = Mb - 0.8 - 0.76 * Za.cota - 0.6, Ob = Mb - 0.2;
if (Nb > Kb[1] && Ob < Lb[1]) { Sa.linha(Kb[0], Kb[1], Kb[0], Nb, "MET-EIXO"); Sa.linha(Kb[0], Ob, Lb[0], Lb[1], "MET-EIXO"); }
else Sa.linha(Kb[0], Kb[1], Lb[0], Lb[1], "MET-EIXO");
$a.furos.forEach(function (Sb) { var Tb = Ib.P(Sb, $a.h); Sa.furo(Tb[0], Tb[1], $a.furo / 2 * sb); });
var Pb = [-$a.La / 2].concat($a.furos).concat([$a.La / 2]).map(function (Sb) { return Ib.P(Sb, cb); }), Qb = [];
for (var Rb = 0; Rb + 1 < Pb.length; Rb++) Qb.push(String(Math.round((Pb[Rb + 1][0] - Pb[Rb][0]) / sb)));
Sa.cadeia(Pb, 7, Qb);
Sa.texto(Ib.P(0, -25)[0], Ib.P(0, -25)[1] + 5.5, "VISTA AO LONGO DA VIGA", Za.nota, { al: "C" });
Aa(Sa, Ua + 2, Ib.P(0, -25)[1] + 16, Va + Xa - 2, Wa - 4, nb);
}
function Ha(Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = Ta.d, Za = Sa.E.T, _a = Za.nota * 0.9, $a = Ta.lig.contravento, ab = $a.porca, bb = i(Ya.secP.bf, 150);
var cb = $a.alfa, db = Math.cos(cb), eb = Math.sin(cb), fb = eb, gb = db, hb = -db, ib = eb, jb = $a.t, kb = 2 * $a.e, lb = 170;
var mb = [fb * $a.e, gb * $a.e], nb = $a.biselada ? 8 : ab.arr.h, ob = nb + 2 * ab.m + 3 * ab.passo;
var pb = [mb[0] + hb * ob, mb[1] + ib * ob], qb = nb + 2 * ab.m, rb = Math.abs(fb);
var sb = Math.min(mb[0] + hb * qb - rb * ab.s / Math.sqrt(3), pb[0] - rb * $a.d / 2);
var tb = [mb[0] - hb * lb, mb[1] - ib * lb];
var ub = Math.min(-0.45 * bb - 10, pb[0] - ab.s), vb = Math.max(tb[0], fb * kb) + 20, wb = tb[1] - 20, xb = Math.max(pb[1] + ab.s, gb * kb) + 30;
var yb = Ta.esf.cv;
var zb = ["Chapa de apoio # " + p($a.t) + " x " + $a.b + " (ASTM A36) perpendicular à barra, furo Ø " + o($a.furo, 1) + " a " + $a.e + " mm da solda; filete " + $a.perna + " mm nos dois lados (2 x " + $a.b + " mm) no pilar/viga.",
Ya.cvNome + " (" + ((((Ya.G.grupos || {}).contravento || {}).aco || {}).id || "") + ") com rosca na ponta, " + ($a.biselada ? "arruela biselada, " : "arruela, ") + "porca e contraporca; tensionar na montagem."];
var Ab = [];
if (yb) Ab.push("Esforço de cálculo na barra mais solicitada (" + yb.barra + "): Nd = " + xa(yb.N) + " kN" + (yb.razao != null ? "; verificação da barra " + o(yb.razao, 2) : "") + ".");
if (sb < 0) Ab.push({ t: "Com a barra a " + o(cb * 180 / Math.PI, 0) + "° e o furo a " + $a.e + " mm da solda, a contraporca encosta no apoio (" + o(sb, 0) + " mm); prever chapa mais longa ou afastador [PENDENTE].", cor: D });
else if (sb < 5) Ab.push({ t: "Com a barra a " + o(cb * 180 / Math.PI, 0) + "°, a contraporca fica a " + o(sb, 0) + " mm do apoio: conferir o espaço para o aperto [PENDENTE].", cor: D });
zb = zb.concat(Ba($a, Ab));
var Bb = ya(Sa, Wa - 4, zb);
function Cb(ic) { var jc = 1 / ic; return { w: (vb - ub) * jc + 70, h: 13 + 8 + (xb - wb) * jc + 6 + Bb }; }
var Db = w([2, 5, 10], function (ic) { var jc = Cb(ic); return jc.w <= Wa && jc.h <= Xa; }), Eb = 1 / Db;
var Fb = Va + T(Sa, Ua, Va, "FIXAÇÃO DO CONTRAVENTAMENTO", "ESC 1:" + Db, 5);
var Gb = Ca(Sa, Ua + 6 - ub * Eb, Fb + 6 + xb * Eb, Eb), Hb = wb + 8, Ib = xb - 6;
Gb.ln(0, Hb, 0, Ib, "MET-PERFIL"); Gb.ln(-0.45 * bb, Hb, -0.45 * bb, Ib, "MET-FINA");
Gb.quebra(-0.45 * bb - 6, Ib, 6, Ib); Gb.quebra(-0.45 * bb - 6, Hb, 6, Hb);
var Jb = [fb * kb, gb * kb];
Gb.cheio([[0, 0], Jb, [Jb[0] - hb * jb, Jb[1] - ib * jb], [-hb * jb, -ib * jb]]);
var Kb = $a.d / 2;
var Lb = [mb[0] + hb * (ob + 4), mb[1] + ib * (ob + 4)];
Gb.ln(tb[0] + fb * Kb, tb[1] + gb * Kb, Lb[0] + fb * Kb, Lb[1] + gb * Kb, "MET-PERFIL");
Gb.ln(tb[0] - fb * Kb, tb[1] - gb * Kb, Lb[0] - fb * Kb, Lb[1] - gb * Kb, "MET-PERFIL");
Gb.ln(Lb[0] + fb * Kb, Lb[1] + gb * Kb, Lb[0] - fb * Kb, Lb[1] - gb * Kb, "MET-PERFIL");
var Mb = Gb.P(tb[0] + fb * 12, tb[1] + gb * 12), Nb = Gb.P(tb[0] - fb * 12, tb[1] - gb * 12); Sa.quebra(Mb[0], Mb[1], Nb[0], Nb[1]);
var Ob = Gb.P(mb[0], mb[1]), Pb = Gb.P(mb[0] + hb, mb[1] + ib), Qb = v(Pb[0] - Ob[0], Pb[1] - Ob[1]), Rb = (Pb[0] - Ob[0]) / Qb, Sb = (Pb[1] - Ob[1]) / Qb, Tb = 0;
[[nb, ab.arr.d2 / 2], [ab.m, ab.s / 2], [ab.m, ab.s / 2]].forEach(function (ic) { Sa.retRot(Ob[0] + Rb * Tb, Ob[1] + Sb * Tb, Rb, Sb, ic[0] * Eb, ic[1] * Eb, sb < 5 ? "MET-PEND" : "MET-SECUNDARIO"); Tb += ic[0] * Eb; });
var Ub = Gb.P(0, 1), Vb = 0.45 * bb * Eb, Wb = Math.max(13, (Vb + 6) / 0.55);
var Xb = [{ ang: 100, ls: 14, lr: 13, esquerda: true }, { ang: 70, ls: 14, lr: 13, esquerda: false }, { ang: 110, ls: 20, lr: 13, esquerda: true },
{ ang: 150, ls: 9, lr: Wb, esquerda: true }, { ang: 165, ls: 8, lr: Wb, esquerda: true }]
.filter(function (ic) { var jc = Ub[0] + Math.cos(ic.ang * Math.PI / 180) * ic.ls, kc = jc + (ic.esquerda ? -1 : 1) * ic.lr; return kc >= Ua + 2 && kc <= Ua + Wa - 2; });
Sa.solda(Ub[0], Ub[1], 128, { perna: $a.perna, lados: "ambos", ls: 9, lr: 13, esquerda: true, alternativas: Xb });
var Yb = Gb.P(0, 0), Zb = Gb.P(mb[0], mb[1]); Sa.cota(Yb[0], Yb[1], Zb[0], Zb[1], -6.5, String($a.e), { offs: [6.5, -10, 10, -13.5, 13.5], evitar: [Gb.P(mb[0] - fb * Kb, mb[1] - gb * Kb)] });
var _b = Gb.P(vb, 0)[0] - 4, $b = Gb.P(0, xb)[1] + 3;
var ac = [Ob[0] + Rb * (nb + ab.m * 1.5) * Eb, Ob[1] + Sb * (nb + ab.m * 1.5) * Eb];
var bc = Gb.P(Jb[0] - hb * jb / 2, Jb[1] - ib * jb / 2), cc = Math.max(bc[0], ac[0]) + 12;
Sa.chamada(ac[0], ac[1], cc, $b + 3, [($a.biselada ? "ARRUELA BISELADA, " : "ARRUELA, ") + "PORCA E CONTRAPORCA"], { h: _a, dir: 1 });
Sa.chamada(bc[0], bc[1], cc + 4, $b + 12, ["CHAPA DE APOIO # " + p($a.t) + " x " + $a.b + " - FURO Ø " + o($a.furo, 1)], { h: _a, dir: 1 });
var dc = Gb.P(mb[0] - hb * lb * 0.6, mb[1] - ib * lb * 0.6);
Sa.chamada(dc[0], dc[1], dc[0] + 10, dc[1] - 7, [Ya.cvNome.toUpperCase()], { h: _a });
var ec = (Hb + Ib) / 2, fc = null;
for (var gc = 0; gc <= (Ib - Hb) / 2 && fc == null; gc += 2) [ec - gc, ec + gc].forEach(function (ic) {
if (fc != null) return; var jc = Gb.P(-0.22 * bb, ic);
if (Sa.livreQ(R(jc[0], jc[1], "PILAR / VIGA", _a, { al: "C", meio: true, rot: -90 }), 1.0, 1.5)) fc = ic;
});
var hc = Gb.P(-0.22 * bb, fc != null ? fc : ec); Sa.texto(hc[0], hc[1], "PILAR / VIGA", _a, { al: "C", meio: true, rot: -90 });
Aa(Sa, Ua + 2, Gb.P(0, wb)[1] + 8, Va + Xa - 2, Wa - 4, zb);
}
function Ia(Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = Ta.d, Za = Sa.E.T, _a = Za.nota * 0.9, $a = Ya.secV, ab = Ta.lig.mf.pf;
var bb = i($a.d, 300), cb = i($a.bf, 100), db = i($a.tw, 6), eb = i($a.tf, 10), fb = 150, gb = Math.max(450, bb + 200);
var hb = "Posições do cálculo: " + Ya.mf.length + " mãos-francesas (" + y(Ya.mf.map(function (yb) { return yb.k + 1; })) + "), na terça a " + o(Ya.mf[0].s, 2) + " m do beiral - ver a planta de cobertura (MF1).";
var ib = Ta.lig.mf, jb = !!(ib && ib.calc);
var kb = [jb ? ib.n + " parafuso" + (ib.n > 1 ? "s " : " ") + ab.id + " - " + ib.classe + " em cada ponta; chapa de ligação # " + p(ib.chapa ? ib.chapa.t : 6.3) + " x " + (ib.chapa ? ib.chapa.b : 60) + " soldada na mesa (filete " + ib.perna + " mm, dois lados)."
: "Parafusos " + ab.id + " - " + Ta.lig.mf.classe + " nas duas pontas (valor de partida da Metálica).", hb];
kb = kb.concat(Ba(Ta.lig.mf, [{ t: "Cantoneira, chapa de ligação e solda a dimensionar: a mão-francesa trava a mesa inferior comprimida da viga.", cor: D }]));
var lb = ya(Sa, Wa - 4, kb);
function mb(yb) { var zb = 1 / yb; return { w: (2 * gb + 30) * zb + 6, h: 13 + 14 + (bb + fb + 80) * zb + 10 + lb }; }
var nb = w([5, 10, 15, 20], function (yb) { var zb = mb(yb); return zb.w <= Wa && zb.h <= Xa; }), ob = 1 / nb;
var pb = Va + T(Sa, Ua, Va, "MÃO-FRANCESA", "ESC 1:" + nb, 6);
var qb = Ca(Sa, Ua + Wa / 2, pb + 14 + (bb / 2 + fb + 20) * ob, ob);
Sa.secaoI(qb.P(0, 0)[0], qb.P(0, 0)[1], bb * ob, cb * ob, db * ob, eb * ob);
var rb = bb / 2;
qb.poli(qb.ret(-gb, rb, gb, rb + fb), "MET-PEND", true);
qb.quebra(-gb, rb + fb + 14, -gb, rb - 14); qb.quebra(gb, rb + fb + 14, gb, rb - 14);
var sb = cb / 2 + 25, tb = sb + bb + 40;
[-1, 1].forEach(function (yb) {
var zb = qb.P(yb * sb, -bb / 2 + eb / 2), Ab = qb.P(yb * tb, rb + 2), Bb = v(Ab[0] - zb[0], Ab[1] - zb[1]), Cb = (Ab[0] - zb[0]) / Bb, Db = (Ab[1] - zb[1]) / Bb;
Sa.retRot(zb[0] - Cb * 20 * ob, zb[1] - Db * 20 * ob, Cb, Db, Bb + 20 * ob, 20 * ob, "MET-PEND");
qb.poli(qb.ret(yb * cb / 2, -bb / 2, yb * (sb + 25), -bb / 2 + eb), "MET-PEND", true);
Sa.ponto(zb[0], zb[1], ab.d / 2 * ob + 0.25); Sa.ponto(Ab[0] - Cb * 30 * ob, Ab[1] - Db * 30 * ob, ab.d / 2 * ob + 0.25);
});
var ub = qb.P(sb + bb * 0.55, -bb / 2 + bb * 0.55);
Sa.chamada(ub[0] + 1.5, ub[1], ub[0] + 12, ub[1] + 12, jb ? [{ t: "MF1 - " + A(ib.perfil).replace(/X/g, " x ").replace(/^L(\d)/, "L $1").replace(/(\d)\.(\d)/g, "$1,$2") }] : [{ t: "MF1 - CANTONEIRA" }, { t: "A DIMENSIONAR", cor: D }], { h: _a });
var vb = qb.P(-gb * 0.75, rb + fb), wb = Ya.tercaInfo;
Sa.chamada(vb[0], vb[1], vb[0] + 4, vb[1] - 8, wb && wb.nome ? [{ t: "TERÇA TC1 - " + A(wb.nome) }] : [{ t: "TERÇA TC1" }, { t: "A DIMENSIONAR", cor: D }], { h: _a });
var xb = qb.P(-cb / 2, -bb * 0.3);
Sa.chamada(xb[0], xb[1], xb[0] - 18, xb[1] + 8, ["VIGA " + A(Ya.vigas[0] ? Ya.vigas[0].perfil : "")], { h: _a, dir: -1 });
Aa(Sa, Ua + 2, qb.P(0, -bb / 2 - 40)[1] + 8, Va + Xa - 2, Wa - 4, kb);
}
function Ja(Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = Ta.d, Za = Sa.E.T, _a = Ta.lig, $a = Va + T(Sa, Ua, Va, "QUADRO DAS LIGAÇÕES", null, 6) + 3;
var ab = [["1", "Placa de base", _a.bases[(Ya.tiposBase[0] || {}).marca]], ["2", "Joelho", _a.joelho], ["3", "Cumeeira", _a.cumeeira], ["4", "Clip de terça", _a.clip], ["5", "Contraventamento", _a.contravento]];
Ya.tiposBase.slice(1).forEach(function (hb) { ab.splice(1, 0, ["1", "Placa de base " + hb.marca, _a.bases[hb.marca]]); });
if (Ya.aguas !== 2) ab = ab.filter(function (hb) { return hb[1] !== "Cumeeira"; });
var bb = [{ t: "DET.", w: 11 }, { t: "LIGAÇÃO", w: 32, al: "E" }, { t: "SITUAÇÃO", w: 30 }, { t: ["APROVEI-", "TAMENTO"], w: 20 }, { t: "GOVERNA", w: Wa - 4 - 93, al: "E" }];
var cb = ab.map(function (hb) {
var ib = hb[2] || {};
return [hb[0], hb[1] + (hb[1] === "Placa de base" && Ya.tiposBase[0] ? " " + Ya.tiposBase[0].marca : ""), ib.calc ? { t: "DIMENSIONADA" } : { t: "PARTIDA", cor: D },
ib.calc && ib.razao != null ? o(ib.razao, 2) : "-", ib.calc ? k(ib.governante) : "conferir no memorial"];
});
var db = Sa.tabela(Ua + 2, $a, bb, cb, { fs: Za.tabela * 0.9, fsc: Za.tabelaCab * 0.82 });
var eb = ["Mãos-francesas: dispensadas pelo cálculo (as barras passam com a mesa comprimida destravada entre as ligações).",
"Aproveitamento = solicitação / resistência da verificação que governa (NBR 8800; placa de base pelo AISC Design Guide 1)."];
var fb = $a + db.h + 6 + Sa.textos(Ua + 2, $a + db.h + 6, eb, Za.nota * 0.9, { wmax: Wa - 4 });
var gb = _a.partida ? [{ t: H + " nas ligações marcadas como PARTIDA.", cor: D, attr: ' data-partida="1"' }] : [{ t: "Todas as ligações deste quadro foram dimensionadas pelo cálculo (ver memorial).", attr: ' data-dimensionada="1"' }];
Aa(Sa, Ua + 2, fb + 3, Va + Xa - 2, Wa - 4, gb);
}
function Ka(Sa) {
var Ta = Sa.D, Ua = Sa.geo.area, Va = 10, Wa = (Ua.w - 2 * Va - 4) / 3, Xa = (Ua.h - Va - 4) / 2;
if (!Sa.lig) { Ta.texto(Ua.x + 10, Ua.y + 20, "Regras de ligação não carregadas: sem detalhes.", Ta.E.T.titulo, { cor: D }); return { escala: "INDICADA" }; }
var Ya = [];
for (var Za = 0; Za < 6; Za++) Ya.push({ x: Ua.x + 2 + (Za % 3) * (Wa + Va), y: Ua.y + 2 + Math.floor(Za / 3) * (Xa + Va) });
Ea(Ta, Sa, Ya[0].x, Ya[0].y, Wa, Xa);
Fa(Ta, Sa, Ya[1].x, Ya[1].y, Wa, Xa, false);
Fa(Ta, Sa, Ya[2].x, Ya[2].y, Wa, Xa, Sa.d.aguas === 2 ? true : "alto");
Ga(Ta, Sa, Ya[3].x, Ya[3].y, Wa, Xa);
Ha(Ta, Sa, Ya[4].x, Ya[4].y, Wa, Xa);
if (Sa.d.mf.length) Ia(Ta, Sa, Ya[5].x, Ya[5].y, Wa, Xa); else Ja(Ta, Sa, Ya[5].x, Ya[5].y, Wa, Xa);
Ta.linha(Ua.x + 2 + Wa + Va / 2, Ua.y + 2, Ua.x + 2 + Wa + Va / 2, Ua.y + Ua.h - 2, "MET-COTA");
Ta.linha(Ua.x + 2 + 2 * Wa + 1.5 * Va, Ua.y + 2, Ua.x + 2 + 2 * Wa + 1.5 * Va, Ua.y + Ua.h - 2, "MET-COTA");
Ta.linha(Ua.x + 2, Ua.y + 2 + Xa + Va / 2, Ua.x + Ua.w - 2, Ua.y + 2 + Xa + Va / 2, "MET-COTA");
return { escala: "INDICADA" };
}
function La(Sa, Ta) {
if (!Ta) return [];
var Ua = 7850e-9, Va = [], Wa = Sa.zs.length, Xa = f(), Ya = (Xa && Xa.PADRAO && Xa.PADRAO.chapa) || "ASTM A36";
function Za(lb) { return lb && lb.calc ? "" : " (partida)"; }
function _a(lb, mb, nb, ob, pb, qb, rb) { var sb = nb * ob * pb * Ua; Va.push({ item: lb, desc: mb + Za(rb), dim: "# " + p(nb) + " x " + Math.round(ob) + " x " + Math.round(pb), mat: Ya, q: qb, pu: sb, pt: sb * qb, calc: !!(rb && rb.calc) }); }
function $a(lb, mb, nb, ob, pb, qb) { Va.push({ item: lb, desc: mb + Za(qb), dim: nb, mat: ob, q: pb, pu: null, pt: null, calc: !!(qb && qb.calc) }); }
Sa.tiposBase.forEach(function (lb) { var mb = Ta.bases[lb.marca]; _a(lb.marca, "Placa de base (" + x(lb.pecas) + ")", mb.t, mb.B, mb.N, lb.pecas.length, mb); });
var ab = Ta.joelho; _a("2", "Chapa de extremidade do joelho", ab.t, ab.W, ab.H, 2 * Wa, ab);
if (ab.enrij) _a("2", "Enrijecedor do pilar no joelho", i(ab.enrij.t, 12.5), i(ab.enrij.b, 90), Math.max(0, i(Sa.secP.d, 300) - 2 * i(Sa.secP.tf, 10)), 2 * Wa * 2 * Math.max(1, i(ab.enrij.n, 2)), ab);
if (Sa.aguas === 2) { var bb = Ta.cumeeira; _a("3", "Chapa de topo da cumeeira", bb.t, bb.W, bb.H, 2 * Wa, bb); }
var cb = Ta.clip, db = null;
if (h()) { try { var eb = h().obter(cb.cat); if (eb) db = i(eb.massa, null); } catch (lb) { db = null; } }
if (db == null) db = (cb.a + cb.b - cb.t) * cb.t * 7850e-6;
var fb = Sa.tercas.length * Wa;
Va.push({ item: "4", desc: "Clip de terça (1 por cruzamento terça x viga)" + Za(cb), dim: cb.nome + " - L = " + Math.round(cb.La), mat: Ya, q: fb, pu: db * cb.La / 1000, pt: db * cb.La / 1000 * fb, calc: !!cb.calc });
var gb = Ta.contravento;
if (Sa.cv.length) _a("5", "Chapa de apoio da porca do contraventamento", gb.t, gb.b, 2 * gb.e, 2 * Sa.cv.length, gb);
var hb = Sa.pilares.length + Sa.taps.length, ib = Sa.tiposBase.length ? Ta.bases[Sa.tiposBase[0].marca] : null;
if (ib) $a("1", "Chumbador Ø " + ib.pf.id + (ib.gancho ? " com gancho" : "") + ", porca e arruela", "ancoragem " + ib.ancoragem, ib.classe, Sa.tiposBase.reduce(function (lb, mb) { return lb + Ta.bases[mb.marca].n * mb.pecas.length; }, 0), ib);
$a("2", "Parafuso " + ab.pf.id + " com porca e arruela (joelho)", "L = " + Math.round(i(ab.L, 0)), ab.classe, ab.n * 2 * Wa, ab);
if (Sa.aguas === 2) $a("3", "Parafuso " + Ta.cumeeira.pf.id + " com porca e arruela (cumeeira)", "L = " + Math.round(i(Ta.cumeeira.L, 0)), Ta.cumeeira.classe, Ta.cumeeira.n * Wa, Ta.cumeeira);
var jb = cb.duasTercas ? null : cb.furos.length, kb = jb != null ? jb * fb : Sa.tercas.length * (Math.max(0, Wa - 2) * cb.furos.length + Math.min(2, Wa) * cb.furos.length / 2);
$a("4", "Parafuso " + cb.pf.id + " com porca e arruela (clip de terça)", "conforme a alma da terça", cb.classe, kb, cb);
if (Sa.cv.length) $a("5", (gb.biselada ? "Arruela biselada" : "Arruela") + " + porca + contraporca (pontas das barras)", "Ø " + o(gb.d, 1), "-", 2 * Sa.cv.length, gb);
void hb;
return Va;
}
function Ma(Sa) {
var Ta = Sa.D, Ua = Sa.d, Va = Sa.geo.area, Wa = Ta.E.T, Xa = Sa.lista, Ya = Va.x + 4, Za = Va.y + 2;
Za += T(Ta, Ya, Za, "LISTA DE MATERIAIS - ESTRUTURA METÁLICA", "Comprimentos pelo eixo das barras (de nó a nó); o comprimento de corte sai do detalhamento de fabricação.") + 2;
var _a = [{ t: "MARCA", w: 34 }, { t: "DESCRIÇÃO", w: 96, al: "E" }, { t: "PERFIL", w: 38 }, { t: "AÇO", w: 34 }, { t: "QUANT.", w: 16 },
{ t: ["COMPR.", "UNIT. (mm)"], w: 22 }, { t: ["COMPR.", "TOTAL (m)"], w: 22 }, { t: ["MASSA", "(kg/m)"], w: 18 }, { t: ["PESO", "UNIT. (kg)"], w: 21 }, { t: ["PESO", "TOTAL (kg)"], w: 24 }];
var $a = [], ab = null, bb = 0;
function cb() { if (ab != null && bb > 0) $a.push({ total: ["", { t: "Subtotal - " + ab.toLowerCase() }, "", "", "", "", "", "", "", { t: o(bb, 1) }] }); }
Xa.linhas.forEach(function (tb) {
if (tb.grupo !== ab) { cb(); ab = tb.grupo; bb = 0; $a.push({ titulo: tb.grupo, attr: ' data-grupo="' + n(tb.grupo) + '"' }); }
var ub = { t: "A DIMENSIONAR", cor: D };
$a.push([tb.marca, tb.desc, tb.perfil ? A(tb.perfil) : ub, tb.aco || "-", String(tb.qtd), tb.L != null ? t(tb.L) : "-", tb.L != null ? o(tb.L * tb.qtd, 2) : "-",
tb.massa != null ? o(tb.massa, 2) : "-", tb.pesoUnit != null ? o(tb.pesoUnit, 1) : "-",
tb.pesoTotal != null ? { t: o(tb.pesoTotal, 1), attr: ' data-peso' + (tb.fora ? "-barra" : (tb.grupo === "TERÇAS" || tb.grupo === "TRAVESSAS" ? "-sec" : "")) + '="' + (Math.round(tb.pesoTotal * 1000) / 1000) + '"' } : "-"]);
if (tb.pesoTotal != null) bb += tb.pesoTotal;
});
cb();
var db = Ta.tabela(Ya, Za, _a, $a, {});
var eb = La(Ua, Sa.lig), fb = Za + db.h + 12, gb = 0;
if (eb.length) {
var hb = eb.every(function (tb) { return tb.calc; });
fb += T(Ta, Ya, fb, "LIGAÇÕES - QUANTITATIVO" + (hb ? "" : " (DIMENSIONADAS E DE PARTIDA)"), null) + 1;
var ib = [{ t: "DET.", w: 14 }, { t: "PEÇA", w: 110, al: "E" }, { t: "DIMENSÕES (mm)", w: 56 }, { t: "MATERIAL", w: 44 }, { t: "QUANT.", w: 18 }, { t: ["PESO", "UNIT. (kg)"], w: 22 }, { t: ["PESO", "TOTAL (kg)"], w: 24 }];
var jb = eb.map(function (tb) { if (tb.pt != null) gb += tb.pt; return [tb.item, tb.desc, tb.dim, tb.mat, String(tb.q), tb.pu != null ? o(tb.pu, 2) : "-", tb.pt != null ? o(tb.pt, 1) : "-"]; });
jb.push({ total: ["", { t: "Total das chapas e clips" }, "", "", "", "", { t: o(gb, 1), attr: ' data-peso-ligacoes="' + (Math.round(gb * 10) / 10) + '"' }] });
var kb = Ta.tabela(Ya, fb, ib, jb, {});
Ta.texto(Ya, fb + kb.h + 2 + Wa.nota * 0.76, hb ? "Ligações dimensionadas pelo cálculo (DET. = nº do detalhe na folha 05); quantidades pelo número de pórticos, terças e barras." : H + " nos itens marcados (partida); DET. = nº do detalhe na folha 05.", Wa.nota * 0.92, { cor: hb ? null : D });
}
var lb = Ya + db.w + 16, mb = Va.y + 2, nb = Va.x + Va.w - lb;
mb += T(Ta, lb, mb, "RESUMO POR AÇO", null) + 1;
var ob = Xa.ordemAco.map(function (tb) { return [tb, { t: o(Xa.porAco[tb], 1), attr: ' data-resumo-aco="' + n(tb) + '"' }]; });
ob.push({ total: [{ t: "TOTAL" }, { t: o(Xa.total, 1), attr: ' data-peso-total="' + (Math.round(Xa.total * 1000) / 1000) + '"' }] });
var pb = Ta.tabela(lb, mb, [{ t: "AÇO", w: 46 }, { t: "PESO (kg)", w: 28 }], ob);
mb += pb.h + 9;
mb += T(Ta, lb, mb, "TOTAIS", null) + 1;
var qb = [
{ t: "Estrutura principal e contraventamento: " + o(Xa.principal, 1) + " kg (" + o(Xa.taxa, 2) + " kg/m²).", attr: ' data-peso-principal="' + (Math.round(Xa.principal * 1000) / 1000) + '" data-taxa="' + o(Xa.taxa, 2) + '"' },
Xa.secundarias > 0 ? { t: "Terças e travessas (NBR 14762): " + o(Xa.secundarias, 1) + " kg.", attr: ' data-peso-secundarias="' + (Math.round(Xa.secundarias * 1000) / 1000) + '"' } : "",
"Total da estrutura: " + o(Xa.total, 1) + " kg (" + o(Xa.taxaTotal, 2) + " kg/m²); área coberta (projeção) " + o(Xa.area, 2) + " m².",
Xa.barras > 0 ? { t: "Correntes e tirantes (barras redondas do cálculo das terças e travessas): " + o(Xa.barras, 1) + " kg - fora do total da estrutura.", attr: ' data-peso-barras="' + (Math.round(Xa.barras * 1000) / 1000) + '"' } : "",
"",
"Ligações: premissa do cálculo " + o(Xa.acrescimo * 100, 0) + " % = " + o(Xa.ligacoes, 0) + " kg" + (gb > 0 ? "; chapas e clips do quadro = " + o(gb, 0) + " kg." : "."),
"Total estimado com " + (Xa.barras > 0 ? "correntes, tirantes e " : "") + "ligações: " + o(Xa.total + Xa.barras + Math.max(Xa.ligacoes, gb), 0) + " kg (" + o((Xa.total + Xa.barras + Math.max(Xa.ligacoes, gb)) / Xa.area, 2) + " kg/m²)."
];
var rb = Xa.linhas.filter(function (tb) { return tb.pendente; });
if (rb.length) qb.push({ t: "Não incluídos no peso (a dimensionar): " + rb.map(function (tb) { return tb.marca; }).filter(function (tb, ub, vb) { return vb.indexOf(tb) === ub; }).join(", ") + ".", cor: D });
var sb = Sa.r && Sa.r.pesoSecundarias != null ? i(Sa.r.pesoSecundarias, 0) : null;
if (sb != null && Xa.secundarias > 0 && Math.abs(Xa.secundarias - sb) > 0.5)
qb.push({ t: "Terças e travessas: a lista (peças desenhadas) soma " + o(Xa.secundarias, 1) + " kg e o cálculo informa " + o(sb, 1) + " kg - conferir antes de emitir [PENDENTE].", cor: D, attr: ' data-diferenca-secundarias="1"' });
Ta.textos(lb, mb, qb, Wa.nota, { wmax: Math.max(60, nb - 4) });
return { escala: "SEM ESCALA" };
}
function Na() { var Sa = new Date(); return u(Sa.getDate()) + "/" + u(Sa.getMonth() + 1) + "/" + Sa.getFullYear(); }
function Oa(Sa, Ta) {
Ta = Ta || {};
var Ua = [];
if (!Sa || !Sa.ok || !Sa.modelo || !Sa.modelo.layout || !Sa.modelo.modelo) return { ok: false, folhas: [], avisos: [(Sa && Sa.motivo) || "Resultado do cálculo vazio ou com erro: não há pranchas para gerar."] };
var Va = d();
if (!Va || !Va.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js) não carregado."] };
var Wa = J(Ta.padrao), Xa = V(Sa, Ua);
if (!Xa.pilares.length || !(Xa.vao > 0) || !(Xa.Lt > 0)) return { ok: false, folhas: [], avisos: ["Modelo sem pilares ou sem geometria: não há pranchas para gerar."] };
var Ya = W(Xa, Sa, Ua), Za = X(Sa, Xa), _a = Z(Xa, Sa, Ua), $a = Y(Sa);
var ab = !$a.some(function (tb) { return tb.vento; });
if (ab) Ua.push("O resultado não traz casos de vento: o quadro de cargas na fundação sai só com " + $a.map(function (tb) { return tb.id; }).join(", ") + " (refazer o cálculo com o vento antes de emitir).");
var bb = [];
if (!Xa.perfilTerca) bb.push("terças");
if ((Xa.travE.length || Xa.travD.length) && !Xa.trvLat) bb.push("travessas laterais (o modelo tem travessa nas laterais, o resultado não traz r.travessas.lateral)");
if ((Xa.travF.length || Xa.travB.length) && !Xa.trvOit) bb.push("travessas do oitão");
if (bb.length) Ua.push("Sem perfil no resultado: " + bb.join("; ") + " - saem como 'a dimensionar', em vermelho.");
if (Ya && Ya.partida) Ua.push(Ya.partida + " ligação(ões) sem dimensionamento no resultado: saem com as dimensões de partida da Metálica e a nota 'conferir no memorial'.");
if (Xa.mf.length) Ua.push("Mãos-francesas: posições do cálculo; perfil e ligação a dimensionar (detalhe 6 com valores de partida).");
if (!Xa.correntes) Ua.push("Correntes de terça: posição de referência a meio vão (pendência); diâmetro a definir no dimensionamento das terças.");
else if ((Xa.correntes.linhas > 0 && !Xa.ltCR) || (Xa.tirLat.length && !Xa.ltTR1) || (Xa.tirOit.length && !Xa.ltTR2)) Ua.push("Correntes das terças e tirantes das travessas: posições do cálculo; o diâmetro não vem no resultado (pendente, em vermelho).");
if (Sa.aprovado === false) Ua.push("O cálculo não está aprovado (" + i(Sa.falhas, 0) + " falha(s)): as pranchas saem com a nota 'NÃO EMITIR'.");
var cb = Va.FORMATOS[Ta.formato] ? Ta.formato : "A1", db = Va.geometria(cb, "paisagem", "RA");
if (cb !== "A1" && cb !== "A0") Ua.push("Formato " + cb + ": as pranchas da metálica foram conferidas em A1 e A0; em folha menor, detalhes e quadros podem não caber - conferir ou usar A1.");
var eb = k(Ta.codigo).trim() || "EST-MET", fb = (k(Ta.revisao).trim() || "R00").toUpperCase(), gb = k(Ta.data).trim() || Na();
var hb = [
{ id: "locacao", titulo: I.folhas[0], fn: ta },
{ id: "cobertura", titulo: I.folhas[1], fn: ua },
{ id: "porticos", titulo: I.folhas[2], fn: va },
{ id: "elevacoes", titulo: I.folhas[3], fn: wa },
{ id: "detalhes", titulo: I.folhas[4], fn: Ka },
{ id: "materiais", titulo: I.folhas[5], fn: Ma }
];
var ib = { d: Xa, r: Sa, E: Wa, geo: db, lig: Ya, esf: Za, lista: _a, casos: $a, semVento: ab, op: Ta, rev: fb, avisos: Ua };
var jb = [];
function kb(tb, ub) { var vb = {}; Object.keys(ib).forEach(function (wb) { vb[wb] = ib[wb]; }); vb.D = tb; vb.n = ub; return vb; }
function lb(tb, ub, vb, wb) { Ua.push("Folha " + ub + " (" + vb + "): " + (wb && wb.message ? wb.message : String(wb))); tb.texto(db.area.x + 10, db.area.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", Wa.T.titulo, { cor: D }); }
hb.forEach(function (tb, ub) {
var vb = new N(Wa, Ta.depurar ? [] : null), wb = kb(vb, ub + 1), xb = {};
try { xb = tb.fn(wb) || {}; } catch (yb) { lb(vb, u(ub + 1), tb.titulo, yb); }
jb.push({ def: tb, D: vb, escala: xb.escala || "INDICADA", rotulo: u(ub + 1) });
j(xb.extras).forEach(function (yb) {
var zb = new N(Wa, Ta.depurar ? [] : null), Ab = kb(zb, ub + 1), Bb = {}, Cb = u(ub + 1) + yb.sufixo;
try { Bb = yb.desenhar(Ab) || {}; } catch (Db) { lb(zb, Cb, yb.titulo, Db); }
jb.push({ def: { id: yb.id, titulo: yb.titulo }, D: zb, escala: Bb.escala || "SEM ESCALA", rotulo: Cb });
});
});
var mb = Ta.empresa, nb = mb && typeof mb === "object" ? mb : null;
var ob = fb.replace(/^R/i, "") || "00";
var pb = Va.normalizar({ id: "acopranchas", nome: "Estrutura metálica - projeto executivo", formato: cb, orientacao: "paisagem", origem: "metalica",
carimbo: { modelo: "RA", empresa: nb ? "" : k(mb), responsavel: k(Ta.responsavel), registro: k(Ta.registro), titulo: k(Ta.tituloProfissional),
obra: k(Ta.obra), proprietario: k(Ta.proprietario), contratante: k(Ta.contratante), local: k(Ta.local),
codigo: eb, data: gb, revisoes: [[ob, k(Ta.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO EXECUTIVO", gb]] },
folhas: jb.map(function (tb, ub) { return { id: tb.def.id, n: ub + 1, conteudo: tb.def.titulo, escala: tb.escala, numero: eb + " " + fb }; }) });
var qb = hb.length;
var rb = $(ib);
var sb = jb.map(function (tb, ub) {
var vb = tb.D, wb = pb.folhas[ub], xb = db.papel.w, yb = db.papel.h, zb = db.moldura;
var Ab = vb.svg();
var Bb = new N(Wa, null);
Bb.ret(zb.x, zb.y, zb.w, zb.h, "MET-MOLDURA");
if (!aa(Bb, db, rb) && ub === 0) Ua.push("As notas não cabem na coluna da direita com a letra mínima do padrão: conferir.");
da(Bb, pb, wb, db, nb, Ta.logo || null, tb.rotulo + "/" + u(qb));
var Cb = eb + "-" + tb.rotulo;
var Db = '<svg xmlns="http://www.w3.org/2000/svg" width="' + m(xb) + 'mm" height="' + m(yb) + 'mm" viewBox="0 0 ' + m(xb) + " " + m(yb) + '" font-family="' + G + '" data-folha="' + tb.def.id + '" data-numero="' + n(Cb) + '">' +
"<title>" + n(Cb + " - " + tb.def.titulo + " - " + fb) + "</title>" +
'<rect x="0" y="0" width="' + m(xb) + '" height="' + m(yb) + '" fill="#fff"/>' + '<g data-corpo="1">' + Ab + "</g>" + Bb.svg() + "</svg>";
var Eb = { id: tb.def.id, rotulo: tb.rotulo, numero: Cb, titulo: tb.def.titulo, formato: cb, escala: tb.escala, svg: Db };
Eb.dxf = { familia: "metalica", pr: pb, folha: wb, geo: db, empresa: nb, rotulo: tb.rotulo + "/" + u(qb), logo: !!Ta.logo, padrao: Ta.padrao || null,
camadas: I.camadas, tituloH: Wa.T.titulo, codigo: eb };
if (Ta.depurar) Eb.caixasTexto = vb.caixas;
return Eb;
});
sb.forEach(function (tb) { if (/NaN|undefined/.test(tb.svg)) Ua.push("Folha " + tb.numero + ": há valor inválido (NaN/undefined) no desenho."); });
return { ok: true, folhas: sb, avisos: Ua };
}
function Pa(Sa, Ta, Ua) {
var Va = [Sa, Ta];
for (var Wa = 0; Wa < 2; Wa++) {
var Xa = Va[Wa];
for (var Ya = 0; Ya < Xa.length; Ya++) {
var Za = Xa[Ya], _a = Xa[(Ya + 1) % Xa.length], $a = -(_a[1] - Za[1]), ab = _a[0] - Za[0], bb = v($a, ab);
if (bb < 1e-9) continue; $a /= bb; ab /= bb;
var cb = Infinity, db = -Infinity, eb = Infinity, fb = -Infinity;
Sa.forEach(function (gb) { var hb = gb[0] * $a + gb[1] * ab; if (hb < cb) cb = hb; if (hb > db) db = hb; });
Ta.forEach(function (gb) { var hb = gb[0] * $a + gb[1] * ab; if (hb < eb) eb = hb; if (hb > fb) fb = hb; });
if (db - Ua <= eb || fb - Ua <= cb) return false;
}
}
return true;
}
function Qa(Sa, Ta) {
Ta = Ta == null ? 0.15 : Ta;
var Ua = [];
for (var Va = 0; Va < Sa.length; Va++) for (var Wa = Va + 1; Wa < Sa.length; Wa++) if (Pa(Sa[Va].p, Sa[Wa].p, Ta)) Ua.push([Sa[Va].s, Sa[Wa].s]);
return Ua;
}
var Ra = { PADRAO_ACO: I, gerar: Oa, largTexto: L, sobreposicoes: Qa,
extrair: V, ligacoes: W, esforcos: X, listaMateriais: Z, casosReacao: Y,
Desenho: N, dentroCaixa: S, estilo: J, carimbo: da, tituloVista: T, quebrar: M, espChapa: p, FONTE: G, VERMELHO: D,
colunaNotas: aa };
a.AcoPranchas = Ra;
if (typeof module !== "undefined" && module.exports) module.exports = Ra;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
