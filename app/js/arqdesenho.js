/*RA:aa3544c7d51b0a87dd2b0ec6aca5319c:a456c8deb231bb1966041a1318cd398f*/
(function (a) {
"use strict";
function b(Ia, Ja) {
if (a[Ia]) return a[Ia];
if (typeof require === "function") { try { return require(Ja); } catch (Ka) { } }
return null;
}
function c() { return b("AcoPranchas", "./acopranchas.js"); }
function d() { return b("ArqGeo", "./arqgeo.js"); }
function e() { return b("ArqEstilo", "./arqestilo.js"); }
function f() { return b("BimPlanta", "./bimplanta.js"); }
function g(Ia) { return Array.isArray(Ia) ? Ia : []; }
function h(Ia) { return Ia == null ? "" : String(Ia); }
function i(Ia, Ja) { var Ka = Number(Ia); return Ia != null && Ia !== "" && isFinite(Ka) ? Ka : Ja; }
function j(Ia) { return (typeof Ia === "number" && isFinite(Ia)) ? String(Math.round(Ia * 1000) / 1000) : "NaN"; }
function k(Ia) { return h(Ia).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function l(Ia, Ja) { return Math.sqrt(Ia * Ia + Ja * Ja); }
var m = e();
if (!m) throw new Error("js/arqestilo.js não carregou (vem antes de js/arqdesenho.js)");
function n() { return m.CONVENCAO; }
var o = m.PENAS, p = m.PENAS_ARQ, q = m.hex;
var r = {
pena: { corte: p.parede_cortada.mm, vista: p.vista.mm, fina: o.marcenaria_em_vista, cota: o.linha_de_cota, hachura: o.hachura, titulo: o.sublinhado_titulo, moldura: o.moldura_da_folha,
movel: o.mobiliario_em_planta, leader: o.leader_de_nota, luminaria: o.simbolo_luminotecnico,
divisa: 0.35, tabela: 0.25, telhado: 0.25, cumeeira: 0.5 },
hLetra: { rotulo: m.TEXTOS.legenda, rotuloMenor: 2.2, vao: m.TEXTOS.legenda, nota: m.TEXTOS.nota_de_material },
passoHachura: 1.6, topoPlanta: 16 , margemCotas: 44 ,
cinzaLouca: m.CORES.preto, cinzaMovel: m.CORES.preto, pocheEscuro: q(p.parede_cortada.poche) , pocheCinza: "#bdbdbd",
tracoEixo: p.chamada.traco, tracoOculta: m.TRACEJADO
};
function s() {
var Ia = r.pena, Ja = !!m.grafico;
Ia.corte = p.parede_cortada.mm; Ia.vista = p.vista.mm; Ia.fina = o.marcenaria_em_vista; Ia.cota = o.linha_de_cota; Ia.hachura = o.hachura; Ia.titulo = o.sublinhado_titulo; Ia.moldura = o.moldura_da_folha;
Ia.movel = o.mobiliario_em_planta; Ia.leader = o.leader_de_nota; Ia.luminaria = o.simbolo_luminotecnico;
r.cinzaLouca = Ja ? "#5f656c" : m.CORES.preto; r.cinzaMovel = Ja ? "#7d838a" : m.CORES.preto; r.pocheEscuro = q(p.parede_cortada.poche); r.tracoEixo = p.chamada.traco;
}
function t(Ia) { var Ja = m.ligarGrafico(Ia); s(); return Ja; }
function u(Ia) {
var Ja = c(), Ka = Ja.estilo(Ia), La = n(), Ma = m.CORES.preto, Na = La.existente.cor, Oa = !!m.grafico;
function Pa(Qa, Ra, Sa, Ta) { Ka.camadas[Qa] = { mm: Ra, dash: Ta || null, cor: Sa || Ma }; }
Pa("ARQ-PAREDE", r.pena.corte, Ma); Pa("ARQ-PAREDE-EXISTENTE", r.pena.corte, Na);
Pa("ARQ-PAREDE-NOVO", r.pena.corte, Ma); Pa("ARQ-PAREDE-DEMOLIDO", r.pena.corte, Ma, La.demolido.tracejado);
Pa("ARQ-BATENTE", o.bancada_e_batente, Ma); Pa("ARQ-BATENTE-EXISTENTE", o.bancada_e_batente, Na); Pa("ARQ-BATENTE-NOVO", o.bancada_e_batente, La.novo.cor); Pa("ARQ-BATENTE-DEMOLIDO", o.bancada_e_batente, Ma, m.TRACEJADO);
Pa("ARQ-VAO", r.pena.vista, Ma); Pa("ARQ-VAO-EXISTENTE", r.pena.vista, Na); Pa("ARQ-VAO-NOVO", r.pena.vista, La.novo.cor); Pa("ARQ-VAO-DEMOLIDO", r.pena.vista, Ma, m.TRACEJADO);
Pa("ARQ-ARCO", r.pena.cota, Ma); Pa("ARQ-ARCO-NOVO", r.pena.cota, La.novo.cor); Pa("ARQ-ARCO-DEMOLIDO", r.pena.cota, Ma, m.TRACEJADO);
Pa("ARQ-MOVEL", r.pena.movel, r.cinzaMovel); Pa("ARQ-LOUCA", r.pena.movel, r.cinzaLouca);
Pa("ARQ-HACHURA", r.pena.hachura, "#9a9a9a"); Pa("ARQ-HACHURA-NOVO", r.pena.hachura, La.novo.cor); Pa("ARQ-HACHURA-EXISTENTE", r.pena.hachura, "#666");
Pa("ARQ-DIVISA", r.pena.divisa, Ma, r.tracoEixo); Pa("ARQ-EIXO", r.pena.cota, Ma, r.tracoEixo); Pa("ARQ-OCULTA", p.vista.mm, Ma, r.tracoOculta);
Pa("ARQ-TELHADO", r.pena.telhado, Ma); Pa("ARQ-CUMEEIRA", r.pena.cumeeira, Ma); Pa("ARQ-ESPIGAO", 0.35, Ma); Pa("ARQ-BEIRAL", p.vista.mm, Ma, r.tracoOculta);
Pa("ARQ-CORTE", p.chamada.mm, q(p.chamada.cor), p.chamada.traco); Pa("ARQ-NIVEL", r.pena.fina, Ma); Pa("ARQ-CONTEXTO", r.pena.cota, "#8a8a8a"); Pa("ARQ-FINA", r.pena.fina, Ma);
Pa("ARQ-PISO", p.revestimento.mm, q(p.revestimento.cor)); Pa("ARQ-PISO-RECORTE", p.revestimento.mm, Oa ? "#3a3f45" : "#c00000"); Pa("ARQ-LIDER", r.pena.leader, Ma); Pa("ARQ-SIMBOLO", r.pena.fina, Ma);
Pa("ARQ-FORRO", p.forro.mm, q(p.forro.cor)); Pa("ARQ-FORRO-HACHURA", r.pena.hachura, q(p.forro.hachura)); Pa("ARQ-HACHURA-PAREDE", r.pena.hachura, q(p.parede_cortada.hachura)); Pa("ARQ-FORRO-DET", r.pena.fina, "#444"); Pa("ARQ-LUMINARIA", r.pena.luminaria, m.CORES.luminotecnico); Pa("ARQ-SANCA", r.pena.cota, Ma, r.tracoOculta);
Pa("ARQ-HACHURA-PERM", r.pena.hachura, "#3c7a2a"); Pa("ARQ-TERRENO", 0.35, "#5a4a3a"); Pa("ARQ-MURO", 0.35, Ma); Pa("ARQ-PERMEAVEL", r.pena.fina, "#3c7a2a");
Pa("ARQ-HUM", 0.18, "#555"); Pa("ARQ-HUM-PISO", 0.09, "#c9c2b2"); Pa("ARQ-HUM-MADEIRA", 0.09, "#9c7446"); Pa("ARQ-HUM-AGUA", 0.09, "#3f9fd1"); Pa("ARQ-TABELA", r.pena.tabela, Ma); Pa("ARQ-MOLDURA", r.pena.moldura, Ma);
Pa("ARQ-QUADRO", o.moldura_interna, Ma); Pa("ARQ-QUADRO-DIV", o.linha_de_cota, Ma);
if (Oa) {
Pa("ARQ-VISTA", 0.13, "#2b2b2b"); Pa("ARQ-PROJECAO", 0.13, "#6b7178", m.TRACEJADO); Pa("ARQ-APOIO", 0.25, "#4a4f55"); Pa("ARQ-TITULO", o.sublinhado_titulo, Ma); Pa("ARQ-COTA-MARCA", o.marca_de_cota, Ma);
Pa("ARQ-TERRENO", 0.5, Ma); Pa("ARQ-SIMBOLO", 0.18, Ma); Pa("ARQ-BEIRAL", 0.13, "#4a4f55", r.tracoOculta); Pa("ARQ-ARCO", 0.13, "#4a4f55");
Pa("ARQ-PAREDE-VAO", 0.25, Ma); Pa("ARQ-REFLEXO", 0.09, "#9aa0a6"); Pa("ARQ-ABERTURA", 0.13, "#6b7178", m.TRACEJADO);
}
Ka.camadas["MET-MOLDURA"] = Ka.camadas["ARQ-MOLDURA"]; Ka.camadas["MET-TABELA"] = Ka.camadas["ARQ-TABELA"];
Ka.camadas["MET-COTA"] = { mm: r.pena.cota, dash: null, cor: Ma }; Ka.camadas["MET-TITULO"] = { mm: r.pena.titulo, dash: null, cor: Ma }; Ka.camadas["MET-FINA"] = { mm: r.pena.fina, dash: null, cor: Ma };
return Ka;
}
var v = /^(ARQ-HACHURA|ARQ-FORRO-HACHURA|ARQ-PISO|ARQ-TABELA|MET-TABELA|ARQ-MOLDURA|MET-MOLDURA|ARQ-LIDER|ARQ-HUM|MET-TITULO|ARQ-QUADRO)/;
function w(Ia, Ja) {
var Ka = c(), La = Ja === false ? null : [], Ma = new Ka.Desenho(Ia, La);
Ma.sgc = []; Ma._cam = null; Ma.K = r; Ma.fundoCam = {};
m.aplicar(Ma);
var Na = Ma.linha, Oa = Ma.traco, Pa = Ma.estilo;
Ma.traco = function (Qa, Ra) {
var Sa = this.sg.length; Oa.call(this, Qa, Ra);
for (var Ta = Sa; Ta < this.sg.length; Ta++) this.sgc[Ta] = this._cam || "ARQ-SIMBOLO";
};
Ma.linha = function (Qa, Ra, Sa, Ta, Ua, Va) {
var Wa = this.sg.length; this._cam = Ua; Na.call(this, Qa, Ra, Sa, Ta, Ua, Va); this._cam = null;
for (var Xa = Wa; Xa < this.sg.length; Xa++) this.sgc[Xa] = Ua || "ARQ-SIMBOLO";
};
[["poli", 1], ["ret", 4], ["circ", 3], ["cheio", -1]].forEach(function (Qa) {
var Ra = Ma[Qa[0]];
Ma[Qa[0]] = function () {
var Sa = Qa[1] >= 0 ? arguments[Qa[1]] : "ARQ-SIMBOLO"; this._cam = Sa;
var Ta = Ra.apply(this, arguments); this._cam = null; return Ta;
};
});
Ma.estilo = function (Qa, Ra) { var Sa = Pa.call(this, Qa, Ra); return / data-cam="/.test(Sa) ? Sa : Sa + ' data-cam="' + k(Qa || "") + '"'; };
["livre", "livreQ"].forEach(function (Qa) {
var Ra = Ma[Qa];
Ma[Qa] = function () {
if (this._ocup && Qa === "livre" && !z(this, arguments[0], arguments[1])) return false;
if (this._obstN !== this.sg.length) {
var Sa = [], Ta; for (Ta = 0; Ta < this.sg.length; Ta++) if (!v.test(this.sgc[Ta] || "")) Sa.push(this.sg[Ta]);
this._obst = Sa; this._obstN = this.sg.length;
}
var Ua = this.sg; this.sg = this._obst;
try { return Ra.apply(this, arguments); } finally { this.sg = Ua; }
};
});
return Ma;
}
var x = 0.6;
function y(Ia, Ja, Ka, La, Ma) {
var Na = Ia._ocup || (Ia._ocup = {}), Oa = Math.sqrt((La - Ja) * (La - Ja) + (Ma - Ka) * (Ma - Ka)), Pa = Math.max(1, Math.ceil(Oa / (x * 0.5))), Qa;
for (Qa = 0; Qa <= Pa; Qa++) Na[Math.floor((Ka + (Ma - Ka) * Qa / Pa) / x) * 8192 + Math.floor((Ja + (La - Ja) * Qa / Pa) / x)] = 1;
}
function z(Ia, Ja, Ka) {
var La = Ia._ocup, Ma = Math.min(0.3, Ka == null ? 0.3 : Ka), Na = Math.floor((Ja[0] - Ma) / x), Oa = Math.floor((Ja[2] + Ma) / x), Pa = Math.floor((Ja[3] + Ma) / x), Qa, Ra;
for (Ra = Math.floor((Ja[1] - Ma) / x); Ra <= Pa; Ra++) for (Qa = Na; Qa <= Oa; Qa++) if (La[Ra * 8192 + Qa]) return false;
return true;
}
function A(Ia, Ja) { var Ka = Ia.s; Ia.s = []; try { return Ja(); } finally { Ia.s = Ka; } }
function B(Ia, Ja, Ka) {
var La = Ia.E.camadas[Ja] || Ia.E.camadas["ARQ-SIMBOLO"] || {};
return ' stroke="' + (La.cor || "#000") + '" stroke-width="' + j((La.mm || 0.18) * (Ka || 1)) + '"' + (La.dash ? ' stroke-dasharray="' + La.dash + '"' : "") + ' stroke-linejoin="miter" data-cam="' + k(Ja) + '"';
}
function C(Ia) { return Ia.map(function (Ja) { return j(Ja[0]) + "," + j(Ja[1]); }).join(" "); }
function D(Ia, Ja, Ka, La) { Ia.add('<polygon points="' + C(Ja) + '" fill="' + Ka + '" stroke="none"' + (La ? ' data-cam="' + k(La) + '"' : "") + "/>"); }
function E(Ia, Ja, Ka, La) {
var Ma = Ia[0], Na = Ia[1];
return {
k: La, ox: Ja, oy: Ka, caixa: Ia,
P: function (Oa, Pa) { return [Ja + (Oa - Ma) * La, Ka + (Pa - Na) * La]; },
Pp: function (Oa) { return [Ja + (Oa[0] - Ma) * La, Ka + (Oa[1] - Na) * La]; },
L: function (Oa) { return Oa * La; },
larg: (Ia[2] - Ia[0]) * La, alt: (Ia[3] - Ia[1]) * La
};
}
function F(Ia, Ja) { return Ja.map(function (Ka) { return Ia.Pp(Ka); }); }
function G(Ia, Ja, Ka, La, Ma, Na) { return m.titulo(Ia, Ja, Ka, Na == null ? "01" : Na, La, Ma); }
function H(Ia, Ja) {
if (Ia == null || !isFinite(Ia)) return "-";
return (Math.round(Ia * Math.pow(10, Ja)) / Math.pow(10, Ja)).toFixed(Ja).replace(".", ",");
}
function I(Ia) { return m.numeroCota(Ia); }
function J(Ia) { return (Ia > 0.0005 ? "+" : (Ia < -0.0005 ? "-" : "±")) + H(Math.abs(Ia), 2); }
function K(Ia, Ja) { return m.largTexto(Ia, Ja); }
function L(Ia, Ja, Ka, La, Ma) {
Ma = Ma || {};
var Na = Ma.alturas || [], Oa = Ma.h || 2.4, Pa = 1.3, Qa = [];
var Ra = g(Ma.jogos).length ? Ma.jogos : [Ka];
var Sa = Ia.livre;
if (Ma.poli) Ia.livre = function (bb, cb) {
var db = d(), eb = (bb[0] + bb[2]) / 2;
return [[bb[0], bb[1]], [bb[2], bb[1]], [bb[2], bb[3]], [bb[0], bb[3]], [eb, bb[1]], [eb, bb[3]]].every(function (fb) { return db.pontoEmPol(fb, Ma.poli); }) && Sa.call(Ia, bb, cb);
};
if (Ma.foraDe && Ma.foraDe.length) { var Ta = Ia.livre; Ia.livre = function (bb, cb) { var db = (bb[0] + bb[2]) / 2, eb = (bb[1] + bb[3]) / 2; return !Ma.foraDe.some(function (fb) { return db > fb[0] && db < fb[2] && eb > fb[1] && eb < fb[3]; }) && Ta.call(Ia, bb, cb); }; }
for (var Ua = 0; Ua < Ra.length; Ua++) {
var Va = Ra[Ua].filter(function (bb) { return !!(bb && (bb.t || typeof bb === "string")); }).map(function (bb) { return typeof bb === "string" ? { t: bb } : bb; });
if (!Va.length) continue;
(Ma.fatores || [1, 0.9, 0.8]).forEach(function (bb) {
var cb = Oa * bb, db = 0; Va.forEach(function (hb) { db = Math.max(db, K(hb.t, hb.h ? hb.h * bb : cb) * (m.grafico && hb.h ? 1.08 : 1)); });
var eb = Ma.traco && Va[0].h && Va.some(function (hb) { return !hb.h; }) ? cb * 0.42 : 0;
var fb = Va.length * cb * Pa + 0.6 + eb;
var gb = Ia.procura([Ja[0], Ja[1]], db + 1.2, fb, La, { folga: 0.5, passo: 0.8 });
if (gb && !Qa.length) Qa = [gb, Va, cb, fb, eb, db];
});
if (Qa.length) break;
}
Ia.livre = Sa;
if (!Qa.length) return null;
var Wa = Qa[0], Xa = Qa[1], Ya = Qa[2], Za = Qa[3], _a = Wa[1] - Za / 2 + 0.3;
if (Ma.fundo || (m.visual && m.visual.ambiente.tarja && g(Ma.jogos).length)) {
var $a = 0; Xa.forEach(function (bb) { $a = Math.max($a, K(bb.t, bb.h ? bb.h * (Ya / Oa) : Ya)); });
Ia.add('<rect x="' + j(Wa[0] - $a / 2 - 0.8) + '" y="' + j(Wa[1] - Za / 2) + '" width="' + j($a + 1.6) + '" height="' + j(Za) + '" fill="#fff" stroke="none" data-cam="ARQ-HUM"/>');
if (m.grafico) (Ia.mascaras = Ia.mascaras || []).push([Wa[0] - $a / 2 - 0.8, Wa[1] - Za / 2, Wa[0] + $a / 2 + 0.8, Wa[1] + Za / 2]);
}
var ab = Qa[4];
Xa.forEach(function (bb) {
var cb = bb.h ? bb.h * (Ya / Oa) : Ya;
if (ab && !bb.h) { Ia.linha(Wa[0] - Qa[5] / 2, _a + ab * 0.55, Wa[0] + Qa[5] / 2, _a + ab * 0.55, "ARQ-FINA"); _a += ab; ab = 0; }
Ia.texto(Wa[0], _a + cb * 0.76 + 0.1, bb.t, cb, { al: "C", cor: bb.cor, peso: bb.peso, negrito: !!(m.grafico && bb.h) });
_a += Ya * Pa;
});
return Wa;
}
function M(Ia) { return Ia === "existente" ? 0 : (Ia === "demolido" ? 1 : 2); }
function N(Ia, Ja) {
var Ka = n();
if (Ia === "demolir") {
if (Ja === "novo") return { cam: "ARQ-PAREDE-NOVO", fill: Ka.novo.fill, hach: null, fator: 2 };
if (Ja === "demolido") return { cam: "ARQ-PAREDE-DEMOLIDO", fill: Ka.demolido.fill, hach: null, fator: 2 };
return { cam: "ARQ-PAREDE-EXISTENTE", fill: Ka.existente.fill, hach: null, fator: 2 };
}
if (Ia === "fantasma") return m.grafico ? { cam: "ARQ-APOIO", fill: "#e9e9e9", hach: null, fator: 2 } : { cam: "ARQ-CONTEXTO", fill: "#ececec", hach: null, fator: 1 };
if (Ia === "humanizada") return { cam: "ARQ-HUM", fill: "#3a3a3a", hach: null, fator: 1 };
return { cam: "ARQ-PAREDE", fill: r.pocheEscuro, hach: m.grafico ? null : "ARQ-HACHURA-PAREDE", fator: 2 };
}
function O(Ia) {
var Ja = d(), Ka = g(Ia), La = 0.05;
function Ma(Pa) { var Qa = Math.cos(i(Pa.rotY, 0)), Ra = -Math.sin(i(Pa.rotY, 0)); return { c: [i(Pa.cx, 0), i(Pa.cz, 0)], u: [Qa, Ra], h: i(Pa.comprimento, 0) / 2, t: i(Pa.espessura, 0) }; }
var Na = Ka.map(Ma), Oa = Ka.map(function () { return [0, 0]; });
Ka.forEach(function (Pa, Qa) {
var Ra = Na[Qa];
if (!(Ra.h > 0)) return;
[-1, 1].forEach(function (Sa, Ta) {
var Ua = [Ra.c[0] + Sa * Ra.u[0] * Ra.h, Ra.c[1] + Sa * Ra.u[1] * Ra.h], Va = 0;
Na.forEach(function (Wa, Xa) {
if (Xa === Qa || !(Wa.h > 0)) return;
var Ya = Ra.u[0] * Wa.u[1] - Ra.u[1] * Wa.u[0], Za = Math.abs(Ya);
if (Za < 0.17) return;
var _a = Wa.c[0] - Ua[0], $a = Wa.c[1] - Ua[1];
var ab = (_a * Wa.u[1] - $a * Wa.u[0]) / Ya * Sa;
var bb = (_a * Ra.u[1] - $a * Ra.u[0]) / Ya;
var cb = [Ua[0] + Sa * Ra.u[0] * ab, Ua[1] + Sa * Ra.u[1] * ab], db = (cb[0] - Wa.c[0]) * Wa.u[0] + (cb[1] - Wa.c[1]) * Wa.u[1];
void bb;
if (Math.abs(ab) > Wa.t / 2 / Za + La) return;
if (Math.abs(db) > Wa.h + Ra.t / 2 / Za + La) return;
var eb = Math.abs(db) >= Wa.h - Ra.t / 2 / Za - La;
var fb = ab + (eb ? Wa.t / 2 / Za : 0);
if (fb > Va) Va = fb;
});
Oa[Qa][Ta] = Va;
});
});
return Ka.map(function (Pa, Qa) {
var Ra = Oa[Qa][0], Sa = Oa[Qa][1];
if (!(Ra > 1e-4 || Sa > 1e-4)) return Pa;
var Ta = Na[Qa], Ua = {}; Object.keys(Pa).forEach(function (Xa) { Ua[Xa] = Pa[Xa]; });
var Va = 2 * Ta.h + Ra + Sa, Wa = (Sa - Ra) / 2;
Ua.pts = Ja.retCaixa(Ta.c[0] + Ta.u[0] * Wa, Ta.c[1] + Ta.u[1] * Wa, Va, Ta.t, i(Pa.rotY, 0));
Ua.emendada = true;
return Ua;
});
}
function P(Ia, Ja, Ka) {
var La = d(), Ma = {}, Na = [];
g(Ja).forEach(function (Qa) { if (Qa && Qa.parede != null && i(Qa.largura, 0) > 0) (Ma[Qa.parede] = Ma[Qa.parede] || []).push(Qa); });
var Oa = [], Pa = {};
g(Ia).forEach(function (Qa) { if (Qa && Qa.id != null) Pa[Qa.id] = Qa; });
g(Ja).forEach(function (Qa) {
var Ra = Qa && Pa[Qa.parede], Sa = Ra && Ra.pts; if (!Sa || Sa.length !== 4 || !(i(Qa.largura, 0) > 0)) return;
var Ta = [Sa[1][0] - Sa[0][0], Sa[1][1] - Sa[0][1]], Ua = [Sa[2][0] - Sa[1][0], Sa[2][1] - Sa[1][1]], Va = Math.sqrt(Ta[0] * Ta[0] + Ta[1] * Ta[1]), Wa = Math.sqrt(Ua[0] * Ua[0] + Ua[1] * Ua[1]);
if (!(Va > 0.05) || !(Wa > 0.01)) return;
var Xa = Ta[0] / Va, Ya = Ta[1] / Va, Za = Ua[0] / Wa, _a = Ua[1] / Wa, $a = i(Qa.largura, 0) / 2, ab = Wa / 2, bb = i(Qa.x, 0), cb = i(Qa.z, 0);
Oa.push({ id: Qa.parede, c: [[bb - Xa * $a - Za * ab, cb - Ya * $a - _a * ab], [bb + Xa * $a - Za * ab, cb + Ya * $a - _a * ab], [bb + Xa * $a + Za * ab, cb + Ya * $a + _a * ab], [bb - Xa * $a + Za * ab, cb - Ya * $a + _a * ab]] });
});
g(Ia).forEach(function (Qa) {
var Ra = Ma[Qa.id], Sa = Qa.pts;
if (!Sa || Sa.length !== 4 || (!Ra && !Oa.length)) { Na.push(Qa); return; }
Ra = Ra || [];
var Ta = [Sa[1][0] - Sa[0][0], Sa[1][1] - Sa[0][1]], Ua = [Sa[2][0] - Sa[1][0], Sa[2][1] - Sa[1][1]], Va = Math.sqrt(Ta[0] * Ta[0] + Ta[1] * Ta[1]), Wa = Math.sqrt(Ua[0] * Ua[0] + Ua[1] * Ua[1]);
if (!(Va > 0.05) || !(Wa > 0.01)) { Na.push(Qa); return; }
var Xa = [Ta[0] / Va, Ta[1] / Va], Ya = [Ua[0] / Wa, Ua[1] / Wa], Za = [(Sa[0][0] + Sa[2][0]) / 2, (Sa[0][1] + Sa[2][1]) / 2], _a = [];
Ra.forEach(function (cb) {
var db = i(cb.x, 0) - Za[0], eb = i(cb.z, 0) - Za[1], fb = db * Xa[0] + eb * Xa[1], gb = db * Ya[0] + eb * Ya[1];
if (Math.abs(gb) > Wa / 2 + 0.05) return;
var hb = i(cb.largura, 0) / 2, ib = Math.max(-Va / 2, fb - hb), jb = Math.min(Va / 2, fb + hb);
if (jb - ib > 0.001) { _a.push([ib, jb]); if (Ka && Ka.indexOf(cb) < 0) Ka.push(cb); }
});
Oa.forEach(function (cb) {
if (cb.id === Qa.id) return;
var db = 1e9, eb = -1e9, fb = 1e9, gb = -1e9;
cb.c.forEach(function (jb) { var kb = jb[0] - Za[0], lb = jb[1] - Za[1], mb = kb * Xa[0] + lb * Xa[1], nb = kb * Ya[0] + lb * Ya[1]; db = Math.min(db, mb); eb = Math.max(eb, mb); fb = Math.min(fb, nb); gb = Math.max(gb, nb); });
if (gb < -Wa / 2 + 0.001 || fb > Wa / 2 - 0.001) return;
if (eb < -Va / 2 + 0.001 || db > Va / 2 - 0.001) return;
var hb = Math.max(-Va / 2, db - 0.004), ib = Math.min(Va / 2, eb + 0.004);
if (hb <= -Va / 2 + 0.002 || ib >= Va / 2 - 0.002) { if (ib - hb > 0.001 && ib - hb < Va - 0.05) _a.push([hb, ib]); }
});
if (!_a.length) { Na.push(Qa); return; }
_a.sort(function (cb, db) { return cb[0] - db[0]; });
var $a = Math.atan2(-Xa[1], Xa[0]), ab = -Va / 2;
function bb(cb, db) {
if (db - cb <= 0.001) return;
var eb = (cb + db) / 2, fb = {}; Object.keys(Qa).forEach(function (gb) { fb[gb] = Qa[gb]; });
fb.pts = La.retCaixa(Za[0] + Xa[0] * eb, Za[1] + Xa[1] * eb, db - cb, Wa, $a); fb.cortadaNosVaos = true;
Na.push(fb);
}
_a.forEach(function (cb) { if (cb[0] > ab) bb(ab, cb[0]); if (cb[1] > ab) ab = cb[1]; });
bb(ab, Va / 2);
});
return Na;
}
var Q = 0.5, R = 0.13, S = "#E9E9E9";
function T(Ia, Ja, Ka, La) {
var Ma = d(), Na = O(Ka), Oa = [], Pa = [], Qa = [], Ra = [];
if (La && Ha.cortarVaos !== false) { Ia._vaosCortados = Ia._vaosCortados || []; Na = P(Na, La, Ia._vaosCortados); }
Na.forEach(function (Sa) {
var Ta = F(Ja, Sa.pts), Ua = g(Sa.camadas), Va = Ua.length >= 2, Wa = C(Ta);
Ia._cam = "ARQ-PAREDE"; Ia.traco(Ta, true); Ia._cam = null;
Oa.push('<polygon points="' + Wa + '" fill="#000" stroke="#000" stroke-width="' + U((Va ? R : Q) * 2) + '" stroke-linejoin="miter" data-w="' + k(Sa.id) + '"/>');
Pa.push('<polygon points="' + Wa + '" fill="#fff" stroke="none"/>');
if (Sa.status === "existente" || Sa.status == null) Qa.push(Ta);
if (Va) {
var Xa = 0, Ya, Za = 0, _a = [], $a = [], ab = [Math.cos(i(Sa.rotY, 0)), -Math.sin(i(Sa.rotY, 0))], bb = [Math.sin(i(Sa.rotY, 0)), Math.cos(i(Sa.rotY, 0))], cb = Sa.invFaces ? -1 : 1;
Ua.forEach(function (gb) { Xa += Math.max(0, i(gb.e, 0)); });
if (Xa > 0.001) {
var db = i(Sa.espessura, Xa), eb = [0, 0], fb = [1e9, -1e9];
Sa.pts.forEach(function (gb) { eb[0] += gb[0] / Sa.pts.length; eb[1] += gb[1] / Sa.pts.length; });
Sa.pts.forEach(function (gb) { var hb = (gb[0] - eb[0]) * ab[0] + (gb[1] - eb[1]) * ab[1]; fb[0] = Math.min(fb[0], hb); fb[1] = Math.max(fb[1], hb); });
for (Ya = 0; Ya + 1 < Ua.length; Ya++) { Za += Math.max(0, i(Ua[Ya].e, 0)); _a.push({ w: (-Xa / 2 + Za) / Xa * db * cb, grosso: Ua[Ya].face === "nucleo" || Ua[Ya + 1].face === "nucleo" }); }
_a.forEach(function (gb) {
var hb = Ja.P(eb[0] + ab[0] * fb[0] + bb[0] * gb.w, eb[1] + ab[1] * fb[0] + bb[1] * gb.w), ib = Ja.P(eb[0] + ab[0] * fb[1] + bb[0] * gb.w, eb[1] + ab[1] * fb[1] + bb[1] * gb.w);
Ra.push({ a: hb, b: ib, mm: gb.grosso ? Q : R });
});
}
}
});
Oa.forEach(function (Sa) { Ia.add(Sa); });
Pa.forEach(function (Sa) { Ia.add(Sa); });
Qa.forEach(function (Sa) { Ma.hachuraLinhas(Sa, r.passoHachura, 45).forEach(function (Ta) { Ia.linha(Ta[0], Ta[1], Ta[2], Ta[3], "ARQ-HACHURA-CAD"); }); });
Ra.forEach(function (Sa) { Ia.add('<line x1="' + U(Sa.a[0]) + '" y1="' + U(Sa.a[1]) + '" x2="' + U(Sa.b[0]) + '" y2="' + U(Sa.b[1]) + '" stroke="#000" stroke-width="' + U(Sa.mm) + '" data-cam="ARQ-PAREDE"/>'); });
}
function U(Ia) { return String(Math.round(Ia * 1000) / 1000); }
function V(Ia, Ja, Ka, La, Ma) {
if (m.paredeCaderno && (La === "layout" || La === "existente")) return T(Ia, Ja, Ka, Ma);
var Na = {};
Ka = O(Ka);
if (Ma && Ha.cortarVaos !== false) { Ia._vaosCortados = Ia._vaosCortados || []; Ka = P(Ka, Ma, Ia._vaosCortados); }
Ka.forEach(function (Oa) { (Na[Oa.status] = Na[Oa.status] || []).push(Oa); });
Object.keys(Na).sort(function (Oa, Pa) { return M(Oa) - M(Pa); }).forEach(function (Oa) {
var Pa = N(La, Oa), Qa = d(), Ra = Na[Oa];
Ra.forEach(function (Sa) {
var Ta = F(Ja, Sa.pts);
Ia._cam = Pa.cam; Ia.traco(Ta, true); Ia._cam = null;
Ia.add('<polygon points="' + C(Ta) + '" fill="' + Pa.fill + '"' + B(Ia, Pa.cam, Pa.fator) + ' data-w="' + k(Sa.id) + '"/>');
});
if (Pa.fator > 1) Ra.forEach(function (Sa) { D(Ia, F(Ja, Sa.pts), Pa.fill); });
if (Pa.hach && typeof Ia.linha === "function") Ra.forEach(function (Sa) {
var Ta = F(Ja, Sa.pts);
Qa.hachuraLinhas(Ta, r.passoHachura, 45).forEach(function (Ua) { Ia.linha(Ua[0], Ua[1], Ua[2], Ua[3], Pa.hach); });
});
});
}
function W(Ia, Ja, Ka) {
var La = function (Ma) { return (Math.round(Ma * 100) / 100).toFixed(2).replace(".", ","); };
g(Ka).forEach(function (Ma) {
if (!(Ma.comprimento > 2)) return;
var Na = Math.cos(i(Ma.rotY, 0)), Oa = -Math.sin(i(Ma.rotY, 0)), Pa = Ma.comprimento / 2;
var Qa = Ja.P(Ma.cx - Na * Pa, Ma.cz - Oa * Pa), Ra = Ja.P(Ma.cx + Na * Pa, Ma.cz + Oa * Pa), Sa = Ja.P(Ma.cx, Ma.cz);
var Ta = Math.atan2(Ra[1] - Qa[1], Ra[0] - Qa[0]) * 180 / Math.PI;
if (Ta > 90) Ta -= 180; if (Ta < -90) Ta += 180;
var Ua = Ta * Math.PI / 180, Va = -Math.sin(Ua), Wa = Math.cos(Ua), Xa = "MURO H=" + La(Ma.altura) + " m", Ya = false;
var Za = K(Xa, 1.8);
[0.5, 0.3, 0.7, 0.15, 0.85].forEach(function (_a) {
[1, -1].forEach(function ($a) {
if (Ya) return;
var ab = (Ma.espessura * Ja.k) / 2 + 1.6, bb = Qa[0] + (Ra[0] - Qa[0]) * _a + Va * ab * $a, cb = Qa[1] + (Ra[1] - Qa[1]) * _a + Wa * ab * $a;
var db = Ia.caixaTexto ? null : null; void db;
var eb = Math.abs(Math.cos(Ua)) * Za / 2 + Math.abs(Math.sin(Ua)) * 1.4, fb = Math.abs(Math.sin(Ua)) * Za / 2 + Math.abs(Math.cos(Ua)) * 1.4;
if (Ia.livre([bb - eb, cb - fb, bb + eb, cb + fb], 0.3)) { Ia.texto(bb, cb, Xa, 1.8, { al: "C", rot: Ta, meio: true }); Ya = true; }
});
});
});
}
function X(Ia, Ja, Ka, La) {
var Ma = n();
Ka.forEach(function (Na) {
var Oa = F(Ja, Na.pts), Pa = La === "demolir" ? (Na.status === "novo" ? "ARQ-PAREDE-NOVO" : (Na.status === "demolido" ? "ARQ-PAREDE-DEMOLIDO" : "ARQ-PAREDE-EXISTENTE")) : "ARQ-PAREDE";
var Qa = La === "demolir" ? (Na.status === "novo" ? Ma.novo.fill : (Na.status === "demolido" ? Ma.demolido.fill : Ma.existente.fill)) : (La === "humanizada" && m.grafico ? "#3a3a3a" : r.pocheEscuro);
Ia._cam = Pa; Ia.traco(Oa, true); Ia._cam = null;
Ia.add('<polygon points="' + C(Oa) + '" fill="' + Qa + '"' + B(Ia, Pa, 1) + "/>");
});
}
function Y(Ia, Ja, Ka) {
if (Ia !== "demolir") return Ka;
return Ka + (Ja === "novo" ? "-NOVO" : (Ja === "demolido" ? "-DEMOLIDO" : "-EXISTENTE"));
}
function Z(Ia, Ja, Ka, La, Ma) {
Ka.forEach(function (Na) {
var Oa = La[Na.parede]; if (!Oa) return;
var Pa = i(Na.rotY, Oa.rotY), Qa = Math.cos(Pa), Ra = Math.sin(Pa), Sa = [Qa, -Ra], Ta = [Ra, Qa], Ua = Na.largura / 2, Va = Oa.espessura / 2 + 0.003;
function Wa(sb, tb) { return Ja.P(Na.x + Sa[0] * sb + Ta[0] * tb, Na.z + Sa[1] * sb + Ta[1] * tb); }
var Xa = [Wa(-Ua, -Va), Wa(Ua, -Va), Wa(Ua, Va), Wa(-Ua, Va)];
if (!(Ia._vaosCortados && Ia._vaosCortados.indexOf(Na) >= 0)) D(Ia, Xa, "#fff");
var Ya = Y(Ma, Na.status, "ARQ-VAO"), Za = Na.status === "novo" && Ma === "demolir" ? "ARQ-ARCO-NOVO" : (Na.status === "demolido" && Ma === "demolir" ? "ARQ-ARCO-DEMOLIDO" : "ARQ-ARCO");
var _a = Y(Ma, Na.status, "ARQ-BATENTE");
Ia.linha(Wa(-Ua, -Va)[0], Wa(-Ua, -Va)[1], Wa(-Ua, Va)[0], Wa(-Ua, Va)[1], _a); Ia.linha(Wa(Ua, -Va)[0], Wa(Ua, -Va)[1], Wa(Ua, Va)[0], Wa(Ua, Va)[1], _a);
var $a = /correr/i.test(Na.famId);
if (Na.tipo === "janela") {
[-Va / 3, Va / 3].forEach(function (sb) { var tb = Wa(-Ua, sb), ub = Wa(Ua, sb); Ia.linha(tb[0], tb[1], ub[0], ub[1], Ya); });
var ab = Wa(-Ua, -Va), bb = Wa(Ua, -Va); Ia.linha(ab[0], ab[1], bb[0], bb[1], Ya); var cb = Wa(-Ua, Va), db = Wa(Ua, Va); Ia.linha(cb[0], cb[1], db[0], db[1], Ya);
} else if ($a) {
var eb = Wa(-Ua, -Va / 3), fb = Wa(0, -Va / 3), gb = Wa(0, Va / 3), hb = Wa(Ua, Va / 3);
Ia.linha(eb[0], eb[1], fb[0], fb[1], Ya); Ia.linha(gb[0], gb[1], hb[0], hb[1], Ya);
var ib = Wa(-Ua, Va), jb = Wa(Ua, Va); Ia.linha(ib[0], ib[1], jb[0], jb[1], Ya);
} else {
var kb = Na.abreFora ? 1 : -1, lb = Na.maoDireita ? 1 : -1, mb = Wa(lb * Ua, 0), nb = Wa(lb * Ua, kb * Na.largura);
Ia.linha(mb[0], mb[1], nb[0], nb[1], Ya);
var ob = [];
for (var pb = 0; pb <= 14; pb++) { var qb = pb / 14 * Math.PI / 2, rb = Wa(lb * (Ua - Na.largura * Math.sin(qb)), kb * Na.largura * Math.cos(qb)); ob.push(rb); }
Ia.poli(ob, Za, false);
}
});
}
function _(Ia, Ja, Ka, La) {
La = La || {};
Ka.forEach(function (Ma) {
var Na = Ma.categoria === "loucas" ? "ARQ-LOUCA" : "ARQ-MOVEL", Oa = Math.cos(Ma.rotY), Pa = Math.sin(Ma.rotY);
function Qa(Va, Wa) { return Ja.P(Ma.x + Va * Oa + Wa * Pa, Ma.z - Va * Pa + Wa * Oa); }
var Ra = 0;
g(Ma.solidos).forEach(function (Va) {
if (Va.forma === "caixa" && Va.dx > 0 && Va.dz > 0 && (Va.y == null || Va.y < 1.2)) {
var Wa = [Qa(Va.x - Va.dx / 2, Va.z - Va.dz / 2), Qa(Va.x + Va.dx / 2, Va.z - Va.dz / 2), Qa(Va.x + Va.dx / 2, Va.z + Va.dz / 2), Qa(Va.x - Va.dx / 2, Va.z + Va.dz / 2)];
if (La.cheio) D(Ia, Wa, La.cheio(Ma, Va) || "#eee");
Ia.poli(Wa, Na, true); Ra++;
} else if (Va.forma === "cilindro" && Va.eixo === "y") {
var Xa = Qa(Va.x, Va.z); if (La.cheio) Ia.add('<circle cx="' + j(Xa[0]) + '" cy="' + j(Xa[1]) + '" r="' + j(Va.raio * Ja.k) + '" fill="' + (La.cheio(Ma, Va) || "#eee") + '" stroke="none"/>');
Ia.circ(Xa[0], Xa[1], Va.raio * Ja.k, Na); Ra++;
}
});
if (!Ra && Ma.simbolo && (g(Ma.simbolo.copa).length || Ma.simbolo.faixa)) {
g(Ma.simbolo.copa).forEach(function (Va) { var Wa = Qa(Va.x, Va.z); Ia.circ(Wa[0], Wa[1], Math.max(0.8, Va.r * Ja.k), Na); });
g(Ma.simbolo.tronco).forEach(function (Va) { var Wa = Qa(Va.x, Va.z); Ia.circ(Wa[0], Wa[1], Math.max(0.3, Va.r * Ja.k), Na); });
if (Ma.simbolo.faixa) { var Sa = Ma.simbolo.faixa, Ta = (Sa.larg || 1) / 2, Ua = (Sa.prof || 1) / 2; Ia.poli([Qa(Sa.x - Ta, Sa.z - Ua), Qa(Sa.x + Ta, Sa.z - Ua), Qa(Sa.x + Ta, Sa.z + Ua), Qa(Sa.x - Ta, Sa.z + Ua)], Na, true); }
Ra++;
}
if (!Ra) Ia.poli(F(Ja, Ma.pts), Na, true);
});
}
function $(Ia, Ja) {
var Ka = Ia.slice().sort(function (Ma, Na) { return Ma - Na; }), La = [];
Ka.forEach(function (Ma) { if (!La.length || Ma - La[La.length - 1] > Ja) La.push(Ma); });
return La;
}
function aa(Ia) { var Ja = Math.abs(Math.sin(Ia.rotY)); return Ja < 0.02 || Ja > 0.98; }
function ba(Ia, Ja) {
var Ka = [Ia[0]], La = 2.6 / Ja;
for (var Ma = 1; Ma < Ia.length; Ma++) { if (Ia[Ma] - Ka[Ka.length - 1] >= La || Ma === Ia.length - 1) { if (Ia[Ma] - Ka[Ka.length - 1] < La && Ka.length > 1) Ka.pop(); Ka.push(Ia[Ma]); } }
return Ka;
}
function ca(Ia) { return Math.round(1000 / Ia.k); }
function da(Ia, Ja) { Ia.escCota = Ja > 0 ? Ja : 50; return Ia.escCota; }
function ea(Ia) { var Ja = {}; Ia.forEach(function (Ka) { Ja[Ka.id] = Ka; }); return Ja; }
function fa(Ia, Ja, Ka, La, Ma) {
Ma = Ma || {};
var Na = d(), Oa = f(), Pa = Ka.filter(aa);
if (!Pa.length || !Oa || !Oa.ladosPlanta) return 0;
var Qa = da(Ia, ca(Ja)), Ra = m.afastamento1(), Sa = m.entreCadeias(Qa), Ta = ea(Ka), Ua = 0, Va = 0.05;
var Wa = Pa.map(function (ab) { var bb = Na.bbox(ab.pts); return { minx: bb[0], minz: bb[1], maxx: bb[2], maxz: bb[3], w: ab }; }), Xa = Wa;
var Ya = g(Ma.ambientes).filter(function (ab) { return ab && g(ab.pts).length >= 3; }).map(function (ab) { return { pts: ab.pts.map(function (bb) { return { x: bb[0], z: bb[1] }; }) }; });
if (Ya.length && Oa.paredesDaEdificacao) { var Za = Oa.paredesDaEdificacao(Wa, Ya, 0.3); if (Za.paredes.length) Xa = Za.paredes; }
var _a = Oa.ladosPlanta(Xa, {}), $a = { topo: 1, base: -1, esq: 1, dir: -1 };
["topo", "base", "esq", "dir"].forEach(function (ab) {
var bb = _a[ab]; if (!bb || !bb.ticks || bb.ticks.length < 2) return;
var cb = _a.faces[ab], db = ab === "topo" || ab === "base", eb = $a[ab], fb = bb.ticks.slice(), gb = fb[0], hb = fb[fb.length - 1], ib = [], jb = [];
g(La).forEach(function (mb) {
var nb = Ta[mb.parede]; if (!nb || (Math.abs(Math.sin(nb.rotY)) < 0.02) !== db) return;
var ob = Na.bbox(nb.pts), pb = db ? (ab === "topo" ? ob[1] : ob[3]) : (ab === "esq" ? ob[0] : ob[2]), qb = db ? mb.x : mb.z;
if (Math.abs(pb - cb) > Va) return;
ib.push(qb - mb.largura / 2, qb + mb.largura / 2);
});
var kb = $([gb, hb].concat(ib.filter(function (mb) { return mb > gb + 0.02 && mb < hb - 0.02; })), 0.04);
if (ib.length && kb.length > 2) jb.push(kb);
if (fb.length > 2) jb.push(fb);
jb.push([gb, hb]);
var lb = Ra * eb;
jb.forEach(function (mb, nb) {
var ob = ba(mb, Ja.k); if (ob.length < 2) return;
var pb, qb = [];
if (db) { pb = ob.map(function (ub) { return Ja.P(ub, cb); }); for (var rb = 0; rb + 1 < ob.length; rb++) qb.push(I(ob[rb + 1] - ob[rb])); }
else { ob = ob.slice().reverse(); pb = ob.map(function (ub) { return Ja.P(cb, ub); }); for (var sb = 0; sb + 1 < ob.length; sb++) qb.push(I(ob[sb] - ob[sb + 1])); }
var tb = Ia.cadeia(pb, lb, qb, { offs: [lb + eb * 4.5, lb + eb * 7], semExt: nb > 0, desde: pb.map(function () { return m.COTA.linha_de_chamada.do_objeto_mm; }) });
lb = (typeof tb === "number" ? tb : lb) + eb * Sa; Ua++;
});
(Ia._cotaLado = Ia._cotaLado || {})[ab] = { of: lb, face: cb };
});
return Ua;
}
function ga(Ia, Ja, Ka, La) {
var Ma = Ia._cotaLado; if (!Ma || !Ka || !La) return 0;
var Na = da(Ia, ca(Ja)), Oa = m.entreCadeias(Na), Pa = 0;
[["topo", 1, true], ["base", -1, true], ["esq", 1, false], ["dir", -1, false]].forEach(function (Qa) {
var Ra = Qa[0], Sa = Qa[1], Ta = Qa[2], Ua = Ma[Ra]; if (!Ua) return;
var Va = Ta ? 0 : 1, Wa = Ta ? 2 : 3, Xa = [Ka[Va], La[Va], La[Wa], Ka[Wa]].sort(function (db, eb) { return db - eb; }), Ya = m.afastamento1() * Sa, Za;
var _a = Ra === "topo" ? Ka[1] : (Ra === "base" ? Ka[3] : (Ra === "esq" ? Ka[0] : Ka[2])), $a = Ja.caixa;
if (Math.abs(_a - Ua.face) < 1.0) Ya = Ua.of;
else {
var ab = (Ra === "topo" || Ra === "esq" ? Ua.face - _a : _a - Ua.face) * Ja.k, bb = Math.abs(Ua.of) - ab;
if (bb > Math.abs(Ya)) Ya = Sa * bb;
}
if (Math.abs(_a - (Ra === "topo" ? $a[1] : (Ra === "base" ? $a[3] : (Ra === "esq" ? $a[0] : $a[2])))) > 0.3) return;
if (Ka[Va] < (Ta ? $a[0] : $a[1]) - 0.3 || Ka[Wa] > (Ta ? $a[2] : $a[3]) + 0.3) return;
var cb = [$(Xa, 0.04), [Ka[Va], Ka[Wa]]];
cb.forEach(function (db, eb) {
var fb = ba(db, Ja.k); if (fb.length < 2) return;
var gb = Ta ? Ja.P(0, _a)[1] : Ja.P(_a, 0)[0], hb = Ra === "topo" ? gb - (Ja.oy - r.margemCotas) : (Ra === "base" ? (Ja.oy + Ja.alt + r.margemCotas) - gb : (Ra === "esq" ? gb - (Ja.ox - r.margemCotas) : (Ja.ox + Ja.larg + r.margemCotas) - gb));
if (Math.abs(Ya) + 9 > hb) return;
var ib, jb = [];
if (Ta) { ib = fb.map(function (nb) { return Ja.P(nb, _a); }); for (var kb = 0; kb + 1 < fb.length; kb++) jb.push(I(fb[kb + 1] - fb[kb])); }
else { fb = fb.slice().reverse(); ib = fb.map(function (nb) { return Ja.P(_a, nb); }); for (var lb = 0; lb + 1 < fb.length; lb++) jb.push(I(fb[lb] - fb[lb + 1])); }
var mb = Ia.cadeia(ib, Ya, jb, { offs: [Ya + Sa * 4.5, Ya + Sa * 7], semExt: eb > 0, desde: ib.map(function () { return m.COTA.linha_de_chamada.do_objeto_mm; }) });
Ya = (typeof mb === "number" ? mb : Ya) + Sa * Oa; Pa++;
});
});
return Pa;
}
function ha(Ia, Ja, Ka, La) {
La = La || {}; var Ma = [], Na = d();
g(Ka).forEach(function (Oa) {
if (!Oa || g(Oa.pts).length < 3) return;
var Pa = Oa.pts.map(function (hb) { return Ja.P(hb[0], hb[1]); }), Qa = Na.bbox(Pa), Ra = Na.centroide(Pa);
if (i(Oa.pe, 0) >= (La.peDuplo || 3.6)) {
var Sa = 1.2; Ia.linha(Qa[0] + Sa, Qa[1] + Sa, Qa[2] - Sa, Qa[3] - Sa, "ARQ-FINA"); Ia.linha(Qa[2] - Sa, Qa[1] + Sa, Qa[0] + Sa, Qa[3] - Sa, "ARQ-FINA");
}
var Ta = J(i(Oa.base, 0)), Ua = K(Ta, 2.2) + 4, Va = [[0, 7], [0, -7], [10, 0], [-10, 0], [0, 12], [0, -12]], Wa = false;
for (var Xa = 0; Xa < Va.length && !Wa; Xa++) {
var Ya = Ra[0] + Va[Xa][0], Za = Ra[1] + Va[Xa][1];
if (!Na.pontoEmPol([Ya, Za], Pa)) continue;
if (Ia.livre([Ya - 4, Za - 5, Ya + Ua + 8, Za + 3], 0.3)) { Ia.nivel(Ya, Za, Ta, 1); Wa = true; }
}
if (!Wa && m.grafico) {
var _a = Ia.procura([Ra[0] + Ua / 2, Ra[1] + 7], Ua + 12, 8, [Qa[0] + 0.5, Qa[1] + 0.5, Qa[2] - 0.5, Qa[3] - 0.5], { folga: 0.3, passo: 1 });
if (_a && [[-1, -1], [1, -1], [1, 1], [-1, 1]].every(function (hb) { return Na.pontoEmPol([_a[0] + hb[0] * (Ua + 12) / 2, _a[1] + hb[1] * 4], Pa); })) { Ia.nivel(_a[0] - (Ua + 12) / 2 + 4, _a[1] + 1, Ta, 1); Wa = true; }
}
if (!Wa && La.forcar !== false) {
var $a = null, ab = 1e9;
for (var bb = -14; bb <= 14 && !Wa; bb += 2) for (var cb = -14; cb <= 14; cb += 2) {
var db = Ra[0] + bb, eb = Ra[1] + cb, fb = [db - 4, eb - 5, db + Ua + 8, eb + 3];
if (!Na.pontoEmPol([db, eb], Pa) || !Na.pontoEmPol([db + Ua + 6, eb], Pa) || !Na.pontoEmPol([db, eb - 4], Pa)) continue;
if (g(Ia.tb).some(function (hb) { return ka(hb, fb, 0.1); })) continue;
var gb = bb * bb + cb * cb; if (gb < ab) { ab = gb; $a = [db, eb, fb]; }
}
if ($a) { ia(Ia, $a[2]); Ia.nivel($a[0], $a[1], Ta, 1); Wa = true; }
}
if (!Wa) Ma.push(Oa.nome);
});
return Ma;
}
function ia(Ia, Ja) {
Ia.add('<rect x="' + j(Ja[0]) + '" y="' + j(Ja[1]) + '" width="' + j(Ja[2] - Ja[0]) + '" height="' + j(Ja[3] - Ja[1]) + '" fill="#fff" stroke="none"/>');
(Ia.mascaras = Ia.mascaras || []).push(Ja);
}
function ja(Ia, Ja, Ka, La, Ma) {
var Na = d(), Oa = K(Ka, La), Pa = [], Qa, Ra;
for (Qa = -30; Qa <= 30; Qa += 3) for (Ra = -30; Ra <= 30; Ra += 3) Pa.push([Qa, Ra, Qa * Qa + Ra * Ra]);
Pa.sort(function (Wa, Xa) { return Wa[2] - Xa[2]; });
function Sa(Wa) { var Xa = Ja[0] + Wa[0], Ya = Ja[1] + Wa[1]; return [Xa - Oa / 2 - 0.4, Ya - La * 0.9, Xa + Oa / 2 + 0.4, Ya + La * 0.3]; }
function Ta(Wa) { return !Ma || (Na.pontoEmPol([Wa[0], Wa[1]], Ma) && Na.pontoEmPol([Wa[2], Wa[1]], Ma) && Na.pontoEmPol([Wa[0], Wa[3]], Ma) && Na.pontoEmPol([Wa[2], Wa[3]], Ma)); }
var Ua, Va;
for (Ua = 0; Ua < Pa.length; Ua++) { Va = Sa(Pa[Ua]); if (Ta(Va) && Ia.livre(Va, 0.2)) { Ia.texto(Ja[0] + Pa[Ua][0], Ja[1] + Pa[Ua][1], Ka, La, { al: "C" }); return true; } }
for (Ua = 0; Ua < Pa.length; Ua++) {
Va = Sa(Pa[Ua]); if (!Ta(Va) || g(Ia.tb).some(function (Wa) { return ka(Wa, Va, 0.1); })) continue;
ia(Ia, Va);
Ia.texto(Ja[0] + Pa[Ua][0], Ja[1] + Pa[Ua][1], Ka, La, { al: "C" }); return true;
}
return false;
}
function ka(Ia, Ja, Ka) { return Ia[0] < Ja[2] + Ka && Ia[2] > Ja[0] - Ka && Ia[1] < Ja[3] + Ka && Ia[3] > Ja[1] - Ka; }
function la(Ia, Ja, Ka, La, Ma) {
var Na = d(), Oa = La.tipo === "larg", Pa = Ka.map(function (fb) { return Ja.Pp(fb); }), Qa = [0], Ra, Sa, Ta, Ua = null, Va = null, Wa = null;
for (Ra = 1; Ra <= 40; Ra++) Qa.push(0.1 * Ra, -0.1 * Ra);
function Xa(fb, gb) { return Na.pontoEmPol(Oa ? [fb, gb] : [gb, fb], Ka); }
function Ya(fb) { if (Xa(La.a - 0.03, fb) || Xa(La.b + 0.03, fb)) return false; for (var gb = 0; gb <= 8; gb++) if (!Xa(La.a + 0.03 + (La.b - La.a - 0.06) * gb / 8, fb)) return false; return true; }
function Za(fb) { var gb = (fb[0] + fb[2]) / 2, hb = (fb[1] + fb[3]) / 2; return [[fb[0], fb[1]], [fb[2], fb[1]], [fb[2], fb[3]], [fb[0], fb[3]], [gb, fb[1]], [gb, fb[3]], [fb[0], hb], [fb[2], hb]].every(function (ib) { return Na.pontoEmPol(ib, Pa); }); }
for (Sa = 0; Sa < Qa.length && !Ua; Sa++) {
var _a = La.fixo + Qa[Sa]; if (_a < Ma.lo + Ma.margem - 1e-6 || _a > Ma.hi - Ma.margem + 1e-6 || !Ya(_a)) continue;
var $a = Oa ? Ja.P(La.a, _a) : Ja.P(_a, La.b), ab = Oa ? Ja.P(La.b, _a) : Ja.P(_a, La.a), bb = (l(ab[0] - $a[0], ab[1] - $a[1]) - Ma.tw) / 2 - 1, cb = Oa ? [$a[0] + 0.6, $a[1] - 0.3, ab[0] - 0.6, $a[1] + 0.3] : [$a[0] - 0.3, ab[1] + 0.6, $a[0] + 0.3, $a[1] - 0.6];
if (g(Ia.tb).some(function (fb) { return ka(fb, cb, 0.1); }) || Ma.feitas.some(function (fb) { return ka(cb, fb.box, 0.2); })) continue;
var db = Ia.livre(cb, 0.05);
if (!db && Va) continue;
for (Ta = 0; Ta <= Math.max(0, bb); Ta += 1.5) {
var eb = [Ta, -Ta].some(function (fb) {
var gb = ($a[0] + ab[0]) / 2 + (Oa ? fb : 0), hb = ($a[1] + ab[1]) / 2 - (Oa ? 0 : fb), ib = Oa ? [gb - Ma.tw / 2 - 0.3, hb - Ma.sobe - Ma.h * 0.76 - 0.2, gb + Ma.tw / 2 + 0.3, hb + 0.5] : [gb - Ma.lado - Ma.h * 0.76 - 0.2, hb - Ma.tw / 2 - 0.3, gb + 0.5, hb + Ma.tw / 2 + 0.3];
if (!Za(ib) || Ma.feitas.some(function (kb) { return ka(kb.tira, ib, 0.2); })) return false;
var jb = { A0: $a, A1: ab, box: ib, tira: cb, desl: fb, limpa: db };
if (!Ia.livre(ib, 0.2)) { if (!Wa && !g(Ia.tb).some(function (kb) { return ka(kb, ib, 0.1); })) { Wa = jb; Wa.mascara = true; } return false; }
if (db) Ua = jb; else Va = jb;
return true;
});
if (eb) break;
}
}
return Ua || Va || Wa;
}
function ma(Ia, Ja, Ka, La) {
La = La || {};
var Ma = d(), Na = f(), Oa = 0;
if (!Na || !Na.cotasInternas) return 0;
var Pa = da(Ia, ca(Ja)), Qa = m.alturaCota(Pa), Ra = m.COTA.texto_acima_da_linha_mm, Sa = Ja.k, Ta = m.COTA.texto_ao_lado_vertical_mm;
var Ua = Math.max(0.25, (Qa * 0.76 + Ra + 0.8) / Sa);
var Va = g(La.moveis).map(function (Wa) { var Xa = Ma.bbox(Wa.pts); return Xa ? { minx: Xa[0], minz: Xa[1], maxx: Xa[2], maxz: Xa[3] } : null; }).filter(function (Wa) { return !!Wa; });
g(Ka).forEach(function (Wa) {
var Xa = g(Wa.pts); if (Xa.length < 3) return;
var Ya = Na.cotasInternas([{ nome: Wa.nome, pts: Xa.map(function (eb) { return { x: eb[0], z: eb[1] }; }) }], { obstaculos: Va, margem: Ua });
var Za = Wa.bbox || Ma.bbox(Xa), _a = !!Za && Math.abs(Ma.areaPol(Xa) - (Za[2] - Za[0]) * (Za[3] - Za[1])) < 0.05, $a = 0;
var ab = [];
var bb = Ya.cotas;
if (!g(bb).length && La.forcar !== false && Za && Math.abs(Ma.areaPol(Xa) - (Za[2] - Za[0]) * (Za[3] - Za[1])) < 0.12 * (Za[2] - Za[0]) * (Za[3] - Za[1])) {
var cb = (Za[0] + Za[2]) / 2, db = (Za[1] + Za[3]) / 2;
bb = [{ tipo: "larg", a: Za[0], b: Za[2], fixo: db, v: Za[2] - Za[0] }, { tipo: "alt", a: Za[1], b: Za[3], fixo: cb, v: Za[3] - Za[1] }];
}
bb.forEach(function (eb) {
var fb = I(eb.v), gb = m.largTexto(fb, Qa), hb = eb.tipo === "larg", ib = hb ? Za[1] : Za[0], jb = hb ? Za[3] : Za[2], kb = null, lb = null;
if (gb + 1.0 > eb.v * Sa) return;
if (m.grafico) { var mb = la(Ia, Ja, Xa, eb, { tw: gb, h: Qa, sobe: Ra, lado: Ta, lo: ib, hi: jb, margem: Ua, feitas: ab }); if (mb) ab.push({ c: mb, val: fb, cruza: !mb.limpa, box: mb.box, tira: mb.tira }); return; }
var nb = [0]; if (_a) { for (var ob = 1; ob <= 60; ob++) nb.push(0.05 * ob, -0.05 * ob); }
for (var pb = 0; pb < nb.length && !kb; pb++) {
var qb = eb.fixo + nb[pb]; if (qb < ib + Ua - 1e-6 || qb > jb - Ua + 1e-6) continue;
var rb = hb ? Ja.P(eb.a, qb) : Ja.P(qb, eb.b), sb = hb ? Ja.P(eb.b, qb) : Ja.P(qb, eb.a), tb = [(rb[0] + sb[0]) / 2, (rb[1] + sb[1]) / 2], ub, vb;
if (hb) { ub = [tb[0] - gb / 2 - 0.3, rb[1] - Ra - Qa * 0.76 - 0.2, tb[0] + gb / 2 + 0.3, rb[1] + 0.5]; vb = [rb[0] + 0.6, rb[1] - 0.3, sb[0] - 0.6, rb[1] + 0.3]; }
else { ub = [rb[0] - Ta - Qa * 0.76 - 0.2, tb[1] - gb / 2 - 0.3, rb[0] + 0.5, tb[1] + gb / 2 + 0.3]; vb = [rb[0] - 0.3, sb[1] + 0.6, rb[0] + 0.3, rb[1] - 0.6]; }
if (!Ia.livre(ub, 0.2)) continue;
if (g(Ia.tb).some(function (Kb) { return ka(Kb, vb, 0.1); })) continue;
var wb = ab.some(function (Kb) { return ka(Kb.tira, ub, 0.2) || ka(vb, Kb.box, 0.2); });
if (wb) continue;
var xb = { A0: rb, A1: sb, box: ub, tira: vb };
if (Ia.livre(vb, 0.05)) kb = xb; else if (!lb) lb = xb;
}
if (!kb && !lb && La.forcar !== false) {
var yb = [0]; for (var zb = 1; zb <= 80; zb++) yb.push(0.05 * zb, -0.05 * zb);
for (var Ab = 0; Ab < yb.length && !lb; Ab++) {
var Bb = eb.fixo + yb[Ab];
var Cb = hb ? [eb.a, Bb] : [Bb, eb.b], Db = hb ? [eb.b, Bb] : [Bb, eb.a];
if (!Ma.pontoEmPol([(Cb[0] + Db[0]) / 2, (Cb[1] + Db[1]) / 2], Xa) || !Ma.pontoEmPol([Cb[0] * 0.75 + Db[0] * 0.25, Cb[1] * 0.75 + Db[1] * 0.25], Xa) || !Ma.pontoEmPol([Cb[0] * 0.25 + Db[0] * 0.75, Cb[1] * 0.25 + Db[1] * 0.75], Xa)) continue;
var Eb = Ja.P(Cb[0], Cb[1]), Fb = Ja.P(Db[0], Db[1]), Gb = [(Eb[0] + Fb[0]) / 2, (Eb[1] + Fb[1]) / 2], Hb, Ib;
if (hb) { Hb = [Gb[0] - gb / 2 - 0.3, Eb[1] - Ra - Qa * 0.76 - 0.2, Gb[0] + gb / 2 + 0.3, Eb[1] + 0.5]; Ib = [Eb[0] + 0.6, Eb[1] - 0.3, Fb[0] - 0.6, Eb[1] + 0.3]; }
else { Hb = [Eb[0] - Ta - Qa * 0.76 - 0.2, Gb[1] - gb / 2 - 0.3, Eb[0] + 0.5, Gb[1] + gb / 2 + 0.3]; Ib = [Eb[0] - 0.3, Fb[1] + 0.6, Eb[0] + 0.3, Eb[1] - 0.6]; }
if (g(Ia.tb).some(function (Kb) { return ka(Kb, Hb, 0.1) || ka(Kb, Ib, 0.1); })) continue;
if (ab.some(function (Kb) { return ka(Kb.tira, Hb, 0.2) || ka(Ib, Kb.box, 0.2); })) continue;
lb = { A0: Eb, A1: Fb, box: Hb, tira: Ib, mascara: true };
}
}
var Jb = kb || lb;
if (!Jb) return;
ab.push({ c: Jb, val: fb, cruza: !kb, box: Jb.box, tira: Jb.tira });
});
ab.forEach(function (eb) {
if (eb.c.mascara) ia(Ia, eb.box);
Ia.cota(eb.c.A0[0], eb.c.A0[1], eb.c.A1[0], eb.c.A1[1], 0, eb.val, { desde: [false, false], semExt: true, txDesl: eb.c.desl }); Oa++; $a++;
if (eb.cruza && La.cruza && La.cruza.indexOf(Wa.nome) < 0) La.cruza.push(Wa.nome);
});
if (!$a && La.semLugar) La.semLugar.push(Wa.nome);
});
return Oa;
}
function na(Ia, Ja, Ka, La, Ma, Na, Oa) {
var Pa = d(), Qa = c(), Ra = g(Ka.pts).map(function (xb) { return Ja.Pp(xb); }), Sa = Ra.length > 2 ? Pa.bbox(Ra) : null, Ta = Ja.P(Ka.cx, Ka.cz), Ua = K(Ma, Na) + 1, Va = Na * 1.25, Wa = 55, Xa = [], Ya = [], Za = null, _a = 1e18, $a, ab, bb;
if (!Sa) return false;
var cb = Oa.area || [Sa[0] - Wa, Sa[1] - Wa, Sa[2] + Wa, Sa[3] + Wa], db = [Math.min(Sa[0], Ta[0] - Wa), Math.min(Sa[1], Ta[1] - Wa), Math.max(Sa[2], Ta[0] + Wa), Math.max(Sa[3], Ta[1] + Wa)];
var eb = g(Ia.tb).filter(function (xb) { return ka(xb, db, 0); }), fb = [], gb = [];
g(Ia.sg).forEach(function (xb, yb) { if (Math.max(xb[0], xb[2]) < db[0] || Math.min(xb[0], xb[2]) > db[2] || Math.max(xb[1], xb[3]) < db[1] || Math.min(xb[1], xb[3]) > db[3]) return; (g(Ia.sgc)[yb] === Oa.tubo ? gb : fb).push(xb); });
function hb(xb, yb) { for (var zb = 0; zb < xb.length; zb++) if (Qa.dentroCaixa(xb[zb], yb)) return false; return true; }
function ib(xb, yb) { return [xb[0] - yb, xb[1] - yb, xb[2] + yb, xb[3] + yb]; }
function jb(xb, yb) { return !eb.some(function (zb) { return ka(zb, xb, yb); }); }
function kb(xb, yb, zb) { var Ab = (yb[0] - xb[0]) * (zb[3] - zb[1]) - (yb[1] - xb[1]) * (zb[2] - zb[0]), Bb, Cb; if (Math.abs(Ab) < 1e-12) return false; Bb = ((zb[0] - xb[0]) * (zb[3] - zb[1]) - (zb[1] - xb[1]) * (zb[2] - zb[0])) / Ab; Cb = ((zb[0] - xb[0]) * (yb[1] - xb[1]) - (zb[1] - xb[1]) * (yb[0] - xb[0])) / Ab; return Bb >= 0 && Bb <= 1 && Cb >= 0 && Cb <= 1; }
function lb(xb) { var yb = 1e9; Ra.forEach(function (zb, Ab) { var Bb = Ra[(Ab + 1) % Ra.length], Cb = Bb[0] - zb[0], Db = Bb[1] - zb[1], Eb = Cb * Cb + Db * Db, Fb = Eb ? Math.max(0, Math.min(1, ((xb[0] - zb[0]) * Cb + (xb[1] - zb[1]) * Db) / Eb)) : 0; yb = Math.min(yb, Math.hypot(xb[0] - zb[0] - Fb * Cb, xb[1] - zb[1] - Fb * Db)); }); return yb; }
var mb = null, nb = Ra.length > 2 ? Pa.bbox(Ra) : null, ob = [Na, Na * 0.9, Math.max(1.8, Na * 0.82)], pb;
for (pb = 0; pb < ob.length && !mb; pb++) {
var qb = K(Ma, ob[pb]) + 0.4, rb = ob[pb] * 1.1;
for (ab = nb[1] + rb / 2; ab <= nb[3] - rb / 2; ab += 0.6) for ($a = nb[0] + qb / 2; $a <= nb[2] - qb / 2; $a += 0.6) {
var sb = [$a - qb / 2, ab - rb / 2, $a + qb / 2, ab + rb / 2];
if (mb && Math.hypot($a - Ta[0], ab - Ta[1]) >= mb.d) continue;
if (![[sb[0], sb[1]], [sb[2], sb[1]], [sb[0], sb[3]], [sb[2], sb[3]]].every(function (xb) { return Pa.pontoEmPol(xb, Ra); })) continue;
if (!jb(sb, 0.4) || !hb(gb, ib(sb, 0.4)) || ta(Ja, Oa.paredes, sb)) continue;
mb = { x: $a, y: ab, d: Math.hypot($a - Ta[0], ab - Ta[1]), h: ob[pb], b: sb };
}
}
if (mb) { if (!hb(fb, mb.b)) ia(Ia, [mb.b[0] - 0.1, mb.b[1] - 0.1, mb.b[2] + 0.1, mb.b[3] + 0.1]); Ia.texto(mb.x, mb.y + mb.h * 0.36, Ma, mb.h, { al: "C" }); return true; }
[true, false].forEach(function (xb) {
if (Xa.length) return;
for (ab = Sa[1] + 0.8; ab < Sa[3]; ab += 1.1) for ($a = Sa[0] + 0.8; $a < Sa[2]; $a += 1.1) {
var yb = [$a - 0.6, ab - 0.6, $a + 0.6, ab + 0.6];
if (Pa.pontoEmPol([$a, ab], Ra) && lb([$a, ab]) >= 0.9 && jb(yb, 0.2) && hb(gb, yb) && (!xb || hb(fb, yb))) Xa.push([$a, ab]);
}
});
if (!Xa.length) return false;
var tb = g(La).filter(function (xb) { return xb !== Ka && g(xb.pts).length > 2; }).map(function (xb) { return xb.pts.map(function (yb) { return Ja.Pp(yb); }); });
for (ab = Math.max(cb[1], Ta[1] - Wa) + Va / 2; ab <= Math.min(cb[3], Ta[1] + Wa) - Va / 2; ab += 1.5) for ($a = Math.max(cb[0], Ta[0] - Wa) + Ua / 2; $a <= Math.min(cb[2], Ta[0] + Wa) - Ua / 2; $a += 1.5) Ya.push([$a, ab, Math.hypot($a - Ta[0], ab - Ta[1])]);
Ya.sort(function (xb, yb) { return xb[2] - yb[2]; });
var ub = Xa.reduce(function (xb, yb) { return Math.max(xb, Math.hypot(yb[0] - Ta[0], yb[1] - Ta[1])); }, 0);
function vb(xb, yb) {
for (bb = 0; bb < Ya.length && yb > 0 && Ya[bb][2] - ub - Ua / 2 - 1 <= _a; bb++) {
var zb = Ya[bb], Ab = [zb[0] - Ua / 2, zb[1] - Va / 2, zb[0] + Ua / 2, zb[1] + Va / 2];
if (!jb(Ab, 0.6) || !hb(gb, ib(Ab, 0.5)) || !hb(fb, ib(Ab, 0.5)) || ta(Ja, Oa.paredes, Ab)) continue;
yb--;
var Bb = tb.some(function (Cb) { return Pa.pontoEmPol([zb[0], zb[1]], Cb) || Pa.pontoEmPol([Ab[0], zb[1]], Cb) || Pa.pontoEmPol([Ab[2], zb[1]], Cb); }) ? 30 : 0;
[[Ab[0] - 0.7, zb[1]], [Ab[2] + 0.7, zb[1]], [zb[0], Ab[1] - 0.5], [zb[0], Ab[3] + 0.5]].forEach(function (Cb, Db) {
Xa.map(function (Eb) { return { q: Eb, d: Math.hypot(Eb[0] - Cb[0], Eb[1] - Cb[1]) + Bb + (Db > 1 ? 1.5 : 0) }; }).sort(function (Eb, Fb) { return Eb.d - Fb.d; }).slice(0, xb).forEach(function (Eb) {
if (Eb.d >= _a) return;
if (eb.some(function (Gb) { return !!Qa.dentroCaixa([Cb[0], Cb[1], Eb.q[0], Eb.q[1]], [Gb[0] - 0.3, Gb[1] - 0.3, Gb[2] + 0.3, Gb[3] + 0.3]); })) return;
var Fb = Eb.d + 6 * gb.filter(function (Gb) { return kb(Cb, Eb.q, Gb); }).length + 0.3 * Math.min(12, fb.filter(function (Gb) { return kb(Cb, Eb.q, Gb); }).length);
if (Fb < _a) { _a = Fb; Za = { c: zb, de: Cb, ate: Eb.q }; }
});
});
}
}
vb(5, Infinity);
if (!Za) vb(60, 600);
if (!Za) return false;
var wb = []; for (bb = 0; bb < 8; bb++) wb.push([Za.ate[0] + 0.45 * Math.cos(bb * Math.PI / 4), Za.ate[1] + 0.45 * Math.sin(bb * Math.PI / 4)]);
Ia.linha(Za.de[0], Za.de[1], Za.ate[0], Za.ate[1], "ARQ-LIDER"); Ia.cheio(wb, "#000", ' data-cam="ARQ-LIDER"');
Ia.texto(Za.c[0], Za.c[1] - Va / 2 + Na * 0.98, Ma, Na, { al: "C" });
(Ia._guias = Ia._guias || []).push([Za.de[0], Za.de[1], Za.ate[0], Za.ate[1]]);
return true;
}
function oa(Ia) {
var Ja = Ia.length / 2, Ka = -1, La; for (La = 0; La < Ia.length; La++) if (Ia.charAt(La) === " " && (Ka < 0 || Math.abs(La - Ja) < Math.abs(Ka - Ja))) Ka = La;
return Ka > 0 ? [Ia.slice(0, Ka), Ia.slice(Ka + 1)] : null;
}
function pa(Ia, Ja) {
var Ka = Ia._ocup, La = Ia.sg, Ma = Ia.sgc; Ia._ocup = null; Ia.sg = []; Ia.sgc = []; Ia._obstN = -1;
La.forEach(function (Na, Oa) { if (/COTA|NIVEL/.test(Ma[Oa] || "")) { Ia.sg.push(Na); Ia.sgc.push(Ma[Oa]); } });
try { return Ja(); } finally { Ia._ocup = Ka; Ia.sg = La; Ia.sgc = Ma; Ia._obstN = -1; }
}
function qa(Ia, Ja, Ka, La, Ma) {
Ma = Ma || {};
var Na = Ja.P(Ka.cx, Ka.cz), Oa = Ka.bbox || d().bbox(Ka.pts), Pa = Ja.P(Oa[0], Oa[1]), Qa = Ja.P(Oa[2], Oa[3]);
var Ra = [Pa[0] + 0.5, Pa[1] + 0.5, Qa[0] - 0.5, Qa[1] - 0.5], Sa = g(Ka.pts).length > 2 ? Ka.pts.map(function (_a) { return Ja.Pp(_a); }) : null, Ta = [];
La.forEach(function (_a) {
var $a = _a.filter(function (bb) { return !!bb; }), ab = $a.length && $a[0].h ? oa($a[0].t) : null;
Ta.push($a); if (ab) Ta.push([{ t: ab[0], h: $a[0].h, cor: $a[0].cor }, { t: ab[1], h: $a[0].h, cor: $a[0].cor }].concat($a.slice(1)));
});
var Ua = Ia._moveis ? L(Ia, Na, null, Ra, { jogos: Ta.filter(function (_a) { return _a.length > 1 && !(_a.length === 2 && _a[1].h); }), foraDe: Ia._moveis, traco: true, h: 2.4, poli: Sa, fundo: Ma.fundo }) : null;
if (!Ua) Ua = L(Ia, Na, null, Ra, { jogos: Ta, traco: true, h: 2.4, poli: Sa, fundo: Ma.fundo });
if (Ua || !Sa) return Ua;
var Va = Ia._ocup, Wa = Ia.sg, Xa = Ia.sgc, Ya = [], Za = [];
Wa.forEach(function (_a, $a) { if (/ARCO|PAREDE/.test(Xa[$a] || "")) { Ya.push(_a); Za.push(Xa[$a]); } });
Ia._ocup = null; Ia.sg = Ya; Ia.sgc = Za; Ia._obstN = -1;
try {
Ua = L(Ia, Na, null, Ra, { jogos: Ta, traco: true, h: 2.4, poli: Sa, fundo: true, fatores: [1, 0.9, 0.8, 0.7, 0.62] });
if (!Ua) { Ia.sg = []; Ia.sgc = []; Ia._obstN = -1; Ua = L(Ia, Na, null, Ra, { jogos: Ta, traco: true, h: 2.4, poli: Sa, fundo: true, fatores: [1, 0.9, 0.8, 0.7] }); }
} finally { Ia._ocup = Va; Ia.sg = Wa; Ia.sgc = Xa; Ia._obstN = -1; }
return Ua;
}
function ra(Ia) { return i(Ia, 0) > 0 ? "PD " + H(i(Ia, 0), 2) : ""; }
function sa(Ia, Ja, Ka, La) {
La = La || {};
var Ma = [];
Ka.forEach(function (Na) {
var Oa = Ja.P(Na.cx, Na.cz), Pa = Na.bbox || d().bbox(Na.pts), Qa = Ja.P(Pa[0], Pa[1]), Ra = Ja.P(Pa[2], Pa[3]);
var Sa = [Qa[0] + 0.5, Qa[1] + 0.5, Ra[0] - 0.5, Ra[1] - 0.5];
var Ta = { t: h(Na.nome).toUpperCase(), h: r.hLetra.rotulo }, Ua = { t: "A = " + H(Na.area, 2) + " m²" }, Va = { t: "Piso: " + Na.piso }, Wa = { t: "PD = " + H(Na.pe, 2) + " m" };
var Xa = [];
if (m.grafico) {
Ua.t = H(Na.area, 2) + " m²"; Wa.t = ra(Na.pe);
if (La.completo && Wa.t) Xa.push([Ta, { t: Ua.t + "   " + Wa.t }]);
}
if (La.completo) Xa.push([Ta, Ua, Na.piso && !m.grafico ? Va : null, Wa.t ? Wa : null]);
Xa.push([Ta, Ua]);
Xa.push([Ta]);
Xa = Xa.map(function (Za) { return Za.filter(function (_a) { return !!_a; }); });
var Ya = m.grafico ? qa(Ia, Ja, Na, Xa) : L(Ia, Oa, null, Sa, { jogos: Xa, h: 2.4 });
if (!Ya && La.guia) Ya = na(Ia, Ja, Na, Ka, h(Na.nome).toUpperCase(), 2.2, La.guia);
if (!Ya && La.forcar !== false) Ya = ja(Ia, Oa, h(Na.nome).toUpperCase(), 2.4, g(Na.pts).map(function (Za) { return Ja.Pp(Za); }));
if (!Ya) Ma.push(Na.nome);
});
return Ma;
}
function ta(Ia, Ja, Ka, La) {
var Ma = d();
return g(Ja).some(function (Na) {
var Oa = g(Na && Na.pts); if (Oa.length < 3) return false;
var Pa = Oa.map(function (Ta) { return Ia.Pp(Ta); }), Qa = Ma.bbox(Pa); if (!Qa || !ka(Qa, Ka, 0)) return false;
for (var Ra = Ka[1]; Ra <= Ka[3] + 1e-6; Ra += (Ka[3] - Ka[1]) / 2) for (var Sa = Ka[0]; Sa <= Ka[2] + 1e-6; Sa += 1) if (Ma.pontoEmPol([Sa, Ra], Pa) !== !!La) return !La;
return !!La;
});
}
function ua(Ia, Ja, Ka, La, Ma, Na, Oa, Pa, Qa) {
var Ra = Ja.P(Ka.x, Ka.z), Sa = Ja.P(Ka.x + Oa[0], Ka.z + Oa[1])[0] < Ra[0] ? -1 : 1, Ta = La.espessura / 2 * Ja.k + Ma / 2 + 1.1, Ua = Math.max(i(Ka.largura, 1) * Ja.k / 2 + Na * 2.7, Na * 4);
var Va = Object.keys(Pa).map(function (fb) { return Pa[fb]; }), Wa = [], Xa = null, Ya, Za, _a, $a, ab;
for (Ya = 1; Ya >= -1; Ya -= 2) for (Za = 0; Za <= 20; Za += 2.5) for (_a = 0; _a <= Ua + 1e-6; _a += Na * 0.9) for ($a = _a ? -1 : 1; $a <= 1; $a += 2) {
var bb = [Ra[0] + Sa * Ya * (Ta + Za), Ra[1] + $a * _a], cb = [bb[0] - Ma / 2, bb[1] - Na * 0.5, bb[0] + Ma / 2, bb[1] + Na * 0.5];
Wa.push({ c: bb, b: cb, preco: (ta(Ja, Qa.ambientes, cb, true) ? 0 : 1.5) + Za * 0.3 + _a * 0.1 + (Ya < 0 ? 0.05 : 0) });
}
Wa.sort(function (fb, gb) { return fb.preco - gb.preco; });
for (ab = 0; ab < Wa.length && !(Xa && Wa[ab].preco >= Xa.total); ab++) {
var db = Wa[ab];
if (g(Ia.tb).some(function (fb) { return ka(fb, db.b, 0.1); }) || ta(Ja, Va, db.b)) continue;
var eb = Ia.livre(db.b, 0.25) ? 0 : g(Ia._obst).filter(function (fb) { return !!c().dentroCaixa(fb, db.b); }).length || 1;
if (eb && Qa.forcar === false) continue;
if (!Xa || db.preco + eb * 8 < Xa.total) Xa = { total: db.preco + eb * 8, c: db.c, b: db.b, corta: eb };
}
if (!Xa) return false;
if (Xa.corta) ia(Ia, [Xa.b[0] - 0.2, Xa.b[1] - 0.1, Xa.b[2] + 0.2, Xa.b[3] + 0.1]);
Ia.texto(Xa.c[0], Xa.c[1], Ka.cod, Na, { al: "C", meio: true });
return true;
}
function va(Ia, Ja, Ka, La) {
var Ma = 1.8, Na = 3.2, Oa = [], Pa = Object.keys(La).map(function (Qa) { return La[Qa]; });
Ka.forEach(function (Qa) {
var Ra = La[Qa.parede]; if (!Ra || !Qa.cod) return;
var Sa = i(Qa.rotY, Ra.rotY), Ta = [Math.sin(Sa), Math.cos(Sa)], Ua = [Math.cos(Sa), -Math.sin(Sa)], Va = Math.max(5.2, K(Qa.cod, Ma) + 2), Wa = Ja.P(Qa.x, Qa.z);
var Xa = Qa.tipo === "porta" && !/correr/i.test(h(Qa.famId)) && Qa.abreFora ? -1 : 1, Ya = Math.abs(Ta[0]) > 0.7, Za = Ra.espessura / 2 * Ja.k + (Ya ? Va : Na) / 2 + 0.9, _a = [], $a = null, ab;
[0, 1.6, 3.2, 5.2, 7.5].forEach(function (hb) { [1, -1].forEach(function (ib) { [0, 1, -1, 2, -2, 3, -3].forEach(function (jb) {
_a.push({ g: Za + hb, s: ib, t: jb * (Ya ? Na : Va) * 0.6, p: hb + Math.abs(jb) * 1.1 + (ib > 0 ? 0 : 0.8) });
}); }); });
_a.sort(function (hb, ib) { return hb.p - ib.p; });
for (ab = 0; ab < 2 && !$a; ab++) for (var bb = 0; bb < _a.length && !$a; bb++) {
var cb = _a[bb], db = Wa[0] + Ta[0] * Xa * cb.s * cb.g + Ua[0] * cb.t, eb = Wa[1] + Ta[1] * Xa * cb.s * cb.g + Ua[1] * cb.t, fb = [db - Va / 2, eb - Na / 2, db + Va / 2, eb + Na / 2];
if (g(Ia.tb).some(function (hb) { return ka(hb, fb, 0.3); }) || ta(Ja, Pa, fb)) continue;
if (!ab && !Ia.livre(fb, 0.2)) continue;
$a = [db, eb, fb];
}
if (!$a) { Oa.push(Qa.cod); return; }
var gb = Na / 2;
Ia.add('<rect x="' + j($a[2][0]) + '" y="' + j($a[2][1]) + '" width="' + j(Va) + '" height="' + j(Na) + '" rx="' + j(gb) + '" ry="' + j(gb) + '" fill="#fff" stroke="' + m.CORES.preto + '" stroke-width="0.13" data-cam="ARQ-SIMBOLO"/>');
Ia.texto($a[0], $a[1], Qa.cod, Ma, { al: "C", meio: true });
});
return Oa;
}
function wa(Ia, Ja, Ka, La, Ma) {
if (Ma && Ma.placa) return va(Ia, Ja, Ka, La);
var Na = r.hLetra.vao, Oa = [], Pa = !!(Ma && Ma.medidas);
Ka.forEach(function (Qa) {
var Ra = La[Qa.parede]; if (!Ra) return;
var Sa = Qa.cod; if (Pa) { var Ta = function (ib) { return (Math.round(ib * 100) / 100).toFixed(2).replace(".", ","); }; var Ua = {}; Object.keys(Qa).forEach(function (ib) { Ua[ib] = Qa[ib]; }); var Va = Qa.folha || Qa; Ua.cod = Qa.cod + " " + Ta(Va.largura) + "x" + Ta(Va.altura) + (Qa.tipo === "janela" ? "/" + Ta(Qa.peitoril) : ""); Qa = Ua; } void Sa;
var Wa = i(Qa.rotY, Ra.rotY), Xa = [Math.sin(Wa), Math.cos(Wa)], Ya = Ra.espessura / 2 + (Na * 0.9 + 1.3) / Ja.k, Za = K(Qa.cod, Na);
var _a = [1, -1, 2, -2].concat(Pa ? [3, -3, 4, -4] : []).map(function (ib) { var jb = Math.abs(ib) === 2 ? 1.9 : (Math.abs(ib) === 3 ? 3.0 : (Math.abs(ib) === 4 ? 4.2 : 1)); return Ja.P(Qa.x + Xa[0] * Ya * jb * (ib > 0 ? 1 : -1), Qa.z + Xa[1] * Ya * jb * (ib > 0 ? 1 : -1)); });
if (Pa && Math.abs(Ja.P(Qa.x + Xa[0], Qa.z + Xa[1])[0] - Ja.P(Qa.x, Qa.z)[0]) / Ja.k > 0.7) { if (!ua(Ia, Ja, Qa, Ra, Za, Na, Xa, La, Ma)) Oa.push(Qa.cod); return; }
var $a = false;
for (var ab = 0; ab < _a.length && !$a; ab++) {
var bb = _a[ab];
if (Ia.livre([bb[0] - Za / 2, bb[1] - Na * 0.5, bb[0] + Za / 2, bb[1] + Na * 0.5], 0.25)) { Ia.texto(bb[0], bb[1], Qa.cod, Na, { al: "C", meio: true }); $a = true; }
}
if (!$a && !(Ma && Ma.forcar === false)) {
var cb = [1, -1, 1.5, -1.5, 2.2, -2.2, 3, -3], db = [0, 1, -1, 2, -2], eb = [];
cb.forEach(function (ib) { db.forEach(function (jb) { eb.push([ib, jb]); }); });
for (var fb = 0; fb < eb.length && !$a; fb++) {
var gb = Ja.P(Qa.x + Xa[0] * Ya * eb[fb][0] + Math.cos(Wa) * Za / Ja.k * 0.55 * eb[fb][1], Qa.z + Xa[1] * Ya * eb[fb][0] - Math.sin(Wa) * Za / Ja.k * 0.55 * eb[fb][1]), hb = [gb[0] - Za / 2, gb[1] - Na * 0.5, gb[0] + Za / 2, gb[1] + Na * 0.5];
if (g(Ia.tb).some(function (ib) { return ka(ib, hb, 0.1); })) continue;
ia(Ia, [hb[0] - 0.2, hb[1] - 0.1, hb[2] + 0.2, hb[3] + 0.1]);
Ia.texto(gb[0], gb[1], Qa.cod, Na, { al: "C", meio: true }); $a = true;
}
}
if (!$a) Oa.push(Qa.cod);
});
return Oa;
}
function xa(Ia, Ja, Ka, La, Ma) {
Ma = Ma || 7;
var Na = (La || 0) * Math.PI / 180, Oa = -Math.sin(Na), Pa = -Math.cos(Na), Qa = -Pa, Ra = Oa;
Ia.circ(Ja, Ka, Ma, "ARQ-SIMBOLO");
Ia.cheio([[Ja + Oa * Ma * 1.35, Ka + Pa * Ma * 1.35], [Ja + Qa * Ma * 0.38, Ka + Ra * Ma * 0.38], [Ja - Qa * Ma * 0.38, Ka - Ra * Ma * 0.38]], "#000");
Ia.linha(Ja - Oa * Ma, Ka - Pa * Ma, Ja + Oa * Ma * 0.2, Ka + Pa * Ma * 0.2, "ARQ-SIMBOLO");
Ia.texto(Ja + Oa * Ma * 1.35 + Oa * 1.0, Ka + Pa * Ma * 1.35 + Pa * 1.0 + (Pa < -0.5 ? -0.8 : 0.9), "N", 3.4, { al: "C", meio: true });
}
function ya(Ia, Ja, Ka, La, Ma) {
var Na = Ma / 5, Oa = 1.6;
for (var Pa = 0; Pa < 5; Pa++) {
var Qa = Ja + Pa * Na * La;
Ia.ret(Qa, Ka, Na * La, Oa, "ARQ-SIMBOLO");
if (Pa % 2 === 0) Ia.add('<rect x="' + j(Qa) + '" y="' + j(Ka) + '" width="' + j(Na * La) + '" height="' + j(Oa) + '" fill="#000" stroke="none"/>');
Ia.texto(Qa, Ka - 0.9, H(Pa * Na, Na % 1 ? 1 : 0), 2.1, { al: "C" });
}
Ia.texto(Ja + Ma * La, Ka - 0.9, H(Ma, 0) + " m", 2.1, { al: "C" });
}
function za(Ia, Ja, Ka, La, Ma, Na) {
if (m.visual && Na === "ARQ-EIXO" && !(m.visualCorte || m.visual).nivel.ver) return;
var Oa = Math.abs(Ka - Ma) < 0.01, Pa = Math.abs(Ja - La) < 0.01, Qa = 0.7, Ra = [];
if (!m.grafico || !(Oa || Pa)) { Ia.linha(Ja, Ka, La, Ma, Na); return; }
var Sa = Oa ? 0 : 1, Ta = Oa ? Ka : Ja, Ua = Oa ? Ja : Ka, Va = Oa ? La : Ma, Wa = Ua <= Va ? 1 : -1, Xa = Math.min(Ua, Va), Ya = Math.max(Ua, Va);
g(Ia.tb).forEach(function (bb) { if (bb[1 - Sa] - 0.2 < Ta && bb[3 - Sa] + 0.2 > Ta && bb[Sa + 2] + Qa > Xa && bb[Sa] - Qa < Ya) Ra.push([bb[Sa] - Qa, bb[Sa + 2] + Qa]); });
Ra.sort(function (bb, cb) { return bb[0] - cb[0]; });
var Za = Xa, _a = [];
Ra.forEach(function (bb) { if (bb[0] > Za) _a.push([Za, bb[0]]); Za = Math.max(Za, bb[1]); });
if (Za < Ya) _a.push([Za, Ya]);
if (Wa < 0) _a = _a.reverse().map(function (bb) { return [bb[1], bb[0]]; });
if (m.visual && (Na === "ARQ-EIXO" || Na === "ARQ-CORTE")) {
var $a = m.visualCorte || m.visual, ab = Na === "ARQ-EIXO" ? { w: $a.nivel.pena, c: $a.nivel.corLinha || $a.nivel.cor, tr: $a.nivel.traco } : { w: $a.secao.pena * 0.7, c: $a.secao.cor, tr: $a.secao.traco };
_a.forEach(function (bb) { var cb = Oa ? [bb[0], Ta, bb[1], Ta] : [Ta, bb[0], Ta, bb[1]]; Ia._cam = Na; Ia.traco([[cb[0], cb[1]], [cb[2], cb[3]]], false); Ia._cam = null; Ia.add(m._motorVisual().svgMm([{ l: cb, w: ab.w, c: ab.c, tr: ab.tr }], function (db, eb) { return [db, eb]; }, { cam: Na })); });
return;
}
_a.forEach(function (bb) { if (Oa) Ia.linha(bb[0], Ta, bb[1], Ta, Na); else Ia.linha(Ta, bb[0], Ta, bb[1], Na); });
}
function Aa(Ia, Ja, Ka, La, Ma) {
var Na = Ka[0] - Ja[0], Oa = Ka[1] - Ja[1], Pa = l(Na, Oa), Qa = Na / Pa, Ra = Oa / Pa, Sa = -Ra * Ma, Ta = Qa * Ma;
if (m.visual) {
var Ua = m.visual.secao, Va = m._motorVisual(); Ia._cam = "ARQ-CORTE"; Ia.traco([Ja, Ka], false); Ia._cam = null;
Ia.add(Va.svgMm([{ l: [0, 0, 1, 0], w: Ua.pena, c: Ua.cor, tr: Ua.traco }], function (Wa) { return Wa ? Ka : Ja; }, { cam: "ARQ-CORTE" }));
[[Ja, -1, "ini"], [Ka, 1, "fim"]].forEach(function (Wa) {
var Xa = Wa[0], Ya = Wa[1], Za = Ua.r, _a = [0, 6, 10, 14, 18], $a, ab = 0, bb = false;
for ($a = 0; $a < _a.length && !bb; $a++) { var cb = Xa[0] + Ya * Qa * (_a[$a] + Za) + Sa * Za * 0.3, db = Xa[1] + Ya * Ra * (_a[$a] + Za) + Ta * Za * 0.3; if (Ia.livre([cb - Za * 1.3, db - Za * 1.3, cb + Za * 1.3, db + Za * 1.3], 0.2)) { bb = true; ab = _a[$a]; } }
if (ab) Ia.add(Va.svgMm([{ l: [0, 0, 1, 0], w: Ua.pena, c: Ua.cor }], function (gb) { return [Xa[0] + Ya * Qa * ab * gb, Xa[1] + Ya * Ra * ab * gb]; }, { cam: "ARQ-CORTE" }));
Ia.mascaras = Ia.mascaras || []; var eb = Xa[0] + Ya * Qa * (ab + Za), fb = Xa[1] + Ya * Ra * (ab + Za); Ia.mascaras.push([eb - Za, fb - Za, eb + Za, fb + Za]);
Ia.pecas(Va.secao(m.visual, { letra: La }, Wa[2]), function (gb, hb) { return [Xa[0] + Ya * Qa * (ab + gb) + Sa * hb, Xa[1] + Ya * Ra * (ab + gb) + Ta * hb]; }, "ARQ-SIMBOLO");
});
return;
}
za(Ia, Ja[0], Ja[1], Ka[0], Ka[1], "ARQ-CORTE");
[Ja, Ka].forEach(function (Wa, Xa) {
var Ya = Xa === 0 ? -Qa : Qa, Za = Xa === 0 ? -Ra : Ra;
Ia.linha(Wa[0], Wa[1], Wa[0] + Sa * 4, Wa[1] + Ta * 4, "ARQ-PAREDE");
var _a = 2.6, $a = K(La + La, _a), ab = Math.max(3.4, $a / 2 + 0.9), bb = false, cb = [ab + 6, ab + 10, ab + 14, ab + 18], db = 0, eb = 0, fb;
for (fb = 0; fb < cb.length && !bb; fb++) {
db = Wa[0] + Ya * cb[fb]; eb = Wa[1] + Za * cb[fb];
if (Ia.livre([db - ab - 0.5, eb - ab - 0.5, db + ab + 0.5, eb + ab + 0.5], 0.3)) bb = true;
}
if (!bb) { db = Wa[0] + Ya * cb[0]; eb = Wa[1] + Za * cb[0]; }
Ia.linha(Wa[0], Wa[1], db - Ya * ab, eb - Za * ab, "ARQ-CORTE");
Ia.add('<circle cx="' + j(db) + '" cy="' + j(eb) + '" r="' + j(ab) + '" fill="#fff" stroke="none"/>');
if (m.grafico) (Ia.mascaras = Ia.mascaras || []).push([db - ab, eb - ab, db + ab, eb + ab]);
Ia.circ(db, eb, ab, "ARQ-SIMBOLO");
Ia.texto(db, eb + _a * 0.36, La + La, _a, { al: "C" });
var gb = db + Sa * (ab + 0.2), hb = eb + Ta * (ab + 0.2), ib = db + Sa * (ab + 3.6), jb = eb + Ta * (ab + 3.6), kb = 1.5;
Ia.cheio([[ib, jb], [gb - Ta * kb, hb + Sa * kb], [gb + Ta * kb, hb - Sa * kb]], "#000", ' data-cam="ARQ-SIMBOLO"');
});
}
function Ba(Ia, Ja, Ka, La) {
var Ma = g(Ka.cands).length ? Ka.cands : [Ka.coord], Na = Ma[0];
for (var Oa = 0; Oa < Ma.length; Oa++) {
var Pa = Ka.pu0 != null ? Ka.pu0 : Ka.u0, Qa = Ka.pu1 != null ? Ka.pu1 : Ka.u1, Ra = Ma[Oa], Sa = Ka.eixo === "x" ? Ja.P(Pa - La, Ra) : Ja.P(Ra, Pa - La), Ta = Ka.eixo === "x" ? Ja.P(Qa + La, Ra) : Ja.P(Ra, Qa + La);
var Ua = (Ta[0] - Sa[0]), Va = (Ta[1] - Sa[1]), Wa = l(Ua, Va), Xa = Va / Wa, Ya = -Ua / Wa;
if (!Ia.cortaTexto(Sa[0], Sa[1], Ta[0], Ta[1]) && !Ia.cortaTexto(Sa[0], Sa[1], Sa[0] + Xa * 22, Sa[1] + Ya * 22) && !Ia.cortaTexto(Ta[0], Ta[1], Ta[0] + Xa * 22, Ta[1] + Ya * 22)) { Na = Ra; break; }
}
return Na;
}
function Ca(Ia, Ja, Ka) {
var La = Ja.coluna, Ma = Ja.carimbo, Na = La.x + 4, Oa = La.w - 7, Pa = Ma.y - 3, Qa = La.y + 4, Ra = Ia.E.T, Sa = m.TEXTOS.legenda;
var Ta = [Sa, Sa * 0.92, Sa * 0.84, Sa * 0.76, Sa * 0.68].filter(function (bb) { return bb >= Ra.minimo - 1e-9; }), Ua = null, Va = true;
if (Ta[Ta.length - 1] > Ra.minimo + 1e-9) Ta.push(Ra.minimo);
var Wa = m.TEXTOS.legenda_titulo, Xa = m.LEGENDAS.demolir_construir;
function Ya(bb) { return m.maiusc((bb && typeof bb === "object") ? bb.t : bb); }
function Za(bb) {
var cb = 0;
Ka.forEach(function (db) {
if (db.quadro) { cb += Xa.linha_titulo + g(db.quadro.itens).length * Xa.linha + Xa.obs_abaixo + Sa * 0.76 + 0.8 + 3.5; return; }
cb += Wa * 0.76 + Wa * 0.55 + 1.5;
g(db.itens).forEach(function (eb, fb) {
var gb = db.numerar ? (fb + 1) + "- " : "- ", hb = m.largTexto(gb, bb);
cb += m.quebrar(Ya(eb), bb, Oa - hb).length * bb * 1.42 + 0.7;
});
cb += 3.5;
});
return cb;
}
for (var _a = 0; _a < Ta.length; _a++) { if (Za(Ta[_a]) <= Pa - Qa) { Ua = Ta[_a]; break; } }
if (!Ua) { Ua = Ta[Ta.length - 1]; Va = false; }
var $a = Ua, ab = Pa - Za($a);
Ia.linha(La.x, La.y, La.x, Ma.y, "ARQ-MOLDURA");
Ka.forEach(function (bb) {
if (bb.quadro) {
var cb = m.quadroLegendas(Ia, Na, ab, Math.min(Xa.largura, Oa), bb.quadro.itens, {});
ab += cb.h + 3.5; return;
}
Ia.texto(Na, ab + Wa * 0.76, m.maiusc(bb.titulo), Wa);
ab += Wa * 0.76 + Wa * 0.55 + 1.5;
g(bb.itens).forEach(function (db, eb) {
var fb = (db && typeof db === "object") ? db : { t: h(db) }, gb = bb.numerar ? (eb + 1) + "- " : "- ", hb = m.largTexto(gb, $a);
var ib = m.quebrar(m.maiusc(fb.t), $a, Oa - hb);
Ia.texto(Na, ab + $a * 0.76, gb, $a, { cor: fb.cor });
ib.forEach(function (jb) { Ia.texto(Na + hb, ab + $a * 0.76, jb, $a, { cor: fb.cor }); ab += $a * 1.42; });
ab += 0.7;
});
ab += 3.5;
});
return Va;
}
function Da(Ia, Ja, Ka) {
var La = [Ja[0], Ja[1]], Ma = [Ja[2], Ja[3]];
if (Ia.pontoEmPol(La, Ka) || Ia.pontoEmPol(Ma, Ka)) return true;
for (var Na = 0; Na < 4; Na++) if (Ia.interSegSeg(La, Ma, Ka[Na], Ka[(Na + 1) % 4])) return true;
return false;
}
function Ea(Ia) { var Ja = Ia.map(function (La) { return La[0]; }), Ka = Ia.map(function (La) { return La[1]; }); return [Math.min.apply(null, Ja), Math.min.apply(null, Ka), Math.max.apply(null, Ja), Math.max.apply(null, Ka)]; }
function Fa(Ia, Ja) {
var Ka = [(Ia[0][0] + Ia[1][0] + Ia[2][0] + Ia[3][0]) / 4, (Ia[0][1] + Ia[1][1] + Ia[2][1] + Ia[3][1]) / 4];
return Ia.map(function (La) { var Ma = La[0] - Ka[0], Na = La[1] - Ka[1], Oa = l(Ma, Na) || 1; return [La[0] - Ma / Oa * Ja, La[1] - Na / Oa * Ja]; });
}
function Ga(Ia, Ja, Ka) {
var La = d(), Ma = c(), Na = { textoTexto: [], textoLinha: [], foraJanela: [], n: { textos: g(Ia.caixas).length, segmentos: Ia.sg.length } };
var Oa = g(Ia.caixas), Pa = Ka || null;
Na.textoTexto = Ma.sobreposicoes(Oa, 0.15).map(function (Ra) { return Ra[0] + " × " + Ra[1]; });
var Qa = [];
Ia.sg.forEach(function (Ra, Sa) { var Ta = Ia.sgc[Sa] || "ARQ-SIMBOLO"; if (!v.test(Ta)) Qa.push({ s: Ra, cam: Ta }); });
Oa.forEach(function (Ra) {
var Sa = Fa(Ra.p, 0.12), Ta = Ea(Sa);
if (g(Ia.mascaras).some(function (Xa) { var Ya = (Ta[0] + Ta[2]) / 2, Za = (Ta[1] + Ta[3]) / 2; return Ya >= Xa[0] - 0.6 && Ya <= Xa[2] + 0.6 && Za >= Xa[1] - 0.6 && Za <= Xa[3] + 0.6; })) { if (Ja && (Ta[0] < Ja[0] - 0.01 || Ta[1] < Ja[1] - 0.01 || Ta[2] > Ja[2] + 0.01 || Ta[3] > Ja[3] + 0.01)) Na.foraJanela.push(Ra.s); return; }
for (var Ua = 0; Ua < Qa.length; Ua++) {
var Va = Qa[Ua], Wa = Va.s;
if (Math.max(Wa[0], Wa[2]) < Ta[0] || Math.min(Wa[0], Wa[2]) > Ta[2] || Math.max(Wa[1], Wa[3]) < Ta[1] || Math.min(Wa[1], Wa[3]) > Ta[3]) continue;
if (Da(La, Wa, Sa)) { if (!Pa || !Pa(Ra, Va)) { Na.textoLinha.push(Ra.s + " × " + Va.cam); (Na.detalhe = Na.detalhe || []).push({ t: Ra.s, cam: Va.cam, seg: Va.s, box: Ta }); } break; }
}
if (Ja && (Ta[0] < Ja[0] - 0.01 || Ta[1] < Ja[1] - 0.01 || Ta[2] > Ja[2] + 0.01 || Ta[3] > Ja[3] + 0.01)) Na.foraJanela.push(Ra.s);
});
Na.total = Na.textoTexto.length + Na.textoLinha.length + Na.foraJanela.length;
return Na;
}
var Ha = { K: r, ligarGrafico: t, calado: A, ocupar: y, estilo: u, novo: w, atr: B, pts: C, fundoPol: D, mapa: E, polyPapel: F, br: H, cotaTxt: I, cm1: I, escalaCota: da, titulo: G, nivelTxt: J, esc: k, n: j,
rotuloBloco: L, pdTxt: ra, rotuloNoAmbiente: qa, soTextos: pa, paredesPlanta: V, cortarParedesNosVaos: P, cortarVaos: true, cotasDivisas: ga, niveisAmbientes: ha, rotuloLivre: ja, mascara: ia, emendarParedes: O, rotulosMuros: W, pilaresPlanta: X, vaosPlanta: Z, moveisPlanta: _, cotasExternas: fa, cotasInternas: ma,
rotulosAmbientes: sa, etiquetasVaos: wa, norte: xa, escalaGrafica: ya, marcaCorte: Aa, linhaVazada: za, escolherLinhaCorte: Ba, colunaNotas: Ca, conferir: Ga,
estiloParede: N, conv: n, S: m, CAM_SEM_OBSTACULO: v, largTexto: K };
a.ArqDesenho = Ha;
if (typeof module !== "undefined" && module.exports) module.exports = Ha;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
