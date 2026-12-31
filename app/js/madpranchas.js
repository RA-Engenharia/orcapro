/*RA:94f9195ece446235699fcb08a1e80f2f:715faf81b97a869bec13f7ce8f59f3d2*/
(function (a) {
"use strict";
function b(Ia, Ja) {
if (!Ja || !Ja.pecas) return Ja;
var Ka = {};
((Ia && Ia.pecas) || []).forEach(function (Ma) { if (Ma && Ma.decisaoRT) Ka[Ma.id] = Ma; });
if (!Object.keys(Ka).length) return Ja;
var La = {}; Object.keys(Ja).forEach(function (Ma) { La[Ma] = Ja[Ma]; });
La.pecas = Ja.pecas.map(function (Ma) {
var Na = Ka[Ma.id]; if (!Na) return Ma;
var Oa = {}; Object.keys(Ma).forEach(function (Pa) { Oa[Pa] = Ma[Pa]; });
Oa.secao_cm = Na.secao_cm; Oa.extensoes_m = Na.extensoes_m || Ma.extensoes_m; Oa.volume_m3 = Na.volume_m3; Oa.decisaoRT = Na.decisaoRT;
if (Na.especie === "tatajuba") { Oa.especie = "Tatajuba (Bagassa guianensis)"; Oa.material = "Madeira Tatajuba (Bagassa guianensis) — DEFINIÇÃO RA 12/10/2026"; }
if (Na.especie === "itauba") { Oa.especie = "Itaúba (Mezilaurus itauba)"; Oa.material = "Madeira Itaúba (Mezilaurus itauba) — DEFINIÇÃO RA 12/10/2026"; }
return Oa;
});
return La;
}
function c(Ia, Ja) {
if (a[Ia]) return a[Ia];
if (typeof require === "function") { try { return require(Ja); } catch (Ka) { } }
return null;
}
function d() { return c("Prancha", "./prancha.js"); }
function e() { return c("PadraoDet", "./padraodet.js"); }
function f() { return c("AcoPranchas", "./acopranchas.js"); }
function g() { return c("MadMateriais", "./madmateriais.js"); }
function h() { return c("MadCatalogo", "./madcatalogo.js"); }
function i(Ia, Ja) { if (Ia == null || Ia === "") return Ja; var Ka = Number(Ia); return isFinite(Ka) ? Ka : Ja; }
function j(Ia) { return Array.isArray(Ia) ? Ia : []; }
function k(Ia) { return Ia == null ? "" : String(Ia); }
function l(Ia) { return (typeof Ia === "number" && isFinite(Ia)) ? String(Math.round(Ia * 1000) / 1000) : "NaN"; }
function m(Ia) { return k(Ia).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function n(Ia, Ja) {
if (Ia == null || !isFinite(Ia)) return "-";
Ja = Ja == null ? 2 : Ja;
var Ka = (Math.round(Ia * Math.pow(10, Ja)) / Math.pow(10, Ja)).toFixed(Ja), La = Ka.charAt(0) === "-";
if (La) Ka = Ka.slice(1);
if (/^0(\.0*)?$/.test(Ka)) La = false;
var Ma = Ka.split("."), Na = Ma[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (La ? "-" : "") + Na + (Ma[1] ? "," + Ma[1] : "");
}
function o(Ia) { return String(Math.round(Ia * 100)); }
function p(Ia) { var Ja = Math.round(Ia * 1000) / 10; return Math.abs(Ja - Math.round(Ja)) < 1e-6 ? String(Math.round(Ja)) : n(Ja, 1); }
function q(Ia) { return (Ia > 0.0005 ? "+" : (Ia < -0.0005 ? "" : "±")) + n(Ia, 2) + "m"; }
function r(Ia) { return ("0" + Ia).slice(-2); }
function s(Ia, Ja) { return Math.sqrt(Ia * Ia + Ja * Ja); }
function t(Ia, Ja) { return String(Ia).localeCompare(String(Ja), "pt-BR", { numeric: true }); }
function u(Ia, Ja) { for (var Ka = 0; Ka < Ia.length; Ka++) if (Ja(Ia[Ka])) return Ia[Ka]; return Ia[Ia.length - 1]; }
function v(Ia, Ja) { return [Ia[0] - Ja[0], Ia[1] - Ja[1], Ia[2] - Ja[2]]; }
function w(Ia, Ja) { return [Ia[0] + Ja[0], Ia[1] + Ja[1], Ia[2] + Ja[2]]; }
function x(Ia, Ja) { return [Ia[0] * Ja, Ia[1] * Ja, Ia[2] * Ja]; }
function y(Ia, Ja) { return Ia[0] * Ja[0] + Ia[1] * Ja[1] + Ia[2] * Ja[2]; }
function z(Ia, Ja) { return [Ia[1] * Ja[2] - Ia[2] * Ja[1], Ia[2] * Ja[0] - Ia[0] * Ja[2], Ia[0] * Ja[1] - Ia[1] * Ja[0]]; }
function A(Ia) { var Ja = Math.sqrt(y(Ia, Ia)); return Ja > 1e-12 ? x(Ia, 1 / Ja) : [0, 0, 0]; }
function B(Ia) { return Ia ? Ia[0] + "x" + Ia[1] : "-"; }
var C = "#000", D = "#c00000", E = "#7f7f7f", F = "#a6a6a6";
var G = "RomanS, ISOCPEUR, Arial, Helvetica, sans-serif";
var H = {
versao: "2.4", data: "12/10/2026",
cotas: { unidade: "cm", niveis: "m (2 casas, z = 0 no piso acabado)", terminal: "traço oblíquo curto",
porque: "a madeira serrada é especificada e comprada em centímetros (5x10, 12x16, 7x20) e a emissão aprovada PROJ-EST R03 cotou em cm; ferragem e furação em mm no texto da ligação" },
camadas: {
"MAD-CORTE": "EST-FORMA-CORTE", "MAD-PRINCIPAL": "EST-ARM-ESTRIBO", "MAD-PECA": "EST-FORMA-VISTA", "MAD-PAINEL": "EST-LINHA-FINA",
"MAD-FERRAGEM": "EST-ARM-LONG-ELEV", "MAD-OCULTA": "EST-OCULTA", "MAD-FINA": "EST-LINHA-FINA", "MAD-COTA": "EST-COTA", "MAD-EIXO": "EST-EIXO",
"MAD-HACHURA": "EST-HACHURA", "MAD-CONTEXTO": "EST-CONTEXTO", "MAD-TABELA": "EST-TABELA", "MAD-TITULO": "EST-TITULO"
},
escalas: { planta: [25, 50, 75, 100], elevacao: [20, 25, 50], detalhe: [5, 10, 20], cortePiso: [5, 10, 20], paginacao: [50, 100, 125] },
folhas: ["LOCAÇÃO DOS PILARETES E PÉ DOS PILARES - CARGAS NA FUNDAÇÃO", "VIGAMENTO DO PISO SECO, PAINEL WALL E CAMADAS DO PISO",
"PLANTA DA COBERTURA INFERIOR", "PLANTA DA COBERTURA SUPERIOR E VIDRO", "PAINÉIS DE WOOD FRAME - ELEVAÇÕES", "PILARES COMPOSTOS",
"DETALHES TÍPICOS DAS LIGAÇÕES", "LISTA DE MATERIAIS", "ROMANEIO DE CORTE"],
zonasPiso: { terrazzo: "SALÃO", banheiro: "SANITÁRIOS", externo: "ÁREA EXTERNA", ducha: "DUCHA" },
zonaCalculo: { terrazzo: "quiosque", banheiro: "quiosque", externo: "externa", ducha: "ducha" },
marcaPeca: "{marca} - {espécie} {b}x{h} x {comprimento cm}",
painelWallReserva: { L: 2.5, b: 1.2, fonte: "Painel Wall 40 mm 2,50 x 1,20 m (ficha do fabricante)" }
};
var I = { "EST-FORMA-CORTE": [0.5], "EST-ARM-ESTRIBO": [0.35], "EST-FORMA-VISTA": [0.25], "EST-OCULTA": [0.18, "3 1.5"], "EST-ARM-LONG-ELEV": [0.35],
"EST-LINHA-FINA": [0.18], "EST-COTA": [0.13], "EST-EIXO": [0.13, "9.6 1.6 0.4 1.6"], "EST-HACHURA": [0.09], "EST-CONTEXTO": [0.13], "EST-TABELA": [0.25], "EST-TITULO": [0.35] };
var J = { titulo_desenho: 4.2, escala_sob_titulo: 3, cota: 2.5, nota: 2.5, tabela: 2.5, tabela_cabecalho: 3.1, balao_eixo: 3, notacao_estribo_trecho: 2.1,
nome_apoio: 3.2, notacao_barra: 2.5, nivel: 3.8, titulo_quadro: 7.5, letra_corte: 3.4 };
function K(Ia) {
var Ja = e(), Ka = null;
try { Ka = Ja ? Ja.normPadrao(Ia || Ja.padraoRA()) : null; } catch (Oa) { Ka = null; }
var La = {};
Object.keys(H.camadas).forEach(function (Oa) {
var Pa = H.camadas[Oa], Qa = null;
if (Ja && Ka) { try { Qa = Ja.linhaDe(Ka, Pa); } catch (Sa) { Qa = null; } }
var Ra = I[Pa] || [0.25];
La[Oa] = { mm: Qa ? Qa.mm : Ra[0], dash: Qa ? Qa.dash : (Ra[1] || null) };
});
La["MAD-CONTEXTO"].cor = E; La["MAD-HACHURA"].cor = F;
La["MAD-MOLDURA"] = { mm: 0.5, dash: null };
La["MAD-PEND"] = { mm: Math.max(0.25, La["MAD-PECA"].mm), dash: null, cor: D };
La["MAD-PENDT"] = { mm: La["MAD-OCULTA"].mm, dash: La["MAD-OCULTA"].dash || "3 1.5", cor: D };
var Ma = (Ka && Ka.textos && Ka.textos.alturas_plotadas_mm) || J;
function Na(Oa) { return i(Ma[Oa], J[Oa]); }
return {
camadas: La,
T: { titulo: Na("titulo_desenho"), escala: Na("escala_sob_titulo"), cota: Na("cota"), nota: Na("nota"), tabela: Na("tabela"), tabelaCab: Na("tabela_cabecalho"),
eixo: Na("balao_eixo"), marca: Na("notacao_barra"), marcaDensa: Na("notacao_estribo_trecho"), pilar: Na("nome_apoio"), nivel: Math.min(Na("nivel"), Na("cota") * 1.2),
quadro: Na("titulo_quadro"), detalhe: Na("letra_corte"), minimo: Na("notacao_estribo_trecho") },
padraoVersao: Ka ? k(Ka.versao) : ""
};
}
function L(Ia, Ja) { var Ka = f(); if (Ka && Ka.largTexto) return Ka.largTexto(Ia, Ja); return k(Ia).length * 0.75 * Ja; }
function M(Ia, Ja, Ka) {
var La = k(Ia).split(/\s+/), Ma = [], Na = "";
La.forEach(function (Oa) { if (!Oa) return; var Pa = Na ? Na + " " + Oa : Oa; if (Na && L(Pa, Ja) > Ka) { Ma.push(Na); Na = Oa; } else Na = Pa; });
if (Na) Ma.push(Na);
return Ma;
}
function N(Ia) { return Ia.replace(/[—–]/g, "-").replace(/×/g, "x").replace(/·/g, ".").replace(/≥/g, ">=").replace(/≤/g, "<=").replace(/→/g, "->").replace(/³/g, "3").replace(/²/g, "2").replace(/[“”]/g, "\"").replace(/η/g, "eta").replace(/Σ/g, "soma ").replace(/β/g, "beta").replace(/α/g, "alfa").replace(/γ/g, "gama").replace(/ρ/g, "rho").replace(/ψ/g, "psi").replace(/⊥/g, "perp.").replace(/θ/g, "teta"); }
var O = 8;
function Q(Ia, Ja) { this.E = Ia; this.s = []; this.caixas = Ja || null; this.sg = []; this.tb = []; this.gS = {}; this.gT = {}; this.marca = 0; this.mS = []; this.mT = []; }
var R = Q.prototype;
R._cel = function (Ia, Ja, Ka) {
var La = Math.floor(Ja[0] / O), Ma = Math.floor(Ja[2] / O), Na = Math.floor(Ja[1] / O), Oa = Math.floor(Ja[3] / O);
if (Ma - La > 200) Ma = La + 200; if (Oa - Na > 200) Oa = Na + 200;
for (var Pa = La; Pa <= Ma; Pa++) for (var Qa = Na; Qa <= Oa; Qa++) { var Ra = Pa + "," + Qa; (Ia[Ra] = Ia[Ra] || []).push(Ka); }
};
R._cands = function (Ia, Ja, Ka) {
var La = [], Ma = Math.floor(Ja[0] / O), Na = Math.floor(Ja[2] / O), Oa = Math.floor(Ja[1] / O), Pa = Math.floor(Ja[3] / O);
this.marca++;
for (var Qa = Ma; Qa <= Na; Qa++) for (var Ra = Oa; Ra <= Pa; Ra++) { var Sa = Ia[Qa + "," + Ra]; if (!Sa) continue; for (var Ta = 0; Ta < Sa.length; Ta++) { var Ua = Sa[Ta]; if (Ka[Ua] !== this.marca) { Ka[Ua] = this.marca; La.push(Ua); } } }
return La;
};
R.add = function (Ia) { this.s.push(Ia); };
R.estilo = function (Ia, Ja) {
var Ka = this.E.camadas[Ia] || this.E.camadas["MAD-FINA"];
return (/^MAD-/.test(Ia) ? ' data-cam="' + (this.E.camadas[Ia] ? Ia : "MAD-FINA") + '"' : "") + ' stroke="' + (Ka.cor || C) + '" stroke-width="' + l(Ka.mm) + '"' + (Ka.dash ? ' stroke-dasharray="' + Ka.dash + '"' : "") + ' stroke-linecap="round" stroke-linejoin="round"' + (Ja || "");
};
R.seg = function (Ia, Ja, Ka, La) { var Ma = this.sg.length; this.sg.push([Ia, Ja, Ka, La]); this._cel(this.gS, [Math.min(Ia, Ka), Math.min(Ja, La), Math.max(Ia, Ka), Math.max(Ja, La)], Ma); };
R.traco = function (Ia, Ja) { for (var Ka = 0; Ka + 1 < Ia.length; Ka++) this.seg(Ia[Ka][0], Ia[Ka][1], Ia[Ka + 1][0], Ia[Ka + 1][1]); if (Ja && Ia.length > 2) this.seg(Ia[Ia.length - 1][0], Ia[Ia.length - 1][1], Ia[0][0], Ia[0][1]); };
R.linha = function (Ia, Ja, Ka, La, Ma, Na) {
this.seg(Ia, Ja, Ka, La);
this.s.push('<line x1="' + l(Ia) + '" y1="' + l(Ja) + '" x2="' + l(Ka) + '" y2="' + l(La) + '"' + this.estilo(Ma, Na) + "/>");
};
function S(Ia) { return Ia.map(function (Ja) { return l(Ja[0]) + "," + l(Ja[1]); }).join(" "); }
R.poli = function (Ia, Ja, Ka, La) { this.traco(Ia, Ka); this.s.push("<" + (Ka ? "polygon" : "polyline") + ' points="' + S(Ia) + '" fill="none"' + this.estilo(Ja, La) + "/>"); };
R.ret = function (Ia, Ja, Ka, La, Ma, Na) {
if (Ka < 0) { Ia += Ka; Ka = -Ka; } if (La < 0) { Ja += La; La = -La; }
this.traco([[Ia, Ja], [Ia + Ka, Ja], [Ia + Ka, Ja + La], [Ia, Ja + La]], true);
this.s.push('<rect x="' + l(Ia) + '" y="' + l(Ja) + '" width="' + l(Ka) + '" height="' + l(La) + '" fill="none"' + this.estilo(Ma, Na) + "/>");
};
R.fundo = function (Ia, Ja) { this.s.push('<polygon points="' + S(Ia) + '" fill="' + (Ja || "#fff") + '" stroke="none"/>'); };
R.circ = function (Ia, Ja, Ka, La, Ma) { var Na = []; for (var Oa = 0; Oa < 16; Oa++) Na.push([Ia + Ka * Math.cos(Oa * Math.PI / 8), Ja + Ka * Math.sin(Oa * Math.PI / 8)]); this.traco(Na, true); this.s.push('<circle cx="' + l(Ia) + '" cy="' + l(Ja) + '" r="' + l(Ka) + '" fill="none"' + this.estilo(La, Ma) + "/>"); };
R.cheio = function (Ia, Ja, Ka) { this.traco(Ia, true); this.s.push('<polygon points="' + S(Ia) + '" fill="' + (Ja || C) + '" stroke="none"' + (Ka || "") + "/>"); };
R.ponto = function (Ia, Ja, Ka, La) { this.s.push('<circle cx="' + l(Ia) + '" cy="' + l(Ja) + '" r="' + l(Ka) + '" fill="' + (La || C) + '" stroke="none"/>'); };
function T(Ia, Ja, Ka, La, Ma) {
Ma = Ma || {};
var Na = Ma.al || "E", Oa = L(N(k(Ka)), La), Pa = Ma.meio ? Ja + 0.37 * La : Ja, Qa = (Ma.rot || 0) * Math.PI / 180, Ra = Math.cos(Qa), Sa = Math.sin(Qa);
var Ta = Na === "C" ? -Oa / 2 : (Na === "D" ? -Oa : 0);
return [[Ta, -0.76 * La], [Ta + Oa, -0.76 * La], [Ta + Oa, 0.18 * La], [Ta, 0.18 * La]].map(function (Ua) { return [Ia + Ua[0] * Ra - Ua[1] * Sa, Pa + Ua[0] * Sa + Ua[1] * Ra]; });
}
function U(Ia) { var Ja = Ia.map(function (La) { return La[0]; }), Ka = Ia.map(function (La) { return La[1]; }); return [Math.min.apply(null, Ja), Math.min.apply(null, Ka), Math.max.apply(null, Ja), Math.max.apply(null, Ka)]; }
function V(Ia, Ja) {
var Ka = 0, La = 1, Ma = Ia[2] - Ia[0], Na = Ia[3] - Ia[1], Oa = [-Ma, Ma, -Na, Na], Pa = [Ia[0] - Ja[0], Ja[2] - Ia[0], Ia[1] - Ja[1], Ja[3] - Ia[1]];
for (var Qa = 0; Qa < 4; Qa++) {
if (Math.abs(Oa[Qa]) < 1e-12) { if (Pa[Qa] < 0) return null; continue; }
var Ra = Pa[Qa] / Oa[Qa]; if (Oa[Qa] < 0) { if (Ra > La) return null; if (Ra > Ka) Ka = Ra; } else { if (Ra < Ka) return null; if (Ra < La) La = Ra; }
}
return La - Ka > 1e-9 ? [Ka, La] : null;
}
function W(Ia, Ja, Ka) {
var La = [Ia, Ja];
for (var Ma = 0; Ma < 2; Ma++) {
var Na = La[Ma];
for (var Oa = 0; Oa < Na.length; Oa++) {
var Pa = Na[Oa], Qa = Na[(Oa + 1) % Na.length], Ra = -(Qa[1] - Pa[1]), Sa = Qa[0] - Pa[0], Ta = s(Ra, Sa);
if (Ta < 1e-9) continue; Ra /= Ta; Sa /= Ta;
var Ua = Infinity, Va = -Infinity, Wa = Infinity, Xa = -Infinity;
Ia.forEach(function (Ya) { var Za = Ya[0] * Ra + Ya[1] * Sa; if (Za < Ua) Ua = Za; if (Za > Va) Va = Za; });
Ja.forEach(function (Ya) { var Za = Ya[0] * Ra + Ya[1] * Sa; if (Za < Wa) Wa = Za; if (Za > Xa) Xa = Za; });
if (Va + Ka <= Wa || Xa + Ka <= Ua) return false;
}
}
return true;
}
R.livreQ = function (Ia, Ja) { return this.cruzaQ(Ia, Ja, true) === 0; };
R.cruzaQ = function (Ia, Ja, Ka) {
Ja = Ja == null ? 0.4 : Ja; var La = 0;
var Ma = U(Ia), Na = [Ma[0] - Ja, Ma[1] - Ja, Ma[2] + Ja, Ma[3] + Ja], Oa = this;
var Pa = Ia[0], Qa = Ia[1][0] - Pa[0], Ra = Ia[1][1] - Pa[1], Sa = Ia[3][0] - Pa[0], Ta = Ia[3][1] - Pa[1], Ua = s(Qa, Ra), Va = s(Sa, Ta);
if (Ua < 1e-9 || Va < 1e-9) return 0;
var Wa = [-Ja, -Ja, Ua + Ja, Va + Ja];
function Xa(eb, fb) { var gb = eb - Pa[0], hb = fb - Pa[1]; return [(gb * Qa + hb * Ra) / Ua, (gb * Sa + hb * Ta) / Va]; }
var Ya = this._cands(this.gT, Na, this.mT);
var Za = [[-Ja, -Ja], [Ua + Ja, -Ja], [Ua + Ja, Va + Ja], [-Ja, Va + Ja]].map(function (eb) { return [Pa[0] + eb[0] * Qa / Ua + eb[1] * Sa / Va, Pa[1] + eb[0] * Ra / Ua + eb[1] * Ta / Va]; });
for (var _a = 0; _a < Ya.length; _a++) if (W(Za, Oa.tb[Ya[_a]], 0)) return 99;
var $a = this._cands(this.gS, Na, this.mS);
for (var ab = 0; ab < $a.length; ab++) {
var bb = this.sg[$a[ab]];
if (Math.max(bb[0], bb[2]) < Na[0] || Math.min(bb[0], bb[2]) > Na[2] || Math.max(bb[1], bb[3]) < Na[1] || Math.min(bb[1], bb[3]) > Na[3]) continue;
var cb = Xa(bb[0], bb[1]), db = Xa(bb[2], bb[3]);
if (V([cb[0], cb[1], db[0], db[1]], Wa)) { La++; if (Ka) return La; }
}
return La;
};
R.livre = function (Ia, Ja) { return this.livreQ([[Ia[0], Ia[1]], [Ia[2], Ia[1]], [Ia[2], Ia[3]], [Ia[0], Ia[3]]], Ja); };
R.cortaTexto = function (Ia, Ja, Ka, La) {
var Ma = [Math.min(Ia, Ka) - 0.3, Math.min(Ja, La) - 0.3, Math.max(Ia, Ka) + 0.3, Math.max(Ja, La) + 0.3], Na = this._cands(this.gT, Ma, this.mT);
for (var Oa = 0; Oa < Na.length; Oa++) { var Pa = U(this.tb[Na[Oa]]); if (V([Ia, Ja, Ka, La], [Pa[0] - 0.2, Pa[1] - 0.2, Pa[2] + 0.2, Pa[3] + 0.2])) return true; }
return false;
};
R.texto = function (Ia, Ja, Ka, La, Ma) {
Ma = Ma || {}; Ka = N(k(Ka));
if (!Ka) return 0;
var Na = Ma.al || "E", Oa = Na === "C" ? "middle" : (Na === "D" ? "end" : "start");
var Pa = Ma.meio ? Ja + 0.37 * La : Ja, Qa = Ma.rot || 0, Ra = L(Ka, La);
var Sa = Ma.peso != null ? Ma.peso : Math.round(0.022 * La * 1000) / 1000;
this.s.push('<text x="' + l(Ia) + '" y="' + l(Pa) + '" font-size="' + l(La) + '"' + (Oa !== "start" ? ' text-anchor="' + Oa + '"' : "") +
(Qa ? ' transform="rotate(' + l(Qa) + " " + l(Ia) + " " + l(Pa) + ')"' : "") + (Ma.cor ? ' fill="' + Ma.cor + '"' : "") +
(Sa > 0 ? ' stroke="' + (Ma.cor || C) + '" stroke-width="' + l(Sa) + '"' : "") + (Ma.attr || "") + ">" + m(Ka) + "</text>");
var Ta = T(Ia, Ja, Ka, La, { al: Na, meio: Ma.meio, rot: Qa }), Ua = this.tb.length;
this.tb.push(Ta); this._cel(this.gT, U(Ta), Ua);
if (this.caixas && !Ma.semCaixa) this.caixas.push({ s: Ka, p: Ta });
return Ra;
};
R.seta = function (Ia, Ja, Ka, La, Ma) { Ma = Ma || 2.0; var Na = Ma * 0.3, Oa = Ia + Ka * Ma, Pa = Ja + La * Ma, Qa = -La, Ra = Ka; this.cheio([[Ia, Ja], [Oa + Qa * Na, Pa + Ra * Na], [Oa - Qa * Na, Pa - Ra * Na]]); };
R.tique = function (Ia, Ja, Ka, La) { var Ma = La, Na = -Ka, Oa = (Ka + Ma) / Math.SQRT2, Pa = (La + Na) / Math.SQRT2, Qa = 1.1; this.linha(Ia - Oa * Qa, Ja - Pa * Qa, Ia + Oa * Qa, Ja + Pa * Qa, "MAD-FINA"); };
R.cadeia = function (Ia, Ja, Ka, La) {
La = La || {};
if (Ia.length < 2) return;
var Ma = this, Na = La.h || this.E.T.cota, Oa = Ia[0], Pa = Ia[Ia.length - 1], Qa = s(Pa[0] - Oa[0], Pa[1] - Oa[1]);
if (Qa < 1e-6) return;
var Ra = (Pa[0] - Oa[0]) / Qa, Sa = (Pa[1] - Oa[1]) / Qa, Ta = Sa, Ua = -Ra, Va = Math.atan2(Sa, Ra) * 180 / Math.PI, Wa = Ra, Xa = Sa;
if (Va > 90.01 || Va < -90.01) { Va = Va > 0 ? Va - 180 : Va + 180; Wa = -Ra; Xa = -Sa; }
var Ya = Xa, Za = -Wa, _a = Ia.length - 1;
function $a(ib) {
var jb = Ia.map(function (zb) { return [zb[0] + Ta * ib, zb[1] + Ua * ib]; }), kb = 0, lb = 1.2, mb = 1.2, nb = [];
for (var ob = 0; ob < _a; ob++) {
var pb = Ka[ob]; if (pb == null || pb === "") continue;
var qb = jb[ob], rb = jb[ob + 1], sb = s(rb[0] - qb[0], rb[1] - qb[1]), tb = L(pb, Na), ub = (qb[0] + rb[0]) / 2, vb = (qb[1] + rb[1]) / 2, wb = 0.8;
if (tb + 1.0 > sb) {
if (ob === 0 && _a > 1) { var xb = tb / 2 + 1.6; ub = qb[0] - Ra * xb; vb = qb[1] - Sa * xb; lb = Math.max(lb, tb + 2.4); }
else if (ob === _a - 1 && _a > 1) { var yb = tb / 2 + 1.6; ub = rb[0] + Ra * yb; vb = rb[1] + Sa * yb; mb = Math.max(mb, tb + 2.4); }
else if (_a > 1) { kb++; wb = 0.8 + Na * (kb % 2 ? 1.25 : 2.5); }
} else kb = 0;
nb.push([ub + Ya * wb, vb + Za * wb, pb, La.attrs ? La.attrs[ob] : "", ob]);
}
return { of: ib, Q: jb, txs: nb, ext0: lb, ext1: mb };
}
var ab = $a(Ja);
if (La.offs && La.offs.length) {
var bb = [Ja].concat(La.offs), cb = null;
for (var db = 0; db < bb.length && !cb; db++) { var eb = $a(bb[db]); if (eb.txs.every(function (ib) { return Ma.livreQ(T(ib[0], ib[1], ib[2], Na, { al: "C", rot: Va }), 0.3); })) cb = eb; }
if (cb) ab = cb;
}
var fb = ab.Q, gb = ab.of >= 0 ? 1 : -1, hb = this.s.length;
if (!La.semExt) Ia.forEach(function (ib, jb) { if (Math.abs(ab.of) < 1.6) return; Ma.linha(ib[0] + Ta * gb, ib[1] + Ua * gb, fb[jb][0] + Ta * 1.5 * gb, fb[jb][1] + Ua * 1.5 * gb, "MAD-COTA"); });
this.linha(fb[0][0] - Ra * ab.ext0, fb[0][1] - Sa * ab.ext0, fb[_a][0] + Ra * ab.ext1, fb[_a][1] + Sa * ab.ext1, "MAD-COTA");
fb.forEach(function (ib) { Ma.tique(ib[0], ib[1], Ra, Sa); });
ab.txs.forEach(function (ib) { Ma.texto(ib[0], ib[1], ib[2], Na, { al: "C", rot: Va, attr: ib[3] }); });
this.s.splice(hb, 0, '<g data-dimgrp="cadeia" data-pts="' + S(Ia) + '" data-off="' + l(ab.of) + '" data-seg="' + ab.txs.map(function (ib) { return ib[4]; }).join(",") + '" data-ext="' +
Ia.map(function () { return La.semExt || Math.abs(ab.of) < 1.6 ? "x" : "1"; }).join(",") + '" data-e="' + l(ab.ext0) + "," + l(ab.ext1) + '">');
this.s.push("</g>");
};
R.cota = function (Ia, Ja, Ka, La, Ma, Na, Oa) { this.cadeia([[Ia, Ja], [Ka, La]], Ma, [Na], Oa); };
R.balao = function (Ia, Ja, Ka, La) { var Ma = this.E.T.eixo, Na = Math.max(Ma * 1.3, L(Ka, Ma) / 2 + 1.3); this.circ(Ia, Ja, Na, "MAD-FINA"); this.texto(Ia, Ja, Ka, Ma, { al: "C", meio: true, attr: La }); return Na; };
R.raioBalao = function (Ia) { var Ja = this.E.T.eixo; return Math.max(Ja * 1.3, L(Ia, Ja) / 2 + 1.3); };
R.marcaDet = function (Ia, Ja, Ka, La, Ma, Na) {
var Oa = this.E.T.eixo * 0.82, Pa = Math.max(4.6, L(Ka, Oa) / 2 + 1.2);
if (Ma != null) { var Qa = Ma - Ia, Ra = Na - Ja, Sa = s(Qa, Ra); if (Sa > Pa + 0.5) { this.linha(Ia + Qa / Sa * Pa, Ja + Ra / Sa * Pa, Ma, Na, "MAD-FINA"); this.ponto(Ma, Na, 0.45); } }
this.circ(Ia, Ja, Pa, "MAD-TITULO");
this.linha(Ia - Pa, Ja, Ia + Pa, Ja, "MAD-FINA");
this.texto(Ia, Ja - 0.8, Ka, Oa, { al: "C", attr: ' data-det="' + m(Ka) + '"' });
this.texto(Ia, Ja + 0.9 + Oa * 0.62, La, Math.max(this.E.T.minimo, Oa * 0.8), { al: "C" });
return Pa;
};
R.nivel = function (Ia, Ja, Ka, La, Ma) {
var Na = this.E.T.nivel, Oa = 2.2, Pa = La || 1, Qa = L(Ka, Na);
this.poli([[Ia, Ja], [Ia - Oa * 0.6, Ja - Oa], [Ia + Oa * 0.6, Ja - Oa]], "MAD-FINA", true);
this.cheio([[Ia, Ja], [Ia, Ja - Oa], [Ia + Pa * Oa * 0.6, Ja - Oa]]);
this.linha(Ia - Oa * 0.6 * Pa, Ja - Oa, Ia + Pa * (Qa + 2.6), Ja - Oa, "MAD-FINA");
this.texto(Ia + Pa * 1.4, Ja - Oa - 0.8, Ka, Na, { al: Pa > 0 ? "E" : "D", attr: Ma });
};
R.chamada = function (Ia, Ja, Ka, La, Ma, Na) {
Na = Na || {};
var Oa = this, Pa = Na.h || this.E.T.nota, Qa = j(Ma).map(function (Va) { return (Va && typeof Va === "object") ? Va : { t: k(Va) }; }).filter(function (Va) { return !!Va.t; });
var Ra = 0; Qa.forEach(function (Va) { Ra = Math.max(Ra, L(Va.t, Pa)); });
var Sa = Na.dir || (Ka >= Ia ? 1 : -1), Ta = s(Ka - Ia, La - Ja) || 1, Ua = Pa * 1.45;
if (Na.seta) this.seta(Ia, Ja, (Ka - Ia) / Ta, (La - Ja) / Ta, 1.8); else this.ponto(Ia, Ja, 0.4, Na.cor);
this.linha(Ia, Ja, Ka, La, Na.cor ? "MAD-PEND" : "MAD-FINA");
this.linha(Ka, La, Ka + Sa * (Ra + 1.6), La, Na.cor ? "MAD-PEND" : "MAD-FINA");
Qa.forEach(function (Va, Wa) { Oa.texto(Ka + Sa * 0.8, La - 0.9 - (Qa.length - 1 - Wa) * Ua, Va.t, Pa, { al: Sa > 0 ? "E" : "D", cor: Va.cor || Na.cor, attr: Va.attr }); });
return { w: Ra + 1.6, h: Qa.length * Ua };
};
R.textos = function (Ia, Ja, Ka, La, Ma) {
Ma = Ma || {}; var Na = this, Oa = La * (Ma.entre || 1.45), Pa = Ja;
j(Ka).forEach(function (Qa) {
var Ra = (Qa && typeof Qa === "object") ? Qa : { t: k(Qa) };
if (!Ra.t) { Pa += Oa * 0.5; return; }
var Sa = Ma.wmax ? M(Ra.t, La, Ma.wmax - (Ma.recuo || 0)) : [Ra.t];
Sa.forEach(function (Ta, Ua) { Na.texto(Ia + (Ua ? (Ma.recuo || 0) : 0), Pa + La * 0.76, Ta, La, { cor: Ra.cor, attr: Ua ? "" : Ra.attr }); Pa += Oa; });
});
return Pa - Ja;
};
R.alturaTextos = function (Ia, Ja, Ka, La) { var Ma = 0, Na = Ja * 1.45; j(Ia).forEach(function (Oa) { var Pa = Oa && typeof Oa === "object" ? Oa.t : Oa; if (!Pa) { Ma += 0.5; return; } Ma += Ka ? M(Pa, Ja, Ka - (La || 0)).length : 1; }); return Ma * Na; };
R.procura = function (Ia, Ja, Ka, La, Ma) {
Ma = Ma || {};
var Na = Ma.passo || 1.0, Oa = Ma.folga == null ? 0.4 : Ma.folga, Pa = null, Qa = 1e18, Ra = Ma.raio || 1e9;
for (var Sa = La[1] + Ka / 2; Sa <= La[3] - Ka / 2 + 1e-9; Sa += Na)
for (var Ta = La[0] + Ja / 2; Ta <= La[2] - Ja / 2 + 1e-9; Ta += Na) {
var Ua = (Ta - Ia[0]) * (Ta - Ia[0]) + (Sa - Ia[1]) * (Sa - Ia[1]);
if (Ua < Qa && Ua <= Ra * Ra && this.livre([Ta - Ja / 2, Sa - Ka / 2, Ta + Ja / 2, Sa + Ka / 2], Oa)) { Qa = Ua; Pa = [Ta, Sa]; }
}
return Pa;
};
R.hachura = function (Ia, Ja, Ka, La, Ma, Na, Oa) {
Ma = Ma || 1.5;
for (var Pa = -La + Ma / 2; Pa < Ka; Pa += Ma) {
var Qa = Ia + Pa, Ra = Ja + La, Sa = Math.max(0, Ia - Qa), Ta = Math.min(La, Ia + Ka - Qa);
if (Ta <= Sa + 0.05) continue;
var Ua = [Qa + Sa, Ra - Sa, Qa + Ta, Ra - Ta], Va = [[0, 1]];
(Oa || []).forEach(function (Ya) { var Za = V(Ua, Ya); if (!Za) return; var _a = []; Va.forEach(function ($a) { if (Za[1] <= $a[0] || Za[0] >= $a[1]) _a.push($a); else { if (Za[0] > $a[0]) _a.push([$a[0], Za[0]]); if (Za[1] < $a[1]) _a.push([Za[1], $a[1]]); } }); Va = _a; });
for (var Wa = 0; Wa < Va.length; Wa++) { var Xa = Va[Wa]; if ((Xa[1] - Xa[0]) * (Ta - Sa) < 0.05) continue; this.linha(Ua[0] + (Ua[2] - Ua[0]) * Xa[0], Ua[1] + (Ua[3] - Ua[1]) * Xa[0], Ua[0] + (Ua[2] - Ua[0]) * Xa[1], Ua[1] + (Ua[3] - Ua[1]) * Xa[1], Na || "MAD-HACHURA"); }
}
};
R.secaoMadeira = function (Ia, Ja, Ka, La, Ma) {
Ma = Ma || {};
this.ret(Ia, Ja, Ka, La, Ma.cam || "MAD-CORTE", Ma.attr);
var Na = Ia + Ka * 0.28, Oa = Ja + La * 0.72, Pa = Math.max(Ka, La) * 1.05, Qa = Math.min(Ka, La);
if (Qa < 2.2) return;
var Ra = [Ia + 0.25, Ja + 0.25, Ia + Ka - 0.25, Ja + La - 0.25], Sa = Math.max(1.2, Qa * 0.22);
for (var Ta = Sa; Ta < Pa; Ta += Sa) {
for (var Ua = 0; Ua < 40; Ua++) {
var Va = Ua * Math.PI / 20, Wa = (Ua + 1) * Math.PI / 20, Xa = [Na + Ta * Math.cos(Va), Oa + Ta * Math.sin(Va) * 0.82, Na + Ta * Math.cos(Wa), Oa + Ta * Math.sin(Wa) * 0.82], Ya = V(Xa, Ra);
if (Ya) this.linha(Xa[0] + (Xa[2] - Xa[0]) * Ya[0], Xa[1] + (Xa[3] - Xa[1]) * Ya[0], Xa[0] + (Xa[2] - Xa[0]) * Ya[1], Xa[1] + (Xa[3] - Xa[1]) * Ya[1], "MAD-HACHURA");
}
}
};
R.fibraMadeira = function (Ia, Ja, Ka, La, Ma) {
Ma = Ma || {};
this.ret(Ia, Ja, Ka, La, Ma.cam || "MAD-CORTE", Ma.attr);
var Na = Ma.vertical ? false : Ka >= La, Oa = Na ? Ka : La, Pa = Na ? La : Ka;
if (Pa < 2.0) return;
var Qa = Math.max(1, Math.min(4, Math.floor(Pa / 2.2))), Ra = this;
for (var Sa = 1; Sa <= Qa; Sa++) {
var Ta = Pa * Sa / (Qa + 1), Ua = [];
for (var Va = 0.6; Va <= Oa - 0.6 + 1e-9; Va += Math.max(0.8, Oa / 40)) { var Wa = Math.sin(Va / Math.max(6, Oa / 3) * Math.PI * 2 + Sa) * Math.min(0.45, Pa * 0.08); Ua.push(Na ? [Ia + Va, Ja + Ta + Wa] : [Ia + Ta + Wa, Ja + Va]); }
for (var Xa = 0; Xa + 1 < Ua.length; Xa++) Ra.linha(Ua[Xa][0], Ua[Xa][1], Ua[Xa + 1][0], Ua[Xa + 1][1], "MAD-HACHURA");
}
};
R.larguras = function (Ia, Ja, Ka) {
Ka = Ka || {};
var La = this.E.T, Ma = Ka.fs || La.tabela, Na = Ka.fsc || La.tabelaCab;
return Ia.map(function (Oa, Pa) {
if (Oa.w) return Oa.w;
var Qa = 0; (Array.isArray(Oa.t) ? Oa.t : [Oa.t]).forEach(function (Ra) { Qa = Math.max(Qa, L(N(k(Ra)), Na)); });
j(Ja).forEach(function (Ra) { if (!Ra || Ra.titulo != null) return; var Sa = Ra.total || Ra, Ta = Sa[Pa], Ua = (Ta && typeof Ta === "object") ? k(Ta.t) : k(Ta); Qa = Math.max(Qa, L(N(Ua), Ma)); });
return Math.ceil(Qa + 2.6);
});
};
R.tabela = function (Ia, Ja, Ka, La, Ma) {
Ma = Ma || {};
var Na = this, Oa = this.E.T, Pa = Ma.fs || Oa.tabela, Qa = Ma.fsc || Oa.tabelaCab, Ra = Ma.hl || Math.max(4.4, Pa * 1.85);
var Sa = this.larguras(Ka, La, Ma), Ta = Sa.reduce(function (ab, bb) { return ab + bb; }, 0);
var Ua = 1; Ka.forEach(function (ab) { if (Array.isArray(ab.t)) Ua = Math.max(Ua, ab.t.length); });
var Va = j(Ma.grupos), Wa = Va.length ? Qa * 1.5 + 2.2 : 0, Xa = Ua * Qa * 1.3 + 2.4, Ya = Ka.map(function () { return false; });
Va.forEach(function (ab) { for (var bb = ab.de; bb <= ab.ate; bb++) Ya[bb] = true; });
function Za(ab, bb, cb) { var db = L(N(ab), bb); return db > cb - 1.2 ? Math.max(Oa.minimo, bb * (cb - 1.2) / db) : bb; }
var _a = Ia;
Ka.forEach(function (ab, bb) {
var cb = Ya[bb] ? Ja + Wa : Ja, db = Ya[bb] ? Xa : Wa + Xa;
Na.ret(_a, cb, Sa[bb], db, "MAD-TABELA");
var eb = Array.isArray(ab.t) ? ab.t : [ab.t], fb = Qa * 1.3, gb = cb + db / 2 - (eb.length - 1) * fb / 2;
eb.forEach(function (hb, ib) { Na.texto(_a + Sa[bb] / 2, gb + ib * fb, hb, Za(hb, Qa, Sa[bb]), { al: "C", meio: true }); });
_a += Sa[bb];
});
Va.forEach(function (ab) {
var bb = Ia, cb = 0, db;
for (db = 0; db < ab.de; db++) bb += Sa[db];
for (db = ab.de; db <= ab.ate; db++) cb += Sa[db];
Na.ret(bb, Ja, cb, Wa, "MAD-TABELA");
Na.texto(bb + cb / 2, Ja + Wa / 2, ab.t, Za(ab.t, Qa, cb), { al: "C", meio: true });
});
var $a = Ja + Wa + Xa;
j(La).forEach(function (ab) {
if (ab && ab.titulo != null) { Na.ret(Ia, $a, Ta, Ra, "MAD-TABELA"); Na.texto(Ia + 1.5, $a + Ra / 2, ab.titulo, Za(ab.titulo, Pa, Ta), { meio: true, attr: ab.attr || "", cor: ab.cor }); $a += Ra; return; }
var bb = (ab && ab.total) || ab, cb = Ia;
Ka.forEach(function (db, eb) {
var fb = bb[eb], gb = (fb && typeof fb === "object") ? k(fb.t) : k(fb), hb = fb && typeof fb === "object" ? fb.cor : null, ib = fb && typeof fb === "object" ? fb.attr : "";
Na.ret(cb, $a, Sa[eb], Ra, "MAD-TABELA");
if (gb) { var jb = Za(gb, Pa, Sa[eb]), kb = db.al || "C", lb = kb === "E" ? cb + 1.0 : (kb === "D" ? cb + Sa[eb] - 1.0 : cb + Sa[eb] / 2); Na.texto(lb, $a + Ra / 2, gb, jb, { al: kb, meio: true, cor: hb, attr: ib }); }
cb += Sa[eb];
});
$a += Ra;
});
return { w: Ta, h: $a - Ja, cols: Sa };
};
R.svg = function () { return this.s.join(""); };
function X(Ia, Ja, Ka, La) { var Ma = new Q(Ia.E, null); return Ma.tabela(0, 0, Ja, Ka, La); }
function Y(Ia, Ja, Ka, La, Ma, Na) {
var Oa = Ia.E.T, Pa = Ja, Qa = Ka;
if (Na != null) {
var Ra = 4.6; Ia.circ(Ja + Ra, Ka + Ra, Ra, "MAD-TITULO");
Ia.texto(Ja + Ra, Ka + Ra, String(Na), Oa.detalhe * (String(Na).length > 2 ? 0.75 : 1), { al: "C", meio: true, attr: ' data-detalhe="' + m(Na) + '"' });
Pa = Ja + 2 * Ra + 2.4; Qa = Ka + Ra - (Oa.titulo * 0.76 + (Ma ? Oa.escala * 1.3 + 1.0 : 0)) / 2;
}
Ia.texto(Pa, Qa + Oa.titulo * 0.76, La, Oa.titulo, { peso: 0.16, attr: ' data-titulo="1"' });
if (Ma) Ia.texto(Pa, Qa + Oa.titulo * 0.76 + Oa.escala * 1.3 + 0.9, Ma, Oa.escala);
return Math.max(Na != null ? 9.2 : 0, (Qa - Ka) + Oa.titulo * 0.76 + (Ma ? Oa.escala * 1.3 + 1.6 : 0.8)) + 1.0;
}
function Z(Ia) { var Ja = g(); try { var Ka = Ja && Ja.especie(Ia); if (Ka && Ka.nome) return Ka.nome; } catch (La) { } return k(Ia); }
function _(Ia, Ja, Ka, La) { return k(Ia) + " - " + (Ja ? $(Ja) : "?") + " " + Ka + " x " + o(La); }
function $(Ia) { var Ja = Z(Ia).split(" (")[0], Ka = Ja.split(/[\s\/]+/)[0]; return Ka + (/CCA/i.test(Z(Ia)) || /_cca$/.test(Ia) ? " CCA" : ""); }
function aa(Ia) {
var Ja = A(v(Ia.p1, Ia.p0)), Ka = A(Ia.dl || [0, 0, 1]);
if (y(Ja, Ja) < 0.5) Ja = [0, 0, 1];
if (Math.abs(y(Ja, Ka)) > 0.99) Ka = Math.abs(Ja[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1];
var La = A(z(Ja, Ka)), Ma = i(Ia.ext[1], 0.05), Na = i(Ia.ext[2], 0.05), Oa = [];
[Ia.p0, Ia.p1].forEach(function (Pa) { [-1, 1].forEach(function (Qa) { [-1, 1].forEach(function (Ra) { Oa.push(w(w(Pa, x(Ka, Qa * Ma / 2)), x(La, Ra * Na / 2))); }); }); });
return { u: Ja, w: Ka, t: La, e1: Ma, e2: Na, cantos: Oa };
}
function ba(Ia) {
var Ja = Ia.slice().sort(function (Oa, Pa) { return (Oa[0] - Pa[0]) || (Oa[1] - Pa[1]); });
if (Ja.length < 3) return Ja;
function Ka(Oa, Pa, Qa) { return (Pa[0] - Oa[0]) * (Qa[1] - Oa[1]) - (Pa[1] - Oa[1]) * (Qa[0] - Oa[0]); }
var La = [], Ma = [], Na;
for (Na = 0; Na < Ja.length; Na++) { while (La.length >= 2 && Ka(La[La.length - 2], La[La.length - 1], Ja[Na]) <= 1e-12) La.pop(); La.push(Ja[Na]); }
for (Na = Ja.length - 1; Na >= 0; Na--) { while (Ma.length >= 2 && Ka(Ma[Ma.length - 2], Ma[Ma.length - 1], Ja[Na]) <= 1e-12) Ma.pop(); Ma.push(Ja[Na]); }
Ma.pop(); La.pop();
return La.concat(Ma);
}
function ca(Ia, Ja, Ka) {
var La = Ja.fonte, Ma = { r: Ia, op: Ja };
var Na = {}; j(Ia.especies && Ia.especies.pecas).forEach(function (Ua) { Na[Ua.id] = Ua.para; });
Ma.pecas = j(La.pecas).map(function (Ua) {
var Va = Na[Ua.id] || null;
return { id: Ua.id, marca: Ua.marca || null, grupo: Ua.grupo, nome: k(Ua.nome), secao: Ua.secao_cm || null, p0: Ua.p0, p1: Ua.p1, dl: Ua.dir_largura, ext: Ua.extensoes_m || [i(Ua.comprimento_m, 0), 0.05, 0.05],
painel: Ua.painel || null, pilar: Ua.pilar || null, comp: i(Ua.comprimento_corte_m, i(Ua.comprimento_m, 0)), vol: i(Ua.volume_m3, 0), massa: i(Ua.massa_kg, 0),
especie: Va, especieNome: Va ? Z(Va) : k(Ua.especie), material: k(Ua.material), entalhes: Ua.entalhes || null, obs: Ua.obs || null };
});
Ma.porId = {}; Ma.pecas.forEach(function (Ua) { Ma.porId[Ua.id] = Ua; });
Ma.grupoDef = La.grupos || {};
Ma.reprov = {};
var Oa = Ia.modelo && Ia.modelo.modelo, Pa = {};
if (Oa) j(Oa.barras).forEach(function (Ua) { var Va = k(Ua.desc).split(" ").pop(); if (Ma.porId[Va]) (Pa[Ua.membro] = Pa[Ua.membro] || {})[Va] = 1; });
j(Ia.verificacoes).forEach(function (Ua) {
if (Ua.ok) return;
Object.keys(Pa[Ua.membro] || {}).forEach(function (Va) { var Wa = Ma.reprov[Va]; if (!Wa || Ua.eta > Wa.eta) Ma.reprov[Va] = { eta: Ua.eta, governa: Ua.governa, combinacao: Ua.combinacao, funcao: Ua.funcao, grupo: Ua.grupo }; });
});
Ma.pendPeca = {};
var Qa = {}; Ma.pecas.forEach(function (Ua) { if (Ua.marca) (Qa[Ua.marca] = Qa[Ua.marca] || []).push(Ua); });
Ma.porMarca = Qa;
j(Ia.pendencias).forEach(function (Ua) { var Va = /\b([A-Z]{2})-(\d{2,3})\b/g, Wa; while ((Wa = Va.exec(Ua))) { (Qa[Wa[0]] || []).forEach(function (Xa) { Ma.pendPeca[Xa.id] = Ua; }); } });
var Ra = {};
Ma.pecas.forEach(function (Ua) { if (Ua.grupo === "PILAR_PECA" && Ua.pilar) { var Va = Ra[Ua.pilar] = Ra[Ua.pilar] || { nome: Ua.pilar, pecas: [], bloq: [], z0: 1e9, z1: -1e9 }; Va.pecas.push(Ua); Va.z0 = Math.min(Va.z0, Ua.p0[2], Ua.p1[2]); Va.z1 = Math.max(Va.z1, Ua.p0[2], Ua.p1[2]); } });
Ma.pecas.forEach(function (Ua) { if (Ua.grupo === "PILAR_BLOQ" && Ua.pilar && Ra[Ua.pilar]) Ra[Ua.pilar].bloq.push(Ua); });
Ma.pilares = Object.keys(Ra).sort(t).map(function (Ua) {
var Va = Ra[Ua], Wa = 0, Xa = 0; Va.pecas.forEach(function (_a) { Wa += _a.p0[0]; Xa += _a.p0[1]; });
Va.x = Wa / Va.pecas.length; Va.y = Xa / Va.pecas.length;
var Ya = Va.pecas.map(function (_a) { return _a.p0[0]; }), Za = Va.pecas.map(function (_a) { return _a.p0[1]; });
Va.bx = Math.max.apply(null, Ya) - Math.min.apply(null, Ya) + i(Va.pecas[0].secao && Va.pecas[0].secao[0], 7) / 100;
Va.by = Math.max.apply(null, Za) - Math.min.apply(null, Za) + i(Va.pecas[0].secao && Va.pecas[0].secao[1], 7) / 100;
Va.bloq.sort(function (_a, $a) { return _a.p0[2] - $a.p0[2]; });
return Va;
});
function Sa(Ua, Va) { var Wa = []; Ua.slice().sort(function (Xa, Ya) { return Xa - Ya; }).forEach(function (Xa) { var Ya = Wa[Wa.length - 1]; if (Ya && Math.abs(Xa - Ya.m) < Va) { Ya.v.push(Xa); Ya.m = Ya.v.reduce(function (Za, _a) { return Za + _a; }, 0) / Ya.v.length; } else Wa.push({ v: [Xa], m: Xa }); }); return Wa.map(function (Xa) { return Xa.m; }); }
Ma.eixosX = Sa(Ma.pilares.map(function (Ua) { return Ua.x; }), 0.3).map(function (Ua, Va) { return { v: Ua, nome: String(Va + 1) }; });
Ma.eixosY = Sa(Ma.pilares.map(function (Ua) { return Ua.y; }), 0.3).map(function (Ua, Va) { return { v: Ua, nome: String.fromCharCode(65 + Va) }; });
Ma.pilares.forEach(function (Ua) {
var Va = Ma.eixosX.reduce(function (Xa, Ya) { return Math.abs(Ya.v - Ua.x) < Math.abs(Xa.v - Ua.x) ? Ya : Xa; }, Ma.eixosX[0]), Wa = Ma.eixosY.reduce(function (Xa, Ya) { return Math.abs(Ya.v - Ua.y) < Math.abs(Xa.v - Ua.y) ? Ya : Xa; }, Ma.eixosY[0]);
Ua.eixo = Wa.nome + "-" + Va.nome;
});
Ma.pilaretes = j(La.concreto).filter(function (Ua) { return Ua && Ua.pt; }).map(function (Ua) { var Va = Ua.pt; return { id: Va.id, x: i(Va.xt, 0), y: i(Va.yt, 0), dx: i(Va.dx_t, 0.3), dy: i(Va.dy_t, 0.3), topo: i(Va.topo, null), nome: Va.nome }; });
Ma.niveis = Ia.niveisFonte || (La.piso_pw && La.piso_pw.niveis) || {};
Ma.paineisPW = j(La.piso_pw && La.piso_pw.paineis);
var Ta = {};
Ma.pecas.forEach(function (Ua) { if (Ua.painel) (Ta[Ua.painel] = Ta[Ua.painel] || { nome: Ua.painel, pecas: [], ferr: [] }).pecas.push(Ua); });
Ma.pecas.forEach(function (Ua) {
if (Ua.grupo !== "FERRAGEM") return;
var Va = /painel (\d+)/i.exec(Ua.nome); if (!Va) return;
var Wa = "PN-" + r(+Va[1]); if (Ta[Wa]) Ta[Wa].ferr.push(Ua);
});
Ma.paineis = Object.keys(Ta).sort(t).map(function (Ua) {
var Va = Ta[Ua], Wa = Va.pecas.filter(function ($a) { return Math.abs($a.p0[2] - $a.p1[2]) < 0.01 && $a.grupo !== "WF_CHAPA"; }), Xa = null;
var Ya = Va.pecas.filter(function ($a) { return $a.grupo === "WF_GUIA_INF"; });
(Ya.length ? Ya : Wa).forEach(function ($a) { if (!Xa || s($a.p1[0] - $a.p0[0], $a.p1[1] - $a.p0[1]) > s(Xa.p1[0] - Xa.p0[0], Xa.p1[1] - Xa.p0[1])) Xa = $a; });
var Za = A([Xa.p1[0] - Xa.p0[0], Xa.p1[1] - Xa.p0[1], 0]);
if (Za[0] < -0.5 || (Math.abs(Za[0]) < 0.5 && Za[1] < 0)) Za = x(Za, -1);
Va.u = Za; Va.n = [-Za[1], Za[0], 0];
var _a = []; Va.pecas.concat(Va.ferr).forEach(function ($a) { if ($a.grupo === "WF_CHAPA") return; [$a.p0, $a.p1].forEach(function (ab) { _a.push(y(ab, Za)); }); });
Va.s0 = Math.min.apply(null, _a) - 0.06; Va.s1 = Math.max.apply(null, _a) + 0.06;
Va.z0 = 0; Va.z1 = Math.max.apply(null, Va.pecas.filter(function ($a) { return $a.grupo !== "WF_CHAPA"; }).map(function ($a) { return Math.max($a.p0[2], $a.p1[2]) + 0.1; }));
Va.pos = y(Xa.p0, Va.n);
Va.num = Ua.replace(/^PN-/, "");
return Va;
});
Ma.pecas.forEach(function (Ua) {
if (!/^WF_/.test(Ua.grupo) || Ua.painel) return;
var Va = v(Ua.p1, Ua.p0), Wa = Math.abs(Va[2]) > 0.9 * Math.sqrt(y(Va, Va)), Xa, Ya, Za, _a = null;
if (Wa) { Xa = A([i(Ua.dl && Ua.dl[0], 1), i(Ua.dl && Ua.dl[1], 0), 0]); }
else Xa = A([Va[0], Va[1], 0]);
Ma.paineis.forEach(function ($a) {
if (_a && Ua.grupo !== "WF_CHAPA") return;
if (Math.abs(y(Xa, $a.u)) < 0.9 || Math.abs(y(Ua.p0, $a.n) - $a.pos) > 0.25) return;
if (Wa) { var ab = y(Ua.p0, $a.u), bb = i(Ua.ext[1], 0) / 2; Ya = ab - bb; Za = ab + bb; } else { Ya = Math.min(y(Ua.p0, $a.u), y(Ua.p1, $a.u)); Za = Math.max(y(Ua.p0, $a.u), y(Ua.p1, $a.u)); }
if (Za > $a.s0 + 0.02 && Ya < $a.s1 - 0.02) { if (Ua.grupo === "WF_CHAPA") ($a.chapasPlano = $a.chapasPlano || []).push(Ua); else $a.pecas.push(Ua); _a = $a; }
});
if (!_a) (Ma.semPainel = Ma.semPainel || []).push(Ua);
});
Ma.camadas = (Ia.acoes && Ia.acoes.camadasPiso) || null;
Ma.lig = {}; j(Ia.ligacoes).forEach(function (Ua) { (Ma.lig[Ua.codigo] = Ma.lig[Ua.codigo] || []).push(Ua); });
Ma.secaoDe = function (Ua, Va) { var Wa = {}; Ma.pecas.forEach(function (Ya) { if (Ya.grupo === Ua && Ya.secao && (!Va || Va(Ya))) { var Za = Ya.secao.join("x"); Wa[Za] = (Wa[Za] || 0) + 1; } }); var Xa = null; Object.keys(Wa).forEach(function (Ya) { if (!Xa || Wa[Ya] > Wa[Xa]) Xa = Ya; }); return Xa ? Xa.split("x").map(Number) : null; };
if (!Ma.pilares.length) Ka.push("Fonte sem pilares compostos (PILAR_PECA): folhas 01, 03, 04 e 06 sem eixos.");
return Ma;
}
function da(Ia, Ja) {
var Ka = { s: Ja.s, ox: Ja.ox, oy: Ja.oy, e1: Ja.e1 || [1, 0, 0], e2: Ja.e2 || [0, 1, 0], a0: Ja.a0 || 0, b1: Ja.b1 || 0 };
Ka.P3 = function (La) { return [Ka.ox + (y(La, Ka.e1) - Ka.a0) * Ka.s, Ka.oy + (Ka.b1 - y(La, Ka.e2)) * Ka.s]; };
Ka.P = function (La, Ma) { return [Ka.ox + (La - Ka.a0) * Ka.s, Ka.oy + (Ka.b1 - Ma) * Ka.s]; };
Ka.peca = function (La) { var Ma = aa(La); return { casco: ba(Ma.cantos.map(Ka.P3)), a: Ka.P3(La.p0), b: Ka.P3(La.p1), cx: Ma }; };
return Ka;
}
function ea(Ia, Ja, Ka, La, Ma, Na, Oa) {
Oa = Oa || {};
var Pa = s(La[0] - Ka[0], La[1] - Ka[1]), Qa = 0, Ra = 0;
Ja.forEach(function (wb) { Qa += wb[0]; Ra += wb[1]; }); Qa /= Ja.length; Ra /= Ja.length;
var Sa, Ta;
if (Pa < 1e-6) { Sa = 1; Ta = 0; } else { Sa = (La[0] - Ka[0]) / Pa; Ta = (La[1] - Ka[1]) / Pa; }
var Ua = Math.atan2(Ta, Sa) * 180 / Math.PI; if (Ua > 90.01) Ua -= 180; if (Ua < -89.99) Ua += 180;
var Va = Ua * Math.PI / 180, Wa = Math.cos(Va), Xa = Math.sin(Va), Ya = -Xa, Za = Wa;
var _a = 0; Ja.forEach(function (wb) { _a = Math.max(_a, Math.abs((wb[0] - Qa) * Ya + (wb[1] - Ra) * Za)); });
var $a = 0; Ja.forEach(function (wb) { $a = Math.max($a, Math.abs((wb[0] - Qa) * Wa + (wb[1] - Ra) * Xa)); });
var ab = L(N(Ma), Na), bb = [0, -0.18, 0.18, -0.32, 0.32, -0.42, 0.42, -0.1, 0.1, -0.25, 0.25];
var cb = { cor: Oa.cor, attr: Oa.attr };
if (!Oa.dentro && ab <= 2 * $a + 4) {
for (var db = 0; db < 3; db++) for (var eb = 0; eb < bb.length; eb++) for (var fb = -1; fb <= 1; fb += 2) {
var gb = bb[eb] * Math.max(0, 2 * $a - ab), hb = _a + 0.7 + Na * 0.47 + db * 1.6;
var ib = Qa + Wa * gb + Ya * hb * fb, jb = Ra + Xa * gb + Za * hb * fb;
var kb = T(ib, jb, Ma, Na, { al: "C", meio: true, rot: Ua });
if (Ia.livreQ(kb, 0.35)) { Ia.texto(ib, jb, Ma, Na, { al: "C", meio: true, rot: Ua, cor: cb.cor, attr: cb.attr }); return true; }
}
}
if (Oa.dentro && ab <= 2 * $a - 1 && 2 * _a > Na * 1.2) { var lb = T(Qa, Ra, Ma, Na, { al: "C", meio: true, rot: Ua }); if (Ia.livreQ(lb, 0.2)) { Ia.texto(Qa, Ra, Ma, Na, { al: "C", meio: true, rot: Ua, cor: cb.cor, attr: cb.attr }); return true; } }
var mb = Oa.raio || 26, nb = Na * 0.94, ob = Oa.area || [Qa - mb, Ra - mb, Qa + mb, Ra + mb];
var pb = Ia.procura([Qa + mb * 0.35, Ra - mb * 0.35], ab + 1.0, nb + 0.6, ob, { passo: 1.0, folga: 0.35, raio: mb });
var qb = 0;
while (pb && qb < 6) {
var rb = pb[0] - (pb[0] > Qa ? (ab / 2 + 0.6) : -(ab / 2 + 0.6)), sb = pb[1] + nb / 2 + 0.3;
var tb = Qa, ub = Ra;
var vb = (Ia._chamadas = Ia._chamadas || []).some(function (wb) {
function xb(Cb, Db, Eb, Fb, Gb, Hb) { return (Eb - Cb) * (Hb - Db) - (Fb - Db) * (Gb - Cb); }
var yb = xb(tb, ub, rb, sb, wb[0], wb[1]), zb = xb(tb, ub, rb, sb, wb[2], wb[3]), Ab = xb(wb[0], wb[1], wb[2], wb[3], tb, ub), Bb = xb(wb[0], wb[1], wb[2], wb[3], rb, sb);
return yb * zb < 0 && Ab * Bb < 0;
});
if (!vb && !Ia.cortaTexto(tb, ub, rb, sb)) {
Ia._chamadas.push([tb, ub, rb, sb]);
Ia.texto(pb[0], pb[1], Ma, Na, { al: "C", meio: true, cor: cb.cor, attr: cb.attr });
Ia.linha(rb, sb, pb[0] + (pb[0] > Qa ? ab / 2 + 0.6 : -(ab / 2 + 0.6)), sb, Oa.cor ? "MAD-PEND" : "MAD-FINA");
Ia.linha(tb, ub, rb, sb, Oa.cor ? "MAD-PEND" : "MAD-FINA"); Ia.ponto(tb, ub, 0.35, Oa.cor);
return true;
}
qb++; ob = [ob[0], ob[1], ob[2], ob[3]];
pb = Ia.procura([Qa - mb * 0.35 * (qb % 2 ? 1 : -1), Ra + mb * 0.35 * (qb > 2 ? 1 : -1)], ab + 1.0 + qb, nb + 0.6, ob, { passo: 1.0, folga: 0.35, raio: mb });
}
return false;
}
function fa(Ia, Ja, Ka, La, Ma) {
Ma = Ma || {};
var Na = La[1] - (Ma.folga || 14), Oa = La[3] + (Ma.folga || 14), Pa = La[0] - (Ma.folga || 14), Qa = La[2] + (Ma.folga || 14);
Ja.eixosX.forEach(function (Ra) {
var Sa = Ka.P(Ra.v, 0), Ta = Ia.raioBalao(Ra.nome);
Ia.linha(Sa[0], Na, Sa[0], Oa, "MAD-EIXO");
Ia.balao(Sa[0], Na - Ta, Ra.nome, ' data-eixo="' + Ra.nome + '"'); Ia.balao(Sa[0], Oa + Ta, Ra.nome);
});
Ja.eixosY.forEach(function (Ra) {
var Sa = Ka.P(0, Ra.v), Ta = Ia.raioBalao(Ra.nome);
Ia.linha(Pa, Sa[1], Qa, Sa[1], "MAD-EIXO");
Ia.balao(Pa - Ta, Sa[1], Ra.nome, ' data-eixo="' + Ra.nome + '"'); Ia.balao(Qa + Ta, Sa[1], Ra.nome);
});
return { x0: Pa - 2 * Ia.raioBalao("A"), x1: Qa + 2 * Ia.raioBalao("A"), y0: Na - 2 * Ia.raioBalao("1"), y1: Oa + 2 * Ia.raioBalao("1") };
}
function ga(Ia, Ja, Ka, La, Ma) {
if (Ja.eixosX.length > 1) {
var Na = Ja.eixosX.map(function (Ta) { return [Ka.P(Ta.v, 0)[0], La]; }), Oa = [];
for (var Pa = 0; Pa + 1 < Ja.eixosX.length; Pa++) Oa.push(o(Ja.eixosX[Pa + 1].v - Ja.eixosX[Pa].v));
Ia.cadeia(Na, 7, Oa, { semExt: true, attrs: Oa.map(function () { return ' data-cota="eixos-x"'; }) });
if (Ja.eixosX.length > 2) Ia.cota(Na[0][0], La, Na[Na.length - 1][0], La, 13, o(Ja.eixosX[Ja.eixosX.length - 1].v - Ja.eixosX[0].v), { semExt: true, attrs: [' data-cota="eixos-x-total"'] });
}
if (Ja.eixosY.length > 1) {
var Qa = Ja.eixosY.map(function (Ta) { return [Ma, Ka.P(0, Ta.v)[1]]; }), Ra = [];
for (var Sa = 0; Sa + 1 < Ja.eixosY.length; Sa++) Ra.push(o(Ja.eixosY[Sa + 1].v - Ja.eixosY[Sa].v));
Ia.cadeia(Qa, 7, Ra, { semExt: true, attrs: Ra.map(function () { return ' data-cota="eixos-y"'; }) });
}
}
function ha(Ia, Ja, Ka, La, Ma) {
return La.map(function (Na) {
var Oa = Ka.peca(Na), Pa = Ja.reprov[Na.id] || Ja.pendPeca[Na.id], Qa = Pa ? "MAD-PEND" : (Ma ? Ma(Na) : "MAD-PECA");
Ia.poli(Oa.casco, Qa, true, ' data-peca="' + m(Na.id) + '"' + (Na.marca ? ' data-marca="' + m(Na.marca) + '"' : "") + (Pa ? ' data-pend="1"' : ""));
return { p: Na, g: Oa, red: !!Pa };
});
}
function ia(Ia, Ja, Ka, La) {
La = La || {};
var Ma = {}, Na = [];
Ja.sort(function (Oa, Pa) { return (Pa.red - Oa.red) || (s(Pa.g.b[0] - Pa.g.a[0], Pa.g.b[1] - Pa.g.a[1]) - s(Oa.g.b[0] - Oa.g.a[0], Oa.g.b[1] - Oa.g.a[1])); });
Ja.forEach(function (Oa) {
var Pa = Oa.p.marca; if (!Pa) return;
if (La.umaPorMarca && Ma[Pa]) return;
var Qa = ea(Ia, Oa.g.casco, Oa.g.a, Oa.g.b, Pa, Ka, { cor: Oa.red ? D : null, attr: ' data-rotulo="' + m(Pa) + '"', raio: La.raio, area: La.area });
if (!Qa && La.raio2) Qa = ea(Ia, Oa.g.casco, Oa.g.a, Oa.g.b, Pa, Ka, { cor: Oa.red ? D : null, attr: ' data-rotulo="' + m(Pa) + '"', raio: La.raio2 });
if (Qa) Ma[Pa] = 1; else Na.push(Pa);
});
return Na;
}
function ja(Ia, Ja, Ka, La) { var Ma = [], Na = []; Ka.forEach(function (Oa) { La.peca(Oa).casco.forEach(function (Pa) { Ma.push(Pa[0]); Na.push(Pa[1]); }); }); return [Math.min.apply(null, Ma), Math.min.apply(null, Na), Math.max.apply(null, Ma), Math.max.apply(null, Na)]; }
function ka(Ia, Ja) { var Ka = [], La = []; Ia.forEach(function (Ma) { [Ma.p0, Ma.p1].forEach(function (Na) { var Oa = Ja(Na); Ka.push(Oa[0]); La.push(Oa[1]); }); }); return { a0: Math.min.apply(null, Ka), a1: Math.max.apply(null, Ka), b0: Math.min.apply(null, La), b1: Math.max.apply(null, La) }; }
function la(Ia, Ja, Ka) {
var La = Ja.coluna, Ma = Ja.carimbo, Na = La.x + 4, Oa = La.w - 7, Pa = Ma.y - 3, Qa = La.y + 4, Ra = Ia.E.T;
var Sa = [Ra.nota, Ra.nota * 0.92, Ra.nota * 0.84].filter(function ($a) { return $a >= Ra.minimo - 1e-9; }).concat([Ra.minimo]), Ta = null;
function Ua($a, ab) { var bb = 0; Ka.forEach(function (cb) { bb += ab * 1.31 + 1.5; cb.itens.forEach(function (db, eb) { var fb = (db && typeof db === "object") ? db.t : db, gb = cb.numerar ? (eb + 1) + "- " : "- "; bb += M(fb, $a, Oa - L(gb, $a)).length * $a * 1.42 + 0.7; }); bb += 3.5; }); return bb; }
for (var Va = 0; Va < Sa.length; Va++) { var Wa = Math.min(Ra.quadro * 0.62, Sa[Va] * 2.2); if (Ua(Sa[Va], Wa) <= Pa - Qa) { Ta = [Sa[Va], Wa]; break; } }
var Xa = !!Ta; if (!Ta) Ta = [Ra.minimo, Math.min(Ra.quadro * 0.62, Ra.minimo * 2.2)];
var Ya = Ta[0], Za = Ta[1], _a = Math.max(Qa, Pa - Ua(Ya, Za));
Ia.linha(La.x, La.y, La.x, Ma.y, "MAD-MOLDURA");
Ka.forEach(function ($a) {
Ia.texto(Na, _a + Za * 0.76, $a.titulo, Za, { peso: 0.26, cor: $a.cor });
_a += Za * 1.31 + 1.5;
$a.itens.forEach(function (ab, bb) {
var cb = (ab && typeof ab === "object") ? ab : { t: k(ab) }, db = $a.numerar ? (bb + 1) + "- " : "- ", eb = L(db, Ya);
Ia.texto(Na, _a + Ya * 0.76, db, Ya, { cor: cb.cor || $a.cor });
M(cb.t, Ya, Oa - eb).forEach(function (fb) { if (_a + Ya < Pa + 0.5) Ia.texto(Na + eb, _a + Ya * 0.76, fb, Ya, { cor: cb.cor || $a.cor, attr: cb.attr }); _a += Ya * 1.42; });
_a += 0.7;
});
_a += 3.5;
});
return Xa;
}
var ma = "#00406A", na = { "RA-CARIMBO-ROTULO": "#444", "RA-CARIMBO-DESTAQUE": ma };
function oa(Ia, Ja, Ka, La, Ma, Na, Oa) {
var Pa = d(), Qa = Pa.carimboRA(Ja, Ka, null, Ma || null, La, { logos: Na ? 1 : 0 }), Ra = Pa.CAMADAS_CARIMBO_RA, Sa = Pa.ALT_MAIUSCULA, Ta = La.carimbo, Ua = [];
function Va(Wa) { return l((Ra[Wa] || [0, 0.18])[1]); }
Ua.push('<g transform="translate(' + l(Ta.x) + " " + l(Ta.y) + ')" font-family="Arial,Helvetica,sans-serif" data-carimbo="RA" style="white-space:pre">');
Ua.push('<rect x="0" y="0" width="' + l(Qa.w) + '" height="' + l(Qa.h) + '" fill="#fff"/>');
if (Na) Qa.logos.forEach(function (Wa) { Ua.push('<image href="' + m(Na) + '" x="' + l(Wa.x) + '" y="' + l(Wa.y) + '" width="' + l(Wa.w) + '" height="' + l(Wa.h) + '" preserveAspectRatio="xMidYMid meet"/>'); });
Qa.retangulos.forEach(function (Wa) { Ua.push('<rect x="' + l(Wa.x) + '" y="' + l(Wa.y) + '" width="' + l(Wa.w) + '" height="' + l(Wa.h) + '" fill="none" stroke="#111" stroke-width="' + Va(Wa.camada) + '"/>'); });
Qa.linhas.forEach(function (Wa) { Ua.push('<line x1="' + l(Wa.x1) + '" y1="' + l(Wa.y1) + '" x2="' + l(Wa.x2) + '" y2="' + l(Wa.y2) + '" stroke="' + (Wa.camada === "RA-CARIMBO-DESTAQUE" ? ma : "#111") + '" stroke-width="' + Va(Wa.camada) + '"/>'); });
Qa.textos.forEach(function (Wa) {
var Xa = Wa.campo === "folha" && Oa ? Oa : Wa.s;
Ua.push('<text x="' + l(Wa.x) + '" y="' + l(Wa.y) + '" font-size="' + l(Wa.h / Sa) + '" text-anchor="' + (Wa.al === "C" ? "middle" : "start") + '" fill="' + (na[Wa.camada] || "#111") + '"' +
(Wa.negrito ? ' font-weight="bold"' : "") + (Wa.param ? ' data-pr-param="' + Wa.param + '"' : "") + (Wa.campo ? ' data-cr="' + Wa.campo + '"' : "") + ">" + m(Xa) + "</text>");
});
Ua.push("</g>");
Ia.add(Ua.join(""));
}
var pa = 30;
function qa(Ia) {
var Ja = Ia.D, Ka = Ia.d, La = Ia.r, Ma = Ia.geo.area, Na = Ja.E.T, Oa = 16;
var Pa = [], Qa = [];
Ka.pilaretes.forEach(function (Gb) { Pa.push(Gb.x - Gb.dx / 2, Gb.x + Gb.dx / 2); Qa.push(Gb.y - Gb.dy / 2, Gb.y + Gb.dy / 2); });
Ka.pilares.forEach(function (Gb) { Pa.push(Gb.x); Qa.push(Gb.y); });
if (!Pa.length) { Ja.texto(Ma.x + 10, Ma.y + 20, "Fonte sem pilaretes nem pilares: sem locação.", Na.titulo, { cor: D }); return { escala: "INDICADA" }; }
var Ra = Math.min.apply(null, Pa), Sa = Math.max.apply(null, Pa), Ta = Math.min.apply(null, Qa), Ua = Math.max.apply(null, Qa);
var Va = u(H.escalas.planta, function (Gb) { var Hb = 1000 / Gb; return (Sa - Ra) * Hb + 2 * pa + 10 <= Ma.w && (Ua - Ta) * Hb + 2 * pa + Oa <= Ma.h * 0.42; }), Wa = 1000 / Va;
var Xa = (Sa - Ra) * Wa, Ya = Ma.x + (Ma.w - Xa) / 2, Za = Ma.y + Oa + pa + 4;
Y(Ja, Ma.x + 4, Ma.y + 2, "PLANTA DE LOCAÇÃO DOS PILARETES E DO PÉ DOS PILARES", "ESC 1:" + Va);
var _a = da(Ja, { s: Wa, ox: Ya, oy: Za, a0: Ra, b1: Ua });
var $a = _a.P(Ra, Ua), ab = _a.P(Sa, Ta), bb = [$a[0], $a[1], ab[0], ab[1]];
var cb = fa(Ja, Ka, _a, bb, { folga: 12 });
var db = Ka.pilaretes.map(function (Gb) {
var Hb = _a.P(Gb.x - Gb.dx / 2, Gb.y + Gb.dy / 2), Ib = _a.P(Gb.x + Gb.dx / 2, Gb.y - Gb.dy / 2);
Ja.ret(Hb[0], Hb[1], Ib[0] - Hb[0], Ib[1] - Hb[1], "MAD-CONTEXTO", ' data-pilarete="' + m(Gb.id) + '"');
Ja.linha(Hb[0], Hb[1], Ib[0], Ib[1], "MAD-CONTEXTO"); Ja.linha(Hb[0], Ib[1], Ib[0], Hb[1], "MAD-CONTEXTO");
return { p: Gb, poly: [[Hb[0], Hb[1]], [Ib[0], Hb[1]], [Ib[0], Ib[1]], [Hb[0], Ib[1]]] };
});
Ka.pilares.forEach(function (Gb) {
Gb.pecas.forEach(function (Hb) { var Ib = _a.peca({ p0: Hb.p0, p1: [Hb.p0[0], Hb.p0[1], Hb.p0[2] + 0.01], dl: Hb.dl, ext: [0.01, Hb.ext[1], Hb.ext[2]] }); Ja.cheio(Ib.casco, C, ' data-peca="' + m(Hb.id) + '"'); });
});
ga(Ja, Ka, _a, cb.y0 - 2, cb.x0 - 2);
Ka.pilares.forEach(function (Gb) {
var Hb = _a.P(Gb.x, Gb.y), Ib = Gb.bx * Wa / 2;
ea(Ja, [[Hb[0] - Ib, Hb[1] - Ib], [Hb[0] + Ib, Hb[1] - Ib], [Hb[0] + Ib, Hb[1] + Ib], [Hb[0] - Ib, Hb[1] + Ib]], [Hb[0] - Ib, Hb[1]], [Hb[0] + Ib, Hb[1]], Gb.nome, Na.pilar, { attr: ' data-pilar="' + Gb.nome + '"', raio: 18 });
});
db.forEach(function (Gb) { var Hb = Gb.poly; ea(Ja, Hb, [Hb[0][0], (Hb[0][1] + Hb[2][1]) / 2], [Hb[1][0], (Hb[0][1] + Hb[2][1]) / 2], Gb.p.id, Na.marcaDensa, { attr: ' data-rotulo-pt="' + m(Gb.p.id) + '"', raio: 22 }); });
var eb = Ka.pilares[0];
if (eb) { var fb = _a.P(eb.x, eb.y), gb = Ja.procura([fb[0] - 16, fb[1] - 14], 12, 12, [cb.x0, cb.y0, cb.x1, cb.y1], { folga: 0.4 }); if (gb) Ja.marcaDet(gb[0], gb[1], "L01", "06", fb[0], fb[1]); }
var hb = cb.y1 + 10, ib = Ma.x + 4;
var jb = j(La.reacoesFundacao).slice().sort(function (Gb, Hb) { return t(Gb.pilarete, Hb.pilarete); });
var kb = Ka.eixosX[0] ? Ka.eixosX[0].v : 0, lb = Ka.eixosY[0] ? Ka.eixosY[0].v : 0, mb = {};
Ka.pilaretes.forEach(function (Gb) { mb[Gb.id] = Gb; });
var nb = ["V1", "V2", "V3", "V4"].filter(function (Gb) { return jb.some(function (Hb) { return Hb[Gb]; }); });
var ob = [{ t: "PILARETE" }, { t: ["SEÇÃO", "(cm)"] }, { t: ["x", "(cm)"] }, { t: ["y", "(cm)"] }, { t: "N" }, { t: "N" }];
nb.forEach(function () { ob.push({ t: "N" }, { t: "Hx" }, { t: "Hy" }); });
var pb = [{ t: "G", de: 4, ate: 4 }, { t: "Q", de: 5, ate: 5 }];
nb.forEach(function (Gb, Hb) { pb.push({ t: Gb + " (vento)", de: 6 + 3 * Hb, ate: 8 + 3 * Hb }); });
function qb(Gb, Hb) { return { t: n(i(Gb, 0), 2), attr: Hb || "" }; }
var rb = 0, sb = 0;
var tb = jb.map(function (Gb) {
var Hb = mb[Gb.pilarete], Ib = Gb.x != null ? Gb.x : (Hb ? Hb.x : null), Jb = Gb.y != null ? Gb.y : (Hb ? Hb.y : null);
rb += i(Gb.G && Gb.G.N, 0); sb += i(Gb.Q && Gb.Q.N, 0);
var Kb = [{ t: Gb.pilarete, attr: ' data-reacao="' + m(Gb.pilarete) + '"' }, Hb ? o(Hb.dx) + "x" + o(Hb.dy) : "-", Ib != null ? o(Ib - kb) : "-", Jb != null ? o(Jb - lb) : "-",
qb(Gb.G && Gb.G.N, ' data-rN="G"'), qb(Gb.Q && Gb.Q.N, ' data-rN="Q"')];
nb.forEach(function (Lb) { var Mb = Gb[Lb] || {}; Kb.push(qb(Mb.N, ' data-rN="' + Lb + '"'), qb(Mb.Vx), qb(Mb.Vy)); });
return Kb;
});
var ub = ["", "", "", { t: "SOMA" }, { t: n(rb, 2), attr: ' data-soma-G="' + (Math.round(rb * 1000) / 1000) + '"' }, { t: n(sb, 2), attr: ' data-soma-Q="' + (Math.round(sb * 1000) / 1000) + '"' }];
nb.forEach(function () { ub.push("", "", ""); });
tb.push({ total: ub });
var vb = Y(Ja, ib, hb, "QUADRO DE CARGAS NA FUNDAÇÃO (kN) - VALORES CARACTERÍSTICOS", null) + 1;
var wb = X(Ja, ob, tb, { grupos: pb });
var xb = Ma.y + Ma.h - 2 - (hb + vb), yb = Na.tabela, zb = null;
if (wb.h > xb) { var Ab = xb / wb.h; yb = Math.max(Na.minimo, Na.tabela * Math.max(0.84, Ab)); zb = Math.max(yb * 1.62, (xb - 14) / (tb.length + 2)); }
var Bb = Ja.tabela(ib, hb + vb, ob, tb, { grupos: pb, fs: yb, fsc: Math.max(Na.minimo, yb * 1.15), hl: zb || undefined });
if (hb + vb + Bb.h > Ma.y + Ma.h + 0.5) Ia.avisos.push("Folha 01: o quadro de cargas passa do pé da área de desenho (" + jb.length + " pilaretes).");
var Cb = ib + Bb.w + 10, Db = Ma.x + Ma.w - Cb - 2;
if (Db > 60) {
var Eb = hb + 1;
Eb += Y(Ja, Cb, Eb, "CONVENÇÃO", null) + 1;
var Fb = [k(La.reacoesConvencao), "x, y: posição do centro do pilarete a partir do cruzamento dos eixos " + (Ka.eixosX[0] ? Ka.eixosX[0].nome : "1") + " e " + (Ka.eixosY[0] ? Ka.eixosY[0].nome : "A") + " (eixos da madeira), em cm.",
"Hx, Hy: forças horizontais no topo do pilarete nas direções x e y do modelo; N > 0 = compressão.", "Valores com 2 casas: cargas de estrutura leve (a 1 casa os casos de vento sumiriam)."];
Ja.textos(Cb, Eb, Fb.filter(Boolean), Na.nota * 0.92, { wmax: Db });
}
return { escala: "INDICADA" };
}
function ra(Ia) {
var Ja = Ia.D, Ka = Ia.d, La = Ia.r, Ma = Ia.geo.area, Na = Ja.E.T, Oa = 16;
var Pa = Ka.pecas.filter(function (qb) { return /^PISO_/.test(qb.grupo); });
var Qa = ka(Pa, function (qb) { return [qb[0], qb[1]]; });
Ka.paineisPW.forEach(function (qb) { j(qb.contorno_t).forEach(function (rb) { Qa.a0 = Math.min(Qa.a0, rb[0]); Qa.a1 = Math.max(Qa.a1, rb[0]); Qa.b0 = Math.min(Qa.b0, rb[1]); Qa.b1 = Math.max(Qa.b1, rb[1]); }); });
var Ra = Qa.a1 - Qa.a0, Sa = Qa.b1 - Qa.b0;
var Ta = u(H.escalas.planta, function (qb) { var rb = 1000 / qb; return Ra * rb + 2 * pa + 6 <= Ma.w && Sa * rb + 2 * pa + Oa <= Ma.h * 0.46; }), Ua = 1000 / Ta;
var Va = Ma.x + (Ma.w - Ra * Ua) / 2, Wa = Ma.y + Oa + pa;
Y(Ja, Ma.x + 4, Ma.y + 2, "PLANTA DO VIGAMENTO DO PISO SECO", "ESC 1:" + Ta + " - topo das vigas principais " + q(i(Ka.niveis.topo_VP, -0.28)) + ", topo dos barrotes " + q(i(Ka.niveis.topo_barrote, -0.12)));
var Xa = da(Ja, { s: Ua, ox: Va, oy: Wa, a0: Qa.a0, b1: Qa.b1 });
var Ya = [Va, Wa, Va + Ra * Ua, Wa + Sa * Ua];
var Za = fa(Ja, Ka, Xa, Ya, { folga: 8 });
var _a = /^PISO_VIGA$/;
var $a = ha(Ja, Ka, Xa, Pa.filter(function (qb) { return _a.test(qb.grupo); }), function () { return "MAD-PRINCIPAL"; })
.concat(ha(Ja, Ka, Xa, Pa.filter(function (qb) { return !_a.test(qb.grupo); }), function () { return "MAD-PECA"; }));
ga(Ja, Ka, Xa, Za.y0 - 2, Za.x0 - 2);
var ab = ia(Ja, $a, Na.marcaDensa, { raio: 24, raio2: 48 });
if (ab.length) Ia.avisos.push("Folha 02: " + ab.length + " marca(s) sem lugar livre na planta do piso: " + ab.slice(0, 8).join(", "));
var bb = Za.y1 + 6;
var cb = Ia.painelCat, db = bb;
var eb = u(H.escalas.paginacao, function (qb) { return Ra * 1000 / qb <= Ma.w * 0.5; }), fb = 1000 / eb;
var gb = Y(Ja, Ma.x + 4, db, "PAGINAÇÃO DO PAINEL WALL 40 mm (" + n(cb.L, 2) + " x " + n(cb.b, 2) + " m)", "ESC 1:" + eb + " - seta = sentido do comprimento da chapa");
var hb = da(Ja, { s: fb, ox: Ma.x + 8, oy: db + gb + 4, a0: Qa.a0, b1: Qa.b1 });
var ib = [];
var jb = [];
Ka.paineisPW.forEach(function (qb, rb) {
var sb = j(qb.contorno_t).map(function (Gb) { return hb.P(Gb[0], Gb[1]); });
if (sb.length < 3) return;
var tb = j(qb.contorno_t).map(function (Gb) { return Gb[0]; }), ub = j(qb.contorno_t).map(function (Gb) { return Gb[1]; });
var vb = Math.max.apply(null, tb) - Math.min.apply(null, tb), wb = Math.max.apply(null, ub) - Math.min.apply(null, ub), xb = Math.max(vb, wb), yb = Math.min(vb, wb);
var zb = !/ducha/i.test(qb.nome) && (xb > cb.L + 0.005 || yb > cb.b + 0.005);
if (zb) ib.push({ nome: qb.nome, L: xb, b: yb });
Ja.poli(sb, zb ? "MAD-PEND" : "MAD-PECA", true, ' data-painel-wall="' + m(qb.id) + '"' + (zb ? ' data-pend="1"' : ""));
var Ab = 0, Bb = 0; sb.forEach(function (Gb) { Ab += Gb[0]; Bb += Gb[1]; }); Ab /= sb.length; Bb /= sb.length;
var Cb = vb >= wb, Db = (xb * fb) * 0.32;
if (yb * fb > 3.2 && xb * fb > 8) {
var Eb = Cb ? [Ab - Db, Bb] : [Ab, Bb - Db], Fb = Cb ? [Ab + Db, Bb] : [Ab, Bb + Db];
Ja.linha(Eb[0], Eb[1], Fb[0], Fb[1], "MAD-FINA"); Ja.seta(Eb[0], Eb[1], Cb ? 1 : 0, Cb ? 0 : 1, 1.4); Ja.seta(Fb[0], Fb[1], Cb ? -1 : 0, Cb ? 0 : -1, 1.4);
}
jb.push({ pw: qb, cont: sb, cx: Ab, cy: Bb, grande: zb });
});
jb.forEach(function (qb) {
var rb = qb.pw.nome.replace(/^Painel Wall 40\s*/i, "").replace(/^[—-]\s*/, "") || String(qb.pw.id);
var sb = U(qb.cont);
ea(Ja, qb.cont, [sb[0], (sb[1] + sb[3]) / 2], [sb[2], (sb[1] + sb[3]) / 2], rb, Na.marcaDensa, { dentro: false, cor: qb.grande ? D : null, raio: 14, attr: ' data-rotulo-pw="' + m(qb.pw.id) + '"' });
});
var kb = db + gb + 4 + Sa * fb + 6;
var lb = [];
var mb = La.painelWall;
if (mb) {
lb.push("Produto: " + mb.produto + (mb.pagina ? " (ficha p. " + mb.pagina + ")" : "") + "; apoios a " + n(mb.vaoApoios_m, 3) + " m (barrotes).");
if (mb.impedeUso) lb.push({ t: "NÃO EXECUTAR: " + mb.conclusao, cor: D, attr: ' data-pend="painel-wall"' });
if (mb.criterio === "desempenho") {
lb.push("Painel de 40 mm de qualquer fabricante, com carga admissível (de serviço) declarada pelo fabricante de no mínimo:");
j(mb.requisitos).forEach(function (qb) { lb.push("  zona " + qb.zona + ": " + n(qb.cargaServicoMin_kN_m2, 2) + " kN/m2 (" + qb.cargaServicoMin_kgf_m2 + " kgf/m2) com apoios a " + n(qb.vao_m, 2) + " m"); });
lb.push("Exigir a ficha ou declaração do fabricante na compra (ver memorial).");
} else j(mb.zonas).forEach(function (qb) { lb.push({ t: "Zona " + qb.zona + ": G + Q = " + n(qb.total, 2) + " kN/m2 x ficha " + n(mb.ficha && mb.ficha.carga_kN_m2, 2) + " kN/m2" + (qb.acimaFicha ? " - ACIMA DA FICHA" : ""), cor: qb.acimaFicha ? D : null }); });
if (mb.fabricanteConfirmado === false && mb.obsFabricante) lb.push({ t: "Fabricante não confirmado: " + mb.obsFabricante, cor: D });
}
if (ib.length) lb.push({ t: ib.length + " contorno(s) da paginação maiores que a chapa " + n(cb.L, 2) + " x " + n(cb.b, 2) + " m (" + ib.slice(0, 6).map(function (qb) { return qb.nome.replace(/^Painel Wall 40\s*/i, "") + " " + n(qb.L, 2) + " x " + n(qb.b, 2); }).join("; ") + (ib.length > 6 ? "…" : "") + "): rever a paginação com o fabricante [PENDENTE].", cor: D, attr: ' data-pend="paginacao"' });
lb.push("Fixação no barrote: ligação L11 (folha 07).");
var nb = Ra * fb + 8;
Ja.textos(Ma.x + 4, kb, lb, Na.nota * 0.9, { wmax: Math.max(120, nb - 4) });
var ob = Ma.x + 4 + Math.max(nb, 150) + 12, pb = Ma.x + Ma.w - ob;
sa(Ja, Ka, Ia, ob, bb, pb, Ma.y + Ma.h - bb - 2);
return { escala: "INDICADA" };
}
function sa(Ia, Ja, Ka, La, Ma, Na, Oa) {
var Pa = Ia.E.T, Qa = Ja.camadas, Ra = Ja.niveis;
if (!Qa || !Qa.pacotes) { Ia.texto(La, Ma + 8, "Camadas do piso não informadas no resultado (acoes.camadasPiso) [PENDENTE].", Pa.nota, { cor: D }); return; }
var Sa = Object.keys(Qa.pacotes);
var Ta = i(Ra.piso_acabado, 0), Ua = i(Ra.topo_concreto, -0.62), Va = Math.max(1, Math.min(Sa.length, Math.floor(Na / 185))), Wa = (Oa - 14) / Math.ceil(Sa.length / Va);
var Xa = u(H.escalas.cortePiso, function (kb) { return (Ta - Ua + 0.05) * 1000 / kb + 36 <= Wa - 4 && 0.34 * 1000 / kb + 19 + 100 <= Na / Va; }), Ya = 1000 / Xa;
var Za = Y(Ia, La, Ma, "CORTE TÍPICO DO PISO EM CAMADAS, POR ZONA", "ESC 1:" + Xa + " - espessuras em cm; a soma das camadas = pacote entre o piso acabado e o topo do Painel Wall");
var _a = i(Ra.piso_acabado, 0), $a = i(Ra.topo_painel, -0.08), ab = i(Ra.topo_barrote, -0.12), bb = i(Ra.topo_VP, -0.28), cb = i(Ra.topo_pilarete, -0.58), db = i(Ra.topo_concreto, -0.62);
var eb = Math.round((_a - $a) * 1000) / 10;
var fb = Math.max(1, Math.min(Sa.length, Math.floor(Na / 185))), gb = Math.ceil(Sa.length / fb), hb = Na / fb, ib = (Oa - Za - 4) / gb, jb = 0.34 * Ya;
Sa.forEach(function (kb, lb) {
var mb = La + (lb % fb) * hb, nb = Ma + Za + 4 + Math.floor(lb / fb) * ib, ob = H.zonasPiso[kb] || kb.toUpperCase();
var pb = (Qa.zonas || {})[kb] || {};
var qb = Y(Ia, mb, nb, ob, pb.area_m2 ? "área " + n(pb.area_m2, 2) + " m2" : null);
var rb = nb + qb + 4, sb = mb + 19, tb = function (Xb) { return rb + (_a - Xb) * Ya; };
var ub = Qa.pacotes[kb], vb = 0, wb = [];
var xb = _a;
ub.forEach(function (Xb) {
var Yb = i(Xb[2], 0) / 100, Zb = tb(xb), _b = tb(xb - Yb);
Ia.linha(sb, _b, sb + jb, _b, "MAD-PECA");
if (/contrapiso|base armada/i.test(Xb[0] + " " + Xb[1])) Ia.hachura(sb, Zb, jb, _b - Zb, 1.4, "MAD-HACHURA");
wb.push({ y: (Zb + _b) / 2, t: (Xb[1] || Xb[0]) + " - " + n(i(Xb[2], 0), 1).replace(",0", "") + " cm", attr: ' data-camada="' + m(kb + "|" + Xb[0] + "|" + i(Xb[2], 0)) + '"', e: i(Xb[2], 0) });
vb += i(Xb[2], 0); xb -= Yb;
});
Ia.ret(sb, tb(_a), jb, tb($a) - tb(_a), "MAD-PECA");
var yb = Math.abs(vb - eb) < 0.05;
var zb = tb($a), Ab = tb(ab);
Ia.ret(sb, zb, jb, Ab - zb, "MAD-CORTE"); Ia.hachura(sb, zb, jb, Ab - zb, 0.9, "MAD-HACHURA");
wb.push({ y: (zb + Ab) / 2, t: "Painel Wall 40 mm - " + n(($a - ab) * 100, 1).replace(",0", "") + " cm", attr: ' data-camada="' + m(kb + "|painel|" + Math.round(($a - ab) * 1000) / 10) + '"' });
var Bb = H.zonaCalculo[kb], Cb = {};
j(Ka.r.piso && Ka.r.piso.pecas).forEach(function (Xb) { if (Xb.zona === Bb && Xb.grupo === "PISO_BARROTE") Cb[Xb.marca] = 1; });
var Db = Ja.secaoDe("PISO_BARROTE", function (Xb) { return Cb[Xb.marca]; }) || Ja.secaoDe("PISO_BARROTE");
var Eb = Db[0] / 100, Fb = Db[1] / 100, Gb = sb + jb / 2 - Eb * Ya / 2;
var Hb = 0; Ja.pecas.forEach(function (Xb) { if (Xb.grupo === "PISO_BARROTE" && Cb[Xb.marca] && Xb.secao && Xb.secao.join("x") === Db.join("x") && Xb.entalhes) Hb = Math.max(Hb, i(Xb.entalhes[0] && (Xb.entalhes[0].h_mm || Xb.entalhes[0].prof_mm), 0) / 1000); });
if (!Hb) Ja.pecas.forEach(function (Xb) { if (Xb.grupo === "PISO_BARROTE" && Cb[Xb.marca] && Xb.secao && Xb.secao.join("x") === Db.join("x") && Xb.rebaixo_apoio_cm) Hb = Math.max(Hb, i(Xb.rebaixo_apoio_cm, 0) / 100); });
Ia.secaoMadeira(Gb, tb(ab), Eb * Ya, Fb * Ya, { attr: ' data-secao-barrote="' + Db.join("x") + '"' });
wb.push({ y: tb(ab) + Fb * Ya / 2, t: "Barrote típico da zona " + Db.join("x") + " cm" + (Hb ? " (entalhe " + n(Hb * 100, 0) + " cm sobre a VP)" : "") });
var Ib = Ja.secaoDe("PISO_VIGA") || [12, 30], Jb = Ib[1] / 100, Kb = tb(bb);
Ia.fibraMadeira(sb - 2, Kb, jb + 4, Jb * Ya, { attr: ' data-secao-vp="' + Ib.join("x") + '"' });
wb.push({ y: Kb + Jb * Ya / 2, t: "Viga principal (VP) " + Ib.join("x") + " cm" });
var Lb = tb(cb), Mb = tb(db);
Ia.ret(sb + jb / 2 - 0.2 * Ya / 2, Mb, 0.2 * Ya, 6, "MAD-CONTEXTO");
var Nb = k(Ra.fixacao), Ob = Nb.indexOf(":") >= 0 ? Nb.slice(Nb.indexOf(":") + 1).trim() : Nb;
if (Mb - Lb > 0.6) wb.push({ y: (Lb + Mb) / 2, t: "Apoio no pilarete: " + (Ob || "conforme a ligação L09") + " (mm)" });
[[_a, "piso acabado"], [$a, null], [ab, null], [bb, null], [db, "topo do concreto"]].forEach(function (Xb) { Ia.linha(sb - 6, tb(Xb[0]), sb - 1, tb(Xb[0]), "MAD-FINA"); });
var Pb = sb - 7;
Ia.texto(Pb, tb(_a) - 0.6, q(_a), Pa.cota * 0.9, { al: "D", attr: ' data-nivel="pa"' });
Ia.texto(Pb, tb($a) + 2.6, q($a), Pa.cota * 0.9, { al: "D" });
Ia.texto(Pb, tb(ab) + 4.8, q(ab), Pa.cota * 0.9, { al: "D" });
Ia.texto(Pb, tb(bb) + 2.6, q(bb), Pa.cota * 0.9, { al: "D" });
Ia.texto(Pb, tb(db) + 2.6, q(db), Pa.cota * 0.9, { al: "D" });
var Qb = sb + jb + 6, Rb = Pa.nota * 0.84, Sb = Rb * 1.55, Tb = Math.min(wb[0].y, tb(_a) + 1), Ub = -1e9, Vb = hb - (Qb - mb) - 4;
wb.forEach(function (Xb) {
var Yb = Math.max(Xb.y, Ub + Sb), Zb = M(Xb.t, Rb, Vb);
Ia.linha(sb + jb, Xb.y, Qb - 1, Yb - 0.3 * Rb, "MAD-FINA"); Ia.ponto(sb + jb - 1.2, Xb.y, 0.3);
Zb.forEach(function (_b, $b) { Ia.texto(Qb, Yb + $b * Rb * 1.3, _b, Rb, { cor: Xb.cor, attr: $b ? "" : Xb.attr }); });
Ub = Yb + (Zb.length - 1) * Rb * 1.3;
});
void Tb;
var Wb = Math.max(tb(db) + 12, Ub + Sb + 2);
Ia.texto(sb - 17, Wb, "Soma das camadas = " + n(vb, 1) + " cm (pacote " + n(eb, 1) + " cm)" + (yb ? "" : " - NÃO FECHA"), Pa.nota * 0.84, { cor: yb ? null : D, attr: ' data-pacote="' + m(kb + "|" + Math.round(vb * 10) / 10 + "|" + eb) + '"' });
});
}
function ta(Ia, Ja) {
var Ka = Ia.D, La = Ia.d, Ma = Ia.r, Na = Ia.geo.area, Oa = Ka.E.T, Pa = 16;
var Qa = Ja === "inferior" ? /^COB_INF_|^FORRO_/ : /^COB_SUP_/;
var Ra = La.pecas.filter(function (Ob) { return Qa.test(Ob.grupo); });
var Sa = La.pecas.filter(function (Ob) { return Ob.grupo === "PILAR_PECA"; });
if (!Ra.length) { Ka.texto(Na.x + 10, Na.y + 20, "Fonte sem peças da cobertura " + Ja + ".", Oa.titulo, { cor: D }); return { escala: "INDICADA" }; }
var Ta = ka(Ra.concat(Sa), function (Ob) { return [Ob[0], Ob[1]]; }), Ua = Ta.a1 - Ta.a0 + 0.3, Va = Ta.b1 - Ta.b0 + 0.3;
Ta.a0 -= 0.15; Ta.b1 += 0.15;
var Wa = Ja === "superior" ? 0.36 : 0.30;
var Xa = u(H.escalas.planta, function (Ob) { var Pb = 1000 / Ob; return Ua * Pb + 2 * pa + 6 <= Na.w && Va * Pb + 2 * pa + Pa <= Na.h * Wa * 2.0; }), Ya = 1000 / Xa;
var Za = Na.x + (Na.w - Ua * Ya) / 2, _a = Na.y + Pa + pa;
var $a = Ra.map(function (Ob) { return Math.max(Ob.p0[2], Ob.p1[2]); }), ab = Math.max.apply(null, $a), bb = Math.min.apply(null, Ra.map(function (Ob) { return Math.min(Ob.p0[2], Ob.p1[2]); }));
Y(Ka, Na.x + 4, Na.y + 2, Ja === "inferior" ? "PLANTA DA ESTRUTURA DA COBERTURA INFERIOR E DO FORRO" : "PLANTA DA ESTRUTURA DA COBERTURA SUPERIOR", "ESC 1:" + Xa + " - eixo das vigas de " + q(bb) + " a " + q(ab));
var cb = da(Ka, { s: Ya, ox: Za, oy: _a, a0: Ta.a0, b1: Ta.b1 });
var db = fa(Ka, La, cb, [Za, _a, Za + Ua * Ya, _a + Va * Ya], { folga: 8 });
La.pilares.forEach(function (Ob) { Ob.pecas.forEach(function (Pb) { var Qb = cb.peca({ p0: Pb.p0, p1: [Pb.p0[0], Pb.p0[1], Pb.p0[2] + 0.01], dl: Pb.dl, ext: [0.01, Pb.ext[1], Pb.ext[2]] }); Ka.secaoMadeira(U(Qb.casco)[0], U(Qb.casco)[1], U(Qb.casco)[2] - U(Qb.casco)[0], U(Qb.casco)[3] - U(Qb.casco)[1]); }); });
var eb = Ra.filter(function (Ob) { return /VIGA/.test(Ob.grupo); });
var fb = ha(Ka, La, cb, eb, function () { return "MAD-PRINCIPAL"; }).concat(ha(Ka, La, cb, Ra.filter(function (Ob) { return !/VIGA/.test(Ob.grupo); }), function (Ob) { return /FORRO/.test(Ob.grupo) ? "MAD-PECA" : "MAD-PECA"; }));
ga(Ka, La, cb, db.y0 - 2, db.x0 - 2);
var gb = [];
if (Ja === "superior") {
var hb = eb.filter(function (Ob) { return Math.abs(Ob.p1[2] - Ob.p0[2]) > 0.005; });
if (hb.length) {
var ib = hb[0], jb = s(ib.p1[0] - ib.p0[0], ib.p1[1] - ib.p0[1]), kb = Math.abs(ib.p1[2] - ib.p0[2]) / jb, lb = ib.p1[2] > ib.p0[2] ? ib.p1 : ib.p0, mb = ib.p1[2] > ib.p0[2] ? ib.p0 : ib.p1;
var nb = cb.P(lb[0], lb[1]), ob = cb.P(mb[0], mb[1]), pb = Ka.procura([(nb[0] + ob[0]) / 2 + 22, (nb[1] + ob[1]) / 2], 26, 8, [db.x0, db.y0, db.x1, db.y1]);
if (pb) { var qb = (ob[1] - nb[1]) >= 0 ? 1 : -1; Ka.linha(pb[0] - 9, pb[1] - qb * 3, pb[0] - 9, pb[1] + qb * 3, "MAD-FINA"); Ka.seta(pb[0] - 9, pb[1] + qb * 3, 0, -qb, 1.6); Ka.texto(pb[0] - 6.5, pb[1], "i = " + n(kb * 100, 1) + " %", Oa.cota, { meio: true, attr: ' data-inclinacao="' + n(kb * 100, 1) + '"' }); }
gb.push("Vigas da cobertura superior inclinadas: i = " + n(kb * 100, 1) + " % (eixo de " + q(mb[2]) + " a " + q(lb[2]) + "); seta = sentido da descida.");
}
}
var rb = ia(Ka, fb, Oa.marcaDensa, { raio: 22 });
if (rb.length) Ia.avisos.push("Folha " + (Ja === "inferior" ? "03" : "04") + ": " + rb.length + " marca(s) sem lugar livre: " + rb.slice(0, 8).join(", "));
var sb = db.y1 + 8, tb = Na.x + 4;
var ub = j(Ma.reprovacoes).filter(function (Ob) { return Ra.some(function (Pb) { return La.reprov[Pb.id] && La.reprov[Pb.id].grupo === Ob.grupo; }); });
var vb = [];
ub.forEach(function (Ob) {
var Pb = {}; Ra.forEach(function (Qb) { if (La.reprov[Qb.id] && La.reprov[Qb.id].grupo === Ob.grupo && Qb.marca) Pb[Qb.marca] = 1; });
vb.push({ t: "NÃO ATENDE (NÃO EXECUTAR): " + Ob.funcao + " - " + Ob.membros.length + " membro(s), eta até " + n(Ob.etaMax, 2) + "; peças em vermelho: " + Object.keys(Pb).sort(t).join(", ") + ".", cor: D, attr: ' data-pend="reprovacao"' });
if (Ob.mecanismo) vb.push({ t: "Mecanismo: " + Ob.mecanismo, cor: D });
j(Ob.alternativas).forEach(function (Qb, Rb) { vb.push({ t: "Alternativa " + (Rb + 1) + " (decisão do RT): " + Qb, cor: D }); });
});
var wb = {};
Ra.forEach(function (Ob) { var Pb = Ob.marca + "|" + B(Ob.secao) + "|" + o(Ob.comp); var Qb = wb[Pb] = wb[Pb] || { marca: Ob.marca, sec: B(Ob.secao), L: Ob.comp, n: 0, esp: Ob.especie, grupo: Ob.grupo, red: false }; Qb.n++; if (La.reprov[Ob.id]) Qb.red = true; });
var xb = Object.keys(wb).map(function (Ob) { return wb[Ob]; }).sort(function (Ob, Pb) { return t(Ob.marca, Pb.marca); }).map(function (Ob) {
var Pb = Ob.red ? D : null;
return [{ t: _(Ob.marca, Ob.esp, Ob.sec, Ob.L), cor: Pb, al: "E", attr: ' data-notacao="' + m(Ob.marca) + '"' }, { t: k((La.grupoDef[Ob.grupo] || {}).descricao || Ob.grupo), cor: Pb }, { t: String(Ob.n), cor: Pb }];
});
var yb = [{ t: ["PEÇA", "marca - espécie b x h x comprimento (cm)"], al: "E" }, { t: "FUNÇÃO", al: "E" }, { t: "QUANT." }];
var zb = Y(Ka, tb, sb, "PEÇAS DA COBERTURA " + Ja.toUpperCase() + (Ja === "inferior" ? " E DO FORRO" : ""), null) + 1;
var Ab = Na.y + Na.h - 2 - sb - zb, Bb = Math.max(6, Math.floor((Ab - 12) / 4.6)), Cb = [], Db = [];
for (var Eb = 0; Eb < xb.length; Eb += Bb) Cb.push(xb.slice(Eb, Eb + Bb));
var Fb = tb;
Cb.forEach(function (Ob) { var Pb = Ka.tabela(Fb, sb + zb, yb, Ob, {}); Db.push(Pb); Fb += Pb.w + 8; });
var Gb = Fb + 4, Hb = Na.x + Na.w - Gb - 2;
if (Ja === "superior") {
var Ib = sb;
var Jb = Y(Ka, Gb, Ib, "VIDRO DA COBERTURA", null) + 1;
var Kb = [{ t: "Vidro laminado sobre as vigas da cobertura superior: composição, espessura, paginação, apoio mínimo, inclinação mínima e fixação NÃO CALCULADOS - a NBR 7199:2025 não tem texto na biblioteca da RA [PENDENTE].", cor: D, attr: ' data-pend="vidro"' },
{ t: "Flecha das vigas sob o vidro não verificada pela análise global (limite depende da NBR 7199:2025) [PENDENTE].", cor: D }].concat(gb);
var Lb = Ka.textos(Gb, Ib + Jb, Kb, Oa.nota * 0.92, { wmax: Math.max(60, Hb) });
var Mb = Ib + Jb + Lb + 8;
ua(Ka, La, Ia, Gb, Mb, Hb, Na.y + Na.h - Mb - 2);
} else {
var Nb = vb.concat(["Forro (barrotes BF) apoiado no nível " + q(Math.min.apply(null, Ra.filter(function (Ob) { return /FORRO/.test(Ob.grupo); }).map(function (Ob) { return Ob.p0[2]; }).concat([ab]))) + "; vigas e bloqueadores da cobertura no eixo " + q(ab) + ".",
"Ligações: vigas no pilar L03; peça de topo na lateral da viga L04 (longarina: L08); folha 07."]);
Ka.textos(Gb, sb, Nb, Oa.nota * 0.92, { wmax: Math.max(60, Hb) });
}
return { escala: "INDICADA" };
}
function ua(Ia, Ja, Ka, La, Ma, Na, Oa) {
var Pa = Ia.E.T, Qa = Ja.pilares[0]; if (!Qa || Oa < 40) return;
var Ra = Ja.pecas.filter(function (jb) { return jb.grupo === "COB_SUP_VIGA"; }), Sa = Ja.pecas.filter(function (jb) { return jb.grupo === "COB_INF_VIGA"; });
var Ta = Ra.filter(function (jb) { return Math.abs(jb.p0[1] - jb.p1[1]) > 1; }), Ua = null, Va = 1e9;
Ta.forEach(function (jb) { Ja.eixosX.forEach(function (kb) { var lb = Math.abs(jb.p0[0] - kb.v); if (lb < Va) { Va = lb; Ua = jb; } }); });
if (!Ua) Ua = Ta[0];
if (!Ua) return;
var Wa = Sa.filter(function (jb) { return Math.abs(jb.p0[1] - jb.p1[1]) > 1 && Math.abs(jb.p0[0] - Ua.p0[0]) < 0.2; })[0] || null;
var Xa = Ja.pecas.filter(function (jb) { return /^FORRO_/.test(jb.grupo) && Math.abs(jb.p0[1] - jb.p1[1]) > 0.3 && Math.abs(jb.p0[0] - Ua.p0[0]) < 0.2; });
var Ya = Math.min(Ua.p0[1], Ua.p1[1]) - 0.2, Za = Math.max(Ua.p0[1], Ua.p1[1]) + 0.2, _a = Math.max(Ua.p0[2], Ua.p1[2]) + 0.25, $a = (Wa ? Wa.p0[2] : Ua.p0[2]) - 0.6;
var ab = u([20, 25, 50], function (jb) { return (Za - Ya) * 1000 / jb + 30 <= Na && (_a - $a) * 1000 / jb + 24 <= Oa; }), bb = 1000 / ab;
var cb = Y(Ia, La, Ma, "CORTE TRANSVERSAL TÍPICO DAS COBERTURAS (x = " + n(Ua.p0[0], 2) + " m)", "ESC 1:" + ab);
var db = da(Ia, { s: bb, ox: La + 20, oy: Ma + cb + 6, e1: [0, 1, 0], e2: [0, 0, 1], a0: Ya, b1: _a });
var eb = [];
Ja.pilares.filter(function (jb) { return Math.abs(jb.x - Ua.p0[0]) < 0.35; }).forEach(function (jb) { var kb = db.P(jb.y - jb.by / 2, Math.min(_a - 0.02, jb.z1)), lb = db.P(jb.y + jb.by / 2, $a); Ia.ret(kb[0], kb[1], lb[0] - kb[0], lb[1] - kb[1], "MAD-PECA", ' data-corte-pilar="' + jb.nome + '"'); Ia.texto((kb[0] + lb[0]) / 2, lb[1] + 4.2, jb.nome, Pa.marcaDensa, { al: "C" }); });
[Ua, Wa].concat(Xa).filter(Boolean).forEach(function (jb) { var kb = db.peca(jb); Ia.poli(kb.casco, /FORRO/.test(jb.grupo) ? "MAD-PECA" : "MAD-PRINCIPAL", true, ' data-corte-peca="' + m(jb.marca || "") + '"'); eb.push({ p: jb, g: kb, red: !!Ja.reprov[jb.id] }); });
var fb = [Math.min(Ua.p0[2], Ua.p1[2]), Math.max(Ua.p0[2], Ua.p1[2])].concat(Wa ? [Wa.p0[2]] : []).concat(Xa.length ? [Xa[0].p0[2]] : []);
var gb = []; fb.forEach(function (jb) { var kb = db.P(Za, jb); var lb = kb[1]; gb.forEach(function (mb) { if (Math.abs(mb - lb) < 5) lb = mb + 5; }); gb.push(lb); Ia.linha(kb[0] - 2, kb[1], kb[0] + 3, lb, "MAD-FINA"); Ia.nivel(kb[0] + 4, lb, q(jb), 1); });
ia(Ia, eb, Pa.marcaDensa, { raio: 18 });
var hb = db.P(Ya + 0.2, $a), ib = db.P(Za - 0.2, $a);
Ia.cota(hb[0], hb[1] + 6, ib[0], ib[1] + 6, -2, o(Za - Ya - 0.4), { attrs: [' data-cota="vao-transversal"'] });
}
function va(Ia) {
var Ja = Ia.D, Ka = Ia.d, La = Ia.r, Ma = Ia.geo.area, Na = Ja.E.T;
var Oa = Ka.paineis; if (!Oa.length) { Ja.texto(Ma.x + 10, Ma.y + 20, "Fonte sem painéis de wood frame.", Na.titulo, { cor: D }); return { escala: "INDICADA" }; }
var Pa = (La.paredes && La.paredes.premissas) || {}, Qa = La.paredesPremissas && La.paredesPremissas.catalogo, Ra = (La.paredes && La.paredes.paineis) || {};
var Sa = Qa ? i(Qa.largura_m, 1.2) : 1.2, Ta = Qa ? i(Qa.altura_m, 2.4) : 2.4;
var Ua = 4, Va = 16, Wa = 27, Xa = 20, Ya = Math.ceil(Oa.length / Ua);
function Za(gb) { return Math.max(0, -Math.min.apply(null, [0].concat(gb.ferr.map(function (hb) { return Math.min(hb.p0[2], hb.p1[2]); })))); }
function _a(gb) { var hb = []; for (var ib = 0; ib < Ya; ib++) { var jb = 0; Oa.slice(ib * Ua, ib * Ua + Ua).forEach(function (kb) { jb = Math.max(jb, (kb.z1 - kb.z0) * gb + Math.max(8, Za(kb) * gb + 4)); }); hb.push(jb + 6 + Wa); } return hb; }
var $a = u([20, 25, 30, 50], function (gb) {
var hb = 1000 / gb, ib = Math.max.apply(null, Oa.map(function (jb) { return (jb.s1 - jb.s0) * hb; }));
return Ua * (ib + 22) + (Ua - 1) * Va <= Ma.w - 6 && _a(hb).reduce(function (jb, kb) { return jb + kb; }, 0) + Xa <= Ma.h - 4;
}), ab = 1000 / $a;
var bb = (Ma.w - 6) / Ua, cb = _a(ab), db = [Ma.y + 2]; cb.forEach(function (gb, hb) { db.push(db[hb] + gb); });
Oa.forEach(function (gb, hb) {
var ib = hb % Ua, jb = Math.floor(hb / Ua), kb = Ma.x + 4 + ib * bb + 14, lb = db[jb];
var mb = Math.max.apply(null, Oa.slice(jb * Ua, jb * Ua + Ua).map(function (Kb) { return (Kb.z1 - Kb.z0) * ab; }));
var nb = lb + 6 + mb, ob = da(Ja, { s: ab, ox: kb, oy: nb, e1: gb.u, e2: [0, 0, 1], a0: gb.s0, b1: 0 });
var pb = Ra[gb.num] || null, qb = Pa.reforco && Pa.reforco[gb.num];
var rb = gb.pecas.filter(function (Kb) { return Kb.grupo !== "WF_CHAPA"; });
var sb = ha(Ja, Ka, ob, rb, function (Kb) { return /GUIA_SUP/.test(Kb.grupo) && Kb.secao && Kb.secao[1] >= 20 ? "MAD-PRINCIPAL" : "MAD-PECA"; });
gb.ferr.forEach(function (Kb) { var Lb = ob.peca(Kb); Ja.poli(Lb.casco, "MAD-FERRAGEM", true, ' data-peca="' + m(Kb.id) + '" data-ferragem="1"'); });
var tb = gb.pecas.filter(function (Kb) { return Kb.grupo === "WF_CHAPA"; });
tb.concat(gb.chapasPlano || []).forEach(function (Kb) { Ja.add('<g data-peca="' + m(Kb.id) + '" data-chapa="1"></g>'); });
var ub = gb.s0 + 0.06, vb = gb.s1 - 0.06, wb = gb.z1 - 0.1;
for (var xb = ub + Sa; xb < vb - 0.05; xb += Sa) { var yb = ob.P(xb, 0.02), zb = ob.P(xb, wb); Ja.linha(yb[0], yb[1], zb[0], zb[1], "MAD-OCULTA", ' data-junta-chapa="1"'); }
if (wb > Ta + 0.02) { var Ab = ob.P(ub, Ta), Bb = ob.P(vb, Ta); Ja.linha(Ab[0], Ab[1], Bb[0], Bb[1], "MAD-OCULTA", ' data-junta-chapa="1"'); }
var Cb = ob.P(ub, 0), Db = ob.P(vb, 0), Eb = ob.P(ub, wb);
Ja.cota(Cb[0], Cb[1], Db[0], Db[1], -6, o(vb - ub), { semExt: false, attrs: [' data-cota="painel-L"'] });
Ja.cota(Cb[0], Cb[1], Eb[0], Eb[1], 6, o(wb), { attrs: [' data-cota="painel-H"'] });
var Fb = ia(Ja, sb, Na.marcaDensa, { raio: 12, raio2: 24, umaPorMarca: true, area: [kb - 14, lb, kb + bb - 16, nb + 8] });
void Fb;
var Gb = nb + Math.max(8, Za(gb) * ab + 4);
var Hb = Y(Ja, kb - 12, Gb, "PAINEL " + gb.nome, "ESC 1:" + $a);
var Ib = [];
if (pb) Ib.push({ t: "FvRd = " + n(pb.FvRd_kN, 2) + " kN; K = " + n(pb.K_kN_m, 1) + " kN/m" + (pb.reforco ? " (reforço " + pb.reforco.faces + " faces: " + n(pb.reforco.FvRd_kN, 2) + " kN)" : ""), attr: ' data-painel-fvrd="' + gb.num + '"' });
Ib.push("Chapa " + (Qa ? Qa.produto : "do fechamento") + "; pregos " + n(j(qb && qb[2] ? qb[2] : Pa.prego_mm)[0] || Pa.prego_mm && Pa.prego_mm[0], 1) + "x" + n(j(qb && qb[2] ? qb[2] : Pa.prego_mm)[1] || Pa.prego_mm && Pa.prego_mm[1], 1) + " a " + o(qb ? i(qb.s_m, qb[1]) || i(qb[1], 0.16) : i(Pa.s_pregos_m, 0.16)) + " cm na borda" + (qb ? " (" + (qb.faces || qb[0]) + " faces)" : ""));
var Jb = gb.ferr.filter(function (Kb) { return /^Chapa do hold-down/.test(Kb.nome); }).length;
if (Jb) Ib.push("Hold-downs: " + Jb + " chapa(s) - L05 (folha 07)");
Ja.textos(kb - 12, Gb + Hb, Ib, Na.nota * 0.84, { wmax: bb - 6 });
});
var eb = Ma.y + Ma.h - Xa;
var fb = [{ t: "Solicitação de cálculo dos painéis e dos hold-downs não calculada: os painéis trazem a resistência (FvRd) e a rigidez, sem eta [PENDENTE].", cor: D, attr: ' data-pend="paineis"' }];
if (Qa && Qa.decisaoRT) fb.push("Chapa de contraventamento: " + Qa.produto + " - " + Qa.decisaoRT.replace(/^Decisão do RT \(([^)]*)\): .*$/, "decisão do RT de $1") + " (no lugar do OSB da fonte R03).");
else if (Qa) fb.push({ t: "Confirmar o " + Qa.produto + " como chapa de contraventamento (premissa pelo orçamento; a fonte R03 traz OSB) [PENDENTE].", cor: D });
fb.push("Juntas tracejadas = paginação da chapa " + n(Sa, 2) + " x " + n(Ta, 2) + " m a partir da extremidade esquerda do painel; montantes a no máximo " + (Qa ? Qa.montantesMaxCm : 60) + " cm; pregação L07.");
Ja.textos(Ma.x + 4, eb, fb, Na.nota * 0.88, { wmax: Ma.w - 8 });
return { escala: "1:" + $a };
}
function wa(Ia) {
var Ja = Ia.D, Ka = Ia.d, La = Ia.r, Ma = Ia.geo.area, Na = Ja.E.T;
if (!Ka.pilares.length) { Ja.texto(Ma.x + 10, Ma.y + 20, "Fonte sem pilares compostos.", Na.titulo, { cor: D }); return { escala: "INDICADA" }; }
var Oa = Math.max.apply(null, Ka.pilares.map(function (Wb) { return Wb.z1 - Wb.z0; })), Pa = Ka.pilares.length;
var Qa = u([20, 25, 50], function (Wb) { return Oa * 1000 / Wb + 40 <= Ma.h * 0.5 && Pa * 40 <= Ma.w - 40; }), Ra = 1000 / Qa;
var Sa = Math.min(58, (Ma.w - 40) / Pa), Ta = Ma.y + 2;
var Ua = Y(Ja, Ma.x + 4, Ta, "ELEVAÇÃO DOS PILARES COMPOSTOS 4 x (" + B(Ka.pilares[0].pecas[0].secao) + ") COM OS BLOQUEADORES", "ESC 1:" + Qa + " - cotas dos bloqueadores (eixo) a partir do pé do pilar, em cm");
var Va = Math.min.apply(null, Ka.pilares.map(function (Wb) { return Wb.z0; })), Wa = Math.max.apply(null, Ka.pilares.map(function (Wb) { return Wb.z1; }));
var Xa = Ta + Ua + 12 + Wa * Ra, Ya = Ma.x + 4 + 34 + (Ma.w - 40 - Pa * Sa) / 2;
Ka.pilares.forEach(function (Wb, Xb) {
var Yb = Ya + Xb * Sa + Sa / 2, Zb = da(Ja, { s: Ra, ox: Yb, oy: Xa, e1: [1, 0, 0], e2: [0, 0, 1], a0: Wb.x, b1: 0 });
var _b = {}; Wb.pecas.forEach(function (jc) { var kc = Math.round(jc.p0[0] * 1000); if (!_b[kc]) { _b[kc] = jc; var lc = Zb.peca(jc); Ja.poli(lc.casco, Ka.reprov[jc.id] ? "MAD-PEND" : "MAD-PECA", true, ' data-peca="' + m(jc.id) + '"'); } else Ja.add('<g data-peca="' + m(jc.id) + '"></g>'); });
var $b = Wb.bloq.map(function (jc) { var kc = Zb.peca(jc); Ja.poli(kc.casco, "MAD-PRINCIPAL", true, ' data-peca="' + m(jc.id) + '"'); return { p: jc, g: kc, red: false }; });
Wb.itensBloq = $b;
var ac = Zb.P(Wb.x - Wb.bx / 2, Wb.z0), bc = [[ac[0], ac[1]]], cc = [], dc = Wb.z0;
Wb.bloq.forEach(function (jc) { var kc = (jc.p0[2] + jc.p1[2]) / 2, lc = Zb.P(Wb.x - Wb.bx / 2, kc); bc.push([lc[0], lc[1]]); cc.push(o(kc - dc)); dc = kc; });
var ec = Zb.P(Wb.x - Wb.bx / 2, Wb.z1); bc.push([ec[0], ec[1]]); cc.push(o(Wb.z1 - dc));
Ja.cadeia(bc, 6, cc, { attrs: cc.map(function () { return ' data-cota="bloq-' + Wb.nome + '"'; }) });
var fc = Zb.P(Wb.x + Wb.bx / 2, Wb.z0), gc = Zb.P(Wb.x + Wb.bx / 2, Wb.z1);
Ja.cota(fc[0], fc[1], gc[0], gc[1], -5, o(Wb.z1 - Wb.z0), { attrs: [' data-cota="pilar-L-' + Wb.nome + '"'] });
Ja.texto(Yb, Xa - Wa * Ra - 5, Wb.nome, Na.pilar, { al: "C", attr: ' data-pilar="' + Wb.nome + '"' });
Ja.texto(Yb, ac[1] + 4.5 + Na.marcaDensa, "eixo " + Wb.eixo, Na.marcaDensa, { al: "C" });
var hc = Wb.pecas.map(function (jc) { return jc.marca; }).filter(Boolean), ic = {};
hc.filter(function (jc) { if (ic[jc]) return false; ic[jc] = 1; return true; }).forEach(function (jc, kc) { Ja.texto(Yb + (kc % 2 ? 1 : -1) * 0.8, ac[1] + 9.5 + Na.marcaDensa + Math.floor(kc / 2) * Na.marcaDensa * 1.5, jc, Na.marcaDensa, { al: kc % 2 ? "E" : "D", attr: ' data-rotulo="' + m(jc) + '"' }); });
});
Ka.pilares.forEach(function (Wb) { ia(Ja, Wb.itensBloq || [], Na.marcaDensa, { raio: 16, umaPorMarca: true }); });
var Za = Ma.x + 6;
[Va, 0, Wa].forEach(function (Wb) { var Xb = Xa - Wb * Ra; Ja.linha(Za + 17, Xb, Za + 23, Xb, "MAD-FINA"); Ja.texto(Za + 16, Xb + 1, q(Wb), Na.cota * 0.9, { al: "D" }); });
var _a = Xa - Va * Ra + 28;
var $a = {}; j(La.verificacoes).forEach(function (Wb) { if (Wb.pilar) $a[Wb.pilar] = Wb; });
var ab = [{ t: "PILAR" }, { t: "EIXO" }, { t: "PEÇAS" }, { t: "BLOQUEADORES" }, { t: ["COMPR.", "(cm)"] }, { t: "ESPÉCIE" }, { t: "beta" }, { t: ["L0", "(cm)"] }, { t: "eta" }, { t: "GOVERNA" }, { t: "SITUAÇÃO" }];
var bb = Ka.pilares.map(function (Wb) {
var Xb = $a[Wb.nome], Yb = Xb && !Xb.ok ? D : null, Zb = Wb.pecas.map(function ($b) { return $b.marca; }).filter(Boolean), _b = Wb.bloq.map(function ($b) { return $b.marca; }).filter(Boolean);
return [{ t: Wb.nome, attr: ' data-pilar-linha="' + Wb.nome + '"' }, Wb.eixo, Zb.length + " (" + Zb[0] + (Zb.length > 1 ? " a " + Zb[Zb.length - 1] : "") + ")", _b.length + " (" + (_b.filter(function ($b, ac) { return _b.indexOf($b) === ac; }).join(", ") || "-") + ")", o(Wb.z1 - Wb.z0), Wb.pecas[0].especie ? $(Wb.pecas[0].especie) : "-",
Xb ? n(Xb.beta, 2) : "-", Xb && Xb.L0 ? o(Xb.L0) : "-", { t: Xb ? n(Xb.eta, 2) : "-", cor: Yb }, Xb ? Xb.governa : "-", { t: Xb ? (Xb.ok ? "ATENDE" : "NÃO ATENDE") : "SEM VERIFICAÇÃO", cor: Xb && Xb.ok ? null : D }];
});
var cb = Y(Ja, Ma.x + 4, _a, "QUADRO DOS PILARES COMPOSTOS", "flexocompressão do cálculo (NBR 7190-1:2022); L0 = beta x L") + 1;
var db = Ja.tabela(Ma.x + 4, _a + cb, ab, bb, {});
var eb = La.analise && La.analise.estabilidade;
if (eb && eb.alphaCrMin != null) Ja.textos(Ma.x + 4, _a + cb + db.h + 3, ["Estabilidade global (autovalor): alfa_cr = " + n(eb.alphaCrMin, 1) + (eb.combinacaoCritica ? " em " + eb.combinacaoCritica : "") + "; beta de projeto = máx(1,0; beta do autovalor); L = altura total do pilar (pé ao topo)."], Na.nota * 0.86, { wmax: db.w });
var fb = Ma.x + 4 + db.w + 16, gb = Ka.pilares[0], hb = gb.pecas[0].secao || [7, 7], ib = gb.bloq[0], jb = 5, kb = 1000 / jb;
var lb = Y(Ja, fb, _a, "SEÇÃO NO BLOQUEADOR (" + gb.nome + ")", "ESC 1:" + jb);
var mb = fb + 14 + gb.bx * kb / 2, nb = _a + lb + 10 + gb.by * kb / 2, ob = gb.bx - 2 * hb[0] / 100;
function pb(Wb, Xb) { return [mb + Wb * kb, nb - Xb * kb]; }
if (ib) {
var qb = gb.bx / 2, rb = ob / 2;
Ja.poli([pb(-rb, -qb), pb(rb, -qb), pb(rb, -rb), pb(qb, -rb), pb(qb, rb), pb(rb, rb), pb(rb, qb), pb(-rb, qb), pb(-rb, rb), pb(-qb, rb), pb(-qb, -rb), pb(-rb, -rb)], "MAD-PRINCIPAL", true, ' data-bloq-secao="1"');
[-1, 1].forEach(function (Wb) { var Xb = pb(-qb - 0.015, Wb * rb * 0.5), Yb = pb(qb + 0.015, Wb * rb * 0.5); Ja.linha(Xb[0], Xb[1], Yb[0], Yb[1], "MAD-FERRAGEM"); var Zb = pb(Wb * rb * 0.5, -qb - 0.015), _b = pb(Wb * rb * 0.5, qb + 0.015); Ja.linha(Zb[0], Zb[1], _b[0], _b[1], "MAD-FERRAGEM"); });
}
gb.pecas.forEach(function (Wb) { var Xb = mb + (Wb.p0[0] - gb.x) * kb - hb[0] / 200 * kb, Yb = nb - (Wb.p0[1] - gb.y) * kb - hb[1] / 200 * kb; Ja.secaoMadeira(Xb, Yb, hb[0] / 100 * kb, hb[1] / 100 * kb); });
Ja.cota(mb - gb.bx * kb / 2, nb + gb.by * kb / 2, mb + gb.bx * kb / 2, nb + gb.by * kb / 2, -6, p(gb.bx), {});
var sb = (Ka.lig.L02 || [])[0], tb = mb + gb.bx * kb / 2 + 8, ub = Na.nota * 0.84;
if (ib) Ja.chamada(mb + ob * kb * 0.3, nb - ob * kb * 0.1, tb + 4, nb - gb.by * kb / 2 + 2, ["bloqueador em cruz " + B(ib.secao) + " x " + o(ib.ext[0]) + " cm"], { h: ub });
Ja.chamada(mb + gb.bx * kb / 2 - 3, nb + gb.by * kb / 2 - 3, tb + 4, nb + gb.by * kb / 2 - 8, ["peça " + B(hb) + " cm (4 por pilar)"], { h: ub });
if (sb) Ja.chamada(mb + gb.bx * kb / 2 + 1.2, nb - ob * kb * 0.25, tb + 4, nb + 3, ["L02: barras M10 (2 por braço)"], { h: ub });
if (sb) Ja.textos(fb, nb + gb.by * kb / 2 + 12, [{ t: "L02: " + sb.descricao + (sb.eta != null ? " - eta = " + n(sb.eta, 2) + " (" + sb.governante + ")." : "."), attr: ' data-lig-l02="1"' }], ub, { wmax: 112 });
var vb = fb + 128, wb = (Ka.lig.L01 || [])[0], xb = Ka.niveis, yb = 5, zb = 1000 / yb, Ab = Ma.x + Ma.w - vb - 2;
var Bb = Y(Ja, vb, _a, "PÉ DO PILAR (L01)", "ESC 1:" + yb);
var Cb = i(xb.topo_concreto, -0.62), Db = i(xb.topo_pilarete, gb.z0), Eb = vb + 32, Fb = 0.36, Gb = _a + Bb + 8;
function Hb(Wb) { return Gb + (Db + Fb - Wb) * zb; }
var Ib = hb[0] / 100 * zb;
Ja.fibraMadeira(Eb - gb.bx * zb / 2, Hb(Db + Fb), Ib, Fb * zb, { vertical: true });
Ja.fibraMadeira(Eb + gb.bx * zb / 2 - Ib, Hb(Db + Fb), Ib, Fb * zb, { vertical: true });
var Jb = gb.bloq.filter(function (Wb) { return Math.min(Wb.p0[2], Wb.p1[2]) < Db + 0.1; })[0];
if (Jb) { var Kb = Math.min(Jb.p0[2], Jb.p1[2]), Lb = Math.min(Db + Fb, Math.max(Jb.p0[2], Jb.p1[2])); Ja.ret(Eb - (gb.bx / 2 - hb[0] / 100) * zb, Hb(Lb), (gb.bx - 2 * hb[0] / 100) * zb, (Lb - Kb) * zb, "MAD-PRINCIPAL", ' data-bloq-base="1"'); }
var Mb = 0.09;
Ja.ret(Eb - 0.2 * zb, Hb(Cb), 0.4 * zb, Mb * zb, "MAD-CONTEXTO"); Ja.hachura(Eb - 0.2 * zb, Hb(Cb), 0.4 * zb, Mb * zb, 2.2, "MAD-CONTEXTO");
Ja.ret(Eb - gb.bx * zb / 2 - 1.5, Hb(Db), gb.bx * zb + 3, (Db - Cb) * zb, "MAD-FINA", ' data-apoio-l01="1"');
var Nb = wb ? /x\s*(\d+)/.exec(wb.descricao) : null, Ob = wb ? /(\d+)\s*mm no pilarete/.exec(wb.descricao) : null, Pb = Nb ? +Nb[1] / 1000 : null, Qb = Ob ? +Ob[1] / 1000 : null;
if (Pb && Qb) Ja.linha(Eb, Hb(Cb - Math.min(Qb, Mb)), Eb, Hb(Math.min(Db + Fb, Cb - Qb + Pb)), "MAD-FERRAGEM", ' data-barra-l01="1"');
Ja.nivel(Eb + gb.bx * zb / 2 + 3, Hb(Db), q(Db), 1); Ja.nivel(Eb + gb.bx * zb / 2 + 3, Hb(Cb) + 0.01, q(Cb), 1);
var Rb = Eb + gb.bx * zb / 2 + 30, Sb = Na.nota * 0.84;
Ja.chamada(Eb - gb.bx * zb / 2 + Ib / 2, Hb(Db + Fb * 0.75), Rb, Hb(Db + Fb * 0.92), ["peça do pilar " + B(hb)], { h: Sb });
if (Jb) Ja.chamada(Eb + 1.5, Hb(Db + 0.12), Rb, Hb(Db + Fb * 0.55), ["bloqueador de base " + (Jb.marca || "")], { h: Sb });
var Tb = k(xb.fixacao), Ub = Tb.indexOf(":") >= 0 ? Tb.slice(Tb.indexOf(":") + 1).trim() : Tb;
if (Ub) Ja.chamada(Eb + gb.bx * zb / 2 + 1.5, Hb((Db + Cb) / 2), Eb + 0.2 * zb + 6, Hb(Cb) + Mb * zb + 7, [Ub + " (mm)"], { h: Sb, dir: 1 });
if (Pb && Qb) Ja.chamada(Eb, Hb(Cb - 0.05), Rb, Hb(Cb) + 8, ["barra M16 - " + o(Qb) + " cm no pilarete"], { h: Sb });
var Vb = [wb ? { t: "L01: " + wb.descricao + ".", attr: ' data-lig-l01="1"' } : { t: "L01 não informada no resultado [PENDENTE].", cor: D }];
if (wb && wb.eta != null) Vb.push("Verificada: eta = " + n(wb.eta, 3) + " (" + wb.governante + ").");
Ja.textos(vb, Hb(Cb) + Mb * zb + 22, Vb, Sb, { wmax: Ab - 2 });
return { escala: "INDICADA" };
}
function xa(Ia, Ja) {
function Ka(ab, bb) { var cb = Ja.secaoDe(ab, bb); return cb ? [cb[0] / 100, cb[1] / 100] : null; }
var La = Ka("PILAR_PECA") || [0.07, 0.07], Ma = Ka("COB_INF_VIGA") || [0.07, 0.2], Na = Ka("PISO_VIGA") || [0.12, 0.3], Oa = Ka("PISO_BARROTE") || [0.12, 0.16];
var Pa = Ka("PISO_TESTEIRA") || [0.05, 0.16], Qa = Ka("PISO_BLOQ") || [0.1, 0.16], Ra = Ka("WF_GUIA_INF") || [0.05, 0.1], Sa = Ka("PISO_DORMENTE") || [0.1, 0.08], Ta = Ka("WF_MONTANTE") || [0.05, 0.1];
var Ua = [], Va = [], Wa = "corte";
function Xa(ab, bb, cb, db, eb, fb) { Ua.push({ x: ab, y: bb, w: cb, h: db, tipo: eb, rot: fb || "" }); }
function Ya(ab, bb, cb, db) { Va.push({ x1: ab, y1: bb, x2: cb, y2: db }); }
var Za = La[0];
switch (Ia) {
case "L01": Xa(-0.2, -0.25, 0.4, 0.25, "concreto", "pilarete"); Xa(-0.12, 0, 0.24, 0.03, "vista", "graute"); Xa(-0.12, 0.03, 0.24, 0.0064, "chapa", "sela inox"); Xa(-1.5 * Za, 0.04, Za, 0.4, "fibra", "peça do pilar"); Xa(0.5 * Za, 0.04, Za, 0.4, "fibra", "peça do pilar"); Xa(-0.5 * Za, 0.04, Za, 0.25, "vista", "bloqueador de base"); Ya(0, -0.2, 0, 0.29); Wa = "elevação"; break;
case "L02": Xa(-1.5 * Za, -1.5 * Za, Za, Za, "corte"); Xa(0.5 * Za, -1.5 * Za, Za, Za, "corte"); Xa(-1.5 * Za, 0.5 * Za, Za, Za, "corte"); Xa(0.5 * Za, 0.5 * Za, Za, Za, "corte"); Xa(-0.5 * Za, -1.5 * Za, Za, 3 * Za, "vista", "bloqueador"); Xa(-1.5 * Za, -0.5 * Za, 3 * Za, Za, "vista"); Ya(-1.5 * Za - 0.02, -0.25 * Za, 1.5 * Za + 0.02, -0.25 * Za); Ya(-1.5 * Za - 0.02, 0.25 * Za, 1.5 * Za + 0.02, 0.25 * Za); Ya(-0.25 * Za, -1.5 * Za - 0.02, -0.25 * Za, 1.5 * Za + 0.02); Ya(0.25 * Za, -1.5 * Za - 0.02, 0.25 * Za, 1.5 * Za + 0.02); Wa = "planta"; break;
case "L03": Xa(-1.5 * Za, -0.3, Za, 0.6, "fibra", "peça do pilar"); Xa(0.5 * Za, -0.3, Za, 0.6, "fibra", "peça do pilar"); Xa(-Ma[0] / 2, -Ma[1] / 2, Ma[0], Ma[1], "corte", "viga"); Ya(-1.5 * Za - 0.02, Ma[1] * 0.25, 1.5 * Za + 0.02, Ma[1] * 0.25); Ya(-1.5 * Za - 0.02, -Ma[1] * 0.25, 1.5 * Za + 0.02, -Ma[1] * 0.25); Wa = "elevação"; break;
case "L04": Xa(-0.45, -Ma[0] / 2, 0.9, Ma[0], "fibra", "viga"); Xa(-Ma[0] / 2, Ma[0] / 2, Ma[0], 0.35, "fibra", "peça de topo"); Ya(-0.02, -Ma[0] / 2 - 0.02, -0.02, Ma[0] / 2 + 0.08); Ya(0.02, -Ma[0] / 2 - 0.02, 0.02, Ma[0] / 2 + 0.08); Wa = "planta"; break;
case "L05": Xa(-0.15, -0.16, 0.6, 0.16, "fibra", "barrote"); Xa(-Ta[1] / 2, 0, Ta[1], 0.55, "fibra", "montante"); Xa(Ta[1] / 2, 0.02, 0.006, 0.4, "chapa", "chapa do hold-down"); Ya(Ta[1] / 2 + 0.06, -0.2, Ta[1] / 2 + 0.06, 0.05); Ya(-Ta[1] / 2 - 0.02, 0.12, Ta[1] / 2 + 0.03, 0.12); Ya(-Ta[1] / 2 - 0.02, 0.24, Ta[1] / 2 + 0.03, 0.24); Wa = "elevação"; break;
case "L06": Xa(-0.3, -Oa[1] - 0.04, 0.6, Oa[1], "fibra", "barrote / bloqueio"); Xa(-0.3, -0.04, 0.6, 0.04, "chapa", "Painel Wall"); Xa(-Sa[0] / 2, 0, Sa[0], Sa[1], "corte", "dormente"); Xa(-Ra[1] / 2, Sa[1], Ra[1], Ra[0], "corte", "guia inferior"); Ya(0, -Oa[1] - 0.06, 0, Sa[1] + Ra[0] + 0.02); Wa = "corte"; break;
case "L07": Xa(-0.6, 0, 1.2, 0.012, "chapa", "chapa"); [-0.6, 0, 0.6].forEach(function (ab) { Xa(ab - Ta[0] / 2, -Ta[1], Ta[0], Ta[1], "corte"); }); Wa = "corte"; break;
case "L08": Xa(-0.45, -Ma[1] / 2, 0.9, Ma[1], "fibra", "viga"); Xa(-Ma[0] / 2, Ma[1] / 2 + 0.005, Ma[0], 0.03, "vista"); Xa(-0.08, -Ma[1] / 2, 0.006, 0.12, "chapa", "cantoneira"); Xa(0.074, -Ma[1] / 2, 0.006, 0.12, "chapa"); Ya(-0.1, -0.05, -0.04, -0.05); Ya(0.06, -0.05, 0.12, -0.05); Wa = "elevação"; break;
case "L09": Xa(-0.2, -0.3, 0.4, 0.3, "concreto", "pilarete"); Xa(-0.45, 0.04, 0.9, Na[1], "fibra", "viga principal (VP)"); Ya(-0.06, -0.3, -0.06, Na[1] + 0.06); Ya(0.06, -0.3, 0.06, Na[1] + 0.06); Wa = "elevação"; break;
case "L10": Xa(-Na[0] / 2, -Na[1], Na[0], Na[1], "corte", "viga principal (VP)"); Xa(-0.4, 0, 0.8, Oa[1], "fibra", "barrote"); Ya(-0.07, Oa[1] * 0.8, 0.03, -0.12); Wa = "elevação"; break;
case "L11": Xa(-0.4, -Oa[1], 0.8, Oa[1], "fibra", "barrote"); Xa(-0.4, 0, 0.8, 0.04, "chapa", "Painel Wall 40 mm"); Ya(-0.1, 0.04, -0.1, -0.045); Ya(0.1, 0.04, 0.1, -0.045); Wa = "corte"; break;
case "L12": Xa(-0.35, -Pa[0], 0.7, Pa[0], "fibra", "testeira"); Xa(-0.25, 0, Oa[0], 0.4, "fibra", "barrote"); Xa(0.13, 0, Oa[0], 0.4, "fibra", "barrote"); Ya(-0.19 - 0.02, -Pa[0] - 0.01, -0.19 - 0.02, 0.1); Ya(-0.19 + 0.02, -Pa[0] - 0.01, -0.19 + 0.02, 0.1); Ya(0.19 - 0.02, -Pa[0] - 0.01, 0.19 - 0.02, 0.1); Ya(0.19 + 0.02, -Pa[0] - 0.01, 0.19 + 0.02, 0.1); Wa = "planta"; break;
case "L13": Xa(-0.4, -0.25, Oa[0], 0.5, "fibra", "barrote"); Xa(0.28, -0.25, Oa[0], 0.5, "fibra", "barrote"); Xa(-0.28, -Qa[0] / 2, 0.56, Qa[0], "fibra", "bloqueio"); Ya(-0.33, 0.06, -0.22, -0.02); Ya(0.33, 0.06, 0.22, -0.02); Ya(-0.33, -0.06, -0.22, 0.02); Ya(0.33, -0.06, 0.22, 0.02); Wa = "planta"; break;
case "L14": Xa(-0.45, -Na[0] / 2, 0.9, Na[0], "fibra", "VP"); Xa(-Na[0] / 2, Na[0] / 2, Na[0], 0.4, "fibra", "viga de borda"); Xa(-Na[0] / 2 - 0.006, Na[0] / 2, 0.006, 0.076, "chapa", "cantoneira"); Xa(Na[0] / 2, Na[0] / 2, 0.006, 0.076, "chapa"); Ya(-Na[0] / 2 - 0.03, Na[0] / 2 + 0.04, -Na[0] / 2 + 0.04, Na[0] / 2 + 0.04); Ya(Na[0] / 2 + 0.03, Na[0] / 2 + 0.04, Na[0] / 2 - 0.04, Na[0] / 2 + 0.04); Wa = "planta"; break;
case "L15": Xa(-1.5 * Za, -1.5 * Za, 3 * Za, 3 * Za, "vista", "pilar composto"); Xa(-Oa[0] / 2, 1.5 * Za, Oa[0], 0.4, "fibra", "barrote da fila"); Xa(-Oa[0] / 2 - 0.006, 1.5 * Za, 0.006, 0.076, "chapa", "cantoneira"); Xa(Oa[0] / 2, 1.5 * Za, 0.006, 0.076, "chapa"); Ya(-Oa[0] / 2 - 0.03, 1.5 * Za + 0.04, -Oa[0] / 2 + 0.04, 1.5 * Za + 0.04); Ya(Oa[0] / 2 + 0.03, 1.5 * Za + 0.04, Oa[0] / 2 - 0.04, 1.5 * Za + 0.04); Wa = "planta"; break;
default: return null;
}
var _a = [], $a = []; Ua.forEach(function (ab) { _a.push(ab.x, ab.x + ab.w); $a.push(ab.y, ab.y + ab.h); }); Va.forEach(function (ab) { _a.push(ab.x1, ab.x2); $a.push(ab.y1, ab.y2); });
return { R: Ua, F: Va, vista: Wa, cx: [Math.min.apply(null, _a), Math.max.apply(null, _a), Math.min.apply(null, $a), Math.max.apply(null, $a)] };
}
function ya(Ia) {
var Ja = Ia.D, Ka = Ia.d, La = Ia.r, Ma = Ia.geo.area, Na = Ja.E.T;
var Oa = Object.keys(Ka.lig).sort(t);
if (!Oa.length) { Ja.texto(Ma.x + 10, Ma.y + 20, "O resultado não traz ligações: sem detalhes [PENDENTE].", Na.titulo, { cor: D }); return { escala: "INDICADA" }; }
var Pa = 4, Qa = Math.ceil(Oa.length / Pa), Ra = 6, Sa = (Ma.w - 4 - (Pa - 1) * Ra) / Pa, Ta = (Ma.h - 4 - (Qa - 1) * Ra) / Qa;
Oa.forEach(function (cb, db) {
var eb = Ma.x + 2 + (db % Pa) * (Sa + Ra), fb = Ma.y + 2 + Math.floor(db / Pa) * (Ta + Ra), gb = Ka.lig[cb], hb = gb[0];
var ib = xa(cb, Ka);
var jb = cb + " - " + k(hb.tipo).split(" — ")[0].toUpperCase(), kb = false;
while (L(N(jb), Na.titulo) > Sa - 6 && jb.indexOf(" ") > 0) { jb = jb.slice(0, jb.lastIndexOf(" ")); kb = true; }
var lb = Y(Ja, eb + 1, fb + 1, jb + (kb ? " ..." : ""), ib ? "ESQUEMA - " + ib.vista.toUpperCase() : null);
var mb = Na.minimo, nb = kb ? [cb + " - " + k(hb.tipo) + "."] : [];
gb.forEach(function (Db) {
nb.push((Db.sub ? "[" + Db.sub + "] " : "") + k(Db.descricao) + (Db.quantidade ? " - " + Db.quantidade + " ocorrência(s)." : "."));
if (Db.eta != null) nb.push({ t: (Db.ok ? "VERIFICADA: eta = " + n(Db.eta, 3) : "NÃO ATENDE: eta = " + n(Db.eta, 3)) + (Db.governante ? " (" + Db.governante + ")" : "") + (Db.substituidaPor ? " - substituída pela " + Db.substituidaPor : "") + ". " + k(Db.norma), cor: Db.ok ? null : D, attr: Db.ok ? ' data-lig-ok="' + cb + '"' : ' data-pend="lig-' + cb + '"' });
else nb.push({ t: "SEM VERIFICAÇÃO DE RESISTÊNCIA NO CÁLCULO" + (Db.status ? " (" + Db.status + ")" : "") + " [PENDENTE].", cor: D, attr: ' data-pend="lig-' + cb + '"' });
if (Db.nota) nb.push(Db.nota);
});
var ob = j(hb.produtos);
if (ob.length) ob.forEach(function (Db) { nb.push("Produto: " + Db.nome + (Db.codigo ? " - cód. " + Db.codigo : "") + (Db.pagina ? " - catálogo p. " + Db.pagina : "") + (Db.link ? " - " + Db.link : "")); });
else nb.push({ t: "Produto de catálogo (fabricante, código, página, link): não vinculado no resultado do cálculo - ferragem normalizada pelo texto acima [PENDENTE].", cor: D, attr: ' data-pend="produto-' + cb + '"' });
var pb = Ja.alturaTextos(nb, mb, Sa - 4);
var qb = Ta - lb - pb - 8;
if (ib && qb > 18) {
var rb = ib.cx[1] - ib.cx[0], sb = ib.cx[3] - ib.cx[2];
var tb = u([2, 5, 10, 20, 25], function (Db) { return rb * 1000 / Db + 16 <= Sa - 30 && sb * 1000 / Db <= qb - 4; }), ub = 1000 / tb;
var vb = eb + (Sa - rb * ub) / 2 - ib.cx[0] * ub - 8, wb = fb + lb + 3 + (qb - sb * ub) / 2 + ib.cx[3] * ub;
function P(Db, Eb) { return [vb + Db * ub, wb - Eb * ub]; }
var xb = [];
ib.R.forEach(function (Db) {
var Eb = P(Db.x, Db.y + Db.h), Fb = Db.w * ub, Gb = Db.h * ub;
if (Db.tipo === "corte") Ja.secaoMadeira(Eb[0], Eb[1], Fb, Gb);
else if (Db.tipo === "fibra") Ja.fibraMadeira(Eb[0], Eb[1], Fb, Gb);
else if (Db.tipo === "concreto") { Ja.ret(Eb[0], Eb[1], Fb, Gb, "MAD-CONTEXTO"); Ja.hachura(Eb[0], Eb[1], Fb, Gb, 2.2, "MAD-CONTEXTO"); }
else if (Db.tipo === "chapa") { if (Math.min(Fb, Gb) < 0.9) Ja.cheio([[Eb[0], Eb[1]], [Eb[0] + Math.max(Fb, 0.5), Eb[1]], [Eb[0] + Math.max(Fb, 0.5), Eb[1] + Math.max(Gb, 0.5)], [Eb[0], Eb[1] + Math.max(Gb, 0.5)]], C); else Ja.ret(Eb[0], Eb[1], Fb, Gb, "MAD-FERRAGEM"); }
else Ja.ret(Eb[0], Eb[1], Fb, Gb, "MAD-PECA");
if (Db.rot) xb.push({ q: Db, A: Eb, w: Fb, h: Gb });
});
ib.F.forEach(function (Db) { var Eb = P(Db.x1, Db.y1), Fb = P(Db.x2, Db.y2); Ja.linha(Eb[0], Eb[1], Fb[0], Fb[1], "MAD-FERRAGEM", ' data-fixador="' + cb + '"'); });
var yb = eb + Sa - 2, zb = fb + lb + 4, Ab = 0, Bb = Na.minimo;
var Cb = {};
xb.forEach(function (Db, Eb) {
if (Cb[Db.q.rot]) return; Cb[Db.q.rot] = 1;
var Fb = Db.A[0] + Db.w * 0.75, Gb = Db.A[1] + Db.h * 0.5, Hb = L(N(Db.q.rot), Bb) + 2, Ib = Fb > eb + Sa / 2 ? 1 : 1;
var Jb = Ja.procura([Db.A[0] + Db.w + 6 + Hb / 2, Gb - 3], Hb, Bb * 1.1, [eb + 2, fb + lb + 2, yb, fb + lb + qb], { folga: 0.4 }); void Ib;
if (!Jb) return;
var Kb = Jb[0] > Fb ? 1 : -1, Lb = Jb[0] - Kb * Hb / 2, Mb = Jb[1] + Bb * 0.62;
if (Ja.cortaTexto(Fb, Gb, Lb, Mb)) return;
Ja.texto(Jb[0], Jb[1], Db.q.rot, Bb, { al: "C", meio: true });
Ja.linha(Fb, Gb, Lb, Mb, "MAD-FINA"); Ja.ponto(Fb, Gb, 0.3);
Ab++; void Eb;
});
Ja.texto(eb + Sa - 2, fb + lb + qb, "ESC 1:" + tb, Na.cota * 0.84, { al: "D" });
} else if (!ib) Ja.texto(eb + 2, fb + lb + 8, "Sem esquema para " + cb + ".", mb, { cor: D });
Ja.textos(eb + 2, fb + Ta - pb - 2, nb, mb, { wmax: Sa - 4 });
});
if (Oa.length < Pa * Qa) {
var Ua = Oa.length, Va = Ma.x + 2 + (Ua % Pa) * (Sa + Ra), Wa = Ma.y + 2 + Math.floor(Ua / Pa) * (Ta + Ra);
var Xa = Wa + 1 + Y(Ja, Va + 1, Wa + 1, "CONVENÇÕES DO DESENHO", "Padrão RA de detalhamento - estrutura de madeira") + 3, Ya = Na.nota * 0.84;
var Za = [["corte", "seção cortada (anéis de crescimento)"], ["fibra", "corte ao longo da fibra"], ["vista", "peça em vista"], ["concreto", "concreto (fundação)"], ["chapa", "chapa metálica / ferragem"], ["fix", "parafuso, barra, tirefond, prego"], ["pend", "pendência ou reprovação (vermelho)"]];
Za.forEach(function (cb, db) {
var eb = Xa + db * 11, fb = Va + 6;
if (cb[0] === "corte") Ja.secaoMadeira(fb, eb, 14, 8); else if (cb[0] === "fibra") Ja.fibraMadeira(fb, eb, 14, 8);
else if (cb[0] === "vista") Ja.ret(fb, eb, 14, 8, "MAD-PECA"); else if (cb[0] === "concreto") { Ja.ret(fb, eb, 14, 8, "MAD-CONTEXTO"); Ja.hachura(fb, eb, 14, 8, 2.2, "MAD-CONTEXTO"); }
else if (cb[0] === "chapa") Ja.cheio([[fb, eb + 3], [fb + 14, eb + 3], [fb + 14, eb + 4.2], [fb, eb + 4.2]], C); else if (cb[0] === "fix") Ja.linha(fb, eb + 4, fb + 14, eb + 4, "MAD-FERRAGEM");
else Ja.ret(fb, eb, 14, 8, "MAD-PEND");
Ja.texto(fb + 20, eb + 4, cb[1], Ya, { meio: true, cor: cb[0] === "pend" ? D : null });
});
Ja.textos(Va + 4, Xa + Za.length * 11 + 4, ["Esquemas desenhados com as seções reais das peças da fonte; a especificação vale pelo texto de cada ligação.", "Cotas em cm; ferragens em mm (designação do fabricante ou da norma)."], Ya, { wmax: Sa - 8 });
}
for (var _a = 1; _a < Pa; _a++) { var $a = Ma.x + 2 + _a * (Sa + Ra) - Ra / 2; Ja.linha($a, Ma.y + 2, $a, Ma.y + Ma.h - 2, "MAD-COTA"); }
for (var ab = 1; ab < Qa; ab++) { var bb = Ma.y + 2 + ab * (Ta + Ra) - Ra / 2; Ja.linha(Ma.x + 2, bb, Ma.x + Ma.w - 2, bb, "MAD-COTA"); }
return { escala: "INDICADA" };
}
function za(Ia, Ja) { return Math.PI * Ia * Ia / 4 * Ja * 7.85e-6; }
function Aa(Ia, Ja) {
var Ka = {}, La = [];
function Ma(Oa, Pa, Qa, Ra, Sa, Ta) { if (!Ka[Oa]) { Ka[Oa] = { desc: Pa, un: 0, kg: 0, est: false, fonte: Ta }; La.push(Oa); } Ka[Oa].un += Qa; Ka[Oa].kg += Ra; if (Sa) Ka[Oa].est = true; }
Ia.pecas.filter(function (Oa) { return Oa.grupo === "FERRAGEM"; }).forEach(function (Oa) {
var Pa = Oa.nome.replace(/\s+do hold-down.*$/i, "").replace(/\s*[—-]\s*painel.*$/i, "").replace(/\s*\(\d+\/\d+\)\s*$/, "");
Ma("F|" + Pa, Pa + " (hold-downs)", 1, Oa.massa, false, "fonte (FERRAGEM)");
});
var Na = Ja.ligacoesFonte;
j(Na && Na.ferragens).forEach(function (Oa) {
var Pa = k(Oa.familia).replace(/^RA FER - /, ""), Qa = "L|" + Pa + "|" + Oa.tipo, Ra = i(Oa.L_mm, 0), Sa = i(Oa.d, 0), Ta = Sa && Ra ? za(Sa, Ra) : 0;
Ma(Qa, Pa + " " + Oa.tipo, 1, Ta, !!Ta, "ligacoes_quiosque.json");
});
return La.map(function (Oa) { return Ka[Oa]; });
}
function Ba(Ia) {
var Ja = Ia.D, Ka = Ia.d, La = Ia.r, Ma = Ia.geo.area, Na = Ja.E.T, Oa = Ma.x + 4, Pa = Ma.y + 2;
var Qa = La.compra;
Pa += Y(Ja, Oa, Pa, "LISTA DE MATERIAIS - MADEIRA POR ESPÉCIE E SEÇÃO", "comprimento útil pela fonte de peças (sem perdas); barras de compra pelo plano de corte do catálogo") + 1;
var Ra = [{ t: "ESPÉCIE" }, { t: ["SEÇÃO", "(cm)"] }, { t: "PEÇAS" }, { t: ["COMPR. ÚTIL", "(m)"] }, { t: ["VOLUME", "(m3)"] }, { t: "BARRAS DE COMPRA", al: "E" }, { t: "FORNECEDOR / CATÁLOGO", al: "E" }];
var Sa = [], Ta = {}, Ua = [];
j(Qa && Qa.grupos).forEach(function (Kb) { if (!Ta[Kb.especie]) { Ta[Kb.especie] = []; Ua.push(Kb.especie); } Ta[Kb.especie].push(Kb); });
var Va = 0, Wa = 0;
Ua.forEach(function (Kb) {
var Lb = Ta[Kb].slice().sort(function (Pb, Qb) { return (Pb.b_mm * Pb.h_mm) - (Qb.b_mm * Qb.h_mm); }), Mb = 0, Nb = 0, Ob = 0;
Sa.push({ titulo: Z(Kb).toUpperCase(), attr: ' data-especie="' + m(Kb) + '"' });
Lb.forEach(function (Pb) {
var Qb = "-", Rb = "-", Sb = Pb.sobMedida, Tb = !Sb && (!Pb.catalogo || !Pb.plano);
if (Pb.plano && Pb.plano.barras) { var Ub = {}; Pb.plano.barras.forEach(function (Vb) { Ub[Vb.L_m] = (Ub[Vb.L_m] || 0) + 1; }); Qb = Object.keys(Ub).sort(function (Vb, Wb) { return Wb - Vb; }).map(function (Vb) { return Ub[Vb] + " x " + n(+Vb, 2) + " m"; }).join(" + "); }
if (Pb.catalogo) Rb = Pb.catalogo.fornecedor + " p. " + Pb.catalogo.pagina + (Pb.origem ? " - " + Pb.origem.texto.replace(/\s*\([^)]*\)$/, "") : "");
if (Sb) { Qb = "sob medida (maior peça " + n(Sb.maiorPeca_m, 2) + " m)"; Rb = Sb.fornecedor + " - cotação por m3"; }
Sa.push([$(Kb), o(Pb.b_mm / 1000) + "x" + o(Pb.h_mm / 1000), String(Pb.n), n(Pb.util_m, 2), { t: n(Pb.volume_m3, 3), attr: ' data-vol="' + (Math.round(Pb.volume_m3 * 1e6) / 1e6) + '" data-esp="' + m(Kb) + '"' },
Tb ? { t: "sem fornecedor no catálogo [PENDENTE]", cor: D, attr: ' data-pend="compra"' } : Qb, Tb ? { t: "cadastrar ou trocar a seção (RT)", cor: D } : Rb]);
Mb += Pb.volume_m3; Nb += Pb.util_m; Ob += Pb.n;
});
Sa.push({ total: [{ t: "Subtotal" }, "", String(Ob), n(Nb, 2), { t: n(Mb, 3), attr: ' data-subtotal-vol="' + m(Kb) + '|' + (Math.round(Mb * 1e6) / 1e6) + '"' }, "", ""] });
Va += Mb; Wa += Nb;
});
Sa.push({ total: [{ t: "TOTAL" }, "", "", n(Wa, 2), { t: n(Va, 3), attr: ' data-total-vol="' + (Math.round(Va * 1e6) / 1e6) + '"' }, "", ""] });
var Xa = 4.6, Ya = Na.tabela;
var Za = Ja.tabela(Oa, Pa, Ra, Sa, { fs: Ya, hl: Xa });
var _a = (La.especies && La.especies.porEspecie) || {}, $a = [];
Ua.forEach(function (Kb) { var Lb = Ta[Kb].reduce(function (Nb, Ob) { return Nb + Ob.volume_m3; }, 0), Mb = _a[Kb] ? _a[Kb].volume_m3 : null; if (Mb != null) $a.push({ t: Z(Kb) + ": lista " + n(Lb, 3) + " m3 x espécies do cálculo " + n(Mb, 3) + " m3" + (Math.abs(Lb - Mb) > 0.001 ? " - DIFERENÇA [CONFERIR]" : " - confere"), cor: Math.abs(Lb - Mb) > 0.001 ? D : null, attr: ' data-conf-esp="' + m(Kb) + '"' }); });
var ab = Pa + Za.h + 4;
ab += Ja.textos(Oa, ab, $a, Na.nota * 0.86, { wmax: Za.w });
var bb = Object.keys(_a);
if (bb.length) {
ab += 6;
ab += Y(Ja, Oa, ab, "RESUMO POR ESPÉCIE", "todas as peças de madeira da fonte, por espécie de cálculo") + 1;
var cb = 0, db = 0, eb = 0;
var fb = bb.map(function (Kb) { var Lb = _a[Kb]; cb += i(Lb.n, 0); db += i(Lb.m, 0); eb += i(Lb.volume_m3, 0); return [Z(Kb), k((La.classes || {})[Kb]).replace(/^nativa:|^peca:/, "") || "-", String(Lb.n), n(Lb.m, 2), { t: n(Lb.volume_m3, 3), attr: ' data-resumo-esp="' + m(Kb) + '|' + (Math.round(Lb.volume_m3 * 1e6) / 1e6) + '"' }]; });
fb.push({ total: [{ t: "TOTAL" }, "", String(cb), n(db, 2), n(eb, 3)] });
var gb = Ja.tabela(Oa, ab, [{ t: "ESPÉCIE", al: "E" }, { t: "CLASSE" }, { t: "PEÇAS" }, { t: ["COMPR.", "(m)"] }, { t: ["VOLUME", "(m3)"] }], fb, {});
ab += gb.h + 2;
}
var hb = Oa + Za.w + 12, ib = Ma.x + Ma.w - hb - 2, jb = Ma.y + 2;
jb += Y(Ja, hb, jb, "FERRAGENS", "un e kg; kg estimado = Ø nominal x comprimento x 7.850 kg/m3 onde marcado (*)") + 1;
var kb = Aa(Ka, Ia.op), lb = 0, mb = 0;
var nb = kb.map(function (Kb) { lb += Kb.kg; mb += Kb.un; return [{ t: Kb.desc, al: "E" }, String(Kb.un), Kb.kg > 0 ? n(Kb.kg, 2) + (Kb.est ? " *" : "") : "-"]; });
nb.push({ total: [{ t: "TOTAL" }, { t: String(mb), attr: ' data-ferr-un="' + mb + '"' }, { t: n(lb, 1), attr: ' data-ferr-kg="' + (Math.round(lb * 10) / 10) + '"' }] });
var ob = [{ t: "FERRAGEM", al: "E" }, { t: "UN" }, { t: "kg" }];
var pb = Ma.y + Ma.h - jb - 70, qb = Math.max(8, Math.floor((pb - 10) / 4.2));
if (!kb.length) { Ja.texto(hb, jb + 6, "Sem ferragens na fonte nem nas ligações [PENDENTE].", Na.nota, { cor: D }); jb += 10; }
else {
var rb = hb, sb = 0;
for (var tb = 0; tb < nb.length; tb += qb) { var ub = Ja.tabela(rb, jb, ob, nb.slice(tb, tb + qb), { fs: Na.tabela * 0.84, hl: 4.0 }); rb += ub.w + 6; sb = Math.max(sb, ub.h); if (rb > Ma.x + Ma.w - 40 && tb + qb < nb.length) { Ia.avisos.push("Folha 08: ferragens não couberam inteiras na largura."); break; } }
jb += sb + 4;
if (!Ia.op.ligacoesFonte) { Ja.texto(hb, jb + Na.nota * 0.76, "Ferragens das ligações (ligacoes_quiosque.json) não informadas: lista só com os hold-downs da fonte [PENDENTE].", Na.nota * 0.84, { cor: D }); jb += 6; }
}
jb += 6;
jb += Y(Ja, hb, jb, "PAINÉIS E CHAPAS", null) + 1;
var vb = [], wb = Ia.painelCat;
var xb = Ka.paineisPW.reduce(function (Kb, Lb) { return Kb + i(Lb.area_m2, 0); }, 0);
if (Ka.paineisPW.length) vb.push(["Painel Wall 40 mm (piso)", Ka.paineisPW.length + " contornos", n(xb, 2) + " m2", (La.painelWall && La.painelWall.impedeUso) ? { t: La.painelWall.criterio === "desempenho" ? "aproximar barrotes [PENDENTE]" : "acima da ficha [PENDENTE]", cor: D } : "chapa " + n(wb.L, 2) + " x " + n(wb.b, 2) + " m"]);
var yb = La.paredesPremissas && La.paredesPremissas.catalogo;
var zb = Ka.pecas.filter(function (Kb) { return Kb.grupo === "WF_CHAPA"; }), Ab = zb.reduce(function (Kb, Lb) { return Kb + i(Lb.ext[0], 0) * i(Lb.ext[1], 0); }, 0);
if (zb.length) { var Bb = yb ? i(yb.largura_m, 1.2) * i(yb.altura_m, 2.4) : 2.88; vb.push([(yb ? yb.produto : "Chapa do fechamento") + " (paredes)", zb.length + " faces", n(Ab, 2) + " m2", { t: Math.ceil(Ab / Bb) + " chapas " + (yb ? n(yb.largura_m, 2) + " x " + n(yb.altura_m, 2) : "1,20 x 2,40") + " (sem perdas) [CONFIRMAR]", cor: D }]); }
if (vb.length) { var Cb = Ja.tabela(hb, jb, [{ t: "PRODUTO", al: "E" }, { t: "QUANT." }, { t: "ÁREA" }, { t: "OBS.", al: "E" }], vb, { fs: Na.tabela * 0.84, hl: 4.2 }); jb += Cb.h + 6; }
jb += Y(Ja, hb, jb, "MEMBRANAS E CAMADAS DO PISO", "área por zona (camadas_piso)") + 1;
var Db = Ka.camadas, Eb = [], Fb = {};
j(Db && Db.camadas).forEach(function (Kb) { if (!/manta|imperm/i.test(Kb.camada + " " + Kb.descricao)) return; var Lb = Kb.descricao.split(" (")[0].split(",")[0]; Fb[Lb] = (Fb[Lb] || 0) + i(Kb.area_m2, 0); });
Object.keys(Fb).forEach(function (Kb) { Eb.push([{ t: Kb, al: "E" }, n(Fb[Kb], 2)]); });
if (Eb.length) { Ja.tabela(hb, jb, [{ t: "MEMBRANA", al: "E" }, { t: ["ÁREA", "(m2)"] }], Eb, { fs: Na.tabela * 0.84, hl: 4.2 }); }
else Ja.texto(hb, jb + 6, "Camadas do piso sem área por zona [PENDENTE].", Na.nota, { cor: D });
var Gb = ab + 6;
var Hb = j(Qa && Qa.pendencias), Ib = j(La.pendencias).filter(function (Kb) { return /γ|gama|pinus|placa ciment|lã de rocha/i.test(Kb) && !/^Compra:/.test(Kb); });
var Jb = [];
if (Hb.length) Jb.push({ t: "Compra: " + Hb.length + " seção(ões) sem fornecedor no catálogo (em vermelho na tabela) - cadastrar serraria/fornecedor ou trocar a seção (decisão do RT) [PENDENTE].", cor: D });
Ib.forEach(function (Kb) { Jb.push({ t: Kb, cor: D }); });
Jb.push("Sem acréscimo de perdas: a perda é do orçamento, não do desenho (mesma regra do resumo do aço).");
if (Gb < Ma.y + Ma.h - 20) Ja.textos(Oa, Gb, Jb, Na.nota * 0.86, { wmax: Za.w });
return { escala: "SEM ESCALA" };
}
function Ca(Ia) {
var Ja = Ia.D, Ka = Ia.d, La = Ia.geo.area, Ma = Ja.E.T;
var Na = {}, Oa = [];
Ka.pecas.forEach(function (fb) { if (!fb.marca || !fb.secao || /^(FERRAGEM|WF_CHAPA)$/.test(fb.grupo)) return; if (!Na[fb.marca]) { Na[fb.marca] = { marca: fb.marca, esp: fb.especie, sec: B(fb.secao), L: fb.comp, n: 0, v: 0, difere: false }; Oa.push(fb.marca); } var gb = Na[fb.marca]; gb.n++; gb.v += fb.vol; if (Math.abs(fb.comp - gb.L) > 0.01 || B(fb.secao) !== gb.sec) gb.difere = true; });
Oa.sort(t);
var Pa = Y(Ja, La.x + 4, La.y + 2, "ROMANEIO DE CORTE - PEÇAS DE MADEIRA POR MARCA", "comprimento de corte da fonte de peças (cm); volume = soma das peças da marca (m3); sem perdas") + 2;
var Qa = [{ t: "MARCA" }, { t: "ESPÉCIE" }, { t: ["SEÇÃO", "(cm)"] }, { t: ["CORTE", "(cm)"] }, { t: "QTD" }, { t: "m3" }];
var Ra = Oa.map(function (fb) { var gb = Na[fb], hb = gb.difere ? D : null; return [{ t: fb, attr: ' data-romaneio="' + m(fb) + '"', cor: hb }, { t: gb.esp ? $(gb.esp) : "-", cor: hb }, { t: gb.sec, cor: hb }, { t: o(gb.L), cor: hb }, String(gb.n), n(gb.v, 3)]; });
var Sa = Ja.larguras(Qa, Ra, {}), Ta = Sa.reduce(function (fb, gb) { return fb + gb; }, 0), Ua = 7;
var Va = Math.max(1, Math.floor((La.w - 8 + Ua) / (Ta + Ua))), Wa = Math.ceil(Ra.length / Va), Xa = La.y + La.h - 4 - (La.y + 2 + Pa) - 14;
var Ya = Math.max(4.2, Math.min(5.6, Xa / (Wa + 1.6)));
if (Wa * Ya > Xa) { Wa = Math.floor(Xa / Ya) - 1; Va = Math.ceil(Ra.length / Wa); }
var Za = La.x + 4, _a = La.y + 2 + Pa, $a = 0, ab = 0, bb = 0;
Oa.forEach(function (fb) { $a += Na[fb].v; ab += Na[fb].n; });
for (var cb = 0; cb < Ra.length; cb += Wa) {
var db = Ra.slice(cb, cb + Wa);
if (cb + Wa >= Ra.length) db.push({ total: [{ t: "TOTAL" }, "", "", "", { t: String(ab) }, { t: n($a, 3), attr: ' data-romaneio-vol="' + (Math.round($a * 1e6) / 1e6) + '"' }] });
var eb = Ja.tabela(Za, _a, Qa.map(function (fb, gb) { return { t: fb.t, w: Sa[gb], al: fb.al }; }), db, { hl: Ya });
bb = Math.max(bb, eb.h); Za += Ta + Ua;
if (Za + Ta > La.x + La.w + 1 && cb + Wa < Ra.length) { Ia.avisos.push("Folha 09: o romaneio não coube inteiro na largura."); break; }
}
if (Oa.some(function (fb) { return Na[fb].difere; })) Ja.texto(La.x + 4, _a + bb + 6, "Marca com peças de seção ou comprimento diferentes (em vermelho): conferir a fonte [PENDENTE].", Ma.nota, { cor: D });
return { escala: "SEM ESCALA" };
}
function Da(Ia) {
var Ja = Ia.r, Ka = Ia.d, La = Ia.rev, Ma = Ka.niveis;
var Na = Ja.classes || {}, Oa = [];
Object.keys(Na).forEach(function (Ta) { Oa.push($(Ta) + " " + k(Na[Ta]).replace(/^nativa:|^peca:/, "")); });
var Pa = [
"Cotas em centímetros; níveis em metros (z = 0,00 no piso acabado" + (Ma.nota && /\+\d/.test(Ma.nota) ? ", " + (/(\+\d+[,.]?\d*)/.exec(Ma.nota) || [""])[0] + " da arquitetura" : "") + "). Não medir no desenho.",
"Marca da peça: {marca} - {espécie} {b}x{h} x {comprimento} (cm), igual em todas as folhas e na lista de materiais.",
"Classes de resistência (NBR 7190-1:2022, premissa do RT): " + Oa.join("; ") + ".",
k(Ma.fixacao) ? "Madeira nunca em contato com o concreto: " + Ma.fixacao + "." : "",
"Ligações e ferragens: conforme a folha 07 (texto de cada ligação); ferragem inox A4-70 (AISI 316) onde indicado.",
"Hachura: seção cortada com anéis de crescimento; corte ao longo da fibra com linhas de fibra; peça em vista sem hachura.",
"VERMELHO = pendência ou reprovação: não executar nem comprar o item antes de resolver.",
"Projeto executivo - revisão " + La + "."
].filter(Boolean);
var Qa = ["ABNT NBR 7190-1:2022 - projeto de estruturas de madeira", "ABNT NBR 7190:1997, Anexo A - desenho de estruturas de madeira (referência do desenho)",
"ABNT NBR 16936:2023 - edificações em light wood frame (paredes)", "ABNT NBR 6120:2019 - ações", "ABNT NBR 6123:2023 - vento", "ABNT NBR 8681:2003 - ações e segurança (combinações)",
"EN 1995-1-1:2004+A2:2014 - ligações (Johansen)", "ABNT NBR 7199:2025 - vidros (texto não lido: vidro pendente)",
"ABNT NBR 16861:2020, 17006:2021, 17067:2022, 17068:2022 e 16752:2020 - desenho técnico (linhas, projeções, hachuras, cotagem, folhas)"];
var Ra = j(Ja.impedimentos);
var Sa = [];
if (Ra.length) Sa.push({ titulo: "NÃO EMITIR PARA EXECUÇÃO", cor: D, itens: Ra.map(function (Ta) { return { t: Ta, cor: D, attr: ' data-impedimento="1"' }; }) });
Sa.push({ titulo: "NOTAS GERAIS", numerar: true, itens: Pa });
Sa.push({ titulo: "NORMAS UTILIZADAS", numerar: true, itens: Qa });
return Sa;
}
function Ea() { var Ia = new Date(); return r(Ia.getDate()) + "/" + r(Ia.getMonth() + 1) + "/" + Ia.getFullYear(); }
function Fa(Ia, Ja) {
Ja = Ja || {};
var Ka = [];
if (!Ia || !Ia.pecas || !Ia.modelo) return { ok: false, folhas: [], avisos: [(Ia && Ia.motivo) || "Resultado do cálculo vazio: não há pranchas para gerar."] };
var La = d();
if (!La || !La.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js) não carregado."] };
var Ma = b(Ia, Ja.fonte);
if (!Ma || !j(Ma.pecas).length || !j(Ma.pecas)[0].p0) return { ok: false, folhas: [], avisos: ["O resultado traz as peças sem geometria (resultado.pecas: id, grupo, seção e volume): passe opcoes.fonte (madeira_quiosque.json) para desenhar."] };
var Na = K(Ja.padrao), Oa = ca(Ia, Ja, Ka);
var Pa = H.painelWallReserva, Qa = Ja.catalogo || h();
if (Qa && Qa.produto && Ia.painelWall && Ia.painelWall.produtoId) { try { var Ra = Qa.produto(Ia.painelWall.produtoId), Sa = Ra && j(Ra.variantes)[0]; if (Sa && Sa.L_mm && Sa.largura_mm) Pa = { L: Sa.L_mm / 1000, b: Sa.largura_mm / 1000, fonte: Ra.fabricante + " " + Ra.linha + " p. " + Sa.pagina }; } catch (gb) { } }
var Ta = La.FORMATOS[Ja.formato] ? Ja.formato : "A1", Ua = La.geometria(Ta, "paisagem", "RA");
if (Ta !== "A1" && Ta !== "A0") Ka.push("Formato " + Ta + ": as pranchas da madeira foram conferidas em A1; em folha menor os quadros podem não caber.");
var Va = k(Ja.codigo).trim() || "EST-MAD", Wa = (k(Ja.revisao).trim() || "R00").toUpperCase(), Xa = k(Ja.data).trim() || Ea();
var Ya = [
{ id: "locacao", fn: qa }, { id: "piso", fn: ra },
{ id: "cobertura-inferior", fn: function (gb) { return ta(gb, "inferior"); } }, { id: "cobertura-superior", fn: function (gb) { return ta(gb, "superior"); } },
{ id: "paineis", fn: va }, { id: "pilares", fn: wa }, { id: "ligacoes", fn: ya }, { id: "materiais", fn: Ba }, { id: "romaneio", fn: Ca }
];
Ya.forEach(function (gb, hb) { gb.titulo = H.folhas[hb]; });
var Za = { d: Oa, r: Ia, E: Na, geo: Ua, op: Ja, rev: Wa, avisos: Ka, painelCat: Pa };
var _a = [];
Ya.forEach(function (gb, hb) {
var ib = new Q(Na, Ja.depurar ? [] : null), jb = {}, kb = {};
Object.keys(Za).forEach(function (lb) { jb[lb] = Za[lb]; }); jb.D = ib; jb.n = hb + 1;
try { kb = gb.fn(jb) || {}; } catch (lb) { Ka.push("Folha " + r(hb + 1) + " (" + gb.titulo + "): " + (lb && lb.message ? lb.message : String(lb)) + (lb && lb.stack ? " @ " + String(lb.stack).split("\n")[1] : "")); ib.texto(Ua.area.x + 10, Ua.area.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", Na.T.titulo, { cor: D }); }
_a.push({ def: gb, D: ib, escala: kb.escala || "INDICADA", rotulo: r(hb + 1) });
});
var $a = Ja.empresa, ab = $a && typeof $a === "object" ? $a : null, bb = Wa.replace(/^R/i, "") || "00";
var cb = La.normalizar({ id: "madpranchas", nome: "Estrutura de madeira - projeto executivo", formato: Ta, orientacao: "paisagem", origem: "madeira",
carimbo: { modelo: "RA", empresa: ab ? "" : k($a), responsavel: k(Ja.responsavel), registro: k(Ja.registro), titulo: k(Ja.tituloProfissional),
obra: k(Ja.obra), proprietario: k(Ja.proprietario), contratante: k(Ja.contratante), local: k(Ja.local),
codigo: Va, data: Xa, revisoes: [[bb, k(Ja.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO EXECUTIVO", Xa]] },
folhas: _a.map(function (gb, hb) { return { id: gb.def.id, n: hb + 1, conteudo: gb.def.titulo, escala: gb.escala, numero: Va + " " + Wa }; }) });
var db = Da(Za), eb = Ya.length;
var fb = _a.map(function (gb, hb) {
var ib = gb.D, jb = cb.folhas[hb], kb = Ua.papel.w, lb = Ua.papel.h, mb = Ua.moldura, nb = new Q(Na, null);
nb.ret(mb.x, mb.y, mb.w, mb.h, "MAD-MOLDURA");
if (!la(nb, Ua, db) && hb === 0) Ka.push("As notas não cabem na coluna da direita com a letra mínima do padrão: conferir.");
oa(nb, cb, jb, Ua, ab, Ja.logo || null, gb.rotulo + "/" + r(eb));
var ob = Va + "-" + gb.rotulo;
var pb = '<svg xmlns="http://www.w3.org/2000/svg" width="' + l(kb) + 'mm" height="' + l(lb) + 'mm" viewBox="0 0 ' + l(kb) + " " + l(lb) + '" font-family="' + G + '" data-folha="' + gb.def.id + '" data-numero="' + m(ob) + '">' +
"<title>" + m(ob + " - " + gb.def.titulo + " - " + Wa) + "</title>" +
'<rect x="0" y="0" width="' + l(kb) + '" height="' + l(lb) + '" fill="#fff"/>' + '<g data-corpo="1">' + ib.svg() + "</g>" + nb.svg() + "</svg>";
var qb = { id: gb.def.id, rotulo: gb.rotulo, numero: ob, titulo: gb.def.titulo, formato: Ta, escala: gb.escala, svg: pb };
qb.dxf = { familia: "madeira", pr: cb, folha: cb.folhas[hb], geo: Ua, empresa: ab, rotulo: gb.rotulo + "/" + r(eb), logo: !!Ja.logo, padrao: Ja.padrao || null,
camadas: H.camadas, tituloH: Na.T.titulo, codigo: Va };
if (Ja.depurar) qb.caixasTexto = ib.caixas;
return qb;
});
fb.forEach(function (gb) { if (/NaN|undefined/.test(gb.svg)) Ka.push("Folha " + gb.numero + ": há valor inválido (NaN/undefined) no desenho."); });
return { ok: true, folhas: fb, avisos: Ka };
}
function Ga(Ia, Ja) { var Ka = f(); if (Ka && Ka.sobreposicoes) return Ka.sobreposicoes(Ia, Ja); var La = []; for (var Ma = 0; Ma < Ia.length; Ma++) for (var Na = Ma + 1; Na < Ia.length; Na++) if (W(Ia[Ma].p, Ia[Na].p, -(Ja == null ? 0.15 : Ja))) La.push([Ia[Ma].s, Ia[Na].s]); return La; }
var Ha = { PADRAO_MAD: H, gerar: Fa, largTexto: L, sobreposicoes: Ga, extrair: ca, caixaPeca: aa, esquemaLig: xa,
_i: { Desenho: Q, estilo: K, tituloVista: Y, carimbo: oa, colunaNotas: la, medirTabela: X, rotuloPeca: ea, caixaPeca: aa, casco: ba,
quebrar: M, letraRomanS: N, esc: m, n: l, br: n, cm: o, dois: r, natural: t, escolher: u, hip: s, caixaTexto: T, PRETO: C, VERMELHO: D, CINZA: E, CINZA_CLARO: F, FONTE: G } };
a.MadPranchas = Ha;
if (typeof module !== "undefined" && module.exports) module.exports = Ha;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
