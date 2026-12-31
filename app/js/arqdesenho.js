/*RA:38b89edc9ef025bb38b3434c4cbab1a6:981cdd12fee155986ced5035bc172af7*/
(function (a) {
"use strict";
function b(Ha, Ia) {
if (a[Ha]) return a[Ha];
if (typeof require === "function") { try { return require(Ia); } catch (Ja) { } }
return null;
}
function c() { return b("AcoPranchas", "./acopranchas.js"); }
function d() { return b("ArqGeo", "./arqgeo.js"); }
function e() { return b("ArqEstilo", "./arqestilo.js"); }
function f() { return b("BimPlanta", "./bimplanta.js"); }
function g(Ha) { return Array.isArray(Ha) ? Ha : []; }
function h(Ha) { return Ha == null ? "" : String(Ha); }
function i(Ha, Ia) { var Ja = Number(Ha); return Ha != null && Ha !== "" && isFinite(Ja) ? Ja : Ia; }
function j(Ha) { return (typeof Ha === "number" && isFinite(Ha)) ? String(Math.round(Ha * 1000) / 1000) : "NaN"; }
function k(Ha) { return h(Ha).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function l(Ha, Ia) { return Math.sqrt(Ha * Ha + Ia * Ia); }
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
var Ha = r.pena, Ia = !!m.grafico;
Ha.corte = p.parede_cortada.mm; Ha.vista = p.vista.mm; Ha.fina = o.marcenaria_em_vista; Ha.cota = o.linha_de_cota; Ha.hachura = o.hachura; Ha.titulo = o.sublinhado_titulo; Ha.moldura = o.moldura_da_folha;
Ha.movel = o.mobiliario_em_planta; Ha.leader = o.leader_de_nota; Ha.luminaria = o.simbolo_luminotecnico;
r.cinzaLouca = Ia ? "#5f656c" : m.CORES.preto; r.cinzaMovel = Ia ? "#7d838a" : m.CORES.preto; r.pocheEscuro = q(p.parede_cortada.poche); r.tracoEixo = p.chamada.traco;
}
function t(Ha) { var Ia = m.ligarGrafico(Ha); s(); return Ia; }
function u(Ha) {
var Ia = c(), Ja = Ia.estilo(Ha), Ka = n(), La = m.CORES.preto, Ma = Ka.existente.cor, Na = !!m.grafico;
function Oa(Pa, Qa, Ra, Sa) { Ja.camadas[Pa] = { mm: Qa, dash: Sa || null, cor: Ra || La }; }
Oa("ARQ-PAREDE", r.pena.corte, La); Oa("ARQ-PAREDE-EXISTENTE", r.pena.corte, Ma);
Oa("ARQ-PAREDE-NOVO", r.pena.corte, La); Oa("ARQ-PAREDE-DEMOLIDO", r.pena.corte, La, Ka.demolido.tracejado);
Oa("ARQ-BATENTE", o.bancada_e_batente, La); Oa("ARQ-BATENTE-EXISTENTE", o.bancada_e_batente, Ma); Oa("ARQ-BATENTE-NOVO", o.bancada_e_batente, Ka.novo.cor); Oa("ARQ-BATENTE-DEMOLIDO", o.bancada_e_batente, La, m.TRACEJADO);
Oa("ARQ-VAO", r.pena.vista, La); Oa("ARQ-VAO-EXISTENTE", r.pena.vista, Ma); Oa("ARQ-VAO-NOVO", r.pena.vista, Ka.novo.cor); Oa("ARQ-VAO-DEMOLIDO", r.pena.vista, La, m.TRACEJADO);
Oa("ARQ-ARCO", r.pena.cota, La); Oa("ARQ-ARCO-NOVO", r.pena.cota, Ka.novo.cor); Oa("ARQ-ARCO-DEMOLIDO", r.pena.cota, La, m.TRACEJADO);
Oa("ARQ-MOVEL", r.pena.movel, r.cinzaMovel); Oa("ARQ-LOUCA", r.pena.movel, r.cinzaLouca);
Oa("ARQ-HACHURA", r.pena.hachura, "#9a9a9a"); Oa("ARQ-HACHURA-NOVO", r.pena.hachura, Ka.novo.cor); Oa("ARQ-HACHURA-EXISTENTE", r.pena.hachura, "#666");
Oa("ARQ-DIVISA", r.pena.divisa, La, r.tracoEixo); Oa("ARQ-EIXO", r.pena.cota, La, r.tracoEixo); Oa("ARQ-OCULTA", p.vista.mm, La, r.tracoOculta);
Oa("ARQ-TELHADO", r.pena.telhado, La); Oa("ARQ-CUMEEIRA", r.pena.cumeeira, La); Oa("ARQ-ESPIGAO", 0.35, La); Oa("ARQ-BEIRAL", p.vista.mm, La, r.tracoOculta);
Oa("ARQ-CORTE", p.chamada.mm, q(p.chamada.cor), p.chamada.traco); Oa("ARQ-NIVEL", r.pena.fina, La); Oa("ARQ-CONTEXTO", r.pena.cota, "#8a8a8a"); Oa("ARQ-FINA", r.pena.fina, La);
Oa("ARQ-PISO", p.revestimento.mm, q(p.revestimento.cor)); Oa("ARQ-PISO-RECORTE", p.revestimento.mm, Na ? "#3a3f45" : "#c00000"); Oa("ARQ-LIDER", r.pena.leader, La); Oa("ARQ-SIMBOLO", r.pena.fina, La);
Oa("ARQ-FORRO", p.forro.mm, q(p.forro.cor)); Oa("ARQ-FORRO-HACHURA", r.pena.hachura, q(p.forro.hachura)); Oa("ARQ-HACHURA-PAREDE", r.pena.hachura, q(p.parede_cortada.hachura)); Oa("ARQ-FORRO-DET", r.pena.fina, "#444"); Oa("ARQ-LUMINARIA", r.pena.luminaria, m.CORES.luminotecnico); Oa("ARQ-SANCA", r.pena.cota, La, r.tracoOculta);
Oa("ARQ-HACHURA-PERM", r.pena.hachura, "#3c7a2a"); Oa("ARQ-TERRENO", 0.35, "#5a4a3a"); Oa("ARQ-MURO", 0.35, La); Oa("ARQ-PERMEAVEL", r.pena.fina, "#3c7a2a");
Oa("ARQ-HUM", 0.18, "#555"); Oa("ARQ-HUM-PISO", 0.09, "#c9c2b2"); Oa("ARQ-HUM-MADEIRA", 0.09, "#9c7446"); Oa("ARQ-HUM-AGUA", 0.09, "#3f9fd1"); Oa("ARQ-TABELA", r.pena.tabela, La); Oa("ARQ-MOLDURA", r.pena.moldura, La);
Oa("ARQ-QUADRO", o.moldura_interna, La); Oa("ARQ-QUADRO-DIV", o.linha_de_cota, La);
if (Na) {
Oa("ARQ-VISTA", 0.13, "#2b2b2b"); Oa("ARQ-PROJECAO", 0.13, "#6b7178", m.TRACEJADO); Oa("ARQ-APOIO", 0.25, "#4a4f55"); Oa("ARQ-TITULO", o.sublinhado_titulo, La); Oa("ARQ-COTA-MARCA", o.marca_de_cota, La);
Oa("ARQ-TERRENO", 0.5, La); Oa("ARQ-SIMBOLO", 0.18, La); Oa("ARQ-BEIRAL", 0.13, "#4a4f55", r.tracoOculta); Oa("ARQ-ARCO", 0.13, "#4a4f55");
Oa("ARQ-PAREDE-VAO", 0.25, La); Oa("ARQ-REFLEXO", 0.09, "#9aa0a6"); Oa("ARQ-ABERTURA", 0.13, "#6b7178", m.TRACEJADO);
}
Ja.camadas["MET-MOLDURA"] = Ja.camadas["ARQ-MOLDURA"]; Ja.camadas["MET-TABELA"] = Ja.camadas["ARQ-TABELA"];
Ja.camadas["MET-COTA"] = { mm: r.pena.cota, dash: null, cor: La }; Ja.camadas["MET-TITULO"] = { mm: r.pena.titulo, dash: null, cor: La }; Ja.camadas["MET-FINA"] = { mm: r.pena.fina, dash: null, cor: La };
return Ja;
}
var v = /^(ARQ-HACHURA|ARQ-FORRO-HACHURA|ARQ-PISO|ARQ-TABELA|MET-TABELA|ARQ-MOLDURA|MET-MOLDURA|ARQ-LIDER|ARQ-HUM|MET-TITULO|ARQ-QUADRO)/;
function w(Ha, Ia) {
var Ja = c(), Ka = Ia === false ? null : [], La = new Ja.Desenho(Ha, Ka);
La.sgc = []; La._cam = null; La.K = r; La.fundoCam = {};
m.aplicar(La);
var Ma = La.linha, Na = La.traco, Oa = La.estilo;
La.traco = function (Pa, Qa) {
var Ra = this.sg.length; Na.call(this, Pa, Qa);
for (var Sa = Ra; Sa < this.sg.length; Sa++) this.sgc[Sa] = this._cam || "ARQ-SIMBOLO";
};
La.linha = function (Pa, Qa, Ra, Sa, Ta, Ua) {
var Va = this.sg.length; this._cam = Ta; Ma.call(this, Pa, Qa, Ra, Sa, Ta, Ua); this._cam = null;
for (var Wa = Va; Wa < this.sg.length; Wa++) this.sgc[Wa] = Ta || "ARQ-SIMBOLO";
};
[["poli", 1], ["ret", 4], ["circ", 3], ["cheio", -1]].forEach(function (Pa) {
var Qa = La[Pa[0]];
La[Pa[0]] = function () {
var Ra = Pa[1] >= 0 ? arguments[Pa[1]] : "ARQ-SIMBOLO"; this._cam = Ra;
var Sa = Qa.apply(this, arguments); this._cam = null; return Sa;
};
});
La.estilo = function (Pa, Qa) { var Ra = Oa.call(this, Pa, Qa); return / data-cam="/.test(Ra) ? Ra : Ra + ' data-cam="' + k(Pa || "") + '"'; };
["livre", "livreQ"].forEach(function (Pa) {
var Qa = La[Pa];
La[Pa] = function () {
if (this._ocup && Pa === "livre" && !z(this, arguments[0], arguments[1])) return false;
if (this._obstN !== this.sg.length) {
var Ra = [], Sa; for (Sa = 0; Sa < this.sg.length; Sa++) if (!v.test(this.sgc[Sa] || "")) Ra.push(this.sg[Sa]);
this._obst = Ra; this._obstN = this.sg.length;
}
var Ta = this.sg; this.sg = this._obst;
try { return Qa.apply(this, arguments); } finally { this.sg = Ta; }
};
});
return La;
}
var x = 0.6;
function y(Ha, Ia, Ja, Ka, La) {
var Ma = Ha._ocup || (Ha._ocup = {}), Na = Math.sqrt((Ka - Ia) * (Ka - Ia) + (La - Ja) * (La - Ja)), Oa = Math.max(1, Math.ceil(Na / (x * 0.5))), Pa;
for (Pa = 0; Pa <= Oa; Pa++) Ma[Math.floor((Ja + (La - Ja) * Pa / Oa) / x) * 8192 + Math.floor((Ia + (Ka - Ia) * Pa / Oa) / x)] = 1;
}
function z(Ha, Ia, Ja) {
var Ka = Ha._ocup, La = Math.min(0.3, Ja == null ? 0.3 : Ja), Ma = Math.floor((Ia[0] - La) / x), Na = Math.floor((Ia[2] + La) / x), Oa = Math.floor((Ia[3] + La) / x), Pa, Qa;
for (Qa = Math.floor((Ia[1] - La) / x); Qa <= Oa; Qa++) for (Pa = Ma; Pa <= Na; Pa++) if (Ka[Qa * 8192 + Pa]) return false;
return true;
}
function A(Ha, Ia) { var Ja = Ha.s; Ha.s = []; try { return Ia(); } finally { Ha.s = Ja; } }
function B(Ha, Ia, Ja) {
var Ka = Ha.E.camadas[Ia] || Ha.E.camadas["ARQ-SIMBOLO"] || {};
return ' stroke="' + (Ka.cor || "#000") + '" stroke-width="' + j((Ka.mm || 0.18) * (Ja || 1)) + '"' + (Ka.dash ? ' stroke-dasharray="' + Ka.dash + '"' : "") + ' stroke-linejoin="miter" data-cam="' + k(Ia) + '"';
}
function C(Ha) { return Ha.map(function (Ia) { return j(Ia[0]) + "," + j(Ia[1]); }).join(" "); }
function D(Ha, Ia, Ja, Ka) { Ha.add('<polygon points="' + C(Ia) + '" fill="' + Ja + '" stroke="none"' + (Ka ? ' data-cam="' + k(Ka) + '"' : "") + "/>"); }
function E(Ha, Ia, Ja, Ka) {
var La = Ha[0], Ma = Ha[1];
return {
k: Ka, ox: Ia, oy: Ja, caixa: Ha,
P: function (Na, Oa) { return [Ia + (Na - La) * Ka, Ja + (Oa - Ma) * Ka]; },
Pp: function (Na) { return [Ia + (Na[0] - La) * Ka, Ja + (Na[1] - Ma) * Ka]; },
L: function (Na) { return Na * Ka; },
larg: (Ha[2] - Ha[0]) * Ka, alt: (Ha[3] - Ha[1]) * Ka
};
}
function F(Ha, Ia) { return Ia.map(function (Ja) { return Ha.Pp(Ja); }); }
function G(Ha, Ia, Ja, Ka, La, Ma) { return m.titulo(Ha, Ia, Ja, Ma == null ? "01" : Ma, Ka, La); }
function H(Ha, Ia) {
if (Ha == null || !isFinite(Ha)) return "-";
return (Math.round(Ha * Math.pow(10, Ia)) / Math.pow(10, Ia)).toFixed(Ia).replace(".", ",");
}
function I(Ha) { return m.numeroCota(Ha); }
function J(Ha) { return (Ha > 0.0005 ? "+" : (Ha < -0.0005 ? "-" : "±")) + H(Math.abs(Ha), 2); }
function K(Ha, Ia) { return m.largTexto(Ha, Ia); }
function L(Ha, Ia, Ja, Ka, La) {
La = La || {};
var Ma = La.alturas || [], Na = La.h || 2.4, Oa = 1.3, Pa = [];
var Qa = g(La.jogos).length ? La.jogos : [Ja];
var Ra = Ha.livre;
if (La.poli) Ha.livre = function (_a, $a) {
var ab = d(), bb = (_a[0] + _a[2]) / 2;
return [[_a[0], _a[1]], [_a[2], _a[1]], [_a[2], _a[3]], [_a[0], _a[3]], [bb, _a[1]], [bb, _a[3]]].every(function (cb) { return ab.pontoEmPol(cb, La.poli); }) && Ra.call(Ha, _a, $a);
};
for (var Sa = 0; Sa < Qa.length; Sa++) {
var Ta = Qa[Sa].filter(function (_a) { return !!(_a && (_a.t || typeof _a === "string")); }).map(function (_a) { return typeof _a === "string" ? { t: _a } : _a; });
if (!Ta.length) continue;
(La.fatores || [1, 0.9, 0.8]).forEach(function (_a) {
var $a = Na * _a, ab = 0; Ta.forEach(function (db) { ab = Math.max(ab, K(db.t, db.h ? db.h * _a : $a) * (m.grafico && db.h ? 1.08 : 1)); });
var bb = Ta.length * $a * Oa + 0.6;
var cb = Ha.procura([Ia[0], Ia[1]], ab + 1.2, bb, Ka, { folga: 0.5, passo: 0.8 });
if (cb && !Pa.length) Pa = [cb, Ta, $a, bb];
});
if (Pa.length) break;
}
Ha.livre = Ra;
if (!Pa.length) return null;
var Ua = Pa[0], Va = Pa[1], Wa = Pa[2], Xa = Pa[3], Ya = Ua[1] - Xa / 2 + 0.3;
if (La.fundo || (m.visual && m.visual.ambiente.tarja && g(La.jogos).length)) {
var Za = 0; Va.forEach(function (_a) { Za = Math.max(Za, K(_a.t, _a.h ? _a.h * (Wa / Na) : Wa)); });
Ha.add('<rect x="' + j(Ua[0] - Za / 2 - 0.8) + '" y="' + j(Ua[1] - Xa / 2) + '" width="' + j(Za + 1.6) + '" height="' + j(Xa) + '" fill="#fff" stroke="none" data-cam="ARQ-HUM"/>');
if (m.grafico) (Ha.mascaras = Ha.mascaras || []).push([Ua[0] - Za / 2 - 0.8, Ua[1] - Xa / 2, Ua[0] + Za / 2 + 0.8, Ua[1] + Xa / 2]);
}
Va.forEach(function (_a) {
var $a = _a.h ? _a.h * (Wa / Na) : Wa;
Ha.texto(Ua[0], Ya + $a * 0.76 + 0.1, _a.t, $a, { al: "C", cor: _a.cor, peso: _a.peso, negrito: !!(m.grafico && _a.h) });
Ya += Wa * Oa;
});
return Ua;
}
function M(Ha) { return Ha === "existente" ? 0 : (Ha === "demolido" ? 1 : 2); }
function N(Ha, Ia) {
var Ja = n();
if (Ha === "demolir") {
if (Ia === "novo") return { cam: "ARQ-PAREDE-NOVO", fill: Ja.novo.fill, hach: null, fator: 2 };
if (Ia === "demolido") return { cam: "ARQ-PAREDE-DEMOLIDO", fill: Ja.demolido.fill, hach: null, fator: 2 };
return { cam: "ARQ-PAREDE-EXISTENTE", fill: Ja.existente.fill, hach: null, fator: 2 };
}
if (Ha === "fantasma") return m.grafico ? { cam: "ARQ-APOIO", fill: "#e9e9e9", hach: null, fator: 2 } : { cam: "ARQ-CONTEXTO", fill: "#ececec", hach: null, fator: 1 };
if (Ha === "humanizada") return { cam: "ARQ-HUM", fill: "#3a3a3a", hach: null, fator: 1 };
return { cam: "ARQ-PAREDE", fill: r.pocheEscuro, hach: m.grafico ? null : "ARQ-HACHURA-PAREDE", fator: 2 };
}
function O(Ha) {
var Ia = d(), Ja = g(Ha), Ka = 0.05;
function La(Oa) { var Pa = Math.cos(i(Oa.rotY, 0)), Qa = -Math.sin(i(Oa.rotY, 0)); return { c: [i(Oa.cx, 0), i(Oa.cz, 0)], u: [Pa, Qa], h: i(Oa.comprimento, 0) / 2, t: i(Oa.espessura, 0) }; }
var Ma = Ja.map(La), Na = Ja.map(function () { return [0, 0]; });
Ja.forEach(function (Oa, Pa) {
var Qa = Ma[Pa];
if (!(Qa.h > 0)) return;
[-1, 1].forEach(function (Ra, Sa) {
var Ta = [Qa.c[0] + Ra * Qa.u[0] * Qa.h, Qa.c[1] + Ra * Qa.u[1] * Qa.h], Ua = 0;
Ma.forEach(function (Va, Wa) {
if (Wa === Pa || !(Va.h > 0)) return;
var Xa = Qa.u[0] * Va.u[1] - Qa.u[1] * Va.u[0], Ya = Math.abs(Xa);
if (Ya < 0.17) return;
var Za = Va.c[0] - Ta[0], _a = Va.c[1] - Ta[1];
var $a = (Za * Va.u[1] - _a * Va.u[0]) / Xa * Ra;
var ab = (Za * Qa.u[1] - _a * Qa.u[0]) / Xa;
var bb = [Ta[0] + Ra * Qa.u[0] * $a, Ta[1] + Ra * Qa.u[1] * $a], cb = (bb[0] - Va.c[0]) * Va.u[0] + (bb[1] - Va.c[1]) * Va.u[1];
void ab;
if (Math.abs($a) > Va.t / 2 / Ya + Ka) return;
if (Math.abs(cb) > Va.h + Qa.t / 2 / Ya + Ka) return;
var db = Math.abs(cb) >= Va.h - Qa.t / 2 / Ya - Ka;
var eb = $a + (db ? Va.t / 2 / Ya : 0);
if (eb > Ua) Ua = eb;
});
Na[Pa][Sa] = Ua;
});
});
return Ja.map(function (Oa, Pa) {
var Qa = Na[Pa][0], Ra = Na[Pa][1];
if (!(Qa > 1e-4 || Ra > 1e-4)) return Oa;
var Sa = Ma[Pa], Ta = {}; Object.keys(Oa).forEach(function (Wa) { Ta[Wa] = Oa[Wa]; });
var Ua = 2 * Sa.h + Qa + Ra, Va = (Ra - Qa) / 2;
Ta.pts = Ia.retCaixa(Sa.c[0] + Sa.u[0] * Va, Sa.c[1] + Sa.u[1] * Va, Ua, Sa.t, i(Oa.rotY, 0));
Ta.emendada = true;
return Ta;
});
}
function P(Ha, Ia, Ja) {
var Ka = d(), La = {}, Ma = [];
g(Ia).forEach(function (Pa) { if (Pa && Pa.parede != null && i(Pa.largura, 0) > 0) (La[Pa.parede] = La[Pa.parede] || []).push(Pa); });
var Na = [], Oa = {};
g(Ha).forEach(function (Pa) { if (Pa && Pa.id != null) Oa[Pa.id] = Pa; });
g(Ia).forEach(function (Pa) {
var Qa = Pa && Oa[Pa.parede], Ra = Qa && Qa.pts; if (!Ra || Ra.length !== 4 || !(i(Pa.largura, 0) > 0)) return;
var Sa = [Ra[1][0] - Ra[0][0], Ra[1][1] - Ra[0][1]], Ta = [Ra[2][0] - Ra[1][0], Ra[2][1] - Ra[1][1]], Ua = Math.sqrt(Sa[0] * Sa[0] + Sa[1] * Sa[1]), Va = Math.sqrt(Ta[0] * Ta[0] + Ta[1] * Ta[1]);
if (!(Ua > 0.05) || !(Va > 0.01)) return;
var Wa = Sa[0] / Ua, Xa = Sa[1] / Ua, Ya = Ta[0] / Va, Za = Ta[1] / Va, _a = i(Pa.largura, 0) / 2, $a = Va / 2, ab = i(Pa.x, 0), bb = i(Pa.z, 0);
Na.push({ id: Pa.parede, c: [[ab - Wa * _a - Ya * $a, bb - Xa * _a - Za * $a], [ab + Wa * _a - Ya * $a, bb + Xa * _a - Za * $a], [ab + Wa * _a + Ya * $a, bb + Xa * _a + Za * $a], [ab - Wa * _a + Ya * $a, bb - Xa * _a + Za * $a]] });
});
g(Ha).forEach(function (Pa) {
var Qa = La[Pa.id], Ra = Pa.pts;
if (!Ra || Ra.length !== 4 || (!Qa && !Na.length)) { Ma.push(Pa); return; }
Qa = Qa || [];
var Sa = [Ra[1][0] - Ra[0][0], Ra[1][1] - Ra[0][1]], Ta = [Ra[2][0] - Ra[1][0], Ra[2][1] - Ra[1][1]], Ua = Math.sqrt(Sa[0] * Sa[0] + Sa[1] * Sa[1]), Va = Math.sqrt(Ta[0] * Ta[0] + Ta[1] * Ta[1]);
if (!(Ua > 0.05) || !(Va > 0.01)) { Ma.push(Pa); return; }
var Wa = [Sa[0] / Ua, Sa[1] / Ua], Xa = [Ta[0] / Va, Ta[1] / Va], Ya = [(Ra[0][0] + Ra[2][0]) / 2, (Ra[0][1] + Ra[2][1]) / 2], Za = [];
Qa.forEach(function (bb) {
var cb = i(bb.x, 0) - Ya[0], db = i(bb.z, 0) - Ya[1], eb = cb * Wa[0] + db * Wa[1], fb = cb * Xa[0] + db * Xa[1];
if (Math.abs(fb) > Va / 2 + 0.05) return;
var gb = i(bb.largura, 0) / 2, hb = Math.max(-Ua / 2, eb - gb), ib = Math.min(Ua / 2, eb + gb);
if (ib - hb > 0.001) { Za.push([hb, ib]); if (Ja && Ja.indexOf(bb) < 0) Ja.push(bb); }
});
Na.forEach(function (bb) {
if (bb.id === Pa.id) return;
var cb = 1e9, db = -1e9, eb = 1e9, fb = -1e9;
bb.c.forEach(function (ib) { var jb = ib[0] - Ya[0], kb = ib[1] - Ya[1], lb = jb * Wa[0] + kb * Wa[1], mb = jb * Xa[0] + kb * Xa[1]; cb = Math.min(cb, lb); db = Math.max(db, lb); eb = Math.min(eb, mb); fb = Math.max(fb, mb); });
if (fb < -Va / 2 + 0.001 || eb > Va / 2 - 0.001) return;
if (db < -Ua / 2 + 0.001 || cb > Ua / 2 - 0.001) return;
var gb = Math.max(-Ua / 2, cb - 0.004), hb = Math.min(Ua / 2, db + 0.004);
if (gb <= -Ua / 2 + 0.002 || hb >= Ua / 2 - 0.002) { if (hb - gb > 0.001 && hb - gb < Ua - 0.05) Za.push([gb, hb]); }
});
if (!Za.length) { Ma.push(Pa); return; }
Za.sort(function (bb, cb) { return bb[0] - cb[0]; });
var _a = Math.atan2(-Wa[1], Wa[0]), $a = -Ua / 2;
function ab(bb, cb) {
if (cb - bb <= 0.001) return;
var db = (bb + cb) / 2, eb = {}; Object.keys(Pa).forEach(function (fb) { eb[fb] = Pa[fb]; });
eb.pts = Ka.retCaixa(Ya[0] + Wa[0] * db, Ya[1] + Wa[1] * db, cb - bb, Va, _a); eb.cortadaNosVaos = true;
Ma.push(eb);
}
Za.forEach(function (bb) { if (bb[0] > $a) ab($a, bb[0]); if (bb[1] > $a) $a = bb[1]; });
ab($a, Ua / 2);
});
return Ma;
}
var Q = 0.5, R = 0.13, S = "#E9E9E9";
function T(Ha, Ia, Ja, Ka) {
var La = d(), Ma = O(Ja), Na = [], Oa = [], Pa = [], Qa = [];
if (Ka && Ga.cortarVaos !== false) { Ha._vaosCortados = Ha._vaosCortados || []; Ma = P(Ma, Ka, Ha._vaosCortados); }
Ma.forEach(function (Ra) {
var Sa = F(Ia, Ra.pts), Ta = g(Ra.camadas), Ua = Ta.length >= 2, Va = C(Sa);
Ha._cam = "ARQ-PAREDE"; Ha.traco(Sa, true); Ha._cam = null;
Na.push('<polygon points="' + Va + '" fill="#000" stroke="#000" stroke-width="' + U((Ua ? R : Q) * 2) + '" stroke-linejoin="miter" data-w="' + k(Ra.id) + '"/>');
Oa.push('<polygon points="' + Va + '" fill="#fff" stroke="none"/>');
if (Ra.status === "existente" || Ra.status == null) Pa.push(Sa);
if (Ua) {
var Wa = 0, Xa, Ya = 0, Za = [], _a = [], $a = [Math.cos(i(Ra.rotY, 0)), -Math.sin(i(Ra.rotY, 0))], ab = [Math.sin(i(Ra.rotY, 0)), Math.cos(i(Ra.rotY, 0))], bb = Ra.invFaces ? -1 : 1;
Ta.forEach(function (fb) { Wa += Math.max(0, i(fb.e, 0)); });
if (Wa > 0.001) {
var cb = i(Ra.espessura, Wa), db = [0, 0], eb = [1e9, -1e9];
Ra.pts.forEach(function (fb) { db[0] += fb[0] / Ra.pts.length; db[1] += fb[1] / Ra.pts.length; });
Ra.pts.forEach(function (fb) { var gb = (fb[0] - db[0]) * $a[0] + (fb[1] - db[1]) * $a[1]; eb[0] = Math.min(eb[0], gb); eb[1] = Math.max(eb[1], gb); });
for (Xa = 0; Xa + 1 < Ta.length; Xa++) { Ya += Math.max(0, i(Ta[Xa].e, 0)); Za.push({ w: (-Wa / 2 + Ya) / Wa * cb * bb, grosso: Ta[Xa].face === "nucleo" || Ta[Xa + 1].face === "nucleo" }); }
Za.forEach(function (fb) {
var gb = Ia.P(db[0] + $a[0] * eb[0] + ab[0] * fb.w, db[1] + $a[1] * eb[0] + ab[1] * fb.w), hb = Ia.P(db[0] + $a[0] * eb[1] + ab[0] * fb.w, db[1] + $a[1] * eb[1] + ab[1] * fb.w);
Qa.push({ a: gb, b: hb, mm: fb.grosso ? Q : R });
});
}
}
});
Na.forEach(function (Ra) { Ha.add(Ra); });
Oa.forEach(function (Ra) { Ha.add(Ra); });
Pa.forEach(function (Ra) { La.hachuraLinhas(Ra, r.passoHachura, 45).forEach(function (Sa) { Ha.linha(Sa[0], Sa[1], Sa[2], Sa[3], "ARQ-HACHURA-CAD"); }); });
Qa.forEach(function (Ra) { Ha.add('<line x1="' + U(Ra.a[0]) + '" y1="' + U(Ra.a[1]) + '" x2="' + U(Ra.b[0]) + '" y2="' + U(Ra.b[1]) + '" stroke="#000" stroke-width="' + U(Ra.mm) + '" data-cam="ARQ-PAREDE"/>'); });
}
function U(Ha) { return String(Math.round(Ha * 1000) / 1000); }
function V(Ha, Ia, Ja, Ka, La) {
if (m.paredeCaderno && (Ka === "layout" || Ka === "existente")) return T(Ha, Ia, Ja, La);
var Ma = {};
Ja = O(Ja);
if (La && Ga.cortarVaos !== false) { Ha._vaosCortados = Ha._vaosCortados || []; Ja = P(Ja, La, Ha._vaosCortados); }
Ja.forEach(function (Na) { (Ma[Na.status] = Ma[Na.status] || []).push(Na); });
Object.keys(Ma).sort(function (Na, Oa) { return M(Na) - M(Oa); }).forEach(function (Na) {
var Oa = N(Ka, Na), Pa = d(), Qa = Ma[Na];
Qa.forEach(function (Ra) {
var Sa = F(Ia, Ra.pts);
Ha._cam = Oa.cam; Ha.traco(Sa, true); Ha._cam = null;
Ha.add('<polygon points="' + C(Sa) + '" fill="' + Oa.fill + '"' + B(Ha, Oa.cam, Oa.fator) + ' data-w="' + k(Ra.id) + '"/>');
});
if (Oa.fator > 1) Qa.forEach(function (Ra) { D(Ha, F(Ia, Ra.pts), Oa.fill); });
if (Oa.hach && typeof Ha.linha === "function") Qa.forEach(function (Ra) {
var Sa = F(Ia, Ra.pts);
Pa.hachuraLinhas(Sa, r.passoHachura, 45).forEach(function (Ta) { Ha.linha(Ta[0], Ta[1], Ta[2], Ta[3], Oa.hach); });
});
});
}
function W(Ha, Ia, Ja) {
var Ka = function (La) { return (Math.round(La * 100) / 100).toFixed(2).replace(".", ","); };
g(Ja).forEach(function (La) {
if (!(La.comprimento > 2)) return;
var Ma = Math.cos(i(La.rotY, 0)), Na = -Math.sin(i(La.rotY, 0)), Oa = La.comprimento / 2;
var Pa = Ia.P(La.cx - Ma * Oa, La.cz - Na * Oa), Qa = Ia.P(La.cx + Ma * Oa, La.cz + Na * Oa), Ra = Ia.P(La.cx, La.cz);
var Sa = Math.atan2(Qa[1] - Pa[1], Qa[0] - Pa[0]) * 180 / Math.PI;
if (Sa > 90) Sa -= 180; if (Sa < -90) Sa += 180;
var Ta = Sa * Math.PI / 180, Ua = -Math.sin(Ta), Va = Math.cos(Ta), Wa = "MURO H=" + Ka(La.altura) + " m", Xa = false;
var Ya = K(Wa, 1.8);
[0.5, 0.3, 0.7, 0.15, 0.85].forEach(function (Za) {
[1, -1].forEach(function (_a) {
if (Xa) return;
var $a = (La.espessura * Ia.k) / 2 + 1.6, ab = Pa[0] + (Qa[0] - Pa[0]) * Za + Ua * $a * _a, bb = Pa[1] + (Qa[1] - Pa[1]) * Za + Va * $a * _a;
var cb = Ha.caixaTexto ? null : null; void cb;
var db = Math.abs(Math.cos(Ta)) * Ya / 2 + Math.abs(Math.sin(Ta)) * 1.4, eb = Math.abs(Math.sin(Ta)) * Ya / 2 + Math.abs(Math.cos(Ta)) * 1.4;
if (Ha.livre([ab - db, bb - eb, ab + db, bb + eb], 0.3)) { Ha.texto(ab, bb, Wa, 1.8, { al: "C", rot: Sa, meio: true }); Xa = true; }
});
});
});
}
function X(Ha, Ia, Ja, Ka) {
var La = n();
Ja.forEach(function (Ma) {
var Na = F(Ia, Ma.pts), Oa = Ka === "demolir" ? (Ma.status === "novo" ? "ARQ-PAREDE-NOVO" : (Ma.status === "demolido" ? "ARQ-PAREDE-DEMOLIDO" : "ARQ-PAREDE-EXISTENTE")) : "ARQ-PAREDE";
var Pa = Ka === "demolir" ? (Ma.status === "novo" ? La.novo.fill : (Ma.status === "demolido" ? La.demolido.fill : La.existente.fill)) : (Ka === "humanizada" && m.grafico ? "#3a3a3a" : r.pocheEscuro);
Ha._cam = Oa; Ha.traco(Na, true); Ha._cam = null;
Ha.add('<polygon points="' + C(Na) + '" fill="' + Pa + '"' + B(Ha, Oa, 1) + "/>");
});
}
function Y(Ha, Ia, Ja) {
if (Ha !== "demolir") return Ja;
return Ja + (Ia === "novo" ? "-NOVO" : (Ia === "demolido" ? "-DEMOLIDO" : "-EXISTENTE"));
}
function Z(Ha, Ia, Ja, Ka, La) {
Ja.forEach(function (Ma) {
var Na = Ka[Ma.parede]; if (!Na) return;
var Oa = i(Ma.rotY, Na.rotY), Pa = Math.cos(Oa), Qa = Math.sin(Oa), Ra = [Pa, -Qa], Sa = [Qa, Pa], Ta = Ma.largura / 2, Ua = Na.espessura / 2 + 0.003;
function Va(rb, sb) { return Ia.P(Ma.x + Ra[0] * rb + Sa[0] * sb, Ma.z + Ra[1] * rb + Sa[1] * sb); }
var Wa = [Va(-Ta, -Ua), Va(Ta, -Ua), Va(Ta, Ua), Va(-Ta, Ua)];
if (!(Ha._vaosCortados && Ha._vaosCortados.indexOf(Ma) >= 0)) D(Ha, Wa, "#fff");
var Xa = Y(La, Ma.status, "ARQ-VAO"), Ya = Ma.status === "novo" && La === "demolir" ? "ARQ-ARCO-NOVO" : (Ma.status === "demolido" && La === "demolir" ? "ARQ-ARCO-DEMOLIDO" : "ARQ-ARCO");
var Za = Y(La, Ma.status, "ARQ-BATENTE");
Ha.linha(Va(-Ta, -Ua)[0], Va(-Ta, -Ua)[1], Va(-Ta, Ua)[0], Va(-Ta, Ua)[1], Za); Ha.linha(Va(Ta, -Ua)[0], Va(Ta, -Ua)[1], Va(Ta, Ua)[0], Va(Ta, Ua)[1], Za);
var _a = /correr/i.test(Ma.famId);
if (Ma.tipo === "janela") {
[-Ua / 3, Ua / 3].forEach(function (rb) { var sb = Va(-Ta, rb), tb = Va(Ta, rb); Ha.linha(sb[0], sb[1], tb[0], tb[1], Xa); });
var $a = Va(-Ta, -Ua), ab = Va(Ta, -Ua); Ha.linha($a[0], $a[1], ab[0], ab[1], Xa); var bb = Va(-Ta, Ua), cb = Va(Ta, Ua); Ha.linha(bb[0], bb[1], cb[0], cb[1], Xa);
} else if (_a) {
var db = Va(-Ta, -Ua / 3), eb = Va(0, -Ua / 3), fb = Va(0, Ua / 3), gb = Va(Ta, Ua / 3);
Ha.linha(db[0], db[1], eb[0], eb[1], Xa); Ha.linha(fb[0], fb[1], gb[0], gb[1], Xa);
var hb = Va(-Ta, Ua), ib = Va(Ta, Ua); Ha.linha(hb[0], hb[1], ib[0], ib[1], Xa);
} else {
var jb = Ma.abreFora ? 1 : -1, kb = Ma.maoDireita ? 1 : -1, lb = Va(kb * Ta, 0), mb = Va(kb * Ta, jb * Ma.largura);
Ha.linha(lb[0], lb[1], mb[0], mb[1], Xa);
var nb = [];
for (var ob = 0; ob <= 14; ob++) { var pb = ob / 14 * Math.PI / 2, qb = Va(kb * (Ta - Ma.largura * Math.sin(pb)), jb * Ma.largura * Math.cos(pb)); nb.push(qb); }
Ha.poli(nb, Ya, false);
}
});
}
function _(Ha, Ia, Ja, Ka) {
Ka = Ka || {};
Ja.forEach(function (La) {
var Ma = La.categoria === "loucas" ? "ARQ-LOUCA" : "ARQ-MOVEL", Na = Math.cos(La.rotY), Oa = Math.sin(La.rotY);
function Pa(Ua, Va) { return Ia.P(La.x + Ua * Na + Va * Oa, La.z - Ua * Oa + Va * Na); }
var Qa = 0;
g(La.solidos).forEach(function (Ua) {
if (Ua.forma === "caixa" && Ua.dx > 0 && Ua.dz > 0 && (Ua.y == null || Ua.y < 1.2)) {
var Va = [Pa(Ua.x - Ua.dx / 2, Ua.z - Ua.dz / 2), Pa(Ua.x + Ua.dx / 2, Ua.z - Ua.dz / 2), Pa(Ua.x + Ua.dx / 2, Ua.z + Ua.dz / 2), Pa(Ua.x - Ua.dx / 2, Ua.z + Ua.dz / 2)];
if (Ka.cheio) D(Ha, Va, Ka.cheio(La, Ua) || "#eee");
Ha.poli(Va, Ma, true); Qa++;
} else if (Ua.forma === "cilindro" && Ua.eixo === "y") {
var Wa = Pa(Ua.x, Ua.z); if (Ka.cheio) Ha.add('<circle cx="' + j(Wa[0]) + '" cy="' + j(Wa[1]) + '" r="' + j(Ua.raio * Ia.k) + '" fill="' + (Ka.cheio(La, Ua) || "#eee") + '" stroke="none"/>');
Ha.circ(Wa[0], Wa[1], Ua.raio * Ia.k, Ma); Qa++;
}
});
if (!Qa && La.simbolo && (g(La.simbolo.copa).length || La.simbolo.faixa)) {
g(La.simbolo.copa).forEach(function (Ua) { var Va = Pa(Ua.x, Ua.z); Ha.circ(Va[0], Va[1], Math.max(0.8, Ua.r * Ia.k), Ma); });
g(La.simbolo.tronco).forEach(function (Ua) { var Va = Pa(Ua.x, Ua.z); Ha.circ(Va[0], Va[1], Math.max(0.3, Ua.r * Ia.k), Ma); });
if (La.simbolo.faixa) { var Ra = La.simbolo.faixa, Sa = (Ra.larg || 1) / 2, Ta = (Ra.prof || 1) / 2; Ha.poli([Pa(Ra.x - Sa, Ra.z - Ta), Pa(Ra.x + Sa, Ra.z - Ta), Pa(Ra.x + Sa, Ra.z + Ta), Pa(Ra.x - Sa, Ra.z + Ta)], Ma, true); }
Qa++;
}
if (!Qa) Ha.poli(F(Ia, La.pts), Ma, true);
});
}
function $(Ha, Ia) {
var Ja = Ha.slice().sort(function (La, Ma) { return La - Ma; }), Ka = [];
Ja.forEach(function (La) { if (!Ka.length || La - Ka[Ka.length - 1] > Ia) Ka.push(La); });
return Ka;
}
function aa(Ha) { var Ia = Math.abs(Math.sin(Ha.rotY)); return Ia < 0.02 || Ia > 0.98; }
function ba(Ha, Ia) {
var Ja = [Ha[0]], Ka = 2.6 / Ia;
for (var La = 1; La < Ha.length; La++) { if (Ha[La] - Ja[Ja.length - 1] >= Ka || La === Ha.length - 1) { if (Ha[La] - Ja[Ja.length - 1] < Ka && Ja.length > 1) Ja.pop(); Ja.push(Ha[La]); } }
return Ja;
}
function ca(Ha) { return Math.round(1000 / Ha.k); }
function da(Ha, Ia) { Ha.escCota = Ia > 0 ? Ia : 50; return Ha.escCota; }
function ea(Ha) { var Ia = {}; Ha.forEach(function (Ja) { Ia[Ja.id] = Ja; }); return Ia; }
function fa(Ha, Ia, Ja, Ka, La) {
La = La || {};
var Ma = d(), Na = f(), Oa = Ja.filter(aa);
if (!Oa.length || !Na || !Na.ladosPlanta) return 0;
var Pa = da(Ha, ca(Ia)), Qa = m.afastamento1(), Ra = m.entreCadeias(Pa), Sa = ea(Ja), Ta = 0, Ua = 0.05;
var Va = Oa.map(function ($a) { var ab = Ma.bbox($a.pts); return { minx: ab[0], minz: ab[1], maxx: ab[2], maxz: ab[3], w: $a }; }), Wa = Va;
var Xa = g(La.ambientes).filter(function ($a) { return $a && g($a.pts).length >= 3; }).map(function ($a) { return { pts: $a.pts.map(function (ab) { return { x: ab[0], z: ab[1] }; }) }; });
if (Xa.length && Na.paredesDaEdificacao) { var Ya = Na.paredesDaEdificacao(Va, Xa, 0.3); if (Ya.paredes.length) Wa = Ya.paredes; }
var Za = Na.ladosPlanta(Wa, {}), _a = { topo: 1, base: -1, esq: 1, dir: -1 };
["topo", "base", "esq", "dir"].forEach(function ($a) {
var ab = Za[$a]; if (!ab || !ab.ticks || ab.ticks.length < 2) return;
var bb = Za.faces[$a], cb = $a === "topo" || $a === "base", db = _a[$a], eb = ab.ticks.slice(), fb = eb[0], gb = eb[eb.length - 1], hb = [], ib = [];
g(Ka).forEach(function (lb) {
var mb = Sa[lb.parede]; if (!mb || (Math.abs(Math.sin(mb.rotY)) < 0.02) !== cb) return;
var nb = Ma.bbox(mb.pts), ob = cb ? ($a === "topo" ? nb[1] : nb[3]) : ($a === "esq" ? nb[0] : nb[2]), pb = cb ? lb.x : lb.z;
if (Math.abs(ob - bb) > Ua) return;
hb.push(pb - lb.largura / 2, pb + lb.largura / 2);
});
var jb = $([fb, gb].concat(hb.filter(function (lb) { return lb > fb + 0.02 && lb < gb - 0.02; })), 0.04);
if (hb.length && jb.length > 2) ib.push(jb);
if (eb.length > 2) ib.push(eb);
ib.push([fb, gb]);
var kb = Qa * db;
ib.forEach(function (lb, mb) {
var nb = ba(lb, Ia.k); if (nb.length < 2) return;
var ob, pb = [];
if (cb) { ob = nb.map(function (tb) { return Ia.P(tb, bb); }); for (var qb = 0; qb + 1 < nb.length; qb++) pb.push(I(nb[qb + 1] - nb[qb])); }
else { nb = nb.slice().reverse(); ob = nb.map(function (tb) { return Ia.P(bb, tb); }); for (var rb = 0; rb + 1 < nb.length; rb++) pb.push(I(nb[rb] - nb[rb + 1])); }
var sb = Ha.cadeia(ob, kb, pb, { offs: [kb + db * 4.5, kb + db * 7], semExt: mb > 0, desde: ob.map(function () { return m.COTA.linha_de_chamada.do_objeto_mm; }) });
kb = (typeof sb === "number" ? sb : kb) + db * Ra; Ta++;
});
(Ha._cotaLado = Ha._cotaLado || {})[$a] = { of: kb, face: bb };
});
return Ta;
}
function ga(Ha, Ia, Ja, Ka) {
var La = Ha._cotaLado; if (!La || !Ja || !Ka) return 0;
var Ma = da(Ha, ca(Ia)), Na = m.entreCadeias(Ma), Oa = 0;
[["topo", 1, true], ["base", -1, true], ["esq", 1, false], ["dir", -1, false]].forEach(function (Pa) {
var Qa = Pa[0], Ra = Pa[1], Sa = Pa[2], Ta = La[Qa]; if (!Ta) return;
var Ua = Sa ? 0 : 1, Va = Sa ? 2 : 3, Wa = [Ja[Ua], Ka[Ua], Ka[Va], Ja[Va]].sort(function (cb, db) { return cb - db; }), Xa = m.afastamento1() * Ra, Ya;
var Za = Qa === "topo" ? Ja[1] : (Qa === "base" ? Ja[3] : (Qa === "esq" ? Ja[0] : Ja[2])), _a = Ia.caixa;
if (Math.abs(Za - Ta.face) < 1.0) Xa = Ta.of;
else {
var $a = (Qa === "topo" || Qa === "esq" ? Ta.face - Za : Za - Ta.face) * Ia.k, ab = Math.abs(Ta.of) - $a;
if (ab > Math.abs(Xa)) Xa = Ra * ab;
}
if (Math.abs(Za - (Qa === "topo" ? _a[1] : (Qa === "base" ? _a[3] : (Qa === "esq" ? _a[0] : _a[2])))) > 0.3) return;
if (Ja[Ua] < (Sa ? _a[0] : _a[1]) - 0.3 || Ja[Va] > (Sa ? _a[2] : _a[3]) + 0.3) return;
var bb = [$(Wa, 0.04), [Ja[Ua], Ja[Va]]];
bb.forEach(function (cb, db) {
var eb = ba(cb, Ia.k); if (eb.length < 2) return;
var fb = Sa ? Ia.P(0, Za)[1] : Ia.P(Za, 0)[0], gb = Qa === "topo" ? fb - (Ia.oy - r.margemCotas) : (Qa === "base" ? (Ia.oy + Ia.alt + r.margemCotas) - fb : (Qa === "esq" ? fb - (Ia.ox - r.margemCotas) : (Ia.ox + Ia.larg + r.margemCotas) - fb));
if (Math.abs(Xa) + 9 > gb) return;
var hb, ib = [];
if (Sa) { hb = eb.map(function (mb) { return Ia.P(mb, Za); }); for (var jb = 0; jb + 1 < eb.length; jb++) ib.push(I(eb[jb + 1] - eb[jb])); }
else { eb = eb.slice().reverse(); hb = eb.map(function (mb) { return Ia.P(Za, mb); }); for (var kb = 0; kb + 1 < eb.length; kb++) ib.push(I(eb[kb] - eb[kb + 1])); }
var lb = Ha.cadeia(hb, Xa, ib, { offs: [Xa + Ra * 4.5, Xa + Ra * 7], semExt: db > 0, desde: hb.map(function () { return m.COTA.linha_de_chamada.do_objeto_mm; }) });
Xa = (typeof lb === "number" ? lb : Xa) + Ra * Na; Oa++;
});
});
return Oa;
}
function ha(Ha, Ia, Ja, Ka) {
Ka = Ka || {}; var La = [], Ma = d();
g(Ja).forEach(function (Na) {
if (!Na || g(Na.pts).length < 3) return;
var Oa = Na.pts.map(function (gb) { return Ia.P(gb[0], gb[1]); }), Pa = Ma.bbox(Oa), Qa = Ma.centroide(Oa);
if (i(Na.pe, 0) >= (Ka.peDuplo || 3.6)) {
var Ra = 1.2; Ha.linha(Pa[0] + Ra, Pa[1] + Ra, Pa[2] - Ra, Pa[3] - Ra, "ARQ-FINA"); Ha.linha(Pa[2] - Ra, Pa[1] + Ra, Pa[0] + Ra, Pa[3] - Ra, "ARQ-FINA");
}
var Sa = J(i(Na.base, 0)), Ta = K(Sa, 2.2) + 4, Ua = [[0, 7], [0, -7], [10, 0], [-10, 0], [0, 12], [0, -12]], Va = false;
for (var Wa = 0; Wa < Ua.length && !Va; Wa++) {
var Xa = Qa[0] + Ua[Wa][0], Ya = Qa[1] + Ua[Wa][1];
if (!Ma.pontoEmPol([Xa, Ya], Oa)) continue;
if (Ha.livre([Xa - 4, Ya - 5, Xa + Ta + 8, Ya + 3], 0.3)) { Ha.nivel(Xa, Ya, Sa, 1); Va = true; }
}
if (!Va && m.grafico) {
var Za = Ha.procura([Qa[0] + Ta / 2, Qa[1] + 7], Ta + 12, 8, [Pa[0] + 0.5, Pa[1] + 0.5, Pa[2] - 0.5, Pa[3] - 0.5], { folga: 0.3, passo: 1 });
if (Za && [[-1, -1], [1, -1], [1, 1], [-1, 1]].every(function (gb) { return Ma.pontoEmPol([Za[0] + gb[0] * (Ta + 12) / 2, Za[1] + gb[1] * 4], Oa); })) { Ha.nivel(Za[0] - (Ta + 12) / 2 + 4, Za[1] + 1, Sa, 1); Va = true; }
}
if (!Va && Ka.forcar !== false) {
var _a = null, $a = 1e9;
for (var ab = -14; ab <= 14 && !Va; ab += 2) for (var bb = -14; bb <= 14; bb += 2) {
var cb = Qa[0] + ab, db = Qa[1] + bb, eb = [cb - 4, db - 5, cb + Ta + 8, db + 3];
if (!Ma.pontoEmPol([cb, db], Oa) || !Ma.pontoEmPol([cb + Ta + 6, db], Oa) || !Ma.pontoEmPol([cb, db - 4], Oa)) continue;
if (g(Ha.tb).some(function (gb) { return ka(gb, eb, 0.1); })) continue;
var fb = ab * ab + bb * bb; if (fb < $a) { $a = fb; _a = [cb, db, eb]; }
}
if (_a) { ia(Ha, _a[2]); Ha.nivel(_a[0], _a[1], Sa, 1); Va = true; }
}
if (!Va) La.push(Na.nome);
});
return La;
}
function ia(Ha, Ia) {
Ha.add('<rect x="' + j(Ia[0]) + '" y="' + j(Ia[1]) + '" width="' + j(Ia[2] - Ia[0]) + '" height="' + j(Ia[3] - Ia[1]) + '" fill="#fff" stroke="none"/>');
(Ha.mascaras = Ha.mascaras || []).push(Ia);
}
function ja(Ha, Ia, Ja, Ka, La) {
var Ma = d(), Na = K(Ja, Ka), Oa = [], Pa, Qa;
for (Pa = -30; Pa <= 30; Pa += 3) for (Qa = -30; Qa <= 30; Qa += 3) Oa.push([Pa, Qa, Pa * Pa + Qa * Qa]);
Oa.sort(function (Va, Wa) { return Va[2] - Wa[2]; });
function Ra(Va) { var Wa = Ia[0] + Va[0], Xa = Ia[1] + Va[1]; return [Wa - Na / 2 - 0.4, Xa - Ka * 0.9, Wa + Na / 2 + 0.4, Xa + Ka * 0.3]; }
function Sa(Va) { return !La || (Ma.pontoEmPol([Va[0], Va[1]], La) && Ma.pontoEmPol([Va[2], Va[1]], La) && Ma.pontoEmPol([Va[0], Va[3]], La) && Ma.pontoEmPol([Va[2], Va[3]], La)); }
var Ta, Ua;
for (Ta = 0; Ta < Oa.length; Ta++) { Ua = Ra(Oa[Ta]); if (Sa(Ua) && Ha.livre(Ua, 0.2)) { Ha.texto(Ia[0] + Oa[Ta][0], Ia[1] + Oa[Ta][1], Ja, Ka, { al: "C" }); return true; } }
for (Ta = 0; Ta < Oa.length; Ta++) {
Ua = Ra(Oa[Ta]); if (!Sa(Ua) || g(Ha.tb).some(function (Va) { return ka(Va, Ua, 0.1); })) continue;
ia(Ha, Ua);
Ha.texto(Ia[0] + Oa[Ta][0], Ia[1] + Oa[Ta][1], Ja, Ka, { al: "C" }); return true;
}
return false;
}
function ka(Ha, Ia, Ja) { return Ha[0] < Ia[2] + Ja && Ha[2] > Ia[0] - Ja && Ha[1] < Ia[3] + Ja && Ha[3] > Ia[1] - Ja; }
function la(Ha, Ia, Ja, Ka, La) {
var Ma = d(), Na = Ka.tipo === "larg", Oa = Ja.map(function (eb) { return Ia.Pp(eb); }), Pa = [0], Qa, Ra, Sa, Ta = null, Ua = null, Va = null;
for (Qa = 1; Qa <= 40; Qa++) Pa.push(0.1 * Qa, -0.1 * Qa);
function Wa(eb, fb) { return Ma.pontoEmPol(Na ? [eb, fb] : [fb, eb], Ja); }
function Xa(eb) { if (Wa(Ka.a - 0.03, eb) || Wa(Ka.b + 0.03, eb)) return false; for (var fb = 0; fb <= 8; fb++) if (!Wa(Ka.a + 0.03 + (Ka.b - Ka.a - 0.06) * fb / 8, eb)) return false; return true; }
function Ya(eb) { var fb = (eb[0] + eb[2]) / 2, gb = (eb[1] + eb[3]) / 2; return [[eb[0], eb[1]], [eb[2], eb[1]], [eb[2], eb[3]], [eb[0], eb[3]], [fb, eb[1]], [fb, eb[3]], [eb[0], gb], [eb[2], gb]].every(function (hb) { return Ma.pontoEmPol(hb, Oa); }); }
for (Ra = 0; Ra < Pa.length && !Ta; Ra++) {
var Za = Ka.fixo + Pa[Ra]; if (Za < La.lo + La.margem - 1e-6 || Za > La.hi - La.margem + 1e-6 || !Xa(Za)) continue;
var _a = Na ? Ia.P(Ka.a, Za) : Ia.P(Za, Ka.b), $a = Na ? Ia.P(Ka.b, Za) : Ia.P(Za, Ka.a), ab = (l($a[0] - _a[0], $a[1] - _a[1]) - La.tw) / 2 - 1, bb = Na ? [_a[0] + 0.6, _a[1] - 0.3, $a[0] - 0.6, _a[1] + 0.3] : [_a[0] - 0.3, $a[1] + 0.6, _a[0] + 0.3, _a[1] - 0.6];
if (g(Ha.tb).some(function (eb) { return ka(eb, bb, 0.1); }) || La.feitas.some(function (eb) { return ka(bb, eb.box, 0.2); })) continue;
var cb = Ha.livre(bb, 0.05);
if (!cb && Ua) continue;
for (Sa = 0; Sa <= Math.max(0, ab); Sa += 1.5) {
var db = [Sa, -Sa].some(function (eb) {
var fb = (_a[0] + $a[0]) / 2 + (Na ? eb : 0), gb = (_a[1] + $a[1]) / 2 - (Na ? 0 : eb), hb = Na ? [fb - La.tw / 2 - 0.3, gb - La.sobe - La.h * 0.76 - 0.2, fb + La.tw / 2 + 0.3, gb + 0.5] : [fb - La.lado - La.h * 0.76 - 0.2, gb - La.tw / 2 - 0.3, fb + 0.5, gb + La.tw / 2 + 0.3];
if (!Ya(hb) || La.feitas.some(function (jb) { return ka(jb.tira, hb, 0.2); })) return false;
var ib = { A0: _a, A1: $a, box: hb, tira: bb, desl: eb, limpa: cb };
if (!Ha.livre(hb, 0.2)) { if (!Va && !g(Ha.tb).some(function (jb) { return ka(jb, hb, 0.1); })) { Va = ib; Va.mascara = true; } return false; }
if (cb) Ta = ib; else Ua = ib;
return true;
});
if (db) break;
}
}
return Ta || Ua || Va;
}
function ma(Ha, Ia, Ja, Ka) {
Ka = Ka || {};
var La = d(), Ma = f(), Na = 0;
if (!Ma || !Ma.cotasInternas) return 0;
var Oa = da(Ha, ca(Ia)), Pa = m.alturaCota(Oa), Qa = m.COTA.texto_acima_da_linha_mm, Ra = Ia.k, Sa = m.COTA.texto_ao_lado_vertical_mm;
var Ta = Math.max(0.25, (Pa * 0.76 + Qa + 0.8) / Ra);
var Ua = g(Ka.moveis).map(function (Va) { var Wa = La.bbox(Va.pts); return Wa ? { minx: Wa[0], minz: Wa[1], maxx: Wa[2], maxz: Wa[3] } : null; }).filter(function (Va) { return !!Va; });
g(Ja).forEach(function (Va) {
var Wa = g(Va.pts); if (Wa.length < 3) return;
var Xa = Ma.cotasInternas([{ nome: Va.nome, pts: Wa.map(function (db) { return { x: db[0], z: db[1] }; }) }], { obstaculos: Ua, margem: Ta });
var Ya = Va.bbox || La.bbox(Wa), Za = !!Ya && Math.abs(La.areaPol(Wa) - (Ya[2] - Ya[0]) * (Ya[3] - Ya[1])) < 0.05, _a = 0;
var $a = [];
var ab = Xa.cotas;
if (!g(ab).length && Ka.forcar !== false && Ya && Math.abs(La.areaPol(Wa) - (Ya[2] - Ya[0]) * (Ya[3] - Ya[1])) < 0.12 * (Ya[2] - Ya[0]) * (Ya[3] - Ya[1])) {
var bb = (Ya[0] + Ya[2]) / 2, cb = (Ya[1] + Ya[3]) / 2;
ab = [{ tipo: "larg", a: Ya[0], b: Ya[2], fixo: cb, v: Ya[2] - Ya[0] }, { tipo: "alt", a: Ya[1], b: Ya[3], fixo: bb, v: Ya[3] - Ya[1] }];
}
ab.forEach(function (db) {
var eb = I(db.v), fb = m.largTexto(eb, Pa), gb = db.tipo === "larg", hb = gb ? Ya[1] : Ya[0], ib = gb ? Ya[3] : Ya[2], jb = null, kb = null;
if (fb + 1.0 > db.v * Ra) return;
if (m.grafico) { var lb = la(Ha, Ia, Wa, db, { tw: fb, h: Pa, sobe: Qa, lado: Sa, lo: hb, hi: ib, margem: Ta, feitas: $a }); if (lb) $a.push({ c: lb, val: eb, cruza: !lb.limpa, box: lb.box, tira: lb.tira }); return; }
var mb = [0]; if (Za) { for (var nb = 1; nb <= 60; nb++) mb.push(0.05 * nb, -0.05 * nb); }
for (var ob = 0; ob < mb.length && !jb; ob++) {
var pb = db.fixo + mb[ob]; if (pb < hb + Ta - 1e-6 || pb > ib - Ta + 1e-6) continue;
var qb = gb ? Ia.P(db.a, pb) : Ia.P(pb, db.b), rb = gb ? Ia.P(db.b, pb) : Ia.P(pb, db.a), sb = [(qb[0] + rb[0]) / 2, (qb[1] + rb[1]) / 2], tb, ub;
if (gb) { tb = [sb[0] - fb / 2 - 0.3, qb[1] - Qa - Pa * 0.76 - 0.2, sb[0] + fb / 2 + 0.3, qb[1] + 0.5]; ub = [qb[0] + 0.6, qb[1] - 0.3, rb[0] - 0.6, qb[1] + 0.3]; }
else { tb = [qb[0] - Sa - Pa * 0.76 - 0.2, sb[1] - fb / 2 - 0.3, qb[0] + 0.5, sb[1] + fb / 2 + 0.3]; ub = [qb[0] - 0.3, rb[1] + 0.6, qb[0] + 0.3, qb[1] - 0.6]; }
if (!Ha.livre(tb, 0.2)) continue;
if (g(Ha.tb).some(function (Jb) { return ka(Jb, ub, 0.1); })) continue;
var vb = $a.some(function (Jb) { return ka(Jb.tira, tb, 0.2) || ka(ub, Jb.box, 0.2); });
if (vb) continue;
var wb = { A0: qb, A1: rb, box: tb, tira: ub };
if (Ha.livre(ub, 0.05)) jb = wb; else if (!kb) kb = wb;
}
if (!jb && !kb && Ka.forcar !== false) {
var xb = [0]; for (var yb = 1; yb <= 80; yb++) xb.push(0.05 * yb, -0.05 * yb);
for (var zb = 0; zb < xb.length && !kb; zb++) {
var Ab = db.fixo + xb[zb];
var Bb = gb ? [db.a, Ab] : [Ab, db.b], Cb = gb ? [db.b, Ab] : [Ab, db.a];
if (!La.pontoEmPol([(Bb[0] + Cb[0]) / 2, (Bb[1] + Cb[1]) / 2], Wa) || !La.pontoEmPol([Bb[0] * 0.75 + Cb[0] * 0.25, Bb[1] * 0.75 + Cb[1] * 0.25], Wa) || !La.pontoEmPol([Bb[0] * 0.25 + Cb[0] * 0.75, Bb[1] * 0.25 + Cb[1] * 0.75], Wa)) continue;
var Db = Ia.P(Bb[0], Bb[1]), Eb = Ia.P(Cb[0], Cb[1]), Fb = [(Db[0] + Eb[0]) / 2, (Db[1] + Eb[1]) / 2], Gb, Hb;
if (gb) { Gb = [Fb[0] - fb / 2 - 0.3, Db[1] - Qa - Pa * 0.76 - 0.2, Fb[0] + fb / 2 + 0.3, Db[1] + 0.5]; Hb = [Db[0] + 0.6, Db[1] - 0.3, Eb[0] - 0.6, Db[1] + 0.3]; }
else { Gb = [Db[0] - Sa - Pa * 0.76 - 0.2, Fb[1] - fb / 2 - 0.3, Db[0] + 0.5, Fb[1] + fb / 2 + 0.3]; Hb = [Db[0] - 0.3, Eb[1] + 0.6, Db[0] + 0.3, Db[1] - 0.6]; }
if (g(Ha.tb).some(function (Jb) { return ka(Jb, Gb, 0.1) || ka(Jb, Hb, 0.1); })) continue;
if ($a.some(function (Jb) { return ka(Jb.tira, Gb, 0.2) || ka(Hb, Jb.box, 0.2); })) continue;
kb = { A0: Db, A1: Eb, box: Gb, tira: Hb, mascara: true };
}
}
var Ib = jb || kb;
if (!Ib) return;
$a.push({ c: Ib, val: eb, cruza: !jb, box: Ib.box, tira: Ib.tira });
});
$a.forEach(function (db) {
if (db.c.mascara) ia(Ha, db.box);
Ha.cota(db.c.A0[0], db.c.A0[1], db.c.A1[0], db.c.A1[1], 0, db.val, { desde: [false, false], semExt: true, txDesl: db.c.desl }); Na++; _a++;
if (db.cruza && Ka.cruza && Ka.cruza.indexOf(Va.nome) < 0) Ka.cruza.push(Va.nome);
});
if (!_a && Ka.semLugar) Ka.semLugar.push(Va.nome);
});
return Na;
}
function na(Ha, Ia, Ja, Ka, La, Ma, Na) {
var Oa = d(), Pa = c(), Qa = g(Ja.pts).map(function (wb) { return Ia.Pp(wb); }), Ra = Qa.length > 2 ? Oa.bbox(Qa) : null, Sa = Ia.P(Ja.cx, Ja.cz), Ta = K(La, Ma) + 1, Ua = Ma * 1.25, Va = 55, Wa = [], Xa = [], Ya = null, Za = 1e18, _a, $a, ab;
if (!Ra) return false;
var bb = Na.area || [Ra[0] - Va, Ra[1] - Va, Ra[2] + Va, Ra[3] + Va], cb = [Math.min(Ra[0], Sa[0] - Va), Math.min(Ra[1], Sa[1] - Va), Math.max(Ra[2], Sa[0] + Va), Math.max(Ra[3], Sa[1] + Va)];
var db = g(Ha.tb).filter(function (wb) { return ka(wb, cb, 0); }), eb = [], fb = [];
g(Ha.sg).forEach(function (wb, xb) { if (Math.max(wb[0], wb[2]) < cb[0] || Math.min(wb[0], wb[2]) > cb[2] || Math.max(wb[1], wb[3]) < cb[1] || Math.min(wb[1], wb[3]) > cb[3]) return; (g(Ha.sgc)[xb] === Na.tubo ? fb : eb).push(wb); });
function gb(wb, xb) { for (var yb = 0; yb < wb.length; yb++) if (Pa.dentroCaixa(wb[yb], xb)) return false; return true; }
function hb(wb, xb) { return [wb[0] - xb, wb[1] - xb, wb[2] + xb, wb[3] + xb]; }
function ib(wb, xb) { return !db.some(function (yb) { return ka(yb, wb, xb); }); }
function jb(wb, xb, yb) { var zb = (xb[0] - wb[0]) * (yb[3] - yb[1]) - (xb[1] - wb[1]) * (yb[2] - yb[0]), Ab, Bb; if (Math.abs(zb) < 1e-12) return false; Ab = ((yb[0] - wb[0]) * (yb[3] - yb[1]) - (yb[1] - wb[1]) * (yb[2] - yb[0])) / zb; Bb = ((yb[0] - wb[0]) * (xb[1] - wb[1]) - (yb[1] - wb[1]) * (xb[0] - wb[0])) / zb; return Ab >= 0 && Ab <= 1 && Bb >= 0 && Bb <= 1; }
function kb(wb) { var xb = 1e9; Qa.forEach(function (yb, zb) { var Ab = Qa[(zb + 1) % Qa.length], Bb = Ab[0] - yb[0], Cb = Ab[1] - yb[1], Db = Bb * Bb + Cb * Cb, Eb = Db ? Math.max(0, Math.min(1, ((wb[0] - yb[0]) * Bb + (wb[1] - yb[1]) * Cb) / Db)) : 0; xb = Math.min(xb, Math.hypot(wb[0] - yb[0] - Eb * Bb, wb[1] - yb[1] - Eb * Cb)); }); return xb; }
var lb = null, mb = Qa.length > 2 ? Oa.bbox(Qa) : null, nb = [Ma, Ma * 0.9, Math.max(1.8, Ma * 0.82)], ob;
for (ob = 0; ob < nb.length && !lb; ob++) {
var pb = K(La, nb[ob]) + 0.4, qb = nb[ob] * 1.1;
for ($a = mb[1] + qb / 2; $a <= mb[3] - qb / 2; $a += 0.6) for (_a = mb[0] + pb / 2; _a <= mb[2] - pb / 2; _a += 0.6) {
var rb = [_a - pb / 2, $a - qb / 2, _a + pb / 2, $a + qb / 2];
if (lb && Math.hypot(_a - Sa[0], $a - Sa[1]) >= lb.d) continue;
if (![[rb[0], rb[1]], [rb[2], rb[1]], [rb[0], rb[3]], [rb[2], rb[3]]].every(function (wb) { return Oa.pontoEmPol(wb, Qa); })) continue;
if (!ib(rb, 0.4) || !gb(fb, hb(rb, 0.4)) || sa(Ia, Na.paredes, rb)) continue;
lb = { x: _a, y: $a, d: Math.hypot(_a - Sa[0], $a - Sa[1]), h: nb[ob], b: rb };
}
}
if (lb) { if (!gb(eb, lb.b)) ia(Ha, [lb.b[0] - 0.1, lb.b[1] - 0.1, lb.b[2] + 0.1, lb.b[3] + 0.1]); Ha.texto(lb.x, lb.y + lb.h * 0.36, La, lb.h, { al: "C" }); return true; }
[true, false].forEach(function (wb) {
if (Wa.length) return;
for ($a = Ra[1] + 0.8; $a < Ra[3]; $a += 1.1) for (_a = Ra[0] + 0.8; _a < Ra[2]; _a += 1.1) {
var xb = [_a - 0.6, $a - 0.6, _a + 0.6, $a + 0.6];
if (Oa.pontoEmPol([_a, $a], Qa) && kb([_a, $a]) >= 0.9 && ib(xb, 0.2) && gb(fb, xb) && (!wb || gb(eb, xb))) Wa.push([_a, $a]);
}
});
if (!Wa.length) return false;
var sb = g(Ka).filter(function (wb) { return wb !== Ja && g(wb.pts).length > 2; }).map(function (wb) { return wb.pts.map(function (xb) { return Ia.Pp(xb); }); });
for ($a = Math.max(bb[1], Sa[1] - Va) + Ua / 2; $a <= Math.min(bb[3], Sa[1] + Va) - Ua / 2; $a += 1.5) for (_a = Math.max(bb[0], Sa[0] - Va) + Ta / 2; _a <= Math.min(bb[2], Sa[0] + Va) - Ta / 2; _a += 1.5) Xa.push([_a, $a, Math.hypot(_a - Sa[0], $a - Sa[1])]);
Xa.sort(function (wb, xb) { return wb[2] - xb[2]; });
var tb = Wa.reduce(function (wb, xb) { return Math.max(wb, Math.hypot(xb[0] - Sa[0], xb[1] - Sa[1])); }, 0);
function ub(wb, xb) {
for (ab = 0; ab < Xa.length && xb > 0 && Xa[ab][2] - tb - Ta / 2 - 1 <= Za; ab++) {
var yb = Xa[ab], zb = [yb[0] - Ta / 2, yb[1] - Ua / 2, yb[0] + Ta / 2, yb[1] + Ua / 2];
if (!ib(zb, 0.6) || !gb(fb, hb(zb, 0.5)) || !gb(eb, hb(zb, 0.5)) || sa(Ia, Na.paredes, zb)) continue;
xb--;
var Ab = sb.some(function (Bb) { return Oa.pontoEmPol([yb[0], yb[1]], Bb) || Oa.pontoEmPol([zb[0], yb[1]], Bb) || Oa.pontoEmPol([zb[2], yb[1]], Bb); }) ? 30 : 0;
[[zb[0] - 0.7, yb[1]], [zb[2] + 0.7, yb[1]], [yb[0], zb[1] - 0.5], [yb[0], zb[3] + 0.5]].forEach(function (Bb, Cb) {
Wa.map(function (Db) { return { q: Db, d: Math.hypot(Db[0] - Bb[0], Db[1] - Bb[1]) + Ab + (Cb > 1 ? 1.5 : 0) }; }).sort(function (Db, Eb) { return Db.d - Eb.d; }).slice(0, wb).forEach(function (Db) {
if (Db.d >= Za) return;
if (db.some(function (Fb) { return !!Pa.dentroCaixa([Bb[0], Bb[1], Db.q[0], Db.q[1]], [Fb[0] - 0.3, Fb[1] - 0.3, Fb[2] + 0.3, Fb[3] + 0.3]); })) return;
var Eb = Db.d + 6 * fb.filter(function (Fb) { return jb(Bb, Db.q, Fb); }).length + 0.3 * Math.min(12, eb.filter(function (Fb) { return jb(Bb, Db.q, Fb); }).length);
if (Eb < Za) { Za = Eb; Ya = { c: yb, de: Bb, ate: Db.q }; }
});
});
}
}
ub(5, Infinity);
if (!Ya) ub(60, 600);
if (!Ya) return false;
var vb = []; for (ab = 0; ab < 8; ab++) vb.push([Ya.ate[0] + 0.45 * Math.cos(ab * Math.PI / 4), Ya.ate[1] + 0.45 * Math.sin(ab * Math.PI / 4)]);
Ha.linha(Ya.de[0], Ya.de[1], Ya.ate[0], Ya.ate[1], "ARQ-LIDER"); Ha.cheio(vb, "#000", ' data-cam="ARQ-LIDER"');
Ha.texto(Ya.c[0], Ya.c[1] - Ua / 2 + Ma * 0.98, La, Ma, { al: "C" });
(Ha._guias = Ha._guias || []).push([Ya.de[0], Ya.de[1], Ya.ate[0], Ya.ate[1]]);
return true;
}
function oa(Ha) {
var Ia = Ha.length / 2, Ja = -1, Ka; for (Ka = 0; Ka < Ha.length; Ka++) if (Ha.charAt(Ka) === " " && (Ja < 0 || Math.abs(Ka - Ia) < Math.abs(Ja - Ia))) Ja = Ka;
return Ja > 0 ? [Ha.slice(0, Ja), Ha.slice(Ja + 1)] : null;
}
function pa(Ha, Ia) {
var Ja = Ha._ocup, Ka = Ha.sg, La = Ha.sgc; Ha._ocup = null; Ha.sg = []; Ha.sgc = []; Ha._obstN = -1;
Ka.forEach(function (Ma, Na) { if (/COTA|NIVEL/.test(La[Na] || "")) { Ha.sg.push(Ma); Ha.sgc.push(La[Na]); } });
try { return Ia(); } finally { Ha._ocup = Ja; Ha.sg = Ka; Ha.sgc = La; Ha._obstN = -1; }
}
function qa(Ha, Ia, Ja, Ka, La) {
La = La || {};
var Ma = Ia.P(Ja.cx, Ja.cz), Na = Ja.bbox || d().bbox(Ja.pts), Oa = Ia.P(Na[0], Na[1]), Pa = Ia.P(Na[2], Na[3]);
var Qa = [Oa[0] + 0.5, Oa[1] + 0.5, Pa[0] - 0.5, Pa[1] - 0.5], Ra = g(Ja.pts).length > 2 ? Ja.pts.map(function (Za) { return Ia.Pp(Za); }) : null, Sa = [];
Ka.forEach(function (Za) {
var _a = Za.filter(function (ab) { return !!ab; }), $a = _a.length && _a[0].h ? oa(_a[0].t) : null;
Sa.push(_a); if ($a) Sa.push([{ t: $a[0], h: _a[0].h, cor: _a[0].cor }, { t: $a[1], h: _a[0].h, cor: _a[0].cor }].concat(_a.slice(1)));
});
var Ta = L(Ha, Ma, null, Qa, { jogos: Sa, h: 2.4, poli: Ra, fundo: La.fundo });
if (Ta || !Ra) return Ta;
var Ua = Ha._ocup, Va = Ha.sg, Wa = Ha.sgc, Xa = [], Ya = [];
Va.forEach(function (Za, _a) { if (/ARCO|PAREDE/.test(Wa[_a] || "")) { Xa.push(Za); Ya.push(Wa[_a]); } });
Ha._ocup = null; Ha.sg = Xa; Ha.sgc = Ya; Ha._obstN = -1;
try {
Ta = L(Ha, Ma, null, Qa, { jogos: Sa, h: 2.4, poli: Ra, fundo: true, fatores: [1, 0.9, 0.8, 0.7, 0.62] });
if (!Ta) { Ha.sg = []; Ha.sgc = []; Ha._obstN = -1; Ta = L(Ha, Ma, null, Qa, { jogos: Sa, h: 2.4, poli: Ra, fundo: true, fatores: [1, 0.9, 0.8, 0.7] }); }
} finally { Ha._ocup = Ua; Ha.sg = Va; Ha.sgc = Wa; Ha._obstN = -1; }
return Ta;
}
function ra(Ha, Ia, Ja, Ka) {
Ka = Ka || {};
var La = [];
Ja.forEach(function (Ma) {
var Na = Ia.P(Ma.cx, Ma.cz), Oa = Ma.bbox || d().bbox(Ma.pts), Pa = Ia.P(Oa[0], Oa[1]), Qa = Ia.P(Oa[2], Oa[3]);
var Ra = [Pa[0] + 0.5, Pa[1] + 0.5, Qa[0] - 0.5, Qa[1] - 0.5];
var Sa = { t: h(Ma.nome).toUpperCase(), h: r.hLetra.rotulo }, Ta = { t: "A = " + H(Ma.area, 2) + " m²" }, Ua = { t: "Piso: " + Ma.piso }, Va = { t: "PD = " + H(Ma.pe, 2) + " m" };
var Wa = [];
if (Ka.completo) Wa.push([Sa, Ta, Ma.piso && !m.grafico ? Ua : null, Va]);
Wa.push([Sa, Ta]);
Wa.push([Sa]);
Wa = Wa.map(function (Ya) { return Ya.filter(function (Za) { return !!Za; }); });
var Xa = m.grafico ? qa(Ha, Ia, Ma, Wa) : L(Ha, Na, null, Ra, { jogos: Wa, h: 2.4 });
if (!Xa && Ka.guia) Xa = na(Ha, Ia, Ma, Ja, h(Ma.nome).toUpperCase(), 2.2, Ka.guia);
if (!Xa && Ka.forcar !== false) Xa = ja(Ha, Na, h(Ma.nome).toUpperCase(), 2.4, g(Ma.pts).map(function (Ya) { return Ia.Pp(Ya); }));
if (!Xa) La.push(Ma.nome);
});
return La;
}
function sa(Ha, Ia, Ja, Ka) {
var La = d();
return g(Ia).some(function (Ma) {
var Na = g(Ma && Ma.pts); if (Na.length < 3) return false;
var Oa = Na.map(function (Sa) { return Ha.Pp(Sa); }), Pa = La.bbox(Oa); if (!Pa || !ka(Pa, Ja, 0)) return false;
for (var Qa = Ja[1]; Qa <= Ja[3] + 1e-6; Qa += (Ja[3] - Ja[1]) / 2) for (var Ra = Ja[0]; Ra <= Ja[2] + 1e-6; Ra += 1) if (La.pontoEmPol([Ra, Qa], Oa) !== !!Ka) return !Ka;
return !!Ka;
});
}
function ta(Ha, Ia, Ja, Ka, La, Ma, Na, Oa, Pa) {
var Qa = Ia.P(Ja.x, Ja.z), Ra = Ia.P(Ja.x + Na[0], Ja.z + Na[1])[0] < Qa[0] ? -1 : 1, Sa = Ka.espessura / 2 * Ia.k + La / 2 + 1.1, Ta = Math.max(i(Ja.largura, 1) * Ia.k / 2 + Ma * 2.7, Ma * 4);
var Ua = Object.keys(Oa).map(function (eb) { return Oa[eb]; }), Va = [], Wa = null, Xa, Ya, Za, _a, $a;
for (Xa = 1; Xa >= -1; Xa -= 2) for (Ya = 0; Ya <= 20; Ya += 2.5) for (Za = 0; Za <= Ta + 1e-6; Za += Ma * 0.9) for (_a = Za ? -1 : 1; _a <= 1; _a += 2) {
var ab = [Qa[0] + Ra * Xa * (Sa + Ya), Qa[1] + _a * Za], bb = [ab[0] - La / 2, ab[1] - Ma * 0.5, ab[0] + La / 2, ab[1] + Ma * 0.5];
Va.push({ c: ab, b: bb, preco: (sa(Ia, Pa.ambientes, bb, true) ? 0 : 1.5) + Ya * 0.3 + Za * 0.1 + (Xa < 0 ? 0.05 : 0) });
}
Va.sort(function (eb, fb) { return eb.preco - fb.preco; });
for ($a = 0; $a < Va.length && !(Wa && Va[$a].preco >= Wa.total); $a++) {
var cb = Va[$a];
if (g(Ha.tb).some(function (eb) { return ka(eb, cb.b, 0.1); }) || sa(Ia, Ua, cb.b)) continue;
var db = Ha.livre(cb.b, 0.25) ? 0 : g(Ha._obst).filter(function (eb) { return !!c().dentroCaixa(eb, cb.b); }).length || 1;
if (db && Pa.forcar === false) continue;
if (!Wa || cb.preco + db * 8 < Wa.total) Wa = { total: cb.preco + db * 8, c: cb.c, b: cb.b, corta: db };
}
if (!Wa) return false;
if (Wa.corta) ia(Ha, [Wa.b[0] - 0.2, Wa.b[1] - 0.1, Wa.b[2] + 0.2, Wa.b[3] + 0.1]);
Ha.texto(Wa.c[0], Wa.c[1], Ja.cod, Ma, { al: "C", meio: true });
return true;
}
function ua(Ha, Ia, Ja, Ka) {
var La = 1.8, Ma = 3.2, Na = [], Oa = Object.keys(Ka).map(function (Pa) { return Ka[Pa]; });
Ja.forEach(function (Pa) {
var Qa = Ka[Pa.parede]; if (!Qa || !Pa.cod) return;
var Ra = i(Pa.rotY, Qa.rotY), Sa = [Math.sin(Ra), Math.cos(Ra)], Ta = [Math.cos(Ra), -Math.sin(Ra)], Ua = Math.max(5.2, K(Pa.cod, La) + 2), Va = Ia.P(Pa.x, Pa.z);
var Wa = Pa.tipo === "porta" && !/correr/i.test(h(Pa.famId)) && Pa.abreFora ? -1 : 1, Xa = Math.abs(Sa[0]) > 0.7, Ya = Qa.espessura / 2 * Ia.k + (Xa ? Ua : Ma) / 2 + 0.9, Za = [], _a = null, $a;
[0, 1.6, 3.2, 5.2, 7.5].forEach(function (gb) { [1, -1].forEach(function (hb) { [0, 1, -1, 2, -2, 3, -3].forEach(function (ib) {
Za.push({ g: Ya + gb, s: hb, t: ib * (Xa ? Ma : Ua) * 0.6, p: gb + Math.abs(ib) * 1.1 + (hb > 0 ? 0 : 0.8) });
}); }); });
Za.sort(function (gb, hb) { return gb.p - hb.p; });
for ($a = 0; $a < 2 && !_a; $a++) for (var ab = 0; ab < Za.length && !_a; ab++) {
var bb = Za[ab], cb = Va[0] + Sa[0] * Wa * bb.s * bb.g + Ta[0] * bb.t, db = Va[1] + Sa[1] * Wa * bb.s * bb.g + Ta[1] * bb.t, eb = [cb - Ua / 2, db - Ma / 2, cb + Ua / 2, db + Ma / 2];
if (g(Ha.tb).some(function (gb) { return ka(gb, eb, 0.3); }) || sa(Ia, Oa, eb)) continue;
if (!$a && !Ha.livre(eb, 0.2)) continue;
_a = [cb, db, eb];
}
if (!_a) { Na.push(Pa.cod); return; }
var fb = Ma / 2;
Ha.add('<rect x="' + j(_a[2][0]) + '" y="' + j(_a[2][1]) + '" width="' + j(Ua) + '" height="' + j(Ma) + '" rx="' + j(fb) + '" ry="' + j(fb) + '" fill="#fff" stroke="' + m.CORES.preto + '" stroke-width="0.13" data-cam="ARQ-SIMBOLO"/>');
Ha.texto(_a[0], _a[1], Pa.cod, La, { al: "C", meio: true });
});
return Na;
}
function va(Ha, Ia, Ja, Ka, La) {
if (La && La.placa) return ua(Ha, Ia, Ja, Ka);
var Ma = r.hLetra.vao, Na = [], Oa = !!(La && La.medidas);
Ja.forEach(function (Pa) {
var Qa = Ka[Pa.parede]; if (!Qa) return;
var Ra = Pa.cod; if (Oa) { var Sa = function (hb) { return (Math.round(hb * 100) / 100).toFixed(2).replace(".", ","); }; var Ta = {}; Object.keys(Pa).forEach(function (hb) { Ta[hb] = Pa[hb]; }); var Ua = Pa.folha || Pa; Ta.cod = Pa.cod + " " + Sa(Ua.largura) + "x" + Sa(Ua.altura) + (Pa.tipo === "janela" ? "/" + Sa(Pa.peitoril) : ""); Pa = Ta; } void Ra;
var Va = i(Pa.rotY, Qa.rotY), Wa = [Math.sin(Va), Math.cos(Va)], Xa = Qa.espessura / 2 + (Ma * 0.9 + 1.3) / Ia.k, Ya = K(Pa.cod, Ma);
var Za = [1, -1, 2, -2].concat(Oa ? [3, -3, 4, -4] : []).map(function (hb) { var ib = Math.abs(hb) === 2 ? 1.9 : (Math.abs(hb) === 3 ? 3.0 : (Math.abs(hb) === 4 ? 4.2 : 1)); return Ia.P(Pa.x + Wa[0] * Xa * ib * (hb > 0 ? 1 : -1), Pa.z + Wa[1] * Xa * ib * (hb > 0 ? 1 : -1)); });
if (Oa && Math.abs(Ia.P(Pa.x + Wa[0], Pa.z + Wa[1])[0] - Ia.P(Pa.x, Pa.z)[0]) / Ia.k > 0.7) { if (!ta(Ha, Ia, Pa, Qa, Ya, Ma, Wa, Ka, La)) Na.push(Pa.cod); return; }
var _a = false;
for (var $a = 0; $a < Za.length && !_a; $a++) {
var ab = Za[$a];
if (Ha.livre([ab[0] - Ya / 2, ab[1] - Ma * 0.5, ab[0] + Ya / 2, ab[1] + Ma * 0.5], 0.25)) { Ha.texto(ab[0], ab[1], Pa.cod, Ma, { al: "C", meio: true }); _a = true; }
}
if (!_a && !(La && La.forcar === false)) {
var bb = [1, -1, 1.5, -1.5, 2.2, -2.2, 3, -3], cb = [0, 1, -1, 2, -2], db = [];
bb.forEach(function (hb) { cb.forEach(function (ib) { db.push([hb, ib]); }); });
for (var eb = 0; eb < db.length && !_a; eb++) {
var fb = Ia.P(Pa.x + Wa[0] * Xa * db[eb][0] + Math.cos(Va) * Ya / Ia.k * 0.55 * db[eb][1], Pa.z + Wa[1] * Xa * db[eb][0] - Math.sin(Va) * Ya / Ia.k * 0.55 * db[eb][1]), gb = [fb[0] - Ya / 2, fb[1] - Ma * 0.5, fb[0] + Ya / 2, fb[1] + Ma * 0.5];
if (g(Ha.tb).some(function (hb) { return ka(hb, gb, 0.1); })) continue;
ia(Ha, [gb[0] - 0.2, gb[1] - 0.1, gb[2] + 0.2, gb[3] + 0.1]);
Ha.texto(fb[0], fb[1], Pa.cod, Ma, { al: "C", meio: true }); _a = true;
}
}
if (!_a) Na.push(Pa.cod);
});
return Na;
}
function wa(Ha, Ia, Ja, Ka, La) {
La = La || 7;
var Ma = (Ka || 0) * Math.PI / 180, Na = -Math.sin(Ma), Oa = -Math.cos(Ma), Pa = -Oa, Qa = Na;
Ha.circ(Ia, Ja, La, "ARQ-SIMBOLO");
Ha.cheio([[Ia + Na * La * 1.35, Ja + Oa * La * 1.35], [Ia + Pa * La * 0.38, Ja + Qa * La * 0.38], [Ia - Pa * La * 0.38, Ja - Qa * La * 0.38]], "#000");
Ha.linha(Ia - Na * La, Ja - Oa * La, Ia + Na * La * 0.2, Ja + Oa * La * 0.2, "ARQ-SIMBOLO");
Ha.texto(Ia + Na * La * 1.35 + Na * 1.0, Ja + Oa * La * 1.35 + Oa * 1.0 + (Oa < -0.5 ? -0.8 : 0.9), "N", 3.4, { al: "C", meio: true });
}
function xa(Ha, Ia, Ja, Ka, La) {
var Ma = La / 5, Na = 1.6;
for (var Oa = 0; Oa < 5; Oa++) {
var Pa = Ia + Oa * Ma * Ka;
Ha.ret(Pa, Ja, Ma * Ka, Na, "ARQ-SIMBOLO");
if (Oa % 2 === 0) Ha.add('<rect x="' + j(Pa) + '" y="' + j(Ja) + '" width="' + j(Ma * Ka) + '" height="' + j(Na) + '" fill="#000" stroke="none"/>');
Ha.texto(Pa, Ja - 0.9, H(Oa * Ma, Ma % 1 ? 1 : 0), 2.1, { al: "C" });
}
Ha.texto(Ia + La * Ka, Ja - 0.9, H(La, 0) + " m", 2.1, { al: "C" });
}
function ya(Ha, Ia, Ja, Ka, La, Ma) {
if (m.visual && Ma === "ARQ-EIXO" && !(m.visualCorte || m.visual).nivel.ver) return;
var Na = Math.abs(Ja - La) < 0.01, Oa = Math.abs(Ia - Ka) < 0.01, Pa = 0.7, Qa = [];
if (!m.grafico || !(Na || Oa)) { Ha.linha(Ia, Ja, Ka, La, Ma); return; }
var Ra = Na ? 0 : 1, Sa = Na ? Ja : Ia, Ta = Na ? Ia : Ja, Ua = Na ? Ka : La, Va = Ta <= Ua ? 1 : -1, Wa = Math.min(Ta, Ua), Xa = Math.max(Ta, Ua);
g(Ha.tb).forEach(function (ab) { if (ab[1 - Ra] - 0.2 < Sa && ab[3 - Ra] + 0.2 > Sa && ab[Ra + 2] + Pa > Wa && ab[Ra] - Pa < Xa) Qa.push([ab[Ra] - Pa, ab[Ra + 2] + Pa]); });
Qa.sort(function (ab, bb) { return ab[0] - bb[0]; });
var Ya = Wa, Za = [];
Qa.forEach(function (ab) { if (ab[0] > Ya) Za.push([Ya, ab[0]]); Ya = Math.max(Ya, ab[1]); });
if (Ya < Xa) Za.push([Ya, Xa]);
if (Va < 0) Za = Za.reverse().map(function (ab) { return [ab[1], ab[0]]; });
if (m.visual && (Ma === "ARQ-EIXO" || Ma === "ARQ-CORTE")) {
var _a = m.visualCorte || m.visual, $a = Ma === "ARQ-EIXO" ? { w: _a.nivel.pena, c: _a.nivel.corLinha || _a.nivel.cor, tr: _a.nivel.traco } : { w: _a.secao.pena * 0.7, c: _a.secao.cor, tr: _a.secao.traco };
Za.forEach(function (ab) { var bb = Na ? [ab[0], Sa, ab[1], Sa] : [Sa, ab[0], Sa, ab[1]]; Ha._cam = Ma; Ha.traco([[bb[0], bb[1]], [bb[2], bb[3]]], false); Ha._cam = null; Ha.add(m._motorVisual().svgMm([{ l: bb, w: $a.w, c: $a.c, tr: $a.tr }], function (cb, db) { return [cb, db]; }, { cam: Ma })); });
return;
}
Za.forEach(function (ab) { if (Na) Ha.linha(ab[0], Sa, ab[1], Sa, Ma); else Ha.linha(Sa, ab[0], Sa, ab[1], Ma); });
}
function za(Ha, Ia, Ja, Ka, La) {
var Ma = Ja[0] - Ia[0], Na = Ja[1] - Ia[1], Oa = l(Ma, Na), Pa = Ma / Oa, Qa = Na / Oa, Ra = -Qa * La, Sa = Pa * La;
if (m.visual) {
var Ta = m.visual.secao, Ua = m._motorVisual(); Ha._cam = "ARQ-CORTE"; Ha.traco([Ia, Ja], false); Ha._cam = null;
Ha.add(Ua.svgMm([{ l: [0, 0, 1, 0], w: Ta.pena, c: Ta.cor, tr: Ta.traco }], function (Va) { return Va ? Ja : Ia; }, { cam: "ARQ-CORTE" }));
[[Ia, -1, "ini"], [Ja, 1, "fim"]].forEach(function (Va) {
var Wa = Va[0], Xa = Va[1], Ya = Ta.r, Za = [0, 6, 10, 14, 18], _a, $a = 0, ab = false;
for (_a = 0; _a < Za.length && !ab; _a++) { var bb = Wa[0] + Xa * Pa * (Za[_a] + Ya) + Ra * Ya * 0.3, cb = Wa[1] + Xa * Qa * (Za[_a] + Ya) + Sa * Ya * 0.3; if (Ha.livre([bb - Ya * 1.3, cb - Ya * 1.3, bb + Ya * 1.3, cb + Ya * 1.3], 0.2)) { ab = true; $a = Za[_a]; } }
if ($a) Ha.add(Ua.svgMm([{ l: [0, 0, 1, 0], w: Ta.pena, c: Ta.cor }], function (fb) { return [Wa[0] + Xa * Pa * $a * fb, Wa[1] + Xa * Qa * $a * fb]; }, { cam: "ARQ-CORTE" }));
Ha.mascaras = Ha.mascaras || []; var db = Wa[0] + Xa * Pa * ($a + Ya), eb = Wa[1] + Xa * Qa * ($a + Ya); Ha.mascaras.push([db - Ya, eb - Ya, db + Ya, eb + Ya]);
Ha.pecas(Ua.secao(m.visual, { letra: Ka }, Va[2]), function (fb, gb) { return [Wa[0] + Xa * Pa * ($a + fb) + Ra * gb, Wa[1] + Xa * Qa * ($a + fb) + Sa * gb]; }, "ARQ-SIMBOLO");
});
return;
}
ya(Ha, Ia[0], Ia[1], Ja[0], Ja[1], "ARQ-CORTE");
[Ia, Ja].forEach(function (Va, Wa) {
var Xa = Wa === 0 ? -Pa : Pa, Ya = Wa === 0 ? -Qa : Qa;
Ha.linha(Va[0], Va[1], Va[0] + Ra * 4, Va[1] + Sa * 4, "ARQ-PAREDE");
var Za = 2.6, _a = K(Ka + Ka, Za), $a = Math.max(3.4, _a / 2 + 0.9), ab = false, bb = [$a + 6, $a + 10, $a + 14, $a + 18], cb = 0, db = 0, eb;
for (eb = 0; eb < bb.length && !ab; eb++) {
cb = Va[0] + Xa * bb[eb]; db = Va[1] + Ya * bb[eb];
if (Ha.livre([cb - $a - 0.5, db - $a - 0.5, cb + $a + 0.5, db + $a + 0.5], 0.3)) ab = true;
}
if (!ab) { cb = Va[0] + Xa * bb[0]; db = Va[1] + Ya * bb[0]; }
Ha.linha(Va[0], Va[1], cb - Xa * $a, db - Ya * $a, "ARQ-CORTE");
Ha.add('<circle cx="' + j(cb) + '" cy="' + j(db) + '" r="' + j($a) + '" fill="#fff" stroke="none"/>');
if (m.grafico) (Ha.mascaras = Ha.mascaras || []).push([cb - $a, db - $a, cb + $a, db + $a]);
Ha.circ(cb, db, $a, "ARQ-SIMBOLO");
Ha.texto(cb, db + Za * 0.36, Ka + Ka, Za, { al: "C" });
var fb = cb + Ra * ($a + 0.2), gb = db + Sa * ($a + 0.2), hb = cb + Ra * ($a + 3.6), ib = db + Sa * ($a + 3.6), jb = 1.5;
Ha.cheio([[hb, ib], [fb - Sa * jb, gb + Ra * jb], [fb + Sa * jb, gb - Ra * jb]], "#000", ' data-cam="ARQ-SIMBOLO"');
});
}
function Aa(Ha, Ia, Ja, Ka) {
var La = g(Ja.cands).length ? Ja.cands : [Ja.coord], Ma = La[0];
for (var Na = 0; Na < La.length; Na++) {
var Oa = Ja.pu0 != null ? Ja.pu0 : Ja.u0, Pa = Ja.pu1 != null ? Ja.pu1 : Ja.u1, Qa = La[Na], Ra = Ja.eixo === "x" ? Ia.P(Oa - Ka, Qa) : Ia.P(Qa, Oa - Ka), Sa = Ja.eixo === "x" ? Ia.P(Pa + Ka, Qa) : Ia.P(Qa, Pa + Ka);
var Ta = (Sa[0] - Ra[0]), Ua = (Sa[1] - Ra[1]), Va = l(Ta, Ua), Wa = Ua / Va, Xa = -Ta / Va;
if (!Ha.cortaTexto(Ra[0], Ra[1], Sa[0], Sa[1]) && !Ha.cortaTexto(Ra[0], Ra[1], Ra[0] + Wa * 22, Ra[1] + Xa * 22) && !Ha.cortaTexto(Sa[0], Sa[1], Sa[0] + Wa * 22, Sa[1] + Xa * 22)) { Ma = Qa; break; }
}
return Ma;
}
function Ba(Ha, Ia, Ja) {
var Ka = Ia.coluna, La = Ia.carimbo, Ma = Ka.x + 4, Na = Ka.w - 7, Oa = La.y - 3, Pa = Ka.y + 4, Qa = Ha.E.T, Ra = m.TEXTOS.legenda;
var Sa = [Ra, Ra * 0.92, Ra * 0.84, Ra * 0.76, Ra * 0.68].filter(function (ab) { return ab >= Qa.minimo - 1e-9; }), Ta = null, Ua = true;
if (Sa[Sa.length - 1] > Qa.minimo + 1e-9) Sa.push(Qa.minimo);
var Va = m.TEXTOS.legenda_titulo, Wa = m.LEGENDAS.demolir_construir;
function Xa(ab) { return m.maiusc((ab && typeof ab === "object") ? ab.t : ab); }
function Ya(ab) {
var bb = 0;
Ja.forEach(function (cb) {
if (cb.quadro) { bb += Wa.linha_titulo + g(cb.quadro.itens).length * Wa.linha + Wa.obs_abaixo + Ra * 0.76 + 0.8 + 3.5; return; }
bb += Va * 0.76 + Va * 0.55 + 1.5;
g(cb.itens).forEach(function (db, eb) {
var fb = cb.numerar ? (eb + 1) + "- " : "- ", gb = m.largTexto(fb, ab);
bb += m.quebrar(Xa(db), ab, Na - gb).length * ab * 1.42 + 0.7;
});
bb += 3.5;
});
return bb;
}
for (var Za = 0; Za < Sa.length; Za++) { if (Ya(Sa[Za]) <= Oa - Pa) { Ta = Sa[Za]; break; } }
if (!Ta) { Ta = Sa[Sa.length - 1]; Ua = false; }
var _a = Ta, $a = Oa - Ya(_a);
Ha.linha(Ka.x, Ka.y, Ka.x, La.y, "ARQ-MOLDURA");
Ja.forEach(function (ab) {
if (ab.quadro) {
var bb = m.quadroLegendas(Ha, Ma, $a, Math.min(Wa.largura, Na), ab.quadro.itens, {});
$a += bb.h + 3.5; return;
}
Ha.texto(Ma, $a + Va * 0.76, m.maiusc(ab.titulo), Va);
$a += Va * 0.76 + Va * 0.55 + 1.5;
g(ab.itens).forEach(function (cb, db) {
var eb = (cb && typeof cb === "object") ? cb : { t: h(cb) }, fb = ab.numerar ? (db + 1) + "- " : "- ", gb = m.largTexto(fb, _a);
var hb = m.quebrar(m.maiusc(eb.t), _a, Na - gb);
Ha.texto(Ma, $a + _a * 0.76, fb, _a, { cor: eb.cor });
hb.forEach(function (ib) { Ha.texto(Ma + gb, $a + _a * 0.76, ib, _a, { cor: eb.cor }); $a += _a * 1.42; });
$a += 0.7;
});
$a += 3.5;
});
return Ua;
}
function Ca(Ha, Ia, Ja) {
var Ka = [Ia[0], Ia[1]], La = [Ia[2], Ia[3]];
if (Ha.pontoEmPol(Ka, Ja) || Ha.pontoEmPol(La, Ja)) return true;
for (var Ma = 0; Ma < 4; Ma++) if (Ha.interSegSeg(Ka, La, Ja[Ma], Ja[(Ma + 1) % 4])) return true;
return false;
}
function Da(Ha) { var Ia = Ha.map(function (Ka) { return Ka[0]; }), Ja = Ha.map(function (Ka) { return Ka[1]; }); return [Math.min.apply(null, Ia), Math.min.apply(null, Ja), Math.max.apply(null, Ia), Math.max.apply(null, Ja)]; }
function Ea(Ha, Ia) {
var Ja = [(Ha[0][0] + Ha[1][0] + Ha[2][0] + Ha[3][0]) / 4, (Ha[0][1] + Ha[1][1] + Ha[2][1] + Ha[3][1]) / 4];
return Ha.map(function (Ka) { var La = Ka[0] - Ja[0], Ma = Ka[1] - Ja[1], Na = l(La, Ma) || 1; return [Ka[0] - La / Na * Ia, Ka[1] - Ma / Na * Ia]; });
}
function Fa(Ha, Ia, Ja) {
var Ka = d(), La = c(), Ma = { textoTexto: [], textoLinha: [], foraJanela: [], n: { textos: g(Ha.caixas).length, segmentos: Ha.sg.length } };
var Na = g(Ha.caixas), Oa = Ja || null;
Ma.textoTexto = La.sobreposicoes(Na, 0.15).map(function (Qa) { return Qa[0] + " × " + Qa[1]; });
var Pa = [];
Ha.sg.forEach(function (Qa, Ra) { var Sa = Ha.sgc[Ra] || "ARQ-SIMBOLO"; if (!v.test(Sa)) Pa.push({ s: Qa, cam: Sa }); });
Na.forEach(function (Qa) {
var Ra = Ea(Qa.p, 0.12), Sa = Da(Ra);
if (g(Ha.mascaras).some(function (Wa) { var Xa = (Sa[0] + Sa[2]) / 2, Ya = (Sa[1] + Sa[3]) / 2; return Xa >= Wa[0] - 0.6 && Xa <= Wa[2] + 0.6 && Ya >= Wa[1] - 0.6 && Ya <= Wa[3] + 0.6; })) { if (Ia && (Sa[0] < Ia[0] - 0.01 || Sa[1] < Ia[1] - 0.01 || Sa[2] > Ia[2] + 0.01 || Sa[3] > Ia[3] + 0.01)) Ma.foraJanela.push(Qa.s); return; }
for (var Ta = 0; Ta < Pa.length; Ta++) {
var Ua = Pa[Ta], Va = Ua.s;
if (Math.max(Va[0], Va[2]) < Sa[0] || Math.min(Va[0], Va[2]) > Sa[2] || Math.max(Va[1], Va[3]) < Sa[1] || Math.min(Va[1], Va[3]) > Sa[3]) continue;
if (Ca(Ka, Va, Ra)) { if (!Oa || !Oa(Qa, Ua)) { Ma.textoLinha.push(Qa.s + " × " + Ua.cam); (Ma.detalhe = Ma.detalhe || []).push({ t: Qa.s, cam: Ua.cam, seg: Ua.s, box: Sa }); } break; }
}
if (Ia && (Sa[0] < Ia[0] - 0.01 || Sa[1] < Ia[1] - 0.01 || Sa[2] > Ia[2] + 0.01 || Sa[3] > Ia[3] + 0.01)) Ma.foraJanela.push(Qa.s);
});
Ma.total = Ma.textoTexto.length + Ma.textoLinha.length + Ma.foraJanela.length;
return Ma;
}
var Ga = { K: r, ligarGrafico: t, calado: A, ocupar: y, estilo: u, novo: w, atr: B, pts: C, fundoPol: D, mapa: E, polyPapel: F, br: H, cotaTxt: I, cm1: I, escalaCota: da, titulo: G, nivelTxt: J, esc: k, n: j,
rotuloBloco: L, rotuloNoAmbiente: qa, soTextos: pa, paredesPlanta: V, cortarParedesNosVaos: P, cortarVaos: true, cotasDivisas: ga, niveisAmbientes: ha, rotuloLivre: ja, mascara: ia, emendarParedes: O, rotulosMuros: W, pilaresPlanta: X, vaosPlanta: Z, moveisPlanta: _, cotasExternas: fa, cotasInternas: ma,
rotulosAmbientes: ra, etiquetasVaos: va, norte: wa, escalaGrafica: xa, marcaCorte: za, linhaVazada: ya, escolherLinhaCorte: Aa, colunaNotas: Ba, conferir: Fa,
estiloParede: N, conv: n, S: m, CAM_SEM_OBSTACULO: v, largTexto: K };
a.ArqDesenho = Ga;
if (typeof module !== "undefined" && module.exports) module.exports = Ga;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
